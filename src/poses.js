// Key poses and clips. lh/rh = wrist target from the shoulder [out, up, fwd] in arm lengths
import { P, mirror, mixPose, PN } from './char.js';
import { clamp, lerp, smooth } from './gfx.js';
const PI = Math.PI;
export const E = {
  lin: t => t, in: t => t * t, in3: t => t * t * t, out: t => 1 - (1 - t) ** 2, out3: t => 1 - (1 - t) ** 3, out5: t => 1 - (1 - t) ** 5, io: t => t * t * (3 - 2 * t),
  back: t => { const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; }, hold: t => (t < .999 ? 0 : 1), whip: t => { t = t ** .62; return t * t * (3 - 2 * t); }, snap: t => (t < .25 ? .72 * (t / .25) : .72 + .28 * (1 - (1 - (t - .25) / .75) ** 2)),
};
// ---- poses
export const idle = P({ hy: -.09, sp: [.12, 0, 0], ch: [.06, 0, 0], hd: [-.14, 0, 0], lh: [.24, -.84, .26], rh: [.24, -.84, .26], lt: .85, rt: .85, lf: [.18, 0, .06], rf: [.18, 0, -.08] });
export const ready = P({ hy: -.2, sp: [.28, 0, 0], ch: [.12, .05, 0], hd: [-.3, 0, 0], lh: [.46, -.36, .6], rh: [.52, -.46, .5], lt: 1.7, rt: 1.7, lb: -.4, rb: -.4, lf: [.27, 0, .1], rf: [.27, 0, -.08], lk: [.35, 0, 1], rk: [.35, 0, 1] });
export const drib = P({ hy: -.2, sp: [.26, .12, 0], ch: [.1, .1, 0], hd: [-.28, -.2, 0], lh: [.36, -.42, .58], lt: 1.4, lb: -.15, rh: [.3, -.62, .5], re: [.6, -.4, -.8], rt: 2.9, rb: -.25, lf: [.2, 0, .18], rf: [.22, 0, -.16], lk: [.3, 0, 1], rk: [.3, 0, 1] });
export const hold2 = P({ hy: -.2, sp: [.3, .1, 0], hd: [-.25, 0, 0], lh: [-.12, -.5, .52], rh: [-.12, -.5, .52], le: [.9, -.4, -.4], re: [.9, -.4, -.4], lt: 1.2, rt: 1.6, lf: [.16, 0, .12], rf: [.16, 0, -.06] });
const shDip = P({ hy: -.3, sp: [.35, .08, 0], ch: [.1, 0, 0], hd: [-.35, 0, 0], lh: [-.1, -.45, .55], rh: [-.12, -.45, .55], le: [.9, -.5, -.3], re: [.9, -.5, -.3], rt: 2.2, lf: [.14, 0, .08], rf: [.14, 0, -.06] });
export const shSet = P({ hy: .0, sp: [-.02, -.06, 0], ch: [-.08, 0, 0], hd: [-.12, 0, 0], rh: [-.16, .52, .42], re: [.25, -.6, 1], rt: PI, rb: -1.15, lh: [-.3, .5, .45], le: [.9, -.6, .5], lt: 1.2, lb: -.2, lf: [.1, .08, -.02], lp: .7, rf: [.1, .02, -.08], rp: .7 });
export const shRel = P({ hy: .03, sp: [-.04, -.1, 0], ch: [-.04, -.1, 0], hd: [-.18, .1, 0], rh: [-.16, .92, .34], re: [.2, -.5, 1], rt: PI, rb: 1.15, lh: [.0, .62, .42], le: [.9, -.4, .3], lt: 1.3, lb: -.1, lf: [.09, .03, -.08], lp: .85, rf: [.1, .1, -.16], rp: .85 });
const fadeRel = P({ sp: [-.32, -.1, 0], ch: [-.18, -.1, 0], hd: [.18, .1, 0], hr: [-.12, 0, 0], lf: [.12, .42, .46], lp: .3, rf: [.1, .06, .1], rp: .8, lh: [.35, .35, .5] }, shRel);
const fadeSet = P({ sp: [-.25, -.06, 0], ch: [-.15, 0, 0], hd: [.1, 0, 0], lf: [.12, .4, .42], lp: .3, rf: [.1, .02, .05] }, shSet);
// one-leg flamingo
const flaRel = P({ sp: [-.36, .1, .1], ch: [-.2, -.1, 0], hd: [.2, .05, 0], lf: [.05, .06, .1], rf: [.18, .62, .3], rp: .4, lh: [.6, .1, .3] }, shRel);
const flaSet = P({ sp: [-.3, .1, .1], hd: [.12, 0, 0], rf: [.18, .6, .26], rp: .4, lf: [.05, 0, .06] }, shSet);
// formless side fling
const formSet = P({ hy: -.05, sp: [-.1, -.75, .35], ch: [-.1, -.45, .1], hd: [-.05, .8, 0], rh: [.95, .1, -.4], re: [.3, -.8, -.4], rt: PI, rb: -.6, lh: [.35, .3, .7], lf: [.18, .35, .2], rf: [.2, .1, -.3], rp: .9 });
const formRel = P({ hy: 0, sp: [-.05, .4, .4], ch: [0, .3, .15], hd: [-.1, -.45, 0], rh: [.35, .82, .5], re: [.6, -.6, -.2], rt: PI, rb: .9, lh: [.8, -.2, -.3], lf: [.2, .5, .1], rf: [.16, .25, -.4], rp: .9 });
// sky cannon: huge two hand arc
// jumper on the run: one knee up, both arms go high
const runSet = P({ hy: .02, sp: [-.06, -.08, .1], ch: [-.1, 0, 0], hd: [-.16, 0, 0], rh: [-.13, .66, .36], lh: [-.22, .62, .38], lf: [.11, .38, .24], lp: .45, rf: [.1, .02, -.18], rp: .9 }, shSet);
const runRel = P({ sp: [-.1, -.08, .06], hd: [-.24, .06, 0], rh: [-.1, .98, .26], lh: [.06, .84, .3], lf: [.12, .26, .06], lp: .6, rf: [.1, .08, -.3], rp: .95 }, shRel);
const cannSet = P({ hy: -.2, sp: [-.1, 0, 0], ch: [-.14, 0, 0], hd: [-.3, 0, 0], rh: [-.12, .74, .16], re: [.9, .2, .5], rt: PI, rb: -1.2, lh: [-.12, .74, .16], le: [.9, .2, .5], lt: PI, lb: -1.2, lf: [.2, 0, .1], rf: [.2, 0, -.1] });
const cannRel = P({ hy: .05, sp: [-.12, 0, 0], ch: [-.12, 0, 0], hd: [-.4, 0, 0], rh: [.12, .97, .12], rb: 1.1, rt: PI, lh: [.12, .97, .12], lb: 1.1, lt: PI, lf: [.09, .0, -.02], lp: 1, rf: [.09, .02, -.08], rp: 1 });
export const land = P({ hy: -.34, sp: [.45, 0, 0], ch: [.15, 0, 0], hd: [-.45, 0, 0], lh: [.62, -.55, .22], rh: [.62, -.55, .22], lt: 1, rt: 1, lf: [.24, 0, .1], rf: [.24, 0, -.1], lk: [.4, 0, 1], rk: [.4, 0, 1] });
export const blockUp = P({ hy: .04, sp: [-.1, -.1, .08], ch: [-.1, -.15, .1], hd: [-.35, 0, 0], rh: [.12, .98, .2], rt: PI, rb: -.4, lh: [.75, .15, .3], lf: [.12, .32, .1], lp: .5, rf: [.12, .05, -.25], rp: .9 });
const blockCrouch = P({ hy: -.36, sp: [.4, 0, 0], ch: [.15, 0, 0], hd: [-.5, 0, 0], lh: [.5, -.6, -.55], rh: [.5, -.6, -.55], lf: [.2, 0, .1], rf: [.2, 0, -.1] });
export const swat = P({ sp: [.3, .5, -.15], ch: [.25, .4, 0], rh: [-.35, .25, .9], rb: 1, hd: [-.2, -.4, 0], lf: [.14, .4, -.1], rf: [.14, .2, -.4] }, blockUp);
const stealReach = P({ hy: -.36, hz: .1, sp: [.62, .5, 0], ch: [.25, .35, 0], hd: [-.65, -.5, 0], rh: [.05, -.12, 1], rt: 2.6, lh: [.6, -.1, -.8], lf: [.2, 0, -.42], lp: .7, rf: [.2, 0, .5], lk: [.2, 0, 1] });
const stealWind = P({ hy: -.3, sp: [.35, -.5, 0], ch: [.1, -.35, 0], hd: [-.35, .6, 0], rh: [.8, -.3, -.4], lh: [.4, -.2, .8], lf: [.25, 0, .2], rf: [.25, 0, -.25] });
// falling: ankles broken, lands on the back side
const fallA = P({ hy: -.18, sp: [-.45, .3, .3], ch: [-.2, 0, .1], hd: [.5, -.2, 0], lh: [.95, .3, .1], rh: [.95, .5, -.1], lf: [.1, .1, .5], rf: [.42, 0, .1], rp: .4, lk: [-.4, 0, 1] });
const fallB = P({ hy: -.72, hz: -.12, hr: [-.5, 0, 0], sp: [-.15, 0, 0], ch: [.1, 0, 0], hd: [.5, 0, 0], lh: [.6, -.7, -.75], rh: [.6, -.7, -.75], lf: [.25, .22, .72], rf: [.3, .05, .62], lk: [.5, .4, 1], rk: [.5, .4, 1] });
const fallC = P({ hy: -.82, hz: -.12, hr: [-.42, 0, 0], sp: [.05, 0, 0], ch: [.12, 0, 0], hd: [.1, 0, 0], lh: [.55, -.62, -.62], rh: [.55, -.62, -.62], lf: [.25, 0, .72], rf: [.3, 0, .55], lk: [.4, .6, 1], rk: [.4, .6, 1] });
// ---- dunk poses
const dkGather = P({ hy: -.36, sp: [.5, .1, 0], ch: [.15, .1, 0], hd: [-.55, 0, 0], lh: [-.05, -.55, .5], rh: [-.05, -.55, .5], rt: 1.8, lt: 1.4, lf: [.14, 0, .34], rf: [.14, .12, -.5], rp: .9 });
const dkRise = P({ hy: 0, sp: [-.05, -.1, 0], ch: [-.05, -.1, 0], hd: [-.3, 0, 0], lh: [-.1, .05, .7], rh: [-.12, .0, .72], rt: 2.2, lt: 1.4, lf: [.1, .02, -.25], lp: .9, rf: [.12, .62, .36], rp: .3 });
export const cockTom = P({ hy: 0, hr: [-.1, -.1, 0], sp: [-.22, -.35, .05], ch: [-.3, -.45, .05], hd: [-.05, .6, 0], rh: [.42, .78, -.5], re: [.9, .2, .1], rt: 2.2, rb: -.4, lh: [.3, .55, .8], lt: 2, lf: [.16, .58, .38], lp: .3, rf: [.16, .42, -.52], rp: .8 });
export const cock2h = P({ hy: 0, hr: [-.15, 0, 0], sp: [-.32, 0, 0], ch: [-.4, 0, 0], hd: [.1, 0, 0], rh: [-.12, .62, -.58], re: [.9, .6, .2], rt: 2.4, rb: -.6, lh: [-.12, .62, -.58], le: [.9, .6, .2], lt: 2.4, lb: -.6, lf: [.2, .58, -.42], lp: 1, rf: [.2, .5, -.5], rp: 1, lk: [.6, 0, 1], rk: [.6, 0, 1] });
export const windLow = P({ hr: [-.05, -.2, 0], sp: [.1, -.5, 0], ch: [0, -.4, 0], hd: [-.3, .7, 0], rh: [.65, -.75, -.55], re: [.6, .2, -1], rt: 1, lh: [.7, .5, .5], lf: [.2, .55, .42], rf: [.2, .4, -.48], rp: .8 }, cockTom);
const windFront = P({ sp: [.2, .1, 0], ch: [.1, .1, 0], hd: [-.35, 0, 0], rh: [.05, -.2, .95], rt: 2.2 }, windLow);
const btl = P({ hr: [.05, .1, 0], sp: [.55, .1, 0], ch: [.35, .25, 0], hd: [-.35, -.2, 0], rh: [-.35, -.85, .42], re: [.8, 0, -.6], rt: 2, lh: [-.1, -.95, .1], lf: [.12, .98, .62], lp: -.2, rf: [.2, .3, -.4], rp: .9 });
const btl2 = P({ sp: [.3, -.3, 0], ch: [.1, -.35, 0], rh: [.5, -.5, -.2], lh: [.6, .2, .4] }, btl);
export const reach = P({ hy: .02, sp: [-.05, -.12, .08], ch: [-.02, -.2, .1], hd: [-.35, .15, 0], rh: [.1, 1, .22], re: [.8, .1, .3], rt: 2.6, rb: .3, lh: [.75, .2, .3], lf: [.18, .5, .1], lp: .6, rf: [.16, .42, -.3], rp: .9 });
export const slam = P({ hy: 0, hr: [.12, .1, 0], sp: [.35, .25, 0], ch: [.35, .25, 0], hd: [-.35, -.3, 0], rh: [-.05, .55, .78], re: [.8, .3, 0], rt: 2.4, rb: 1.1, lh: [.95, .05, -.3], lf: [.3, .55, .3], lp: .2, rf: [.3, .5, .15], rp: .4, lk: [.7, 0, 1], rk: [.7, 0, 1] });
const slam2 = P({ lh: [-.05, .55, .78], le: [.8, .3, 0], lt: 2.4, lb: 1.1, sp: [.4, 0, 0], ch: [.4, 0, 0], hr: [.15, 0, 0], hd: [-.4, 0, 0] }, slam);
const reach2 = P({ lh: [.05, 1, .22], le: [.8, .1, .3], lt: 2.6, lb: .3, sp: [-.1, 0, 0], ch: [-.1, 0, 0] }, reach);
export const hang = P({ hy: 0, hr: [-.25, 0, .05], sp: [-.05, -.05, 0], ch: [0, -.15, .12], hd: [-.1, .2, 0], rh: [.1, 1, .12], re: [.8, .1, .3], rt: 2.8, rb: 1.2, lh: [.7, -.5, .2], lf: [.16, .35, .42], lp: .6, rf: [.18, .22, .3], rp: .7, lk: [.5, 0, 1], rk: [.4, 0, 1] });
// ---- emotes / menu
export const menuA = P({ hy: -.03, hx: .03, hr: [0, -.25, .05], sp: [0, .1, -.05], ch: [-.06, .1, -.03], hd: [.02, .12, .06], lh: [.42, -.56, -.1], le: [1, .1, -.6], lt: .5, rh: [.55, -.05, .52], re: [.5, -1, 0], rt: .1, rb: .2, lf: [.17, 0, .1], rf: [.12, 0, -.06] });
export const point = P({ hy: -.05, hr: [0, -.5, 0], sp: [-.05, -.2, 0], ch: [-.05, -.25, 0], hd: [.02, .85, 0], lh: [.3, .1, .98], lt: 1.6, rh: [.4, -.5, .25], re: [1, 0, -.8], lf: [.2, 0, .16], rf: [.2, 0, -.14] });
export const flexUp = P({ hy: -.04, sp: [-.12, 0, 0], ch: [-.2, 0, 0], hd: [-.35, 0, 0], lh: [.55, -.35, .5], le: [1, -.6, -.4], lt: 2.6, lb: .9, rh: [.25, .98, .1], rt: 1.5, rb: .2, lf: [.24, 0, .04], rf: [.24, 0, -.04] });
export const roar = P({ hy: -.2, sp: [-.2, 0, 0], ch: [-.25, 0, 0], hd: [-.3, 0, 0], lh: [.85, -.35, .3], le: [.6, -.8, -.6], lt: 2.4, lb: .9, rh: [.85, -.35, .3], re: [.6, -.8, -.6], rt: 2.4, rb: .9, lf: [.3, 0, .05], rf: [.3, 0, -.05], lk: [.5, 0, 1], rk: [.5, 0, 1] });
export const cross = P({ hy: -.02, hr: [0, .2, -.04], ch: [-.04, 0, 0], hd: [-.02, -.15, .05], lh: [-.38, -.28, .42], le: [1, -.7, .1], lt: 1.2, rh: [-.42, -.2, .48], re: [1, -.7, .1], rt: 1.2, lf: [.16, 0, .03], rf: [.14, 0, -.04] });
export const sad = P({ hy: -.3, sp: [.55, 0, 0], ch: [.2, 0, 0], hd: [.35, 0, 0], lh: [.1, -.75, .5], rh: [.1, -.75, .5], lf: [.2, 0, .05], rf: [.2, 0, -.05] });
export const crouchPow = P({ hy: -.46, hr: [.1, .4, 0], sp: [.5, .1, 0], ch: [.15, .15, 0], hd: [-.5, -.5, 0], rh: [.9, -.2, -.5], re: [.5, .5, -1], rt: 2, lh: [.1, -.95, .5], lf: [.3, 0, .3], rf: [.2, 0, -.4], rp: .7, lk: [.6, 0, 1], rk: [.3, 0, 1] });
export const dash = P({ hy: -.32, hz: .1, hr: [.35, 0, 0], sp: [.5, .1, 0], ch: [.1, 0, 0], hd: [-.75, 0, 0], rh: [.25, -.5, -.9], re: [.6, .6, -1], lh: [.3, -.55, -.85], le: [.6, .6, -1], lf: [.13, .02, .5], rf: [.12, .28, -.7], rp: 1 });
export const palmFwd = P({ hy: -.12, hr: [0, -.3, 0], sp: [.05, -.2, 0], ch: [0, -.2, 0], hd: [-.05, .6, 0], lh: [.2, .15, .97], lt: PI, lb: -1.2, rh: [.45, -.6, -.2], lf: [.22, 0, .2], rf: [.24, 0, -.2] });
export const skyHold = P({ hy: -.02, sp: [-.08, 0, 0], ch: [-.12, 0, .05], hd: [-.45, 0, 0], rh: [.1, .95, .1], rt: PI, rb: -1.3, lh: [.35, -.7, .15], lf: [.13, .04, .02], lp: .8, rf: [.13, 0, -.06], rp: .6 });
export const tuck = P({ hy: 0, sp: [.55, 0, 0], ch: [.4, 0, 0], hd: [.2, 0, 0], lh: [-.05, -.3, .55], rh: [-.05, -.3, .55], lf: [.12, .78, .32], rf: [.12, .74, .28] });

