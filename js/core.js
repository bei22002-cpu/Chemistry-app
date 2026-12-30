// Copyright (c) 2026 John Beimfohr. All rights reserved.
/* ---------- chemistry engine: pure functions, no page code ---------- */
const ES={};EL.forEach((e,i)=>{ES[e[0]]={z:i+1,s:e[0],n:e[1],w:e[2],g:e[3],p:e[4],c:e[5],en:e[6],mp:e[7],bp:e[8],d:e[9],cf:e[10],ox:e[11],h:e[12],t:e[13],rad:e[14],fl:e[15]||{},hz:e[16]}});
const SUB='₀₁₂₃₄₅₆₇₈₉';
function parseF(f){f=String(f).replace(/[₀-₉]/g,c=>SUB.indexOf(c)).replace(/\s+/g,'').replace(/·.*$/,'').replace(/\)n$/,')');
  let i=0;const num=()=>{let s='';while(i<f.length&&/\d/.test(f[i]))s+=f[i++];return s?+s:1};
  const grp=()=>{const o={};while(i<f.length&&f[i]!==')'){if(f[i]==='('){i++;const g=grp();if(f[i]!==')')throw 0;i++;const n=num();for(const k in g)o[k]=(o[k]||0)+g[k]*n}
    else{const m=/^[A-Z][a-z]?/.exec(f.slice(i));if(!m)throw 0;let s=m[0];if(!ES[s]){if(ES[s[0]])s=s[0];else throw 0}i+=s.length;o[s]=(o[s]||0)+num()}}return o};
  try{const r=grp();if(i<f.length||!Object.keys(r).length)return null;for(const k in r)if(!r[k]||r[k]>999)return null;return r}catch(e){return null}}
const keyF=o=>Object.keys(o).sort().map(k=>k+o[k]).join(' ');
const massF=o=>Object.entries(o).reduce((s,[k,n])=>s+ES[k].w*n,0);
const gcd=(a,b)=>b?gcd(b,a%b):a;
/* ions: charge, sources for acid data */
const CAT={Li:1,Na:1,K:1,Rb:1,Cs:1,NH4:1,Ag:1,Mg:2,Ca:2,Sr:2,Ba:2,Zn:2,Cu:2,Fe2:2,Fe3:3,Al:3,Ni:2,Co:2,Mn:2,Pb:2,Sn:2,Cr:3};
const AN={F:1,Cl:1,Br:1,I:1,OH:1,O:2,S:2,NO3:1,SO4:2,SO3:2,CO3:2,HCO3:1,PO4:3,CH3COO:1,ClO:1,MnO4:1,CrO4:2,S2O3:2,C6H5O7:3,C7H5O2:1};
const INAME={Li:'lithium',Na:'sodium',K:'potassium',Rb:'rubidium',Cs:'cesium',NH4:'ammonium',Ag:'silver',Mg:'magnesium',Ca:'calcium',Sr:'strontium',Ba:'barium',Zn:'zinc',Cu:'copper(II)',Fe2:'iron(II)',Fe3:'iron(III)',Al:'aluminum',Ni:'nickel(II)',Co:'cobalt(II)',Mn:'manganese(II)',Pb:'lead(II)',Sn:'tin(II)',Cr:'chromium(III)',
 F:'fluoride',Cl:'chloride',Br:'bromide',I:'iodide',OH:'hydroxide',O:'oxide',S:'sulfide',NO3:'nitrate',SO4:'sulfate',SO3:'sulfite',CO3:'carbonate',HCO3:'bicarbonate',PO4:'phosphate',CH3COO:'acetate',ClO:'hypochlorite',MnO4:'permanganate',CrO4:'chromate',S2O3:'thiosulfate',C6H5O7:'citrate',C7H5O2:'benzoate'};
