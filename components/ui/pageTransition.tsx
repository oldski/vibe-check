'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

type PageTransitionProps = {
	children: ReactNode;
};

const pageVariants = {
	initial: {
		opacity: 0,
		y: 8,
	},
	animate: {
		opacity: 1,
		y: 0,
	},
	exit: {
		opacity: 0,
		y: -8,
	},
};

const pageTransition = {
	type: 'tween',
	ease: 'easeInOut',
	duration: 0.2,
} as const;

export default function PageTransition({ children }: PageTransitionProps) {
	return (
		<motion.div
			initial="initial"
			animate="animate"
			exit="exit"
			variants={pageVariants}
			transition={pageTransition}
			className="w-full"
		>
			{children}
		</motion.div>
	);
}
