/* FORGE 1.25.0 | visible effects rendered directly over classic weapon cutouts.
   Presentation-only module; doesn't modify stats, storage, enhancement or randomness. */
(function(){
'use strict';
const STYLE={
 flame:{color:'#ff8d35',bright:'#ffe29a',pattern:'M105 228Q75 190 105 168Q90 144 121 115Q99 85 120 46 M138 214Q160 177 132 145Q152 118 128 88',symbol:'🔥'},
 water:{color:'#49caff',bright:'#c5f9ff',pattern:'M108 222Q145 190 112 170T119 123T127 66 M140 220Q109 185 136 151T120 92',symbol:'💧'},
 fire:{color:'#ff4968',bright:'#ffc783',pattern:'M111 230Q140 195 115 170Q97 150 129 114Q142 98 116 58 M138 206Q153 172 130 150',symbol:'🔥'},
 lightning:{color:'#ffe15e',bright:'#fffde9',pattern:'M124 43L105 116L138 127L103 192L132 201L111 240 M147 88L126 149L150 162L132 218',symbol:'⚡'},
 wood:{color:'#8deb75',bright:'#d6ffb4',pattern:'M119 234Q92 190 117 155Q138 132 112 101Q103 88 129 44 M117 175Q85 143 91 118 M126 139Q153 104 146 88',symbol:'🌿'},
 light:{color:'#ffe9a5',bright:'#ffffff',pattern:'M120 38V235 M100 105H140 M105 163H135 M120 69L132 89L120 109L108 89Z',symbol:'✦'},
 dark:{color:'#ba85ff',bright:'#ead1ff',pattern:'M112 41L135 81L108 117L138 148L105 190L128 232 M133 105L115 139L135 169',symbol:'🌑'}
};
function esc(x){return String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function buildFx(els,trans){
 const active=(els||[]).filter(e=>STYLE[e.id]).slice(0,7);
 if(!active.length)return '';
 const primary=STYLE[active[0].id],secondary=STYLE[active[1]?.id]||primary;
 const count=active.length,full=count===7;
 const uid='f125'+active.map(e=>e.id.charAt(0)).join('');
 const paths=active.map((el,i)=>{
  const t=STYLE[el.id],dx=(i%2?1:-1)*(i>1?3+i:0);
  return '<g transform="translate('+dx+' 0)" class="forge-fx-pattern"><path d="'+t.pattern+'" stroke="'+t.color+'" stroke-width="'+(i===0?6:3.8)+'" opacity="'+(i===0?.92:.82)+'" filter="url(#'+uid+'blur)"/><path d="'+t.pattern+'" stroke="'+t.bright+'" stroke-width="'+(i===0?2.2:1.45)+'" opacity=".95"/></g>';
 }).join('');
 const orbit=active.map((el,i)=>{
   const t=STYLE[el.id],angle=i*2*Math.PI/count-Math.PI/2,x=120+85*Math.cos(angle),y=167+125*Math.sin(angle);
   return '<g><circle cx="'+x.toFixed(2)+'" cy="'+y.toFixed(2)+'" r="'+(count===1?4:5)+'" fill="'+t.bright+'" filter="url(#'+uid+'blur)"/><circle cx="'+x.toFixed(2)+'" cy="'+y.toFixed(2)+'" r="2.7" fill="'+t.color+'"/></g>';
 }).join('');
 const particles=Array.from({length:Math.min(14,5+count*2+trans)},(_,i)=>{
  const angle=i*2.39996,rx=62+i%4*8,ry=94+i%3*13,px=120+Math.cos(angle)*rx,py=165+Math.sin(angle)*ry,t=STYLE[active[i%count].id];
  return '<circle class="forge-fx-particle" style="animation-delay:'+((i%6)*.31)+'s" cx="'+px.toFixed(1)+'" cy="'+py.toFixed(1)+'" r="'+(1.4+i%3*.7)+'" fill="'+t.bright+'"/>';
 }).join('');
 const halo= count>=2?'<ellipse class="forge-fx-orbit" cx="120" cy="166" rx="91" ry="133" fill="none" stroke="url(#'+uid+'fusion)" stroke-width="'+(full?5:3)+'" stroke-dasharray="'+(full?'4 13':'49 17')+'" opacity=".8"/>':'';
 const transcend=trans?'<ellipse cx="120" cy="166" rx="99" ry="140" fill="none" stroke="#fff4c9" stroke-width="2" stroke-dasharray="4 10" class="forge-fx-orbit"/><path d="M120 15L127 34L120 53L113 34Z" fill="#ffeeb6"/>':'';
 const leaf=active.some(e=>e.id==='wood')?'<g fill="#b9ff9a" stroke="#75d06f" stroke-width="1"><path d="M104 154Q89 132 92 119Q111 125 104 154Z"/><path d="M129 120Q142 105 149 107Q148 127 129 120Z"/></g>':'';
 const cracks=active.some(e=>e.id==='dark')?'<path d="M116 91L133 107L119 129L135 146L116 169L132 181" stroke="#d9a9ff" stroke-width="2.2" fill="none"/>':'';
 const lightning=active.some(e=>e.id==='lightning')?'<path d="M98 96L85 116L103 118L87 145 M146 170L159 188L146 189L160 204" fill="none" stroke="#fff6aa" stroke-width="2.6" class="forge-fx-lightning"/>':'';
 const stageClass=count>=7?'all-elements':count>=2?'fusion':'single';
 return '<div class="forge-effect-v125 '+stageClass+'" aria-hidden="true" style="--fx-a:'+primary.color+';--fx-b:'+secondary.color+'"><svg viewBox="0 0 240 340" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="'+uid+'fusion" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+primary.color+'"/><stop offset=".54" stop-color="'+secondary.color+'"/><stop offset="1" stop-color="'+(full?'#ffe3aa':primary.color)+'"/></linearGradient><filter id="'+uid+'blur" x="-70%" y="-70%" width="240%" height="240%"><feGaussianBlur stdDeviation="4"/></filter></defs><ellipse cx="120" cy="160" rx="31" ry="123" fill="'+primary.color+'" opacity=".11" filter="url(#'+uid+'blur)"/>'+halo+transcend+'<g class="forge-fx-blade-etch">'+paths+leaf+cracks+lightning+'</g>'+orbit+particles+'</svg></div>';
}
function update(stage,els,trans){
 if(!stage)return;
 let old=stage.querySelector('.forge-effect-v125');
 const items=Array.isArray(els)?els:[];
 if(!items.length){if(old)old.remove();return;}
 const markup=buildFx(items,Number(trans)||0);
 if(old)old.remove();
 stage.insertAdjacentHTML('beforeend',markup);
}
window.FORGE_ELEMENT_FX_V125={update,buildFx};
})();