( () => {
    const canvas = document.getElementById("c");
    const ctx = canvas.getContext("2d");
    let W = canvas.width = innerWidth;
    let H = canvas.height = innerHeight;

    window.addEventListener("resize", () => {W = canvas.width = innerWidth; H = canvas.height = innerHeight;});

    function rand(min, max){ return Math.random() * (max-min)+min;}
    function hue() {return Math.floor(rand(0,360));}

    class Particle{
        constructor(x,y,color,vel){
            this.x = x; this.y = y; this.color = color;
            this.vx = vel.x; this.vy = vel.y;
            this.alpha = 1; this.dec = rand(0.008, 0.02);
            this.size = rand(1.5,3.2);
        }
        update(){
           this.vy += 0.015
           this.x += this.vx;
           this.y += this.vy;
           this.alpha -= this.dec;
           this.size *= 0.99;
        }
        draw(){
            ctx.save();
            ctx.globalAlpha = Math.max(0, this.alpha);
            ctx.beginPath();
            ctx.fillStyle = this.color;
            ctx.arc(this.x, this.y, Math.max(0.1, this.size), 0, Math.PI*2);
            ctx.fill();
            ctx.closePath();
            ctx.restore();
        }
    }

      class Rocket {
    constructor(x, y, targetY, hueVal) {
      this.x = x; this.y = y;
      this.targetY = targetY;
      this.hue = hueVal;
      this.vy = rand(-6.5, -9.5);
      this.vx = rand(-1.2,1.2);
      this.exploded = false;
      this.color = `hsl(${this.hue}, 90%, 60%)`;
    }
    update(){
      this.vy += 0.12; // gravity
      this.x += this.vx;
      this.y += this.vy;
      if(this.y <= this.targetY || this.vy >= 0) this.explode();
    }
    explode(){
      if(this.exploded) return;
      this.exploded = true;
      const count = Math.floor(rand(40,120));
      for(let i=0;i<count;i++){
        const angle = Math.random()*Math.PI*2;
        const speed = rand(1.6,6.8);
        const vel = { x: Math.cos(angle)*speed, y: Math.sin(angle)*speed };
        const p = new Particle(this.x, this.y, `hsl(${this.hue + rand(-30,30)}, 100%, ${rand(45,70)}%)`, vel);
        particles.push(p);
      }
    }
  }

  const rockets = [];
  const particles = [];

  // auto-launch periodically
  let lastAuto = 0;
  function autoLaunch(ts){
    if (!lastAuto || ts - lastAuto > 900) {
      launchFirework(rand(80, W-80), H - 20, rand(H*0.2, H*0.5));
      lastAuto = ts;
    }
  }

  function launchFirework(x, y, targetY){
    const r = new Rocket(x, y, targetY, hue());
    rockets.push(r);
  }

  // mouse/touch
  function onPointer(e){
    const rect = canvas.getBoundingClientRect();
    const x = (e.changedTouches ? e.changedTouches[0].clientX : e.clientX) - rect.left;
    const targetY = rand(H*0.12, H*0.45);
    launchFirework(x, H - 20, targetY);
    // Show and animate the #Happy heading
    const happy = document.getElementById('Happy');
    happy.classList.add('show');
    // Show and animate the h4 message
    const h4msg = document.querySelector('h4');
    if (h4msg) h4msg.classList.add('show');
    // Play birthday music
    const audio = document.getElementById('birthday-audio');
    if (audio) {
        audio.muted = false;
        audio.volume = 1;
        audio.currentTime = 0;
        audio.play().catch(()=>{});
    }
  }
  window.addEventListener('click', onPointer);
  window.addEventListener('touchstart', onPointer, {passive:true});

  // Confetti burst effect
function showConfetti() {
    const container = document.querySelector('.confetti-container');
    if (!container) return;
    container.innerHTML = '';
    const colors = ['#ff4f81','#4fc3ff','#81ff4f','#ffeb3b','#a14fff','#ff9800','#00bcd4'];
    for(let i=0;i<40;i++){
        const conf = document.createElement('div');
        conf.className = 'confetti-piece';
        conf.style.background = colors[Math.floor(Math.random()*colors.length)];
        conf.style.left = Math.random()*100 + 'vw';
        conf.style.top = Math.random()*20 + 10 + 'vh';
        conf.style.transform = `rotate(${Math.random()*360}deg)`;
        conf.style.animationDelay = (Math.random()*0.7) + 's';
        container.appendChild(conf);
    }
    setTimeout(()=>{container.innerHTML='';}, 2000);
}
// Show confetti when message appears
const happy = document.getElementById('Happy');
function triggerConfetti() {
    if (happy.classList.contains('show')) {
        showConfetti();
    }
}
happy.addEventListener('transitionend', triggerConfetti);

  // render loop
  let last = 0;
  function loop(ts){
    requestAnimationFrame(loop);

    // slight trail effect
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(2,2,10,0.25)';
    ctx.fillRect(0,0,W,H);
    ctx.globalCompositeOperation = 'lighter';

    // auto
    autoLaunch(ts);

    // update rockets
    for(let i=rockets.length-1;i>=0;i--){
      const r = rockets[i];
      r.update();
      // draw rocket as small bright point
      ctx.beginPath();
      ctx.fillStyle = r.color;
      ctx.arc(r.x, r.y, 2.2, 0, Math.PI*2);
      ctx.fill();
      ctx.closePath();
      if(r.exploded) rockets.splice(i,1);
    }

    // update particles
    for(let i=particles.length-1;i>=0;i--){
      const p = particles[i];
      p.update();
      p.draw();
      if(p.alpha <= 0.02 || p.size < 0.2) particles.splice(i,1);
    }

    // keep array sizes reasonable
    if(particles.length > 2500) particles.splice(0, particles.length - 2500);
  }

  requestAnimationFrame(loop);
})();
 var password = prompt("Enter password:");
  if(password !== "*$memon$*") {
    document.body.innerHTML = "<h2>Access Denied</h2>";
  }