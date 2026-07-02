import { useEffect, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";

export function PageTransition() {
	const location = useLocation();
	const [animating, setAnimating] = useState(false);
	const [key, setKey] = useState(location.pathname);

	useEffect(() => {
		if (location.pathname !== key) {
			setAnimating(true);
			setKey(location.pathname);
		}
	}, [location.pathname, key]);

	return (
		<AnimatePresence mode="wait">
			{animating && (
				<motion.div
					key="curtain"
					initial={{ clipPath: "inset(0 0 100% 0)" }}
					animate={{
						clipPath: [
							"inset(0 0 100% 0)", // start at top
							"inset(0 0 0% 0)",   // middle cover
							"inset(100% 0 0 0)"  // exit to bottom
						]
					}}
					transition={{
						duration: 0.8,
						times: [0, 0.45, 1],
						ease: [0.76, 0, 0.24, 1] // Awwwards signature cubic ease
					}}
					onAnimationComplete={() => setAnimating(false)}
					className="fixed inset-0 bg-[#181818] z-[99999]"
				/>
			)}
		</AnimatePresence>
	);
}
