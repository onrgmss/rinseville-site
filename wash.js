// The car in front: rub the mud off with a finger or the mouse, or press the button.
{
const box=document.getElementById('car'),cv=box.querySelector('canvas'),g=cv.getContext('2d',{willReadFrequently:true}),tag=document.getElementById('tag'),btn=document.getElementById('wash'),W=cv.width,H=cv.height,mud=new Image();
let clean=false,full=1,last=null,n=0,run=0;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const left=()=>{const d=g.getImageData(0,0,W,H).data;let s=0;for(let i=3;i<d.length;i+=64)if(d[i]>90)s++;return s};
const soil=half=>{clearTimeout(run);g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);g.drawImage(mud,0,0,W,H);full=left()||1;if(half){g.globalCompositeOperation='destination-out';g.beginPath();g.moveTo(W*.5,0);g.lineTo(W,0);g.lineTo(W,H);g.lineTo(W*.44,H);g.fill()}
clean=false;box.classList.remove('done');tag.textContent=btn.dataset.hint;btn.textContent=btn.dataset.a};
const finish=()=>{clearTimeout(run);g.clearRect(0,0,W,H);clean=true;box.classList.add('done');tag.textContent=btn.dataset.done;btn.textContent=btn.dataset.b};
const rub=(a,b)=>{g.globalCompositeOperation='destination-out';g.lineCap='round';g.lineWidth=120;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x+.1,b.y);g.stroke();if(++n%6==0&&left()/full<.07)finish()};
const at=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
cv.addEventListener('pointermove',e=>{if(clean)return;const p=at(e);if(last)rub(last,p);last=p});
cv.addEventListener('pointerdown',e=>{if(!clean){last=at(e);rub(last,last)}});
for(const k of['pointerleave','pointercancel'])cv.addEventListener(k,()=>last=null);
btn.addEventListener('click',()=>{if(clean)return soil(false);if(calm)return finish();let x=W;const step=()=>{g.globalCompositeOperation='destination-out';g.fillRect(x-26,0,60,H);x-=26;if(x<-30)finish();else run=setTimeout(step,16)};step()});
mud.onload=()=>soil(true);mud.src='/img/car-dirty.webp';
if(calm){const v=document.querySelector('video');v.removeAttribute('autoplay');v.pause()}
}
