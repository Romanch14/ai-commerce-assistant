const express = require('express');

const router = express.Router();

const supabase = require('../config/supabase');

router.post('/track-click', async (req, res) => {

  try {

    const {
      productName,
      productLink
    } = req.body;

    await supabase.from('click_logs').insert({
      product_name: productName,
      product_link: productLink
    });

    res.json({
      success: true
    });

  } catch (err) {

    console.error("CLICK TRACK ERROR:", err);

    res.status(500).json({
      error: "Tracking failed"
    });
  }
});

module.exports = router;