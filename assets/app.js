{
// BASE REAL: Convenios_2020-vigentes.csv, publicada en datos/base.json.
// Cada fila de la base se expande a sus 40 columnas y se convierte al esquema con filaAConvenio().
let CONVENIOS = [];
let ES_EJEMPLO = false;

// ---------- Catálogos ----------
const CLASES={0:"N/A",1:"Intercambio académico",2:"Doble Titulación",3:"Cursos cortos",4:"Movilidad docente",5:"Investigación",6:"Prácticas",7:"Graduados",8:"Programas de Cooperación"};
const ESTADOS={vigente:"Vigente",en_renovacion:"En renovación",en_pausa:"En pausa",vencido:"Vencido"};
const EST_COLOR={vigente:"var(--verde)",en_renovacion:"var(--lima)",en_pausa:"var(--cielo)",vencido:"var(--naranja)"};
const RENOV={si:"Sí",no:"No",indefinida:"Vigencia indefinida"};
const TIPOS={marco:"Marco",especifico:"Específico"};
const AREAS={pregrado:"Pregrado",posgrado:"Posgrado",investigacion:"Investigación",profesores:"Profesores",extension:"Actividades de extensión",administrativas:"Actividades administrativas",otras_cooperacion:"Otras actividades de cooperación"};
const DISC={negocios:"Negocios y economía",ingenierias:"Ingenierías",ciencias_basicas:"Ciencias básicas",diseno:"Diseño",ciencias_sociales:"Ciencias sociales y humanas",ciencias_educacion:"Ciencias de la educación",musica:"Música",veterinaria:"Veterinaria",bacteriologia:"Bacteriología",medicina:"Medicina"};
const RAMPA=["#cebef9","#acaee6","#865cf0","#5353ed","#2e2eb8"];
const MESES=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];

// Coordenadas [lon, lat] de ciudades colombianas (clave normalizada)
const CIUDADES={"bogota":[-74.08,4.61],"bogota d.c.":[-74.08,4.61],"cali":[-76.52,3.44],"santiago de cali":[-76.52,3.44],"medellin":[-75.57,6.25],"barranquilla":[-74.8,10.96],"cartagena":[-75.51,10.39],"cartagena de indias":[-75.51,10.39],"bucaramanga":[-73.12,7.12],"pereira":[-75.69,4.81],"manizales":[-75.51,5.07],"armenia":[-75.68,4.53],"pasto":[-77.28,1.21],"san juan de pasto":[-77.28,1.21],"popayan":[-76.61,2.44],"ibague":[-75.23,4.44],"neiva":[-75.28,2.93],"villavicencio":[-73.63,4.14],"santa marta":[-74.2,11.24],"cucuta":[-72.51,7.89],"monteria":[-75.88,8.75],"valledupar":[-73.25,10.46],"sincelejo":[-75.4,9.3],"tunja":[-73.37,5.54],"quibdo":[-76.66,5.69],"riohacha":[-72.91,11.54],"florencia":[-75.61,1.61],"yopal":[-72.4,5.34],"mocoa":[-76.65,1.15],"leticia":[-69.94,-4.21],"san andres":[-81.7,12.58],"buenaventura":[-77.03,3.88],"palmira":[-76.3,3.54],"tulua":[-76.2,4.08],"jamundi":[-76.54,3.26],"buga":[-76.3,3.9],"guadalajara de buga":[-76.3,3.9],"cartago":[-75.91,4.75],"yumbo":[-76.49,3.58],"candelaria":[-76.35,3.41],"rionegro":[-75.37,6.15],"envigado":[-75.59,6.17],"soacha":[-74.22,4.58],"chia":[-74.06,4.86],"tumaco":[-78.79,1.8],"arauca":[-70.76,7.08],"inirida":[-67.92,3.87],"mitu":[-70.23,1.25],"san jose del guaviare":[-72.64,2.57],"puerto carreno":[-67.49,6.19],"sogamoso":[-72.93,5.71],"duitama":[-73.03,5.83],"girardot":[-74.8,4.3],"barrancabermeja":[-73.85,7.06],"apartado":[-76.63,7.88],"santander de quilichao":[-76.48,3.01],"zarzal":[-76.07,4.39]};
// Nombres de país en español → nombre de la geometría de world-atlas
const PAISES={"estados unidos":"United States of America","eeuu":"United States of America","ee uu":"United States of America","usa":"United States of America","estados unidos de america":"United States of America","espana":"Spain","mexico":"Mexico","francia":"France","alemania":"Germany","italia":"Italy","reino unido":"United Kingdom","inglaterra":"United Kingdom","escocia":"United Kingdom","paises bajos":"Netherlands","holanda":"Netherlands","belgica":"Belgium","suiza":"Switzerland","suecia":"Sweden","noruega":"Norway","dinamarca":"Denmark","finlandia":"Finland","irlanda":"Ireland","polonia":"Poland","republica checa":"Czechia","chequia":"Czechia","hungria":"Hungary","grecia":"Greece","rumania":"Romania","turquia":"Turkey","rusia":"Russia","canada":"Canada","brasil":"Brazil","peru":"Peru","panama":"Panama","republica dominicana":"Dominican Rep.","japon":"Japan","corea del sur":"South Korea","corea":"South Korea","republica de corea":"South Korea","taiwan":"Taiwan","nueva zelanda":"New Zealand","sudafrica":"South Africa","marruecos":"Morocco","egipto":"Egypt","emiratos arabes unidos":"United Arab Emirates","filipinas":"Philippines","tailandia":"Thailand","malasia":"Malaysia","haiti":"Haiti","belice":"Belize","jamaica":"Jamaica","trinidad y tobago":"Trinidad and Tobago","libano":"Lebanon","jordania":"Jordan","ucrania":"Ukraine","eslovaquia":"Slovakia","eslovenia":"Slovenia","croacia":"Croatia","serbia":"Serbia","lituania":"Lithuania","letonia":"Latvia","estonia":"Estonia","islandia":"Iceland","luxemburgo":"Luxembourg","kenia":"Kenya","nigeria":"Nigeria","ghana":"Ghana","etiopia":"Ethiopia","pakistan":"Pakistan","irak":"Iraq","iran":"Iran","arabia saudita":"Saudi Arabia","catar":"Qatar","qatar":"Qatar","korea":"South Korea","malta":"Malta","monaco":"Monaco","singapur":"Singapore","hong kong":"Hong Kong","bulgaria":"Bulgaria","fiyi":"Fiji","austria":"Austria"};
// Países sin polígono en la escala 1:110 m: se dibujan como punto [lon, lat]
// Nombre en español que se muestra cuando la base usa varias grafías
const NOMBRE_PREF={"South Korea":"Corea del Sur","United Kingdom":"Reino Unido","Netherlands":"Países Bajos","United States of America":"Estados Unidos","Dominican Rep.":"República Dominicana"};
const PUNTOS_PAIS={"Malta":[14.45,35.9],"Monaco":[7.42,43.74],"Singapore":[103.82,1.35],"Hong Kong":[114.17,22.32]};