const sym=i=>i==='Fe2'||i==='Fe3'?'Fe':i;
const poly=i=>/[A-Z].*[A-Z]|[A-Z][a-z]?\d/.test(i);
const part=(i,n)=>n===1?i:poly(i)?`(${i})${n}`:i+n;
function ionF(c,a){const zc=CAT[c],za=AN[a],g=gcd(zc,za),nc=za/g,na=zc/g;return{f:part(sym(c),nc)+part(a,na),c,a,nc,na,n:INAME[c]+' '+INAME[a]}}
const IONS=[];for(const c in CAT)for(const a in AN){const x=ionF(c,a);x.k=keyF(parseF(x.f));IONS.push(x)}
const decomp=o=>IONS.find(x=>x.k===keyF(o))||null;
/* solubility rules (general-chemistry textbook set). s soluble, l slightly, i insoluble, w reacts with water, n not a stable simple solid, u no reliable rule */
const G1=['Li','Na','K','Rb','Cs'];
function solRule(c,a){const g1=G1.includes(c),am=c==='NH4';
  if(am&&(a==='O'||a==='OH'||a==='S'||a==='ClO'||a==='SO3'))return'n';
  if(a==='NO3')return's';
  if(a==='CH3COO')return c==='Ag'?'l':['Al','Fe3','Cr','Sn','Fe2'].includes(c)?'u':'s';
  if(a==='HCO3')return g1&&c!=='Li'||am?'s':'n';
  if(a==='ClO')return g1?'s':c==='Ca'?'s':'u';
  if(a==='Cl'||a==='Br'||a==='I'){if(a==='I'&&(c==='Cu'||c==='Fe3'))return'n';if(c==='Ag')return'i';if(c==='Pb')return'l';return's'}
  if(a==='F'){if(g1)return c==='Li'?'l':'s';if(am||c==='Ag')return's';if(['Mg','Ca','Sr','Ba','Pb'].includes(c))return'i';return'u'}
  if(a==='SO4')return['Ba','Sr','Pb'].includes(c)?'i':c==='Ca'||c==='Ag'?'l':'s';
  if(a==='OH'){if(g1)return's';if(c==='Ba')return's';if(c==='Ca'||c==='Sr')return'l';if(c==='Ag')return'n';return'i'}
  if(a==='O')return g1||['Ca','Sr','Ba'].includes(c)?'w':'i';
  if(a==='S')return g1?'s':['Mg','Ca','Sr','Ba','Al','Cr'].includes(c)?'w':c==='Fe3'?'u':'i';
  if(a==='CO3'){if(g1)return c==='Li'?'l':'s';if(am)return's';if(['Al','Fe3','Cr','Sn'].includes(c))return'n';return'i'}
  if(a==='PO4')return g1?(c==='Li'?'i':'s'):am?'s':'i';
  if(a==='SO3')return g1?'s':['Al','Fe3','Cr','Cu','Sn'].includes(c)?'u':'i';
  if(a==='CrO4')return g1||am||c==='Mg'?'s':['Ba','Pb','Ag'].includes(c)?'i':'u';
  if(a==='MnO4')return g1?'s':'u';
  if(a==='S2O3')return g1||am?'s':'u';
  return g1?'s':'u'}
/* limits: combinations this app will not simulate */
const BLOCK=/^(NH4)\|(NO3|MnO4|CrO4|ClO)$/;
const blocked=(c,a)=>BLOCK.test(c+'|'+a);
/* acid data: pKa list, charge of the fully protonated form, source key */
const PKA={CH3COO:[[4.756],0,'lt'],CO3:[[6.35,10.33],0,'lt'],HCO3:[[6.35,10.33],0,'lt'],PO4:[[2.16,7.21,12.32],0,'lt'],F:[[3.2],0,'lt'],S:[[7.05,19],0,'lt'],SO3:[[1.85,7.2],0,'lt'],SO4:[[1.99],-1,'lt'],ClO:[[7.4],0,'lt'],C6H5O7:[[3.13,4.76,6.4],0,'lt'],C7H5O2:[[4.204],0,'lt'],NH4:[[9.25],1,'uw'],Al:[[4.9],3,'mit'],Fe3:[[2.2],3,'mit']};
const NEUTRAL=['Li','Na','K','Rb','Cs','Mg','Ca','Sr','Ba','Cl','Br','I','NO3'];
const STRONG={HCl:'Cl',HNO3:'NO3'};
/* charge balance: q = net charge of ions that never react with water (mol/L) */
function solvePH(q,sys){const f=p=>{const H=10**-p;let t=H-1e-14/H+q;for(const[c,pk,z0]of sys){let term=1,sum=1,ch=z0,av=z0;pk.forEach((k,i)=>{term*=10**(p-k);sum+=term;av+=term*(z0-i-1)});t+=c*av/sum}return t};
  let lo=-2,hi=16;for(let i=0;i<80;i++){const m=(lo+hi)/2;f(m)>0?lo=m:hi=m}return(lo+hi)/2}
/* what a dissolved compound puts in water. returns {q,sys,src[]} or {no:reason} */
function waterModel(rec,c){const o=rec.o,f=rec.f;
  if(STRONG[f])return{q:-c,sys:[],src:['tb']};
  if(f==='H2SO4')return{q:0,sys:[[c,[1.99],-1]],src:['lt']};
  const d=rec.ion;
  if(d){let q=0;const sys=[],src=[];for(const[i,n,z]of[[d.c,d.nc,CAT[d.c]],[d.a,d.na,-AN[d.a]]]){
      if(i==='OH')continue;else if(PKA[i]){sys.push([n*c,...PKA[i].slice(0,2)]);src.push(PKA[i][2])}
      else if(NEUTRAL.includes(i))q+=z*n*c;else return{no:`No reliable acid data loaded for the ${INAME[i]} ion`,hint:['Zn','Cu','Fe2','Ni','Co','Mn','Pb','Sn','Cr'].includes(i)?'Solutions of this kind of metal ion are usually slightly acidic.':''}}
    if(!src.length)src.push('kw');return{q,sys,src}}
  if(rec.pk&&f!=='CO2'&&f!=='SO2')return{q:0,sys:[[c,rec.pk[0],0]],src:[rec.pk[1]]};
  if(f==='NH3')return{q:0,sys:[[c,[9.25],1]],src:['uw'],base:1};
  if(NEUT.has(f))return{q:0,sys:[],src:['kw']};
  return{no:'No reliable acid or base data loaded for this compound'}}
