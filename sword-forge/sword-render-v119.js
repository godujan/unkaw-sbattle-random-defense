/* Sword Forge v1.19.0 — center-locked sword art, distinct 30 silhouettes, visible fusion evolution.
   Rendering only: no stats, persistence, random rolls or game rules modified. */
(function(){
'use strict';
const NAMES=['낡은 단검','쓸만한 단검','무딘 소검','청동 소검','철제 소검','강철 장검','정련 장검','날선 장검','병사의 검','기사의 검','전사의 대검','사자 검','왕실 장검','은빛 세이버','마력이 깃든 검','룬검','고대의 장검','비전검','미스릴 검','정령검','영웅의 검','룬 대검','용사의 검','용비늘검','용혈검','황혼의 마검','신화의 성검','별무리 성검','태고의 신검','창세검'];
const BASE={a:'#aab8c6',b:'#f4f7fb',c:'#556575',name:'일반'};
const T={
 flame:{a:'#ff7d38',b:'#ffe19b',c:'#772e22',name:'화염'},
 water:{a:'#4acaff',b:'#e8ffff',c:'#1a5a8c',name:'물'},
 fire:{a:'#ff4d67',b:'#ffcf80',c:'#7e2641',name:'불'},
 lightning:{a:'#ffdc59',b:'#ffffdf',c:'#a27836',name:'번개'},
 wood:{a:'#7fe576',b:'#eaffac',c:'#31764b',name:'나무'},
 light:{a:'#ffdfa1',b:'#ffffff',c:'#ad8e4b',name:'빛'},
 dark:{a:'#ba83f6',b:'#e9caff',c:'#4c2879',name:'어둠'}
};
const html=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const colorValid=s=>/^#[0-9a-f]{6}$/i.test(s||'');
function weaponType(f){
 if(f<=1)return 'dagger';
 if(f<=4)return 'short';
 if(f<=9)return 'long';
 if(f<=12)return 'great';
 if(f===13)return 'saber';
 if(f<=19)return 'arcane';
 if(f===21||f===25)return 'great';
 return 'divine';
}
function bladePath(f){
 const kind=weaponType(f),detail=f%5;
 const mid=120;
 if(kind==='dagger'){
   const w=12+detail*2,bot=224;
   return 'M120 55 L'+(mid+w)+' 107 L'+(mid+w-3)+' '+(bot-15)+' L120 '+bot+' L'+(mid-w+3)+' '+(bot-15)+' L'+(mid-w)+' 107 Z';
 }
 if(kind==='short'){
   const w=16+(f-2)*2,top=29+(f===2?10:0),bottom=225;
   return 'M120 '+top+' L'+(mid+w)+' 93 L'+(mid+w)+' '+(bottom-30)+' L120 '+bottom+' L'+(mid-w)+' '+(bottom-30)+' L'+(mid-w)+' 93 Z';
 }
 if(kind==='saber'){
   return 'M132 13 Q167 38 153 85 Q133 134 141 211 L118 211 Q135 129 136 91 Q144 49 132 13 Z';
 }
 if(kind==='great'){
   let w=32+(detail*3),tip=10;
   return 'M120 '+tip+' L'+(mid+w)+' 77 L'+(mid+w-5)+' 174 L'+(mid+w+6)+' 191 L120 233 L'+(mid-w-6)+' 191 L'+(mid-w+5)+' 174 L'+(mid-w)+' 77 Z';
 }
 if(kind==='arcane'){
   const w=22+detail*2;
   return 'M120 16 L'+(mid+w+8)+' 74 L'+(mid+w-9)+' 104 L'+(mid+w+4)+' 123 L'+(mid+w-6)+' 185 L120 226 L'+(mid-w+6)+' 185 L'+(mid-w-4)+' 123 L'+(mid-w+9)+' 104 L'+(mid-w-8)+' 74 Z';
 }
 if(kind==='divine'){
   const w=30+detail*3;
   return 'M120 10 L'+(mid+w)+' 80 L'+(mid+w-3)+' 177 L'+(mid+w+8)+' 191 L120 232 L'+(mid-w-8)+' 191 L'+(mid-w+3)+' 177 L'+(mid-w)+' 80 Z';
 }
 const w=21+detail*2;
 return 'M120 18 L'+(mid+w)+' 85 L'+(mid+w)+' 185 Q'+(mid+w-5)+' 207 120 225 Q'+(mid-w+5)+' 207 '+(mid-w)+' 185 L'+(mid-w)+' 85 Z';
}
function guard(f,color){
 const type=weaponType(f);
 if(type==='dagger')return '<path d="M85 225l20-10 15 9 15-9 20 10-6 12H91Z" fill="'+color+'"/>';
 if(type==='short')return '<path d="M81 238L70 228L80 215L120 227L160 215L170 228L159 238L120 231Z" fill="'+color+'"/>';
 if(type==='saber')return '<path d="M93 230Q164 218 168 260Q150 252 149 239L114 236Q98 265 85 267" fill="none" stroke="'+color+'" stroke-width="8"/>';
 if(type==='great')return '<path d="M63 238L51 218L66 222L77 209L120 225L163 209L174 222L189 218L177 238L120 233Z" fill="'+color+'" stroke="#e4d2b0" stroke-width="2"/>';
 if(type==='arcane')return '<path d="M70 234Q55 207 72 199Q79 222 120 227Q161 222 168 199Q185 207 170 234L120 233Z" fill="'+color+'"/>';
 if(type==='divine')return '<path d="M67 240Q49 204 58 197L120 230L182 197Q191 204 173 240L153 245L120 235L87 245Z" fill="'+color+'" stroke="#fff9e4" stroke-width="2"/>';
 return '<path d="M71 231L68 214L81 221L120 227L159 221L172 214L169 231L120 236Z" fill="'+color+'"/>';
}
function engraved(ids,t){
 const id=ids[0]||'none';
 const strokes={
 flame:'M120 53l-13 30 17-8-10 38 15-12-7 58',
 water:'M108 60q26 19 0 42t4 43t4 38 M130 64q-14 25 1 43t-2 31',
 fire:'M120 52q-19 32 1 56q20 21-3 61q25-27 22-49t-20-68',
 lightning:'M132 53l-20 39h17l-25 39h21l-13 41',
 wood:'M120 55q-27 44-3 70q17 21 0 50M119 110l-24-16M119 143l24-14',
 light:'M120 53V183M109 89h22M105 121h30M113 153h14',
 dark:'M120 54l-14 26 21 20-24 27 23 28-11 21',
 none:'M120 76V169'
 };
 return '<path d="'+strokes[id]+'" stroke="'+t.b+'" stroke-width="'+(ids.length>1?4.8:3)+'" opacity=".83" fill="none" stroke-linejoin="round"/>';
}
function renderSvg(o){
 const form=clamp(Number(o.form)||0,0,29),level=Math.max(0,Number(o.lv)||0),ids=(o.elements||[]).filter(x=>T[x.id]),count=ids.length,primary=T[ids[0]?.id]||BASE;
 const secondary=ids[1]?(colorValid(ids[1].color)?ids[1].color:T[ids[1].id].a):primary.b;
 const tertiary=ids[2]?(colorValid(ids[2].color)?ids[2].color:T[ids[2].id].a):primary.a;
 const trans=clamp(Number(o.trans)||0,0,8),full=count===7,rich=level>=20||form>=20;
 const prefix='sf19'+String(o.id||0).replace(/\W/g,'')+(o.small?'t':'h');
 const col=full?'#fff7c9':primary.a,blade=bladePath(form),gY=weaponType(form)==='dagger'?224:235;
 const mainName=NAMES[form]||NAMES[0];
 let accents='';
 if(count>1){
  // Multiple stripes in the blade itself, not merely a surrounding ring.
  ids.slice(1).forEach((el,i)=>{
   const clr=colorValid(el.color)?el.color:T[el.id].a;
   const x=114+(i%2?12:-6),top=61+i*17;
   accents+='<path d="M'+x+' '+top+'l'+(i%2?-8:8)+' 18l'+(i%2?7:-7)+' 13" fill="none" stroke="'+clr+'" stroke-width="'+(3.7+(count>4?1:0))+'" opacity=".9"/>';
  });
 }
 let ring='';
 if(count>=2){
  ring='<ellipse cx="120" cy="148" rx="77" ry="113" fill="none" stroke="'+secondary+'" stroke-width="'+(count>=5?6:3)+'" opacity=".64" stroke-dasharray="'+(full?'3 9':'24 17')+'" class="blade-orbit"/>';
 }
 if(trans)ring+='<ellipse cx="120" cy="148" rx="'+(83+trans*1.5)+'" ry="'+(120+trans*1.2)+'" fill="none" stroke="#fff2b3" stroke-width="2" stroke-dasharray="7 9" opacity=".85"/>';
 let particles='';
 if(!o.small&&count){for(let i=0;i<Math.min(7,count+2+Math.ceil(trans/3));i++){const a=i*2.4;particles+='<circle cx="'+(120+Math.cos(a)*(54+i%3*12)).toFixed(2)+'" cy="'+(147+Math.sin(a)*(83+i%3*8)).toFixed(2)+'" r="'+(1.7+i%3)+'" fill="'+(ids[i%count].color||primary.a)+'" class="blade-spark"/>';}}
 const eColor=rich?secondary:primary.b;
 const arc=full?'<circle cx="120" cy="135" r="73" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="2 12" opacity=".75"/>':'';
 const dagger=weaponType(form)==='dagger';
 const grad='<defs><linearGradient id="'+prefix+'metal" x1="0" y1="0" x2="1" y2="0"><stop stop-color="'+primary.c+'"/><stop offset=".17" stop-color="'+primary.a+'"/><stop offset=".43" stop-color="'+primary.b+'"/><stop offset=".64" stop-color="'+(count>=2?secondary:'#dce6ee')+'"/><stop offset=".86" stop-color="'+(count>=3?tertiary:primary.a)+'"/><stop offset="1" stop-color="'+primary.c+'"/></linearGradient><linearGradient id="'+prefix+'hilt" x1="0" x2="1"><stop stop-color="#181823"/><stop offset=".5" stop-color="'+(count?primary.c:'#745740')+'"/><stop offset="1" stop-color="#141923"/></linearGradient></defs>';
 const svg='<svg class="forge-blade-v119" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 340" preserveAspectRatio="xMidYMid meet" role="img" aria-label="'+html((count?primary.name+' ':'')+mainName+' +'+level)+'">'+grad+ring+arc+
 '<g class="blade-weapon"><path d="'+blade+'" fill="url(#'+prefix+'metal)" stroke="'+col+'" stroke-width="'+(dagger?2.2:3)+'" stroke-linejoin="round"/>'+
 '<path d="M120 '+(dagger?65:24)+' V'+(dagger?182:216)+'" stroke="#fffdfa" stroke-width="'+(dagger?1.6:2.4)+'" opacity=".9"/>'+engraved(ids,primary)+accents+
 (rich?'<path d="M120 68l7 12-7 12-7-12z" fill="'+eColor+'" opacity=".75"/>':'')+
 '<rect x="112" y="'+gY+'" width="16" height="'+(316-gY)+'" rx="4" fill="url(#'+prefix+'hilt)" stroke="'+col+'" stroke-width="2"/>'+
 '<path d="M114 '+(gY+9)+'l12 9-12 9 12 9-12 9" stroke="'+primary.a+'" stroke-width="2" fill="none"/>'+
 guard(form,col)+
 '<circle cx="120" cy="'+gY+'" r="'+(form>=18?7:5)+'" fill="'+secondary+'" stroke="#fff7d9" stroke-width="2"/>'+
 '<path d="M104 312h32l-4 13q-12 13-24 0z" fill="'+primary.c+'" stroke="'+col+'" stroke-width="2"/></g>'+particles+'</svg>';
 if(o.small)return svg;
 const desc=count===0?mainName:count===7?'전속성 · '+mainName:count>=2?count+'속성 융합 · '+mainName:primary.name+' · '+mainName;
 return '<div class="forge-sword-centerpiece" style="--blade-accent:'+col+'">'+svg+
 '<span class="forge-sword-caption">'+html(desc)+'</span>'+(trans?'<span class="forge-sword-rank">초월 '+trans+'</span>':'')+'</div>';
}
function render(w,elements,trans){
 if(!w)return '<div class="unselected-sword-prompt" aria-label="선택된 검 없음">＋<small>검 선택</small></div>';
 return renderSvg({id:w.id,form:w.form,lv:w.lv,elements:elements||[],trans:trans||0});
}
function thumb(w){
 if(!w)return '';
 const elems=(w.elements||[]).filter(x=>T[x.id]);
 return renderSvg({id:w.id,form:w.form,lv:w.lv,elements:elems,trans:w.lv>=35&&elems.length===7?Math.min(8,Math.floor((w.lv-30)/5)):0,small:true});
}
window.FORGE_SWORD_V119={render,thumb,weaponType,bladePath,NAMES};
})();