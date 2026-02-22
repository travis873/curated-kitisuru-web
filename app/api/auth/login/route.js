import { NextResponse } from 'next/server';
import { setSessionCookie, verifyPassword } from '../../../../lib/auth';

export async function POST(request) {
  try {
    const { password } = await request.json();

    if (!verifyPassword(password)) {
      return NextResponse.json({ error: 'Invalid password.' }, { status: 401 });
    }

    await setSessionCookie();
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error: error.message || 'Login failed.' }, { status: 500 });
  }
}
