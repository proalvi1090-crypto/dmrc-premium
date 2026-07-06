import { prisma } from '@/lib/prisma';
import { adminConfig } from '@/lib/admin-config';

const memoryStore = new Map<string, Array<Record<string, unknown>>>();

function toArray(value: unknown) {
  return Array.isArray(value) ? value : [];
}

function modelFor(entity: string) {
  return adminConfig[entity as keyof typeof adminConfig]?.model;
}

async function getModelItems(entity: string) {
  const model = modelFor(entity);
  if (!model) return memoryStore.get(entity) ?? [];
  try {
    const items = await (prisma as any)[model].findMany({ orderBy: { createdAt: 'desc' } });
    return toArray(items);
  } catch {
    return memoryStore.get(entity) ?? [];
  }
}

async function writeModelItem(entity: string, method: 'create' | 'update' | 'delete', id: string | null, body?: Record<string, unknown>) {
  const model = modelFor(entity);
  if (!model) {
    const existing = memoryStore.get(entity) ?? [];
    if (method === 'create') {
      const item = { id: crypto.randomUUID(), ...body };
      memoryStore.set(entity, [item, ...existing]);
      return item;
    }
    if (method === 'update' && id) {
      const next = existing.map((item) => (String(item.id) === id ? { ...item, ...body } : item));
      memoryStore.set(entity, next);
      return next.find((item) => String(item.id) === id) ?? null;
    }
    if (method === 'delete' && id) {
      memoryStore.set(entity, existing.filter((item) => String(item.id) !== id));
    }
    return null;
  }

  try {
    if (method === 'create') {
      return await (prisma as any)[model].create({ data: body });
    }
    if (method === 'update' && id) {
      return await (prisma as any)[model].update({ where: { id }, data: body });
    }
    if (method === 'delete' && id) {
      return await (prisma as any)[model].delete({ where: { id } });
    }
  } catch (error) {
    if (method === 'create') {
      const item = { id: crypto.randomUUID(), ...body };
      const existing = memoryStore.get(entity) ?? [];
      memoryStore.set(entity, [item, ...existing]);
      return item;
    }
    if (method === 'update' && id) {
      const existing = memoryStore.get(entity) ?? [];
      const next = existing.map((item) => (String(item.id) === id ? { ...item, ...body } : item));
      memoryStore.set(entity, next);
      return next.find((item) => String(item.id) === id) ?? null;
    }
    if (method === 'delete' && id) {
      const existing = memoryStore.get(entity) ?? [];
      memoryStore.set(entity, existing.filter((item) => String(item.id) !== id));
      return null;
    }
    throw error;
  }
  return null;
}

export async function GET(_request: Request, { params }: { params: Promise<{ entity: string }> }) {
  const { entity } = await params;
  const items = await getModelItems(entity);
  return Response.json({ items });
}

export async function POST(request: Request, { params }: { params: Promise<{ entity: string }> }) {
  const { entity } = await params;
  const body = (await request.json()) as Record<string, unknown>;
  const item = await writeModelItem(entity, 'create', null, body);
  return Response.json({ item }, { status: 201 });
}

export async function PATCH(request: Request, { params }: { params: Promise<{ entity: string }> }) {
  const { entity } = await params;
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const body = (await request.json()) as Record<string, unknown>;
  const item = await writeModelItem(entity, 'update', id, body);
  return Response.json({ item });
}

export async function DELETE(request: Request, { params }: { params: Promise<{ entity: string }> }) {
  const { entity } = await params;
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  await writeModelItem(entity, 'delete', id, undefined);
  return Response.json({ ok: true });
}
