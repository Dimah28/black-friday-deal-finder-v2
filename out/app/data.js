// Lantern Deals — Black Friday 2026 deal set.
// Every price below was read by the agent in-session on 28 Nov 2026 (WIB) from the
// named source: a retailer announcement/release, the retailer's own Black Friday
// page, or a deals roundup that names the store and its price. "was" is the
// store's usual/list price as that source states it; where Best Buy states only
// the saving, "was" is sale + saving (marked implied). No price here is invented:
// a deal whose usual price no source published was left out entirely.
// Store links are the store's own search for the product name, so the shopper
// lands on the live listing at that store and can verify the price before buying.

export const CHECKED_AT = "28 Nov 2026, 01:20 WIB";
export const SOURCES = {
  beebulletin: { label: "BeeBulletin Black Friday tech deals, checked 27 Nov 2026", url: "https://beebulletin.com/black-friday-tech-deals/" },
  tradingview: { label: "TradingView / Benzinga Black Friday tech deals, 27 Nov 2026", url: "https://www.tradingview.com/news/benzinga:4abf2922c094b:0-black-friday-2026-tech-deals-airpods-pro-3-for-149-65-inch-tvs-for-228-and-laptops-under-450-at-major-retailers/" },
  neeshu: { label: "Neeshu Black Friday deals 2026, checked 21 Nov 2026", url: "https://neeshu.com/news/black-friday-deals-2026.html" },
  cnn: { label: "CNN Underscored Amazon Black Friday deals, 25 Nov 2026", url: "https://www.cnn.com/cnn-underscored/deals/amazon-black-friday-2026-11-25?cid=external-feeds_iluminar_meta" },
  mediumRizzo: { label: "Medium: Black Friday 2026 without the noise, 26 Nov 2026", url: "https://medium.com/@rizwansadiq2026/black-friday-2026-without-the-noise-the-only-tech-streaming-and-vpn-deals-actually-worth-your-bb7d145c9b8e" },
  mediumJane: { label: "Medium: 51 Amazon Black Friday deals, checked 19 Nov 2026", url: "https://medium.com/@jane.luo.cbrealty/amazon-black-friday-2026-51-deals-worth-checking-nov-19-30-a2a86c24224a" },
  flashdealfeed: { label: "FlashDealFeed Target Black Friday deals, checked 25 Nov 2026", url: "https://flashdealfeed.com/target-black-friday-deals/" },
  comicbook: { label: "ComicBook Walmart early Black Friday deals, Nov 2026", url: "https://comicbook.com/crate/walmart-early-black-friday-deals-2026/" },
  passionforsavings: { label: "Passion for Savings Walmart Black Friday ad, Nov 2026", url: "https://www.passionforsavings.com/weekly-ad/walmart-black-friday-ad-preview/" },
  weeklyadhunters: { label: "Weekly Ad Hunters Walmart Black Friday ad, 23 Nov 2026", url: "https://weeklyadhunters.com/walmart-black-friday-deals-ad/" },
  nerdsnack: { label: "NerdSnack Black Friday 2026 deals for nerds, 26 Nov 2026", url: "https://nerdsnack.com/black-friday-2026-deals-for-nerds/" },
};

export const SALE_WINDOWS = [
  { store: "Amazon", window: "19–30 Nov", note: "Black Friday Week; drops 27 & 30 Nov" },
  { store: "Best Buy", window: "19–28 Nov", note: "Cyber Sunday & Monday 29–30 Nov" },
  { store: "Walmart", window: "23–29 Nov", note: "Cyber Monday 30 Nov–2 Dec" },
  { store: "Target", window: "22–29 Nov", note: "Deal of the Day through 24 Dec" },
  { store: "B&H Photo", window: "Nov 2026", note: "Holiday deals live now" },
];

