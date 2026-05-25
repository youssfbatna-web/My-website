import { useState } from "react";
import {
  Search, MapPin, Calendar, Users, Star, Heart, ArrowRight,
  Wifi, Wind, Waves, Car, Coffee, Shield, ChevronLeft,
  ChevronRight, Minus, Plus, Globe, Bell, Menu, X,
  Home, Sparkles, Plane, TreePine, Check, CreditCard,
  Lock, User, Mail, Phone, ChevronDown
} from "lucide-react";

const FONT = `
  @import url('https://fonts.googleapis.com/css2?family=Urbanist:wght@300;400;500;600;700;800&display=swap');
  * { font-family: 'Urbanist', sans-serif; }
`;

const PROPERTIES = [
  {
    id: 1, name: "Tuscan Villa", location: "Florence, Italy",
    price: 340, rating: 4.92, reviews: 128,
    color: "bg-amber-100", accent: "bg-amber-200",
    tag: "Villa", badge: "Superhost",
    desc: "Sunlit stone villa with cypress gardens, private pool, and panoramic vineyard views.",
    amenities: ["wifi", "pool", "parking", "kitchen", "ac", "security"],
    images: ["bg-amber-100", "bg-amber-200", "bg-orange-100", "bg-yellow-100"]
  },
  {
    id: 2, name: "Tokyo Loft", location: "Shinjuku, Japan",
    price: 210, rating: 4.88, reviews: 214,
    color: "bg-slate-100", accent: "bg-slate-200",
    tag: "Loft", badge: "Top Rated",
    desc: "Minimalist high-floor loft in the heart of Shinjuku with sweeping city views.",
    amenities: ["wifi", "gym", "ac", "kitchen", "security"],
    images: ["bg-slate-100", "bg-zinc-100", "bg-gray-100", "bg-slate-200"]
  },
  {
    id: 3, name: "Santorini Suite", location: "Oia, Greece",
    price: 480, rating: 4.97, reviews: 89,
    color: "bg-sky-100", accent: "bg-blue-100",
    tag: "Suite", badge: "Guest Fav",
    desc: "Iconic cave suite with infinity pool and unobstructed caldera and sunset views.",
    amenities: ["wifi", "pool", "ac", "kitchen", "security"],
    images: ["bg-sky-100", "bg-blue-100", "bg-cyan-100", "bg-indigo-50"]
  },
  {
    id: 4, name: "Bali Retreat", location: "Ubud, Indonesia",
    price: 175, rating: 4.85, reviews: 302,
    color: "bg-green-100", accent: "bg-emerald-100",
    tag: "Villa", badge: "Superhost",
    desc: "Serene jungle villa with open-air pavilions, rice paddy views, and a plunge pool.",
    amenities: ["wifi", "pool", "kitchen", "parking", "ac"],
    images: ["bg-green-100", "bg-emerald-100", "bg-teal-100", "bg-lime-100"]
  },
  {
    id: 5, name: "NYC Penthouse", location: "Manhattan, New York",
    price: 420, rating: 4.91, reviews: 67,
    color: "bg-neutral-100", accent: "bg-stone-200",
    tag: "Penthouse", badge: "Rare Find",
    desc: "Sprawling duplex penthouse with wraparound terrace and Central Park panoramas.",
    amenities: ["wifi", "gym", "parking", "ac", "kitchen", "security"],
    images: ["bg-neutral-100", "bg-stone-100", "bg-zinc-200", "bg-gray-200"]
  },
  {
    id: 6, name: "Marrakech Riad", location: "Medina, Morocco",
    price: 145, rating: 4.79, reviews: 183,
    color: "bg-orange-100", accent: "bg-rose-100",
    tag: "Riad", badge: "Top Rated",
    desc: "Beautifully restored 18th-century riad with courtyard fountain and rooftop terrace.",
    amenities: ["wifi", "pool", "kitchen", "ac", "security"],
    images: ["bg-orange-100", "bg-rose-100", "bg-red-50", "bg-amber-100"]
  },
];

