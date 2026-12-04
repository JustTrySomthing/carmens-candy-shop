'use strict';

const rules=window.CandyCatch;
const host=window.parent.CarmenCatch;
const roundInfo=host.getRound();
const practice=Boolean(roundInfo.practice);
const practiceHost=window.parent.CarmenBonusPractice;
const $=id=>document.getElementById(id);
const field=$('field');
const layer=$('drops');
const fx=$('catch-effects');
const pot=$('catch-pot');
const counter=$('counter-surface');
const potMistake=$('pot-mistake');
const counterMiss=$('counter-miss');
const pauseDialog=$('pause-dialog');
const recipeDialog=$('recipe-dialog');
const motion={get matches(){return roundInfo.quiet||matchMedia('(prefers-reduced-motion: reduce)').matches;}};
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
const assets='assets/';
const sections=['welcome','round','results'];
const milestone=roundInfo.milestone;
const recipe=rules.recipeAt(milestone);
document.documentElement.dataset.recipeTitle=recipe.name.length>40?'long':recipe.name.length>27?'medium':'short';
let screen='welcome';
let batch;
let catchCoins=0;
const coinHost=window.parent.CarmenCoins;
const catchWallet=!practice&&coinHost ? makeCoinWallet($('catch-wallet'),{
  open:()=>coinHost.openShop(),read:()=>({balance:coinHost.balance(),collecting:catchCoins}),
  motion:()=>!motion.matches,sound:coinHost.chime
}) : null;
$('catch-wallet').hidden=!catchWallet;
$('catch-coin-credit').hidden=!catchWallet;
window.refreshBonusCoins=()=>catchWallet?.refresh();
let picked=[];
let pickTotal=0;
let activeTime=0;
let nextDrop=0;
let stageFrame;
let lastFrame;
let celebrationFrame;
let falling=[];
let sparks=[];
let waves=[];
let pointerId;
let heldKeys=new Set();
let phase='idle';
let effectsMuted;
let audio;
let effectsOutput;
let arena={width:0,height:0,potWidth:0,potHeight:0,potTop:0,rim:0,size:0,x:0,target:0,initial:false};
let lastLane=-1;
let mouthKick=0;
let statusUntil=0;
const goalCells=new Map();
const context=fx.getContext('2d');

function make(tag,className,text){
  const node=document.createElement(tag);
  if(className) node.className=className;
  if(text!==undefined) node.textContent=text;
  return node;
}

function art(name,alt=''){
  const image=make('img');
  image.src=assets+name;
  image.alt=alt;
  image.draggable=false;
  return image;
}

function show(id){
  for(const section of sections) $(section).hidden=section!==id;
  screen=id;
  document.body.classList.toggle('is-catching',id==='round');
  window.scrollTo(0,0);
  const heading=$(id).querySelector('h1');
  if(id!=='round') heading.focus({preventScroll:true});
}

function audioReady(){
  if(effectsMuted) return;
  try{
    if(!audio){
      audio=new AudioContext();
      effectsOutput=audio.createGain();
      effectsOutput.connect(audio.destination);
    }
    if(audio.state==='suspended') audio.resume().catch(()=>{});
  }catch{}
}
function chime(kind){
  if(effectsMuted||!audio||audio.state!=='running') return;
  const tones={needed:[587,784],finished:[523,659,784,1047],wrong:[177,145],tick:[440],start:[660,880],pick:[698,932]}[kind];
  tones.forEach((hz,index)=>{
    const node=audio.createOscillator();
    const gain=audio.createGain();
    const start=audio.currentTime+index*.061;
    node.type=kind==='wrong'?'triangle':'sine';
    node.frequency.setValueAtTime(hz,start);
    gain.gain.setValueAtTime(.001,start);
    gain.gain.exponentialRampToValueAtTime(kind==='wrong'?.065:.095,start+.015);
    gain.gain.exponentialRampToValueAtTime(.001,start+.17);
    node.connect(gain).connect(effectsOutput);
    node.start(start);
    node.stop(start+.18);
  });
}

