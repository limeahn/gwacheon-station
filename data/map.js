window.__dmInit=function(){
  var el=document.getElementById('dm-map');if(!el||!window.L||window.__dmMap)return;
  var stage=document.getElementById('dm-stage'),pop=document.getElementById('dm-pop'),box=document.getElementById('dm-lists'),chips=document.getElementById('dm-chips');
  var C={ing:'#c2560a',plan:'#2f62d8',sale:'#8b3fd9',life:'#1f9a62'},NM={ing:'공사 중',plan:'계획·예정',sale:'분양·청약',life:'운영 중'};
  var S=window.DEV_SITES||[];
  var esc=function(x){return String(x==null?'':x).replace(/[&<>"]/g,function(m){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]})};
  var PRE={ing:'공',plan:'계',sale:'분',life:'생'},CATS=['ing','plan','sale','life'],O=[37.41245,126.97955];
  function km(p,o){o=o||O;var dy=(p.lat-o[0])*111.0,dx=(p.lng-o[1])*88.4;return Math.sqrt(dx*dx+dy*dy)}
  var WK=window.DEV_WALK||{},TR=(window.DEV_TRADE||{}).apts||[];function eok(p){var v=p/10000;return (Math.round(v*10)/10).toString().replace(/\.0$/,'')+'억'}function trB(id){var a=TR.filter(function(t){return t.b&&t.b===id})[0];if(!a)return '';return '<div class="dm-tr"><b>최근 매매 실거래</b>'+a.r.slice(0,3).map(function(t){return '<span>'+t.d.slice(2)+' · 전용 '+Math.round(t.a)+'㎡ '+t.f+'층 · <b>'+eok(t.p)+'</b>'+(t.c?' <em>해제</em>':'')+'</span>'}).join('')+(a.j84?'<span>전세(전용 84㎡, 최근 신규) '+a.j84.d.slice(2)+' · <b>'+eok(a.j84.p)+'</b>'+(a.jm84?' · 최근 6개월 중간값 '+eok(a.jm84):'')+'</span>':'')+'<small>국토교통부 실거래가 · '+esc(window.DEV_TRADE.upd)+' 조회</small></div>'}TR.forEach(function(t){if(!t.s)return;var p=S.filter(function(x){return x.id===t.s})[0];if(!p||!t.r.length)return;p.k=p.k||[];var r=t.r.filter(function(z){return !z.c})[0]||t.r[0];p.k.push(['실거래가',t.n+' 최근 '+r.d+' 전용 '+Math.round(r.a)+'㎡ '+eok(r.p)+' (최근 12개월 '+t.cnt12+'건 · 국토부 실거래가 '+window.DEV_TRADE.upd+' 조회)'])});var ord=[],by={},wkOn=false,nwOn=false;
  CATS.forEach(function(c){var num=0;S.filter(function(p){return p.st===c}).map(function(p){p.km=WK[p.id]?WK[p.id][0]/1000:km(p)*1.3;return p}).sort(function(a,b){return a.km-b.km}).forEach(function(p){p.n=p.id==='station'?'4':PRE[c]+(++num);p._wk=window.gwWk(p);by[p.id]=p;ord.push(p)})});
  var ALL=[[37.4040,126.9640],[37.4710,127.0390]],BIG=[[37.3000,126.8750],[37.5450,127.1500]];
  var map=L.map(el,{zoomControl:false,attributionControl:true,minZoom:11,maxZoom:18,maxBounds:BIG,maxBoundsViscosity:1,zoomSnap:1,tap:false});window.__dmMap=map;L.control.zoom({position:'bottomright',zoomInTitle:'확대',zoomOutTitle:'축소'}).addTo(map);
  [['wiryeStn',590],['wirye',595]].forEach(function(q){map.createPane(q[0]);map.getPane(q[0]).style.zIndex=q[1]});
  L.DomEvent.disableClickPropagation(pop);L.DomEvent.disableScrollPropagation(pop);
  var osm=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>'});
  var VB={},AS=null;function vb(z,x,y){var k=z<13?z+'-'+x+'-'+y:z+'-'+(x>>1)+'-'+(y>>1);if(!VB[k])VB[k]=fetch('vt/t-'+k+'.json').then(function(r){return r.ok?r.json():{}}).catch(function(){delete VB[k];return {}});return VB[k]}
  function assets(){return AS||(AS=fetch('vt/assets.json').then(function(r){return r.json()}))}
  function ab(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer}
  var hasGL=!!(window.maplibregl&&L.maplibreGL)&&(function(){try{var c=document.createElement('canvas');return !!(c.getContext('webgl2')||c.getContext('webgl'))}catch(e){return false}})();
  if(hasGL){try{maplibregl.addProtocol('gc',function(p){var u=p.url.slice(5).split('/');
    if(u[0]==='t'){var z=+u[1],x=+u[2],y=+u[3];return vb(z,x,y).then(function(d){var b=d[z+'/'+x+'/'+y];return {data:b?ab(b):new ArrayBuffer(0)}})}
    if(u[0]==='f'){var k=decodeURIComponent(u[1])+'/'+u[2];return assets().then(function(a){return {data:a[k]?ab(a[k]):new ArrayBuffer(0)}})}
    var n=u[1].replace('sprite.','sprite@2x.');return assets().then(function(a){return /\.json$/.test(n)?{data:a[n]}:{data:ab(a[n])}})})}catch(e){hasGL=false}}
  if(hasGL)L.maplibreGL({style:'vt/style-liberty.json',interactive:false,attribution:'© <a href="https://openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a> © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>',transformRequest:function(url){if(/^vt\//.test(url))return {url:new URL(url,location.href).href}}}).addTo(map);else osm.addTo(map);
  map.attributionControl.setPrefix(false);
  var on={ing:true,plan:true,sale:true,life:false,hood:true},sel=null,mk={};
  function icon(p,isSel){if(p.id==='station')return L.divIcon({className:'',iconSize:[0,0],html:'<div class="dm-stn'+(isSel?' sel':'')+'"><i>4</i><span class="dm-fix">정보타운역</span></div>'});return L.divIcon({className:'',iconSize:[0,0],html:'<div class="dm-pin'+(p.approx?' approx':'')+(p.left?' left':'')+(isSel?' sel':'')+'"><i title="'+esc(p.t)+'" style="background:'+C[p.st]+'">'+p.n+'<span>'+esc(p.s)+'</span></i></div>'})}
  var AR=window.DEV_AREAS||{},ar={};
  map.createPane('areas');map.getPane('areas').style.zIndex=350;
  var L4=[[37.3024,126.87192],[37.30311,126.8837],[37.30669,126.89699],[37.30835,126.90026],[37.33359,126.9215],[37.33542,126.92224],[37.34596,126.92418],[37.35302,126.9264],[37.35422,126.9271],[37.35572,126.92882],[37.36459,126.94531],[37.36553,126.94632],[37.36743,126.94648],[37.36917,126.9451],[37.37222,126.94343],[37.38979,126.95081],[37.39221,126.95766],[37.39789,126.97436],[37.39808,126.97475],[37.39866,126.97559],[37.39899,126.97595],[37.39967,126.97653],[37.40009,126.97676],[37.40223,126.977],[37.40317,126.97716],[37.40535,126.9778],[37.40711,126.97839],[37.41418,126.98006],[37.41675,126.98112],[37.41728,126.9814],[37.41994,126.98308],[37.42176,126.98463],[37.4228,126.98572],[37.42406,126.98716],[37.42643,126.98975],[37.42716,126.99062],[37.4322,126.99513],[37.43247,126.99544],[37.43263,126.99568],[37.43278,126.99607],[37.43311,126.99716],[37.43318,126.998],[37.43321,127.00329],[37.43331,127.00393],[37.43359,127.00468],[37.43408,127.00541],[37.43448,127.00578],[37.43677,127.00724],[37.43794,127.00825],[37.43868,127.00851],[37.43915,127.00853],[37.44383,127.00791],[37.44452,127.00756],[37.45116,127.00277],[37.45153,127.00247],[37.45222,127.00161],[37.45227,127.00138],[37.45308,126.99998],[37.45327,126.99958],[37.45383,126.99785],[37.45422,126.99688],[37.45482,126.99586],[37.4552,126.99539],[37.45563,126.99502],[37.45671,126.99429],[37.45762,126.9938],[37.4584,126.99323],[37.45923,126.99239],[37.45981,126.9917],[37.4606,126.99105],[37.46127,126.9906],[37.46245,126.98988],[37.46611,126.98812],[37.46672,126.98775],[37.46796,126.98666],[37.46858,126.986],[37.46957,126.98475],[37.47,126.98432],[37.47109,126.98353],[37.47329,126.98235],[37.474,126.98204],[37.47485,126.98181],[37.4756,126.98168],[37.48391,126.98202],[37.48815,126.98234],[37.48988,126.98264],[37.49257,126.98264],[37.49621,126.98256],[37.49919,126.98329],[37.50048,126.98261],[37.50212,126.98087],[37.50423,126.9802],[37.51582,126.98324],[37.5192,126.9831],[37.5201,126.9818],[37.52341,126.97029],[37.52514,126.96714],[37.52653,126.96629],[37.5281,126.9668],[37.53602,126.97426],[37.54514,126.97197],[37.5493,126.97185],[37.55358,126.97281],[37.55552,126.9728]];
  [['#fff',8,.85,'l4c'],['#00a5de',4.5,1,'l4']].forEach(function(w){L.polyline(L4,{pane:'areas',color:w[0],weight:w[1],opacity:w[2],className:w[3],lineCap:'round',lineJoin:'round',smoothFactor:1.2}).on('click',function(e){L.DomEvent.stopPropagation(e);card('<b>4호선</b>지금 다니는 노선이에요. 정부과천청사역과 인덕원역 사이에 정보타운역을 새로 만들어요.')}).addTo(map)});
  var LN=window.DEV_LINES||[],ln=[];
  LN.forEach(function(q){var pl=L.polyline(q.pts,{pane:'areas',className:'ln-'+q.id,color:q.c,weight:4,opacity:.85,dashArray:q.d,lineCap:'round'});pl._sid=q.id;pl._sub=/연장|요구안/.test(q.n);
    pl.on('click',function(e){L.DomEvent.stopPropagation(e);var p=by[q.id];if(p)show(p,false);else card('<b>'+esc(q.n)+'</b>')});ln.push(pl)});
  (function(){var st=stage,I=function(d){return '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="'+d+'"/></svg>'},EXP=I('M3 8V3h5M12 3h5v5M17 12v5h-5M8 17H3v-5'),CLS=I('M5 5l10 10M15 5L5 15');var rot=document.getElementById('dm-rot'),fsOn=false,pushed=false,rt,r90=false,th=0,locked=false;
    var coarse=!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches)&&Math.min(screen.width||0,screen.height||0)<600;st.classList.toggle('dm-fine',!coarse);
    function W(){return window.innerWidth}function H(){return window.innerHeight}
    window.__dmOn=function(){return th!==0};
    window.__dmX=function(o){return th===-90?H()-o.clientY:th===90?o.clientY:th===180?W()-o.clientX:o.clientX};
    window.__dmY=function(o){return th===-90?o.clientX:th===90?W()-o.clientX:th===180?H()-o.clientY:o.clientY};
    window.__dmOff=function(el){var x=0,y=0;while(el&&el!==st){x+=el.offsetLeft;y+=el.offsetTop;el=el.offsetParent}return[x,y]};
    function ang(){var a=(screen.orientation&&typeof screen.orientation.angle==='number')?screen.orientation.angle:(typeof window.orientation==='number'?window.orientation:0);a=((a%360)+360)%360;if(a>180)a-=360;return H()>W()&&Math.abs(a)===90?0:a}
    function apply(){var t=0;
      if(fsOn&&coarse&&!locked){var a=ang(),side=(a===90||a===-90);
        if(r90)t=side?0:-90;else t=a===90?-90:a===-90?90:0}
      else if(fsOn&&r90&&!locked)t=-90;
      th=t;var w=W(),h=H(),ss=st.style;
      if(t===0){ss.transform=ss.transformOrigin=ss.width=ss.height=ss.left=ss.top=ss.right=ss.bottom='';st.classList.remove('dm-rt')}
      else{st.classList.add('dm-rt');ss.transformOrigin='0 0';ss.transform='rotate('+t+'deg)';ss.right=ss.bottom='auto';
        if(t===180){ss.width=w+'px';ss.height=h+'px';ss.left=w+'px';ss.top=h+'px'}
        else{ss.width=h+'px';ss.height=w+'px';ss.left=(t===90?w:0)+'px';ss.top=(t===-90?h:0)+'px'}}
      var sw=(t===90||t===-90)?h:w,sh=(t===90||t===-90)?w:h;
      st.classList.toggle('dm-wide',fsOn&&sw>sh&&sh<=520);
      st.classList.toggle('dm-r90',r90);
      var rt2=document.getElementById('dm-r90');if(rt2){rt2.hidden=!coarse;rt2.textContent=r90?'세로로':'가로로'}if(ctl)ctl._r.innerHTML=r90?'세로로':'가로로';
      fix()}
    function tryLock(){if(!(document.fullscreenElement&&screen.orientation&&screen.orientation.lock))return;
      screen.orientation.lock(r90?'landscape':'portrait').then(function(){locked=true;apply();if(r90)setTimeout(function(){if(fsOn&&r90&&locked&&H()>W()){locked=false;apply()}},800)}).catch(function(){locked=false;apply()})}
    function setR(on){r90=on;if(rot)rot.hidden=true;if(locked||document.fullscreenElement)tryLock();apply()}
    var ctl=null;
    var FS=L.Control.extend({options:{position:'topright'},onAdd:function(){var d=L.DomUtil.create('div','leaflet-bar');var a=L.DomUtil.create('a','dm-fsbtn',d);a.href='#';a.setAttribute('role','button');a.setAttribute('aria-label','지도 전체화면');a.title='전체화면';a.innerHTML=EXP;L.DomEvent.on(a,'click',function(e){L.DomEvent.preventDefault(e);L.DomEvent.stopPropagation(e);toggle(!fsOn)});this._a=a;var r=L.DomUtil.create('a','dm-fsbtn dm-rotbtn',d);r.href='#';r.setAttribute('role','button');r.setAttribute('aria-label','가로로 돌려 보기');r.innerHTML='가로로';L.DomEvent.on(r,'click',function(e){L.DomEvent.preventDefault(e);L.DomEvent.stopPropagation(e);setR(!r90)});this._r=r;var t=L.DomUtil.create('a','dm-fsbtn dm-ptog',d);t.href='#';t.setAttribute('role','button');t.setAttribute('aria-label','표시할 종류 고르기');t.innerHTML='종류';L.DomEvent.on(t,'click',function(e){L.DomEvent.preventDefault(e);L.DomEvent.stopPropagation(e);st.classList.toggle('dm-popen')});return d}});
    ctl=new FS();ctl.addTo(map);map.on('click',function(){st.classList.remove('dm-popen')});L.DomEvent.disableClickPropagation(st.querySelector('.dm-bar'));
    function fix(){setTimeout(function(){map.invalidateSize();declutter()},60);setTimeout(function(){map.invalidateSize()},350)}
    function toggle(on){if(on===fsOn)return;fsOn=on;st.classList.toggle('dm-fs',on);st.classList.remove('dm-popen');document.documentElement.style.overflow=on?'hidden':'';ctl._a.innerHTML=on?CLS:EXP;ctl._a.title=on?'전체화면 닫기':'전체화면';
      if(on){try{if(st.requestFullscreen&&!document.fullscreenElement){var pr=st.requestFullscreen({navigationUI:'hide'});if(pr&&pr.then)pr.then(tryLock).catch(function(){})}}catch(e){}
        try{history.pushState({dmfs:1},'');pushed=true}catch(e){}
        if(rot&&coarse&&H()>W()){rot.hidden=false;clearTimeout(rt);rt=setTimeout(function(){rot.hidden=true},3500)}}
      else{if(rot)rot.hidden=true;r90=false;if(locked){try{screen.orientation.unlock()}catch(e){}locked=false}try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}
        if(pushed){pushed=false;try{if(history.state&&history.state.dmfs)history.back()}catch(e){}}}
      apply()}
    window.__dmFsOff=function(){if(!fsOn)return false;toggle(false);return true};
    document.getElementById('dm-fsx').addEventListener('click',function(){toggle(false)});var rb=document.getElementById('dm-r90');if(rb)rb.addEventListener('click',function(){setR(!r90)});
    document.addEventListener('fullscreenchange',function(){if(!document.fullscreenElement&&fsOn)toggle(false)});
    window.addEventListener('popstate',function(){if(fsOn){pushed=false;toggle(false)}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&fsOn)toggle(false)});
    function re(){if(rot&&W()>H())rot.hidden=true;apply()}
    window.addEventListener('resize',re);window.addEventListener('orientationchange',function(){setTimeout(re,250)});
    if(screen.orientation&&screen.orientation.addEventListener)screen.orientation.addEventListener('change',function(){setTimeout(re,100)});
  })();
  var backY=null,atY=0,listY=null,sec=document.getElementById('devmap'),side=document.createElement('div'),PC=window.matchMedia('(min-width:960px)');side.id='dm-side';sec.insertBefore(side,box);
  function desk(){return PC.matches&&!stage.classList.contains('dm-fs')}
  function topY(){return window.scrollY+sec.getBoundingClientRect().top-document.querySelector('.tabs').offsetHeight-12}
  function dock(){var d=desk(),w=PC.matches&&!d&&!stage.classList.contains('dm-wide'),o=d&&!pop.hidden,was=sec.classList.contains('dm-open'),to=d?side:w?stage:el;if(pop.parentNode!==to)to.appendChild(pop);if(w)map.invalidateSize({pan:false});if(o===was&&!o)return;
    if(o&&!was)listY=window.scrollY;sec.classList.toggle('dm-open',o);
    if(o){if(window.scrollY>topY())window.scrollTo({top:topY(),behavior:'instant'})}else{if(d&&listY!=null)window.scrollTo({top:listY,behavior:'instant'});listY=null}}
  PC.addEventListener('change',dock);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&desk()&&sec.classList.contains('dm-open')&&sec.offsetParent)closePop()});
  function closePop(){pop.hidden=true;dock();var had=sel;selPin(null);if(had)declutter();if(backY!=null){if(Math.abs(window.scrollY-atY)<6)window.scrollTo({top:backY,behavior:'instant'});backY=null}}
  function bindX(){pop.scrollTop=0;pop.querySelector('.x').onclick=closePop}
  function card(h){selPin(null);pop.innerHTML='<button type="button" class="x" aria-label="닫기">×</button>'+(desk()?'<button type="button" class="dm-back">← 목록으로</button>':'')+h;pop.hidden=false;bindX();dock();var b=pop.querySelector('.dm-back');if(b)b.onclick=closePop}
  var NEAR={gtxc:13,idw_rail:14};
  function ext(p){var b=null,add=function(o){var q=o.getBounds();if(b)b.extend(q.getSouthWest()).extend(q.getNorthEast());else b=L.latLngBounds(q.getSouthWest(),q.getNorthEast())};if(NEAR[p.id])return null;
    ln.forEach(function(l){if(l._sid===p.id&&!l._sub)add(l)});if(ar[p.id])add(ar[p.id]);bk.forEach(function(g,i){if(BZ[BK[i].z||'gz']===p.id)add(g)});return b}
  function place(p,fly){
    var tb=document.querySelector('.tabs'),sz=map.getSize(),z=fly?Math.max(map.getZoom(),16):map.getZoom(),x=sz.x/2,top=0,bot=sz.y,pw=pop.offsetWidth,ph=pop.offsetHeight;
    if(!window.__dmOn()&&getComputedStyle(pop).position==='fixed'){
      var strip=function(){var r=el.getBoundingClientRect(),t=stage.classList.contains('dm-fs')?0:tb.getBoundingClientRect().bottom;top=Math.max(0,t-r.top);bot=Math.min(sz.y,window.innerHeight-ph-r.top);return r.top-tb.offsetHeight};
      var off=strip();if(bot-top<170&&!stage.classList.contains('dm-fs')){var y=window.scrollY;window.scrollTo({top:y+off,behavior:'instant'});if(backY==null&&!fly)backY=y;atY=window.scrollY;strip()}
    }else if(pop.parentNode!==el)pw=0;
    else if(pw>sz.x*.7)bot=sz.y-ph-8;
    else x=pop.offsetLeft<sz.x/2?(pop.offsetLeft+pw+sz.x)/2:pop.offsetLeft/2;
    if(bot-top<60){top=0;bot=sz.y}
    var at=L.latLng(p.lat,p.lng),E=fly&&ext(p);if(fly&&NEAR[p.id])z=NEAR[p.id];
    if(E){var w=(x===sz.x/2?sz.x:2*Math.min(x-pop.offsetLeft-pw,sz.x-x))-44,h=bot-top-44,nw=E.getNorthWest(),se=E.getSouthEast();for(z=17;z>map.getMinZoom();z--){var d=map.project(se,z).subtract(map.project(nw,z));if(d.x<=w&&d.y<=h)break}
      var o=map.project(nw,z).add(map.project(se,z)).divideBy(2),q=map.project([p.lat,p.lng],z),my=Math.max(0,(bot-top)/2-24),mx=Math.max(0,w/2-10);o.y=Math.min(Math.max(o.y,q.y-my),q.y+my);o.x=Math.min(Math.max(o.x,q.x-mx),q.x+mx);at=map.unproject(o,z)}
    var c=map.latLngToContainerPoint([p.lat,p.lng]);if(!fly&&c.y>top+26&&c.y<bot-22&&Math.abs(c.x-x)<(sz.x-(pw<sz.x*.7?pw:0))/2-30)return;
    var to=map.unproject(map.project(at,z).add([sz.x/2-x,sz.y/2-(top+bot)/2]),z);
    if(fly)map.flyTo(to,z,{duration:.5});else map.panTo(to)}
  var EX=window.DEV_EXITS||[],exL=L.layerGroup();EX.forEach(function(x){var mk=L.marker([x.lat,x.lng],{icon:L.divIcon({className:'',html:'<div class="dm-exit" title="'+esc(x.t)+'">'+x.n+'</div>',iconSize:[22,22],iconAnchor:[11,11]}),zIndexOffset:500,keyboard:false});
    mk.on('click',function(e){L.DomEvent.stopPropagation(e);card('<b>정보타운역 '+esc(x.t)+'</b>'+esc(x.d)+'<span class="muted">번호와 위치는 과천시 조감도와 출구 안내로 추정했어요. 개통 때 바뀔 수 있어요.</span>')});exL.addLayer(mk)});
  function exv(){if(map.getZoom()>=16){if(!map.hasLayer(exL))exL.addTo(map)}else if(map.hasLayer(exL))map.removeLayer(exL)}map.on('zoomend',exv);
  var BK=window.DEV_BLOCKS||[],bk=[],BC={pub:'#8b3fd9',priv:'#d13f8f',rent:'#8a8f98',mrent:'#d97a1a',apt:'#4b6584',redev:'#7a52c7'},BN={pub:'공공분양',priv:'민간분양',rent:'임대',mrent:'민간임대',apt:'',redev:''},BZ={gz:'gwacheon3',juam:'juam',redev:'redevelop',jjt:''};
  map.createPane('blocks');map.getPane('blocks').style.zIndex=360;BK.forEach(function(b){var g=L.polygon(b.pts,{pane:'blocks',color:BC[b.t],fillColor:BC[b.t],fillOpacity:b.t==='rent'?.14:b.t==='apt'?.08:b.t==='redev'?.12:.3,dashArray:b.t==='redev'?'5 4':null,weight:b.t==='apt'?1:1.5});
    g.bindTooltip(b.c,{permanent:true,direction:'center',className:'dm-blk dm-blk-'+b.t,interactive:false});
    g.on('click',function(e){L.DomEvent.stopPropagation(e);card('<b>'+(b.ttl?esc(b.ttl):(b.z==='juam'?'주암지구 ':'과천지구 ')+esc(b.c)+'블록 · <span style="color:'+BC[b.t]+'">'+esc(b.tn||BN[b.t])+'</span>')+'</b>'+esc(b.n)+(b.hh?' · '+b.hh.toLocaleString()+'세대':'')+(b.t==='redev'?'':' · 대지 '+(b.z&&b.z!=='juam'?'약 ':'')+b.m2.toLocaleString()+'㎡')+(b.z?'':(b.t==='rent'?'':'<br>2029년 상반기부터 단계별 청약 예정'))+'<span class="muted">경계: '+esc(b.src||'지구계획 토지이용계획도 기준 (2026.10 변경 고시에서도 그대로)')+'</span>'+trB(b.id))});bk.push(g)});
  ord.forEach(function(p){if(!AR[p.id])return;ar[p.id]=L.polygon(AR[p.id],{pane:'areas',color:C[p.st],weight:2,dashArray:'6 5',fillColor:C[p.st],fillOpacity:.13,interactive:true}).on('click',function(e){L.DomEvent.stopPropagation(e);show(p,false)})});
  ord.forEach(function(p){var m=L.marker([p.lat,p.lng],{icon:icon(p),keyboard:false,riseOnHover:true,zIndexOffset:p.id==='station'?600:300});m.on('click',function(){show(p,false)});mk[p.id]=m});
  if(window.DEV_HOOD){
    var HD=window.DEV_HOOD;
    var HS={ing:['공사 중','#c2560a'],permit:['허가(미착공)','#5f6f86'],'new':['2026년 사용승인','#1f9a62'],done:['사용승인 완료','#8d939a']},HO=['ing','permit','new','done'];
    function sd(d){return d?d.replace(/^20/,''):''}
    function hood(){return HD?'<a href="#dm-hood" class="dm-hgo">민간 주택 건축 현황 보기 ↓</a>':''}
    var hz=function(z){return !!HD&&HD.items.some(function(x){return x.zone===z})},HZ=[['jjt','지정타 단독주택용지','갈현동 800~869번지'],['pub','공공시설·상가'],['biz','지산·업무']].filter(function(q){return hz(q[0])}),hScope=(HZ[0]||[''])[0],hF='all';
    var hcz=16,hc=(function(a){return a.length?[0,1].map(function(i){return a.reduce(function(s,x){return s+x.ll[i]},0)/a.length}):null})(HD.items.filter(function(x){return x.zone===hScope&&x.ll}));
    function openHood(scope,f){pop.hidden=true;selPin(null);listY=null;dock();var t=document.getElementById('dm-hood');if(!t)return;if(scope&&hz(scope))hScope=scope;if(f)hF=f;if(window.__hoodDraw)window.__hoodDraw(true);var go=function(){var dd=t.querySelector('details');if(dd)dd.open=true;t.scrollIntoView({behavior:'smooth',block:'start'})};if(window.__dmFsOff&&window.__dmFsOff())setTimeout(go,450);else go()}
    window.__dmHood=function(z){if(desk()&&hc)map.setView(hc,hcz,{animate:false});var t=document.getElementById('dm-hood');if(t)t.style.scrollMarginTop='56px';pop.hidden=true;selPin(null);openHood(z||(HZ[0]||[])[0])};
    var hl=L.layerGroup();var HG=[];
    (function(){if(!HD)return;var g={};HD.items.forEach(function(x){if(!x.ll||x.st==='done')return;var k=x.llq==='exact'?x.lot:x.lot.replace(/^단독4-18.*/,'833').split('-')[0];(g[k]=g[k]||[]).push(x)});
      Object.keys(g).forEach(function(k){var a=g[k],la=0,lo=0;a.forEach(function(x){la+=x.ll[0];lo+=x.ll[1]});HG.push({k:k,ll:[la/a.length,lo/a.length],a:a})})})();
    function hoodBuild(){hl.clearLayers();if(!HG.length)return;var cl=[],big=map.getZoom()>=17,TX=big?64:34,TY=big?26:20;
      HG.forEach(function(g){var pt=map.latLngToContainerPoint(g.ll),hit=null;cl.forEach(function(c){if(!hit&&Math.abs(c.pt.x-pt.x)<TX&&Math.abs(c.pt.y-pt.y)<TY)hit=c});
        if(hit){hit.g.push(g);hit.pt=L.point((hit.pt.x*(hit.g.length-1)+pt.x)/hit.g.length,(hit.pt.y*(hit.g.length-1)+pt.y)/hit.g.length)}else cl.push({pt:pt,g:[g]})});
      cl.forEach(function(c){var a=[];c.g.forEach(function(g){a=a.concat(g.a)});var ll=map.containerPointToLatLng(c.pt);
        var n={ing:0,permit:0,'new':0};a.forEach(function(x){n[x.st]++});var top=n.ing?'ing':n.permit?'permit':'new';
        var parts=[];if(n.ing)parts.push('공사 '+n.ing);if(n.permit)parts.push('허가 '+n.permit);if(n['new'])parts.push('준공 '+n['new']);
        var lab=parts[0]+(parts.length>1?'<s>·'+parts.slice(1).join('·')+'</s>':'');
        var m=L.marker(ll,{icon:L.divIcon({className:'',iconSize:[0,0],html:big?'<div class="dm-hb '+top+'"><span>'+lab+'</span></div>':'<div class="dm-hb dot '+top+'"><span>주택 '+a.length+'</span></div>'}),keyboard:false,zIndexOffset:-100});
        m.on('click',function(){var z=a[0].zone;
          card('<b>'+(a.length>1?'이 일대 '+a.length+'곳':esc(a[0].road||('갈현동 '+a[0].lot+(/^\d/.test(a[0].lot)?'번지':''))))+'</b>'+a.slice().sort(function(p,q){return HO.indexOf(p.st)-HO.indexOf(q.st)}).map(function(x){return '<div class="dm-hpl"><i style="background:'+HS[x.st][1]+'"></i>'+esc(x.road||x.lot+(/^\d/.test(x.lot)?'번지':''))+(x.n?' '+esc(x.n):'')+' · <b style="color:'+HS[x.st][1]+'">'+HS[x.st][0]+'</b> '+(x.st==='ing'?'착공 '+sd(x.stc):x.st==='permit'?'허가 '+sd(x.pms):sd(x.apr))+'</div>'}).join('')+'<span class="muted">'+(a.every(function(x){return x.llq==='exact'})?'필지 위치는 과천시 연속지적도 기준이에요':'일부는 번지로 추정한 대략 위치예요')+' · 더 확대하면 필지마다 나와요</span><a href="#dm-hood" class="dm-hgo">목록에서 보기 ↓</a>');pop.querySelector('.dm-hgo').onclick=function(ev){ev.preventDefault();openHood(z,'all')}});
        hl.addLayer(m)})}
    function hDet(x){var a=[];if(x.plat)a.push('대지 '+x.plat+'㎡');if(x.bc)a.push('건폐율 '+x.bc+'%');if(x.vl)a.push('용적률 '+x.vl+'%');if(x.heit)a.push('높이 '+x.heit+'m');if(x.elev)a.push('승강기 '+x.elev+'대');if(x.park)a.push('주차 '+x.park+'대');return a.join(' · ')}
    function hBiz(x){if(x.biz)return x.biz.map(function(b){var p=b.split('|');return '<span class="bz">'+esc(p[0])+' <i>'+esc(p[1])+'</i></span>'}).join('');
        if(x.com)return x.com.map(function(c){return '<span class="bz nob">'+esc(c)+(x.shop?' · '+esc(x.shop.replace(/^1층 /,'')):'')+'</span>'}).join('');return x.shop?'<span class="bz">'+esc(x.shop)+'</span>':''}
    map.createPane('hood');map.getPane('hood').style.zIndex=385;var hp=L.layerGroup();
    if(HD)HD.items.forEach(function(x){if(!x.poly)return;var op={ing:.38,permit:.22,'new':.2,done:.12}[x.st],w={ing:2,permit:1.6,'new':1.6,done:1}[x.st];
      L.polygon(x.poly,{pane:'hood',color:'#0b6e6e',weight:w,opacity:x.st==='done'?.7:.9,fillColor:'#0e8a8a',fillOpacity:op,dashArray:x.st==='permit'?'4 3':null}).on('click',function(e){L.DomEvent.stopPropagation(e);
        var t=x.road||('갈현동 '+x.lot+(/^\d/.test(x.lot)?'번지':'')),info=[];if(x.use)info.push(esc(x.use));else if(x.fam)info.push(x.fam+'가구'+(x.fl?' · '+x.fl+'층':''));if(x.area)info.push('연면적 '+x.area.toLocaleString()+'㎡');
        var dts=[];if(x.pms)dts.push('허가 '+sd(x.pms));if(x.stc)dts.push('착공 '+sd(x.stc));if(x.est&&x.st==='ing')dts.push((x.estLate?'예상 사용승인 시점 지남('+x.est+')':'예상 사용승인 '+x.est)+' · 추정');if(x.apr)dts.push('사용승인 '+sd(x.apr));
        card('<b>'+esc(t)+(x.n?' '+esc(x.n):'')+'</b><div class="dm-hpl"><span style="color:'+HS[x.st][1]+';font-weight:800">● '+HS[x.st][0]+'</span> · '+dts.join(' · ')+'</div><div class="dm-hpl">'+info.join(' · ')+'</div>'+(hBiz(x)?'<div class="dm-hbz bzs">'+hBiz(x)+'</div>':'')+(hDet(x)?'<div class="dm-hpl" style="color:var(--muted,#777)">'+hDet(x)+'</div>':'')+(x.note&&(x.zone==='pub'||x.zone==='biz')?'<div class="dm-hpl">'+esc(x.note)+'</div>':'')+'<span class="muted">'+(x.fp?'블록 '+esc(x.lot)+' · 윤곽: 지도 데이터(OSM) 건물 외곽선':'필지 '+esc((x.pj||x.lot).replace(/([^0-9-]+)$/,' ($1)'))+' · 경계: 과천시 연속지적도')+'</span><a href="#dm-hood" class="dm-hgo">목록에서 보기 ↓</a>');pop.querySelector('.dm-hgo').onclick=function(ev){ev.preventDefault();openHood(x.zone,x.st)}}).addTo(hp)});
    function hoodVis(){var z=map.getZoom();if(on.hood&&z>=16){hoodBuild();if(!map.hasLayer(hl))hl.addTo(map);if(!map.hasLayer(hp))hp.addTo(map)}else{if(map.hasLayer(hl))map.removeLayer(hl);if(map.hasLayer(hp))map.removeLayer(hp)}}
    map.on('zoomend',hoodVis);
    window.__goLL=goLL;function goLL(ll){if(window.__dmFsOff)window.__dmFsOff();selPin(null);pop.hidden=true;dock();if(!desk())toMap();
      var tries=0;(function go(){map.invalidateSize();map.setView(ll,18,{animate:false});hoodVis();
        setTimeout(function(){var c=map.getCenter();if((Math.abs(c.lat-ll[0])>.0002||Math.abs(c.lng-ll[1])>.0002||map.getZoom()<18)&&++tries<4)go()},350)})();
      hp.eachLayer(function(g){var b=g.getBounds&&g.getBounds();if(b&&b.contains(ll)){var o=g.options.weight;g.setStyle({weight:4,color:'#ff7a00'});setTimeout(function(){g.setStyle({weight:o,color:'#0b6e6e'})},2200)}})}
    (function(){var box=document.getElementById('dm-hood');if(!box||!HD)return;
      function row(x){var lb=esc(x.lot)+(/^\d/.test(x.lot)?'번지':''),t=x.road?esc(x.road):lb,sub=[];
        if(x.road)sub.push(lb);if(x.use)sub.push(esc(x.use));else if(x.fam)sub.push(x.fam+'가구'+(x.fl?' · '+x.fl+'층':''));if(x.area)sub.push(x.area.toLocaleString()+'㎡');
        var when=x.st==='ing'?'착공 '+sd(x.stc)+(x.est?' · '+(x.estLate?'지연 가능':'준공 '+x.est+' 추정'):''):x.st==='permit'?'허가 '+sd(x.pms):'사용승인 '+sd(x.apr).replace(/\.\d+$/,'');
        var full=x.st==='ing'||x.st==='permit';
        if(full){if(x.st==='ing'&&x.pms)sub.push('허가 '+sd(x.pms));}
        return '<li class="dmh-r '+x.st+'"><div class="h"><span class="nm"><b>'+t+'</b>'+(x.n?' '+esc(x.n):'')+'</span><span class="w">'+when+'</span></div>'+
          '<div class="sb">'+sub.join(' · ')+(x.chg?' · <em>용도변경 허가 '+sd(x.chg)+'</em>':'')+(x.ll?' <button type="button" class="dmh-loc" data-ll="'+x.ll.join(',')+'">지도 ›</button>':'')+'</div>'+
          (hBiz(x)?'<div class="bzs">'+hBiz(x)+'</div>':'')+(hDet(x)?'<div class="dt">'+hDet(x)+'</div>':'')+(x.note&&full?'<div class="nt">'+esc(x.note)+'</div>':'')+(x.note&&!full?'<div class="nt">'+esc(x.note)+'</div>':'')+
          '</li>'}
      function draw(keepOpen){var all=HD.items.filter(function(x){return x.zone===hScope});
        var cnt={};HO.forEach(function(s){cnt[s]=all.filter(function(x){return x.st===s}).length});
        var wasOpen=keepOpen||(box.querySelector('details.dmh')?box.querySelector('details.dmh').open:false);
        var ing=HD.items.filter(function(x){return x.st==='ing'}).length;
        var h='<details class="dmh"'+(wasOpen?' open':'')+'><summary><span>민간 주택 건축 현황<small>공사 중 '+ing+'곳 · '+esc(HD.checked.replace(/\.(?=\d)/g,'. '))+' 확인</small></span></summary><div class="dmh-b">'+
          '<div class="dmh-seg" role="group" aria-label="범위">'+HZ.map(function(q){return '<button type="button" data-z="'+q[0]+'" aria-pressed="'+(hScope===q[0])+'">'+q[1]+'<small>'+(q[2]||HD.items.filter(function(x){return x.zone===q[0]}).length+'곳')+'</small></button>'}).join('')+'</div>'+
          '<div class="dmh-st" role="group" aria-label="상태">'+HO.filter(function(s){return true}).map(function(s){return '<button type="button" data-s="'+s+'" aria-pressed="'+(hF===s)+'"'+(cnt[s]?'':' disabled')+'><b style="color:'+HS[s][1]+'">'+cnt[s]+'</b><span>'+HS[s][0]+'</span></button>'}).join('')+'</div>';
        (function(){var lg=(HD.log||[]).slice(),pd=function(d){var a=(d||'').split('.').map(Number);return new Date(a[0],(a[1]||1)-1,a[2]||1)},ref=pd(HD.checked),r7=lg.filter(function(e){return (ref-pd(e.d))/864e5<=7});
          h+='<div class="dmh-log"><h4 aria-level="3">'+(Date.now()-ref>2592e5?'마지막 확인 전 7일 변화':'최근 7일 변화')+' <span>'+r7.length+'건</span></h4>'+(r7.length?'<ul>'+r7.sort(function(a,b){return pd(b.d)-pd(a.d)}).map(function(e){return '<li><span class="d">'+esc(e.d.slice(5))+'</span>'+(e.lot?'<b>'+esc(e.lot)+'</b> ':'')+esc(e.t)+'</li>'}).join('')+'</ul>':'<p>새 허가·착공·사용승인이 없어요</p>')+'</div>'})();
        HO.forEach(function(s){if(hF!=='all'&&hF!==s)return;var L2=all.filter(function(x){return x.st===s});if(!L2.length)return;
          L2.sort(function(p,q){var a=(s==='ing'?p.stc:s==='permit'?p.pms:p.apr)||'',b=(s==='ing'?q.stc:s==='permit'?q.pms:q.apr)||'';var f=function(d){return d.split('.').map(function(n){return ('0'+n).slice(-2)}).join('')};return f(b).localeCompare(f(a))});
          var body='<ul class="dmh-l">'+L2.map(row).join('')+'</ul>';
          var head='<i style="background:'+HS[s][1]+'"></i>'+HS[s][0]+' <span>'+L2.length+'</span>';
          if((s==='done'&&hF!=='done')||(s==='new'&&hScope==='jjt'&&hF!=='new'))h+='<details class="dmh-g"><summary>'+head+'<em>펼치기</em></summary>'+body+'</details>';
          else h+='<div class="dmh-g"><h4 aria-level="3">'+head+'</h4>'+body+'</div>'});
        var SHh=window.DEV_SH,shl=SHh?SHh.bands.map(function(b){return b.b+' 월세 '+(b.wd>=10000?(b.wd/10000)+'억':b.wd+'만')+'/'+b.wr+'만'+(b.j?', 전세 '+(b.j/10000)+'억':'')}).join(' · '):'';h+='<details class="dmh-more"><summary>'+(HD.near?'가게·':'')+'시세·위치·자료 출처</summary>'+(shl?'<p>갈현동 신축 단독·다가구 임대 실거래(최근 6개월 중간값): '+esc(shl)+'</p>':'')+(HD.near?'<p>'+esc(HD.near)+'</p>':'')+(HD.price?'<p>'+esc(HD.price)+'</p>':'')+'<p class="muted">'+esc(HD.sum)+' '+esc(HD.loc)+'<br>'+esc(HD.src)+'</p></details></div></details>';
        box.innerHTML=h;
        box.querySelectorAll('.dmh-seg button').forEach(function(b){b.onclick=function(){hScope=b.getAttribute('data-z');hF='all';draw(true)}});
        box.querySelectorAll('.dmh-st button').forEach(function(b){b.onclick=function(){var s=b.getAttribute('data-s');hF=hF===s?'all':s;draw(true)}});
        box.querySelectorAll('.dmh-loc').forEach(function(b){b.onclick=function(){var ll=b.getAttribute('data-ll').split(',').map(Number);on.hood=true;chipSync();goLL(ll)}})}
      window.__hoodDraw=draw;draw()})();
}
  var ST=window.DEV_STATIONS||[],stLayer=L.layerGroup().addTo(map);
  ST.forEach(function(q){var l4=/4호선/.test(q.l),m=L.marker([q.lat,q.lng],{icon:L.divIcon({className:'',iconSize:[0,0],html:'<div class="dm-sub'+(l4?' l4':'')+'"><i>'+(l4?'':'M')+'</i><span>'+esc(q.n)+'</span></div>'}),zIndexOffset:-200,keyboard:false});
    m.on('click',function(){card('<b>'+esc(q.n)+'역</b>'+esc(q.l))});stLayer.addLayer(m)});
  (function(){var Lg=L.control({position:'topright'});Lg.onAdd=function(){var d=L.DomUtil.create('div','dm-legend'),
      ln=function(b,t){return '<span class="wr-lg"><i class="l" style="border-top:'+b+'"></i>'+t+'</span>'},sq=function(c,t){return '<span><i class="q" style="--c:'+c+'"></i>'+t+'</span>'};
      d.innerHTML='<details><summary>범례</summary><div>'+ln('4px solid #00a5de','4호선')+ln('3px dashed #2b4a8a','GTX-C 공사')+ln('3px solid #0b8f8f','위례과천선 본선')+ln('3px dashed #0b8f8f','위례과천선 연장 계획')+ln('3px dotted #7a8a8a','과천시 요구 노선')+ln('3px dashed #e8751a','새 철도·도로 공사')+ln('3px dashed #8a8f98','도로 계획')+
        sq('#4b6584','지정타 단지')+sq('#8b3fd9','공공분양 블록')+sq('#d13f8f','민간분양 블록')+sq('#8a8f98','임대 블록')+sq('#0e8a8a','민간 주택')+'<span><i class="ex">1</i>역 출구(추정)</span><span><i class="ap"></i>위치 대략</span></div></details>';
      L.DomEvent.disableClickPropagation(d);L.DomEvent.disableScrollPropagation(d);return d};Lg.addTo(map)})();
  var lt=null,lt2=null,busy=false;map.on('zoomstart movestart',function(){busy=true});map.on('zoomend moveend',function(){busy=false});
  function declutter(){clearTimeout(lt);clearTimeout(lt2);lt=setTimeout(tidy,80);lt2=setTimeout(function(){if(!busy)tidy()},700)}
  function tidy(){var z=map.getZoom(),boxes=desk()?[].slice.call(el.querySelectorAll('.leaflet-bar,.dm-legend')).map(function(x){return x.getBoundingClientRect()}):[];

    var pr=[].slice.call(el.querySelectorAll('.dm-fix')).concat([].slice.call(el.querySelectorAll('.dm-pin.sel span')),[].slice.call(el.querySelectorAll('.dm-pin i,.dm-sub i,.dm-cl i')),[].slice.call(el.querySelectorAll('.dm-pin:not(.sel) span')),[].slice.call(el.querySelectorAll('.dm-sub span')));
    pr.forEach(function(sp){var par=sp.parentNode,isDot=sp.tagName==='I';
      if(isDot){var r0=sp.getBoundingClientRect();if(r0.width)boxes.push(r0);return}
      if(par.classList.contains('dm-pin')&&z<14&&!par.classList.contains('sel')){sp.style.visibility='hidden';return}
      sp.style.visibility='';var r=sp.getBoundingClientRect();if(!r.width)return;
      var fixed=par.classList.contains('sel')||sp.classList.contains('dm-fix');
      var hit=!fixed&&boxes.some(function(b){return r.left<b.right+1&&r.right>b.left-1&&r.top<b.bottom&&r.bottom>b.top});
      if(hit)sp.style.visibility='hidden';else boxes.push(r)});[].slice.call(el.querySelectorAll('.wr-lb,.dm-hb span')).forEach(function(x){x.style.visibility='';if(getComputedStyle(x).visibility==='hidden')return;var r=x.getBoundingClientRect();if(!r.width)return;if((z<17||!x.closest('.dm-hb'))&&boxes.some(function(b){return r.left<b.right&&r.right>b.left&&r.top<b.bottom&&r.bottom>b.top}))x.style.visibility='hidden';else boxes.push(r)});var pb=boxes.concat([].slice.call(el.querySelectorAll('.dm-cl i')).map(function(x){return x.getBoundingClientRect()})),bl=[].slice.call(el.querySelectorAll('.dm-blk')),br=bl.map(function(x){return x.getBoundingClientRect()});bl.forEach(function(x,n){var r=br[n];x.style.visibility=r.width&&pb.some(function(b){return r.left<b.right&&r.right>b.left&&r.top<b.bottom&&r.bottom>b.top})?'hidden':''})}
  var clL=L.layerGroup().addTo(map);
  function clusterPins(){clL.clearLayers();if(!map._loaded)return;var z=map.getZoom(),pt=function(q){return map.latLngToLayerPoint([q.lat,q.lng])},ix={};ord.forEach(function(p,i){ix[p.id]=i});
    var vs=ord.filter(function(p){return p.id!=='station'&&mk[p.id]&&map.hasLayer(mk[p.id])});
    vs.forEach(function(p){var e=mk[p.id].getElement();if(e){e.style.display='';e.style.marginLeft=e.style.marginTop='0px'}});if(z>=17)return;
    var G=vs.filter(function(p){return p.id!==sel}).map(function(p){var a=pt(p);return {g:[p],x:a.x,y:a.y}});
    function cats(o){return CATS.filter(function(c){return o.g.some(function(q){return q.st===c})})}
    function half(o){return o.g.length<4?o.g.reduce(function(w,q){return w+(String(q.n).length>2?19.5:16.5)},0):cats(o).length*25}
    function join(){for(;;){var best=0,bi,bj;for(var i=0;i<G.length;i++)for(var j=i+1;j<G.length;j++){var dx=half(G[i])+half(G[j])-2-Math.abs(G[i].x-G[j].x),dy=21-Math.abs(G[i].y-G[j].y);if(dx>0&&dy>0&&Math.min(dx,dy*2)>best){best=Math.min(dx,dy*2);bi=i;bj=j}}
      if(!best)break;var a=G[bi],b=G[bj],n=a.g.length,m=b.g.length;a.x=(a.x*n+b.x*m)/(n+m);a.y=(a.y*n+b.y*m)/(n+m);a.g=a.g.concat(b.g);G.splice(bj,1)}}
    join();
    var ob=[];if(by.station){var s0=pt(by.station);ob.push([s0.x-17,s0.y-17,s0.x+17,s0.y+38])}(window.DEV_STATIONS||[]).forEach(function(q){if(/4호선/.test(q.l)){var c=pt(q);ob.push([c.x-8,c.y-8,c.x+8,c.y+8])}});
    G.forEach(function(o){if(o.g.length<2)return;ob.forEach(function(r){var w=half(o),l=o.x+w-r[0],t=o.y+11-r[1],rr=r[2]-o.x+w,bb=r[3]-o.y+11;if(l<=0||t<=0||rr<=0||bb<=0)return;var m=Math.min(l,t,rr,bb);if(m===l)o.x-=l;else if(m===rr)o.x+=rr;else if(m===t)o.y-=t;else o.y+=bb})});join();
    if(z<16&&by.station)G.forEach(function(o){if(o.g.length>1)return;var e=mk[o.g[0].id].getElement(),q=pt(by.station),l=o.x+17-q.x+17,t=o.y+11-q.y+17,r=q.x+17-o.x+17,b=q.y+17-o.y+11,m=Math.min(l,t,r,b);if(!e||m<=0)return;if(m===l)e.style.marginLeft=-l+'px';else if(m===r)e.style.marginLeft=r+'px';else if(m===t)e.style.marginTop=-t+'px';else e.style.marginTop=b+'px'});
    G.forEach(function(o){if(o.g.length<2)return;
      o.g.sort(function(p,q){return ix[p.id]-ix[q.id]});o.g.forEach(function(q){var e=mk[q.id].getElement();if(e)e.style.display='none'});
      var h=o.g.length<4?o.g.map(function(q){return '<i data-id="'+q.id+'" title="'+esc(q.t)+'" style="background:'+C[q.st]+'">'+q.n+'</i>'}).join(''):cats(o).map(function(c){return '<i style="background:'+C[c]+'">'+PRE[c]+' '+o.g.filter(function(q){return q.st===c}).length+'곳</i>'}).join('');
      var m=L.marker(map.layerPointToLatLng([o.x,o.y]),{icon:L.divIcon({className:'',iconSize:[0,0],html:'<div class="dm-cl">'+h+'</div>'}),zIndexOffset:500,keyboard:false});
      m.on('click',function(ev){L.DomEvent.stopPropagation(ev);var t=ev.originalEvent&&ev.originalEvent.target,i=t&&t.closest&&t.closest('[data-id]');if(i){show(by[i.dataset.id],false);return}
        map.flyToBounds(L.latLngBounds(o.g.map(function(q){return [q.lat,q.lng]})).pad(.3),{maxZoom:Math.min(18,z+2),duration:.5})});
      clL.addLayer(m)})}
  var names=declutter;declutter=function(){clusterPins();names()};
  document.addEventListener('visibilitychange',function(){if(!document.hidden)declutter()});if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',function(){names()});
    var y0=null,dy=0;
    pop.addEventListener('touchstart',function(e){if(getComputedStyle(pop).position!=='fixed')return;if(pop.scrollTop>0)return;y0=e.touches[0].clientY;dy=0;pop.style.transition='none'},{passive:true});
    pop.addEventListener('touchmove',function(e){if(y0==null)return;dy=e.touches[0].clientY-y0;if(dy>0)pop.style.transform='translateY('+dy+'px)'},{passive:true});
    pop.addEventListener('touchend',function(){if(y0==null)return;pop.style.transition='';pop.style.transform='';if(dy>70){var x=pop.querySelector('.x');if(x)x.click();else pop.hidden=true;pop.classList.remove('full')}else if(dy<-40)pop.classList.add('full');y0=null},{passive:true});
    new MutationObserver(function(){if(pop.hidden)pop.classList.remove('full')}).observe(pop,{attributes:true,attributeFilter:['hidden']});
  map.on('zoomend moveend',declutter);
  function vis(p){return wkOn?!!p._wk&&(nwOn||!p._wk.nw):on[p.st]}
  function selPin(id){if(sel&&mk[sel]){var q=by[sel];mk[sel].setIcon(icon(q,false));mk[sel].setZIndexOffset(sel==='station'?600:300)}sel=id;if(id&&mk[id]){var p=by[id];mk[id].setIcon(icon(p,true));mk[id].setZIndexOffset(900)}}
  function wh(p){return p.when.indexOf(NM[p.st]+' · ')?p.when:p.when.slice(NM[p.st].length+3)}
  function detail(p){var k=(p.k||[]).map(function(r){return '<div'+(String(r[1]).length<27?' class="s"':'')+'><dt>'+esc(r[0])+'</dt><dd>'+esc(r[1])+'</dd></div>'}).join('');
    return '<p>'+esc(p.d)+'</p>'+(k?'<dl class="dm-kv">'+k+'</dl>':'')+'<p class="dm-foot">'+(p.approx?'지도 위치는 대략이에요. ':'')+(p.u?'출처: <a href="'+esc(p.u)+'" target="_blank" rel="noopener">'+esc(p.src||'원문')+'</a>':p.src?'출처: '+esc(p.src):'')+'</p>'}
  function steps(p){var n=p.step||{plan:1,ing:2,life:3}[p.st];if(!n)return '';return '<div class="dm-stg" style="--c:'+C[p.st]+'">'+['계획','공사','완공·운영'].map(function(t,i){return (i?'<b class="'+(i<n?'on':'')+'"></b>':'')+'<span class="'+(i<n?'on':'')+'"><i></i>'+t+'</span>'}).join('')+'</div>'}
  function show(p,fly,bk){if(!p)return;if(desk())bk=1;selPin(p.id);
    pop.innerHTML='<button type="button" class="x" aria-label="닫기">×</button>'+(bk?'<button type="button" class="dm-back">← 목록으로</button>':'')+'<b>'+(p.id==='station'?'':p.n+'. ')+esc(p.t)+'</b><div class="dm-now"><span style="color:'+C[p.st]+'">'+(p.step===3&&p.st!=='life'?'완공, 입주 전':NM[p.st])+'</span> '+esc(wh(p))+'</div>'+steps(p)+detail(p);
    pop.hidden=false;bindX();dock();
    if(bk){backY=null;pop.querySelector('.dm-back').onclick=function(){pop.hidden=true;selPin(null);if(desk()){dock();declutter()}var r=document.getElementById('dm-'+p.id);if(!r)return;var d=r.closest('.dm-rest');if(d)d.open=true;if(desk()){var b=r.getBoundingClientRect(),s=r.querySelector('summary');if(b.top<110||b.bottom>window.innerHeight-20)r.scrollIntoView({block:'center'});if(s)s.focus({preventScroll:true})}else r.scrollIntoView({block:'center'});r.classList.add('hl');setTimeout(function(){r.classList.remove('hl')},1600)}}
    declutter();place(p,fly)}
  function labels(){el.classList.remove('nolabel');el.classList.toggle('zlo',map.getZoom()<15);el.classList.toggle('zfar',map.getZoom()<13);el.classList.toggle('dm-mlo',window.innerWidth<=700&&map.getZoom()<16);declutter();if(typeof hoodVis==='function')hoodVis()}
  map.on('zoomend',labels);window.addEventListener('resize',labels);map.on('click',function(){if(!pop.hidden&&!PC.matches)closePop()});

  function li(p){var m=/^(.+?)\s*\(([^()]+)\)$/.exec(p.t),w=p._wk;
    return '<li id="dm-'+p.id+'"><details class="dm-more"><summary><span class="dm-n" style="background:'+(p.id==='station'?'#007db0':C[p.st])+'">'+p.n+'</span><span class="dm-tx"><b>'+esc(m?m[1]:p.t)+(m?' <small>'+esc(m[2])+'</small>':'')+'</b><span class="dm-when">'+esc(wh(p))+(w&&!wkOn?' · <i class="dm-wk">'+(w.nw?'새로 넣음':'이번 주 바뀜')+'</i>':'')+'</span>'+(wkOn&&w&&w[0]?'<span class="dm-chg">'+(w.nw?'':'<b>'+esc(w[0])+'</b> ')+esc(w[1]||(/^.*?[요다]\.(?=\s|$)/.exec(p.d||'')||[''])[0])+'</span>':'')+'</span></summary><div class="dm-de">'+detail(p)+'</div></details><button type="button" class="dm-loc" data-id="'+p.id+'" aria-label="'+esc(p.s)+', 지도에서 보기"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 18s6-5.6 6-10a6 6 0 1 0-12 0c0 4.4 6 10 6 10z"/><circle cx="10" cy="8" r="2.2"/></svg></button></li>'}
  function chipSync(){chips.querySelectorAll('button[data-f]').forEach(function(b){var f=b.dataset.f;b.setAttribute('aria-pressed',f==='wk'?wkOn:!wkOn&&!!on[f])})}
  function pins(){
    ord.forEach(function(p){var m=mk[p.id];if(vis(p)){if(!map.hasLayer(m))m.addTo(map)}else if(map.hasLayer(m))map.removeLayer(m)});
    function tog(l,v){if(v){if(!map.hasLayer(l))l.addTo(map)}else if(map.hasLayer(l))map.removeLayer(l)}
    ln.forEach(function(l){var p=by[l._sid];tog(l,p&&vis(p))});
    bk.forEach(function(g,i){var z=BZ[BK[i].z||'gz'],p=by[z];tog(g,z===''||(p&&vis(p)))});
    Object.keys(ar).forEach(function(id){tog(ar[id],vis(by[id]))});
    declutter();if(sel&&!vis(by[sel])){pop.hidden=true;selPin(null);dock()}}
  function render(){chipSync();nwOn=false;pins();
    var h='',GN={ing:'공사 중',plan:'계획·예정',sale:'분양·청약',life:'운영 중인 생활 시설'},N=8;
    CATS.forEach(function(c){var a=ord.filter(function(p){return p.st===c&&vis(p)}),cut=!wkOn&&a.length>N+3?N:a.length;if(!a.length)return;
      h+='<section class="dm-sec"><h3 class="dm-group"><i style="background:'+C[c]+'"></i>'+GN[c]+' <span>'+a.length+'</span></h3><ol class="dm-list">'+a.slice(0,cut).map(li).join('')+'</ol>'+(cut<a.length?'<details class="dm-rest"><summary>'+GN[c]+' '+(a.length-cut)+'곳 더 보기</summary><ol class="dm-list">'+a.slice(cut).map(li).join('')+'</ol></details>':'')+'</section>'});
    var nw=wkOn?ord.filter(function(p){return p._wk&&p._wk.nw}).sort(function(a,b){return a.km-b.km}):[];
    if(nw.length)h+='<details class="dm-rest dm-new"><summary>지도에 새로 넣은 '+nw.length+'곳 보기</summary><h3 class="dm-group">지도에 새로 넣은 곳 <span>'+nw.length+'</span></h3><ol class="dm-list">'+nw.map(li).join('')+'</ol></details>';
    box.innerHTML='<p class="dm-lh">'+(wkOn?'최근 7일 동안 바뀐 곳이에요':'역에서 가까운 순이에요')+'<span class="dm-tip">핀이나 이름을 누르면 여기에 자세한 내용이 나와요</span></p>'+(h||'<p class="dm-lh">위에서 볼 종류를 골라 주세요.</p>');
    var nd=box.querySelector('.dm-new');if(nd)nd.addEventListener('toggle',function(){nwOn=nd.open;pins()})}
  function toMap(){if(desk()){if(window.scrollY>topY())window.scrollTo({top:topY(),behavior:'instant'});return}var t=stage.getBoundingClientRect().top,b=document.querySelector('.tabs').getBoundingClientRect();window.scrollTo({top:window.scrollY+t-b.height,behavior:'instant'})}
  (function(){var n={wk:0,hood:0};S.forEach(function(p){n[p.st]=(n[p.st]||0)+1;if(p._wk&&!p._wk.nw)n.wk++});((window.DEV_HOOD||{}).items||[]).forEach(function(x){if(x.st==='ing')n.hood++});
    chips.querySelectorAll('button[data-f]').forEach(function(b){var f=b.dataset.f,c=document.createElement('small');c.textContent=n[f]||'';b.appendChild(c);if(f==='wk'&&!n.wk)b.hidden=true})})();
  chips.addEventListener('click',function(e){var b=e.target.closest('button[data-f]');if(!b)return;var f=b.dataset.f;
    if(f==='wk'){window.__dmWk(!wkOn);return}
    if(wkOn){wkOn=false;on[f]=true}else on[f]=!on[f];
    render();if(f==='hood'){if(on.hood&&map.getZoom()<16)map.flyTo(hc||map.getCenter(),16,{duration:.5});else hoodVis()}});
  box.addEventListener('click',function(e){var b=e.target.closest('.dm-loc');if(b){toMap();show(by[b.dataset.id],true,1);return}
    var s=desk()&&e.target.closest('.dm-more>summary');if(!s)return;e.preventDefault();show(by[s.closest('li').id.slice(3)],true,1);pop.querySelector('.dm-back').focus({preventScroll:true})});
  (function(){var h=null;function off(){if(!h)return;var e=el.querySelector('.hov');if(e)e.classList.remove('hov');if(h!==sel)mk[h].setZIndexOffset(h==='station'?600:300);h=null}
    box.addEventListener('mouseover',function(e){if(!desk())return;var r=e.target.closest('.dm-list>li'),id=r&&r.id.slice(3);if(id===h)return;off();if(!id||!mk[id])return;h=id;var m=mk[id].getElement(),i=m&&m.style.display!=='none'?m.firstChild:el.querySelector('.dm-cl i[data-id="'+id+'"]');if(i)i.classList.add('hov');if(m)mk[id].setZIndexOffset(900)});
    box.addEventListener('mouseleave',off)})();
  render();dock();
  window.__dmWk=function(v,go){if(wkOn!==!!v){wkOn=!!v;render()}if(go){pop.hidden=true;selPin(null);listY=null;dock();if(desk()){toMap();return}box.style.scrollMarginTop='56px';box.scrollIntoView({block:'start'})}};
  window.__dmShow=function(id){var p=by[id];if(!p)return;if(wkOn)wkOn=false;on[p.st]=true;render();toMap();setTimeout(function(){show(p,true)},80)};
  (function(){var fs=function(){return stage.classList.contains('dm-fs')},wheel=function(v){map.scrollWheelZoom[v?'enable':'disable']()};wheel(fs());
    el.addEventListener('mousedown',function(){wheel(true)});el.addEventListener('mouseleave',function(){if(!fs())wheel(false)});
    el.addEventListener('wheel',function(e){if(e.ctrlKey&&!map.scrollWheelZoom.enabled())wheel(true)},{capture:true,passive:true});
    var was=fs();new MutationObserver(function(){if(fs()===was)return;was=fs();wheel(was);dock();if(PC.matches&&!pop.hidden&&sel)setTimeout(function(){if(!pop.hidden&&sel)place(by[sel])},450)}).observe(stage,{attributes:true,attributeFilter:['class']})})();
  var fitted=false,tallT=0;function ensure(){if(el.offsetWidth&&!fitted){fitted=true;map.invalidateSize();map.setView([37.4120,126.9840],15);labels()}else if(el.offsetWidth)map.invalidateSize({pan:Date.now()>tallT})}
  if(window.IntersectionObserver)new IntersectionObserver(function(q){var t=!q[q.length-1].isIntersecting;if(stage.classList.contains('dm-tall')!==t){tallT=Date.now()+400;stage.classList.toggle('dm-tall',t)}}).observe(document.querySelector('header.top'));
  new ResizeObserver(ensure).observe(el);ensure();
};
