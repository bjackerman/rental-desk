export type Area = {id:string; kind:'include'|'exclude'; south:number; north:number; west:number; east:number};
export function validArea(a:unknown):a is Area {
 const b=a as Area;
 return !!b && typeof b.id==='string' && ['include','exclude'].includes(b.kind) &&
 [b.south,b.north,b.west,b.east].every(Number.isFinite) && b.south>=-90 && b.north<=90 &&
 b.west>=-180 && b.east<=180 && b.south<b.north && b.west<b.east;
}
export function makeArea(id:string,kind:Area['kind'],a:[number,number],b:[number,number]):Area {
 const box={id,kind,south:Math.min(a[0],b[0]),north:Math.max(a[0],b[0]),west:Math.min(a[1],b[1]),east:Math.max(a[1],b[1])};
 if(!validArea(box))throw Error('Choose two different opposite corners to create an area.');
 return box;
}
export function matchesAreas(point:{lat?:number|null;lng?:number|null},areas:Area[]) {
 if(!areas.length)return true;
 const {lat,lng}=point;
 if(!Number.isFinite(lat)||!Number.isFinite(lng))return false;
 const inside=(a:Area)=>lat!>=a.south&&lat!<=a.north&&lng!>=a.west&&lng!<=a.east;
 const included=areas.filter(a=>a.kind==='include');
 return (!included.length||included.some(inside))&&!areas.some(a=>a.kind==='exclude'&&inside(a));
}
