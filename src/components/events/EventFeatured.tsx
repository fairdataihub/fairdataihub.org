// components/events/EventFeatured.tsx
'use client';

import { Icon } from '@iconify/react';
import Image from 'next/image';
import Link from 'next/link';

import EventDates from '@/components/events/EventDates';

type FeaturedProps = {
  slug: string;
  title: string;
  subtitle?: string;
  startDateTime: string;
  endDateTime: string;
  type?: string;
  location?: string;
  heroImage?: string;
};

export default function EventFeatured({
  slug,
  title,
  subtitle,
  startDateTime,
  endDateTime,
  type,
  location,
  heroImage,
}: FeaturedProps) {
  return (
    <Link
      href={`/events/${slug}`}
      className="group focus-visible:ring-primary block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
    >
      <article className="mx-auto w-full overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {heroImage ? (
          <div className="relative aspect-video w-full overflow-hidden">
            <Image
              src={heroImage}
              alt=""
              fill
              priority={false}
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 80vw, 1200px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />

            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/10 via-black/0 to-black/0" />
          </div>
        ) : (
          <div className="h-24 w-full bg-[radial-gradient(ellipse_at_center,rgba(205,50,159,0.15),transparent_70%)] sm:h-28" />
        )}

        <div className="p-5 sm:p-6">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span className="bg-primary inline-flex items-center rounded-lg border border-white px-2 py-0.5">
              <EventDates
                startDateTime={startDateTime}
                endDateTime={endDateTime}
              />
            </span>

            <div className="flex flex-wrap items-center gap-2">
              {type && (
                <span className="rounded-full border border-slate-300 px-2 py-0.5 text-[11px]">
                  {type}
                </span>
              )}

              {location && (
                <span className="rounded-full border border-slate-300 px-2 py-0.5 text-[11px]">
                  {location}
                </span>
              )}
            </div>
          </div>

          <h2 className="group-hover:text-primary text-2xl leading-tight font-bold text-balance text-slate-900 transition-all group-hover:underline sm:text-3xl">
            {title}
          </h2>

          {subtitle && (
            <p className="mt-2 max-w-3xl text-base text-slate-700 sm:text-lg">
              {subtitle}
            </p>
          )}

          {/* Styled CTA, not a link (the whole card already is) */}
          <span className="group-hover:text-primary mt-4 inline-flex items-center text-sm font-medium underline-offset-4 group-hover:underline">
            View details
            <Icon
              icon="solar:arrow-right-broken"
              className="ml-1 inline-block h-4 w-4"
              aria-hidden
            />
          </span>
        </div>
      </article>
    </Link>
  );
}
