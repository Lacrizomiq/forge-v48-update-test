function count(items) {
  return items.length;
}

function unique(items) {
  return [...new Set(items)];
}

module.exports = { count, unique };
