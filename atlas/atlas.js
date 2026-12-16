'use strict';
const maps={
  seasons:{
    origin:'超图竞赛获奖作品',title:'二十四节气',subtitle:'四时有序，生生不息',dimension:'时间叙事',pages:'25–29',ratio:7600/5437,
    intro:'清明时节，处处都雨纷纷吗？我把二十四节气围成一圈，再把风雨、农事和物候排进四季。读者既能顺着时间走完一年，也能停在一个节气上，横向比较不同地方的生活。',
    alt:'二十四节气物候星象盘位于中间，四周是春季樱花、夏季城市温度、秋季熟制与冬季积雪等专题图。',
    points:[
      ['wheel','物候星象盘 · 一年回到起点','从内向外读，星象与月份交代时序，节气与日期给出时间坐标。再向外看，桃花初开、燕子归来，节气就有了看得见的标记。',.508,.505,.295,.415],
      ['rain','清明 · 一场雨落在哪里','并排看各地区的降雨曲线和风玫瑰图。诗句中的纷纷细雨，落到图上有了时间、方位和地域差别。',.376,.249,.247,.157],
      ['heat','大小暑 · 六座城市的夏天','把长沙、重庆、南京、武汉、西安和杭州的建筑温度图并置。读每幅图自己的图例，辨认 6 至 8 月热区在城中如何分布。',.63,.211,.23,.17],
      ['harvest','秋分 · 一块地能收几次','从江南秋色移向全国熟制图。一年一熟、两年三熟与一年两熟分布在不同地方，“秋收”在各地有着不同的农事节奏。',.13,.84,.245,.303]
    ]
  },
  tang:{
    origin:'毕业论文设计',title:'唐诗地理旅行图',subtitle:'从长安出发，沿诗入境',dimension:'空间叙事',pages:'30–34',ratio:7600/5437,
    intro:'岑参一路向西北，白居易的足迹伸向江南。我把他们与孟浩然、杜甫的行旅叠在一张图上。先在全国尺度看诗路如何分合，再走进长安的宫城和街市，看看诗人站在哪里，又写下了什么。',
    alt:'唐诗地理旅行图，以四色路径串联四位诗人行迹，配合边塞乐器、长安街市、行旅里程和江南四季。',
    points:[
      ['routes','四人行旅 · 路线在哪里交汇','四色路线区分诗人，节点标记停留与交汇。半透明色块概括边塞、江南、山水田园和京城长安四个诗风圈，圈线只示意诗歌活动的大致范围。',.515,.246,.334,.344],
      ['city','长安城 · 从宫城到市井','从大明宫、兴庆宫读到东市、西市和曲江池。建筑旁放上人物、场所功能和诗句，同一座城里，朝会、买卖和宴游各有自己的诗。',.181,.661,.354,.329],
      ['life','一生的路 · 何时走得最远','横轴标年龄，纵轴是年度行旅估算里程。对照地图和曲线，岑参两次出塞的远行就从两条长线，变成了行旅里程的两次高峰。',.491,.65,.208,.319],
      ['landscape','四季山水 · 诗中的江南','把钱塘春早、西湖夏风、姑苏秋韵和金陵冬雪接成一幅长卷。读者沿湖面从左往右看，地名在变，时令也从春走到了冬。',.792,.857,.403,.275]
    ]
  },
  song:{
    origin:'毕业论文设计',title:'宋词情感地理图',subtitle:'晓风残月与大江东去',dimension:'情感叙事',pages:'36–44',ratio:5437/7600,
    intro:'同一个词牌，能写出怎样不同的情绪？我把豪放与婉约放进红蓝两色的意象环，再用词人籍贯、人生经历和声律图补充线索，让读者从一个词、一件物，读到写词的人。',
    alt:'宋词情感地理图，红蓝词云与战鼓、杨柳等意象居中，两侧有籍贯热力图，下方为辛弃疾、李清照生平，上方为声律和词牌对比。',
    points:[
      ['ring','意象环 · 从战鼓读到杨柳','红蓝词云在圆心相接，外圈以战鼓、骏马、杨柳、兰舟等意象回应词句。顺着圆环读，抽象的豪放与婉约有了可以比较的形象。',.501,.499,.553,.388],
      ['tunes','词牌 · 两派都写《清平乐》','《清平乐》《鹧鸪天》《卜算子》《临江仙》都出现在红蓝两列。相同的格律容得下不同的情绪，读词风还需回到词人选了哪些意象、写了怎样的处境。',.5,.248,.319,.121],
      ['sound','声律 · 把一句词的节奏画出来','以《如梦令》《声声慢》为例，沿字序对照平仄、发音长短和轻重。把朗读中的停连与起伏画出来，再与左侧豪放派的作品对读。',.84,.158,.319,.162],
      ['lives','生平 · 辛弃疾与李清照','两侧热力图标出样本词人的籍贯。下方两条生平线并置，从辛弃疾的南归与闲居，到李清照的南渡与流离，读词句背后的人生转折。',.5,.795,.984,.405]
    ]
  }
};
const $=id=>document.getElementById(id),stage=$('stage'),art=$('art'),viewer=$('viewer');
const clamp=(n,min,max)=>Math.max(min,Math.min(n,max));
const pointers=new Map();
let key='', config, selected='',scale=1,x=0,y=0,baseW=0,baseH=0,w=0,h=0,hdState='idle',loadingImage,version=0;
function layout(){
  const ratio=config.ratio,pad=innerWidth>600?20:9;
  w=stage.clientWidth;h=stage.clientHeight;
  baseW=Math.min(w-2*pad,(h-2*pad)*ratio);baseH=baseW/ratio;
}
function requestDetail(){
  if(hdState!=='idle')return;
  hdState='pending';const check=version;
  const image=new Image();loadingImage=image;
  const wait=setTimeout(()=>{if(check===version&&hdState==='pending')$('status').textContent='高清图加载中…'},320);
  image.onload=async()=>{
    try{await image.decode()}catch{}
    clearTimeout(wait);
    if(check!==version)return;
    art.src=image.src;hdState='ready';$('status').textContent='';loadingImage=null;
  };
  image.onerror=()=>{clearTimeout(wait);if(check===version){$('status').textContent='当前为预览，请刷新重试高清图';hdState='failed'}};
  image.src='../assets/maps/'+key+'-hd.webp';
}
function draw(){
  const iw=baseW*scale,ih=baseH*scale;
  x=iw<=w?(w-iw)/2:clamp(x,w-iw,0);
  y=ih<=h?(h-ih)/2:clamp(y,h-ih,0);
  art.style.width=iw+'px';art.style.height=ih+'px';
  art.style.transform='translate3d('+x+'px,'+y+'px,0)';
  $('level').value=Math.round(scale*100)+'%';$('minus').disabled=scale<=1.001;$('plus').disabled=scale>=11.999;
  stage.classList.toggle('can-pan',scale>1.001);
  if(scale>1.15||document.body.classList.contains('expanded'))requestDetail();
}
function setFocus(id){
  selected=id;
  document.querySelectorAll('.poi button').forEach(b=>{
    const active=b.dataset.point===id;
    b.setAttribute('aria-expanded',String(active));
    b.nextElementSibling.hidden=!active;
  });
}
function focusArea(id){
  setFocus(id);layout();
  const area=config.points.find(q=>q[0]===id);
  if(!area){scale=1;x=0;y=0}
  else{
    const [, , ,cx,cy,pw,ph]=area;
    scale=clamp(Math.min(.95*w/(pw*baseW),.95*h/(ph*baseH)),1,12);
    x=w/2-cx*baseW*scale;y=h/2-cy*baseH*scale;
  }
  draw();
}
function zoom(f,px=w/2,py=h/2){
  const old=scale;scale=clamp(scale*f,1,12);
  x=px-(px-x)*scale/old;y=py-(py-y)*scale/old;
  if(scale===1){setFocus('');replaceHash(key)}
  draw();
}
function replaceHash(id){history.replaceState(null,'','#'+id)}
function showMap(){
  let [id,focus='']=location.hash.slice(1).split('-');
  if(key && (id==='top'||id==='content')){replaceHash(selected?key+'-'+selected:key);return}
  if(!Object.prototype.hasOwnProperty.call(maps,id))id='seasons';
  if(key!==id){
    key=id;config=maps[id];version++;pointers.clear();hdState='idle';loadingImage=null;
    $('status').textContent='';$('origin-text').textContent=config.origin;
    $('origin').classList.toggle('won',id==='seasons');
    $('credit-source').textContent=config.origin+'《'+config.title+'》';
    $('name').textContent=config.title;$('dimension').textContent=config.dimension;
    $('sub').textContent=config.subtitle;$('intro').textContent=config.intro;
    $('pages').textContent='第 '+config.pages+' 页。';
    document.title=config.title+' | '+config.origin+' | 田睿媛';
    document.querySelector('meta[name=description]').content=config.origin+'《'+config.title+'》。'+config.intro;
    document.querySelectorAll('[data-map]').forEach(a=>{if(a.dataset.map===id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    viewer.classList.toggle('portrait',id==='song');
    art.alt=config.alt;art.width=id==='song'?1288:1800;art.height=id==='song'?1800:1288;art.src='../assets/maps/'+id+'.webp';$('source').href='../assets/maps/'+id+'-hd.webp';
    $('locations').replaceChildren();
    config.points.forEach(([point,name,detail])=>{
      const container=document.createElement('div'),b=document.createElement('button'),p=document.createElement('p');
      container.className='poi';b.type='button';b.dataset.point=point;b.textContent=name;
      p.id='detail-'+point;b.setAttribute('aria-controls',p.id);p.textContent=detail;p.hidden=true;
      b.onclick=()=>{
        const next=selected===point?'':point;
        replaceHash(next?key+'-'+next:key);focusArea(next);
        if(next && innerWidth<=840) viewer.scrollIntoView({block:'start'});
      };
      container.append(b,p);$('locations').append(container);
    });
  }
  focusArea(config.points.some(q=>q[0]===focus)?focus:'');
}
function resetView(){replaceHash(key);focusArea('')}
$('plus').onclick=()=>zoom(1.45);$('minus').onclick=()=>zoom(1/1.45);$('reset').onclick=resetView;
function toggleWide(){
  const wide=document.body.classList.toggle('expanded');
  $('wide').setAttribute('aria-pressed',String(wide));$('wide').title=wide?'退出全屏':'全屏查看';
  $('wide').setAttribute('aria-label',$('wide').title);
  document.querySelectorAll('.sitehead,.shelf,.heading,.guide,.credit,.end,.skip').forEach(el=>el.inert=wide);
  if(wide)stage.focus({preventScroll:true});else $('wide').focus({preventScroll:true});
}
$('wide').onclick=toggleWide;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('expanded'))toggleWide()});
stage.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  switch(e.key){
    case '+':case '=':zoom(1.4);break;
    case '-':zoom(1/1.4);break;
    case '0':resetView();break;
    case 'ArrowRight':x-=60;break;
    case 'ArrowLeft':x+=60;break;
    case 'ArrowDown':y-=60;break;
    case 'ArrowUp':y+=60;break;
    default:return;
  }
  e.preventDefault();draw();
});
function local(e){const r=stage.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
function double(p){if(scale>=5.5)resetView();else zoom(2.25,...p)}
stage.addEventListener('dblclick',e=>{if(performance.now()-touchZoom>450)double(local(e))});
stage.addEventListener('wheel',e=>{
  if(!document.body.classList.contains('expanded')&&!e.ctrlKey)return;
  e.preventDefault();zoom(Math.exp(-clamp(e.deltaY,-100,100)*.003),...local(e))
},{passive:false});
function gesture(){
  const [a,b]=[...pointers.values()];
  if(!b)return {cx:a[0],cy:a[1],gap:0};
  return {cx:(a[0]+b[0])/2,cy:(a[1]+b[1])/2,gap:Math.hypot(a[0]-b[0],a[1]-b[1])};
}
let tap=null,lastTap=null,touchZoom=-1000;
stage.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  stage.setPointerCapture(e.pointerId);const pt=local(e);pointers.set(e.pointerId,pt);
  tap=e.pointerType==='touch'&&pointers.size===1?{pt,time:performance.now()}:null;
});
stage.addEventListener('pointermove',e=>{
  if(!pointers.has(e.pointerId))return;
  const prev=gesture(),pt=local(e);pointers.set(e.pointerId,pt);
  if(tap&&Math.hypot(pt[0]-tap.pt[0],pt[1]-tap.pt[1])>7)tap=null;
  const now=gesture();
  if(prev.gap>1&&now.gap>1)zoom(now.gap/prev.gap,prev.cx,prev.cy);
  x+=now.cx-prev.cx;y+=now.cy-prev.cy;draw();
});
function release(e){
  pointers.delete(e.pointerId);
  if(tap&&e.type==='pointerup'&&performance.now()-tap.time<280){
    if(lastTap&&tap.time-lastTap.time<330&&Math.hypot(lastTap.pt[0]-tap.pt[0],lastTap.pt[1]-tap.pt[1])<28){
      touchZoom=performance.now();double(tap.pt);lastTap=null;
    }else lastTap=tap;
  }
  tap=null;
}
for(const k of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(k,release);
addEventListener('hashchange',showMap);showMap();
for (const anchor of document.querySelectorAll('a[href="#top"],a[href="#content"]')){
  anchor.addEventListener('click',e=>{
    if(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return;
    e.preventDefault();
    const target=document.querySelector(anchor.hash);
    target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'start'});
  });
}
new ResizeObserver(()=>{
  if(stage.clientWidth===w&&stage.clientHeight===h)return;
  if(selected){focusArea(selected);return}
  const cx=(w/2-x)/(scale*baseW),cy=(h/2-y)/(scale*baseH);
  layout();x=w/2-cx*baseW*scale;y=h/2-cy*baseH*scale;draw();
}).observe(stage);
