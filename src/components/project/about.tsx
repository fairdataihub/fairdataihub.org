// components/project/about.tsx
import { Icon } from '@iconify/react';

export interface AboutFeature {
  icon: string;
  title: string;
  description: string;
  link?: {
    text: string;
    href: string;
    target?: string;
    rel?: string;
  };
}

export interface ProjectAboutProps {
  title?: string;
  description: string;
  features: AboutFeature[];
}

export default function ProjectAbout({
  title = `Overview`,
  description,
  features,
}: ProjectAboutProps) {
  const gridCols = features.length > 3 ? `md:grid-cols-2` : `md:grid-cols-3`;

  return (
    <section className="mx-auto max-w-screen-2xl px-4 py-10 sm:px-6 lg:px-10">
      <div className="text-center lg:text-left">
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
          {title}
        </h2>

        <p className="font-asap mt-3 text-base text-stone-700 sm:text-lg lg:mt-4">
          {description}
        </p>
      </div>

      <div className={`mt-12 grid gap-6 ${gridCols}`}>
        {features.map((feature, index) => (
          <div
            key={index}
            className="group rounded-xl border border-pink-100 bg-gray-50 p-6 transition-all duration-300 hover:border-pink-300 hover:shadow-[0_8px_30px_rgba(219,39,119,0.08)]"
          >
            <div className="mb-3 flex items-center gap-3">
              <div className="bg-primary/10 text-primary-dark group-hover:bg-primary/20 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:shadow-[0_0_16px_rgba(219,39,119,0.25)]">
                <Icon icon={feature.icon} width={38} height={38} />
              </div>

              <h3 className="text-xl font-semibold text-stone-900">
                {feature.title}
              </h3>
            </div>

            <div>
              <p className="font-asap mt-2 text-base leading-relaxed text-stone-700">
                {feature.description}
              </p>

              {feature.link && (
                <div className="mt-3 inline-flex md:mt-2">
                  <a
                    href={feature.link.href}
                    target={feature.link.target}
                    rel={feature.link.rel}
                    className="group/link text-primary-dark relative inline-flex items-center gap-1 text-sm font-semibold transition-colors duration-300 hover:text-pink-700"
                  >
                    <span className="relative z-20 inline-flex items-center gap-1">
                      {feature.link.text}

                      <Icon
                        icon="solar:arrow-right-broken"
                        width={18}
                        height={18}
                      />
                    </span>

                    <span className="absolute -bottom-1 left-1/2 h-0.5 w-0 bg-pink-600 transition-all duration-300 group-hover/link:left-0 group-hover/link:w-full" />
                  </a>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
