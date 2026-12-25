// Motion Lab • Three.js r160. Local scene coordinates, y up, camera toward -Z.
function createDepth(width=1280,height=720){
 const T=THREE, renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
 renderer.setSize(width,height);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 let scene,cam,rig,index='',move;
 function mesh(g,c,x,y,z,parent=rig,roughness=.61){
  let mat=new T.MeshStandardMaterial({color:c,roughness,metalness:roughness<.4?.38:0});
  let o=new T.Mesh(g,mat);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
 function box(w,h,d,c,x,y,z,parent=rig,b=.07){
  const p=new T.Shape(),a=w/2-b,f=h/2-b,r=Math.min(b,a*.45,f*.45);
  p.moveTo(-a+r,-f);p.lineTo(a-r,-f);p.quadraticCurveTo(a,-f,a,-f+r);p.lineTo(a,f-r);p.quadraticCurveTo(a,f,a-r,f);p.lineTo(-a+r,f);p.quadraticCurveTo(-a,f,-a,f-r);p.lineTo(-a,-f+r);p.quadraticCurveTo(-a,-f,-a+r,-f);
  return mesh(new T.ExtrudeGeometry(p,{depth:d,bevelThickness:b,bevelSize:b,bevelSegments:4,curveSegments:5}),c,x,y,z,parent)}
 function ink(txt,w,h,x,y,z,col='#231f1d',parent=rig){
  let a=document.createElement('canvas');a.width=1024;a.height=Math.max(52,Math.round(1024*h/w));let g=a.getContext('2d');
  g.fillStyle=col;g.font='900 '+Math.round(a.height*.76)+'px "Microsoft YaHei",system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,512,a.height*.48,998);
  let m=new T.CanvasTexture(a);m.colorSpace=T.SRGBColorSpace;m.anisotropy=4;
  let p=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:m,transparent:true,depthWrite:false}));p.position.set(x,y,z);parent.add(p);return p}
 function build(n,text,color){
  if(scene)scene.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()});
  scene=new T.Scene();cam=new T.PerspectiveCamera(34,width/height,.1,90);rig=new T.Group();scene.add(rig);
  let night=n==1||n==4,white=0xfff9eb,dark=0x222531,accent=color,orange='#b84812';
  scene.background=new T.Color(night?0x10111b:0xece7db);
  scene.add(new T.HemisphereLight(0xfffaff,0xc8bda7,night?1.25:1.85));
  let key=new T.DirectionalLight(0xfff2df,2.15);key.position.set(-5,8,10);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-9,right:9,top:9,bottom:-9,far:42});key.shadow.bias=-.00022;scene.add(key);
  let rim=new T.DirectionalLight(0xb5d6ff,1.45);rim.position.set(6,3,-3);scene.add(rim);
  function floor(y){let p=mesh(new T.PlaneGeometry(90,90),night?0x161724:0xeee8da,0,y,0,scene);p.rotation.x=-Math.PI/2;p.castShadow=false}
  const sm=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
  if(n===0){
   floor(-.12);rig.rotation.x=-Math.PI/2;
   box(5.85,8.9,.06,white,0,0,.06,rig,.024);
   ink('合作清单',4.9,.89,0,3.36,.16);
   ['01    春晚合作','02    品牌共创','03    联名潮玩'].forEach((s,i)=>ink(s,4.8,.65,0,1.98-i*1.04,.16));
   for(let i=0;i<29;i++)box(.098,.018,.01,dark,-2.4+i*.17,-.94,.15,rig,.004);
   ink('能确认的是',4.3,.47,0,-1.53,.16,orange);ink(text,5.25,1.24,0,-2.65,.16);
   move=u=>{let q=sm(u*1.36);cam.position.set(1.85*(1-q),7.7-.6*q,2+3.55*q);cam.lookAt(0,0,-1.1+3.45*q);rig.rotation.z=-.11*(1-q)}
  }else if(n===1){
   floor(-1.68);
   for(let [r,y,h,c] of [[2.8,-1.45,.43,dark],[2.72,-1.19,.12,white],[2.74,-1.05,.19,0x393b46]]){
    let disk=mesh(new T.CylinderGeometry(r,r,h,96),c,0,y,0,scene,.31);if(c===white)disk.material.emissive.set(0xffe0a3)}
   box(2.32,2.36,2.28,0x313542,0,.27,-1.14,rig,.065);
   box(2.47,.49,2.45,accent,0,1.41,-1.225);
   ink('?',1.7,1.65,0,.18,1.226,'#fff9e7');ink(text,2.04,.37,0,-.61,1.227,'#fff9e7');
   for(let j=0;j<5;j++)box(.34,.055,.02,accent,1.22,j*.17-.6,0,rig,.012).rotation.y=Math.PI/2;
   move=u=>{let q=sm(u*1.25);cam.position.set(4.5-6*q,3.35-1.32*q,7.3+1.45*q);cam.lookAt(0,.08,0);rig.rotation.y=-.18+.54*u;rig.children[1].position.y=1.41+.43*Math.sin(q*Math.PI)}
  }else if(n===2){
   floor(-.38);rig.rotation.x=-Math.PI/2;box(9,4.2,.28,0xd5cbb9,0,0,-.25);
   box(8.82,4.04,.12,white,0,0,.1);
   let pad=new T.Group();rig.add(pad);box(4.38,2.21,.35,0xf5edd9,-1.79,-.1,.37,pad,.15);
   ink(text,3.88,.88,-1.79,-.1,.89,'#181917',pad);
   ink('观众反感',3.32,.77,2.07,.28,.31);ink('唯一原因？',3.32,.54,2.08,-.52,.31,orange);
   let light=mesh(new T.CylinderGeometry(.09,.09,.08,32),accent,-3.7,1.53,.34);light.rotation.x=Math.PI/2;
   move=u=>{let q=sm(u*1.55);cam.position.set(-3.1+3.4*q,5.5+3.95*q,3.6+1.01*q);cam.lookAt(-1.65+1.69*q,0,.2);pad.position.z=.43*(1-q)-.19*Math.sin(sm((u-.52)*4)*Math.PI);rig.rotation.z=.06*(1-q)}
  }else if(n===3){
   floor(-1.25);rig.rotation.x=-1.27;let stack=[];
   ['官方资料','品牌发布','网络争议','历史案例'].forEach((s,i)=>{
    let g=new T.Group();rig.add(g);stack.push(g);box(3.92,2.38,.09,white,0,0,0,g);box(.68,.61,.08,accent,-1.32,.56,.16,g);ink('0'+(i+1),.54,.38,-1.32,.56,.33,'#161820',g);ink(i===0?text:s,2.35,.57,.42,.54,.19,'#161820',g);
    for(let j=0;j<3;j++)box(3.2-.35*j,.065,.012,0xbcb7ac,-.17*j,-.12-.31*j,.17,g,.008)
   });
   move=u=>{let q=sm(u*1.26);stack.forEach((g,i)=>{let a=sm((u-i*.132)*2.8);g.position.set((i%2*2-1)*2.13*a,(i<2?1:-1)*1.32*a,.38*(3-i)*(1-a));g.rotation.z=(i-1.5)*.12*(1-a)});cam.position.set(-1.55+1.6*q,6.7+3.8*q,4.4-1.24*q);cam.lookAt(0,0,0);rig.rotation.z=-.19*(1-q);stack[3].visible=u>.08}
  }else{
   box(9,5,.27,dark,0,0,-.45);let groups=[];
   ['喜羊羊','羊墩墩','冰墩墩'].forEach((s,i)=>{let g=new T.Group();rig.add(g);groups.push(g);box(8.65,1.39,.22,0x383a45,0,0,0,g);ink(i===0?text:s,2.42,.64,-2.7,0,.31,'white',g);box(.04,.85,.02,accent,-1.27,0,.32,g,.008);ink(['商业联名','盲盒与隐藏款','一墩难求'][i],4.32,.64,1.46,0,.31,'#fff2d4',g)});
   move=u=>{let q=sm(u*1.43);cam.position.set(3*(1-q),2*(1-q),9.8+1.6*q);cam.lookAt(0,0,0);groups.forEach((g,i)=>{g.position.set(13*(1-sm((u+.23-.14*i)*3)),1.55*(1-i),.06);})}
  }
 }
 return function(n,u,text,color='#ffa82e',useOrbit=false){let k=[n,text,color].join('|');if(k!==index){build(n,text,color);index=k}move(useOrbit?1:u);if(useOrbit){const m=orbit(u*2.4);cam.position.lerpVectors(new T.Vector3(.3,1.55,3.8),cam.position.clone(),m.mix);cam.position.add(new T.Vector3(m.dx,m.dy,m.dz));cam.lookAt(0,.08,0);cam.rotateZ(m.roll)}renderer.render(scene,cam);return renderer.domElement}
}