// ---- dribble moves: ball starts in the right hand, leaves in the left (mirror() for the other way). The ball hand itself is IK driven
const crWind = P({ hy: -.3, hx: -.09, sp: [.42, -.28, .16], ch: [.1, -.2, .06], hd: [-.38, .4, -.1], rh: [.5, -.72, .3], rt: 2.4, lh: [.5, -.3, .5], lt: 1.4, lf: [.32, 0, .12], rf: [.36, 0, -.02], rp: -.05, lk: [.35, 0, 1], rk: [.6, 0, 1] });
const crDrop = P({ hy: -.42, hx: .1, sp: [.6, .38, -.3], ch: [.14, .3, -.12], hd: [-.6, -.45, .22], rh: [-.2, -.82, .45], rt: 2.4, lh: [.3, -.78, .42], lt: 2.4, lf: [.46, .03, .22], rf: [.46, 0, -.16], rp: .3, lk: [.7, 0, 1], rk: [.2, 0, 1] });
const crOut = P({ hy: -.3, hx: .06, sp: [.52, .2, -.18], ch: [.1, .12, -.06], hd: [-.52, -.2, .12], rh: [.5, -.3, .5], rt: 1.5, rb: -.2, lh: [.3, -.62, .5], lt: 2.6, lf: [.26, 0, .3], rf: [.16, .06, -.42], rp: .9 });
const lgSplit = P({ hy: -.36, sp: [.56, -.12, .05], ch: [.14, -.12, 0], hd: [-.55, .2, 0], rh: [.05, -.9, .12], rt: 1.8, lh: [.55, -.4, .45], lt: 1.6, lf: [.2, 0, .46], rf: [.24, 0, -.44], rp: .55, lk: [.55, 0, 1], rk: [.5, 0, 1] });
const lgOut = P({ hy: -.32, hx: .05, sp: [.5, .28, -.12], ch: [.1, .2, -.05], hd: [-.5, -.35, .08], rh: [.55, -.35, .4], rt: 1.5, lh: [.34, -.78, .15], lt: 2.2, lf: [.24, 0, .42], rf: [.2, .05, -.36], rp: .8, lk: [.5, 0, 1] });
const bhWrap = P({ hy: -.24, hz: .05, hx: -.03, sp: [.22, -.34, .08], ch: [-.04, -.3, .04], hd: [-.18, .5, -.05], rh: [.05, -.78, -.52], re: [1, .2, -.5], rt: 1.2, lh: [.55, -.25, .5], lt: 1.4, lf: [.24, .06, .3], rf: [.24, 0, -.14], rp: .2 });
const bhOut = P({ hy: -.32, hx: .08, sp: [.42, .3, -.2], ch: [.06, .22, -.08], hd: [-.42, -.35, .14], rh: [.45, -.6, -.35], re: [.8, .2, -.7], rt: 1, lh: [.42, -.78, .18], lt: 2.3, lf: [.38, 0, .28], rf: [.2, .05, -.4], rp: .85, lk: [.55, 0, 1] });
const spTuck = P({ hy: -.36, sp: [.4, -.4, .1], ch: [.18, -.3, 0], hd: [-.4, .6, 0], rh: [.12, -.66, .34], re: [.8, -.2, -.8], rt: 2, lh: [.02, -.36, .46], le: [.9, -.3, -.4], lt: 1.2, lf: [.1, 0, .08], lp: .45, rf: [.18, .2, -.22], rp: .7, lk: [.3, 0, 1], rk: [.4, 0, 1] });
const spOpen = P({ hy: -.38, hx: .04, sp: [.44, .35, -.14], ch: [.14, .3, -.05], hd: [-.46, -.4, .08], rh: [.3, -.4, .5], re: [.9, -.2, -.5], rt: 1.4, lh: [.34, -.74, .22], lt: 2.3, lf: [.2, 0, -.02], lp: .3, rf: [.34, .06, .3], lk: [.4, 0, 1], rk: [.5, 0, 1] });
const stPlant = P({ hy: -.38, hz: .08, sp: [.46, .14, 0], ch: [.1, .1, 0], hd: [-.5, -.15, 0], rh: [.3, -.7, .4], rt: 2.6, lh: [.42, -.42, .5], lt: 1.4, lf: [.16, 0, .5], lp: -.12, rf: [.2, 0, -.12], rp: .5, lk: [.3, 0, 1], rk: [.35, 0, 1] });
const stHop = P({ hy: .0, hz: -.08, sp: [-.1, -.08, 0], ch: [-.06, 0, 0], hd: [.02, 0, 0], rh: [.1, -.5, .52], re: [.9, -.3, -.5], rt: 1.8, lh: [.05, -.45, .55], le: [.9, -.3, -.5], lt: 1.4, lf: [.15, .16, .38], lp: .5, rf: [.17, .12, .1], rp: .8 });
const stLand = P({ hy: -.26, sp: [.2, .04, 0], ch: [.04, 0, 0], hd: [-.22, 0, 0], rh: [-.05, -.48, .52], re: [.9, -.4, -.4], rt: 1.7, lh: [-.02, -.46, .52], le: [.9, -.4, -.4], lt: 1.5, lf: [.2, 0, .1], rf: [.2, 0, -.06], lk: [.3, 0, 1], rk: [.3, 0, 1] });
const heUp = P({ hy: -.03, hz: -.03, sp: [.03, -.08, 0], ch: [-.05, -.06, 0], hd: [-.04, .1, 0], rh: [.34, -.68, .36], rt: 2.6, lh: [.42, -.36, .5], lt: 1.2, lf: [.15, 0, .2], rf: [.15, 0, -.16], rp: .5 });
const heGo = P({ hy: -.36, hz: .08, hr: [.12, 0, 0], sp: [.62, .18, -.1], ch: [.12, .14, 0], hd: [-.72, -.2, 0], rh: [.35, -.5, -.6], re: [.5, .3, -1], rt: 1, lh: [.3, -.62, .5], lt: 2.6, lf: [.15, .03, .5], rf: [.15, .02, -.56], rp: 1, rk: [.2, 0, 1] });

