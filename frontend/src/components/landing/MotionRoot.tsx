'use client';

import type { ReactNode } from 'react';
import { MotionConfig as Config } from 'motion/react';

export function MotionConfig({ children }: { children: ReactNode }) {
  return <Config reducedMotion="user">{children}</Config>;
}
