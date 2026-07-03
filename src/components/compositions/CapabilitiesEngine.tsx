"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import {
	Cpu,
	Layers,
	Workflow,
	Terminal,
	CheckCircle2,
	Activity,
	Sparkles,
	RefreshCw,
	GitMerge,
	Zap,
	Lock,
} from "lucide-react";

// Types
export interface CapabilityCategory {
	id: string;
	title: string;
	subtitle: string;
	description: string;
	icon: React.ComponentType<any>;
	nodes: { id: string; label: string; icon: React.ComponentType<any> }[];
	terminalLogs: string[];
}

const CATEGORIES: CapabilityCategory[] = [
	{
		id: "creative",
		title: "Brand Systems & Identity",
		subtitle: "Public Layer Artistry",
		description:
			"Developing premium visual vocabularies, responsive design systems, and rich editorial typographies that establish absolute authority.",
		icon: Sparkles,
		nodes: [
			{ id: "tokens", label: "Design Tokens", icon: Layers },
			{ id: "assets", label: "Asset Optim", icon: Sparkles },
			{ id: "layout", label: "Editorial Grid", icon: Layers },
		],
		terminalLogs: [
			"compiling design tokens to tailwind/variables...",
			"optimizing SVG assets and glyph maps...",
			"generating fluid type scale (1.25x)...",
			"loading Instrument Serif web fonts...",
			"Success: Brand system variables compiled.",
		],
	},
	{
		id: "experience",
		title: "Product & Experience Design",
		subtitle: "High-Fidelity Interaction",
		description:
			"Constructing custom, motion-rich frontend interfaces in React and Tailwind. High-precision scroll animations and layout transitions.",
		icon: Layers,
		nodes: [
			{ id: "react", label: "React/TS Core", icon: Cpu },
			{ id: "motion", label: "Spring Physics", icon: Activity },
			{ id: "router", label: "TanStack Router", icon: GitMerge },
		],
		terminalLogs: [
			"initializing React 19 application core...",
			"registering GSAP scroll plugins...",
			"mounting Lenis smooth scrolling driver...",
			"Success: Framer motion context initiated.",
			"Vite server hot module replacement active.",
		],
	},
	{
		id: "engineering",
		title: "Operational Pipelines",
		subtitle: "Autonomous Integrations",
		description:
			"Eliminating manual client management. Creating bulletproof automated syncs between checkout systems, schedulers, and your CRM.",
		icon: Workflow,
		nodes: [
			{ id: "stripe", label: "Stripe Checkout", icon: Lock },
			{ id: "calendly", label: "Cal.com API", icon: RefreshCw },
			{ id: "crm", label: "HubSpot Sync", icon: Workflow },
		],
		terminalLogs: [
			"listening for stripe checkout.completed webhook...",
			"fetching schedule slots from Cal.com API...",
			"pushing customer deal record to HubSpot CRM...",
			"Success: Automated pipeline synchronized.",
			"sent project onboarding notification on Slack.",
		],
	},
];

