import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Headphones,
  Wallet,
  Droplets,
  CreditCard,
  Backpack,
  Shirt,
  MapPin,
  Clock3,
  Sparkles
} from "lucide-react";
/* ============================================================================================
   LOST & FOUND — "Your Campus, Our Care"
   Converted from a static HTML/CSS/vanilla-JS build into a single-file React component.
   Drop this file into any React project (Create React App, Vite, Next.js "use client" page, etc).
   No external CSS needed — all styles are scoped under the `.lf-app` class and injected below.
   Fonts: Space Grotesk / Inter / JetBrains Mono are loaded from Google Fonts.
   ============================================================================================ */

/* ---------------------------------- STATIC DATA ---------------------------------- */

const STONES = {
  space: {
    label: "Space",
    sub: "Location",
    covers: "Where the item was lost/found",
    hex: "#00d4ff",
    glyph: "🔵",
    icon: "🔵",
    img: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=400&q=80",
    examples: ["College", "classroom", "metro", "cafeteria", "parking area"],
  },

  mind: {
    label: "Mind",
    sub: "Academics",
    covers: "Academic materials, stationery, and intellectual belongings",
    hex: "#F2C94C",
    glyph: "🟡",
    icon: "🟡",
    img: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80",
    examples: ["Notebook", "textbook", "calculator", "ID card", "assignment folder"],
  },

  reality: {
    label: "Reality",
    sub: "Appearance & Condition",
    covers: "What the item physically looks like",
    hex: "#EF5B5B",
    glyph: "🔴",
    icon: "🔴",
    img: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80",
    examples: ["Scratches", "cracks", "stickers", "damaged screen", "color"],
  },

  power: {
    label: "Power",
    sub: "Value & Priority",
    covers: "How important/valuable the item is",
    hex: "#A15DE0",
    glyph: "🟣",
    icon: "🟣",
    img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=400&q=80",
    examples: ["Expensive phone", "important documents", "emergency medication", "sentimental item"],
  },

  time: {
    label: "Time",
    sub: "Timeline",
    covers: "When it was lost, found, or last seen",
    hex: "#2ECC91",
    glyph: "🟢",
    icon: "🟢",
    img: "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=400&q=80",
    examples: ["Last seen at 2 PM", "lost yesterday", "found today"],
  },

  soul: {
    label: "Soul",
    sub: "Ownership & Connection",
    covers: "Proof that the item belongs to someone",
    hex: "#F2954A",
    glyph: "🟠",
    icon: "🟠",
    img: "https://images.unsplash.com/photo-1606103836293-0a063ee20566?auto=format&fit=crop&w=400&q=80",
    examples: ["Name", "ID", "personal engraving", "linked account", "sentimental connection"],
  },
};
const STONE_ORDER = ["space", "mind", "reality", "power", "time", "soul"];

const studentDb = {
  "22BCS10234": { name: "Rohan Verma", email: "rohan.verma@college.edu", program: "B.Tech CSE, 2nd Year" },
  "21ECO4456": { name: "Sneha Pillai", email: "sneha.pillai@college.edu", program: "B.A Economics, 1st Year" },
  "20CSE0981": { name: "Rohan Iyer", email: "rohan.iyer@college.edu", program: "B.Tech CSE, 3rd Year" },
};

const statusMeta = {
  lost: { label: "Searching for Match", pill: "status-lost" },
  match: { label: "Match Found", pill: "status-match" },
  verify: { label: "Under Verification", pill: "status-verify" },
  ready: { label: "Ready for Handover", pill: "status-ready" },
  recovered: { label: "Recovered", pill: "status-recovered" },
  unmatched: { label: "Awaiting Match", pill: "status-unmatched" },
  matched: { label: "Matched — Pending Claim", pill: "status-match" },
};

const timelineSteps = [
  "Lost Report Submitted",
  "Potential Match Found",
  "Claim Submitted",
  "Ownership Verification",
  "Ownership Verified",
  "Ready for Handover",
  "Recovered",
];
const statusToStep = { lost: 0, match: 1, verify: 3, ready: 5, recovered: 6 };

const navItems = [
  { id: "home", label: "Home", ic: "🏠" },
  { id: "lost", label: "Lost Items", ic: "⌕" },
  { id: "found", label: "Found Items", ic: "🎁" },
  { id: "myitems", label: "My Items", ic: "🗂" },
  { id: "icard", label: "I-Card Recovery", ic: "🪪" },
  { id: "rewards", label: "Rewards", ic: "⭐" },
  { id: "how", label: "How It Works", ic: "❓" },
  { id: "admin", label: "Admin Dashboard", ic: "🛡️", adminOnly: true },
];

const statsData = [
  { ic: "🎒", bg: "rgba(108,99,255,0.16)", color: "var(--primary)", val: 1284, lbl: "Items Found" },
  { ic: "✅", bg: "rgba(46,204,145,0.16)", color: "var(--time)", val: 978, lbl: "Items Returned" },
  { ic: "🧑‍🤝‍🧑", bg: "rgba(161,93,224,0.16)", color: "var(--power)", val: 782, lbl: "Happy Students" },
  { ic: "📈", bg: "rgba(74,144,226,0.16)", color: "var(--space)", val: 78, lbl: "Recovery Rate", suffix: "%" },
];

const howSteps = [
  {
    step: "01",
    ic: "📝",
    bg: "rgba(108,99,255,0.18)",
    color: "var(--primary)",
    t: "1. Report & Register",
    d: "Report a lost item with private details, or drop a found item at the Lost & Found department desk.",
  },
  {
    step: "02",
    ic: "✦",
    bg: "rgba(74,144,226,0.18)",
    color: "var(--space)",
    t: "2. Smart AI Match",
    d: "Our AI model cross-compares photographs, campus locations, timestamps, colors, and item features.",
  },
  {
    step: "03",
    ic: "🔐",
    bg: "rgba(46,204,145,0.18)",
    color: "var(--time)",
    t: "3. Private Verification",
    d: "Ownership is safely verified through confidential questions & proof only the true owner knows.",
  },
  {
    step: "04",
    ic: "🏆",
    bg: "rgba(245,185,66,0.18)",
    color: "var(--gold)",
    t: "4. Handover & Reward",
    d: "Pick up your verified item at the department. Both finder and owner earn campus reward points!",
  },
];

const howFullSteps = [
  { ic: "📝", t: "1. Report or Handover", d: "If you lose an item, submit a secure report with identifying details. If you find an item, please hand it over to the Lost & Found department directly to maintain security." },
  { ic: "🗂", t: "2. Department Registration", d: "Staff members verify and register found items into the system. The finder's identity is kept strictly confidential." },
  { ic: "✦", t: "3. Smart AI Matching", d: "Our matching engine analyzes categories, locations, dates, and item descriptions to surface the most probable matches without exposing private data." },
  { ic: "🔔", t: "4. Match Notification", d: "If a strong potential match is found, the original owner is notified to review the item and initiate a claim." },
  { ic: "🔐", t: "5. Secure Verification", d: "To prevent fraudulent claims, the claimant must provide specific, private details about the item that only the true owner would know." },
  { ic: "✅", t: "6. Staff Approval", d: "Department staff review the verification answers and supporting proof to approve or reject the claim." },
  { ic: "🤝", t: "7. Final Handover", d: "Upon approval, the verified owner can collect the item from the department, officially resolving the case." },
  { ic: "🪪", t: "8. I-Card Fast Track", d: "Found identification cards are matched instantly against the college registry, triggering an automated email to the owner." },
];

const badgesData = [
  { name: "Space Finder", ic: "🔵", earned: true, cat: "space" },
  { name: "Academics Scholar", ic: "🟡", earned: false, cat: "mind" },
  { name: "Reality Keeper", ic: "🔴", earned: true, cat: "reality" },
  { name: "Power Ranger", ic: "🟣", earned: false, cat: "power" },
  { name: "Time Guardian", ic: "🟢", earned: true, cat: "time" },
  { name: "Valuables Protector", ic: "🟠", earned: false, cat: "soul" },
];

const initialLostItems = [

  {
    id: "LF-2026-001284",
    name: "Black Backpack",
    cat: "space",
    icon: "🎒",

    photos: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85"
    ],

    loc: "Library, 2nd Floor",
    date: "8 Aug 2026",
    status: "match",
    match: 92,
    student: "Ananya Verma",
    mine: true,

    desc: "Slight tear on the front pocket zipper."
  },


  {
    id: "LF-2026-001285",
    name: "Boat Earbuds",
    cat: "power",
    icon: "🎧",

    photos: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=85"
    ],

    loc: "Cafeteria",
    date: "9 Aug 2026",
    status: "verify",
    student: "Rohan Verma",
    mine: true,

    desc: "Left earbud has a small scratch near the logo."
  },


  {
    id: "LF-2026-001286",
    name: "Chemistry Notebook",
    cat: "mind",
    icon: "📘",

    photos: [
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=800&q=85"
    ],

    loc: "Room 204, Block C",
    date: "10 Aug 2026",
    status: "lost",
    student: "Priya Nair",
    mine: false,

    desc: "Name written inside the cover."
  },


  {
    id: "LF-2026-001287",
    name: "Silver Wristwatch",
    cat: "reality",
    icon: "⌚",

    photos: [
      "https://images.unsplash.com/photo-1745990652821-00fc087f6fe2?auto=format&fit=crop&w=800&q=85"
    ],

    loc: "Sports Complex",
    date: "7 Aug 2026",
    status: "recovered",
    student: "Devansh Rao",
    mine: false,

    desc: "Engraved initials on the back."
  },


  {
    id: "LF-2026-001290",
    name: "Photo Keychain",
    cat: "soul",
    icon: "📷",

    photos: [
      "https://images.unsplash.com/photo-1606103836293-0a063ee20566?auto=format&fit=crop&w=800&q=85"
    ],

    loc: "Hostel Common Room",
    date: "9 Aug 2026",
    status: "lost",
    student: "Sneha Pillai",
    mine: false,

    desc: "Small photo of a dog inside a heart frame."
  },

];

