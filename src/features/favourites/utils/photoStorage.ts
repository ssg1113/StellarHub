import {
  DocumentDirectoryPath,
  copyFile,
  exists,
  mkdir,
  unlink,
} from '@dr.pogodin/react-native-fs';

const PHOTOS_DIR = `${DocumentDirectoryPath}/stellarhub_photos`;

function getFileExtension(uri: string): string {
  const withoutQuery = uri.split('?')[0] ?? '';
  const lastSegment = withoutQuery.split('/').pop() ?? '';
  const dotIndex = lastSegment.lastIndexOf('.');
  if (dotIndex <= 0 || dotIndex === lastSegment.length - 1) {
    return 'jpg';
  }
  const ext = lastSegment.slice(dotIndex + 1).toLowerCase();
  return /^[a-z0-9]{2,5}$/.test(ext) ? ext : 'jpg';
}

function toFilePath(uriOrPath: string): string {
  return uriOrPath.startsWith('file://')
    ? uriOrPath.slice('file://'.length)
    : uriOrPath;
}

export async function persistPhotoToAppStorage(
  sourceUri: string,
): Promise<string> {
  const dirExists = await exists(PHOTOS_DIR);
  if (!dirExists) {
    await mkdir(PHOTOS_DIR);
  }

  const ext = getFileExtension(sourceUri);
  const uniqueSuffix = `${Date.now()}_${Math.random()
    .toString(36)
    .slice(2, 8)}`;
  const destPath = `${PHOTOS_DIR}/photo_${uniqueSuffix}.${ext}`;

  await copyFile(sourceUri, destPath);
  return `file://${destPath}`;
}

export async function deleteStoredPhoto(photoUri?: string): Promise<void> {
  if (!photoUri) {
    return;
  }

  const filePath = toFilePath(photoUri);
  if (!filePath.startsWith(PHOTOS_DIR)) {
    return;
  }

  try {
    const fileExists = await exists(filePath);
    if (fileExists) {
      await unlink(filePath);
    }
  } catch {
    // Ignore file-system errors when cleaning up stale thumbnails.
  }
}
