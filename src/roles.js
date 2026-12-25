// What each fighter is good at, what upgrades really change, and how a computer plays that role. Pure data and maths: the game and the menu read the same numbers
const D = { // neutral profile
  three: 1, mid: 1, off: 1, take: 0, thru: 0, ankle: 1, feet: 1, lag: 1, steal: 1, block: 0, cont: 1, reb: 1, body: 1, sprint: 1, assist: 0, spd: 0, wind: 1, // the player feels these
  a3: 1, am: 1, ad: 1, af: 1, ap: 1, as: 1, aj: 1, cut: 1, rim: false, help: 1, moves: null }; // the computer follows these
const R = (name, plus, minus, o) => ({ name, plus, minus, p: { ...D, ...o } });
export const ROLES = {
  ren: R('Данкер', 'Взлетает издалека и забивает через защитника', 'слабая трёха', { take: .7, thru: .35, three: .68, a3: .05, am: .5, ad: 2.4, cut: .5, ap: .7, moves: ['hesi', 'cross', 'spin'] }),
  yuki: R('Снайпер', 'Окно трёхи в полтора раза шире', 'почти не данкует, теряется в контакте', { three: 1.5, take: -.7, body: .75, cont: .85, a3: 6, am: .7, ad: .1, cut: 3, moves: ['step', 'step', 'cross'] }),
  kai: R('Дриблер', 'Чаще роняет финтами и меньше на них устаёт', 'плохо накрывает броски', { wind: .7, ankle: 1.7, mid: 1.1, block: -.4, cont: .75, a3: .5, ad: 1.5, af: 2.2, ap: .6, moves: ['cross', 'behind', 'spin', 'cross', 'hesi'] }),
  kage: R('Призрак', 'После финта соперник теряет его надолго', 'слаб под щитом', { lag: 2, mid: 1.25, three: .9, reb: .8, a3: .5, am: 2, ad: 1, af: 1.4, as: 1.2, moves: ['behind', 'spin', 'step'] }),
  ryuga: R('Король двора', 'Силён во всём сразу', 'дорого стоит', { three: 1.12, mid: 1.12, take: .3, thru: .25, ankle: 1.15, steal: 1.12, block: .3, cont: 1.15, reb: 1.15, body: 1.2 }),
  mika: R('Разыгрывающая', 'Её пас расширяет окно броска напарнику, почти не устаёт', 'слабая под щитом', { wind: .8, assist: 1, sprint: .45, spd: .15, take: -.8, reb: .75, body: .75, three: 1.1, a3: 1, ad: .5, ap: 2.6, af: 1.3, moves: ['cross', 'behind', 'step'] }),
  bruno: R('Силовик', 'Продавливает защиту телом, данк почти не накрыть', 'медленный, трёха не летит', { wind: 1.3, body: 1.9, thru: .55, three: .6, mid: .9, reb: 1.35, feet: .7, a3: .05, am: .5, ad: 2.8, af: .4, cut: .7, rim: true, moves: ['spin', 'hesi'] }),
  amara: R('Охотница', 'Отбирает мяч чаще и чаще пробует', 'обычный бросок', { steal: 1.45, cont: 1.2, three: .85, a3: .5, ad: 1.2, as: 2, aj: 1.1, moves: ['cross', 'hesi'] }),
  jin: R('Мастер трёхи', 'После финта окно броска намного шире', 'слабый отбор', { off: 1.65, three: 1.1, steal: .75, take: -.3, a3: 4, am: 1.6, ad: .2, af: 1.6, cut: 2, moves: ['step', 'step', 'cross', 'step'] }),
  goro: R('Центровой', 'Блок и подбор с большого расстояния', 'медленный, легко падает от финтов', { wind: 1.3, block: .9, cont: 1.4, reb: 1.7, body: 1.4, feet: 1.45, three: .55, thru: .3, a3: .03, am: .4, ad: 2, af: .3, cut: .8, rim: true, help: 1.7, aj: 1.25, moves: ['spin'] }),
};
// what a fighter is taken for: the second filter of the list
export const TYPES = [['dunk', 'Данк', ['ren', 'bruno', 'taro', 'riko', 'ryuga', 'zero']], ['shot', 'Бросок', ['yuki', 'dan', 'jin', 'rei']], ['drib', 'Финты', ['kai', 'mika', 'nana', 'kage', 'noa']], ['def', 'Защита', ['tetsu', 'amara', 'goro']]];
export const roleOf = id => ROLES[id] || ROLES.ryuga;
const c = (x, n = 2) => String(+x.toFixed(n)).replace('.', ',');
// one upgrade step = one clear change. n is 0..5
export const UP = {
  shot: { win: n => 1 + .14 * n, text: n => `Окно идеала +${14 * n}%`, max: 'После 2 попаданий окно ещё шире' },
  dunk: { take: n => .2 * n, thru: n => .08 * n, text: n => `Взлёт +${c(.2 * n)} м, сквозь блок +${8 * n}%`, max: 'Окно данка вдвое шире' },
  spd: { v: n => 1 + .03 * n, stam: n => (n >= 5 ? 0 : 1 - .15 * n), drib: n => (n >= 5 ? .5 : 1 - .08 * n), text: n => `Скорость +${3 * n}%, силы +${Math.round((1 / (1 - .15 * Math.min(n, 4)) - 1) * 100)}%`, max: 'Вечный спринт, финты вдвое легче' },
  def: { steal: n => .06 * n, reach: n => .2 * n, text: n => `Отбор +${6 * n}%, блок с ${c(3.7 + .2 * n)} м`, max: 'После отбора рывок скорости' },
  dash: { rate: n => 1 + .2 * n, len: n => 1 + .06 * n, text: n => `Заряд +${20 * n}%, длина +${6 * n}%`, max: 'Третий заряд' },
};
export const NONE = { shot: 0, dunk: 0, spd: 0, def: 0, dash: 0 };