// ---- clips [time, pose, ease-into-this-key]
export const C = {
  shoot: [[0, drib], [.13, shDip, E.out], [.3, shSet, E.io], [.5, shSet, E.lin], [.58, shRel, E.back], [.95, shRel, E.lin], [1.1, land, E.out], [1.35, idle, E.io]],
  fade: [[0, drib], [.13, shDip, E.out], [.32, fadeSet, E.io], [.5, fadeSet, E.lin], [.58, fadeRel, E.back], [.95, fadeRel, E.lin], [1.12, land, E.out], [1.4, idle, E.io]],
  flamingo: [[0, drib], [.13, shDip, E.out], [.32, flaSet, E.io], [.5, flaSet, E.lin], [.58, flaRel, E.back], [.95, flaRel, E.lin], [1.12, land, E.out], [1.4, idle, E.io]],
  formless: [[0, drib], [.12, shDip, E.out], [.32, formSet, E.io], [.5, formSet, E.lin], [.57, formRel, E.snap], [.95, formRel, E.lin], [1.12, land, E.out], [1.4, idle, E.io]],
  runner: [[0, drib], [.12, shDip, E.out], [.3, runSet, E.io], [.5, runSet, E.lin], [.58, runRel, E.back], [.95, runRel, E.lin], [1.12, land, E.out], [1.4, idle, E.io]],
  cannon: [[0, drib], [.14, shDip, E.out], [.34, cannSet, E.io], [.5, cannSet, E.lin], [.57, cannRel, E.snap], [1.0, cannRel, E.lin], [1.15, land, E.out], [1.4, idle, E.io]],
  block: [[0, ready], [.09, blockCrouch, E.out], [.24, blockUp, E.snap], [.55, blockUp, E.lin], [.75, land, E.io], [.95, ready, E.io]],
  swat: [[0, blockUp], [.08, swat, E.snap], [.4, swat, E.lin], [.6, land, E.io], [.85, ready, E.io]],
  steal: [[0, stealWind], [.1, stealReach, E.snap], [.3, stealReach, E.lin], [.5, ready, E.io]],
  wind: [[0, ready], [.12, stealWind, E.out], [1, stealWind, E.lin]],
  fall: [[0, ready], [.14, fallA, E.out], [.42, fallB, E.in], [.55, fallC, E.out], [1.35, fallC, E.lin], [1.75, ready, E.io]],
  // dunks: normalized 0..1, slam lands at .74
  tomahawk: [[0, dkGather], [.14, dkRise, E.out], [.36, cockTom, E.io], [.62, cockTom, E.lin], [.69, reach, E.in], [.76, slam, E.snap], [1, slam, E.lin]],
  hammer2: [[0, dkGather], [.14, dkRise, E.out], [.36, cock2h, E.io], [.62, cock2h, E.lin], [.69, reach2, E.in], [.76, slam2, E.snap], [1, slam2, E.lin]],
  windmill: [[0, dkGather], [.12, dkRise, E.out], [.24, windFront, E.io], [.36, windLow, E.io], [.5, cockTom, E.io], [.62, cockTom, E.lin], [.69, reach, E.in], [.76, slam, E.snap], [1, slam, E.lin]],
  spin360: [[0, dkGather], [.14, dkRise, E.out], [.3, cockTom, E.io], [.62, cockTom, E.lin], [.69, reach, E.in], [.76, slam, E.snap], [1, slam, E.lin]],
  legs: [[0, dkGather], [.12, dkRise, E.out], [.26, btl, E.io], [.38, btl2, E.lin], [.52, cockTom, E.io], [.62, cockTom, E.lin], [.69, reach, E.in], [.76, slam, E.snap], [1, slam, E.lin]],
  flip: [[0, dkGather], [.12, dkRise, E.out], [.22, tuck, E.io], [.46, tuck, E.lin], [.56, cockTom, E.io], [.63, cockTom, E.lin], [.69, reach, E.in], [.76, slam, E.snap], [1, slam, E.lin]],
};
// dribble moves by name. C.legs is the between-the-legs DUNK, so that dribble is C.thru there (DR.legs === C.thru)
export const DR = {
  cross: [[0, crWind], [.08, crWind, E.lin], [.2, crDrop, E.out], [.34, crOut, E.io]],
  legs: [[0, crWind], [.13, lgSplit, E.out], [.22, lgSplit, E.lin], [.36, lgOut, E.io]],
  behind: [[0, crWind], [.14, bhWrap, E.out], [.27, bhOut, E.io], [.38, crOut, E.io]],
  spin: [[0, crWind], [.12, spTuck, E.out], [.26, spTuck, E.lin], [.36, spOpen, E.io], [.46, crOut, E.io]],
  step: [[0, stPlant], [.12, stPlant, E.lin], [.24, stHop, E.out], [.36, stLand, E.in], [.46, stLand, E.lin]],
  hesi: [[0, drib], [.1, heUp, E.out], [.26, heUp, E.lin], [.4, heGo, E.snap]],
};
C.cross = DR.cross; C.thru = DR.legs; C.behind = DR.behind; C.spin = DR.spin; C.step = DR.step; C.hesi = DR.hesi;
export const SLAM = .74;
const tmp = new Float32Array(PN);
export function sample(clip, t, out) {
  if (clip.m) return clip.m(t, out); // captured version, hung on the clip by anim.js once mocap.bin is in
  let i = 0; while (i < clip.length - 1 && clip[i + 1][0] <= t) i++; if (i >= clip.length - 1) { out.set(clip[clip.length - 1][1]); return out; }
  const a = clip[i], b = clip[i + 1], u = clamp((t - a[0]) / (b[0] - a[0])); mixPose(out, a[1], b[1], (b[2] || E.io)(u));
  if (a[1] === b[1] && i > 0 && u > 0) { const q = clip[i - 1][1], k = .075 * Math.sin(Math.PI * Math.sqrt(u)); for (let j = 0; j < 31; j++) out[j] += clamp((b[1][j] - q[j]) * k, -.09, .09); } // a held pose keeps drifting the way it came from, then settles
  return out;
}
export const len = c => c[c.length - 1][0];

