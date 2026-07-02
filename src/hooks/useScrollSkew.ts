import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useScrollSkew(deps: any[] = []) {
	useEffect(() => {
		const isTouch = window.matchMedia("(pointer: coarse)").matches;
		if (isTouch) return;

		const elements = document.querySelectorAll(".skew-elem");
		if (elements.length === 0) return;

		const proxy = { skew: 0 };
		const skewSetters = Array.from(elements).map((el) =>
			gsap.quickTo(el, "skewY", { duration: 0.6, ease: "power3" })
		);
		const clamp = gsap.utils.clamp(-6, 6); // Max 6deg skew for premium feel

		const trigger = ScrollTrigger.create({
			onUpdate: (self) => {
				const skew = clamp(self.getVelocity() / -400);
				if (Math.abs(skew) > Math.abs(proxy.skew)) {
					proxy.skew = skew;
					gsap.to(proxy, {
						skew: 0,
						duration: 0.6,
						ease: "power3",
						overwrite: "auto",
						onUpdate: () => {
							for (const setter of skewSetters) {
								setter(proxy.skew);
							}
						},
					});
				}
			},
		});

		return () => {
			trigger.kill();
		};
	}, deps);
}
