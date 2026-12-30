/* Visor 3D del atlas: sólidos cerrados, corte móvil con tapas rayadas (plantilla), despiece y marcas. mm */
function Visor(box,onPick){
const T=THREE,PI=Math.PI,rad=PI/180,red=matchMedia('(prefers-reduced-motion:reduce)').matches;
const R=new T.WebGLRenderer({antialias:true,alpha:true,stencil:true,preserveDrawingBuffer:!!window.__shot});
R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.localClippingEnabled=true;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.08;
const cv=R.domElement;cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;touch-action:none;outline-offset:-3px';cv.tabIndex=0;cv.setAttribute('role','img');box.prepend(cv);
const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,1,9000),root=new T.Group();scene.add(root);
{const e=new T.Scene();e.background=new T.Color(0x8b9196);const pl=(w,h,x,y,z,c,i)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
 pl(14,2,0,9,2,0xffffff,7);pl(14,1.2,0,8,-5,0xffffff,4);pl(5,8,-10,3,4,0xeaf3ff,4);pl(3,9,10,1,3,0xfff4e6,2.4);pl(30,30,0,-9,0,0x3a3f42,1);pl(8,5,0,1,12,0xffffff,.9);
 const g=new T.PMREMGenerator(R);scene.environment=g.fromScene(e,.03).texture}
const sun=new T.DirectionalLight(0xffffff,1.15);sun.position.set(-.4,1,.8);scene.add(sun);
const NX={x:[1,0,0,-1],y:[0,-1,0,1],z:[0,0,-1,1]};
const hatch=(c,d,q)=>{const k=document.createElement('canvas');k.width=k.height=64;const g=k.getContext('2d');g.fillStyle='#'+new T.Color(c).lerp(new T.Color('#fff'),.5).getHexString();g.fillRect(0,0,64,64);g.strokeStyle='#14181b';g.lineWidth=5.5;
 for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(i*64-8,d>0?72:-8);g.lineTo(i*64+72,d>0?-8:72);g.stroke()}const t=new T.CanvasTexture(k);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;t.colorSpace=T.SRGBColorSpace;t.userData={p:q*1.414};return t};
let M=null,G=[],PZ={},ro=1,fijas=new Map(),rt=null;
const b64=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
function mkq(geo,p,ex,tex,g,et){
   const o=new T.Group(),plane=new T.Plane(new T.Vector3(0,0,-1),0),mat=new T.MeshStandardMaterial({color:new T.Color(p.c).lerp(new T.Color('#fff'),.08),metalness:Math.min(.62,p.me+.12),roughness:Math.max(.3,p.ro-.05)}),me=new T.Mesh(geo,mat);me.userData.p=p;o.add(me);const q={p,ex,o,me,mat,plane,bb:geo.boundingBox,aux:[],et,cie:!!(g&&g.nocap)};
   {const P=geo.attributes.position,n=P.count,s=Math.max(1,Math.floor(n/420));q.mu=[];for(let i=0;i<n;i+=s)q.mu.push(P.getX(i),P.getY(i),P.getZ(i))}
   if(!p.nc&&!(g&&g.nocap)){const base={depthWrite:false,depthTest:false,colorWrite:false,stencilWrite:true,stencilFunc:T.AlwaysStencilFunc,clippingPlanes:[plane]};
    [[T.BackSide,T.IncrementWrapStencilOp],[T.FrontSide,T.DecrementWrapStencilOp]].forEach(([side,op])=>{const s=new T.Mesh(geo,new T.MeshBasicMaterial({...base,side,stencilFail:op,stencilZFail:op,stencilZPass:op}));s.renderOrder=ro;o.add(s);q.aux.push(s)});
    const t=tex.clone();t.needsUpdate=true;t.userData=tex.userData;const c=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:t,side:T.DoubleSide,toneMapped:false,stencilWrite:true,stencilRef:0,stencilFunc:T.NotEqualStencilFunc,stencilFail:T.ReplaceStencilOp,stencilZFail:T.ReplaceStencilOp,stencilZPass:T.ReplaceStencilOp}));
    c.renderOrder=ro+.5;c.onAfterRender=r=>r.clearStencil();o.add(c);q.cap=c;q.aux.push(c);ro++;if(et){const b2={...base,clippingPlanes:[P2]};q.x2=[];[[T.BackSide,T.IncrementWrapStencilOp],[T.FrontSide,T.DecrementWrapStencilOp]].forEach(([side,op])=>{const s=new T.Mesh(geo,new T.MeshBasicMaterial({...b2,side,stencilFail:op,stencilZFail:op,stencilZPass:op}));s.renderOrder=ro;o.add(s);q.x2.push(s)});const t2=tex.clone();t2.needsUpdate=true;t2.userData=tex.userData;const c2=new T.Mesh(new T.PlaneGeometry(1,1),c.material.clone());c2.material.map=t2;c2.material.clippingPlanes=[Z2];c2.renderOrder=ro+.5;c2.onAfterRender=r=>r.clearStencil();o.add(c2);q.cap2=c2;q.x2.push(c2);ro++}}
   root.add(o);G.push(q);return q}
