// Tasks: what to do, how to count it and what it pays. Rules only, no DOM.
// A task looks at a finished match `e` = { cfg, size, win, score, n(stat), style, streak, hero, fresh } or listens to an event of the menu (ev)
// how: sum adds up over matches, one takes the best single match, now shows the current value, set counts different things
const cup = (e, m) => e.win && e.score[0] - e.score[1] >= m;
const T = (id, ic, n, text, coins, f, how = 'sum', can) => ({ id, ic, n, text, coins, f, how, can, hard: coins >= 75 });
const s = k => e => e.n(k), beat = id => e => +(e.win && !!e.cfg.opp?.includes(id)), late = p => p.wins > 4;
export const TASKS = [
  // over several matches
  T('dunk6', 'dunk', 6, 'Забей 6 данков', 45, s('dunk')), T('dunk15', 'dunk', 15, 'Забей 15 данков', 80, s('dunk')),
  T('three4', 'three', 4, 'Забей 4 трёхи', 50, s('three')), T('three10', 'three', 10, 'Забей 10 трёх', 90, s('three')),
  T('ankle5', 'ankle', 5, 'Урони соперника финтом 5 раз', 45, s('ankle')), T('ankle14', 'ankle', 14, 'Урони соперника финтом 14 раз', 85, s('ankle')),
  T('block4', 'block', 4, 'Поставь 4 блока', 50, s('block')), T('block10', 'block', 10, 'Поставь 10 блоков', 85, s('block')), T('pblock2', 'block', 2, 'Поставь 2 блока точно в цель', 60, s('pblock')),
  T('steal4', 'steal', 4, 'Отбери мяч 4 раза', 45, s('steal')), T('steal10', 'steal', 10, 'Отбери мяч 10 раз', 80, s('steal')),
  T('pass5', 'pass', 5, 'Отдай 5 голевых пасов', 55, s('assist')), T('pass12', 'pass', 12, 'Отдай 12 голевых пасов', 85, s('assist')), T('alley2', 'alley', 2, 'Заверши 2 аллей-упа', 65, s('alley')),
  T('perf6', 'perfect', 6, 'Попади идеально 6 раз', 50, s('perfect')), T('ult3', 'ult', 3, 'Выпусти 3 ульты', 50, s('ult')), T('ult8', 'ult', 8, 'Выпусти 8 ульт', 85, s('ult')),
  T('skill10', 'skill', 10, 'Примени 10 способностей', 45, s('skill')), T('dash15', 'dash', 15, 'Сделай 15 рывков', 40, s('dash')), T('style', 'style', 3000, 'Набери 3000 очков стиля', 50, e => e.style),
  T('pts30', 'pts', 30, 'Набери 30 очков', 45, s('pts')), T('pts90', 'pts', 90, 'Набери 90 очков', 85, s('pts')),
  T('hot1', 'perfect', 1, 'Забей из горячей точки', 40, s('hot')), T('hot5', 'perfect', 5, 'Забей 5 раз из горячей точки', 80, s('hot')), T('o_hot2', 'perfect', 2, 'Забей из горячей точки дважды за матч', 60, s('hot'), 'one'),
  // inside one match
  T('o_dunk4', 'dunk', 4, '4 данка за один матч', 60, s('dunk'), 'one'), T('o_three3', 'three', 3, '3 трёхи за один матч', 65, s('three'), 'one'), T('o_ankle4', 'ankle', 4, 'Урони соперника 4 раза за матч', 60, s('ankle'), 'one'),
  T('o_block3', 'block', 3, '3 блока за один матч', 65, s('block'), 'one'), T('o_steal3', 'steal', 3, '3 отбора за один матч', 65, s('steal'), 'one'), T('o_ult2', 'ult', 2, '2 ульты за один матч', 60, s('ult'), 'one'),
  T('o_all', 'style', 3, 'Данк, трёха и блок в одном матче', 65, e => +!!e.n('dunk') + +!!e.n('three') + +!!e.n('block'), 'one'), T('o_style', 'style', 1500, '1500 очков стиля за один матч', 60, e => e.style, 'one'),
  // how to win
  T('win2', 'win', 2, 'Выиграй 2 матча', 50, e => +e.win), T('win6', 'win', 6, 'Выиграй 6 матчей', 90, e => +e.win), T('streak3', 'win', 3, 'Выиграй 3 матча подряд', 80, e => e.streak, 'now'),
  T('big', 'win', 1, 'Победи с отрывом от 7 очков', 55, e => +(cup(e, 7) && e.cfg.mode !== 'time')), T('dry', 'block', 1, 'Победи и пропусти до 4 очков', 65, e => +(e.win && e.score[1] <= 4 && e.cfg.mode !== 'time')), T('close', 'win', 1, 'Победи с разницей до 2 очков', 65, e => +(e.win && e.score[0] - e.score[1] < 3 && e.cfg.mode !== 'time')),
  T('nodunk', 'three', 1, 'Победи без единого данка', 70, e => +(e.win && !e.n('dunk'))), T('nothree', 'dunk', 1, 'Победи без единой трёхи', 50, e => +(e.win && !e.n('three'))), T('noult', 'ult', 1, 'Победи без ульты', 55, e => +(e.win && !e.n('ult'))),
  T('hard', 'win', 1, 'Победи на «Жёстко»', 80, e => +(e.win && !e.cfg.ctx && !e.cfg.career && e.cfg.diff >= .85), 'sum', late),
  T('b_ryuga', 'foe', 1, 'Обыграй Рюгу', 75, beat('ryuga'), 'sum', late), T('b_riko', 'foe', 1, 'Обыграй Рико', 60, beat('riko'), 'sum', late), T('b_rei', 'foe', 1, 'Обыграй Рэй', 65, beat('rei'), 'sum', late), T('b_zero', 'foe', 1, 'Обыграй Зеро', 110, beat('zero'), 'sum', late), T('b_abs', 'foe', 1, 'Обыграй Абсолюта', 400, beat('absolute'), 'sum', p => p.met('absolute', true)), T('b_akuma', 'foe', 1, 'Обыграй Акуму', 120, beat('akuma'), 'sum', late), T('b_astra', 'foe', 1, 'Обыграй Астру', 115, beat('astra'), 'sum', late), T('b_lei', 'foe', 1, 'Обыграй Лэя', 65, beat('lei'), 'sum', late), T('b_vlad', 'foe', 1, 'Обыграй Влада', 75, beat('vlad'), 'sum', late), T('b_gin', 'foe', 1, 'Обыграй Гина', 60, beat('gin'), 'sum', late), T('b_hiro', 'foe', 1, 'Обыграй Хиро', 50, beat('hiro')), T('b_tetsu', 'foe', 1, 'Обыграй Тэцу', 50, beat('tetsu')), T('b_goro', 'foe', 1, 'Обыграй Горо', 50, beat('goro')), T('b_jin', 'foe', 1, 'Обыграй Джина', 50, beat('jin')), T('b_kage', 'foe', 1, 'Обыграй Кагэ', 50, beat('kage')),
  // where to play
  T('team', 'team', 2, 'Сыграй 2 командных матча', 45, e => +(e.size > 1)), T('five', 'team', 1, 'Сыграй матч 5х5', 50, e => +(e.size === 5)), T('duo', 'team', 1, 'Победи в матче 2х2', 45, e => +(e.win && e.size === 2)), T('trio', 'team', 2, 'Победи дважды в матчах 3х3', 65, e => +(e.win && e.size === 3)),
  T('rounds', 'mode', 1, 'Выиграй матч по раундам', 50, e => +(e.win && e.cfg.mode === 'time')), T('long', 'mode', 1, 'Выиграй матч до 21 очка', 65, e => +(e.win && e.cfg.target >= 21)),
  T('m_my', 'mode', 2, 'Сыграй 2 матча в «Моей карьере»', 50, e => +(e.cfg.ctx === 'my')), T('m_club', 'mode', 2, 'Сыграй 2 матча за «Мой клуб»', 50, e => +(e.cfg.ctx === 'club')), T('m_tower', 'mode', 2, 'Победи 2 раза в «Башне»', 60, e => +(e.win && e.cfg.ctx === 'tower')),
  T('stars', 'mode', 3, 'Собери 3 звезды на «Улицах»', 65, e => e.fresh, 'sum', p => p.allStars() < 72), T('courts', 'mode', 3, 'Сыграй на 3 площадках', 50, e => e.cfg.court, 'set'), T('heroes', 'foe', 2, 'Победи двумя разными бойцами', 60, e => (e.win ? e.hero : null), 'set', p => p.crew > 1),
  // outside of matches
  T('up1', 'up', 1, 'Прокачай бойца один раз', 45, null, 'up', p => p.plays > 3), T('spend', 'money', 300, 'Потрать 300 монет', 45, null, 'spend', p => p.plays > 3),
];
export const taskById = id => TASKS.find(t => t.id === id);
export const FIRST = ['dunk6', 'win2', 'ankle5', 'team', 'dash15', 'courts'];
export const SLOTS = 6, SWAPS = 3, SWAPMAX = 5, CHEST = 5; // tasks on the board, swaps at the start and at most, claimed tasks per chest
// moves one saved task { id, k, x } forward; true if it changed
export function advance(q, e) {
  const t = taskById(q.id); if (!t || !t.f || q.k >= t.n) return false; const was = q.k, v = t.f(e);
  if (t.how === 'set') { if (v && !(q.x ||= []).includes(v)) q.x.push(v); q.k = q.x?.length || 0; } else if (t.how === 'one') q.k = Math.max(q.k, v); else if (t.how === 'now') q.k = v; else q.k += v;
  q.k = Math.max(0, Math.min(t.n, Math.round(q.k) || 0)); return q.k !== was;
}
