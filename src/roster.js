// Fighters. Ladder order is the order below, boss last.
export const ROSTER = [
  { id: 'ren', name: 'Рен', jp: 'レン', kanji: '炎', role: 'Данкер', ult: 'Драконий данк', ultJp: '龍炎', line: 'Кольцо согнётся первым.',
    c1: '#e3261b', c2: '#ffc31f', ink: '#2a0a0c', aura: '#ff6a1a', auraB: '#ffd84a', voidA: '#c9140f', voidB: '#ff4a1c', voidC: '#ffc31f',
    skin: '#ffd0a8', hair: '#c81f1c', hairB: '#ff5a34', eye: '#ff8a1a', shorts: '#e3261b', shoe: '#ffffff', shoeB: '#e3261b', band: '#ffffff', num: 10,
    style: 'flame', sleeve: null, scale: 1.02, bulk: 1.06, st: { shot: .55, dunk: 1, spd: .7 } },
  { id: 'yuki', name: 'Юки', jp: 'ユキ', kanji: '氷', role: 'Снайпер', ult: 'Лунный бросок', ultJp: '月氷', line: 'Дуга выше облаков. Промаха нет.',
    c1: '#f4fbff', c2: '#1b8dff', ink: '#0d1f3f', aura: '#54c8ff', auraB: '#e8fbff', voidA: '#0b4fd1', voidB: '#38b6ff', voidC: '#ffffff',
    skin: '#ffe3d0', hair: '#a9dcff', hairB: '#e9f8ff', eye: '#1b8dff', shorts: '#f4fbff', shoe: '#1b8dff', shoeB: '#ffffff', band: null, num: 7,
    style: 'pony', sleeve: '#1b8dff', scale: .955, bulk: .87, st: { shot: 1, dunk: .45, spd: .72 } },
  { id: 'kai', name: 'Кай', jp: 'カイ', kanji: '雷', role: 'Дриблер', ult: 'Громовой рывок', ultJp: '雷閃', line: 'Моргнёшь — и уже два очка.',
    c1: '#1d2440', c2: '#ffe014', ink: '#0b0e1e', aura: '#ffe935', auraB: '#ffffff', voidA: '#ffd500', voidB: '#fff27a', voidC: '#14182c',
    skin: '#eab583', hair: '#f2bd2a', hairB: '#ffe98f', eye: '#ffb400', shorts: '#1d2440', shoe: '#ffe014', shoeB: '#1d2440', band: '#f4f6ff', num: 23,
    style: 'swept', sleeve: null, scale: .985, bulk: .95, st: { shot: .65, dunk: .7, spd: 1 } },
  { id: 'kage', name: 'Кагэ', jp: 'カゲ', kanji: '影', role: 'Призрак', ult: 'Театр теней', ultJp: '幻影', line: 'Ты держал не меня.',
    c1: '#3a2466', c2: '#c05cff', ink: '#120a22', aura: '#9a3dff', auraB: '#f0b8ff', voidA: '#1c0b3d', voidB: '#6a1fd0', voidC: '#d58bff',
    skin: '#f3d9d0', hair: '#2c2145', hairB: '#7a3fe0', eye: '#b04dff', shorts: '#3a2466', shoe: '#17121f', shoeB: '#c05cff', band: null, num: 0,
    style: 'veil', sleeve: '#17121f', scale: .99, bulk: .93, st: { shot: .8, dunk: .75, spd: .88 } },
  { id: 'ryuga', name: 'Рюга', jp: 'リュウガ', kanji: '王', role: 'Король двора', ult: 'Кровавая луна', ultJp: '紅月', line: 'На моём дворе небо падает по команде.',
    c1: '#15101a', c2: '#ff1744', ink: '#0a0508', aura: '#ff1744', auraB: '#ffd0d8', voidA: '#12040a', voidB: '#c2002f', voidC: '#ff3d5f',
    skin: '#b98262', hair: '#f3eef2', hairB: '#ffffff', eye: '#ff1744', shorts: '#15101a', shoe: '#ff1744', shoeB: '#15101a', band: '#ff1744', num: 1,
    style: 'mane', sleeve: '#15101a', scale: 1.09, bulk: 1.14, st: { shot: .9, dunk: 1, spd: .9 } },
];
export const byId = id => ROSTER.find(r => r.id === id);