const AMENITY_ICONS = {
  wifi: { icon: Wifi, label: "High-speed WiFi" },
  pool: { icon: Waves, label: "Private Pool" },
  parking: { icon: Car, label: "Free Parking" },
  kitchen: { icon: Coffee, label: "Full Kitchen" },
  ac: { icon: Wind, label: "Air Conditioning" },
  security: { icon: Shield, label: "24/7 Security" },
  gym: { icon: Sparkles, label: "Fitness Center" },
};

const CATEGORIES = [
  { id: "all", label: "All", icon: Home },
  { id: "hotels", label: "Hotels", icon: Home },
  { id: "villas", label: "Villas", icon: TreePine },
  { id: "experiences", label: "Experiences", icon: Sparkles },
  { id: "flights", label: "Flights", icon: Plane },
];

function Navbar({ view, setView }) {
  return (
    <nav className="sticky top-0 z-50 border-b border-stone-200 bg-amber-50" style={{ backgroundColor: "#F7F5F2" }}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => setView("discover")}
        >
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: "#1A3C34" }}>
            <TreePine size={16} color="white" strokeWidth={1.5} />
          </div>
          <span className="text-lg font-700 tracking-tight" style={{ fontWeight: 700, color: "#111" }}>
            haven
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["discover", "stays", "experiences"].map(item => (
            <button
              key={item}
              onClick={() => item === "discover" && setView("discover")}
              className="text-sm capitalize relative pb-1 transition-colors"
              style={{
                fontWeight: view === item ? 600 : 500,
                color: view === item ? "#1A3C34" : "#555"
              }}
            >
              {item}
              {view === item && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full" style={{ backgroundColor: "#1A3C34" }} />
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden md:flex items-center gap-1.5 text-sm px-4 py-2 rounded-full border border-stone-200 hover:border-stone-300 transition-colors" style={{ fontWeight: 500, color: "#555" }}>
            <Globe size={15} strokeWidth={1.5} />
            EN
          </button>
          <button className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-stone-100 transition-colors relative">
            <Bell size={18} strokeWidth={1.5} color="#555" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ backgroundColor: "#1A3C34" }} />
          </button>
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-600 cursor-pointer" style={{ backgroundColor: "#1A3C34", fontWeight: 600 }}>
            A
          </div>
        </div>
      </div>
    </nav>
  );
}

function SearchBar() {
  const [dest, setDest] = useState("");
  const [dates, setDates] = useState("Jun 12 – Jun 18");
  const [guests, setGuests] = useState("2 guests");

  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-sm flex flex-col md:flex-row overflow-hidden">
      <div className="flex-1 flex items-center gap-3 px-5 py-4 border-b md:border-b-0 md:border-r border-stone-100">
        <MapPin size={18} strokeWidth={1.5} color="#1A3C34" />
        <div className="flex-1">
          <div className="text-xs font-600 uppercase tracking-wider mb-1" style={{ fontWeight: 600, color: "#1A3C34", fontSize: 10 }}>Destination</div>
          <input
            value={dest}
            onChange={e => setDest(e.target.value)}
            placeholder="Where are you going?"
            className="w-full text-sm bg-transparent outline-none placeholder-stone-400"
            style={{ fontWeight: 500, color: "#111" }}
          />
        </div>
      </div>
      <div className="flex-1 flex items-center gap-3 px-5 py-4 border-b md:border-b-0 md:border-r border-stone-100 cursor-pointer hover:bg-stone-50 transition-colors">
        <Calendar size={18} strokeWidth={1.5} color="#1A3C34" />
        <div className="flex-1">
          <div className="text-xs font-600 uppercase tracking-wider mb-1" style={{ fontWeight: 600, color: "#1A3C34", fontSize: 10 }}>Dates</div>
          <div className="text-sm" style={{ fontWeight: 500, color: "#111" }}>{dates}</div>
        </div>
      </div>
      <div className="flex-1 flex items-center gap-3 px-5 py-4 cursor-pointer hover:bg-stone-50 transition-colors">
        <Users size={18} strokeWidth={1.5} color="#1A3C34" />
        <div className="flex-1">
          <div className="text-xs font-600 uppercase tracking-wider mb-1" style={{ fontWeight: 600, color: "#1A3C34", fontSize: 10 }}>Guests</div>
          <div className="text-sm" style={{ fontWeight: 500, color: "#111" }}>{guests}</div>
        </div>
      </div>
      <div className="p-3">
        <button
          className="h-full md:h-auto w-full md:w-auto px-6 py-3 rounded-xl text-white text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
          style={{ backgroundColor: "#1A3C34", fontWeight: 600 }}
        >
          <Search size={16} strokeWidth={2} />
          <span>Search</span>
        </button>
      </div>
    </div>
  );
}

