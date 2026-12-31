import Image from 'next/image';
import Link from 'next/link';

export default function Camera() {
  return (
    <div className="pl-[5vw] pb-[11vw]">
      <section
        id="camera"
        className="relative w-full bg-[url('/Images/camera/camera_bg.svg')] bg-no-repeat bg-[position:top_center] bg-cover pb-[11vw]"
      >
        <h1 className="pt-[13vw] text-center text-[3.5rem] max-[760px]:text-[2.5rem] text-[var(--color-teal-3)] font-[var(--font-metropolis)] font-[var(--font-weight-bold)]">
          Come celebrate our past with us!
        </h1>
        <h2 className="text-center text-[1.25rem] max-[760px]:text-[1rem] text-[var(--color-teal-3)] font-[var(--font-metropolis)] font-[var(--font-weight-regular)]">
          We truly could not have done any of this without you. Your support
          means the world!
        </h2>

        <div className="flex justify-center">
          <Image
            src="/Images/camera/digicam.svg"
            alt="digicam"
            width={800}
            height={550}
            className="w-[55vw] h-auto pt-[3vw]"
          />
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
