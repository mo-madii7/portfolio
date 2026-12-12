/* Preview 3 — motion choreography (self-hosted Motion via window.Motion) */
(function(){
  var M = window.Motion || null;
  var SHOT = /[?&]p3shot=1/.test(location.search);
  if (SHOT) document.documentElement.classList.add('p3-shot');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || SHOT;
  var $ = function(s,r){return (r||document).querySelector(s)};
  var $$ = function(s,r){return [].slice.call((r||document).querySelectorAll(s))};

  /* ---------- chrome: progress bar, nav state, badge, cue ---------- */
  var bar = document.createElement('div'); bar.id='p3-bar'; document.body.appendChild(bar);
  function onScroll(){
    var h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h>0 ? Math.min(100, (scrollY/h)*100) : 0) + '%';
    document.documentElement.classList.toggle('p3-scrolled', scrollY > 40);
  }
  addEventListener('scroll', onScroll, {passive:true}); onScroll();

  var badge = document.createElement('div');
  badge.id='pv-badge';
  badge.innerHTML = '<b>●</b> معاينة تصميم · Design preview, not the live site';
  document.body.appendChild(badge);

  var hero = $('.pf-hero');
  if (hero && !reduce){
    var cue = document.createElement('div'); cue.className='p3-cue';
    cue.innerHTML = 'SCROLL<span></span>'; hero.appendChild(cue);
  }

  /* ---------- hero entrance ---------- */
  var items = $$('.pf-hero-top, .pf-hero-en, .pf-hero-name, .pf-hero-role, .pf-hero-intro, .pf-pills-v2, .pf-quiet, .pf-hero-ring, .pf-chip');
  if (M && !reduce){
    M.animate(items, {opacity:[0,1], transform:['translateY(28px) scale(.985)','none']},
      {duration:.9, delay:M.stagger(0.06, {start:0.1}), easing:[.16,1,.3,1]});
    var photo = $('.pf-hero-photo');
    if (photo) M.animate(photo, {scale:[1.12,1]}, {duration:1.6, easing:[.16,1,.3,1]});
  } else {
    items.forEach(function(el){ el.style.opacity=1; });
  }

  /* ---------- cursor spotlight ---------- */
  if (!reduce && matchMedia('(pointer:fine)').matches){
    var spot = document.createElement('div');
    spot.style.cssText='position:fixed;left:0;top:0;width:520px;height:520px;margin:-260px 0 0 -260px;border-radius:50%;pointer-events:none;z-index:3;opacity:.5;transition:opacity .4s;background:radial-gradient(circle,rgba(255,170,60,.16),transparent 65%)';
    document.body.appendChild(spot);
    addEventListener('pointermove', function(e){ spot.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'; }, {passive:true});
  }

  /* ---------- sticky case-study stack ---------- */
  $$('.pf-case').forEach(function(card, idx, all){});
  var groups = {};
  $$('.pf-case').forEach(function(card){
    var p = card.parentElement; (groups[p.__p3id || (p.__p3id = Math.random())] = groups[p.__p3id] || {p:p, list:[]}).list.push(card);
  });
  Object.keys(groups).forEach(function(k){
    var g = groups[k];
    if (g.list.length < 2) return;
    var wrap = document.createElement('div'); wrap.className='p3-stack';
    g.p.insertBefore(wrap, g.list[0]);
    g.list.forEach(function(c,i){ c.style.setProperty('--i', i); wrap.appendChild(c); });
    if (!reduce && innerWidth > 900){
      var onStack = function(){
        g.list.forEach(function(c,i){
          var next = g.list[i+1];
          if (!next) return;
          var r = c.getBoundingClientRect();
          var nr = next.getBoundingClientRect();
          var top = 76 + i*10;
          var p = Math.min(1, Math.max(0, (top - nr.top + 40) / 320));
          c.style.transform = 'scale(' + (1 - p*0.06) + ') translateY(' + (-p*10) + 'px)';
          c.style.filter = 'brightness(' + (1 - p*0.28) + ')';
          c.style.opacity = String(1 - p*0.35);
        });
      };
      addEventListener('scroll', onStack, {passive:true}); onStack();
    }
  });

  /* ---------- reveals ---------- */
  var revealTargets = $$('.pf-services, .pf-shead, .pf-scard, .pf-feat-card, .pf-testi-card, .pf-vid-card, .pf-about-p, .pf-novels-grid > *, .pf-partners-grid > *, .pf-casehead');
  revealTargets.forEach(function(el){ if(!el.classList.contains('p3-rv')) el.classList.add('p3-rv'); });
  if ('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('p3-in'); io.unobserve(e.target); } });
    }, {rootMargin:'0px 0px -12% 0px', threshold:0.08});
    revealTargets.forEach(function(el){ io.observe(el); });
  } else { revealTargets.forEach(function(el){ el.classList.add('p3-in'); }); }

  /* ---------- magnetic + spring press ---------- */
  var pills = $$('.pf-pill, .pf-cs-btn, .pf-quiet');
  if (M && !reduce && matchMedia('(pointer:fine)').matches){
    pills.forEach(function(el){
      el.addEventListener('pointermove', function(e){
        var r = el.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width/2)) / r.width * 10;
        var dy = (e.clientY - (r.top + r.height/2)) / r.height * 8;
        M.animate(el, {x:dx, y:dy}, {duration:.25, easing:'ease-out'});
      });
      el.addEventListener('pointerleave', function(){
        M.animate(el, {x:0, y:0}, {type:'spring', stiffness:260, damping:18});
      });
    });
  }
  if (M && !reduce){
    pills.forEach(function(el){
      el.addEventListener('pointerdown', function(){ M.animate(el, {scale:.96}, {duration:.12}); });
      el.addEventListener('pointerup', function(){ M.animate(el, {scale:1}, {type:'spring', stiffness:320, damping:16}); });
    });
  }

  /* ---------- hero parallax ---------- */
  var visual = $('.pf-hero-visual');
  if (visual && !reduce && innerWidth > 900){
    var pv = function(){
      var y = Math.min(220, scrollY * 0.18);
      visual.style.transform = 'translateY(' + y + 'px)';
    };
    addEventListener('scroll', pv, {passive:true});
  }


  /* ---------- scroll-linked hero cinematic ---------- */
  (function(){
    var name=$('.pf-hero-name'), intro=$('.pf-hero-copy'), hero=$('.pf-hero');
    if(!hero||reduce) return;
    var tick=function(){
      var y=scrollY;
      var p=Math.min(1, y/Math.max(1,hero.offsetHeight*0.9));
      if(name){ name.style.transform='translateY('+(p*-70)+'px) scale('+(1-p*0.12)+')'; name.style.opacity=String(1-p*0.85); }
      if(intro){ intro.style.transform='translateY('+(p*40)+'px)'; }
    };
    addEventListener('scroll', tick, {passive:true}); tick();
  })();

  /* ---------- heading clip reveal ---------- */
  (function(){
    if(reduce) return;
    $$('.pf-shead-title, .pf-vidgroup-title').forEach(function(h){
      h.style.willChange='transform,opacity';
      var io=new IntersectionObserver(function(es){
        es.forEach(function(e){
          if(!e.isIntersecting) return;
          var el=e.target;
          if(M){ M.animate(el,{opacity:[0,1],y:[26,0],filter:['blur(6px)','blur(0px)']},{duration:.85,easing:[.16,1,.3,1]}); }
          else { el.style.opacity=1; }
          io.unobserve(el);
        });
      },{threshold:.15});
      io.observe(h);
    });
  })();

  /* ---------- counters tick on view ---------- */
  if (M && !reduce){
    $$('.pf-chip b, .pf-scard-num').forEach(function(el){
      if (!el.__p3done){
        el.__p3done = true;
        M.animate(el, {opacity:[0,1], y:[10,0]}, {duration:.7, easing:[.16,1,.3,1]});
      }
    });
  }
})();
