import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { motion, AnimatePresence } from "motion/react";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import {
	CheckCircle,
	HelpCircle,
	ArrowRight,
	ChevronDown,
	Sparkles,
	Calendar,
	Users,
	Bot,
	Cpu,
	DollarSign,
} from "lucide-react";

export const Route = createFileRoute("/contact")({ component: ContactPage });

const BUDGET_BRACKETS = [
	"$10k – $25k",
	"$25k – $50k",
	"$50k – $100k",
	"$100k+",
];

const SERVICE_OPTIONS = [
	{ id: "s1", label: "Brand Systems & Identity", icon: Sparkles },
	{ id: "s2", label: "Web Experience & Motion UI", icon: Cpu },
	{ id: "s3", label: "Automated Lead CRM Sync", icon: Bot },
	{ id: "s4", label: "Calendly/Cal.com checkout flow", icon: Calendar },
	{ id: "s5", label: "Custom Analytics Dashboards", icon: Users },
];

const ONBOARDING_FAQS = [
	{
		q: "What does initial onboarding look like?",
		a: "We start with a 90-minute design & database discovery workshop to trace your current bottlenecks, map your lead flows, and define absolute success metrics.",
	},
	{
		q: "How do you structure client sprints?",
		a: "We execute in 2-week active build sprints. You get a private Slack channel and a staging deployment URL updated in real-time as features go live.",
	},
	{
		q: "What is your typical turnaround?",
		a: "Simple integrations go live in 3-4 weeks. Comprehensive visual design overhauls coupled with custom automated checkout flows typically take 6-8 weeks.",
	},
];

const TYPEWRITER_WORDS = [
	"Want to scale design?",
	"Ready to automate pipelines?",
	"Need to capture high-value clients?",
	"Want to eliminate manual admin?",
];