function monta(D){root.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){o.material.map&&o.material.map.dispose();o.material.dispose()}});root.clear();G=[];PZ={};fijas=new Map();M=D;
 const L=Math.hypot(...D.hi.map((v,k)=>v-D.lo[k]));M.L=L;ro=1;api.L=L;
 D.parts.forEach((p,ip)=>{
  const tex=p.nc?null:hatch(p.c,ip%2?1:-1,L/(150-ip%3*22));const gs=[];p.g.forEach(g=>{let geo=g.geo;
   {const v=new Uint8Array(g.nv*12),ix=new Uint32Array(g.ni);MeshoptDecoder.decodeVertexBuffer(v,g.nv,12,b64(g.v));MeshoptDecoder.decodeIndexBuffer(new Uint8Array(ix.buffer),g.ni,4,b64(g.i));
    geo=new T.BufferGeometry();const a=new Int16Array(v.buffer),P=new Float32Array(g.nv*3),b=new Int8Array(v.buffer),N=new Int8Array(g.nv*3);for(let i=0;i<g.nv;i++)for(let k=0;k<3;k++){P[i*3+k]=a[i*6+k]*D.q+D.cen[k];N[i*3+k]=b[i*12+8+k]}
    geo.setAttribute('position',new T.BufferAttribute(P,3));geo.setAttribute('normal',new T.BufferAttribute(N,3,true));geo.setIndex(new T.BufferAttribute(ix,1));geo.computeBoundingBox()}
   gs.push(mkq(geo,p,g.ex,tex,g,false))});PZ[p.m]=(PZ[p.m]||[]).concat(gs)});
 const v=D.view||[1,.6,1.2],h=Math.hypot(v[0],v[2]);api.iso={az:Math.atan2(v[0],v[2])/rad,el:Math.max(12,Math.min(38,Math.atan2(v[1],h)/rad))};
 api.caja=null;Object.assign(S,{...api.iso,z:1,ex:0,cut:0,ax:'z',off:0,xr:0,sel:null,solo:null,fan:null,paso:null,medio:null});O.p={};Object.assign(O,{az:S.az,el:S.el,ex:0,z:1,off:lim('z')[1]});const f=fit();O.cx=f.cx;O.cy=f.cy;O.zoom=f.zoom;ver()}
