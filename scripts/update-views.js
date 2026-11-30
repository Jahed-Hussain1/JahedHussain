/* Refreshes data/views.json with live YouTube view counts.
   Run by the GitHub Action in .github/workflows/update-views.yml (needs Node 18+, no installs).
   Reads every { type: "youtube", id: "..." } video from js/portfolio-data.js,
   asks the YouTube Data API for its viewCount, and writes data/views.json.
   Safe by design: on any error it exits WITHOUT touching the file, and a video the API
   doesn't return (private/deleted) keeps its previous number. */
'use strict';
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const key = process.env.YOUTUBE_API_KEY;
if (!key) { console.error('YOUTUBE_API_KEY is not set (add it as a repository secret).'); process.exit(1); }

// Load the site's own data file with a fake "window" so we read the same list the website uses.
const window = {};
new Function('window', fs.readFileSync(path.join(root, 'js', 'portfolio-data.js'), 'utf8'))(window);
const videos = Array.isArray(window.PORTFOLIO_VIDEOS) ? window.PORTFOLIO_VIDEOS : [];
const ids = [...new Set(videos.filter((v) => v.source && v.source.type === 'youtube' && v.source.id).map((v) => v.source.id))];
if (!ids.length) { console.log('No YouTube videos found. Nothing to do.'); process.exit(0); }

const outFile = path.join(root, 'data', 'views.json');
let previous = { youtube: {} };
try { previous = JSON.parse(fs.readFileSync(outFile, 'utf8')); } catch (e) { /* first run */ }
const youtube = Object.assign({}, previous.youtube);

async function main() {
    let updated = 0;
    for (let i = 0; i < ids.length; i += 50) {               // the API takes up to 50 ids per call (1 quota unit)
        const batch = ids.slice(i, i + 50);
        const url = 'https://www.googleapis.com/youtube/v3/videos?part=statistics&maxResults=50' +
            '&id=' + batch.join(',') + '&key=' + encodeURIComponent(key);
        const res = await fetch(url);
        const body = await res.json().catch(() => ({}));
        if (!res.ok || body.error) {
            const msg = body.error && body.error.message ? body.error.message : 'HTTP ' + res.status;
            throw new Error('YouTube API error: ' + msg);
        }
        (body.items || []).forEach((item) => {
            const n = Number(item.statistics && item.statistics.viewCount);
            if (Number.isFinite(n) && n >= 0) { youtube[item.id] = n; updated++; }
        });
    }
    const missing = ids.filter((id) => !(id in youtube));
    if (missing.length) console.warn('No view count for: ' + missing.join(', ') + ' (private, deleted or wrong id?)');
    console.log('Updated ' + updated + ' of ' + ids.length + ' videos.');

    const next = { youtube: Object.fromEntries(Object.entries(youtube).sort()), updated: new Date().toISOString() };
    const same = JSON.stringify(next.youtube) === JSON.stringify(previous.youtube || {});
    if (same) { console.log('No changes. Leaving data/views.json alone.'); return; }
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, JSON.stringify(next, null, 2) + '\n');
    console.log('Wrote data/views.json');
}
main().catch((e) => { console.error(e.message); process.exit(1); });
