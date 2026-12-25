// Camera studies. The host provides ctx, t, ease, el and the shared controls.
buttons.push('双图巡览','资料墙拉远','前景遮挡','环形聚焦','镜头让位','沿线追踪','胶片推进','证据放大');
desc.push('先建立两者关系，再看细节，最后回到双图。','沿同一张底图退后，保留起始图的空间位置。','前层经过镜头时加速变虚，露出下一层。','利用同心圆把注意力收回中心。','主画面退到左侧，给右侧的结论让位。','沿折线下移，在每个节点短暂停靠。','沿横向胶片移动，经过中心时放大。','从整页推向被标记的关键句。');
function cameraScene(m,c,s){
 const g=ctx,pi=Math.PI,sm=(a,d)=>{let v=Math.min(1,Math.max(0,(t-a)/d));return v*v*(3-2*v)},text=(v,x,y,z,col='#111722',w=520)=>{g.fillStyle=col;g.font='900 '+z+'px system-ui';g.fillText(v,x,y,w)},rect=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 function card(i,x,y,k,rot=0){g.save();g.translate(x,y);g.scale(k,k);g.rotate(rot);rect(-215,-145,430,290,'white');rect(-204,-134,408,268,['#285ab6','#ee6049','#192237'][i%3]);g.fillStyle=c;g.beginPath();g.arc(-36,0,94,0,pi*2);g.fill();text(String(i+1).padStart(2,'0'),66,8,119,'white');g.restore()}
 let u=sm(200,690),v=sm(1150,680),z=sm(1850,510);
 if(m===4){let k=1+.55*(u-z),x=640+(u-2*v+z)*300*k;[0,1].forEach(i=>card(i,x+(i-.5)*570*k,321,k));text(s,640,626,62)}
 if(m===5){let k=2.1-1.52*sm(280,1490);for(let i=0;i<9;i++)card(i,640+(i%3-1)*461*k,329+(Math.floor(i/3)-1)*318*k,k);text(s,640,661,51)}
 if(m===6){rect(0,0,1280,720,'#103968');let a=sm(440,990);card(2,940-300*a,320,.66+.63*a);g.save();g.filter='blur('+18*a+'px)';card(0,489-1490*a,345+300*a,1.33+2*a,-a*.28);g.restore();text(s,640,627,60,'white')}
 if(m===7){rect(0,0,1280,720,'#191918');for(let i=1;i<9;i++){g.strokeStyle='#8d8982';g.beginPath();g.arc(640,360,i*(90-52*u+15*v),0,pi*2);g.stroke()}rect(300,288,680,144,c);text(s,640,360,80)}
 if(m===8){let a=sm(400,800);g.save();g.globalAlpha=a;text(s,935,340,67);rect(730,406,420*v,16,c);g.restore();card(0,640-316*a,360,2.98-1.77*a,-.09*a)}
 if(m===9){let y=325-340*(u+v);g.beginPath();g.strokeStyle='#202329';g.lineWidth=4;g.setLineDash([9,11]);for(let i=0;i<3;i++)g.lineTo(425+i%2*430,y+i*340);g.stroke();g.setLineDash([]);for(let i=0;i<3;i++){let x=425+i%2*430,h=y+i*340;rect(x-40,h-40,80,80,c);text(i+1,x,h,44);text(s,x+(i%2?-237:237),h,41,'#222',340)}}
 if(m===10){rect(0,0,1280,720,'#161b22');for(let i=0;i<5;i++){let x=640+(i-2*(u+v))*503;card(i,x,336,.83+.36*Math.max(0,1-Math.abs(x-640)/500))}text(s,640,615,51,'white')}
 if(m===11){let k=.78+.85*sm(200,950);g.save();g.translate(640,360-114*k);g.scale(k,k);rect(-390,-362,780,735,'white');for(let i=-5;i<=5;i++)if(i!==2)rect(-300,i*57,520+i*9,10,'#c6c8c4');rect(-304,85,604*v,62,c);text(s,0,114,45);g.restore()}
}
