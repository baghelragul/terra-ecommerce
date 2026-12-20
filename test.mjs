import assert from 'node:assert/strict'
import {selectItems,totals} from './store.mjs'
assert.deepEqual(totals({1:2,2:1}),[3,6297])
assert.deepEqual(totals({}),[0,0])
assert.equal(selectItems('SORA','Lighting','Featured',null).length,1)
assert.equal(selectItems('','Vases','Lowest price',null)[0][0],6)
assert.equal(selectItems('','All','Highest price',[1,7])[0][0],7)
assert.equal(selectItems('','All','Featured',[]).length,0)
console.log('6 checks passed')