const NEUT=new Set(['H2O','C2H5OH','CH3OH','C3H7OH','C3H6O','C2H6O2','C3H8O3','C6H12O6','C12H22O11','CH4N2O']);
/* a weak base such as NH3 is the same system, with no extra strong ions */
/* conductivity, CRC limiting equivalent values (S cm2/mol) */
const LAM={Li:38.66,Na:50.08,K:73.48,Rb:77.8,Cs:77.2,NH4:73.5,Ag:61.9,Mg:53,Ca:59.47,Sr:59.4,Ba:63.6,Zn:52.8,Cu:53.6,Fe2:54,Fe3:68,Al:61,Ni:49.6,Co:55,Mn:53.5,Pb:71,Cr:67,H:349.65,F:55.4,Cl:76.31,Br:78.1,I:76.8,OH:198,NO3:71.42,SO4:80,SO3:72,CO3:69.3,HCO3:44.5,PO4:92.8,MnO4:61.3,CrO4:85,S2O3:85};
function kappa(rec,c){if(STRONG[rec.f])return(LAM.H+LAM[STRONG[rec.f]])*c;const d=rec.ion;if(!d||!LAM[d.c]||!LAM[d.a])return null;return c*(d.nc*CAT[d.c]*LAM[d.c]+d.na*AN[d.a]*LAM[d.a])} /* mS/cm */
/* equation balancer: integer null space by fractions */
function balance(L,Rr){const sp=[...L,...Rr],cs=sp.map(parseF);if(cs.some(x=>!x))return null;const es=[...new Set(cs.flatMap(o=>Object.keys(o)))];
  const M=es.map(e=>cs.map((o,j)=>[(o[e]||0)*(j<L.length?1:-1),1]));const n=sp.length;
  const nr=([a,b])=>{if(!a)return[0,1];const g=gcd(Math.abs(a),Math.abs(b))*(b<0?-1:1);return[a/g,b/g]},mul=(x,y)=>nr([x[0]*y[0],x[1]*y[1]]),sb=(x,y)=>nr([x[0]*y[1]-y[0]*x[1],x[1]*y[1]]),dv=(x,y)=>nr([x[0]*y[1],x[1]*y[0]]);
  let r=0;const piv=[];for(let c=0;c<n&&r<M.length;c++){const p=M.findIndex((w,i)=>i>=r&&w[c][0]);if(p<0)continue;[M[r],M[p]]=[M[p],M[r]];const d=M[r][c];M[r]=M[r].map(x=>dv(x,d));M.forEach((w,i)=>{if(i!==r&&w[c][0]){const k=w[c];M[i]=w.map((x,j)=>sb(x,mul(k,M[r][j])))}});piv.push(c);r++}
  if(n-piv.length!==1)return null;const fr=[...Array(n).keys()].find(j=>!piv.includes(j)),v=Array(n);v[fr]=[1,1];piv.forEach((c,i)=>v[c]=nr([-M[i][fr][0],M[i][fr][1]]));
  let l=1;v.forEach(x=>l=l*x[1]/gcd(l,x[1]));const w=v.map(x=>x[0]*l/x[1]);if(w.some(x=>x<=0))return null;const g=w.reduce((a,b)=>gcd(a,b));return w.map(x=>x/g)}
/* library records */
const LIB=CP.map((c,i)=>{const o=c.k==='p'||c.n==='Silica gel'?null:parseF(c.f);const r={...c,i,o};if(c.k==='i'&&o)r.ion=c.f==='C12H25NaO4S'?null:decomp(o);r.w=o?massF(o):null;return r});
const byF={};LIB.forEach(r=>{if(r.o){const k=keyF(r.o);(byF[k]=byF[k]||[]).push(r)}});
const CRCR=CRC.map((c,i)=>{const o=parseF(c[0]);return{f:c[0],n:c[1],cas:c[2],mp:c[3],bp:c[4],d:c[5],hz:c[6],hf:c[7],o,w:massF(o),i,x:1}});
const crcF={};CRCR.forEach(r=>(crcF[keyF(r.o)]=crcF[keyF(r.o)]||[]).push(r));
const setKey=a=>[...a].sort().join('-');
const bySet={};[...LIB.filter(r=>r.o&&Object.keys(r.o).length>1),...CRCR].forEach(r=>{const k=setKey(Object.keys(r.o));(bySet[k]=bySet[k]||[]).push(r)});
/* record for any formula: reference library, or an ionic compound worked out by rule, or null */
function recFor(f){const o=parseF(f);if(!o)return null;const k=keyF(o);if(byF[k])return byF[k][0];const ion=decomp(o);const x=crcF[k]&&crcF[k][0];
  if(ion)return{f:ion.f,n:x?x.n:ion.n[0].toUpperCase()+ion.n.slice(1),o,ion,k:'i',w:massF(o),rule:1,x,mp:x&&x.mp!=null?[x.mp,'crcI',[]]:null,bp:x&&x.bp!=null?[x.bp,'crcI',[]]:null,d:x&&x.d?[x.d,'crcI']:null,hf:x&&x.hf!=null?{s:x.hf}:null,cas:x&&x.cas,hz:x&&x.hz?['eu',...x.hz,'']:null,s:{l:'ions'}};
  return null}
