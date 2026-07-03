"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { Marquee } from "@/components/ui/marquee";
import {
	Quote,
	Music,
	Coffee,
	Calendar,
	Briefcase,
	ChevronRight,
	UserCheck,
} from "lucide-react";

// Types
interface Testimonial {
	id: string;
	quote: string;
	author: string;
	role: string;
	company: string;
	image: string;
}

interface Polaroid {
	id: string;
	caption: string;
	image: string;
	rotation: number;
}

interface ActivityItem {
	id: string;
	icon: React.ComponentType<any>;
	text: string;
	time: string;
}

const TESTIMONIALS: Testimonial[] = [
	{
		id: "1",
		quote:
			"The Company completely re-architected our scheduling workflows. We eliminated over 15 hours of manual data entry per consultant every week while creating a frictionless deposit capture flow.",
		author: "Elena Rostova",
		role: "Director of Operations",
		company: "Almabase",
		image:
			"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
	},
	{
		id: "2",
		quote:
			"Taste is indeed a functional requirement. Their attention to typographic weight and layout grids elevated our brand authority instantly, which translated to a 35% boost in high-tier inquiries.",
		author: "Marcus Vance",
		role: "Managing Partner",
		company: "Vance Design",
		image:
			"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
	},
];

const POLAROIDS: Polaroid[] = [
	{
		id: "p1",
		caption: "Late-night CSS grid detailing",
		image:
			"https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=400&auto=format&fit=crop&q=80",
		rotation: -4,
	},
	{
		id: "p2",
		caption: "Studio coffee ritual",
		image:
			"https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&auto=format&fit=crop&q=80",
		rotation: 5,
	},
	{
		id: "p3",
		caption: "Client workshop whiteboard",
		image:
			"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&auto=format&fit=crop&q=80",
		rotation: -2,
	},
];

const ACTIVITIES: ActivityItem[] = [
	{
		id: "a1",
		icon: Coffee,
		text: "Studio espresso dial: 18g in, 38g out in 27s",
		time: "10m ago",
	},
	{
		id: "a2",
		icon: Music,
		text: "Listening to: 'Instrumental Ambient Jazz' on vinyl",
		time: "1h ago",
	},
	{
		id: "a3",
		icon: Briefcase,
		text: "Shipped v1.4.0 stripe deposit compiler block",
		time: "3h ago",
	},
];

