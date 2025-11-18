import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Mail.css";

function EmailForm() {
  const [emails, setEmails] = useState("");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [name,seName]=useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("UserToken");
    axios.get("http://localhost:5000/user/home",{headers:{Authorization:`Bearer ${token}`}}).then((res)=>seName(res.data.user.name))
    if (!token) navigate("/");
     
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("UserToken");
    if (!token) {
      alert("Please login first");
      navigate("/");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/mail/send",
        { emails, title, message },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(res.data.message);
      setEmails("");
      setTitle("");
      setMessage("");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error sending email");
      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.removeItem("UserToken");
        navigate("/");
      }
    }
  };

  return (
    <div className="email-container">
        <h1 className="h11">Welcome {name}....</h1><br/>
      <h2>Send Email</h2>
      <form onSubmit={handleSubmit} className="email-form">
        <input
          type="text"
          placeholder="Enter emails (comma separated)"
          value={emails}
          onChange={(e) => setEmails(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        ></textarea>
        <button type="submit">Send</button>
      </form>
      <button
        className="logout-button"
        onClick={() => {
          localStorage.removeItem("UserToken");
          navigate("/");
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default EmailForm;
