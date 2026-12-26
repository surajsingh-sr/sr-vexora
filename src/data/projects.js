const p = (title, category, desc, file) => ({
  title,
  category,
  desc,
  image: `/projects/${file}.jpg`,
});

export const projects = [
  p("Sample café identity", "Branding", "Logo and packaging system.", "cafe"),
  p("Sample music poster", "Print", "Event poster series.", "poster"),
  p("Sample launch campaign", "Social", "Instagram carousel set.", "launch"),
  p("Sample monogram", "Logo", "Personal wordmark.", "mono"),
  p("Sample menu", "Print", "Restaurant menu layout.", "menu"),
  p("Sample app promo", "Social", "Story templates.", "app"),
];