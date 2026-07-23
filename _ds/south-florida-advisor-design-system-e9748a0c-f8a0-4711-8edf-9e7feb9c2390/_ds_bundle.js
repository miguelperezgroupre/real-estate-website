/* @ds-bundle: {"format":4,"namespace":"SouthFloridaAdvisorDesignSystem_e9748a","components":[{"name":"ICON_NAMES","sourcePath":"components/Icon/Icon.jsx"},{"name":"Icon","sourcePath":"components/Icon/Icon.jsx"}],"sourceHashes":{"Advisor.jsx":"ef5ff99ef4c4","Hero.jsx":"4186f3f0d54a","May Social/content.jsx":"c449c729356c","May Social/design-canvas.jsx":"d3ddcf4241b9","May Social/templates.jsx":"cc9970e35bc7","May Social/tweaks-panel.jsx":"7f64c6909a8b","Reach.jsx":"887afc692263","components/Icon/Icon.jsx":"4448fd06fbe6","design-canvas.jsx":"0206b8785ccb","export/src/content.jsx":"a0890cbf5b87","export/src/templates.jsx":"92cce2b1f7ad","preview/tweaks-panel.jsx":"6591467622ed","tweaks-panel.jsx":"6591467622ed","ui_kits/website/CTA.jsx":"4bb93ea1e077","ui_kits/website/Contact.jsx":"f99dbf3d0096","ui_kits/website/FAQ.jsx":"fb51df832949","ui_kits/website/Icons.jsx":"28cf1b017f7a","ui_kits/website/Journal.jsx":"6bf178330e7d","ui_kits/website/Listings.jsx":"dbd5fa1ee061","ui_kits/website/Nav.jsx":"f81a9ce94836","ui_kits/website/PropertyDetail.jsx":"8458d778843b","ui_kits/website/Services.jsx":"558a2212d539","ui_kits/website/SiteAdvisor.jsx":"bd0f62269219","ui_kits/website/SiteHero.jsx":"77eb115ce012","ui_kits/website/SiteReach.jsx":"8dfdfecebd1c","ui_kits/website/Stats.jsx":"dcb2ffbdbca0","ui_kits/website/Testimonials.jsx":"f8ed3ded0eb2","ui_kits/website/data.jsx":"543d5f10741c","ui_kits/website/tweaks-panel.jsx":"7f64c6909a8b"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SouthFloridaAdvisorDesignSystem_e9748a = window.SouthFloridaAdvisorDesignSystem_e9748a || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// Advisor.jsx
try { (() => {
// Advisor.jsx — editorial portrait + bio on the dark register.
function Advisor() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--ink)",
      color: "#fff",
      padding: "104px 56px",
      position: "relative",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "440px 1fr",
      gap: 72,
      alignItems: "center",
      maxWidth: 1180,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: "-14px -14px 14px 14px",
      border: "1px solid var(--gold)",
      borderRadius: 10,
      margin: "0px 5px -29px -25px"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 520,
      borderRadius: 10,
      backgroundImage: "url(../../assets/advisor-portrait.jpg)",
      backgroundSize: "cover",
      backgroundPosition: "center 12%",
      position: "relative"
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      color: "var(--gold)",
      marginBottom: 22
    }
  }, "The Advisor"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      textTransform: "var(--display-case)",
      letterSpacing: ".02em",
      fontSize: 54,
      lineHeight: 1,
      margin: "0 0 28px"
    }
  }, ADVISOR.name), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-serif)",
      fontStyle: "italic",
      fontSize: 23,
      lineHeight: 1.5,
      color: "rgba(255,255,255,0.92)",
      margin: "0 0 24px",
      maxWidth: 560
    }
  }, "\"", ADVISOR.bio, "\""), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "var(--gold)",
      fontSize: 14,
      letterSpacing: ".04em",
      marginBottom: 40
    }
  }, ADVISOR.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 56
    }
  }, ADVISOR.stats.map(([n, s]) => /*#__PURE__*/React.createElement("div", {
    key: s
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontWeight: 600,
      fontSize: 38,
      color: "#fff",
      lineHeight: 1
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      color: "rgba(255,255,255,0.6)",
      letterSpacing: ".04em",
      marginTop: 8
    }
  }, s)))))));
}
window.Advisor = Advisor;
})(); } catch (e) { __ds_ns.__errors.push({ path: "Advisor.jsx", error: String((e && e.message) || e) }); }

// Hero.jsx
try { (() => {
// Hero.jsx — full-bleed photography, protection gradient, display headline, search.
function Hero({
  onSearch
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: "relative",
      height: "100vh",
      minHeight: 720,
      overflow: "hidden",
      background: "var(--ink)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      backgroundImage: `url(../../assets/estate-banner.jpg)`,
      backgroundSize: "cover",
      backgroundPosition: "center 72%",
      transform: "scale(1.04)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "var(--hero-grad)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-end",
      padding: "0 56px 86px",
      maxWidth: 1100
    },
    "data-comment-anchor": "2c09709980-div-8-7"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      color: "var(--gold)",
      marginBottom: 22
    }
  }, "Private Real Estate Representation"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      textTransform: "var(--display-case)",
      letterSpacing: ".02em",
      color: "#fff",
      fontSize: 86,
      lineHeight: .98,
      margin: 0,
      maxWidth: 900
    }
  }, "The Coast,", /*#__PURE__*/React.createElement("br", null), "Known Intimately"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "rgba(255,255,255,0.88)",
      fontSize: 20,
      lineHeight: 1.5,
      maxWidth: 540,
      marginTop: 24
    }
  }, "We advise a considered few on South Florida's most exceptional waterfront homes."), /*#__PURE__*/React.createElement(SearchBar, {
    onSearch: onSearch
  })));
}
function SearchBar({
  onSearch
}) {
  const [q, setQ] = React.useState("");
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 0,
      marginTop: 38,
      background: "rgba(255,255,255,0.97)",
      borderRadius: 4,
      padding: 8,
      maxWidth: 620,
      boxShadow: "0 18px 50px rgba(9,10,12,0.35)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      flex: 1,
      padding: "0 18px",
      color: "var(--fg-soft)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 20
  }), /*#__PURE__*/React.createElement("input", {
    value: q,
    onChange: e => setQ(e.target.value),
    placeholder: "Search by neighborhood \u2014 Brickell, Coral Gables\u2026",
    style: {
      border: 0,
      outline: "none",
      fontFamily: "var(--font-sans)",
      fontSize: 15.5,
      color: "var(--fg)",
      width: "100%",
      background: "transparent"
    }
  })), /*#__PURE__*/React.createElement("button", {
    onClick: onSearch,
    style: {
      background: "var(--teal)",
      color: "#fff",
      border: 0,
      borderRadius: 4,
      fontFamily: "var(--font-sans)",
      fontWeight: 600,
      fontSize: 15,
      padding: "14px 30px",
      cursor: "pointer"
    }
  }, "Explore homes"));
}
window.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "Hero.jsx", error: String((e && e.message) || e) }); }

// May Social/content.jsx
try { (() => {
/* ============================================================================
   content.jsx — South Florida Advisor · daily editorial calendar
   May 29 → June 30, 2026  (33 days). Source: May market briefing.
   Exposes window.SFA_CONTENT (array of day objects).
   Each day carries its frame spec(s) + caption + hashtags for posting.
   ============================================================================ */

const IMG = {
  skyline: "../assets/skyline-miami.jpg",
  // graded Brickell skyline
  waterfront: "../assets/aerial-coast.jpg",
  // teal coastline (waterfront scene)
  coast: "../assets/aerial-coast.jpg",
  // teal coastline aerial
  estate: "../assets/estate-banner.jpg",
  // bright white modern mansion
  water: "../assets/texture-water.jpg",
  // teal water texture
  palm: "../assets/texture-palm.jpg",
  // palm-shadow texture
  portrait: "../assets/advisor-portrait.jpg" // the advisor
};
const CTA = {
  briefing: "Private market briefings, by request — DM \u201cBRIEFING\u201d.",
  picture: "For the full picture, not the headline.",
  intro: "Representation, by introduction.",
  quiet: "When you're ready for a quieter conversation about the coast, I'm here."
};
const TAGS = {
  base: "#SouthFloridaRealEstate #MiamiRealEstate #LuxuryRealEstate #MiamiLuxuryHomes",
  market: "#MiamiMarket #RealEstateInsights #LuxuryMarket #PropertyAdvisor",
  hood: "#Brickell #CoconutGrove #CoralGables #BalHarbour #SunnyIsles #FortLauderdale #PalmBeach",
  buy: "#LuxuryLiving #WaterfrontHomes #MiamiCondos #HomeBuyingTips #RealEstateAdvisor"
};
const C = [/* ===================== WEEK 1 — THE DUAL ECONOMY ===================== */
{
  n: 1,
  date: "Thu · May 29",
  week: 1,
  pillar: "The Dual Economy",
  type: "Hook",
  dir: "A · Cinematic",
  mode: "Teach",
  template: "cinematic",
  image: IMG.skyline,
  eyebrow: "Market Insight",
  dateTag: "May 29",
  headline: "One Coast,\nTwo Markets",
  sub: "South Florida no longer moves as one market. Knowing which one you're in changes everything.",
  footR: "South Florida",
  caption: "Here's the thing most market recaps miss: South Florida isn't one market anymore — it's two, moving to completely different rhythms.\n\nThis month I'm breaking down the forces actually shaping the coast right now: the dual economy, the neighborhood map, and why the headline number rarely tells you the truth.\n\nFollow along. " + CTA.picture,
  tags: TAGS.base + " " + TAGS.market
}, {
  n: 2,
  date: "Fri · May 30",
  week: 1,
  pillar: "The Dual Economy",
  type: "Carousel",
  dir: "Mixed",
  mode: "Teach",
  slides: [{
    template: "hook",
    eyebrow: "The Dual Economy · 01",
    display: "Two\nEconomies,\nOne Coast",
    body: "Why South Florida no longer moves as a single market."
  }, {
    template: "data",
    eyebrow: "The Traditional Market",
    secnum: "02",
    head: "Tied to the cycle.",
    headSm: true,
    headUpper: true,
    body: "Investors, second-home owners and entry-level buyers. Sensitive to interest rates and the broader economy —\nthey move when money is cheap and pause when it isn't."
  }, {
    template: "data",
    eyebrow: "Luxury Relocation",
    secnum: "03",
    head: "Insulated\nfrom the cycle.",
    headSm: true,
    body: "Relocation and ultra-luxury demand follows a different, stepped pattern — largely shielded from the rate pressure that moves everyone else.",
    tealChip: true
  }, {
    template: "hook",
    eyebrow: "The Takeaway · 04",
    display: "Same map.\nDifferent\nrules.",
    small: true,
    body: "Read the wrong market and you'll misprice the right home. " + CTA.briefing,
    footR: "By request"
  }],
  caption: "Two buyers. Two markets. One coast. \u2192\n\nThe traditional market (investors, second-home and entry-level buyers) lives and dies by interest rates. The luxury relocation market plays a different game entirely — stepped, steady, largely insulated from the cycle.\n\nWhen people say \u201cthe Miami market is up/down,\u201d ask: which one?\n\nSwipe through, then save this for your next conversation. " + CTA.picture,
  tags: TAGS.base + " " + TAGS.market
}, {
  n: 3,
  date: "Sat · May 31",
  week: 1,
  pillar: "Positioning",
  type: "Quote",
  dir: "C · Editorial",
  mode: "Promote",
  template: "quote",
  eyebrow: "Advisor's Note",
  quote: "A market report tells you the weather. I tell you which building stays dry.",
  tagRight: "Private Representation",
  caption: "Reports are useful. But a report can't walk a building, vet an HOA, or tell you when to walk away.\n\nThat's the difference between information and representation.\n\n" + CTA.intro,
  tags: TAGS.base + " " + TAGS.market
}, /* ===================== WEEK 2 — THE NEIGHBORHOOD MAP ===================== */
{
  n: 4,
  date: "Sun · Jun 1",
  week: 2,
  pillar: "The Neighborhood Map",
  type: "Data",
  dir: "B · Data Block",
  mode: "Teach",
  template: "data",
  eyebrow: "The Map · June 2026",
  head: "Where the market\nactually sits.",
  headSm: true,
  rows: [{
    cls: "correct",
    tag: "Softening",
    place: "Edgewater · Aventura · Sunny Isles"
  }, {
    cls: "stable",
    tag: "Stable",
    place: "Brickell · South of Fifth · Bal Harbour"
  }, {
    cls: "rising",
    tag: "Rising",
    place: "Coconut Grove · Coral Gables · Pinecrest"
  }],
  footR: "Three markets, one ZIP apart",
  caption: "The South Florida map, simplified into three groups:\n\n\u2192 SOFTENING — Edgewater, Aventura, Sunny Isles Beach. Correcting, with more room to negotiate.\n\u2192 STABLE / GROWTH POCKETS — Brickell, South of Fifth, Bal Harbour & Surfside, where the right building outperforms the area.\n\u2192 RISING / \u201cHERO\u201d MARKETS — Coconut Grove, Coral Gables, Pinecrest, Kendall, Fort Lauderdale, Palm Beach.\n\nSave this. We'll go neighborhood by neighborhood all week. " + CTA.picture,
  tags: TAGS.base + " " + TAGS.hood
}, {
  n: 5,
  date: "Mon · Jun 2",
  week: 2,
  pillar: "The Neighborhood Map",
  type: "Spotlight",
  dir: "A · Cinematic",
  mode: "Promote",
  template: "cinematic",
  image: IMG.waterfront,
  eyebrow: "Neighborhood · Rising",
  dateTag: "Jun 2",
  headline: "Coconut\nGrove",
  sub: "A \u201chero\u201d market — buyers here are paying for a standard, not just an address.",
  footR: "33133",
  caption: "Coconut Grove keeps earning its \u201chero market\u201d status. Demand is rising because the product is rising — quality, canopy, walkable village life, and waterfront that's genuinely scarce.\n\nThis is what a rising market looks like: buyers competing on standard, not just location.\n\n" + CTA.quiet,
  tags: TAGS.base + " #CoconutGrove " + TAGS.hood
}, {
  n: 6,
  date: "Tue · Jun 3",
  week: 2,
  pillar: "The Neighborhood Map",
  type: "Insight",
  dir: "B · Data Block",
  mode: "Teach",
  template: "data",
  eyebrow: "Reading the Market",
  secnum: "\u2014",
  head: "Softening\nisn't sinking.",
  headSm: true,
  body: "Edgewater, Aventura and Sunny Isles are correcting — more inventory, more negotiation. For the prepared buyer, that's opportunity, not alarm. The question is never \u201cup or down,\u201d it's \u201cwhich building, at what price.\u201d",
  footR: "Edgewater · Aventura · Sunny Isles",
  caption: "\u201cSoftening\u201d gets read as bad news. It isn't — not if you're buying.\n\nEdgewater, Aventura and Sunny Isles are seeing more inventory and more negotiating room. For a buyer who knows the buildings, that's a window.\n\nThe trick is separating a genuine discount from a property that's simply overpriced. That's where granular data earns its keep. " + CTA.picture,
  tags: TAGS.base + " #SunnyIsles #Aventura #Edgewater " + TAGS.market
}, {
  n: 7,
  date: "Wed · Jun 4",
  week: 2,
  pillar: "The Neighborhood Map",
  type: "Spotlight",
  dir: "C · Editorial",
  mode: "Promote",
  template: "spotlight",
  image: IMG.skyline,
  eyebrow: "Neighborhood · Stable",
  title: "Brickell",
  body: "Stable on the surface — but the right building outperforms the whole block.",
  caption: "Brickell looks \u201cstable\u201d in the aggregate. Zoom in and the picture splits: specific high-end towers are quietly outperforming the broader neighborhood number.\n\nThat gap — between the area average and the standout building — is exactly where value (or risk) hides.\n\nNever buy the neighborhood. Buy the building. " + CTA.intro,
  tags: TAGS.base + " #Brickell #MiamiCondos " + TAGS.market
}, {
  n: 8,
  date: "Thu · Jun 5",
  week: 2,
  pillar: "The Neighborhood Map",
  type: "Carousel",
  dir: "Mixed",
  mode: "Teach",
  slides: [{
    template: "hook",
    eyebrow: "The Map · 01",
    display: "Three\nMarkets,\nOne ZIP\nApart",
    small: true,
    body: "The coast isn't one temperature. Here are the three."
  }, {
    template: "cinematic",
    image: IMG.coast,
    eyebrow: "Softening",
    headline: "Edgewater ·\nAventura ·\nSunny Isles",
    small: true,
    sub: "Correcting. More inventory, more room to negotiate.",
    footR: "Group 01"
  }, {
    template: "cinematic",
    image: IMG.skyline,
    eyebrow: "Stable",
    headline: "Brickell ·\nSouth of Fifth ·\nBal Harbour",
    small: true,
    sub: "Holding — the right building outperforms the area.",
    footR: "Group 02"
  }, {
    template: "cinematic",
    image: IMG.waterfront,
    eyebrow: "Rising",
    headline: "The Grove ·\nGables ·\nPinecrest",
    small: true,
    sub: "Leading. Quality is setting the price.",
    footR: "Group 03"
  }, {
    template: "hook",
    eyebrow: "The Takeaway · 05",
    display: "One coast.\nThree\ndifferent\nrooms.",
    small: true,
    body: "Know which room you're standing in before you make an offer. " + CTA.briefing,
    footR: "By request"
  }],
  caption: "Three markets, one ZIP apart. \u2192\n\nSoftening, stable, and rising neighborhoods can sit minutes from each other — and behave nothing alike. Treat them the same and you'll overpay in one and miss the window in another.\n\nSwipe through the map, then save it. " + CTA.picture,
  tags: TAGS.base + " " + TAGS.hood
}, {
  n: 9,
  date: "Fri · Jun 6",
  week: 2,
  pillar: "Positioning",
  type: "Quote",
  dir: "C · Editorial",
  mode: "Promote",
  template: "quote",
  eyebrow: "Advisor's Note",
  small: true,
  quote: "The market doesn't have one temperature. It has three different rooms — and I know which one you're standing in.",
  tagRight: "Local Authority",
  caption: "The single biggest mistake I see? Treating \u201cthe Miami market\u201d as one thing.\n\nMy job is to tell you exactly which room you're in — softening, stable, or rising — before you write an offer. " + CTA.quiet,
  tags: TAGS.base + " " + TAGS.market
}, {
  n: 10,
  date: "Sat · Jun 7",
  week: 2,
  pillar: "The Neighborhood Map",
  type: "Spotlight",
  dir: "A · Cinematic",
  mode: "Promote",
  template: "cinematic",
  image: IMG.coast,
  eyebrow: "Neighborhood · Rising",
  dateTag: "Jun 7",
  headline: "Palm Beach\n& Fort\nLauderdale",
  small: true,
  sub: "The coast's momentum isn't only Miami. The Gold Coast is rising on its own terms.",
  footR: "Broward · Palm Beach",
  caption: "Miami gets the headlines, but the Gold Coast is writing its own story.\n\nFort Lauderdale and Palm Beach are firmly in the rising group — drawing relocation buyers who want waterfront, space, and a quieter kind of luxury.\n\nIf your search stops at the county line, you're missing some of the best value on the coast. " + CTA.picture,
  tags: TAGS.base + " #FortLauderdale #PalmBeach #WaterfrontHomes"
}, /* ===================== WEEK 3 — THE GRANULAR VIEW ===================== */
{
  n: 11,
  date: "Sun · Jun 8",
  week: 3,
  pillar: "The Granular View",
  type: "Hook",
  dir: "A · Cinematic",
  mode: "Teach",
  template: "cinematic",
  image: IMG.waterfront,
  eyebrow: "The Granular View",
  dateTag: "Jun 8",
  headline: "The Headline\nNumber Is\nLying to You",
  small: true,
  sub: "Citywide averages can't price a single home. The truth lives in the details.",
  footR: "Why reports mislead",
  caption: "\u201cMiami prices are up 8%.\u201d Okay — but you're not buying Miami. You're buying one home.\n\nGeneralized reports are built on averages, and averages quietly blend a softening tower with a record-setting penthouse. For a real value decision, the headline is almost useless.\n\nThis week: how to actually price a home. " + CTA.picture,
  tags: TAGS.base + " " + TAGS.market
}, {
  n: 12,
  date: "Mon · Jun 9",
  week: 3,
  pillar: "The Granular View",
  type: "Stat",
  dir: "A · Cinematic",
  mode: "Teach",
  template: "cinematic",
  image: IMG.waterfront,
  eyebrow: "The Metric",
  dateTag: "Jun 9",
  big: "$/SF",
  sub: "The one number that separates genuine luxury value from overreaching inventory.",
  footR: "Dollar per square foot",
  caption: "If I could only keep one number, it's this one: dollar-per-square-foot.\n\nNot list price. Not the neighborhood average. $/SF — measured against truly comparable homes — is what exposes whether you're looking at real luxury value or overreaching inventory wearing a luxury price.\n\nSave this before your next showing. " + CTA.briefing,
  tags: TAGS.base + " #RealEstateTips " + TAGS.market
}, {
  n: 13,
  date: "Tue · Jun 10",
  week: 3,
  pillar: "The Granular View",
  type: "Carousel",
  dir: "Mixed",
  mode: "Teach",
  slides: [{
    template: "hook",
    eyebrow: "The Granular View · 01",
    display: "How I\nActually\nValue a\nHome",
    small: true,
    body: "Three things I look at before the list price."
  }, {
    template: "data",
    eyebrow: "The Granular View",
    secnum: "02",
    head: "01 · Dollar per\nsquare foot",
    headSm: true,
    body: "What comparable homes truly trade for, foot by foot — not list price, not the neighborhood blur."
  }, {
    template: "data",
    eyebrow: "The Granular View",
    secnum: "03",
    head: "02 · The building\nitself",
    headSm: true,
    body: "Two units, same address, very different value. Line, floor, view, finish, HOA health — all of it moves the number.",
    tealChip: true
  }, {
    template: "data",
    eyebrow: "The Granular View",
    secnum: "04",
    head: "03 · Real comps,\nnot the MLS blur",
    headSm: true,
    body: "Closed sales, current competition, and the quiet off-market trades that never hit a portal."
  }, {
    template: "hook",
    eyebrow: "The Takeaway · 05",
    display: "Granular\nbeats\ngeneral.",
    small: true,
    body: "Every time. " + CTA.briefing,
    footR: "By request"
  }],
  caption: "How I actually value a home (it's not the Zestimate). \u2192\n\n1\ufe0f $/SF against real comparables\n2\ufe0f The building itself — line, floor, view, HOA\n3\ufe0f Real comps, including off-market\n\nThis is the work that generalized reports can't do for you. Swipe, save, share with anyone about to make an offer. " + CTA.picture,
  tags: TAGS.base + " #RealEstateAdvisor #HomeBuyingTips " + TAGS.market
}, {
  n: 14,
  date: "Wed · Jun 11",
  week: 3,
  pillar: "The Granular View",
  type: "Spotlight",
  dir: "C · Editorial",
  mode: "Teach",
  template: "spotlight",
  image: IMG.estate,
  eyebrow: "Building vs. Area",
  title: "Building over ZIP.",
  body: "A softening neighborhood can still hold a standout home. Granular data is how you find it.",
  caption: "A \u201csoftening\u201d ZIP code can still contain the best buy on the block — and a \u201crising\u201d one can hide an overpriced trap.\n\nThe area average is a starting point, never the answer. The home, the building, the specific line — that's the decision.\n\nThis is the entire case for granular analysis. " + CTA.intro,
  tags: TAGS.base + " " + TAGS.market
}, {
  n: 15,
  date: "Thu · Jun 12",
  week: 3,
  pillar: "Positioning",
  type: "Quote",
  dir: "C · Editorial",
  mode: "Promote",
  template: "quote",
  eyebrow: "Advisor's Note",
  quote: "Averages describe a city. They never describe your home.",
  tagRight: "The Granular View",
  caption: "Worth repeating: an average is a story about thousands of homes. It says nothing about yours.\n\nBring me the address and I'll tell you the real story. " + CTA.quiet,
  tags: TAGS.base + " " + TAGS.market
}, {
  n: 16,
  date: "Fri · Jun 13",
  week: 3,
  pillar: "The Neighborhood Map",
  type: "Spotlight",
  dir: "A · Cinematic",
  mode: "Promote",
  template: "cinematic",
  image: IMG.estate,
  eyebrow: "Neighborhoods · Rising",
  dateTag: "Jun 13",
  headline: "Coral Gables\n& Pinecrest",
  small: true,
  sub: "Space, canopy, and quality — why families keep choosing the southern suburbs.",
  footR: "Gables · Pinecrest",
  caption: "Coral Gables and Pinecrest sit firmly in the rising group, and the reason is simple: they offer what the towers can't — space, mature canopy, privacy, and a quality of build that holds value.\n\nFor relocation families, this is the sweet spot. Demand here isn't slowing down. " + CTA.picture,
  tags: TAGS.base + " #CoralGables #Pinecrest #LuxuryLiving"
}, {
  n: 17,
  date: "Sat · Jun 14",
  week: 3,
  pillar: "Positioning",
  type: "Promo",
  dir: "C · Editorial",
  mode: "Promote",
  template: "hook",
  eyebrow: "Private Representation",
  display: "A Quieter\nWay to Buy",
  body: "We advise a small number of clients on the coast's most considered homes — quietly, and by introduction.",
  footR: "By request",
  caption: "Not everyone wants their search splashed across a portal.\n\nI work with a small number of buyers and sellers on South Florida's most considered homes — including off-market opportunities that never go public.\n\nIf that's the kind of process you're after, let's talk. " + CTA.intro,
  tags: TAGS.base + " #OffMarket #LuxuryRealEstate #PrivateRepresentation"
}, /* ===================== WEEK 4 — THE NEW STANDARD ===================== */
{
  n: 18,
  date: "Sun · Jun 15",
  week: 4,
  pillar: "The New Standard",
  type: "Hook",
  dir: "A · Cinematic",
  mode: "Teach",
  template: "cinematic",
  image: IMG.estate,
  eyebrow: "The Outlook",
  dateTag: "Jun 15",
  headline: "The Bar\nHas Been\nRaised",
  sub: "Ultra-luxury quality keeps climbing. The new standard is quickly becoming the baseline.",
  footR: "South Florida",
  caption: "The last few years didn't just move prices — they moved expectations.\n\nDesign, finish, architecture, true waterfront: what used to be exceptional is now the entry point at the top of the market. The bar has been raised, and it isn't coming back down.\n\nThis week: what that means for buyers and sellers. " + CTA.picture,
  tags: TAGS.base + " " + TAGS.market
}, {
  n: 19,
  date: "Mon · Jun 16",
  week: 4,
  pillar: "The New Standard",
  type: "Insight",
  dir: "B · Data Block",
  mode: "Teach",
  template: "data",
  eyebrow: "The Outlook",
  secnum: "\u2014",
  head: "Quality is the\nnew currency.",
  headSm: true,
  body: "The last three to four years reset the definition of luxury. Finish, design and provenance now command the premium — and the buyers who can, are paying it.",
  footR: "Ultra-luxury",
  caption: "In today's market, quality isn't a nice-to-have — it's the currency.\n\nThe price growth of the last 3\u20134 years has been concentrated where the product is genuinely exceptional. Provenance, architecture, finish: that's what's commanding the premium, and demand for it shows no sign of cooling. " + CTA.briefing,
  tags: TAGS.base + " #LuxuryMarket #UltraLuxury " + TAGS.market
}, {
  n: 20,
  date: "Tue · Jun 17",
  week: 4,
  pillar: "The New Standard",
  type: "Carousel",
  dir: "Mixed",
  mode: "Teach",
  slides: [{
    template: "hook",
    eyebrow: "The New Standard · 01",
    display: "What\n\u2018Left\nBehind\u2019\nLooks Like",
    small: true,
    body: "The market is splitting into two piles. Know which one you own."
  }, {
    template: "data",
    eyebrow: "Raised the Bar",
    secnum: "02",
    head: "Trades quickly.\nAt a premium.",
    headSm: true,
    body: "Turnkey design, real architecture, true waterfront, integrated systems. Quality buyers compete for these."
  }, {
    template: "data",
    eyebrow: "Left Behind",
    secnum: "03",
    head: "Sits. Then\ncuts.",
    headSm: true,
    body: "Dated finishes, awkward layouts, deferred maintenance — priced like it's still 2021. The market quietly moves on.",
    tealChip: true
  }, {
    template: "hook",
    eyebrow: "The Takeaway · 04",
    display: "Meet the\nstandard,\nor meet the\nreality.",
    small: true,
    body: "Renovate to today's bar, or price to today's truth. " + CTA.briefing,
    footR: "By request"
  }],
  caption: "The market is sorting homes into two piles. \u2192\n\nPile one — turnkey, designed, genuinely special — trades fast and at a premium.\nPile two — dated and priced for a market that's gone — sits, then cuts.\n\nIf you're selling, this swipe is the most important thing you'll read this month. " + CTA.picture,
  tags: TAGS.base + " #HomeSelling #LuxuryMarket " + TAGS.market
}, {
  n: 21,
  date: "Wed · Jun 18",
  week: 4,
  pillar: "The New Standard",
  type: "Insight",
  dir: "B · Data Block",
  mode: "Teach",
  template: "data",
  eyebrow: "The Last Four Years",
  secnum: "\u2014",
  head: "Shocking? Yes.\nOver? No.",
  headSm: true,
  body: "Price increases over the last three to four years surprised even seasoned buyers. For ultra-luxury quality, the trend is expected to continue. The bar keeps moving up.",
  footR: "2026 outlook",
  caption: "Yes, the price growth of the last 3\u20134 years has been genuinely surprising — even to people who watch this market closely.\n\nBut \u201cshocking\u201d isn't the same as \u201cover.\u201d For true ultra-luxury quality, the expectation is that the trend continues. The standard rises, and the homes that meet it keep their footing. " + CTA.picture,
  tags: TAGS.base + " #MarketOutlook " + TAGS.market
}, {
  n: 22,
  date: "Thu · Jun 19",
  week: 4,
  pillar: "The New Standard",
  type: "Spotlight",
  dir: "A · Cinematic",
  mode: "Teach",
  template: "cinematic",
  image: IMG.waterfront,
  eyebrow: "What Sets the Price",
  dateTag: "Jun 19",
  headline: "Waterfront,\nDone Right",
  small: true,
  sub: "Protected dockage, real frontage, the light at dusk. The details quality buyers won't compromise.",
  footR: "Genuine value",
  caption: "Not all \u201cwaterfront\u201d is created equal. Protected dockage, true frontage, the right orientation, the light at the end of the day — these are the details that separate a premium from a markup.\n\nQuality buyers know the difference. So should your pricing. " + CTA.quiet,
  tags: TAGS.base + " #WaterfrontHomes #LuxuryLiving " + TAGS.market
}, {
  n: 23,
  date: "Fri · Jun 20",
  week: 4,
  pillar: "Positioning",
  type: "Quote",
  dir: "C · Editorial",
  mode: "Promote",
  template: "quote",
  eyebrow: "Advisor's Note",
  quote: "The price of quality went up. The cost of ignoring it went up more.",
  tagRight: "The New Standard",
  caption: "A line for both sides of the deal.\n\nBuyers: paying for quality is rarely the mistake. Sellers: pretending the standard hasn't moved is. " + CTA.intro,
  tags: TAGS.base + " " + TAGS.market
}, {
  n: 24,
  date: "Sat · Jun 21",
  week: 4,
  pillar: "Positioning",
  type: "Promo",
  dir: "C · Editorial",
  mode: "Promote",
  template: "spotlight",
  image: IMG.portrait,
  eyebrow: "The Advisor",
  title: "Miguel Perez",
  body: "Boutique representation across South Florida.",
  footR: "@southfloridarealest",
  caption: "A quick hello for the new faces here this month \u2014 I'm Miguel.\n\nI advise a focused group of buyers and sellers on South Florida's most considered homes, from Brickell to the Gold Coast. No volume game, no hype — just granular work and discretion.\n\nIf the way I read this market resonates, let's start a conversation. " + CTA.quiet,
  tags: TAGS.base + " #MiamiRealtor #RealEstateAdvisor #PrivateRepresentation"
}, /* ===================== WEEK 5 — THE ADVISORY EDGE / CTA ===================== */
{
  n: 25,
  date: "Sun · Jun 22",
  week: 5,
  pillar: "The Advisory Edge",
  type: "Insight",
  dir: "B · Data Block",
  mode: "Promote",
  template: "data",
  eyebrow: "Why an Advisor",
  secnum: "\u2014",
  head: "A report can't\nrepresent you.",
  headSm: true,
  body: "Generalized market reports inform. They don't negotiate, vet a building, read an off-market signal, or tell you when to walk. That gap is the entire job.",
  footR: "The advisory edge",
  caption: "Every insight I've shared this month points to the same conclusion: generalized reports aren't enough for a high-level decision.\n\nA report won't negotiate for you, vet the building, surface an off-market option, or tell you when the right move is to walk away. That's not data \u2014 that's representation. " + CTA.briefing,
  tags: TAGS.base + " #RealEstateAdvisor " + TAGS.market
}, {
  n: 26,
  date: "Mon · Jun 23",
  week: 5,
  pillar: "The Neighborhood Map",
  type: "Spotlight",
  dir: "A · Cinematic",
  mode: "Promote",
  template: "cinematic",
  image: IMG.skyline,
  eyebrow: "Neighborhoods",
  dateTag: "Jun 23",
  headline: "South of\nFifth &\nKendall",
  small: true,
  sub: "Two ends of the spectrum — scarcity at the tip of the Beach, space and value inland.",
  footR: "SoFi · Kendall",
  caption: "Two neighborhoods, two completely different value stories.\n\nSouth of Fifth: scarcity, walkability, and some of the most resilient pricing on the Beach. Kendall: space, value, and a rising profile for buyers who want more home per dollar.\n\nDifferent goals, different maps. Both worth knowing. " + CTA.picture,
  tags: TAGS.base + " #SouthOfFifth #Kendall " + TAGS.hood
}, {
  n: 27,
  date: "Tue · Jun 24",
  week: 5,
  pillar: "The Advisory Edge",
  type: "Carousel",
  dir: "Mixed",
  mode: "Teach",
  slides: [{
    template: "hook",
    eyebrow: "The Recap · 01",
    display: "How to\nRead a\nMarket Like\nan Advisor",
    small: true,
    body: "Everything from this month, in four moves."
  }, {
    template: "data",
    eyebrow: "Move 01",
    secnum: "02",
    head: "It's not one\nmarket.",
    headSm: true,
    body: "Traditional buyers ride the cycle; luxury relocation is insulated. Know which economy you're in."
  }, {
    template: "data",
    eyebrow: "Move 02",
    secnum: "03",
    head: "Know the\nneighborhood's\nphase.",
    headSm: true,
    body: "Softening, stable, or rising. Three different rooms, minutes apart.",
    tealChip: true
  }, {
    template: "data",
    eyebrow: "Move 03",
    secnum: "04",
    head: "Go granular.",
    headSm: true,
    body: "$/SF, the specific building, real comps. Averages won't price your home."
  }, {
    template: "hook",
    eyebrow: "Move 04 · 05",
    display: "Respect\nthe raised\nbar.",
    small: true,
    body: "Quality is the currency now. Meet the standard or price to reality. " + CTA.briefing,
    footR: "By request"
  }],
  caption: "The whole month in one post: how to read this market like an advisor. \u2192\n\n1\ufe0f It's two markets, not one\n2\ufe0f Know your neighborhood's phase\n3\ufe0f Go granular ($/SF + the building)\n4\ufe0f Respect the raised bar\n\nSave this one. It's the playbook. " + CTA.picture,
  tags: TAGS.base + " " + TAGS.market + " #RealEstateTips"
}, {
  n: 28,
  date: "Wed · Jun 25",
  week: 5,
  pillar: "Positioning",
  type: "Quote",
  dir: "C · Editorial",
  mode: "Promote",
  template: "quote",
  eyebrow: "Advisor's Note",
  small: true,
  quote: "Good advice isn't a forecast. It's knowing which door to open, and exactly when.",
  tagRight: "Representation",
  caption: "I won't pretend to predict the market to the decimal. What I will do is tell you which opportunity is real, which building holds, and when to move.\n\nThat's the job. " + CTA.quiet,
  tags: TAGS.base + " " + TAGS.market
}, {
  n: 29,
  date: "Thu · Jun 26",
  week: 5,
  pillar: "The Advisory Edge",
  type: "Promo",
  dir: "A · Cinematic",
  mode: "Promote",
  template: "cinematic",
  image: IMG.waterfront,
  eyebrow: "By Request",
  dateTag: "Jun 26",
  headline: "A Private\nMarket\nBriefing",
  small: true,
  sub: "Thinking about a move on the coast? Let's start with the building, not the headline.",
  footR: "DM \u201cBRIEFING\u201d",
  caption: "If this month has you thinking about buying or selling on the coast, here's a quiet next step: a private market briefing.\n\nNo pressure, no pitch \u2014 just a granular look at your specific situation, building, or target. " + CTA.briefing,
  tags: TAGS.base + " #MiamiRealEstate #PrivateRepresentation " + TAGS.market
}, {
  n: 30,
  date: "Fri · Jun 27",
  week: 5,
  pillar: "The Granular View",
  type: "Insight",
  dir: "B · Data Block",
  mode: "Teach",
  template: "data",
  eyebrow: "Building Performance",
  secnum: "\u2014",
  head: "One building can\nbeat its whole\nneighborhood.",
  headSm: true,
  body: "In Bal Harbour and Surfside, specific towers consistently outperform the broader area. The address is only the beginning of the story.",
  footR: "Bal Harbour · Surfside",
  caption: "Proof that the building matters more than the map: in Bal Harbour and Surfside, individual towers routinely outperform the neighborhood average.\n\nSame ZIP, very different outcomes. This is why I track buildings, not just areas \u2014 and why a broad report would steer you wrong. " + CTA.intro,
  tags: TAGS.base + " #BalHarbour #Surfside " + TAGS.market
}, {
  n: 31,
  date: "Sat · Jun 28",
  week: 5,
  pillar: "Positioning",
  type: "Quote",
  dir: "C · Editorial",
  mode: "Promote",
  template: "quote",
  eyebrow: "Advisor's Note",
  small: true,
  quote: "You're not buying a market. You're buying one home, in one building, on one street.",
  tagRight: "The Granular View",
  caption: "The most important reframe I can offer: forget \u201cthe market.\u201d You will own one specific home.\n\nGet that one right, and the headlines stop mattering. " + CTA.quiet,
  tags: TAGS.base + " " + TAGS.market
}, {
  n: 32,
  date: "Sun · Jun 29",
  week: 5,
  pillar: "The Advisory Edge",
  type: "Insight",
  dir: "B · Data Block",
  mode: "Teach",
  template: "data",
  eyebrow: "For Buyers & Sellers",
  secnum: "\u2014",
  head: "The takeaway\nfor mid-year.",
  headSm: true,
  body: "Buyers: softening means leverage \u2014 if you know exactly where. Sellers: meet the new standard, or meet the new reality. Both come down to granular truth.",
  footR: "Mid-year · 2026",
  caption: "Where we stand at mid-year, in two sentences:\n\nBuyers \u2014 the softening pockets are real leverage, but only if you know which building and which price. Sellers \u2014 the bar has moved; meet it with quality or meet it with price.\n\nEither way, the decision is granular. " + CTA.picture,
  tags: TAGS.base + " #MarketUpdate " + TAGS.market
}, {
  n: 33,
  date: "Mon · Jun 30",
  week: 5,
  pillar: "Positioning",
  type: "Promo",
  dir: "A · Cinematic",
  mode: "Promote",
  template: "cinematic",
  image: IMG.estate,
  eyebrow: "Let's Talk",
  dateTag: "Jun 30",
  headline: "Know the\nCoast,\nIntimately",
  sub: "A month of the market in one idea: the details decide everything. When you're ready, so am I.",
  footR: "@southfloridarealest",
  caption: "That's a month. If there's one thing to take from it: on this coast, the details decide everything \u2014 the economy you're in, the neighborhood's phase, the specific building, the standard it meets.\n\nThat's the work I do for a small number of clients. When you're ready for that level of attention, reach out. " + CTA.quiet,
  tags: TAGS.base + " #MiamiRealEstate #LuxuryRealEstate #PrivateRepresentation"
}];
window.SFA_CONTENT = C;
})(); } catch (e) { __ds_ns.__errors.push({ path: "May Social/content.jsx", error: String((e && e.message) || e) }); }

// May Social/design-canvas.jsx
try { (() => {
/* BEGIN USAGE */
// DesignCanvas.jsx — Figma-ish design canvas wrapper
// Warm gray grid bg + Sections + Artboards + PostIt notes.
// Exports (to window): DesignCanvas, DCSection, DCArtboard, DCPostIt.
// Artboards are reorderable (grip-drag), deletable, labels/titles are
// inline-editable, and any artboard can be opened in a fullscreen focus
// overlay (←/→/Esc). State persists to a .design-canvas.state.json sidecar
// via the host bridge. No assets, no deps.
//
// Usage:
//   <DesignCanvas>
//     <DCSection id="onboarding" title="Onboarding" subtitle="First-run variants">
//       <DCArtboard id="a" label="A · Dusk" width={260} height={480}>…</DCArtboard>
//       <DCArtboard id="b" label="B · Minimal" width={260} height={480}>…</DCArtboard>
//     </DCSection>
//   </DesignCanvas>
//
// Artboards are static design frames, not scroll regions — never use
// height: 100% + overflow: auto/scroll on inner elements; size each artboard
// to fit its content (explicit pixel height, or let it grow).
/* END USAGE */

const DC = {
  bg: '#f0eee9',
  grid: 'rgba(0,0,0,0.06)',
  label: 'rgba(60,50,40,0.7)',
  title: 'rgba(40,30,20,0.85)',
  subtitle: 'rgba(60,50,40,0.6)',
  postitBg: '#fef4a8',
  postitText: '#5a4a2a',
  font: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif'
};

// One-time CSS injection (classes are dc-prefixed so they don't collide with
// the hosted design's own styles).
if (typeof document !== 'undefined' && !document.getElementById('dc-styles')) {
  const s = document.createElement('style');
  s.id = 'dc-styles';
  s.textContent = ['.dc-editable{cursor:text;outline:none;white-space:nowrap;border-radius:3px;padding:0 2px;margin:0 -2px}', '.dc-editable:focus{background:#fff;box-shadow:0 0 0 1.5px #c96442}', '[data-dc-slot]{transition:transform .18s cubic-bezier(.2,.7,.3,1)}', '[data-dc-slot].dc-dragging{transition:none;z-index:10;pointer-events:none}', '[data-dc-slot].dc-dragging .dc-card{box-shadow:0 12px 40px rgba(0,0,0,.25),0 0 0 2px #c96442;transform:scale(1.02)}',
  // isolation:isolate contains artboard content's z-indexes so a
  // z-indexed child (sticky navbar etc.) can't paint over .dc-header or
  // the .dc-menu popover that drops into the top of the card.
  '.dc-card{isolation:isolate;transition:box-shadow .15s,transform .15s}', '.dc-card *{scrollbar-width:none}', '.dc-card *::-webkit-scrollbar{display:none}',
  // Per-artboard header: grip + label on the left, delete/expand on the
  // right. Single flex row; when the artboard's on-screen width is too
  // narrow for both the label yields (ellipsis, then hidden entirely below
  // ~4ch via the container query) and the buttons stay on the row.
  '.dc-header{position:absolute;bottom:100%;left:-4px;margin-bottom:calc(4px * var(--dc-inv-zoom,1));z-index:2;', '  display:flex;align-items:center;container-type:inline-size}', '.dc-labelrow{display:flex;align-items:center;gap:4px;height:24px;flex:1 1 auto;min-width:0}', '.dc-grip{flex:0 0 auto;cursor:grab;display:flex;align-items:center;padding:5px 4px;border-radius:4px;transition:background .12s,opacity .12s}', '.dc-grip:hover{background:rgba(0,0,0,.08)}', '.dc-grip:active{cursor:grabbing}', '.dc-labeltext{flex:1 1 auto;min-width:0;cursor:pointer;border-radius:4px;padding:3px 6px;', '  display:flex;align-items:center;transition:background .12s;overflow:hidden}',
  // Below ~4ch of label room: hide the label entirely, and drop the grip to
  // hover-only (same reveal rule as .dc-btns) so a narrow header is clean
  // until the card is moused.
  '@container (max-width: 110px){', '  .dc-labeltext{display:none}', '  .dc-grip{opacity:0}', '  [data-dc-slot]:hover .dc-grip{opacity:1}', '}', '.dc-labeltext:hover{background:rgba(0,0,0,.05)}', '.dc-labeltext .dc-editable{overflow:hidden;text-overflow:ellipsis;max-width:100%}', '.dc-labeltext .dc-editable:focus{overflow:visible;text-overflow:clip}', '.dc-btns{flex:0 0 auto;margin-left:auto;display:flex;gap:2px;opacity:0;transition:opacity .12s}', '[data-dc-slot]:hover .dc-btns,.dc-btns:has(.dc-menu){opacity:1}', '.dc-expand,.dc-kebab{width:22px;height:22px;border-radius:5px;border:none;cursor:pointer;padding:0;', '  background:transparent;color:rgba(60,50,40,.7);display:flex;align-items:center;justify-content:center;', '  font:inherit;transition:background .12s,color .12s}', '.dc-expand:hover,.dc-kebab:hover{background:rgba(0,0,0,.06);color:#2a251f}',
  // Slot hosting an open menu floats above later siblings (which otherwise
  // paint on top — same z-index:auto, later DOM order) so the popup isn't
  // clipped by the next card.
  '[data-dc-slot]:has(.dc-menu){z-index:10}', '.dc-menu{position:absolute;top:100%;right:0;margin-top:4px;background:#fff;border-radius:8px;', '  box-shadow:0 8px 28px rgba(0,0,0,.18),0 0 0 1px rgba(0,0,0,.05);padding:4px;min-width:160px;z-index:10}', '.dc-menu button{display:block;width:100%;padding:7px 10px;border:0;background:transparent;', '  border-radius:5px;font-family:inherit;font-size:13px;font-weight:500;line-height:1.2;', '  color:#29261b;cursor:pointer;text-align:left;transition:background .12s;white-space:nowrap}', '.dc-menu button:hover{background:rgba(0,0,0,.05)}', '.dc-menu hr{border:0;border-top:1px solid rgba(0,0,0,.08);margin:4px 2px}', '.dc-menu .dc-danger{color:#c96442}', '.dc-menu .dc-danger:hover{background:rgba(201,100,66,.1)}',
  // Chrome (titles / labels / buttons) counter-scales against the viewport
  // zoom so it stays a constant on-screen size. --dc-inv-zoom is set by
  // DCViewport on every transform update and inherits to all descendants —
  // any overlay inside the world (e.g. a TweaksPanel on an artboard) can use
  // it the same way.
  //
  // The header uses transform:scale (out-of-flow, so layout impact doesn't
  // matter) with its world-space width set to card-width / inv-zoom so that
  // after counter-scaling its on-screen width exactly matches the card's —
  // that's what lets the container query + text-overflow behave against the
  // card's visible edge at every zoom level.
  //
  // The section head uses CSS zoom instead of transform so its layout box
  // grows with the counter-scale, pushing the card row down — otherwise the
  // constant-screen-size title would overflow into the (shrinking) world-
  // space gap and overlap the artboard headers at low zoom.
  '.dc-header{width:calc((100% + 4px) / var(--dc-inv-zoom,1));', '  transform:scale(var(--dc-inv-zoom,1));transform-origin:bottom left}', '.dc-sectionhead{zoom:var(--dc-inv-zoom,1)}'].join('\n');
  document.head.appendChild(s);
}
const DCCtx = React.createContext(null);

// Recursively unwrap React.Fragment so <>…</> grouping doesn't hide
// DCSection/DCArtboard children from the type-based walks below.
function dcFlatten(children) {
  const out = [];
  React.Children.forEach(children, c => {
    if (c && c.type === React.Fragment) out.push(...dcFlatten(c.props.children));else out.push(c);
  });
  return out;
}

// ─────────────────────────────────────────────────────────────
// DesignCanvas — stateful wrapper around the pan/zoom viewport.
// Owns runtime state (per-section order, renamed titles/labels, hidden
// artboards, focused artboard). Order/titles/labels/hidden persist to a
// .design-canvas.state.json
// sidecar next to the HTML. Reads go via plain fetch() so the saved
// arrangement is visible anywhere the HTML + sidecar are served together
// (omelette preview, direct link, downloaded zip). Writes go through the
// host's window.omelette bridge — editing requires the omelette runtime.
// Focus is ephemeral.
// ─────────────────────────────────────────────────────────────
const DC_STATE_FILE = '.design-canvas.state.json';
function DesignCanvas({
  children,
  minScale,
  maxScale,
  style
}) {
  const [state, setState] = React.useState({
    sections: {},
    focus: null
  });
  // Hold rendering until the sidecar read settles so the saved order/titles
  // appear on first paint (no source-order flash). didRead gates writes until
  // the read settles so the empty initial state can't clobber a slow read;
  // skipNextWrite suppresses the one echo-write that would otherwise follow
  // hydration.
  const [ready, setReady] = React.useState(false);
  const didRead = React.useRef(false);
  const skipNextWrite = React.useRef(false);
  React.useEffect(() => {
    let off = false;
    fetch('./' + DC_STATE_FILE).then(r => r.ok ? r.json() : null).then(saved => {
      if (off || !saved || !saved.sections) return;
      skipNextWrite.current = true;
      setState(s => ({
        ...s,
        sections: saved.sections
      }));
    }).catch(() => {}).finally(() => {
      didRead.current = true;
      if (!off) setReady(true);
    });
    const t = setTimeout(() => {
      if (!off) setReady(true);
    }, 150);
    return () => {
      off = true;
      clearTimeout(t);
    };
  }, []);
  React.useEffect(() => {
    if (!didRead.current) return;
    if (skipNextWrite.current) {
      skipNextWrite.current = false;
      return;
    }
    const t = setTimeout(() => {
      window.omelette?.writeFile(DC_STATE_FILE, JSON.stringify({
        sections: state.sections
      })).catch(() => {});
    }, 250);
    return () => clearTimeout(t);
  }, [state.sections]);

  // Build registries synchronously from children so FocusOverlay can read
  // them in the same render. Fragments are flattened; wrapping in other
  // elements still opts out of focus/reorder.
  const registry = {}; // slotId -> { sectionId, artboard }
  const sectionMeta = {}; // sectionId -> { title, subtitle, slotIds[] }
  const sectionOrder = [];
  dcFlatten(children).forEach(sec => {
    if (!sec || sec.type !== DCSection) return;
    const sid = sec.props.id ?? sec.props.title;
    if (!sid) return;
    sectionOrder.push(sid);
    const persisted = state.sections[sid] || {};
    const abs = [];
    dcFlatten(sec.props.children).forEach(ab => {
      if (!ab || ab.type !== DCArtboard) return;
      const aid = ab.props.id ?? ab.props.label;
      if (aid) abs.push([aid, ab]);
    });
    // hidden is scoped to one source revision — when the agent regenerates
    // (artboard-ID set changes), prior deletes don't apply to new content.
    const srcKey = abs.map(([k]) => k).join('\x1f');
    const hidden = persisted.srcKey === srcKey ? persisted.hidden || [] : [];
    const srcIds = [];
    abs.forEach(([aid, ab]) => {
      if (hidden.includes(aid)) return;
      registry[`${sid}/${aid}`] = {
        sectionId: sid,
        artboard: ab
      };
      srcIds.push(aid);
    });
    const kept = (persisted.order || []).filter(k => srcIds.includes(k));
    sectionMeta[sid] = {
      title: persisted.title ?? sec.props.title,
      subtitle: sec.props.subtitle,
      slotIds: [...kept, ...srcIds.filter(k => !kept.includes(k))]
    };
  });
  const api = React.useMemo(() => ({
    state,
    section: id => state.sections[id] || {},
    patchSection: (id, p) => setState(s => ({
      ...s,
      sections: {
        ...s.sections,
        [id]: {
          ...s.sections[id],
          ...(typeof p === 'function' ? p(s.sections[id] || {}) : p)
        }
      }
    })),
    setFocus: slotId => setState(s => ({
      ...s,
      focus: slotId
    }))
  }), [state]);

  // Esc exits focus; any outside pointerdown commits an in-progress rename.
  React.useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') api.setFocus(null);
    };
    const onPd = e => {
      const ae = document.activeElement;
      if (ae && ae.isContentEditable && !ae.contains(e.target)) ae.blur();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPd, true);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPd, true);
    };
  }, [api]);
  return /*#__PURE__*/React.createElement(DCCtx.Provider, {
    value: api
  }, /*#__PURE__*/React.createElement(DCViewport, {
    minScale: minScale,
    maxScale: maxScale,
    style: style
  }, ready && children), state.focus && registry[state.focus] && /*#__PURE__*/React.createElement(DCFocusOverlay, {
    entry: registry[state.focus],
    sectionMeta: sectionMeta,
    sectionOrder: sectionOrder
  }));
}

// ─────────────────────────────────────────────────────────────
// DCViewport — transform-based pan/zoom (internal)
//
// Input mapping (Figma-style):
//   • trackpad pinch  → zoom   (ctrlKey wheel; Safari gesture* events)
//   • trackpad scroll → pan    (two-finger)
//   • mouse wheel     → zoom   (notched; distinguished from trackpad scroll)
//   • middle-drag / primary-drag-on-bg → pan
//
// Transform state lives in a ref and is written straight to the DOM
// (translate3d + will-change) so wheel ticks don't go through React —
// keeps pans at 60fps on dense canvases.
// ─────────────────────────────────────────────────────────────
function DCViewport({
  children,
  minScale = 0.1,
  maxScale = 8,
  style = {}
}) {
  const vpRef = React.useRef(null);
  const worldRef = React.useRef(null);
  const tf = React.useRef({
    x: 0,
    y: 0,
    scale: 1
  });
  // Persist viewport across reloads so the user lands back where they were
  // after an agent edit or browser refresh. The sandbox origin is already
  // per-project; pathname keeps multiple canvas files in one project apart.
  const tfKey = 'dc-viewport:' + location.pathname;
  const saveT = React.useRef(0);
  const lastPostedScale = React.useRef();
  const apply = React.useCallback(() => {
    const {
      x,
      y,
      scale
    } = tf.current;
    const el = worldRef.current;
    if (!el) return;
    el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
    // Exposed for zoom-invariant chrome (labels, buttons, TweaksPanel).
    el.style.setProperty('--dc-inv-zoom', String(1 / scale));
    // Keep the host toolbar's % readout in sync with the canvas scale. Pan
    // ticks leave scale unchanged — skip the cross-frame post for those.
    if (lastPostedScale.current !== scale) {
      lastPostedScale.current = scale;
      window.parent.postMessage({
        type: '__dc_zoom',
        scale
      }, '*');
    }
    clearTimeout(saveT.current);
    saveT.current = setTimeout(() => {
      try {
        localStorage.setItem(tfKey, JSON.stringify(tf.current));
      } catch {}
    }, 200);
  }, [tfKey]);
  React.useLayoutEffect(() => {
    const flush = () => {
      clearTimeout(saveT.current);
      try {
        localStorage.setItem(tfKey, JSON.stringify(tf.current));
      } catch {}
    };
    try {
      const s = JSON.parse(localStorage.getItem(tfKey) || 'null');
      if (s && Number.isFinite(s.x) && Number.isFinite(s.y) && Number.isFinite(s.scale)) {
        tf.current = {
          x: s.x,
          y: s.y,
          scale: Math.min(maxScale, Math.max(minScale, s.scale))
        };
        apply();
      }
    } catch {}
    // Flush on pagehide and unmount so a reload within the 200ms debounce
    // window doesn't drop the last pan/zoom.
    window.addEventListener('pagehide', flush);
    return () => {
      window.removeEventListener('pagehide', flush);
      flush();
    };
  }, []);
  React.useEffect(() => {
    const vp = vpRef.current;
    if (!vp) return;
    const zoomAt = (cx, cy, factor) => {
      const r = vp.getBoundingClientRect();
      const px = cx - r.left,
        py = cy - r.top;
      const t = tf.current;
      const next = Math.min(maxScale, Math.max(minScale, t.scale * factor));
      const k = next / t.scale;
      // --dc-inv-zoom consumers (.dc-sectionhead's CSS zoom, each section's
      // marginBottom) reflow on every scale change, vertically shifting the
      // world layout — so a world point mathematically pinned under the cursor
      // drifts as you zoom (content creeps up on zoom-in, down on zoom-out).
      // Anchor the DOM element under the cursor instead: record its screen Y,
      // apply the transform + --dc-inv-zoom, then cancel whatever vertical
      // drift the reflow introduced so it stays put on screen.
      let marker = null,
        markerY0 = 0;
      if (k !== 1) {
        const hit = document.elementFromPoint(cx, cy);
        marker = hit && hit.closest ? hit.closest('[data-dc-slot],[data-dc-section]') : null;
        if (marker) markerY0 = marker.getBoundingClientRect().top;
      }
      // keep the world point under the cursor fixed
      t.x = px - (px - t.x) * k;
      t.y = py - (py - t.y) * k;
      t.scale = next;
      apply();
      if (marker) {
        // A pure zoom around (cx, cy) maps screen Y → cy + (Y - cy) * k. Any
        // departure after the --dc-inv-zoom reflow is the layout drift.
        const drift = marker.getBoundingClientRect().top - (cy + (markerY0 - cy) * k);
        if (Math.abs(drift) > 0.1) {
          t.y -= drift;
          apply();
        }
      }
    };

    // Mouse-wheel vs trackpad-scroll heuristic. A physical wheel sends
    // line-mode deltas (Firefox) or large integer pixel deltas with no X
    // component (Chrome/Safari, typically multiples of 100/120). Trackpad
    // two-finger scroll sends small/fractional pixel deltas, often with
    // non-zero deltaX. ctrlKey is set by the browser for trackpad pinch.
    const isMouseWheel = e => e.deltaMode !== 0 || e.deltaX === 0 && Number.isInteger(e.deltaY) && Math.abs(e.deltaY) >= 40;
    const onWheel = e => {
      e.preventDefault();
      if (isGesturing) return; // Safari: gesture* owns the pinch — discard concurrent wheels
      if ((e.ctrlKey || e.metaKey) && !isMouseWheel(e)) {
        // trackpad pinch, or ctrl/cmd + smooth-scroll mouse. Notched
        // wheels fall through to the fixed-step branch below.
        zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.01));
      } else if (isMouseWheel(e)) {
        // notched mouse wheel — fixed-ratio step per click
        zoomAt(e.clientX, e.clientY, Math.exp(-Math.sign(e.deltaY) * 0.18));
      } else {
        // trackpad two-finger scroll — pan
        tf.current.x -= e.deltaX;
        tf.current.y -= e.deltaY;
        apply();
      }
    };

    // Safari sends native gesture* events for trackpad pinch with a smooth
    // e.scale; preferring these over the ctrl+wheel fallback gives a much
    // better feel there. No-ops on other browsers. Safari also fires
    // ctrlKey wheel events during the same pinch — isGesturing makes
    // onWheel drop those entirely so they neither zoom nor pan.
    let gsBase = 1;
    let isGesturing = false;
    const onGestureStart = e => {
      e.preventDefault();
      isGesturing = true;
      gsBase = tf.current.scale;
    };
    const onGestureChange = e => {
      e.preventDefault();
      zoomAt(e.clientX, e.clientY, gsBase * e.scale / tf.current.scale);
    };
    const onGestureEnd = e => {
      e.preventDefault();
      isGesturing = false;
    };

    // Drag-pan: middle button anywhere, or primary button on canvas
    // background (anything that isn't an artboard or an inline editor).
    let drag = null;
    const onPointerDown = e => {
      const onBg = !e.target.closest('[data-dc-slot], .dc-editable');
      if (!(e.button === 1 || e.button === 0 && onBg)) return;
      e.preventDefault();
      vp.setPointerCapture(e.pointerId);
      drag = {
        id: e.pointerId,
        lx: e.clientX,
        ly: e.clientY
      };
      vp.style.cursor = 'grabbing';
    };
    const onPointerMove = e => {
      if (!drag || e.pointerId !== drag.id) return;
      tf.current.x += e.clientX - drag.lx;
      tf.current.y += e.clientY - drag.ly;
      drag.lx = e.clientX;
      drag.ly = e.clientY;
      apply();
    };
    const onPointerUp = e => {
      if (!drag || e.pointerId !== drag.id) return;
      vp.releasePointerCapture(e.pointerId);
      drag = null;
      vp.style.cursor = '';
    };

    // Host-driven zoom (toolbar % menu). Zooms around viewport centre so the
    // visible midpoint stays fixed — matching the host's iframe-zoom feel.
    const onHostMsg = e => {
      const d = e.data;
      if (d && d.type === '__dc_set_zoom' && typeof d.scale === 'number') {
        const r = vp.getBoundingClientRect();
        zoomAt(r.left + r.width / 2, r.top + r.height / 2, d.scale / tf.current.scale);
      } else if (d && d.type === '__dc_probe') {
        // Host's [readyGen] reset asks whether a canvas is present; it
        // fires on the iframe's native 'load', which for canvases with
        // images/fonts is after our mount-time announce, so re-announce.
        // Clear the pan-tick guard so apply() re-posts the current scale
        // even if it's unchanged — the host just reset dcScale to 1.
        window.parent.postMessage({
          type: '__dc_present'
        }, '*');
        lastPostedScale.current = undefined;
        apply();
      }
    };
    window.addEventListener('message', onHostMsg);
    // Announce canvas mode so the host toolbar proxies its % control here
    // instead of scaling the iframe element (which would just shrink the
    // viewport window of an infinite canvas). The apply() that follows emits
    // the initial __dc_zoom so the toolbar % is correct before first pinch.
    // lastPostedScale reset mirrors the __dc_probe handler: the layout
    // effect's restore-path apply() may already have posted the restored
    // scale (before __dc_present), so clear the guard to re-post it in order.
    window.parent.postMessage({
      type: '__dc_present'
    }, '*');
    lastPostedScale.current = undefined;
    apply();
    vp.addEventListener('wheel', onWheel, {
      passive: false
    });
    vp.addEventListener('gesturestart', onGestureStart, {
      passive: false
    });
    vp.addEventListener('gesturechange', onGestureChange, {
      passive: false
    });
    vp.addEventListener('gestureend', onGestureEnd, {
      passive: false
    });
    vp.addEventListener('pointerdown', onPointerDown);
    vp.addEventListener('pointermove', onPointerMove);
    vp.addEventListener('pointerup', onPointerUp);
    vp.addEventListener('pointercancel', onPointerUp);
    return () => {
      window.removeEventListener('message', onHostMsg);
      vp.removeEventListener('wheel', onWheel);
      vp.removeEventListener('gesturestart', onGestureStart);
      vp.removeEventListener('gesturechange', onGestureChange);
      vp.removeEventListener('gestureend', onGestureEnd);
      vp.removeEventListener('pointerdown', onPointerDown);
      vp.removeEventListener('pointermove', onPointerMove);
      vp.removeEventListener('pointerup', onPointerUp);
      vp.removeEventListener('pointercancel', onPointerUp);
    };
  }, [apply, minScale, maxScale]);
  const gridSvg = `url("data:image/svg+xml,%3Csvg width='120' height='120' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M120 0H0v120' fill='none' stroke='${encodeURIComponent(DC.grid)}' stroke-width='1'/%3E%3C/svg%3E")`;
  return /*#__PURE__*/React.createElement("div", {
    ref: vpRef,
    className: "design-canvas",
    style: {
      height: '100vh',
      width: '100vw',
      background: DC.bg,
      overflow: 'hidden',
      overscrollBehavior: 'none',
      touchAction: 'none',
      position: 'relative',
      fontFamily: DC.font,
      boxSizing: 'border-box',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: worldRef,
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      transformOrigin: '0 0',
      willChange: 'transform',
      width: 'max-content',
      minWidth: '100%',
      minHeight: '100%',
      padding: '60px 0 80px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: -6000,
      backgroundImage: gridSvg,
      backgroundSize: '120px 120px',
      pointerEvents: 'none',
      zIndex: -1
    }
  }), children));
}

// ─────────────────────────────────────────────────────────────
// DCSection — editable title + h-row of artboards in persisted order
// ─────────────────────────────────────────────────────────────
function DCSection({
  id,
  title,
  subtitle,
  children,
  gap = 48
}) {
  const ctx = React.useContext(DCCtx);
  const sid = id ?? title;
  const all = React.Children.toArray(dcFlatten(children));
  const artboards = all.filter(c => c && c.type === DCArtboard);
  const rest = all.filter(c => !(c && c.type === DCArtboard));
  const sec = ctx && sid && ctx.section(sid) || {};
  // Must match DesignCanvas's srcKey computation exactly (it filters falsy
  // IDs), or onDelete persists a srcKey that DesignCanvas never recognizes.
  const allIds = artboards.map(a => a.props.id ?? a.props.label).filter(Boolean);
  const srcKey = allIds.join('\x1f');
  const hidden = sec.srcKey === srcKey ? sec.hidden || [] : [];
  const srcOrder = allIds.filter(k => !hidden.includes(k));
  const order = React.useMemo(() => {
    const kept = (sec.order || []).filter(k => srcOrder.includes(k));
    return [...kept, ...srcOrder.filter(k => !kept.includes(k))];
  }, [sec.order, srcOrder.join('|')]);
  const byId = Object.fromEntries(artboards.map(a => [a.props.id ?? a.props.label, a]));

  // marginBottom counter-scales so the on-screen gap between sections stays
  // constant — otherwise at low zoom the (world-space) gap collapses while
  // the screen-constant sectionhead below it doesn't, and the title reads as
  // belonging to the section above. paddingBottom below is just enough for
  // the 24px artboard-header (abs-positioned above each card) plus ~8px, so
  // the title sits tight against its own row at every zoom.
  return /*#__PURE__*/React.createElement("div", {
    "data-dc-section": sid,
    style: {
      marginBottom: 'calc(80px * var(--dc-inv-zoom, 1))',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 60px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "dc-sectionhead",
    style: {
      paddingBottom: 36
    }
  }, /*#__PURE__*/React.createElement(DCEditable, {
    tag: "div",
    value: sec.title ?? title,
    onChange: v => ctx && sid && ctx.patchSection(sid, {
      title: v
    }),
    style: {
      fontSize: 28,
      fontWeight: 600,
      color: DC.title,
      letterSpacing: -0.4,
      marginBottom: 6,
      display: 'inline-block'
    }
  }), subtitle && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      color: DC.subtitle
    }
  }, subtitle))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap,
      padding: '0 60px',
      alignItems: 'flex-start',
      width: 'max-content'
    }
  }, order.map(k => /*#__PURE__*/React.createElement(DCArtboardFrame, {
    key: k,
    sectionId: sid,
    artboard: byId[k],
    order: order,
    label: (sec.labels || {})[k] ?? byId[k].props.label,
    onRename: v => ctx && ctx.patchSection(sid, x => ({
      labels: {
        ...x.labels,
        [k]: v
      }
    })),
    onReorder: next => ctx && ctx.patchSection(sid, {
      order: next
    }),
    onDelete: () => ctx && ctx.patchSection(sid, x => ({
      hidden: [...(x.srcKey === srcKey ? x.hidden || [] : []), k],
      srcKey
    })),
    onFocus: () => ctx && ctx.setFocus(`${sid}/${k}`)
  }))), rest);
}

// DCArtboard — marker; rendered by DCArtboardFrame via DCSection.
function DCArtboard() {
  return null;
}

// Per-artboard export (kind: 'png' | 'html'). Both paths share the same
// self-contained clone: computed styles baked in, @font-face / <img> /
// inline-style background-image urls inlined as data URIs. PNG wraps the
// clone in foreignObject→canvas at 3× the artboard's natural width×height
// (same pipeline the host uses for page captures); HTML wraps it in a
// minimal standalone document. Both are independent of viewport zoom.
async function dcExport(node, w, h, name, kind) {
  try {
    await document.fonts.ready;
  } catch {}
  const toDataURL = url => fetch(url).then(r => r.blob()).then(b => new Promise(res => {
    const fr = new FileReader();
    fr.onload = () => res(fr.result);
    fr.onerror = () => res(url);
    fr.readAsDataURL(b);
  })).catch(() => url);

  // Collect @font-face rules. ss.cssRules throws SecurityError on
  // cross-origin sheets (e.g. fonts.googleapis.com) — in that case fetch
  // the CSS text directly (those endpoints send ACAO:*) and regex-extract
  // the blocks. @import and @media/@supports are walked so nested
  // @font-face rules aren't missed.
  const fontRules = [],
    pending = [],
    seen = new Set();
  const scrapeCss = href => {
    if (seen.has(href)) return;
    seen.add(href);
    pending.push(fetch(href).then(r => r.text()).then(css => {
      for (const m of css.match(/@font-face\s*{[^}]*}/g) || []) fontRules.push({
        css: m,
        base: href
      });
      for (const m of css.matchAll(/@import\s+(?:url\()?['"]?([^'")\s;]+)/g)) scrapeCss(new URL(m[1], href).href);
    }).catch(() => {}));
  };
  const walk = (rules, base) => {
    for (const r of rules) {
      if (r.type === CSSRule.FONT_FACE_RULE) fontRules.push({
        css: r.cssText,
        base
      });else if (r.type === CSSRule.IMPORT_RULE && r.styleSheet) {
        const ibase = r.styleSheet.href || base;
        try {
          walk(r.styleSheet.cssRules, ibase);
        } catch {
          scrapeCss(ibase);
        }
      } else if (r.cssRules) walk(r.cssRules, base);
    }
  };
  for (const ss of document.styleSheets) {
    const base = ss.href || location.href;
    try {
      walk(ss.cssRules, base);
    } catch {
      if (ss.href) scrapeCss(ss.href);
    }
  }
  while (pending.length) await pending.shift();
  const fontCss = (await Promise.all(fontRules.map(async rule => {
    let out = rule.css,
      m;
    const re = /url\((['"]?)([^'")]+)\1\)/g;
    while (m = re.exec(rule.css)) {
      if (m[2].indexOf('data:') === 0) continue;
      let abs;
      try {
        abs = new URL(m[2], rule.base).href;
      } catch {
        continue;
      }
      out = out.split(m[0]).join('url("' + (await toDataURL(abs)) + '")');
    }
    return out;
  }))).join('\n');
  const cloneStyled = src => {
    if (src.nodeType === 8 || src.nodeType === 1 && src.tagName === 'SCRIPT') return document.createTextNode('');
    const dst = src.cloneNode(false);
    if (src.nodeType === 1) {
      const cs = getComputedStyle(src);
      let txt = '';
      for (let i = 0; i < cs.length; i++) txt += cs[i] + ':' + cs.getPropertyValue(cs[i]) + ';';
      dst.setAttribute('style', txt + 'animation:none;transition:none;');
      if (src.tagName === 'CANVAS') try {
        const im = document.createElement('img');
        im.src = src.toDataURL();
        im.setAttribute('style', txt);
        return im;
      } catch {}
    }
    for (let c = src.firstChild; c; c = c.nextSibling) dst.appendChild(cloneStyled(c));
    return dst;
  };
  const clone = cloneStyled(node);
  clone.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml');
  // Drop the card's own shadow/radius so the export is a flush w×h rect;
  // the artboard's own background (if any) is already in the computed style.
  clone.style.boxShadow = 'none';
  clone.style.borderRadius = '0';
  const jobs = [];
  clone.querySelectorAll('img').forEach(el => {
    const s = el.getAttribute('src');
    if (s && s.indexOf('data:') !== 0) jobs.push(toDataURL(el.src).then(d => el.setAttribute('src', d)));
  });
  [clone, ...clone.querySelectorAll('*')].forEach(el => {
    const bg = el.style.backgroundImage;
    if (!bg) return;
    let m;
    const re = /url\(["']?([^"')]+)["']?\)/g;
    while (m = re.exec(bg)) {
      const tok = m[0],
        url = m[1];
      if (url.indexOf('data:') === 0) continue;
      jobs.push(toDataURL(url).then(d => {
        el.style.backgroundImage = el.style.backgroundImage.split(tok).join('url("' + d + '")');
      }));
    }
  });
  await Promise.all(jobs);
  const xml = new XMLSerializer().serializeToString(clone);
  const save = (blob, ext) => {
    if (!blob) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name + '.' + ext;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  if (kind === 'html') {
    const html = '<!doctype html><html><head><meta charset="utf-8"><title>' + name + '</title>' + (fontCss ? '<style>' + fontCss + '</style>' : '') + '</head><body style="margin:0">' + xml + '</body></html>';
    return save(new Blob([html], {
      type: 'text/html'
    }), 'html');
  }

  // PNG: the SVG's own width/height must be the output resolution — an
  // <img>-loaded SVG rasterizes at its intrinsic size, so sizing it at 1×
  // and ctx.scale()-ing up would just upscale a 1× bitmap. viewBox maps the
  // w×h foreignObject onto the px·w × px·h SVG canvas so the browser renders
  // the HTML at full resolution.
  const px = 3;
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w * px + '" height="' + h * px + '" viewBox="0 0 ' + w + ' ' + h + '"><foreignObject width="' + w + '" height="' + h + '">' + (fontCss ? '<style><![CDATA[' + fontCss + ']]></style>' : '') + xml + '</foreignObject></svg>';
  const img = new Image();
  await new Promise((res, rej) => {
    img.onload = res;
    img.onerror = () => rej(new Error('svg load failed'));
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  });
  const cv = document.createElement('canvas');
  cv.width = w * px;
  cv.height = h * px;
  cv.getContext('2d').drawImage(img, 0, 0);
  cv.toBlob(blob => save(blob, 'png'), 'image/png');
}
function DCArtboardFrame({
  sectionId,
  artboard,
  label,
  order,
  onRename,
  onReorder,
  onFocus,
  onDelete
}) {
  const {
    id: rawId,
    label: rawLabel,
    width = 260,
    height = 480,
    children,
    style = {}
  } = artboard.props;
  const id = rawId ?? rawLabel;
  const ref = React.useRef(null);
  const cardRef = React.useRef(null);
  const menuRef = React.useRef(null);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [confirming, setConfirming] = React.useState(false);

  // ⋯ menu: close on any outside pointerdown. Two-click delete lives inside
  // the menu — first click arms the row, second commits; closing disarms.
  React.useEffect(() => {
    if (!menuOpen) {
      setConfirming(false);
      return;
    }
    const off = e => {
      if (!menuRef.current || !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('pointerdown', off, true);
    return () => document.removeEventListener('pointerdown', off, true);
  }, [menuOpen]);
  const doExport = kind => {
    setMenuOpen(false);
    if (!cardRef.current) return;
    const name = String(label || id || 'artboard').replace(/[^\w\s.-]+/g, '_');
    dcExport(cardRef.current, width, height, name, kind).catch(e => console.error('[design-canvas] export failed:', e));
  };

  // Live drag-reorder: dragged card sticks to cursor; siblings slide into
  // their would-be slots in real time via transforms. DOM order only
  // changes on drop.
  const onGripDown = e => {
    e.preventDefault();
    e.stopPropagation();
    const me = ref.current;
    // translateX is applied in local (pre-scale) space but pointer deltas and
    // getBoundingClientRect().left are screen-space — divide by the viewport's
    // current scale so the dragged card tracks the cursor at any zoom level.
    const scale = me.getBoundingClientRect().width / me.offsetWidth || 1;
    const peers = Array.from(document.querySelectorAll(`[data-dc-section="${sectionId}"] [data-dc-slot]`));
    const homes = peers.map(el => ({
      el,
      id: el.dataset.dcSlot,
      x: el.getBoundingClientRect().left
    }));
    const slotXs = homes.map(h => h.x);
    const startIdx = order.indexOf(id);
    const startX = e.clientX;
    let liveOrder = order.slice();
    me.classList.add('dc-dragging');
    const layout = () => {
      for (const h of homes) {
        if (h.id === id) continue;
        const slot = liveOrder.indexOf(h.id);
        h.el.style.transform = `translateX(${(slotXs[slot] - h.x) / scale}px)`;
      }
    };
    const move = ev => {
      const dx = ev.clientX - startX;
      me.style.transform = `translateX(${dx / scale}px)`;
      const cur = homes[startIdx].x + dx;
      let nearest = 0,
        best = Infinity;
      for (let i = 0; i < slotXs.length; i++) {
        const d = Math.abs(slotXs[i] - cur);
        if (d < best) {
          best = d;
          nearest = i;
        }
      }
      if (liveOrder.indexOf(id) !== nearest) {
        liveOrder = order.filter(k => k !== id);
        liveOrder.splice(nearest, 0, id);
        layout();
      }
    };
    const up = () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
      const finalSlot = liveOrder.indexOf(id);
      me.classList.remove('dc-dragging');
      me.style.transform = `translateX(${(slotXs[finalSlot] - homes[startIdx].x) / scale}px)`;
      // After the settle transition, kill transitions + clear transforms +
      // commit the reorder in the same frame so there's no visual snap-back.
      setTimeout(() => {
        for (const h of homes) {
          h.el.style.transition = 'none';
          h.el.style.transform = '';
        }
        if (liveOrder.join('|') !== order.join('|')) onReorder(liveOrder);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          for (const h of homes) h.el.style.transition = '';
        }));
      }, 180);
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    "data-dc-slot": id,
    style: {
      position: 'relative',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "dc-header",
    "data-omelette-chrome": "",
    style: {
      color: DC.label
    },
    onPointerDown: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    className: "dc-labelrow"
  }, /*#__PURE__*/React.createElement("div", {
    className: "dc-grip",
    onPointerDown: onGripDown,
    title: "Drag to reorder"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "9",
    height: "13",
    viewBox: "0 0 9 13",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "2",
    cy: "2",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7",
    cy: "2",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "2",
    cy: "6.5",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7",
    cy: "6.5",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "2",
    cy: "11",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7",
    cy: "11",
    r: "1.1"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "dc-labeltext",
    onClick: onFocus,
    title: "Click to focus"
  }, /*#__PURE__*/React.createElement(DCEditable, {
    value: label,
    onChange: onRename,
    onClick: e => e.stopPropagation(),
    style: {
      fontSize: 15,
      fontWeight: 500,
      color: DC.label,
      lineHeight: 1
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "dc-btns"
  }, /*#__PURE__*/React.createElement("div", {
    ref: menuRef,
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "dc-kebab",
    title: "More",
    onClick: () => setMenuOpen(o => !o)
  }, /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 12 12",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "2.5",
    cy: "6",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "6",
    cy: "6",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "9.5",
    cy: "6",
    r: "1.1"
  }))), menuOpen && /*#__PURE__*/React.createElement("div", {
    className: "dc-menu",
    onPointerDown: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => doExport('png')
  }, "Download PNG"), /*#__PURE__*/React.createElement("button", {
    onClick: () => doExport('html')
  }, "Download HTML"), /*#__PURE__*/React.createElement("hr", null), /*#__PURE__*/React.createElement("button", {
    className: "dc-danger",
    onClick: () => {
      if (confirming) {
        setMenuOpen(false);
        onDelete();
      } else setConfirming(true);
    }
  }, confirming ? 'Click again to delete' : 'Delete'))), /*#__PURE__*/React.createElement("button", {
    className: "dc-expand",
    onClick: onFocus,
    title: "Focus"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 12 12",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 1h4v4M5 11H1V7M11 1L7.5 4.5M1 11l3.5-3.5"
  }))))), /*#__PURE__*/React.createElement("div", {
    ref: cardRef,
    className: "dc-card",
    style: {
      borderRadius: 2,
      boxShadow: '0 1px 3px rgba(0,0,0,.08),0 4px 16px rgba(0,0,0,.06)',
      overflow: 'hidden',
      width,
      height,
      background: '#fff',
      ...style
    }
  }, children || /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#bbb',
      fontSize: 13,
      fontFamily: DC.font
    }
  }, id)));
}

// Inline rename — commits on blur or Enter.
function DCEditable({
  value,
  onChange,
  style,
  tag = 'span',
  onClick
}) {
  const T = tag;
  return /*#__PURE__*/React.createElement(T, {
    className: "dc-editable",
    contentEditable: true,
    suppressContentEditableWarning: true,
    onClick: onClick,
    onPointerDown: e => e.stopPropagation(),
    onBlur: e => onChange && onChange(e.currentTarget.textContent),
    onKeyDown: e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        e.currentTarget.blur();
      }
    },
    style: style
  }, value);
}

// ─────────────────────────────────────────────────────────────
// Focus mode — overlay one artboard; ←/→ within section, ↑/↓ across
// sections, Esc or backdrop click to exit.
// ─────────────────────────────────────────────────────────────
function DCFocusOverlay({
  entry,
  sectionMeta,
  sectionOrder
}) {
  const ctx = React.useContext(DCCtx);
  const {
    sectionId,
    artboard
  } = entry;
  const sec = ctx.section(sectionId);
  const meta = sectionMeta[sectionId];
  const peers = meta.slotIds;
  const aid = artboard.props.id ?? artboard.props.label;
  const idx = peers.indexOf(aid);
  const secIdx = sectionOrder.indexOf(sectionId);
  const go = d => {
    const n = peers[(idx + d + peers.length) % peers.length];
    if (n) ctx.setFocus(`${sectionId}/${n}`);
  };
  const goSection = d => {
    // Sections whose artboards are all deleted have slotIds:[] — step past
    // them to the next non-empty section so ↑/↓ doesn't dead-end.
    const n = sectionOrder.length;
    for (let i = 1; i < n; i++) {
      const ns = sectionOrder[((secIdx + d * i) % n + n) % n];
      const first = sectionMeta[ns] && sectionMeta[ns].slotIds[0];
      if (first) {
        ctx.setFocus(`${ns}/${first}`);
        return;
      }
    }
  };
  React.useEffect(() => {
    const k = e => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        go(-1);
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        go(1);
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        goSection(-1);
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        goSection(1);
      }
    };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  });
  const {
    width = 260,
    height = 480,
    children
  } = artboard.props;
  const [vp, setVp] = React.useState({
    w: window.innerWidth,
    h: window.innerHeight
  });
  React.useEffect(() => {
    const r = () => setVp({
      w: window.innerWidth,
      h: window.innerHeight
    });
    window.addEventListener('resize', r);
    return () => window.removeEventListener('resize', r);
  }, []);
  const scale = Math.max(0.1, Math.min((vp.w - 200) / width, (vp.h - 260) / height, 2));
  const [ddOpen, setDd] = React.useState(false);
  const Arrow = ({
    dir,
    onClick
  }) => /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      onClick();
    },
    style: {
      position: 'absolute',
      top: '50%',
      [dir]: 28,
      transform: 'translateY(-50%)',
      border: 'none',
      background: 'rgba(255,255,255,.08)',
      color: 'rgba(255,255,255,.9)',
      width: 44,
      height: 44,
      borderRadius: 22,
      fontSize: 18,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background .15s'
    },
    onMouseEnter: e => e.currentTarget.style.background = 'rgba(255,255,255,.18)',
    onMouseLeave: e => e.currentTarget.style.background = 'rgba(255,255,255,.08)'
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 18 18",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: dir === 'left' ? 'M11 3L5 9l6 6' : 'M7 3l6 6-6 6'
  })));

  // Portal to body so position:fixed is the real viewport regardless of any
  // transform on DesignCanvas's ancestors (including the canvas zoom itself).
  return ReactDOM.createPortal(/*#__PURE__*/React.createElement("div", {
    onClick: () => ctx.setFocus(null),
    onWheel: e => e.preventDefault(),
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 100,
      background: 'rgba(24,20,16,.6)',
      backdropFilter: 'blur(14px)',
      fontFamily: DC.font,
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 72,
      display: 'flex',
      alignItems: 'flex-start',
      padding: '16px 20px 0',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setDd(o => !o),
    style: {
      border: 'none',
      background: 'transparent',
      color: '#fff',
      cursor: 'pointer',
      padding: '6px 8px',
      borderRadius: 6,
      textAlign: 'left',
      fontFamily: 'inherit'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 18,
      fontWeight: 600,
      letterSpacing: -0.3
    }
  }, meta.title), /*#__PURE__*/React.createElement("svg", {
    width: "11",
    height: "11",
    viewBox: "0 0 11 11",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    style: {
      opacity: .7
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2 4l3.5 3.5L9 4"
  }))), meta.subtitle && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontSize: 13,
      opacity: .6,
      fontWeight: 400,
      marginTop: 2
    }
  }, meta.subtitle)), ddOpen && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '100%',
      left: 0,
      marginTop: 4,
      background: '#2a251f',
      borderRadius: 8,
      boxShadow: '0 8px 32px rgba(0,0,0,.4)',
      padding: 4,
      minWidth: 200,
      zIndex: 10
    }
  }, sectionOrder.filter(sid => sectionMeta[sid].slotIds.length).map(sid => /*#__PURE__*/React.createElement("button", {
    key: sid,
    onClick: () => {
      setDd(false);
      const f = sectionMeta[sid].slotIds[0];
      if (f) ctx.setFocus(`${sid}/${f}`);
    },
    style: {
      display: 'block',
      width: '100%',
      textAlign: 'left',
      border: 'none',
      cursor: 'pointer',
      background: sid === sectionId ? 'rgba(255,255,255,.1)' : 'transparent',
      color: '#fff',
      padding: '8px 12px',
      borderRadius: 5,
      fontSize: 14,
      fontWeight: sid === sectionId ? 600 : 400,
      fontFamily: 'inherit'
    }
  }, sectionMeta[sid].title)))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => ctx.setFocus(null),
    onMouseEnter: e => e.currentTarget.style.background = 'rgba(255,255,255,.12)',
    onMouseLeave: e => e.currentTarget.style.background = 'transparent',
    style: {
      border: 'none',
      background: 'transparent',
      color: 'rgba(255,255,255,.7)',
      width: 32,
      height: 32,
      borderRadius: 16,
      fontSize: 20,
      cursor: 'pointer',
      lineHeight: 1,
      transition: 'background .12s'
    }
  }, "\xD7")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 64,
      bottom: 56,
      left: 100,
      right: 100,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      width: width * scale,
      height: height * scale,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width,
      height,
      transform: `scale(${scale})`,
      transformOrigin: 'top left',
      background: '#fff',
      borderRadius: 2,
      overflow: 'hidden',
      boxShadow: '0 20px 80px rgba(0,0,0,.4)'
    }
  }, children || /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#bbb'
    }
  }, aid))), /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      fontSize: 14,
      fontWeight: 500,
      opacity: .85,
      textAlign: 'center'
    }
  }, (sec.labels || {})[aid] ?? artboard.props.label, /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: .5,
      marginLeft: 10,
      fontVariantNumeric: 'tabular-nums'
    }
  }, idx + 1, " / ", peers.length))), /*#__PURE__*/React.createElement(Arrow, {
    dir: "left",
    onClick: () => go(-1)
  }), /*#__PURE__*/React.createElement(Arrow, {
    dir: "right",
    onClick: () => go(1)
  }), /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      position: 'absolute',
      bottom: 20,
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      gap: 8
    }
  }, peers.map((p, i) => /*#__PURE__*/React.createElement("button", {
    key: p,
    onClick: () => ctx.setFocus(`${sectionId}/${p}`),
    style: {
      border: 'none',
      padding: 0,
      cursor: 'pointer',
      width: 6,
      height: 6,
      borderRadius: 3,
      background: i === idx ? '#fff' : 'rgba(255,255,255,.3)'
    }
  })))), document.body);
}

// ─────────────────────────────────────────────────────────────
// Post-it — absolute-positioned sticky note
// ─────────────────────────────────────────────────────────────
function DCPostIt({
  children,
  top,
  left,
  right,
  bottom,
  rotate = -2,
  width = 180
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top,
      left,
      right,
      bottom,
      width,
      background: DC.postitBg,
      padding: '14px 16px',
      fontFamily: '"Comic Sans MS", "Marker Felt", "Segoe Print", cursive',
      fontSize: 14,
      lineHeight: 1.4,
      color: DC.postitText,
      boxShadow: '0 2px 8px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.08)',
      transform: `rotate(${rotate}deg)`,
      zIndex: 5
    }
  }, children);
}
Object.assign(window, {
  DesignCanvas,
  DCSection,
  DCArtboard,
  DCPostIt
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "May Social/design-canvas.jsx", error: String((e && e.message) || e) }); }

// May Social/templates.jsx
try { (() => {
/* ============================================================================
   templates.jsx — South Florida Advisor social post templates
   Exposes window.SFA = { HANDLE, Frame, framesOf } for the gallery + calendar.
   Each "frame" is one 1080×1350 graphic. Carousels expand to multiple frames.
   ============================================================================ */

const HANDLE = "@southfloridarealest";
const MARK_WHITE = "../assets/logo-white.png"; // for dark posts
const MARK_INK = "../assets/logo-teal.png"; // for light posts

/* multi-line text: split on "\n" → <br/> */
function ML({
  text
}) {
  const parts = String(text || "").split("\n");
  return parts.map((p, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, p, i < parts.length - 1 ? /*#__PURE__*/React.createElement("br", null) : null));
}
function BrandMark({
  onLight
}) {
  return /*#__PURE__*/React.createElement("img", {
    className: "brandmark",
    src: onLight ? MARK_INK : MARK_WHITE,
    alt: "Miguel Perez"
  });
}

/* bottom brand row: logo mark, centered */
function FootRow({
  onLight
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "foot-row"
  }, /*#__PURE__*/React.createElement(BrandMark, {
    onLight: onLight
  }));
}
function Pager({
  p
}) {
  if (!p) return null;
  const theme = p.theme || "dark";
  return /*#__PURE__*/React.createElement("div", {
    className: "pager " + theme
  }, String(p.i).padStart(2, "0"), " / ", String(p.total).padStart(2, "0"));
}

/* ---------- A · CINEMATIC ---------- */
function Cinematic(s) {
  return /*#__PURE__*/React.createElement("div", {
    className: "post"
  }, /*#__PURE__*/React.createElement("div", {
    className: "a-photo",
    style: {
      backgroundImage: `url(${s.image})`
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "a-tint"
  }), /*#__PURE__*/React.createElement("div", {
    className: "a-grade"
  }), /*#__PURE__*/React.createElement("div", {
    className: "a-bottom"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow-lg kicker"
  }, s.eyebrow), s.big ? /*#__PURE__*/React.createElement("div", {
    className: "a-stat-num" + (s.bigNum ? " num" : "")
  }, s.big) : /*#__PURE__*/React.createElement("h1", {
    className: "a-headline" + (s.small ? " sm" : "")
  }, /*#__PURE__*/React.createElement(ML, {
    text: s.headline
  })), s.sub && /*#__PURE__*/React.createElement("p", {
    className: "a-sub"
  }, /*#__PURE__*/React.createElement(ML, {
    text: s.sub
  }))), /*#__PURE__*/React.createElement("div", {
    className: "post-foot"
  }, /*#__PURE__*/React.createElement(FootRow, null)), /*#__PURE__*/React.createElement(Pager, {
    p: s.pager
  }));
}

/* ---------- B · DATA BLOCK ---------- */
function DataBlock(s) {
  return /*#__PURE__*/React.createElement("div", {
    className: "post b-post" + (s.tealChip ? " b-teal" : "")
  }, s.photostrip && /*#__PURE__*/React.createElement("div", {
    className: "b-photostrip",
    style: {
      backgroundImage: `url(${s.photostrip})`
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "b-pad",
    style: s.photostrip ? {
      paddingTop: 320
    } : null
  }, /*#__PURE__*/React.createElement("div", {
    className: "b-mid"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow-lg kicker"
  }, s.eyebrow), s.bignum && /*#__PURE__*/React.createElement("div", {
    className: "b-bignum" + (s.bignumMed ? " med" : "")
  }, s.bignum), s.head && /*#__PURE__*/React.createElement("h2", {
    className: "b-head" + (s.headSm ? " sm" : ""),
    style: {
      marginBottom: s.body || s.rows ? 40 : 0,
      textTransform: s.headUpper ? "uppercase" : undefined
    }
  }, /*#__PURE__*/React.createElement(ML, {
    text: s.head
  })), s.rows && /*#__PURE__*/React.createElement("div", {
    className: "b-rows"
  }, s.rows.map((r, i) => /*#__PURE__*/React.createElement("div", {
    className: "b-row",
    key: i
  }, /*#__PURE__*/React.createElement("span", {
    className: "tag " + r.cls
  }, r.tag), /*#__PURE__*/React.createElement("span", {
    className: "place"
  }, r.place)))), s.body && /*#__PURE__*/React.createElement("p", {
    className: "b-body",
    style: {
      marginTop: s.bignum ? 48 : 0,
      maxWidth: 760
    }
  }, /*#__PURE__*/React.createElement(ML, {
    text: s.body
  })))), /*#__PURE__*/React.createElement("div", {
    className: "post-foot"
  }, /*#__PURE__*/React.createElement(FootRow, null)), /*#__PURE__*/React.createElement(Pager, {
    p: s.pager
  }));
}

/* ---------- C · EDITORIAL — hook ---------- */
function EditorialHook(s) {
  return /*#__PURE__*/React.createElement("div", {
    className: "post c-post"
  }, /*#__PURE__*/React.createElement("div", {
    className: "c-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "c-mid"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow-lg c-eyebrow kicker"
  }, s.eyebrow), /*#__PURE__*/React.createElement("h1", {
    className: "c-display" + (s.small ? " sm" : "")
  }, /*#__PURE__*/React.createElement(ML, {
    text: s.display
  })), s.body && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("hr", {
    className: "rule-gold",
    style: {
      margin: "48px 0"
    }
  }), /*#__PURE__*/React.createElement("p", {
    className: "c-body"
  }, /*#__PURE__*/React.createElement(ML, {
    text: s.body
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "post-foot"
  }, /*#__PURE__*/React.createElement(FootRow, null)), /*#__PURE__*/React.createElement(Pager, {
    p: s.pager
  }));
}

/* ---------- C · EDITORIAL — spotlight (framed photo) ---------- */
function SpotlightFrame(s) {
  return /*#__PURE__*/React.createElement("div", {
    className: "post c-post"
  }, /*#__PURE__*/React.createElement("div", {
    className: "c-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "c-frame",
    style: {
      backgroundImage: `url(${s.image})`
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "c-foot",
    style: {
      marginTop: 36
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow-lg c-eyebrow kicker",
    style: {
      marginBottom: 18
    }
  }, s.eyebrow), /*#__PURE__*/React.createElement("h2", {
    className: "c-serif"
  }, s.title), s.body && /*#__PURE__*/React.createElement("p", {
    className: "c-body",
    style: {
      marginTop: 12,
      fontSize: 26
    }
  }, /*#__PURE__*/React.createElement(ML, {
    text: s.body
  })))), /*#__PURE__*/React.createElement("div", {
    className: "post-foot"
  }, /*#__PURE__*/React.createElement(FootRow, null)), /*#__PURE__*/React.createElement(Pager, {
    p: s.pager
  }));
}

/* ---------- C · EDITORIAL — quote ---------- */
function Quote(s) {
  return /*#__PURE__*/React.createElement("div", {
    className: "post c-post c-light"
  }, /*#__PURE__*/React.createElement("div", {
    className: "c-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "c-mid"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow-lg c-eyebrow kicker"
  }, s.eyebrow), /*#__PURE__*/React.createElement("p", {
    className: "c-quote" + (s.small ? " sm" : "")
  }, /*#__PURE__*/React.createElement("span", {
    className: "mk"
  }, "\u201C"), s.quote, /*#__PURE__*/React.createElement("span", {
    className: "mk"
  }, "\u201D")))), /*#__PURE__*/React.createElement("div", {
    className: "post-foot"
  }, /*#__PURE__*/React.createElement("hr", {
    className: "c-divider",
    style: {
      marginBottom: 28
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "foot-row",
    style: {
      flexDirection: "column",
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "handle q-author",
    style: {
      fontWeight: 600,
      textAlign: "center"
    }
  }, s.author || "Miguel Perez"), /*#__PURE__*/React.createElement(BrandMark, {
    onLight: true
  }))), /*#__PURE__*/React.createElement(Pager, {
    p: s.pager
  }));
}

/* ---------- dispatcher ---------- */
function Frame({
  spec
}) {
  switch (spec.template) {
    case "cinematic":
      return /*#__PURE__*/React.createElement(Cinematic, spec);
    case "data":
      return /*#__PURE__*/React.createElement(DataBlock, spec);
    case "hook":
      return /*#__PURE__*/React.createElement(EditorialHook, spec);
    case "spotlight":
      return /*#__PURE__*/React.createElement(SpotlightFrame, spec);
    case "quote":
      return /*#__PURE__*/React.createElement(Quote, spec);
    default:
      return /*#__PURE__*/React.createElement("div", {
        className: "post"
      });
  }
}

/* a post (day) → array of frame specs. Carousels carry a `slides` array. */
function framesOf(post) {
  if (post.slides && post.slides.length) {
    const total = post.slides.length;
    return post.slides.map((sl, i) => {
      const theme = sl.pagerTheme || (sl.template === "quote" ? "light" : "dark");
      return {
        ...sl,
        pager: {
          i: i + 1,
          total,
          theme,
          swipe: i === 0
        }
      };
    });
  }
  return [post];
}
window.SFA = {
  HANDLE,
  Frame,
  framesOf,
  Cinematic,
  DataBlock,
  EditorialHook,
  SpotlightFrame,
  Quote
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "May Social/templates.jsx", error: String((e && e.message) || e) }); }

// May Social/tweaks-panel.jsx
try { (() => {
/* BEGIN USAGE */
// tweaks-panel.jsx
// Reusable Tweaks shell + form-control helpers.
// Exports (to window): useTweaks, TweaksPanel, TweakSection, TweakRow, TweakSlider,
//   TweakToggle, TweakRadio, TweakSelect, TweakText, TweakNumber, TweakColor, TweakButton.
//
// Owns the host protocol (listens for __activate_edit_mode / __deactivate_edit_mode,
// posts __edit_mode_available / __edit_mode_set_keys / __edit_mode_dismissed) so
// individual prototypes don't re-roll it. Ships a consistent set of controls so you
// don't hand-draw <input type="range">, segmented radios, steppers, etc.
//
// Usage (in an HTML file that loads React + Babel):
//
//   const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
//     "primaryColor": "#D97757",
//     "palette": ["#D97757", "#29261b", "#f6f4ef"],
//     "fontSize": 16,
//     "density": "regular",
//     "dark": false
//   }/*EDITMODE-END*/;
//
//   function App() {
//     const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
//     return (
//       <div style={{ fontSize: t.fontSize, color: t.primaryColor }}>
//         Hello
//         <TweaksPanel>
//           <TweakSection label="Typography" />
//           <TweakSlider label="Font size" value={t.fontSize} min={10} max={32} unit="px"
//                        onChange={(v) => setTweak('fontSize', v)} />
//           <TweakRadio  label="Density" value={t.density}
//                        options={['compact', 'regular', 'comfy']}
//                        onChange={(v) => setTweak('density', v)} />
//           <TweakSection label="Theme" />
//           <TweakColor  label="Primary" value={t.primaryColor}
//                        options={['#D97757', '#2A6FDB', '#1F8A5B', '#7A5AE0']}
//                        onChange={(v) => setTweak('primaryColor', v)} />
//           <TweakColor  label="Palette" value={t.palette}
//                        options={[['#D97757', '#29261b', '#f6f4ef'],
//                                  ['#475569', '#0f172a', '#f1f5f9']]}
//                        onChange={(v) => setTweak('palette', v)} />
//           <TweakToggle label="Dark mode" value={t.dark}
//                        onChange={(v) => setTweak('dark', v)} />
//         </TweaksPanel>
//       </div>
//     );
//   }
//
// TweakRadio is the segmented control for 2–3 short options (auto-falls-back to
// TweakSelect past ~16/~10 chars per label); reach for TweakSelect directly when
// options are many or long. For color tweaks always curate 3-4 options rather than
// a free picker; an option can also be a whole 2–5 color palette (the stored value
// is the array). The Tweak* controls are a floor, not a ceiling — build custom
// controls inside the panel if a tweak calls for UI they don't cover.
/* END USAGE */
// ─────────────────────────────────────────────────────────────────────────────

const __TWEAKS_STYLE = `
  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:280px;
    max-height:calc(100vh - 32px);display:flex;flex-direction:column;
    transform:scale(var(--dc-inv-zoom,1));transform-origin:bottom right;
    background:rgba(250,249,247,.78);color:#29261b;
    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);
    border:.5px solid rgba(255,255,255,.6);border-radius:14px;
    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);
    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}
  .twk-hd{display:flex;align-items:center;justify-content:space-between;
    padding:10px 8px 10px 14px;cursor:move;user-select:none}
  .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}
  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);
    width:22px;height:22px;border-radius:6px;cursor:default;font-size:13px;line-height:1}
  .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}
  .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;
    overflow-y:auto;overflow-x:hidden;min-height:0;
    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}
  .twk-body::-webkit-scrollbar{width:8px}
  .twk-body::-webkit-scrollbar-track{background:transparent;margin:2px}
  .twk-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:4px;
    border:2px solid transparent;background-clip:content-box}
  .twk-body::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.25);
    border:2px solid transparent;background-clip:content-box}
  .twk-row{display:flex;flex-direction:column;gap:5px}
  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;
    color:rgba(41,38,27,.72)}
  .twk-lbl>span:first-child{font-weight:500}
  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}

  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
    color:rgba(41,38,27,.45);padding:10px 0 0}
  .twk-sect:first-child{padding-top:0}

  .twk-field{appearance:none;box-sizing:border-box;width:100%;min-width:0;height:26px;padding:0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;
    background:rgba(255,255,255,.6);color:inherit;font:inherit;outline:none}
  .twk-field:focus{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.85)}
  select.twk-field{padding-right:22px;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='rgba(0,0,0,.5)' d='M0 0h10L5 6z'/></svg>");
    background-repeat:no-repeat;background-position:right 8px center}

  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;margin:6px 0;
    border-radius:999px;background:rgba(0,0,0,.12);outline:none}
  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;
    width:14px;height:14px;border-radius:50%;background:#fff;
    border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}
  .twk-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;
    background:#fff;border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}

  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;
    background:rgba(0,0,0,.06);user-select:none}
  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;
    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);
    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}
  .twk-seg.dragging .twk-seg-thumb{transition:none}
  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;
    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;
    border-radius:6px;cursor:default;padding:4px 6px;line-height:1.2;
    overflow-wrap:anywhere}

  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;
    background:rgba(0,0,0,.15);transition:background .15s;cursor:default;padding:0}
  .twk-toggle[data-on="1"]{background:#34c759}
  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .twk-toggle[data-on="1"] i{transform:translateX(14px)}

  .twk-num{display:flex;align-items:center;box-sizing:border-box;min-width:0;height:26px;padding:0 0 0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;background:rgba(255,255,255,.6)}
  .twk-num-lbl{font-weight:500;color:rgba(41,38,27,.6);cursor:ew-resize;
    user-select:none;padding-right:8px}
  .twk-num input{flex:1;min-width:0;height:100%;border:0;background:transparent;
    font:inherit;font-variant-numeric:tabular-nums;text-align:right;padding:0 8px 0 0;
    outline:none;color:inherit;-moz-appearance:textfield}
  .twk-num input::-webkit-inner-spin-button,.twk-num input::-webkit-outer-spin-button{
    -webkit-appearance:none;margin:0}
  .twk-num-unit{padding-right:8px;color:rgba(41,38,27,.45)}

  .twk-btn{appearance:none;height:26px;padding:0 12px;border:0;border-radius:7px;
    background:rgba(0,0,0,.78);color:#fff;font:inherit;font-weight:500;cursor:default}
  .twk-btn:hover{background:rgba(0,0,0,.88)}
  .twk-btn.secondary{background:rgba(0,0,0,.06);color:inherit}
  .twk-btn.secondary:hover{background:rgba(0,0,0,.1)}

  .twk-swatch{appearance:none;-webkit-appearance:none;width:56px;height:22px;
    border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:0;cursor:default;
    background:transparent;flex-shrink:0}
  .twk-swatch::-webkit-color-swatch-wrapper{padding:0}
  .twk-swatch::-webkit-color-swatch{border:0;border-radius:5.5px}
  .twk-swatch::-moz-color-swatch{border:0;border-radius:5.5px}

  .twk-chips{display:flex;gap:6px}
  .twk-chip{position:relative;appearance:none;flex:1;min-width:0;height:46px;
    padding:0;border:0;border-radius:6px;overflow:hidden;cursor:default;
    box-shadow:0 0 0 .5px rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.06);
    transition:transform .12s cubic-bezier(.3,.7,.4,1),box-shadow .12s}
  .twk-chip:hover{transform:translateY(-1px);
    box-shadow:0 0 0 .5px rgba(0,0,0,.18),0 4px 10px rgba(0,0,0,.12)}
  .twk-chip[data-on="1"]{box-shadow:0 0 0 1.5px rgba(0,0,0,.85),
    0 2px 6px rgba(0,0,0,.15)}
  .twk-chip>span{position:absolute;top:0;bottom:0;right:0;width:34%;
    display:flex;flex-direction:column;box-shadow:-1px 0 0 rgba(0,0,0,.1)}
  .twk-chip>span>i{flex:1;box-shadow:0 -1px 0 rgba(0,0,0,.1)}
  .twk-chip>span>i:first-child{box-shadow:none}
  .twk-chip svg{position:absolute;top:6px;left:6px;width:13px;height:13px;
    filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
`;

// ── useTweaks ───────────────────────────────────────────────────────────────
// Single source of truth for tweak values. setTweak persists via the host
// (__edit_mode_set_keys → host rewrites the EDITMODE block on disk).
function useTweaks(defaults) {
  const [values, setValues] = React.useState(defaults);
  // Accepts either setTweak('key', value) or setTweak({ key: value, ... }) so a
  // useState-style call doesn't write a "[object Object]" key into the persisted
  // JSON block.
  const setTweak = React.useCallback((keyOrEdits, val) => {
    const edits = typeof keyOrEdits === 'object' && keyOrEdits !== null ? keyOrEdits : {
      [keyOrEdits]: val
    };
    setValues(prev => ({
      ...prev,
      ...edits
    }));
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits
    }, '*');
    // Same-window signal so in-page listeners (deck-stage rail thumbnails)
    // can react — the parent message only reaches the host, not peers.
    window.dispatchEvent(new CustomEvent('tweakchange', {
      detail: edits
    }));
  }, []);
  return [values, setTweak];
}

// ── TweaksPanel ─────────────────────────────────────────────────────────────
// Floating shell. Registers the protocol listener BEFORE announcing
// availability — if the announce ran first, the host's activate could land
// before our handler exists and the toolbar toggle would silently no-op.
// The close button posts __edit_mode_dismissed so the host's toolbar toggle
// flips off in lockstep; the host echoes __deactivate_edit_mode back which
// is what actually hides the panel.
function TweaksPanel({
  title = 'Tweaks',
  children
}) {
  const [open, setOpen] = React.useState(false);
  const dragRef = React.useRef(null);
  const offsetRef = React.useRef({
    x: 16,
    y: 16
  });
  const PAD = 16;
  const clampToViewport = React.useCallback(() => {
    const panel = dragRef.current;
    if (!panel) return;
    const w = panel.offsetWidth,
      h = panel.offsetHeight;
    const maxRight = Math.max(PAD, window.innerWidth - w - PAD);
    const maxBottom = Math.max(PAD, window.innerHeight - h - PAD);
    offsetRef.current = {
      x: Math.min(maxRight, Math.max(PAD, offsetRef.current.x)),
      y: Math.min(maxBottom, Math.max(PAD, offsetRef.current.y))
    };
    panel.style.right = offsetRef.current.x + 'px';
    panel.style.bottom = offsetRef.current.y + 'px';
  }, []);
  React.useEffect(() => {
    if (!open) return;
    clampToViewport();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', clampToViewport);
      return () => window.removeEventListener('resize', clampToViewport);
    }
    const ro = new ResizeObserver(clampToViewport);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, [open, clampToViewport]);
  React.useEffect(() => {
    const onMsg = e => {
      const t = e?.data?.type;
      if (t === '__activate_edit_mode') setOpen(true);else if (t === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({
      type: '__edit_mode_available'
    }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);
  const dismiss = () => {
    setOpen(false);
    window.parent.postMessage({
      type: '__edit_mode_dismissed'
    }, '*');
  };
  const onDragStart = e => {
    const panel = dragRef.current;
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    const sx = e.clientX,
      sy = e.clientY;
    const startRight = window.innerWidth - r.right;
    const startBottom = window.innerHeight - r.bottom;
    const move = ev => {
      offsetRef.current = {
        x: startRight - (ev.clientX - sx),
        y: startBottom - (ev.clientY - sy)
      };
      clampToViewport();
    };
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };
  if (!open) return null;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("style", null, __TWEAKS_STYLE), /*#__PURE__*/React.createElement("div", {
    ref: dragRef,
    className: "twk-panel",
    "data-omelette-chrome": "",
    style: {
      right: offsetRef.current.x,
      bottom: offsetRef.current.y
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-hd",
    onMouseDown: onDragStart
  }, /*#__PURE__*/React.createElement("b", null, title), /*#__PURE__*/React.createElement("button", {
    className: "twk-x",
    "aria-label": "Close tweaks",
    onMouseDown: e => e.stopPropagation(),
    onClick: dismiss
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "twk-body"
  }, children)));
}

// ── Layout helpers ──────────────────────────────────────────────────────────

function TweakSection({
  label,
  children
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "twk-sect"
  }, label), children);
}
function TweakRow({
  label,
  value,
  children,
  inline = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: inline ? 'twk-row twk-row-h' : 'twk-row'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label), value != null && /*#__PURE__*/React.createElement("span", {
    className: "twk-val"
  }, value)), children);
}

// ── Controls ────────────────────────────────────────────────────────────────

function TweakSlider({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label,
    value: `${value}${unit}`
  }, /*#__PURE__*/React.createElement("input", {
    type: "range",
    className: "twk-slider",
    min: min,
    max: max,
    step: step,
    value: value,
    onChange: e => onChange(Number(e.target.value))
  }));
}
function TweakToggle({
  label,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-row twk-row-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "twk-toggle",
    "data-on": value ? '1' : '0',
    role: "switch",
    "aria-checked": !!value,
    onClick: () => onChange(!value)
  }, /*#__PURE__*/React.createElement("i", null)));
}
function TweakRadio({
  label,
  value,
  options,
  onChange
}) {
  const trackRef = React.useRef(null);
  const [dragging, setDragging] = React.useState(false);
  // The active value is read by pointer-move handlers attached for the lifetime
  // of a drag — ref it so a stale closure doesn't fire onChange for every move.
  const valueRef = React.useRef(value);
  valueRef.current = value;

  // Segments wrap mid-word once per-segment width runs out. The track is
  // ~248px (280 panel − 28 body pad − 4 seg pad), each button loses 12px
  // to its own padding, and 11.5px system-ui averages ~6.3px/char — so 2
  // options fit ~16 chars each, 3 fit ~10. Past that (or >3 options), fall
  // back to a dropdown rather than wrap.
  const labelLen = o => String(typeof o === 'object' ? o.label : o).length;
  const maxLen = options.reduce((m, o) => Math.max(m, labelLen(o)), 0);
  const fitsAsSegments = maxLen <= ({
    2: 16,
    3: 10
  }[options.length] ?? 0);
  if (!fitsAsSegments) {
    // <select> emits strings — map back to the original option value so the
    // fallback stays type-preserving (numbers, booleans) like the segment path.
    const resolve = s => {
      const m = options.find(o => String(typeof o === 'object' ? o.value : o) === s);
      return m === undefined ? s : typeof m === 'object' ? m.value : m;
    };
    return /*#__PURE__*/React.createElement(TweakSelect, {
      label: label,
      value: value,
      options: options,
      onChange: s => onChange(resolve(s))
    });
  }
  const opts = options.map(o => typeof o === 'object' ? o : {
    value: o,
    label: o
  });
  const idx = Math.max(0, opts.findIndex(o => o.value === value));
  const n = opts.length;
  const segAt = clientX => {
    const r = trackRef.current.getBoundingClientRect();
    const inner = r.width - 4;
    const i = Math.floor((clientX - r.left - 2) / inner * n);
    return opts[Math.max(0, Math.min(n - 1, i))].value;
  };
  const onPointerDown = e => {
    setDragging(true);
    const v0 = segAt(e.clientX);
    if (v0 !== valueRef.current) onChange(v0);
    const move = ev => {
      if (!trackRef.current) return;
      const v = segAt(ev.clientX);
      if (v !== valueRef.current) onChange(v);
    };
    const up = () => {
      setDragging(false);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    ref: trackRef,
    role: "radiogroup",
    onPointerDown: onPointerDown,
    className: dragging ? 'twk-seg dragging' : 'twk-seg'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-seg-thumb",
    style: {
      left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
      width: `calc((100% - 4px) / ${n})`
    }
  }), opts.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.value,
    type: "button",
    role: "radio",
    "aria-checked": o.value === value
  }, o.label))));
}
function TweakSelect({
  label,
  value,
  options,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("select", {
    className: "twk-field",
    value: value,
    onChange: e => onChange(e.target.value)
  }, options.map(o => {
    const v = typeof o === 'object' ? o.value : o;
    const l = typeof o === 'object' ? o.label : o;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })));
}
function TweakText({
  label,
  value,
  placeholder,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("input", {
    className: "twk-field",
    type: "text",
    value: value,
    placeholder: placeholder,
    onChange: e => onChange(e.target.value)
  }));
}
function TweakNumber({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange
}) {
  const clamp = n => {
    if (min != null && n < min) return min;
    if (max != null && n > max) return max;
    return n;
  };
  const startRef = React.useRef({
    x: 0,
    val: 0
  });
  const onScrubStart = e => {
    e.preventDefault();
    startRef.current = {
      x: e.clientX,
      val: value
    };
    const decimals = (String(step).split('.')[1] || '').length;
    const move = ev => {
      const dx = ev.clientX - startRef.current.x;
      const raw = startRef.current.val + dx * step;
      const snapped = Math.round(raw / step) * step;
      onChange(clamp(Number(snapped.toFixed(decimals))));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-num"
  }, /*#__PURE__*/React.createElement("span", {
    className: "twk-num-lbl",
    onPointerDown: onScrubStart
  }, label), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: value,
    min: min,
    max: max,
    step: step,
    onChange: e => onChange(clamp(Number(e.target.value)))
  }), unit && /*#__PURE__*/React.createElement("span", {
    className: "twk-num-unit"
  }, unit));
}

// Relative-luminance contrast pick — checkmarks drawn over a swatch need to
// read on both #111 and #fafafa without per-option configuration. Hex input
// only (#rgb / #rrggbb); named or rgb()/hsl() colors fall through to "light".
function __twkIsLight(hex) {
  const h = String(hex).replace('#', '');
  const x = h.length === 3 ? h.replace(/./g, c => c + c) : h.padEnd(6, '0');
  const n = parseInt(x.slice(0, 6), 16);
  if (Number.isNaN(n)) return true;
  const r = n >> 16 & 255,
    g = n >> 8 & 255,
    b = n & 255;
  return r * 299 + g * 587 + b * 114 > 148000;
}
const __TwkCheck = ({
  light
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 14 14",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M3 7.2 5.8 10 11 4.2",
  fill: "none",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  stroke: light ? 'rgba(0,0,0,.78)' : '#fff'
}));

// TweakColor — curated color/palette picker. Each option is either a single
// hex string or an array of 1-5 hex strings; the card adapts — a lone color
// renders solid, a palette renders colors[0] as the hero (left ~2/3) with the
// rest stacked in a sharp column on the right. onChange emits the
// option in the shape it was passed (string stays string, array stays array).
// Without options it falls back to the native color input for back-compat.
function TweakColor({
  label,
  value,
  options,
  onChange
}) {
  if (!options || !options.length) {
    return /*#__PURE__*/React.createElement("div", {
      className: "twk-row twk-row-h"
    }, /*#__PURE__*/React.createElement("div", {
      className: "twk-lbl"
    }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("input", {
      type: "color",
      className: "twk-swatch",
      value: value,
      onChange: e => onChange(e.target.value)
    }));
  }
  // Native <input type=color> emits lowercase hex per the HTML spec, so
  // compare case-insensitively. String() guards JSON.stringify(undefined),
  // which returns the primitive undefined (no .toLowerCase).
  const key = o => String(JSON.stringify(o)).toLowerCase();
  const cur = key(value);
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-chips",
    role: "radiogroup"
  }, options.map((o, i) => {
    const colors = Array.isArray(o) ? o : [o];
    const [hero, ...rest] = colors;
    const sup = rest.slice(0, 4);
    const on = key(o) === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      className: "twk-chip",
      role: "radio",
      "aria-checked": on,
      "data-on": on ? '1' : '0',
      "aria-label": colors.join(', '),
      title: colors.join(' · '),
      style: {
        background: hero
      },
      onClick: () => onChange(o)
    }, sup.length > 0 && /*#__PURE__*/React.createElement("span", null, sup.map((c, j) => /*#__PURE__*/React.createElement("i", {
      key: j,
      style: {
        background: c
      }
    }))), on && /*#__PURE__*/React.createElement(__TwkCheck, {
      light: __twkIsLight(hero)
    }));
  })));
}
function TweakButton({
  label,
  onClick,
  secondary = false
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: secondary ? 'twk-btn secondary' : 'twk-btn',
    onClick: onClick
  }, label);
}
Object.assign(window, {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakRow,
  TweakSlider,
  TweakToggle,
  TweakRadio,
  TweakSelect,
  TweakText,
  TweakNumber,
  TweakColor,
  TweakButton
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "May Social/tweaks-panel.jsx", error: String((e && e.message) || e) }); }

// Reach.jsx
try { (() => {
// Reach.jsx — "Our Reach" — national advertising press strip on the teal register.
// Publication names are placeholders — swap for the advisor's real syndication partners.
const PRESS = ["MERIDIAN GLOBAL", "The Estate Journal", "Robb & Coast", "duPONT PRIVÉ", "UNIQUE HOMES", "HarborLine", "ATLAS REGISTRY"];
function Reach() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--teal)",
      padding: "88px 0 96px",
      overflow: "hidden",
      backgroundColor: "rgb(255, 255, 255)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginBottom: 52
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 1,
      background: "var(--gold)",
      margin: "0 auto 24px"
    }
  }), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-serif)",
      margin: 0,
      color: "rgb(0, 0, 0)",
      fontWeight: "600",
      fontSize: "64px"
    }
  }, "Our Reach"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      letterSpacing: ".24em",
      textTransform: "uppercase",
      color: "rgba(255,255,255,0.66)",
      marginTop: 14
    }
  }, "National Advertising")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 22,
      padding: "0 40px",
      overflowX: "auto",
      scrollbarWidth: "none"
    }
  }, PRESS.map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: p,
    style: {
      flex: "0 0 248px",
      height: 132,
      background: "var(--ink)",
      border: "1px solid rgba(255,255,255,0.12)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "0 24px",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: i % 2 ? "var(--font-serif)" : "var(--font-alt)",
      fontStyle: i % 3 === 2 ? "italic" : "normal",
      fontWeight: i % 2 ? 500 : 700,
      letterSpacing: i % 2 ? ".01em" : ".14em",
      fontSize: i % 2 ? 22 : 17,
      textTransform: i % 2 ? "none" : "uppercase",
      color: "rgba(255,255,255,0.86)"
    }
  }, p)))));
}
window.Reach = Reach;
})(); } catch (e) { __ds_ns.__errors.push({ path: "Reach.jsx", error: String((e && e.message) || e) }); }

// components/Icon/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Icon.jsx — South Florida Advisor line-icon set.
// Lucide-derived 1.75px stroke paths, currentColor, inlined so they survive
// React re-renders. This is the design-system's canonical icon component.

const ICON_PATHS = {
  search: [{
    c: [11, 11, 8]
  }, "m21 21-4.3-4.3"],
  mapPin: ["M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0", {
    c: [12, 10, 3]
  }],
  bed: ["M2 4v16", "M2 8h18a2 2 0 0 1 2 2v10", "M2 17h20", "M6 8v9"],
  bath: ["M10 4 8 6", "M17 19v2", "M2 12h20", "M7 19v2", "M9 5 7.5 3.5A1.5 1.5 0 0 0 5 4.5V12", "M21 12v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3"],
  area: ["M8 3H5a2 2 0 0 0-2 2v3", "M21 8V5a2 2 0 0 0-2-2h-3", "M3 16v3a2 2 0 0 0 2 2h3", "M16 21h3a2 2 0 0 0 2-2v-3"],
  heart: ["M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"],
  arrowRight: ["M5 12h14", "m12 5 7 7-7 7"],
  arrowUpRight: ["M7 7h10v10", "M7 17 17 7"],
  phone: ["M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"],
  mail: ["m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", "M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"],
  x: ["M18 6 6 18", "M6 6l12 12"],
  chevronDown: ["m6 9 6 6 6-6"],
  chevronRight: ["m9 18 6-6-6-6"],
  menu: ["M4 12h16", "M4 6h16", "M4 18h16"],
  check: ["M20 6 9 17l-5-5"],
  home: ["M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"],
  dollar: ["M12 2v20", "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"],
  building: ["M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", "M10 6h4", "M10 10h4", "M10 14h4", "M10 18h4"],
  star: ["M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.59 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.353 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"],
  anchor: [{
    c: [12, 5, 3]
  }, "M12 22V8", "M5 12H2a10 10 0 0 0 20 0h-3"]
};

/** Available icon names, derived from the path table. */
const ICON_NAMES = Object.keys(ICON_PATHS);
function Icon({
  name,
  size = 20,
  stroke = 1.75,
  style,
  ...rest
}) {
  const parts = ICON_PATHS[name] || [];
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: stroke,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: style,
    "aria-hidden": "true"
  }, rest), parts.map((d, i) => d && d.c ? /*#__PURE__*/React.createElement("circle", {
    key: i,
    cx: d.c[0],
    cy: d.c[1],
    r: d.c[2]
  }) : /*#__PURE__*/React.createElement("path", {
    key: i,
    d: d
  })));
}
Object.assign(__ds_scope, { ICON_NAMES, Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/Icon/Icon.jsx", error: String((e && e.message) || e) }); }

// design-canvas.jsx
try { (() => {
/* BEGIN USAGE */
// DesignCanvas.jsx — Figma-ish design canvas wrapper
// Warm gray grid bg + Sections + Artboards + PostIt notes.
// Exports (to window): DesignCanvas, DCSection, DCArtboard, DCPostIt.
// Artboards are reorderable (grip-drag), deletable, labels/titles are
// inline-editable, and any artboard can be opened in a fullscreen focus
// overlay (←/→/Esc). State persists to a .design-canvas.state.json sidecar
// via the host bridge. No assets, no deps.
//
// Usage:
//   <DesignCanvas>
//     <DCSection id="onboarding" title="Onboarding" subtitle="First-run variants">
//       <DCArtboard id="a" label="A · Dusk" width={260} height={480}>…</DCArtboard>
//       <DCArtboard id="b" label="B · Minimal" width={260} height={480}>…</DCArtboard>
//     </DCSection>
//   </DesignCanvas>
//
// Artboards are static design frames, not scroll regions — never use
// height: 100% + overflow: auto/scroll on inner elements; size each artboard
// to fit its content (explicit pixel height, or let it grow).
/* END USAGE */

const DC = {
  bg: '#f0eee9',
  grid: 'rgba(0,0,0,0.06)',
  label: 'rgba(60,50,40,0.7)',
  title: 'rgba(40,30,20,0.85)',
  subtitle: 'rgba(60,50,40,0.6)',
  postitBg: '#fef4a8',
  postitText: '#5a4a2a',
  font: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif'
};

// One-time CSS injection (classes are dc-prefixed so they don't collide with
// the hosted design's own styles).
if (typeof document !== 'undefined' && !document.getElementById('dc-styles')) {
  const s = document.createElement('style');
  s.id = 'dc-styles';
  s.textContent = ['.dc-editable{cursor:text;outline:none;white-space:nowrap;border-radius:3px;padding:0 2px;margin:0 -2px}', '.dc-editable:focus{background:#fff;box-shadow:0 0 0 1.5px #c96442}', '[data-dc-slot]{transition:transform .18s cubic-bezier(.2,.7,.3,1)}', '[data-dc-slot].dc-dragging{transition:none;z-index:10;pointer-events:none}', '[data-dc-slot].dc-dragging .dc-card{box-shadow:0 12px 40px rgba(0,0,0,.25),0 0 0 2px #c96442;transform:scale(1.02)}',
  // isolation:isolate contains artboard content's z-indexes so a
  // z-indexed child (sticky navbar etc.) can't paint over .dc-header or
  // the .dc-menu popover that drops into the top of the card.
  '.dc-card{isolation:isolate;transition:box-shadow .15s,transform .15s}', '.dc-card *{scrollbar-width:none}', '.dc-card *::-webkit-scrollbar{display:none}',
  // Per-artboard header: grip + label on the left, delete/expand on the
  // right. Single flex row; when the artboard's on-screen width is too
  // narrow for both the label yields (ellipsis, then hidden entirely below
  // ~4ch via the container query) and the buttons stay on the row.
  '.dc-header{position:absolute;bottom:100%;left:-4px;margin-bottom:calc(4px * var(--dc-inv-zoom,1));z-index:2;', '  display:flex;align-items:center;container-type:inline-size}', '.dc-labelrow{display:flex;align-items:center;gap:4px;height:24px;flex:1 1 auto;min-width:0}', '.dc-grip{flex:0 0 auto;cursor:grab;display:flex;align-items:center;padding:5px 4px;border-radius:4px;transition:background .12s,opacity .12s}', '.dc-grip:hover{background:rgba(0,0,0,.08)}', '.dc-grip:active{cursor:grabbing}', '.dc-labeltext{flex:1 1 auto;min-width:0;cursor:pointer;border-radius:4px;padding:3px 6px;', '  display:flex;align-items:center;transition:background .12s;overflow:hidden}',
  // Below ~4ch of label room: hide the label entirely, and drop the grip to
  // hover-only (same reveal rule as .dc-btns) so a narrow header is clean
  // until the card is moused.
  '@container (max-width: 110px){', '  .dc-labeltext{display:none}', '  .dc-grip{opacity:0}', '  [data-dc-slot]:hover .dc-grip{opacity:1}', '}', '.dc-labeltext:hover{background:rgba(0,0,0,.05)}', '.dc-labeltext .dc-editable{overflow:hidden;text-overflow:ellipsis;max-width:100%}', '.dc-labeltext .dc-editable:focus{overflow:visible;text-overflow:clip}', '.dc-btns{flex:0 0 auto;margin-left:auto;display:flex;gap:2px;opacity:0;transition:opacity .12s}', '[data-dc-slot]:hover .dc-btns,.dc-btns:has(.dc-menu){opacity:1}', '.dc-expand,.dc-kebab{width:22px;height:22px;border-radius:5px;border:none;cursor:pointer;padding:0;', '  background:transparent;color:rgba(60,50,40,.7);display:flex;align-items:center;justify-content:center;', '  font:inherit;transition:background .12s,color .12s}', '.dc-expand:hover,.dc-kebab:hover{background:rgba(0,0,0,.06);color:#2a251f}',
  // Slot hosting an open menu floats above later siblings (which otherwise
  // paint on top — same z-index:auto, later DOM order) so the popup isn't
  // clipped by the next card.
  '[data-dc-slot]:has(.dc-menu){z-index:10}', '.dc-menu{position:absolute;top:100%;right:0;margin-top:4px;background:#fff;border-radius:8px;', '  box-shadow:0 8px 28px rgba(0,0,0,.18),0 0 0 1px rgba(0,0,0,.05);padding:4px;min-width:160px;z-index:10}', '.dc-menu button{display:block;width:100%;padding:7px 10px;border:0;background:transparent;', '  border-radius:5px;font-family:inherit;font-size:13px;font-weight:500;line-height:1.2;', '  color:#29261b;cursor:pointer;text-align:left;transition:background .12s;white-space:nowrap}', '.dc-menu button:hover{background:rgba(0,0,0,.05)}', '.dc-menu hr{border:0;border-top:1px solid rgba(0,0,0,.08);margin:4px 2px}', '.dc-menu .dc-danger{color:#c96442}', '.dc-menu .dc-danger:hover{background:rgba(201,100,66,.1)}',
  // Chrome (titles / labels / buttons) counter-scales against the viewport
  // zoom so it stays a constant on-screen size. --dc-inv-zoom is set by
  // DCViewport on every transform update and inherits to all descendants —
  // any overlay inside the world (e.g. a TweaksPanel on an artboard) can use
  // it the same way.
  //
  // The header uses transform:scale (out-of-flow, so layout impact doesn't
  // matter) with its world-space width set to card-width / inv-zoom so that
  // after counter-scaling its on-screen width exactly matches the card's —
  // that's what lets the container query + text-overflow behave against the
  // card's visible edge at every zoom level.
  //
  // The section head uses CSS zoom instead of transform so its layout box
  // grows with the counter-scale, pushing the card row down — otherwise the
  // constant-screen-size title would overflow into the (shrinking) world-
  // space gap and overlap the artboard headers at low zoom.
  '.dc-header{width:calc((100% + 4px) / var(--dc-inv-zoom,1));', '  transform:scale(var(--dc-inv-zoom,1));transform-origin:bottom left}', '.dc-sectionhead{zoom:var(--dc-inv-zoom,1)}'].join('\n');
  document.head.appendChild(s);
}
const DCCtx = React.createContext(null);

// Recursively unwrap React.Fragment so <>…</> grouping doesn't hide
// DCSection/DCArtboard children from the type-based walks below.
function dcFlatten(children) {
  const out = [];
  React.Children.forEach(children, c => {
    if (c && c.type === React.Fragment) out.push(...dcFlatten(c.props.children));else out.push(c);
  });
  return out;
}

// ─────────────────────────────────────────────────────────────
// DesignCanvas — stateful wrapper around the pan/zoom viewport.
// Owns runtime state (per-section order, renamed titles/labels, hidden
// artboards, focused artboard). Order/titles/labels/hidden persist to a
// .design-canvas.state.json
// sidecar next to the HTML. Reads go via plain fetch() so the saved
// arrangement is visible anywhere the HTML + sidecar are served together
// (omelette preview, direct link, downloaded zip). Writes go through the
// host's window.omelette bridge — editing requires the omelette runtime.
// Focus is ephemeral.
// ─────────────────────────────────────────────────────────────
const DC_STATE_FILE = '.design-canvas.state.json';
function DesignCanvas({
  children,
  minScale,
  maxScale,
  style
}) {
  const [state, setState] = React.useState({
    sections: {},
    focus: null
  });
  // Hold rendering until the sidecar read settles so the saved order/titles
  // appear on first paint (no source-order flash). didRead gates writes until
  // the read settles so the empty initial state can't clobber a slow read;
  // skipNextWrite suppresses the one echo-write that would otherwise follow
  // hydration.
  const [ready, setReady] = React.useState(false);
  const didRead = React.useRef(false);
  const skipNextWrite = React.useRef(false);
  React.useEffect(() => {
    let off = false;
    fetch('./' + DC_STATE_FILE).then(r => r.ok ? r.json() : null).then(saved => {
      if (off || !saved || !saved.sections) return;
      skipNextWrite.current = true;
      setState(s => ({
        ...s,
        sections: saved.sections
      }));
    }).catch(() => {}).finally(() => {
      didRead.current = true;
      if (!off) setReady(true);
    });
    const t = setTimeout(() => {
      if (!off) setReady(true);
    }, 150);
    return () => {
      off = true;
      clearTimeout(t);
    };
  }, []);
  React.useEffect(() => {
    if (!didRead.current) return;
    if (skipNextWrite.current) {
      skipNextWrite.current = false;
      return;
    }
    const t = setTimeout(() => {
      window.omelette?.writeFile(DC_STATE_FILE, JSON.stringify({
        sections: state.sections
      })).catch(() => {});
    }, 250);
    return () => clearTimeout(t);
  }, [state.sections]);

  // Build registries synchronously from children so FocusOverlay can read
  // them in the same render. Fragments are flattened; wrapping in other
  // elements still opts out of focus/reorder.
  const registry = {}; // slotId -> { sectionId, artboard }
  const sectionMeta = {}; // sectionId -> { title, subtitle, slotIds[] }
  const sectionOrder = [];
  dcFlatten(children).forEach(sec => {
    if (!sec || sec.type !== DCSection) return;
    const sid = sec.props.id ?? sec.props.title;
    if (!sid) return;
    sectionOrder.push(sid);
    const persisted = state.sections[sid] || {};
    const abs = [];
    dcFlatten(sec.props.children).forEach(ab => {
      if (!ab || ab.type !== DCArtboard) return;
      const aid = ab.props.id ?? ab.props.label;
      if (aid) abs.push([aid, ab]);
    });
    // hidden is scoped to one source revision — when the agent regenerates
    // (artboard-ID set changes), prior deletes don't apply to new content.
    const srcKey = abs.map(([k]) => k).join('\x1f');
    const hidden = persisted.srcKey === srcKey ? persisted.hidden || [] : [];
    const srcIds = [];
    abs.forEach(([aid, ab]) => {
      if (hidden.includes(aid)) return;
      registry[`${sid}/${aid}`] = {
        sectionId: sid,
        artboard: ab
      };
      srcIds.push(aid);
    });
    const kept = (persisted.order || []).filter(k => srcIds.includes(k));
    sectionMeta[sid] = {
      title: persisted.title ?? sec.props.title,
      subtitle: sec.props.subtitle,
      slotIds: [...kept, ...srcIds.filter(k => !kept.includes(k))]
    };
  });
  const api = React.useMemo(() => ({
    state,
    section: id => state.sections[id] || {},
    patchSection: (id, p) => setState(s => ({
      ...s,
      sections: {
        ...s.sections,
        [id]: {
          ...s.sections[id],
          ...(typeof p === 'function' ? p(s.sections[id] || {}) : p)
        }
      }
    })),
    setFocus: slotId => setState(s => ({
      ...s,
      focus: slotId
    }))
  }), [state]);

  // Esc exits focus; any outside pointerdown commits an in-progress rename.
  React.useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') api.setFocus(null);
    };
    const onPd = e => {
      const ae = document.activeElement;
      if (ae && ae.isContentEditable && !ae.contains(e.target)) ae.blur();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPd, true);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPd, true);
    };
  }, [api]);
  return /*#__PURE__*/React.createElement(DCCtx.Provider, {
    value: api
  }, /*#__PURE__*/React.createElement(DCViewport, {
    minScale: minScale,
    maxScale: maxScale,
    style: style
  }, ready && children), state.focus && registry[state.focus] && /*#__PURE__*/React.createElement(DCFocusOverlay, {
    entry: registry[state.focus],
    sectionMeta: sectionMeta,
    sectionOrder: sectionOrder
  }));
}

// ─────────────────────────────────────────────────────────────
// DCViewport — transform-based pan/zoom (internal)
//
// Input mapping (Figma-style):
//   • trackpad pinch  → zoom   (ctrlKey wheel; Safari gesture* events)
//   • trackpad scroll → pan    (two-finger)
//   • mouse wheel     → zoom   (notched; distinguished from trackpad scroll)
//   • middle-drag / primary-drag-on-bg → pan
//
// Transform state lives in a ref and is written straight to the DOM
// (translate3d + will-change) so wheel ticks don't go through React —
// keeps pans at 60fps on dense canvases.
// ─────────────────────────────────────────────────────────────
function DCViewport({
  children,
  minScale = 0.1,
  maxScale = 8,
  style = {}
}) {
  const vpRef = React.useRef(null);
  const worldRef = React.useRef(null);
  const tf = React.useRef({
    x: 0,
    y: 0,
    scale: 1
  });
  // Persist viewport across reloads so the user lands back where they were
  // after an agent edit or browser refresh. The sandbox origin is already
  // per-project; pathname keeps multiple canvas files in one project apart.
  const tfKey = 'dc-viewport:' + location.pathname;
  const saveT = React.useRef(0);
  const lastPostedScale = React.useRef();
  const apply = React.useCallback(() => {
    const {
      x,
      y,
      scale
    } = tf.current;
    const el = worldRef.current;
    if (!el) return;
    el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
    // Exposed for zoom-invariant chrome (labels, buttons, TweaksPanel).
    el.style.setProperty('--dc-inv-zoom', String(1 / scale));
    // Keep the host toolbar's % readout in sync with the canvas scale. Pan
    // ticks leave scale unchanged — skip the cross-frame post for those.
    if (lastPostedScale.current !== scale) {
      lastPostedScale.current = scale;
      window.parent.postMessage({
        type: '__dc_zoom',
        scale
      }, '*');
    }
    clearTimeout(saveT.current);
    saveT.current = setTimeout(() => {
      try {
        localStorage.setItem(tfKey, JSON.stringify(tf.current));
      } catch {}
    }, 200);
  }, [tfKey]);
  React.useLayoutEffect(() => {
    const flush = () => {
      clearTimeout(saveT.current);
      try {
        localStorage.setItem(tfKey, JSON.stringify(tf.current));
      } catch {}
    };
    try {
      const s = JSON.parse(localStorage.getItem(tfKey) || 'null');
      if (s && Number.isFinite(s.x) && Number.isFinite(s.y) && Number.isFinite(s.scale)) {
        tf.current = {
          x: s.x,
          y: s.y,
          scale: Math.min(maxScale, Math.max(minScale, s.scale))
        };
        apply();
      }
    } catch {}
    // Flush on pagehide and unmount so a reload within the 200ms debounce
    // window doesn't drop the last pan/zoom.
    window.addEventListener('pagehide', flush);
    return () => {
      window.removeEventListener('pagehide', flush);
      flush();
    };
  }, []);
  React.useEffect(() => {
    const vp = vpRef.current;
    if (!vp) return;
    const zoomAt = (cx, cy, factor) => {
      const r = vp.getBoundingClientRect();
      const px = cx - r.left,
        py = cy - r.top;
      const t = tf.current;
      const next = Math.min(maxScale, Math.max(minScale, t.scale * factor));
      const k = next / t.scale;
      // --dc-inv-zoom consumers (.dc-sectionhead's CSS zoom, each section's
      // marginBottom) reflow on every scale change, vertically shifting the
      // world layout — so a world point mathematically pinned under the cursor
      // drifts as you zoom (content creeps up on zoom-in, down on zoom-out).
      // Anchor the DOM element under the cursor instead: record its screen Y,
      // apply the transform + --dc-inv-zoom, then cancel whatever vertical
      // drift the reflow introduced so it stays put on screen.
      let marker = null,
        markerY0 = 0;
      if (k !== 1) {
        const hit = document.elementFromPoint(cx, cy);
        marker = hit && hit.closest ? hit.closest('[data-dc-slot],[data-dc-section]') : null;
        if (marker) markerY0 = marker.getBoundingClientRect().top;
      }
      // keep the world point under the cursor fixed
      t.x = px - (px - t.x) * k;
      t.y = py - (py - t.y) * k;
      t.scale = next;
      apply();
      if (marker) {
        // A pure zoom around (cx, cy) maps screen Y → cy + (Y - cy) * k. Any
        // departure after the --dc-inv-zoom reflow is the layout drift.
        const drift = marker.getBoundingClientRect().top - (cy + (markerY0 - cy) * k);
        if (Math.abs(drift) > 0.1) {
          t.y -= drift;
          apply();
        }
      }
    };

    // Mouse-wheel vs trackpad-scroll heuristic. A physical wheel sends
    // line-mode deltas (Firefox) or large integer pixel deltas with no X
    // component (Chrome/Safari, typically multiples of 100/120). Trackpad
    // two-finger scroll sends small/fractional pixel deltas, often with
    // non-zero deltaX. ctrlKey is set by the browser for trackpad pinch.
    const isMouseWheel = e => e.deltaMode !== 0 || e.deltaX === 0 && Number.isInteger(e.deltaY) && Math.abs(e.deltaY) >= 40;
    const onWheel = e => {
      e.preventDefault();
      if (isGesturing) return; // Safari: gesture* owns the pinch — discard concurrent wheels
      if ((e.ctrlKey || e.metaKey) && !isMouseWheel(e)) {
        // trackpad pinch, or ctrl/cmd + smooth-scroll mouse. Notched
        // wheels fall through to the fixed-step branch below.
        zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.01));
      } else if (isMouseWheel(e)) {
        // notched mouse wheel — fixed-ratio step per click
        zoomAt(e.clientX, e.clientY, Math.exp(-Math.sign(e.deltaY) * 0.18));
      } else {
        // trackpad two-finger scroll — pan
        tf.current.x -= e.deltaX;
        tf.current.y -= e.deltaY;
        apply();
      }
    };

    // Safari sends native gesture* events for trackpad pinch with a smooth
    // e.scale; preferring these over the ctrl+wheel fallback gives a much
    // better feel there. No-ops on other browsers. Safari also fires
    // ctrlKey wheel events during the same pinch — isGesturing makes
    // onWheel drop those entirely so they neither zoom nor pan.
    let gsBase = 1;
    let isGesturing = false;
    const onGestureStart = e => {
      e.preventDefault();
      isGesturing = true;
      gsBase = tf.current.scale;
    };
    const onGestureChange = e => {
      e.preventDefault();
      zoomAt(e.clientX, e.clientY, gsBase * e.scale / tf.current.scale);
    };
    const onGestureEnd = e => {
      e.preventDefault();
      isGesturing = false;
    };

    // Drag-pan: middle button anywhere, or primary button on canvas
    // background (anything that isn't an artboard or an inline editor).
    let drag = null;
    const onPointerDown = e => {
      const onBg = !e.target.closest('[data-dc-slot], .dc-editable');
      if (!(e.button === 1 || e.button === 0 && onBg)) return;
      e.preventDefault();
      vp.setPointerCapture(e.pointerId);
      drag = {
        id: e.pointerId,
        lx: e.clientX,
        ly: e.clientY
      };
      vp.style.cursor = 'grabbing';
    };
    const onPointerMove = e => {
      if (!drag || e.pointerId !== drag.id) return;
      tf.current.x += e.clientX - drag.lx;
      tf.current.y += e.clientY - drag.ly;
      drag.lx = e.clientX;
      drag.ly = e.clientY;
      apply();
    };
    const onPointerUp = e => {
      if (!drag || e.pointerId !== drag.id) return;
      vp.releasePointerCapture(e.pointerId);
      drag = null;
      vp.style.cursor = '';
    };

    // Host-driven zoom (toolbar % menu). Zooms around viewport centre so the
    // visible midpoint stays fixed — matching the host's iframe-zoom feel.
    const onHostMsg = e => {
      const d = e.data;
      if (d && d.type === '__dc_set_zoom' && typeof d.scale === 'number') {
        const r = vp.getBoundingClientRect();
        zoomAt(r.left + r.width / 2, r.top + r.height / 2, d.scale / tf.current.scale);
      } else if (d && d.type === '__dc_probe') {
        // Host's [readyGen] reset asks whether a canvas is present; it
        // fires on the iframe's native 'load', which for canvases with
        // images/fonts is after our mount-time announce, so re-announce.
        // Clear the pan-tick guard so apply() re-posts the current scale
        // even if it's unchanged — the host just reset dcScale to 1.
        window.parent.postMessage({
          type: '__dc_present'
        }, '*');
        lastPostedScale.current = undefined;
        apply();
      }
    };
    window.addEventListener('message', onHostMsg);
    // Announce canvas mode so the host toolbar proxies its % control here
    // instead of scaling the iframe element (which would just shrink the
    // viewport window of an infinite canvas). The apply() that follows emits
    // the initial __dc_zoom so the toolbar % is correct before first pinch.
    // lastPostedScale reset mirrors the __dc_probe handler: the layout
    // effect's restore-path apply() may already have posted the restored
    // scale (before __dc_present), so clear the guard to re-post it in order.
    window.parent.postMessage({
      type: '__dc_present'
    }, '*');
    lastPostedScale.current = undefined;
    apply();
    vp.addEventListener('wheel', onWheel, {
      passive: false
    });
    vp.addEventListener('gesturestart', onGestureStart, {
      passive: false
    });
    vp.addEventListener('gesturechange', onGestureChange, {
      passive: false
    });
    vp.addEventListener('gestureend', onGestureEnd, {
      passive: false
    });
    vp.addEventListener('pointerdown', onPointerDown);
    vp.addEventListener('pointermove', onPointerMove);
    vp.addEventListener('pointerup', onPointerUp);
    vp.addEventListener('pointercancel', onPointerUp);
    return () => {
      window.removeEventListener('message', onHostMsg);
      vp.removeEventListener('wheel', onWheel);
      vp.removeEventListener('gesturestart', onGestureStart);
      vp.removeEventListener('gesturechange', onGestureChange);
      vp.removeEventListener('gestureend', onGestureEnd);
      vp.removeEventListener('pointerdown', onPointerDown);
      vp.removeEventListener('pointermove', onPointerMove);
      vp.removeEventListener('pointerup', onPointerUp);
      vp.removeEventListener('pointercancel', onPointerUp);
    };
  }, [apply, minScale, maxScale]);
  const gridSvg = `url("data:image/svg+xml,%3Csvg width='120' height='120' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M120 0H0v120' fill='none' stroke='${encodeURIComponent(DC.grid)}' stroke-width='1'/%3E%3C/svg%3E")`;
  return /*#__PURE__*/React.createElement("div", {
    ref: vpRef,
    className: "design-canvas",
    style: {
      height: '100vh',
      width: '100vw',
      background: DC.bg,
      overflow: 'hidden',
      overscrollBehavior: 'none',
      touchAction: 'none',
      position: 'relative',
      fontFamily: DC.font,
      boxSizing: 'border-box',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: worldRef,
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      transformOrigin: '0 0',
      willChange: 'transform',
      width: 'max-content',
      minWidth: '100%',
      minHeight: '100%',
      padding: '60px 0 80px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: -6000,
      backgroundImage: gridSvg,
      backgroundSize: '120px 120px',
      pointerEvents: 'none',
      zIndex: -1
    }
  }), children));
}

// ─────────────────────────────────────────────────────────────
// DCSection — editable title + h-row of artboards in persisted order
// ─────────────────────────────────────────────────────────────
function DCSection({
  id,
  title,
  subtitle,
  children,
  gap = 48
}) {
  const ctx = React.useContext(DCCtx);
  const sid = id ?? title;
  const all = React.Children.toArray(dcFlatten(children));
  const artboards = all.filter(c => c && c.type === DCArtboard);
  const rest = all.filter(c => !(c && c.type === DCArtboard));
  const sec = ctx && sid && ctx.section(sid) || {};
  // Must match DesignCanvas's srcKey computation exactly (it filters falsy
  // IDs), or onDelete persists a srcKey that DesignCanvas never recognizes.
  const allIds = artboards.map(a => a.props.id ?? a.props.label).filter(Boolean);
  const srcKey = allIds.join('\x1f');
  const hidden = sec.srcKey === srcKey ? sec.hidden || [] : [];
  const srcOrder = allIds.filter(k => !hidden.includes(k));
  const order = React.useMemo(() => {
    const kept = (sec.order || []).filter(k => srcOrder.includes(k));
    return [...kept, ...srcOrder.filter(k => !kept.includes(k))];
  }, [sec.order, srcOrder.join('|')]);
  const byId = Object.fromEntries(artboards.map(a => [a.props.id ?? a.props.label, a]));

  // marginBottom counter-scales so the on-screen gap between sections stays
  // constant — otherwise at low zoom the (world-space) gap collapses while
  // the screen-constant sectionhead below it doesn't, and the title reads as
  // belonging to the section above. paddingBottom below is just enough for
  // the 24px artboard-header (abs-positioned above each card) plus ~8px, so
  // the title sits tight against its own row at every zoom.
  return /*#__PURE__*/React.createElement("div", {
    "data-dc-section": sid,
    style: {
      marginBottom: 'calc(80px * var(--dc-inv-zoom, 1))',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 60px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "dc-sectionhead",
    style: {
      paddingBottom: 36
    }
  }, /*#__PURE__*/React.createElement(DCEditable, {
    tag: "div",
    value: sec.title ?? title,
    onChange: v => ctx && sid && ctx.patchSection(sid, {
      title: v
    }),
    style: {
      fontSize: 28,
      fontWeight: 600,
      color: DC.title,
      letterSpacing: -0.4,
      marginBottom: 6,
      display: 'inline-block'
    }
  }), subtitle && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      color: DC.subtitle
    }
  }, subtitle))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap,
      padding: '0 60px',
      alignItems: 'flex-start',
      width: 'max-content'
    }
  }, order.map(k => /*#__PURE__*/React.createElement(DCArtboardFrame, {
    key: k,
    sectionId: sid,
    artboard: byId[k],
    order: order,
    label: (sec.labels || {})[k] ?? byId[k].props.label,
    onRename: v => ctx && ctx.patchSection(sid, x => ({
      labels: {
        ...x.labels,
        [k]: v
      }
    })),
    onReorder: next => ctx && ctx.patchSection(sid, {
      order: next
    }),
    onDelete: () => ctx && ctx.patchSection(sid, x => ({
      hidden: [...(x.srcKey === srcKey ? x.hidden || [] : []), k],
      srcKey
    })),
    onFocus: () => ctx && ctx.setFocus(`${sid}/${k}`)
  }))), rest);
}

// DCArtboard — marker; rendered by DCArtboardFrame via DCSection.
function DCArtboard() {
  return null;
}

// Per-artboard export (kind: 'png' | 'html'). Both paths share the same
// self-contained clone: computed styles baked in, @font-face / <img> /
// inline-style background-image urls inlined as data URIs. PNG wraps the
// clone in foreignObject→canvas at 3× the artboard's natural width×height
// (same pipeline the host uses for page captures); HTML wraps it in a
// minimal standalone document. Both are independent of viewport zoom.
async function dcExport(node, w, h, name, kind) {
  try {
    await document.fonts.ready;
  } catch {}
  const toDataURL = url => fetch(url).then(r => r.blob()).then(b => new Promise(res => {
    const fr = new FileReader();
    fr.onload = () => res(fr.result);
    fr.onerror = () => res(url);
    fr.readAsDataURL(b);
  })).catch(() => url);

  // Collect @font-face rules. ss.cssRules throws SecurityError on
  // cross-origin sheets (e.g. fonts.googleapis.com) — in that case fetch
  // the CSS text directly (those endpoints send ACAO:*) and regex-extract
  // the blocks. @import and @media/@supports are walked so nested
  // @font-face rules aren't missed.
  const fontRules = [],
    pending = [],
    seen = new Set();
  const scrapeCss = href => {
    if (seen.has(href)) return;
    seen.add(href);
    pending.push(fetch(href).then(r => r.text()).then(css => {
      for (const m of css.match(/@font-face\s*{[^}]*}/g) || []) fontRules.push({
        css: m,
        base: href
      });
      for (const m of css.matchAll(/@import\s+(?:url\()?['"]?([^'")\s;]+)/g)) scrapeCss(new URL(m[1], href).href);
    }).catch(() => {}));
  };
  const walk = (rules, base) => {
    for (const r of rules) {
      if (r.type === CSSRule.FONT_FACE_RULE) fontRules.push({
        css: r.cssText,
        base
      });else if (r.type === CSSRule.IMPORT_RULE && r.styleSheet) {
        const ibase = r.styleSheet.href || base;
        try {
          walk(r.styleSheet.cssRules, ibase);
        } catch {
          scrapeCss(ibase);
        }
      } else if (r.cssRules) walk(r.cssRules, base);
    }
  };
  for (const ss of document.styleSheets) {
    const base = ss.href || location.href;
    try {
      walk(ss.cssRules, base);
    } catch {
      if (ss.href) scrapeCss(ss.href);
    }
  }
  while (pending.length) await pending.shift();
  const fontCss = (await Promise.all(fontRules.map(async rule => {
    let out = rule.css,
      m;
    const re = /url\((['"]?)([^'")]+)\1\)/g;
    while (m = re.exec(rule.css)) {
      if (m[2].indexOf('data:') === 0) continue;
      let abs;
      try {
        abs = new URL(m[2], rule.base).href;
      } catch {
        continue;
      }
      out = out.split(m[0]).join('url("' + (await toDataURL(abs)) + '")');
    }
    return out;
  }))).join('\n');
  const cloneStyled = src => {
    if (src.nodeType === 8 || src.nodeType === 1 && src.tagName === 'SCRIPT') return document.createTextNode('');
    const dst = src.cloneNode(false);
    if (src.nodeType === 1) {
      const cs = getComputedStyle(src);
      let txt = '';
      for (let i = 0; i < cs.length; i++) txt += cs[i] + ':' + cs.getPropertyValue(cs[i]) + ';';
      dst.setAttribute('style', txt + 'animation:none;transition:none;');
      if (src.tagName === 'CANVAS') try {
        const im = document.createElement('img');
        im.src = src.toDataURL();
        im.setAttribute('style', txt);
        return im;
      } catch {}
    }
    for (let c = src.firstChild; c; c = c.nextSibling) dst.appendChild(cloneStyled(c));
    return dst;
  };
  const clone = cloneStyled(node);
  clone.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml');
  // Drop the card's own shadow/radius so the export is a flush w×h rect;
  // the artboard's own background (if any) is already in the computed style.
  clone.style.boxShadow = 'none';
  clone.style.borderRadius = '0';
  const jobs = [];
  clone.querySelectorAll('img').forEach(el => {
    const s = el.getAttribute('src');
    if (s && s.indexOf('data:') !== 0) jobs.push(toDataURL(el.src).then(d => el.setAttribute('src', d)));
  });
  [clone, ...clone.querySelectorAll('*')].forEach(el => {
    const bg = el.style.backgroundImage;
    if (!bg) return;
    let m;
    const re = /url\(["']?([^"')]+)["']?\)/g;
    while (m = re.exec(bg)) {
      const tok = m[0],
        url = m[1];
      if (url.indexOf('data:') === 0) continue;
      jobs.push(toDataURL(url).then(d => {
        el.style.backgroundImage = el.style.backgroundImage.split(tok).join('url("' + d + '")');
      }));
    }
  });
  await Promise.all(jobs);
  const xml = new XMLSerializer().serializeToString(clone);
  const save = (blob, ext) => {
    if (!blob) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name + '.' + ext;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  if (kind === 'html') {
    const html = '<!doctype html><html><head><meta charset="utf-8"><title>' + name + '</title>' + (fontCss ? '<style>' + fontCss + '</style>' : '') + '</head><body style="margin:0">' + xml + '</body></html>';
    return save(new Blob([html], {
      type: 'text/html'
    }), 'html');
  }

  // PNG: the SVG's own width/height must be the output resolution — an
  // <img>-loaded SVG rasterizes at its intrinsic size, so sizing it at 1×
  // and ctx.scale()-ing up would just upscale a 1× bitmap. viewBox maps the
  // w×h foreignObject onto the px·w × px·h SVG canvas so the browser renders
  // the HTML at full resolution.
  const px = 3;
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w * px + '" height="' + h * px + '" viewBox="0 0 ' + w + ' ' + h + '"><foreignObject width="' + w + '" height="' + h + '">' + (fontCss ? '<style><![CDATA[' + fontCss + ']]></style>' : '') + xml + '</foreignObject></svg>';
  const img = new Image();
  await new Promise((res, rej) => {
    img.onload = res;
    img.onerror = () => rej(new Error('svg load failed'));
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  });
  const cv = document.createElement('canvas');
  cv.width = w * px;
  cv.height = h * px;
  cv.getContext('2d').drawImage(img, 0, 0);
  cv.toBlob(blob => save(blob, 'png'), 'image/png');
}
function DCArtboardFrame({
  sectionId,
  artboard,
  label,
  order,
  onRename,
  onReorder,
  onFocus,
  onDelete
}) {
  const {
    id: rawId,
    label: rawLabel,
    width = 260,
    height = 480,
    children,
    style = {}
  } = artboard.props;
  const id = rawId ?? rawLabel;
  const ref = React.useRef(null);
  const cardRef = React.useRef(null);
  const menuRef = React.useRef(null);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [confirming, setConfirming] = React.useState(false);

  // ⋯ menu: close on any outside pointerdown. Two-click delete lives inside
  // the menu — first click arms the row, second commits; closing disarms.
  React.useEffect(() => {
    if (!menuOpen) {
      setConfirming(false);
      return;
    }
    const off = e => {
      if (!menuRef.current || !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('pointerdown', off, true);
    return () => document.removeEventListener('pointerdown', off, true);
  }, [menuOpen]);
  const doExport = kind => {
    setMenuOpen(false);
    if (!cardRef.current) return;
    const name = String(label || id || 'artboard').replace(/[^\w\s.-]+/g, '_');
    dcExport(cardRef.current, width, height, name, kind).catch(e => console.error('[design-canvas] export failed:', e));
  };

  // Live drag-reorder: dragged card sticks to cursor; siblings slide into
  // their would-be slots in real time via transforms. DOM order only
  // changes on drop.
  const onGripDown = e => {
    e.preventDefault();
    e.stopPropagation();
    const me = ref.current;
    // translateX is applied in local (pre-scale) space but pointer deltas and
    // getBoundingClientRect().left are screen-space — divide by the viewport's
    // current scale so the dragged card tracks the cursor at any zoom level.
    const scale = me.getBoundingClientRect().width / me.offsetWidth || 1;
    const peers = Array.from(document.querySelectorAll(`[data-dc-section="${sectionId}"] [data-dc-slot]`));
    const homes = peers.map(el => ({
      el,
      id: el.dataset.dcSlot,
      x: el.getBoundingClientRect().left
    }));
    const slotXs = homes.map(h => h.x);
    const startIdx = order.indexOf(id);
    const startX = e.clientX;
    let liveOrder = order.slice();
    me.classList.add('dc-dragging');
    const layout = () => {
      for (const h of homes) {
        if (h.id === id) continue;
        const slot = liveOrder.indexOf(h.id);
        h.el.style.transform = `translateX(${(slotXs[slot] - h.x) / scale}px)`;
      }
    };
    const move = ev => {
      const dx = ev.clientX - startX;
      me.style.transform = `translateX(${dx / scale}px)`;
      const cur = homes[startIdx].x + dx;
      let nearest = 0,
        best = Infinity;
      for (let i = 0; i < slotXs.length; i++) {
        const d = Math.abs(slotXs[i] - cur);
        if (d < best) {
          best = d;
          nearest = i;
        }
      }
      if (liveOrder.indexOf(id) !== nearest) {
        liveOrder = order.filter(k => k !== id);
        liveOrder.splice(nearest, 0, id);
        layout();
      }
    };
    const up = () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
      const finalSlot = liveOrder.indexOf(id);
      me.classList.remove('dc-dragging');
      me.style.transform = `translateX(${(slotXs[finalSlot] - homes[startIdx].x) / scale}px)`;
      // After the settle transition, kill transitions + clear transforms +
      // commit the reorder in the same frame so there's no visual snap-back.
      setTimeout(() => {
        for (const h of homes) {
          h.el.style.transition = 'none';
          h.el.style.transform = '';
        }
        if (liveOrder.join('|') !== order.join('|')) onReorder(liveOrder);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          for (const h of homes) h.el.style.transition = '';
        }));
      }, 180);
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    "data-dc-slot": id,
    style: {
      position: 'relative',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "dc-header",
    "data-omelette-chrome": "",
    style: {
      color: DC.label
    },
    onPointerDown: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    className: "dc-labelrow"
  }, /*#__PURE__*/React.createElement("div", {
    className: "dc-grip",
    onPointerDown: onGripDown,
    title: "Drag to reorder"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "9",
    height: "13",
    viewBox: "0 0 9 13",
    fill: "currentColor",
    style: {
      fill: "rgb(0, 0, 0)"
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "2",
    cy: "2",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7",
    cy: "2",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "2",
    cy: "6.5",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7",
    cy: "6.5",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "2",
    cy: "11",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7",
    cy: "11",
    r: "1.1"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "dc-labeltext",
    onClick: onFocus,
    title: "Click to focus"
  }, /*#__PURE__*/React.createElement(DCEditable, {
    value: label,
    onChange: onRename,
    onClick: e => e.stopPropagation(),
    style: {
      fontSize: 15,
      fontWeight: 500,
      color: DC.label,
      lineHeight: 1
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "dc-btns"
  }, /*#__PURE__*/React.createElement("div", {
    ref: menuRef,
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "dc-kebab",
    title: "More",
    onClick: () => setMenuOpen(o => !o)
  }, /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 12 12",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "2.5",
    cy: "6",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "6",
    cy: "6",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "9.5",
    cy: "6",
    r: "1.1"
  }))), menuOpen && /*#__PURE__*/React.createElement("div", {
    className: "dc-menu",
    onPointerDown: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => doExport('png')
  }, "Download PNG"), /*#__PURE__*/React.createElement("button", {
    onClick: () => doExport('html')
  }, "Download HTML"), /*#__PURE__*/React.createElement("hr", null), /*#__PURE__*/React.createElement("button", {
    className: "dc-danger",
    onClick: () => {
      if (confirming) {
        setMenuOpen(false);
        onDelete();
      } else setConfirming(true);
    }
  }, confirming ? 'Click again to delete' : 'Delete'))), /*#__PURE__*/React.createElement("button", {
    className: "dc-expand",
    onClick: onFocus,
    title: "Focus"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 12 12",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 1h4v4M5 11H1V7M11 1L7.5 4.5M1 11l3.5-3.5"
  }))))), /*#__PURE__*/React.createElement("div", {
    ref: cardRef,
    className: "dc-card",
    style: {
      borderRadius: 2,
      boxShadow: '0 1px 3px rgba(0,0,0,.08),0 4px 16px rgba(0,0,0,.06)',
      overflow: 'hidden',
      width,
      height,
      background: '#fff',
      ...style
    }
  }, children || /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#bbb',
      fontSize: 13,
      fontFamily: DC.font
    }
  }, id)));
}

// Inline rename — commits on blur or Enter.
function DCEditable({
  value,
  onChange,
  style,
  tag = 'span',
  onClick
}) {
  const T = tag;
  return /*#__PURE__*/React.createElement(T, {
    className: "dc-editable",
    contentEditable: true,
    suppressContentEditableWarning: true,
    onClick: onClick,
    onPointerDown: e => e.stopPropagation(),
    onBlur: e => onChange && onChange(e.currentTarget.textContent),
    onKeyDown: e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        e.currentTarget.blur();
      }
    },
    style: style
  }, value);
}

// ─────────────────────────────────────────────────────────────
// Focus mode — overlay one artboard; ←/→ within section, ↑/↓ across
// sections, Esc or backdrop click to exit.
// ─────────────────────────────────────────────────────────────
function DCFocusOverlay({
  entry,
  sectionMeta,
  sectionOrder
}) {
  const ctx = React.useContext(DCCtx);
  const {
    sectionId,
    artboard
  } = entry;
  const sec = ctx.section(sectionId);
  const meta = sectionMeta[sectionId];
  const peers = meta.slotIds;
  const aid = artboard.props.id ?? artboard.props.label;
  const idx = peers.indexOf(aid);
  const secIdx = sectionOrder.indexOf(sectionId);
  const go = d => {
    const n = peers[(idx + d + peers.length) % peers.length];
    if (n) ctx.setFocus(`${sectionId}/${n}`);
  };
  const goSection = d => {
    // Sections whose artboards are all deleted have slotIds:[] — step past
    // them to the next non-empty section so ↑/↓ doesn't dead-end.
    const n = sectionOrder.length;
    for (let i = 1; i < n; i++) {
      const ns = sectionOrder[((secIdx + d * i) % n + n) % n];
      const first = sectionMeta[ns] && sectionMeta[ns].slotIds[0];
      if (first) {
        ctx.setFocus(`${ns}/${first}`);
        return;
      }
    }
  };
  React.useEffect(() => {
    const k = e => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        go(-1);
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        go(1);
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        goSection(-1);
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        goSection(1);
      }
    };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  });
  const {
    width = 260,
    height = 480,
    children
  } = artboard.props;
  const [vp, setVp] = React.useState({
    w: window.innerWidth,
    h: window.innerHeight
  });
  React.useEffect(() => {
    const r = () => setVp({
      w: window.innerWidth,
      h: window.innerHeight
    });
    window.addEventListener('resize', r);
    return () => window.removeEventListener('resize', r);
  }, []);
  const scale = Math.max(0.1, Math.min((vp.w - 200) / width, (vp.h - 260) / height, 2));
  const [ddOpen, setDd] = React.useState(false);
  const Arrow = ({
    dir,
    onClick
  }) => /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      onClick();
    },
    style: {
      position: 'absolute',
      top: '50%',
      [dir]: 28,
      transform: 'translateY(-50%)',
      border: 'none',
      background: 'rgba(255,255,255,.08)',
      color: 'rgba(255,255,255,.9)',
      width: 44,
      height: 44,
      borderRadius: 22,
      fontSize: 18,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background .15s'
    },
    onMouseEnter: e => e.currentTarget.style.background = 'rgba(255,255,255,.18)',
    onMouseLeave: e => e.currentTarget.style.background = 'rgba(255,255,255,.08)'
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 18 18",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: dir === 'left' ? 'M11 3L5 9l6 6' : 'M7 3l6 6-6 6'
  })));

  // Portal to body so position:fixed is the real viewport regardless of any
  // transform on DesignCanvas's ancestors (including the canvas zoom itself).
  return ReactDOM.createPortal(/*#__PURE__*/React.createElement("div", {
    onClick: () => ctx.setFocus(null),
    onWheel: e => e.preventDefault(),
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 100,
      background: 'rgba(24,20,16,.6)',
      backdropFilter: 'blur(14px)',
      fontFamily: DC.font,
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 72,
      display: 'flex',
      alignItems: 'flex-start',
      padding: '16px 20px 0',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setDd(o => !o),
    style: {
      border: 'none',
      background: 'transparent',
      color: '#fff',
      cursor: 'pointer',
      padding: '6px 8px',
      borderRadius: 6,
      textAlign: 'left',
      fontFamily: 'inherit'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 18,
      fontWeight: 600,
      letterSpacing: -0.3
    }
  }, meta.title), /*#__PURE__*/React.createElement("svg", {
    width: "11",
    height: "11",
    viewBox: "0 0 11 11",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    style: {
      opacity: .7
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2 4l3.5 3.5L9 4"
  }))), meta.subtitle && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontSize: 13,
      opacity: .6,
      fontWeight: 400,
      marginTop: 2
    }
  }, meta.subtitle)), ddOpen && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '100%',
      left: 0,
      marginTop: 4,
      background: '#2a251f',
      borderRadius: 8,
      boxShadow: '0 8px 32px rgba(0,0,0,.4)',
      padding: 4,
      minWidth: 200,
      zIndex: 10
    }
  }, sectionOrder.filter(sid => sectionMeta[sid].slotIds.length).map(sid => /*#__PURE__*/React.createElement("button", {
    key: sid,
    onClick: () => {
      setDd(false);
      const f = sectionMeta[sid].slotIds[0];
      if (f) ctx.setFocus(`${sid}/${f}`);
    },
    style: {
      display: 'block',
      width: '100%',
      textAlign: 'left',
      border: 'none',
      cursor: 'pointer',
      background: sid === sectionId ? 'rgba(255,255,255,.1)' : 'transparent',
      color: '#fff',
      padding: '8px 12px',
      borderRadius: 5,
      fontSize: 14,
      fontWeight: sid === sectionId ? 600 : 400,
      fontFamily: 'inherit'
    }
  }, sectionMeta[sid].title)))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => ctx.setFocus(null),
    onMouseEnter: e => e.currentTarget.style.background = 'rgba(255,255,255,.12)',
    onMouseLeave: e => e.currentTarget.style.background = 'transparent',
    style: {
      border: 'none',
      background: 'transparent',
      color: 'rgba(255,255,255,.7)',
      width: 32,
      height: 32,
      borderRadius: 16,
      fontSize: 20,
      cursor: 'pointer',
      lineHeight: 1,
      transition: 'background .12s'
    }
  }, "\xD7")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 64,
      bottom: 56,
      left: 100,
      right: 100,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      width: width * scale,
      height: height * scale,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width,
      height,
      transform: `scale(${scale})`,
      transformOrigin: 'top left',
      background: '#fff',
      borderRadius: 2,
      overflow: 'hidden',
      boxShadow: '0 20px 80px rgba(0,0,0,.4)'
    }
  }, children || /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#bbb'
    }
  }, aid))), /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      fontSize: 14,
      fontWeight: 500,
      opacity: .85,
      textAlign: 'center'
    }
  }, (sec.labels || {})[aid] ?? artboard.props.label, /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: .5,
      marginLeft: 10,
      fontVariantNumeric: 'tabular-nums'
    }
  }, idx + 1, " / ", peers.length))), /*#__PURE__*/React.createElement(Arrow, {
    dir: "left",
    onClick: () => go(-1)
  }), /*#__PURE__*/React.createElement(Arrow, {
    dir: "right",
    onClick: () => go(1)
  }), /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      position: 'absolute',
      bottom: 20,
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      gap: 8
    }
  }, peers.map((p, i) => /*#__PURE__*/React.createElement("button", {
    key: p,
    onClick: () => ctx.setFocus(`${sectionId}/${p}`),
    style: {
      border: 'none',
      padding: 0,
      cursor: 'pointer',
      width: 6,
      height: 6,
      borderRadius: 3,
      background: i === idx ? '#fff' : 'rgba(255,255,255,.3)'
    }
  })))), document.body);
}

// ─────────────────────────────────────────────────────────────
// Post-it — absolute-positioned sticky note
// ─────────────────────────────────────────────────────────────
function DCPostIt({
  children,
  top,
  left,
  right,
  bottom,
  rotate = -2,
  width = 180
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top,
      left,
      right,
      bottom,
      width,
      background: DC.postitBg,
      padding: '14px 16px',
      fontFamily: '"Comic Sans MS", "Marker Felt", "Segoe Print", cursive',
      fontSize: 14,
      lineHeight: 1.4,
      color: DC.postitText,
      boxShadow: '0 2px 8px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.08)',
      transform: `rotate(${rotate}deg)`,
      zIndex: 5
    }
  }, children);
}
Object.assign(window, {
  DesignCanvas,
  DCSection,
  DCArtboard,
  DCPostIt
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "design-canvas.jsx", error: String((e && e.message) || e) }); }

// export/src/content.jsx
try { (() => {
/* ============================================================================
   content.jsx — South Florida Advisor · daily editorial calendar
   May 29 → June 30, 2026  (33 days). Source: May market briefing.
   Exposes window.SFA_CONTENT (array of day objects).
   Each day carries its frame spec(s) + caption + hashtags for posting.
   ============================================================================ */

const R = window.__resources || {};
const IMG = {
  skyline: R.skyline,
  waterfront: R.waterfront,
  coast: R.coast,
  estate: R.estate,
  water: R.water,
  palm: R.palm,
  portrait: R.portrait
};
const CTA = {
  briefing: "Private market briefings, by request — DM \u201cBRIEFING\u201d.",
  picture: "For the full picture, not the headline.",
  intro: "Representation, by introduction.",
  quiet: "When you're ready for a quieter conversation about the coast, I'm here."
};
const TAGS = {
  base: "#SouthFloridaRealEstate #MiamiRealEstate #LuxuryRealEstate #MiamiLuxuryHomes",
  market: "#MiamiMarket #RealEstateInsights #LuxuryMarket #PropertyAdvisor",
  hood: "#Brickell #CoconutGrove #CoralGables #BalHarbour #SunnyIsles #FortLauderdale #PalmBeach",
  buy: "#LuxuryLiving #WaterfrontHomes #MiamiCondos #HomeBuyingTips #RealEstateAdvisor"
};
const C = [/* ===================== WEEK 1 — THE DUAL ECONOMY ===================== */
{
  n: 1,
  date: "Thu · May 29",
  week: 1,
  pillar: "The Dual Economy",
  type: "Hook",
  dir: "A · Cinematic",
  mode: "Teach",
  template: "cinematic",
  image: IMG.skyline,
  eyebrow: "Market Insight",
  dateTag: "May 29",
  headline: "One Coast,\nTwo Markets",
  sub: "South Florida no longer moves as one market. Knowing which one you're in changes everything.",
  footR: "Miami · Gold Coast",
  caption: "Here's the thing most market recaps miss: South Florida isn't one market anymore — it's two, moving to completely different rhythms.\n\nThis month I'm breaking down the forces actually shaping the coast right now: the dual economy, the neighborhood map, and why the headline number rarely tells you the truth.\n\nFollow along. " + CTA.picture,
  tags: TAGS.base + " " + TAGS.market
}, {
  n: 2,
  date: "Fri · May 30",
  week: 1,
  pillar: "The Dual Economy",
  type: "Carousel",
  dir: "Mixed",
  mode: "Teach",
  slides: [{
    template: "hook",
    eyebrow: "The Dual Economy · 01",
    display: "Two\nEconomies,\nOne Coast",
    body: "Why South Florida no longer moves as a single market."
  }, {
    template: "data",
    eyebrow: "The Traditional Market",
    secnum: "02",
    head: "Tied to the\ncycle.",
    headSm: true,
    body: "Investors, second-home owners and entry-level buyers. Sensitive to interest rates and the broader economy — they move when money is cheap and pause when it isn't."
  }, {
    template: "data",
    eyebrow: "Luxury Relocation",
    secnum: "03",
    head: "Insulated\nfrom the cycle.",
    headSm: true,
    body: "Relocation and ultra-luxury demand follows a different, stepped pattern — largely shielded from the rate pressure that moves everyone else.",
    tealChip: true
  }, {
    template: "hook",
    eyebrow: "The Takeaway · 04",
    display: "Same map.\nDifferent\nrules.",
    small: true,
    body: "Read the wrong market and you'll misprice the right home. " + CTA.briefing,
    footR: "By request"
  }],
  caption: "Two buyers. Two markets. One coast. \u2192\n\nThe traditional market (investors, second-home and entry-level buyers) lives and dies by interest rates. The luxury relocation market plays a different game entirely — stepped, steady, largely insulated from the cycle.\n\nWhen people say \u201cthe Miami market is up/down,\u201d ask: which one?\n\nSwipe through, then save this for your next conversation. " + CTA.picture,
  tags: TAGS.base + " " + TAGS.market
}, {
  n: 3,
  date: "Sat · May 31",
  week: 1,
  pillar: "Positioning",
  type: "Quote",
  dir: "C · Editorial",
  mode: "Promote",
  template: "quote",
  eyebrow: "Advisor's Note",
  quote: "A market report tells you the weather. I tell you which building stays dry.",
  tagRight: "Private Representation",
  caption: "Reports are useful. But a report can't walk a building, vet an HOA, or tell you when to walk away.\n\nThat's the difference between information and representation.\n\n" + CTA.intro,
  tags: TAGS.base + " " + TAGS.market
}, /* ===================== WEEK 2 — THE NEIGHBORHOOD MAP ===================== */
{
  n: 4,
  date: "Sun · Jun 1",
  week: 2,
  pillar: "The Neighborhood Map",
  type: "Data",
  dir: "B · Data Block",
  mode: "Teach",
  template: "data",
  eyebrow: "The Map · June 2026",
  head: "Where the market\nactually sits.",
  headSm: true,
  rows: [{
    cls: "correct",
    tag: "Softening",
    place: "Edgewater · Aventura · Sunny Isles"
  }, {
    cls: "stable",
    tag: "Stable",
    place: "Brickell · South of Fifth · Bal Harbour"
  }, {
    cls: "rising",
    tag: "Rising",
    place: "Coconut Grove · Coral Gables · Pinecrest"
  }],
  footR: "Three markets, one ZIP apart",
  caption: "The South Florida map, simplified into three groups:\n\n\u2192 SOFTENING — Edgewater, Aventura, Sunny Isles Beach. Correcting, with more room to negotiate.\n\u2192 STABLE / GROWTH POCKETS — Brickell, South of Fifth, Bal Harbour & Surfside, where the right building outperforms the area.\n\u2192 RISING / \u201cHERO\u201d MARKETS — Coconut Grove, Coral Gables, Pinecrest, Kendall, Fort Lauderdale, Palm Beach.\n\nSave this. We'll go neighborhood by neighborhood all week. " + CTA.picture,
  tags: TAGS.base + " " + TAGS.hood
}, {
  n: 5,
  date: "Mon · Jun 2",
  week: 2,
  pillar: "The Neighborhood Map",
  type: "Spotlight",
  dir: "A · Cinematic",
  mode: "Promote",
  template: "cinematic",
  image: IMG.waterfront,
  eyebrow: "Neighborhood · Rising",
  dateTag: "Jun 2",
  headline: "Coconut\nGrove",
  sub: "A \u201chero\u201d market — buyers here are paying for a standard, not just an address.",
  footR: "33133",
  caption: "Coconut Grove keeps earning its \u201chero market\u201d status. Demand is rising because the product is rising — quality, canopy, walkable village life, and waterfront that's genuinely scarce.\n\nThis is what a rising market looks like: buyers competing on standard, not just location.\n\n" + CTA.quiet,
  tags: TAGS.base + " #CoconutGrove " + TAGS.hood
}, {
  n: 6,
  date: "Tue · Jun 3",
  week: 2,
  pillar: "The Neighborhood Map",
  type: "Insight",
  dir: "B · Data Block",
  mode: "Teach",
  template: "data",
  eyebrow: "Reading the Market",
  secnum: "\u2014",
  head: "Softening\nisn't sinking.",
  headSm: true,
  body: "Edgewater, Aventura and Sunny Isles are correcting — more inventory, more negotiation. For the prepared buyer, that's opportunity, not alarm. The question is never \u201cup or down,\u201d it's \u201cwhich building, at what price.\u201d",
  footR: "Edgewater · Aventura · Sunny Isles",
  caption: "\u201cSoftening\u201d gets read as bad news. It isn't — not if you're buying.\n\nEdgewater, Aventura and Sunny Isles are seeing more inventory and more negotiating room. For a buyer who knows the buildings, that's a window.\n\nThe trick is separating a genuine discount from a property that's simply overpriced. That's where granular data earns its keep. " + CTA.picture,
  tags: TAGS.base + " #SunnyIsles #Aventura #Edgewater " + TAGS.market
}, {
  n: 7,
  date: "Wed · Jun 4",
  week: 2,
  pillar: "The Neighborhood Map",
  type: "Spotlight",
  dir: "C · Editorial",
  mode: "Promote",
  template: "spotlight",
  image: IMG.skyline,
  eyebrow: "Neighborhood · Stable",
  title: "Brickell",
  body: "Stable on the surface — but the right building outperforms the whole block.",
  caption: "Brickell looks \u201cstable\u201d in the aggregate. Zoom in and the picture splits: specific high-end towers are quietly outperforming the broader neighborhood number.\n\nThat gap — between the area average and the standout building — is exactly where value (or risk) hides.\n\nNever buy the neighborhood. Buy the building. " + CTA.intro,
  tags: TAGS.base + " #Brickell #MiamiCondos " + TAGS.market
}, {
  n: 8,
  date: "Thu · Jun 5",
  week: 2,
  pillar: "The Neighborhood Map",
  type: "Carousel",
  dir: "Mixed",
  mode: "Teach",
  slides: [{
    template: "hook",
    eyebrow: "The Map · 01",
    display: "Three\nMarkets,\nOne ZIP\nApart",
    small: true,
    body: "The coast isn't one temperature. Here are the three."
  }, {
    template: "cinematic",
    image: IMG.coast,
    eyebrow: "Softening",
    headline: "Edgewater ·\nAventura ·\nSunny Isles",
    small: true,
    sub: "Correcting. More inventory, more room to negotiate.",
    footR: "Group 01"
  }, {
    template: "cinematic",
    image: IMG.skyline,
    eyebrow: "Stable",
    headline: "Brickell ·\nSouth of Fifth ·\nBal Harbour",
    small: true,
    sub: "Holding — the right building outperforms the area.",
    footR: "Group 02"
  }, {
    template: "cinematic",
    image: IMG.waterfront,
    eyebrow: "Rising",
    headline: "The Grove ·\nGables ·\nPinecrest",
    small: true,
    sub: "Leading. Quality is setting the price.",
    footR: "Group 03"
  }, {
    template: "hook",
    eyebrow: "The Takeaway · 05",
    display: "One coast.\nThree\ndifferent\nrooms.",
    small: true,
    body: "Know which room you're standing in before you make an offer. " + CTA.briefing,
    footR: "By request"
  }],
  caption: "Three markets, one ZIP apart. \u2192\n\nSoftening, stable, and rising neighborhoods can sit minutes from each other — and behave nothing alike. Treat them the same and you'll overpay in one and miss the window in another.\n\nSwipe through the map, then save it. " + CTA.picture,
  tags: TAGS.base + " " + TAGS.hood
}, {
  n: 9,
  date: "Fri · Jun 6",
  week: 2,
  pillar: "Positioning",
  type: "Quote",
  dir: "C · Editorial",
  mode: "Promote",
  template: "quote",
  eyebrow: "Advisor's Note",
  small: true,
  quote: "The market doesn't have one temperature. It has three different rooms — and I know which one you're standing in.",
  tagRight: "Local Authority",
  caption: "The single biggest mistake I see? Treating \u201cthe Miami market\u201d as one thing.\n\nMy job is to tell you exactly which room you're in — softening, stable, or rising — before you write an offer. " + CTA.quiet,
  tags: TAGS.base + " " + TAGS.market
}, {
  n: 10,
  date: "Sat · Jun 7",
  week: 2,
  pillar: "The Neighborhood Map",
  type: "Spotlight",
  dir: "A · Cinematic",
  mode: "Promote",
  template: "cinematic",
  image: IMG.coast,
  eyebrow: "Neighborhood · Rising",
  dateTag: "Jun 7",
  headline: "Palm Beach\n& Fort\nLauderdale",
  small: true,
  sub: "The coast's momentum isn't only Miami. The Gold Coast is rising on its own terms.",
  footR: "Broward · Palm Beach",
  caption: "Miami gets the headlines, but the Gold Coast is writing its own story.\n\nFort Lauderdale and Palm Beach are firmly in the rising group — drawing relocation buyers who want waterfront, space, and a quieter kind of luxury.\n\nIf your search stops at the county line, you're missing some of the best value on the coast. " + CTA.picture,
  tags: TAGS.base + " #FortLauderdale #PalmBeach #WaterfrontHomes"
}, /* ===================== WEEK 3 — THE GRANULAR VIEW ===================== */
{
  n: 11,
  date: "Sun · Jun 8",
  week: 3,
  pillar: "The Granular View",
  type: "Hook",
  dir: "A · Cinematic",
  mode: "Teach",
  template: "cinematic",
  image: IMG.waterfront,
  eyebrow: "The Granular View",
  dateTag: "Jun 8",
  headline: "The Headline\nNumber Is\nLying to You",
  small: true,
  sub: "Citywide averages can't price a single home. The truth lives in the details.",
  footR: "Why reports mislead",
  caption: "\u201cMiami prices are up 8%.\u201d Okay — but you're not buying Miami. You're buying one home.\n\nGeneralized reports are built on averages, and averages quietly blend a softening tower with a record-setting penthouse. For a real value decision, the headline is almost useless.\n\nThis week: how to actually price a home. " + CTA.picture,
  tags: TAGS.base + " " + TAGS.market
}, {
  n: 12,
  date: "Mon · Jun 9",
  week: 3,
  pillar: "The Granular View",
  type: "Stat",
  dir: "A · Cinematic",
  mode: "Teach",
  template: "cinematic",
  image: IMG.waterfront,
  eyebrow: "The Metric",
  dateTag: "Jun 9",
  big: "$/SF",
  sub: "The one number that separates genuine luxury value from overreaching inventory.",
  footR: "Dollar per square foot",
  caption: "If I could only keep one number, it's this one: dollar-per-square-foot.\n\nNot list price. Not the neighborhood average. $/SF — measured against truly comparable homes — is what exposes whether you're looking at real luxury value or overreaching inventory wearing a luxury price.\n\nSave this before your next showing. " + CTA.briefing,
  tags: TAGS.base + " #RealEstateTips " + TAGS.market
}, {
  n: 13,
  date: "Tue · Jun 10",
  week: 3,
  pillar: "The Granular View",
  type: "Carousel",
  dir: "Mixed",
  mode: "Teach",
  slides: [{
    template: "hook",
    eyebrow: "The Granular View · 01",
    display: "How I\nActually\nValue a\nHome",
    small: true,
    body: "Three things I look at before the list price."
  }, {
    template: "data",
    eyebrow: "The Granular View",
    secnum: "02",
    head: "01 · Dollar per\nsquare foot",
    headSm: true,
    body: "What comparable homes truly trade for, foot by foot — not list price, not the neighborhood blur."
  }, {
    template: "data",
    eyebrow: "The Granular View",
    secnum: "03",
    head: "02 · The building\nitself",
    headSm: true,
    body: "Two units, same address, very different value. Line, floor, view, finish, HOA health — all of it moves the number.",
    tealChip: true
  }, {
    template: "data",
    eyebrow: "The Granular View",
    secnum: "04",
    head: "03 · Real comps,\nnot the MLS blur",
    headSm: true,
    body: "Closed sales, current competition, and the quiet off-market trades that never hit a portal."
  }, {
    template: "hook",
    eyebrow: "The Takeaway · 05",
    display: "Granular\nbeats\ngeneral.",
    small: true,
    body: "Every time. " + CTA.briefing,
    footR: "By request"
  }],
  caption: "How I actually value a home (it's not the Zestimate). \u2192\n\n1\ufe0f $/SF against real comparables\n2\ufe0f The building itself — line, floor, view, HOA\n3\ufe0f Real comps, including off-market\n\nThis is the work that generalized reports can't do for you. Swipe, save, share with anyone about to make an offer. " + CTA.picture,
  tags: TAGS.base + " #RealEstateAdvisor #HomeBuyingTips " + TAGS.market
}, {
  n: 14,
  date: "Wed · Jun 11",
  week: 3,
  pillar: "The Granular View",
  type: "Spotlight",
  dir: "C · Editorial",
  mode: "Teach",
  template: "spotlight",
  image: IMG.estate,
  eyebrow: "Building vs. Area",
  title: "Building over ZIP.",
  body: "A softening neighborhood can still hold a standout home. Granular data is how you find it.",
  caption: "A \u201csoftening\u201d ZIP code can still contain the best buy on the block — and a \u201crising\u201d one can hide an overpriced trap.\n\nThe area average is a starting point, never the answer. The home, the building, the specific line — that's the decision.\n\nThis is the entire case for granular analysis. " + CTA.intro,
  tags: TAGS.base + " " + TAGS.market
}, {
  n: 15,
  date: "Thu · Jun 12",
  week: 3,
  pillar: "Positioning",
  type: "Quote",
  dir: "C · Editorial",
  mode: "Promote",
  template: "quote",
  eyebrow: "Advisor's Note",
  quote: "Averages describe a city. They never describe your home.",
  tagRight: "The Granular View",
  caption: "Worth repeating: an average is a story about thousands of homes. It says nothing about yours.\n\nBring me the address and I'll tell you the real story. " + CTA.quiet,
  tags: TAGS.base + " " + TAGS.market
}, {
  n: 16,
  date: "Fri · Jun 13",
  week: 3,
  pillar: "The Neighborhood Map",
  type: "Spotlight",
  dir: "A · Cinematic",
  mode: "Promote",
  template: "cinematic",
  image: IMG.estate,
  eyebrow: "Neighborhoods · Rising",
  dateTag: "Jun 13",
  headline: "Coral Gables\n& Pinecrest",
  small: true,
  sub: "Space, canopy, and quality — why families keep choosing the southern suburbs.",
  footR: "Gables · Pinecrest",
  caption: "Coral Gables and Pinecrest sit firmly in the rising group, and the reason is simple: they offer what the towers can't — space, mature canopy, privacy, and a quality of build that holds value.\n\nFor relocation families, this is the sweet spot. Demand here isn't slowing down. " + CTA.picture,
  tags: TAGS.base + " #CoralGables #Pinecrest #LuxuryLiving"
}, {
  n: 17,
  date: "Sat · Jun 14",
  week: 3,
  pillar: "Positioning",
  type: "Promo",
  dir: "C · Editorial",
  mode: "Promote",
  template: "hook",
  eyebrow: "Private Representation",
  display: "A Quieter\nWay to Buy",
  body: "We advise a small number of clients on the coast's most considered homes — quietly, and by introduction.",
  footR: "By request",
  caption: "Not everyone wants their search splashed across a portal.\n\nI work with a small number of buyers and sellers on South Florida's most considered homes — including off-market opportunities that never go public.\n\nIf that's the kind of process you're after, let's talk. " + CTA.intro,
  tags: TAGS.base + " #OffMarket #LuxuryRealEstate #PrivateRepresentation"
}, /* ===================== WEEK 4 — THE NEW STANDARD ===================== */
{
  n: 18,
  date: "Sun · Jun 15",
  week: 4,
  pillar: "The New Standard",
  type: "Hook",
  dir: "A · Cinematic",
  mode: "Teach",
  template: "cinematic",
  image: IMG.estate,
  eyebrow: "The Outlook",
  dateTag: "Jun 15",
  headline: "The Bar\nHas Been\nRaised",
  sub: "Ultra-luxury quality keeps climbing. The new standard is quickly becoming the baseline.",
  footR: "South Florida",
  caption: "The last few years didn't just move prices — they moved expectations.\n\nDesign, finish, architecture, true waterfront: what used to be exceptional is now the entry point at the top of the market. The bar has been raised, and it isn't coming back down.\n\nThis week: what that means for buyers and sellers. " + CTA.picture,
  tags: TAGS.base + " " + TAGS.market
}, {
  n: 19,
  date: "Mon · Jun 16",
  week: 4,
  pillar: "The New Standard",
  type: "Insight",
  dir: "B · Data Block",
  mode: "Teach",
  template: "data",
  eyebrow: "The Outlook",
  secnum: "\u2014",
  head: "Quality is the\nnew currency.",
  headSm: true,
  body: "The last three to four years reset the definition of luxury. Finish, design and provenance now command the premium — and the buyers who can, are paying it.",
  footR: "Ultra-luxury",
  caption: "In today's market, quality isn't a nice-to-have — it's the currency.\n\nThe price growth of the last 3\u20134 years has been concentrated where the product is genuinely exceptional. Provenance, architecture, finish: that's what's commanding the premium, and demand for it shows no sign of cooling. " + CTA.briefing,
  tags: TAGS.base + " #LuxuryMarket #UltraLuxury " + TAGS.market
}, {
  n: 20,
  date: "Tue · Jun 17",
  week: 4,
  pillar: "The New Standard",
  type: "Carousel",
  dir: "Mixed",
  mode: "Teach",
  slides: [{
    template: "hook",
    eyebrow: "The New Standard · 01",
    display: "What\n\u2018Left\nBehind\u2019\nLooks Like",
    small: true,
    body: "The market is splitting into two piles. Know which one you own."
  }, {
    template: "data",
    eyebrow: "Raised the Bar",
    secnum: "02",
    head: "Trades quickly.\nAt a premium.",
    headSm: true,
    body: "Turnkey design, real architecture, true waterfront, integrated systems. Quality buyers compete for these."
  }, {
    template: "data",
    eyebrow: "Left Behind",
    secnum: "03",
    head: "Sits. Then\ncuts.",
    headSm: true,
    body: "Dated finishes, awkward layouts, deferred maintenance — priced like it's still 2021. The market quietly moves on.",
    tealChip: true
  }, {
    template: "hook",
    eyebrow: "The Takeaway · 04",
    display: "Meet the\nstandard,\nor meet the\nreality.",
    small: true,
    body: "Renovate to today's bar, or price to today's truth. " + CTA.briefing,
    footR: "By request"
  }],
  caption: "The market is sorting homes into two piles. \u2192\n\nPile one — turnkey, designed, genuinely special — trades fast and at a premium.\nPile two — dated and priced for a market that's gone — sits, then cuts.\n\nIf you're selling, this swipe is the most important thing you'll read this month. " + CTA.picture,
  tags: TAGS.base + " #HomeSelling #LuxuryMarket " + TAGS.market
}, {
  n: 21,
  date: "Wed · Jun 18",
  week: 4,
  pillar: "The New Standard",
  type: "Insight",
  dir: "B · Data Block",
  mode: "Teach",
  template: "data",
  eyebrow: "The Last Four Years",
  secnum: "\u2014",
  head: "Shocking? Yes.\nOver? No.",
  headSm: true,
  body: "Price increases over the last three to four years surprised even seasoned buyers. For ultra-luxury quality, the trend is expected to continue. The bar keeps moving up.",
  footR: "2026 outlook",
  caption: "Yes, the price growth of the last 3\u20134 years has been genuinely surprising — even to people who watch this market closely.\n\nBut \u201cshocking\u201d isn't the same as \u201cover.\u201d For true ultra-luxury quality, the expectation is that the trend continues. The standard rises, and the homes that meet it keep their footing. " + CTA.picture,
  tags: TAGS.base + " #MarketOutlook " + TAGS.market
}, {
  n: 22,
  date: "Thu · Jun 19",
  week: 4,
  pillar: "The New Standard",
  type: "Spotlight",
  dir: "A · Cinematic",
  mode: "Teach",
  template: "cinematic",
  image: IMG.waterfront,
  eyebrow: "What Sets the Price",
  dateTag: "Jun 19",
  headline: "Waterfront,\nDone Right",
  small: true,
  sub: "Protected dockage, real frontage, the light at dusk. The details quality buyers won't compromise.",
  footR: "Genuine value",
  caption: "Not all \u201cwaterfront\u201d is created equal. Protected dockage, true frontage, the right orientation, the light at the end of the day — these are the details that separate a premium from a markup.\n\nQuality buyers know the difference. So should your pricing. " + CTA.quiet,
  tags: TAGS.base + " #WaterfrontHomes #LuxuryLiving " + TAGS.market
}, {
  n: 23,
  date: "Fri · Jun 20",
  week: 4,
  pillar: "Positioning",
  type: "Quote",
  dir: "C · Editorial",
  mode: "Promote",
  template: "quote",
  eyebrow: "Advisor's Note",
  quote: "The price of quality went up. The cost of ignoring it went up more.",
  tagRight: "The New Standard",
  caption: "A line for both sides of the deal.\n\nBuyers: paying for quality is rarely the mistake. Sellers: pretending the standard hasn't moved is. " + CTA.intro,
  tags: TAGS.base + " " + TAGS.market
}, {
  n: 24,
  date: "Sat · Jun 21",
  week: 4,
  pillar: "Positioning",
  type: "Promo",
  dir: "C · Editorial",
  mode: "Promote",
  template: "spotlight",
  image: IMG.portrait,
  eyebrow: "The Advisor",
  title: "Miguel Perez",
  body: "Boutique representation across Miami and the Gold Coast.",
  footR: "@miguelperezrealtor",
  caption: "A quick hello for the new faces here this month \u2014 I'm Miguel.\n\nI advise a focused group of buyers and sellers on South Florida's most considered homes, from Brickell to the Gold Coast. No volume game, no hype — just granular work and discretion.\n\nIf the way I read this market resonates, let's start a conversation. " + CTA.quiet,
  tags: TAGS.base + " #MiamiRealtor #RealEstateAdvisor #PrivateRepresentation"
}, /* ===================== WEEK 5 — THE ADVISORY EDGE / CTA ===================== */
{
  n: 25,
  date: "Sun · Jun 22",
  week: 5,
  pillar: "The Advisory Edge",
  type: "Insight",
  dir: "B · Data Block",
  mode: "Promote",
  template: "data",
  eyebrow: "Why an Advisor",
  secnum: "\u2014",
  head: "A report can't\nrepresent you.",
  headSm: true,
  body: "Generalized market reports inform. They don't negotiate, vet a building, read an off-market signal, or tell you when to walk. That gap is the entire job.",
  footR: "The advisory edge",
  caption: "Every insight I've shared this month points to the same conclusion: generalized reports aren't enough for a high-level decision.\n\nA report won't negotiate for you, vet the building, surface an off-market option, or tell you when the right move is to walk away. That's not data \u2014 that's representation. " + CTA.briefing,
  tags: TAGS.base + " #RealEstateAdvisor " + TAGS.market
}, {
  n: 26,
  date: "Mon · Jun 23",
  week: 5,
  pillar: "The Neighborhood Map",
  type: "Spotlight",
  dir: "A · Cinematic",
  mode: "Promote",
  template: "cinematic",
  image: IMG.skyline,
  eyebrow: "Neighborhoods",
  dateTag: "Jun 23",
  headline: "South of\nFifth &\nKendall",
  small: true,
  sub: "Two ends of the spectrum — scarcity at the tip of the Beach, space and value inland.",
  footR: "SoFi · Kendall",
  caption: "Two neighborhoods, two completely different value stories.\n\nSouth of Fifth: scarcity, walkability, and some of the most resilient pricing on the Beach. Kendall: space, value, and a rising profile for buyers who want more home per dollar.\n\nDifferent goals, different maps. Both worth knowing. " + CTA.picture,
  tags: TAGS.base + " #SouthOfFifth #Kendall " + TAGS.hood
}, {
  n: 27,
  date: "Tue · Jun 24",
  week: 5,
  pillar: "The Advisory Edge",
  type: "Carousel",
  dir: "Mixed",
  mode: "Teach",
  slides: [{
    template: "hook",
    eyebrow: "The Recap · 01",
    display: "How to\nRead a\nMarket Like\nan Advisor",
    small: true,
    body: "Everything from this month, in four moves."
  }, {
    template: "data",
    eyebrow: "Move 01",
    secnum: "02",
    head: "It's not one\nmarket.",
    headSm: true,
    body: "Traditional buyers ride the cycle; luxury relocation is insulated. Know which economy you're in."
  }, {
    template: "data",
    eyebrow: "Move 02",
    secnum: "03",
    head: "Know the\nneighborhood's\nphase.",
    headSm: true,
    body: "Softening, stable, or rising. Three different rooms, minutes apart.",
    tealChip: true
  }, {
    template: "data",
    eyebrow: "Move 03",
    secnum: "04",
    head: "Go granular.",
    headSm: true,
    body: "$/SF, the specific building, real comps. Averages won't price your home."
  }, {
    template: "hook",
    eyebrow: "Move 04 · 05",
    display: "Respect\nthe raised\nbar.",
    small: true,
    body: "Quality is the currency now. Meet the standard or price to reality. " + CTA.briefing,
    footR: "By request"
  }],
  caption: "The whole month in one post: how to read this market like an advisor. \u2192\n\n1\ufe0f It's two markets, not one\n2\ufe0f Know your neighborhood's phase\n3\ufe0f Go granular ($/SF + the building)\n4\ufe0f Respect the raised bar\n\nSave this one. It's the playbook. " + CTA.picture,
  tags: TAGS.base + " " + TAGS.market + " #RealEstateTips"
}, {
  n: 28,
  date: "Wed · Jun 25",
  week: 5,
  pillar: "Positioning",
  type: "Quote",
  dir: "C · Editorial",
  mode: "Promote",
  template: "quote",
  eyebrow: "Advisor's Note",
  small: true,
  quote: "Good advice isn't a forecast. It's knowing which door to open, and exactly when.",
  tagRight: "Representation",
  caption: "I won't pretend to predict the market to the decimal. What I will do is tell you which opportunity is real, which building holds, and when to move.\n\nThat's the job. " + CTA.quiet,
  tags: TAGS.base + " " + TAGS.market
}, {
  n: 29,
  date: "Thu · Jun 26",
  week: 5,
  pillar: "The Advisory Edge",
  type: "Promo",
  dir: "A · Cinematic",
  mode: "Promote",
  template: "cinematic",
  image: IMG.waterfront,
  eyebrow: "By Request",
  dateTag: "Jun 26",
  headline: "A Private\nMarket\nBriefing",
  small: true,
  sub: "Thinking about a move on the coast? Let's start with the building, not the headline.",
  footR: "DM \u201cBRIEFING\u201d",
  caption: "If this month has you thinking about buying or selling on the coast, here's a quiet next step: a private market briefing.\n\nNo pressure, no pitch \u2014 just a granular look at your specific situation, building, or target. " + CTA.briefing,
  tags: TAGS.base + " #MiamiRealEstate #PrivateRepresentation " + TAGS.market
}, {
  n: 30,
  date: "Fri · Jun 27",
  week: 5,
  pillar: "The Granular View",
  type: "Insight",
  dir: "B · Data Block",
  mode: "Teach",
  template: "data",
  eyebrow: "Building Performance",
  secnum: "\u2014",
  head: "One building can\nbeat its whole\nneighborhood.",
  headSm: true,
  body: "In Bal Harbour and Surfside, specific towers consistently outperform the broader area. The address is only the beginning of the story.",
  footR: "Bal Harbour · Surfside",
  caption: "Proof that the building matters more than the map: in Bal Harbour and Surfside, individual towers routinely outperform the neighborhood average.\n\nSame ZIP, very different outcomes. This is why I track buildings, not just areas \u2014 and why a broad report would steer you wrong. " + CTA.intro,
  tags: TAGS.base + " #BalHarbour #Surfside " + TAGS.market
}, {
  n: 31,
  date: "Sat · Jun 28",
  week: 5,
  pillar: "Positioning",
  type: "Quote",
  dir: "C · Editorial",
  mode: "Promote",
  template: "quote",
  eyebrow: "Advisor's Note",
  small: true,
  quote: "You're not buying a market. You're buying one home, in one building, on one street.",
  tagRight: "The Granular View",
  caption: "The most important reframe I can offer: forget \u201cthe market.\u201d You will own one specific home.\n\nGet that one right, and the headlines stop mattering. " + CTA.quiet,
  tags: TAGS.base + " " + TAGS.market
}, {
  n: 32,
  date: "Sun · Jun 29",
  week: 5,
  pillar: "The Advisory Edge",
  type: "Insight",
  dir: "B · Data Block",
  mode: "Teach",
  template: "data",
  eyebrow: "For Buyers & Sellers",
  secnum: "\u2014",
  head: "The takeaway\nfor mid-year.",
  headSm: true,
  body: "Buyers: softening means leverage \u2014 if you know exactly where. Sellers: meet the new standard, or meet the new reality. Both come down to granular truth.",
  footR: "Mid-year · 2026",
  caption: "Where we stand at mid-year, in two sentences:\n\nBuyers \u2014 the softening pockets are real leverage, but only if you know which building and which price. Sellers \u2014 the bar has moved; meet it with quality or meet it with price.\n\nEither way, the decision is granular. " + CTA.picture,
  tags: TAGS.base + " #MarketUpdate " + TAGS.market
}, {
  n: 33,
  date: "Mon · Jun 30",
  week: 5,
  pillar: "Positioning",
  type: "Promo",
  dir: "A · Cinematic",
  mode: "Promote",
  template: "cinematic",
  image: IMG.estate,
  eyebrow: "Let's Talk",
  dateTag: "Jun 30",
  headline: "Know the\nCoast,\nIntimately",
  sub: "A month of the market in one idea: the details decide everything. When you're ready, so am I.",
  footR: "@miguelperezrealtor",
  caption: "That's a month. If there's one thing to take from it: on this coast, the details decide everything \u2014 the economy you're in, the neighborhood's phase, the specific building, the standard it meets.\n\nThat's the work I do for a small number of clients. When you're ready for that level of attention, reach out. " + CTA.quiet,
  tags: TAGS.base + " #MiamiRealEstate #LuxuryRealEstate #PrivateRepresentation"
}];
window.SFA_CONTENT = C;
})(); } catch (e) { __ds_ns.__errors.push({ path: "export/src/content.jsx", error: String((e && e.message) || e) }); }

// export/src/templates.jsx
try { (() => {
/* ============================================================================
   templates.jsx — South Florida Advisor social post templates
   Exposes window.SFA = { HANDLE, Frame, framesOf } for the gallery + calendar.
   Each "frame" is one 1080×1350 graphic. Carousels expand to multiple frames.
   ============================================================================ */

const HANDLE = "@miguelperezrealtor";

/* multi-line text: split on "\n" → <br/> */
function ML({
  text
}) {
  const parts = String(text || "").split("\n");
  return parts.map((p, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, p, i < parts.length - 1 ? /*#__PURE__*/React.createElement("br", null) : null));
}
function Pager({
  p
}) {
  if (!p) return null;
  const theme = p.theme || "dark";
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "pager " + theme
  }, String(p.i).padStart(2, "0"), " / ", String(p.total).padStart(2, "0")), p.swipe && /*#__PURE__*/React.createElement("div", {
    className: "swipe " + theme
  }, /*#__PURE__*/React.createElement("span", null, "Swipe"), /*#__PURE__*/React.createElement("span", {
    className: "arr"
  }, "\u2192")));
}

/* ---------- A · CINEMATIC ---------- */
function Cinematic(s) {
  return /*#__PURE__*/React.createElement("div", {
    className: "post"
  }, /*#__PURE__*/React.createElement("div", {
    className: "a-photo",
    style: {
      backgroundImage: `url(${s.image})`
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "a-tint"
  }), /*#__PURE__*/React.createElement("div", {
    className: "a-grade"
  }), /*#__PURE__*/React.createElement("div", {
    className: "a-top"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow-lg"
  }, s.eyebrow), s.dateTag && /*#__PURE__*/React.createElement("span", {
    className: "eyebrow-lg",
    style: {
      letterSpacing: ".18em"
    }
  }, s.dateTag)), /*#__PURE__*/React.createElement("div", {
    className: "a-bottom"
  }, /*#__PURE__*/React.createElement("hr", {
    className: "rule-gold"
  }), s.big ? /*#__PURE__*/React.createElement("div", {
    className: "a-stat-num" + (s.bigNum ? " num" : "")
  }, s.big) : /*#__PURE__*/React.createElement("h1", {
    className: "a-headline" + (s.small ? " sm" : "")
  }, /*#__PURE__*/React.createElement(ML, {
    text: s.headline
  })), s.sub && /*#__PURE__*/React.createElement("p", {
    className: "a-sub"
  }, /*#__PURE__*/React.createElement(ML, {
    text: s.sub
  }))), /*#__PURE__*/React.createElement("div", {
    className: "a-foot"
  }, /*#__PURE__*/React.createElement("span", {
    className: "handle"
  }, s.footL || HANDLE), /*#__PURE__*/React.createElement("span", {
    className: "handle",
    style: {
      opacity: .72
    }
  }, s.footR)), /*#__PURE__*/React.createElement(Pager, {
    p: s.pager
  }));
}

/* ---------- B · DATA BLOCK ---------- */
function DataBlock(s) {
  return /*#__PURE__*/React.createElement("div", {
    className: "post b-post" + (s.tealChip ? " b-teal" : "")
  }, s.photostrip && /*#__PURE__*/React.createElement("div", {
    className: "b-photostrip",
    style: {
      backgroundImage: `url(${s.photostrip})`
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "b-pad",
    style: s.photostrip ? {
      paddingTop: 320
    } : null
  }, /*#__PURE__*/React.createElement("div", {
    className: "b-top"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow-lg"
  }, s.eyebrow), s.secnum && !s.pager && /*#__PURE__*/React.createElement("span", {
    className: "secnum"
  }, s.secnum)), /*#__PURE__*/React.createElement("div", {
    className: "b-mid"
  }, s.bignum && /*#__PURE__*/React.createElement("div", {
    className: "b-bignum" + (s.bignumMed ? " med" : "")
  }, s.bignum), s.head && /*#__PURE__*/React.createElement("h2", {
    className: "b-head" + (s.headSm ? " sm" : ""),
    style: {
      marginBottom: s.body || s.rows ? 40 : 0
    }
  }, /*#__PURE__*/React.createElement(ML, {
    text: s.head
  })), !s.bignum && !s.head && /*#__PURE__*/React.createElement("hr", {
    className: "rule-gold",
    style: {
      marginBottom: 40
    }
  }), s.rows && /*#__PURE__*/React.createElement("div", {
    className: "b-rows"
  }, s.rows.map((r, i) => /*#__PURE__*/React.createElement("div", {
    className: "b-row",
    key: i
  }, /*#__PURE__*/React.createElement("span", {
    className: "tag " + r.cls
  }, r.tag), /*#__PURE__*/React.createElement("span", {
    className: "place"
  }, r.place)))), s.body && /*#__PURE__*/React.createElement("p", {
    className: "b-body",
    style: {
      marginTop: s.bignum ? 48 : 0,
      maxWidth: 760
    }
  }, /*#__PURE__*/React.createElement(ML, {
    text: s.body
  }))), /*#__PURE__*/React.createElement("div", {
    className: "b-foot"
  }, /*#__PURE__*/React.createElement("span", {
    className: "handle",
    style: {
      color: "var(--gold)"
    }
  }, s.footL || HANDLE), /*#__PURE__*/React.createElement("span", {
    className: "handle",
    style: {
      opacity: .6
    }
  }, s.footR))), /*#__PURE__*/React.createElement(Pager, {
    p: s.pager
  }));
}

/* ---------- C · EDITORIAL — hook ---------- */
function EditorialHook(s) {
  return /*#__PURE__*/React.createElement("div", {
    className: "post c-post"
  }, /*#__PURE__*/React.createElement("div", {
    className: "c-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "c-top"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow-lg c-eyebrow"
  }, s.eyebrow), s.secnum && /*#__PURE__*/React.createElement("span", {
    className: "secnum"
  }, s.secnum)), /*#__PURE__*/React.createElement("div", {
    className: "c-mid"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "c-display" + (s.small ? " sm" : "")
  }, /*#__PURE__*/React.createElement(ML, {
    text: s.display
  })), s.body && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("hr", {
    className: "rule-gold",
    style: {
      margin: "48px 0"
    }
  }), /*#__PURE__*/React.createElement("p", {
    className: "c-body"
  }, /*#__PURE__*/React.createElement(ML, {
    text: s.body
  })))), /*#__PURE__*/React.createElement("div", {
    className: "c-foot"
  }, /*#__PURE__*/React.createElement("span", {
    className: "handle c-handle"
  }, s.footL || HANDLE), /*#__PURE__*/React.createElement("span", {
    className: "handle c-handle",
    style: {
      opacity: .7
    }
  }, s.footR))), /*#__PURE__*/React.createElement(Pager, {
    p: s.pager
  }));
}

/* ---------- C · EDITORIAL — spotlight (framed photo) ---------- */
function SpotlightFrame(s) {
  return /*#__PURE__*/React.createElement("div", {
    className: "post c-post"
  }, /*#__PURE__*/React.createElement("div", {
    className: "c-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "c-top",
    style: {
      marginBottom: 40
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow-lg c-eyebrow"
  }, s.eyebrow), s.secnum && /*#__PURE__*/React.createElement("span", {
    className: "secnum"
  }, s.secnum)), /*#__PURE__*/React.createElement("div", {
    className: "c-frame",
    style: {
      backgroundImage: `url(${s.image})`
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-end",
      marginTop: 40
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "c-serif"
  }, s.title), s.body && /*#__PURE__*/React.createElement("p", {
    className: "c-body",
    style: {
      marginTop: 12,
      fontSize: 26
    }
  }, /*#__PURE__*/React.createElement(ML, {
    text: s.body
  }))), /*#__PURE__*/React.createElement("span", {
    className: "handle c-handle"
  }, s.footL || HANDLE))), /*#__PURE__*/React.createElement(Pager, {
    p: s.pager
  }));
}

/* ---------- C · EDITORIAL — quote ---------- */
function Quote(s) {
  return /*#__PURE__*/React.createElement("div", {
    className: "post c-post c-light"
  }, /*#__PURE__*/React.createElement("div", {
    className: "c-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "c-top"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow-lg c-eyebrow"
  }, s.eyebrow), s.secnum && /*#__PURE__*/React.createElement("span", {
    className: "secnum"
  }, s.secnum)), /*#__PURE__*/React.createElement("div", {
    className: "c-mid"
  }, /*#__PURE__*/React.createElement("p", {
    className: "c-quote" + (s.small ? " sm" : "")
  }, /*#__PURE__*/React.createElement("span", {
    className: "mk"
  }, "\u201C"), s.quote, /*#__PURE__*/React.createElement("span", {
    className: "mk"
  }, "\u201D"))), /*#__PURE__*/React.createElement("hr", {
    className: "c-divider",
    style: {
      marginBottom: 36
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "c-foot"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "handle q-author",
    style: {
      fontWeight: 600
    }
  }, s.author || "Miguel Perez"), /*#__PURE__*/React.createElement("div", {
    className: "handle c-handle",
    style: {
      fontSize: 20,
      opacity: .8
    }
  }, HANDLE)), /*#__PURE__*/React.createElement("span", {
    className: "eyebrow-lg c-eyebrow",
    style: {
      fontSize: 20
    }
  }, s.tagRight || "Private Representation"))), /*#__PURE__*/React.createElement(Pager, {
    p: s.pager
  }));
}

/* ---------- dispatcher ---------- */
function Frame({
  spec
}) {
  switch (spec.template) {
    case "cinematic":
      return /*#__PURE__*/React.createElement(Cinematic, spec);
    case "data":
      return /*#__PURE__*/React.createElement(DataBlock, spec);
    case "hook":
      return /*#__PURE__*/React.createElement(EditorialHook, spec);
    case "spotlight":
      return /*#__PURE__*/React.createElement(SpotlightFrame, spec);
    case "quote":
      return /*#__PURE__*/React.createElement(Quote, spec);
    default:
      return /*#__PURE__*/React.createElement("div", {
        className: "post"
      });
  }
}

/* a post (day) → array of frame specs. Carousels carry a `slides` array. */
function framesOf(post) {
  if (post.slides && post.slides.length) {
    const total = post.slides.length;
    return post.slides.map((sl, i) => {
      const theme = sl.pagerTheme || (sl.template === "quote" ? "light" : "dark");
      return {
        ...sl,
        pager: {
          i: i + 1,
          total,
          theme,
          swipe: i === 0
        }
      };
    });
  }
  return [post];
}
window.SFA = {
  HANDLE,
  Frame,
  framesOf,
  Cinematic,
  DataBlock,
  EditorialHook,
  SpotlightFrame,
  Quote
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "export/src/templates.jsx", error: String((e && e.message) || e) }); }

// preview/tweaks-panel.jsx
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)

/* BEGIN USAGE */
// tweaks-panel.jsx
// Reusable Tweaks shell + form-control helpers.
// Exports (to window): useTweaks, TweaksPanel, TweakSection, TweakRow, TweakSlider,
//   TweakToggle, TweakRadio, TweakSelect, TweakText, TweakNumber, TweakColor, TweakButton.
//
// Owns the host protocol (listens for __activate_edit_mode / __deactivate_edit_mode,
// posts __edit_mode_available / __edit_mode_set_keys / __edit_mode_dismissed) so
// individual prototypes don't re-roll it. Ships a consistent set of controls so you
// don't hand-draw <input type="range">, segmented radios, steppers, etc.
//
// Usage (in an HTML file that loads React + Babel):
//
//   const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
//     "primaryColor": "#D97757",
//     "palette": ["#D97757", "#29261b", "#f6f4ef"],
//     "fontSize": 16,
//     "density": "regular",
//     "dark": false
//   }/*EDITMODE-END*/;
//
//   function App() {
//     const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
//     return (
//       <div style={{ fontSize: t.fontSize, color: t.primaryColor }}>
//         Hello
//         <TweaksPanel>
//           <TweakSection label="Typography" />
//           <TweakSlider label="Font size" value={t.fontSize} min={10} max={32} unit="px"
//                        onChange={(v) => setTweak('fontSize', v)} />
//           <TweakRadio  label="Density" value={t.density}
//                        options={['compact', 'regular', 'comfy']}
//                        onChange={(v) => setTweak('density', v)} />
//           <TweakSection label="Theme" />
//           <TweakColor  label="Primary" value={t.primaryColor}
//                        options={['#D97757', '#2A6FDB', '#1F8A5B', '#7A5AE0']}
//                        onChange={(v) => setTweak('primaryColor', v)} />
//           <TweakColor  label="Palette" value={t.palette}
//                        options={[['#D97757', '#29261b', '#f6f4ef'],
//                                  ['#475569', '#0f172a', '#f1f5f9']]}
//                        onChange={(v) => setTweak('palette', v)} />
//           <TweakToggle label="Dark mode" value={t.dark}
//                        onChange={(v) => setTweak('dark', v)} />
//         </TweaksPanel>
//       </div>
//     );
//   }
//
// TweakRadio is the segmented control for 2–3 short options (auto-falls-back to
// TweakSelect past ~16/~10 chars per label); reach for TweakSelect directly when
// options are many or long. For color tweaks always curate 3-4 options rather than
// a free picker; an option can also be a whole 2–5 color palette (the stored value
// is the array). The Tweak* controls are a floor, not a ceiling — build custom
// controls inside the panel if a tweak calls for UI they don't cover.
/* END USAGE */
// ─────────────────────────────────────────────────────────────────────────────

const __TWEAKS_STYLE = `
  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:280px;
    max-height:calc(100vh - 32px);display:flex;flex-direction:column;
    transform:scale(var(--dc-inv-zoom,1));transform-origin:bottom right;
    background:rgba(250,249,247,.78);color:#29261b;
    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);
    border:.5px solid rgba(255,255,255,.6);border-radius:14px;
    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);
    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}
  .twk-hd{display:flex;align-items:center;justify-content:space-between;
    padding:10px 8px 10px 14px;cursor:move;user-select:none}
  .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}
  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);
    width:22px;height:22px;border-radius:6px;cursor:default;font-size:13px;line-height:1}
  .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}
  .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;
    overflow-y:auto;overflow-x:hidden;min-height:0;
    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}
  .twk-body::-webkit-scrollbar{width:8px}
  .twk-body::-webkit-scrollbar-track{background:transparent;margin:2px}
  .twk-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:4px;
    border:2px solid transparent;background-clip:content-box}
  .twk-body::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.25);
    border:2px solid transparent;background-clip:content-box}
  .twk-row{display:flex;flex-direction:column;gap:5px}
  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;
    color:rgba(41,38,27,.72)}
  .twk-lbl>span:first-child{font-weight:500}
  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}

  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
    color:rgba(41,38,27,.45);padding:10px 0 0}
  .twk-sect:first-child{padding-top:0}

  .twk-field{appearance:none;box-sizing:border-box;width:100%;min-width:0;height:26px;padding:0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;
    background:rgba(255,255,255,.6);color:inherit;font:inherit;outline:none}
  .twk-field:focus{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.85)}
  select.twk-field{padding-right:22px;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='rgba(0,0,0,.5)' d='M0 0h10L5 6z'/></svg>");
    background-repeat:no-repeat;background-position:right 8px center}

  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;margin:6px 0;
    border-radius:999px;background:rgba(0,0,0,.12);outline:none}
  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;
    width:14px;height:14px;border-radius:50%;background:#fff;
    border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}
  .twk-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;
    background:#fff;border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}

  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;
    background:rgba(0,0,0,.06);user-select:none}
  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;
    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);
    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}
  .twk-seg.dragging .twk-seg-thumb{transition:none}
  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;
    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;
    border-radius:6px;cursor:default;padding:4px 6px;line-height:1.2;
    overflow-wrap:anywhere}

  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;
    background:rgba(0,0,0,.15);transition:background .15s;cursor:default;padding:0}
  .twk-toggle[data-on="1"]{background:#34c759}
  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .twk-toggle[data-on="1"] i{transform:translateX(14px)}

  .twk-num{display:flex;align-items:center;box-sizing:border-box;min-width:0;height:26px;padding:0 0 0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;background:rgba(255,255,255,.6)}
  .twk-num-lbl{font-weight:500;color:rgba(41,38,27,.6);cursor:ew-resize;
    user-select:none;padding-right:8px}
  .twk-num input{flex:1;min-width:0;height:100%;border:0;background:transparent;
    font:inherit;font-variant-numeric:tabular-nums;text-align:right;padding:0 8px 0 0;
    outline:none;color:inherit;-moz-appearance:textfield}
  .twk-num input::-webkit-inner-spin-button,.twk-num input::-webkit-outer-spin-button{
    -webkit-appearance:none;margin:0}
  .twk-num-unit{padding-right:8px;color:rgba(41,38,27,.45)}

  .twk-btn{appearance:none;height:26px;padding:0 12px;border:0;border-radius:7px;
    background:rgba(0,0,0,.78);color:#fff;font:inherit;font-weight:500;cursor:default}
  .twk-btn:hover{background:rgba(0,0,0,.88)}
  .twk-btn.secondary{background:rgba(0,0,0,.06);color:inherit}
  .twk-btn.secondary:hover{background:rgba(0,0,0,.1)}

  .twk-swatch{appearance:none;-webkit-appearance:none;width:56px;height:22px;
    border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:0;cursor:default;
    background:transparent;flex-shrink:0}
  .twk-swatch::-webkit-color-swatch-wrapper{padding:0}
  .twk-swatch::-webkit-color-swatch{border:0;border-radius:5.5px}
  .twk-swatch::-moz-color-swatch{border:0;border-radius:5.5px}

  .twk-chips{display:flex;gap:6px}
  .twk-chip{position:relative;appearance:none;flex:1;min-width:0;height:46px;
    padding:0;border:0;border-radius:6px;overflow:hidden;cursor:default;
    box-shadow:0 0 0 .5px rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.06);
    transition:transform .12s cubic-bezier(.3,.7,.4,1),box-shadow .12s}
  .twk-chip:hover{transform:translateY(-1px);
    box-shadow:0 0 0 .5px rgba(0,0,0,.18),0 4px 10px rgba(0,0,0,.12)}
  .twk-chip[data-on="1"]{box-shadow:0 0 0 1.5px rgba(0,0,0,.85),
    0 2px 6px rgba(0,0,0,.15)}
  .twk-chip>span{position:absolute;top:0;bottom:0;right:0;width:34%;
    display:flex;flex-direction:column;box-shadow:-1px 0 0 rgba(0,0,0,.1)}
  .twk-chip>span>i{flex:1;box-shadow:0 -1px 0 rgba(0,0,0,.1)}
  .twk-chip>span>i:first-child{box-shadow:none}
  .twk-chip svg{position:absolute;top:6px;left:6px;width:13px;height:13px;
    filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
`;

// ── useTweaks ───────────────────────────────────────────────────────────────
// Single source of truth for tweak values. setTweak persists via the host
// (__edit_mode_set_keys → host rewrites the EDITMODE block on disk).
function useTweaks(defaults) {
  const [values, setValues] = React.useState(defaults);
  // Accepts either setTweak('key', value) or setTweak({ key: value, ... }) so a
  // useState-style call doesn't write a "[object Object]" key into the persisted
  // JSON block.
  const setTweak = React.useCallback((keyOrEdits, val) => {
    const edits = typeof keyOrEdits === 'object' && keyOrEdits !== null ? keyOrEdits : {
      [keyOrEdits]: val
    };
    setValues(prev => ({
      ...prev,
      ...edits
    }));
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits
    }, '*');
    // Same-window signal so in-page listeners (deck-stage rail thumbnails)
    // can react — the parent message only reaches the host, not peers.
    window.dispatchEvent(new CustomEvent('tweakchange', {
      detail: edits
    }));
  }, []);
  return [values, setTweak];
}

// ── TweaksPanel ─────────────────────────────────────────────────────────────
// Floating shell. Registers the protocol listener BEFORE announcing
// availability — if the announce ran first, the host's activate could land
// before our handler exists and the toolbar toggle would silently no-op.
// The close button posts __edit_mode_dismissed so the host's toolbar toggle
// flips off in lockstep; the host echoes __deactivate_edit_mode back which
// is what actually hides the panel.
function TweaksPanel({
  title = 'Tweaks',
  children
}) {
  const [open, setOpen] = React.useState(false);
  const dragRef = React.useRef(null);
  const offsetRef = React.useRef({
    x: 16,
    y: 16
  });
  const PAD = 16;
  const clampToViewport = React.useCallback(() => {
    const panel = dragRef.current;
    if (!panel) return;
    const w = panel.offsetWidth,
      h = panel.offsetHeight;
    const maxRight = Math.max(PAD, window.innerWidth - w - PAD);
    const maxBottom = Math.max(PAD, window.innerHeight - h - PAD);
    offsetRef.current = {
      x: Math.min(maxRight, Math.max(PAD, offsetRef.current.x)),
      y: Math.min(maxBottom, Math.max(PAD, offsetRef.current.y))
    };
    panel.style.right = offsetRef.current.x + 'px';
    panel.style.bottom = offsetRef.current.y + 'px';
  }, []);
  React.useEffect(() => {
    if (!open) return;
    clampToViewport();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', clampToViewport);
      return () => window.removeEventListener('resize', clampToViewport);
    }
    const ro = new ResizeObserver(clampToViewport);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, [open, clampToViewport]);
  React.useEffect(() => {
    const onMsg = e => {
      const t = e?.data?.type;
      if (t === '__activate_edit_mode') setOpen(true);else if (t === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({
      type: '__edit_mode_available'
    }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);
  const dismiss = () => {
    setOpen(false);
    window.parent.postMessage({
      type: '__edit_mode_dismissed'
    }, '*');
  };
  const onDragStart = e => {
    const panel = dragRef.current;
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    const sx = e.clientX,
      sy = e.clientY;
    const startRight = window.innerWidth - r.right;
    const startBottom = window.innerHeight - r.bottom;
    const move = ev => {
      offsetRef.current = {
        x: startRight - (ev.clientX - sx),
        y: startBottom - (ev.clientY - sy)
      };
      clampToViewport();
    };
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };
  if (!open) return null;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("style", null, __TWEAKS_STYLE), /*#__PURE__*/React.createElement("div", {
    ref: dragRef,
    className: "twk-panel",
    "data-omelette-chrome": "",
    style: {
      right: offsetRef.current.x,
      bottom: offsetRef.current.y
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-hd",
    onMouseDown: onDragStart
  }, /*#__PURE__*/React.createElement("b", null, title), /*#__PURE__*/React.createElement("button", {
    className: "twk-x",
    "aria-label": "Close tweaks",
    onMouseDown: e => e.stopPropagation(),
    onClick: dismiss
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "twk-body"
  }, children)));
}

// ── Layout helpers ──────────────────────────────────────────────────────────

function TweakSection({
  label,
  children
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "twk-sect"
  }, label), children);
}
function TweakRow({
  label,
  value,
  children,
  inline = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: inline ? 'twk-row twk-row-h' : 'twk-row'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label), value != null && /*#__PURE__*/React.createElement("span", {
    className: "twk-val"
  }, value)), children);
}

// ── Controls ────────────────────────────────────────────────────────────────

function TweakSlider({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label,
    value: `${value}${unit}`
  }, /*#__PURE__*/React.createElement("input", {
    type: "range",
    className: "twk-slider",
    min: min,
    max: max,
    step: step,
    value: value,
    onChange: e => onChange(Number(e.target.value))
  }));
}
function TweakToggle({
  label,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-row twk-row-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "twk-toggle",
    "data-on": value ? '1' : '0',
    role: "switch",
    "aria-checked": !!value,
    onClick: () => onChange(!value)
  }, /*#__PURE__*/React.createElement("i", null)));
}
function TweakRadio({
  label,
  value,
  options,
  onChange
}) {
  const trackRef = React.useRef(null);
  const [dragging, setDragging] = React.useState(false);
  // The active value is read by pointer-move handlers attached for the lifetime
  // of a drag — ref it so a stale closure doesn't fire onChange for every move.
  const valueRef = React.useRef(value);
  valueRef.current = value;

  // Segments wrap mid-word once per-segment width runs out. The track is
  // ~248px (280 panel − 28 body pad − 4 seg pad), each button loses 12px
  // to its own padding, and 11.5px system-ui averages ~6.3px/char — so 2
  // options fit ~16 chars each, 3 fit ~10. Past that (or >3 options), fall
  // back to a dropdown rather than wrap.
  const labelLen = o => String(typeof o === 'object' ? o.label : o).length;
  const maxLen = options.reduce((m, o) => Math.max(m, labelLen(o)), 0);
  const fitsAsSegments = maxLen <= ({
    2: 16,
    3: 10
  }[options.length] ?? 0);
  if (!fitsAsSegments) {
    // <select> emits strings — map back to the original option value so the
    // fallback stays type-preserving (numbers, booleans) like the segment path.
    const resolve = s => {
      const m = options.find(o => String(typeof o === 'object' ? o.value : o) === s);
      return m === undefined ? s : typeof m === 'object' ? m.value : m;
    };
    return /*#__PURE__*/React.createElement(TweakSelect, {
      label: label,
      value: value,
      options: options,
      onChange: s => onChange(resolve(s))
    });
  }
  const opts = options.map(o => typeof o === 'object' ? o : {
    value: o,
    label: o
  });
  const idx = Math.max(0, opts.findIndex(o => o.value === value));
  const n = opts.length;
  const segAt = clientX => {
    const r = trackRef.current.getBoundingClientRect();
    const inner = r.width - 4;
    const i = Math.floor((clientX - r.left - 2) / inner * n);
    return opts[Math.max(0, Math.min(n - 1, i))].value;
  };
  const onPointerDown = e => {
    setDragging(true);
    const v0 = segAt(e.clientX);
    if (v0 !== valueRef.current) onChange(v0);
    const move = ev => {
      if (!trackRef.current) return;
      const v = segAt(ev.clientX);
      if (v !== valueRef.current) onChange(v);
    };
    const up = () => {
      setDragging(false);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    ref: trackRef,
    role: "radiogroup",
    onPointerDown: onPointerDown,
    className: dragging ? 'twk-seg dragging' : 'twk-seg'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-seg-thumb",
    style: {
      left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
      width: `calc((100% - 4px) / ${n})`
    }
  }), opts.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.value,
    type: "button",
    role: "radio",
    "aria-checked": o.value === value
  }, o.label))));
}
function TweakSelect({
  label,
  value,
  options,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("select", {
    className: "twk-field",
    value: value,
    onChange: e => onChange(e.target.value)
  }, options.map(o => {
    const v = typeof o === 'object' ? o.value : o;
    const l = typeof o === 'object' ? o.label : o;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })));
}
function TweakText({
  label,
  value,
  placeholder,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("input", {
    className: "twk-field",
    type: "text",
    value: value,
    placeholder: placeholder,
    onChange: e => onChange(e.target.value)
  }));
}
function TweakNumber({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange
}) {
  const clamp = n => {
    if (min != null && n < min) return min;
    if (max != null && n > max) return max;
    return n;
  };
  const startRef = React.useRef({
    x: 0,
    val: 0
  });
  const onScrubStart = e => {
    e.preventDefault();
    startRef.current = {
      x: e.clientX,
      val: value
    };
    const decimals = (String(step).split('.')[1] || '').length;
    const move = ev => {
      const dx = ev.clientX - startRef.current.x;
      const raw = startRef.current.val + dx * step;
      const snapped = Math.round(raw / step) * step;
      onChange(clamp(Number(snapped.toFixed(decimals))));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-num"
  }, /*#__PURE__*/React.createElement("span", {
    className: "twk-num-lbl",
    onPointerDown: onScrubStart
  }, label), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: value,
    min: min,
    max: max,
    step: step,
    onChange: e => onChange(clamp(Number(e.target.value)))
  }), unit && /*#__PURE__*/React.createElement("span", {
    className: "twk-num-unit"
  }, unit));
}

// Relative-luminance contrast pick — checkmarks drawn over a swatch need to
// read on both #111 and #fafafa without per-option configuration. Hex input
// only (#rgb / #rrggbb); named or rgb()/hsl() colors fall through to "light".
function __twkIsLight(hex) {
  const h = String(hex).replace('#', '');
  const x = h.length === 3 ? h.replace(/./g, c => c + c) : h.padEnd(6, '0');
  const n = parseInt(x.slice(0, 6), 16);
  if (Number.isNaN(n)) return true;
  const r = n >> 16 & 255,
    g = n >> 8 & 255,
    b = n & 255;
  return r * 299 + g * 587 + b * 114 > 148000;
}
const __TwkCheck = ({
  light
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 14 14",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M3 7.2 5.8 10 11 4.2",
  fill: "none",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  stroke: light ? 'rgba(0,0,0,.78)' : '#fff'
}));

// TweakColor — curated color/palette picker. Each option is either a single
// hex string or an array of 1-5 hex strings; the card adapts — a lone color
// renders solid, a palette renders colors[0] as the hero (left ~2/3) with the
// rest stacked in a sharp column on the right. onChange emits the
// option in the shape it was passed (string stays string, array stays array).
// Without options it falls back to the native color input for back-compat.
function TweakColor({
  label,
  value,
  options,
  onChange
}) {
  if (!options || !options.length) {
    return /*#__PURE__*/React.createElement("div", {
      className: "twk-row twk-row-h"
    }, /*#__PURE__*/React.createElement("div", {
      className: "twk-lbl"
    }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("input", {
      type: "color",
      className: "twk-swatch",
      value: value,
      onChange: e => onChange(e.target.value)
    }));
  }
  // Native <input type=color> emits lowercase hex per the HTML spec, so
  // compare case-insensitively. String() guards JSON.stringify(undefined),
  // which returns the primitive undefined (no .toLowerCase).
  const key = o => String(JSON.stringify(o)).toLowerCase();
  const cur = key(value);
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-chips",
    role: "radiogroup"
  }, options.map((o, i) => {
    const colors = Array.isArray(o) ? o : [o];
    const [hero, ...rest] = colors;
    const sup = rest.slice(0, 4);
    const on = key(o) === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      className: "twk-chip",
      role: "radio",
      "aria-checked": on,
      "data-on": on ? '1' : '0',
      "aria-label": colors.join(', '),
      title: colors.join(' · '),
      style: {
        background: hero
      },
      onClick: () => onChange(o)
    }, sup.length > 0 && /*#__PURE__*/React.createElement("span", null, sup.map((c, j) => /*#__PURE__*/React.createElement("i", {
      key: j,
      style: {
        background: c
      }
    }))), on && /*#__PURE__*/React.createElement(__TwkCheck, {
      light: __twkIsLight(hero)
    }));
  })));
}
function TweakButton({
  label,
  onClick,
  secondary = false
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: secondary ? 'twk-btn secondary' : 'twk-btn',
    onClick: onClick
  }, label);
}
Object.assign(window, {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakRow,
  TweakSlider,
  TweakToggle,
  TweakRadio,
  TweakSelect,
  TweakText,
  TweakNumber,
  TweakColor,
  TweakButton
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "preview/tweaks-panel.jsx", error: String((e && e.message) || e) }); }

// tweaks-panel.jsx
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)

/* BEGIN USAGE */
// tweaks-panel.jsx
// Reusable Tweaks shell + form-control helpers.
// Exports (to window): useTweaks, TweaksPanel, TweakSection, TweakRow, TweakSlider,
//   TweakToggle, TweakRadio, TweakSelect, TweakText, TweakNumber, TweakColor, TweakButton.
//
// Owns the host protocol (listens for __activate_edit_mode / __deactivate_edit_mode,
// posts __edit_mode_available / __edit_mode_set_keys / __edit_mode_dismissed) so
// individual prototypes don't re-roll it. Ships a consistent set of controls so you
// don't hand-draw <input type="range">, segmented radios, steppers, etc.
//
// Usage (in an HTML file that loads React + Babel):
//
//   const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
//     "primaryColor": "#D97757",
//     "palette": ["#D97757", "#29261b", "#f6f4ef"],
//     "fontSize": 16,
//     "density": "regular",
//     "dark": false
//   }/*EDITMODE-END*/;
//
//   function App() {
//     const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
//     return (
//       <div style={{ fontSize: t.fontSize, color: t.primaryColor }}>
//         Hello
//         <TweaksPanel>
//           <TweakSection label="Typography" />
//           <TweakSlider label="Font size" value={t.fontSize} min={10} max={32} unit="px"
//                        onChange={(v) => setTweak('fontSize', v)} />
//           <TweakRadio  label="Density" value={t.density}
//                        options={['compact', 'regular', 'comfy']}
//                        onChange={(v) => setTweak('density', v)} />
//           <TweakSection label="Theme" />
//           <TweakColor  label="Primary" value={t.primaryColor}
//                        options={['#D97757', '#2A6FDB', '#1F8A5B', '#7A5AE0']}
//                        onChange={(v) => setTweak('primaryColor', v)} />
//           <TweakColor  label="Palette" value={t.palette}
//                        options={[['#D97757', '#29261b', '#f6f4ef'],
//                                  ['#475569', '#0f172a', '#f1f5f9']]}
//                        onChange={(v) => setTweak('palette', v)} />
//           <TweakToggle label="Dark mode" value={t.dark}
//                        onChange={(v) => setTweak('dark', v)} />
//         </TweaksPanel>
//       </div>
//     );
//   }
//
// TweakRadio is the segmented control for 2–3 short options (auto-falls-back to
// TweakSelect past ~16/~10 chars per label); reach for TweakSelect directly when
// options are many or long. For color tweaks always curate 3-4 options rather than
// a free picker; an option can also be a whole 2–5 color palette (the stored value
// is the array). The Tweak* controls are a floor, not a ceiling — build custom
// controls inside the panel if a tweak calls for UI they don't cover.
/* END USAGE */
// ─────────────────────────────────────────────────────────────────────────────

const __TWEAKS_STYLE = `
  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:280px;
    max-height:calc(100vh - 32px);display:flex;flex-direction:column;
    transform:scale(var(--dc-inv-zoom,1));transform-origin:bottom right;
    background:rgba(250,249,247,.78);color:#29261b;
    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);
    border:.5px solid rgba(255,255,255,.6);border-radius:14px;
    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);
    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}
  .twk-hd{display:flex;align-items:center;justify-content:space-between;
    padding:10px 8px 10px 14px;cursor:move;user-select:none}
  .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}
  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);
    width:22px;height:22px;border-radius:6px;cursor:default;font-size:13px;line-height:1}
  .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}
  .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;
    overflow-y:auto;overflow-x:hidden;min-height:0;
    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}
  .twk-body::-webkit-scrollbar{width:8px}
  .twk-body::-webkit-scrollbar-track{background:transparent;margin:2px}
  .twk-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:4px;
    border:2px solid transparent;background-clip:content-box}
  .twk-body::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.25);
    border:2px solid transparent;background-clip:content-box}
  .twk-row{display:flex;flex-direction:column;gap:5px}
  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;
    color:rgba(41,38,27,.72)}
  .twk-lbl>span:first-child{font-weight:500}
  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}

  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
    color:rgba(41,38,27,.45);padding:10px 0 0}
  .twk-sect:first-child{padding-top:0}

  .twk-field{appearance:none;box-sizing:border-box;width:100%;min-width:0;height:26px;padding:0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;
    background:rgba(255,255,255,.6);color:inherit;font:inherit;outline:none}
  .twk-field:focus{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.85)}
  select.twk-field{padding-right:22px;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='rgba(0,0,0,.5)' d='M0 0h10L5 6z'/></svg>");
    background-repeat:no-repeat;background-position:right 8px center}

  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;margin:6px 0;
    border-radius:999px;background:rgba(0,0,0,.12);outline:none}
  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;
    width:14px;height:14px;border-radius:50%;background:#fff;
    border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}
  .twk-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;
    background:#fff;border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}

  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;
    background:rgba(0,0,0,.06);user-select:none}
  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;
    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);
    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}
  .twk-seg.dragging .twk-seg-thumb{transition:none}
  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;
    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;
    border-radius:6px;cursor:default;padding:4px 6px;line-height:1.2;
    overflow-wrap:anywhere}

  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;
    background:rgba(0,0,0,.15);transition:background .15s;cursor:default;padding:0}
  .twk-toggle[data-on="1"]{background:#34c759}
  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .twk-toggle[data-on="1"] i{transform:translateX(14px)}

  .twk-num{display:flex;align-items:center;box-sizing:border-box;min-width:0;height:26px;padding:0 0 0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;background:rgba(255,255,255,.6)}
  .twk-num-lbl{font-weight:500;color:rgba(41,38,27,.6);cursor:ew-resize;
    user-select:none;padding-right:8px}
  .twk-num input{flex:1;min-width:0;height:100%;border:0;background:transparent;
    font:inherit;font-variant-numeric:tabular-nums;text-align:right;padding:0 8px 0 0;
    outline:none;color:inherit;-moz-appearance:textfield}
  .twk-num input::-webkit-inner-spin-button,.twk-num input::-webkit-outer-spin-button{
    -webkit-appearance:none;margin:0}
  .twk-num-unit{padding-right:8px;color:rgba(41,38,27,.45)}

  .twk-btn{appearance:none;height:26px;padding:0 12px;border:0;border-radius:7px;
    background:rgba(0,0,0,.78);color:#fff;font:inherit;font-weight:500;cursor:default}
  .twk-btn:hover{background:rgba(0,0,0,.88)}
  .twk-btn.secondary{background:rgba(0,0,0,.06);color:inherit}
  .twk-btn.secondary:hover{background:rgba(0,0,0,.1)}

  .twk-swatch{appearance:none;-webkit-appearance:none;width:56px;height:22px;
    border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:0;cursor:default;
    background:transparent;flex-shrink:0}
  .twk-swatch::-webkit-color-swatch-wrapper{padding:0}
  .twk-swatch::-webkit-color-swatch{border:0;border-radius:5.5px}
  .twk-swatch::-moz-color-swatch{border:0;border-radius:5.5px}

  .twk-chips{display:flex;gap:6px}
  .twk-chip{position:relative;appearance:none;flex:1;min-width:0;height:46px;
    padding:0;border:0;border-radius:6px;overflow:hidden;cursor:default;
    box-shadow:0 0 0 .5px rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.06);
    transition:transform .12s cubic-bezier(.3,.7,.4,1),box-shadow .12s}
  .twk-chip:hover{transform:translateY(-1px);
    box-shadow:0 0 0 .5px rgba(0,0,0,.18),0 4px 10px rgba(0,0,0,.12)}
  .twk-chip[data-on="1"]{box-shadow:0 0 0 1.5px rgba(0,0,0,.85),
    0 2px 6px rgba(0,0,0,.15)}
  .twk-chip>span{position:absolute;top:0;bottom:0;right:0;width:34%;
    display:flex;flex-direction:column;box-shadow:-1px 0 0 rgba(0,0,0,.1)}
  .twk-chip>span>i{flex:1;box-shadow:0 -1px 0 rgba(0,0,0,.1)}
  .twk-chip>span>i:first-child{box-shadow:none}
  .twk-chip svg{position:absolute;top:6px;left:6px;width:13px;height:13px;
    filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
`;

// ── useTweaks ───────────────────────────────────────────────────────────────
// Single source of truth for tweak values. setTweak persists via the host
// (__edit_mode_set_keys → host rewrites the EDITMODE block on disk).
function useTweaks(defaults) {
  const [values, setValues] = React.useState(defaults);
  // Accepts either setTweak('key', value) or setTweak({ key: value, ... }) so a
  // useState-style call doesn't write a "[object Object]" key into the persisted
  // JSON block.
  const setTweak = React.useCallback((keyOrEdits, val) => {
    const edits = typeof keyOrEdits === 'object' && keyOrEdits !== null ? keyOrEdits : {
      [keyOrEdits]: val
    };
    setValues(prev => ({
      ...prev,
      ...edits
    }));
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits
    }, '*');
    // Same-window signal so in-page listeners (deck-stage rail thumbnails)
    // can react — the parent message only reaches the host, not peers.
    window.dispatchEvent(new CustomEvent('tweakchange', {
      detail: edits
    }));
  }, []);
  return [values, setTweak];
}

// ── TweaksPanel ─────────────────────────────────────────────────────────────
// Floating shell. Registers the protocol listener BEFORE announcing
// availability — if the announce ran first, the host's activate could land
// before our handler exists and the toolbar toggle would silently no-op.
// The close button posts __edit_mode_dismissed so the host's toolbar toggle
// flips off in lockstep; the host echoes __deactivate_edit_mode back which
// is what actually hides the panel.
function TweaksPanel({
  title = 'Tweaks',
  children
}) {
  const [open, setOpen] = React.useState(false);
  const dragRef = React.useRef(null);
  const offsetRef = React.useRef({
    x: 16,
    y: 16
  });
  const PAD = 16;
  const clampToViewport = React.useCallback(() => {
    const panel = dragRef.current;
    if (!panel) return;
    const w = panel.offsetWidth,
      h = panel.offsetHeight;
    const maxRight = Math.max(PAD, window.innerWidth - w - PAD);
    const maxBottom = Math.max(PAD, window.innerHeight - h - PAD);
    offsetRef.current = {
      x: Math.min(maxRight, Math.max(PAD, offsetRef.current.x)),
      y: Math.min(maxBottom, Math.max(PAD, offsetRef.current.y))
    };
    panel.style.right = offsetRef.current.x + 'px';
    panel.style.bottom = offsetRef.current.y + 'px';
  }, []);
  React.useEffect(() => {
    if (!open) return;
    clampToViewport();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', clampToViewport);
      return () => window.removeEventListener('resize', clampToViewport);
    }
    const ro = new ResizeObserver(clampToViewport);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, [open, clampToViewport]);
  React.useEffect(() => {
    const onMsg = e => {
      const t = e?.data?.type;
      if (t === '__activate_edit_mode') setOpen(true);else if (t === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({
      type: '__edit_mode_available'
    }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);
  const dismiss = () => {
    setOpen(false);
    window.parent.postMessage({
      type: '__edit_mode_dismissed'
    }, '*');
  };
  const onDragStart = e => {
    const panel = dragRef.current;
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    const sx = e.clientX,
      sy = e.clientY;
    const startRight = window.innerWidth - r.right;
    const startBottom = window.innerHeight - r.bottom;
    const move = ev => {
      offsetRef.current = {
        x: startRight - (ev.clientX - sx),
        y: startBottom - (ev.clientY - sy)
      };
      clampToViewport();
    };
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };
  if (!open) return null;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("style", null, __TWEAKS_STYLE), /*#__PURE__*/React.createElement("div", {
    ref: dragRef,
    className: "twk-panel",
    "data-omelette-chrome": "",
    style: {
      right: offsetRef.current.x,
      bottom: offsetRef.current.y
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-hd",
    onMouseDown: onDragStart
  }, /*#__PURE__*/React.createElement("b", null, title), /*#__PURE__*/React.createElement("button", {
    className: "twk-x",
    "aria-label": "Close tweaks",
    onMouseDown: e => e.stopPropagation(),
    onClick: dismiss
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "twk-body"
  }, children)));
}

// ── Layout helpers ──────────────────────────────────────────────────────────

function TweakSection({
  label,
  children
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "twk-sect"
  }, label), children);
}
function TweakRow({
  label,
  value,
  children,
  inline = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: inline ? 'twk-row twk-row-h' : 'twk-row'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label), value != null && /*#__PURE__*/React.createElement("span", {
    className: "twk-val"
  }, value)), children);
}

// ── Controls ────────────────────────────────────────────────────────────────

function TweakSlider({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label,
    value: `${value}${unit}`
  }, /*#__PURE__*/React.createElement("input", {
    type: "range",
    className: "twk-slider",
    min: min,
    max: max,
    step: step,
    value: value,
    onChange: e => onChange(Number(e.target.value))
  }));
}
function TweakToggle({
  label,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-row twk-row-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "twk-toggle",
    "data-on": value ? '1' : '0',
    role: "switch",
    "aria-checked": !!value,
    onClick: () => onChange(!value)
  }, /*#__PURE__*/React.createElement("i", null)));
}
function TweakRadio({
  label,
  value,
  options,
  onChange
}) {
  const trackRef = React.useRef(null);
  const [dragging, setDragging] = React.useState(false);
  // The active value is read by pointer-move handlers attached for the lifetime
  // of a drag — ref it so a stale closure doesn't fire onChange for every move.
  const valueRef = React.useRef(value);
  valueRef.current = value;

  // Segments wrap mid-word once per-segment width runs out. The track is
  // ~248px (280 panel − 28 body pad − 4 seg pad), each button loses 12px
  // to its own padding, and 11.5px system-ui averages ~6.3px/char — so 2
  // options fit ~16 chars each, 3 fit ~10. Past that (or >3 options), fall
  // back to a dropdown rather than wrap.
  const labelLen = o => String(typeof o === 'object' ? o.label : o).length;
  const maxLen = options.reduce((m, o) => Math.max(m, labelLen(o)), 0);
  const fitsAsSegments = maxLen <= ({
    2: 16,
    3: 10
  }[options.length] ?? 0);
  if (!fitsAsSegments) {
    // <select> emits strings — map back to the original option value so the
    // fallback stays type-preserving (numbers, booleans) like the segment path.
    const resolve = s => {
      const m = options.find(o => String(typeof o === 'object' ? o.value : o) === s);
      return m === undefined ? s : typeof m === 'object' ? m.value : m;
    };
    return /*#__PURE__*/React.createElement(TweakSelect, {
      label: label,
      value: value,
      options: options,
      onChange: s => onChange(resolve(s))
    });
  }
  const opts = options.map(o => typeof o === 'object' ? o : {
    value: o,
    label: o
  });
  const idx = Math.max(0, opts.findIndex(o => o.value === value));
  const n = opts.length;
  const segAt = clientX => {
    const r = trackRef.current.getBoundingClientRect();
    const inner = r.width - 4;
    const i = Math.floor((clientX - r.left - 2) / inner * n);
    return opts[Math.max(0, Math.min(n - 1, i))].value;
  };
  const onPointerDown = e => {
    setDragging(true);
    const v0 = segAt(e.clientX);
    if (v0 !== valueRef.current) onChange(v0);
    const move = ev => {
      if (!trackRef.current) return;
      const v = segAt(ev.clientX);
      if (v !== valueRef.current) onChange(v);
    };
    const up = () => {
      setDragging(false);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    ref: trackRef,
    role: "radiogroup",
    onPointerDown: onPointerDown,
    className: dragging ? 'twk-seg dragging' : 'twk-seg'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-seg-thumb",
    style: {
      left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
      width: `calc((100% - 4px) / ${n})`
    }
  }), opts.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.value,
    type: "button",
    role: "radio",
    "aria-checked": o.value === value
  }, o.label))));
}
function TweakSelect({
  label,
  value,
  options,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("select", {
    className: "twk-field",
    value: value,
    onChange: e => onChange(e.target.value)
  }, options.map(o => {
    const v = typeof o === 'object' ? o.value : o;
    const l = typeof o === 'object' ? o.label : o;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })));
}
function TweakText({
  label,
  value,
  placeholder,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("input", {
    className: "twk-field",
    type: "text",
    value: value,
    placeholder: placeholder,
    onChange: e => onChange(e.target.value)
  }));
}
function TweakNumber({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange
}) {
  const clamp = n => {
    if (min != null && n < min) return min;
    if (max != null && n > max) return max;
    return n;
  };
  const startRef = React.useRef({
    x: 0,
    val: 0
  });
  const onScrubStart = e => {
    e.preventDefault();
    startRef.current = {
      x: e.clientX,
      val: value
    };
    const decimals = (String(step).split('.')[1] || '').length;
    const move = ev => {
      const dx = ev.clientX - startRef.current.x;
      const raw = startRef.current.val + dx * step;
      const snapped = Math.round(raw / step) * step;
      onChange(clamp(Number(snapped.toFixed(decimals))));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-num"
  }, /*#__PURE__*/React.createElement("span", {
    className: "twk-num-lbl",
    onPointerDown: onScrubStart
  }, label), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: value,
    min: min,
    max: max,
    step: step,
    onChange: e => onChange(clamp(Number(e.target.value)))
  }), unit && /*#__PURE__*/React.createElement("span", {
    className: "twk-num-unit"
  }, unit));
}

// Relative-luminance contrast pick — checkmarks drawn over a swatch need to
// read on both #111 and #fafafa without per-option configuration. Hex input
// only (#rgb / #rrggbb); named or rgb()/hsl() colors fall through to "light".
function __twkIsLight(hex) {
  const h = String(hex).replace('#', '');
  const x = h.length === 3 ? h.replace(/./g, c => c + c) : h.padEnd(6, '0');
  const n = parseInt(x.slice(0, 6), 16);
  if (Number.isNaN(n)) return true;
  const r = n >> 16 & 255,
    g = n >> 8 & 255,
    b = n & 255;
  return r * 299 + g * 587 + b * 114 > 148000;
}
const __TwkCheck = ({
  light
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 14 14",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M3 7.2 5.8 10 11 4.2",
  fill: "none",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  stroke: light ? 'rgba(0,0,0,.78)' : '#fff'
}));

// TweakColor — curated color/palette picker. Each option is either a single
// hex string or an array of 1-5 hex strings; the card adapts — a lone color
// renders solid, a palette renders colors[0] as the hero (left ~2/3) with the
// rest stacked in a sharp column on the right. onChange emits the
// option in the shape it was passed (string stays string, array stays array).
// Without options it falls back to the native color input for back-compat.
function TweakColor({
  label,
  value,
  options,
  onChange
}) {
  if (!options || !options.length) {
    return /*#__PURE__*/React.createElement("div", {
      className: "twk-row twk-row-h"
    }, /*#__PURE__*/React.createElement("div", {
      className: "twk-lbl"
    }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("input", {
      type: "color",
      className: "twk-swatch",
      value: value,
      onChange: e => onChange(e.target.value)
    }));
  }
  // Native <input type=color> emits lowercase hex per the HTML spec, so
  // compare case-insensitively. String() guards JSON.stringify(undefined),
  // which returns the primitive undefined (no .toLowerCase).
  const key = o => String(JSON.stringify(o)).toLowerCase();
  const cur = key(value);
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-chips",
    role: "radiogroup"
  }, options.map((o, i) => {
    const colors = Array.isArray(o) ? o : [o];
    const [hero, ...rest] = colors;
    const sup = rest.slice(0, 4);
    const on = key(o) === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      className: "twk-chip",
      role: "radio",
      "aria-checked": on,
      "data-on": on ? '1' : '0',
      "aria-label": colors.join(', '),
      title: colors.join(' · '),
      style: {
        background: hero
      },
      onClick: () => onChange(o)
    }, sup.length > 0 && /*#__PURE__*/React.createElement("span", null, sup.map((c, j) => /*#__PURE__*/React.createElement("i", {
      key: j,
      style: {
        background: c
      }
    }))), on && /*#__PURE__*/React.createElement(__TwkCheck, {
      light: __twkIsLight(hero)
    }));
  })));
}
function TweakButton({
  label,
  onClick,
  secondary = false
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: secondary ? 'twk-btn secondary' : 'twk-btn',
    onClick: onClick
  }, label);
}
Object.assign(window, {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakRow,
  TweakSlider,
  TweakToggle,
  TweakRadio,
  TweakSelect,
  TweakText,
  TweakNumber,
  TweakColor,
  TweakButton
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "tweaks-panel.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/CTA.jsx
try { (() => {
// CTA.jsx — "Ready to Make Your Move?" — full-bleed closing banner over photography.
function CTA({
  onContact
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: "relative",
      padding: "128px 56px",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      backgroundImage: "url(../../assets/hero-waterfront.jpg)",
      backgroundSize: "cover",
      backgroundPosition: "center"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "linear-gradient(180deg, rgba(19,24,27,0.82), rgba(19,24,27,0.9))"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      textAlign: "center",
      maxWidth: 820,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 1,
      background: "var(--gold)",
      margin: "0 auto 26px"
    }
  }), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      textTransform: "var(--display-case)",
      letterSpacing: ".02em",
      color: "#fff",
      fontSize: 60,
      lineHeight: 1.02,
      margin: "0 0 22px"
    }
  }, "Ready to Make Your Move?"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-alt)",
      fontSize: 19,
      lineHeight: 1.6,
      color: "rgba(255,255,255,0.82)",
      margin: "0 auto 40px",
      maxWidth: 600
    }
  }, "Schedule your free consultation and let's build your South Florida real estate strategy."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 16,
      justifyContent: "center",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onContact,
    style: {
      background: "var(--teal)",
      color: "#fff",
      border: 0,
      borderRadius: 8,
      cursor: "pointer",
      fontFamily: "var(--font-sans)",
      fontWeight: 600,
      fontSize: 13.5,
      letterSpacing: ".1em",
      textTransform: "uppercase",
      padding: "17px 36px"
    }
  }, "Schedule Consultation"), /*#__PURE__*/React.createElement("button", {
    onClick: onContact,
    style: {
      background: "transparent",
      color: "#fff",
      border: "1px solid rgba(255,255,255,0.45)",
      borderRadius: 8,
      cursor: "pointer",
      fontFamily: "var(--font-sans)",
      fontWeight: 600,
      fontSize: 13.5,
      letterSpacing: ".1em",
      textTransform: "uppercase",
      padding: "17px 36px"
    }
  }, "Free Home Valuation"))));
}
window.CTA = CTA;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/CTA.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Contact.jsx
try { (() => {
// Contact.jsx — closing CTA over photography + footer.
function Contact({
  refEl
}) {
  const [sent, setSent] = React.useState(false);
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    intent: "Buying",
    msg: ""
  });
  return /*#__PURE__*/React.createElement("section", {
    ref: refEl,
    style: {
      position: "relative",
      padding: "110px 56px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      backgroundImage: "url(../../assets/skyline-miami.jpg)",
      backgroundSize: "cover",
      backgroundPosition: "center"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "linear-gradient(180deg, rgba(19,24,27,0.90), rgba(19,24,27,0.97))"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      maxWidth: 1180,
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 80,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#fff"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      color: "var(--gold)",
      marginBottom: 22
    }
  }, "Begin a conversation"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: ".02em",
      fontSize: 56,
      lineHeight: .98,
      margin: "0 0 24px"
    }
  }, "A quieter way", /*#__PURE__*/React.createElement("br", null), "to buy & sell"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      lineHeight: 1.6,
      color: "rgba(255,255,255,0.82)",
      maxWidth: 420,
      marginBottom: 34
    }
  }, "Tell us what you're looking for. We work with a limited number of clients at a time."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 14,
      fontSize: 15.5
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => e.preventDefault(),
    style: ctaLink
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "phone",
    size: 18,
    style: {
      color: "var(--gold)"
    }
  }), " +1 (305) 555-0199"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => e.preventDefault(),
    style: ctaLink
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "mail",
    size: 18,
    style: {
      color: "var(--gold)"
    }
  }), " hello@southfloridaadvisor.com"))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#fff",
      borderRadius: 12,
      padding: 36,
      boxShadow: "0 30px 70px rgba(0,0,0,0.4)"
    }
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      padding: "40px 10px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 60,
      height: 60,
      borderRadius: "50%",
      background: "var(--success)",
      color: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: "0 auto 20px"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 30
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 28,
      color: "var(--teal)",
      margin: "0 0 8px"
    }
  }, "Thank you"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--fg-muted)",
      fontSize: 15.5,
      margin: 0
    }
  }, "An advisor will be in touch within the day.")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginBottom: 18
    }
  }, ["Buying", "Selling"].map(i => /*#__PURE__*/React.createElement("button", {
    key: i,
    onClick: () => setForm(f => ({
      ...f,
      intent: i
    })),
    style: {
      flex: 1,
      padding: "12px",
      borderRadius: 8,
      cursor: "pointer",
      fontFamily: "var(--font-sans)",
      fontWeight: 600,
      fontSize: 15,
      border: form.intent === i ? "1.5px solid var(--teal)" : "1.5px solid var(--border)",
      background: form.intent === i ? "var(--teal)" : "#fff",
      color: form.intent === i ? "#fff" : "var(--fg-3)"
    }
  }, i))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "Full name",
    v: form.name,
    on: v => setForm(f => ({
      ...f,
      name: v
    })),
    ph: "Your name"
  }), /*#__PURE__*/React.createElement(Field, {
    label: "Email",
    v: form.email,
    on: v => setForm(f => ({
      ...f,
      email: v
    })),
    ph: "you@email.com"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: labelS
  }, "What are you looking for?"), /*#__PURE__*/React.createElement("textarea", {
    value: form.msg,
    onChange: e => setForm(f => ({
      ...f,
      msg: e.target.value
    })),
    rows: 3,
    placeholder: "A few words on your ideal home or timeline\u2026",
    style: {
      ...fieldS,
      height: "auto",
      padding: "12px 16px",
      resize: "none",
      width: "100%",
      boxSizing: "border-box"
    }
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => setSent(true),
    style: {
      background: "var(--teal)",
      color: "#fff",
      border: 0,
      borderRadius: 8,
      fontFamily: "var(--font-sans)",
      fontWeight: 700,
      fontSize: 16,
      padding: 16,
      cursor: "pointer",
      marginTop: 4
    }
  }, "Speak with an advisor"))))));
}
function Field({
  label,
  v,
  on,
  ph
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: labelS
  }, label), /*#__PURE__*/React.createElement("input", {
    value: v,
    onChange: e => on(e.target.value),
    placeholder: ph,
    style: {
      ...fieldS,
      width: "100%",
      boxSizing: "border-box"
    }
  }));
}
const fieldS = {
  height: 50,
  border: "1px solid var(--border)",
  borderRadius: 4,
  padding: "0 16px",
  fontFamily: "var(--font-sans)",
  fontSize: 15,
  color: "var(--fg)",
  outline: "none",
  background: "#fff"
};
const labelS = {
  fontSize: 14,
  color: "var(--fg-label)",
  fontWeight: 500,
  marginBottom: 7
};
const ctaLink = {
  display: "flex",
  alignItems: "center",
  gap: 12,
  color: "#fff",
  textDecoration: "none"
};
function Footer() {
  const cols = [["Explore", ["Listings", "Sold archive", "Neighborhoods", "Journal"]], ["Firm", ["The advisor", "Approach", "Press", "Contact"]], ["Legal", ["Privacy", "Terms", "Fair Housing", "Licensing"]]];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "var(--ink-2)",
      color: "rgba(255,255,255,0.7)",
      padding: "64px 56px 40px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
      gap: 40,
      maxWidth: 1180,
      margin: "0 auto",
      paddingBottom: 44,
      borderBottom: "1px solid rgba(255,255,255,0.12)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: ".14em",
      fontSize: 18,
      color: "#fff",
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold)"
    }
  }, "South Florida"), " Advisor"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      lineHeight: 1.6,
      maxWidth: 280,
      margin: 0
    }
  }, "Private real-estate representation across the South Florida coast.")), cols.map(([h, items]) => /*#__PURE__*/React.createElement("div", {
    key: h
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#fff",
      fontWeight: 600,
      fontSize: 14,
      letterSpacing: ".04em",
      marginBottom: 16
    }
  }, h), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 11
    }
  }, items.map(i => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      color: "rgba(255,255,255,0.7)",
      textDecoration: "none",
      fontSize: 14
    }
  }, i)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1180,
      margin: "0 auto",
      paddingTop: 24,
      display: "flex",
      justifyContent: "space-between",
      fontSize: 13,
      color: "rgba(255,255,255,0.5)"
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 South Florida Advisor. All rights reserved."), /*#__PURE__*/React.createElement("span", null, "Equal Housing Opportunity \xB7 Lic. #SL3429871")));
}
Object.assign(window, {
  Contact,
  Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Contact.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/FAQ.jsx
try { (() => {
// FAQ.jsx — "Common Questions" — accordion on the dark register.
const FAQS = [["How do I start the home buying process in South Florida?", "We begin with a private consultation to understand your goals, timeline, and budget, then arrange financing pre-approval and a curated tour of homes that fit your brief — often including off-market opportunities."], ["What areas does the advisor specialize in?", "Miami, Fort Lauderdale, Brickell, Coral Gables, Key Biscayne, and the waterfront communities of South Florida, with deep relationships across new-construction and private-listing channels."], ["How much does it cost to work with an advisor as a buyer?", "In most transactions, buyer representation is compensated through the sale and costs you nothing directly. We'll outline exactly how it works for your situation before you commit to anything."], ["How are luxury listings marketed to get top dollar?", "Through professional photography and film, staging guidance, national syndication, and targeted outreach to a private network of qualified buyers and cooperating agents."], ["What is a free home valuation and how accurate is it?", "A comprehensive, no-obligation analysis of your home's current market value based on recent comparable sales, condition, and live demand — far more precise than an automated online estimate."]];
function FAQ() {
  const [open, setOpen] = React.useState(0);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--ink)",
      padding: "104px 56px"
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    title: "Common Questions About South Florida Real Estate",
    light: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 920,
      margin: "0 auto",
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, FAQS.map(([q, a], i) => {
    const isOpen = open === i;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        border: "1px solid rgba(255,255,255,0.14)",
        background: "rgba(255,255,255,0.02)"
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => setOpen(isOpen ? -1 : i),
      style: {
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 20,
        background: "transparent",
        border: 0,
        cursor: "pointer",
        padding: "26px 30px",
        textAlign: "left",
        color: "#fff",
        fontFamily: "var(--font-sans)",
        fontSize: 17,
        fontWeight: 600
      }
    }, q, /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--gold)",
        transform: isOpen ? "rotate(180deg)" : "none",
        transition: "transform .25s",
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "chevronDown",
      size: 20
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        maxHeight: isOpen ? 240 : 0,
        overflow: "hidden",
        transition: "max-height .35s var(--ease)"
      }
    }, /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: "var(--font-alt)",
        fontSize: 16,
        lineHeight: 1.7,
        color: "rgba(255,255,255,0.66)",
        margin: 0,
        padding: "0 30px 28px",
        maxWidth: 760
      }
    }, a)));
  })));
}
window.FAQ = FAQ;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/FAQ.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Icons.jsx
try { (() => {
// Icons.jsx — Lucide line icons (inlined so they survive React re-renders).
// Thin 1.75px stroke, currentColor — matches the brand's drawn line icons.
function Icon({
  name,
  size = 20,
  stroke = 1.75,
  style
}) {
  const P = ICONS[name] || [];
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: stroke,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: style,
    "aria-hidden": "true"
  }, P.map((d, i) => d.c ? /*#__PURE__*/React.createElement("circle", {
    key: i,
    cx: d.c[0],
    cy: d.c[1],
    r: d.c[2]
  }) : /*#__PURE__*/React.createElement("path", {
    key: i,
    d: d
  })));
}
const ICONS = {
  search: [{
    c: [11, 11, 8]
  }, "m21 21-4.3-4.3"],
  mapPin: ["M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0", {
    c: [12, 10, 3]
  }],
  bed: ["M2 4v16", "M2 8h18a2 2 0 0 1 2 2v10", "M2 17h20", "M6 8v9"],
  bath: ["M10 4 8 6", "M17 19v2", "M2 12h20", "M7 19v2", "M9 5 7.5 3.5A1.5 1.5 0 0 0 5 4.5V12", "M21 12v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3"],
  area: ["M8 3H5a2 2 0 0 0-2 2v3", "M21 8V5a2 2 0 0 0-2-2h-3", "M3 16v3a2 2 0 0 0 2 2h3", "M16 21h3a2 2 0 0 0 2-2v-3"],
  heart: ["M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"],
  arrowRight: ["M5 12h14", "m12 5 7 7-7 7"],
  arrowUpRight: ["M7 7h10v10", "M7 17 17 7"],
  phone: ["M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"],
  mail: ["m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", {
    c: null
  }, "M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"],
  x: ["M18 6 6 18", "M6 6l12 12"],
  chevronDown: ["m6 9 6 6 6-6"],
  chevronRight: ["m9 18 6-6-6-6"],
  menu: ["M4 12h16", "M4 6h16", "M4 18h16"],
  check: ["M20 6 9 17l-5-5"],
  home: ["M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"],
  dollar: ["M12 2v20", "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"],
  building: ["M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", "M10 6h4", "M10 10h4", "M10 14h4", "M10 18h4"],
  star: ["M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.59 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.353 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"],
  anchor: [{
    c: [12, 5, 3]
  }, "M12 22V8", "M5 12H2a10 10 0 0 0 20 0h-3"]
};
window.Icon = Icon;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Icons.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Journal.jsx
try { (() => {
// Journal.jsx — "Market Updates" — three article teasers on the dark register.
const ARTICLES = [{
  tag: "Neighborhood Spotlight",
  img: "../../assets/skyline-miami.jpg",
  title: "Wynwood Norte: Miami's Next Luxury Hotspot",
  excerpt: "Discover why savvy investors and homebuyers are flocking to Wynwood Norte, where art meets luxury in…"
}, {
  tag: "Market Update",
  img: "../../assets/aerial-coast.jpg",
  title: "South Florida Market Update: Record Growth Continues",
  excerpt: "Breaking down the latest trends in South Florida luxury real estate: inventory levels, price appreciation, and wha…"
}, {
  tag: "Buyer Guide",
  img: "../../assets/texture-palm.jpg",
  title: "5 Mistakes First-Time Luxury Home Buyers Make",
  excerpt: "Learn from the most common pitfalls in luxury real estate transactions and discover how expert guidance…"
}];
function Journal() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--ink)",
      padding: "104px 56px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "space-between",
      marginBottom: 48,
      maxWidth: 1180,
      margin: "0 auto 48px"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 1,
      background: "var(--gold)",
      marginBottom: 22
    }
  }), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      textTransform: "var(--display-case)",
      letterSpacing: ".02em",
      color: "#fff",
      fontSize: 50,
      lineHeight: 1,
      margin: "0 0 12px"
    }
  }, "Market Updates"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-alt)",
      fontSize: 18,
      color: "rgba(255,255,255,0.6)",
      margin: 0
    }
  }, "South Florida real estate insights")), /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      border: "1px solid var(--gold)",
      color: "var(--gold)",
      textDecoration: "none",
      fontSize: 13,
      fontWeight: 600,
      letterSpacing: ".12em",
      textTransform: "uppercase",
      padding: "15px 30px",
      borderRadius: 8,
      whiteSpace: "nowrap"
    }
  }, "View All Articles")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 30,
      maxWidth: 1180,
      margin: "0 auto"
    }
  }, ARTICLES.map(a => /*#__PURE__*/React.createElement(ArticleCard, {
    key: a.title,
    a: a
  }))));
}
function ArticleCard({
  a
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("article", {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      background: "#fff",
      borderRadius: 8,
      overflow: "hidden",
      cursor: "pointer",
      boxShadow: hover ? "var(--shadow-lift)" : "var(--shadow-card)",
      transform: hover ? "translateY(-6px)" : "none",
      transition: "all .3s var(--ease-out)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 220,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      backgroundImage: `url(${a.img})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      transform: hover ? "scale(1.06)" : "scale(1)",
      transition: "transform .5s var(--ease-out)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      left: 16,
      top: 16,
      background: "var(--ink)",
      color: "var(--gold)",
      fontSize: 11.5,
      fontWeight: 600,
      letterSpacing: ".1em",
      textTransform: "uppercase",
      padding: "7px 13px",
      whiteSpace: "nowrap"
    }
  }, a.tag), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      height: 3,
      background: "var(--gold)"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "26px 26px 28px"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-serif)",
      fontWeight: 600,
      fontSize: 23,
      lineHeight: 1.25,
      color: "var(--ink)",
      margin: "0 0 14px"
    }
  }, a.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-alt)",
      fontSize: 15,
      lineHeight: 1.6,
      color: "var(--fg-muted)",
      margin: "0 0 22px"
    }
  }, a.excerpt), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      color: "var(--gold)",
      fontSize: 13,
      fontWeight: 600,
      letterSpacing: ".1em",
      textTransform: "uppercase"
    }
  }, "Read Article ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrowRight",
    size: 16
  }))));
}
window.Journal = Journal;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Journal.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Listings.jsx
try { (() => {
// Listings.jsx — section header, filter tabs, and the property card grid.
function Listings({
  onOpen
}) {
  const [filter, setFilter] = React.useState("All");
  const [faves, setFaves] = React.useState({});
  const shown = LISTINGS.filter(l => filter === "All" || l.tag === filter || filter === "Waterfront" && l.tag === "Waterfront");
  return /*#__PURE__*/React.createElement("section", {
    id: "listings",
    style: {
      background: "var(--ink)",
      padding: "104px 56px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "space-between",
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      marginBottom: 14
    }
  }, "Current Representation"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: ".02em",
      color: "#fff",
      fontSize: 52,
      lineHeight: 1,
      margin: 0
    }
  }, "Homes on the Coast")), /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      color: "var(--gold)",
      textDecoration: "none",
      fontWeight: 600,
      fontSize: 15
    }
  }, "View all listings ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrowRight",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 30,
      borderBottom: "1px solid rgba(255,255,255,0.14)",
      marginBottom: 40
    }
  }, FILTERS.map(f => /*#__PURE__*/React.createElement("button", {
    key: f,
    onClick: () => setFilter(f),
    style: {
      border: 0,
      background: "transparent",
      cursor: "pointer",
      fontFamily: "var(--font-sans)",
      fontSize: 15.5,
      fontWeight: 500,
      padding: "0 0 14px",
      position: "relative",
      color: filter === f ? "#fff" : "rgba(255,255,255,0.5)",
      transition: "color .2s"
    }
  }, f, filter === f && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      left: 0,
      right: 0,
      bottom: -1,
      height: 3,
      background: "var(--gold)"
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 30
    }
  }, shown.map(l => /*#__PURE__*/React.createElement(PropertyCard, {
    key: l.id,
    l: l,
    fav: !!faves[l.id],
    onFav: () => setFaves(s => ({
      ...s,
      [l.id]: !s[l.id]
    })),
    onOpen: () => onOpen(l)
  }))));
}
function PropertyCard({
  l,
  fav,
  onFav,
  onOpen
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("article", {
    onClick: onOpen,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      background: "#fff",
      borderRadius: 8,
      overflow: "hidden",
      cursor: "pointer",
      boxShadow: hover ? "var(--shadow-lift)" : "var(--shadow-card)",
      transform: hover ? "translateY(-6px)" : "none",
      transition: "all .3s var(--ease-out)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 232,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      backgroundImage: `url(${l.img})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      transform: hover ? "scale(1.06)" : "scale(1)",
      transition: "transform .5s var(--ease-out)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      left: 14,
      top: 14,
      background: "rgba(39,82,86,0.9)",
      color: "#fff",
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: ".03em",
      padding: "6px 13px",
      borderRadius: 100,
      whiteSpace: "nowrap"
    }
  }, l.tag), /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      onFav();
    },
    style: {
      position: "absolute",
      right: 14,
      top: 14,
      width: 38,
      height: 38,
      borderRadius: "50%",
      border: 0,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "rgba(255,255,255,0.92)",
      color: fav ? "var(--error)" : "var(--fg-3)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "heart",
    size: 18,
    style: {
      fill: fav ? "var(--error)" : "none"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "20px 22px 24px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6,
      color: "var(--fg-muted)",
      fontSize: 13,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "mapPin",
    size: 15
  }), " ", l.area), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontWeight: 600,
      fontSize: 24,
      color: "var(--teal)"
    }
  }, l.price), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 18,
      fontWeight: 600,
      color: "var(--fg-2)",
      margin: "4px 0 16px"
    }
  }, l.name), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 18,
      color: "var(--fg-3)",
      fontSize: 13.5,
      borderTop: "1px solid var(--line)",
      paddingTop: 15
    }
  }, /*#__PURE__*/React.createElement(Spec, {
    icon: "bed",
    v: `${l.bd} BD`
  }), /*#__PURE__*/React.createElement(Spec, {
    icon: "bath",
    v: `${l.ba} BA`
  }), /*#__PURE__*/React.createElement(Spec, {
    icon: "area",
    v: `${l.sf} SF`
  }))));
}
function Spec({
  icon,
  v
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 16,
    style: {
      color: "var(--teal)"
    }
  }), " ", v);
}
window.Listings = Listings;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Listings.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Nav.jsx
try { (() => {
// Nav.jsx — top navigation. Transparent over hero, frosted navy on scroll.
function Nav({
  scrolled,
  onContact
}) {
  const links = ["Listings", "The Advisor", "Approach", "Journal"];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: scrolled ? "16px 56px" : "26px 56px",
      background: scrolled ? "rgba(19,24,27,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.10)" : "1px solid transparent",
      transition: "all .3s var(--ease)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: ".16em",
      fontSize: 19,
      color: "#fff",
      lineHeight: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold)"
    }
  }, "South Florida"), " Advisor"), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      gap: 38,
      alignItems: "center",
      whiteSpace: "nowrap"
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      color: "rgba(255,255,255,0.86)",
      textDecoration: "none",
      fontSize: 14.5,
      fontWeight: 500,
      letterSpacing: ".02em"
    },
    onMouseEnter: e => e.currentTarget.style.color = "var(--gold)",
    onMouseLeave: e => e.currentTarget.style.color = "rgba(255,255,255,0.86)",
    role: "link"
  }, l)), /*#__PURE__*/React.createElement("button", {
    onClick: onContact,
    style: {
      border: "1.5px solid rgba(255,255,255,0.55)",
      background: "transparent",
      color: "#fff",
      fontFamily: "var(--font-sans)",
      fontSize: 14,
      fontWeight: 600,
      padding: "11px 22px",
      borderRadius: 8,
      cursor: "pointer",
      transition: "all .2s var(--ease)",
      whiteSpace: "nowrap"
    },
    onMouseEnter: e => {
      e.currentTarget.style.background = "var(--gold)";
      e.currentTarget.style.borderColor = "var(--gold)";
      e.currentTarget.style.color = "var(--ink)";
    },
    onMouseLeave: e => {
      e.currentTarget.style.background = "transparent";
      e.currentTarget.style.borderColor = "rgba(255,255,255,0.55)";
      e.currentTarget.style.color = "#fff";
    }
  }, "Speak with us")));
}
window.Nav = Nav;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Nav.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/PropertyDetail.jsx
try { (() => {
// PropertyDetail.jsx — full-screen overlay for a selected listing.
function PropertyDetail({
  l,
  onClose
}) {
  const [tab, setTab] = React.useState("Overview");
  const [sent, setSent] = React.useState(false);
  React.useEffect(() => {
    const k = e => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  if (!l) return null;
  const tabs = ["Overview", "Details", "Neighborhood"];
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: "fixed",
      inset: 0,
      zIndex: 100,
      background: "rgba(19,24,27,0.55)",
      backdropFilter: "blur(4px)",
      display: "flex",
      justifyContent: "flex-end"
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      width: 720,
      maxWidth: "94vw",
      height: "100%",
      background: "#fff",
      overflowY: "auto",
      boxShadow: "-30px 0 80px rgba(0,0,0,0.4)",
      animation: "slideIn .35s var(--ease-out)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 360
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      backgroundImage: `url(${l.img})`,
      backgroundSize: "cover",
      backgroundPosition: "center"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "linear-gradient(180deg, rgba(9,44,76,0.35), transparent 40%, rgba(19,24,27,0.55))"
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      position: "absolute",
      right: 22,
      top: 22,
      width: 42,
      height: 42,
      borderRadius: "50%",
      border: 0,
      background: "rgba(255,255,255,0.92)",
      color: "var(--teal)",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 20
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      left: 30,
      top: 26,
      background: "var(--gold)",
      color: "var(--ink)",
      fontSize: 12,
      fontWeight: 600,
      padding: "6px 13px",
      borderRadius: 100
    }
  }, l.tag), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 30,
      bottom: 26,
      color: "#fff"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 7,
      fontSize: 14,
      opacity: .9,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "mapPin",
    size: 16
  }), " ", l.area), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 40,
      margin: 0,
      lineHeight: 1
    }
  }, l.name))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "30px 40px 48px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      paddingBottom: 26,
      borderBottom: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontWeight: 600,
      fontSize: 36,
      color: "var(--teal)"
    }
  }, l.price), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 26,
      color: "var(--fg-3)",
      fontSize: 15
    }
  }, /*#__PURE__*/React.createElement(Spec, {
    icon: "bed",
    v: `${l.bd} Beds`
  }), /*#__PURE__*/React.createElement(Spec, {
    icon: "bath",
    v: `${l.ba} Baths`
  }), /*#__PURE__*/React.createElement(Spec, {
    icon: "area",
    v: `${l.sf} SF`
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 32,
      borderBottom: "1px solid var(--line)",
      margin: "26px 0 24px"
    }
  }, tabs.map(t => /*#__PURE__*/React.createElement("button", {
    key: t,
    onClick: () => setTab(t),
    style: {
      border: 0,
      background: "transparent",
      cursor: "pointer",
      fontSize: 15,
      fontWeight: 500,
      padding: "0 0 13px",
      position: "relative",
      color: tab === t ? "var(--teal)" : "var(--fg-soft)"
    }
  }, t, tab === t && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      left: 0,
      right: 0,
      bottom: -1,
      height: 3,
      background: "var(--teal)"
    }
  })))), tab === "Overview" && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16.5,
      lineHeight: 1.65,
      color: "var(--fg-3)",
      margin: 0
    }
  }, l.blurb, " ", l.blurb), tab === "Details" && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "14px 40px"
    }
  }, [["Year built", "2022"], ["Lot", "0.42 acre"], ["Frontage", "110 ft"], ["Parking", "3-car + lift"], ["HOA", "$2,400 / mo"], ["Taxes", "$92,000 / yr"]].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: "flex",
      justifyContent: "space-between",
      borderBottom: "1px solid var(--line)",
      padding: "10px 0",
      fontSize: 15
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--fg-muted)"
    }
  }, k), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--fg-2)",
      fontWeight: 600
    }
  }, v)))), tab === "Neighborhood" && /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 8,
      overflow: "hidden",
      height: 220,
      position: "relative",
      backgroundImage: "url(../../assets/texture-map.jpg)",
      backgroundSize: "cover",
      backgroundPosition: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#fff"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      background: "var(--teal)",
      padding: "10px 18px",
      borderRadius: 8,
      display: "flex",
      gap: 8,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "mapPin",
    size: 16
  }), " ", l.area, ", Miami-Dade"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 34,
      background: "var(--mist)",
      borderRadius: 10,
      padding: 28
    }
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 14,
      alignItems: "center",
      color: "var(--teal)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: "50%",
      background: "var(--success)",
      color: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 17
    }
  }, "Request received"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "var(--fg-muted)",
      fontSize: 14
    }
  }, "An advisor will reach out within the day."))) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("h4", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 22,
      color: "var(--teal)",
      margin: "0 0 16px"
    }
  }, "Request a private viewing"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 12,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("input", {
    placeholder: "Your name",
    style: fieldS
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "Email",
    style: fieldS
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => setSent(true),
    style: {
      width: "100%",
      background: "var(--teal)",
      color: "#fff",
      border: 0,
      borderRadius: 8,
      fontFamily: "var(--font-sans)",
      fontWeight: 700,
      fontSize: 16,
      padding: 16,
      cursor: "pointer"
    }
  }, "Request a viewing"))))));
}
const fieldS = {
  height: 50,
  border: "1px solid var(--border)",
  borderRadius: 4,
  padding: "0 16px",
  fontFamily: "var(--font-sans)",
  fontSize: 15,
  color: "var(--fg)",
  outline: "none",
  background: "#fff"
};
window.PropertyDetail = PropertyDetail;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/PropertyDetail.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Services.jsx
try { (() => {
// Services.jsx — "How Can I Help You?" — three service cards on the light register.
function SectionHead({
  title,
  sub,
  align = "center",
  light = false
}) {
  const center = align === "center";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: align,
      maxWidth: center ? 720 : "none",
      margin: center ? "0 auto 56px" : "0 0 44px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 1,
      background: "var(--gold)",
      margin: center ? "0 auto 24px" : "0 0 22px"
    }
  }), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      textTransform: "var(--display-case)",
      letterSpacing: ".02em",
      fontSize: 50,
      lineHeight: 1.04,
      margin: 0,
      color: light ? "#fff" : "var(--ink)"
    }
  }, title), sub && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-alt)",
      fontSize: 19,
      color: light ? "rgba(255,255,255,0.6)" : "var(--fg-muted)",
      margin: "18px 0 0",
      letterSpacing: ".01em"
    }
  }, sub));
}
const SERVICES = [{
  icon: "home",
  title: "Buyers",
  body: "Expert representation and exclusive access to premier listings."
}, {
  icon: "dollar",
  title: "Sellers",
  body: "Premium marketing and negotiation to maximize your return."
}, {
  icon: "building",
  title: "Investors",
  body: "Strategic portfolio building in South Florida's top markets."
}];
function Services() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--offwhite, #FAFAFA)",
      padding: "104px 56px"
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    title: "How Can I Help You?",
    sub: "Expert guidance for buyers, sellers, and investors"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 30,
      maxWidth: 1180,
      margin: "0 auto"
    }
  }, SERVICES.map(s => /*#__PURE__*/React.createElement(ServiceCard, {
    key: s.title,
    s: s
  }))));
}
function ServiceCard({
  s
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("article", {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      background: "#fff",
      border: "1px solid var(--line)",
      borderRadius: 8,
      padding: "56px 40px 44px",
      textAlign: "center",
      boxShadow: hover ? "var(--shadow-lift)" : "var(--shadow-card)",
      transform: hover ? "translateY(-4px)" : "none",
      transition: "all .3s var(--ease-out)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "var(--gold)",
      display: "flex",
      justifyContent: "center",
      marginBottom: 26
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: s.icon,
    size: 38,
    stroke: 1.5
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-serif)",
      fontWeight: 600,
      fontSize: 28,
      color: "var(--ink)",
      margin: "0 0 16px"
    }
  }, s.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-alt)",
      fontSize: 16,
      lineHeight: 1.6,
      color: "var(--fg-muted)",
      margin: "0 auto 28px",
      maxWidth: 300
    }
  }, s.body), /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      color: "var(--gold)",
      textDecoration: "none",
      fontSize: 13,
      fontWeight: 600,
      letterSpacing: ".1em",
      textTransform: "uppercase"
    }
  }, "Learn More ", /*#__PURE__*/React.createElement(Icon, {
    name: "chevronRight",
    size: 15
  })));
}
Object.assign(window, {
  Services,
  SectionHead
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Services.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/SiteAdvisor.jsx
try { (() => {
// Advisor.jsx — editorial portrait + bio on the dark register.
function SiteAdvisor() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--ink)",
      color: "#fff",
      padding: "104px 56px",
      position: "relative",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "440px 1fr",
      gap: 72,
      alignItems: "center",
      maxWidth: 1180,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: "-14px -14px 14px 14px",
      border: "1px solid var(--gold)",
      borderRadius: 10
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 520,
      borderRadius: 10,
      backgroundImage: "url(../../assets/advisor-portrait.jpg)",
      backgroundSize: "cover",
      backgroundPosition: "center 12%",
      position: "relative"
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      color: "var(--gold)",
      marginBottom: 22
    }
  }, "The Advisor"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      textTransform: "var(--display-case)",
      letterSpacing: ".02em",
      fontSize: 54,
      lineHeight: 1,
      margin: "0 0 28px"
    }
  }, ADVISOR.name), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-serif)",
      fontStyle: "italic",
      fontSize: 23,
      lineHeight: 1.5,
      color: "rgba(255,255,255,0.92)",
      margin: "0 0 24px",
      maxWidth: 560
    }
  }, "\"", ADVISOR.bio, "\""), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "var(--gold)",
      fontSize: 14,
      letterSpacing: ".04em",
      marginBottom: 40
    }
  }, ADVISOR.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 56
    }
  }, ADVISOR.stats.map(([n, s]) => /*#__PURE__*/React.createElement("div", {
    key: s
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontWeight: 600,
      fontSize: 38,
      color: "#fff",
      lineHeight: 1
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      color: "rgba(255,255,255,0.6)",
      letterSpacing: ".04em",
      marginTop: 8
    }
  }, s)))))));
}
window.SiteAdvisor = SiteAdvisor;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/SiteAdvisor.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/SiteHero.jsx
try { (() => {
// Hero.jsx — full-bleed photography, protection gradient, display headline, search.
function SiteHero({
  onSearch
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: "relative",
      height: "100vh",
      minHeight: 720,
      overflow: "hidden",
      background: "var(--ink)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      backgroundImage: `url(../../assets/estate-banner.jpg)`,
      backgroundSize: "cover",
      backgroundPosition: "center 72%",
      transform: "scale(1.04)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "var(--hero-grad)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-end",
      padding: "0 56px 86px",
      maxWidth: 1100
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      color: "var(--gold)",
      marginBottom: 22
    }
  }, "Private Real Estate Representation"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      textTransform: "var(--display-case)",
      letterSpacing: ".02em",
      color: "#fff",
      fontSize: 86,
      lineHeight: .98,
      margin: 0,
      maxWidth: 900
    }
  }, "The Coast,", /*#__PURE__*/React.createElement("br", null), "Known Intimately"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "rgba(255,255,255,0.88)",
      fontSize: 20,
      lineHeight: 1.5,
      maxWidth: 540,
      marginTop: 24
    }
  }, "We advise a considered few on South Florida's most exceptional waterfront homes."), /*#__PURE__*/React.createElement(SearchBar, {
    onSearch: onSearch
  })));
}
function SearchBar({
  onSearch
}) {
  const [q, setQ] = React.useState("");
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 0,
      marginTop: 38,
      background: "rgba(255,255,255,0.97)",
      borderRadius: 4,
      padding: 8,
      maxWidth: 620,
      boxShadow: "0 18px 50px rgba(0,0,0,0.35)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      flex: 1,
      padding: "0 18px",
      color: "var(--fg-soft)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 20
  }), /*#__PURE__*/React.createElement("input", {
    value: q,
    onChange: e => setQ(e.target.value),
    placeholder: "Search by neighborhood \u2014 Brickell, Coral Gables\u2026",
    style: {
      border: 0,
      outline: "none",
      fontFamily: "var(--font-sans)",
      fontSize: 15.5,
      color: "var(--fg)",
      width: "100%",
      background: "transparent"
    }
  })), /*#__PURE__*/React.createElement("button", {
    onClick: onSearch,
    style: {
      background: "var(--teal)",
      color: "#fff",
      border: 0,
      borderRadius: 4,
      fontFamily: "var(--font-sans)",
      fontWeight: 600,
      fontSize: 15,
      padding: "14px 30px",
      cursor: "pointer"
    }
  }, "Explore homes"));
}
window.SiteHero = SiteHero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/SiteHero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/SiteReach.jsx
try { (() => {
// Reach.jsx — "Our Reach" — national + local luxury advertising marquee on the teal register.
// Publication names reflect the syndication/advertising partners a South FL luxury advisor runs in.
const PRESS = ["HAUTE LIVING", "Robb Report", "MANSION GLOBAL", "duPont REGISTRY", "Ocean Drive", "THE WALL STREET JOURNAL", "Homes & Land", "INTERNATIONAL MLS", "Unique Homes", "MODERN LUXURY", "JamesEdition", "LUXURY PORTFOLIO INT'L", "Architectural Digest"];
function SiteReach() {
  // Duplicate the list so the track can loop seamlessly.
  const loop = [...PRESS, ...PRESS];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--teal)",
      padding: "88px 0 96px",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("style", null, `
        @keyframes reachMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .reach-track { display: flex; gap: 22px; width: max-content; animation: reachMarquee 48s linear infinite; }
        .reach-viewport:hover .reach-track { animation-play-state: paused; }
        .reach-viewport::before, .reach-viewport::after {
          content: ""; position: absolute; top: 0; bottom: 0; width: 120px; z-index: 2; pointer-events: none;
        }
        .reach-viewport::before { left: 0;  background: linear-gradient(90deg, var(--teal), rgba(0,0,0,0)); }
        .reach-viewport::after  { right: 0; background: linear-gradient(270deg, var(--teal), rgba(0,0,0,0)); }
      `), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginBottom: 52
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 1,
      background: "var(--gold)",
      margin: "0 auto 24px"
    }
  }), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-serif)",
      fontWeight: 500,
      fontSize: 44,
      color: "#fff",
      margin: 0
    }
  }, "Our Reach"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      letterSpacing: ".24em",
      textTransform: "uppercase",
      color: "rgba(255,255,255,0.66)",
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16
    }
  }, "National & Local Luxury Advertising"))), /*#__PURE__*/React.createElement("div", {
    className: "reach-viewport",
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "reach-track"
  }, loop.map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flex: "0 0 248px",
      height: 132,
      background: "var(--ink)",
      border: "1px solid rgba(255,255,255,0.12)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "0 24px",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: i % 2 ? "var(--font-serif)" : "var(--font-alt)",
      fontStyle: i % 3 === 2 ? "italic" : "normal",
      fontWeight: i % 2 ? 500 : 700,
      letterSpacing: i % 2 ? ".01em" : ".14em",
      fontSize: i % 2 ? 22 : 17,
      textTransform: i % 2 ? "none" : "uppercase",
      color: "rgba(255,255,255,0.86)"
    }
  }, p))))));
}
window.SiteReach = SiteReach;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/SiteReach.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Stats.jsx
try { (() => {
// Stats.jsx — "By the Numbers" — editorial heading + stat grid + specialization chips.
const STATS = [["9", "Locations", "Across South Florida"], ["11", "Years in Business", "Since 2013"], ["$825M", "Annual Sales Volume", "And Growing"], ["$6B", "Lifetime Sales Volume", "Total Transactions"], ["650", "Properties Represented", "Career to Date"], ["2,000+", "Five-Star Reviews", "Client Satisfaction"]];
const SPECIALTIES = ["Luxury Homes", "New Construction", "Investment Properties", "Waterfront", "Condos"];
function Stats() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--ink)",
      color: "#fff",
      padding: "104px 56px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1.3fr",
      gap: 84,
      maxWidth: 1180,
      margin: "0 auto",
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 1,
      background: "var(--gold)",
      marginBottom: 24
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      marginBottom: 22
    }
  }, "By the Numbers"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      textTransform: "var(--display-case)",
      letterSpacing: ".02em",
      fontSize: 46,
      lineHeight: 1.06,
      margin: "0 0 26px"
    }
  }, "Elevating Your ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold)"
    }
  }, "Real Estate"), " Experience"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-alt)",
      fontSize: 16.5,
      lineHeight: 1.7,
      color: "rgba(255,255,255,0.66)",
      maxWidth: 400,
      margin: "0 0 44px"
    }
  }, "A refined real estate experience across South Florida, combining market knowledge, strategic guidance, and personalized service for buyers, sellers, and investors."), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      fontWeight: 600,
      letterSpacing: ".18em",
      textTransform: "uppercase",
      color: "var(--gold)",
      marginBottom: 18
    }
  }, "Specializations"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 12,
      maxWidth: 440
    }
  }, SPECIALTIES.map(s => /*#__PURE__*/React.createElement("span", {
    key: s,
    style: {
      border: "1px solid rgba(255,255,255,0.18)",
      borderRadius: 4,
      padding: "10px 18px",
      fontFamily: "var(--font-alt)",
      fontSize: 14.5,
      color: "rgba(255,255,255,0.82)"
    }
  }, s)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "0"
    }
  }, STATS.map(([n, label, note], i) => /*#__PURE__*/React.createElement("div", {
    key: label,
    style: {
      padding: "30px 36px",
      borderTop: i > 1 ? "1px solid rgba(255,255,255,0.1)" : "none",
      borderLeft: i % 2 === 1 ? "1px solid rgba(255,255,255,0.1)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontWeight: 600,
      fontSize: 44,
      color: "var(--gold)",
      lineHeight: 1
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      letterSpacing: ".1em",
      textTransform: "uppercase",
      color: "#fff",
      margin: "16px 0 6px"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-alt)",
      fontSize: 14,
      color: "rgba(255,255,255,0.5)"
    }
  }, note))))));
}
window.Stats = Stats;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Stats.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Testimonials.jsx
try { (() => {
// Testimonials.jsx — "Client Stories" — three review cards on the light register.
const STORIES = [{
  quote: "As a first-time luxury home buyer, I was overwhelmed. Miguel guided me through every step, from securing financing to negotiating the best price. His patience and expertise made all the difference.",
  name: "David Rodriguez",
  place: "Fort Lauderdale"
}, {
  quote: "Miguel sold our waterfront property in just 12 days at 5% above asking price. His staging advice and marketing strategy were brilliant. Highly recommend for anyone selling luxury real estate.",
  name: "Jennifer Chen",
  place: "Tarpon River"
}, {
  quote: "Miguel's knowledge of Wynwood Norte was invaluable. He helped us find a pre-construction condo that's already appreciated 20% in value. His connections to developers gave us exclusive access.",
  name: "Sarah & Michael Thompson",
  place: "Wynwood Norte"
}];
function Testimonials() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--offwhite, #FAFAFA)",
      padding: "104px 56px"
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    title: "Client Stories",
    sub: "Real results from real clients"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 30,
      maxWidth: 1180,
      margin: "0 auto 52px"
    }
  }, STORIES.map(s => /*#__PURE__*/React.createElement(StoryCard, {
    key: s.name,
    s: s
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      display: "inline-block",
      border: "1px solid var(--gold)",
      color: "var(--gold)",
      textDecoration: "none",
      fontSize: 13,
      fontWeight: 600,
      letterSpacing: ".12em",
      textTransform: "uppercase",
      padding: "16px 38px",
      borderRadius: 8
    }
  }, "Read More Stories")));
}
function StoryCard({
  s
}) {
  return /*#__PURE__*/React.createElement("article", {
    style: {
      background: "#fff",
      border: "1px solid var(--line)",
      borderRadius: 8,
      padding: "36px 34px 30px",
      boxShadow: "var(--shadow-card)",
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 3,
      color: "var(--gold)",
      marginBottom: 18
    }
  }, [0, 1, 2, 3, 4].map(i => /*#__PURE__*/React.createElement(Icon, {
    key: i,
    name: "star",
    size: 17,
    style: {
      fill: "var(--gold)"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-serif)",
      fontSize: 60,
      lineHeight: .6,
      color: "var(--gold-soft)",
      height: 34
    }
  }, "\u201C"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-serif)",
      fontStyle: "italic",
      fontSize: 18,
      lineHeight: 1.55,
      color: "var(--fg-3)",
      margin: "0 0 28px",
      flex: 1
    }
  }, s.quote), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      borderTop: "1px solid var(--line)",
      paddingTop: 22
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: "50%",
      background: "var(--ink)",
      color: "var(--gold)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 18
    }
  }, s.name[0]), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 15.5,
      color: "var(--ink)"
    }
  }, s.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-alt)",
      fontSize: 13.5,
      color: "var(--fg-muted)"
    }
  }, s.place))));
}
window.Testimonials = Testimonials;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Testimonials.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/data.jsx
try { (() => {
// data.jsx — sample content for the South Florida Advisor site.
const IMG = "../../assets/";
const LISTINGS = [{
  id: 1,
  name: "Bayfront Sky Residence",
  area: "Brickell",
  price: "$8,400,000",
  bd: 5,
  ba: 6,
  sf: "7,200",
  tag: "Just listed",
  img: IMG + "skyline-miami.jpg",
  hero: true,
  blurb: "A full-floor residence above Biscayne Bay with 360° water and city views, private elevator, and a wrapping terrace."
}, {
  id: 2,
  name: "Hibiscus Island Estate",
  area: "Miami Beach",
  price: "$14,900,000",
  bd: 7,
  ba: 8,
  sf: "11,400",
  tag: "Waterfront",
  img: IMG + "estate-banner.jpg",
  blurb: "Gated waterfront estate with 110 ft of frontage, infinity pool, dock for a 60 ft vessel, and a guest house."
}, {
  id: 3,
  name: "Coral Gables Villa",
  area: "Coral Gables",
  price: "$6,250,000",
  bd: 6,
  ba: 7,
  sf: "8,100",
  tag: "Featured",
  img: IMG + "texture-palm.jpg",
  blurb: "Mediterranean villa on a banyan-lined street, fully reimagined interiors, summer kitchen, and a quiet pool garden."
}, {
  id: 4,
  name: "Key Biscayne Beach House",
  area: "Key Biscayne",
  price: "$11,200,000",
  bd: 5,
  ba: 6,
  sf: "6,800",
  tag: "Waterfront",
  img: IMG + "texture-water.jpg",
  blurb: "Beachfront contemporary steps from the sand, floor-to-ceiling glass, and a rooftop lounge facing the Atlantic."
}, {
  id: 5,
  name: "Sunset Islands Retreat",
  area: "Miami Beach",
  price: "$9,750,000",
  bd: 6,
  ba: 7,
  sf: "9,000",
  tag: "New construction",
  img: IMG + "texture-map.jpg",
  blurb: "New-construction waterfront home with double-height living, wellness suite, and bay-facing primary wing."
}, {
  id: 6,
  name: "Edgewater Half-Floor",
  area: "Edgewater",
  price: "$4,900,000",
  bd: 4,
  ba: 5,
  sf: "4,200",
  tag: "Private",
  img: IMG + "skyline-miami.jpg",
  blurb: "Half-floor corner residence with sunrise bay views, chef's kitchen, and access to a private marina."
}];
const FILTERS = ["All", "Waterfront", "Just listed", "New construction", "Private"];
const ADVISOR = {
  name: "Miguel Perez",
  title: "Principal Advisor · Lic. #SL3429871",
  img: IMG + "advisor-portrait.jpg",
  bio: "For fifteen years I've advised a small number of buyers and sellers on South Florida's most considered waterfront homes. The work is quiet, personal, and built on knowing the coast — and the right people on it — intimately.",
  stats: [["$2.1B", "Advised volume"], ["120+", "Closed estates"], ["15 yrs", "On the coast"]]
};
Object.assign(window, {
  LISTINGS,
  FILTERS,
  ADVISOR
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/data.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/tweaks-panel.jsx
try { (() => {
/* BEGIN USAGE */
// tweaks-panel.jsx
// Reusable Tweaks shell + form-control helpers.
// Exports (to window): useTweaks, TweaksPanel, TweakSection, TweakRow, TweakSlider,
//   TweakToggle, TweakRadio, TweakSelect, TweakText, TweakNumber, TweakColor, TweakButton.
//
// Owns the host protocol (listens for __activate_edit_mode / __deactivate_edit_mode,
// posts __edit_mode_available / __edit_mode_set_keys / __edit_mode_dismissed) so
// individual prototypes don't re-roll it. Ships a consistent set of controls so you
// don't hand-draw <input type="range">, segmented radios, steppers, etc.
//
// Usage (in an HTML file that loads React + Babel):
//
//   const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
//     "primaryColor": "#D97757",
//     "palette": ["#D97757", "#29261b", "#f6f4ef"],
//     "fontSize": 16,
//     "density": "regular",
//     "dark": false
//   }/*EDITMODE-END*/;
//
//   function App() {
//     const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
//     return (
//       <div style={{ fontSize: t.fontSize, color: t.primaryColor }}>
//         Hello
//         <TweaksPanel>
//           <TweakSection label="Typography" />
//           <TweakSlider label="Font size" value={t.fontSize} min={10} max={32} unit="px"
//                        onChange={(v) => setTweak('fontSize', v)} />
//           <TweakRadio  label="Density" value={t.density}
//                        options={['compact', 'regular', 'comfy']}
//                        onChange={(v) => setTweak('density', v)} />
//           <TweakSection label="Theme" />
//           <TweakColor  label="Primary" value={t.primaryColor}
//                        options={['#D97757', '#2A6FDB', '#1F8A5B', '#7A5AE0']}
//                        onChange={(v) => setTweak('primaryColor', v)} />
//           <TweakColor  label="Palette" value={t.palette}
//                        options={[['#D97757', '#29261b', '#f6f4ef'],
//                                  ['#475569', '#0f172a', '#f1f5f9']]}
//                        onChange={(v) => setTweak('palette', v)} />
//           <TweakToggle label="Dark mode" value={t.dark}
//                        onChange={(v) => setTweak('dark', v)} />
//         </TweaksPanel>
//       </div>
//     );
//   }
//
// TweakRadio is the segmented control for 2–3 short options (auto-falls-back to
// TweakSelect past ~16/~10 chars per label); reach for TweakSelect directly when
// options are many or long. For color tweaks always curate 3-4 options rather than
// a free picker; an option can also be a whole 2–5 color palette (the stored value
// is the array). The Tweak* controls are a floor, not a ceiling — build custom
// controls inside the panel if a tweak calls for UI they don't cover.
/* END USAGE */
// ─────────────────────────────────────────────────────────────────────────────

const __TWEAKS_STYLE = `
  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:280px;
    max-height:calc(100vh - 32px);display:flex;flex-direction:column;
    transform:scale(var(--dc-inv-zoom,1));transform-origin:bottom right;
    background:rgba(250,249,247,.78);color:#29261b;
    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);
    border:.5px solid rgba(255,255,255,.6);border-radius:14px;
    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);
    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}
  .twk-hd{display:flex;align-items:center;justify-content:space-between;
    padding:10px 8px 10px 14px;cursor:move;user-select:none}
  .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}
  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);
    width:22px;height:22px;border-radius:6px;cursor:default;font-size:13px;line-height:1}
  .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}
  .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;
    overflow-y:auto;overflow-x:hidden;min-height:0;
    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}
  .twk-body::-webkit-scrollbar{width:8px}
  .twk-body::-webkit-scrollbar-track{background:transparent;margin:2px}
  .twk-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:4px;
    border:2px solid transparent;background-clip:content-box}
  .twk-body::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.25);
    border:2px solid transparent;background-clip:content-box}
  .twk-row{display:flex;flex-direction:column;gap:5px}
  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;
    color:rgba(41,38,27,.72)}
  .twk-lbl>span:first-child{font-weight:500}
  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}

  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
    color:rgba(41,38,27,.45);padding:10px 0 0}
  .twk-sect:first-child{padding-top:0}

  .twk-field{appearance:none;box-sizing:border-box;width:100%;min-width:0;height:26px;padding:0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;
    background:rgba(255,255,255,.6);color:inherit;font:inherit;outline:none}
  .twk-field:focus{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.85)}
  select.twk-field{padding-right:22px;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='rgba(0,0,0,.5)' d='M0 0h10L5 6z'/></svg>");
    background-repeat:no-repeat;background-position:right 8px center}

  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;margin:6px 0;
    border-radius:999px;background:rgba(0,0,0,.12);outline:none}
  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;
    width:14px;height:14px;border-radius:50%;background:#fff;
    border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}
  .twk-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;
    background:#fff;border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}

  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;
    background:rgba(0,0,0,.06);user-select:none}
  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;
    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);
    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}
  .twk-seg.dragging .twk-seg-thumb{transition:none}
  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;
    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;
    border-radius:6px;cursor:default;padding:4px 6px;line-height:1.2;
    overflow-wrap:anywhere}

  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;
    background:rgba(0,0,0,.15);transition:background .15s;cursor:default;padding:0}
  .twk-toggle[data-on="1"]{background:#34c759}
  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .twk-toggle[data-on="1"] i{transform:translateX(14px)}

  .twk-num{display:flex;align-items:center;box-sizing:border-box;min-width:0;height:26px;padding:0 0 0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;background:rgba(255,255,255,.6)}
  .twk-num-lbl{font-weight:500;color:rgba(41,38,27,.6);cursor:ew-resize;
    user-select:none;padding-right:8px}
  .twk-num input{flex:1;min-width:0;height:100%;border:0;background:transparent;
    font:inherit;font-variant-numeric:tabular-nums;text-align:right;padding:0 8px 0 0;
    outline:none;color:inherit;-moz-appearance:textfield}
  .twk-num input::-webkit-inner-spin-button,.twk-num input::-webkit-outer-spin-button{
    -webkit-appearance:none;margin:0}
  .twk-num-unit{padding-right:8px;color:rgba(41,38,27,.45)}

  .twk-btn{appearance:none;height:26px;padding:0 12px;border:0;border-radius:7px;
    background:rgba(0,0,0,.78);color:#fff;font:inherit;font-weight:500;cursor:default}
  .twk-btn:hover{background:rgba(0,0,0,.88)}
  .twk-btn.secondary{background:rgba(0,0,0,.06);color:inherit}
  .twk-btn.secondary:hover{background:rgba(0,0,0,.1)}

  .twk-swatch{appearance:none;-webkit-appearance:none;width:56px;height:22px;
    border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:0;cursor:default;
    background:transparent;flex-shrink:0}
  .twk-swatch::-webkit-color-swatch-wrapper{padding:0}
  .twk-swatch::-webkit-color-swatch{border:0;border-radius:5.5px}
  .twk-swatch::-moz-color-swatch{border:0;border-radius:5.5px}

  .twk-chips{display:flex;gap:6px}
  .twk-chip{position:relative;appearance:none;flex:1;min-width:0;height:46px;
    padding:0;border:0;border-radius:6px;overflow:hidden;cursor:default;
    box-shadow:0 0 0 .5px rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.06);
    transition:transform .12s cubic-bezier(.3,.7,.4,1),box-shadow .12s}
  .twk-chip:hover{transform:translateY(-1px);
    box-shadow:0 0 0 .5px rgba(0,0,0,.18),0 4px 10px rgba(0,0,0,.12)}
  .twk-chip[data-on="1"]{box-shadow:0 0 0 1.5px rgba(0,0,0,.85),
    0 2px 6px rgba(0,0,0,.15)}
  .twk-chip>span{position:absolute;top:0;bottom:0;right:0;width:34%;
    display:flex;flex-direction:column;box-shadow:-1px 0 0 rgba(0,0,0,.1)}
  .twk-chip>span>i{flex:1;box-shadow:0 -1px 0 rgba(0,0,0,.1)}
  .twk-chip>span>i:first-child{box-shadow:none}
  .twk-chip svg{position:absolute;top:6px;left:6px;width:13px;height:13px;
    filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
`;

// ── useTweaks ───────────────────────────────────────────────────────────────
// Single source of truth for tweak values. setTweak persists via the host
// (__edit_mode_set_keys → host rewrites the EDITMODE block on disk).
function useTweaks(defaults) {
  const [values, setValues] = React.useState(defaults);
  // Accepts either setTweak('key', value) or setTweak({ key: value, ... }) so a
  // useState-style call doesn't write a "[object Object]" key into the persisted
  // JSON block.
  const setTweak = React.useCallback((keyOrEdits, val) => {
    const edits = typeof keyOrEdits === 'object' && keyOrEdits !== null ? keyOrEdits : {
      [keyOrEdits]: val
    };
    setValues(prev => ({
      ...prev,
      ...edits
    }));
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits
    }, '*');
    // Same-window signal so in-page listeners (deck-stage rail thumbnails)
    // can react — the parent message only reaches the host, not peers.
    window.dispatchEvent(new CustomEvent('tweakchange', {
      detail: edits
    }));
  }, []);
  return [values, setTweak];
}

// ── TweaksPanel ─────────────────────────────────────────────────────────────
// Floating shell. Registers the protocol listener BEFORE announcing
// availability — if the announce ran first, the host's activate could land
// before our handler exists and the toolbar toggle would silently no-op.
// The close button posts __edit_mode_dismissed so the host's toolbar toggle
// flips off in lockstep; the host echoes __deactivate_edit_mode back which
// is what actually hides the panel.
function TweaksPanel({
  title = 'Tweaks',
  children
}) {
  const [open, setOpen] = React.useState(false);
  const dragRef = React.useRef(null);
  const offsetRef = React.useRef({
    x: 16,
    y: 16
  });
  const PAD = 16;
  const clampToViewport = React.useCallback(() => {
    const panel = dragRef.current;
    if (!panel) return;
    const w = panel.offsetWidth,
      h = panel.offsetHeight;
    const maxRight = Math.max(PAD, window.innerWidth - w - PAD);
    const maxBottom = Math.max(PAD, window.innerHeight - h - PAD);
    offsetRef.current = {
      x: Math.min(maxRight, Math.max(PAD, offsetRef.current.x)),
      y: Math.min(maxBottom, Math.max(PAD, offsetRef.current.y))
    };
    panel.style.right = offsetRef.current.x + 'px';
    panel.style.bottom = offsetRef.current.y + 'px';
  }, []);
  React.useEffect(() => {
    if (!open) return;
    clampToViewport();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', clampToViewport);
      return () => window.removeEventListener('resize', clampToViewport);
    }
    const ro = new ResizeObserver(clampToViewport);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, [open, clampToViewport]);
  React.useEffect(() => {
    const onMsg = e => {
      const t = e?.data?.type;
      if (t === '__activate_edit_mode') setOpen(true);else if (t === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({
      type: '__edit_mode_available'
    }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);
  const dismiss = () => {
    setOpen(false);
    window.parent.postMessage({
      type: '__edit_mode_dismissed'
    }, '*');
  };
  const onDragStart = e => {
    const panel = dragRef.current;
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    const sx = e.clientX,
      sy = e.clientY;
    const startRight = window.innerWidth - r.right;
    const startBottom = window.innerHeight - r.bottom;
    const move = ev => {
      offsetRef.current = {
        x: startRight - (ev.clientX - sx),
        y: startBottom - (ev.clientY - sy)
      };
      clampToViewport();
    };
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };
  if (!open) return null;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("style", null, __TWEAKS_STYLE), /*#__PURE__*/React.createElement("div", {
    ref: dragRef,
    className: "twk-panel",
    "data-omelette-chrome": "",
    style: {
      right: offsetRef.current.x,
      bottom: offsetRef.current.y
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-hd",
    onMouseDown: onDragStart
  }, /*#__PURE__*/React.createElement("b", null, title), /*#__PURE__*/React.createElement("button", {
    className: "twk-x",
    "aria-label": "Close tweaks",
    onMouseDown: e => e.stopPropagation(),
    onClick: dismiss
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "twk-body"
  }, children)));
}

// ── Layout helpers ──────────────────────────────────────────────────────────

function TweakSection({
  label,
  children
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "twk-sect"
  }, label), children);
}
function TweakRow({
  label,
  value,
  children,
  inline = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: inline ? 'twk-row twk-row-h' : 'twk-row'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label), value != null && /*#__PURE__*/React.createElement("span", {
    className: "twk-val"
  }, value)), children);
}

// ── Controls ────────────────────────────────────────────────────────────────

function TweakSlider({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label,
    value: `${value}${unit}`
  }, /*#__PURE__*/React.createElement("input", {
    type: "range",
    className: "twk-slider",
    min: min,
    max: max,
    step: step,
    value: value,
    onChange: e => onChange(Number(e.target.value))
  }));
}
function TweakToggle({
  label,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-row twk-row-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "twk-toggle",
    "data-on": value ? '1' : '0',
    role: "switch",
    "aria-checked": !!value,
    onClick: () => onChange(!value)
  }, /*#__PURE__*/React.createElement("i", null)));
}
function TweakRadio({
  label,
  value,
  options,
  onChange
}) {
  const trackRef = React.useRef(null);
  const [dragging, setDragging] = React.useState(false);
  // The active value is read by pointer-move handlers attached for the lifetime
  // of a drag — ref it so a stale closure doesn't fire onChange for every move.
  const valueRef = React.useRef(value);
  valueRef.current = value;

  // Segments wrap mid-word once per-segment width runs out. The track is
  // ~248px (280 panel − 28 body pad − 4 seg pad), each button loses 12px
  // to its own padding, and 11.5px system-ui averages ~6.3px/char — so 2
  // options fit ~16 chars each, 3 fit ~10. Past that (or >3 options), fall
  // back to a dropdown rather than wrap.
  const labelLen = o => String(typeof o === 'object' ? o.label : o).length;
  const maxLen = options.reduce((m, o) => Math.max(m, labelLen(o)), 0);
  const fitsAsSegments = maxLen <= ({
    2: 16,
    3: 10
  }[options.length] ?? 0);
  if (!fitsAsSegments) {
    // <select> emits strings — map back to the original option value so the
    // fallback stays type-preserving (numbers, booleans) like the segment path.
    const resolve = s => {
      const m = options.find(o => String(typeof o === 'object' ? o.value : o) === s);
      return m === undefined ? s : typeof m === 'object' ? m.value : m;
    };
    return /*#__PURE__*/React.createElement(TweakSelect, {
      label: label,
      value: value,
      options: options,
      onChange: s => onChange(resolve(s))
    });
  }
  const opts = options.map(o => typeof o === 'object' ? o : {
    value: o,
    label: o
  });
  const idx = Math.max(0, opts.findIndex(o => o.value === value));
  const n = opts.length;
  const segAt = clientX => {
    const r = trackRef.current.getBoundingClientRect();
    const inner = r.width - 4;
    const i = Math.floor((clientX - r.left - 2) / inner * n);
    return opts[Math.max(0, Math.min(n - 1, i))].value;
  };
  const onPointerDown = e => {
    setDragging(true);
    const v0 = segAt(e.clientX);
    if (v0 !== valueRef.current) onChange(v0);
    const move = ev => {
      if (!trackRef.current) return;
      const v = segAt(ev.clientX);
      if (v !== valueRef.current) onChange(v);
    };
    const up = () => {
      setDragging(false);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    ref: trackRef,
    role: "radiogroup",
    onPointerDown: onPointerDown,
    className: dragging ? 'twk-seg dragging' : 'twk-seg'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-seg-thumb",
    style: {
      left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
      width: `calc((100% - 4px) / ${n})`
    }
  }), opts.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.value,
    type: "button",
    role: "radio",
    "aria-checked": o.value === value
  }, o.label))));
}
function TweakSelect({
  label,
  value,
  options,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("select", {
    className: "twk-field",
    value: value,
    onChange: e => onChange(e.target.value)
  }, options.map(o => {
    const v = typeof o === 'object' ? o.value : o;
    const l = typeof o === 'object' ? o.label : o;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })));
}
function TweakText({
  label,
  value,
  placeholder,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("input", {
    className: "twk-field",
    type: "text",
    value: value,
    placeholder: placeholder,
    onChange: e => onChange(e.target.value)
  }));
}
function TweakNumber({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange
}) {
  const clamp = n => {
    if (min != null && n < min) return min;
    if (max != null && n > max) return max;
    return n;
  };
  const startRef = React.useRef({
    x: 0,
    val: 0
  });
  const onScrubStart = e => {
    e.preventDefault();
    startRef.current = {
      x: e.clientX,
      val: value
    };
    const decimals = (String(step).split('.')[1] || '').length;
    const move = ev => {
      const dx = ev.clientX - startRef.current.x;
      const raw = startRef.current.val + dx * step;
      const snapped = Math.round(raw / step) * step;
      onChange(clamp(Number(snapped.toFixed(decimals))));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-num"
  }, /*#__PURE__*/React.createElement("span", {
    className: "twk-num-lbl",
    onPointerDown: onScrubStart
  }, label), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: value,
    min: min,
    max: max,
    step: step,
    onChange: e => onChange(clamp(Number(e.target.value)))
  }), unit && /*#__PURE__*/React.createElement("span", {
    className: "twk-num-unit"
  }, unit));
}

// Relative-luminance contrast pick — checkmarks drawn over a swatch need to
// read on both #111 and #fafafa without per-option configuration. Hex input
// only (#rgb / #rrggbb); named or rgb()/hsl() colors fall through to "light".
function __twkIsLight(hex) {
  const h = String(hex).replace('#', '');
  const x = h.length === 3 ? h.replace(/./g, c => c + c) : h.padEnd(6, '0');
  const n = parseInt(x.slice(0, 6), 16);
  if (Number.isNaN(n)) return true;
  const r = n >> 16 & 255,
    g = n >> 8 & 255,
    b = n & 255;
  return r * 299 + g * 587 + b * 114 > 148000;
}
const __TwkCheck = ({
  light
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 14 14",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M3 7.2 5.8 10 11 4.2",
  fill: "none",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  stroke: light ? 'rgba(0,0,0,.78)' : '#fff'
}));

// TweakColor — curated color/palette picker. Each option is either a single
// hex string or an array of 1-5 hex strings; the card adapts — a lone color
// renders solid, a palette renders colors[0] as the hero (left ~2/3) with the
// rest stacked in a sharp column on the right. onChange emits the
// option in the shape it was passed (string stays string, array stays array).
// Without options it falls back to the native color input for back-compat.
function TweakColor({
  label,
  value,
  options,
  onChange
}) {
  if (!options || !options.length) {
    return /*#__PURE__*/React.createElement("div", {
      className: "twk-row twk-row-h"
    }, /*#__PURE__*/React.createElement("div", {
      className: "twk-lbl"
    }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("input", {
      type: "color",
      className: "twk-swatch",
      value: value,
      onChange: e => onChange(e.target.value)
    }));
  }
  // Native <input type=color> emits lowercase hex per the HTML spec, so
  // compare case-insensitively. String() guards JSON.stringify(undefined),
  // which returns the primitive undefined (no .toLowerCase).
  const key = o => String(JSON.stringify(o)).toLowerCase();
  const cur = key(value);
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-chips",
    role: "radiogroup"
  }, options.map((o, i) => {
    const colors = Array.isArray(o) ? o : [o];
    const [hero, ...rest] = colors;
    const sup = rest.slice(0, 4);
    const on = key(o) === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      className: "twk-chip",
      role: "radio",
      "aria-checked": on,
      "data-on": on ? '1' : '0',
      "aria-label": colors.join(', '),
      title: colors.join(' · '),
      style: {
        background: hero
      },
      onClick: () => onChange(o)
    }, sup.length > 0 && /*#__PURE__*/React.createElement("span", null, sup.map((c, j) => /*#__PURE__*/React.createElement("i", {
      key: j,
      style: {
        background: c
      }
    }))), on && /*#__PURE__*/React.createElement(__TwkCheck, {
      light: __twkIsLight(hero)
    }));
  })));
}
function TweakButton({
  label,
  onClick,
  secondary = false
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: secondary ? 'twk-btn secondary' : 'twk-btn',
    onClick: onClick
  }, label);
}
Object.assign(window, {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakRow,
  TweakSlider,
  TweakToggle,
  TweakRadio,
  TweakSelect,
  TweakText,
  TweakNumber,
  TweakColor,
  TweakButton
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/tweaks-panel.jsx", error: String((e && e.message) || e) }); }

__ds_ns.ICON_NAMES = __ds_scope.ICON_NAMES;

__ds_ns.Icon = __ds_scope.Icon;

})();
