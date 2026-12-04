import { useState, useEffect, useCallback } from "react";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  updateDoc,
  orderBy,
} from "firebase/firestore";
import { signOut } from "firebase/auth";
import { db, auth } from "../firebase/firebaseConfig";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [books, setBooks] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [coverImage, setCoverImage] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [editingBookId, setEditingBookId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [upcomingBooks, setUpcomingBooks] = useState([]);
  const [upcomingTitle, setUpcomingTitle] = useState("");
  const [upcomingDescription, setUpcomingDescription] = useState("");
  const [upcomingImage, setUpcomingImage] = useState(null);
  const [upcomingPdf, setUpcomingPdf] = useState(null);
  const [editingUpcomingId, setEditingUpcomingId] = useState(null);
  const [editUpcomingTitle, setEditUpcomingTitle] = useState("");
  const [editUpcomingDescription, setEditUpcomingDescription] = useState("");

  const cloudName = import.meta.env.VITE_CLOUD_NAME;
  const uploadPreset = import.meta.env.VITE_UPLOAD_PRESET;

  // Fetch published books
  const fetchBooks = useCallback(async () => {
    const snapshot = await getDocs(collection(db, "books"));

    setBooks(
      snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
    );
  }, []);

  // Fetch reviews
  // const fetchReviews = useCallback(async () => {
  //   // Get books first
  //   const booksSnapshot = await getDocs(collection(db, "books"));

  //   const booksMap = {};

  //   booksSnapshot.docs.forEach((doc) => {
  //     booksMap[doc.id] = doc.data().title;
  //   });

  //   // Get reviews ordered by latest
  //   const q = query(
  //     collection(db, "reviews"),
  //     orderBy("createdAt", "desc")
  //   );

  //   const reviewSnapshot = await getDocs(q);

  //   const reviewsWithTitle = reviewSnapshot.docs.map((doc) => {
  //     const data = doc.data();

  //     return {
  //       id: doc.id,
  //       ...data,
  //       bookTitle: booksMap[data.bookId] || "Unknown Book",
  //     };
  //   });

  //   setReviews(reviewsWithTitle);
  // }, []);

  // Fetch upcoming books
  const fetchUpcoming = useCallback(async () => {
    const snapshot = await getDocs(collection(db, "upcoming"));

    setUpcomingBooks(
      snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
    );
  }, []);

  // Initial data loading
 useEffect(() => {
  let ignore = false;
  const loadDashboard = async () => {
    try {
      const [booksSnapshot, reviewsSnapshot, upcomingSnapshot] =
        await Promise.all([
          getDocs(collection(db, "books")),
          getDocs(
            query(
              collection(db, "reviews"),
              orderBy("createdAt", "desc")
            )
          ),
          getDocs(collection(db, "upcoming")),
        ]);
      if (ignore) return;
      const booksMap = {};
      booksSnapshot.docs.forEach((doc) => {
        booksMap[doc.id] = doc.data().title;
      });
      const reviewsWithTitle = reviewsSnapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          bookTitle: booksMap[data.bookId] || "Unknown Book",
        };
      });
      setBooks(
        booksSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
      setReviews(reviewsWithTitle);
      setUpcomingBooks(
        upcomingSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
    } catch (error) {
      console.error("Error loading admin dashboard:", error);
    }
  };
  loadDashboard();
  return () => {
    ignore = true;
  };
}, []);

  const uploadToCloudinary = async (file, resourceType = "auto") => {
    if (!file) return null;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", uploadPreset);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`,
      { method: "POST", body: formData },
    );

    const data = await response.json();
    return data.secure_url;
  };

  const handleAddBook = async (e) => {
    e.preventDefault();

    if (!title || !description || !coverImage || !pdfFile) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    const imageUrl = await uploadToCloudinary(coverImage, "image");
    const pdfUrl = await uploadToCloudinary(pdfFile, "auto");

    await addDoc(collection(db, "books"), {
      title,
      description,
      imageUrl,
      pdfUrl,
      createdAt: new Date(),
    });

    setTitle("");
    setDescription("");
    setCoverImage(null);
    setPdfFile(null);
    setLoading(false);

    fetchBooks();
  };

  const handleAddUpcoming = async (e) => {
    e.preventDefault();

    if (
      !upcomingTitle ||
      !upcomingDescription ||
      !upcomingImage ||
      !upcomingPdf
    ) {
      alert("Please fill all upcoming fields including PDF");
      return;
    }

    const imageUrl = await uploadToCloudinary(upcomingImage, "image");
    const pdfUrl = await uploadToCloudinary(upcomingPdf, "auto");

    await addDoc(collection(db, "upcoming"), {
      title: upcomingTitle,
      description: upcomingDescription,
      imageUrl,
      pdfUrl,
      createdAt: new Date(),
    });

    setUpcomingTitle("");
    setUpcomingDescription("");
    setUpcomingImage(null);
    setUpcomingPdf(null);

    fetchUpcoming();
    alert("Upcoming book added!");
  };

  const handleEditClick = (book) => {
    setEditingBookId(book.id);
    setEditTitle(book.title);
    setEditDescription(book.description);
  };

  const handleUpdateBook = async (id) => {
    if (!editTitle.trim() || !editDescription.trim()) {
      alert("Fields cannot be empty");
      return;
    }

    await updateDoc(doc(db, "books", id), {
      title: editTitle.trim(),
      description: editDescription.trim(),
    });

    setEditingBookId(null);
    setEditTitle("");
    setEditDescription("");

    fetchBooks();
    alert("Book updated successfully!");
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "books", id));
    fetchBooks();
  };

  const handlePublish = async (book) => {
    await addDoc(collection(db, "books"), {
      title: book.title,
      description: book.description,
      imageUrl: book.imageUrl,
      pdfUrl: book.pdfUrl,
      createdAt: new Date(),
    });

    await deleteDoc(doc(db, "upcoming", book.id));

    fetchUpcoming();
    fetchBooks();

    alert("Book published successfully!");
  };

  const handleEditUpcomingClick = (book) => {
    setEditingUpcomingId(book.id);
    setEditUpcomingTitle(book.title);
    setEditUpcomingDescription(book.description);
  };

  const handleUpdateUpcoming = async (id) => {
    if (!editUpcomingTitle.trim() || !editUpcomingDescription.trim()) {
      alert("Fields cannot be empty");
      return;
    }

    await updateDoc(doc(db, "upcoming", id), {
      title: editUpcomingTitle.trim(),
      description: editUpcomingDescription.trim(),
    });

    setEditingUpcomingId(null);
    fetchUpcoming();
    alert("Upcoming book updated!");
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/admin-login");
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="flex justify-between mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <button onClick={handleLogout} className="bg-red-600 px-4 py-2 rounded">
          Logout
        </button>
      </div>

      {/* MAIN TWO CARDS */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* MANAGE BOOKS CARD */}
        <div className="bg-gray-900 p-6 rounded-xl">
          <h2 className="text-2xl font-bold mb-6">Manage Books</h2>

          {/* Add Book Subcard */}
          <div className="bg-gray-800 p-4 rounded-lg mb-6">
            <h3 className="font-semibold mb-4">Add A Book</h3>

            <form onSubmit={handleAddBook} className="space-y-3">
              <input
                type="text"
                placeholder="Book Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-2 bg-gray-700 rounded"
              />

              <textarea
                placeholder="Book Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-2 bg-gray-700 rounded"
              />

              <input
                type="file"
                accept="image/*"
                onChange={(e) => setCoverImage(e.target.files[0])}
              />

              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => setPdfFile(e.target.files[0])}
              />

              <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 px-4 py-2 rounded"
              >
                {loading ? "Uploading..." : "Add Book"}
              </button>
            </form>
          </div>

          {/* Published Books */}
          <div>
            <h3 className="font-semibold mb-4">Published Books</h3>

            <div className="space-y-3">
              {books.map((book) => (
                <div
                  key={book.id}
                  className="bg-gray-800 p-3 rounded space-y-2"
                >
                  {editingBookId === book.id ? (
                    <>
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="w-full p-2 bg-gray-700 rounded"
                      />

                      <textarea
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        className="w-full p-2 bg-gray-700 rounded"
                      />

                      <div className="flex gap-2">
                        <button
                          onClick={() => handleUpdateBook(book.id)}
                          className="bg-green-600 px-3 py-1 rounded"
                        >
                          Save
                        </button>

                        <button
                          onClick={() => setEditingBookId(null)}
                          className="bg-gray-600 px-3 py-1 rounded"
                        >
                          Cancel
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="flex justify-between items-center">
                      <span>{book.title}</span>

                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditClick(book)}
                          className="bg-yellow-600 px-3 py-1 rounded"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(book.id)}
                          className="bg-red-600 px-3 py-1 rounded"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Check Reviews Section */}
        <div className="bg-gray-900 p-6 rounded-xl">
          <h2 className="text-2xl font-semibold mb-6">Check Reviews</h2>

          <div className="space-y-4">
            {reviews.length === 0 && (
              <p className="text-gray-400">No reviews yet.</p>
            )}

            {reviews.map((review) => (
              <div
                key={review.id}
                className="bg-gray-900 p-4 rounded-xl shadow"
              >
                <p className="text-yellow-400 font-semibold">
                  {review.bookTitle} –
                  <span className="text-white ml-2 font-normal">
                    {review.comment}
                  </span>
                </p>

                <p className="text-sm text-gray-400 mt-2">
                  {review.createdAt?.toDate
                    ? review.createdAt.toDate().toLocaleString()
                    : "Just now"}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* UPCOMING BOOKS CARD */}
        <div className="bg-gray-900 p-6 rounded-xl mt-8">
          <h2 className="text-2xl font-bold mb-6">Upcoming Books</h2>

          {/* Add Upcoming Form */}
          <div className="bg-gray-800 p-4 rounded-lg mb-6">
            <h3 className="font-semibold mb-4">Add Upcoming Book</h3>

            <form onSubmit={handleAddUpcoming} className="space-y-3">
              <input
                type="text"
                placeholder="Upcoming Title"
                value={upcomingTitle}
                onChange={(e) => setUpcomingTitle(e.target.value)}
                className="w-full p-2 bg-gray-700 rounded"
              />

              <textarea
                placeholder="Description (e.g. To Be Announced)"
                value={upcomingDescription}
                onChange={(e) => setUpcomingDescription(e.target.value)}
                className="w-full p-2 bg-gray-700 rounded"
              />

              <input
                type="file"
                accept="image/*"
                onChange={(e) => setUpcomingImage(e.target.files[0])}
              />

              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => setUpcomingPdf(e.target.files[0])}
              />

              <button className="bg-blue-600 px-4 py-2 rounded">
                Add Upcoming
              </button>
            </form>
          </div>

          {/* Upcoming List */}
          <div className="space-y-3">
            {upcomingBooks.map((book) => (
              <div key={book.id} className="bg-gray-800 p-3 rounded space-y-2">
                {editingUpcomingId === book.id ? (
                  <>
                    <input
                      type="text"
                      value={editUpcomingTitle}
                      onChange={(e) => setEditUpcomingTitle(e.target.value)}
                      className="w-full p-2 bg-gray-700 rounded"
                    />

                    <textarea
                      value={editUpcomingDescription}
                      onChange={(e) =>
                        setEditUpcomingDescription(e.target.value)
                      }
                      className="w-full p-2 bg-gray-700 rounded"
                    />

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleUpdateUpcoming(book.id)}
                        className="bg-green-600 px-3 py-1 rounded"
                      >
                        Save
                      </button>

                      <button
                        onClick={() => setEditingUpcomingId(null)}
                        className="bg-gray-600 px-3 py-1 rounded"
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="flex justify-between items-center">
                    <span>{book.title}</span>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditUpcomingClick(book)}
                        className="bg-yellow-600 px-3 py-1 rounded"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handlePublish(book)}
                        className="bg-green-600 px-3 py-1 rounded"
                      >
                        Publish
                      </button>

                      <button
                        onClick={() =>
                          deleteDoc(doc(db, "upcoming", book.id)).then(
                            fetchUpcoming,
                          )
                        }
                        className="bg-red-600 px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
