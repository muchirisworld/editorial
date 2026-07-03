"use client";

import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import {
	Cpu,
	Layout,
	Users,
	MessageSquare,
	ArrowUpRight,
	Sparkles,
	Activity,
} from "lucide-react";

const COMPOSITIONS = [
	{
		id: "engine",
		title: "Digital Ecosystem",
		subtitle: "01.",
		description:
			"An interactive pipeline showing how strategy, design, and systems integrate into a live operational workflow.",
		page: "/capabilities",
		accent: "bg-emerald-500/[0.04] border-emerald-500/20",
		icon: Cpu,
	},
	{
		id: "sandbox",
		title: "Interactive Sandbox",
		subtitle: "02.",
		description:
			"Past project artifacts scattered as physical cards on an open desktop. Drag, stack, and inspect deliverables.",
		page: "/work",
		accent: "bg-amber-500/[0.04] border-amber-500/20",
		icon: Layout,
	},
	{
		id: "pulse",
		title: "Narrative Pulse",
		subtitle: "03.",
		description:
			"A live culture and credibility layer: candid polaroids, real-time studio updates, and rotating partner testimonials.",
		page: "/about",
		accent: "bg-violet-500/[0.04] border-violet-500/20",
		icon: Users,
	},
	{
		id: "inquiry",
		title: "Inquiry Hub",
		subtitle: "04.",
		description:
			"A frictionless, progressive onboarding flow with typewriter hooks, slide pill selectors, and instant scheduling.",
		page: "/contact",
		accent: "bg-rose-500/[0.04] border-rose-500/20",
		icon: MessageSquare,
	},
];

