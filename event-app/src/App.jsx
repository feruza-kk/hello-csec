import React, { useEffect, useState } from "react";
import {
  Routes,
  Route,
  Link,
  NavLink,
  useParams,
  useNavigate,
  useLocation,
} from "react-router-dom";

// Sample data for the demo API
const sampleEvents = [
  {
    id: "1",
    title: "Music Festival",
    category: "Music",
    date: "2027-05-15",
    time: "18:00",
    location: "City Arena",
    description:
      "Enjoy an exciting evening of live music, performances and community activities.",
  },
  {
    id: "2",
    title: "Web Development Workshop",
    category: "Technology",
    date: "2027-05-22",
    time: "10:00",
    location: "Tech Center",
    description:
      "Learn the basics of modern web development through hands-on activities.",
  },
  {
    id: "3",
    title: "Art Exhibition",
    category: "Art",
    date: "2027-06-05",
    time: "14:00",
    location: "City Gallery",
    description:
      "Discover paintings, sculptures and creative works from local artists.",
  },
  {
    id: "4",
    title: "Community Food Fair",
    category: "Community",
    date: "2027-06-12",
    time: "12:00",
    location: "Central Park",
    description:
      "Explore delicious food from local vendors and meet your community.",
  },
];

const categories = ["Music", "Technology", "Art", "Community"];

const STORAGE_KEY = "eventhub-created-events";

const API_URL =
  "data:application/json;charset=utf-8," +
  encodeURIComponent(JSON.stringify(sampleEvents));

function getSavedEvents() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function formatDate(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// Shared navigation
function Navbar() {
  const { pathname } = useLocation();

  return (
    <header className="header">
      <div className="nav-container">
        <Link to="/" className="logo">
         EventHub
        </Link>

        <nav className="nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive || pathname.startsWith("/events/")
                ? "active"
                : ""
            }
          >
            Events
          </NavLink>

          <NavLink to="/create">Create Event</NavLink>

          <NavLink to="/about">About</NavLink>
        </nav>
      </div>
    </header>
  );
}

// Individual event card
function EventCard({ event }) {
  return (
    <article className="event-card">
      

      <div className="card-content">
        <span className="category">{event.category}</span>

        <h2>{event.title}</h2>

        <p className="event-info">
           {formatDate(event.date)}
        </p>

        <p className="event-info">
           {event.location}
        </p>

        <Link to={`/events/${event.id}`} className="detail-link">
          View Details →
        </Link>
      </div>
    </article>
  );
}

