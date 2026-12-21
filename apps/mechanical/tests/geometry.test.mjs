import test from 'node:test';
import assert from 'node:assert/strict';
import {validateBox,fromCenterSize,compareBoxes} from '../src/geometry.mjs';
const a=fromCenterSize([0,0,0],[2,2,2]);
test('center to world box',()=>assert.deepEqual(a,{min:[-1,-1,-1],max:[1,1,1]}));
test('separated boxes yield Euclidean gap',()=>{
 const b=fromCenterSize([3,4,0],[2,2,2]);const r=compareBoxes(a,b);
 assert.equal(r.relation,'separated');assert.equal(r.boxGap,Math.sqrt(5));
});
test('face contacts and overlaps',()=>{
 assert.equal(compareBoxes(a,fromCenterSize([2,0,0],[2,2,2])).relation,'touching-within-tolerance');
 assert.equal(compareBoxes(a,fromCenterSize([1,0,0],[2,2,2])).relation,'overlap-candidate');
 assert.equal(compareBoxes(a,fromCenterSize([2.00001,0,0],[2,2,2]),.0001).relation,'touching-within-tolerance');
});
test('invalid geometry and tolerance rejected',()=>{
 assert.throws(()=>fromCenterSize([0,0,0],[0,1,1]));
 assert.throws(()=>validateBox({min:[NaN,0,0],max:[1,1,1]}));
 assert.throws(()=>compareBoxes(a,a,-1));
});
