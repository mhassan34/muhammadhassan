import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BehanceLogo,
  DownloadSimple,
  EnvelopeSimple,
  LinkedinLogo,
  List,
  X,
} from "@phosphor-icons/react";

const base = import.meta.env.BASE_URL;

const projects = [
  {
    id: "umg",
    index: "01",
    short: "UMG",
    eyebrow: "UI / TOOLS",
    title: "Squad-ready UI and online systems",
    description:
      "Invasion is a squad-based multiplayer shooter where I develop connected UMG flows and Epic Online Services features—from sessions and squads to replicated player-facing systems.",
    image: `${base}assets/project-invasion-v3.jpg`,
    alt: "Four-player tactical squad advancing through a multiplayer shooter map with connected HUD and session indicators",
    role: "UMG & Multiplayer Developer",
    tech: "UMG · EOS · C++ · Blueprints",
    href: "#project-archive",
    action: "See full breakdown",
  },
  {
    id: "splat",
    index: "02",
    short: "SPLAT",
    eyebrow: "FLAGSHIP / SPATIAL",
    title: "Real spaces, rebuilt for the web",
    description:
      "DirectSplat automates environment analysis, smart camera planning, GPU capture, reconstruction, optimization, and web-ready Gaussian Splat export inside Unreal Engine.",
    image: `${base}assets/project-splat-v2.png`,
    alt: "Interior progressing from planned camera capture through Gaussian point reconstruction to a finished scene",
    role: "Lead Programmer",
    tech: "UE5 · RDG · GPU Readback",
    href: "#directsplat",
    action: "Read case study",
  },
  {
    id: "multiplayer",
    index: "03",
    short: "MULTIPLAYER",
    eyebrow: "NETWORKED / REAL-TIME",
    title: "Synchronized worlds at scale",
    description:
      "EOS sessions, dedicated-server flows, replication, RPCs, squads, achievements, and synchronized interaction built for browser-delivered Unreal experiences.",
    image: `${base}assets/project-multiplayer-world-edited.png`,
    alt: "Crowd facing a concert stage in a shared Unreal Engine world",
    role: "Multiplayer Developer",
    tech: "EOS · Replication · RPCs",
    href: "#project-archive",
    action: "See full breakdown",
  },
  {
    id: "gameplay-scripting",
    index: "04",
    short: "C++ / BLUEPRINTS",
    eyebrow: "GAMEPLAY / ARCHITECTURE",
    title: "Systems designers can extend",
    description:
      "Hybrid Unreal Engine architecture that puts performance-critical foundations in C++ and exposes clean Blueprint APIs for fast gameplay iteration, interaction, tools, and debugging.",
    image: `${base}assets/project-gameplay-systems-edited.png`,
    alt: "Third-person character testing gameplay interactions in a modular Unreal graybox arena",
    role: "Gameplay Programmer",
    tech: "C++ · Blueprints · Components",
    href: "#expertise",
    action: "Explore expertise",
  },
];