const S={paso:null,fan:null,medio:null,az:-38,el:24,z:1,ex:0,cut:0,ax:'z',off:0,xr:0,sel:null,solo:null},O={...S,op:1,p:{},cx:0,cy:0,zoom:1};let dirty,raf=0,W=1,H=1,last=0,quieto=true;
const lim=a=>{const k='xyz'.indexOf(a);if(S.solo&&api.caja){const c=api.caja;return[c.min.getComponent(k),c.max.getComponent(k)]}return[M.lo[k],M.hi[k]]};
const cortado=q=>!q.p.nc||(S.solo===q.p.m&&api.cortaMacizos);
const P2=new T.Plane(new T.Vector3(0,1,0),0),Q2=new T.Plane(new T.Vector3(0,-1,0),0),Z2=new T.Plane(new T.Vector3(0,0,1),0);
const MD={m:[0,1,0],r:[-1,0,0]};
/* etapas de una pieza suelta: sólidos en sus propios ejes */
function lathe(C,seg=88){const P=[],N=[],I=[];C.forEach(c=>{const n=c.length;const nn=c.map((a,i)=>{const b=c[(i+1)%n],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return[dy/l,-dx/l]});
 for(let i=0;i<n;i++){const a=c[i],b=c[(i+1)%n];if(a[1]<1e-3&&b[1]<1e-3)continue;const m=nn[i],pa=nn[(i-1+n)%n],pb=nn[(i+1)%n],mz=(u,w)=>u[0]*w[0]+u[1]*w[1]>.93?[u[0]+w[0],u[1]+w[1]]:u,na=mz(m,pa),nb=mz(m,pb),o=P.length/3;
  for(let k=0;k<=seg;k++){const t=k/seg*2*PI,cs=Math.cos(t),sn=Math.sin(t);[[a,na],[b,nb]].forEach(([q,w])=>{const l=Math.hypot(w[0],w[1])||1;P.push(q[0],q[1]*cs,q[1]*sn);N.push(w[0]/l,w[1]/l*cs,w[1]/l*sn)})}
  for(let k=0;k<seg;k++){const x=o+2*k;I.push(x,x+2,x+1,x+1,x+2,x+3)}}});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setIndex(I);g.computeBoundingBox();return g}
function suelta(m){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(m.v,3));g.setIndex(m.i);g=g.toNonIndexed();g.computeVertexNormals();g.computeBoundingBox();return g}
function etapas(E,pz,c){/* E: datos de la pieza; devuelve cuántas etapas hay */
 G.filter(q=>q.et).forEach(q=>{root.remove(q.o);q.o.traverse(o=>{o.geometry&&o.geometry.dispose();o.material&&o.material.dispose()})});G=G.filter(q=>!q.et);ro=100;
 const col='#e2402a',D=Math.hypot(...E.hi.map((v,k)=>v-E.lo[k])),R=E.R,M4=new T.Matrix4().set(R[0],R[1],R[2],-(R[0]*E.c[0]+R[1]*E.c[1]+R[2]*E.c[2]),R[3],R[4],R[5],-(R[3]*E.c[0]+R[4]*E.c[1]+R[5]*E.c[2]),R[6],R[7],R[8],-(R[6]*E.c[0]+R[7]*E.c[1]+R[8]*E.c[2]),0,0,0,1);if(E.rx)M4.premultiply(new T.Matrix4().makeRotationX(E.rx*rad));if(E.fl)M4.premultiply(new T.Matrix4().makeRotationY(PI));
 const giro=E.rz?new T.Matrix4().makeRotationZ(PI/2):null,add=(geo,m,nocap)=>{const p={...pz,m,nc:false};mkq(geo,p,[0,0,0],hatch(pz.c,1,D/46),{nocap},true)};
 E.e.forEach((e,k)=>{const g=e.r?lathe(e.r):suelta(e.m);if(E.fl&&e.r)g.applyMatrix4(new T.Matrix4().makeRotationY(PI));if(giro&&e.r)g.applyMatrix4(giro);g.computeBoundingBox();add(g,'@'+k)});
 let L=G.filter(q=>!q.et&&E.ms.includes(q.p.m));if(E.g)L=L.slice(0,1);const une=()=>{const P=[],N=[],I=[];let o=0;L.forEach(q=>{const g=q.me.geometry,p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i))}for(const x of g.index.array)I.push(x+o);o+=p.count});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setIndex(I);return[{me:{geometry:g},cie:false}]};if(E.jn)L=une();L.forEach(q=>{const g=q.me.geometry.clone().applyMatrix4(M4);if(giro)g.applyMatrix4(giro);const N=g.attributes.normal,A=new Float32Array(N.count*3),v=new T.Vector3(),nm=new T.Matrix3().getNormalMatrix(giro?M4.clone().premultiply(giro):M4),O=q.me.geometry.attributes.normal;for(let i=0;i<N.count;i++){v.fromBufferAttribute(O,i).applyMatrix3(nm).normalize();A[i*3]=v.x;A[i*3+1]=v.y;A[i*3+2]=v.z}g.setAttribute('normal',new T.BufferAttribute(A,3));g.computeBoundingBox();add(g,'@f',q.cie)});ver()}
