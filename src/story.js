// The campaign: five chapters, a short script, special rules of every match. Rules and saves only, no DOM
import { prog, GOALS } from './prog.js';
import { byId } from './roster.js';

// who: n = the narrator, h = the player's own fighter, or an id. The third value is a pose from poses.js
// The player may be anybody, so nothing said to or by the player shows a gender
const R = { // special rules: what the page says and what the match gets
  behind: n => ({ text: `Начинаешь со счёта 0:${n}`, foe: { lead: n } }), rounds: { text: 'Три раунда по полминуты', mode: 'time', len: 30 }, gold: { text: 'Короткий бой: до трёх очков', target: 3 },
  duels: { text: 'Почти каждый данк решает дуэль', duels: true }, flow: { text: 'Соперник сразу в потоке', foe: { flow: true } }, rage: { text: 'Босс: к середине матча у него второе дыхание', foe: { rage: true } },
  both: { text: 'Босс: сразу в потоке, потом второе дыхание', foe: { flow: true, rage: true } }, last: { text: 'Последний бой: начинает с готовой ультой', foe: { rage: true, zone: 1 } },
};
const G = GOALS;
export const CHAPTERS = [
  { name: 'Парк', title: 'Свой двор', court: 'kai', boss: 'bruno', gift: { coins: 150 }, st: [
    { name: 'Чужие во дворе', opp: ['taro'], to: 5, diff: .2, goal: G.dunk(1), pre: [['n', 'В этом городе один закон: кто выиграл, того и площадка.'], ['n', 'Ночью люди Зеро забрали Парк. Последний двор, где играли все.'], ['taro', 'Эй! Парк теперь наш. Нужен мяч? Попробуй забери.', 'point'], ['h', 'Уже иду.', 'point']], post: [['taro', 'Ладно, ладно! Но дальше у нас ребята злее.', 'flexUp']] },
    { name: 'Скорость', opp: ['kai'], to: 7, diff: .32, goal: G.ankle(1), pre: [['kai', 'Таро просто не выспался. А за мной успеешь?', 'point']] },
    { name: 'Свои', me: ['mika'], opp: ['taro', 'hiro'], to: 7, diff: .4, goal: G.pass(1), pre: [['mika', 'Я Мика. Этот двор и мой тоже. Вдвоём мы их разберём.', 'point'], ['h', 'Тогда с тебя пас.']] },
    { name: 'Фокус', opp: ['hiro'], rule: R.rounds, diff: .48, goal: G.three(1), pre: [['hiro', 'Три раунда по полминуты. Моргнёшь, и всё пропало.', 'skyHold']] },
    { name: 'Сторож Парка', boss: true, opp: ['bruno'], to: 9, rule: R.rage, diff: .58, goal: G.dunk(2), pre: [['bruno', 'Я сторожу Парк для Зеро. Мимо меня никто не проходит.', 'cross'], ['h', 'Пора это исправить.', 'point']], post: [['bruno', 'Вот это сила. Зеро обещал беречь дворы, а сам их закрывает.', 'cross'], ['bruno', 'Хватит. Дальше я с вами.', 'flexUp'], ['mika', 'Парк снова наш! Следующие Крыши.', 'point'], ['n', 'Конец первой главы']] },
  ] },
  { name: 'Крыши', title: 'Выше всех', court: 'ren', boss: 'ren', gift: { id: 'bit', coins: 300 }, st: [
    { name: 'Вечеринка', me: ['mika'], opp: ['bit', 'yuki'], to: 9, diff: .6, goal: G.steal(1), pre: [['bit', 'Добро пожаловать на мою вечеринку! Вход по очкам.', 'flexUp'], ['mika', 'Ого. А музыка у них хорошая.']] },
    { name: 'Гость с минуса', opp: ['yuki'], to: 9, rule: R.behind(3), diff: .62, goal: G.three(1), pre: [['yuki', 'На крышах гость начинает с минуса. Ноль три. Удачи.', 'cross']] },
    { name: 'Трое', me: ['mika', 'bruno'], opp: ['yuki', 'bit', 'aiko'], to: 9, diff: .68, goal: G.pass(2), pre: [['bruno', 'Теперь нас трое. Щит беру на себя.', 'flexUp']] },
    { name: 'Нитки', opp: ['aiko'], to: 9, rule: R.duels, diff: .72, goal: G.dunk(2), pre: [['aiko', 'Каждый твой прыжок у меня на ниточке. Проверим, кто потянет сильнее.', 'palmFwd']] },
    { name: 'Огонь на крыше', boss: true, opp: ['ren'], to: 11, rule: R.rage, diff: .84, goal: G.block(1), pre: [['ren', 'Крыша горит, а я тут главный. Выше меня только небо.', 'flexUp'], ['h', 'Значит, прыгать придётся выше.', 'skyHold']], post: [['ren', 'Красиво! Зеро сидит в Храме. Но путь туда через Север.', 'point'], ['bit', 'Я с вами. Без музыки такие дела не делают.', 'flexUp'], ['n', 'Конец второй главы']] },
  ] },
  { name: 'Север', title: 'Холодный приём', court: 'yuki', boss: 'gin', gift: { coins: 500 }, st: [
    { name: 'Лёд и поток', opp: ['amara'], to: 9, rule: R.flow, diff: .84, goal: G.steal(1), pre: [['amara', 'Здесь холодно. Но я уже в потоке. А ты?', 'palmFwd']] },
    { name: 'Один разрез', me: ['bit'], opp: ['jin', 'gin'], to: 11, diff: .88, goal: G.pass(2), pre: [['jin', 'Один бросок, один разрез. Больше мне не нужно.', 'cross'], ['bit', 'Какой серьёзный. Сделаем ему погромче!']] },
    { name: 'Первая ошибка', opp: ['jin'], rule: R.gold, diff: .95, goal: G.perfect(1), pre: [['jin', 'Играем до трёх. Проиграет тот, кто первым ошибётся.', 'palmFwd']] },
    { name: 'Метель', me: ['mika', 'bruno'], opp: ['amara', 'jin', 'gin'], to: 11, diff: .95, goal: G.three(1), pre: [['bruno', 'Замёрз? Сейчас согреемся.', 'flexUp']] },
    { name: 'Магнит', boss: true, opp: ['gin'], to: 11, rule: R.rage, diff: 1.05, goal: G.perfect(2), pre: [['gin', 'Мяч всегда летит ко мне. Такая у него судьба.', 'palmFwd'], ['h', 'Судьбу мы сегодня поменяем.', 'point']], post: [['gin', 'Мяч выбрал тебя. Странно... и честно.', 'cross'], ['amara', 'Он держал нас тут силой. Теперь я иду с вами.', 'point'], ['gin', 'Дальше Неон. Там играют только ночью.'], ['n', 'Конец третьей главы']] },
  ] },
  { name: 'Неон', title: 'Ночная смена', court: 'kage', boss: 'vlad', gift: { id: 'tetsu', coins: 700 }, st: [
    { name: 'Тени', me: ['amara'], opp: ['kage', 'hiro'], to: 11, diff: 1, goal: G.steal(2), pre: [['kage', 'Ты меня видишь? Уже нет.', 'cross'], ['amara', 'Держись ближе. Тени боятся тех, кто не отстаёт.']] },
    { name: 'Долг', opp: ['tetsu'], to: 11, rule: R.behind(4), diff: 1.02, goal: G.block(1), pre: [['tetsu', 'В этом квартале все кому-то должны. С тебя четыре очка.', 'cross']] },
    { name: 'Семь дверей', opp: ['sena'], rule: R.rounds, diff: 1.08, goal: G.dunk(2), pre: [['sena', 'Семь дверей, три раунда. За какой из них кольцо?', 'skyHold']] },
    { name: 'Весь квартал', me: ['mika', 'bruno', 'bit', 'amara'], opp: ['kage', 'hiro', 'sena', 'tetsu', 'vlad'], to: 11, diff: 1.05, goal: G.pass(3), pre: [['mika', 'Смотри, вышел весь квартал. Пятеро на пятеро!', 'point'], ['bruno', 'Наконец-то настоящая игра.', 'flexUp']] },
    { name: 'Хозяин ночи', boss: true, opp: ['vlad'], to: 11, rule: R.both, diff: 1.15, goal: G.ult(1), pre: [['vlad', 'Ночь длинная, а сил у тебя мало. Отдай их мне.', 'roar'], ['h', 'Доживём до утра и посчитаемся.', 'point']], post: [['vlad', 'Солнце встаёт. Идите. Зеро ждёт дольше, чем вы думаете.', 'cross'], ['tetsu', 'Ты со всеми расплатился. Теперь мой долг перед тобой. Беру мяч.', 'flexUp'], ['n', 'Конец четвёртой главы']] },
  ] },
  { name: 'Храм', title: 'Последняя площадка', court: 'ryuga', boss: 'zero', gift: { coins: 2000 }, st: [
    { name: 'Ворота', me: ['amara', 'tetsu'], opp: ['goro', 'noa', 'rei'], to: 11, diff: 1.12, goal: G.block(1), pre: [['goro', 'Храм открыт только для сильных. Докажите.', 'cross']] },
    { name: 'Без слов', opp: ['riko'], to: 11, rule: R.duels, diff: 1.16, goal: G.dunk(3), pre: [['riko', 'Р-р-р! Никаких слов. Только данк!', 'roar']] },
    { name: 'Время вышло', opp: ['rei'], rule: R.rounds, diff: 1.2, goal: G.perfect(2), pre: [['rei', 'Время играет за меня. Полминуты, три раза.', 'palmFwd']] },
    { name: 'Король двора', boss: true, opp: ['ryuga'], to: 11, rule: R.both, diff: 1.25, goal: G.steal(2), pre: [['ryuga', 'Я король этих ступеней. Зеро выйдет, только если упаду я.', 'cross'], ['h', 'Тогда падай.', 'point']], post: [['ryuga', 'Хм. Давно я не смотрел на небо с пола.', 'cross'], ['ryuga', 'Но нас ещё пятеро.', 'roar']] },
    { name: 'Все на всех', me: ['mika', 'bruno', 'amara', 'tetsu'], opp: ['ryuga', 'goro', 'riko', 'noa', 'rei'], to: 11, diff: 1.18, goal: G.pass(3), pre: [['noa', 'В зеркале вы уже проиграли.', 'palmFwd'], ['mika', 'Зеркала бьются. Команда, вперёд!', 'point']] },
    { name: 'Зеро', boss: true, opp: ['zero'], to: 15, rule: R.last, diff: 1.3, goal: G.ult(1), pre: [['zero', 'Помнишь старый мяч из Парка, с нулём на боку? Это мой.', 'skyHold'], ['h', 'Ты тоже из нашего двора?'], ['zero', 'Оттуда. Я забирал площадки одну за другой и ждал, кто за ними придёт.', 'cross'], ['zero', 'И вот ты здесь. Покажи, чего стоит наш двор.', 'point']], post: [['zero', 'Наконец-то. Город снова ваш.', 'cross'], ['n', 'В ту ночь открылись все площадки. Играли все и до самого утра.'], ['mika', 'Ну что, ещё партию?', 'point'], ['h', 'До одиннадцати.', 'point'], ['n', 'Конец. Спасибо, что играешь']] },
  ] },
];
export const STAGES = CHAPTERS.flatMap((c, i) => c.st.map((s, j) => Object.assign(s, { id: `${i + 1}-${j + 1}`, ch: i, n: j })));
export const stage = id => STAGES.find(s => s.id === id);
const save = () => (prog._save.story ||= { st: {}, seen: {}, post: null, gift: {} }), bits = n => [1, 2, 4].map(b => !!(n & b));
// the player's own fighter cannot stand on both sides: somebody else takes that part. Zero alone may meet his double
export const cast = (id, h = prog.hero) => (id === h && id !== 'zero' ? (byId(id).fem || ['yuki', 'mika', 'amara'].includes(id) ? 'nana' : 'dan') : id);
export const story = {
  get total() { return STAGES.length * 3; }, stars: () => STAGES.reduce((q, s) => q + story.count(s.id), 0), bits: id => bits(save().st[id] || 0), count: id => bits(save().st[id] || 0).filter(Boolean).length,
  won: id => !!save().st[id], open(id) { const i = STAGES.findIndex(s => s.id === id); return i <= 0 || this.won(STAGES[i - 1].id); }, next() { return STAGES.find(s => !this.won(s.id)) || null; }, get done() { return !this.next(); },
  goals: s => ['Победа', 'Отрыв 3 очка и больше', s.goal.text].map((t, i) => (i === 1 && s.rule?.mode ? 'Все раунды твои, 2:0' : t)),
  rule: s => s.rule?.text || `Матч до ${s.to}`, size: s => (s.me?.length || 0) + 1,
  seen(id) { return !!save().seen[id]; }, see(id) { save().seen[id] = 1; prog.commit(); }, get post() { return save().post; }, posted() { save().post = null; prog.commit(); }, shown() { const id = save().show; if (id) { save().show = null; prog.commit(); } return id; }, // a fighter who has just joined
  cfg(s) { const r = s.rule || {}; return { size: this.size(s), me: [prog.hero, ...(s.me || []).map(i => cast(i))], opp: s.opp.map(i => cast(i)), court: CHAPTERS[s.ch].court, diff: s.diff, target: r.target || s.to || 11, mode: r.mode || 'points', len: r.len, ctx: 'story', stage: s.id, boss: !!s.boss, duels: !!r.duels, foe: r.foe, kits: null }; },
  after(win, score, st, cfg) {
    const s = stage(cfg.stage), had = save().st[s.id] || 0, c = CHAPTERS[s.ch], out = { lines: [`Глава ${s.ch + 1}, матч ${s.n + 1}`], text: '', coins: 0, retry: !win }; // rounds are scored by rounds won
    const got = win ? 1 | (score[0] - score[1] >= (s.rule?.mode ? 2 : 3) ? 2 : 0) | ((st[s.goal.st] || 0) >= s.goal.n ? 4 : 0) : 0, now = had | got; out.goals = this.goals(s).map((t, i) => [t, bits(now)[i], bits(got)[i]]);
    if (!win) { out.text = 'Соперник устоял. Попробуй ещё раз или прокачай бойца.'; return out; }
    save().st[s.id] = now; const fresh = bits(now & ~had).filter(Boolean).length, pay = fresh * (s.boss ? 25 : 12); if (pay) { prog.earn(pay); out.lines.push(`Звёзды +${pay} монет`); }
    if (!had) { if (s.post) save().post = s.id; if (s.n === c.st.length - 1 && !save().gift[s.ch]) { save().gift[s.ch] = 1; const g = c.gift, f = g.id && !prog.owned(g.id); if (f) { prog.give(g.id); save().show = g.id; } else { prog.earn(g.coins); out.lines.push(`Приз +${g.coins} монет`); } out.text = f ? `Глава пройдена. ${byId(g.id).name} теперь твой боец!` : s.ch < CHAPTERS.length - 1 ? `Глава пройдена. Дальше «${CHAPTERS[s.ch + 1].name}».` : 'Кампания пройдена!'; } else { const n = this.next(); out.text = n ? `Дальше: «${n.name}»` : ''; } }
    prog.commit(); return out;
  },
};
