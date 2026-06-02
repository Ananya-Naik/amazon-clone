/* eslint-disable react-refresh/only-export-components */
import { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function Icon({ children, size = 18, strokeWidth = 2, className = "" }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const MapPin = (props) => (
  <Icon {...props}>
    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </Icon>
);

const Menu = (props) => (
  <Icon {...props}>
    <path d="M4 6h16M4 12h16M4 18h16" />
  </Icon>
);

const Search = (props) => (
  <Icon {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </Icon>
);

const ShoppingCart = (props) => (
  <Icon {...props}>
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L23 6H6" />
  </Icon>
);

const ChevronDown = (props) => (
  <Icon {...props}>
    <path d="m6 9 6 6 6-6" />
  </Icon>
);

const Star = ({ fill = "none", ...props }) => (
  <Icon {...props}>
    <path
      fill={fill}
      d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2L5.8 21 7 14.2 2 9.3l6.9-1L12 2Z"
    />
  </Icon>
);

const Plus = (props) => (
  <Icon {...props}>
    <path d="M12 5v14M5 12h14" />
  </Icon>
);

const Minus = (props) => (
  <Icon {...props}>
    <path d="M5 12h14" />
  </Icon>
);

const SlidersHorizontal = (props) => (
  <Icon {...props}>
    <path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3" />
    <circle cx="12" cy="4" r="2" />
    <circle cx="10" cy="12" r="2" />
    <circle cx="14" cy="20" r="2" />
  </Icon>
);

const X = (props) => (
  <Icon {...props}>
    <path d="M18 6 6 18M6 6l12 12" />
  </Icon>
);

const UserRound = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="8" r="5" />
    <path d="M20 21a8 8 0 0 0-16 0" />
  </Icon>
);

const categories = [
  {
    title: "Clothes",
    image:
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Health & personal care",
    image:
      "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Furnitures to Buy",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Mobile phones",
    image:
      "https://images.unsplash.com/photo-1678911820864-e2c567c655d7?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Beauty Makeup kits",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Pets",
    image:
      "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "kids Toys",
    image:
      "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Fashion Trends",
    image:
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=600&q=80",
  },
];

const footerColumns = [
  {
    title: "Get to Know Us",
    links: ["Careers", "Blog", "About Amazon", "Investor Relations", "Amazon Devices", "Amazon Science"],
  },
  {
    title: "Make Money with Us",
    links: ["Sell products on Amazon", "Sell on Amazon Business", "Sell apps on Amazon", "Become an Affiliate", "Advertise Your Products", "Self-Publish with Us", "Host an Amazon Hub"],
  },
  {
    title: "Amazon Payment Products",
    links: ["Amazon Rewards Visa Signature Cards", "Amazon.com Store Card", "Amazon Business Card", "Amazon Business Line of Credit", "Shop with Points", "Credit Card Marketplace", "Reload Your Balance", "Amazon Currency Converter"],
  },
  {
    title: "Let Us Help You",
    links: ["Amazon and COVID-19", "Your Account", "Your Orders", "Shipping Rates & Policies", "Returns & Replacements", "Manage Your Content and Devices", "Amazon Assistant", "Help"],
  },
];

const listingProducts = [
  {
    title: "Zapcase for MagSafe Wallet, Card Holder with Magnetic Stand",
    brand: "Zapcase",
    price: "398",
    mrp: "999",
    discount: "60% off",
    reviews: "526",
    delivery: "FREE delivery Wed, 28 May on first order",
    description: "Magnetic card holder with kickstand, slim wallet design and strong MagSafe alignment for daily use.",
    image:
      "https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&w=420&q=80",
  },
  {
    title: "Spigen Tintap MagFit+ MagSafe Card Holder Case",
    brand: "Spigen",
    price: "2,099",
    mrp: "3,999",
    discount: "48% off",
    reviews: "1,000",
    delivery: "FREE delivery Tomorrow by Amazon",
    description: "Premium magnetic wallet case with a secure grip, ring stand and durable finish for iPhone users.",
    image:
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&w=420&q=80",
  },
  {
    title: "Stealodeal Unisex Adult Silicone Black Wallet",
    brand: "Stealodeal",
    price: "142",
    mrp: "499",
    discount: "72% off",
    reviews: "456",
    delivery: "FREE delivery on orders over ₹499",
    description: "Soft silicone phone wallet for cards and cash with adhesive back, simple black finish and lightweight body.",
    image:
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=420&q=80",
  },
  {
    title: "ESR for MagSafe Wallet, 5-Card Holder, Magnetic Wallet",
    brand: "ESR",
    price: "1,520",
    mrp: "2,999",
    discount: "49% off",
    reviews: "7,064",
    delivery: "FREE delivery Sat, 31 May",
    description: "Holds up to five cards, works as a stand and snaps firmly to MagSafe compatible phones.",
    image:
      "https://images.unsplash.com/photo-1603313011101-320f26a4f6f6?auto=format&fit=crop&w=420&q=80",
  },
  {
    title: "Wayona for MagSafe Wallet with Stand for iPhone",
    brand: "Wayona",
    price: "449",
    mrp: "1,499",
    discount: "70% off",
    reviews: "23",
    delivery: "FREE delivery Fri, 30 May",
    description: "Compact MagSafe wallet with foldable stand, smooth texture and pocket-friendly card storage.",
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=420&q=80",
  },
  {
    title: "enClade MagSafe Wallet, Magnetic Phone Card Holder",
    brand: "enClade",
    price: "299",
    mrp: "799",
    discount: "63% off",
    reviews: "20",
    delivery: "FREE delivery on first order",
    description: "Magnetic card holder for phone back with slim profile, clean edges and comfortable everyday grip.",
    image:
      "https://images.unsplash.com/photo-1621330396173-e41b1cafd17f?auto=format&fit=crop&w=420&q=80",
  },
  {
    title: "ESR Upgraded for MagSafe Wallet, Stand Holder with Finger Loop",
    brand: "ESR",
    price: "2,199",
    mrp: "3,499",
    discount: "37% off",
    reviews: "2,461",
    delivery: "FREE delivery Tomorrow",
    description: "Upgraded wallet with adjustable stand, finger loop and magnetic attachment for secure carrying.",
    image:
      "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=420&q=80",
  },
  {
    title: "Case Creation Silicone Lip Balm Holder Case",
    brand: "Case Creation",
    price: "299",
    mrp: "599",
    discount: "50% off",
    reviews: "66",
    delivery: "FREE delivery Mon, 2 Jun",
    description: "Silicone holder case in soft colors, useful for small accessories and compact pocket storage.",
    image:
      "https://images.unsplash.com/photo-1601972602288-3be527b4f18a?auto=format&fit=crop&w=420&q=80",
  },
  {
    title: "ClickCase Unisex Adult Tri-Fold MagSafe Wallet",
    brand: "ClickCase",
    price: "597",
    mrp: "1,999",
    discount: "70% off",
    reviews: "172",
    delivery: "FREE delivery Sat, 31 May",
    description: "Tri-fold magnetic wallet with card slots, textured finish and stand support for hands-free viewing.",
    image:
      "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=420&q=80",
  },
];

const quickFilters = [
  "4 Stars & Up",
  "All Discounts",
  "Today's Deals",
  "prime",
  "Brands",
  "Top Brands in Electronics",
  "Customer Review",
];

const mobileLeadProduct = {
  title:
    "Magnetic Wallet for iPhone, Detachable Magnetic Card Holder Compatible with...",
  brand: "Generic",
  price: "999",
  mrp: "1,900",
  discount: "47% off",
  reviews: "1",
  delivery: "FREE delivery",
  description: "Detachable magnetic card holder compatible with iPhone.",
  badge: "Sponsored",
  bought: "",
  color: "Black",
  couponPrice: "799",
  mock: true,
};

const highRatedProducts = [
  "SUPCASE for MagSafe Wallet, Magnetic Stand",
  "ESR Upgraded for MagSafe Card Holder",
  "CaseBase MagSafe Compatible Vegan Leather",
  "SUPCASE for MagSafe Wallet with Stand",
  "Zapcase for MagSafe Wallet Card Holder",
  "ESR for MagSafe Wallet with Find My Function",
  "ClickCase Unisex Adult Tri-Fold Wallet",
  "Captese Faux Leather MagSafe Wallet",
  "MIDOS Magnetic Card Wallet Holder",
];

const resultProducts = [
  {
    ...listingProducts[0],
    badge: "Amazon's Choice",
    bought: "500+ bought in past month",
    color: "Black",
  },
  {
    ...listingProducts[1],
    badge: "Best seller",
    bought: "1K+ bought in past month",
    color: "Grey",
  },
  {
    ...listingProducts[3],
    badge: "Limited time deal",
    bought: "2K+ bought in past month",
    color: "Carbon Black",
  },
  {
    ...listingProducts[6],
    badge: "Highly rated",
    bought: "800+ bought in past month",
    color: "Black",
  },
  {
    ...listingProducts[8],
    badge: "Deal",
    bought: "300+ bought in past month",
    color: "Vegan Leather",
  },
];

function PageToggle({ page, onChange }) {
  return (
    <div className="page-toggle" aria-label="Page switcher">
      <button
        className={page === "home" ? "active" : ""}
        onClick={() => onChange("home")}
      >
        Home page
      </button>
      <button
        className={page === "listing" ? "active" : ""}
        onClick={() => onChange("listing")}
      >
        Visiting page
      </button>
    </div>
  );
}

function Header({ page, onPageChange }) {
  return (
    <header>
      <div className="topbar">
        <div className="brand">amazon</div>
        <div className="delivery">
          <MapPin size={18} />
          <span>
            <small>Deliver to</small>
            India
          </span>
        </div>

        <div className="searchbar">
          <button className="search-filter">
            All <ChevronDown size={13} />
          </button>
          <input aria-label="Search Amazon" placeholder="Search Amazon" />
          <button className="search-button" aria-label="Search">
            <Search size={26} />
          </button>
        </div>

        <button className="language">
          EN <ChevronDown size={12} />
        </button>
        <div className="account">
          <small>Hello, sign in</small>
          Account & Lists
        </div>
        <div className="returns">
          <small>Returns</small>
          & Orders
        </div>
        <div className="cart">
          <ShoppingCart size={31} />
          <span>Cart</span>
        </div>
      </div>

      <nav className="navrow">
        <div className="nav-left">
          <a href="#">
            <Menu size={19} />
          </a>
          <a href="#">All</a>
          <a href="#">Today's Deals</a>
          <a href="#">Customer Service</a>
          <a href="#">Registry</a>
          <a href="#">Gift Cards</a>
          <a href="#">Sell</a>
        </div>
        <a className="electronics" href="#">
          shop deals in electronics
        </a>
      </nav>
      <PageToggle page={page} onChange={onPageChange} />
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">Find gifts for dads who have it all</div>
      <div className="hero-products" aria-hidden="true">
        <div className="headphones"></div>
        <div className="speaker"></div>
        <div className="phone"></div>
        <div className="soundbar"></div>
        <div className="glasses"></div>
      </div>
    </section>
  );
}

function CategoryCard({ title, image }) {
  return (
    <article className="category-card">
      <h2>{title}</h2>
      <img src={image} alt={title} />
      <a href="#">see more</a>
    </article>
  );
}

function Footer() {
  return (
    <footer>
      <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top</button>
      <div className="footer-links">
        {footerColumns.map((column) => (
          <ul key={column.title}>
            <li className="footer-col-title">{column.title}</li>
            {column.links.map((link) => (
              <li key={link}>
                <a href="#">{link}</a>
              </li>
            ))}
          </ul>
        ))}
      </div>
      <div className="footer-brand">amazon</div>
    </footer>
  );
}

function ListingHeader({ cartCount }) {
  return (
    <header className="listing-header">
      <div className="listing-topbar">
        <button className="mobile-menu-button" aria-label="Open menu">
          <Menu size={28} />
        </button>
        <div className="brand">amazon.in</div>
        <div className="listing-delivery">
          <MapPin size={15} />
          <span>
            <small>Deliver to Divya</small>
            Kumta 581 332
          </span>
        </div>
        <div className="listing-search">
          <button>Mobile Adhesive Card Holders</button>
          <input placeholder="Search Amazon.in" aria-label="Search Amazon.in" />
          <button aria-label="Search">
            <Search size={23} strokeWidth={2.4} />
          </button>
        </div>
        <div className="listing-lang">
          <span className="flag-india"></span>
          EN <ChevronDown size={10} />
        </div>
        <div className="listing-account">
          <small>Hello, sign in</small>
          Account & Lists
          <ChevronDown size={10} />
        </div>
        <div className="mobile-user">
          <span>naik</span>
          <UserRound size={24} />
        </div>
        <div className="listing-account">
          <small>Returns</small>
          & Orders
        </div>
        <div className="listing-cart">
          <span className="cart-count">{cartCount}</span>
          <ShoppingCart className="cart-icon-main" size={30} strokeWidth={2.7} />
          <strong>Cart</strong>
        </div>
      </div>
      <div className="mobile-location">
        <MapPin size={17} />
        <span>Deliver to 581332</span>
        <ChevronDown size={13} />
        <button>Join Prime</button>
      </div>
      <nav className="listing-nav">
        <a href="#">
          <Menu size={16} /> All
        </a>
        <a href="#">Fresh</a>
        <a href="#">MX Player</a>
        <a href="#">Sell</a>
        <a href="#">Amazon Pay</a>
        <a href="#">Gift Cards</a>
        <a href="#">Buy Again</a>
        <a href="#">Subscribe & Save</a>
        <a href="#">AmazonBasics</a>
        <a href="#">Prime <ChevronDown size={10} /></a>
        <a href="#">Health, Household & Personal Care</a>
        <a href="#">Home Improvement</a>
        <a href="#">Audible</a>
        <a href="#">Today's Deals</a>
        <a href="#">Browsing History</a>
        <a href="#">naik's Amazon.in</a>
        <a href="#">Customer Service</a>
        <a href="#">Books</a>
      </nav>
      <nav className="listing-subnav">
        <a href="#">Electronics</a>
        <a href="#">Mobiles & Accessories</a>
        <a href="#">Laptops & Accessories</a>
        <a href="#">TV & Home Entertainment</a>
        <a href="#">Audio</a>
        <a href="#">Cameras</a>
        <a href="#">Computer Peripherals</a>
        <a href="#">Smart Technology</a>
        <a href="#">Musical Instruments</a>
        <a href="#">Office & Stationery</a>
      </nav>
    </header>
  );
}

function SidebarFilter() {
  const filterGroups = [
    ["Category", "< Electronics", "< Mobiles & Accessories", "< Mobile Accessories"],
    ["Amazon Prime", "prime"],
    ["Brands", "ESR", "Spigen", "Stealodeal", "ClickCase"],
    ["Customer Reviews", "4 Up"],
    ["Item Condition", "New"],
    ["Price", "Under 1,000", "1,000 - 5,000", "5,000 - 10,000", "10,000 - 20,000"],
    ["Deals & Discounts", "All Discounts", "Buy More, Save More", "Coupons", "Today's Deals"],
  ];

  return (
    <aside className="filter-sidebar">
      {filterGroups.map(([title, ...items]) => (
        <section key={title}>
          <h3>{title}</h3>
          {items.map((item) => (
            <label key={item}>
              {title !== "Category" && <input type="checkbox" />}
              <span className={item === "4 Up" ? "stars-line" : ""}>
                {item === "4 Up" ? (
                  <>
                    {Array.from({ length: 4 }).map((_, index) => (
                      <Star key={index} size={13} fill="#ff9900" stroke="#ff9900" />
                    ))}
                    & Up
                  </>
                ) : (
                  item
                )}
              </span>
            </label>
          ))}
        </section>
      ))}
    </aside>
  );
}

function QuickFilters({ filtersOpen, onToggleFilters }) {
  return (
    <div className="quick-filters" aria-label="Scrollable product filters">
      <button
        className="filter-button"
        onClick={onToggleFilters}
        aria-expanded={filtersOpen}
      >
        <SlidersHorizontal size={14} />
        {filtersOpen ? "Hide Filters" : "Filters"}
      </button>
      {quickFilters.map((filter) => (
        <button
          key={filter}
          className={
            filter === "prime"
              ? "prime-chip"
              : filter.includes("Brands")
                ? "dropdown-chip"
                : ""
          }
        >
          {filter === "4 Stars & Up" ? (
            <>
              {Array.from({ length: 4 }).map((_, index) => (
                <Star key={index} size={14} fill="#c45500" stroke="#c45500" />
              ))}
              & Up
            </>
          ) : filter === "prime" ? (
            <>
              <span className="prime-check">✓</span>prime
              <span className="prime-switch"><span></span></span>
            </>
          ) : filter.includes("Brands") ? (
            <>
              {filter}
              <ChevronDown size={13} />
            </>
          ) : (
            filter
          )}
        </button>
      ))}
    </div>
  );
}

function RatingStars() {
  return (
    <div className="product-rating">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} size={11} fill="#ff9900" stroke="#ff9900" />
      ))}
    </div>
  );
}

