(function(){
  var tab=document.getElementById('tab-station');if(!tab)return;
  var $=function(id){return document.getElementById(id)};
  var CHEV='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var GROUPS=[
    ['개통까지',['schedule','progress-log','timeline','cases','specs']],
['출퇴근',['gangnam','bus-now']],
    ['주변에서 바뀌는 것',['around','st-near','gcgosi']],
    ['모아 둔 자료',['cafe-station-card','gcblog','photos','refs']],
    ['시세와 청약',['housing']]];

  if($('news')&&$('next'))tab.insertBefore($('news'),$('next'));
  if($('next')&&$('progress')){var side=document.createElement('div');side.className='st-side';tab.insertBefore(side,$('next'));['next','progress'].forEach(function(id){var w=document.createElement('div');w.className='st-w';w.appendChild($(id));side.appendChild(w)})}



  var lib=document.createElement('div'),nav=document.createElement('nav'),lb=document.createElement('div'),PC=window.matchMedia('(min-width:960px)'),cur='';
  lib.className='lib';nav.className='lib-n';nav.setAttribute('aria-label','자료 목차');lb.className='lib-b';lib.appendChild(nav);lib.appendChild(lb);tab.appendChild(lib);
  GROUPS.forEach(function(g){var s=document.createElement('section'),r=document.createElement('div'),h=document.createElement('h2');s.className='grp';h.textContent=g[0];r.className='rows';s.appendChild(h);s.appendChild(r);
    g[1].forEach(function(id){var d=$(id);if(!d)return;var t=d.querySelector('summary h2');if(t){var n=document.createElement('h3');n.innerHTML=t.innerHTML;t.parentNode.replaceChild(n,t)}r.appendChild(d)});
    if(r.children.length)lb.appendChild(s)});
  function pick(id,go){var f=$(id);if(!f)return;cur=id;[].forEach.call(lb.querySelectorAll('details.fold'),function(d){d.classList.toggle('cur',d===f)});
    [].forEach.call(nav.querySelectorAll('button'),function(b){if(b.dataset.id===id)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
    if(!PC.matches)return;[].forEach.call(lb.querySelectorAll('details.fold[open]'),function(d){if(d!==f)d.open=false});f.open=true;
    if(go){var y=window.scrollY+lib.getBoundingClientRect().top-document.querySelector('.tabs').offsetHeight-12;if(window.scrollY>y)window.scrollTo({top:y,behavior:'instant'})}}
  lb.addEventListener('toggle',function(e){var f=e.target;if(f.open&&f.id!==cur&&f.classList.contains('fold'))pick(f.id)},true);
  lb.addEventListener('click',function(e){if(PC.matches&&e.target.closest('.fold>summary'))e.preventDefault()});
  nav.addEventListener('click',function(e){var b=e.target.closest('button');if(b)pick(b.dataset.id,true)});
  PC.addEventListener('change',function(){if(PC.matches)pick(cur||'schedule')});
  document.addEventListener('DOMContentLoaded',function(){
    GROUPS.forEach(function(g){var L=g[1].map($).filter(function(f){return f&&!f.hidden});if(!L.length)return;
      var h=document.createElement('p'),u=document.createElement('ul');h.textContent=g[0];nav.appendChild(h);nav.appendChild(u);
      L.forEach(function(f){var li=document.createElement('li'),b=document.createElement(f.tagName==='A'?'a':'button');b.textContent=f.querySelector('h3').textContent;if(f.tagName==='A'){b.href=f.getAttribute('href');b.onclick=f.onclick}else{b.type='button';b.dataset.id=f.id}li.appendChild(b);u.appendChild(li)})});
    var o=lb.querySelector('details.fold[open]');if(o||PC.matches)pick(o?o.id:'schedule');
    if(window.ResizeObserver)[nav,document.querySelector('.cafe-side'),$('next'),$('progress')].forEach(function(x){if(x)new ResizeObserver(function(){x.style.setProperty('--h',x.offsetHeight+'px')}).observe(x)})});

  (function(){var Y=new Date().getFullYear();[].forEach.call(document.querySelectorAll('#news .f-date'),function(f){var w=document.createTreeWalker(f,4),t=w.nextNode(),h='';if(!t)return;
    var m=/^(2\d)\. (\d+)(\. ?\d+)?/.exec(f.textContent);if(!m)return;var y=2000+ +m[1];while(t&&h.length<m[1].length+2){h+=t.nodeValue;if(h.length<=m[1].length+2)t.nodeValue='';else t.nodeValue=h.slice(m[1].length+2);t=w.nextNode()}
    if(!m[3])f.insertAdjacentText('beforeend','월');if(y!==Y)f.insertAdjacentText('afterbegin',y+'. ')})})();

  (function(){var K='gw-news',old=null,now={},op=0,today=new Date(Date.now()+324e5).toISOString().slice(0,10);
    try{old=JSON.parse(localStorage.getItem(K)||'null')}catch(e){}
    [].forEach.call(document.querySelectorAll('#news .feed>li'),function(li,i){var d=li.querySelector('.f-date'),b=li.querySelector('b'),p=li.querySelector('p');if(!d||!b||!p)return;
      var k=b.textContent.trim(),t=old?(old[k]||today):(i<2?today:'-'),x=document.createElement('details'),s=document.createElement('summary');now[k]=t;
      x.className='n-i'+(t===today&&old?' fresh':'');x.open=t===today&&(!PC.matches||op++<3);s.appendChild(d);s.appendChild(b);s.insertAdjacentHTML('beforeend',CHEV);x.appendChild(s);x.appendChild(p);li.textContent='';li.appendChild(x)});
    try{localStorage.setItem(K,JSON.stringify(now))}catch(e){}})();

  tab.addEventListener('toggle',function(e){var d=e.target,s=d.querySelector('summary');if(!PC.matches||d.open||!d.classList.contains('more'))return;var r=s.getBoundingClientRect();if(r.top<70||r.bottom>window.innerHeight-20)s.scrollIntoView({block:'center'})},true);

  (function(){var n=document.querySelector('#progress .prow-top .num'),m=document.querySelector('#progress .sec-meta'),v=n&&parseFloat(n.textContent);if(!v)return;
    $('hero-pct').textContent=n.textContent;$('hero-fill').style.width=v+'%';var a=m&&/(\d+월 말)/.exec(m.textContent);if(a)$('hero-asof').textContent=a[1]})();

  (function(){var L=[],e=$('pace'),h=$('hero-asof'),g=/건축\s*[\d.]+%\s*(\d+)월/.exec(($('parts')||{}).textContent||''),f=function(x){return (Math.round(x*10)/10).toFixed(1)};
    [].forEach.call(document.querySelectorAll('#progress-log .tbl tbody tr'),function(r){var d=/(20\d\d)\. (\d+)월 말/.exec(r.cells[0].textContent);if(d&&/^통합/.test(r.cells[2].textContent))L.push([d[1]*12+ +d[2],parseFloat(r.cells[1].textContent)])});
    L.sort(function(a,b){return a[0]-b[0]});var n=L.length,z=L[n-1];if(n<4||!z[1])return;
    var D=[1,2,3].map(function(i){return (L[n-i][1]-L[n-i-1][1])/(L[n-i][0]-L[n-i-1][0])}),lo=f(Math.min.apply(0,D)),hi=f(Math.max.apply(0,D)),left=g?2027*12+ +g[1]-z[0]:0;
    if(h&&L[n-1][0]-L[n-2][0]===1&&D[0]>0&&h.textContent.indexOf((z[0]-1)%12+1+'월')===0)h.insertAdjacentHTML('beforeend',' · <nobr>한 달 새 +'+f(D[0])+'%p</nobr>');
    if(e&&left>0)e.textContent='통합 공정률은 최근 석 달 동안 한 달에 '+(lo===hi?'약 '+lo:lo+'~'+hi)+'%p씩 올랐는데, 건축공사 기한인 '+g[1]+'월까지 끝내려면 한 달에 약 '+Math.round((100-z[1])/left)+'%p씩 올라야 해요.'})();

  (function(){var b=document.querySelector('#progress-log .tbl tbody');if(b)[].slice.call(b.rows).reverse().forEach(function(r){b.appendChild(r)})})();

  (function(){var Q='"\'“”‘’',IN='[^\\s()\\[\\]'+Q,TAIL='(?:[가-힣]{1,6}(?![가-힣])|[.,:;…]+)',END='(?:[)\\]'+Q+']'+TAIL+'?)?',N='\\d+(?:[.,]\\d+)*',
      RX=new RegExp(['[(\\['+Q+']?(?:'+[
          '20\\d\\d\\. ?\\d{1,2}\\. ?\\d{1,2}(?:\\.(?!\\d))?(?: (?:확인|기준|조회)(?![가-힣]))?',
          '\\d{1,2}월 (?:\\d{1,2}(?:[~·]\\d{1,2})?일|말|초|중순)',
          '20\\d\\d년 (?:\\d{1,2}월(?! \\d)(?: (?:말|초|중순))?|\\d분기|[상하]반기|말|초)',
          '(?:약 )?'+N+'[조억만](?:~'+N+'[조억만])?(?: '+N+'[억만천]?)?(?: 원)?',
          '약 '+N+'(?:%p?)?'].join('|')+')(?:~(?=\\S))?'+END,
        '[(\\['+Q+']'+IN+']{1,11}[)\\]'+Q+']'+TAIL+'?',
        '[(\\[“‘]'+IN+'·~/]{1,10}·?',
        IN+'·~/]{1,8}[)\\]'+Q+'](?:'+TAIL+'|\\u00a0·)',
        N+'%(?:p|[가-힣]{1,3}(?![가-힣])|[,.])?'+END,
        '\\d+(?:[.,]\\d+)+[㎡억만원건곳명]{0,2}'+END,
        '#\\d+','[가-힣A-Za-z]{0,4}\\d+(?:-\\d+)+[가-힣]{0,4}'+END,'[가-힣]{1,6}\\.{2,}','[A-Z]{2,5}-[A-Z0-9]{1,3}(?![A-Za-z0-9])','제?\\d{4}-\\d{2,5}호?',
        '[가-힣A-Za-z0-9]{1,6}·(?=\\S)','[가-힣]{1,6}~(?=\\S)'].join('|'),'g'),
      OQ=new RegExp('(^|[\\s(·,])(["\']'+IN+'·~/]{1,10})','g'),
      HAS=/[(\['"“‘%]|\d[.,] ?\d|#\d|\.\.|[A-Z\d]-[A-Z\d]|\d[월년조억만] |약 \d|\S·\S|[가-힣]~\S/;
    function glue(n){var p=n.parentNode,t=n.nodeValue,dot=/\S ·(?=\s|$)/.test(t)||(/^\s·\s/.test(t)&&n.previousSibling),has=t.length>3&&HAS.test(t);
      if(!p||p.tagName==='NOBR'||!(dot||has)||p.namespaceURI!=='http://www.w3.org/1999/xhtml'||/^(SCRIPT|STYLE|TEXTAREA|OPTION|TITLE)$/.test(p.tagName))return;
      var c=getComputedStyle(p);if(/flex|grid|box/.test(c.display)||/nowrap|pre/.test(c.whiteSpace))return;
      if(dot){t=t.replace(/(\S) ·(?=\s|$)/g,'$1\u00a0·');if(n.previousSibling)t=t.replace(/^\s·(?=\s)/,'\u00a0·');n.nodeValue=t}
      if(!has)return;
      var m=[],x;RX.lastIndex=0;while(x=RX.exec(t))m.push([x.index,x.index+x[0].length]);OQ.lastIndex=0;while(x=OQ.exec(t)){var a=x.index+x[1].length;m.push([a,a+x[2].length])}
      if(!m.length)return;m.sort(function(a,b){return a[0]-b[0]||b[1]-a[1]});
      var f=document.createDocumentFragment(),at=0;m.forEach(function(r){if(r[0]<at)return;if(r[0]>at)f.appendChild(document.createTextNode(t.slice(at,r[0])));var s=document.createElement('nobr');s.textContent=t.slice(r[0],r[1]);f.appendChild(s);at=r[1]});
      if(at<t.length)f.appendChild(document.createTextNode(t.slice(at)));p.replaceChild(f,n)}
    function walk(r){if(r.nodeType===3){glue(r);return}if(r.nodeType!==1||r.tagName==='NOBR')return;var w=document.createTreeWalker(r,4),a=[],n;while(n=w.nextNode())a.push(n);a.forEach(glue)}
    function watch(b){walk(b);new MutationObserver(function(q){q.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.isConnected)walk(n)})})}).observe(b,{childList:true,subtree:true})}
    window.addEventListener('load',function(){watch(document.body)});
})();

  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]'),t=a&&a.getAttribute('href').length>1&&$(a.getAttribute('href').slice(1));for(;t;t=t.parentElement)if(t.tagName==='DETAILS'){t.open=true;if(t.classList.contains('fold')&&lb.contains(t))pick(t.id)}},true);
})();
