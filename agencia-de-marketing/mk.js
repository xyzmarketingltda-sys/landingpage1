(function(){
  var still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // fundo de conexões
  var c=document.getElementById('sky');
  if(c){var x=c.getContext('2d'),w,h,pts=[],dpr=Math.min(window.devicePixelRatio||1,2);
    var size=function(){w=c.width=innerWidth*dpr;h=c.height=innerHeight*dpr;var n=Math.min(110,Math.round(innerWidth*innerHeight/14000));pts=[];for(var i=0;i<n;i++)pts.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.15*dpr,vy:(Math.random()-.5)*.15*dpr,r:(Math.random()*1.2+.3)*dpr});};
    var draw=function(){x.clearRect(0,0,w,h);var L=130*dpr;for(var i=0;i<pts.length;i++){var p=pts[i];if(!still){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;}
      x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill();
      for(var j=i+1;j<pts.length;j++){var q=pts[j],dx=p.x-q.x,dy=p.y-q.y,d=dx*dx+dy*dy;if(d<L*L){x.strokeStyle='rgba(255,255,255,'+(.10*(1-Math.sqrt(d)/L))+')';x.lineWidth=dpr*.6;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke();}}}
      if(!still&&!document.hidden)requestAnimationFrame(draw);};
    size();draw();addEventListener('resize',function(){size();if(still)draw();});
    document.addEventListener('visibilitychange',function(){if(!document.hidden&&!still)draw();});}
  // cliques no WhatsApp
  document.querySelectorAll('[data-wa]').forEach(function(a){a.addEventListener('click',function(){try{fbq('track','Contact')}catch(e){}});});
  // formulário de proposta: monta a mensagem e abre o WhatsApp
  document.querySelectorAll('[data-lead]').forEach(function(f){f.addEventListener('submit',function(ev){ev.preventDefault();var d=new FormData(f),g=function(k){return (d.get(k)||'').trim()};
    var m='Olá! Sou '+g('nome')+(g('empresa')?', da '+g('empresa'):'')+', de '+g('cidade')+'. Quero uma proposta de marketing. Interesse: '+g('servico')+'.';
    try{fbq('track','Lead')}catch(e){}
    window.open('https://wa.me/5512996816324?text='+encodeURIComponent(m),'_blank','noopener');});});
  // demonstração da busca na página inicial
  var el=document.querySelector('[data-type]');
  if(el&&!still){var box=el.closest('.serp'),qs=['pizzaria perto de mim','advogado em São José dos Campos','academia em Jacareí','pousada em Ubatuba','dentista em Taubaté'],i=0;
    var run=function(){if(i>=qs.length)return;var q=qs[i++],n=0;box.classList.add('typing');el.textContent='';
      (function t(){if(n<=q.length){el.textContent=q.slice(0,n++);setTimeout(t,55);}else{box.classList.remove('typing');setTimeout(run,2600);}})();};
    setTimeout(run,2200);}
})();
