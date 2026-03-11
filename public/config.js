// ============================================================
// MOON CUTS — CONFIG
// Fill in your keys here after following the setup guide
// ============================================================

const MOON_CONFIG = {

  // ── JSONBin ──────────────────────────────────────────────
  // Get these from jsonbin.io → API Keys + your Bin ID
  JSONBIN_BIN_ID:  '69b19eb3aa77b81da9d7b245',
  JSONBIN_API_KEY: '$2a$10$RjEN7.HUwh2vOW75dua3deRQRq7nFfTmJ6SW4ZUvzp125NjgPrdlu',

  // ── SMS (Cloudflare Worker URL) ──────────────────────────
  // After deploying sms-worker.js to Cloudflare Workers,
  // paste the worker URL here (e.g. https://moon-sms.yourname.workers.dev)
  SMS_ENDPOINT: 'https://smsworker.kryptoaedan.workers.dev',

  // ── Shop Info ────────────────────────────────────────────
  SHOP_NAME: 'MOON',
  SHOP_PHONE: '+1 (555) 000-0000',   // Moon's real number (for footer)
  SHOP_INSTAGRAM: '@moon.cuts',       // optional

  // ── Hours ────────────────────────────────────────────────
  // 0 = Sunday, 1 = Monday ... 6 = Saturday
  // Days Moon works:
  WORK_DAYS: [1, 2, 3, 4, 5, 6],     // Mon–Sat (Sunday always closed)

  // First and last appointment times (24hr)
  OPEN_HOUR:  9,   // 9:00 AM
  CLOSE_HOUR: 18,  // 6:00 PM (last slot at 5:30)

};