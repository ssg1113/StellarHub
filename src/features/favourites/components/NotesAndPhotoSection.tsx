import React, { useEffect, useMemo, useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Button, Icon } from '@/components';
import { MAX_NOTE_LENGTH, validateNote } from '@/features/favourites/utils';
import { useTheme, type Theme } from '@/theme';

export interface NotesAndPhotoSectionProps {
  note?: string;
  photoUri?: string;
  isPickingPhoto?: boolean;
  onSaveNote: (note: string) => void;
  onClearNote: () => void;
  onPickFromCamera: () => Promise<void>;
  onPickFromGallery: () => Promise<void>;
  onRemovePhoto: () => void;
}

export function NotesAndPhotoSection({
  note,
  photoUri,
  isPickingPhoto = false,
  onSaveNote,
  onClearNote,
  onPickFromCamera,
  onPickFromGallery,
  onRemovePhoto,
}: NotesAndPhotoSectionProps): React.JSX.Element {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const [isEditingNote, setIsEditingNote] = useState(!note);
  const [draftNote, setDraftNote] = useState(note ?? '');
  const [noteError, setNoteError] = useState<string | null>(null);
  const [isPickerSheetVisible, setIsPickerSheetVisible] = useState(false);

  useEffect(() => {
    setDraftNote(note ?? '');
    setIsEditingNote(!note);
    setNoteError(null);
  }, [note]);

  const handleSaveNote = () => {
    const validation = validateNote(draftNote);
    if (!validation.valid) {
      setNoteError(validation.error ?? 'Invalid note.');
      return;
    }

    setNoteError(null);
    onSaveNote(validation.trimmed);
    setIsEditingNote(false);
  };

  const handleClearNote = () => {
    setDraftNote('');
    setNoteError(null);
    setIsEditingNote(true);
    onClearNote();
  };

  const handleChooseCamera = async () => {
    setIsPickerSheetVisible(false);
    await onPickFromCamera();
  };

  const handleChooseGallery = async () => {
    setIsPickerSheetVisible(false);
    await onPickFromGallery();
  };

  const counterOverLimit = draftNote.trim().length > MAX_NOTE_LENGTH;

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Personal Notes &amp; Photo</Text>

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.cardTitleRow}>
            <Icon
              name="file-text"
              size={theme.iconSizes.sm}
              color={theme.colors.primary}
            />
            <Text style={styles.cardTitle}>Your Note</Text>
          </View>
          {isEditingNote ? (
            <Text
              style={[styles.counter, counterOverLimit && styles.counterError]}
            >
              {draftNote.length}/{MAX_NOTE_LENGTH}
            </Text>
          ) : null}
        </View>

        {isEditingNote ? (
          <>
            <TextInput
              value={draftNote}
              onChangeText={text => {
                setDraftNote(text);
                if (noteError) {
                  setNoteError(null);
                }
              }}
              placeholder="Write a reflection or observation..."
              placeholderTextColor={theme.colors.textMuted}
              multiline
              textAlignVertical="top"
              accessibilityLabel="Favourite article note"
              testID="note-input"
              style={[
                styles.noteInput,
                Boolean(noteError) && styles.noteInputError,
              ]}
            />
            {noteError ? (
              <Text style={styles.errorText}>{noteError}</Text>
            ) : null}
            <View style={styles.actionRow}>
              <Button
                title="Save Note"
                onPress={handleSaveNote}
                testID="note-save-button"
                style={styles.flexButton}
              />
              {note ? (
                <Button
                  title="Cancel"
                  variant="secondary"
                  onPress={() => {
                    setDraftNote(note);
                    setNoteError(null);
                    setIsEditingNote(false);
                  }}
                  testID="note-cancel-button"
                  style={styles.flexButton}
                />
              ) : null}
            </View>
          </>
        ) : (
          <>
            <Text style={styles.savedNoteText} testID="saved-note-text">
              {note}
            </Text>
            <View style={styles.actionRow}>
              <Button
                title="Edit"
                variant="secondary"
                onPress={() => setIsEditingNote(true)}
                testID="note-edit-button"
                style={styles.flexButton}
              />
              <Button
                title="Remove"
                variant="secondary"
                onPress={handleClearNote}
                testID="note-remove-button"
                style={styles.flexButton}
              />
            </View>
          </>
        )}
      </View>

      <View style={styles.card}>
        <View style={styles.cardTitleRow}>
          <Icon
            name="camera"
            size={theme.iconSizes.sm}
            color={theme.colors.primary}
          />
          <Text style={styles.cardTitle}>Attached Photo</Text>
        </View>

        {photoUri ? (
          <View style={styles.photoPreviewContainer}>
            <Image
              source={{ uri: photoUri }}
              style={styles.photoPreview}
              resizeMode="cover"
              testID="attached-photo-preview"
            />
            <View style={styles.actionRow}>
              <Button
                title="Change"
                variant="secondary"
                loading={isPickingPhoto}
                disabled={isPickingPhoto}
                onPress={() => setIsPickerSheetVisible(true)}
                testID="photo-change-button"
                style={styles.flexButton}
              />
              <Button
                title="Remove"
                variant="secondary"
                disabled={isPickingPhoto}
                onPress={onRemovePhoto}
                testID="photo-remove-button"
                style={styles.flexButton}
              />
            </View>
          </View>
        ) : (
          <Button
            title="Add photo"
            variant="secondary"
            loading={isPickingPhoto}
            disabled={isPickingPhoto}
            onPress={() => setIsPickerSheetVisible(true)}
            testID="photo-add-button"
            style={styles.addPhotoButton}
          />
        )}
      </View>

      <Modal
        visible={isPickerSheetVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsPickerSheetVisible(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setIsPickerSheetVisible(false)}
        >
          <View style={styles.modalSheet}>
            <Text style={styles.modalTitle}>Attach Photo</Text>
            <Button
              title="Take Photo (Camera)"
              onPress={handleChooseCamera}
              testID="photo-picker-camera"
              style={styles.modalButton}
            />
            <Button
              title="Choose from Gallery"
              variant="secondary"
              onPress={handleChooseGallery}
              testID="photo-picker-gallery"
              style={styles.modalButton}
            />
            <Button
              title="Cancel"
              variant="secondary"
              onPress={() => setIsPickerSheetVisible(false)}
              testID="photo-picker-cancel"
            />
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

function createStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      marginTop: theme.spacing.xl,
      gap: theme.spacing.md,
    },
    sectionTitle: {
      fontSize: theme.typography.sizes.lg,
      lineHeight: theme.typography.lineHeights.lg,
      fontWeight: theme.typography.weights.bold,
      color: theme.colors.text,
    },
    card: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radii.md,
      borderWidth: theme.borderWidth.thin,
      borderColor: theme.colors.borderLight,
      padding: theme.spacing.md,
      gap: theme.spacing.md,
    },
    cardHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    cardTitleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
    },
    cardTitle: {
      fontSize: theme.typography.sizes.md,
      lineHeight: theme.typography.lineHeights.md,
      fontWeight: theme.typography.weights.semibold,
      color: theme.colors.text,
    },
    counter: {
      fontSize: theme.typography.sizes.xs,
      lineHeight: theme.typography.lineHeights.xs,
      color: theme.colors.textMuted,
    },
    counterError: {
      color: theme.colors.error,
    },
    noteInput: {
      minHeight: theme.spacing.xxl * 3,
      backgroundColor: theme.colors.background,
      borderWidth: theme.borderWidth.thin,
      borderColor: theme.colors.border,
      borderRadius: theme.radii.md,
      padding: theme.spacing.md,
      fontSize: theme.typography.sizes.md,
      lineHeight: theme.typography.lineHeights.md,
      color: theme.colors.text,
    },
    noteInputError: {
      borderColor: theme.colors.error,
    },
    errorText: {
      fontSize: theme.typography.sizes.xs,
      lineHeight: theme.typography.lineHeights.xs,
      color: theme.colors.error,
    },
    savedNoteText: {
      fontSize: theme.typography.sizes.md,
      lineHeight: theme.typography.lineHeights.md,
      color: theme.colors.text,
    },
    actionRow: {
      flexDirection: 'row',
      gap: theme.spacing.sm,
    },
    flexButton: {
      flex: 1,
    },
    photoPreviewContainer: {
      gap: theme.spacing.md,
    },
    photoPreview: {
      width: '100%',
      height: theme.spacing.xxl * 6,
      borderRadius: theme.radii.md,
      backgroundColor: theme.colors.surfaceElevated,
    },
    addPhotoButton: {
      width: '100%',
    },
    modalBackdrop: {
      flex: 1,
      backgroundColor: theme.colors.overlay,
      justifyContent: 'flex-end',
      padding: theme.spacing.lg,
    },
    modalSheet: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radii.lg,
      padding: theme.spacing.lg,
      gap: theme.spacing.sm,
    },
    modalTitle: {
      fontSize: theme.typography.sizes.lg,
      lineHeight: theme.typography.lineHeights.lg,
      fontWeight: theme.typography.weights.semibold,
      color: theme.colors.text,
      marginBottom: theme.spacing.xs,
      textAlign: 'center',
    },
    modalButton: {
      width: '100%',
    },
  });
}
