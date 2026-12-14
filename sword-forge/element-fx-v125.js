/* FORGE 1.26.0 | synchronized weapon aura, share one coordinate space with weapon bitmap. */
(function(){
'use strict';
const STYLES={
 flame:{a:'#ff8638',b:'#ffe6a0',name:'화염'},
 water:{a:'#43bbfa',b:'#c7f5ff',name:'물'},
 fire:{a:'#ff4564',b:'#ffc074',name:'불'},
 lightning:{a:'#ffe061',b:'#ffffd4',name:'번개'},
 wood:{a:'#83e976',b:'#d9ffb3',name:'나무'},
 light:{a:'#ffe5a0',b:'#ffffff',name:'빛'},
 dark:{a:'#ae78f7',b:'#e6ceff',name:'어둠'}
};
function renderFx(elements,rank){
 const list=(Array.isArray(elements)?elements:[]).filter(e=>STYLES[e?.id]).slice(0,7);
 if(!list.length)return '';
 const base=STYLES[list[0].id],other=STYLES[list[1]?.id]||base;
 const n=list.length,full=n===7,trans=Math.min(8,Math.max(0,Number(rank)||0));
 // All geometry is local to 240 x 340, exactly matching the weapon image box.
 const path='M120 23 C173 23 200 75 200 166 C200 257 170 318 120 318 C70 318 40 257 40 166 C40 75 67 23 120 23 Z';
 let sparks='';
 const count=Math.min(21,5+n*2+trans);
 for(let i=0;i<count;i++){
  const t=STYLES[list[i%n].id];
  const a=i*2.399963+0.5;
  const rx=62+(i%3)*7,ry=110+(i%4)*5;
  const x=(120+Math.cos(a)*rx).toFixed(2),y=(167+Math.sin(a)*ry).toFixed(2);
  const rr=(2+(i%3)*.65).toFixed(2);
  sparks+='<circle class="weapon-aura-particle" cx="'+x+'" cy="'+y+'" r="'+rr+'" fill="'+t.b+'" style="animation-delay:-'+(i*.19).toFixed(2)+'s"/>';
 }
 const rings='<path class="weapon-aura-ring" d="'+path+'" fill="none" stroke="url(#weaponAuraGradient126)" stroke-width="'+(n===1?3:4)+'" opacity="'+(n===1?.53:.87)+'" stroke-dasharray="'+(n===1?'16 25':'32 15')+'"/>'+
 (n>1?'<ellipse class="weapon-aura-ring-alt" cx="120" cy="168" rx="67" ry="113" fill="none" stroke="'+other.a+'" stroke-width="2.5" opacity=".76" stroke-dasharray="8 14"/>':'');
 const crown=trans?'<ellipse class="weapon-aura-transcend" cx="120" cy="166" rx="'+(90+trans)+'" ry="'+(140+trans)+'" fill="none" stroke="#fff4c5" stroke-width="2" stroke-dasharray="4 12"/>':'';
 const attrSpecial=list.map((e,i)=>{
  const t=STYLES[e.id],y=96+((i*37)%157),left=i%2===0?48:187;
  if(e.id==='lightning')return '<path class="weapon-aura-flash" d="M'+left+' '+y+'l-10 15h9l-11 17" fill="none" stroke="'+t.b+'" stroke-width="2.8"/>';
  if(e.id==='wood')return '<path class="weapon-aura-leaf" d="M'+left+' '+y+'q18-17 25-3q-10 16-25 3Z" fill="'+t.a+'" stroke="'+t.b+'" stroke-width="1.2"/>';
  if(e.id==='water')return '<path class="weapon-aura-particle" d="M'+left+' '+y+'q9 13 0 20q-9-7 0-20Z" fill="'+t.b+'"/>';
  if(e.id==='dark')return '<path class="weapon-aura-particle" d="M'+left+' '+y+'l6-10 6 10-6 10z" fill="'+t.a+'" opacity=".85"/>';
  if(e.id==='light')return '<path class="weapon-aura-particle" d="M'+left+' '+y+'l3-9 3 9 9 3-9 3-3 9-3-9-9-3z" fill="'+t.b+'"/>';
  return '<circle class="weapon-aura-particle" cx="'+left+'" cy="'+y+'" r="5" fill="'+t.a+'" opacity=".9"/>';
 }).join('');
 return '<div class="weapon-aura-overlay" aria-hidden="true" style="--aura-primary:'+base.a+';--aura-secondary:'+other.a+'">'+
 '<svg viewBox="0 0 240 340" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">'+
 '<defs><linearGradient id="weaponAuraGradient126" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+base.a+'"/><stop offset=".52" stop-color="'+other.a+'"/><stop offset="1" stop-color="'+(full?'#ffffff':base.b)+'"/></linearGradient></defs>'+
 '<ellipse cx="120" cy="167" rx="35" ry="121" fill="'+base.a+'" opacity=".11"/>'+
 rings+crown+sparks+attrSpecial+'</svg></div>';
}
function update(container,elements,rank){
 if(!container)return;
 const markup=renderFx(elements,rank);
 // Only change this local aura layer; no absolute effect may be attached to stage.
 container.innerHTML=markup;
}
window.FORGE_ELEMENT_FX_V126={update,renderFx};
})();
