/* ปุ่มโหมดตารางของผู้คุม */
choices('modes',MODES,'mode');choices('cells',CELLS,'cell');
for(const [v,f] of Object.entries(FLOORS))btn($('floors'),f[0],()=>{S.floors[S.scene]=v;commit()}).dataset.floor=v;
for(const color of TOKEN_COLORS){const b=btn($('colors'),'',()=>change(k=>k.color=color));b.style.background=color;b.dataset.color=color;b.setAttribute('aria-label','สีวงกลม '+color)}

/* เรียกจาก renderDesk() */
function renderGridControls(){
 $('gridOptions').hidden=!gridOn();
 document.querySelectorAll('[data-floor]').forEach(b=>b.classList.toggle('on',gridOn()&&b.dataset.floor===floorOf()));
 const k=tok();
 $('markerColor').hidden=!gridOn()||!k;
 if(k)document.querySelectorAll('[data-color]').forEach(b=>b.classList.toggle('on',b.dataset.color===tokenColor(k)));
}
