import { ReactNode } from "react";

type GlassCardProps = {
	className?: string;
	children: ReactNode;
	role?: string;
};

export default function GlassCard({ className, children, role }: GlassCardProps) {
	return (
		<div
			role={role}
			className={`glass p-8 transition-transform hover:scale-[1.02]${className ? ` ${className}` : ""}`}
		>
			{children}
		</div>
	);
}


