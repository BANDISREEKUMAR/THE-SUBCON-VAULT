import { useState } from "react";

export default function ContactForm() {
  const [message, setMessage] = useState("");

  return (
    <div className="bg-black text-white p-10">
      <h2 className="text-2xl font-bold mb-6">Contact</h2>

      <textarea
        className="w-full bg-gray-900 p-4 rounded-xl"
        placeholder="Send your message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button className="bg-purple-700 mt-4 px-6 py-2 rounded-xl">
        Send
      </button>
    </div>
  );
}