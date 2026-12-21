import { Icon } from '@iconify/react';
import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import React from 'react';

export type ProjectImage = {
  src: string | StaticImageData;
  kind: 'logo' | 'illustration';
};

// How each kind of image sits inside the card's image area
const IMAGE_CLASSES: Record<ProjectImage['kind'], string> = {
  logo: 'object-contain px-12 py-7',
  illustration: 'object-contain p-2',
};

export type Project = {
  slug: string; // ex: '/projects/codefair'
  title: string;
  subtitle?: string;
  description: string;
  image: ProjectImage;
  badges?: string[];
};

type ProjectCardProps = {
  project: Project;
  /** Smaller card with only a small logo, used for completed projects */
  compact?: boolean;
};

export default function ProjectCard({
  project,
  compact = false,
}: ProjectCardProps) {
  const { slug, title, subtitle, description, image, badges } = project;

  return (
    <Link
      href={slug}
      className="group focus-visible:ring-primary block h-full touch-manipulation rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
    >
      <article className="relative flex h-full flex-col overflow-hidden rounded-xl border border-stone-200 bg-white/90 shadow-sm transition-all duration-300 hover:border-pink-300">
        {compact ? (
          <div className="relative mx-4 mt-4 h-10">
            <Image
              src={image.src}
              alt=""
              fill
              sizes="200px"
              className="object-contain object-left"
              draggable={false}
            />
          </div>
        ) : (
          <div className="relative h-44 w-full overflow-hidden bg-linear-to-b from-stone-50 to-white dark:from-stone-900 dark:to-stone-900">
            <Image
              src={image.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className={`transform-gpu transition-transform duration-300 group-hover:scale-105 group-focus-visible:scale-105 ${IMAGE_CLASSES[image.kind]}`}
              draggable={false}
            />
          </div>
        )}

        <div className="flex flex-1 flex-col gap-2 p-4">
          <h3 className="group-active:text-primary text-lg font-semibold text-stone-900 transition-colors group-hover:text-stone-950 dark:text-stone-100 dark:group-hover:text-white dark:group-active:text-white">
            {title}
          </h3>

          {subtitle && (
            <p className="text-sm font-medium text-stone-600 dark:text-stone-300">
              {subtitle}
            </p>
          )}

          <p className="font-asap text-sm leading-6 text-stone-700 dark:text-stone-300">
            {description}
          </p>

          {!!badges?.length && (
            <div className="mt-1 flex flex-wrap gap-1.5">
              {badges.map((b) => (
                <span
                  key={b}
                  className="rounded border border-pink-300/70 bg-pink-50 px-2 py-0.5 text-[11px] text-pink-700 transition-colors group-hover:border-pink-400 group-active:border-pink-400 dark:border-stone-700 dark:text-stone-300"
                >
                  {b}
                </span>
              ))}
            </div>
          )}

          <div className="mt-auto flex pt-2">
            <div className="relative ml-auto inline-flex items-center gap-2 pl-1">
              <span className="group-hover:text-primary group-active:text-primary text-xs text-stone-500 transition-colors dark:text-stone-400">
                Learn more
              </span>

              <Icon
                icon="solar:arrow-right-broken"
                className="group-hover:text-primary group-active:text-primary h-4 w-4 transition-colors"
                aria-hidden="true"
              />

              <span className="bg-primary absolute -bottom-1 left-1/2 h-0.5 w-0 transition-all duration-300 group-hover:left-0 group-hover:w-full group-active:left-0 group-active:w-full" />
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
