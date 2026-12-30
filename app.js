const phrases = [
 "я тебя люблю","te amo","i love you","je t’aime","ti amo","я рядом",
 "ты моё счастье","люблю тебя","ich liebe dich","사랑해","愛してる",
 "mi amor","ты самая лучшая","forever","мой человек","❤️"
];
const heart = document.getElementById("heart");
const points = [];
// Параметрическая форма сердца; слова размещаются только внутри контура.
for(let y=-1.25;y<=1.25;y+=0.085){
  for(let x=-1.35;x<=1.35;x+=0.085){
    const xx=x, yy=y;
    const inside=Math.pow(xx*xx+yy*yy-1,3)-xx*xx*yy*yy*yy<=0;
    if(inside) points.push({x,y});
  }
}
points.sort((a,b)=>a.y-b.y || a.x-b.x);
points.forEach((p,i)=>{
  const el=document.createElement("span");
  el.className="word";
  el.textContent=phrases[i%phrases.length];
  const col=Math.max(1,Math.min(31,Math.round((p.x+1.35)/2.7*30)+1));
  const row=Math.max(1,Math.min(29,Math.round((p.y+1.25)/2.5*28)+1));
  el.style.gridColumn=col; el.style.gridRow=row;
  el.style.animationDelay=(i%17)*-0.13+"s";
  heart.appendChild(el);
});
const tg=window.Telegram?.WebApp;
if(tg){tg.ready();tg.expand();}
document.getElementById("secret").addEventListener("click",()=>document.getElementById("modal").classList.remove("hidden"));
document.getElementById("close").addEventListener("click",()=>document.getElementById("modal").classList.add("hidden"));
document.getElementById("modal").addEventListener("click",e=>{if(e.target.id==="modal")e.currentTarget.classList.add("hidden")});
