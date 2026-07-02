import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SVGReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;

		const innerImage = el.querySelector("img, picture, canvas, svg");

		// Set initial state
		gsap.set(el, { clipPath: "inset(100% 0 0 0)" });
		if (innerImage) {
			gsap.set(innerImage, { scale: 1.15 });
		}

		const anim = gsap.to(el, {
			clipPath: "inset(0% 0 0% 0)",
			duration: 1.2,
			ease: "power4.inOut",
			scrollTrigger: {
				trigger: el,
				start: "top 92%",
				toggleActions: "play none none none",
			},
		});

		let imageAnim: gsap.core.Tween | null = null;
		if (innerImage) {
			imageAnim = gsap.to(innerImage, {
				scale: 1,
				duration: 1.2,
				ease: "power4.inOut",
				scrollTrigger: {
					trigger: el,
					start: "top 92%",
					toggleActions: "play none none none",
				},
			});
		}

		return () => {
			anim.kill();
			if (anim.scrollTrigger) anim.scrollTrigger.kill();
			if (imageAnim) {
				imageAnim.kill();
				if (imageAnim.scrollTrigger) imageAnim.scrollTrigger.kill();
			}
		};
	}, []);

	return (
		<div ref={ref} className={`overflow-hidden ${className}`}>
			{children}
		</div>
	);
}
