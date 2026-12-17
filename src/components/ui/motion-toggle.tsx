import { Pause, Play } from 'lucide-react';

import {
  setAnimationsEnabled,
  useAnimationsEnabled,
} from '@/lib/motionPreference';

import { setSnowEnabled } from './snowfall';

export function MotionToggle() {
  const enabled = useAnimationsEnabled();
  const ToggleIcon = enabled ? Pause : Play;
  const label = enabled ? `Pause animations` : `Play animations`;

  return (
    <button
      type="button"
      onClick={() => {
        setAnimationsEnabled(!enabled);
        if (enabled) setSnowEnabled(false);
      }}
      aria-label={label}
      title={label}
      className="focus-visible:ring-primary flex cursor-pointer items-center justify-center rounded-full border p-1 text-gray-500 transition outline-none hover:text-pink-600 focus-visible:ring-2"
    >
      <ToggleIcon className="h-4 w-4 fill-current p-px" aria-hidden="true" />
    </button>
  );
}
