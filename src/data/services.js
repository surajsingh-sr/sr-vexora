
let serial = 0;
const img = (id) => `/images/${++serial}-${id}.jpg`;

const s = (id, name, price, days, short, deliverables) => ({
  id,
  name,
  price,
  days,
  short,
  deliverables,
  image: img(id),
});
export const services = [
  s(
    "logo",
    "Logo Design",
    20,
    "3–5 days",
    "A distinct and memorable logo that represents your brand and works at any size.",
    ["3 concepts", "Vector source files", "PNG and SVG exports", "2 revisions"],
  ),

  s(
    "youtube-thumbnail",
    "YouTube Thumbnail Design",
    5,
    "2 hours",
    "Eye-catching thumbnails designed to attract viewers and increase click-through rates.",
    ["Custom thumbnail design", "High-resolution JPG/PNG", "2 revisions"],
  ),

  s(
    "branding",
    "Brand Identity Design",
    15,
    "10–14 days",
    "A complete visual identity with a consistent logo, colours, typography and brand guidelines.",
    [
      "Logo suite",
      "Colour and typography system",
      "Brand guide PDF",
      "Source files",
    ],
  ),

  s(
    "powerpoint",
    "PowerPoint Presentation Design",
    10,
    "24 hours",
    "Professional and visually engaging presentations that communicate ideas effectively.",
    ["Up to 15 slides", "Editable PPTX file", "PDF export", "Custom layouts"],
  ),

  s(
    "social",
    "Social Media Kit",
    30,
    "2 days",
    "Professional social media graphics and templates that maintain a consistent brand identity.",
    [
      "10 post templates",
      "Story templates",
      "Editable source files",
      "PNG/JPG exports",
    ],
  ),

  s(
    "print",
    "Print Design",
    10,
    "2–4 days",
    "Creative print materials including posters, flyers, brochures and business cards.",
    ["Print-ready PDF", "High-resolution files", "Source file", "2 revisions"],
  ),

  s(
    "poster",
    "Poster Design",
    5,
    "24 hours",
    "Creative and professional posters designed to communicate your message and capture attention.",
    [
      "Custom poster layout",
      "Print-ready files",
      "Social media format",
      "2 revisions",
    ],
  ),

  s(
    "flyer",
    "Flyer Design",
    20,
    "24 hours",
    "Attractive promotional flyers designed to highlight your business, products, events and offers.",
    ["Custom flyer design", "Print-ready PDF", "Digital format", "2 revisions"],
  ),

  s(
    "business-card",
    "Business Card Design",
    5,
    "5 hours",
    "Elegant and professional business cards that create a memorable first impression.",
    [
      "Front and back design",
      "Print-ready PDF",
      "PNG/JPG exports",
      "2 revisions",
    ],
  ),

  s(
    "brochure",
    "Brochure Design",
    10,
    "24 hours",
    "Informative and visually appealing brochures designed to promote your products and services.",
    [
      "Custom layout",
      "Bi-fold or tri-fold design",
      "Print-ready PDF",
      "2 revisions",
    ],
  ),

  s(
    "youtube-banner",
    "YouTube Channel Banner",
    10,
    "24 hours",
    "Professional channel artwork that gives your YouTube brand a unique and recognizable identity.",
    [
      "Custom banner design",
      "YouTube-ready dimensions",
      "High-resolution export",
      "2 revisions",
    ],
  ),

  s(
    "instagram-post",
    "Instagram Post Design",
    5,
    "24 hours",
    "Engaging Instagram graphics designed to improve your brand presence and audience engagement.",
    [
      "Custom post design",
      "Instagram-ready dimensions",
      "PNG/JPG exports",
      "2 revisions",
    ],
  ),

  s(
    "instagram-story",
    "Instagram Story Design",
    20,
    "24 hours",
    "Creative Instagram stories designed to promote your products, services and announcements.",
    [
      "Story design",
      "Instagram-ready dimensions",
      "High-resolution export",
      "2 revisions",
    ],
  ),

  s(
    "resume",
    "Resume & CV Design",
    10,
    "24 hours",
    "Modern and professional resume designs that present your skills and experience clearly.",
    [
      "Professional layout",
      "Editable source file",
      "PDF export",
      "2 revisions",
    ],
  ),

  s(
    "social-media-banner",
    "Social Media Banner Design",
    10,
    "24 hours",
    "Eye-catching banners for Facebook, LinkedIn and other social media platforms.",
    [
      "Custom banner design",
      "Platform-specific dimensions",
      "High-resolution exports",
      "2 revisions",
    ],
  ),

  s(
    "infographic",
    "Infographic Design",
    40,
    "3–4 days",
    "Visually engaging infographics that transform complex information into easy-to-understand graphics.",
    [
      "Custom infographic",
      "Data visualization",
      "High-resolution PDF/PNG",
      "2 revisions",
    ],
  ),

  s(
    "photo-editing",
    "Photo Editing & Retouching",
    20,
    "1–2 days",
    "Professional photo editing and retouching to improve image quality and visual appearance.",
    [
      "Colour correction",
      "Background cleanup",
      "Image retouching",
      "High-resolution export",
    ],
  ),

  s(
    "menu",
    "Restaurant Menu Design",
    30,
    "24 hours",
    "Beautiful and readable restaurant menus designed to showcase food and beverages.",
    [
      "Custom menu layout",
      "Print-ready PDF",
      "Digital menu format",
      "2 revisions",
    ],
  ),

  s(
    "mockup",
    "Product Mockup Design",
    30,
    "2–3 days",
    "Professional product mockups that present your designs in realistic and attractive settings.",
    [
      "Custom mockup design",
      "High-resolution images",
      "PNG/JPG exports",
      "2 revisions",
    ],
  ),

  s(
    "presentation-template",
    "Presentation Template Design",
    20,
    "24 hours",
    "Reusable and professionally designed presentation templates for businesses and professionals.",
    [
      "Custom slide layouts",
      "Editable PPTX",
      "Colour and typography system",
      "PDF preview",
    ],
  ),
];

export const money = (n) => `$${n}`;
