// Key poses and clips. lh/rh = wrist target from the shoulder [out, up, fwd] in arm lengths
import { P, mirror, mixPose, PN } from './char.js';
import { clamp, lerp, smooth } from './gfx.js';
const PI = Math.PI;
export const E = {
  lin: t => t, in: t => t * t, in3: t => t * t * t, out: t => 1 - (1 - t) ** 2, out3: t => 1 - (1 - t) ** 3, out5: t => 1 - (1 - t) ** 5, io: t => t * t * (3 - 2 * t),
  back: t => { const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; }, hold: t => (t < .999 ? 0 : 1), snap: t => (t < .25 ? .72 * (t / .25) : .72 + .28 * (1 - (1 - (t - .25) / .75) ** 2)),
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
const cannSet = P({ hy: -.34, sp: [-.15, 0, 0], ch: [-.2, 0, 0], hd: [-.35, 0, 0], rh: [-.12, .55, -.1], re: [.9, .3, .6], rt: PI, rb: -1.2, lh: [-.12, .55, -.1], le: [.9, .3, .6], lt: PI, lb: -1.2, lf: [.2, 0, .1], rf: [.2, 0, -.1] });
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
  let i = 0; while (i < clip.length - 1 && clip[i + 1][0] <= t) i++; if (i >= clip.length - 1) { out.set(clip[clip.length - 1][1]); return out; }
  const a = clip[i], b = clip[i + 1], u = clamp((t - a[0]) / (b[0] - a[0])); return mixPose(out, a[1], b[1], (b[2] || E.io)(u));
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
export { P, mirror, mixPose };
