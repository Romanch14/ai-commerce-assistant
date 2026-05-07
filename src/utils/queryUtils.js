function expandQuery(words) {
  const synonyms = {
    mug: ["cup", "coffee", "tea"],
    cups: ["mug", "coffee"],
    gift: ["present"],
    decor: ["decoration", "home"],
  };

  let expanded = [...words];

  words.forEach(word => {
    if (synonyms[word]) {
      expanded.push(...synonyms[word]);
    }
  });

  return [...new Set(expanded)];
}

function detectProductType(query) {
  query = query.toLowerCase();

  const types = {
    mug: ["mug", "mugs", "cup", "cups", "coffee"],
    decor: ["decor", "decoration", "room", "aesthetic"],
    plate: ["plate", "plates", "dish"],
    vase: ["vase", "flower"],
    bowl: ["bowl", "bowls"]
  };

  for (const type in types) {
    if (types[type].some(word => query.includes(word))) {
      return type;
    }
  }

  return null;
}

function extractFilters(query) {
  query = query.toLowerCase();

  let filters = {
    maxPrice: null,
    category: null,
    intent: null,
    tags: []
  };

  const priceMatch = query.match(/under\s*(\d+)/);

  if (priceMatch) {
    filters.maxPrice = parseInt(priceMatch[1]);
  }

  if (query.includes("room")) {
    filters.category = "decor";
  }

  if (query.includes("gift")) {
    filters.intent = "gift";
  }

  if (query.includes("aesthetic")) {
    filters.tags.push("aesthetic");
  }

  if (query.includes("minimal")) {
    filters.tags.push("minimal");
  }

  if (query.includes("cute")) {
    filters.tags.push("cute");
  }

  return filters;
}

module.exports = {
  expandQuery,
  detectProductType,
  extractFilters
};