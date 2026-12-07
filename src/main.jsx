import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const categories = [
  "All",
  "Furniture",
  "Clothing",
  "Electronics",
  "Sports",
  "Books",
  "Cameras",
  "Kids",
];

const imagePath = (filename) => `${import.meta.env.BASE_URL}images/${filename}`;

const products = [
  {
    id: 1,
    title: "Mustard velvet armchair",
    price: 120,
    condition: "Like new",
    location: "Alberta Arts",
    distance: "1.2 mi",
    category: "Furniture",
    image: imagePath("armchair.jpg"),
    alt: "Mustard velvet armchair",
  },
  {
    id: 2,
    title: "Vintage steel road bike",
    price: 260,
    condition: "Good",
    location: "Sellwood",
    distance: "3.4 mi",
    category: "Sports",
    image: imagePath("road-bike.jpg"),
    alt: "Classic steel road bicycle",
  },
  {
    id: 3,
    title: "35mm film camera + lens",
    price: 95,
    condition: "Great",
    location: "Mississippi",
    distance: "2.1 mi",
    category: "Cameras",
    image: imagePath("film-camera.jpg"),
    alt: "Vintage film camera and lens",
  },
  {
    id: 4,
    title: "Vintage Levi's denim jacket",
    price: 48,
    condition: "Good",
    location: "Hawthorne",
    distance: "4.0 mi",
    category: "Clothing",
    image: imagePath("denim-jacket.jpg"),
    alt: "Blue vintage denim jacket",
  },
  {
    id: 5,
    title: "Ceramic table lamp",
    price: 35,
    condition: "Like new",
    location: "Kenton",
    distance: "5.2 mi",
    category: "Furniture",
    image: imagePath("table-lamp.jpg"),
    alt: "Ceramic table lamp on a wooden sideboard",
  },
  {
    id: 6,
    title: "Classic novels bundle (12)",
    price: 30,
    condition: "Good",
    location: "Foster-Powell",
    distance: "3.8 mi",
    category: "Books",
    image: imagePath("novels.jpg"),
    alt: "A stack of classic hardback novels",
  },
  {
    id: 7,
    title: "Solid oak side table",
    price: 75,
    condition: "Fair",
    location: "St. Johns",
    distance: "6.1 mi",
    category: "Furniture",
    image: imagePath("side-table.jpg"),
    alt: "Simple solid wood side table",
  },
  {
    id: 8,
    title: "Turntable record player",
    price: 110,
    condition: "Great",
    location: "Division",
    distance: "2.7 mi",
    category: "Electronics",
    image: imagePath("turntable.jpg"),
    alt: "Wooden vintage turntable and vinyl record",
  },
];

