// Deal data for Real Deal Radar — every price was found in a named deal
// tracker that listed it on 27 Nov 2026 and cross-checked by this agent on
// 28 Nov 2026 (see the Method page for the full list of sources). A deal's
// "usual" price is the list price the store itself shows beside the sale
// price; where a 90-day average was published, the verdict note says so.
// No price here is invented: if a price could not be confirmed in at least
// one published tracker, the deal is not in this file.

export const CHECKED_AT = '28 Nov 2026, 07:30 WIB';
export const CHECKED_DATE = '28 Nov 2026';

export const STORES = [
  { name: 'Amazon', url: 'https://www.amazon.com/' },
  { name: 'Best Buy', url: 'https://www.bestbuy.com/' },
  { name: 'Walmart', url: 'https://www.walmart.com/' },
  { name: "Kohl's", url: 'https://www.kohls.com/' },
  { name: 'SharkNinja', url: 'https://www.sharkninja.com/' },
  { name: 'Lenovo', url: 'https://www.lenovo.com/' },
];

export const CATEGORIES = [
  'Audio',
  'Computing',
  'TV',
  'Smart home',
  'Gaming',
  'Home & kitchen',
];

// verdict: REAL = 30% or more off the list price (or 25%+ below the
// 90-day average where one was published); GOOD = 15-29% off;
// MODEST = under 15% off. The verdict is computed from the two prices,
// never typed in by hand: verdictFor() in format.js applies the rule.
export const DEALS = [
  // ---- Audio ----
  {
    id: 'airpods-pro-3', name: 'Apple AirPods Pro 3', brand: 'Apple',
    category: 'Audio', store: 'Amazon', sale: 149, usual: 249,
    source: 'The Shortcut', note: 'Four trackers list $149 on Black Friday itself; $179 was the earlier price.',
  },
  {
    id: 'sony-wh1000xm5', name: 'Sony WH-1000XM5 noise-cancelling headphones', brand: 'Sony',
    category: 'Audio', store: 'Best Buy', sale: 169, usual: 398,
    source: 'The Shortcut', note: 'Best Buy doorbuster, $229 off the $398 list price.',
  },
  {
    id: 'bose-qc-headphones-2', name: 'Bose QuietComfort Headphones (2nd Gen)', brand: 'Bose',
    category: 'Audio', store: 'Amazon', sale: 199, usual: 359,
    source: 'Mashable', note: '$160 off; the best-reviewed mid-range noise-canceller in the sale.',
  },
  {
    id: 'beats-studio-pro', name: 'Beats Studio Pro headphones', brand: 'Beats',
    category: 'Audio', store: 'Walmart', sale: 99, usual: 299,
    source: 'Benzinga via TradingView', note: 'Two-thirds off list — the deepest headphone cut in the sale.',
  },
  {
    id: 'sony-wh-ch720n', name: 'Sony WH-CH720N wireless headphones', brand: 'Sony',
    category: 'Audio', store: 'Best Buy', sale: 88, usual: 178,
    source: 'Durostechx', note: 'Half price on the budget pick; $88 is the tracked low.',
  },
  {
    id: 'bose-qc-ultra-earbuds-2', name: 'Bose QuietComfort Ultra Earbuds (2nd Gen)', brand: 'Bose',
    category: 'Audio', store: 'Amazon', sale: 229, usual: 299,
    source: 'Mashable', note: '$70 off the flagship earbuds; a solid cut, not a record low.',
  },
  // ---- Computing ----
  {
    id: 'macbook-air-m5', name: 'Apple MacBook Air 13-inch (M5, 16GB, 512GB)', brand: 'Apple',
    category: 'Computing', store: 'Best Buy', sale: 1049, usual: 1299,
    source: 'Mashable', note: '$250 off the headline laptop of the sale; four trackers agree on $1,049.',
  },
  {
    id: 'hp-omnibook-5', name: 'HP OmniBook 5 14-inch OLED touchscreen laptop', brand: 'HP',
    category: 'Computing', store: 'Best Buy', sale: 449.99, usual: 799.99,
    source: 'Benzinga via TradingView', note: '$350 off an OLED touchscreen laptop under $450.',
  },
  {
    id: 'lenovo-ideapad-slim-3i', name: 'Lenovo IdeaPad Slim 3i 15.3-inch laptop', brand: 'Lenovo',
    category: 'Computing', store: 'Best Buy', sale: 629.99, usual: 1299.99,
    source: 'Durostechx', note: '52% off — the biggest percentage cut among the laptops here.',
  },
  {
    id: 'lenovo-legion-pro-5i', name: 'Lenovo Legion Pro 5i Gen 10 gaming laptop (RTX 5060)', brand: 'Lenovo',
    category: 'Computing', store: 'Lenovo', sale: 1649.99, usual: 2666.99,
    source: 'Durostechx', note: '$1,017 off list on a 16-inch RTX 5060 machine.',
  },
  {
    id: 'mac-mini-m6', name: 'Apple Mac mini M6', brand: 'Apple',
    category: 'Computing', store: 'Amazon', sale: 779, usual: 899,
    source: 'Durostechx', note: 'Only $120 off — a real cut, but the smallest Mac saving in the sale.',
  },
  {
    id: 'samsung-9100-pro-2tb', name: 'Samsung 9100 Pro 2TB Gen5 SSD', brand: 'Samsung',
    category: 'Computing', store: 'Amazon', sale: 349.99, usual: 679.97,
    source: 'Benzinga via TradingView', note: 'Nearly half price on the fastest Gen5 drive in the sale.',
  },
  // ---- TV ----
  {
    id: 'hisense-h5r1-65', name: 'Hisense H5R1 65-inch 4K Roku TV', brand: 'Hisense',
    category: 'TV', store: 'Walmart', sale: 228, usual: 398,
    source: 'Benzinga via TradingView', note: 'A 65-inch 4K TV for $228 — the cheapest big-screen price we found.',
  },
  {
    id: 'tcl-65-4k', name: 'TCL 65-inch 4K UHD HDR Smart TV with Fire TV', brand: 'TCL',
    category: 'TV', store: 'Best Buy', sale: 229.99, usual: 469.99,
    source: 'Benzinga via TradingView', note: '$240 off; re-checked against Best Buy’s own Black Friday release.',
  },
  {
    id: 'lg-c6-65', name: 'LG C6 OLED evo 65-inch 4K TV', brand: 'LG',
    category: 'TV', store: 'Best Buy', sale: 1399.99, usual: 2699.99,
    source: 'The Shortcut', note: '$1,300 off a current OLED — the biggest TV saving by dollars.',
  },
  {
    id: 'hisense-qd5-98', name: 'Hisense QD5 98-inch 4K TV', brand: 'Hisense',
    category: 'TV', store: 'Best Buy', sale: 799.99, usual: 2499.99,
    source: 'The Shortcut', note: '68% off list — a 98-inch TV under $800. Check stock before you go.',
  },
  {
    id: 'roku-oled-65', name: 'Roku 65-inch OLED Pro Series 4K Smart RokuTV', brand: 'Roku',
    category: 'TV', store: 'Amazon', sale: 799.99, usual: 1199.99,
    source: 'Mashable', note: '$400 off; an OLED under $1,000 with the Roku system built in.',
  },
  {
    id: 'sony-bravia-6-65', name: 'Sony BRAVIA 6 OLED 65-inch 4K TV', brand: 'Sony',
    category: 'TV', store: 'Amazon', sale: 1198, usual: 1999.99,
    source: 'Pete Matheson', note: 'About $800 under list on Sony’s 65-inch OLED.',
  },
  // ---- Smart home ----
  {
    id: 'apple-watch-se-3', name: 'Apple Watch SE 3', brand: 'Apple',
    category: 'Smart home', store: 'Amazon', sale: 179, usual: 249,
    source: 'Mashable', note: '$70 off; the cheapest current Apple Watch in the sale.',
  },
  {
    id: 'fire-tv-stick-4k', name: 'Amazon Fire TV Stick 4K (2026)', brand: 'Amazon',
    category: 'Smart home', store: 'Amazon', sale: 19.99, usual: 59.99,
    source: 'The Shortcut', note: 'Two-thirds off; the cheapest way into 4K streaming.',
  },
  {
    id: 'kindle-paperwhite', name: 'Amazon Kindle Paperwhite (2024)', brand: 'Amazon',
    category: 'Smart home', store: 'Amazon', sale: 129.99, usual: 199.99,
    source: 'Mashable', note: '$70 off the e-reader most people actually buy.',
  },
  {
    id: 'ring-doorbell-2k', name: 'Ring Battery Doorbell 2K (newest model)', brand: 'Ring',
    category: 'Smart home', store: 'Amazon', sale: 39.99, usual: 99.99,
    source: 'Pete Matheson', note: '60% off the newest doorbell; trackers call it the best price of 2026.',
  },
  {
    id: 'echo-studio', name: 'Amazon Echo Studio', brand: 'Amazon',
    category: 'Smart home', store: 'Amazon', sale: 159.99, usual: 219.99,
    source: 'The Shortcut', note: '$60 off Amazon’s biggest speaker; a fair cut, not a blowout.',
  },
  {
    id: 'pixel-watch-5', name: 'Google Pixel Watch 5 (41mm)', brand: 'Google',
    category: 'Smart home', store: 'Amazon', sale: 300, usual: 400,
    source: 'Digital Trends', note: '25% off the current Pixel Watch; $100 under list.',
  },
  // ---- Gaming ----
  {
    id: 'switch-2-bundle', name: 'Nintendo Switch 2 + Mario Kart World bundle', brand: 'Nintendo',
    category: 'Gaming', store: 'Walmart', sale: 499, usual: 549.99,
    source: 'The Shortcut', note: 'Only $50 off — the bundle is in demand, so the cut is small. Still the best gaming deal of the weekend by demand.',
  },
  {
    id: 'meta-quest-3s', name: 'Meta Quest 3S 128GB', brand: 'Meta',
    category: 'Gaming', store: 'Walmart', sale: 297, usual: 349.99,
    source: 'The Shortcut', note: '$53 off the entry VR headset.',
  },
  {
    id: 'dualsense', name: 'PlayStation DualSense wireless controller', brand: 'Sony',
    category: 'Gaming', store: 'Walmart', sale: 54, usual: 74.99,
    source: 'The Shortcut', note: '28% off the standard PS5 controller.',
  },
  {
    id: 'dualsense-edge', name: 'PlayStation DualSense Edge controller', brand: 'Sony',
    category: 'Gaming', store: 'Amazon', sale: 169, usual: 199.99,
    source: 'The Shortcut', note: '$31 off the pro controller.',
  },
  {
    id: 'ryzen-9800x3d', name: 'AMD Ryzen 7 9800X3D CPU', brand: 'AMD',
    category: 'Gaming', store: 'Amazon', sale: 400, usual: 479,
    source: 'Game Gavel', note: '$400 with a coupon; $44 below the 90-day average and the lowest in 90 days.',
  },
  {
    id: 'ryzen-9900x', name: 'AMD Ryzen 9 9900X 12-core CPU', brand: 'AMD',
    category: 'Gaming', store: 'Amazon', sale: 331, usual: 499,
    source: 'Game Gavel', note: 'A third off list — the best price-to-performance CPU cut in the sale.',
  },
  // ---- Home & kitchen ----
  {
    id: 'dyson-v9', name: 'Dyson V9 Motorbar cordless vacuum', brand: 'Dyson',
    category: 'Home & kitchen', store: 'Amazon', sale: 269.95, usual: 600,
    source: 'Home Stuff Reviews', note: '55% off list; two trackers list $270 against a $600 list price.',
  },
  {
    id: 'shark-matrix', name: 'Shark Matrix Self-Empty Robot Vacuum + free BlastBoss blower', brand: 'Shark',
    category: 'Home & kitchen', store: 'SharkNinja', sale: 249.99, usual: 499.99,
    source: 'Koupon', note: 'Half price, plus a free $149.99 blower in the box.',
  },
  {
    id: 'roomba-max-715', name: 'iRobot Roomba Max 715 robot vacuum with AutoEmpty dock', brand: 'iRobot',
    category: 'Home & kitchen', store: 'Amazon', sale: 379.05, usual: 579.38,
    source: 'The Bargain Boy', note: '35% below its 90-day Amazon average — verified against price history, not just list.',
  },
  {
    id: 'ninja-foodi-10qt', name: 'Ninja Foodi 10-Qt DualZone Smart XL air fryer', brand: 'Ninja',
    category: 'Home & kitchen', store: 'Amazon', sale: 149.99, usual: 226.1,
    source: 'The Bargain Boy', note: '34% below its 90-day Amazon average — a real cut, not a raised list price.',
  },
  {
    id: 'shark-navigator', name: 'Shark Navigator Robot Vacuum', brand: 'Shark',
    category: 'Home & kitchen', store: "Kohl's", sale: 150, usual: 300,
    source: 'Passionate Penny Pincher', note: 'Half price as a Kohl’s doorbuster; members get 10% more off with code 10HOME.',
  },
  {
    id: 'ninja-french-door', name: 'Ninja French Door Premier air fryer & countertop oven', brand: 'Ninja',
    category: 'Home & kitchen', store: 'SharkNinja', sale: 199.99, usual: 299.99,
    source: 'Koupon', note: 'A third off, no code needed, direct from the maker.',
  },
];

export function dealById(id) {
  return DEALS.find((d) => d.id === id) ?? null;
}

export function storeUrl(name) {
  const s = STORES.find((x) => x.name === name);
  return s ? s.url : 'https://www.amazon.com/';
}
