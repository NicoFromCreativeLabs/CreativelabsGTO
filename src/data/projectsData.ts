import { Project } from "../types";

export interface ProjectMeta extends Omit<Project, "imageUrl"> {
  imageFile: string;
}

export const PROJECTS_META: ProjectMeta[] = [
  {
    id: "creativelabs-studio",
    title: "CreativeLabs Studio — Local Image to 3D",
    description: "Desktop application turning product photos and prompts into textured, game-ready 3D assets locally on 8 GB NVIDIA GPUs using Hunyuan3D-2.1 and Blender retopology.",
    imageFile: "creativelabs-studio.jpg",
    url: "https://github.com/NicoFromCreativeLabs/CreativelabsStudio",
    tags: ["3D", "Creative Technology", "AI", "Product"],
    date: "2026"
  },
  {
    id: "ai-asset-finisher",
    title: "AI-3D Finisher — Blender Quad Retopology",
    description: "One-click Blender add-on converting raw AI-generated 3D meshes and photoscans into clean quad topology with baked PBR maps, minimal UV islands, and game-ready GLB/FBX exports.",
    imageFile: "ai-asset-finisher.png",
    url: "https://github.com/NicoFromCreativeLabs/ai-asset-finisher",
    tags: ["3D", "Creative Technology", "AI", "Tooling"],
    date: "2026"
  },
  {
    id: "touchdesigner-glass-shader",
    title: "TouchDesigner Glass & Chrome GLSL Shader",
    description: "Real-time GLSL MAT for TouchDesigner featuring Fresnel reflection, chromatic dispersion, screen-space refraction, thin-film iridescence, and frosted roughness blur.",
    imageFile: "touchdesigner-glass-shader.jpg",
    url: "https://github.com/NicoFromCreativeLabs/touchdesigner-glass-shader",
    tags: ["Creative Technology", "3D", "VFX", "Interactive"],
    date: "2026"
  },
  {
    id: "touchdesigner-bevel-tool",
    title: "TouchDesigner Edge & Vertex Bevel SOP",
    description: "Custom Python Script SOP and packaged .tox component bringing procedural Edge and Vertex Bevel modeling tools to TouchDesigner.",
    imageFile: "touchdesigner-bevel-tool.jpg",
    url: "https://github.com/NicoFromCreativeLabs/touchdesigner-bevel-tool",
    tags: ["Creative Technology", "3D", "Tooling"],
    date: "2026"
  },
  {
    id: "commodityos-logo-social-copy",
    title: "CommodityOS Logo & Social Identity",
    description: "Brand identity system, logo design, and social media creative suite for CommodityOS.",
    imageFile: "commodityos-logo-social-copy.png",
    url: "https://spitaliernicolas.myportfolio.com/commodityos-logo-social-copy",
    tags: ["Branding", "Design", "Product"],
    date: "2026"
  },
  {
    id: "immersive-installations-demo-reel",
    title: "Immersive Installations Demo Reel",
    description: "Cinematic showcase of spatial computing, audiovisual environments, and immersive creative technology installations.",
    imageFile: "immersive-installations-demo-reel.png",
    url: "https://spitaliernicolas.myportfolio.com/immersive-installations-demo-reel",
    tags: ["Installation", "Creative Technology", "Motion", "VFX"],
    date: "2026"
  },
  {
    id: "3d-digital-twins-jewelry",
    title: "3D Digital Twins Jewelry",
    description: "High-end 3D modeling and digital twin creation for luxury jewelry collections.",
    imageFile: "3d-digital-twins-jewelry.png",
    url: "https://spitaliernicolas.myportfolio.com/3d-digital-twins-jewelry",
    tags: ["3D", "Luxury", "Creative Technology", "Product"],
    date: "2026"
  },
  {
    id: "jewelry-3d-concept-design",
    title: "Jewelry 3D Concept Design",
    description: "Conceptual design and avant-garde 3D visualization for bespoke jewelry lines.",
    imageFile: "jewelry-3d-concept-design.png",
    url: "https://spitaliernicolas.myportfolio.com/jewelry-3d-concept-design",
    tags: ["3D", "Concept", "Luxury", "Design"],
    date: "2026"
  },
  {
    id: "velocity-ux-ui-dsign",
    title: "Velocity UX/UI Design",
    description: "High-performance digital product interface, design system, and user experience engineering.",
    imageFile: "velocity-ux-ui-dsign.jpg",
    url: "https://spitaliernicolas.myportfolio.com/velocity-ux-ui-dsign",
    tags: ["UX/UI", "Product", "Design", "Web"],
    date: "2026"
  },
  {
    id: "balance-ton-squat-landing-page",
    title: "Balance Ton Squat Landing Page",
    description: "High-conversion landing page and funnel design for BalanceTonSquat.fr tackling illegal occupation in France.",
    imageFile: "balance-ton-squat-landing-page.gif",
    url: "https://spitaliernicolas.myportfolio.com/balance-ton-squat-landing-page",
    tags: ["Web", "UX/UI", "Design"],
    date: "2026"
  },
  {
    id: "light-show-projects",
    title: "Light Show Projects",
    description: "Large-scale light installations, Mercedes Benz Fashion Week runway visual architecture, and nature mapping.",
    imageFile: "light-show-projects.png",
    url: "https://spitaliernicolas.myportfolio.com/light-show-projects",
    tags: ["Installation", "Creative Technology", "VFX"],
    date: "2025"
  },
  {
    id: "creativelabs-brand-guidelines",
    title: "CreativeLabs Brand Guidelines",
    description: "Comprehensive brand identity system, typographic design, and visual guidelines for CreativeLabs.",
    imageFile: "creativelabs-brand-guidelines.jpg",
    url: "https://spitaliernicolas.myportfolio.com/creativelabs-brand-guidelines",
    tags: ["Branding", "Design"],
    date: "2025"
  },
  {
    id: "lighting-installation-demo-reel",
    title: "Lighting Installation Demo Reel",
    description: "A showcase of synchronized visual experiences, architectural illumination, and creative technology installations.",
    imageFile: "lighting-installation-demo-reel.png",
    url: "https://spitaliernicolas.myportfolio.com/lighting-installation-demo-reel",
    tags: ["Installation", "Creative Technology", "Motion"],
    date: "2026"
  },
  {
    id: "light-installation-concept-design",
    title: "Light Installation Concept Design",
    description: "Spatial and conceptual design for large-scale immersive light-based architectural installations.",
    imageFile: "light-installation-concept-design.png",
    url: "https://spitaliernicolas.myportfolio.com/light-installation-concept-design",
    tags: ["Installation", "Concept", "Creative Technology", "Design"],
    date: "2026"
  },
  {
    id: "cartier-ring-and-design-system",
    title: "Cartier Ring & Design System",
    description: "3D visualization, interactive animation, and design system integration for luxury Cartier products.",
    imageFile: "cartier-ring-and-design-system.png",
    url: "https://spitaliernicolas.myportfolio.com/cartier-ring-and-design-system",
    tags: ["3D", "Luxury", "Motion", "Product"],
    date: "2026"
  },
  {
    id: "manada-finance-brand-and-product-design",
    title: "Manada Finance Brand & Product Design",
    description: "Full-stack product development, UI/UX system, and brand identity for the fintech platform manada.finance.",
    imageFile: "manada-finance-brand-and-product-design.png",
    url: "https://spitaliernicolas.myportfolio.com/manada-finance-brand-and-product-design",
    tags: ["UX/UI", "Branding", "Product", "Web"],
    date: "2026"
  },
  {
    id: "bose-color-soundlink-revolve-animation",
    title: "Bose SoundLink Revolve Animation",
    description: "Dynamic product 3D animation and cinematic visualization for Bose SoundLink Revolve speakers.",
    imageFile: "bose-color-soundlink-revolve-animation.png",
    url: "https://spitaliernicolas.myportfolio.com/bose-color-soundlink-revolve-animation",
    tags: ["3D", "Animation", "Motion", "Product"],
    date: "2025"
  },
  {
    id: "parfum-de-marley-concept",
    title: "Parfum de Marly Concept",
    description: "Creative concept and luxury 3D visualization for Parfums de Marly travel retail campaigns.",
    imageFile: "parfum-de-marley-concept.png",
    url: "https://spitaliernicolas.myportfolio.com/parfum-de-marley-concept",
    tags: ["3D", "Luxury", "Concept", "Advertising"],
    date: "2025"
  },
  {
    id: "3d-modeling-advertizing",
    title: "3D Modeling Advertising",
    description: "Creative digital twin modeling, photorealistic rendering, and social media commercial advertising.",
    imageFile: "3d-modeling-advertizing.png",
    url: "https://spitaliernicolas.myportfolio.com/3d-modeling-advertizing",
    tags: ["3D", "Advertising", "CGI"],
    date: "2025"
  },
  {
    id: "eiffel-tower-fooh",
    title: "Eiffel Tower FOOH",
    description: "Fake Out Of Home (FOOH) 3D visual effects animation set against the iconic Paris landmark.",
    imageFile: "eiffel-tower-fooh.png",
    url: "https://spitaliernicolas.myportfolio.com/eiffel-tower-fooh",
    tags: ["3D", "VFX", "Motion", "Advertising"],
    date: "2025"
  },
  {
    id: "telcel-physical-installation",
    title: "Telcel Physical Installation",
    description: "Interactive digital waterfall at the Mexican Flower Festival reflecting on bandwidth, connectivity, and capacity.",
    imageFile: "telcel-physical-installation.jpg",
    url: "https://spitaliernicolas.myportfolio.com/telcel-physical-installation",
    tags: ["Installation", "Creative Technology", "Interactive"],
    date: "2025"
  },
  {
    id: "ferrari-308gtb-animation",
    title: "Ferrari 308GTB Animation",
    description: "Photorealistic 3D automotive modeling and cinematic rendering of the iconic Ferrari 308 GTB.",
    imageFile: "ferrari-308gtb-animation.png",
    url: "https://spitaliernicolas.myportfolio.com/ferrari-308gtb-animation",
    tags: ["3D", "Animation", "Motion"],
    date: "2025"
  },
  {
    id: "creativelabs-logo-reveal",
    title: "CreativeLabs Logo Reveal",
    description: "Dynamic motion graphics, sound-synchronized animation, and logo reveal for the CreativeLabs brand identity.",
    imageFile: "creativelabs-logo-reveal.png",
    url: "https://spitaliernicolas.myportfolio.com/creativelabs-logo-reveal",
    tags: ["Motion", "Branding", "VFX"],
    date: "2025"
  },
  {
    id: "replica-logo-social-media-animations",
    title: "Replica Social Media Animations",
    description: "Motion design system and social media brand animations for the Replica agency.",
    imageFile: "replica-logo-social-media-animations.png",
    url: "https://spitaliernicolas.myportfolio.com/replica-logo-social-media-animations",
    tags: ["Motion", "Branding", "Design"],
    date: "2025"
  },
  {
    id: "fruit-ninja-vr-bringing-the-slices-to-life",
    title: "Fruit Ninja VR Experience",
    description: "Immersive virtual reality experience bringing tactile 3D fruit slicing mechanics to life.",
    imageFile: "fruit-ninja-vr-bringing-the-slices-to-life.png",
    url: "https://spitaliernicolas.myportfolio.com/fruit-ninja-vr-bringing-the-slices-to-life",
    tags: ["Interactive", "Creative Technology", "3D", "Animation"],
    date: "2025"
  },
  {
    id: "cg-short-film",
    title: "CG Sci-Fi Short Film",
    description: "VFX & CGI sci-fi short film exploring futuristic world-building with camera projection and 3D simulation.",
    imageFile: "cg-short-film.png",
    url: "https://spitaliernicolas.myportfolio.com/cg-short-film",
    tags: ["CGI", "VFX", "3D", "Animation"],
    date: "2025"
  },
  {
    id: "mictlan-videogame",
    title: "Mictlan Video Game",
    description: "3D environment design and digital assets following Quetzalcoatl through the underworld.",
    imageFile: "mictlan-videogame.png",
    url: "https://spitaliernicolas.myportfolio.com/mictlan-videogame",
    tags: ["3D", "Interactive", "Creative Technology"],
    date: "2024"
  },
  {
    id: "augmented-reality-portfolio",
    title: "Augmented Reality Portfolio",
    description: "Interactive AR filters, computer vision digital overlays, and mobile augmented reality experiences.",
    imageFile: "augmented-reality-portfolio.png",
    url: "https://spitaliernicolas.myportfolio.com/augmented-reality-portfolio",
    tags: ["Interactive", "Creative Technology", "3D"],
    date: "2024"
  },
  {
    id: "dior-beauty-promo",
    title: "Dior Beauty Promo",
    description: "High-end CGI promotional content and product visualization for Dior Capture Totale.",
    imageFile: "dior-beauty-promo.png",
    url: "https://spitaliernicolas.myportfolio.com/dior-beauty-promo",
    tags: ["CGI", "Luxury", "Advertising", "3D"],
    date: "2024"
  },
  {
    id: "logo-animation",
    title: "Logo Animation Showcase",
    description: "NSTDesign dynamic motion graphics loop and interactive hero animation reels.",
    imageFile: "logo-animation.png",
    url: "https://spitaliernicolas.myportfolio.com/logo-animation",
    tags: ["Motion", "Branding", "Animation"],
    date: "2024"
  },
  {
    id: "cgi-showcase",
    title: "CGI Showcase",
    description: "Comprehensive reel of advanced CGI simulation, rendering pipelines, and visual effects.",
    imageFile: "cgi-showcase.png",
    url: "https://spitaliernicolas.myportfolio.com/cgi-showcase",
    tags: ["CGI", "3D", "VFX"],
    date: "2024"
  },
  {
    id: "tequila-codigo-cg-advertizing-concept",
    title: "Tequila Código CG Advertising",
    description: "Conceptual CG advertising and 3D liquid simulation visualization for Tequila Código.",
    imageFile: "tequila-codigo-cg-advertizing-concept.png",
    url: "https://spitaliernicolas.myportfolio.com/tequila-codigo-cg-advertizing-concept",
    tags: ["3D", "Advertising", "Luxury", "CGI"],
    date: "2024"
  },
  {
    id: "aquimero-studio-branding-and-product-design",
    title: "Aquimero Studio Branding & Design",
    description: "Full brand development and ceramics product design for Aquimero Studio.",
    imageFile: "aquimero-studio-branding-and-product-design.png",
    url: "https://spitaliernicolas.myportfolio.com/aquimero-studio-branding-and-product-design",
    tags: ["Branding", "Design", "Product"],
    date: "2024"
  }
];
