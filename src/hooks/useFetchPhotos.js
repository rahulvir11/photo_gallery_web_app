// src/hooks/useFetchPhotos.js
import { useState, useEffect } from 'react';

const useFetchPhotos = (limit = 30) => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://picsum.photos/v2/list?limit=${limit}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        // Map API response to include a unique id and favourite flag
        const mappedPhotos = data.map(photo => ({
          id: photo.id,
          download_url: photo.download_url,
          author: photo.author,
          isFavourite: false, // initial state, will be overridden by localStorage
        }));

        setPhotos(mappedPhotos);
        setError(null);
      } catch (err) {
        setError(err.message || 'Failed to fetch photos');
      } finally {
        setLoading(false);
      }
    };

    fetchPhotos();
  }, [limit]);

  return { photos, loading, error };
};

export default useFetchPhotos;