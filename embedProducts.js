
require('dotenv').config();
const axios = require('axios');
const { createClient } = require('@supabase/supabase-js');
const { getEmbedding } = require('./src/services/embeddingService');
const ws = require('ws');




const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY,
  {
    realtime: {
       transport: ws
      }
  }
);

const BASE_URL = process.env.WC_API_URL;
const CK = process.env.WC_CONSUMER_KEY;
const CS = process.env.WC_CONSUMER_SECRET;


async function run() {
  const res = await axios.get(`${BASE_URL}/wp-json/wc/v3/products`, {
  auth: { username: CK, password: CS },
  params: {
    per_page: 100
  }
});

  for (let p of res.data) {
    const cleanDesc = (p.description || "").replace(/<[^>]*>/g, "");
    const text = `${p.name} ${cleanDesc}`;
    const embedding = await getEmbedding(text);

    await supabase.from('products').upsert({
      id: p.id,
      name: p.name,
      description: p.description,
      price: p.price,
      image: p.images?.[0]?.src || "",
      link: p.permalink,
      embedding
    });
  }
}

run();