function ContactPage() {
	const mainRef = useRef<HTMLDivElement>(null);
	const titleRef = useRef<HTMLHeadingElement>(null);

	// Form states
	const [step, setStep] = useState<number>(1);
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [message, setMessage] = useState("");
	const [selectedBudget, setSelectedBudget] = useState("");
	const [selectedServices, setSelectedServices] = useState<string[]>([]);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [isSubmitted, setIsSubmitted] = useState(false);

	// Accordion active index
	const [activeFaq, setActiveFaq] = useState<number | null>(null);

	// Typewriter hook state
	const [typewriterText, setTypewriterText] = useState("");
	const [wordIdx, setWordIdx] = useState(0);
	const [isDeleting, setIsDeleting] = useState(false);

	// Typewriter animation cycle
	useEffect(() => {
		let timer: NodeJS.Timeout;
		const currentWord = TYPEWRITER_WORDS[wordIdx];

		const handleType = () => {
			if (!isDeleting) {
				setTypewriterText(currentWord.substring(0, typewriterText.length + 1));
				if (typewriterText === currentWord) {
					// Pause before deleting
					timer = setTimeout(() => setIsDeleting(true), 2000);
					return;
				}
			} else {
				setTypewriterText(currentWord.substring(0, typewriterText.length - 1));
				if (typewriterText === "") {
					setIsDeleting(false);
					setWordIdx((prev) => (prev + 1) % TYPEWRITER_WORDS.length);
					return;
				}
			}

			const speed = isDeleting ? 30 : 60;
			timer = setTimeout(handleType, speed);
		};

		timer = setTimeout(handleType, 100);
		return () => clearTimeout(timer);
	}, [typewriterText, isDeleting, wordIdx]);

	useEffect(() => {
		const ctx = gsap.context(() => {
			if (titleRef.current) {
				gsap.from(titleRef.current, {
					y: 40,
					opacity: 0,
					duration: 1,
					ease: "power3.out",
				});
			}
		}, mainRef);
		return () => ctx.revert();
	}, []);

	const toggleService = (opt: string) => {
		setSelectedServices((prev) =>
			prev.includes(opt) ? prev.filter((o) => o !== opt) : [...prev, opt],
		);
	};

	const nextStep = () => {
		if (step === 1) {
			if (!name.trim()) {
				toast.error("Please enter your name.");
				return;
			}
			if (!email.trim() || !email.includes("@")) {
				toast.error("Please enter a valid email address.");
				return;
			}
		} else if (step === 2) {
			if (selectedServices.length === 0) {
				toast.error("Please select at least one service.");
				return;
			}
		} else if (step === 3) {
			if (!selectedBudget) {
				toast.error("Please select your estimated budget bracket.");
				return;
			}
		}
		setStep((prev) => Math.min(prev + 1, 4));
	};

	const prevStep = () => {
		setStep((prev) => Math.max(prev - 1, 1));
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsSubmitting(true);

		try {
			await new Promise((resolve) => setTimeout(resolve, 1500));
			setIsSubmitted(true);
			toast.success("Project inquiry submitted successfully!");
		} catch (error) {
			toast.error("Something went wrong. Please try again.");
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div
			ref={mainRef}
			className="relative z-10 pt-28 pb-12 section-padding min-h-screen flex flex-col justify-between"
		>
			{/* 1. The Hook (Typewriter Editorial Header) */}
			<header className="mb-14">
				<span className="text-xs uppercase tracking-widest text-muted-foreground font-body block mb-2">
					Initiate Scoping
				</span>
				<h1
					ref={titleRef}
					className="leading-none font-heading font-semibold text-neutral-900 flex flex-wrap items-baseline gap-x-3"
					style={{
						fontSize: "clamp(28px, 6vw, 64px)",
						letterSpacing: "-0.04em",
					}}
				>
					<span className="text-neutral-400 font-serif italic font-normal">
						Contact Studio ✤
					</span>
					<span className="inline-block min-w-[280px] bg-gradient-to-r from-neutral-950 to-neutral-700 bg-clip-text text-transparent">
						{typewriterText}
						<span className="animate-pulse ml-0.5 font-normal">|</span>
					</span>
				</h1>
			</header>

			{/* Main Grid Content */}
			<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
				{/* Left Column: Delivery Roadmap & Bouncy FAQ Accordion */}
				<div className="lg:col-span-5 flex flex-col gap-8">
					{/* Dynamic Scoping Roadmap Summary */}
					<div className="p-6 border border-black/[0.05] bg-white/40 backdrop-blur-sm rounded-2xl shadow-sm">
						<span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block mb-4 font-body">
							Live Delivery Roadmap Summary
						</span>

						<ul className="flex flex-col gap-3.5">
							<li className="flex justify-between items-baseline py-2.5 border-b border-black/[0.04] text-xs">
								<span className="font-semibold font-body text-neutral-500">
									01. General Context
								</span>
								<span className="text-neutral-800 font-medium truncate max-w-[200px]">
									{name ? `${name} (${email})` : "Pending context"}
								</span>
							</li>

							<li className="flex flex-col gap-1 py-2.5 border-b border-black/[0.04] text-xs">
								<span className="font-semibold font-body text-neutral-500 block mb-1">
									02. Selected Targets
								</span>
								{selectedServices.length > 0 ? (
									<div className="flex flex-wrap gap-1.5 mt-1">
										{selectedServices.map((srvId) => {
											const srv = SERVICE_OPTIONS.find((s) => s.id === srvId);
											return (
												<span
													key={srvId}
													className="bg-black text-white text-[10px] font-body px-2.5 py-1 rounded-full font-semibold"
												>
													{srv ? srv.label : srvId}
												</span>
											);
										})}
									</div>
								) : (
									<span className="text-muted-foreground italic">
										No targets selected yet
									</span>
								)}
							</li>

							<li className="flex justify-between items-baseline py-2.5 border-b border-black/[0.04] text-xs">
								<span className="font-semibold font-body text-neutral-500">
									03. Target Budget Scope
								</span>
								<span className="text-neutral-800 font-semibold">
									{selectedBudget ? selectedBudget : "Pending budget selection"}
								</span>
							</li>
						</ul>
					</div>

					{/* 2. Interactive Bouncy FAQ Accordion */}
					<div className="flex flex-col gap-3">
						<div className="flex items-center gap-1.5 text-muted-foreground mb-1">
							<HelpCircle className="w-4 h-4 text-emerald-600" />
							<span className="text-[10px] uppercase font-bold tracking-widest font-body">
								Onboarding FAQ Accordion
							</span>
						</div>

						<div className="flex flex-col gap-2.5">
							{ONBOARDING_FAQS.map((faq, idx) => {
								const isOpen = activeFaq === idx;
								return (
									<div
										key={idx}
										className="border border-black/[0.04] bg-white/20 rounded-xl overflow-hidden transition-all duration-300"
									>
										<button
											onClick={() => setActiveFaq(isOpen ? null : idx)}
											className="w-full text-left p-4 flex justify-between items-center bg-transparent border-none outline-none cursor-pointer"
											type="button"
										>
											<span className="font-semibold text-xs text-[#181818] font-body">
												{faq.q}
											</span>
											<motion.div
												animate={{ rotate: isOpen ? 180 : 0 }}
												transition={{
													type: "spring",
													stiffness: 300,
													damping: 20,
												}}
											>
												<ChevronDown className="w-4 h-4 text-neutral-400" />
											</motion.div>
										</button>

										<AnimatePresence initial={false}>
											{isOpen && (
												<motion.div
													initial={{ height: 0, opacity: 0 }}
													animate={{ height: "auto", opacity: 1 }}
													exit={{ height: 0, opacity: 0 }}
													transition={{
														type: "spring",
														stiffness: 220,
														damping: 20,
													}}
													className="border-t border-black/[0.02]"
												>
													<div className="p-4 text-xs text-neutral-600 leading-relaxed font-body">
														{faq.a}
													</div>
												</motion.div>
											)}
										</AnimatePresence>
									</div>
								);
							})}
						</div>
					</div>
				</div>

				{/* Right Column: Progressive Popover Form */}
				<div className="lg:col-span-7">
					<AnimatePresence mode="wait">
						{isSubmitted ? (
							/* Success Widget State with dynamic Scheduling trigger */
							<motion.div
								initial={{ opacity: 0, scale: 0.95 }}
								animate={{ opacity: 1, scale: 1 }}
								exit={{ opacity: 0, scale: 0.95 }}
								className="p-8 border border-emerald-500/10 bg-emerald-500/[0.02] backdrop-blur-sm rounded-2xl text-center shadow-sm flex flex-col items-center"
							>
								<div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
									<CheckCircle className="w-7 h-7 text-emerald-600 animate-pulse" />
								</div>

								<h3 className="text-2xl font-serif italic text-emerald-700 font-semibold">
									Inquiry Captured.
								</h3>
								<p className="body-text mt-4 text-center max-w-md leading-relaxed">
									We've initialized your scoping file. To eliminate schedule
									ping-pong, you can book a direct scoping session instantly
									below.
								</p>

								{/* Micro-animated Schedule Button */}
								<motion.a
									href="https://cal.com"
									target="_blank"
									rel="noopener noreferrer"
									whileHover={{ scale: 1.03 }}
									whileTap={{ scale: 0.97 }}
									className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold tracking-wide font-body shadow-md cursor-pointer transition-colors"
								>
									<Calendar className="w-4 h-4 animate-bounce" /> Schedule
									Scoping Call
								</motion.a>

								<button
									onClick={() => {
										setIsSubmitted(false);
										setStep(1);
										setName("");
										setEmail("");
										setSelectedServices([]);
										setSelectedBudget("");
										setMessage("");
									}}
									className="mt-6 text-[11px] underline text-neutral-400 hover:text-black bg-transparent border-none outline-none cursor-pointer font-body"
									type="button"
								>
									Restart Scoping Configurator
								</button>
							</motion.div>
						) : (
							/* Progressive Step Form */
							<motion.div
								key={step}
								initial={{ opacity: 0, x: 20 }}
								animate={{ opacity: 1, x: 0 }}
								exit={{ opacity: 0, x: -20 }}
								transition={{ duration: 0.35, ease: "easeOut" }}
								className="flex flex-col gap-6 bg-white/40 backdrop-blur-sm p-6 md:p-8 rounded-2xl border border-black/[0.03] shadow-sm"
							>
								{/* Steps Header bar */}
								<div className="flex justify-between items-baseline border-b border-black/[0.05] pb-4">
									<span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground font-body">
										Pipeline Configurator • Step {step} of 4
									</span>
									<span className="text-xs font-bold font-body text-[#181818]">
										{step === 1
											? "CONTEXT"
											: step === 2
												? "TARGETS"
												: step === 3
													? "BUDGET"
													: "BRIEF"}
									</span>
								</div>

								{/* Step 1: Context details */}
								{step === 1 && (
									<div className="flex flex-col gap-6">
										<div className="flex flex-col gap-2">
											<label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground font-body">
												What is your identity / brand?
											</label>
											<input
												type="text"
												value={name}
												onChange={(e) => setName(e.target.value)}
												placeholder="Your name or organization"
												className="w-full bg-black/[0.02] border border-black/[0.08] focus:border-black focus:bg-white rounded-xl px-4 py-3.5 text-sm focus:outline-none transition-all font-body"
												required
											/>
										</div>

										<div className="flex flex-col gap-2">
											<label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground font-body">
												Where should we stream updates?
											</label>
											<input
												type="email"
												value={email}
												onChange={(e) => setEmail(e.target.value)}
												placeholder="you@domain.com"
												className="w-full bg-black/[0.02] border border-black/[0.08] focus:border-black focus:bg-white rounded-xl px-4 py-3.5 text-sm focus:outline-none transition-all font-body"
												required
											/>
										</div>
									</div>
								)}

								{/* Step 2: Selected services */}
								{step === 2 && (
									<div className="flex flex-col gap-3">
										<label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground font-body">
											Select target pipeline blocks
										</label>
										<div className="flex flex-col gap-2">
											{SERVICE_OPTIONS.map((opt) => {
												const isChecked = selectedServices.includes(opt.id);
												const SrvIcon = opt.icon;
												return (
													<button
														key={opt.id}
														type="button"
														onClick={() => toggleService(opt.id)}
														className={cn(
															"w-full text-left p-4 rounded-xl border text-xs flex justify-between items-center transition-all bg-transparent cursor-pointer font-body",
															isChecked
																? "border-black bg-black/[0.02] font-semibold"
																: "border-black/[0.05] hover:border-black/30",
														)}
													>
														<div className="flex items-center gap-3">
															<div
																className={cn(
																	"p-2 rounded bg-black/[0.03] text-black",
																	isChecked ? "bg-black text-white" : "",
																)}
															>
																<SrvIcon className="w-3.5 h-3.5" />
															</div>
															<span>{opt.label}</span>
														</div>
														<span className="font-mono text-xs opacity-50">
															{isChecked ? "✓" : "+"}
														</span>
													</button>
												);
											})}
										</div>
									</div>
								)}

								{/* Step 3: Tactile Slide Budget selectors */}
								{step === 3 && (
									<div className="flex flex-col gap-3">
										<label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground font-body">
											Estimated Scoping Budget
										</label>

										<div className="grid grid-cols-2 gap-2.5">
											{BUDGET_BRACKETS.map((bracket) => {
												const isSelected = selectedBudget === bracket;
												return (
													<button
														key={bracket}
														type="button"
														onClick={() => setSelectedBudget(bracket)}
														className={cn(
															"relative py-4 px-3 text-center text-xs rounded-xl border transition-all cursor-pointer bg-transparent font-body overflow-hidden",
															isSelected
																? "border-black font-semibold text-black"
																: "border-black/[0.08] hover:border-black/30 text-muted-foreground",
														)}
													>
														{/* Slide effect backing pill */}
														{isSelected && (
															<motion.div
																layoutId="active-budget-pill"
																className="absolute inset-0 bg-black/[0.03] -z-10"
																transition={{
																	type: "spring",
																	stiffness: 350,
																	damping: 25,
																}}
															/>
														)}
														<div className="flex justify-center items-center gap-1.5">
															<DollarSign className="w-3.5 h-3.5 opacity-50" />
															<span>{bracket}</span>
														</div>
													</button>
												);
											})}
										</div>
									</div>
								)}

								{/* Step 4: Narrative Brief */}
								{step === 4 && (
									<div className="flex flex-col gap-2">
										<label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground font-body">
											Provide client brief context
										</label>
										<textarea
											rows={5}
											value={message}
											onChange={(e) => setMessage(e.target.value)}
											placeholder="Describe target user experiences, visual references, database setups or custom webhooks..."
											className="w-full bg-black/[0.02] border border-black/[0.08] focus:border-black focus:bg-white rounded-xl p-4 text-sm focus:outline-none transition-all resize-none font-body leading-relaxed"
										/>
									</div>
								)}

								{/* Form Controls */}
								<div className="flex justify-between items-center mt-6 pt-4 border-t border-black/[0.05]">
									{step > 1 ? (
										<button
											onClick={prevStep}
											type="button"
											className="px-4 py-2 border border-black/[0.08] text-xs font-semibold rounded-xl hover:border-black/30 cursor-pointer bg-transparent font-body transition-colors"
										>
											Back
										</button>
									) : (
										<div />
									)}

									{step < 4 ? (
										<button
											onClick={nextStep}
											type="button"
											className="px-5 py-2.5 bg-black text-white text-xs font-bold rounded-xl hover:opacity-85 cursor-pointer font-body flex items-center gap-1.5 transition-all"
										>
											Continue <ArrowRight className="w-3.5 h-3.5" />
										</button>
									) : (
										<button
											onClick={handleSubmit}
											disabled={isSubmitting}
											type="button"
											className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl cursor-pointer disabled:opacity-50 font-body flex items-center gap-1.5 transition-all shadow-md"
										>
											{isSubmitting ? "Syncing..." : "Submit Scoping File"}
										</button>
									)}
								</div>
							</motion.div>
						)}
					</AnimatePresence>
				</div>
			</div>

			{/* Contact Footer */}
			<div className="w-full border-t border-black/[0.08] pt-6 flex flex-col md:flex-row justify-between items-center gap-6">
				<div className="flex items-center gap-6">
					<a
						href="https://linkedin.com"
						target="_blank"
						rel="noopener noreferrer"
						className="text-xs text-muted-foreground hover:text-black transition-colors font-body font-semibold"
					>
						(LinkedIn)
					</a>
					<a
						href="https://x.com"
						target="_blank"
						rel="noopener noreferrer"
						className="text-xs text-muted-foreground hover:text-black transition-colors font-body font-semibold"
					>
						(x.com)
					</a>
				</div>
				<span className="text-xs text-muted-foreground font-body">
					The Company Studio ✤ © {new Date().getFullYear()}
				</span>
			</div>
		</div>
	);
}
