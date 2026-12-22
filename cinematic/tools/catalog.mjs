import {loadBaseline} from '../../apps/mechanical/tools/baseline.mjs';
import {registry} from '../../shared/parts.mjs';
import {catalog} from '../src/asset.mjs';
const asset=catalog(registry(loadBaseline()));
console.log(JSON.stringify(asset).replaceAll('},{"id"', '},\n{"id"'));
