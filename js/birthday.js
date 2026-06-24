const name = localStorage.getItem('birthdayName') || 'You';
document.getElementById('wishText').textContent = 'Happy Birthday, ' + name;

for(let i=0;i<18;i++){
  const h=document.createElement('div');
  h.className='heart';
  h.innerHTML='❤';
  h.style.left=Math.random()*100+'vw';
  h.style.fontSize=(14+Math.random()*18)+'px';
  h.style.animationDuration=(6+Math.random()*6)+'s';
  h.style.animationDelay=Math.random()*6+'s';
  document.body.appendChild(h);
}

const canvas=document.getElementById('fireworks');
const ctx=canvas.getContext('2d');
function resize(){ canvas.width=window.innerWidth; canvas.height=window.innerHeight; }
resize();
window.addEventListener('resize', resize);

let particles=[];
function launchFirework(){
  const x=Math.random()*canvas.width;
  const y=Math.random()*canvas.height*0.5;
  const colors=['#ff6ec4','#7873f5','#4ade80','#fde047','#60a5fa','#ff4d6d'];
  const color=colors[Math.floor(Math.random()*colors.length)];
  const count=35;
  for(let i=0;i<count;i++){
    const angle=(Math.PI*2*i)/count;
    const speed=Math.random()*3+1.5;
    particles.push({ x,y, vx:Math.cos(angle)*speed, vy:Math.sin(angle)*speed, alpha:1, color });
  }
}

function animate(){
  ctx.fillStyle='rgba(10,0,20,0.2)';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  particles.forEach((p,i)=>{
    p.x+=p.vx; p.y+=p.vy; p.vy+=0.02; p.alpha-=0.012;
    if(p.alpha<=0){ particles.splice(i,1); return; }
    ctx.globalAlpha=p.alpha;
    ctx.fillStyle=p.color;
    ctx.beginPath();
    ctx.arc(p.x,p.y,2.5,0,Math.PI*2);
    ctx.fill();
  });
  ctx.globalAlpha=1;
  requestAnimationFrame(animate);
}
animate();
setInterval(launchFirework, 900);
launchFirework();

function celebrate(){
  for(let i=0;i<4;i++) launchFirework();
  document.body.style.transition='opacity 0.6s ease';
  setTimeout(()=>{
    document.body.style.opacity='0';
    setTimeout(()=>{ window.location.href='love-cards.html'; }, 600);
  }, 700);
}
