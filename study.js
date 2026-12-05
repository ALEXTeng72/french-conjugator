(()=>{
const $=id=>document.getElementById(id),rand=n=>Math.floor(Math.random()*n);
const POOL="parler manger commencer payer acheter appeler espérer finir choisir réussir vendre attendre répondre être avoir aller faire pouvoir vouloir savoir dire voir venir prendre comprendre devenir aimer donner étudier".split(" ");
const TN=["Présent","Passé composé","Imparfait","Futur simple","Conditionnel présent","Subjonctif présent","Impératif"];
const DAYS=[0,1,3,7,16],DAY=864e5;
let S={};try{S=JSON.parse(localStorage.getItem("cj")||"{}")}catch(e){}
const save=()=>{try{localStorage.setItem("cj",JSON.stringify(S))}catch(e){}};
const strip=h=>h.replace(/<[^>]+>/g,"");
const norm=t=>strip(t).toLowerCase().replace(/\([es]\)/g,"").replace(/'/g,"’").replace(/\s+/g," ").trim();
function speak(t){try{
 const u=new SpeechSynthesisUtterance(t.replace(/\([es]\)/g,"").replace(/ils\/elles/g,"ils").replace(/il\/elle/g,"il"));
 u.lang="fr-FR";u.rate=.9;
 const v=speechSynthesis.getVoices().find(x=>x.lang.replace("_","-").startsWith("fr"));if(v)u.voice=v;
 speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function mk(v,t,p){const r=build(v);if(r.err)return null;const row=r.T[t][1][p];if(!row||row[0]==="—")return null;
 const a=strip(row[1]);return{id:v+"|"+t+"|"+p,v,t,pn:row[0],ans:a,sp:row[0]+(row[0].endsWith("’")?"":" ")+a}}
const fromId=id=>{const[a,b,c]=id.split("|");return mk(a,+b,+c)};
const ids=()=>Object.keys(S).filter(k=>k[0]!=="_");
function pick(){
 const now=Date.now(),only=$("onlyw").checked,pool=ids().filter(k=>only?S[k].b===0:S[k].d<=now);
 if(only)return pool.length?fromId(pool[rand(pool.length)]):null;
 if(pool.length&&Math.random()<.7)return fromId(pool[rand(pool.length)])||mk("parler",0,0);
 for(let i=0;i<60;i++){const c=mk(POOL[rand(POOL.length)],rand(7),rand(6));if(c&&!S[c.id])return c}
 return ids().length?fromId(ids().sort((a,b)=>S[a].d-S[b].d)[0]):mk("parler",0,0);
}
function rate(ok){
 const o=S[cur.id]||{b:0,d:0};o.b=ok?Math.min(4,o.b+1):0;o.d=Date.now()+(ok?DAYS[o.b]*DAY:0);S[cur.id]=o;
 const t=new Date().toDateString(),s=S._s&&S._s.t===t?S._s:{t,n:0,ok:0};s.n++;if(ok)s.ok++;S._s=s;save();
}
function stats(){
 const now=Date.now(),s=S._s&&S._s.t===new Date().toDateString()?S._s:{n:0,ok:0};
 return "今天 "+s.n+" 题，答对 "+s.ok+" · 待复习 "+ids().filter(k=>S[k].d<=now).length+" · 错题 "+ids().filter(k=>S[k].b===0).length;
}
let cur,mode="fill",shown=false;
const B=$("viewB");
B.innerHTML='<div class="in"><button type="button" class="c tab2" data-m="fill" aria-pressed="true">填空</button><button type="button" class="c tab2" data-m="card" aria-pressed="false">闪卡</button><label><input type="checkbox" id="onlyw">只练错题</label></div><p class="sub" id="st"></p><div id="card"></div>';
function next(){cur=pick();shown=false;draw()}
function draw(res){
 $("st").textContent=stats();const k=$("card");
 if(!cur){k.innerHTML='<p class="tag">现在没有错题。</p>';return}
 let h='<h2 class="verb" style="font-size:36px;margin:0">'+cur.pn+' ___</h2><p class="tag">'+cur.v+' · '+TN[cur.t]+'</p>';
 if(!shown)h+=mode==="fill"?'<div class="in"><input id="a" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="答案"><button id="ck" type="button">检查</button></div>':'<div class="in"><button id="ck" type="button">翻面</button></div>';
 else h+=(res?'<p class="'+(res==="ok"?"good":"err")+'" style="margin:0">'+(res==="ok"?"答对了":"答错了")+'</p>':"")+'<p class="ans"><b>'+cur.sp+'</b></p><div class="in"><button class="c" id="sp" type="button">🔊 发音</button>'+(res?'<button id="nx" type="button">下一题</button>':'<button class="c" id="no" type="button">忘了</button><button id="ok" type="button">记得</button>')+'</div>';
 k.innerHTML=h;const g=x=>k.querySelector("#"+x);
 if(g("a")){g("a").focus();g("a").addEventListener("keydown",e=>{if(e.key==="Enter")g("ck").click()})}
 if(g("ck"))g("ck").onclick=()=>{
  if(mode==="fill"){const ok=norm(g("a").value)===norm(cur.ans);rate(ok);shown=true;draw(ok?"ok":"no")}
  else{shown=true;draw()}
  speak(cur.sp)};
 if(g("sp"))g("sp").onclick=()=>speak(cur.sp);
 if(g("nx"))g("nx").onclick=next;
 if(g("ok"))g("ok").onclick=()=>{rate(true);next()};
 if(g("no"))g("no").onclick=()=>{rate(false);next()};
}
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{
 const isB=b.dataset.t==="B";$("viewA").hidden=isB;B.hidden=!isB;
 document.querySelectorAll(".tab").forEach(x=>x.setAttribute("aria-pressed",x===b));
 if(isB&&!cur)next()});
document.querySelectorAll(".tab2").forEach(b=>b.onclick=()=>{
 mode=b.dataset.m;document.querySelectorAll(".tab2").forEach(x=>x.setAttribute("aria-pressed",x===b));next()});
$("onlyw").onchange=next;
$("out").addEventListener("click",e=>{
 const r=e.target.closest(".r"),h=e.target.closest("h3");
 if(r)speak(r.textContent);else if(h)speak([...h.parentNode.querySelectorAll(".r")].map(x=>x.textContent).join(". "))});
if("serviceWorker" in navigator&&location.protocol.indexOf("http")===0)navigator.serviceWorker.register("sw.js").catch(()=>{});
})();
