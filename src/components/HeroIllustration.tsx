import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const HeroIllustration = () => {
	const containerRef = useRef<HTMLDivElement | null>(null);
	const connectivityRef = useRef<HTMLImageElement | null>(null);
	const coreRef = useRef<HTMLImageElement | null>(null);
	const ecosystemRef = useRef<HTMLImageElement | null>(null);

	useEffect(() => {
		const conn = connectivityRef.current;
		const core = coreRef.current;
		const eco = ecosystemRef.current;
		if (!conn || !core || !eco) return;

		// entry animation: layer by layer (slower)
		gsap.from([eco, core, conn], {
			scale: 0,
			opacity: 0,
			duration: 1,
			stagger: 0.22,
			ease: 'back.out(1.7)',
		});

		// continuous rotations (slower)
		// gsap.to(conn, {
		// 	rotation: 360,
		// 	duration: 22,
		// 	repeat: -1,
		// 	ease: 'linear',
		// 	transformOrigin: '50% 50%',
		// });

		gsap.to(core, {
			rotation: 360,
			duration: 22,
			repeat: -1,
			ease: 'linear',
			transformOrigin: '50% 50%',
		});

		gsap.to(eco, {
			rotation: -360,
			duration: 46,
			repeat: -1,
			ease: 'linear',
			transformOrigin: '50% 50%',
		});

		return () => {
			gsap.killTweensOf([conn, core, eco]);
		};
	}, []);

	return (
		<div ref={containerRef} className="absolute md:top-[410px] md:right-[10px] -translate-y-1/2 pointer-events-none">
			<div className="relative" style={{ width: '750px', height: '750px' }}>
				{/* Ecosystem - bottom layer (anticlockwise) */}
				<img
					ref={ecosystemRef}
					src="/Ecosystem.png"
					alt="Ecosystem"
					className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full object-cover"
					style={{ width: '700px', height: '700px', zIndex: 10 }}
				/>

				{/* Core - middle layer (anticlockwise) */}
				<img
					ref={coreRef}
					src="/Core.png"
					alt="Core"
					className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full object-cover"
					style={{ width: '310px', height: '310px', zIndex: 30 }}
				/>

				{/* Connectivity - top layer (clockwise) */}
				<img
					ref={connectivityRef}
					src="/Connectivity.png"
					alt="Connectivity"
					className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full object-cover ring-4 ring-white"
					style={{ width: '590px', height: '590px', zIndex: 20 }}
				/>
			</div>
		</div>
	);
};

export default HeroIllustration;
