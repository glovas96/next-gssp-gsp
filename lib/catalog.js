export const STATIC_ITEMS = [
  { id: 'a', title: 'widget', price: 10 },
  { id: 'b', title: 'gadget', price: 20 },
];

let liveCounter = 0;

export function getLivePrice(itemId) {
  liveCounter += 1;
  const base = itemId === 'x' ? 99 : 49;
  return base + (liveCounter % 5);
}