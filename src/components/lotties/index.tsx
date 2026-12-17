'use client';

import dynamic from 'next/dynamic';

import { useAnimationsEnabled } from '@/lib/motionPreference';

// import Lottie from 'react-lottie-player';

interface LottieProps {
  animationData: Record<string, unknown>;
  width: number;
  height: number;
}

const PlayerWithNoSSR = dynamic(() => import(`react-lottie-player`), {
  ssr: false,
});

const LottieAnimation: React.FC<LottieProps> = ({
  animationData,
  width,
  height,
}) => {
  const animationsEnabled = useAnimationsEnabled();

  return (
    <div aria-hidden="true">
      <PlayerWithNoSSR
        loop
        animationData={animationData}
        play={animationsEnabled}
        style={{ width, height }}
      />
    </div>
  );
};

export default LottieAnimation;