// Home page
function Home({ events, loading, error, retry }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredEvents = events.filter((event) => {
    const matchesSearch = `${event.title} ${event.location}`
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesCategory =
      category === "All" || event.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">DISCOVER YOUR COMMUNITY</p>

          <h1>Find your next event.</h1>

          <p className="hero-text">
            Explore exciting events, meet new people and share
            your own experiences.
          </p>

          <Link to="/create" className="primary-button">
            Create Event
          </Link>
        </div>
      </section>

      <section className="events-section">
        <div className="section-heading">
          <h2>Upcoming Events</h2>
          <span className="count">{filteredEvents.length} events</span>
        </div>

        <div className="filters">
          <input
            type="search"
            placeholder="Search events or locations..."
            aria-label="Search events"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            aria-label="Filter by category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>

            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {loading && (
          <p className="status" role="status">
            Loading events...
          </p>
        )}

        {error && (
          <div className="status error" role="alert">
            <p>{error}</p>
            <button onClick={retry}>Try Again</button>
          </div>
        )}

        {!loading && !error && filteredEvents.length === 0 && (
          <p className="status">
            No events found. Try another search or create an event.
          </p>
        )}

        <div className="event-grid">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </>
  );
}

// Event detail page
function EventDetail({ events, loading, error, retry }) {
  const { id } = useParams();

  const event = events.find((item) => item.id === id);

  if (!event && loading) {
    return <p className="status">Loading event...</p>;
  }

  if (!event && error) {
    return (
      <div className="status error" role="alert">
        <p>{error}</p>
        <button onClick={retry}>Try Again</button>
      </div>
    );
  }

  if (!event) {
    return <NotFound />;
  }

  return (
    <section className="panel">
      <Link to="/" className="back-link">
        ← Back to Events
      </Link>

      <span className="category">{event.category}</span>

      <h1>{event.title}</h1>

      <div className="detail-info">
        <p>📅 Date: {formatDate(event.date)}</p>
        <p>🕒 Time: {event.time}</p>
        <p>📍 Location: {event.location}</p>
      </div>

      <h2>About This Event</h2>
      <p>{event.description}</p>
    </section>
  );
}

// Create event page
function CreateEvent({ onAddEvent }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    category: "",
    date: "",
    time: "",
    location: "",
    description: "",
  });

  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setSaveError("");
  }

  function validateForm() {
    const newErrors = {};

    if (form.title.trim().length < 3) {
      newErrors.title = "Enter at least 3 characters.";
    }

    if (!categories.includes(form.category)) {
      newErrors.category = "Please select a category.";
    }

    if (!form.date) {
      newErrors.date = "Please select a date.";
    }

    if (!form.time) {
      newErrors.time = "Please select a time.";
    }

    if (form.location.trim().length < 3) {
      newErrors.location = "Enter a valid location.";
    }

    if (form.description.trim().length < 10) {
      newErrors.description = "Enter at least 10 characters.";
    }

    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validateForm();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const newEvent = {
      ...form,
      title: form.title.trim(),
      location: form.location.trim(),
      description: form.description.trim(),
      id: crypto.randomUUID(),
    };

    const saved = onAddEvent(newEvent);

    if (!saved) {
      setSaveError("Could not save the event. Check browser storage.");
      return;
    }

    // Navigate without refreshing the page
    navigate("/");
  }

  function renderInput(name, label, type = "text") {
    return (
      <div className="form-group">
        <label htmlFor={name}>{label}</label>

        <input
          id={name}
          name={name}
          type={type}
          value={form[name]}
          onChange={handleChange}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `${name}-error` : undefined}
          maxLength={type === "text" ? 100 : undefined}
          required
        />

        {errors[name] && (
          <small id={`${name}-error`} className="field-error">
            {errors[name]}
          </small>
        )}
      </div>
    );
  }

  return (
    <section className="panel">
      <p className="eyebrow">SHARE AN EXPERIENCE</p>
      <h1>Create Event</h1>
      <p>Fill in the form below to publish a new event.</p>

      <form onSubmit={handleSubmit} noValidate>
        {renderInput("title", "Event Name")}

        <div className="form-group">
          <label htmlFor="category">Category</label>

          <select
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
            aria-invalid={!!errors.category}
            aria-describedby={errors.category ? "category-error" : undefined}
            required
          >
            <option value="">Select Category</option>

            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          {errors.category && (
            <small id="category-error" className="field-error">
              {errors.category}
            </small>
          )}
        </div>

        <div className="form-row">
          {renderInput("date", "Date", "date")}
          {renderInput("time", "Time", "time")}
        </div>

        {renderInput("location", "Location")}

        <div className="form-group">
          <label htmlFor="description">Description</label>

          <textarea
            id="description"
            name="description"
            rows="5"
            maxLength="1000"
            value={form.description}
            onChange={handleChange}
            aria-invalid={!!errors.description}
            aria-describedby={
              errors.description ? "description-error" : undefined
            }
            required
          />

          {errors.description && (
            <small id="description-error" className="field-error">
              {errors.description}
            </small>
          )}
        </div>

        {saveError && (
          <p className="field-error" role="alert">{saveError}</p>
        )}

        <div className="form-actions">
          <button type="submit" className="primary-button">
            Publish Event
          </button>

          <Link to="/" className="back-link">
            Cancel
          </Link>
        </div>
      </form>
    </section>
  );
}

// About page
function About() {
  return (
    <section className="panel">
      <p className="eyebrow">ABOUT US</p>

      <h1>About EventHub</h1>

      <p>
        EventHub is a simple event discovery application where
        users can browse events, view event details and create
        their own events.
      </p>

      <h2>Features</h2>

      <ul>
        <li>Browse upcoming events</li>
        <li>Search and filter events</li>
        <li>View event details</li>
        <li>Create new events</li>
        <li>Save created events in your browser</li>
        <li>Responsive mobile design</li>
      </ul>

      <Link to="/" className="primary-button">
        Explore Events
      </Link>
    </section>
  );
}

// 404 page
function NotFound() {
  return (
    <section className="panel not-found">
      <p className="eyebrow">ERROR 404</p>
      <h1>Page Not Found</h1>
      <p>The page or event you requested could not be found.</p>

      <Link to="/" className="primary-button">
        Back to Home
      </Link>
    </section>
  );
}

// Main application
export default function App() {
  const [apiEvents, setApiEvents] = useState([]);
  const [createdEvents, setCreatedEvents] = useState(getSavedEvents);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  // Load events using useEffect
  useEffect(() => {
    const controller = new AbortController();

    async function fetchEvents() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to load events");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid event data");
        }

        setApiEvents(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Unable to load events. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchEvents();

    return () => controller.abort();
  }, [attempt]);

  function addEvent(event) {
    const updated = [event, ...createdEvents];

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setCreatedEvents(updated);
      return true;
    } catch {
      return false;
    }
  }

  function retry() {
    setAttempt((previous) => previous + 1);
  }

  const events = [...createdEvents, ...apiEvents];

  const eventProps = {
    events,
    loading,
    error,
    retry,
  };

  return (
    <div className="app">
      <Navbar />

      <main className="container">
        <Routes>
          <Route
            path="/"
            element={<Home {...eventProps} />}
          />

          <Route
            path="/events/:id"
            element={<EventDetail {...eventProps} />}
          />

          <Route
            path="/create"
            element={<CreateEvent onAddEvent={addEvent} />}
          />

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="*"
            element={<NotFound />}
          />
        </Routes>
      </main>

      <footer className="footer">
        © 2027 EventHub · Event Discovery App
      </footer>
    </div>
  );
}