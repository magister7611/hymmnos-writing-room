import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Garu} from 'garu-ko/node';
import {generateLocal} from '../src/engine/generate.js';
const garu=await Garu.load();
const emotion={enabled:true,intensity:'Rrha',feeling:'ki',wish:'ra'};
const run=(text,extra={})=>generateLocal({text,style:'words',scope:'standard',format:'lyrics',emotionScope:'first',emotion,...extra},s=>garu.analyze(s)).lines;
test('word order, repeated lyrics and prefix placement',()=>{
 const text='빛과 꽃\n빛과 꽃';
 assert.deepEqual(run(text).map(l=>l.text),['Rrha ki ra shen frawr.','shen frawr.']);
 assert.equal(run(text,{emotionScope:'each'})[1].text,'Rrha ki ra shen frawr.');
 assert.equal(run('빛',{emotion:{...emotion,enabled:false}})[0].text,'shen.');
});
test('unmapped words never yield a bare prefix',()=>{
 const [line]=generateLocal({text:'미등록어',style:'words',scope:'standard',format:'sentence',emotion},()=>({tokens:[{text:'미등록어',pos:'NNP'}]})).lines;
 assert.equal(line.text,'');assert.deepEqual(line.unresolved,['미등록어']);
});
test('real Garu separates particles, negation and unsupported auxiliaries',()=>{
 const emotion={enabled:true,intensity:'Was',feeling:'granme',wish:'ra'};
 const [plain,negative,wish]=run('너를 지킨다\n너를 지키지 않는다\n너를 지키고 싶다',{emotion});
 assert.equal(plain.text,'Was granme ra yor khal.');
 assert.equal(negative.text,'yor khal na.');
 assert.deepEqual(wish.unresolved,['싶']);
});
test('a missing lyric stays in position between repeated words and the next line',()=>{
 const lines=run('빛 빛\n퐁듀\n꽃',{emotionScope:'each'});
 assert.deepEqual(lines.map(l=>l.text),['Rrha ki ra shen shen.','','Rrha ki ra frawr.']);
 assert.deepEqual(lines[1].unresolved,['퐁듀']);
});