function welcome(){
  stopRound();
  cancelAnimationFrame(celebrationFrame);
  $('milestone').textContent=practice?'Recipe '+((milestone-10)/20+1)+' of '+roundInfo.recipeCount
    :'Level '+milestone.toLocaleString()+' complete';
  show('welcome');
}

function ingredientCard(id, count=''){
  const entry=rules.ingredients[id];
  const card=make('li','ingredient');
  const number=make('strong','',String(count));
  card.append(art(entry.asset),number,make('span','',entry.shortLabel));
  return {card,number};
}

function showRecipeBrief(){
  $('brief-title').textContent=recipe.name;
  $('brief-candy').src=assets+rules.ingredients[recipe.candy].asset;
  const order=Object.entries(recipe.order);
  const list=$('brief-ingredients');
  list.style.setProperty('--ingredient-count',order.length);
  list.replaceChildren(...order.map(([id,count])=>{
    const {card}=ingredientCard(id,count);
    card.setAttribute('aria-label',count+' '+rules.ingredients[id].label);
    return card;
  }));
  recipeDialog.showModal();
}

function buildRecipe(){
  goalCells.clear();
  const list=$('ingredients');
  list.replaceChildren();
  const ids=Object.keys(recipe.order);
  list.style.setProperty('--ingredient-count',ids.length);
  for(const id of ids){
    const cell=ingredientCard(id);
    list.append(cell.card);
    goalCells.set(id,cell);
  }
}
function updateRecipe(){
  for(const [id,{card,number}] of goalCells){
    const amount=batch.remaining[id];
    number.textContent=amount===0?'✓':amount<0?'−'+Math.abs(amount):amount;
    card.classList.toggle('is-filled',amount===0);
    card.classList.toggle('is-extra',amount<0);
    card.classList.toggle('is-over-target',amount>recipe.order[id]);
    card.setAttribute('aria-label',rules.ingredients[id].label+(amount===0?' complete':amount<0?' '+Math.abs(amount)+' extra':' '+amount+' needed'));
  }
  const target=batch.initial+batch.missed;
  $('picked-count').textContent=(target-rules.amount(batch.remaining))+' / '+target+' collected';
  $('fault-count').textContent=batch.mistakes+(batch.mistakes===1?' mistake':' mistakes');
  $('fault-count').classList.toggle('is-error',batch.mistakes>0);
}
function updateClock(seconds){
  const remaining=Math.max(0,Math.ceil(seconds));
  const label=Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0');
  if($('time').textContent!==label) $('time').textContent=label;
  $('time').classList.toggle('is-low',remaining<=8);
  $('time-fill').parentElement.classList.toggle('is-low',remaining<=8);
  $('time-fill').style.transform='scaleX('+clamp(seconds/recipe.time,0,1)+')';
}

function measure(){
  const width=field.clientWidth;
  const height=field.clientHeight;
  if(!width||!height) return;
  const previous=arena.width||width;
  const previousRim=arena.rim-arena.size*.15;
  const potWidth=pot.offsetWidth;
  const potHeight=potWidth*108/184;
  const thumbSpace=Math.round(counter.offsetHeight*.64);
  const potTop=Math.max(0,height-potHeight-thumbSpace);
  const edge=potWidth*.36;
  arena={width,height,potWidth,potHeight,potTop,rim:potTop+potWidth*42/184,
    size:clamp(width*.122,37,54),
    x:arena.initial?clamp(arena.x/previous*width,edge,width-edge):width/2,
    target:arena.initial?clamp(arena.target/previous*width,edge,width-edge):width/2,initial:true};
  const fallScale=previousRim>0?(arena.rim-arena.size*.15)/previousRim:1;
  for(const item of falling){
    item.laneX*=width/previous;
    item.x*=width/previous;
    item.y*=fallScale;
    item.speed*=fallScale;
    item.view.style.width=item.view.style.height=arena.size+'px';
  }
  const density=Math.min(devicePixelRatio||1,2);
  fx.width=Math.round(width*density);
  fx.height=Math.round(height*density);
  context.setTransform(density,0,0,density,0,0);
  renderPot();
}
new ResizeObserver(measure).observe(field);

