const {run,origin,ready}=require('../../apps/suite/tools/browser.cjs');
const fs=require('node:fs');
run(async b=>{
  const p=await b.newPage();
  await p.goto(origin+'/cinematic/#explore');
  const f=await ready(p,'explore');
  const jpeg=await f.evaluate(async()=>{
    const {T,renderer,scene:source}=cinematic.rig;
    const {surfaces,finishes}=await import(new URL('./src/surfaces.mjs',location.href));
    const owned=[],keep=x=>{owned.push(x);return x;};
    const {mats}=surfaces(T,keep);
    const scene=new T.Scene(),camera=new T.OrthographicCamera(-4,4,2,-2,.1,20);
    scene.background=new T.Color(0x263b49);
    scene.environment=source.environment;
    scene.environmentIntensity=.52;
    camera.position.z=6;
    const key=new T.DirectionalLight(0xffe6c9,2.2);
    key.position.set(6,11,5);
    scene.add(key);
    const sphere=keep(new T.SphereGeometry(.36,48,28));
    const names=Object.keys(finishes);
    names.forEach((name,i)=>{
      const mesh=new T.Mesh(sphere,mats[name]);
      mesh.position.set((i%7-3)*1.12,1.18-2*Math.floor(i/7),0);
      scene.add(mesh);
    });
    renderer.setSize(896,448,false);
    renderer.render(scene,camera);
    const canvas=document.createElement('canvas');
    canvas.width=896;canvas.height=448;
    const ctx=canvas.getContext('2d');
    ctx.drawImage(renderer.domElement,0,0,896,448);
    ctx.font='16px monospace';ctx.fillStyle='#d6e3df';ctx.textAlign='center';
    names.forEach((name,i)=>ctx.fillText(name,448+(i%7-3)*125.44,171+Math.floor(i/7)*224));
    for(const r of owned)r.dispose();
    return canvas.toDataURL('image/jpeg',.9).split(',')[1];
  });
  fs.writeFileSync(process.argv[3],Buffer.from(jpeg,'base64'),{flag:'wx'});
}).catch(e=>{console.error(e);process.exitCode=1;});
