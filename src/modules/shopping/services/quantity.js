// How much one press of − or + changes an amount: 50 at a time for weighed or measured amounts (500 g, 750 mL),
// otherwise one.
export function quantityStep(item) {
  return ['g', 'ml'].includes(String(item?.unit || '').toLowerCase()) && item.quantity >= 50 ? 50 : 1;
}

/** Whether pressing − would take the item off the list. */
export const removesItem = item => item.quantity <= quantityStep(item);