function startRound(){
  audioReady();
  stopRound();
  batch=rules.create(recipe);
  catchCoins=0;
  catchWallet?.refresh();
  buildRecipe();
  updateRecipe();
  updateClock(recipe.time);
  $('recipe-name').textContent=recipe.name;
  $('round-status').textContent='Follow the recipe.';
  $('field-coach').classList.remove('is-used');
  show('round');
  arena.initial=false;
  measure();
  activeTime=-2.25;
  lastFrame=undefined;
  lastLane=-1;
  nextDrop=.06;
  mouthKick=statusUntil=0;
  phase='round';
  $('countdown').hidden=false;
  $('countdown').textContent='Ready';
  field.focus({preventScroll:true});
  stageFrame=requestAnimationFrame(tick);
}

function stopRound(){
  cancelAnimationFrame(stageFrame);
  lastFrame=undefined;
  pointerId=undefined;
  heldKeys.clear();
  phase='idle';
  falling=[];
  sparks=[];
  waves=[];
  layer.replaceChildren();
  for(const flight of document.querySelectorAll('.ingredient-flight,.miss-pip')) flight.remove();
  for(const animation of potMistake.getAnimations()) animation.cancel();
  for(const animation of counterMiss.getAnimations()) animation.cancel();
  if(arena.width) context.clearRect(0,0,arena.width,arena.height);
}

function moveTo(clientX){
  const rect=field.getBoundingClientRect();
  const margin=arena.potWidth*.36;
  arena.target=clamp(clientX-rect.left,margin,arena.width-margin);
}

field.addEventListener('pointerdown',event=>{
  if(phase!=='round'||pointerId!==undefined||event.button!==0) return;
  pointerId=event.pointerId;
  field.setPointerCapture(pointerId);
  moveTo(event.clientX);
  $('field-coach').classList.add('is-used');
  event.preventDefault();
});
field.addEventListener('pointermove',event=>{
  if(event.pointerId===pointerId) moveTo(event.clientX);
});
for(const type of ['pointerup','pointercancel','lostpointercapture']){
  field.addEventListener(type,event=>{
    if(event.pointerId===pointerId) pointerId=undefined;
  });
}
document.addEventListener('keydown',event=>{
  if(screen!=='round'||phase!=='round'||!['ArrowLeft','ArrowRight'].includes(event.key)) return;
  heldKeys.add(event.key);
  $('field-coach').classList.add('is-used');
  event.preventDefault();
});
document.addEventListener('keyup',event=>heldKeys.delete(event.key));

function renderPot(){
  const bump=Math.max(0,mouthKick)*3;
  pot.style.transform='translate3d('+(arena.x-arena.potWidth/2)+'px,'+(arena.potTop+bump)+'px,0)';
  $('field-coach').style.setProperty('--guide-x',arena.x+'px');
}

function spawn(){
  const ingredient=rules.nextIngredient(batch);
  const kind=Object.hasOwn(batch.remaining,ingredient)?batch.remaining[ingredient]>0?'needed':'extra':'junk';
  const lanes=[.16,.33,.50,.67,.84];
  const candidates=lanes.map((_,index)=>index).filter(index=>index!==lastLane);
  const lane=candidates[Math.floor(Math.random()*candidates.length)];
  lastLane=lane;
  const view=make('div','item '+kind);
  view.style.width=view.style.height=arena.size+'px';
  view.append(art(rules.ingredients[ingredient].asset));
  layer.append(view);
  const early=batch.dropCount<=3;
  const travelSeconds=early?2.6:clamp(2.38-activeTime*.010,1.78,2.38)+Math.random()*.24;
  const laneX=lanes[lane]*arena.width;
  falling.push({ingredient,view,laneX,x:laneX,y:-arena.size*.55,
    direction:Math.random()>.5?1:-1,age:0,travelSeconds,speed:arena.rim/travelSeconds});
}

