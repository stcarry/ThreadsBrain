export const SCHEMA_VERSION = 1;
export function normalizeUrl(value) {
  const u = new URL(String(value).trim());
  if (!['https:', 'http:'].includes(u.protocol) || u.username || u.password) throw new Error('Invalid URL');
  if (['threads.net','www.threads.net','threads.com','www.threads.com'].includes(u.hostname.toLowerCase())) {
    u.hostname='www.threads.com'; u.protocol='https:'; u.search='';
  } else for (const k of [...u.searchParams.keys()]) if (k.startsWith('utm_') || ['fbclid','gclid'].includes(k)) u.searchParams.delete(k);
  u.hash=''; return u.href;
}
export function makePost(input, now = new Date().toISOString()) {
  const url=normalizeUrl(input.url); const host=new URL(url).hostname;
  const clean=(v,n)=>String(v??'').trim().slice(0,n);
  const tags=Array.isArray(input.tags)?input.tags:String(input.tags??'').split(',');
  return {id:url,url,source:host==='www.threads.com'?'threads':host,title:clean(input.title,300),body:clean(input.body,20000),author:clean(input.author,200),category:clean(input.category,100),tags:[...new Set(tags.map(t=>clean(t,80)).filter(Boolean))].slice(0,30),createdAt:typeof input.createdAt==='string'&&!Number.isNaN(Date.parse(input.createdAt))?input.createdAt:now};
}
export function mergePosts(existing,incoming) {
  const byId=new Map(existing.map(p=>[p.id,p])); for(const p of incoming){const post=makePost(p); if(!byId.has(post.id))byId.set(post.id,post);} return [...byId.values()];
}
export function filterPosts(posts,query='',category='') {
  const terms=query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return posts.filter(p=>(!category||p.category===category)&&terms.every(t=>[p.title,p.body,p.author,p.url,p.category,...p.tags].join(' ').toLowerCase().includes(t))).sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
}
export function encodeBackup(posts){return JSON.stringify({schemaVersion:SCHEMA_VERSION,posts},null,2);}
export function decodeBackup(raw){const d=JSON.parse(raw);if(d?.schemaVersion!==SCHEMA_VERSION||!Array.isArray(d.posts)||d.posts.length>100000)throw new Error('Unsupported backup');return d.posts.map(makePostSafe);}
function makePostSafe(p){if(!p||typeof p.url!=='string')throw new Error('Invalid post');return makePost(p);}
