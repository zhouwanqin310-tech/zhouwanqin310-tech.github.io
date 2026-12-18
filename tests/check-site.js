import { readdirSync, readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import path from 'node:path';

const root=path.resolve('_site');
const walk=d=>readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const files=walk(root);
const htmls=files.filter(f=>f.endsWith('.html'));
for(const f of htmls){
 const html=readFileSync(f,'utf8');
 assert.equal((html.match(/<h1\b/g)||[]).length,1,`${f}: one H1`);
 assert(!/href="(?:#|undefined|false|)"/.test(html),`${f}: empty or invalid link`);
 assert(!html.includes('Invalid Date'),`${f}: invalid date`);
 assert(!html.includes('研究笔记示例')&&!html.includes('Example research note'),`${f}: leaked draft`);
 for(const match of html.matchAll(/(?:href|src)="(\/[^"?#]*)(?:[?#][^"]*)?"/g)){
  const target=path.join(root,decodeURIComponent(match[1]),match[1].endsWith('/')?'index.html':'');
  assert(existsSync(target),`${f}: broken local link ${match[1]}`);
 }
 assert(html.includes('rel="canonical"'),`${f}: canonical missing`);
}
for(const prefix of ['','zh/']){
 const html=readFileSync(path.join(root,prefix,'index.html'),'utf8');
 assert((html.match(/<li class="publication/g)||[]).length > 0, 'Publications should render');
 assert(html.includes('portrait.jpg'));
 assert(!existsSync(path.join(root,prefix,'cv/index.html')));
 assert(!existsSync(path.join(root,prefix,'notes/example/index.html')));
}
const sitemap=readFileSync(path.join(root,'sitemap.xml'),'utf8');
assert(!sitemap.includes('/example/'));
assert(!sitemap.includes('/publications/'));
for (const prefix of ['', 'zh/']) {
  const home = readFileSync(path.join(root,prefix,'index.html'),'utf8');
  assert(!existsSync(path.join(root,prefix,'publications')));
  assert(!/href="[^"]*(github\.com|\/publications\/)/.test(home));
  assert(home.includes('Zlab'));
  assert.equal((home.match(/<li class="publication/g)||[]).length,2);
  assert(!/id="(education|awards|projects|experience|conferences|publications)"/.test(home));
  const education=readFileSync(path.join(root,prefix,'education/index.html'),'utf8');
  assert(education.includes('id="education"') && education.includes('id="awards"'));
  assert(!home.includes('supervisor as first author'));
}
console.log(`PASS: ${htmls.length} pages, local links, bilingual routes, metadata, draft exclusion, publication counts.`);
for (const prefix of ['', 'zh/']) {
  const sidebars = ['', 'experience/', 'education/', 'projects/', 'papers/', 'conferences/'].map(tab => {
    const html = readFileSync(path.join(root,prefix,tab,'index.html'),'utf8');
    const sidebar = html.match(/<aside[^>]*>[\s\S]*?<\/aside>/)?.[0];
    assert(sidebar?.includes('id="research"'));
    return sidebar;
  });
  assert.equal(new Set(sidebars).size,1);
}