// ---- locomotion layered on a base stance. mv = local direction [x(left+), z(fwd+)], sp = m/s
export function loco(out, base, ph, mx, mz, sp, max = 6) {
  out.set(base); const k = clamp(sp / max), w = smooth(.02, .3, k); if (w < .01) { const b = Math.sin(ph * .8) * .012; out[0] += b; out[16] += b * .5; return out; }
  const st = lerp(.18, .5, k), back = mz < -.2 ? .7 : 1;
  for (const [i, o, s] of [[31, 0, 1], [38, PI, -1]]) { const a = ph + o, c = Math.cos(a), sn = Math.sin(a), lift = Math.max(0, sn); // forward swing while lifted
    const f = -c * st * back; out[i] = lerp(out[i], .1 + (mx * f) * s * .7, w); out[i + 2] = lerp(out[i + 2], mz * f * (sn > 0 ? 1.05 : 1) + .02, w); out[i + 1] = lerp(out[i + 1], lift * lerp(.1, .34, k) * (mz > 0 ? 1 : .55) + (mz > .3 && sn > 0 ? Math.max(0, Math.cos(a)) * .2 * k : 0), w); out[i + 3] = lerp(out[i + 3], sn < 0 && c < 0 ? 0 : c > .3 ? .6 * mz : -.25 * mz, w); }
  out[0] += (Math.abs(Math.sin(ph)) * .06 - .03) * w; out[6] += .2 * k * mz; out[12] -= .16 * k * mz; out[8] -= mx * .16 * k; out[4] += Math.cos(ph) * .16 * w * mz; out[10] -= Math.cos(ph) * .2 * w * mz; return out;
}
export function runArms(out, ph, k, sides = 3) { // pumping arms
  const w = smooth(.1, .5, k); const set = (i, s) => { const c = Math.cos(ph) * s; tmp.set(out); tmp[i] = .22; tmp[i + 1] = -.52 + Math.abs(c) * .12; tmp[i + 2] = .12 + c * .62; tmp[i + 3] = .4; tmp[i + 4] = -.3; tmp[i + 5] = -1; for (let j = 0; j < 6; j++) out[i + j] = lerp(out[i + j], tmp[i + j], w); };
  if (sides & 1) set(15, 1); if (sides & 2) set(23, -1); return out;
}
// full sprint blended over whatever buf holds by k (0..1). ballHand: -1 right, 1 left (that arm stays low for the dribble IK), 0 none
const sprB = P({ hy: -.12, hr: [.16, 0, 0], sp: [.32, 0, 0], ch: [.1, 0, 0], hd: [-.5, 0, 0] }), spr = new Float32Array(PN), src = new Float32Array(PN);
export function sprint(buf, ph, k = 1, ballHand = 0) {
  spr.set(sprB); const cs = Math.cos(ph), set3 = (i, x, y, z) => { spr[i] = x; spr[i + 1] = y; spr[i + 2] = z; };
  for (const [i, o] of [[31, 0], [38, Math.PI]]) { const a = ph + o, c = Math.cos(a), sn = Math.sin(a), up = Math.max(0, sn); // swing while sn > 0: heel to the seat, knee drives up, reach
    set3(i, .09, up * .36 + up * Math.max(0, c) * .4 + c * c * .03, -c * .58 + up * .1); spr[i + 3] = sn > 0 ? (c > 0 ? 1 : lerp(1, -.18, smooth(0, .8, -c))) : c > 0 ? c * .95 : -.18 * -c; spr[i + 4] = .12; }
  spr[0] += cs * cs * .07; spr[4] += cs * .2; spr[7] -= cs * .1; spr[10] -= cs * .32; spr[13] += cs * .2;
  for (const [i, s] of [[15, 1], [23, -1]]) { const d = cs * s, f = d * .5 + .5; // opposite to the leg on the same side
    set3(i, lerp(.34, .02, f), lerp(-.5, -.2, f) - (1 - d * d) * .22, lerp(-.62, .66, f)); set3(i + 3, .45, lerp(.35, -.5, f), -1); spr[i + 6] = 0; spr[i + 7] = .9; }
  if (ballHand) { const i = ballHand > 0 ? 15 : 23; set3(i, .34, -.55, .5); set3(i + 3, .6, -.4, -.8); spr[i + 6] = -.25; spr[i + 7] = 2.8; }
  src.set(buf); return mixPose(buf, src, spr, clamp(k));
}
// low defensive slide, arms out. mx (left+), mz (fwd+) = local move direction -1..1, writes the whole pose
const sldB = P({ hy: -.35, sp: [.34, 0, 0], ch: [.1, 0, 0], hd: [-.4, 0, 0], lh: [.84, -.16, .4], le: [.5, -.8, -.5], lt: 2.8, lb: -1, rh: [.8, -.02, .46], re: [.5, -.8, -.5], rt: 2.8, rb: -1, lk: [.5, 0, 1], rk: [.5, 0, 1] });
export function slide(buf, ph, mx = 0, mz = 0) {
  buf.set(sldB); const m = clamp(Math.hypot(mx, mz)), A = .15;
  for (const [i, o, s] of [[31, 0, 1], [38, Math.PI, -1]]) { const a = ph + o, c = Math.cos(a), up = Math.max(0, Math.sin(a)); buf[i] = .38 - mx * A * c * s; buf[i + 1] = up * .09 * m; buf[i + 2] = .05 * s - mz * .24 * c; buf[i + 3] = up * .35 * m; }
  const b = Math.sin(ph * 2) * .02; buf[0] += b * (.4 + .6 * m); buf[8] -= mx * .12; buf[11] -= mx * .05; buf[14] += mx * .12; buf[6] += mz * .08; buf[16] += b * 2; buf[24] -= b * 2; return buf;
}
// ---- team play: ball in the right hand (or both), times in seconds; contact/release moments live in anim.js KEY
const psLoad = P({ hy: -.16, hz: -.03, sp: [.16, -.1, 0], ch: [.06, -.12, 0], hd: [-.16, .1, 0], lh: [-.02, -.26, .42], rh: [-.02, -.26, .42], le: [1, -.35, -.2], re: [1, -.35, -.2], lt: 1.7, rt: 1.7, lb: -.5, rb: -.5, lf: [.15, 0, .06], rf: [.17, 0, -.12], rp: .2 });
const psGo = P({ hy: -.2, hz: .1, hr: [.06, .06, 0], sp: [.3, .08, 0], ch: [.12, .06, 0], hd: [-.36, -.06, 0], lh: [.08, .02, .97], rh: [.08, .02, .97], le: [.9, -.3, 0], re: [.9, -.3, 0], lt: .7, rt: .7, lb: .5, rb: .5, lf: [.15, 0, .46], rf: [.18, 0, -.26], rp: .6, lk: [.3, 0, 1] });
const psOver = P({ hy: -.05, sp: [-.1, -.08, 0], ch: [-.12, -.08, 0], hd: [-.05, .1, 0], lh: [-.1, .82, .05], rh: [-.1, .82, .05], le: [.9, .2, .5], re: [.9, .2, .5], lt: 2.6, rt: 2.6, lb: -.6, rb: -.6, lf: [.15, 0, .16], rf: [.16, 0, -.16], rp: .3 });
const psOverGo = P({ hy: -.12, hz: .1, sp: [.24, .06, 0], ch: [.2, .06, 0], hd: [-.34, -.06, 0], lh: [.04, .62, .76], rh: [.04, .62, .76], le: [.9, .1, .3], re: [.9, .1, .3], lt: 2.4, rt: 2.4, lb: .7, rb: .7, lf: [.15, 0, .42], rf: [.17, 0, -.28], rp: .7 });
const psHook = P({ hy: -.22, sp: [.2, -.4, .06], ch: [.06, -.3, 0], hd: [-.2, -.3, 0], rh: [.5, -.5, -.3], re: [.7, .1, -1], rt: 1.6, rb: -.4, lh: [.45, -.4, .5], lf: [.2, 0, .2], rf: [.2, 0, -.2], rp: .3 });
const psHookGo = P({ hy: -.2, hx: .04, sp: [.22, .5, -.06], ch: [.08, .4, 0], hd: [-.2, -.95, 0], rh: [-.42, -.12, .84], re: [.7, -.5, -.3], rt: .8, rb: .6, lh: [.6, -.4, -.1], lf: [.24, 0, .3], rf: [.18, 0, -.3], rp: .7 });
const ctReach = P({ hy: -.18, hz: .03, sp: [.2, 0, 0], ch: [.06, 0, 0], hd: [-.22, 0, 0], lh: [-.02, .0, .86], rh: [-.02, .0, .86], le: [.9, -.6, 0], re: [.9, -.6, 0], lt: 2.3, rt: 2.3, lb: -.7, rb: -.7, lf: [.2, 0, .14], rf: [.2, 0, -.12] });
const ctPull = P({ hy: -.26, sp: [.3, -.1, 0], ch: [.1, -.1, 0], hd: [-.3, .08, 0], lh: [-.12, -.42, .46], rh: [-.12, -.42, .46], le: [1, -.3, -.4], re: [1, -.3, -.4], lt: 1.6, rt: 1.6, lf: [.22, 0, .16], rf: [.22, 0, -.1], lk: [.35, 0, 1], rk: [.35, 0, 1] });
// lay-up: right hand, left foot takes off, right knee drives
const luStep = P({ hy: -.22, hz: .04, sp: [.36, .12, 0], ch: [.1, .12, 0], hd: [-.5, -.1, 0], lh: [.0, -.4, .5], rh: [-.1, -.42, .5], le: [.9, -.3, -.4], re: [.9, -.3, -.4], rt: 1.8, lt: 1.4, lf: [.08, .22, -.42], lp: .9, rf: [.1, 0, .42], rk: [.2, 0, 1] });
const luPlant = P({ hy: -.2, hz: .02, sp: [.16, -.05, 0], ch: [0, -.05, 0], hd: [-.4, 0, 0], lh: [.05, -.2, .55], rh: [-.02, -.25, .52], re: [.9, -.4, -.2], rt: 2, lf: [.07, 0, .3], rf: [.12, .3, -.3], rp: .9 });
const luUp = P({ hy: .04, sp: [-.06, -.18, .06], ch: [-.06, -.2, .06], hd: [-.4, .12, 0], rh: [-.02, .78, .55], re: [.7, -.4, .3], rt: 0, rb: -.9, lh: [.45, .15, .62], le: [.9, -.3, .1], lt: 1.6, lf: [.09, .04, -.2], lp: 1, rf: [.12, .56, .34], rp: .3 });
const luRel = P({ hy: .05, sp: [-.1, -.28, .1], ch: [-.08, -.28, .12], hd: [-.42, .2, 0], rh: [.02, .96, .36], re: [.7, -.3, .3], rt: .1, rb: .35, lh: [.62, -.1, .4], lt: 1.4, lf: [.1, .06, -.24], lp: 1, rf: [.14, .4, .2], rp: .5 });
const dashLow = P({ hy: -.36, hz: .12, hr: [.22, 0, 0], sp: [.46, .22, -.06], ch: [.1, .16, 0], hd: [-.62, -.24, 0], lh: [.42, -.3, .62], le: [.9, -.3, -.5], lt: 1.2, rh: [.32, -.62, .42], re: [.6, .1, -1], rt: 2.8, lf: [.14, .03, .6], rf: [.14, .04, -.62], rp: 1, lk: [.2, 0, 1] });
const dashDf = P({ hy: -.42, hz: .06, sp: [.5, 0, 0], ch: [.1, 0, 0], hd: [-.55, 0, 0], lh: [.9, -.12, .38], le: [.5, -.8, -.5], lt: 2.8, lb: -1, rh: [.75, -.3, .55], re: [.5, -.8, -.5], rt: 2.8, rb: -1, lf: [.62, .03, .06], rf: [.44, 0, -.08], rp: .5, lk: [.7, 0, 1], rk: [.3, 0, 1] });
const scr = P({ hy: -.16, sp: [.08, 0, 0], ch: [.05, 0, 0], hd: [-.1, 0, 0], lh: [-.32, -.5, .42], rh: [-.32, -.44, .46], le: [1, -.5, -.2], re: [1, -.5, -.2], lt: 1.2, rt: 1.2, lf: [.3, 0, .04], rf: [.3, 0, -.04], lk: [.45, 0, 1], rk: [.45, 0, 1] });
const cntUp = P({ hy: -.02, sp: [-.02, -.08, .06], ch: [-.06, -.1, .06], hd: [-.28, 0, 0], rh: [.12, .92, .4], re: [.8, 0, .3], rt: PI, rb: -.5, lh: [.72, -.2, .4], lt: 2.4, lf: [.18, 0, .22], rf: [.18, .04, -.22], rp: .8 });
const rbUp = P({ lh: [.05, .95, .26], le: [.8, 0, .4], lt: 2.7, lb: -.5, rh: [.05, .95, .26], re: [.8, 0, .4], rt: 2.7, rb: -.5, sp: [-.06, 0, 0], ch: [-.12, 0, 0] }, blockUp);
const rbPull = P({ hy: -.02, sp: [.2, .15, 0], ch: [.1, .1, 0], hd: [-.2, -.1, 0], lh: [-.12, -.1, .5], rh: [-.12, -.1, .5], le: [1, -.1, -.2], re: [1, -.1, -.2], lt: 1.8, rt: 1.8, lf: [.24, .1, .1], rf: [.24, .06, -.12], rp: .6 });
const rbLand = P({ hy: -.36, sp: [.4, .1, 0], ch: [.12, .1, 0], hd: [-.42, -.1, 0], lh: [-.12, -.28, .46], rh: [-.12, -.28, .46], le: [1.1, 0, -.2], re: [1.1, 0, -.2], lt: 1.6, rt: 1.6, lf: [.3, 0, .1], rf: [.3, 0, -.1], lk: [.45, 0, 1], rk: [.45, 0, 1] });
const gu1 = P({ hy: -.62, hx: .06, hz: -.05, hr: [-.1, -.5, 0], sp: [.4, .1, 0], ch: [.2, .1, 0], hd: [-.2, .3, 0], rh: [.5, -.8, -.2], lh: [.4, -.5, .5], lf: [.24, 0, .34], rf: [.2, 0, -.3], rp: 1, lk: [.4, .5, 1], rk: [.6, 0, 1] });
const cbA = P({ hy: -.14, sp: [-.1, .2, 0], ch: [-.16, .15, 0], hd: [-.2, -.1, 0], rh: [.18, .28, .5], re: [.9, -.8, -.2], rt: 2.6, rb: .8, lh: [.4, -.5, .3], lt: 1.6, lb: .7, lf: [.24, 0, .12], rf: [.24, 0, -.1] });
const cbB = P({ hy: -.24, sp: [.24, -.3, 0], ch: [.1, -.25, 0], hd: [-.1, .2, 0], rh: [.12, -.3, .5], re: [.9, -.2, -.8], rt: 2.4, rb: .8, lh: [.5, -.4, .4], lt: 1.6, lb: .7, lf: [.26, 0, .12], rf: [.26, 0, -.1] });
const armsUp = P({ hy: -.02, sp: [-.1, 0, 0], ch: [-.16, 0, 0], hd: [-.35, 0, 0], lh: [.5, .84, .1], rh: [.5, .84, .1], lt: 2.4, rt: 2.4, lb: -.2, rb: -.2, lf: [.2, 0, .04], rf: [.2, 0, -.04] });
const armsJump = P({ hy: .38, lf: [.2, .78, -.12], lp: 1, rf: [.2, .6, -.3], rp: 1, lk: [.5, 0, 1] }, armsUp), armsPump = P({ hy: -.16, sp: [.05, 0, 0], ch: [0, 0, 0], hd: [-.2, 0, 0], lh: [.62, .28, .3], rh: [.62, .28, .3], le: [.8, -.8, 0], re: [.8, -.8, 0], lk: [.4, 0, 1], rk: [.4, 0, 1] }, armsUp);
const roarIn = P({ hy: -.32, sp: [.5, 0, 0], ch: [.3, 0, 0], hd: [0, 0, 0], lh: [-.3, -.35, .45], rh: [-.3, -.35, .45], le: [1, -.2, 0], re: [1, -.2, 0], lf: [.28, 0, .06], rf: [.28, 0, -.06], lk: [.5, 0, 1], rk: [.5, 0, 1] });
const ice = P({ hy: -.05, hr: [0, -.2, .03], sp: [.02, .05, 0], ch: [-.05, .05, 0], hd: [-.05, .1, 0], rh: [-.5, -.18, .4], re: [1, -.4, 0], rt: .6, lh: [.3, -.6, .2], lf: [.18, 0, .1], rf: [.16, 0, -.06] });
const ice2 = P({ rh: [-.35, .0, .44], hd: [-.02, -.12, .06], ch: [-.05, -.06, 0] }, ice);
const hush = P({ hy: -.05, hr: [0, -.3, 0], sp: [.06, -.06, 0], ch: [0, -.06, 0], hd: [.02, .34, .05], rh: [-.4, .02, .36], re: [.75, -1, .1], rt: .9, rb: .1, lh: [.4, -.58, -.02], le: [1, .1, -.6], lf: [.2, 0, .12], rf: [.18, 0, -.1] });
const handsHips = P({ hy: -.06, sp: [.16, 0, 0], ch: [.06, 0, 0], hd: [.24, 0, 0], lh: [.3, -.62, -.04], rh: [.3, -.62, -.04], le: [1, 0, -.5], re: [1, 0, -.5], lt: .4, rt: .4, lf: [.2, 0, .04], rf: [.2, 0, -.06] });
const headGrab = P({ hy: -.1, sp: [-.08, 0, 0], ch: [-.05, 0, 0], hd: [.12, 0, 0], lh: [-.12, .46, .1], rh: [-.12, .46, .1], le: [1, .2, .3], re: [1, .2, .3], lt: 2.4, rt: 2.4, lf: [.2, 0, .04], rf: [.2, 0, -.06] });
const knees = P({ hy: -.2, hz: -.1, hr: [.2, 0, 0], sp: [.62, 0, 0], ch: [.2, 0, 0], hd: [-.3, 0, 0], lh: [.14, -.86, .3], rh: [.14, -.86, .3], le: [1, 0, -.2], re: [1, 0, -.2], lt: 1.8, rt: 1.8, lf: [.26, 0, .02], rf: [.26, 0, -.04] });
Object.assign(C, {
  dashOff: [[0, crWind], [.07, crWind, E.out], [.17, dashLow, E.out], [.27, dashLow, E.lin], [.38, drib, E.io]],
  dashDef: [[0, sldB], [.08, dashDf, E.out], [.24, dashDf, E.lin], [.36, sldB, E.io]],
  passChest: [[0, hold2], [.1, psLoad, E.out], [.18, psGo, E.snap], [.3, psGo, E.lin], [.46, idle, E.io]],
  passOver: [[0, hold2], [.16, psOver, E.out], [.25, psOverGo, E.snap], [.36, psOverGo, E.lin], [.54, idle, E.io]],
  passNoLook: [[0, drib], [.1, psHook, E.out], [.19, psHookGo, E.snap], [.32, psHookGo, E.lin], [.48, idle, E.io]],
  catch: [[0, ctReach], [.08, ctReach, E.lin], [.22, ctPull, E.out], [.36, hold2, E.io]],
  layupR: [[0, luStep], [.14, luStep, E.lin], [.27, luPlant, E.io], [.42, luUp, E.out], [.58, luRel, E.io], [.74, luRel, E.lin], [.92, land, E.io], [1.1, idle, E.io]],
  alley: [[0, dkGather], [.16, rbUp, E.out], [.42, rbUp, E.lin], [.52, cock2h, E.io], [.62, reach2, E.in], [.7, slam2, E.snap], [1, slam2, E.lin]],
  rebound: [[0, ready], [.12, blockCrouch, E.out], [.3, rbUp, E.snap], [.46, rbUp, E.lin], [.6, rbPull, E.out], [.8, rbLand, E.io], [1, ctPull, E.io]],
  contest: [[0, ready], [.18, cntUp, E.snap], [.42, cntUp, E.lin], [.66, ready, E.io]],
  screen: [[0, ready], [.18, scr, E.out], [1, scr, E.lin]],
  floater: [[0, luStep], [.12, luPlant, E.io], [.3, shSet, E.out], [.42, shRel, E.back], [.66, shRel, E.lin], [.84, land, E.out], [1.05, idle, E.io]],
  getup: [[0, fallC], [.3, fallC, E.lin], [.62, gu1, E.io], [1, ready, E.io]],
  land: [[0, land], [.1, land, E.lin], [.36, idle, E.io]],
  celebrate1: [[0, idle], [.22, cbB, E.out], [.4, cbA, E.snap], [.62, cbB, E.io], [.8, cbA, E.snap], [1.02, cbB, E.io], [1.2, cbA, E.snap], [1.5, cbA, E.lin], [1.72, roar, E.snap], [2.2, roar, E.lin]],
  celebrate2: [[0, idle], [.18, blockCrouch, E.out], [.4, flexUp, E.back], [.95, flexUp, E.lin], [1.15, roarIn, E.io], [1.32, roar, E.snap], [2.2, roar, E.lin]],
  celebrate3: [[0, idle], [.2, blockCrouch, E.out], [.36, armsJump, E.snap], [.52, armsJump, E.lin], [.68, land, E.in], [.9, armsUp, E.back], [1.1, armsPump, E.io], [1.3, armsUp, E.back], [1.5, armsPump, E.io], [1.7, armsUp, E.back], [2.1, armsUp, E.lin]],
  celebrate4: [[0, idle], [.35, ice, E.io], [.6, ice2, E.io], [.85, ice, E.io], [1.1, ice2, E.io], [1.35, ice, E.io], [2, ice, E.lin]],
  celebrate5: [[0, idle], [.4, hush, E.io], [2, hush, E.lin]],
  celebrate6: [[0, idle], [.3, point, E.back], [1.2, point, E.lin], [1.6, cross, E.io], [2.4, cross, E.lin]],
  sad1: [[0, idle], [.35, headGrab, E.io], [1.2, headGrab, E.lin], [1.7, handsHips, E.io], [2.6, handsHips, E.lin]],
  sad2: [[0, idle], [.6, knees, E.io], [2.6, knees, E.lin]],
  bench: [[0, handsHips], [3, handsHips, E.lin]],
});
C.layupL = C.layupR.map(k => [k[0], mirror(k[1]), k[2]]); C.blockSwat = [[0, ready], [.09, blockCrouch, E.out], [.24, blockUp, E.snap], [.32, blockUp, E.lin], [.4, swat, E.snap], [.62, swat, E.lin], [.78, land, E.io], [1, ready, E.io]];
// ---- second set of dunks. The ball sits in the right hand (two: both). Spin and flip are turned by the player, not by the pose
const ebHigh = P({ sp: [.42, -.15, .1], ch: [.3, -.1, 0], hd: [-.2, .1, 0], rh: [-.25, -.72, .55], lh: [.7, .35, .3], lf: [.1, .98, .55], lp: -.3, rf: [.22, .18, -.52], rp: 1 }, btl);
const ebTake = P({ sp: [.3, .2, -.1], ch: [.15, .25, 0], hd: [-.3, -.2, 0], rh: [.35, -.78, -.2], lh: [.75, .3, .1], lf: [.2, .8, .4], lp: .2, rf: [.2, .3, -.5], rp: 1 }, ebHigh);
const rvScoop = P({ hr: [-.1, 0, 0], sp: [.12, .1, 0], ch: [.05, .15, 0], hd: [-.3, .1, 0], rh: [.05, -.35, .8], re: [.7, -.5, -.5], rt: 2.4, lh: [.7, .1, .4], lf: [.16, .55, .3], lp: .4, rf: [.16, .3, -.45], rp: 1 }, cockTom);
const rvUp = P({ hr: [-.2, 0, 0], sp: [-.36, 0, 0], ch: [-.42, 0, .05], hd: [-.5, .15, 0], rh: [.06, 1, .02], re: [.9, .1, .5], rt: 2.4, rb: -.5, lh: [.85, .2, .1], lf: [.2, .42, -.42], lp: 1, rf: [.18, .25, -.6], rp: 1, lk: [.6, 0, 1], rk: [.5, 0, 1] }, cockTom);
const rvSlam = P({ hr: [.08, 0, 0], sp: [-.3, 0, 0], ch: [-.38, 0, .05], hd: [-.25, .2, 0], rh: [.06, .74, -.66], re: [.9, .5, .3], rb: 1.1, lh: [.95, -.05, .3], lf: [.3, .6, .25], lp: .3, rf: [.28, .5, .05], rp: .5 }, rvUp);
const scBow = P({ hr: [.12, 0, 0], sp: [-.45, 0, 0], ch: [-.5, 0, 0], hd: [-.45, 0, 0], rh: [-.1, .66, -.55], lh: [-.1, .66, -.55], lf: [.16, .8, -.62], lp: 1.2, rf: [.16, .74, -.66], rp: 1.2, lk: [.5, -.3, 1], rk: [.5, -.3, 1] }, cock2h);
const scUp = P({ hr: [0, 0, 0], sp: [-.4, 0, 0], ch: [-.42, 0, 0], hd: [-.55, 0, 0], rh: [.02, 1, -.02], lh: [.02, 1, -.02], rt: 2.6, lt: 2.6, rb: -.6, lb: -.6 }, scBow);
const scSlam = P({ sp: [-.36, 0, 0], ch: [-.4, 0, 0], hd: [-.3, 0, 0], rh: [-.02, .7, -.7], lh: [-.02, .7, -.7], rb: 1.1, lb: 1.1, lf: [.3, .66, -.2], lp: .8, rf: [.3, .6, -.28], rp: .8 }, scUp);
const dcShow = P({ hr: [-.08, 0, 0], sp: [-.2, 0, 0], ch: [-.22, 0, 0], hd: [-.25, 0, 0], lh: [0, .92, .35], rh: [0, .92, .35], lf: [.15, .1, -.4], lp: 1, rf: [.15, .16, -.5], rp: 1 }, reach2);
const dcClutch = P({ hr: [.12, 0, 0], sp: [.34, 0, 0], ch: [.2, 0, 0], hd: [-.5, 0, 0], lh: [-.12, -.3, .6], rh: [-.12, -.3, .6], le: [1, 0, -.6], re: [1, 0, -.6], lt: 1.6, rt: 1.6, lb: -.3, rb: -.3, lf: [.24, .56, -.06], lp: .8, rf: [.24, .48, -.16], rp: .9, lk: [.7, 0, 1], rk: [.7, 0, 1] }, dcShow);
const crIn = P({ hr: [0, .1, 0], sp: [.22, .35, 0], ch: [.12, .35, 0], hd: [-.3, -.4, 0], rh: [-.42, -.22, .4], re: [1, .15, .2], rt: 1, rb: .9, lh: [.6, .4, .5], lf: [.18, .62, .4], lp: .2, rf: [.18, .3, -.48], rp: 1 }, cockTom);
const crSwing = P({ hr: [-.05, -.25, 0], sp: [0, -.5, .1], ch: [-.1, -.5, .05], hd: [-.2, .8, 0], rh: [.7, -.45, -.65], re: [.8, .3, -.8], rt: 1.2, rb: .8, lh: [.5, .55, .6], lf: [.2, .6, .4], rf: [.2, .4, -.52], rp: 1 }, cockTom);
const elUp = P({ hr: [-.1, -.1, 0], sp: [-.14, -.25, .06], ch: [-.14, -.3, .08], hd: [-.35, .3, 0], rh: [.12, 1, -.05], re: [.9, .2, .2], rb: -.2, lh: [.8, .3, .3], lf: [.2, .78, .34], lp: .4, rf: [.18, .3, -.45], rp: 1 }, reach);
const elSlam = P({ hr: [.05, .1, .05], sp: [.18, .2, .05], ch: [.15, .25, .08], hd: [-.2, -.2, 0], rh: [.12, .12, .55], re: [.35, 1, .5], rt: 2.4, rb: .3, lh: [.9, .35, -.2], lf: [.32, .62, .3], lp: .3, rf: [.28, .45, .05], rp: .6 }, slam);
export const hangElbow = P({ hr: [-.15, .1, .1], sp: [0, .1, .05], ch: [.05, .1, .1], hd: [.1, .3, 0], rh: [.12, .1, .5], re: [.35, 1, .5], rt: 2.4, rb: .5, lh: [.55, -.6, .35], lf: [.16, .22, .3], lp: .8, rf: [.18, .1, .12], rp: .9 }, elSlam);
const fin = (a, b, c, h = .62) => [[h, a, E.lin], [.69, b, E.in], [.76, c, E.snap], [1, c, E.lin]];
Object.assign(C, {
  eastbay360: [[0, dkGather], [.12, dkRise, E.out], [.27, ebHigh, E.io], [.36, ebTake, E.lin], [.5, cockTom, E.io], ...fin(cockTom, reach, slam)],
  reverse: [[0, dkGather], [.13, dkRise, E.out], [.34, rvScoop, E.io], [.44, rvScoop, E.lin], [.58, rvUp, E.io], [.66, rvUp, E.lin], [.75, rvSlam, E.snap], [1, rvSlam, E.lin]],
  doubleclutch: [[0, dkGather], [.12, dkRise, E.out], [.26, dcShow, E.out], [.33, dcShow, E.lin], [.46, dcClutch, E.io], [.55, dcClutch, E.lin], [.68, reach2, E.in], [.76, slam2, E.snap], [1, slam2, E.lin]],
  cradle: [[0, dkGather], [.12, dkRise, E.out], [.25, crIn, E.io], [.34, crIn, E.lin], [.46, crSwing, E.io], [.57, cockTom, E.io], ...fin(cockTom, reach, slam, .63)],
  scorpion: [[0, dkGather], [.13, dkRise, E.out], [.36, scBow, E.io], [.6, scBow, E.lin], [.69, scUp, E.in], [.76, scSlam, E.snap], [1, scSlam, E.lin]],
  elbow: [[0, dkGather], [.13, dkRise, E.out], [.32, cockTom, E.io], [.5, cockTom, E.lin], [.64, elUp, E.io], [.75, elSlam, E.snap], [1, elSlam, E.lin]],
});
// min..max: metres from the rim at take-off. spin / flip: turns until the slam (half a turn = back to the rim). lift: extra body height at the slam, hang: pose after it
// three more: legs apart and the arm to the sky, eyes covered, two turns
const jmOpen = P({ hy: 0, hr: [.06, -.35, .04], sp: [-.12, -.2, .04], ch: [-.16, -.28, .1], hd: [-.18, .5, 0], rh: [.3, .95, .1], re: [.8, .1, .3], rt: 2.6, rb: -.2, lh: [.86, -.05, -.42], lt: 2, lf: [.3, .3, .66], lp: .5, rf: [.3, .28, -.66], rp: 1, lk: [.35, 0, 1], rk: [.35, 0, 1] }, cockTom);
const jmGlide = P({ hr: [.02, -.2, .02], sp: [-.2, -.25, .04], lh: [.92, .12, -.3], rh: [.34, .92, -.05], lf: [.32, .42, .6], rf: [.3, .34, -.72] }, jmOpen);
const laCover = P({ lh: [-.2, .34, .34], le: [.9, .5, .3], lt: 1.4, hd: [.22, .2, -.12] }, cockTom), laHold = P({ sp: [-.28, -.4, .06], rh: [.46, .8, -.56], hd: [.26, .3, -.16] }, laCover);
Object.assign(C, {
  jumpman: [[0, dkGather], [.12, dkRise, E.out], [.27, jmOpen, E.out], [.52, jmGlide, E.lin], ...fin(cockTom, reach, slam, .62)],
  lookaway: [[0, dkGather], [.12, dkRise, E.out], [.32, laCover, E.io], [.6, laHold, E.lin], [.69, P({ lh: [-.2, .34, .34], le: [.9, .5, .3] }, reach), E.in], [.76, P({ lh: [-.2, .32, .36], le: [.9, .5, .3] }, slam), E.snap], [1, slam, E.io]],
  whirl720: C.tomahawk,
});
// landings: deep with a hand on the floor, then up; the light one absorbs and steps out
const lnDeep = P({ hy: -.56, hz: -.04, hr: [.12, .1, 0], sp: [.62, -.2, .1], ch: [.22, -.12, 0], hd: [-.68, .15, 0], rh: [.18, -.98, .42], re: [.9, .2, -.5], rt: 1.3, lh: [.85, -.05, -.5], le: [.5, .6, -.8], lt: 2.2, lf: [.28, 0, .26], rf: [.3, 0, -.3], rp: .75, lk: [.6, 0, 1], rk: [.6, 0, 1] });
const lnSoft = P({ hy: -.42, sp: [.5, 0, 0], ch: [.18, 0, 0], hd: [-.5, 0, 0], lh: [.7, -.35, .3], rh: [.7, -.35, .3], lt: 1.2, rt: 1.2, lf: [.24, 0, .14], rf: [.24, 0, -.1], lk: [.4, 0, 1], rk: [.4, 0, 1] });
const lnRise = P({ hy: -.16, sp: [.2, .1, 0], ch: [0, .1, 0], hd: [-.22, 0, 0], lh: [.4, -.7, .1], rh: [.45, -.62, .2], lf: [.2, 0, .16], rf: [.22, .03, -.18], rp: .4 });
Object.assign(C, { landHard: [[0, land], [.07, lnDeep, E.out], [.2, P({ hy: -.53, hd: [-.5, .3, 0] }, lnDeep), E.lin], [.44, lnRise, E.io], [.6, idle, E.io]], landSoft: [[0, land], [.08, lnSoft, E.out], [.14, lnSoft, E.lin], [.32, lnRise, E.io], [.46, idle, E.io]] });
export const DUNKS = [
  { name: 'tomahawk', min: 0, max: 3.6, power: .2, two: false, spin: 0, flip: 0 }, { name: 'hammer2', min: 0, max: 3, power: .3, two: true, spin: 0, flip: 0 },
  { name: 'reverse', min: 0, max: 3, power: .35, two: false, spin: .5, flip: 0 }, { name: 'doubleclutch', min: 1.2, max: 3.8, power: .4, two: true, spin: 0, flip: 0 },
  { name: 'cradle', min: 1.6, max: 4.4, power: .5, two: false, spin: 0, flip: 0 }, { name: 'windmill', min: 2, max: 5, power: .55, two: false, spin: 0, flip: 0 },
  { name: 'elbow', min: 1.4, max: 4, power: .65, two: false, spin: 0, flip: 0, lift: .5, hang: 'hangElbow' }, { name: 'spin360', min: 2.2, max: 5.5, power: .65, two: false, spin: 1, flip: 0 },
  { name: 'legs', min: 2.6, max: 5.5, power: .75, two: false, spin: 0, flip: 0 }, { name: 'scorpion', min: 2.2, max: 5, power: .8, two: true, spin: .5, flip: 0 },
  { name: 'flip', min: 3, max: 6, power: .9, two: false, spin: 0, flip: 1 }, { name: 'eastbay360', min: 3, max: 6, power: 1, two: false, spin: 1, flip: 0 },
  { name: 'jumpman', min: 2, max: 5.6, power: .45, two: false, spin: 0, flip: 0 }, { name: 'lookaway', min: 1.4, max: 4.4, power: .6, two: false, spin: 0, flip: 0 }, { name: 'whirl720', min: 3.2, max: 6, power: .95, two: false, spin: 2, flip: 0 },
];

