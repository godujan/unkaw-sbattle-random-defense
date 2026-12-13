/* Sword Forge v1.21.0 — center-locked sword art, distinct 30 silhouettes, visible fusion evolution.
   Rendering only: no stats, persistence, random rolls or game rules modified. */
(function(){
'use strict';
const NAMES=['낡은 단검','쓸만한 단검','무딘 소검','청동 소검','철제 소검','강철 장검','정련 장검','날선 장검','병사의 검','기사의 검','전사의 대검','강철 메이스','왕실 메이스','은빛 세이버','마력이 깃든 검','룬검','고대의 장검','비전검','미스릴 검','정령검','영웅의 검','룬 대검','용사의 검','용비늘검','용혈검','황혼의 마검','신화의 성검','별무리 성검','태고의 신검','창세검'];
const BASE={a:'#aab8c6',b:'#f4f7fb',c:'#556575',name:'일반'};
const BASE_METAL={
  0:{a:'#806f61',b:'#b8a58a',c:'#403930',name:'낡은 철'},
  1:{a:'#a9adb0',b:'#e2e3da',c:'#4d5963',name:'단검'},
  2:{a:'#858f96',b:'#aab1b1',c:'#52575a',name:'무딘 철'},
  3:{a:'#bf8a4a',b:'#edc889',c:'#704a25',name:'청동'},
  4:{a:'#8795a0',b:'#d6e2e8',c:'#4a5862',name:'철제'},
  5:{a:'#8fa2ae',b:'#f1f6f7',c:'#475763',name:'강철'},
  11:{a:'#9b9da6',b:'#ecdfbd',c:'#4b4441',name:'강철 메이스'},
  12:{a:'#e4be78',b:'#fff2c7',c:'#62482a',name:'왕실 메이스'}
};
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
 f=clamp(Number(f)||0,0,29);
 if(f<=1)return 'dagger';
 if(f<=4)return 'short';
 if(f<=9)return 'long';
 if(f===10||f===21||f===25)return 'great';
 if(f===11||f===12)return 'mace';
 if(f===13)return 'saber';
 if(f<=19)return 'arcane';
 return 'divine';
}
function bladePath(f){
 f=clamp(Number(f)||0,0,29);
 const shapes=[
 // 0: old chipped dagger; intentionally asymmetrical and short.
 'M120 116L133 147L131 181L137 199L123 221L108 201L111 184L106 166L111 147Z',
 // 1: clean apprentice dagger, narrow double edge.
 'M120 76L134 124L133 193L120 224L107 193L106 124Z',
 // 2: blunt short sword with a noticeably flat tip.
 'M109 83Q120 80 131 83L137 192L120 224L103 192Z',
 // 3: bronze leaf short sword, swelling near center.
 'M120 56Q141 102 147 153L134 202L120 225L106 202L93 153Q99 102 120 56Z',
 // 4: angular iron shortsword.
 'M120 52L141 108L139 183L120 224L101 183L99 108Z',
 // 5: basic long sword.
 'M120 15L139 91L139 187L120 224L101 187L101 91Z',
 // 6: forged longsword, slender fullered tip.
 'M120 9L137 93L134 191L120 224L106 191L103 93Z',
 // 7: sharpened longsword, aggressive shoulders.
 'M120 8L146 92L140 120L149 153L135 194L120 228L105 194L91 153L100 120L94 92Z',
 // 8: soldier sword, heavy straight broad blade.
 'M120 12L144 90L144 188L120 230L96 188L96 90Z',
 // 9: knight sword, piercing diamond silhouette.
 'M120 6L143 93L139 185L120 230L101 185L97 93Z',
 // 10: true two-handed greatsword with very broad blade.
 'M120 3L161 72L160 179L171 196L120 238L69 196L80 179L79 72Z',
 // 11–12 mace are rendered by maceHead, without a blade.
 '',
 '',
 // 13: curved saber.
 'M129 9Q166 49 153 93Q132 142 150 218L119 220Q129 145 136 91Q146 48 129 9Z',
 // 14: magic sword with fractured flanges.
 'M120 12L143 77L132 105L151 132L135 184L120 230L105 184L89 132L108 105L97 77Z',
 // 15: runic sword.
 'M120 8L151 78L141 115L151 156L136 193L120 230L104 193L89 156L99 115L89 78Z',
 // 16: ancient sword with very broad stepped edge.
 'M120 9L158 74L148 107L162 137L145 180L120 232L95 180L78 137L92 107L82 74Z',
 // 17: arcane rapier tapering slender.
 'M120 4L130 77L129 174L120 231L111 174L110 77Z',
 // 18: mithril sword, winged blade.
 'M120 6L145 74L160 108L141 133L145 190L120 232L95 190L99 133L80 108L95 74Z',
 // 19: spirit sword curved leaf blade.
 'M120 13Q152 74 143 107Q157 154 135 187L120 231L105 187Q83 154 97 107Q88 74 120 13Z',
 // 20: heroic sword.
 'M120 4L153 77L151 176L162 195L120 236L78 195L89 176L87 77Z',
 // 21: colossal runic greatsword.
 'M120 2L174 63L169 145L182 184L164 202L120 244L76 202L58 184L71 145L66 63Z',
 // 22: hero blade with split shoulders.
 'M120 4L154 74L140 110L156 138L143 187L120 238L97 187L84 138L100 110L86 74Z',
 // 23: dragon-scale blade.
 'M120 4L151 70L139 103L159 127L144 162L155 183L120 236L85 183L96 162L81 127L101 103L89 70Z',
 // 24: dragonblood sword.
 'M120 4L161 70L150 124L168 143L143 198L120 240L97 198L72 143L90 124L79 70Z',
 // 25: twilight giant blade.
 'M120 3L174 64L164 119L185 156L161 198L120 245L79 198L55 156L76 119L66 64Z',
 // 26: mythic sacred sword.
 'M120 3L161 68L148 114L166 156L149 191L120 241L91 191L74 156L92 114L79 68Z',
 // 27: star cluster sword.
 'M120 1L151 52L163 83L145 117L168 142L147 204L120 242L93 204L72 142L95 117L77 83L89 52Z',
 // 28: primordial sword.
 'M120 3L165 65L153 105L176 150L157 193L120 242L83 193L64 150L87 105L75 65Z',
 // 29: genesis blade.
 'M120 0L159 48L173 73L159 118L182 150L160 201L120 245L80 201L58 150L81 118L67 73L81 48Z'
 ];
 return shapes[f];
}
function maceHead(f,t,col){
 const royal=f===12;
 let s='<rect x="114" y="52" width="12" height="235" rx="5" fill="#674938" stroke="'+col+'" stroke-width="3"/>';
 s+='<path d="M114 170h12M114 204h12M114 239h12" stroke="#c1a076" stroke-width="5"/>';
 if(royal){
  s+='<path d="M120 34L139 55L162 58L164 91L150 109L153 134L120 145L87 134L90 109L76 91L78 58L101 55Z" fill="'+t.c+'" stroke="'+col+'" stroke-width="5"/>';
  for(let i=0;i<6;i++){let a=i*Math.PI/3,x1=120+Math.cos(a)*29,y1=91+Math.sin(a)*33,x2=120+Math.cos(a)*50,y2=91+Math.sin(a)*51;s+='<path d="M120 91L'+x1.toFixed(1)+' '+y1.toFixed(1)+'L'+x2.toFixed(1)+' '+y2.toFixed(1)+'" stroke="'+col+'" stroke-width="6" stroke-linecap="round"/>';}
  s+='<circle cx="120" cy="88" r="17" fill="'+t.a+'" stroke="'+t.b+'" stroke-width="3"/>';
 }else{
  s+='<path d="M98 54L142 54L151 74L151 120L142 142L98 142L89 120L89 74Z" fill="'+t.c+'" stroke="'+col+'" stroke-width="4"/>';
  s+='<path d="M100 57L109 39L120 56L131 39L141 57M90 86L73 94L90 103M150 86L167 94L150 103M100 141L109 159L120 143L131 159L141 141" fill="'+t.a+'" stroke="'+t.b+'" stroke-width="2.5"/>';
  for(let x of [105,120,135])s+='<path d="M'+x+' 62V135" stroke="'+t.b+'" stroke-width="3" opacity=".8"/>';
 }
 s+='<path d="M103 277H137L131 304H109Z" fill="'+t.a+'" stroke="'+t.b+'" stroke-width="3"/>';
 if(t.elements&&t.elements.length>1){const accent=t.elements[1].color||'#e7ad78';s+='<circle cx="120" cy="92" r="10" fill="'+accent+'" stroke="#ffffff" stroke-width="2"/>';}
 return s;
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
 const form=clamp(Number(o.form)||0,0,29),level=Math.max(0,Number(o.lv)||0),ids=(o.elements||[]).filter(x=>T[x.id]),count=ids.length,primary=T[ids[0]?.id]||(BASE_METAL[form]||BASE);
 const secondary=ids[1]?(colorValid(ids[1].color)?ids[1].color:T[ids[1].id].a):primary.b;
 const tertiary=ids[2]?(colorValid(ids[2].color)?ids[2].color:T[ids[2].id].a):primary.a;
 const trans=clamp(Number(o.trans)||0,0,8),full=count===7,rich=level>=20||form>=20;
 const prefix='sf19'+String(o.id||0).replace(/\W/g,'')+(o.small?'t':'h');
 const col=full?'#fff7c9':primary.a,blade=bladePath(form),kind=weaponType(form),gY=kind==='dagger'?224:kind==='mace'?228:235;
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
 const mace=kind==='mace';
 const swordPart=mace?maceHead(form,{...primary,elements:ids},col):(
 '<path d="'+blade+'" fill="url(#'+prefix+'metal)" stroke="'+col+'" stroke-width="'+(kind==='dagger'?2.2:3)+'" stroke-linejoin="round"/>'+
 '<path d="M120 '+(kind==='dagger'?65:24)+' V'+(kind==='dagger'?182:216)+'" stroke="#fffdfa" stroke-width="'+(kind==='dagger'?1.6:2.4)+'" opacity=".9"/>'+
 engraved(ids,primary)+accents+
 (rich?'<path d="M120 68l7 12-7 12-7-12z" fill="'+eColor+'" opacity=".75"/>':'')+
 '<rect x="112" y="'+gY+'" width="16" height="'+(316-gY)+'" rx="4" fill="url(#'+prefix+'hilt)" stroke="'+col+'" stroke-width="2"/>'+
 '<path d="M114 '+(gY+9)+'l12 9-12 9 12 9-12 9" stroke="'+primary.a+'" stroke-width="2" fill="none"/>'+
 guard(form,col)+
 '<circle cx="120" cy="'+gY+'" r="'+(form>=18?7:5)+'" fill="'+secondary+'" stroke="#fff7d9" stroke-width="2"/>'+
 '<path d="M104 312h32l-4 13q-12 13-24 0z" fill="'+primary.c+'" stroke="'+col+'" stroke-width="2"/>'
 );
 const svg='<svg class="forge-blade-v119" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 340" preserveAspectRatio="xMidYMid meet" role="img" aria-label="'+html((count?primary.name+' ':'')+mainName+' +'+level)+'">'+grad+ring+arc+
 '<g class="blade-weapon">'+swordPart+'</g>'+particles+'</svg>';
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