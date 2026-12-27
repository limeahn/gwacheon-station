(function(){
  if(window.__irosUI)return;window.__irosUI=1;
  function load(cb){if(window.DEV_IROS)return cb();var s=document.createElement('script');s.src='data/iros-data.js';s.onload=cb;document.body.appendChild(s)}
  function e(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function sum(a,i,j){var t=0;for(var k=i;k<j;k++)t+=a[k]||0;return t}
  function pct(a,b){if(!b)return '';var p=Math.round((a-b)/b*100);return (p>=0?'+':'')+p+'%'}
  function chart(series,opt){
    var W=400,H=170,n=series[0].v.length,all=[];series.forEach(function(s){all=all.concat(s.v)});
    var mx=Math.max.apply(null,all),mn=opt.min!=null?opt.min:0;mx=Math.ceil(mx/opt.step)*opt.step;mn=Math.floor(mn/opt.step)*opt.step;
    var X=function(i){return 40+i*(W-54)/(n-1)},Y=function(v){return 140-(v-mn)/((mx-mn)||1)*120};
    var g='';for(var v=mn;v<=mx+1e-9;v+=opt.step){g+='<line x1="40" x2="'+(W-14)+'" y1="'+Y(v).toFixed(1)+'" y2="'+Y(v).toFixed(1)+'" stroke="var(--line)"/><text x="34" y="'+(Y(v)+4).toFixed(1)+'" text-anchor="end">'+opt.fmt(v)+'</text>'}
    opt.m.forEach(function(m,i){var j=opt.m.findIndex(function(x){return /-01$/.test(x)});if(/-01$/.test(m)||(i===0&&j>3))g+='<text x="'+X(i).toFixed(1)+'" y="162" text-anchor="'+(i===0?'start':'middle')+'">'+(i===0?m.slice(2).replace('-','.'):m.slice(0,4))+'</text>'});
    var ln='';series.forEach(function(s){var p=s.v.map(function(v,i){return X(i).toFixed(1)+','+Y(v).toFixed(1)}).join(' ');
      ln+='<polyline points="'+p+'" fill="none" stroke="'+s.c+'" stroke-width="2.2" stroke-linejoin="round"'+(s.dash?' stroke-dasharray="5 4"':'')+'/><circle cx="'+X(n-1).toFixed(1)+'" cy="'+Y(s.v[n-1]).toFixed(1)+'" r="4" fill="'+s.c+'" stroke="var(--ink)" stroke-width="1.2"/>'});
    return '<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+e(opt.label)+'"><g font-size="13" fill="var(--muted)" font-family="Sora, sans-serif">'+g+'</g>'+ln+'</svg>'}
  function lg(items){return '<p class="ir-lg">'+items.map(function(x){return '<span><i style="background:'+x.c+(x.dash?';opacity:.7':'')+'"></i>'+e(x.t)+'</span>'}).join('')+'</p>'}
  function render(){
    var D=window.DEV_IROS,box=document.getElementById('housing-body');if(!D||!box)return false;
    if(!box.children.length)return false;if(document.getElementById('hz-iros'))return true;
    var n=D.m.length,L=n-1,mo=function(i){return +D.m[i].slice(5)+'월'},eok=function(v){return v.toFixed(1)+'억'};
    var wr=Math.round(D.wo[L]/(D.je[L]+D.wo[L])*100),wr0=Math.round(D.wo[L-12]/(D.je[L-12]+D.wo[L-12])*100);
    var s12=sum(D.sale,n-12,n),s0=sum(D.sale,0,n-12),a12=sum(D.fs,n-12,n)+sum(D.vs,n-12,n),a0=sum(D.fs,0,n-12)+sum(D.vs,0,n-12);
    var h='<div class="hz-sec" id="hz-iros"><h3>전월세·등기 흐름 <small>'+e(D.m[L].replace('-','.'))+' 기준 · 과천시</small></h3>'+
      '<div class="hz-kpi"><div><span>'+mo(L)+' 확정일자</span><b>'+D.jd[L].toLocaleString()+'건</b><span>1년 전 '+D.jd[L-12].toLocaleString()+'건 ('+pct(D.jd[L],D.jd[L-12])+')</span></div>'+
      '<div><span>전세 평균 보증금</span><b>'+eok(D.dep[L])+'</b><span>1년 전 '+eok(D.dep[L-12])+'</span></div>'+
      '<div><span>월세 비중</span><b>'+wr+'%</b><span>1년 전 '+wr0+'%</span></div></div>'+
      '<div class="ir-g"><div><h4 class="ir-h">전세·월세 확정일자 건수 <small>월별</small></h4>'+
      chart([{v:D.je,c:'var(--ink)'},{v:D.wo,c:'var(--accent)'}],{m:D.m,step:200,fmt:function(v){return v},label:'과천 전세·월세 확정일자 건수 월별, 최근 전세 '+D.je[L]+'건 월세 '+D.wo[L]+'건'})+
      lg([{c:'var(--ink)',t:'전세'},{c:'var(--accent)',t:'월세(보증부 포함)'}])+
      '</div><div><h4 class="ir-h">전세 평균 보증금 <small>확정일자 받은 전세 계약 기준</small></h4>'+
      chart([{v:D.dep,c:'var(--ink)'}],{m:D.m,min:Math.min.apply(null,D.dep),step:.5,fmt:function(v){return v.toFixed(1)+'억'},label:'과천 전세 평균 보증금 월별, 최근 '+eok(D.dep[L])})+'</div></div>'+
      '<ul class="ir-ls"><li><b>매매 소유권이전 신청</b> 최근 12개월 '+s12.toLocaleString()+'건 <small>(그 전 12개월 '+s0.toLocaleString()+'건, '+pct(s12,s0)+') · '+mo(L)+' '+D.sale[L]+'건</small></li>'+
      '<li><b>경매개시 등기(강제+임의)</b> 최근 12개월 '+a12+'건 <small>(그 전 12개월 '+a0+'건) · '+mo(L)+' '+(D.fs[L]+D.vs[L])+'건</small></li></ul>'+
      '<p class="muted" style="font-size:11.5px;margin-top:6px">확정일자는 임대차 계약서에 날짜 도장을 받은 건수라 실제 계약보다 조금 적을 수 있어요. 매매 신청은 토지·건물·집합건물을 모두 센 숫자예요. 출처: '+e(D.src)+' ('+e(D.upd)+' 조회)</p></div>';
    var pop=box.querySelector('.hz-pop');if(pop)pop.insertAdjacentHTML('beforebegin',h);else box.insertAdjacentHTML('beforeend',h);
    var pk=document.getElementById('housing-peek');if(pk&&pk.textContent.indexOf('전월세')<0)pk.textContent=pk.textContent+' · 전월세 흐름';
    return true}
  var st=document.createElement('style');st.textContent='#hz-iros .ir-h{font-size:13px;font-weight:600;margin:16px 0 4px}#hz-iros .ir-h small{font-weight:400;color:var(--muted);margin-left:4px}#hz-iros svg{width:100%;max-width:560px;height:auto;display:block}#hz-iros .ir-lg{display:flex;gap:14px;font-size:12px;color:var(--muted);margin:2px 0 0}#hz-iros .ir-lg i{display:inline-block;width:14px;height:3px;border-radius:2px;vertical-align:middle;margin-right:5px}#hz-iros .ir-g{display:grid;gap:4px 28px}@media(min-width:760px){#hz-iros .ir-g{grid-template-columns:1fr 1fr}}#hz-iros .ir-ls{list-style:none;padding:0;margin:14px 0 0;display:grid;gap:6px;font-size:13px}#hz-iros .ir-ls small{color:var(--muted)}';
  document.head.appendChild(st);
  load(function(){var t=0;(function go(){if(render()||++t>40)return;setTimeout(go,250)})()});
})();