// ---- skill clips, seconds. The hit moment is in KEY (anim.js), whole-body turns in SPIN there
const taPull = P({ hy: -.12, hz: -.02, sp: [-.05, -.3, 0], ch: [-.1, -.25, 0], hd: [-.05, .4, 0], rh: [.5, .1, .4], re: [1, .2, -.3], rt: 1.2, rb: .9, lh: [.4, -.5, .3], lt: 1.4, lb: .9, lf: [.24, 0, .16], rf: [.24, 0, -.14] });
const taHit = P({ hy: -.18, hz: .03, sp: [.14, .16, 0], ch: [-.12, .15, 0], hd: [-.16, -.2, .06], rh: [-.42, -.22, .32], re: [1, .15, .1], rt: 1, rb: .6, lh: [.6, -.5, .1], lt: 1.4, lb: .9 }, taPull);
const taGo = P({ hy: -.34, hz: .12, hr: [.18, 0, 0], sp: [.5, .1, 0], ch: [.05, .1, 0], hd: [-.68, -.1, 0], rh: [.75, -.35, -.55], re: [.6, .3, -1], rt: 2, rb: .8, lh: [.8, -.4, -.45], le: [.6, .3, -1], lt: 2, lb: .8, lf: [.2, 0, .46], rf: [.24, .02, -.46], rp: .9, lk: [.4, 0, 1], rk: [.4, 0, 1] });
const frWind = P({ hy: -.26, hx: -.04, hr: [0, -.25, 0], sp: [.15, -.45, .05], ch: [.05, -.4, 0], hd: [-.18, .9, 0], rh: [.75, -.1, -.6], re: [.6, -.6, -.6], rt: 2.6, rb: -.8, lh: [.2, -.1, .85], lt: 2.6, lf: [.26, 0, .3], rf: [.28, 0, -.24], rp: .2, lk: [.5, 0, 1], rk: [.5, 0, 1] });
const frSweep = P({ hy: -.32, hx: .05, hr: [0, .2, 0], sp: [.26, .45, -.05], ch: [.08, .4, 0], hd: [-.28, -.75, 0], rh: [-.1, .04, .98], re: [.7, -.7, -.2], rt: PI, rb: -1.3, lh: [.7, -.4, -.5], lt: 1.2, rp: .6 }, frWind);
const frEnd = P({ hy: -.3, sp: [.2, .6, -.08], ch: [.08, .5, 0], hd: [-.24, -.95, 0], rh: [-.55, .1, .75], rb: -1.1 }, frSweep);
const blLow = P({ hy: -.52, hz: .06, hr: [.25, -.35, 0], sp: [.62, -.2, .1], ch: [.2, -.15, 0], hd: [-.72, .5, 0], rh: [.7, -.45, -.7], re: [.5, .4, -1], rt: 1, rb: .6, lh: [-.05, -.75, .6], lt: 2, lf: [.24, 0, .42], rf: [.3, 0, -.46], rp: .95, lk: [.5, 0, 1], rk: [.4, 0, 1] });
const blOut = P({ hy: -.4, hz: .16, hr: [.35, .25, 0], sp: [.5, .3, 0], ch: [.05, .2, 0], hd: [-.72, -.45, 0], rh: [.3, -.4, -.95], lh: [.5, -.45, -.8], le: [.6, .4, -1], lf: [.18, .05, .62], rf: [.2, .1, -.66], rp: 1.1 }, blLow);
const clSeal = P({ hy: -.2, sp: [.1, 0, 0], ch: [.05, 0, 0], hd: [.02, 0, 0], rh: [-.32, .02, .5], re: [1, -.5, 0], rt: PI / 2, rb: -.5, lh: [-.32, -.1, .46], le: [1, -.6, 0], lt: PI / 2, lb: -.5, lf: [.2, 0, .1], rf: [.2, 0, -.1] });
const clSpin = P({ hy: -.3, sp: [.25, .4, .08], ch: [.1, .4, 0], hd: [-.2, -.6, 0], rh: [-.2, -.3, .5], lh: [.1, -.35, .5], le: [1, -.3, -.4], lf: [.1, .02, .1], lp: .5, rf: [.14, .08, -.2], rp: .8 }, clSeal);
const clOut = P({ hy: -.36, hr: [0, -.2, 0], sp: [.3, -.3, 0], ch: [.1, -.25, 0], hd: [-.4, .5, 0], rh: [.9, -.25, -.3], rt: 2.6, rb: -.5, lh: [.75, -.2, .5], lt: 2.6, lb: -.5, lf: [.34, 0, .2], rf: [.32, 0, -.24], rp: .4, lk: [.5, 0, 1], rk: [.5, 0, 1] });
const roIn = P({ hy: -.34, sp: [.5, 0, 0], ch: [.35, 0, 0], hd: [.05, 0, 0], rh: [-.42, -.3, .38], re: [1, -.1, .2], rt: 1.2, rb: .8, lh: [-.42, -.2, .44], le: [1, -.1, .2], lt: 1.2, lb: .8, lf: [.26, 0, .1], rf: [.26, 0, -.1], lk: [.5, 0, 1], rk: [.5, 0, 1] });
const roOut = P({ hy: -.26, hz: .04, hr: [.05, 0, 0], sp: [-.2, 0, 0], ch: [-.42, 0, 0], hd: [-.12, 0, 0], rh: [.92, -.22, -.3], re: [.3, -.9, -.6], rt: 2.6, rb: -.9, lh: [.92, -.22, -.3], le: [.3, -.9, -.6], lt: 2.6, lb: -.9, lf: [.36, 0, .16], rf: [.36, 0, -.14], lk: [.65, 0, 1], rk: [.65, 0, 1] }, roIn);
const whWind = P({ hy: -.34, sp: [.3, -.5, .1], ch: [.1, -.45, 0], hd: [-.3, .7, 0], rh: [.8, -.3, -.4], rt: 2, lh: [-.1, -.3, .7], lt: 1.6, lf: [.26, 0, .2], rf: [.26, 0, -.18], rp: .5, lk: [.5, 0, 1], rk: [.5, 0, 1] });
const whOpen = P({ hy: -.14, sp: [.06, .25, .16], ch: [-.05, .3, .08], hd: [-.12, -.5, -.05], rh: [.98, .12, .15], re: [.2, -.8, -.6], rt: PI, rb: -.2, lh: [.95, -.12, -.1], le: [.2, -.8, -.6], lt: PI, lb: -.2, lf: [.07, 0, .02], lp: .75, rf: [.42, .34, .12], rp: .5, lk: [.2, 0, 1], rk: [.7, 0, 1] });
const smUp = P({ hy: .4, sp: [-.12, 0, 0], ch: [-.18, 0, 0], hd: [.02, 0, 0], rh: [.5, .85, .05], rt: 2, rb: .8, lh: [.5, .85, .05], lt: 2, lb: .8, lf: [.24, .84, .16], lp: .3, rf: [.24, .8, .08], rp: .3, lk: [.7, 0, 1], rk: [.7, 0, 1] });
const smHit = P({ hy: -.48, hr: [.05, 0, 0], sp: [.5, 0, 0], ch: [.2, 0, 0], hd: [-.5, 0, 0], rh: [.6, -.72, .3], re: [.8, .1, -.8], rt: 1.6, rb: .8, lh: [.6, -.72, .3], le: [.8, .1, -.8], lt: 1.6, lb: .8, lf: [.4, 0, .08], rf: [.4, 0, -.08], lk: [.8, 0, 1], rk: [.8, 0, 1] });
const grWind = P({ hy: -.3, hz: -.06, sp: [.2, -.5, 0], ch: [.05, -.45, 0], hd: [-.25, .85, 0], rh: [.45, -.1, -.6], re: [.7, .1, -1], rt: 2, rb: -.5, lh: [.15, -.15, .9], lt: 2, lf: [.2, 0, .2], rf: [.24, 0, -.36], rp: .4, lk: [.4, 0, 1], rk: [.4, 0, 1] });
const grOut = P({ hy: -.44, hz: .22, hr: [.15, .2, 0], sp: [.5, .55, 0], ch: [.2, .45, 0], hd: [-.6, -.95, 0], rh: [.0, .06, 1.02], re: [.6, -.6, -.2], rt: 2.9, rb: -.9, lh: [.55, -.1, -.85], le: [.5, .2, -1], lt: 1.4, lf: [.2, 0, .62], rf: [.2, 0, -.62], rp: 1, lk: [.35, 0, 1], rk: [.2, 0, 1] });
const grPull = P({ hy: -.32, hz: -.02, hr: [0, -.1, 0], sp: [.26, -.25, 0], ch: [.08, -.2, 0], hd: [-.32, .4, 0], rh: [.05, -.3, .45], re: [.9, .1, -.8], rt: 1.8, rb: .9, lh: [.6, -.35, .35], lf: [.22, 0, .3], rf: [.24, 0, -.3], rp: .4 }, grWind);
const foDraw = P({ hy: -.44, hr: [0, -.5, 0], sp: [.4, -.2, .06], ch: [.15, -.2, 0], hd: [-.5, .85, 0], rh: [-.5, -.68, .3], re: [.9, .1, .5], rt: 1.1, rb: .1, lh: [.2, -.82, .02], le: [.9, .2, -1], lt: .5, lb: .1, lf: [.26, 0, .4], rf: [.32, 0, -.42], rp: .6, lk: [.6, 0, 1], rk: [.5, 0, 1] });
const foOpen = P({ hy: -.32, hz: .1, hr: [0, .1, 0], sp: [.15, .3, -.05], ch: [-.05, .35, 0], hd: [-.25, -.5, 0], rh: [.9, .3, .35], re: [.4, -.8, -.4], rt: 2.6, rb: 0, lh: [.35, -.68, -.4], lt: .8, lf: [.24, 0, .46], rf: [.28, 0, -.46], rp: .8 }, foDraw);
const waIn = P({ hy: -.4, sp: [.42, 0, 0], ch: [.15, 0, 0], hd: [-.4, 0, 0], rh: [-.05, -.5, .5], re: [1, -.2, -.2], rt: 2, rb: -.6, lh: [-.05, -.5, .5], le: [1, -.2, -.2], lt: 2, lb: -.6, lf: [.26, 0, .06], rf: [.26, 0, -.06], lk: [.6, 0, 1], rk: [.6, 0, 1] });
const waUp = P({ hy: -.2, hz: .04, sp: [.0, 0, 0], ch: [-.12, 0, 0], hd: [-.12, 0, 0], rh: [.62, .74, .3], re: [.8, -.4, .1], rt: PI, rb: -.7, lh: [.62, .74, .3], le: [.8, -.4, .1], lt: PI, lb: -.7, lf: [.42, 0, .06], rf: [.42, 0, -.06], lk: [.75, 0, 1], rk: [.75, 0, 1] });
Object.assign(C, {
  skillTaunt: [[0, idle], [.09, taPull, E.out], [.17, taHit, E.whip], [.27, taPull, E.io], [.35, taHit, E.whip], [.43, taHit, E.lin], [.56, taGo, E.whip], [.7, taGo, E.lin]],
  skillFreeze: [[0, ready], [.15, frWind, E.out], [.21, frWind, E.lin], [.34, frSweep, E.whip], [.46, frEnd, E.out], [.62, ready, E.io]],
  skillBlink: [[0, ready], [.12, blLow, E.out], [.24, blLow, E.lin], [.32, blOut, E.whip], [.42, blOut, E.lin], [.55, ready, E.io]],
  skillClone: [[0, idle], [.11, clSeal, E.out], [.2, clSeal, E.lin], [.34, clSpin, E.io], [.46, clOut, E.whip], [.6, clOut, E.lin]],
  skillRoar: [[0, idle], [.14, roIn, E.out], [.22, roIn, E.lin], [.32, roOut, E.whip], [.58, roOut, E.lin], [.7, ready, E.io]],
  skillWhirl: [[0, ready], [.12, whWind, E.out], [.24, whOpen, E.whip], [.48, whOpen, E.lin], [.6, clOut, E.io]],
  skillStomp: [[0, idle], [.09, blockCrouch, E.out], [.21, smUp, E.out], [.3, smHit, E.in], [.5, smHit, E.lin], [.7, idle, E.io]],
  skillGrab: [[0, ready], [.12, grWind, E.out], [.22, grOut, E.whip], [.32, grOut, E.lin], [.46, grPull, E.whip], [.6, ready, E.io]],
  skillFocus: [[0, idle], [.14, foDraw, E.out], [.36, foDraw, E.lin], [.44, foOpen, E.whip], [.6, foOpen, E.lin], [.7, ready, E.io]],
  skillWall: [[0, ready], [.13, waIn, E.out], [.24, waUp, E.whip], [.56, waUp, E.lin], [.7, ready, E.io]],
});

