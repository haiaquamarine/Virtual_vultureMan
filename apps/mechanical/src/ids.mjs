const fixed=new Map(Object.entries({
  BodyPivot:'body.root',WaistPitch:'body.waist',CanopyHatch:'cockpit.hatch',
  BoardingSteps:'cockpit.steps',PelvicKeel:'body.keel',NeckPan:'head.neck',
  HeadTilt:'head.tilt',TailSweep:'tail.sweep',TailRoot:'tail.root'
}));
const paired=new Map(Object.entries({
  Scapula:'wing.mount',WingShoulder:'wing.shoulder',WingPitch:'wing.inner',
  WingElbow:'wing.outer',WingtipFold:'wing.tip',Hip:'leg.hip',Knee:'leg.knee',
  Ankle:'leg.ankle',FootGimbal:'leg.foot',ToeHinge:'leg.toe',
  ArmShoulder:'arm.shoulder',ArmElbow:'arm.elbow',ForearmRoll:'arm.forearm',
  ArmPod:'arm.pod-a',AxisSeat:'arm.axis-seat',ForearmBasis:'arm.forearm-basis'
}));
const side=s=>s==='-1'?'left':'right';

export function semanticId(name) {
  if (fixed.has(name)) return fixed.get(name);
  const pair=/^([A-Za-z]+)(-?1)$/.exec(name);
  if (pair && paired.has(pair[1])) {
    const [group,role]=paired.get(pair[1]).split('.');
    return [group,side(pair[2]),role].join('.');
  }
  const wing=/^Wing(Jet|Covert)(-?1)_(\d+(?:\.\d+)?)$/.exec(name);
  if (wing) return ['wing',side(wing[2]),wing[1].toLowerCase(),'s'+wing[3].replace('.','p')].join('.');
  const tail=/^TailFeather(-?[1-4]|0)$/.exec(name);
  if (tail) {
    const rank=Number(tail[1]);
    return ['tail',rank===0?'center':rank<0?'left':'right','feather','r'+Math.abs(rank)].join('.');
  }
  throw Error('Unmapped rig node '+name);
}
