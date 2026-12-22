import test from 'node:test';
import assert from 'node:assert/strict';
import {loadBaseline,three as T} from '../tools/baseline.mjs';
import {createModel} from '../src/model.mjs';

test('original fit contains the visible rig across 8 poses, 3 camera angles and 2 aspect ratios',()=>{
  const rig=loadBaseline(),point=new T.Vector3(),vp=new T.Matrix4(),project=new T.Matrix4();
  for (const pose of Object.keys(rig.poses)) {
    rig.bake(pose);
    for (const aspect of [1440/900,390/844]) for(const view of ['front','rear','top']) {
      const camera=rig.cameraFor(view,aspect);
      vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
      let count=0;
      rig.body.traverseVisible(m=>{
        if(!m.isMesh||m.userData.plume) return;
        project.multiplyMatrices(vp,m.matrixWorld);
        const attr=m.geometry.attributes.position;
        for(let i=0;i<attr.count;i++) {
          point.fromBufferAttribute(attr,i).applyMatrix4(project);
          if(!(Math.abs(point.x)<=1&&Math.abs(point.y)<=1&&Math.abs(point.z)<=1))
            assert.fail([pose,aspect,view,m.name,point.toArray()].join(' '));
        }
        count++;
      });
      assert.ok(count>0);
    }
  }
});

test('forward sampling and random seeking agree for all attached meshes',()=>{
  const scan=createModel(loadBaseline()),seek=createModel(loadBaseline());
  for(const [from,to] of [['spread','ground'],['ground','boarding'],['boarding','ground'],['ground','spread'],['spread','boarding']]) {
    for(let i=0;i<=4;i++) {
      scan.frame({},from,to,i/4,undefined,i>0);
      seek.frame({},from,to,i/4);
      for(const [id,list] of scan.parts) list.forEach((m,j)=>{
        const target=seek.parts.get(id)[j].matrixWorld.elements;
        assert.ok(m.matrixWorld.elements.every((v,k)=>Math.abs(v-target[k])<1e-9),id);
      });
    }
  }
  scan.dispose();
  seek.dispose();
});
