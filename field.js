// The project anchors stay readable while the graph rotates in model space.
;(()=>{
 const canvas=document.getElementById('neural-map')
 const c=canvas.getContext('2d')
 if(!c)return
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const {sin,cos,PI,min,max,sqrt}=Math
 let seed=855
 const rand=()=> (seed=(1664525*seed+1013904223)>>>0)/4294967296
 const stars=Array.from({length:850},()=>[rand()*PI*2,110+rand()*124,rand()])
 const cloud=Array.from({length:3400},(_,i)=>{
   const y=rand()*2-1,r=sqrt(1-y*y),t=rand()*2*PI
   const d=103+(rand()-.5)*6+5*sin(5*t+6*y)*cos(y*7)
   return [r*cos(t)*d,y*d,r*sin(t)*d,i<155?2+rand():rand()*1.35]
 })
 const edges=[]
 for(let i=0;i<155;i++)for(let j=0;j<i;j++){
   if(Math.hypot(...cloud[i].slice(0,3).map((v,k)=>v-cloud[j][k]))<39)edges.push([i,j])
 }
 let p=0,target=0,raf=0,time=0,visible=true
 function draw(){
   const scale=min(canvas.width,canvas.height*1.03)/500
   c.setTransform(1,0,0,1,0,0)
   c.clearRect(0,0,canvas.width,canvas.height)
   c.setTransform(scale,0,0,scale,canvas.width/2,canvas.height/2-5*scale)
   const ink=c.createLinearGradient(-105,-80,100,70)
   ink.addColorStop(0,'#46faff');ink.addColorStop(.48,'#64b6ff');ink.addColorStop(1,'#be7bff')
   c.strokeStyle=c.fillStyle=ink
   function dot(x,y,r){c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()}
   for(const [t,r,k] of stars){
     c.globalAlpha=k*.65
     dot(r*cos(t+p*.3),r*sin(t+p*.3),k*.98)
   }
   for(const r of [119,128,190,206]){
     c.globalAlpha=r===190?.48:.25;c.lineWidth=.9
     c.setLineDash(r===206||r===119?[1,4]:[])
     c.beginPath();c.arc(0,0,r,0,2*PI);c.stroke()
   }
   c.setLineDash([])
   for(let i=0;i<8;i++){
     const t=(i-2.5)*PI/4
     c.save();c.rotate(t)
     c.globalAlpha=.82;c.lineWidth=1.35
     c.beginPath();c.moveTo(100,0);c.lineTo(190,0);c.stroke()
     dot(128,0,2.7);dot(100+(i*.31+p*2)%1*73,0,2)
     if(i%2===0){
       c.beginPath();c.arc(0,0,190,0,PI/4);c.lineWidth=2.3;c.stroke()
     }
     c.restore()
   }
   c.globalAlpha=1
   const glow=c.createRadialGradient(0,0,0,0,0,145)
   glow.addColorStop(0,'#041633');glow.addColorStop(.69,'#2468cb70');glow.addColorStop(1,'#406eff00')
   c.fillStyle=glow;dot(0,0,145);c.fillStyle=ink
   const a=cos(4*p),b=sin(4*p),u=cos(p+.3),v=sin(p+.3)
   const q=cloud.map(([x,y,z,r])=>{
     const d=x*b+z*a
     return [x*a-z*b,y*u-d*v,y*v+d*u,r]
   })
   c.lineWidth=.95
   for(const [i,j] of edges){
     const [x,y,z]=q[i],[X,Y,Z]=q[j]
     c.globalAlpha=.36+(z+Z)*.00145
     c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()
   }
   c.globalCompositeOperation='lighter'
   for(const [x,y,z,r] of q){
     c.globalAlpha=.55+z*.0038
     dot(x,y,r)
     if(r>2&&z>0){
       c.globalAlpha=.12;dot(x,y,r*2.6)
       c.globalAlpha=.94;c.fillStyle='#deffff';dot(x,y,r*.57);c.fillStyle=ink
     }
   }
   c.globalAlpha=1;c.globalCompositeOperation='source-over'
 }
 function frame(t){
   raf=0
   if(!visible)return
   p+=(target-p)*(1-Math.exp(-min(64,time?t-time:16)/76))
   time=t
   if(Math.abs(target-p)<.0002){p=target;time=0}
   else raf=requestAnimationFrame(frame)
   draw()
 }
 function update(force=false){
   const box=canvas.getBoundingClientRect()
   const distance=max(1,box.bottom+scrollY-document.querySelector('header').offsetHeight)
   target=motion.matches?0:max(0,min(1,scrollY/distance))
   if(force||motion.matches)p=target
   if(visible&&!raf&&(force||p!==target))raf=requestAnimationFrame(frame)
 }
 function resize(){
   const ratio=min(2,devicePixelRatio)
   canvas.width=Math.round(canvas.clientWidth*ratio)
   canvas.height=Math.round(canvas.clientHeight*ratio)
   update(true)
 }
 new ResizeObserver(resize).observe(canvas)
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;update(true)}).observe(canvas)
 addEventListener('scroll',()=>update(),{passive:true})
 motion.addEventListener('change',()=>update(true))
 resize()
})()
