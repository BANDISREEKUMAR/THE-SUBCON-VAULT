import { useState } from "react";

export default function Footer() {
  const [name, setName] = useState("");
  const [purpose, setPurpose] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !purpose) {
      setStatus("Please fill all fields.");
      return;
    }

    try {
      await fetch("https://formspree.io/f/xkoveljr", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, purpose }),
      });

      setStatus("Collaboration request sent successfully!");
      setName("");
      setPurpose("");
    } catch (error) {
      setStatus("Something went wrong. Try again.",error);
    }
  };

  return (
    <footer className="bg-black text-gray-300 border-t border-gray-800 relative">
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/** Used for bottom shade under the navbar */}
        <div
          className="absolute top-0 left-0 w-full h-[3px] 
                bg-gradient-to-r 
                from-transparent 
                via-yellow-400 
                to-transparent 
                blur-[0.5px]"
        ></div>
        {/* Collaboration Form */}
        <div className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800">
          <h2 className="text-xl text-yellow-400 mb-4 text-center">
            Want to Collaborate? Reach Out!
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 rounded-lg bg-black border border-gray-700 text-white focus:ring-2 focus:ring-yellow-400 focus:outline-none"
            />

            <textarea
              placeholder="Purpose of Collaboration"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="w-full p-3 rounded-lg bg-black border border-gray-700 text-white focus:ring-2 focus:ring-yellow-400 focus:outline-none"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-semibold py-2 rounded-lg hover:shadow-lg hover:shadow-yellow-400/40 transition"
            >
              Submit
            </button>
          </form>

          {status && (
            <p className="text-center text-sm text-gray-400 mt-3">{status}</p>
          )}
        </div>

        {/* Copyright */}
        <div className="mt-10 text-center text-sm text-gray-500">
          <p>
            All Copy Rights are Reserved under section © 2026 by DAREHACK
            PRODUCTIONS.
          </p>
          <p>Designed & Developed by SREEKUMAR BANDI</p>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center items-center gap-6 mt-4 text-gray-400">
          <a
            href="https://www.amazon.com/stores/SREE-KUMAR-BANDI/author/B0F796YCVV"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-yellow-400 transition"
          >
            <i className="fab fa-amazon text-xl"></i>
          </a>

          <a
            href="https://github.com/BANDISREEKUMAR"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-yellow-400 transition"
          >
            <i className="fab fa-github text-xl"></i>
          </a>

          <a
            href="https://www.linkedin.com/in/bandi-sreekumar-44bbb2272"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-yellow-400 transition"
          >
            <i className="fab fa-linkedin text-xl"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}
