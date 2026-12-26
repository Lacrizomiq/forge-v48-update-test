export function add(items, item) {
  items.push(item);
  return items;
}

export function remove(items, item) {
  const index = items.indexOf(item);
  if (index !== -1) {
    items.splice(index, 1);
  }
  return items;
}
