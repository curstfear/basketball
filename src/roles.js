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
  taro: R('Акробат', 'Взлетает на данк с самого дальнего расстояния', 'лёгкий, его легко продавить', { take: 1.1, body: .65, thru: .1, three: .7, block: .1, a3: .1, am: .5, ad: 2.4, af: 1.3, cut: .8, moves: ['spin', 'behind', 'hesi'] }),
  nana: R('Неутомимая', 'Почти не устаёт и бегает быстрее всех', 'слабый данк, теряется в контакте', { wind: .5, sprint: .3, spd: .3, take: -.6, body: .7, ankle: 1.25, a3: 1.2, am: 1.2, ad: .7, af: 2, as: 1.15, ap: 1.3, moves: ['cross', 'step', 'behind', 'spin'] }),
  tetsu: R('Тюремщик', 'От него почти невозможно уйти, крепкий отбор', 'бросок издалека хромает', { steal: 1.3, feet: .55, cont: 1.35, body: 1.5, reb: 1.15, block: .25, three: .7, spd: .1, a3: .15, am: .7, ad: 1.8, as: 1.6, aj: 1.15, cut: .7, help: 1.3, moves: ['hesi', 'spin'] }),
  dan: R('Бомбардир', 'Не теряет меткости даже с центра площадки', 'слабый в защите', { three: 1.35, off: 1.2, steal: .7, cont: .75, take: -.2, a3: 5, am: .8, ad: .4, af: 1.2, cut: 1.8, moves: ['step', 'behind', 'step'] }),
  riko: R('Зверь', 'Данк через кого угодно, первый на подборе', 'трёха почти не летит', { take: .9, thru: .5, body: 1.35, reb: 1.5, spd: .2, block: .3, three: .6, mid: .9, a3: .05, am: .3, ad: 3, af: .8, as: 1.15, aj: 1.15, cut: .6, moves: ['hesi', 'spin', 'cross'] }),
  noa: R('Копирщица', 'Повторяет навык того, кто против неё', 'сама ничем не выделяется', { three: 1.15, mid: 1.15, ankle: 1.25, steal: 1.15, cont: 1.05, wind: .85, lag: 1.3, a3: 1.4, am: 1.3, ad: 1.1, af: 1.4, moves: ['behind', 'cross', 'step', 'spin'] }),
  rei: R('Хозяйка времени', 'Ждёт до последнего: окно броска шире, соперник теряется', 'слабая под щитом', { three: 1.25, mid: 1.3, off: 1.25, lag: 1.6, steal: 1.2, cont: 1.15, reb: .85, body: .9, a3: 2, am: 1.6, ad: .8, af: 1.2, as: 1.2, moves: ['hesi', 'step', 'behind'] }),
  zero: R('Легенда', 'Лучший во всём, слабых мест нет', 'очень дорого стоит', { three: 1.3, mid: 1.3, take: .95, thru: .55, ankle: 1.3, steal: 1.25, block: .5, cont: 1.3, reb: 1.3, body: 1.3, wind: .8, lag: 1.3, a3: 1.2, ad: 1.4, as: 1.2, aj: 1.15 }),
  bit: R('Диджей', 'Ловит ритм: соперник хуже держится после финта', 'слаб в защите', { ankle: 1.35, lag: 1.7, wind: .75, block: -.3, cont: .8, a3: .8, am: .9, ad: 1.2, af: 2.4, moves: ['cross', 'behind', 'hesi', 'cross', 'spin'] }),
  aiko: R('Кукловод', 'Отбирает мяч и цепко держит, не любит бегать', 'почти не данкует', { steal: 1.35, feet: .8, cont: 1.2, take: -.35, body: .8, mid: 1.35, three: 1.2, a3: 1.5, am: 1.3, ad: .7, as: 1.5, ap: 1.4, cut: 1.2, moves: ['behind', 'step', 'cross'] }),
  hiro: R('Фокусник', 'После финта окно броска шире, соперник теряется', 'слаб под щитом', { off: 1.35, lag: 1.6, mid: 1.15, reb: .8, body: .85, a3: 1.2, am: 1.5, ad: .9, af: 1.7, ap: 1.2, moves: ['behind', 'hesi', 'spin', 'step'] }),
  gin: R('Магнит', 'Мяч тянет к нему: лучший на подборе и крепкий блок', 'трёха хромает', { reb: 1.8, block: .5, cont: 1.25, body: 1.35, steal: 1.15, three: .65, wind: 1.15, a3: .1, am: .7, ad: 2, af: .5, aj: 1.2, cut: .8, rim: true, help: 1.4, moves: ['spin', 'hesi'] }),
  sena: R('Хозяйка дверей', 'Взлетает издалека и быстро бегает', 'теряется в контакте', { take: .6, sprint: .2, spd: .25, three: 1.15, body: .75, reb: .85, a3: 1.4, am: 1, ad: 1.4, af: 1.3, cut: .7, moves: ['step', 'spin', 'cross'] }),
  vlad: R('Вампир', 'Отбирает чаще, точен со средней, не боится блока', 'медленно копит дыхание', { mid: 1.3, steal: 1.3, thru: .35, cont: 1.2, reb: 1.1, block: .25, wind: 1.15, lag: 1.35, a3: .7, am: 1.1, ad: 2, as: 1.5, moves: ['hesi', 'spin', 'behind'] }),
  jay: R('Рикошет', 'Меткий со средней, финтует без остановки', 'слаб в защите', { mid: 1.3, wind: .8, ankle: 1.25, cont: .8, block: -.25, body: .85, a3: 1.1, am: 1.6, ad: 1, af: 1.9, moves: ['cross', 'behind', 'step', 'cross'] }),
  lola: R('Прыгунья', 'Взлетает в данк издалека, быстрая', 'бросает плохо', { take: 1, sprint: .25, spd: .15, reb: 1.2, three: .7, mid: .85, body: .75, a3: .2, am: .6, ad: 2.4, cut: .5, af: 1.3, moves: ['hesi', 'spin', 'cross'] }),
  nami: R('Хозяйка волн', 'Меткая трёха, не выпускает соперника к кольцу', 'почти не данкует', { three: 1.35, mid: 1.1, cont: 1.2, body: 1.15, take: -.4, a3: 2.6, am: 1, ad: .5, ap: 1.4, as: 1.15, moves: ['step', 'spin', 'behind'] }),
  lei: R('Мастер контратаки', 'Чаще отбирает и дольше не отстаёт', 'трёха хромает', { steal: 1.45, feet: .65, cont: 1.3, block: .2, three: .8, a3: .4, am: 1.2, ad: 1.7, as: 1.7, aj: 1.1, moves: ['spin', 'cross', 'hesi'] }),
  anj: R('Ангел', 'Меткая, взлетает в данк издалека', 'теряется в контакте', { take: 1.1, thru: .45, block: .7, cont: 1.2, steal: 1.1, mid: 1.35, three: 1.25, reb: 1.2, body: .85, wind: .85, a3: 1, am: 1, ad: 2, aj: 1.2, moves: ['hesi', 'spin', 'step'] }),
  rex: R('Киборг', 'Бьёт точно с любой точки, его не сдвинуть', 'медленный', { three: 1.4, mid: 1.4, body: 1.45, block: .35, cont: 1.2, thru: .25, sprint: .8, wind: 1.1, a3: 2.2, am: 1.3, ad: 1.2, af: .6, moves: ['step', 'hesi'] }),
  astra: R('Звёздная', 'Лучшая трёха, взлетает откуда угодно, не устаёт', 'теряется в контакте', { three: 1.6, mid: 1.4, take: 1.1, thru: .55, wind: .6, ankle: 1.3, lag: 1.45, sprint: .35, spd: .3, body: 1, cont: 1.35, steal: 1.3, block: .45, reb: 1.2, a3: 2.2, am: 1, ad: 1.6, as: 1.2, moves: ['step', 'spin', 'behind', 'cross'] }),
  akuma: R('Демон', 'Ломает любую защиту, у кольца его не пройти', 'слабых мест не видно, цена огромная', { take: 1.1, thru: .8, steal: 1.5, block: .85, cont: 1.55, reb: 1.5, body: 1.5, mid: 1.4, three: 1.3, lag: 1.35, ankle: 1.3, wind: .75, spd: .15, a3: .6, am: 1, ad: 2.4, as: 1.5, aj: 1.2, moves: ['spin', 'hesi', 'cross'] }),
  absolute: R('Идеал', 'Лучший во всём сразу: бросок, данк, финты, защита', '', { three: 2, mid: 1.9, off: 1.4, take: 1.3, thru: .95, ankle: 1.9, feet: .45, lag: 1.8, steal: 2, block: 1.15, cont: 2, reb: 2, body: 2, assist: .5, spd: .3, sprint: .2, wind: .5, a3: 1.4, am: 1, ad: 2, af: 1.3, as: 1.6, aj: 1.25, ap: 1.1, moves: ['hesi', 'step', 'spin', 'behind', 'cross'] }),
};
export const minus = r => (r.minus ? `Минус: ${r.minus}.` : 'Слабых мест нет.');
// what a fighter is taken for: the second filter of the list
export const TYPES = [['dunk', 'Данк', ['ren', 'bruno', 'taro', 'riko', 'ryuga', 'zero', 'vlad', 'lola', 'anj', 'akuma', 'absolute']], ['shot', 'Бросок', ['yuki', 'dan', 'jin', 'rei', 'sena', 'nami', 'rex', 'astra', 'absolute']], ['drib', 'Финты', ['kai', 'mika', 'nana', 'kage', 'noa', 'bit', 'hiro', 'jay', 'absolute']], ['def', 'Защита', ['tetsu', 'amara', 'goro', 'gin', 'aiko', 'lei', 'absolute']]];
export const roleOf = id => ROLES[id] || ROLES.ryuga;
const c = (x, n = 2) => String(+x.toFixed(n)).replace('.', ',');
// one upgrade step = one clear change. n is 0..5
export const UP = {
  shot: { win: n => 1 + .14 * n, text: n => `Окно идеала +${14 * n}%`, max: 'После 2 попаданий окно ещё шире', mx: 'Серия: окно шире' },
  dunk: { take: n => .2 * n, thru: n => .08 * n, text: n => `Взлёт +${c(.2 * n)} м, сквозь блок +${8 * n}%`, max: 'Окно данка вдвое шире', mx: 'Окно данка х2' },
  spd: { v: n => 1 + .03 * n, stam: n => (n >= 5 ? 0 : 1 - .15 * n), drib: n => (n >= 5 ? .5 : 1 - .08 * n), text: n => `Скорость +${3 * n}%, силы +${Math.round((1 / (1 - .15 * Math.min(n, 4)) - 1) * 100)}%`, max: 'Вечный спринт, финты вдвое легче', mx: 'Вечный спринт' },
  def: { steal: n => .06 * n, reach: n => .2 * n, text: n => `Отбор +${6 * n}%, блок с ${c(3.7 + .2 * n)} м`, max: 'После отбора рывок скорости', mx: 'Отбор ускоряет' },
  dash: { rate: n => 1 + .2 * n, len: n => 1 + .06 * n, text: n => `Заряд +${20 * n}%, длина +${6 * n}%`, max: 'Третий заряд', mx: 'Третий заряд' },
  flow: { pc: n => 30 + 6 * n, win: n => 1.3 + .06 * n, v: n => 1.08 + .01 * n, text: n => `Окно +${30 + 6 * n}%, скорость +${8 + n}%`, max: 'Одно падение не собьёт поток', mx: 'Терпит падение' },
};
export const NONE = { shot: 0, dunk: 0, spd: 0, def: 0, dash: 0, flow: 0 };
