export function cabin({at},groups){
  const interior=at('body.waist.l3.unnamed-box-geometry');
  const P=interior.put;
  P('pan','plate','seat',[0,1.336,-.112],[.49,.122,.474],[.11,0,0]);
  P('pad','plate','seat',[0,1.66,-.342],[.401,.658,.143],[-.51,0,0]);
  P('rest','plate','rubber',[0,2.045,-.529],[.327,.23,.172],[-.42,0,0]);
  for(let j=0;j<6;j++)P('quilt'+j,'plate','seat',[0,1.492+j*.08,-.164-j*.045],
    [.37,.068,.054],[-.51,0,0],2);
  for(const s of [-1,1]){
    P('belt'+s,'plate','core',[s*.118,1.686,-.222],[.067,.66,.025],[-.55,0,s*.08]);
    P('adjuster'+s,'plate','nickel',[s*.126,1.773,-.252],[.085,.069,.032],[-.55,0,0],1);
    P('console'+s,'plate','core',[s*.354,1.68,.29],[.201,.279,.142],[-.45,-s*.32,0]);
    P('glass'+s,'plate','glass',[s*.332,1.714,.364],[.162,.178,.039],[-.45,-s*.32,0]);
    for(let j=0;j<5;j++)P('readout'+s+j,'block',j?'cyan':'stripe',
      [s*.314,1.665+j*.027,.409-j*.013],[.112-.013*j,.008,.012],[-.45,-s*.32,0],1);
    interior.strut('lever'+s,'nickel',[s*.353,1.4,.077],[s*.319,1.615,.034],.017,1);
    P('grip'+s,'ball','rubber',[s*.319,1.615,.034],[.071,.126,.079],[],1);
    P('lamp'+s,'disc','cyan',[s*.399,2.286,.21],[.063,.046,.063],[],1);
  }
  P('buckle','plate','copper',[0,1.42,.012],[.112,.086,.044]);
  const sill=at('body.waist.l2.door-sill','mesh');
  for(let j=-4;j<=4;j++)sill.put('ridge'+j,'block','rubber',[j*.096,.53,0],[.048,.11,.88],[],1);
  const id='cockpit.steps.l2.boarding-tread';
  const bottom=groups.get(id).find(m=>m.position.y<0);
  if(!bottom)throw Error('Thiếu bậc dưới');
  // Origin = upper leading edge. Local y scales with the measured height.
  const ladder=at(id,'access',bottom);
  for(let j=1;j<8;j++){
    const y=-j/8,z=j*.224;
    ladder.put('step'+j,'plate','cast',[0,y-.014,z],[.736,.028,.234]);
    ladder.put('nose'+j,'block','stripe',[0,y-.009,z+.114],[.66,.015,.017]);
    for(let k=-1;k<=1;k++)ladder.put('tread'+j+k,'block','rubber',[0,y,z+k*.053],
      [.646,.006,.021],[],1);
  }
  for(const s of [-1,1]){
    const x=s*.378;
    ladder.strut('stringer'+s,'core',[x,-.018,0],[x,-.985,1.73],.046);
    ladder.strut('rail'+s,'copper',[x,.428,0],[x,-.493,1.65],.023);
    for(const t of [0,.45,.89])ladder.strut('post'+s+t,'nickel',[x,-t-.017,1.79*t],[x,.428-t,1.79*t],.019);
  }
  ladder.put('deck','plate','slate',[0,-.042,1.08],[2.8,.084,2.16],[],0,'platform');
  for(const s of [-1,1])for(const z of [.18,1.94])
    ladder.put('column'+s+z,'disc','cast',[s*1.2,-.5,z],[.15,1,.15],[],0,'platform');
}

export function access(T,mesh,mat){
  const extension=Math.min(1,Math.max(0,(mesh.parent.position.z-.62)/.30));
  const lip=new T.Vector3(0,.5,.5).applyMatrix4(mesh.matrixWorld);
  const k=extension*extension*(3-2*extension);
  mat.makeScale(1,lip.y*k,k).setPosition(lip);
  return k>.001;
}
