// Copyright (c) 2026 John Beimfohr. All rights reserved.
/* ---------- calculators: pure functions, no page code ---------- */
const K0={R:8.31446261815324,F:96485.33212,NA:6.02214076e23,h:6.62607015e-34,c:299792458,kB:1.380649e-23,me:0.000548579909065};
/* exact mass and isotope pattern. ISO: symbol -> [[mass, fraction]] */
let ISO=null;const setISO=a=>{ISO={};a.forEach((e,i)=>{const s=EL[i][0],n=e.iso.filter(x=>x[2]>0);const t=n.reduce((q,x)=>q+x[2],0);if(n.length)ISO[s]=n.map(x=>[x[1],x[2]/t])})};
const monoMass=o=>{let m=0;for(const e in o){if(!ISO||!ISO[e])return null;const b=ISO[e].reduce((a,x)=>x[1]>a[1]?x:a);m+=b[0]*o[e]}return m};
function isoPattern(o){if(!ISO)return null;let P=[[0,1]];const conv=(A,B)=>{const m=new Map();for(const[a,p]of A)for(const[b,q]of B){const v=p*q;if(v<1e-9)continue;const k=Math.round(a+b),g=m.get(k)||[0,0];g[0]+=(a+b)*v;g[1]+=v;m.set(k,g)}return[...m.values()].map(g=>[g[0]/g[1],g[1]]).sort((a,b)=>a[0]-b[0])};
  for(const e in o){if(!ISO[e]||o[e]>400)return null;let b=ISO[e],n=o[e],r=null;while(n){if(n&1)r=r?conv(r,b):b;b=conv(b,b);n>>=1}P=conv(P,r)}const mx=Math.max(...P.map(p=>p[1]));return P.map(p=>[p[0],p[1]/mx*100]).filter(p=>p[1]>.05)}
const ADD=[['[M+H]⁺',{H:1},1,1],['[M+Na]⁺',{Na:1},1,1],['[M+K]⁺',{K:1},1,1],['[M+NH₄]⁺',{N:1,H:4},1,1],['[M+2H]²⁺',{H:2},2,1],['[2M+H]⁺',{H:1},1,2],['M⁺• (EI)',{},1,1],['[M−H]⁻',{H:-1},-1,1],['[M+Cl]⁻',{Cl:1},-1,1],['[M+HCOO]⁻',{C:1,H:1,O:2},-1,1]];
const adducts=m=>ADD.map(([n,o,z,k])=>{let x=m*k;for(const e in o)x+=ISO[e].reduce((a,b)=>b[1]>a[1]?b:a)[0]*o[e];return[n,(x-z*K0.me)/Math.abs(z)]});
/* empirical formula from [[symbol, amount]] in percent or grams */
function empirical(L,M){const n=L.filter(x=>ES[x[0]]&&x[1]>0).map(([e,a])=>[e,a/ES[e].w]);if(n.length<1)return null;const mn=Math.min(...n.map(x=>x[1]));const r=n.map(x=>[x[0],x[1]/mn]);let best=null;for(let k=1;k<=12;k++){const err=Math.max(...r.map(x=>Math.abs(x[1]*k-Math.round(x[1]*k))/k));if(err*k<.1&&(!best||err*k<.02&&best.e>.06)){best={k,e:err*k};if(err*k<.06)break}}
  if(!best)return{ratios:r,none:1};const o={};r.forEach(x=>o[x[0]]=Math.round(x[1]*best.k));const w=massF(o);const out={ratios:r,o,w,err:best.e};if(M>0){const q=M/w;out.mult=Math.round(q);out.dev=Math.abs(q-out.mult);if(out.mult>0){out.mol={};for(const e in o)out.mol[e]=o[e]*out.mult}}return out}
