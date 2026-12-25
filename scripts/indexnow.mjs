/**
 * Submits every URL in the live sitemap to IndexNow, which shares them with Bing, Yandex,
 * Naver, Seznam, Yep and others. Google does not take part. The key is public by design:
 * it only proves control of the site through public/<key>.txt.
 */
const key = "f0145155e851a25f5529a2634bf28105";
const site = (process.argv[2] ?? "https://vipulgary.github.io/vipuldadhich").replace(/\/$/, "");
const keyLocation = `${site}/${key}.txt`;

async function fetchText(url) {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error(`${url} returned ${response.status}`);
  return response.text();
}

if ((await fetchText(keyLocation)).trim() !== key) throw new Error("IndexNow key file mismatch");

const sitemap = await fetchText(`${site}/sitemap.xml`);
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (urlList.length === 0) throw new Error("No URLs in the sitemap");

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation, urlList }),
});
console.log(`IndexNow: ${response.status} for ${urlList.length} URLs`);
if (!response.ok) throw new Error(await response.text());
