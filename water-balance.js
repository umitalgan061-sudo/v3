/* R8-F: explicit-input root-zone water accounting scenario, not a prescription.
 * FAO-56 concepts (ETc, TAW, depletion); simplified daily bucket, no Ks feedback. */
(function(root){
'use strict';
function simulate(daily,parameters){
 const {rootDepthM,availableWaterMmPerM,initialFraction,effectiveRainFraction,efficiency,allowableDepletionFraction,kc}=parameters||{};
 const positive=(v,max)=>Number.isFinite(v)&&v>0&&v<=max, fraction=v=>Number.isFinite(v)&&v>=0&&v<=1;
 if(!positive(rootDepthM,5)||!positive(availableWaterMmPerM,600)||!fraction(initialFraction)||!fraction(effectiveRainFraction)||!positive(efficiency,1)||!positive(allowableDepletionFraction,1)||!positive(kc,3))return {ok:false,reason:'invalid-parameters'};
 const time=daily?.time,et=daily?.et0_fao_evapotranspiration,rain=daily?.precipitation_sum;
 if(!Array.isArray(time)||time.length!==7||!Array.isArray(et)||et.length!==7||!Array.isArray(rain)||rain.length!==7)return {ok:false,reason:'incomplete-weather'};
 const first=Date.parse(time[0]+'T00:00:00Z');
 for(let i=0;i<7;i++)if(!Number.isFinite(first)||new Date(first+i*86400000).toISOString().slice(0,10)!==time[i]||!Number.isFinite(et[i])||et[i]<0||!Number.isFinite(rain[i])||rain[i]<0)return {ok:false,reason:'incomplete-weather'};
 const taw=rootDepthM*availableWaterMmPerM,threshold=taw*(1-allowableDepletionFraction),initial=taw*initialFraction;
 let storage=initial;
 const days=[];
 for(let i=0;i<7;i++){
  const start=storage, effectiveRain=rain[i]*effectiveRainFraction, potentialET=et[i]*kc;
  const overflow=Math.max(0,start+effectiveRain-taw);
  const available=Math.min(taw,start+effectiveRain),actualET=Math.min(available,potentialET);
  storage=available-actualET;
  const deficitBeforeIrrigation=taw-storage;
  // End-of-day refill assumption, not an automatic recommendation or controller.
  const net=storage<threshold?taw-storage:0,gross=net/efficiency;
  storage+=net;
  days.push({date:time[i],startStorageMm:start,effectiveRainMm:effectiveRain,potentialETMm:potentialET,actualETMm:actualET,unmetPotentialETMm:potentialET-actualET,overflowMm:overflow,deficitBeforeIrrigationMm:deficitBeforeIrrigation,netIrrigationMm:net,grossIrrigationMm:gross,endStorageMm:storage});
 }
 const totals=Object.fromEntries(['effectiveRainMm','potentialETMm','actualETMm','unmetPotentialETMm','overflowMm','netIrrigationMm','grossIrrigationMm'].map(k=>[k,days.reduce((n,d)=>n+d[k],0)]));
 return {ok:true,method:'daily-root-zone-bucket',methodVersion:'1',parameters:{...parameters},tawMm:taw,thresholdMm:threshold,initialStorageMm:initial,endStorageMm:storage,days,totals,limitations:['User-supplied parameters, constant Kc, end-of-day refill to field capacity.','No measured moisture, capillary rise, runoff timing, salinity or stress coefficient; not a field irrigation prescription.']};
}
const api={simulate};if(typeof module==='object'&&module.exports)module.exports=api;else root.TarimsalWater=Object.freeze(api);
})(globalThis);
