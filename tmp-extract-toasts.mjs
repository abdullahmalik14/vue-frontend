import { readFileSync } from 'node:fs';

const files = [
  ['kinks', 'C:/Users/user/.cursor/projects/d-projects-vue-frontend/agent-tools/19a456c9-b1f4-453f-867e-692160b0027b.txt'],
];

// Also pull clips metadata if present from earlier extract; request again via pattern search in this file only for now.
const xml = readFileSync(files[0][1], 'utf8');
const lines = xml.split(/\n/);

const hits = [];
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const text = line.match(/<text[^>]*name="([^"]+)"/);
  if (!text) continue;
  const name = text[1];
  const lower = name.toLowerCase();
  if (
    lower.includes('toast') ||
    lower.includes('successfully') ||
    lower.includes('refund') ||
    lower.includes('wait') ||
    lower.includes("didn't") ||
    lower.includes('custom request') ||
    lower.includes('confirmed to wait') ||
    lower.includes('days left') ||
    lower.includes('days to') ||
    lower.includes('upload media') ||
    lower.includes('tracking') ||
    lower.includes('view source') ||
    lower.includes('detail')
  ) {
    hits.push({ line: i + 1, name });
  }
}

console.log('TEXT HITS', hits.length);
for (const hit of hits) console.log(`${hit.line}: ${hit.name}`);

// Find alert-like frames by gradient / border patterns nearby section names
const sectionHits = [];
for (let i = 0; i < lines.length; i++) {
  if (/name="(alert|toast|notification|Notification|Alert|Toast)/i.test(lines[i])) {
    sectionHits.push(`${i + 1}: ${lines[i].trim().slice(0, 180)}`);
  }
}
console.log('\nSECTION/FRAME HITS');
sectionHits.forEach((s) => console.log(s));
