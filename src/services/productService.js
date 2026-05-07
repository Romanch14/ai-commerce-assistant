const axios = require('axios');

const BASE_URL = process.env.WC_API_URL;
const CK = process.env.WC_CONSUMER_KEY;
const CS = process.env.WC_CONSUMER_SECRET;

let cachedProducts = [];
let lastFetchTime = 0;

async function loadProducts() {

  const now = Date.now();

  // cache for 5 min
  if (
    now - lastFetchTime < 5 * 60 * 1000 &&
    cachedProducts.length > 0
  ) {
    return cachedProducts;
  }

  console.log("Fetching products...");

  const response = await axios.get(
    `${BASE_URL}/wp-json/wc/v3/products`,
    {
      auth: {
        username: CK,
        password: CS
      },
      params: {
        per_page: 50
      }
    }
  );

  cachedProducts = response.data;
  lastFetchTime = now;

  return cachedProducts;
}

module.exports = {
  loadProducts
};