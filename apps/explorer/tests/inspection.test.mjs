import test from 'node:test';
import assert from 'node:assert/strict';
import {SEED_PARTS, validateCatalog, filterParts, measure} from '../src/inspection.mjs';
test('seed IDs are unique',()=>assert.equal(validateCatalog(SEED_PARTS),true));
test('rejects malformed and duplicate rows',()=>{
  assert.throws(()=>validateCatalog([SEED_PARTS[0],SEED_PARTS[0]]),/Duplicate/);
  assert.throws(()=>validateCatalog([{id:'a',label:'a',layer:'L4'}]));
});
test('Vietnamese search and layer filtering',()=>{
  assert.deepEqual(filterParts(SEED_PARTS,{query:'co chan',layers:['L1']}).map(p=>p.id),['mechanical.ankle']);
  assert.deepEqual(filterParts(SEED_PARTS,{query:'co chan',layers:['L0']}),[]);
});
test('3-4-5 distance, delta, zero and invalid points',()=>{
  assert.deepEqual(measure([0,0,0],[3,4,0]),{unit:'m',delta:[3,4,0],distance:5});
  assert.equal(measure([3,4,5],[3,4,5]).distance,0);
  assert.throws(()=>measure([0,0,NaN],[1,1,1]));
});
