/* Forge v1.24 asset renderer: 30 independent RGBA cutouts, SVG fallback until images are installed. */
(function(){
'use strict';
const NAMES=['낡은 단검','쓸만한 단검','무딘 소검','청동 소검','철제 소검','강철 장검','정련 장검','날선 장검','병사의 검','기사의 검','전사의 대검','강철 메이스','왕실 메이스','은빛 세이버','마력이 깃든 검','룬검','고대의 장검','비전검','미스릴 검','정령검','영웅의 검','룬 대검','용사의 검','용비늘검','용혈검','황혼의 마검','신화의 성검','별무리 성검','태고의 신검','창세검'];
const safe=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const indexOfForm=w=>Math.max(0,Math.min(29,Number(w?.form)||0));
const srcFor=w=>'./assets/weapons/weapon_'+String(indexOfForm(w)+1).padStart(2,'0')+'.webp?v=1.24.0';
function render(w,elements,trans,svgFallback){
 if(!w)return svgFallback;
 const idx=indexOfForm(w),src=srcFor(w);
 const colors=(elements||[]).slice(0,7);
 const accent=colors.length===7?'#fff2bd':colors[0]?.color||'#e8caa7';
 const effect=colors.length?'<span class="forge-image-attribute" aria-hidden="true">'+colors.map(x=>safe(x.icon||'✦')).join('')+'</span>':'';
 return '<div class="forge-cutout-frame" style="--blade-accent:'+accent+'">'+
 '<img class="forge-cutout-img" src="'+src+'" alt="'+safe(NAMES[idx])+'" decoding="async" draggable="false" onload="this.closest(&quot;.forge-cutout-frame&quot;).classList.add(&quot;has-cutout&quot;)" onerror="this.closest(&quot;.forge-cutout-frame&quot;).classList.add(&quot;cutout-missing&quot;)">'+
 '<div class="forge-cutout-fallback">'+svgFallback+'</div>'+effect+
 (trans?'<span class="forge-cutout-transcend">초월 '+trans+'</span>':'')+
 '</div>';
}
function thumb(w,svgFallback){
 if(!w)return svgFallback;
 return '<span class="forge-cutout-thumb">'+
 '<img src="'+srcFor(w)+'" alt="" loading="lazy" decoding="async" draggable="false" onload="this.parentNode.classList.add(&quot;has-cutout&quot;)" onerror="this.parentNode.classList.add(&quot;cutout-missing&quot;)">'+
 '<span class="forge-cutout-thumb-fallback">'+svgFallback+'</span></span>';
}
window.FORGE_CUTOUT_V122={render,thumb,NAMES,srcFor};
})();