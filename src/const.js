// Shared world constants. Metres. The hoop being attacked is always the origin; the far one is at z = L. On a change of possession everything is mirrored (see flipWorld).
export const RIM = { x: 0, y: 3.05, z: 0, r: .23 };
export const BOARD = { z: -.38, w: 1.8, y0: 2.9, h: 1.07 };
export const COURT = { hw: 10, z0: -1.2, z1: 28.2, mid: 13.5, L: 27, arc: 7.2, key: 2.2, ft: 4.6 };
export const BALL_R = .125;
export const BPM = 140, BEAT = 60 / BPM;
export const ROUND = 120; // seconds in a round, everywhere
