import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function CustomCursor() {
	const cursorRef = useRef<HTMLDivElement>(null);
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		const isTouch = window.matchMedia("(pointer: coarse)").matches;
		if (isTouch) return;

		const cursor = cursorRef.current;
		if (!cursor) return;

		document.body.style.cursor = "none";
		setIsVisible(true);

		const xTo = gsap.quickTo(cursor, "x", { duration: 0.5, ease: "power3.out" });
		const yTo = gsap.quickTo(cursor, "y", { duration: 0.5, ease: "power3.out" });

		gsap.set(cursor, { xPercent: -50, yPercent: -50, x: -100, y: -100 });

		const onMouseMove = (e: MouseEvent) => {
			xTo(e.clientX);
			yTo(e.clientY);
		};

		const onMouseOver = (e: MouseEvent) => {
			const target = e.target as HTMLElement;
			if (!target) return;
			const isLink = target.closest("a, button, [role='button'], .cursor-pointer, [data-cursor-label]");
			if (isLink) {
				gsap.to(cursor, { scale: 2.5, duration: 0.3, ease: "power2.out" });
			} else {
				gsap.to(cursor, { scale: 1, duration: 0.3, ease: "power2.out" });
			}
		};

		window.addEventListener("mousemove", onMouseMove);
		window.addEventListener("mouseover", onMouseOver);

		return () => {
			window.removeEventListener("mousemove", onMouseMove);
			window.removeEventListener("mouseover", onMouseOver);
			document.body.style.cursor = "auto";
		};
	}, []);

	if (!isVisible) return null;

	return (
		<div
			ref={cursorRef}
			className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#181818] pointer-events-none z-[9999] mix-blend-difference"
		/>
	);
}
