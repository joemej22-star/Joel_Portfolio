(function(){
if(!window.THREE)return;
const T=window.THREE, calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mat=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.55,metalness:.25},o||{}));
function box(w,h,d,m,x,y,z){const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x||0,y||0,z||0);return b}
function stage(el,camZ,camY,startY,build){
  let r;try{r=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){return}
  r.setPixelRatio(Math.min(devicePixelRatio,2));el.appendChild(r.domElement);el.classList.add('live');
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,100),g=new T.Group();
  cam.position.set(0,camY,camZ);cam.lookAt(0,0,0);scene.add(g);
  scene.add(new T.HemisphereLight(0xffffff,0x35456a,.95));
  const l=new T.DirectionalLight(0xffffff,.7);l.position.set(4,6,6);scene.add(l);
  build(g);
  let ry=startY,rx=0,drag=null,idle=0,t=0,seen=true;
  const size=()=>{const w=el.clientWidth,h=el.clientHeight;r.setSize(w,h);cam.aspect=w/h;cam.position.z=camZ*Math.max(1,1.15/cam.aspect);cam.updateProjectionMatrix()};
  new ResizeObserver(size).observe(el);size();
  new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(el);
  el.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId)});
  el.addEventListener('pointermove',e=>{if(!drag)return;ry+=(e.clientX-drag[0])*.01;rx=Math.max(-.5,Math.min(.7,rx+(e.clientY-drag[1])*.006));drag=[e.clientX,e.clientY];idle=240});
  ['pointerup','pointercancel'].forEach(n=>el.addEventListener(n,()=>drag=null));
  el.addEventListener('keydown',e=>{const k={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,-.1],ArrowDown:[0,.1]}[e.key];if(k){e.preventDefault();ry+=k[0];rx+=k[1];idle=240}});
  (function loop(){requestAnimationFrame(loop);if(!seen)return;t+=.016;if(idle>0)idle--;
    const sway=(!drag&&!idle&&!calm)?Math.sin(t*.6)*.32:0;
    g.rotation.y+=((ry+sway)-g.rotation.y)*.12;g.rotation.x+=(rx-g.rotation.x)*.12;r.render(scene,cam)})();
}
const hero=document.getElementById('stage');
stage(hero,11,2.2,-.35,g=>{
  const body=mat(0x1b2740),blue=mat(0x1d55d6),steel=mat(0xaab6cc,{metalness:.6}),paper=mat(0xffffff,{roughness:.9,metalness:0});
  const tex=new T.TextureLoader().load(window.SCREEN);tex.anisotropy=8;
  const head=new T.Group();
  head.add(box(4.6,3,.22,body));
  const scr=new T.Mesh(new T.PlaneGeometry(4.36,2.72),new T.MeshBasicMaterial({map:tex}));scr.position.z=.116;head.add(scr);
  head.add(box(1.2,.5,.06,blue,0,0,-.14));
  head.position.set(-.35,.55,0);head.rotation.x=-.14;g.add(head);
  g.add(box(.5,1.5,.3,steel,-.35,-.9,-.4));
  g.add(box(2.6,.2,1.7,body,-.35,-1.7,-.1));
  g.add(box(1.3,.75,1.2,body,2.35,-1.42,.55));
  g.add(box(.8,.05,.1,steel,2.35,-1.03,.55));
  const slip=box(.72,.95,.02,paper,2.35,-.58,.5);slip.rotation.x=-.18;g.add(slip);
  for(let i=0;i<4;i++)g.add(box(.5-(i%2)*.14,.035,.01,body,2.35,-.3-i*.16,.6-i*.02));
  const sc=new T.Group();sc.add(box(.4,.4,.8,blue,0,0,0));sc.add(box(.3,.7,.3,body,0,-.45,-.2));sc.add(box(.3,.06,.02,mat(0xff4d4d,{emissive:0xaa1111}),0,0,.41));
  sc.position.set(-2.9,-1.15,.6);sc.rotation.y=.5;g.add(sc);
  const floor=new T.Mesh(new T.CylinderGeometry(3.4,3.4,.08,64),mat(0x1d55d6,{transparent:true,opacity:.14}));floor.position.y=-1.86;g.add(floor);
});
const layers={};
const stackEl=document.getElementById('stack3d');
stage(stackEl,11,5,.6,g=>{
  [['ui',0x3d7bff,'INTERFACE'],['api',0x7a5cff,'API'],['data',0x17a673,'DATA'],['cloud',0xd98324,'CLOUD']].forEach((d,i)=>{
    const c=document.createElement('canvas');c.width=512;c.height=80;const x=c.getContext('2d');x.fillStyle='#fff';x.font='700 46px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(d[2],256,42);
    const s=new T.Group(),m=mat(d[1],{transparent:true});s.add(box(3.6,.45,3.6,m));
    const lm=new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true});
    for(let k=0;k<4;k++){const p=new T.Mesh(new T.PlaneGeometry(2.6,.41),lm),a=k*Math.PI/2;p.position.set(Math.sin(a)*1.81,0,Math.cos(a)*1.81);p.rotation.y=a;s.add(p)}
    s.position.y=1.35-i*.9;g.add(s);layers[d[0]]={s,m}});
});
window.lightLayers=on=>{for(const k in layers){const a=on.includes(k);layers[k].m.opacity=a?1:.28;layers[k].m.emissive.setHex(a?0x1a1a1a:0);layers[k].s.scale.set(a?1.12:1,1,a?1.12:1)}};
window.lightLayers(['ui']);
})();
