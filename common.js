import {firebaseConfig} from './config.js';
const V='https://www.gstatic.com/firebasejs/12.0.0/firebase-';
const [{initializeApp},A,F]=await Promise.all(['app','auth','firestore'].map(n=>import(V+n+'.js')));
const app=initializeApp(firebaseConfig);
export {A,F};
export const auth=A.getAuth(app), db=F.getFirestore(app);
export const $=id=>document.getElementById(id);
export const today=()=>new Date(Date.now()+19800000).toISOString().slice(0,10);
export const ref=(...p)=>F.doc(db,...p);
export const read=async(...p)=>(await F.getDoc(ref(...p))).data();
export const el=(tag,text,parent)=>{const e=document.createElement(tag);e.textContent=text;parent.append(e);return e};
export function login(hd){
  const g=new A.GoogleAuthProvider();
  g.setCustomParameters(hd?{hd,prompt:'select_account'}:{prompt:'select_account'});
  return A.signInWithPopup(auth,g);
}

export const INSTA='https://www.instagram.com/asciee_sastra';
const norm=s=>String(s??'').toLowerCase().replace(/\s+/g,' ').trim();
export const correct=(t='one',key,a)=>t!=='feedback'&&norm(a)!==''&&(t==='text'?String(key).split('|').map(norm).includes(norm(a)):String(a)===String(key));
export const week=d=>{const t=new Date(d+'T00:00:00Z');t.setUTCDate(t.getUTCDate()-(t.getUTCDay()+6)%7);return t.toISOString().slice(0,10)};
export const shown=(q,a)=>q.t==='text'||q.t==='feedback'?a||'':String(a??'').split(q.t==='text'?'|':',').filter(x=>x!=='').map(j=>q.o[j]).join('; ');
export const lists=(all,d)=>{const top=(f,k)=>all.filter(f).sort((a,b)=>b[k]-a[k]||a.name.localeCompare(b.name)).slice(0,30).map(r=>({name:r.name,regNo:r.regNo,points:r[k]}));
  return {week:d?top(r=>r.wk===week(d),'wp'):[],month:d?top(r=>r.mo===d.slice(0,7),'mp'):[],overall:top(()=>true,'total')}};
export function sheet(title){
  document.querySelector('.sheet')?.remove();
  const o=el('div','',document.body);o.className='sheet';const p=el('div','',o);
  el('button','✕ Close',p).onclick=()=>o.remove();el('h2',title,p);return el('div','',p);
}

export const ranked=a=>a.map(r=>({...r,rank:1+a.filter(x=>x.points>r.points).length}));
// right[i] is 1 or 0, secs[i] is the whole seconds spent on question i
export const points=(day,right,secs,streak)=>Math.round(right.reduce((n,r,i)=>n+r*(100+20*Math.max(0,1-secs[i]/day.times[i])),0)*({Easy:1,Medium:1.5,Hard:2}[day.level])*(1+Math.min(streak-1,5)*.05));
