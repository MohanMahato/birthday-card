for(let i=0;i<60;i++){
  const s=document.createElement('div');
  s.className='star';
  const size=Math.random()*2+1;
  s.style.width=s.style.height=size+'px';
  s.style.left=Math.random()*100+'vw';
  s.style.top=Math.random()*100+'vh';
  s.style.animationDelay=Math.random()*3+'s';
  document.body.appendChild(s);
}

let blown=false;
function blowCandle(){
  if(blown) return;
  blown=true;
  const flame=document.getElementById('flame');
  flame.style.opacity='0';
  flame.style.transform='scale(0.2)';
  document.getElementById('hintText').textContent='🎉 Wish made! Redirecting...';
  setTimeout(()=>{
    document.body.style.transition='opacity 0.6s ease';
    document.body.style.opacity='0';
    setTimeout(()=>{ window.location.href='birthday-main.html'; }, 600);
  }, 1200);
}
