/* V90.2: jeden moduł Roomadmin. Kalendarz ogólny nieaktywny u dostawcy. */
(function () {
  'use strict';
  var id='ra-reservation-form-v2-2da0a8ee905dc7a89e887fc754fbf466';
  var sender='reservation-form-2da0a8ee905dc7a89e887fc754fbf466';
  function ready() {
    var frame=document.getElementById(id);
    if (!frame) return;
    function setup() {
      try { frame.contentWindow.postMessage({
        location:window.location.toString(),
        setup:{autoHeight:true,senderName:sender}
      },'https://roomadmin.pl'); } catch(e) {}
    }
    frame.addEventListener('load',setup);setup();
    var interval=setInterval(setup,1000);
    window.addEventListener('pagehide',function(){clearInterval(interval);});
    window.addEventListener('message',function(event){
      if(event.origin!=='https://roomadmin.pl' || event.source!==frame.contentWindow) return;
      var data=event.data;
      if(!data || data.sender!==sender) return;
      if(typeof data.height==='number' && Number.isFinite(data.height) && data.height>50 && data.height<6000) frame.style.height=(data.height+12)+'px';
      if(data.event && data.event.name==='widget.scrollup.requested') frame.scrollIntoView({behavior:'smooth',block:'start'});
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',ready);
  else ready();
})();