function ProductTile({ product, onAddToCart }) {
  return (
    <article className="product-tile">
      <div className="product-image-frame">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="product-info">
        <p className="product-title">{product.title}</p>
        <small className="product-brand">by {product.brand}</small>
        <div className="rating-row">
          <RatingStars />
          <span>{product.reviews}</span>
        </div>
        <p className="product-description">{product.description}</p>
      </div>
      <div className="product-price">
        <span>{"\u20B9"}</span>
        {product.price}
        <sup>00</sup>
      </div>
      <div className="mrp-line">
        M.R.P: <s>{"\u20B9"}{product.mrp}</s> <span>({product.discount})</span>
      </div>
      <div className="delivery-line">{product.delivery}</div>
      <button className="add-cart-button" onClick={onAddToCart}>Add to Cart</button>
    </article>
  );
}

function ProductRail({ title, sponsored = false, onAddToCart }) {
  return (
    <section className="product-rail">
      <h1>
        {title} <a href="#">See more</a>
      </h1>
      {sponsored && <div className="sponsored">Sponsored</div>}
      <div className="product-row">
        {listingProducts.map((product) => (
          <ProductTile key={`${title}-${product.title}`} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  );
}

function ResultsToolbar() {
  return (
    <div className="results-toolbar">
      <div>
        <strong>1-24 of over 1,000 results</strong>
        <span> for Mobile Adhesive Card Holders</span>
      </div>
      <button>
        Sort by: Featured <ChevronDown size={14} />
      </button>
    </div>
  );
}

function SearchResultCard({ product, onAddToCart }) {
  return (
    <article className="search-result-card">
      <div className="result-image">
        {product.mock ? (
          <div className="case-mock" aria-label={product.title}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        ) : (
          <img src={product.image} alt={product.title} />
        )}
      </div>
      <div className="result-details">
        <div className="result-badge">{product.badge}</div>
        <h2>{product.title}</h2>
        <p className="result-meta">{product.color} | Visit the {product.brand} Store</p>
        <div className="rating-row result-rating">
          <span>5.0</span>
          <RatingStars />
          <a href="#">{product.reviews}</a>
        </div>
        <p className="bought-line">{product.bought}</p>
        <p className="result-description">{product.description}</p>
        <div className="result-price">
          <span>{"\u20B9"}</span>
          {product.price}
          <sup>00</sup>
        </div>
        <div className="mrp-line">
          M.R.P: <s>{"\u20B9"}{product.mrp}</s> <span>({product.discount})</span>
        </div>
        <div className="delivery-line">
          {product.delivery} <strong>by Amazon</strong>
        </div>
        <div className="coupon-line">
          <strong>
            Buy for ₹
            {product.couponPrice ??
              Math.max(Number(product.price.replace(",", "")) - 200, 99)}
          </strong>
          <span> with coupon</span>
        </div>
        <button className="add-cart-button result-cart" onClick={onAddToCart}>Add to Cart</button>
      </div>
    </article>
  );
}

function SearchResults({ onAddToCart }) {
  return (
    <section className="search-results">
      <div className="category-heading">
        <span>Electronics › Mobiles & Accessories › Mobile Accessories</span>
        <h1>Mobile Adhesive Card Holders</h1>
      </div>
      {resultProducts.map((product) => (
        <SearchResultCard key={`result-${product.title}`} product={product} onAddToCart={onAddToCart} />
      ))}
    </section>
  );
}

function HighlyRatedRail() {
  return (
    <section className="product-rail compact-rail">
      <h1>Highly rated</h1>
      <div className="sponsored">Sponsored</div>
      <div className="rated-row">
        {highRatedProducts.map((title, index) => (
          <article className="rated-tile" key={title}>
            <img src={listingProducts[index].image} alt={title} />
            <p>{title}</p>
            <small>{listingProducts[index].brand}</small>
          </article>
        ))}
      </div>
    </section>
  );
}

function CartPanel({ cartCount, onCartCountChange }) {
  const itemPrice = 1899;
  const subtotal = (cartCount * itemPrice).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <aside className="cart-panel">
      <div>
        <span>Subtotal</span>
        <strong>{"\u20B9"}{subtotal}</strong>
      </div>
      <p>Your order is eligible for FREE Delivery. Select this option at checkout.</p>
      <a href="#">Details</a>
      <button>Go to Cart</button>
      <img
        src="https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=160&q=80"
        alt="Cart product"
      />
      <strong>{"\u20B9"}{subtotal}</strong>
      <div className="quantity">
        <button aria-label="Decrease" onClick={() => onCartCountChange(Math.max(0, cartCount - 1))}>
          <Minus size={12} />
        </button>
        <span>{cartCount}</span>
        <button aria-label="Increase" onClick={() => onCartCountChange(cartCount + 1)}>
          <Plus size={12} />
        </button>
      </div>
    </aside>
  );
}

function SearchPage() {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [cartCount, setCartCount] = useState(1);

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <div className="listing-page">
      <ListingHeader cartCount={cartCount} />
      <div className={`listing-layout ${filtersOpen ? "filters-open" : ""}`}>
        <div className="desktop-filter-column">
          <SidebarFilter />
        </div>
        {filtersOpen && (
          <div className="filter-drawer">
            <div className="filter-drawer-head">
              <strong>Filters</strong>
              <button onClick={() => setFiltersOpen(false)} aria-label="Close filters">
                <X size={17} />
              </button>
            </div>
            <SidebarFilter />
          </div>
        )}
        <main className="listing-content">
          <QuickFilters
            filtersOpen={filtersOpen}
            onToggleFilters={() => setFiltersOpen((open) => !open)}
          />
          <div className="mobile-buying-note">
            Check each product page for other buying options.
          </div>
          <div className="mobile-only-results">
            <SearchResultCard product={mobileLeadProduct} onAddToCart={handleAddToCart} />
          </div>
          <ProductRail title="Best sellers" onAddToCart={handleAddToCart} />
          <HighlyRatedRail />
          <ResultsToolbar />
          <SearchResults onAddToCart={handleAddToCart} />
        </main>
        <CartPanel cartCount={cartCount} onCartCountChange={setCartCount} />
      </div>
    </div>
  );
}

function HomePage({ page, onPageChange }) {
  return (
    <>
      <Header page={page} onPageChange={onPageChange} />
      <main>
        <Hero />
        <div className="notice">
          You are on amazon.com. You can also shop on Amazon India for fast
          local delivery. <a href="#" onClick={(e) => { e.preventDefault(); onPageChange("listing"); }}>Click here to go to amazon.in</a>
        </div>
        <section className="category-grid">
          {categories.map((item) => (
            <CategoryCard key={item.title} {...item} />
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}

function App() {
  const [page, setPage] = useState("listing");

  if (page === "listing") {
    return <SearchPage />;
  }

  return (
    <HomePage page={page} onPageChange={setPage} />
  );
}

createRoot(document.getElementById("root")).render(<App />);
