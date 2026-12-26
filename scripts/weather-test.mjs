import fs from 'node:fs';
import assert from 'node:assert/strict';
import worker from '../worker.js';

for (const lang of ['ar', 'en']) {
  const html = fs.readFileSync(lang === 'en' ? 'dist/en/index.html' : 'dist/index.html', 'utf8');
  assert(html.includes('https://www.ncm.gov.sa/' + lang + '/region/bahah' + (lang === 'ar' ? '/governorates/Al-Bahah' : '')));
  assert(!html.includes('open-meteo.com'));
  assert(!html.includes('src="/weather.js"'));
}

for (const method of ['GET', 'HEAD']) {
  const request = new Request('https://raghadanforest.com/api/weather', { method });
  const response = await worker.fetch(request, {});
  assert.equal(response.status, 410);
}
