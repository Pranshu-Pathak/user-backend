const express = require("express");
const { nanoid } = require("nanoid");
const router = express.Router();

let urls = {}; 


router.post("/", (req, res) => {
  const { url, validity = 30, shortcode } = req.body;

  if (!url) return res.status(400).json({ error: "URL is required" });

  const code = shortcode || nanoid(6);
  const expiry = new Date(Date.now() + validity * 60000); 

  urls[code] = {
    originalUrl: url,
    createdAt: new Date(),
    expiry,
    clicks: []
  };

  return res.status(201).json({
    shortLink: `http://localhost:3000/shorturls/${code}`,
    expiry: expiry.toISOString()
  });
});


router.get("/:code", (req, res) => {
  const { code } = req.params;
  const entry = urls[code];

  if (!entry) return res.status(404).json({ error: "Shortcode not found" });
  if (new Date() > entry.expiry) return res.status(410).json({ error: "Link expired" });


  entry.clicks.push({
    timestamp: new Date(),
    referrer: req.get("referer") || null,
    ip: req.ip
  });

  return res.redirect(entry.originalUrl);
});

router.get("/:code/stats", (req, res) => {
  const { code } = req.params;
  const entry = urls[code];

  if (!entry) return res.status(404).json({ error: "Shortcode not found" });

  res.json({
    originalUrl: entry.originalUrl,
    createdAt: entry.createdAt,
    expiry: entry.expiry,
    totalClicks: entry.clicks.length,
    clicks: entry.clicks
  });
});

module.exports = router;
