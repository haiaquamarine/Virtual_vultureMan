// Column-major matrices matching THREE.Matrix4. Distances in m, angles in rad.
export const identity=Object.freeze([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]);
export const xyz=matrix=>matrix.slice(12,15);
export function multiply(a,b) {
  const out=Array(16).fill(0);
  for (let col=0;col<4;col++) for (let row=0;row<4;row++) {
    for (let k=0;k<4;k++) out[col*4+row]+=a[k*4+row]*b[col*4+k];
  }
  return out;
}

// Only frames and joints are rigid. Mesh scales must not pass through this inverse.
export function toLocal(parentWorld,world) {
  const inverse=[...identity];
  for (let i=0;i<3;i++) {
    for (let j=0;j<3;j++) inverse[4*i+j]=parentWorld[4*j+i];
    inverse[12+i]=-parentWorld.slice(4*i,4*i+3)
      .reduce((sum,v,j)=>sum+v*parentWorld[12+j],0);
  }
  return multiply(inverse,world);
}

export function radians(degrees) {
  if (!Number.isFinite(degrees)) throw TypeError('Expected a finite angle');
  return degrees*(Math.PI/180);
}
