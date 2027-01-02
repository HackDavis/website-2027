'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const PHOTOS = [
  "/Images/camera/black.avif",
  "/Images/camera/pink.jpeg",
]

const DURATION = 5000 // ms per photo

export default function Camera() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setTimeout(
      () => setIndex((i) => (i + 1) % PHOTOS.length),
      DURATION
    );
    return () => clearTimeout(id);
  }, [index]);

  const go = (dir: number) => 
      setIndex((i) => (i + dir + PHOTOS.length) % PHOTOS.length);

  const fill = (index / (PHOTOS.length - 1)) * 100;

  return (
    <div>
      <section
        id="camera"
        className="relative w-full bg-[url('/Images/camera/camera_bg.svg')] bg-no-repeat bg-top bg-[position:1vw_top] bg-[length:100%_auto] pb-[25vw]"
      >
        <h1 className="pt-[13vw] text-center text-[3.5rem] max-[760px]:text-[2.5rem] text-[var(--color-teal-3)] font-[var(--font-metropolis)] font-[var(--font-weight-bold)]">
          Come celebrate our past with us!
        </h1>
        <h2 className="text-center text-[1.25rem] max-[760px]:text-[1rem] text-[var(--color-teal-3)] font-[var(--font-metropolis)] font-[var(--font-weight-regular)]">
          We truly could not have done any of this without you. Your support
          means the world!
        </h2>

        <div className="flex justify-center">
          <div className="relative w-[55vw] aspect-[800/550] mt-[3vw]">
            <Image
              src="/Images/camera/digicam.svg"
              alt="digicam"
              width={800}
              height={550}
              className="w-full h-auto"
            />

            {/* screen */}
            <div className="absolute left-[6.5%] top-[31%] w-[48.7%] h-[57.5%] overflow-hidden">
              <Image src={PHOTOS[index]} alt="" fill className="object-cover" />
            </div>

            {/* progress bar */}
            <div className="absolute left-[67.35%] top-[8.9%] w-[18.72%] h-[7.5%] overflow-hidden rounded-[0.6vw] bg-white">
              <div
                className="h-full rounded-[0.6vw] bg-[#00C414] transition-all duration-500"
                style={{ width: `${fill}%` }}
              />
            </div>

            {/* arrows */}
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => go(-1)}
              className="absolute left-[67.8%] top-[60.7%] w-[2.5%]"
            >
              <Image
                src="/Images/camera/left_arrow.svg"
                alt=""
                width={40}
                height={40}
                className="w-full h-auto"
              />
            </button>

            <button
              type="button"
              aria-label="Next photo"
              onClick={() => go(1)}
              className="absolute left-[90.3%] top-[60.7%] w-[2.5%]"
            >
              <Image
                src="/Images/camera/right_arrow.svg"
                alt=""
                width={40}
                height={40}
                className="w-full h-auto"
              />
            </button>
          </div>
        </div>

        <div className="flex justify-center pt-[3vw]">
          <Link
            href="https://hackdavis-2026.devpost.com/project-gallery"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-white)] text-[length:var(--type-subtitle-1-size)] font-[var(--font-weight-semibold)] rounded-full bg-[color:var(--color-teal-3)] px-[1.5rem] py-[0.75rem]"
          >
            VIEW 2026 WINNERS
          </Link>
        </div>
      </section>
    </div>
  );
}
