const sb=supabase.createClient(CFG.url,CFG.key);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const set=(el,h)=>{if(el._h!==h){el._h=h;el.innerHTML=h}};
const todayStr=()=>new Date().toLocaleDateString('en-CA',{timeZone:'Africa/Tunis'});
const hm=(t,m=0)=>{const[h,i]=t.slice(0,5).split(':').map(Number),x=(h*60+i+m+1440)%1440;return String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0')};
const ST={wait:'En attente',present:'Présent(e)',arrived:'Chauffeur arrivé',picked:'Ramassé(e)',dropped:'Déposé(e)',absent:'Absent(e)'};
const DIR={to_work:'Aller',to_home:'Retour'};
function dist(a,b){const R=6371000,t=Math.PI/180,p=(b.lat-a.lat)*t,l=(b.lng-a.lng)*t,x=Math.sin(p/2)**2+Math.cos(a.lat*t)*Math.cos(b.lat*t)*Math.sin(l/2)**2;return 2*R*Math.asin(Math.sqrt(x))}
const ico=(h,c)=>L.divIcon({className:'',html:`<div class="pin" style="background:${c||'#000'}">${h||''}</div>`,iconSize:[30,30],iconAnchor:[15,15]});
function mkMap(id){const m=L.map(id,{zoomControl:false}).setView([CFG.office.lat,CFG.office.lng],12);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(m);
L.marker([CFG.office.lat,CFG.office.lng],{icon:ico('🏢')}).addTo(m).bindPopup('Bureau');return m}
const AUTH=`<div id="auth" class="auth" hidden><div class="box"><h1>Transport du personnel</h1><input id="ae" type="email" placeholder="Email" autocomplete="username"><input id="ap" type="password" placeholder="Mot de passe (6 caractères min.)" autocomplete="current-password"><div id="am" class="mut" style="margin:6px 0"></div><button id="al" class="btn">Se connecter</button><button id="as" class="btn sec" style="margin-top:8px">Créer un compte</button><button id="ao" class="btn sec" style="margin-top:8px" hidden>Se déconnecter</button></div></div>`;
async function boot(role,start){document.body.insertAdjacentHTML('beforeend',AUTH);
const am=t=>$('#am').textContent=t,vis=v=>$('#auth').hidden=!v;
async function enter(){const{data:{session}}=await sb.auth.getSession();
if(!session){vis(true);$('#ao').hidden=true;return}
const{data:p}=await sb.from('profiles').select('role').eq('id',session.user.id).maybeSingle();
if(!p||p.role!==role){vis(true);$('#ao').hidden=false;am(p&&p.role!='none'?'Ce compte est « '+p.role+' » : utilisez l’application correspondante.':'Compte non autorisé : l’admin doit d’abord créer votre fiche avec cet email. Ensuite, reconnectez-vous.');return}
vis(false);start(session.user)}
$('#al').onclick=async()=>{const{error}=await sb.auth.signInWithPassword({email:$('#ae').value.trim(),password:$('#ap').value});error?am(error.message):enter()};
$('#as').onclick=async()=>{const{data,error}=await sb.auth.signUp({email:$('#ae').value.trim(),password:$('#ap').value});if(error)return am(error.message);data.session?enter():am('Compte créé. Confirmez votre email puis connectez-vous.')};
$('#ao').onclick=out;enter()}
async function out(){await sb.auth.signOut();location.reload()}
let _dt;const later=(f,ms=400)=>{clearTimeout(_dt);_dt=setTimeout(f,ms)};
