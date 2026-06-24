for(let i=0;i<30;i++){
  const s = document.createElement('div');
  s.className='sparkle';
  const size = 2+Math.random()*4;
  s.style.width=s.style.height=size+'px';
  s.style.left=Math.random()*100+'vw';
  s.style.top=Math.random()*100+'vh';
  s.style.animationDelay = Math.random()*2+'s';
  document.body.appendChild(s);
}

function goNext(){
  document.body.style.transition='opacity 0.5s ease';
  document.body.style.opacity='0';
  setTimeout(()=>{ window.location.href='cake.html'; }, 500);
}
