/* Sword Forge 1.22.0 — sword-specific UI only; game rules and saves unchanged. */
(function(){
  'use strict';
  var cachedSwords=[];
  var $=function(id){return document.getElementById(id)};
  var colors={일반:'#bbc1cf',고급:'#83d6be',희귀:'#82c8ff',영웅:'#c99aff',전설:'#ffac76',신화:'#e6d5ff',창조:'#ffe5a0'};
  function elementLabel(count,grade){
    if(count>=7)return '🌈 전속성';
    if(count>1)return '✦ '+count+'속성 융합';
    return grade||'일반';
  }
  function nextMilestone(w,details){
    if(details.round<5)return '5R 속성 각성';
    var lvl=Number(w.lv)||0;
    var count=details.elements.length;
    if(count<7){
      var unlocks=[{level:10,count:2},{level:15,count:3},{level:20,count:4},{level:25,count:5},{level:30,count:7}];
      var next=unlocks.find(function(i){return count<i.count});
      if(next)return '+'+next.level+'강 '+(next.count===7?'전속성 완성':'속성 '+next.count+'개');
    }
    if(lvl>=70)return '최종 초월 완성';
    var nextLevel=lvl<35?35:Math.min(70,(Math.floor(lvl/5)+1)*5);
    return '+'+nextLevel+'강 초월 각성';
  }
  function thumbSvg(w){
    var fallback=window.FORGE_SWORD_V119?.thumb(w)||window.FORGE_SWORD_ART?.thumb(w);var improved=window.FORGE_CUTOUT_V122?.thumb(w,fallback)||fallback;
    if(improved)return improved;
    var level=Math.max(0,Number(w.lv)||0);
    var form=Math.max(0,Math.min(29,Number(w.form)||0));
    var family=Math.floor(form/5);
    var detail=form%5;
    var color=w.color||colors[w.grade]||'#d6c0a0';
    var half=4.6+family*.9+detail*.5;
    var y=10+detail*.65;
    var wing=12+family*1.5;
    var ridge=family>=3?'<path d="M21 6V31" stroke="#fff" stroke-width=".9" opacity=".75"/>':'';
    var sockets=family>=2?'<circle cx="21" cy="34" r="2.1" fill="'+color+'" stroke="#fdf3df" stroke-width=".8"/>':'';
    var jewels=family>=4?'<path d="M21 12l2 5-2 5-2-5z" fill="'+color+'" opacity=".85"/>':'';
    var cross=family===5?'<path d="M9 34q12-7 24 0" fill="none" stroke="'+color+'" stroke-width="2.5"/>':'';
    var rainbow=(Number(w.elementCount)||0)>=7?'<circle cx="21" cy="18" r="17" stroke="#fff1ad" stroke-width="1" stroke-dasharray="3 4" fill="none" opacity=".8"/>':'';
    return '<svg aria-hidden="true" viewBox="0 0 42 54" xmlns="http://www.w3.org/2000/svg">'+
      rainbow+
      '<path d="M21 2 L'+(21+half).toFixed(1)+' '+y.toFixed(1)+' L'+(21+half-1.5).toFixed(1)+' 28 L21 34 L'+(21-half+1.5).toFixed(1)+' 28 L'+(21-half).toFixed(1)+' '+y.toFixed(1)+' Z" fill="#c2d2de" stroke="'+color+'" stroke-width="1.8"/>'+
      '<path d="M21 4L21 30" stroke="#fefeff" stroke-width="1.2" opacity=".84"/>'+ridge+jewels+
      '<path d="M'+(21-wing)+' 33 Q21 '+(32-family)+' '+(21+wing)+' 33 L'+(21+wing-2)+' 36 Q21 34 '+(21-wing+2)+' 36Z" fill="'+color+'" stroke="#f2dbb3" stroke-width=".65"/>'+cross+sockets+
      '<path d="M19 36h4v12h-4z" fill="#795444" stroke="#d6a77d" stroke-width="1"/><path d="M17 48h8v3h-8z" rx="1" fill="'+color+'"/>'+
      (level>=35?'<path d="M11 22l-3-3m26 3l3-3" stroke="'+color+'" stroke-width="1.4"/>':'')+
      '</svg>';
  }
  function decorateList(id){
    var list=$(id);if(!list)return;
    var byId=new Map(cachedSwords.map(function(w){return [Number(w.id),w]}));
    list.querySelectorAll('button.weapon').forEach(function(btn){
      var idValue=btn.getAttribute('data-select')||btn.getAttribute('data-pick-sword');
      var w=byId.get(Number(idValue));if(!w)return;
      var color=w.color||colors[w.grade]||'#dec2a0';
      btn.classList.add('forge-weapon-card');
      btn.style.setProperty('--thumb-accent',color);
      var icon=btn.querySelector('.wicon');
      if(icon){
        icon.classList.add('forge-blade-thumb');
        icon.style.setProperty('--thumb-accent',color);
        icon.innerHTML=thumbSvg(w);
      }
      var detail=btn.querySelector('.wdetail');
      if(detail&&!detail.querySelector('.forge-sword-type')){
        var label=document.createElement('span');
        label.className='forge-sword-type';
        label.textContent='검 #'+String(w.id).padStart(3,'0')+' · '+elementLabel(w.elementCount,w.grade)+' · 외형 '+String(Math.min(29,Math.max(0,w.form||0))+1).padStart(2,'0')+'/30';
        detail.insertBefore(label,detail.firstChild);
      }
    });
  }
  function renderIdentity(w,data){
    data=data||{};
    cachedSwords=Array.isArray(data.swords)?data.swords:[];
    var el=$('swordIdentity'),stage=$('swordStage');
    if(!el||!stage)return;
    if(!w){
      el.hidden=true;
      stage.style.removeProperty('--sword-accent');
      var gt=$('gradeTag');if(gt)gt.style.removeProperty('--sword-accent');
      decorateList('inventory');return;
    }
    var parts=Array.isArray(data.elements)?data.elements:[];
    var f=Math.max(0,Math.min(29,Number(w.form)||0));
    var color=parts.length===7?'#fff0bd':(parts[0]&&parts[0].color)||colors[data.grade]||'#e5ba7a';
    el.hidden=false;
    el.style.setProperty('--sword-accent',color);
    stage.style.setProperty('--sword-accent',color);
    var tag=$('gradeTag');if(tag)tag.style.setProperty('--sword-accent',color);
    $('swordIdentityTitle').textContent='⚔ 검 #'+String(w.id).padStart(3,'0')+' · '+(parts.length?parts.map(function(x){return x.icon}).join(''):'무속성');
    $('swordIdentityTier').textContent=elementLabel(parts.length,data.grade)+' · '+data.grade;
    $('swordIdentityStep').textContent='외형 진화 '+String(f+1).padStart(2,'0')+' / 30';
    $('swordIdentityNext').textContent='다음: '+nextMilestone(w,data);
    $('swordIdentityBar').style.width=((f+1)/30*100).toFixed(2)+'%';
    var bar=$('swordIdentityTrack');bar.setAttribute('aria-valuenow',String(f+1));
    bar.setAttribute('aria-valuetext','진화 '+(f+1)+'단계 / 30단계');
    decorateList('inventory');
  }
  window.FORGE_SWORD_UI={render:renderIdentity,decoratePicker:function(){decorateList('swordPickerList')}};
})();