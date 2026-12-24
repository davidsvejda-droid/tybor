(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`modulepreload`,t=function(e,t){return new URL(e,t).href},n={},r={},i=function(e){return e.pathname.endsWith(`.css`)},a=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},o=function(o,s,c){let l=Promise.resolve();if(s&&s.length>0){let o,u=document.querySelector(`meta[property=csp-nonce]`),d=u?.nonce||u?.getAttribute(`nonce`);l=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(s.map(s=>{var l;s=t(s,c);let u=(l=s,import.meta.resolve?new URL(import.meta.resolve(l)):new URL(l,import.meta.url)),f=i(u);return a(n,u.href,()=>{if(o===void 0){o={all:new Set,styles:new Set};let e=document.getElementsByTagName(`link`);for(let t=e.length-1;t>=0;t--){let n=e[t];o.all.add(n.href),n.rel===`stylesheet`&&o.styles.add(n.href)}}let t=f?o.styles:o.all,n=f?r[u.href]:void 0;if(!n&&t.has(u.href))return;let i=document.createElement(`link`);if(i.rel=f?`stylesheet`:e,f||(i.as=`script`),i.crossOrigin=``,i.href=u.href,d&&i.setAttribute(`nonce`,d),n&&delete r[u.href],n?.isConnected?n.replaceWith(i):document.head.appendChild(i),f)return new Promise((e,t)=>{let n=a=>{i.removeEventListener(`load`,n),i.removeEventListener(`error`,n),a.type===`error`?(r[u.href]=i,t(Error(`Unable to preload CSS for ${u}`))):e(a)};i.addEventListener(`load`,n),i.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function u(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return l.then(e=>{for(let t of e||[])t.status===`rejected`&&u(t.reason);return o().catch(u)})},s=new URLSearchParams(location.search).has(`mala`)||location.hash===`#pixel`,c=s?(await o(async()=>{let{default:e}=await import(`./scene-v54ALxBe.js`);return{default:e}},[],import.meta.url)).default:await(async()=>{try{let e=await fetch(`./mapa/zaklad.json`,{cache:`no-cache`});if(!e.ok)throw Error(String(e.status));return await e.json()}catch(e){throw document.querySelector(`#err`).textContent=`Mapu se nepodařilo načíst. Zkontroluj připojení a načti stránku znovu.`,e}})(),l=s?(await o(async()=>{let{default:e}=await import(`./zelen-mala-BRENhPuK.js`);return{default:e}},[],import.meta.url)).default:null,u=c,d=u.bounds,f=d.x1-d.x0,p=d.z1-d.z0,m=[23.6,141.2],h=[-20,-22.8],g=u.pre,_=!!u.dem.b64||!!g,v=_?0:132,y=_?.1:1;u.dem.b64&&(u.dem.h=new Int16Array(Uint8Array.from(atob(u.dem.b64),e=>e.charCodeAt(0)).buffer));function b(e){let t=u.river;if(!t)return 0;let n=Math.min(t.off.length-1.001,Math.max(0,(e-d.x0)/t.step)),r=n|0;return w(t.off[r],t.off[r+1],n-r)}var x=e=>_?Math.max(T(200,420,e),1-T(-330,-250,e)):0,S=_?-230:d.x0;function C(e){let t=e|0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var w=(e,t,n)=>e+(t-e)*n,T=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function E(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++)e[i][1]>n!=e[a][1]>n&&t<(e[a][0]-e[i][0])*(n-e[i][1])/(e[a][1]-e[i][1])+e[i][0]&&(r=!r);return r}function D(e,t,n,r){let i=r[0]-n[0],a=r[1]-n[1],o=Math.min(1,Math.max(0,((e-n[0])*i+(t-n[1])*a)/(i*i+a*a||1)));return[Math.hypot(e-n[0]-i*o,t-n[1]-a*o),o]}function O(e,t,n,r=!1){let i=1e9;for(let a=0;a<e.length-+!r;a++)i=Math.min(i,D(t,n,e[a],e[(a+1)%e.length])[0]);return i}var k=class{c;pad;m=new Map;constructor(e,t){this.c=e,this.pad=t}add(e,t,n){let r=this.c,i=this.pad;for(let a=Math.floor((Math.min(e[0],t[0])-i)/r);a<=Math.floor((Math.max(e[0],t[0])+i)/r);a++)for(let o=Math.floor((Math.min(e[1],t[1])-i)/r);o<=Math.floor((Math.max(e[1],t[1])+i)/r);o++){let e=a*65536+o,t=this.m.get(e);t?t.push(n):this.m.set(e,[n])}}near(e,t){return this.m.get(Math.floor(e/this.c)*65536+Math.floor(t/this.c))??A}},A=[],j=(e,t=!1)=>{let n=[];for(let r=0;r<e.length-+!t;r++)n.push({a:e[r],b:e[(r+1)%e.length]});return n},M=(e,t=0)=>{let n=1e9,r=1e9,i=-1e9,a=-1e9;for(let t of e)n=Math.min(n,t[0]),r=Math.min(r,t[1]),i=Math.max(i,t[0]),a=Math.max(a,t[1]);return[n-t,r-t,i+t,a+t]},N=(e,t,n)=>t>=e[0]&&n>=e[1]&&t<=e[2]&&n<=e[3],P=64,F=new k(32,P),ee=u.water.map(e=>({w:e,q:M(e)})),te=(e,t,n)=>ee.some(({w:r,q:i})=>r!==n&&N(i,e,t)&&E(r,e,t)),I=u.water.map(e=>j(e,!0).filter(({a:e,b:t})=>{let n=Math.hypot(t[0]-e[0],t[1]-e[1])||1,r=-(t[1]-e[1])/n*.6,i=(t[0]-e[0])/n*.6,a=(e[0]+t[0])/2,o=(e[1]+t[1])/2;return!(te(a+r,o+i)&&te(a-r,o-i))}));for(let e of I)for(let t of e)F.add(t.a,t.b,t);var L=(e,t)=>{let n=P;for(let r of F.near(e,t))n=Math.min(n,D(e,t,r.a,r.b)[0]);return n},ne=(e,t)=>{let n=L(e,t);return te(e,t)?-n:n},R=new Map,z=(e,t)=>R.get(Math.floor((e-d.x0)/600)+`,`+Math.floor((t-d.z0)/600)),B=(e,t)=>!g||R.has(Math.floor((e-d.x0)/600)+`,`+Math.floor((t-d.z0)/600)),re=120,ie=30;function ae(e,t){let{step:n,nx:r,nz:i,h:a}=u.dem,o=Math.min(r-1.001,Math.max(0,(e-d.x0)/n)),s=Math.min(i-1.001,Math.max(0,(t-d.z0)/n)),c=o|0,l=s|0,f=o-c,p=s-l;if(g){let e=c/re|0,t=l/re|0,n=R.get(e+`,`+t)?.dem;if(!n)return ie;let r=(l-t*re)*121+c-e*re;return w(w(n[r],n[r+1],f),w(n[r+re+1],n[r+re+2],f),p)*y-v}return w(w(a[l*r+c],a[l*r+c+1],f),w(a[(l+1)*r+c],a[(l+1)*r+c+1],f),p)*y-v}var V=[`primary`,`primary_link`,`secondary`,`secondary_link`,`tertiary`,`tertiary_link`],oe={primary:8,secondary:7.5,tertiary:7.5,primary_link:5,secondary_link:5,tertiary_link:5,residential:6,unclassified:5.5,service:4,footway:2.2,cycleway:3,path:1.6,track:2.6,steps:2.2},H=e=>e.w===1&&e.o?5:oe[e.k]??3,se=[],ce=Math.min(92,(d.x1-S)/5);for(let e=0;e<=ce;e++){let t=S+e*5,n=-55;for(let e of[...u.rails.map(e=>e.p),...u.roads.filter(e=>V.includes(e.k)).map(e=>e.p)])for(let r=0;r+1<e.length;r++){let[i,a]=[e[r],e[r+1]];if(t>=Math.min(i[0],a[0])&&t<=Math.max(i[0],a[0])&&i[0]!==a[0]){let e=w(i[1],a[1],(t-i[0])/(a[0]-i[0]));e<n&&e>-170&&(n=e)}}se.push(n-5)}var le=e=>{let t=Math.min(ce,Math.max(0,Math.round((e-S)/5))),n=0,r=0;for(let e=t-3;e<=t+3;e++)se[e]!==void 0&&(n+=se[e],r++);return n/r};function U(e,t,n){let r=Math.hypot(e.b[0]-e.a[0],e.b[1]-e.a[1]),i=(e.b[0]-e.a[0])/r,a=(e.b[1]-e.a[1])/r;return[(t-e.a[0])*i+(n-e.a[1])*a,(t-e.a[0])*a-(n-e.a[1])*i,r]}function ue(e,t){let n=de(e,t);for(let r of u.ports??[]){let[i,a,o]=U(r,e,t),s=Math.hypot(Math.max(0,-i,i-o),Math.max(0,a-r.w));a>-6&&s<22&&(n=w(r.y,n,T(0,22,s)))}return n}function de(e,t){let n=ae(e,t),r=x(e);if((t-=b(e))>40||r===1)return Math.max(n,2.1);let i=le(e),a=7*T(-20,-40,t)+2;return w(w(a,Math.max(n,a),T(i,i-26,t)),Math.max(n,2.1),r)}var fe=new k(16,34),pe=g?.dive??[];for(let e of pe)fe.add(e,e,{p:e});var W=e=>e[0]+`,`+e[1],G=new Map;function me(e,t){let[n,r]=e.p[0][0]>e.p[e.p.length-1][0]?[e.p[0],e.p[e.p.length-1]]:[e.p[e.p.length-1],e.p[0]],i=Math.hypot(t[0]-r[0],t[1]-r[1])/Math.hypot(n[0]-r[0],n[1]-r[1]);return _?w(14,ue(n[0],n[1]),i):14}var he=_?u.roads.filter(e=>e.b&&V.includes(e.k)&&e.p.every(e=>e[0]>0&&x(e[0])>=1)):[],ge=_?[...u.roads,...u.rails].filter(e=>e.b&&e.p.every(e=>e[0]<0&&x(e[0])>=1)):[],K=new Map;if(g&&(u.roads.forEach((e,t)=>e.p.forEach((e,n)=>G.set(W(e),g.ry[t][n]))),u.rails.forEach((e,t)=>e.p.forEach((e,n)=>G.set(W(e),g.ty[t][n])))),!g)for(let e of he){let t=[0];for(let n=1;n<e.p.length;n++)t.push(t[n-1]+Math.hypot(e.p[n][0]-e.p[n-1][0],e.p[n][1]-e.p[n-1][1]));let n=t[t.length-1],r=ue(...e.p[0]),i=ue(...e.p[e.p.length-1]),a=[];for(let n of u.rails)for(let r=0;r+1<n.p.length;r++)for(let i=0;i+1<e.p.length;i++){let[o,s,c,l]=[e.p[i],e.p[i+1],n.p[r],n.p[r+1]],u=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]);if(u(o,s,c)*u(o,s,l)>=0||u(c,l,o)*u(c,l,s)>=0)continue;let d=u(c,l,o)/(u(c,l,o)-u(c,l,s));a.push([w(t[i],t[i+1],d),ue(w(o[0],s[0],d),w(o[1],s[1],d))])}let o=Math.min(...a.map(e=>e[0])),s=Math.max(...a.map(e=>e[0])),c=Math.max(...a.map(e=>e[1]))+7;e.p.forEach((e,l)=>{let u=t[l],d=w(r,i,u/n)+1.5,f=Math.max(0,o-u,u-s);K.set(e[0]+`,`+e[1],a.length?Math.max(d,w(c,d,T(12,Math.max(60,u<o?o:n-s),f))):d)})}if(!g)for(let e of u.roads)for(let t of e.p){let n=t[1]-b(t[0])<0,r=Math.hypot(t[0]-m[0],t[1]-m[1]),i=ue(t[0],t[1]);V.includes(e.k)&&!(_&&t[1]<-260)&&(i=w(n?9:w(13,i,T(85,170,r)),i,x(t[0]))),e.b&&V.includes(e.k)&&x(t[0])<1&&(i=n?t[0]<-100||t[0]>38?9:13:e.id===25734391?me(e,t):13),i=K.get(W(t))??i,(!G.has(W(t))||e.b&&V.includes(e.k))&&G.set(W(t),i)}var _e=_?u.rails:[];if(_&&!g){for(let e of _e)for(let t of e.p)G.has(W(t))||G.set(W(t),ue(t[0],t[1]));let e=new Set(_e.flatMap(e=>e.p.map(W)));for(let t of u.roads)for(let n of t.p)x(n[0])<1&&e.delete(W(n));let t=new Map,n=new Map;for(let r of[...u.roads,..._e])for(let i=0;i+1<r.p.length;i++){let a=W(r.p[i]),o=W(r.p[i+1]),s=1/Math.max(2,Math.hypot(r.p[i][0]-r.p[i+1][0],r.p[i][1]-r.p[i+1][1]));for(let[c,l,u,d]of[[a,o,...r.p[i]],[o,a,...r.p[i+1]]])t.has(c)||(t.set(c,new Map),n.set(c,K.has(c)?0:e.has(c)||u<200&&d<-260?1:x(u))),t.get(c).set(l,s)}let r=new k(24,16),i=new Map,a=e=>`k`in e?H(e)/2:2.2,o=[...u.roads.filter(e=>!e.b&&!e.tn&&(V.includes(e.k)||[`residential`,`service`,`unclassified`].includes(e.k))),..._e];for(let e of o)for(let t of j(e.p))r.add(t.a,t.b,{...t,w:a(e),o:e});for(let e of o)for(let t of e.p){let o=W(t),s=a(e);if(n.get(o))for(let n of r.near(t[0],t[1])){if(n.o===e||W(n.a)===o||W(n.b)===o)continue;let[r,a]=D(t[0],t[1],n.a,n.b),c=s+n.w+6;if(r<c){let t=i.get(o)??[];t.push([W(n.a),W(n.b),a,.5*(1-T(c-4,c,r)),e,n.o]),i.set(o,t)}}}let s=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]),c=new k(32,2),l=new Map,d=[],f=new Set;if(ge.length){for(let e of[...u.roads.filter(e=>!e.tn&&e.k!==`steps`),..._e])for(let t of j(e.p))t.a[0]<0&&c.add(t.a,t.b,{...t,r:e});for(let e of ge){e.p.forEach((t,n)=>{n&&n<e.p.length-1&&f.add(W(t))});for(let{a:t,b:n}of j(e.p)){let r=new Set,i=Math.ceil(Math.hypot(n[0]-t[0],n[1]-t[1])/12);for(let a=0;a<=i;a++)for(let o of c.near(w(t[0],n[0],a/i),w(t[1],n[1],a/i))){if(r.has(o)||o.r===e||o.r.b&&(o.r.l??1)>=(e.l??1)||(r.add(o),s(t,n,o.a)*s(t,n,o.b)>=0||s(o.a,o.b,t)*s(o.a,o.b,n)>=0))continue;let i=s(o.a,o.b,t)/(s(o.a,o.b,t)-s(o.a,o.b,n)),a=s(t,n,o.a)/(s(t,n,o.a)-s(t,n,o.b)),c=!(`k`in o.r),u=`k`in o.r&&(V.includes(o.r.k)||[`residential`,`unclassified`,`service`].includes(o.r.k)),f=`k`in e;for(let[t,n]of[[e,o.r],[o.r,e]])l.has(t)||l.set(t,new Set),l.get(t).add(n);d.push({u:[W(t),W(n),i],d:[W(o.a),W(o.b),a],h:c?f?6.6:5.8:u?5.6:3.8,ru:!(`k`in e),rd:c,k:c||f?.6:.4,p:[w(t[0],n[0],i),w(t[1],n[1],i)]})}}}for(let[e,t]of i){let n=e.split(`,`).map(Number);n[0]<0&&d.some(e=>Math.hypot(e.p[0]-n[0],e.p[1]-n[1])<45)&&i.set(e,t.filter(([,,,,e,t])=>!(`k`in e)&&!(`k`in t)&&!l.get(e)?.has(t)))}}let p=[],m=[...u.roads.filter(e=>!e.tn&&e.k!==`steps`),..._e];if(d.length)for(let e of m)for(let{a:t,b:n}of j(e.p))t[0]<0&&d.some(e=>Math.abs(e.p[0]-t[0])<260&&Math.abs(e.p[1]-t[1])<260)&&p.push([W(t),W(n),Math.max(1,Math.hypot(t[0]-n[0],t[1]-n[1]))*(`k`in e?V.includes(e.k)?.08:.11:.03)]);for(let e of d)fe.add(e.p,e.p,e),pe.push(e.p);let h=new Map,g=e=>{let t=h.get(e);return t===void 0&&h.set(e,t=h.size),t};for(let e of G.keys())g(e);let _=h.size,v=new Float64Array(_),y=new Float64Array(_),b=new Float64Array(_),S=new Float64Array(_);for(let[e,t]of G)v[g(e)]=y[g(e)]=t;for(let[e,t]of n)S[g(e)]=t;let C=[],E=[],O=[0],A=[],M=[],N=[0],P=[],F=[],ee=[],te=[];for(let[e,r]of t)if(n.get(e)){C.push(g(e)),E.push(f.has(e)?1e-6:.0025);for(let[e,t]of r)A.push(g(e)),M.push(t);O.push(A.length);for(let[t,n,r,a]of i.get(e)??[])P.push(g(t)),F.push(g(n)),ee.push(r),te.push(a);N.push(P.length)}let I=d.map(e=>({u:[g(e.u[0]),g(e.u[1])],ut:e.u[2],d:[g(e.d[0]),g(e.d[1])],dt:e.d[2],h:e.h,k:e.k,ru:e.ru,rd:e.rd})),L=p.map(([e,t,n])=>({a:g(e),b:g(t),g:n})),ne=L.slice().reverse(),R=new Map,z=(e,t)=>{S[e]&&Math.abs(t)>Math.abs(R.get(e)??0)&&R.set(e,t)},B=(e,t)=>{for(let n=e;n<t;n++){b.set(v);for(let e=0;e<C.length;e++){let t=C[e],n=E[e],r=y[t]*n;for(let t=O[e];t<O[e+1];t++)r+=b[A[t]]*M[t],n+=M[t];for(let t=N[e];t<N[e+1];t++)r+=(b[P[t]]+(b[F[t]]-b[P[t]])*ee[t])*te[t],n+=te[t];v[t]=Math.max(3,b[t]+(r/n-b[t])*S[t])}if(n>60)for(let e=0;e<4;e++)for(let{a:t,b:n,g:r}of e%2?L:ne){let e=Math.abs(v[t]-v[n])-r;if(e<=0)continue;let[i,a]=v[t]<v[n]?[t,n]:[n,t];S[i]&&(v[i]+=e*.2),S[a]&&(v[a]-=e*.8)}if(I.length){R.clear();for(let e of I){let t=w(v[e.u[0]],v[e.u[1]],e.ut),n=w(v[e.d[0]],v[e.d[1]],e.dt),r=n+e.h-t;if(r<=0)continue;let i=Math.max(0,Math.min(1,(n-4)/2)),a=!S[e.u[0]]&&!S[e.u[1]]?1:(1-e.k)*i,o=1-a;z(e.u[0],r*o),z(e.u[1],r*o),z(e.d[0],-r*a),z(e.d[1],-r*a)}for(let[e,t]of R)v[e]=Math.max(3,v[e]+t)}}};B(0,220);{let e=.025,t=[],n=new Set,r=v.slice(),i=new k(24,8),a=d.filter(e=>e.ru&&e.rd);for(let r of _e)for(let a of j(r.p)){let o=g(W(a.a)),s=g(W(a.b));n.add(o).add(s),t.push([o,s,Math.hypot(a.a[0]-a.b[0],a.a[1]-a.b[1])*e]),i.add(a.a,a.b,{...a,o:r})}for(let n of _e)for(let o of n.p)for(let s of i.near(o[0],o[1])){if(s.o===n||l.get(n)?.has(s.o)||(n.l??0)!==(s.o.l??0)&&n.b&&s.o.b)continue;let[i]=D(o[0],o[1],s.a,s.b),c=g(W(o));if(i<7&&!(a.some(e=>Math.hypot(e.p[0]-o[0],e.p[1]-o[1])<220)&&((n.l??0)!==(s.o.l??0)||Math.abs(r[c]-(r[g(W(s.a))]+r[g(W(s.b))])/2)>.8)))for(let n of[s.a,s.b]){let r=Math.hypot(o[0]-n[0],o[1]-n[1]);r>.1&&t.push([g(W(o)),g(W(n)),r*e])}}let o=[...n],s=new Map(o.map(e=>[e,[]]));for(let[e,n,r]of t)s.get(e).push([n,r]),s.get(n).push([e,r]);let c=(e,t)=>{let n=e.slice(),r=o.slice().sort((n,r)=>(e[r]-e[n])*t),i=new Set(r);for(let e=0;e<r.length;e++){let a=r[e];i.delete(a);for(let[e,o]of s.get(a)){let s=n[a]-o*t;(s-n[e])*t>1e-4&&(n[e]=s,i.has(e)||(i.add(e),r.push(e)))}}return n},u=(t,n)=>{for(let r=0;r<n;r++){let n=t.slice();for(let r of o){let i=n[r]*.1,a=.1;for(let[t,o]of s.get(r)){let r=e/Math.max(o,.05);i+=n[t]*r,a+=r}t[r]=i/a}}},f=(e,t)=>{let n=new Map(e.map(e=>[e,0])),r=[...e];for(let e=0;e<r.length;e++)for(let[t,i]of s.get(r[e])){let a=n.get(r[e])+i;a<(n.get(t)??12)&&(n.set(t,a),r.push(t))}return Math.min(...t.map(e=>n.get(e)??12))},p=I.flatMap(e=>{if(!e.ru||!e.rd)return[];let t=f(e.d,e.u);return t<e.h*1.15?[[e,t]]:[]});p.length&&console.log(`tratě se kříží blízko odbočky, sklon by nestačil:`,p.map(([e,t])=>[...h.entries()].find(t=>t[1]===e.u[0])[0]+` vyjde `+t.toFixed(1)+` m`).join(` | `));let m=c(r,1),_=c(r,-1);for(let e of o)v[e]=(m[e]+_[e])/2;for(let e=0;e<8;e++){u(v,40);let e=v.slice();for(let t of I)if(t.ru){let n=w(v[t.d[0]],v[t.d[1]],t.dt)+t.h;for(let r of t.u)e[r]=Math.max(e[r],n)}let t=c(e,1);for(let e of o)v[e]=Math.max(3,t[e])}for(let e of o)S[e]=0}B(61,200);for(let[e,t]of h)G.set(e,v[t])}if(!g)for(let[e,t]of[...G])Math.hypot(e.split(`,`)[0]-65,e.split(`,`)[1]-210)<2&&G.set(e,Math.max(t,13));var q=e=>G.get(W(e))??Y(e[0],e[1]),J=2.5,ve=f/J+1,ye=p/J+1;80*J;var be=Math.ceil(f/200),xe=new Map,Se=new k(16,17);for(let e of u.roads)if(!e.b&&!e.tn&&(V.includes(e.k)||[`residential`,`service`,`unclassified`].includes(e.k)))for(let t=0;t+1<e.p.length;t++)Se.add(e.p[t],e.p[t+1],{a:e.p[t],b:e.p[t+1],ya:G.get(W(e.p[t])),yb:G.get(W(e.p[t+1])),w:H(e)/2+(fe.near((e.p[t][0]+e.p[t+1][0])/2,(e.p[t][1]+e.p[t+1][1])/2).some(n=>D(n.p[0],n.p[1],e.p[t],e.p[t+1])[0]<1)?1.6:2.5)});for(let e of _e)if(!e.b)for(let t=0;t+1<e.p.length;t++)Se.add(e.p[t],e.p[t+1],{a:e.p[t],b:e.p[t+1],ya:G.get(W(e.p[t])),yb:G.get(W(e.p[t+1])),w:3,rail:!0});var Ce=new k(16,10);for(let e of _?[...u.roads.filter(e=>e.b&&e.id===25734391),...he]:[])for(let t of j(e.p))Ce.add(t.a,t.b,t);var we=new k(16,6);for(let e of ge)for(let t of j(e.p))we.add(t.a,t.b,{...t,w:(`k`in e?H(e)/2:2.2)+1.4,ya:G.get(W(t.a)),yb:G.get(W(t.b))});var Te=u.water.map(e=>j(e,!0)),Ee={y:0,s:0,v:0};function et(e,t){let n=0,r=0,i=0;for(let a of Se.near(e,t)){if(e<Math.min(a.a[0],a.b[0])-16||e>Math.max(a.a[0],a.b[0])+16||t<Math.min(a.a[1],a.b[1])-16||t>Math.max(a.a[1],a.b[1])+16)continue;let[o,s]=D(e,t,a.a,a.b),c=1-T(a.w,a.w+14,o);if(c>0){let e=c*c*(c>.98?300:1);n+=e,r+=e*w(a.ya,a.yb,s),i=Math.max(i,1-T(a.w-.5,a.w+2.5,o))}}let a=ue(e,t);return Ee.y=n>0?w(a,r/n,Math.min(1,n)):a,Ee.s=Math.min(1,n),Ee.v=i,Ee}var tt=new k(16,17),nt=new Set,rt=(e,t,n)=>{let r=e+`,`+n[0];if(nt.has(r))return;nt.add(r);let i=M(n);tt.add([i[0],i[1]],[i[2],i[3]],{y:t,q:i,p:n})},it=new Map([[52107614,11.8]]);function at(e,t=0){let n=it.get(t);if(n!==void 0)return[n,!0];let r=1/0,i=0,a=0;for(let{a:t,b:n}of j(e,!0))for(let e of[0,.5]){let o=w(t[0],n[0],e),s=w(t[1],n[1],e);i+=et(o,s).y,a++;for(let e of Se.near(o,s)){if(e.rail)continue;let[t,n]=D(o,s,e.a,e.b);t-e.w<6&&(r=Math.min(r,w(e.ya,e.yb,n)))}}return r<1/0?[r,!0]:[i/a,!1]}function ot(e,t){let n=e*80,r=Math.max(0,t*80-2),i=Math.min(ve-1,n+80+4)-n+1,a=Math.min(ye-1,t*80+80+4+2)-r+1,o=new Float32Array(i*a),s=new Float32Array(i*a),c=new Float32Array(i*a),l=new Uint8Array(i),f=d.x0+n*J,p=d.z0+r*J,g=p+a*J,_=Te.map(e=>e.filter(({a:e,b:t})=>Math.max(e[1],t[1])>=p&&Math.min(e[1],t[1])<=g));for(let e=0;e<a;e++){let t=d.z0+(r+e)*J;l.fill(0);for(let e of _){let n=[];for(let{a:r,b:i}of e)r[1]>t!=i[1]>t&&n.push((i[0]-r[0])*(t-r[1])/(i[1]-r[1])+r[0]);n.sort((e,t)=>e-t);for(let e=0;e+1<n.length;e+=2)l.fill(1,Math.max(0,Math.min(i,Math.ceil((n[e]-f)/J))),Math.max(0,Math.min(i,Math.ceil((n[e+1]-f)/J))))}for(let n=0;n<i;n++){let r=f+n*J,a=x(r);et(r,t);let d=Ee.y,p=0,g=0,_=0,v=Ee.s;for(let e of tt.near(r,t)){if(Math.max(e.q[0]-r,r-e.q[2],e.q[1]-t,t-e.q[3])>16)continue;let n=E(e.p,r,t)?0:O(e.p,r,t,!0),i=1-T(2.5,10,n);if(_=Math.max(_,1-T(4,16,n)),i>0){let t=i*i*(i>.98?300:1);p+=t,g+=t*e.y}}p>0&&(d=w(d,g/p,Math.min(1,p)*(1-Ee.v)));let y=L(r,t),b=l[n]?-y:y;c[e*i+n]=-b;let S=a<1?T(0,3,le(r)-4-t):0;a&&(S=w(S,T(.22,.42,Math.hypot(ae(r+8,t)-ae(r-8,t),ae(r,t+8)-ae(r,t-8))/16),a)),s[e*i+n]=S*(1-v)*(1-_)*T(7,12,b);let C=b<7?u.ports?.find(e=>{let[n,i,a]=U(e,r,t);return n>0&&n<a&&i>-8&&i<9}):void 0;b<7&&(d=C?w(-3,b<1.4?Math.min(d,C.y):d,T(-2.4,-.1,b)):w(-3,Math.min(d,9),T(-2.2,1.6,b)));let k=Math.hypot(m[0]-h[0],m[1]-h[1]),A=(m[0]-h[0])/k,j=(m[1]-h[1])/k,M=(r-h[0])*A+(t-h[1])*j;Math.abs((r-h[0])*-j+(t-h[1])*A)<12.5&&M>0&&M<k+3&&(d=Math.min(d,M<k-3?11.4:12.96));for(let e of Ce.near(r,t)){if(r<Math.min(e.a[0],e.b[0])-9||r>Math.max(e.a[0],e.b[0])+9||t<Math.min(e.a[1],e.b[1])-9||t>Math.max(e.a[1],e.b[1])+9)continue;let[n,i]=D(r,t,e.a,e.b),a=Math.hypot(e.b[0]-e.a[0],e.b[1]-e.a[1]),o=((r-e.a[0])*(e.b[0]-e.a[0])+(t-e.a[1])*(e.b[1]-e.a[1]))/a;n<8&&o>-.5&&o<a+.5&&(d=Math.min(d,w(G.get(W(e.a)),G.get(W(e.b)),i)-.1))}if(r<0)for(let e of we.near(r,t)){let[n,i]=D(r,t,e.a,e.b);n<e.w+.8&&(d=Math.min(d,w(e.ya,e.yb,i)-.12))}o[e*i+n]=d}}let v=new Map,y=(e,t)=>{let c=Math.min(ve-1,e*4),l=Math.min(ye-1,t*4),u=(l-r)*i+c-n;if(!v.has(u)){let e=Math.abs(o[Math.max(0,l-r-2)*i+c-n]-o[Math.min(a-1,l-r+2)*i+c-n])/10;v.set(u,s[u]?(C(Math.imul(Math.round(d.x0+c*J),73856093)^Math.imul(Math.round(d.z0+l*J),19349663))()-.5)*Math.min(11,1.5+e*11)*s[u]:0)}return o[u]+v.get(u)},b=new Float32Array(6561),S=new Float32Array(6561);for(let e=0;e<81;e++)for(let a=0;a<81;a++){let l=Math.min(ve-1,n+a),u=Math.min(ye-1,t*80+e),d=(u-r)*i+l-n,f=s[d];S[e*81+a]=c[d];let p=o[d];if(f>0){let e=Math.min((ve-2)/4|0,l/4|0),t=Math.min((ye-2)/4|0,u/4|0),n=l/4-e,r=u/4-t,i=y(e,t),a=y(e+1,t),o=y(e,t+1),s=y(e+1,t+1);p=w(p,n+r<1?i+(a-i)*n+(o-i)*r:s+(o-s)*(1-n)+(a-s)*(1-r),f)}b[e*81+a]=p}return{h:b,shore:S}}var st=(e,t)=>{if(!g)return!0;let n=d.x0+e*200,r=d.z0+t*200;for(let e of[n-30,n+200+30])for(let t of[r-30,r+200+30])if(e>d.x0&&e<d.x1&&t>d.z0&&t<d.z1&&!B(e,t))return!1;return!0};function ct(e,t){let n=t*be+e,r=xe.get(n);if(!r){if(e<0||t<0||e>=be||t*200>=p||!st(e,t))return null;xe.set(n,r=ot(e,t))}return r}function lt(e,t,n){for(let r of xe.keys()){let i=r%be,a=r/be|0;Math.hypot(Math.max(0,d.x0+i*200-e,e-d.x0-(i+1)*200),Math.max(0,d.z0+a*200-t,t-d.z0-(a+1)*200))>n&&xe.delete(r)}}var ut=-1,dt=-1,ft=null;function Y(e,t){let n=Math.min(ve-1.001,Math.max(0,(e-d.x0)/J)),r=Math.min(ye-1.001,Math.max(0,(t-d.z0)/J)),i=n|0,a=r|0,o=n-i,s=r-a,c=i/80|0,l=a/80|0;if((c!==ut||l!==dt||!ft)&&(ft=ct(c,l),ut=c,dt=l,!ft))return ue(e,t);let u=(a-l*80)*81+i-c*80,f=ft.h,p=f[u],m=f[u+1],h=f[u+80+1],g=f[u+80+2];return o+s<1?p+(m-p)*o+(h-p)*s:g+(h-g)*(1-o)+(m-g)*(1-s)}var pt=new k(24,40);for(let e of u.roads)if(!e.tn)for(let t of j(e.p))pt.add(t.a,t.b,{...t,w:H(e)/2,r:e});for(let e of u.rails)if(!e.b)for(let t of j(e.p))pt.add(t.a,t.b,{...t,w:2});function mt(e,t,n){let r=40;for(let i of pt.near(e,t))(!n||n(i))&&(r=Math.min(r,D(e,t,i.a,i.b)[0]-i.w));return r}var ht=new k(24,60),gt=new Map,_t=new k(40,80),vt=e=>{let t=M(e.p);if(gt.set(e,t),ht.add([t[0],t[1]],[t[2],t[3]],{b:e,s:j(e.p,!0)}),(t[2]-t[0])*(t[3]-t[1])>=45){let e=[(t[0]+t[2])/2,(t[1]+t[3])/2];_t.add(e,e,e)}};function yt(e,t,n,r){let i=new Set;for(let a=e;a<n+24;a+=24)for(let o=t;o<r+24;o+=24)for(let s of ht.near(Math.min(a,n),Math.min(o,r))){let a=gt.get(s.b);a[2]>e&&a[0]<n&&a[3]>t&&a[1]<r&&i.add(s.b)}return[...i].sort((e,t)=>e.id-t.id)}function bt(e,t,n){let r=60;for(let i of ht.near(e,t)){if(n&&!n(i.b))continue;let a=gt.get(i.b);if(!(Math.max(a[0]-e,e-a[2],a[1]-t,t-a[3])>=r)){if(E(i.b.p,e,t))return 0;for(let n of i.s)r=Math.min(r,D(e,t,n.a,n.b)[0])}}return r}var xt=new k(64,1);for(let e of u.areas){if(!e.p.length)continue;let t=M(e.p);xt.add([t[0],t[1]],[t[2],t[3]],{a:e,q:t})}var St=(e,t,n)=>xt.near(e,t).find(r=>N(r.q,e,t)&&n(r.a.k)&&E(r.a.p,e,t))?.a,Ct=l?.auta??[],wt=[`railway`,`garages`,`construction`,`industrial`,`commercial`,`retail`,`parking`],Tt=(e,t)=>!!St(e,t,e=>wt.includes(e)),Et=new Uint8Array(l?l.w*l.h:0);if(l){let e=0;for(let[,t,n]of l.g.matchAll(/([a-e])(\d*)/g)){let r=+(n||1);Et.fill(`abcde`.indexOf(t),e,e+r),e+=r}}var en=(e,t)=>{if(!l){let n=z(e,t)?.cover;return n?n[Math.floor(((t-d.z0)%600+0)/5)*re+Math.floor((e-d.x0)%600/5)]:0}let n=Math.floor((e-l.x0)/l.step),r=Math.floor((t-l.z0)/l.step);return n<0||r<0||n>=l.w||r>=l.h?0:Et[r*l.w+n]},tn=(()=>{if(!l)return[];let e=Uint8Array.from(atob(l.t),e=>e.charCodeAt(0)),t=new DataView(e.buffer),n=[];for(let r=0;r<e.length;r+=10)n.push({x:l.x0+t.getUint32(r,!0)/10,z:l.z0+t.getUint32(r+4,!0)/10,s:e[r+8]/50,k:e[r+9]});return n})();function nn(e){if(!R.has(e.k)){R.set(e.k,e);for(let t of e.b)vt(t),rt(t.id,t.y,t.p),g&&u.buildings.push(t);for(let t of e.plochy??[]){let e=[];for(let n=2;n<t.length;n+=2)e.push([t[n],t[n+1]]);rt(t[0],t[1],e)}ft=null,ut=-1}}var rn=e=>R.get(e);if(!g)for(let e of u.buildings)vt(e);if(!g){{let e=u.buildings.map(e=>{let[t,n]=at(e.p,e.id);return{b:e,y:t,st:n,q:M(e.p)}}),t=new k(16,4),n=[];for(let r of e){let e=new Set;for(let i=r.q[0];i<r.q[2]+16;i+=16)for(let a=r.q[1];a<r.q[3]+16;a+=16)for(let o of t.near(Math.min(i,r.q[2]),Math.min(a,r.q[3])))e.has(o)||(e.add(o),(r.b.p.some(e=>E(o.b.p,...e)||O(o.b.p,...e,!0)<3.5)||o.b.p.some(e=>O(r.b.p,...e,!0)<3.5))&&n.push([r,o]));t.add([r.q[0],r.q[1]],[r.q[2],r.q[3]],r)}for(let e=0;e<60;e++)for(let[e,t]of n){let n=e.y-t.y,r=Math.abs(n)-3;if(r<=0||e.st&&t.st)continue;let i=Math.sign(n)*r,a=e.st?0:t.st?1:.5;e.y-=i*a,t.y+=i*(1-a)}for(let{b:t,y:n}of e)t.y=Math.round(n*100)/100}for(let e of u.buildings)rt(e.id,e.y,e.p)}var an=(e,t)=>{let n=0;for(let r of _t.near(e,t))if(Math.hypot(r[0]-e,r[1]-t)<80&&++n>=5)return!0;return!1},on=e=>{if(e[0]>-100||!u.stream)return e[1]-b(e[0])<59;let t=1e9,n=0;for(let{a:r,b:i}of j(u.stream)){let a=D(e[0],e[1],r,i)[0];a<t&&(t=a,n=(i[0]-r[0])*(e[1]-r[1])-(i[1]-r[1])*(e[0]-r[0]))}return n<0};function sn(e,t){if(!u.places?.length||!an(e,t))return null;let n=on,r=n([e,t]),i=1e9,a=null;for(let o of u.places)if(n(o.p)===r){let n=Math.hypot(o.p[0]-e,o.p[1]-t);n<i&&(i=n,a=o.n)}return a}var cn=[],ln=new k(24,9),un=[],dn=g&&Map.groupBy(g.walks,e=>e[0]);u.roads.forEach((e,t)=>{if(e.b||e.tn||!(V.includes(e.k)||[`residential`,`unclassified`,`footway`,`steps`,`path`].includes(e.k)))return;let n=dn?.get(t)??(dn?[]:void 0);if(n&&!n.length)return;let r=(n,r)=>{let a=i.slice(n,r+1);un.push([t,n,r]),cn.push({r:e,p:a});for(let t of j(a))ln.add(t.a,t.b,{...t,w:H(e)/2+3})},i=[];for(let{a:t,b:n}of j(e.p)){let e=Math.max(1,Math.ceil(Math.hypot(n[0]-t[0],n[1]-t[1])/6));for(let r=0;r<e;r++)i.push([w(t[0],n[0],r/e),w(t[1],n[1],r/e)])}if(i.push(e.p.at(-1)),n){for(let[,e,t]of n)r(e,t);return}let a=i.map(e=>x(e[0])<.5||an(e[0],e[1])),o=()=>{let e=[];for(let t=0;t<a.length;){let n=t;for(;n+1<a.length&&a[n+1]===a[t];)n++;e.push([t,n]),t=n+1}return e},s=(e,t)=>{let n=0;for(let r=e;r<t;r++)n+=Math.hypot(i[r+1][0]-i[r][0],i[r+1][1]-i[r][1]);return n};for(let[e,t]of o())!a[e]&&e>0&&t<a.length-1&&s(e,t)<60&&a.fill(!0,e,t+1);for(let[e,t]of o())!a[e]||t===e||s(e,t)<40&&t-e<a.length-1||r(e,t)});var fn=(e,t)=>ln.near(e,t).some(n=>D(e,t,n.a,n.b)[0]<n.w),pn=[];{let e=new k(24,1);for(let t of u.rails)if(!t.b)for(let n of j(t.p))e.add(n.a,n.b,n);for(let t of u.roads){if(t.b||t.tn||!(V.includes(t.k)||[`residential`,`unclassified`,`service`].includes(t.k)))continue;let n=0,r=[];for(let{a:i,b:a}of j(t.p)){let t=Math.hypot(a[0]-i[0],a[1]-i[1])||1,o=(a[0]-i[0])/t,s=(a[1]-i[1])/t,c=new Set;for(let a=0;a<=t+12;a+=12)for(let l of e.near(i[0]+o*Math.min(a,t),i[1]+s*Math.min(a,t))){if(c.has(l))continue;c.add(l);let e=l.b[0]-l.a[0],a=l.b[1]-l.a[1],u=o*a-s*e;if(Math.abs(u)<1e-6)continue;let d=((l.a[0]-i[0])*a-(l.a[1]-i[1])*e)/u,f=((l.a[0]-i[0])*s-(l.a[1]-i[1])*o)/u;d<-.05||d>t+.05||f<-.002||f>1.002||r.push({s:n+d,p:[i[0]+o*d,i[1]+s*d],d:[o,s],e:2.4/Math.max(.35,Math.abs(u)/Math.hypot(e,a))})}n+=t}r.sort((e,t)=>e.s-t.s);for(let e=0;e<r.length;){let n=e;for(;n+1<r.length&&r[n+1].s-r[n].s<13;)n++;let i=r[e],a=r[n],o=Math.max(...r.slice(e,n+1).map(e=>e.e)),s=Math.hypot(a.p[0]-i.p[0],a.p[1]-i.p[1]);pn.push({p:[(i.p[0]+a.p[0])/2,(i.p[1]+a.p[1])/2],d:s>3?[(a.p[0]-i.p[0])/s,(a.p[1]-i.p[1])/s]:i.d,l:s/2+o,r:t}),e=n+1}}}function mn(e,t=!1,n=!1){let r=u.roads.filter(e=>V.includes(e.k)),i=new Set([e]),a=r.find(t=>t.id===e),o=n?[...a.p].reverse():[...a.p];for(let e of[!0,!1])for(;;){let n=e?o.at(-1):o[0],s=e?o.at(-2):o[1],c=null,l=0,u=-.3;for(let o of r)if(!i.has(o.id))for(let r of[!1,!0]){if(r&&o.o)continue;let i=r?[...o.p].reverse():o.p,d=e?i:[...i].reverse();if(W(d[0])!==W(n))continue;let f=n[0]-s[0],p=n[1]-s[1],m=d[1][0]-n[0],h=d[1][1]-n[1],g=(f*m+p*h)/(Math.hypot(f,p)*Math.hypot(m,h)||1)+(t&&o.k===a.k?1:0);g>u&&(u=g,c=d,l=o.id)}if(!c)break;i.add(l);for(let t of c.slice(1))e?o.push(t):o.unshift(t);if(i.size>400)break}return o}var hn=[];if(_){let e=new k(24,12),t=u.roads.filter(e=>e.o&&!e.b&&!e.tn&&!e.kr&&V.includes(e.k));for(let n of t)for(let t of j(n.p))e.add(t.a,t.b,{...t,r:n});let n=new Map(t.map((e,t)=>[e,t]));for(let r of t){let t=[],i=()=>{let e=0;for(let n=1;n<t.length;n++)e+=Math.hypot(t[n][0]-t[n-1][0],t[n][1]-t[n-1][1]);e>14&&hn.push({p:t,box:M(t,1)}),t=[]};for(let{a,b:o}of j(r.p)){let s=Math.hypot(o[0]-a[0],o[1]-a[1]);if(s<.05)continue;let c=Math.max(1,Math.round(s/3));for(let l=0;l<c;l++){let u=w(a[0],o[0],l/c),d=w(a[1],o[1],l/c),f=null,p=1e9;for(let t of e.near(u,d)){if(t.r===r||n.get(t.r)<n.get(r))continue;let e=Math.hypot(t.b[0]-t.a[0],t.b[1]-t.a[1])||1;if(((o[0]-a[0])*(t.b[0]-t.a[0])+(o[1]-a[1])*(t.b[1]-t.a[1]))/s/e>-.95)continue;let[i,c]=D(u,d,t.a,t.b),l=(H(r)+H(t.r))/2;if(c<=0||c>=1||i>l+.6||i<l*.6||i>p)continue;let m=(H(r)/2+(i-l)/2)/i;p=i,f=[w(u,w(t.a[0],t.b[0],c),m),w(d,w(t.a[1],t.b[1],c),m)]}f?t.push(f):i()}}i()}}var gn=7.4,_n=1.25,vn=6.4,yn=16,bn=3.2,xn=g?g.prevozy:(u.ferries??[]).map(e=>{let t=e.p[0],n=e.p.at(-1),r=Math.hypot(n[0]-t[0],n[1]-t[1]),i=[(n[0]-t[0])/r,(n[1]-t[1])/r],a=(e,t)=>{let n=n=>[e[0]+i[0]*t*n,e[1]+i[1]*t*n],r=-12;for(;r<60&&ne(...n(r))>1.8;)r+=.25;let a=n(r),o=Y(...a)+.05,s=Math.max(9,(o-_n)*6);return{a,ya:o,b:n(r+s)}},o=[a(t,1),a(n,-1)],s=Math.hypot(o[1].b[0]-o[0].b[0],o[1].b[1]-o[0].b[1])-19;return{n:e.n,d:i,land:o,run:s,s:0,x:o[0].b[0]+i[0]*19/2,z:o[0].b[1]+i[1]*19/2}}),Sn=(e,t,n,r)=>[(n-t[0])*e[0]+(r-t[1])*e[1],-(n-t[0])*e[1]+(r-t[1])*e[0]],Cn=(e,t,n)=>{let[r,i]=Sn(e.d,[e.x,e.z],t,n);return Math.abs(r)<9.8&&Math.abs(i)<3.7};function wn(e,t){for(let n of xn)if(!(Math.abs(e-n.x)>160||Math.abs(t-n.z)>160)){if(Cn(n,e,t))return _n;for(let{a:r,ya:i,b:a}of n.land){let n=Math.hypot(a[0]-r[0],a[1]-r[1]),[o,s]=Sn([(a[0]-r[0])/n,(a[1]-r[1])/n],r,e,t);if(o>-1.5&&o<n+.2&&Math.abs(s)<3.2)return w(i,_n,Math.min(1,Math.max(0,o/n)))}}return null}var Tn=(e,t,n=0)=>xn.some(r=>r.land.some(({a:r,b:i})=>{let a=Math.hypot(i[0]-r[0],i[1]-r[1]),[o,s]=Sn([(i[0]-r[0])/a,(i[1]-r[1])/a],r,e,t);return o>-14&&o<a+2&&Math.abs(s)<3.2+n})),En=e=>e.s>.05&&e.s<e.run-.05;function er(e,...t){for(let n of xn){n.drz&&!En(n)&&(n.zpozdeni=(n.zpozdeni??0)+Math.max(0,e-(n.cas??e))),n.cas=e;let r=n.run/bn+4,i=Math.max(0,e-(n.zpozdeni??0))%(2*(r+yn)),a=e=>n.run*T(0,1,e/r)*.35+n.run*.65*Math.min(1,Math.max(0,e/r)),o=i<yn?0:i<yn+r?a(i-yn):i<32+r?n.run:n.run-a(i-32-r),s=t.filter(e=>Math.abs(e.y-1.25)<.9&&Cn(n,e.x,e.z)),c=n.land[0].b,l=o>.05&&o<n.run-.05,u=(o-n.s)*n.d[0],d=(o-n.s)*n.d[1];n.s=o,n.x=c[0]+n.d[0]*(9.5+o),n.z=c[1]+n.d[1]*(9.5+o);for(let e of s){Math.abs(u)+Math.abs(d)<3&&(e.x+=u,e.z+=d);let[t,r]=Sn(n.d,[n.x,n.z],e.x,e.z),i=gn/2-(e.pesky?.5:1.25),a=9.5-(e.pesky?.6:2.6),s=(t,n,r)=>{e.x+=r[0]*(n-t),e.z+=r[1]*(n-t);let i=e.vx*r[0]+e.vz*r[1];i*(t-n)>0&&(e.vx-=r[0]*i,e.vz-=r[1]*i)};Math.abs(r)>i&&s(r,Math.sign(r)*i,[-n.d[1],n.d[0]]),t>a&&(l||o<1)?s(t,a,n.d):t<-a&&(l||o>1)&&s(t,-a,n.d)}}}var tr=Math.hypot(m[0]-h[0],m[1]-h[1]),nr=(m[0]-h[0])/tr,rr=(m[1]-h[1])/tr,ir=11.5,ar=(e,t,n)=>[h[0]+nr*e-rr*t,n,h[1]+rr*e+nr*t],or=e=>[e[0],e[2]],sr=[or(ar(.4,ir,0)),or(ar(.4,-11.5,0)),[-8,-56],[-42,-52]],cr=[...u.roads.filter(e=>e.b&&V.includes(e.k)&&!ge.includes(e)&&![25734484,0x8954972].includes(e.id)),...ge].map((e,t)=>{let n=`k`in e?e:null,r=!n,i=n?H(n)+1.4:5,a=e.p.map(q),o=e.p.map((t,n)=>{let r=e.p[Math.max(0,n-1)],o=e.p[Math.min(e.p.length-1,n+1)],s=Math.hypot(o[0]-r[0],o[1]-r[1])||1,c=-(o[1]-r[1])/s*i/2,l=(o[0]-r[0])/s*i/2;return{r:[t[0]+c,a[n],t[1]+l],l:[t[0]-c,a[n],t[1]-l]}});return{id:n?n.id:-1e6-t,rail:r,air:ge.includes(e),foot:!!n&&[`footway`,`cycleway`,`path`,`steps`,`track`].includes(n.k),p:e.p,y:a,two:!!n&&!n.o&&V.includes(n.k),cara:!!n&&V.includes(n.k)&&H(n)>5,w:i/2,r:o.map(e=>e.r),l:o.map(e=>e.l)}}),lr=cr.filter(e=>he.some(t=>t.id===e.id)).map(e=>({s:e,box:M(e.p,30)})),ur=new k(16,6),dr=M([...sr,...cr.filter(e=>!e.air&&!lr.some(t=>t.s===e)).flatMap(e=>e.p),h,m],30);for(let e of cr)if(e.air)for(let t=0;t+1<e.p.length;t++)ur.add(e.p[t],e.p[t+1],{s:e,i:t});var fr=.5,pr=new Map,mr=(e,t)=>Math.floor(e/fr)+`,`+Math.floor(t/fr),hr=[],gr=.16,_r=.25,vr=-66,yr=-62,br=320,xr=164,Sr=new Uint8Array(br*xr),Cr=(e,t)=>{let n=Math.floor((e-vr)/_r),r=Math.floor((t-yr)/_r);return n>=0&&r>=0&&n<br&&r<xr&&Sr[r*br+n]===1};function wr(e,t){let n=ur.near(e,t);if(n.length){let r=pr.get(mr(e,t));if(r!==void 0)return[r];let i=[];for(let{s:r,i:a}of n){let[n,o]=D(e,t,r.p[a],r.p[a+1]);n<r.w&&i.push(w(r.y[a],r.y[a+1],o))}return i}let r=lr.find(n=>N(n.box,e,t));if(!r&&!N(dr,e,t))return hr;if(r){let n=[],i=r.s;for(let r=0;r+1<i.p.length;r++){let[a,o]=D(e,t,i.p[r],i.p[r+1]);a<i.w&&n.push(w(i.y[r],i.y[r+1],o))}return n}let i=[],a=(e-h[0])*nr+(t-h[1])*rr,o=(e-h[0])*-rr+(t-h[1])*nr;a>-.5&&a<tr+.5&&Math.abs(o)<11.5&&i.push(13),E(sr,e,t)&&i.push(13);for(let n of cr)if(!n.air)for(let r=0;r+1<n.p.length;r++){let[a,o]=D(e,t,n.p[r],n.p[r+1]);a<n.w&&i.push(w(n.y[r],n.y[r+1],o))}let s=pr.get(mr(e,t));return s!==void 0&&i.push(s),Cr(e,t)&&i.push(Math.max(...i)+gr),i}{let e=new Uint8Array(31200);for(let t=0;t<130;t++)for(let n=0;n<240;n++)e[t*240+n]=+!!wr(-70+(n+.5)*.5,-75+(t+.5)*.5).length;for(let t=0;t<e.length;t++){if(e[t])continue;let n=[t],r=!1;e[t]=2;for(let t=0;t<n.length;t++){let i=n[t]%240,a=n[t]/240|0;if(!i||!a||i===239||a===129)r=!0;else for(let r of[n[t]-1,n[t]+1,n[t]-240,n[t]+240])e[r]||(e[r]=2,n.push(r))}if(!(r||n.length*.5*.5>80))for(let e of n){let t=-70+(e%240+.5)*fr,n=-75+((e/240|0)+.5)*fr,r=1e9,i=13;for(let e of cr)for(let a=0;a+1<e.p.length;a++){let[o,s]=D(t,n,e.p[a],e.p[a+1]);o<r&&(r=o,i=w(e.y[a],e.y[a+1],s))}pr.set(mr(t,n),i)}}}{let e=cr.filter(e=>e.air&&!e.rail&&!e.foot),t=(e,t,n)=>wr(e,t).some(e=>Math.abs(e-n)<.6)||mt(e,t,e=>!!e.r&&!e.r.b&&!e.r.tn&&V.includes(e.r.k)&&Math.abs(q(e.a)-n)<.6)<0,n=new Map;for(let r of e){let i=M(r.p,r.w+2);if(e.some(e=>{if(e===r)return!1;let t=M(e.p,e.w+2);return t[0]<i[2]&&t[2]>i[0]&&t[1]<i[3]&&t[3]>i[1]}))for(let e=Math.floor(i[0]/fr)*fr+fr/2;e<i[2];e+=fr)for(let a=Math.floor(i[1]/fr)*fr+fr/2;a<i[3];a+=fr){let i=1e9,o=0;for(let t=0;t+1<r.p.length;t++){let[n,s]=D(e,a,r.p[t],r.p[t+1]);n<i&&(i=n,o=w(r.y[t],r.y[t+1],s))}i<r.w||i>r.w+2||t(e,a,o)||[0,1,2,3].some(n=>{let r=n*Math.PI/4,i=Math.cos(r),s=Math.sin(r),c=n=>[.6,1.2,1.8,2.3].some(r=>t(e+i*r*n,a+s*r*n,o));return c(1)&&c(-1)})&&n.set(mr(e,a),o)}}for(let e=0;e<14;e++){let e=new Map,r=new Set;for(let[i,a]of n){let[o,s]=i.split(`,`).map(Number);for(let i=-1;i<2;i++)for(let c=-1;c<2;c++){let l=o+i+`,`+(s+c);if(n.has(l)||r.has(l))continue;r.add(l);let u=(o+i+.5)*fr,d=(s+c+.5)*fr;if(t(u,d,a))continue;let f=0;for(let e=-1;e<2;e++)for(let r=-1;r<2;r++)(e||r)&&(n.has(o+i+e+`,`+(s+c+r))||t(u+e*.5,d+r*.5,a))&&f++;f>=5&&e.set(l,a)}}if(!e.size)break;for(let[t,r]of e)n.set(t,r)}for(let[e,r]of[...n]){let[i,a]=e.split(`,`).map(Number);for(let e=-4;e<5;e++)for(let o=-4;o<5;o++){let s=i+e+`,`+(a+o),c=(i+e+.5)*fr,l=(a+o+.5)*fr;if(!n.has(s)&&t(c,l,r)){let e=wr(c,l).filter(e=>Math.abs(e-r)<.6);n.set(s,e.length?Math.min(...e):r)}}}for(let[e,t]of n)pr.set(e,t)}var Tr=(g?.edges??[]).map(e=>({a:[e[0],e[1],e[2]],b:[e[3],e[4],e[5]],n:[e[6],e[7]],deck:!!(e[8]&1),bare:!!(e[8]&2)})),Er=e=>V.includes(e.k)||[`residential`,`unclassified`,`service`].includes(e.k);if(!g){let e=[],t=0,n=(n,r,i,a,o=!1)=>{let s=[];for(let e=0;e+1<n.length;e++){let t=n[e],i=n[e+1],o=Math.hypot(i[0]-t[0],i[2]-t[2]);if(o<.05)continue;let c=[-(i[2]-t[2])/o*r,(i[0]-t[0])/o*r],l=Math.max(1,Math.round(o));for(let n=+!!e;n<=l;n++){let e=n/l,r=[w(t[0],i[0],e),w(t[1],i[1],e),w(t[2],i[2],e)];s.push({q:r,n:[-c[0],-c[1]],on:a(r,c)})}}for(let n=0;n<s.length;){if(!s[n].on){n++;continue}let r=n;for(;r+1<s.length&&s[r+1].on;)r++;if(r-n>=2){for(let e=n;e<r;e++)Tr.push({a:s[e].q,b:s[e+1].q,n:s[e+1].n,deck:i,bare:o});i&&e.push({q:s[n].q,n:s[n].n,run:t},{q:s[r].q,n:s[r].n,run:t}),t++}n=r+1}},r=(e,t)=>e[0]>d.x0+1&&e[0]<d.x1-1&&e[2]<d.z1-1&&!wr(e[0]+t[0]*.4,e[2]+t[1]*.4).some(t=>Math.abs(t-e[1])<1)&&Y(e[0]+t[0]*1.2,e[2]+t[1]*1.2)<e[1]-.7,i=(e,t)=>mt(e[0]+t[0]*.5,e[2]+t[1]*.5,t=>!!t.r&&!t.r.b&&Er(t.r)&&Math.abs(q(t.a)-e[1])<1.6)<.6;for(let e of cr){let t=e.air&&!e.rail&&!e.foot?(e,t)=>r(e,t)&&!i(e,t):r;n(e.r,1,!0,t,e.rail||e.foot),n(e.l,-1,!0,t,e.rail||e.foot)}n([ar(0,ir,13),ar(tr,ir,13)],1,!0,r),n([ar(0,-11.5,13),ar(tr,-11.5,13)],-1,!0,r),n([...sr,sr[0]].map(e=>[e[0],13,e[1]]),1,!0,(e,t)=>r(e,t)&&!E(sr,e[0]+t[0],e[2]+t[1]));let a=[];e.forEach((t,n)=>e.forEach((e,r)=>{let i=Math.hypot(t.q[0]-e.q[0],t.q[2]-e.q[2]);r>n&&t.run!==e.run&&i>.05&&i<5&&Math.abs(t.q[1]-e.q[1])<1&&t.n[0]*e.n[0]+t.n[1]*e.n[1]>.5&&a.push([i,n,r])}));let o=new Set;for(let[t,n,r]of a.sort((e,t)=>e[0]-t[0])){if(o.has(n)||o.has(r))continue;o.add(n).add(r);let i=e[n],a=e[r],s=[-(a.q[2]-i.q[2])/t,(a.q[0]-i.q[0])/t];s[0]*(i.n[0]+a.n[0])+s[1]*(i.n[1]+a.n[1])<0&&(s=[-s[0],-s[1]]),Tr.push({a:i.q,b:a.q,n:s,deck:!0})}let s=u.roads.filter(e=>!e.tn&&!e.b&&V.includes(e.k));for(let e of s)for(let t of[1,-1]){let r=H(e)/2+1.75;n(e.p.map((n,i)=>{let a=e.p[Math.max(0,i-1)],o=e.p[Math.min(e.p.length-1,i+1)],s=Math.hypot(o[0]-a[0],o[1]-a[1])||1;return[n[0]-(o[1]-a[1])/s*r*t,q(n),n[1]+(o[0]-a[0])/s*r*t]}),t,!1,(t,n)=>{if(t[0]<d.x0+2||t[0]>d.x1-2||t[2]>d.z1-2||wr(t[0],t[2]).length)return!1;let r=Y(t[0],t[2]);return r<t[1]-1.2||r-Y(t[0]+n[0]*5,t[2]+n[1]*5)<1.7?!1:(t[1]=r,mt(t[0],t[2],t=>!!t.r&&t.r!==e&&Er(t.r))>=1.2&&mt(t[0],t[2],e=>!!e.r&&[`footway`,`cycleway`,`path`,`steps`,`track`].includes(e.r.k))>=.4)})}}var ei={curb:[],grass:[],hatch:[],seg:[]};{let e=[25734379,32449925,957251182,0x8954976,957251183,32449927].map(e=>u.roads.find(t=>t.b&&t.id===e)?.p);if(e.every(e=>e)){let[t,n,r,i,a,o]=e,s=e.flatMap(e=>e.slice(1).map((t,n)=>[e[n],t])),c=Tr.filter(e=>e.deck&&e.a[0]>vr&&e.a[0]<14&&e.a[2]<0),l=e=>e.slice().reverse(),u=[...t,...l(r),...n],d=[...i,...o,...l(a)],f=[...l(n),...l(o),[0,-61],[-50,-57]],p=[...r,...a],m=2.75,h=(e,t)=>{let n=0;for(let[r,i]of s)n+=Math.exp(-D(e,t,r,i)[0]/.7);let r=1e9;for(let n of c)r=Math.min(r,D(e,t,[n.a[0],n.a[2]],[n.b[0],n.b[2]])[0]);return Math.min(-.7*Math.log(n),r-1.25+m)},g=(e,t,n)=>{let r=new Float32Array(52965);for(let t=0;t<=xr;t++)for(let n=0;n<=br;n++)r[t*321+n]=e(vr+n*_r,yr+t*_r);for(let e=0;e<xr;e++)for(let i=0;i<br;i++){let a=[[i,e+1],[i+1,e+1],[i+1,e],[i,e]],o=a.map(([e,t])=>r[t*321+e]);if(o.every(e=>e<=0))continue;let s=[],c=[];for(let e=0;e<4;e++){let t=(e+1)%4,n=a[e],r=a[t];if(o[e]>0&&s.push([vr+n[0]*_r,yr+n[1]*_r]),o[e]>0!=o[t]>0){let i=o[e]/(o[e]-o[t]),a=[vr+w(n[0],r[0],i)*_r,yr+w(n[1],r[1],i)*_r];s.push(a),c.push(a)}}t.push(s),n&&c.length===2&&n.push(o[0]>0||o[3]<=0?[c[0],c[1]]:[c[1],c[0]])}};for(let[e,t]of[[u,-1],[d,1],[f,0],[p,0]]){let n=M(e,0),r=(r,i)=>N(n,r,i)&&E(e,r,i)&&(t||wr(r,i).length)?h(r,i):0,i=ei.curb.length;g((e,t)=>r(e,t)-m,ei.curb,ei.seg),g((e,t)=>r(e,t)-m-.4,ei.grass);let a=ei.curb.slice(i).flat().map(e=>e[0]);if(!t||!a.length)continue;let o=t<0?Math.min(...a):Math.max(...a);g((e,n)=>{let i=((e*t+n*.8)%1.5+1.5)%1.5;return Math.min(r(e,n)-1.45,.36-Math.abs(i-.75),(e-o)*t-.5)},ei.hatch)}let _=[];for(let e of ei.curb){let t=e.reduce((e,t)=>e+t[0],0)/e.length,n=e.reduce((e,t)=>e+t[1],0)/e.length;_.push(Math.floor((n-yr)/_r)*br+Math.floor((t-vr)/_r))}for(let e of _)Sr[e]=1}}var ti=(e,t,n=.6)=>!wr(e,t).length&&mt(e,t,e=>!!e.r&&!e.r.b&&Er(e.r))>=n&&mt(e,t,e=>!e.r)>=.5;function ni(e,t,n){let r=n+1.2,i=Y(e,t),a=e=>{e<=r&&e>i&&(i=e)};for(let n of wr(e,t))a(n);let o=wn(e,t);return o!==null&&a(o),i}var ri=12,ii=e=>Math.floor(e/ri),ai=class{m=new Map;constructor(e=[]){this.add(e)}each(e,t){for(let n=ii(Math.min(e.a[0],e.b[0])-3);n<=ii(Math.max(e.a[0],e.b[0])+3);n++)for(let r=ii(Math.min(e.a[1],e.b[1])-3);r<=ii(Math.max(e.a[1],e.b[1])+3);r++)t(n*65536+r)}add(e){for(let t of e)this.each(t,e=>{let n=this.m.get(e);n?n.push(t):this.m.set(e,[t])})}remove(e){let t=new Set(e),n=new Set;for(let t of e)this.each(t,e=>n.add(e));for(let e of n){let n=this.m.get(e).filter(e=>!t.has(e));n.length?this.m.set(e,n):this.m.delete(e)}}near(e,t){return this.m.get(ii(e)*65536+ii(t))??[]}},oi={max:26,back:9,accel:16,brake:26,reverse:12,steer:[.72,.24],quick:[22,14],corner:22,grip:13},si={max:25,back:8,accel:11,brake:22,reverse:9,steer:[.7,.22],quick:[14,9],corner:17,grip:11,telo:{kruhy:[-1.75,0,1.75],r:1.06,zad:1.55,osy:3.3}},ci={max:40,back:26,accel:30,brake:13,reverse:24,steer:[1,.5],quick:[7,4.5],corner:40,grip:1.5,prohozene:!0,telo:{kruhy:[-2.8,-1.4,0,1.4,2.6],r:1.3,zad:2,osy:4.4}},li=1.25,ui=.96,di=[-1.3,0,1.3],fi=14,pi=class{bodies;spec;x=0;y=0;z=0;yaw=0;vx=0;vz=0;pitch=0;roll=0;st=0;spin=0;vy=0;grid;ry=0;safe=[0,0,0,0];safeT=0;silnice=[0,0];constructor(e,t,n,r=oi){this.bodies=t,this.spec=r,this.grid=e instanceof ai?e:new ai(e),this.toRoad(n[0],n[1])}vuz=`osobni`;majaky=!1;get kola(){return this.st}get speed(){return Math.hypot(this.vx,this.vz)}toRoad(e=this.x,t=this.z){let n=1e9;for(let r of u.roads)if(!r.tn&&(V.includes(r.k)||[`residential`,`unclassified`].includes(r.k)))for(let i=0;i+1<r.p.length;i++){let a=r.p[i],o=r.p[i+1],[s,c]=D(e,t,a,o),l=Math.hypot(o[0]-a[0],o[1]-a[1]),u=w(a[0],o[0],c),f=w(a[1],o[1],c);if(s<n&&l>1&&u>d.x0+fi+4&&u<d.x1-fi-4&&f>d.z0+fi+4&&f<d.z1-fi-4){n=s;let e=(o[0]-a[0])/l,t=(o[1]-a[1])/l,i=r.o?0:H(r)/5;this.x=u-t*i,this.z=f+e*i,this.yaw=Math.atan2(e,t),this.y=w(q(a),q(o),c)}}this.ry=this.y,this.y=ni(this.x,this.z,this.y+.8),this.vx=this.vz=this.vy=this.spin=this.st=0,this.safe=[this.x,this.y,this.z,this.yaw],this.silnice=[this.x,this.z]}naSilnici(){this.toRoad(...this.silnice)}settle(){this.y=ni(this.x,this.z,this.ry+.8),this.vy=0,this.safe=[this.x,this.y,this.z,this.yaw]}turn(){let e=(()=>{let e=1e9,t=0;for(let n of u.roads)if(!(n.tn||n.o||!(V.includes(n.k)||[`residential`,`unclassified`].includes(n.k))))for(let r=0;r+1<n.p.length;r++){let i=D(this.x,this.z,n.p[r],n.p[r+1])[0];i<e&&(e=i,t=H(n)/2.5)}return e<4?t:0})();e&&(this.x+=Math.cos(this.yaw)*e,this.z-=Math.sin(this.yaw)*e,this.yaw+=Math.PI,this.y=ni(this.x,this.z,this.y+.8),this.safe=[this.x,this.y,this.z,this.yaw])}step(e,t){this.spec.prohozene&&(t={gas:-t.gas,steer:-t.steer,hand:t.hand});let n=Math.max(1,Math.ceil(e*120));for(let r=0;r<n;r++)this.sub(e/n,t)}sub(e,t){let n=this.spec,r=Math.sin(this.yaw),i=Math.cos(this.yaw),a=this.vx*r+this.vz*i;t.gas>0?a+=(a<-.3?n.brake:n.accel*Math.max(0,1-(Math.max(0,a)/n.max)**1.6))*e:t.gas<0?a=a>.3?Math.max(0,a-n.brake*e):Math.max(-n.back,a-n.reverse*e):a-=Math.sign(a)*Math.min(Math.abs(a),(1.6+Math.abs(a)*.12)*e),t.hand&&(a-=Math.sign(a)*Math.min(Math.abs(a),7*e));let o=Math.min(1,Math.abs(a)/n.max);this.st+=(t.steer*w(...n.steer,o)-this.st)*Math.min(1,e*w(...n.quick,o));let s=this.vx*i-this.vz*r,c=a*Math.tan(this.st)/(n.telo?.osy??2.7),l=n.telo?.zad??li,u=n.corner/Math.max(1,Math.abs(a)),f=Math.max(-u,Math.min(u,c))*(t.hand?1.35:1),p=r*a+i*s,m=i*a-r*s,h=r,g=i;this.yaw+=(f+this.spin)*e,this.spin*=Math.exp(-5*e),r=Math.sin(this.yaw),i=Math.cos(this.yaw),this.x+=(r-h)*l,this.z+=(i-g)*l;let _=p*r+m*i,v=(p*i-m*r)*Math.exp(-(t.hand?1.6:n.grip)*e);this.vx=r*_+i*v,this.vz=i*_-r*v;let y=Math.sign(_);y&&ni(this.x+r*y*2.6,this.z+i*y*2.6,this.y+1.4)-this.y>2.3&&(this.vx*=-.2,this.vz*=-.2),this.x+=this.vx*e,this.z+=this.vz*e,this.collide(r,i);for(let[e,t,n,r]of[[`x`,d.x0,d.x1,`vx`],[`z`,d.z0,d.z1,`vz`]])(this[e]<t+fi||this[e]>n-fi)&&(this[e]=Math.max(t+fi,Math.min(n-fi,this[e])),this[r]=0);let b=(e,t)=>ni(this.x+r*e+i*t,this.z+i*e-r*t,this.y),x=b(1.5,0),S=b(-1.5,0),C=Math.max((x+S)/2,b(0,0)-.15);C<this.y-.35?(this.vy-=18*e,this.y=Math.max(C,this.y+this.vy*e)):(this.vy=0,this.y+=(C-this.y)*Math.min(1,e*16));let T=Math.min(1,e*9),E=e=>Math.max(-.6,Math.min(.6,e));this.pitch+=(E(Math.atan2(x-S,3))-this.pitch)*T,this.roll+=(E(Math.atan2(b(0,.8)-b(0,-.8),1.6))+Math.max(-.07,Math.min(.07,_*f*.005))-this.roll)*T,this.y<.3?([this.x,this.y,this.z,this.yaw]=this.safe,this.vx=this.vz=this.vy=this.spin=0):(this.safeT+=e)>1.5&&this.vy===0&&this.y>2&&Math.abs(this.pitch)<.2&&(this.safeT=0,this.safe=[this.x,this.y,this.z,this.yaw],mt(this.x,this.z,e=>!!e.r&&!e.r.tn&&(V.includes(e.r.k)||[`residential`,`unclassified`].includes(e.r.k)))<0&&(this.silnice=[this.x,this.z]))}hit(e,t,n,r,i,a,o=0,s=0){let c=this.x+e*n,l=this.z+t*n,u=Math.hypot(c-r,l-i),d=a+(this.spec.telo?.r??ui)-u;if(d<=0||u<1e-4)return;let f=(c-r)/u,p=(l-i)/u,m=(this.vx-o)*f+(this.vz-s)*p;this.x+=f*d,this.z+=p*d,m<0&&(this.vx-=f*m*1.2,this.vz-=p*m*1.2,this.vx*=.985,this.vz*=.985,this.spin=Math.max(-2.5,Math.min(2.5,this.spin-n*(t*f-e*p)*m*.1)))}collide(e,t){for(let n of this.spec.telo?.kruhy??di){let r=this.grid.near(this.x+e*n,this.z+t*n);for(let i of r){if(this.y<i.y0||this.y>i.y1)continue;let r=D(this.x+e*n,this.z+t*n,i.a,i.b)[1];this.hit(e,t,n,w(i.a[0],i.b[0],r),w(i.a[1],i.b[1],r),i.r)}for(let r of this.bodies){if(Math.abs(r.a[0]+r.b[0]-2*this.x)>42||Math.abs(r.a[1]+r.b[1]-2*this.z)>42||Math.abs(r.y-this.y)>2.2)continue;let i=D(this.x+e*n,this.z+t*n,r.a,r.b)[1];this.hit(e,t,n,w(r.a[0],r.b[0],i),w(r.a[1],r.b[1],i),r.r,r.vx,r.vz)}}}};function mi(e,t){let n=new Set,r=(...e)=>+!!e.some(e=>n.has(e)),i=[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`KeyW`,`KeyA`,`KeyS`,`KeyD`,`Space`,`ShiftLeft`,`ShiftRight`];return addEventListener(`keydown`,r=>{r.metaKey||r.ctrlKey||r.altKey||(i.includes(r.code)?(n.add(r.code),r.preventDefault()):r.code===`KeyR`&&!r.repeat?e():r.code===`KeyE`&&!r.repeat&&t())}),addEventListener(`keyup`,e=>n.delete(e.code)),addEventListener(`blur`,()=>n.clear()),()=>({gas:r(`ArrowUp`,`KeyW`)-r(`ArrowDown`,`KeyS`),steer:r(`ArrowLeft`,`KeyA`)-r(`ArrowRight`,`KeyD`),hand:!!r(`Space`),beh:!!r(`ShiftLeft`,`ShiftRight`)})}var hi={male:{d:3.6,s:1.65,v:1.48,osy:2.42,kg:930,kw:44,na100:14.4,max:160,otoc:9.8,brzda:40,vzor:`malý městský vůz s litrovým motorem`},hatchback:{d:4.11,s:1.78,v:1.46,osy:2.55,kg:1150,kw:70,na100:10.8,max:195,otoc:10.4,brzda:37,vzor:`hatchback nižší střední třídy`},sedan:{d:4.69,s:1.83,v:1.47,osy:2.69,kg:1350,kw:110,na100:8.5,max:225,otoc:10.4,brzda:36,vzor:`sedan střední třídy`},combi:{d:4.7,s:1.83,v:1.49,osy:2.69,kg:1450,kw:85,na100:10.4,max:208,otoc:10.4,brzda:37,vzor:`kombi střední třídy, nejběžnější vůz v kraji`},teren:{d:4.4,s:1.84,v:1.65,osy:2.64,kg:1550,kw:110,na100:9,max:205,otoc:10.9,brzda:38,vzor:`terénní vůz a SUV, pohon obou náprav`},sport:{d:4,s:1.76,v:1.25,osy:2.35,kg:1180,kw:135,na100:6.5,max:220,otoc:9.6,brzda:34,vzor:`lehký dvoumístný sportovní vůz`},dodavka:{d:5.5,s:2.04,v:2.5,osy:3.3,kg:2200,kw:96,na100:13,max:165,otoc:11.9,brzda:42,vzor:`dodávka střední délky se zvýšenou střechou, jen policejní`},nakladni:{d:8.6,s:2.5,v:3.5,osy:4.8,kg:12e3,kw:180,na100:28,max:90,otoc:17,brzda:42,vzor:`dvounápravový skříňový vůz`},sklapec:{d:7.8,s:2.5,v:3.2,osy:4.4,kg:26e3,kw:300,na100:32,max:90,otoc:18,brzda:46,vzor:`třínápravový sklápěč ze štěrkoven a dolů`},tahac:{d:16.5,s:2.55,v:3.95,osy:3.7,kg:4e4,kw:340,na100:45,max:90,otoc:25,brzda:50,vzor:`tahač s návěsem, naložená souprava`},autobus:{d:12.1,s:2.55,v:3.15,osy:6.2,kg:15e3,kw:235,na100:25,max:100,otoc:23,brzda:44,vzor:`příměstský autobus Dopravy Ústeckého kraje, zelený`},kloubovy:{d:17.8,s:2.55,v:2.95,osy:6,kg:17500,kw:235,na100:30,max:80,otoc:23,brzda:46,vzor:`kloubový městský autobus, dva díly`}},gi=[`combi`,`hatchback`,`sedan`,`teren`,`male`,`sport`],_i=[...gi,`nakladni`,`sklapec`,`autobus`,`tahac`,`naves`],vi=e=>e<.3?`combi`:e<.58?`hatchback`:e<.74?`sedan`:e<.88?`teren`:e<.97?`male`:`sport`,yi=[`#f0f0ee`,`#b9c1c5`,`#7d8890`,`#3b4148`,`#c23b2e`,`#2f5f8f`,`#4e7a4a`,`#d9a02c`],bi=e=>e<.24?0:e<.42?1:e<.58?2:e<.72?3:e<.83?4:e<.94?5:e<.98?6:7;function xi(e){let t=e>>16,n=e>>8&255,r=e&255,i=Math.max(t,n,r);if(i-Math.min(t,n,r)>38)return t===i?n>t*.72?7:4:r===i?5:6;let a=(t+n+r)/3;return a>178?0:a>132?1:a>82?2:3}var Si=Object.fromEntries(Object.keys(hi).map(e=>{let t=hi[e],n=e===`autobus`?6.5:e===`nakladni`||e===`sklapec`?5.2:5;return[e,e===`tahac`?{fr:5.6,bk:-11.8,osa:5}:e===`kloubovy`?{fr:8.4,bk:-9.4,osa:6}:{fr:n/2+t.d/2,bk:n/2-t.d/2,osa:n}]})),Ci={tahac:{k:`naves`,d:5.9,cep:1.5,stopa:7.2,stred:5.3,pul:6.8,telo:5.5},kloubovy:{k:`kloub`,d:10.7,cep:5.85,stopa:6,stred:3.525,pul:3.025,telo:1.75}},wi=new k(16,8),Ti=new k(24,12);for(let e of u.perony??[])for(let t=1;t<e.p.length;t++){let n=e.p[t-1],r=e.p[t];wi.add([n[0],n[1]],[r[0],r[1]],{a:[n[0],n[1]],b:[r[0],r[1]],w:Math.max(n[2],r[2])})}if(u.perony?.length)for(let e of u.rails)for(let t of j(e.p))Ti.add(t.a,t.b,t);var Ei=(e,t)=>wi.near(e,t).reduce((n,r)=>Math.min(n,D(e,t,r.a,r.b)[0]-r.w),99),ea=(e,t)=>{let n=1e9,r=Y(e,t);for(let i of Ti.near(e,t)){let[a,o]=D(e,t,i.a,i.b);a<n&&(n=a,r=w(q(i.a),q(i.b),o))}return r},ta=(e,t)=>Ei(e,t)<0?ea(e,t)+.55:null;function na(e,t,n){for(let r of u.perony??[]){let i=r.p,a=i.length,o=i.map((e,t)=>{let n=i[Math.max(0,t-1)],r=i[Math.min(a-1,t+1)],o=Math.hypot(r[0]-n[0],r[1]-n[1])||1;return[-(r[1]-n[1])/o,(r[0]-n[0])/o]}),s=i.map(e=>ea(e[0],e[1])+.55),c=(e,t,n=0)=>[i[e][0]+o[e][0]*t,s[e]+n,i[e][1]+o[e][1]*t];for(let r=0;r+1<a;r++){if(!n((i[r][0]+i[r+1][0])/2,(i[r][1]+i[r+1][1])/2))continue;let o=r+1,l=i[r][2],u=i[o][2];e.quad(c(r,l),c(o,u),c(o,-u),c(r,-l),`#c9c3b6`);for(let t of[1,-1]){let[n,i,a,s]=[c(r,l*t),c(o,u*t),c(o,u*t,-1.8),c(r,l*t,-1.8)];if(t>0?e.quad(s,a,i,n,`#a8a296`):e.quad(n,i,a,s,`#a8a296`),l>1.1&&u>1.1){let n=[c(r,(l-.62)*t,.012),c(o,(u-.62)*t,.012),c(o,(u-.8)*t,.012),c(r,(l-.8)*t,.012)];t>0?e.quad(n[0],n[1],n[2],n[3],`#efe6c9`):e.quad(n[3],n[2],n[1],n[0],`#efe6c9`)}}for(let[t,n]of[[0,l],[a-1,u]])if(t===0&&r===0||t===a-1&&o===a-1){let r=c(t,n),i=c(t,-n),a=c(t,n,-1.8),o=c(t,-n,-1.8);e.quad(r,i,o,a,`#a8a296`),e.quad(i,r,a,o,`#a8a296`)}t([i[r][0],i[r][1]],[i[o][0],i[o][1]],Math.min(l,u)+.001,s[r]-2,s[r]+.1)}if(r.s&&a>8){let t=a>>1,o=Math.min(...i.slice(t-2,t+3).map(e=>e[2])),c=Math.min(2.6,o*2-1.2);if(o>.9&&n(i[t][0],i[t][1])){let n=-Math.atan2(i[t+1][1]-i[t-1][1],i[t+1][0]-i[t-1][0]),a=r.p.length>40?16:7,o=Math.cos(n),l=-Math.sin(n);for(let r of[-a/2+.6,0,a/2-.6])e.box(i[t][0]+o*r,s[t],i[t][1]+l*r,.16,2.6,.16,`#6f7b80`,n);e.box(i[t][0],s[t]+2.6,i[t][1],a,.18,c,`#8d979b`,n)}}}}var ra={krok:2.1,beh:5.6,zpet:1.4,otaceni:2.9,kamera:35,podMostem:14},ia=.32,aa=.75,oa=.6,sa=14,ca=3;function la(e,t,n){let r=ni(e,t,n),i=ta(e,t);return i!==null&&i>r&&i<n+1.2?i:r}var ua=e=>{let t=e.spec.telo?.kruhy??[-1.3,1.3],n=Math.sin(e.yaw),r=Math.cos(e.yaw),i=t[0],a=t[t.length-1];return{a:[e.x+n*i,e.z+r*i],b:[e.x+n*a,e.z+r*a],r:e.spec.telo?.r??.96,y:e.y,vx:e.vx,vz:e.vz}};function da(e,t,n,r,i){let a=la(n,r,i);if(a<oa||Math.abs(a-i)>.9)return!1;for(let t of e.near(n,r))if(!t.auta&&i>=t.y0&&i<=t.y1&&t.y1-i>aa&&D(n,r,t.a,t.b)[0]<t.r+ia)return!1;return!t.some(e=>Math.abs(e.y-i)<2.2&&D(n,r,e.a,e.b)[0]<e.r+ia)}var fa=class{x;y;z;yaw;pesky=!0;vx=0;vz=0;faze=0;lezi=0;constructor(e,t,n,r){this.x=e,this.y=t,this.z=n,this.yaw=r}get speed(){return Math.hypot(this.vx,this.vz)}step(e,t,n,r,i){let a=[...r.filter(e=>Math.abs(e.a[0]-this.x)<30&&Math.abs(e.a[1]-this.z)<30),ua(i)],o=Math.max(1,Math.ceil(e*90));for(let r=0;r<o;r++)this.sub(e/o,t,n,a)}sub(e,t,n,r){if(this.lezi>0){this.lezi=Math.max(0,this.lezi-e);let t=Math.exp(-3.2*e);this.vx*=t,this.vz*=t}else{this.yaw+=t.steer*ra.otaceni*e*(t.gas<0?.7:1);let n=t.gas>0?t.beh?ra.beh:ra.krok:t.gas<0?-ra.zpet:0,r=1-Math.exp(-e*11);this.vx+=(Math.sin(this.yaw)*n-this.vx)*r,this.vz+=(Math.cos(this.yaw)*n-this.vz)*r}let i=this.vx*e,a=this.vz*e;this.jde(i,a)?(this.x+=i,this.z+=a):this.jde(i,0)?(this.x+=i,this.vz=0):this.jde(0,a)?(this.z+=a,this.vx=0):this.vx=this.vz=0;for(let e=0;e<2;e++)for(let e of n.near(this.x,this.z))e.auta||this.y<e.y0||this.y>e.y1||e.y1-this.y<=aa||this.odraz(e.a,e.b,e.r);for(let e of r){if(Math.abs(e.y-this.y)>2.2)continue;let t=this.odraz(e.a,e.b,e.r);if(!t)continue;let n=(e.vx-this.vx)*t[0]+(e.vz-this.vz)*t[1];if(Math.hypot(e.vx,e.vz)>2.2&&n>1.4&&this.lezi<1.2){let r=Math.min(6,n*.7);this.lezi=2.6,this.vx=t[0]*r+e.vx*.25,this.vz=t[1]*r+e.vz*.25}}this.x=Math.max(d.x0+sa,Math.min(d.x1-sa,this.x)),this.z=Math.max(d.z0+sa,Math.min(d.z1-sa,this.z));let o=la(this.x,this.z,this.y);this.y=o<this.y-.3?Math.max(o,this.y-6*e):w(this.y,o,Math.min(1,e*18)),this.faze+=this.speed*e}jde(e,t){let n=Math.hypot(e,t);if(n<1e-7)return!0;let r=la(this.x,this.z,this.y),i=la(this.x+e,this.z+t,this.y),a=.5/n,o=la(this.x+e*a,this.z+t*a,this.y+1);return(i>=oa||i>=r)&&o-this.y<aa&&(this.y-i<1.6||i>=r)}odraz(e,t,n){let[r,i]=D(this.x,this.z,e,t),a=n+ia-r;if(a<=0)return null;let o=this.x-w(e[0],t[0],i),s=this.z-w(e[1],t[1],i),c=Math.hypot(o,s);if(c<1e-4){let n=Math.hypot(t[0]-e[0],t[1]-e[1])||1;o=-(t[1]-e[1])/n||1,s=(t[0]-e[0])/n}else o/=c,s/=c;this.x+=o*a,this.z+=s*a;let l=this.vx*o+this.vz*s;return l<0&&(this.vx-=o*l,this.vz-=s*l),[o,s]}},pa=(e,t,n)=>[e.x+Math.cos(e.yaw)*t+Math.sin(e.yaw)*n,e.z-Math.sin(e.yaw)*t+Math.cos(e.yaw)*n],ma=e=>e.spec.telo?.r??.96;function ha(e,t,n){let r=ma(e),i=e.spec.telo?.kruhy??[-1.3,1.3],a=i[i.length-1]*.45;for(let i of[a,0,-a])for(let a of[1,-1]){let o=!0;for(let s of[r+ia-.1,r+.45,r+.62]){let r=pa(e,a*s,i);if(!da(t,n,r[0],r[1],e.y)){o=!1;break}}if(o){let t=pa(e,a*(r+.62),i);return new fa(t[0],la(t[0],t[1],e.y),t[1],e.yaw)}}return null}function ga(e,t,n){if(e.lezi>0||Math.abs(e.y-t.y)>1.5)return!1;let r=ma(t),i=t.spec.telo?.kruhy??[-1.3,1.3],a=i[i.length-1]*.45;return[1,-1].some(i=>{let o=pa(t,i*(r+.4),a),s=Math.hypot(o[0]-e.x,o[1]-e.z);if(s>ca)return!1;let c=Math.ceil(s/.25);for(let t=1;t<c;t++){let r=w(e.x,o[0],t/c),i=w(e.z,o[1],t/c);for(let t of n.near(r,i))if(!t.auta&&e.y>=t.y0&&e.y<=t.y1&&t.y1-e.y>aa&&D(r,i,t.a,t.b)[0]<t.r+.1)return!1}return!0})}var _a=1e3,va=1001,ya=1002,ba=1003,xa=1004,Sa=1005,Ca=1006,wa=1007,Ta=1008,Ea=1009,eo=1010,to=1011,no=1012,ro=1013,io=1014,ao=1015,oo=1016,so=1017,co=1018,lo=1020,uo=35902,fo=35899,po=1021,mo=1022,ho=1023,go=1026,_o=1027,vo=1028,yo=1029,bo=1030,xo=1031,So=1033,Co=33776,wo=33777,To=33778,Eo=33779,es=35840,ts=35841,ns=35842,rs=35843,is=36196,as=37492,os=37496,ss=37488,cs=37489,ls=37490,us=37491,ds=37808,fs=37809,ps=37810,ms=37811,hs=37812,gs=37813,_s=37814,vs=37815,ys=37816,bs=37817,xs=37818,Ss=37819,Cs=37820,ws=37821,Ts=36492,Es=36494,ec=36495,tc=36283,nc=36284,rc=36285,ic=36286,ac=2300,oc=2301,sc=2302,cc=2303,lc=2400,uc=2401,dc=2402,fc=3200,pc=`srgb`,mc=`srgb-linear`,hc=`linear`,gc=`srgb`,_c=7680,vc=35044,yc=35048,bc=2e3;function xc(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Sc(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Cc(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function wc(){let e=Cc(`canvas`);return e.style.display=`block`,e}var Tc={};function Ec(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function el(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function tl(...e){e=el(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function nl(...e){e=el(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function rl(...e){let t=e.join(` `);t in Tc||(Tc[t]=!0,tl(...e))}function il(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var al={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ol=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},sl=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),cl=Math.PI/180,ll=180/Math.PI;function ul(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(sl[e&255]+sl[e>>8&255]+sl[e>>16&255]+sl[e>>24&255]+`-`+sl[t&255]+sl[t>>8&255]+`-`+sl[t>>16&15|64]+sl[t>>24&255]+`-`+sl[n&63|128]+sl[n>>8&255]+`-`+sl[n>>16&255]+sl[n>>24&255]+sl[r&255]+sl[r>>8&255]+sl[r>>16&255]+sl[r>>24&255]).toLowerCase()}function dl(e,t,n){return Math.max(t,Math.min(n,e))}function fl(e,t){return(e%t+t)%t}function pl(e,t,n){return(1-n)*e+n*t}function ml(e){return 2**Math.floor(Math.log2(e))}function hl(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function gl(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=hl(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function _l(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=hl(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var X=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dl(this.x,e.x,t.x),this.y=dl(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dl(this.x,e,t),this.y=dl(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dl(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dl(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vl=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:tl(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dl(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dl(this.x,e.x,t.x),this.y=dl(this.y,e.y,t.y),this.z=dl(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dl(this.x,e,t),this.y=dl(this.y,e,t),this.z=dl(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dl(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yl.copy(this).projectOnVector(e),this.sub(yl)}reflect(e){return this.sub(yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dl(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yl=new Z,bl=new vl,xl=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return rl(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Sl.makeScale(e,t)),this}rotate(e){return rl(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Sl.makeRotation(-e)),this}translate(e,t){return rl(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sl=new xl,Cl=new xl().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wl=new xl().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Tl=function(){let e={enabled:!0,workingColorSpace:mc,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=El(e.r),e.g=El(e.g),e.b=El(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=eu(e.r),e.g=eu(e.g),e.b=eu(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?hc:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[mc]:{primaries:t,whitePoint:r,transfer:hc,toXYZ:Cl,fromXYZ:wl,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pc},outputColorSpaceConfig:{drawingBufferColorSpace:pc}},[pc]:{primaries:t,whitePoint:r,transfer:gc,toXYZ:Cl,fromXYZ:wl,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pc}}}),e}();function El(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function eu(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var tu,nu=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tu===void 0&&(tu=Cc(`canvas`)),tu.width=e.width,tu.height=e.height;let t=tu.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=tu}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Cc(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=El(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(El(t[e]/255)*255):t[e]=El(t[e]);return{data:t,width:e.width,height:e.height}}return tl(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ru=0,iu=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=ul(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(au(r[t].image)):e.push(au(r[t]))}else e=au(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function au(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?nu.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(tl(`Texture: Unable to serialize Texture.`),{})}var ou=0,su=new Z,cu=class e extends ol{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=va,i=va,a=Ca,o=Ta,s=ho,c=Ea,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=ul(),this.name=``,this.source=new iu(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new X(0,0),this.repeat=new X(1,1),this.center=new X(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xl,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(su).x}get height(){return this.source.getSize(su).y}get depth(){return this.source.getSize(su).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tl(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?tl(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _a:e.x-=Math.floor(e.x);break;case va:e.x=e.x<0?0:1;break;case ya:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case _a:e.y-=Math.floor(e.y);break;case va:e.y=e.y<0?0:1;break;case ya:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cu.DEFAULT_IMAGE=null,cu.DEFAULT_MAPPING=300,cu.DEFAULT_ANISOTROPY=1;var lu=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dl(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dl(this.x,e.x,t.x),this.y=dl(this.y,e.y,t.y),this.z=dl(this.z,e.z,t.z),this.w=dl(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dl(this.x,e,t),this.y=dl(this.y,e,t),this.z=dl(this.z,e,t),this.w=dl(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dl(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uu=class extends ol{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ca,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lu(0,0,e,t),this.scissorTest=!1,this.viewport=new lu(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new cu({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ca,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new iu(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},du=class extends uu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fu=class extends cu{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ba,this.minFilter=ba,this.wrapR=va,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},pu=class extends cu{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ba,this.minFilter=ba,this.wrapR=va,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},mu=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/hu.setFromMatrixColumn(e,0).length(),i=1/hu.setFromMatrixColumn(e,1).length(),a=1/hu.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_u,e,vu)}lookAt(e,t,n){let r=this.elements;return xu.subVectors(e,t),xu.lengthSq()===0&&(xu.z=1),xu.normalize(),yu.crossVectors(n,xu),yu.lengthSq()===0&&(Math.abs(n.z)===1?xu.x+=1e-4:xu.z+=1e-4,xu.normalize(),yu.crossVectors(n,xu)),yu.normalize(),bu.crossVectors(xu,yu),r[0]=yu.x,r[4]=bu.x,r[8]=xu.x,r[1]=yu.y,r[5]=bu.y,r[9]=xu.y,r[2]=yu.z,r[6]=bu.z,r[10]=xu.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=hu.set(r[0],r[1],r[2]).length(),o=hu.set(r[4],r[5],r[6]).length(),s=hu.set(r[8],r[9],r[10]).length();i<0&&(a=-a),gu.copy(this);let c=1/a,l=1/o,u=1/s;return gu.elements[0]*=c,gu.elements[1]*=c,gu.elements[2]*=c,gu.elements[4]*=l,gu.elements[5]*=l,gu.elements[6]*=l,gu.elements[8]*=u,gu.elements[9]*=u,gu.elements[10]*=u,t.setFromRotationMatrix(gu),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=bc,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=bc,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hu=new Z,gu=new mu,_u=new Z(0,0,0),vu=new Z(1,1,1),yu=new Z,bu=new Z,xu=new Z,Su=new mu,Cu=new vl,wu=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(dl(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-dl(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(dl(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-dl(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(dl(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-dl(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:tl(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Su,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cu.setFromEuler(this),this.setFromQuaternion(Cu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wu.DEFAULT_ORDER=`XYZ`;var Tu=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Eu=0,ed=new Z,td=new vl,nd=new mu,rd=new Z,id=new Z,ad=new Z,od=new vl,sd=new Z(1,0,0),cd=new Z(0,1,0),ld=new Z(0,0,1),ud={type:`added`},dd={type:`removed`},fd={type:`childadded`,child:null},pd={type:`childremoved`,child:null},md=!0,hd=!0,gd=class e extends ol{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=ul(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Z,n=new wu,r=new vl,i=new Z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new mu},normalMatrix:{value:new xl}}),this.matrix=new mu,this.matrixWorld=new mu,this.matrixAutoUpdate=md,this.matrixWorldAutoUpdate=hd,this.matrixWorldNeedsUpdate=!1,this.layers=new Tu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return td.setFromAxisAngle(e,t),this.quaternion.multiply(td),this}rotateOnWorldAxis(e,t){return td.setFromAxisAngle(e,t),this.quaternion.premultiply(td),this}rotateX(e){return this.rotateOnAxis(sd,e)}rotateY(e){return this.rotateOnAxis(cd,e)}rotateZ(e){return this.rotateOnAxis(ld,e)}translateOnAxis(e,t){return ed.copy(e).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sd,e)}translateY(e){return this.translateOnAxis(cd,e)}translateZ(e){return this.translateOnAxis(ld,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nd.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?rd.copy(e):rd.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),id.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nd.lookAt(id,rd,this.up):nd.lookAt(rd,id,this.up),this.quaternion.setFromRotationMatrix(nd),r&&(nd.extractRotation(r.matrixWorld),td.setFromRotationMatrix(nd),this.quaternion.premultiply(td.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(nl(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ud),fd.child=e,this.dispatchEvent(fd),fd.child=null):nl(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dd),pd.child=e,this.dispatchEvent(pd),pd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nd.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nd.multiply(e.parent.matrixWorld)),e.applyMatrix4(nd),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ud),fd.child=e,this.dispatchEvent(fd),fd.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(id,e,ad),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(id,od,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rl(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),md}static set DEFAULT_MATRIX_AUTO_UPDATE(e){rl(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),md=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rl(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){rl(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hd=e}};gd.DEFAULT_UP=new Z(0,1,0);var _d=class extends gd{constructor(){super(),this.isGroup=!0,this.type=`Group`}},vd={type:`move`},yd=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _d,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _d,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _d,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vd)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _d;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bd={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},xd={h:0,s:0,l:0},Sd={h:0,s:0,l:0};function Cd(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pc){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tl.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Tl.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tl.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Tl.workingColorSpace){if(e=fl(e,1),t=dl(t,0,1),n=dl(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Cd(i,r,e+1/3),this.g=Cd(i,r,e),this.b=Cd(i,r,e-1/3)}return Tl.colorSpaceToWorking(this,r),this}setStyle(e,t=pc){function n(t){t!==void 0&&parseFloat(t)<1&&tl(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:tl(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);tl(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pc){let n=bd[e.toLowerCase()];return n===void 0?tl(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=El(e.r),this.g=El(e.g),this.b=El(e.b),this}copyLinearToSRGB(e){return this.r=eu(e.r),this.g=eu(e.g),this.b=eu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pc){return Tl.workingToColorSpace(wd.copy(this),e),Math.round(dl(wd.r*255,0,255))*65536+Math.round(dl(wd.g*255,0,255))*256+Math.round(dl(wd.b*255,0,255))}getHexString(e=pc){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tl.workingColorSpace){Tl.workingToColorSpace(wd.copy(this),t);let n=wd.r,r=wd.g,i=wd.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Tl.workingColorSpace){return Tl.workingToColorSpace(wd.copy(this),t),e.r=wd.r,e.g=wd.g,e.b=wd.b,e}getStyle(e=pc){Tl.workingToColorSpace(wd.copy(this),e);let t=wd.r,n=wd.g,r=wd.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(xd),this.setHSL(xd.h+e,xd.s+t,xd.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xd),e.getHSL(Sd),xd.s===0&&(xd.h=Sd.h),Sd.s===0&&(Sd.h=xd.h);let n=pl(xd.h,Sd.h,t),r=pl(xd.s,Sd.s,t),i=pl(xd.l,Sd.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wd=new Q;Q.NAMES=bd;var Td=class extends gd{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wu,this.environmentIntensity=1,this.environmentRotation=new wu,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ed=new Z,ef=new Z,tf=new Z,nf=new Z,rf=new Z,af=new Z,of=new Z,sf=new Z,cf=new Z,lf=new Z,uf=new lu,df=new lu,ff=new lu,pf=class e{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ed.subVectors(e,t),r.cross(Ed);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ed.subVectors(r,t),ef.subVectors(n,t),tf.subVectors(e,t);let a=Ed.dot(Ed),o=Ed.dot(ef),s=Ed.dot(tf),c=ef.dot(ef),l=ef.dot(tf),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,nf)!==null&&nf.x>=0&&nf.y>=0&&nf.x+nf.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,nf)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,nf.x),s.addScaledVector(a,nf.y),s.addScaledVector(o,nf.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return uf.setScalar(0),df.setScalar(0),ff.setScalar(0),uf.fromBufferAttribute(e,t),df.fromBufferAttribute(e,n),ff.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(uf,i.x),a.addScaledVector(df,i.y),a.addScaledVector(ff,i.z),a}static isFrontFacing(e,t,n,r){return Ed.subVectors(n,t),ef.subVectors(e,t),Ed.cross(ef).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ed.subVectors(this.c,this.b),ef.subVectors(this.a,this.b),Ed.cross(ef).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;rf.subVectors(r,n),af.subVectors(i,n),sf.subVectors(e,n);let s=rf.dot(sf),c=af.dot(sf);if(s<=0&&c<=0)return t.copy(n);cf.subVectors(e,r);let l=rf.dot(cf),u=af.dot(cf);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(rf,a);lf.subVectors(e,i);let f=rf.dot(lf),p=af.dot(lf);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(af,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return of.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(of,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(rf,a).addScaledVector(af,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mf=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gf.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gf.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gf.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,gf):gf.fromBufferAttribute(r,t),gf.applyMatrix4(e.matrixWorld),this.expandByPoint(gf);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),_f.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),_f.copy(e.boundingBox)),_f.applyMatrix4(e.matrixWorld),this.union(_f)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,gf),gf.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(wf),Tf.subVectors(this.max,wf),vf.subVectors(e.a,wf),yf.subVectors(e.b,wf),bf.subVectors(e.c,wf),!np(tp,vf,yf,bf,Tf)))return!1;xf.subVectors(yf,vf),Sf.subVectors(bf,yf),Cf.subVectors(vf,bf);let t=[0,-xf.z,xf.y,0,-Sf.z,Sf.y,0,-Cf.z,Cf.y,xf.z,0,-xf.x,Sf.z,0,-Sf.x,Cf.z,0,-Cf.x,-xf.y,xf.x,0,-Sf.y,Sf.x,0,-Cf.y,Cf.x,0];return np(t,vf,yf,bf,Tf)?(Ef.crossVectors(xf,Sf),t=[Ef.x,Ef.y,Ef.z],np(t,vf,yf,bf,Tf)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gf).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gf).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(hf[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hf[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hf[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hf[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hf[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hf[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hf[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hf[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hf)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hf=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],gf=new Z,_f=new mf,vf=new Z,yf=new Z,bf=new Z,xf=new Z,Sf=new Z,Cf=new Z,wf=new Z,Tf=new Z,Ef=new Z,ep=new Z,tp=[1,0,0,0,1,0,0,0,1];function np(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ep.fromArray(e,a);let o=i.x*Math.abs(ep.x)+i.y*Math.abs(ep.y)+i.z*Math.abs(ep.z),s=t.dot(ep),c=n.dot(ep),l=r.dot(ep);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var rp=new Z,ip=new X,ap=0,op=class extends ol{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ap++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=vc,this.updateRanges=[],this.gpuType=ao,this.version=0,this._normalizationScale=e===void 0?void 0:hl(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ip.fromBufferAttribute(this,t),ip.applyMatrix3(e),this.setXY(t,ip.x,ip.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rp.fromBufferAttribute(this,t),rp.applyMatrix3(e),this.setXYZ(t,rp.x,rp.y,rp.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rp.fromBufferAttribute(this,t),rp.applyMatrix4(e),this.setXYZ(t,rp.x,rp.y,rp.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rp.fromBufferAttribute(this,t),rp.applyNormalMatrix(e),this.setXYZ(t,rp.x,rp.y,rp.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rp.fromBufferAttribute(this,t),rp.transformDirection(e),this.setXYZ(t,rp.x,rp.y,rp.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?gl(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?_l(e,this.array):Math.round(e*t)}},sp=class extends op{constructor(e,t,n){super(new Uint16Array(e),t,n)}},cp=class extends op{constructor(e,t,n){super(new Uint32Array(e),t,n)}},lp=class extends op{constructor(e,t,n){super(new Float32Array(e),t,n)}},up=new mf,dp=new Z,fp=new Z,pp=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?up.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dp.subVectors(e,this.center);let t=dp.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(dp,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dp.copy(e.center).add(fp)),this.expandByPoint(dp.copy(e.center).sub(fp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mp=0,hp=new mu,gp=new gd,_p=new Z,vp=new mf,yp=new mf,bp=new Z,xp=new Z,Sp=new Z,Cp=class e extends ol{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=ul(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(xc(e)?cp:sp)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new xl().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hp.makeRotationFromQuaternion(e),this.applyMatrix4(hp),this}rotateX(e){return hp.makeRotationX(e),this.applyMatrix4(hp),this}rotateY(e){return hp.makeRotationY(e),this.applyMatrix4(hp),this}rotateZ(e){return hp.makeRotationZ(e),this.applyMatrix4(hp),this}translate(e,t,n){return hp.makeTranslation(e,t,n),this.applyMatrix4(hp),this}scale(e,t,n){return hp.makeScale(e,t,n),this.applyMatrix4(hp),this}lookAt(e){return gp.lookAt(e),gp.updateMatrix(),this.applyMatrix4(gp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_p).negate(),this.translate(_p.x,_p.y,_p.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new lp(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&tl(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mf);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)nl(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vp.setFromBufferAttribute(n),this.morphTargetsRelative?(xp.addVectors(this.boundingBox.min,vp.min),Sp.addVectors(this.boundingBox.max,vp.max),this.boundingBox.expandByPoint(xp),this.boundingBox.expandByPoint(Sp)):(this.boundingBox.expandByPoint(vp.min),this.boundingBox.expandByPoint(vp.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nl(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pp);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)nl(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Z,1/0);else if(e){let n=this.boundingSphere.center;if(vp.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yp.setFromBufferAttribute(n),this.morphTargetsRelative?(xp.addVectors(vp.min,yp.min),Sp.addVectors(vp.max,yp.max),vp.expandByPoint(xp),vp.expandByPoint(Sp)):(vp.expandByPoint(yp.min),vp.expandByPoint(yp.max))}vp.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)bp.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(bp));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)bp.fromBufferAttribute(a,t),o&&(_p.fromBufferAttribute(e,t),bp.add(_p)),r=Math.max(r,n.distanceToSquared(bp))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&nl(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nl(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new op(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new Z,s[e]=new Z;let l=new Z,u=new Z,d=new Z,f=new X,p=new X,m=new X,h=new Z,g=new Z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new Z,b=new Z,x=new Z,S=new Z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new op(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Z,i=new Z,a=new Z,o=new Z,s=new Z,c=new Z,l=new Z,u=new Z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bp.fromBufferAttribute(e,t),bp.normalize(),e.setXYZ(t,bp.x,bp.y,bp.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new op(a,r,i)}if(this.index===null)return tl(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},wp=new Z,Tp=new Z,Ep=new xl,em=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wp.subVectors(n,t).cross(Tp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(wp),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ep.getNormalMatrix(e),r=this.coplanarPoint(wp).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tm=0,nm=class extends ol{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=ul(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_c,this.stencilZFail=_c,this.stencilZPass=_c,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tl(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?tl(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new em().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new X().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new X().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},rm=new Z,im=new Z,am=new Z,om=new Z,sm=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rm)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rm.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rm.copy(this.origin).addScaledVector(this.direction,t),rm.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){im.copy(e).add(t).multiplyScalar(.5),am.copy(t).sub(e).normalize(),om.copy(this.origin).sub(im);let i=e.distanceTo(t)*.5,a=-this.direction.dot(am),o=om.dot(this.direction),s=-om.dot(am),c=om.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(im).addScaledVector(am,d),f}intersectSphere(e,t){if(e.radius<0)return null;rm.subVectors(e.center,this.origin);let n=rm.dot(this.direction),r=rm.dot(rm)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,rm)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,te=T-P*D,I=E-F*D,L=O-P*A,ne=k-F*A,R=j-P*N,z=M-F*N,B=R*ne-z*L,re=te*z-I*R,ie=L*I-ne*te;if(r){if(B<0||re<0||ie<0)return null}else if((B<0||re<0||ie<0)&&(B>0||re>0||ie>0))return null;let ae=B+re+ie;if(ae===0)return null;let V=ee*(B*D+re*A+ie*N);return(ae>0?V<0:V>0)?null:this.at(V/ae,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cm=class extends nm{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wu,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lm=new mu,um=new sm,dm=new pp,fm=new Z,pm=new Z,mm=new Z,hm=new Z,gm=new Z,_m=new Z,vm=new Z,ym=new X,bm=new X,xm=new X,Sm=new lu,Cm=new lu,wm=new Z,Tm=new Z,Em=class extends gd{constructor(e=new Cp,t=new cm){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Cm.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Sm.fromBufferAttribute(a[e],t),o?Cm.addScaledVector(Sm,r):Cm.addScaledVector(Sm.sub(n),r))}n.add(Cm)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dm.copy(n.boundingSphere),dm.applyMatrix4(i),um.copy(e.ray).recast(e.near),dm.containsPoint(um.origin)===!1&&(um.intersectSphere(dm,fm)===null||um.origin.distanceToSquared(fm)>(e.far-e.near)**2)||(lm.copy(i).invert(),um.copy(e.ray).applyMatrix4(lm),(n.boundingBox===null||um.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,um)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=th(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=th(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=th(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=th(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function eh(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Tm.copy(s),Tm.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Tm);return c<n.near||c>n.far?null:{distance:c,point:Tm.clone(),object:e}}function th(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,pm),e.getVertexAttribute(`position`,c,mm),e.getVertexAttribute(`position`,l,hm);let u=eh(e,t,n,r,pm,mm,hm,wm);if(u){let t=new Z;pf.getBarycoord(wm,pm,mm,hm,t),i&&(e.getVertexAttribute(`uv`,s,ym),e.getVertexAttribute(`uv`,c,bm),e.getVertexAttribute(`uv`,l,xm),u.uv=new X().addScaledVector(ym,t.x).addScaledVector(bm,t.y).addScaledVector(xm,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ym),e.getVertexAttribute(`uv1`,c,bm),e.getVertexAttribute(`uv1`,l,xm),u.uv1=new X().addScaledVector(ym,t.x).addScaledVector(bm,t.y).addScaledVector(xm,t.z)),o&&(e.getVertexAttribute(`normal`,s,gm),e.getVertexAttribute(`normal`,c,_m),e.getVertexAttribute(`normal`,l,vm),u.normal=new Z().addScaledVector(gm,t.x).addScaledVector(_m,t.y).addScaledVector(vm,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new Z,materialIndex:0};pf.getNormal(pm,mm,hm,n.normal),u.face=n,u.barycoord=t}return u}var nh=class extends cu{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ba,l=ba,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rh=class extends op{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ih=new mu,ah=new mu,oh=[],sh=new mf,ch=new mu,lh=new Em,uh=new pp,dh=class extends Em{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ch)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mf),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ih),sh.copy(e.boundingBox).applyMatrix4(ih),this.boundingBox.union(sh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pp),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ih),uh.copy(e.boundingSphere).applyMatrix4(ih),this.boundingSphere.union(uh)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(lh.geometry=this.geometry,lh.material=this.material,lh.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uh.copy(this.boundingSphere),uh.applyMatrix4(n),e.ray.intersectsSphere(uh)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ih),ah.multiplyMatrices(n,ih),lh.matrixWorld=ah,lh.raycast(e,oh);for(let e=0,n=oh.length;e<n;e++){let n=oh[e];n.instanceId=i,n.object=this,t.push(n)}oh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new rh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new nh(new Float32Array(r*this.count),r,this.count,vo,ao));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fh=new pp,ph=new X(.5,.5),mh=new Z,hh=class{constructor(e=new em,t=new em,n=new em,r=new em,i=new em,a=new em){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bc,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fh.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fh.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fh)}intersectsSprite(e){return fh.center.set(0,0,0),fh.radius=.7071067811865476+ph.distanceTo(e.center),fh.applyMatrix4(e.matrixWorld),this.intersectsSphere(fh)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(mh.x=r.normal.x>0?e.max.x:e.min.x,mh.y=r.normal.y>0?e.max.y:e.min.y,mh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(mh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gh=new mu,_h=class e{constructor(){this.coordinateSystem=bc,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];gh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new hh),n[e].setFromProjectionMatrix(gh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new hh),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},vh=class extends cu{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yh=class extends cu{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bh=class extends cu{constructor(e,t,n=io,r,i,a,o=ba,s=ba,c,l=go,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new iu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xh=class extends bh{constructor(e,t=io,n=301,r,i,a=ba,o=ba,s,c=go){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sh=class extends cu{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ch=class e extends Cp{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new lp(c,3)),this.setAttribute(`normal`,new lp(l,3)),this.setAttribute(`uv`,new lp(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},wh=class e extends Cp{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new Z,_=new Z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new lp(u,3)),this.setAttribute(`normal`,new lp(d,3)),this.setAttribute(`uv`,new lp(f,2));function _(n){let i=p,a=new X,m=new Z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Th=class e extends Cp{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new Z,r=new Z,i=new Z;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new Z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new Z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new lp(i,3)),this.setAttribute(`normal`,new lp(i.slice(),3)),this.setAttribute(`uv`,new lp(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new Z,t=new Z,n=new Z,r=new Z,o=new X,s=new X,c=new X;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Eh=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tl(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new X:new Z);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Z,r=[],i=[],a=[],o=new Z,s=new mu;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new Z)}i[0]=new Z,a[0]=new Z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(dl(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(dl(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},eg=class extends Eh{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new X){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tg=class extends eg{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ng(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var rg=new Z,ig=new Z,ag=new ng,og=new ng,sg=new ng,cg=class extends Eh{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Z){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(ig.subVectors(r[0],r[1]).add(r[0]),c=ig);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(rg.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=rg),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ag.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),og.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),sg.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ag.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),og.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),sg.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ag.calc(s),og.calc(s),sg.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lg(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ug(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function dg(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var fg=class extends Eh{constructor(e=new X,t=new X,n=new X,r=new X){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new X){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(dg(e,r.x,i.x,a.x,o.x),dg(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pg=class extends Eh{constructor(e=new Z,t=new Z,n=new Z,r=new Z){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(dg(e,r.x,i.x,a.x,o.x),dg(e,r.y,i.y,a.y,o.y),dg(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mg=class extends Eh{constructor(e=new X,t=new X){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hg=class extends Eh{constructor(e=new Z,t=new Z){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new Z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gg=class extends Eh{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ug(e,r.x,i.x,a.x),ug(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_g=class extends Eh{constructor(e=new Z,t=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ug(e,r.x,i.x,a.x),ug(e,r.y,i.y,a.y),ug(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vg=class extends Eh{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new X){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(lg(o,s.x,c.x,l.x,u.x),lg(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new X().fromArray(n))}return this}},yg=Object.freeze({__proto__:null,ArcCurve:tg,CatmullRomCurve3:cg,CubicBezierCurve:fg,CubicBezierCurve3:pg,EllipseCurve:eg,LineCurve:mg,LineCurve3:hg,QuadraticBezierCurve:gg,QuadraticBezierCurve3:_g,SplineCurve:vg}),bg=class extends Eh{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new yg[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new yg[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},xg=class extends bg{constructor(e){super(),this.type=`Path`,this.currentPoint=new X,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new mg(this.currentPoint.clone(),new X(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new gg(this.currentPoint.clone(),new X(e,t),new X(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new fg(this.currentPoint.clone(),new X(e,t),new X(n,r),new X(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new vg([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new eg(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Sg=class extends xg{constructor(e){super(e),this.uuid=ul(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new xg().fromJSON(n))}return this}};function Cg(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=wg(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=i_(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Eg(a,o,n,s,c,l,0),o}function wg(e,t,n,r,i){let a;if(i===t1(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=T_(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=T_(i/r|0,e[i],e[i+1],a);return a&&__(a,a.next)&&(E_(a),a=a.next),a}function Tg(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(__(n,n.next)||g_(n.prev,n,n.next)===0)){if(E_(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Eg(e,t,n,r,i,a,o){if(!e)return;!o&&a&&l_(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?t_(e,r,i,a):e_(e))t.push(c.i,e.i,l.i),E_(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=n_(Tg(e),t),Eg(e,t,n,r,i,a,2)):o===2&&r_(e,t,n,r,i,a):Eg(Tg(e),t,n,r,i,a,1);break}}}function e_(e){let t=e.prev,n=e,r=e.next;if(g_(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&m_(i,s,a,c,o,l,m.x,m.y)&&g_(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function t_(e,t,n,r){let i=e.prev,a=e,o=e.next;if(g_(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=d_(p,m,t,n,r),v=d_(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&m_(s,u,c,d,l,f,y.x,y.y)&&g_(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&m_(s,u,c,d,l,f,b.x,b.y)&&g_(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&m_(s,u,c,d,l,f,y.x,y.y)&&g_(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&m_(s,u,c,d,l,f,b.x,b.y)&&g_(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function n_(e,t){let n=e;do{let r=n.prev,i=n.next.next;!__(r,i)&&v_(r,n,n.next,i)&&S_(r,i)&&S_(i,r)&&(t.push(r.i,n.i,i.i),E_(n),E_(n.next),n=e=i),n=n.next}while(n!==e);return Tg(n)}function r_(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&h_(o,e)){let s=w_(o,e);o=Tg(o,o.next),s=Tg(s,s.next),Eg(o,t,n,r,i,a,0),Eg(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function i_(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=wg(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(f_(o))}i.sort(a_);for(let e=0;e<i.length;e++)n=o_(i[e],n);return n}function a_(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function o_(e,t){let n=s_(e,t);if(!n)return t;let r=w_(n,e);return Tg(r,r.next),Tg(n,n.next)}function s_(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(__(e,n))return n;do{if(__(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&p_(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);S_(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&c_(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function c_(e,t){return g_(e.prev,e,t.prev)<0&&g_(t.next,e,e.next)<0}function l_(e,t,n,r){let i=e;do i.z===0&&(i.z=d_(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,u_(i)}function u_(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function d_(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function f_(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function p_(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function m_(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&p_(e,t,n,r,i,a,o,s)}function h_(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!x_(e,t)&&(S_(e,t)&&S_(t,e)&&C_(e,t)&&(g_(e.prev,e,t.prev)||g_(e,t.prev,t))||__(e,t)&&g_(e.prev,e,e.next)>0&&g_(t.prev,t,t.next)>0)}function g_(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function __(e,t){return e.x===t.x&&e.y===t.y}function v_(e,t,n,r){let i=b_(g_(e,t,n)),a=b_(g_(e,t,r)),o=b_(g_(n,r,e)),s=b_(g_(n,r,t));return!!(i!==a&&o!==s||i===0&&y_(e,n,t)||a===0&&y_(e,r,t)||o===0&&y_(n,e,r)||s===0&&y_(n,t,r))}function y_(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function b_(e){return e>0?1:e<0?-1:0}function x_(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&v_(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function S_(e,t){return g_(e.prev,e,e.next)<0?g_(e,t,e.next)>=0&&g_(e,e.prev,t)>=0:g_(e,t,e.prev)<0||g_(e,e.next,t)<0}function C_(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function w_(e,t){let n=e1(e.i,e.x,e.y),r=e1(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function T_(e,t,n,r){let i=e1(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function E_(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function e1(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function t1(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var n1=class{static triangulate(e,t,n=2){return Cg(e,t,n)}},r1=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];i1(e),a1(n,e);let a=e.length;t.forEach(i1);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,a1(n,t[e]);let o=n1.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function i1(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function a1(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var o1=class e extends Cp{constructor(e=new Sg([new X(.5,.5),new X(-.5,.5),new X(-.5,-.5),new X(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new lp(r,3)),this.setAttribute(`uv`,new lp(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?s1:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new Z,b=new Z,x=new Z}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;r1.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];r1.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||nl(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new X(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new X(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=r1.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);L(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);L(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=r1.triangulateShape(e,t)}let ee=F.length,te=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],te):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),L(x.x,x.y,x.z)):L(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],te):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),L(x.x,x.y,x.z)):L(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);L(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?L(i.x,i.y+g[s-1].y,g[s-1].x+n):L(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ee;e++){let n=F[e];ne(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ee;e++){let n=F[e];ne(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ee;e++){let t=F[e];ne(t[2],t[1],t[0])}for(let e=0;e<ee;e++){let t=F[e];ne(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;I(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];I(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function I(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);R(t+r+n,t+i+n,t+i+a,t+r+a)}}}function L(e,t,n){a.push(e),a.push(t),a.push(n)}function ne(e,t,i){z(e),z(t),z(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);B(o[0]),B(o[1]),B(o[2])}function R(e,t,i,a){z(e),z(t),z(a),z(t),z(i),z(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);B(s[0]),B(s[1]),B(s[3]),B(s[1]),B(s[2]),B(s[3])}function z(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function B(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return c1(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new yg[i.type]().fromJSON(i)),new e(r,t.options)}},s1={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new X(a,o),new X(s,c),new X(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new X(o,1-c),new X(l,1-d),new X(f,1-m),new X(h,1-_)]:[new X(s,1-c),new X(u,1-d),new X(p,1-m),new X(g,1-_)]}};function c1(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var l1=class e extends Th{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},u1=class e extends Th{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},d1=class e extends Cp{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new lp(p,3)),this.setAttribute(`normal`,new lp(m,3)),this.setAttribute(`uv`,new lp(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function f1(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(m1(i))i.isRenderTargetTexture?(tl(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(m1(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function p1(e){let t={};for(let n=0;n<e.length;n++){let r=f1(e[n]);for(let e in r)t[e]=r[e]}return t}function m1(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function h1(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function g1(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Tl.workingColorSpace}var _1={clone:f1,merge:p1},v1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,b1=class extends nm{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v1,this.fragmentShader=y1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=f1(e.uniforms),this.uniformsGroups=h1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new X().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new lu().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new xl().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new mu().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},x1=class extends b1{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},S1=class extends nm{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wu,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},C1=class extends nm{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new Q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wu,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},w1=class extends nm{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=fc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},T1=class extends nm{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function E1(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function e0(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var t0=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},n0=class extends t0{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lc,endingEnd:lc}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case uc:i=e,o=2*t-n;break;case dc:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case uc:a=e,s=2*n-t;break;case dc:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},r0=class extends t0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},i0=class extends t0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},a0=class extends t0{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=c0(n,t,g,y,r);i[p]=o0(x,o,_,b,m)}return i}};function o0(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function s0(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function c0(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=o0(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=s0(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var l0=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=E1(t,this.TimeBufferType),this.values=E1(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:E1(e.times,Array),values:E1(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),e0(e.settings)&&(n.settings={inTangents:E1(e.settings.inTangents,Array),outTangents:E1(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new i0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new r0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new n0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new a0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ac:t=this.InterpolantFactoryMethodDiscrete;break;case oc:t=this.InterpolantFactoryMethodLinear;break;case sc:t=this.InterpolantFactoryMethodSmooth;break;case cc:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return tl(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ac;case this.InterpolantFactoryMethodLinear:return oc;case this.InterpolantFactoryMethodSmooth:return sc;case this.InterpolantFactoryMethodBezier:return cc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;e0(this.settings)&&(u0(this.settings.inTangents,e),u0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;e0(this.settings)&&(d0(this.settings.inTangents,e),d0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nl(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(nl(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){nl(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){nl(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Sc(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){nl(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===sc,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,e0(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function u0(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function d0(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}l0.prototype.ValueTypeName=``,l0.prototype.TimeBufferType=Float32Array,l0.prototype.ValueBufferType=Float32Array,l0.prototype.DefaultInterpolation=oc;var f0=class extends l0{constructor(e,t,n){super(e,t,n)}};f0.prototype.ValueTypeName=`bool`,f0.prototype.ValueBufferType=Array,f0.prototype.DefaultInterpolation=ac,f0.prototype.InterpolantFactoryMethodLinear=void 0,f0.prototype.InterpolantFactoryMethodSmooth=void 0;var p0=class extends l0{constructor(e,t,n,r){super(e,t,n,r)}};p0.prototype.ValueTypeName=`color`;var m0=class extends l0{constructor(e,t,n,r){super(e,t,n,r)}};m0.prototype.ValueTypeName=`number`;var h0=class extends t0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)vl.slerpFlat(i,0,a,c-o,a,c,s);return i}},g0=class extends l0{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new h0(this.times,this.values,this.getValueSize(),e)}};g0.prototype.ValueTypeName=`quaternion`,g0.prototype.InterpolantFactoryMethodSmooth=void 0;var _0=class extends l0{constructor(e,t,n){super(e,t,n)}};_0.prototype.ValueTypeName=`string`,_0.prototype.ValueBufferType=Array,_0.prototype.DefaultInterpolation=ac,_0.prototype.InterpolantFactoryMethodLinear=void 0,_0.prototype.InterpolantFactoryMethodSmooth=void 0;var v0=class extends l0{constructor(e,t,n,r){super(e,t,n,r)}};v0.prototype.ValueTypeName=`vector`;var y0=class extends gd{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},b0=class extends y0{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(gd.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},x0=new mu,S0=new Z,C0=new Z,w0=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new X(512,512),this.mapType=Ea,this.map=null,this.mapPass=null,this.matrix=new mu,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hh,this._frameExtents=new X(1,1),this._viewportCount=1,this._viewports=[new lu(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;S0.setFromMatrixPosition(e.matrixWorld),t.position.copy(S0),C0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(C0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){x0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(x0,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(x0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},T0=new Z,E0=new vl,ev=new Z,tv=class extends gd{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new mu,this.projectionMatrix=new mu,this.projectionMatrixInverse=new mu,this.coordinateSystem=bc,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(T0,E0,ev),ev.x===1&&ev.y===1&&ev.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(T0,E0,ev.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(T0,E0,ev),ev.x===1&&ev.y===1&&ev.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(T0,E0,ev.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},nv=new Z,rv=new X,iv=new X,av=class extends tv{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ll*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ll*2*Math.atan(Math.tan(cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){nv.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(nv.x,nv.y).multiplyScalar(-e/nv.z),nv.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(nv.x,nv.y).multiplyScalar(-e/nv.z)}getViewSize(e,t){return this.getViewBounds(e,rv,iv),t.subVectors(iv,rv)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cl*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ov=class extends w0{constructor(){super(new av(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ll*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},sv=class extends y0{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(gd.DEFAULT_UP),this.updateMatrix(),this.target=new gd,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new ov}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},cv=class extends w0{constructor(){super(new av(90,1,.5,500)),this.isPointLightShadow=!0}},lv=class extends y0{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new cv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},uv=class extends tv{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dv=class extends w0{constructor(){super(new uv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fv=class extends y0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(gd.DEFAULT_UP),this.updateMatrix(),this.target=new gd,this.shadow=new dv}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},pv=class extends Cp{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},mv=-90,hv=1,gv=class extends gd{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new av(mv,hv,e,t);r.layers=this.layers,this.add(r);let i=new av(mv,hv,e,t);i.layers=this.layers,this.add(i);let a=new av(mv,hv,e,t);a.layers=this.layers,this.add(a);let o=new av(mv,hv,e,t);o.layers=this.layers,this.add(o);let s=new av(mv,hv,e,t);s.layers=this.layers,this.add(s);let c=new av(mv,hv,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_v=class extends av{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},vv=RegExp(`[\\[\\]\\.:\\/]`,`g`),yv=`[^\\[\\]\\.:\\/]`,bv=`((?:WC+[\\/:])*)`.replace(`WC`,yv),xv=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,yv),Sv=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,yv),Cv=RegExp(`^`+bv+`([^\\[\\]:\\/]+)?`+xv+Sv+`$`),wv=[`material`,`materials`,`bones`,`map`],Tv=[`__proto__`,`constructor`,`prototype`],Ev=class{constructor(e,t,n){let r=n||ey.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ey=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(vv,``)}static parseTrackName(e){let t=Cv.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);wv.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){tl(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Tv.includes(r)||Tv.includes(n.objectIndex)||Tv.includes(i)||Tv.includes(a)){nl(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){nl(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){nl(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){nl(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){nl(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){nl(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){nl(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){nl(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){nl(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){nl(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){nl(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){nl(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ey.Composite=Ev,ey.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ey.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ey.prototype.GetterByBindingType=[ey.prototype._getValue_direct,ey.prototype._getValue_array,ey.prototype._getValue_arrayElement,ey.prototype._getValue_toArray],ey.prototype.SetterByBindingTypeAndVersioning=[[ey.prototype._setValue_direct,ey.prototype._setValue_direct_setNeedsUpdate,ey.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ey.prototype._setValue_array,ey.prototype._setValue_array_setNeedsUpdate,ey.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ey.prototype._setValue_arrayElement,ey.prototype._setValue_arrayElement_setNeedsUpdate,ey.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ey.prototype._setValue_fromArray,ey.prototype._setValue_fromArray_setNeedsUpdate,ey.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var ty=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function ny(e){Math.abs(e)>65504&&tl(`DataUtils.toHalfFloat(): Value out of range.`),e=dl(e,-65504,65504),ty.floatView[0]=e;let t=ty.uint32View[0],n=t>>23&511;return ty.baseTable[n]+((t&8388607)>>ty.shiftTable[n])}function ry(e){let t=e>>10;return ty.uint32View[0]=ty.mantissaTable[ty.offsetTable[t]+(e&1023)]+ty.exponentTable[t],ty.floatView[0]}var iy=class{static toHalfFloat(e){return ny(e)}static fromHalfFloat(e){return ry(e)}};function ay(e,t,n,r){let i=oy(r);switch(n){case po:return e*t;case vo:case yo:return e*t/i.components*i.byteLength;case bo:case xo:return e*t*2/i.components*i.byteLength;case mo:return e*t*3/i.components*i.byteLength;case ho:case So:return e*t*4/i.components*i.byteLength;case Co:case wo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case To:case Eo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ts:case rs:return Math.max(e,16)*Math.max(t,8)/4;case es:case ns:return Math.max(e,8)*Math.max(t,8)/2;case is:case as:case ss:case cs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case os:case ls:case us:case ds:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fs:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ps:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ms:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case hs:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case gs:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _s:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case vs:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ys:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case bs:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xs:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ss:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Cs:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ws:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ts:case Es:case ec:return Math.ceil(e/4)*Math.ceil(t/4)*16;case tc:case nc:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rc:case ic:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function oy(e){switch(e){case Ea:case eo:return{byteLength:1,components:1};case no:case to:case oo:return{byteLength:2,components:1};case so:case co:return{byteLength:2,components:4};case io:case ro:case ao:return{byteLength:4,components:1};case uo:case fo:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?tl(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function sy(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function cy(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var ly={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},uy=class extends du{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new vh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ch(5,5,5),i=new b1({name:`CubemapFromEquirect`,uniforms:f1(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Em(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Ca),new gv(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},dy=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gv(1,10,null),this._boxMesh=new Em(new Ch(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=hy(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=my(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hy(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=my(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function fy(e,t,n){return new uy(e,{minFilter:Ta,generateMipmaps:t,type:oo,colorSpace:mc,depthBuffer:n})}function py(e,t,n){return new b1({name:e,uniforms:t,vertexShader:ly.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function my(e){return py(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function hy(e){return py(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gy=256,_y=256,vy=512,yy=class{constructor(e){this._cubeMapGenerator=new dy(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ml(6/i),16),gy),o=Math.min(2*a,_y),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=fy(a,!1,!1),n.texture.minFilter=Ca);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=by());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ml(n),_y),vy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fy(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function by(){return py(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var $={common:{diffuse:{value:new Q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new xl},alphaMap:{value:null},alphaMapTransform:{value:new xl},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xl}},envmap:{envMap:{value:null},envMapRotation:{value:new xl},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xl}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xl}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xl},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xl},normalScale:{value:new X(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xl},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xl}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xl}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xl}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xl},alphaTest:{value:0},uvTransform:{value:new xl}},sprite:{diffuse:{value:new Q(0xffffff)},opacity:{value:1},center:{value:new X(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xl},alphaMap:{value:null},alphaMapTransform:{value:new xl},alphaTest:{value:0}}},xy={basic:{uniforms:p1([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:ly.meshbasic_vert,fragmentShader:ly.meshbasic_frag},lambert:{uniforms:p1([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Q(0)},envMapIntensity:{value:1}}]),vertexShader:ly.meshlambert_vert,fragmentShader:ly.meshlambert_frag},phong:{uniforms:p1([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Q(0)},specular:{value:new Q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ly.meshphong_vert,fragmentShader:ly.meshphong_frag},standard:{uniforms:p1([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new Q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ly.meshphysical_vert,fragmentShader:ly.meshphysical_frag},toon:{uniforms:p1([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new Q(0)}}]),vertexShader:ly.meshtoon_vert,fragmentShader:ly.meshtoon_frag},matcap:{uniforms:p1([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:ly.meshmatcap_vert,fragmentShader:ly.meshmatcap_frag},points:{uniforms:p1([$.points,$.fog]),vertexShader:ly.points_vert,fragmentShader:ly.points_frag},dashed:{uniforms:p1([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ly.linedashed_vert,fragmentShader:ly.linedashed_frag},depth:{uniforms:p1([$.common,$.displacementmap]),vertexShader:ly.depth_vert,fragmentShader:ly.depth_frag},normal:{uniforms:p1([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:ly.meshnormal_vert,fragmentShader:ly.meshnormal_frag},sprite:{uniforms:p1([$.sprite,$.fog]),vertexShader:ly.sprite_vert,fragmentShader:ly.sprite_frag},background:{uniforms:{uvTransform:{value:new xl},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ly.background_vert,fragmentShader:ly.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xl}},vertexShader:ly.backgroundCube_vert,fragmentShader:ly.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ly.cube_vert,fragmentShader:ly.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ly.equirect_vert,fragmentShader:ly.equirect_frag},distance:{uniforms:p1([$.common,$.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ly.distance_vert,fragmentShader:ly.distance_frag},shadow:{uniforms:p1([$.lights,$.fog,{color:{value:new Q(0)},opacity:{value:1}}]),vertexShader:ly.shadow_vert,fragmentShader:ly.shadow_frag}};xy.physical={uniforms:p1([xy.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xl},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xl},clearcoatNormalScale:{value:new X(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xl},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xl},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xl},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xl},sheen:{value:0},sheenColor:{value:new Q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xl},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xl},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xl},transmissionSamplerSize:{value:new X},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xl},attenuationDistance:{value:0},attenuationColor:{value:new Q(0)},specularColor:{value:new Q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xl},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xl},anisotropyVector:{value:new X},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xl}}]),vertexShader:ly.meshphysical_vert,fragmentShader:ly.meshphysical_frag};var Sy={r:0,b:0,g:0},Cy=new mu,wy=new xl;wy.set(-1,0,0,0,1,0,0,0,1);function Ty(e,t,n,r,i,a){let o=new Q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new yy(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(Sy,g1(e)),n.buffers.color.setClear(Sy.r,Sy.g,Sy.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Em(new Ch(1,1,1),new b1({name:`BackgroundCubeMaterial`,uniforms:f1(xy.backgroundCube.uniforms),vertexShader:xy.backgroundCube.vertexShader,fragmentShader:xy.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wy),l.material.toneMapped=Tl.getTransfer(i.colorSpace)!==gc,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Em(new d1(2,2),new b1({name:`BackgroundMaterial`,uniforms:f1(xy.background.uniforms),vertexShader:xy.background.vertexShader,fragmentShader:xy.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Tl.getTransfer(i.colorSpace)!==gc,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Ey(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function e2(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function t2(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(tl(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&tl(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&tl(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function n2(e){let t=this,n=null,r=0,i=!1,a=!1,o=new em,s=new xl,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var r2=256,i2=3,a2=20,o2=256,s2=16,c2=3,l2=new Z,u2=new Q,d2=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dy(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=l2}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(u2));let h=new gv(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(r2,ml(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?r2:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fy(e,!1,!1),n=Math.log2(e)-i2;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fy(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=f2(),this._integrationMaterial=p2());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/s2);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-c2)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(o2*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=m2());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function f2(){return py(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${o2}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function p2(){return py(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:s2}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function m2(){return py(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${a2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function h2(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new uy(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new d2(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new d2(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function g2(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&rl(`WebGLRenderer: `+e+` extension not supported.`),t}}}function _2(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?cp:sp)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function v2(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function y2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:nl(`WebGLInfo: Unknown draw mode:`,r)}}}}function b2(e,t,n){let r=new WeakMap,i=new lu;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new fu(h,p,m,u);g.type=ao,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new X(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function x2(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var S2={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function C2(e,t,n,r,i,a){let o=new du(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Cp;u.setAttribute(`position`,new lp([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new lp([0,2,0,0,2,0],2));let d=new x1({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Em(u,d),p=new uv(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new du(t,n,{type:oo,depthBuffer:!1,stencilBuffer:!1}),c=new du(t,n,{type:oo,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new bh(t,n),a===!0&&(l.format=_o,l.type=lo)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Tl.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=S2[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var w2=new cu,T2=new bh(1,1),E2=new xh(1),e4=new fu,t4=new pu,n4=new vh,r4=[],i4=[],a4=new Float32Array(16),o4=new Float32Array(9),s4=new Float32Array(4);function c4(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=r4[i];if(a===void 0&&(a=new Float32Array(i),r4[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function l4(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function u4(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function d4(e,t){let n=i4[t];n===void 0&&(n=new Int32Array(t),i4[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function f4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function p4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(l4(n,t))return;e.uniform2fv(this.addr,t),u4(n,t)}}function m4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(l4(n,t))return;e.uniform3fv(this.addr,t),u4(n,t)}}function h4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(l4(n,t))return;e.uniform4fv(this.addr,t),u4(n,t)}}function g4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(l4(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),u4(n,t)}else{if(l4(n,r))return;s4.set(r),e.uniformMatrix2fv(this.addr,!1,s4),u4(n,r)}}function _4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(l4(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),u4(n,t)}else{if(l4(n,r))return;o4.set(r),e.uniformMatrix3fv(this.addr,!1,o4),u4(n,r)}}function v4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(l4(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),u4(n,t)}else{if(l4(n,r))return;a4.set(r),e.uniformMatrix4fv(this.addr,!1,a4),u4(n,r)}}function y4(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function b4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(l4(n,t))return;e.uniform2iv(this.addr,t),u4(n,t)}}function x4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(l4(n,t))return;e.uniform3iv(this.addr,t),u4(n,t)}}function S4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(l4(n,t))return;e.uniform4iv(this.addr,t),u4(n,t)}}function C4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function w4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(l4(n,t))return;e.uniform2uiv(this.addr,t),u4(n,t)}}function T4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(l4(n,t))return;e.uniform3uiv(this.addr,t),u4(n,t)}}function E4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(l4(n,t))return;e.uniform4uiv(this.addr,t),u4(n,t)}}function e3(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function t3(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?e3(T2):w2,n.setTexture2D(t||a,i)}function n3(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||t4,i)}function r3(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?e3(E2):n4,n.setTextureCube(t||a,i)}function i3(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||e4,i)}function a3(e){switch(e){case 5126:return f4;case 35664:return p4;case 35665:return m4;case 35666:return h4;case 35674:return g4;case 35675:return _4;case 35676:return v4;case 5124:case 35670:return y4;case 35667:case 35671:return b4;case 35668:case 35672:return x4;case 35669:case 35673:return S4;case 5125:return C4;case 36294:return w4;case 36295:return T4;case 36296:return E4;case 35678:case 36198:case 36298:case 36306:case 35682:return t3;case 35679:case 36299:case 36307:return n3;case 35680:case 36300:case 36308:case 36293:return r3;case 36289:case 36303:case 36311:case 36292:return i3}}function o3(e,t){e.uniform1fv(this.addr,t)}function s3(e,t){let n=c4(t,this.size,2);e.uniform2fv(this.addr,n)}function c3(e,t){let n=c4(t,this.size,3);e.uniform3fv(this.addr,n)}function l3(e,t){let n=c4(t,this.size,4);e.uniform4fv(this.addr,n)}function u3(e,t){let n=c4(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function d3(e,t){let n=c4(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function f3(e,t){let n=c4(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function p3(e,t){e.uniform1iv(this.addr,t)}function m3(e,t){e.uniform2iv(this.addr,t)}function h3(e,t){e.uniform3iv(this.addr,t)}function g3(e,t){e.uniform4iv(this.addr,t)}function _3(e,t){e.uniform1uiv(this.addr,t)}function v3(e,t){e.uniform2uiv(this.addr,t)}function y3(e,t){e.uniform3uiv(this.addr,t)}function b3(e,t){e.uniform4uiv(this.addr,t)}function x3(e,t,n){let r=this.cache,i=t.length,a=d4(n,i),o;l4(r,a)||(e.uniform1iv(this.addr,a),u4(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?e3(T2):w2;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function S3(e,t,n){let r=this.cache,i=t.length,a=d4(n,i);l4(r,a)||(e.uniform1iv(this.addr,a),u4(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||t4,a[e])}function C3(e,t,n){let r=this.cache,i=t.length,a=d4(n,i),o;l4(r,a)||(e.uniform1iv(this.addr,a),u4(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?e3(E2):n4;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function w3(e,t,n){let r=this.cache,i=t.length,a=d4(n,i);l4(r,a)||(e.uniform1iv(this.addr,a),u4(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||e4,a[e])}function T3(e){switch(e){case 5126:return o3;case 35664:return s3;case 35665:return c3;case 35666:return l3;case 35674:return u3;case 35675:return d3;case 35676:return f3;case 5124:case 35670:return p3;case 35667:case 35671:return m3;case 35668:case 35672:return h3;case 35669:case 35673:return g3;case 5125:return _3;case 36294:return v3;case 36295:return y3;case 36296:return b3;case 35678:case 36198:case 36298:case 36306:case 35682:return x3;case 35679:case 36299:case 36307:return S3;case 35680:case 36300:case 36308:case 36293:return C3;case 36289:case 36303:case 36311:case 36292:return w3}}var E3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=a3(t.type)}},e6=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T3(t.type)}},t6=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},n6=/(\w+)(\])?(\[|\.)?/g;function r6(e,t){e.seq.push(t),e.map[t.id]=t}function i6(e,t,n){let r=e.name,i=r.length;for(n6.lastIndex=0;;){let a=n6.exec(r),o=n6.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){r6(n,l===void 0?new E3(s,e,t):new e6(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new t6(s),r6(n,e)),n=e}}}var a6=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);i6(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function o6(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var s6=37297,c6=0;function l6(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var u6=new xl;function d6(e){Tl._getMatrix(u6,Tl.workingColorSpace,e);let t=`mat3( ${u6.elements.map(e=>e.toFixed(4))} )`;switch(Tl.getTransfer(e)){case hc:return[t,`LinearTransferOETF`];case gc:return[t,`sRGBTransferOETF`];default:return tl(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function f6(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+l6(e.getShaderSource(t),r)}return i}var p6={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},m6=new Z;function h6(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function g6(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function _6(e){return e!==``}function v6(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function y6(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b6=/^[ \t]*#include +<([\w\d./]+)>/gm;function x6(e){return e.replace(b6,S6)}function S6(e,t){let n=ly[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return x6(n)}var C6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w6(e){return e.replace(C6,T6)}function T6(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function E6(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var eb={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},tb={302:`ENVMAP_MODE_REFRACTION`},nb={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function rb(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return eb[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:tb[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:nb[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(_6).join(`
`),p=h6(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(_6).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(_6).join(`
`)).length>0&&(g+=`
`)):(h=[E6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(_6).join(`
`),g=[E6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ly.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=p6[t];return n===void 0?(tl(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ly.colorspace_pars_fragment,function(e,t){let n=d6(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Tl.getLuminanceCoefficients(m6),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${m6.x.toFixed(4)}, ${m6.y.toFixed(4)}, ${m6.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(_6).join(`
`)),o=x6(o),o=v6(o,n),o=y6(o,n),s=x6(s),s=v6(s,n),s=y6(s,n),o=w6(o),s=w6(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=o6(i,i.VERTEX_SHADER,v),x=o6(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=f6(i,b,`vertex`),n=f6(i,x,`fragment`);nl(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):tl(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new a6(i,m),w=g6(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,s6)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=c6++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ib=0,ab=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ob(e),t.set(e,n)),n}},ob=class{constructor(e){this.id=ib++,this.code=e,this.usedTimes=0}};function sb(e,t,n,r,i,a){let o=new Tu,s=new ab,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&tl(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=xy[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,ee=!!i.matcap,te=!!x,I=te&&x.isPMREMTexture===!0,L=!!i.aoMap,ne=!!i.lightMap,R=!!i.bumpMap&&i.wireframe===!1,z=!!i.normalMap,B=!!i.displacementMap,re=!!i.emissiveMap,ie=!!i.metalnessMap,ae=!!i.roughnessMap,V=i.anisotropy>0,oe=i.clearcoat>0,H=i.diffuseRoughness>0,se=i.dispersion>0,ce=i.retroreflectivity>0,le=i.iridescence>0,U=i.sheen>0,ue=i.transmission>0,de=V&&!!i.anisotropyMap,fe=oe&&!!i.clearcoatMap,pe=oe&&!!i.clearcoatNormalMap,W=oe&&!!i.clearcoatRoughnessMap,G=H&&!!i.diffuseRoughnessMap,me=le&&!!i.iridescenceMap,he=le&&!!i.iridescenceThicknessMap,ge=U&&!!i.sheenColorMap,K=U&&!!i.sheenRoughnessMap,_e=!!i.specularMap,q=!!i.specularColorMap,J=!!i.specularIntensityMap,ve=ue&&!!i.transmissionMap,ye=ue&&!!i.thicknessMap,be=!!i.gradientMap,xe=!!i.alphaMap,Se=i.alphaTest>0,Ce=!!i.alphaHash,we=!!i.extensions,Te=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Te=e.toneMapping);let Ee=I?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,et={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Tl.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:ee,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:I,envMapMaxLod:I?Ee.length-1:null,envMapSize:I?Ee[0].width:null,aoMap:L,lightMap:ne,bumpMap:R,normalMap:z,displacementMap:B,emissiveMap:re,normalMapObjectSpace:z&&i.normalMapType===1,normalMapTangentSpace:z&&i.normalMapType===0,packedNormalMap:z&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ie,roughnessMap:ae,anisotropy:V,anisotropyMap:de,clearcoat:oe,clearcoatMap:fe,clearcoatNormalMap:pe,clearcoatRoughnessMap:W,diffuseRoughness:H,diffuseRoughnessMap:G,dispersion:se,retroreflection:ce,iridescence:le,iridescenceMap:me,iridescenceThicknessMap:he,sheen:U,sheenColorMap:ge,sheenRoughnessMap:K,specularMap:_e,specularColorMap:q,specularIntensityMap:J,transmission:ue,transmissionMap:ve,thicknessMap:ye,gradientMap:be,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:xe,alphaTest:Se,alphaHash:Ce,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:L&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:R&&p(i.bumpMap.channel),normalMapUv:z&&p(i.normalMap.channel),displacementMapUv:B&&p(i.displacementMap.channel),emissiveMapUv:re&&p(i.emissiveMap.channel),metalnessMapUv:ie&&p(i.metalnessMap.channel),roughnessMapUv:ae&&p(i.roughnessMap.channel),anisotropyMapUv:de&&p(i.anisotropyMap.channel),clearcoatMapUv:fe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:pe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:G&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:me&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:he&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:K&&p(i.sheenRoughnessMap.channel),specularMapUv:_e&&p(i.specularMap.channel),specularColorMapUv:q&&p(i.specularColorMap.channel),specularIntensityMapUv:J&&p(i.specularIntensityMap.channel),transmissionMapUv:ve&&p(i.transmissionMap.channel),thicknessMapUv:ye&&p(i.thicknessMap.channel),alphaMapUv:xe&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(z||V),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||xe),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&z===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Te,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&Tl.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:re&&i.emissiveMap.isVideoTexture===!0&&Tl.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:we&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(we&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return et.vertexUv1s=c.has(1),et.vertexUv2s=c.has(2),et.vertexUv3s=c.has(3),c.clear(),et},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=xy[t];n=_1.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new rb(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function cb(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function lb(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ub(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function db(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||lb),r.length>1&&r.sort(t||ub),i.length>1&&i.sort(t||ub)}}}function fb(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new db,e.set(t,[i])):n>=r.length?(i=new db,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function pb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Z,color:new Q};break;case`SpotLight`:n={position:new Z,direction:new Z,color:new Q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Z,color:new Q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Z,skyColor:new Q,groundColor:new Q};break;case`RectAreaLight`:n={color:new Q,position:new Z,halfWidth:new Z,halfHeight:new Z}}return e[t.id]=n,n}}}function mb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var hb=0;function gb(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function _b(e){let t=new pb,n=mb(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new Z,a=new mu,o=new mu;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(gb);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=hb++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function vb(e){let t=new _b(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function yb(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new vb(e),t.set(n,[a])):r>=i.length?(a=new vb(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var bb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Sb=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],Cb=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],wb=new mu,Tb=new Z,Eb=new Z;function e8(e,t,n){let r=new hh,i=new X,a=new X,o=new lu,s=new w1,c=new T1,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new b1({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new X},radius:{value:4}},vertexShader:bb,fragmentShader:xb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Cp;m.setAttribute(`position`,new op(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Em(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(tl(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){tl(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){tl(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new du(i.x,i.y,{format:bo,type:oo,minFilter:Ca,magFilter:Ca,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new bh(i.x,i.y,ao),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=go,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ba,d.map.depthTexture.magFilter=ba}else l.isPointLight?(d.map=new uy(i.x),d.map.depthTexture=new xh(i.x,io)):(d.map=new du(i.x,i.y),d.map.depthTexture=new bh(i.x,i.y,io)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=go,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Ca,d.map.depthTexture.magFilter=Ca):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ba,d.map.depthTexture.magFilter=ba);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Tb.setFromMatrixPosition(l.matrixWorld),e.position.copy(Tb),Eb.copy(e.position),Eb.add(Sb[t]),e.up.copy(Cb[t]),e.lookAt(Eb),e.updateMatrixWorld(),n.makeTranslation(-Tb.x,-Tb.y,-Tb.z),wb.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(wb,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new du(i.x,i.y,{format:bo,type:oo}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function t8(e,t){let n=new function(){let t=!1,n=new lu,r=null,i=new lu(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?R(e.DEPTH_TEST):z(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=al[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?R(e.STENCIL_TEST):z(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),te=new lu().fromArray(F),I=new lu().fromArray(ee);function L(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ne={};ne[e.TEXTURE_2D]=L(e.TEXTURE_2D,e.TEXTURE_2D,1),ne[e.TEXTURE_CUBE_MAP]=L(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[e.TEXTURE_2D_ARRAY]=L(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ne[e.TEXTURE_3D]=L(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),R(e.DEPTH_TEST),r.setFunc(3),ae(!1),V(1),R(e.CULL_FACE),ie(0);function R(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function z(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let B={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};B[103]=e.MIN,B[104]=e.MAX;let re={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ie(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(z(e.BLEND),p=!1);else if(p===!1&&(R(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:nl(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:nl(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:nl(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:nl(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(B[n],B[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(re[r],re[i],re[o],re[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ae(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function V(t){t===0?z(e.CULL_FACE):(R(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function oe(t,n,i){t?(R(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):z(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:R,disable:z,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ie,setMaterial:function(t,a){t.side===2?z(e.CULL_FACE):R(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ae(o),t.blending===1&&t.transparent===!1?ie(0):ie(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),oe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?R(e.SAMPLE_ALPHA_TO_COVERAGE):z(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ae,setCullFace:V,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:oe,setScissorTest:function(t){t?R(e.SCISSOR_TEST):z(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ne[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){nl(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){nl(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){nl(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){nl(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){nl(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){nl(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){nl(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){nl(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){nl(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){nl(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function n8(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new X,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Cc(`canvas`)}function v(e,t,n){let r=1,i=de(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),tl(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&tl(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];tl(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||tl(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?hc:Tl.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,tl(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ee(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)tl(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)tl(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ie(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ae(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let I={[_a]:e.REPEAT,[va]:e.CLAMP_TO_EDGE,[ya]:e.MIRRORED_REPEAT},L={[ba]:e.NEAREST,[xa]:e.NEAREST_MIPMAP_NEAREST,[Sa]:e.NEAREST_MIPMAP_LINEAR,[Ca]:e.LINEAR,[wa]:e.LINEAR_MIPMAP_NEAREST,[Ta]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function R(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&rl(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=ba,s=s!==1003&&s!==1006&&a.mipmaps.length>0?xa:ba),e.texParameteri(n,e.TEXTURE_WRAP_S,I[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,I[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,I[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,L[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,L[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function z(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function B(e,t,n){return Math.floor(Math.floor(e/n)/t)}function re(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=B(n.start,r.width,4),c=B(t.start,r.width,4);n.start<=i+1&&a===c&&B(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ie(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=z(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Tl.getPrimaries(Tl.workingColorSpace),r=o.colorSpace===``?null:Tl.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=ue(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);R(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===_o,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&re(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=ay(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else tl(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?tl(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=ay(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=de(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=de(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ae(t,o,s){if(o.image.length!==6)return;let c=z(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Tl.getPrimaries(Tl.workingColorSpace),r=o.colorSpace===``?null:Tl.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ue(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(R(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===_o,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?tl(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=de(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function V(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),U(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,le(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function oe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;U(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);U(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function H(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):ee(i.depthTexture,0);let u=c.__webglTexture,d=le(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)U(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)U(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)H(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?H(i.__webglFramebuffer[0],t,0):H(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),oe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),oe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ce=[];function le(e){return Math.min(i.maxSamples,e.samples)}function U(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ue(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Tl.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&tl(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):nl(`WebGLTextures: Unsupported texture color space:`,n)),t}function de(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&tl(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=ee,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ie(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ie(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&V(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&se(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&U(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=le(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),oe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),R(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)V(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else V(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),R(c,a),V(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),R(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)V(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else V(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&se(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(U(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ce.length=0,ce.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ce.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ce))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=V,this.useMultisampledRTT=U,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function r8(e,t){return{convert:function(n,r=``){let i,a=Tl.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var i8=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a8=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,o8=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new b1({vertexShader:i8,fragmentShader:a8,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Em(new d1(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},s8=class extends ol{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new o8,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new X,C=null,w=null,T=new av;T.viewport=new lu;let E=new av;E.viewport=new lu;let D=[T,E],O=new _v,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new yd,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new yd,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new yd,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&tl(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&tl(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?_o:go,a=_.stencil?lo:io);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new du(d.textureWidth,d.textureHeight,{format:ho,type:Ea,depthTexture:new bh(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new du(f.framebufferWidth,f.framebufferHeight,{format:ho,type:Ea,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ll*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ee=null,te=new sy;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new av,o.layers.enable(n),o.viewport=new lu,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Sh,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ee&&ee(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ee=e},this.dispose=function(){}}},c8=new mu,l8=new xl;l8.set(-1,0,0,0,1,0,0,0,1);function u8(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(c8.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(l8),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,g1(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function d8(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?tl(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):tl(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var f8=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),p8=null;function m8(){return p8===null&&(p8=new nh(f8,16,16,bo,oo),p8.name=`DFG_LUT`,p8.minFilter=Ca,p8.magFilter=Ca,p8.wrapS=va,p8.wrapT=va,p8.generateMipmaps=!1,p8.needsUpdate=!0),p8}var h8=class{constructor(e={}){let{canvas:t=wc(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ea}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([So,xo,yo]),g=new Set([Ea,io,no,lo,so,co]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=pc;let j=0,M=0,N=null,P=-1,F=null,ee=new lu,te=new lu,I=null,L=new Q(0),ne=0,R=t.width,z=t.height,B=1,re=null,ie=null,ae=new lu(0,0,R,z),V=new lu(0,0,R,z),oe=!1,H=new hh,se=new _h,ce=!1,le=!1,U=new mu,ue=new Z,de=new lu,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function W(){return N===null?B:1}let G=n;function me(e,n){return t.getContext(e,n)}let he,ge,K,_e,q,J,ve,ye,be,xe,Se,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ut,!1),t.addEventListener(`webglcontextrestored`,dt,!1),t.addEventListener(`webglcontextcreationerror`,ft,!1),G===null){let t=`webgl2`;if((G=me(t,e))===null)throw me(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ct()}catch(e){throw t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),nl(`WebGLRenderer: `+e.message),e}function ct(){he=new g2(G),he.init(),at=new r8(G,he),ge=new t2(G,he,e,at),K=new t8(G,he),ge.reversedDepthBuffer&&d&&K.buffers.depth.setReversed(!0),O=G.createFramebuffer(),k=G.createFramebuffer(),A=G.createFramebuffer(),_e=new y2(G),q=new cb,J=new n8(G,he,K,q,ge,at,_e),ve=new h2(T),ye=new cy(G),ot=new Ey(G,ye),be=new _2(G,ye,_e,ot),xe=new x2(G,be,ye,ot,_e),nt=new b2(G,ge,J),Ee=new n2(q),Se=new sb(T,ve,he,ge,ot,Ee),Ce=new u8(T,q),we=new fb,Te=new yb(he),tt=new Ty(T,ve,K,xe,p,s),et=new e8(T,xe,ge),st=new d8(G,_e,ge,K),rt=new e2(G,he,_e),it=new v2(G,he,_e),_e.programs=Se.programs,T.capabilities=ge,T.extensions=he,T.properties=q,T.renderLists=we,T.shadowMap=et,T.state=K,T.info=_e}m!==1009&&(w=new C2(m,t.width,t.height,o,r,i));let lt=new s8(T,G);this.xr=lt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let e=he.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=he.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(e){e!==void 0&&e!==B&&(B=e,this.setSize(R,z,!1))},this.getSize=function(e){return e.set(R,z)},this.setSize=function(e,n,r=!0){lt.isPresenting?tl(`WebGLRenderer: Can't change size while VR device is presenting.`):(R=e,z=n,t.width=Math.floor(e*B),t.height=Math.floor(n*B),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(R*B,z*B).floor()},this.setDrawingBufferSize=function(e,n,r){R=e,z=n,B=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)nl(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){tl(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ee)},this.getViewport=function(e){return e.copy(ae)},this.setViewport=function(e,t,n,r){e.isVector4?ae.set(e.x,e.y,e.z,e.w):ae.set(e,t,n,r),K.viewport(ee.copy(ae).multiplyScalar(W()).round())},this.getScissor=function(e){return e.copy(V)},this.setScissor=function(e,t,n,r){e.isVector4?V.set(e.x,e.y,e.z,e.w):V.set(e,t,n,r),K.scissor(te.copy(V).multiplyScalar(W()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(e){K.setScissorTest(oe=e)},this.setOpaqueSort=function(e){re=e},this.setTransparentSort=function(e){ie=e},this.getClearColor=function(e){return e.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=tt.getClearColor(),r=tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,G.clearBufferuiv(G.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,G.clearBufferiv(G.COLOR,0,v))}else r|=G.COLOR_BUFFER_BIT}t&&(r|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&G.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),w!==null&&w.dispose(),tt.dispose(),we.dispose(),Te.dispose(),J.dispose(),q.dispose(),ve.dispose(),xe.dispose(),be.dispose(),ot.dispose(),st.dispose(),Se.dispose(),lt.dispose(),lt.removeEventListener(`sessionstart`,ht),lt.removeEventListener(`sessionend`,gt),_t.stop()};function ut(e){e.preventDefault(),Ec(`WebGLRenderer: Context Lost.`),E=!0}function dt(){Ec(`WebGLRenderer: Context Restored.`),E=!1;let e=_e.autoReset,t=et.enabled,n=et.autoUpdate,r=et.needsUpdate,i=et.type;ct(),_e.autoReset=e,et.enabled=t,et.autoUpdate=n,et.needsUpdate=r,et.type=i}function ft(e){nl(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Y(e){let t=e.target;t.removeEventListener(`dispose`,Y),function(e){(function(e){let t=q.get(e).programs;t!==void 0&&(t.forEach(function(e){Se.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Se.releaseShaderCache(e)})(e),q.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=fe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=tn(e,t,n,r,i);K.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=be.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ot.setup(i,r,s,n,c);let h,g=rt;if(c!==null&&(h=ye.get(c),(g=it).setIndex(h)),i.isMesh)r.wireframe===!0?(K.setLineWidth(r.wireframeLinewidth*W()),g.setMode(G.LINES)):g.setMode(G.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),K.setLineWidth(e*W()),i.isLineSegments?g.setMode(G.LINES):i.isLineLoop?g.setMode(G.LINE_LOOP):g.setMode(G.LINE_STRIP)}else i.isPoints?g.setMode(G.POINTS):i.isSprite&&g.setMode(G.TRIANGLES);if(i.isBatchedMesh){if(he.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ye.get(c).bytesPerElement:1,o=q.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(G,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ce===!0&&Ee.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wt(e,t,r),e.side=0,e.needsUpdate=!0,wt(e,t,r),e.side=2):wt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Te.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),le=this.localClippingEnabled,(ce=Ee.init(this.clippingPlanes,le))===!0&&Ee.setGlobalState(this.clippingPlanes,t),D!==null&&et.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=q.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}he.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mt=null;function ht(){_t.stop()}function gt(){_t.start()}let _t=new sy;_t.setAnimationLoop(function(e){mt&&mt(e)}),typeof self<`u`&&_t.setContext(self),this.setAnimationLoop=function(e){mt=e,lt.setAnimationLoop(e),e===null?_t.stop():_t.start()},lt.addEventListener(`sessionstart`,ht),lt.addEventListener(`sessionend`,gt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){nl(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=lt.enabled===!0&&lt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(t),t=lt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Te.get(e,C.length),x.init(t),x.state.textureUnits=J.getTextureUnits(),C.push(x),U.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?se.setFromArrayCamera(t):H.setFromProjectionMatrix(U,bc,t.reversedDepth),le=this.localClippingEnabled,ce=Ee.init(this.clippingPlanes,le),b=we.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&vt(e,t,-1/0,T.sortObjects)}vt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(re,ie),(pe=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1)&&tt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ce===!0&&Ee.beginShadows();let i=x.state.shadowsArray;if(et.render(i,e,t),ce===!0&&Ee.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bt(n,r,e,i[t]);pe&&tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yt(b,e,n,n.viewport)}}else r.length>0&&bt(n,r,e,t),pe&&tt.render(e),yt(b,e,t)}N!==null&&M===0&&(J.updateMultisampleRenderTarget(N),J.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ot.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],J.setTextureUnits(x.state.textureUnits),ce===!0&&Ee.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function vt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?se:H;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&de.setFromMatrixPosition(e.matrixWorld).applyMatrix4(U);let i=xe.update(e),a=e.material;a.visible&&b.push(e,i,a,n,de.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?se:H;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=xe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),de.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),de.copy(e.boundingSphere.center)),de.applyMatrix4(e.matrixWorld).applyMatrix4(U)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,de.z,s,t)}}else a.visible&&b.push(e,i,a,n,de.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vt(i[e],t,n,r)}function yt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ce===!0&&Ee.setGlobalState(T.clippingPlanes,n),r&&K.viewport(ee.copy(r)),i.length>0&&xt(i,t,n),a.length>0&&xt(a,t,n),o.length>0&&xt(o,t,n),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function bt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=he.has(`EXT_color_buffer_half_float`)||he.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new du(1,1,{generateMipmaps:!0,type:e?oo:Ea,minFilter:Ta,samples:Math.max(4,ge.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tl.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ee;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(L),(ne=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),pe&&tt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ce===!0&&Ee.setGlobalState(T.clippingPlanes,r),xt(e,n,r),J.updateMultisampleRenderTarget(a),J.updateRenderTargetMipmap(a),he.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,St(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(J.updateMultisampleRenderTarget(a),J.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(L,ne),d!==void 0&&(r.viewport=d),T.toneMapping=u}function xt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&St(o,t,n,s,l,c)}}function St(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Ct(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wt(e,t,n){t.isScene!==!0&&(t=fe);let r=q.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Se.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Se.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ve.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Y),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return en(e,s),d}else s.uniforms=Se.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Se.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ee.uniform),en(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ct(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tt(e,t,n,r,i){let a=q.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Et(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=a6.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function en(e,t){let n=q.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function tn(e,t,n,r,i){t.isScene!==!0&&(t=fe),J.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Tl.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ve.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=q.get(r),b=x.state.lights;if(ce===!0&&(le===!0||e!==F)){let t=e===F&&r.id===P;Ee.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ee.numPlanes||v.numIntersection!==Ee.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ct(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?Tt(r,t,i,s,h):wt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(K.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){K.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(G,`projectionMatrix`,e.projectionMatrix),A.setValue(G,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(G,ue.setFromMatrixPosition(e.matrixWorld)),ge.logarithmicDepthBuffer&&A.setValue(G,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(G,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(G,`sunShadowMap`,b.state.sunShadowMap,J),b.state.directionalShadowMap.length>0&&A.setValue(G,`directionalShadowMap`,b.state.directionalShadowMap,J),b.state.spotShadowMap.length>0&&A.setValue(G,`spotShadowMap`,b.state.spotShadowMap,J),b.state.pointShadowMap.length>0&&A.setValue(G,`pointShadowMap`,b.state.pointShadowMap,J)),i.isSkinnedMesh){A.setOptional(G,i,`bindMatrix`),A.setOptional(G,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(G,`boneTexture`,e.boneTexture,J))}i.isBatchedMesh&&(A.setOptional(G,i,`batchingTexture`),A.setValue(G,`batchingTexture`,i._matricesTexture,J),A.setOptional(G,i,`batchingIdTexture`),A.setValue(G,`batchingIdTexture`,i._indirectTexture,J),A.setOptional(G,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(G,`batchingColorTexture`,i._colorsTexture,J));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&nt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(G,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=m8()),O){if(A.setValue(G,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&nn(j,k),a&&r.fog===!0&&Ce.refreshFogUniforms(j,a),Ce.refreshMaterialUniforms(j,r,B,z,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}a6.upload(G,Et(v),j,J)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(a6.upload(G,Et(v),j,J),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(G,`center`,i.center),A.setValue(G,`modelViewMatrix`,i.modelViewMatrix),A.setValue(G,`normalMatrix`,i.normalMatrix),A.setValue(G,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];st.update(n,w),st.bind(n,w)}}return w}function nn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=q.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),q.get(e.texture).__webglTexture=t,q.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=q.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=q.get(e);if(o.__useDefaultFramebuffer!==void 0){K.bindFramebuffer(G.FRAMEBUFFER,o.__webglFramebuffer),ee.copy(e.viewport),te.copy(e.scissor),I=e.scissorTest,K.viewport(ee),K.scissor(te),K.setScissorTest(I),P=-1;return}if(o.__webglFramebuffer===void 0)J.setupRenderTarget(e);else if(o.__hasExternalTextures)J.rebindTextures(e,q.get(e.texture).__webglTexture,q.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&q.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);J.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=q.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&J.useMultisampledRTT(e)===!1?q.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ee.copy(e.viewport),te.copy(e.scissor),I=e.scissorTest}else ee.copy(ae).multiplyScalar(B).round(),te.copy(V).multiplyScalar(B).round(),I=oe;if(n!==0&&(r=O),K.bindFramebuffer(G.FRAMEBUFFER,r)&&K.drawBuffers(e,r),K.viewport(ee),K.scissor(te),K.setScissorTest(I),i){let r=q.get(e.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=q.get(e.textures[t]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=q.get(e.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,t.__webglTexture,n)}P=-1};function rn(e){let t=q.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ge.textureFormatReadable(e.format),t.__typeReadable=ge.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){nl(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=q.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=K.getBoundFramebuffer(G.READ_FRAMEBUFFER);K.bindFramebuffer(G.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+s);let u=rn(o);if(u.__formatReadable===!1){nl(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){nl(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&G.readPixels(t,n,r,i,at.convert(c),at.convert(l),a)}finally{K.bindFramebuffer(G.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=q.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=K.getBoundFramebuffer(G.READ_FRAMEBUFFER);K.bindFramebuffer(G.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+s);let f=rn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,p),G.bufferData(G.PIXEL_PACK_BUFFER,a.byteLength,G.STREAM_READ),G.readPixels(t,n,r,i,at.convert(u),at.convert(d),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),K.bindFramebuffer(G.READ_FRAMEBUFFER,o);let m=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await il(G,m,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,p),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,a),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(p),G.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;J.setTexture2D(e,0),K.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,n,0,0,o,s,i,a),K.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=at.convert(t.format),_=at.convert(t.type),v;t.isData3DTexture?(J.setTexture3D(t,0),v=G.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(J.setTexture2DArray(t,0),v=G.TEXTURE_2D_ARRAY):(J.setTexture2D(t,0),v=G.TEXTURE_2D),K.activeTexture(G.TEXTURE0),K.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,t.flipY),K.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),K.pixelStorei(G.UNPACK_ALIGNMENT,t.unpackAlignment);let y=K.getParameter(G.UNPACK_ROW_LENGTH),b=K.getParameter(G.UNPACK_IMAGE_HEIGHT),x=K.getParameter(G.UNPACK_SKIP_PIXELS),S=K.getParameter(G.UNPACK_SKIP_ROWS),C=K.getParameter(G.UNPACK_SKIP_IMAGES);K.pixelStorei(G.UNPACK_ROW_LENGTH,h.width),K.pixelStorei(G.UNPACK_IMAGE_HEIGHT,h.height),K.pixelStorei(G.UNPACK_SKIP_PIXELS,l),K.pixelStorei(G.UNPACK_SKIP_ROWS,u),K.pixelStorei(G.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=q.get(e),r=q.get(t),h=q.get(n.__renderTarget),g=q.get(r.__renderTarget);K.bindFramebuffer(G.READ_FRAMEBUFFER,h.__webglFramebuffer),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,q.get(e).__webglTexture,i,d+n),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,q.get(t).__webglTexture,a,m+n)),G.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,G.DEPTH_BUFFER_BIT,G.NEAREST);K.bindFramebuffer(G.READ_FRAMEBUFFER,null),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||q.has(e)){let n=q.get(e),r=q.get(t);K.bindFramebuffer(G.READ_FRAMEBUFFER,k),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,n.__webglTexture,i),T?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,r.__webglTexture,a),i===0?T?G.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):G.copyTexSubImage2D(v,a,f,p,l,u,o,s):G.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,G.COLOR_BUFFER_BIT,G.NEAREST);K.bindFramebuffer(G.READ_FRAMEBUFFER,null),K.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?G.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?G.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):G.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):G.texSubImage2D(G.TEXTURE_2D,a,f,p,o,s,g,_,h);K.pixelStorei(G.UNPACK_ROW_LENGTH,y),K.pixelStorei(G.UNPACK_IMAGE_HEIGHT,b),K.pixelStorei(G.UNPACK_SKIP_PIXELS,x),K.pixelStorei(G.UNPACK_SKIP_ROWS,S),K.pixelStorei(G.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&G.generateMipmap(v),K.unbindTexture()},this.initRenderTarget=function(e){q.get(e).__webglFramebuffer===void 0&&J.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?J.setTextureCube(e,0):e.isData3DTexture?J.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?J.setTexture2DArray(e,0):J.setTexture2D(e,0),K.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,K.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return bc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tl._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tl._getUnpackColorSpace()}},g8=typeof location<`u`&&(new URLSearchParams(location.search).has(`ladeni`)||location.hash===`#pixel`),_8=`tybor.start`,v8=`Vlastní místo`,y8={n:`Mariánský most`,x:-6,z:59},b8=e=>Number.isFinite(e.x)&&Number.isFinite(e.z)&&e.x>d.x0&&e.x<d.x1&&e.z>d.z0&&e.z<d.z1,x8=[y8,...(u.places??[]).map(e=>({n:e.n,x:e.p[0],z:e.p[1]})).filter(b8).sort((e,t)=>e.x-t.x)];function S8(){if(!g8)return y8;try{let e=JSON.parse(localStorage.getItem(_8)??`null`);if(e){let t=x8.find(t=>t.n===e.n);if(t)return t;if(e.n===v8&&b8(e))return{n:v8,x:e.x,z:e.z,yaw:Number.isFinite(e.yaw)?e.yaw:void 0}}}catch{}return y8}function C8(e,t){e.toRoad(t.x,t.z),t.yaw!==void 0&&Math.cos(t.yaw-e.yaw)<0&&e.turn()}var w8=class extends Td{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new Ch;e.deleteAttribute(`uv`);let t=new S1({side:1}),n=new S1,r=new lv(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new Em(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new dh(e,n,6),o=new gd;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new Em(e,T8(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new Em(e,T8(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new Em(e,T8(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new Em(e,T8(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Em(e,T8(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Em(e,T8(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function T8(e){return new C1({color:0,emissive:0xffffff,emissiveIntensity:e})}function E8(){let e=document.createElement(`div`),t=document.createElement(`div`),n=document.createElement(`div`),r=new Z;e.id=`znacka`,t.id=`pokyn`,n.id=`ja`,n.hidden=!0,e.hidden=t.hidden=!0,t.setAttribute(`role`,`status`),e.innerHTML=`<svg viewBox="0 0 34 42" aria-hidden="true"><path class="kapka" d="M17 40 8.4 29.6A14.5 14.5 0 1 1 25.6 29.6Z"/><path class="auto" d="M9.5 21.5V17l2.2-5.2h10.6l2.2 5.2v4.5ZM9.5 17h15M11 21.5V24M23 21.5V24"/></svg><span></span>`;let i=e.querySelector(`span`);document.body.append(n,e,t);let a=``,o=0,s=``;return{rekni(e){a=e,o=performance.now()+2600},kresli(c,l,u,d,f,p,m,h){n.hidden=!h,h&&(r.set(h.x,h.y+1.9,h.z).project(c),n.style.transform=`translate(${((r.x+1)/2*p).toFixed(1)}px,${((1-r.y)/2*m).toFixed(1)}px) translate(-50%,-50%)`);let g=performance.now()<o?a:f?`Nastoupit`:``;if(g!==s&&(s=g,t.hidden=!g,t.textContent=``,g)){if(g===`Nastoupit`){let e=document.createElement(`kbd`);e.textContent=`E`,t.append(e,` `)}t.append(g)}if(e.hidden=!d,!d)return;let _=d.x-u.x,v=d.z-u.z,y=Math.hypot(_,v);r.set(d.x,d.y+2.7,d.z).project(c);let b=(r.x+1)/2*p,x=(1-r.y)/2*m,S=r.z>1||b<30||b>p-30||x<60||x>m-80;if(S){let e=_*Math.cos(l)-v*Math.sin(l),t=_*Math.sin(l)+v*Math.cos(l),n=Math.min((p/2-30)/Math.max(1e-6,Math.abs(e)),(m-60-80)/2/Math.max(1e-6,Math.abs(t)));b=p/2+e*n,x=(m+60-80)/2+t*n}e.classList.toggle(`venku`,S);let C=S&&y>15?y<1e3?Math.round(y/10)*10+` m`:(y/1e3).toFixed(1).replace(`.`,`,`)+` km`:``;i.textContent!==C&&(i.textContent=C),e.style.transform=`translate(${b.toFixed(1)}px,${x.toFixed(1)}px) translate(-50%,-100%)`}}}var ex=typeof location<`u`&&!new URLSearchParams(location.search).has(`puvodni`)&&location.hash!==`#pixel`,tx={zone:`#b1a9a0`,grass:`#8d9c55`,meadow:`#a5a862`,forest:`#74864c`,asphalt:`#a59d94`,slab:`#d6ccba`,yard:`#c6baa6`,gravel:`#ab9f91`,line:`#e9e2d3`,plaster:[`#d8b48e`,`#c78a68`,`#b06d56`,`#dccdb1`,`#a88a84`,`#8d95a9`,`#cfa678`,`#bcb2a6`],tile:[`#b85a40`,`#a44a3a`,`#c56c49`,`#8e4741`],slate:[`#5b6980`,`#6a6e87`,`#7c5957`],leaf:[`#9aa84f`,`#8a9c4a`,`#7a8f48`,`#a9b25a`,`#6e8646`,`#93a354`,`#839a50`,`#e3b347`,`#7f9450`,`#9dab58`,`#b3b660`,`#8b9e4c`],bloom:[`#e8b84a`,`#c8513f`,`#efe6d2`,`#c8623f`,`#c98a90`,`#8a7fb0`]};function nx(e,t,n,r){let i=document.createElement(`canvas`);i.width=i.height=512;let a=i.getContext(`2d`),o=512/(n+2),s=e-1,c=t-1;a.fillStyle=`#000`,a.fillRect(0,0,512,512),a.setTransform(o,0,0,o,-s*o,-c*o),a.lineJoin=`round`;let l=(e,t)=>{let r=M(e,t);return r[2]>s&&r[0]<s+n+2&&r[3]>c&&r[1]<c+n+2},d=e=>{a.beginPath(),e.forEach((e,t)=>t?a.lineTo(e[0],e[1]):a.moveTo(e[0],e[1]))};a.fillStyle=`#f00`;for(let e of u.areas)[`industrial`,`commercial`,`construction`,`garages`,`deska`].includes(e.k)&&l(e.p,1)&&(d(e.p),a.closePath(),a.fill());a.strokeStyle=`#000`;for(let e of u.roads)![`service`,`footway`,`path`,`track`].includes(e.k)&&l(e.p,9)&&(d(e.p),a.lineWidth=H(e)+4,a.stroke());a.globalCompositeOperation=`lighter`,a.lineCap=`round`;for(let e of[!0,!1]){a.strokeStyle=e?`#0f0`:`#00f`;for(let t of u.roads)!t.b&&!t.tn&&V.includes(t.k)===e&&![`footway`,`path`,`track`,`cycleway`,`steps`,`pedestrian`].includes(t.k)&&l(t.p,9)&&(d(t.p),a.lineWidth=H(t)+(e?.8:0),a.stroke())}let f=new yh(i);return r.addEventListener(`dispose`,()=>f.dispose()),f}function rx(e,t,n,r,i,a){let o=C(e),s=[],c=[],l=[];for(let e=0;e<t;e++){let u=1-2*(e+.5)/t,d=e*2.4+o()*.8,f=Math.sqrt(1-u*u),p=new l1(a*(.75+o()*.55),1).toNonIndexed(),m=p.attributes.position,h=p.attributes.normal,g=.9+o()*.18;for(let t=0;t<m.count;t++){let a=1+Math.sin(m.getX(t)*23+m.getY(t)*17+e)*.06;s.push(m.getX(t)*a+Math.cos(d)*f*n,m.getY(t)*a*.85+i+u*r,m.getZ(t)*a+Math.sin(d)*f*n),l.push(h.getX(t),h.getY(t),h.getZ(t));let o=g*(.86+.18*(u*.5+.5));c.push(o,o,o)}}let u=new Cp;return u.setAttribute(`position`,new lp(s,3)),u.setAttribute(`normal`,new lp(l,3)),u.setAttribute(`color`,new lp(c,3)),u}var ix=`
  // 1 = zpevněná plocha, 0 = zeleň
  float inkT(vec3 c){ float mx=max(c.r,max(c.g,c.b)), mn=min(c.r,min(c.g,c.b)); return smoothstep(.52,.40,(mx-mn)/max(mx,.01))*step(c.g,c.r*1.06); }
  float inkV(vec2 g,float m,float hrana,out vec2 id){ vec2 e=g/m,i=floor(e),f=e-i,mr=vec2(0.),mo=vec2(0.); float d=9.; for(int a=-1;a<=1;a++) for(int b=-1;b<=1;b++){ vec2 o=vec2(a,b),k=i+o,h=o+.08+.84*vec2(h21(k),h21(k+31.))-f; float l=dot(h,h); if(l<d){ d=l; mr=h; mo=o; } }
    id=i+mo; if(hrana<=0.) return 9.; d=9.; for(int a=-2;a<=2;a++) for(int b=-2;b<=2;b++){ vec2 o=mo+vec2(a,b),k=i+o,h=o+.08+.84*vec2(h21(k),h21(k+31.))-f; vec2 v=h-mr; if(dot(v,v)>1e-4) d=min(d,dot(.5*(mr+h),normalize(v))); } return d*m; }`,ax=`
  float inkA=1.;
  if(uInk>.5){ vec3 al=diffuseColor.rgb; vec3 iN=normalize((vec4(normal,0.)*viewMatrix).xyz); vec2 g=vWP.xz; float fw=max(fwidth(g.x)+fwidth(g.y),.001), car=0., zem=0.;
    float li=dot(reflectedLight.directDiffuse,vec3(1.))/max(dot(al,vec3(1.)),.02)+(vn(g*1.1+vWP.y*1.7)-.5)*.10;
    li/=mix(1.,.145,uGloom); // za sychrava je slunce slabší, odstíny zůstávají
    #ifdef K_WATER
      { float s=texture2D(shoreT,toT(g)).r+(vn(g*.18)-.5)*3.; al=mix(vec3(.050,.330,.390),vec3(.028,.235,.315),smoothstep(5.,7.,s)); al=mix(al,vec3(.020,.180,.262),smoothstep(17.,20.,s+(vn(g*.06)-.5)*9.));
        float v=vn(g*vec2(.16,.62)+uTime*.05)*.65+vn(g*vec2(.5,1.9))*.35; al=mix(al,al*1.22+.006,smoothstep(.76,.775,v)*.5); al=mix(al,vec3(.42,.55,.52),smoothstep(.9,.5,s)*.6); li=dot(reflectedLight.directDiffuse,vec3(1.))/max(dot(diffuseColor.rgb,vec3(1.)),.02)/mix(1.,.145,uGloom); }
    #endif
    #if defined(K_GROUND)||defined(K_DECK)
      { float mx=max(al.r,max(al.g,al.b)), mn=min(al.r,min(al.g,al.b)), tvrd=smoothstep(.50,.38,(mx-mn)/max(mx,.01))*step(al.g,al.r*1.06)*smoothstep(.55,.75,iN.y);
        vec2 id=vec2(0.),id2; float w=max(.020,fw*.33),pr=0.,are=0.,jm=smoothstep(.80,.83,vn(g*.12+19.));
        #if defined(K_GROUND)&&defined(USE_EMISSIVEMAP)
          are=smoothstep(.35,.65,texture2D(emissiveMap,vEmissiveMapUv).r); // výrazné praskliny jen v průmyslových areálech
        #endif
        if(tvrd>0.){ vec2 wo=(vec2(vn(g*.9),vn(g*.9+40.))-.5)*.55; float hr=inkV(g+wo,8.5,are,id);
          pr=are*.52*(1.-smoothstep(w*.55,w*1.35,hr))*(.55+.45*smoothstep(.35,.6,vn(g*.45+3.)))*smoothstep(.36,.46,vn(g*.07+7.));
          if(jm>0.) pr=max(pr,(1.-smoothstep(w*.6,w*1.4,inkV(g+wo*.6,1.5,1.,id2)))*jm*.6); }
        al*=mix(vec3(1.),vec3(1.08,1.05,1.)*mix(vec3(.84,.83,.88),vec3(1.10,1.08,1.02),h21(id+3.)),tvrd); car=pr*tvrd*.8;
        #if defined(K_GROUND)&&defined(USE_MAP)
          zem=inkT(textureLod(map,vMapUv,1.).rgb)>.5?40.:16.;
        #endif
        float tr=(1.-tvrd)*smoothstep(.5,.75,iN.y); al*=mix(1.,mix(.86,1.08,smoothstep(.50,.53,vn(g*.16)*.7+vn(g*.7)*.3)),tr);
        vec2 t=g/1.7, ti=floor(t), tf=t-ti-.5-(vec2(h21(ti),h21(ti+9.))-.5)*.5; float st=step(.72,h21(ti+17.))*step(.45,vn(g*.09)); car=max(car,tr*st*.55*max((1.-smoothstep(.02,.05,abs(tf.x-tf.y*.35)))*step(abs(tf.y),.13),(1.-smoothstep(.02,.05,abs(tf.x+tf.y*.5+.05)))*step(abs(tf.y),.10))); }
    #endif
    #if (defined(K_WALL)||defined(K_OBJ)||defined(K_ROCK))&&!defined(K_JEMNE)
      if(abs(iN.y)<.4){ vec2 tn2=normalize(vec2(-iN.z,iN.x)+1e-4); vec2 b=vec2(dot(g,tn2),vWP.y)/vec2(1.05,.38); float ro=floor(b.y); b.x+=.5*mod(ro,2.); vec2 bi=floor(b), bf=b-bi; float je=step(.60,vn(bi*vec2(.33,.21)+31.))*step(.30,h21(bi)); vec2 bd=min(bf,1.-bf)*vec2(1.05,.38); float bw=max(.025,fw*.35);
        float sv=smoothstep(.10,.20,dot(al,vec3(.33))); al*=1.-je*.12*sv*h21(bi+5.); car=je*(1.-smoothstep(bw,bw*1.8,min(bd.x,bd.y)))*.42*sv; }
    #endif
    #if defined(K_GROUND)||defined(K_DECK)
      if(uGloom>0.){ float mk=smoothstep(.55,.30,(max(al.r,max(al.g,al.b))-min(al.r,min(al.g,al.b)))/max(max(al.r,al.g),.01))*step(al.g,al.r*1.06)*smoothstep(.8,.95,iN.y)*uGloom; // mokrá zem a louže, ploše a bez zrcadlení
        float lz=vn(g*.20)*.7+vn(g*.8)*.3; al*=1.-.22*mk; al=mix(al,vec3(.30,.35,.40),mk*(.45*step(.66,lz)+.25*step(.70,lz))); }
    #endif
    float ku=smoothstep(.15,.19,li), kv=smoothstep(.60,.66,li); float gr=dot(al,vec3(.3,.59,.11));
    #if !defined(K_WATER)
      al=mix(vec3(gr),al,.92);
      if(al.g>al.r*1.5&&al.g>al.b*1.25) al=mix(al,vec3(al.g*.82,al.g,al.g*.42),.6);
    #endif
    vec3 st=vec3(.36,.29,.45);
    #ifdef K_LEAF
      st=vec3(.52,.48,.50);
    #endif
    outgoingLight=al*mix(st,mix(vec3(.86,.75,.74),vec3(1.34,1.23,1.06),kv),ku);
    if(uGloom>0.) outgoingLight=mix(outgoingLight,mix(vec3(dot(al,vec3(.3,.59,.11))),al,.72)*mix(vec3(.40,.42,.50),mix(vec3(.58,.60,.66),vec3(.72,.74,.78),kv),ku),uGloom); outgoingLight=mix(outgoingLight,vec3(.045,.028,.04),car); inkA=clamp(dot(al,vec3(.33)),0.,.95);
    #ifdef K_TILE
      inkA=mix(inkA,.7,uSnow*step(.44,iN.y)); // pod sněhem nejsou obrysy tašek
    #endif
    #if defined(K_LEAF)||defined(K_JEMNE)
      inkA+=2.; // stromy a vozidla mají jemnější obrys
    #endif
    #if defined(K_DECK)||defined(K_ZEM)
      zem=40.; // mostovka se kreslí jako silnice na zemi, přechod mezi nimi pak nemá čáru
    #endif
    inkA+=zem; // zeleň 16, zpevněná zem 40: jejich hranici obtáhne závěrečný průchod stejně jako stromy
  }`,ox=`uniform sampler2D c,a; uniform vec2 tn; uniform float foc,uGloom,uSnow;
  float n2(vec2 p){ return sin(p.x*1.7+sin(p.y*1.3)*1.9)*sin(p.y*1.9+sin(p.x*1.1)*1.7); }
  // druh plochy v průhlednosti: věci 0, stromy a vozidla 2, zeleň 16, zpevněná zem 40; čísla jsou volená tak, aby šla poznat i smíchaná na hraně
  bool jem(float a){ return (a>1.&&a<3.1)||(a>8.97&&a<10.)||(a>20.97&&a<22.); }
  float druh(float a){ return a>=39.9?2.:a>=15.9&&a<17.1?1.:0.; }
  float jas(float a){ return a>=39.9?a-40.:a>=15.9&&a<17.1?a-16.:a>1.?a-2.:a; }
  void main(){ vec2 px=1./s; float R=max(1.,floor(s.y/1500.+.5)); vec2 u=uv0+vec2(n2(uv0*s/R/26.),n2(uv0*s/R/26.+9.))*px*R*.9; u=(floor(u*s)+.5)*px; float q=texture2D(d,u).r, z=nf.x*nf.y/(nf.y-q*(nf.y-nf.x)), kz=z*z*(nf.y-nf.x)/(nf.y*nf.x), fp=z*2.*tn.y/s.y*R, e=0., ce=0., zs=druh(texture2D(c,u).a), qn=q, sn=texture2D(c,u).a, tr=0.; vec3 kg=vec3(0.);
    for(int i=0;i<4;i++){ vec2 o=(i==0?vec2(1,0):i==1?vec2(0,1):i==2?vec2(1,1):vec2(1,-1))*px*R; float q1=texture2D(d,u+o).r,q2=texture2D(d,u-o).r; float p=texture2D(c,u+o).a,m=texture2D(c,u-o).a; e=max(e,abs(q1+q2-2.*q)*kz/fp*(druh(p)*druh(m)*zs>0.?.12:1.)); /* zlomy terénu obrys nemají, jen horizont kopce */ if(q1<qn){ qn=q1; sn=p; } if(q2<qn){ qn=q2; sn=m; } float dp=druh(p),dm=druh(m); if(dp*dm==2.){ tr=1.; kg=texture2D(c,dp==1.?u+o:u-o).rgb; } p=clamp(jas(p),0.,1.); m=clamp(jas(m),0.,1.); if(dp*dm==0.) ce=max(ce,abs(p-m)/(p+m+.05)); }
    float da0=1.-exp(-max(0.,z-foc*1.12)/190.); vec3 k=texture2D(c,uv0).rgb; if(da0>.12){ vec3 b=k; for(int i=0;i<12;i++){ float f=float(i)*2.4; b+=texture2D(c,uv0+vec2(cos(f),sin(f))*sqrt((float(i)+.5)/12.)*px*R*7.*smoothstep(.12,.7,da0)).rgb; } k=b/13.; } float o=0.; for(int i=0;i<16;i++) o+=texture2D(a,uv0+(vec2(i&3,i>>2)-1.5)*px*2.).r; o/=16.; k*=mix(vec3(.62,.54,.70),vec3(1.),smoothstep(.30,.62,o));
    float dal=1.-exp(-max(0.,z-foc*1.12)/190.); float je=jem(sn)?1.:0.; float t=max(smoothstep(mix(.75,1.0,je),mix(1.7,3.2,je),e)*mix(.92,.72,je),smoothstep(.16,.42,ce)*mix(.55,.34,je))*(1.-.75*dal); float tg=tr*.5*(1.-.75*dal); if(tr>.5&&t<.3){ t=tg; k=mix(k,kg*vec3(.36,.34,.36),t); } else k=mix(k,mix(vec3(.040,.022,.034),k*vec3(.30,.27,.34),je),t);
    k=mix(k,mix(mix(vec3(.27,.38,.66),vec3(.50,.57,.68),uSnow),vec3(.40,.45,.50),uGloom),mix(dal*.55,1.-exp(-max(0.,z-foc*.95)/170.),uGloom)); k=pow(max(k,0.),vec3(1./2.2)); k+=(n2(uv0*s/R/3.1)*.5+n2(uv0*s/R/47.))*.008; vec2 v=uv0-.5; k*=1.-dot(v,v)*.22; gl_FragColor=vec4(k,1.); }`,sx={hospoda:`<path d="M3 4h8v9H3zM11 6h2.5v5H11M5.5 6.5v4M8.5 6.5v4"/>`,pamatka:`<path d="M2 6.5 8 3l6 3.5M3 13.5h10M4.5 7v6M8 7v6M11.5 7v6"/>`,firma:`<path d="M2 13.5V8l4 2.5V8l4 2.5V3h3v10.5z"/>`,nadrazi:`<path d="M4 2.5h8v8H4zM4 7h8M5.5 13.5l1.5-3M10.5 13.5l-1.5-3"/>`,prevoz:`<path d="M2 9h12l-2 4H4zM5 9V5h6v4M8 5V2.5"/>`},cx=(e,t,n)=>{let r=document.createElement(e);return r.className=t,n.append(r),r};function lx(){let e=cx(`div`,`town`,document.body);e.setAttribute(`role`,`status`);let t=null,n=null,r=null,i=0,a=0,o=NaN,s=NaN;return(c,l)=>{let u=Math.hypot(c-o,l-s);if(u<4)return;let d=sn(c,l),f=!(u<60);if(o=c,s=l,d===n?i+=f?0:u:(n=d,i=0),a=d||f?f?1e9:a:a+u,d&&d!==t&&(i>25||f)){let n=isNaN(u)||d===r&&a<400;t=r=d,a=0,n||(e.textContent=d,e.classList.remove(`on`),e.offsetWidth,e.classList.add(`on`))}else!d&&i>120&&(t=null)}}function ux(){let e=cx(`div`,`pois`,document.body),t=lx(),n=new Z,r=d.x1-d.x0,i=[...u.pois??[],...xn.flatMap(e=>e.land.map(t=>({k:`prevoz`,n:`Přívoz `+e.n,p:t.a,y:t.ya})))].map((t,n)=>{let r=cx(`div`,`poi`,e);return r.innerHTML=`<svg viewBox="0 0 16 16" aria-hidden="true">${sx[t.k]??``}</svg>`,r.append(t.n),r.hidden=!0,{e:r,x:t.p[0],z:t.p[1],y:(t.y??g?.poiY[n]??Y(t.p[0],t.p[1]))+(t.k===`prevoz`?5:13),on:!1,w:0,off:!1}});return(e,a,o,s,c)=>{u.places?.length&&r>0&&t(o.x,o.z);for(let t of i){let r=Math.hypot(t.x-a.x,t.z-a.z),i=r<230,o=!1;if((i&&=(n.set(t.x,t.y,t.z).project(e),o=Math.abs(n.x)>.98||Math.abs(n.y)>.9,n.z<1&&(!o||r<130)))!==t.on&&(t.on=i,t.e.hidden=!i,i&&(t.w=t.e.offsetWidth/2)),o!==t.off&&(t.off=o,t.e.classList.toggle(`off`,o)),i){let e=Math.max(t.w+10,Math.min(s-t.w-10,(n.x+1)/2*s)),r=Math.max(78,Math.min(c-56,(1-n.y)/2*c));t.e.style.transform=`translate(${e.toFixed(1)}px,${r.toFixed(1)}px) translate(-50%,-100%)`}}}}var dx=(()=>{let e=new uv(-1,1,1,-1,0,1),t=new Em(new d1(2,2));return t.frustumCulled=!1,(n,r,i)=>{t.material=r,n.setRenderTarget(i),n.render(t,e)}})(),fx=(e,t)=>new b1({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:`varying vec2 uv0; void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`varying vec2 uv0;
`+t}),px=(e,t)=>{e.x=Math.min(d.x1-t,Math.max(d.x0+t,e.x)),e.z=Math.min(d.z1-2-t*.75,Math.max(d.z0+270,e.z))},mx=`
  int RINGS=5;
  void rings(float R){ RINGS=int(clamp(ceil(R/1.7),2.,5.)); }
  vec2 disc(int r,int i){ float n=float(r*7); float a=(float(i)+.5*float(r&1))/n*6.28318; return vec2(cos(a),sin(a))*float(r)/float(RINGS); }`,hx=class{hf={type:oo,depthBuffer:!1};half=new du(8,8,this.hf);tA=new du(8,8,this.hf);tB=new du(8,8,this.hf);far=new du(8,8,this.hf);near=new du(8,8,this.hf);far2=new du(8,8,this.hf);near2=new du(8,8,this.hf);hs={value:new X};ts={value:new X};fs={value:new X};down;tile;dil;gFar;gNear;fill;comp;constructor(e){let{hs:t,ts:n,fs:r}=this;this.down=fx({c:{value:e},s:r},`uniform sampler2D c; uniform vec2 s; void main(){ vec4 o=vec4(0.); float w=0.; float m=0.;
      for(int i=0;i<4;i++){ vec4 q=texture2D(c,uv0+(vec2(i&1,i>>1)-.5)/s); float k=.05+abs(q.a); o+=vec4(q.rgb,0.)*k; w+=k; if(abs(q.a)>abs(m)) m=q.a; } gl_FragColor=vec4(o.rgb/w,m*.5); }`),this.tile=fx({c:{value:this.half.texture},s:t,t:n},`uniform sampler2D c; uniform vec2 s,t; void main(){ float m=0.; for(int i=0;i<8;i++)for(int j=0;j<8;j++) m=max(m,-texture2D(c,uv0+(vec2(i,j)-3.5)/s).a); gl_FragColor=vec4(m); }`),this.dil=fx({c:{value:this.tA.texture},t:n},`uniform sampler2D c; uniform vec2 t; void main(){ float m=0.; for(int i=-3;i<=3;i++)for(int j=-3;j<=3;j++){ float v=texture2D(c,uv0+vec2(i,j)/t).r; m=max(m,v*step((length(vec2(i,j))-1.5)*8.,v)); } gl_FragColor=vec4(m); }`),this.gFar=fx({c:{value:this.half.texture},s:t},`uniform sampler2D c; uniform vec2 s; ${mx}
      void main(){ vec4 q=texture2D(c,uv0); float R=max(q.a,0.); vec3 o=q.rgb; float w=1.;
        rings(R); if(R>.4) for(int r=1;r<=RINGS;r++) for(int i=0;i<r*7;i++){ vec2 d=disc(r,i)*R; vec4 t=texture2D(c,uv0+d/s); float l=length(d); float k=smoothstep(l-1.,l+.5,t.a+.25*R)*step(.0,t.a); k*=1.+.25*min(dot(t.rgb,vec3(.33)),3.); o+=t.rgb*k; w+=k; }
        gl_FragColor=vec4(o/w,1.); }`),this.gNear=fx({c:{value:this.half.texture},n:{value:this.tB.texture},s:t},`uniform sampler2D c,n; uniform vec2 s; ${mx}
      void main(){ vec4 q=texture2D(c,uv0); float R=texture2D(n,uv0).r; float own=-q.a; float k0=smoothstep(.0,1.,own); vec3 o=q.rgb*k0; float w=k0,a=k0,N=1.;
        rings(R); if(R>.4) for(int r=1;r<=RINGS;r++) for(int i=0;i<r*7;i++){ vec2 d=disc(r,i)*R; vec4 t=texture2D(c,uv0+d/s); float l=length(d); float k=smoothstep(l-1.,l+1.,-t.a)*smoothstep(.0,1.,-t.a); a+=k; N+=1.; k*=1.+.25*min(dot(t.rgb,vec3(.33)),3.); o+=t.rgb*k; w+=k; }
        a=clamp(a/N*1.15,0.,1.); a=max(a,smoothstep(.3,1.6,own)); gl_FragColor=vec4(w>0.?o/w:q.rgb,a); }`),this.fill=fx({c:{value:null},s:t},`uniform sampler2D c; uniform vec2 s; void main(){ vec4 o=vec4(0.); float w=0.; for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){ float k=(2.-abs(float(i)))*(2.-abs(float(j))); o+=texture2D(c,uv0+vec2(i,j)*1.25/s)*k; w+=k; } gl_FragColor=o/w; }`),this.comp=fx({c:{value:e},f:{value:this.far2.texture},n:{value:this.near2.texture}},`uniform sampler2D c,f,n; void main(){ vec4 q=texture2D(c,uv0); vec3 o=mix(q.rgb,texture2D(f,uv0).rgb,smoothstep(.4,2.6,q.a)); vec4 b=texture2D(n,uv0); gl_FragColor=vec4(mix(o,b.rgb,smoothstep(0.,1.,b.a)),1.); }`)}resize(e,t){let n=Math.ceil(e/2),r=Math.ceil(t/2),i=Math.ceil(n/8),a=Math.ceil(r/8);this.fs.value.set(e,t),this.hs.value.set(n,r),this.ts.value.set(i,a);for(let e of[this.half,this.far,this.near,this.far2,this.near2])e.setSize(n,r);this.tA.setSize(i,a),this.tB.setSize(i,a)}render(e,t){dx(e,this.down,this.half),dx(e,this.tile,this.tA),dx(e,this.dil,this.tB),dx(e,this.gFar,this.far),dx(e,this.gNear,this.near),this.fill.uniforms.c.value=this.far.texture,dx(e,this.fill,this.far2),this.fill.uniforms.c.value=this.near.texture,dx(e,this.fill,this.near2),dx(e,this.comp,t)}},gx=480,_x=160;function vx(){let e=document.createElement(`div`);e.id=`mini`,e.setAttribute(`role`,`img`),e.setAttribute(`aria-label`,`Minimapa okolí`),e.innerHTML=`<canvas></canvas>`,document.body.append(e),document.body.classList.add(`mini`);let t=e.querySelector(`canvas`),n=t.getContext(`2d`),r=document.createElement(`canvas`),i=r.getContext(`2d`),a=NaN,o=NaN,s=0,c=1,l=1,f=-1,p=u.roads.filter(e=>!e.tn).map(e=>({p:e.p,k:e.k,b:M(e.p)})),m=u.rails.map(e=>({p:e.p,b:M(e.p)})),h=u.areas.map(e=>({p:e.p,k:e.k,b:M(e.p)})),g=u.water.map(e=>({p:e,b:M(e)})),_=[`nadrazi`,`prevoz`,`firma`,`pamatka`,`hospoda`],v=[...u.pois??[],...xn.map(e=>({k:`prevoz`,n:``,p:e.land[0].a}))].sort((e,t)=>_.indexOf(e.k)-_.indexOf(t.k)),y=Object.fromEntries(Object.entries(sx).map(([e,t])=>[e,[...t.matchAll(/ d="([^"]+)"/g)].map(e=>new Path2D(e[1]))]));function b(e,t){a=e,o=t;let n=1712,s=Math.ceil(n*l);r.width=r.height=s,i.setTransform(l,0,0,l,s/2-e*l,s/2-t*l);let u=[e-n/2,t-n/2,e+n/2,t+n/2],f=e=>e[2]>u[0]&&e[0]<u[2]&&e[3]>u[1]&&e[1]<u[3],_=c/l,v=(e,t=!1)=>{e.forEach((e,t)=>t?i.lineTo(e[0],e[1]):i.moveTo(e[0],e[1])),t&&i.closePath()};i.fillStyle=`#4c5650`,i.fillRect(u[0],u[1],n,n),i.fillStyle=`#6f8763`,i.fillRect(d.x0,d.z0,d.x1-d.x0,d.z1-d.z0),i.lineJoin=i.lineCap=`round`;let y=(e,t)=>{i.fillStyle=t;for(let t of h)e(t.k)&&f(t.b)&&(i.beginPath(),v(t.p,!0),i.fill())};y(e=>/resid/.test(e),`#8b9379`),y(e=>/forest|wood|park|cemet/.test(e),`#557a52`),y(e=>wt.includes(e),`#8f9291`),i.fillStyle=`#5fa7d6`;for(let e of g)f(e.b)&&(i.beginPath(),v(e.p,!0),i.fill());let b=(e,t,n)=>{i.strokeStyle=n,i.lineWidth=t*_,i.beginPath();for(let t of p)e.includes(t.k)&&f(t.b)&&v(t.p);i.stroke()};b([`residential`,`unclassified`],1.5,`#d9dbd2`),i.beginPath();for(let e of m)f(e.b)&&v(e.p);i.strokeStyle=`#30363a`,i.lineWidth=1.7*_,i.stroke(),i.setLineDash([3*_,3*_]),i.lineCap=`butt`,i.strokeStyle=`#e4e4df`,i.lineWidth=.8*_,i.stroke(),i.setLineDash([]),i.lineCap=`round`,b(V,4.6,`#4a4437`),b(V,3,`#f6c667`)}return(i,u,d,p,m,h)=>{if(m-f<.03&&m>=f)return;f=m;let g=e.clientWidth,_=Math.min(2,devicePixelRatio);if(!g)return;(g!==s||_!==c)&&(s=g,c=_,t.width=t.height=g*c,l=g*c/(2*gx),a=NaN),Math.hypot(i-a,u-o)<_x||b(i,u);let x=g*c/2,S=x*1.22;n.setTransform(1,0,0,1,0,0),n.fillStyle=`#4c5650`,n.fillRect(0,0,g*c,g*c),n.translate(x,S),n.rotate(d),n.drawImage(r,(a-i)*l-r.width/2,(o-u)*l-r.height/2);let C=Math.cos(d),w=Math.sin(d),T=(e,t)=>{let n=(e-i)*l,r=(t-u)*l;return[x+n*C-r*w,S+n*w+r*C]},E=[],D=7*c;n.lineWidth=c;for(let e of v){if(Math.abs(e.p[0]-i)>gx*1.5||Math.abs(e.p[1]-u)>gx*1.5)continue;let[t,r]=T(e.p[0],e.p[1]);if(t<D||r<D||t>g*c-D||r>g*c-D||Math.hypot(t-x,r-S)<D*1.6||E.some(e=>Math.hypot(e[0]-t,e[1]-r)<D*2))continue;E.push([t,r]);let a=D*1.35/16;n.setTransform(1,0,0,1,t,r),n.beginPath(),n.arc(0,0,D,0,7),n.fillStyle=e.k===`nadrazi`?`#2f5f8f`:e.k===`prevoz`?`#1f7f9c`:e.k===`hospoda`?`#a8552f`:e.k===`firma`?`#5b6166`:`#7a5a9a`,n.fill(),n.strokeStyle=`#fff`,n.lineWidth=c,n.stroke(),n.scale(a,a),n.translate(-8,-8),n.lineWidth=1.7;for(let t of y[e.k]??[])n.stroke(t)}if(h){let[e,t]=T(h.x,h.z),r=11*c,i=Math.min(1,(e>x?g*c-r-x:x-r)/Math.max(1,Math.abs(e-x)),(t>S?g*c-r-S:S-r)/Math.max(1,Math.abs(t-S)));e=x+(e-x)*i,t=S+(t-S)*i,n.setTransform(c,0,0,c,e,t),n.beginPath(),n.arc(0,0,6.5,0,7),n.fillStyle=`#f9d44e`,n.strokeStyle=`#17101c`,n.lineWidth=2,n.fill(),n.stroke(),n.beginPath(),n.arc(0,0,2,0,7),n.fillStyle=`#17101c`,n.fill()}n.setTransform(1,0,0,1,x,S),n.rotate(d+Math.PI-p),n.scale(c,c),n.beginPath(),n.moveTo(0,-9),n.lineTo(6.5,7),n.lineTo(0,3.6),n.lineTo(-6.5,7),n.closePath(),n.fillStyle=`#d7301f`,n.strokeStyle=`#fff`,n.lineWidth=2.2,n.lineJoin=`round`,n.stroke(),n.fill();{let e=x+w*x*1.6,t=S-C*x*1.9,r=11*c;n.setTransform(1,0,0,1,Math.max(r,Math.min(g*c-r,e)),Math.max(r,Math.min(g*c-r,t))),n.beginPath(),n.arc(0,0,8*c,0,7),n.fillStyle=`#1b1d1fd0`,n.fill(),n.fillStyle=`#fff`,n.font=`700 ${10*c}px system-ui,sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(`S`,0,.5*c)}}}var yx={near:70,far:135,pitch:30,lead:.7},bx=`tybor.kamera2`;function xx(){let e={...yx};if(g8)try{let t=JSON.parse(localStorage.getItem(bx)??`{}`);for(let n of Object.keys(yx))Number.isFinite(t[n])&&(e[n]=t[n])}catch{}let t=document.querySelector(`#cam`),n=t.querySelector(`form`),r=()=>{for(let t of n.querySelectorAll(`input`)){let n=e[t.name];t.value=String(n),t.nextElementSibling.textContent=String(n).replace(`.`,`,`)+t.dataset.u}},i=()=>{localStorage.setItem(bx,JSON.stringify(e)),r()};return n.addEventListener(`input`,t=>{let n=t.target;e[n.name]=+n.value,i()}),n.addEventListener(`change`,()=>document.activeElement?.blur()),n.querySelector(`button`).onclick=t=>{t.preventDefault(),Object.assign(e,yx),i(),t.target.blur()},t.querySelector(`summary`).addEventListener(`click`,e=>e.currentTarget.blur()),t.hidden=!1,r(),e}var Sx=[0,10,24,42,66,96,140,200],Cx=[`#86bd3c`,`#7db53a`,`#92c544`,`#79ad3d`],wx=[`primary`,`secondary`,`tertiary`,`residential`,`unclassified`,`service`,`primary_link`,`secondary_link`,`tertiary_link`],Tx=(e,t)=>C(Math.imul(Math.round(e*4),73856093)^Math.imul(Math.round(t*4),19349663)),Ex=(()=>{let e=[],t=(t,n,r,i,a,o,s,c)=>{let l=Math.max(Math.abs(n[r]),Math.abs(n[1-r]),1e-6),u=r?[n[0]/l,i]:[i,n[1]/l],d=Math.hypot(...u);if(e.some(e=>Math.hypot(e.p[0]-t[0],e.p[1]-t[1])<1))return;u[0]/=d,u[1]/=d;let f=1/Math.abs(u[r]);e.push({p:t,n:u,t:r?[f,0]:[0,f],w:a,y:o,rail:s,cara:c})},n=(e,n,r,i=!1)=>{for(let{a,b:o}of j(e))for(let[e,s,c]of[[0,d.x0,-1],[0,d.x1,1],[1,d.z0,-1],[1,d.z1,1]]){if((a[e]-s)*(o[e]-s)>=0)continue;let l=(s-a[e])/(o[e]-a[e]),u=[w(a[0],o[0],l),w(a[1],o[1],l)];if(u[0]<d.x0-1||u[0]>d.x1+1||u[1]<d.z0-1||u[1]>d.z1+1)continue;u[e]=s;let f=Math.sign(o[e]-a[e])*c;t(u,[(o[0]-a[0])*f,(o[1]-a[1])*f],e,c,n,w(q(a),q(o),l),r,i)}for(let[a,o]of[[e[0],e[1]],[e.at(-1),e.at(-2)]])for(let[e,s,c]of[[0,d.x0,-1],[0,d.x1,1],[1,d.z0,-1],[1,d.z1,1]])if(Math.abs(a[e]-s)<2&&(a[e]-o[e])*c>0){let l=[...a];l[e]=s,t(l,[a[0]-o[0],a[1]-o[1]],e,c,n,q(a),r,i)}};for(let e of u.roads)!e.tn&&wx.includes(e.k)&&n(e.p,H(e),!1,V.includes(e.k));for(let e of u.rails)n(e.p,3.6,!0);return e})();function*e5(e,t){let n=t[0]<=d.x0,r=t[2]>=d.x1,i=t[1]<=d.z0,a=t[3]>=d.z1,o=[];if(!n&&!r&&!i&&!a)return o;let s=Math.max(d.x0,t[0]),c=Math.min(d.x1,t[2]),l=Math.max(d.z0,t[1]),u=Math.min(d.z1,t[3]),f=(e,t)=>{let n=Math.ceil((t-e)/10),r=[];for(let i=0;i<=n;i++)r.push(w(e,t,i/n));return r},p=(e,t)=>[Math.max(d.x0+.1,Math.min(d.x1-.1,e)),Math.max(d.z0+.1,Math.min(d.z1-.1,t))],m=Ex.filter(e=>e.p[0]>s-40&&e.p[0]<c+40&&e.p[1]>l-40&&e.p[1]<u+40),h=(e,t)=>{let n=60,r=0;for(let i of m){let a=e-i.p[0],o=t-i.p[1];if(a*i.n[0]+o*i.n[1]<-i.w)continue;let s=Math.abs(a*i.n[1]-o*i.n[0])-i.w/2;s<n&&(n=s,r=i.y)}return[n,r]},g=(e,t)=>h(e,t)[0],_=(e,t)=>{let[n,r]=p(e,t),i=Y(n,r),a=Math.hypot(e-n,t-r);if(a<.5)return i;let o=Tx(e,t)(),[s,c]=h(e,t);return w(c,i+T(1,5,i)*T(0,160,a)*(4+o*9),Math.max(T(6,34,s),1-T(0,8,a)))},v=function*(t,n){for(let r=0;r+1<n.length;r++){r%8==7&&(yield);for(let i=0;i+1<t.length;i++){let a=(e,t)=>[e,_(e,t),t],o=a(t[i],n[r]),s=a(t[i+1],n[r]),c=a(t[i+1],n[r+1]),l=a(t[i],n[r+1]),u=Tx(t[i]+1,n[r]+2),f=p((t[i]+t[i+1])/2,(n[r]+n[r+1])/2),m=Math.hypot((t[i]+t[i+1])/2-f[0],(n[r]+n[r+1])/2-f[1]),h=en(...f),g=m<14+u()*26&&![1,2,3].includes(h),v=()=>g?Tt(...f)?`#aeb0b2`:`#d8c7a4`:h===3?`#5f9a38`:Cx[u()*4|0],y=[o,s,c,l],b=e=>[Math.abs(e[0]-d.x0)<.01,Math.abs(e[0]-d.x1)<.01,Math.abs(e[2]-d.z0)<.01,Math.abs(e[2]-d.z1)<.01],x=[];for(let e=0;e<4;e++){let t=y[e],n=y[(e+1)%4],r=b(t),i=b(n);x.push(t);let o=Math.hypot(t[0]-n[0],t[2]-n[2]);if(r.some((e,t)=>e&&i[t]))for(let e=J;e<o-.01;e+=J)x.push(a(w(t[0],n[0],e/o),w(t[2],n[2],e/o)))}if(x.length===4)e.tri(l,s,o,v()),e.tri(l,c,s,v());else{let t=a((o[0]+c[0])/2,(o[2]+c[2])/2),n=v();x.forEach((r,i)=>e.tri(x[(i+1)%x.length],r,t,n))}}}for(let e=n[0]+3;e<n.at(-1);e+=6.5){yield;for(let n=t[0]+3;n<t.at(-1);n+=6.5){let t=Tx(n,e),r=n+(t()-.5)*5,i=e+(t()-.5)*5,[a,s]=p(r,i),c=Math.hypot(r-a,i-s);if(Y(a,s)<1.5||g(r,i)<5||c<3)continue;let l=en(a,s)===3;t()>w(l?.6:.05,.8,T(20,110,c))||o.push({x:r,y:_(r,i),z:i,s:w(1.9,3.4,t()),t:t()<.22?2:1,c:t()*16|0})}}},y=Sx.map(e=>-e).reverse(),b=f(s,c),x=f(l,u),S=y.map(e=>d.x0+e),C=Sx.map(e=>d.x1+e),E=y.map(e=>d.z0+e),D=Sx.map(e=>d.z1+e);n&&(yield*v(S,x)),r&&(yield*v(C,x)),i&&(yield*v(b,E)),a&&(yield*v(b,D));for(let[e,t]of[[n,S],[r,C]])for(let[n,r]of[[i,E],[a,D]])e&&n&&(yield*v(t,r));for(let t of Ex){if(t.p[0]<s||t.p[0]>=c+ +!!r||t.p[1]<l||t.p[1]>=u+ +!!a)continue;let n=(n,r,i,a,o=40,s=40)=>{let c=(e,a)=>{let o=n+a*r;return[t.p[0]+t.n[0]*e+t.t[0]*o,t.y+i,t.p[1]+t.n[1]*e+t.t[1]*o]},l=t.n[0]*t.t[1]-t.n[1]*t.t[0]>0?-1:1;for(let t=0;t<200;t+=o){let n=Math.min(200,t+s);e.quad(c(t,-l),c(n,-l),c(n,l),c(t,l),a)}};if(n(0,t.w/2,.14,t.rail?`#c4b08c`:`#94897f`),t.rail)for(let e of[-.75,.75])n(e,.09,.32,`#8d8a88`);else t.cara&&n(0,.12,.2,`#f4efe2`,9,4)}return o}var t5={kontejnery:[[86,-16,143,51.5],[39.5,-2,52.5,4.5],[39.5,49,52.5,54]],nabrezi:[[38,30,101,53],[108.5,0,119.5,5],[108.5,27,119.5,32]]},n5=/^Kontejnery|^Bílá plocha/,r5=/Bílá plocha|Nádrže|Vodárna|čistírna|Vrakoviště|nábřeží|Kontejnery/,i5=/parkoviště|Prodejna|Dvůr|dvůr|silnice/,a5=e=>{let t=0;return e.forEach((n,r)=>{let i=e[(r+1)%e.length];t+=n[0]*i[1]-i[0]*n[1]}),Math.abs(t/2)},o5=class{rot;u0;v0;W;H;g;s;g2;s2;co;si;constructor(e,t,n,r){this.rot=t,this.co=Math.cos(t),this.si=Math.sin(t);let i=M(e.map(e=>this.uv(e[0],e[1])));this.u0=i[0],this.v0=i[1],this.W=Math.ceil(i[2]-i[0])+1,this.H=Math.ceil(i[3]-i[1])+1,this.g=new Uint8Array(this.W*this.H),this.s=new Int32Array((this.W+1)*(this.H+1)),this.g2=new Uint8Array(r?this.g.length:0),this.s2=new Int32Array(r?this.s.length:0);for(let e=0;e<this.H;e++)for(let t=0;t<this.W;t++){let[i,a]=this.xz(this.u0+t,this.v0+e),o=e*this.W+t;n(i,a)?(this.g[o]=1,r&&(this.g2[o]=1)):r?.(i,a)&&(this.g2[o]=1)}this.soucty()}uv(e,t){return[e*this.co+t*this.si,t*this.co-e*this.si]}xz(e,t){return[e*this.co-t*this.si,e*this.si+t*this.co]}soucty(){let e=this.W+1;for(let[t,n]of[[this.g,this.s],[this.g2,this.s2]])if(t.length)for(let r=0;r<this.H;r++){let i=0;for(let a=0;a<this.W;a++)i+=t[r*this.W+a],n[(r+1)*e+a+1]=n[r*e+a+1]+i}}volno(e,t,n,r,i=this.s){let a=this.W+1,o=Math.ceil(e+n),s=Math.ceil(t+r);return e=Math.floor(e),t=Math.floor(t),e<0||t<0||o>this.W||s>this.H?!1:i[s*a+o]-i[t*a+o]-i[s*a+e]+i[t*a+e]===(o-e)*(s-t)}zaber(e,t,n,r){this.nuluj(e,t,n,r),this.soucty()}nuluj(e,t,n,r){for(let i=Math.max(0,Math.floor(t));i<Math.min(this.H,t+r);i++)for(let t=Math.max(0,Math.floor(e));t<Math.min(this.W,e+n);t++)this.g[i*this.W+t]=0,this.g2.length&&(this.g2[i*this.W+t]=0)}};function s5(e){let t=[],n=[],r=(e,t,n)=>Math.abs(Y(e+2,t)-Y(e-2,t))<n*4&&Math.abs(Y(e,t+2)-Y(e,t-2))<n*4,i=(e,t)=>(u.ports??[]).some(n=>{let[r,i,a]=U(n,e,t);return t5[n.k]?.some(e=>r>e[0]-1&&i>e[1]-1&&r<e[2]+1&&i<e[3]+1)||i<5&&i>-12&&r>-5&&r<a+5}),a=(t,n,a=2,o=.06)=>(s,c)=>E(t,s,c)&&e.inMap(s,c,8)&&!i(s,c)&&![1,2,3].includes(en(s,c))&&bt(s,c)>1.8&&mt(s,c,e=>!!e.r)>n&&mt(s,c,e=>!e.r)>a&&ne(s,c)>5&&!e.plot([s,c])&&!e.gear(s,c,1)&&!e.strom(s,c)&&!e.auto(s,c)&&e.perona(s,c)>1.5&&!wr(s,c).length&&!e.roh(s,c)&&r(s,c,o),o=t=>(n,a)=>E(t,n,a)&&bt(n,a)>1.2&&!i(n,a)&&mt(n,a,e=>!e.r)>1&&!e.gear(n,a,.3)&&!e.strom(n,a)&&!e.auto(n,a)&&e.perona(n,a)>.5&&r(n,a,.14),s=e=>{let t=0,n=0,r=(e,r)=>e.forEach((i,a)=>{let o=e[(a+1)%e.length],s=o[0]-i[0],c=o[1]-i[1],l=Math.hypot(s,c),u=Math.atan2(c,s)*4;t+=Math.cos(u)*l*r,n+=Math.sin(u)*l*r}),i=M(e);r(e,.5);for(let t of u.buildings)t.p[0][0]>i[0]&&t.p[0][0]<i[2]&&t.p[0][1]>i[1]&&t.p[0][1]<i[3]&&E(e,t.p[0][0],t.p[0][1])&&r(t.p,1);return Math.atan2(n,t)/4};for(let e of u.yards??[]){if(r5.test(e.n))continue;let n=a5(e.p),r=C(Math.round(e.p[0][0]*10)^Math.imul(Math.round(e.p[0][1]*10),7919)),i=s(e.p),c=a(e.p,.8,2,.09),l=o(e.p),u=[new o5(e.p,i,c,l)];u.push(new o5(e.p,i+Math.PI/2,c,l));let d=e.n===`Autobusy`,f=(e,t,n,r,i,a)=>{let o=null;for(let s of u)for(let c=0;c<s.H;c+=2)for(let l=0;l<s.W;l+=2)if(s.g[c*s.W+l]||s.g[Math.min(s.H-1,c+1)*s.W+l])for(let u of a?[!0,!1]:[!1]){let a=u?t*2+n:t+n,d=r=>s.volno(l,c,r*e,t)&&s.volno(l,c+t,r*e,n,s.s2)&&(!u||s.volno(l,c+t+n,r*e,t));if(!d(i))continue;let f=i;for(;f<r&&d(f+1);)f++;let[p,m]=s.xz(s.u0+l+f*e/2,s.v0+c+a/2),h=f*(u?1.8:1)-Math.min(30,mt(p,m,e=>!!e.r))*.12;(!o||h>o.c)&&(o={g:s,i:l,j:c,n:f,c:h,dva:u})}if(!o)return null;let{g:s,i:c,j:l,n:d,dva:f}=o,p=f?t*2+n:t+n,m=[[]];for(let r of f?[0,1]:[0])for(let i=0;i<d;i++){let a=r?t*1.5+n:t/2,[o,u]=s.xz(s.u0+c+(i+.5)*e,s.v0+l+a),d=r?-1:1;(m[r]??=[]).push({x:o,z:u,r:Math.atan2(-s.si*d,s.co*d)})}for(let t of u)if(t===s)t.zaber(c-1,l-1,d*e+2,p+2);else{let n=M([[0,0],[d*e,0],[d*e,p],[0,p]].map(([e,n])=>t.uv(...s.xz(s.u0+c+e,s.v0+l+n))));t.zaber(n[0]-t.u0-1,n[1]-t.v0-1,n[2]-n[0]+2,n[3]-n[1]+2)}return m},p=e=>_i.indexOf(e),m=[0,0,0,5,4,7,1];if(!i5.test(e.n)&&n>2500)for(let i=0,a=e.n===`Přístav`?1:Math.min(6,Math.ceil(n/7e3));i<a;i++){let i=d?`autobus`:e.n===`Silniční správa`?`sklapec`:n>6e3&&r()<.75?`souprava`:r()<.75?`nakladni`:`sklapec`,a=i===`souprava`?17.5:i===`autobus`?13:9.6,o=i===`souprava`,s=f(3.7,a,o?9:6,12,3,!1);if(!s&&o&&(o=!1,s=f(3.7,9.6,6,10,3,!1)),!s)break;for(let e of s.flat()){if(r()<.1)continue;let n=Math.sin(e.r),a=Math.cos(e.r),s=m[r()*m.length|0];o?(r()<.22||t.push([e.x+n*5.3,e.z+a*5.3,e.r,p(`tahac`),s]),t.push([e.x-n*1.5,e.z-a*1.5,e.r,p(`naves`),m[r()*m.length|0]])):t.push([e.x,e.z,e.r,p(i===`souprava`?`nakladni`:i),i===`autobus`?6:s])}}for(let i=0,a=e.n===`Přístav`?0:Math.min(6,Math.ceil(n/6e3));i<a;i++){let e=f(2.7,5,5.5,16,4,!0);if(!e)break;for(let n of e.flat())r()<.16||t.push([n.x,n.z,n.r+(r()<.3?Math.PI:0),p(vi(r())),bi(r())])}}let c=(e,n)=>t.some(t=>Math.abs(t[0]-e)<30&&Math.abs(t[1]-n)<30&&(()=>{let r=Math.sin(t[2]),i=Math.cos(t[2]),a=t[3]<6?4:11;return D(e,n,[t[0]-r*a,t[1]-i*a],[t[0]+r*a*1.4,t[1]+i*a*1.4])[0]<2.6})()),l=u.ports??[];for(let e of u.yards??[]){let t=e.n===`Přístav`;if(t||n5.test(e.n))for(let r of t?l:l.slice(0,1)){let i=t?Math.atan2(r.b[1]-r.a[1],r.b[0]-r.a[0]):s(e.p),o=r.k===`kontejnery`?46:114,u=(e,n)=>t&&l.some(t=>t!==r&&D(e,n,t.a,t.b)[0]<D(e,n,r.a,r.b)[0]),d=a(e.p,1.3,1.7,.3),f=(e,t)=>d(e,t)&&!u(e,t)&&!c(e,t),p=[new o5(e.p,i,f),new o5(e.p,i+Math.PI/2,f)],m=2.62,h=12.3;for(let e=0;e<14;e++){let e=null;for(let t of p)for(let n=0;n<30.6;n+=1){let r=[];for(let e=n-h*2-6;e<t.H;e+=30.6)for(let n of[0,1]){let i=e+n*12.5,a=[],o=()=>{a.length>=3&&r.push(...a),a=[]};for(let r=0;r<t.W;)if(t.volno(r+.2,i+.2,2.22,11.8))a.push([r+m/2,i+h/2,Math.round(e)*1e3+n*500+Math.round((r-a.length*m)/30)]),r+=m,a.length===10&&(o(),r+=6);else{let e=a.length;o(),r+=e?1:.5}o()}(!e||r.length>e.q.length)&&(e={q:r,g:t})}if(!e||e.q.length<3)break;let{q:i,g:a}=e,s=new Map;for(let[e,c,l]of i){let[i,u]=a.xz(a.u0+e,a.v0+c),d=C(Math.round(i*10)^Math.imul(Math.round(u*10),7919));s.has(l)||s.set(l,3+(d()*1.7|0));let f=t&&Math.abs(U(r,i,u)[0]-o)<9;n.push([i,u,-a.rot,Math.min(f?3:4,s.get(l)-+(d()<.3)),Math.floor(d()*1e6)])}for(let e of p)for(let[t,n]of i){let r=M(e===a?[[t-m/2-4,n-h/2-4],[t+m/2+4,n+h/2+4]]:[[-1.31-4,-10.15],[5.3100000000000005,10.15]].map(([r,i])=>{let o=e.uv(...a.xz(a.u0+t+r,a.v0+n+i));return[o[0]-e.u0,o[1]-e.v0]}));e.nuluj(r[0],r[1],r[2]-r[0],r[3]-r[1])}for(let e of p)e.soucty()}}}return{auta:t,kont:n}}var c5=Math.hypot(m[0]-h[0],m[1]-h[1]),l5=(m[0]-h[0])/c5,u5=(m[1]-h[1])/c5,d5=(e,t,n)=>e>d.x0+n&&e<d.x1-n&&t>d.z0+n&&t<d.z1-n,f5=(e,t,n)=>bt(e,t)>=n,p5=e=>{let t=new k(e,e);return{hit:(n,r)=>t.near(n,r).some(t=>Math.hypot(t[0]-n,t[1]-r)<e),add:(e,n)=>t.add([e,n],[e,n],[e,n])}};function m5(){let e=C(21),t=[],n=[],r=[],i=[],a=[],o=p5(14);for(let e of u.roads){if(e.b||e.tn||!(V.includes(e.k)||[`residential`,`unclassified`,`service`].includes(e.k)||e.k===`footway`&&e.p[0][1]>105&&e.p[0][0]<230))continue;let n=e.k===`footway`?30:21,r=9;for(let i=0;i+1<e.p.length;i++){let[a,s]=[e.p[i],e.p[i+1]],c=Math.hypot(s[0]-a[0],s[1]-a[1]),l=(s[0]-a[0])/c,u=(s[1]-a[1])/c;for(;r<c;){let i=!1;for(let n of[1,-1]){let s=(H(e)/2+1.2)*n,c=a[0]+l*r-u*s,d=a[1]+u*r+l*s;if(!(!d5(c,d,3)||!fn(c,d)||ne(c,d)<3||!f5(c,d,.6)||!ti(c,d)||o.hit(c,d))){t.push([c,d,u*n,-l*n]),o.add(c,d),i=!0;break}}r+=i?n:4}r-=c}}let s={kontejnery:7,sila:6,nadrze:7,navesy:7,vagony:2.5,palety:4,hromada:8,zasobnik:7,kruh:9,komin:4,most:2},c=(u.gear??[]).filter(e=>e.k!==`kontejnery`).map(e=>({g:e,r:(e.w?e.w/2:0)||s[e.k]||3,closed:[`rozvodna`,`bazen`].includes(e.k)})),l=(e,t,n)=>c.some(({g:r,r:i,closed:a})=>{let o=r.p;return Math.abs(o[0][0]-e)>260||Math.abs(o[0][1]-t)>260?!1:a&&o.length>2&&E(o,e,t)||(o.length>1?O(o,e,t):Math.hypot(o[0][0]-e,o[0][1]-t))<i+n}),f=(e,t,n)=>l(e,t,n)||(u.ports??[]).some(n=>D(e,t,n.a,n.b)[0]<n.w)||u.areas.some(n=>n.k===`deska`&&E(n.p,e,t)),p=(e,t)=>[[0,0],[2.6,0],[-2.6,0],[0,2.6],[0,-2.6]].some(([n,r])=>wr(e+n,t+r).length>0),m=(e,t,n)=>d5(e,t,4)&&!p(e,t)&&Ei(e,t)>1.2&&mt(e,t)>=(n?1.6:1.1)&&f5(e,t,n?1.4:.9)&&(!Tt(e,t)||!f(e,t,n?1.6:1))&&ne(e,t)>=1.6&&!Tn(e,t,2)&&Y(e,t)>=1.2&&!(Math.abs((e-h[0])*-u5+(t-h[1])*l5)<14&&t>-60&&t<150);for(let e of tn){if(!d5(e.x,e.z,4))continue;let t=e.k>0,n=C(Math.round(e.x*10)*7919+Math.round(e.z*10)),{x:r,z:i}=e,o=m(r,i,t);for(let n=1;n<=3&&!o;n++)for(let a=0;a<8&&!o;a++){let s=e.x+Math.cos(a*.785)*n,c=e.z+Math.sin(a*.785)*n;m(s,c,t)&&(r=s,i=c,o=!0)}if(!o)continue;let s=en(r,i)===3;if(t&&i-b(r)<-60&&x(r)<.5&&Math.abs(Y(r,i-2)-Y(r,i+2))/4>1.1)continue;let c=n()*12|0;a.push({x:r,z:i,s:e.s,c,t:e.k===2||t&&n()<(s?.2:.12)?2:+!!t})}let g=e=>!e.tn&&(V.includes(e.k)||[`residential`,`service`,`unclassified`].includes(e.k)),_=new Map,v=new k(24,24);for(let e of u.roads)g(e)&&e.p.forEach((t,n)=>{let r=t.join(),i=_.get(r)??{p:t,n:0,w:0};i.n+=n&&n<e.p.length-1?2:1,i.w=Math.max(i.w,H(e)/2),_.set(r,i)});for(let e of _.values())e.n>2&&v.add(e.p,e.p,{p:e.p,r:e.w+7.2});for(let e of pn)v.add(e.p,e.p,{p:e.p,r:e.l+7.2});let y=(e,t,n,r)=>v.near(e,t).some(n=>Math.hypot(n.p[0]-e,n.p[1]-t)<n.r)||[-2.3,2.3].some(i=>mt(e+n*i,t+r*i,e=>!!e.r&&!e.r.b&&g(e.r)&&Math.abs((e.b[0]-e.a[0])*r-(e.b[1]-e.a[1])*n)>.45*Math.hypot(e.b[0]-e.a[0],e.b[1]-e.a[1]))<5.2),T=p5(5),A=new k(24,14);for(let e of u.roads)if(g(e)&&!e.b)for(let t=1;t<e.p.length;t++)A.add(e.p[t-1],e.p[t],{r:e,a:e.p[t-1],b:e.p[t]});let j=new k(8,2.5);for(let e of a)e.t&&j.add([e.x,e.z],[e.x,e.z],[e.x,e.z]);for(let e of t)j.add([e[0],e[1]],[e[0],e[1]],[e[0],e[1]]);let M=new k(8,6),N=(e,t,n,r=1.35)=>[[e-Math.cos(n)*r,t-Math.sin(n)*r],[e+Math.cos(n)*r,t+Math.sin(n)*r]],P=(e,t,n)=>{let r=Math.cos(n),i=Math.sin(n),a=N(e,t,n);return!M.near(e,t).some(o=>{let s=N(o[0],o[1],o[2]);if(Math.min(...a.map(e=>D(e[0],e[1],s[0],s[1])[0]),...s.map(e=>D(e[0],e[1],a[0],a[1])[0]))<2.1)return!0;let c=e-o[0],l=t-o[1],u=Math.abs(c*r+l*i),d=Math.abs(l*r-c*i);return Math.abs(Math.cos(n-o[2]))>.8?u<5&&d<2.3:Math.hypot(c,l)<3.7})},F=new k(16,4);for(let e of Tr){let t=[e.a[0],e.a[2]],n=[e.b[0],e.b[2]];F.add(t,n,{a:t,b:n})}for(let e of u.yards??[])e.p.forEach((t,n)=>{let r=e.p[(n+1)%e.p.length];F.add(t,r,{a:t,b:r})});let ee=e=>F.near(e[0],e[1]).some(t=>D(e[0],e[1],t.a,t.b)[0]<1.5),te=(e,t,n,r,i)=>{let a=(i,a)=>Y(e+n*i-r*a,t+r*i+n*a),o=a(0,0);return Math.abs(a(-2,0)-a(2,0))>(i?.6:.4)||Math.abs(a(0,-.9)-a(0,.9))>.2||[[-2,-.9],[-2,.9],[2,-.9],[2,.9]].some(([e,t])=>Math.abs(a(e,t)-o)>(i?.45:.32))},I=(e,t)=>{let n=null;for(let r of A.near(e,t)){let[i,a]=D(e,t,r.a,r.b);(!n||i<n.d)&&(n={d:i,t:a,...r})}return n},L=new k(16,14);for(let[e,t,n,r]of Ct){let i=I(e,t);if(!i||!(r===1||i.d<H(i.r)/2+1.4))continue;let a=Math.hypot(i.b[0]-i.a[0],i.b[1]-i.a[1])||1,o=(i.b[0]-i.a[0])/a,s=(i.b[1]-i.a[1])/a;L.add([e,t],[e,t],{x:e,z:t,r:i.r,sd:(e-w(i.a[0],i.b[0],i.t))*-s+(t-w(i.a[1],i.b[1],i.t))*o>0?1:-1,al:Math.abs(Math.cos(n)*o+Math.sin(n)*s)>.7})}for(let e of Ct){let[t,r,i]=e,a=e[3],o=I(t,r);if(o){let{r:e,a:n,b:s,d:c,t:l}=o,u=H(e)/2,d=Math.hypot(s[0]-n[0],s[1]-n[1])||1,f=(s[0]-n[0])/d,p=(s[1]-n[1])/d,m=Math.abs(Math.cos(i)*f+Math.sin(i)*p);if(V.includes(e.k)&&c<u+1.4)continue;if(a===1||c<u+1.4){if(a===1&&c>u+6)continue;let o=(t-w(n[0],s[0],l))*-p+(r-w(n[1],s[1],l))*f>0?1:-1,d=L.near(t,r).filter(n=>n.r===e&&n.sd===o&&Math.hypot(n.x-t,n.z-r)<14),h=d.length>1?d.filter(e=>e.al).length*2>=d.length:m>.7,g=(h?V.includes(e.k)?u+1.6:e.k===`service`?u+1.05:u+.45:u+2.4)*o;t=w(n[0],s[0],l)-p*g,r=w(n[1],s[1],l)+f*g,i=h?Math.atan2(p,f):Math.atan2(f,-p)}}let s=Math.cos(i),c=Math.sin(i),l=[-2,0,2].map(e=>[t+s*e,r+c*e]);if(!d5(t,r,6)||!P(t,r,i)||l.some(e=>!f5(e[0],e[1],1.3)||Ei(e[0],e[1])<1.3||ee(e)||(a!==1||!!o&&V.includes(o.r.k))&&[1,2,3].includes(en(e[0],e[1]))||ne(e[0],e[1])<4||wr(e[0],e[1]).length||f(e[0],e[1],1)||mt(e[0],e[1],e=>!e.r)<1.6||mt(e[0],e[1],e=>!!e.r&&g(e.r)&&e.r!==o?.r)<.9||j.near(e[0],e[1]).some(t=>Math.hypot(t[0]-e[0],t[1]-e[1])<1.4))||y(t,r,s,c)||te(t,r,s,c,a===1))continue;let u=C(Math.round(e[0]*10)^Math.imul(Math.round(e[1]*10),7919)),d=[t,r,i];M.add([t,r],[t,r],d),n.push([t,r,Math.atan2(s,c)+(u()<.5?Math.PI:0),gi.indexOf(vi(u())),xi(e[4])])}if(!Ct.length){for(let t of u.roads)if([`residential`,`service`].includes(t.k)&&!t.b)for(let r=0;r+1<t.p.length;r++){let[i,a]=[t.p[r],t.p[r+1]],o=Math.hypot(a[0]-i[0],a[1]-i[1]),s=(a[0]-i[0])/o,c=(a[1]-i[1])/o;for(let a=5;a<o-5;a+=6){if(e()>.42||t.k===`service`&&(r===0&&a<14||r+2===t.p.length&&a>o-14))continue;let l=H(t)/2-(t.k===`service`?-.8:.9),u=i[0]+s*a+c*l,d=i[1]+c*a-s*l;if(!(y(u,d,s,c)||d<0&&x(u)<.5||!d5(u,d,5)||!f5(u,d,1.2)||ne(u,d)<4||T.hit(u,d))&&!(mt(u,d,e=>!e.r||e.r!==t&&H(e.r)>3.5)<1)){{let e=C(Math.round(u*10)^Math.imul(Math.round(d*10),7919));n.push([u,d,Math.atan2(s,c),gi.indexOf(vi(e())),bi(e())])}T.add(u,d)}}}}let{auta:R,kont:z}=Ct.length?s5({gear:l,strom:(e,t)=>j.near(e,t).some(n=>Math.hypot(n[0]-e,n[1]-t)<2.2),plot:e=>F.near(e[0],e[1]).some(t=>D(e[0],e[1],t.a,t.b)[0]<2),auto:(e,t)=>M.near(e,t).some(n=>Math.hypot(n[0]-e,n[1]-t)<3.4),roh:(e,t)=>v.near(e,t).some(n=>Math.hypot(n.p[0]-e,n.p[1]-t)<n.r),perona:Ei,inMap:d5}):{auta:[],kont:[]};n.push(...R);{let t=0;for(let n of u.roads)if([`residential`,`footway`].includes(n.k)&&!n.b)for(let i=0;i+1<n.p.length;i++){let a=x(n.p[i][0])>.5;if(e()>(a?.14:.3)||!a&&t>=46)continue;let o=e(),s=n.k===`footway`?0:H(n)/2+1,c=n.p[i],l=n.p[i+1],u=Math.hypot(l[0]-c[0],l[1]-c[1])||1,d=w(c[0],l[0],o)-(l[1]-c[1])/u*s,f=w(c[1],l[1],o)+(l[0]-c[0])/u*s;!a&&f<100||a&&!fn(d,f)||!d5(d,f,8)||!f5(d,f,.5)||!ti(d,f,.4)||M.near(d,f).some(e=>{let t=N(e[0],e[1],e[2],2.2);return D(d,f,t[0],t[1])[0]<1.6})||(r.push([d,f,e()*6]),a||t++)}}for(let t=S+4;t<Math.min(d.x1-4,226);t+=1)for(let n=0;n<9;n++){let r=14+n*9.5+t*7%3,a=11+n*5%4;if((Math.round(t-S)+n*5)%a)continue;let o=Math.max(d.z0+4,-326),s=-62;for(;s>o&&Y(t,s)<r;)--s;if(s<=o||(Y(t,s-5)-Y(t,s+5))/10<.95||mt(t,s+6)<2)continue;let c=w(6.5,9.5,e());i.push([t+(e()-.5)*4,r-1,s-1.5+(e()-.5)*3.5,c,w(6.5,9,e()),w(5,7,e()),e()*5|0,(e()-.5)*.7+(e()<.5?Math.PI:0)])}return{stromy:a,lampy:t,auta:n,lide:r,skaly:i,kont:z}}var h5=1300,g5=700,_5=1e3,v5=e=>Uint8Array.from(atob(e),e=>e.charCodeAt(0)),y5=class{site;all=!1;podil=0;got=new Set;asked=new Map;job=null;known;names;inbox=[];lost=0;constructor(e){this.site=e;let t=u.pre.useky;this.known=t.map(e=>{let[t,n]=e.split(`,`).map(Number);return{k:e,i:t,j:n}}),this.names=new Set(t)}gap(e,t,n){return Math.hypot(Math.max(0,d.x0+e.i*600-t,t-d.x0-(e.i+1)*600),Math.max(0,d.z0+e.j*600-n,n-d.z0-(e.j+1)*600))}ask(e){this.got.has(e)||(this.asked.get(e)??0)>performance.now()||(this.asked.set(e,1/0),fetch(`./mapa/${e.replace(`,`,`_`)}.json?${u.pre.verze}`).then(e=>{if(!e.ok)throw Error(String(e.status));return e.json()}).then(t=>{this.inbox.push({k:e,raw:t})},()=>{this.asked.set(e,performance.now()+2e3),this.lost++}))}open({k:e,raw:t}){let[n,r]=e.split(`,`).map(Number),i=d.x0+n*600,a=d.z0+r*600,o=v5(t.s),s=new DataView(o.buffer),c=[];for(let e=0;e<o.length;e+=6)c.push({x:i+s.getUint16(e,!0)/100,z:a+s.getUint16(e+2,!0)/100,s:o[e+4]/50,t:o[e+5]&3,c:o[e+5]>>2});let l=new Uint8Array(120**2),u=0;for(let[,e,n]of t.g.matchAll(/([a-e])(\d*)/g)){let t=u+ +(n||1);l.fill(`abcde`.indexOf(e),u,t),u=t}nn({k:e,b:t.b,dem:new Int16Array(v5(t.dem).buffer),cover:l,stromy:c,lampy:t.lampy,auta:t.auta,lide:t.lide,skaly:t.skaly,kont:t.kont,plochy:t.plochy}),this.got.add(e)}ready(e){for(let t=-1;t<2;t++)for(let n=-1;n<2;n++){let r=e.i+t+`,`+(e.j+n);if(this.names.has(r)&&!this.got.has(r))return!1}return!0}step(e,t,n,r){let i=performance.now(),a=this.known.map(n=>({q:n,d:this.gap(n,e,t)})).sort((e,t)=>e.d-t.d);for(let{q:e,d:t}of a)(t<h5||this.all)&&this.ask(e.k);if(!this.all)for(let{q:e,d:t}of a)t>_5&&this.site.has(e.k)&&this.site.drop(e.k);if(a.some(({q:e,d:t})=>t<420&&!this.site.has(e.k))&&(n=Math.max(n,12)),this.job){let e=this.job;a.find(t=>t.q.k===e.k).d>_5&&!this.all&&(this.job=null)}do{let e=this.inbox.pop();if(e)this.open(e);else{if(!this.job){let e=a.find(({q:e,d:t})=>(t<g5||this.all)&&!this.site.has(e.k)&&this.ready(e));if(!e)break;this.job={k:e.q.k,it:this.site.make(e.q.k)}}this.job.it.next().done&&(this.job=null)}}while(performance.now()-i<n);{let e=a.filter(e=>e.d<=Math.max(r,420)),t=a.filter(e=>e.d<=Math.max(r,420)+600);this.podil=t.filter(e=>this.got.has(e.q.k)).length/(t.length||1)*.4+e.filter(e=>this.site.has(e.q.k)).length/(e.length||1)*.6}return a.every(({q:e,d:t})=>t>r||this.site.has(e.k))}async data(){for(let e of this.known)this.ask(e.k);for(;this.got.size<this.known.length;){for(await new Promise(e=>setTimeout(e,30));this.inbox.length;)this.open(this.inbox.pop());for(let e of this.known)this.ask(e.k)}}async loadAll(){for(this.all=!0;this.known.some(e=>!this.site.has(e.k));)this.step(0,0,200,0),await new Promise(e=>setTimeout(e,0))}get stav(){return{podil:this.podil,stazeno:this.got.size,postaveno:this.known.filter(e=>this.site.has(e.k)).length,celkem:this.known.length,stavi:this.job?.k??null,chyby:this.lost}}},b5=0xe321429;function x5(e,t,n,r,i){let a=n[0]-t[0],o=n[2]-t[2],s=Math.hypot(a,o),c=Math.hypot(s,n[1]-t[1])||1,l=s>.01?-o/s*r:r,u=s>.01?a/s*r:0,d=s>.01?-(n[1]-t[1])/c*(a/s)*r:0,f=s/c*r,p=s>.01?-(n[1]-t[1])/c*(o/s)*r:r,m=(e,t,n)=>[e[0]+l*t+d*n,e[1]+f*n,e[2]+u*t+p*n],h=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let r=0;r<4;r++){let[a,o]=h[r],[s,c]=h[(r+1)%4];e.quad(m(t,a,o),m(t,s,c),m(n,s,c),m(n,a,o),i),e.quad(m(n,a,o),m(n,s,c),m(t,s,c),m(t,a,o),i)}}function S5(e,t,n,r,i=e,a=e){for(let o of cr){if(!o.air||!r(...o.p[o.p.length>>1]))continue;let s=[0];for(let e=1;e<o.p.length;e++)s.push(s[e-1]+Math.hypot(o.p[e][0]-o.p[e-1][0],o.p[e][1]-o.p[e-1][1]));let c=s[s.length-1],l=(e,t=0,n=0)=>{let r=1;for(;r<s.length-1&&s[r]<e;)r++;let i=o.p[r-1],a=o.p[r],c=s[r]-s[r-1]||1,l=(e-s[r-1])/c;return[w(i[0],a[0],l)-(a[1]-i[1])/c*t,w(o.y[r-1],o.y[r],l)+n,w(i[1],a[1],l)+(a[0]-i[0])/c*t]},u=(e,t)=>[e[0],e[1]+t,e[2]],d=0;for(let n=0;n+1<o.p.length;n++){let r=o.r[n],c=o.r[n+1],l=o.l[n+1],f=o.l[n],p=d+(s[n+1]-s[n])/8;o.rail?a.quad(u(r,.03),u(c,.03),u(l,.03),u(f,.03),`#b0a18a`):o.foot?a.quad(u(r,.03),u(c,.03),u(l,.03),u(f,.03),`#d9cdb2`):t.quad(u(r,.03),u(c,.03),u(l,.03),u(f,.03),`#fff`,[[.15,d],[.15,p],[.85,p],[.85,d]]),d=p,e.quad(u(f,-1.1),u(l,-1.1),u(c,-1.1),u(r,-1.1),`#8f8a80`);for(let[e,t,n]of[[r,c,1],[l,f,-1]]){let n=Math.hypot(t[0]-e[0],t[2]-e[2])||1,r=Math.max(1,Math.round(n)),a=-(t[2]-e[2])/n*.45,o=(t[0]-e[0])/n*.45,s=n=>[w(e[0],t[0],n/r),w(e[1],t[1],n/r),w(e[2],t[2],n/r)];for(let e=0;e<r;e++){let t=s(e),n=s(e+1),r=(t[0]+n[0])/2+a,c=(t[2]+n[2])/2+o,l=(t[1]+n[1])/2;wr(r,c).some(e=>Math.abs(e-l)<.4)||mt(r,c,e=>!!e.r&&!e.r.b&&!e.r.tn&&V.includes(e.r.k)&&Math.abs(q(e.a)-l)<.5)<0||i.quad(u(t,-1.1),u(n,-1.1),u(n,.03),u(t,.03),`#a9a59a`)}}}if(o.rail){let t=e=>{let t=l(e)[1],n=0;for(let r of[-1.25,0,1.25]){let i=l(e,r);for(let e of wr(i[0],i[2]))e-t<.7&&(n=Math.max(n,e-t))}return n};for(let n=.4;n<c;n+=.9){let r=Math.max(t(n-.2),t(Math.min(c,n+.2)))+.05,i=l(n-.2,1.25,r),a=l(n+.2,1.25,r),o=l(n+.2,-1.25,r),s=l(n-.2,-1.25,r);e.quad(i,a,o,s,`#6d6052`)}let n=Math.ceil(c/1.5),r=Array.from({length:n+1},(e,r)=>t(c*r/n)+.12);for(let t of[-.75,.75])for(let i=0;i<n;i++){let a=.09,o=c*i/n+.01,s=c*(i+1)/n;e.quad(l(o,t+a,r[i]),l(s,t+a,r[i+1]),l(s,t-a,r[i+1]),l(o,t-a,r[i]),`#a9a4a0`)}}let f=-9,p=0;for(let t=2;t<c-2;t+=2){let r=l(t),i=Y(r[0],r[2]),a=ne(r[0],r[2])<2;if(a&&(p+=2),o.id===b5&&a||r[1]-1.1-i<2.6||t-f<(a?60:22)||f<0&&t<9)continue;let s=(o.foot?[0]:[-o.w*.55,o.w*.55]).map(e=>l(t,e));if(s.some(e=>mt(e[0],e[2])<1.6))continue;f=t;let c=l(t+1),u=-Math.atan2(c[2]-r[2],c[0]-r[0]);if(a){let t=Math.min(i,-2);e.box(r[0],t,r[2],2.6,r[1]-1.1-t,o.w*2+.6,`#b3a893`,u),n([s[0][0],s[0][2]],[s[s.length-1][0],s[s.length-1][2]],1.3,t,r[1]-1.6)}else for(let t of s)e.box(t[0],i-.6,t[2],1,r[1]-.5-i,1,`#b9b4a8`,u),n([t[0],t[2]],[t[0],t[2]],.7,i-1,r[1]-1.6)}if(o.rail&&p>60){let t=0,n=c;for(;t<c&&ne(...C5(l(t)))>6;)t+=2;for(;n>0&&ne(...C5(l(n)))>6;)n-=2;let r=Math.max(4,Math.round((n-t)/7)),i=4.4,a=`#8c5a44`;for(let s of[-o.w+.1,o.w-.1])for(let o=0;o<r;o++){let c=w(t,n,o/r),u=w(t,n,(o+1)/r),d=(c+u)/2;x5(e,l(c,s,.2),l(u,s,.2),.22,a),x5(e,l(c,s,i),l(u,s,i),.24,a),x5(e,l(c,s,.2),l(d,s,i),.13,a),x5(e,l(d,s,i),l(u,s,.2),.13,a),x5(e,l(c,s,.2),l(c,s,i),.12,a)}}if(o.id===b5){let t=0,n=c;for(;t<c&&ne(...C5(l(t)))>3;)t+=1;for(;n>0&&ne(...C5(l(n)))>3;)--n;let r=`#cdd3d1`,i=e=>76*e*(1-e)+.2;for(let a of[-o.w-.35,o.w+.35])for(let o=0;o<18;o++){let s=o/18,c=(o+1)/18,u=l(w(t,n,s),a,i(s));x5(e,u,l(w(t,n,c),a,i(c)),.42,r),o&&x5(e,l(w(t,n,s),a,0),u,.11,`#aab2b2`)}for(let a=4;a<=14;a++){let s=a/18,c=w(t,n,s);x5(e,l(c,-o.w-.35,i(s)),l(c,o.w+.35,i(s)),.16,r),a<14&&x5(e,l(c,-o.w-.35,i(s)),l(w(t,n,(a+1)/18),o.w+.35,i((a+1)/18)),.1,r)}}}let o=u.cable;if(o&&r((o[0][0]+o[1][0])/2,(o[0][1]+o[1][1])/2)){let[t,n]=o,r=Math.hypot(n[0]-t[0],n[1]-t[1]),i=(n[0]-t[0])/r,a=(n[1]-t[1])/r,s=Y(...t)+16,c=Y(...n)+13,l=(e,r,o=0)=>[w(t[0],n[0],e)-a*r,w(s,c,e)-Math.sin(e*Math.PI)*6+o,w(t[1],n[1],e)+i*r],u=-Math.atan2(a,i);for(let t of[-2.2,2.2])for(let n=0;n<24;n++)x5(e,l(n/24,t),l((n+1)/24,t),.07,`#4b5257`);for(let[t,n]of[[.33,-2.2],[.67,2.2]]){let r=l(t,n);e.box(r[0],r[1]-1.7,r[2],.14,1.7,.14,`#4b5257`),e.box(r[0],r[1]-4.2,r[2],3.2,.9,2,`#d8402e`,u),e.box(r[0],r[1]-3.3,r[2],3.1,1.2,1.9,`#26313b`,u),e.box(r[0],r[1]-2.1,r[2],3.3,.25,2.1,`#e9e6df`,u)}for(let t of[1]){let n=l(t,0),r=Y(n[0],n[2]);for(let n of[-2.2,2.2]){let i=l(t,n);e.box(i[0],r,i[2],.5,i[1]-r,.5,`#8f979c`,u)}e.box(n[0],n[1],n[2],.5,.5,5.4,`#8f979c`,u)}}}var C5=e=>[e[0],e[2]],w5=`#fbcb6b`,T5=`#f6d695`,E5=`#f7f0df`,e7=`#5d3a28`,t7=`#37475a`,n7=`#666b75`,r7=`#7d848d`,i7=`#8fa9ac`,a7=`#77736c`,o7=`#6f655f`;function s7(e,t,n,r,i){let a=Math.cos(r),o=Math.sin(r),s=(e,r,s)=>[t+e*a+r*o,i+s,n-e*o+r*a],c=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],u=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],d=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},f=(e,t,n,r,i,f)=>{let p=d(u(c(n,t),c(r,t)));l(p,c(t,f))<0&&([n,r]=[r,n],p=[-p[0],-p[1],-p[2]]);let m=Math.abs(p[1])>.999?[a,0,-o]:d(u([0,1,0],p)),h=u(p,m),g=s(0,0,0),_=e=>[l(c(e,g),m)/4,l(c(e,g),h)/4];e.tri(t,n,r,i,_(t),_(n),_(r))},p=(e,t,n,r,i,a,o)=>{f(e,t,n,r,a,o),f(e,t,r,i,a,o)},m=(e,t,n,i,a,o,c,l,u=1,d=u)=>{let f=s((t+n)/2,(i+a)/2,o);e.box(f[0],f[1],f[2],n-t,c,a-i,l,r,u,d)},h=(t,n,r,i,a,o)=>{m(e.misc,t,n,r,i,.5,a-.5,o),m(e.misc,t-.12,n+.12,r-.12,i+.12,-4,4.7,a7)},g=(t,n,r,i,a,o,c,l,u,d,h=w5,g=.6)=>{let[_,v,y,b]=c===`u`?[t-g,n+g,r-g,i+g]:[r-g,i+g,t-g,n+g],x=(y+b)/2,S=(e,t,n)=>c===`u`?s(e,t,n):s(t,e,n),C=S((_+v)/2,x,a-1),w=S(_+l,x,o),T=S(v-u,x,o);for(let t of[y,b])p(e.tiles,S(_,t,a),S(v,t,a),T,w,d,C);l?f(e.tiles,S(_,y,a),S(_,b,a),w,d,C):f(e.misc,S(_+g,y,a),S(_+g,b,a),S(_+g,x,o),h,C),u?f(e.tiles,S(v,y,a),S(v,b,a),T,d,C):f(e.misc,S(v-g,y,a),S(v-g,b,a),S(v-g,x,o),h,C),l||p(e.tiles,S(_,y,a),S(_,b,a),S(_,b,a-.02),S(_,y,a-.02),d,C),m(e.misc,t-g,n+g,r-g,i+g,a-.28,.28,e7)},_=(e,t,n,r,i,a,o)=>t.forEach((c,l)=>{let u=t[(l+1)%t.length];f(e,s(c[0],c[1],n),s(u[0],u[1],n),s(r,i,a),o,s(r,i,n))}),v=(e,t,n,r,i)=>e===`V`?s(t+i,n,r):e===`Z`?s(t-i,n,r):e===`S`?s(n,t-i,r):s(n,t+i,r),y=(t,n,r,i,a,o,s=.09)=>{let c=Math.hypot(i[0]-r[0],i[1]-r[1])||1,l=-(i[1]-r[1])/c*a/2,u=(i[0]-r[0])/c*a/2;p(e.misc,v(t,n,r[0]-l,r[1]-u,s),v(t,n,i[0]-l,i[1]-u,s),v(t,n,i[0]+l,i[1]+u,s),v(t,n,r[0]+l,r[1]+u,s),o,v(t,n,r[0],r[1],-5))},b=(e,t,n,r,i)=>{let a=n/2;if(!i)return[[e-a,t],[e+a,t],[e+a,t+r],[e-a,t+r]];let o=Math.min(a,r*.6),s=[[e-a,t],[e+a,t]];for(let n=0;n<=6;n++){let i=n/6*Math.PI;s.push([e+Math.cos(i)*a,t+r-o+Math.sin(i)*o])}return s};return{at:s,box:m,hmota:h,strecha:g,jehlan:_,okno:(t,n,r,i,a,o,s=!1,c=E5,l=2)=>{let u=(a,o,s)=>{for(let c=1;c+1<a.length;c++)f(e.misc,v(t,n,a[0][0],a[0][1],o),v(t,n,a[c][0],a[c][1],o),v(t,n,a[c+1][0],a[c+1][1],o),s,v(t,n,r,i,-5))};u(b(r,i-.16,a+.44,o+.36,s),.07,c),u(b(r,i,a,o,s),.13,t7);for(let e=1;e<l;e++){let u=r-a/2+a*e/l;y(t,n,[u,i],[u,i+o*(s?.9:1)],.1,c,.17)}o>1.3&&y(t,n,[r-a/2,i+o*.58],[r+a/2,i+o*.58],.1,c,.17)},tram:y,hrazdeni:(e,t,n,r,i,a,o,s=!1)=>{for(let o of[i,a])y(e,t,[n,o],[r,o],.26,e7);for(let c=0;c<=o;c++){let l=n+(r-n)*c/o;if(y(e,t,[l,i],[l,a],.2,e7),s&&c<o){let s=n+(r-n)*(c+1)/o;y(e,t,[l,i],[s,a],.13,e7,.08),y(e,t,[l,a],[s,i],.13,e7,.08)}}},narozi:(e,t,n,r,i,a)=>{for(let o=i,s=0;o<a-.4;o+=.62,s++){let i=s%2?.5:.85;y(e,t,[n,o+.25],[n+r*i,o+.25],.48,E5,.06)}},osm:(t,n,r,i,a,o,c,l,u=0)=>{let d=e=>Array.from({length:8},(r,i)=>{let a=(i+.5)*Math.PI/4;return[t+Math.cos(a)*e,n+Math.sin(a)*e]}),f=(e,r,i,a,o,c)=>{let l=d(r),u=d(a);l.forEach((r,a)=>{let d=(a+1)%8;p(e,s(r[0],r[1],i),s(l[d][0],l[d][1],i),s(u[d][0],u[d][1],o),s(u[a][0],u[a][1],o),c,s(t,n,i))})};u&&f(e.misc,r*.35,i-u,r,i,o),f(e.misc,r,i,r,i+a,o),f(e.misc,r+.25,i+a-.15,r+.25,i+a+.1,e7),f(e.misc,r+.25,i+a+.1,r*.85,i+a+c*.55,i7),f(e.misc,r*.85,i+a+c*.55,r*.3,i+a+c,i7),_(e.misc,d(r*.3),i+a+c,t,n,i+a+c+l,i7)},tri:f,quad:p}}var c7=.108,l7=(e,t)=>t.reduce((t,[n,r])=>t+e.zem(-980+n*Math.cos(c7)+r*Math.sin(c7),627-n*Math.sin(c7)+r*Math.cos(c7)),0)/t.length;function u7(e,t){let n=e=>e.reduce((t,n,r)=>{let i=e[(r+1)%e.length];return t+n[0]*i[1]-i[0]*n[1]},0),r=(n,r,i,a=!1)=>{for(let[o,s,c]of r1.triangulateShape(n.map(e=>new X(e[0],e[1])),[])){let l=[n[o],n[s],n[c]];(l[1][0]-l[0][0])*(l[2][1]-l[0][1])-(l[1][1]-l[0][1])*(l[2][0]-l[0][0])>0!==a&&l.reverse();let[u,d,f]=l.map(e=>[e[0],t+r,e[1]]);e.misc.tri(u,d,f,i)}},i=(n,r)=>{let i=Math.hypot(r[0]-n[0],r[1]-n[1])||1,a=(r[0]-n[0])/i,o=(r[1]-n[1])/i,s=(e,r,i)=>[n[0]+a*e+o*i,t+r,n[1]+o*e-a*i],c=(t,n,r,i,a,o,c,l)=>e.misc.quad4(s(n,i,c),s(t,r,c),s(t,o,c),s(n,a,c),l);return{l:i,at:s,r:-Math.atan2(o,a),ctyr:c,q:(e,t,n,r,i,a=.08)=>c(e,t,n,n,r,r,a,i)}},a=e=>n(e)>0?e:[...e].reverse();return{deska:r,stena:i,ven:a,hranol:(e,t,n,o,s,c=``)=>{let l=a(e);l.forEach((e,r)=>{let a=i(e,l[(r+1)%l.length]);a.q(0,a.l,t,n,o,0)}),r(l,n,s),c&&r(l,t,c,!0)},atika:(t,n,r,o)=>{let s=a(t);s.forEach((t,a)=>{let c=i(t,s[(a+1)%s.length]),l=c.at(c.l/2,n,-.2);e.misc.box(l[0],l[1],l[2],c.l,r,.4,o,c.r)})},kvadr:(n,r,i,a,o,s,c,l=0)=>e.misc.box(n,t+i,r,a,o,s,c,l),kruh:(e,t,n,r=28)=>Array.from({length:r},(i,a)=>[e+Math.cos(a/r*2*Math.PI)*n,t+Math.sin(a/r*2*Math.PI)*n]),zdi:(t,n=[])=>t.forEach((r,i)=>{n.includes(i)||e.zed(r,t[(i+1)%t.length])})}}var d7=(e,t)=>t.reduce((t,n)=>t+e.zem(n[0],n[1]),0)/t.length,f7=`#f1eee7`,p7=`#eadfc3`,m7=`#ddcfae`,h7=`#a3a9ae`,g7=`#7f868d`,_7=`#c4674f`,v7=`#e4e4df`,y7=`#4d6474`,b7=`#a9c653`,x7=(e,t)=>{let n=t.p[9],r=t.p[8];return s7(e,n[0],n[1],-Math.atan2(r[1]-n[1],r[0]-n[0]),d7(e,t.p))},S7=`#f4ecda`,C7=`#cfa795`,w7=`#dcbcab`,T7=`#dd7049`,E7=`#8fa3ae`,e9=(e,t)=>{let[n,r,i,a]=t.p;return{P:s7(e,(n[0]+r[0]+i[0]+a[0])/4,(n[1]+r[1]+i[1]+a[1])/4,-Math.atan2(i[1]-a[1],i[0]-a[0]),d7(e,t.p)),l:Math.hypot(i[0]-a[0],i[1]-a[1])/2,w:Math.hypot(a[0]-n[0],a[1]-n[1])/2}},t9={55855582:function(e){let t=s7(e,-980,627,c7,l7(e,[[0,-8],[0,8],[8,0],[-8,10]])),{box:n,hmota:r,strecha:i,jehlan:a,okno:o,tram:s,hrazdeni:c,narozi:l,osm:u}=t;r(-9,10.4,-10.4,6.8,9.2,w5),n(e.misc,-9,0,-10.4,6.8,9.2,2.6,w5),n(e.misc,-9.3,0,-10.6,7,11.8,.3,r7),i(-1.5,10.4,-10.4,6.8,9.2,14,`v`,0,0,o7);for(let e of[-6.6,-1.8,3])o(`V`,10.4,e,1.2,3.3,3.1,!0,E5,4),o(`V`,10.4,e,6,2,2.3,!0,e7,3);for(let e of[-8.6,-4.2,.6,5])o(`V`,10.4,e,6.1,.8,1.8,!1,e7,1);s(`V`,10.4,[-10.4,4.85],[6.8,4.85],.4,E5),c(`V`,10.4,-9.6,6,5.35,8.9,12),s(`V`,10.4,[-9.6,5.95],[6,5.95],.16,e7),i(4.5,10.7,-3.6,0,9.2,11.6,`u`,0,0,o7,w5,.4),s(`V`,10.75,[-3.4,9.4],[-1.8,11.3],.2,e7),s(`V`,10.75,[-.2,9.4],[-1.8,11.3],.2,e7),s(`V`,10.75,[-1.8,9.4],[-1.8,11.2],.18,e7),i(-9,1,-3.8,.2,11.8,13.6,`u`,0,0,o7,w5,.4),o(`Z`,-9,-1.8,8,1.6,2.2);for(let e of[-7.5,-1.8,4])o(`Z`,-9,e,1.4,1.5,2.2);for(let e of[-7.5,4])o(`Z`,-9,e,5.4,1.3,1.9);for(let[t,a,c]of[[-15.2,-9.4,-4.4],[6.9,13,-6]]){let u=(t+a)/2;r(c,11.2,t,a,10.2,w5),i(c,11.2,t,a,10.2,14.6,`u`,0,0,o7,e7,1),o(`V`,11.2,u,1.1,1.9,2.9,!0,E5,2),o(`V`,11.2,u,5,2.4,2.1,!1,E5,3),s(`V`,11.2,[t,4.4],[a,4.4],.3,E5),l(`V`,11.2,t,1,.8,7.4),l(`V`,11.2,a,-1,.8,7.4),n(e.misc,11.1,12,t-.4,a+.4,7.6,2.7,e7);for(let e of[-1.3,0,1.3])o(`V`,12,u+e,8.1,.8,1.7,!1,w5,1)}for(let e of[3.8,7.4])o(`S`,-15.2,e,1.3,1.3,2.2,!0),o(`S`,-15.2,e,5.2,1.3,2.1);for(let e of[1.3,5.2])o(`J`,13,8.6,e,1.3,2.1,e<2);for(let n of[-9.7,6]){u(10.6,n,1.75,5,5.1,w5,1.8,1.9,1.7);let r=t;for(let e of[-1,0,1])r.okno(`V`,12.21,n+e*1.02,6.2,.75,2,!1,e7,1);r.box(e.misc,10,12.3,n-1.5,n+1.5,5.1,.35,e7),r.box(e.misc,10,12.3,n-1.5,n+1.5,8.9,.3,e7)}r(-13.3,.5,5.9,18.2,10,w5),i(-13.3,.5,5.9,18.2,10,14.6,`u`,0,5,o7),r(-3.4,3.1,13,19.8,11.6,w5),r(3.1,6.1,12.5,16.8,5.2,w5),i(3.1,6.1,13,16.8,5.2,6.8,`u`,.01,1.8,o7),a(e.tiles,[[-4,12.4],[3.7,12.4],[3.7,20.4],[-4,20.4]],11.6,-.15,16.4,18,n7),n(e.misc,-4,3.7,12.4,20.4,11.35,.28,e7);{let n=t.at(-.15,16.4,17.7);e.misc.box(n[0],n[1],n[2],.16,1.5,.16,i7,c7)}for(let e of[1.3,4.9,8.2]){for(let t of[-11.4,-8.4,-5.4])e<8&&o(`J`,18.2,t,e,1.3,2.1,e<2);for(let t of[-1.7,1.4])o(`J`,19.8,t,e,1.15,2,e<2);o(`V`,3.1,18.4,e,1.1,1.9)}s(`J`,18.2,[-13.3,4.3],[-3.4,4.3],.3,E5),c(`J`,18.2,-13.2,-3.6,8.2,9.6,7,!0),c(`J`,19.8,-3.3,3,10.5,11.3,5,!0),l(`J`,19.8,-3.4,1,.8,10),l(`J`,19.8,3.1,-1,.8,10);for(let e of[-10.5,-6.8])i(e-1.1,e+1.1,14.5,17.6,11.2,12.7,`v`,0,0,n7,t7,.15);r(-4.4,2.4,-19.8,-13,21.4,w5);for(let[e,t,n,r]of[[`V`,2.4,-19.8,-13],[`Z`,-4.4,-19.8,-13],[`S`,-19.8,-4.4,2.4],[`J`,-13,-4.4,2.4]]){let i=(n+r)/2;l(e,t,n,1,.8,18.4),l(e,t,r,-1,.8,18.4);for(let n of[2,6,10,13.6])o(e,t,i,n,.95,1.7,n>9);o(e,t,i,16.4,1,1,!0,E5,1)}n(e.misc,-4.8,2.8,-20.2,-12.6,18.2,.5,E5),n(e.misc,-4.75,2.75,-20.15,-12.65,18.7,3,w5);for(let[e,t,n,r]of[[`V`,2.75,-20.15,-12.65],[`Z`,-4.75,-20.15,-12.65],[`S`,-20.15,-4.75,2.75],[`J`,-12.65,-4.75,2.75]])for(let i of[-1.7,0,1.7])o(e,t,(n+r)/2+i,19.2,1.15,1.9,!0,e7,1);n(e.misc,-5.1,3.1,-20.5,-12.3,21.6,.35,E5);for(let e of[-4.7,2.7])for(let t of[-20.1,-12.7])u(e,t,.7,20.6,1.5,w5,.9,.9);{let n=e=>[[-1-e,-16.4-e],[-1+e,-16.4-e],[-1+e,-16.4+e],[-1-e,-16.4+e]],r=(r,i,a,o)=>{let s=n(r),c=n(a);s.forEach((n,r)=>{let a=(r+1)%4;t.quad(e.tiles,t.at(n[0],n[1],i),t.at(s[a][0],s[a][1],i),t.at(c[a][0],c[a][1],o),t.at(c[r][0],c[r][1],o),n7,t.at(-1,-16.4,i))})};r(3.7,21.95,2.1,25.6),r(2.1,25.6,.85,31)}u(-1,-16.4,.95,31,1.7,i7,1.2,2.6),n(e.misc,10.4,14.6,-8.4,12.6,-4,5,`#5f5d59`),n(e.misc,10.4,14.6,-8.4,12.6,1,.12,`#cfc3ae`),n(e.misc,14.3,14.8,-8.6,12.8,1.05,.22,E5),n(e.misc,10.4,14.8,12.4,12.8,1.05,.22,E5);for(let t=0;t<5;t++)n(e.misc,11.4,13.4,-8.4-.42*(t+1),-8.4-.42*t,-2,3-.2*(t+1),`#b9b0a0`);for(let t=-8;t<=12.5;t+=2.05)n(e.detail,14.5,14.6,t-.05,t+.05,1.27,.85,`#33363a`);n(e.detail,14.5,14.6,-8.4,12.6,2.08,.08,`#33363a`);for(let t of[-3.6,1,5.4,9.8])n(e.misc,12.35,12.45,t-.05,t+.05,1.1,2.3,e7),a(e.misc,[[11,t-1.4],[13.8,t-1.4],[13.8,t+1.4],[11,t+1.4]],3.1,12.4,t,3.95,`#efe6c8`),n(e.detail,11.8,13,t-.6,t+.6,1.1,.75,`#8a5f3f`);{let n=(e,n)=>{let r=t.at(e,n,0);return[r[0],r[2]]};e.zed(n(14.6,-8.4),n(14.6,12.6)),e.zed(n(10.4,-10.5),n(14.6,-8.4)),e.zed(n(14.6,12.6),n(8.7,12.6))}},0xd884935:function(e){let t=s7(e,-980,627,c7,l7(e,[[-28,-15],[-26,12],[-8,-15],[-20,18]])),{at:n,box:r,hmota:i,okno:a,tram:o,hrazdeni:s,quad:c,tri:l}=t,u=11.6,d=n(-22,-4,-30);i(-30.8,-4.4,-19.8,-10.8,u,T5),i(-30.8,-19,-19.8,6,u,T5),i(-34.4,-17.1,1.3,22.7,u,T5),i(-19,-13.3,5.9,18.2,u,T5);let f=(t,r,i,a,o,s,l=n7)=>c(e.tiles,n(t[0],t[1],o),n(r[0],r[1],o),n(i[0],i[1],s),n(a[0],a[1],s),l,d),p=15.2;f([-31.3,-20.3],[-4.4,-20.3],[-4.4,-15.2],[-26,-15.2],u,p),f([-31.3,-20.3],[-31.3,8],[-26,8],[-26,-15.2],u,p),l(e.misc,n(-4.4,-19.8,u),n(-4.4,-15.2,u),n(-4.4,-15.2,p),T5,n(-10,-15,u)),r(e.misc,-26,-4.4,-15.2,-10.8,u,2.6999999999999997,T5),r(e.misc,-26,-19,-15.2,6,u,2.6999999999999997,T5),r(e.misc,-26,-4.2,-15.2,-10.5,14.299999999999999,.25,r7),r(e.misc,-26,-18.7,-15.2,6,14.299999999999999,.25,r7),r(e.misc,-26.2,-4.4,-15.35,-15.05,14.25,1,n7),r(e.misc,-26.15,-25.85,-15.2,1.5,14.25,1,n7),t.strecha(-34.4,-17.1,1.3,22.7,u,17,`v`,8,8,n7,T5,.5),t.strecha(-19,-13.3,5.9,18.2,11.4,14.4,`u`,0,0,n7,T5,.3);let m=(t,r)=>{let i=(e,i,a)=>t===`S`?n(r+a,-19.8+e,i):t===`Z`?n(r<1.3?-30.8+e:-34.4+e,r+a,i):n(r+a,22.7-e,i),a=i(.35,11.95,-1.35),o=i(.35,11.95,1.35),s=i(.35,13.95,0),c=i(3.2,13.95,0),u=i(1.5,10.6,0);l(e.misc,a,o,s,t7,u),l(e.tiles,a,s,c,n7,u),l(e.tiles,o,s,c,n7,u)};for(let e=0;e<6;e++)m(`S`,-27.6+e*4.2);for(let e of[-15,-10.6,-6.2,-1.8,6,12,18])m(`Z`,e);for(let e of[-30,-25.8,-21.6])m(`J`,e);let h=(t,r,i,c,l)=>{s(t,r,i+.2,c-.2,10.25,11.15,Math.round((c-i)/1.5),!0),o(t,r,[i,4],[c,4],.22,`#d8a95a`);for(let o=0;o<l;o++){let s=i+(o+.5)*(c-i)/l;a(t,r,s,1.1,2,2.2,!0,e7,2);for(let i of[4.8,7.9])if(a(t,r,s,i,1.5,1.9,!1,E5,2),i<6){let a=t===`S`?n(s,r-.3,i-.25):t===`J`?n(s,r+.3,i-.25):n(t===`Z`?r-.3:r+.3,s,i-.25);e.detail.box(a[0],a[1],a[2],t===`S`||t===`J`?1.9:.4,.85,t===`S`||t===`J`?.4:1.9,e7,c7)}}};h(`S`,-19.8,-30.8,-4.4,6),h(`Z`,-30.8,-19.8,1.3,5),h(`Z`,-34.4,1.3,22.7,5),h(`J`,22.7,-34.4,-17.1,4),h(`J`,18.2,-17.1,-13.3,1),h(`S`,1.3,-34.4,-30.8,1);for(let e of[1.2,4.8,7.9]){for(let t of[-6,-1.5,3])a(`V`,-19,t,e,1.4,1.9);for(let t of[-16,-12])a(`J`,-10.8,t,e,1.4,1.9)}r(e.misc,-34.6,-25,22.7,24.9,3.6,.5,r7),r(e.misc,-34.6,-25,24.7,24.95,3.55,.6,e7);for(let t of[-34.2,-25.4])r(e.misc,t-.15,t+.15,24.4,24.7,-1,4.7,e7)},52107614:function(e){let t=d7(e,[[-1080,212],[-1010,200],[-985,245],[-900,230],[-860,200],[-945,240]]),n=u7(e,t),{hranol:r,atika:i,kvadr:a,kruh:o,stena:s,deska:c,zdi:l}=n,u=.112,d=[[-1113.3,199.6],[-1112,196.4],[-984.1,182],[-980.6,183.4],[-979.2,186.4],[-976.4,211.3],[-973.4,218.1],[-969.8,219.9],[-958.5,218.5],[-956.8,227.8],[-952,255.3],[-951,261.9],[-951.4,266.3],[-953.7,269.2],[-957.5,270.7],[-961.7,270.1],[-976.9,268.5],[-993,265.7],[-1003.2,263.2],[-1022.3,257.5],[-1037.6,251.5],[-1052.7,244.4],[-1068.4,235.5],[-1086.3,223.3],[-1104.7,208]],f=[[-1113.3,199.6],[-1112,196.4],[-984.1,182],[-980.6,183.4],[-979.2,186.4],[-976.4,211.3],[-1012,215.2],[-1037,217],[-1034,249.5],[-1037.6,251.5],[-1052.7,244.4],[-1068.4,235.5],[-1086.3,223.3],[-1104.7,208]];r([[-1037,217],[-976.4,211.3],[-973.4,218.1],[-969.8,219.9],[-958.5,218.5],[-956.8,227.8],[-952,255.3],[-1010,258.5],[-1016.5,256.5],[-1034,249.5]],-4,13.6,f7,v7),r(f,-4,16.6,f7,v7),r([[-1097.6,210.2],[-1088,199.2],[-1043.5,230],[-1052.5,242.8],[-1068,234]],16.6,20.3,g7,`#c9b49a`),r([[-1067,209],[-1059,196],[-1042,206.6],[-1051,219.3]],16.6,23,g7,`#c9b49a`),r([[-1011,189.5],[-987.5,187],[-985,205],[-1008.5,208]],16.6,18.2,f7,`#f4f4f0`);{let e=o(-1025.5,224.5,11.6,36);r(e,10,25,h7,`#eeeeea`),i(e,25,.35,g7);for(let t of[15.5,20.2])n.ven(e).forEach((e,n,r)=>{let i=s(e,r[(n+1)%r.length]);i.q(0,i.l,t,t+.16,g7,.05)})}for(let n=0;n<12;n++){let r=-1011.5+n*2.8,i=e=>215.3-(e+1012)*.11,a=(e,n,r)=>[e,t+n,i(e)+r];e.misc.quad4(a(r+.4,13.8,6.5),a(r+2.9,13.8,6.5),a(r+2.5,16.5,.1),a(r,16.5,.1),y7)}{let n=[[-1037.6,251.5],[-1022.3,257.5],[-1003.2,263.2],[-993,265.7],[-976.9,268.5],[-961.7,270.1]],r=[3,5.2,7.8,9,11,12.4],i=[[-1034,249.5],[-1016.5,253.1],[-1003,258],[-993,257.4],[-977,256.6],[-962,256]];for(let a=0;a<5;a++){let o=s(n[a+1],n[a]),c=e=>r[e];o.ctyr(0,o.l,-4,-4,c(a),c(a+1),0,p7),o.ctyr(0,o.l,c(a+1),c(a),c(a)+.45,c(a+1)+.45,.12,`#f6efdd`);let l=Math.round(o.l/3.2);for(let e=1;e<l;e++){let t=e*o.l/l;o.q(t-.05,t+.05,0,c(a+1)+(c(a)-c(a+1))*e/l-.2,m7,.05)}for(let e of[2.6,5.2,7.8])c(a)>e+.8&&o.q(0,o.l,e,e+.09,m7,.05);let u=s(n[a],n[a+1]);u.ctyr(0,u.l,c(a)-1.4,c(a+1)-1.4,c(a+1)+.45,c(a)+.45,-.25,p7);let d=n[a],f=n[a+1],p=i[a+1],m=i[a],h=(e,n=0)=>t+Math.max(.1,r[e]-1.3+n);e.misc.quad4([d[0],h(a),d[1]],[f[0],h(a+1),f[1]],[p[0],h(a+1),p[1]],[m[0],h(a),m[1]],`#9b9a98`)}}{let e=n.ven(o(-958.4,263.2,7.4,32)),t=e=>e[1]>268.4&&Math.abs(e[0]+959)<5.4;e.forEach((n,r)=>{let i=e[(r+1)%e.length],a=s(n,i),o=t([(n[0]+i[0])/2,(n[1]+i[1])/2]);for(let[e,t]of o?[[-4,11.4],[17.6,19]]:[[-4,19]])a.q(0,a.l,e,t,p7,0);for(let e=2.6;e<18.5;e+=2.6)(!o||e<11||e>17.7)&&a.q(0,a.l,e,e+.09,m7,.05);r%2&&!o&&a.q(0,.1,.4,18.8,m7,.05)}),c(e,19,`#eeeae0`),i(e,19,.35,`#f6efdd`),r(o(-958.4,262,5.4,16),11.4,17.6,`#3f464c`,`#3f464c`),c(e,11.45,`#8d8f8f`);for(let[e,t]of[[-1.4,.5],[2.2,.35]])a(-958.4+7*Math.cos(.55+e*.14),263.2+7*Math.sin(.55+e*.14),4,.9,13,t,g7,-.55-e*.14);a(-957.6,259,19,1.3,9.5,1.3,`#c9ced0`),a(-957.6,259,26,2.2,.3,2.2,`#8f979c`),a(-957.6,259,23,2.2,.3,2.2,`#8f979c`)}let p=[[-957.2,226.6],[-938,224.4],[-934.6,255.8],[-953,257.8]];r(p,5,6,`#b9bcbc`,h7,`#8f8f8c`),r([[-956.6,227.8],[-937.6,225.6],[-934.8,254.6],[-952.4,256.6]],6,10,`#7f9aa8`,h7),r(p,10,11,`#d9dad6`,v7),r([[-956.4,233.5],[-937.2,231.4],[-935.5,247.6],[-953.6,249.8]],11,13.6,f7,v7);for(let[e,t]of[[[-938,224.4],[-957.2,226.6]],[[-953,257.8],[-934.6,255.8]]]){let n=s(t,e);for(let e=1.2;e<n.l;e+=2.4)n.q(e-.08,e+.08,6,10,`#e9ebea`,-.7);n.q(0,n.l,7.9,8.05,`#e9ebea`,-.7),n.q(0,n.l,11,12,`#c9ced0`,.02)}let m=[[-938.8,216.5],[-874,209.2],[-874.9,201],[-877.4,198.6],[-876.1,189.8],[-879.3,159.7],[-850.4,156.5],[-849.5,165.2],[-843.8,167.1],[-842.7,164.1],[-840.7,163.8],[-834.2,220.9],[-851.3,232.4],[-843.5,248],[-857.6,254.1],[-888.3,264],[-920.6,269.5],[-932.9,270.4],[-934.4,257.5],[-937.4,226.3]];r(m,-4,14.2,f7,v7),i(m,14.2,.9,f7),r([[-879.6,159.4],[-850.2,156.2],[-849.3,165],[-878.6,168.4]],14.2,17,f7,`#f4f4f0`),r([[-939.2,216.2],[-923.2,214.4],[-921.6,229],[-937.6,230.8]],-4,16.4,_7,`#f4f4f0`),r([[-934.6,249.6],[-922.6,248.2],[-920.2,269.8],[-933.2,270.8]],-4,19,f7,h7),r([[-933.6,260.6],[-922.4,259.4],[-921.4,268.6],[-932.8,269.8]],19,19.8,g7,`#ead548`);{let e=[[-843.5,248],[-857.6,254.1],[-888.3,264],[-920.4,269.6]];for(let t=0;t<3;t++){let n=s(e[t],e[t+1]);n.q(0,n.l,-4,8.6,p7,.16),n.q(0,n.l,8.6,8.9,`#f6efdd`,.2);for(let e of[2.6,5.2])n.q(0,n.l,e,e+.09,m7,.2);let r=Math.round(n.l/3.2);for(let e=1;e<r;e++)n.q(e*n.l/r-.05,e*n.l/r+.05,0,8.5,m7,.2);for(let e=1;e*6.4<n.l;e++)n.q(e*6.4-.05,e*6.4+.05,8.9,14.2,`#cfcac0`,.05)}}{let e=[[-1037.6,251.5],[-1052.7,244.4],[-1068.4,235.5],[-1086.3,223.3],[-1104.7,208],[-1113.3,199.6]];for(let t=0;t<5;t++){let n=s(e[t],e[t+1]),r=Math.max(2,Math.round(n.l/3.4));n.ctyr(0,n.l,-4,-4,3.4-(t+1)*.2,3.4-t*.2,.14,p7),n.q(0,n.l,9.4,9.52,`#cfcac0`,.06);for(let e=1;e<r;e++)n.q(e*n.l/r-.05,e*n.l/r+.05,3.3,16.6,`#cfcac0`,.05);if(t<4){n.q(n.l*.15,n.l*.85,5.4,6.8,y7,.1);for(let e=1;e<5;e++)n.q(n.l*(.15+.14*e)-.05,n.l*(.15+.14*e)+.05,5.4,6.8,`#e9ebea`,.14)}}}{let e=s([-920.2,269.8],[-933.2,270.8]),t=s([-933.2,270.8],[-934.6,249.6]);for(let[n,r,i]of[[e,7.4,12.2],[t,2,9]]){n.q(r,i,.4,17.6,y7,.12);for(let e=3.4;e<17;e+=3)n.q(r,i,e,e+.16,`#e9ebea`,.17);n.q((r+i)/2-.08,(r+i)/2+.08,.4,17.6,`#e9ebea`,.17)}e.q(0,7,0,8.6,p7,.1)}{let e=s([-834.2,220.9],[-851.3,232.4]),t=s([-840.7,163.8],[-834.2,220.9]),n=s([-851.3,232.4],[-843.5,248]);for(let r of[e,t,n]){r.q(0,r.l,-4,4.6,p7,.1);for(let e=5;e<r.l-3;e+=6)r.q(e-.05,e+.05,4.6,14.2,`#cfcac0`,.05)}}let h=(e,t,n,r)=>{let i=s(e,t),a=Math.max(1,Math.round(i.l/7)),o=i.l/a;for(let e=0;e<a;e++){let t=e*o,s=r(e/a);i.q(t,t+o,4.8,n,s?_7:f7,.06),i.q(t+.5,t+o-.5,.35,3.9,t7,.1);for(let e of[1/3,2/3])i.q(t+o*e-.07,t+o*e+.07,.35,3.9,`#e9ebea`,.16);if(i.q(t+.4,t+o-.4,4,4.7,s?`#9d4c3a`:h7,.14),e%3!=1)for(let e of[6.3,10.6])e+2.2<n&&(i.q(t+1,t+o-1,e,e+2.2,y7,.1),i.q(t+o/2-.06,t+o/2+.06,e,e+2.2,`#e9ebea`,.15));e&&i.q(t-.05,t+.05,4.8,n,s?`#a5523f`:`#cfcac0`,.12)}};h([-1112,196.4],[-984.1,182],16.6,e=>e>.36&&e<.62),h([-979.2,186.4],[-976.4,211.3],16.6,()=>!0),h([-969.8,219.9],[-958.5,218.5],13.6,()=>!1),h([-976.4,211.3],[-973.4,218.1],13.6,()=>!1),h([-939.2,216.2],[-923.2,214.4],16.4,()=>!0),h([-923.2,214.7],[-874,209.2],14.2,()=>!1),h([-876.1,189.8],[-879.3,159.7],14.2,e=>e<.4);for(let[e,t]of[[[-956.8,227.8],[-952,255.3]],[[-934.4,257.5],[-937.4,226.3]]]){let n=s(e,t);n.q(0,n.l,.3,4.4,t7,.1);for(let e=3;e<n.l;e+=3)n.q(e-.08,e+.08,.3,4.4,`#e9ebea`,.16)}for(let e of[-1085,-1040])a(e,191.2-(e+1085)*.112,3.7,9,.3,3.4,h7,u);i(f,16.6,.5,`#d9d6cd`);for(let[n,r,i,o,s]of[[-1003,231,15,1,13.7],[-1003,247.5,16,0,13.7],[-916,221.5,15,1,14.3],[-912,236.5,23,0,14.3],[-912,241.7,23,1,14.3],[-870,176,8,0,14.3],[-872,196,11,1,14.3]])for(let c=0;c<=i;c++){let l=n+c*2.7*Math.cos(u),d=r-c*2.7*Math.sin(u),f=Math.sin(l*12.9898+d*78.233)*43758.5453,p=f-Math.floor(f);a(l,d,s-.06,.14,.08,4.8,`#a9b0b3`,u),c<i&&p<.42&&e.auto(l+1.35*Math.cos(u),t+s,d-1.35*Math.sin(u),u+(o?Math.PI:0),[`#c23b2e`,`#f0f0ee`,`#7d8890`,`#2f5f8f`,`#3b4148`,`#b9c1c5`][Math.floor(p*97)%6])}for(let[e,t,n,r,i,o]of[[-988,252.5,7,4,2.6,13.6],[-858,208,9,5,2.8,14.2],[-925,243,8,9,2.4,14.2],[-1024,243,6,5,2.6,13.6],[-1e3,197,6,4,1.4,18.2],[-1078,212,5,3,1.3,20.3],[-928,222,5,4,1.2,16.4]])a(e,t,o,n,i,r,h7,u),a(e,t,o+i,n+.4,.2,r+.4,g7,u);for(let[e,t,n]of[[-994,239,13.6],[-972,236,13.6],[-905,229,14.2],[-880,226,14.2],[-900,250,14.2],[-862,188,14.2]])a(e,t,n,.16,5,.16,`#5b6166`),a(e,t,n+5,1.6,.16,.3,`#5b6166`);l(d),l(m)},95926900:function(e){let{hranol:t,atika:n,kvadr:r,stena:i,zdi:a}=u7(e,d7(e,[[-1430,-287],[-1413,-245],[-1478,-245],[-1450,-200],[-1436,-174]])),o=`#eeeeea`,s=17.2,c=[[-1448.9,-278.6],[-1430.2,-287.1],[-1413,-245.4],[-1432.6,-234.2]],l=[[-1473.9,-235.4],[-1436.8,-248.2],[-1432.6,-234.2],[-1447.7,-225.7],[-1467,-221.6]],u=[-1467,-221.6],d=[-1447.7,-225.7],f=[-1441.4,-171.8],p=[-1430.3,-176.5],m=e=>[u[0]+(f[0]-u[0])*e,u[1]+(f[1]-u[1])*e],h=e=>[d[0]+(p[0]-d[0])*e,d[1]+(p[1]-d[1])*e];t(c,-4,s,o,`#c3c8ca`),n(c,s,.6,`#d5d8d8`),t(l,-4,s,o,`#c3c8ca`),n(l,s,.6,`#d5d8d8`);let g=[m(0),h(0),h(.27),m(.335)],_=[m(.485),h(.43),h(1),m(1)];t(g,-5,5,o,o),t(_,-5,5,o,o),t([m(0),h(0),h(1),m(1)],5,s,o,`#c3c8ca`,`#b9bcba`),n([m(0),h(0),h(1),m(1)],s,.6,`#d5d8d8`);let v=[[-1480.2,-249.9],[-1442.3,-260.6],[-1436.8,-248.2],[-1473.9,-235.4]];t(v,-4,4.6,`#c9c6bd`,`#d9d0bd`),n(v,4.6,.7,`#dcdad2`);{let e=Math.atan2(12.8,37.1);for(let t=0;t<5;t++)r(-1470+t*3.6,-243.6-t*1.25,4.6,2.6,.7,7,t%2?`#7fa04a`:`#9ab85c`,e)}let y=(e,t,n,r,a=0)=>{let o=i(e,t),s=Math.max(1,Math.floor((o.l-1.2)/1.75)),c=(o.l-1.2)/s;for(let e=0;e<s;e++){let t=.6+e*c,r=(e*7+a)%9;for(let r of n)(e*5+Math.round(r)*3+a)%13!=4&&(o.q(t+.24,t+c-.24,r,r+2.25,`#5d666c`,.06),o.q(t+.34,t+c-.34,r+.1,r+2.15,t7,.1),o.q(t+.34,t+c-.34,r+.1,r+.62,`#8fa3ab`,.13));if(n.length&&(r===2||r===6)){let e=r===2?[n[0]-.4,n[n.length-1]+2.6]:[n[0]-.4,n[Math.max(0,n.length-2)]+2.6];o.q(t-.2,t+.2,e[0],e[1],b7,.12)}}if(r)for(let e=.8;e+3.4<o.l;e+=4.2)o.q(e,e+3.4,.5,3.6,t7,.1),o.q(e,e+3.4,.5,.95,b7,.14),o.q(e+1.65,e+1.75,.95,3.6,`#e9ebea`,.14)},b=[5.4,8.4,11.4,14.3];y(c[0],c[1],b,!0,1),y(c[1],c[2],b,!0,3),y(c[2],c[3],b,!1,5),y(c[3],c[0],b,!1,2),y(l[0],l[1],[8.4,11.4,14.3],!1,4),y(l[4],l[0],b,!0,7),y(l[2],l[3],[8.4,11.4,14.3],!1,6),y(h(0),h(1),b,!1,8),y(h(1),m(1),b,!0,3),y(m(1),m(0),b,!1,2),y(m(1),m(.485),[],!0);for(let[e,t]of[[h(.27),m(.335)],[m(.485),h(.43)]]){let n=i(e,t);n.q(0,n.l,-4,5,`#8c9194`,.05)}let x=(e,t,n,i,a)=>{let o=-Math.atan2(t[1],t[0]);for(let s=0;s<i;s++)for(let i=0;i<a;i++)r(e[0]+t[0]*s+n[0]*i,e[1]+t[1]*s+n[1]*i,17.32,Math.hypot(...t)*.9,.18,Math.hypot(...n)*.55,`#33404d`,o)};x([-1463.5,-232],[2.9,-1],[.75,2.15],9,4),x([-1459.6,-217.5],[2.5,-.95],[1,2.2],4,17),x([-1442.6,-277],[2.5,-1.1],[.95,2.2],5,5);{let e=-Math.atan2(-8.5,18.7);r(-1427.6,-253.6,s,13.5,2.6,17,`#b7655a`,e),r(-1427.6,-253.6,19.8,13.9,.2,17.4,g7,e),r(-1430,-257,20,5,1.2,8,h7,e);for(let t of[-4,-1,2])r(-1424+t*.4,-250.5+t,20,9,.9,1.9,`#e6e8e6`,e)}{let e=Math.atan2(4.7,11.1),t=-1435.6,n=-178.6;for(let i=-4;i<=4;i++)for(let a of[-1,1]){let o=(i,a)=>r(t+i*Math.cos(e)+a*Math.sin(e),n-i*Math.sin(e)+a*Math.cos(e),s,.12,4,.12,`#a7b4b4`);o(i*.62,a*2.5),o(a*2.5,i*.62)}r(t,n,21.2,5.3,.2,5.3,`#a7b4b4`,e)}a(c),a(l),a(v),a(g),a(_)},412974235:function(e,t){let n=x7(e,t),{at:r,box:i,okno:a,tram:o,quad:s,tri:c}=n,l=-3.5,u=24.4,d=-27.8,f=10.8,p=r(10.45,-13.9,6),m=(t,n,r,a,o)=>{i(e.misc,t,n,r,a,.5,o-.5,S7),i(e.misc,t-.14,n+.14,r-.14,a+.14,-4,5.3,w7)};m(l,u,d,0,f),m(7,14,-30.400000000000002,-26.8,f);{let t=e=>[[l+e,d+e],[u-e,d+e],[u-e,0-e],[l+e,0-e]],n=(n,i,a,o,c)=>{let l=t(n),u=t(a);l.forEach((t,n)=>{let a=(n+1)%4;s(e.tiles,r(t[0],t[1],i),r(l[a][0],l[a][1],i),r(u[a][0],u[a][1],o),r(u[n][0],u[n][1],o),T7,c?r((l[n][0]+l[a][0])/2,(l[n][1]+l[a][1])/2,-40):r(10.45,-13.9,0))})};n(-.6,f,5.6,15.6,!1),n(5.6,15.6,8.2,13,!0);let a=t(8.2);a.forEach((t,n)=>{let i=a[(n+1)%4];c(e.misc,r(t[0],t[1],13),r(i[0],i[1],13),r(10.45,-13.9,15.2),n%2?`#a9c0cb`:`#c3d6de`,p)}),i(e.misc,-4.1,25,-28.400000000000002,.6,10.350000000000001,.45,`#fbf5e8`)}n.strecha(7,14,-30.400000000000002,-22.8,f,14.6,`v`,0,0,T7,S7,.5);let h=[[`J`,0,-.8999999999999999,21.799999999999997,8],[`Z`,l,-25.2,-2.6,8],[`V`,u,-25.2,-2.6,8],[`S`,d,-1.1,6.6,2],[`S`,d,14.4,22,2],[`S`,-30.400000000000002,7.2,13.8,2]];for(let[e,t,n,r,i]of h){for(let i of[5.6,5.95])o(e,t,[n-(t<d?.2:2),i],[r+(t<d?.2:2),i],i<5.8?.34:.12,i<5.8?`#fbf5e8`:C7,.12);let s=(r-n)/i;for(let r=0;r<i;r++){let c=n+(r+.5)*s;for(let n of[2.3,6.9])a(e,t,c,n,1.15,2.1,!1,C7,2),o(e,t,[c-.95,n+2.5],[c,n+2.85],.2,C7,.16),o(e,t,[c,n+2.85],[c+.95,n+2.5],.2,C7,.16);if(r&&i>2)for(let n of[2.2,6.8])o(e,t,[c-s/2,n],[c-s/2,n+2.5],.8,w7,.06)}}for(let[t,r]of[[`J`,[5,15.8]],[`Z`,[-19.2,-8.6]],[`V`,[-19.2,-8.6]]])for(let o of r){let r=(e,n)=>t===`J`?[o+n,0-e]:t===`Z`?[l+e,o+n]:[u-e,o+n],s=r(.7,-.85),c=r(3.4,.85),d=[Math.min(s[0],c[0]),Math.max(s[0],c[0])],f=[Math.min(s[1],c[1]),Math.max(s[1],c[1])];i(e.misc,d[0],d[1],f[0],f[1],11.3,2,`#fbf5e8`),n.strecha(d[0],d[1],f[0],f[1],13.3,14,t===`J`?`v`:`u`,0,0,T7,`#fbf5e8`,.2),a(t,t===`J`?-.7:t===`Z`?-2.8:23.7,o,11.8,.75,1.15,!0,C7,1)}for(let[t,i]of[[-2.6,-1],[-2.9,-26.6],[23.6,-26.8],[23.6,-1]]){let o=e=>Array.from({length:14},(n,r)=>{let a=(r+.5)*2*Math.PI/14;return[t+Math.cos(a)*e,i+Math.sin(a)*e]}),c=(n,a,c,l,u)=>{let d=o(n),f=o(c);d.forEach((o,p)=>{let m=(p+1)%14;s(e.misc,r(o[0],o[1],a),r(d[m][0],d[m][1],a),r(f[m][0],f[m][1],l),r(f[p][0],f[p][1],l),u,r(t,i,(a+l)/2-(n>c?1:-1)*0))})};c(2.95,-4,2.95,1.3,w7),c(2.8,1.3,2.8,14,S7),c(2.95,5.45,2.95,5.8,`#fbf5e8`),c(3.05,10.3,3.05,f,`#fbf5e8`),c(3.1,13.7,3.1,14.1,`#fbf5e8`);let l=[3.1,14.1];for(let e of[[2.5,14.7],[2.75,15.6],[2.7,16.5],[2,17.5],[1.05,18.2],[.85,18.5]])c(l[0],l[1],e[0],e[1],E7),l=e;c(.72,18.5,.72,20,`#4b5a63`);for(let[e,t,n,r]of[[1.05,19.95,1.05,20.2],[1.05,20.2,.85,20.8],[.85,20.8,.3,21.6]])c(e,t,n,r,E7);n.jehlan(e.misc,o(.3),21.6,t,i,24.2,E7);let u=Math.sign(t-10),d=Math.sign(i+14);for(let e of[2.3,6.9,11.5])for(let[n,r,o]of[[u>0?`V`:`Z`,t+u*2.74,i],[d>0?`J`:`S`,i+d*2.74,t]])a(n,r,o,e,.95,e>11?1.5:2,!1,C7,2)}let g=(t,n,r,o,s)=>{let c=(r,a,o,s,c,l,u)=>t===`J`?i(e.misc,r,a,n+o,n+s,c,l,u):i(e.misc,n-s,n-o,r,a,c,l,u),l=`#d8cba6`;c(r-o/2,r+o/2,0,s,-3,4.6,`#c9bb97`),c(r-o/2,r+o/2,0,s,5.3,.4,l);for(let e=0;e<=3;e++){let t=r-o/2+.3+e*(o-.6)/3;c(t-.2,t+.2,s-.5,s-.1,1.6,3.7,l)}for(let e of[5.7]){c(r-o/2,r+o/2,s-.25,s,e+.75,.2,l);for(let t=0;t<=8;t++){let n=r-o/2+.15+t*(o-.3)/8;c(n-.1,n+.1,s-.22,s-.04,e,.75,l)}}a(t,n,r,1.7,1.7,2.9,!0,C7,2);for(let e=0;e<6;e++){let t=1.5-(e+1)*.25;c(r-o/2-.6*e-.6,r-o/2-.6*e,s-1.7,s,-2,2+t,`#cfc2a0`),c(r+o/2+.6*e,r+o/2+.6*e+.6,s-1.7,s,-2,2+t,`#cfc2a0`)}};g(`J`,0,10.5,7.2,3.4),g(`Z`,l,-10.6,4.4,2.2);for(let[t,n]of[[3.4,-21],[17.8,-21.4],[18.6,-5.2],[2.6,-5.6],[10.4,-30]])i(e.misc,t-.45,t+.45,n-.45,n+.45,13,3.8,`#f4efe6`),i(e.misc,t-.6,t+.6,n-.6,n+.6,16.8,.2,`#c9bfae`)},412974328:function(e,t){let{P:n,l:r,w:i}=e9(e,t),{box:a,okno:o}=n;a(e.misc,-r-.3,r+.3,-i,i,-3,9.6,S7),a(e.misc,-r,r,-i-.12,i+.12,-4,5,w7),a(e.misc,-r,r,-i-.25,i+.25,6.4,.3,`#fbf5e8`),a(e.misc,-r,r,-i+.3,i-.3,6.7,.06,`#b9a98c`);for(let t of[-i,i]){a(e.misc,-r,r,t-.15,t+.15,7.45,.2,`#fbf5e8`);for(let n=-r+.3;n<r;n+=.62)a(e.misc,n-.1,n+.1,t-.09,t+.09,6.7,.75,`#fbf5e8`)}for(let e of[-2.4,0,2.4])o(`J`,i,e,3.2,1.1,1.9,!1,C7,2),o(`S`,-i,e,3.2,1.1,1.9,!1,C7,2)},92301735:function(e,t){let{P:n,l:r,w:i}=e9(e,t),{box:a,okno:o,strecha:s}=n,c=`#f3d88c`;a(e.misc,-r,r,-i,i,.4,6.699999999999999,c),a(e.misc,-r-.1,r+.1,-i-.1,i+.1,-4,4.7,`#b9ac93`),a(e.misc,-r-.2,r+.2,-i-.2,i+.2,6.6,.4,`#fbf0cf`),s(-r,r,-i,i,7.1,12.4,`u`,i,i,T7,c,.6);let l=Math.round(2*r/2.6);for(let e=0;e<l;e++){let t=-r+(e+.5)*2*r/l;for(let n of[1.2,4.5])n<2&&e===(l>>1)-1||o(`J`,i,t,n,.95,1.45,!1,`#fbf0cf`,2),o(`S`,-i,t,n,.95,1.45,!1,`#fbf0cf`,2);e===(l>>1)-1&&o(`J`,i,t,.6,1.3,2.4,!0,`#fbf0cf`,1)}for(let e of[-3.4,0,3.4])for(let t of[1.2,4.5])o(`Z`,-r,e,t,.95,1.45,!1,`#fbf0cf`,2);for(let e of[-r*.52,0,r*.52])for(let t of[-1,1]){let r=t*i*.6;n.strecha(e-.9,e+.9,Math.min(r,r-t*2.2),Math.max(r,r-t*2.2),9.308,10.008,`v`,0,0,T7,`#f4efe6`,.1),o(t>0?`J`:`S`,r,e,9.107999999999999,.9,.5,!0,`#fbf0cf`,1)}for(let t of[-6.5,-2.4,2.6,7])a(e.misc,t-.4,t+.4,-1.1,-.3,11,2.7,`#f4efe6`),a(e.misc,t-.52,t+.52,-1.22,-.18,13.700000000000001,.18,`#c9bfae`);for(let t=0;t<8;t++)a(e.misc,3+t*.42,3.42+t*.42,-i-1.3,-i,-1,1+(t+1)*.3,`#c4543c`)}},n9=new Set([52107614,95926900]);function r9(e,t,n,r,i,a,o){let s=r.w>=r.d,c=s?r.r:r.r+Math.PI/2,l=(s?r.w:r.d)/2,u=(s?r.d:r.w)/2,d=Math.cos(c),f=Math.sin(c),p=(e,t,n)=>[r.cx+e*d-t*f,n,r.cz+e*f+t*d],{misc:m,tiles:h}=e,g=l+.4,_=u+.4,v=Math.min(9,Math.max(3,Math.min((t.hr??0)-(t.h??0),_*1.25))),y=a+v,b=a-.05,x=Math.hypot(_,v)/4,S=t.t===`kaple`||l<6,C=t.r===2?Math.min(g*.4,_*.7):.01;h.quad(p(-g,_,b),p(g,_,b),p(g-C,0,y),p(-g+C,0,y),o,[[0,0],[g/2,0],[g/2,x],[0,x]]),h.quad(p(g,-_,b),p(-g,-_,b),p(-g+C,0,y),p(g-C,0,y),o,[[0,0],[g/2,0],[g/2,x],[0,x]]);let T=t.r===2?h:m,E=t.r===2?o:t.f??`#f6eeda`;T.tri(p(g,_,b),p(g,-_,b),p(g-C,0,y),E),T.tri(p(-g,-_,b),p(-g,_,b),p(-g+C,0,y),E),m.box(r.cx,a-.45,r.cz,g*2,.45,_*2,`#e4d3b0`,-c),n.forEach((e,t)=>{let r=n[(t+1)%n.length],o=Math.hypot(r[0]-e[0],r[1]-e[1]);if(o<3.2)return;let s=-Math.atan2(r[1]-e[1],r[0]-e[0]),c=Math.max(1,Math.round(o/4.6)),l=Math.max(1.6,(a-i)*.5);for(let t=0;t<c;t++){let n=(t+.5)/c,o=w(e[0],r[0],n),u=w(e[1],r[1],n),d=i+(a-i)*.32;m.box(o,d-.15,u,1.5,l+.4,.2,`#fffaf0`,s),m.box(o,d,u,1,l,.3,`#44586a`,s,.8,1)}});let D=y,O=t.v?Math.max(D+3,a-(t.h??0)+t.v[2]):D+3.5,k=!S&&O-D>4,A=t.v?t.v[0]:p(-g*.7,0,0)[0],j=t.v?t.v[1]:p(-g*.7,0,0)[2],M=k?Math.min(5.6,Math.max(3.6,u*1.1)):1.5,N=k?i:D-1.2,P=k?N+(O-N)*.66:D+1.6;if(m.box(A,N,j,M,P-N,M,t.f??`#f6eeda`,-c),m.box(A,P-.1,j,M+.7,.4,M+.7,`#e4d3b0`,-c),k)for(let[e,t]of[[1,0],[-1,0],[0,1],[0,-1]]){let n=A+(e*d-t*f)*(M/2+.02),r=j+(e*f+t*d)*(M/2+.02);m.box(n,P-3.6,r,t?1.2:.16,2.4,t?.16:1.2,`#44586a`,-c),m.box(n,P-5.6,r,t?1.3:.14,1.3,t?.14:1.3,`#f7f3e6`,-c)}m.box(A,P+.3,j,M+.3,Math.max(1.6,O-P),M+.3,`#5f9187`,-c,.04),m.box(A,O,j,.14,1.7,.14,`#d9b24a`,-c),m.box(A,O+1,j,.9,.14,.14,`#d9b24a`,-c)}function i9(e,t,n,r,i,a,o,s){let{misc:c,detail:l}=e,u=[`#d98a4a`,`#6f9fb0`,`#c9604a`,`#8aa964`,`#d9b04a`][s%5],d=r-i*a;t.forEach((e,s)=>{let f=t[(s+1)%t.length],p=Math.hypot(f[0]-e[0],f[1]-e[1]);if(p<2)return;let m=(f[0]-e[0])/p,h=(f[1]-e[1])/p,g=-Math.atan2(h,m),_=Math.max(1,Math.round(p/3.1)),v=p/_,y=p>9&&p>Math.min(n.w,n.d)*1.05;if(c.box((e[0]+f[0])/2,r-.1,(e[1]+f[1])/2,p+.3,.6,.36,`#e9e5da`,g),c.box((e[0]+f[0])/2,d-1,(e[1]+f[1])/2,p+.15,1.2,.24,`#9c968a`,g),!y)return;let b=n.cx-(e[0]+f[0])/2+(n.cz-(e[1]+f[1])/2)*.6>0;for(let t=0;t<_;t++){let n=(t+.5)*v,r=e[0]+m*n,s=e[1]+h*n,c=e=>[r+h*e,s-m*e],f=t%4==1;if(!b&&f){let e=c(.1);l.box(e[0],d+2.6,e[1],v*.7,i*a-3,.24,`#7f9dab`,g),l.box(e[0],d-.4,e[1],1.7,2.7,.3,`#5b6f74`,g);let t=c(.8);l.box(t[0],d+2.4,t[1],2.8,.2,1.8,u,g)}else if(b&&t%2==0)for(let e=1;e<i;e++){let n=d+e*a,r=c(.55);l.box(r[0],n-.08,r[1],v*.94,.16,1.2,`#d8d3c6`,g);let i=c(1.1);l.box(i[0],n+.08,i[1],v*.94,.95,.12,t%4?u:o,g)}}});let f=Math.max(n.w,n.d),p=n.w>=n.d?n.r:n.r+Math.PI/2,m=Math.max(1,Math.round(f/17));for(let e=0;e<m;e++){let t=((e+.5)/m-.5)*f;c.box(n.cx+Math.cos(p)*t,r,n.cz+Math.sin(p)*t,3.2,2.3,2.6,o,-p),c.box(n.cx+Math.cos(p)*t,r+2.3,n.cz+Math.sin(p)*t,3.6,.2,3,`#a8a398`,-p)}}function a9(e,t,n){let r=null,i=1e9;if(t.forEach((e,n)=>{let a=t[(n+1)%t.length],o=Math.hypot(a[0]-e[0],a[1]-e[1]);if(o<2.2)return;let s=mt((e[0]+a[0])/2+(a[1]-e[1])/o*2,(e[1]+a[1])/2-(a[0]-e[0])/o*2,e=>!!e.r)+(o>3&&o<5?0:.5);s<i&&(i=s,r=[e,a,o])}),!r)return;let[a,o,s]=r,c=Math.max(1,Math.round(s/3.3)),l=-Math.atan2(o[1]-a[1],o[0]-a[0]);for(let t=0;t<c;t++){let r=(t+.5)/c;e.box(w(a[0],o[0],r),n-.1,w(a[1],o[1],r),Math.min(2.5,s/c*.8),2.1,.16,[`#7a4a36`,`#4f6b58`,`#8a8f90`,`#5b6f86`][Math.abs(Math.round(a[0]*3+t))%4],l)}}var o9=[`#b5402f`,`#c25a3a`,`#2f6a9c`,`#e2ded2`,`#d99a2e`,`#2f8a63`,`#9c3a34`,`#cf6d8a`,`#5b7f97`,`#b8b3a8`],s9=u.rails.flatMap(e=>j(e.p)),c9=(e,t)=>s9.reduce((n,{a:r,b:i})=>{let a=i[0]-r[0],o=i[1]-r[1],s=Math.max(0,Math.min(1,((e-r[0])*a+(t-r[1])*o)/(a*a+o*o||1)));return Math.min(n,Math.hypot(e-r[0]-s*a,t-r[1]-s*o))},1e9);function l9(e,t,n,r=e){for(let i of u.ports??[]){if(!n((i.a[0]+i.b[0])/2,(i.a[1]+i.b[1])/2))continue;let a=U(i,0,0)[2],o=(i.b[0]-i.a[0])/a,s=(i.b[1]-i.a[1])/a,c=-Math.atan2(s,o),l=C(77),d=i.y,f=(e,t)=>[i.a[0]+o*e+s*t,i.a[1]+s*e-o*t],p=(e,t,n)=>{let r=f(e,t);return[r[0],n,r[1]]},m=(t,n,r,i,a,o,s)=>{let l=f(t,n);e.box(l[0],r,l[1],i,a,o,s,c)},h=(e,n,r,i=d-2,a=d+6)=>{let o=f(e,n);t(o,o,r,i,a)};for(let e=0;e<a;e+=10){let t=Math.min(10,a-e),n=Math.max(1.4,Math.min(4.6,...[0,.25,.5,.75,1].map(n=>c9(...f(e+t*n,0))-1.6)));m(e+t/2,(n-2.6)/2,-4,t,d+4.06,n+2.6,`#b3aea4`),m(e+t/2,-2.35,d-.25,t,.5,.5,`#d6cfbf`),m(e+.2,-2.66,-3,.12,d+2.8,.1,`#8f897f`)}for(let e=6;e<a-3;e+=15)m(e,-1.4,d,.55,.6,.55,`#3b4148`),m(e,-1.4,d+.55,.85,.2,.85,`#3b4148`),m(e+6,-2.66,0,.5,d,.12,`#59606a`);let g=(e,t,n,r,i,a,o)=>{let s=d+i;for(let r of[t,n]){for(let t of[-1,1])m(e+t*o,r,d,1.5,.9,1.1,`#3b4148`),m(e+t*o,r,d+.9,.75,i-.9,.75,a),h(e+t*o,r,.7);m(e,r,d+1,o*2,.6,.6,a),m(e,r,s-.9,o*2+.8,.9,.9,a)}let c=t-r,l=n+4,u=(c+l)/2,f=l-c;for(let t of[-1,1]){m(e+t*2.2,u,s,.7,1.3,f,a),m(e+t*2.2,u,s+2,.12,.12,f,`#e9e6df`);for(let n=c+1;n<l;n+=4)m(e+t*2.2,n,s+1.3,.1,.75,.1,`#e9e6df`)}for(let t of[c,l])m(e,t,s,5.1,1.1,.7,a);let p=w(t,n,.42);m(e,p,s+1.3,5.4,1.2,4,`#8f979c`),m(e,p,s+2.5,3,1.2,2.6,`#d9a02c`),m(e+3.6,p,s-2.4,1.7,2.3,2.2,`#e9e6df`),m(e+3.6,p,s-1.7,1.76,1,2.26,`#2c3a4a`);for(let t of[-1,1])for(let n of[-1,1])m(e+t*.9,p+n*1.6,d+10,.07,i-9,.07,`#2b2f33`);m(e,p,d+9.6,2.3,.45,5.8,`#d9a02c`)},_=(n,r,i,a,o,s,c,l,u)=>{let g=(r-n)/c,_=d+s,v=Math.min(2.6,g*.14);if(o>a){for(let[e,i]of[[[n,a],[n,o]],[[r,a],[r,o]],[[n,a],[r,a]],[[n,o],[r,o]]]){t(f(...e),f(...i),.3,d-3,_);let c=e[0]===i[0];m((e[0]+i[0])/2,(e[1]+i[1])/2,d-1,c?.4:r-n,s+1,c?o-a:.4,`#c9c8c2`),m((e[0]+i[0])/2,(e[1]+i[1])/2,d-1,c?.55:r-n+.2,1.8,c?o-a+.2:.55,`#8f979c`),m((e[0]+i[0])/2,(e[1]+i[1])/2,d+s*.62,c?.5:(r-n)*.86,1.5,c?(o-a)*.86:.5,`#4d6472`)}for(let e=0;e<c;e++)for(let t of[a,o])m(n+g*(e+.5),t,d,Math.min(5,g*.55),5,.6,`#59606a`),m(n+g*(e+.5),t,d+5,Math.min(5,g*.55)+.5,.35,.7,`#e9e6df`)}for(let e=i+.8;e<a-2;e+=8)for(let t of[n+.5,r-.5])e>0&&c9(...f(t,e))<2.4||(m(t,e,e<0?-4:d,.8,e<0?_+4:s,.8,`#a5a8a6`),e>0&&h(t,e,.45));for(let e of[n+.4,r-.4])a>i&&m(e,(i+a)/2,_-1.1,.6,1.1,a-i,`#8f979c`);for(let[t,r,s]of[[i,a,!1],[a,o,!0]])if(!(r<=t))for(let i=0;i<c;i++){let a=n+g*i-(i?0:.5),o=n+g*(i+1)+(i===c-1?.5:0),d=(a+o)/2,f=s?l(i):u,m=_+v,h=e=>_+v*(1-Math.abs(e-d)/((o-a)/2));e.quad(p(a,t,_),p(d,t,m),p(d,r,m),p(a,r,_),f),e.quad(p(d,t,m),p(o,t,_),p(o,r,_),p(d,r,m),f),e.quad(p(a,r,_-.15),p(d,r,m-.15),p(d,t,m-.15),p(a,t,_-.15),`#7d8387`),e.quad(p(d,r,m-.15),p(o,r,_-.15),p(o,t,_-.15),p(d,t,m-.15),`#7d8387`);for(let n of[t,r])e.tri(p(a,n,_),p(o,n,_),p(d,n,m),`#d8d6cf`),e.tri(p(o,n,_),p(a,n,_),p(d,n,m),`#d8d6cf`);let y=d+(o-d)*.28,b=d+(o-d)*.6;for(let n=t+3;n+9<r;n+=11)e.quad(p(y,n,h(y)+.12),p(b,n,h(b)+.12),p(b,n+8.5,h(b)+.12),p(y,n+8.5,h(y)+.12),`#5f86a3`)}m((n+r)/2,i,_-.5,r-n+1,.5,.4,`#e9e6df`),m((n+r)/2,o,_-.5,r-n+1,.5,.4,`#e9e6df`)};if(i.k===`kontejnery`)g(46,1.6,51.5,17,17,`#b9c0c4`,4.2),_(88,116,-15,24,49,11,3,()=>`#7f8486`,`#c6c8c4`),_(121,141,-15,24,46,12.5,1,()=>`#868b8b`,`#cfd0cb`);else{for(let e=0;e<6;e++)_(40+e*9.8,49.8+e*9.8,32,32,51,8,1,()=>e<3?`#a9adae`:`#4f7fae`,`#a9adae`);g(114,2,29.5,13,13,`#5f87a8`,3.4)}if(i.k===`kontejnery`){let e=[],n=0;for(let t of u.rails){let r=t.p.filter(e=>{let[t,n]=U(i,e[0],e[1]);return t>3&&t<80&&n>10&&n<20}),a=0;for(let e of j(r))a+=Math.hypot(e.b[0]-e.a[0],e.b[1]-e.a[1]);a>n&&(n=a,e=r)}let a=7.5;for(let{a:n,b:i}of j(e)){let e=Math.hypot(i[0]-n[0],i[1]-n[1]);for(;a<e;){let o=w(n[0],i[0],a/e),s=w(n[1],i[1],a/e),c=Y(o,s),u=(i[0]-n[0])/e,d=(i[1]-n[1])/e,f=-Math.atan2(d,u),p=o9[l()*o9.length|0];r.box(o,c+.75,s,13,.35,2.5,`#6b3b2a`,f);for(let e of[-4.6,4.6])r.box(o+u*e,c+.1,s+d*e,2.4,.7,1.9,`#22262b`,f);l()<.8&&r.box(o,c+1.1,s,12.1,2.55,2.44,p,f),t([o-u*5.6,s-d*5.6],[o+u*5.6,s+d*5.6],1.2,c-2,c+4),a+=14.2}a-=e}}}}var u9=(e,t,n=0)=>(u.ports??[]).some(r=>{let[i,a,o]=U(r,e,t);return i>-1-n&&i<o+1+n&&a>-8&&a<8}),d9=e=>!!e.r&&!e.r.b&&!e.r.tn&&(V.includes(e.r.k)||[`residential`,`unclassified`,`service`].includes(e.r.k)),f9=(e,t)=>mt(e,t,d9),p9=(e,t)=>mt(e,t,e=>!e.r),m9=(e,t)=>(u.ports??[]).some(n=>{let[r,i,a]=U(n,e,t);return r>-4&&r<a+4&&i>-8&&i<n.w}),h9=[];function*g9(e,t,n,r){let i=new k(16,4),a=`#6f7b80`;for(let[o,s]of(u.yards??[]).entries()){if(r){let e=M(s.p,5);if(e[0]>r[2]||e[2]<r[0]||e[1]>r[3]||e[3]<r[1])continue}yield;let c=[];for(let{a:e,b:t}of j(s.p,!0)){let n=Math.max(1,Math.round(Math.hypot(t[0]-e[0],t[1]-e[1])/2.5));for(let r=0;r<n;r++)c.push([w(e[0],t[0],r/n),w(e[1],t[1],r/n)])}let l=c.length,d=g?[...g.ploty[o]].map(e=>e===`p`?`fence`:e===`g`?`gate`:``):c.map((e,t)=>{let n=c[(t+1)%l],r=(e[0]+n[0])/2,a=(e[1]+n[1])/2;return Math.min(f9(r,a),f9(e[0],e[1]),f9(n[0],n[1]))<.9?`gate`:Math.min(p9(r,a),p9(e[0],e[1]),p9(n[0],n[1]))<.9||ne(r,a)<5||bt(r,a)<.4||u.ports?.some(e=>{let[t,n,i]=U(e,r,a);return t>-2&&t<i+2&&n<9&&n>-9})||i.near(r,a).some(e=>e.y!==s&&D(r,a,e.a,e.b)[0]<3)?``:`fence`});h9[o]=d.map(e=>e?e===`gate`?`g`:`p`:`-`).join(``);for(let r=0;r<l;r++){let o=c[r],u=c[(r+1)%l],f=Math.hypot(u[0]-o[0],u[1]-o[1]);if(f<.05)continue;let p=-Math.atan2(u[1]-o[1],u[0]-o[0]),m=Y(o[0],o[1]),h=Y(u[0],u[1]),g=d[(r+l-1)%l],_=d[(r+1)%l];if(d[r]!==`fence`||!n((o[0]+u[0])/2,(o[1]+u[1])/2))continue;i.add(o,u,{a:o,b:u,y:s}),t(o,u,.12,Math.min(m,h)-1.5,Math.max(m,h)+2.4);let v=-(u[1]-o[1])/f*.03,y=(u[0]-o[0])/f*.03,b=(t,n,r)=>{e.quad([o[0]+v,m+t,o[1]+y],[u[0]+v,h+t,u[1]+y],[u[0]+v,h+n,u[1]+y],[o[0]+v,m+n,o[1]+y],r),e.quad([u[0]-v,h+t,u[1]-y],[o[0]-v,m+t,o[1]-y],[o[0]-v,m+n,o[1]-y],[u[0]-v,h+n,u[1]-y],r)};b(-.4,.28,`#b7b2a7`),b(1.7999999999999998,1.9,a);for(let e of[.6,.92,1.24,1.54])b(e,e+.07,a);e.box(o[0],m-.3,o[1],.12,2.25,.12,a,p),_!==`fence`&&e.box(u[0],h-.3,u[1],.12,2.25,.12,a,p);for(let[n,r,i,a]of[[o,m,g,1],[u,h,_,-1]])if(i===`gate`&&(e.box(n[0],r-.4,n[1],.5,2.9,.5,`#cfc8ba`,p),e.box(n[0],r+2.5,n[1],.66,.14,.66,`#8f877c`,p),t(n,n,.3,r-1.5,r+3),a>0)){let t=w(o[0],u[0],.5)+v*14,n=w(o[1],u[1],.5)+y*14,r=(m+h)/2;for(let i of[.25,.95,1.75])e.box(t,r+i,n,f*1.6,.09,.08,`#d0952b`,p);for(let i of[-.8,-.4,0,.4,.8])e.box(t+(u[0]-o[0])*i,r+.25,n+(u[1]-o[1])*i,.07,1.55,.07,`#d0952b`,p)}}}}var _9=null,v9=()=>{if(!_9){_9=new k(16,10);for(let e of u.rails)if(!e.b)for(let t of j(e.p))_9.add(t.a,t.b,{...t,r:e})}return _9},y9=[];function*b9(e,t,n,r){let i=v9(),a=(e,t)=>f9(e,t)<.5||m9(e,t),o=2.6,s=(r,i,a=!0)=>{if(!n((r[0]+i[0])/2,(r[1]+i[1])/2))return;let o=Y(...r),s=Y(...i),c=Math.hypot(i[0]-r[0],i[1]-r[1]);if(c<.05||Math.min(o,s)<1)return;let l=-(i[1]-r[1])/c*.17,u=(i[0]-r[0])/c*.17,d=.34,f=`#bdb7aa`,p=[r[0]+l,o+d,r[1]+u],m=[i[0]+l,s+d,i[1]+u],h=[i[0]-l,s+d,i[1]-u],g=[r[0]-l,o+d,r[1]-u],_=e=>[e[0],e[1]-.6,e[2]];!a||Ei((r[0]+i[0])/2,(r[1]+i[1])/2)<.4||(e.quad(p,m,h,g,f),e.quad(_(p),_(m),m,p,f),e.quad(_(h),_(g),g,h,f)),t(r,i,.17,Math.min(o,s)-1.5,Math.max(o,s)+4,!0)},c=(e,t,n,r)=>i.near(e,t).some(i=>{let[a,o]=D(e,t,i.a,i.b);if(a<.3||a>6.6)return!1;let s=w(i.a[0],i.b[0],o)-e,c=w(i.a[1],i.b[1],o)-t;return s*n+c*r>.5*a&&f9(e+s/2,t+c/2)>.2}),l=(r,i,a=!0)=>{if(!n((r[0]+i[0])/2,(r[1]+i[1])/2))return;let o=Math.hypot(i[0]-r[0],i[1]-r[1]),s=Math.max(3,Math.round(o/.9)),c=-Math.atan2(i[1]-r[1],i[0]-r[0]),l=null;for(let n=0;n<s;n++){let u=(n+.5)/s,d=w(r[0],i[0],u),f=w(r[1],i[1],u);if(f9(d,f)<.3){l=null;continue}let p=Y(d,f);a&&e.box(d,p,f,o/s,.3,.26,n%2?`#e2b13a`:`#33373b`,c);let m=[d,f];t(l??m,m,.17,p-1.5,p+4,!0),l=m}},f=[],p=new Set(u.rails.filter(e=>e.b).flatMap(e=>[e.p[0],e.p[e.p.length-1]].map(String)));for(let e of u.rails){if(e.b)continue;if(r){let t=M(e.p,8);if(t[0]>r[2]||t[2]<r[0]||t[1]>r[3]||t[3]<r[1])continue}yield;let t=[];for(let{a:n,b:r}of j(e.p)){let e=Math.max(1,Math.round(Math.hypot(r[0]-n[0],r[1]-n[1])/3));for(let i=0;i<e;i++)t.push([w(n[0],r[0],i/e),w(n[1],r[1],i/e)])}t.push(e.p.at(-1));let n=t.map((e,n)=>{let r=t[Math.max(0,n-1)],i=t[Math.min(t.length-1,n+1)],a=Math.hypot(i[0]-r[0],i[1]-r[1])||1;return[-(i[1]-r[1])/a,(i[0]-r[0])/a]}),u=t.map(e=>!r||e[0]>r[0]-200&&e[0]<r[2]+200&&e[1]>r[1]-200&&e[1]<r[3]+200),m=t.map((e,t)=>u[t]&&mt(e[0],e[1],e=>!!e.r&&!e.r.b&&Math.abs((e.b[0]-e.a[0])*n[t][0]+(e.b[1]-e.a[1])*n[t][1])>.35*Math.hypot(e.b[0]-e.a[0],e.b[1]-e.a[1])&&![`footway`,`path`,`steps`,`cycleway`].includes(e.r.k))>7),h=(e,t,n)=>m[e]&&f9(t,n)>-.9&&!m9(t,n),g=e=>t.map((t,r)=>{let i=i=>[t[0]+n[r][0]*i*e,t[1]+n[r][1]*i*e];if(!u[r])return i(o);for(let e of[o,2.2,1.75,1.4])if(f9(...i(e))>=(e>1.8?.5:.15))return i(e);return h(r,...i(1.3))?i(1.3):i(o)});yield;let _=(e,t)=>f9(e,t)<.14||m9(e,t),v=[g(1),g(-1)],y=v.map(e=>e.map((e,t)=>u[t]&&_(...e)&&!h(t,...e))),b=t.length;for(let t of[0,1])for(let r=0,a=!1,o=!1;r+1<=b;r++){if(r+1===b){a&&f.push({p:v[t][r],r:e});break}if(!u[r]){a=!1;continue}r%60==59&&(yield);let l=v[t][r],d=v[t][r+1],p=(l[0]+d[0])/2,m=(l[1]+d[1])/2;y[t][r]||y[t][r+1]||_(p,m)&&!h(r,p,m)||i.near(p,m).some(t=>t.r!==e&&D(p,m,t.a,t.b)[0]<2.15)?(a&&f.push({p:l,r:e,v:!y[t][r]&&!y[t][r+1]}),a=!1):Ei(p,m)>=.4&&c(p,m,n[r][0]*(t?-1:1),n[r][1]*(t?-1:1))?(a&&f.push({p:l,r:e,v:!0}),a=!1,o=!0,s(l,d,!1)):(a||f.push({p:l,r:e,v:o}),a=!0,o=!1,s(l,d))}let x=(t,n)=>{let r=[0,1].map(e=>{let r=t;if(y[e][r])for(;r+n>=0&&r+n<b&&y[e][r];)r+=n;else for(let t=0;t<8&&r-n>=0&&r-n<b&&!y[e][r-n];t++)r-=n;return r});for(let t=0;t<9;t++){let[i,a]=[0,1].map(e=>v[e][Math.max(0,Math.min(b-1,r[e]+n*t))]);if(!(t<8&&[0,.25,.5,.75,1].some(e=>f9(w(i[0],a[0],e),w(i[1],a[1],e))<.35))){l(i,a,!1),f.push({p:i,r:e},{p:a,r:e});break}}};for(let e=0;e+1<b;e++){if(!u[e])continue;let n=a(...t[e]);n!==a(...t[e+1])&&(n?x(e+1,1):x(e,-1))}for(let n of[0,b-1]){let[r,o]=t[n],s=n?n-1:1,c=Math.hypot(r-t[s][0],o-t[s][1])||1,u=r+(r-t[s][0])/c*3,m=o+(o-t[s][1])/c*3,h=p.has(String(n?e.p[e.p.length-1]:e.p[0]));!a(r,o)&&r>d.x0+6&&r<d.x1-6&&!i.near(u,m).some(e=>D(u,m,e.a,e.b)[0]<1.2)&&(l(v[0][n],v[1][n],!h),f.push({p:v[0][n],r:e},{p:v[1][n],r:e}))}}let m=(e,n,r)=>{if(r)return s(e,n);let i=Y(...e);t(e,n,.17,i-1.5,i+4,!0)};if(g)for(let e of g.spoje)n(e[0],e[1])&&m([e[0],e[1]],[e[2],e[3]],!!e[4]);else f.forEach((e,t)=>f.forEach((n,r)=>{let a=Math.hypot(e.p[0]-n.p[0],e.p[1]-n.p[1]);if(r<=t||e.r===n.r||a<.3||a>6||Math.abs(e.p[0]-n.p[0])>6||[0,.2,.4,.6,.8,1].some(t=>f9(w(e.p[0],n.p[0],t),w(e.p[1],n.p[1],t))<.3))return;let o=!!e.v&&!!n.v&&[0,.25,.5,.75,1].every(t=>i.near(w(e.p[0],n.p[0],t),w(e.p[1],n.p[1],t)).every(r=>D(w(e.p[0],n.p[0],t),w(e.p[1],n.p[1],t),r.a,r.b)[0]>1.9));y9.push([...e.p,...n.p,+!!o]),m(e.p,n.p,o)}))}function*x9(e,t,n,r,i=e){let a=C(311),o=(e,t,n)=>f9(e,t)>n&&p9(e,t)>n&&bt(e,t)>n&&ne(e,t)>n+2,s=(t,n,r,i,a,o,s,c=14,l=i,u=i*.35)=>{for(let d=0;d<c;d++){let f=d/c*6.2832,p=(d+1)/c*6.2832,m=(e,i,a)=>[t+Math.cos(e)*i,n+a,r+Math.sin(e)*i];e.quad(m(p,i,0),m(f,i,0),m(f,l,a),m(p,l,a),o),e.tri(m(p,l,a),m(f,l,a),[t,n+a+u,r],s)}};for(let c of u.gear??[]){if(!n(...c.p[0]))continue;yield;let l=c.p[0],u=c.p[1],d=Math.hypot(u[0]-l[0],u[1]-l[1])||1,f=(u[0]-l[0])/d,p=(u[1]-l[1])/d,m=-Math.atan2(p,f),h=(e,t=0)=>[l[0]+f*e-p*t,l[1]+p*e+f*t],g=(e,n,r,i,a=!1)=>{let o=h(a?e:e-n/2+r,a?-n/2+r:0),s=h(a?e:e+n/2-r,a?n/2-r:0),c=Y(...h(e));t(o,s,r,c-2,c+i)};if(c.k!==`kontejnery`){if(c.k===`sila`||c.k===`nadrze`){let n=c.n??3,r=(c.w??8)/2,i=c.h??10,a=c.k===`sila`;for(let e=0;e<n;e++){e%6==5&&(yield);let o=h(d*e/Math.max(1,n-1)),l=Y(...o)-.4;if(s(o[0],l,o[1],r,i,c.c??(e%2?`#c9ccca`:`#bfc3c2`),a?`#dfe2e0`:`#d8d4ca`,14),a)for(let e of[.25,.5,.75])s(o[0],l+i*e,o[1],r+.07,.25,`#a3a8a8`,`#a3a8a8`,14,r+.07,0);t(o,o,r,l-3,l+i)}if(a){let t=h(d/2),n=Y(...t)+i+r*.35-.6;e.box(t[0],n,t[1],d+r*2,2.4,2.6,`#9da2a3`,m),e.box(t[0],n+2.4,t[1],d+r*2+.4,.2,3,`#77706a`,m)}}else if(c.k===`zasobnik`){let e=c.h??10,n=(c.w??12)/2,r=Y(...l)-.4;s(l[0],r,l[1],n,e,`#e8e6de`,`#f4f2ec`,18,n,n*.55),s(l[0],r+e*.55,l[1],n+.08,.3,`#a9adab`,`#a9adab`,18,n+.08,0),t(l,l,n,r-2,r+e)}else if(c.k===`kruh`){let n=(c.w??30)/2,r=1.1,i=Math.max(Y(...l),...Array.from({length:12},(e,t)=>Y(l[0]+Math.cos(t*.5236)*n*.9,l[1]+Math.sin(t*.5236)*n*.9))),a=(e,t,n)=>{let r=n/32*6.2832;return[l[0]+Math.cos(r)*e,i+t,l[1]+Math.sin(r)*e]};for(let t=0;t<32;t++){let o=t+1;e.quad(a(n,-4,o),a(n,-4,t),a(n,r,t),a(n,r,o),`#c3bfb2`),e.quad(a(n,r,o),a(n,r,t),a(n-.55,r,t),a(n-.55,r,o),`#dedace`),e.quad(a(n-.55,.55,t),a(n-.55,.55,o),a(n-.55,r,o),a(n-.55,r,t),`#a49f92`),e.tri(a(n-.55,.6000000000000001,o),a(n-.55,.6000000000000001,t),[l[0],i+r-.5,l[1]],`#5b7f82`),e.quad(a(n*.74,.6800000000000002,o),a(n*.74,.6800000000000002,t),a(n*.7,.6800000000000002,t),a(n*.7,.6800000000000002,o),`#89a7a5`)}s(l[0],i-.5,l[1],1.1,2.1,`#d8d3c5`,`#e9e5d9`,12,1.1,.2);let o=.9;e.box(l[0]+Math.cos(o)*n*.5,i+r+.1,l[1]+Math.sin(o)*n*.5,n,.18,1,`#e4e1d6`,-.9);for(let t of[-.5,.5])e.box(l[0]+Math.cos(o)*n*.5-Math.sin(o)*t,i+r+.95,l[1]+Math.sin(o)*n*.5+Math.cos(o)*t,n,.07,.06,`#7f8a8e`,-.9);t(l,l,n,i-2,i+2.5)}else if(c.k===`bazen`){let n=c.p,r=Math.max(...n.map(e=>Y(...e))),i=c.c??`#3f6b74`,a=[0,1,2,3].map(e=>[n[e][0],r+.9-.5,n[e][1]]);a.reduce((e,t)=>e+t[0]/4,0),a.reduce((e,t)=>e+t[2]/4,0),(a[1][0]-a[0][0])*(a[2][2]-a[1][2])-(a[1][2]-a[0][2])*(a[2][0]-a[1][0])<0?e.quad(a[0],a[1],a[2],a[3],i):e.quad(a[3],a[2],a[1],a[0],i);let o=(t,n,i)=>{let a=Math.hypot(n[0]-t[0],n[1]-t[1]);e.box((t[0]+n[0])/2,r-1.8,(t[1]+n[1])/2,a+i,2.7,i,`#d2cdbf`,-Math.atan2(n[1]-t[1],n[0]-t[0]))};for(let e=0;e<4;e++)o(n[e],n[(e+1)%4],.6),t(n[e],n[(e+1)%4],.35,r-2,r+2.2);let s=Math.hypot(n[1][0]-n[0][0],n[1][1]-n[0][1])>=Math.hypot(n[2][0]-n[1][0],n[2][1]-n[1][1])?0:1,l=c.n??1,u=(e,t,n)=>[w(e[0],t[0],n),w(e[1],t[1],n)];for(let e=1;e<l;e++)o(u(n[s],n[s+1],e/l),u(n[(s+3)%4],n[(s+2)%4],e/l),.45)}else if(c.k===`rozvodna`){let n=c.p,r=(e,t)=>[w(w(n[0][0],n[1][0],e),w(n[3][0],n[2][0],e),t),w(w(n[0][1],n[1][1],e),w(n[3][1],n[2][1],e),t)],i=-Math.atan2(n[1][1]-n[0][1],n[1][0]-n[0][0]);for(let n=0;n<5;n++)for(let a=0;a<4;a++){let s=r((n+.5)/5,(a+.5)/4);if(!o(s[0],s[1],.8))continue;let c=Y(...s);if(a===3){e.box(s[0],c,s[1],2.2,1.9,1.6,`#8fa3a0`,i);for(let t of[-.6,0,.6])e.box(s[0]+Math.cos(i)*t,c+1.9,s[1]-Math.sin(i)*t,.22,.9,.22,`#8a4a38`)}else{for(let t of[-1.1,1.1])e.box(s[0]+Math.cos(i)*t,c,s[1]-Math.sin(i)*t,.2,a?3:5.4,.2,`#c9ced0`,i);e.box(s[0],c+(a?3:5.4),s[1],2.8,.22,.24,`#dfe3e3`,i)}t(s,s,1,c-1,c+3)}}else if(c.k===`most`){let n=c.h??12,r=Y(...l),i=Y(...u),a=Math.max(r,i)+n,o=h(d/2);e.box(o[0],a-3,o[1],d,3,3.2,`#c9c6bc`,m),e.box(o[0],a,o[1],d+.4,.25,3.6,`#8c5a48`,m),e.box(o[0],a-1.9,o[1],d-2,.8,3.26,`#59707c`,m);for(let n=4;n<d;n+=17){let r=h(n);if(bt(...r)<.8||f9(...r)<1.2)continue;let i=Y(...r);for(let t of[-1,1]){let r=h(n,t*1.3);e.box(r[0],i-.5,r[1],.4,a-i-2.4,.4,`#8f979c`,m)}t(h(n,-1.3),h(n,1.3),.3,i-2,i+5)}}else if(c.k===`komin`){let e=Y(...l)-.5,n=c.h??40;for(let t=0;t<6;t++)s(l[0],e+n*t/6,l[1],w(2.1,1.2,t/6),n/6,t===5?`#d8d2c6`:`#a8634c`,`#2b2f33`,12,w(2.1,1.2,(t+1)/6),.05);t(l,l,2.1,e-2,e+20)}else if(c.k===`navesy`){let e=c.n??4;for(let t=0;t<e;t++){t%6==5&&(yield);let n=d*(t+.5)/e,r=h(n),s=a()<.45;if(a()<.1||!o(r[0],r[1],1.4)||![-6,6].every(e=>o(...h(n,e),1.2)))continue;let c=Y(...r),l=[`#ece9e2`,`#ece9e2`,`#d9dcdc`,`#3a6ea5`,`#c4532f`,`#d9a02c`][a()*6|0];i.box(r[0],c+1.05,r[1],2.5,2.75,12.6,l,m),i.box(r[0],c+.75,r[1],2.2,.3,12,`#3b4148`,m);for(let e of[-5,-3.8,3.4]){let t=h(n,e);i.box(t[0],c,t[1],2.45,.95,.95,`#17191c`,m)}if(s){let e=h(n,7.6);o(e[0],e[1],1.5)&&(i.box(e[0],c+.5,e[1],2.4,2.6,2.1,l===`#ece9e2`?`#b5402f`:`#e9e6df`,m),i.box(e[0],c+1.8,e[1],2.46,.8,2.16,`#2c3a4a`,m))}g(n,13,1.25,4,!0)}}else if(c.k===`vraky`){let e=c.n??8;for(let t=0;t<e;t++){t%6==5&&(yield);let n=d*(t+.5)/e,i=h(n);if(a()<.12||!o(i[0],i[1],1.4)||[-2.2,2.2].some(e=>!o(i[0]+Math.sin(m)*e,i[1]+Math.cos(m)*e,1)))continue;let s=Y(...i),c=[`#c23b2e`,`#e9e6df`,`#2f5f8f`,`#d9a02c`,`#8fa3ad`,`#4e7a4a`,`#7d8387`][a()*7|0];r(i[0],s,i[1],m+(a()<.5?Math.PI:0),c),g(n,4.2,.9,2,!0)}}else if(c.k===`vagony`){let e=null;for(let t=0;t<=d;t+=1){let n=h(t),r=9,o=n,s=0;t%8==7&&(yield);for(let e of v9().near(n[0],n[1])){let[t,i]=D(n[0],n[1],e.a,e.b);t<r&&(r=t,o=[w(e.a[0],e.b[0],i),w(e.a[1],e.b[1],i)],s=-Math.atan2(e.b[1]-e.a[1],e.b[0]-e.a[0]))}if(r>8||e&&Math.hypot(e[0]-o[0],e[1]-o[1])<14.4||f9(...o)<9)continue;e=o;let l=Y(...o),u=w(1.6,2.9,a());i.box(o[0],l+.95,o[1],12.6,.35,2.7,`#3b3f44`,s),i.box(o[0],l+1.3,o[1],12.2,u,2.8,c.c??`#8c4a38`,s),u>2.3&&i.box(o[0],l+1.3+u,o[1],12.3,.18,2.9,`#b9b4a8`,s);for(let e of[-4.2,4.2])i.box(o[0]+Math.cos(s)*e,l+.12,o[1]-Math.sin(s)*e,2.6,.85,1.9,`#1e2124`,s)}}else if(c.k===`palety`){let n=c.n??4;for(let r=0;r<n;r++)for(let i of[-2,2]){let s=h(d*(r+.5)/n,i);if(a()<.15||!o(s[0],s[1],1.3))continue;let c=Y(...s),l=w(1,2.4,a());e.box(s[0],c,s[1],3,.2,2.6,`#a8855a`,m),e.box(s[0],c+.2,s[1],2.8,l,2.4,[`#c9b48e`,`#b9bcbc`,`#a8855a`,`#d8d2c4`][a()*4|0],m),t(s,s,1.4,c-2,c+l)}}else if(c.k===`hromada`){let n=(c.w??8)/2,r=c.h??3,i=h(d/2),o=Y(...i),s=(e,t)=>Array.from({length:14},(r,i)=>{let o=i/14*6.2832,s=e*w(.85,1.1,a()),c=h(d/2+Math.cos(o)*(d/2+n*.3)*s,Math.sin(o)*n*s);return[c[0],Y(...c)+t*w(.75,1.2,a())-(t?0:.3),c[1]]}),l=s(1,0),u=s(.55,r*.75),f=[i[0],o+r,i[1]];for(let t=0;t<14;t++){let n=(t+1)%14;e.quad(l[n],l[t],u[t],u[n],c.c??`#a99b86`),e.tri(u[n],u[t],f,c.c??`#a99b86`)}t(h(n*.7),h(Math.max(n*.7,d-n*.7)),n*.8,o-2,o+r)}}}}function*S9(e,t,n){let r=new k(24,12);for(let e of pn)r.add(e.p,e.p,{a:e.p,b:e.p,c:e});let i=(e,t)=>r.near(e,t).some(({c:n})=>{let r=e-n.p[0],i=t-n.p[1];return Math.abs(r*n.d[0]+i*n.d[1])<n.l+.2&&Math.abs(i*n.d[0]-r*n.d[1])<H(n.r)/2+.6}),a=new k(16,4),o=e=>{if(!n)return!0;let t=M(e.p,6);return!(t[0]>n[2]||t[2]<n[0]||t[1]>n[3]||t[3]<n[1])};for(let[e,t]of u.rails.entries())if(!t.b&&o(t))for(let n=1;n<t.p.length;n++)a.add(t.p[n-1],t.p[n],{a:t.p[n-1],b:t.p[n],i:e,k0:n===1,k1:n===t.p.length-1});let s=0;for(let[r,c]of u.rails.entries()){if(c.b||!o(c))continue;let l=[0];for(let e=1;e<c.p.length;e++)l.push(l[e-1]+Math.hypot(c.p[e][0]-c.p[e-1][0],c.p[e][1]-c.p[e-1][1]));let u=c.p.map((e,t)=>{let n=c.p[Math.max(0,t-1)],r=c.p[Math.min(c.p.length-1,t+1)],i=Math.hypot(r[0]-n[0],r[1]-n[1])||1;return[-(r[1]-n[1])/i,(r[0]-n[0])/i]});for(let o=0;o+1<c.p.length;o++){let d=c.p[o],f=c.p[o+1],p=l[o+1]-l[o];if(p<.01||n&&(Math.min(d[0],f[0])>n[2]||Math.max(d[0],f[0])<n[0]||Math.min(d[1],f[1])>n[3]||Math.max(d[1],f[1])<n[1]))continue;let m=e=>w(u[o][0],u[o+1][0],e),h=e=>w(u[o][1],u[o+1][1],e),g=(e,t,n)=>{let r=e/p;return[w(d[0],f[0],r)+m(r)*t,n,w(d[1],f[1],r)+h(r)*t]},_=(e,t=-1.25,n=1.25)=>{let r=-99;for(let i=0;i<=4;i++){let a=g(e,w(t,n,i/4),0);r=Math.max(r,Y(a[0],a[2]))}return r};for(let n=Math.ceil((l[o]-.4)/.9)*.9+.4-l[o];n<p;n+=.9){let o=n/p,c=w(d[0],f[0],o),l=w(d[1],f[1],o);if(!t(c,l)||i(c,l))continue;++s%80==0&&(yield);let u=-1.25,v=1.25,y=!1;for(let e of a.near(c,l)){if(e.i===r)continue;let[t,n]=D(c,l,e.a,e.b);if(t>2.4||n<=0&&e.k0||n>=1&&e.k1)continue;let i=e.b[0]-e.a[0],a=e.b[1]-e.a[1];if(Math.abs(i*m(o)+a*h(o))>.4*Math.hypot(i,a))continue;if(e.i<r){y=!0;break}let s=(w(e.a[0],e.b[0],n)-c)*m(o)+(w(e.a[1],e.b[1],n)-l)*h(o);u=Math.min(u,s-1.25),v=Math.max(v,s+1.25)}if(y)continue;let b=Math.max(_(n-.2,u,v),_(n+.2,u,v))+.06;e.quad(g(n-.2,v,b),g(n+.2,v,b),g(n+.2,u,b),g(n-.2,u,b),`#6d6052`)}let v=Math.ceil(p/1.5),y=_(0);for(let n=0;n<v;n++){let r=p*n/v,a=p*(n+1)/v,o=_(a),s=w(d[0],f[0],(n+.5)/v),c=w(d[1],f[1],(n+.5)/v);if(t(s,c)){let t=i(s,c)?.05:.14;for(let n of[-.75,.75])e.quad(g(r,n+.09,y+t),g(a,n+.09,o+t),g(a,n-.09,o+t),g(r,n-.09,y+t),`#a9a4a0`)}y=o}}}}var C9=`
  if(uSnow>0.){
    #ifdef K_KVET
      discard; // letní květiny v zimě nejsou
    #endif
    #ifdef K_WATER
      outgoingLight=mix(outgoingLight,mix(outgoingLight,dot(outgoingLight,vec3(.3,.59,.11))*vec3(.62,.92,1.10),.55)*.86,uSnow);
    #else
      vec3 dc=diffuseColor.rgb, sN=normalize((vec4(normal,0.)*viewMatrix).xyz); vec2 g=vWP.xz; float mx=max(dc.r,max(dc.g,dc.b)), mn=min(dc.r,min(dc.g,dc.b)), sm=0.;
      float tv=smoothstep(.50,.38,(mx-mn)/max(mx,.01))*step(dc.g,dc.r*1.06), n1=vn(g*.20+57.)*.7+vn(g*.8+57.)*.3, n2=vn(g*1.3+11.)-.5;
      #if defined(K_GROUND)||defined(K_DECK)
        { float l=dot(outgoingLight,vec3(.3,.59,.11)); outgoingLight=mix(outgoingLight,l*mix(vec3(1.10,.98,.84),vec3(.95,.99,1.07),tv),mix(.7,.55,tv)*uSnow); } // chladnější asfalt a dlažba, uschlá tráva na strmých svazích
      #endif
      #if defined(K_HOLY)
        sm=step(.5,dc.b); // holé stromy mají sníh namodelovaný na větvích
      #elif defined(K_GROUND)&&defined(USE_EMISSIVEMAP)
        vec2 mk=smoothstep(.35,.6,texture2D(emissiveMap,vEmissiveMapUv).gb); // hlavní silnice, vedlejší silnice
        sm=mix(1.,mix(smoothstep(.47,.49,n1),smoothstep(.715,.73,n1),mk.y)*(1.-mk.x),tv)*smoothstep(.20,.24,sN.y);
      #elif defined(K_DECK)
        sm=0.;
      #elif defined(K_LEAF)
        outgoingLight=mix(outgoingLight,dot(outgoingLight,vec3(.3,.59,.11))*vec3(1.05,.97,.86),.5*uSnow); // listí bez letní zeleně
        sm=smoothstep(.12,.26,sN.y+n2*.45);
      #elif defined(K_ROCK)
        sm=smoothstep(.30,.36,sN.y+n2*.12);
      #elif defined(K_TILE)
        sm=smoothstep(.40,.48,sN.y);
      #elif defined(K_WALL)||defined(K_ZEM)
        sm=0.;
      #elif defined(K_STOJI)
        sm=smoothstep(.72,.82,sN.y); // odstavená vozidla mají sníh na střeše a na kapotě
      #elif defined(K_KOLEJ)
        sm=smoothstep(.6,.8,sN.y)*smoothstep(.55,.58,n1);
      #elif defined(K_JEMNE)||defined(K_CISTE)
        sm=step(dc.r*1.1,dc.g)*step(dc.b*1.2,dc.g)*smoothstep(.6,.8,sN.y); // jen tráva na ostrůvcích mostů, zábradlí a jedoucí vozidla zůstávají čistá
      #else
        sm=smoothstep(.45,.6,sN.y); { vec2 o=(g-uB.xy)*uB.zw; if(min(o.x,o.y)<0.||max(o.x,o.y)>1.) sm*=1.-tv; } // silnice za okrajem mapy jsou čisté
      #endif
      if(sm>0.){ float sl=dot(reflectedLight.directDiffuse,vec3(1.))/max(dot(dc,vec3(1.)),.02); vec3 sc=mix(vec3(.33,.38,.51),mix(vec3(.60,.645,.72),vec3(.775,.79,.815),smoothstep(.60,.66,sl)),smoothstep(.15,.19,sl));
        outgoingLight=mix(outgoingLight,sc*(.95+.07*smoothstep(.48,.52,vn(g*.13)*.7+vn(g*.5)*.3))*(uInk>.5?1.:1.35),sm*uSnow); }
    #endif
  }`;{let e=ly,t=e.shadowmap_pars_fragment,n=t.indexOf(`float phi = interleavedGradientNoise`),r=t.indexOf(`) * 0.2;`,n);if(n<0||r<0)throw Error(`Změnil se shader stínů v Three.js, uprav light.ts`);e.shadowmap_pars_fragment=t.slice(0,n)+`shadow = 0.; for ( int k = 0; k < 9; k ++ ) shadow += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( k, 9, 0.6 ) * radius, shadowCoord.z ) ); shadow /= 9.;`+t.slice(r+8)}var w9=8,T9=w9*80,E9=Math.min(4,8192/f);function eS(){let e=C(77),t=new Uint16Array(65536);for(let n=0;n<t.length;n++)t[n]=iy.toHalfFloat(e());let n=new nh(t,256,256,vo,oo);return n.wrapS=n.wrapT=_a,n.magFilter=n.minFilter=Ca,n.needsUpdate=!0,n}var tS=class{night;g;d;u;hT=new nh(new Float32Array(T9*T9),T9,T9,vo,ao);sT=new nh(new Uint16Array(T9*T9).fill(iy.toHalfFloat(-60)),T9,T9,vo,oo);slot=new Map;constructor(e){this.night=e;let t=e?E9:4/f,n={type:oo,depthBuffer:!1};this.g=new du(f*t,Math.ceil(p*t),n),this.d=new du(f*t/2,Math.ceil(p*t/2),n);let r=this.hT,i=this.sT;r.wrapS=r.wrapT=i.wrapS=i.wrapT=_a,i.magFilter=i.minFilter=Ca,r.needsUpdate=i.needsUpdate=!0,this.u={lmG:{value:this.g.texture},lmD:{value:this.d.texture},hT:{value:r},wetT:{value:null},uB:{value:new lu(d.x0,d.z0,1/f,1/p)},hSz:{value:new X(T9,T9)},uNight:{value:e},uTime:{value:0},heads:{value:Array.from({length:12},()=>new lu(1e5,0,0,0))},headY:{value:Array(12).fill(0)},reflT:{value:null},shoreT:{value:i},noiseT:{value:eS()},reflM:{value:new mu},reflK:{value:.5},pxK:{value:0},uV:{value:new Z},uPersp:{value:0},uGloss:{value:0},uGloom:{value:0},uSnow:{value:0},uPruhled:{value:new lu(0,0,0,0)},uInk:{value:+!!ex},uSun:{value:new Z(0,1,0)}}}follow(e,t){let n=[];for(let r=Math.max(0,Math.floor((t-560-d.z0)/200));r<=Math.floor((t+560-d.z0)/200);r++)for(let i=Math.max(0,Math.floor((e-560-d.x0)/200));i<=Math.floor((e+560-d.x0)/200);i++)this.slot.get(r%w9*w9+i%w9)!==i+`,`+r&&n.push([Math.hypot(d.x0+(i+.5)*200-e,d.z0+(r+.5)*200-t),i,r]);n.sort((e,t)=>e[0]-t[0]);let r=!this.slot.size;for(let[,e,t]of n){let n=ct(e,t);if(!n)continue;let i=e%w9*80,a=t%w9*80,o=this.hT.image.data,s=this.sT.image.data;for(let e=0;e<80;e++)for(let t=0;t<80;t++){let r=(a+e)*T9+i+t,c=e*81+t;o[r]=n.h[c],s[r]=iy.toHalfFloat(n.shore[c])}if(this.slot.set(t%w9*w9+e%w9,e+`,`+t),this.hT.needsUpdate=this.sT.needsUpdate=!0,!r)break}}bake(e,t,n){let r=new uv(0,1,1,0,-1,1);for(let i of[!1,!0]){let a=[],o=[],s=[];for(let e of t.filter(e=>e.deck===i))for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])a.push(e.x+t*e.r,e.z+n*e.r,0),o.push(e.x,e.z,e.r),s.push(e.c.r,e.c.g,e.c.b);let c=new Cp;c.setAttribute(`position`,new lp(a,3)),c.setAttribute(`ctr`,new lp(o,3)),c.setAttribute(`col`,new lp(s,3));let l=new Em(c,new b1({side:2,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendSrc:201,blendDst:201,uniforms:{...this.u,occ:{value:n},sh:{value:+!i}},vertexShader:`uniform vec4 uB; attribute vec3 ctr,col; varying vec2 p; varying vec3 c,k; void main(){ p=position.xy; c=ctr; k=col; gl_Position=vec4((p-uB.xy)*uB.zw*2.-1.,0.,1.); }`,fragmentShader:`uniform vec4 uB; uniform sampler2D occ; uniform float sh; varying vec2 p; varying vec3 c,k;
        void main(){ vec2 v=p-c.xy; float d=length(v), LH=6.5; float a=pow(max(0.,1.-d/c.z),1.6)*(LH*LH*LH)/pow(d*d+LH*LH,1.5)*1.6;
          a += pow(max(0.,1.-d/c.z),3.)*.18; float s=1.;
          if(sh>.5&&a>.002){ for(int i=0;i<40;i++){ float t=(float(i)+.5)/40.; float h=texture2D(occ,(c.xy+v*t-uB.xy)*uB.zw).r*25.; if(t<.97) s=min(s,1.-smoothstep(0.,.5,h-LH*(1.-t))); } }
          gl_FragColor=vec4(k*a*mix(.1,1.,s), exp(-d*d*.9)); }`}));l.frustumCulled=!1;let u=new Td;u.add(l),e.setRenderTarget(i?this.d:this.g),e.setClearColor(0,0),e.clear(),a.length&&e.render(u,r)}e.setRenderTarget(null)}patch(e,t){return e.customProgramCacheKey=()=>t,e.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 wq=vec4(transformed,1.);
        #ifdef USE_INSTANCING
        wq=instanceMatrix*wq;
        #endif
        vWP=(modelMatrix*wq).xyz;`),t===`car`&&(e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float bezLaku,natoc; attribute vec3 rejd;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
if(rejd.z>.5){ float nc=cos(natoc),ns=sin(natoc); vec2 nd=transformed.xz-rejd.xy; transformed.xz=rejd.xy+vec2(nd.x*nc+nd.y*ns,nd.y*nc-nd.x*ns); } // přední kola`).replace(`#include <color_vertex>`,`#include <color_vertex>
#if defined(USE_COLOR)&&defined(USE_INSTANCING_COLOR)
if(bezLaku>.5) vColor.rgb=color;
#endif`)),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        #define K_${t.toUpperCase()}
        varying vec3 vWP; uniform sampler2D lmG,lmD,hT,wetT,reflT,shoreT,noiseT; uniform vec4 uB; uniform vec2 hSz; uniform float uInk,uNight,uTime,reflK,pxK,uPersp,uGloss,uGloom,uSnow; uniform vec3 uV,uSun; uniform vec4 uPruhled; uniform vec4 heads[12]; uniform float headY[12]; uniform mat4 reflM;
        float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
        float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return textureLod(noiseT,(i+f+.5)/256.,0.).r; }
        ${ex?ix:``}
        float kF=0.; // 1 = ploška s ostrou hranou
        // zjednodušená obloha pro odlesky: teplý obzor, modrý zenit, mraky ukotvené ve světě
        vec3 skyR(vec3 r,vec2 p,float k){ float y=clamp(r.y,0.,1.); vec3 c=mix(mix(vec3(1.05,.98,.86),vec3(.62,.66,.70),uGloom),mix(vec3(.30,.52,.80),vec3(.44,.49,.54),uGloom),pow(y,.6)); float m=vn(p*k+r.xz*3.); return mix(c,vec3(1.7,1.62,1.5),smoothstep(.50,.64,m)*(1.-uGloom*.85)); }
        vec2 toLM(vec2 p){ return (p-uB.xy)*uB.zw; }
        vec2 toT(vec2 p){ return ((p-uB.xy)/${J.toFixed(1)}+.5)/hSz; }
        float gh(vec2 p){ return texture2D(hT,toT(p)).r; }
        vec3 lamps(vec3 p, vec3 n){
          vec2 o=n.xz; float up=max(n.y,0.); vec2 a=toLM(p.xz+o*.7), b=toLM(p.xz+o*2.6); float h=p.y-gh(p.xz+o);
          float wg=exp(-max(0.,h-5.)/3.), wd=smoothstep(${11.4.toFixed(1)},${12.6.toFixed(1)},p.y)*exp(-max(0.,p.y-${19 .toFixed(1)})/5.);
          vec3 A=texture2D(lmG,a).rgb*wg+texture2D(lmD,a).rgb*wd, Bb=texture2D(lmG,b).rgb*wg+texture2D(lmD,b).rgb*wd;
          float la=dot(A,vec3(.33)), lb=dot(Bb,vec3(.33)); float dir=clamp(.55+(lb-la)/(la+lb+1e-4)*2.2,.08,1.3);
          vec3 r=mix(A*dir,A,up);
          for(int i=0;i<12;i++){ vec2 v=p.xz-heads[i].xy; float d=length(v); if(d>34.||abs(p.y-headY[i])>4.) continue; float c=dot(v/max(d,.01),heads[i].zw); float k=smoothstep(.86,.985,c)*pow(1.-d/34.,2.)*smoothstep(.3,3.,d);
            r+=vec3(1.,.86,.6)*k*1.5*mix(max(0.,dot(n.xz,-v/d)),1.,up); }
          return r; }`).replace(`#include <map_fragment>`,`#include <map_fragment>
        #ifdef K_STROM
        if(uPruhled.w>.05){ vec3 pd=uPruhled.xyz-cameraPosition, pv=vWP-cameraPosition; float pl=length(pd), pt=dot(pv,pd)/pl; if(pt<pl-.6&&length(pv-pd*(pt/pl))<uPruhled.w*pt/pl) discard; } // strom mezi kamerou a postavou
        #endif
        #ifdef K_GROUND
        if(uNight>.5)
        { vec3 fn=normalize(cross(dFdx(vWP),dFdy(vWP))); float st=smoothstep(.80,.62,abs(fn.y))*step(vWP.z,-18.);
          vec2 q=abs(fn.x)>abs(fn.z)?vec2(vWP.z,vWP.y):vec2(vWP.x,vWP.y);
          float str=0.; if(st>.001){ str=vn(q*vec2(.55,.16)); float bl=vn(q*vec2(.9,.45)+7.), fi=h21(floor(q*3.));
          vec3 rk=mix(vec3(.13,.115,.105),vec3(.36,.31,.26),smoothstep(.2,.85,str*.6+bl*.5)); rk*=.85+.25*fi; rk*=1.-.55*smoothstep(.06,.0,abs(bl-.5)); rk=mix(rk,mix(vec3(.20,.26,.07),vec3(.12,.17,.06),uNight),smoothstep(.62,.78,vn(q*.22+3.))); 
          diffuseColor.rgb=mix(diffuseColor.rgb,rk,st); } }
        else { vec3 fn=normalize(cross(dFdx(vWP),dFdy(vWP))); float gm=smoothstep(1.06,1.2,diffuseColor.g/max(diffuseColor.r,.01)), st=vWP.x>260.?step(abs(fn.y),.68)*step(9.5,vWP.y)*gm:step(abs(fn.y),.80)*step(vWP.z,-60.);
          diffuseColor.rgb=mix(diffuseColor.rgb*mix(vec3(1.),mix(vec3(.82,.94,.78),vec3(1.16,1.06,.86),vn(vWP.xz*.03)),gm),mix(vec3(.30,.265,.235),vec3(.44,.40,.355),vn(vWP.xz*.05+vWP.y*.06)),st); kF=max(st,gm); }
        #endif
        #ifdef K_WATER
        if(uNight>.5) diffuseColor.rgb*=.8+.4*vn(vWP.xz*vec2(.12,.5)+uTime*vec2(.25,.1));
        else { // od břehu: písek pod hladinou, tyrkys, tmavě modrá hloubka; pod hladinou obrysy velkých plochých kamenů
          vec2 g=vWP.xz, w=vec2(vn(g*.22+uTime*.12),vn(g*.22+9.-uTime*.1))-.5; vec2 e=g+w*1.6; float s=texture2D(shoreT,toT(e)).r, n=vn(g*.045)-.5;
          float d=s+n*14.*smoothstep(1.,14.,s); vec3 c=mix(vec3(.085,.47,.50),vec3(.014,.255,.42),smoothstep(.5,11.,d)); c=mix(c,vec3(.005,.095,.235),smoothstep(8.,32.,d));
          float z=smoothstep(3.,8.,s)*smoothstep(38.,16.,d);
          if(z>0.){ vec2 q=e/11.,i=floor(q),f=q-i,id=i; float m=9.,m2=9.; for(int a=-1;a<=1;a++) for(int b=-1;b<=1;b++){ vec2 o=vec2(a,b),k=i+o,h=o+.15+.7*vec2(h21(k),h21(k+31.))-f; float l=dot(h,h); if(l<m){ m2=m; m=l; id=k; } else m2=min(m2,l); }
            c=mix(c,vec3(.04,.42,.50)*(.8+.4*h21(id+5.)),z*.42*step(.52,h21(id+77.))*smoothstep(.10,.16,sqrt(m2)-sqrt(m))); }
          diffuseColor.rgb=mix(c,vec3(.62,.66,.50),.55*smoothstep(2.6,.2,s)); }
        #endif`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        #ifdef K_TILE
        if(uSnow>.5) normal=normalize(vNormal); // tašky jsou pod sněhem, kresba střechy zmizí
        #endif
        #ifdef K_GROUND
        if(kF>0.) normal=normalize(mix(normal,normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition))),kF));
        #endif`).replace(`#include <opaque_fragment>`,`
        { vec3 wn=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 V=normalize(mix(uV,cameraPosition-vWP,uPersp));
        #ifdef K_WATER
          if(uInk>.5){} else if(uGloss>0.){ // denní hladina: dlouhé hladké vlny, zvlněný odraz a řídký třpyt
            float t=uTime; vec2 g=vWP.xz; float fw=smoothstep(.6,.15,fwidth(g.x)+fwidth(g.y));
            float a=vn(g*vec2(.09,.30)+vec2(t*.10,t*.17)), b=vn(g*vec2(.21,.72)+vec2(-t*.17,t*.13)), c=vn(g*vec2(.8,2.3)+vec2(-t*.5,t*.45)), wv=a*.6+b*.4;
            vec4 q0=reflM*vec4(g.x,0.,g.y,1.), q=reflM*vec4(g.x+(a-.5)*3.+(c-.5)*.8,0.,g.y+(b-.5)*8.+(c-.5)*1.6,1.), q2=reflM*vec4(g.x+V.x*5.,0.,g.y+V.z*5.,1.); vec2 sd=q2.xy/q2.w-q0.xy/q0.w; vec3 rc=vec3(0.);
            for(int i=0;i<5;i++) rc+=min(texture2D(reflT,q.xy/q.w-sd*(float(i)-1.)*.09).rgb,vec3(3.))*.2;
            float fr=reflK*.5+.5*pow(1.-max(V.y,0.),3.); outgoingLight*=.86+.5*smoothstep(.3,.72,wv);
            rc*=vec3(.52,.80,1.); outgoingLight=mix(outgoingLight,rc,clamp(fr*(.55+.6*b),0.,.6));
            outgoingLight+=vec3(.20,.34,.40)*smoothstep(.60,.80,wv)*.20*uGloss;
            float big=smoothstep(.48,.78,vn(g*vec2(.03,.05)+t*.02)); outgoingLight+=vec3(1.,.95,.84)*smoothstep(.70,.82,c)*smoothstep(.50,.66,wv)*fw*(.05+1.3*big)*(1.-uGloom)*uGloss;
          } else {
          vec2 w1=vWP.xz*vec2(.35,1.1); float t=uTime;
          vec2 rp=vec2(vn(w1+vec2(t*.7,t*.35))-.5, vn(w1*1.7-vec2(t*.5,t*.6))-.5); rp+=.5*vec2(vn(w1*3.1+t)-.5,vn(w1*3.7-t)-.5);
          rp*=mix(.2,1.,uNight); vec4 q=reflM*vec4(vWP.x+rp.x*1.6,0.,vWP.z+rp.y*3.4,1.); vec2 ru=q.xy/q.w; vec3 rc=vec3(0.); float tw=0.;
          vec4 q2=reflM*vec4(vWP.x+V.x*7.,0.,vWP.z+V.z*7.,1.); vec2 sd=q2.xy/q2.w-(reflM*vec4(vWP.x,0.,vWP.z,1.)).xy/q.w;
          for(int i=0;i<9;i++){ float f=float(i)/8.; float w=1.-f*.8; rc+=min(texture2D(reflT,ru-sd*(f*.55-.06)*(.35+uNight)).rgb,vec3(4.))*w; tw+=w; }
          rc/=tw; float fr=reflK; float glint=uNight*smoothstep(mix(.62,.5,uNight),mix(.86,.8,uNight),rp.x+rp.y);
          fr=mix(fr+.45*pow(1.-max(V.y,0.),3.),fr,uNight);
          outgoingLight=outgoingLight*(1.-fr*.6)+rc*fr*(.75+.9*glint)+vec3(.9,.95,1.)*glint*(.10-.085*uNight);
          }
        #else
          if(uNight>.01) outgoingLight+=diffuseColor.rgb*lamps(vWP,wn)*uNight;
          if(uGloss>0.){ // odlesky slunce a oblohy na pevných plochách
            float lit=smoothstep(.02,.25,dot(reflectedLight.directDiffuse,vec3(1.))/max(dot(diffuseColor.rgb,vec3(1.)),.02));
            vec3 hv=normalize(V+uSun), rv=reflect(-V,wn); float nh=max(dot(wn,hv),0.), fz=pow(1.-max(dot(wn,V),0.),4.); vec3 add=vec3(0.);
            #if defined(K_CAR)
              float gs=1.-smoothstep(.02,.05,dot(diffuseColor.rgb,vec3(.33))); vec3 sk=skyR(rv,vWP.xz,.7); add=sk*sk*(mix(.045,.08,gs)+.25*fz)*step(.35,vWP.y-gh(vWP.xz)+step(4.,vWP.y)*9.)+vec3(1.,.9,.72)*(pow(nh,60.)*2.5)*lit;
            #elif defined(K_WALL)
              vec2 cl=floor(vMapUv*8.); float gs=(1.-smoothstep(.13,.24,dot(texture2D(map,vMapUv).rgb,vec3(.33))))*step(abs(wn.y),.5); vec3 wt=normalize(wn+vec3(h21(cl)-.5,h21(cl+3.)*.5,h21(cl+7.)-.5)*.35);
              vec3 r2=reflect(-V,wt); r2.y=abs(r2.y); vec3 sk=skyR(r2,vec2(vWP.x+vWP.z,vWP.y*1.4),.5); add=sk*sk*gs*(.09+.3*fz);
            #elif defined(K_TILE)
              add=vec3(1.,.86,.66)*(pow(nh,40.)*.26+pow(nh,160.)*1.1*smoothstep(.16,.05,fwidth(vWP.x)+fwidth(vWP.y)+fwidth(vWP.z)))*lit+vec3(.5,.62,.75)*fz*.25;
            #elif defined(K_LEAF)
              add=vec3(1.,.95,.7)*pow(nh,14.)*.10*lit;
            #elif defined(K_ROCK)
              add=vec3(1.,.93,.8)*pow(nh,18.)*.12*lit;
            #elif defined(K_OBJ)
              add=vec3(1.,.92,.78)*pow(nh,50.)*.5*lit+vec3(.5,.62,.75)*fz*.2;
            #endif
            #if !defined(K_CAR)&&!defined(K_WALL)
              add*=1.-uGloom;
            #endif
            outgoingLight+=add*uGloss; }
          #if defined(K_GROUND)||defined(K_DECK)
          if(uGloom>0.){ // mokrá vozovka a dlažba: ztmavne a v loužích se odráží šedá obloha
            float mx=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)), mn=min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)), hard=smoothstep(.55,.30,(mx-mn)/max(mx,.01))*smoothstep(.8,.95,wn.y)*uGloom;
            float pud=smoothstep(.60,.78,vn(vWP.xz*.20)*.7+vn(vWP.xz*.8)*.3)*smoothstep(.62,.42,mx); outgoingLight*=1.-.30*hard; outgoingLight=mix(outgoingLight,vec3(.40,.45,.50)*(.75+.5*vn(vWP.xz*.09+V.xz*4.)),hard*(.06+.34*pud)); }
          #endif
          #ifdef K_LEAF
          outgoingLight+=diffuseColor.rgb*vec3(1.,.95,.6)*.12*(1.-uNight);
          #endif
          #if defined(K_GROUND)||defined(K_DECK)
          if(uNight>.01) { float wet=1.;
            #ifdef K_GROUND
            wet=texture2D(wetT,toLM(vWP.xz)).r;
            #endif
            float pud=smoothstep(.42,.66,vn(vWP.xz*.23)*.7+vn(vWP.xz*.9)*.3); wet*=mix(.12,1.,pud);
            vec2 jit=(vec2(vn(vWP.xz*3.),vn(vWP.xz*3.+9.))-.5)*.5; vec2 rr=vWP.xz-V.xz/max(V.y,.2)*6.7+jit;
            vec4 a=texture2D(lmG,toLM(rr)), b=texture2D(lmD,toLM(rr));
            #ifdef K_DECK
            vec3 sp=b.rgb*b.a*.3;
            #else
            vec3 sp=a.rgb*a.a;
            #endif
            outgoingLight+=(sp*1.0+vec3(.012,.02,.04)*pud)*wet*uNight; }
          #endif
        #endif
        }
        ${ex?ax:``}
        ${C9}
        #include <opaque_fragment>
        ${ex?`gl_FragColor.a=inkA;`:``}`)},e}};new Int32Array(new Float64Array(1).buffer);function nS(e,t=Math.PI/3,n=1e-4){n=Math.max(n,2**-52);let r=e.index?e.toNonIndexed():e,i=r.attributes.position,a=i.count,o;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)o=i.array;else{o=new Float64Array(a*3);for(let e=0;e<a;e++)o[3*e+0]=i.getX(e),o[3*e+1]=i.getY(e),o[3*e+2]=i.getZ(e)}let s=Math.cos(t),c=(1+1e-10)/n,l=a/3,u=new Float64Array(l*3);for(let e=0;e<l;e++){let t=9*e,n=o[t+0],r=o[t+1],i=o[t+2],a=o[t+3],s=o[t+4],c=o[t+5],l=o[t+6],d=o[t+7],f=o[t+8],p=l-a,m=d-s,h=f-c,g=n-a,_=r-s,v=i-c,y=m*v-h*_,b=h*g-p*v,x=p*_-m*g,S=1/(Math.sqrt(y*y+b*b+x*x)||1);u[3*e+0]=y*S,u[3*e+1]=b*S,u[3*e+2]=x*S}let d=new Int32Array(a),f=new Float64Array(a*3),p=1;for(;p<a*2;)p<<=1;let m=p-1,h=new Int32Array(p),g=0;for(let e=0;e<a;e++){let t=3*e,n=Math.trunc(o[t+0]*c),r=Math.trunc(o[t+1]*c),i=Math.trunc(o[t+2]*c),a=(Math.imul(n,73856093)^Math.imul(r,19349663)^Math.imul(i,83492791))&m;for(;;){let t=h[a];if(t===0){let t=3*g;f[t+0]=n,f[t+1]=r,f[t+2]=i,h[a]=g+1,d[e]=g++;break}let o=3*(t-1);if(f[o+0]===n&&f[o+1]===r&&f[o+2]===i){d[e]=t-1;break}a=a+1&m}}let _=new Int32Array(g+1);for(let e=0;e<a;e++)_[d[e]+1]++;for(let e=0;e<g;e++)_[e+1]+=_[e];let v=new Int32Array(a),y=_.slice(0,g);for(let e=0;e<l;e++){let t=3*e;v[y[d[t+0]]++]=e,v[y[d[t+1]]++]=e,v[y[d[t+2]]++]=e}let b=new Float32Array(a*3);for(let e=0;e<l;e++){let t=3*e,n=u[t+0],r=u[t+1],i=u[t+2];for(let e=0;e<3;e++){let a=t+e,o=d[a],c=0,l=0,f=0;for(let e=_[o],t=_[o+1];e<t;e++){let t=3*v[e],a=u[t+0],o=u[t+1],d=u[t+2];n*a+r*o+i*d>s&&(c+=a,l+=o,f+=d)}let p=1/(Math.sqrt(c*c+l*l+f*f)||1);b[3*a+0]=c*p,b[3*a+1]=l*p,b[3*a+2]=f*p}}return r.setAttribute(`normal`,new op(b,3,!1)),r}var rS=`#1c4c9c`,iS=`#f4cf2f`,aS=`#191c20`,oS=`#8f979c`,sS=`#d9a635`,cS=`#f2f1ec`,lS={P:`1111010001111101000010000`,O:`0111010001100011000101110`,L:`1000010000100001000011111`,I:`0111000100001000010001110`,C:`0111110000100001000001111`,E:`1111110000111101000011111`};function uS(e,t,n,r,i,a,o){let s=[r[1]*i[2]-r[2]*i[1],r[2]*i[0]-r[0]*i[2],r[0]*i[1]-r[1]*i[0]],c=(e,t)=>[0,1,2].map(o=>n[o]+(r[o]*e+i[o]*t)*a+s[o]*.006);[...t].forEach((t,n)=>{for(let r=0;r<5;r++)for(let i=0;i<5;i++)if(lS[t][r*5+i]===`1`){let a=i;for(;a<4&&lS[t][r*5+a+1]===`1`;)a++;let s=n*6;e.quad(c(s+i,4-r),c(s+a+1,4-r),c(s+a+1,5-r),c(s+i,5-r),o),i=a}})}var dS=(e,t)=>(e.length*6-1)*t,fS={kombi:{y:1.53,z:-.35,w:1.2,my:.58,mz:2.36,mx:.33},dodavka:{y:2.475,z:.62,w:1.4,my:.78,mz:2.77,mx:.42}};function pS(e,t){e.box(0,t.y,t.z,t.w,.05,.34,`#2b3036`);let n=t.w/6;for(let r=0;r<6;r++)e.box(-t.w/2+n*(r+.5),t.y+.05,t.z,n*.94,.13,.3,r===2||r===3?`#cfd6da`:r>3?`#8e1f1a`:`#1d3f86`,.92,.8);for(let n of[-1,1])e.box(n*t.mx,t.my,t.mz,.2,.07,.05,n>0?`#8e1f1a`:`#1d3f86`)}function mS(e,t,n){let r=fS[t],i=r.w/6,a=n?`#ff3a28`:`#2f8dff`,o=n?1:-1;for(let t of[.5,1.5])e.box(o*(r.w/2-i*t),r.y+.04,r.z,i,.16,.33,a,.95,.85);e.box(o*r.mx,r.my-.01,r.mz+.01,.22,.09,.07,a)}function hS(e,t,n){let r=`POLICIE`,i=n.d/2;t(-i,i,n.y,n.y+n.h,rS),t(-i,i,n.y+n.h,n.y+n.h+.045,iS,.014);for(let[e,r]of[[-i+.1,-i+.42],[i-.62,i-.34]])t(e,r,n.y,n.y+n.h,iS,.018);{let[t,i,a]=n.bok,o=dS(r,a);uS(e,r,[t,i,.05+o/2],[0,0,-1],[0,1,0],a,aS),uS(e,r,[-t,i,.05-o/2],[0,0,1],[0,1,0],a,aS)}{let[t,i,a,o]=n.kap;uS(e,r,[dS(r,a)/2,t,i-2.5*a],[-1,0,0],[0,-o,1],a,aS)}{let[t,i,a]=n.str;uS(e,r,[dS(r,a)/2,t,i-2.5*a],[-1,0,0],[0,0,1],a,aS)}{let[t,a,o,s]=n.zad,c=-i-.012;e.quad([t/2,a,c],[-t/2,a,c],[-t/2,a+o,c],[t/2,a+o,c],rS),uS(e,r,[dS(r,s)/2,a+(o-5*s)/2,c-.004],[-1,0,0],[0,1,0],s,iS)}}function gS(e,t){hS(e,t(e),{y:.44,h:.17,d:4.7,bok:[.927,.678,.029],kap:[.925,1.62,.026,.12],str:[1.545,-1.15,.026],zad:[1,.62,.2,.022]}),pS(e,fS.kombi)}var _S=[`#c8322b`,`#2f7d4a`,`#f2f1ec`,`#d9a635`,`#2f5f8f`,`#8a3f7a`,`#e07a9a`,`#4aa0a8`,`#e8842c`,`#1f5b3a`],vS=[`#f3d25a`,`#f7f4ea`,`#c8322b`,`#2f7d4a`];function yS(e,t,n,r,i,a,o,s,c,l,u){let d=new mu().makeRotationFromEuler(new wu(c,s,c*.6,`YXZ`)),f=new Z,p=(e,i,a)=>(f.set(e,i,a).applyMatrix4(d),[t+f.x,n+f.y,r+f.z]),m=(t,n,r,i,a,o=0,s=0)=>{let c=(e,a,c)=>p(o+e*t/2,i+a*n,s+c*r/2);e.quad(c(-1,0,1),c(1,0,1),c(1,1,1),c(-1,1,1),a),e.quad(c(1,0,-1),c(-1,0,-1),c(-1,1,-1),c(1,1,-1),a),e.quad(c(1,0,1),c(1,0,-1),c(1,1,-1),c(1,1,1),a),e.quad(c(-1,0,-1),c(-1,0,1),c(-1,1,1),c(-1,1,-1),a),e.quad(c(-1,1,1),c(1,1,1),c(1,1,-1),c(-1,1,-1),a)};m(i,a,o,0,l);let h=Math.min(i,o)*.17,g=.014;m(h,a+g,o+g*2,0,u),m(i+g*2,a+g,h,0,u);for(let e of[-1,1])m(h*1.3,h*.9,h*.8,a,u,e*h*.75)}function bS(e,t,n,r,i,a,o){let s=C(o),c=Math.ceil(a/.42);for(let o=0;o<c;o++){let l=o/c,u=i+l*a,d=r*(1-l*l*.62)+(o?.18:0),f=t+(n-t)*l*l*.3,p=n-(n-t)*l*l*.26,m=Math.max(1,Math.round(d/.52)),h=Math.max(1,Math.round((p-f)/.56));for(let t=0;t<m;t++)for(let n=0;n<h;n++){let r=()=>.4+s()*.26;yS(e,(-.5+(t+.5)/m)*d+(s()-.5)*.16,u+(s()-.5)*.12,f+(n+.5)/h*(p-f)+(s()-.5)*.16,r(),.32+s()*.3,r(),s()*1.5,(s()-.5)*(o?.7:.2),_S[s()*_S.length|0],vS[s()*vS.length|0])}}yS(e,.05,i+a+.02,(t+n)/2,.55,.5,.55,.6,.2,`#c8322b`,`#f3d25a`)}function xS(e,t,n,r,i,a=i){let o=t.map(([e,t])=>new X(e,t)),s=r1.isClockWise(o),c=r1.triangulateShape(o,[]);for(let l of[1,-1]){let u=(t,n,r,i,a)=>a===l>0?e.tri(t,n,r,i):e.tri(t,r,n,i),d=(e,n)=>[l*n,t[e][1],t[e][0]];for(let e of c){let[t,a,s]=e,c=(o[a].x-o[t].x)*(o[s].y-o[t].y)-(o[a].y-o[t].y)*(o[s].x-o[t].x)<0;u(d(t,r),d(a,r),d(s,r),i,c),u(d(t,n),d(a,n),d(s,n),i,!c)}t.forEach((e,i)=>{let o=(i+1)%t.length;u(d(i,n),d(i,r),d(o,r),a,s),u(d(i,n),d(o,r),d(o,n),a,s)})}}function SS(e,t,n,r,i,a){let o=t.map((e,n)=>{let r=t[Math.max(0,n-1)],i=t[Math.min(t.length-1,n+1)],a=Math.hypot(i[0]-r[0],i[1]-r[1])||1;return[-(i[1]-r[1])/a,(i[0]-r[0])/a]});for(let s of[1,-1]){let c=(e,a,c)=>[s*n+a*r/2,t[e][1]+o[e][1]*c*i*.5,t[e][0]+o[e][0]*c*i*.5];for(let n=0;n+1<t.length;n++)for(let[t,r,i,o]of[[1,1,-1,1],[-1,1,-1,-1],[-1,-1,1,-1],[1,-1,1,1]])e.quad(c(n,t,r),c(n,i,o),c(n+1,i,o),c(n+1,t,r),a)}}var CS=(e,t,n,r,i,a,o=0)=>Array.from({length:a+1},(s,c)=>{let l=c/a,u=r+(i-r)*l,d=n*(1-o*l);return[e+Math.cos(u)*d,t+Math.sin(u)*d]}),wS=(e,t,n,r,i=.62,a=sS)=>{SS(e,[[t-.12,.2],[t,.1],[n,.1],...CS(n,.1+i,i,-Math.PI/2,Math.PI*1.05,14,.45)],r,.12,.1,a);for(let i=t+.5;i<n;i+=(n-t-.8)/3)e.box(r,.1,i,.07,.5,.07,a),e.box(-r,.1,i,.07,.5,.07,a)},TS=(e,t,n,r)=>{let i=Array.from({length:10},(e,t)=>{let n=Math.PI/2+t*Math.PI/5,i=t%2?r*.42:r;return[Math.cos(n)*i,Math.sin(n)*i]});e.box(0,t-r*1.1,n,.05,r*.8,.05,oS);for(let r of[1,-1])for(let a=0;a<10;a++){let o=i[a],s=i[(a+1)%10],c=[o[0],t+o[1],n],l=[s[0],t+s[1],n],u=[0,t,n+r*.09];r>0?e.tri(u,c,l,`#f6cf4a`):e.tri(u,l,c,`#f6cf4a`)}},ES=(e,t,n,r,i,a)=>{for(let o=0;o<a;o++)for(let s of[-1,1])e.box(s*t,n,r+(i-r)*(o+.5)/a,.12,.12,.12,`#f0c33c`,.6)},eC=`#1d2935`,tC=`#121a23`,nC=`#17191c`,rC=`#25292e`,iC=`#8b9399`,aC=`#f3f7f8`,oC=`#b3201c`,sC=`#e8912a`,cC=`#8f979c`,lC=(e,t,n)=>e+(t-e)*n,uC=(e,t)=>{if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0])return lC(e[n-1][1],e[n][1],(t-e[n-1][0])/(e[n][0]-e[n-1][0]));return e.at(-1)[1]},dC=(e,t=.035)=>e.sort((e,t)=>e-t).filter((e,n,r)=>!n||e-r[n-1]>t),fC=class{t=[];kola=[];tri(e,t,n,r){let i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],a=[n[0]-e[0],n[1]-e[1],n[2]-e[2]];Math.hypot(i[1]*a[2]-i[2]*a[1],i[2]*a[0]-i[0]*a[2],i[0]*a[1]-i[1]*a[0])>1e-6&&this.t.push({p:[e,t,n],c:r})}quad(e,t,n,r,i){this.tri(e,t,n,i),this.tri(e,n,r,i)}both(e,t,n,r,i){this.quad(e,t,n,r,i);let a=e=>[-e[0],e[1],e[2]];this.quad(a(r),a(n),a(t),a(e),i)}box(e,t,n,r,i,a,o,s=1,c=s,l=o){let u=(o,l,u)=>[e+o*r*(l?s:1)/2,t+l*i,n+u*a*(l?c:1)/2];this.quad(u(-1,0,1),u(1,0,1),u(1,1,1),u(-1,1,1),o),this.quad(u(1,0,-1),u(-1,0,-1),u(-1,1,-1),u(1,1,-1),o),this.quad(u(1,0,1),u(1,0,-1),u(1,1,-1),u(1,1,1),o),this.quad(u(-1,0,-1),u(-1,0,1),u(-1,1,1),u(-1,1,-1),o),this.quad(u(-1,1,1),u(1,1,1),u(1,1,-1),u(-1,1,-1),l)}loft(e,t){for(let n=0;n+1<e.length;n++)for(let r=0;r+1<e[n].length;r++){let i=t(n,r);i&&this.both(e[n][r],e[n][r+1],e[n+1][r+1],e[n+1][r],i)}}cap(e,t,n){for(let r=0;r+1<e.length;r++){let i=0;for(let[a,o]of n(r)){let n=(e,t)=>[e[0]*t,e[1],e[2]],s=[n(e[r],i),n(e[r],a),n(e[r+1],a),n(e[r+1],i)];if(i)t>0?this.both(s[0],s[1],s[2],s[3],o):this.both(s[3],s[2],s[1],s[0],o);else{let e=e=>[-e[0],e[1],e[2]];t>0?this.quad(e(s[1]),s[1],s[2],e(s[2]),o):this.quad(s[1],e(s[1]),e(s[2]),s[2],o)}i=a}}}kolo(e,t,n,r,i=10,a=iC,o=n){for(let s of[-1,1]){let c=this.t.length,l=s*e,u=l-s*r,d=(e,n,r)=>{let a=(n+.5)/i*Math.PI*2;return[r,o+Math.sin(a)*e,t+Math.cos(a)*e]},f=(e,t,n,r)=>s>0?this.tri(e,t,n,r):this.tri(e,n,t,r);for(let e=0;e<i;e++){let t=d(n,e,u),r=d(n,e+1,u),i=d(n,e+1,l),a=d(n,e,l);f(t,i,r,nC),f(t,a,i,nC)}for(let e=1;e+1<i;e++)f(d(n,0,l),d(n,e+1,l),d(n,e,l),nC),f(d(n*.58,0,l+s*.012),d(n*.58,e+1,l+s*.012),d(n*.58,e,l+s*.012),a);this.kola.push({x:l-s*r/2,z:t,od:c,po:this.t.length})}}valec(e,t,n,r,i,a,o=14,s=a){let c=(e,t,a=1)=>{let s=(e+.5)/o*Math.PI*2;return[Math.cos(s)*r*a,n+Math.sin(s)*i*a,t]},l=.22;for(let n=0;n<o;n++)this.quad(c(n,e),c(n+1,e),c(n+1,t),c(n,t),a),this.quad(c(n,t),c(n+1,t),c(n+1,t+l,.72),c(n,t+l,.72),s),this.quad(c(n+1,e),c(n,e),c(n,e-l,.72),c(n+1,e-l,.72),s);for(let n=1;n+1<o;n++)this.tri(c(0,t+l,.72),c(n,t+l,.72),c(n+1,t+l,.72),s),this.tri(c(0,e-l,.72),c(n+1,e-l,.72),c(n,e-l,.72),s)}};function pC(e,t){let n=t.d/2,r=t.kolo??.32,i=t.y0??.24,a=r*1.24,o=t.s/2,s=t.beltR??t.belt,[c,l,u,d]=t.g,f=t.osy/2+(t.posun??.05),p=f-t.osy,m=t.ostre,h=[[-n,t.zad],[-n+.09,Math.max(t.zad,s-(c<-n+.3?.03:.01))],[Math.max(c,-n+.13),s],[d,t.belt],[n-.24,t.hood],[n,t.nos]],g=m?[[-n,.93],[-n+.15,.99],[n-.3,.98],[n,.9]]:[[-n,.83],[-n+.3,.965],[-n+.8,1],[n-.9,1],[n-.42,.955],[n-.18,.88],[n,.7]],_=e=>{let t=i;for(let n of[f,p]){let o=Math.abs(e-n)/a;o<.999&&(t=Math.max(t,o<.56?r+a*.93:lC(r+a*.93,i,(o-.56)/.44)))}return t},v=e=>{let t=uC(g,e)*o,n=uC(h,e),r=_(e),a=Math.max(r+.02,lC(i,n,.5)),s=m?.05:.085;return[[t*.965,r,e],[t,a,e],[t*(m?.985:.965),Math.max(a+.01,n-s),e],[t*(m?.93:.85),n,e],[0,n+(m?.012:.035),e]]},y=dC([-n,-n+.09,-n+.3,p-a,p-a*.56,p+a*.56,p+a,f-a,f-a*.56,f+a*.56,f+a,Math.max(c,-n+.13),d,n-.42,n-.2,n]),b=y.map(v),x=b.length;e.loft(b,(e,n)=>n===1&&e===x-2?aC:n===1&&e===0?oC:t.plast&&n===0?`#3a3f44`:`L`);let S=t.svetla??.52;e.cap(b[x-1],1,e=>e===0?[[.66,rC],[1,t.plast?`#3a3f44`:`L`]]:e===1?[[S,m?rC:`L0.8`],[1,aC]]:[[1,`L`]]),e.cap(b[0],-1,e=>e===0?[[.8,t.plast?`#3a3f44`:`L0.75`],[1,`L`]]:e===1?[[.58,`L`],[1,oC]]:[[1,`L`]]);for(let r of[1,-1]){let a=r*(n+.015),o=lC(i,r>0?t.nos:t.zad,r>0?.3:.38),s=[[-.26,o,a],[.26,o,a],[.26,o+.11,a],[-.26,o+.11,a]];r>0?e.quad(s[0],s[1],s[2],s[3],`#eceff0`):e.quad(s[1],s[0],s[3],s[2],`#eceff0`)}for(let n of[f,p])e.box(0,i-.02,n,t.s*.78,Math.min(uC(h,n+a),uC(h,n-a))-.07-i,a*2,`#101214`,.96,1);e.box(0,i-.02,(f+p)/2,t.s*.9,.05,t.osy-a,`#101214`),e.kolo(o-.02,f,r,.2),e.kolo(o-.02,p,r,.2);let C=o*(m?.95:.915),w=o*(m?.84:.755),T=.065,E=t.v,D=(e,t=C)=>[t,uC(h,e)-.035,e],O=e=>[w,E-T,e],k=e=>[w-.13,E,e],A=e=>[-e[0],e[1],e[2]],j=t.strecha??`L`,M=C*(m?.96:.84),N=w*(m?.97:.9),P=(e,t,n)=>[lC(e[0],t[0],n),lC(e[1],t[1],n),lC(e[2],t[2],n)];if(t.roadster){let n=(c+u)/2;e.quad([C*.82,t.belt+.035,u+.12],[C*.82,s+.03,c],[-C*.82,s+.03,c],[-C*.82,t.belt+.035,u+.12],`#181b1f`);for(let t of[-.36,.36])e.box(t,s-.05,n-.22,.46,.36,.2,`#8a4b32`,.84),e.box(t,s-.1,n+.12,.48,.16,.5,`#8a4b32`),e.box(t,s,c+.06,.4,.3,.1,cC,.8);let r=[M,t.belt-.02,d],i=[N,E,u],a=`#4a5f70`;e.quad(A(r),r,i,A(i),a),e.quad(r,A(r),A(i),i,a),e.box(0,E-.02,u,N*2+.06,.05,.07,rC)}else{e.both(D(c+.02),O(l),O(u),D(d-.12),`L`);let r=[M,uC(h,d)-.02,d],i=[N,E-T,u+.09],a=[M,uC(h,c)-.03,c-(m?.03:.09)],o=[N,E-T,l-(m?.03:.08)];e.quad(A(r),r,i,A(i),`L`),e.quad(a,A(a),A(o),o,`L`),e.both(r,D(d-.12),O(u),i,`L`),e.both(D(c+.02),a,o,O(l),`L`);let s=[N-.09,E,u-.07],f=[N-.09,E-.005,l+.06],p=[0,E+.02,lC(u-.12,l+.1,.3)],g=[0,E+.015,lC(u-.12,l+.1,.8)];e.both(O(l),k(l+.1),k(u-.12),O(u),j),e.both(i,O(u),k(u-.12),s,j),e.both(O(l),o,f,k(l+.1),j),e.quad(A(i),i,s,A(s),j),e.quad(o,A(o),A(f),f,j),e.both(k(l+.1),g,p,k(u-.12),j),e.quad(A(s),s,k(u-.12),A(k(u-.12)),j),e.quad(f,A(f),A(k(l+.1)),k(l+.1),j),e.tri(A(k(u-.12)),k(u-.12),p,j),e.tri(k(l+.1),A(k(l+.1)),g,j);let _=(t,n,r,i,a,o)=>{let s=e=>[e[0]+a[0],e[1]+a[1],e[2]+a[2]];e.quad(s(t),s(n),s(r),s(i),o)};{let e=(e,t)=>{let n=P(r,i,t);return[n[0]*e,n[1],n[2]]};_(e(-.93,.13),e(.93,.13),e(.92,.95),e(-.92,.95),[0,.012,.012],eC)}{let e=(e,t)=>{let n=P(a,o,t);return[n[0]*e,n[1],n[2]]},t=c<-n+.35?.16:.07;_(e(.88,t),e(-.88,t),e(-.88,.92),e(.88,.92),[0,.012,-.012],eC)}let v=D(c+.02),y=D(d-.12),b=O(l),x=O(u),S=(e,t)=>{let n=P(P(v,y,e),P(b,x,e),t);return[n[0]+.012,n[1]+.004,n[2]]};for(let[n,r]of t.okna)e.both(S(n,.13),S(n,t.oknoV??.93),S(r,t.oknoV??.93),S(r,.13),tC);if(t.panorama&&e.quad([-(w-.2),E+.03,u-.2],[w-.2,E+.03,u-.2],[w-.2,E+.03,l+.35],[-(w-.2),E+.03,l+.35],tC),t.liziny)for(let t of[-1,1])e.box(t*(w-.05),E-.03,(u+l)/2,.05,.085,(u-l)*.86,`#6c747a`,1,.94);t.spoiler&&e.box(0,E-.05,l-.12,w*1.75,.045,.26,`L0.85`)}for(let n of[-1,1])e.box(n*(o+.05),t.belt-.02,d-.34,.17,.13,.1,t.plast?rC:`L`,.85);if(t.korba){let t=o*.8,r=-n+.12,i=c-.14,a=s+.045;e.quad([t,a,i],[t,a,r],[-t,a,r],[-t,a,i],`#2b2f34`)}if(t.rezerva){let t=-n-.13,r=.86,i=(e,t,n)=>[Math.cos(e/10*6.2832)*t,r+Math.sin(e/10*6.2832)*t,n];for(let a=0;a<10;a++)e.quad(i(a,.34,-n),i(a,.34,t),i(a+1,.34,t),i(a+1,.34,-n),nC),e.tri(i(a,.34,t),[0,r,t],i(a+1,.34,t),rC)}return(t,n,r,i,a,o=.01)=>{let s=(e,t)=>uC(v(e).slice(0,4).map(e=>[e[1],e[0]]),t)+o,c=dC([t,n,...y.filter(e=>e>t&&e<n)],.02);for(let t=0;t+1<c.length;t++){let n=c[t],o=c[t+1],l=Math.max(r,_(n)),u=Math.max(r,_(o));if(l>=i&&u>=i)continue;let d=Math.min(l,i),f=Math.min(u,i);for(let t=0;t<3;t++){let r=lC(d,i,t/3),c=lC(d,i,(t+1)/3),l=lC(f,i,t/3),u=lC(f,i,(t+1)/3);e.both([s(n,r),r,n],[s(n,c),c,n],[s(o,u),u,o],[s(o,l),l,o],a)}}}}function mC(e,t){let n=t.s/2,r=t.lak??`L`,i=e=>{let n=t.y0;for(let[r,i]of t.kola){let a=i*1.2,o=Math.abs(e-r)/a;o<.999&&(n=Math.max(n,o<.56?i+a*.95:lC(i+a*.95,t.y0,(o-.56)/.44)))}return n},a=e=>uC([[t.z0,.95],[t.z0+.12,1],[t.z1-t.roh,1],[t.z1-t.roh*.3,.955],[t.z1,.83]],e)*n,o=(e,n)=>n-(n>t.z1-t.roh*.5?t.sklon*Math.max(0,(e-t.pas)/(t.v-t.pas)):0),s=e=>{let n=a(e),r=i(e),s=Math.max(r+.02,t.pas),c=Math.max(r+.01,Math.min(t.pas-.05,t.y0+.42));return[[n,r],[n,c],[n,s],[n*.985,t.okno],[n*.955,t.v-.12],[n*.84,t.v],[0,t.v+.03]].map(([t,n])=>[t,n,o(n,e)])},c=dC([t.z0,t.z0+.12,...t.kola.flatMap(([e,t])=>[e-t*1.2,e-t*.67,e+t*.67,e+t*1.2]).filter(e=>e>t.z0+.05&&e<t.z1-.05),t.z1-t.roh,t.z1-t.roh*.3,t.z1],.05).map(s),l=c.length;return e.loft(c,(e,n)=>n===0&&t.dol?t.dol:n===2&&e>=l-3&&e<l-1?tC:r),e.cap(c[l-1],1,e=>e===0?[[.55,rC],[.94,aC],[1,t.dol??r]]:e===1?[[.8,t.kola[0][1]>.4&&t.z1-t.z0<3?`#343a40`:r],[1,r]]:e===2?[[.96,eC],[1,r]]:[[1,r]]),e.cap(c[0],-1,e=>e===1&&t.zadSklo?[[.78,r],[1,oC]]:e===2&&t.zadSklo?[[.86,eC],[1,r]]:[[1,r]]),{bok:(r,i,a,o,s,c=.015)=>{let l=e=>n*(e>t.pas?lC(1,.985,(e-t.pas)/(t.okno-t.pas)):1)+c;e.both([l(a),a,r],[l(o),o,r],[l(o),o,i],[l(a),a,i],s)}}}var hC=(e,t,n,r)=>{for(let i of[-t,t])e.box(i,n,r,.3,.1,.16,sC,.8)},gC=(e,t,n,r)=>{for(let i of[-1,1])e.box(i*t,n,r,.16,.62,.2,rC,.9)};function _C(e,t,n){let r=n.l??2.1,i=n.v??2.85,a=n.r??.49,o=t-1.32;return mC(e,{z0:t-r,z1:t,s:2.42,y0:.42,pas:1.72,okno:2.5,v:i,sklon:.2,roh:.5,kola:[[o,a]],lak:n.lak,dol:`#3a3f44`}).bok(t-1.5,t-.56,1.72,2.44,tC),e.box(0,2.5,t-.04,2.02,.09,.34,`#30363c`,.96,.6),gC(e,1.36,1.75,t-.38),n.vysoka&&(e.box(0,i-.02,t-r/2-.12,2.12,.86,r-.42,n.lak??`L`,.88,.62),hC(e,.7,i+.02,t-.42)),e.box(0,.5,t-r/2,1.9,1.1,r-.3,`#14171a`),e.kolo(1.2,o,a,.32,12),o}var vC=(e,t,n)=>e.box(0,.62,(t+n)/2,.95,.36,n-t,rC),yC=(e,t,n=.72,r=.88)=>{for(let i of[-r,r]){let r=[[i-.24,n,t],[i+.24,n,t],[i+.24,n+.17,t],[i-.24,n+.17,t]];e.quad(r[1],r[0],r[3],r[2],oC)}};function bC(e,t,n,r,i,a,o,s=o,c=.09){let l=a/2,u=(e,t)=>[[l-t,r,e],[l-t,i-c,e],[l-c-t,i,e],[0,i+.02,e]],d=[u(t,c*.7),u(t+c,0),u(n-c,0),u(n,c*.7)];e.loft(d,(e,t)=>t?s:o),e.cap(d[3],1,()=>[[1,o]]),e.cap(d[0],-1,()=>[[1,o]])}var xC=(e,t,n,r,i,a,o,s,c)=>{for(let l=0;l<r;l++){let u=lC(t,n,(l+.5)/r);e.both([o,i,u-s/2],[o,a,u-s/2],[o,a,u+s/2],[o,i,u+s/2],c)}};function SC(e,t,n,r,i,a,o,s,c=5){let l=a/2,u=l*.84,d=.1,f=n-t,p=(e,t,n)=>[e,t,n],m=t+.35,h=n-.22;e.both(p(u,r,m),p(l,i,t),p(l,i,n),p(u,r,h),o),e.quad(p(-u,r,h),p(u,r,h),p(l,i,n),p(-l,i,n),o),e.quad(p(u,r,m),p(-u,r,m),p(-l,i,t),p(l,i,t),o);let g=l-d,_=s?i-.28:r+.12,v=s?g-.05:u-d;e.both(p(l,i,t),p(g,i,t+d),p(g,i,n-d),p(l,i,n),cC),e.quad(p(l,i,n),p(g,i,n-d),p(-g,i,n-d),p(-l,i,n),cC),e.quad(p(-l,i,t),p(-g,i,t+d),p(g,i,t+d),p(l,i,t),cC);let y=t+d+.06,b=n-d-.06,x=`L0.55`;if(e.both(p(g,i,n-d),p(g,i,t+d),p(v,_,y),p(v,_,b),x),e.quad(p(g,i,n-d),p(v,_,b),p(-v,_,b),p(-g,i,n-d),x),e.quad(p(-g,i,t+d),p(-v,_,y),p(v,_,y),p(g,i,t+d),x),s){let t=(e,t)=>{let n=Math.min(e,6-e)/3,r=1-Math.abs(t);return p(t*v,_+(.62*Math.sqrt(n)+.1*Math.sin(e*5+t*7))*(r>.01?r**.6:0)*(n>0),lC(y,b,e/6))};for(let n=0;n<6;n++)for(let[r,i]of[[-1,-.45],[-.45,.1],[.1,.5],[.5,1]])e.quad(t(n,i),t(n,r),t(n+1,r),t(n+1,i),s)}else e.quad(p(v,_,b),p(v,_,y),p(-v,_,y),p(-v,_,b),`#6d6a64`);for(let n=0;n<c;n++){let a=t+.5+(f-1)*n/(c-1);e.both(p(u+.07,r+.06,a-.06),p(l+.05,i-.02,a-.06),p(l+.05,i-.02,a+.06),p(u+.07,r+.06,a+.06),`L0.8`)}}var CC=(e,t,n=.49)=>{for(let r of t)e.kolo(1.22,r,n,.5,12)};function wC(e,t){t!==`cisterna`&&e.box(0,.82,0,1.1,.28,13.2,rC),CC(e,[-4.7,-3.4,-2.1]),e.box(0,.42,-6.68,2.3,.16,.12,rC);for(let t of[-.75,.75])e.box(t,.25,3.1,.14,.7,.14,cC);if(yC(e,-6.8-.02,.86,.9),t===`skrin`||t===`plachta`){if(bC(e,-6.8,6.8,1.08,3.92,2.55,`L`,t===`skrin`?`#e4e3de`:`L0.92`),e.both([1.285,1,-6.7],[1.285,1.16,-6.7],[1.285,1.16,6.7],[1.285,1,6.7],cC),t===`plachta`)xC(e,-6.5,6.5,11,1.16,3.8,1.287,.07,`L0.78`);else for(let t of[0,-1,1])e.box(t*.62,1.2,-6.8-.02,.05,2.5,.05,cC);t===`skrin`&&e.box(0,2.6,6.8999999999999995,1.9,1.1,.4,`#d9dcdc`,.95)}if(t===`cisterna`){e.valec(-6.5,6.5,2.35,1.24,1.12,`L`,14,`L0.88`),e.box(0,.85,-3.2,1.2,.5,6.6,rC),e.box(0,.85,5,1.2,.5,2.4,rC),e.box(0,3.42,0,.7,.1,10.5,cC);for(let t of[-3.6,0,3.6])e.box(0,3.5,t,.5,.16,.5,`#6c747a`,.8)}if(t===`vana`&&SC(e,-6.8,5.6,1.12,2.95,2.5,`L`,`#a9977c`,8),t===`kontejner`){e.box(0,1.1,0,2.44,.14,13.4,rC),bC(e,-6.3,6.7,1.24,3.84,2.44,`L`,`L0.94`,.03),xC(e,-6,6.3999999999999995,22,1.42,3.68,1.227,.16,`L0.8`);for(let t of[-6.8+.52,6.68])for(let n of[-1.16,1.16])e.box(n,1.22,t,.17,2.66,.17,`L0.6`)}}function TC(e,t){_C(e,2.95,{l:2.25,v:t.vysoka?3.05:2.8,vysoka:t.vysoka,r:.5}),vC(e,-2.95,1),e.box(0,.96,-1.55,1,.12,1,`#59606a`,.9),CC(e,t.tri?[-1.35,-2.6]:[-1.8]);for(let t of[-1,1])e.box(t*.98,.45,-.25,.5,.5,1.1,cC,.92);if(yC(e,-2.97,.7,.4),t.vysoka)for(let t of[-1,1])e.box(t*1.1,.9,.42,.08,1.85,.6,`L`)}function EC(e,t){_C(e,4.3,{v:2.75}),vC(e,-4.2,2.4),CC(e,[-1.8200000000000003]),yC(e,-4.31),e.box(0,.42,-4.2,2.2,.14,.1,rC);for(let t of[-1,1])e.box(t*1.02,.5,.75,.42,.46,1,cC,.92);if(t===`skrin`&&(bC(e,-4.3,1.95,1.02,3.5,2.5,`L`,`#e4e3de`),e.box(0,2.72,2.6,1.8,.62,1.1,`L`,.92,.45)),t===`plachta`&&(bC(e,-4.3,1.95,1.45,3.45,2.5,`L`,`L0.92`,.22),e.box(0,1.02,-1.18,2.52,.46,6.28,`#b9a27c`),xC(e,-4.1,1.75,6,1.5,3.2,1.262,.06,`L0.78`)),t===`cisterna`){e.valec(-4.3+.35,1.65,2.12,1.2,.98,`#dfe3e4`,14,`#c5cbcd`),e.box(0,.98,-1.2,1.4,.4,5.6,rC),e.box(0,3.06,-1.2,.6,.09,4.6,cC);for(let t of[-2.8,.4])e.box(0,3.12,t,.46,.15,.46,`#6c747a`,.8);xC(e,-3.9,1.6,1,2.02,2.24,1.215,5.9,`L`)}if(t===`valnik`){e.box(0,1,-1.18,2.5,.14,6.25,`#8a6f4d`);for(let t of[-1,1])e.box(t*1.22,1.14,-1.18,.06,.46,6.25,`L`);e.box(0,1.14,-4.27,2.46,.46,.06,`L`),e.box(0,1.14,1.95,2.46,1.15,.08,`#6c747a`);for(let[t,n,r,i,a,o]of[[-.5,.9,1.1,1.3,.95,`#c9b48e`],[.62,.8,.9,1.1,.7,`#b9bcbc`],[0,-.8,2,1.2,.8,`#a8855a`],[-.3,-2.6,1.6,1.4,1.05,`#c9b48e`]])e.box(t,1.14,n,r,a,i,o,.97)}}function ew(e,t){_C(e,3.9,{l:2,v:2.75,r:.52}),vC(e,-3.75,2),CC(e,t.naprav===2?[-1.75]:[-1.5,-2.85],.52),t.naprav===4&&e.kolo(1.2,.9499999999999997,.52,.32,12),SC(e,-3.9,1.82,1.16,t.naprav===2?2.35:2.6,2.48,`L`,t.plny?`#a08f73`:null,5),e.box(0,t.naprav===2?2.4:2.66,2.2,2.2,.1,1.05,`L0.9`,.97),yC(e,-3.78,.72),e.box(0,.44,-3.65,2.2,.14,.1,rC)}function tw(e,t){let n={mestsky:{d:12,v:2.95,pas:1.15,okno:2.35,sk:.12,osy:[3.35,-2.65]},primestsky:{d:12.1,v:3.1,pas:1.4,okno:2.5,sk:.35,osy:[3.4,-2.8]},dalkovy:{d:12.3,v:3.6,pas:1.9,okno:3.02,sk:.62,osy:[3.4,-2.4,-3.7]},kloubovy:{d:10.7,v:2.95,pas:1.15,okno:2.35,sk:.12,osy:[3.3,-2.7]},kloub:{d:6.05,v:2.95,pas:1.15,okno:2.35,sk:0,osy:[.375]},mini:{d:7.4,v:2.7,pas:1.25,okno:2.2,sk:.7,osy:[2.35,-1.85]}}[t],r=n.d/2,i=t===`mini`?.38:.48,a=t===`kloubovy`,o=t===`mini`?2.1:2.55,s=(r,a,s,c,l)=>{let u=mC(e,{z0:r,z1:a,s:o,y0:.32,pas:n.pas,okno:n.okno,v:n.v,sklon:c?n.sk:0,roh:c?.55:.13,kola:s.map(e=>[e,i]),dol:t===`dalkovy`?`L0.7`:void 0,zadSklo:l});e.box(0,.34,(r+a)/2,o*.84,.85,a-r-.3,`#14171a`);for(let t of s)e.kolo(o/2-.02,t,i,.3,12);let d=r+.35,f=a-(c?.75:.35),p=Math.round((f-d)/1.45),m=(f-d)/p;for(let e=0;e<p;e++)u.bok(d+e*m+.05,d+(e+1)*m-.05,n.pas+.04,n.okno,tC);let h=o/2+.024,g=(t,r)=>{let i=n.okno;e.quad([h,.42,t+r/2],[h,.42,t-r/2],[h,i,t-r/2],[h,i,t+r/2],`#30363c`);for(let n of[-1,1]){let a=t+n*r/4,o=r/4-.06;e.quad([h+.01,.62,a+o],[h+.01,.62,a-o],[h+.01,i-.08,a-o],[h+.01,i-.08,a+o],`#3d5060`)}};c?(g(a-1.25,1.1),t!==`dalkovy`&&t!==`mini`&&g((s[0]+(s[1]??r))/2,1.3)):g((r+a)/2+1.4,1.3)};if(t===`kloub`){s(-r,r,n.osy,!1,!0),e.box(0,.5,r+.5,2.3,2.3,1,`#3a3f44`),xC(e,r,r+1,5,.5,2.8,1.18,.09,`#191c1f`);for(let t=0;t<5;t++)e.box(0,2.8,r+.1+t*.2,2.3,.05,.09,`#191c1f`);e.box(0,n.v,.2,1.6,.2,2.8,`#e2e4e2`,.86,.94);return}s(-r,r,n.osy,!0,!a);let c=r,l=(t,r,i=1.6,a=.2)=>e.box(0,n.v,t,i,a,r,`#e2e4e2`,.86,.94);if(t===`mini`)l(-.6,1.4,1.2,.14);else if(t===`dalkovy`){l(-1.5,2.6,1.7,.18);for(let t of[1.6,3.6])e.box(0,n.v,t,.75,.07,.75,`#59606a`,.9)}else a?(l(2.2,2.6),l(-1.6,1.8)):(l(-.6,3),l(3.4,1.5));{let r=n.okno+.03,i=c-n.sk*((r+.15-n.pas)/(n.v-n.pas))+.035,a=t===`mini`?.55:.8;e.quad([-a,r,i+.02],[a,r,i+.02],[a,r+.24,i-.02],[-a,r+.24,i-.02],`#f2b43a`)}gC(e,o/2+.16,n.okno-.5,c-.1)}var nw=e=>pC(e,{...aw,belt:.92,beltR:.97,hood:.8,nos:.65,zad:.86,g:[-2.22,-1.88,.3,1.14],okna:[[.05,.27],[.3,.6],[.63,.96]],liziny:!0}),rw={d:4.11,s:1.78,v:1.46,osy:2.55},iw={d:4.69,s:1.83,v:1.47,osy:2.69},aw={d:4.7,s:1.83,v:1.49,osy:2.69},ow={d:4.4,s:1.84,v:1.65,osy:2.64},sw={d:3.6,s:1.65,v:1.48,osy:2.42},cw={d:4,s:1.76,v:1.25,osy:2.35},lw={male:[{n:`oblé městské`,q:.45,f:e=>pC(e,{...sw,kolo:.29,belt:.95,beltR:1,hood:.84,nos:.66,zad:.86,g:[-1.68,-1.4,.25,1.05],okna:[[.08,.42],[.46,.93]]})},{n:`starší hranaté`,q:.3,f:e=>pC(e,{...sw,v:1.42,kolo:.28,belt:.88,hood:.82,nos:.74,zad:.8,g:[-1.68,-1.35,.1,.72],okna:[[.07,.44],[.48,.94]],ostre:!0,plast:!0})},{n:`vysoké`,q:.25,f:e=>pC(e,{...sw,v:1.62,kolo:.29,belt:.98,beltR:1,hood:.88,nos:.7,zad:.9,g:[-1.7,-1.56,.35,1.16],okna:[[.05,.3],[.34,.62],[.66,.94]],strecha:`#f0f0ee`})}],hatchback:[{n:`pětidveřový`,q:.55,f:e=>pC(e,{...rw,belt:.92,beltR:.98,hood:.8,nos:.64,zad:.86,g:[-1.93,-1.5,.12,1.02],okna:[[.09,.27],[.3,.58],[.61,.95]]})},{n:`starší hranatý`,q:.25,f:e=>pC(e,{...rw,v:1.42,kolo:.3,belt:.88,hood:.82,nos:.74,zad:.8,g:[-1.9,-1.35,0,.66],okna:[[.08,.2],[.23,.55],[.58,.94]],ostre:!0,plast:!0})},{n:`třídveřový se spoilerem`,q:.2,f:e=>pC(e,{...rw,v:1.42,kolo:.34,y0:.2,belt:.9,beltR:.99,hood:.78,nos:.62,zad:.86,g:[-1.92,-1.42,.02,.96],okna:[[.12,.46],[.51,.95]],spoiler:!0,strecha:`#25292e`})}],sedan:[{n:`tříprostorový`,q:.45,f:e=>pC(e,{...iw,belt:.92,beltR:.97,hood:.8,nos:.65,zad:.86,g:[-1.6,-.85,.3,1.12],okna:[[.14,.52],[.55,.95]]})},{n:`splývavá záď`,q:.3,f:e=>pC(e,{...iw,v:1.44,kolo:.34,belt:.91,beltR:.99,hood:.78,nos:.62,zad:.88,g:[-2.05,-.75,.25,1.15],okna:[[.24,.34],[.36,.64],[.67,.95]],panorama:!0})},{n:`starší hranatý`,q:.25,f:e=>pC(e,{...iw,v:1.4,kolo:.3,belt:.88,hood:.82,nos:.74,zad:.8,g:[-1.35,-1,.12,.72],okna:[[.08,.48],[.52,.94]],ostre:!0,plast:!0})}],combi:[{n:`rodinné`,q:.5,f:nw},{n:`zvýšené s plasty`,q:.25,f:e=>pC(e,{...aw,v:1.55,kolo:.35,y0:.3,belt:.97,beltR:1.02,hood:.86,nos:.7,zad:.92,g:[-2.22,-1.82,.3,1.14],okna:[[.05,.27],[.3,.6],[.63,.96]],liziny:!0,plast:!0})},{n:`starší hranaté`,q:.25,f:e=>pC(e,{...aw,d:4.4,v:1.42,kolo:.3,belt:.88,hood:.82,nos:.74,zad:.8,g:[-2.06,-1.85,.12,.72],okna:[[.04,.31],[.34,.63],[.66,.95]],ostre:!0,plast:!0})},{n:`policejní`,q:0,f:e=>gS(e,nw),lak:[`#aab3b9`]}],dodavka:[{n:`policejní`,q:1,f:function(e){hS(e,pC(e,{d:5.5,s:2.04,v:2.46,osy:3.3,kolo:.35,y0:.3,posun:.2,belt:1.24,beltR:1.26,hood:1.08,nos:.9,zad:1.16,g:[-2.69,-2.62,.95,2],okna:[[.03,.24],[.27,.49],[.52,.72],[.77,.96]],oknoV:.62,ostre:!0,plast:!0}),{y:.66,h:.2,d:5.5,bok:[1.034,.95,.044],kap:[1.2,2.3,.022,.3],str:[2.485,-.9,.034],zad:[1.1,.74,.24,.026]}),pS(e,fS.dodavka)},lak:[`#aab3b9`]}],jezisek:[{n:`valník s dárky`,q:1,f:function(e){_C(e,3.7,{l:2,v:2.6}),vC(e,-3.6,1.8),e.kolo(1.12,-2,.46,.4,12),yC(e,-3.72,.75),e.box(0,1,-1.05,2.4,.14,5.3,`#8a6f4d`),e.box(0,2.6,2.55,2.26,.14,1.75,cS,.94),xS(e,[[-3.7,1.1],[1.6,1.1],[1.6,1.95],[1.1,1.62],[-.8,1.5],[-2.6,1.7],[-3.5,2.35],[-3.95,2.3]],1.16,1.25,`L`,sS),SS(e,[[1.6,1.97],[1.1,1.64],[-.8,1.52],[-2.6,1.72],[-3.5,2.37],[-3.98,2.32]],1.2,.18,.09,sS),e.box(0,1.1,-3.7,2.35,1,.1,`L`),bS(e,-3.5,1.45,2.1,1.14,2.6,21),TS(e,3.25,2.6,.42),wS(e,-3.4,3.4,1.34,.7),ES(e,1.28,1.25,-3.2,1.3,11)},lak:[`#a82a22`]}],teren:[{n:`SUV`,q:.6,f:e=>pC(e,{...ow,kolo:.37,y0:.34,belt:1.04,beltR:1.1,hood:.96,nos:.8,zad:.98,g:[-2.06,-1.65,.28,1.08],okna:[[.07,.26],[.29,.58],[.61,.95]],plast:!0,liziny:!0})},{n:`hranatý s rezervou`,q:.2,f:e=>pC(e,{...ow,d:4.1,v:1.85,kolo:.4,y0:.44,belt:1.14,hood:1.08,nos:1,zad:1.06,g:[-1.94,-1.84,.28,.56],okna:[[.05,.34],[.38,.62],[.66,.95]],ostre:!0,plast:!0,strecha:`#f0f0ee`,rezerva:!0})},{n:`pick-up`,q:.2,f:e=>pC(e,{...ow,d:4.7,v:1.76,osy:2.9,kolo:.38,y0:.4,posun:.1,belt:1.1,beltR:1.1,hood:1.02,nos:.86,zad:1.06,g:[-.72,-.54,.7,1.34],okna:[[.07,.44],[.48,.94]],plast:!0,korba:!0})}],sport:[{n:`kupé`,q:.5,f:e=>pC(e,{...cw,kolo:.33,y0:.17,belt:.79,beltR:.87,hood:.68,nos:.52,zad:.8,g:[-1.72,-.62,-.05,.78],okna:[[.42,.94]]})},{n:`roadster`,q:.3,f:e=>pC(e,{...cw,v:1.17,kolo:.31,y0:.18,belt:.8,beltR:.83,hood:.7,nos:.54,zad:.74,g:[-.86,-.5,.22,.62],okna:[],roadster:!0})},{n:`klín s motorem vzadu`,q:.2,f:e=>pC(e,{...cw,d:4.3,s:1.88,v:1.17,osy:2.55,kolo:.34,y0:.15,posun:0,belt:.74,beltR:.88,hood:.6,nos:.46,zad:.84,g:[-1.65,-.3,.12,1.16],okna:[[.52,.93]],strecha:`#25292e`})}],nakladni:[{n:`skříň`,q:.35,f:e=>EC(e,`skrin`)},{n:`plachta`,q:.3,f:e=>EC(e,`plachta`)},{n:`cisterna`,q:.15,f:e=>EC(e,`cisterna`)},{n:`valník`,q:.2,f:e=>EC(e,`valnik`)}],sklapec:[{n:`dvounápravový`,q:.2,f:e=>ew(e,{plny:!0,naprav:2})},{n:`třínápravový`,q:.35,f:e=>ew(e,{plny:!0,naprav:3})},{n:`prázdný`,q:.25,f:e=>ew(e,{plny:!1,naprav:3})},{n:`čtyřnápravový`,q:.2,f:e=>ew(e,{plny:!0,naprav:4})}],tahac:[{n:`vysoká kabina`,q:.55,f:e=>TC(e,{vysoka:!0})},{n:`nízká kabina`,q:.25,f:e=>TC(e,{})},{n:`třínápravový`,q:.2,f:e=>TC(e,{tri:!0})}],naves:[{n:`skříň`,q:.25,f:e=>wC(e,`skrin`),lak:[`#f0f0ee`,`#e9e6df`,`#dfe3e4`]},{n:`plachta`,q:.3,f:e=>wC(e,`plachta`)},{n:`cisterna`,q:.12,f:e=>wC(e,`cisterna`),lak:[`#dfe3e4`,`#f0f0ee`]},{n:`sklápěcí vana`,q:.13,f:e=>wC(e,`vana`),lak:[`#8f979c`,`#b9c1c5`,`#c23b2e`]},{n:`kontejner`,q:.2,f:e=>wC(e,`kontejner`),lak:[`#b8452f`,`#2f5f8f`,`#4e7a4a`,`#d9a02c`,`#7d8890`]}],autobus:[{n:`příměstský`,q:.5,f:e=>tw(e,`primestsky`),lak:[`#4fa05a`]},{n:`městský`,q:.2,f:e=>tw(e,`mestsky`),lak:[`#c23b2e`]},{n:`dálkový`,q:.15,f:e=>tw(e,`dalkovy`),lak:[`#f0f0ee`,`#b9c1c5`]},{n:`malý`,q:.15,f:e=>tw(e,`mini`),lak:[`#4fa05a`]}],kloubovy:[{n:`přední díl`,q:1,f:e=>tw(e,`kloubovy`),lak:[`#c23b2e`]}],kloub:[{n:`zadní díl`,q:1,f:e=>tw(e,`kloub`),lak:[`#c23b2e`]}]},uw=(e,t)=>C(Math.imul(Math.round(e*10),73856093)^Math.imul(Math.round(t*10),19349663))(),dw=(e,t)=>{let n=lw[e],r=0;for(;r<n.length-1&&t>=n[r].q;)t-=n[r++].q;return r},fw=(e,t,n,r)=>{let i=lw[e][t].lak;return i?i[Math.floor(n*97)%i.length]:r},pw=new Map,mw=new Q,hw=new Q;function gw(e,t=`#ffffff`){let n=new fC,r=[],i=[],a=[];e(n),hw.set(t);for(let e of n.t){let t=e.c[0]===`L`;t?mw.copy(hw).multiplyScalar((+e.c.slice(1)||1)**1.6):mw.set(e.c);for(let n of e.p)r.push(...n),i.push(mw.r,mw.g,mw.b),a.push(+!t)}let o=new Cp;o.setAttribute(`position`,new lp(r,3)),o.setAttribute(`color`,new lp(i,3)),o.setAttribute(`bezLaku`,new lp(a,1));let s=Math.max(...n.kola.map(e=>e.z)),c=n.kola.filter(e=>e.z<0),l=null;if(s>.6&&c.length){l=[s,c.reduce((e,t)=>e+t.z,0)/c.length];let e=new Float32Array(r.length);for(let t of n.kola)if(t.z===s)for(let n=t.od*3;n<t.po*3;n++)e.set([t.x,t.z,1],n*3);o.setAttribute(`rejd`,new op(e,3))}let u=nS(o,.62);return u.userData.osy=l,u}function _w(e,t){let n=e+t,r=pw.get(n);if(r)return r;let i=gw(lw[e][t].f),a=i.attributes.position,o=0;for(let e=0;e<a.count;e++)o=Math.max(o,Math.abs(a.getZ(e))*2);return r={g:i,d:o},pw.set(n,r),r}var vw=`#1d2935`,yw=`#121a23`,bw=`#25292e`,xw=`#8f979c`,Sw=`#59606a`,Cw=`#fff6d8`,ww=`#b3201c`,Tw=`#3d4247`,Ew=`#f3efe4`,eT=`#d9a02c`,tT=(e,t,n)=>e+(t-e)*n,nT=(e,t,n,r,i,a,o,s=t)=>e.both([t,i,n],[s,a,n],[s,a,r],[t,i,r],o),rT=(e,t,n,r)=>{let i=Math.max(1,Math.round((t-e)/n));for(let n=0;n<=i;n++)r(tT(e,t,n/i))},iT=(e,t,n,r,i,a,o)=>{let s=new fC,c=Math.sin(a),l=Math.cos(a);t(s);for(let t of s.t)e.t.push({p:t.p.map(e=>[n+e[0]*l+e[2]*c,r+e[1],i-e[0]*c+e[2]*l]),c:t.c[0]===`L`?o:t.c})},aT=(e,t,n,r,i,a,o,s=o)=>{let c=Math.max(3,Math.round((n-t)/2.6)),l=[];for(let e=0;e<=c;e++){let o=e===0||e===c?.15:.75+.25*Math.sin(e*2.4),s=tT(t,n,e/c);l.push([[r/2,i,s],[r*.24,i+a*o*.72,s+Math.sin(e*1.7)*.3],[0,i+a*o,s]])}e.loft(l,(e,t)=>t?s:o)},oT=(e,t,n,r,i,a,o,s=.12,c=`#33383d`)=>{let l=(t+n)/2,u=n-t;for(let t of[-1,1])e.box(t*(r/2-s/2),i,l,s,a,u,o,1),e.box(0,i,l+t*(u/2-s/2),r,a,s,o,1);e.quad([-r/2,i+.1,n],[r/2,i+.1,n],[r/2,i+.1,t],[-r/2,i+.1,t],c)};function sT(e,t,n=2,r=.46){let i=n===3?1.75:1;for(let a=0;a<n;a++)e.kolo(.84,t+tT(-i,i,a/(n-1)),r,.14,8,xw);for(let n of[-1,1])e.box(n*.98,.42,t,.14,.34,i*2+1,Tw,.9);e.box(0,.5,t,1.9,.4,.7,Tw,1)}var cT=(e,t,n=.9)=>{for(let r of[-1,1]){for(let i of[-.87,.87])e.box(i,n,r*(t+.12),.36,.34,.24,Tw,1);e.box(0,n,r*(t+.1),.2,.24,.24,Tw,1)}};function lT(e,t){let n=(t.s??2.84)/2,r=t.d/2,i=t.strecha??xw,a=t.roh??.7,o=[t.y0,t.y0+.32,t.pas,t.okno,t.okap],s=[];for(let e of[-1,1]){let n=t.cela[e<0?0:1],i=n?[[e*(r-a-n*.7),1,0],[e*(r-a*.4-n*.2),.96,.6],[e*r,.8,1]]:[[e*r,1,0]];s.push(...e<0?i.reverse():i)}let c=[],l=s[t.cela[0]?2:0][0],u=s[s.length-(t.cela[1]?3:1)][0];for(let e=1;e<3;e++)c.push([tT(l,u,e/3),1,0]);s.push(...c),s.sort((e,t)=>e[0]-t[0]);let d=s.map(([e,r,i])=>{let a=Math.sign(e),s=t.cela[a<0?0:1]*i,c=n=>e-a*s*Math.max(0,(n-t.pas+.25)/(t.v-t.pas+.25));return[...o.map((e,t)=>[n*r*(t===0?.95:t===4?.97:1),e,c(e)]),[n*r*.74,tT(t.okap,t.v,.7),c(tT(t.okap,t.v,.7))],[n*r*.38,t.v-.03,c(t.v)],[0,t.v,c(t.v)]]}),f=d.length-1;e.loft(d,(e,n)=>n<4?t.c(n,e,f):i);for(let n of[-1,1]){let r=t.cela[n<0?0:1]>0,a=t.celo??`L`;e.cap(d[n<0?0:f],n,e=>r?e===0?[[1,bw]]:e===1?[[.62,a],[.86,n>0?Cw:ww],[1,a]]:e===2?[[.9,vw],[1,a]]:[[1,e>4?i:a]]:[[1,e>3?i:t.c(e,0,f)]])}}var uT=(e,t,n,r,i,a,o,s=.22,c=yw)=>{let l=(r-n)/o;for(let r=0;r<o;r++)nT(e,t+.015,n+r*l+s/2,n+(r+1)*l-s/2,i,a,c)},dT=(e,t,n,r,i,a,o)=>{nT(e,t+.02,n-r/2,n+r/2,i,a,o),nT(e,t+.03,n-r*.34,n+r*.34,tT(i,a,.5),a-.18,yw)},fT=(e,t,n,r=1)=>{e.box(0,n,t,1.3,.12,1.5,Sw,1);let i=(t,n)=>e.both(t,n,[n[0],n[1],n[2]+.12],[t[0],t[1],t[2]+.12],Tw);for(let r of[-.45,.45])e.box(r,n+.12,t,.07,.4,.07,Tw,1);i([.06,n+.12,t-r*.6],[.06,n+.5,t+r*.5]),e.box(0,n+.5,t,.1,.09,1.3,Tw,1),e.box(0,n+.62,t,1.75,.08,.34,Tw,.92)},pT=(e,t,n,r,i,a,o,s=Sw)=>{for(let c=0;c<o;c++){let l=tT(i,a,c/o),u=tT(i,a,(c+.6)/o);nT(e,t+.012,n,r,l,u,s)}},mT=(e,t,n,r,i,a)=>nT(e,t+.008,-n,n,r,i,a),hT=e=>{for(let t of[-5,5])sT(e,t,2,.58);cT(e,9),lT(e,{d:18,s:2.95,y0:.7,pas:2.15,okno:3.02,okap:3.35,v:3.8,cela:[1.2,1.2],roh:.8,c:e=>e?`L`:bw}),mT(e,1.475,6.6,1.35,1.62,`#f0f0ee`);for(let t of[-1,1])nT(e,1.49,t*6.95-.45,t*6.95+.45,2.2,2.95,yw);pT(e,1.475,-4.6,4.6,2.35,2.95,4,`L0.7`),e.box(0,3.74,0,1.7,.3,5.6,Sw,.9);for(let t of[-1,1])fT(e,t*5,3.78,t);e.box(0,.4,0,2.3,.5,4,Tw,.95)},gT=e=>{for(let t of[-5,5])sT(e,t,2,.58);cT(e,9.2),lT(e,{d:18.4,s:2.95,y0:.7,pas:2,okno:3.05,okap:3.45,v:3.75,cela:[.55,.55],roh:.35,c:e=>e?`L`:bw,strecha:`#a9b0b3`}),nT(e,1.485,-8.2,-6,.75,3.4,`#f0f0ee`),nT(e,1.485,6,8.2,.75,3.4,`#f0f0ee`);for(let t of[-1,1])nT(e,1.495,t*7.5-.42,t*7.5+.42,2.15,2.95,yw);pT(e,1.475,-5.4,5.4,2.65,3.3,4,`L0.65`);for(let t of[-3,0,3])e.box(0,3.68,t,1.9,.26,2.2,xw,.85);for(let t of[-1,1])fT(e,t*5.8,3.74,t)},_T=e=>{for(let t of[-4.2,4.2])sT(e,t,2,.6);cT(e,8.3),lT(e,{d:16.6,s:2.9,y0:.72,pas:2.1,okno:2.95,okap:3.2,v:3.72,cela:[.3,.3],roh:.55,c:e=>e?`L`:bw}),mT(e,1.45,7.6,1.55,1.85,`#ecd9a0`);for(let t of[-1,1])nT(e,1.47,t*7.1-.4,t*7.1+.4,2.15,2.9,yw),e.box(0,1.28,t*8.36,.5,.42,.1,`#ecd9a0`,.8),e.box(0,3.3,t*7.9,.42,.3,.3,Cw,.8);for(let t of[-4,-2,0,2,4])nT(e,1.47,t-.42,t+.42,2.25,2.8,yw);e.box(0,3.62,0,1.6,.34,6,xw,.85);for(let t of[-1,1])fT(e,t*4.9,3.7,t)},vT=e=>{for(let t of[-5.6,5.6])sT(e,t,3,.58);cT(e,9.6),lT(e,{d:19.2,s:2.95,y0:.7,pas:2.15,okno:3,okap:3.4,v:3.7,cela:[.8,.8],roh:.5,c:e=>e?`L`:bw,strecha:Sw}),mT(e,1.475,7.6,.98,1.3,eT);for(let t of[-1,1])nT(e,1.49,t*7.8-.42,t*7.8+.42,2.2,2.95,yw);for(let t of[-5,-3,-1,1,3,5])pT(e,1.475,t-.75,t+.75,2.2,3.1,4,`L0.6`);e.box(0,3.62,0,1.9,.36,7,xw,.9);for(let t of[-1,1])fT(e,t*6,3.7,t)},yT=e=>{for(let t of[-4.6,4.6])sT(e,t,2,.54);cT(e,8.3),lT(e,{d:16.6,s:2.9,y0:.75,pas:2.1,okno:2.95,okap:3.3,v:3.85,cela:[.7,.7],roh:.9,c:e=>e?`L`:bw}),mT(e,1.45,6.6,1.2,1.75,Ew);for(let t of[-1,1])nT(e,1.47,t*6.4-.45,t*6.4+.45,2.15,2.9,yw);pT(e,1.45,-3.6,-.6,2.2,3,5,`L0.6`),pT(e,1.45,.6,3.6,2.2,3,5,`L0.6`);for(let t of[-2.6,2.6])e.box(0,3.72,t,1.5,.2,1.5,bw,.9);e.box(0,3.78,0,.9,.34,1.5,Sw,.8),e.box(0,.35,0,2.4,.6,3.6,Tw,.95)},bT=e=>{for(let t of[-3.6,3.6])sT(e,t,2,.5);cT(e,6.8),e.box(0,.8,0,2.9,.4,13.6,Tw,1),e.box(0,1.2,3.6,1.75,1.75,5.6,`L`,.86,.97,`L0.85`),e.box(0,1.2,-4.3,1.75,1.45,4.3,`L`,.86,.97,`L0.85`),e.box(0,1.2,-.7,2.75,1.3,2.8,`L`,1),e.box(0,2.5,-.7,2.6,.95,2.65,vw,.94);for(let t of[-1,1])for(let n of[-2,-.7,.6])e.box(t*1.26,2.5,n,.12,.95,.16,`L`,1);e.box(0,3.45,-.7,2.8,.16,3.1,`#e9e6df`,.92);for(let t=0;t<4;t++)nT(e,.86,1.6+t*1.15,2.4+t*1.15,1.5,2.5,`L0.6`,.8);e.box(0,2.9,4.6,1,.14,1.5,bw,.9),e.box(0,2.92,2,.34,.5,.34,bw,.8);for(let t of[-1,1]){e.box(0,1.2,t*6.78,2.8,.35,.06,eT,1);for(let n of[-1.35,1.35])e.box(n,1.2,t*6.6,.06,.95,.06,eT,1),e.box(n,2.1,t*4.1,.06,.06,5,eT,1);for(let n of[-.6,.6])e.box(n,1.7,t<0?-6.47:6.42,.26,.22,.06,Cw,1)}},xT=e=>{for(let t of[-9.5,9.5])sT(e,t);cT(e,13.2),lT(e,{d:26.4,y0:.75,pas:2,okno:2.85,okap:3.2,v:3.95,cela:[0,0],c:e=>e===0?Sw:`L`}),mT(e,1.42,13.15,1.9,2.95,`#22303f`),uT(e,1.425,-11,11,2,2.85,11,.3);for(let t of[-12.3,12.3])dT(e,1.42,t,1,.85,3.05,`#e9ecec`);for(let t of[-6,0,6])e.box(0,3.9,t,1.2,.14,2.6,Sw,.9);e.box(0,.4,0,2.3,.45,5,Tw,.95);for(let t of[-1,1])e.box(0,.9,t*13.3,1.5,2.3,.2,bw,.95)},ST=e=>{for(let t of[-9.8,9.8])sT(e,t);cT(e,13.2),lT(e,{d:26.4,y0:.42,pas:1.9,okno:3.3,okap:3.75,v:4.5,cela:[0,0],c:e=>e===3?`#e4e6e4`:`L`}),uT(e,1.425,-7.6,7.6,.95,1.65,8,.3),uT(e,1.425,-8.6,8.6,2.65,3.4,9,.3),mT(e,1.42,13.1,2.05,2.3,`#f0f0ee`);for(let t of[-11,11])dT(e,1.42,t,1.6,.85,2.95,eT);for(let t of[-1,1])e.box(0,.9,t*13.3,1.5,2.3,.2,bw,.95)},CT=e=>{for(let t of[-8.6,8.6])sT(e,t);cT(e,12.2),lT(e,{d:24.4,y0:.8,pas:1.95,okno:2.8,okap:3.1,v:3.95,cela:[0,0],c:e=>e<2?`L`:Ew,strecha:`#7f868a`});for(let t=0;t<10;t++){let n=-9.45+t*2.1;nT(e,1.435,n-.62,n+.62,2.02,2.8,xw),nT(e,1.445,n-.54,n+.54,2.08,2.74,yw)}for(let t of[-11.4,11.4])dT(e,1.42,t,.85,.9,2.95,`L0.8`);for(let t=0;t<6;t++)e.box(0,3.9,-9+t*3.6,.5,.2,.6,Sw,.6);e.box(0,.45,1,2.2,.4,2.6,Tw,1);for(let t of[-1,1])e.box(0,.95,t*12.3,1.4,2.2,.2,bw,.95)},wT=e=>{for(let t of[-9.6,9])sT(e,t);lT(e,{d:26.5,y0:.45,pas:1.85,okno:2.8,okap:3.15,v:3.75,cela:[0,1.7],roh:1.1,c:e=>e===0?`#2f6fb0`:`L`,celo:`#2f6fb0`}),mT(e,1.42,11.2,1.8,2.85,`#22303f`);for(let t of[-6,4])dT(e,1.425,t,1.6,.55,2.95,`#2f6fb0`);uT(e,1.43,-4.9,2.9,1.9,2.75,4,.26),uT(e,1.43,-12.4,-7.1,1.9,2.75,3,.26),uT(e,1.43,5.1,10.4,1.9,2.75,3,.26),e.box(0,3.68,-7,1.9,.36,4,xw,.9),e.box(0,3.68,5.4,1.9,.32,3,xw,.9),fT(e,-1,3.72),e.box(0,.7,-13.4,2.4,2.6,.5,bw,1)},TT=e=>{for(let t of[-8.4,8.4])sT(e,t);lT(e,{d:25.2,y0:.5,pas:1.8,okno:2.85,okap:3.15,v:3.6,cela:[1,1],roh:1.2,c:e=>e===0?Sw:`L`,strecha:`#a9b0b3`}),nT(e,1.43,-5.2,5.2,1.75,2.95,Ew),uT(e,1.44,-5,-1.3,1.9,2.8,2,.26),uT(e,1.44,1.3,5,1.9,2.8,2,.26),dT(e,1.44,0,1.7,.6,2.95,eT),uT(e,1.43,5.6,10.2,1.95,2.8,3,.26),uT(e,1.43,-10.2,-5.6,1.95,2.8,3,.26);for(let t of[-6,6])e.box(0,3.55,t,1.8,.4,3.4,xw,.88);e.box(0,3.55,0,.5,.5,.6,bw,.8)},ET=e=>{for(let t of[-4,4])e.kolo(.86,t,.46,.14,8,xw);e.box(0,.45,0,1.9,.4,9.4,Tw,1),cT(e,7),lT(e,{d:14,s:2.9,y0:.7,pas:1.95,okno:2.75,okap:3,v:3.5,cela:[.25,.25],roh:.45,c:e=>e<2?`L`:Ew,strecha:`#7f868a`,celo:`L`}),uT(e,1.46,-4.6,4.6,2.02,2.72,7,.24);for(let t of[-5.6,5.6])dT(e,1.455,t,1,.8,2.85,`L0.8`);mT(e,1.45,6.2,1.35,1.5,Ew);for(let t of[-2.6,2.6])e.box(0,3.45,t,.9,.24,1.6,Sw,.85);e.box(.5,3.4,0,.24,.5,.24,bw,1)},eE=(e,t,n=t*.36)=>{sT(e,-n),sT(e,n),cT(e,t/2-.1),e.box(0,.92,0,2.5,.26,t-.3,Tw,1)},tE=(e,t,n,r,i)=>{e.box(0,1.2,t,2.44,2.6,n,r,1,1,i);let a=Math.round(n/.75);for(let r=0;r<a;r++){let o=t-n/2+(r+.3)*n/a;nT(e,1.226,o,o+n/a*.45,1.36,3.65,i)}for(let r of[-1,1])for(let i of[-.6,.6])e.box(i,1.35,t+r*(n/2+.01),.06,2.3,.05,xw,1)},nE=e=>{eE(e,19.7),tE(e,6.35,6.06,`L`,`L0.8`),tE(e,0,6.06,`#2f5f8f`,`#28527c`),tE(e,-6.35,6.06,`#d8d6cf`,`#c4c2bb`)},rE=e=>{eE(e,19.7),tE(e,3.1,12.19,`L`,`L0.8`),tE(e,-6.35,6.06,`#4e7a4a`,`#436a40`)},iE=e=>{eE(e,19.7);for(let[t,n]of[[5.6,`#dfe3e4`],[-5.6,`L`]]){e.valec(t-2.7,t+2.7,2.45,1.13,1.13,n,14);for(let n of[-1,1])for(let r of[-1,1])e.box(r*1.16,1.2,t+n*2.95,.12,2.5,.12,`L0.7`,1),e.box(0,r>0?3.6:1.2,t+n*2.95,2.4,.12,.12,`L0.7`,1);for(let n of[-1,1])for(let r of[1.2,3.6])e.box(n*1.16,r,t,.12,.12,5.9,`L0.7`,1)}tE(e,0,4,`#c23b2e`,`#a83228`)},aE=(e,t,n,r,i)=>{for(let a of[-.2,.2])e.box(i,n,t+a,.05,r-n,.05,xw,1);for(let a=n+.3;a<r;a+=.45)e.box(i,a,t,.05,.05,.4,xw,1)},oE=e=>{eE(e,14.5),e.valec(-6.3,6.3,2.62,1.42,1.42,`L`,18);for(let t of[-4.6,-1.5,1.5,4.6])for(let n=0;n<9;n++){let r=n/9*Math.PI,i=(n+1)/9*Math.PI,a=(e,t)=>[Math.cos(e)*1.45,2.62+Math.sin(e)*1.45,t];e.quad(a(r,t-.07),a(i,t-.07),a(i,t+.07),a(r,t+.07),xw)}e.box(0,4.02,0,.7,.05,9,Sw,1),e.box(0,3.98,0,.8,.34,.8,xw,.85);for(let t of[-1,1])for(let n of[-5,5])e.box(t*.95,1.15,n,.5,.75,.6,Tw,.6);aE(e,.9,1,4.1,1.48),mT(e,1.43,5.6,2.5,2.75,`#d98a2c`)},sE=e=>{eE(e,14.5),e.valec(-5.4,6.3,2.55,1.36,1.36,`L`,18,`L0.8`),e.box(0,3.86,.4,.9,.05,8,xw,1);for(let t of[-.45,.45]){e.box(t,4.45,.4,.05,.05,8,xw,1);for(let n of[-3.5,.4,4.3])e.box(t,3.9,n,.05,.55,.05,xw,1)}for(let t of[-1.6,2.4])e.box(0,3.86,t,.7,.36,.7,Sw,.85);e.box(0,1.15,-6.6,2.4,.08,1,xw,1),aE(e,-6.4,1.1,3.9,.7);for(let t of[-1,1])e.box(t*1.2,1.15,-7,.06,1,.06,eT,1);e.box(0,2.1,-7,2.45,.06,.06,eT,1);for(let t of[-1,1])for(let n of[-4,5])e.box(t*.95,1.15,n,.5,.75,.6,Tw,.6)},cE=e=>{eE(e,14.5);for(let t of[-4.5,0,4.5]){let n=(e,n,r)=>{let i=(e+.5)/14*Math.PI*2;return[Math.sin(i)*n,r,t+Math.cos(i)*n]},r=[[.35,1.15],[1.38,2.2],[1.38,3.5],[.9,3.95],[.35,4.08]];for(let t=0;t<14;t++){for(let i=0;i+1<r.length;i++)e.quad(n(t,...r[i]),n(t+1,...r[i]),n(t+1,...r[i+1]),n(t,...r[i+1]),`L`);t>1&&e.tri(n(0,...r[4]),n(t-1,...r[4]),n(t,...r[4]),xw)}for(let n of[-1,1])for(let r of[-1,1])e.box(n*1.05,1.15,t+r*1.05,.14,1.5,.14,Sw,1)}e.box(0,4.08,0,.6,.06,11,Sw,1),aE(e,2.25,1.1,4.1,.9)},lE=e=>{eE(e,14),oT(e,-6.8,6.8,2.84,1.1,1.95,`L`),rT(-6.5,6.5,1.6,t=>{for(let n of[-1,1])e.box(n*1.45,1.1,t,.08,1.95,.16,`L0.75`,1)});for(let t of[-1,1])e.box(t*1.44,2.95,0,.14,.14,13.6,`L0.75`,1);aT(e,-6.65,6.65,2.6,2.75,.75,`#24272b`,`#2f3338`)},uE=e=>{eE(e,14),oT(e,-6.8,6.8,2.84,1.1,1.95,`L`,.12,`#4a3a32`),rT(-6.5,6.5,2.6,t=>{for(let n of[-1,1])e.box(n*1.45,1.1,t,.08,1.95,.2,`L0.75`,1)});for(let t of[-3.9,0,3.9])nT(e,1.43,t-1,t+1,1.25,2.8,`L0.88`);for(let t of[-1,1])e.box(t*1.44,2.95,0,.14,.14,13.6,`L0.75`,1)},dE=e=>{eE(e,13.5);let t=3.3,n=1.5,r=1.42,i=6.5,a=3.6;e.both([.75,n,-3.6],[r,t,-6.5],[r,t,i],[.75,n,a],`L`);for(let o of[-1,1]){let s=[[-.75,n,o*a],[.75,n,o*a],[r,t,o*i],[-1.42,t,o*i]];o>0?e.quad(s[0],s[1],s[2],s[3],`L0.85`):e.quad(s[1],s[0],s[3],s[2],`L0.85`)}rT(-5,5,2,t=>e.box(1.4,3.1,t,.12,.24,1.2,`L0.7`,1));for(let t of[-1,1]){e.box(t*r,3.25,0,.14,.16,i*2,`L0.7`,1),e.box(0,3.25,t*i,r*2,.16,.14,`L0.7`,1);for(let n of[-1,1])e.box(n*1.1,1.15,t*5.9,.14,2.1,.14,`L0.7`,1)}e.box(0,1.1,0,1.7,.45,6.8,Tw,1),aT(e,-6.4,6.4,2.7,3.2,.6,`#c9b384`,`#d6c294`)},fE=e=>{eE(e,15.5),lT(e,{d:15.2,s:2.84,y0:1.1,pas:2,okno:2.9,okap:3.25,v:3.95,cela:[0,0],c:()=>`L`,strecha:`#a9b0b3`});for(let t of[-3.75,3.75])for(let n of[-1,1])nT(e,1.44,t+n*1.86-1.75,t+n*1.86+1.75,1.35,3.2,n>0?`L0.9`:`#d5d8d8`);for(let t of[-1,1])for(let n of[1.2,3.2])e.box(t*1.45,n,0,.1,.1,15,Sw,1)},pE=e=>{eE(e,17),rT(-7.6,7.6,2.55,t=>{for(let n of[-1,1])e.box(n*1.36,1.18,t,.12,2.1,.16,`L`,1)});let t=3,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff;for(let t of[-4.05,4.05])for(let r=0;r<3;r++)for(let i=0;i<4-r%2;i++)e.valec(t-3.6-n()*.2,t+3.6+n()*.2,1.54+r*.56,.33,.33,[`#7a5a3e`,`#6b4d35`,`#866649`][n()*3|0],6,`#d9b98a`),mE(e,6,(i-(3-r%2)/2)*.63)},mE=(e,t,n)=>{let r=t*6+(t-2)*2;for(let t of new Set(e.t.slice(-r).flatMap(e=>e.p)))t[0]+=n},hE=e=>{eE(e,13.5),e.box(0,1.18,0,2.6,.16,13,`L`,1);for(let t of[-4.8,-1.6,1.6,4.8])e.valec(t-.7,t+.7,2.05,.85,.85,`#aab3b8`,16,`#8a949a`),e.box(0,1.3,t,2.3,.4,1.2,`#7a5a3e`,.8,1);for(let t of[-1,1])e.box(0,1.18,t*6.55,2.6,1.5,.14,`L`,1)};function gE(e,t){let n=t.d/2,r=t.w/2,i=t.c??`L`,a=(t.tupa?[[-n,.93,0,.7],[-n+2,1,0,-.9],[n-4,1,0,-.9],[n-1.2,.98,.15,0],[n,.9,.25,.8]]:[[-n,.7,.15,.1],[-n+1.2,.88,.1,-.5],[-n+3.6,1,0,-.9],[n-9*Math.min(1,t.d/40),1,0,-.9],[n-5.4*Math.min(1,t.d/40),.86,.3,-.9],[n-2.4*Math.min(1,t.d/40),.52,.75,-.9],[n-.7*Math.min(1,t.d/40),.2,1.05,-.9],[n,.03,1.2,-.9]]).map(([e,n,i,a])=>{let o=e<0||t.tupa?0:(1-n)*.5,s=t.h+i;return[[r*n*.9,a,e-o],[r*n*.97,Math.max(a,.18),e-o*.7],[r*n,Math.max(a,s-.32),e],[r*n*1.01,s,e],[r*n*.97-.02,s,e],[r*n*.97-.02,t.h-.05+i*.8,e],[0,t.h+i*.8,e]]});e.loft(a,(e,n)=>n===0?`#5d2f28`:n===1?i:n<5?t.lem??Ew:t.paluba??`#7d8784`),e.cap(a[0],-1,e=>[[1,e===0?`#5d2f28`:e===1?i:t.lem??Ew]]),t.tupa&&e.cap(a[a.length-1],1,e=>[[1,e===0?`#5d2f28`:e===1?i:t.lem??Ew]])}function _E(e,t,n,r,i,a,o=Ew,s=`#c9584a`){e.box(t,n,r,i,.95,a,o,1),e.box(t,n+.95,r,i-.06,.95,a-.06,vw,1.05);for(let s of[-1,0,1])for(let c of[-1,0,1])(s||c)&&e.box(t+s*(i-.08)/2,n+.95,r+c*(a-.08)/2,.16,.95,.16,o,1);e.box(t,n+1.9,r,i+.6,.16,a+.6,s,.94)}var vE=(e,t,n,r,i,a,o,s=Ew)=>{e.box(0,t,n,r,i,a,s,.98,.98,`#dcd7ca`);for(let s=0;s<o;s++){let c=n-a/2+(s+.5)*a/o;nT(e,r/2+.01,c-.36,c+.36,t+i*.42,t+i*.75,yw)}},yE=(e,t,n,r,i,a=`#e9e6df`,o=2.4,s=1)=>{for(let c of[-1,1]){rT(n,r,o,n=>e.box(c*t,i,n,.08,s,.08,a,1));for(let o of[.5,1])e.box(c*t,i+s*o-.03,(n+r)/2,.06,.06,r-n,a,1)}},bE=(e,t,n)=>{e.box(0,n,t,.14,3.4,.14,Sw,.6),e.box(0,n,t-1.6,1.5,.5,.9,Sw,.8);for(let r of[-.9,.9])e.box(r,n,t-2.6,.28,.5,.28,bw,.9)},xE=lw.combi[0].f;function SE(e,t){gE(e,{d:67,w:8.2,h:1.7,lem:t.lem}),vE(e,1.7,-27,6.4,1.7,7,5),_E(e,0,3.4,-24.6,4.4,2.9,Ew,t.strecha),e.box(0,3.4,-28.4,1.2,1.3,1.3,`L0.8`,.8),e.box(-1.6,3.4,-28.6,.1,2.6,.1,Sw,1),iT(e,xE,1.2,3.4,-28.9,Math.PI/2,`#c23b2e`),bE(e,30.4,2.4);for(let t of[-1,1])e.box(t*2.7,1.7,-32,.35,.5,.35,bw,.9)}var CE=e=>{SE(e,{}),oT(e,-21,25,6.5,1.65,.85,`#b9b2a2`);for(let t=0;t<9;t++){let n=-18.4+t*5.08,r=2.5+t%2*.12,i=t%2?`#9fb0b5`:`#8c9ea4`;e.quad([1.5,r+.55,n-2.55],[-1.5,r+.55,n-2.55],[-1.5,r+.55,n+2.55],[1.5,r+.55,n+2.55],i),e.both([3.3,r,n-2.55],[1.5,r+.55,n-2.55],[1.5,r+.55,n+2.55],[3.3,r,n+2.55],i);for(let t of[-1,1]){let a=[[-3.3,r-.1,n+t*2.55],[3.3,r-.1,n+t*2.55],[1.5,r+.55,n+t*2.55],[-1.5,r+.55,n+t*2.55]];t>0?e.quad(a[0],a[1],a[2],a[3],i):e.quad(a[1],a[0],a[3],a[2],i)}}},wE=e=>{SE(e,{strecha:`#e9e6df`}),oT(e,-21,25,6.5,1.65,.85,`L0.8`);let t=[`#c23b2e`,`#2f5f8f`,`#d98a2c`,`#4e7a4a`,`#d8d6cf`,`#7d8890`],n=11,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let n=0;n<7;n++)for(let i of[-1.27,1.27])for(let a=0;a<(n===6||n===2||r()<.3?1:2);a++){let o=t[r()*6|0],s=-17.8+n*6.5;e.box(i,1.75+a*2.6,s,2.44,2.58,6.06,o,1)}},TE=e=>{SE(e,{strecha:eT}),e.box(0,1.65,2,6.2,.55,45,`#a5563f`,.96,1);for(let t=0;t<6;t++){let n=-16.5+t*7.4;e.box(1.6,2.2,n,1.2,.4,1.2,`#e9e6df`,.8),e.box(-1.6,2.2,n,.7,.55,.7,xw,.8)}for(let t of[-.35,.05,.45])e.box(t,2.45,2,.2,.2,43,t===.05?eT:xw,1);rT(-18,22,5,t=>e.box(.05,2.2,t,1.2,.25,.2,Tw,1)),e.box(0,2.45,2,7,.2,.3,xw,1);for(let t of[-1,1])e.box(t*3.2,1.7,2,.4,.95,1.4,eT,.9);yE(e,3.85,-21,24,1.7,`#e9e6df`,5)},EE=e=>{gE(e,{d:35.5,w:9.4,h:1.5,tupa:!0,lem:`L0.75`});for(let t of[-1,1])for(let n of[-3.6,3.6])e.box(n,1.5,t*16.4,.36,.55,.36,bw,.9)},eD=e=>{EE(e),oT(e,-15,14.5,7.8,1.45,.9,`#6b6f72`,.16);for(let[t,n]of[[-14.6,-5.2],[-5.4,4.6],[4.4,14.2]])aT(e,t,n,7.4,1.8,1.9,`#c4ab78`,`#d3bc8b`)},tD=e=>{EE(e),oT(e,-15,14.5,7.8,1.45,1.1,`L0.8`,.16),aT(e,-14.6,.2,7.4,1.9,1.7,`#26292d`,`#33373c`),aT(e,-.4,14.2,7.4,1.9,1.6,`#26292d`,`#33373c`)},nD=e=>{EE(e),oT(e,-15,14.5,7.8,1.48,1,`#7f868a`,.16,`#5a4a40`);for(let t of[-9,-3,3,9])for(let n of[-1,1])e.box(n*3.78,1.48,t,.2,1,.3,Sw,1);e.box(0,2.42,-5,7.9,.14,.5,eT,1)},rD=e=>{gE(e,{d:14,w:8.6,h:1.4,tupa:!0}),vE(e,1.4,-.8,6,1.8,7.6,4),_E(e,0,3.2,1.2,4.2,3.2);for(let t of[-1.6,1.6])e.box(t,3.2,-3.2,.8,1.5,.9,`L0.8`,.85),e.box(t,4.7,-3.2,.3,.35,.3,bw,1);for(let t of[-2.6,2.6])e.box(t,1.2,6.7,.7,1.9,.7,bw,.9),e.box(t,1.5,7.05,.5,1.4,.1,eT,1);e.box(0,5.26,1.2,.1,1.8,.1,Sw,1),e.box(0,6.2,1.2,1.4,.08,.2,Ew,1),yE(e,4,-6.4,5.4,1.4,`#e9e6df`,2.4)},iD=e=>{gE(e,{d:14,w:8.6,h:1.4,tupa:!0}),vE(e,1.4,-1.6,6.2,1.7,7,4),e.box(0,3.1,.4,3,1.9,2.6,Ew,.94),_E(e,0,5,.4,3.6,2.9,Ew,`#2f5f7d`),e.box(0,3.1,-3.6,1.5,1.7,1.2,eT,.85);for(let t of[-2.6,2.6])e.box(t,1.2,6.7,.7,2.2,.7,bw,.9);yE(e,2.95,-4.9,1.8,3.1,`#e9e6df`,2.2,.8),yE(e,4,-6.4,5.4,1.4,`#e9e6df`,2.4)},aD=e=>{gE(e,{d:14,w:6.6,h:1.4,lem:eT}),vE(e,1.4,-1.8,3.8,1.3,6.4,4,`#a8653c`),_E(e,0,1.5,2.2,2.8,2.3,`#a8653c`,Ew);{let t=(e,t,n)=>{let r=e/10*Math.PI*2;return[Math.sin(r)*t,n,-1.2+Math.cos(r)*t]};for(let[n,r,i,a]of[[2.7,4.2,.5,bw],[4.2,4.6,.5,ww],[4.6,5.1,.5,bw]])for(let o=0;o<10;o++)e.quad(t(o,i,n),t(o+1,i,n),t(o+1,i,r),t(o,i,r),a),o>1&&r>5&&e.tri(t(0,i,r),t(o-1,i,r),t(o,i,r),`#111`)}for(let t of[-1,1])for(let n of[-4,-1.4,1.4])e.box(t*3.36,.7,n,.22,.6,.6,`#17191c`,1);e.box(0,1.4,-5.6,.5,.7,.5,bw,.9)};function oD(e,t,n=!1){let r=gn/2,i=[[-9.5,.98,.85],[-6.9,1,-.7],[6.9,1,-.7],[9.5,.98,.85]].map(([e,t,n])=>[[r*t*.94,n,e],[r*t,Math.max(n+.05,.25),e],[r*t,_n,e],[0,_n+.001,e]]);if(e.loft(i,(e,n)=>n===0?`#5d2f28`:n===1?`L`:t),e.cap(i[0],-1,e=>[[1,e<2?`L0.8`:t]]),e.cap(i[3],1,e=>[[1,e<2?`L0.8`:t]]),n)rT(-9,9,.62,t=>e.quad([-r+.5,_n+.012,t+.03],[r-.5,_n+.012,t+.03],[r-.5,_n+.012,t-.03],[-r+.5,_n+.012,t-.03],`#6b4d35`));else for(let t of[0,2.4])e.both([t+.05,_n+.012,-7.5],[t-.05,_n+.012,-7.5],[t-.05,_n+.012,7.5],[t+.05,_n+.012,7.5],`#e9e6df`);for(let t of[-1,1])for(let n=0;n<8;n++){let i=-r+.45+n*.93;e.box(i,_n,t*9.15,.46,.03,.5,n%2?`#22262b`:eT,1)}}var sD=e=>t=>{let n=[[-2.9,0,0],[2.9,0,0],[2.9,0,1.7],[-2.9,0,1.7]];t.quad(n[0],n[3],n[2],n[1],`#6d7478`),t.quad(n[0],n[1],n[2],n[3],e),t.quad([-2.9,.012,1.4],[2.9,.012,1.4],[2.9,.012,1.6],[-2.9,.012,1.6],eT)},cD=(e,t,n,r)=>{for(let i=0;i<8;i++){let a=i/8*Math.PI*2,o=(i+1)/8*Math.PI*2,s=(e,i)=>[t,n+Math.sin(e)*i,r+Math.cos(e)*i];for(let t of[0,1]){let n=[s(a,.17),s(a,.34),s(o,.34),s(o,.17)];t&&n.reverse(),e.quad(n[0],n[1],n[2],n[3],i%2?`#e9e6df`:`#d9512c`)}}},lD=e=>{oD(e,`#7d8784`),yE(e,3.55,-9,9,_n,`#e9e6df`,2.25),e.box(4.35,.35,0,1.7,1,6.4,`L`,1),_E(e,4.3,_n,0,1.6,2.6),e.box(4.35,_n+2.06,0,.08,1.4,.08,Sw,1),cD(e,3.42,_n+.6,-3),e.box(4.3,_n,-2.4,1.1,.8,1.4,Ew,.9)},uD=e=>{oD(e,`#8b9290`),yE(e,3.55,-9,9,_n,`L`,2.25);for(let t of[-1,1])for(let n of[-1.3,1.3])e.box(t*3.5,_n,n,.24,4.1,.24,Ew,1);for(let t of[-1.3,1.3])e.box(0,_n+4,t,7.2,.26,.26,Ew,1);e.box(0,_n+4.2,0,4.4,.1,3.4,xw,1),_E(e,0,_n+4.25,0,2.6,2.3,Ew,`#2f5f7d`);for(let t=0;t<9;t++)e.box(3.5,_n+.35+t*.44,3.6-t*.24,.6,.34,.28,xw,1);e.box(0,_n+6.3,0,.08,1.2,.08,Sw,1);for(let t of[-1,1])cD(e,t*3.42,_n+.6,5)},dD=e=>{oD(e,`#9a7650`,!0),yE(e,3.55,-9,9,_n,Ew,3,.95),e.box(-4.25,.35,-1,1.5,1,5,`L`,1),e.box(-4.25,_n,-1,1.35,1.95,1.9,`#a8653c`,1),nT(e,4.935,-1.6,-.4,_n+1,_n+1.65,yw),e.box(-3.565,_n+1,-1,.02,.65,1.2,yw,1);for(let t of[-1,1])e.box(-4.25,_n+1,-1+t*.955,.9,.65,.02,yw,1);e.box(-4.25,_n+1.95,-1,1.8,.14,2.4,Ew,.9),e.t=e.t.filter(e=>!(e.c===yw&&e.p.every(e=>e[0]>4.9)));for(let t of[-5.5,5.5])e.box(-3.55,_n,t,.2,2.6,.2,`#6b4d35`,.9),e.box(-3.55,_n+2.4,t,.3,.3,.5,bw,1);e.box(-3.55,_n+2.52,0,.05,.05,11,bw,1),cD(e,3.42,_n+.6,0)},fD=[`#c23b2e`,`#2f5f8f`,`#d98a2c`,`#4e7a4a`,`#d8d6cf`],pD={loko:[{n:`moderní se šikmým čelem`,d:18,lak:[`#2f6fb0`,`#c9372c`],f:hT},{n:`hranatá`,d:18.4,lak:[`#c9372c`,`#2f6fb0`],f:gT},{n:`starší elektrická`,d:16.6,lak:[`#3f7a4e`,`#2a5a8c`],f:_T}],lokoN:[{n:`šestinápravová`,d:19.2,lak:[`#2a5a8c`,`#3f7a4e`],f:vT},{n:`dieselová`,d:16.6,lak:[`#b9402f`,`#2a5a8c`],f:yT},{n:`posunovací s kapotami`,d:13.6,lak:[`#d98a2c`,`#3f7a4e`],f:bT}],osobni:[{n:`rychlíkový`,d:26.4,lak:[`#3a78b8`,`#c9372c`],f:xT},{n:`patrový`,d:26.4,lak:[`#2f6fb0`,`#c9372c`],f:ST},{n:`starší`,d:24.4,lak:[`#4e7a4a`,`#8a3a2e`],f:CT}],lokalka:[{n:`elektrická jednotka (půlka)`,d:26.5,lak:[`#f2f4f5`],f:wT},{n:`motorový vůz`,d:25.2,lak:[`#5da33c`,`#2f6fb0`],f:TT},{n:`starší motoráček`,d:14,lak:[`#c23b2e`],f:ET}],kontejner:[{n:`tři malé`,d:19.7,lak:fD,f:nE},{n:`velký a malý`,d:19.7,lak:fD,f:rE},{n:`nádržkové`,d:19.7,lak:[`#4e7a4a`,`#2f5f8f`],f:iE}],cisterna:[{n:`světlá s lávkou`,d:14.5,lak:[`#d5d8d8`],f:oE},{n:`tmavá s plošinou`,d:14.5,lak:[`#59606a`],f:sE},{n:`na cement`,d:14.5,lak:[`#c9cdcb`],f:cE}],sypky:[{n:`s uhlím`,d:14,lak:[`#8a5a48`],f:lE},{n:`prázdný`,d:14,lak:[`#4f6f86`,`#8a5a48`],f:uE},{n:`výsypný s pískem`,d:13.5,lak:[`#6f7d58`,`#6b6f72`],f:dE}],kusovy:[{n:`krytý s posuvnými stěnami`,d:15.5,lak:[`#8a5a48`,`#4f6f86`],f:fE},{n:`s kládami`,d:17,lak:[`#3f5f7d`],f:pE},{n:`se svitky plechu`,d:13.5,lak:[`#6b6f72`],f:hE}]},mD={nakladni_lod:[{n:`s kryty nákladu`,lak:`#2f4a5e`,f:CE},{n:`kontejnerová`,lak:`#7a2f2a`,f:wE},{n:`tanková`,lak:`#2f5f4e`,f:TE}],clun:[{n:`s pískem`,lak:`#7a4234`,f:eD},{n:`s uhlím`,lak:`#3f5a6e`,f:tD},{n:`prázdný`,lak:`#5d6b52`,f:nD}],remorker:[{n:`tlačný`,lak:`#2f3f4c`,f:rD},{n:`s vysokou kormidelnou`,lak:`#8a3a2e`,f:iD},{n:`starší vlečný`,lak:`#2f4a5e`,f:aD}]},hD=[{n:`kormidelna na boku`,lak:`#2f5f7d`,rampa:`#9aa1a3`,f:lD},{n:`kormidelna nad palubou`,lak:`#c9584a`,rampa:`#9aa1a3`,f:uD},{n:`starší s dřevěnou palubou`,lak:`#3f6b52`,rampa:`#8a6946`,f:dD}],gD=e=>{let t=hD[e%hD.length];return{lod:gw(t.f,t.lak),rampa:gw(sD(t.rampa))}},_D=class{inst;geo;mat;k=new Map;O=new gd;C=new Q;constructor(e,t,n){this.inst=e,this.geo=t,this.mat=n}druh(e,t,n,r=this.mat,i=!0){let a=typeof n==`function`?this.geo(n):n,o;if(a.attributes.rejd){let e=new Cp;for(let[t,n]of Object.entries(a.attributes))e.setAttribute(t,n);e.boundingSphere=a.boundingSphere,(o=new rh(new Float32Array(t),1)).setUsage(yc),e.setAttribute(`natoc`,o),a=e}let s=this.inst(a,t,r,i);s.count=0,s.setColorAt(0,this.C.set(`#fff`)),this.k.set(e,{o:s,n:0,cap:t,r:o})}zacni(){for(let e of this.k.values())e.n=0}dej(e,t,n,r,i,a,o,s=1,c=0){let l=this.k.get(e);if(l.n>=l.cap)return;let u=this.O;u.position.set(t,n,r),u.rotation.set(-a,i,0,`YXZ`),u.scale.set(1,1,s),u.updateMatrix(),l.o.setMatrixAt(l.n,u.matrix),l.r?.setX(l.n,c),l.o.setColorAt(l.n++,this.C.set(o))}hotovo(){for(let{o:e,n:t,r:n}of this.k.values())e.count=t,e.visible=t>0,t&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0,n&&(n.needsUpdate=!0))}},vD=(e,t,n)=>{let r=[0];for(let t=1;t<e.length;t++)r.push(r[t-1]+Math.hypot(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]));return{p:e,y:t,o:n,cum:r,L:r[r.length-1],kr:e.map(()=>0)}},yD=(e,t)=>{let n=1,r=e.cum.length-1;for(;n<r;){let i=n+r>>1;e.cum[i]<t?n=i+1:r=i}return n},bD=(e,t,n)=>{let r=1,i=e.cum.length-1;for(;r<i;){let n=r+i>>1;e.cum[n]<t?r=n+1:i=n}let a=e.p[r-1],o=e.p[r],s=(t-e.cum[r-1])/(e.cum[r]-e.cum[r-1]||1);return n[0]=w(a[0],o[0],s),n[1]=w(e.y[r-1],e.y[r],s),n[2]=w(a[1],o[1],s),n[3]=w(e.o[r-1],e.o[r],s),n},xD=(e,t,n)=>bD(e,e.okruh?(t%e.L+e.L)%e.L:Math.max(0,Math.min(e.L,t)),n),SD=(e,t,n)=>{let r=[];for(let i=1;i<e.p.length;i++){let a=e.p[i-1],o=e.p[i],s=o[0]-a[0],c=o[1]-a[1],l=Math.max(0,Math.min(1,((t[0]-a[0])*s+(t[1]-a[1])*c)/(s*s+c*c||1))),u=Math.hypot(t[0]-a[0]-s*l,t[1]-a[1]-c*l),d=w(e.cum[i-1],e.cum[i],l);if(u>=n)continue;let f=r[r.length-1];f&&d-f.s<20?u<f.d&&(f.s=d,f.d=u):r.push({s:d,d:u})}return r.map(e=>e.s)},CD=(e,t,n)=>{let r=n,i=-1;for(let n=1;n<e.p.length;n++){let a=e.p[n-1],o=e.p[n],s=o[0]-a[0],c=o[1]-a[1],l=Math.max(0,Math.min(1,((t[0]-a[0])*s+(t[1]-a[1])*c)/(s*s+c*c||1))),u=Math.hypot(t[0]-a[0]-s*l,t[1]-a[1]-c*l);u<r&&(r=u,i=w(e.cum[n-1],e.cum[n],l))}return i<0?null:i};function wD(e,t,n,r){let i=C(97),a=[],o=[],s=new Map,c=new Map,l=[];for(let e of u.roads)if(e.kr)for(let t=1;t<e.p.length;t++){let n=e.p[t],r=l.findIndex(e=>Math.hypot(e[0]-n[0],e[1]-n[1])<60);r<0&&(r=l.push(n)-1),c.set(e.p[t-1].join()+n.join(),r+1)}let f=new Set(u.roads.filter(e=>e.o&&V.includes(e.k)).flatMap(e=>e.p.map(e=>e.join())));for(let e of u.roads)if(V.includes(e.k))for(let t=1;t<e.p.length;t++){let n=e.o?H(e)>5&&!e.k.endsWith(`_link`)?H(e)/4:.2:1.8;s.set(e.p[t-1].join()+e.p[t].join(),n),e.o||s.set(e.p[t].join()+e.p[t-1].join(),n)}let p=e=>e.map((t,n)=>{let r=[n&&s.get(e[n-1].join()+t.join()),n<e.length-1&&s.get(t.join()+e[n+1].join())].filter(e=>!!e);return r.length?Math.min(...r)<=.2?.2:Math.max(...r):.2}),m=g?.hlavni??[mn(25734484),mn(0x8954972)].map(e=>({p:e,okruh:!1})),_=m.map(e=>e.p),v=g?.okruhy??[],y=[...m.map(({p:e,okruh:t})=>{let n=vD(e,e.map(q),p(e));return e.forEach((t,r)=>{r&&(n.kr[r]=c.get(e[r-1].join()+t.join())??0)}),Object.assign(n,{okruh:t})}),...v.map(e=>{let t=S(e);return Object.assign(vD(t.p,t.y,t.o),{okruh:!0,kr:t.kr})})],b=_.length;function S(e){let t=e.map((t,n)=>{let r=t.join();return[t[0],q(t),t[1],f.has(r)?.4:1.25,n?c.get(e[n-1].join()+r)??0:c.get(e[e.length-1].join()+r)??0]});t.push(t[0]);let n=[];for(let e=0;e+1<t.length;e++){let r=t[e],i=t[e+1],a=Math.hypot(i[0]-r[0],i[2]-r[2])||1,o=Math.min(.5,4/a),s=e=>r.map((t,n)=>n===4?i[4]:w(t,i[n],e));n.push(s(o)),o<.5&&n.push(s(1-o))}return n.push(n[0]),{p:n.map(e=>[e[0],e[2]]),y:n.map(e=>e[1]),o:n.map(e=>e[3]),kr:n.map(e=>e[4])}}let T=new Set,E=_.map(e=>{let t=0;for(let n=1;n<e.length;n++){let r=e[n-1].join()+e[n].join();T.has(r)||(T.add(r),t+=Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]))}return t});y.forEach((e,t)=>{let n=t<b,r=n?t<2&&!g?6:E[t]<60?0:Math.max(1,Math.round(E[t]/TD)):e.L>1100?2:1;for(let o=0;o<r;o++){let s=i(),c=vi(i());n&&g&&(s<.09?c=i()<.6?`nakladni`:`sklapec`:s<.17?c=`tahac`:s<.24&&(c=`autobus`));let l=C(t*7919+o*104729+5),u=l(),d=l(),f=l(),p=n&&g&&gi.includes(c)&&f<.06?f<.036?`kombi`:`dodavka`:``;c===`autobus`&&d<.18&&(c=`kloubovy`),p&&(c=p===`kombi`?`combi`:`dodavka`);let m=p===`kombi`?3:dw(c,u);a.push({x:1e6,y:-50,z:0,dx:0,dz:1,v:9,k:c,va:m,q:d,policie:p,majaky:!!p&&d<.34,r:t,s:(o+i()*.5)/r*e.L%(e.L-8),lak:c===`autobus`||c===`kloubovy`?fw(c,m,d,``):c===`sklapec`?[`#d98a2c`,`#c5cacc`,`#b9402f`][i()*3|0]:c===`tahac`||c===`nakladni`?[`#f0f0ee`,`#2f5f8f`,`#c23b2e`,`#e9e6df`,`#4e7a4a`,`#d9a02c`][i()*6|0]:(e=>p?`#aab3b9`:e)(yi[bi(i())]),ceka:0,na:null,kr:0,fronta:0,pust:null,pustT:0,f:[1e6,0],b:[1e6,0],zad:null,tah:[0,1]})}});let D=y.map(e=>pn.flatMap((t,n)=>SD(e,t.p,2.5).map(e=>({i:n,s:e,l:t.l}))).sort((e,t)=>e.s-t.s)),O=new Uint8Array(pn.length),k=new Float32Array(pn.length),A=e=>O[e]>0||k[e]>.03,j=[],M=[],N=(e,t,n,r,i)=>{let a=0,o=0,s=0,c=0,l=[];for(let r=0;r<9;r++)xD(e,t+n*(2*r/8-1),M),a+=M[0],o+=M[1],s+=M[2],c+=M[3],(r===0||r===4||r===8)&&l.push(M[0],M[2]);a/=9,o/=9,s/=9,c/=9;let u=[l[2]-l[0],l[3]-l[1]],d=[l[4]-l[2],l[5]-l[3]],f=Math.hypot(u[0],u[1])||1,p=Math.hypot(d[0],d[1])||1,m=Math.atan2(u[0]*d[1]-u[1]*d[0],u[0]*d[0]+u[1]*d[1]),h=u[0]/f+d[0]/p,g=u[1]/f+d[1]/p,_=Math.hypot(h,g)||1;return c-=Math.sign(m)*Math.min(1.3,.55*r*Math.abs(m)/(2*n)),i[0]=a-g/_*c,i[1]=o,i[2]=s+h/_*c,i[3]=h/_,i[4]=g/_,i},P=[],F=0,ee=(t,n,r,i,a,o,s)=>{let c=Math.floor((F*1.9+s*7)*8)&7;if(c&1)return;let l=c>>2,u=fS[t],d=(l?1:-1)*.42,f=Math.sin(a),p=Math.cos(a),m=n+f*u.z+p*d,h=i+p*u.z-f*d;e.dej(`majak-`+t+l,n,r,i,a,o,tO),e.dej(`zare`+l,m,r+u.y+.25+o*u.z,h,a,o,tO),e.dej(`zareZem`+l,m+p*d*3,r+.16,h-f*d*3,a,o,tO)},te=(e,t,n,r,i)=>{let a=Y(e,t),o=Math.max(a,Y(e+n*2,t+r*2),Y(e-n*2,t-r*2)),s=ni(e,t,i+1);return(s>a+.4?s:o)+.08},I=(e,t)=>Math.abs((e-h[0])*-rr+(t-h[1])*nr)<12&&t>-62&&t<143||t<-40&&e>-110&&e<41,L=(e,t)=>{if(e.r!==t.r)return!0;let n=Math.abs(e.s-t.s),r=y[t.r];return n>=40&&!(r.okruh&&r.L-n<40)},ne=e=>{let t=[e],n=e.na;for(;n&&n!==e&&t.length<14&&!t.includes(n);)t.push(n),n=n.na;if(n!==e)return;let r=t.filter(e=>L(e.na,e));r.length&&r.every(t=>a.indexOf(t)>=a.indexOf(e))&&r.includes(e)&&(e.pust=e.na,e.pustT=5)},R=(e,t)=>{e.s+=t;let n=y[e.r];if(n.okruh)e.s%=n.L;else if(e.s>=n.L-6)return e.s=0,e.zad=null,e.x=1e6,e.y=-50,e.f[0]=e.b[0]=1e6,!0;return!1},z=new Map,B=1.5,re={x:0,z:0},ie={x:1e6,z:0};function ae(i,s,c){s&&(Math.hypot(s.x-re.x,s.z-re.z)>80&&(B=1.5),re.x=s.x,re.z=s.z),B=Math.max(0,B-i);let u=c??s;if(u){if(Math.hypot(u.x-ie.x,u.z-ie.z)>5)for(let e of a)e.x<9e5&&Math.hypot(e.x-u.x,e.z-u.z)<hi[e.k].d/2+12&&Math.abs(e.y-u.y)<4&&(R(e,40),e.zad=null,e.x=1e6,e.y=-50,e.f[0]=e.b[0]=1e6);ie.x=u.x,ie.z=u.z}let f=[];for(let e of a){let r=y[e.r],a=bD(r,e.s,j);if(!n()&&(s&&Math.hypot(a[0]-s.x,a[2]-s.z)>480||!t(a[0],a[2])))R(e,9*i),e.zad=null,e.x=1e6,e.y=-50,e.v=9,e.f[0]=e.b[0]=1e6;else{if(e.y===-50&&e.x===1e6){let t=a[0],n=a[2];if(u&&Math.abs(a[1]-u.y)<4&&Math.hypot(t-u.x,n-u.z)<hi[e.k].d+14||r.kr[yD(r,e.s+4)]||r.kr[yD(r,Math.min(r.L,e.s+16))]||r.kr[yD(r,Math.max(0,e.s-12))]||D[e.r].some(t=>Math.abs(t.s-e.s)<t.l+14)||f.some(r=>{let i=hi[r.k].d/2+hi[e.k].d+4;return Math.abs((r.x>9e5?r.f[0]:r.x)-t)<i&&Math.abs((r.x>9e5?r.f[1]:r.z)-n)<i})||s&&!B&&Math.hypot(t-s.x,n-s.z)<260){R(e,9*i);continue}e.f[0]=t,e.f[1]=n}f.push(e)}}let p=new Float32Array(l.length+1),m=e=>Ci[e.k]?2:hi[e.k].d>7?1.6:1;for(let[e,t]of z)(t.x>9e5||t.kr||t.na&&t.v<.3)&&z.delete(e);for(let e of f){let t=y[e.r],n=Si[e.k],r=t.kr[yD(t,e.s+n.fr)],i=t.kr[yD(t,Math.max(0,e.s+n.bk))];e.kr=r||i||(e.kr&&t.kr[yD(t,e.s+n.fr+9)]===e.kr?e.kr:0),e.kr&&(p[e.kr]+=m(e))}for(let t of f){let n=y[t.r],l=Si[t.k],u=t.r<b,h=hi[t.k].d>7,g=u?h?11:x(t.x)>.5?12.5:9.5:7.5,_=null,v=(e,t)=>{e<g&&(g=Math.max(0,e),_=t)};if(t.pustT>0&&(t.pustT-=i)<=0&&(t.pust=null),!t.kr)for(let e=1;e<16;e+=1.5){let r=n.kr[yD(n,Math.min(n.L,t.s+l.fr+e))];if(!r)continue;let a=z.get(r);p[r]+m(t)>4&&p[r]>0||a&&a!==t?(g=Math.min(g,Math.max(0,(e-5.6)*.9)),!a&&e<8&&!t.na&&t.v<.3&&(t.fronta+=i)>5&&z.set(r,t)):e<8.5&&(a===t&&z.delete(r),t.fronta=0,t.kr=r,p[r]+=m(t));break}{let e=bD(n,t.s,j),r=xD(n,t.s+5,M),i=r[0]-e[0],a=r[2]-e[2],o=xD(n,t.s+11,j),s=(i*(o[0]-r[0])+a*(o[2]-r[2]))/((Math.hypot(i,a)||1)*(Math.hypot(o[0]-r[0],o[2]-r[2])||1));s<.93&&s>-.5&&(g=Math.min(g,s<.6?4:6.5))}for(let e of f){if(e===t||e===t.pust||t.pustT>0&&!t.pust&&L(e,t)&&e.dx*t.dx+e.dz*t.dz<.75)continue;if(e.r===t.r){let r=n.okruh?(e.s-t.s+n.L)%n.L:e.s-t.s,i=r+Si[e.k].bk-l.fr;if(r>0&&i<9&&r<40&&v(i-2.6,e),!L(e,t))continue}let r=e.r<t.r||e.r===t.r&&e.s<t.s,i=e.x-t.x,a=e.z-t.z;if(Math.abs(i)>34||Math.abs(a)>34||Math.abs(e.y-t.y)>3)continue;let o=e.dx*t.dx+e.dz*t.dz,s=(t.f[0]-t.x)*t.dx+(t.f[1]-t.z)*t.dz;if(o>.3){let n=(e.f[0]-t.x)*t.dx+(e.f[1]-t.z)*t.dz-s;if(n>.05||n>-.05&&r)for(let n of[e.f,[e.x,e.z],[(e.x+e.b[0])/2,(e.z+e.b[1])/2],e.b]){let r=(n[0]-t.x)*t.dx+(n[1]-t.z)*t.dz-s,i=Math.abs((n[0]-t.x)*t.dz-(n[1]-t.z)*t.dx);r>-1.5&&r<9&&i<(o>.97?2.1:2.5+Math.max(0,r)*.12)&&v(r-2.4,e)}if(o>.8)continue}if(o<-.7)continue;let c=t.dx*e.dz-t.dz*e.dx;if(Math.abs(c)<.35)continue;let u=(i*e.dz-a*e.dx)/c-s,d=(i*t.dz-a*t.dx)/c-((e.f[0]-e.x)*e.dx+(e.f[1]-e.z)*e.dz),f=hi[e.k].d;u<0||u>13||d<-f-2.5||d>16||(e.kr===t.kr?r||d<1.5:e.kr||d<.5)&&!(d>2.5&&(e.v<.3||t.ceka>7))&&v(u-3,e)}if(s&&c&&Math.abs(s.y-t.y)<3){let e=s.x-t.x,n=s.z-t.z,r=e*t.dx+n*t.dz-((t.f[0]-t.x)*t.dx+(t.f[1]-t.z)*t.dz),i=Math.abs(e*t.dz-n*t.dx);r>-1&&r<15&&i<hi[t.k].s/2+.65&&(g=Math.min(g,Math.max(0,(r-2)*.95)))}let S=c??s;if(S&&Math.abs(S.y-t.y)<3){let e=S.x-t.x,n=S.z-t.z,r=e*t.dx+n*t.dz-((t.f[0]-t.x)*t.dx+(t.f[1]-t.z)*t.dz),i=Math.abs(e*t.dz-n*t.dx);r>-2&&r<13&&i<2.6&&(g=Math.min(g,Math.max(0,(r-4.4)*1.1)))}for(let e of D[t.r]){let r=e.s-e.l-3.4-t.s-l.fr;if(r<-2.6||r>34)continue;if(A(e.i)){t.v*t.v<2*(h?8:12)*(r+2)&&(g=Math.min(g,Math.max(0,r*.75)));continue}if(r>7||r<-1.2)continue;let i=!1,a=e.s+e.l+hi[t.k].d+4;for(let r=e.s-e.l;r<a&&!i;r+=2.5){let e=xD(n,r,j),a=xD(n,r+1,M),o=Math.hypot(a[0]-e[0],a[2]-e[2])||1,s=e[0]-(a[2]-e[2])/o*e[3],c=e[2]+(a[0]-e[0])/o*e[3];i=f.some(e=>e!==t&&e.v<4&&Math.abs(e.x-s)<20&&Math.abs(e.z-c)<20&&e.dx*t.dx+e.dz*t.dz>-.5&&[e.f,[e.x,e.z],e.b].some(e=>Math.hypot(e[0]-s,e[1]-c)<2.2))}i&&(g=Math.min(g,Math.max(0,r*.75)))}t.na=t.v<.5&&g<.5?_:null,t.ceka=t.v<.4&&t.na?t.ceka+i:t.v>2.5?0:t.ceka,t.ceka>1.5&&!t.pust&&ne(t);let C=t.na;if(t.ceka>9&&C&&L(C,t)&&C.dx*t.dx+C.dz*t.dz<.75&&t.pustT<=0&&(t.pust=null,t.pustT=3.5,t.ceka=0),t.v+=Math.max((h?-9:-14)*i,Math.min((h?1.3:3)*i,g-t.v)),R(t,Math.max(0,t.v)*i))continue;let T=y[t.r],E=Ci[t.k],[O,k]=_w(t.k,t.va).g.userData.osy??[1.3,-1.3],F=O-k,B=E?E.stopa+l.osa/2-E.cep:0,re=t.s+l.osa/2+O;N(T,re,F>3.6?5:3.6,F*F+B*B,P),(!t.zad||Math.hypot(t.zad[0]-P[0],t.zad[1]-P[2])>F+6)&&(t.zad=[P[0]-P[3]*F,P[2]-P[4]*F],t.tah=[P[0]-P[3]*(O+(E?.cep??0)+B),P[2]-P[4]*(O+(E?.cep??0)+B)]);let ie=Math.hypot(P[0]-t.zad[0],P[2]-t.zad[1])||1,ae=(P[0]-t.zad[0])/ie,V=(P[2]-t.zad[1])/ie;t.zad[0]=P[0]-ae*F,t.zad[1]=P[2]-V*F;let oe=Math.max(-.65,Math.min(.65,Math.atan2(V*P[3]-ae*P[4],ae*P[3]+V*P[4]))),H=xD(T,re-F,M)[1],se=P[0]-ae*O,ce=P[2]-V*O,le=w(H,P[1],-k/F),U=se<d.x0+4||se>d.x1-4||ce<d.z0+4||ce>d.z1-4,ue=Math.atan2(P[1]-H,F),de=U?-50:I(se,ce)?le+.12:te(se,ce,ae,V,le);Object.assign(t,{x:se,y:de,z:ce,dx:ae,dz:V});let fe=E?E.d:_w(t.k,t.va).d,pe=Math.atan2(ae,V),W=hi[t.k].s/2;if(t.f[0]=se+ae*fe/2,t.f[1]=ce+V*fe/2,t.b[0]=se-ae*fe/2,t.b[1]=ce-V*fe/2,U)t.x=t.f[0]=t.b[0]=1e6,r?.(a.indexOf(t),0,0,0,0,1,!0);else if(e.dej(t.k+t.va,se,de,ce,pe,ue,t.lak,1,oe),t.policie&&t.majaky&&ee(t.policie,se,de,ce,pe,ue,t.q),r?.(a.indexOf(t),se,de,ce,ae,V,!1),o.push({a:[t.f[0]-ae*W,t.f[1]-V*W],b:[t.b[0]+ae*W,t.b[1]+V*W],r:W,y:de,vx:ae*t.v,vz:V*t.v}),E){let n=se-ae*E.cep,r=ce-V*E.cep,i=Math.hypot(n-t.tah[0],r-t.tah[1])||1,a=(n-t.tah[0])/i,s=(r-t.tah[1])/i;t.tah[0]=n-a*B,t.tah[1]=r-s*B;let c=xD(T,re-O-E.cep-E.stred,j)[1],l=n-a*E.stred,u=r-s*E.stred,d=I(l,u)?c+.12:te(l,u,a,s,c),f=dw(E.k,t.q);e.dej(E.k+f,l,d,u,Math.atan2(a,s),Math.atan2(de-d,E.stred),fw(E.k,f,t.q,ED[(t.lak.charCodeAt(2)+t.r)%ED.length])),t.b[0]=l-a*E.pul,t.b[1]=u-s*E.pul,o.push({naves:!0,a:[l+a*E.telo,u+s*E.telo],b:[l-a*E.telo,u-s*E.telo],r:1.28,y:d,vx:ae*t.v,vz:V*t.v})}}}let oe=[],se=g?.trate??[],ce=[];for(let e of se)oe.push(vD(e.p,e.p.map(q),e.p.map(()=>0)));se.forEach((e,t)=>{let n=oe[t].L,r=(e,n,r=1)=>{let{vozy:a,l:o}=eO(e,i);ce.push({k:e,t,s:n,v:0,dir:r,vozy:a,l:o,stoji:0,dalsi:-1,pauza:0})};e.k===`lokalka`?r(`lokalka`,560):(r(`rychlik`,n*.18),r(`lokalka`,n*.45),r(`naklad`,n*.72),r(`rychlik2`,n*.95))});let le=oe.map(e=>pn.map((t,n)=>({i:n,l:t.l,s:CD(e,t.p,t.l+1.5)})).filter(e=>e.s!==null));function U(r,a){O.fill(0);for(let s of ce){let c=oe[s.t],l=se[s.t],u=s.k===`naklad`?15:s.k===`lokalka`?17:23;if(s.pauza>0){s.pauza-=r,s.pauza<=0&&ce.some(e=>e!==s&&e.t===s.t&&e.pauza<=0&&e.s-e.l<s.l+200)&&(s.pauza=5);continue}let f=s.dir>0?s.s:s.s-s.l,p=s.dir>0?s.s-s.l:s.s,m=u;if(s.stoji>0)s.stoji-=r,m=0;else for(let e=0;e<l.stanice.length;e++){let t=l.stanice[e];if(s.k===`naklad`||s.k.startsWith(`rychlik`)&&!/hlavní/.test(t.n)||s.dalsi===e)continue;let n=(t.s+s.dir*s.l/2-f)*s.dir;n<-4||n>420||(m=Math.min(m,Math.sqrt(Math.max(0,n)*1.5)+.25),n<.6&&(s.dalsi=e,s.stoji=s.k===`lokalka`?22:30,s.v=0))}for(let e of ce)if(e!==s&&e.t===s.t&&e.pauza<=0){let t=(e.dir>0?e.s-e.l:e.s)-f;t>0&&t<500&&(m=Math.min(m,Math.max(0,(t-150)*.12)))}if(s.v+=Math.max(-.9*r,Math.min((s.k===`naklad`?.25:.6)*r,m-s.v)),m<.3&&s.v<.35&&(s.v=m),s.s+=s.v*s.dir*r,l.k===`hlavni`&&p>c.L-2){s.s=(s.k,s.l+1),s.v=u*.8,s.dalsi=-1,s.pauza=20+i()*60;let e=eO(s.k===`naklad`?`naklad`:s.k,i);s.vozy=e.vozy,s.l=e.l,s.s=s.l+1;continue}l.k===`lokalka`&&(s.dir>0?f>c.L-3:f<3)&&(s.dir=-s.dir,s.dalsi=-1,s.v=0,s.stoji=35);for(let e of le[s.t]){let t=(e.s-f)*s.dir,n=(e.s-p)*s.dir;t<Math.max(55,s.v*9)&&n>-e.l-3&&!(s.v<.1&&t>30)&&(O[e.i]=1)}if(a&&(bD(c,Math.max(0,Math.min(c.L,s.s-s.l/2)),j),Math.hypot(j[0]-a.x,j[2]-a.z)>620+s.l))continue;let h=s.s;for(let r of s.vozy){let i=r.d,a=h-i/2,l=bD(c,Math.max(0,Math.min(c.L,a+i*.34)),j),u=bD(c,Math.max(0,Math.min(c.L,a-i*.34)),M);if(h-=i+.7,a<1||a>c.L-1)continue;let f=(l[0]+u[0])/2,p=(l[2]+u[2])/2,m=(l[1]+u[1])/2+.16,g=l[0]-u[0],_=l[2]-u[2],v=Math.hypot(g,_)||1;if(f<d.x0+3||f>d.x1-3||p<d.z0+3||p>d.z1-3||!n()&&!t(f,p))continue;e.dej(r.k,f,m,p,Math.atan2(g,_)+(r.otoc?Math.PI:0),(r.otoc?-1:1)*Math.atan2(l[1]-u[1],v),r.c);let y=i/2+.3;o.push({a:[f+g/v*y,p+_/v*y],b:[f-g/v*y,p-_/v*y],r:1.5,y:m,vx:g/v*s.v*s.dir,vz:_/v*s.v*s.dir,vlak:!0})}}for(let e=0;e<k.length;e++)k[e]+=Math.max(-r/5,Math.min(r/4,O[e]-k[e]))}let ue=g?.plavba??[],de=ue.length?vD(ue,ue.map(()=>0),ue.map(()=>0)):null,fe=de?[{k:`nakladni_lod`,l:67,s:Math.max(60,(CD(de,[40,60],400)??900)-420),dir:1,v:3.2,pauza:0,n:0},{k:`souprava`,l:84,s:de.L*.86,dir:-1,v:2.7,pauza:90,n:0}]:[],pe=de?xn.map(e=>({f:e,s:CD(de,[(e.land[0].b[0]+e.land[1].b[0])/2,(e.land[0].b[1]+e.land[1].b[1])/2],80)})):[];function W(t,r,a){for(let e of pe)e.f.drz=!1;if(de)for(let o of fe){if(o.pauza>0){o.pauza-=t;continue}let s=o.v0??=o.v;for(let{f:e,s:t}of pe)if(t!==null){let n=(t-o.s)*o.dir-o.l/2;n>-o.l-25&&n<170&&(En(e)?n>14&&(s=Math.min(s,Math.max(0,(n-22)*.06))):e.drz=!0)}if(o.v+=Math.max(-.25*t,Math.min(.15*t,s-o.v)),o.s+=o.v*o.dir*t,o.s>de.L-2||o.s<2){o.dir=-o.dir,o.pauza=150+i()*240,o.n++,o.s=Math.max(3,Math.min(de.L-3,o.s));continue}if(bD(de,o.s,j),!n()&&a&&Math.hypot(j[0]-a.x,j[2]-a.z)>640)continue;let c=(t,n,i,a)=>{let s=o.s+n*o.dir,c=bD(de,Math.max(0,Math.min(de.L,s+i*.4)),j),l=bD(de,Math.max(0,Math.min(de.L,s-i*.4)),M),u=(c[0]-l[0])*o.dir,d=(c[2]-l[2])*o.dir;e.dej(t+(a<0?``:a),(c[0]+l[0])/2,Math.sin(r*.7+n)*.03,(c[2]+l[2])/2,Math.atan2(u,d),0,tO)},l=o.n%3;if(o.k===`nakladni_lod`)c(`nakladni_lod`,0,67,l);else{let e=l===2?-1:1;c(`clun`,24*e,35.5,l),c(`clun`,-12.2*e,35.5,(l+o.n%2)%3),c(`remorker`,-37.5*e,14,l)}o.v>.6&&c(`brazda`,-(o.l/2)-13,26,-1)}}let G=-1;return{movers:a,bodies:o,vlaky:ce,lode:fe,zavreno:O,klesa:k,trasy:y,update(t,n,r=[],i){F=t;let a=G<0?0:Math.min(.1,Math.max(0,t-G));G=t,o.length=0,e.zacni(),U(a,n),ae(a,n,i),W(a,t,n);for(let n of r){let r=k[n.c];e.dej(`zavora`,n.x,n.y,n.z,n.yaw,Math.PI/2*(1-r)*.97,`#ffffff`,n.l),A(n.c)&&e.dej(`vystraha`,n.x-Math.sin(n.yaw)*.45,n.y+1.35+Math.floor(t*2.4)%2*.42,n.z-Math.cos(n.yaw)*.45,n.yaw,0,`#ff2a1a`)}let s=i??n;s?.majaky&&(s.vuz===`kombi`||s.vuz===`dodavka`)&&ee(s.vuz,s.x,s.y+.05,s.z,s.yaw??0,s.pitch??0,0),e.hotovo()}}}var TD=140,ED=[`#f0f0ee`,`#2f5f8f`,`#c23b2e`,`#e2ded2`,`#3f7f5a`,`#d9a02c`,`#8fa3ad`];function eO(e,t){let n=[],r=e=>e[t()*e.length|0],i=(e,r,i,a)=>{let o=pD[e][r];n.push({k:e+r,d:o.d,c:o.lak[(i??t()*o.lak.length|0)%o.lak.length],otoc:a})};if(e===`lokalka`){let e=r([0,0,1,2]),n=t()*2|0;i(`lokalka`,e,n),e!==1&&i(`lokalka`,e,n,!0)}else if(e.startsWith(`rychlik`)){let t=r(e===`rychlik2`?[1,0]:[0,2]),n=+(e===`rychlik2`);i(`loko`,t,t===1?0:n);for(let e=0;e<[6,5,7][t];e++)i(`osobni`,t,n)}else{let e=r([0,0,1,1,2]),a=e===2?7:14;for(i(`lokoN`,e);n.length<=a;){let e=[`kontejner`,`cisterna`,`sypky`,`kusovy`][t()*4|0],r=t()*3|0,o=2+(t()*3|0);for(let s=0;s<o&&n.length<=a;s++)i(e,e===`kontejner`?t()*3|0:r)}}return{vozy:n,l:n.reduce((e,t)=>e+t.d+.7,0)}}var tO=`#ffffff`,nO={zavora(e){for(let t=0;t<6;t++)e.box(0,-.07,(t+.5)/6,.13,.14,1/6,t%2?`#c5281c`:`#f6f3ea`)},vystraha(e){e.box(0,0,0,.42,.36,.42,tO)},brazda(e){for(let t=0;t<6;t++){let n=3+t*1.7,r=11-t*4.4;for(let i of[-1,1])e.box(i*n/2,.02,r,.8-t*.07,.05,3.4,`#e6f2f2`,i*-.2)}}},rO=[...gi,`dodavka`,`nakladni`,`sklapec`,`tahac`,`autobus`,`kloubovy`],iO=[{n:`široký dub`,v:2.3,r:.23,b:.36,w:[[.45,0,1.45,.3,.75,1],[.55,.36,1.35,.35,.8,1],[.62,.68,1.3,.45,.9],[.8,.18,.9,.7,1.1]]},{n:`kulatá lípa`,v:2.6,r:.19,b:.33,w:[[.42,.1,1.05,.5,1],[.5,.43,1.05,.5,1,1],[.58,.77,1,.55,1.05],[.75,.25,.7,.7,1.1],[.8,.6,.65,.75,1.1]]},{n:`vysoký jasan`,v:3,r:.17,b:.28,w:[[.45,0,.95,.75,1.15],[.55,.5,.95,.75,1.15,1],[.68,.25,.75,.8,1.2],[.78,.75,.6,.85,1.2]]},{n:`rozdvojený kmen`,v:1.3,r:.22,b:.34,w:[[.92,0,1.75,1.15,1.25,1],[.88,.5,1.6,1,1.2,1],[.7,.25,.9,.45,.9]]},{n:`štíhlý topol`,v:3.2,r:.16,b:.22,w:[[.3,0,.85,1.05,1.4],[.4,.4,.85,1.05,1.4],[.52,.75,.75,1.1,1.4],[.64,.2,.65,1.1,1.4],[.75,.6,.5,1.1,1.4]]},{n:`převislá bříza`,v:2.8,r:.14,b:.27,w:[[.5,.05,1.15,.6,-.75],[.62,.4,1.1,.6,-.75],[.74,.73,1,.65,-.7],[.88,.2,.8,.7,-.6],[.93,.6,.7,.7,-.6]]},{n:`nakloněný`,v:2.5,r:.19,naklon:.32,b:.32,w:[[.45,.5,1.2,.45,.85,1],[.6,.15,.95,.4,.8],[.72,.75,.85,.6,1],[.85,.4,.6,.8,1.1]]},{n:`nízká jabloň`,v:1.6,r:.2,b:.34,w:[[.5,0,1.15,.35,.55],[.6,.27,1.1,.4,.6,1],[.68,.53,1.15,.35,.6],[.78,.8,1,.55,.8]]},{n:`buk do vějíře`,v:1.6,r:.22,b:.3,w:[[.6,0,1.5,.75,1.1],[.7,.34,1.5,.8,1.15],[.78,.67,1.5,.8,1.15],[.9,.15,1.4,1.15,1.3]]},{n:`řídký s ulomeným vrškem`,v:2.1,r:.22,b:.38,w:[[.5,.1,1.3,.3,.8,1],[.68,.55,1.1,.4,.95],[.85,.85,.8,.6,1]]}],aO=[1,1,1];function oO(e,t){let n=C(t),r=[],i=[],a=new Z,o=new Z,s=new Z,c=new Z(0,1,0),l=(e,t,n,a)=>{r.push(...e,...t,...n);for(let e=0;e<3;e++)i.push(...a)},u=(e,t,r,i,u)=>{a.subVectors(t,e).normalize(),o.copy(c).addScaledVector(a,-a.y),o.lengthSq()<.001&&o.set(1,0,0),o.normalize(),s.crossVectors(a,o);let d=.88+n()*.24,f=[.27*d,.17*d,.115*d],p=(e,t,n)=>{let r=n/u*Math.PI*2,i=Math.cos(r)*t,a=Math.sin(r)*t;return[e.x+o.x*i+s.x*a,e.y+o.y*i+s.y*a,e.z+o.z*i+s.z*a]};for(let n=0;n<u;n++){let a=p(e,r,n),o=p(e,r,n+1),s=p(t,i,n+1),c=p(t,i,n);l(a,o,s,f),l(a,s,c,f),l(c,s,[t.x,t.y,t.z],f)}},d=(e,t)=>{let r=n()*6,i=t*.95,a=[[.7,-.22],[1,.12],[.68,.68]].map(([a,o])=>Array.from({length:7},(s,c)=>{let l=r+c/7*Math.PI*2,u=t*a*(.93+n()*.14);return[e.x+Math.cos(l)*u,e.y+o*i,e.z+Math.sin(l)*u]})),o=[e.x,e.y-.22*i,e.z],s=[e.x,e.y+i,e.z];for(let e=0;e<7;e++){let t=(e+1)%7;l(a[0][e],a[0][t],o,aO);for(let n of[0,1])l(a[n][t],a[n][e],a[n+1][e],aO),l(a[n][t],a[n+1][e],a[n+1][t],aO);l(a[2][t],a[2][e],s,aO)}},f=(e,t,n)=>new Z(Math.cos(e)*Math.cos(t),Math.sin(t),Math.sin(e)*Math.cos(t)).multiplyScalar(n),p=n()*6,m=(e.naklon??.05)*e.v,h=t=>new Z(Math.cos(p)*m*t*t,e.v*t,Math.sin(p)*m*t*t),g=h(0);g.y=-.35;let _=t=>e.r*.88*(1.1-t*.65);u(g,h(.5),_(0)*1.1,_(.5),6),u(h(.5),h(1),_(.5),_(1)*.8,6);let v=h(1).add(f(p,1.25,.42));u(h(1),v,_(1)*.8,.03,5),d(h(1).add(new Z(0,.05,0)),e.b*.62);for(let[t,r,i,a,o,s]of e.w){let c=i*1.35,l=h(t),m=p+Math.PI+r*Math.PI*2,g=Math.max(.065,_(t)*.62),v=l.clone().add(f(m,a,c*.52)),y=v.clone().add(f(m+.18,o,c*.52));u(l,v,g,g*.8,5),u(v,y,g*.8,g*.3,5);let b=(t,r,i,a)=>d(t.clone().lerp(r,i).add(new Z(0,g*.7,0)),e.b*a*(.9+n()*.25));if(b(l,v,.92,.66),n()<.4&&b(v,y,.62,.48),s||n()<.5){let e=v.clone().add(f(m-.95,(a+o)/2,c*.5));u(v,e,g*.66,g*.26,5),n()<.4&&b(v,e,.6,.46)}}let y=new Cp;return y.setAttribute(`position`,new lp(r,3)),y.setAttribute(`color`,new lp(i,3)),y.computeVertexNormals(),y.computeBoundingSphere(),y}var sO=null,cO=()=>sO??=iO.map((e,t)=>oO(e,101+t*17));function lO(e,t){let n=C(Math.imul(Math.round(e*10),73856093)^Math.imul(Math.round(t*10),19349663)^4099);return n(),{i:Math.floor(n()*iO.length)%iO.length,r:n()*7,h:.88+n()*.26,c:.85+n()*.3}}var uO={osobni:{n:`Osobní auto (výchozí)`,k:`hatchback`,va:0,lak:`#c23b2e`,spec:oi},kombi:{n:`Policejní kombi`,k:`combi`,va:3,lak:`#aab3b9`,spec:oi,policie:`kombi`},dodavka:{n:`Policejní dodávka`,k:`dodavka`,va:0,lak:`#aab3b9`,spec:si,policie:`dodavka`},jezisek:{n:`Ježíškův valník (prohozené ovládání)`,k:`jezisek`,va:0,lak:`#a82a22`,spec:ci}},dO=`tybor.vuz`,fO=new Q(`#ffffff`),pO={x:-950,z:54},mO=15,hO=[`#ffc23a`,`#ff3b2e`,`#35a8ff`,`#ffc23a`,`#3ddc5a`,`#ff5fb0`];function gO(e,t,n,r,i){if(pO.x<d.x0||pO.x>d.x1||pO.z<d.z0||pO.z>d.z1)return()=>{};let a=new _d,o=C(2412),s=[],c=[],l=[],u=(e,t,n,r)=>{c.push(...e,...t,...n);for(let e=0;e<3;e++)l.push(r.r,r.g,r.b)},f=()=>{let e=new Cp;return e.setAttribute(`position`,new lp(c.splice(0),3)),e.setAttribute(`color`,new lp(l.splice(0),3)),e.computeVertexNormals(),e},p=(e,t)=>{let n=new Em(e,t);n.castShadow=n.receiveShadow=!0,a.add(n)};for(let e=0;e<7;e++){let t=e/6,n=w(1.7,11.6,t),r=w(4.5,1.15,t),i=w(3.9,3.2,t),a=o()*7,c=Array.from({length:26},(e,t)=>{let i=a+t/26*Math.PI*2,s=t%2,c=r*(s?.78:w(.94,1.08,o()));return[Math.cos(i)*c,n+(s?.6:o()*.25),Math.sin(i)*c]});c.forEach((t,r)=>{let a=new Q(`#2c7a3c`).multiplyScalar(.85+o()*.3),l=c[(r+1)%c.length],d=(e,t)=>[e[0]*t,w(n+i,e[1],t),e[2]*t],f=.42+o()*.12,p=.72+o()*.12,m=o()<.6?fO:a;u([0,n+i,0],d(l,f),d(t,f),e===6?fO:a);for(let[e,n,r]of[[f,p,m],[p,1,a]])u(d(t,e),d(l,e),d(l,n),r),u(d(t,e),d(l,n),d(t,n),r);if(u([0,n+.7,0],t,c[(r+1)%c.length],a),r%2==0)s.push([t[0]*1.02,t[1]+.05,t[2]*1.02]);else if(e<6){let e=.5;s.push([t[0]*e*1.12,w(t[1],n+i,.5)+.12,t[2]*e*1.12])}})}p(f(),n);{let e=(e,t,n,r)=>{let i=new wh(e*.92,e,n-t,8).toNonIndexed().attributes.position,a=new Q(r);for(let e=0;e<i.count;e+=3){let r=[0,1,2].map(r=>[i.getX(e+r),i.getY(e+r)+(t+n)/2,i.getZ(e+r)]);u(r[0],r[1],r[2],a)}};e(1.5,-.6,.75,`#8a5a3a`),e(.4,.5,2.6,`#5a3a28`),p(f(),r)}let m=new dh(new u1(.2,0),new cm({color:new Q(1.6,1.6,1.6)}),s.length),h=new mu,g=new Q;s.forEach((e,t)=>{m.setMatrixAt(t,h.makeTranslation(...e)),m.setColorAt(t,g.set(hO[t%hO.length]))}),m.frustumCulled=!1,a.add(m);{let e=new Q(`#ffb81f`),t=new Q(`#e08a10`),n=15.75,r=e=>{let t=e/10*Math.PI*2+Math.PI/2,r=e%2?.5:1.25;return[Math.cos(t)*r,n+Math.sin(t)*r,0]};for(let i of[0,1])for(let a=0;a<10;a++){let o=e=>i?[e[2],e[1],e[0]]:e,s=a%2?e:t;u(o([0,n,.3]),o(r(a)),o(r(a+1)),s),u(o([0,n,-.3]),o(r(a+1)),o(r(a)),s)}let i=new Em(f(),new cm({vertexColors:!0,side:2,color:new Q(1.8,1.8,1.8)}));a.add(i)}{let e=[...s,[0,15.75,0]],t=new pv;t.setAttribute(`position`,new lp([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute(`o`,new rh(new Float32Array(e.flat()),3)),t.setAttribute(`k`,new rh(new Float32Array(e.flatMap((e,t)=>t<s.length?[...g.set(hO[t%hO.length]).toArray(),1.15]:[1,.62,.15,4.2])),4)),t.instanceCount=e.length;let n=new Em(t,new b1({uniforms:{uTime:i},transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`attribute vec3 o; attribute vec4 k; uniform float uTime; varying vec2 p; varying vec3 c; void main(){ p=position.xy; float f=fract(sin(dot(o,vec3(12.99,78.23,37.7)))*43758.5); c=k.rgb*(k.w>3.?1.:.55+.45*sin(uTime*(1.4+f*1.8)+f*40.)); vec4 v=modelViewMatrix*vec4(o,1.); v.xy+=p*k.w; v.z+=.5; gl_Position=projectionMatrix*v; }`,fragmentShader:`varying vec2 p; varying vec3 c; void main(){ float a=max(0.,1.-length(p)); gl_FragColor=vec4(c*a*a*.85,1.); }`}));n.frustumCulled=!1,n.renderOrder=9,a.add(n)}a.visible=!1,e.add(a);let _=null;return(e,n)=>{let r=e&&n(pO.x,pO.z);if(r!==!!_){if(r){let e=Y(pO.x,pO.z);a.position.set(pO.x,e,pO.z),_=[{a:[pO.x,pO.z],b:[pO.x,pO.z],r:1.6,y0:e-2,y1:e+mO}],t.add(_)}else t.remove(_),_=null;a.visible=r}}}function _O(e){let t=[],n=[],r=new Q;for(let[i,a,o,s,c,l,u,d=1]of e){let e=new Ch(s,c,l).toNonIndexed().attributes.position;r.set(u);for(let s=0;s<e.count;s++){let l=e.getY(s)>0?d:1;t.push(i+e.getX(s)*l,a+c/2+e.getY(s),o+e.getZ(s)*l),n.push(r.r,r.g,r.b)}}let i=new Cp;return i.setAttribute(`position`,new lp(t,3)),i.setAttribute(`color`,new lp(n,3)),i.computeVertexNormals(),i}var vO=`#d9822b`,yO=`#2f3a4a`,bO=`#2a2320`,xO=`#d9a988`,SO=`#4a3426`;function CO(e,t){let n=new _d,r=new _d,i=(e,n=0,i=0)=>{let a=new Em(e,t);return a.castShadow=a.receiveShadow=!0,a.position.set(n,i,0),r.add(a),a};i(_O([[0,.82,0,.48,.62,.29,vO,.88],[0,1.44,0,.13,.06,.13,xO],[0,1.49,.01,.24,.24,.25,xO,.94],[0,1.66,-.01,.28,.12,.29,SO,.8],[0,1.53,-.11,.27,.16,.08,SO]]));let a=()=>_O([[0,-.8,0,.18,.84,.22,yO,1.08],[0,-.84,.04,.19,.11,.31,bO]]),o=()=>_O([[0,-.52,0,.13,.55,.16,vO,1.05],[0,-.63,0,.11,.12,.12,xO]]),s=[i(a(),-.12,.84),i(a(),.12,.84)],c=[i(o(),-.31,1.4),i(o(),.31,1.4)];n.scale.setScalar(1.1),n.rotation.order=`YXZ`,n.add(r),n.visible=!1,e.add(n);let l=0;return(e,t)=>{if(n.visible=!!e,!e){l=0;return}let i=e.speed,a=+(e.lezi>.5);l+=(a-l)*(1-Math.exp(-t*(a?14:7)));let o=Math.min(1,Math.max(0,(i-2.4)/2.6)),u=e.lezi>0?0:Math.min(1,i/1.6)*(.5+o*.4),d=Math.sin(e.faze*Math.PI/(.78+o*.85));s.forEach((e,t)=>e.rotation.x=(t?1:-1)*d*u),c.forEach((e,t)=>{e.rotation.x=(t?-1:1)*d*u*.9-o*.3,e.rotation.z=(t?1:-1)*(.05+l*.7)}),r.position.y=Math.abs(d)*-.05*u*1.5,r.rotation.x=o*.14*(1-l),n.position.set(e.x,e.y+.02+l*.17,e.z),n.rotation.set(-l*Math.PI*.49,e.yaw,0)}}var wO=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]},TO=(e,t)=>{let n=new Q(e);return n.multiplyScalar(t),`#`+n.getHexString()};function EO(e,t,n=!0){let r=new yh(e);return r.colorSpace=pc,n&&(r.wrapS=r.wrapT=_a),t?(r.magFilter=ba,r.minFilter=xa):r.anisotropy=8,r}function ek(e,t,n,r=1){let[i,a]=wO(128,128),o=C(n);a.fillStyle=e,a.fillRect(0,0,128,128);let s=(t,n=1,r=1)=>{a.fillStyle=TO(e,t),a.fillRect(o()*128|0,o()*128|0,n,r)};if(t===`grass`){for(let e=0;e<260*r;e++)s(o()<.5?.78/r:1.22*r,1,2+o()*2);for(let e=0;e<26;e++)s(.68,3,2)}if(t===`asphalt`){for(let e=0;e<420;e++)s(w(.86,1.16,o()));for(let t=0;t<5;t++){let t=o()*128,n=o()*128;a.fillStyle=TO(e,.72);for(let e=0;e<16;e++)a.fillRect(t|0,n|0,1,1),t+=o()*3-1,n+=o()*2-.4}}if(t===`slab`)for(let t=0;t<128;t+=8)for(let n=0;n<128;n+=16){let r=t/8%2?8:0;a.fillStyle=TO(e,w(.88,1.1,o())),a.fillRect(n+r,t,15,7),a.fillRect(n+r-128,t,15,7),a.fillStyle=TO(e,.66),a.fillRect(n,t+7,16,1),a.fillRect((n+r+15)%128,t,1,7)}if(t===`gravel`)for(let e=0;e<1500;e++)s(w(.7,1.3,o()),1+o()*2|0,1);if(t===`yard`){for(let e=0;e<300;e++)s(w(.88,1.12,o()),2,1);for(let e=0;e<9;e++)s(.84,8+o()*18,5+o()*10);a.fillStyle=TO(e,.8),a.fillRect(0,0,128,1),a.fillRect(0,0,1,128)}return i}var tk=(e,t,n=!1)=>{e.beginPath(),t.forEach((t,n)=>n?e.lineTo(t[0],t[1]):e.moveTo(t[0],t[1])),n&&e.closePath()};function nk(e,t){let[,n]=wO(1,1),r=(e,r,i)=>{let a=n.createPattern(ek(e,r,i,t?1.35:1),`repeat`);return a.setTransform(new DOMMatrix().scale(1/6)),a},i={grass:r(e.grass,`grass`,1),meadow:r(e.meadow,`grass`,2),forest:r(e.forest,`grass`,3),asphalt:r(e.asphalt,`asphalt`,4),slab:r(e.slab,`slab`,5),yard:r(e.yard,`yard`,6),gravel:r(e.gravel,`gravel`,7),zone:r(e.zone,`asphalt`,8)},a=[`residential`,`military`,`quarry`,`meadow`,`grassland`,`grass`,`forest`,`wood`,`scrub`,`shrubbery`,`scree`,`sand`,...wt,`deska`],o=[...u.areas].sort((e,t)=>a.indexOf(e.k)-a.indexOf(t.k)),s=[...wt,`military`,`quarry`,`scree`,`sand`,`deska`],c=[`residential`,`meadow`,`grassland`,`grass`,`forest`,`wood`,`scrub`,`shrubbery`],l=(e,t)=>e.map(e=>({v:e,q:M(e.p,t)})),d=l(o,1),f=pn.map(e=>({v:e,q:M([e.p],e.l+14)})),p=l(u.roads,9),m=cn.map(e=>({v:e,q:M(e.p,9)})),h=l(u.rails.filter(e=>!e.b),5),g=new Map(u.roads.map((e,t)=>[e,t])),_=new k(24,14);for(let e of u.rails)if(!e.b)for(let t of j(e.p))_.add(t.a,t.b,{...t,r:e.p});return function*(n,r,a){let o=n-1,l=r-1,u=a+2,[v,y]=wO(u*6,u*6),b=e=>e.filter(({q:e})=>e[2]>o&&e[0]<o+u&&e[3]>l&&e[1]<l+u).map(e=>e.v),x=b(d),S=b(p),T=b(h);y.setTransform(6,0,0,6,-o*6,-l*6),y.lineJoin=`round`,y.lineCap=`round`,y.fillStyle=i.grass,y.fillRect(o,l,u,u);let O=!1,k=null;if(!t){let t=Math.floor(o/9)-1,n=Math.floor(l/9)-1,r=Math.ceil(u/9)+4,i=r,a=e=>(t+e%r)*73856093^(n+(e/r|0))*19349663,s=Array.from({length:r*i},(e,i)=>{let o=C(a(i));return[(t+i%r+.5+(o()-.5)*.75)*9,(n+(i/r|0)+.5+(o()-.5)*.75)*9]}),d=C(1),f=(t,n,r)=>{let i=(t[0]+n[0]+r[0])/3,a=(t[1]+n[1]+r[1])/3;if(O&&(![1,2,3].includes(en(i,a))||x.some(e=>e.k===`deska`&&E(e.p,i,a))))return;let o=[``,`grass`,`meadow`,`forest`,an(i,a)?`yard`:`grass`][en(i,a)];if(!o)for(let e of x)c.includes(e.k)&&E(e.p,i,a)&&(o=e.k);tk(y,[t,n,r],!0),y.fillStyle=y.strokeStyle=TO(o===`yard`?e.yard:[`forest`,`wood`,`scrub`,`shrubbery`].includes(o)?e.forest:[`meadow`,`grassland`].includes(o)?e.meadow:e.grass,w(.76,1.2,d())),y.lineWidth=.25,y.fill(),y.stroke()},p=function*(){for(let e=0;e+1<i;e++){e%3==2&&(yield);for(let t=0;t+1<r;t++){d=C(a(e*r+t)^41);let n=s[e*r+t],i=s[e*r+t+1],o=s[(e+1)*r+t],c=s[(e+1)*r+t+1];d()<.5?(f(n,i,o),f(i,c,o)):(f(n,i,c),f(n,c,o))}}};yield*p(),k=function*(){O=!0;let e=x.filter(e=>wt.includes(e.k));if(e.length){y.save(),y.beginPath();for(let t of e)t.p.forEach((e,t)=>t?y.lineTo(e[0],e[1]):y.moveTo(e[0],e[1])),y.closePath();y.clip(),yield*p(),y.restore()}}}yield;for(let e of x)if(t||s.includes(e.k)){if(tk(y,e.p,!0),e.k===`deska`){y.fillStyle=`#d6c6a6`,y.fill(),y.strokeStyle=`#b3a383`,y.lineWidth=.12,y.save(),y.clip();let t=M(e.p);y.beginPath();for(let e=Math.ceil(t[0]/6)*6;e<t[2];e+=6)y.moveTo(e,t[1]),y.lineTo(e,t[3]);for(let e=Math.ceil(t[1]/6)*6;e<t[3];e+=6)y.moveTo(t[0],e),y.lineTo(t[2],e);y.stroke();{let e=C(Math.round(t[0]*7+t[1]));for(let n=0;n<(t[2]-t[0])*(t[3]-t[1])/160;n++){y.fillStyle=[`#c2b08c`,`#e2d5b8`,`#a9b070`,`#b9a68a`][e()*4|0];let n=w(t[0],t[2],e()),r=w(t[1],t[3],e()),i=.8+e()*2.6;y.beginPath();for(let t=0;t<6;t++)y.lineTo(n+Math.cos(t*1.05)*i*(.6+e()*.6),r+Math.sin(t*1.05)*i*(.6+e()*.6));y.fill()}}y.restore()}else wt.includes(e.k)&&e.k!==`railway`?(y.fillStyle=i.zone,y.fill()):(y.fillStyle=e.k===`military`?i.yard:e.k===`residential`?i.grass:[`railway`,`quarry`,`scree`,`sand`].includes(e.k)?i.gravel:[`forest`,`wood`,`scrub`,`shrubbery`].includes(e.k)?i.forest:e.k===`grass`?i.grass:i.meadow,y.fill())}k&&(yield*k()),y.strokeStyle=y.fillStyle=i.yard,y.lineWidth=7;for(let e of yt(o-5,l-5,o+u+5,l+u+5))y.strokeStyle=y.fillStyle=Tt((e.p[0][0]+e.p[e.p.length>>1][0])/2,(e.p[0][1]+e.p[e.p.length>>1][1])/2)?i.zone:i.yard,tk(y,e.p,!0),y.fill(),y.stroke();yield,y.strokeStyle=t?i.slab:`#dcc9a2`,y.lineWidth=t?5:4;for(let e of I)for(let t of e)Math.max(t.a[0],t.b[0])<o-4||Math.min(t.a[0],t.b[0])>o+u+4||(tk(y,[t.a,t.b]),y.stroke());let A=(e,t,n,r)=>{tk(y,e),y.lineWidth=t,y.strokeStyle=n,y.setLineDash(r??[]),y.stroke(),y.setLineDash([])};for(let e of T)A(e.p,4.4,i.gravel);for(let e of T)for(let{a:t,b:n}of j(e.p)){let r=(t[0]+n[0])/2,a=(t[1]+n[1])/2;new Set(_.near(r,a).filter(t=>t.r!==e.p&&D(r,a,t.a,t.b)[0]<13).map(e=>e.r)).size>=3&&A([t,n],12,i.gravel)}if(ex)for(let e of T)for(let{a:t,b:n}of j(e.p)){let r=(t[0]+n[0])/2,a=(t[1]+n[1])/2;for(let o of _.near(r,a)){if(o.r===e.p)continue;let[s,c]=D(r,a,o.a,o.b);if(s<3.6||s>6.6)continue;let l=(w(o.a[0],o.b[0],c)-r)/2,u=(w(o.a[1],o.b[1],c)-a)/2;A([[t[0]+l,t[1]+u],[n[0]+l,n[1]+u]],s-3.4,i.gravel)}}yield;let N=S.filter(e=>!e.b&&!e.tn),P=e=>V.includes(e)||e===`residential`||e===`unclassified`;for(let e of N)[`track`,`cycleway`].includes(e.k)&&A(e.p,H(e),e.k===`track`?i.gravel:i.slab);let F=b(m);for(let{r:e,p:t}of F)P(e.k)||A(t,H(e),e.k===`path`?i.gravel:i.slab);for(let e of N)P(e.k)&&A(e.p,H(e)+1.2,i.gravel);y.lineCap=`butt`;for(let{r:e,p:t}of F)P(e.k)&&A(t,H(e)+4,i.slab);for(let{r:t,p:n}of F)P(t.k)&&A(n,H(t)+.5,TO(e.slab,1.18));y.lineCap=`round`;for(let e of T)A(e.p,4.4,i.gravel);for(let e of N)(e.k===`service`||P(e.k))&&A(e.p,H(e),i.asphalt);for(let t of N)V.includes(t.k)&&H(t)>5&&(y.lineCap=`butt`,A(t.p,.2,e.line,[3,4]),y.lineCap=`round`);y.lineCap=`butt`;for(let t of hn)if(!(t.box[0]>o+u+1||t.box[2]<o-1||t.box[1]>l+u+1||t.box[3]<l-1))for(let n of[-.2,.2])A(t.p.map((e,r)=>{let i=t.p[Math.max(0,r-1)],a=t.p[Math.min(t.p.length-1,r+1)],o=Math.hypot(a[0]-i[0],a[1]-i[1])||1;return[e[0]-(a[1]-i[1])/o*n,e[1]+(a[0]-i[0])/o*n]}),.16,e.line);y.lineCap=`round`,yield;for(let t of N)if(P(t.k)){for(let n=0,r=C(g.get(t)*977+9);n+1<t.p.length;n++)if(r()<.6){let i=r(),a=w(t.p[n][0],t.p[n+1][0],i),o=w(t.p[n][1],t.p[n+1][1],i);y.fillStyle=TO(e.asphalt,r()<.5?.7:.85),r()<.5?y.fillRect(a,o,1.5+r()*2,1+r()):(y.beginPath(),y.arc(a+1,o,.4,0,7),y.fill())}}if(y.lineCap=`butt`,!ex)for(let t of T)A(t.p,2.5,TO(e.gravel,.5),[.35,.45]);yield;for(let t of b(f)){let[n,r]=t.d,i=H(t.r),a=(e,i)=>[t.p[0]+n*e-r*i,t.p[1]+r*e+n*i],o=(e,t,n,r,i)=>{tk(y,[a(e,n),a(t,n),a(t,r),a(e,r)],!0),y.fillStyle=i,y.fill()};o(-t.l,t.l,-i/2-.4,i/2+.4,TO(e.slab,.78));for(let n=-i/2;n<i/2;n+=1.5)o(-t.l,t.l,n-.04,n+.04,TO(e.slab,.55));let s=t.l+2.4;t.r.o||o(s,s+.5,-i/2+.2,-.15,e.line),o(-s-.5,-s,t.r.o?-i/2+.2:.15,i/2-.2,e.line)}if(!ex)for(let e of T)for(let t of[-.75,.75])A(e.p.map((n,r)=>{let i=e.p[Math.max(0,r-1)],a=e.p[Math.min(e.p.length-1,r+1)],o=Math.hypot(a[0]-i[0],a[1]-i[1])||1;return[n[0]-(a[1]-i[1])/o*t,n[1]+(a[0]-i[0])/o*t]}),.2,`#a9a4a0`);return EO(v,t,!1)}}function rk(){let e=u.roads.filter(e=>!e.b&&!e.tn),t=e=>V.includes(e)||e===`residential`||e===`unclassified`,n=Math.min(2,8192/f),[r,i]=wO(f*n,p*n);i.fillStyle=`#000`,i.fillRect(0,0,r.width,r.height),i.setTransform(n,0,0,n,-d.x0*n,-d.z0*n),i.lineJoin=i.lineCap=`round`;for(let n of e)(t(n.k)||n.k===`service`)&&(tk(i,n.p),i.lineWidth=H(n),i.strokeStyle=`#fff`,i.stroke());return EO(r,!1,!1)}function ik(e,t,n){let r=t?24:48,i=r/24,[a,o]=wO(r*8,r*8),[s,c]=wO(r*8,r*8),l=C(e===`house`?3:4);o.fillStyle=`#e9e4da`,o.fillRect(0,0,a.width,a.height),c.fillStyle=`#000`,c.fillRect(0,0,a.width,a.height);for(let e=0;e<1400;e++)o.fillStyle=l()<.5?`#ddd6ca`:`#f3efe6`,o.fillRect((l()*r*8/i|0)*i,(l()*r*8/i|0)*i,i*(1+l()*3|0),i);for(let t=0;t<8;t++)for(let a=0;a<8;a++){let s=a*r,u=t*r,d=(e,t,n,r,a,c=o)=>{c.fillStyle=a,c.fillRect(s+e*i,u+t*i,n*i,r*i)},f=l()<n,p=[`#ffb14a`,`#ffc871`,`#ff9a3c`,`#ffd89a`,`#9fd8ff`][l()*4.3|0];if(e===`house`)d(0,23,24,1,`#bdb4a6`),d(6,4,12,1,`#fffaf0`),d(6,5,12,14,`#f8f3e8`),d(7,6,10,12,`#2c3a4a`),d(7,6,10,3,`#46596c`),d(8,7,2,6,`#7d97ab`),d(11,6,2,12,`#f1ebdf`),d(7,10,10,1,`#f1ebdf`),d(5,19,14,1,`#fffaf0`),d(5,20,14,1,`#a49a8b`),f&&(d(7,6,10,12,p,c),d(11,6,2,12,`#3a200a`,c),d(7,10,10,1,`#3a200a`,c),l()<.5&&d(7,6,3,12,`#8a4a1c`,c));else{d(0,22,24,2,`#b5ada0`),d(0,0,1,24,`#c9c1b4`),d(3,6,18,9,`#33424d`);for(let e=0;e<6;e++)d(3+e*3,6,1,9,`#8d959a`);if(d(3,10,18,1,`#8d959a`),d(3,15,18,1,`#8c8275`),f){d(3,6,18,9,p,c);for(let e=0;e<6;e++)d(3+e*3,6,1,9,`#30200c`,c)}}}return{map:EO(a,t),emis:EO(s,t)}}function ak(){let[e,t]=wO(256,256),[n,r]=wO(256,256),i=C(8),a=t.createImageData(256,256),o=r.createImageData(256,256),s=Array.from({length:64},()=>.8+i()*.24);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=t%32/32,r=e%32/32,i=s[(e/32|0)*8+(t/32|0)],c=Math.sin(n*Math.PI)**.7,l=c*.62+r*.38-(r>.93?.5:0),u=i*(.5+.5*c)*(r<.1?.55:1),d=(e*256+t)*4;a.data[d]=255*Math.min(1,u*1.05),a.data[d+1]=252*Math.min(1,u*1.02),a.data[d+2]=246*Math.min(1,u),a.data[d+3]=o.data[d+3]=255,o.data[d]=o.data[d+1]=o.data[d+2]=255*Math.max(0,l)}t.putImageData(a,0,0),r.putImageData(o,0,0);let c=EO(n,!1);return c.colorSpace=``,{map:EO(e,!1),bump:c}}function ok(e,t){let[n,r]=wO(64,64),i=C(8);if(r.fillStyle=`#e4e0da`,r.fillRect(0,0,64,64),e===`tile`)for(let e=0;e<64;e+=4)for(let t=0;t<64;t+=4){let n=205+(i()*50|0);r.fillStyle=`rgb(${n},${n},${n})`,r.fillRect(t,e,4,3),r.fillStyle=`#8b8580`,r.fillRect(t,e+3,4,1),r.fillStyle=`#aaa49e`,r.fillRect(t+(e/4%2?2:0),e,1,3)}else{for(let e=0;e<300;e++){let e=190+(i()*60|0);r.fillStyle=`rgb(${e},${e},${e})`,r.fillRect(i()*64|0,i()*64|0,1+(i()*3|0),1)}r.fillStyle=`#a7a29c`,r.fillRect(0,0,64,1),r.fillRect(31,0,1,64)}return EO(n,t)}function sk(e,t,n){let r=n?192:48,[i,a]=wO(r,64);a.fillStyle=a.createPattern(ek(e.asphalt,`asphalt`,4),`repeat`),a.fillRect(0,0,r,64);let o=(e,t,n,r=0,i=64)=>{a.fillStyle=n,a.fillRect(e,r,t,i)},s=TO(e.slab,1.05),c=TO(e.slab,.7);if(n){o(0,5,s),o(187,5,s),o(69,54,a.createPattern(ek(e.slab,`slab`,5),`repeat`)),o(69,2,c),o(121,2,c);for(let t of[66,125])o(t,1,e.line);for(let t of[36,155])o(t,2,e.line,0,28)}else o(0,3,s),o(45,3,s),o(5,1,e.line),o(42,1,e.line);return EO(i,t)}var ck=new Q,lk=200,uk=class e{p=[];uv=[];c=[];tri(e,t,n,r,i=[0,0],a=[0,0],o=[0,0]){ck.set(r),this.p.push(...e,...t,...n),this.uv.push(...i,...a,...o);for(let e=0;e<3;e++)this.c.push(ck.r,ck.g,ck.b)}quad(e,t,n,r,i,a=[[0,0],[1,0],[1,1],[0,1]]){this.tri(e,t,n,i,a[0],a[1],a[2]),this.tri(e,n,r,i,a[0],a[2],a[3])}quad4(e,t,n,r,i){this.quad(e,t,n,r,i)}box(e,t,n,r,i,a,o,s=0,c=1,l=c){let u=Math.sin(s),d=Math.cos(s),f=(o,s,f)=>{let p=o*r/2*(s?c:1),m=f*a/2*(s?l:1);return[e+p*d+m*u,t+s*i,n-p*u+m*d]};this.quad(f(-1,0,1),f(1,0,1),f(1,1,1),f(-1,1,1),o),this.quad(f(1,0,-1),f(-1,0,-1),f(-1,1,-1),f(1,1,-1),o),this.quad(f(1,0,1),f(1,0,-1),f(1,1,-1),f(1,1,1),o),this.quad(f(-1,0,-1),f(-1,0,1),f(-1,1,1),f(-1,1,-1),o),this.quad(f(-1,1,1),f(1,1,1),f(1,1,-1),f(-1,1,-1),o)}*split(){let t=new Map;for(let n=0;n<this.p.length;n+=9){n%9e3==8991&&(yield);let r=this.p,i=dk((r[n]+r[n+3]+r[n+6])/3,(r[n+2]+r[n+5]+r[n+8])/3),a=t.get(i);a||t.set(i,a=new e);for(let e=0;e<9;e++)a.p.push(r[n+e]),a.c.push(this.c[n+e]);for(let e=0,t=n/9*6;e<6;e++)a.uv.push(this.uv[t+e])}return this.p=this.c=this.uv=[],t}geo(){let e=new Cp;return e.setAttribute(`position`,new lp(this.p,3)),e.setAttribute(`uv`,new lp(this.uv,2)),e.setAttribute(`color`,new lp(this.c,3)),e.computeVertexNormals(),e}},dk=(e,t)=>Math.floor((e-d.x0)/lk)+`,`+Math.floor((t-d.z0)/lk),fk=e=>{let t=0;return e.forEach((n,r)=>{let i=e[(r+1)%e.length];t+=n[0]*i[1]-i[0]*n[1]}),t/2};function pk(e){let t={a:1e9,cx:0,cz:0,w:0,d:0,r:0};return e.forEach((n,r)=>{let i=e[(r+1)%e.length],a=Math.atan2(i[1]-n[1],i[0]-n[0]),o=Math.cos(a),s=Math.sin(a),c=1e9,l=-1e9,u=1e9,d=-1e9;for(let[t,n]of e){let e=t*o+n*s,r=-t*s+n*o;c=Math.min(c,e),l=Math.max(l,e),u=Math.min(u,r),d=Math.max(d,r)}let f=(l-c)*(d-u);if(f<t.a){let e=(c+l)/2,n=(u+d)/2;t={a:f,cx:e*o-n*s,cz:e*s+n*o,w:l-c,d:d-u,r:a}}}),t.d>t.w&&([t.w,t.d]=[t.d,t.w],t.r+=Math.PI/2),t}function mk(e,t,n,r){let i=new Td,a=new tS(r),o=[],s=new ai,c=C(21),l=[],m=[],h=(e,t,n,r,i=4)=>l.push({a:[e,t],b:[e,t],r:n,y0:r-2.5,y1:r+i}),_=(e,t,n=.05,r=-99,i=999,a=!1)=>l.push({a:e,b:t,r:n,y0:r,y1:i,auta:a}),v=(e,t=`obj`)=>a.patch(new S1({roughness:n?1:.62,envMapIntensity:.35,...e}),t),y=new Map,b,S=e=>{let t=b.cells.get(e);return t||(t=new _d,t.matrixAutoUpdate=!1,b.cells.set(e,t)),t},D=(e,t,n=!0)=>{let r=new Em(e,t);return r.castShadow=n,r.receiveShadow=!0,b.own.push(e),r};function*O(e,t,n=!0,r=0){for(let[i,a]of yield*e.split()){let e=D(a.geo(),t,n);e.matrixAutoUpdate=!1,e.layers.set(r),S(i).add(e),yield}}let k=r?E9:.01,[A,j]=wO(f*k,p*k);j.fillStyle=`#000`,j.fillRect(0,0,A.width,A.height),j.setTransform(k,0,0,k,-d.x0*k,-d.z0*k);let M=e=>{if(!r)return;let t=Math.min(255,Math.round(e/25*255));j.fillStyle=`rgb(${t},${t},${t})`},N=(e,t,n,i,a,o)=>{r&&(M(o),j.save(),j.translate(e,t),j.rotate(a),j.fillRect(-n/2,-i/2,n,i),j.restore())};r&&(a.u.wetT.value=rk());let P=nk(t,n),F=lk/J,ee=new Map,te=[];for(let e=0;e<F;e++)for(let t=0;t<F;t++){let n=e*(F+1)+t,r=n+1,i=n+F+1,a=i+1;te.push(n,i,r,i,a,r)}let L=function*(e,t){let n=F+1,r=new Float32Array(n*n*3),i=new Float32Array(n*n*3),a=new Float32Array(n*n*2),o=new Z,s=ct(e,t).h,c=[ct(e-1,t)?.h,ct(e+1,t)?.h,ct(e,t-1)?.h,ct(e,t+1)?.h],l=(n,r)=>{let i=n-e*80,a=r-t*80,o=s;return i<0?c[0]?(o=c[0],i+=80):i=0:i>80&&(c[1]?(o=c[1],i-=80):i=80),a<0?c[2]?(o=c[2],a+=80):a=0:a>80&&(c[3]?(o=c[3],a-=80):a=80),o[a*81+i]};for(let s=0;s<n;s++)for(let c=0;c<n;c++){let u=s*n+c,f=e*F+c,p=t*F+s;r.set([d.x0+f*J,l(f,p),d.z0+p*J],u*3),o.set(l(f-1,p)-l(f+1,p),J*2,l(f,p-1)-l(f,p+1)).normalize(),i.set([o.x,o.y,o.z],u*3),a.set([(c*J+1)/(lk+2),1-(s*J+1)/(lk+2)],u*2)}let u=new Cp;u.setAttribute(`position`,new op(r,3)),u.setAttribute(`normal`,new op(i,3)),u.setAttribute(`uv`,new op(a,2)),u.setIndex(te),yield;let f=yield*P(d.x0+e*lk,d.z0+t*lk,lk),p=new Em(u,v({map:f,roughness:.95,emissiveMap:nx(d.x0+e*lk,d.z0+t*lk,lk,f)},`ground`));return p.castShadow=p.receiveShadow=!0,p.renderOrder=5,{o:p,t:f}},R=!0,z=null,re=()=>{R=!0},ie=(e,t,n)=>{let r=(n,r)=>Math.hypot(Math.max(0,d.x0+n*lk-e,e-d.x0-(n+1)*lk),Math.max(0,d.z0+r*lk-t,t-d.z0-(r+1)*lk)),o=e=>e.split(`,`).map(Number);for(let e of y.values())for(let[t,a]of e.cells){let e=r(...o(t))<n;e!==!!a.parent&&(e?i.add(a):i.remove(a))}for(let[e,t]of ee)r(...o(e))>n+260&&(i.remove(t.o),t.o.geometry.dispose(),t.t.dispose(),t.o.material.dispose(),ee.delete(e));let s=R?0:150,c=n+s,l=[];for(let i=Math.max(0,Math.floor((t-c-d.z0)/lk));i<=Math.min(Math.ceil(p/lk)-1,Math.floor((t+c-d.z0)/lk));i++)for(let t=Math.max(0,Math.floor((e-c-d.x0)/lk));t<=Math.min(Math.ceil(f/lk)-1,Math.floor((e+c-d.x0)/lk));t++){let e=r(t,i);e<n+s&&!ee.has(t+`,`+i)&&ct(t,i)&&l.push([e,t,i])}l.sort((e,t)=>e[0]-t[0]);let u=performance.now();for(let[e,t,n]of l){let r=t+`,`+n,a=R||e<60;if(!a&&performance.now()-u>2)break;if(z?.k!==r){if(z&&!a&&l.some(e=>e[1]+`,`+e[2]===z.k))continue;z={k:r,it:L(t,n)}}for(;;){let e=z.it.next();if(e.done){ee.set(r,e.value),i.add(e.value.o),z=null;break}if(!a&&performance.now()-u>2)break}}R=!1,a.follow(e,t);{let n=Math.max(d.x0-200,e-1500),r=Math.min(d.x1+200,e+1500),i=Math.max(d.z0-200,t-1500),a=Math.min(d.z1+200,t+1500);ae.scale.set(r-n,1,a-i),ae.position.set((n+r)/2,0,(i+a)/2)}},ae=new Em(new d1(1,1).rotateX(-Math.PI/2),v({color:n?`#17435a`:`#12609c`,roughness:n?.25:.12},`water`));ae.receiveShadow=!0,ae.renderOrder=6,i.add(ae);let V=ik(`house`,n,r?.42:0),oe=ik(`plant`,n,r?.16:0),se=e=>v({map:e.map,vertexColors:!0,emissive:r?`#ffffff`:`#000000`,emissiveMap:e.emis,emissiveIntensity:1.5},`wall`),ce=e=>v({map:sk(t,n,e),roughness:.9},`deck`),le=n?null:ak(),U={walls:se(V),plant:se(oe),tiles:le?v({map:le.map,bumpMap:le.bump,bumpScale:5,vertexColors:!0,roughness:.5},`tile`):v({map:ok(`tile`,n),vertexColors:!0}),plain:v({vertexColors:!0}),flat:v({map:ok(`flat`,n),vertexColors:!0}),two:v({vertexColors:!0,side:2}),wide:ce(!0),ramp:ce(!1),glow:new cm({vertexColors:!0,color:new Q(3.2,3.2,3.2)})},ue=[],de=new Q(`#ff9238`),fe=new Q(`#a9d4ff`),pe=new mu,W=new vl,G=new Z(0,1,0),me=new gd,ge=(e,t,n,r=!0)=>{let a=new dh(e,n,Math.max(1,t));return a.count=t,a.castShadow=r,a.receiveShadow=!0,a.frustumCulled=!1,i.add(a),a},K=()=>{let e=new uk,t=C(4);for(let[r,i,a,o]of[[0,1.75,0,1],[.55,1.35,.25,.68],[-.5,1.4,.35,.7],[.05,1.35,-.6,.66],[.1,2.35,.1,.62]]){let s=new l1(o,!n&&o===1?2:1).attributes.position,c=new Map,l=e=>{let n=[s.getX(e),s.getY(e),s.getZ(e)].map(e=>e.toFixed(3)).join();c.has(n)||c.set(n,.86+t()*.28);let o=c.get(n);return[r+s.getX(e)*o,i+s.getY(e)*o,a+s.getZ(e)*o]};for(let t=0;t<s.count;t+=3){let n=l(t),r=Math.min(1,.5+(n[1]-.7)*.28);e.tri(n,l(t+1),l(t+2),new Q(r,r,r))}}return e.geo()},_e=new Z,ve=new Z,ye=(e,t,n,r=()=>{})=>{let i=e.attributes.position,a=new Z,o=C(n),s=new Map;for(let e=0;e<i.count;e++){a.fromBufferAttribute(i,e);let n=`${a.x.toFixed(2)},${a.y.toFixed(2)},${a.z.toFixed(2)}`;s.has(n)||s.set(n,1-t+o()*t*2),a.multiplyScalar(s.get(n)),r(a),i.setXYZ(e,a.x,a.y,a.z)}return e.computeVertexNormals(),e},be=(e,t,n,r)=>{let i=e.attributes.position,a=new Float32Array(i.count*3),o=C(r);for(let e=0;e<i.count;e+=3){let r=w(.74,1.12,T(t,n,(i.getY(e)+i.getY(e+1)+i.getY(e+2))/3))*w(.93,1.07,o());a.fill(r,e*3,e*3+9)}return e.setAttribute(`color`,new op(a,3)),e},xe=e=>{let t=new uk,n=C(e);for(let[e,r,i]of[[.62,1.75,1.14],[1.25,2.3,.92],[1.85,2.85,.7],[2.4,3.5,.47]]){let a=n()*7,o=Array.from({length:16},(t,r)=>{let o=a+r/16*Math.PI*2,s=r%2,c=i*(s?.8:w(.94,1.1,n()));return[Math.cos(o)*c,e+(s?.17:n()*.1),Math.sin(o)*c]}),s=[(n()-.5)*.08,r,(n()-.5)*.08];o.forEach((e,n)=>t.tri(s,o[(n+1)%o.length],e,`#fff`))}return be(t.geo(),.7,3.1,e)},Se=e=>be(ye(new l1(1,1),.13,e,e=>{let t=e.y>0?1-e.y*.22:1;e.set(e.x*t*.86,e.y*1.3+2.05,e.z*t*.86)}),.8,3.1,e),Ce=e=>{let t=[],n=C(e);[[0,1.75,0,.95],[.62,1.5,.22,.66],[-.5,1.45,.42,.68],[-.12,1.5,-.62,.62]].forEach(([n,r,i,a],o)=>{let s=ye(new l1(a,1),.1,e*9+o,e=>e.set(e.x+n,e.y*.74+r,e.z+i));t.push(...s.attributes.position.array)}),n();let r=new Cp;return r.setAttribute(`position`,new lp(t,3)),r.computeVertexNormals(),be(r,.9,2.3,e)},we=e=>be(ye(new l1(1,1),.17,e),-.6,.9,e),Te=e=>{let t=e=>Math.max(-.74,Math.min(.74,e*1.2));return be(ye(new l1(1,1),.12,e,e=>e.set(t(e.x),t(e.y),t(e.z))),-.6,.7,e)},Ee=[xe(3),xe(8),...ex?[rx(5,17,.62,.95,2,.5),rx(11,19,.7,1.05,2.1,.46),rx(2,20,.92,.62,1.7,.5),rx(7,18,.88,.7,1.75,.52)]:[Se(5),Se(11),Ce(2),Ce(7)]],et=ex?rx(4,9,.6,.45,.1,.5):we(5),tt=we(6),nt=new l1(1,0),rt=[Te(12),Te(19),Te(23),Te(27),Te(31)],it=new wh(.1,.17,1.6,5).toNonIndexed();it.translate(0,.6,0),it.computeVertexNormals();let at=v({roughness:.95,vertexColors:!0},`leaf`),ot=v({roughness:.9}),st=v({roughness:.95,vertexColors:!0},`leaf`),ut=v({roughness:.9}),dt=v({roughness:.95,vertexColors:!0}),ft=v({roughness:.7}),pt=v({vertexColors:!0}),ht=v({roughness:.95,vertexColors:!0},`rock`),gt=new uk,_t=new uk;gt.box(0,.32,0,1.84,.52,4.35,`#ffffff`,0,.98),gt.box(0,.84,1.45,1.74,.1,1.25,`#f2f2f2`,0,.94),gt.box(0,.84,-.3,1.66,.52,2.5,`#141c26`,0,.84,.72),gt.box(0,1.36,-.3,1.38,.06,1.72,`#ffffff`),gt.box(0,.26,0,1.88,.16,4.45,`#22262b`);for(let e of[-.84,.84])for(let t of[-1.35,1.35])gt.box(e,0,t,.24,.62,.64,`#0d0f12`);for(let e of[-.62,.62])gt.box(e,.58,2.17,.4,.16,.06,`#e8f0f4`),gt.box(e,.6,-2.17,.42,.15,.06,`#8c1414`),_t.box(e,.56,2.2,.46,.2,.08,`#fff0c8`),_t.box(e,.58,-2.2,.48,.19,.08,`#ff1c10`);let vt=v({vertexColors:!0,roughness:.3,metalness:.05,envMapIntensity:.8},`car`);vt.shadowSide=0;for(let[e,t]of[[ft,`K_KVET`],[pt,`K_KOLEJ`]])e.defines={...e.defines,[t]:``};let yt=v({vertexColors:!0,side:2});ex&&(yt.defines={...yt.defines,K_JEMNE:``});let xt=v({vertexColors:!0,side:2});ex&&(xt.defines={...xt.defines,K_ZEM:``});let Ct=v({vertexColors:!0});ex&&(Ct.defines={...Ct.defines,K_JEMNE:``});let wt=ex?v({vertexColors:!0,roughness:.3},`car`):vt;if(ex)for(let e of[vt,ot,ut,dt])e.defines={...e.defines,K_JEMNE:``};for(let e of[vt,Ct,yt])e.defines={...e.defines,K_CISTE:``};dt.defines={...dt.defines,K_HOLY:``},dt.visible=!1;let Et=v({vertexColors:!0,roughness:.3,metalness:.05,envMapIntensity:.8},`car`);Et.shadowSide=0,Et.defines={...vt.defines,K_STOJI:``};let tn=(()=>{let e=new uk;e.box(0,.08,0,2.36,2.44,12,`#ffffff`);for(let t of[-1.11,1.11]){for(let n of[-5.95,5.95])e.box(t,0,n,.22,2.6,.22,`#4a4f55`);for(let n of[0,2.44])e.box(t,n,0,.18,.16,11.8,`#c9c9c9`)}for(let t=-5;t<=5;t+=1)e.box(0,.3,t,2.44,2.06,.42,`#e2e2e2`);return e.geo()})(),nn=(e,t,n,r,i,a,o=0)=>{me.position.set(n,r,i),me.rotation.set(-o,a,0,`YXZ`),me.updateMatrix(),e.setMatrixAt(t,me.matrix)};function*an(e,a,s,f){if(f)for(let e=Math.floor((f[1]-d.z0)/lk)-1;e<=(f[3]-d.z0)/lk;e++)for(let t=Math.floor((f[0]-d.x0)/lk)-1;t<=(f[2]-d.x0)/lk;t++)ct(t,e),yield;let p=e=>s(...e[e.length>>1]),g=s(20,60);for(let e of I)e.forEach(({a:e,b:t})=>{if(!s((e[0]+t[0])/2,(e[1]+t[1])/2))return;let n=Math.hypot(t[0]-e[0],t[1]-e[1]),r=n=>[w(e[0],t[0],n),w(e[1],t[1],n)];{let e=Math.ceil(n),t=Array.from({length:e+1},(t,n)=>Math.min(6,...wr(...r(n/e)).map(e=>e-.5)));if(t.some(e=>e<6)){for(let n=0;n<e;n++)_(r(n/e),r((n+1)/e),.3,-99,Math.min(t[n],t[n+1]));return}}if(!xn.some(t=>t.land.some(t=>Math.hypot(t.a[0]-e[0],t.a[1]-e[1])<n+20)))return _(e,t,.3,-99,6);let i=Math.ceil(n);for(let e=0;e<i;e++){let t=r((e+.5)/i);Tn(t[0],t[1],.3)||_(r(e/i),r((e+1)/i),.3,-99,6)}});let y=new uk,T=new uk,k=new uk,A=new uk,P=new uk,F=new uk,ee=new uk,te=new uk,L=ex?new uk:P,R=new uk,z=(e,t=c)=>e[t()*e.length|0],B={h:0,s:0,l:0},re=(e,n)=>{if(!e)return n;let r=new Q(e);r.getHSL(B);let i=r.r>r.b*1.35&&(B.h<.12||B.h>.94);return r.setHSL(B.h,Math.min(.6,B.s*1.5),Math.min(.74,Math.max(.36,B.l*1.08))),i&&r.lerp(new Q(t.tile[Math.floor(B.l*40)%t.tile.length]),.6),`#`+r.getHexString()},ie=[`#fffaf0`,`#f2faff`,`#ffedc6`,`#fbe6d0`,`#e8f5e0`,`#ffe8dc`],ae=[`#e9e8e2`,`#dfe3e4`,`#efe3cc`],V=[],oe=0;for(let i of e){++oe%2==0&&(yield),c=C(Math.imul(i.id|0,0x9e3779b1));let e=fk(i.p)>0?i.p:[...i.p].reverse(),a=Math.abs(fk(e)),o=pk(e);if(!e.every(e=>e[0]>d.x0+1&&e[0]<d.x1-1&&e[1]>d.z0+1&&e[1]<d.z1-1))continue;let s=i.t,l=s===`kostel`||s===`kaple`,u=!!s&&i.r===0,f=a/o.a>.8,p=Math.abs(Math.round(o.cx/70)*7+Math.round(o.cz/70)*13),m=e.map(e=>Y(e[0],e[1])),h=Math.max(...m)-Math.min(...m)<3&&(s?s===`garaz`:i.k===`garage`||a<40),g=s?s===`hala`&&a>240:!h&&a>240&&(i.l||0)<4&&![`residential`,`apartments`,`house`,`church`,`school`,`hotel`,`train_station`].includes(i.k)&&!!St(o.cx,o.cz,e=>e===`industrial`),v=g||s===`stodola`||s===`hala`||!s&&[`industrial`,`warehouse`,`transportation`,`roof`,`service`].includes(i.k),b=v||s===`obchod`?3.8:3.1,x=s&&i.h?Math.max(1,Math.round((i.h-.3)/b)):i.l||(h?1:v?2:a>250?3:1),S=h?2.6:(v||l)&&i.h?Math.max(3,i.h):x*b+.5,D=!!s&&!h&&!l&&(i.r===1||i.r===2)&&f,O=e.flatMap((t,n)=>{let r=e[(n+1)%e.length];return[Y(t[0],t[1]),Y((t[0]+r[0])/2,(t[1]+r[1])/2)]}),N=Math.min(...O),te=N-.5,I=Math.max(i.y??-99,Math.max(...O)-Math.max(1.2,Math.min(3,S*.5))),L=I+S,ne=x+(h||l?0:Math.max(0,Math.round((I-N-.6)/b))),R=h?`#b3aa9d`:l?i.f??`#f6eeda`:s===`panelak`?ie[p%ie.length]:s===`obchod`?z(ae):s===`skola`?`#f3dca4`:s===`zamek`?`#f4dfae`:z(t.plaster),B=v?T:y,H=c()*8|0,se=c()*8|0;if(e.forEach((t,n)=>{let r=e[(n+1)%e.length],a=Math.hypot(r[0]-t[0],r[1]-t[1]);if(a<.1||t9[i.id])return;if(h||l){P.quad([r[0],te,r[1]],[t[0],te,t[1]],[t[0],L,t[1]],[r[0],L,r[1]],R);return}let o=Math.max(a<2?0:1,Math.round(a/3.1))||.02,s=L-ne*b,c=(H+n*3)/8,u=c+o/8,d=se/8,f=d+ne/8;B.quad([r[0],s,r[1]],[t[0],s,t[1]],[t[0],L,t[1]],[r[0],L,r[1]],R,[[c,d],[u,d],[u,f],[c,f]]),P.quad([r[0],te,r[1]],[t[0],te,t[1]],[t[0],s,t[1]],[r[0],s,r[1]],`#8f877c`)}),M(S),j.beginPath(),e.forEach(e=>j.lineTo(e[0],e[1])),j.fill(),n9.has(i.id)||e.forEach((t,n)=>_(t,e[(n+1)%e.length])),t9[i.id]){t9[i.id]({misc:P,tiles:k,detail:ee,zem:Y,zed:_,auto:(e,t,n,r,i)=>{V.push({x:e,y:t,z:n,r,lak:i})}},i);continue}if(l){r9({misc:P,tiles:k,detail:ee},i,e,o,te,L,re(i.c,`#6d9c94`));continue}if(s&&h&&a9(P,e,te+.5),s===`panelak`)i9({misc:P,detail:ee},e,o,L,ne,b,R,p);else if(!n&&!h){let t=z([`#fff4e0`,`#f6e3c4`,`#b5573f`,`#8a4a38`,`#e9c9a0`,`#6f9a94`]),n=0,r=0;e.forEach((i,a)=>{let o=e[(a+1)%e.length],s=Math.hypot(o[0]-i[0],o[1]-i[1]),l=(o[0]-i[0])/s,u=(o[1]-i[1])/s,d=-Math.atan2(u,l),f=(i[0]+o[0])/2,p=(i[1]+o[1])/2;if(s<1||(s>r&&(r=s,n=a),P.box(f,L-.34,p,s+.5,.34,.62,t,d),x>1&&P.box(f,L-x*b+b-.1,p,s+.3,.22,.44,t,d),P.box(f,te,p,s+.24,L-ne*b-te+.45,.3,`#a99a86`,d),v||s<2))return;let m=Math.max(1,Math.round(s/3.1)),h=s/m;for(let e=0;e<m;e++)for(let n=0;n<ne;n++){let r=(e+.5)*h,a=i[0]+l*r,o=i[1]+u*r,s=L-ne*b+n*b;n<ne-x&&s+b*.6<Y(a,o)||(ee.box(a,s+b*.17,o,h*.62,.14,.5,`#fff6e6`,d),ee.box(a,s+b*.82,o,h*.6,.18,.42,t,d),n&&c()<.3&&ee.box(a,s+b*.21,o,h*.5,.24,.8,z([`#d9483a`,`#e8a13a`,`#d77a9a`,`#6f8f3a`]),d))}});let i=e[n],a=e[(n+1)%e.length],o=-Math.atan2(a[1]-i[1],a[0]-i[0]),s=w(i[0],a[0],.5),l=w(i[1],a[1],.5),u=Y(s,l);ee.box(s,u-.3,l,1.9,2.9,.5,t,o),ee.box(s,u-.2,l,1.3,2.5,.6,z([`#6b3b2a`,`#3f6a66`,`#8c3a2c`]),o)}let ce=Math.cos(o.r),le=Math.sin(o.r),U=(e,t,n)=>[o.cx+e*ce-t*le,n,o.cz+e*le+t*ce],ue=t=>{let n=e.length,r=e.map((r,i)=>{let a=e[(i+n-1)%n],o=e[(i+1)%n],s=Math.hypot(r[0]-a[0],r[1]-a[1])||1,c=Math.hypot(o[0]-r[0],o[1]-r[1])||1,l=[-(r[1]-a[1])/s,(r[0]-a[0])/s],u=[-(o[1]-r[1])/c,(o[0]-r[0])/c],d=t/Math.max(.35,1+l[0]*u[0]+l[1]*u[1]);return[r[0]+(l[0]+u[0])*d,r[1]+(l[1]+u[1])*d]});return fk(r)>a*.2&&r.every(t=>E(e,t[0],t[1]))?r:null},de=!n&&h,fe=!n&&!h&&!v&&!u&&!(f&&o.d<19)?ue(2.6)??ue(1.5)??ue(.8):null;if(de&&!u&&a/o.a>.75){let e=o.w/2+.2,n=o.d/2+.2,r=re(i.c,c()<.8?z(t.tile):z(t.slate)),a=L,s=L+n*.45,l=n*.5;k.quad(U(-e,n,a),U(e,n,a),U(e-l,0,s),U(-e+l,0,s),r,[[-e/4,0],[e/4,0],[e/4,n/4],[-e/4,n/4]]),k.quad(U(e,-n,a),U(-e,-n,a),U(-e+l,0,s),U(e-l,0,s),r,[[-e/4,0],[e/4,0],[e/4,n/4],[-e/4,n/4]]),k.tri(U(e,n,a),U(e,-n,a),U(e-l,0,s),r,[-n/4,0],[n/4,0],[0,n/4]),k.tri(U(-e,-n,a),U(-e,n,a),U(-e+l,0,s),r,[-n/4,0],[n/4,0],[0,n/4])}else if(fe){let n=re(i.c,c()<.82?z(t.tile):z(t.slate)),r=L+2.9,s=e.length;e.forEach((t,i)=>{let a=e[(i+1)%s],o=fe[i],c=fe[(i+1)%s],l=Math.hypot(a[0]-t[0],a[1]-t[1])/4;k.quad([a[0],L,a[1]],[t[0],L,t[1]],[o[0],r,o[1]],[c[0],r,c[1]],n,[[0,0],[l,0],[l-.4,.95],[.4,.95]]);let u=Math.hypot(c[0]-o[0],c[1]-o[1]);u>.5&&P.box((o[0]+c[0])/2,r-.1,(o[1]+c[1])/2,u+.3,.34,.5,`#f0dcc0`,-Math.atan2(c[1]-o[1],c[0]-o[0]))});for(let[e,t,i]of r1.triangulateShape(fe.map(e=>new X(e[0],e[1])),[])){let a=[fe[e],fe[t],fe[i]].map(e=>[e[0],r,e[1]]),o=a.map(e=>[e[0]/4,e[2]/4]);fk([fe[e],fe[t],fe[i]])>0?k.tri(a[0],a[2],a[1],n,o[0],o[2],o[1]):k.tri(a[0],a[1],a[2],n,o[0],o[1],o[2])}for(let e=0;e<a/130;e++){let e=fe[c()*s|0],t=w(e[0],o.cx,.3),n=w(e[1],o.cz,.3);E(fe,t,n)&&(P.box(t,r,n,1,1.6,.8,`#b5654a`,-o.r),P.box(t,r+1.6,n,1.25,.24,1.05,`#ead8bd`,-o.r))}}else if(!h&&!u&&f&&(v?D&&o.d<45:o.d<19)){let e=o.w/2+.45,a=o.d/2+.45,s=D&&i.hr&&i.h?Math.min(v?6:a*1.05,Math.max(1.4,(i.hr-i.h)*1.15)):Math.min(5.5,a*.78),l=i.r===1?.01:Math.min(e*.45,a*.55),u=L-.05,d=L+s,f=re(i.c,c()<.72?z(t.tile):z(t.slate)),p=Math.hypot(a,s)/4,m=e/2;if(k.quad(U(-e,a,u),U(e,a,u),U(e-l,0,d),U(-e+l,0,d),f,[[-m,0],[m,0],[m-l/4,p],[-m+l/4,p]]),k.quad(U(e,-a,u),U(-e,-a,u),U(-e+l,0,d),U(e-l,0,d),f,[[-m,0],[m,0],[m-l/4,p],[-m+l/4,p]]),i.r===1){let t=e-.45;if(P.tri(U(t,a,u),U(t,-a,u),U(t,0,d),R),P.tri(U(-t,-a,u),U(-t,a,u),U(-t,0,d),R),!v&&s>2.2)for(let e of[1,-1]){let n=U(e*(t+.02),0,L+s*.22);P.box(n[0],n[1],n[2],.12,1.1,.9,`#3a4655`,-o.r)}}else k.tri(U(e,a,u),U(e,-a,u),U(e-l,0,d),f,[-a/4,0],[a/4,0],[0,p]),k.tri(U(-e,-a,u),U(-e,a,u),U(-e+l,0,d),f,[-a/4,0],[a/4,0],[0,p]);if(P.box(o.cx,u-.3,o.cz,e*2,.32,a*2,`#d9d0c0`,-o.r),!n){let t=U(-e+l,0,d),n=U(e-l,0,d);P.box((t[0]+n[0])/2,d-.12,(t[2]+n[2])/2,Math.max(.4,(e-l)*2),.3,.42,f,-o.r)}let h=v?0:Math.max(1,Math.round(e/7));for(let t=0;t<h;t++){let n=U(w(-e+l,e-l,(t+.5)/h),(c()-.5)*a*.5,d-1.3);P.box(n[0],n[1],n[2],.9,2.1,.7,`#9b5a44`,-o.r),P.box(n[0],n[1]+2.1,n[2],1.1,.2,.9,`#cbbfae`,-o.r)}if(x>1&&!v&&s>2.6)for(let t of[1,-1])for(let i=-e+l+1.4;i<e-l-.8;i+=4.2){let e=U(i,t*a*.6,L+s*.28);P.box(e[0],e[1],e[2],1.5,1.5,1.9,n?`#e6dfd1`:R,-o.r),P.box(e[0],e[1]+1.5,e[2],1.8,.35,2.2,f,-o.r,.3,1);let l=U(i,t*(a*.6+.96),L+s*.28+.35),u=r&&c()<.35;(u?F:P).box(l[0],l[1],l[2],.9,.9,.06,u?`#ffb04a`:`#2c3a4a`,-o.r)}}else{let t=r1.triangulateShape(e.map(e=>new X(e[0],e[1])),[]),n=C(Math.abs(i.id|0)+5),r=s&&i.c?re(i.c,`#8f8780`):g?z([`#8c8a88`,`#a9aba9`,`#c4c3bd`,`#9fa2a0`,`#8c9c8a`,`#8f766a`,`#b4aea4`],n):v?`#8c8a88`:h?z([`#77706a`,`#8a5a48`,`#6d7276`]):`#8f8780`;for(let[n,i,a]of t){let t=[e[n],e[i],e[a]].map(e=>[e[0],L,e[1]]),o=t.map(e=>[e[0]/8,e[2]/8]);fk([e[n],e[i],e[a]])>0?A.tri(t[0],t[2],t[1],r,o[0],o[2],o[1]):A.tri(t[0],t[1],t[2],r,o[0],o[1],o[2])}if(e.forEach((t,n)=>{let r=e[(n+1)%e.length],i=Math.hypot(r[0]-t[0],r[1]-t[1]);i>.4&&P.box((t[0]+r[0])/2,L-.05,(t[1]+r[1])/2,i+.3,h?.15:.55,.32,`#cfc6b6`,-Math.atan2(r[1]-t[1],r[0]-t[0]))}),g&&a/o.a>.6&&o.d>12)for(let t=-o.w/2+7;t<o.w/2-5;t+=11){let n=[-.34,0,.34].map(e=>U(t,e*o.d,L));n.every(t=>E(e,t[0],t[2]))&&P.box(n[1][0],L,n[1][2],1.7,.45,o.d*.7,`#dbe4e6`,-o.r,.7)}if(!h)for(let t=0;t<a/(g?260:90);t++){let t=U((c()-.5)*o.w*.8,(c()-.5)*o.d*.7,L);E(e,t[0],t[2])&&(c()<.5?P.box(t[0],L,t[2],1.6,.9,1.2,`#b7b9ba`,-o.r):P.box(t[0],L,t[2],2.6,.5,1.6,`#54707f`,-o.r,.8))}}}c=C(Math.imul(Math.round(a.lampy.length+(f?.[0]??0)),73856093)^Math.imul(Math.round(f?.[1]??0),19349663)),yield*O(y,U.walls),yield*O(T,U.plant),yield*O(k,U.tiles),yield*O(ee,U.plain,!0,1),yield*O(A,U.flat);let se=new uk,ce=new uk,le=ex?se:P,me=new uk,J=new uk,ye=new uk;if(new uk,g)for(let e=0;e<tr;e+=8){let t=Math.min(tr,e+8),n=(t-e)/8;me.quad(ar(e,11.5,13),ar(t,11.5,13),ar(t,-11.5,13),ar(e,-11.5,13),`#fff`,[[0,0],[0,n],[1,n],[1,0]])}let be=-Math.atan2(rr,nr),xe=ar(tr/2,0,0);if(g&&P.box(xe[0],11.5,xe[2],tr,1.44,22.6,`#a9adb0`,be),g)for(let e of[-2.25,2.25]){let t=ar(133,e,0),n=ar(172,e,0);_([t[0],t[2]],[n[0],n[2]],.65,9,33)}let Se=.02;for(let e of cr){if(e.air||(Se+=.012,!p(e.p)))continue;let t=0;for(let n=0;n+1<e.p.length;n++){let r=(e,t)=>[e[0],e[1]+t,e[2]],i=e.r[n],a=e.r[n+1],o=e.l[n+1],s=e.l[n],c=t+Math.hypot(e.p[n+1][0]-e.p[n][0],e.p[n+1][1]-e.p[n][1])/8;J.quad(r(i,Se),r(a,Se),r(o,Se),r(s,Se),`#fff`,[[.15,t],[.15,c],[.85,c],[.85,t]]),t=c,le.quad(r(i,-1.3),r(a,-1.3),r(a,Se),r(i,Se),`#a9adb0`),le.quad(r(o,-1.3),r(s,-1.3),r(s,Se),r(o,Se),`#a9adb0`)}}if(S5(P,J,_,s,le,ex?ce:P),yield,g){let e=sr.map(e=>[e[0],12.97,e[1]]),t=e=>[e[0],e[1]-1.3,e[2]];J.quad(e[0],e[1],e[2],e[3],`#fff`,[[.2,0],[.8,0],[.8,1],[.2,1]]);for(let[n,r]of[[1,2],[2,3],[3,0]])P.quad(t(e[r]),t(e[n]),e[n],e[r],`#a9adb0`)}for(let[e,t]of pr){let[n,r]=e.split(`,`).map(Number),i=n*fr,a=r*fr,o=t-.02;s(i+.25,a+.25)&&J.quad([i,o,a+fr],[i+fr,o,a+fr],[i+fr,o,a],[i,o,a],`#fff`,[[.3,0],[.32,0],[.32,.02],[.3,.02]])}if(g){let e=new Map,t=t=>{let r=t.join(),i=e.get(r);return i===void 0&&e.set(r,i=n(t)),i},n=e=>Math.max(...[[0,0],[.4,0],[-.4,0],[0,.4],[0,-.4]].map(([t,n])=>{let r=wr(e[0]+t,e[1]+n).filter(e=>Math.abs(e-13)<2.5);return r.length?Math.min(...r):-9})),r=function*(e,n,r,i=le){let a=0;for(let o of e){++a%25==0&&(yield);let e=o.map(e=>[e[0],t(e)+n,e[1]]);for(let t=1;t+1<e.length;t++)i.quad(e[0],e[t],e[t+1],e[t+1],r)}};yield*r(ei.curb,gr,`#e6dcc3`),yield*r(ei.grass,gr+.03,`#8fbf4a`),yield*r(ei.hatch,.13,`#f4efe2`,ex?ce:P);let i=0;for(let[e,n]of ei.seg){++i%25==0&&(yield);let r=t(e),a=t(n);for(let[t,i,o,s]of[[e,n,r,a],[n,e,a,r]])le.quad([t[0],o,t[1]],[i[0],s,i[1]],[i[0],s+gr,i[1]],[t[0],o+gr,t[1]],`#d8ccb0`)}}for(let e of cr)if((!e.air&&e.id===25734391||he.some(t=>t.id===e.id))&&p(e.p))for(let t=0;t+1<e.p.length;t++){let n=e.p[t],r=e.p[t+1],i=Math.hypot(r[0]-n[0],r[1]-n[1]),a=Math.round(i/26);for(let o=1;o<=a;o++){let s=o/a,c=w(n[0],r[0],s),l=w(n[1],r[1],s),u=Y(c,l),d=w(e.y[t],e.y[t+1],s)-1.1;if(!(d-u<2.5||mt(c,l,e=>!e.r?.b)<3))for(let e of[-2.4,2.4]){let t=c-(r[1]-n[1])/i*e,a=l+(r[0]-n[0])/i*e;P.box(t,u-.5,a,1.1,d-u+.5,1.1,`#b9b4a8`,-Math.atan2(r[1]-n[1],r[0]-n[0])),_([t,a],[t,a],.75,u-1,d-.5)}}}for(let e of cr)if(e.cara&&p(e.p)){let t=0;for(let n=0;n+1<e.p.length;n++){let r=e.p[n],i=e.p[n+1],a=Math.hypot(i[0]-r[0],i[1]-r[1]);if(a<.01)continue;let o=-(i[1]-r[1])/a*.11,s=(i[0]-r[0])/a*.11,c=(t,c)=>[w(r[0],i[0],t/a)+o*c,w(e.y[n],e.y[n+1],t/a)+(e.air?.07:.17),w(r[1],i[1],t/a)+s*c];for(let e=Math.floor(t/7)*7;e<t+a;e+=7){let n=Math.max(0,e-t),r=Math.min(a,e+3-t);r-n>.05&&ce.quad(c(n,1),c(r,1),c(r,-1),c(n,-1),`#f4efe2`)}t+=a}}for(let[e,t]of Tr.entries()){if(!s(t.a[0],t.a[2]))continue;e%100==0&&(yield);let n=(e,n,r,i,a,o)=>{let s=(e,n,r)=>[e[0]+t.n[0]*n,e[1]+r,e[2]+t.n[1]*n],c=s(t.a,n,a),l=s(t.b,n,a),u=s(t.b,r,a),d=s(t.a,r,a);e.quad(c,l,u,d,o),e.quad(s(t.a,n,i),s(t.b,n,i),l,c,o),e.quad(s(t.a,r,i),s(t.b,r,i),u,d,o)},r=e=>[t.a[0]+t.n[0]*e,t.a[1],t.a[2]+t.n[1]*e],i=-Math.atan2(t.b[2]-t.a[2],t.b[0]-t.a[0]);if(t.bare){if(n(se,-.12,.2,-1.3,.35,`#c9c4b8`),n(se,0,.1,.98,1.08,`#8f9a9f`),e%3==0){let e=r(.05);se.box(e[0],e[1]+.3,e[2],.1,.72,.1,`#8f9a9f`,i)}}else if(t.deck){if(n(se,-.12,.3,-1.5,.55,`#ded8cb`),n(se,.3,.85,-.1,.13,`#cdb994`),n(ce,1,1.2,0,.09,`#f4efe2`),n(se,.02,.16,.98,1.1,`#cfd6da`),e%3==0){let e=r(.09);se.box(e[0],e[1]+.5,e[2],.12,.55,.12,`#aab2b8`,i)}}else if(n(se,-.05,.1,.42,.78,`#dfe4e6`),e%3==0){let e=r(-.08);se.box(e[0],e[1]-.3,e[2],.12,1.05,.12,`#8f979c`,i)}let a=[r(.1),[t.b[0]+t.n[0]*.1,t.b[1],t.b[2]+t.n[1]*.1]];_([a[0][0],a[0][2]],[a[1][0],a[1][2]],.12,Math.min(t.a[1],t.b[1])-1.5,Math.max(t.a[1],t.b[1])+2.5)}if(yield*O(se,ex?yt:U.two),yield*O(ce,ex?xt:U.two,!1),g)for(let[e,t]of[[-95,-45],[-78,-47],[-62,-48],[-44,-50],[-28,-36],[-12,-37.5],[6,-56],[24,-60],[-25,-24],[-15,-24]]){let n=Y(e,t)-1,r=wr(e,t),i=(r.length?Math.min(...r):13)-1.2;i-n<1||(_([e,t],[e,t],1.1,n,i-.6),P.box(e,n,t,2.2,i-n,1.6,`#8f9396`))}let Ce=[[125,-2],[163,72],[165,72],[163,50],[163.4,34],[166,22],[172,13.5],[150,9],[143,-2]];if(g){let e=new o1(new Sg(Ce.map(e=>new X(e[0],e[1]))),{depth:1.3,bevelEnabled:!1});for(let t of[-1,1]){let r=e.clone(),i=r.attributes.position;for(let e=0;e<i.count;e++){let n=i.getY(e),r=ar(i.getX(e),t*w(2.55,.95,Math.max(0,n)/72)+i.getZ(e)-.65,n);i.setXYZ(e,...r)}r.computeVertexNormals();let a=i.count;r.setAttribute(`color`,new lp(Array(a*3).fill(.82),3)),r.setAttribute(`uv`,new lp(Array(a*2).fill(0),2)),b.always.push(D(r,v({color:`#e8e6e0`,side:2,roughness:.5})));for(let e=0;e<15;e++){let r=w(.5,.97,e/14),i=ar(125+38*r,t*w(2.55,.95,r),74*r-2),a=ar(w(112,6,e/14),t*2.55,13),o=n?.11:.09;for(let[e,t]of[[o,0],[0,o]])ye.quad([i[0]-e,i[1],i[2]-t],[i[0]+e,i[1],i[2]+t],[a[0]+e,a[1],a[2]+t],[a[0]-e,a[1],a[2]-t],ex?`#6f6872`:`#dfe6ea`)}}b.always.push(D(me.geo(),U.wide),D(ye.geo(),ex?yt:U.two))}yield*O(J,U.ramp);let we=(e,t,n,i,a,s)=>{let c=e+i*1.3,l=t+a*1.3;h(e,t,.12,n),P.box(e,n,t,.18,6.6,.18,`#59606a`),P.box((e+c)/2,n+6.5,(t+l)/2,Math.abs(c-e)+.16,.14,Math.abs(l-t)+.16,`#59606a`),(r?F:P).box(c,n+6.35,l,.6,.18,.6,r?s?`#d8ecff`:`#ffc27a`:`#e8e4da`),ue.push([c,n+6.3,l]),o.push({x:c,z:l,r:s?22:30,c:(s?fe:de).clone().multiplyScalar(s?1.15:2.3),deck:s})};if(g)for(let e=8,t=0;e<tr;e+=21,t++)for(let t of[-1,1]){let n=ar(e,t*11.05,0);we(n[0],n[2],13,rr*t,-nr*t,!0)}for(let[e,t,n,r]of a.lampy)we(e,t,Y(e,t),n,r,!1);let Te=(e,t,n)=>bt(e,t)>=n;for(let e of pn){if(!s(...e.p))continue;let t=H(e.r),n=e.r.k!==`service`,r=q(e.p);for(let i of e.r.o?[-1]:[-1,1]){let a=e.d[0]*i,o=e.d[1]*i,s=o,c=-a,l=0,u=0,d=!1;for(let n of[1,1.7,2.5,3.5,5,-1,-1.7,-2.5,-3.5,-5]){for(let r of[1.6,3,4.5,7,10]){let i=n+Math.sign(n)*t/2;if(l=e.p[0]+a*(e.l+r)+s*i,u=e.p[1]+o*(e.l+r)+c*i,mt(l,u,e=>!e.r||!e.r.b)>.35&&bt(l,u)>.4&&ti(l,u,.35)){d=!0;break}}if(d)break}if(!d||!d5(l,u,4))continue;let f=Y(l,u),p=-Math.atan2(c,s);if(!(Math.abs(f-r)>3)){h(l,u,.16,f),P.box(l,f,u,.13,3.5,.13,`#c9cdd0`),P.box(l,f+1.75,u,1.05,.5,.2,`#1b1d20`,p);for(let e of[-.28,.28])P.box(l+s*e+a*.02,f+1.88,u+c*e+o*.02,.26,.26,.26,`#c5281c`,p);for(let e of[1,-1]){let t=.85,n=.42,r=.11,i=Math.hypot(t,n),d=t/i,p=n/i*e,m=(e,t,n)=>{let r=d*e-p*t,i=p*e+d*t;return[l+s*r+a*n,f+3+i,u+c*r+o*n]};for(let[e,t,n]of[[-i,-i*.45,`#c5281c`],[-i*.45,i*.45,`#f6f3ea`],[i*.45,i,`#c5281c`]])for(let i of[.09,-.09]){let a=[m(e,-.11,i),m(t,-.11,i),m(t,r,i),m(e,r,i)];P.quad(a[0],a[1],a[2],a[3],n),P.quad(a[3],a[2],a[1],a[0],n)}}if(n){let n=l+s*.45,r=u+c*.45;P.box(n,f,r,.45,1.1,.45,`#8f979c`,p);let i=(n-e.p[0])*s+(r-e.p[1])*c,a=Math.sign(i)||1;m.push({x:n,y:f+1.05,z:r,yaw:Math.atan2(-s*a,-c*a),l:Math.max(2,Math.abs(i)+(e.r.o||i<0?t/2:-.15)),c:pn.indexOf(e)})}}}}yield,l9(P,_,s,L),na(P,_,s),yield*x9(P,_,s,(e,t,n,r,i)=>{V.push({x:e,y:t,z:n,r,lak:i})},L),yield*g9(te,_,s,f),yield*b9(ex?L:te,_,s,f),ex&&(yield*S9(R,s,f)),yield;for(let e of xn)for(let{a:t,ya:n,b:r}of e.land){if(!s(...t))continue;let e=Math.hypot(r[0]-t[0],r[1]-t[1]),i=(r[0]-t[0])/e,a=(r[1]-t[1])/e,o=(r,o,s)=>[t[0]+i*r-a*o,w(n,_n,Math.max(0,r/e))+s,t[1]+a*r+i*o],c=vn/2;P.quad(o(-1.5,c,0),o(e,c,0),o(e,-c,0),o(-1.5,-c,0),`#b9b4aa`);for(let t of[1,-1]){let n=[o(-1.5,t*c,0),o(e,t*c,0),o(e,t*c,-3),o(-1.5,t*c,-5)];P.quad(n[0],n[1],n[2],n[3],`#97928a`),P.quad(n[3],n[2],n[1],n[0],`#97928a`)}P.quad(o(e,c,0),o(e,c,-3),o(e,-c,-3),o(e,-c,0),`#97928a`);for(let t of[1,-1]){let n=o(0,t*(c-.1),0),r=o(e,t*(c-.1),0);_([n[0],n[2]],[r[0],r[2]],.12,-5,8);for(let n=0;n<e;n+=1.5){let e=o(n,t*(c-.1),0),r=o(n+.75,t*(c-.1),0);P.box(e[0],e[1],e[2],.12,.95,.12,`#aab2b8`),P.box(r[0],r[1]+.9,r[2],1.6,.12,.1,`#e8ecee`,-Math.atan2(a,i)),P.box(r[0],r[1],r[2],1.6,.16,.3,`#f4efe2`,-Math.atan2(a,i))}}}let lt=(e,t)=>mt(e,t),gt=f?yield*e5(P,f):[],_t=e=>({x:e.x,z:e.z,s:e.s,c:t.leaf[e.c%t.leaf.length],con:e.t===2,big:e.t>0,y:e.y}),vt=a.stromy.map(_t);for(let{x:e,z:t,s:n,big:i}of vt)if(i){let i=Y(e,t);h(e,t,.28,i),r&&(N(e,t,.5,.5,0,4),t>0&&(j.beginPath(),M(5.2),j.arc(e,t,n*.45,0,7),j.fill()))}if(yield,n){let e=ge(K(),vt.length,v({vertexColors:!0,roughness:1})),t=new uk;t.box(0,-.4,0,.26,1.6,.26,`#5a4331`);let n=ge(t.geo(),vt.length,v({vertexColors:!0}));vt.forEach((t,r)=>{pe.compose(new Z(t.x,Y(t.x,t.z)-(t.s<1?t.s*.75:0),t.z),W.setFromAxisAngle(G,c()*7),new Z(t.s,t.s*(.85+c()*.35),t.s)),e.setMatrixAt(r,pe),n.setMatrixAt(r,pe),e.setColorAt(r,ck.set(t.c))})}else{let r=function*(e,t,n,r=0,a=!0,o=50){let s=new Map;for(let e of n){let t=`${Math.floor((e.x-d.x0)/o)},${Math.floor((e.z-d.z0)/o)}`;s.get(t)?.push(e)??s.set(t,[e])}let l=0;for(let n of s.values()){++l%4==0&&(yield);let o=ge(e,n.length,t,a);n.forEach((e,t)=>{pe.compose(_e.set(e.x,e.y,e.z),W.setFromAxisAngle(G,e.r??c()*7),ve.set(...e.s)),o.setMatrixAt(t,pe),o.setColorAt(t,ck.set(e.c))}),o.computeBoundingSphere(),o.frustumCulled=!0,o.layers.set(r),i.remove(o),o.matrixAutoUpdate=!1,S(dk(n[0].x,n[0].z)).add(o)}};vt.push(...gt.map(_t));let o=vt.filter(e=>e.s>=1),f=vt.filter(e=>e.s<1),p=(e,t)=>Y(e,t),m=Ee.map((e,t)=>({g:e,l:[],w:t})),h=[`#3f8a3a`,`#4f9a3c`,`#357a48`,`#5fa53e`,`#468f45`];for(let e of o){let t=e.con,n=(t?0:c()<.5?2:4)+(c()*2|0),r=e.s*(t?1:.95),i=r*w(.9,1.15,c());m[n].l.push({x:e.x,y:(e.y??p(e.x,e.z))-.15,z:e.z,s:[r,i,r],c:t?z(h):e.c})}yield;for(let e of m)yield*r(e.g,e.w<2?at:st,e.l);if(!n){let e=cO().map(e=>({g:e,l:[]}));for(let t of m)if(t.w>1)for(let n of t.l){let t=lO(n.x,n.z);e[t.i].l.push({...n,s:[n.s[0],n.s[0]*t.h,n.s[0]],r:t.r,c:`#${ck.setRGB(t.c,t.c,t.c).getHexString()}`})}for(let t of e)yield*r(t.g,dt,t.l,0,!0,100)}for(let e of[!0,!1])yield*r(it,e?ot:ut,m.filter(t=>t.w<2===e).flatMap(e=>e.l.map(e=>({...e,c:`#7d5238`}))),1);yield*r(et,at,f.map(e=>({x:e.x,y:p(e.x,e.z)+e.s*.4,z:e.z,s:[e.s*1.2,e.s,e.s*1.2],c:z(t.leaf)})));let g=e=>e.k!==`garage`&&Math.abs(fk(e.p))>=40,_=e.filter(g),v=[],y=[],b=0;for(let e of _){++b%8==0&&(yield),c=C(Math.imul(e.id|0,40503)^77);let n=[];for(let r=0;r<7;r++){let r=e.p[c()*e.p.length|0],i=r[0]+(c()-.5)*20,a=r[1]+(c()-.5)*20,o=bt(i,a,g);if(o<4.6||o>10||!d5(i,a,4)||x(i)<.5&&a<103||lt(i,a)<3.2||Tt(i,a)||en(i,a)===4||!Te(i,a,1.1)||ne(i,a)<8||n.some(e=>Math.hypot(e[0]-i,e[1]-a)<2.6)||c()>.6)continue;n.push([i,a]);let s=z(t.bloom),l=6+(c()*8|0),u=w(.6,1.5,c());y.push({x:i,y:p(i,a)+.1,z:a,s:[u,.5,u],c:`#5f8f35`});for(let e=0;e<l;e++){let e=c()*7,t=Math.sqrt(c())*u,n=w(.16,.32,c());v.push({x:i+Math.cos(e)*t,y:p(i,a)+.62-t/u*.3,z:a+Math.sin(e)*t,s:[n,n,n],c:s})}}}yield*r(tt,at,y,1),yield*r(nt,ft,v,1,!1);let T=[],D=[`#b7aea4`,`#a39a92`,`#c8bcac`,`#8f8a88`,`#b0a08f`];for(let[e,t]of u.water.entries())for(let{a:n,b:r}of I[e]){if(!s((n[0]+r[0])/2,(n[1]+r[1])/2))continue;c=C(Math.imul(Math.round(n[0]*10),73856093)^Math.round(n[1]*10));let e=Math.hypot(r[0]-n[0],r[1]-n[1]),i=(r[0]-n[0])/e,a=(r[1]-n[1])/e,o=E(t,(n[0]+r[0])/2-a*.5,(n[1]+r[1])/2+i*.5)?1:-1;for(let t=0;t<e;t+=2.3)for(let[e,r,s]of[[.5,.1,1],[-.9,1.2,.85]]){if(c()<.22)continue;let l=e+(c()-.5)*1.3,u=n[0]+i*(t+c()*2)-a*o*l,f=n[1]+a*(t+c()*2)+i*o*l,p=s*w(.75,1.75,c()*c());u<d.x0||u>d.x1||Tn(u,f,1.6)||u9(u,f)||T.push({x:u,y:r+(c()-.5)*.3,z:f,s:[p*w(1.1,1.7,c()),p*w(.7,1.05,c()),p*w(.9,1.3,c())],c:z(D),r:c()*7})}}let O=[`#a89d91`,`#978d85`,`#b5a999`,`#8a827d`,`#9f9488`],k=a.skaly.map(e=>({x:e[0],y:e[1],z:e[2],s:[e[3],e[4],e[5]],c:O[e[6]],r:e[7]}));for(let e of k)e.y<22&&l.push({a:[e.x-e.s[0]*.45,e.z+1.5],b:[e.x+e.s[0]*.45,e.z+1.5],r:2.8,y0:e.y-12,y1:e.y+8});yield*r(rt[0],ht,T.filter((e,t)=>t%2)),yield*r(rt[1],ht,T.filter((e,t)=>!(t%2)));for(let e of[0,1,2])yield*r(rt[2+e],ht,k.filter((t,n)=>n%3===e))}{let e=new Map;for(let t of V){let n=uw(t.x,t.z),r=gi[Math.floor(n*9973)%4],i=[dk(t.x,t.z),r,dw(r,n)].join(`|`);e.get(i)?.push(t)??e.set(i,[t])}for(let[t,n]of e){let[e,r,a]=t.split(`|`),o=ge(_w(r,+a).g,n.length,Et);n.forEach((e,t)=>{nn(o,t,e.x,e.y+.06,e.z,e.r),o.setColorAt(t,ck.set(e.lak))}),o.computeBoundingSphere(),o.frustumCulled=!0,i.remove(o),o.matrixAutoUpdate=!1,S(e).add(o)}}{let e=new Map;for(let t of a.auta){let n=dk(t[0],t[1])+`|`+t[3]+`|`+dw(_i[t[3]],uw(t[0],t[1]));e.get(n)?.push(t)??e.set(n,[t])}for(let[t,n]of e){yield;let e=_i[n[0][3]],r=+t.split(`|`)[2],a=_w(e,r),o=ge(a.g,n.length,Et),s=a.d/2,c=n[0][3]>5,u=c?1.27:.95;n.forEach(([t,n,i,,a],d)=>{let f=c?s*.7:1.8,p=Math.sin(i),m=Math.cos(i),h=Y(t+p*f,n+m*f),g=Y(t-p*f,n-m*f);nn(o,d,t,(g+h)/2+.06,n,i,Math.atan2(h-g,2*f)),l.push({a:[t-p*(s-u+.03),n-m*(s-u+.03)],b:[t+p*(s-u+.03),n+m*(s-u+.03)],r:u,y0:g-2,y1:h+3}),o.setColorAt(d,ck.set(fw(e,r,uw(n,t),yi[a]))),N(t,n,u*2,s*2,-i,c?3:1.3)}),o.computeBoundingSphere(),o.frustumCulled=!0,i.remove(o),o.matrixAutoUpdate=!1,S(t.split(`|`)[0]).add(o)}}{let e=new Map;for(let t of a.kont??[]){let n=dk(t[0],t[1]);e.get(n)?.push(t)??e.set(n,[t])}for(let[t,n]of e){yield;let e=ge(tn,n.reduce((e,t)=>e+t[3],0),wt),r=0;for(let[t,i,a,o,s]of n){let n=Math.sin(a),c=Math.cos(a),u=Math.max(Y(t,i),(Y(t+n*5,i+c*5)+Y(t-n*5,i-c*5))/2)+.05,d=C(s);for(let n=0;n<o;n++)nn(e,r,t,u+n*2.6,i,a),e.setColorAt(r++,ck.set(o9[d()*o9.length|0]));l.push({a:[t-n*4.8,i-c*4.8],b:[t+n*4.8,i+c*4.8],r:1.24,y0:u-2,y1:u+o*2.6}),N(t,i,2.44,12.1,-a,o*2.6)}e.computeBoundingSphere(),e.frustumCulled=!0,i.remove(e),e.matrixAutoUpdate=!1,S(t).add(e)}}let rn=[`#b8452f`,`#d8b25a`,`#3d6f8e`,`#e3ddd0`,`#5d7d4b`,`#7a4a78`],an=(e,t,n,r)=>{h(e,n,.3,t);let i=1.15,a=z(rn),o=Math.sin(r),s=Math.cos(r);for(let a of[-.13,.13])P.box(e+s*a*i,t,n-o*a*i,.2*i,.8*i,.24*i,`#2a2f3a`,r);P.box(e,t+.78*i,n,.56*i,.66*i,.32*i,a,r,.85),P.box(e,t+1.46*i,n,.27*i,.28*i,.27*i,`#d9a988`,r),P.box(e,t+1.68*i,n,.31*i,.12*i,.31*i,`#3a2a20`,r)};if(g)for(let[e,t]of[[30,1],[32,.4],[71,-1.5],[96,1.6],[118,0],[119.2,.7],[140,-1]]){let n=ar(e,t,0);an(n[0],13.02,n[2],c()*6)}for(let[e,t,n]of a.lide)an(e,Y(e,t),t,n),N(e,t,.7,.5,0,1.9);yield*O(P,U.plain),ex&&L.p.length&&(yield*O(L,Ct)),yield*O(te,U.plain),R.p.length&&(yield*O(R,pt,!1)),F.p.length&&(yield*O(F,U.glow,!1))}let on=xn.map((e,t)=>{let n=gD(t),r=v({vertexColors:!0}),a=e=>{let t=new Em(e,r);return t.castShadow=t.receiveShadow=!0,t},o=a(n.lod),s=e.land.map(({a:e,ya:t,b:r},i)=>{let s=a(n.rampa);return s.rotation.order=`YXZ`,s.position.set(0,_n+.03,(i?1:-1)*9.45),s.rotation.y=i?0:Math.PI,o.add(s),{r:s,dole:-Math.atan2(t-_n,Math.hypot(r[0]-e[0],r[1]-e[1]))-.02,kde:i}});return o.rotation.y=Math.atan2(e.d[0],e.d[1]),i.add(o),{f:e,pluj:()=>{o.position.set(e.x,0,e.z);for(let{r:t,dole:n,kde:r}of s)t.rotation.x=w(n,-.62,T(0,5,r?e.run-e.s:e.s))}}}),sn=new _D(ge,e=>{let t=new uk;return e(t),t.geo()},vt);for(let e of[...rO,`naves`,`kloub`])lw[e].forEach((t,n)=>sn.druh(e+n,200,_w(e,n).g));for(let[e,t]of Object.entries(pD))t.forEach((t,n)=>sn.druh(e+n,60,gw(t.f)));let cn=v({vertexColors:!0,roughness:.7});ex&&(cn.defines={...cn.defines,K_JEMNE:``});for(let[e,t]of Object.entries(mD))t.forEach((t,n)=>sn.druh(e+n,6,gw(t.f,t.lak),cn));for(let[e,t]of Object.entries(nO))sn.druh(e,[`zavora`,`vystraha`].includes(e)?120:90,t,e===`vystraha`?new cm({vertexColors:!0,color:new Q(2.2,2.2,2.2)}):e===`brazda`?v({vertexColors:!0,roughness:.6}):wt);{let e=new cm({vertexColors:!0,color:new Q(1.7,1.7,1.7)}),t=e=>new cm({vertexColors:!0,color:new Q(e,e,e),transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201}),n=t(.75),r=t(.3),i=(e,t)=>{let n=[],r=[],i=new Q(t),a=(t,a)=>{let o=t/18*Math.PI*2,s=a/5,c=(1-s)**2.2;n.push(Math.cos(o)*s*e,0,Math.sin(o)*s*e),r.push(i.r*c,i.g*c,i.b*c)};for(let e=0;e<18;e++)for(let t=0;t<5;t++)a(e,t),a(e+1,t+1),a(e,t+1),a(e,t),a(e+1,t),a(e+1,t+1);let o=new Cp;return o.setAttribute(`position`,new lp(n,3)),o.setAttribute(`color`,new lp(r,3)),o};for(let t of[0,1]){for(let n of[`kombi`,`dodavka`])sn.druh(`majak-`+n+t,40,gw(e=>mS(e,n,t)),e,!1);let a=t?`#ff2a18`:`#1f7dff`;sn.druh(`zare`+t,60,i(1.7,a),n,!1),sn.druh(`zareZem`+t,60,i(4.6,a),r,!1)}}r&&sn.druh(`svetla`,12,e=>{let t=e;t.p.push(..._t.p),t.uv.push(..._t.uv),t.c.push(..._t.c)},new cm({vertexColors:!0,color:new Q(3,3,3)}));let ln=(e,t)=>B(e,t)&&!!ct(Math.floor((e-d.x0)/lk),Math.floor((t-d.z0)/lk)),un=wD(sn,ln,()=>!dr||dr.all,r?(e,t,n,r,i,o,s)=>{e>=12||(s||sn.dej(`svetla`,t,n,r,Math.atan2(i,o),0,`#ffffff`),a.u.heads.value[e].set(s?1e5:t+i*1.6,r+o*1.6,i,o),a.u.headY.value[e]=n)}:void 0),dn=un.movers,fn=v({vertexColors:!0,roughness:.95});fn.defines={...fn.defines,K_HOLY:``,...ex?{K_JEMNE:``}:{}};let mn=gO(i,s,fn,v({vertexColors:!0,roughness:.9}),a.u.uTime);for(let e of[at,ot,st,ut,dt,fn])e.defines={...e.defines,K_STROM:``};let hn=v({vertexColors:!0,roughness:.9});hn.defines={...hn.defines,K_CISTE:``,...ex?{K_JEMNE:``}:{}};let gn=CO(i,hn),yn=function*(){for(let e of y.values())yield*e.zav},bn=new rh(new Float32Array(1),1),Sn=new Map,Cn=e=>{let t=Sn.get(e);if(!t){let n=uO[e];(t=_w(n.k,n.va).g.clone()).setAttribute(`natoc`,bn),Sn.set(e,t)}return t},wn=`osobni`,En=ge(Cn(wn),1,vt);En.setColorAt(0,ck.set(uO[wn].lak)),En.visible=!1;let er=e=>{En.visible=!0,e.vuz&&e.vuz!==wn&&(wn=e.vuz,En.geometry=Cn(wn),En.setColorAt(0,ck.set(uO[wn].lak)),En.instanceColor.needsUpdate=!0),bn.setX(0,e.kola??0),bn.needsUpdate=!0,me.position.set(e.x,e.y+.05,e.z),me.rotation.set(-e.pitch,e.yaw,e.roll,`YXZ`),me.updateMatrix(),En.setMatrixAt(0,me.matrix),En.instanceMatrix.needsUpdate=!0},ir=e=>{let t={k:e,cells:new Map,always:[],solids:[],own:[],zav:[]};return b=t,l=t.solids,m=t.zav,t},or=e=>{y.set(e.k,e),s.add(e.solids);for(let t of e.always)i.add(t)},lr=e=>{y.delete(e.k),s.remove(e.solids);for(let t of e.always)i.remove(t);for(let t of e.cells.values())i.remove(t),t.traverse(e=>{e instanceof dh&&e.dispose()});for(let t of e.own)t.dispose()};if(!g){let e=ir(`vse`);for(let e of an(u.buildings,m5(),()=>!0));or(e)}let ur=e=>{let[t,n]=e.split(`,`).map(Number);return[d.x0+t*600,d.z0+n*600,d.x0+(t+1)*600,d.z0+(n+1)*600]},dr=g?new y5({has:e=>y.has(e),drop:e=>lr(y.get(e)),*make(e){let t=ur(e),n=rn(e),r=ir(e);yield*an(n.b,n,(e,n)=>e>=t[0]&&e<t[2]&&n>=t[1]&&n<t[3],t),or(r)}}):null,mr=(e,t,n,r)=>{if(!dr)return!0;let i=dr.step(e,t,n,r);return lt(e,t,dr.all?1e9:1300),i};if(r){let e=new pv;e.setAttribute(`position`,new lp([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e.setAttribute(`o`,new rh(new Float32Array(ue.flat()),3)),e.setAttribute(`k`,new rh(new Float32Array(o.flatMap(e=>e.c.toArray())),3)),e.instanceCount=ue.length;let t=new Em(e,new b1({transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute vec3 o,k; varying vec2 p; varying vec3 c; void main(){ p=position.xy; c=k; vec4 v=viewMatrix*vec4(o,1.); v.xy+=p*4.2; v.z+=1.; gl_Position=projectionMatrix*v; }`,fragmentShader:`varying vec2 p; varying vec3 c; void main(){ float d=length(p); float a=pow(max(0.,1.-d),2.5); gl_FragColor=vec4(c*a*.34,1.); }`}));t.frustumCulled=!1,i.add(t);for(let e of[-1,1]){let t=ar(112,e*9,6),n=ar(158,0,52),r=new sv(`#5fc4ff`,5200,110,.42,.8,1.75);r.position.set(...t),r.target.position.set(...n),i.add(r,r.target)}}a.bake(e,o,(()=>{let e=EO(A,!1,!1);return e.colorSpace=``,e.generateMipmaps=!1,e.minFilter=Ca,e})());let hr=new du(8,8,{type:oo}),_r=[new em(new Z(0,1,0),-.05)],vr=new mu().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);return{scene:i,lights:a,focus:ie,fresh:re,reflect:(t,r,o,s)=>{(hr.width!==r||hr.height!==o)&&hr.setSize(r,o);let c=t.clone();c.layers.set(0),c.position.y*=-1,c.up.set(0,-1,0),c.lookAt(s.x,-s.y,s.z),c.updateMatrixWorld(!0),e.shadowMap.autoUpdate=!1,a.u.reflT.value=null;let l=i.background;n||(i.background=null),ae.visible=!1,e.clippingPlanes=_r,e.setRenderTarget(hr),e.setClearColor(i.userData.sky??0,1),e.clear(),e.render(i,c),i.background=l,e.clippingPlanes=[],e.shadowMap.autoUpdate=!0,ae.visible=!0,a.u.reflT.value=hr.texture,a.u.reflM.value.copy(vr).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse)},stream:mr,grid:s,get solids(){return[...y.values()].flatMap(e=>e.solids)},loadAll:async()=>{await dr?.loadAll()},data:async()=>{await dr?.data()},get stav(){return dr?.stav},movers:dn,prov:un,bodies:un.bodies,player:er,clovek:gn,ready:ln,update(e,t,n){a.u.uTime.value=e;let r=a.u.uSnow.value>.5;dt.visible=r,st.visible=ut.visible=!r,mn(r,ln);for(let e of on)e.pluj();un.update(e,t,yn(),n)}}}var hk=[`leto`,`sychravo`,`zima`],gk=`tybor.pocasi`;function _k(){let e={now:hk.find(e=>e===localStorage.getItem(gk))??`leto`},t=document.querySelector(`#sky`),n=[...t.querySelectorAll(`button`)],r=t=>{e.now=t,localStorage.setItem(gk,t);for(let e of n)e.setAttribute(`aria-pressed`,String(e.dataset.w===t))};for(let e of n)e.onclick=()=>{r(e.dataset.w),e.blur()};return addEventListener(`keydown`,t=>{t.code!==`KeyP`||t.repeat||t.metaKey||t.ctrlKey||t.altKey||r(hk[(hk.indexOf(e.now)+1)%hk.length])}),t.hidden=!1,r(e.now),e}var vk=[`residential`,`unclassified`],yk=`M nebo Esc zavřít mapu`,bk=`tybor.hlasitost`,xk=6,Sk=95,Ck=[[76,1],[76,1],[76,2],[76,1],[76,1],[76,2],[76,1],[79,1],[72,1.5],[74,.5],[76,4],[77,1],[77,1],[77,1.5],[77,.5],[77,1],[76,1],[76,1],[76,.5],[76,.5],[76,1],[74,1],[74,1],[76,1],[74,2],[79,2],[76,1],[76,1],[76,2],[76,1],[76,1],[76,2],[76,1],[79,1],[72,1.5],[74,.5],[76,4],[77,1],[77,1],[77,1.5],[77,.5],[77,1],[76,1],[76,1],[76,.5],[76,.5],[79,1],[79,1],[77,1],[74,1],[72,4]],wk=.29;function Tk(e){let t=e.createGain(),n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=6;let r=t=>{let n=e.createBuffer(1,e.sampleRate*3,e.sampleRate),r=n.getChannelData(0),i=0;for(let e=0;e<r.length;e++){let n=Math.random()*2-1;i=(i+.02*n)/1.02,r[e]=t?i*3.5:n}return n},i=r(!1),a=r(!0);{let r=e.createBiquadFilter();r.type=`highpass`,r.frequency.value=45,t.connect(r).connect(n),n.connect(e.destination)}let o=(t,n,r=.07)=>t.setTargetAtTime(n,e.currentTime,r),s=t=>{let n=e.createBufferSource();return n.buffer=t,n.loop=!0,n.start(0,Math.random()*2),n},c=(t,n,r=.7)=>{let i=e.createBiquadFilter();return i.type=t,i.frequency.value=n,i.Q.value=r,i},l=(t=0)=>{let n=e.createGain();return n.gain.value=t,n},u=()=>{let n=e.createStereoPanner();return n.connect(t),n},d=()=>{let t=u(),n=e.createOscillator(),r=e.createOscillator(),a=c(`lowpass`,300,1.2),d=l(),f=c(`bandpass`,650,.6),p=l(),m=e.createOscillator(),h=l(5);n.type=`sawtooth`,r.type=`square`;let g=l(.3);n.connect(a),r.connect(g).connect(a),a.connect(d).connect(t),s(i).connect(f).connect(p).connect(t),m.frequency.value=13,m.connect(h),h.connect(n.detune);for(let e of[n,r,m])e.start();return(e,i,s,c,l)=>{o(n.frequency,e),o(r.frequency,e/2),o(a.frequency,i),o(d.gain,s),o(p.gain,c),o(t.pan,l)}},f=d(),p=Array.from({length:xk},()=>({v:d(),m:null})),m=t=>{let n=u(),r=e.createOscillator(),i=c(`lowpass`,2100),a=l();return r.type=`sawtooth`,r.connect(i).connect(a).connect(n),r.start(),(i,s)=>{let c=(e.currentTime*.42+t)%1;o(r.frequency,560+760*(c<.4?c/.4:1-(c-.4)/.6),.02),o(a.gain,i,.12),o(n.pan,s)}},h=m(0),g=m(.37),_=u(),v=c(`lowpass`,210),y=l();s(a).connect(v).connect(y).connect(_);let b=0,x=(t,n,r,a,o,s)=>{let u=e.createBufferSource(),d=c(r,a,1.4),f=l();u.buffer=i,f.gain.setValueAtTime(0,n),f.gain.linearRampToValueAtTime(o,n+.004),f.gain.exponentialRampToValueAtTime(1e-4,n+s),u.connect(d).connect(f).connect(t),u.start(n,Math.random()*2,s+.02)},S=u(),C=l();C.connect(S);let w=0,T=0,E=0,D=(t,n,r)=>{let i=440*2**((n-69)/12);for(let[n,a,o]of[[1,.2,.9],[2.76,.08,.4],[5.4,.035,.18]]){let s=e.createOscillator(),c=l(),u=Math.min(1.6,o*(.7+r*.4));s.frequency.value=i*n,c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(a,t+.005),c.gain.exponentialRampToValueAtTime(1e-4,t+u),s.connect(c).connect(C),s.start(t),s.stop(t+u+.02)}},O=e.currentTime;return{ctx:e,hlavni:t,krok({car:t,pesky:n,YAW:r,movers:i,bodies:a}){let s=n??t,c=e.currentTime,l=Math.min(.1,Math.max(0,c-O));O=c;let u=(e,t,n)=>Math.max(-.85,Math.min(.85,((e-s.x)*Math.cos(r)-(t-s.z)*Math.sin(r))/Math.max(n,12)*.85));{let e=t.speed*3.6,r=[0,16,32,52,78,150],i=0;for(;i<4&&e>r[i+1];)i++;let a=(e-r[i])/(r[i+1]-r[i]),o=t.vuz===`jezisek`?.6:t.vuz===`dodavka`?.75:1;f((68+(i?34+a*66:a*100))*o,420+a*480+e*5,n?0:.028+Math.min(1,e/40)*.042,n?0:Math.min(.05,e*6e-4),0)}let d=i.filter(e=>e.x<9e5).map(e=>({m:e,d:Math.hypot(e.x-s.x,e.z-s.z)})).filter(e=>e.d<Sk).sort((e,t)=>e.d-t.d).slice(0,xk);for(let e of p)e.m&&!d.some(t=>t.m===e.m)&&(e.m=null);for(let e of d)if(!p.some(t=>t.m===e.m)){let t=p.find(e=>!e.m);t&&(t.m=e.m)}for(let e of p){let t=e.m;if(!t){e.v(60,200,0,0,0);continue}let n=Math.hypot(t.x-s.x,t.z-s.z),r=!!t.k&&hi[t.k].d>5.6,i=((t.x-s.x)*(t.dx*t.v-s.vx)+(t.z-s.z)*(t.dz*t.v-s.vz))/Math.max(n,1),a=1-Math.max(-30,Math.min(30,i))/170,o=1/(1+(n/14)**2)*Math.min(1,(Sk-n)/25),c=t.v*3.6;e.v((r?48:74)*(1+c/75)*a,r?420:460+c*4,o*(r?.15:.06),o*Math.min(.16,c*(r?.004:.0028)),u(t.x,t.z,n))}{let e=Math.hypot(t.x-s.x,t.z-s.z);h(t.majaky&&e<330?.035/(1+(e/60)**2)*Math.min(1,(330-e)/80):0,e>3?u(t.x,t.z,e):0)}{let e=null,t=330;for(let n of i)if(n.policie&&n.majaky&&n.x<9e5){let r=Math.hypot(n.x-s.x,n.z-s.z);r<t&&(t=r,e=n)}g(e?.085/(1+(t/105)**2)*Math.min(1,(330-t)/80):0,e?u(e.x,e.z,t):0)}{let e=null,t=620;for(let n of a)if(n.vlak){let r=Math.hypot((n.a[0]+n.b[0])/2-s.x,(n.a[1]+n.b[1])/2-s.z);r<t&&(t=r,e=n)}let n=e?Math.hypot(e.vx,e.vz):0,r=e?1/(1+(t/190)**2)*Math.min(1,(620-t)/150):0;if(o(y.gain,r*(.08+Math.min(1,n/14)*.75),.3),o(v.frequency,210+330*r,.3),e&&o(_.pan,u((e.a[0]+e.b[0])/2,(e.a[1]+e.b[1])/2,t),.3),n>1&&r>.02&&(b+=n*l)>13){b%=13;for(let e of[0,2.4/n])x(_,c+.02+e,`bandpass`,420,r*.7,.09)}}{let e=t.vuz===`jezisek`&&t.speed>1.5?.5:0;if(e&&!E&&T<c&&(T=c+.05),E=e,o(C.gain,e,e?.08:.35),e)for(T<c-.3&&(T=c+.02);T<c+.25;){let[e,t]=Ck[w];D(T,e,t);for(let e=0;e<t;e+=.5)x(C,T+e*wk,`highpass`,6800,e%1?.07:.14,.07);T+=t*wk,w=(w+1)%Ck.length}}}}}var Ek=document.querySelector(`#c`),eA=document.querySelector(`#err`),tA=new h8({canvas:Ek,antialias:!1,powerPreference:`high-performance`});tA.shadowMap.enabled=!0,tA.shadowMap.type=1,tA.toneMapping=0,tA.outputColorSpace=mc,tA.setPixelRatio(Math.min(2,devicePixelRatio));var nA={pixel:function(e){let t=mk(e,{zone:`#5c5c63`,grass:`#4a5b3a`,meadow:`#5a6540`,forest:`#3a4a34`,asphalt:`#4d4c55`,slab:`#857d78`,yard:`#6d655e`,gravel:`#6b625b`,line:`#d8d2c0`,plaster:[`#c9a27c`,`#b98a6d`,`#a8a08e`,`#c4b48f`,`#9c7f77`,`#b5a9a0`],tile:[`#a04a35`,`#8c4334`,`#b0573a`],slate:[`#4f5666`,`#5a5560`],leaf:[`#4f6b3c`,`#5e7a3e`,`#3f5c3f`,`#7a7438`],bloom:[`#6f7f45`,`#8a6a3a`,`#5f7450`]},!0,1),n=t.scene;n.background=new Q(`#050a16`),n.userData.sky=860994,n.add(new b0(`#3f6bc0`,`#1a2036`,.8));let r=new fv(`#6f97e8`,.95);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.bias=-6e-4,r.shadow.normalBias=.25,n.add(r,r.target);let i=50*Math.PI/180,a=new Z(0,Math.sin(i),Math.cos(i)),o=new uv(-1,1,1,-1,1,900),s=new Z(-26,8,136),c=[2.5,3.5,5,7,10],l=2,u=3,d=8,f=8,p=new du(8,8,{type:oo,magFilter:ba,minFilter:ba});p.depthTexture=new bh(8,8,io);let m=new du(8,8,{magFilter:ba,minFilter:ba}),h=new X,g={c:{value:p.texture},d:{value:p.depthTexture},s:{value:h},org:{value:new X}},_=fx(g,`uniform sampler2D c,d; uniform vec2 s,org;
    float D(vec2 o){ return texture2D(d,uv0+o/s).r*899.; }
    float bay(vec2 p){ ivec2 i=ivec2(mod(p,4.)); int m[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5); return (float(m[i.y*4+i.x])+.5)/16.-.5; }
    void main(){ vec3 col=min(texture2D(c,uv0).rgb,vec3(6.)); float z=D(vec2(0.)),l=D(vec2(-1,0)),r=D(vec2(1,0)),t=D(vec2(0,1)),b=D(vec2(0,-1));
      float far=max(max(l-z,r-z),t-z); float sil=smoothstep(.9,1.8,far); float cv=min(z*2.-l-r,z*2.-t-b);
      float ridge=smoothstep(.10,.30,max(l+r,t+b)*.5-z)*(1.-sil); float cre=smoothstep(.12,.4,z-min(l+r,t+b)*.5);
      col*=1.-.62*sil; col*=1.+.35*ridge; col*=1.-.28*cre;
      vec3 bl=vec3(0.); float tw=0.; for(int i=0;i<44;i++){ float f=(float(i)+.5)/44.; float a=float(i)*2.39996; vec2 o=vec2(cos(a),sin(a))*sqrt(f)*20.; float k=1.-f*.85; bl+=max(min(texture2D(c,uv0+o/s).rgb,vec3(4.))-.55,0.)*k; tw+=k; } col+=bl/tw*.75;
      vec2 v=uv0-.5; col*=1.-dot(v,v)*.85;
      col*=1.75; col=col*(1.+col*.12)/(1.+col*.62); // filmová křivka
      col=mix(vec3(dot(col,vec3(.3,.55,.15))),col,1.22); col=max(col,0.); col=pow(col,vec3(1./2.2));
      col=col*.965+vec3(.012,.022,.045);
      float n=30.; col=floor(col*n+.5+bay(gl_FragCoord.xy+org)*.7)/n; gl_FragColor=vec4(col,1.); }`),v=fx({c:{value:m.texture},s:{value:h},k:{value:1}},`uniform sampler2D c; uniform vec2 s; uniform float k; void main(){ gl_FragColor=vec4(texelFetch(c,ivec2(gl_FragCoord.xy/k),0).rgb,1.); }`),y=new Z(1,0,0),b=new Z(0,Math.cos(i),-Math.sin(i)),x=new Z;return t.lights.u.uV.value.copy(a),t.lights.u.reflK.value=.72,{resize(t,n){let r=e.getPixelRatio();u=Math.max(1,Math.round((t>1500?3:t>700?2.5:2)*r)),d=Math.ceil(t*r/u),f=Math.ceil(n*r/u),p.setSize(d,f),m.setSize(d,f),h.set(d,f),v.uniforms.k.value=u},pan(t,n){let r=e.getPixelRatio()/u/c[l];s.x-=t*r,s.z-=n*r/Math.sin(i),px(s,30)},zoom(e){l=Math.min(c.length-1,Math.max(0,l-Math.sign(e)))},render(i){t.update(i);let u=1/c[l],h=Math.round(x.copy(s).dot(y)/u)*u,S=Math.round(s.dot(b)/u)*u,C=s.dot(a);x.set(0,0,0).addScaledVector(y,h).addScaledVector(b,S).addScaledVector(a,C),g.org.value.set(Math.round(h/u)&3,Math.round(S/u)&3),o.left=-d*u/2,o.right=d*u/2,o.top=f*u/2,o.bottom=-f*u/2,o.position.copy(x).addScaledVector(a,420),o.lookAt(x),o.updateProjectionMatrix(),o.updateMatrixWorld();let w=Math.max(d,f*1.3)*u*.62+20;r.target.position.copy(x),r.position.copy(x).add(new Z(-150,210,-60)),Object.assign(r.shadow.camera,{left:-w,right:w,top:w,bottom:-w,near:1,far:620}),r.shadow.camera.updateProjectionMatrix(),t.focus(x.x,x.z,Math.max(d,f)*u*.6+90),t.reflect(o,d,f,x),e.setRenderTarget(p),e.render(n,o),dx(e,_,m),dx(e,v,null)}}},mini:function(e){let t=mk(e,{zone:`#a3a3a2`,grass:`#6f9f45`,meadow:`#86ab4c`,forest:`#578643`,asphalt:`#8d8680`,slab:`#d8c6a8`,yard:`#cdb999`,gravel:`#9d8f7f`,line:`#f4efe2`,plaster:[`#f0d3a4`,`#f3e2c2`,`#e8bd8c`,`#f6ead4`,`#e3a582`,`#ead9b8`,`#d9d2bd`,`#efc9a0`],tile:[`#e58565`,`#dc7356`,`#ee9a74`,`#d0674e`],slate:[`#6d9c94`,`#7d95ad`,`#b8604e`],leaf:[`#5f9c38`,`#7ab541`,`#4a8a42`,`#3f8258`,`#8cc04a`,`#5aa04a`,`#69a845`,`#6fae3c`,`#4f9450`,`#3c8650`,`#84b544`,`#55a052`],bloom:[`#f7cf3a`,`#e8483c`,`#fbf6ea`,`#e0563f`,`#f08fb0`,`#8f7bd6`],...ex?tx:{}},!1,0),n=t.scene;n.background=new Q(`#a9d3ec`),n.userData.sky=4167892;let r=new d2(e);n.environmentIntensity=.45,n.environment=r.fromScene(new w8,.04).texture;let i=new b0(`#d6e8ff`,`#8f9a62`,.72);n.add(i);let a=_k(),o=(e,t)=>[new Q(e),new Q(t)],s=o(`#a9d3ec`,`#8b969d`),c=o(`#3f98d4`,`#76828a`),l=o(`#fff0d2`,`#c9d6e2`),f=o(`#d6e8ff`,`#bccad6`),p=o(`#8f9a62`,`#6c716a`),m=new Q,h=+(a.now===`sychravo`),g=+(a.now===`zima`),_=[`#c3d2de`,`#6f8b9c`,`#f3f4ff`,`#dfe9f8`,`#a9b2bd`].map(e=>new Q(e)),v=new fv(`#fff0d2`,3.8);v.castShadow=!0,v.shadow.mapSize.set(3072,3072),v.shadow.bias=-4e-4,v.shadow.normalBias=.18,v.shadow.radius=ex?1:2.6,n.add(v,v.target);let y=new av(22,1,40,1500),b=new Z,x=xx(),S=S8(),C=new pi(t.grid,t.bodies,[S.x,S.z]),E=ux(),D=vx(),O=E8(),k=mi(()=>{A?C.naSilnici():C.toRoad(),z=!1},()=>{j=performance.now()}),A=null,j=-1e9,M=!0,N=0,P=0,F=!1,ee=!1,te=x.pitch*Math.PI/180,I=0,L=x.near,ne=0,R=0,z=!1,B=!g8,re=!1,ie=0,ae=0,V=1,oe=1,H=new X,se=new Z(-140,285,55),ce=new Z(0,1,0).cross(se).normalize(),le=se.clone().cross(ce).normalize(),U=[1.25,1.12,1,.9,.8],ue=0,de=0,fe=0,pe=new Z,W=new Z,G={type:oo},me=new du(8,8,{...G,samples:2});me.depthTexture=new bh(8,8,io);let he=new du(8,8),ge=new du(8,8,G),K=new du(8,8,G),_e=new X,q={c:{value:me.texture},d:{value:me.depthTexture},a:{value:he.texture},s:{value:_e},nf:{value:new X(40,1500)},foc:{value:400},uGloom:t.lights.u.uGloom,uSnow:t.lights.u.uSnow,tn:{value:new X}},J=fx(q,`uniform sampler2D d; uniform vec2 s,nf; float Z(vec2 p){ float q=texture2D(d,p).r; return nf.x*nf.y/(nf.y-q*(nf.y-nf.x)); }
uniform vec2 tn; // poloha se počítá vždy ze středu skutečného pixelu, jinak vznikají pruhy podle velikosti okna
    vec3 P(ivec2 i){ i=clamp(i,ivec2(0),ivec2(s)-1); float q=texelFetch(d,i,0).r; return vec3(((vec2(i)+.5)/s*2.-1.)*tn,-1.)*(nf.x*nf.y/(nf.y-q*(nf.y-nf.x))); }
    void main(){ ivec2 c0=ivec2(uv0*s); vec3 p=P(c0),dx=P(c0+ivec2(1,0))-p, dx2=p-P(c0-ivec2(1,0)), dy=P(c0+ivec2(0,1))-p, dy2=p-P(c0-ivec2(0,1));
      vec3 n=normalize(cross(abs(dx.z)<abs(dx2.z)?dx:dx2,abs(dy.z)<abs(dy2.z)?dy:dy2)); float o=0.; ivec2 g=ivec2(gl_FragCoord.xy)&3; float r0=float((g.x*5+g.y*7+((g.x&g.y)<<1))&15)/16.*6.283;
      for(int i=0;i<14;i++){ float f=(float(i)+.5)/14.; float a=r0+float(i)*2.4; float rr=mix(.4,5.,f*f); vec2 q=uv0+vec2(cos(a),sin(a))*rr/(p.z*-1.)/tn*.5; vec3 v=P(ivec2(floor(q*s)))-p; float l=length(v); o+=max(0.,dot(v/l,n)-.12)*smoothstep(7.,1.,l); }
      gl_FragColor=vec4(vec3(1.-o/14.*2.),1.); }`),ve=fx(q,`uniform sampler2D d; uniform vec2 s,nf; float Z(vec2 p){ float q=texture2D(d,p).r; return nf.x*nf.y/(nf.y-q*(nf.y-nf.x)); }
uniform sampler2D c,a; uniform float foc,uGloom; void main(){ float o=0.; ivec2 m=textureSize(a,0)-1,b=ivec2(uv0*vec2(m+1)-1.5); for(int i=0;i<16;i++) o+=texelFetch(a,clamp(b+ivec2(i&3,i>>2),ivec2(0),m),0).r; o/=16.;
      float z=Z(uv0); float co=clamp((z-foc)/z*.020,-.0075,.0075)*s.y; vec3 q=min(texture2D(c,uv0).rgb,vec3(8.)); q*=mix(vec3(.34,.25,.28),vec3(1.),clamp(o,0.,1.)); q=mix(q,vec3(.43,.48,.52),uGloom*(1.-exp(-max(0.,z-foc*.82)/230.))); gl_FragColor=vec4(q,co); }`),ye=ex?fx(q,`uniform sampler2D d; uniform vec2 s,nf; float Z(vec2 p){ float q=texture2D(d,p).r; return nf.x*nf.y/(nf.y-q*(nf.y-nf.x)); }
`+ox):null,be=new hx(ge.texture),xe=new du(8,8,{...G,depthBuffer:!1}),Se=fx({c:{value:K.texture},s:{value:_e}},`uniform sampler2D c; uniform vec2 s; void main(){ vec3 b=vec3(0.); for(int i=0;i<32;i++){ float a=float(i)*2.4,r=sqrt((float(i)+.5)/32.)*s.y*.03; b+=max(texture2D(c,uv0+vec2(cos(a),sin(a))*r/s).rgb-.9,0.); } gl_FragColor=vec4(b/32.,1.); }`),Ce=fx({uGloom:t.lights.u.uGloom,c:{value:K.texture},g:{value:xe.texture},s:{value:_e}},`uniform sampler2D c,g; uniform float uGloom; uniform vec2 s; vec3 A(vec3 x){ return clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.); }
    void main(){ vec3 q=texture2D(c,uv0).rgb; vec2 e=1./s; vec3 bl=(texture2D(c,uv0+vec2(e.x,0.)).rgb+texture2D(c,uv0-vec2(e.x,0.)).rgb+texture2D(c,uv0+vec2(0.,e.y)).rgb+texture2D(c,uv0-vec2(0.,e.y)).rgb)*.25; q=max(q+clamp((q-bl)*.45,-.12,.12),0.); q+=texture2D(g,uv0).rgb*.35;
      q=A(q*mix(.66,.47,uGloom)); float l=dot(q,vec3(.3,.59,.11)); q=mix(vec3(l),mix(vec3(0.),q,1.),1.13); q=mix(q,q*q*(3.-2.*q),.42); q*=vec3(1.005,1.,.985); float gy=dot(q,vec3(.3,.59,.11)); q=mix(q,mix(vec3(gy),q,.58)*vec3(.95,1.,1.05),uGloom); vec2 v=uv0-.5; q*=1.-dot(v,v)*.6; gl_FragColor=vec4(pow(max(q,0.),vec3(1./2.2)),1.); }`);t.lights.u.uPersp.value=1,t.lights.u.reflK.value=.5,t.lights.u.uGloss.value=+!ex,t.lights.u.uSun.value.set(-140,285,55).normalize();let we=()=>{A=null,I=C.yaw+Math.PI,b.set(C.x,C.y,C.z),H.set(0,0),z=!1,et=`skok`,re=!1,B&&(L=260)},Te=e=>{let t=Math.sin(I),n=Math.cos(I),r=[28,20,13];for(let e=78;e>=x.pitch;e-=8)r.unshift(e);let i=(r,i)=>{let a=r*Math.PI/180,o=i*Math.cos(a),s=Math.tan(a),c=Math.min(2.5,o/4),l=e.y;for(let r=c*.6;r<o;r+=c){let i=e.y+.4+r*s,a=e.x+t*r,o=e.z+n*r;if(Y(a,o)>i-.1||wr(a,o).some(t=>t>e.y+2&&t>l&&t<i+.3)||bt(a,o,e=>(e.y??Y(e.p[0][0],e.p[0][1]))+Math.max(e.hr??0,e.h??e.l*3.2)+.8>i)<=0)return!1;l=i}return!0},a=r.find(e=>i(e,ra.kamera));return F=!1,ee=!1,a===void 0&&(a=[28,20,13,8].find(e=>i(e,ra.podMostem)),F=a!==void 0,ee=!F),a??78},Ee=()=>{if(A){ga(A,C,t.grid)&&(A=null,z=!1);return}if(C.speed>.6)return O.rekni(`Nejdřív zastav`);let e=ha(C,t.grid,t.bodies);if(!e)return O.rekni(`Vedle auta není místo na vystoupení`);C.vx=C.vz=0,A=e,N=x.pitch,z=!1},et=``,tt=document.querySelector(`#load`);C8(C,S),we();let nt=(t,n)=>{V=t,oe=n;let r=Math.min(U[ue],devicePixelRatio);e.setDrawingBufferSize(t,n,r);let i=Math.round(t*r),a=Math.round(n*r);for(let e of[me,ge,K])e.setSize(i,a);he.setSize(i>>1,a>>1),xe.setSize(i>>2,a>>2),_e.set(i,a),be.resize(i,a),y.aspect=t/n,y.updateProjectionMatrix();let o=Math.tan(y.fov*Math.PI/360);q.tn.value.set(o*y.aspect,o)},rt=e.getContext(),it=rt.getExtension(`EXT_disjoint_timer_query_webgl2`),at=null,ot=0,st=e=>{if(it&&at&&rt.getQueryParameter(at,rt.QUERY_RESULT_AVAILABLE)){let e=rt.getQueryParameter(at,rt.QUERY_RESULT)/1e6;e>0&&(ot=ot?ot+(e-ot)*.12:e),rt.deleteQuery(at),at=null}if(!it||at)return e();let t=rt.createQuery();rt.beginQuery(it.TIME_ELAPSED_EXT,t),e(),rt.endQuery(it.TIME_ELAPSED_EXT),at=t},ct=e=>{if(e>.1||(de+=e,++fe<60))return;let t=de/fe;de=fe=0;let n=0;it?t>.0185&&ot>12?n=1:ue&&ot*(U[ue-1]/U[ue])**2<10.5&&(n=-1):t>.0185&&(n=1),n&&ue+n>=0&&ue+n<U.length&&(ue+=n,nt(V,oe))};return{car:C,get uvod(){return B},set uvod(e){B&&!e&&(ie=2.6),B=e},get hotovo(){return re},get podil(){return t.stav?.podil??1},restart(){C8(C,S8()),we()},get kdo(){return A??C},get auto(){return A?C:null},get pesky(){return A},set pesky(e){A=e},get zvuk(){return{car:C,pesky:A,YAW:I,movers:t.movers,bodies:t.bodies}},get solids(){return t.solids},set:x,jump:we,data:t.data,prov:t.prov,loadAll:t.loadAll,get stav(){return t.stav},get scale(){return U[ue]},get gpu(){return ot},get view(){return{dist:L,off:Math.atan2(Math.sin(I-(A??C).yaw-Math.PI),Math.cos(I-(A??C).yaw-Math.PI))*180/Math.PI,free:z}},resize:nt,pan(e,t){if(B)return;let n=2*L*Math.tan(y.fov*Math.PI/360)/innerHeight,r=e*n,i=t*n/Math.sin(te);b.x-=r*Math.cos(I)+i*Math.sin(I),b.z-=i*Math.cos(I)-r*Math.sin(I),z=!0},zoom(){},render(r){re&&r-ne>1&&(ne=r);let o=r-ne,S=Math.min(.05,Math.max(0,o));ne=r;{let e=A??C;if(!t.stream(e.x,e.z,et===`skok`?300:et?60:4,et===`skok`?420:40)){et||=`jizda`,tt.hidden=!1,tt.classList.toggle(`plna`,et===`skok`);return}}et&&(A||C.settle(),et===`skok`&&(b.set(C.x,C.y,C.z),t.fresh()),et=``,tt.hidden=!0),ct(o);let U=B?{gas:0,steer:0,hand:!0}:k();(U.gas||U.steer)&&(z=!1),!B&&performance.now()-j<300&&Ee(),j=-1e9;let ue=!A||t.ready(C.x,C.z);ue&&!M&&C.settle(),M=ue,ue&&C.step(S,A?{gas:0,steer:0,hand:!0}:U),A?.step(S,U,t.grid,t.bodies,C);let de=A??C;A?er(r,C,A):er(r,C),t.player(C),t.clovek(A,S),t.update(r,de,A?C:void 0);let fe=e=>1-Math.exp(-S*e),G=Math.PI/180,we=ie>0?.3:1;ie=Math.max(0,ie-S),ae+=(T(25/3.6,50/3.6,C.speed)-ae)*fe(1.3),L+=((B?260:A?F?ra.podMostem:ra.kamera:w(x.near,x.far,ae))-L)*fe((A||L<60?2.6:5)*we),A&&P++%6==0&&(N=Te(A)),te+=((A?N:x.pitch)*G-te)*fe(A?2.6:8);{let e=L>66?40:Math.max(5,L*.45);Math.abs(e-y.near)>.01&&(y.near=e,q.nf.value.x=e,y.updateProjectionMatrix())}let nt=de.yaw+Math.PI,rt=Math.atan2(Math.sin(nt-I),Math.cos(nt-I));if(B?I+=S*.035:z||(I+=rt*fe(3.6*we)),H.x+=(de.vx*x.lead-H.x)*fe(2.2),H.y+=(de.vz*x.lead-H.y)*fe(2.2),!z){let e=fe(12);b.x+=(de.x+H.x-b.x)*e,b.z+=(de.z+H.y-b.z)*e,b.y+=(de.y+ +!!A-b.y)*fe(5)}b.x=Math.max(d.x0+8,Math.min(d.x1-8,b.x)),b.z=Math.max(d.z0+10,Math.min(d.z1-8,b.z)),t.focus(b.x,b.z,L*1.25+70),pe.set(Math.sin(I)*Math.cos(te),Math.sin(te),Math.cos(I)*Math.cos(te)),q.foc.value=L*.965;let it=+(a.now===`sychravo`);h=Math.abs(it-h)<.002?it:h+(it-h)*fe(1.6),t.lights.u.uGloom.value=h;let at=+(a.now===`zima`);g=Math.abs(at-g)<.002?at:g+(at-g)*fe(1.6),t.lights.u.uSnow.value=g,n.background.lerpColors(...s,h),n.userData.sky=m.lerpColors(...c,h).getHex(),v.color.lerpColors(...l,h),v.intensity=w(3.8,.55,h),i.color.lerpColors(...f,h),i.groundColor.lerpColors(...p,h),i.intensity=w(.72,1.35,h),n.environmentIntensity=w(.45,.4,h),g&&(n.background.lerp(_[0],g),n.userData.sky=m.lerp(_[1],g).getHex(),v.color.lerp(_[2],g),i.color.lerp(_[3],g),i.groundColor.lerp(_[4],g));{let e=t.lights.u.uPruhled.value;e.w+=((A?2.6:0)-e.w)*fe(4),A&&e.set(A.x,A.y+1,A.z,e.w)}y.position.copy(b).addScaledVector(pe,L),y.lookAt(b),y.updateMatrixWorld(),B||(E(y,b,de,V,oe),D(de.x,de.z,I,de.yaw,r,A?C:null),O.kresli(y,I,de,A?C:null,!!A&&ga(A,C,t.grid),V,oe,A&&ee?A:null));let ot=Math.ceil(L*.36*Math.max(1,y.aspect*.8)/10)*10+10,lt=2*ot/3072,ut=b.dot(ce),dt=b.dot(le);v.target.position.copy(b).addScaledVector(ce,Math.round(ut/lt)*lt-ut).addScaledVector(le,Math.round(dt/lt)*lt-dt),v.position.copy(v.target.position).add(se),Object.assign(v.shadow.camera,{left:-ot,right:ot,top:ot,bottom:-ot,near:1,far:800}),v.shadow.camera.updateProjectionMatrix(),y.layers.enable(1);let ft=R++%2==1,Y=1e9,pt=-1e9,mt=1e9,ht=-1e9;for(let e of u.water)for(let t of e)Math.abs(t[0]-b.x)<260&&(mt=Math.min(mt,t[1]),ht=Math.max(ht,t[1]));for(let e of[-1,1])for(let t of[-1,1]){W.set(e,t,.5).unproject(y).sub(y.position);let n=W.y<-.01?y.position.z-W.z*y.position.y/W.y:Math.sign(W.z)*1e9;Y=Math.min(Y,n),pt=Math.max(pt,n)}re=!0,st(()=>{!ex&&(ft||R===1)&&Y<ht+5&&pt>mt-5&&t.reflect(y,Math.round(_e.x/3),Math.round(_e.y/3),b),e.shadowMap.autoUpdate=!ft,e.setRenderTarget(me),e.render(n,y),dx(e,J,he),ye?dx(e,ye,null):(dx(e,ve,ge),be.render(e,K),dx(e,Se,xe),dx(e,Ce,null))})}}}},rA={},iA,aA=()=>{tA.setSize(innerWidth,innerHeight,!1),iA?.resize(innerWidth,innerHeight)},oA=null;Ek.onpointerdown=e=>{oA=[e.clientX,e.clientY],Ek.setPointerCapture(e.pointerId),Ek.classList.add(`drag`)},Ek.onpointermove=e=>{oA&&=(iA.pan(e.clientX-oA[0],e.clientY-oA[1]),[e.clientX,e.clientY])},Ek.onpointerup=Ek.onpointercancel=()=>{oA=null,Ek.classList.remove(`drag`)};var sA=0;Ek.addEventListener(`wheel`,e=>{e.preventDefault(),sA+=e.deltaY,Math.abs(sA)>40&&(iA.zoom(sA),sA=0)},{passive:!1}),addEventListener(`resize`,aA),function(e){try{iA=rA[e]??=nA[e](tA)}catch(e){throw eA.textContent=`Scénu se nepodařilo spustit: `+e.message,e}aA(),e===`pixel`&&(document.querySelector(`#load`).hidden=!0)}(location.hash===`#pixel`?`pixel`:`mini`);var cA={always:!1},lA=function(e,t,n){let r=document.createElement(`div`);r.id=`map`,r.hidden=!0,r.setAttribute(`role`,`dialog`),r.setAttribute(`aria-label`,`Mapa`),r.innerHTML=`<div class="sheet"><canvas></canvas><canvas></canvas></div><p>`+yk+`</p>`,document.body.append(r);let[i,a]=[...r.querySelectorAll(`canvas`)],o=i.getContext(`2d`),s=a.getContext(`2d`),c=1,l=``,m=r.querySelector(`p`),h=null,g=e=>[(e[0]-d.x0)*c,(e[1]-d.z0)*c],_=(e,t=!1)=>{o.beginPath(),e.forEach((e,t)=>t?o.lineTo(...g(e)):o.moveTo(...g(e))),t&&o.closePath()};function v(){let e=Math.floor(Math.min(innerWidth-24,(innerHeight-72)*f/p)),t=Math.round(e*p/f),n=Math.min(3,devicePixelRatio),r=[e,t,n,u.buildings.length].join();if(r===l)return;l=r,c=e/f;for(let r of[i,a])r.width=e*n,r.height=t*n,r.style.width=e+`px`,r.style.height=t+`px`,r.getContext(`2d`).setTransform(n,0,0,n,0,0);o.fillStyle=`#dcebc4`,o.fillRect(0,0,e,t),o.lineJoin=o.lineCap=`round`;let s=(e,t)=>{o.fillStyle=t;for(let t of u.areas)e.includes(t.k)&&(_(t.p,!0),o.fill())};for(let e=d.z0+2.5;e<d.z1;e+=5)for(let t=d.x0+2.5;t<d.x1;t+=5){let n=en(t,e);if(n!==2&&n!==3)continue;o.fillStyle=n===3?`#a9d08a`:`#d0e6ae`;let[r,i]=g([t-2.5,e-2.5]);o.fillRect(r,i,5*c+.6,5*c+.6)}s(wt,`#cfcdc8`),o.fillStyle=`#7db9dd`;for(let e of u.water)_(e,!0),o.fill();o.strokeStyle=`#4f7fa3`,o.lineWidth=1.5,o.setLineDash([4,4]);for(let e of u.ferries??[])_(e.p),o.stroke();o.setLineDash([]),o.fillStyle=`#b98f74`;for(let e of u.buildings)_(e.p,!0),o.fill();o.strokeStyle=`#5d5a57`,o.lineWidth=Math.max(.8,1.5*c);for(let e of u.rails)_(e.p),o.stroke();let m=(e,t,n,r)=>{let i=u.roads.filter(t=>e.includes(t.k)&&!t.tn);for(let e of[1,0])for(let a of i)o.strokeStyle=e?r:n,o.lineWidth=Math.max(t,H(a)*c)+e*1.2,_(a.p),o.stroke()};m([`service`],.6,`#f4f1ea`,`#c9c4ba`),m(vk,1.2,`#fff`,`#aaa59b`),m(V,2.4,`#f6c667`,`#9a7434`);let h=[],v=n=>n[0]<2||n[1]<2||n[2]>e-2||n[3]>t-2||h.some(e=>n[0]<e[2]&&n[2]>e[0]&&n[1]<e[3]&&n[3]>e[1]),y=(e,t,n)=>{o.strokeStyle=`#fffd`,o.lineWidth=3.5,o.strokeText(e,t,n),o.fillText(e,t,n)},b=[...u.pois??[],...xn.map(e=>({k:`prevoz`,n:`Přívoz`,p:e.land[0].a}))].map(e=>{let[t,n]=g(e.p);return{...e,x:t,y:n}}).filter(n=>n.x>0&&n.y>0&&n.x<e&&n.y<t),x=[`firma`,`nadrazi`,`prevoz`,`pamatka`,`hospoda`],S=e=>x.indexOf(e.k)+([`Restaurace`,`Hospoda`,`Bar`].includes(e.n)?9:0);b.sort((e,t)=>S(e)-S(t));for(let e of b)h.push([e.x-7,e.y-7,e.x+7,e.y+7]);o.textBaseline=`middle`,o.fillStyle=`#23262a`,o.textAlign=`center`,o.font=`700 15px system-ui,sans-serif`;for(let n of u.places??[]){let r=o.measureText(n.n).width/2+4,[i,a]=g(n.p),s=Math.max(r+3,Math.min(e-r-3,i)),c=Math.max(13,Math.min(t-13,a));for(let e of[0,14,-14,22,-22,32,-32,44,-44,58,-58]){let t=[s-r,c+e-10,s+r,c+e+10];if(!v(t)){h.push(t),y(n.n,s,c+e);break}}}o.font=`12px system-ui,sans-serif`;for(let e of b){o.beginPath(),o.arc(e.x,e.y,7,0,7),o.fillStyle=`#2f4858`,o.fill(),o.strokeStyle=`#fff`,o.lineWidth=1,o.stroke(),o.save(),o.translate(e.x-5,e.y-5),o.scale(.625,.625),o.lineWidth=1.5;for(let t of(sx[e.k]??``).matchAll(/ d="([^"]+)"/g))o.stroke(new Path2D(t[1]));o.restore();let t=o.measureText(e.n).width;o.fillStyle=`#23262a`;for(let[n,r,i]of[[`left`,e.x+10,e.y],[`right`,e.x-10,e.y],[`center`,e.x,e.y+15],[`center`,e.x,e.y-15]]){let a=n===`left`?r:n===`right`?r-t:r-t/2,s=[a-2,i-7,a+t+2,i+7];if(!v(s)){h.push(s),o.textAlign=n,y(e.n,r,i);break}}}}function y(){let t=e();if(s.clearRect(0,0,f*c,p*c),!t)return;let r=n?.();if(r){let[e,t]=g([r.x,r.z]);s.beginPath(),s.arc(e,t,8,0,7),s.fillStyle=`#f9d44e`,s.strokeStyle=`#17101c`,s.lineWidth=2.5,s.fill(),s.stroke(),s.beginPath(),s.arc(e,t,2.5,0,7),s.fillStyle=`#17101c`,s.fill()}let[i,a]=g([t.x,t.z]);s.save(),s.translate(i,a),s.rotate(Math.PI-t.yaw),s.beginPath(),s.moveTo(0,-12),s.lineTo(8.5,9),s.lineTo(0,4.5),s.lineTo(-8.5,9),s.closePath(),s.fillStyle=`#d7301f`,s.strokeStyle=`#fff`,s.lineWidth=2.5,s.lineJoin=`round`,s.shadowColor=`#0008`,s.shadowBlur=5,s.stroke(),s.shadowBlur=0,s.fill(),s.restore()}let b=e=>{e||(h=null,r.classList.remove(`pick`),m.textContent=yk),r.hidden=!e,document.body.classList.toggle(`map`,e),e&&(v(),y(),!x&&t&&(x=!0,t()?.then(()=>{r.hidden||(v(),y())})))},x=!1;return addEventListener(`keydown`,e=>{e.repeat||e.metaKey||e.ctrlKey||e.altKey||(e.code===`KeyM`?b(!!r.hidden):e.code===`Escape`&&!r.hidden&&b(!1))}),addEventListener(`resize`,()=>{r.hidden||b(!0)}),a.addEventListener(`click`,e=>{if(!h)return;let t=h,n=a.getBoundingClientRect(),r=d.x0+(e.clientX-n.left)/c,i=d.z0+(e.clientY-n.top)/c;b(!1),t(r,i)}),{get open(){return!r.hidden},pick(e){b(!0),h=e,r.classList.add(`pick`),m.textContent=`Klikni na místo, kde má hra začínat · M nebo Esc zrušit`}}}(()=>iA.kdo??iA.car,()=>iA.data?.(),()=>iA.auto),uA=function(){let e=document.querySelector(`#napoveda`),t=document.querySelector(`#otaznik`);return t.onclick=()=>e.showModal(),e.querySelector(`button`).onclick=()=>e.close(),e.addEventListener(`pointerdown`,t=>{if(t.target!==e)return;let n=e.getBoundingClientRect();(t.clientX<n.left||t.clientX>n.right||t.clientY<n.top||t.clientY>n.bottom)&&e.close()}),e.addEventListener(`keydown`,e=>e.stopPropagation()),e.addEventListener(`close`,()=>t.blur()),{get open(){return e.open},otevri:()=>e.showModal()}}(),dA=0,fA=0,pA=0;iA.jump&&(function(e,t,n){let r=document.querySelector(`#start`),i=r.querySelector(`select`),a=r.querySelector(`output`),o=e=>r.querySelector(`[data-a=${e}]`),s=S8(),c=()=>{i.replaceChildren(...x8.map(e=>new Option(e===y8?e.n+` (výchozí)`:e.n,e.n)),...s.n===v8?[new Option(v8,v8)]:[]),i.value=s.n},l=()=>{let n=e();n&&(C8(n,s),t())},u=(e,t)=>{s=e,localStorage.setItem(_8,JSON.stringify(s)),c(),a.textContent=t};i.onchange=()=>{u(x8.find(e=>e.n===i.value)??s,`Uloženo, hra začne tady.`),l(),i.blur()},o(`here`).onclick=()=>{let t=e();t&&u({n:v8,x:Math.round(t.x*10)/10,z:Math.round(t.z*10)/10,yaw:t.yaw},`Uloženo, hra začne na nejbližší silnici u auta.`),o(`here`).blur()},o(`map`).onclick=()=>{o(`map`).blur(),n((t,n)=>{u({n:v8,x:t,z:n},`Uloženo, hra začne tady.`),l();let r=e();r&&u({n:v8,x:r.x,z:r.z,yaw:r.yaw},`Uloženo, hra začne tady.`)})},o(`go`).onclick=()=>{l(),o(`go`).blur()},r.querySelector(`summary`).addEventListener(`click`,e=>e.currentTarget.blur()),r.hidden=!1,c()}(()=>iA.car,()=>iA.jump?.(),lA.pick),function(e){let t=document.querySelector(`#vuz`),n=document.querySelector(`#majaky`),r=r=>{let i=e(),a=uO[r];i&&(i.vuz=r,i.spec=a.spec,i.majaky=!!a.policie&&n.checked,n.closest(`label`).hidden=!a.policie,t.value=r)};t.replaceChildren(...Object.entries(uO).map(([e,t])=>new Option(t.n,e))),t.onchange=()=>{localStorage.setItem(dO,t.value),r(t.value),t.blur()},n.onchange=()=>{r(t.value),n.blur()};let i=g8&&localStorage.getItem(dO)||`osobni`;r(i in uO?i:`osobni`)}(()=>iA.car));var mA=function(){let e=document.querySelector(`#hlasitost`),t=localStorage.getItem(bk),n=t===null?NaN:+t,r=Number.isFinite(n)?Math.max(0,Math.min(100,n)):70,i=null,a=!1,o=()=>{e.value=String(r),e.nextElementSibling.textContent=r+` %`,i&&(i.hlavni.gain.value=(r/100)**2*3.2)};e.oninput=()=>{r=+e.value,localStorage.setItem(bk,e.value),o()},o();let s=()=>{!i&&typeof AudioContext<`u`&&(i=Tk(new AudioContext),o())};for(let e of[`pointerdown`,`keydown`])addEventListener(e,s,{once:!0,capture:!0});let c=e=>{!i||e===a&&i.ctx.state===`running`===e||(a=e,e?i.ctx.resume():i.ctx.suspend())};return document.addEventListener(`visibilitychange`,()=>{document.hidden&&c(!1)}),addEventListener(`blur`,()=>{document.hasFocus()||c(!1)}),{zapni:s,hraj:c,krok(e){i&&a&&i.krok(e)},get stroj(){return i}}}(),hA=function(e,t,n,r){let i=document.querySelector(`#uvod`),a=document.querySelector(`#pauza`),o=i.querySelector(`.prubeh`),s=i.querySelector(`.volby`),c=i.querySelector(`progress`),l=e=>document.querySelector(`[data-u=${e}]`),u=0,d=t=>{e().uvod=t,i.hidden=!t,document.body.classList.toggle(`uvod`,t),t&&(u=0,i.classList.remove(`hotovo`),o.hidden=!1,s.hidden=!0)};return document.body.classList.toggle(`ladeni`,g8),d(!g8),l(`start`).onclick=()=>{l(`start`).blur(),d(!1),r()},l(`napoveda`).onclick=l(`pauza-napoveda`).onclick=n,l(`dal`).onclick=()=>a.close(),l(`zpet`).onclick=()=>{a.close(),d(!0),e().restart?.()},addEventListener(`keydown`,e=>{!i.hidden||a.open?e.stopPropagation():e.code===`Escape`&&!e.repeat&&t()&&(e.preventDefault(),e.stopPropagation(),a.showModal())},!0),{get open(){return!i.hidden},get pauza(){return a.open},krok(){!i.hidden&&s.hidden&&(u=Math.max(u,e().hotovo?1:Math.min(.99,e().podil??0)),c.value=u,e().hotovo&&(o.hidden=!0,s.hidden=!1,i.classList.add(`hotovo`),l(`start`).focus({preventScroll:!0})))}}}(()=>iA,()=>!lA.open&&!uA.open,()=>uA.otevri(),mA.zapni);tA.setAnimationLoop(e=>{hA.krok();let t=lA.open||hA.pauza||uA.open&&!hA.open;mA.hraj(!t&&!hA.open&&(cA.always||document.hasFocus())),t?(pA+=e-fA,fA=e):(fA=e,!cA.always&&!document.hasFocus()&&dA++%10||(iA.render((e-pA)/1e3),iA.zvuk&&mA.krok(iA.zvuk)))});