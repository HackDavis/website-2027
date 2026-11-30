import sponsors from '@data/sponsors.json';
import FishRow from './FishRow';
import Scene, { Art, Pebble } from './Scene';

// Desktop layout, in design px on the 1440px Figma artboard.
// Each drawing is one SVG shared by both layouts; `flip` mirrors a copy.
// Seaweed and bubbles animate inside their own SVGs.

const IMG = '/Images/sponsors';
const FISH = { w: 434.936, h: 251.99, gap: 30 };

export default function DesktopScene() {
  return (
    <Scene
      width={1440}
      height={3073.38}
      className="max-[760px]:hidden [--float-range:12]"
    >
      {/* Behind the fish */}
      <Art color="#5dabda" x={-4.15} y={0.01} w={1449.05} h={734.86} />
      <Art src={`${IMG}/water.svg`} x={-3.33} y={64.38} w={1447.79} h={1938} />
      <Art
        src={`${IMG}/light_rays.svg`}
        x={226.03}
        y={95.37}
        w={1203.11}
        h={1987.57}
      />
      <Art src={`${IMG}/rock_left.svg`} x={-3} y={677.38} w={460} h={1292} />
      <Art src={`${IMG}/rock_right.svg`} x={983} y={677.38} w={460} h={1292} />
      <Art
        src={`${IMG}/surface.svg`}
        x={-13.5}
        y={0.01}
        w={1457.5}
        h={313.37}
      />
      <Art
        src={`${IMG}/sea_floor.svg`}
        x={-32.32}
        y={1969.38}
        w={1502}
        h={1104}
      />
      <Art
        src={`${IMG}/seaweed.svg`}
        x={22.64}
        y={1873.68}
        w={228.21}
        h={275.05}
      />
      <Art
        src={`${IMG}/seaweed.svg`}
        x={1200.45}
        y={1910.4}
        w={188.57}
        h={228.57}
      />
      <Art
        src={`${IMG}/coral.svg`}
        x={105.02}
        y={2056.46}
        w={152.41}
        h={136.66}
      />
      <Art
        src={`${IMG}/coral_right.svg`}
        x={1189}
        y={2040.37}
        w={125}
        h={111}
      />
      <Pebble x={402} y={2033.38} w={41} h={19} />
      <Pebble x={1203} y={2173.38} w={41} h={19} />
      <Pebble x={546} y={2238.38} w={41} h={19} />

      {/* Sponsor fish */}
      <FishRow
        sponsors={sponsors.rows[0] ?? []}
        artboard={1440}
        y={869.38}
        offset={25.13}
        fish={FISH}
      />
      <FishRow
        sponsors={sponsors.rows[1] ?? []}
        artboard={1440}
        y={1171.36}
        offset={27.26}
        fish={FISH}
        reversed
      />
      <FishRow
        sponsors={sponsors.rows[2] ?? []}
        artboard={1440}
        y={1473.35}
        offset={25.13}
        fish={FISH}
      />

      {/* In front of the fish */}
      <Art
        src={`${IMG}/frog.svg`}
        x={188}
        y={340.49}
        w={405.286}
        h={416.151}
        float
      />
      <Art
        src={`${IMG}/seaweed.svg`}
        x={1092.63}
        y={423.19}
        w={266.97}
        h={323.77}
      />
      <Art
        src={`${IMG}/seaweed.svg`}
        x={37.45}
        y={527.4}
        w={188.57}
        h={228.57}
      />
      <Art
        src={`${IMG}/coral_right.svg`}
        x={1128}
        y={659.99}
        w={185.22}
        h={162.81}
      />
      <Pebble x={1294} y={762.38} w={41} h={19} />
      <Pebble x={1273} y={724.38} w={33} h={16} />
      <Pebble x={30} y={788.38} w={41} h={19} />
      <Pebble x={59} y={750.38} w={33} h={16} />
      <Pebble x={227} y={766.38} w={27} h={13} />
      <Art
        src={`${IMG}/coral_branch.svg`}
        x={1308}
        y={633.38}
        w={165}
        h={212}
      />
      <Art src={`${IMG}/coral_branch.svg`} x={126} y={710.38} w={108} h={139} />
      <Art
        src={`${IMG}/bubbles.svg`}
        x={1058}
        y={197.27}
        w={70.04}
        h={280.11}
      />
      <Art
        src={`${IMG}/bubbles.svg`}
        x={452.06}
        y={97.27}
        w={70.04}
        h={280.11}
        flip
      />
      <Art src={`${IMG}/bubbles.svg`} x={41} y={328.38} w={53.26} h={213} />
      <Art
        src={`${IMG}/starfish.svg`}
        x={973}
        y={2151.6}
        w={120.2}
        h={118.03}
      />
      <Art
        src={`${IMG}/starfish.svg`}
        x={563.47}
        y={2048.38}
        w={93.47}
        h={91.78}
      />
    </Scene>
  );
}
