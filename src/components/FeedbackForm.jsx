import { useState } from "react";

function FeedbackForm() {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem("name", name);
    localStorage.setItem("message", msg);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Enter message"
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
      />

      <br /><br />

      <button type="submit">Submit</button>
    </form>
  );
}

export default FeedbackForm;