// src/reducers/favouritesReducer.js
// Actions: TOGGLE_FAVOURITE, SET_FAVOURITES_FROM_STORAGE

export const favouritesReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_FAVOURITE':
      // Toggle favourite status for a specific photo id
      const updatedState = state.map(photo =>
        photo.id === action.payload.id
          ? { ...photo, isFavourite: !photo.isFavourite }
          : photo
      );
      // Persist to localStorage after toggle
      localStorage.setItem('favourites', JSON.stringify(updatedState));
      return updatedState;

    case 'SET_FAVOURITES_FROM_STORAGE':
      // Initialize state from localStorage
      return action.payload;

    default:
      return state;
  }
};

// Helper to load initial state from localStorage
export const loadInitialFavourites = (fetchedPhotos) => {
  const stored = localStorage.getItem('favourites');
  if (stored) {
    try {
      const storedFavourites = JSON.parse(stored);
      // Merge stored favourite status with fetched photos
      return fetchedPhotos.map(photo => {
        const storedPhoto = storedFavourites.find(sp => sp.id === photo.id);
        return storedPhoto
          ? { ...photo, isFavourite: storedPhoto.isFavourite }
          : photo;
      });
    } catch (e) {
      console.error('Failed to parse localStorage favourites', e);
    }
  }
  return fetchedPhotos;
};