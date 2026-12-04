import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import { Link } from "react-router-dom";

export default function Books() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    let ignore = false;

    const loadBooks = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "books"));

        const booksArray = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        if (!ignore) {
          setBooks(booksArray);
        }
      } catch (error) {
        console.error("Error fetching books:", error);
      }
    };

    loadBooks();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div className="bg-black text-white min-h-screen px-6 sm:px-10 py-16">
      <h1 className="text-4xl font-bold text-center text-yellow-400 mb-16">
        My Amazing Book Collection
      </h1>

      {books.length === 0 && (
        <p className="text-center text-gray-400">No books available.</p>
      )}

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {books.map((book) => (
          <div
            key={book.id}
            className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300 hover:shadow-[0_0_20px_#facc15]"
          >
            <img
              src={book.imageUrl}
              alt={book.title}
              className="w-full h-80 object-contain bg-black"
            />

            <div className="p-6">
              <h2 className="text-xl font-semibold text-yellow-400 mb-3">
                {book.title}
              </h2>

              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                {book.description}
              </p>

              <Link
                to={`/book/${book.id}`}
                className="inline-block bg-yellow-500 text-black px-4 py-2 rounded-lg hover:bg-yellow-400 transition"
              >
                Read Book
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
