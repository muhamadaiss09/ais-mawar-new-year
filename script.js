const photos = ["assets/WhatsApp Image 2026-08-17 at 23.11.50 (1).jpeg", "assets/WhatsApp Image 2026-08-17 at 23.11.50 (2).jpeg", "assets/WhatsApp Image 2026-08-17 at 23.11.50 (3).jpeg", "assets/WhatsApp Image 2026-08-17 at 23.11.50 (4).jpeg", "assets/WhatsApp Image 2026-08-17 at 23.11.50 (5).jpeg", "assets/WhatsApp Image 2026-08-17 at 23.11.50.jpeg", "assets/WhatsApp Image 2026-08-17 at 23.21.17.jpeg", "assets/WhatsApp Image 2026-08-17 at 23.21.18.jpeg", "assets/WhatsApp Image 3 2026-08-17 at 23.21.18.jpeg", "assets/WhatsApp Image4 2026-08-17 at 23.21.17.jpeg"];
const grid = document.getElementById("photoGrid");
const captions = ["Senyum yang selalu kurindukan","Momen kecil, bahagia besar","Favoritku tetap kamu","Cerita yang ingin kuulang","Satu frame, banyak rasa","Kita, dalam versi terbaik"];
photos.forEach((src,i)=>{
  const card=document.createElement("button");
  card.className="photo-card";card.style.setProperty("--tilt",`${i%2===0?-2.2:2.2}deg`);
  card.setAttribute("aria-label","Lihat foto kenangan "+(i+1));
  card.innerHTML=`<img src="${src}" alt="Foto kenangan kita ${i+1}" loading="lazy"><span>${captions[i%captions.length]} ♡</span>`;
  card.addEventListener("click",()=>openPhoto(src));
  grid.appendChild(card);
});
function openPhoto(src){
 const overlay=document.createElement("div");overlay.className="photo-overlay";
 overlay.innerHTML=`<button aria-label="Tutup">×</button><img src="${src}" alt="Foto kenangan">`;
 Object.assign(overlay.style,{position:"fixed",inset:0,zIndex:20,background:"#080614ed",display:"grid",placeItems:"center",padding:"25px"});
 const img=overlay.querySelector("img");Object.assign(img.style,{maxWidth:"min(90vw,700px)",maxHeight:"82vh",objectFit:"contain",border:"8px solid #f4e7eb",boxShadow:"0 20px 80px #0008"});
 const close=overlay.querySelector("button");Object.assign(close.style,{position:"absolute",top:"18px",right:"22px",background:"none",border:0,color:"white",fontSize:"36px",cursor:"pointer"});
 overlay.addEventListener("click",e=>{if(e.target===overlay||e.target===close)overlay.remove()});document.body.appendChild(overlay);
}
document.getElementById("openButton").addEventListener("click", () => {
  if (Date.now() < target) return;

  document.getElementById("story").scrollIntoView({
    behavior: "smooth"
  });

  burst(window.innerWidth / 2, window.innerHeight * 0.38, 85);
});
document.getElementById("replayButton").addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
// Countdown menuju Tahun Baru 2027 (WIB)
const target = new Date("2027-01-01T00:00:00+07:00").getTime();

const openButton = document.getElementById("openButton");
const countdownStatus = document.getElementById("countdownStatus");
const tapNote = document.getElementById("tapNote");

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

function tick() {
  const diff = target - Date.now();

  if (diff <= 0) {
    daysElement.textContent = "00";
    hoursElement.textContent = "00";
    minutesElement.textContent = "00";
    secondsElement.textContent = "00";

    document.querySelector(".intro-countdown h2").innerHTML =
      "Happy New <em>Year!</em>";

    countdownStatus.textContent =
      "A new chapter begins. Your surprise is ready, Mawar! ♡";

    openButton.disabled = false;
    openButton.innerHTML = "Open your New Year gift ♡";

    tapNote.textContent = "your little surprise is finally here";

    return;
  }

  daysElement.textContent = String(
    Math.floor(diff / 86400000)
  ).padStart(2, "0");

  hoursElement.textContent = String(
    Math.floor(diff / 3600000) % 24
  ).padStart(2, "0");

  minutesElement.textContent = String(
    Math.floor(diff / 60000) % 60
  ).padStart(2, "0");

  secondsElement.textContent = String(
    Math.floor(diff / 1000) % 60
  ).padStart(2, "0");
}

tick();
setInterval(tick, 250);
const canvas=document.getElementById("fireworks"),ctx=canvas.getContext("2d");let particles=[];
function resize(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)}
resize();addEventListener("resize",resize);
function burst(x,y,count=55){
 const colors=["#f6b4ca","#f5d6a8","#cbb4f3","#ffffff","#e98db2"];
 for(let i=0;i<count;i++){let a=Math.random()*Math.PI*2,s=1.3+Math.random()*4.4;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:45+Math.random()*35,max:80,size:1+Math.random()*2,color:colors[Math.floor(Math.random()*colors.length)]})}
}
function animate(){
 ctx.clearRect(0,0,innerWidth,innerHeight);
 particles=particles.filter(p=>p.life>0);
 for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.vx*=.992;p.life--;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill()}
 ctx.globalAlpha=1;requestAnimationFrame(animate);
}
animate();

let auto=0;setInterval(()=>{if(auto++%4===0)burst(Math.random()*innerWidth,Math.random()*innerHeight*.5,24)},2200);


// A final private note, revealed only when Mawar opens it.
document.getElementById("secretButton").addEventListener("click", () => {
  const note = document.getElementById("secretNote");
  note.hidden = !note.hidden;
  document.getElementById("secretButton").textContent = note.hidden ? "Open your secret note ♡" : "Keep this close ♡";
  if (!note.hidden) { note.scrollIntoView({ behavior: "smooth", block: "center" }); burst(innerWidth / 2, innerHeight / 2, 70); }
});
