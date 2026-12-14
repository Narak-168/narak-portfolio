/** @format */

"use client";

import React from "react";
import Image from "next/image";
import { Project } from "@/data/portfolio-data";
import { ChevronRight, ExternalLink } from "lucide-react";
import { SiFigma, SiGithub } from "react-icons/si";
import { useTranslation } from "@/hooks/useTranslation";

interface ProjectCardProps {
	project: Project;
	onSelect: (project: Project) => void;
}

// Plain element on purpose: per-card in-view animations re-trigger while the carousel scrolls
export function ProjectCard({ project, onSelect }: ProjectCardProps) {
	const { t } = useTranslation();

	// Same rules as the detail modal: UX/UI projects use liveUrl for Figma, coding
	// projects may add a figmaUrl and show a live demo unless they are console apps
	const figmaHref =
		project.figmaUrl || (project.projectType === "uxui" ? project.liveUrl : "");

	const links = [
		project.githubUrl && {
			label: "GitHub",
			href: project.githubUrl,
			Icon: SiGithub,
		},
		figmaHref && {
			label: "Figma",
			href: figmaHref,
			Icon: SiFigma,
		},
		project.liveUrl &&
			project.projectType === "coding" &&
			project.statusTag !== "Console" && {
				label: t("projects.liveDemo"),
				href: project.liveUrl,
				Icon: ExternalLink,
			},
	].filter(Boolean) as {
		label: string;
		href: string;
		Icon: React.ComponentType<{ className?: string }>;
	}[];

	return (
		<article className='group relative shrink-0 snap-start w-[85vw] max-w-[400px] sm:w-[400px] flex flex-col tile-gray p-6 sm:p-7 pb-16 sm:pb-16 overflow-hidden'>
			{/* Whole card opens the detail view */}
			<button
				onClick={() => onSelect(project)}
				className='absolute inset-0 z-20 rounded-[28px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]'
				aria-label={`View details for ${project.title}`}
			/>

			{/* Visual */}
			<div className='relative mb-7 w-full aspect-[842/595] rounded-2xl overflow-hidden'>
				<Image
					src={project.previewImage}
					alt={project.title}
					fill
					sizes='(min-width: 640px) 400px, 85vw'
					className='object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]'
				/>
			</div>

			{/* Copy */}
			<p className='text-sm font-semibold text-[#0066cc] dark:text-[#2997ff]'>
				{project.category}
			</p>
			<h3 className='mt-2 text-[26px] sm:text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1d1d1f] dark:text-[#f5f5f7]'>
				{project.title}
			</h3>
			<p className='mt-3 text-[15px] leading-snug text-[#1d1d1f] dark:text-[#f5f5f7]/90 line-clamp-3'>
				{project.shortDescription}
			</p>

			{/* Quick links: only the ones this project actually has */}
			{links.length > 0 && (
				<div className='absolute bottom-5 left-6 sm:left-7 right-16 z-30 flex flex-wrap gap-2'>
					{links.map(({ label, href, Icon }) => (
						<a
							key={label}
							href={href}
							target='_blank'
							rel='noopener noreferrer'
							aria-label={`${label}: ${project.title}`}
							className='inline-flex h-9 items-center gap-1.5 px-3.5 rounded-full bg-white dark:bg-black text-[13px] font-medium text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0066cc] dark:hover:text-[#2997ff] transition-colors'>
							<Icon className='w-3.5 h-3.5' />
							{label}
						</a>
					))}
				</div>
			)}

			{/* Corner affordance */}
			<span
				aria-hidden='true'
				className='absolute bottom-5 right-5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#0071e3] text-white transition-transform duration-300 group-hover:scale-110'>
				<ChevronRight className='w-5 h-5' strokeWidth={2.5} />
			</span>
		</article>
	);
}
