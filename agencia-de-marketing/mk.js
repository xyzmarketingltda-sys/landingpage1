(function(){
  var c=document.getElementById('sky'); if(!c) return; var x=c.getContext('2d'), w, h, pts=[], dpr=Math.min(window.devicePixelRatio||1,2);
  var still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size(){w=c.width=innerWidth*dpr;h=c.height=innerHeight*dpr;var n=Math.round(innerWidth*innerHeight/14000);pts=[];for(var i=0;i<n;i++)pts.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.15*dpr,vy:(Math.random()-.5)*.15*dpr,r:(Math.random()*1.2+.3)*dpr});}
  function draw(){x.clearRect(0,0,w,h);var L=130*dpr;for(var i=0;i<pts.length;i++){var p=pts[i];if(!still){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;}
    x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill();
    for(var j=i+1;j<pts.length;j++){var q=pts[j],dx=p.x-q.x,dy=p.y-q.y,d=dx*dx+dy*dy;if(d<L*L){x.strokeStyle='rgba(255,255,255,'+(.10*(1-Math.sqrt(d)/L))+')';x.lineWidth=dpr*.6;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke();}}}
    if(!still)requestAnimationFrame(draw);}
  size();draw();addEventListener('resize',function(){size();if(still)draw();});
  document.querySelectorAll('[data-wa]').forEach(function(a){a.addEventListener('click',function(){try{fbq('track','Contact')}catch(e){}});});
})();
