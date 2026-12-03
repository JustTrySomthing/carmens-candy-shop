'use strict';

(function expose(root) {
  const {ingredients,recipes}=typeof module!=='undefined'&&module.exports
    ? require('./recipes.js') : root.CandyCatchCatalog;
  const prizes = {
    move: {label:'Extra move',detail:'Add 1 move on a board'},
    hammer: {label:'Hammer',detail:'Smash one tile',asset:'art-hammer.webp'},
    shuffle: {label:'Shuffle',detail:'Mix the board',asset:'art-shuffle.webp'},
    star: {label:'Sugar Star',detail:'Clear one color',asset:'art-sugar.webp'},
    paint: {label:'Candy Paint',detail:'Recolor a candy',asset:'art-candy-paint.webp'}
  };
  const limits = {movesPerRound:2,movesInBank:6,movesPerLevel:2};
  const isMilestone = level => Number.isSafeInteger(level) && level >= 10 && level <= 5000 && level % 20 === 10;
  const recipeAt = level => isMilestone(level) ? recipes[(level-10)/20] : undefined;
  const dropInterval = (random=Math.random, missed=0) => 1.55 - Math.min(missed * .07, .48) + random() * .19;
  const amount = order => Object.values(order).reduce((sum,n)=>sum+Math.max(0,n),0);
  const create = recipe => ({
    remaining:{...recipe.order}, initial:amount(recipe.order), missed:0, mistakes:0,
    dropCount:0, lastJunk:-4, lastExtra:-6, lastSeen:{}
  });
  function nextIngredient(batch,random=Math.random){
    const keys=Object.keys(batch.remaining);
    const needed=keys.filter(key=>batch.remaining[key]>0);
    const surplus=keys.filter(key=>batch.remaining[key]<=0);
    const pick=items=>items[Math.floor(random()*items.length)];
    let chosen;
    if(batch.dropCount<keys.length) chosen=keys[batch.dropCount];
    else if(batch.dropCount-batch.lastJunk>=5 && (random()<.63||batch.dropCount-batch.lastJunk>=8)){
      chosen=pick(['broccoli','mushroom']);
      batch.lastJunk=batch.dropCount;
    }else if(surplus.length && batch.dropCount-batch.lastExtra>=4 && random()<.28){
      chosen=pick(surplus);
      batch.lastExtra=batch.dropCount;
    }else{
      const oldest=Math.min(...needed.map(key=>batch.lastSeen[key]??-1));
      chosen=pick(needed.filter(key=>(batch.lastSeen[key]??-1)===oldest));
    }
    batch.lastSeen[chosen]=batch.dropCount++;
    return chosen;
  }
  function catchIngredient(batch,key){
    if(!Object.hasOwn(batch.remaining,key)){
      batch.mistakes++;
      return 'wrong';
    }
    if(--batch.remaining[key]<0){
      batch.mistakes++;
      return 'extra';
    }
    return amount(batch.remaining)===0?'done':'needed';
  }
  function missIngredient(batch,key){
    if (!(batch.remaining[key]>0)) return false;
    batch.remaining[key]++;
    batch.missed++;
    return true;
  }
  const picksFor = mistakes => mistakes===0?3:mistakes<=2?2:1;
  const count = (picks,key) => picks.filter(pick=>pick===key).length;
  function canPick(picks,key,total,bankedMoves){
    return Object.hasOwn(prizes,key) && picks.length<total &&
      (key==='move'?count(picks,key)<limits.movesPerRound && bankedMoves+count(picks,key)<limits.movesInBank
        :count(picks,key)===0);
  }
  function bankPicks(bank,level,picks,total) {
    if(!isMilestone(level)||Object.hasOwn(bank.claims,level)||picks.length!==total||
      !picks.every((pick,index)=>canPick(picks.slice(0,index),pick,total,bank.moves))) return false;
    for(const pick of picks) {
      if(pick==='move') bank.moves++;
      else bank.boosters[pick]++;
    }
    bank.claims[level]=true;
    return true;
  }
  function spendMove(bank,used){
    if(bank.moves<=0||used>=limits.movesPerLevel) return false;
    bank.moves--;
    return true;
  }
  const rules={ingredients,prizes,limits,isMilestone,recipeAt,dropInterval,amount,create,nextIngredient,catchIngredient,missIngredient,picksFor,count,canPick,bankPicks,spendMove};
  if(typeof module!=='undefined'&&module.exports) module.exports=rules;
  else root.CandyCatch=rules;
})(globalThis);
