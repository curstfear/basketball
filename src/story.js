// The campaign: six chapters, a short script, special rules of every match. Rules and saves only, no DOM
import { prog, GOALS } from './prog.js';
import { byId } from './roster.js';

// who: n = the narrator, h = the player's own fighter, or an id. The third value is a pose from poses.js
// The player may be anybody, so nothing said to or by the player shows a gender
const R = { // special rules: what the page says and what the match gets
  behind: n => ({ text: `Начинаешь со счёта 0:${n}`, foe: { lead: n } }), rounds: { text: 'Три раунда по 2 минуты', mode: 'time' }, gold: { text: 'Короткий бой: до трёх очков', target: 3 },
  hot: { text: 'Горячая точка горит весь матч', hot: true }, flow: { text: 'Соперник сразу в потоке', foe: { flow: true } }, zone: { text: 'У соперника готова ульта', foe: { zone: 1 } }, rage: { text: 'Босс: к середине матча у него второе дыхание', foe: { rage: true } },
  both: { text: 'Босс: сразу в потоке, потом второе дыхание', foe: { flow: true, rage: true } }, wild: { text: 'Босс: готова ульта, потом второе дыхание', foe: { rage: true, zone: 1 } }, last: { text: 'Последний бой: 0:3, поток и готовая ульта', foe: { lead: 3, flow: true, rage: true, zone: 1 } }, end: { text: 'Финал: до 21, поток, второе дыхание и готовая ульта', foe: { flow: true, rage: true, zone: 1 } },
};
const G = GOALS;
export const GATE = 14; // stars of a chapter that open the next one
export const CHAPTERS = [
  { name: 'Парк', title: 'Свой двор', court: 'kai', boss: 'bruno', gift: { coins: 150 }, st: [
    { name: 'Чужие во дворе', opp: ['taro'], to: 7, diff: .5, goal: G.dunk(1), pre: [['n', 'В этом городе один закон: кто выиграл, того и площадка.'], ['n', 'Ночью люди Зеро забрали Парк. Последний двор, где играли все.'], ['taro', 'Эй! Парк теперь наш. Нужен мяч? Попробуй забери.', 'point'], ['h', 'Уже иду.', 'point']], post: [['taro', 'Ладно, ладно! Но дальше у нас ребята злее.', 'flexUp']] },
    { name: 'Скорость', opp: ['kai'], to: 9, diff: .58, goal: G.ankle(1), pre: [['kai', 'Таро просто не выспался. А за мной успеешь?', 'point']] },
    { name: 'Свои', me: ['mika'], opp: ['taro', 'hiro'], to: 9, diff: .62, goal: G.pass(2), pre: [['mika', 'Я Мика. Этот двор и мой тоже. Вдвоём мы их разберём.', 'point'], ['h', 'Тогда с тебя пас.']] },
    { name: 'Отскок', opp: ['jay'], to: 9, rule: R.behind(3), diff: .66, goal: G.steal(1), pre: [['jay', 'Мой мяч всегда вернётся ко мне. Три очка форы, и ты это увидишь.', 'point']] },
    { name: 'Фокус', opp: ['hiro'], rule: R.rounds, diff: .7, goal: G.three(2), pre: [['hiro', 'Три раунда по две минуты. Моргнёшь, и всё пропало.', 'skyHold']] },
    { name: 'Горячий асфальт', me: ['mika'], opp: ['jay', 'kai'], to: 11, rule: R.hot, diff: .74, goal: G.dunk(2), pre: [['jay', 'Видишь круг на асфальте? Кто забьёт из него, тому и слава.', 'palmFwd'], ['mika', 'И лишние очки! Не отдавай им круг.', 'point']] },
    { name: 'Реванш', opp: ['kai'], to: 11, rule: R.zone, diff: .8, goal: G.block(1), pre: [['kai', 'В тот раз я разминался. Теперь по-настоящему.', 'cross']] },
    { name: 'Сторож Парка', boss: true, opp: ['bruno'], to: 13, rule: R.rage, diff: .88, goal: G.dunk(3), pre: [['bruno', 'Я сторожу Парк для Зеро. Мимо меня никто не проходит.', 'cross'], ['h', 'Пора это исправить.', 'point']], post: [['bruno', 'Вот это сила. Зеро обещал беречь дворы, а сам их закрывает.', 'cross'], ['bruno', 'Хватит. Дальше я с вами.', 'flexUp'], ['mika', 'Парк снова наш! Следующие Крыши.', 'point'], ['n', 'Конец первой главы']] },
  ] },
  { name: 'Крыши', title: 'Выше всех', court: 'ren', boss: 'ren', gift: { id: 'bit', coins: 300 }, st: [
    { name: 'Вечеринка', me: ['mika'], opp: ['bit', 'yuki'], to: 11, diff: .88, goal: G.steal(2), pre: [['bit', 'Добро пожаловать на мою вечеринку! Вход по очкам.', 'flexUp'], ['mika', 'Ого. А музыка у них хорошая.']] },
    { name: 'Гость с минуса', opp: ['yuki'], to: 11, rule: R.behind(4), diff: .9, goal: G.three(2), pre: [['yuki', 'На крышах гость начинает с минуса. Ноль четыре. Удачи.', 'cross']] },
    { name: 'Трое', me: ['mika', 'bruno'], opp: ['yuki', 'bit', 'aiko'], to: 11, diff: .94, goal: G.pass(2), pre: [['bruno', 'Теперь нас трое. Щит беру на себя.', 'flexUp']] },
    { name: 'Нитки', opp: ['aiko'], to: 11, rule: R.hot, diff: .97, goal: G.dunk(3), pre: [['aiko', 'Горячий круг у меня на ниточке. Проверим, кто потянет сильнее.', 'palmFwd']] },
    { name: 'Выше блока', opp: ['lola'], to: 11, rule: R.flow, diff: 1, goal: G.block(1), pre: [['lola', 'Прыг! Я уже в потоке. Попробуй дотянуться!', 'skyHold']] },
    { name: 'Громче', opp: ['bit'], rule: R.rounds, diff: 1.03, goal: G.perfect(2), pre: [['bit', 'Три трека по две минуты. Не попадёшь в ритм, вылетишь.', 'point']] },
    { name: 'Вся крыша', me: ['mika', 'bruno'], opp: ['lola', 'yuki', 'aiko'], to: 13, rule: R.hot, diff: 1.05, goal: G.pass(3), pre: [['lola', 'Нас трое, и круг горит. Кто первый до него допрыгнет?', 'flexUp'], ['bruno', 'Я не прыгаю. Я прихожу.', 'cross']] },
    { name: 'Огонь на крыше', boss: true, opp: ['ren'], to: 13, rule: R.both, diff: 1.12, goal: G.block(2), pre: [['ren', 'Крыша горит, а я тут главный. Выше меня только небо.', 'flexUp'], ['h', 'Значит, прыгать придётся выше.', 'skyHold']], post: [['ren', 'Красиво! Зеро сидит в Храме. Но путь туда через Север.', 'point'], ['bit', 'Я с вами. Без музыки такие дела не делают.', 'flexUp'], ['n', 'Конец второй главы']] },
  ] },
  { name: 'Север', title: 'Холодный приём', court: 'yuki', boss: 'gin', gift: { coins: 500 }, st: [
    { name: 'Лёд и поток', opp: ['amara'], to: 11, rule: R.flow, diff: 1.1, goal: G.steal(2), pre: [['amara', 'Здесь холодно. Но я уже в потоке. А ты?', 'palmFwd']] },
    { name: 'Один разрез', me: ['bit'], opp: ['jin', 'gin'], to: 13, diff: 1.12, goal: G.pass(3), pre: [['jin', 'Один бросок, один разрез. Больше мне не нужно.', 'cross'], ['bit', 'Какой серьёзный. Сделаем ему погромче!']] },
    { name: 'Первая ошибка', opp: ['jin'], rule: R.gold, diff: 1.16, goal: G.perfect(1), pre: [['jin', 'Играем до трёх. Проиграет тот, кто первым ошибётся.', 'palmFwd']] },
    { name: 'Большая вода', opp: ['nami'], to: 13, rule: R.behind(4), diff: 1.17, goal: G.three(2), pre: [['nami', 'Лёд сошёл, и пришла вода. Четыре очка она уже унесла.', 'palmFwd']] },
    { name: 'Сто ударов', opp: ['lei'], to: 13, rule: R.zone, diff: 1.2, goal: G.ankle(2), pre: [['lei', 'Я ударил по этому мячу сто тысяч раз. А ты?', 'palmFwd'], ['h', 'Мне хватит одного.', 'point']] },
    { name: 'Метель', me: ['mika', 'bruno'], opp: ['amara', 'jin', 'gin'], to: 13, diff: 1.18, goal: G.three(2), pre: [['bruno', 'Замёрз? Сейчас согреемся.', 'flexUp']] },
    { name: 'Лёд тронулся', me: ['bit', 'bruno'], opp: ['nami', 'lei', 'jin'], to: 13, rule: R.hot, diff: 1.22, goal: G.dunk(3), pre: [['nami', 'Один тёплый круг на весь Север. Угадай, чей.', 'cross']] },
    { name: 'Магнит', boss: true, opp: ['gin'], to: 15, rule: R.both, diff: 1.28, goal: G.perfect(3), pre: [['gin', 'Мяч всегда летит ко мне. Такая у него судьба.', 'palmFwd'], ['h', 'Судьбу мы сегодня поменяем.', 'point']], post: [['gin', 'Мяч выбрал тебя. Странно... и честно.', 'cross'], ['amara', 'Он держал нас тут силой. Теперь я иду с вами.', 'point'], ['gin', 'Дальше Неон. Там играют только ночью.'], ['n', 'Конец третьей главы']] },
  ] },
  { name: 'Неон', title: 'Ночная смена', court: 'kage', boss: 'vlad', gift: { id: 'tetsu', coins: 700 }, st: [
    { name: 'Тени', me: ['amara'], opp: ['kage', 'hiro'], to: 13, diff: 1.26, goal: G.steal(2), pre: [['kage', 'Ты меня видишь? Уже нет.', 'cross'], ['amara', 'Держись ближе. Тени боятся тех, кто не отстаёт.']] },
    { name: 'Долг', opp: ['tetsu'], to: 13, rule: R.behind(5), diff: 1.28, goal: G.block(2), pre: [['tetsu', 'В этом квартале все кому-то должны. С тебя пять очков.', 'cross']] },
    { name: 'Семь дверей', opp: ['sena'], rule: R.rounds, diff: 1.3, goal: G.dunk(3), pre: [['sena', 'Семь дверей, три раунда. За какой из них кольцо?', 'skyHold']] },
    { name: 'Протокол', opp: ['rex'], to: 13, rule: R.zone, diff: 1.34, goal: G.ankle(2), pre: [['rex', 'Цель найдена. Шанс на победу у цели: один процент.', 'cross'], ['h', 'Мне хватит.', 'point']] },
    { name: 'Горячий неон', me: ['amara'], opp: ['sena', 'kage'], to: 15, rule: R.hot, diff: 1.33, goal: G.pass(3), pre: [['sena', 'Круг горит, а дверь к нему одна. И она у меня.', 'palmFwd']] },
    { name: 'Весь квартал', me: ['mika', 'bruno', 'bit', 'amara'], opp: ['kage', 'hiro', 'sena', 'rex', 'vlad'], to: 15, diff: 1.32, goal: G.pass(4), pre: [['mika', 'Смотри, вышел весь квартал. Пятеро на пятеро!', 'point'], ['bruno', 'Наконец-то настоящая игра.', 'flexUp']] },
    { name: 'Одна тень', opp: ['kage'], rule: R.gold, diff: 1.4, goal: G.perfect(1), pre: [['kage', 'До трёх. Второй попытки в темноте не бывает.', 'cross']] },
    { name: 'Хозяин ночи', boss: true, opp: ['vlad'], to: 15, rule: R.both, diff: 1.44, goal: G.ult(2), pre: [['vlad', 'Ночь длинная, а сил у тебя мало. Отдай их мне.', 'roar'], ['h', 'Доживём до утра и посчитаемся.', 'point']], post: [['vlad', 'Солнце встаёт. Идите. Зеро ждёт дольше, чем вы думаете.', 'cross'], ['tetsu', 'Ты со всеми расплатился. Теперь мой долг перед тобой. Беру мяч.', 'flexUp'], ['n', 'Конец четвёртой главы']] },
  ] },
  { name: 'Храм', title: 'Последняя площадка', court: 'ryuga', boss: 'zero', gift: { coins: 2000 }, st: [
    { name: 'Ворота', me: ['amara', 'tetsu'], opp: ['goro', 'noa', 'rei'], to: 13, diff: 1.4, goal: G.block(2), pre: [['goro', 'Храм открыт только для сильных. Докажите.', 'cross']] },
    { name: 'Без слов', opp: ['riko'], to: 13, rule: R.hot, diff: 1.42, goal: G.dunk(4), pre: [['riko', 'Р-р-р! Круг мой! Никаких слов. Только данк!', 'roar']] },
    { name: 'Время вышло', opp: ['rei'], rule: R.rounds, diff: 1.45, goal: G.perfect(3), pre: [['rei', 'Время играет за меня. Две минуты, три раза.', 'palmFwd']] },
    { name: 'Седьмое небо', opp: ['anj'], to: 13, rule: R.behind(5), diff: 1.46, goal: G.three(3), pre: [['anj', 'Дальше только небо. Обычно туда не пускают. И фора у меня.', 'skyHold']] },
    { name: 'Король двора', boss: true, opp: ['ryuga'], to: 15, rule: R.both, diff: 1.5, goal: G.steal(3), pre: [['ryuga', 'Я король этих ступеней. Зеро выйдет, только если упаду я.', 'cross'], ['h', 'Тогда падай.', 'point']], post: [['ryuga', 'Хм. Давно я не смотрел на небо с пола.', 'cross'], ['ryuga', 'Но за мной стоит ад. Буквально.', 'roar']] },
    { name: 'Врата', boss: true, opp: ['akuma'], to: 15, rule: R.wild, diff: 1.5, goal: G.dunk(4), pre: [['akuma', 'Ставка простая. Мне нужна только твоя душа.', 'cross'], ['h', 'А мне твоё кольцо.', 'point']], post: [['akuma', 'Впервые за триста лет ушёл с пустыми руками.', 'cross']] },
    { name: 'Все на всех', me: ['mika', 'bruno', 'amara', 'tetsu'], opp: ['ryuga', 'riko', 'noa', 'astra', 'akuma'], to: 15, diff: 1.5, goal: G.pass(4), pre: [['astra', 'Ты тоже чувствуешь? Земля отпускает.', 'skyHold'], ['mika', 'А мы держимся! Команда, вперёд!', 'point']] },
    { name: 'Зеро', boss: true, opp: ['zero'], to: 21, rule: R.last, diff: 1.5, goal: G.ult(2), pre: [['zero', 'Помнишь старый мяч из Парка, с нулём на боку? Это мой.', 'skyHold'], ['h', 'Ты тоже из нашего двора?'], ['zero', 'Оттуда. Я забирал площадки одну за другой и ждал, кто за ними придёт.', 'cross'], ['zero', 'И вот ты здесь. Покажи, чего стоит наш двор.', 'point']], post: [['zero', 'Наконец-то. Город снова ваш.', 'cross'], ['n', 'В ту ночь открылись все площадки. Играли все и до самого утра.'], ['zero', 'Подождите. Вы думаете, я забирал площадки для себя?', 'cross'], ['zero', 'Я прятал их. От него.', 'skyHold'], ['n', 'Над городом погасли звёзды']] },
  ] },
  { name: 'Предел', title: 'По ту сторону неба', court: 'moon', boss: 'absolute', gift: { coins: 15000 }, st: [
    { name: 'Трещина', me: ['zero'], opp: ['astra', 'anj'], to: 15, rule: R.flow, diff: 1.5, goal: G.pass(3), pre: [['zero', 'Небо треснуло. Он близко. Держись рядом со мной.', 'cross'], ['astra', 'Он уже говорит через нас. Прости. Мы не можем остановиться.', 'skyHold']] },
    { name: 'Ни звука', opp: ['zero'], to: 15, rule: R.both, diff: 1.5, goal: G.perfect(3), pre: [['zero', 'Я проиграл ему один раз. Второй раз проигрывать нельзя.', 'cross'], ['zero', 'Обыграй меня в полную силу. Иначе к нему не ходи.', 'point']], post: [['zero', 'Хорошо. Дальше без меня. Удачи.', 'cross']] },
    { name: 'Абсолют', boss: true, opp: ['absolute'], to: 21, rule: R.end, diff: 1.5, goal: G.ult(2), pre: [['absolute', 'Ты играешь в баскетбол. Я играю тобой.', 'absCross'], ['h', 'Проверим.', 'point'], ['absolute', 'Каждый твой бросок уже был. Каждый промах тоже.', 'absCall'], ['absolute', 'Хочешь выиграть? Сделай то, чего ещё не было.', 'absFloat']], post: [['absolute', '…', 'absCross'], ['absolute', 'Этого не было ни разу.', 'absCross'], ['absolute', 'Спасибо. Я уже и забыл, как это бывает.', 'absStand'], ['n', 'Звёзды зажглись снова. Кто-то внизу уже стучал мячом.'], ['mika', 'Ну что, ещё партию?', 'point'], ['n', 'Конец. Спасибо, что играешь']] },
  ] },
];
export const STAGES = CHAPTERS.flatMap((c, i) => c.st.map((s, j) => Object.assign(s, { id: `${i + 1}-${j + 1}`, ch: i, n: j })));
export const stage = id => STAGES.find(s => s.id === id);
// the longer campaign starts from the beginning: an old save steps aside once, `fresh` makes the page say so
const V2 = 2, save = () => { const S = prog._save, o = S.story; if (o && o.v === V2) return o; const had = !!o && Object.keys(o.st || {}).length > 0; if (had) S.story1 = o; return S.story = { v: V2, st: {}, seen: {}, post: null, show: o?.show || null, gift: {}, fresh: had }; }, bits = n => [1, 2, 4].map(b => !!(n & b));
// the player's own fighter cannot stand on both sides: somebody else takes that part. Zero alone may meet his double
export const cast = (id, h = prog.hero) => (id === h && id !== 'zero' && id !== 'absolute' ? (byId(id).fem || ['yuki', 'mika', 'amara'].includes(id) ? 'nana' : 'dan') : id);
export const story = {
  get total() { return STAGES.length * 3; }, stars: () => STAGES.reduce((q, s) => q + story.count(s.id), 0), bits: id => bits(save().st[id] || 0), count: id => bits(save().st[id] || 0).filter(Boolean).length,
  won: id => !!save().st[id], open(id) { const i = STAGES.findIndex(s => s.id === id); return i <= 0 || this.won(STAGES[i - 1].id) && !(STAGES[i].n === 0 && this.need(STAGES[i].ch)); }, next() { return STAGES.find(s => !this.won(s.id)) || null; },
  in: ch => CHAPTERS[ch].st.reduce((q, s) => q + story.count(s.id), 0), need(ch) { return ch ? Math.max(0, GATE - this.in(ch - 1)) : 0; }, // stars still missing before chapter `ch`
  get fresh() { const f = save().fresh; if (f) { save().fresh = false; prog.commit(); } return f; },
  get done() { return !this.next(); },
  goals: s => ['Победа', 'Отрыв 3 очка и больше', s.goal.text].map((t, i) => (i === 1 && s.rule?.mode ? 'Все раунды твои, 2:0' : t)),
  rule: s => s.rule?.text || `Матч до ${s.to}`, size: s => (s.me?.length || 0) + 1,
  seen(id) { return !!save().seen[id]; }, see(id) { save().seen[id] = 1; prog.commit(); }, get post() { return save().post; }, posted() { save().post = null; prog.commit(); }, shown() { const id = save().show; if (id) { save().show = null; prog.commit(); } return id; }, // a fighter who has just joined
  cfg(s) { const r = s.rule || {}; return { size: this.size(s), me: [prog.hero, ...(s.me || []).map(i => cast(i))], opp: s.opp.map(i => cast(i)), court: CHAPTERS[s.ch].court, diff: s.diff, target: r.target || s.to || 11, mode: r.mode || 'points', ctx: 'story', stage: s.id, boss: !!s.boss, hot: !!r.hot, foe: { ...r.foe, pow: [0, .15, .4, .7, 1, 1.25][s.ch] }, kits: null }; },
  after(win, score, st, cfg) {
    const s = stage(cfg.stage), had = save().st[s.id] || 0, c = CHAPTERS[s.ch], out = { lines: [`Глава ${s.ch + 1}, матч ${s.n + 1}`], text: '', coins: 0, retry: !win }; // rounds are scored by rounds won
    const got = win ? 1 | (score[0] - score[1] >= (s.rule?.mode ? 2 : 3) ? 2 : 0) | ((st[s.goal.st] || 0) >= s.goal.n ? 4 : 0) : 0, now = had | got; out.goals = this.goals(s).map((t, i) => [t, bits(now)[i], bits(got)[i]]);
    if (!win) { out.text = 'Соперник устоял. Попробуй ещё раз или прокачай бойца.'; return out; }
    save().st[s.id] = now; const fresh = bits(now & ~had).filter(Boolean).length, pay = fresh * (s.boss ? 25 : 12); if (pay) { prog.earn(pay); out.lines.push(`Звёзды +${pay} монет`); }
    if (!had) { if (s.post) save().post = s.id; if (s.n === c.st.length - 1 && !save().gift[s.ch]) { save().gift[s.ch] = 1; const g = c.gift, f = g.id && !prog.owned(g.id); if (f) { prog.give(g.id); save().show = g.id; } else { prog.earn(g.coins); out.lines.push(`Приз +${g.coins} монет`); } const m = s.ch < CHAPTERS.length - 1 ? this.need(s.ch + 1) : 0; out.text = f ? `Глава пройдена. ${byId(g.id).name} теперь твой боец!` : s.ch < CHAPTERS.length - 1 ? `Глава пройдена. ${m ? `Звёзд до следующей: ${m}.` : `Дальше «${CHAPTERS[s.ch + 1].name}».`}` : 'Кампания пройдена!'; } else { const n = this.next(); out.text = n ? `Дальше: «${n.name}»` : ''; } }
    prog.commit(); return out;
  },
};