const projectArchive = [
  {
    index: "01",
    title: "Cereal Killer",
    category: "Multiplayer / Gameplay / Windows + Android",
    image: `${base}assets/project-cereal-killer.jpg`,
    alt: "Cereal Killer characters racing through a colorful cereal-themed obstacle course",
    summary:
      "An Unreal Engine 5.6 multiplayer obstacle-racing prototype targeting Android and Windows. It combines fast movement, online parties, synchronized race rules, and playful character customization.",
    details: [
      "Epic Online Services flows for public Quick Play, invite-only friend parties, readiness, synchronized countdowns, race timing, and results.",
      "Server-authoritative C++ gameplay with replicated player state, validated movement actions, session chat, and reusable Blueprint obstacle bases.",
      "Touch-ready controls, cereal-box character skins, Day and Night races, plus a separate replicated Endless Village course-generation experiment.",
    ],
    role: "Gameplay & Multiplayer Development",
    downloads: [
      {
        label: "Android APK",
        href: "https://github.com/mhassan34/CerealKiller-Builds/releases/download/v1.0.0/CerealKiller-Android.apk",
      },
      {
        label: "Windows Build",
        href: "https://github.com/mhassan34/CerealKiller-Builds/releases/download/v1.0.0/CerealKiller-Windows.zip",
      },
    ],
    tech: "UE5.6 · C++ · Blueprints · EOS",
  },
  {
    index: "01",
    title: "Invasion Multiplayer UI",
    category: "UMG / Multiplayer / EOS",
    image: `${base}assets/project-invasion-v4.jpg`,
    alt: "Tactical four-player squad with a production multiplayer HUD and online status indicators",
    images: [
      { src: `${base}assets/project-invasion-v4.jpg`, alt: "Current Invasion multiplayer UI cover showing the squad HUD and online status" },
      { src: `${base}assets/invasion-change-team.jpg`, alt: "Invasion team selection screen over a tactical map" },
      { src: `${base}assets/invasion-credits.jpg`, alt: "Invasion credits screen" },
      { src: `${base}assets/invasion-match-scoreboard.jpg`, alt: "Invasion match scoreboard with player statistics" },
      { src: `${base}assets/invasion-defeat-honors.jpg`, alt: "Invasion defeat screen with post-match honors" },
      { src: `${base}assets/invasion-fireteam-interaction-wheel.jpg`, alt: "Fireteam interaction wheel shown in an Invasion combat zone" },
      { src: `${base}assets/invasion-loadout.jpg`, alt: "Invasion weapon loadout and equipment selection screen" },
      { src: `${base}assets/invasion-operator-customization.jpg`, alt: "Invasion operator customization screen" },
      { src: `${base}assets/invasion-rank-emblem.jpg`, alt: "Invasion rank emblem" },
      { src: `${base}assets/invasion-server-browser.jpg`, alt: "Invasion dedicated server browser" },
      { src: `${base}assets/invasion-settings-audio.jpg`, alt: "Invasion settings screen with audio and background options" },
      { src: `${base}assets/invasion-settings.jpg`, alt: "Invasion gameplay settings screen" },
    ],
    summary:
      "Ongoing UMG and multiplayer development for a squad-based shooter, connecting every player-facing flow to real Epic Online Services and replicated game state.",
    details: [
      "Session creation, discovery, joining, leaving, server browsing, squad formation, and dedicated-server flows through Epic Online Services.",
      "Reusable UMG for settings, key bindings, statistics, training, loadouts, player options, squad status, objectives, and the in-game HUD.",
      "Replicated gameplay state, RPC-driven interactions, achievements, chat, voice, and resilient UI connected to live online state.",
    ],
    links: [
      { label: "invasion.gr", href: "https://invasion.gr/" },
    ],
    role: "UMG & Multiplayer Development",
    tech: "UMG · EOS · C++ · Blueprints",
  },
  {
    index: "03",
    title: "EOS Session & Dedicated Server Framework",
    category: "Multiplayer Architecture · Online Services",
    image: `${base}assets/project-eos-dedicated-server-v3.jpg`,
    alt: "Three tactical squad silhouettes against a restrained red multiplayer key-art background",
    summary:
      "A reusable Unreal Engine online foundation connecting dedicated servers, EOS sessions, replicated gameplay, and player-facing UMG flows.",
    details: [
      "Session creation, discovery, server browsing, joining, leaving, and client transition flows through Epic Online Services.",
      "Dedicated-server architecture with replicated gameplay state and RPC-driven player interactions.",
      "Clear UI and networking boundaries keep menus synchronized with real online state in an Unreal Engine source build.",
    ],
    links: [
      { label: "invasion.gr", href: "https://invasion.gr/" },
    ],
    role: "Multiplayer Development",
    tech: "EOS · Dedicated Servers · Replication · RPCs",
  },
  {
    index: "04",
    title: "The Sleepy Barista",
    category: "2D Gameplay / Cafe Management",
    image: `${base}assets/project-sleepy-barista.png`,
    alt: "The Sleepy Barista title artwork inside a warm pixel-art cafe",
    images: [
      { src: `${base}assets/project-sleepy-barista.png`, alt: "The Sleepy Barista title artwork with a barista behind the cafe counter" },
      { src: `${base}assets/project-sleepy-barista-storage.png`, alt: "Pixel-art cafe storage room with ingredient shelves, supply crates, and a refrigerator" },
    ],
    summary:
      "A cozy 2D top-down coffee-shop management game built in Unreal Engine 5.6 with native C++, Paper2D sprites, flipbook animation, and UMG.",
    details: [
      "Concurrent dine-in and takeaway customer groups with table reservations, separate queue positions, randomized orders, and station-by-station preparation.",
      "Shop and back-room inventory, paid restocking, ingredient consumption, revenue, expenses, and profit tracked through a dedicated management component.",
      "Directional player animation, proximity interactions, adjustable customer flow, and independently editable stations, tables, and gameplay markers.",
    ],
    role: "Gameplay & Systems Development",
    downloads: [
      {
        label: "Android Build",
        href: "https://github.com/mhassan34/CerealKiller-Builds/releases/latest/download/SleepyBarista-Android.apk",
      },
      {
        label: "Windows Build",
        href: "https://github.com/mhassan34/CerealKiller-Builds/releases/latest/download/SleepyBarista-Windows.zip",
      },
    ],
    tech: "UE5.6 · C++ · Paper2D · UMG",
  },
  {
    index: "02",
    title: "DirectSplat",
    category: "Gaussian Splatting / Plugin",
    image: `${base}assets/project-splat-v2.png`,
    alt: "Unreal environment moving through camera capture, Gaussian reconstruction, and final output",
    summary:
      "An Unreal Engine plugin that analyzes a level, plans capture positions, reconstructs Gaussian Splats, produces LODs, and exports practical runtime results.",
    details: [
      "Adaptive grid, ring, boundary, and geometry-aware camera planning with invalid-view rejection.",
      "RDG compute passes, GPU readback, reconstruction, MicroTrainer processing, and resumable long-running jobs.",
      "Voxel and variance-based merging reduced outputs from hundreds of megabytes to tens while preserving useful detail.",
    ],
    links: [
      { label: "unrealtwin.com", href: "https://www.unrealtwin.com/" },
      { label: "moshpit.studio", href: "https://www.moshpit.studio/" },
    ],
    role: "Lead Programmer",
    tech: "UE5 · C++ · RDG · PLY",
  },
  {
    index: "03",
    title: "Multiplayer Concert World",
    category: "Online Systems / Real-Time",
    image: `${base}assets/project-multiplayer-world-v4.jpg`,
    alt: "Crowd facing a concert stage in a shared Unreal Engine world",
    images: [
      { src: `${base}assets/project-multiplayer-world-v4.jpg`, alt: "Multiplayer concert world cover image" },
      { type: "video", src: `${base}assets/project-multiplayer-concert-video.mp4`, poster: `${base}assets/project-multiplayer-world-v4.jpg`, alt: "Video showing the Multiplayer Concert World" },
    ],
    summary:
      "A browser-delivered UE5 concert experience combining synchronized players, high-density crowds, live interaction, and cinematic performance systems.",
    details: [
      "Replicated character widgets, animations, emojis, player interactions, chat, and voice-chat systems.",
      "Epic Online Services and Steam-compatible online flows with Pixel Streaming delivery.",
      "Metahumans, Avaturn characters, motion matching, and Nanite crowd systems built with C++ and Blueprints.",
    ],
    links: [
      { label: "moshpit.live", href: "https://www.moshpit.live/" },
    ],
    role: "Gameplay & Multiplayer",
    tech: "EOS · Pixel Streaming · Replication",
  },
  {
    index: "04",
    title: "C++ / Blueprint Gameplay Systems",
    category: "Gameplay Architecture · Scripting",
    image: `${base}assets/project-gameplay-systems-v4.jpg`,
    alt: "Third-person character testing gameplay interactions in a modular Unreal graybox arena",
    summary:
      "Hybrid gameplay architecture that keeps performance-critical foundations in C++ while exposing clean Blueprint APIs for rapid iteration.",
    details: [
      "Reusable components, subsystems, and Blueprint-callable C++ interfaces shared across production systems.",
      "Gameplay interaction, state, events, validation, and debugging built around clear ownership and data flow.",
      "Designer-friendly extension points reduce engineering bottlenecks without duplicating core logic.",
    ],
    role: "Gameplay Programming",
    tech: "C++ · Blueprints · UE5",
  },
  {
    index: "05",
    title: "AI NPC Systems",
    category: "Behavior Trees · Crowd Interaction",
    image: `${base}assets/project-ai-npcs-v5.jpg`,
    alt: "Illustrative Unreal Blueprint AI controller graph with patrol and movement nodes",
    summary:
      "Smart NPCs that replace lightweight static crowd meshes only when interaction is needed, keeping large social spaces responsive.",
    details: [
      "NPC-to-NPC and player interaction, dialogue, dancing, random movement, and concert-event participation.",
      "Custom Behavior Tree tasks find interactable locations and coordinate movement between activity points.",
      "Designed to bridge optimized ambient crowds with higher-fidelity interactive characters during play.",
    ],
    role: "AI Gameplay",
    tech: "Behavior Trees · Blueprints · C++",
  },
  {
    index: "06",
    title: "Anim to Texture Plugin",
    category: "Nanite HISM · Editor Tools",
    image: `${base}assets/project-anim-texture-v2.jpg`,
    alt: "Concert crowd transformed through animation textures into optimized Nanite instances",
    summary:
      "An updated animation-to-texture plugin created specifically for high-quality Nanite HISM crowds and practical artist workflows.",
    details: [
      "Supports different rotations and animations per mesh while moving animation work away from the game thread.",
      "Simple editor UI for baking animated meshes, assigning data, spawning crowds, and controlling instances.",
      "Material controls make animation switching and playback-speed adjustment accessible without code changes.",
    ],
    role: "Plugin Development",
    tech: "Nanite · HISM · Vertex Animation",
  },
  {
    index: "07",
    title: "Dynamic Media Playback",
    category: "Virtual Production · Blueprints",
    image: `${base}assets/project-dynamic-media-v4.jpg`,
    alt: "Illustrative Unreal Blueprint graph connecting media playback and dynamic material nodes",
    summary:
      "A Blueprint-only runtime media system for changing content on screens, props, LED walls, and backdrops during virtual-production shots.",
    details: [
      "Builds the Media Player, Media Texture, and Dynamic Material Instance entirely at runtime.",
      "Loads video from a file path, binds it to scene materials, and synchronizes playback with camera or scene logic.",
      "Modular enough to duplicate across multiple screens without reimporting assets or editing each shot.",
    ],
    role: "Virtual Production Tools",
    tech: "Blueprints · Media Framework · DMI",
  },
  {
    index: "08",
    title: "Advanced Crowd Manager",
    category: "Optimization · Runtime Systems",
    image: `${base}assets/project-crowd-v5.jpg`,
    alt: "Illustrative HISM mannequin crowd on a plain Unreal editor test level",
    images: [
      { src: `${base}assets/project-crowd-v5.jpg`, alt: "Advanced Crowd Manager cover image" },
      { type: "video", src: `${base}assets/project-crowd-manager-video.mp4`, poster: `${base}assets/project-crowd-v5.jpg`, alt: "Video showing the Unreal Engine crowd manager" },
    ],
    summary:
      "A GPU-oriented crowd system that renders thousands of higher-quality characters while preserving runtime control and player interaction.",
    details: [
      "Nanite HISM meshes and vertex animation reduce CPU cost while maintaining large crowd density.",
      "Runtime density, random animation, clothing, material, speed, and per-instance property controls.",
      "Selected static instances convert to skeletal characters when higher-fidelity player interaction is required.",
    ],
    role: "Crowd Systems",
    tech: "C++ · Nanite · HISM · GPU Animation",
  },
  {
    index: "09",
    title: "Lighting Sequence Tools",
    category: "Concert Systems · Creative Tooling",
    image: `${base}assets/project-lighting-v2.jpg`,
    alt: "Concert stage lighting controlled by an artist-facing sequence editor",
    images: [
      { src: `${base}assets/project-lighting-v2.jpg`, alt: "Lighting sequence tools cover image" },
      { type: "video", src: `${base}assets/project-lighting-sequence-video.mp4`, poster: `${base}assets/project-lighting-v2.jpg`, alt: "Video showing the concert lighting sequence tool" },
    ],
    summary:
      "An artist-facing system for placing concert lights, authoring repeatable lighting sequences, and previewing complex stage behavior.",
    details: [
      "Beam, point, strobe, laser, focus, rotation, random movement, and spread sequence types.",
      "World/local placement, mouse-selected focus targets, orientation, intensity, distance, and music-response controls.",
      "Save, preview, and stop controls let creators iterate on a concert setup without rebuilding gameplay logic.",
    ],
    links: [
      { label: "moshpit.live", href: "https://www.moshpit.live/" },
    ],
    role: "Tools & Gameplay",
    tech: "UMG · Blueprints · Sequencer",
  },
  {
    index: "10",
    title: "Fireworks System",
    category: "Concert Systems · Creative Tooling",
    image: `${base}assets/project-fireworks.jpg`,
    alt: "Three coordinated fireworks cues above a virtual concert stage",
    summary:
      "A reusable concert-fireworks system built for Moshpit Studio, giving creators control over timed launches and coordinated show moments.",
    details: [
      "Reusable firework actors and configurable launch patterns for virtual concert environments.",
      "Sequence-driven timing connects controlled bursts to performance cues alongside the lighting workflow.",
      "Designer-facing controls support rapid placement, preview, and iteration inside Unreal Engine.",
    ],
    links: [
      { label: "moshpit.live", href: "https://www.moshpit.live/" },
    ],
    role: "Tools & Gameplay",
    tech: "Blueprints · VFX · Sequencer",
  },
  {
    index: "12",
    title: "Studio (VR Concert Tool)",
    category: "Virtual Reality / Concert Creator Tools",
    image: `${base}assets/studio-vr-concert-drafts.jpg`,
    alt: "Moshpit Studio VR concert tool showing saved concert drafts",
    images: [
      { src: `${base}assets/studio-vr-concert-drafts.jpg`, alt: "VR concert project library with saved drafts" },
      { src: `${base}assets/studio-vr-concert-recordings.jpg`, alt: "Automated recording selection for a concert session" },
      { src: `${base}assets/studio-vr-concert-playback.jpg`, alt: "Virtual concert playback with venue controls and timeline" },
      { src: `${base}assets/studio-vr-concert-review.jpg`, alt: "Concert release review page with artist credits and finalized media" },
      { src: `${base}assets/studio-vr-concert-published.jpg`, alt: "Published concert confirmation with sharing options" },
      { src: `${base}assets/studio-vr-concert-render.jpg`, alt: "Video rendering options for a recorded VR concert" },
      { src: `${base}assets/studio-vr-concert-venues.jpg`, alt: "VR concert venue browser with selectable environments" },
      { src: `${base}assets/studio-vr-concert-details.jpg`, alt: "Concert project details form with image and performance fields" },
    ],
    summary:
      "Designed and built the creator-facing UI for Moshpit Studio's VR concert tool, supporting venue selection, concert setup, recording, review, video rendering, and publishing.",
    details: [
      "Created clear screens for browsing concert venues, managing drafts, and entering project details.",
      "Built recording, playback, and render controls for virtual concert sessions.",
      "Designed review and publishing flows to help creators finalize concert media.",
    ],
    role: "UI Developer · Moshpit Studio",
    tech: "UI/UX · VR Concerts · Creator Tools",
  },
  {
    index: "11",
    title: "Advanced Motion Matching Setup",
    category: "Animation · IK Retargeting",
    image: `${base}assets/project-motion-matching-v5.jpg`,
    alt: "Skeletal mannequins in three locomotion poses with motion-matching trajectories and bone guides",
    summary:
      "A complete Avaturn character integration with custom IK retargeting, motion-matched locomotion, combat, traversal, and AI movement.",
    details: [
      "Custom IK Rig and UEFN retargeter with goals, full-body solver, rotation correction, and root adjustment.",
      "Animation states for shooting, dance, idle, walk, run, sprint, dash, super jump, and related transitions.",
      "Chooser Tables drive state selection while trace-based traversal calculates obstacles without tagged helper actors.",
    ],
    role: "Character Systems",
    tech: "Motion Matching · IK Rig · Chooser Tables",
  },
  {
    index: "13",
    title: "Unity JohnLemon",
    category: "Early Game Development Study",
    image: `${base}assets/project-unity-johnlemon-v2.jpg`,
    alt: "Stylized yellow protagonist navigating a haunted house while avoiding a ghost patrol",
    summary:
      "An earlier Unity project focused on building a complete playable scene and strengthening core game-development fundamentals.",
    details: [
      "Character-driven exploration inside a composed top-down environment.",
      "Foundational scene logic, triggers, player control, and game-state flow.",
      "Included as a concise record of the development path that preceded production Unreal Engine work.",
    ],
    role: "Gameplay Study",
    tech: "Unity · C# · Scene Logic",
  },
];

