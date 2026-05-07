const express = require('express');

const router = express.Router();

router.post('/ai-search', async (req, res) => {

  try {

    const {
      expandQuery,
      detectProductType,
      extractFilters
    } = require('../utils/queryUtils');

    const scoreProduct = require('../utils/scoring');

    const { loadProducts } = require('../services/productService');

    const { getEmbedding } = require('../services/embeddingService');

    const { generateResponse } = require('../services/aiService');

    const supabase = require('../config/supabase');

    let query = (req.body.query || "").toLowerCase();

    const filters = extractFilters(query);

    const productType = detectProductType(query);

    const exactSearchMode = !!productType;

    const stopWords = ["for", "under", "the", "a", "an", "cheap"];

    let words = query
      .split(" ")
      .filter(w => !stopWords.includes(w));

    words = expandQuery(words);

    let vectorResults = [];

    if (!exactSearchMode) {

      const embedding = await getEmbedding(query);

      const { data } = await supabase.rpc('match_products', {
        query_embedding: embedding,
        match_count: 10
      });

      vectorResults = data || [];
    }

    let vectorMap = new Map();

    if (vectorResults.length > 0) {

      vectorResults.forEach((v, index) => {
        vectorMap.set(v.id, 20 - index);
      });
    }

    let products = await loadProducts();

    let filtered = [];

    if (words.length > 0) {

      filtered = products.filter(p => {

        const name = (p.name || "").toLowerCase();

        const desc = (p.description || "").toLowerCase();

        return words.some(word =>
          name.includes(word) || desc.includes(word)
        );
      });
    }

    if (filtered.length === 0) {

      if (vectorResults.length > 0) {

        const ids = vectorResults.map(v => v.id);

        filtered = products.filter(p =>
          ids.includes(p.id)
        );

      } else {

        filtered = products;
      }
    }

    products = filtered;



    
// 🎯 strict exact product matching
    if (productType) {

    const relatedTerms = {
        mug: ["mug", "mugs", "cup", "cups", "coffee"],
        decor: ["decor", "decoration", "room"],
        plate: ["plate", "plates", "dish"],
        vase: ["vase", "flower", "vases"],
        bowl: ["bowl", "bowls"]
    };

    const strictMatches = products.filter(p => {

        const text = `
        ${p.name || ""}
        ${p.description || ""}
        ${(p.categories || []).map(c => c.name).join(" ")}
        `.toLowerCase();

        return relatedTerms[productType]?.some(term =>
        text.includes(term)
        );
    });


    // use strict results if enough found
    if (strictMatches.length >= 3) {
        products = strictMatches;
    }
    }



    if (filters.maxPrice) {

      products = products.filter(p =>
        parseFloat(p.price) <= filters.maxPrice
      );
    }

    products = products
      .map(p => {

        let baseScore = scoreProduct(
          p,
          filters,
          words
        );

        const vectorBoost = (
          vectorMap.get(p.id) || 0
        );

        return {
          ...p,
          score: baseScore + vectorBoost
        };

      })
      .sort((a, b) => b.score - a.score);

    const topProducts = products.slice(0, 15);

    const shuffled = topProducts.sort(() => 0.5 - Math.random());



    const result = shuffled.slice(0, 5).map(p => ({
      name: p.name,
      price: p.price,
      image: p.images?.[0]?.src || "",
      link: p.permalink
    }));

    const message = generateResponse(query, result);

    await supabase.from('search_logs').insert({
      query,
      result_count: result.length
    });

    res.json({
      message,
      data: result
    });

  } catch (err) {

    console.error("AI ERROR:", err);

    res.status(500).json({
      error: "AI error"
    });
  }
});

module.exports = router;