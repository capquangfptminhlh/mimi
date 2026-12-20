import fs from 'node:fs';
import path from 'node:path';
import https from 'node:https';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const HOST = 'lumipet.vn';
const KEY = 'c8f4a2e9b1d7403e9a5c6f2d8b1e4a70';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve(__dirname, '..', 'public', 'sitemap.xml');

const sitemapXml = fs.readFileSync(SITEMAP_PATH, 'utf8');
const sitemapUrls = [...sitemapXml.matchAll(/<loc>(https:\/\/lumipet\.vn\/[^<]*)<\/loc>/g)].map((m) => m[1]);
const aiFeedUrls = [
  `https://${HOST}/llms.txt`,
  `https://${HOST}/llms-full.txt`,
  `https://${HOST}/facts.json`,
];
const urlList = [...new Set([...sitemapUrls, ...aiFeedUrls])];

const payload = JSON.stringify({
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
});

const req = https.request(
  {
    hostname: 'api.indexnow.org',
    path: '/indexnow',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': Buffer.byteLength(payload),
    },
  },
  (res) => {
    let body = '';
    res.on('data', (c) => (body += c));
    res.on('end', () => {
      console.log(`IndexNow response: HTTP ${res.statusCode} (${urlList.length} URLs submitted)`);
      if (body) console.log('Body:', body);
      if (res.statusCode === 200 || res.statusCode === 202) {
        console.log('SUCCESS: Bing / ChatGPT Search / IndexNow accepted the URL batch!');
        process.exit(0);
      } else {
        console.warn('Warning: IndexNow returned non-2xx status:', res.statusCode);
        process.exit(0);
      }
    });
  }
);

req.on('error', (err) => {
  console.error('IndexNow request failed:', err.message);
  process.exit(1);
});

req.write(payload);
req.end();
