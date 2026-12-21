window.__LDFAST=1;
(()=>{const DB=window.__DB||(window.__DB={members:[],logs:[],checkins:[],quests:[],state:[]});DB.links=DB.links||[];DB.invites=DB.invites||[];
const pk={logs:['id'],checkins:['owner','date'],quests:['owner','date'],state:['owner','key'],members:['user_id']};
let sess=window.__SESS||null;window.__CH=[];
function Q(t){this.t=t;this.f=[];this.op='select';this.single=false}
Q.prototype.select=function(){return this};Q.prototype.eq=function(k,v){this.f.push([k,v]);return this};
Q.prototype.maybeSingle=function(){this.single=true;return this};
Q.prototype.upsert=function(r){this.op='upsert';this.r=r;return this};Q.prototype.insert=function(r){this.op='insert';this.r=r;return this};
Q.prototype.delete=function(){this.op='delete';return this};Q.prototype.or=function(x){const m=x.match(/a\.eq\.([^,]+),b\.eq\.([^)]+)/);if(m){const A=m[1],B=m[2];this.f.push(['__or',[A,B]])}return this};
Q.prototype.then=function(res,rej){if(Array.isArray(this.r)&&(this.op==='insert')){const T0=DB[this.t]||(DB[this.t]=[]);this.r.forEach(r=>{T0.push({...r,owner:r.owner||sess.user.id});window.__LOG&&window.__LOG.push([this.t,r])});return Promise.resolve({data:null,error:null}).then(res,rej)}const T=DB[this.t]||(DB[this.t]=[]);const m=x=>this.f.every(([k,v])=>k==='__or'?((x.a===v[0]&&x.b===v[1])||(x.a===v[1]&&x.b===v[0])):x[k]===v);let out={data:null,error:null};
 if(this.op==='select'){const d=T.filter(m);out.data=this.single?(d[0]||null):d}
 else if(this.op==='upsert'||this.op==='insert'){const r={...this.r};if(this.t!=='members'&&!r.owner)r.owner=sess.user.id;const i=T.findIndex(x=>pk[this.t].every(k=>x[k]===r[k]));
  if(this.op==='insert'&&(i>=0||(this.t==='members'&&(r.app!=='gym'&&(T.length>=3||T.some(x=>x.app===r.app))))))out.error={message:'duplicate'};else{if(i>=0)T[i]=r;else T.push(r);window.__LOG&&window.__LOG.push([this.t,r])}}
 else if(this.op==='delete'){DB[this.t]=T.filter(x=>!m(x))}
 return Promise.resolve(out).then(res,rej)};
window.supabase={createClient:()=>({auth:{resetPasswordForEmail:async(e,o)=>{window.__LOG.push(['reset',e,o&&o.redirectTo]);return {error:null}},updateUser:async(u)=>{window.__LOG.push(['upd',!!u.password]);return {data:{},error:null}},getSession:async()=>({data:{session:sess}}),
 signInWithPassword:async({email,password})=>{const u=(window.__USERS||{})[email];if(!u||u.p!==password)return {data:{},error:{message:'Invalid login credentials'}};sess={user:{id:u.id}};return {data:{session:sess},error:null}},
 signUp:async({email,password})=>({data:{session:null},error:null}),resend:async(o)=>{window.__LOG.push(['resend',o.email]);return {error:null}},verifyOtp:async({email,token})=>token==='123456'?(sess={user:{id:'u-'+email.split('@')[0]}},{data:{session:sess},error:null}):({data:{},error:{message:'Token has expired or is invalid'}}),signOut:async()=>{sess=null}},
 rpc:async(n,args)=>{const me=sess&&sess.user.id;
 if(n==='delete_me'){const m=DB.members.find(x=>x.user_id===me);if(!m||m.app!=='gym')return {data:'La suppression depuis l’appli est réservée aux comptes Gymonsters.',error:null};for(const t of ['logs','checkins','quests','state'])DB[t]=DB[t].filter(x=>x.owner!==me);DB.members=DB.members.filter(x=>x.user_id!==me);DB.links=DB.links.filter(l=>l.a!==me&&l.b!==me);return {data:'ok',error:null}}
 DB.challenges=DB.challenges||[];
 if(n==='challenge_send'){const t=args.target;if(!t||t===me)return {data:{err:'Invitation impossible.'},error:null};if(DB.links.some(l=>(l.a===me&&l.b===t)||(l.a===t&&l.b===me)))return {data:{err:'Vous êtes déjà en duel.'},error:null};
  if(DB.challenges.some(c=>c.status==='pending'&&((c.frm===me&&c.too===t)||(c.frm===t&&c.too===me))))return {data:{err:'Une invitation est déjà en attente entre vous.'},error:null};
  if(DB.challenges.filter(c=>c.frm===me&&c.status==='pending').length>=3)return {data:{err:'Tu as déjà 3 invitations en attente.'},error:null};DB.challenges.push({frm:me,too:t,status:'pending',at:new Date().toISOString()});return {data:{ok:true},error:null}}
 if(n==='challenge_answer'){const c=DB.challenges.find(c=>c.frm===args.sender&&c.too===me&&c.status==='pending');if(!c)return {data:{err:'Cette invitation n’est plus valable.'},error:null};c.status=args.accept?'accepted':'declined';if(!args.accept)return {data:{ok:true},error:null};
  const d=new Date();d.setHours(12);const day=(d.getDay()+6)%7;d.setDate(d.getDate()-day+7);const st=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');DB.links.push({a:me,b:args.sender,starts:st});return {data:{ok:true,starts:st},error:null}}
 if(n==='challenge_cancel'){DB.challenges.forEach(c=>{if(c.frm===me&&c.too===args.target&&c.status==='pending')c.status='cancelled'});return {data:{ok:true},error:null}}
 if(n==='challenges_mine'){return {data:DB.challenges.filter(c=>c.status==='pending'&&(c.frm===me||c.too===me)).map(c=>{const o=c.frm===me?c.too:c.frm;return {dir:c.frm===me?'out':'in',uid:o,name:(DB.members.find(x=>x.user_id===o)||{}).name,at:c.at}}),error:null}}
 if(n==='my_invite'){let r=DB.invites.find(x=>x.owner===me);if(!r){r={owner:me,code:(me.replace(/[^a-z]/g,'').toUpperCase()+'XXXXXX').slice(0,6)};DB.invites.push(r)}return {data:r.code,error:null}}
 if(n==='friends'){return {data:DB.links.filter(l=>l.a===me||l.b===me).map(l=>{const o=l.a===me?l.b:l.a,m=DB.members.find(x=>x.user_id===o)||{};return {uid:o,name:m.name,app:m.app,starts:l.starts||null}}),error:null}}
 if(n==='join_invite'){const c=String(args.p||'').toUpperCase().replace(/[^A-Z0-9]/g,''),r=DB.invites.find(x=>x.code===c);if(!r)return {data:{err:'Code inconnu. Vérifie les 6 caractères.'},error:null};if(r.owner===me)return {data:{err:'C’est ton propre code : envoie-le à ton ami.'},error:null};
  if(DB.links.some(l=>(l.a===me&&l.b===r.owner)||(l.b===me&&l.a===r.owner)))return {data:{err:'Vous êtes déjà en duel.'},error:null};DB.links.push({a:me,b:r.owner});return {data:{ok:true,name:(DB.members.find(x=>x.user_id===r.owner)||{}).name},error:null}}
 return n==='league'?{data:DB.members.map(m=>{const s=DB.state.find(x=>x.owner===m.user_id&&x.key==='duel');const d=s?s.data:{};return {app:m.app,name:m.name,lvl:d.lvl||0,crea:d.crea||null,status:d.status||null,wk:d.wk||{},uid:m.user_id}}),error:null}:{data:null,error:{message:'no'}}},
 from:t=>new Q(t),channel:n=>({on(a,b,cb){window.__CH.push([n,b,cb]);return this},subscribe(){return this}})})};})();
