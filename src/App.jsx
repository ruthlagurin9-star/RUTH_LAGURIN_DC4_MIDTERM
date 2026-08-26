import { useState } from "react";
import {
  Routes,
  Route,
  Link,
  useNavigate,
  useParams,
  useLocation
} from "react-router-dom";

// ===============================
// EVENT DATA
// ===============================

const events = [
  {
    id: 1,
    title: "Web Development Workshop",
    date: "September 10, 2026",
    location: "IT Laboratory",
    description:
      "Learn the basics of modern web development using HTML, CSS, JavaScript, and React."
  },
  {
    id: 2,
    title: "Tech Career Talk",
    date: "September 15, 2026",
    location: "University Auditorium",
    description:
      "Listen to industry professionals discuss careers, skills, and opportunities in IT."
  },
  {
    id: 3,
    title: "Mobile App Development",
    date: "September 20, 2026",
    location: "Computer Laboratory 2",
    description:
      "Discover how mobile applications are designed and developed using modern frameworks."
  }
];

// ===============================
// NAVBAR
// ===============================

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          EventHub
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/events">Events</Link>
          <Link to="/register">Register</Link>
        </div>
      </div>
    </nav>
  );
}

// ===============================
// HOME PAGE
// ===============================

function Home() {
  return (
    <div className="page">
      <section className="hero">
        <h1>Welcome to EventHub</h1>

        <p>
          Discover upcoming events, workshops, and activities organized
          for students.
        </p>

        <Link to="/events" className="button">
          View Events
        </Link>
      </section>

      <section className="content">
        <h2>About EventHub</h2>

        <p>
          EventHub is a simple event management website where students can
          browse upcoming events and register to attend.
        </p>
      </section>
    </div>
  );
}

// ===============================
// EVENTS PAGE
// ===============================

function Events() {
  return (
    <div className="page">
      <h1>Upcoming Events</h1>

      <div className="event-grid">
        {events.map((event) => (
          <div className="event-card" key={event.id}>
            <h2>{event.title}</h2>

            <p>
              <strong>Date:</strong> {event.date}
            </p>

            <p>
              <strong>Location:</strong> {event.location}
            </p>

            <p>{event.description}</p>

            <Link
              to={`/events/${event.id}`}
              className="button"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

// ===============================
// EVENT DETAILS PAGE
// ===============================

function EventDetails() {
  const { id } = useParams();

  const event = events.find(
    (event) => event.id === Number(id)
  );

  if (!event) {
    return (
      <div className="page">
        <h1>Event Not Found</h1>

        <p>
          The event you are looking for does not exist.
        </p>

        <Link to="/events" className="button">
          Back to Events
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="details-card">
        <h1>{event.title}</h1>

        <p>
          <strong>Date:</strong> {event.date}
        </p>

        <p>
          <strong>Location:</strong> {event.location}
        </p>

        <p>
          <strong>Description:</strong>
        </p>

        <p>{event.description}</p>

        <div className="details-buttons">
          <Link to="/register" className="button">
            Register for Event
          </Link>

          <Link to="/events" className="secondary-button">
            Back to Events
          </Link>
        </div>
      </div>
    </div>
  );
}

// ===============================
// REGISTER PAGE
// ===============================

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    event: ""
  });

  const [errors, setErrors] = useState({});

  // Controlled input handler
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    // Remove error while typing
    setErrors({
      ...errors,
      [name]: ""
    });
  }

  // Validation
  function validate() {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!formData.email.includes("@")) {
      newErrors.email = "Email must contain an @ symbol.";
    }

    // Event validation
    if (!formData.event) {
      newErrors.event = "Please select an event.";
    }

    return newErrors;
  }

  // Submit form
  function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validate();

    setErrors(validationErrors);

    // Stop submission if there are errors
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // Redirect to confirmation
    navigate("/confirmation", {
      state: {
        name: formData.name,
        email: formData.email,
        event: formData.event
      }
    });
  }

  return (
    <div className="page">
      <div className="form-container">
        <h1>Register for an Event</h1>

        <form onSubmit={handleSubmit}>

          {/* NAME */}
          <div className="form-group">
            <label htmlFor="name">
              Full Name
            </label>

            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />

            {errors.name && (
              <p className="error">{errors.name}</p>
            )}
          </div>

          {/* EMAIL */}
          <div className="form-group">
            <label htmlFor="email">
              Email
            </label>

            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@email.com"
            />

            {errors.email && (
              <p className="error">{errors.email}</p>
            )}
          </div>

          {/* EVENT */}
          <div className="form-group">
            <label htmlFor="event">
              Select Event
            </label>

            <select
              id="event"
              name="event"
              value={formData.event}
              onChange={handleChange}
            >
              <option value="">
                -- Select an event --
              </option>

              {events.map((event) => (
                <option
                  key={event.id}
                  value={event.title}
                >
                  {event.title}
                </option>
              ))}
            </select>

            {errors.event && (
              <p className="error">{errors.event}</p>
            )}
          </div>

          <button type="submit" className="button">
            Submit Registration
          </button>
        </form>
      </div>
    </div>
  );
}

// ===============================
// CONFIRMATION PAGE
// ===============================

function Confirmation() {
  const location = useLocation();

  const registration = location.state;

  if (!registration) {
    return (
      <div className="page">
        <div className="details-card">
          <h1>No Registration Found</h1>

          <p>
            Please complete the registration form first.
          </p>

          <Link to="/register" className="button">
            Go to Registration
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="confirmation-card">
        <h1>Registration Successful!</h1>

        <p>
          Thank you for registering,{" "}
          <strong>{registration.name}</strong>.
        </p>

        <div className="registration-info">
          <p>
            <strong>Name:</strong> {registration.name}
          </p>

          <p>
            <strong>Email:</strong> {registration.email}
          </p>

          <p>
            <strong>Event:</strong> {registration.event}
          </p>
        </div>

        <Link to="/events" className="button">
          Browse More Events
        </Link>
      </div>
    </div>
  );
}

// ===============================
// APP
// ===============================

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/events" element={<Events />} />

        <Route
          path="/events/:id"
          element={<EventDetails />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/confirmation"
          element={<Confirmation />}
        />
      </Routes>
    </>
  );
}

export default App;