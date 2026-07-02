import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export function Magnetic({ children, range = 0.35 }: { children: React.ReactElement; range?: number }) {
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const element = ref.current;
		if (!element) return;

		// Find the actual interactive child element
		const child = element.firstElementChild as HTMLElement;
		if (!child) return;

		// Use GSAP quickTo for high-performance, smooth spring-based cursor tracking
		const xTo = gsap.quickTo(child, "x", { duration: 0.8, ease: "elastic.out(1, 0.3)" });
		const yTo = gsap.quickTo(child, "y", { duration: 0.8, ease: "elastic.out(1, 0.3)" });

		const handleMouseMove = (e: MouseEvent) => {
			const { clientX, clientY } = e;
			const { height, width, left, top } = element.getBoundingClientRect();
			
			// Compute mouse coordinates relative to the button center
			const x = clientX - (left + width / 2);
			const y = clientY - (top + height / 2);
			
			xTo(x * range);
			yTo(y * range);
		};

		const handleMouseLeave = () => {
			xTo(0);
			yTo(0);
		};

		element.addEventListener("mousemove", handleMouseMove);
		element.addEventListener("mouseleave", handleMouseLeave);

		return () => {
			element.removeEventListener("mousemove", handleMouseMove);
			element.removeEventListener("mouseleave", handleMouseLeave);
		};
	}, [range]);

	return (
		<div ref={ref} className="inline-block">
			{children}
		</div>
	);
}
