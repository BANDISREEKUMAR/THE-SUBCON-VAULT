import { Link } from "react-router-dom";

export default function BookCard({ book }) {
  return (
    <Link to={`/book/${book.id}`}>
      <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-500">
        <img
          src={book.coverUrl}
          alt={book.title}
          className="h-72 w-full object-cover"
        />
        <div className="p-4">
          <h2 className="text-white text-lg font-bold">{book.title}</h2>
          <p className="text-purple-400 text-sm">{book.genre}</p>
        </div>
      </div>
    </Link>
  );
}