/* solubility at temperature T, g per 100 mL water */
function solAt(rec,T){const s=rec.so;if(s&&s[0]==='wiki'){const xs=[0,20,60,100],p=xs.map((x,i)=>[x,s[1][i]]).filter(q=>q[1]!=null);if(!p.length)return null;
    if(p.length===1)return{v:p[0][1],src:'wiki',note:`measured at ${p[0][0]} °C only`,only:p[0][0]};
    if(T<=p[0][0])return{v:p[0][1],src:'wiki',note:T<p[0][0]?`nearest reference point is ${p[0][0]} °C`:''};const L=p[p.length-1];if(T>=L[0])return{v:L[1],src:'wiki',note:T>L[0]?`nearest reference point is ${L[0]} °C`:''};
    const i=p.findIndex(q=>q[0]>=T),a=p[i-1],b=p[i];return{v:a[1]+(b[1]-a[1])*(T-a[0])/(b[0]-a[0]),src:'wiki',est:xs.includes(T)?0:1,note:xs.includes(T)?'':'estimated between two reference points'}}
  if(s&&s[0]==='aq')return{v:s[1],src:'aq',only:25,note:'measured near 25 °C, per 100 mL of solution'};
  if(s&&s[0]==='mis')return{v:Infinity,src:'tb'};
  return null}
