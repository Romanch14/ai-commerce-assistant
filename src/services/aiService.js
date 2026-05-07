const { detectProductType } = require('../utils/queryUtils');

function generateResponse(query, products) {

  if (!products || products.length === 0) {
    return "I couldn't find exact matches, but here are some options you might like 👇";
  }

  const productType = detectProductType(query);

  if (productType === "mug") {
    return "Here are some cozy mug picks ☕👇";
  }

  if (productType === "decor") {
    return "These decor picks would look beautiful ✨👇";
  }

  if (query.includes("gift")) {
    return "These make great gift options 🎁👇";
  }

  if (query.includes("under")) {
    return "Here are some budget-friendly picks 💸👇";
  }

  return "Here are some great picks 👇";
}

module.exports = {
  generateResponse
};