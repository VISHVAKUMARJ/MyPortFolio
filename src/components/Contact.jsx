import { useState } from "react";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(name, email, message);

    setSuccess(true);

    setName("");
    setEmail("");
    setMessage("");

    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  };

  return (
    <div
      id="contact"
      className="w-full px-6 py-16 text-center 
      bg-gray-100 dark:bg-gray-800 text-black dark:text-white"
    >
      <h2 className="text-3xl font-bold mb-6">Contact Me</h2>

      {success && (
        <p className="text-green-500 mb-4">
          Message sent successfully ✅
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto flex flex-col gap-4"
      >
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="p-3 border rounded"
        />

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="p-3 border rounded"
        />

        <textarea
          placeholder="Enter message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="p-3 border rounded"
        />

        <button
          type="submit"
          className="bg-black text-white py-3 rounded 
          hover:bg-gray-800 hover:scale-105 
          transition duration-300"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;