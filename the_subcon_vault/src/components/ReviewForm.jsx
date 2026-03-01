import { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

export default function ReviewForm({ bookId }) {
  const [comment, setComment] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Proper validation
    if (!comment.trim()) {
      alert("Review cannot be empty");
      return;
    }

    try {
      await addDoc(collection(db, "reviews"), {
        bookId,
        comment: comment.trim(),
        createdAt: new Date(),
      });

      setComment(""); // ✅ reset field
      alert("Review submitted!");
    } catch (error) {
      console.error("Error submitting review:", error);
      alert("Failed to submit review");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-10">
      <textarea
        className="w-full bg-gray-900 p-4 rounded-xl text-white"
        placeholder="Leave your thoughts..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        required
      />

      <button
        type="submit"
        className="bg-purple-700 mt-4 px-6 py-2 rounded-xl hover:bg-purple-600 transition"
      >
        Submit Review
      </button>
    </form>
  );
}