const experience = [
  {
    period: "2021 — PRESENT",
    company: "Moshpit Studio",
    role: "Game Developer",
    summary:
      "Production Unreal Engine development for browser-delivered virtual concerts, creator tools, cinematic worlds, and spatial experiences.",
    highlights: [
      "Built gameplay and interaction systems in C++ and Blueprints for large real-time environments.",
      "Delivered multiplayer and Pixel Streaming workflows for browser-accessible concerts and shared worlds.",
      "Created reusable UMG tools, editor utilities, plugins, validation flows, and creator-facing controls.",
      "Optimized Nanite crowds, assets, memory, level streaming, and runtime performance across PC and Android targets.",
      "Developed spatial capture, point-cloud, Gaussian Splat, and AI-assisted cinematic workflows.",
    ],
  },
  {
    period: "2025 — PRESENT",
    company: "Skylla Studio · Greece",
    role: "Multiplayer Developer",
    summary:
      "Multiplayer engineering for Invasion, a modern-warfare team FPS built around tactical combat and dedicated online play.",
    highlights: [
      "Worked from an Unreal Engine source build and designed dedicated-server architecture around Epic Online Services.",
      "Implemented session creation, discovery, joining, leaving, server browsing, and squad flows.",
      "Built replicated gameplay state, RPC-driven interactions, online achievements, and resilient multiplayer UI/UX.",
      "Connected player-facing UMG screens to real session and server state rather than static menu flows.",
    ],
  },
  {
    period: "2019 — 2023",
    company: "Fiverr",
    role: "Level 2 Graphics & Animation Designer",
    summary:
      "Delivered 500+ creator-branding and motion-design projects for gaming and streaming communities.",
  },
];

