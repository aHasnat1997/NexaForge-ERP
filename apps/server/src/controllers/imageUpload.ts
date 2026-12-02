import multer from 'multer';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
  HeadBucketCommand,
  CreateBucketCommand,
  PutBucketPolicyCommand,
} from '@aws-sdk/client-s3';
import config from '../config';

export type TImageUpload = {
  asset_id: string;
  public_id: string;
  version: number;
  version_id: string;
  signature: string;
  width?: number;
  height?: number;
  format: string;
  resource_type: 'image' | 'video' | 'raw';
  created_at: string;
  tags: string[];
  bytes: number;
  type: string;
  etag: string;
  placeholder: boolean;
  url: string;
  secure_url: string;
  folder: string;
  original_filename: string;
  api_key: string;
};

const uploadsDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

export const s3Client = new S3Client({
  endpoint: config.MINIO.ENDPOINT,
  region: config.MINIO.REGION,
  credentials: {
    accessKeyId: config.MINIO.ACCESS_KEY,
    secretAccessKey: config.MINIO.SECRET_KEY,
  },
  forcePathStyle: true,
});

let bucketInitialized = false;

export async function ensureMinioBucket(): Promise<void> {
  if (bucketInitialized) return;
  const bucket = config.MINIO.BUCKET;
  try {
    await s3Client.send(new HeadBucketCommand({ Bucket: bucket }));
  } catch {
    await s3Client.send(new CreateBucketCommand({ Bucket: bucket }));
    const policy = {
      Version: '2012-10-17',
      Statement: [
        {
          Sid: 'PublicReadGetObject',
          Effect: 'Allow',
          Principal: '*',
          Action: ['s3:GetObject'],
          Resource: [`arn:aws:s3:::${bucket}/*`],
        },
      ],
    };
    await s3Client.send(
      new PutBucketPolicyCommand({
        Bucket: bucket,
        Policy: JSON.stringify(policy),
      })
    );
  }
  bucketInitialized = true;
}

const storage = multer.diskStorage({
  destination: function (_req, _file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (_req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, `${uniqueSuffix}-${file.originalname}`);
  },
});

const upload: multer.Multer = multer({ storage });

const uploadToStorage = async (filePath: string): Promise<TImageUpload> => {
  await ensureMinioBucket();

  const fileBuffer = fs.readFileSync(filePath);
  const originalName = path.basename(filePath);
  const ext = path.extname(originalName).replace('.', '').toLowerCase() || 'bin';
  const key = `uploads/${Date.now()}-${crypto.randomBytes(6).toString('hex')}-${originalName.replace(/[^a-zA-Z0-9._-]/g, '_')}`;

  const mimeMap: Record<string, string> = {
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
    webp: 'image/webp',
    gif: 'image/gif',
    svg: 'image/svg+xml',
    pdf: 'application/pdf',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  };
  const contentType = mimeMap[ext] || 'application/octet-stream';
  const resourceType: 'image' | 'video' | 'raw' = contentType.startsWith('image/')
    ? 'image'
    : contentType.startsWith('video/')
      ? 'video'
      : 'raw';

  const result = await s3Client.send(
    new PutObjectCommand({
      Bucket: config.MINIO.BUCKET,
      Key: key,
      Body: fileBuffer,
      ContentType: contentType,
    })
  );

  try {
    fs.unlinkSync(filePath);
  } catch {
    // ignore cleanup errors
  }

  const publicUrl = `${config.MINIO.PUBLIC_URL.replace(/\/$/, '')}/${config.MINIO.BUCKET}/${key}`;
  const etag = (result.ETag || '').replace(/"/g, '');

  return {
    asset_id: crypto.randomUUID(),
    public_id: key,
    version: 1,
    version_id: result.VersionId || '1',
    signature: etag,
    format: ext,
    resource_type: resourceType,
    created_at: new Date().toISOString(),
    tags: [],
    bytes: fileBuffer.length,
    type: 'upload',
    etag,
    placeholder: false,
    url: publicUrl,
    secure_url: publicUrl,
    folder: config.MINIO.BUCKET,
    original_filename: originalName,
    api_key: 'minio',
  };
};

const deleteFromStorage = async (publicId: string): Promise<void> => {
  await ensureMinioBucket();
  await s3Client.send(
    new DeleteObjectCommand({
      Bucket: config.MINIO.BUCKET,
      Key: publicId,
    })
  );
};

export const uploadImage = {
  upload,
  uploadToStorage,
  deleteFromStorage,
};
