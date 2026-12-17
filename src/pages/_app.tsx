import { MotionConfig } from 'motion/react';
import { AppProps } from 'next/app';
import { ThemeProvider } from 'next-themes';
import { useEffect } from 'react';

import '@/styles/global.css';
import '@/styles/highlightjs.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import { useAnimationsEnabled } from '@/lib/motionPreference';

import Layout from '../components/layout/layout';

export default function MyApp({ Component, pageProps }: AppProps) {
  const animationsEnabled = useAnimationsEnabled();

  // Lets global.css stop CSS-only animations too.
  useEffect(() => {
    document.documentElement.toggleAttribute(
      `data-animations-paused`,
      !animationsEnabled,
    );
  }, [animationsEnabled]);

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <MotionConfig reducedMotion={animationsEnabled ? `never` : `always`}>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </MotionConfig>
    </ThemeProvider>
  );
}