function Icon({ name, size = 18, fill = "none" }) {
  const paths = {
    arrow: <><path d="M4 12h16" /><path d="m13 5 7 7-7 7" /></>,
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z" /><path d="M4 5.5v14A2.5 2.5 0 0 1 6.5 17H20" /></>,
    camera: <><path d="M14 4h-4l-2 3H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-4z" /><circle cx="12" cy="13" r="3" /></>,
    cart: <><path d="M3 5h2l2.2 10.2A2 2 0 0 0 9.2 17H18a2 2 0 0 0 1.9-1.4L22 9H7" /><circle cx="10" cy="21" r="1" /><circle cx="18" cy="21" r="1" /></>,
    chat: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" /></>,
    clothes: <><path d="m8 5-4 2-2 4 4 2 2-3v11h12V10l2 3 4-2-2-4-4-2-3 2h-4z" /></>,
    heart: <><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z" /></>,
    laptop: <><rect x="4" y="4" width="16" height="12" rx="1" /><path d="M2 20h20l-2-4H4z" /></>,
    leaf: <><path d="M20 4c-9 0-15 4-15 11a5 5 0 0 0 5 5c7 0 11-7 10-16z" /><path d="M4 21c3-5 7-8 12-11" /></>,
    location: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z" /><circle cx="12" cy="10" r="2.5" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    recycle: <><path d="m7 7 2-3h5l2 3M5 12l-2 4 3 4h5M19 12l2 4-3 4h-4" /><path d="m5 7 2 4-4 1M19 7l-4 1 1-4M12 20l-2-4 4-1" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    sports: <><circle cx="12" cy="12" r="9" /><path d="M3.5 9h17M3.5 15h17M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>,
    star: <><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z" /></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    check: <><path d="m5 12 4 4L19 6" /></>,
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function ProductCard({ product, isSaved, onToggleSave }) {
  return (
    <article className="product-card reveal">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.alt} loading="lazy" />
        <span className="condition-tag">{product.condition}</span>
        <button
          className={`favorite-button${isSaved ? " is-saved" : ""}`}
          type="button"
          aria-label={`${isSaved ? "Remove" : "Save"} ${product.title} ${isSaved ? "from" : "to"} favorites`}
          aria-pressed={isSaved}
          onClick={() => onToggleSave(product.id)}
        >
          <Icon name="heart" size={17} fill={isSaved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="product-details">
        <div className="product-name-price">
          <h3>{product.title}</h3>
          <span className="product-price">${product.price}</span>
        </div>
        <p className="product-location">
          <Icon name="location" size={13} />
          {product.location} · {product.distance}
        </p>
      </div>
    </article>
  );
}

function SellDialog({ open, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) {
      setSubmitted(false);
      return;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.classList.add("dialog-open");
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("dialog-open");
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section
        className="sell-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sell-dialog-title"
      >
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Close dialog">
          ×
        </button>
        {submitted ? (
          <div className="success-message" role="status">
            <span className="success-icon"><Icon name="check" size={24} /></span>
            <h2 id="sell-dialog-title">You’re on your way.</h2>
            <p>Your item details are ready. In a full marketplace, you’d add photos next.</p>
            <button className="button button-primary" type="button" onClick={onClose}>Sounds good</button>
          </div>
        ) : (
          <>
            <span className="eyebrow">Make a little room</span>
            <h2 id="sell-dialog-title">Give your item a new story.</h2>
            <p className="dialog-intro">Start with the basics. It only takes a minute.</p>
            <form onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}>
              <label>
                What are you passing on?
                <input name="item" type="text" placeholder="e.g. A much-loved reading chair" required />
              </label>
              <div className="form-row">
                <label>
                  Category
                  <select name="category" defaultValue="" required>
                    <option value="" disabled>Choose one</option>
                    {categories.slice(1).map((category) => <option key={category}>{category}</option>)}
                  </select>
                </label>
                <label>
                  Your price
                  <span className="price-input"><span>$</span><input name="price" type="number" min="1" placeholder="40" required /></span>
                </label>
              </div>
              <button className="button button-primary dialog-submit" type="submit">
                Continue to photos <Icon name="arrow" size={17} />
              </button>
            </form>
          </>
        )}
      </section>
    </div>
  );
}

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [savedIds, setSavedIds] = useState([]);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [sellDialogOpen, setSellDialogOpen] = useState(false);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [activeCategory, submittedQuery, showSavedOnly]);

  const filteredProducts = useMemo(() => {
    const searchTerm = submittedQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      const matchesSearch = !searchTerm || [
        product.title,
        product.location,
        product.category,
        product.condition,
      ].some((value) => value.toLowerCase().includes(searchTerm));
      const matchesSaved = !showSavedOnly || savedIds.includes(product.id);
      return matchesCategory && matchesSearch && matchesSaved;
    });
  }, [activeCategory, submittedQuery, showSavedOnly, savedIds]);

  const toggleSaved = (id) => {
    setSavedIds((current) => current.includes(id)
      ? current.filter((savedId) => savedId !== id)
      : [...current, id]);
  };

  const scrollToListings = () => {
    document.getElementById("listings")?.scrollIntoView({ behavior: "smooth" });
  };

  const openSellDialog = () => setSellDialogOpen(true);
  const closeSellDialog = () => setSellDialogOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#" aria-label="SecondStory home">
            <span className="brand-mark"><Icon name="recycle" size={18} /></span>
            <span>SecondStory</span>
          </a>
          <form className="search-bar" role="search" onSubmit={(event) => {
            event.preventDefault();
            setSubmittedQuery(query);
            setShowSavedOnly(false);
            scrollToListings();
          }}>
            <Icon name="search" size={17} />
            <input
              type="search"
              placeholder="Search vintage chairs, bikes, cameras..."
              aria-label="Search local listings"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <span className="search-divider" />
            <span className="location-label"><Icon name="location" size={15} /> Portland</span>
          </form>
          <nav className="main-nav" aria-label="Main navigation">
            <a href="#listings">Browse</a>
            <a href="#how-it-works">How it works</a>
            <button
              type="button"
              className={`icon-nav-button${showSavedOnly ? " is-active" : ""}`}
              aria-label={showSavedOnly ? "Show all listings" : `Show ${savedIds.length} saved listings`}
              aria-pressed={showSavedOnly}
              onClick={() => {
                setShowSavedOnly((current) => !current);
                setActiveCategory("All");
                setSubmittedQuery("");
                setQuery("");
                scrollToListings();
              }}
            >
              <Icon name="heart" size={18} fill={showSavedOnly ? "currentColor" : "none"} />
              {savedIds.length > 0 && <span className="saved-count">{savedIds.length}</span>}
            </button>
            <button className="icon-nav-button message-nav-button" type="button" aria-label="Messages">
              <Icon name="chat" size={18} />
            </button>
            <button className="button button-small button-accent" type="button" onClick={openSellDialog}>
              <Icon name="plus" size={16} /> <span>Sell an item</span>
            </button>
          </nav>
          <button className="mobile-sell-button" type="button" onClick={openSellDialog} aria-label="Sell an item">
            <Icon name="plus" size={19} />
          </button>
        </div>
      </header>

      <main>
        <section className="hero page-width" aria-labelledby="hero-title">
          <div className="hero-copy reveal">
            <span className="community-pill"><Icon name="leaf" size={14} fill="currentColor" /> 12,480 items rehomed this month</span>
            <h1 id="hero-title">Give things <em>another life.</em></h1>
            <p className="hero-description">
              Buy and sell pre-loved treasures with neighbours near you.
              Skip the shipping, save money, and keep good things out of the landfill.
            </p>
            <div className="hero-actions">
              <button className="button button-primary" type="button" onClick={scrollToListings}>
                Start browsing <Icon name="arrow" size={17} />
              </button>
              <button className="button button-outline" type="button" onClick={openSellDialog}>List something</button>
            </div>
            <div className="social-proof">
              <div className="avatar-stack" aria-hidden="true">
                {["neighbour-1.jpg", "neighbour-2.jpg", "neighbour-3.jpg", "neighbour-4.jpg"].map((image) => (
                  <img key={image} src={imagePath(image)} alt="" />
                ))}
              </div>
              <p><span className="rating"><Icon name="star" size={14} fill="currentColor" /> 4.9</span> · Loved by 80,000 local neighbours</p>
            </div>
          </div>
          <div className="hero-visual reveal">
            <img
              className="hero-image"
              src={imagePath("living-room.jpg")}
              alt="A sunlit, welcoming living room furnished with pre-loved pieces"
            />
            <div className="sold-card">
              <span className="sold-icon"><Icon name="cart" size={19} /></span>
              <span><strong>Sold in 2 hours</strong><small>Mid-century armchair · $140</small></span>
            </div>
          </div>
        </section>

        <section className="browse-section page-width" id="listings" aria-label="Browse local listings">
          <div className="category-list" role="group" aria-label="Filter by category">
            {categories.map((category, index) => {
              const icons = ["grid", "cart", "clothes", "laptop", "sports", "book", "camera", "heart"];
              return (
                <button
                  className={`category-chip${activeCategory === category ? " is-active" : ""}`}
                  key={category}
                  type="button"
                  aria-pressed={activeCategory === category}
                  onClick={() => {
                    setActiveCategory(category);
                    setShowSavedOnly(false);
                  }}
                >
                  <Icon name={icons[index]} size={15} />
                  {category}
                </button>
              );
            })}
          </div>

          <div className="listings-heading">
            <div>
              <span className="eyebrow listings-eyebrow">{showSavedOnly ? "Your little shortlist" : "Close by, well loved"}</span>
              <h2>{showSavedOnly ? "Your saved finds" : submittedQuery ? `Finds for “${submittedQuery}”` : "Fresh finds near you"}</h2>
              <p>{showSavedOnly ? "A few good things you’ve had your eye on" : "Listed in the last 24 hours within 10 miles"}</p>
            </div>
            <button className="see-all-button" type="button" onClick={() => {
              setActiveCategory("All");
              setSubmittedQuery("");
              setQuery("");
              setShowSavedOnly(false);
            }}>
              See all <Icon name="arrow" size={16} />
            </button>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isSaved={savedIds.includes(product.id)}
                  onToggleSave={toggleSaved}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="empty-icon"><Icon name="search" size={22} /></span>
              <h3>No treasures found just yet.</h3>
              <p>Try another search or take a look at everything nearby.</p>
              <button className="button button-outline" type="button" onClick={() => {
                setActiveCategory("All");
                setSubmittedQuery("");
                setQuery("");
                setShowSavedOnly(false);
              }}>Browse all finds</button>
            </div>
          )}
        </section>

        <section className="how-section page-width reveal" id="how-it-works" aria-labelledby="how-title">
          <h2 id="how-title">Three steps to a lighter home</h2>
          <div className="steps-grid">
            <article className="step">
              <span className="step-icon"><Icon name="camera" size={20} fill="currentColor" /></span>
              <h3>Snap &amp; list</h3>
              <p>Take a few photos, set your price and post in under a minute.</p>
            </article>
            <article className="step">
              <span className="step-icon"><Icon name="chat" size={20} fill="currentColor" /></span>
              <h3>Chat with neighbours</h3>
              <p>Message buyers securely and agree on a time and public meeting spot.</p>
            </article>
            <article className="step">
              <span className="step-icon"><Icon name="check" size={21} /></span>
              <h3>Meet &amp; swap</h3>
              <p>Hand it over, get paid, and give your item its next chapter.</p>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner page-width">
          <a className="footer-brand" href="#">SecondStory</a>
          <nav aria-label="Footer navigation">
            <a href="#how-it-works">About</a>
            <a href="#how-it-works">Safety tips</a>
            <a href="mailto:hello@secondstory.example">Help</a>
            <a href="#how-it-works">Terms</a>
          </nav>
          <p>© 2025 SecondStory. Give things another life.</p>
        </div>
      </footer>
      <SellDialog open={sellDialogOpen} onClose={closeSellDialog} />
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
