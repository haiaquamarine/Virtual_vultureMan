// All parts are specified in local metres. Matrix columns contain full extents.
export function kit(T,groups,own){
  const rows=[],geometries={},ids=new Set();
  function bevel(){
    const shape=new T.Shape();
    shape.moveTo(-.33,-.46);
    for(const p of [[.33,-.46],[.46,-.33],[.46,.33],[.33,.46],[-.33,.46],[-.46,.33],[-.46,-.33]])shape.lineTo(...p);
    shape.closePath();
    return new T.ExtrudeGeometry(shape,{depth:.86,bevelThickness:.07,bevelSize:.04,bevelSegments:2,steps:1}).translate(0,0,-.43);
  }
  const constructors={
    plate:bevel,block:()=>new T.BoxGeometry(),disc:()=>new T.CylinderGeometry(.5,.5,1,24),
    pin:()=>new T.CylinderGeometry(.5,.5,1,6),tube:()=>new T.CylinderGeometry(.5,.5,1,10),
    ring:()=>new T.TorusGeometry(.45,.05,8,36),ball:()=>new T.SphereGeometry(.5,20,12),
    cone:()=>new T.ConeGeometry(.5,1,12)
  };
  const y=new T.Vector3(0,1,0);
  function at(id,space='joint',source){
    const meshes=groups.get(id);
    if(!meshes?.length)throw Error('Thiếu chi tiết '+id);
    const link=source??meshes[0];
    if(!meshes.includes(link))throw Error('Sai vùng chọn '+id);
    const owner=space==='joint'?link.parent:link;
    function put(name,type,mat,pos,size,rotation=[0,0,0],level=0,flag=''){
      const key=id+'/'+name;
      if(ids.has(key))throw Error('Trùng mảnh '+key);
      ids.add(key);
      const geometry=geometries[type]??=own(constructors[type]());
      const q=rotation.isQuaternion?rotation:new T.Quaternion().setFromEuler(new T.Euler(...rotation));
      const local=new T.Matrix4().compose(new T.Vector3(...pos),q,new T.Vector3(...size));
      const row={key,id,link,owner,space,geometry,type,mat,local,level,flag};
      rows.push(row);
      return row;
    }
    function strut(name,mat,a,b,r,level=0,flag=''){
      const v=new T.Vector3(...a),delta=new T.Vector3(...b).sub(v),length=delta.length();
      const center=v.addScaledVector(delta,.5);
      return put(name,'tube',mat,center.toArray(),[r*2,length,r*2],
        new T.Quaternion().setFromUnitVectors(y,delta.normalize()),level,flag);
    }
    return {put,strut};
  }
  return {at,rows};
}

export const turn=Math.PI/2;
export function bearing(put,key,c,r,side=0){
  const pos=(z,x=0,y=0)=>[c[0]+(side?z*side:x),c[1]+y,c[2]+(side?x:z)];
  const axis=side?[0,0,turn]:[turn,0,0];
  put(key+'-race','disc','core',pos(0),[2*r,.44*r,2*r],axis);
  put(key+'-cap','disc','cast',pos(.2*r),[1.64*r,.16*r,1.64*r],axis);
  put(key+'-seal','ring','copper',pos(.28*r),[1.85*r,1.85*r,1.1*r],side?[0,turn,0]:[],1);
  put(key+'-hex','pin','nickel',pos(.32*r),[.84*r,.26*r,.84*r],axis,1);
  put(key+'-key','pin','rubber',pos(.46*r),[.38*r,.04*r,.38*r],axis,2);
  for(let j=0;j<10;j++){
    const a=j*Math.PI/5;
    put(key+'-stud-'+j,'pin','nickel',pos(.29*r,.66*r*Math.cos(a),.66*r*Math.sin(a)),
      [.14*r,.10*r,.14*r],axis,2);
  }
}
