import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import {
  S3Client,
  PutObjectCommand,
  HeadBucketCommand,
  CreateBucketCommand,
  PutBucketPolicyCommand,
} from '@aws-sdk/client-s3';

const MINIO_ENDPOINT = process.env.MINIO_ENDPOINT || 'http://localhost:9000';
const MINIO_PUBLIC_URL =
  process.env.MINIO_PUBLIC_URL || process.env.NEXT_PUBLIC_MINIO_URL || 'http://localhost:9000';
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

let bucketReady = false;

async function ensureBucket() {
  if (bucketReady) return;
  try {
    await s3Client.send(new HeadBucketCommand({ Bucket: MINIO_BUCKET }));
  } catch {
    await s3Client.send(new CreateBucketCommand({ Bucket: MINIO_BUCKET }));
    await s3Client.send(
      new PutBucketPolicyCommand({
        Bucket: MINIO_BUCKET,
        Policy: JSON.stringify({
          Version: '2012-10-17',
          Statement: [
            {
              Sid: 'PublicReadGetObject',
              Effect: 'Allow',
              Principal: '*',
              Action: ['s3:GetObject'],
              Resource: [`arn:aws:s3:::${MINIO_BUCKET}/*`],
            },
          ],
        }),
      })
    );
  }
  bucketReady = true;
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const MAX_FILE_SIZE = 50 * 1024 * 1024;
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        {
          error: `File size exceeds 50MB limit. Current file size: ${Math.round(
            file.size / (1024 * 1024)
          )}MB`,
        },
        { status: 400 }
      );
    }

    await ensureBucket();

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const ext = file.name.includes('.')
      ? file.name.split('.').pop()!.toLowerCase()
      : 'bin';

    const contentType = file.type || 'application/octet-stream';
    const resourceType: 'image' | 'video' | 'raw' = contentType.startsWith('image/')
      ? 'image'
      : contentType.startsWith('video/')
        ? 'video'
        : 'raw';

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const objectKey = `uploads/${Date.now()}-${crypto.randomBytes(6).toString('hex')}-${safeName}`;

    const putResult = await s3Client.send(
      new PutObjectCommand({
        Bucket: MINIO_BUCKET,
        Key: objectKey,
        Body: buffer,
        ContentType: contentType,
      })
    );

    const publicUrl = `${MINIO_PUBLIC_URL.replace(/\/$/, '')}/${MINIO_BUCKET}/${objectKey}`;
    const etag = (putResult.ETag || '').replace(/"/g, '');

    return NextResponse.json(
      {
        asset_id: crypto.randomUUID(),
        public_id: objectKey,
        version: 1,
        version_id: putResult.VersionId || '1',
        signature: etag,
        format: ext,
        resource_type: resourceType,
        created_at: new Date().toISOString(),
        tags: [],
        bytes: buffer.length,
        type: 'upload',
        etag,
        placeholder: false,
        url: publicUrl,
        secure_url: publicUrl,
        folder: MINIO_BUCKET,
        access_mode: 'public',
        filename: file.name,
        api_key: 'minio',
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error('Error uploading to MinIO:', error);
    const message =
      error instanceof Error ? error.message : 'An unknown error occurred while uploading the file.';
    return NextResponse.json({ error: `Failed to upload file: ${message}` }, { status: 500 });
  }
}