export function NarrativePulse() {
	const [testIdx, setTestIdx] = useState(0);
	const [polaroids, setPolaroids] = useState<Polaroid[]>(POLAROIDS);
	const [profileExpanded, setProfileExpanded] = useState(false);
	const [booked, setBooked] = useState(false);

	// Polaroid Swipe logic
	const handlePolaroidSwipe = () => {
		setPolaroids((prev) => {
			const arr = [...prev];
			const popped = arr.shift();
			if (popped) arr.push(popped);
			return arr;
		});
	};

	const currentTestimonial = TESTIMONIALS[testIdx];

	return (
		<div className="w-full flex flex-col gap-10">
			{/* 1. Base Layer: Typography Marquee (Continuous Motion) */}
			<div className="relative w-full overflow-hidden py-4 border-y border-black/[0.06] bg-white/[0.01] select-none">
				<Marquee className="[--duration:25s]" repeat={5}>
					<span className="text-4xl md:text-5xl font-serif italic text-black/10 mx-6">
						Taste is Functional
					</span>
					<span className="text-4xl md:text-5xl font-heading font-medium text-black/5 mx-6">
						•
					</span>
					<span className="text-4xl md:text-5xl font-serif italic text-black/10 mx-6">
						Craft is Systemic
					</span>
					<span className="text-4xl md:text-5xl font-heading font-medium text-black/5 mx-6">
						•
					</span>
					<span className="text-4xl md:text-5xl font-serif italic text-black/10 mx-6">
						Autonomous Pipelines
					</span>
					<span className="text-4xl md:text-5xl font-heading font-medium text-black/5 mx-6">
						•
					</span>
				</Marquee>
			</div>

			{/* 2. Mid Layer: Credibility Overlay (Animated Testimonials) */}
			<div className="border border-black/[0.05] bg-white/40 backdrop-blur-sm rounded-2xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden shadow-sm">
				<div className="flex items-center gap-2 mb-6">
					<Quote className="w-4 h-4 text-emerald-600" />
					<span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground font-body">
						Credibility & Social Proof
					</span>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
					{/* Quote narrative on left */}
					<div className="md:col-span-8 flex flex-col justify-center min-h-[140px]">
						<AnimatePresence mode="wait">
							<motion.p
								key={currentTestimonial.id}
								initial={{ opacity: 0, y: 15 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -15 }}
								transition={{ duration: 0.4 }}
								className="text-lg md:text-xl font-body font-medium italic text-[#181818] leading-relaxed"
							>
								“{currentTestimonial.quote}”
							</motion.p>
						</AnimatePresence>
					</div>

					{/* Author info on right (with fluid portrait scaling) */}
					<div className="md:col-span-4 flex items-center md:justify-end gap-4 border-t md:border-t-0 md:border-l border-black/[0.06] pt-6 md:pt-0 md:pl-8">
						<AnimatePresence mode="wait">
							<motion.div
								key={currentTestimonial.id}
								initial={{ scale: 0.8, opacity: 0 }}
								animate={{ scale: 1, opacity: 1 }}
								exit={{ scale: 0.8, opacity: 0 }}
								className="flex items-center gap-3"
							>
								<img
									src={currentTestimonial.image}
									alt={currentTestimonial.author}
									className="w-12 h-12 rounded-full border border-black/10 object-cover shadow-sm"
								/>
								<div>
									<h4 className="text-sm font-bold font-body text-[#181818]">
										{currentTestimonial.author}
									</h4>
									<p className="text-[11px] text-muted-foreground leading-tight mt-0.5">
										{currentTestimonial.role} •{" "}
										<span className="font-semibold text-[#181818]">
											{currentTestimonial.company}
										</span>
									</p>
								</div>
							</motion.div>
						</AnimatePresence>
					</div>
				</div>

				{/* Indicator dots at bottom */}
				<div className="flex justify-between items-center mt-6 border-t border-black/[0.04] pt-4">
					<div className="flex gap-1.5">
						{TESTIMONIALS.map((_, idx) => (
							<button
								key={idx}
								onClick={() => setTestIdx(idx)}
								className={cn(
									"w-1.5 h-1.5 rounded-full transition-colors cursor-pointer bg-transparent border-none outline-none",
									testIdx === idx ? "bg-black" : "bg-black/15",
								)}
								type="button"
							/>
						))}
					</div>
					<button
						onClick={() =>
							setTestIdx((prev) => (prev + 1) % TESTIMONIALS.length)
						}
						className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 hover:text-black flex items-center gap-1 cursor-pointer bg-transparent border-none outline-none"
						type="button"
					>
						Next Testimonial <ChevronRight className="w-3.5 h-3.5" />
					</button>
				</div>
			</div>

			{/* 3. Top Layer: Culture Bento Grid */}
			<div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
				{/* Left Card: Team Polaroid Stack (Swipeable) */}
				<div className="lg:col-span-4 border border-black/[0.05] bg-white/20 rounded-2xl p-6 flex flex-col justify-between min-h-[350px]">
					<div>
						<span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground font-body block mb-1">
							Behind the Scenes
						</span>
						<h3 className="text-base font-semibold font-body text-[#181818]">
							Candid Chronicles
						</h3>
					</div>

					{/* Physical Polaroid Stack */}
					<div
						className="relative h-44 my-6 flex items-center justify-center cursor-pointer"
						onClick={handlePolaroidSwipe}
					>
						{polaroids.map((pol, idx) => (
							<motion.div
								key={pol.id}
								style={{
									rotate: pol.rotation,
									zIndex: idx,
								}}
								className={cn(
									"absolute w-36 bg-white p-2.5 rounded shadow-lg border border-black/[0.04] transition-shadow duration-300 hover:shadow-xl",
									idx === 0
										? "scale-100"
										: `scale-[0.94] translate-y-${idx * 2}`,
								)}
							>
								<div className="aspect-square w-full rounded overflow-hidden bg-neutral-100 border border-black/[0.02] pointer-events-none">
									<img
										src={pol.image}
										alt={pol.caption}
										className="w-full h-full object-cover"
									/>
								</div>
								<p className="text-[9px] text-center text-muted-foreground font-sans mt-3 tracking-wide truncate pointer-events-none">
									{pol.caption}
								</p>
							</motion.div>
						))}
					</div>

					<p
						className="text-[10px] text-muted-foreground text-center italic cursor-pointer font-body"
						onClick={handlePolaroidSwipe}
					>
						✦ Click pile to swipe polaroid stack.
					</p>
				</div>

				{/* Middle Card: Live Updates List (Status Feed) */}
				<div className="lg:col-span-5 border border-black/[0.05] bg-white/20 rounded-2xl p-6 flex flex-col justify-between min-h-[350px]">
					<div>
						<span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground font-body block mb-1">
							Live Updates
						</span>
						<h3 className="text-base font-semibold font-body text-[#181818]">
							Operational Status
						</h3>
					</div>

					{/* Swipeable List / Continuous Activity stream */}
					<div className="flex flex-col gap-4 my-6">
						{ACTIVITIES.map((act) => {
							const Icon = act.icon;
							return (
								<div
									key={act.id}
									className="flex items-start gap-3 p-3 rounded-xl border border-black/[0.02] bg-white/30 backdrop-blur-sm"
								>
									<div className="p-2 rounded-lg bg-black/[0.03] text-black">
										<Icon className="w-4 h-4" />
									</div>
									<div className="flex-1 min-w-0">
										<p className="text-xs text-[#181818] font-body font-medium leading-tight">
											{act.text}
										</p>
										<span className="text-[9px] text-muted-foreground mt-1 block font-mono">
											{act.time}
										</span>
									</div>
								</div>
							);
						})}
					</div>

					<div className="flex items-center gap-1.5 justify-center border-t border-black/[0.04] pt-4 text-[10px] text-muted-foreground">
						<span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
						<span>Updates piped from internal studio Slack webhook</span>
					</div>
				</div>

				{/* Right Card: Expandable Profile Founder Card */}
				<div className="lg:col-span-3 border border-black/[0.05] bg-white/30 rounded-2xl p-6 flex flex-col justify-between min-h-[350px] relative overflow-hidden shadow-sm">
					<div>
						<span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground font-body block mb-1">
							Leadership
						</span>
						<h3 className="text-base font-semibold font-body text-[#181818]">
							Core Contact
						</h3>
					</div>

					<div className="my-6 flex flex-col items-center text-center">
						<img
							src="/avatar.png"
							alt="Founder Portrait"
							className="w-16 h-16 rounded-full border border-black/10 object-cover shadow-sm mb-3"
							onError={(e) => {
								// Fallback icon just in case
								e.currentTarget.src =
									"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80";
							}}
						/>
						<h4 className="text-sm font-bold text-[#181818] font-body leading-none">
							Alex Muchiri
						</h4>
						<span className="text-[10px] text-muted-foreground mt-1 block">
							Founder & Creative Director
						</span>
					</div>

					{/* Expandable Profile Card with spring triggers */}
					<button
						onClick={() => setProfileExpanded(true)}
						className="w-full py-2.5 bg-black text-white rounded-xl text-xs font-semibold hover:opacity-90 cursor-pointer flex items-center justify-center gap-1 font-body"
						type="button"
					>
						<Calendar className="w-3.5 h-3.5" /> Book Consultation
					</button>

					{/* Morphing Popover Scheduling Modal */}
					<AnimatePresence>
						{profileExpanded && (
							<motion.div
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0 }}
								className="absolute inset-0 bg-white p-6 flex flex-col justify-between z-40"
							>
								<div>
									<div className="flex justify-between items-baseline mb-4">
										<span className="text-[9px] uppercase font-bold tracking-widest text-muted-foreground">
											Cal.com scheduler
										</span>
										<button
											onClick={() => setProfileExpanded(false)}
											className="text-xs font-semibold text-neutral-400 hover:text-black cursor-pointer bg-transparent border-none outline-none"
											type="button"
										>
											(Close)
										</button>
									</div>
									<h4 className="text-sm font-bold text-[#181818] font-body">
										Choose a session slot
									</h4>
									<p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">
										A brief 20m scoping sync to talk about bottlenecks and
										operational leverage.
									</p>

									<div className="flex flex-col gap-1.5 mt-4">
										<button
											onClick={() => setBooked(true)}
											className="py-2.5 px-3 rounded-lg border border-black/[0.08] hover:border-black text-left text-xs flex justify-between items-center cursor-pointer bg-transparent font-body"
											type="button"
										>
											<span>Tomorrow, 10:00 AM</span>
											<span className="font-serif italic text-emerald-600">
												Select →
											</span>
										</button>
										<button
											onClick={() => setBooked(true)}
											className="py-2.5 px-3 rounded-lg border border-black/[0.08] hover:border-black text-left text-xs flex justify-between items-center cursor-pointer bg-transparent font-body"
											type="button"
										>
											<span>Monday, 2:00 PM</span>
											<span className="font-serif italic text-emerald-600">
												Select →
											</span>
										</button>
									</div>
								</div>

								<AnimatePresence>
									{booked && (
										<motion.div
											initial={{ scale: 0.9, opacity: 0 }}
											animate={{ scale: 1, opacity: 1 }}
											className="absolute inset-0 bg-white p-6 flex flex-col justify-center items-center text-center z-50"
										>
											<UserCheck className="w-8 h-8 text-emerald-600 mb-3" />
											<h4 className="text-sm font-bold text-[#181818] font-body">
												Session reserved!
											</h4>
											<p className="text-[11px] text-muted-foreground mt-2 max-w-xs leading-relaxed">
												We've pushed a Cal.com calendar invite with google meet
												coordinates to your mailbox.
											</p>
											<button
												onClick={() => {
													setBooked(false);
													setProfileExpanded(false);
												}}
												className="mt-6 text-xs underline font-body cursor-pointer bg-transparent border-none outline-none"
												type="button"
											>
												Dismiss
											</button>
										</motion.div>
									)}
								</AnimatePresence>
							</motion.div>
						)}
					</AnimatePresence>
				</div>
			</div>
		</div>
	);
}