function plano(){const n=NX[S.ax],k='xyz'.indexOf(S.ax),r=lim(S.ax),off=O.off;G.forEach(q=>{const dx=q.ex[k]*(q.e??O.ex);q.plane.normal.set(n[0],n[1],n[2]);q.plane.constant=n[3]*(off+dx);
  if(q.cap){const b=q.bb,c=q.cap,s=M.L*1.02,m=c.material.map;c.scale.set(s,s,1);const C=[(b.min.x+b.max.x)/2,(b.min.y+b.max.y)/2,(b.min.z+b.max.z)/2];C[k]=off;c.position.set(...C);c.rotation.set(k===1?-PI/2:0,k===0?-PI/2:0,0);m.repeat.set(s/m.userData.p,s/m.userData.p);
   c.visible=q.on&&S.cut&&!S.xr&&off>b.min.getComponent(k)&&off<b.max.getComponent(k)}
  if(q.cap2){const md=S.cut&&S.medio&&!S.xr&&q.on;if(md){const b=q.bb,c=q.cap2,s=M.L*1.02,mm=c.material.map,x=S.medio==='r';c.scale.set(s,s,1);c.position.set(x?0:(b.min.x+b.max.x)/2,x?(b.min.y+b.max.y)/2:0,(b.min.z+b.max.z)/2);c.rotation.set(x?0:-PI/2,x?PI/2:0,0);mm.repeat.set(s/mm.userData.p,s/mm.userData.p)}q.x2.forEach(z=>z.visible=!!md)}
  if(q.on&&S.cut&&!cortado(q)){const c=(q.bb.min.getComponent(k)+q.bb.max.getComponent(k))/2;q.o.visible=n[3]*(off-c)>=-M.L*.002}else q.o.visible=q.on})}
