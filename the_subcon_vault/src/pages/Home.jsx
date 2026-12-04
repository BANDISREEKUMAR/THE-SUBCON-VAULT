
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

import cover1 from "../assets/covers/cover1.jpg";
import cover2 from "../assets/covers/cover2.jpg";
import cover3 from "../assets/covers/cover3.jpg";

export default function Home() {
  const images = [cover1, cover2, cover3];

  const [books, setBooks] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [transitionEnabled, setTransitionEnabled] = useState(true);

  /* ================= FETCH BOOKS FOR GALLERY ================= */
  useEffect(() => {
    let ignore = false;

    const fetchBooks = async () => {
      try {
        const q = query(
          collection(db, "books"),
          orderBy("createdAt", "desc")
        );

        const snapshot = await getDocs(q);

        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        if (!ignore) {
          setBooks(data);
        }
      } catch (error) {
        console.error("Error fetching gallery books:", error);
      }
    };

    fetchBooks();

    return () => {
      ignore = true;
    };
  }, []);

  const galleryImages =
    books.length > 0
      ? [...books, books[0]]
      : [...images, images[0]];

  /* ================= SLIDER AUTO MOVE ================= */
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  /* ================= SLIDER TRANSITION ================= */
  useEffect(() => {
    const length = books.length > 0 ? books.length : images.length;

    let timeout;

    if (currentIndex === length) {
      timeout = setTimeout(() => {
        setTransitionEnabled(false);
        setCurrentIndex(0);
      }, 700);
    }

    return () => {
      if (timeout) {
        clearTimeout(timeout);
      }
    };
  }, [currentIndex, books.length, images.length]);

  /* ================= RE-ENABLE TRANSITION ================= */
  useEffect(() => {
    if (!transitionEnabled) {
      requestAnimationFrame(() => {
        setTransitionEnabled(true);
      });
    }
  }, [transitionEnabled]);

  const prevSlide = () => {
    const length = books.length > 0 ? books.length : images.length;

    if (currentIndex === 0) {
      setCurrentIndex(length - 1);
    } else {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => prev + 1);
  };

  return (
    <div className="bg-black text-white min-h-screen">
      {/* ===================== CENTER DIVIDER ===================== */}
      <div className="flex justify-center">
        <div className="w-32 h-[2px] bg-yellow-500 my-6"></div>
      </div>

      {/* ===================== GALLERY SECTION ===================== */}
      <div
        className="relative w-full bg-black flex items-center justify-center overflow-hidden 
        h-[320px] sm:h-[420px] md:h-[500px] px-2 sm:px-4"
      >
        <div
          className={`flex h-full ${
            transitionEnabled
              ? "transition-transform duration-700 ease-in-out"
              : ""
          }`}
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {galleryImages.map((item, index) => (
            <div
              key={index}
              className="w-full flex items-center justify-center flex-shrink-0"
            >
              <div className="relative group flex items-center justify-center">

                {/* NEW RELEASE TAG */}
                {books.length > 0 && index === 0 && (
                  <div className="absolute top-3 left-3 bg-yellow-500 text-black text-xs font-bold px-3 py-1 rounded shadow-lg z-20">
                    NEW RELEASE
                  </div>
                )}

                {/* Glow Background */}
                <div
                  className="absolute inset-0 rounded-lg blur-2xl opacity-40 
                  bg-yellow-500 group-hover:opacity-70 transition duration-500"
                ></div>

                {/* Dynamic Image */}
                <img
                  src={
                    books.length > 0
                      ? item.coverImage || item.imageUrl || item.coverUrl
                      : item
                  }
                  alt="Book Cover"
                  className="relative 
                    max-h-[240px] sm:max-h-[320px] md:max-h-[420px] 
                    w-auto object-contain rounded-lg 
                    transition duration-500 
                    group-hover:scale-105 
                    group-hover:shadow-[0_0_40px_#facc15]"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 
          bg-black/60 hover:bg-yellow-500 hover:text-black 
          px-3 sm:px-4 py-2 text-lg sm:text-xl transition duration-300"
        >
          ❮
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 
          bg-black/60 hover:bg-yellow-500 hover:text-black 
          px-3 sm:px-4 py-2 text-lg sm:text-xl transition duration-300"
        >
          ❯
        </button>
      </div>

      {/* ===================== REST OF YOUR CODE ===================== */}

      <div className="flex justify-center">
        <div className="w-40 h-[2px] bg-yellow-500 my-10"></div>
      </div>

      <div className="px-6 sm:px-10 py-16 text-center max-w-5xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-yellow-400 tracking-wide">
          Welcome to The Subcon Vault
        </h1>

        <p className="text-base sm:text-lg leading-relaxed text-gray-300 mb-6">
          The Subcon Vault is a refined psychological fiction universe built on
          realism, intellect, and emotional depth. Each book explores the
          intricate layers of the human subconscious — from moral conflicts and
          investigative intensity to the silent wars within gifted minds.
        </p>

        <p className="text-base sm:text-lg leading-relaxed text-gray-400 mb-8">
          I focus on writing clean, meaningful narratives grounded in reality.
          Every story is crafted with research-driven insight, relatable
          characters, and authentic emotional journeys. No unnecessary
          exaggerations — only immersive storytelling that resonates with real
          experiences and intelligent curiosity.
        </p>

        <Link
          to="/books"
          className="inline-block mt-4 px-8 py-3 border border-yellow-500 text-yellow-400 font-semibold tracking-wide transition-all duration-300 hover:bg-yellow-500 hover:text-black hover:shadow-[0_0_20px_#facc15]"
        >
          Explore Books
        </Link>
      </div>
    </div>
  );
}
