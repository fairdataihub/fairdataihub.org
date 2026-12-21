import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import Link from 'next/link';
import Script from 'next/script';
import { useRef } from 'react';

import Seo from '@/components/seo/seo';

const FORM_URL = `https://tally.so/r/mRqBLd`;
const FORM_EMBED_URL = `https://tally.so/embed/mRqBLd?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`;

const linkClass = `rounded-sm font-medium text-primary-dark underline underline-offset-4 outline-none transition hover:text-primary focus-visible:ring-2 focus-visible:ring-primary`;

type TallyWindow = Window & { Tally?: { loadEmbeds: () => void } };

export default function ContactUs() {
  const formRef = useRef<HTMLIFrameElement>(null);

  // If Tally's script is blocked, load the form directly. It can't resize
  // itself in that case, so make it tall enough to reach the submit button.
  const loadFormWithoutScript = () => {
    const iframe = formRef.current;
    if (!iframe || iframe.src) return;
    iframe.height = `600`;
    iframe.src = FORM_EMBED_URL;
  };

  return (
    <div className="relative pt-26">
      {/* onReady also fires when navigating back to this page. */}
      <Script
        src="https://tally.so/widgets/embed.js"
        strategy="afterInteractive"
        onReady={() => (window as TallyWindow).Tally?.loadEmbeds()}
        onError={loadFormWithoutScript}
      />

      <Seo
        templateTitle="Contact Us"
        templateDescription="Contact us for any questions, collaboration requests or comments about the FAIR Data Innovations Hub"
        templateImage="https://fairdataihub.org/thumbnails/contact.png"
        templateUrl="https://fairdataihub.org/contact-us"
      />

      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/2 h-180 w-250 -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(211,75,171,0.30),rgba(211,75,171,0.12)_40%,transparent_75%)] blur-3xl" />
      </div>

      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="container mx-auto grid max-w-7xl gap-10 px-4 pt-8 pb-20 lg:grid-cols-12 lg:gap-16"
      >
        <div className="lg:col-span-5 lg:pt-8">
          <h1 className="text-4xl font-black tracking-tight text-pretty text-stone-900 sm:text-5xl">
            Contact Us
          </h1>

          <p className="font-asap mt-3 max-w-xl text-lg text-stone-700">
            Have a question, feedback on one of our tools, or an idea for a
            collaboration? Send us a message and we&apos;ll be in touch.
          </p>

          <ul className="mt-8 space-y-5 text-stone-700">
            <li className="flex items-start gap-3">
              <Mail
                aria-hidden
                className="text-primary mt-0.5 h-5 w-5 shrink-0"
              />

              <div>
                <h2 className="font-semibold text-stone-900">Email</h2>

                <a href="mailto:info@fairdataihub.org" className={linkClass}>
                  info@fairdataihub.org
                </a>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <MapPin
                aria-hidden
                className="text-primary mt-0.5 h-5 w-5 shrink-0"
              />

              <div>
                <h2 className="font-semibold text-stone-900">Address</h2>

                <address className="not-italic">
                  11107 Roselle St. Ste #211
                  <br />
                  San Diego, CA 92121
                </address>
              </div>
            </li>
          </ul>

          <p className="mt-8 border-t border-stone-200 pt-6 text-stone-700">
            Want to know more first? Browse{` `}
            <Link href="/projects" className={linkClass}>
              our projects
            </Link>
            {` `}
            or{` `}
            <Link href="/team" className={linkClass}>
              meet the team
            </Link>
            .
          </p>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-lg sm:p-8 lg:col-span-7">
          <h2 className="mb-5 text-2xl font-bold text-stone-900">
            Send us a message
          </h2>

          {/* No src here: Tally only sizes the form to its content when it
              sets the src itself from data-tally-src. */}
          <iframe
            ref={formRef}
            data-tally-src={FORM_EMBED_URL}
            width="100%"
            height="440"
            title="FAIR Data Innovations Hub contact form"
            style={{ border: 0 }}
          />

          <p className="mt-4 text-sm text-stone-600">
            Trouble with the form?{` `}
            <a
              href={FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Open it in a new tab
              <ArrowUpRight aria-hidden className="ml-0.5 inline h-4 w-4" />
            </a>
          </p>
        </div>
      </motion.section>
    </div>
  );
}
