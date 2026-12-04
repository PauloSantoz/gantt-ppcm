const PLAN=[[1, 1, "2027-01-12", "2027-01-16"], [2, 1, "2027-01-19", "2027-01-23"], [3, 1, "2027-01-26", "2027-01-30"], [4, 1, "2027-02-02", "2027-02-06"], [5, 1, "2027-02-09", "2027-02-13"], [6, 1, "2027-02-16", "2027-02-20"], [7, 1, "2027-02-23", "2027-02-27"], [8, 1, "2027-03-02", "2027-03-06"], [9, 1, "2027-03-09", "2027-03-13"], [10, 1, "2027-03-16", "2027-03-20"], [11, 1, "2027-03-23", "2027-03-27"], [12, 1, "2027-03-30", "2027-04-03"], [13, 1, "2027-04-06", "2027-04-10"], [14, 1, "2027-04-13", "2027-04-17"], [1, 2, "2027-04-20", "2027-05-01"], [2, 2, "2027-05-04", "2027-05-15"], [3, 2, "2027-05-18", "2027-05-29"], [4, 2, "2027-06-01", "2027-06-12"], [5, 2, "2027-06-15", "2027-06-26"], [6, 2, "2027-06-29", "2027-07-10"], [7, 2, "2027-07-13", "2027-07-24"], [8, 2, "2027-07-27", "2027-08-07"], [9, 2, "2027-08-10", "2027-08-21"], [10, 2, "2027-08-24", "2027-09-04"], [11, 2, "2027-09-07", "2027-09-18"], [12, 2, "2027-09-21", "2027-10-02"], [13, 2, "2027-10-05", "2027-10-16"], [14, 2, "2027-10-19", "2027-10-30"]],PUMP=[[1, 1, "2027-02-20"], [2, 1, "2027-02-20"], [3, 1, "2027-02-20"], [4, 1, "2027-02-20"], [5, 1, "2027-02-20"], [6, 1, "2027-02-20"], [7, 1, "2027-02-20"], [8, 1, "2027-02-27"], [9, 1, "2027-02-27"], [10, 1, "2027-02-27"], [11, 1, "2027-02-27"], [12, 1, "2027-02-27"], [13, 1, "2027-02-27"], [14, 1, "2027-02-27"], [1, 2, "2027-06-19"], [2, 2, "2027-06-19"], [3, 2, "2027-06-19"], [4, 2, "2027-06-19"], [5, 2, "2027-06-19"], [6, 2, "2027-06-19"], [7, 2, "2027-06-19"], [8, 2, "2027-06-26"], [9, 2, "2027-06-26"], [10, 2, "2027-06-26"], [11, 2, "2027-06-26"], [12, 2, "2027-06-26"], [13, 2, "2027-06-26"], [14, 2, "2027-06-26"], [1, 3, "2027-10-16"], [2, 3, "2027-10-16"], [3, 3, "2027-10-16"], [4, 3, "2027-10-16"], [5, 3, "2027-10-16"], [6, 3, "2027-10-16"], [7, 3, "2027-10-16"], [8, 3, "2027-10-23"], [9, 3, "2027-10-23"], [10, 3, "2027-10-23"], [11, 3, "2027-10-23"], [12, 3, "2027-10-23"], [13, 3, "2027-10-23"], [14, 3, "2027-10-23"]],HOL={"2027-01-01": "Confraternização", "2027-02-08": "Carnaval (seg)", "2027-02-09": "Carnaval", "2027-03-26": "Sexta-feira Santa", "2027-04-21": "Tiradentes", "2027-05-01": "Dia do Trabalho", "2027-05-27": "Corpus Christi", "2027-07-09": "Rev. Constitucionalista (SP)", "2027-09-07": "Independência", "2027-10-12": "N. Sra. Aparecida", "2027-11-02": "Finados", "2027-11-15": "Proclamação da República", "2027-11-20": "Consciência Negra", "2027-12-25": "Natal"},EQ=[{"n": "Termoformadora", "c": "#6f42c1", "s": "diamond"}, {"n": "Bomba de vácuo", "c": "#b9a2ee", "s": "diamond"}, {"n": "Esteira de Laminação", "c": "#f08c00", "s": "triangle"}, {"n": "Recheadora", "c": "#d6336c", "s": "circle"}];
const MES=["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];
const D0=Date.UTC(2027,0,1),DAY=864e5,BV="Bomba de vácuo",STEP=18;
const di=s=>Math.round((Date.UTC(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10))-D0)/DAY);
const f=s=>s.slice(8,10)+"/"+s.slice(5,7);
const open={};let allOpen=true;const sel=new Set(EQ.map(e=>e.n));
const Z=document.getElementById("z");if(innerWidth<=700)Z.value=6;
const bvE=EQ.find(e=>e.n==BV);
const ico=e=>'<span class="ic '+e.s+'" style="background:'+e.c+'"></span>';
function menu(){const m=document.getElementById("menu");m.innerHTML="<span>Equipamentos:</span>";
 const mk=(h,cls,fn)=>{const b=document.createElement("button");b.className="chip "+cls;b.innerHTML=h;b.onclick=fn;m.appendChild(b)};
 mk("Todos","all",()=>{EQ.forEach(e=>sel.add(e.n));menu();draw()});
 EQ.forEach(e=>mk(ico(e)+e.n+(e.n==BV?" (da Termoformadora)":""),sel.has(e.n)?"on":"off",()=>{sel.has(e.n)?sel.delete(e.n):sel.add(e.n);menu();draw()}))}