/* bonding rules */
const isM=e=>'aetlcp'.includes(e.c)||(e.c==='u'&&e.z<117);
const VAL={H:1,F:1,Cl:1,Br:1,I:1,At:1,O:2,S:2,Se:2,Te:2,N:3,P:3,As:3,Sb:3,B:3,C:4,Si:4,Ge:4};
const ANZ={H:1,F:1,Cl:1,Br:1,I:1,O:2,S:2,Se:2,Te:2,N:3,P:3,As:3,Sb:3};
const MZ={};EL.forEach((e,i)=>{const x=ES[e[0]];if(isM(x)){let o=x.ox.filter(v=>v>0);if(e[0]==='Cu')o=[2,1];if(e[0]==='Hg')o=[2,1];if(e[0]==='Au')o=[3,1];if(e[0]==='Tl')o=[1,3];if(e[0]==='Pb'||e[0]==='Sn')o=e[0]==='Pb'?[2,4]:[4,2];if(e[0]==='Mn')o=[2,4,7];if(e[0]==='Co')o=[2,3];if(e[0]==='Cr')o=[3,6];if(e[0]==='Pd'||e[0]==='Pt')o=[2,4];if(e[0]==='Po')o=[4,2];MZ[e[0]]=o}});
const cross=(m,z,x,q)=>{const g=gcd(z,q);return part(m,q/g)+part(x,z/g)};
const ALLOY={'Cu-Sn':'Bronze','Cu-Zn':'Brass','Cr-Fe-Ni':'Stainless steel (typical metals)','Cr-Fe':'Stainless steel (basic type)','Al-Cu':'Duralumin type','Ni-Ti':'Nitinol (shape-memory metal)','Ag-Cu':'Sterling silver','Pb-Sn':'Old-style solder','Ag-Cu-Sn':'Lead-free solder','Fe-Ni':'Invar type','Cr-Ni':'Nichrome','Au-Cu':'Rose gold','Al-Mg':'Marine aluminum','Al-Ti-V':'Titanium aircraft alloy','Hg-Ag':'Silver amalgam','K-Na':'NaK, liquid at room temperature and very dangerous with water','Cu-Ni':'Cupronickel (coins)','Co-Sm':'Samarium-cobalt magnets'};
const ALLOYK={};for(const k in ALLOY)ALLOYK[setKey(k.split('-'))]=ALLOY[k];
function bond(list){const E=[...new Set(list)].map(s=>ES[s]);const names=E.map(e=>e.n.toLowerCase()),key=setKey(E.map(e=>e.s)),known=(bySet[key]||[]);
  const R=(type,title,why,pred=[],conf='')=>({type,title,why,pred,known,conf,E});
  if(E.length<2)return null;
  const heavy=E.find(e=>e.z>=100);if(heavy)return R('none','No reliable data',[`${heavy.n} has only ever been made a few atoms at a time, so there is too little chemistry known to say.`]);
  const inert=E.find(e=>['He','Ne','Ar'].includes(e.s));if(inert)return R('none','They do not bond',[`${inert.n} already has a full outer shell, so it has no reason to give, take or share electrons. No stable compound of it is known under normal conditions.`]);
  const ng=E.find(e=>e.c==='g');if(ng)return known.length?R('covalent','They bond, but only in special conditions',[`${ng.n} has a full outer shell. Only fluorine and oxygen, the strongest electron-pullers, can make it share.`,'The compounds below are real and listed in the reference database.']):R('none','No reliable evidence that they bond',[`${ng.n} has a full outer shell and almost never reacts. I found no compound of these elements in the reference database.`]);
  const M=E.filter(isM),N=E.filter(e=>!isM(e));
  if(!N.length)return R('metallic','They mix as metals (metallic bonding)',['Metal atoms let their outer electrons move freely through the whole solid. That shared "sea" of electrons holds the atoms together and carries electricity.','Mixtures of metals (alloys) usually have no fixed formula, because you can change the proportions. Not every pair of metals mixes well, and this app does not predict which do.',ALLOYK[key]?`Real example: ${ALLOYK[key]}.`:''].filter(Boolean),[],'rule');
  if(E.length===2&&M.length===1){const m=M[0],x=N[0],q=ANZ[x.s];const dE=m.en!=null&&x.en!=null?Math.abs(m.en-x.en):null;
    if(!q)return R(known.length?'mixed':'none',known.length?'They form a hard, metal-like solid':'No reliable prediction',[`${m.n} with ${x.n.toLowerCase()} does not follow the simple charge-swapping rule. These compounds mix metallic and covalent bonding.`,known.length?'The formulas below come from the reference database.':'I found no compound of these two in the reference database.']);
    const zs=MZ[m.s]||[];if(!zs.length)return R('none','No reliable data',[`No common charge is listed for ${m.n.toLowerCase()}.`]);
    const pred=zs.map(z=>({f:cross(m.s,z,x.s,q),z,q}));
    const flip=[m,x].some(e=>typeof e.fl.en==='number'&&e.fl.en>1&&dE!=null);
    const t=dE==null?'ionic':dE>=1.7?'ionic':'mixed';
    const why=[`${m.n} is a metal and can give up electrons (${zs.map(z=>z+'+').join(' or ')}). ${x.n} is ${x.c==='o'?'a metalloid':'a nonmetal'} and takes ${q} to fill its outer shell (${q}−).`,'The formula is whatever makes the plus and minus charges cancel.'];
    if(x.s==='H')why.push('Here hydrogen is the taker, forming hydride (H−). Many transition metals instead soak up hydrogen in odd proportions.');
    if(dE!=null)why.push(`Electronegativity is how hard an atom pulls on electrons. The gap here is ${dE.toFixed(2)}. ${dE>=1.7?'A gap of about 1.7 or more usually means mostly ionic.':'That is below about 1.7, so the bond is partly shared (polar covalent), even though the charge method still gives the formula.'} The 1.7 line is a rule of thumb, not a law.`);
    if(flip)why.push('Note: the two reference sources give different electronegativity values for one of these elements, so treat the bond type as approximate.');
    return R(t,t==='ionic'?'They bond: mostly ionic':'They bond: between ionic and covalent',why,pred,'rule')}
  if(E.length===2){const[a,b]=E,va=VAL[a.s],vb=VAL[b.s],dE=a.en!=null&&b.en!=null?Math.abs(a.en-b.en):null;const[p,q]=(a.en||0)<=(b.en||0)?[a,b]:[b,a];
    const pred=va&&vb?[{f:(()=>{const g=gcd(VAL[p.s],VAL[q.s]);const s=part(p.s,VAL[q.s]/g)+part(q.s,VAL[p.s]/g);return s==='CH4'||s==='SiH4'?s:({N1H3:'NH3',H3N:'NH3',H3P:'PH3',H4C:'CH4',H4Si:'SiH4'})[s]||s})()}]:[];
    return R(known.length||va&&vb?'covalent':'none','They bond by sharing electrons (covalent)',[`${a.n} and ${b.n.toLowerCase()} are both nonmetals or metalloids. Neither gives up electrons easily, so they share pairs.`,va&&vb?`${a.n} usually makes ${va} bond${va>1?'s':''} and ${b.n.toLowerCase()} usually makes ${vb}. Matching them up gives the simplest formula.`:'',dE!=null?`The electronegativity gap is ${dE.toFixed(2)}: ${dE<.4?'the electrons are shared almost evenly (nearly nonpolar bond)':'the electrons sit closer to '+q.n.toLowerCase()+' (polar bond)'}.`:'','Nonmetals often form several different compounds, which this simple rule cannot predict. The database list is the reliable part.'].filter(Boolean),pred,'rule')}
  /* three or more */
  if(M.length>=1&&N.length>=2){const rest=setKey(N.map(e=>e.s));const an=Object.keys(AN).filter(a=>a!=='HCO3'||1).filter(a=>poly(a)&&setKey(Object.keys(parseF(a)))===rest);
    if(M.length===1&&an.length){const m=M[0],pred=an.flatMap(a=>(MZ[m.s]||[]).map(z=>({f:cross(m.s,z,a,AN[a]),z,q:AN[a],an:INAME[a]})));
      return R('ionic','They bond: ionic outside, covalent inside',[`${N.map(e=>e.n).join(' and ')} share electrons to make a charged group: ${an.map(a=>INAME[a]).join(' or ')}.`,`${m.n} gives up electrons and is attracted to that group. So the compound has both kinds of bond.`],pred,'rule')}}
  if(rest3(E))return R('ionic','They bond: ionic outside, covalent inside',['Nitrogen and hydrogen can form the ammonium ion (NH4+), which behaves like a metal ion.','It pairs with a negative ion made from the remaining elements.'],[],'rule');
  if(known.length)return R(M.length?'mixed':'covalent','They form known compounds',[M.length?'These combine a metal with nonmetals. The simple rules here do not predict the formula, so the list comes only from the reference database.':'These are nonmetals sharing electrons. Many arrangements are possible, so the list comes only from the reference database.']);
  return R('none','No reliable data',['I found no compound made of exactly these elements in the reference database, and the simple rules do not cover this mix. That does not prove none exists.'])}
