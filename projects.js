// Edit this list to change what each project says.
(function(){
const groups=[['Apps',['League-Coach','Connect','ecommerce']],['Backend and infrastructure',['acquisitions','kubernetes-demo']]];
const P={
 'League-Coach':{c:'#8a6d1d',art:'target',tag:'Post-match AI review for League of Legends',text:['A Windows desktop app that records your own match stats and, after the game, asks an AI model for a review. A companion web app keeps your progress, notes and reviews.','No live advice, no overlay and no AI requests while a match is running.'],chips:['Electron','React 19','Express','MongoDB','Vite','Groq API','Render'],
  deep:{title:'Follow one match',steps:[['Record','Reads the local Live Client Data API and samples your own stats every 30 seconds.'],['Remind','Shows plain reminders from fixed thresholds, such as unspent gold or repeated deaths.'],['Review','After the match, sends your numbers, notes and chosen focus for an AI review.'],['Track','Tables CS at 10 and 15 minutes, deaths, vision and win/loss across saved matches.'],['Sync','Uploads matches to the web app when you turn sync on.']],
  facts:[['121 tests','all passing on the current code'],['API key','stored encrypted with Electron safeStorage'],['Languages','reviews in 8 languages'],['Backups','one JSON file, validated on restore']]}},
 'Connect':{c:'#d6336c',art:'graph',tag:'A social network with real-time chat',text:['A full-stack social app: a feed with image posts, stories, discovering people, following and connection requests, profiles and direct messages.'],chips:['React 19','Redux Toolkit','React Router','Tailwind CSS','Express 5','MongoDB','Clerk','ImageKit','Inngest','Nodemailer'],
  deep:{title:'Follow one message',steps:[['Send','The chat box posts text or an image with a Clerk session.'],['Upload','Images go to ImageKit, which serves a resized WebP copy.'],['Save','The message is stored in MongoDB through Mongoose.'],['Deliver','Server-sent events push it to the recipient without a refresh.'],['Notify','Elsewhere in the app a toast appears; inside the chat it joins the thread.']],
  facts:[['Stories','set to delete themselves after 24 hours'],['Background jobs','Inngest syncs users and schedules email'],['Sign-in','handled by Clerk']]}},
 'ecommerce':{c:'#c2570c',art:'parcel',tag:'A mobile shopping app',text:['An Expo and React Native store with a customer side and an admin side, backed by an Express and MongoDB server.','In progress: the screens run on sample data while the API is being built.'],chips:['React Native','Expo Router','TypeScript','NativeWind','Clerk','Express 5','MongoDB'],
  deep:{title:'What is in the app',steps:[['Browse','Home, shop and product detail screens.'],['Save','Favorites and a cart with sizes and quantities.'],['Order','Checkout, saved addresses and order history.'],['Manage','Admin screens to add and edit products and view orders.'],['Accounts','Sign-in and sign-up with Clerk, plus a handler that syncs users to MongoDB.']],facts:[]}},
 'acquisitions':{c:'#6d4fd1',art:'shield',tag:'A security-minded authentication API',text:['An Express 5 backend built in layers: routes, controllers, validation, services and models, with protection applied before a request reaches them.','In progress: the sign-up flow is written; sign-in and sign-out are next.'],chips:['Node.js','Express 5','Drizzle ORM','Neon Postgres','Zod','JWT','bcrypt','Arcjet','Winston','Helmet'],
  deep:{title:'Follow a sign-up request',steps:[['Headers','Helmet sets protective HTTP headers, then the body, CORS and cookies are parsed.'],['Logging','Morgan passes each request line to Winston, which writes structured JSON logs.'],['Arcjet','Shield, bot detection and a sliding-window rate limit set by role.'],['Validation','A Zod schema checks name, email, password length and role.'],['Hashing','The password is hashed with bcrypt before it is stored.'],['Database','Drizzle ORM writes the user to Neon Postgres, where email is unique.'],['Session','A signed JWT goes back in an HTTP-only, SameSite=Strict cookie.']],
  facts:[['Guest limit','5 requests a minute'],['User limit','10 requests a minute'],['Admin limit','20 requests a minute'],['Health check','GET /health reports status and uptime']]}},
 'kubernetes-demo':{c:'#0e8fa8',art:'pods',tag:'Kubernetes practice',text:['A repository set up for trying out Kubernetes. No code has been pushed to it yet.'],chips:['Kubernetes']}
};
const $=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const jump=(id)=>e=>{e.preventDefault();document.getElementById(id).scrollIntoView()};
const root=document.getElementById('projects'),idx=document.getElementById('index'),views=[];
groups.forEach(([g,names])=>{
 const col=$('div');col.append($('b','',g));idx.append(col);
 root.append($('h3','group',g));const box=$('div');root.append(box);
 names.forEach(n=>{const p=P[n],id='p-'+n;
  const a=$('a','',n);a.href='#'+id;a.onclick=jump(id);col.append(a);
  const art=$('article','proj');art.id=id;art.style.setProperty('--c',p.c);
  const v=$('div','art'),cv=document.createElement('canvas');cv.tabIndex=0;cv.setAttribute('role','img');cv.setAttribute('aria-label','Rotatable 3D model for '+n);v.append(cv,$('span','','Drag to rotate'));
  const t=$('div');t.append($('h3','',n),$('p','tag',p.tag));p.text.forEach(s=>t.append($('p','',s)));
  const ch=$('div','chips');p.chips.concat(p.note||[]).forEach(s=>ch.append($('i','',s)));t.append(ch);
  const l=$('a','btn','View on GitHub');l.href='https://github.com/joemej22-star/'+n;t.append(l);
  art.append(v,t);box.append(art);views.push({cv,p});
  if(p.deep)box.append(deep(p.deep));
 });
});
function deep(x){
 const d=$('div','deep'),f=$('div','flow'),out=$('p','flowtext');out.setAttribute('aria-live','polite');
 d.append($('h4','',x.title),f,out);
 const bs=x.steps.map(([n,s])=>{const b=$('button','',n);b.type='button';b.onclick=()=>{bs.forEach(o=>o.setAttribute('aria-pressed',o===b));out.textContent=s};f.append(b);return b});
 bs[0].click();
 if(x.facts.length){const t=$('table');x.facts.forEach(([k,v])=>{const r=t.insertRow();r.insertCell().textContent=k;r.insertCell().textContent=v});d.append(t)}
 return d;
}
if(!window.THREE)return;
const T=THREE,gl=new T.WebGLRenderer({antialias:true,alpha:true});gl.setPixelRatio(1);
const mat=c=>new T.MeshStandardMaterial({color:c,roughness:.45,metalness:.15});
const add=(g,geo,c,x=0,y=0,z=0)=>{const m=new T.Mesh(geo,mat(c));m.position.set(x,y,z);g.add(m);return m};
const box=(w,h,d)=>new T.BoxGeometry(w,h,d);
const rod=(g,a,b,c)=>{const d=b.clone().sub(a),m=add(g,new T.CylinderGeometry(.05,.05,d.length(),8),c);m.position.copy(a).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())};
const make={
 parcel(g,c){add(g,box(2.2,1.7,1.8),'#c99a62');add(g,box(.35,1.72,1.82),c);add(g,box(2.22,.35,1.82),c,0,.4);add(g,box(1,.7,1),'#d9b183',1.4,-.5,1.1).rotation.y=.4;add(g,new T.TorusGeometry(.35,.1,10,30),c,0,1.15)},
 shield(g,c){const s=new T.Shape();s.moveTo(0,1.5);s.lineTo(1.25,1);s.quadraticCurveTo(1.2,-.7,0,-1.5);s.quadraticCurveTo(-1.2,-.7,-1.25,1);s.lineTo(0,1.5);add(g,new T.ExtrudeGeometry(s,{depth:.35,bevelSize:.08,bevelThickness:.08}),c,0,0,-.18);add(g,box(.8,.65,.25),'#f4f6fb',0,-.2,.3);add(g,new T.TorusGeometry(.27,.08,10,24,Math.PI),'#f4f6fb',0,.13,.3)},
 pods(g,c){add(g,box(3.6,.15,2.4),'#2b3448',0,-1);[-1.1,0,1.1].forEach((x,i)=>[-.5,.5].forEach((z,j)=>add(g,box(.75,.75,.75),(i+j)%2?c:'#7fd4e6',x,-.5,z)));add(g,new T.TorusGeometry(.6,.1,10,7),c,0,.9);for(let i=0;i<7;i++){const a=i*Math.PI*2/7;rod(g,new T.Vector3(0,.9,0),new T.Vector3(Math.cos(a)*.85,.9+Math.sin(a)*.85,0),c)}},
 graph(g,c){const n=[[0,0,0],[1.5,.7,.3],[-1.4,.9,-.4],[-1,-1,.6],[1.1,-1,-.6],[0,1.5,.5]].map(p=>new T.Vector3(...p));n.forEach((p,i)=>add(g,new T.SphereGeometry(i?.25:.45,24,18),i?'#f4f6fb':c,p.x,p.y,p.z));n.slice(1).forEach(p=>rod(g,n[0],p,c));rod(g,n[2],n[5],c);rod(g,n[1],n[4],c)},
 target(g,c){[1.4,1,.6].forEach((r,i)=>add(g,new T.TorusGeometry(r,.12,14,60),i%2?'#f4f6fb':c));add(g,new T.OctahedronGeometry(.34),'#4cc79a');const a=new T.Vector3(1.5,1.3,1),o=new T.Vector3(.2,.2,.15);rod(g,o,a,'#2b3448')}
};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{const v=views.find(v=>v.cv===e.target);v.on=e.isIntersecting;v.dirty=true}));
views.forEach((v,i)=>{
 v.s=new T.Scene();v.g=new T.Group();v.s.add(v.g);make[v.p.art](v.g,v.p.c);
 v.s.add(new T.HemisphereLight(0xffffff,0x334466,.9));const l=new T.DirectionalLight(0xffffff,.8);l.position.set(3,5,4);v.s.add(l);
 v.cam=new T.PerspectiveCamera(35,1,.1,50);v.cam.position.set(0,1.6,7);v.cam.lookAt(0,0,0);
 v.ry=-.5;v.rx=0;v.ctx=v.cv.getContext('2d');
 let d=null;v.cv.onpointerdown=e=>{d=[e.clientX,e.clientY];v.cv.setPointerCapture(e.pointerId)};
 v.cv.onpointermove=e=>{if(!d)return;v.ry+=(e.clientX-d[0])*.01;v.rx=Math.max(-.7,Math.min(.7,v.rx+(e.clientY-d[1])*.008));d=[e.clientX,e.clientY];v.dirty=true};
 v.cv.onpointerup=v.cv.onpointercancel=()=>d=null;
 v.cv.onkeydown=e=>{const k={ArrowLeft:-.2,ArrowRight:.2}[e.key];if(k){e.preventDefault();v.ry+=k;v.dirty=true}};
 v.drag=()=>d;io.observe(v.cv);
});
(function loop(){requestAnimationFrame(loop);views.forEach(v=>{
 if(!v.on||(still&&!v.dirty))return;
 const w=v.cv.clientWidth,h=v.cv.clientHeight,r=Math.min(devicePixelRatio,1.5),W=Math.round(w*r),H=Math.round(h*r);if(!W||!H)return;
 if(v.cv.width!==W||v.cv.height!==H){v.cv.width=W;v.cv.height=H}
 if(!still&&!v.drag())v.ry+=.004;
 v.g.rotation.set(v.rx,v.ry,0);v.cam.aspect=w/h;v.cam.updateProjectionMatrix();
 gl.setSize(W,H,false);gl.render(v.s,v.cam);v.ctx.clearRect(0,0,W,H);v.ctx.drawImage(gl.domElement,0,0);v.dirty=false;
})})();
})();
