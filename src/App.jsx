import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./App.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">MiniSite</div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}

function Home() {
  return (
    <div className="page">
      <section className="hero">
        <div>
          <p className="small-title">WELCOME</p>

          <h1>
            My <span>Mini Site</span>
          </h1>

          <p className="description">
            A simple React website built with React Router.
            Explore the pages and send us a message.
          </p>

          <div className="buttons">
            <Link to="/about" className="primary-btn">
              Learn More
            </Link>

            <Link to="/contact" className="secondary-btn">
              Contact Us
            </Link>
          </div>
        </div>

        <div className="hero-card">
          <div className="icon">⚛</div>
          <h2>Built with React</h2>
          <p>Simple. Clean. Functional.</p>
        </div>
      </section>
    </div>
  );
}

function About() {
  return (
    <div className="page">
      <div className="content-card">
        <p className="small-title">ABOUT US</p>

        <h1>About My Mini Site</h1>

        <p>
          This website is a simple four-page React application.
          It demonstrates the basic features of React Router.
        </p>

        <p>
          Users can move between pages without reloading the browser.
          The Contact page also includes a working form.
        </p>

        <div className="info-box">
          <h3>What we use</h3>
          <ul>
            <li>React</li>
            <li>React Router</li>
            <li>useState</li>
            <li>useNavigate</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function Contact() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (name.trim() === "" || email.trim() === "") {
      setError("Please enter your name and email.");
      return;
    }

    setError("");
    navigate("/thank-you");
  }

  return (
    <div className="page">
      <div className="form-card">
        <p className="small-title">GET IN TOUCH</p>

        <h1>Contact Us</h1>

        <p className="form-description">
          Have a question? Send us a message.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Name</label>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Message</label>

          <textarea
            placeholder="Write your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          ></textarea>

          {error && <p className="error">{error}</p>}

          <button type="submit" className="submit-btn">
            Send Message →
          </button>
        </form>
      </div>
    </div>
  );
}

function ThankYou() {
  return (
    <div className="page">
      <div className="thank-card">
        <div className="success-icon">✓</div>

        <h1>Thank You!</h1>

        <p>
          Your message has been successfully submitted.
        </p>

        <Link to="/" className="primary-btn">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/thank-you" element={<ThankYou />} />
      </Routes>

      <footer>
        <p>© 2026 MiniSite. Built with React.</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;