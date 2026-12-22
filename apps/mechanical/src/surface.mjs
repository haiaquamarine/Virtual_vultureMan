// Unsigned distance between two triangle soups in world metres. The BVH is
// rebuilt per sample, so scaled, rotated and independently posed parts work.
export const epsilon=1e-7;

export function triangles(T,mesh) {
  mesh.updateWorldMatrix(true,false);
  const {index,attributes:{position}}=mesh.geometry;
  const points=Array.from({length:position.count},(_,i)=>
    new T.Vector3().fromBufferAttribute(position,i).applyMatrix4(mesh.matrixWorld));
  const at=i=>points[index?index.getX(i):i];
  const result=[];
  for(let i=0;i<(index?.count??points.length);i+=3) {
    const tri=new T.Triangle(at(i),at(i+1),at(i+2));
    if (tri.getArea()>1e-16) result.push(tri);
  }
  return result;
}

function tree(T,items) {
  if (!items.length) throw Error('Không có tam giác có diện tích để đo.');
  const box=new T.Box3();
  for (const t of items) box.expandByPoint(t.a).expandByPoint(t.b).expandByPoint(t.c);
  if (items.length<=6) return {box,items};
  const size=box.getSize(new T.Vector3());
  const axis=size.x>=size.y&&size.x>=size.z?'x':size.y>=size.z?'y':'z';
  const center=t=>t.a[axis]+t.b[axis]+t.c[axis];
  items.sort((p,q)=>center(p)-center(q));
  const mid=items.length>>1;
  return {box,children:[tree(T,items.slice(0,mid)),tree(T,items.slice(mid))]};
}

function lowerBound(a,b) {
  const gap=k=>Math.max(0,a.min[k]-b.max[k],b.min[k]-a.max[k]);
  return gap('x')**2+gap('y')**2+gap('z')**2;
}

// A closest pair lies on vertex/face or edge/edge features unless an edge
// pierces a face. Coplanar overlaps are covered by the first two cases.
export function surfaceDistance(T,groupA,groupB) {
  const build=group=>tree(T,group.flatMap(m=>triangles(T,m)));
  const a=build(groupA),b=build(groupB);
  const p=new T.Vector3(),q=p.clone(),u=p.clone(),v=p.clone(),w=p.clone();
  const ray=new T.Ray();
  let best=Infinity;
  function features(t,other,both) {
    const vertices=[t.a,t.b,t.c],opposite=[other.a,other.b,other.c];
    for(let i=0;i<3;i++) {
      const x=vertices[i],y=vertices[(i+1)%3];
      best=Math.min(best,x.distanceToSquared(other.closestPointToPoint(x,p)));
      ray.set(x,u.subVectors(y,x));
      if (ray.intersectTriangle(other.a,other.b,other.c,false,p) &&
          x.distanceToSquared(p)<=u.lengthSq()) {best=0;return;}
      if (!both) continue;
      for(let j=0;j<3;j++) {
        const z=opposite[j];
        v.subVectors(opposite[(j+1)%3],z);
        w.subVectors(x,z);
        const aa=u.lengthSq(),bb=v.lengthSq(),ab=u.dot(v),aw=u.dot(w),bw=v.dot(w);
        const d=aa*bb-ab*ab;
        if (d<=0) continue; // Parallel edges have an endpoint solution.
        const s=(ab*bw-bb*aw)/d,r=(aa*bw-ab*aw)/d;
        if(s<0||s>1||r<0||r>1) continue;
        p.copy(x).addScaledVector(u,s);
        q.copy(z).addScaledVector(v,r);
        best=Math.min(best,p.distanceToSquared(q));
      }
    }
  }
  function visit(left,right) {
    if (best===0||lowerBound(left.box,right.box)>=best) return;
    if (left.items&&right.items) {
      for(const x of left.items) for(const y of right.items) {
        features(x,y,true);
        if (best) features(y,x,false);
        if (!best) return;
      }
      return;
    }
    if (!left.children) return visit(right,left);
    const [x,y]=left.children;
    const first=lowerBound(x.box,right.box)<=lowerBound(y.box,right.box);
    visit(first?x:y,right);
    visit(first?y:x,right);
  }
  visit(a,b);
  if (!Number.isFinite(best)) throw Error('Khoảng cách không hữu hạn.');
  return Math.sqrt(best);
}
