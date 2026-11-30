(()=>{
  'use strict';
  const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const state={role:'ip',energy:0,spinning:false};
  const roleNames={ip:'个人 IP 新手',commerce:'电商与实体商家',creator:'设计师与创作者'};
  const roleShort={ip:'IP',commerce:'SHOP',creator:'PRO'};
  const roleMissions={ip:'主线任务：从 0 开起自己的账号',commerce:'主线任务：让商品卖点变成视频',creator:'主线任务：用 AI 放大专业能力'};
  const roleColors={ip:'#7de8ee',commerce:'#ff714b',creator:'#ff9cce'};
  let toastTimer;
  function toast(text){const el=$('#toast');el.textContent=text;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2100)}
  function confetti(count=26){if(reduced)return;const fx=$('#fx'),colors=['#ffe14a','#7de8ee','#ff714b','#ff9cce','#8ce0a7','#9b72ff'];for(let i=0;i<count;i++){const p=document.createElement('i');p.className='confetti';p.style.setProperty('--c',colors[i%colors.length]);p.style.setProperty('--x',(Math.random()*700-350)+'px');p.style.setProperty('--y',(Math.random()*500-280)+'px');p.style.setProperty('--r',(Math.random()*900-450)+'deg');fx.append(p);setTimeout(()=>p.remove(),950)}}
  function energy(add){state.energy=Math.min(999,state.energy+add);const n=String(state.energy).padStart(3,'0');$('#energy').textContent=n;$('#skillEnergy').textContent=n}

  // 角色、3D视角和题组联动
  $$('.role-card').forEach(card=>card.addEventListener('click',()=>selectRole(card.dataset.role,true)));
  $$('.view-btn').forEach(btn=>btn.addEventListener('click',()=>selectRole(btn.dataset.view,true)));
  function selectRole(role,notify){state.role=role;document.documentElement.style.setProperty('--dynamic',roleColors[role]);$$('.role-card').forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.role===role)));$$('.view-btn').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===role)));$('#currentRole').textContent=roleNames[role];$('#deckRole').textContent=roleNames[role];$('#roleMission').textContent=roleMissions[role];$('#hudRole').textContent='PLAYER · '+roleShort[role];if(window.setWorldTheme)window.setWorldTheme(role);if(notify){energy(5);toast('已选择「'+roleNames[role]+'」 · 新题组已装入')};const first=ideas[role];paintIdea(first.topics[0],first.hooks[0],first.formats[0])}

  // 本地预设灵感游戏机
  const ideas={
    ip:{topics:['下班后的一人创作实验','我的专业如何变成内容','零基础做账号的第一天','不用露脸的经验分享'],hooks:['如果你也一直想做账号，却迟迟没开始…','别急着买设备，先完成这一条','我把一个人的创作流程拆成了 4 步','今天只解决一个问题：拍什么'],formats:['AI 数字人口播','图文转视频','屏幕录制 + 配音','三幕式短片']},
    commerce:{topics:['一个商品的 3 种卖点表达','店里最常被问的问题','30 秒看懂产品细节','一条视频还原真实使用场景'],hooks:['别再只拍产品正面了','顾客真正想看的不是参数','同一件货，换个表达就完全不一样','如果只剩 30 秒，先展示这一点'],formats:['产品特写 + 字幕','真实场景演示','前后对比','AI 商品短片']},
    creator:{topics:['把熬夜改稿做成幕后记录','一个作品的诞生过程','专业术语翻译成大白话','用 AI 重做一次旧作品'],hooks:['你的专业，值得被更多人看懂','这不是 AI 替我创作，而是帮我省时间','把散落的文件变成一份作品集','同一个作品，换一种讲法试试'],formats:['过程延时 + 旁白','作品前后对比','屏幕录制 + 配音','专业知识视觉化']}
  };
  function paintIdea(topic,hook,format){$('#reelTopic').textContent=topic;$('#reelHook').textContent=hook;$('#reelFormat').textContent=format}
  $('#spinBtn').addEventListener('click',()=>{if(state.spinning)return;state.spinning=true;const btn=$('#spinBtn'),screen=$('#screenInner'),data=ideas[state.role];btn.disabled=true;screen.classList.add('spinning');let ticks=0;const timer=setInterval(()=>{paintIdea(data.topics[ticks%4],data.hooks[(ticks+1)%4],data.formats[(ticks+2)%4]);ticks++},75);setTimeout(()=>{clearInterval(timer);const i=Math.floor(Math.random()*4),j=Math.floor(Math.random()*4),k=Math.floor(Math.random()*4);paintIdea(data.topics[i],data.hooks[j],data.formats[k]);screen.classList.remove('spinning');btn.disabled=false;state.spinning=false;energy(20);toast('灵感补给 +1 · ENERGY +20');confetti(16)},reduced?50:950)});
  $('#copyIdea').addEventListener('click',async()=>{const text='今日选题：'+$('#reelTopic').textContent+'\n开场钩子：'+$('#reelHook').textContent+'\n表现形式：'+$('#reelFormat').textContent;try{await navigator.clipboard.writeText(text);toast('灵感已复制，可以开始创作了')}catch{toast('当前浏览器无法自动复制，请长按屏幕文字复制')}});

  // 技能树
  const skillNodes=$$('.skill-node');let completed=false;
  function updateSkills(){const active=skillNodes.filter(n=>n.getAttribute('aria-pressed')==='true').length;$('#skillCount').textContent=active;$('#skillProgress').style.width=(active/5*100)+'%';if(active===5&&!completed){completed=true;$('#skillUnlock').hidden=false;energy(50);confetti(42);toast('🏆 成就解锁：一人成团！ ENERGY +50')}else if(active<5){completed=false;$('#skillUnlock').hidden=true}}
  skillNodes.forEach(node=>node.addEventListener('click',()=>{const on=node.getAttribute('aria-pressed')!=='true';node.setAttribute('aria-pressed',String(on));$('.node-state',node).textContent=on?'UNLOCKED · '+node.dataset.skill:'LOCKED · 点击点亮';if(on)energy(5);updateSkills()}));
  $('#skillReset').addEventListener('click',()=>{skillNodes.forEach(n=>{n.setAttribute('aria-pressed','false');$('.node-state',n).textContent='LOCKED · 点击点亮'});completed=false;$('#skillUnlock').hidden=true;updateSkills();toast('技能树已重置')});

  // 课程关卡
  $$('.level-toggle').forEach(btn=>btn.addEventListener('click',()=>{const open=btn.getAttribute('aria-expanded')!=='true';btn.setAttribute('aria-expanded',String(open));$('#levelDetail'+btn.dataset.level).hidden=!open;$('span:last-child',btn).textContent=open?'－':'＋';if(open)energy(5)}));

  // 滚动出现
  const reveal=$$('.reveal');if('IntersectionObserver'in window&&!reduced){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.1,rootMargin:'0px 0px -4% 0px'});reveal.forEach(el=>io.observe(el))}else reveal.forEach(el=>el.classList.add('visible'));

  // 无WebGL时的可拖拽像素创作基地
  function initWorld2D(){
    const canvas=$('#world'),stage=$('#worldStage'),ctx=canvas.getContext('2d');
    if(!ctx)return;
    let W=600,H=500,S=46,CX=300,CY=300,rot=-.25,targetRot=-.25,tilt=.48,targetTilt=.48,dragging=false,startX=0,startY=0,startR=0,startT=0,moved=0,role='ip';
    const themes={ip:{a:'#ffe14a',s:'#7de8ee',r:-.25},commerce:{a:'#ffe14a',s:'#ff714b',r:1.15},creator:{a:'#ff9cce',s:'#9b72ff',r:-1.35}};
    const particles=[];
    function rgb(hex){const n=parseInt(hex.slice(1),16);return[(n>>16)&255,(n>>8)&255,n&255]}
    function shade(hex,n){const c=rgb(hex);return`rgb(${Math.max(0,c[0]+n)},${Math.max(0,c[1]+n)},${Math.max(0,c[2]+n)})`}
    function project(x,y,z){const co=Math.cos(rot),si=Math.sin(rot),rx=x*co-z*si,rz=x*si+z*co;return{x:CX+rx*S,y:CY+rz*S*tilt-y*S,d:rz}}
    function poly(points,fill,stroke='#17142b',lw=2){ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke()}}
    function cube(o,bob=0){const{x,y,z,w,h,d,c}=o,Y=y+bob,b=[[x-w/2,Y,z-d/2],[x+w/2,Y,z-d/2],[x+w/2,Y,z+d/2],[x-w/2,Y,z+d/2]].map(v=>project(...v)),t=[[x-w/2,Y+h,z-d/2],[x+w/2,Y+h,z-d/2],[x+w/2,Y+h,z+d/2],[x-w/2,Y+h,z+d/2]].map(v=>project(...v));const faces=[];for(let i=0;i<4;i++){const j=(i+1)%4;faces.push({p:[b[i],b[j],t[j],t[i]],d:(b[i].d+b[j].d)/2,c:shade(c,i%2?-42:-25)})}faces.sort((a,b)=>a.d-b.d).forEach(f=>poly(f.p,f.c));poly(t,c)}
    function line3(a,b,color='rgba(23,20,43,.24)',lw=1){const p=project(...a),q=project(...b);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=color;ctx.lineWidth=lw;ctx.stroke()}
    function label(text,x,y,z,color,t){const p=project(x,y+Math.sin(t*1.5+x)*.12,z);ctx.font='900 12px monospace';const w=ctx.measureText(text).width+25;ctx.fillStyle='#17142b';ctx.fillRect(p.x-w/2,p.y-15,w,30);ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.strokeRect(p.x-w/2,p.y-15,w,30);ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,p.x,p.y+1)}
    function resize(){const r=stage.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;canvas.width=W*d;canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0);S=Math.min(W/13,H/10.5);CX=W/2;CY=H*.59}
    new ResizeObserver(resize).observe(stage);resize();stage.classList.add('ready');
    window.setWorldTheme=r=>{role=r;targetRot=themes[r].r};
    canvas.addEventListener('pointerdown',e=>{dragging=true;moved=0;startX=e.clientX;startY=e.clientY;startR=targetRot;startT=targetTilt;canvas.setPointerCapture(e.pointerId)});
    canvas.addEventListener('pointermove',e=>{if(!dragging)return;const dx=e.clientX-startX,dy=e.clientY-startY;moved=Math.max(moved,Math.abs(dx)+Math.abs(dy));targetRot=startR+dx*.009;targetTilt=Math.max(.34,Math.min(.65,startT+dy*.002))});
    canvas.addEventListener('pointerup',e=>{dragging=false;if(moved<7){const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;for(let i=0;i<12;i++)particles.push({x,y,vx:(Math.random()-.5)*5,vy:-1-Math.random()*4,life:1,c:i%2?themes[role].a:themes[role].s});energy(1)}});
    canvas.addEventListener('pointercancel',()=>dragging=false);
    function render(ms){const t=ms/1000,th=themes[role];if(!dragging&&!reduced)targetRot+=.00025;rot+=(targetRot-rot)*.075;tilt+=(targetTilt-tilt)*.08;
      const bg=ctx.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#211844');bg.addColorStop(1,'#100d25');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
      ctx.save();ctx.globalAlpha=.18;ctx.strokeStyle=th.s;for(let i=0;i<9;i++){ctx.beginPath();ctx.arc(W*.5,H*.45,70+i*34,0,Math.PI*2);ctx.stroke()}ctx.restore();
      cube({x:0,y:-.45,z:0,w:11,h:.45,d:8.5,c:'#403278'});cube({x:0,y:0,z:0,w:10.4,h:.08,d:7.9,c:th.s});
      for(let i=-5;i<=5;i++)line3([i,.1,-3.8],[i,.1,3.8]);for(let i=-3;i<=3;i++)line3([-5,.1,i],[5,.1,i]);
      const objs=[
        {x:0,y:.12,z:0,w:4.9,h:.45,d:3.8,c:'#493a7e'},
        {x:0,y:.55,z:-.75,w:4.15,h:3.15,d:.45,c:'#29223f'},
        {x:0,y:.87,z:-.47,w:3.65,h:2.5,d:.12,c:th.s},
        {x:0,y:.1,z:-.55,w:1,h:.85,d:.5,c:th.a},
        {x:0,y:.18,z:1.3,w:3.6,h:.2,d:1.3,c:'#f7f4ea'},
        {x:-3.5,y:.85,z:.5,w:2.3,h:.25,d:1.7,c:th.a},
        {x:-4.25,y:0,z:0,w:.17,h:1,d:.17,c:'#17142b'},{x:-2.75,y:0,z:0,w:.17,h:1,d:.17,c:'#17142b'},
        {x:-4.25,y:0,z:1,w:.17,h:1,d:.17,c:'#17142b'},{x:-2.75,y:0,z:1,w:.17,h:1,d:.17,c:'#17142b'},
        {x:-3.5,y:1.12,z:.45,w:1.2,h:.13,d:.8,c:'#f7f4ea'},
        {x:-3.5,y:1.2,z:.02,w:1.05,h:.85,d:.12,c:'#ff9cce'},
        {x:3.45,y:.1,z:.9,w:1.25,h:1.3,d:.95,c:'#f7f4ea'},
        {x:3.45,y:1.42,z:.9,w:1.48,h:1.18,d:1.08,c:th.s},
        {x:3.1,y:1.83,z:1.47,w:.18,h:.34,d:.09,c:'#17142b'},{x:3.8,y:1.83,z:1.47,w:.18,h:.34,d:.09,c:'#17142b'},
        {x:3.45,y:1.52,z:1.48,w:.66,h:.12,d:.09,c:th.a},
        {x:2.48,y:.45,z:.9,w:.38,h:1,d:.4,c:th.a},{x:4.42,y:.45,z:.9,w:.38,h:1,d:.4,c:th.a},
        {x:3.45,y:2.6,z:.9,w:.12,h:.55,d:.12,c:'#17142b'},{x:3.45,y:3.13,z:.9,w:.35,h:.22,d:.35,c:th.a}
      ];
      for(let i=-5;i<=5;i++)objs.push({x:i*.28,y:.39,z:1.3,w:.19,h:.07,d:.52,c:i%2?'#9b72ff':'#17142b'});
      [[-4,-2.7,'#8ce0a7'],[4,-2.8,'#ff9cce'],[-4,2.8,th.a]].forEach(v=>{objs.push({x:v[0],y:0,z:v[1],w:.35,h:1.2,d:.35,c:'#6b4633'},{x:v[0],y:1.15,z:v[1],w:1.1,h:1.1,d:1.1,c:v[2]},{x:v[0],y:2.22,z:v[1],w:.75,h:.75,d:.75,c:v[2]})});
      for(let i=0;i<10;i++)objs.push({x:Math.sin(i*3.1)*4.8,y:2.4+(i%4)*.55,z:Math.cos(i*2.2)*3.2,w:.2,h:.2,d:.2,c:i%2?th.a:th.s,bob:Math.sin(t*(.8+i*.05)+i)*.15});
      objs.sort((a,b)=>project(a.x,0,a.z).d-project(b.x,0,b.z).d).forEach(o=>cube(o,o.bob||0));
      const pp=project(0,2.15,-.28);poly([{x:pp.x-13,y:pp.y-19},{x:pp.x+21,y:pp.y},{x:pp.x-13,y:pp.y+19}],th.a,'#17142b',2);
      label('SCRIPT',-3.8,4,-1.8,th.a,t);label('VOICE',3.7,4.4,-1.9,th.s,t);label('EDIT',4.1,3.4,2.6,'#fff',t);label('AI CONTENT BASE',0,4.65,-.65,th.a,t);
      for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.16;p.life-=.025;ctx.globalAlpha=Math.max(0,p.life);ctx.fillStyle=p.c;ctx.fillRect(p.x,p.y,8,8);ctx.globalAlpha=1;if(p.life<=0)particles.splice(i,1)}
      requestAnimationFrame(render)
    }requestAnimationFrame(render)
  }

  // 原生Three.js可拖拽创作基地
  function initWorld(){
    if(!window.THREE)return;
    const T=window.THREE,canvas=$('#world'),stage=$('#worldStage');
    const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setClearColor(0x000000,0);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
    const scene=new T.Scene(),camera=new T.PerspectiveCamera(35,1,.1,100);camera.position.set(10,8,13);camera.lookAt(0,1.2,0);
    scene.add(new T.HemisphereLight(0xffffff,0x322257,2.1));const sun=new T.DirectionalLight(0xffffff,2.4);sun.position.set(6,12,8);sun.castShadow=true;scene.add(sun);const glow=new T.PointLight(0x7de8ee,22,20);glow.position.set(-4,5,3);scene.add(glow);
    const world=new T.Group();scene.add(world);const ink=0x17142b,accents=[],secondaries=[],floaters=[];
    const mat=c=>new T.MeshStandardMaterial({color:c,roughness:.78,metalness:.04,flatShading:true});
    function box(w,h,d,c,x,y,z,parent=world,accent=false,secondary=false){const geo=new T.BoxGeometry(w,h,d),m=mat(c),mesh=new T.Mesh(geo,m);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);const edges=new T.LineSegments(new T.EdgesGeometry(geo),new T.LineBasicMaterial({color:ink,transparent:true,opacity:.8}));mesh.add(edges);if(accent)accents.push(m);if(secondary)secondaries.push(m);return mesh}
    function cylinder(r,h,c,x,y,z,parent=world){const mesh=new T.Mesh(new T.CylinderGeometry(r,r,h,8),mat(c));mesh.position.set(x,y,z);mesh.castShadow=true;parent.add(mesh);return mesh}
    function textSprite(text,color='#ffe14a'){const cv=document.createElement('canvas');cv.width=384;cv.height=96;const c=cv.getContext('2d');c.fillStyle='#17142b';c.fillRect(0,0,384,96);c.strokeStyle='#fff';c.lineWidth=5;c.strokeRect(3,3,378,90);c.fillStyle=color;c.font='900 35px monospace';c.textAlign='center';c.textBaseline='middle';c.fillText(text,192,50);const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv)}));sp.scale.set(3.2,.8,1);return sp}
    box(11,.45,8.5,0x3f3274,0,-.25,0);box(10.3,.12,7.8,0x7de8ee,0,.04,0,world,false,true);for(let i=-4;i<=4;i++)box(.035,.015,7.4,0x554789,i,.12,0);for(let i=-3;i<=3;i++)box(9.8,.015,.035,0x554789,0,.12,i);
    box(4.8,.45,3.7,0x453578,0,.35,0);box(4.1,3.1,.42,0x27213f,0,2.25,-.6);const screen=box(3.65,2.55,.12,0x7de8ee,0,2.28,-.34,world,false,true);box(1,.85,.5,0xffe14a,0,.72,-.55,world,true);box(3.6,.18,1.3,0xf7f4ea,0,.64,1.25);for(let i=-5;i<=5;i++)box(.22,.06,.5,i%2?0x9b72ff:0x17142b,i*.28,.77,1.25);
    const shape=new T.Shape();shape.moveTo(-.45,-.65);shape.lineTo(.7,0);shape.lineTo(-.45,.65);shape.closePath();const play=new T.Mesh(new T.ShapeGeometry(shape),new T.MeshBasicMaterial({color:0xffe14a}));play.position.set(0,2.3,-.26);world.add(play);
    const title=textSprite('AI CONTENT BASE');title.position.set(0,4.45,-.5);world.add(title);
    box(2.3,.25,1.7,0xffe14a,-3.5,1.1,.5,world,true);for(const x of[-4.25,-2.75])for(const z of[0,1])box(.16,1,.16,0x17142b,x,.55,z);box(1.15,.12,.75,0xf7f4ea,-3.5,1.38,.4);box(1.05,.8,.12,0xff9cce,-3.5,1.8,.15,world,false,true);
    const robot=new T.Group();robot.position.set(3.45,.1,.9);world.add(robot);box(1.2,1.25,.9,0xf7f4ea,0,1.05,0,robot);box(1.45,1.15,1.05,0x7de8ee,0,2.15,0,robot,false,true);box(.18,.35,.12,0x17142b,-.35,2.22,.57,robot);box(.18,.35,.12,0x17142b,.35,2.22,.57,robot);box(.65,.12,.12,0xff714b,0,1.87,.58,robot,true);box(.4,1,.4,0xffe14a,-.9,1.15,0,robot,true);box(.4,1,.4,0xffe14a,.9,1.15,0,robot,true);cylinder(.08,.55,0x17142b,0,3,0,robot);const bulb=cylinder(.2,.24,0xffe14a,0,3.36,0,robot);accents.push(bulb.material);floaters.push({obj:robot,base:.1,speed:1.7,amount:.12});
    [[-4,4,-1.8,'SCRIPT'],[3.7,4.5,-2,'VOICE'],[4.3,3.3,2.6,'EDIT']].forEach((v,i)=>{const sp=textSprite(v[3],i===1?'#7de8ee':'#ffe14a');sp.position.set(v[0],v[1],v[2]);world.add(sp);floaters.push({obj:sp,base:v[1],speed:1+i*.3,amount:.18})});
    for(let i=0;i<12;i++){const star=box(.18+Math.random()*.18,.18+Math.random()*.18,.18, i%2?0xffe14a:0xff9cce,(Math.random()-.5)*10,1.5+Math.random()*4,(Math.random()-.5)*7,world,i%2===0);star.rotation.set(Math.random(),Math.random(),Math.random());floaters.push({obj:star,base:star.position.y,speed:.8+Math.random(),amount:.12+Math.random()*.18})}
    for(const [x,z,c] of[[-4,-2.7,0x8ce0a7],[4,-2.8,0xff9cce],[-4,2.8,0xffe14a]]){box(.35,1.2,.35,0x6b4633,x,.75,z);box(1.1,1.1,1.1,c,x,1.8,z);box(.75,.75,.75,c,x,2.55,z)}
    let targetY=-.25,targetX=.04,dragging=false,startX=0,startY=0,startRY=0,startRX=0,activeRole='ip';
    const themes={ip:{a:0xffe14a,s:0x7de8ee,g:0x7de8ee,rot:-.25},commerce:{a:0xffe14a,s:0xff714b,g:0xff714b,rot:1.2},creator:{a:0xff9cce,s:0x9b72ff,g:0xff9cce,rot:-1.4}};
    window.setWorldTheme=role=>{activeRole=role;const t=themes[role];accents.forEach(m=>m.color.setHex(t.a));secondaries.forEach(m=>m.color.setHex(t.s));glow.color.setHex(t.g);targetY=t.rot};
    canvas.addEventListener('pointerdown',e=>{dragging=true;startX=e.clientX;startY=e.clientY;startRY=targetY;startRX=targetX;canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointermove',e=>{if(!dragging)return;targetY=startRY+(e.clientX-startX)*.009;targetX=Math.max(-.15,Math.min(.22,startRX+(e.clientY-startY)*.003))});canvas.addEventListener('pointerup',()=>{dragging=false});canvas.addEventListener('pointercancel',()=>{dragging=false});
    function resize(){const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}new ResizeObserver(resize).observe(stage);resize();stage.classList.add('ready');
    const clock=new T.Clock();function render(){const t=clock.getElapsedTime();if(!dragging&&!reduced)targetY+=.00035;world.rotation.y+=(targetY-world.rotation.y)*.075;world.rotation.x+=(targetX-world.rotation.x)*.075;if(!reduced)floaters.forEach((f,i)=>{f.obj.position.y=f.base+Math.sin(t*f.speed+i)*f.amount;if(f.obj!==robot)f.obj.rotation.y+=.002});renderer.render(scene,camera);requestAnimationFrame(render)}render();
  }
  try{
    const testCanvas=document.createElement('canvas');
    const webgl=testCanvas.getContext('webgl2')||testCanvas.getContext('webgl');
    if(!window.THREE||!webgl)initWorld2D();else initWorld();
  }catch(e){console.warn('3D基地已切换为兼容像素模式',e);initWorld2D()}
})();
