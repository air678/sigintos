/**
 * ╔══════════════════════════════════════════════════════════╗
 * ║  SIGINTOS — Synthetic Intelligence Database Module      ║
 * ║  Version: 2.0.0                                         ║
 * ║  Purpose: Generate realistic synthetic OSINT data        ║
 * ║                                                          ║
 * ║  HOW TO USE:                                             ║
 * ║  • Edit PERSONAS array to add/modify target profiles     ║
 * ║  • Edit RELATIONSHIPS array to define connections        ║
 * ║  • Edit COMPANIES/CITIES for organization data           ║
 * ║  • Call genData(seed) to generate the full database      ║
 * ║  • Seed is deterministic — same seed = same data         ║
 * ╚══════════════════════════════════════════════════════════╝
 */

// ── Seeded Random Number Generator (Mulberry32) ──
// Deterministic: same seed always produces same sequence
function rng32(s) {
  return function () {
    var t = (s += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ══════════════════════════════════════════════════════
// CONFIGURABLE DATA POOLS
// Add/remove items here to change generated data
// ══════════════════════════════════════════════════════

const MALE_NAMES = [
  "Marcus","James","Wei","Aleksandr","Mohammed","Carlos","Dmitri",
  "Raj","Takeshi","Olivier","Kwame","Nikolai","Javier","Hassan",
  "Yuki","Stefan","Andrei","Luca","Tariq","Bryan","Felix","Hugo",
  "Idris","Kofi","Lars","Miguel","Naveen","Omar","Pavel","Renzo",
  "Sanjay","Victor","Wyatt","Xander","Zane","Aaron","Dante",
  "Elliott","Gabriel","Ivan"
];

const FEMALE_NAMES = [
  "Elena","Sarah","Mei","Fatima","Isabella","Yuna","Priya","Amara",
  "Natasha","Sophie","Aisha","Ingrid","Valentina","Hana","Olga",
  "Camille","Deepa","Freya","Giulia","Hiroko","Jasmine","Katarina",
  "Leila","Marta","Nina","Petra","Rosa","Suki","Tatiana","Uma",
  "Vera","Wendy","Ximena","Yara","Zara","Bianca","Chloe","Diana",
  "Eva","Fiona"
];

const LAST_NAMES = [
  "Chen","Smith","Petrov","Al-Rashid","Nakamura","Okonkwo","Mueller",
  "Kapoor","Rossi","Dubois","Andersson","Silva","Volkov","Tanaka",
  "Osei","Moreau","Singh","Bianchi","Hassan","Berg","Torres","Novak",
  "Park","Johansson","Costa","Ivanov","Kim","Fischer","Santos","Ali",
  "Lopez","Yamamoto","Popov","Nguyen","Eriksson"
];

const COMPANIES = [
  { name: "Meridian Analytics",   domain: "meridiananalytics.com",   sector: "Technology",    hq: "San Francisco" },
  { name: "Obsidian Group",       domain: "obsidiangroup.io",        sector: "Finance",       hq: "London" },
  { name: "Helix BioSystems",     domain: "helixbio.com",            sector: "Biotech",       hq: "Boston" },
  { name: "Vanguard Dynamics",    domain: "vanguarddyn.com",         sector: "Defense",       hq: "Arlington" },
  { name: "Atlas Freight",        domain: "atlasfreight.com",        sector: "Logistics",     hq: "Rotterdam" },
  { name: "Pinnacle Ventures",    domain: "pinnaclevc.com",          sector: "Venture Capital", hq: "Palo Alto" },
  { name: "Crimson Consulting",   domain: "crimsonconsult.com",      sector: "Consulting",    hq: "New York" },
  { name: "Nexus Holdings",       domain: "nexusholdings.com",       sector: "Holdings",      hq: "Dubai" },
  { name: "Seraph Technologies",  domain: "seraphtechnologies.com",  sector: "Cybersecurity", hq: "Tel Aviv" },
  { name: "Dragonfly Media",      domain: "dragonflymedia.co",       sector: "Media",         hq: "Singapore" },
  { name: "Ironclad Solutions",   domain: "ironcladsol.com",         sector: "Defense",       hq: "Washington DC" },
  { name: "Orion Pharma",         domain: "orionpharma.com",         sector: "Pharma",        hq: "Basel" },
];

const CITIES = [
  { name: "San Francisco", country: "US",  lat: 37.77,  lng: -122.42 },
  { name: "London",        country: "UK",  lat: 51.51,  lng: -0.13   },
  { name: "Dubai",         country: "UAE", lat: 25.20,  lng: 55.27   },
  { name: "Singapore",     country: "SG",  lat: 1.35,   lng: 103.82  },
  { name: "New York",      country: "US",  lat: 40.71,  lng: -74.01  },
  { name: "Tokyo",         country: "JP",  lat: 35.68,  lng: 139.65  },
  { name: "Berlin",        country: "DE",  lat: 52.52,  lng: 13.41   },
  { name: "Moscow",        country: "RU",  lat: 55.76,  lng: 37.62   },
  { name: "Mumbai",        country: "IN",  lat: 19.08,  lng: 72.88   },
  { name: "Zurich",        country: "CH",  lat: 47.38,  lng: 8.54    },
  { name: "Hong Kong",     country: "HK",  lat: 22.32,  lng: 114.17  },
  { name: "Cayman Islands",country: "KY",  lat: 19.31,  lng: -81.25  },
  { name: "Panama City",   country: "PA",  lat: 8.98,   lng: -79.52  },
  { name: "Geneva",        country: "CH",  lat: 46.20,  lng: 6.14    },
  { name: "Seoul",         country: "KR",  lat: 37.57,  lng: 126.98  },
  { name: "Istanbul",      country: "TR",  lat: 41.01,  lng: 28.98   },
  { name: "Lagos",         country: "NG",  lat: 6.52,   lng: 3.38    },
];

const ROLES = [
  "CEO","CTO","CFO","COO","VP Engineering","Director of Operations",
  "Senior Analyst","Software Engineer","Managing Director","Partner",
  "Consultant","Head of Security","Research Director","Account Manager",
  "Legal Counsel"
];

const PLATFORMS = ["Twitter/X","LinkedIn","Instagram","Facebook","Telegram","Signal"];

const BREACH_NAMES = ["MegaLeaks 2024","DarkVault Dump","ShadowBroker DB","NullCrew Archive","PhantomDrop"];
const BREACH_FIELDS = ["email","password_hash","phone","address","DOB","SSN_partial"];
const DARK_WEB_FORUMS = ["BreachForums","DarkMarket","Exploit.in","Nulled","RaidForums Archive"];
const JURISDICTIONS = ["Delaware","Nevada","Wyoming","Cayman Islands","BVI","Panama","Cyprus","Switzerland"];

// ══════════════════════════════════════════════════════
// HIGH-VALUE TARGET DEFINITIONS
// Edit these to change the demo scenario
// ══════════════════════════════════════════════════════

const HIGH_VALUE_TARGETS = [
  {
    index: 0, // Which generated person to override
    data: {
      fn: "Marcus", ln: "Chen", name: "Marcus Chen",
      age: 47, by: 1979,
      city: "San Francisco", country: "US", lat: 37.78, lng: -122.42,
      email: "marcus.chen@protonmail.com",
      wEmail: "m.chen@meridiananalytics.com",
      phone: "+14155550142", user: "marcuschen",
      co: "Meridian Analytics", sector: "Technology",
      role: "CEO & Founder", risk: 78,
      flags: [
        "Offshore entity detected",
        "Travel to sanctioned regions",
        "Associated with flagged entity",
        "Multiple jurisdictions"
      ],
      aliases: ["M. Chen", "Marc Chen-Wu"],
      fin: {
        props: 4,
        biz: [
          { nm: "Chen Holdings LLC", reg: "Delaware", yr: 2016 },
          { nm: "Pacifica Ventures Ltd", reg: "Cayman Islands", yr: 2019 },
          { nm: "MC Global Consulting", reg: "Panama", yr: 2021 }
        ],
        nw: "20M+"
      },
      breach: {
        nm: "MegaLeaks 2024",
        exp: ["email","password_hash","phone","address"],
        dt: "2024-03-15"
      },
      dw: [
        { forum: "BreachForums", ctx: "Email in corporate credential dump", dt: "2024-04" },
        { forum: "Exploit.in", ctx: "Linked to cryptocurrency mixer", dt: "2024-08" }
      ],
      travel: [
        { dest: "Zurich", lat: 47.38, lng: 8.54, dt: "2024-01-15", purp: "Business" },
        { dest: "Cayman Islands", lat: 19.31, lng: -81.25, dt: "2024-03-02", purp: "Personal" },
        { dest: "Dubai", lat: 25.2, lng: 55.27, dt: "2024-05-10", purp: "Conference" },
        { dest: "Singapore", lat: 1.35, lng: 103.82, dt: "2024-06-20", purp: "Business" },
        { dest: "Hong Kong", lat: 22.32, lng: 114.17, dt: "2024-08-05", purp: "Business" },
        { dest: "Panama City", lat: 8.98, lng: -79.52, dt: "2024-09-18", purp: "Unknown" },
        { dest: "Geneva", lat: 46.2, lng: 6.14, dt: "2024-11-01", purp: "Personal" },
        { dest: "Moscow", lat: 55.76, lng: 37.62, dt: "2025-01-12", purp: "Unknown" }
      ]
    }
  },
  {
    index: 1,
    data: {
      fn: "Victor", ln: "Chen", name: "Victor Chen",
      age: 43, by: 1983,
      city: "Las Vegas", country: "US", lat: 36.17, lng: -115.14,
      email: "v.chen88@gmail.com", wEmail: "",
      user: "vchen_88", co: "Self-employed", sector: "Gambling",
      role: "Independent Operator", risk: 85,
      flags: ["Prior fraud conviction","Gambling debts","Estranged from family","Suspected money laundering"],
      aliases: ["Vic Chen","Vincent Chen","V. Chang"],
      fin: { props: 1, biz: [{ nm: "Lucky Dragon Entertainment LLC", reg: "Nevada", yr: 2020 }], nw: "500K-1M" },
      dw: [{ forum: "DarkMarket", ctx: "Linked to money laundering ads", dt: "2023-11" }],
      travel: [
        { dest: "Cayman Islands", lat: 19.32, lng: -81.26, dt: "2024-04-10", purp: "Unknown" },
        { dest: "Panama City", lat: 8.99, lng: -79.53, dt: "2024-09-20", purp: "Unknown" }
      ]
    }
  },
  {
    index: 2,
    data: {
      fn: "Elena", ln: "Petrov", name: "Elena Petrov",
      age: 38, city: "Zurich", country: "CH", lat: 47.38, lng: 8.54,
      email: "elena.petrov@protonmail.com", wEmail: "e.petrov@obsidiangroup.io",
      co: "Obsidian Group", role: "Managing Director", risk: 62,
      flags: ["Connected to offshore entities","Frequent high-risk travel"],
      fin: { props: 2, biz: [{ nm: "Petrov Wealth Mgmt AG", reg: "Switzerland", yr: 2018 }], nw: "5M-20M" }
    }
  },
  {
    index: 3,
    data: {
      fn: "Sarah", ln: "Chen", name: "Sarah Chen",
      age: 44, city: "San Francisco", country: "US", lat: 37.785, lng: -122.425,
      email: "sarah.l.chen@gmail.com", co: "Helix BioSystems",
      role: "Research Director", risk: 15, flags: []
    }
  },
  {
    index: 4,
    data: {
      fn: "Dmitri", ln: "Volkov", name: "Dmitri Volkov",
      age: 52, city: "Moscow", country: "RU", lat: 55.76, lng: 37.62,
      email: "d.volkov@mail.ru", wEmail: "volkov@nexusholdings.com",
      co: "Nexus Holdings", role: "CEO", risk: 91,
      flags: ["Sanctioned entity connections","Arms trade allegations","Multiple passports","Offshore network"],
      fin: { props: 6, biz: [
        { nm: "Nexus Holdings Ltd", reg: "BVI", yr: 2012 },
        { nm: "Volkov Capital", reg: "Cyprus", yr: 2017 },
        { nm: "Steelbridge Trading", reg: "Panama", yr: 2020 }
      ], nw: "20M+" },
      dw: [{ forum: "Exploit.in", ctx: "Tied to sanctioned arms network", dt: "2024-06" }]
    }
  },
  {
    index: 5,
    data: {
      fn: "Raj", ln: "Kapoor", name: "Raj Kapoor",
      age: 34, city: "San Francisco", country: "US", lat: 37.76, lng: -122.43,
      wEmail: "r.kapoor@meridiananalytics.com", co: "Meridian Analytics",
      role: "VP Engineering", risk: 35, flags: ["Insider threat indicator"]
    }
  },
  {
    index: 6,
    data: {
      fn: "Fatima", ln: "Al-Rashid", name: "Fatima Al-Rashid",
      age: 41, city: "Dubai", country: "UAE", lat: 25.21, lng: 55.27,
      co: "Nexus Holdings", role: "CFO", risk: 72,
      flags: ["Connected to sanctioned entities","Complex offshore structures"]
    }
  },
  {
    index: 7,
    data: {
      fn: "Takeshi", ln: "Nakamura", name: "Takeshi Nakamura",
      age: 56, city: "Tokyo", country: "JP",
      co: "Dragonfly Media", role: "CEO", risk: 45,
      flags: ["Political exposure"]
    }
  }
];

// ══════════════════════════════════════════════════════
// CORE RELATIONSHIP DEFINITIONS
// Edit these to change the investigation scenario graph
// ══════════════════════════════════════════════════════

const CORE_RELATIONSHIPS = [
  // Marcus Chen's network
  { source: "P000", target: "P001", type: "family",      strength: 0.9, label: "Brother (estranged)" },
  { source: "P000", target: "P003", type: "family",      strength: 1.0, label: "Spouse" },
  { source: "P000", target: "P002", type: "business",    strength: 0.8, label: "Business partner" },
  { source: "P000", target: "P004", type: "business",    strength: 0.6, label: "Financial associate" },
  { source: "P000", target: "P005", type: "coworker",    strength: 0.9, label: "Direct report" },
  { source: "P000", target: "P006", type: "business",    strength: 0.5, label: "Through Volkov" },
  { source: "P000", target: "P007", type: "acquaintance",strength: 0.4, label: "Conference contact" },
  // Cross-connections
  { source: "P001", target: "P004", type: "business",    strength: 0.5, label: "Money laundering link" },
  { source: "P002", target: "P004", type: "business",    strength: 0.7, label: "Financial intermediary" },
  { source: "P004", target: "P006", type: "coworker",    strength: 1.0, label: "Same organization" },
  { source: "P003", target: "P005", type: "acquaintance",strength: 0.3, label: "Social connection" },
];

// ══════════════════════════════════════════════════════
// DATABASE GENERATOR
// ══════════════════════════════════════════════════════

export function genData(seed) {
  var R = rng32(seed || 42);
  var pick = function(a) { return a[Math.floor(R() * a.length)]; };
  var pickN = function(a, n) { return [...a].sort(function() { return R() - 0.5; }).slice(0, n); };
  var ri = function(a, b) { return Math.floor(R() * (b - a + 1)) + a; };
  var rf = function(a, b) { return +(R() * (b - a) + a).toFixed(4); };

  // Generate 120 base personas
  var P = [];
  for (var i = 0; i < 120; i++) {
    var m = R() > 0.45;
    var fn = m ? pick(MALE_NAMES) : pick(FEMALE_NAMES);
    var ln = pick(LAST_NAMES);
    var ct = pick(CITIES);
    var co = pick(COMPANIES);
    var age = ri(22, 68);

    P.push({
      id: "P" + String(i).padStart(3, "0"),
      fn: fn, ln: ln, name: fn + " " + ln,
      age: age, by: 2026 - age,
      city: ct.name, country: ct.country,
      lat: ct.lat + rf(-0.5, 0.5),
      lng: ct.lng + rf(-0.5, 0.5),
      email: fn.toLowerCase() + "." + ln.toLowerCase() + "@" + pick(["gmail.com","outlook.com","protonmail.com"]),
      wEmail: fn.toLowerCase() + "." + ln.toLowerCase() + "@" + co.domain,
      phone: "+" + ri(1,9) + Array.from({length:9}, function(){return ri(0,9);}).join(""),
      user: fn.toLowerCase() + "_" + ln.toLowerCase() + ri(1,99),
      co: co.name, sector: co.sector, role: pick(ROLES),
      social: pickN(PLATFORMS, ri(2,4)).map(function(p) {
        return { platform: p, handle: "@" + fn.toLowerCase() + ri(1,99), followers: ri(50,50000), posts: ri(10,5000) };
      }),
      risk: ri(5, 40),
      flags: [],
      aliases: R() > 0.7 ? [fn[0] + ". " + ln] : [],
      breach: R() > 0.6 ? {
        nm: pick(BREACH_NAMES),
        exp: pickN(BREACH_FIELDS, ri(2,3)),
        dt: ri(2020,2025) + "-" + String(ri(1,12)).padStart(2,"0") + "-" + String(ri(1,28)).padStart(2,"0")
      } : null,
      fin: {
        props: R() > 0.5 ? ri(1,5) : 0,
        biz: R() > 0.7 ? [{
          nm: ln + " " + pick(["Holdings","Enterprises","Capital","LLC"]),
          reg: pick(JURISDICTIONS),
          yr: ri(2015, 2025)
        }] : [],
        nw: pick(["<100K","100K-500K","500K-1M","1M-5M","5M-20M","20M+"])
      },
      dw: R() > 0.8 ? [{
        forum: pick(DARK_WEB_FORUMS),
        ctx: pick(["Username in credential dump","Email in leaked DB","Mentioned in threat comms","IP in proxy logs"]),
        dt: ri(2022,2025) + "-" + String(ri(1,12)).padStart(2,"0")
      }] : [],
      travel: Array.from({ length: ri(2,7) }, function() {
        var d = pick(CITIES);
        return {
          dest: d.name,
          lat: d.lat + rf(-0.1, 0.1),
          lng: d.lng + rf(-0.1, 0.1),
          dt: ri(2023,2026) + "-" + String(ri(1,12)).padStart(2,"0") + "-" + String(ri(1,28)).padStart(2,"0"),
          purp: pick(["Business","Personal","Conference","Unknown"])
        };
      }).sort(function(a,b) { return a.dt.localeCompare(b.dt); }),
      tl: []
    });
  }

  // Apply high-value target overrides
  HIGH_VALUE_TARGETS.forEach(function(hvt) {
    Object.assign(P[hvt.index], hvt.data);
  });

  // Build relationships
  var rels = CORE_RELATIONSHIPS.map(function(r) { return Object.assign({}, r); });
  var addR = function(s, t, tp, st, lb) {
    if (s !== t && !rels.find(function(x) { return x.source === s && x.target === t && x.type === tp; })) {
      rels.push({ source: s, target: t, type: tp, strength: st, label: lb });
    }
  };

  // Auto-generate coworker and social connections
  for (var i2 = 0; i2 < 120; i2++) {
    for (var j = i2 + 1; j < 120; j++) {
      if (P[i2].co === P[j].co && R() > 0.6) {
        addR(P[i2].id, P[j].id, "coworker", 0.7, "Colleagues");
      }
    }
    var nf = ri(1, 2);
    for (var f = 0; f < nf; f++) {
      var fi = ri(0, 119);
      if (fi !== i2) {
        var tp = R() > 0.7 ? "friend" : "acquaintance";
        addR(P[i2].id, P[fi].id, tp, R() > 0.5 ? 0.6 : 0.3, tp === "friend" ? "Social" : "Associate");
      }
    }
  }

  // Generate timelines
  P.forEach(function(p) {
    var ev = [];
    ev.push({ dt: p.by + "-01-01", tp: "life", tx: "Born in " + p.city });
    ev.push({
      dt: (p.by + ri(22, 30)) + "-" + String(ri(1,12)).padStart(2,"0") + "-01",
      tp: "career",
      tx: "Joined " + p.co
    });
    p.travel.forEach(function(t) {
      ev.push({ dt: t.dt, tp: "travel", tx: "Traveled to " + t.dest + " (" + t.purp + ")" });
    });
    if (p.breach) {
      ev.push({ dt: p.breach.dt, tp: "security", tx: "Data exposed in " + p.breach.nm });
    }
    p.tl = ev.sort(function(a, b) { return a.dt.localeCompare(b.dt); });
  });

  return {
    persons: P,
    rels: rels,
    orgs: COMPANIES.map(function(c, i) {
      return { id: "O" + i, name: c.name, sector: c.sector, city: c.hq };
    }),
    cities: CITIES
  };
}
