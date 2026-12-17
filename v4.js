(function(){var d=document,R=d.documentElement,q=function(s){return d.querySelector(s)};
var I={About:"M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1-5 15-5 16 0",Interests:"M12 3l3 6 6 1-4 4 1 7-6-3-6 3 1-7-4-4 6-1z",Journey:"M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5",Leadership:"M5 21V4h13l-3 4 3 4H5",Notes:"M6 3h9l4 4v14H6zM9 12h7M9 16h7",Skills:"M14 7a4 4 0 015-4l-3 3 2 2 3-3a4 4 0 01-5 5L8 19l-3-3 9-9",Contact:"M3 6h18v12H3zM3 7l9 7 9-7"};
var nav=q("header nav"),ls=[].slice.call(d.querySelectorAll("header nav div a"));
ls.forEach(function(a){var p=I[a.textContent];if(p)a.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24"><path d="'+p+'"/></svg>')});
var m=d.createElement("button");m.id="mb";m.textContent="☰";m.setAttribute("aria-label","Menu");nav.appendChild(m);m.onclick=function(){nav.classList.toggle("open")};ls.forEach(function(a){a.addEventListener("click",function(){nav.classList.remove("open")})});
function mark(){var c;ls.forEach(function(a){var e=d.getElementById(a.hash.slice(1));if(e&&e.getBoundingClientRect().top<innerHeight/2)c=a});ls.forEach(function(a){a.classList.toggle("on",a==c)})}addEventListener("scroll",mark);mark();
var ring=q(".ring div");if(ring){var im=ring.children,N=im.length,k=0;[].forEach.call(im,function(e,i){e.style.transform="rotateY("+i*360/N+"deg) translateZ(500px)"});var turn=function(){ring.style.transform="translateZ(-500px) rotateY("+(-k*360/N)+"deg)"};turn();q("#pv").onclick=function(){k--;turn()};q("#nx").onclick=function(){k++;turn()};setInterval(function(){k++;turn()},3500)}
var f=q("#f");if(!f)return;var st=q("#st"),btn=f.querySelector(".btn");

var rules={name:[/^\s*\S{2,}.*$/,"Write your full name."],email:[/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i,"Write a valid email."],university:[/\S{2,}/,"Write your university."],mobile:[/^(?:(?:\+?88)?01[3-9]\d{8}|\+(?!88)\d{8,15})$/,"Write a valid mobile number."],reason:[/^[\s\S]*\S[\s\S]{13,}\S/,"Write at least 15 characters."]};
f.onsubmit=function(ev){ev.preventDefault();var ok=true;Object.keys(rules).forEach(function(n){var e=f.elements[n],v=e.value.trim();if(n=="mobile")v=v.replace(/[\s-]/g,"");var good=rules[n][0].test(v),t=e.nextElementSibling;if(!t||t.className!="er"){t=d.createElement("span");t.className="er";e.after(t)}t.textContent=good?"":rules[n][1];if(!good)ok=false});
if(!ok){st.textContent="Please correct the marked boxes.";return}
var last=0;try{last=+localStorage.getItem("t")}catch(x){}if(Date.now()-last<60000){st.textContent="Please wait a minute before sending again.";return}
var hp=f.querySelector("[name=_gotcha],[name=_honey]");if(hp&&hp.value)return;btn.disabled=true;var old=btn.textContent;btn.textContent="Sending…";st.style.color="";st.textContent="Sending your message, please wait…";
var r=btn.getBoundingClientRect(),p=d.createElement("div");p.className="fly";p.textContent="➤";p.style.left=r.left+r.width/2+"px";p.style.top=r.top+"px";d.body.appendChild(p);setTimeout(function(){p.remove()},1400);
var data={name:f.elements.name.value,email:f.elements.email.value,university:f.elements.university.value,mobile:f.elements.mobile.value,reason:f.elements.reason.value,_subject:"Website message from "+f.elements.name.value,_replyto:f.elements.email.value},ac=new AbortController(),to=setTimeout(function(){ac.abort()},20000);
fetch("https://formspree.io/f/mvkrqkoe",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(data),signal:ac.signal}).then(function(x){return x.json()}).then(function(j){clearTimeout(to);if(!(j.ok===true||String(j.success)==="true"))throw 0;try{localStorage.setItem("t",Date.now())}catch(x){}f.reset();btn.textContent="Sent ✓";st.style.color="#34d399";st.textContent="✓ Message sent. Thank you, I will reply soon.";setTimeout(function(){btn.disabled=false;btn.textContent=old},4000)}).catch(function(){clearTimeout(to);btn.disabled=false;btn.textContent=old;st.style.color="#ff6b6b";st.textContent="Could not send. Please try again, or email irfanhasan.ahm2005@gmail.com directly."})};
if(!matchMedia("(pointer:fine)").matches||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
var c=d.createElement("canvas");c.id="net";d.body.appendChild(c);var g=c.getContext("2d");
addEventListener("mousemove",function(e){if(c.width!=innerWidth||c.height!=innerHeight){c.width=innerWidth;c.height=innerHeight}g.clearRect(0,0,c.width,c.height);var r=btn.getBoundingClientRect(),x=Math.max(r.left,Math.min(e.clientX,r.right)),y=Math.max(r.top,Math.min(e.clientY,r.bottom));if(Math.hypot(e.clientX-x,e.clientY-y)>130)return;
g.strokeStyle="#38bdf8";g.shadowColor="#38bdf8";g.shadowBlur=6;g.lineWidth=1.4;var X=e.clientX,Y=e.clientY,P=[];
for(var i=0;i<8;i++){var a=i*Math.PI/4,px=X+Math.cos(a)*24,py=Y+Math.sin(a)*24;P.push([px,py]);g.beginPath();g.moveTo(r.left+r.width*(i+.5)/8,r.top+r.height/2);g.quadraticCurveTo((X+r.left+r.width/2)/2,(Y+r.top)/2+20,px,py);g.lineTo(X,Y);g.stroke()}
[1,.55].forEach(function(k){g.beginPath();P.concat([P[0]]).forEach(function(p){g.lineTo(X+(p[0]-X)*k,Y+(p[1]-Y)*k)});g.stroke()})});
addEventListener("scroll",function(){g.clearRect(0,0,c.width,c.height)})})();
(function(){var d=document;
function rings(){[].forEach.call(d.querySelectorAll(".gr3"),function(g){var rg=g.querySelector(".rg"),it=rg.children,N=it.length,k=0,W=200,R=Math.round(W/2/Math.tan(Math.PI/N))+34,st=d.createElement("div");st.className="st";g.insertBefore(st,g.firstChild);st.appendChild(rg);
[].forEach.call(it,function(e,i){e.style.transform="rotateY("+i*360/N+"deg) translateZ("+R+"px)"});
var t=function(){rg.style.transform="translateZ(-"+R+"px) rotateY("+(-k*360/N)+"deg)"},h=0;t();g.querySelector(".gp").onclick=function(){k--;t()};g.querySelector(".gn").onclick=function(){k++;t()};g.onmouseenter=function(){h=1};g.onmouseleave=function(){h=0};setInterval(function(){if(!h&&!d.hidden){k++;t()}},3500)})}
rings();
function go(){var s=d.getElementById("stats");if(s)s.classList.add("go")}
if(!d.getElementById("intro-f"))go();else d.addEventListener("introdone",go);d.addEventListener("introdone",go)})();
