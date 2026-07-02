import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import gsap from "gsap";

export const Route = createFileRoute("/contact")({ component: ContactPage });

const BUDGET_BRACKETS = ["$5k – $10k", "$10k – $25k", "$25k – $50k", "$50k+"];

const SERVICE_OPTIONS = [
	"Web Experience / Frontend Design",
	"Brand Systems & Identity",
	"CRM & Automation Pipelines",
	"Scheduling & Invoicing Setups",
	"Unified Dashboards & Analytics",
];

function ContactPage() {
	const mainRef = useRef<HTMLDivElement>(null);
	const titleRef = useRef<HTMLHeadingElement>(null);
	const formContainerRef = useRef<HTMLDivElement>(null);

	const [step, setStep] = useState<number>(1);
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [message, setMessage] = useState("");
	const [selectedBudget, setSelectedBudget] = useState("");
	const [selectedServices, setSelectedServices] = useState<string[]>([]);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [isSubmitted, setIsSubmitted] = useState(false);

	useEffect(() => {
		const ctx = gsap.context(() => {
			/* Entrance animation */
			if (titleRef.current) {
				gsap.from(titleRef.current, {
					y: 50,
					opacity: 0,
					duration: 1,
					ease: "power3.out",
				});
			}
		}, mainRef);

		return () => ctx.revert();
	}, []);

	// Slide steps on transition
	useEffect(() => {
		const container = formContainerRef.current;
		if (container) {
			gsap.fromTo(
				container.children,
				{ x: 30, opacity: 0 },
				{ x: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power2.out" },
			);
		}
	}, [step]);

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
				toast.error("Please select at least one capability.");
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
		<div ref={mainRef} className="relative z-10 pt-28 pb-10 section-padding min-h-screen flex flex-col justify-between">
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start mb-16">
				{/* Left Side: Live Scoping Summary Checklist */}
				<div>
					<h1
						ref={titleRef}
						className="leading-none mb-8 font-heading font-semibold"
						style={{
							fontSize: "clamp(36px, 8vw, 76px)",
							letterSpacing: "-0.05em",
						}}
					>
						<span
							style={{
								fontFamily: "var(--font-serif)",
								fontStyle: "italic",
								fontWeight: 400,
								letterSpacing: "-0.03em",
							}}
						>
							Start
						</span>
						<span className="ml-4">Building</span>
					</h1>

					{/* Dynamic Scoping Roadmap */}
					<div className="p-6 border border-black/[0.05] bg-white/20 backdrop-blur-sm rounded-xl mb-8 max-w-md">
						<span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-4">
							Delivery Roadmap Summary
						</span>

						<ul className="flex flex-col gap-3.5">
							{/* Client details milestone */}
							<li className="flex justify-between items-baseline py-2 border-b border-black/[0.04] text-xs">
								<span className="font-semibold font-body">01. General Context</span>
								<span className="text-muted-foreground truncate max-w-[200px]">
									{name ? `${name} (${email})` : "Pending input"}
								</span>
							</li>

							{/* Milestones for selected capabilities */}
							<li className="flex flex-col gap-1 py-2 border-b border-black/[0.04] text-xs">
								<span className="font-semibold font-body block mb-1">02. Selected Milestones</span>
								{selectedServices.length > 0 ? (
									<div className="flex flex-wrap gap-1.5 mt-1">
										{selectedServices.map((opt) => (
											<span
												key={opt}
												className="bg-black/[0.04] text-[10px] px-2 py-1 rounded"
											>
												{opt.split("/")[0].trim()}
											</span>
										))}
									</div>
								) : (
									<span className="text-muted-foreground italic">None selected</span>
								)}
							</li>

							{/* Budget scoping depth */}
							<li className="flex justify-between items-baseline py-2 border-b border-black/[0.04] text-xs">
								<span className="font-semibold font-body">03. Estimated Scoping Depth</span>
								<span className="text-muted-foreground">
									{selectedBudget ? selectedBudget : "Pending selection"}
								</span>
							</li>
						</ul>
					</div>

					{/* 3D Moka pot pot details */}
					<div className="flex flex-col items-center justify-center p-6 border border-black/[0.04] bg-white/10 rounded-xl max-w-sm">
						<img
							src="https://framerusercontent.com/images/SRdJpd2k6rJLlOIevZ6bommO0.png"
							alt="3D Moka pot"
							className="w-40 h-auto"
						/>
						<span
							className="mt-3 text-xs font-body text-muted-foreground"
						>
							phone.obj
						</span>
					</div>
				</div>

				{/* Right Side: Step-by-Step Scoping Form */}
				<div ref={formContainerRef}>
					{isSubmitted ? (
						<div className="p-8 border border-emerald-500/20 bg-emerald-500/[0.02] rounded-xl text-center">
							<span
								style={{
									fontFamily: "var(--font-serif)",
									fontStyle: "italic",
									fontSize: "64px",
									color: "#10b981",
								}}
							>
								Thank You.
							</span>
							<p className="body-text mt-4">
								We've received your request. Our team is reviewing the project scope and we'll reach out to schedule a scoping call soon.
							</p>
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
								className="mt-6 text-sm underline hover:opacity-60 bg-transparent border-none outline-none cursor-pointer font-body"
								type="button"
							>
								Submit another inquiry
							</button>
						</div>
					) : (
						<div className="flex flex-col gap-6 bg-white/30 backdrop-blur-sm p-6 md:p-8 rounded-xl border border-black/[0.03]">
							{/* Form step title */}
							<div className="flex justify-between items-baseline border-b border-black/[0.05] pb-4">
								<span className="text-xs uppercase font-bold tracking-wider text-muted-foreground font-body">
									Step {step} of 4
								</span>
								<span className="text-xs font-semibold font-body">
									{step === 1
										? "Context"
										: step === 2
											? "Capabilities"
											: step === 3
												? "Budget"
												: "Brief"}
								</span>
							</div>

							{/* Step 1: Context */}
							{step === 1 && (
								<div className="flex flex-col gap-6">
									<div className="flex flex-col gap-2">
										<label
											className="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-body"
											htmlFor="name"
										>
											What should we call you?
										</label>
										<input
											type="text"
											id="name"
											value={name}
											onChange={(e) => setName(e.target.value)}
											placeholder="Your name or company"
											className="w-full bg-black/[0.03] border border-black/[0.08] focus:border-black rounded-lg px-4 py-3 text-sm focus:outline-none transition-colors font-body"
											required
										/>
									</div>

									<div className="flex flex-col gap-2">
										<label
											className="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-body"
											htmlFor="email"
										>
											Where should we write back?
										</label>
										<input
											type="email"
											id="email"
											value={email}
											onChange={(e) => setEmail(e.target.value)}
											placeholder="you@domain.com"
											className="w-full bg-black/[0.03] border border-black/[0.08] focus:border-black rounded-lg px-4 py-3 text-sm focus:outline-none transition-colors font-body"
											required
										/>
									</div>
								</div>
							)}

							{/* Step 2: Capabilities */}
							{step === 2 && (
								<div className="flex flex-col gap-3">
									<label
										className="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-body"
									>
										What capabilities do you need?
									</label>
									<div className="flex flex-col gap-2">
										{SERVICE_OPTIONS.map((opt) => {
											const isChecked = selectedServices.includes(opt);
											return (
												<button
													key={opt}
													type="button"
													onClick={() => toggleService(opt)}
													className={`w-full text-left p-3.5 rounded-lg border text-sm flex justify-between items-center transition-all bg-transparent cursor-pointer font-body ${
														isChecked
															? "border-black bg-black/[0.02]"
															: "border-black/[0.08] hover:border-black/30"
													}`}
												>
													<span>{opt}</span>
													<span className="font-mono text-xs opacity-50">
														{isChecked ? "✓" : "+"}
													</span>
												</button>
											);
										})}
									</div>
								</div>
							)}

							{/* Step 3: Budget */}
							{step === 3 && (
								<div className="flex flex-col gap-3">
									<label
										className="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-body"
									>
										Estimated Budget
									</label>
									<div className="grid grid-cols-2 gap-2">
										{BUDGET_BRACKETS.map((bracket) => {
											const isSelected = selectedBudget === bracket;
											return (
												<button
													key={bracket}
													type="button"
													onClick={() => setSelectedBudget(bracket)}
													className={`py-3.5 text-center text-xs rounded-lg border transition-all bg-transparent cursor-pointer font-body ${
														isSelected
															? "border-black bg-black/[0.03] font-semibold"
															: "border-black/[0.08] hover:border-black/30 text-muted-foreground"
													}`}
												>
													{bracket}
												</button>
											);
										})}
									</div>
								</div>
							)}

							{/* Step 4: Brief & Submit */}
							{step === 4 && (
								<div className="flex flex-col gap-2">
									<label
										className="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-body"
										htmlFor="message"
									>
										Tell us about the project
									</label>
									<textarea
										id="message"
										rows={4}
										value={message}
										onChange={(e) => setMessage(e.target.value)}
										placeholder="Tell us about your brand, workflow bottlenecks, goals..."
										className="w-full bg-black/[0.03] border border-black/[0.08] focus:border-black rounded-lg p-4 text-sm focus:outline-none transition-colors resize-none font-body"
									/>
								</div>
							)}

							{/* Navigation Buttons inside configurator */}
							<div className="flex justify-between items-center mt-6">
								{step > 1 ? (
									<button
										onClick={prevStep}
										type="button"
										className="px-4 py-2 border border-black/[0.08] text-xs font-medium rounded-lg hover:border-black/30 cursor-pointer bg-transparent font-body"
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
										className="px-6 py-2.5 bg-black text-white text-xs font-medium rounded-lg hover:opacity-85 cursor-pointer font-body"
									>
										Continue
									</button>
								) : (
									<button
										onClick={handleSubmit}
										disabled={isSubmitting}
										type="button"
										className="px-6 py-2.5 bg-emerald-600 text-white text-xs font-semibold rounded-lg hover:bg-emerald-700 cursor-pointer disabled:opacity-50 font-body"
									>
										{isSubmitting ? "Sending..." : "Submit Scoping"}
									</button>
								)}
							</div>
						</div>
					)}
				</div>
			</div>

			{/* Contact Bottom Bar */}
			<div className="w-full border-t border-black/[0.08] pt-6 flex flex-col md:flex-row justify-between items-center gap-6">
				<div className="flex items-center gap-6">
					<a
						href="https://linkedin.com"
						target="_blank"
						rel="noopener noreferrer"
						className="text-xs text-muted-foreground hover:text-black transition-colors font-body"
					>
						(LinkedIn)
					</a>
					<a
						href="https://x.com"
						target="_blank"
						rel="noopener noreferrer"
						className="text-xs text-muted-foreground hover:text-black transition-colors font-body"
					>
						(x.com)
					</a>
				</div>
				<span
					className="text-xs text-muted-foreground font-body"
				>
					The Company Studio ✤ © {new Date().getFullYear()}
				</span>
			</div>
		</div>
	);
}
