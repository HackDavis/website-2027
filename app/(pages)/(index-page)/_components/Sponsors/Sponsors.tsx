import DesktopScene from './DesktopScene';
import MobileScene from './MobileScene';

// Sponsors are listed in @data/sponsors.json: one list per fish row.
export default function Sponsors() {
  return (
    <section
      id="sponsors"
      aria-labelledby="sponsors-heading"
      className="relative w-full overflow-hidden [container-type:inline-size]"
    >
      <h2 id="sponsors-heading" className="sr-only">
        Sponsors
      </h2>
      <DesktopScene />
      <MobileScene />
    </section>
  );
}
