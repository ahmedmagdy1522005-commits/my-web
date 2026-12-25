/* All artwork is generated with Canvas 2D. Edit this single object to customize it. */
const CONFIG = {
  message: ["If I could give you one thing,", "I'd let you see yourself through my eyes.", "Only then would you realize", "how special you are to me."],
  intro: 'coded a love letter in Python.',
  credit: 'kinet.dev',
  timings: {
    sealBreak: 1.75, flapOpen: 1.95, flapEnd: 2.65,
    letterRise: 2.45, letterEnd: 3.8, textStart: 3.25, textEnd: 4.65,
    dissolve: 5.8, letterFade: 6.2, roseStart: 6.75, bud: 7.9,
    bloomStart: 9.0, bloomEnd: 11.6, finish: 14.8
  },
  colors: { paper: '#e9e5d8', ink: '#4a4842', red: '#a51238', deepRed: '#4c071b', green: '#17442c' },
  particleCount: 190
};
const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d', { alpha: false });
const replay = document.getElementById('replay');
const status = document.getElementById('status');
const W = 716, H = 1274;
let start = 0, raf = 0, particles = [], dust = [], lastT = 0;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const ease=(a,b,t)=>{const q=clamp((t-a)/(b-a));return q*q*(3-2*q)};
const lerp=(a,b,t)=>a+(b-a)*t;
const seed=(n)=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
function resize(){const dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);}
function init(){
  particles=[]; for(let i=0;i<CONFIG.particleCount;i++) particles.push({x:seed(i+1)*W,y:seed(i+301)*H,r:.7+seed(i+601)*2.0,s:8+seed(i+901)*20,p:seed(i+1201)*6.28,a:.15+seed(i+1501)*.55,red:seed(i+1801)>.25});
  dust=[]; for(let i=0;i<1800;i++) dust.push({a:seed(i+11)*6.28,r:seed(i+91),z:seed(i+191),s:.5+seed(i+291)*1.3});
}
function background(t){
  ctx.fillStyle='#020203';ctx.fillRect(0,0,W,H);
  for(const p of particles){let y=(p.y-t*p.s)%(H+24);if(y<0)y+=H+24;const x=p.x+Math.sin(t*.48+p.p)*11;ctx.globalAlpha=p.a*(.62+.38*Math.sin(t*1.1+p.p));ctx.fillStyle=p.red?'#b3133b':'#b99a62';ctx.beginPath();ctx.arc(x,y,p.r,0,Math.PI*2);ctx.fill();}
  ctx.globalAlpha=1;
}
function labels(t){
  ctx.save();ctx.textAlign='center';ctx.fillStyle='rgba(218,210,201,.64)';ctx.font='12px Georgia,serif';ctx.fillText(CONFIG.intro,W/2,84);ctx.restore();
  const lines=[
    'class LoveLetter:', '    def __init__(self):', '        self.words = "more than words can say"', '        self.heart = full_of_love()', '',
    '    def open(self):', '        envelope.release(self.letter)', '        every_word_turns_into_a_rose()', '',
    '    def bloom(self):', '        petals = unfold(gently=True)', '        return a_little_piece_of_my_heart'
  ];
  ctx.save();ctx.textAlign='left';ctx.font='10px monospace';ctx.fillStyle='rgba(196,196,196,.60)';ctx.fillText(CONFIG.credit,48,744);
  const reveal=clamp((t-2.6)/1.1);const count=Math.ceil(lines.length*reveal);
  lines.slice(0,Math.max(3,count)).forEach((line,i)=>{ctx.globalAlpha=.18+.08*Math.sin(t*.7+i);ctx.fillText(line,48,780+i*23);});ctx.restore();
}
function heart(x,y,s,color){ctx.save();ctx.translate(x,y);ctx.fillStyle=color;ctx.shadowColor='#ee315d';ctx.shadowBlur=12;ctx.beginPath();ctx.moveTo(0,s*.72);ctx.bezierCurveTo(-s*.3,s*.48,-s,s*.02,-s*.75,-s*.48);ctx.bezierCurveTo(-s*.53,-s*.91,-s*.12,-s*.82,0,-s*.42);ctx.bezierCurveTo(s*.18,-s*.9,s*.72,-s*.87,s*.84,-s*.35);ctx.bezierCurveTo(s,.05,s*.3,s*.5,0,s*.72);ctx.fill();ctx.restore();}
function paperTexture(x,y,w,h){
  ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
  for(let i=0;i<260;i++){const px=x+seed(i+2)*w,py=y+seed(i+902)*h;ctx.fillStyle=`rgba(90,78,58,${.025+seed(i+1902)*.07})`;ctx.fillRect(px,py,.7,.7);}
  ctx.strokeStyle='rgba(100,92,78,.12)';ctx.lineWidth=.6;for(let yy=y+5;yy<y+h;yy+=5){ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(x+w,yy);ctx.stroke();}ctx.restore();
}
function drawPaper(t){
  const rise=ease(CONFIG.timings.letterRise,CONFIG.timings.letterEnd,t),alpha=1-ease(CONFIG.timings.letterFade,7.05,t);
  const x=180,y=300-rise*40,w=356,h=205;
  ctx.save();ctx.globalAlpha=alpha;ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=14;ctx.fillStyle=CONFIG.colors.paper;ctx.fillRect(x,y,w,h);ctx.shadowBlur=0;paperTexture(x,y,w,h);ctx.strokeStyle='#b9b2a4';ctx.lineWidth=2;ctx.strokeRect(x+2,y+2,w-4,h-4);
  ctx.fillStyle=CONFIG.colors.ink;ctx.textAlign='left';ctx.font='16px Georgia,serif';
  CONFIG.message.forEach((line,i)=>{ctx.globalAlpha=alpha*ease(CONFIG.timings.textStart+i*.16,CONFIG.timings.textEnd+i*.16,t);ctx.fillText(line,x+25,y+66+i*31,w-48);});ctx.restore();
}
function envelopeTexture(x,y,w,h){
  ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
  for(let i=0;i<1100;i++){const px=x+seed(i+31)*w,py=y+seed(i+731)*h;ctx.fillStyle=seed(i+1431)>.5?'rgba(245,239,223,.35)':'rgba(28,27,25,.42)';ctx.fillRect(px,py,.8+seed(i+2031)*1.4,.8+seed(i+2531)*1.4);}
  ctx.strokeStyle='rgba(230,225,210,.12)';ctx.lineWidth=1;
  for(let k=-h;k<w;k+=13){ctx.beginPath();ctx.moveTo(x+k,y);ctx.lineTo(x+k+h,y+h);ctx.stroke();ctx.beginPath();ctx.moveTo(x+k,y+h);ctx.lineTo(x+k+h,y);ctx.stroke();}
  ctx.restore();
}
function drawEnvelope(t){
  const cx=358,cy=418,w=356,h=198,x=cx-w/2,y=cy-h/2;
  const open=ease(CONFIG.timings.flapOpen,CONFIG.timings.flapEnd,t),seal=1-ease(CONFIG.timings.sealBreak,2.3,t),fade=1-ease(6.0,6.8,t);
  ctx.save();ctx.globalAlpha=fade;
  drawPaper(t);
  // Envelope body and tactile woven paper texture.
  ctx.fillStyle='#77746d';ctx.strokeStyle='#302e2a';ctx.lineWidth=2;ctx.fillRect(x,y,w,h);envelopeTexture(x,y,w,h);ctx.strokeRect(x,y,w,h);
  // Front folds create the characteristic triangular pocket.
  ctx.fillStyle='#969188';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(cx,cy+ h/2);ctx.lineTo(x+w,y);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#b1aaa0';ctx.beginPath();ctx.moveTo(x,y+h);ctx.lineTo(cx,cy-5);ctx.lineTo(x+w,y+h);ctx.closePath();ctx.fill();ctx.stroke();
  // The top flap rotates upward and disappears behind the letter.
  ctx.save();ctx.translate(cx,y);ctx.scale(1,1-open);ctx.fillStyle='#c3bcb0';ctx.beginPath();ctx.moveTo(-w/2,0);ctx.lineTo(0,-h*.78);ctx.lineTo(w/2,0);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
  if(seal>.01){ctx.save();ctx.translate(cx,cy+8);ctx.scale(seal,seal);heart(0,0,27,'#8f1030');ctx.restore();}
  ctx.restore();
}
function leaf(x,y,angle,s){ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(s,s);const g=ctx.createLinearGradient(-45,-8,45,12);g.addColorStop(0,'#062315');g.addColorStop(.5,'#376d43');g.addColorStop(1,'#092819');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-23,-37,-67,-31,-74,-7);ctx.bezierCurveTo(-59,22,-22,25,0,0);ctx.fill();ctx.strokeStyle='rgba(158,194,146,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-36,-8,-67,-7);ctx.stroke();ctx.restore();}
function petal(cx,cy,rx,ry,rot,layer){
  ctx.save();ctx.translate(cx,cy);ctx.rotate(rot);const g=ctx.createLinearGradient(-rx,-ry,rx,ry);g.addColorStop(0,'#350414');g.addColorStop(.25,layer%2?'#790d2b':'#a8173b');g.addColorStop(.65,layer%2?'#d72d59':'#bd2048');g.addColorStop(1,'#3b0618');ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(0,ry*.25);ctx.bezierCurveTo(-rx*.95,ry*.2,-rx*1.1,-ry*.65,-rx*.38,-ry*.98);ctx.bezierCurveTo(rx*.12,-ry*1.18,rx*1.05,-ry*.65,rx*.86,-ry*.08);ctx.bezierCurveTo(rx*.68,ry*.65,rx*.2,ry*.8,0,ry*.25);ctx.fill();ctx.strokeStyle='rgba(255,92,137,.48)';ctx.lineWidth=1.2;ctx.stroke();ctx.restore();
}
function rose(t){
  const grow=ease(CONFIG.timings.roseStart,8.25,t);if(grow<=0)return;
  const bloom=ease(CONFIG.timings.bloomStart,CONFIG.timings.bloomEnd,t),cx=358,base=1090,top=base-420*grow;
  ctx.save();ctx.globalAlpha=clamp(grow*1.5);
  const stem=ctx.createLinearGradient(cx-8,0,cx+8,0);stem.addColorStop(0,'#061d12');stem.addColorStop(.5,'#39744a');stem.addColorStop(1,'#061d12');ctx.strokeStyle=stem;ctx.lineWidth=10;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(cx+2,base);ctx.bezierCurveTo(cx-13,base-150*grow,cx+17,base-300*grow,cx,top+10);ctx.stroke();
  leaf(cx,base-145*grow,-2.85,.82*grow);leaf(cx,base-245*grow,-.15,.83*grow);leaf(cx,base-205*grow,.28,.72*grow);
  // Closed bud, then outer and inner petals unfurl in overlapping layers.
  const bud=ease(CONFIG.timings.bud,9.2,t);const spread=7+75*bloom;
  if(bloom<.08){ctx.fillStyle='#790d2a';ctx.beginPath();ctx.ellipse(cx,top,13+7*bud,24+10*bud,-.08,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#b82a4d';ctx.stroke();}
  for(let layer=0;layer<3;layer++){
    const n=layer===0?7:layer===1?9:7,rad=spread*(layer===0?.34:layer===1?.68:1),rx=(13+22*bloom)*(layer===0?.75:1),ry=(21+27*bloom)*(layer===0?.85:1);
    for(let i=0;i<n;i++){const a=i*6.283/n+layer*.34;const x=cx+Math.cos(a)*rad,y=top+Math.sin(a)*rad*.22+layer*2;petal(x,y,rx,ry,a*.26+(layer-1)*.12,layer+i);}
  }
  for(let j=0;j<5;j++){const a=j*1.256;petal(cx+Math.cos(a)*spread*.16,top-7+Math.sin(a)*spread*.08,13+13*bloom,18+19*bloom,a,30+j);}
  // Fine points echo the particle-built bloom in the reference.
  ctx.globalAlpha=.38*bloom;for(const p of dust){const r=12+p.r*spread*1.25,x=cx+Math.cos(p.a)*r,y=top+Math.sin(p.a)*r*.42;if(p.z>.56){ctx.fillStyle='#e94370';ctx.fillRect(x,y,p.s,p.s);}}
  ctx.restore();
}
function dissolve(t){const a=ease(CONFIG.timings.dissolve,7.15,t);if(a<=0||a>=1)return;ctx.save();for(let i=0;i<1100;i++){const x=180+seed(i+7)*356,y=300+seed(i+77)*205,drift=a*(25+seed(i+177)*150);ctx.globalAlpha=.55*(1-a);ctx.fillStyle=seed(i+277)>.45?'#e9dfc8':'#a91b40';ctx.fillRect(x+Math.sin(i)*drift*.12,y-drift,.8+seed(i+377)*2,.8+seed(i+477)*2);}ctx.restore();}
function frame(now){const t=(now-start)/1000;lastT=t;background(t);labels(t);if(t<6.9){drawEnvelope(t);dissolve(t);}rose(t);if(t>=CONFIG.timings.finish){replay.classList.add('visible');status.textContent='The rose has bloomed. Replay is available.';return;}raf=requestAnimationFrame(frame);}
function play(){cancelAnimationFrame(raf);start=performance.now();replay.classList.remove('visible');status.textContent='The letter is beginning.';init();raf=requestAnimationFrame(frame);}
replay.addEventListener('click',play);
resize();init();
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){start=performance.now()-CONFIG.timings.finish*1000;}
raf=requestAnimationFrame(frame);
window.addEventListener('resize',resize,{passive:true});
