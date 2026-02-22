import { cookies } from 'next/headers';
import crypto from 'node:crypto';

const COOKIE_NAME = 'ck_admin';

const getSecrets = () => {
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!password || !secret) {
    return null;
  }

  return { password, secret };
};

const buildToken = (password, secret) =>
  crypto.createHmac('sha256', secret).update(password).digest('hex');

export const verifyPassword = (passwordInput) => {
  const auth = getSecrets();
  if (!auth) {
    return false;
  }

  const incoming = String(passwordInput || '');
  const expected = auth.password;

  if (incoming.length !== expected.length) {
    return false;
  }

  return crypto.timingSafeEqual(Buffer.from(incoming), Buffer.from(expected));
};

export const getSessionToken = () => {
  const auth = getSecrets();
  if (!auth) {
    return null;
  }

  return buildToken(auth.password, auth.secret);
};

export const isAuthorizedRequest = async (request) => {
  const expected = getSessionToken();
  if (!expected) {
    return false;
  }

  const incoming = request.cookies.get(COOKIE_NAME)?.value;
  return incoming === expected;
};

export const setSessionCookie = async () => {
  const token = getSessionToken();
  if (!token) {
    throw new Error('Missing ADMIN_PASSWORD or ADMIN_SESSION_SECRET.');
  }

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
};

export const clearSessionCookie = async () => {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
};
