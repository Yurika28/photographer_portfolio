import { NextResponse } from 'next/server';
import cloudinary from '@/library/cloudinaryClient';

/* -------------------------------------------------------------------------- */
/*                                   CONFIG                                   */
/* -------------------------------------------------------------------------- */

const DRIVE_API_KEY = process.env.GOOGLE_DRIVE_API_KEY!;
const MAX_UPLOAD_MB = Number(process.env.MAX_UPLOAD_MB ?? 50);
const MAX_BYTES = MAX_UPLOAD_MB * 1024 * 1024;

// Keys are lowercase to match Cloudinary folder names
const EVENT_FOLDERS: Record<string, string> = {
  event: process.env.EVENT_FOLDER_ID ?? '11_n5zk4b03lPRDugixq2NMuBxKwAnaG4',
  graduation: process.env.GRADUATION_FOLDER_ID ?? '1IHi8o4-PaZQQYWqWQRh0-9rbRZQWKAYP',
  wedding: process.env.WEDDING_FOLDER_ID ?? '1s6bUD2tq_MKjLsAYomPaEpJiZOOaVUX2',
};

const VALID_CATEGORIES = ['foto', 'video'] as const;
type MediaCategory = (typeof VALID_CATEGORIES)[number];

interface DriveFile {
  id: string;
  name: string;
  mimeType?: string;
  size?: string;
}

/* -------------------------------------------------------------------------- */
/*                               DRIVE HELPERS                                */
/* -------------------------------------------------------------------------- */

async function listDriveFiles(folderId: string): Promise<DriveFile[]> {
  const files: DriveFile[] = [];
  let pageToken = '';

  do {
    const url =
      `https://www.googleapis.com/drive/v3/files` +
      `?q='${folderId}'+in+parents` +
      `&fields=nextPageToken,files(id,name,mimeType,size)` +
      `&pageSize=100` +
      (pageToken ? `&pageToken=${pageToken}` : '') +
      `&key=${DRIVE_API_KEY}`;

    const res = await fetch(url);
    const data = await res.json();

    if (data.files) files.push(...(data.files as DriveFile[]));
    pageToken = data.nextPageToken || '';
  } while (pageToken);

  return files;
}

async function downloadDriveFile(fileId: string, fileName: string): Promise<Uint8Array | null> {
  const url = `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media&key=${DRIVE_API_KEY}`;
  const res = await fetch(url);

  if (!res.ok) {
    console.warn(`⚠️ Skipped (download failed): ${fileName} [${res.status}]`);
    return null;
  }

  const buffer = await res.arrayBuffer();
  return new Uint8Array(buffer);
}

/* -------------------------------------------------------------------------- */
/*                             CLOUDINARY HELPERS                             */
/* -------------------------------------------------------------------------- */

function buildPublicId(eventName: string, category: MediaCategory, fileName: string): string {
  // Cloudinary public_id has no file extension
  const nameWithoutExt = fileName.replace(/\.[^/.]+$/, '');
  return `portfolio/${eventName}/${category}/${nameWithoutExt}`;
}

async function fileExistsInCloudinary(
  publicId: string,
  resourceType: 'image' | 'video'
): Promise<boolean> {
  try {
    await cloudinary.api.resource(publicId, { resource_type: resourceType });
    return true;
  } catch {
    return false;
  }
}

async function uploadToCloudinary(
  publicId: string,
  buffer: Uint8Array,
  resourceType: 'image' | 'video'
): Promise<string> {
  const result = await new Promise<{ secure_url: string }>((resolve, reject) => {
    cloudinary.uploader
      .upload_stream({ public_id: publicId, resource_type: resourceType, overwrite: false }, (err, res) => {
        if (err) reject(err);
        else resolve(res as { secure_url: string });
      })
      .end(Buffer.from(buffer));
  });
  return result.secure_url;
}

/* -------------------------------------------------------------------------- */
/*                               SYNC LOGIC                                   */
/* -------------------------------------------------------------------------- */

async function syncCategory(eventName: string, category: MediaCategory, folderId: string) {
  const files = await listDriveFiles(folderId);
  const resourceType = category === 'video' ? 'video' : 'image';

  for (const file of files) {
    const size = Number(file.size ?? 0);
    const publicId = buildPublicId(eventName, category, file.name);

    // 1️⃣ Skip duplicates
    if (await fileExistsInCloudinary(publicId, resourceType)) {
      console.log(`⏩ Skipped (exists): ${file.name}`);
      continue;
    }

    // 2️⃣ Skip large files BEFORE download
    if (size > MAX_BYTES) {
      console.warn(
        `⚠️ Skipped (too large): ${file.name} (${(size / 1024 / 1024).toFixed(1)}MB)`
      );
      continue;
    }

    console.log(`⬇️ Downloading: ${file.name}`);
    const binary = await downloadDriveFile(file.id, file.name);
    if (!binary) {
      console.error(`❌ Failed to download: ${file.name}`);
      continue;
    }

    // 3️⃣ Sanity check
    if (binary.byteLength !== size) {
      console.error(
        `❌ Size mismatch: ${file.name} (Drive ${size}, Download ${binary.byteLength})`
      );
      continue;
    }

    console.log(`⬆️ Uploading to Cloudinary: ${publicId}`);
    try {
      await uploadToCloudinary(publicId, binary, resourceType);
      console.log(`✅ Synced: ${file.name}`);
    } catch (error) {
      console.error(`❌ Upload failed: ${file.name}`, error);
    }
  }
}

async function syncEvent(eventName: string, rootFolderId: string) {
  console.log(`📂 Processing event: ${eventName}`);

  const subFolders = await listDriveFiles(rootFolderId);

  for (const folder of subFolders) {
    const category = folder.name.toLowerCase() as MediaCategory;
    if (!VALID_CATEGORIES.includes(category)) continue;

    await syncCategory(eventName, category, folder.id);
  }
}

/* -------------------------------------------------------------------------- */
/*                                   ROUTE                                    */
/* -------------------------------------------------------------------------- */

export async function GET() {
  try {
    for (const [eventName, folderId] of Object.entries(EVENT_FOLDERS)) {
      await syncEvent(eventName, folderId);
    }

    return NextResponse.json({
      success: true,
      message: 'Drive → Cloudinary sync completed',
    });
  } catch (err: unknown) {
    console.error('❌ Sync failed:', err);
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