const initialFoundItems = [
  { id: "FOUND-LF-2026-001291", name: "AirPods Pro", cat: "power", icon: "🎧", photos: ["https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=600&q=80"], loc: "Library", date: "10 Aug 2026", isNew: true, status: "unmatched", finder: "Sahil Kapoor" },
  { id: "FOUND-LF-2026-001292", name: "Black Wallet", cat: "soul", icon: "👛", photos: ["https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80"], loc: "Canteen", date: "10 Aug 2026", isNew: true, status: "unmatched", finder: "Meera Joshi" },
  { id: "FOUND-LF-2026-001293", name: "Water Bottle", cat: "space", icon: "🍶", photos: ["https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80"], loc: "Block B", date: "9 Aug 2026", isNew: true, status: "unmatched", finder: "Aditya Kumar" },
  { id: "FOUND-LF-2026-001284", name: "Black Backpack", cat: "space", icon: "🎒", photos: ["https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?auto=format&fit=crop&w=600&q=80"], loc: "Library, 2nd Floor", date: "8 Aug 2026", isNew: false, status: "matched", finder: "Sahil Kapoor" },
  { id: "FOUND-LF-2026-001295", name: "Grey Hoodie", cat: "reality", icon: "🧥", photos: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80"], loc: "Auditorium", date: "8 Aug 2026", isNew: false, status: "unmatched", finder: "Karan Mehta" },
];

const initialNotifications = [
  { icon: "🔵", t: "Potential match found for your Black Backpack — 92% confidence.", time: "2h ago" },
  { icon: "🟣", t: "Your Boat Earbuds claim is under ownership verification.", time: "5h ago" },
  { icon: "🟢", t: "A College ID Card was found at Sports Complex.", time: "1d ago" },
];

const leaderboardData = [
  { name: "Ananya Singh", pts: 420 },
  { name: "Rahul Sharma", pts: 380 },
  { name: "Kashish Sharma", pts: 350 },
  { name: "Rohan Verma", pts: 240, me: true },
  { name: "Devansh Rao", pts: 190 },
];

/* ---------------------------------- HELPERS ---------------------------------- */

function stoneVars(cat) {
  return { "--stone-c": STONES[cat]?.hex || "#6C63FF" };
}

function fingerprint(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  const cells = [];
  for (let r = 0; r < 5; r++) {
    const row = [];
    for (let c = 0; c < 3; c++) {
      const bit = (h >> ((r * 3 + c) % 30)) & 1;
      row.push(bit);
    }
    cells.push([...row, row[1], row[0]]);
  }
  return cells.flat();
}

function itemVisual(item) {
  if (item.photos && item.photos.length) {
    return <img src={item.photos[0]} alt={item.name || ""} />;
  }
  return item.icon || "❔";
}

let idCounter = 1293;
function nextId(prefix) {
  idCounter++;
  return `${prefix}-2026-0${idCounter}`;
}

/* ---------------------------------- SMALL PIECES ---------------------------------- */

function AnimatedNumber({ target, suffix = "" }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf;
    const t0 = performance.now();
    const dur = 1200;
    function step(t) {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    }
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return <>{val.toLocaleString()}{suffix}</>;
}

function Fingerprint({ id }) {
  const cells = fingerprint(id);
  return (
    <div className="fingerprint">
      {cells.map((v, i) => (
        <div key={i} className={`fp-cell ${v ? "on" : ""}`} />
      ))}
    </div>
  );
}

function Pill({ status }) {
  const meta = statusMeta[status] || statusMeta.lost;
  return <span className={`pill ${meta.pill}`}>{meta.label}</span>;
}

/* Photo upload widget shared by the Lost form & the Staff Found form */
function PhotoUpload({ photos, setPhotos }) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  const processFiles = useCallback(
    (files) => {
      const imgs = Array.from(files || []).filter((f) => f.type && f.type.startsWith("image/"));
      imgs.forEach((file) => {
        const reader = new FileReader();
        reader.onload = (e) => setPhotos((prev) => [...prev, e.target.result]);
        reader.readAsDataURL(file);
      });
    },
    [setPhotos]
  );

  return (
    <div className="form-row">
      <label>
        Upload Photo(s) <span style={{ fontWeight: 400, color: "var(--text-faint)" }}>— helps our AI find a match faster</span>
      </label>
      <div className="photo-upload">
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          style={{ display: "none" }}
          onChange={(e) => {
            processFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <div
          className={`pu-dropzone ${dragOver ? "drag" : ""}`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            processFiles(e.dataTransfer.files);
          }}
        >
          {photos.length === 0 ? (
            <div className="pu-empty" onClick={() => inputRef.current?.click()}>
              <div className="pu-ic">📷</div>
              <div className="pu-text">Click to upload, or drag a photo here</div>
              <div className="pu-sub">PNG or JPG, up to 5MB each</div>
            </div>
          ) : (
            <div className="pu-preview-grid">
              {photos.map((src, i) => (
                <div className="pu-thumb" key={i}>
                  <img src={src} alt="" />
                  <button
                    type="button"
                    className="pu-x"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPhotos((prev) => prev.filter((_, idx) => idx !== i));
                    }}
                  >
                    ✕
                  </button>
                </div>
              ))}
              <div className="pu-add-more" onClick={() => inputRef.current?.click()}>
                +
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StoneFilterBar({ active, onChange }) {
  return (
    <div className="filter-bar">
      <button className={`chip ${active === "all" ? "active" : ""}`} onClick={() => onChange("all")}>
        All
      </button>
      {STONE_ORDER.map((k) => (
        <button
          key={k}
          className={`chip ${active === k ? "active" : ""}`}
          style={active === k ? stoneVars(k) : undefined}
          onClick={() => onChange(k)}
        >
          {STONES[k].glyph} {STONES[k].label}
        </button>
      ))}
    </div>
  );
}

function ListItemRow({ item, type, onOpen }) {
  const s = STONES[item.cat];
  return (
    <div className="list-item" style={stoneVars(item.cat)} onClick={() => onOpen(type, item.id)}>
      <div className="list-thumb">{itemVisual(item)}</div>
      <div className="list-main">
        <div className="top">
          <span className="title">{item.name}</span>
          <Pill status={item.status} />
        </div>
        <div className="meta">
          <span className="tid">{item.id}</span>
          <span>{s.glyph} {s.label}</span>
          <span>📍 {item.loc}</span>
          <span>🗓 {item.date}</span>
        </div>
      </div>
      {item.match ? (
        <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, color: "var(--space)", fontSize: 13 }}>
          {item.match}%
        </div>
      ) : null}
    </div>
  );
}

function ItemTile({ item, onOpen }) {
  const s = STONES[item.cat];
  const hasPhoto = item.photos && item.photos.length;
  return (
    <div className="item-tile" style={stoneVars(item.cat)} onClick={() => onOpen("found", item.id)}>
      <div className="tile-photo">
        {itemVisual(item)}
        {hasPhoto ? <span className="photo-tag">📷 Photo</span> : null}
        {item.isNew ? <span className="tile-new">New</span> : null}
      </div>
      <div className="tile-body">
        <div className="name">{item.name}</div>
        <div className="loc">📍 {item.loc}</div>
        <div className="foot">
          <span className="date">🗓 {item.date}</span>
          <span style={{ fontSize: 13 }}>{s.glyph}</span>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- MAIN APP ---------------------------------- */

export default function LostFoundApp({ user, isAdmin, onSignOut }) {
  const [isDark, setIsDark] = useState(true);
  const [page, setPage] = useState("home");

  const [lostItems, setLostItems] = useState(initialLostItems);
  const [foundItems, setFoundItems] = useState(initialFoundItems);
  const [notifications, setNotifications] = useState(initialNotifications);

  const [homeStoneFilter, setHomeStoneFilter] = useState("all");
  const [lostFilter, setLostFilter] = useState("all");
  const [foundFilter, setFoundFilter] = useState("all");

  const [modal, setModal] = useState(null); // {type, ...payload}
  const [toasts, setToasts] = useState([]);
  const [notifOpen, setNotifOpen] = useState(false);

  const [lostPhotos, setLostPhotos] = useState([]);
  const [foundPhotos, setFoundPhotos] = useState([]);

  const [admInput, setAdmInput] = useState("");
  const [admResult, setAdmResult] = useState(null); // {found:true,student} | {found:false,query}

  const [searchValue, setSearchValue] = useState("");

  const notifRef = useRef(null);

  /* close notifications when clicking outside */
  useEffect(() => {
    function onDocClick(e) {
      if (notifOpen && notifRef.current && !notifRef.current.contains(e.target) && !e.target.closest(".icon-btn")) {
        setNotifOpen(false);
      }
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [notifOpen]);

  const toast = useCallback((msg) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { id, msg }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3800);
  }, []);

  const closeModal = useCallback(() => setModal(null), []);

  const goPage = useCallback((id) => {
    setPage(id);
    setNotifOpen(false);
  }, []);

  const openDetail = useCallback(
    (type, id) => {
      const item = (type === "lost" ? lostItems : foundItems).find((i) => i.id === id);
      if (!item) return;
      setModal({ type: "detail", detailType: type, item });
    },
    [lostItems, foundItems]
  );

  /* global search on Enter */
  const handleSearchKeyDown = (e) => {
    if (e.key !== "Enter") return;
    const q = searchValue.toLowerCase();
    const hit = [...lostItems, ...foundItems].find(
      (i) => i.name.toLowerCase().includes(q) || i.id.toLowerCase().includes(q)
    );
    if (hit) {
      const isLost = lostItems.some((i) => i.id === hit.id);
      openDetail(isLost ? "lost" : "found", hit.id);
    } else {
      toast(`No matching item found for "${searchValue}".`);
    }
  };

  /* ---- lost report form submit ---- */
  const submitLostForm = (fields) => {
    const cat = fields.cat || "space";
    const id = nextId("LF");
    const item = {
      id,
      name: fields.name.trim() || "Unnamed Item",
      cat,
      icon: STONES[cat].icon,
      photos: lostPhotos.slice(),
      loc: fields.loc.trim() || "Not specified",
      date: fields.date || "11 Aug 2026",
      status: "lost",
      student: "Rohan Verma",
      mine: true,
      desc: fields.desc,
    };
    setLostItems((prev) => [item, ...prev]);
    setModal({ type: "ticketReveal", item });
  };

  /* ---- staff: register found item ---- */
  const submitStaffFound = (fields) => {
    const cat = fields.cat || "space";
    const id = nextId("FOUND-LF");
    const item = {
      id,
      name: fields.name.trim() || "Unnamed Item",
      cat,
      icon: STONES[cat].icon,
      photos: foundPhotos.slice(),
      loc: fields.loc.trim() || "Not specified",
      date: fields.date || "11 Aug 2026",
      isNew: true,
      status: "unmatched",
      finder: fields.finder.trim() || "Anonymous",
      desc: fields.desc,
    };
    setFoundItems((prev) => [item, ...prev]);
    closeModal();
    toast(`"${item.name}" registered and now visible to students searching for a match.`);
  };

  const openClaimFlow = (id, fromLost) => setModal({ type: "claim", id, fromLost });

  const submitClaim = (id) => {
    let itemName = "your item";
    setLostItems((prev) =>
      prev.map((l) => {
        if (l.id === id) {
          itemName = l.name;
          return { ...l, status: "verify" };
        }
        return l;
      })
    );
    closeModal();
    setNotifications((prev) => [{ icon: "🟡", t: `Claim submitted for ${itemName} — awaiting department verification.`, time: "just now" }, ...prev]);
    toast("Claim submitted — the department will verify and notify you.");
  };

  const lookupAdm = () => {
    const adm = admInput.trim().toUpperCase();
    const s = studentDb[adm];
    if (s) setAdmResult({ found: true, student: s });
    else setAdmResult({ found: false, query: adm });
  };

  /* counts per stone for the home grid */
  const stoneCount = (k) => foundItems.filter((f) => f.cat === k).length + lostItems.filter((l) => l.cat === k).length;

  const carouselList = homeStoneFilter === "all" ? foundItems : foundItems.filter((f) => f.cat === homeStoneFilter);
  const lostListFiltered = lostFilter === "all" ? lostItems : lostItems.filter((l) => l.cat === lostFilter);
  const foundListFiltered = foundFilter === "all" ? foundItems : foundItems.filter((f) => f.cat === foundFilter);
  const myItems = lostItems.filter((l) => l.mine);

  const carouselRef = useRef(null);
  const scrollCarousel = () => carouselRef.current?.scrollBy({ left: 230, behavior: "smooth" });

  return (
    <div className={`lf-app${isDark ? "" : " light"}`}>
      <style>{LF_APP_CSS}</style>

      <div className="app">
        {/* ============ SIDEBAR ============ */}
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-mark">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 2L21 7V17L12 22L3 17V7L12 2Z" stroke="white" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="M3 7L12 12L21 7M12 12V22" stroke="white" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="brand-text">
              <div className="t1">Lost &amp; Found</div>
              <div className="t2">Your Campus, Our Care</div>
            </div>
          </div>

          <nav className="snav">
            {navItems.filter(n => !n.adminOnly || isAdmin).map((n) => (
              <button key={n.id} className={`snav-item ${n.id === page ? "active" : ""}`} onClick={() => goPage(n.id)}>
                <span className="ic">{n.ic}</span>
                <span>{n.label}</span>
              </button>
            ))}
          </nav>

          <div className="icard-promo">
            <div className="icard-art">🪪</div>
            <div className="h">Lost your I-Card?</div>
            <div className="p">We'll notify you the moment it's found and registered.</div>
            <button className="btn primary btn-full sm" onClick={() => goPage("icard")}>
              Recover it now
            </button>
          </div>

          <div className="dark-toggle-wrap" onClick={() => setIsDark((d) => !d)}>
            <div className={`mode-pill ${isDark ? "dark" : "light"}`}>
              <div className="mode-pill-orb">
                {isDark ? (
                  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                    <circle cx="12" cy="12" r="5" />
                    <line x1="12" y1="1" x2="12" y2="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <line x1="12" y1="21" x2="12" y2="23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <line x1="1" y1="12" x2="3" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <line x1="21" y1="12" x2="23" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                )}
              </div>
              <span className="mode-pill-label">{isDark ? "Dark" : "Light"}</span>
            </div>
          </div>

          <button className="snav-logout" onClick={onSignOut}>
            <span className="ic">
              <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
                <path d="M17 16l4-4m0 0l-4-4m4 4H9m7 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h9a2 2 0 012 2v1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span>Logout</span>
          </button>
        </aside>

        {/* ============ MAIN ============ */}
        <main className="main">
          <div className="topbar">
            <div className="search-box">
              <span>⌕</span>
              <input
                placeholder="Search for lost or found items..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onKeyDown={handleSearchKeyDown}
              />
            </div>
            <div className="icon-btn" onClick={() => setNotifOpen((o) => !o)}>
              🔔
              {!notifOpen && <span className="badge-dot">{notifications.length}</span>}
            </div>
            <div className="profile-chip" onClick={() => setModal({ type: "userProfile" })}>
              <div className="avatar-round">RV</div>
              <div>
                <div className="pname">Rohan Verma</div>
                <div className="pid">22BCS10234</div>
              </div>
            </div>
          </div>

          {notifOpen && (
            <div ref={notifRef} className="notif-panel">
              <div className="nph">Notifications</div>
              {notifications.map((n, i) => (
                <div className="notif-item" key={i}>
                  <div className="notif-ic">{n.icon}</div>
                  <div>
                    <div className="t">{n.t}</div>
                    <div className="time">{n.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ============ ADMIN DASHBOARD ============ */}
          {isAdmin && (
            <section className={`panel ${page === "admin" ? "active" : ""}`}>
              <div className="list-page-header fx">
                <div className="lph-icon-wrap" style={{ background: "linear-gradient(135deg, rgba(245,185,66,0.2), rgba(239,91,91,0.2))", borderColor: "rgba(245,185,66,0.3)" }}>
                  <span className="lph-icon">🛡️</span>
                </div>
                <div className="lph-text">
                  <h2>Admin Dashboard</h2>
                  <p className="lph-sub">Manage system settings, staff registrations, and view all items.</p>
                </div>
              </div>

              <div className="admin-actions-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, marginBottom: 32 }}>
                <div className="f-contact-card" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <div style={{ fontWeight: 600, color: "var(--text)", fontSize: 15 }}>Staff Controls</div>
                  <div style={{ fontSize: 13, color: "var(--text-dim)", lineHeight: 1.5 }}>
                    Quickly register a new found item on behalf of a student, bypassing the staff passcode gate.
                  </div>
                  <button className="btn primary sm" onClick={() => setModal({ type: "staffFound" })} style={{ marginTop: "auto" }}>
                    + Register Found Item
                  </button>
                </div>

                <div className="f-contact-card" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <div style={{ fontWeight: 600, color: "var(--text)", fontSize: 15 }}>System Stats</div>
                  <div style={{ fontSize: 13, color: "var(--text-dim)", display: "flex", flexDirection: "column", gap: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}><span>Total Lost Items:</span> <b>{lostItems.length}</b></div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}><span>Total Found Items:</span> <b>{foundItems.length}</b></div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}><span>Active Matches:</span> <b>{lostItems.filter(l => l.status === "match").length}</b></div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ============ HOME ============ */}
          <section className={`panel ${page === "home" ? "active" : ""}`}>
            <div className="hero fx">
              <div className="hero-left">
                <h1 className="hero-headline-animated">
                  Lost something?
                  <br />
                  Let's help you <span className="grad">find</span> it.
                </h1>
                <p className="sub">
                  Report, match, verify and get it back — powered by our AI matching engine organized around the six Infinity Stone categories.
                </p>
                <div className="hero-ctas">
                  <button className="btn primary" onClick={() => { setLostPhotos([]); setModal({ type: "lostForm" }); }}>
                    ⌕ I Lost Something
                  </button>
                  <button className="btn" onClick={() => setModal({ type: "foundInfo" })}>
                    📦 I Found Something
                  </button>
                </div>
              </div>

              {/* HERO ILLUSTRATION */}
              <div className="hero-art">
                <div className="hero-art-orb"></div>
                <div className="hero-float-card hfc1"><span>🎒</span> Backpack</div>
                <div className="hero-float-card hfc2"><span>📱</span> Phone</div>
                <div className="hero-float-card hfc3"><span>🪪</span> ID Card</div>
                <div className="hero-float-card hfc4"><span>🎧</span> AirPods</div>
                <div className="hero-float-card hfc5"><span>👛</span> Wallet</div>
              </div>
            </div>

            <div className="stats-row">
              {statsData.map((s, i) => (
                <div className="stat-card fx" key={i} style={{ animationDelay: `${0.05 * i}s` }}>
                  <div className="stat-ic" style={{ background: s.bg, color: s.color }}>
                    {s.ic}
                  </div>
                  <div>
                    <div className="num">
                      <AnimatedNumber target={s.val} suffix={s.suffix || ""} />
                    </div>
                    <div className="lbl">{s.lbl}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="stones-strip fx" style={{ animationDelay: ".12s" }}>
              <div className="section-head">
                <h2>Explore the Six Stones</h2>
                <span className="view-all" onClick={() => goPage("lost")}>
                  View all →
                </span>
              </div>

              <div className="stones-grid">
                {STONE_ORDER.map((k) => {
                  const s = STONES[k];
                  const gemSvgMap = {
                    space: (
                      <svg viewBox="0 0 100 100" className="home-stone-svg">
                        <defs><radialGradient id="hspaceGlow" cx="45%" cy="40%" r="55%"><stop offset="0%" stopColor="#dbeafe"/><stop offset="35%" stopColor="#3b82f6"/><stop offset="75%" stopColor="#1d4ed8"/><stop offset="100%" stopColor="#091e42"/></radialGradient></defs>
                        <path d="M50 8 L82 25 L92 62 L68 92 L28 88 L10 58 L22 24 Z" fill="url(#hspaceGlow)"/>
                        <path d="M50 8 L55 42 L82 25 Z" fill="rgba(255,255,255,0.35)"/>
                        <path d="M55 42 L92 62 L82 25 Z" fill="rgba(0,0,0,0.25)"/>
                        <path d="M55 42 L68 92 L92 62 Z" fill="rgba(0,0,0,0.35)"/>
                        <path d="M50 8 L22 24 L55 42 Z" fill="rgba(255,255,255,0.45)"/>
                        <circle cx="48" cy="42" r="14" fill="#93c5fd" opacity="0.9"/>
                      </svg>
                    ),
                    mind: (
                      <svg viewBox="0 0 100 100" className="home-stone-svg">
                        <defs><radialGradient id="hmindGlow" cx="45%" cy="38%" r="58%"><stop offset="0%" stopColor="#fffde7"/><stop offset="30%" stopColor="#facc15"/><stop offset="70%" stopColor="#ca8a04"/><stop offset="100%" stopColor="#422006"/></radialGradient></defs>
                        <path d="M48 6 L78 18 L90 52 L74 94 L32 90 L12 60 L18 28 Z" fill="url(#hmindGlow)"/>
                        <path d="M48 6 L52 45 L78 18 Z" fill="rgba(255,255,255,0.4)"/>
                        <path d="M52 45 L90 52 L78 18 Z" fill="rgba(0,0,0,0.25)"/>
                        <path d="M48 6 L18 28 L52 45 Z" fill="rgba(255,255,255,0.5)"/>
                        <circle cx="48" cy="40" r="13" fill="#fef08a" opacity="0.95"/>
                      </svg>
                    ),
                    reality: (
                      <svg viewBox="0 0 100 100" className="home-stone-svg">
                        <defs><radialGradient id="hrealityGlow" cx="45%" cy="38%" r="58%"><stop offset="0%" stopColor="#fee2e2"/><stop offset="30%" stopColor="#ef4444"/><stop offset="70%" stopColor="#b91c1c"/><stop offset="100%" stopColor="#450a0a"/></radialGradient></defs>
                        <path d="M52 5 L88 22 L94 65 L66 95 L24 86 L8 50 L26 18 Z" fill="url(#hrealityGlow)"/>
                        <path d="M52 5 L50 44 L88 22 Z" fill="rgba(255,255,255,0.45)"/>
                        <path d="M50 44 L94 65 L88 22 Z" fill="rgba(0,0,0,0.3)"/>
                        <path d="M52 5 L26 18 L50 44 Z" fill="rgba(255,255,255,0.5)"/>
                        <circle cx="48" cy="42" r="14" fill="#fca5a5" opacity="0.95"/>
                      </svg>
                    ),
                    power: (
                      <svg viewBox="0 0 100 100" className="home-stone-svg">
                        <defs><radialGradient id="hpowerGlow" cx="45%" cy="38%" r="58%"><stop offset="0%" stopColor="#f3e8ff"/><stop offset="30%" stopColor="#a855f7"/><stop offset="70%" stopColor="#7e22ce"/><stop offset="100%" stopColor="#3b0764"/></radialGradient></defs>
                        <path d="M45 8 L85 16 L95 55 L72 92 L28 92 L10 54 L20 20 Z" fill="url(#hpowerGlow)"/>
                        <path d="M45 8 L54 44 L85 16 Z" fill="rgba(255,255,255,0.4)"/>
                        <path d="M54 44 L95 55 L85 16 Z" fill="rgba(0,0,0,0.25)"/>
                        <path d="M45 8 L20 20 L54 44 Z" fill="rgba(255,255,255,0.5)"/>
                        <circle cx="50" cy="42" r="14" fill="#e9d5ff" opacity="0.95"/>
                      </svg>
                    ),
                    time: (
                      <svg viewBox="0 0 100 100" className="home-stone-svg">
                        <defs><radialGradient id="htimeGlow" cx="45%" cy="38%" r="58%"><stop offset="0%" stopColor="#ecfdf5"/><stop offset="30%" stopColor="#10b981"/><stop offset="70%" stopColor="#047857"/><stop offset="100%" stopColor="#022c22"/></radialGradient></defs>
                        <path d="M50 6 L84 20 L92 58 L70 94 L30 88 L12 55 L22 22 Z" fill="url(#htimeGlow)"/>
                        <path d="M50 6 L52 42 L84 20 Z" fill="rgba(255,255,255,0.45)"/>
                        <path d="M52 42 L92 58 L84 20 Z" fill="rgba(0,0,0,0.25)"/>
                        <path d="M50 6 L22 22 L52 42 Z" fill="rgba(255,255,255,0.5)"/>
                        <circle cx="48" cy="40" r="14" fill="#a7f3d0" opacity="0.95"/>
                      </svg>
                    ),
                    soul: (
                      <svg viewBox="0 0 100 100" className="home-stone-svg">
                        <defs><radialGradient id="hsoulGlow" cx="45%" cy="38%" r="58%"><stop offset="0%" stopColor="#fff7ed"/><stop offset="30%" stopColor="#f97316"/><stop offset="70%" stopColor="#c2410c"/><stop offset="100%" stopColor="#431407"/></radialGradient></defs>
                        <path d="M48 8 L80 18 L90 54 L72 90 L30 88 L14 56 L20 24 Z" fill="url(#hsoulGlow)"/>
                        <path d="M48 8 L50 43 L80 18 Z" fill="rgba(255,255,255,0.45)"/>
                        <path d="M50 43 L90 54 L80 18 Z" fill="rgba(0,0,0,0.25)"/>
                        <path d="M48 8 L20 24 L50 43 Z" fill="rgba(255,255,255,0.5)"/>
                        <circle cx="48" cy="40" r="14" fill="#fed7aa" opacity="0.95"/>
                      </svg>
                    ),
                  };
                  const exampleItem = s.examples[0];
                  return (
                    <div
                      key={k}
                      className={`home-gem-card ${homeStoneFilter === k ? "active" : ""}`}
                      style={{ "--stone-c": s.hex }}
                      onClick={() => setModal({ type: "stoneDetail", cat: k })}
                    >
                      <div className="gem-card-stone">
                        <div className="gem-glow-ring"></div>
                        {gemSvgMap[k]}
                      </div>
                      <div className="gem-card-name">{s.label} Stone</div>
                      <div className="gem-card-sub">{s.sub}</div>
                      <div className="gem-card-example-chip">
                        <span>e.g.</span> {exampleItem}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="fx" style={{ animationDelay: ".18s" }}>
              <div className="section-head">
                <h2>Recently Found</h2>
                <span className="view-all" onClick={() => goPage("found")}>
                  View all →
                </span>
              </div>
              <div className="carousel-wrap">
                <div className="carousel" ref={carouselRef}>
                  {carouselList.length ? (
                    carouselList.map((f) => <ItemTile key={f.id} item={f} onOpen={openDetail} />)
                  ) : (
                    <div style={{ color: "var(--text-faint)", fontSize: 13, padding: 20 }}>No items found in this category yet.</div>
                  )}
                </div>
                <div className="carousel-nav" onClick={scrollCarousel}>
                  ›
                </div>
              </div>
            </div>

            <div className="fx" style={{ animationDelay: ".24s", marginTop: 32 }}>
              <div className="section-head">
                <h2>How It Works</h2>
                <span className="view-all" onClick={() => goPage("how")}>
                  Full Details →
                </span>
              </div>
              <div className="workflow-pipeline">
                {howSteps.map((s, i) => (
                  <React.Fragment key={i}>
                    <div className="wf-step-card">
                      <div className="wf-step-top">
                        <span className="wf-badge" style={{ background: s.bg, color: s.color }}>
                          Step {s.step}
                        </span>
                        <div className="wf-ic">{s.ic}</div>
                      </div>
                      <h3>{s.t}</h3>
                      <p>{s.d}</p>
                    </div>

                    {i < howSteps.length - 1 && (
                      <div className="wf-arrow-wrap">
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14" />
                          <path d="M12 5l7 7-7 7" />
                        </svg>
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </section>

          {/* ============ LOST ITEMS ============ */}
          <section className={`panel ${page === "lost" ? "active" : ""}`}>
            <div className="list-page-header fx">
              <div className="lph-icon-wrap lost-gradient">
                <span className="lph-icon">⌕</span>
              </div>
              <div className="lph-text">
                <h2>Lost Items</h2>
                <p className="lph-sub">Browse reported lost items across campus. Filter by category to find yours faster.</p>
              </div>
              <div className="lph-count-badge">
                <span className="lph-count-num">{lostListFiltered.length}</span>
                <span className="lph-count-label">Items</span>
              </div>
            </div>
            <StoneFilterBar active={lostFilter} onChange={setLostFilter} />
            <div className="list-items-container">
              {lostListFiltered.length ? (
                lostListFiltered.map((l) => <ListItemRow key={l.id} item={l} type="lost" onOpen={openDetail} />)
              ) : (
                <div className="empty-state">
                  <div className="empty-ic">📭</div>
                  <div className="empty-text">No lost reports in this category.</div>
                  <div className="empty-sub">Try selecting a different stone category above.</div>
                </div>
              )}
            </div>
          </section>

          {/* ============ FOUND ITEMS ============ */}
          <section className={`panel ${page === "found" ? "active" : ""}`}>
            <div className="list-page-header fx">
              <div className="lph-icon-wrap found-gradient">
                <span className="lph-icon">🎁</span>
              </div>
              <div className="lph-text">
                <h2>Found Items</h2>
                <p className="lph-sub">Items handed in by honest finders. Claim yours with a quick verification.</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginLeft: "auto" }}>
                <div className="lph-count-badge found-badge">
                  <span className="lph-count-num">{foundListFiltered.length}</span>
                  <span className="lph-count-label">Items</span>
                </div>
                <button className="btn primary sm" onClick={() => setModal({ type: "staffGate" })}>
                  🛡️ Staff: Register
                </button>
              </div>
            </div>
            <StoneFilterBar active={foundFilter} onChange={setFoundFilter} />
            <div className="list-items-container">
              {foundListFiltered.length ? (
                foundListFiltered.map((f) => <ListItemRow key={f.id} item={f} type="found" onOpen={openDetail} />)
              ) : (
                <div className="empty-state">
                  <div className="empty-ic">📦</div>
                  <div className="empty-text">No found items in this category.</div>
                  <div className="empty-sub">Check back soon — new items are added daily.</div>
                </div>
              )}
            </div>
          </section>

          {/* ============ MY ITEMS ============ */}
          <section className={`panel ${page === "myitems" ? "active" : ""}`}>
            <div className="section-head">
              <h2>My Items</h2>
            </div>
            <div>
              {myItems.length ? (
                myItems.map((l) => <ListItemRow key={l.id} item={l} type="lost" onOpen={openDetail} />)
              ) : (
                <div style={{ color: "var(--text-faint)", padding: 20 }}>You haven't reported any items yet.</div>
              )}
            </div>
          </section>

          {/* ============ I-CARD ============ */}
          <section className={`panel ${page === "icard" ? "active" : ""}`}>
            <div className="section-head">
              <h2>I-Card Recovery</h2>
            </div>
            <div className="card-box" style={{ maxWidth: 480, background: "var(--surface)", border: "1px solid var(--border-soft)", borderRadius: "var(--radius)", padding: 20 }}>
              <div className="form-row">
                <label>Admission Number</label>
                <input placeholder="e.g. 22BCS10234" value={admInput} onChange={(e) => setAdmInput(e.target.value)} />
              </div>
              <button className="btn primary" onClick={lookupAdm}>
                Search College Database
              </button>
              {admResult && (
                admResult.found ? (
                  <div className="icard-lookup-result">
                    <div className="ai-thumb" style={{ width: 44, height: 44, fontSize: 18, background: "linear-gradient(135deg, var(--primary), var(--power))" }}>
                      {admResult.student.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 13 }}>{admResult.student.name}</div>
                      <div style={{ fontSize: 11.5, color: "var(--text-faint)" }}>{admResult.student.program}</div>
                    </div>
                    <button className="btn primary sm" onClick={() => toast(`Email sent to ${admResult.student.name} — I-Card found and ready for collection.`)}>
                      Notify Student
                    </button>
                  </div>
                ) : (
                  <div style={{ color: "var(--reality)", fontSize: 12.5, marginTop: 10 }}>
                    No student found for "{admResult.query}". Double-check the admission number.
                  </div>
                )
              )}
            </div>
          </section>

          {/* ============ REWARDS ============ */}
          <section className={`panel ${page === "rewards" ? "active" : ""}`}>
            <div className="section-head">
              <h2>Rewards &amp; Badges</h2>
            </div>
            <div className="ring-wrap fx" style={{ marginBottom: 22, maxWidth: 480 }}>
              <svg className="ring-svg" width="76" height="76" viewBox="0 0 76 76">
                <circle cx="38" cy="38" r="32" fill="none" stroke="var(--surface-3)" strokeWidth="8" />
                <circle
                  cx="38"
                  cy="38"
                  r="32"
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="201"
                  strokeDashoffset={201 - 201 * 0.72}
                  transform="rotate(-90 38 38)"
                />
              </svg>
              <div>
                <div className="ring-num">240</div>
                <div className="ring-lbl">Total points</div>
              </div>
            </div>
            <div className="section-head">
              <h2 style={{ fontSize: 14 }}>Your Badges</h2>
            </div>
            <div className="badges-grid">
              {badgesData.map((b, i) => (
                <div className={`badge-card ${b.earned ? "" : "locked"}`} key={i}>
                  <div className="bg" style={{ background: `color-mix(in srgb, ${STONES[b.cat].hex} 22%, var(--surface-3))` }}>
                    {b.ic}
                  </div>
                  <div className="bn">{b.name}</div>
                  <div className="bd">{b.earned ? "Earned" : "Locked"}</div>
                </div>
              ))}
            </div>
            <div className="section-head" style={{ marginTop: 26 }}>
              <h2>Top Contributors</h2>
            </div>
            <div style={{ maxWidth: 480 }}>
              <Leaderboard list={leaderboardData} />
            </div>
          </section>

          {/* ============ HOW IT WORKS FULL ============ */}
          <section className={`panel ${page === "how" ? "active" : ""}`}>
            <div className="section-head">
              <h2>How It Works</h2>
            </div>
            <div className="how-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
              {howFullSteps.map((s, i) => (
                <div className="how-card" key={i}>
                  <div className="how-ic" style={{ background: "rgba(108,99,255,0.14)", color: "var(--primary)" }}>
                    {s.ic}
                  </div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              ))}
            </div>
          </section>

          <footer className="site-footer">
            <div className="footer-gradient-divider"></div>
            <div className="footer-top-grid">
              <div className="footer-col brand-col">
                <div className="footer-mark" style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  <div className="brand-mark footer-brand-logo" style={{ width: 38, height: 38, animation: "none", flexShrink: 0 }}>
                    <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
                      <path d="M12 2L21 7V17L12 22L3 17V7L12 2Z" stroke="white" strokeWidth="1.6" strokeLinejoin="round" />
                      <path d="M3 7L12 12L21 7M12 12V22" stroke="white" strokeWidth="1.6" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 17 }}>Lost &amp; Found</div>
                    <div style={{ fontSize: 10.5, color: "var(--text-faint)", letterSpacing: 0.3 }}>Your Campus, Our Care</div>
                  </div>
                </div>
                <div className="footer-tagline-animated">
                  <span className="fta-line">Not all heroes wear capes</span>
                  <span className="fta-line fta-glow">✨ some just return what's lost.</span>
                </div>
                <p className="footer-brand-desc">
                  Your campus-wide item recovery network. Safe, confidential, and powered by smart AI matching.
                </p>
                <div className="footer-status-tag">
                  <span className="status-dot"></span> Admin Desk Online (9AM - 5PM)
                </div>
                <div className="footer-social-row">
                  <a className="footer-social-icon" title="Instagram">📸</a>
                  <a className="footer-social-icon" title="Twitter">🐦</a>
                  <a className="footer-social-icon" title="WhatsApp">💬</a>
                  <a className="footer-social-icon" title="Email">📧</a>
                </div>
              </div>

              <div className="footer-col">
                <h4>Quick Links</h4>
                <ul>
                  <li><a onClick={() => goPage("home")}><span className="footer-link-arrow">›</span> Home</a></li>
                  <li><a onClick={() => goPage("lost")}><span className="footer-link-arrow">›</span> Lost Items</a></li>
                  <li><a onClick={() => goPage("found")}><span className="footer-link-arrow">›</span> Found Items</a></li>
                  <li><a onClick={() => goPage("myitems")}><span className="footer-link-arrow">›</span> My Items</a></li>
                  <li><a onClick={() => goPage("icard")}><span className="footer-link-arrow">›</span> I-Card Recovery</a></li>
                  <li><a onClick={() => goPage("rewards")}><span className="footer-link-arrow">›</span> Rewards &amp; Badges</a></li>
                </ul>
              </div>

              <div className="footer-col">
                <h4>About Network</h4>
                <ul>
                  <li><a onClick={() => goPage("how")}><span className="footer-link-arrow">›</span> How It Works</a></li>
                  <li><a onClick={() => setModal({ type: "staffGate" })}><span className="footer-link-arrow">›</span> Staff Access</a></li>
                  <li><a href="#about" onClick={(e) => e.preventDefault()}><span className="footer-link-arrow">›</span> Our Mission</a></li>
                  <li><a href="#faq" onClick={(e) => e.preventDefault()}><span className="footer-link-arrow">›</span> FAQs</a></li>
                </ul>
              </div>

              <div className="footer-col contact-col">
                <h4>Department Support</h4>
                <div className="f-contact-card">
                  <div className="f-contact-item">
                    <span className="f-ic">📍</span>
                    <div>Lost &amp; Found Office, Admin Block Room 102</div>
                  </div>
                  <div className="f-contact-item">
                    <span className="f-ic">📞</span>
                    <div>Helpline: +1 800-CAMPUS-LF</div>
                  </div>
                  <div className="f-contact-item">
                    <span className="f-ic">✉️</span>
                    <div>support@campus-lostfound.edu</div>
                  </div>
                  <div className="f-contact-item">
                    <span className="f-ic">⏰</span>
                    <div>Mon - Sat: 9:00 AM – 5:00 PM</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="footer-bottom-bar">
              <div className="footer-legal">
                <span className="footer-copyright">© 2026 Lost &amp; Found</span>
                <span className="f-sep">•</span>
                <a href="#privacy" onClick={(e) => { e.preventDefault(); toast("Privacy Policy: Student data is strictly confidential."); }}>Privacy Policy</a>
                <span className="f-sep">•</span>
                <a href="#terms" onClick={(e) => { e.preventDefault(); toast("Terms of Service: Handover verified by Admin Desk."); }}>Terms of Service</a>
                <span className="f-sep">•</span>
                <a href="#security" onClick={(e) => { e.preventDefault(); toast("Security: Encrypted identity verification."); }}>Security</a>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span className="footer-version">v2.1.0</span>
                <button className="back-top-btn" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                  ↑ Back to Top
                </button>
              </div>
            </div>
          </footer>
        </main>

        {/* ============ RIGHT PANEL ============ */}
        <aside className="right">
          <div className="rp-block">
            <div className="rp-head">
              <h3>My Active Items</h3>
              <span className="link" onClick={() => goPage("myitems")}>
                View all →
              </span>
            </div>
            <div>
              {myItems.map((l) => {
                const meta = statusMeta[l.status];
                return (
                  <div className="active-item" style={stoneVars(l.cat)} key={l.id} onClick={() => openDetail("lost", l.id)}>
                    <div className="ai-thumb">{itemVisual(l)}</div>
                    <div style={{ flex: 1 }}>
                      <div className="ai-name">{l.name}</div>
                      <div className="ai-meta">{STONES[l.cat].glyph} {l.loc}</div>
                      <div className="ai-status" style={{ color: "var(--stone-c)" }}>{meta.label}</div>
                    </div>
                    {l.match ? (
                      <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-faint)" }}>{l.match}% match</div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rp-block">
            <div className="rp-head">
              <h3>Your Stats</h3>
            </div>
            <div className="ring-wrap">
              <svg className="ring-svg" width="66" height="66" viewBox="0 0 66 66">
                <circle cx="33" cy="33" r="27" fill="none" stroke="var(--surface-3)" strokeWidth="7" />
                <circle
                  cx="33"
                  cy="33"
                  r="27"
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray="170"
                  strokeDashoffset={170 - 170 * 0.5}
                  transform="rotate(-90 33 33)"
                />
              </svg>
              <div className="ring-stats">
                <div className="ring-stat-row">
                  <span className="l">📋 Items Reported</span>
                  <span className="v">6</span>
                </div>
                <div className="ring-stat-row">
                  <span className="l">✅ Items Returned</span>
                  <span className="v">3</span>
                </div>
                <div className="ring-stat-row">
                  <span className="l">⭐ Total Points</span>
                  <span className="v" style={{ color: "var(--gold)" }}>240</span>
                </div>
              </div>
            </div>
            <button className="rewards-btn" onClick={() => goPage("rewards")}>
              <span>🏆 View Rewards &amp; Badges</span>
              <span>→</span>
            </button>
          </div>

          <div className="rp-block">
            <div className="rp-head">
              <h3>Top Contributors</h3>
              <span className="link" onClick={() => goPage("rewards")}>
                View all →
              </span>
            </div>
            <Leaderboard list={leaderboardData.slice(0, 4)} />
          </div>

          <div className="rp-block">
            <div className="rp-head">
              <h3>Need Help?</h3>
            </div>
            <div className="help-card">
              <div className="help-ic">🎧</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, color: "var(--text-dim)", lineHeight: 1.5, marginBottom: 10 }}>
                  Contact the Lost &amp; Found Department for any assistance.
                </div>
                <button className="btn sm">Contact Us</button>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* ============ MODAL ROOT ============ */}
      {modal && (
        <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
          <ModalContent
            modal={modal}
            closeModal={closeModal}
            toast={toast}
            lostPhotos={lostPhotos}
            setLostPhotos={setLostPhotos}
            foundPhotos={foundPhotos}
            setFoundPhotos={setFoundPhotos}
            submitLostForm={submitLostForm}
            submitStaffFound={submitStaffFound}
            setModal={setModal}
            openClaimFlow={openClaimFlow}
            submitClaim={submitClaim}
            lostItems={lostItems}
            foundItems={foundItems}
            openDetail={openDetail}
            goPage={goPage}
          />
        </div>
      )}

      {/* ============ TOASTS ============ */}
      <div className="toast-wrap">
        {toasts.map((t) => (
          <div className="toast" key={t.id}>
            {t.msg}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------- LEADERBOARD ---------------------------------- */
function Leaderboard({ list }) {
  return (
    <div>
      {list.map((p, i) => (
        <div className={`lb-row ${p.me ? "me" : ""}`} key={p.name}>
          <div className="lb-rank">{i + 1}</div>
          <div className="lb-avatar">{p.name.split(" ").map((n) => n[0]).join("")}</div>
          <div className="lb-name">{p.name}{p.me ? " (you)" : ""}</div>
          <div className="lb-pts">{p.pts} pts</div>
        </div>
      ))}
    </div>
  );
}

/* ---------------------------------- MODAL SWITCH ---------------------------------- */
function ModalContent(props) {
  const { modal, closeModal, toast, lostPhotos, setLostPhotos, foundPhotos, setFoundPhotos, submitLostForm, submitStaffFound, setModal, openClaimFlow, submitClaim, lostItems, foundItems, openDetail, goPage } = props;

  switch (modal.type) {
    case "lostForm":
      return <LostFormModal closeModal={closeModal} photos={lostPhotos} setPhotos={setLostPhotos} onSubmit={submitLostForm} />;
    case "foundInfo":
      return <FoundInfoModal closeModal={closeModal} toast={toast} setModal={setModal} />;
    case "staffGate":
      return <StaffGateModal closeModal={closeModal} toast={toast} setModal={setModal} />;
    case "staffFound":
      return <StaffFoundModal closeModal={closeModal} photos={foundPhotos} setPhotos={setFoundPhotos} onSubmit={submitStaffFound} />;
    case "ticketReveal":
      return <TicketRevealModal item={modal.item} closeModal={closeModal} toast={toast} />;
    case "detail":
      return <DetailModal item={modal.item} type={modal.detailType} closeModal={closeModal} openClaimFlow={openClaimFlow} toast={toast} />;
    case "claim":
      return <ClaimModal id={modal.id} closeModal={closeModal} submitClaim={submitClaim} />;
    case "userProfile":
      return <UserProfileModal closeModal={closeModal} lostItems={lostItems} goPage={goPage} />;
    case "stoneDetail":
      return <StoneDetailModal cat={modal.cat} closeModal={closeModal} lostItems={lostItems} foundItems={foundItems} openDetail={openDetail} />;
    default:
      return null;
  }
}

function ModalShell({ title, children, closeModal, maxWidth }) {
  return (
    <div className="modal-box" style={maxWidth ? { maxWidth } : undefined}>
      <div className="modal-head">
        <h3>{title}</h3>
        <button className="modal-close" onClick={closeModal}>✕</button>
      </div>
      <div className="modal-body">{children}</div>
    </div>
  );
}

/* ---- Report a Lost Item ---- */
function LostFormModal({ closeModal, photos, setPhotos, onSubmit }) {
  const [name, setName] = useState("");
  const [cat, setCat] = useState(STONE_ORDER[0]);
  const [color, setColor] = useState("");
  const [loc, setLoc] = useState("");
  const [date, setDate] = useState("");
  const [desc, setDesc] = useState("");
  const [priv, setPriv] = useState("");

  return (
    <ModalShell title="Report a Lost Item" closeModal={closeModal}>
      <PhotoUpload photos={photos} setPhotos={setPhotos} />
      <div className="form-row">
        <label>Item Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Blue Water Bottle" />
      </div>
      <div className="form-grid">
        <div className="form-row">
          <label>Category</label>
          <select value={cat} onChange={(e) => setCat(e.target.value)}>
            {STONE_ORDER.map((k) => (
              <option key={k} value={k}>{STONES[k].glyph} {STONES[k].label} — {STONES[k].sub}</option>
            ))}
          </select>
        </div>
        <div className="form-row">
          <label>Color</label>
          <input value={color} onChange={(e) => setColor(e.target.value)} placeholder="e.g. Black" />
        </div>
      </div>
      <div className="form-grid">
        <div className="form-row">
          <label>Last Seen Location</label>
          <input value={loc} onChange={(e) => setLoc(e.target.value)} placeholder="e.g. Library, 2nd Floor" />
        </div>
        <div className="form-row">
          <label>Date</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
      </div>
      <div className="form-row">
        <label>Description</label>
        <textarea value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Brand, model, general appearance..." />
      </div>
      <div className="private-note">🔒 The field below is private — only visible to you and Lost &amp; Found staff, and used later to verify ownership.</div>
      {/* <div className="form-row">
        <label>Unique Private Details</label>
        <textarea value={priv} onChange={(e) => setPriv(e.target.value)} placeholder="A scratch, sticker, serial number, what was inside it..." />
      </div> */}
      <button className="btn primary" style={{ width: "100%", justifyContent: "center" }} onClick={() => onSubmit({ name, cat, color, loc, date, desc, priv })}>
        Submit Report
      </button>
    </ModalShell>
  );
}

/* ---- Found Something? info modal ---- */
function FoundInfoModal({ closeModal, toast }) {
  const steps = [
    {
      n: 1,
      icon: "🏛️",
      title: "Surrender the Item",
      desc: "Bring the found item to the Central Lost & Found Office — Admin Block, Room 102. Do not attempt to contact the owner directly.",
    },
    {
      n: 2,
      icon: "📋",
      title: "Official Registration",
      desc: "Campus staff will photograph, catalogue, and securely upload the item to the central database with a unique reference ID.",
    },
    {
      n: 3,
      icon: "🤖",
      title: "AI Matching & Notification",
      desc: "Our matching engine cross-references lost reports and automatically notifies the potential owner for identity verification.",
    },
    {
      n: 4,
      icon: "✅",
      title: "Verified Handover",
      desc: "Once ownership is confirmed, the item is safely returned and your contribution is acknowledged with campus reward points.",
    },
  ];
  return (
    <ModalShell title="Reporting a Found Item" closeModal={closeModal}>
      <p style={{ fontSize: 13.5, color: "var(--text-dim)", lineHeight: 1.65, marginBottom: 22 }}>
        Thank you for your integrity. All found items must be processed through campus administration to ensure a secure, verified handover. Please follow the steps below:
      </p>
      <div className="fi-flow">
        {steps.map((s) => (
          <div className="fi-row" key={s.n}>
            <div className="fi-num">{s.n}</div>
            <div className="fi-body">
              <div className="fi-title">{s.title}</div>
              <div className="fi-desc">{s.desc}</div>
            </div>
            <div className="fi-icon">{s.icon}</div>
          </div>
        ))}
      </div>
      <button
        className="btn primary"
        style={{ width: "100%", justifyContent: "center", padding: "13px 20px", fontSize: 14, fontWeight: 700, marginTop: 24 }}
        onClick={() => { closeModal(); toast("Thank you! Please drop the item at Admin Block, Room 102."); }}
      >
        Got it
      </button>
    </ModalShell>
  );
}

/* ---- User Profile Modal ---- */
function UserProfileModal({ closeModal, lostItems, goPage }) {
  const rohanItems = lostItems.filter((item) => item.student === "Rohan Verma");

  return (
    <ModalShell title="Student Profile" closeModal={closeModal} maxWidth={440}>
      <div className="prof-modal-wrap">
        <div className="prof-card-hero">
          <div className="prof-avatar">RV</div>
          <div className="prof-meta">
            <h4>Rohan Verma</h4>
            <span className="prof-id">ID: 22BCS10234</span>
            <span className="prof-program">B.Tech CSE, 2nd Year</span>
          </div>
        </div>

        <div className="prof-stats-grid">
          <div className="prof-stat">
            <span className="val">240</span>
            <span className="lbl">Points</span>
          </div>
          <div className="prof-stat">
            <span className="val">{rohanItems.length}</span>
            <span className="lbl">Reported</span>
          </div>
          <div className="prof-stat">
            <span className="val">Active</span>
            <span className="lbl">Status</span>
          </div>
        </div>

        <div className="prof-section-title">My Reported Items</div>
        <div className="prof-items-list">
          {rohanItems.length === 0 ? (
            <div className="prof-no-items">No items reported yet.</div>
          ) : (
            rohanItems.map((item) => (
              <div key={item.id} className="prof-item-row">
                <span className="prof-item-icon">{item.icon || "📦"}</span>
                <div className="prof-item-info">
                  <div className="name">{item.name}</div>
                  <div className="sub">{item.id} • {item.loc}</div>
                </div>
                <span className={`prof-status-badge ${item.status}`}>
                  {item.status.toUpperCase()}
                </span>
              </div>
            ))
          )}
        </div>

        <button
          className="btn primary"
          style={{ width: "100%", justifyContent: "center", marginTop: 22, padding: "12px 18px", fontSize: 13.5 }}
          onClick={() => {
            closeModal();
            goPage("myitems");
          }}
        >
          Manage My Items
        </button>
      </div>
    </ModalShell>
  );
}

/* ---- Stone Detail Modal ---- */
function StoneDetailModal({ cat, closeModal, lostItems, foundItems, openDetail }) {
  const s = STONES[cat];
  const relatedLost = lostItems.filter((item) => item.cat === cat);
  const relatedFound = foundItems.filter((item) => item.cat === cat);

  return (
    <ModalShell title={`${s.label} Stone Details`} closeModal={closeModal} maxWidth={520}>
      <div className="stone-modal-wrap">
        <div className="stone-modal-hero" style={{ "--stone-c": s.hex }}>
          <div className="stone-modal-orb">
            <span className="orb-inner-g">{s.glyph}</span>
          </div>
          <div className="stone-modal-title">
            <h3>{s.label} Category</h3>
            <span className="stone-category-badge">{s.sub}</span>
          </div>
        </div>

        <div className="stone-info-box">
          <div className="info-field">
            <span className="field-lbl">✨ What it covers:</span>
            <p className="field-val">{s.covers}</p>
          </div>
          <div className="info-field" style={{ marginTop: 12 }}>
            <span className="field-lbl">🏷️ Examples:</span>
            <div className="stone-examples-tags">
              {s.examples.map((ex, idx) => (
                <span key={idx} className="stone-ex-tag">{ex}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="stone-items-section">
          <h4>Related Reported Items ({relatedLost.length + relatedFound.length})</h4>
          
          <div className="stone-items-split">
            <div className="split-col">
              <h5>Lost Items ({relatedLost.length})</h5>
              <div className="split-list">
                {relatedLost.length === 0 ? (
                  <span className="split-no-data">None reported lost</span>
                ) : (
                  relatedLost.map((item) => (
                    <div key={item.id} className="split-item-row" onClick={() => { closeModal(); openDetail("lost", item.id); }}>
                      <span className="name">{item.name}</span>
                      <span className="meta">{item.loc} • {item.date}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="split-col">
              <h5>Found Items ({relatedFound.length})</h5>
              <div className="split-list">
                {relatedFound.length === 0 ? (
                  <span className="split-no-data">None turned in yet</span>
                ) : (
                  relatedFound.map((item) => (
                    <div key={item.id} className="split-item-row" onClick={() => { closeModal(); openDetail("found", item.id); }}>
                      <span className="name">{item.name}</span>
                      <span className="meta">{item.loc} • {item.date}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        <button
          className="btn primary"
          style={{ width: "100%", justifyContent: "center", marginTop: 24, padding: "12px 18px", fontSize: 13.5 }}
          onClick={closeModal}
        >
          Close View
        </button>
      </div>
    </ModalShell>
  );
}

/* ---- Staff access gate ---- */
function StaffGateModal({ closeModal, toast, setModal }) {
  const [code, setCode] = useState("");

  const verify = () => {
    if (code.trim().toUpperCase() === "LNF-STAFF") {
      setModal({ type: "staffFound" });
    } else {
      toast("Incorrect staff code. Please try again.");
    }
  };

  return (
    <ModalShell title="Staff Access" closeModal={closeModal} maxWidth={380}>
      <div className="staff-gate">
        <div className="pu-ic" style={{ background: "linear-gradient(135deg, var(--power), var(--reality))" }}>🛡️</div>
        <div style={{ fontSize: 13, color: "var(--text-dim)", lineHeight: 1.6, marginBottom: 18 }}>
          Enter the Lost &amp; Found Department staff code to register a found item with a photo.
        </div>
      </div>
      <div className="form-row">
        <label>Staff Code</label>
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="e.g. LNF-STAFF"
          onKeyDown={(e) => { if (e.key === "Enter") verify(); }}
        />
      </div>
      <button className="btn primary" style={{ width: "100%", justifyContent: "center" }} onClick={verify}>
        Continue
      </button>
      <div style={{ fontSize: 10.5, color: "var(--text-faint)", textAlign: "center", marginTop: 10 }}>
        Demo code: <b>LNF-STAFF</b>
      </div>
    </ModalShell>
  );
}

/* ---- Staff: register a found item ---- */
function StaffFoundModal({ closeModal, photos, setPhotos, onSubmit }) {
  const [name, setName] = useState("");
  const [cat, setCat] = useState(STONE_ORDER[0]);
  const [color, setColor] = useState("");
  const [loc, setLoc] = useState("");
  const [date, setDate] = useState("");
  const [desc, setDesc] = useState("");
  const [finder, setFinder] = useState("");

  return (
    <ModalShell title="Register a Found Item" closeModal={closeModal}>
      <div className="staff-banner">🛡️ Lost &amp; Found Department — Staff Entry</div>
      <PhotoUpload photos={photos} setPhotos={setPhotos} />
      <div className="form-row">
        <label>Item Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Blue Water Bottle" />
      </div>
      <div className="form-grid">
        <div className="form-row">
          <label>Category</label>
          <select value={cat} onChange={(e) => setCat(e.target.value)}>
            {STONE_ORDER.map((k) => (
              <option key={k} value={k}>{STONES[k].glyph} {STONES[k].label} — {STONES[k].sub}</option>
            ))}
          </select>
        </div>
        <div className="form-row">
          <label>Color</label>
          <input value={color} onChange={(e) => setColor(e.target.value)} placeholder="e.g. Black" />
        </div>
      </div>
      <div className="form-grid">
        <div className="form-row">
          <label>Found Location</label>
          <input value={loc} onChange={(e) => setLoc(e.target.value)} placeholder="e.g. Library, 2nd Floor" />
        </div>
        <div className="form-row">
          <label>Date Found</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
      </div>
      <div className="form-row">
        <label>Description</label>
        <textarea value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Brand, model, general appearance..." />
      </div>
      <div className="form-row">
        <label>Finder's Name <span style={{ fontWeight: 400, color: "var(--text-faint)" }}>(kept confidential)</span></label>
        <input value={finder} onChange={(e) => setFinder(e.target.value)} placeholder="e.g. Sahil Kapoor" />
      </div>
      <button className="btn primary" style={{ width: "100%", justifyContent: "center" }} onClick={() => onSubmit({ name, cat, color, loc, date, desc, finder })}>
        Register Item
      </button>
    </ModalShell>
  );
}

/* ---- Ticket reveal (after submitting a lost report) ---- */
function TicketRevealModal({ item, closeModal, toast }) {
  const s = STONES[item.cat];
  return (
    <ModalShell title="Report Submitted" closeModal={closeModal} maxWidth={420}>
      <div className="ticket-reveal">
        <div style={{ fontSize: 12.5, color: "var(--text-dim)" }}>Your item now has a unique identity in the system.</div>
        <div className="ticket-card" style={stoneVars(item.cat)}>
          <div className="ticket-glyph">{itemVisual(item)}</div>
          <div style={{ fontWeight: 700, fontSize: 15, position: "relative", zIndex: 1, marginBottom: 4 }}>{item.name}</div>
          <div className="ticket-id-big">{item.id}</div>
          <div style={{ fontSize: 11, color: "var(--text-faint)", marginTop: 4, position: "relative", zIndex: 1 }}>
            {s.glyph} {s.label} · {s.sub}
          </div>
          <Fingerprint id={item.id} />
        </div>
        <div style={{ fontSize: 12, color: "var(--text-faint)", marginBottom: 16 }}>
          Status: <b style={{ color: "var(--text)" }}>Searching for Match</b> — we'll notify you the moment the AI finds a lead.
        </div>
        <button
          className="btn primary"
          style={{ width: "100%", justifyContent: "center" }}
          onClick={() => { closeModal(); toast(`Tracking ID ${item.id} saved to My Items.`); }}
        >
          Done
        </button>
      </div>
    </ModalShell>
  );
}

/* ---- Item detail modal ---- */
function DetailModal({ item, type, closeModal, openClaimFlow, toast }) {
  const s = STONES[item.cat];
  const status = item.status || "unmatched";
  const step = statusToStep[status] ?? (status === "unmatched" ? 0 : status === "matched" ? 1 : 0);

  return (
    <ModalShell title="Item Details" closeModal={closeModal}>
      <div className="detail-top" style={stoneVars(item.cat)}>
        <div className="detail-ring">{itemVisual(item)}</div>
        <div className="detail-info">
          <div className="dname">{item.name}</div>
          <div className="dmeta">
            <span className="tid">{item.id}</span>
            <span>{s.glyph} {s.label}</span>
            <Pill status={status} />
          </div>
        </div>
      </div>
      <div
        style={{
          fontSize: 12.5,
          color: "var(--text-dim)",
          marginBottom: 10,
          lineHeight: 1.8,
        }}
      >
        <div>📍 {item.loc}</div>

        {/* TIME STONE */}
        <div>
          🕐{" "}
          {type === "lost"
            ? `Lost: ${item.date}`
            : `Found: ${item.date}`}
        </div>

        {/* SOUL STONE */}
        {item.owner && (
          <div>
            ♡ Owner: <strong>{item.owner}</strong>
          </div>
        )}
      </div>
      {item.desc ? <div style={{ fontSize: 12.5, color: "var(--text-dim)", marginBottom: 10 }}>{item.desc}</div> : null}
      <div className="tl2">
        {timelineSteps.map((t, i) => (
          <div key={t} className={`tl2-step ${i < step ? "done" : i === step ? "current" : ""}`} style={stoneVars(item.cat)}>
            <div className="tl2-line" />
            <div className="tl2-dot" />
            <div className="tl2-label">{t}</div>
          </div>
        ))}
      </div>
      <div style={stoneVars(item.cat)}>
        <Fingerprint id={item.id} />
      </div>

      {type === "found" && item.status === "unmatched" && (
        <button className="btn primary" style={{ width: "100%", justifyContent: "center", marginTop: 6 }} onClick={() => openClaimFlow(item.id, false)}>
          This looks like my item — Claim it
        </button>
      )}
      {type === "lost" && item.status === "match" && (
        <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
          <button className="btn primary" style={{ flex: 1, justifyContent: "center" }} onClick={() => openClaimFlow(item.id, true)}>
            Claim This Item
          </button>
          <button className="btn" style={{ flex: 1, justifyContent: "center" }} onClick={() => { closeModal(); toast("Marked as not your item."); }}>
            Not My Item
          </button>
        </div>
      )}
    </ModalShell>
  );
}

/* ---- Claim / prove ownership modal ---- */
function ClaimModal({ id, closeModal, submitClaim }) {
  return (
    <ModalShell title="Prove Ownership" closeModal={closeModal}>
      <p style={{ fontSize: 12.5, color: "var(--text-dim)", marginBottom: 14 }}>
        Answer using details only the real owner would know. The department will review this before approving your claim.
      </p>
      <div className="form-row">
        <label>What unique marking or contents does it have?</label>
        <textarea placeholder="e.g. a scratch, sticker, what was inside..." />
      </div>
      <div className="form-row">
        <label>Upload supporting proof (optional)</label>
        <input type="file" />
      </div>
      <button className="btn primary" style={{ width: "100%", justifyContent: "center" }} onClick={() => submitClaim(id)}>
        Submit for Verification
      </button>
    </ModalShell>
  );
}

/* ---------------------------------- CSS ---------------------------------- */
const LF_APP_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap');

.lf-app{
  --bg:#07090F; --surface:rgba(14,17,30,0.85); --surface-2:rgba(20,24,40,0.8); --surface-3:rgba(28,32,52,0.7);
  --border:rgba(0,212,255,0.12); --border-soft:rgba(0,212,255,0.07);
  --text:#F2F3F8; --text-dim:#9BA0B4; --text-faint:#5C6178;
  --primary:#00d4ff; --primary-2:#38e8ff; --primary-glow:rgba(0,212,255,0.35);
  --gold:#F5B942;
  --space:#4A90E2; --mind:#F2C94C; --reality:#EF5B5B; --power:#A15DE0; --time:#2ECC91; --soul:#F2954A;
  --radius:14px; --radius-sm:9px;
  --glass-bg:rgba(14,17,30,0.6);
  --glass-border:rgba(0,212,255,0.18);
  --glass-blur:backdrop-filter:blur(20px);
}
.lf-app.light{
  --bg:#EFF1F8; --surface:rgba(255,255,255,0.75); --surface-2:rgba(240,242,252,0.8); --surface-3:rgba(230,233,248,0.7);
  --border:rgba(0,180,220,0.2); --border-soft:rgba(0,180,220,0.1);
  --text:#1B1D2A; --text-dim:#6A6F84; --text-faint:#9297AC;
  --glass-bg:rgba(255,255,255,0.55);
  --glass-border:rgba(0,180,220,0.25);
}
.lf-app *{box-sizing:border-box; margin:0; padding:0;}
.lf-app{scroll-behavior:smooth;}
.lf-app{
  background:var(--bg); color:var(--text); font-family:'Inter',sans-serif;
  -webkit-font-smoothing:antialiased; overflow-x:hidden; transition:background 0.3s, color 0.3s;
  background-image: radial-gradient(ellipse 800px 600px at 0% 0%, rgba(0,212,255,0.06) 0%, transparent 60%),
                    radial-gradient(ellipse 600px 500px at 100% 100%, rgba(0,180,220,0.04) 0%, transparent 60%);
  background-attachment: fixed;
}
.lf-app a{color:inherit; text-decoration:none;}
.lf-app button{font-family:inherit;}
.lf-app ::selection{background:var(--primary-glow);}
.lf-app ::-webkit-scrollbar{width:8px; height:8px;}
.lf-app ::-webkit-scrollbar-thumb{background:rgba(0,212,255,0.2); border-radius:8px;}
.lf-app ::-webkit-scrollbar-track{background:transparent;}

/* ============ LAYOUT ============ */
.app{display:grid; grid-template-columns:232px 1fr 336px; min-height:100vh;}
.sidebar{
  background: rgba(10,12,22,0.7);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border-right: 1px solid rgba(0,212,255,0.12);
  box-shadow: 4px 0 30px rgba(0,0,0,0.4), inset -1px 0 0 rgba(0,212,255,0.06);
  display:flex; flex-direction:column; position:sticky; top:0; height:100vh; z-index:40;
}
.brand{display:flex; align-items:center; gap:10px; padding:22px 20px 18px;}
.brand-mark{
  width:36px; height:36px; border-radius:10px;
  background:linear-gradient(150deg, #00d4ff, #38e8ff);
  display:flex; align-items:center; justify-content:center; flex-shrink:0;
  box-shadow:0 0 22px rgba(0,212,255,0.5);
  animation:pulseGlow 3.2s ease-in-out infinite;
}
@keyframes pulseGlow{0%,100%{box-shadow:0 0 14px var(--primary-glow);} 50%{box-shadow:0 0 26px var(--primary-glow);}}
@keyframes pulseGlow{0%,100%{box-shadow:0 0 14px rgba(0,212,255,0.4);} 50%{box-shadow:0 0 28px rgba(0,212,255,0.7);}}
.brand-mark svg{width:19px; height:19px;}
.brand-text .t1{font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:15px;}
.brand-text .t2{font-size:10.5px; color:var(--text-faint); letter-spacing:0.3px;}

.snav{padding:8px 14px; flex:1;}
.snav-item{
  display:flex; align-items:center; gap:11px; width:100%; text-align:left;
  background:none; border:none; cursor:pointer; color:var(--text-dim);
  font-size:13.6px; font-weight:500; padding:10px 12px; border-radius:10px; margin-bottom:3px;
  transition:background 0.15s, color 0.15s, transform 0.15s;
}
.snav-item .ic{width:18px; text-align:center; font-size:15px;}
.snav-item:hover{background:rgba(0,212,255,0.07); color:var(--text); transform:translateX(2px); border-left: 2px solid rgba(0,212,255,0.3);}
.snav-item.active{
  background: linear-gradient(90deg, rgba(0,212,255,0.18), rgba(56,232,255,0.08));
  color: #00d4ff;
  border-left: 2px solid #00d4ff;
  box-shadow: 0 4px 16px rgba(0,212,255,0.15);
  font-weight: 700;
}

.icard-promo{
  margin:10px 14px; padding:16px; border-radius:var(--radius);
  background: rgba(0,212,255,0.05);
  border: 1px solid rgba(0,212,255,0.15);
  backdrop-filter: blur(12px);
}
.icard-promo .h{font-weight:700; font-size:13.5px; margin-bottom:6px;}
.icard-promo .p{font-size:11.5px; color:var(--text-faint); line-height:1.5; margin-bottom:12px;}
.icard-art{
  height:56px; border-radius:9px; margin-bottom:12px;
  background:linear-gradient(135deg, #00d4ff, #38e8ff);
  display:flex; align-items:center; justify-content:center; font-size:22px;
  position:relative; overflow:hidden;
}
.icard-art::after{
  content:''; position:absolute; inset:0;
  background:linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.25) 50%, transparent 70%);
  animation:shine 3s linear infinite;
}
@keyframes shine{0%{transform:translateX(-100%);} 100%{transform:translateX(100%);}}
.icard-promo .btn-full{width:100%; justify-content:center;}

.snav-logout {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 14px 20px;
  margin: auto 16px 20px 16px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 13.5px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  border-radius: 30px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(12px);
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

.snav-logout::before {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 0;
  height: 0;
  background: radial-gradient(circle, rgba(0, 212, 255, 0.9) 0%, rgba(0, 212, 255, 0) 70%);
  border-radius: 50%;
  transition: all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
  z-index: 0;
  opacity: 0;
}

.snav-logout:hover::before {
  width: 250px;
  height: 250px;
  opacity: 1;
}

.snav-logout:hover {
  border-color: rgba(0, 212, 255, 0.6);
  box-shadow: 0 0 35px rgba(0, 212, 255, 0.4), inset 0 0 20px rgba(0, 212, 255, 0.2);
  transform: translateY(-2px) scale(1.02);
  color: #fff;
  text-shadow: 0 0 10px rgba(255, 255, 255, 0.6);
}

.snav-logout span, .snav-logout .ic {
  position: relative;
  z-index: 1;
  transition: transform 0.3s ease;
}

.snav-logout:hover .ic {
  transform: translateX(-4px);
}

/* ============ DARK MODE PILL TOGGLE ============ */
.dark-toggle-wrap {
  padding: 12px 16px 20px;
  border-top: 1px solid var(--border-soft);
  cursor: pointer;
}

.mode-pill {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 6px;
  border-radius: 50px;
  position: relative;
  transition: all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
  overflow: hidden;
  user-select: none;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(0, 212, 255, 0.2);
  box-shadow:
    0 0 20px rgba(0, 212, 255, 0.15),
    inset 0 1px 0 rgba(255,255,255,0.06);
  backdrop-filter: blur(12px);
}

.mode-pill.dark { }
.mode-pill.light { }

.mode-pill-orb {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  position: relative;
  transition: all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
  background: radial-gradient(circle at 40% 35%, rgba(100, 230, 255, 0.9), rgba(0, 180, 220, 0.9));
  color: white;
  box-shadow:
    0 0 20px rgba(0, 212, 255, 0.8),
    0 0 40px rgba(0, 212, 255, 0.4),
    inset 0 1px 1px rgba(255,255,255,0.3);
  animation: orbGlow 2.5s ease-in-out infinite;
}

@keyframes orbGlow {
  0%, 100% { box-shadow: 0 0 20px rgba(0,212,255,0.8), 0 0 40px rgba(0,212,255,0.4), inset 0 1px 1px rgba(255,255,255,0.3); }
  50% { box-shadow: 0 0 30px rgba(0,212,255,1), 0 0 60px rgba(0,212,255,0.6), inset 0 1px 1px rgba(255,255,255,0.3); }
}

.mode-pill-label {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  transition: color 0.4s ease;
  padding-right: 6px;
  color: rgba(0, 212, 255, 0.9);
}

.mode-pill.dark .mode-pill-label { color: rgba(0, 212, 255, 0.9); }
.mode-pill.light .mode-pill-label { color: rgba(0, 212, 255, 0.9); }

.dark-toggle-wrap:hover .mode-pill {
  border-color: rgba(0, 212, 255, 0.5);
  box-shadow: 0 0 30px rgba(0, 212, 255, 0.35), inset 0 1px 0 rgba(255,255,255,0.1);
}

/* ============ MAIN ============ */
.main{min-width:0; padding:20px 26px 60px; overflow-x:hidden;}
.topbar{display:flex; align-items:center; gap:16px; margin-bottom:26px;}
.search-box{
  flex:1; display:flex; align-items:center; gap:10px;
  background: rgba(14,17,30,0.6);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(0,212,255,0.15);
  border-radius:14px; padding:11px 16px; color:var(--text-faint);
  transition:border-color 0.2s, box-shadow 0.2s;
}
.search-box:focus-within{
  border-color: rgba(0,212,255,0.5);
  box-shadow: 0 0 20px rgba(0,212,255,0.15);
}
.search-box input{flex:1; background:none; border:none; outline:none; color:var(--text); font-size:13.5px; font-family:inherit;}
.icon-btn{
  width:42px; height:42px; border-radius:12px;
  background: rgba(14,17,30,0.6);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(0,212,255,0.15);
  display:flex; align-items:center; justify-content:center; cursor:pointer; position:relative; flex-shrink:0;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.icon-btn:hover{ border-color: rgba(0,212,255,0.4); box-shadow: 0 0 14px rgba(0,212,255,0.2); }
.badge-dot{
  position:absolute; top:-4px; right:-4px; background:var(--primary); color:#fff; font-size:10px; font-weight:700;
  min-width:17px; height:17px; border-radius:20px; display:flex; align-items:center; justify-content:center;
  border:2px solid var(--bg);
}
.profile-chip{
  display:flex; align-items:center; gap:9px; background:var(--surface); border:1px solid var(--border);
  border-radius:12px; padding:6px 12px 6px 6px; cursor:pointer; flex-shrink:0;
}
.avatar-round{
  width:32px; height:32px; border-radius:50%; background:linear-gradient(135deg, var(--primary), var(--soul));
  display:flex; align-items:center; justify-content:center; font-size:12.5px; font-weight:700; color:#fff;
}
.profile-chip .pname{font-size:12.5px; font-weight:600;}
.profile-chip .pid{font-size:10.5px; color:var(--text-faint);}

.panel{display:none;}
.panel.active{display:block;}

/* ---- fade up entrance ---- */
.fx{opacity:0; transform:translateY(16px); animation:fadeUp 0.55s ease forwards;}
@keyframes fadeUp{to{opacity:1; transform:translateY(0);}}

/* ============ HERO SECTION ============ */
.hero {
  padding: 52px 40px;
  background:
    radial-gradient(ellipse 650px 450px at 15% 0%, rgba(108, 99, 255, 0.16), transparent 70%),
    radial-gradient(ellipse 550px 550px at 85% 100%, rgba(0, 212, 255, 0.12), transparent 70%),
    var(--surface-2);
  border-radius: 28px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(20px);
  margin-bottom: 32px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,0.15);
  display: flex;
  align-items: center;
  gap: 32px;
}

.hero-left {
  flex: 1.1;
  position: relative;
  z-index: 2;
}

.hero h1.hero-headline-animated {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 46px;
  line-height: 1.15;
  font-weight: 800;
  margin-bottom: 18px;
  letter-spacing: -0.6px;
  animation: headlinePulse 10s ease-in-out infinite;
}
@keyframes headlinePulse {
  0%, 65% { opacity: 1; transform: scale(1); }
  72% { opacity: 0.85; transform: scale(0.98); filter: brightness(1.3); }
  80% { opacity: 1; transform: scale(1.02); filter: brightness(1.6); }
  100% { opacity: 1; transform: scale(1); filter: brightness(1); }
}

.hero h1 .grad {
  background: linear-gradient(90deg, #6c63ff, #00d4ff, #2ecc91);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  background-size: 200% auto;
  animation: shimmerGradient 4s linear infinite;
}
@keyframes shimmerGradient { 0% { background-position: 0% center; } 100% { background-position: 200% center; } }

.hero .sub {
  font-size: 15.5px;
  color: var(--text-dim);
  line-height: 1.65;
  max-width: 500px;
  margin-bottom: 32px;
}

.hero-ctas { display: flex; gap: 16px; flex-wrap: wrap; }


/* HERO FLOATING CARDS ARTWORK */
.hero-art {
  flex: 0.9;
  position: relative;
  height: 280px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
}

.hero-art-orb {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(108,99,255,0.3) 0%, rgba(0,212,255,0.15) 50%, transparent 70%);
  filter: blur(20px);
  animation: orbPulse 4s ease-in-out infinite alternate;
}
@keyframes orbPulse {
  0%  { transform: scale(0.85); opacity: 0.5; }
  100%{ transform: scale(1.2);  opacity: 1; }
}

.hero-float-card {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 15px;
  border-radius: 14px;
  background: rgba(22, 26, 46, 0.6);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(255,255,255,0.12);
  font-size: 13px;
  font-weight: 600;
  color: rgba(255,255,255,0.9);
  box-shadow: 0 10px 30px rgba(0,0,0,0.35);
  animation: floatCard 5s ease-in-out infinite;
  cursor: default;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
  white-space: nowrap;
}
.hero-float-card span { font-size: 18px; }
.hero-float-card:hover {
  border-color: rgba(0,212,255,0.5);
  box-shadow: 0 14px 40px rgba(0,212,255,0.2);
}

.hfc1 { top: 6%;  left: 10%; animation-delay: 0s;   border-color: rgba(108,99,255,0.3); }
.hfc2 { bottom: 10%; left: 16%; animation-delay: 1.1s; border-color: rgba(0,212,255,0.3); }
.hfc3 { top: 14%; right: 8%;  animation-delay: 0.5s; border-color: rgba(242,149,74,0.3); }
.hfc4 { bottom: 14%; right: 10%; animation-delay: 2.0s; border-color: rgba(161,93,224,0.3); }
.hfc5 { top: 48%; left: 42%; animation-delay: 1.6s; border-color: rgba(46,204,145,0.3); }

@keyframes floatCard {
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-10px); }
}

.btn{
  display:inline-flex; align-items:center; gap:8px; font-weight:600; font-size:13.5px; cursor:pointer;
  border-radius:11px; padding:12px 20px; border:1px solid var(--border); background:var(--surface-2); color:var(--text);
  transition:transform 0.15s, box-shadow 0.15s, background 0.15s;
}
.btn:hover{transform:translateY(-2px);}
.btn.primary{background:linear-gradient(90deg, var(--primary), var(--primary-2)); border-color:transparent; color:#fff; box-shadow:0 8px 22px var(--primary-glow);}
.btn.primary:hover{box-shadow:0 10px 28px var(--primary-glow);}
.btn.sm{padding:8px 14px; font-size:12px; border-radius:9px;}
.btn.ghost-p{color:var(--primary); border-color:transparent; background:rgba(108,99,255,0.1);}

.hero-art{position:relative; height:210px;}
.orbit-item{
  position:absolute; border-radius:16px; background:var(--surface-3); border:1px solid var(--border);
  display:flex; align-items:center; justify-content:center; font-size:26px; box-shadow:0 12px 28px rgba(0,0,0,0.35);
  animation:float 5s ease-in-out infinite;
}
.oi1{width:96px; height:96px; right:26px; top:6px; animation-delay:0s; background:linear-gradient(150deg, var(--surface-3), var(--surface-2));}
.oi2{width:66px; height:66px; right:130px; top:70px; animation-delay:0.6s;}
.oi3{width:58px; height:58px; right:8px; top:130px; animation-delay:1.2s;}
.oi4{width:70px; height:70px; right:150px; top:150px; animation-delay:1.8s;}
@keyframes float{0%,100%{transform:translateY(0);} 50%{transform:translateY(-10px);}}

/* ============ FOUND INFO FLOWCHART ============ */
.fi-flow {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.fi-row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 13px 16px;
  background: var(--surface);
  border: 1px solid var(--border-soft);
  border-radius: 14px;
  transition: border-color 0.2s, transform 0.2s;
}
.fi-row:hover { border-color: var(--primary); transform: translateX(4px); }
.fi-num {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 36px;
  font-weight: 800;
  line-height: 1;
  min-width: 36px;
  background: linear-gradient(160deg, var(--primary), var(--primary-2));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  flex-shrink: 0;
}
.fi-body { flex: 1; }
.fi-title { font-size: 14px; font-weight: 700; margin-bottom: 3px; }
.fi-desc  { font-size: 12px; color: var(--text-dim); line-height: 1.55; }
.fi-icon  { font-size: 24px; flex-shrink: 0; padding: 10px; border-radius: 12px; background: var(--surface-2); }


/* ============ STATS ============ */
.stats-row{display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin:22px 0;}
.stat-card{
  background:var(--surface); border:1px solid var(--border-soft); border-radius:var(--radius);
  padding:16px 18px; display:flex; align-items:center; gap:12px; transition:transform 0.2s, border-color 0.2s;
}
.stat-card:hover{transform:translateY(-3px); border-color:var(--primary);}
.stat-ic{
  width:42px; height:42px; border-radius:11px; display:flex; align-items:center; justify-content:center; font-size:18px; flex-shrink:0;
}
.stat-card .num{font-family:'Space Grotesk',sans-serif; font-size:21px; font-weight:700;}
.stat-card .lbl{font-size:11.5px; color:var(--text-faint);}

/* ============ HOME GEM CARDS ============ */
.stones-strip { margin-bottom: 40px; }
.stones-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 16px;
}

.home-gem-card {
  --stone-c: var(--primary);
  background: rgba(14, 17, 30, 0.65);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 20px;
  padding: 20px 14px 16px;
  text-align: center;
  cursor: pointer;
  transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), border-color 0.3s, box-shadow 0.3s;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  overflow: hidden;
}
.home-gem-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 60% 40% at 50% 0%, color-mix(in srgb, var(--stone-c) 20%, transparent), transparent 70%);
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.3s;
}
.home-gem-card:hover::before { opacity: 1; }
.home-gem-card:hover {
  transform: translateY(-6px) scale(1.02);
  border-color: color-mix(in srgb, var(--stone-c) 55%, transparent);
  box-shadow: 0 16px 40px color-mix(in srgb, var(--stone-c) 20%, transparent);
}
.home-gem-card.active {
  border-color: color-mix(in srgb, var(--stone-c) 80%, transparent);
  box-shadow: 0 0 30px color-mix(in srgb, var(--stone-c) 35%, transparent);
}

.gem-card-stone {
  position: relative;
  width: 72px;
  height: 72px;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.gem-glow-ring {
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--stone-c) 30%, transparent) 0%, transparent 70%);
  filter: blur(8px);
  animation: gemGlow 3s ease-in-out infinite alternate;
}
@keyframes gemGlow {
  0%  { opacity: 0.5; transform: scale(0.9); }
  100%{ opacity: 1;   transform: scale(1.1); }
}
.home-stone-svg {
  width: 72px;
  height: 72px;
  filter: drop-shadow(0 4px 14px color-mix(in srgb, var(--stone-c) 50%, transparent));
  animation: svgGemFloat 5s ease-in-out infinite;
}
@keyframes svgGemFloat {
  0%, 100% { transform: translateY(0px) rotate(-1deg); }
  50%       { transform: translateY(-6px) rotate(1deg); }
}

.gem-card-name {
  font-family: 'Space Grotesk', sans-serif;
  font-weight: 700;
  font-size: 13px;
  color: var(--text);
  letter-spacing: 0.3px;
}
.gem-card-sub {
  font-size: 10.5px;
  color: color-mix(in srgb, var(--stone-c) 80%, white);
  font-weight: 600;
  margin-top: 3px;
  letter-spacing: 0.4px;
  text-transform: uppercase;
}
.gem-card-example-chip {
  margin-top: 10px;
  background: color-mix(in srgb, var(--stone-c) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--stone-c) 30%, transparent);
  border-radius: 20px;
  padding: 4px 10px;
  font-size: 10.5px;
  color: var(--text-dim);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}
.gem-card-example-chip span {
  color: var(--text-faint);
  font-style: italic;
  margin-right: 3px;
}


/* ============ RECENTLY FOUND CAROUSEL ============ */
.section-head{display:flex; align-items:center; justify-content:space-between; margin-bottom:14px;}
.section-head h2{font-family:'Space Grotesk',sans-serif; font-size:17px; font-weight:600;}
.view-all{font-size:12.5px; color:var(--primary); font-weight:600; cursor:pointer; display:flex; align-items:center; gap:4px;}

.carousel-wrap{position:relative;}
.carousel{display:flex; gap:14px; overflow-x:auto; scroll-behavior:smooth; padding-bottom:6px; scrollbar-width:none;}
.carousel::-webkit-scrollbar{display:none;}
.item-tile{
  min-width:200px; background:var(--surface); border:1px solid var(--border-soft); border-radius:var(--radius);
  overflow:hidden; cursor:pointer; transition:transform 0.2s, border-color 0.2s; flex-shrink:0;
}
.item-tile:hover{transform:translateY(-5px); border-color:var(--stone-c);}
.tile-photo{
  height:110px; display:flex; align-items:center; justify-content:center; font-size:38px; position:relative;
  background:
    radial-gradient(ellipse at 30% 20%, color-mix(in srgb, var(--stone-c) 22%, transparent), transparent 65%),
    var(--surface-2);
}
.tile-new{
  position:absolute; top:8px; right:8px; background:var(--time); color:#04241a; font-size:9.5px; font-weight:800;
  padding:2px 7px; border-radius:20px; letter-spacing:0.3px;
}
.tile-body{padding:12px 13px 13px;}
.tile-body .name{font-weight:700; font-size:13px; margin-bottom:5px;}
.tile-body .loc{font-size:11px; color:var(--text-faint); display:flex; align-items:center; gap:4px; margin-bottom:3px;}
.tile-body .foot{display:flex; align-items:center; justify-content:space-between; margin-top:8px;}
.tile-body .date{font-size:10.5px; color:var(--text-faint);}
.carousel-nav{
  position:absolute; top:38%; right:-6px; transform:translateY(-50%);
  width:34px; height:34px; border-radius:50%; background:var(--surface-3); border:1px solid var(--border);
  display:flex; align-items:center; justify-content:center; cursor:pointer; box-shadow:0 6px 16px rgba(0,0,0,0.3);
}

/* ============ HOW IT WORKS ============ */
.how-grid{display:grid; grid-template-columns:repeat(4,1fr); gap:14px; position:relative;}
.how-card{
  background:var(--surface); border:1px solid var(--border-soft); border-radius:var(--radius); padding:18px; position:relative;
}
.how-ic{
  width:42px; height:42px; border-radius:11px; display:flex; align-items:center; justify-content:center;
  font-size:18px; margin-bottom:12px;
}
.how-card h3{font-size:14px; font-weight:700; margin-bottom:5px;}
.how-card p{font-size:12px; color:var(--text-faint); line-height:1.5;}
.how-arrow{position:absolute; right:-19px; top:22px; font-size:15px; color:var(--text-faint); z-index:2;}
.how-card:last-child .how-arrow{display:none;}

/* ============ LIST PAGES (Lost / Found / My Items) ============ */
.filter-bar{display:flex; gap:8px; flex-wrap:wrap; margin-bottom:16px;}
.chip{
  font-size:12px; font-weight:600; cursor:pointer; background:var(--surface-2); border:1px solid var(--border);
  color:var(--text-dim); border-radius:20px; padding:7px 14px; transition:all 0.15s;
}
.chip:hover{color:var(--text);}
.chip.active{background:var(--stone-c, var(--primary)); color:#0d0e14; border-color:transparent;}
.list-item{
  display:flex; gap:14px; align-items:center; background:var(--surface); border:1px solid var(--border-soft);
  border-radius:var(--radius); padding:13px 16px; margin-bottom:10px; cursor:pointer; transition:transform 0.15s, border-color 0.15s;
}
.list-item:hover{transform:translateX(3px); border-color:var(--stone-c, var(--primary));}
.list-thumb{
  width:52px; height:52px; border-radius:11px; display:flex; align-items:center; justify-content:center; font-size:22px; flex-shrink:0;
  background:color-mix(in srgb, var(--stone-c, var(--primary)) 16%, var(--surface-2));
  border:1px solid color-mix(in srgb, var(--stone-c, var(--primary)) 35%, var(--border));
}
.list-main{flex:1; min-width:0;}
.list-main .top{display:flex; gap:9px; align-items:center; flex-wrap:wrap; margin-bottom:3px;}
.list-main .title{font-weight:700; font-size:13.5px;}
.list-main .meta{font-size:11.5px; color:var(--text-faint); display:flex; gap:11px; flex-wrap:wrap;}
.tid{
  font-family:'JetBrains Mono',monospace; font-size:10.5px; font-weight:600; color:var(--stone-c, var(--primary));
  background:color-mix(in srgb, var(--stone-c, var(--primary)) 12%, transparent); border:1px dashed color-mix(in srgb, var(--stone-c, var(--primary)) 45%, var(--border));
  padding:2px 8px; border-radius:5px;
}
.pill{font-size:10px; font-weight:700; padding:3px 9px; border-radius:20px; letter-spacing:0.2px;}
.pill.status-lost{background:rgba(239,91,91,0.14); color:#F27878;}
.pill.status-match{background:rgba(74,144,226,0.16); color:#6FA8E8;}
.pill.status-verify{background:rgba(245,185,66,0.16); color:var(--gold);}
.pill.status-ready{background:rgba(46,204,145,0.16); color:var(--time);}
.pill.status-recovered{background:rgba(46,204,145,0.2); color:var(--time);}
.pill.status-unmatched{background:rgba(161,93,224,0.14); color:#C39AF0;}

/* ============ RIGHT PANEL ============ */
.right{
  border-left:1px solid var(--border-soft); background:var(--surface); padding:20px 20px 40px;
  position:sticky; top:0; height:100vh; overflow-y:auto;
}
.rp-block{margin-bottom:24px;}
.rp-head{display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;}
.rp-head h3{font-size:13.5px; font-weight:700;}
.rp-head .link{font-size:11px; color:var(--primary); font-weight:600; cursor:pointer;}
.active-item{
  display:flex; gap:11px; align-items:center; background:var(--surface-2); border:1px solid var(--border-soft);
  border-radius:11px; padding:11px; margin-bottom:9px; cursor:pointer; transition:border-color 0.15s;
}
.active-item:hover{border-color:var(--stone-c, var(--primary));}
.ai-thumb{width:42px; height:42px; border-radius:9px; flex-shrink:0; display:flex; align-items:center; justify-content:center; font-size:18px;
  background:color-mix(in srgb, var(--stone-c, var(--primary)) 18%, var(--surface-3));}
.ai-name{font-size:12.5px; font-weight:700;}
.ai-meta{font-size:10.5px; color:var(--text-faint); margin-top:1px;}
.ai-status{font-size:10.5px; font-weight:700; margin-top:3px;}

.ring-wrap{display:flex; align-items:center; gap:16px; background:var(--surface-2); border:1px solid var(--border-soft); border-radius:var(--radius); padding:16px;}
.ring-svg{flex-shrink:0;}
.ring-num{font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:19px;}
.ring-lbl{font-size:9.5px; color:var(--text-faint); text-transform:uppercase; letter-spacing:0.5px;}
.ring-stats{flex:1; display:flex; flex-direction:column; gap:8px;}
.ring-stat-row{display:flex; justify-content:space-between; align-items:center; font-size:11.5px;}
.ring-stat-row .l{color:var(--text-dim); display:flex; align-items:center; gap:6px;}
.ring-stat-row .v{font-weight:700;}
.rewards-btn{
  display:flex; align-items:center; justify-content:space-between; width:100%; margin-top:12px;
  background:var(--surface-3); border:1px solid var(--border); border-radius:10px; padding:10px 14px;
  color:var(--text); font-size:12px; font-weight:600; cursor:pointer;
}

.lb-row{display:flex; align-items:center; gap:10px; padding:8px 0; border-bottom:1px solid var(--border-soft);}
.lb-row:last-child{border-bottom:none;}
.lb-row.me{background:color-mix(in srgb, var(--primary) 10%, transparent); border-radius:9px; padding:8px 8px;}
.lb-rank{width:18px; font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:12px; color:var(--text-faint);}
.lb-avatar{width:28px; height:28px; border-radius:50%; background:var(--surface-3); display:flex; align-items:center; justify-content:center; font-size:11px; font-weight:700; flex-shrink:0;}
.lb-name{flex:1; font-size:12px; font-weight:600;}
.lb-pts{font-size:11.5px; font-weight:700; color:var(--gold);}

.help-card{background:var(--surface-2); border:1px solid var(--border-soft); border-radius:var(--radius); padding:16px; display:flex; gap:12px; align-items:flex-start;}
.help-ic{width:38px; height:38px; border-radius:50%; background:var(--surface-3); display:flex; align-items:center; justify-content:center; font-size:16px; flex-shrink:0;}

/* ============ MODAL ============ */
.modal-overlay{
  position:fixed; inset:0; background:rgba(4,5,10,0.72); backdrop-filter:blur(4px); z-index:200;
  display:flex; align-items:center; justify-content:center; padding:24px; animation:overlayIn 0.2s ease;
}
@keyframes overlayIn{from{opacity:0;} to{opacity:1;}}
.modal-box{
  background:var(--surface); border:1px solid var(--border); border-radius:18px; max-width:560px; width:100%;
  max-height:88vh; overflow-y:auto; animation:modalIn 0.28s cubic-bezier(.2,.9,.3,1.2); position:relative;
}
@keyframes modalIn{from{opacity:0; transform:translateY(18px) scale(0.97);} to{opacity:1; transform:translateY(0) scale(1);}}
.modal-head{display:flex; align-items:center; justify-content:space-between; padding:20px 22px; border-bottom:1px solid var(--border-soft);}
.modal-head h3{font-family:'Space Grotesk',sans-serif; font-size:16px; font-weight:700;}
.modal-close{width:30px; height:30px; border-radius:9px; background:var(--surface-2); border:1px solid var(--border); cursor:pointer; color:var(--text-dim); font-size:15px;}
.modal-body{padding:22px;}
.form-row{margin-bottom:14px;}
.form-row label{display:block; font-size:11.5px; font-weight:600; color:var(--text-dim); margin-bottom:6px;}
.form-row input, .form-row select, .form-row textarea{
  width:100%; background:var(--surface-2); border:1px solid var(--border); border-radius:9px; padding:10px 12px;
  color:var(--text); font-family:inherit; font-size:13px; outline:none; transition:border-color 0.15s;
}
.form-row input:focus, .form-row select:focus, .form-row textarea:focus{border-color:var(--primary);}
.form-row textarea{resize:vertical; min-height:60px;}
.form-grid{display:grid; grid-template-columns:1fr 1fr; gap:12px;}
.private-note{
  display:flex; gap:8px; align-items:flex-start; background:rgba(245,185,66,0.08); border:1px solid rgba(245,185,66,0.25);
  border-radius:9px; padding:10px 12px; font-size:11.5px; color:var(--gold); margin-bottom:14px; line-height:1.5;
}

/* ============ PHOTO UPLOAD ============ */
.photo-upload{margin-bottom:14px;}
.pu-dropzone{
  border:1.5px dashed var(--border); border-radius:13px; background:var(--surface-2); cursor:pointer;
  transition:border-color 0.18s, background 0.18s, transform 0.12s;
}
.pu-dropzone:hover{border-color:var(--primary); background:color-mix(in srgb, var(--primary) 6%, var(--surface-2));}
.pu-dropzone.drag{border-color:var(--primary); background:color-mix(in srgb, var(--primary) 12%, var(--surface-2)); transform:scale(1.01);}
.pu-empty{display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:26px 14px;}
.pu-ic{
  width:44px; height:44px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:19px;
  background:linear-gradient(135deg, var(--primary), var(--primary-2)); color:#fff; margin-bottom:10px;
  box-shadow:0 6px 18px var(--primary-glow);
}
.pu-text{font-size:12.5px; font-weight:600;}
.pu-sub{font-size:10.5px; color:var(--text-faint); margin-top:3px;}
.pu-multi-hint{font-size:10px; color:var(--text-faint); margin-top:8px;}
.pu-preview-grid{display:grid; grid-template-columns:repeat(auto-fill,minmax(84px,1fr)); gap:8px; padding:10px;}
.pu-thumb{position:relative; width:100%; aspect-ratio:1; border-radius:9px; overflow:hidden; border:1px solid var(--border-soft);}
.pu-thumb img{width:100%; height:100%; object-fit:cover; display:block;}
.pu-thumb .pu-x{
  position:absolute; top:4px; right:4px; width:20px; height:20px; border-radius:50%; background:rgba(10,11,18,0.75);
  color:#fff; border:none; display:flex; align-items:center; justify-content:center; font-size:11px; cursor:pointer;
}
.pu-add-more{
  width:100%; aspect-ratio:1; border-radius:9px; border:1.5px dashed var(--border); background:var(--surface-2);
  display:flex; align-items:center; justify-content:center; font-size:20px; color:var(--text-faint); cursor:pointer;
}
.pu-add-more:hover{border-color:var(--primary); color:var(--primary);}

.staff-banner{
  display:flex; align-items:center; gap:8px; background:rgba(161,93,224,0.1); border:1px solid rgba(161,93,224,0.3);
  color:var(--power); font-size:12px; font-weight:600; border-radius:9px; padding:10px 12px; margin-bottom:16px;
}
.staff-gate{max-width:340px; margin:6px auto 2px; text-align:center;}
.staff-gate .pu-ic{margin:0 auto 12px;}

/* item photo overrides — real uploaded photos replace the emoji glyph */
.tile-photo{position:relative;}
.tile-photo img{position:absolute; inset:0; width:100%; height:100%; object-fit:cover;}
.list-thumb img, .ai-thumb img{width:100%; height:100%; object-fit:cover; border-radius:inherit;}
.detail-ring img{width:100%; height:100%; object-fit:cover; border-radius:50%;}
.ticket-glyph img{width:100%; height:100%; object-fit:cover; border-radius:50%;}
.list-thumb, .ai-thumb{overflow:hidden;}
.detail-ring, .ticket-glyph{overflow:hidden;}
.photo-tag{
  position:absolute; bottom:8px; left:8px; background:rgba(10,11,18,0.65); backdrop-filter:blur(3px); color:#fff;
  font-size:9px; font-weight:700; padding:2px 7px; border-radius:20px; letter-spacing:0.3px; z-index:1;
}

/* ticket reveal */
.ticket-reveal{text-align:center; padding:10px 0 4px;}

/* ============ USER PROFILE MODAL ============ */
.prof-modal-wrap {
  display: flex;
  flex-direction: column;
}
.prof-card-hero {
  display: flex;
  align-items: center;
  gap: 16px;
  background: rgba(0, 212, 255, 0.05);
  border: 1px solid rgba(0, 212, 255, 0.15);
  padding: 16px;
  border-radius: 14px;
  margin-bottom: 20px;
}
.prof-avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary), var(--primary-2));
  color: #fff;
  font-size: 20px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 14px rgba(0, 212, 255, 0.35);
}
.prof-meta h4 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 17px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 2px;
}
.prof-meta span {
  display: block;
  font-size: 12px;
  line-height: 1.4;
}
.prof-meta .prof-id {
  color: var(--text-dim);
}
.prof-meta .prof-program {
  color: var(--text-faint);
  margin-top: 1px;
}
.prof-stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 22px;
}
.prof-stat {
  background: var(--surface-2);
  border: 1px solid var(--border-soft);
  padding: 12px;
  border-radius: 12px;
  text-align: center;
}
.prof-stat .val {
  display: block;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 16px;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 2px;
}
.prof-stat .lbl {
  font-size: 11px;
  color: var(--text-faint);
}
.prof-section-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 14px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 12px;
}
.prof-items-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 200px;
  overflow-y: auto;
  padding-right: 4px;
}
.prof-no-items {
  text-align: center;
  padding: 24px;
  font-size: 13px;
  color: var(--text-faint);
  background: var(--surface-2);
  border: 1px dashed var(--border-soft);
  border-radius: 12px;
}
.prof-item-row {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--surface-2);
  border: 1px solid var(--border-soft);
  border-radius: 12px;
  padding: 10px 14px;
}
.prof-item-icon {
  font-size: 20px;
}
.prof-item-info {
  flex: 1;
}
.prof-item-info .name {
  font-size: 13px;
  font-weight: 600;
  color: var(--text);
}
.prof-item-info .sub {
  font-size: 11px;
  color: var(--text-faint);
  margin-top: 1px;
}
.prof-status-badge {
  font-size: 9px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 20px;
  letter-spacing: 0.5px;
}
.prof-status-badge.lost { background: rgba(74, 144, 226, 0.12); color: #4A90E2; border: 1px solid rgba(74, 144, 226, 0.25); }
.prof-status-badge.match { background: rgba(0, 212, 255, 0.12); color: #00d4ff; border: 1px solid rgba(0, 212, 255, 0.25); }
.prof-status-badge.verify { background: rgba(161, 93, 224, 0.12); color: #A15DE0; border: 1px solid rgba(161, 93, 224, 0.25); }
.prof-status-badge.ready { background: rgba(46, 204, 145, 0.12); color: #2ECC91; border: 1px solid rgba(46, 204, 145, 0.25); }
.prof-status-badge.recovered { background: rgba(242, 149, 74, 0.12); color: #F2954A; border: 1px solid rgba(242, 149, 74, 0.25); }

.ticket-card{
  border-radius:16px; padding:22px; margin:14px 0; position:relative; overflow:hidden;
  background:linear-gradient(160deg, color-mix(in srgb, var(--stone-c) 16%, var(--surface-2)), var(--surface-2));
  border:1px solid color-mix(in srgb, var(--stone-c) 45%, var(--border));
  animation:ticketPop 0.5s cubic-bezier(.2,.9,.3,1.3);
}
@keyframes ticketPop{from{opacity:0; transform:scale(0.85);} to{opacity:1; transform:scale(1);}}
.ticket-card::before{
  content:''; position:absolute; inset:-40%; background:radial-gradient(circle, color-mix(in srgb, var(--stone-c) 30%, transparent), transparent 60%);
  animation:spin 8s linear infinite;
}
@keyframes spin{to{transform:rotate(360deg);}}
.ticket-glyph{
  width:64px; height:64px; border-radius:50%; margin:0 auto 12px; position:relative; z-index:1;
  background:radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--stone-c) 90%, white 10%), var(--stone-c));
  display:flex; align-items:center; justify-content:center; font-size:26px;
  box-shadow:0 0 30px color-mix(in srgb, var(--stone-c) 55%, transparent);
}
.ticket-id-big{font-family:'JetBrains Mono',monospace; font-weight:700; font-size:17px; color:var(--stone-c); position:relative; z-index:1; letter-spacing:0.4px;}
.fingerprint{display:grid; grid-template-columns:repeat(5,9px); gap:3px; justify-content:center; margin:14px auto 0; position:relative; z-index:1;}
.fp-cell{width:9px; height:9px; border-radius:2px; background:var(--surface-3);}
.fp-cell.on{background:var(--stone-c);}

/* detail modal */
.detail-top{display:flex; gap:16px; align-items:center; margin-bottom:16px;}
.detail-ring{
  width:74px; height:74px; border-radius:50%; flex-shrink:0; display:flex; align-items:center; justify-content:center; font-size:30px;
  background:radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--stone-c) 88%, white 8%), var(--stone-c));
  box-shadow:0 0 26px color-mix(in srgb, var(--stone-c) 40%, transparent);
}
.detail-info .dname{font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:18px;}
.detail-info .dmeta{font-size:12px; color:var(--text-faint); margin-top:4px; display:flex; gap:10px; flex-wrap:wrap;}

.tl2{display:flex; align-items:flex-start; gap:0; overflow-x:auto; padding:10px 2px 2px; margin:16px 0;}
.tl2-step{display:flex; flex-direction:column; align-items:center; min-width:92px; position:relative;}
.tl2-dot{width:10px; height:10px; border-radius:50%; background:var(--surface-3); border:2px solid var(--border); z-index:1;}
.tl2-step.done .tl2-dot{background:var(--stone-c); border-color:var(--stone-c);}
.tl2-step.current .tl2-dot{background:var(--primary); border-color:var(--primary); box-shadow:0 0 0 4px var(--primary-glow);}
.tl2-line{position:absolute; top:4px; left:50%; width:100%; height:2px; background:var(--border); z-index:0;}
.tl2-step.done .tl2-line{background:var(--stone-c);}
.tl2-step:last-child .tl2-line{display:none;}
.tl2-label{font-size:9.5px; color:var(--text-faint); text-align:center; margin-top:6px; line-height:1.3; max-width:90px;}
.tl2-step.done .tl2-label, .tl2-step.current .tl2-label{color:var(--text); font-weight:600;}

.qa-box{background:var(--surface-2); border:1px solid var(--border); border-radius:9px; padding:10px 12px; margin-bottom:8px;}
.qa-box .q{font-size:11px; color:var(--text-faint); margin-bottom:3px;}

.notif-panel{
  position:absolute; top:56px; right:26px; width:320px; background:var(--surface); border:1px solid var(--border);
  border-radius:14px; box-shadow:0 20px 44px rgba(0,0,0,0.4); z-index:150; animation:modalIn 0.2s ease; overflow:hidden;
}
.notif-panel .nph{padding:14px 16px; border-bottom:1px solid var(--border-soft); font-weight:700; font-size:13px;}
.notif-item{display:flex; gap:10px; padding:12px 16px; border-bottom:1px solid var(--border-soft);}
.notif-item:last-child{border-bottom:none;}
.notif-ic{font-size:15px;}
.notif-item .t{font-size:12px; line-height:1.4;}
.notif-item .time{font-size:10.5px; color:var(--text-faint); margin-top:2px;}

.badges-grid{display:grid; grid-template-columns:repeat(3,1fr); gap:12px;}
.badge-card{background:var(--surface-2); border:1px solid var(--border-soft); border-radius:var(--radius); padding:16px; text-align:center;}
.badge-card.locked{opacity:0.4;}
.badge-card .bg{width:44px; height:44px; border-radius:50%; margin:0 auto 8px; display:flex; align-items:center; justify-content:center; font-size:20px;}
.badge-card .bn{font-size:11.5px; font-weight:700;}
.badge-card .bd{font-size:10px; color:var(--text-faint); margin-top:2px;}

.icard-lookup-result{
  display:flex; gap:12px; align-items:center; padding:14px; background:var(--surface-2); border:1px solid var(--border);
  border-radius:11px; margin-top:12px; animation:fadeUp 0.3s ease;
}

.stone-orb .stone-nat-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 12px;
  transition: transform 0.3s ease;
}
.stone-orb-card:hover .stone-nat-img {
  transform: scale(1.1);
}
.stone-examples {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  justify-content: center;
  margin-top: 8px;
  min-height: 38px;
}
.ex-chip {
  font-size: 9.5px;
  font-weight: 500;
  padding: 2px 7px;
  border-radius: 12px;
  background: color-mix(in srgb, var(--stone-c) 14%, var(--surface-2));
  color: var(--text-dim);
  border: 1px solid color-mix(in srgb, var(--stone-c) 25%, transparent);
}

/* ============ WORKFLOW PIPELINE ============ */
.workflow-pipeline {
  display: flex;
  align-items: center;
  gap: 12px;
  position: relative;
  margin-top: 6px;
}
.wf-step-card {
  flex: 1;
  background: var(--surface);
  border: 1px solid var(--border-soft);
  border-radius: var(--radius);
  padding: 20px 18px;
  position: relative;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}
.wf-step-card:hover {
  transform: translateY(-4px);
  border-color: var(--primary);
  box-shadow: 0 10px 26px rgba(0,0,0,0.25);
}
.wf-step-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.wf-badge {
  font-size: 10.5px;
  font-weight: 800;
  padding: 3px 10px;
  border-radius: 20px;
  letter-spacing: 0.4px;
  text-transform: uppercase;
}
.wf-ic {
  font-size: 20px;
}
.wf-step-card h3 {
  font-size: 14.5px;
  font-weight: 700;
  margin-bottom: 6px;
}
.wf-step-card p {
  font-size: 12px;
  color: var(--text-faint);
  line-height: 1.55;
}
.wf-arrow-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary);
  flex-shrink: 0;
  opacity: 0.85;
  animation: arrowPulse 2s ease-in-out infinite;
}
@keyframes arrowPulse {
  0%, 100% { transform: translateX(0); opacity: 0.6; }
  50% { transform: translateX(4px); opacity: 1; }
}

/* ============ LIST PAGE HEADERS ============ */
.list-page-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 22px 24px;
  margin-bottom: 18px;
  border-radius: 18px;
  background:
    radial-gradient(ellipse 320px 200px at 5% 50%, rgba(108,99,255,0.15), transparent 70%),
    var(--surface);
  border: 1px solid var(--border-soft);
  position: relative;
  overflow: hidden;
}
.list-page-header::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--primary), var(--power), var(--space));
  opacity: 0.7;
}
.lph-icon-wrap {
  width: 52px; height: 52px;
  border-radius: 14px;
  display: flex; align-items: center; justify-content: center;
  font-size: 22px;
  flex-shrink: 0;
  position: relative;
}
.lph-icon-wrap.lost-gradient {
  background: linear-gradient(135deg, rgba(239,91,91,0.2), rgba(108,99,255,0.2));
  border: 1px solid rgba(239,91,91,0.3);
  box-shadow: 0 0 20px rgba(239,91,91,0.1);
}
.lph-icon-wrap.found-gradient {
  background: linear-gradient(135deg, rgba(46,204,145,0.2), rgba(108,99,255,0.2));
  border: 1px solid rgba(46,204,145,0.3);
  box-shadow: 0 0 20px rgba(46,204,145,0.1);
}
.lph-icon { font-size: 24px; }
.lph-text { flex: 1; }
.lph-text h2 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 3px;
}
.lph-sub {
  font-size: 12.5px;
  color: var(--text-faint);
  line-height: 1.4;
}
.lph-count-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 56px; height: 56px;
  border-radius: 14px;
  background: linear-gradient(135deg, rgba(108,99,255,0.15), rgba(161,93,224,0.1));
  border: 1px solid rgba(108,99,255,0.3);
  flex-shrink: 0;
}
.lph-count-badge.found-badge {
  background: linear-gradient(135deg, rgba(46,204,145,0.15), rgba(108,99,255,0.1));
  border-color: rgba(46,204,145,0.3);
}
.lph-count-num {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 20px;
  font-weight: 700;
  color: var(--primary);
  line-height: 1;
}
.lph-count-badge.found-badge .lph-count-num { color: var(--time); }
.lph-count-label {
  font-size: 9px;
  font-weight: 600;
  color: var(--text-faint);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-top: 2px;
}
.list-items-container {
  animation: fadeUp 0.4s ease forwards;
}

/* ============ EMPTY STATES ============ */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 20px;
  text-align: center;
  border-radius: var(--radius);
  background:
    radial-gradient(ellipse 300px 200px at 50% 40%, rgba(108,99,255,0.06), transparent 70%),
    var(--surface);
  border: 1px dashed var(--border);
}
.empty-ic {
  font-size: 42px;
  margin-bottom: 14px;
  animation: float 4s ease-in-out infinite;
}
.empty-text {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-dim);
  margin-bottom: 6px;
}
.empty-sub {
  font-size: 12px;
  color: var(--text-faint);
}

/* ============ FOOTER ============ */
.site-footer {
  margin-top: 50px;
  padding: 0 0 18px;
  position: relative;
}
.footer-gradient-divider {
  height: 3px;
  background: linear-gradient(90deg, var(--primary), var(--power), var(--time), var(--space), var(--soul), var(--reality));
  border-radius: 3px;
  margin-bottom: 36px;
  opacity: 0.65;
}
.footer-top-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1.1fr 1.3fr;
  gap: 32px;
  padding-bottom: 36px;
  border-bottom: 1px solid var(--border-soft);
}
.footer-col h4 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 14px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 18px;
  letter-spacing: 0.3px;
  position: relative;
  padding-bottom: 10px;
}
.footer-col h4::after {
  content: '';
  position: absolute;
  bottom: 0; left: 0;
  width: 28px; height: 2px;
  background: linear-gradient(90deg, var(--primary), var(--primary-2));
  border-radius: 2px;
}
.footer-col ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
.footer-col ul li {
  margin-bottom: 10px;
}
.footer-col ul li a {
  font-size: 12.5px;
  color: var(--text-dim);
  cursor: pointer;
  transition: color 0.18s, transform 0.18s, padding-left 0.18s;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.footer-col ul li a:hover {
  color: var(--primary);
  transform: translateX(3px);
}
.footer-link-arrow {
  font-size: 14px;
  color: var(--text-faint);
  transition: color 0.18s, transform 0.18s;
  display: inline-block;
}
.footer-col ul li a:hover .footer-link-arrow {
  color: var(--primary);
  transform: translateX(2px);
}
.footer-stone-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
  flex-shrink: 0;
  box-shadow: 0 0 6px currentColor;
}
.footer-tagline-animated {
  display: flex;
  flex-direction: column;
  gap: 3px;
  margin-bottom: 14px;
}
.fta-line {
  font-size: 13px;
  color: var(--text-dim);
  font-weight: 500;
  line-height: 1.5;
}
.fta-line.fta-glow {
  background: linear-gradient(90deg, var(--primary), var(--power), var(--gold));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-weight: 600;
  background-size: 200% auto;
  animation: footerShimmer 4s ease-in-out infinite;
}
@keyframes footerShimmer {
  0%, 100% { background-position: 0% center; }
  50% { background-position: 100% center; }
}
.brand-col .footer-brand-desc {
  font-size: 12px;
  color: var(--text-faint);
  line-height: 1.65;
  margin-bottom: 14px;
}
.footer-status-tag {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 11px;
  font-weight: 600;
  color: var(--time);
  background: rgba(46,204,145,0.1);
  border: 1px solid rgba(46,204,145,0.22);
  padding: 5px 14px;
  border-radius: 20px;
  margin-bottom: 14px;
}
.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--time);
  box-shadow: 0 0 8px var(--time);
  animation: statusPulse 2s ease-in-out infinite;
}
@keyframes statusPulse {
  0%, 100% { box-shadow: 0 0 4px var(--time); }
  50% { box-shadow: 0 0 12px var(--time); }
}
.footer-social-row {
  display: flex;
  gap: 8px;
  margin-top: 4px;
}
.footer-social-icon {
  width: 34px; height: 34px;
  border-radius: 10px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  display: flex; align-items: center; justify-content: center;
  font-size: 15px;
  cursor: pointer;
  transition: transform 0.2s, border-color 0.2s, background 0.2s, box-shadow 0.2s;
}
.footer-social-icon:hover {
  transform: translateY(-3px);
  border-color: var(--primary);
  background: rgba(108,99,255,0.1);
  box-shadow: 0 6px 16px rgba(108,99,255,0.15);
}
.f-contact-card {
  background: var(--surface-2);
  border: 1px solid var(--border-soft);
  border-radius: 14px;
  padding: 14px;
}
.f-contact-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 12px;
  color: var(--text-dim);
  margin-bottom: 10px;
  line-height: 1.45;
}
.f-contact-item:last-child {
  margin-bottom: 0;
}
.f-contact-item .f-ic {
  font-size: 14px;
  flex-shrink: 0;
}
.footer-bottom-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 22px;
  flex-wrap: wrap;
  gap: 14px;
}
.footer-copyright {
  font-weight: 600;
}
.footer-legal {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11.5px;
  color: var(--text-faint);
  flex-wrap: wrap;
}
.footer-legal a {
  color: var(--text-dim);
  transition: color 0.15s;
}
.footer-legal a:hover {
  color: var(--primary);
}
.f-sep {
  opacity: 0.4;
}
.footer-version {
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px;
  font-weight: 600;
  color: var(--text-faint);
  background: var(--surface-2);
  border: 1px solid var(--border);
  padding: 3px 10px;
  border-radius: 20px;
}
.back-top-btn {
  background: linear-gradient(90deg, var(--primary), var(--primary-2));
  border: none;
  color: #fff;
  font-size: 11.5px;
  font-weight: 600;
  padding: 7px 16px;
  border-radius: 20px;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 4px 12px var(--primary-glow);
}
.back-top-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 18px var(--primary-glow);
}

@media (max-width:900px){
  .workflow-pipeline{flex-direction:column;}
  .wf-arrow-wrap{transform:rotate(90deg); margin:4px 0;}
  @keyframes arrowPulse{
    0%, 100%{transform:translateY(0) rotate(90deg); opacity:0.6;}
    50%{transform:translateY(4px) rotate(90deg); opacity:1;}
  }
  .footer-top-grid{grid-template-columns:1fr 1fr;}
}
@media (max-width:600px){
  .footer-top-grid{grid-template-columns:1fr;}
  .footer-bottom-bar{flex-direction:column; align-items:flex-start;}
}

@media (max-width:1100px){
  .app{grid-template-columns:80px 1fr;}
  .right{display:none;}
  .brand-text, .snav-item span:not(.ic), .icard-promo, .dark-toggle-row span{display:none;}
  .stats-row, .how-grid{grid-template-columns:repeat(2,1fr);}
  .stones-grid{grid-template-columns:repeat(3,1fr);}
  .hero{grid-template-columns:1fr;}
  .hero-art{display:none;}
}


.lf-app .toast-wrap{position:fixed; bottom:22px; right:22px; display:flex; flex-direction:column; gap:8px; z-index:999;}
.lf-app .toast{background:var(--surface-3); border:1px solid var(--border); border-left:3px solid var(--primary); padding:11px 16px; border-radius:10px; font-size:12.5px; box-shadow:0 8px 24px rgba(0,0,0,0.4); max-width:280px; animation:fadeUp .2s ease; color:var(--text);}
`;