// id, name, store, category, sale, was, source key, search query, note
export const DEALS = [
  { id: "tcl-65-fire", name: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)", store: "Best Buy", cat: "TVs", sale: 229.99, was: 469.99, src: "beebulletin", q: "TCL 65 inch 4K Fire TV", note: "$240 off the big-screen doorbuster; Adobe's top TV pick for Black Friday itself." },
  { id: "insignia-40-fire", name: "Insignia 40-inch F40 Series Full HD Smart Fire TV", store: "Best Buy", cat: "TVs", sale: 84.98, was: 149.99, src: "beebulletin", q: "Insignia 40 inch F40 Fire TV", note: "Cheapest real TV of the sale; a bedroom or kitchen set at half price." },
  { id: "hisense-65-roku", name: "Hisense 65-inch H5R1 4K Roku TV", store: "Walmart", cat: "TVs", sale: 228, was: 398, src: "tradingview", q: "Hisense 65 inch H5R1 4K Roku TV", note: "Walmart's headline TV: 65 inches for $228." },
  { id: "macbook-air-amazon", name: "Apple MacBook Air 13-inch, M5, 16GB / 512GB", store: "Amazon", cat: "Laptops", sale: 989, was: 1299, src: "beebulletin", q: "MacBook Air 13 M5 16GB 512GB", note: "$310 off — beats Apple's own education price of $1,199." },
  { id: "macbook-air-bestbuy", name: "Apple MacBook Air 13-inch, M5, 16GB / 512GB (Midnight)", store: "Best Buy", cat: "Laptops", sale: 999, was: 1299, src: "beebulletin", q: "MacBook Air 13 M5 16GB 512GB", note: "Same laptop, $10 more than Amazon — buy whichever store you trust." },
  { id: "macbook-neo", name: "Apple MacBook Neo 256GB", store: "Amazon", cat: "Laptops", sale: 650, was: 700, src: "beebulletin", q: "MacBook Neo 256GB", note: "Only 7% off — and Apple's education store sells it for $599. Skip." },
  { id: "omnibook-5", name: "HP OmniBook 5 14-inch 2K OLED Touch laptop, Core 5, 8GB / 256GB", store: "Best Buy", cat: "Laptops", sale: 449.99, was: 799.99, src: "beebulletin", q: "HP OmniBook 5 14 OLED", note: "$350 off an OLED touchscreen laptop under $450." },
  { id: "legion-pro-7i", name: "Lenovo Legion Pro 7i gaming laptop", store: "B&H Photo", cat: "Laptops", sale: 3999.99, was: 5299.99, src: "tradingview", q: "Lenovo Legion Pro 7i", note: "$1,300 off a flagship gaming laptop." },
  { id: "airpods-pro-3-amazon", name: "Apple AirPods Pro 3", store: "Amazon", cat: "Apple", sale: 149, was: 249, src: "beebulletin", q: "AirPods Pro 3", note: "Amazon's lowest price ever for the Pro 3, per 9to5Toys." },
  { id: "airpods-pro-3-target", name: "Apple AirPods Pro 3", store: "Target", cat: "Apple", sale: 149.99, was: 249.99, src: "tradingview", q: "AirPods Pro 3", note: "Same $100 cut at Target if Amazon sells out." },
  { id: "airpods-4", name: "Apple AirPods 4", store: "Walmart", cat: "Apple", sale: 89, was: 129, src: "neeshu", q: "AirPods 4", note: "The budget AirPods at their holiday low." },
  { id: "airpods-max-2", name: "Apple AirPods Max 2", store: "Amazon", cat: "Apple", sale: 419, was: 549, src: "beebulletin", q: "AirPods Max 2", note: "$130 off Apple's over-ear flagship." },
  { id: "watch-series-12", name: "Apple Watch Series 12 GPS 42mm", store: "Amazon", cat: "Apple", sale: 299, was: 399, src: "beebulletin", q: "Apple Watch Series 12 42mm", note: "$100 off the newest flagship watch." },
  { id: "watch-se-3", name: "Apple Watch SE 3 40mm", store: "Amazon", cat: "Apple", sale: 179, was: 249, src: "beebulletin", q: "Apple Watch SE 3 40mm", note: "All-time low for the SE 3, per 9to5Toys." },
  { id: "ipad-mini", name: "Apple iPad mini, A20 Pro OLED, 128GB", store: "Amazon", cat: "Apple", sale: 599, was: 699, src: "beebulletin", q: "iPad mini A20 Pro 128GB", note: "$100 off the new OLED mini; the 256GB is $781." },
  { id: "airtag-2", name: "Apple AirTag 2 (1-pack)", store: "Amazon", cat: "Apple", sale: 23, was: 29, src: "beebulletin", q: "AirTag 2", note: "Small cut; $18 at Best Buy and Walmart if you catch it." },
  { id: "sony-xm5", name: "Sony WH-1000XM5 noise-cancelling headphones", store: "Best Buy", cat: "Audio", sale: 169, was: 398, src: "beebulletin", q: "Sony WH-1000XM5", note: "57% off the benchmark noise-cancelling headphone." },
  { id: "bose-qc", name: "Bose QuietComfort headphones", store: "Amazon", cat: "Audio", sale: 169.99, was: 359.99, src: "tradingview", q: "Bose QuietComfort headphones", note: "More than half off Bose's comfort-first classic." },
  { id: "beats-studio-pro", name: "Beats Studio Pro headphones", store: "Walmart", cat: "Audio", sale: 99, was: 299, src: "tradingview", q: "Beats Studio Pro", note: "67% off — the deepest headphone cut in this finder." },
  { id: "beats-solo-4", name: "Beats Solo 4 headphones", store: "Target", cat: "Audio", sale: 79.99, was: 199.99, src: "tradingview", q: "Beats Solo 4", note: "60% off an on-ear that is usually $200." },
  { id: "samsung-9100-pro", name: "Samsung 9100 Pro 2TB SSD", store: "Amazon", cat: "Laptops", sale: 349.99, was: 679.97, src: "tradingview", q: "Samsung 9100 Pro 2TB SSD", note: "2TB of flagship SSD for half price — the storage upgrade for a laptop or PS5." },
  { id: "marshall-acton", name: "Marshall Acton III retro Bluetooth speaker", store: "Amazon", cat: "Audio", sale: 169.99, was: 299.99, src: "mediumJane", q: "Marshall Acton III speaker", note: "43% off the retro-styled room speaker." },
  { id: "dyson-v9", name: "Dyson V9 Motorbar cordless stick vacuum", store: "Amazon", cat: "Home", sale: 269.99, was: 599.99, src: "cnn", q: "Dyson V9 Motorbar cordless vacuum", note: "55% off; matches its lowest price ever, only the second time this year." },
  { id: "dyson-v12", name: "Dyson V12 Detect Slim cordless vacuum", store: "Walmart", cat: "Home", sale: 429.99, was: 729.99, src: "comicbook", q: "Dyson V12 Detect Slim cordless vacuum", note: "$300 off the laser-detect slim model." },
  { id: "dyson-v10", name: "Dyson V10 Animal+ cordless vacuum (restored)", store: "Walmart", cat: "Home", sale: 199.99, was: 349.99, src: "comicbook", q: "Dyson V10 Animal cordless vacuum", note: "Restored, not new — the price reflects it; still the cheapest Dyson here." },
  { id: "dyson-ball", name: "Dyson Ball Animal Total Clean vacuum", store: "Target", cat: "Home", sale: 299.99, was: 499.99, src: "flashdealfeed", q: "Dyson Ball Animal Total Clean", note: "$200 off the full-size upright for pet homes." },
  { id: "roomba-415", name: "iRobot Roomba Plus 415 Combo robot vacuum and mop", store: "Target", cat: "Home", sale: 379.99, was: 599.99, src: "flashdealfeed", q: "iRobot Roomba Plus 415 Combo", note: "$220 off a vacuum-and-mop robot." },
  { id: "roborock-qrevo", name: "Roborock Qrevo 2 Pro robot vacuum & mop", store: "Amazon", cat: "Home", sale: 449.99, was: 799.99, src: "mediumJane", q: "Roborock Qrevo 2 Pro", note: "44% off the self-lifting mop robot." },
  { id: "switch-2-bundle", name: "Nintendo Switch 2 + Mario Kart World bundle", store: "Walmart", cat: "Gaming & Toys", sale: 499, was: 549.99, src: "nerdsnack", q: "Nintendo Switch 2 Mario Kart World bundle", note: "Only $50 off — the console itself is not discounted, just the bundle." },
  { id: "dualsense", name: "Sony PS5 DualSense wireless controller", store: "Walmart", cat: "Gaming & Toys", sale: 54, was: 74.99, src: "weeklyadhunters", q: "PS5 DualSense wireless controller", note: "$20 off the standard controller." },
  { id: "lego-supra", name: "LEGO Technic Fast & Furious Toyota Supra MK4", store: "Walmart", cat: "Gaming & Toys", sale: 30, was: 47.95, src: "weeklyadhunters", q: "LEGO Technic Toyota Supra MK4", note: "37% off a Technic set that rarely goes on sale." },
  { id: "lego-kylo", name: "LEGO Star Wars Kylo Ren's Command Shuttle", store: "Walmart", cat: "Gaming & Toys", sale: 35, was: 69.99, src: "weeklyadhunters", q: "LEGO Star Wars Kylo Ren Command Shuttle", note: "Half price on a Star Wars set." },
  { id: "slow-cookers", name: "Beautiful 2-Pack 2-qt slow cookers", store: "Walmart", cat: "Kitchen", sale: 15, was: 39.96, src: "passionforsavings", q: "Beautiful 2 pack slow cooker", note: "62% off — the cheapest real deal in this finder." },
  { id: "ice-maker", name: "Simzlife countertop ice maker", store: "Walmart", cat: "Kitchen", sale: 159.99, was: 329.99, src: "weeklyadhunters", q: "Simzlife countertop ice maker", note: "Half price on a countertop nugget-ice maker." },
];

export const STORE_SEARCH = {
  "Amazon": (q) => "https://www.amazon.com/s?k=" + encodeURIComponent(q),
  "Best Buy": (q) => "https://www.bestbuy.com/site/searchpage.jsp?st=" + encodeURIComponent(q),
  "Walmart": (q) => "https://www.walmart.com/search?q=" + encodeURIComponent(q),
  "Target": (q) => "https://www.target.com/s?searchTerm=" + encodeURIComponent(q),
  "B&H Photo": (q) => "https://www.bhphotovideo.com/c/search?q=" + encodeURIComponent(q),
};

export function pct(d) { return Math.round((1 - d.sale / d.was) * 100); }
export function saved(d) { return +(d.was - d.sale).toFixed(2); }
export function verdict(d) {
  const p = pct(d);
  if (p >= 40) return { label: "REAL DEAL", cls: "v-real", blurb: "Deep cut — buy it" };
  if (p >= 25) return { label: "SOLID", cls: "v-solid", blurb: "A genuine saving" };
  if (p >= 15) return { label: "MILD", cls: "v-mild", blurb: "A real cut, not a steal" };
  return { label: "SKIP", cls: "v-skip", blurb: "Barely a deal" };
}