export function CompositionIndex() {
	const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

	return (
		<section className="relative border-t border-black/[0.08] py-24 overflow-hidden">
			{/* Section header */}
			<div className="section-padding mb-12 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
				<div>
					<span className="text-xs uppercase tracking-widest text-muted-foreground font-body flex items-center gap-2">
						<Sparkles className="w-3 h-3" />
						High-Level Compositions
					</span>
					<h2
						className="mt-2 font-heading font-semibold tracking-tight leading-none"
						style={{
							fontSize: "clamp(36px, 5vw, 76px)",
							letterSpacing: "-0.05em",
						}}
					>
						<span
							className="font-serif italic font-normal mr-3"
							style={{ letterSpacing: "-0.03em" }}
						>
							Four
						</span>
						Composed Systems.
					</h2>
				</div>
				<p className="text-sm text-muted-foreground max-w-sm leading-relaxed font-body">
					Each block is a deliberate composition of smaller primitives—bento
					layouts, shared layout backgrounds, scrolling marquees, and bouncy
					accordions—working together to communicate ideas, not just decorate
					them.
				</p>
			</div>

			{/* Composition Bento Preview Grid */}
			<div className="section-padding grid grid-cols-1 md:grid-cols-6 gap-6 items-stretch">
				{COMPOSITIONS.map((comp, idx) => {
					const Icon = comp.icon;
					const isHovered = hoveredIdx === idx;

					// Layout: prior color staggered visual layout
					// Bento grid spanning logic
					const span =
						idx === 0
							? "md:col-span-3"
							: idx === 1
								? "md:col-span-3"
								: idx === 2
									? "md:col-span-4"
									: "md:col-span-2";

					return (
						<Link
							key={comp.id}
							to={comp.page}
							onMouseEnter={() => setHoveredIdx(idx)}
							onMouseLeave={() => setHoveredIdx(null)}
							className={cn(
								"group relative rounded-2xl border bg-white/40 backdrop-blur-sm overflow-hidden cursor-pointer transition-all duration-500 hover:bg-white/90 hover:shadow-[0_20px_80px_-20px_rgba(0,0,0,0.1)] flex flex-col justify-between min-h-[260px]",
								span,
								comp.accent,
							)}
						>
							{/* Internal mock frame visuals simulating the actual composition */}
							<div className="p-7 pb-3 flex justify-between items-baseline">
								<div className="flex items-center gap-2">
									<div className="p-2 rounded-lg border border-black/10 text-[#181818] bg-white shadow-sm group-hover:bg-black group-hover:text-white transition-colors">
										<Icon className="w-4 h-4" />
									</div>
									<span className="text-xs font-bold uppercase tracking-widest text-neutral-500 font-body">
										{comp.subtitle}
									</span>
								</div>
								<motion.div
									animate={{ x: isHovered ? 4 : 0, y: isHovered ? -4 : 0 }}
									className="w-8 h-8 rounded-full border border-black/10 bg-white flex items-center justify-center text-neutral-500 shadow-sm group-hover:text-black group-hover:border-black transition-colors"
								>
									<ArrowUpRight className="w-4 h-4" />
								</motion.div>
							</div>

							<div className="px-7">
								<h3 className="text-2xl font-medium font-heading tracking-tight text-[#181818]">
									{comp.title}
								</h3>
								<p className="text-[12px] text-muted-foreground mt-2 leading-relaxed font-body">
									{comp.description}
								</p>
							</div>

							{/* Mini-visual Preview Area (Mimicking the actual composition) */}
							<div className="relative w-full h-28 mt-6 overflow-hidden border-t border-black/[0.04]">
								{/* 1. ENGINE Preview */}
								{comp.id === "engine" && (
									<div className="absolute inset-0 px-7 flex items-center justify-between">
										<div className="w-3 h-3 rounded-full bg-neutral-200" />
										<svg
											className="flex-1 mx-3"
											viewBox="0 0 100 20"
											preserveAspectRatio="none"
										>
											<path
												d="M 0 10 Q 50 -5 100 10"
												stroke="rgba(0,0,0,0.1)"
												fill="none"
												strokeWidth="1"
											/>
											<motion.path
												d="M 0 10 Q 50 -5 100 10"
												stroke="#10b981"
												fill="none"
												strokeWidth="1.5"
												strokeDasharray="20,30"
												animate={{ strokeDashoffset: [0, -50] }}
												transition={{
													repeat: Infinity,
													duration: 2,
													ease: "linear",
												}}
											/>
										</svg>
										<div className="w-4 h-4 rounded-sm bg-black flex items-center justify-center text-emerald-400">
											<Cpu className="w-2.5 h-2.5" />
										</div>
									</div>
								)}

								{/* 2. SANDBOX Preview */}
								{comp.id === "sandbox" && (
									<div className="absolute inset-0 px-7 flex items-end justify-between pb-3">
										<div className="w-12 h-10 bg-white border border-black/10 rounded shadow-sm rotate-[-4deg]" />
										<div className="w-12 h-10 bg-white border border-black/10 rounded shadow-sm translate-y-[-2px]" />
										<div className="w-12 h-10 bg-white border border-black/10 rounded shadow-sm rotate-[5deg]" />
									</div>
								)}

								{/* 3. PULSE Preview */}
								{comp.id === "pulse" && (
									<div className="absolute inset-0 px-7 flex items-center gap-3">
										<div className="flex-1 h-px bg-gradient-to-r from-transparent via-black/30 to-transparent" />
										<span className="text-[9px] font-serif italic text-neutral-400">
											Taste is Functional
										</span>
										<div className="flex-1 h-px bg-gradient-to-r from-transparent via-black/30 to-transparent" />
									</div>
								)}

								{/* 4. INQUIRY Preview */}
								{comp.id === "inquiry" && (
									<div className="absolute inset-0 px-7 flex flex-col justify-center gap-1.5">
										<div className="flex gap-1.5">
											<span className="text-[9px] font-bold text-black">
												Step 2 of 4
											</span>
											<span className="text-[9px] text-neutral-400 uppercase tracking-widest">
												TARGETS
											</span>
										</div>
										<div className="flex gap-1.5">
											<div className="h-1.5 w-12 bg-black/10 rounded-full" />
											<div className="h-1.5 w-16 bg-black rounded-full" />
											<div className="h-1.5 w-12 bg-black/10 rounded-full" />
										</div>
										<div className="text-[9px] text-neutral-400 italic">
											Write what comes to mind...
										</div>
									</div>
								)}
							</div>

							{/* Engaging inner border overlay indicating linkage */}
							<AnimatePresence>
								{isHovered && (
									<motion.div
										initial={{ opacity: 0 }}
										animate={{ opacity: 1 }}
										exit={{ opacity: 0 }}
										className="absolute inset-x-0 bottom-0 py-3 px-7 bg-black text-white flex items-center justify-between text-[10px] font-bold uppercase tracking-widest"
									>
										<span>Explore {comp.title}</span>
										<Activity className="w-3 h-3" />
									</motion.div>
								)}
							</AnimatePresence>
						</Link>
					);
				})}
			</div>
		</section>
	);
}
