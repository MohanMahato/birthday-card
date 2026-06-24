const colors = ['#ffd166','#ff8c42','#ff5e9d','#ffffff','#ffe66d'];
for (let i=0;i<25;i++){
  const c = document.createElement('div');
  c.className='confetti';
  c.style.left = Math.random()*100+'vw';
  c.style.background = colors[Math.floor(Math.random()*colors.length)];
  c.style.width = c.style.height = (4+Math.random()*6)+'px';
  c.style.animationDuration = (4+Math.random()*5)+'s';
  c.style.animationDelay = Math.random()*5+'s';
  document.body.appendChild(c);
}

function letsEat(){
  const name = document.getElementById('nameInput').value.trim();
  const err = document.getElementById('errorMsg');
  if(!name){
    err.textContent = 'Arre yaar, apna naam toh likho! 😄';
    return;
  }
  localStorage.setItem('birthdayName', name);
  document.querySelector('.card').style.transition='all 0.5s ease';
  document.querySelector('.card').style.opacity='0';
  document.querySelector('.card').style.transform='scale(0.8)';
  setTimeout(()=>{ window.location.href='main.html'; }, 500);
}

document.getElementById('nameInput').addEventListener('keypress', function(e){
  if(e.key==='Enter') letsEat();
});