// ---- more dribble moves. snatch: hard pull back through the legs; doublecross: right-left-right; shamgod: pushed far out with the right, raked back by the left
const snPlant = P({ hy: -.36, hz: .12, hr: [.1, 0, 0], sp: [.6, -.1, .05], ch: [.12, -.1, 0], hd: [-.6, .15, 0], rh: [.22, -.7, .62], rt: 2.4, lh: [.5, -.35, .4], lt: 1.4, lf: [.2, 0, .56], lp: -.15, rf: [.24, 0, -.3], rp: .6, lk: [.45, 0, 1], rk: [.4, 0, 1] });
const snPull = P({ hy: -.26, hz: -.1, hr: [-.08, .1, 0], sp: [.3, .12, -.05], ch: [.06, .1, 0], hd: [-.35, -.1, 0], rh: [.05, -.82, -.05], rt: 1.4, lh: [.3, -.8, -.1], lt: 2, lf: [.22, .1, .5], lp: -.1, rf: [.24, .02, -.4], rp: .8 }, snPlant);
const snSet = P({ hy: -.24, hz: -.06, sp: [.22, .1, -.06], ch: [0, .1, 0], hd: [-.22, -.15, 0], rh: [.55, -.3, .4], rt: 1.4, lh: [.32, -.68, .35], lt: 2.6, lf: [.26, 0, .22], rf: [.24, 0, -.24], rp: .3 }, snPlant);
const shPush = P({ hy: -.44, hx: -.1, hz: .1, hr: [.1, -.2, 0], sp: [.62, -.25, .3], ch: [.15, -.2, .12], hd: [-.6, .3, -.2], rh: [.62, -.5, .75], re: [.7, -.2, -.6], rt: 2.6, lh: [.35, -.4, .5], lt: 1.6, lf: [.3, 0, -.12], lp: .7, rf: [.5, 0, .36], lk: [.3, 0, 1], rk: [.7, 0, 1] });
const shRake = P({ hy: -.44, hx: -.04, sp: [.68, -.45, .15], ch: [.2, -.4, .05], hd: [-.65, .6, -.1], rh: [.85, -.3, .1], rt: 1.6, lh: [-.5, -.62, .72], le: [.8, -.2, -.5], lt: 1.2, lb: .3, lf: [.32, .1, .16], lp: .3 }, shPush);
Object.assign(DR, {
  snatch: [[0, snPlant], [.1, snPlant, E.lin], [.24, snPull, E.whip], [.36, snSet, E.io], [.44, snSet, E.lin]],
  doublecross: [[0, crWind], [.06, crWind, E.lin], [.16, crDrop, E.out], [.24, mirror(crWind), E.io], [.34, mirror(crDrop), E.out], [.48, mirror(crOut), E.io]],
  shamgod: [[0, crWind], [.13, shPush, E.out], [.2, shPush, E.lin], [.31, shRake, E.out], [.48, crOut, E.io]],
});
Object.assign(C, { snatch: DR.snatch, doublecross: DR.doublecross, shamgod: DR.shamgod });
export { P, mirror, mixPose };

