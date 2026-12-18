/* ADD NEW PHOTOS HERE
   1. Put the image in the /images folder (WebP or JPG, ~1600px wide is plenty).
   2. Add one line below. "categories" can be one or more of:
      "sports", "portrait", "events", "lifestyle"
   Newest photos first. Nothing else needs to change. */
window.CATEGORIES = [
  { id: "all",       label: "All" },
  { id: "sports",    label: "Sports" },
  { id: "portrait",  label: "Portrait" },
  { id: "events",    label: "Events" },
  { id: "lifestyle", label: "Lifestyle" }
];

window.PHOTOS = [
  { src: "images/sports-number-6.webp",     w: 853, h: 1137, title: "Number 6",       alt: "Basketball player in a lime number 6 jersey on an outdoor court", categories: ["sports"] },
  { src: "images/sports-court-battle.webp", w: 537, h: 525,  title: "On the court",   alt: "Three players in blue and yellow jerseys battling on an outdoor basketball court", categories: ["sports"] },
  { src: "images/portrait-pink-bloom.webp", w: 535, h: 525,  title: "In Bloom",       alt: "Woman in a white outfit seated on a pink chair against a pink backdrop", categories: ["portrait", "lifestyle"] },
  { src: "images/portrait-library.webp",    w: 535, h: 525,  title: "Between the stacks", alt: "Portrait of a woman leaning on a library bookshelf", categories: ["portrait", "lifestyle"] }
];
