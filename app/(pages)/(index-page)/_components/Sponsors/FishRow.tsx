import Image from 'next/image';
import type { CSSProperties } from 'react';
import { u } from './Scene';

type Sponsor = { name: string; logo: string; url: string };

type FishRowProps = {
  sponsors: Sponsor[];
  /** Width of the artboard, so the loop always covers the screen. */
  artboard: number;
  y: number;
  /** Left edge of the first fish, in design px. */
  offset: number;
  fish: { w: number; h: number; gap: number };
  /** Reversed rows are mirrored, so the fish face and swim right. */
  reversed?: boolean;
};

const FISH_BODY = '/Images/sponsors/fish.svg';
const HACKDAVIS_LOGO = '/Images/sponsors/logos/hackdavis.svg';
/** Keeps the swim speed the same however many sponsors a row has. */
const SECONDS_PER_FISH = 12;

/** A fish body with a logo on it, sized to fill its parent. */
function FishArt({
  logo,
  logoBox,
  reversed,
}: {
  logo: string;
  /** Tailwind position/size of the logo, as a share of the fish. */
  logoBox: string;
  reversed?: boolean;
}) {
  return (
    <>
      <span className="absolute inset-x-[2.46%] inset-y-[4.25%]">
        <Image src={FISH_BODY} alt="" fill draggable={false} />
      </span>
      {/* Flip the logo back on mirrored rows so it stays readable. */}
      <span className={`absolute ${logoBox} ${reversed ? '-scale-x-100' : ''}`}>
        <Image
          src={logo}
          alt=""
          fill
          sizes="(max-width: 760px) 35vw, 240px"
          className="object-contain"
          draggable={false}
        />
      </span>
    </>
  );
}

function SponsorFish({
  sponsor,
  reversed,
  hidden,
}: {
  sponsor: Sponsor;
  reversed?: boolean;
  hidden: boolean;
}) {
  return (
    <a
      href={sponsor.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={sponsor.name}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className="absolute inset-0 block transition-transform duration-200 hover:scale-105 focus-visible:scale-105"
    >
      <FishArt
        logo={sponsor.logo}
        logoBox="left-[16%] top-[24%] h-[52%] w-[54%]"
        reversed={reversed}
      />
    </a>
  );
}

/** A looping row of sponsor fish. Hovering the row pauses it. */
export default function FishRow({
  sponsors,
  artboard,
  y,
  offset,
  fish,
  reversed,
}: FishRowProps) {
  // Each set is the HackDavis fish followed by this row's sponsors.
  const setSize = sponsors.length + 1;
  const setWidth = setSize * (fish.w + fish.gap);
  // The track starts one set to the left and slides one set per loop, so it
  // needs enough copies to still reach the right edge at the end of a loop.
  const copies = Math.ceil((artboard - offset) / setWidth) + 2;

  return (
    <div
      className={`group absolute left-0 w-full ${
        reversed ? '-scale-x-100' : ''
      }`}
      style={{ top: u(y), height: u(fish.h) }}
    >
      <ul
        className="absolute top-0 flex h-full w-max animate-sponsor-swim group-has-[:focus-visible]:[animation-play-state:paused] group-hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={
          {
            left: u(offset - setWidth),
            '--swim-shift': `${-100 / copies}%`,
            '--swim-duration': `${setSize * SECONDS_PER_FISH}s`,
          } as CSSProperties
        }
      >
        {Array.from({ length: copies }, (_, copy) => {
          // Only the first copy is exposed to screen readers and keyboard.
          const hidden = copy > 0;
          const style = { width: u(fish.w), marginRight: u(fish.gap) };
          return [
            <li
              key={`${copy}-hackdavis`}
              aria-hidden="true"
              className="relative h-full flex-none"
              style={style}
            >
              <FishArt
                logo={HACKDAVIS_LOGO}
                logoBox="left-[28%] top-[28.2%] h-[43.7%] w-[25.3%]"
                reversed={reversed}
              />
            </li>,
            ...sponsors.map((sponsor) => (
              <li
                key={`${copy}-${sponsor.name}`}
                aria-hidden={hidden || undefined}
                className="relative h-full flex-none"
                style={style}
              >
                <SponsorFish
                  sponsor={sponsor}
                  reversed={reversed}
                  hidden={hidden}
                />
              </li>
            )),
          ];
        })}
      </ul>
    </div>
  );
}
