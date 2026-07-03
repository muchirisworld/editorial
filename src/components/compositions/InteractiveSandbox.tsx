"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import {
	FolderOpen,
	RotateCcw,
	Maximize2,
	ChevronLeft,
	ChevronRight,
	Info,
} from "lucide-react";

// Types
export interface SandboxArtifact {
	id: string;
	title: string;
	type: "sketch" | "render" | "wireframe" | "code";
	image: string;
	meta: string;
	initialX: number;
	initialY: number;
	initialRotate: number;
}

export interface SandboxProject {
	id: string;
	title: string;
	company: string;
	metrics: string;
	description: string;
	artifacts: SandboxArtifact[];
}

const PROJECTS_DATA: SandboxProject[] = [
	{
		id: "email-emily",
		title: "Email Emily",
		company: "Almabase",
		metrics: "+140% Conversions",
		description:
			"AI-powered email campaign pipeline. We designed a modular, block-based composition editor with live compile state metrics.",
		artifacts: [
			{
				id: "emily-sketch",
				title: "Initial Block Editor Blueprint",
				type: "sketch",
				image:
					"https://framerusercontent.com/images/aHaWQYLedKAgFgBVDIsYTikxfWQ.png",
				meta: "Graph Draft v1.2 • 2026",
				initialX: -120,
				initialY: -40,
				initialRotate: -8,
			},
			{
				id: "emily-render",
				title: "Modular Grid Composition",
				type: "render",
				image:
					"https://framerusercontent.com/images/Yd7bmlYMlhNPdvDcvqQ1BuekW5E.png",
				meta: "High-Fi Render • Figma System",
				initialX: 60,
				initialY: -80,
				initialRotate: 6,
			},
			{
				id: "emily-wireframe",
				title: "Compiler Pipeline Interface",
				type: "wireframe",
				image:
					"https://framerusercontent.com/images/d1COvSSaVB9z7CfFXmAuXPIKvY.png",
				meta: "User Flow Blueprint • Figma Draft",
				initialX: -40,
				initialY: 80,
				initialRotate: 12,
			},
		],
	},
	{
		id: "admin-navigation",
		title: "Enterprise Navigation",
		company: "SaaS Redesign",
		metrics: "4.2s Saved per Workflow",
		description:
			"Re-architecting global navigation paths for complex B2B enterprise dashboards, emphasizing key stroke-efficiency and layout density.",
		artifacts: [
			{
				id: "nav-sketch",
				title: "Hierarchical Architecture Map",
				type: "sketch",
				image:
					"https://framerusercontent.com/images/RskGZ8KzPHa6mSiQWTwdknvy5Ok.jpg",
				meta: "Graph Concept • Pencil Draft",
				initialX: -90,
				initialY: -60,
				initialRotate: -5,
			},
			{
				id: "nav-render",
				title: "High-Fi Desktop Side Dock",
				type: "render",
				image:
					"https://framerusercontent.com/images/sWMyVYc484NZIMEFt8UcJyUZo.png",
				meta: "Final Mockup • Component Code",
				initialX: 80,
				initialY: -40,
				initialRotate: 8,
			},
			{
				id: "nav-wireframe",
				title: "Grid Skeleton & Safe Zones",
				type: "wireframe",
				image:
					"https://framerusercontent.com/images/jjkrMnAbsXvhA8btzWmFDfTVL6I.png",
				meta: "Layout Blueprint • CSS Grid Tokens",
				initialX: -10,
				initialY: 90,
				initialRotate: -10,
			},
		],
	},
];

