(()=>{
 const $=s=>document.querySelector(s);
 const ar=document.documentElement.lang==='ar', calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const preview=$('.screen video'),toggle=$('#pauseFilm'),dialog=$('#theater'),player=$('#theater video');
 let paused=calm||navigator.connection?.saveData,visible=false;
 function playback(){
   if(!paused&&visible&&!dialog.open&&!document.hidden)preview.play().catch(()=>{paused=true;paint()});
   else preview.pause();
   paint();
 }
 function paint(){
   toggle.textContent=paused?'▶':'Ⅱ';
   toggle.setAttribute('aria-label',paused?(ar?'تشغيل المعاينة':'Play preview'):(ar?'إيقاف المعاينة':'Pause preview'));
 }
 toggle.onclick=()=>{paused=!paused;playback()};
 preview.ontimeupdate=()=>$('.transport progress').value=preview.currentTime;
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;playback()}).observe(preview);
 document.addEventListener('visibilitychange',playback);
 $('.screen').onclick=()=>{dialog.showModal();playback();player.currentTime=0;player.play().catch(()=>{})};
 $('#theater button').onclick=()=>dialog.close();
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
 dialog.onclose=()=>{player.pause();playback()};
 const scene=$('.scene'),model=$('.model');
 let yaw=-23,pitch=-18,design='35',drag,frame;
 function draw(){
    model.style.transform='rotateX('+pitch+'deg) rotateY('+yaw+'deg)';
    const x=pitch*Math.PI/180,y=yaw*Math.PI/180;
    const sin=Math.sin,cos=Math.cos;
    const light=(a,b,c)=>.78+.21*(c*cos(x)-b*sin(x))-.19*(b*cos(x)+c*sin(x))-.12*a;
    const levels=[light(sin(y),0,cos(y)),light(cos(y),0,-sin(y)),light(-cos(y),0,sin(y)),light(0,-1,0),light(0,1,0),light(-sin(y),0,-cos(y))];
    [...model.children].forEach((p,i)=>p.style.filter='brightness('+levels[i]+')');
 }
 function build(){
    // UV rectangles measured on the 600 × 464 flat carton artwork.
    const s=Math.min(scene.clientWidth*.6/256,scene.clientHeight*.64/190);
    model.replaceChildren();
    for(const [x,y,w,h,rotation,depth] of [
      [173,134,256,190,'',31],[431,134,62,190,'rotateY(90deg)',128],
      [109,134,62,190,'rotateY(-90deg)',128],[173,71,256,62,'rotateX(90deg)',95],
      [173,326,256,62,'rotateX(-90deg)',95],[0,0,256,190,'rotateY(180deg)',31]]){
      const p=document.createElement('div');
      Object.assign(p.style,{width:w*s+.4+'px',height:h*s+.4+'px',left:-w*s/2+'px',top:-h*s/2+'px',
       transform:rotation+' translateZ('+depth*s+'px)'});
      if(rotation!=='rotateY(180deg)'){
        p.style.backgroundImage='url("assets/pack/pk-'+design+'.webp")';
        p.style.backgroundSize=600*s+'px '+464*s+'px';
        p.style.backgroundPosition=-x*s+'px '+(-y*s)+'px';
      }
      model.append(p)
    }
    draw()
 }
 new ResizeObserver(build).observe(scene);
 function move(y,x){
   cancelAnimationFrame(frame);
   let sy=yaw,sx=pitch,t=performance.now();
   function tick(now){
     const k=calm?1:1-Math.pow(1-Math.min(1,(now-t)/480),3);
     yaw=sy+(y-sy)*k;pitch=sx+(x-sx)*k;draw();
     if(k<1)frame=requestAnimationFrame(tick);
   }
   frame=requestAnimationFrame(tick)
 }
 document.querySelectorAll('[data-pack]').forEach(b=>b.onclick=()=>{
   $('[data-pack][aria-pressed=true]').setAttribute('aria-pressed','false');
   design=b.dataset.pack;b.setAttribute('aria-pressed','true');build();move(-23,-18);
 });
 scene.onpointerdown=e=>{cancelAnimationFrame(frame);scene.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]};
 scene.onpointermove=e=>{if(!drag)return;yaw=drag[2]+(e.clientX-drag[0])*.7;pitch=drag[3]-(e.clientY-drag[1])*.65;draw()};
 scene.onlostpointercapture=()=>drag=null;
 $('#prevSide').onclick=()=>move(yaw-90,pitch);
 $('#nextSide').onclick=()=>move(yaw+90,pitch);
 $('#homeSide').onclick=()=>move(-23,-18);
 scene.onkeydown=e=>{
   if(!e.key.startsWith('Arrow'))return;
   e.preventDefault();move(yaw+(e.key==='ArrowRight'?25:e.key==='ArrowLeft'?-25:0),pitch+(e.key==='ArrowUp'?25:e.key==='ArrowDown'?-25:0))
 };
})();