function setFeedback(message){
  $('round-status').textContent=message;
  statusUntil=activeTime+2.2;
}

function flashMistake(surface){
  for(const animation of surface.getAnimations()) animation.cancel();
  surface.animate([
    {opacity:0},
    {opacity:motion.matches ? .38 : .72,offset:.2},
    {opacity:0}
  ],{duration:280,easing:'ease-out'});
}

function missedIngredient(item){
  if(!rules.missIngredient(batch,item.ingredient)) return;
  updateRecipe();
  const {shortLabel}=rules.ingredients[item.ingredient];
  setFeedback('Missed '+shortLabel+' · +1');
  flashMistake(counterMiss);
  if(motion.matches) return;
  const {card}=goalCells.get(item.ingredient);
  card.animate([{filter:'brightness(1.35)'},{filter:'brightness(1)'}],{duration:330});
  const pip=make('span','miss-pip','+1');
  pip.setAttribute('aria-hidden','true');
  card.append(pip);
  const float=pip.animate([
    {opacity:0,transform:'translateY(3px) scale(.75)'},
    {opacity:1,transform:'translateY(-3px) scale(1)',offset:.23},
    {opacity:1,transform:'translateY(-7px) scale(1)',offset:.61},
    {opacity:0,transform:'translateY(-13px) scale(.95)'}
  ],{duration:620,easing:'cubic-bezier(.2,.65,.3,1)'});
  float.finished.then(()=>pip.remove(),()=>pip.remove());
}

function impact(item,type){
  const entry=rules.ingredients[item.ingredient];
  const bad=type==='wrong'||type==='extra';
  const color=bad?'#ff90ac':entry.color;
  mouthKick=1;
  const wide=!bad&&!motion.matches;
  waves.push({x:arena.x,y:arena.rim,age:0,color,wide,duration:wide ? .31 : .42});
  if(wide) waves.push({x:arena.x,y:arena.rim,age:-.065,color,wide,duration:.28});
  for(let i=0;i<(motion.matches?3:15);i++){
    const angle=Math.PI+(i*2.399)%Math.PI;
    const speed=34+Math.random()*98;
    sparks.push({x:item.x,y:arena.rim,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,
      life:.34+Math.random()*.48,age:0,color,size:1.2+Math.random()*2.8});
  }
  if(type!=='wrong'&&!motion.matches){
    const from=field.getBoundingClientRect();
    const target=goalCells.get(item.ingredient).card.getBoundingClientRect();
    const fly=art(entry.asset);
    fly.className='ingredient-flight';
    fly.style.cssText='position:fixed;pointer-events:none;z-index:8;width:25px;height:25px;left:'+
      (from.left+item.x-12)+'px;top:'+(from.top+arena.rim-12)+'px';
    document.body.append(fly);
    const x=target.left+target.width*.38-(from.left+item.x);
    const y=target.top+target.height*.37-(from.top+arena.rim);
    fly.animate([
      {transform:'translate(0,0) scale(.9)',opacity:.86},
      {transform:'translate('+x*.28+'px,'+y*.35+'px) scale(1.05)',offset:.37,opacity:1},
      {transform:'translate('+x+'px,'+y+'px) scale(.6)',opacity:0}
    ],{duration:390,easing:'cubic-bezier(.21,.65,.26,1)'}).finished.then(()=>fly.remove(),()=>fly.remove());
    goalCells.get(item.ingredient).card.animate([{filter:'brightness(1.4)'},{filter:'brightness(1)'}],{duration:430});
  }
  if(bad){
    flashMistake(potMistake);
    setFeedback(type==='wrong'?entry.shortLabel+' isn’t needed.':'Extra '+entry.shortLabel.toLowerCase()+'!');
    chime('wrong');
  }else{
    if(catchWallet&&(catchCoins<10||type==='done')){
      catchCoins=type==='done'?20:catchCoins+1;
      const bounds=field.getBoundingClientRect();
      catchWallet.collect([{left:bounds.left+item.x,top:bounds.top+arena.rim,width:0,height:0}],{fanfare:type==='done'});
    }
    host.pulseCatch?.();
    setFeedback(type==='done'?'Recipe complete!':entry.shortLabel+' caught!');
    chime(type==='done'?'finished':'needed');
  }
  updateRecipe();
}