// ---------- Utilidades ----------
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=s=>String(s??"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[.,]/g," ").replace(/\s+/g," ").trim();
const nf=new Intl.NumberFormat("es-CO");
const fmtF=f=>{if(!f)return"";const[y,m,d]=f.split("-").map(Number);return `${d} de ${MESES[m-1]} de ${y}`};
// Avisos agregados: categoría → registros afectados
const avisos=new Map();
const aviso=(cat,id)=>{if(!avisos.has(cat))avisos.set(cat,[]);if(id!=null)avisos.get(cat).push(id)};

// Convierte DD/MM/AAAA (o AAAA-MM-DD, o número de serie de Excel) a AAAA-MM-DD
function parseFecha(v,ctx){
 if(v==null||v==="")return null;const s=String(v).trim();if(!s||/^n\/?a$|indefinid/i.test(norm(s)))return null;
 let m=s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
 if(m)return `${m[3]}-${m[2].padStart(2,"0")}-${m[1].padStart(2,"0")}`;
 m=s.match(/^(\d{4})-(\d{2})-(\d{2})/);if(m)return `${m[1]}-${m[2]}-${m[3]}`;
 if(/^\d{5}$/.test(s)){const d=new Date(Date.UTC(1899,11,30)+Number(s)*864e5);return d.toISOString().slice(0,10)}
 aviso(`Fecha no reconocida «${s}»`,ctx);return null;
}
// Normaliza un registro al esquema y registra los valores fuera de él
function normalizar(r,i){
 const id=r.codigo&&norm(r.codigo)!=="n/a"?r.codigo:`Fila ${i+2}`, o={...r};o.id=i;
 o.codigo=r.codigo&&norm(r.codigo)!=="n/a"?String(r.codigo).trim():"";
 o.institucion=String(r.institucion||"").trim()||"(sin nombre)";
 const na=v=>{const t=String(v??"").trim();return norm(t)==="n/a"?"":t};
 o.pais=na(r.pais);o.ciudad=na(r.ciudad);o.web=na(r.web);o.comentarios=na(r.comentarios)||null;o.programa_cooperacion=na(r.programa_cooperacion)||null;o.periodo_vigencia=na(r.periodo_vigencia);
 // Listas: un convenio multilateral puede nombrar varios países o ciudades en la misma celda
 o.paises=o.pais?o.pais.split(/\s*[,;\n]\s*/).filter(Boolean):[];
 o.ciudades=o.ciudad?o.ciudad.split(/\s*[,;\n]\s*/).filter(Boolean):[];
 if(o.paises.length>1)aviso("Celda de país con varios países (se cuenta en cada uno)",id);
 if(o.ciudades.length>1)aviso("Celda de ciudad con varias ciudades (se cuenta en cada una)",id);
 o.sin_datos=!!r.sin_datos;
 if(o.sin_datos){aviso("Registros sin información de convenio (solo institución y país; ámbito, tipo y fechas en N/A)",id);}
 o.ambito=norm(r.ambito);
 if(!["nacional","internacional"].includes(o.ambito)){if(!o.sin_datos)aviso(`Ámbito «${r.ambito}» fuera del esquema (se asigna por país)`,id);o.ambito=o.paises.length===1&&norm(o.paises[0])==="colombia"?"nacional":"internacional"}
 else if(o.ambito==="internacional"&&o.paises.length===1&&norm(o.paises[0])==="colombia")aviso("Ámbito internacional con país Colombia (se deja como internacional)",id);
 o.tipo_convenio=norm(r.tipo_convenio);if(!TIPOS[o.tipo_convenio]&&!o.sin_datos)aviso(`Tipo de convenio «${r.tipo_convenio}» fuera del esquema`,id);
 o.clase_especifico=Number(r.clase_especifico)||0;if(!(o.clase_especifico in CLASES)){aviso(`Clase de específico «${r.clase_especifico}» fuera del esquema`,id);o.clase_especifico=0}
 if(o.tipo_convenio==="marco"&&o.clase_especifico)aviso("Convenio marco con clase de específico distinta de 0",id);
 if(o.tipo_convenio==="especifico"&&!o.clase_especifico)aviso("Convenio específico sin clase de específico",id);
 if(o.clase_especifico===8&&!o.programa_cooperacion)aviso("Clase 8 sin nombre de programa de cooperación",id);
 o.estado=norm(r.estado).replace(/ /g,"_");if(!ESTADOS[o.estado])aviso(`Estado «${r.estado}» fuera del esquema`,id);
 o.renovacion_automatica=norm(r.renovacion_automatica);if(!RENOV[o.renovacion_automatica]&&!o.sin_datos)aviso(`Renovación automática «${r.renovacion_automatica||"vacía"}» fuera del esquema`,id);
 o.inicio=parseFecha(r.inicio_vigencia,id);o.fin=parseFecha(r.fin_vigencia,id);o.ult=parseFecha(r.ultima_renovacion,id);
 o.anio=o.inicio?Number(o.inicio.slice(0,4)):null;if(!o.anio&&!o.sin_datos)aviso("Sin fecha de inicio (no aparece en la línea de tiempo)",id);
 if(o.inicio&&o.fin&&o.fin<o.inicio)aviso("Fecha de fin anterior a la de inicio",id);
 const cd=String(r.cupos??"").replace(/[^\d]/g,"");o.cupos=cd===""?null:Number(cd);
 o.areas_usuarios={...Object.fromEntries(Object.keys(AREAS).map(k=>[k,false])),...(r.areas_usuarios||{})};
 o.disciplinas={...Object.fromEntries(Object.keys(DISC).map(k=>[k,false])),...(r.disciplinas||{})};
 o.web=o.web?(/^https?:\/\//i.test(o.web)?o.web:"https://"+o.web):null;
 o.periodo=String(r.periodo??"").trim();
 o.kPais=norm(o.pais);o.kCiudad=norm(o.ciudad);
 return o;
}

// ---------- Estado ----------
let DATA=[],DATA_ALL=[],PERIODOS=[],YMIN=2000,YMAX=2026;
const S={per:"",tab:"nacionales",amb:"todos",y0:0,y1:0,est:new Set(),tipo:new Set(),clase:new Set(),area:new Set(),disc:new Set(),pago:false,sel:{nacional:null,internacional:null},q:"",sort:{k:"inicio",d:-1},page:0};

// PERIODO viene como AAAATT (10 = primer semestre, 20 = segundo): 202610 → 2026-1
const etqPer=p=>/^\d{6}$/.test(p)?`${p.slice(0,4)}-${p[4]==="1"?"1":"2"}`:(p||"Sin periodo");
function prepararDatos(lista){
 avisos.clear();DATA_ALL=lista.map(normalizar);
 PERIODOS=[...new Set(DATA_ALL.map(d=>d.periodo))].sort().reverse();
 if(!PERIODOS.includes(S.per)&&S.per!=="todos")S.per=PERIODOS[0]||"todos";
 $("#f-per").innerHTML=PERIODOS.map(p=>`<option value="${esc(p)}">${etqPer(p)} (${nf.format(DATA_ALL.filter(d=>d.periodo===p).length)})</option>`).join("")+`<option value="todos">Todos los periodos (convenios únicos)</option>`;
 const ys=DATA_ALL.map(d=>d.anio).filter(Boolean);YMIN=ys.length?Math.min(...ys):2000;YMAX=ys.length?Math.max(...ys):2026;
 const ops=[];for(let y=YMIN;y<=YMAX;y++)ops.push(`<option>${y}</option>`);$("#f-y0").innerHTML=$("#f-y1").innerHTML=ops.join("");
 S.y0=YMIN;S.y1=YMAX;aplicarPeriodo();
}
// Con un periodo se muestran sus filas; con «todos», un registro por convenio (el del periodo más reciente)
function aplicarPeriodo(){
 if(S.per==="todos"){const m=new Map(),conCod=new Set(DATA_ALL.filter(d=>d.codigo).map(d=>norm(d.institucion)));for(const d of DATA_ALL){if(d.sin_datos&&conCod.has(norm(d.institucion)))continue;const k=d.codigo?d.codigo+"|"+norm(d.institucion):norm(d.institucion)+"|"+d.kPais;const p=m.get(k);if(!p||d.periodo>p.periodo)m.set(k,d)}DATA=[...m.values()];}
 else DATA=DATA_ALL.filter(d=>d.periodo===S.per);
 S.sel={nacional:null,internacional:null};S.page=0;
 const nom={nacional:new Map(),internacional:new Map()};
 const tilde=t=>t.normalize("NFD").length>t.length;
 for(const d of DATA_ALL)for(const k of claves(d.ambito,d)){const mm=nom[d.ambito],ant=mm.get(k.k);if(!ant||(!tilde(ant)&&tilde(k.n)))mm.set(k.k,k.n)}
 for(const[k,v]of Object.entries(NOMBRE_PREF))if(nom.internacional.has(k))nom.internacional.set(k,v);
 NOMBRES=nom;
}
let NOMBRES={nacional:new Map(),internacional:new Map()};

// ---------- Filtrar ----------
function filtrar({amb=null,sinAnio=false}={}){
 return DATA.filter(d=>{
  if(amb&&amb!=="todos"&&d.ambito!==amb)return false;
  if(!sinAnio&&d.anio&&(d.anio<S.y0||d.anio>S.y1))return false;
  if(S.est.size&&!S.est.has(d.estado))return false;
  if(S.tipo.size&&!S.tipo.has(d.tipo_convenio))return false;
  if(S.clase.size&&!S.clase.has(d.clase_especifico))return false;
  if(S.area.size&&![...S.area].some(k=>d.areas_usuarios[k]))return false;
  if(S.disc.size&&![...S.disc].some(k=>d.disciplinas[k]))return false;
  if(S.pago&&!d.pago_destino)return false;
  return true;
 });
}
const ambActual=()=>S.tab==="nacionales"?"nacional":S.tab==="internacionales"?"internacional":S.amb;

// ---------- Controles de filtro ----------
function construirFiltros(){
 $("#g-est").insertAdjacentHTML("beforeend",Object.entries(ESTADOS).map(([k,v])=>`<button class="chip" data-f="est" data-v="${k}" aria-pressed="false">${v}</button>`).join(""));
 $("#g-tipo").insertAdjacentHTML("beforeend",Object.entries(TIPOS).map(([k,v])=>`<button class="chip" data-f="tipo" data-v="${k}" aria-pressed="false">${v}</button>`).join(""));
 const cb=(f,obj)=>Object.entries(obj).map(([k,v])=>`<label><input type="checkbox" data-f="${f}" value="${k}"> ${v}</label>`).join("");
 $("#p-clase").innerHTML=cb("clase",CLASES);$("#p-area").innerHTML=cb("area",AREAS);$("#p-disc").innerHTML=cb("disc",DISC);
 $("#fbar").addEventListener("click",e=>{
  const b=e.target.closest("button[data-f]");if(b){const set=S[b.dataset.f],v=b.dataset.v;set.has(v)?set.delete(v):set.add(v);b.setAttribute("aria-pressed",set.has(v));cambio();}
  const a=e.target.closest("button[data-amb]");if(a){S.amb=a.dataset.amb;cambio();}
 });
 $("#fbar").addEventListener("change",e=>{
  const t=e.target;
  if(t.dataset.f){const v=t.dataset.f==="clase"?Number(t.value):t.value;t.checked?S[t.dataset.f].add(v):S[t.dataset.f].delete(v);}
  if(t.id==="f-y0"){S.y0=Math.min(Number(t.value),S.y1);}
  if(t.id==="f-y1"){S.y1=Math.max(Number(t.value),S.y0);}
  if(t.id==="f-pago")S.pago=t.checked;
  if(t.id==="f-per"){S.per=t.value;aplicarPeriodo();}
  cambio();
 });
 document.addEventListener("click",e=>{for(const d of $$("details.dd[open]"))if(!d.contains(e.target))d.open=false});
 $("#limpiar").onclick=()=>{["est","tipo","clase","area","disc"].forEach(k=>S[k].clear());S.pago=false;S.y0=YMIN;S.y1=YMAX;S.amb="todos";
  $$("#fbar input[type=checkbox]").forEach(i=>i.checked=false);$$("#fbar button[data-f]").forEach(b=>b.setAttribute("aria-pressed","false"));cambio();};
}
function pintarFiltros(){
 $("#f-y0").value=S.y0;$("#f-y1").value=S.y1;$("#f-per").value=S.per;
 $$("#g-amb .chip").forEach(b=>b.setAttribute("aria-pressed",b.dataset.amb===S.amb));
 $("#g-amb").hidden=["nacionales","internacionales"].includes(S.tab);
 for(const[id,k]of[["#d-clase","clase"],["#d-area","area"],["#d-disc","disc"]]){const s=$(id+">summary"),base=s.textContent.replace(/ \(\d+\)$/,"");s.textContent=S[k].size?`${base} (${S[k].size})`:base;s.setAttribute("aria-pressed",S[k].size>0)}
 const amb=ambActual(),n=filtrar({amb}).length,t=DATA.filter(d=>amb==="todos"||d.ambito===amb).length;
 const act=S.est.size+S.tipo.size+S.clase.size+S.area.size+S.disc.size+(S.pago?1:0)+(S.y0!==YMIN||S.y1!==YMAX?1:0);
 $("#tg-f").textContent=`Filtros${act?` (${act} activos)`:""} · ${nf.format(n)} de ${nf.format(t)}`;
 $("#cont").innerHTML=`Mostrando <b>${nf.format(n)}</b> de ${nf.format(t)} convenios`;
}

// ---------- Mapas ----------
let GEO=null;const M={};
let GEO_N={};
// Devuelve [{k: clave del mapa, n: nombre para mostrar}] por cada país o ciudad del registro
function claves(amb,d){
 if(amb==="nacional")return d.ciudades.length?d.ciudades.map(c=>({k:norm(c),n:c})):[{k:"",n:"(sin ciudad)"}];
 return d.paises.length?d.paises.map(p=>{const kp=norm(p);return {k:PAISES[kp]||GEO_N[kp]||kp,n:p}}):[{k:"",n:"(sin país)"}];
}
// Agrupa los convenios por lugar (un convenio puede caer en varios lugares)
function agrupar(amb,lista){const g=new Map();for(const d of lista)for(const c of claves(amb,d)){if(!g.has(c.k))g.set(c.k,[]);g.get(c.k).push(d)}return g}
const nombreLugar=(amb,k)=>NOMBRES[amb].get(k)||k||"(sin dato)";
function iniciarMapa(amb){
 const cont=$("#m-"+amb),svg=d3.select(cont).select("svg"),g=svg.append("g");
 const m=M[amb]={cont,svg,g,tip:cont.querySelector(".tip"),zoom:null,k:1};
 m.zoom=d3.zoom().scaleExtent([1,amb==="nacional"?10:8]).on("end",()=>{if(amb==="nacional")actualizarMapa(amb)}).on("zoom",e=>{g.attr("transform",e.transform);m.k=e.transform.k;g.selectAll(".pto").attr("r",d=>d.r/m.k);g.selectAll(".plab").style("font-size",12/m.k+"px").attr("dx",d=>(d.r+4)/m.k);});
 svg.call(m.zoom).on("dblclick.zoom",null);
 cont.querySelector(".ctl").addEventListener("click",e=>{const z=e.target.dataset.z;if(z==null)return;
  if(z==="0")svg.transition().duration(400).call(m.zoom.transform,d3.zoomIdentity);else svg.transition().duration(250).call(m.zoom.scaleBy,z==="1"?1.6:1/1.6)});
 const ro=new ResizeObserver(()=>dibujarBase(amb));ro.observe(cont);m.ro=ro;
}
function dibujarBase(amb){
 const m=M[amb];if(!m||!GEO)return;const W=m.cont.clientWidth,H=m.cont.clientHeight;if(!W||!H)return;
 const feats=amb==="nacional"?GEO.col:GEO.world;
 const ref=amb==="nacional"?{type:"FeatureCollection",features:feats.filter(f=>norm(f.properties.name)!=="san andres y providencia")}:{type:"FeatureCollection",features:feats};
 m.proj=(amb==="nacional"?d3.geoMercator():d3.geoNaturalEarth1()).fitExtent([[12,58],[W-12,H-(amb==="nacional"?44:44)]],ref);
 m.path=d3.geoPath(m.proj);m.g.selectAll("*").remove();
 m.g.append("g").attr("class","capa").selectAll("path").data(feats).join("path").attr("class","pais").attr("d",m.path);
 m.g.append("g").attr("class","ptos");m.g.append("g").attr("class","labs");
 actualizarMapa(amb);
}
function mostrarTip(m,ev,html){const r=m.cont.getBoundingClientRect();m.tip.innerHTML=html;m.tip.style.opacity=1;
 const x=Math.min(ev.clientX-r.left+14,r.width-200),y=Math.max(ev.clientY-r.top-40,4);m.tip.style.left=x+"px";m.tip.style.top=y+"px"}
function actualizarMapa(amb){
 const m=M[amb];if(!m||!m.path)return;
 const lista=filtrar({amb}),grupos=agrupar(amb,lista);
 const max=d3.max([...grupos.values()],v=>v.length)||1;
 const nc=Math.min(5,max),rng=nc===1?["#5353ed"]:RAMPA.slice(5-nc),esc5=d3.scaleQuantize().domain([1,max+1]).range(rng);
 const sel=S.sel[amb];
 if(amb==="internacional"){
  m.g.select(".capa").selectAll("path").each(function(f){
   const k=f.properties.name,arr=grupos.get(k),n=arr?arr.length:0,el=d3.select(this);
   el.attr("fill",n?esc5(n):"var(--nodata)").classed("on",n>0).classed("sel",sel===k)
    .attr("tabindex",n?0:null).attr("role",n?"button":null).attr("aria-label",n?`${nombreLugar(amb,k)}: ${n} convenios`:null)
    .on("mousemove",n?ev=>mostrarTip(m,ev,`<b>${esc(nombreLugar(amb,k))}</b><br>${n} convenio${n>1?"s":""}`):null).on("mouseleave",()=>m.tip.style.opacity=0)
    .on("click",n?()=>seleccionar(amb,k):null).on("keydown",n?ev=>{if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();seleccionar(amb,k)}}:null);
  });
  // Países demasiado pequeños para la geometría 1:110 m se dibujan como punto
  const pts=[...grupos].filter(([k])=>PUNTOS_PAIS[k]).map(([k,arr])=>{const[x,y]=m.proj(PUNTOS_PAIS[k]);return {k,arr,x,y,r:6}});
  m.g.select(".ptos").selectAll("circle").data(pts,p=>p.k).join("circle").attr("class",p=>"pto"+(sel===p.k?" sel":"")).attr("cx",p=>p.x).attr("cy",p=>p.y).attr("r",p=>p.r/m.k).attr("fill",p=>esc5(p.arr.length)).style("fill",p=>esc5(p.arr.length))
   .attr("tabindex",0).attr("role","button").attr("aria-label",p=>`${nombreLugar(amb,p.k)}: ${p.arr.length} convenios`)
   .on("mousemove",(ev,p)=>mostrarTip(m,ev,`<b>${esc(nombreLugar(amb,p.k))}</b><br>${p.arr.length} convenio${p.arr.length>1?"s":""}`)).on("mouseleave",()=>m.tip.style.opacity=0)
   .on("click",(ev,p)=>seleccionar(amb,p.k)).on("keydown",(ev,p)=>{if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();seleccionar(amb,p.k)}});
 }else{
  m.g.select(".capa").selectAll("path").attr("fill","var(--nodata)");
  const pts=[...grupos].map(([k,arr])=>({k,arr,c:CIUDADES[k]})).filter(p=>p.c).sort((a,b)=>b.arr.length-a.arr.length);
  const rs=d3.scaleSqrt().domain([0,max]).range([0,Math.max(10,Math.min(26,m.cont.clientWidth/30))]);
  pts.forEach(p=>{p.r=Math.max(6,rs(p.arr.length));[p.x,p.y]=m.proj(p.c)});
  m.g.select(".ptos").selectAll("circle").data(pts,p=>p.k).join("circle").attr("class",p=>"pto"+(sel===p.k?" sel":""))
   .attr("cx",p=>p.x).attr("cy",p=>p.y).attr("r",p=>p.r/m.k).attr("tabindex",0).attr("role","button").attr("aria-label",p=>`${nombreLugar(amb,p.k)}: ${p.arr.length} convenios`)
   .on("mousemove",(ev,p)=>mostrarTip(m,ev,`<b>${esc(nombreLugar(amb,p.k))}</b><br>${p.arr.length} convenio${p.arr.length>1?"s":""}`)).on("mouseleave",()=>m.tip.style.opacity=0)
   .on("click",(ev,p)=>seleccionar(amb,p.k)).on("keydown",(ev,p)=>{if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();seleccionar(amb,p.k)}});
  // Etiquetas: se colocan de mayor a menor y se omiten las que chocan con otra etiqueta o círculo
  const cajas=pts.map(p=>({x0:p.x-p.r/m.k,x1:p.x+p.r/m.k,y0:p.y-p.r/m.k,y1:p.y+p.r/m.k,p})),lab=[];
  for(const p of pts){const tw=(nombreLugar(amb,p.k).length+5)*6.6/m.k,x0=p.x+(p.r+4)/m.k,b={x0,x1:x0+tw,y0:p.y-8/m.k,y1:p.y+8/m.k};
   if(![...cajas.filter(c=>c.p!==p),...lab].some(c=>c.x0<b.x1&&c.x1>b.x0&&c.y0<b.y1&&c.y1>b.y0)){lab.push(b);b.p=p}}
  m.g.select(".labs").selectAll("text").data(lab.map(b=>b.p),p=>p.k).join("text").attr("class","plab").attr("x",p=>p.x).attr("y",p=>p.y).attr("dy","0.35em")
   .attr("dx",p=>(p.r+4)/m.k).style("font-size",12/m.k+"px").text(p=>`${nombreLugar(amb,p.k)} · ${p.arr.length}`);
 }
 // Leyenda
 const ley=$("#ley-"+amb);
 if(amb==="internacional"){const seen=new Set();ley.innerHTML="<span>Convenios</span>"+rng.map(c=>{const[a,b]=esc5.invertExtent(c),lo=Math.ceil(a),hi=Math.min(max,Math.ceil(b)-1);if(lo>hi||seen.has(lo))return"";seen.add(lo);return `<span><i style="background:${c}"></i>${lo===hi?lo:lo+"–"+hi}</span>`}).join("")+`<span><i style="background:var(--nodata)"></i>Sin convenios</span>`;}
 else ley.innerHTML=`<span><i style="background:var(--violeta);border-radius:50%;width:12px"></i>El tamaño del círculo indica el número de convenios</span>`;
}
function seleccionar(amb,k){S.sel[amb]=S.sel[amb]===k?null:k;actualizarMapa(amb);pintarFicha(amb);}