const rest3=E=>{const s=new Set(E.map(e=>e.s));return s.has('N')&&s.has('H')&&E.length===3&&['F','Cl','Br','I'].some(x=>s.has(x))};
/* reactions */
const REAG={water:['H2O','Water'],HCl:['HCl','Hydrochloric acid (dilute)'],NaOH:['NaOH','Sodium hydroxide solution'],AgNO3:['AgNO3','Silver nitrate solution'],BaCl2:['BaCl2','Barium chloride solution'],Na2CO3:['Na2CO3','Sodium carbonate solution'],CuSO4:['CuSO4','Copper(II) sulfate solution'],Zn:['Zn','Zinc metal'],O2:['O2','Oxygen (burning)'],heat:['','Strong heating']};
const ACT=['K','Na','Li','Ba','Sr','Ca','Mg','Al','Mn','Zn','Cr','Fe2','Co','Ni','Sn','Pb','H','Cu','Ag'];
const ACIDS={HCl:['Cl',1],HNO3:['NO3',1],H2SO4:['SO4',2],H3PO4:['PO4',3],CH3COOH:['CH3COO',1],HF:['F',1],C6H8O7:['C6H5O7',3],C7H6O2:['C7H5O2',1]};
const COLOR={AgCl:'white',AgBr:'cream',AgI:'yellow',PbI2:'bright yellow',BaSO4:'white',CaCO3:'white','Cu(OH)2':'blue','Fe(OH)3':'rust-brown','Fe(OH)2':'dull green',PbCl2:'white','Mg(OH)2':'white','Al(OH)3':'white','Zn(OH)2':'white','Ag2CO3':'pale yellow','BaCO3':'white',PbSO4:'white',Ag2CrO4:'brick red',BaCrO4:'yellow',PbCrO4:'yellow',Ag3PO4:'yellow'};
const EHF={H2:0,O2:0,Zn:0,Cu:0,Ag:0,Pb:0,Ni:0,Fe:0,Co:0,Sn:0};
const IHF={H:0,NH4:-132.5,Li:-278.5,Na:-240.1,K:-252.4,Rb:-251.2,Cs:-258.3,Ag:105.6,Mg:-466.9,Ca:-542.8,Sr:-545.8,Ba:-537.6,Zn:-153.9,Cu:64.8,Fe2:-89.1,Fe3:-48.5,Al:-531,Ni:-54,Co:-58.2,Mn:-220.8,Pb:-1.7,Sn:-8.8,F:-332.6,Cl:-167.2,Br:-121.6,I:-55.2,OH:-230,NO3:-207.4,SO4:-909.3,SO3:-635.5,CO3:-677.1,HCO3:-692,PO4:-1277.4,CH3COO:-486,ClO:-107.1,MnO4:-541.4,CrO4:-881.2,S2O3:-652.3,S:33.1};
function hfOf(f,ph){if(ph==='aq'){if(ACIDS[f]&&STRONG[f])return IHF[ACIDS[f][0]];const d=decomp(parseF(f));return d&&IHF[d.c]!=null&&IHF[d.a]!=null?d.nc*IHF[d.c]+d.na*IHF[d.a]:null}
  if(EHF[f]===0)return 0;const r=recFor(f);return r&&r.hf&&r.hf[ph]!=null?r.hf[ph]:null}