function drawEffects(dt){
  context.clearRect(0,0,arena.width,arena.height);
  for(const pulse of waves){
    pulse.age+=dt;
    if(pulse.age<0) continue;
    const progress=Math.min(1,pulse.age/pulse.duration);
    const spread=1-(1-progress)**2.6;
    const radius=pulse.wide?13+(arena.potWidth*.59-13)*spread:13+pulse.age*125;
    context.globalAlpha=pulse.wide ? .9*(1-progress)**1.45 : 1-progress;
    context.strokeStyle=pulse.color;
    context.lineWidth=pulse.wide?2.6-1.1*progress:2;
    context.beginPath();
    context.ellipse(pulse.x,pulse.y,radius,pulse.wide?radius*.27:3+pulse.age*40,0,0,2*Math.PI);
    context.stroke();
  }
  for(const spark of sparks){
    spark.age+=dt;
    spark.x+=spark.vx*dt;
    spark.y+=spark.vy*dt;
    spark.vy+=260*dt;
    context.globalAlpha=Math.max(0,1-spark.age/spark.life);
    context.fillStyle=spark.color;
    context.fillRect(spark.x,spark.y,spark.size,spark.size);
  }
  context.globalAlpha=1;
  waves=waves.filter(wave=>wave.age<wave.duration);
  sparks=sparks.filter(spark=>spark.age<spark.life);
}

function tick(timestamp){
  if(phase!=='round') return;
  const elapsed=lastFrame===undefined?0:Math.max(0,(timestamp-lastFrame)/1000);
  lastFrame=timestamp;
  // Preserve elapsed time on slow frames while keeping collisions and effects stable.
  let remaining=Math.min(elapsed,recipe.time-activeTime);
  while(remaining>0&&phase==='round'){
    const step=Math.min(remaining,1/60);
    advanceRound(step,timestamp);
    remaining-=step;
  }
  renderPot();
  if(activeTime>=0) updateClock(recipe.time-activeTime);
  drawEffects(Math.min(elapsed,.045));
  if(phase==='round') stageFrame=requestAnimationFrame(tick);
}