const expertise = [
  ["Gameplay architecture", "Production systems designed to stay clear across C++ and Blueprints.", ["Reusable components and subsystems", "Blueprint-callable C++ APIs", "Gameplay interaction and state flows"]],
  ["Multiplayer & online", "Authoritative real-time systems from session discovery through moment-to-moment play.", ["Replication and RPC design", "EOS sessions and dedicated servers", "Squads, achievements, chat, and voice"]],
  ["UMG & interface engineering", "Player-facing and creator-facing interfaces connected to real runtime data.", ["Server browsers and filters", "Settings, keybinds, loadouts, and HUD", "Reusable widgets and navigation"]],
  ["Tools & plugins", "Workflows that let artists and designers produce more without engineering bottlenecks.", ["C++ modules and editor utilities", "Blueprint APIs and validation", "Packaging and deployment-ready tooling"]],
  ["Rendering & spatial", "GPU and spatial pipelines for turning complex environments into useful runtime assets.", ["RDG compute and GPU readback", "Gaussian Splat capture and LOD", "Point data, PLY export, and optimization"]],
  ["Performance & delivery", "Profiling and shipping real-time experiences across browsers and constrained devices.", ["Pixel Streaming and web delivery", "Nanite HISM crowds and GPU animation", "Memory, assets, level streaming, PC and Android"]],
];

