import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import BookDetails from "./pages/BookDetails";
import AboutAuthor from "./pages/AboutAuthor";
import Upcoming from "./pages/Upcoming";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AccessDenied from "./pages/AccessDenied";
import Books from "./pages/Books";
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase/firebaseConfig";
import product_tag from "./assets/logos/product_tag.png";
import { Analytics } from "@vercel/analytics/react";

const PrivateRoute = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) return <p>Loading...</p>;

  return user ? children : <Navigate to="/access-denied" />;
};
export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<Books />} />
        <Route path="/book/:id" element={<BookDetails />} />
        <Route path="/about" element={<AboutAuthor />} />
        <Route path="/upcoming" element={<Upcoming />} />
        <Route path="/admin" element={<AdminLogin />} />

        <Route
          path="/admin-dashboard"
          element={
            <PrivateRoute>
              <AdminDashboard />
            </PrivateRoute>
          }
        />

        <Route path="/access-denied" element={<AccessDenied />} />
      </Routes>

      <Footer />

      {/* ================= Sticky Product Badge (All Routes) ================= */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-center">
        <img
          src={product_tag}
          alt="A DareHack Product"
          className="
    w-40 md:w-48
    h-auto
    object-contain
    transition-all duration-300
    hover:scale-105
    drop-shadow-lg
  "
        />
      </div>
      <Analytics />
    </Router>
  );
}
