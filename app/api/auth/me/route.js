import { NextResponse } from 'next/server';
import { isAuthorizedRequest } from '../../../../lib/auth';

export async function GET(request) {
  const authenticated = await isAuthorizedRequest(request);
  return NextResponse.json({ authenticated });
}