// ---- the Absolute: he never strains. Weight nowhere, chin up, one hand is always enough
const fl = { hy: .115, lf: [.075, .115, .03], lp: .75, rf: [.10, .185, -.07], rp: .95, lk: [.12, 0, 1], rk: [.3, 0, 1] };
export const absStand = P({ hy: .0, hx: .02, hr: [0, -.18, .03], sp: [-.05, .06, -.02], ch: [-.10, .08, 0], hd: [.10, .06, .03], lh: [-.16, -.70, -.26], le: [1, -.1, -.7], lt: .4, rh: [.36, -.52, .52], re: [.6, -.9, -.2], rt: .1, rb: .1, lf: [.13, 0, .05], rf: [.11, 0, -.05] });
export const absFloat = P({ ...fl, sp: [-.06, 0, 0], ch: [-.12, 0, 0], hd: [.13, 0, 0], lh: [.42, -.74, .10], le: [.8, -.2, -.8], lt: .7, lb: -.3, rh: [.44, -.70, .16], re: [.8, -.2, -.8], rt: .7, rb: -.3 });
export const absCross = P({ ...fl, ch: [-.10, 0, 0], sp: [-.04, 0, 0], hd: [.12, 0, .02], lh: [-.38, -.28, .42], le: [1, -.7, .1], lt: 1.2, rh: [-.42, -.2, .48], re: [1, -.7, .1], rt: 1.2 });
export const absCall = P({ ...fl, hr: [0, -.2, 0], ch: [-.08, -.06, 0], hd: [.10, .20, .05], lh: [.22, .02, .92], le: [.6, -.8, 0], lt: 2.7, lb: -.55, rh: [.3, -.84, -.1], rt: .8 });
export const absWide = P({ ...fl, hy: .15, sp: [-.10, 0, 0], ch: [-.20, 0, 0], hd: [-.08, 0, 0], lh: [.80, -.26, .24], le: [.4, -.9, -.4], lt: 2.3, lb: -.5, rh: [.80, -.26, .24], re: [.4, -.9, -.4], rt: 2.3, rb: -.5 });
const absBack = P({ lh: [.40, .20, .42], le: [.8, -.6, -.3], lt: 2.9, lb: -.9 }, absCall), absPush = P({ lh: [.10, .10, 1], le: [.5, -.9, 0], lt: PI, lb: -1.25, hd: [.06, .1, 0] }, absCall);
Object.assign(C, { absRise: [[0, absFloat], [.7, absWide, E.io], [1.9, absWide, E.lin], [2.5, absFloat, E.io]], absCall: [[0, absFloat], [.4, absCall, E.io], [1.6, absCall, E.lin], [2.1, absFloat, E.io]], absSkill: [[0, absFloat], [.10, absBack, E.out], [.19, absPush, E.whip], [.36, absPush, E.lin], [.5, idle, E.io]] });
