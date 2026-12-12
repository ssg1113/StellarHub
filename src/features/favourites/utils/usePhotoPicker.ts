import { useCallback, useState } from 'react';
import { Alert, Linking, Platform } from 'react-native';
import {
  launchCamera,
  launchImageLibrary,
  type ImagePickerResponse,
} from 'react-native-image-picker';
import {
  PERMISSIONS,
  RESULTS,
  check,
  request,
  type Permission,
} from 'react-native-permissions';
import { persistPhotoToAppStorage } from './photoStorage';

export type PhotoSource = 'camera' | 'gallery';

export interface UsePhotoPickerResult {
  pickFromCamera: () => Promise<string | null>;
  pickFromGallery: () => Promise<string | null>;
  isPicking: boolean;
}

function getPermissionForSource(source: PhotoSource): Permission {
  if (source === 'camera') {
    return Platform.OS === 'ios'
      ? PERMISSIONS.IOS.CAMERA
      : PERMISSIONS.ANDROID.CAMERA;
  }

  if (Platform.OS === 'ios') {
    return PERMISSIONS.IOS.PHOTO_LIBRARY;
  }

  const apiLevel =
    typeof Platform.Version === 'number'
      ? Platform.Version
      : Number(Platform.Version);
  return apiLevel >= 33
    ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
    : PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE;
}

function showBlockedPermissionAlert(source: PhotoSource): void {
  const targetLabel = source === 'camera' ? 'Camera' : 'Photo Library';
  Alert.alert(
    `${targetLabel} Permission Required`,
    `StellarHub needs ${targetLabel.toLowerCase()} access to attach a photo to your favourite article. Please enable it in Settings.`,
    [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Open Settings',
        onPress: () => {
          Linking.openSettings().catch(() => undefined);
        },
      },
    ],
  );
}

async function ensurePermission(source: PhotoSource): Promise<boolean> {
  const permission = getPermissionForSource(source);
  let status = await check(permission);

  if (status === RESULTS.DENIED) {
    status = await request(permission);
  }

  if (status === RESULTS.GRANTED || status === RESULTS.LIMITED) {
    return true;
  }

  if (status === RESULTS.BLOCKED || status === RESULTS.UNAVAILABLE) {
    showBlockedPermissionAlert(source);
  }

  return false;
}

async function handlePickerResponse(
  response: ImagePickerResponse,
): Promise<string | null> {
  if (response.didCancel) {
    return null;
  }

  if (response.errorCode) {
    Alert.alert(
      'Unable to pick photo',
      response.errorMessage ?? 'Please try again.',
    );
    return null;
  }

  const assetUri = response.assets?.[0]?.uri;
  if (!assetUri) {
    return null;
  }

  return persistPhotoToAppStorage(assetUri);
}

export function usePhotoPicker(): UsePhotoPickerResult {
  const [isPicking, setIsPicking] = useState(false);

  const pickWithSource = useCallback(
    async (source: PhotoSource): Promise<string | null> => {
      setIsPicking(true);
      try {
        const granted = await ensurePermission(source);
        if (!granted) {
          return null;
        }

        const response =
          source === 'camera'
            ? await launchCamera({
                mediaType: 'photo',
                quality: 0.8,
                saveToPhotos: false,
              })
            : await launchImageLibrary({
                mediaType: 'photo',
                quality: 0.8,
                selectionLimit: 1,
              });

        return await handlePickerResponse(response);
      } catch {
        Alert.alert(
          'Photo error',
          'Could not access the selected photo. Please try again.',
        );
        return null;
      } finally {
        setIsPicking(false);
      }
    },
    [],
  );

  const pickFromCamera = useCallback(
    () => pickWithSource('camera'),
    [pickWithSource],
  );

  const pickFromGallery = useCallback(
    () => pickWithSource('gallery'),
    [pickWithSource],
  );

  return {
    pickFromCamera,
    pickFromGallery,
    isPicking,
  };
}
