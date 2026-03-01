import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

export default function Upcoming() {
  const [upcomingBooks, setUpcomingBooks] = useState([]);

  useEffect(() => {
    const fetchUpcoming = async () => {
      const q = query(collection(db, "upcoming"), orderBy("createdAt", "desc"));
      const snapshot = await getDocs(q);

      setUpcomingBooks(
        snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })),
      );
    };

    fetchUpcoming();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-12">
      <h1 className="text-3xl font-bold mb-10 text-center text-yellow-400 tracking-wider">
        Upcoming Books
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {upcomingBooks.length === 0 ? (
          <div className="col-span-1 md:col-span-3 flex justify-center mt-20 px-6">
            <p className="text-gray-400 max-w-xl text-center">
              The author is working on the draft. If completed, he notifies
              here. Until then, read the available books 📚
            </p>
          </div>
        ) : (
          upcomingBooks.map((book) => (
            <div
              key={book.id}
              className="bg-gradient-to-br from-gray-900 to-black rounded-xl overflow-hidden shadow-lg 
            relative 
            hover:scale-105 
            transition duration-500 
            hover:shadow-[0_0_20px_rgba(234,179,8,0.8)]"
            >
              {/* Image Section (Portrait Style) */}
              <div className="h-64 w-full bg-black flex items-center justify-center">
                <img
                  src={book.imageUrl}
                  alt={book.title}
                  className="h-full w-full object-contain"
                />
              </div>
              {/* Not Released Tag */}
              <div className="absolute top-3 left-3 bg-red-600 text-white text-xs px-3 py-1 rounded">
                NOT RELEASED
              </div>

              {/* Bottom Content Section */}
              <div className="p-4 bg-gray-900">
                <h2 className="text-yellow-400 text-lg font-bold">
                  {book.title}
                </h2>
                <p className="text-gray-300 text-sm mt-1">{book.description}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
