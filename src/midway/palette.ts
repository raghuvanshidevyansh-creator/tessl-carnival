import { theme } from '../carnival';

const { colors } = theme;

/**
 * The midway map's night-time palette, so the carnival is in dark mode by
 * default. Tent reds, creams and golds come from the carnival theme; the sky,
 * grass, paths and other scenery shades only the map uses live here.
 */
export const palette = {
  sky: '#2a1a52',
  skyHigh: '#0d0820',
  cloud: '#3d2e66',
  cloudShade: '#2f2354',
  haze: '#3a4f6b',

  grass: '#2f4a24',
  grassDark: '#24391b',
  grassEdge: '#1e3117',
  grassLight: '#3a5a2c',
  path: '#8a7a52',
  pathShade: '#6f6142',
  hedge: '#2a4a1e',
  hedgeDark: '#1d3614',
  hedgeLight: '#3b6128',
  shadow: 'rgba(5, 10, 20, 0.35)',

  red: colors.stripeA,
  redShade: '#b8283a',
  cream: colors.stripeB,
  creamShade: '#e3d9c2',
  gold: colors.accent,
  goldShade: '#e0a91c',
  blue: '#2b8ccc',
  blueShade: '#1f6aa0',
  sky2: colors.water,
  pink: '#f59ac0',
  pinkShade: '#e076a4',
  purple: '#c084fc',
  wood: colors.wood,
  woodDark: '#6b4429',
  woodLight: '#b7834f',
  board: '#c8955b',
  metal: '#e9e4f2',
  metalShade: '#b9b0cc',
  ink: colors.background,
  opening: '#4a2a28',
  closed: '#a99cc4',
  closedShade: '#8a7daa',
  white: '#ffffff',

  skins: ['#f1c27d', '#c68642', '#8d5524', '#e0ac69', '#ffdbac'],
  hairs: ['#3b2219', '#1b1035', '#a55728', '#e6c35c', '#6b4429'],
  shirts: [colors.water, '#7bd389', '#b48ee0', colors.danger, '#2b8ccc', colors.stripeB],
  pants: ['#2d3a6b', '#3b2a4f', '#5a4a3a'],
  bunting: [colors.stripeA, colors.accent, '#2b8ccc', colors.stripeB],
  balloons: [colors.stripeA, colors.accent, '#2b8ccc', colors.water, '#f59ac0'],
} as const;