export function CapabilitiesEngine() {
	const [activeCategory, setActiveCategory] = useState<string>("creative");
	const [logs, setLogs] = useState<string[]>([]);
	const [logIndex, setLogIndex] = useState(0);

	const activeData =
		CATEGORIES.find((c) => c.id === activeCategory) || CATEGORIES[0];

	// Rotate terminal logs
	useEffect(() => {
		setLogs([activeData.terminalLogs[0]]);
		setLogIndex(1);
	}, [activeCategory, activeData]);

	useEffect(() => {
		if (logIndex >= activeData.terminalLogs.length) return;
		const interval = setTimeout(() => {
			setLogs((prev) => [...prev, activeData.terminalLogs[logIndex]]);
			setLogIndex((prev) => prev + 1);
		}, 1200);
		return () => clearTimeout(interval);
	}, [logIndex, activeData]);

	return (
		<div className="w-full flex flex-col gap-8">
			{/* Editorial Header */}
			<div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-black/[0.08] pb-6 mb-4">
				<div>
					<span className="text-xs uppercase tracking-widest text-muted-foreground font-body">
						Orchestrated Capabilities
					</span>
					<h2 className="text-3xl md:text-4xl font-medium mt-1 font-heading tracking-tight">
						The Ecosystem Engine
					</h2>
				</div>
				<p className="text-xs text-muted-foreground max-w-sm mt-3 md:mt-0 leading-relaxed">
					Hover or tap on our service streams below to trace how strategy,
					design, and systems integrate into a live operational workflow.
				</p>
			</div>

			{/* Bento Grid Composition */}
			<div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
				{/* Left Card: Service Stream Selector (40% width equivalent) */}
				<div className="lg:col-span-5 flex flex-col gap-3 justify-start">
					<div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
						Service Streams
					</div>
					{CATEGORIES.map((cat) => {
						const Icon = cat.icon;
						const isActive = activeCategory === cat.id;

						return (
							<div
								key={cat.id}
								onMouseEnter={() => setActiveCategory(cat.id)}
								onClick={() => setActiveCategory(cat.id)}
								className={cn(
									"relative group cursor-pointer p-6 rounded-xl border transition-all duration-300",
									isActive
										? "border-black bg-white shadow-sm"
										: "border-black/[0.05] hover:border-black/20 bg-white/20",
								)}
							>
								{/* Shared Layout BG simulation using motion */}
								{isActive && (
									<motion.div
										layoutId="active-capabilities-bg"
										className="absolute inset-0 bg-white rounded-xl -z-10 shadow-[0_4px_20px_rgba(0,0,0,0.02)]"
										transition={{ type: "spring", stiffness: 380, damping: 30 }}
									/>
								)}

								<div className="flex items-start gap-4">
									<div
										className={cn(
											"p-2.5 rounded-lg border transition-colors duration-300",
											isActive
												? "border-black bg-black text-white"
												: "border-black/[0.08] bg-black/[0.02]",
										)}
									>
										<Icon className="w-5 h-5" />
									</div>
									<div className="flex-1">
										<div className="flex items-center justify-between">
											<span className="text-xs uppercase font-semibold text-muted-foreground tracking-wider">
												{cat.subtitle}
											</span>
											{isActive && (
												<motion.span
													initial={{ opacity: 0, x: -5 }}
													animate={{ opacity: 1, x: 0 }}
													className="text-xs font-serif italic text-emerald-600"
												>
													(Connected)
												</motion.span>
											)}
										</div>
										<h3 className="text-base font-semibold mt-1 font-body text-[#181818]">
											{cat.title}
										</h3>
										<p className="text-xs text-muted-foreground mt-2 leading-relaxed">
											{cat.description}
										</p>
									</div>
								</div>
							</div>
						);
					})}
				</div>

				{/* Right Area: Dynamic Pipeline Map (60% width equivalent) */}
				<div className="lg:col-span-7 grid grid-cols-1 gap-6">
					{/* Top Panel: Animated Beam Integration Board */}
					<div className="relative border border-black/[0.05] bg-white/40 rounded-xl p-6 overflow-hidden flex flex-col justify-between min-h-[300px]">
						{/* Grid background design */}
						<div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.01)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

						<div className="flex justify-between items-center relative z-10">
							<span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-body">
								Custom Integration Pipeline
							</span>
							<div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 text-[10px] font-semibold font-body">
								<span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
								Active Beam Signal
							</div>
						</div>

						{/* Pipeline Canvas Nodes */}
						<div className="relative flex justify-between items-center my-8 px-4 h-32">
							{/* Input Client Brief Node */}
							<div className="flex flex-col items-center gap-2 relative z-10">
								<div className="w-12 h-12 rounded-full border border-black/10 bg-white shadow-sm flex items-center justify-center font-body text-xs font-semibold">
									Brief
								</div>
								<span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
									Source
								</span>
							</div>

							{/* SVG Animated Beams */}
							<svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
								{/* Primary Beam Path */}
								<path
									d="M 60 64 Q 170 10, 280 64"
									fill="none"
									stroke="rgba(0,0,0,0.06)"
									strokeWidth="2"
								/>
								<path
									d="M 60 64 Q 170 64, 280 64"
									fill="none"
									stroke="rgba(0,0,0,0.06)"
									strokeWidth="2"
								/>
								<path
									d="M 60 64 Q 170 118, 280 64"
									fill="none"
									stroke="rgba(0,0,0,0.06)"
									strokeWidth="2"
								/>

								{/* Animated Signal Pulse paths */}
								<motion.path
									d="M 60 64 Q 170 10, 280 64"
									fill="none"
									stroke="url(#beam-gradient)"
									strokeWidth="2"
									strokeDasharray="40 180"
									initial={{ strokeDashoffset: 220 }}
									animate={{ strokeDashoffset: -220 }}
									transition={{
										repeat: Infinity,
										duration: 2.2,
										ease: "linear",
									}}
								/>
								<motion.path
									d="M 60 64 Q 170 64, 280 64"
									fill="none"
									stroke="url(#beam-gradient)"
									strokeWidth="2"
									strokeDasharray="30 150"
									initial={{ strokeDashoffset: 180 }}
									animate={{ strokeDashoffset: -180 }}
									transition={{
										repeat: Infinity,
										duration: 1.8,
										ease: "linear",
									}}
								/>
								<motion.path
									d="M 60 64 Q 170 118, 280 64"
									fill="none"
									stroke="url(#beam-gradient)"
									strokeWidth="2"
									strokeDasharray="50 200"
									initial={{ strokeDashoffset: 250 }}
									animate={{ strokeDashoffset: -250 }}
									transition={{
										repeat: Infinity,
										duration: 2.5,
										ease: "linear",
									}}
								/>

								<defs>
									<linearGradient
										id="beam-gradient"
										x1="0%"
										y1="0%"
										x2="100%"
										y2="0%"
									>
										<stop offset="0%" stopColor="#10b981" stopOpacity="0" />
										<stop offset="50%" stopColor="#10b981" stopOpacity="1" />
										<stop offset="100%" stopColor="#059669" stopOpacity="0" />
									</linearGradient>
								</defs>
							</svg>

							{/* Target / Output Processing Node */}
							<div className="flex flex-col items-center gap-2 relative z-10">
								<div className="w-12 h-12 rounded-full border border-black/15 bg-black text-white flex items-center justify-center font-body text-xs font-semibold">
									<Cpu className="w-5 h-5 animate-spin-slow text-emerald-400" />
								</div>
								<span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
									Engine
								</span>
							</div>

							{/* Live Target Endpoint Nodes based on Active Category */}
							<div className="flex flex-col gap-2 relative z-10 w-28">
								<AnimatePresence mode="popLayout">
									{activeData.nodes.map((node, i) => {
										const NodeIcon = node.icon;
										return (
											<motion.div
												key={node.id}
												initial={{ opacity: 0, x: 20 }}
												animate={{ opacity: 1, x: 0 }}
												exit={{ opacity: 0, x: -20 }}
												transition={{ duration: 0.3, delay: i * 0.1 }}
												className="flex items-center gap-2 p-2 rounded-lg border border-black/[0.04] bg-white shadow-sm"
											>
												<div className="p-1.5 rounded bg-black/[0.03] text-[#181818]">
													<NodeIcon className="w-3.5 h-3.5" />
												</div>
												<span className="text-[10px] font-bold font-body text-[#181818] block truncate">
													{node.label}
												</span>
											</motion.div>
										);
									})}
								</AnimatePresence>
							</div>
						</div>

						<div className="text-[10px] text-muted-foreground flex items-center gap-1.5 border-t border-black/[0.04] pt-4 mt-2">
							<Zap className="w-3.5 h-3.5 text-emerald-500" />
							<span>
								SVG path animation utilizing physical linear falloffs.
								Continuous 60hz stream processing.
							</span>
						</div>
					</div>

					{/* Bottom Panel: Mock Compiler / Browser Window */}
					<div className="relative border border-black/[0.05] bg-black text-neutral-400 rounded-xl overflow-hidden font-mono text-xs flex flex-col justify-between min-h-[220px]">
						{/* Grid Beam effect: Continuous borders light path */}
						<div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent animate-grid-beam" />

						{/* Header / Mac dots */}
						<div className="flex items-center justify-between px-4 py-3 border-b border-neutral-800 bg-neutral-900/50">
							<div className="flex gap-1.5 items-center">
								<div className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
								<div className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
								<div className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
								<span className="text-[10px] text-neutral-500 font-sans font-semibold tracking-wider ml-2">
									thecompany-compiler.sh
								</span>
							</div>
							<div className="px-2 py-0.5 rounded bg-neutral-800 text-[10px] text-neutral-400 font-sans font-bold uppercase tracking-wider">
								Vercel Prod
							</div>
						</div>

						{/* Simulated Live Deployment Logs */}
						<div className="p-5 flex-1 flex flex-col gap-2 justify-start leading-relaxed overflow-y-auto">
							<div className="flex items-center gap-2 text-neutral-500 text-[10px] font-bold">
								<Terminal className="w-3.5 h-3.5" />
								<span>BUILD SIGNAL RECEIVER ON /DEV/ECOSYSTEM</span>
							</div>

							<div className="flex flex-col gap-1.5 mt-2">
								{logs.map((log, index) => {
									const isSuccess = log.startsWith("Success:");
									return (
										<motion.div
											key={index}
											initial={{ opacity: 0, y: 5 }}
											animate={{ opacity: 1, y: 0 }}
											className={cn(
												"flex items-center gap-2",
												isSuccess
													? "text-emerald-400 font-semibold"
													: "text-neutral-300",
											)}
										>
											<span className="text-neutral-600 select-none">&gt;</span>
											<span>{log}</span>
											{isSuccess && <CheckCircle2 className="w-3.5 h-3.5" />}
										</motion.div>
									);
								})}
							</div>
						</div>

						{/* Bottom active state */}
						<div className="px-4 py-3 border-t border-neutral-800 bg-neutral-950/40 flex justify-between items-center text-[10px] text-neutral-500 font-sans font-semibold">
							<div className="flex items-center gap-1.5">
								<span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
								<span>SYNC COMPLETE</span>
							</div>
							<div className="flex items-center gap-2">
								<span>LATENCY: 12ms</span>
								<span>/</span>
								<span>CPU: 1.4%</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