function advanceRound(dt,timestamp){
  activeTime+=dt;
  const edge=arena.potWidth*.36;
  if(heldKeys.size){
    const direction=Number(heldKeys.has('ArrowRight'))-Number(heldKeys.has('ArrowLeft'));
    arena.target=clamp(arena.target+direction*Math.max(300,arena.width*1.35)*dt,edge,arena.width-edge);
  }
  arena.x+=(arena.target-arena.x)*(1-Math.exp(-dt*32));
  mouthKick=Math.max(0,mouthKick-dt*7);

  if(activeTime<0){
    const count=Math.max(1,Math.ceil(-activeTime));
    if($('countdown').textContent!==String(count)){
      $('countdown').textContent=count;
      chime('tick');
    }
  }else{
    if(!$('countdown').hidden){
      $('countdown').hidden=true;
      chime('start');
    }
    if(activeTime>=nextDrop&&activeTime<recipe.time-2.25){
      spawn();
      nextDrop+=rules.dropInterval(Math.random,batch.missed);
    }
    if(statusUntil&&activeTime>statusUntil){
      $('round-status').textContent='Follow the recipe.';
      statusUntil=0;
    }
    let complete=false;
    for(const item of falling){
      item.y+=item.speed*dt;
      item.age+=dt;
      const rim=arena.rim-arena.size*.15;
      const drift=motion.matches?0:item.direction*Math.min(13,arena.width*.026)*
        Math.sin(item.age/item.travelSeconds*Math.PI*1.32);
      item.x=item.laneX+drift;
      if(!item.passedRim&&item.y>=rim){
        item.passedRim=true;
        if(Math.abs(item.x-arena.x)<arena.potWidth*.29+arena.size*.14){
          const type=rules.catchIngredient(batch,item.ingredient);
          impact(item,type);
          item.view.remove();
          item.done=true;
          if(type==='done'){complete=true;break;}
          continue;
        }
        missedIngredient(item);
      }
      if(item.y>arena.height+arena.size*.6){
        item.view.remove();
        item.done=true;
      }else {
        const rotate=motion.matches?0:Math.sin(item.age*2.2)*item.direction*9;
        item.view.style.transform='translate3d('+(item.x-arena.size/2)+'px,'+(item.y-arena.size/2)+'px,0) rotate('+rotate+'deg)';
      }
    }
    falling=falling.filter(item=>!item.done);
    if(complete||activeTime>=recipe.time){
      phase='ending';
      const started=timestamp;
      function settle(now){
        if(phase!=='ending') return;
        drawEffects(Math.min(.045,(now-lastFrame)/1000));
        lastFrame=now;
        if(now-started>=(complete?420:120)){
          if(complete&&!practice) host.recordResult(batch.mistakes);
          showResult(complete);
        }
        else stageFrame=requestAnimationFrame(settle);
      }
      stageFrame=requestAnimationFrame(settle);
      return;
    }
  }
}

function showPauseDialog(action){
  const restart=action==='restart';
  const skip=action==='skip';
  const exit=practice?'Exit practice':'Skip bonus round';
  $('pause-title').textContent=restart?'Restart this recipe?':skip?(practice?'Exit Candy Catch?':'Skip this bonus round?'):(practice?'Practice options':'Bonus round paused');
  $('pause-copy').textContent=restart?'Your catches will reset. You’ll make the same recipe.'
    :skip?(practice?'You’ll return to Settings.':'You’ll lose your progress in this round and continue without a bonus reward.'):'';
  $('pause-copy').hidden=!action;
  $('pause-options').hidden=!!action;
  $('confirm-option').hidden=!action;
  $('confirm-option').value=restart?'confirm-restart':'confirm-skip';
  $('confirm-option').textContent=restart?'Restart recipe':exit;
  $('pause-resume').textContent=action?'Keep playing':phase==='paused'?'Resume':'Back';
  if(pauseDialog.open) $('pause-resume').focus();
  else pauseDialog.showModal();
}

function pause(action){
  if(phase!=='round') return;
  phase='paused';
  heldKeys.clear();
  pointerId=undefined;
  cancelAnimationFrame(stageFrame);
  showPauseDialog(action);
}
function resumeRound(){
  if(phase!=='paused'||pauseDialog.open) return;
  phase='round';
  lastFrame=undefined;
  field.focus({preventScroll:true});
  stageFrame=requestAnimationFrame(tick);
}
window.pauseForCoinShop=()=>{
  if(phase!=='round') return;
  phase='paused';
  heldKeys.clear();
  pointerId=undefined;
  cancelAnimationFrame(stageFrame);
  return resumeRound;
};
pauseDialog.addEventListener('close',resumeRound);
$('pause-resume').addEventListener('click',()=>{
  pauseDialog.close();
  resumeRound();
});
document.addEventListener('visibilitychange',()=>{if(document.hidden) pause();});
$('pause').addEventListener('click',()=>pause());
$('pause-restart').addEventListener('click',()=>showPauseDialog('restart'));
$('pause-skip').addEventListener('click',()=>showPauseDialog('skip'));
$('confirm-option').addEventListener('click',event=>{
  const restart=event.currentTarget.value==='confirm-restart';
  pauseDialog.close();
  if(restart){
    welcome();
    showRecipeBrief();
  }else leaveBonus();
});
$('quit').addEventListener('click',()=>pause('skip'));