// ---------- Línea de tiempo ----------
let reproduciendo=null;
function construirLinea(amb){
 $("#t-"+amb).innerHTML=`<div class="tlh"><div><span class="nota">Año de firma (inicio de vigencia)</span><br><strong data-r></strong> <span data-n></span></div>
  <button class="btn" data-play aria-label="Reproducir la evolución por año">Reproducir</button></div>
  <div class="hist" data-h><svg role="img" aria-label="Histograma de convenios firmados por año"></svg></div>
  <div class="dual"><input type="range" data-a="0" aria-label="Año inicial"><input type="range" data-a="1" aria-label="Año final"></div>`;
 const t=$("#t-"+amb);
 t.querySelectorAll(".dual input").forEach(i=>i.addEventListener("input",()=>{const v=Number(i.value);
  if(i.dataset.a==="0")S.y0=Math.min(v,S.y1);else S.y1=Math.max(v,S.y0);detener();cambio();}));
 t.querySelector("[data-play]").onclick=()=>{if(reproduciendo){detener();return}
  if(S.y1>=YMAX||S.y0===S.y1)S.y1=S.y0;let y=S.y1;t.querySelector("[data-play]").textContent="Detener";
  reproduciendo=setInterval(()=>{if(y>=YMAX){detener();return}y++;S.y1=y;cambio()},900);cambio();};
 new ResizeObserver(()=>pintarLinea(amb)).observe(t.querySelector("[data-h]"));
}
function detener(){if(reproduciendo){clearInterval(reproduciendo);reproduciendo=null}$$("[data-play]").forEach(b=>b.textContent="Reproducir")}
function pintarLinea(amb){
 const t=$("#t-"+amb);if(!t)return;const s=t.querySelector("svg"),W=s.clientWidth,H=s.clientHeight;
 const base=filtrar({amb,sinAnio:true}),cnt=d3.rollup(base,v=>v.length,d=>d.anio),yrs=d3.range(YMIN,YMAX+1),max=d3.max(yrs,y=>cnt.get(y)||0)||1;
 const bw=W/yrs.length,enR=filtrar({amb}).length;
 s.innerHTML=W?yrs.map((y,i)=>{const n=cnt.get(y)||0,h=n?Math.max(3,(H-34)*n/max):0,on=y>=S.y0&&y<=S.y1;
  return `<rect x="${i*bw+bw*.15}" y="${H-18-h}" width="${bw*.7}" height="${h}" fill="${on?"var(--violeta)":"var(--linea)"}"><title>${y}: ${n}</title></rect>`+
   (n&&bw>=16?`<text x="${i*bw+bw/2}" y="${H-22-h}" text-anchor="middle" font-size="11" fill="var(--ink)">${n}</text>`:"")+
   ((yrs.length<=16||y%(W<520?5:2)===0)?`<text x="${i===0?0:i===yrs.length-1?W:i*bw+bw/2}" y="${H-4}" text-anchor="${i===0?"start":i===yrs.length-1?"end":"middle"}" font-size="11" fill="var(--ink2)">${W<520?"’"+String(y).slice(2):y}</text>`:"")}).join(""):"";
 t.querySelector("[data-r]").textContent=S.y0===S.y1?S.y0:`${S.y0} – ${S.y1}`;
 t.querySelector("[data-n]").textContent=`· ${nf.format(enR)} convenio${enR===1?"":"s"} en el rango`;
 // Los deslizadores se alinean con el centro de la primera y la última barra
 t.querySelectorAll(".dual input").forEach(i=>{i.min=YMIN;i.max=YMAX;i.value=i.dataset.a==="0"?S.y0:S.y1;i.style.left=bw/2-11+"px";i.style.width=`calc(100% - ${bw-22}px)`});
}

