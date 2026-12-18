import { NextResponse } from 'next/server';

import { AUTH_COOKIE, passwordToken } from '@/lib/auth';

export async function POST(request: Request) {
  const expected = process.env.DEMO_PASSWORD;
  const { password } = (await request.json().catch(() => ({}))) as { password?: string };
  if (expected && password !== expected) {
    return NextResponse.json({ error: 'Senha incorreta.' }, { status: 401 });
  }
  const response = NextResponse.json({ ok: true });
  if (expected) {
    response.cookies.set(AUTH_COOKIE, await passwordToken(expected), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30,
      path: '/',
    });
  }
  return response;
}
