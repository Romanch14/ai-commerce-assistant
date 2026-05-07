function scoreProduct(product, filters, words) {

  let score = 0;

  const name = (product.name || "").toLowerCase();
  const desc = (product.description || "").toLowerCase();

  words.forEach(word => {
    if (name.includes(word)) score += 2;
    if (desc.includes(word)) score += 1;
  });

  if (filters.maxPrice) {
    const price = parseFloat(product.price);

    if (price <= filters.maxPrice) {
      score += 3;
    }
  }

  filters.tags.forEach(tag => {
    if (name.includes(tag) || desc.includes(tag)) {
      score += 4;
    }
  });

  if (filters.intent === "gift") {
    if (name.includes("gift") || desc.includes("gift")) {
      score += 3;
    }
  }

  return score;
}

module.exports = scoreProduct;