/* Desk Clock: data-only, fail-closed approved live camera catalog. */
(function(root){
'use strict';
const DAY=86400000,regions=new Set(['Asia','Europe','North America','South America','Africa','Oceania']);
const txt=(v,max=300)=>typeof v==='string'&&v.trim().length>0&&v.length<=max;
function https(v){
 if(!txt(v,2000))return false;
 try{const u=new URL(v),h=u.hostname.toLowerCase();return u.protocol==='https:'&&!u.username&&!u.password&&!/^(?:localhost|127\.|0\.|\[)/.test(h)&&!/(^|\.)(?:youtube\.com|youtube-nocookie\.com|youtu\.be|googlevideo\.com|ytimg\.com)$/.test(h);}catch{return false;}
}
function recent(v,days,now){const d=Date.parse(v);return typeof v==='string'&&Number.isFinite(d)&&d<=now+5*60000&&now-d<=days*DAY;}
function validate(r,now=Date.now()){
 if(!r||r.status!=='approved'||r.type!=='iframe'||!txt(r.id,80)||!/^[a-z0-9][a-z0-9-]+$/.test(r.id))return false;
 if(!txt(r.city,100)||r.city==='DEVICE'||r.city!==r.city.toUpperCase()||!txt(r.cityJa,100)||!txt(r.title)||!txt(r.provider)||!regions.has(r.region)||!txt(r.timeZone,100))return false;
 try{new Intl.DateTimeFormat('en',{timeZone:r.timeZone});}catch{return false;}
 if(!https(r.embedUrl)||!https(r.sourceUrl)||!https(r.rightsUrl)||!txt(r.rightsEvidence,1000)||!txt(r.attribution)||!txt(r.license)||!recent(r.rightsCheckedAt,90,now))return false;
 const t=r.test;
 return r.commercialEmbeddable===true&&r.adSupportedSiteAllowed===true&&r.free===true&&r.noYouTube===true&&r.continuousVideo===true&&t&&t.externalEmbed===true&&t.autoplayMuted===true&&t.playedSeconds>=30&&recent(t.checkedAt,30,now)&&txt(t.notes,1000);
}
function approved(data,now=Date.now()){
 if(data?.schemaVersion!==1||!Array.isArray(data.cameras))return [];
 const ids=new Set(),urls=new Set(),rows=[];
 for(const r of data.cameras){if(!validate(r,now)||ids.has(r.id)||urls.has(r.embedUrl))continue;ids.add(r.id);urls.add(r.embedUrl);rows.push(r);}
 return rows;
}
async function load(){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),2500);
 try{const response=await fetch('/assets/live-cameras.json',{cache:'no-cache',signal:controller.signal});if(!response.ok)return [];return approved(await response.json());}catch{return [];}finally{clearTimeout(timer);}
}
root.DeskClockLiveCatalog={validate,approved,load};
})(globalThis);
