import {validate,lod} from './asset.mjs';
import {surfaces} from './surfaces.mjs';
import {kit} from './kit.mjs';
import {body} from './body.mjs';
import {wings} from './wings.mjs';
import {cabin,access} from './cabin.mjs';
import {stage} from './stage.mjs';
import {lens} from './lens.mjs';
import {targets} from '../../apps/mechanical/src/parameters.mjs';
import {isVisible,bindTap} from '../../apps/explorer/src/selection.mjs';

export function assemble(T,groups,own){
  const k=kit(T,groups,own);
  body(k);wings(k,groups);cabin(k,groups);
  return k.rows;
}
export function connect(mode,rig,parts,ui,asset,settings){
  const {T,renderer,scene,camera,orbit}=rig;
  const resources=new Set(),own=x=>{resources.add(x);return x;};
  const original=renderer.render,draw=original.bind(renderer);
  const flight=mode==='simulate',explore=mode==='explore';
  const groups=ui.model?.parts??parts.groups,root=ui.model?.root??rig.body;
  const hud=document.createElement('style');
  let stageRoot,closed=false;
  const zoom=camera.zoom;
  function framing(value){
    if(!explore||camera.zoom===value)return;
    camera.zoom=value;
    camera.updateProjectionMatrix();
  }
  function dispose(){
    if(closed)return;
    closed=true;
    framing(zoom);
    renderer.render=original;
    stageRoot?.removeFromParent();
    hud.remove();
    for(const item of resources)item.dispose();
    resources.clear();
  }
  function fail(e){
    dispose();
    settings.status(e.message+' · Trở về Mk.II. Tải lại để thử lại.');
  }
  try{
    validate(asset,parts);
    const {mats,substitute}=surfaces(T,own);
    const sets=new Map(),links=new Set(),present=new Set(),editable=new Set();
    for(const id of Object.keys(targets))editable.add(groups.get(id)[0]);
    const rows=assemble(T,groups,own);
    for(const row of rows){
      const key=row.type+'/'+row.mat;
      if(!sets.has(key))sets.set(key,{rows:[],mat:row.mat});
      sets.get(key).rows.push(row);
      links.add(row.link);
      const station=row.id.match(/\.jet\.s([0-9p]+)\./);
      if(station)row.phase=Number(station[1].replace('p','.'))*.31;
    }
    const world=stage(T,own,mats);
    stageRoot=world.root;
    for(const set of sets.values()){
      set.mesh=own(new T.InstancedMesh(set.rows[0].geometry,mats[set.mat],set.rows.length));
      set.mesh.frustumCulled=false;
      stageRoot.add(set.mesh);
    }
    const jets=rows.filter(r=>r.flag==='power');
    const heat=own(new T.InstancedMesh(own(new T.ConeGeometry(1,1,8)),
      own(new T.MeshBasicMaterial({color:0xff8546,transparent:true,opacity:.26,blending:T.AdditiveBlending,
        depthWrite:false})),jets.length));
    heat.frustumCulled=false;
    stageRoot.add(heat);
    const heatLocal=new T.Matrix4(),heatScale=new T.Vector3();
    const originals=[];
    root.traverse(m=>{if(m.isMesh&&!m.userData.plume)originals.push(m);});
    if(explore)for(const m of scene.children)if(m.isInstancedMesh)originals.push(m);
    const skyline=flight?scene.children.filter(m=>m.isMesh&&(
      m.geometry.parameters?.radius===900||m.material.vertexColors&&m.material.fog===false)):[];
    const nightFloor=own(new T.MeshStandardMaterial({color:0x111d2a,roughness:.71}));
    const lights=scene.children.filter(m=>m.isLight);
    const backdrop=scene.children.filter(m=>m.type==='GridHelper'||m.isMesh&&m.geometry.type==='PlaneGeometry');
    const accessMesh=rows.find(r=>r.space==='access').link;
    const M=new T.Matrix4(),stair=new T.Matrix4(),lag=new T.Matrix4();
    const scope=new T.Vector3(),center=new T.Vector3();
    document.head.append(hud);
    const api={rig,ui,rows,level:0,drawn:0,dispose,before,refresh,hit};
    const ray=new T.Raycaster(),batches=new Map();
    for(const set of sets.values()){
      set.instances=[];
      batches.set(set.mesh,set.instances);
    }
    function hit(ndc,base){
      if(closed||flight||o.finish==='base'||renderer.clippingPlanes.length||
         explore&&(ui.section()||ui.assembly.state().amount>0))return base;
      ray.setFromCamera(ndc,camera);
      ray.near=camera.near;ray.far=camera.far;
      const candidates=[...batches.keys()].filter(m=>m.visible);
      for(const m of candidates)m.boundingSphere=null;
      const h=ray.intersectObjects(candidates,false)[0];
      if(!h||base&&base.distance<=h.distance)return base;
      const row=batches.get(h.object)[h.instanceId];
      return {...h,object:row.link,id:explore?ui.selection.adapter.getPartId(row.link):row.id};
    }
    if(ui.model)bindTap(renderer.domElement,ndc=>{
      if(closed||o.finish==='base'||renderer.clippingPlanes.length)return;
      ray.setFromCamera(ndc,camera);
      const base=ray.intersectObjects([...ui.model.ids.keys()].filter(m=>m.visible),false)[0];
      const selected=hit(ndc,base);
      if(selected&&selected!==base)ui.choose(selected.id);
    });
    let o,post;
    function before(){
      if(!explore||closed)return;
      present.clear();
      for(const m of links)if(isVisible(m,root)&&m.material.opacity>=.95)present.add(m);
    }
    function refresh(){
      if(closed)return;
      o=settings.options();
      settings.status();
      hud.textContent=flight&&o.finish!=='base'?
        '#stage[data-view=cockpit] .canopy{box-shadow:inset 0 -23px 0 #15262e,inset 0 -26px 0 #af8959}'+
        (!o.hud?'#stage[data-view=cockpit] :is(.hud,.compass,#hudStatus,#route){visibility:hidden}':''):'';
      before();
      renderer.render(scene,camera);
    }
    function update(level,sample,cockpit){
      const deployed=access(T,accessMesh,stair);
      const airborne=sample&&sample.position[1]>.01&&o.motion&&!o.still;
      api.drawn=0;
      for(const {mesh,rows,mat,instances} of sets.values()){
        mesh.material=mats[o.finish]??mats[mat];
        mesh.castShadow=mesh.receiveShadow=level>0&&o.shadow;
        mesh.count=0;
        if(!cockpit)for(const r of rows){
          if(r.level>level||(!flight&&(explore?!present.has(r.link):!r.link.visible)))continue;
          if(r.flag==='wear'&&!o.wear||r.flag==='power'&&!airborne)continue;
          if(r.space==='access'&&(!deployed||o.platform!==(r.flag==='platform')))continue;
          M.copy(r.space==='access'?stair:r.owner.matrixWorld);
          if(airborne&&r.phase!==undefined){
            const weight=Math.min(1,sample.position[1]/3);
            M.multiply(lag.makeRotationX(.009*weight*Math.sin(sample.time*4-r.phase)));
          }
          instances[mesh.count]=r;
          mesh.setMatrixAt(mesh.count++,M.multiply(r.local));
        }
        mesh.visible=mesh.count>0;
        if(mesh.visible)mesh.instanceMatrix.needsUpdate=true;
        api.drawn+=mesh.count;
      }
      heat.visible=!!airborne&&!cockpit&&level>0;
      if(heat.visible){
        const power=Math.min(1,sample.position[1])*(.32+.45*sample.sweep);
        jets.forEach((jet,i)=>{
          const length=power*(1+.13*Math.sin(13*sample.time-i*1.7));
          M.copy(jet.owner.matrixWorld);
          heatLocal.makeRotationX(-Math.PI/2).scale(heatScale.set(.075,length,.029));
          const e=jet.local.elements;
          heatLocal.setPosition(e[12],e[13],e[14]-length*.5);
          heat.setMatrixAt(i,M.multiply(heatLocal));
        });
        heat.instanceMatrix.needsUpdate=true;
      }
      return world.update(o,sample,deployed?scope.setFromMatrixPosition(stair):null,level);
    }
    function render(){
      const sample=flight?window.flightSample:null;
      const view=document.getElementById('view')?.value;
      const measure=explore&&(ui.section()||!document.getElementById('ruler').hidden||ui.assembly.state().amount>0);
      const base=o.finish==='base'||measure||renderer.clippingPlanes.length;
      // The C0 fitter has no knowledge of the extended steps.
      framing(!base&&explore&&rig.pose==='boarding'&&view==='front'?zoom*.84:zoom);
      if(base)return draw(scene,camera);
      scene.updateMatrixWorld(true);
      const level=api.level=lod(o.level,mode,renderer.domElement.clientWidth);
      const env=update(level,sample,flight&&view==='cockpit');
      const restore=[];
      function set(obj,key,value){
        if(obj[key]===value)return;
        const old=obj[key];
        restore.push(()=>{obj[key]=old;});
        obj[key]=value;
      }
      try{
        for(const [key,value] of Object.entries(env))set(scene,key,value);
        if(flight&&['studio','night','hangar'].includes(o.scene)){
          for(const mesh of skyline)set(mesh,'visible',false);
          set(rig.floor,'material',nightFloor);
        }
        for(const light of lights)set(light,'visible',false);
        for(const obj of backdrop){
          const patch=obj.material?.transparent;
          if(o.finish==='ink'||obj.type==='GridHelper'||patch&&!o.shadow)set(obj,'visible',false);
          else if(!patch)set(obj,'receiveShadow',o.shadow);
        }
        const shadow=o.shadow&&level>0&&o.finish!=='ink';
        set(renderer.shadowMap,'enabled',shadow);
        for(const m of originals)if(m.visible){
          set(m,'material',substitute(m.material,o.finish,editable.has(m)));
          if(shadow){set(m,'castShadow',true);set(m,'receiveShadow',true);}
        }
        if(sample&&o.still&&view==='cinematic'){
          const p=camera.position.clone(),q=camera.quaternion.clone();
          restore.push(()=>{camera.position.copy(p);camera.quaternion.copy(q);camera.updateMatrixWorld();});
          center.fromArray(sample.position);center.y+=4;
          const distance=camera.position.distanceTo(center);
          camera.position.set(.76,.32,.61).normalize().multiplyScalar(distance).add(center);
          camera.lookAt(center);
        }
        scene.add(stageRoot);
        if((o.focus||o.glow)&&o.finish==='paint'&&level>0&&
           !renderer.getRenderTarget()&&renderer.extensions.has('EXT_color_buffer_float')){
          post??=lens(T,own);
          post(renderer,draw,scene,camera,o,sample?
            camera.position.distanceTo(center.fromArray(sample.position).add(new T.Vector3(0,4,0))):
            camera.position.distanceTo(orbit.target));
        }else draw(scene,camera);
      }finally{
        stageRoot.removeFromParent();
        for(let i=restore.length-1;i>=0;i--)restore[i]();
      }
    }
    renderer.render=(s,c)=>{
      if(s!==scene||c!==camera)return draw(s,c);
      try{render();}catch(e){fail(e);draw(s,c);}
    };
    refresh();
    return api;
  }catch(e){fail(e);return null;}
}
