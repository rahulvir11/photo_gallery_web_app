// src/components/PhotoCard.jsx
import React from 'react';

const PhotoCard = ({ photo, onToggleFavourite }) => {
  const { id, download_url, author, isFavourite } = photo;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-[1.02] duration-200">
      <img
        src={`${download_url}?w=400&h=300&fit=crop`}
        alt={`By ${author}`}
        className="w-full h-48 object-cover"
        loading="lazy"
      />
      <div className="p-3 flex justify-between items-center">
        <p className="text-gray-700 text-sm font-medium truncate flex-1 mr-2">
          {author}
        </p>
        <button
          onClick={() => onToggleFavourite(id)}
          className="focus:outline-none transition-transform active:scale-90"
          aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill={isFavourite ? 'red' : 'none'}
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className={`w-6 h-6 ${isFavourite ? 'text-red-500' : 'text-gray-400 hover:text-red-400'}`}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default PhotoCard;