import {bearing,turn} from './kit.mjs';

export function wings({at},groups){
  for(const [side,s] of [['left',-1],['right',1]]){
    for(const [section,r] of [['inner',.225],['outer',.192],['tip',.103]]){
      const root='wing.'+side+'.'+section+'.';
      const {put,strut}=at(root+'l2.dorsal-plate');
      const z=section==='tip'?.115:0;
      put('socket','disc','core',[0,0,z],[2*r,2.46*r,2*r]);
      for(const face of [-1,1]){
        put('hub'+face,'disc','nickel',[0,face*1.25*r,z],[1.75*r,.17*r,1.75*r]);
        put('washer'+face,'disc','core',[0,face*1.36*r,z],[1.41*r,.08*r,1.41*r]);
        put('index'+face,'ring','stripe',[0,face*1.42*r,z],[1.36*r,1.36*r,1.36*r],[turn,0,0],1);
        put('pivot'+face,'pin','cast',[0,face*1.42*r,z],[.76*r,.16*r,.76*r],[],1);
      }
      bearing(put,'forward',[0,0,z+.94*r],r*.74);
      strut('conduit','rubber',[s*r*.8,0,z+.33*r],[s*r*2,0,z+.95*r],r*.13,1);
      const plates=groups.get(root+'l2.dorsal-plate');
      for(const m of plates){
        m.geometry.computeBoundingBox();
        const {min,max}=m.geometry.boundingBox,w=max.x-min.x,h=max.y,d=max.z-min.z;
        const p=at(root+'l2.dorsal-plate','mesh',m).put;
        const name='bay-'+Math.round(Math.abs(m.position.x)*1000);
        p(name,'plate','slate',[s*w*.14,h,-.052],[w*.65,.027,d*.51]);
        p(name+'-lip','plate','nickel',[0,0,d*.483],[w*.935,.055,.074],[],1);
        p(name+'-mark','block','stripe',[s*w*.14,h+.016,.125*d],[w*.52,.009,.023],[],1);
        for(const k of [-1,1])for(const t of [-1,1])
          p(name+'-fastener'+k+t,'pin','nickel',[(s*.14+.217*k)*w,h+.019,-.052+t*d*.165],[.025,.016,.025],[],2);
      }
      for(const m of groups.get(root+'l2.ventral-plate')){
        m.geometry.computeBoundingBox();
        const {min,max}=m.geometry.boundingBox,w=max.x-min.x,d=max.z-min.z;
        const a=at(root+'l2.ventral-plate','mesh',m);
        const name='rib-'+Math.round(Math.abs(m.position.x)*1000);
        a.strut(name,'cast',[-w*.12,min.y,-.26*d],[w*.36,min.y,.24*d],.022,1);
        a.strut(name+'-line','copper',[w*.21,min.y,-.22*d],[w*.21,min.y,.22*d],.013,2);
      }
    }
  }
  for(const [id,[m]] of groups){
    if(!/\.l2\.(jet-feather|covert)$/.test(id))continue;
    m.geometry.computeBoundingBox();
    const {min,max}=m.geometry.boundingBox;
    const L=-min.z,W=max.x-min.x,tail=id.startsWith('tail.'),short=id.endsWith('.covert');
    const s=id.includes('.right.')?1:id.includes('.left.')?-1:0;
    const {put,strut}=at(id,'mesh');
    const y=tail?.077:.041;
    strut('spar','cast',[0,-y,-L*.094],[s*W*.126,-y,-L*.736],.019,1);
    put('spine','plate',short?'slate':'carbon',[s*W*.052,y,-L*.395],[W*.135,.027,L*.59],
      [0,-s*.135*W/L,0],1);
    put('flash','block','stripe',[s*W*.093,y+.016,-L*.569],[W*.14,.012,.028],[0,-s*.26,0],1);
    for(let j=0;j<6;j++){
      const t=.18+j*.057;
      put('rib'+j,'plate',j===0?'copper':'cast',[s*W*.022,-y-.01,-L*t],[W*.35,.012,.037],
        [0,-s*.46,0],2);
      for(const k of [-1,1])put('rivet'+k+j,'pin','nickel',[(s*.036+.043*k)*W,y+.018,-L*t],
        [.017,.01,.017],[],3);
    }
    if(short)continue;
    put('port','plate','core',[s*.219*W,0,-L*.91],[W*.318,.108,.128]);
    put('ceramic','plate','copper',[s*.219*W,0,-L*.91-.061],[W*.269,.083,.036],[],1);
    put('exit','plate','carbon',[s*.219*W,0,-L*.91-.079],[W*.236,.058,.023],[],1);
    put('power','plate','cyan',[s*.219*W,0,-L*.91-.092],[W*.186,.024,.009],[],1,'power');
  }
}
