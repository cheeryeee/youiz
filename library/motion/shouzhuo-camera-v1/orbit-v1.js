function orbit(t,span=1.52,side=1){
 const u=Math.min(1,Math.max(0,t/span)),mix=u*u*(3-2*u), arc=Math.sin(Math.PI*mix)
 return {mix,dx:side*(-.68*(1-mix)+1.94*arc),dy:1.9*arc,dz:-.6*arc,roll:side*(-.15*(1-mix)+.045*arc)}
}
if(typeof module!=='undefined')module.exports=orbit