// ---------- Resumen y ficha ----------
function kpis(id,lista,etqLugar,nLugar){
 const esp=lista.filter(d=>d.tipo_convenio==="especifico").length,cup=d3.sum(lista,d=>d.cupos||0);
 $(id).innerHTML=[[nf.format(lista.length),"convenios"],[nf.format(nLugar),etqLugar],[lista.length?Math.round(esp/lista.length*100)+" %":"0 %","son específicos"],[nf.format(cup),"cupos anuales"]].map(([b,s])=>`<div class="kpi"><b>${b}</b><span>${s}</span></div>`).join("");
}
function tarjeta(d){
 const per=d.inicio?`${fmtF(d.inicio)} – ${d.fin?fmtF(d.fin):"indefinida"}`:"Sin fecha";
 const areas=Object.keys(AREAS).filter(k=>d.areas_usuarios[k]).map(k=>`<span class="tag">${AREAS[k]}</span>`).join("");
 return `<article class="conv" style="border-color:${EST_COLOR[d.estado]||"var(--linea)"}"><h4>${esc(d.institucion)}</h4>
  <div class="tags"><span class="tag e-${esc(d.estado)}">${esc(ESTADOS[d.estado]||d.estado)}</span>${TIPOS[d.tipo_convenio]?`<span class="tag">${TIPOS[d.tipo_convenio]}</span>`:""}${d.clase_especifico?`<span class="tag" style="background:var(--lima)">${esc(CLASES[d.clase_especifico])}</span>`:""}</div>
  <dl><dt>Código</dt><dd>${esc(d.codigo||"Sin código")}</dd><dt>Periodo</dt><dd>${esc(etqPer(d.periodo))}</dd><dt>Vigencia</dt><dd>${esc(per)}</dd><dt>Año de firma</dt><dd>${d.anio||"—"}</dd>
  ${d.programa_cooperacion?`<dt>Programa</dt><dd>${esc(d.programa_cooperacion)}</dd>`:""}
  <dt>Renovación</dt><dd>${esc(RENOV[d.renovacion_automatica]||d.renovacion_automatica||"—")}</dd><dt>Cupos</dt><dd>${d.cupos!=null?nf.format(d.cupos):"—"}</dd>
  ${d.ciudad?`<dt>Ciudad</dt><dd>${esc(d.ciudad)}</dd>`:""}</dl>
  ${areas?`<div class="tags">${areas}</div>`:""}
  ${d.web?`<p style="margin:8px 0 0;font-size:14px"><a href="${esc(d.web)}" target="_blank" rel="noopener">${esc(d.web)}</a></p>`:""}
  ${d.comentarios?`<p class="nota" style="margin:6px 0 0">${esc(d.comentarios)}</p>`:""}</article>`;
}
function pintarFicha(amb){
 const lista=filtrar({amb}),grupos=agrupar(amb,lista),f=$("#f-"+amb),sel=S.sel[amb];
 if(sel&&grupos.get(sel)){
  const arr=grupos.get(sel).slice().sort((a,b)=>(a.inicio||"").localeCompare(b.inicio||""));
  f.innerHTML=`<button class="btn sec" data-back>Ver todos los ${amb==="nacional"?"lugares":"países"}</button>
   <h3 style="margin-top:12px">${esc(nombreLugar(amb,sel))}</h3><p class="sub">${arr.length} convenio${arr.length>1?"s":""} con los filtros activos</p>${arr.map(tarjeta).join("")}`;
  f.querySelector("[data-back]").onclick=()=>seleccionar(amb,sel);
 }else{
  if(sel)S.sel[amb]=null;
  const rk=[...grupos].map(([k,arr])=>({k,arr})).sort((a,b)=>b.arr.length-a.arr.length),max=rk[0]?.arr.length||1;
  f.innerHTML=`<h3>${amb==="nacional"?"Ciudades":"Países"} con convenios</h3><p class="sub">Pasa el cursor o haz clic en un ${amb==="nacional"?"círculo del mapa":"país"}, o elige uno de la lista.</p>
   ${rk.length?`<ul class="rank">${rk.map(r=>`<li><button data-k="${esc(r.k)}"><span>${esc(nombreLugar(amb,r.k))}</span><b>${r.arr.length}</b><span class="b" style="width:${r.arr.length/max*100}%"></span></button></li>`).join("")}</ul>`:`<p>No hay convenios con los filtros activos.</p>`}`;
  f.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>seleccionar(amb,b.dataset.k));
 }
}
function pintarAmbito(amb){
 const lista=filtrar({amb});
 kpis("#k-"+amb,lista,amb==="nacional"?"ciudades":"países",[...agrupar(amb,lista).keys()].filter(k=>k&&k!=="nacional").length);
 actualizarMapa(amb);pintarLinea(amb);pintarFicha(amb);
}

