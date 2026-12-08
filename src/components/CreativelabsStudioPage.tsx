import { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  HardDrive,
  Cpu,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import studioHeroImg from '../assets/projects/creativelabs-studio.jpg';
import retopoTexturedImg from '../assets/studio/retopo-textured-sneaker-chair.png';
import retopoWireframeImg from '../assets/studio/retopo-wireframe-sneaker-chair.png';
import sneakerBeforeAfterImg from '../assets/studio/sneaker-textured-before-after.png';
import sneakerWireframeImg from '../assets/studio/sneaker-wireframe-before-after.png';
import blenderPanelImg from '../assets/studio/panel-full-pipeline.png';

interface CreativelabsStudioPageProps {
  onBackHome: () => void;
}

type ShowcaseViewId = 'studio' | 'retopo-wire' | 'retopo-tex' | 'sneaker-wire' | 'blender-panel';

interface ShowcaseView {
  id: ShowcaseViewId;
  label: string;
  caption: string;
  image: string;
  alt: string;
}

const SHOWCASE_VIEWS: ShowcaseView[] = [
  {
    id: 'studio',
    label: 'Studio Overview',
    caption: 'Local image-to-3D workspace powered by Hunyuan3D-2.1 and Blender retopology on an 8 GB NVIDIA GPU.',
    image: studioHeroImg,
    alt: 'CreativeLabs Studio local 3D AI modeling workspace',
  },
  {
    id: 'retopo-wire',
    label: 'Quad Retopology',
    caption: 'Clean quad topology (top) generated from raw AI triangle meshes (bottom) for sneaker and chair assets.',
    image: retopoWireframeImg,
    alt: 'Quad retopology wireframe comparison on sneaker and chair models',
  },
  {
    id: 'retopo-tex',
    label: 'Baked PBR Output',
    caption: 'Aligned PBR base color, normal, roughness, metallic, and ambient occlusion maps baked onto clean UVs.',
    image: retopoTexturedImg,
    alt: 'Textured quad-retopologized sneaker and chair 3D assets',
  },
  {
    id: 'sneaker-wire',
    label: 'Footwear Detail',
    caption: 'Automatic free-flow vs. sharp-edge remesh selection at 6.5K, 15K, or 30K target triangles.',
    image: sneakerWireframeImg,
    alt: 'Sneaker 3D wireframe before and after optimization',
  },
  {
    id: 'blender-panel',
    label: 'Blender Pipeline',
    caption: 'Bundled AI Asset Finisher Blender add-on and standalone automated export pipeline.',
    image: blenderPanelImg,
    alt: 'AI Asset Finisher Blender optimization panel',
  },
];

const PIPELINE_STEPS = [
  {
    num: '01',
    title: 'Concept & Cleanup',
    summary:
      'Generate product concepts with SDXL Turbo or import your own product photo. Clean backgrounds and edges using the built-in erase/restore pen, curves, and feather controls.',
    meta: 'SDXL Turbo · Local Editor',
  },
  {
    num: '02',
    title: 'Single-Image Shape',
    summary:
      'Convert a product photo into a watertight 3D mesh with Hunyuan3D-2.1 in roughly 2 minutes (fast) or 5 minutes (fine). Floor plates and floating debris are stripped automatically.',
    meta: '~2–5 min · Hunyuan3D-2.1',
  },
  {
    num: '03',
    title: 'PBR Material Paint',
    summary:
      'Synthesize matched base color, roughness, and metallic PBR textures directly on your GPU in around 7 minutes without uploading reference images to external servers.',
    meta: 'Base Color · Roughness · Metallic',
  },
  {
    num: '04',
    title: 'Multi-Photo Projection',
    summary:
      'Drop additional product angles in any order. Each photo is matched to its side, aligned for tilt, perspective, and silhouette, and projected onto the mesh.',
    meta: 'Real Photo Texture Projection',
  },
  {
    num: '05',
    title: 'Quad Retopology & Bake',
    summary:
      'Runs both free-flow and sharp-edge Blender remeshes at 6.5K, 15K, or 30K triangles, picks whichever keeps finer surface detail, and exports GLB + FBX with baked maps.',
    meta: '6.5K / 15K / 30K Tris · GLB + FBX',
  },
  {
    num: '06',
    title: 'Non-Destructive Versions',
    summary:
      'Every milestone—shape, floor removed, textured, and optimized—is saved automatically. Switch versions or undo with Ctrl+Z, and inspect in Solid, Material, Wireframe, or Normal view.',
    meta: 'Ctrl+Z History · Z Pie Menu',
  },
];

const REPO_URL = 'https://github.com/NicoFromCreativeLabs/CreativelabsStudio';
const DIRECT_ZIP_URL = 'https://github.com/NicoFromCreativeLabs/CreativelabsStudio/archive/refs/heads/main.zip';
const ADDON_RELEASES_URL = 'https://github.com/NicoFromCreativeLabs/ai-asset-finisher/releases';
const CLONE_CMD = 'git clone https://github.com/NicoFromCreativeLabs/CreativelabsStudio.git';

export default function CreativelabsStudioPage({ onBackHome }: CreativelabsStudioPageProps) {
  const [activeViewId, setActiveViewId] = useState<ShowcaseViewId>('retopo-wire');
  const [copiedClone, setCopiedClone] = useState(false);
  const [compareMode, setCompareMode] = useState<'textured' | 'wireframe'>('wireframe');

  const activeView = SHOWCASE_VIEWS.find((v) => v.id === activeViewId) || SHOWCASE_VIEWS[0];

  const handleCopyClone = async () => {
    try {
      await navigator.clipboard.writeText(CLONE_CMD);
      setCopiedClone(true);
      setTimeout(() => setCopiedClone(false), 2500);
    } catch {
      setCopiedClone(false);
    }
  };

  return (
    <div className="bg-gallery-white text-brutal-black pt-20">
      {/* Top Breadcrumb Strip */}
      <div className="border-b border-brutal-black px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider hover:text-neon-green transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Back to Portfolio</span>
          </button>
          <div className="flex items-center gap-3 font-mono text-xs text-brutal-black/60 tabular-nums">
            <span>Open-Source Desktop Tool</span>
            <span aria-hidden="true">·</span>
            <span>MIT License</span>
            <span aria-hidden="true">·</span>
            <span>Windows 10/11</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="px-6 py-12 md:py-20 border-b border-brutal-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-brutal-black/60 mb-4">
                CreativeLabs Studio · Free Local Image to 3D
              </p>
              <h1 className="text-5xl sm:text-6xl xl:text-7xl font-display uppercase tracking-tighter leading-[0.9] mb-6 text-balance">
                Free Local 3D AI Modeling On Your Own GPU
              </h1>
              <p className="text-lg md:text-xl font-sans leading-relaxed text-brutal-black/80 max-w-2xl mb-8">
                Turn product photos and prompts into textured, quad-retopologized, game-ready GLB and FBX assets on an 8 GB NVIDIA GPU. Zero cloud uploads, zero subscriptions, and zero credit limits.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-10">
                <a
                  href={DIRECT_ZIP_URL}
                  download
                  className="inline-flex items-center gap-3 bg-neon-green text-white px-7 py-4 font-mono text-sm font-bold uppercase tracking-wider border-2 border-brutal-black hover:bg-brutal-black hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Download size={18} />
                  <span>Download Free for Windows</span>
                </a>
                <a
                  href="#studio-install"
                  className="inline-flex items-center gap-2 px-6 py-4 font-mono text-sm uppercase tracking-wider border-2 border-brutal-black bg-white hover:bg-brutal-black hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Setup Guide</span>
                </a>
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase underline underline-offset-4 hover:text-neon-green transition-colors whitespace-nowrap shrink-0 px-2 py-2"
                >
                  <span>GitHub Source</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-brutal-black/15 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase text-brutal-black/70 tabular-nums">
              <span>$0 Forever (MIT)</span>
              <span aria-hidden="true">·</span>
              <span>8 GB+ NVIDIA VRAM</span>
              <span aria-hidden="true">·</span>
              <span>Hunyuan3D-2.1 + Blender</span>
              <span aria-hidden="true">·</span>
              <span>Offline Inference</span>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="border-2 border-brutal-black bg-brutal-black text-white flex-1 flex flex-col">
              <div className="relative aspect-video w-full overflow-hidden bg-neutral-900">
                <img
                  src={activeView.image}
                  alt={activeView.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 md:p-5 flex flex-col gap-4 border-t border-white/15">
                <div className="flex flex-wrap gap-2">
                  {SHOWCASE_VIEWS.map((view) => {
                    const active = view.id === activeView.id;
                    return (
                      <button
                        key={view.id}
                        type="button"
                        onClick={() => setActiveViewId(view.id)}
                        className={`px-3 py-1.5 font-mono text-xs uppercase tracking-wider border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-neon-green text-white border-neon-green'
                            : 'bg-transparent text-white/80 border-white/25 hover:border-white hover:text-white'
                        }`}
                      >
                        {view.label}
                      </button>
                    );
                  })}
                </div>
                <p className="font-mono text-xs text-white/75 leading-relaxed">
                  {activeView.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quantified Proof Strip */}
      <section className="border-b border-brutal-black bg-neutral-50 px-6 py-10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <p className="font-display text-4xl md:text-5xl uppercase tracking-tight tabular-nums">$0</p>
            <p className="font-mono text-xs uppercase text-brutal-black/65 mt-2">
              Free & open source, no tokens or monthly fees
            </p>
          </div>
          <div>
            <p className="font-display text-4xl md:text-5xl uppercase tracking-tight tabular-nums">8 GB</p>
            <p className="font-mono text-xs uppercase text-brutal-black/65 mt-2">
              Tuned to run locally on laptop NVIDIA GPUs
            </p>
          </div>
          <div>
            <p className="font-display text-4xl md:text-5xl uppercase tracking-tight tabular-nums">2–5 MIN</p>
            <p className="font-mono text-xs uppercase text-brutal-black/65 mt-2">
              Single-image 3D mesh generation time
            </p>
          </div>
          <div>
            <p className="font-display text-4xl md:text-5xl uppercase tracking-tight tabular-nums">6.5K–30K</p>
            <p className="font-mono text-xs uppercase text-brutal-black/65 mt-2">
              Quad triangle budgets for GLB & FBX export
            </p>
          </div>
        </div>
      </section>

      {/* Topology Comparison Proof Section */}
      <section className="px-6 py-16 md:py-24 border-b border-brutal-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-brutal-black/60 mb-3">
                Production Output Verification
              </p>
              <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tighter leading-[0.9] text-balance">
                Raw AI Meshes Turned Into Clean Quads
              </h2>
            </div>
            <div className="inline-flex border border-brutal-black p-1 bg-white self-start">
              <button
                type="button"
                onClick={() => setCompareMode('wireframe')}
                className={`px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  compareMode === 'wireframe'
                    ? 'bg-brutal-black text-white'
                    : 'text-brutal-black hover:bg-neutral-100'
                }`}
              >
                Wireframe Retopology
              </button>
              <button
                type="button"
                onClick={() => setCompareMode('textured')}
                className={`px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  compareMode === 'textured'
                    ? 'bg-brutal-black text-white'
                    : 'text-brutal-black hover:bg-neutral-100'
                }`}
              >
                Textured Bake Result
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 border border-brutal-black overflow-hidden bg-neutral-100 flex flex-col">
              <div className="aspect-video w-full overflow-hidden">
                <img
                  src={compareMode === 'wireframe' ? retopoWireframeImg : sneakerBeforeAfterImg}
                  alt={
                    compareMode === 'wireframe'
                      ? 'Quad retopology wireframe comparison of sneaker and chair models'
                      : 'Textured sneaker asset before and after retopology and PBR map baking'
                  }
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 border-t border-brutal-black bg-white font-mono text-xs text-brutal-black/75">
                {compareMode === 'wireframe'
                  ? 'Top: Clean quad topology with minimal UV seams · Bottom: Dense raw triangle soup from single-image AI output.'
                  : 'Aligned multi-angle product texture projection with baked Normal, Albedo, Roughness, Metallic, and AO maps.'}
              </div>
            </div>

            <div className="lg:col-span-5 border border-brutal-black p-8 flex flex-col justify-between bg-white">
              <div>
                <h3 className="text-2xl md:text-3xl font-display uppercase tracking-tight mb-4">
                  Built First For Product, Footwear & Apparel Teams
                </h3>
                <p className="font-sans text-base leading-relaxed text-brutal-black/75 mb-6">
                  Raw AI geometry is too heavy and messy for games, WebGL viewers, or e-commerce pipelines. CreativeLabs Studio runs an automated Blender optimization stage after generation—testing both free-flow and sharp-edge remeshes and exporting whichever keeps stronger silhouette fidelity.
                </p>
              </div>
              <div className="space-y-4 pt-6 border-t border-brutal-black/15 font-mono text-xs">
                <div className="flex items-start gap-3">
                  <Layers size={16} className="shrink-0 mt-0.5 text-neon-green" />
                  <span>Three triangle targets: 6.5K (mobile/web), 15K (game-ready), and 30K (hero asset)</span>
                </div>
                <div className="flex items-start gap-3">
                  <Cpu size={16} className="shrink-0 mt-0.5 text-neon-green" />
                  <span>Laptop thermal guard waits for hot GPUs to cool and tracks live temperature & speed</span>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheck size={16} className="shrink-0 mt-0.5 text-neon-green" />
                  <span>All source assets stay on your machine—zero external telemetry or server uploads</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Pipeline Breakdown */}
      <section className="px-6 py-16 md:py-24 border-b border-brutal-black">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-14">
            <p className="font-mono text-xs uppercase tracking-widest text-brutal-black/60 mb-3">
              End-to-End Local Workflow
            </p>
            <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tighter leading-[0.9] text-balance">
              Six Stages From Prompt Or Photo To Final GLB
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-brutal-black border border-brutal-black">
            {PIPELINE_STEPS.map((step) => (
              <div key={step.num} className="bg-white p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between mb-5">
                    <span className="font-display text-3xl text-neon-green tabular-nums">{step.num}.</span>
                    <span className="font-mono text-xs text-brutal-black/55 uppercase">{step.meta}</span>
                  </div>
                  <h3 className="font-display text-2xl uppercase tracking-tight mb-3">{step.title}</h3>
                  <p className="font-sans text-sm leading-relaxed text-brutal-black/75">{step.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download & Installation Section */}
      <section id="studio-install" className="px-6 py-16 md:py-24 bg-brutal-black text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-widest text-white/60 mb-4">
              Free Download · Windows 10/11
            </p>
            <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tighter leading-[0.9] mb-6 text-balance">
              Download CreativeLabs Studio Free
            </h2>
            <p className="font-sans text-base md:text-lg leading-relaxed text-white/80 mb-8 max-w-xl">
              Download the complete open-source package directly from GitHub, unzip it, and double-click the Windows installer script. The setup wizard installs missing dependencies and downloads model weights locally.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <a
                href={DIRECT_ZIP_URL}
                download
                className="inline-flex items-center gap-3 bg-neon-green text-white px-7 py-4 font-mono text-sm font-bold uppercase tracking-wider hover:bg-white hover:text-brutal-black transition-colors whitespace-nowrap shrink-0"
              >
                <Download size={18} />
                <span>Download Free (.zip)</span>
              </a>
              <a
                href={ADDON_RELEASES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/30 px-6 py-4 font-mono text-sm uppercase tracking-wider hover:bg-white hover:text-brutal-black transition-colors whitespace-nowrap shrink-0"
              >
                <span>Blender Add-on Only</span>
                <ArrowUpRight size={16} />
              </a>
            </div>

            {/* Copyable Git Clone Bar */}
            <div className="border border-white/25 p-4 bg-white/5 mb-8">
              <div className="flex items-center justify-between gap-4 mb-2">
                <span className="font-mono text-xs uppercase text-white/60">Or clone via Git</span>
                <button
                  type="button"
                  onClick={handleCopyClone}
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase text-white hover:text-neon-green transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedClone ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedClone ? 'Copied' : 'Copy Command'}</span>
                </button>
              </div>
              <code className="block font-mono text-xs sm:text-sm text-white/95 break-all">
                {CLONE_CMD}
              </code>
            </div>

            {/* System Requirements */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/15 pt-6 font-mono text-xs">
              <div className="flex items-start gap-2.5">
                <Cpu size={15} className="shrink-0 mt-0.5 text-neon-green" />
                <div>
                  <p className="text-white font-bold uppercase">GPU</p>
                  <p className="text-white/65">NVIDIA 8 GB+ VRAM</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <HardDrive size={15} className="shrink-0 mt-0.5 text-neon-green" />
                <div>
                  <p className="text-white font-bold uppercase">Storage</p>
                  <p className="text-white/65">~45 GB free disk space</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Layers size={15} className="shrink-0 mt-0.5 text-neon-green" />
                <div>
                  <p className="text-white font-bold uppercase">Runtime</p>
                  <p className="text-white/65">CUDA Toolkit 11.8 + Win 10/11</p>
                </div>
              </div>
            </div>
          </div>

          {/* Install Steps & License Card */}
          <div className="lg:col-span-6 space-y-6">
            <div className="border border-white/20 p-6 md:p-8 bg-white/5">
              <h3 className="font-display text-2xl uppercase tracking-tight mb-6">
                4-Step Windows Installation
              </h3>
              <ol className="space-y-4 font-sans text-sm leading-relaxed text-white/85">
                <li className="flex gap-4">
                  <span className="font-mono text-neon-green font-bold tabular-nums shrink-0">01</span>
                  <span>Download the repository archive above or clone it with Git, then extract it to a drive with ~45 GB free space.</span>
                </li>
                <li className="flex gap-4">
                  <span className="font-mono text-neon-green font-bold tabular-nums shrink-0">02</span>
                  <span>
                    Double-click <code className="font-mono text-white bg-white/10 px-1.5 py-0.5">Install CreativelabsStudio.bat</code> to launch the setup wizard.
                  </span>
                </li>
                <li className="flex gap-4">
                  <span className="font-mono text-neon-green font-bold tabular-nums shrink-0">03</span>
                  <span>
                    Let the wizard install Python 3.10, Git, Visual Studio C++ Build Tools, Blender, and download model weights (~20 GB). Install NVIDIA CUDA Toolkit 11.8 (Development components) using the wizard prompt link.
                  </span>
                </li>
                <li className="flex gap-4">
                  <span className="font-mono text-neon-green font-bold tabular-nums shrink-0">04</span>
                  <span>
                    Launch from the desktop shortcut or <code className="font-mono text-white bg-white/10 px-1.5 py-0.5">CreativelabsStudio.bat</code>. Plug in your laptop and keep vents clear for full GPU clock speed.
                  </span>
                </li>
              </ol>
            </div>

            <div className="border border-white/20 p-6 md:p-8">
              <h3 className="font-mono text-xs uppercase tracking-widest text-white/60 mb-3">
                License & Model Terms
              </h3>
              <p className="font-sans text-xs md:text-sm leading-relaxed text-white/75">
                CreativeLabs Studio source code is MIT licensed, and the included Blender add-on is GPL-3.0-or-later. Pretrained AI model weights are downloaded directly from their respective authors during installation and remain subject to their licenses—note that Tencent Hunyuan3D-2.1 is licensed only for use outside the European Union, the United Kingdom, and South Korea.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section for Search Visibility */}
      <section className="px-6 py-16 md:py-20 bg-gallery-white text-brutal-black">
        <div className="max-w-7xl mx-auto">
          <p className="font-mono text-xs uppercase tracking-widest text-brutal-black/60 mb-3">
            Frequently Asked Questions
          </p>
          <h2 className="text-3xl md:text-5xl font-display uppercase tracking-tighter mb-10 text-balance">
            Technical Requirements & Offline Workflow
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-brutal-black pt-8">
            <div>
              <h3 className="font-display text-xl uppercase mb-2">
                Is CreativeLabs Studio really free to download and run?
              </h3>
              <p className="font-sans text-sm leading-relaxed text-brutal-black/75">
                Yes. CreativeLabs Studio is open-source under the MIT license with zero subscriptions, zero credits, and offline local GPU execution.
              </p>
            </div>
            <div>
              <h3 className="font-display text-xl uppercase mb-2">
                What GPU is required for local 3D AI generation?
              </h3>
              <p className="font-sans text-sm leading-relaxed text-brutal-black/75">
                An NVIDIA GPU with at least 8 GB of VRAM on Windows 10 or 11, CUDA Toolkit 11.8, and roughly 45 GB of free disk space.
              </p>
            </div>
            <div>
              <h3 className="font-display text-xl uppercase mb-2">
                What 3D formats and textures does it export?
              </h3>
              <p className="font-sans text-sm leading-relaxed text-brutal-black/75">
                The built-in Blender retopology pipeline exports clean quad-topology GLB and FBX packages at 6.5K, 15K, or 30K triangles with baked normal, base color, roughness, metallic, and ambient occlusion maps.
              </p>
            </div>
            <div>
              <h3 className="font-display text-xl uppercase mb-2">
                Are my product photos uploaded to any cloud server?
              </h3>
              <p className="font-sans text-sm leading-relaxed text-brutal-black/75">
                No. Concept generation, shape synthesis, PBR texture projection, and Blender optimization all run locally on your own computer.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