function bg(w){let h="";for(let i=0;i<365;i++){const dow=new Date(D0+i*DAY).getUTCDay();if(dow==0||dow==1)h+='<div class="fo" style="left:'+i*w+'px;width:'+w+'px"></div>'}
 Object.keys(HOL).forEach(k=>{h+='<div class="fe" data-t="'+HOL[k]+' ('+f(k)+')" style="left:'+di(k)*w+'px;width:'+w+'px"></div>'});return h}
function seg(r,w,list,name,multi){const a=di(r[2]),n=di(r[3])-a+1,x=a*w+w/2,end=(a+n)*w,tip=name+" | "+r[1]+"a fase | "+f(r[2])+" a "+f(r[3]);
 const last=x+(list.length-1)*STEP,ls=multi?last+10:x,lw=Math.max(end-ls,2),col=multi?"#000":list[0].c;
 let h='<div class="ln" data-t="'+tip+'" style="left:'+ls+'px;width:'+lw+'px;background:'+col+'"></div>';
 list.forEach((e,i)=>{h+='<div class="mk '+e.s+'" data-t="'+tip+'" style="left:'+(x+i*STEP)+'px;background:'+e.c+'"></div>'});
 h+='<div class="lb" style="left:'+(last+10)+'px;color:'+(multi?"#000":list[0].c)+'">'+f(r[2])+' - '+f(r[3])+'</div>';return h}
function pseg(p,w,L,label){const x=di(p[2])*w+w/2,tip=L+" - Bomba BV-"+String(p[0]).padStart(2,"0")+" | "+p[1]+"a troca de bloco | sabado "+f(p[2]);
 return '<div class="mk pm '+bvE.s+'" data-t="'+tip+'" style="left:'+x+'px;background:'+bvE.c+'"></div>'+(label?'<div class="lb" style="left:'+(x+10)+'px;color:#7d5fcf">'+f(p[2])+'</div>':'')}