// ---------- Gráficos de las pestañas ----------
const barras=(rows,tot)=>{const max=Math.max(1,...rows.map(r=>r.v));return rows.map(r=>{const w=r.v/max*100;const dentro=w>72,tc=dentro?((r.c||"var(--violeta)")==="var(--violeta)"?"#fff":"#1a1a1a"):"inherit";return `<div class="bar"><span>${esc(r.l)}</span><div class="t" role="img" aria-label="${esc(r.l)}: ${r.v}"><div class="f" style="width:${w}%;background:${r.c||"var(--violeta)"}"></div><span class="v${dentro?" in":""}" style="left:${w}%;color:${tc}">${nf.format(r.v)}${tot?` · ${Math.round(r.v/tot*100)} %`:""}</span></div></div>`}).join("")};
function pintarEstado(){
 const l=filtrar({amb:S.amb});
 $("#c-estado").innerHTML=barras(Object.entries(ESTADOS).map(([k,v])=>({l:v,v:l.filter(d=>d.estado===k).length,c:EST_COLOR[k]})),l.length);
 $("#c-renov").innerHTML=barras(Object.entries(RENOV).map(([k,v])=>({l:v,v:l.filter(d=>d.renovacion_automatica===k).length})),l.length);
 const al=l.filter(d=>d.estado==="vencido"||d.estado==="en_renovacion").sort((a,b)=>(a.fin||"9").localeCompare(b.fin||"9"));
 $("#c-alertas").innerHTML=al.length?al.map(d=>`<li data-c="${d.id}" tabindex="0" style="cursor:pointer"><span><b>${esc(d.institucion)}</b> · ${esc(d.ambito==="nacional"?d.ciudad:d.pais)}</span><span class="tag e-${esc(d.estado)}">${ESTADOS[d.estado]}</span>
  <small>Fin de vigencia: ${d.fin?fmtF(d.fin):"sin fecha"} · Última renovación: ${d.ult?fmtF(d.ult):"sin registro"}${d.codigo?" · "+esc(d.codigo):""}</small></li>`).join(""):`<li>No hay convenios vencidos ni en renovación con los filtros activos.</li>`;
}
function pintarAlcance(){
 const l=filtrar({amb:S.amb});
 $("#c-areas").innerHTML=barras(Object.entries(AREAS).map(([k,v])=>({l:v,v:l.filter(d=>d.areas_usuarios[k]).length})).sort((a,b)=>b.v-a.v),l.length);
 $("#c-disc").innerHTML=barras(Object.entries(DISC).map(([k,v])=>({l:v,v:l.filter(d=>d.disciplinas[k]).length,c:"var(--naranja)"})).sort((a,b)=>b.v-a.v),l.length);
 const cel=Object.keys(DISC).map(dk=>Object.keys(AREAS).map(ak=>l.filter(d=>d.disciplinas[dk]&&d.areas_usuarios[ak]).length)),mx=Math.max(1,...cel.flat());
 $("#c-heat").innerHTML=`<table class="heat"><thead><tr><th>Disciplina</th>${["Pregrado","Posgrado","Investigación","Profesores","Extensión","Administrativas","Otras"].map(a=>`<th>${a}</th>`).join("")}</tr></thead><tbody>${
  Object.values(DISC).map((dn,i)=>`<tr><td>${dn}</td>${cel[i].map(n=>{const c=n?RAMPA[Math.min(4,Math.floor(n/mx*4.999))]:"transparent",dark=n&&RAMPA.indexOf(c)>=3;return `<td style="background:${c};color:${dark?"#fff":"inherit"}">${n||"·"}</td>`}).join("")}</tr>`).join("")}</tbody></table>`;
}
function pintarCupos(){
 const l=filtrar({amb:S.amb}),s=f=>d3.sum(l.filter(f),d=>d.cupos||0),tot=s(()=>true);
 $("#k-cupos").innerHTML=[[tot,"cupos anuales en total"],[s(d=>d.tipo_convenio==="marco"),"en convenios marco"],[s(d=>d.tipo_convenio==="especifico"),"en convenios específicos"],[S.amb==="todos"?s(d=>d.ambito==="internacional"):l.filter(d=>d.cupos).length,S.amb==="todos"?"en convenios internacionales":"convenios con cupos registrados"]].map(([b,t])=>`<div class="kpi"><b>${nf.format(b)}</b><span>${t}</span></div>`).join("");
 $("#c-top").innerHTML=barras(l.filter(d=>d.cupos).sort((a,b)=>b.cupos-a.cupos).slice(0,10).map(d=>({l:`${d.institucion} (${d.ambito==="nacional"?d.ciudad:d.pais})`,v:d.cupos,c:d.ambito==="nacional"?"var(--violeta)":"var(--cielo)"})))||"<p>Sin cupos registrados.</p>";
 const yrs=d3.range(S.y0,S.y1+1),r=d3.rollup(l,v=>d3.sum(v,d=>d.cupos||0),d=>d.anio),mx=Math.max(1,...yrs.map(y=>r.get(y)||0)),step=yrs.length>14?Math.ceil(yrs.length/8):1;
 $("#c-anio").innerHTML=`<div class="cols" role="img" aria-label="Cupos por año de firma">${yrs.map(y=>{const v=r.get(y)||0;return `<div title="${y}: ${v}">${v?`<b>${nf.format(v)}</b>`:""}<i style="height:${v/mx*85}%"></i></div>`}).join("")}</div><div class="colx">${yrs.map((y,i)=>`<span>${i%step===0?y:""}</span>`).join("")}</div>`;
}

