import sponsors from '@data/sponsors.json';
import FishRow from './FishRow';
import Scene, { Art, Pebble } from './Scene';

// Mobile layout, in design px on the 393px Figma artboard.
// Each drawing is one SVG shared by both layouts; `flip` mirrors a copy.
// Seaweed and bubbles animate inside their own SVGs.

const IMG = '/Images/sponsors';
const FISH = { w: 234.455, h: 135.836, gap: 16.172 };

export default function MobileScene() {
  return (
    <Scene
      width={393}
      height={2003.6}
      className="hidden max-[760px]:block [--float-range:6]"
    >
      {/* Behind the fish */}
      <Art color="#5dabda" x={-127.32} y={59.78} w={652.07} h={330.69} />
      <Art
        src={`${IMG}/water_mobile.svg`}
        x={-126.96}
        y={88.75}
        w={651.51}
        h={1229.35}
      />
      <Art
        src={`${IMG}/light_rays.svg`}
        x={-23.74}
        y={102.7}
        w={541.4}
        h={1031.9}
      />
      <Art src={`${IMG}/rock_left.svg`} x={-126.96} y={364.6} w={207} h={719} />
      <Art src={`${IMG}/rock_right.svg`} x={317.04} y={364.6} w={207} h={719} />
      <Art
        src={`${IMG}/surface.svg`}
        x={-131.53}
        y={59.78}
        w={655.88}
        h={141.02}
      />
      <Art
        color="linear-gradient(to bottom, #dfaf67, #f5d29d 87.981%)"
        x={-2}
        y={1095.6}
        w={398}
        h={908}
      />
      <Art src={`${IMG}/sand_edge.svg`} x={-140} y={1084} w={675.9} h={140.4} />
      <Art
        src={`${IMG}/sand_specks.svg`}
        x={11.54}
        y={1180.46}
        w={384.59}
        h={125.87}
      />
      <Pebble x={278} y={1176.6} w={22.14} h={10.26} />
      <Pebble x={119.12} y={1258.6} w={22.14} h={10.26} />
      <Art src={`${IMG}/starfish.svg`} x={220} y={1260.6} w={97.63} h={95.61} />

      {/* Sponsor fish */}
      <FishRow
        sponsors={sponsors.rows[0] ?? []}
        artboard={393}
        y={527.6}
        offset={-175.57}
        fish={FISH}
      />
      <FishRow
        sponsors={sponsors.rows[1] ?? []}
        artboard={393}
        y={690.39}
        offset={-179.43}
        fish={FISH}
        reversed
      />
      <FishRow
        sponsors={sponsors.rows[2] ?? []}
        artboard={393}
        y={853.17}
        offset={-175.57}
        fish={FISH}
      />

      {/* In front of the fish */}
      <Art
        src={`${IMG}/frog.svg`}
        x={71}
        y={257.21}
        w={216.666}
        h={222.475}
        float
      />
      <Art
        src={`${IMG}/bubbles.svg`}
        x={212.17}
        y={127.16}
        w={37.44}
        h={149.76}
        flip
      />
      <Art
        src={`${IMG}/bubbles.svg`}
        x={343.72}
        y={178.73}
        w={27.72}
        h={110.87}
      />
      <Art
        src={`${IMG}/bubbles.svg`}
        x={17.55}
        y={229.14}
        w={22.62}
        h={90.46}
        flip
      />
      <Art
        src={`${IMG}/seaweed_small.svg`}
        x={339.58}
        y={302.39}
        w={83.64}
        h={121.29}
      />
      <Art
        src={`${IMG}/seaweed_small.svg`}
        x={-33}
        y={321.39}
        w={83.64}
        h={121.29}
        flip
      />
      <Art
        src={`${IMG}/coral_right.svg`}
        x={352.72}
        y={391.07}
        w={69.45}
        h={61.06}
      />
      <Art
        src={`${IMG}/seaweed.svg`}
        x={-2.83}
        y={1078.33}
        w={112.97}
        h={136.15}
      />
      <Art src={`${IMG}/coral.svg`} x={37.95} y={1168.81} w={75.45} h={67.65} />
      <Art
        src={`${IMG}/seaweed.svg`}
        x={289.2}
        y={1053.02}
        w={76.25}
        h={91.9}
      />
      <Art
        src={`${IMG}/coral.svg`}
        x={316.73}
        y={1114.09}
        w={50.92}
        h={45.65}
      />
      <Art src={`${IMG}/splash.svg`} x={36} y={0} w={150.09} h={79.28} />
    </Scene>
  );
}
