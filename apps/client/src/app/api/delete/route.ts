import { NextRequest, NextResponse } from 'next/server';
import { S3Client, DeleteObjectCommand } from '@aws-sdk/client-s3';

const MINIO_ENDPOINT = process.env.MINIO_ENDPOINT || 'http://localhost:9000';
const MINIO_ACCESS_KEY = process.env.MINIO_ACCESS_KEY || 'nexaforge_admin';
const MINIO_SECRET_KEY = process.env.MINIO_SECRET_KEY || 'nexaforge_minio_secret_2026';
const MINIO_BUCKET = process.env.MINIO_BUCKET || 'nexaforge-uploads';

const s3Client = new S3Client({
  endpoint: MINIO_ENDPOINT,
  region: process.env.MINIO_REGION || 'us-east-1',
  credentials: {
    accessKeyId: MINIO_ACCESS_KEY,
    secretAccessKey: MINIO_SECRET_KEY,
  },
  forcePathStyle: true,
});

export async function DELETE(req: NextRequest) {
  try {
    const { publicId } = await req.json();

    if (!publicId) {
      return NextResponse.json({ error: 'No public ID provided' }, { status: 400 });
    }

    const key = String(publicId).replace(new RegExp(`^${MINIO_BUCKET}/`), '');

    await s3Client.send(
      new DeleteObjectCommand({
        Bucket: MINIO_BUCKET,
        Key: key,
      })
    );

    return NextResponse.json(
      { message: 'File deleted successfully', result: 'ok', publicId: key },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error('Error deleting from MinIO:', error);
    const message =
      error instanceof Error ? error.message : 'Failed to delete file: Unknown error occurred';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
