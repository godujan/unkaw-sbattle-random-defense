/* v1.18 elemental blade concepts: visual-only, preserves original game mechanics. */
(function(){
'use strict';
var themes={
flame:{n:'화염',names:['용암열도','홍염곡도','화산대검','불사조검'],a:'#ff8638',b:'#ffe59a',c:'#64251b'},
water:{n:'물',names:['파도세검','심해검','빙류검','해신검'],a:'#4dc6ff',b:'#e3fcff',c:'#135b89'},
fire:{n:'불',names:['폭염검','홍련세이버','폭발검','태양염검'],a:'#ff4666',b:'#ffce79',c:'#802146'},
lightning:{n:'번개',names:['전광검','뇌격검','폭뢰검','천둥왕검'],a:'#ffdc61',b:'#fffcd7',c:'#85713c'},
wood:{n:'나무',names:['넝쿨검','숲의 장검','세계수검','정령목검'],a:'#86e778',b:'#edffba',c:'#326a42'},
light:{n:'빛',names:['성광검','심판검','천광검','천사의 성검'],a:'#ffdfa0',b:'#fffefa',c:'#8c7652'},
dark:{n:'어둠',names:['심연검','저주마검','흑월검','멸망의 마검'],a:'#ae75fb',b:'#ead4ff',c:'#39205d'}
};
function safe(x){return String(x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function bladeShape(id,form){
 var g=1+(form%8)*.095,half=({flame:37,water:22,fire:27,lightning:26,wood:32,light:28,dark:35}[id]||28)*g,L=150-half,R=150+half;
 if(id==='water')return 'M150 15 Q'+(R+10)+' 65 '+R+' 90 Q'+(R-12)+' 116 '+(R+8)+' 145 Q'+(R+11)+' 181 150 225 Q'+(L-11)+' 181 '+(L-8)+' 145 Q'+(L+12)+' 116 '+L+' 90 Q'+(L-10)+' 65 150 15Z';
 if(id==='light')return 'M150 13 L'+R+' 81 L'+R+' 188 Q'+(R-5)+' 209 150 225 Q'+(L+5)+' 209 '+L+' 188 L'+L+' 81Z';
 if(id==='lightning')return 'M150 9L'+(R+12)+' 84L'+(R-5)+' 112L'+(R+11)+' 134L'+(R-4)+' 192L150 225L'+(L+4)+' 192L'+(L-11)+' 134L'+(L+5)+' 112L'+(L-12)+' 84Z';
 if(id==='wood')return 'M150 19Q'+(R+8)+' 39 '+(R+11)+' 88L'+(R-7)+' 118Q'+(R+18)+' 149 '+(R+2)+' 171L150 228L'+(L-2)+' 171Q'+(L-18)+' 149 '+(L+7)+' 118L'+(L-11)+' 88Q'+(L-8)+' 39 150 19Z';
 if(id==='fire')return 'M150 12Q'+(R+12)+' 68 '+(R-5)+' 97L'+(R+14)+' 132Q'+(R+13)+' 181 150 226Q'+(L-13)+' 181 '+(L-14)+' 132L'+(L+5)+' 97Q'+(L-12)+' 68 150 12Z';
 if(id==='dark')return 'M150 15L'+(R+8)+' 80L'+(R-12)+' 113L'+(R+9)+' 139L'+(R-2)+' 188L150 228L'+(L+2)+' 188L'+(L-9)+' 139L'+(L+12)+' 113L'+(L-8)+' 80Z';
 return 'M150 20L'+(R+11)+' 83L'+(R-6)+' 117L'+(R+16)+' 150L'+(R-7)+' 195L150 228L'+(L+7)+' 195L'+(L-16)+' 150L'+(L+6)+' 117L'+(L-11)+' 83Z';
}
function etch(id,a){
 var p={
 flame:'M150 46l-14 48 16-12-8 41 18-14-12 60 20-42',
 water:'M137 62q24 12 0 28t0 29t0 32t0 25 M163 56q-17 21 1 35t0 30t0 32',
 fire:'M150 56q-22 45 0 65q18 19 0 51q33-34 25-62q-9-26-25-54',
 lightning:'M164 45l-19 46h19l-27 50h22l-14 55',
 wood:'M150 47q-28 47-4 94q24 30 0 60 M148 105q-29-30-34-15 M152 153q30-31 35-22',
 light:'M150 50V190M137 84h26M134 117h32M142 157h16',
 dark:'M150 50l-13 28 24 23-26 27 26 29-16 27 M139 107h22'
 }[id];
 return '<path d="'+p+'" stroke="'+a+'" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';
}
function crossguard(id,form,a){
 var span=35+Math.floor(form/5)*5,L=150-span,R=150+span;
 if(id==='wood')return '<path d="M'+L+' 243q-25-24-15-36q29 14 45 31M'+R+' 243q25-24 15-36q-29 14-45 31" fill="none" stroke="'+a+'" stroke-width="9"/>';
 if(id==='lightning')return '<path d="M'+L+' 242l-18-21 15 4-9-21 36 34M'+R+' 242l18-21-15 4 9-21-36 34Z" fill="'+a+'"/>';
 if(id==='light')return '<path d="M'+L+' 241Q'+(L-23)+' 208 '+(L-10)+' 214L150 234L'+(R+10)+' 214Q'+(R+23)+' 208 '+R+' 241Z" fill="'+a+'" opacity=".86"/>';
 if(id==='dark')return '<path d="M'+L+' 242l-14-32 27 19 23 5 23-5 27-19-14 32Z" fill="'+a+'"/>';
 if(id==='water')return '<path d="M'+L+' 241Q'+(L-21)+' 225 '+(L-4)+' 215Q130 248 150 235Q170 248 '+(R+4)+' 215Q'+(R+21)+' 225 '+R+' 241Z" fill="'+a+'" opacity=".88"/>';
 if(id==='flame')return '<path d="M'+L+' 243Q'+(L-20)+' 214 '+(L-8)+' 201Q'+(L-2)+' 221 150 235Q'+(R+2)+' 221 '+(R+8)+' 201Q'+(R+20)+' 214 '+R+' 243Z" fill="'+a+'"/>';
 return '<path d="M'+L+' 242L'+(L-14)+' 225L'+(L-7)+' 213L150 233L'+(R+7)+' 213L'+(R+14)+' 225L'+R+' 242Z" fill="'+a+'"/>';
}
function svg(o){
 var id=themes[o.id]?o.id:'light',t=themes[id],form=Math.max(0,Math.min(29,+o.form||0)),lv=+o.lv||0,group=Math.min(3,Math.floor(form/8)),count=Math.min(7,+o.count||1),tr=Math.min(8,+o.trans||0);
 var token='g'+String(o.key||0).replace(/[^a-z0-9]/gi,'')+(o.small?'s':'m');
 var accent=count===7?'#fff4c3':t.a;
 var colors=Array.isArray(o.colors)?o.colors:[];
 var secondary=colors[1]||t.b;
 var ring=count>1?'<circle cx="150" cy="148" r="112" fill="none" stroke="'+secondary+'" stroke-width="'+(count>4?7:4)+'" stroke-dasharray="'+(count===7?'3 11':'40 21')+'" opacity=".7" class="concept-orbit"/>':'';
 var transcend=tr?'<circle cx="150" cy="148" r="'+(120+tr)+'" fill="none" stroke="'+t.b+'" stroke-dasharray="8 15" stroke-width="2.3"/>':'';
 var r='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 348" role="img" aria-label="'+safe(t.n+' '+t.names[group]+' +'+lv)+'"><defs>'+
 '<linearGradient id="'+token+'b" x1="0" x2="1" y1="0" y2="0"><stop stop-color="'+t.c+'"/><stop offset=".23" stop-color="'+t.a+'"/><stop offset=".5" stop-color="'+t.b+'"/><stop offset=".76" stop-color="'+secondary+'"/><stop offset="1" stop-color="'+t.c+'"/></linearGradient>'+
 '<linearGradient id="'+token+'h" x1="0" x2="1"><stop stop-color="#1c1a26"/><stop offset=".5" stop-color="#9c806a"/><stop offset="1" stop-color="#191824"/></linearGradient></defs>'+
 ring+transcend+'<g><path d="'+bladeShape(id,form)+'" fill="url(#'+token+'b)" stroke="'+accent+'" stroke-width="'+(2+Math.floor(form/12))+'" stroke-linejoin="round"/>'+
 '<path d="M150 27V218" fill="none" stroke="#fffef4" stroke-width="'+(1.4+form/18)+'" opacity=".83"/>'+
 etch(id,t.b)+
 '<rect x="139" y="239" width="22" height="79" rx="5" fill="url(#'+token+'h)" stroke="'+accent+'" stroke-width="3"/>'+
 '<path d="M141 248l18 10-18 9 18 9-18 9 18 9-18 9" stroke="'+t.a+'" stroke-width="3" fill="none"/>'+
 crossguard(id,form,t.a)+
 '<path d="M115 242Q150 232 185 242L180 252Q150 246 120 252Z" fill="#e3d2ac" stroke="'+t.a+'" stroke-width="2.8"/>'+
 '<circle cx="150" cy="243" r="'+(6+Math.floor(form/10))+'" fill="'+secondary+'" stroke="#fff7e8" stroke-width="2"/>'+
 '<path d="M130 316h40l-4 13q-16 15-32 0z" fill="'+t.c+'" stroke="'+t.b+'" stroke-width="3"/></g>';
 if(form>=10)r+='<path d="M120 87l-9-12m69 12l9-12" stroke="'+t.b+'" stroke-width="2" opacity=".85"/>';
 if(form>=20)r+='<path d="M150 42l7 17 18 6-18 6-7 18-7-18-18-6 18-6z" fill="'+t.b+'" opacity=".35"/>';
 if(!o.small){for(var i=0;i<Math.min(9,3+count+tr);i++){var a=i*2.39996,x=150+Math.cos(a)*(72+i%3*8),y=145+Math.sin(a)*(97+i%3*7);r+='<circle class="concept-spark" cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(1.5+i%3)+'" fill="'+t.a+'" style="animation-delay:'+(i*.2)+'s"/>';}}
 return r+'</svg>';
}
function render(w,elements,trans){
 if(!w||!elements||!elements.length)return '';
 var e=elements[0],t=themes[e.id]||themes.light,form=Math.max(0,Math.min(29,+w.form||0)),group=Math.min(3,Math.floor(form/8)),count=elements.length;
 return '<div class="sword-concept-render '+(count===7?'concept-spectrum ':'')+(trans?'concept-transcend':'')+'" style="--concept-accent:'+(count===7?'#fff5bb':t.a)+'">'+
 svg({id:e.id,key:w.id,form:form,lv:w.lv,count:count,colors:elements.map(function(x){return x.color}),trans:trans})+
 (trans?'<span class="concept-transcend-label">✦ 초월 '+trans+'</span>':'')+
 '<span class="concept-nameplate">'+safe(t.names[group])+'</span></div>';
}
function thumb(w){
 if(!w||!w.elementId)return '';
 return svg({id:w.elementId,key:w.id,form:w.form,lv:w.lv,count:w.elementCount,colors:w.colors||[w.color],small:true,trans:w.lv>=35&&w.elementCount===7?Math.min(8,Math.floor((w.lv-30)/5)):0});
}
window.FORGE_SWORD_ART={THEMES:themes,render:render,thumb:thumb};
})();