function CategoryPills({ active, setActive }) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
      {CATEGORIES.map(cat => {
        const Icon = cat.icon;
        const isActive = active === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => setActive(cat.id)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm whitespace-nowrap transition-all"
            style={{
              backgroundColor: isActive ? "#1A3C34" : "white",
              borderColor: isActive ? "#1A3C34" : "#E8E4DF",
              color: isActive ? "white" : "#555",
              fontWeight: isActive ? 600 : 500,
            }}
          >
            <Icon size={15} strokeWidth={1.5} />
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}

function PropertyCard({ property, onClick }) {
  const [liked, setLiked] = useState(false);

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl border overflow-hidden cursor-pointer group"
      style={{
        borderColor: "#E8E4DF",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "translateY(-3px)";
        e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.1)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div className={`relative h-52 ${property.color}`}>
        <div className={`absolute inset-0 opacity-40 ${property.accent}`} style={{ background: `linear-gradient(135deg, transparent 40%, rgba(0,0,0,0.08))` }} />
        <div className="absolute top-3 left-3">
          <span className="text-xs px-2.5 py-1 rounded-full bg-white font-600" style={{ fontWeight: 600, color: "#1A3C34", fontSize: 11 }}>
            {property.badge}
          </span>
        </div>
        <button
          onClick={e => { e.stopPropagation(); setLiked(!liked); }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
        >
          <Heart size={15} strokeWidth={1.5} fill={liked ? "#1A3C34" : "none"} color={liked ? "#1A3C34" : "#555"} />
        </button>
        <div className="absolute bottom-3 left-3">
          <span className="text-xs px-2.5 py-1 rounded-full font-500 bg-white bg-opacity-80 backdrop-blur-sm" style={{ fontWeight: 500, color: "#555" }}>
            {property.tag}
          </span>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between mb-1">
          <h3 className="text-base leading-tight" style={{ fontWeight: 700, color: "#111" }}>{property.name}</h3>
          <div className="flex items-center gap-1 ml-2 shrink-0">
            <Star size={13} fill="#1A3C34" color="#1A3C34" />
            <span className="text-sm" style={{ fontWeight: 600, color: "#111" }}>{property.rating}</span>
          </div>
        </div>
        <div className="flex items-center gap-1 mb-2">
          <MapPin size={12} strokeWidth={1.5} color="#888" />
          <span className="text-xs" style={{ color: "#888", fontWeight: 400 }}>{property.location}</span>
        </div>
        <p className="text-xs leading-relaxed mb-3" style={{ color: "#777", fontWeight: 400 }}>{property.desc}</p>
        <div className="flex items-center justify-between pt-3 border-t border-stone-100">
          <div>
            <span className="text-lg" style={{ fontWeight: 700, color: "#111" }}>${property.price}</span>
            <span className="text-xs ml-1" style={{ color: "#888", fontWeight: 400 }}>/night</span>
          </div>
          <span className="text-xs" style={{ color: "#999" }}>{property.reviews} reviews</span>
        </div>
      </div>
    </div>
  );
}

function BookingSidebar({ property, onCheckout }) {
  const [checkIn, setCheckIn] = useState("Jun 12");
  const [checkOut, setCheckOut] = useState("Jun 18");
  const [guests, setGuests] = useState(2);
  const nights = 6;
  const total = property.price * nights;
  const fee = Math.round(total * 0.12);

  return (
    <div className="bg-white rounded-2xl border p-6 sticky top-24" style={{ borderColor: "#E8E4DF" }}>
      <div className="flex items-baseline gap-1 mb-5">
        <span className="text-2xl" style={{ fontWeight: 700, color: "#111" }}>${property.price}</span>
        <span className="text-sm" style={{ color: "#888", fontWeight: 400 }}>/night</span>
        <div className="flex items-center gap-1 ml-auto">
          <Star size={13} fill="#1A3C34" color="#1A3C34" />
          <span className="text-sm" style={{ fontWeight: 600, color: "#111" }}>{property.rating}</span>
          <span className="text-xs" style={{ color: "#999" }}>({property.reviews})</span>
        </div>
      </div>

      <div className="rounded-xl border overflow-hidden mb-4" style={{ borderColor: "#E8E4DF" }}>
        <div className="grid grid-cols-2 divide-x" style={{ borderColor: "#E8E4DF" }}>
          <div className="p-3">
            <div className="text-xs uppercase tracking-wider mb-1" style={{ fontWeight: 600, color: "#1A3C34", fontSize: 10 }}>Check-in</div>
            <div className="text-sm" style={{ fontWeight: 600, color: "#111" }}>{checkIn}</div>
          </div>
          <div className="p-3">
            <div className="text-xs uppercase tracking-wider mb-1" style={{ fontWeight: 600, color: "#1A3C34", fontSize: 10 }}>Check-out</div>
            <div className="text-sm" style={{ fontWeight: 600, color: "#111" }}>{checkOut}</div>
          </div>
        </div>
        <div className="border-t p-3 flex items-center justify-between" style={{ borderColor: "#E8E4DF" }}>
          <div>
            <div className="text-xs uppercase tracking-wider mb-1" style={{ fontWeight: 600, color: "#1A3C34", fontSize: 10 }}>Guests</div>
            <div className="text-sm" style={{ fontWeight: 600, color: "#111" }}>{guests} guest{guests > 1 ? "s" : ""}</div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setGuests(Math.max(1, guests - 1))} className="w-7 h-7 rounded-full border flex items-center justify-center hover:bg-stone-50 transition-colors" style={{ borderColor: "#E8E4DF" }}>
              <Minus size={13} strokeWidth={2} color="#555" />
            </button>
            <button onClick={() => setGuests(Math.min(8, guests + 1))} className="w-7 h-7 rounded-full border flex items-center justify-center hover:bg-stone-50 transition-colors" style={{ borderColor: "#E8E4DF" }}>
              <Plus size={13} strokeWidth={2} color="#555" />
            </button>
          </div>
        </div>
      </div>

      <button
        onClick={onCheckout}
        className="w-full py-3.5 rounded-full text-white text-sm mb-4 transition-all hover:opacity-90 active:scale-98"
        style={{ backgroundColor: "#1A3C34", fontWeight: 600 }}
      >
        Reserve · {nights} nights
      </button>

      <p className="text-xs text-center mb-5" style={{ color: "#999" }}>You won't be charged yet</p>

      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span style={{ color: "#555", fontWeight: 400 }}>${property.price} × {nights} nights</span>
          <span style={{ color: "#111", fontWeight: 500 }}>${total}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span style={{ color: "#555", fontWeight: 400 }}>Cleaning fee</span>
          <span style={{ color: "#111", fontWeight: 500 }}>$85</span>
        </div>
        <div className="flex justify-between text-sm">
          <span style={{ color: "#555", fontWeight: 400 }}>Service fee</span>
          <span style={{ color: "#111", fontWeight: 500 }}>${fee}</span>
        </div>
        <div className="pt-3 border-t flex justify-between" style={{ borderColor: "#E8E4DF" }}>
          <span className="text-sm" style={{ fontWeight: 700, color: "#111" }}>Total</span>
          <span className="text-sm" style={{ fontWeight: 700, color: "#111" }}>${total + 85 + fee}</span>
        </div>
      </div>
    </div>
  );
}

function PropertyDetail({ property, onBack, onCheckout }) {
  const [activeImg, setActiveImg] = useState(0);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <button onClick={onBack} className="flex items-center gap-2 text-sm mb-6 hover:opacity-70 transition-opacity" style={{ color: "#555", fontWeight: 500 }}>
        <ChevronLeft size={16} strokeWidth={2} />
        Back to results
      </button>

      <div className="mb-6">
        <div className="flex items-start justify-between mb-2">
          <h1 className="text-3xl" style={{ fontWeight: 700, color: "#111" }}>{property.name}</h1>
          <div className="flex items-center gap-1">
            <Star size={15} fill="#1A3C34" color="#1A3C34" />
            <span style={{ fontWeight: 600, color: "#111" }}>{property.rating}</span>
            <span className="text-sm" style={{ color: "#999" }}>· {property.reviews} reviews</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <MapPin size={14} strokeWidth={1.5} color="#888" />
          <span className="text-sm" style={{ color: "#888" }}>{property.location}</span>
          <span className="text-sm px-2.5 py-0.5 rounded-full ml-2" style={{ backgroundColor: "#EFF5F3", color: "#1A3C34", fontWeight: 600, fontSize: 12 }}>
            {property.badge}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-4 grid-rows-2 gap-2 h-80 rounded-2xl overflow-hidden mb-8">
        <div className={`col-span-2 row-span-2 ${property.images[0]}`} />
        {property.images.slice(1).map((img, i) => (
          <div key={i} className={`${img}`} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="pb-6 border-b mb-6" style={{ borderColor: "#E8E4DF" }}>
            <h2 className="text-xl mb-3" style={{ fontWeight: 700, color: "#111" }}>About this place</h2>
            <p className="text-base leading-relaxed" style={{ color: "#555", fontWeight: 400 }}>
              {property.desc} Thoughtfully designed to offer privacy, comfort, and an authentic sense of place. Each detail has been curated to ensure an unforgettable stay — from the hand-selected furniture to the locally-sourced breakfast provisions.
            </p>
          </div>

          <div className="pb-6 border-b mb-6" style={{ borderColor: "#E8E4DF" }}>
            <h2 className="text-xl mb-4" style={{ fontWeight: 700, color: "#111" }}>What this place offers</h2>
            <div className="grid grid-cols-2 gap-3">
              {property.amenities.map(key => {
                const a = AMENITY_ICONS[key];
                if (!a) return null;
                const Icon = a.icon;
                return (
                  <div key={key} className="flex items-center gap-3 p-3 rounded-xl" style={{ backgroundColor: "#F7F5F2" }}>
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: "#EFF5F3" }}>
                      <Icon size={16} strokeWidth={1.5} color="#1A3C34" />
                    </div>
                    <span className="text-sm" style={{ fontWeight: 500, color: "#333" }}>{a.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="text-xl mb-4" style={{ fontWeight: 700, color: "#111" }}>Reviews</h2>
            {[
              { name: "Sophie M.", date: "May 2026", text: "Absolutely magical stay. The property exceeded every expectation — immaculate, private, and perfectly located.", rating: 5 },
              { name: "James K.", date: "Apr 2026", text: "Stunning space with incredible attention to detail. We'll definitely be back. Worth every penny.", rating: 5 },
            ].map((r, i) => (
              <div key={i} className="mb-5 pb-5 border-b last:border-0" style={{ borderColor: "#E8E4DF" }}>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm" style={{ backgroundColor: "#1A3C34", fontWeight: 600 }}>
                    {r.name[0]}
                  </div>
                  <div>
                    <div className="text-sm" style={{ fontWeight: 600, color: "#111" }}>{r.name}</div>
                    <div className="text-xs" style={{ color: "#999" }}>{r.date}</div>
                  </div>
                  <div className="ml-auto flex items-center gap-0.5">
                    {[...Array(r.rating)].map((_, j) => <Star key={j} size={12} fill="#1A3C34" color="#1A3C34" />)}
                  </div>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "#555", fontWeight: 400 }}>{r.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <BookingSidebar property={property} onCheckout={onCheckout} />
        </div>
      </div>
    </div>
  );
}

function CheckoutForm({ property, onBack, onConfirm }) {
  const nights = 6;
  const subtotal = property.price * nights;
  const fee = Math.round(subtotal * 0.12);
  const total = subtotal + 85 + fee;

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <button onClick={onBack} className="flex items-center gap-2 text-sm mb-6 hover:opacity-70 transition-opacity" style={{ color: "#555", fontWeight: 500 }}>
        <ChevronLeft size={16} strokeWidth={2} />
        Back to property
      </button>

      <h1 className="text-3xl mb-8" style={{ fontWeight: 700, color: "#111" }}>Confirm & Pay</h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-2xl border p-6" style={{ borderColor: "#E8E4DF" }}>
            <h2 className="text-lg mb-4" style={{ fontWeight: 700, color: "#111" }}>Your trip</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs uppercase tracking-wider mb-1" style={{ fontWeight: 600, color: "#1A3C34", fontSize: 10 }}>Dates</div>
                <div className="text-sm" style={{ fontWeight: 500, color: "#111" }}>Jun 12 – Jun 18</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider mb-1" style={{ fontWeight: 600, color: "#1A3C34", fontSize: 10 }}>Guests</div>
                <div className="text-sm" style={{ fontWeight: 500, color: "#111" }}>2 guests</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border p-6" style={{ borderColor: "#E8E4DF" }}>
            <h2 className="text-lg mb-4" style={{ fontWeight: 700, color: "#111" }}>Guest information</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "First name", placeholder: "Alex", icon: User },
                  { label: "Last name", placeholder: "Johnson", icon: User },
                ].map(f => (
                  <div key={f.label}>
                    <label className="block text-xs uppercase tracking-wider mb-2" style={{ fontWeight: 600, color: "#1A3C34", fontSize: 10 }}>{f.label}</label>
                    <div className="relative">
                      <f.icon size={15} strokeWidth={1.5} color="#AAA" className="absolute left-3 top-1/2 -translate-y-1/2" />
                      <input placeholder={f.placeholder} className="w-full pl-9 pr-3 py-3 rounded-xl border text-sm bg-transparent outline-none focus:border-stone-400 transition-colors" style={{ borderColor: "#E8E4DF", fontWeight: 400, color: "#111" }} />
                    </div>
                  </div>
                ))}
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider mb-2" style={{ fontWeight: 600, color: "#1A3C34", fontSize: 10 }}>Email</label>
                <div className="relative">
                  <Mail size={15} strokeWidth={1.5} color="#AAA" className="absolute left-3 top-1/2 -translate-y-1/2" />
                  <input placeholder="alex@example.com" type="email" className="w-full pl-9 pr-3 py-3 rounded-xl border text-sm bg-transparent outline-none focus:border-stone-400 transition-colors" style={{ borderColor: "#E8E4DF", fontWeight: 400, color: "#111" }} />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider mb-2" style={{ fontWeight: 600, color: "#1A3C34", fontSize: 10 }}>Phone</label>
                <div className="relative">
                  <Phone size={15} strokeWidth={1.5} color="#AAA" className="absolute left-3 top-1/2 -translate-y-1/2" />
                  <input placeholder="+1 (555) 000-0000" type="tel" className="w-full pl-9 pr-3 py-3 rounded-xl border text-sm bg-transparent outline-none focus:border-stone-400 transition-colors" style={{ borderColor: "#E8E4DF", fontWeight: 400, color: "#111" }} />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border p-6" style={{ borderColor: "#E8E4DF" }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg" style={{ fontWeight: 700, color: "#111" }}>Payment</h2>
              <div className="flex items-center gap-1.5 text-xs" style={{ color: "#888" }}>
                <Lock size={12} strokeWidth={1.5} />
                Secured by SSL
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider mb-2" style={{ fontWeight: 600, color: "#1A3C34", fontSize: 10 }}>Card number</label>
                <div className="relative">
                  <CreditCard size={15} strokeWidth={1.5} color="#AAA" className="absolute left-3 top-1/2 -translate-y-1/2" />
                  <input placeholder="1234 5678 9012 3456" className="w-full pl-9 pr-3 py-3 rounded-xl border text-sm bg-transparent outline-none focus:border-stone-400 transition-colors" style={{ borderColor: "#E8E4DF", fontWeight: 400, color: "#111" }} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider mb-2" style={{ fontWeight: 600, color: "#1A3C34", fontSize: 10 }}>Expiry</label>
                  <input placeholder="MM / YY" className="w-full px-3 py-3 rounded-xl border text-sm bg-transparent outline-none focus:border-stone-400 transition-colors" style={{ borderColor: "#E8E4DF", fontWeight: 400, color: "#111" }} />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider mb-2" style={{ fontWeight: 600, color: "#1A3C34", fontSize: 10 }}>CVC</label>
                  <input placeholder="•••" className="w-full px-3 py-3 rounded-xl border text-sm bg-transparent outline-none focus:border-stone-400 transition-colors" style={{ borderColor: "#E8E4DF", fontWeight: 400, color: "#111" }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border p-6 sticky top-24" style={{ borderColor: "#E8E4DF" }}>
            <div className="flex items-center gap-4 pb-5 mb-5 border-b" style={{ borderColor: "#E8E4DF" }}>
              <div className={`w-20 h-16 rounded-xl flex-shrink-0 ${property.color}`} />
              <div>
                <div className="text-sm" style={{ fontWeight: 600, color: "#111" }}>{property.name}</div>
                <div className="text-xs" style={{ color: "#888" }}>{property.location}</div>
                <div className="flex items-center gap-1 mt-1">
                  <Star size={11} fill="#1A3C34" color="#1A3C34" />
                  <span className="text-xs" style={{ fontWeight: 600, color: "#111" }}>{property.rating}</span>
                </div>
              </div>
            </div>

            <h3 className="text-base mb-4" style={{ fontWeight: 700, color: "#111" }}>Price breakdown</h3>
            <div className="space-y-3 mb-5">
              <div className="flex justify-between text-sm">
                <span style={{ color: "#555" }}>${property.price} × {nights} nights</span>
                <span style={{ color: "#111", fontWeight: 500 }}>${subtotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: "#555" }}>Cleaning fee</span>
                <span style={{ color: "#111", fontWeight: 500 }}>$85</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: "#555" }}>Service fee</span>
                <span style={{ color: "#111", fontWeight: 500 }}>${fee}</span>
              </div>
            </div>

            <div className="flex justify-between py-4 border-t border-b mb-5" style={{ borderColor: "#E8E4DF" }}>
              <span style={{ fontWeight: 700, color: "#111" }}>Total (USD)</span>
              <span style={{ fontWeight: 700, color: "#111" }}>${total}</span>
            </div>

            <button
              onClick={onConfirm}
              className="w-full py-4 rounded-full text-white text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-all active:scale-95"
              style={{ backgroundColor: "#1A3C34", fontWeight: 600 }}
            >
              <Lock size={15} strokeWidth={2} />
              Confirm Booking
            </button>
            <p className="text-xs text-center mt-3" style={{ color: "#999" }}>By confirming you agree to our Terms of Service</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ConfirmationScreen({ property, onHome }) {
  return (
    <div className="max-w-lg mx-auto px-6 py-16 text-center">
      <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: "#EFF5F3" }}>
        <Check size={36} strokeWidth={2} color="#1A3C34" />
      </div>
      <h1 className="text-3xl mb-3" style={{ fontWeight: 700, color: "#111" }}>You're booked!</h1>
      <p className="text-base mb-2" style={{ color: "#555", fontWeight: 400 }}>
        Your stay at <strong style={{ color: "#111" }}>{property.name}</strong> is confirmed.
      </p>
      <p className="text-sm mb-8" style={{ color: "#888" }}>Jun 12 – Jun 18 · Confirmation sent to your email</p>

      <div className="bg-white rounded-2xl border p-6 mb-8 text-left" style={{ borderColor: "#E8E4DF" }}>
        <div className="flex items-center gap-4">
          <div className={`w-20 h-16 rounded-xl ${property.color}`} />
          <div>
            <div style={{ fontWeight: 700, color: "#111" }}>{property.name}</div>
            <div className="text-sm" style={{ color: "#888" }}>{property.location}</div>
            <div className="flex items-center gap-1 mt-1">
              <Star size={12} fill="#1A3C34" color="#1A3C34" />
              <span className="text-xs" style={{ fontWeight: 600, color: "#111" }}>{property.rating}</span>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={onHome}
        className="w-full py-3.5 rounded-full text-white text-sm hover:opacity-90 transition-opacity"
        style={{ backgroundColor: "#1A3C34", fontWeight: 600 }}
      >
        Back to Discover
      </button>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState("discover");
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");

  const handleSelectProperty = (p) => {
    setSelectedProperty(p);
    setView("detail");
    window.scrollTo(0, 0);
  };

  const handleCheckout = () => {
    setView("checkout");
    window.scrollTo(0, 0);
  };

  const handleConfirm = () => {
    setView("confirmed");
    window.scrollTo(0, 0);
  };

  return (
    <div style={{ backgroundColor: "#F7F5F2", minHeight: "100vh" }}>
      <style>{FONT}</style>
      <Navbar view={view} setView={(v) => { setView(v); setSelectedProperty(null); }} />

      {view === "discover" && (
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="max-w-2xl mb-10">
            <p className="text-sm uppercase tracking-widest mb-3" style={{ fontWeight: 600, color: "#1A3C34", fontSize: 11 }}>
              Curated Stays Worldwide
            </p>
            <h1 className="text-5xl leading-tight mb-4" style={{ fontWeight: 800, color: "#111" }}>
              Find your perfect<br />escape
            </h1>
            <p className="text-lg" style={{ color: "#777", fontWeight: 400 }}>
              Handpicked villas, suites, and lofts in the world's most beautiful destinations.
            </p>
          </div>

          <div className="mb-8">
            <SearchBar />
          </div>

          <div className="mb-8">
            <CategoryPills active={activeCategory} setActive={setActiveCategory} />
          </div>

          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl" style={{ fontWeight: 700, color: "#111" }}>
              Featured stays
              <span className="text-sm ml-2" style={{ color: "#999", fontWeight: 400 }}>({PROPERTIES.length} properties)</span>
            </h2>
            <button className="text-sm flex items-center gap-1 hover:opacity-70 transition-opacity" style={{ color: "#1A3C34", fontWeight: 600 }}>
              View all <ArrowRight size={14} strokeWidth={2} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROPERTIES.map(p => (
              <PropertyCard key={p.id} property={p} onClick={() => handleSelectProperty(p)} />
            ))}
          </div>
        </div>
      )}

      {view === "detail" && selectedProperty && (
        <PropertyDetail
          property={selectedProperty}
          onBack={() => setView("discover")}
          onCheckout={handleCheckout}
        />
      )}

      {view === "checkout" && selectedProperty && (
        <CheckoutForm
          property={selectedProperty}
          onBack={() => setView("detail")}
          onConfirm={handleConfirm}
        />
      )}

      {view === "confirmed" && selectedProperty && (
        <ConfirmationScreen
          property={selectedProperty}
          onHome={() => { setView("discover"); setSelectedProperty(null); }}
        />
      )}
    </div>
  );
}
