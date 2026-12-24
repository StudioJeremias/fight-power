{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const liga=(a,t)=>{a.href="https://wa.me/5516991671016?text="+encodeURIComponent(t);a.target="_blank";a.rel="noopener"},OI="Olá! Vi o site da Fight Power e quero saber como começar a treinar.";
$$("[data-wa]").forEach(a=>liga(a,OI));$("[data-year]").textContent=new Date().getFullYear();
$$("h2").forEach(el=>{const w=el.textContent.trim().split(/\s+/);el.dataset.w="";el.replaceChildren(...w.flatMap((x,i)=>{const o=document.createElement("span");o.className="w";o.style.setProperty("--i",i);o.textContent=x;return i?[" ",o]:[o]}))});
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));
// a sequência de três golpes repete com o mouse ou o toque na logo
const lg=$(".topo__l"),t0=performance.now(),golpe=()=>{if(performance.now()-t0<3300||lg.classList.contains("de-novo"))return;lg.classList.add("de-novo");setTimeout(()=>lg.classList.remove("de-novo"),1000)};lg.onpointerenter=golpe;lg.onclick=golpe;
// nó dos treinos
const op=$$(".ops button"),lc=$$(".lc"),junta=l=>l.length<2?l.join(""):l.slice(0,-1).join(", ")+" e "+l.at(-1);
const conta=()=>{const on=op.filter(b=>b.getAttribute("aria-pressed")=="true").map(b=>b.dataset.m),t=junta(on);lc.forEach(l=>l.classList.toggle("on",on.includes(l.dataset.m)));
$("[data-res]").textContent=on.length==3?"Nó completo: os três treinos.":on.length?"Seu nó: "+t+".":"Nenhum laço fechado ainda.";
liga($("[data-envia]"),on.length?`Olá! Vi o site da Fight Power e quero treinar ${t}. Como funciona?`:OI)};
const troca=m=>{const b=op.find(b=>b.dataset.m==m);b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!="true");conta()};
op.forEach(b=>b.onclick=()=>troca(b.dataset.m));lc.forEach(l=>l.onclick=()=>troca(l.dataset.m));conta();
// cordas do ringue: balançam ao entrar, com o mouse e com o toque
const balanca=(rd,f=1)=>{if(calmo||rd.dataset.b)return;rd.dataset.b=1;const p=rd.querySelector(".fio"),b=rd.classList.contains("rd--f")?52:20,t0=performance.now(),q=t=>{const s=(t-t0)/1000,y=b+26*f*Math.exp(-4.2*s)*Math.sin(s*26);p.setAttribute("d",`M0 20Q50 ${y.toFixed(2)} 100 20`);if(s<1.4)requestAnimationFrame(q);else{p.setAttribute("d",`M0 20Q50 ${b} 100 20`);delete rd.dataset.b}};requestAnimationFrame(q)};
const rds=$$(".rd");rds.forEach(r=>{r.onpointerenter=()=>balanca(r);r.onclick=()=>balanca(r)});
// horário de Sertãozinho
const S=[5.5,21],H={0:null,1:S,2:S,3:S,4:S,5:S,6:[9,12]},D=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],f=h=>(h|0)+"h"+(h%1?"30":"");
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),a=+p.hour+p.minute/60,h=H[d],on=!!h&&a>=h[0]&&a<h[1];let s;
if(on)s=`até as ${f(h[1])} de hoje`;else if(h&&a<h[0])s=`abre hoje às ${f(h[0])}`;else{let n=1;while(!H[(d+n)%7])n++;const q=(d+n)%7;s=`abre ${n==1?"amanhã":q==0||q==6?"no "+D[q]:"na "+D[q]} às ${f(H[q][0])}`}
const e=on?"Aberta agora":"Fechada agora";document.body.classList.toggle("on",on);$("[data-est]").textContent=e;$("[data-status]").textContent=s;$("[data-status2]").textContent=e+", "+s;
rds.forEach(r=>{const hj=r.dataset.d.split(" ").includes(""+d),n=r.querySelector(".sino");r.classList.toggle("hoje",hj);if(n){n.hidden=!(hj&&on);n.style.setProperty("--x",((a-5)/17*100).toFixed(2)+"%")}})};
hora();setInterval(hora,6e4);
// cada bloco entra uma vez
const sobe=b=>{const n=+b.dataset.n,t0=performance.now(),q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));b.textContent=(n*(1-(1-k)**3)).toFixed(1).replace(".",",");if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);e.classList.add("v");if(calmo)return;e.querySelectorAll("[data-n]").forEach(sobe);if(e.classList.contains("ring"))rds.forEach((r,i)=>setTimeout(()=>balanca(r,1.2),350+i*160))}),{threshold:.12,rootMargin:"0px 0px -5% 0px"});
$$("[data-v],[data-w]").forEach(e=>olho.observe(e));
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-68px 0px 0px"}).observe(lg)}