// ---------- Tabla ----------
const COLS=[["periodo","Periodo"],["codigo","Código"],["institucion","Institución"],["pais","País"],["ciudad","Ciudad"],["ambito","Ámbito"],["tipo_convenio","Tipo"],["clase","Clase"],["estado","Estado"],["inicio","Inicio"],["fin","Fin"],["cupos","Cupos"]];
const valor=(d,k)=>k==="periodo"?etqPer(d.periodo):k==="clase"?(d.clase_especifico?CLASES[d.clase_especifico]:""):k==="estado"?(ESTADOS[d.estado]||d.estado):k==="tipo_convenio"?(TIPOS[d.tipo_convenio]||d.tipo_convenio):k==="ambito"?(d.ambito==="nacional"?"Nacional":"Internacional"):d[k];
function filasTabla(){
 const q=norm(S.q);let l=filtrar({amb:S.amb});
 if(q)l=l.filter(d=>norm([d.institucion,d.codigo,d.pais,d.ciudad,d.programa_cooperacion,d.comentarios].join(" ")).includes(q));
 const k=S.sort.k;return l.sort((a,b)=>{const x=valor(a,k),y=valor(b,k);return (typeof x==="number"||typeof y==="number"?(x??-1)-(y??-1):String(x??"").localeCompare(String(y??""),"es"))*S.sort.d});
}
function pintarTabla(){
 const l=filasTabla(),pp=25,pg=Math.max(1,Math.ceil(l.length/pp));S.page=Math.min(S.page,pg-1);
 const vis=l.slice(S.page*pp,S.page*pp+pp);
 $("#tabla").innerHTML=`<table class="tb stack"><thead><tr>${COLS.map(([k,t])=>`<th aria-sort="${S.sort.k===k?(S.sort.d>0?"ascending":"descending"):"none"}"><button data-s="${k}">${t}${S.sort.k===k?(S.sort.d>0?" ↑":" ↓"):""}</button></th>`).join("")}</tr></thead>
 <tbody>${vis.map(d=>`<tr tabindex="0" data-c="${d.id}">${COLS.map(([k])=>{const v=valor(d,k);return `<td class="${k==="cupos"?"num":""}">${k==="inicio"||k==="fin"?esc(v?v.split("-").reverse().join("/"):k==="fin"&&d.inicio?"Indefinida":""):k==="cupos"?(v!=null?nf.format(v):""):esc(v)}</td>`}).join("")}</tr>`).join("")||`<tr><td colspan="${COLS.length}">No hay convenios con los filtros activos.</td></tr>`}</tbody></table>`;
 $("#pag").innerHTML=`<span>${nf.format(l.length)} convenios · página ${S.page+1} de ${pg}</span><button class="btn sec" data-p="-1" ${S.page?"":"disabled"}>Anterior</button><button class="btn sec" data-p="1" ${S.page<pg-1?"":"disabled"}>Siguiente</button>`;
}
function abrirFicha(codigo){
 const d=DATA_ALL[Number(codigo)];if(!d)return;
 const si=b=>b?"Sí":"No",lista=o=>Object.keys(o).filter(k=>d[o===AREAS?"areas_usuarios":"disciplinas"][k]).map(k=>o[k]).join(", ")||"—";
 const campos=[["Periodo",etqPer(d.periodo)],["Código",d.codigo],["Institución",d.institucion],["País",d.pais],["Ciudad",d.ciudad],["Página web",d.web],["Periodo",d.periodo],["Forma de acuerdo",d.forma_acuerdo],["Cantidad de partes",d.partes],["Consorcio",si(d.consorcio)],["Institución multilateral",si(d.institucion_multilateral)],["Ámbito",valor(d,"ambito")],["Tipo de convenio",valor(d,"tipo_convenio")],["Clase de específico",CLASES[d.clase_especifico]],["Programa de cooperación",d.programa_cooperacion],["Pago en destino",si(d.pago_destino)],["Estado",valor(d,"estado")],["Renovación automática",RENOV[d.renovacion_automatica]||d.renovacion_automatica],["Inicio de vigencia",fmtF(d.inicio)],["Fin de vigencia",d.fin?fmtF(d.fin):"Indefinida"],["Periodo de vigencia",d.periodo_vigencia],["Última renovación",fmtF(d.ult)],["Cupos anuales",d.cupos!=null?nf.format(d.cupos):""],["Áreas de usuarios",lista(AREAS)],["Disciplinas",lista(DISC)],["Comentarios",d.comentarios]];
 $("#dlg-t").textContent=d.institucion;
 $("#dlg-b").innerHTML=`<dl>${campos.filter(c=>c[1]!=null&&c[1]!=="").map(([k,v])=>`<dt>${k}</dt><dd>${k==="Página web"?`<a href="${esc(v)}" target="_blank" rel="noopener">${esc(v)}</a>`:esc(v)}</dd>`).join("")}</dl>`;
 $("#dlg").showModal();
}
function csv(){
 const enc=["Periodo","Código","Institución","País","Ciudad","Ámbito","Tipo","Clase de específico","Programa de cooperación","Estado","Renovación automática","Inicio de vigencia","Fin de vigencia","Última renovación","Cupos","Pago en destino",...Object.values(AREAS),...Object.values(DISC),"Comentarios"];
 const c=v=>{const s=String(v??"");return /[;"\n]/.test(s)?`"${s.replace(/"/g,'""')}"`:s},f=v=>v?v.split("-").reverse().join("/"):"";
 const rows=filasTabla().map(d=>[etqPer(d.periodo),d.codigo,d.institucion,d.pais,d.ciudad,valor(d,"ambito"),valor(d,"tipo_convenio"),d.clase_especifico?CLASES[d.clase_especifico]:"",d.programa_cooperacion,valor(d,"estado"),RENOV[d.renovacion_automatica]||"",f(d.inicio),f(d.fin),f(d.ult),d.cupos,d.pago_destino?"Sí":"No",...Object.keys(AREAS).map(k=>d.areas_usuarios[k]?"Sí":""),...Object.keys(DISC).map(k=>d.disciplinas[k]?"Sí":""),d.comentarios]);
 return "﻿"+[enc,...rows].map(r=>r.map(c).join(";")).join("\r\n");
}

// ---------- Conversión de filas de la base (columnas por posición) ----------
const cod=(v,mapa)=>{const s=norm(v),n=s.match(/^(\d+)/);if(n&&mapa[n[1]]!=null)return mapa[n[1]];for(const[k,val]of Object.entries(mapa))if(isNaN(k)&&s.startsWith(k))return val;return s};
// Solo X, 1 o Sí cuentan como marcado; otros textos se reportan
const bool=(v,col,id)=>{const s=norm(v);if(["x","1","si"].includes(s))return true;if(s&&s!=="n/a"&&!["0","no","2"].includes(s))aviso(`Valor «${String(v).trim()}» en la columna ${col} (se toma como no marcado)`,id);return false};
function filaAConvenio(c,i){
 const A=Object.keys(AREAS),D=Object.keys(DISC),id=c[1]&&norm(c[1])!=="n/a"?c[1]:`Fila ${i+2}`;
 const sinDatos=norm(c[10])==="n/a"&&norm(c[11])==="n/a";
 const cl=norm(c[12]),tp=norm(c[11]);if(!sinDatos&&(cl===""||cl==="n/a")&&(tp==="2"||tp.startsWith("espec")))aviso("Convenio específico con clase de específico vacía (se toma como 0, N/A)",id);
 return {sin_datos:sinDatos,periodo:c[0],codigo:c[1]?.trim(),institucion:c[2],pais:c[3],ciudad:c[4],web:c[5]?.trim()||null,
  forma_acuerdo:cod(c[6],{1:"escrito",2:"verbal",escrito:"escrito",verbal:"verbal"}),partes:cod(c[7],{1:"bilateral",2:"multilateral",bilateral:"bilateral",multilateral:"multilateral"}),
  consorcio:cod(c[8],{1:true,2:false,si:true,no:false})===true,institucion_multilateral:cod(c[9],{1:true,2:false,si:true,no:false})===true,
  ambito:cod(c[10],{1:"nacional",2:"internacional",nacional:"nacional",internacional:"internacional"}),tipo_convenio:cod(c[11],{1:"marco",2:"especifico",marco:"marco",especifico:"especifico"}),
  clase_especifico:Number((norm(c[12]).match(/^(\d)/)||[0,0])[1]),programa_cooperacion:c[13]?.trim()||null,pago_destino:cod(c[14],{1:true,2:false,si:true,no:false})===true,
  estado:cod(c[15],{1:"vigente",2:"en_renovacion",3:"en_pausa",4:"vencido",vigente:"vigente","en renovacion":"en_renovacion","en pausa":"en_pausa",vencido:"vencido"}),
  renovacion_automatica:cod(c[16],{1:"si",2:"no",3:"indefinida",si:"si",no:"no","vigencia indefinida":"indefinida",indefinida:"indefinida"}),
  inicio_vigencia:c[17],fin_vigencia:c[18],periodo_vigencia:c[19],ultima_renovacion:c[20],cupos:c[21],
  areas_usuarios:Object.fromEntries(A.map((k,j)=>[k,bool(c[22+j],AREAS[k],id)])),disciplinas:Object.fromEntries(D.map((k,j)=>[k,bool(c[29+j],DISC[k],id)])),comentarios:c[39]?.trim()||null};
}
// ---------- Avisos de calidad ----------
function pintarAvisos(){
 const extra=[];let np=[],nc=[];
 if(GEO){const nombres=new Set(GEO.world.map(f=>f.properties.name));
  const raw=new Map();for(const d of DATA_ALL.filter(x=>x.ambito==="internacional"))for(const c of claves("internacional",d)){if(!raw.has(c.k))raw.set(c.k,new Set());raw.get(c.k).add(c.n)}
  np=[...raw].filter(([k])=>k&&!nombres.has(k)&&!PUNTOS_PAIS[k]).map(([,v])=>[...v].join(" / "));
  const vari=[...raw].filter(([,v])=>v.size>1).map(([,v])=>[...v].join(" = "));
  if(vari.length)extra.push(`Variantes de nombre de país unificadas: ${vari.join("; ")}`);
  if(np.length){extra.unshift(`Países que no empatan con el mapa: ${np.join(", ")}`);console.warn("[Convenios] Países sin geometría:",np)}
  nc=[...new Set(DATA_ALL.filter(d=>d.ambito==="nacional").flatMap(d=>claves("nacional",d)).filter(c=>c.k!=="nacional"&&!CIUDADES[c.k]).map(c=>c.n))];
  if(nc.length){extra.unshift(`Ciudades sin coordenadas (no se dibujan en el mapa, sí cuentan en la ficha): ${nc.join(", ")}`);console.warn("[Convenios] Ciudades sin coordenadas:",nc)}}
 const lista=[...extra,...[...avisos].map(([k,v])=>`${k}: ${nf.format(v.length)} registro${v.length===1?"":"s"}${v.length?` (p. ej. ${[...new Set(v)].slice(0,4).join(", ")})`:""}`)];
 [...avisos].forEach(([k,v])=>console.warn("[Convenios]",k,v.length));
 const nN=DATA.filter(d=>d.ambito==="nacional").length,nI=DATA.filter(d=>d.ambito==="internacional").length;
 const control=`Control de totales: la base tiene ${nf.format(DATA_ALL.length)} filas. ${S.per==="todos"?`Sin repetir convenios quedan ${nf.format(DATA.length)}`:`El periodo ${etqPer(S.per)} tiene ${nf.format(DATA.length)}`}: ${nf.format(nN)} nacionales + ${nf.format(nI)} internacionales = ${nf.format(nN+nI)}${nN+nI===DATA.length?"":" (no cuadra)"}.`;
 $("#avisos").innerHTML=(ES_EJEMPLO?`<div class="aviso">Datos de ejemplo con instituciones ficticias. </div>`:"")+
  `<details class="aviso"><summary>${control} ${lista.length} aviso${lista.length===1?"":"s"} de calidad de datos</summary><ul>${lista.map(a=>`<li>${esc(a)}</li>`).join("")}</ul></details>`;
}

// ---------- Navegación y render ----------
const TABS=["nacionales","internacionales","estado","alcance","cupos","tabla"];
function irA(){
 const h=location.hash.slice(1);S.tab=TABS.includes(h)?h:"nacionales";
 $$(".tabs a").forEach(a=>a.setAttribute("aria-selected",a.dataset.t===S.tab));
 TABS.forEach(t=>$("#v-"+t).hidden=t!==S.tab);
 render();
}
function render(){
 pintarFiltros();
 if(S.tab==="nacionales"){pintarAmbito("nacional")}
 else if(S.tab==="internacionales"){pintarAmbito("internacional")}
 else if(S.tab==="estado")pintarEstado();else if(S.tab==="alcance")pintarAlcance();
 else if(S.tab==="cupos")pintarCupos();else pintarTabla();
}
function cambio(){S.page=0;render();pintarAvisos();}

// Eventos de tabla, alertas y diálogo
$("#tabla").addEventListener("click",e=>{const s=e.target.closest("[data-s]");if(s){S.sort.d=S.sort.k===s.dataset.s?-S.sort.d:1;S.sort.k=s.dataset.s;pintarTabla();return}
 const r=e.target.closest("tr[data-c]");if(r)abrirFicha(r.dataset.c)});
$("#tabla").addEventListener("keydown",e=>{const r=e.target.closest("tr[data-c]");if(r&&e.key==="Enter")abrirFicha(r.dataset.c)});
$("#c-alertas").addEventListener("click",e=>{const r=e.target.closest("[data-c]");if(r)abrirFicha(r.dataset.c)});
$("#c-alertas").addEventListener("keydown",e=>{const r=e.target.closest("[data-c]");if(r&&e.key==="Enter")abrirFicha(r.dataset.c)});
$("#pag").addEventListener("click",e=>{const b=e.target.closest("[data-p]");if(b){S.page+=Number(b.dataset.p);pintarTabla()}});
$("#q").addEventListener("input",e=>{S.q=e.target.value;S.page=0;pintarTabla()});
$("#dlg-x").onclick=()=>$("#dlg").close();
$("#dlg").addEventListener("click",e=>{if(e.target.id==="dlg")$("#dlg").close()});
let descargas=null;
$("#exp").onclick=async()=>{const txt=csv(),msg=$("#exp-msg");
 try{if(descargas){await descargas.save({filename:"convenios-icesi.csv",data:txt});msg.textContent="Archivo listo.";return}}catch(err){}
 if(!window.claude){const u=URL.createObjectURL(new Blob([txt],{type:"text/csv;charset=utf-8"})),l=document.createElement("a");l.href=u;l.download="convenios-icesi.csv";document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);msg.textContent="Archivo descargado.";return}
 try{await navigator.clipboard.writeText(txt);msg.textContent="El CSV se copió al portapapeles: pégalo en Excel o en un archivo .csv.";}catch(err){msg.textContent="No fue posible exportar en este navegador."}};
window.addEventListener("hashchange",irA);
$("#tg-f").onclick=e=>{const ab=$("#fbar").classList.toggle("abierto");e.currentTarget.setAttribute("aria-expanded",ab)};

// ---------- Inicio ----------
// Carga la base y la expande a filas de 40 columnas y la convierte al esquema
const leer=async u=>{const r=await fetch(u,{cache:"no-cache"});if(!r.ok)throw new Error(`${u}: ${r.status}`);return r.json()};
(async()=>{
let B;try{B=await leer("datos/base.json")}catch(err){console.error(err);$("#avisos").innerHTML=`<div class="aviso">No fue posible cargar la base de convenios. La página debe abrirse desde GitHub Pages o un servidor web.</div>`;return}
{const F={"1":"X","n":"N/A","?":"PDT confirmar","0":""};
 CONVENIOS=B.r.map((x,i)=>filaAConvenio([x[0],x[1],B.t[x[2]],B.t[x[3]],B.t[x[4]],B.t[x[5]],...x[6].split("|"),x[7],x[8],B.t[x[9]],x[10],x[11],...[...x[12]].map(f=>F[f]),B.t[x[13]]],i));}
const pendientes=[...avisos];
construirFiltros();prepararDatos(CONVENIOS);pendientes.forEach(([k,v])=>v.forEach(x=>aviso(k,x)));construirLinea("nacional");construirLinea("internacional");irA();pintarAvisos();
if(window.claude?.use)window.claude.use("downloads").then(d=>{descargas=d}).catch(()=>{});
// Geometrías de los mapas
try{
 const[w,c]=await Promise.all([leer("assets/geo/mundo.json"),leer("assets/geo/colombia.json")]);
 GEO={world:topojson.feature(w,w.objects.countries).features.filter(f=>f.properties.name!=="Antarctica"),col:topojson.feature(c,c.objects[Object.keys(c.objects)[0]]).features};
 GEO.world.forEach(f=>GEO_N[norm(f.properties.name)]=f.properties.name);
 aplicarPeriodo();iniciarMapa("nacional");iniciarMapa("internacional");dibujarBase("nacional");dibujarBase("internacional");render();pintarAvisos();
}catch(err){console.error(err);$("#avisos").insertAdjacentHTML("afterbegin",`<div class="aviso">No fue posible dibujar las geometrías del mapa.</div>`)}
})();
}
