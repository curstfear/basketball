// Things bought for coins: what the fighter wears, what happens after a score, and perks for the whole team. Pure data
const K = (id, name, price, c1, c2, shorts = c1) => ({ id: 'k_' + id, name, price, c1, c2, shorts });
export const KITS = [{ id: 'k_own', name: 'Своя', price: 0 }, K('night', 'Ночь', 200, '#15151c', '#ffffff'), K('mint', 'Мята', 250, '#19c2a0', '#ffffff', '#0d2b3a'), K('peach', 'Закат', 300, '#ff7a3c', '#fff0c0', '#6a1f6e'), K('sakura', 'Сакура', 400, '#ff8fc0', '#ffffff', '#ffffff'), K('acid', 'Кислота', 500, '#c6ff1a', '#15151c', '#15151c'), K('royal', 'Королевская', 750, '#4a1fb8', '#ffd23a'), K('gold', 'Золотая', 1500, '#f2b71c', '#3a1c00', '#1a1208')];
const F = (id, name, price, shoe, shoeB) => ({ id: 's_' + id, name, price, shoe, shoeB });
export const SHOES = [{ id: 's_own', name: 'Свои', price: 0 }, F('white', 'Белые', 120, '#ffffff', '#c9ccd6'), F('bred', 'Красно-чёрные', 220, '#d81e2a', '#101014'), F('sky', 'Небо', 260, '#54b8ff', '#ffffff'), F('lime', 'Лайм', 320, '#b6ff2a', '#14331a'), F('pink', 'Розовые', 380, '#ff5aa8', '#ffffff'), F('void', 'Фиолет', 520, '#7a3fe0', '#0e0a1c'), F('gold', 'Золотые', 1100, '#ffc62a', '#ffffff')];
const W = (id, name, price, o) => ({ id: 'g_' + id, name, price, ...o });
export const GEAR = [{ id: 'g_own', name: 'Своя', price: 0 }, W('none', 'Ничего', 60, { sleeve: null, leg: null }), W('black', 'Чёрный рукав', 180, { sleeve: '#15151c', leg: null }), W('white', 'Белый рукав', 180, { sleeve: '#f4f6ff', leg: null }), W('legs', 'Чёрный леггинс', 260, { sleeve: null, leg: '#15151c' }), W('red', 'Красный набор', 420, { sleeve: '#d81e2a', leg: '#d81e2a', band: '#d81e2a' }), W('ice', 'Ледяной набор', 480, { sleeve: '#54c8ff', leg: '#e8fbff', band: '#54c8ff' }), W('gold', 'Золотой набор', 1000, { sleeve: '#ffc62a', leg: '#15151c', band: '#ffc62a' })];
const H = (id, name, price, hair, hairB) => ({ id: 'h_' + id, name, price, hair, hairB });
export const HAIR = [{ id: 'h_own', name: 'Свои', price: 0 }, H('black', 'Чёрные', 150, '#1c1a24', '#4a465c'), H('blond', 'Блонд', 220, '#f0cf6a', '#fff2c0'), H('silver', 'Серебро', 300, '#c9d0de', '#ffffff'), H('blue', 'Синие', 340, '#1f5cff', '#7ab8ff'), H('pink', 'Розовые', 400, '#ff6ab0', '#ffc2e0'), H('green', 'Зелёные', 440, '#1fae5a', '#9af0a8'), H('red', 'Алые', 600, '#e01a2c', '#ff8a5a')];
const N = (n, price) => ({ id: 'n_' + n, name: 'Номер ' + n, price, num: n });
export const NUMS = [{ id: 'n_own', name: 'Свой номер', price: 0 }, N(1, 150), N(3, 100), N(8, 150), N(13, 150), N(30, 150), N(77, 200), N(99, 200)];
const X = (id, name, price, jp, parts) => ({ id: 'b_' + id, name, price, jp, parts }); // parts: particle, count, colours
export const BOOMS = [{ id: 'b_own', name: 'Обычный', price: 0 }, X('confetti', 'Конфетти', 300, '祝', [['shard', 22, '#ff3a5e', '#ffd400'], ['shard', 22, '#2ad1ff', '#8aff4a'], ['shard', 16, '#c05cff', '#ffffff']]), X('snow', 'Метель', 350, '雪', [['snow', 46, '#ffffff', '#9adcff'], ['smoke', 8, '#e8f8ff', '#9adcff']]), X('sakura', 'Лепестки', 450, '桜', [['petal', 50, '#ff9ac8', '#ffffff'], ['glint', 8, '#ffffff', '#ffc2e0']]), X('ink', 'Тушь', 550, '墨', [['smoke', 16, '#0b0709', '#3a3440'], ['shard', 18, '#0b0709', '#d81e2a']]), X('storm', 'Гроза', 750, '雷', [['spark', 40, '#ffe935', '#ffffff'], ['bolt', 5, '#ffe935']]), X('inferno', 'Пекло', 900, '炎', [['ember', 50, '#ff5a1a', '#ffd84a'], ['smoke', 10, '#7a1a08', '#ff6a1a'], ['pillar', 1, '#ff5a1a']]), X('money', 'Золотой дождь', 1600, '金', [['shard', 40, '#ffd400', '#fff0a0'], ['glint', 18, '#ffd400', '#ffffff'], ['pillar', 1, '#ffc31f']])];
// perks: two can be on at once, they work for everyone in your team
export const PERKS = [
  { id: 'p_wind', name: 'Второе дыхание', price: 400, text: 'Финты тратят на треть меньше сил' },
  { id: 'p_hands', name: 'Липкие руки', price: 500, text: 'Мяч отбирают почти вдвое реже' },
  { id: 'p_hot', name: 'Горячая рука', price: 600, text: 'Попал? Следующий бросок легче' },
  { id: 'p_spring', name: 'Пружины', price: 700, text: 'Данк начинается на полметра дальше' },
  { id: 'p_wall', name: 'Длинные руки', price: 700, text: 'Блок достаёт на полметра дальше' },
  { id: 'p_cold', name: 'Хладнокровие', price: 900, text: 'Защитник мешает броску вдвое слабее' },
  { id: 'p_gold', name: 'Золотая жила', price: 1000, text: 'На четверть больше монет за матч' },
  { id: 'p_rage', name: 'Ярость', price: 1200, text: 'Ульта копится на треть быстрее' },
];
export const SLOT2 = 800; // the second perk slot
// the fighter with everything that is worn on top
export function dress(spec, l) { const o = { ...spec }; for (const k of spec.id === 'my' ? ['shoe', 'gear'] : ['kit', 'shoe', 'gear', 'hair', 'num']) { const { id, name, price, ...v } = l[k] || {}; Object.assign(o, v); if (k === 'kit' && v.c1) o.dressed = true; } return o; }
