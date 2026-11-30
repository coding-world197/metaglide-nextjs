(function(){
var $=function(i){return document.getElementById(i)};
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll(".rv").forEach(function(el){io.observe(el)});
var s=["Meta Ads","Web Development","Graphic Design","Meta Ads","Web Development","Graphic Design"];
$("tk").innerHTML=s.concat(s).map(function(t){return"<span>"+t+"</span><i></i>"}).join("");
var r=$("rot"),spans=r.children,i=0,h=spans[0].offsetHeight;
function setH(){h=r.offsetHeight}
function go(){i++;[].forEach.call(spans,function(x){x.style.transition="transform .6s cubic-bezier(.7,0,.2,1)";x.style.transform="translateY(-"+i*100+"%)"});
if(i===spans.length-1){setTimeout(function(){[].forEach.call(spans,function(x){x.style.transition="none";x.style.transform="translateY(0)"});i=0},650)}}
setInterval(go,2400);
var bar=$("bar"),hd=$("hd");
function sc(){var d=document.documentElement,p=d.scrollTop/(d.scrollHeight-innerHeight);bar.style.transform="scaleX("+p+")";hd.classList.toggle("s",d.scrollTop>10)}
addEventListener("scroll",sc,{passive:true});sc();
document.querySelectorAll(".card").forEach(function(c){
function t(e){var b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;c.style.transition="transform .2s ease-out,box-shadow .3s";c.style.transform="rotateY("+x*8+"deg) rotateX("+-y*8+"deg) translateY(-6px) scale(1.02)"}
c.addEventListener("pointerdown",t);c.addEventListener("pointermove",t);
["pointerleave","pointerup","pointercancel"].forEach(function(n){c.addEventListener(n,function(){c.style.transform=""})})});
var mb=$("mb"),lk=document.querySelector(".links");
mb.addEventListener("click",function(){var o=lk.classList.toggle("open");mb.setAttribute("aria-expanded",o)});
lk.addEventListener("click",function(e){if(e.target.tagName==="A"){lk.classList.remove("open");mb.setAttribute("aria-expanded","false")}});
var ENDPOINT="/api/contact"; /* paste your Formspree form URL here, e.g. https://formspree.io/f/xxxxxxx */
$("f").addEventListener("submit",function(ev){ev.preventDefault();var f=ev.target,d=new FormData(f),m=$("msg"),btn=f.querySelector("button");
function ok(){f.innerHTML='<div class="ok"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l8 8 14-16"/></svg><h3>Thank you, your message has been sent!</h3><p>We’ll reply to your email within 24 hours.</p></div>'}
function mail(){var b="Name: "+d.get("n")+"\nEmail: "+d.get("email")+"\nService: "+d.get("s")+"\n\n"+d.get("m");
m.textContent="Your email app is open. Press Send there to deliver your message.";
location.href="mailto:metaglidemarketing@gmail.com?subject="+encodeURIComponent("New enquiry: "+d.get("s"))+"&body="+encodeURIComponent(b)}
if(!ENDPOINT){mail();return}
btn.disabled=true;btn.textContent="Sending…";
fetch(ENDPOINT,{method:"POST",body:d,headers:{Accept:"application/json"}}).then(function(r){if(r.ok)ok();else throw 0}).catch(function(){btn.disabled=false;btn.textContent="Send message";mail()})});
})();


(function(){
var cfg=document.getElementById("cfg"),WA_NUMBER=cfg?cfg.dataset.wa:""; /* WhatsApp number with country code, no + or spaces, e.g. 923001234567 */
var fb=document.querySelectorAll(".fl button"),it=document.querySelectorAll(".wi");
fb.forEach(function(b){b.addEventListener("click",function(){fb.forEach(function(x){x.classList.remove("on")});b.classList.add("on");var c=b.dataset.c;it.forEach(function(i){i.classList.toggle("h",c!=="all"&&i.dataset.c!==c)})})});
var lb=document.getElementById("lb"),li=lb.querySelector("img");
it.forEach(function(i){i.addEventListener("click",function(){li.src=i.querySelector("img").src;li.alt=i.dataset.t;lb.classList.add("open")})});
lb.addEventListener("click",function(){lb.classList.remove("open")});
addEventListener("keydown",function(e){if(e.key==="Escape")lb.classList.remove("open")});
if(WA_NUMBER){var a=document.createElement("a");a.className="wa";a.href="https://wa.me/"+WA_NUMBER+"?text="+encodeURIComponent("Hi MetaGlide, I’d like to know more about your services.");a.target="_blank";a.rel="noopener";a.setAttribute("aria-label","Chat with MetaGlide on WhatsApp");a.setAttribute("title","Chat with us on WhatsApp");a.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 00-8.6 15l-1.4 5 5.1-1.3A10 10 0 1012 2zm5.2 14c-.2.6-1.3 1.1-1.8 1.2-.5.1-1.1.1-1.8-.1-1.9-.6-3.6-1.8-4.9-3.5-.7-.9-1.4-2-1.4-3.2 0-1.1.6-1.7.8-1.9.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.4.6c-.1.2-.3.3-.1.6.8 1.3 1.9 2.2 3.2 2.8.3.1.4.1.6-.1l.7-.9c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.4.4 0 .2 0 .6-.1 1z"/></svg>';document.body.appendChild(a)}
})();
