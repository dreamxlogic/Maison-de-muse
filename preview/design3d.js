/* Maison de Muse — Sculptural Studio. Real-time WebGL design preview.
   Existing numeric design indices are kept stable for saved games. */
(function(){
'use strict';
const shapes=['Classic','Orb','Jewel','Column','Fluted oval','Petal','Decanter','Cushion','Arch','Sculpted teardrop','Ribbed column','Pebble'];
const caps=['Classic gold','Classic silver','Classic onyx','Classic rose gold','Sculptural petal','Dome','Crystal jewel','Pearl orb','Fluted crown','Ribbon bow','Stacked rings','Fan'];
const glass=['#c995a9','#d2ad69','#92aebf','#9db39a','#a383aa','#dfcead','#a96e61','#63526c','#e9e7e2','#435c4c','#b97e58','#67717f'];
const colors=['Rose','Champagne','Glacier','Sage','Lilac','Ivory','Copper','Plum','Clear','Emerald','Amber','Smoke'];
const labels=['Classic cream','Gold foil','Noir','Minimal clear','Oval seal','Double frame','Pearl embossed','Arch','Marble','Monogram','Blush','Forest'];
const packs=['Ivory','Forest','Rose','Sculpted cream','Lavender','Espresso','Ribbed ivory','Ribbon seal','Marble','Botanical','Gold constellation','Noir'];
const packColors=['#f2eadb','#52664d','#d5a0ac','#eee5d8','#b9a8bb','#49382d','#e9dac2','#ede0ce','#f5f0e8','#bac6ad','#5b6247','#292829'];
const capColors=['#c8a266','#c5cad1','#27282a','#cf9b88','#c6a063','#d1af76','#e8e6df','#ede5db','#c8aa76','#c3a078','#d2b178','#caa266'];
const outlines=[
'M37 34 Q23 34 23 49 V100 Q23 113 37 113 H83 Q97 113 97 100 V49 Q97 34 83 34Z',
'M60 34 C26 34 14 55 14 77 C14 103 32 113 60 113 C88 113 106 103 106 77 C106 55 94 34 60 34Z',
'M42 34 L78 34 103 58 91 108 29 108 17 58Z',
'M40 34 H80 Q86 34 86 41 V107 Q86 113 80 113 H40 Q34 113 34 107 V41 Q34 34 40 34Z',
'M60 34 C24 34 16 54 16 81 C16 101 35 113 60 113 C85 113 104 101 104 81 C104 54 96 34 60 34Z',
'M60 34 C39 34 30 40 22 55 Q9 72 24 95 Q40 117 60 113 Q80 117 96 95 Q111 72 98 55 Q90 40 60 34Z',
'M48 34 H72 L76 48 Q102 63 98 91 Q95 113 60 113 Q25 113 22 91 Q18 63 44 48Z',
'M34 40 Q60 28 86 40 Q105 50 105 79 Q105 107 87 113 H33 Q15 107 15 79 Q15 50 34 40Z',
'M35 113 V61 Q35 34 60 34 Q85 34 85 61 V113Z',
'M60 34 C51 44 19 66 19 88 Q19 113 60 113 Q101 113 101 88 C101 66 69 44 60 34Z',
'M35 34 H85 Q94 34 94 44 V103 Q94 113 85 113 H35 Q26 113 26 103 V44 Q26 34 35 34Z',
'M60 40 C22 37 10 58 12 83 Q15 114 60 114 Q105 114 108 83 C110 58 98 37 60 40Z'
];
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const safe=(n,a)=>Math.max(0,Math.min(a.length-1,Number.isFinite(+n)?Math.floor(+n):0));
function normalized(d){return {...d,shape:safe(d.shape,shapes),cap:safe(d.cap,caps),color:safe(d.color,glass),label:safe(d.label,labels),pack:safe(d.pack,packs)}}
let serial=0;
function flatBottle(design,id,kind='full'){
 const d=normalized(design),c=glass[d.color],m=capColors[d.cap],p=outlines[d.shape],uid='mdm'+(++serial);
 const isRib=[4,5,10].includes(d.shape);
 const capShape=d.cap===4?'<path d="M50 33Q20 22 26 7Q41 1 60 13Q78-2 96 12Q94 26 70 33Z"/>':d.cap===5?'<path d="M42 30V20Q42 4 60 4Q78 4 78 20V30Z"/>':d.cap===6?'<path d="M34 15 46 5 74 5 86 15 73 32 47 32Z"/>':[7].includes(d.cap)?'<ellipse cx="60" cy="17" rx="23" ry="16"/>':d.cap===8?'<path d="M39 30 44 5Q60 0 76 5L81 30Z"/>':d.cap===9?'<path d="M60 16Q39-2 30 8Q20 29 52 26L60 20 68 26Q100 29 90 8Q81-2 60 16Z"/>':d.cap===10?'<rect x="40" y="5" width="40" height="9" rx="4"/><rect x="38" y="15" width="44" height="8" rx="4"/><rect x="41" y="24" width="38" height="7" rx="3"/>':d.cap===11?'<path d="M51 31 26 8Q60-2 94 8L69 31Z"/>':'<rect x="43" y="6" width="34" height="27" rx="4"/>';
 const dark=[2,11].includes(d.label),labelFill=dark?'#35332f':d.label===1?'#d5b47b':d.label===10?'#f2d4d9':d.label===3?'#ffffff30':'#f8f1e5';
 const body='<path d="'+p+'" fill="url(#'+uid+'glass)" stroke="#fff" stroke-width="1.4"/><g clip-path="url(#'+uid+'clip)"><path d="M-1 71Q60 67 121 71V121H0Z" fill="'+c+'" opacity=".36"/><path d="M31 43Q24 73 32 103" stroke="white" stroke-width="5" opacity=".52" fill="none"/><path d="M88 43Q98 75 88 105" stroke="#412b28" stroke-width="3" opacity=".25" fill="none"/>'+ (isRib?Array.from({length:9},(_,i)=>'<path d="M'+(24+i*9)+' 34Q'+(15+i*11)+' 75 '+(24+i*9)+' 113" stroke="#fff" opacity=".32" fill="none" stroke-width="1.8"/>').join(''):'')+'<path d="M22 106Q60 113 98 106" stroke="white" stroke-width="4" opacity=".65" fill="none"/></g>';
 const label='<g><rect x="36" y="68" width="48" height="29" rx="'+(d.label===4?'13':'1')+'" fill="'+labelFill+'" stroke="#a58a65" stroke-width=".6"/><rect x="38" y="70" width="44" height="25" rx="'+(d.label===4?'11':'0')+'" fill="none" stroke="#a58a65" stroke-width=".35"/><text x="60" y="77" text-anchor="middle" font-size="3.8" fill="'+(dark?'#eee6d2':'#3f322b')+'" font-family="Georgia">MAISON DE MUSE</text><text x="60" y="85" text-anchor="middle" font-size="4.5" fill="'+(dark?'#eee6d2':'#3f322b')+'" font-family="Arial">'+esc((design.name||'Fragrance').slice(0,23))+'</text><text x="60" y="91" text-anchor="middle" font-size="2.6" fill="'+(dark?'#eee6d2':'#3f322b')+'">EAU DE PARFUM</text></g>';
 let part=kind==='cap'?'<g transform="translate(0 34) scale(1.0)">'+capShape+'</g>':kind==='shape'?body:body+'<rect x="49" y="29" width="22" height="8" rx="2" fill="url(#'+uid+'metal)"/><g fill="url(#'+uid+'metal)" stroke="#fff8e9" stroke-width=".4">'+capShape+'</g>'+label;
 if(kind==='cap')part='<g fill="url(#'+uid+'metal)" stroke="#fff8e9" stroke-width=".5" transform="translate(-30 22) scale(1.5)">'+capShape+'</g>';
 return '<svg viewBox="0 0 120 126" role="img" aria-label="'+esc(kind==='cap'?caps[d.cap]:kind==='shape'?shapes[d.shape]:design.name||'Perfume bottle')+'"><defs><linearGradient id="'+uid+'glass" x1="0" x2="1"><stop stop-color="#604e4d"/><stop offset=".13" stop-color="'+c+'"/><stop offset=".23" stop-color="#fffdf9"/><stop offset=".35" stop-color="'+c+'"/><stop offset=".64" stop-color="'+c+'" stop-opacity=".7"/><stop offset=".87" stop-color="#fffdf8"/><stop offset="1" stop-color="#55433e"/></linearGradient><linearGradient id="'+uid+'metal" x1="0" x2="1"><stop stop-color="#5f5140"/><stop offset=".22" stop-color="'+m+'"/><stop offset=".45" stop-color="#fff8e8"/><stop offset=".65" stop-color="'+m+'"/><stop offset="1" stop-color="#6e5844"/></linearGradient><clipPath id="'+uid+'clip"><path d="'+p+'"/></clipPath></defs>'+(kind==='full'?'<ellipse cx="60" cy="116" rx="39" ry="5" fill="#4a3024" opacity=".13"/>':'')+part+'</svg>';
}
function flatBox(d){d=normalized(d);const c=packColors[d.pack],dark=[1,5,10,11].includes(d.pack);return '<svg viewBox="0 0 100 120" aria-hidden="true"><path d="M16 16 76 16 91 27 31 27Z" fill="'+c+'" stroke="#b3a69a"/><path d="M76 16 91 27V108L76 98Z" fill="'+c+'" stroke="#b3a69a"/><rect x="16" y="16" width="60" height="92" rx="1" fill="'+c+'" stroke="#c0b5a8"/>'+(d.pack===7?'<path d="M44 16V108M16 62H76" stroke="#8c624c" stroke-width="6"/>':d.pack===6?Array.from({length:9},(_,i)=>'<path d="M'+(20+i*6)+' 18V106" stroke="#cbb69e" opacity=".65"/>').join(''):d.pack>=3?'<path d="M17 92Q72 70 68 23M18 101Q62 88 76 47" stroke="'+(dark?'#cab995':'#bca78e')+'" fill="none" stroke-width="1.5" opacity=".65"/>':'')+'<text x="46" y="49" text-anchor="middle" font-size="6" fill="'+(dark?'#eed8ad':'#68523c')+'" font-family="Georgia">MAISON</text><text x="46" y="58" text-anchor="middle" font-size="6" fill="'+(dark?'#eed8ad':'#68523c')+'">DE MUSE</text></svg>'}
function thumbnail(kind,index,design){
 let d={...design,[kind]:index};
 if(kind==='color')return '<span class="glass-swatch" style="background:'+glass[index]+'"></span>';
 if(kind==='pack')return flatBox(d);
 if(kind==='label')return '<span class="label-sample label-'+index+'">MAISON<br>DE MUSE</span>';
 return flatBottle(d,'',kind);
}
/* A physically based 3D studio, loaded only when the design screen opens. */
let engine,loading,renderer,scene,camera,env,group,host,observer,angle=-.18,token=0,drag=null;
function texture(T,canvas){const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;}
function canvas(w,h){const el=document.createElement('canvas');el.width=w;el.height=h;return el;}
function environment(T){
 // Bright photographic softboxes represented as radiance in a floating-point environment.
 const w=1024,h=512,data=new Float32Array(w*h*4);
 const panels=[[.12,.35,.075,.23,7.2],[.39,.27,.034,.21,5.8],[.61,.43,.12,.28,4.1],[.87,.32,.043,.19,8.0],[.51,.08,.24,.07,3.5]];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const u=x/w,v=y/h,i=(y*w+x)*4;let l=.32+.42*Math.max(0,Math.cos(v*Math.PI));
  for(const [cx,cy,rx,ry,power] of panels){const dx=Math.min(Math.abs(u-cx),1-Math.abs(u-cx))/rx,dy=Math.abs(v-cy)/ry;l+=power*Math.exp(-Math.pow(dx,8)-Math.pow(dy,8));}
  data[i]=l*1.04;data[i+1]=l*.99;data[i+2]=l*.93;data[i+3]=1;
 }
 const t=new T.DataTexture(data,w,h,T.RGBAFormat,T.FloatType);t.mapping=T.EquirectangularReflectionMapping;t.needsUpdate=true;return t;
}
function grain(T,size=512,style='paper'){
 const c=canvas(size,size),ctx=c.getContext('2d'),im=ctx.createImageData(size,size);
 let seed=2319;const rnd=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){let i=(y*size+x)*4;const fiber=style==='metal'?Math.sin(y*2.9+x*.035)*16:style==='stone'?Math.sin(x*.04+y*.012+Math.sin(y*.04)*3)*12:Math.sin(x*.8)*6+Math.cos(y*1.7)*5;const v=128+(rnd()-.5)*48+fiber;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255;}
 ctx.putImageData(im,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t;
}
function stoneTexture(T){
 const c=canvas(1024,1024),x=c.getContext('2d');x.fillStyle='#e9e0d3';x.fillRect(0,0,1024,1024);
 let seed=9081;const rnd=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};
 for(let i=0;i<230;i++){const a=rnd()*1024,b=rnd()*1024;x.strokeStyle=i%5===0?'rgba(145,122,96,.14)':'rgba(255,253,248,.28)';x.lineWidth=.4+rnd()*4;x.beginPath();x.moveTo(a,b);x.bezierCurveTo(a+100,b-70,a+200,b+150,a+370,b+70);x.stroke();}
 return texture(T,c);
}
function init(){
 if(loading)return loading;
 loading=import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js').then(T=>{
  engine=T;
  renderer=new T.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,3));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  scene=new T.Scene();scene.background=new T.Color('#eee9e1');env=environment(T);scene.environment=env;scene.environmentIntensity=1.35;
  camera=new T.PerspectiveCamera(33,1,.1,60);camera.position.set(2.0,2.45,7.7);camera.lookAt(0,1.42,0);
  scene.add(new T.HemisphereLight('#fff7eb','#8a7a69',.75));
  const key=new T.DirectionalLight('#fff6df',2.5);key.position.set(-4,7,5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.camera.left=-4;key.shadow.camera.right=4;key.shadow.camera.top=4;key.shadow.camera.bottom=-4;key.shadow.bias=-.0008;scene.add(key);
  const fill=new T.DirectionalLight('#fff',1.1);fill.position.set(5,3,-4);scene.add(fill);
  const ground=new T.Mesh(new T.PlaneGeometry(200,200),new T.MeshStandardMaterial({color:'#eee7dd',roughness:.58}));ground.rotation.x=-Math.PI/2;ground.position.y=-.07;ground.receiveShadow=true;scene.add(ground);
  const plinth=new T.Mesh(new T.CylinderGeometry(2.25,2.25,.16,192),new T.MeshPhysicalMaterial({map:stoneTexture(T),bumpMap:grain(T,512,'stone'),bumpScale:.008,roughness:.26,clearcoat:.35}));plinth.position.y=.03;plinth.receiveShadow=true;plinth.castShadow=true;scene.add(plinth);
  const el=renderer.domElement;el.className='render3d';el.setAttribute('aria-label','Interactive 3D bottle and packaging; drag to rotate');el.style.touchAction='pan-y';
  el.addEventListener('pointerdown',e=>{drag={x:e.clientX,angle};el.setPointerCapture(e.pointerId);});
  el.addEventListener('pointermove',e=>{if(drag&&group){angle=drag.angle+(e.clientX-drag.x)*.013;group.rotation.y=angle;draw();}});
  el.addEventListener('pointerup',()=>drag=null);el.addEventListener('pointercancel',()=>drag=null);
  observer=new ResizeObserver(()=>resize());
  return T;
 });
 return loading;
}
function draw(){if(renderer&&scene&&camera)renderer.render(scene,camera);}
function resize(){if(!host||!host.isConnected||!renderer)return;const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();draw();}
function disposeGroup(){if(!group)return;scene.remove(group);group.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){for(const m of Array.isArray(o.material)?o.material:[o.material]){for(const k of ['map','bumpMap','normalMap'])m[k]?.dispose();m.dispose();}}});group=null;}
function physical(T,color,params={}){return new T.MeshPhysicalMaterial({color,roughness:.17,metalness:0,clearcoat:.5,clearcoatRoughness:.12,...params});}
function mesh(T,geom,mat,parent,x=0,y=0,z=0){const m=new T.Mesh(geom,mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function lathe(T,points,segments=192){const v=points.map(([r,y])=>new T.Vector3(r,y,0));const curve=new T.CatmullRomCurve3(v,false,'centripetal');const p=curve.getPoints(120).map(a=>new T.Vector2(Math.max(0,a.x),a.y));p[0].x=points[0][0];p[p.length-1].x=points.at(-1)[0];return new T.LatheGeometry(p,segments);}
function roundedBox(T,w,h,depth,r=.08){
 const s=new T.Shape();const x=-w/2,y=0; r=Math.min(r,w/2,h/2);
 s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);
 const g=new T.ExtrudeGeometry(s,{depth:Math.max(.04,depth-.12),bevelEnabled:true,bevelSegments:12,steps:2,bevelSize:.055,bevelThickness:.06,curveSegments:48});g.translate(0,0,-(depth-.12)/2);return g;
}
const profiles={
 1:[[0,0],[.42,0],[.62,.13],[.79,.4],[.87,.78],[.83,1.1],[.67,1.4],[.36,1.62],[.17,1.67],[0,1.67]],
 4:[[0,0],[.42,0],[.61,.08],[.83,.38],[.88,.82],[.75,1.3],[.38,1.59],[.16,1.65],[0,1.65]],
 5:[[0,0],[.42,0],[.65,.1],[.83,.4],[.8,.98],[.61,1.36],[.35,1.62],[.17,1.65],[0,1.65]],
 6:[[0,0],[.48,0],[.65,.12],[.78,.55],[.72,.93],[.44,1.24],[.21,1.52],[.17,1.68],[0,1.68]],
 9:[[0,0],[.44,0],[.72,.13],[.86,.49],[.69,.9],[.4,1.29],[.19,1.59],[.16,1.69],[0,1.69]],
 10:[[0,0],[.56,0],[.59,.08],[.59,1.46],[.45,1.58],[.18,1.66],[0,1.66]],
 11:[[0,0],[.48,0],[.77,.14],[.94,.47],[.93,.86],[.73,1.23],[.43,1.43],[.17,1.5],[0,1.5]]
};
function bottleGeometry(T,d){
 let g;if(d.shape===0)g=roundedBox(T,1.32,1.62,.78,.14);
 else if(d.shape===2){g=lathe(T,[[0,0],[.6,0],[.72,.18],[.83,1.15],[.55,1.62],[.17,1.66],[0,1.66]],8);}
 else if(d.shape===3)g=roundedBox(T,.98,1.72,.65,.06);
 else if(d.shape===7)g=roundedBox(T,1.52,1.48,.85,.33);
 else if(d.shape===8)g=roundedBox(T,1.07,1.68,.72,.48);
 else g=lathe(T,profiles[d.shape]||profiles[1]);
 if([4,5,10].includes(d.shape)){
  const a=g.attributes.position;const n=d.shape===10?18:d.shape===5?6:14;
  for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),r=Math.hypot(x,z),theta=Math.atan2(z,x),ripple=1+(.075*Math.cos(theta*n)+.016*Math.cos(theta*n*2))*Math.min(1,r/.4)*Math.pow(Math.max(0,Math.sin(Math.PI*Math.min(1,y/1.67))),.6);a.setXYZ(i,x*ripple,y,z*ripple);}
  g.computeVertexNormals();
 }
 return g;
}
function labelTexture(T,d){
 const c=canvas(1536,930),x=c.getContext('2d'),dark=[2,11].includes(d.label),bg=d.label===1?'#d9b576':d.label===10?'#efd4d7':d.label===11?'#344d3d':dark?'#35312e':d.label===3?'rgba(255,255,255,.12)':'#f9f0e2';
 x.clearRect(0,0,c.width,c.height);x.scale(1.5,1.5);x.fillStyle=bg;
 if(d.label===4){x.beginPath();x.ellipse(512,310,495,295,0,0,Math.PI*2);x.fill();}else if(d.label===7){x.beginPath();x.roundRect(8,8,1008,604,[175,175,12,12]);x.fill();}else x.fillRect(0,0,1024,620);
 x.strokeStyle=dark?'#d7bb89':'#aa8552';x.lineWidth=d.label===5?11:4;
 if(d.label===4){x.beginPath();x.ellipse(512,310,465,265,0,0,Math.PI*2);x.stroke();}else if(d.label!==3){x.strokeRect(29,29,966,562);if([0,5,8].includes(d.label))x.strokeRect(43,43,938,534);}
 if(d.label===8){x.strokeStyle='#b9955f';x.lineWidth=3;for(let i=0;i<5;i++){x.beginPath();x.moveTo(0,80+i*70);x.bezierCurveTo(380,110+i*70,520,440-i*40,1024,470+i*23);x.stroke();}}
 x.fillStyle=dark?'#f5e5c7':'#3a3028';x.textAlign='center';x.font='40px Georgia';x.fillText('MAISON DE MUSE',512,175);
 if(d.label===9){x.font='110px Georgia';x.fillText('M',512,290);}
 x.font='bold 58px Georgia';let name=String(d.name||'Your fragrance');while(x.measureText(name).width>890&&x.font!=='bold 32px Georgia'){let n=parseInt(x.font.match(/\d+/)[0]);x.font='bold '+Math.max(32,n-2)+'px Georgia';if(n<=32)break;}x.fillText(name,512,d.label===9?395:340);
 x.font='30px Arial';x.fillText('EAU DE PARFUM · 50 ML',512,485);return texture(T,c);
}
function capMesh(T,d,parent,y){
 const metal=()=>physical(T,capColors[d.cap],{metalness:d.cap===7?.25:1,roughness:d.cap===7?.23:.19,bumpMap:grain(T,256,'metal'),bumpScale:.0015,anisotropy:d.cap===7?0:.45});
 const c=metal();mesh(T,new T.CylinderGeometry(.19,.19,.13,64),physical(T,'#c49c64',{metalness:.86,roughness:.17}),parent,0,y+.045,0);
 const cy=y+.11;
 if(d.cap<=3)mesh(T,new T.CylinderGeometry(.29,.31,.36,64),c,parent,0,cy+.18,0);
 else if(d.cap===4){
  // A continuous folded ribbon surface, with a sculpted edge and physical thickness.
  const pos=[],uv=[],idx=[],U=128,V=72;
  for(let j=0;j<=V;j++)for(let i=0;i<=U;i++){
   const u=i/U,v=j/V,a=(u-.5)*2.6;
   const width=.12+.68*Math.pow(v,.72),fold=Math.sin(u*Math.PI*5)*.09*v;
   const xx=Math.sin(a)*width,yy=v*.55+.11*Math.cos(a)*v+fold,zz=.16*Math.cos(a)+Math.sin(u*Math.PI*5)*.19*v;
   pos.push(xx,yy,zz);uv.push(u,v);
   if(i<U&&j<V){const k=j*(U+1)+i;idx.push(k,k+1,k+U+1,k+1,k+U+2,k+U+1);}
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  const m=metal();m.side=T.DoubleSide;mesh(T,g,m,parent,0,cy,0);
  const rear=mesh(T,g.clone(),metal(),parent,0,cy,-.04);rear.rotation.y=Math.PI;rear.material.side=T.DoubleSide;
 }else if(d.cap===5)mesh(T,lathe(T,[[.34,0],[.34,.12],[.32,.25],[.25,.37],[.13,.43],[0,.44]]),c,parent,0,cy,0);
 else if(d.cap===6)mesh(T,new T.IcosahedronGeometry(.39,1),physical(T,'#eee9df',{transmission:.82,thickness:.8,ior:1.6,roughness:.08}),parent,0,cy+.35,0);
 else if(d.cap===7){mesh(T,new T.SphereGeometry(.34,128,96),c,parent,0,cy+.32,0);}
 else if(d.cap===8||d.cap===11){let g=lathe(T,d.cap===8?[[.29,0],[.34,.09],[.27,.38],[.11,.48],[0,.48]]:[[.17,0],[.23,.13],[.46,.48],[.39,.51],[0,.51]],96);let a=g.attributes.position;for(let i=0;i<a.count;i++){let xx=a.getX(i),zz=a.getZ(i),r=1+.09*Math.cos(Math.atan2(zz,xx)*(d.cap===8?16:9));a.setX(i,xx*r);a.setZ(i,zz*r);}g.computeVertexNormals();mesh(T,g,c,parent,0,cy,0);}
 else if(d.cap===9){for(let i of [-1,1]){let m=mesh(T,new T.TorusGeometry(.23,.095,24,60),metal(),parent,i*.24,cy+.23,0);m.scale.set(1.1,.7,1);m.rotation.z=i*.45;}mesh(T,new T.SphereGeometry(.15,32,24),c,parent,0,cy+.22,.09);}
 else for(let i=0;i<3;i++)mesh(T,new T.TorusGeometry(.27-i*.018,.09,24,64),metal(),parent,0,cy+.1+i*.135,0).rotation.x=Math.PI/2;
}
function boxTexture(T,d){
 const c=canvas(1536,2304),x=c.getContext('2d'),col=packColors[d.pack],dark=[1,5,10,11].includes(d.pack);x.scale(1.5,1.5);x.fillStyle=col;x.fillRect(0,0,1024,1536);x.strokeStyle=dark?'#c4ae86':'#c8b7a0';x.lineWidth=3;
 if(d.pack===6){for(let i=12;i<1024;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i,1536);x.stroke();}}
 else if(d.pack===7){x.fillStyle='#8f6854';x.fillRect(730,0,125,1536);x.fillRect(0,1040,1024,95);x.fillStyle='#bc956b';x.beginPath();x.arc(792,1088,94,0,Math.PI*2);x.fill();x.fillStyle='#633d2b';x.font='80px Georgia';x.textAlign='center';x.fillText('M',792,1115);}
 else if(d.pack===10){for(let i=0;i<90;i++){let a=(i*157)%1024,b=(i*347)%1536;x.fillStyle='#bea66a';x.fillRect(a,b,5+(i%3),5+(i%3));}}
 else if([3,4,8,9,11].includes(d.pack)){for(let i=0;i<8;i++){x.beginPath();x.moveTo(0,850+i*80);x.bezierCurveTo(350,830+i*45,800,210+i*80,1024,60+i*95);x.stroke();}}
 else{x.strokeRect(42,42,940,1452);}
 x.textAlign='center';x.fillStyle=dark?'#f0d7ab':'#705439';x.font='70px Georgia';x.fillText('MAISON',512,450);x.fillText('DE MUSE',512,540);x.font='44px Georgia';let n=String(d.name||'Your fragrance');while(x.measureText(n).width>870){const z=parseInt(x.font);if(z<=20)break;x.font=(z-2)+'px Georgia';}x.fillText(n,512,780);x.font='27px Arial';x.fillText('EAU DE PARFUM · 50 ML',512,845);return texture(T,c);
}
function build(design,show){
 const T=engine,d=normalized(design);disposeGroup();group=new T.Group();scene.add(group);group.rotation.y=angle;
 if(show!=='pack'){
 const b=new T.Group();b.position.set(show==='bottle'?0:-.65,.15,.4);group.add(b);
 const g=bottleGeometry(T,d),h=[1.62,1.67,1.66,1.72,1.65,1.65,1.68,1.48,1.68,1.69,1.66,1.5][d.shape],z=[.42,.82,.76,.36,.85,.78,.69,.45,.39,.72,.58,.82][d.shape];
 const gm=physical(T,'#ffffff',{transmission:1,thickness:.45,ior:1.51,roughness:.045,transparent:false,opacity:1,attenuationColor:new T.Color(glass[d.color]),attenuationDistance:.85,dispersion:.075,clearcoat:1});
 mesh(T,g,gm,b);const liquid=mesh(T,g.clone(),physical(T,glass[d.color],{transmission:.67,thickness:.6,roughness:.055,ior:1.36}),b,0,.08,0);liquid.scale.set(.89,.76,.89);liquid.castShadow=false;const pump=mesh(T,new T.CylinderGeometry(.013,.013,h*.77,32),physical(T,'#f3eee7',{transmission:.75,roughness:.1}),b,.02,h*.51,0);pump.castShadow=false;
 const plate=mesh(T,new T.PlaneGeometry(.83,.51),new T.MeshStandardMaterial({map:labelTexture(T,d),transparent:true,roughness:.64,bumpMap:grain(T,256),bumpScale:.0015,metalness:d.label===1?.58:0,side:T.DoubleSide}),b,0,h*.52,z+.028);
 plate.castShadow=false;
 capMesh(T,d,b,h);
 }
 if(show!=='bottle'){
 const pack=new T.Group();pack.position.set(show==='pack'?0:.8,.15,-.29);group.add(pack);
 const front=new T.MeshStandardMaterial({map:boxTexture(T,d),bumpMap:grain(T,512),bumpScale:.008,roughness:.74});
 const other=new T.MeshStandardMaterial({color:packColors[d.pack],bumpMap:grain(T,512),bumpScale:.008,roughness:.75});
 mesh(T,roundedBox(T,1.28,2.6,.65,.035),other,pack);
 const face=mesh(T,new T.PlaneGeometry(1.27,2.59),front,pack,0,1.30,.337);face.castShadow=false;
 // Lid seam, raised foil motifs, embossed paper and real ribbon geometry.
 const seam=new T.MeshStandardMaterial({color:packColors[d.pack],roughness:.9});
 mesh(T,new T.BoxGeometry(1.29,.016,.66),seam,pack,0,2.36,0);
 if([3,4,9,11].includes(d.pack)){
  const relief=physical(T,packColors[d.pack],{roughness:.68,clearcoat:0});
  for(let i=0;i<5;i++){
   const pts=[];for(let j=0;j<=40;j++){let t=j/40;pts.push(new T.Vector3(-.57+1.12*t,.2+i*.18+1.25*t*t,.343));}
   mesh(T,new T.TubeGeometry(new T.CatmullRomCurve3(pts),80,.008,8,false),relief,pack);
  }
 }
 if(d.pack===7){
  const ribbon=physical(T,'#8b644d',{roughness:.43,sheen:1,sheenColor:new T.Color('#d7b9a3'),bumpMap:grain(T,256),bumpScale:.004});
  mesh(T,new T.BoxGeometry(.13,2.6,.018),ribbon,pack,.38,1.3,.354);
  mesh(T,new T.BoxGeometry(1.28,.13,.019),ribbon,pack,0,.75,.357);
  const seal=mesh(T,new T.CylinderGeometry(.15,.15,.037,96),physical(T,'#b68b60',{metalness:.85,roughness:.25}),pack,.38,.75,.38);seal.rotation.x=Math.PI/2;
 }
 }
 draw();
}
async function mount(node,design,show='both'){
 const my=++token;
 try{
  await init();if(my!==token||!node.isConnected)return;
  if(observer)observer.disconnect();host=node;host.replaceChildren(renderer.domElement);observer.observe(host);build(design,show);resize();
  node.classList.add('is-live');
 }catch(err){if(my===token&&node.isConnected){node.classList.add('no-webgl');const note=node.querySelector('.render-status');if(note)note.textContent='3D unavailable on this browser — static preview shown.';}}
}
function unmount(){token++;observer?.disconnect();host=null;disposeGroup();drag=null;}
window.Maison3D={shapes,caps,colors,glass,labels,packs,thumbnail,flatBottle,flatBox,mount,unmount,resetAngle(){angle=-.18;if(group){group.rotation.y=angle;draw();}}};
})();