function mk(L,Rr,o){const co=balance(L.map(x=>x[0]),Rr.map(x=>x[0]));if(!co)return{none:'The app could not balance this one, so it shows no result.'};let dh=0;[...L,...Rr].forEach((x,i)=>{const h=hfOf(x[0],x[1]);dh=dh==null||h==null?null:dh+(i<L.length?-1:1)*co[i]*h});return{L,R:Rr,co,dh,...o}}
function react(rec,rg){const f=rec.f,d=rec.ion,o=rec.o;const no=t=>({none:t}),hz=(t,g)=>({hazard:t,gas:g});if(!o)return no('This material is a long chain with no single formula, so the reaction rules here do not apply.');
  const phA=d?(solRule(d.c,d.a)==='s'?'aq':'s'):null,els=Object.keys(o),ac=ACIDS[f];const pair=(c,a)=>ionF(c,a);
  if(rg==='O2'){if(els.includes('C')&&els.includes('H')&&els.every(e=>'CHO'.includes(e)))return mk([[f,rec.bp&&rec.bp[0]<25?'g':rec.mp&&rec.mp[0]<25?'l':'s'],['O2','g']],[['CO2','g'],['H2O','l']],{t:'Combustion',why:'Compounds of carbon and hydrogen burn completely to carbon dioxide and water when there is enough oxygen. With too little oxygen they also give soot and poisonous carbon monoxide.'});
    if(f==='H2')return mk([['H2','g'],['O2','g']],[['H2O','l']],{t:'Combustion',why:'Hydrogen and oxygen form stronger bonds in water than they had apart, so a lot of energy comes out.'});if(f==='CO')return mk([['CO','g'],['O2','g']],[['CO2','g']],{t:'Combustion',why:'Carbon monoxide still has room to bond with more oxygen.'});
    return no('No combustion rule covers this compound. The app only burns compounds made of carbon, hydrogen and oxygen, plus H2 and CO.')}
  if(rg==='heat'){const why='Heat shakes the solid apart into a simpler solid and a gas.';if(f==='NaHCO3')return mk([[f,'s']],[['Na2CO3','s'],['H2O','g'],['CO2','g']],{t:'Thermal decomposition',why:why+' This is what makes baking rise.'});
    if(d&&d.a==='CO3'&&['Ca','Mg','Zn'].includes(d.c))return mk([[f,'s']],[[pair(d.c,'O').f,'s'],['CO2','g']],{t:'Thermal decomposition',why});
    if(d&&d.a==='OH'&&['Ca','Mg','Al','Cu','Zn','Fe3'].includes(d.c))return mk([[f,'s']],[[pair(d.c,'O').f,'s'],['H2O','g']],{t:'Thermal decomposition',why});
    if(f==='CO2'||rec.bp&&rec.bp[0]<25)return no('It is already a gas at room temperature. The app has no heating reaction for it.');return no('No reliable heating reaction is loaded for this compound. Use the Heat test for melting and boiling.')}
  if(rg==='water'){if(d&&d.a==='O'&&solRule(d.c,'O')==='w')return mk([[f,'s'],['H2O','l']],[[pair(d.c,'OH').f,d.c==='Ca'?'s':'aq']],{t:'Metal oxide + water',why:'The oxide ion grabs a hydrogen from water, making hydroxide. It gives off a lot of heat.'});
    if(f==='SO3')return mk([[f,'l'],['H2O','l']],[['H2SO4','aq']],{t:'Nonmetal oxide + water',why:'Nonmetal oxides usually make acids with water. This one is violent.'});if(d&&solRule(d.c,d.a)==='w')return no('This compound reacts with water rather than dissolving, but no reliable equation is loaded.');return no('No reaction, just mixing. Use the Dissolve test to see how much goes in.')}
  if(rg==='Zn'){if(ac){if(f==='HNO3')return no('Nitric acid does not follow the simple metal rule: it makes toxic nitrogen oxides instead of hydrogen.');if(f==='H2SO4'||f==='HCl'||f==='CH3COOH'){const s=pair('Zn',ac[0]);return mk([['Zn','s'],[f,'aq']],[[s.f,'aq'],['H2','g']],{t:'Metal + acid',why:'Zinc gives electrons to hydrogen ions, which pair up as hydrogen gas. Hydrogen is flammable.'})}return no('No reliable rule is loaded for zinc with this acid.')}
    if(d&&ACT.includes(d.c)&&['Cl','Br','NO3','SO4','CH3COO'].includes(d.a)){if(phA!=='aq')return no('This compound barely dissolves, so the test does not work well.');if(d.c==='Fe3'||d.c==='Al'||d.c==='Cr')return no(d.c==='Al'?'No reaction: aluminum holds its place because it is more active than zinc.':'This metal ion has more than one step to lose electrons, which the simple rule does not cover.');
      if(ACT.indexOf(d.c)<=ACT.indexOf('Zn'))return no(`No reaction. The metal in this compound (${INAME[d.c]}) is as active as zinc or more so, so zinc cannot push it out.`);return mk([['Zn','s'],[f,'aq']],[[pair('Zn',d.a).f,'aq'],[sym(d.c),'s']],{t:'Metal displacement',why:`Zinc is higher in the activity series than ${INAME[d.c]}, so zinc atoms give electrons to the ${INAME[d.c]} ions, which turn into solid metal.`})}
    return no('No reliable rule is loaded for zinc with this compound.')}
  /* solution reagents */
  const RG={HCl:{ac:'Cl'},NaOH:{c:'Na',a:'OH'},AgNO3:{c:'Ag',a:'NO3'},BaCl2:{c:'Ba',a:'Cl'},Na2CO3:{c:'Na',a:'CO3'},CuSO4:{c:'Cu',a:'SO4'}}[rg];
  if(rg===f)return no('Same substance, so nothing changes.');
  if(rg==='HCl'){if(!d)return no(f==='NH3'?'Ammonia and hydrochloric acid neutralize each other to form ammonium chloride.':ac?'Two acids: no reaction by these rules.':'No reliable rule is loaded for this compound with acid.');const s=pair(d.c,'Cl');
    if(d.a==='CO3'||d.a==='HCO3')return solRule(d.c,'Cl')==='s'?mk([[f,phA],['HCl','aq']],[[s.f,'aq'],['H2O','l'],['CO2','g']],{t:'Acid + carbonate',fizz:1,why:'Acid turns carbonate into carbonic acid, which falls apart into water and carbon dioxide bubbles.'}):no('The solid chloride that forms coats the surface, so no reliable result is given.');
    if(d.a==='OH'||d.a==='O')return solRule(d.c,'Cl')==='s'?mk([[f,phA],['HCl','aq']],[[s.f,'aq'],['H2O','l']],{t:'Neutralization',why:`Hydrogen ions from the acid join the ${INAME[d.a]} to make water, leaving a salt.`}):no('No reliable result: the chloride formed barely dissolves.');
    if(d.a==='ClO')return hz('Bleach and acid release chlorine, a toxic gas that attacks the lungs. This is one of the most common home poisonings. Never mix bleach with any acid, including vinegar and toilet cleaner.','chlorine');
    if(d.a==='S')return hz('Sulfides and acid release hydrogen sulfide, a very toxic gas. The app stops here.','hydrogen sulfide');if(d.a==='SO3'||d.a==='S2O3')return hz('This releases sulfur dioxide, a toxic, choking gas. The app stops here.','sulfur dioxide');
    if(d.a==='MnO4'||d.a==='CrO4')return hz('Strong oxidizers can turn hydrochloric acid into toxic chlorine gas. The app stops here.','chlorine');
    if(d.a==='CH3COO'&&solRule(d.c,'Cl')==='s')return mk([[f,phA],['HCl','aq']],[[s.f,'aq'],['CH3COOH','aq']],{t:'Strong acid + salt of a weak acid',why:'The strong acid hands its hydrogen ion to acetate, making acetic acid.'});
    if(d.a==='F')return hz('This forms hydrofluoric acid, which is extremely dangerous to skin and bone. The app stops here.','hydrogen fluoride');
    if(solRule(d.c,'Cl')!=='s'&&phA==='aq')return ppt(d,{c:'H',a:'Cl'},f,'HCl');return no('No visible reaction: every possible product stays dissolved or nothing changes.')}
  if(ac){if(rg==='NaOH'){const s=pair('Na',ac[0]);return mk([[f,'aq'],['NaOH','aq']],[[s.f,'aq'],['H2O','l']],{t:'Neutralization',why:'The acid gives hydrogen ions and the base gives hydroxide. They join to make water. Shown for complete neutralization.'})}
    if(rg==='Na2CO3'){const s=pair('Na',ac[0]);return mk([[f,'aq'],['Na2CO3','aq']],[[s.f,'aq'],['H2O','l'],['CO2','g']],{t:'Acid + carbonate',fizz:1,why:'Acid turns carbonate into carbonic acid, which falls apart into water and carbon dioxide bubbles.'})}
    if(rg==='AgNO3'&&f==='HCl')return mk([['HCl','aq'],['AgNO3','aq']],[['AgCl','s'],['HNO3','aq']],{t:'Precipitation',ppt:'AgCl',why:'Silver ions and chloride ions attract each other more strongly than water attracts them, so a solid drops out.'});
    if(rg==='BaCl2'&&f==='H2SO4')return mk([['H2SO4','aq'],['BaCl2','aq']],[['BaSO4','s'],['HCl','aq']],{t:'Precipitation',ppt:'BaSO4',why:'Barium and sulfate lock together into a solid that barely dissolves.'});return no('No reaction found by the rules loaded here.')}
  if(!d){return no('This compound is made of molecules that do not split into ions this way, and no reliable rule is loaded.')}
  if(d.c==='NH4'&&rg==='NaOH')return hz('Ammonium salts and strong bases release ammonia, an irritating, toxic gas. The app stops here.','ammonia');
  if(d.a==='ClO')return hz('Do not mix bleach with other chemicals. The app does not simulate it.','toxic gases');
  if(rg==='AgNO3'&&d.a==='OH')return no('This makes brown silver oxide rather than a simple hydroxide. Not covered by the simple swap rule.');
  if(phA!=='aq'&&!(d.a==='OH'&&d.c==='Ca'))return no('This compound barely dissolves, so its ions are not free to swap partners.');
  return ppt(d,RG,f,rg)}
