import {bearing,turn} from './kit.mjs';

export function body({at}){
  const head=at('head.tilt.l2.unnamed-buffer-geometry');
  const H=head.put;
  H('mask','plate','core',[0,.03,.407],[.606,.207,.218],[.16,0,0]);
  H('lens','plate','glass',[0,.021,.517],[.51,.103,.038]);
  H('scan','plate','ember',[0,.024,.54],[.408,.033,.015]);
  H('crown','plate','ivory',[0,.19,.053],[.46,.235,.51],[.52,0,0]);
  H('prow','plate','slate',[0,-.077,.437],[.19,.11,.24],[.44,0,0]);
  for(const s of [-1,1]){
    H('brow'+s,'plate','ivory',[.175*s,.115,.414],[.35,.089,.29],[.29,-.27*s,.24*s]);
    H('cheek'+s,'plate','slate',[.255*s,-.037,.231],[.13,.245,.46],[.53,-.32*s,-.28*s]);
    bearing(H,'ear'+s,[s*.30,.047,.115],.119,s);
    for(let j=0;j<4;j++)H('fin'+s+j,'block','carbon',[s*.323,.016+j*.029,.277],[.02,.013,.09],[.3,0,s*.22],2);
    H('optic'+s,'disc','cyan',[s*.224,.028,.542],[.033,.013,.033],[turn,0,0],1);
  }
  const neck=at('head.neck.l1.unnamed-cylinder-geometry');
  for(let j=0;j<7;j++) {
    const r=.35-.013*j;
    neck.put('gaiter'+j,'disc',j%2?'rubber':'cast',[0,.139+.044*j,.021+j*.012],[r,.046,r],[.25,0,0],j%2);
  }
  const chest=at('cockpit.hatch.l2.breastplate','mesh');
  const P=chest.put;
  P('rib','plate','slate',[0,-.338,.323],[.156,.415,.094],[-.58,0,0]);
  P('keel','plate','core',[0,-.709,.314],[.128,.519,.10],[.49,0,0]);
  P('beacon','plate','cyan',[0,-.373,.401],[.037,.212,.019],[-.56,0,0]);
  for(const s of [-1,1]){
    P('mantle'+s,'plate','ivory',[.332*s,-.335,.237],[.477,.396,.119],[-.39,.49*s,.21*s]);
    P('inlay'+s,'plate','core',[.341*s,-.352,.298],[.35,.089,.036],[-.39,.49*s,.21*s]);
    P('stripe'+s,'plate','stripe',[.36*s,-.34,.313],[.232,.025,.02],[-.39,.49*s,.21*s],1);
    P('lower'+s,'plate','slate',[.22*s,-.641,.246],[.28,.354,.109],[.28,.51*s,-.52*s]);
    P('hinge'+s,'disc','cast',[.315*s,-.014,.009],[.135,.20,.135],[0,0,turn]);
    P('gasket'+s,'plate','rubber',[.454*s,-.387,-.097],[.042,.45,.09],[0,0,-.32*s],1);
    P('lock'+s,'plate','copper',[.40*s,-.442,-.152],[.076,.154,.05],[],1);
    P('abrasion'+s,'block','edge',[.40*s,-.48,-.18],[.053,.007,.009],[],2,'wear');
    for(let i=0;i<3;i++)P('slot'+s+i,'plate','carbon',[s*(.251-i*.025),-.588-i*.044,.313-i*.004],
      [.168,.022,.031],[.28,.51*s,.31*s],1);
  }
  const torso=at('body.waist.l2.unnamed-buffer-geometry');
  torso.put('spine','plate','core',[0,.49,-.202],[.515,1.15,.474]);
  for(let j=0;j<5;j++)torso.put('lamella'+j,'plate',j%2?'cast':'slate',
    [0,.144+j*.183,.232],[.502+.081*j,.196,.152],[-.3,0,0]);
  for(const [s,side] of [[1,'right'],[-1,'left']]){
    torso.put('clavicle'+s,'plate','slate',[s*.786,2.049,.347],[.47,.592,.68],[-.3,.29*s,-.23*s]);
    torso.put('intake'+s,'plate','carbon',[s*.796,2.05,.681],[.303,.395,.11],[-.3,.29*s,-.23*s]);
    for(let j=0;j<6;j++)torso.put('louvre'+s+j,'plate',j===4?'stripe':'cast',
      [s*(.758+j*.012),1.916+j*.053,.77-j*.016],[.244,.027,.077],[-.32,.28*s,.2*s],1);
    torso.strut('rail'+s,'nickel',[s*.29,.082,.17],[s*.505,1.182,.328],.046);
    torso.strut('boot'+s,'core',[s*.29,.082,.17],[s*.41,.683,.252],.079);
    torso.strut('band'+s,'copper',[s*.402,.643,.247],[s*.41,.68,.252],.085,1);
    torso.strut('return'+s,'rubber',[s*.37,.12,-.13],[s*.49,1.16,-.18],.039,1);
    const arm=at('arm.'+side+'.shoulder.l2.upper-arm-armor','mesh');
    arm.strut('hose','carbon',[0,.02,0],[-s*.23,.76,-.13],.056,1);
    for(let j=0;j<3;j++)arm.put('clip'+j,'disc','copper',[-s*.071*j,.06+.225*j,-.01-.038*j],
      [.125,.04,.125],[-.17,0,.30*s],2);
    const leg='leg.'+side+'.';
    bearing(at(leg+'hip.l1.hip-hub').put,'hip',[s*.16,0,0],.213,s);
    bearing(at(leg+'knee.l1.unnamed-cylinder-geometry').put,'knee',[s*.209,0,0],.18,s);
    const shin=at(leg+'knee.l2.shin-armor','mesh');
    shin.put('ridge','plate','cast',[s*.029,1.299,.528],[.185,.69,.119],[.38,0,0]);
    shin.put('index','plate','stripe',[s*.029,1.342,.612],[.046,.28,.014],[.38,0,0],1);
    const ankle=at(leg+'ankle.l1.unnamed-cylinder-geometry');
    // A fork fixed to the ankle, independent of the upper sliding sleeve.
    for(const t of [-1,1]){
      const x=s*(-.11+t*.039);
      ankle.put('lug'+t,'plate','cast',[x,-.256,-.018],[.026,.102,.216],[.05,0,0]);
      ankle.put('eye'+t,'disc','cast',[x,-.26,-.09],[.134,.029,.134],[0,0,turn]);
    }
    ankle.put('web','plate','cast',[-s*.09,-.256,.04],[.15,.118,.094]);
    ankle.put('retainer','pin','copper',[-s*.171,-.26,-.09],[.069,.031,.069],[0,0,turn],1);
    const shaft=at(leg+'knee.l1.ankle-shaft','mesh');
    shaft.put('polish','disc','edge',[0,.16,0],[.049,.22,.049],[],2,'wear');
    const heel=at(leg+'foot.l2.heel-cap','mesh');
    heel.put('buffer','plate','rubber',[0,.054,-.049],[.326,.132,.14]);
    for(let j=0;j<3;j++)heel.put('stack'+j,'block','cast',[0,.019+.036*j,-.112],[.268,.016,.028],[],1);
  }
}