const HILL=o=>{const k=Object.keys(o),C=o.C?['C','H'].filter(x=>o[x]):[];return[...C,...k.filter(x=>!C.includes(x)).sort()].map(e=>e+(o[e]>1?o[e]:'')).join('')};
/* parse "2 H2 + O2 -> 2 H2O(l)" */
function parseEq(s){const p=s.replace(/[₀-₉]/g,c=>SUB.indexOf(c)).split(/<?=+>?|<?[-−–]+>|→|⇌/);if(p.length!==2)return null;const side=t=>t.split(/\s\+\s|\+(?=\s*[A-Z(\d])/).map(x=>{const m=/^\s*(\d*)\s*((?:[A-Z(][A-Za-z0-9()]*?))\s*(?:\((s|l|g|aq)\))?\s*$/.exec(x);return m&&parseF(m[2])?{f:m[2],ph:m[3]||'',o:parseF(m[2]),n:m[1]?+m[1]:null}:null});const L=side(p[0]),R=side(p[1]);return[...L,...R].some(x=>!x)?null:{L,R}}
const eqBalance=e=>balance(e.L.map(x=>x.f),e.R.map(x=>x.f));
/* amounts: moles per reactant (null = plenty) */
function limiting(co,nL,mol){const x=mol.map((m,i)=>m==null?Infinity:m/co[i]);const ext=Math.min(...x);return{ext,lim:x.indexOf(ext),left:mol.map((m,i)=>m==null?null:m-ext*co[i]),made:co.slice(nL).map(c=>c*ext)}}
/* acid-base. sys as in solvePH. titration of analyte by strong titrant */
const bufferHH=(pKa,pH)=>{const r=10**(pH-pKa);return{r,fb:r/(1+r)}};
const betaCap=(sys,q,pH)=>{const H=10**-pH,OH=1e-14/H;let b=2.302585*(H+OH);for(const[c,pk]of sys){let a=[1],t=1;pk.forEach(k=>{t*=10**(pH-k);a.push(t)});const S=a.reduce((x,y)=>x+y,0),f=a.map(x=>x/S);for(let i=0;i<f.length;i++)for(let j=0;j<i;j++)b+=2.302585*c*(i-j)**2*f[i]*f[j]}return b};
/* an: {type:'acid'|'base', strong, pk:[..], c, v}; ct titrant conc. returns [[ml,pH]] and equivalence volumes */
function titrate(an,ct,n=240){const acid=an.type==='acid',np=an.strong?1:an.pk.length,ve=an.c*an.v/ct,vmax=ve*(np+.6),at=v=>{const V=an.v+v,ca=an.c*an.v/V,x=ct*v/V;let q=acid?x:-x,sys=[];if(an.strong)q+=acid?-ca:ca;else if(acid)sys=[[ca,an.pk,0]];else sys=[[ca,[...an.pk].sort((a,b)=>a-b),an.pk.length]];return solvePH(q,sys)};
  const pts=[];for(let i=0;i<=n;i++)pts.push([vmax*i/n,at(vmax*i/n)]);const eq=[];for(let i=1;i<=np;i++)eq.push([ve*i,at(ve*i)]);const half=an.strong?[]:Array.from({length:np},(_,i)=>[ve*(i+.5),at(ve*(i+.5))]);return{pts,eq,half,vmax,at}}
/* gases, SI */
const vdwAB=(Tc,Pc)=>({a:27*(K0.R*Tc)**2/(64*Pc),b:K0.R*Tc/(8*Pc)});
const vdwP=(n,V,T,g)=>n*K0.R*T/(V-n*g.b)-g.a*n*n/(V*V);
/* equilibrium: species [{n (negative = reactant), c0}] ; K in concentrations */
function equil(sp,K){const lo0=Math.max(...sp.filter(s=>s.n>0).map(s=>-s.c0/s.n)),hi0=Math.min(...sp.filter(s=>s.n<0).map(s=>s.c0/-s.n));if(!(hi0>lo0))return null;const lnQ=x=>sp.reduce((t,s)=>t+s.n*Math.log(Math.max(1e-300,s.c0+s.n*x)),0);let lo=lo0,hi=hi0;const L=Math.log(K);for(let i=0;i<200;i++){const m=(lo+hi)/2;lnQ(m)<L?lo=m:hi=m}const x=(lo+hi)/2;return{x,c:sp.map(s=>Math.max(0,s.c0+s.n*x)),Q0:sp.some(s=>s.c0===0)?(sp.some(s=>s.n>0&&s.c0===0)?0:Infinity):Math.exp(lnQ(0))}}
/* thermodynamics: rows [n, H kJ, G kJ, S J/K]. n negative for reactants */
function thermoRx(rows,T){const has=i=>rows.every(r=>r[i]!=null),sum=i=>has(i)?rows.reduce((t,r)=>t+r[0]*r[i],0):null;const dH=sum(1),dG298=sum(2),dS=sum(3);let dG=null;if(dH!=null&&dS!=null)dG=dH-T*dS/1000;else if(Math.abs(T-298.15)<.6)dG=dG298;return{dH,dS,dG298,dG,lnK:dG==null?null:-dG*1000/(K0.R*T)}}
/* kinetics */
const conc=(o,c0,k,t)=>o===0?Math.max(0,c0-k*t):o===1?c0*Math.exp(-k*t):1/(1/c0+k*t);const half=(o,c0,k)=>o===0?c0/(2*k):o===1?Math.LN2/k:1/(k*c0);
const arr2=(k1,T1,k2,T2)=>{const Ea=K0.R*Math.log(k2/k1)/(1/T1-1/T2);return{Ea,A:k1*Math.exp(Ea/(K0.R*T1))}};
const nernst=(E,n,Q,T)=>E-K0.R*T/(n*K0.F)*Math.log(Q);
/* Antoine, log10(P/Pa) = A - B/(T + C), T in K */
const antP=(a,T)=>10**(a[0]-a[1]/(T+a[2])),antT=(a,P)=>a[1]/(a[0]-Math.log10(P))-a[2];
/* statistics */
const T95=[0,12.706,4.303,3.182,2.776,2.571,2.447,2.365,2.306,2.262,2.228,2.201,2.179,2.16,2.145,2.131,2.12,2.11,2.101,2.093,2.086,2.08,2.074,2.069,2.064,2.06,2.056,2.052,2.048,2.045,2.042],t95=d=>d<=30?T95[d]:1.96+2.4/d;
/* Grubbs, two-sided, 95 % */
const GRB={3:1.155,4:1.481,5:1.715,6:1.887,7:2.02,8:2.126,9:2.215,10:2.29,11:2.355,12:2.412,13:2.462,14:2.507,15:2.549,16:2.585,17:2.62,18:2.651,19:2.681,20:2.709};
function stats(x){const n=x.length,m=x.reduce((a,b)=>a+b,0)/n,s=Math.sqrt(x.reduce((a,b)=>a+(b-m)**2,0)/(n-1));const far=x.reduce((a,b)=>Math.abs(b-m)>Math.abs(a-m)?b:a);return{n,m,s,rsd:s/Math.abs(m)*100,ci:t95(n-1)*s/Math.sqrt(n),far,G:Math.abs(far-m)/s,Gc:GRB[n]||null}}
function linfit(P){const n=P.length,mx=P.reduce((a,p)=>a+p[0],0)/n,my=P.reduce((a,p)=>a+p[1],0)/n;let sx=0,sy=0,sxy=0;P.forEach(([x,y])=>{sx+=(x-mx)**2;sy+=(y-my)**2;sxy+=(x-mx)*(y-my)});const b=sxy/sx,a=my-b*mx,ss=P.reduce((t,[x,y])=>t+(y-a-b*x)**2,0),s=n>2?Math.sqrt(ss/(n-2)):0;return{a,b,r2:1-ss/sy,s,sb:s/Math.sqrt(sx),sa:s*Math.sqrt(1/n+mx*mx/sx),n,mx,sx,my}}
/* units: factor to SI */
const UNIT={Pressure:{Pa:1,kPa:1e3,MPa:1e6,bar:1e5,mbar:100,atm:101325,'Torr':101325/760,'mmHg':133.322387415,psi:6894.757293168},Energy:{J:1,kJ:1e3,cal:4.184,kcal:4184,Wh:3600,kWh:3.6e6,BTU:1055.05585262,eV:1.602176634e-19,hartree:4.3597447222060e-18,erg:1e-7},'Molar energy':{'J/mol':1,'kJ/mol':1e3,'cal/mol':4.184,'kcal/mol':4184,'eV per particle':1.602176634e-19*6.02214076e23,'hartree per particle':4.3597447222060e-18*6.02214076e23,'cm⁻¹':6.62607015e-34*299792458*100*6.02214076e23},Length:{m:1,cm:.01,mm:1e-3,'µm':1e-6,nm:1e-9,pm:1e-12,'Å':1e-10,bohr:5.29177210544e-11,inch:.0254,ft:.3048},Mass:{kg:1,g:1e-3,mg:1e-6,'µg':1e-9,ng:1e-12,u:1.66053906892e-27,lb:.45359237,oz:.028349523125,tonne:1e3},Volume:{L:1e-3,mL:1e-6,'µL':1e-9,'m³':1,'cm³':1e-6,'US gal':.003785411784,'US fl oz':2.95735295625e-5},Time:{s:1,ms:1e-3,min:60,h:3600,day:86400,year:31556925.216},Viscosity:{'Pa·s':1,'mPa·s':1e-3,cP:1e-3,P:.1},'Dipole moment':{'C·m':1,D:3.33564e-30}};
const lightConv=(v,u)=>{const c=K0.c,h=K0.h;const nu=u==='nm'?c/(v*1e-9):u==='cm⁻¹'?v*100*c:u==='eV'?v*1.602176634e-19/h:u==='kJ/mol'?v*1000/K0.NA/h:u==='THz'?v*1e12:null;return{nm:c/nu*1e9,'cm⁻¹':nu/c/100,eV:h*nu/1.602176634e-19,'kJ/mol':h*nu*K0.NA/1000,THz:nu/1e12}};
