import { useState } from 'react';

function detectTouchDevice(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(pointer: coarse)').matches;
}

export function useIsTouchDevice(): boolean {
  const [isTouch] = useState<boolean>(detectTouchDevice);
  return isTouch;
}
