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
