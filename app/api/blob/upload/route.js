import { list } from '@vercel/blob';
import { handleUpload } from '@vercel/blob/client';
import { NextResponse } from 'next/server';
import { isAuthorizedRequest } from '../../../../lib/auth';

const imageTypes = ['image/jpeg', 'image/png', 'image/webp'];

const typeMap = {
  renders: imageTypes,
  brochures: ['application/pdf'],
  images: imageTypes,
};

export async function POST(request) {
  try {
    const isAuthorized = await isAuthorizedRequest(request);
    if (!isAuthorized) {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    const body = await request.json();

    const json = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (_pathname, clientPayload) => {
        const payload = JSON.parse(clientPayload || '{}');
        const category = payload.category;

        if (!typeMap[category]) {
          throw new Error('Invalid upload category.');
        }

        if (category === 'renders') {
          const { blobs } = await list({ prefix: 'renders/' });
          if (blobs.length >= 3) {
            throw new Error('You can only store 3 renders.');
          }
        }

        return {
          allowedContentTypes: typeMap[category],
          tokenPayload: JSON.stringify({ category }),
          addRandomSuffix: true,
        };
      },
      onUploadCompleted: async () => {
        return;
      },
    });

    return NextResponse.json(json);
  } catch (error) {
    return NextResponse.json({ error: error.message || 'Upload setup failed.' }, { status: 400 });
  }
}