function celebrate(){
  const canvas=$('celebration');
  const ctx=canvas.getContext('2d');
  const width=canvas.clientWidth,height=canvas.clientHeight;
  const density=Math.min(devicePixelRatio||1,2);
  canvas.width=Math.round(width*density);canvas.height=Math.round(height*density);
  ctx.setTransform(density,0,0,density,0,0);
  if(motion.matches) return;
  const confetti=Array.from({length:56},(_,i)=>{
    const side=i%2===0?1:-1;
    return {x:width*(side===1?.18:.82),vx:side*(22+Math.random()*114),y:height*.9,vy:-94-Math.random()*160,
      hue:['#ffd78a','#f6a1c5','#c9eab7','#edd0ff'][i%4],size:2+Math.random()*4,offset:(i%8)*.024};
  });
  const start=performance.now();
  function frame(now){
    const seconds=(now-start)/1000;
    ctx.clearRect(0,0,width,height);
    for(const piece of confetti){
      const t=seconds-piece.offset;
      if(t<0) continue;
      ctx.save();
      ctx.translate(piece.x+piece.vx*t,piece.y+piece.vy*t+112*t*t);
      ctx.rotate(t*5+piece.size);
      ctx.globalAlpha=clamp((1.7-t)/.48,0,1);
      ctx.fillStyle=piece.hue;
      ctx.fillRect(-piece.size/2,-piece.size/2,piece.size,piece.size*.72);
      ctx.restore();
    }
    if(seconds<1.85&&screen==='results') celebrationFrame=requestAnimationFrame(frame);
  }
  cancelAnimationFrame(celebrationFrame);
  celebrationFrame=requestAnimationFrame(frame);
}

function showResult(complete){
  stopRound();
  const remaining=rules.amount(batch.remaining);
  const closeToFinishing=remaining<=Math.ceil(batch.initial*.15);
  $('result-title').textContent=complete?(batch.mistakes===0?'Sweet perfection!':'Candy made!')
    :closeToFinishing?'Almost there!':'Time’s up!';
  $('result-summary').textContent=complete
    ? recipe.name+' · '+(batch.mistakes===0?'Clean batch':batch.mistakes+(batch.mistakes===1?' mistake':' mistakes'))
    : remaining+(remaining===1?' ingredient':' ingredients')+' still needed.';
  $('result-candy').src=assets+rules.ingredients[recipe.candy].asset;
  $('result-candy').alt=complete?recipe.name:'';
  $('reward-picker').hidden=practice||!complete;
  $('retry-actions').hidden=complete;
  $('practice-actions').hidden=!practice||!complete;
  $('retry').textContent=practice?'Play Again':'Try Again';
  $('result-replay').hidden=practice;
  $('result-action-status').hidden=true;
  show('results');
  if(complete) celebrate();
  if(complete&&!practice){
    picked=[];
    pickTotal=rules.picksFor(batch.mistakes);
    $('pick-title').textContent='Choose '+pickTotal+(pickTotal===1?' reward':' rewards');
    renderRewards();
  }
}

