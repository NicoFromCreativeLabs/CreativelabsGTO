import fs from 'fs';

const extracted = [
  {
    "id": "3d-digital-twins",
    "title": "3D Digital Twins Jewelry",
    "description": "High-end 3D modeling and digital twin creation for luxury jewelry brands.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/6a2bb67e-8791-48d1-8e59-24ef366d22c5_carw_16x9x1280.png?h=12c5549f8473fd01ee9d9ecdb19e6a22",
    "url": "https://spitaliernicolas.myportfolio.com/3d-digital-twins-jewelry",
    "tags": ["3D", "Jewelry", "Digital Twin"],
    "date": "2026"
  },
  {
    "id": "jewelry-3d-concept",
    "title": "Jewelry 3D Concept Design",
    "description": "Conceptual design and 3D visualization for avant-garde jewelry collections.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/918eb958-6ebf-4d1e-b723-b8bb888eceb2_carw_16x9x1280.png?h=9ceabc719f12df7b1b30dcb421f81a62",
    "url": "https://spitaliernicolas.myportfolio.com/jewelry-3d-concept-design",
    "tags": ["Design", "3D", "Concept"],
    "date": "2026"
  },
  {
    "id": "velocity-ux-ui",
    "title": "Velocity UX/UI Design",
    "description": "Modern user experience and interface design for high-performance digital products.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/7c8cd241-5a4d-4ac5-9fb7-306bbe59ece0_rwc_0x142x1366x769x1280.jpg?h=3b5486cefbba8fc7c793d963de345cc6",
    "url": "https://spitaliernicolas.myportfolio.com/velocity-ux-ui-dsign",
    "tags": ["UX", "UI", "Product"],
    "date": "2026"
  },
  {
    "id": "balance-ton-squat",
    "title": "Balance Ton Squat Landing Page",
    "description": "High-conversion landing page design for a fitness and lifestyle platform.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/283b3e57-e43f-45cb-85dd-3cc2f22a7827_carw_16x9x1280.gif?h=00e34bc21ed207a3bdd8597abf4d4d68",
    "url": "https://spitaliernicolas.myportfolio.com/balance-ton-squat-landing-page",
    "tags": ["Web", "Landing Page", "UX"],
    "date": "2026"
  },
  {
    "id": "light-show-projects",
    "title": "Light Show Projects",
    "description": "Large-scale light installations and synchronized visual experiences.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/88c509f4-3fd8-479c-b9bc-65a3a59fad4b_carw_16x9x1280.png?h=3b557feeb14c87cec58c4e521144e886",
    "url": "https://spitaliernicolas.myportfolio.com/light-show-projects",
    "tags": ["Installation", "Light", "VFX"],
    "date": "2025"
  },
  {
    "id": "creativelabs-brand",
    "title": "CreativeLabs Brand Guidelines",
    "description": "Comprehensive brand identity and visual language for CreativeLabs.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/91de74f6-082f-4cb7-a0aa-651ffe0305bd_carw_16x9x1280.jpg?h=e491e5f659087265c2bf3efed7b7e09f",
    "url": "https://spitaliernicolas.myportfolio.com/creativelabs-brand-guidelines",
    "tags": ["Branding", "Identity", "Design"],
    "date": "2025"
  },
  {
    "id": "lighting-demo-reel",
    "title": "Lighting Installation Demo Reel",
    "description": "A showcase of immersive lighting installations and creative technology projects.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/bc1e81f6-14ea-414b-aada-fa0dac831b0a_carw_16x9x1280.png?h=19068c33d696a6d08fb300867571a287",
    "url": "https://spitaliernicolas.myportfolio.com/lighting-installation-demo-reel",
    "tags": ["VFX", "Motion", "Installation"],
    "date": "2026"
  },
  {
    "id": "light-installation-concept",
    "title": "Light Installation Concept Design",
    "description": "Conceptual design for immersive light-based architectural installations.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/3b03f809-3031-4038-adf5-0fd0ae9829d8_carw_16x9x1280.png?h=97d293530850cccb36309119b61175d7",
    "url": "https://spitaliernicolas.myportfolio.com/light-installation-concept-design",
    "tags": ["Design", "Light", "Concept"],
    "date": "2026"
  },
  {
    "id": "cartier-ring",
    "title": "Cartier Ring & Design System",
    "description": "3D visualization and design system integration for luxury Cartier products.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/cf343ebf-33b5-46c7-a303-7d1c16c59786_carw_16x9x1280.png?h=3f617f0b4094359e1741565d2bdaadb9",
    "url": "https://spitaliernicolas.myportfolio.com/cartier-ring-and-design-system",
    "tags": ["3D", "Design System", "Luxury"],
    "date": "2026"
  },
  {
    "id": "manada-finance",
    "title": "Manada Finance Branding",
    "description": "Brand identity and product design for a modern fintech platform.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/1d946946-536b-40f9-b461-d29989684d83_carw_16x9x1280.png?h=e56ee72aea4bd7ec6b375cb5d9519d9e",
    "url": "https://spitaliernicolas.myportfolio.com/manada-finance-brand-and-product-design",
    "tags": ["Fintech", "Branding", "Product"],
    "date": "2026"
  },
  {
    "id": "bose-animation",
    "title": "Bose Soundlink Animation",
    "description": "Dynamic 3D animation for Bose Soundlink Revolve speakers.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/9d2fbcd5-9872-4291-b728-4c5cdf3dc6a1_carw_16x9x1280.png?h=49c452854b8626ff85dc645bbf7d76cf",
    "url": "https://spitaliernicolas.myportfolio.com/bose-color-soundlink-revolve-animation",
    "tags": ["Animation", "Product", "3D"],
    "date": "2025"
  },
  {
    "id": "parfum-de-marley",
    "title": "Parfum de Marley Concept",
    "description": "Luxury fragrance visualization and conceptual advertising.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/b9092096-8ebf-4f69-abc4-0ef72874f61a_carw_16x9x1280.png?h=5833469f60e66ea7c9c596e501f6444c",
    "url": "https://spitaliernicolas.myportfolio.com/parfum-de-marley-concept",
    "tags": ["Luxury", "Concept", "3D"],
    "date": "2025"
  },
  {
    "id": "3d-modeling-advertising",
    "title": "3D Modeling Advertising",
    "description": "Commercial 3D modeling for high-impact advertising campaigns.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/a5c5fdf4-6050-40df-bc66-7f5ede8b83fe_carw_16x9x1280.png?h=28aa4f5a6edf1300d59f7ebe104acdec",
    "url": "https://spitaliernicolas.myportfolio.com/3d-modeling-advertizing",
    "tags": ["Advertising", "3D", "Modeling"],
    "date": "2025"
  },
  {
    "id": "eiffel-tower-fooh",
    "title": "Eiffel Tower FOOH",
    "description": "Fake Out Of Home (FOOH) 3D animation featuring the iconic Eiffel Tower.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/26e42999-7834-4a2c-b1fc-177aa1b5e70a_carw_16x9x1280.png?h=d41788a7cc6c9119e9ae3b40808b2c93",
    "url": "https://spitaliernicolas.myportfolio.com/eiffel-tower-fooh",
    "tags": ["VFX", "FOOH", "3D"],
    "date": "2025"
  },
  {
    "id": "telcel-installation",
    "title": "Telcel Physical Installation",
    "description": "Interactive physical installation for Telcel brand activation.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/469a0080-339e-436d-b456-5e524189de72_carw_16x9x1280.jpg?h=7023439e1fc8bbd952aa062f2aa02059",
    "url": "https://spitaliernicolas.myportfolio.com/telcel-physical-installation",
    "tags": ["Installation", "Interactive", "Branding"],
    "date": "2025"
  },
  {
    "id": "ferrari-308gtb",
    "title": "Ferrari 308GTB Animation",
    "description": "Photorealistic 3D animation and rendering of the classic Ferrari 308GTB.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/3f33cf61-11a5-4462-91d4-8bcde3ded035_carw_16x9x1280.png?h=4b8cb95ad2d35d47922c181cd1a70e9c",
    "url": "https://spitaliernicolas.myportfolio.com/ferrari-308gtb-animation",
    "tags": ["Automotive", "3D", "Animation"],
    "date": "2025"
  },
  {
    "id": "creativelabs-logo-reveal",
    "title": "CreativeLabs Logo Reveal",
    "description": "Dynamic motion graphics for the CreativeLabs brand reveal.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/46430cb9-20ea-463a-bb97-73cd498eef9b_carw_16x9x1280.png?h=bb8ed48555f2156ed2923c72741c0b2d",
    "url": "https://spitaliernicolas.myportfolio.com/creativelabs-logo-reveal",
    "tags": ["Motion", "Branding", "Logo"],
    "date": "2025"
  },
  {
    "id": "replica-animations",
    "title": "Replica Logo Animations",
    "description": "Social media animations and motion design for Replica brand.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/8228a752-2fa4-485f-9244-e22800fc3b2c_carw_16x9x1280.png?h=92c5947923d26c4f7d9a93e813d49d1d",
    "url": "https://spitaliernicolas.myportfolio.com/replica-logo-social-media-animations",
    "tags": ["Social Media", "Motion", "Animation"],
    "date": "2025"
  },
  {
    "id": "fruit-ninja-vr",
    "title": "Fruit Ninja VR Experience",
    "description": "Bringing the classic Fruit Ninja experience to life in immersive Virtual Reality.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/33695105-e466-411f-b8e7-e0f56462bfaf_carw_16x9x1280.png?h=2a4e836c28163de8cb8e9dcc1e096ade",
    "url": "https://spitaliernicolas.myportfolio.com/fruit-ninja-vr-bringing-the-slices-to-life",
    "tags": ["VR", "Gaming", "Interactive"],
    "date": "2025"
  },
  {
    "id": "cg-short-film",
    "title": "CG Short Film",
    "description": "A cinematic short film created using advanced CGI techniques.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/e78dcb1c-134e-4add-a39e-b86234a1dd0e_carw_16x9x1280.png?h=9e59f0fd883d5aa76a8d855bd79eacb5",
    "url": "https://spitaliernicolas.myportfolio.com/cg-short-film",
    "tags": ["CGI", "Film", "Animation"],
    "date": "2025"
  },
  {
    "id": "mictlan-videogame",
    "title": "Mictlan VideoGame",
    "description": "Environment design and 3D assets for the Mictlan video game project.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/d5af1092-9afd-4e30-af3a-d131bf6ec716_carw_16x9x1280.png?h=57858c859213a6ca9dac2e65c687fcce",
    "url": "https://spitaliernicolas.myportfolio.com/mictlan-videogame",
    "tags": ["Gaming", "3D", "Environment"],
    "date": "2024"
  },
  {
    "id": "augmented-reality-portfolio",
    "title": "Augmented Reality Portfolio",
    "description": "A collection of AR filters, interactive experiences, and digital overlays.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/f93e4927-450d-4750-b73e-7526f3b87425_carw_16x9x1280.png?h=c2bcb9995e678346e76d48cb8e9e84fd",
    "url": "https://spitaliernicolas.myportfolio.com/augmented-reality-portfolio",
    "tags": ["AR", "Interactive", "Design"],
    "date": "2024"
  },
  {
    "id": "dior-beauty",
    "title": "Dior Beauty Promo",
    "description": "High-end CGI promotional content for Dior Beauty products.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/1d830deb-b7f5-4eb3-a775-aeae2a20fdad_carw_16x9x1280.png?h=d8f54968fe446957940d3372be935a14",
    "url": "https://spitaliernicolas.myportfolio.com/dior-beauty-promo",
    "tags": ["CGI", "Beauty", "Advertising"],
    "date": "2024"
  },
  {
    "id": "logo-animation",
    "title": "Logo Animation",
    "description": "Creative logo animation and motion branding showcase.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/8439fac7-2d70-48d3-b829-c4576874608a_carw_16x9x1280.png?h=ece71ed2cd5592aa35b9f1d63bed127a",
    "url": "https://spitaliernicolas.myportfolio.com/logo-animation",
    "tags": ["Motion", "Branding", "Animation"],
    "date": "2024"
  },
  {
    "id": "cgi-showcase",
    "title": "CGI Showcase",
    "description": "A collection of high-end CGI and visual effects projects.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/942a4f0e-8052-4b69-bb29-af6d3cd4cc6f_carw_16x9x1280.png?h=7816373fc6ef46998b02051d02069bb7",
    "url": "https://spitaliernicolas.myportfolio.com/cgi-showcase",
    "tags": ["CGI", "VFX", "Showcase"],
    "date": "2024"
  },
  {
    "id": "tequila-codigo",
    "title": "Tequila Codigo Concept",
    "description": "CGI advertising concept for Tequila Codigo.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/8597b095-6fa8-450a-9a7c-a880d087b392_carw_16x9x1280.png?h=0b9cad426c6a5f6feb711994573cdf3f",
    "url": "https://spitaliernicolas.myportfolio.com/tequila-codigo-cg-advertizing-concept",
    "tags": ["CGI", "Advertising", "Concept"],
    "date": "2024"
  },
  {
    "id": "aquimero-studio",
    "title": "Aquimero Studio Branding",
    "description": "Branding and product design for Aquimero Studio.",
    "imageUrl": "https://cdn.myportfolio.com/112258d3-499c-49c3-8a86-8c51fa990921/0e24f92c-9d76-4c3a-bc32-6fe1745d4eb6_carw_16x9x1280.png?h=2ce441c4199f7f4938550293c4387476",
    "url": "https://spitaliernicolas.myportfolio.com/aquimero-studio-branding-and-product-design",
    "tags": ["Branding", "Product", "Design"],
    "date": "2024"
  }
];

const content = `import { Project } from "../types";

export const PROJECTS: Project[] = ${JSON.stringify(extracted, null, 2)};
`;

fs.writeFileSync('src/data/projects.ts', content);
