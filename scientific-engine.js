/* R4: deterministic scientific helpers; no network or personal data. */
(function(root){
'use strict';
const DAY=86400000,R=6371000,rad=n=>n*Math.PI/180;
function parseDay(s){
 if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))return null;
 const n=Date.parse(s+'T00:00:00Z');
 return Number.isFinite(n)&&new Date(n).toISOString().slice(0,10)===s?n:null;
}
const key=n=>new Date(n).toISOString().slice(0,10);
function localDay(now=new Date()){
 const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
 const get=k=>p.find(x=>x.type===k).value;
 return get('year')+'-'+get('month')+'-'+get('day');
}
const nonnegative=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0;
function series(d){
 const m=new Map();if(!Array.isArray(d?.time)||!Array.isArray(d?.precipitation_sum))return m;
 for(let i=0;i<d.time.length;i++){
  const t=parseDay(d.time[i]);if(t===null)continue;
  const v=d.precipitation_sum[i];m.set(t,m.has(t)||!nonnegative(v)?null:v);
 }
 return m;
}
function windowSum(m,end){
 let sum=0,count=0;
 for(let i=0;i<90;i++){const v=m.get(end-i*DAY);if(nonnegative(v)){sum+=v;count++;}}
 return {sum,count};
}
function rainfallRatio(current,history,today=localDay()){
 const t=parseDay(today);if(t===null)throw new Error('invalid-date');
 const end=t-DAY,cur=windowSum(series(current),end),hist=series(history);
 const md=key(end).slice(5),normals=[];
 for(let year=1991;year<=2020;year++){
  let anchor=parseDay(year+'-'+md);
  if(anchor===null&&md==='02-29')anchor=parseDay(year+'-02-28');
  if(anchor===null||anchor-89*DAY<parseDay('1991-01-01')||anchor>parseDay('2020-12-31'))continue;
  const v=windowSum(hist,anchor);if(v.count===90)normals.push(v.sum);
 }
 const info={from:key(end-89*DAY),to:key(end),validDays:cur.count,expectedDays:90,baselineYears:normals.length};
 if(cur.count!==90)return {...info,ok:false,reason:'incomplete-current'};
 if(normals.length<24)return {...info,ok:false,reason:'incomplete-baseline'};
 const normal=normals.reduce((a,b)=>a+b,0)/normals.length;
 if(!Number.isFinite(normal)||normal<=0)return {...info,ok:false,reason:'zero-normal'};
 const pct=cur.sum/normal*100;
 return {...info,ok:true,curSum:cur.sum,normal,pct:Math.round(pct),anomalyPct:pct-100};
}
function completeValues(values,n=7,positive=false){
 if(!Array.isArray(values)||values.length<n||!Number.isInteger(n)||n<1)return null;
 const a=values.slice(0,n);for(let i=0;i<n;i++)if(!Number.isFinite(a[i])||(positive&&a[i]<0))return null;return a;
}
function completeSum(values,n=7){const a=completeValues(values,n,true);return a?a.reduce((s,v)=>s+v,0):null;}
function temperatureRange(values,kind,n=7){const a=completeValues(values,n);return a?(kind==='min'?Math.min(...a):Math.max(...a)):null;}
function waterEstimate(et0,rain,kc,n=7){
 const e=completeSum(et0,n),p=completeSum(rain,n);
 if(e===null||p===null||!nonnegative(kc))return null;
 const etc=e*kc,deficit=Math.max(0,etc-p);
 return {etc,precipitation:p,deficit,firstETc:et0[0]*kc,m3PerHa:deficit*10};
}
function coord(p){return Array.isArray(p)&&p.length>=2&&Number.isFinite(p[0])&&Number.isFinite(p[1])&&Math.abs(p[0])<=180&&Math.abs(p[1])<=90;}
function ring(r){
 if(!Array.isArray(r)||r.length<4||r.length>20000||!r.every(coord)||r[0][0]!==r.at(-1)[0]||r[0][1]!==r.at(-1)[1])throw new Error('invalid-ring');
 return r;
}
function polygons(g){
 const a=g?.type==='Polygon'?[g.coordinates]:g?.type==='MultiPolygon'?g.coordinates:null;
 if(!Array.isArray(a)||!a.length)throw new Error('invalid-geometry');
 let total=0;
 for(const p of a){if(!Array.isArray(p)||!p.length)throw new Error('invalid-polygon');for(const r of p){ring(r);total+=r.length;if(total>50000)throw new Error('geometry-too-large');}}
 return a;
}
function bounds(g){
 let minLon=180,maxLon=-180,minLat=90,maxLat=-90;
 for(const p of polygons(g))for(const r of p)for(const [x,y] of r){minLon=Math.min(minLon,x);maxLon=Math.max(maxLon,x);minLat=Math.min(minLat,y);maxLat=Math.max(maxLat,y);}
 if(maxLon-minLon>180)throw new Error('antimeridian-unsupported');
 return {minLon,maxLon,minLat,maxLat};
}
function inRing(p,r){
 let inside=false;const [x,y]=p;
 for(let i=0,j=r.length-2;i<r.length-1;j=i++){
  const [a,b]=r[i],[c,d]=r[j];
  const cross=(x-a)*(d-b)-(y-b)*(c-a);
  if(Math.abs(cross)<1e-12&&x>=Math.min(a,c)&&x<=Math.max(a,c)&&y>=Math.min(b,d)&&y<=Math.max(b,d))return 0;
  if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside;
 }
 return inside?1:-1;
}
function insidePolys(p,ps){return ps.some(poly=>inRing(p,poly[0])===1&&poly.slice(1).every(r=>inRing(p,r)===-1));}
function contains(g,p){if(!coord(p))return false;bounds(g);return insidePolys(p,polygons(g));}
function sample(g,lat,lon){
 if(!g)return coord([lon,lat])?[[lat,lon]]:[];
 try{
  const b=bounds(g),ps=polygons(g),out=[];
  const add=(x,y)=>{if(insidePolys([x,y],ps)&&!out.some(p=>distance([p[1],p[0]],[x,y])<250))out.push([y,x]);};
  add(lon,lat);
  // Finite deterministic interior candidates; never call these raster-cell averages.
  for(const q of [0.5,0.2,0.8,0.1,0.9,0.35,0.65])for(const w of [0.5,0.2,0.8,0.1,0.9,0.35,0.65]){
   if(out.length>=3)return out;
   add(b.minLon+(b.maxLon-b.minLon)*q,b.minLat+(b.maxLat-b.minLat)*w);
  }
  return out;
 }catch{return [];}
}
function distance(a,b){
 if(!coord(a)||!coord(b))throw new Error('invalid-coordinate');
 const v=Math.sin(rad(b[1]-a[1])/2)**2+Math.cos(rad(a[1]))*Math.cos(rad(b[1]))*Math.sin(rad(b[0]-a[0])/2)**2;
 return 2*R*Math.asin(Math.sqrt(Math.max(0,Math.min(1,v))));
}
function orient(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);}
function intersects(a,b,c,d){
 if(Math.max(a[0],b[0])<Math.min(c[0],d[0])||Math.max(c[0],d[0])<Math.min(a[0],b[0])||Math.max(a[1],b[1])<Math.min(c[1],d[1])||Math.max(c[1],d[1])<Math.min(a[1],b[1]))return false;
 return orient(a,b,c)*orient(a,b,d)<=0&&orient(c,d,a)*orient(c,d,b)<=0;
}
function measurementArea(points){
 if(!Array.isArray(points)||points.length<3||points.length>500||!points.every(coord))return null;
 const p=points.slice();if(p[0][0]===p.at(-1)[0]&&p[0][1]===p.at(-1)[1])p.pop();
 const n=p.length;if(n<3)return null;
 if(Math.max(...p.map(v=>v[0]))-Math.min(...p.map(v=>v[0]))>180)return null;
 for(let i=0;i<n;i++){
  const a=p[i],b=p[(i+1)%n];if(a[0]===b[0]&&a[1]===b[1])return null;
  for(let j=i+1;j<n;j++){if(j===i+1||(i===0&&j===n-1))continue;if(intersects(a,b,p[j],p[(j+1)%n]))return null;}
 }
 let s=0;for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n];s+=rad(b[0]-a[0])*(Math.sin(rad(a[1]))+Math.sin(rad(b[1])));}
 const area=Math.abs(s)*R*R/2;return area>0?area:null;
}
function toMercator(p){if(!coord(p)||Math.abs(p[1])>85.05112878)throw new Error('outside-mercator');return [6378137*rad(p[0]),6378137*Math.log(Math.tan(Math.PI/4+rad(p[1])/2))];}
function fromMercator(p){if(!Array.isArray(p)||!Number.isFinite(p[0])||!Number.isFinite(p[1])||Math.max(Math.abs(p[0]),Math.abs(p[1]))>20037508.35)throw new Error('outside-mercator');return [p[0]/6378137*180/Math.PI,(2*Math.atan(Math.exp(p[1]/6378137))-Math.PI/2)*180/Math.PI];}
const soilFactors=Object.freeze({ph:10,clay:10,sand:10,silt:10,soc:10,nitrogen:100,cec:10});
function soilValue(raw,property){
 if(!nonnegative(raw)||!Object.hasOwn(soilFactors,property))return null;
 const v=raw/soilFactors[property];
 if(property==='ph'&&(v<=0||v>14))return null;
 if(['clay','sand','silt'].includes(property)&&v>100)return null;
 return v;
}
const api={localDay,rainfallRatio,completeValues,completeSum,temperatureRange,waterEstimate,bounds,contains,sample,distance,measurementArea,toMercator,fromMercator,soilValue};
if(typeof module==='object'&&module.exports)module.exports=api;else root.TarimsalScience=Object.freeze(api);
})(globalThis);