function ver(){if(S.medio){const n=MD[S.medio];P2.normal.set(...n);Q2.normal.set(-n[0],-n[1],-n[2])}G.forEach(q=>{const m=q.p.m,fan=S.fan===m;q.on=S.solo?S.solo===m||fan:!q.et&&(!S.paso||(S.paso[m]||0)>0);if(fan){q.mat.transparent=true;q.mat.color.set('#e2402a');q.mat.depthWrite=false;q.mat.clippingPlanes=null;q.mat.side=T.FrontSide;q.mat.polygonOffset=true;q.mat.polygonOffsetFactor=2;q.mat.polygonOffsetUnits=2;q.mat.needsUpdate=true;q.me.renderOrder=950;q.aux.forEach(a=>a.visible=false);q.x2&&q.x2.forEach(a=>a.visible=false);q.f=1;return}if(q.f){q.f=0;q.mat.color.set(q.p.c).lerp(new T.Color('#fff'),.08);q.mat.polygonOffset=false;q.mat.transparent=true;q.mat.opacity=1}const md=q.et&&S.cut&&S.medio;const dim=S.sel&&S.sel!==m&&!S.solo,xr=S.xr&&S.sel!==m,o=dim?.28:xr?.24:1,tr=o<1,cl=S.cut&&cortado(q);if(q.mat.transparent!==tr||!!q.mat.clippingPlanes!==!!cl||!!q.mat.clipIntersection!==!!md){q.mat.transparent=tr;q.mat.clippingPlanes=cl?(md?[q.plane,P2]:[q.plane]):null;q.mat.clipIntersection=!!md;if(q.cap){q.cap.material.clippingPlanes=md?[Q2]:null;q.cap.material.needsUpdate=true}q.mat.side=cl?T.DoubleSide:T.FrontSide;q.mat.needsUpdate=true}q.mat.opacity=o;q.mat.depthWrite=!tr;q.me.renderOrder=tr?900:0;q.aux.forEach(a=>{if(a!==q.cap){a.visible=!!cl&&!S.xr&&q.on;if(a.material.transparent!==tr){a.material.transparent=tr;a.material.needsUpdate=true}}});if(q.cap){const u=q.cap.material;if(u.transparent!==tr){u.transparent=tr;u.needsUpdate=true}u.opacity=o}});kick()}
const v=new T.Vector3(),ex=new T.Vector3(),ey=new T.Vector3(),ez=new T.Vector3();
function base(az,el){const a=az*rad,e=el*rad;ez.set(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e));ex.set(Math.cos(a),0,-Math.sin(a));ey.crossVectors(ez,ex)}
function fit(){base(S.az,S.el);let a=1e9,b=-1e9,c=1e9,d=-1e9;G.forEach(q=>{if(S.solo?S.solo!==q.p.m&&S.fan!==q.p.m:q.et)return;const B=S.solo&&api.caja?api.caja:q.bb;for(let i=0;i<8;i++){v.set(i&1?B.max.x:B.min.x,i&2?B.max.y:B.min.y,i&4?B.max.z:B.min.z);v.x+=q.ex[0]*S.ex;v.y+=q.ex[1]*S.ex;v.z+=q.ex[2]*S.ex;const X=v.dot(ex),Y=v.dot(ey);a=Math.min(a,X);b=Math.max(b,X);c=Math.min(c,Y);d=Math.max(d,Y)}});
 const mk=api.marcas&&!S.solo?api.alto||44:14;return{cx:(a+b)/2,cy:(c+d)/2,zoom:Math.min((W-30)/(b-a),(H-2*mk)/(d-c))}}
function kick(){if(!raf)raf=requestAnimationFrame(loop)}
function loop(t){raf=0;if(!W||!M||document.hidden)return;const dt=Math.min(.05,(t-last)/1000||.016);last=t;const F=fit(),k=red||api.ya?1:1-Math.exp(-dt*7.5);let mv=0;
 const ap=(n,to,e)=>{const d=to-O[n];if(Math.abs(d)<e)O[n]=to;else{O[n]+=d*k;mv=1}};
 ap('az',S.az,.02);ap('el',S.el,.02);ap('ex',S.ex,.001);ap('z',S.z,.001);ap('off',S.cut?S.off:lim(S.ax)[NX[S.ax][3]>0?1:0],M.L*.0004);ap('cx',F.cx,M.L*.0004);ap('cy',F.cy,M.L*.0004);ap('zoom',F.zoom,F.zoom*.001);
 if(S.paso){const d=red||api.ya?1:1-Math.exp(-dt*5);for(const m in S.paso){const c=O.p[m]||0,a=S.paso[m]>0?1:0;if(Math.abs(a-c)<.002)O.p[m]=a;else{O.p[m]=c+(a-c)*d;mv=1}}}
 if(S.fan){if(Math.abs(O.op-.13)>.004){O.op+=(.13-O.op)*(red||api.ya?1:1-Math.exp(-dt*2.6));mv=1}G.forEach(q=>{if(q.f)q.mat.opacity=O.op})}
 G.forEach(q=>{const e=S.paso?Math.max(O.ex,(1-(O.p[q.p.m]||0))*1.15):O.ex;q.o.position.set(q.ex[0]*e,q.ex[1]*e,q.ex[2]*e);q.e=e});plano();base(O.az,O.el);const z=O.zoom*O.z;cam.left=-W/2/z;cam.right=W/2/z;cam.top=H/2/z;cam.bottom=-H/2/z;cam.far=M.L*14;
 const o=new T.Vector3().addScaledVector(ex,O.cx).addScaledVector(ey,O.cy);cam.position.copy(o).addScaledVector(ez,M.L*6);cam.up.copy(ey);cam.lookAt(o);cam.updateProjectionMatrix();cam.updateMatrixWorld();R.render(scene,cam);quieto=!mv;api.onFrame&&api.onFrame(O,z);if(mv)kick()}
