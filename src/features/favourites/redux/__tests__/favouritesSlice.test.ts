import type { Article } from '@/features/articles/types';
import {
  clearNote,
  favouritesReducer,
  removePhoto,
  setNote,
  setPhoto,
  toggleFavourite,
  type FavouritesState,
} from '@/features/favourites/redux';

const sampleArticle: Article = {
  id: 42,
  title: 'James Webb Captures Deep Nebula',
  url: 'https://example.com/jwst',
  image_url: 'https://example.com/jwst.jpg',
  news_site: 'NASA',
  summary: 'New infrared observations reveal early star formation.',
  published_at: '2026-12-01T10:00:00Z',
  updated_at: '2026-12-01T11:00:00Z',
  featured: false,
  launches: [],
  events: [],
};

describe('favouritesSlice', () => {
  it('adds and removes an article with toggleFavourite', () => {
    // Arrange
    const initial: FavouritesState = { items: [] };

    // Act: add
    const addedState = favouritesReducer(
      initial,
      toggleFavourite(sampleArticle),
    );

    // Assert: added
    expect(addedState.items).toHaveLength(1);
    expect(addedState.items[0].id).toBe(sampleArticle.id);
    expect(addedState.items[0].article.title).toBe(sampleArticle.title);

    // Act: remove
    const removedState = favouritesReducer(
      addedState,
      toggleFavourite(sampleArticle),
    );

    // Assert: removed
    expect(removedState.items).toHaveLength(0);
  });

  it('sets and clears a note only on favourited articles', () => {
    // Arrange
    const unfavourited: FavouritesState = { items: [] };

    // Act & Assert: ignored when not a favourite
    const ignored = favouritesReducer(
      unfavourited,
      setNote({ id: sampleArticle.id, note: 'Should not save' }),
    );
    expect(ignored.items).toHaveLength(0);

    // Arrange: favourited
    const favourited = favouritesReducer(
      unfavourited,
      toggleFavourite(sampleArticle),
    );

    // Act: save note
    const withNote = favouritesReducer(
      favourited,
      setNote({ id: sampleArticle.id, note: 'Spectacular infrared detail' }),
    );

    // Assert: saved
    expect(withNote.items[0].note).toBe('Spectacular infrared detail');

    // Act: clear note
    const cleared = favouritesReducer(withNote, clearNote(sampleArticle.id));

    // Assert: cleared
    expect(cleared.items[0].note).toBeUndefined();
  });

  it('sets, removes, and cleans up note and photo on unfavourite', () => {
    // Arrange
    let state = favouritesReducer(
      { items: [] },
      toggleFavourite(sampleArticle),
    );
    state = favouritesReducer(
      state,
      setNote({ id: sampleArticle.id, note: 'Observation note' }),
    );
    state = favouritesReducer(
      state,
      setPhoto({ id: sampleArticle.id, uri: 'file:///mock/photo.jpg' }),
    );

    expect(state.items[0].photoUri).toBe('file:///mock/photo.jpg');

    // Act: removePhoto
    const withoutPhoto = favouritesReducer(
      state,
      removePhoto(sampleArticle.id),
    );
    expect(withoutPhoto.items[0].photoUri).toBeUndefined();
    expect(withoutPhoto.items[0].note).toBe('Observation note');

    // Act: unfavourite removes item along with note & photo
    const unfavourited = favouritesReducer(
      state,
      toggleFavourite(sampleArticle),
    );
    expect(unfavourited.items).toHaveLength(0);

    // Re-favouriting starts fresh with no leftover note or photo
    const refavourited = favouritesReducer(
      unfavourited,
      toggleFavourite(sampleArticle),
    );
    expect(refavourited.items[0].note).toBeUndefined();
    expect(refavourited.items[0].photoUri).toBeUndefined();
  });
});
