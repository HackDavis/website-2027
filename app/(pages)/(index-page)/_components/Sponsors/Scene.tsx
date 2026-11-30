import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';

/**
 * Converts design px on the Figma artboard into a length that scales with the
 * section width (`--u` is set on the scene below).
 */
export const u = (n: number) => `calc(var(--u) * ${n})`;

type ArtProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  src?: string;
  /** Background for plain shapes. */
  color?: string;
  /** Mirror horizontally, to reuse a drawing facing the other way. */
  flip?: boolean;
  /** Gently bob up and down (the frog). */
  float?: boolean;
  className?: string;
};

/** One object in the scene, placed at design-px coordinates. */
export function Art({
  x,
  y,
  w,
  h,
  src,
  color,
  flip,
  float,
  className,
}: ArtProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute ${
        float ? 'animate-sponsor-float motion-reduce:animate-none' : ''
      } ${className ?? ''}`}
      style={{
        left: u(x),
        top: u(y),
        width: u(w),
        height: u(h),
        background: color,
      }}
    >
      {src && (
        <Image
          src={src}
          alt=""
          fill
          draggable={false}
          className={flip ? '-scale-x-100' : undefined}
        />
      )}
    </div>
  );
}

export function Pebble(props: Pick<ArtProps, 'x' | 'y' | 'w' | 'h'>) {
  return <Art {...props} color="#ececec" className="rounded-t-[100px]" />;
}

type SceneProps = {
  /** Width of the Figma artboard the coordinates are measured on. */
  width: number;
  height: number;
  className: string;
  children: ReactNode;
};

export default function Scene({
  width,
  height,
  className,
  children,
}: SceneProps) {
  return (
    <div
      className={`relative w-full select-none [--u:calc(100cqw/var(--artboard))] ${className}`}
      style={{ '--artboard': width, height: u(height) } as CSSProperties}
    >
      {children}
    </div>
  );
}
