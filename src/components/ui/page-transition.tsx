import { useEffect, useRef, useState } from "react";
import { useLocation, useRouter } from "@tanstack/react-router";
import { gsap } from "gsap";

const ROWS = 4;
const COLS = 16;

export function PageTransition() {
	const location = useLocation();
	const router = useRouter();
	const [transitionState, setTransitionState] = useState<"idle" | "leaving" | "entering">("entering");
	const gridRef = useRef<HTMLDivElement>(null);
	const blocksRef = useRef<HTMLDivElement[]>([]);
	const currentPathRef = useRef(location.pathname);

	// Helper to get blocks by row
	const getRowBlocks = (rowNumber: number) => {
		const startIndex = rowNumber * COLS;
		const endIndex = startIndex + COLS;
		return blocksRef.current.slice(startIndex, endIndex);
	};

	// 1. Leave Animation: sweeps shutters closed (scaleX: 0 -> 1)
	const animateIn = (onComplete: () => void) => {
		const tl = gsap.timeline({ onComplete });
		for (let r = 0; r < ROWS; r++) {
			const rowBlocks = getRowBlocks(r);
			const isEven = r % 2 === 0;

			tl.to(rowBlocks, {
				scaleX: 1,
				duration: 0.6,
				ease: "power3.inOut",
				stagger: {
					each: 0.025,
					from: isEven ? "start" : "end",
				}
			}, "<");
		}
		return tl;
	};

	// 2. Enter Animation: sweeps shutters open (scaleX: 1 -> 0)
	const animateOut = (onComplete: () => void) => {
		const tl = gsap.timeline({ onComplete });
		for (let r = 0; r < ROWS; r++) {
			const rowBlocks = getRowBlocks(r);
			const isEven = r % 2 === 0;

			tl.to(rowBlocks, {
				scaleX: 0,
				duration: 0.6,
				ease: "power3.inOut",
				stagger: {
					each: 0.025,
					from: isEven ? "start" : "end",
				}
			}, "<");
		}
		return tl;
	};

	// Initialize scale on mount and play initial reveal
	useEffect(() => {
		// Set all blocks to scaleX: 1 (fully closed) initially
		gsap.set(blocksRef.current, { scaleX: 1 });
		// Animate open
		const tl = animateOut(() => setTransitionState("idle"));
		return () => {
			tl.kill();
		};
	}, []);

	// Intercept link clicks globally for smooth page-leave animations
	useEffect(() => {
		const handleLinkClick = (e: MouseEvent) => {
			if (transitionState !== "idle") return;

			const target = e.target as HTMLElement;
			const anchor = target.closest("a");
			if (!anchor) return;

			// Skip external links or new-tab links
			const href = anchor.getAttribute("href");
			if (!href || href.startsWith("http") || href.startsWith("//") || anchor.getAttribute("target") === "_blank") {
				return;
			}

			// Skip if it has a data-no-transition attribute
			if (anchor.hasAttribute("data-no-transition")) {
				return;
			}

			// Don't intercept modifier clicks
			if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
				return;
			}

			e.preventDefault();
			setTransitionState("leaving");
			animateIn(() => {
				router.navigate({ to: href as any });
			});
		};

		document.addEventListener("click", handleLinkClick, true);
		return () => {
			document.removeEventListener("click", handleLinkClick, true);
		};
	}, [transitionState, router]);

	// Listen for URL/path updates to trigger the enter animation
	useEffect(() => {
		if (location.pathname !== currentPathRef.current) {
			currentPathRef.current = location.pathname;

			if (transitionState === "leaving") {
				// The path changed because of our click interceptor
				// The shutters are closed (scaleX: 1). Now sweep them open!
				setTransitionState("entering");
				animateOut(() => setTransitionState("idle"));
			} else {
				// Path changed from other means (back/forward button)
				// The shutters are currently open. We should instantly close them and then sweep open!
				setTransitionState("entering");
				gsap.set(blocksRef.current, { scaleX: 1 });
				animateOut(() => setTransitionState("idle"));
			}
		}
	}, [location.pathname, transitionState]);

	// Pre-generate grid blocks metadata
	const blocks = [];
	for (let r = 0; r < ROWS; r++) {
		for (let c = 0; c < COLS; c++) {
			blocks.push({
				id: `${r}-${c}`,
				r,
				c,
				transformOrigin: r % 2 === 0 ? "left" : "right",
				style: {
					position: "absolute" as const,
					width: `calc(100% / ${COLS} + 1px)`,
					height: `calc(100% / ${ROWS} + 1px)`,
					left: `${(c * 100) / COLS}%`,
					top: `${(r * 100) / ROWS}%`,
					transformOrigin: r % 2 === 0 ? "left" : "right",
					backgroundColor: "#181818",
					willChange: "transform",
				},
			});
		}
	}

	return (
		<div
			ref={gridRef}
			className="fixed inset-0 z-[99999] overflow-hidden select-none"
			style={{
				pointerEvents: transitionState === "idle" ? "none" : "auto",
			}}
		>
			{blocks.map((block, idx) => (
				<div
					key={block.id}
					ref={(el) => {
						if (el) {
							blocksRef.current[idx] = el;
						}
					}}
					style={block.style}
				/>
			))}
		</div>
	);
}
