'use strict';
const el = id => document.getElementById(id);
function updateDecision(){
  const min=Number(el('hours').value), craft=el('craft').checked;
  el('target').value=min+' 小时';
  el('hours').setAttribute('aria-valuetext',min+' 小时');
  document.querySelector('.saved').style.setProperty('--goal',(min/32*100)+'%');
  const fixed=min<=16,flex=craft&&min<=24;
  for (const [plan,pass] of [['fixed',fixed],['flex',flex]]){
    const conflict=plan==='flex'&&!craft;
    el(plan).textContent=conflict?'工艺冲突':pass?'进入候选':'未达目标';
    el(plan).classList.toggle('conflict',conflict);
    el(plan).classList.toggle('choice',pass);
    el(plan+'H').classList.toggle('choice',pass);
  }
  const verdict=el('verdict');
  verdict.classList.toggle('none',!fixed&&!flex);
  if(fixed&&flex) verdict.textContent='两种用工方案都能入选。固定用工每月多赚 600 元，弹性辅助用工能让老板再多休息 8 小时。';
  else if(fixed) verdict.textContent='固定用工能减负 16 小时，达到目标。弹性辅助用工无法保留核心工艺，退出候选。';
  else if(flex) verdict.textContent='固定用工能多赚 600 元，却只能减负 16 小时。弹性辅助用工少赚的 120 元在可接受范围内，还能减负 24 小时，因此进入候选。';
  else verdict.textContent='目前没有符合条件的增员方案。'+(craft?'两种方案都达不到每月减负 '+min+' 小时的目标。':'固定用工减负不足，弹性辅助用工无法保留核心工艺。');
}
el('hours').addEventListener('input',updateDecision);
el('craft').addEventListener('change',updateDecision);
el('reset').onclick=()=>{el('hours').value='20';el('craft').checked=true;updateDecision()};
updateDecision();
const video=el('player'), chapters=[...document.querySelectorAll('[data-seek]')];
function updateChapter(){
  for(const [i,b] of chapters.entries()){
    if(video.currentTime>=Number(b.dataset.seek)&&(!chapters[i+1]||video.currentTime<Number(chapters[i+1].dataset.seek)))b.setAttribute('aria-current','true');
    else b.removeAttribute('aria-current');
  }
}
chapters.forEach(b=>b.onclick=()=>{
  const jump=()=>{video.currentTime=Number(b.dataset.seek);video.play().catch(()=>{});updateChapter()};
  if(video.readyState>=1)jump();
  else {video.addEventListener('loadedmetadata',jump,{once:true});video.load()}
  if(innerWidth<780)video.scrollIntoView({block:'center'});
});
video.addEventListener('timeupdate',updateChapter);
updateChapter();