function renderRewards(){
  const optionList=$('reward-options');
  optionList.replaceChildren();
  for(const [key,prize] of Object.entries(rules.prizes)){
    const count=rules.count(picked,key);
    const card=make('button','reward-option');
    card.type='button';
    card.dataset.reward=key;
    card.dataset.picked=String(count>0);
    card.disabled=!rules.canPick(picked,key,pickTotal,roundInfo.bankedMoves);
    card.append(prize.asset?art(prize.asset):make('span','reward-plus','+'),
      make('strong','',prize.label),make('small','',count?count+' picked':prize.detail));
    optionList.append(card);
  }
  $('pick-counter').textContent=picked.length+' / '+pickTotal;
  $('pick-status').textContent=picked.length===pickTotal?'Ready to claim.':'Mix boosters with up to two extra moves.';
  $('claim').disabled=picked.length!==pickTotal;
  $('undo').disabled=picked.length===0;
}
$('reward-options').addEventListener('click',event=>{
  const card=event.target.closest('button[data-reward]');
  if(!card||!rules.canPick(picked,card.dataset.reward,pickTotal,roundInfo.bankedMoves)) return;
  picked.push(card.dataset.reward);
  chime('pick');
  renderRewards();
  const same=$('reward-options').querySelector('[data-reward="'+card.dataset.reward+'"]:not(:disabled)');
  (same||$('reward-options').querySelector('button:not(:disabled)')||$('claim')).focus({preventScroll:true});
});
$('undo').addEventListener('click',()=>{
  picked.pop();
  renderRewards();
  if($('undo').disabled) $('reward-options').querySelector('button:not(:disabled)')?.focus({preventScroll:true});
});
$('claim').addEventListener('click',()=>{
  if(!host.complete(picked)) $('pick-status').textContent='Couldn’t save rewards. Try again.';
});

function leaveBonus(){
  if(practice){practiceHost.exit();return;}
  if(!host.complete(null)){
    $('round-status').textContent='Couldn’t save. Try again.';
    resumeRound();
  }
}

window.candyCatchBack=()=>{
  if(recipeDialog.open){recipeDialog.close();return true;}
  if(pauseDialog.open){pauseDialog.close();resumeRound();return true;}
  if(phase==='round'){pause('skip');return true;}
  return phase==='ending';
};

window.bonusPracticeBack=window.candyCatchBack;
$('pause-reset-practice').addEventListener('click',()=>practiceHost.reset());
$('practice-next').addEventListener('click',()=>practiceHost.next());
$('start').addEventListener('click',showRecipeBrief);
$('brief-back').addEventListener('click',()=>recipeDialog.close());
$('brief-start').addEventListener('click',()=>{
  recipeDialog.close();
  startRound();
});
$('skip').addEventListener('click',leaveBonus);
$('retry').addEventListener('click',showRecipeBrief);
$('result-replay').addEventListener('click',()=>{
  if(host.complete(null,{replayLevel:true})) return;
  const status=$('result-action-status');
  status.hidden=false;
  status.textContent='Couldn’t save. Try again.';
});
bindBonusMute($('sound'),({muted,soundEffects})=>{
  effectsMuted=muted||soundEffects===false;
  if(effectsOutput) effectsOutput.gain.value=effectsMuted?0:1;
  if(!effectsMuted&&phase==='round') audioReady();
});
if(roundInfo.result!==undefined){
  batch=rules.create(recipe);
  for(const id of Object.keys(batch.remaining)) batch.remaining[id]=0;
  batch.mistakes=roundInfo.result;
  showResult(true);
}else{
  welcome();
  if(practice){
    document.documentElement.setAttribute('data-practice','');
    $('reward-teaser').hidden=true;
    $('skip').hidden=true;
    $('quit').hidden=true;
    $('pause').setAttribute('aria-label','Practice options');
    $('pause-restart').textContent='Replay recipe';
    $('pause-reset-practice').hidden=false;
    for(const id of ['welcome-practice-gear','result-practice-gear']){
      $(id).hidden=false;
      $(id).addEventListener('click',()=>showPauseDialog());
    }
    $('pause-skip').textContent='Exit practice';
    showRecipeBrief();
  }
}
