(function(){
  if(window.__wiryeUI)return;window.__wiryeUI=1;
  var ST=[
    ['정부과천청사','4호선 환승 · 시작역',37.42632,126.98973,'ok'],
    ['양재시민의숲','신분당선 환승 · B·C라인 갈림',37.4704,127.0384,'ok'],
    ['역삼','2호선 환승',37.5006,127.0364,'ok'],['언주','9호선 환승',37.5073,127.034,'ok'],
    ['학동','7호선 환승',37.5143,127.0317,'ok'],['압구정','3호선 환승 · B라인 끝',37.5274,127.0283,'ok'],
    ['구룡','수인분당선 환승',37.4867,127.0592,'ok'],['수서','3호선·수인분당선·GTX-A·SRT 환승',37.4875,127.1015,'ok'],
    ['자곡(가칭)','',37.474,127.104,'ok'],['세곡(가칭)','',37.465,127.109,'ok'],
    ['복정','8호선·수인분당선 환승',37.4708,127.1269,'ok'],['법조타운(가칭)','C라인 끝',37.4855,127.1225,'ok'],
    ['정보타운역 환승(예상)','4호선 정보타운역과 환승 예상 · 의왕 연장 계획, 정확한 노선·역 위치 미정',37.41245,126.97955,'plan'],
    ['의왕역','1호선 환승 · 의왕 연장 끝(계획)',37.3207,126.9481,'plan']
  ];
  var css=document.createElement('style');css.textContent='.wr-lb{background:var(--bg,#fff);border:1px solid #0b8f8f;color:#0b5e5e;font:600 11px/1.2 inherit;padding:1px 5px;border-radius:6px;box-shadow:none;white-space:nowrap}.wr-lb.plan{border-style:dashed;color:#3d6f6f}.wr-lb::before{display:none}.wr-lb.stn{visibility:hidden}.wr-near .wr-lb.stn{visibility:visible}.wr-hide .wr-lb:not(.plan){display:none}.leaflet-wirye-pane .leaflet-interactive{cursor:pointer}';
  document.head.appendChild(css);
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function legend(){var lg=document.querySelector('.dm-legend div');if(!lg||lg.querySelector('.wr-lg'))return;
    [['solid','위례과천선 확정'],['dash','위례과천선 계획'],['dot','위례과천선 요구안']].forEach(function(r){var sp=document.createElement('span');sp.className='wr-lg';
      sp.innerHTML='<i style="width:16px;height:0;border-radius:0;border-top:3px '+(r[0]==='solid'?'solid #0b8f8f':r[0]==='dash'?'dashed #0b8f8f':'dotted #7a8a8a')+'"></i>'+r[1];lg.appendChild(sp)})}
  function go(){var map=window.__dmMap,L=window.L;if(!map||!L)return setTimeout(go,300);
    if(!map.getPane('wirye')){map.createPane('wirye');map.getPane('wirye').style.zIndex=640;map.createPane('wiryeStn');map.getPane('wiryeStn').style.zIndex=590}
    var g=L.layerGroup();
    ST.forEach(function(s){var plan=s[4]==='plan',stn=s[0].indexOf('정보타운역')===0;
      var m=L.circleMarker([s[2],s[3]],{pane:stn?'wiryeStn':'wirye',radius:stn?19:plan?6.5:5.5,color:'#0b8f8f',weight:stn?3:2.5,fillColor:'#fff',fillOpacity:stn?.55:1,dashArray:stn?'6 4':plan?'3 3':null});
      m.bindTooltip(stn?'위례과천선 환승(예상)':s[0],{permanent:true,pane:'tooltipPane',direction:stn?'left':'right',offset:stn?[-22,0]:[7,0],className:'wr-lb'+(plan?' plan':'')+(stn?' stn':'')});
      m.on('click',function(e){L.DomEvent.stopPropagation(e);var pop=document.getElementById('dm-pop');var tx=(s[1]?esc(s[1])+'<br>':'')+(plan?'계획 단계 · 제5차 국가철도망 계획안(2026.12.4), 연말 확정·고시 전':'확정 노선(본선 대안1) · 역 이름은 가칭, 정확한 위치는 사업자 제안 과정에서 정함');
        if(!pop){L.popup({maxWidth:240}).setLatLng(e.latlng).setContent('<b>위례과천선 '+esc(s[0])+'</b><br>'+tx).openOn(map);return}
        pop.innerHTML='<button type="button" class="x" aria-label="닫기">×</button><b>위례과천선 '+esc(s[0])+'</b><span style="color:#0b8f8f;font-weight:800">'+(plan?'계획':'확정 노선')+'</span><br>'+tx;pop.hidden=false;var x=pop.querySelector('.x');if(x)x.onclick=function(){pop.hidden=true}});
      g.addLayer(m)});
    function lineOn(){var on=false;map.eachLayer(function(l){if(l._sid==='wirye'&&l.getLatLngs)on=true});return on}
    function sync(){var on=lineOn();if(on&&!map.hasLayer(g))g.addTo(map);else if(!on&&map.hasLayer(g))map.removeLayer(g);
      var el=map.getContainer();el.classList.toggle('wr-hide',map.getZoom()<12);el.classList.toggle('wr-near',map.getZoom()>=16)}
    map.on('layeradd layerremove zoomend',function(e){if(e&&e.layer&&g.hasLayer&&(e.layer===g||g.hasLayer(e.layer)))return;sync()});
    sync();var t=0;(function lg(){legend();if(!document.querySelector('.wr-lg')&&++t<30)setTimeout(lg,500)})()}
  go();
})();