function Mark() {
  return (
    <a className="mark" href="#intro" aria-label="Muhammad Hassan — home">
      <strong>MH</strong>
      <span>
        Muhammad Hassan
        <small>Unreal Engine Developer</small>
      </span>
    </a>
  );
}

function SectionHeading({ title, note }) {
  return (
    <div className="section-heading">
      <div className="section-heading__title">
        <h2>{title}</h2>
      </div>
      {note ? <p>{note}</p> : null}
    </div>
  );
}

function ProjectImageGallery({ title, images }) {
  const [imageIndex, setImageIndex] = useState(0);
  const gestureRef = useRef(null);
  const move = (direction) => setImageIndex((current) => (current + direction + images.length) % images.length);

  return (
    <div
      className="directsplat-media project-image-gallery"
      role="region"
      aria-label={`${title} image gallery`}
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      onPointerDown={(event) => {
        if (event.target.closest("button, video")) return;
        gestureRef.current = { x: event.clientX, y: event.clientY };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerUp={(event) => {
        const start = gestureRef.current;
        gestureRef.current = null;
        if (!start) return;
        const dx = event.clientX - start.x;
        const dy = event.clientY - start.y;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
      }}
      onPointerCancel={() => { gestureRef.current = null; }}
    >
      {images[imageIndex].type === "video" ? (
        <video
          key={images[imageIndex].src}
          src={images[imageIndex].src}
          poster={images[imageIndex].poster}
          aria-label={images[imageIndex].alt}
          controls
          playsInline
          preload="metadata"
        />
      ) : (
        <img src={images[imageIndex].src} alt={images[imageIndex].alt} loading="lazy" draggable={false} />
      )}
      <div className="directsplat-media__controls">
        <button type="button" onClick={() => move(-1)} aria-label={`Previous ${title} image`}><ArrowLeft size={28} /></button>
        <button type="button" onClick={() => move(1)} aria-label={`Next ${title} image`}><ArrowRight size={28} /></button>
      </div>
    </div>
  );
}

function DirectSplatMedia() {
  const [mediaIndex, setMediaIndex] = useState(0);
  const reducedMotion = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  const videoRef = useRef(null);
  const gestureRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !reducedMotion) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.05 });
    if (reducedMotion) video.pause();
    observer.observe(video);
    return () => observer.disconnect();
  }, [mediaIndex, reducedMotion]);

  const moveMedia = () => setMediaIndex((current) => 1 - current);

  return (
    <div
      className="directsplat-media"
      role="region"
      aria-label="DirectSplat media gallery"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          moveMedia();
        }
      }}
      onPointerDown={(event) => {
        if (event.target.closest("button, video")) return;
        gestureRef.current = { x: event.clientX, y: event.clientY };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerUp={(event) => {
        const start = gestureRef.current;
        gestureRef.current = null;
        if (!start) return;
        const dx = event.clientX - start.x;
        const dy = event.clientY - start.y;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) moveMedia();
      }}
      onPointerCancel={() => { gestureRef.current = null; }}
    >
      {mediaIndex === 0 ? (
        <video
          ref={videoRef}
          src={`${base}assets/directsplat-demo.mp4`}
          poster={`${base}assets/directsplat-demo-poster.jpg`}
          aria-label="DirectSplat demo: snowy exterior, industrial interior, and canal environment"
          autoPlay={!reducedMotion}
          muted
          loop
          playsInline
          preload="metadata"
        />
      ) : (
        <img src={`${base}assets/project-splat-v2.png`} alt="DirectSplat capture-to-point-cloud pipeline" draggable={false} />
      )}
      <div className="directsplat-media__controls">
        <button type="button" onClick={moveMedia} aria-label="Previous DirectSplat media"><ArrowLeft size={28} /></button>
        <button type="button" onClick={moveMedia} aria-label="Next DirectSplat media"><ArrowRight size={28} /></button>
      </div>
    </div>
  );
}

