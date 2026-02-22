import { del, list } from '@vercel/blob';
import { NextResponse } from 'next/server';
import { isAuthorizedRequest } from '../../../lib/auth';

const prefixes = ['renders/', 'brochures/', 'images/'];

const clean = (value) => value.split('?')[0];

export async function GET() {
  try {
    const [renders, brochures, images] = await Promise.all(prefixes.map((prefix) => list({ prefix })));

    return NextResponse.json({
      assets: {
        renders: renders.blobs,
        brochures: brochures.blobs,
        images: images.blobs,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: error.message || 'Failed to load assets from Vercel Blob.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const isAuthorized = await isAuthorizedRequest(request);
    if (!isAuthorized) {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    const { url } = await request.json();

    if (!url || typeof url !== 'string') {
      return NextResponse.json({ error: 'A valid asset URL is required.' }, { status: 400 });
    }

    await del(clean(url));
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error: error.message || 'Unable to delete asset.' }, { status: 500 });
  }
}
