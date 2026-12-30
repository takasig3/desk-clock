(function(root){
"use strict";
const fmtCache=new Map();
function localParts(iso,zone){
 const d=new Date(iso); if(!Number.isFinite(d.getTime()))throw new Error("Invalid date");
 if(!fmtCache.has(zone))fmtCache.set(zone,new Intl.DateTimeFormat("en-GB",{timeZone:zone,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23",weekday:"short"}));
 const p=Object.fromEntries(fmtCache.get(zone).formatToParts(d).filter(x=>x.type!=="literal").map(x=>[x.type,x.value]));
 return {date:p.year+"-"+p.month+"-"+p.day,time:p.hour+":"+p.minute,weekday:p.weekday,minutes:Number(p.hour)*60+Number(p.minute)};
}
function workWindow(start,zone){
 const a=localParts(start,zone), b=localParts(new Date(+new Date(start)+30*60000),zone);
 return a.date===b.date&&a.weekday!=="Sat"&&a.weekday!=="Sun"&&a.minutes>=540&&b.minutes<=1080&&b.minutes-a.minutes===30;
}
function candidates(day,zones){
 if(!/^\d{4}-\d\d-\d\d$/.test(day))throw new Error("Invalid date");
 const dayStart=new Date(day+"T00:00:00Z");if(!Number.isFinite(+dayStart)||dayStart.toISOString().slice(0,10)!==day)throw new Error("Invalid date");
 if(zones.length<2||zones.length>3)throw new Error("Select two or three zones");
 const r=[];for(let i=0;i<48;i++){const d=new Date(+dayStart+i*30*60000);if(zones.every(z=>workWindow(d,z)))r.push({utc:d.toISOString().slice(11,16),locals:zones.map(z=>localParts(d,z))});}return r;
}
const api={localParts,workWindow,candidates};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
if(!root.document)return;
const el=id=>document.getElementById(id), ja=document.documentElement.lang==="ja", text=(en,jp)=>ja?jp:en;
const city=["Asia/Tokyo","Asia/Seoul","Asia/Singapore","Asia/Kolkata","Asia/Dubai","Europe/London","Europe/Paris","Europe/Berlin","America/New_York","America/Chicago","America/Los_Angeles","America/Toronto","America/Sao_Paulo","Pacific/Honolulu","Australia/Sydney","Pacific/Auckland","Africa/Johannesburg","UTC"];
const names=ja?["東京","ソウル","シンガポール","コルカタ","ドバイ","ロンドン","パリ","ベルリン","ニューヨーク","シカゴ","ロサンゼルス","トロント","サンパウロ","ホノルル","シドニー","オークランド","ヨハネスブルク","UTC"]:["Tokyo","Seoul","Singapore","Kolkata","Dubai","London","Paris","Berlin","New York","Chicago","Los Angeles","Toronto","São Paulo","Honolulu","Sydney","Auckland","Johannesburg","UTC"];
const name=z=>names[city.indexOf(z)]||z;
["zone1","zone2","zone3"].forEach((id,i)=>{const e=el(id);if(i===2)e.add(new Option(text("None","なし"),""));city.forEach((z,j)=>e.add(new Option(names[j],z)));e.value=["Asia/Tokyo","Europe/London","America/New_York"][i];});
const now=new Date();el("day").value=now.toISOString().slice(0,10);el("time").value=now.toISOString().slice(11,16);
const td=(tr,v,tag="td")=>{const d=document.createElement(tag);d.textContent=v;if(tag==="th")d.scope="col";tr.appendChild(d)};
function row(table,vals,tag="td"){const tr=document.createElement("tr");vals.forEach(x=>td(tr,x,tag));table.appendChild(tr);}
function render(){
 const zones=[el("zone1").value,el("zone2").value,el("zone3").value].filter(Boolean);
 el("error").textContent="";el("conversion").replaceChildren();el("results").replaceChildren();el("status").textContent="";
 try{
  if(new Set(zones).size!==zones.length)throw new Error(text("Select different cities.","異なる都市を選択してください。"));
  const day=el("day").value,time=el("time").value;
  if(!day||!time)throw new Error(text("Choose a date and time.","日時を指定してください。"));
  const list=candidates(day,zones), instant=new Date(day+"T"+time+":00Z");
  row(el("conversion"),[text("City","都市"),text("Local date","現地日付"),text("Local time","現地時刻"),text("Weekday","曜日")],"th");
  for(const z of zones){const p=localParts(instant,z);row(el("conversion"),[name(z),p.date,p.time,p.weekday]);}
  el("status").textContent=list.length?text(list.length+" possible 30-minute meeting starts on the selected UTC day.",list.length+"件の30分会議開始候補があります。"):text("No common weekday working-hour slot on this UTC date.","指定したUTC日には全都市の平日勤務時間が重なる候補がありません。");
  if(list.length){row(el("results"),["UTC",...zones.map(name)],"th");for(const c of list)row(el("results"),[c.utc,...c.locals.map(p=>p.date+" "+p.time)]);}
 }catch(e){el("error").textContent=e.message;}
}
el("planner").addEventListener("submit",e=>{e.preventDefault();render()});render();
})(typeof globalThis!=="undefined"?globalThis:this);