function size(){W=box.clientWidth;H=box.clientHeight;if(!W||!H)return;R.setSize(W,H,false);kick()}
new ResizeObserver(size).observe(box);
const P=new Map();let d0=0,z0=1,mov=0;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);mov=0;if(P.size===2){const[a,b]=[...P.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1]);z0=S.z}});
cv.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];P.set(e.pointerId,[e.clientX,e.clientY]);mov+=Math.abs(dx)+Math.abs(dy);
 if(P.size===2){const[a,b]=[...P.values()];S.z=O.z=Math.max(.6,Math.min(8,z0*Math.hypot(a[0]-b[0],a[1]-b[1])/d0));kick();return}
 if(mov<6)return;S.az-=dx*.45;S.el=Math.max(-90,Math.min(90,S.el+dy*.45));O.az=S.az;O.el=S.el;api.onUser&&api.onUser();kick()});
const fuera=(q,p)=>S.cut&&cortado(q)&&q.plane.distanceToPoint(p)<0;
const up=e=>{if(P.delete(e.pointerId)&&mov<6&&e.type==='pointerup'){const r=cv.getBoundingClientRect(),q=new T.Vector2((e.clientX-r.left)/W*2-1,1-(e.clientY-r.top)/H*2),rc=new T.Raycaster();rc.setFromCamera(q,cam);
 const vis=G.filter(g=>g.o.visible),h=rc.intersectObjects(vis.map(g=>g.me),false).filter(h=>!fuera(vis.find(g=>g.me===h.object),h.point));onPick(h[0]?h[0].object.userData.p.m:null)}};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();S.z=Math.max(.6,Math.min(8,S.z*Math.exp(-e.deltaY*.004)));kick()},{passive:false});
