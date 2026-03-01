import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/admin-dashboard");
    } catch (error) {
      alert("Login failed: " + error.message);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-black text-white">
      <form
        onSubmit={login}
        className="bg-gray-900 p-10 rounded-2xl w-96 text-center
             border border-gray-800
             shadow-lg
             transition-all duration-300
             hover:shadow-2xl hover:shadow-yellow-400/30
             hover:border-yellow-400/50"
      >
        <h2 className="text-2xl mb-6 text-yellow-400 tracking-wide">
          Admin Login
        </h2>

        <input
          className="w-full p-3 mb-4 bg-black 
               border border-gray-700 
               rounded-xl text-white
               transition-all duration-300
               focus:outline-none
               focus:ring-2 focus:ring-yellow-400
               focus:border-yellow-400
               hover:border-yellow-400/50"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full p-3 mb-6 bg-black 
               border border-gray-700 
               rounded-xl text-white
               transition-all duration-300
               focus:outline-none
               focus:ring-2 focus:ring-yellow-400
               focus:border-yellow-400
               hover:border-yellow-400/50"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 
               text-black font-semibold
               py-2 rounded-xl
               transition-all duration-300
               hover:from-yellow-500 hover:to-yellow-600
               hover:shadow-lg hover:shadow-yellow-500/40
               hover:scale-[1.03]"
        >
          Login
        </button>
      </form>
    </div>
  );
}