function ppt(d,g,f,rg){const P=[];const chk=(c,a)=>{if(c==='H')return;if(!CAT[c]||!AN[a]||c===d.c&&a===d.a)return;const s=solRule(c,a);if(s==='i'||s==='l')P.push([c,a,s]);else if(s==='u'||s==='n')P.push([c,a,'?'])};
  if(d.c===g.c||d.a===g.a)return{none:'No reaction: they already share an ion, so there is nothing new to form.'};
  chk(d.c,g.a);if(g.c!=='H')chk(g.c,d.a);
  if(!P.length)return{none:'No visible reaction. All the possible products dissolve, so the ions just mix.'};if(P.some(p=>p[2]==='?'))return{none:'No reliable result: one of the possible products is unstable or not covered by the rules.'};
  const o1=ionF(d.c,g.a),o2=g.c==='H'?{f:d.a==='NO3'?'HNO3':d.a==='SO4'?'H2SO4':d.a==='CH3COO'?'CH3COOH':null}:ionF(g.c,d.a);if(!o2.f)return{none:'No reliable result is loaded for this mix.'};
  const st=(c,a)=>P.some(p=>p[0]===c&&p[1]===a)?'s':'aq',slight=P.every(p=>p[2]==='l');
  const s1=st(d.c,g.a),s2=g.c==='H'?'aq':st(g.c,d.a),sol=s1==='s'?o1.f:o2.f;
  return mk([[f,'aq'],[rg,'aq']],[[o1.f,s1],[o2.f,s2]],{t:'Precipitation',ppt:sol,slight,why:`When the ions swap partners, ${s1==='s'&&s2==='s'?'both products':'one product'} barely dissolve${s1==='s'&&s2==='s'?'':'s'}, so solid appears.${slight?' This solid is slightly soluble, so it only forms if the solutions are concentrated enough.':''}`})}