cv.addEventListener('keydown',e=>{const k={ArrowLeft:['az',12],ArrowRight:['az',-12],ArrowUp:['el',10],ArrowDown:['el',-10]}[e.key];if(!k)return;e.preventDefault();S[k[0]]+=k[1];S.el=Math.max(-90,Math.min(90,S.el));kick()});
document.addEventListener('visibilitychange',()=>!document.hidden&&kick());
const salta=()=>{const F=fit();Object.assign(O,{cx:F.cx,cy:F.cy,zoom:F.zoom,az:S.az,el:S.el,z:1})};
const api={etapas,salta,S,O,marcas:true,ya:false,kick,monta,get M(){return M},get quieto(){return quieto},lim,
 set(q){if(q.solo!==undefined||q.ex!==undefined&&!q.fijo||q.az!==undefined)S.z=1;const f=q.fijo;delete q.fijo;Object.assign(S,q);while(O.az-S.az>180)O.az-=360;while(S.az-O.az>180)O.az+=360;ver()},
 anclas(){/* punto visible de cada marca: se mira en una imagen de identificadores */
  base(O.az,O.el);if(quieto||!fijas.size){const tw=Math.min(520,Math.round(W/1.5)),th=Math.max(2,Math.round(tw*H/W));if(!rt||rt.width!==tw||rt.height!==th){rt&&rt.dispose();rt=new T.WebGLRenderTarget(tw,th)}
   const ms=Object.keys(PZ),old=[];G.forEach(q=>{old.push([q.me.material,q.aux.map(x=>x.visible)]);const i=ms.indexOf(q.p.m)+1,m=q.idm||(q.idm=new T.MeshBasicMaterial({toneMapped:false,side:T.DoubleSide}));m.color.setRGB(i/255,0,0,T.LinearSRGBColorSpace);m.clippingPlanes=q.mat.clippingPlanes;q.me.material=m;q.aux.forEach(x=>x.visible=false)});
   const env=scene.environment;R.setRenderTarget(rt);R.setClearColor(0,0);R.clear();R.render(scene,cam);const px=new Uint8Array(tw*th*4);R.readRenderTargetPixels(rt,0,0,tw,th,px);R.setRenderTarget(null);G.forEach((q,i)=>{q.me.material=old[i][0];q.aux.forEach((x,k)=>x.visible=old[i][1][k])});
   const n=ms.length+1,sx=new Float64Array(n),sy=new Float64Array(n),c=new Uint32Array(n);for(let y=0;y<th;y++)for(let x=0;x<tw;x++){const i=px[(y*tw+x)*4];if(i<n){sx[i]+=x;sy[i]+=y;c[i]++}}
   fijas=new Map();ms.forEach((m,k)=>{const i=k+1;if(c[i]<9)return;const cx=sx[i]/c[i],cy=sy[i]/c[i];let b=null,bs=1e18;PZ[m].forEach(q=>{if(!q.o.visible)return;const e=q.o.position;for(let j=0;j<q.mu.length;j+=3){v.set(q.mu[j]+e.x,q.mu[j+1]+e.y,q.mu[j+2]+e.z).project(cam);const x=Math.round((v.x+1)/2*tw),y=Math.round((v.y+1)/2*th);if(x<1||y<1||x>=tw-1||y>=th-1||px[(y*tw+x)*4]!==i)continue;const d=(x-cx)**2+(y-cy)**2;if(d<bs){bs=d;b=[q,q.mu[j],q.mu[j+1],q.mu[j+2]]}}});if(b)fijas.set(m,b)})}
  const r=[];fijas.forEach(([q,x,y,z],m)=>{if(!q.o.visible)return;const e=q.o.position;v.set(x+e.x,y+e.y,z+e.z).project(cam);r.push([m,(v.x+1)*W/2,(1-v.y)*H/2])});return r},
 foto(){api.ya=true;for(let i=0;i<3;i++){cancelAnimationFrame(raf);raf=0;loop(performance.now())}return cv.toDataURL('image/png')}};
size();return api}
/* reparto de marcas en filas arriba y abajo */
function reparte(A,W,H,t){const cap=Math.max(1,Math.floor((W-8)/t)),ys=A.map(a=>a[2]).sort((a,b)=>a-b),mid=(ys[0]+ys[ys.length-1])/2;let u=A.filter(a=>a[2]<=mid),d=A.filter(a=>a[2]>mid);
 const eq=(x,y)=>{while(x.length>y.length+2){x.sort((a,b)=>Math.abs(a[2]-mid)-Math.abs(b[2]-mid));y.push(x.shift())}};eq(u,d);eq(d,u);const o=[];
 [[u,1],[d,0]].forEach(([L,up])=>{L.sort((a,b)=>a[1]-b[1]);const nf=Math.ceil(L.length/cap),F=Array.from({length:nf},()=>[]);L.forEach((a,i)=>F[i%nf].push({m:a[0],x:a[1],y:a[2],X:a[1]}));
  F.forEach((f,k)=>{for(let n=0;n<40;n++){for(let i=1;i<f.length;i++){const e=t-(f[i].X-f[i-1].X);if(e>0){f[i].X+=e/2;f[i-1].X-=e/2}}f.forEach(q=>q.X=Math.max(t/2+2,Math.min(W-t/2-2,q.X)))}f.forEach(q=>{q.Y=up?t/2+4+k*t:H-t/2-4-k*t;o.push(q)})})});return o}