export function InteractiveSandbox() {
	const [activeProjectIdx, setActiveProjectIdx] = useState(0);
	const [selectedArtifact, setSelectedArtifact] =
		useState<SandboxArtifact | null>(null);
	const [desktopFilter, setDesktopFilter] = useState<
		"all" | "sketch" | "render" | "wireframe"
	>("all");
	const [scatterKey, setScatterKey] = useState(0); // Trigger re-scatters

	const deskRef = useRef<HTMLDivElement>(null);
	const currentProject = PROJECTS_DATA[activeProjectIdx];

	// Regroup/scatter artifacts
	const handleScatterReset = () => {
		setScatterKey((prev) => prev + 1);
	};

	const nextProject = () => {
		setActiveProjectIdx((prev) => (prev + 1) % PROJECTS_DATA.length);
		handleScatterReset();
	};

	const prevProject = () => {
		setActiveProjectIdx(
			(prev) => (prev - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length,
		);
		handleScatterReset();
	};

	const filteredArtifacts = currentProject.artifacts.filter(
		(art) => desktopFilter === "all" || art.type === desktopFilter,
	);

	return (
		<div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#111111] text-[#f1f1f1] rounded-2xl overflow-hidden shadow-2xl p-6 md:p-8 relative">
			{/* Background radial atmosphere */}
			<div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

			{/* Left Column: Case Narrative Anchor (35% equivalent) */}
			<div className="lg:col-span-4 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10 pb-6 lg:pb-0 lg:pr-8">
				{/* Workspace Title & Instructions */}
				<div>
					<div className="flex items-center gap-2 mb-4">
						<span className="relative flex h-2.5 w-2.5">
							<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
							<span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
						</span>
						<span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 font-body">
							Interactive Sandbox
						</span>
					</div>

					<h3 className="text-2xl font-semibold font-heading tracking-tight text-white">
						Workspace Desk
					</h3>
					<p className="text-xs text-neutral-400 mt-2 leading-relaxed">
						Past project assets scattered as physical artifacts on an open
						desktop. Grab, drag, stack, or double-click items to reveal details.
					</p>
				</div>

				{/* Narrative Carousel Cards block */}
				<div className="my-8 py-6 border-y border-white/10 relative">
					<AnimatePresence mode="wait">
						<motion.div
							key={currentProject.id}
							initial={{ opacity: 0, x: -20 }}
							animate={{ opacity: 1, x: 0 }}
							exit={{ opacity: 0, x: 20 }}
							transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
							className="flex flex-col gap-4"
						>
							<div className="flex justify-between items-baseline">
								<span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 font-body">
									{currentProject.company}
								</span>
								<span className="text-xs font-serif italic text-emerald-400 font-semibold px-2 py-0.5 rounded-full bg-emerald-400/10 border border-emerald-400/20">
									{currentProject.metrics}
								</span>
							</div>

							<h4 className="text-xl font-semibold font-heading text-white tracking-tight">
								{currentProject.title}
							</h4>

							<p className="text-xs text-neutral-400 leading-relaxed font-body">
								{currentProject.description}
							</p>
						</motion.div>
					</AnimatePresence>

					{/* Carousel Controls */}
					<div className="flex gap-2 items-center mt-6">
						<button
							onClick={prevProject}
							className="p-1.5 rounded-lg border border-white/10 hover:border-white/30 text-white bg-white/5 cursor-pointer"
							type="button"
						>
							<ChevronLeft className="w-4 h-4" />
						</button>
						<span className="text-xs font-mono text-neutral-500">
							{activeProjectIdx + 1} / {PROJECTS_DATA.length}
						</span>
						<button
							onClick={nextProject}
							className="p-1.5 rounded-lg border border-white/10 hover:border-white/30 text-white bg-white/5 cursor-pointer"
							type="button"
						>
							<ChevronRight className="w-4 h-4" />
						</button>
					</div>
				</div>

				{/* Selected Artifact Inspection */}
				<div className="min-h-[100px] flex flex-col justify-end">
					<AnimatePresence mode="wait">
						{selectedArtifact ? (
							<motion.div
								initial={{ opacity: 0, y: 10 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -10 }}
								className="p-4 rounded-xl border border-white/10 bg-white/5 text-xs"
							>
								<div className="flex items-center gap-2 text-emerald-400 font-bold mb-1">
									<Info className="w-3.5 h-3.5" />
									<span className="uppercase tracking-widest text-[9px]">
										Inspecting Artifact
									</span>
								</div>
								<h5 className="font-bold text-white text-sm truncate">
									{selectedArtifact.title}
								</h5>
								<p className="text-neutral-400 mt-1 truncate">
									{selectedArtifact.meta}
								</p>
								<button
									onClick={() => setSelectedArtifact(null)}
									className="text-[10px] text-neutral-500 hover:text-white mt-2 flex items-center gap-1 bg-transparent border-none outline-none cursor-pointer"
									type="button"
								>
									<RotateCcw className="w-3 h-3" /> Dismiss inspector
								</button>
							</motion.div>
						) : (
							<div className="text-neutral-500 text-xs italic flex items-center gap-2 p-4">
								<FolderOpen className="w-4 h-4" />
								<span>
									Select any card on the right to inspect its parameters.
								</span>
							</div>
						)}
					</AnimatePresence>
				</div>
			</div>

			{/* Right Column: Physical Digital Desktop Canvas (65% equivalent) */}
			<div
				ref={deskRef}
				className="lg:col-span-8 relative min-h-[450px] bg-neutral-950/40 rounded-xl border border-white/5 overflow-hidden flex items-center justify-center select-none"
			>
				{/* Dynamic Desktop Artifact Grid/Fanning layer */}
				<div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:24px_24px]" />

				<AnimatePresence mode="popLayout">
					{filteredArtifacts.map((art, idx) => {
						return (
							<motion.div
								key={`${scatterKey}-${art.id}`}
								drag
								dragConstraints={deskRef}
								dragElastic={0.1}
								dragMomentum={true}
								initial={{
									x: art.initialX,
									y: art.initialY,
									rotate: art.initialRotate,
									opacity: 0,
									scale: 0.9,
								}}
								animate={{
									opacity: 1,
									scale: 1,
									transition: {
										type: "spring",
										stiffness: 220,
										damping: 20,
										delay: idx * 0.1,
									},
								}}
								exit={{ opacity: 0, scale: 0.8 }}
								whileDrag={{ scale: 1.05, zIndex: 50, rotate: 0 }}
								onClick={() => setSelectedArtifact(art)}
								className={cn(
									"absolute w-60 p-4 rounded-xl border border-white/10 bg-neutral-900/90 backdrop-blur-md shadow-2xl cursor-grab active:cursor-grabbing group overflow-hidden",
									selectedArtifact?.id === art.id
										? "ring-2 ring-emerald-500 border-transparent"
										: "",
								)}
								style={{ touchAction: "none" }}
							>
								{/* Visual Artifact Thumbnail */}
								<div className="relative aspect-[16/10] bg-neutral-950 rounded-lg overflow-hidden border border-white/5 pointer-events-none">
									<img
										src={art.image}
										alt={art.title}
										className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
									/>

									{/* Direction Aware Hover Reveal metadata */}
									<div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3.5">
										<span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block mb-1">
											{art.type}
										</span>
										<p className="text-[11px] text-white leading-snug font-body font-semibold">
											{art.title}
										</p>
										<span className="text-[9px] text-neutral-400 block mt-1.5 font-mono">
											{art.meta}
										</span>
									</div>
								</div>

								{/* Metadata tag at bottom */}
								<div className="mt-3 flex items-center justify-between pointer-events-none">
									<div className="flex items-center gap-1.5">
										<span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
										<span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">
											{art.type}
										</span>
									</div>
									<Maximize2 className="w-3.5 h-3.5 text-neutral-500 group-hover:text-white transition-colors" />
								</div>
							</motion.div>
						);
					})}
				</AnimatePresence>

				{/* Bottom Floating Control Dock (Liquid Style Controls Menu) */}
				<div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-neutral-900/95 border border-white/10 p-1.5 rounded-full shadow-2xl z-40 backdrop-blur-md">
					<button
						onClick={() => setDesktopFilter("all")}
						className={cn(
							"px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-colors bg-transparent border-none outline-none",
							desktopFilter === "all"
								? "bg-white text-black"
								: "text-neutral-400 hover:text-white",
						)}
						type="button"
					>
						All
					</button>
					<button
						onClick={() => setDesktopFilter("sketch")}
						className={cn(
							"px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-colors bg-transparent border-none outline-none",
							desktopFilter === "sketch"
								? "bg-white text-black"
								: "text-neutral-400 hover:text-white",
						)}
						type="button"
					>
						Sketches
					</button>
					<button
						onClick={() => setDesktopFilter("render")}
						className={cn(
							"px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-colors bg-transparent border-none outline-none",
							desktopFilter === "render"
								? "bg-white text-black"
								: "text-neutral-400 hover:text-white",
						)}
						type="button"
					>
						Mocks
					</button>
					<button
						onClick={() => setDesktopFilter("wireframe")}
						className={cn(
							"px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-colors bg-transparent border-none outline-none",
							desktopFilter === "wireframe"
								? "bg-white text-black"
								: "text-neutral-400 hover:text-white",
						)}
						type="button"
					>
						Blueprints
					</button>
					<div className="w-[1px] h-4 bg-white/10 mx-1" />
					<button
						onClick={handleScatterReset}
						className="p-1.5 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white cursor-pointer bg-transparent border-none outline-none"
						title="Reset Scatter Coordinates"
						type="button"
					>
						<RotateCcw className="w-3.5 h-3.5" />
					</button>
				</div>
			</div>
		</div>
	);
}
