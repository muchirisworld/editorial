import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SplitTextProps {
	text: string;
	className?: string;
	delay?: number;
}

export function SplitText({ text, className = "", delay = 0 }: SplitTextProps) {
	const containerRef = useRef<HTMLHeadingElement>(null);

	useEffect(() => {
		const container = containerRef.current;
		if (!container) return;

		const chars = container.querySelectorAll(".char");
		if (chars.length === 0) return;

		// Set initial state
		gsap.set(chars, { y: "105%", opacity: 0 });

		const anim = gsap.to(chars, {
			y: "0%",
			opacity: 1,
			duration: 0.85,
			ease: "power4.out",
			stagger: 0.015,
			delay: delay,
			scrollTrigger: {
				trigger: container,
				start: "top 90%", // Trigger slightly before it gets fully in view
				toggleActions: "play none none none",
			},
		});

		return () => {
			anim.kill();
			if (anim.scrollTrigger) anim.scrollTrigger.kill();
		};
	}, [delay]);

	const words = text.split(" ");

	return (
		<h2 ref={containerRef} className={`flex flex-wrap overflow-hidden ${className}`}>
			{words.map((word, wordIdx) => (
				<span key={wordIdx} className="inline-block whitespace-nowrap mr-[0.25em] overflow-hidden py-1">
					{word.split("").map((char, charIdx) => (
						<span
							key={charIdx}
							className="char inline-block"
							style={{ transform: "translateY(105%)" }}
						>
							{char}
						</span>
					))}
				</span>
			))}
		</h2>
	);
}
