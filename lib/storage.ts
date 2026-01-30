import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import { createWriteStream, createReadStream, existsSync, mkdirSync, unlinkSync } from 'fs'
import { join } from 'path'
import { Readable } from 'stream'

const STORAGE_PROVIDER = process.env.STORAGE_PROVIDER || 'local'
const LOCAL_UPLOAD_DIR = './tmp/uploads'

// S3-compatible client (works with AWS S3, Cloudflare R2, etc.)
const s3Client = STORAGE_PROVIDER !== 'local'
  ? new S3Client({
      region: process.env.STORAGE_REGION || 'auto',
      endpoint: process.env.STORAGE_ENDPOINT,
      credentials: {
        accessKeyId: process.env.STORAGE_ACCESS_KEY_ID || '',
        secretAccessKey: process.env.STORAGE_SECRET_ACCESS_KEY || '',
      },
    })
  : null

// Ensure local upload directory exists
if (STORAGE_PROVIDER === 'local' && !existsSync(LOCAL_UPLOAD_DIR)) {
  mkdirSync(LOCAL_UPLOAD_DIR, { recursive: true })
}

export interface UploadResult {
  fileKey: string
  url: string
}

export async function uploadFile(
  buffer: Buffer,
  fileName: string,
  mimeType: string
): Promise<UploadResult> {
  const fileKey = `${Date.now()}-${fileName.replace(/[^a-zA-Z0-9.-]/g, '_')}`

  if (STORAGE_PROVIDER === 'local') {
    // Local storage
    const filePath = join(LOCAL_UPLOAD_DIR, fileKey)
    const writeStream = createWriteStream(filePath)
    await new Promise<void>((resolve, reject) => {
      writeStream.write(buffer, (err) => {
        if (err) reject(err)
        writeStream.end()
        resolve()
      })
    })
    return {
      fileKey,
      url: `/api/files/${fileKey}`,
    }
  }

  // S3-compatible storage
  if (!s3Client) {
    throw new Error('S3 client not configured')
  }

  const command = new PutObjectCommand({
    Bucket: process.env.STORAGE_BUCKET,
    Key: fileKey,
    Body: buffer,
    ContentType: mimeType,
  })

  await s3Client.send(command)

  return {
    fileKey,
    url: await getSignedFileUrl(fileKey),
  }
}

export async function getSignedFileUrl(fileKey: string, expiresIn = 3600): Promise<string> {
  if (STORAGE_PROVIDER === 'local') {
    // For local storage, use our API route
    return `/api/files/${fileKey}`
  }

  if (!s3Client) {
    throw new Error('S3 client not configured')
  }

  const command = new GetObjectCommand({
    Bucket: process.env.STORAGE_BUCKET,
    Key: fileKey,
  })

  return getSignedUrl(s3Client, command, { expiresIn })
}

export async function deleteFile(fileKey: string): Promise<void> {
  if (STORAGE_PROVIDER === 'local') {
    const filePath = join(LOCAL_UPLOAD_DIR, fileKey)
    if (existsSync(filePath)) {
      unlinkSync(filePath)
    }
    return
  }

  if (!s3Client) {
    throw new Error('S3 client not configured')
  }

  const command = new DeleteObjectCommand({
    Bucket: process.env.STORAGE_BUCKET,
    Key: fileKey,
  })

  await s3Client.send(command)
}

export async function getLocalFile(fileKey: string): Promise<Buffer | null> {
  if (STORAGE_PROVIDER !== 'local') {
    return null
  }

  const filePath = join(LOCAL_UPLOAD_DIR, fileKey)
  if (!existsSync(filePath)) {
    return null
  }

  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = []
    const stream = createReadStream(filePath)
    stream.on('data', (chunk) => chunks.push(chunk as Buffer))
    stream.on('end', () => resolve(Buffer.concat(chunks)))
    stream.on('error', reject)
  })
}
