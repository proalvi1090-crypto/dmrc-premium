import { NextResponse } from 'next/server';
import { searchInventory } from '@/lib/site';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q') || '';
  const results = searchInventory(q);
  return NextResponse.json({ results });
}
