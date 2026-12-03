import * as fs from 'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,A={e:'#VALUE!'},B={e:'#DIV/0!'},C={e:'#REF!'},D={e:'#NAME?'},E={e:'#N/A'},F={e:'#NUM!'},G={e:'#CIRC!'},K=v=>v&&v.e,H=Date.UTC(1899,11,30),P=[['<>','<=','>=','=','<','>'],['&'],['+','-'],['*','/'],['^']];
let w={},x={},y={},z={},S='',J=0,R=[];
const n=v=>{if(typeof v==='string'){let t=v.trim(),m=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)(%)?$/.exec(t);if(!m)return A;return m[2]?+m[1]/100:+m[1]}return v===undefined?0:K(v)?v:typeof v==='boolean'?(v?1:0):v},
t=v=>typeof v==='number'?''+ +v.toPrecision(15):typeof v==='string'?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):v===undefined?'':v,
v=b=>{if(typeof b==='boolean')return b;if(typeof b==='number')return b!==0;if(b===undefined)return false;if(K(b))return b;let s=b.toLowerCase();return s==='true'?true:s==='false'?false:A},
q=v=>{let r=n(v);return K(r)?r:Math.trunc(r)},
c=(a,b)=>{if(typeof a==='string'){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)},
k=v=>'nsb'.indexOf((typeof v)[0]),
d=v=>({number:0,string:'',boolean:false})[typeof v],
f=r=>[r.charCodeAt(0)-64,+r.slice(1)],
g=c=>String.fromCharCode(64+c),
l=n=>{let a=f(n[1]),b=n[0]==='R'?a:f(n[2]);return[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]},
m=n=>{let b=l(n),o=[];for(let r=b[1];r<=b[3];r++)for(let c=b[0];c<=b[2];c++)o.push(g(c)+r);return o},
a=(v,s,t)=>{let b=-1;for(let i=0;i<s.length;i++){let cv=s[i];if(cv===undefined||K(cv)||typeof cv!==typeof v)continue;let r=c(cv,v);if(t===0&&r===0)return i;if(t){if(t===1?r>0:r<0)break;b=i}}return b},
b=n=>Array.isArray(n)&&(n[0]==='R'||n[0]==='G'),
h=r=>r in w?w[r]:r in x?r in y?y[r]:y[r]=Q(x[r]):undefined,
L=(f,aa)=>{if(!aa.length)return A;let s=0,c=0,mn=1/0,mx=-1/0;for(let X of aa){let r=b(X);for(let vv of r?m(X).map(h):[Q(X)]){if(K(vv))return vv;let nn=r?typeof vv==='number'?vv:undefined:n(vv);if(K(nn))return nn;if(nn===undefined)continue;s+=nn;c++;if(nn<mn)mn=nn;if(nn>mx)mx=nn}}if(f[0]==='S'||f[0]==='A'){if(!isFinite(s))return F;return f[0]==='S'?s:c?s/c:B}return c?f==='MIN'?mn:mx:0},
M=(f,aa)=>{if(!aa.length)return A;let c=0;for(let X of aa){let r=b(X);for(let vv of r?m(X).map(h):[Q(X)]){if(r){if(typeof vv==='number')c++}else if(vv!==undefined&&!K(n(vv)))c++}}return c},
N=(f,aa)=>{if(!aa.length)return A;let s='';for(let X of aa){let r=b(X);for(let vv of r?m(X).map(h):[Q(X)]){if(K(vv))return vv;s+=t(vv)}}return s},
V=(f,aa)=>{if(aa.length<3||aa.length>4)return A;let vv=Q(aa[0]);if(K(vv))return vv;if(vv===undefined)return E;let tt=aa[1];if(!b(tt))return A;let cc=q(Q(aa[2]));if(K(cc))return cc;let pp=aa.length>3?v(Q(aa[3])):true;if(K(pp))return pp;let bb=l(tt);if(cc<1)return A;if(cc>bb[2]-bb[0]+1)return C;let ff=m(['G',g(bb[0])+bb[1],g(bb[0])+bb[3]]).map(h);let qq=a(vv,ff,pp?1:0);if(qq<0)return E;return h(g(bb[0]+cc-1)+(bb[1]+qq))},
W=(f,aa)=>{if(aa.length<2||aa.length>3)return A;let tt=aa[0];if(!b(tt))return A;let bb=l(tt),hh=bb[3]-bb[1]+1,ww=bb[2]-bb[0]+1,rr=q(Q(aa[1]));if(K(rr))return rr;let cc;if(aa.length>2){cc=q(Q(aa[2]));if(K(cc))return cc}else if(hh===1&&ww>1){cc=rr;rr=1}else cc=1;if(rr<1||cc<1)return A;if(rr>hh||cc>ww)return C;return h(g(bb[0]+cc-1)+(bb[1]+rr-1))},
X=(f,aa)=>{if(aa.length<2||aa.length>3)return A;let vv=Q(aa[0]);if(K(vv))return vv;if(vv===undefined)return E;let tt=aa[1];if(!b(tt))return A;let yy=aa.length>2?q(Q(aa[2])):1;if(K(yy))return yy;yy=Math.sign(yy);let bb=l(tt),hh=bb[3]-bb[1]+1,ww=bb[2]-bb[0]+1;if(hh>1&&ww>1)return E;let ss=m(tt).map(h);let pp=a(vv,ss,yy);if(pp<0)return E;return pp+1},
FT={__proto__:null,SUM:L,AVERAGE:L,MIN:L,MAX:L,COUNT:M,CONCAT:N,VLOOKUP:V,INDEX:W,MATCH:X},
fn=nn=>{let f=nn[1],aa=nn.slice(2);if(FT[f])return FT[f](f,aa);if(f==='IF'){if(aa.length<2||aa.length>3)return A;let bb=v(Q(aa[0]));if(K(bb))return bb;return bb?Q(aa[1]):aa.length>2?Q(aa[2]):false}if(f==='LEFT'||f==='RIGHT'||f==='LEN'){if(f==='LEN'?aa.length!==1:aa.length<1||aa.length>2)return A;let ss=t(Q(aa[0]));if(K(ss))return ss;if(f==='LEN')return ss.length;let kk=aa.length>1?q(Q(aa[1])):1;if(K(kk))return kk;if(kk<0)return A;return f==='LEFT'?ss.slice(0,kk):ss.slice(ss.length-kk)}if(f==='DATE'){if(aa.length!==3)return A;let[yy,mm,dd]=aa.map(v=>q(Q(v)));if(K(yy))return yy;if(K(mm))return mm;if(K(dd))return dd;if(yy<1900||yy>9999)return F;let ss=(Date.UTC(yy,mm-1,dd)-H)/864e5;return ss<61||ss>2958465?F:ss}if(f==='YEAR'||f==='MONTH'||f==='DAY'){if(aa.length!==1)return A;let ss=n(Q(aa[0]));if(K(ss))return ss;ss=Math.floor(ss);if(ss<61||ss>2958465)return F;let dd=new Date(H+ss*864e5).toISOString();return +dd.slice(f==='YEAR'?0:f==='MONTH'?5:8,f==='YEAR'?4:f==='MONTH'?7:10)}return D},
Q=nn=>{if(!Array.isArray(nn))return nn;let o=nn[0];if(o==='R')return h(nn[1]);if(o==='G')return A;if(o==='C')return fn(nn);let l=Q(nn[1]);if(K(l))return l;let r=Q(nn[2]);if(K(r))return r;if(o==='&')return t(l)+t(r);if('<=>'.includes(o[0])){if(l===undefined)l=d(r);if(r===undefined)r=d(l);let s=k(l)!==k(r)?k(l)<k(r)?-1:1:c(l,r);return o==='='?s===0:o==='<>'?s!==0:o==='<'?s<0:o==='>'?s>0:o==='<='?s<=0:s>=0}let xx=n(l),yy=n(r);if(K(xx))return xx;if(K(yy))return yy;let zz=o==='+'?xx+yy:o==='-'?xx-yy:o==='*'?xx*yy:o==='/'?yy===0?B:xx/yy:xx===0&&yy===0?F:xx===0&&yy<0?B:Math.pow(xx,yy);if(K(zz))return zz;if(zz!==zz||!isFinite(zz))return F;return zz},
o=()=>{let j=J;while(J<S.length&&/[A-Za-z0-9$]/.test(S[J]))J++;return S.slice(j,J)},
T=w=>{let m=/^\$?([A-Za-z])\$?(\d+)$/.exec(w);return m?m[1].toUpperCase()+ +m[2]:null},
U=l=>{let xx=l===4?i():U(l+1);for(;;){let oo=P[l].find(qq=>S.startsWith(qq,J));if(!oo)return xx;J+=oo.length;let yy=l===4?i():U(l+1);xx=[oo,xx,yy]}},
i=()=>{let c=S[J];if(c==='-'||c==='+'){J++;let xx=i();return c==='-'?['*',-1,xx]:xx}let xx=j();for(;;){if(S[J]!=='%')return xx;J++;xx=['/',xx,100]}},
j=()=>{let c=S[J];if(c==='('){J++;let xx=U(0);if(S[J]===')')J++;return xx}if(c==='"'){let mm=/^"([^"]*)"/.exec(S.slice(J));if(!mm)return D;J+=mm[0].length;return mm[1]}if(c>='0'&&c<='9'){let mm=/^\d+(\.\d+)?/.exec(S.slice(J));J+=mm[0].length;return +mm[0]}let ww=o(),uu=ww.toUpperCase();if(uu==='TRUE'||uu==='FALSE')return uu==='TRUE';let rr=T(ww);if(rr){if(S[J]===':'){J++;let r2=T(o());if(r2){R.push(...m(['G',rr,r2]));return['G',rr,r2]}}R.push(rr);return['R',rr]}if(S[J]==='('){J++;let aa=[];for(;;){if(S[J]===')')break;aa.push(U(0));if(S[J]!==',')break;J++}if(S[J]===')')J++;return['C',uu,...aa]}return D},
Z=v=>v===undefined?'""':typeof v==='number'?''+v:typeof v==='string'?'"'+v+'"':typeof v==='boolean'?(v?'TRUE':'FALSE'):v.e;
for(const id of fs.readdirSync(I)){
let L=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n').filter(Boolean);
w={};x={};y={};z={};
for(let l of L){let pp=l.split('\t'),ff=pp[0],cc=pp[1];cc[0]==='='?(x[ff]=(S=cc.slice(1).replace(/"([^"]*)"| /g,m=>m===' '?'':m),J=0,R=[],U(0)),z[ff]=R):w[ff]=cc[0]==="'"?cc.slice(1):cc==='TRUE'?true:cc==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(cc)?+cc:cc}
for(let ff in z){let ss=[];const d=v=>v===ff||!ss.includes(v)&&(ss.push(v),(z[v]||[]).some(d));if(z[ff].some(d))y[ff]=G}
let oo=[];for(let ff in x)oo.push(ff+'\t'+Z(h(ff)));
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',oo.join('\n')+'\n');
}
