import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import ReviewForm from "../components/ReviewForm";

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const docRef = doc(db, "books", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setBook(docSnap.data());
        } else {
          console.log("No such book!");
        }
      } catch (error) {
        console.error("Error fetching book:", error);
      }
    };

    fetchBook();
  }, [id]);

  if (!book) return <p className="text-white p-10">Loading...</p>;

  return (
    <div className="bg-black text-white min-h-screen p-10">
      <h1 className="text-3xl font-bold mb-4 text-yellow-400">{book.title}</h1>

      <p className="text-gray-400 mb-6">{book.description}</p>

      {/* Centered & Comfortable PDF Viewer */}
      <div className="flex justify-center mb-10">
        <div
          className="w-full md:w-[80%] lg:w-[60%] border border-gray-700 rounded-xl overflow-hidden shadow-2xl"
          onContextMenu={(e) => e.preventDefault()}
        >
          <iframe
            src={`${book.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0`}
            title={book.title}
            className="w-full h-[650px]"
          />
        </div>
      </div>

      <ReviewForm bookId={id} />
    </div>
  );
}
