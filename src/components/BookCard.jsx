import React from "react";

function BookCard({ book }) {
  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : "https://via.placeholder.com/150";

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <img
        src={coverUrl}
        alt={book.title}
        className="w-full h-48 object-cover mb-4 rounded"
      />
      <h2 className="font-bold text-lg">{book.title}</h2>
      <p className="text-gray-600">
        {book.author_name?.join(", ") || "Unknown Author"}
      </p>
      <p className="text-sm text-gray-500">
        First Published: {book.first_publish_year || "N/A"}
      </p>
    </div>
  );
}

export default BookCard;