function MainPortfolio() {
  const [activeProject, setActiveProject] = useState(1);
  const [activeSection, setActiveSection] = useState("intro");
  const [menuOpen, setMenuOpen] = useState(false);
  const project = projects[activeProject];

  useEffect(() => {
    const sections = ["intro", "work", "experience", "expertise", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-18% 0px -64%", threshold: [0.05, 0.25, 0.5] },
    );
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  const moveProject = (direction) => {
    setActiveProject((current) => (current + direction + projects.length) % projects.length);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#intro">Skip to content</a>
      <header className="site-header">
        <Mark />
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <List size={22} />}
        </button>
        <nav className={menuOpen ? "primary-nav is-open" : "primary-nav"} aria-label="Primary navigation">
          {[
            ["intro", "Intro"],
            ["work", "Projects"],
            ["experience", "Experience"],
            ["contact", "Contact"],
          ].map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? "is-active" : ""}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
        </nav>
        <a className="button button--accent header-cv" href={`${base}Muhammad-Hassan-CV.pdf`} download>
          Download CV <DownloadSimple size={19} weight="bold" />
        </a>
      </header>

      <main>
        <section className="hero section" id="intro">
          <div className="hero__identity">
            <h1>
              Muhammad
              <br />
              Hassan
            </h1>
            <p className="hero__role">Unreal Engine Developer</p>
            <p className="hero__summary">
              Production gameplay systems, UMG tools, multiplayer, and Gaussian Splat workflows.
            </p>
            <div className="hero__actions">
              <a className="button button--accent" href="mailto:tech34hassan@gmail.com">
                <EnvelopeSimple size={20} weight="bold" /> Email
              </a>
              <a
                className="button button--outline"
                href="https://www.linkedin.com/in/muhammed-hassan34"
                target="_blank"
                rel="noreferrer"
              >
                <LinkedinLogo size={20} weight="fill" /> LinkedIn
              </a>
            </div>
          </div>

          <div className="hero__playground">
            <div className="pixel-developer" aria-label="Pixel-art game developer firing a playful sci-fi blaster">
              <img src={`${base}assets/pixel-developer.png`} alt="" />
              <span className="pixel-developer__flash" aria-hidden="true" />
              <span className="pixel-developer__shot" aria-hidden="true" />
            </div>
            <div className="hero__statement" aria-hidden="true">
              <span>Real projects</span>
              <span>Real worlds</span>
              <span>Built in Unreal</span>
            </div>
          </div>
        </section>

        <section className="work section" id="work">
          <SectionHeading title="Highlights" note="Four standout systems. Fifteen complete breakdowns." />

          <div className="project-showcase">
            <div className="project-tabs" role="tablist" aria-label="Featured projects">
              {projects.map((item, index) => (
                <button
                  key={item.id}
                  className={activeProject === index ? "project-tab is-active" : "project-tab"}
                  role="tab"
                  aria-selected={activeProject === index}
                  aria-controls="project-panel"
                  onClick={() => setActiveProject(index)}
                >
                  <strong>{item.short}</strong>
                </button>
              ))}
            </div>

            <article className="project-panel" id="project-panel" role="tabpanel" key={project.id}>
              <img src={project.image} alt={project.alt} />
              <div className="project-panel__copy">
                <span className="eyebrow">{project.eyebrow}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a
                  className="text-link text-link--light"
                  href={project.href}
                  target={project.href.startsWith("http") ? "_blank" : undefined}
                  rel={project.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  {project.action} <ArrowUpRight size={18} weight="bold" />
                </a>
              </div>
              <div className="project-panel__meta">
                <span>{project.role}</span>
                <span>{project.tech}</span>
              </div>
              <div className="project-controls">
                <button type="button" onClick={() => moveProject(-1)} aria-label="Previous project">
                  <ArrowLeft size={20} />
                </button>
                <button type="button" onClick={() => moveProject(1)} aria-label="Next project">
                  <ArrowRight size={20} />
                </button>
              </div>
            </article>
          </div>

          <div className="project-archive" id="project-archive">
            <div className="project-archive__heading">
              <span className="eyebrow">Project archive</span>
              <h3>Projects</h3>
            </div>

            <div className="project-grid">
              {projectArchive.map((item) => (
                <article className="project-card" key={item.title}>
                  {item.title === "DirectSplat" ? <DirectSplatMedia /> : item.images ? <ProjectImageGallery title={item.title} images={item.images} /> : <img src={item.image} alt={item.alt} loading="lazy" />}
                  <div className="project-card__body">
                    <div className="project-card__meta">
                      <span>{item.category}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                    {item.links?.length > 0 && (
                      <div className="project-card__links" aria-label={`${item.title} links`}>
                        {item.links.map((link, index) => (
                          <a
                            className={`text-link ${index === 0 ? "project-card__link--primary" : "project-card__link--secondary"}`}
                            href={link.href}
                            key={link.href}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {link.label} <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    )}
                    {item.downloads?.length > 0 && (
                      <div className="project-card__downloads" aria-label={`${item.title} downloads`}>
                        {item.downloads.map((download, index) => (
                          <a
                            className={`button ${index === 0 ? "button--accent" : "button--outline"}`}
                            href={download.href}
                            key={download.label}
                          >
                            <DownloadSimple size={16} aria-hidden="true" />
                            {download.label}
                          </a>
                        ))}
                      </div>
                    )}
                    <ul>
                      {item.details.map((detail) => <li key={detail}>{detail}</li>)}
                    </ul>

                    <footer>
                      <span>{item.role}</span>
                      <span>{item.tech}</span>
                    </footer>
                  </div>
                </article>
              ))}
            </div>

            <div className="behance-cta">
              <div>
                <span className="eyebrow">Original project posts</span>
                <p>Prefer the source uploads, process images, and videos?</p>
              </div>
              <a
                className="button button--outline"
                href="https://www.behance.net/muhammed-hassan"
                target="_blank"
                rel="noreferrer"
              >
                View Behance portfolio <BehanceLogo size={19} weight="bold" />
              </a>
            </div>
          </div>
        </section>

        <section className="experience section" id="experience">
          <SectionHeading title="Experience" note="Building for teams, creators, and players." />
          <div className="experience-list">
            {experience.map((item) => (
              <article key={item.company}>
                <span className="eyebrow">{item.period}</span>
                <div>
                  <h3>{item.company}</h3>
                  <p className="experience-role">{item.role}</p>
                </div>
                <div className="experience-copy">
                  <p>{item.summary}</p>
                  {item.highlights ? (
                    <ul>
                      {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="expertise section" id="expertise">
          <SectionHeading title="Core expertise" note="Engine depth with a product mindset." />
          <div className="expertise-grid">
            {expertise.map(([title, description, details]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
                <ul>
                  {details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="contact section" id="contact">
          <div>
            <p className="eyebrow">Available for Unreal Engine roles</p>
            <h2>Let’s build a world<br />that works.</h2>
          </div>
          <div className="contact__actions">
            <a className="contact-link" href="mailto:tech34hassan@gmail.com">
              <span>Email</span>
              <strong>tech34hassan@gmail.com</strong>
              <ArrowUpRight size={24} />
            </a>
            <a
              className="contact-link"
              href="https://www.linkedin.com/in/muhammed-hassan34"
              target="_blank"
              rel="noreferrer"
            >
              <span>LinkedIn</span>
              <strong>muhammed-hassan34</strong>
              <ArrowUpRight size={24} />
            </a>

            <a
              className="contact-link"
              href="https://www.upwork.com/freelancers/~0199e6bef182cf00b6?mp_source=share"
              target="_blank"
              rel="noreferrer"
            >
              <span>Upwork</span>
              <strong>Freelance profile</strong>
              <ArrowUpRight size={24} />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <Mark />
        <p>Unreal Engine systems, built to ship.</p>
        <a href="#intro">Back to top <ArrowUpRight size={16} /></a>
      </footer>
    </>
  );
}

function DirectSplatCaseStudy() {
  const pipeline = [
    ["01", "Analyze", "Read selected level geometry and define the spatial capture volume."],
    ["02", "Plan", "Generate layered, ring, boundary, and geometry-aware camera candidates."],
    ["03", "Capture", "Run GPU capture and readback with stable world-space reconstruction."],
    ["04", "Optimize", "Merge redundant splats while preserving edges and structural detail."],
    ["05", "Deliver", "Export Nerfstudio-compatible PLY data for web and runtime use."],
  ];

  return (
    <div className="case-study">
      <header className="case-header">
        <a className="mark" href="#work">
          <strong>MH</strong>
          <span>
            DirectSplat
            <small>Flagship case study</small>
          </span>
        </a>
        <a className="button button--outline" href="#work">
          <ArrowLeft size={18} /> Back to portfolio
        </a>
      </header>

      <main>
        <section className="case-hero">
          <div className="case-hero__copy">
            <span className="eyebrow">Unreal Engine → Web</span>
            <h1>Direct<br />Splat</h1>
            <p>An automated Gaussian Splatting pipeline built entirely around Unreal Engine production workflows.</p>
            <div className="case-meta">
              <span><small>Role</small>Lead Programmer</span>
              <span><small>Scope</small>End-to-end system</span>
              <span><small>Focus</small>Capture · Optimize · Export</span>
            </div>
          </div>
          <DirectSplatMedia />
        </section>

        <section className="case-section case-overview">
          <span className="eyebrow">Overview</span>
          <h2>One action replaces a fragmented spatial-capture workflow.</h2>
          <div>
            <p>DirectSplat understands an Unreal level, creates useful viewpoints, rejects invalid captures, processes dense spatial data, and produces an optimized result without a manually authored camera path.</p>
            <p>The system was designed for interiors, exteriors, layered scenes, and long-running captures that need to resume reliably after interruption.</p>
          </div>
        </section>

        <section className="case-section">
          <SectionHeading title="From level to splat" note="A complete spatial pipeline." />
          <div className="pipeline-list">
            {pipeline.map(([number, title, copy]) => (
              <article key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="case-section case-contribution">
          <SectionHeading title="Built across the Unreal stack" />
          <div className="contribution-grid">
            <article>
              <span>ENGINE</span>
              <h3>C++ plugin architecture</h3>
              <p>Blueprint-callable systems, editor integration, packaging, logging, profiling, and validation.</p>
            </article>
            <article>
              <span>RENDERING</span>
              <h3>GPU capture pipeline</h3>
              <p>RDG compute passes, GPU readback, and correct camera/world reconstruction.</p>
            </article>
            <article>
              <span>SPATIAL</span>
              <h3>Adaptive camera planning</h3>
              <p>Visibility-aware grid, ring, and geometry-informed sampling with invalid-view rejection.</p>
            </article>
            <article>
              <span>OUTPUT</span>
              <h3>Practical export</h3>
              <p>Nerfstudio-compatible PLY output with voxel and variance-based merging.</p>
            </article>
          </div>
        </section>

        <section className="case-result">
          <span className="eyebrow">Result</span>
          <h2>Hundreds of megabytes reduced to tens—while preserving useful detail.</h2>
          <p>A production-minded capture system built for scale, interruption, and repeatable delivery.</p>
          <a
            className="button button--accent"
            href="https://www.behance.net/gallery/254441691/Gaussian-Splat-Plugin"
            target="_blank"
            rel="noreferrer"
          >
            View project on Behance <ArrowUpRight size={19} weight="bold" />
          </a>
        </section>
      </main>
    </div>
  );
}

export function App() {
  const [isCaseStudy, setIsCaseStudy] = useState(window.location.hash === "#directsplat");

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      const nextIsCaseStudy = hash === "#directsplat";
      setIsCaseStudy(nextIsCaseStudy);

      if (nextIsCaseStudy) {
        window.scrollTo({ top: 0, behavior: "auto" });
        return;
      }

      const targetId = hash.slice(1);
      if (!targetId) return;

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.getElementById(targetId)?.scrollIntoView({ block: "start", behavior: "auto" });
        });
      });
    };
    window.addEventListener("hashchange", handleHash);
    handleHash();
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const page = useMemo(() => (isCaseStudy ? <DirectSplatCaseStudy /> : <MainPortfolio />), [isCaseStudy]);
  return page;
}
