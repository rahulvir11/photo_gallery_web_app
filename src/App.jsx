// src/App.jsx
import React, { useReducer, useEffect, useCallback, useMemo, useState } from 'react';
import useFetchPhotos from './hooks/useFetchPhotos';
import PhotoCard from './components/PhotoCard';
import { favouritesReducer, loadInitialFavourites } from './reducers/favouritesReducer';

function App() {
  const { photos: fetchedPhotos, loading, error } = useFetchPhotos(30); 
  const [searchTerm, setSearchTerm] = useState('');

  // Initialize reducer with empty array, then after photos load, load from localStorage
  const [photosState, dispatch] = useReducer(favouritesReducer, []);

  // Effect to initialize state when fetchedPhotos changes
  useEffect(() => {
    if (fetchedPhotos.length > 0) {
      const initialFavourites = loadInitialFavourites(fetchedPhotos);
      dispatch({ type: 'SET_FAVOURITES_FROM_STORAGE', payload: initialFavourites });
    }
  }, [fetchedPhotos]);


  const handleToggleFavourite = useCallback((photoId) => {
    dispatch({ type: 'TOGGLE_FAVOURITE', payload: { id: photoId } });
  }, []);

  // Filter photos based on search term (by author)
  const filteredPhotos = useMemo(() => {
    if (!searchTerm.trim()) {
      return photosState;
    }
    return photosState.filter(photo =>
      photo.author.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [photosState, searchTerm]);

  // Handler for search input change (with useCallback)
  const handleSearchChange = useCallback((e) => {
    setSearchTerm(e.target.value);
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
          <p className="mt-4 text-gray-600">Loading amazing photos...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-lg shadow-md max-w-md">
          <svg className="mx-auto h-12 w-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <h2 className="mt-4 text-xl font-semibold text-gray-800">Oops! Something went wrong</h2>
          <p className="mt-2 text-gray-600">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-gray-800">📸 Photo Gallery</h1>
          <div className="mt-3 max-w-md">
            <input
              type="text"
              placeholder="Search by author name..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            />
          </div>
        </div>
      </header>

      {/* Main Gallery */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filteredPhotos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No photos found matching "{searchTerm}"</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPhotos.map(photo => (
              <PhotoCard
                key={photo.id}
                photo={photo}
                onToggleFavourite={handleToggleFavourite}
              />
            ))}
          </div>
        )}
      </main>

      {/* Favourites Counter Footer */}
      <footer className="bg-white border-t border-gray-200 py-4 sticky bottom-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-gray-600">
            ❤️ Favourites:{' '}
            <span className="font-semibold">
              {photosState.filter(p => p.isFavourite).length}
            </span>{' '}
            / {photosState.length}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;