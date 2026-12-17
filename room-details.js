// V91 — własne szczegóły informacyjne; nie pobiera cen ani dostępności.
(function(){'use strict';
const base='assets/img/';
const rooms={
 double:{name:'Pokój dwuosobowy',title:'DLA 1–2 OSÓB',photos:[['pokoj-4-lozko-podwojne-v91.webp','Pokój nr 4 — łóżko podwójne i łazienka'],['pokoj-2-dwuosobowy-parking-v91.webp','Pokój nr 2 — dwa pojedyncze łóżka'],['pokoj-2-wejscie-lazienka-v91.webp','Pokój nr 2 — wejście do łazienki'],['pokoj-5-TV-biurko-v91.webp','Pokój nr 5 — TV i biurko']],price:'180 zł',desc:'W obiekcie są cztery pokoje dwuosobowe, odpowiednie na wyjazd we dwoje lub delegację. W pokojach dwuosobowych nie ma klimatyzacji.',amenities:['Prywatna łazienka z prysznicem','Wi-Fi','Wspólna kuchnia','Bezpłatny ogrodzony parking','Pościel i ręczniki','Telewizor']},
 triple:{name:'Pokój trzyosobowy',title:'DLA 3 OSÓB',photos:[['pokoj-3-trzyosobowy-v91.webp','Pokój nr 3 — trzy łóżka, TV i biurko']],price:'270 zł',desc:'Przestrzeń dla rodziny lub współpracowników. W obiekcie jest jeden pokój trzyosobowy z klimatyzacją.',amenities:['Klimatyzacja','Prywatna łazienka z prysznicem','Wi-Fi','Wspólna kuchnia','Bezpłatny ogrodzony parking','Pościel i ręczniki']},
 quad:{name:'Pokój czteroosobowy',title:'DLA 4 OSÓB',photos:[['pokoj-7-poddasze-klimatyzacja-v91.webp','Pokój nr 7 — klimatyzacja i łóżka'],['pokoj-7-lazienka-v91.webp','Łazienka pokoju nr 7']],price:'300 zł',desc:'Odpowiedni dla rodzin i ekip pracowniczych. W obiekcie znajdują się dwa pokoje czteroosobowe z klimatyzacją.',amenities:['Klimatyzacja','Prywatna łazienka z prysznicem','Wi-Fi','Wspólna kuchnia','Bezpłatny parking dla aut i busów','Pościel i ręczniki']}
};
const dialog=document.getElementById('rb4-room-dialog'); if(!dialog)return;
const image=document.getElementById('rb4-dialog-image');const counter=document.getElementById('v905-photo-count');
let source=null,active=null,photo=0;
function renderPhoto(){const p=active.photos[photo];image.src=base+p[0];image.alt=p[1];counter.textContent=(photo+1)+' / '+active.photos.length;dialog.querySelector('.v905-gallery-controls').hidden=active.photos.length<2;}
function changePhoto(delta){if(!active)return;photo=(photo+delta+active.photos.length)%active.photos.length;renderPhoto();}
document.querySelectorAll('.rb4-detail-button').forEach(button=>button.addEventListener('click',()=>{
const d=rooms[button.dataset.room];if(!d)return;active=d;source=button;photo=0;
document.getElementById('rb4-dialog-title').textContent=d.name;
document.getElementById('rb4-dialog-eyebrow').textContent=d.title;
document.getElementById('rb4-dialog-desc').textContent=d.desc;
document.getElementById('rb4-dialog-price').textContent=d.price;
renderPhoto();
const list=document.getElementById('rb4-dialog-amenities');list.replaceChildren(...d.amenities.map(x=>{const li=document.createElement('li');li.textContent=x;return li;}));
if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
}));
function close(){if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open');if(source)source.focus();}
dialog.querySelector('[data-close-dialog]').addEventListener('click',close);
dialog.addEventListener('click',e=>{if(e.target===dialog)close();});
dialog.querySelector('.v905-gallery-prev').addEventListener('click',()=>changePhoto(-1));
dialog.querySelector('.v905-gallery-next').addEventListener('click',()=>changePhoto(1));
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight')changePhoto(1);if(e.key==='ArrowLeft')changePhoto(-1);});
dialog.querySelector('.rb4-go-book').addEventListener('click',()=>{close();document.getElementById('rb4-booking-form').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});});
})();
