/* Instalar la app desde la portada (mismo comportamiento que en carros) */
(function(){
const $=s=>document.querySelector(s);
document.head.insertAdjacentHTML("beforeend","<style>"+".inst.arriba{align-items:flex-start}.inst.abajo{align-items:flex-end}\n.inst .ib{display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,#0B1F3F,#163a78);color:#fff;border-radius:18px;padding:14px 14px;font-size:14.5px;line-height:1.4;text-align:left;box-shadow:0 12px 30px rgba(0,0,0,.35);border:1.5px solid var(--gold)}\n.inst .ib img{width:44px;height:44px;border-radius:11px;flex:none}\n.inst .ib div{flex:1}.inst .ib b{color:#F2C94C}\n.inst .ib{align-items:flex-start!important}\n.inst .ib .tt{display:block;color:#fff!important;font-size:15px;line-height:1.3;margin-bottom:4px}\n.inst .ib .st{display:block;font-size:13px;color:#C9D3E6;margin-bottom:6px}\n.inst .ib ol{list-style:decimal!important;margin:0!important;padding-left:18px!important;text-align:left;font-size:13.5px;line-height:1.45}\n.inst .ib li::marker{color:#F2C94C;font-weight:800}\n.inst .ib li{display:list-item!important;padding:0!important;border:0!important;color:#fff!important;font-size:13.5px!important;margin-bottom:3px}\n.inst .ib .sym{background:rgba(255,255,255,.15)!important}\n.inst .ib .sym svg{stroke:#fff!important}\n.inst .ib button{flex:none;color:#A9B6CF;font-size:16px;padding:4px 6px}\n.inst .flecha2{text-align:center;font-size:40px;font-weight:900;color:#F2C94C;animation:fl 1s ease-in-out infinite;text-shadow:0 2px 8px rgba(0,0,0,.4)}\n.inst.arriba .flecha2{position:absolute;top:2px;right:18px}\n.inst.arriba .card{margin-top:46px}\n.inst{position:fixed;inset:0;background:rgba(11,31,63,.62);z-index:80;display:none;align-items:flex-end;justify-content:center}\n.inst.on{display:flex}\n.inst .card{background:transparent!important;box-shadow:none!important;width:100%;max-width:440px;border-radius:26px 26px 0 0;padding:26px 22px calc(24px + env(safe-area-inset-bottom));text-align:center;animation:instUp .35s cubic-bezier(.2,.9,.3,1.1)}\n.inst .ic{width:88px;height:88px;border-radius:22px;box-shadow:0 10px 24px rgba(11,31,63,.25);margin:0 auto 14px;display:block}\n.inst h2{font-family:Kanit;color:var(--navy);font-size:25px;font-weight:600}\n.inst p.lead{color:var(--muted);font-size:14px;line-height:1.5;margin:6px 0 18px}\n.inst ol{list-style:none;text-align:left;margin:0 0 18px;padding:0}\n.inst li{display:flex;align-items:center;gap:12px;padding:11px 0;border-bottom:1px solid var(--line);font-size:14.5px;color:var(--ink)}\n.inst li:last-child{border:0}\n.inst li .n{flex:0 0 28px;height:28px;border-radius:50%;background:var(--navy);color:#fff;font-weight:700;font-size:13px;display:grid;place-items:center}\n.inst li .sym{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:8px;background:#EEF2FA;vertical-align:middle;margin:0 2px}\n.inst .later{display:block;width:100%;margin-top:10px;color:var(--muted);font-size:13.5px;padding:8px}\n.inst .flecha{font-size:30px;color:var(--gold);animation:bajar 1s ease-in-out infinite alternate;margin-top:4px}"+".inst,.inst *{box-sizing:border-box}.inst .ib button{background:none;border:0;cursor:pointer;min-width:32px;min-height:32px}.inst .card>.btn{margin-top:12px;border:0;font:700 16px Figtree,sans-serif;cursor:pointer}@keyframes fl{50%{transform:translateY(6px)}}@keyframes instUp{from{transform:translateY(40px)}}.toast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);background:#0a2378;color:#fff;padding:12px 18px;border-radius:10px;z-index:90;max-width:90vw}</style>");
document.body.insertAdjacentHTML("beforeend",'<div class="inst" id="inst"><div class="card" id="instCard"></div></div>');
$("#inst").addEventListener("click",e=>{if(e.target===$("#inst"))cerrarInstalar()});
function toast(t){const d=document.createElement("div");d.className="toast";d.setAttribute("role","status");d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),3500)}
let deferredInstall=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;});
const esApp=()=>{try{return window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}};
const UA=navigator.userAgent||'';
const esIOS=/iphone|ipad|ipod/i.test(UA)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const enAppAjena=/FBAN|FBAV|FB_IAB|Instagram|Line\/|TikTok|musical_ly|BytedanceWebview|WhatsApp|GSA\//i.test(UA);
const esCompu=!esIOS&&!/Android/i.test(UA);
const esSafariMac=/Macintosh/i.test(UA)&&/Safari/i.test(UA)&&!/Chrome|Chromium|Edg\//i.test(UA);
const esSafariIOS=esIOS&&/Safari/i.test(UA)&&!/CriOS|FxiOS|EdgiOS|OPiOS/i.test(UA)&&!enAppAjena;
const ICO_SHARE='<span class="sym"><svg width="16" height="18" fill="none" stroke="#1F4FA3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 11V1.5M4.5 5L8 1.5 11.5 5"/><path d="M5 8H2.5v8.5h11V8H11"/></svg></span>';
const ICO_PLUS='<span class="sym"><svg width="16" height="16" fill="none" stroke="#1F4FA3" stroke-width="2" stroke-linecap="round"><rect x="1.5" y="1.5" width="13" height="13" rx="3"/><path d="M8 5v6M5 8h6"/></svg></span>';
const ICO_DOTS='<span class="sym"><b style="color:#1F4FA3;font-size:15px;line-height:1">⋯</b></span>';
const esSamsung=/SamsungBrowser/i.test(UA);
async function abrirInstalar(espera){
  if(deferredInstall){ return instalarYa(); }
  if(!esIOS&&!enAppAjena&&!espera){ for(let i=0;i<8&&!deferredInstall;i++) await new Promise(r=>setTimeout(r,250)); if(deferredInstall) return instalarYa(); }
  let pasos, pos;
  if(enAppAjena){ pasos=['Abre este link en <b>'+(esIOS?'Safari':'Chrome')+'</b>','Ahí te sale cómo agregarla a tu pantalla']; pos='arriba'; }
  else if(esIOS&&/CriOS/i.test(UA)){ pasos=['Toca el ícono '+ICO_SHARE+' que está arriba, al lado de la dirección','Toca <b>"Agregar a pantalla de inicio"</b>']; pos='arriba'; }
  else if(esIOS){ pasos=['Toca el ícono '+ICO_SHARE+' que está abajo en tu pantalla','Toca <b>"Agregar a inicio"</b>']; pos='abajo'; }
  else if(esCompu&&esSafariMac){ pasos=['Toca el ícono '+ICO_SHARE+' que está arriba a la derecha de Safari','Toca <b>"Agregar al Dock"</b>']; pos='arriba'; }
  else if(esCompu){ pasos=['Toca el ícono de instalar que aparece a la derecha de la barra de dirección','Toca <b>"Instalar"</b>']; pos='arriba'; }
  else if(esSamsung){ pasos=['Toca el ícono <b>≡</b> que está abajo en tu pantalla','Toca <b>"Agregar página a"</b> › <b>"Pantalla de inicio"</b>']; pos='abajo'; }
  else { pasos=['Toca el ícono <b>⋮</b> que está arriba en tu pantalla','Toca <b>"Instalar app"</b>']; pos='arriba'; }
  $('#instCard').innerHTML=`<div class="ib"><img src="/img/app-192.png" alt=""><div><b class="tt">Importa2 App, muy pronto en Google Play y App Store</b><span class="st">Mientras tanto, bájala directamente a tu pantalla en 2 toques:</span><ol>${pasos.map(x=>`<li>${x}</li>`).join('')}</ol></div><button onclick="cerrarInstalar()" aria-label="Cerrar">✕</button></div>${enAppAjena?'<button class="btn gold" style="margin-top:10px" onclick="copiarLink()">Copiar el link</button>':''}<div class="flecha2 ${pos}">${pos==='abajo'?'↓':'↑'}</div>`;
  $('#inst').className='inst on '+pos;
}
async function instalarYa(){ if(!deferredInstall) return; deferredInstall.prompt(); let r={}; try{ r=await deferredInstall.userChoice; }catch(e){} deferredInstall=null; cerrarInstalar(); if(r.outcome==='accepted'){ toast('¡Listo! Importa2 quedó en tu pantalla'); const p=$('#instPill'); if(p) p.style.display='none'; } }
function cerrarInstalar(){ $('#inst').classList.remove('on'); try{localStorage.setItem('i2inst',String(Date.now()))}catch(e){} }
function copiarLink(){ const u='https://importa2.app/'; try{navigator.clipboard.writeText(u);toast('Link copiado. Pégalo en tu navegador.')}catch(e){toast(u)} }
window.addEventListener('appinstalled',()=>{ const p=$('#instPill'); if(p) p.style.display='none'; });
if(esApp()){ const p=$('#instPill'); if(p) p.style.display='none'; }

window.abrirInstalar=()=>abrirInstalar();window.cerrarInstalar=cerrarInstalar;window.copiarLink=copiarLink;
})();
