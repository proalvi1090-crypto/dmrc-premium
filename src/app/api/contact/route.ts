import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as null | Record<string, unknown>;
  if (!body) {
    return NextResponse.json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    message: 'Contact submission endpoint is wired and ready for database persistence.',
    received: body
  });
}