function sub(e,L,ps,pp,w,W,B){return '<div class="row sub"><div class="nm'+(e.n==BV?" in":"")+'">'+ico(e)+"<span>"+(e.n==BV?"Bomba de vácuo (BV-"+L.slice(-2)+")":e.n)+'</span></div><div class="tl" style="width:'+W+'px">'+B+(e.n==BV?pp.map(p=>pseg(p,w,L,true)).join(""):ps.map(p=>seg(p,w,[e],L+" - "+e.n,false)).join(""))+'</div></div>'}
const T=document.getElementById("t");
function showT(txt,x,y){T.textContent=txt;T.style.display="block";const r=T.getBoundingClientRect();T.style.left=Math.max(6,Math.min(x+12,innerWidth-r.width-6))+"px";T.style.top=Math.max(6,Math.min(y+12,innerHeight-r.height-6))+"px"}
document.addEventListener("click",ev=>{const el=ev.target.closest("[data-t]");if(el)showT(el.dataset.t,ev.clientX,ev.clientY);else T.style.display="none"});
document.getElementById("wrap").addEventListener("scroll",()=>T.style.display="none",{passive:true});
function draw(){const w=+Z.value,W=365*w,B=bg(w);
 let h='<div class="row hd"><div class="nm">Linha / Equip.</div><div class="tl" style="width:'+W+'px">';
 for(let m=0;m<12;m++){const a=di("2027-"+String(m+1).padStart(2,"0")+"-01"),b=m<11?di("2027-"+String(m+2).padStart(2,"0")+"-01"):365;h+='<div class="mo" style="left:'+a*w+'px;width:'+(b-a)*w+'px">'+MES[m]+'</div>'}
 h+='</div></div><div class="row hd2"><div class="nm">Semana</div><div class="tl" style="width:'+W+'px">';
 for(let i=4;i<365;i+=7){const dt=new Date(D0+i*DAY);h+='<div class="wk" style="left:'+i*w+'px;width:'+7*w+'px">'+(w>=8?String(dt.getUTCDate()).padStart(2,"0")+"/"+String(dt.getUTCMonth()+1).padStart(2,"0"):"")+'</div>'}
 h+='</div></div>';
 const vis=EQ.filter(e=>sel.has(e.n)),main=vis.filter(e=>e.n!=BV),hasBV=sel.has(BV);
 if(!vis.length)h+='<div class="empty">Nenhum equipamento selecionado. Toque em um item do menu para exibir as manutencoes.</div>';
 else for(let n=1;n<=14;n++){const L="Linha "+String(n).padStart(2,"0"),ps=PLAN.filter(p=>p[0]==n),pp=PUMP.filter(p=>p[0]==n),op=allOpen||open[n];
   h+='<div class="row l" data-n="'+n+'" title="'+(op?"Recolher":"Expandir")+' '+L+'"><div class="nm"><span class="tg">'+(op?"&#9662;":"&#9656;")+'</span><span>'+L+'</span>'+(op?"":'<span style="display:inline-flex;gap:4px">'+vis.map(ico).join("")+'</span>')+'</div><div class="tl" style="width:'+W+'px">'+(op?"":B+(main.length?ps.map(p=>seg(p,w,main,L+" ("+main.map(e=>e.n).join(", ")+")",true)).join(""):"")+(hasBV?pp.map(p=>pseg(p,w,L,false)).join(""):""))+'</div></div>';
   if(op)vis.forEach(e=>{h+=sub(e,L,ps,pp,w,W,B)})}
 const g=document.getElementById("g");g.innerHTML=h;
 g.querySelectorAll(".l").forEach(e=>e.addEventListener("click",ev=>{if(ev.target.closest("[data-t]"))return;if(allOpen){allOpen=false;for(let k=1;k<=14;k++)open[k]=true;document.getElementById("x").textContent="Expandir tudo"}open[e.dataset.n]=!open[e.dataset.n];draw()}));
 g.querySelectorAll("[data-t]").forEach(e=>{e.onmousemove=ev=>{if(ev.pointerType!=="touch")showT(e.dataset.t,ev.clientX,ev.clientY)};e.onmouseleave=()=>T.style.display="none"})}
Z.oninput=draw;
document.getElementById("x").onclick=function(){allOpen=!allOpen;if(!allOpen)for(let k=1;k<=14;k++)open[k]=false;this.textContent=allOpen?"Recolher tudo":"Expandir tudo";draw()};
const GT=[["recheio","Gantt Linhas de Recheio"],["pani","Gantt Linhas de Panificação"]];let cur="recheio";
function gnav(){const n=document.getElementById("gnav");n.innerHTML="<span>Gantt:</span>";
 GT.forEach(([k,t])=>{const b=document.createElement("button");b.className="chip gt"+(k==cur?" on":"");b.textContent=t;b.onclick=()=>{cur=k;setG()};n.appendChild(b)})}
function setG(){const r=cur=="recheio";
 document.getElementById("menu").style.display=r?"":"none";
 document.querySelector(".bar0").style.display=r?"":"none";
 document.getElementById("wrap").style.display=r?"":"none";
 document.getElementById("pani").style.display=r?"none":"flex";
 document.getElementById("ttl").textContent=r?"Gantt 2027 - Linhas de Recheio (previa v9)":"Gantt 2027 - Linhas de Panificação (previa v9)";
 T.style.display="none";gnav()}
gnav();menu();draw();
