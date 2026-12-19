import{Box3 as W,Matrix4 as O,BufferAttribute as mt,Vector3 as M,Vector2 as $,Plane as Wn,Line3 as rt,Triangle as K,REVISION as Zt,BackSide as $n,DoubleSide as ps,Ray as Kt,FrontSide as en,BufferGeometry as bt,Sphere as Xn,Mesh as Gt,Object3D as hs,Group as ms,LineBasicMaterial as ys,MeshBasicMaterial as xs,Line as Yn,LineSegments as Zn,LineLoop as Kn,Points as Gn,BatchedMesh as gs,RGBAFormat as ye,RGFormat as vs,RedFormat as bs,RGBAIntegerFormat as nn,RGIntegerFormat as jn,RedIntegerFormat as ws,DataTexture as sn,NearestFilter as Dt,IntType as xe,UnsignedIntType as jt,FloatType as Jt,UnsignedByteType as Jn,UnsignedShortType as As,ByteType as Qn,ShortType as Bs,Vector4 as on,Matrix3 as Ts}from"three";const rn=0,ti=1,ei=2,j=0,ut=1,cn=2,ge=1.25,an=1,G=32,N=G/4,ln=65535,Ps=ln<<16,ve=Math.pow(2,-24),zt=Symbol("SKIP_GENERATION"),ni={strategy:rn,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[zt]:!1};function R(s,t,e){return e.min.x=t[s],e.min.y=t[s+1],e.min.z=t[s+2],e.max.x=t[s+3],e.max.y=t[s+4],e.max.z=t[s+5],e}function lr(s){s[0]=s[1]=s[2]=1/0,s[3]=s[4]=s[5]=-1/0}function un(s){let t=-1,e=-1/0;for(let n=0;n<3;n++){const i=s[n+3]-s[n];i>e&&(e=i,t=n)}return t}function ii(s,t,e){for(let n=0;n<3;n++){const i=t[s+2*n],r=t[s+2*n+1],o=i-r,l=i+r;o<e[n]&&(e[n]=o),l>e[n+3]&&(e[n+3]=l)}}function fn(s){const t=s[3]-s[0],e=s[4]-s[1],n=s[5]-s[2];return 2*(t*e+e*n+n*t)}function C(s,t){return t[s+15]===ln}function H(s,t){return t[s+6]}function X(s,t){return t[s+14]}function U(s){return s+N}function k(s,t){const e=t[s+6];return s+e*N}function be(s,t){return t[s+7]}function ur(s){return s}function dn(s,t,e,n,i){let r=1/0,o=1/0,l=1/0,c=-1/0,u=-1/0,f=-1/0,a=1/0,d=1/0,p=1/0,m=-1/0,g=-1/0,v=-1/0;const b=s.offset||0;for(let h=(t-b)*6,y=(t+e-b)*6;h<y;h+=6){const x=s[h+0],w=s[h+1],_=x-w,A=x+w;_<r&&(r=_),A>c&&(c=A),x<a&&(a=x),x>m&&(m=x);const P=s[h+2],S=s[h+3],T=P-S,I=P+S;T<o&&(o=T),I>u&&(u=I),P<d&&(d=P),P>g&&(g=P);const B=s[h+4],D=s[h+5],z=B-D,E=B+D;z<l&&(l=z),E>f&&(f=E),B<p&&(p=B),B>v&&(v=B)}n[0]=r,n[1]=o,n[2]=l,n[3]=c,n[4]=u,n[5]=f,i[0]=a,i[1]=d,i[2]=p,i[3]=m,i[4]=g,i[5]=v}const ct=8,pn=8,hn=new Int32Array(ct),at=new Float32Array(ct*6),Et=new Float32Array(ct*6),st=new Float32Array(6),we=new Float32Array(6),yt=new Int32Array(pn),si=new Float32Array(pn*6);function _s(s,t,e,n){for(let i=0;i<3;i++){const r=t[s+2*i],o=t[s+2*i+1],l=r-o,c=r+o;l<e[n+i]&&(e[n+i]=l),c>e[n+i+3]&&(e[n+i+3]=c)}}function oi(s,t){const e=s[t+3]-s[t],n=s[t+4]-s[t+1],i=s[t+5]-s[t+2];return 2*(e*n+n*i+i*e)}function Ss(s,t,e,n,i,r){let o=-1,l=0;if(r===rn)o=un(t),o!==-1&&(l=(t[o]+t[o+3])/2);else if(r===ti)o=un(s),o!==-1&&(l=Is(e,n,i,o));else if(r===ei){const c=fn(s);let u=ge*i;const f=e.offset||0,a=(n-f)*6,d=(n+i-f)*6;for(let p=0;p<3;p++){const m=t[p],b=(t[p+3]-m)/ct;if(i<pn){for(let h=0;h<i;h++){const y=a+h*6,x=e[y+2*p];let w=h;for(;w>0&&e[yt[w-1]+2*p]>x;)yt[w]=yt[w-1],w--;yt[w]=y}for(let h=0;h<3;h++)st[h]=1/0,st[h+3]=-1/0,we[h]=1/0,we[h+3]=-1/0;for(let h=i-1;h>=0;h--)ii(yt[h],e,we),si.set(we,h*6);for(let h=0;h<i-1;h++){ii(yt[h],e,st);const y=e[yt[h+1]+2*p];if(e[yt[h]+2*p]===y)continue;const x=h+1,w=i-x,_=fn(st)/c,A=oi(si,x*6)/c,P=an+ge*(_*x+A*w);P<u&&(o=p,u=P,l=y)}}else{for(let x=0;x<ct;x++){hn[x]=0;for(let w=0;w<3;w++)at[x*6+w]=1/0,at[x*6+w+3]=-1/0}for(let x=a;x<d;x+=6){let A=~~((e[x+2*p]-m)/b);A>=ct&&(A=ct-1),hn[A]++,_s(x,e,at,A*6)}const h=(ct-1)*6;for(let x=0;x<6;x++)Et[h+x]=at[h+x];for(let x=ct-2;x>=0;x--){const w=x*6,_=w+6;for(let A=0;A<3;A++)Et[w+A]=Math.min(at[w+A],Et[_+A]),Et[w+A+3]=Math.max(at[w+A+3],Et[_+A+3])}let y=0;for(let x=0;x<ct-1;x++){const w=x*6,_=hn[x];if(_!==0)for(let I=0;I<3;I++)y===0?(st[I]=at[w+I],st[I+3]=at[w+I+3]):(st[I]=Math.min(st[I],at[w+I]),st[I+3]=Math.max(st[I+3],at[w+I+3]));y+=_;let A=0,P=0;y!==0&&(A=fn(st)/c);const S=i-y;S!==0&&(P=oi(Et,w+6)/c);const T=an+ge*(A*y+P*S);T<u&&(o=p,u=T,l=m+b+x*b)}}}}else console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:l}}function Is(s,t,e,n){let i=0;const r=s.offset;for(let o=t,l=t+e;o<l;o++)i+=s[(o-r)*6+n*2];return i/e}function Ms(s,t,e,n,i,r){let o=n,l=n+i-1;const c=r.pos,u=r.axis*2,f=e.offset||0;for(;;){for(;o<=l&&e[(o-f)*6+u]<c;)o++;for(;o<=l&&e[(l-f)*6+u]>=c;)l--;if(o<l){for(let a=0;a<t;a++){let d=s[o*t+a];s[o*t+a]=s[l*t+a],s[l*t+a]=d}for(let a=0;a<6;a++){const d=o-f,p=l-f,m=e[d*6+a];e[d*6+a]=e[p*6+a],e[p*6+a]=m}o++,l--}else return o}}const Ds=Math.pow(2,32),Ft=new Float32Array(6),Ae=new Float32Array(6);function zs(s,t,e,n,i,r){const{maxDepth:o,verbose:l,targetLeafSize:c,_strictLeafSize:u=1/0,strategy:f,onProgress:a,useSharedArrayBuffer:d=!1}=i,p=s.primitiveBuffer,m=s.primitiveBufferStride,g=d?SharedArrayBuffer:ArrayBuffer,v=new g(G*Math.max(1,2*Math.ceil(n)-1)),b=new Float32Array(v),h=new Uint32Array(v),y=new Uint16Array(v);let x=0,w=!1;return dn(t,e,n,Ft,Ae),P(e,n,0),v.slice(0,x*G);function _(S){a&&a((S-r.offset)/r.count)}function A(S,T,I){const B=S*2;h[S+6]=T,y[B+14]=I,y[B+15]=ln,_(T+I)}function P(S,T,I){const B=x++,D=B*N;b.set(Ft,D),!w&&I>=o&&(w=!0,l&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));const z=T>u;if(T<=c&&!z||I>=o){A(D,S,T);return}const E=Ss(Ft,Ae,t,S,T,f);let V=E.axis===-1?-1:Ms(p,m,t,S,T,E);if(E.axis===-1||V===S||V===S+T){if(!z){A(D,S,T);return}E.axis=Math.max(0,un(Ft)),V=S+Math.max(1,Math.floor(T/2))}h[D+7]=E.axis;const ht=V-S;dn(t,S,ht,Ft,Ae),P(S,ht,I+1);const Xt=x-B;if(Xt>Ds)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");h[D+6]=Xt;const Yt=T-ht;dn(t,V,Yt,Ft,Ae),P(V,Yt,I+1)}}function Es(s,t){const e=s.getRootRanges(t.range),n=e[0],i=e[e.length-1],r={offset:n.offset,count:i.offset+i.count-n.offset},o=new Float32Array(6*r.count);o.offset=r.offset,s.computePrimitiveBounds(r.offset,r.count,o),s._roots=e.map(l=>zs(s,o,l.offset,l.count,t,r))}class Qt{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){const t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}}class Fs{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;const t=[];let e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}}const F=new Fs;let xt,Vt;const Rt=[],Be=new Qt(()=>new W);function Vs(s,t,e,n,i,r){xt=Be.getPrimitive(),Vt=Be.getPrimitive(),Rt.push(xt,Vt),F.setBuffer(s._roots[t]);const o=mn(0,s.geometry,e,n,i,r);F.clearBuffer(),Be.releasePrimitive(xt),Be.releasePrimitive(Vt),Rt.pop(),Rt.pop();const l=Rt.length;return l>0&&(Vt=Rt[l-1],xt=Rt[l-2]),o}function mn(s,t,e,n,i=null,r=0,o=0){const{float32Array:l,uint16Array:c,uint32Array:u}=F;let f=s*2;if(C(f,c)){const d=H(s,u),p=X(f,c);return R(s,l,xt),n(d,p,!1,o,r+s/N,xt)}else{let T=function(B){const{uint16Array:D,uint32Array:z}=F;let E=B*2;for(;!C(E,D);)B=U(B),E=B*2;return H(B,z)},I=function(B){const{uint16Array:D,uint32Array:z}=F;let E=B*2;for(;!C(E,D);)B=k(B,z),E=B*2;return H(B,z)+X(E,D)};const d=U(s),p=k(s,u);let m=d,g=p,v,b,h,y;if(i&&(h=xt,y=Vt,R(m,l,h),R(g,l,y),v=i(h),b=i(y),b<v)){m=p,g=d;const B=v;v=b,b=B,h=y}h||(h=xt,R(m,l,h));const x=C(m*2,c),w=e(h,x,v,o+1,r+m/N);let _;if(w===cn){const B=T(m),z=I(m)-B;_=n(B,z,!0,o+1,r+m/N,h)}else _=w&&mn(m,t,e,n,i,r,o+1);if(_)return!0;y=Vt,R(g,l,y);const A=C(g*2,c),P=e(y,A,b,o+1,r+g/N);let S;if(P===cn){const B=T(g),z=I(g)-B;S=n(B,z,!0,o+1,r+g/N,y)}else S=P&&mn(g,t,e,n,i,r,o+1);return!!S}}const te=new F.constructor,Te=new F.constructor,gt=new Qt(()=>new W),Ct=new W,Nt=new W,yn=new W,xn=new W;let gn=!1;function Rs(s,t,e,n){if(gn)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");gn=!0;const i=s._roots,r=t._roots;let o,l=0,c=0;const u=new O().copy(e).invert();for(let f=0,a=i.length;f<a;f++){te.setBuffer(i[f]),c=0;const d=gt.getPrimitive();R(0,te.float32Array,d),d.applyMatrix4(u);for(let p=0,m=r.length;p<m&&(Te.setBuffer(r[p]),o=ot(0,0,e,u,n,l,c,0,0,d),Te.clearBuffer(),c+=r[p].byteLength/G,!o);p++);if(gt.releasePrimitive(d),te.clearBuffer(),l+=i[f].byteLength/G,o)break}return gn=!1,o}function ot(s,t,e,n,i,r=0,o=0,l=0,c=0,u=null,f=!1){let a,d;f?(a=Te,d=te):(a=te,d=Te);const p=a.float32Array,m=a.uint32Array,g=a.uint16Array,v=d.float32Array,b=d.uint32Array,h=d.uint16Array,y=s*2,x=t*2,w=C(y,g),_=C(x,h);let A=!1;if(_&&w)f?A=i(H(t,b),X(t*2,h),H(s,m),X(s*2,g),c,o+t/N,l,r+s/N):A=i(H(s,m),X(s*2,g),H(t,b),X(t*2,h),l,r+s/N,c,o+t/N);else if(_){const P=gt.getPrimitive();R(t,v,P),P.applyMatrix4(e);const S=U(s),T=k(s,m);R(S,p,Ct),R(T,p,Nt);const I=P.intersectsBox(Ct),B=P.intersectsBox(Nt);A=I&&ot(t,S,n,e,i,o,r,c,l+1,P,!f)||B&&ot(t,T,n,e,i,o,r,c,l+1,P,!f),gt.releasePrimitive(P)}else{const P=U(t),S=k(t,b);R(P,v,yn),R(S,v,xn);const T=u.intersectsBox(yn),I=u.intersectsBox(xn);if(T&&I)A=ot(s,P,e,n,i,r,o,l,c+1,u,f)||ot(s,S,e,n,i,r,o,l,c+1,u,f);else if(T)if(w)A=ot(s,P,e,n,i,r,o,l,c+1,u,f);else{const B=gt.getPrimitive();B.copy(yn).applyMatrix4(e);const D=U(s),z=k(s,m);R(D,p,Ct),R(z,p,Nt);const E=B.intersectsBox(Ct),V=B.intersectsBox(Nt);A=E&&ot(P,D,n,e,i,o,r,c,l+1,B,!f)||V&&ot(P,z,n,e,i,o,r,c,l+1,B,!f),gt.releasePrimitive(B)}else if(I)if(w)A=ot(s,S,e,n,i,r,o,l,c+1,u,f);else{const B=gt.getPrimitive();B.copy(xn).applyMatrix4(e);const D=U(s),z=k(s,m);R(D,p,Ct),R(z,p,Nt);const E=B.intersectsBox(Ct),V=B.intersectsBox(Nt);A=E&&ot(S,D,n,e,i,o,r,c,l+1,B,!f)||V&&ot(S,z,n,e,i,o,r,c,l+1,B,!f),gt.releasePrimitive(B)}}return A}const vn=new class{constructor(){let s=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=s=r._roots[o],this.uint16Array=e=new Uint16Array(s),this.uint32Array=t=new Uint32Array(s)},this.reset=()=>{this.root=null,this.buffer=s=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=r=>{let o=r*2;for(;!C(o,e);)r=U(r),o=r*2;return H(r,t)},this.getRangeEnd=r=>{let o=r*2;for(;!C(o,e);)r=k(r,t),o=r*2;return H(r,t)+X(o,e)};const i=(r,o,l)=>{const c=o*2,u=C(c,e);if(!r(l,u,o)&&!u){const a=U(o),d=k(o,t);i(r,a,l+1),i(r,d,l+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{i(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((o,l,c)=>{if(l){const u=c*2,f=t[c+6],a=e[u+14];return r(o,l,new Float32Array(s,c*4,6),f,a)}else{const u=be(c,t);return r(o,l,new Float32Array(s,c*4,6),u)}})}}},ri=new W,Lt=new Float32Array(6);class bn{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...ni,...t},"maxLeafSize"in t&&(console.warn('BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.'),t={...t,targetLeafSize:t.maxLeafSize}),Es(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,i){let r=1/0,o=1/0,l=1/0,c=-1/0,u=-1/0,f=-1/0;for(let a=t,d=t+e;a<d;a++){this.writePrimitiveBounds(a,Lt,0);const[p,m,g,v,b,h]=Lt;p<r&&(r=p),v>c&&(c=v),m<o&&(o=m),b>u&&(u=b),g<l&&(l=g),h>f&&(f=h)}return n[i+0]=r,n[i+1]=o,n[i+2]=l,n[i+3]=c,n[i+4]=u,n[i+5]=f,n}computePrimitiveBounds(t,e,n){const i=n.offset||0;for(let r=t,o=t+e;r<o;r++){this.writePrimitiveBounds(r,Lt,0);const[l,c,u,f,a,d]=Lt,p=(l+f)/2,m=(c+a)/2,g=(u+d)/2,v=(f-l)/2,b=(a-c)/2,h=(d-u)/2,y=(r-i)*6;n[y+0]=p,n[y+1]=v+(Math.abs(p)+v)*ve,n[y+2]=m,n[y+3]=b+(Math.abs(m)+b)*ve,n[y+4]=g,n[y+5]=h+(Math.abs(g)+h)*ve}return n}shiftPrimitiveOffsets(t){const e=this._indirectBuffer;if(e)for(let n=0,i=e.length;n<i;n++)e[n]+=t;else{const n=this._roots;for(let i=0;i<n.length;i++){const r=n[i],o=new Uint32Array(r),l=new Uint16Array(r),c=r.byteLength/G;for(let u=0;u<c;u++){const f=N*u,a=2*f;C(a,l)&&(o[f+6]+=t)}}}}traverse(t,e=0){vn.setBVH(this,e),vn.traverse(t),vn.reset()}refit(){const t=this._roots;for(let e=0,n=t.length;e<n;e++){const i=t[e],r=new Uint32Array(i),o=new Uint16Array(i),l=new Float32Array(i),c=i.byteLength/G;for(let u=c-1;u>=0;u--){const f=u*N,a=f*2;if(C(a,o)){const p=H(f,r),m=X(a,o);this.writePrimitiveRangeBounds(p,m,Lt,0),l.set(Lt,f)}else{const p=U(f),m=k(f,r);for(let g=0;g<3;g++){const v=l[p+g],b=l[p+g+3],h=l[m+g],y=l[m+g+3];l[f+g]=v<h?v:h,l[f+g+3]=b>y?b:y}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{R(0,new Float32Array(n),ri),t.union(ri)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:i,intersectsPrimitive:r,scratchPrimitive:o,iterate:l}=t;if(i&&r){const a=i;i=(d,p,m,g,v)=>a(d,p,m,g,v)?!0:l(d,p,this,r,m,g,o)}else i||(r?i=(a,d,p,m)=>l(a,d,this,r,p,m,o):i=(a,d,p)=>p);let c=!1,u=0;const f=this._roots;for(let a=0,d=f.length;a<d;a++){const p=f[a];if(c=Vs(this,a,n,i,e,u),c)break;u+=p.byteLength/G}return c}bvhcast(t,e,n){let{intersectsRanges:i}=n;return Rs(this,t,e,i)}}function ci(){return typeof SharedArrayBuffer<"u"}function fr(s,t){if(s===null)return s;if(s.buffer){const e=s.buffer;if(e.constructor===t)return s;const n=s.constructor,i=new n(new t(e.byteLength));return i.set(s),i}else{if(s.constructor===t)return s;const e=new t(s.byteLength);return new Uint8Array(e).set(new Uint8Array(s)),e}}function Pe(s){return s.index?s.index.count:s.attributes.position.count}function _e(s){return Pe(s)/3}function ai(s,t=ArrayBuffer){return s>65535?new Uint32Array(new t(4*s)):new Uint16Array(new t(2*s))}function Cs(s,t){if(!s.index){const e=s.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=ai(e,n);s.setIndex(new mt(i,1));for(let r=0;r<e;r++)i[r]=r}}function Ns(s,t,e){const n=Pe(s)/e,i=t||s.drawRange,r=i.start/e,o=(i.start+i.count)/e,l=Math.max(0,r),c=Math.min(n,o)-l;return{offset:Math.floor(l),count:Math.floor(c)}}function Ls(s,t){return s.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function li(s,t,e){const n=Ns(s,t,e),i=Ls(s,e);if(!i.length)return[n];const r=[],o=n.offset,l=n.offset+n.count,c=Pe(s)/e,u=[];for(const d of i){const{offset:p,count:m}=d,g=p,v=isFinite(m)?m:c-p,b=p+v;g<l&&b>o&&(u.push({pos:Math.max(o,g),isStart:!0}),u.push({pos:Math.min(l,b),isStart:!1}))}u.sort((d,p)=>d.pos!==p.pos?d.pos-p.pos:d.type==="end"?-1:1);let f=0,a=null;for(const d of u){const p=d.pos;f!==0&&p!==a&&r.push({offset:a,count:p-a}),f+=d.isStart?1:-1,a=p}return r}function ui(s,t){const e=s[s.length-1],n=e.offset+e.count>2**16,i=s.reduce((u,f)=>u+f.count,0),r=n?4:2,o=t?new SharedArrayBuffer(i*r):new ArrayBuffer(i*r),l=n?new Uint32Array(o):new Uint16Array(o);let c=0;for(let u=0;u<s.length;u++){const{offset:f,count:a}=s[u];for(let d=0;d<a;d++)l[c+d]=f+d;c+=a}return l}class ee extends bn{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!ci())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...ni,...e},e[zt]||this.init(e)}init(t){const{geometry:e,primitiveStride:n}=this;if(t.indirect){const i=li(e,t.range,n),r=ui(i,t.useSharedArrayBuffer);this._indirectBuffer=r}else Cs(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new W))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:li(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}}class lt{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,i=-1/0;for(let r=0,o=t.length;r<o;r++){const c=t[r][e];n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}setFromPoints(t,e){let n=1/0,i=-1/0;for(let r=0,o=e.length;r<o;r++){const l=e[r],c=t.dot(l);n=c<n?c:n,i=c>i?c:i}this.min=n,this.max=i}isSeparated(t){return this.min>t.max||t.min>this.max}}lt.prototype.setFromBox=(function(){const s=new M;return function(e,n){const i=n.min,r=n.max;let o=1/0,l=-1/0;for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)for(let f=0;f<=1;f++){s.x=i.x*c+r.x*(1-c),s.y=i.y*u+r.y*(1-u),s.z=i.z*f+r.z*(1-f);const a=e.dot(s);o=Math.min(a,o),l=Math.max(a,l)}this.min=o,this.max=l}})();const dr=(function(){const s=new lt;return function(e,n){const i=e.points,r=e.satAxes,o=e.satBounds,l=n.points,c=n.satAxes,u=n.satBounds;for(let f=0;f<3;f++){const a=o[f],d=r[f];if(s.setFromPoints(d,l),a.isSeparated(s))return!1}for(let f=0;f<3;f++){const a=u[f],d=c[f];if(s.setFromPoints(d,i),a.isSeparated(s))return!1}}})(),Hs=(function(){const s=new M,t=new M,e=new M;return function(i,r,o){const l=i.start,c=s,u=r.start,f=t;e.subVectors(l,u),s.subVectors(i.end,i.start),t.subVectors(r.end,r.start);const a=e.dot(f),d=f.dot(c),p=f.dot(f),m=e.dot(c),v=c.dot(c)*p-d*d;let b,h;v!==0?b=(a*d-m*p)/v:b=0,h=(a+b*d)/p,o.x=b,o.y=h}})(),wn=(function(){const s=new $,t=new M,e=new M;return function(i,r,o,l){Hs(i,r,s);let c=s.x,u=s.y;if(c>=0&&c<=1&&u>=0&&u<=1){i.at(c,o),r.at(u,l);return}else if(c>=0&&c<=1){u<0?r.at(0,l):r.at(1,l),i.closestPointToPoint(l,!0,o);return}else if(u>=0&&u<=1){c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,l);return}else{let f;c<0?f=i.start:f=i.end;let a;u<0?a=r.start:a=r.end;const d=t,p=e;if(i.closestPointToPoint(a,!0,t),r.closestPointToPoint(f,!0,e),d.distanceToSquared(a)<=p.distanceToSquared(f)){o.copy(d),l.copy(a);return}else{o.copy(f),l.copy(p);return}}}})(),Us=(function(){const s=new M,t=new M,e=new Wn,n=new rt;return function(r,o){const{radius:l,center:c}=r,{a:u,b:f,c:a}=o;if(n.start=u,n.end=f,n.closestPointToPoint(c,!0,s).distanceTo(c)<=l||(n.start=u,n.end=a,n.closestPointToPoint(c,!0,s).distanceTo(c)<=l)||(n.start=f,n.end=a,n.closestPointToPoint(c,!0,s).distanceTo(c)<=l))return!0;const g=o.getPlane(e);if(Math.abs(g.distanceToPoint(c))<=l){const b=g.projectPoint(c,t);if(o.containsPoint(b))return!0}return!1}})(),ks=["x","y","z"],ft=1e-15,fi=ft*ft;function Q(s){return Math.abs(s)<ft}class J extends K{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new M),this.satBounds=new Array(4).fill().map(()=>new lt),this.points=[this.a,this.b,this.c],this.plane=new Wn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new rt,this.needsUpdate=!0}intersectsSphere(t){return Us(t,this)}update(){const t=this.a,e=this.b,n=this.c,i=this.points,r=this.satAxes,o=this.satBounds,l=r[0],c=o[0];this.getNormal(l),c.setFromPoints(l,i);const u=r[1],f=o[1];u.subVectors(t,e),f.setFromPoints(u,i);const a=r[2],d=o[2];a.subVectors(e,n),d.setFromPoints(a,i);const p=r[3],m=o[3];p.subVectors(n,t),m.setFromPoints(p,i);const g=u.length(),v=a.length(),b=p.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,g<ft?v<ft||b<ft?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):v<ft?b<ft?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):b<ft&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(l,t),this.needsUpdate=!1}}J.prototype.closestPointToSegment=(function(){const s=new M,t=new M,e=new rt;return function(i,r=null,o=null){this.needsUpdate&&this.update();const{start:l,end:c}=i,u=this.points;let f,a=1/0;const d=this.plane.distanceToPoint(l),p=this.plane.distanceToPoint(c);if(d*p<0&&this.plane.intersectLine(i,s)!==null&&this.containsPoint(s))return r&&r.copy(s),o&&o.copy(s),0;for(let m=0;m<3;m++){const g=(m+1)%3;e.start.copy(u[m]),e.end.copy(u[g]),wn(e,i,s,t),f=s.distanceToSquared(t),f<a&&(a=f,r&&r.copy(s),o&&o.copy(t))}return this.closestPointToPoint(l,s),f=l.distanceToSquared(s),f<a&&(a=f,r&&r.copy(s),o&&o.copy(l)),this.closestPointToPoint(c,s),f=c.distanceToSquared(s),f<a&&(a=f,r&&r.copy(s),o&&o.copy(c)),Math.sqrt(a)}})(),J.prototype.intersectsTriangle=(function(){const s=new J,t=new lt,e=new lt,n=new M,i=new M,r=new M,o=new M,l=new rt,c=new rt,u=new M,f=new $,a=new $;function d(y,x,w,_){const A=n;!y.isDegenerateIntoPoint&&!y.isDegenerateIntoSegment?A.copy(y.plane.normal):A.copy(x.plane.normal);const P=y.satBounds,S=y.satAxes;for(let B=1;B<4;B++){const D=P[B],z=S[B];if(t.setFromPoints(z,x.points),D.isSeparated(t)||(o.copy(A).cross(z),t.setFromPoints(o,y.points),e.setFromPoints(o,x.points),t.isSeparated(e)))return!1}const T=x.satBounds,I=x.satAxes;for(let B=1;B<4;B++){const D=T[B],z=I[B];if(t.setFromPoints(z,y.points),D.isSeparated(t)||(o.crossVectors(A,z),t.setFromPoints(o,y.points),e.setFromPoints(o,x.points),t.isSeparated(e)))return!1}return w&&(_||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),w.start.set(0,0,0),w.end.set(0,0,0)),!0}function p(y,x,w,_,A,P,S,T,I,B,D){let z=S/(S-T);B.x=_+(A-_)*z,D.start.subVectors(x,y).multiplyScalar(z).add(y),z=S/(S-I),B.y=_+(P-_)*z,D.end.subVectors(w,y).multiplyScalar(z).add(y)}function m(y,x,w,_,A,P,S,T,I,B,D){if(A>0)p(y.c,y.a,y.b,_,x,w,I,S,T,B,D);else if(P>0)p(y.b,y.a,y.c,w,x,_,T,S,I,B,D);else if(T*I>0||S!=0)p(y.a,y.b,y.c,x,w,_,S,T,I,B,D);else if(T!=0)p(y.b,y.a,y.c,w,x,_,T,S,I,B,D);else if(I!=0)p(y.c,y.a,y.b,_,x,w,I,S,T,B,D);else return!0;return!1}function g(y,x,w,_){const A=x.degenerateSegment,P=y.plane.distanceToPoint(A.start),S=y.plane.distanceToPoint(A.end);return Q(P)?Q(S)?d(y,x,w,_):(w&&(w.start.copy(A.start),w.end.copy(A.start)),y.containsPoint(A.start)):Q(S)?(w&&(w.start.copy(A.end),w.end.copy(A.end)),y.containsPoint(A.end)):y.plane.intersectLine(A,n)!=null?(w&&(w.start.copy(n),w.end.copy(n)),y.containsPoint(n)):!1}function v(y,x,w){const _=x.a;return Q(y.plane.distanceToPoint(_))&&y.containsPoint(_)?(w&&(w.start.copy(_),w.end.copy(_)),!0):!1}function b(y,x,w){const _=y.degenerateSegment,A=x.a;return _.closestPointToPoint(A,!0,n),A.distanceToSquared(n)<fi?(w&&(w.start.copy(A),w.end.copy(A)),!0):!1}function h(y,x,w,_){if(y.isDegenerateIntoSegment)if(x.isDegenerateIntoSegment){const A=y.degenerateSegment,P=x.degenerateSegment,S=i,T=r;A.delta(S),P.delta(T);const I=n.subVectors(P.start,A.start),B=S.x*T.y-S.y*T.x;if(Q(B))return!1;const D=(I.x*T.y-I.y*T.x)/B,z=-(S.x*I.y-S.y*I.x)/B;if(D<0||D>1||z<0||z>1)return!1;const E=A.start.z+S.z*D,V=P.start.z+T.z*z;return Q(E-V)?(w&&(w.start.copy(A.start).addScaledVector(S,D),w.end.copy(A.start).addScaledVector(S,D)),!0):!1}else return x.isDegenerateIntoPoint?b(y,x,w):g(x,y,w,_);else{if(y.isDegenerateIntoPoint)return x.isDegenerateIntoPoint?x.a.distanceToSquared(y.a)<fi?(w&&(w.start.copy(y.a),w.end.copy(y.a)),!0):!1:x.isDegenerateIntoSegment?b(x,y,w):v(x,y,w);if(x.isDegenerateIntoPoint)return v(y,x,w);if(x.isDegenerateIntoSegment)return g(y,x,w,_)}}return function(x,w=null,_=!1){this.needsUpdate&&this.update(),x.isExtendedTriangle?x.needsUpdate&&x.update():(s.copy(x),s.update(),x=s);const A=h(this,x,w,_);if(A!==void 0)return A;const P=this.plane,S=x.plane;let T=S.distanceToPoint(this.a),I=S.distanceToPoint(this.b),B=S.distanceToPoint(this.c);Q(T)&&(T=0),Q(I)&&(I=0),Q(B)&&(B=0);const D=T*I,z=T*B;if(D>0&&z>0)return!1;let E=P.distanceToPoint(x.a),V=P.distanceToPoint(x.b),ht=P.distanceToPoint(x.c);Q(E)&&(E=0),Q(V)&&(V=0),Q(ht)&&(ht=0);const Xt=E*V,Yt=E*ht;if(Xt>0&&Yt>0)return!1;i.copy(P.normal),r.copy(S.normal);const je=i.cross(r);let Je=0,Qe=Math.abs(je.x);const qn=Math.abs(je.y);qn>Qe&&(Qe=qn,Je=1),Math.abs(je.z)>Qe&&(Je=2);const Mt=ks[Je],cs=this.a[Mt],as=this.b[Mt],ls=this.c[Mt],us=x.a[Mt],fs=x.b[Mt],ds=x.c[Mt];if(m(this,cs,as,ls,D,z,T,I,B,f,l))return d(this,x,w,_);if(m(x,us,fs,ds,Xt,Yt,E,V,ht,a,c))return d(this,x,w,_);if(f.y<f.x){const tn=f.y;f.y=f.x,f.x=tn,u.copy(l.start),l.start.copy(l.end),l.end.copy(u)}if(a.y<a.x){const tn=a.y;a.y=a.x,a.x=tn,u.copy(c.start),c.start.copy(c.end),c.end.copy(u)}return f.y<a.x||a.y<f.x?!1:(w&&(a.x>f.x?w.start.copy(c.start):w.start.copy(l.start),a.y<f.y?w.end.copy(c.end):w.end.copy(l.end)),!0)}})(),J.prototype.distanceToPoint=(function(){const s=new M;return function(e){return this.closestPointToPoint(e,s),e.distanceTo(s)}})(),J.prototype.distanceToTriangle=(function(){const s=new M,t=new M,e=["a","b","c"],n=new rt,i=new rt;return function(o,l=null,c=null){const u=l||c?n:null;if(this.intersectsTriangle(o,u,!0))return(l||c)&&(l&&u.getCenter(l),c&&u.getCenter(c)),0;let f=1/0;for(let a=0;a<3;a++){let d;const p=e[a],m=o[p];this.closestPointToPoint(m,s),d=m.distanceToSquared(s),d<f&&(f=d,l&&l.copy(s),c&&c.copy(m));const g=this[p];o.closestPointToPoint(g,s),d=g.distanceToSquared(s),d<f&&(f=d,l&&l.copy(g),c&&c.copy(s))}for(let a=0;a<3;a++){const d=e[a],p=e[(a+1)%3];n.set(this[d],this[p]);for(let m=0;m<3;m++){const g=e[m],v=e[(m+1)%3];i.set(o[g],o[v]),wn(n,i,s,t);const b=s.distanceToSquared(t);b<f&&(f=b,l&&l.copy(s),c&&c.copy(t))}}return Math.sqrt(f)}})();class Z{constructor(t,e,n){this.isOrientedBox=!0,this.min=new M,this.max=new M,this.matrix=new O,this.invMatrix=new O,this.points=new Array(8).fill().map(()=>new M),this.satAxes=new Array(3).fill().map(()=>new M),this.satBounds=new Array(3).fill().map(()=>new lt),this.alignedSatBounds=new Array(3).fill().map(()=>new lt),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}}Z.prototype.update=(function(){return function(){const t=this.matrix,e=this.min,n=this.max,i=this.points;for(let u=0;u<=1;u++)for(let f=0;f<=1;f++)for(let a=0;a<=1;a++){const d=1*u|2*f|4*a,p=i[d];p.x=u?n.x:e.x,p.y=f?n.y:e.y,p.z=a?n.z:e.z,p.applyMatrix4(t)}const r=this.satBounds,o=this.satAxes,l=i[0];for(let u=0;u<3;u++){const f=o[u],a=r[u],d=1<<u,p=i[d];f.subVectors(l,p),a.setFromPoints(f,i)}const c=this.alignedSatBounds;c[0].setFromPointsField(i,"x"),c[1].setFromPointsField(i,"y"),c[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})(),Z.prototype.intersectsBox=(function(){const s=new lt;return function(e){this.needsUpdate&&this.update();const n=e.min,i=e.max,r=this.satBounds,o=this.satAxes,l=this.alignedSatBounds;if(s.min=n.x,s.max=i.x,l[0].isSeparated(s)||(s.min=n.y,s.max=i.y,l[1].isSeparated(s))||(s.min=n.z,s.max=i.z,l[2].isSeparated(s)))return!1;for(let c=0;c<3;c++){const u=o[c],f=r[c];if(s.setFromBox(u,e),f.isSeparated(s))return!1}return!0}})(),Z.prototype.intersectsTriangle=(function(){const s=new J,t=new Array(3),e=new lt,n=new lt,i=new M;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(s.copy(o),s.update(),o=s);const l=this.satBounds,c=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let d=0;d<3;d++){const p=l[d],m=c[d];if(e.setFromPoints(m,t),p.isSeparated(e))return!1}const u=o.satBounds,f=o.satAxes,a=this.points;for(let d=0;d<3;d++){const p=u[d],m=f[d];if(e.setFromPoints(m,a),p.isSeparated(e))return!1}for(let d=0;d<3;d++){const p=c[d];for(let m=0;m<4;m++){const g=f[m];if(i.crossVectors(p,g),e.setFromPoints(i,t),n.setFromPoints(i,a),e.isSeparated(n))return!1}}return!0}})(),Z.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})(),Z.prototype.distanceToPoint=(function(){const s=new M;return function(e){return this.closestPointToPoint(e,s),e.distanceTo(s)}})(),Z.prototype.distanceToBox=(function(){const s=["x","y","z"],t=new Array(12).fill().map(()=>new rt),e=new Array(12).fill().map(()=>new rt),n=new M,i=new M;return function(o,l=0,c=null,u=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||u)&&(o.getCenter(i),this.closestPointToPoint(i,n),o.closestPointToPoint(n,i),c&&c.copy(n),u&&u.copy(i)),0;const f=l*l,a=o.min,d=o.max,p=this.points;let m=1/0;for(let v=0;v<8;v++){const b=p[v];i.copy(b).clamp(a,d);const h=b.distanceToSquared(i);if(h<m&&(m=h,c&&c.copy(b),u&&u.copy(i),h<f))return Math.sqrt(h)}let g=0;for(let v=0;v<3;v++)for(let b=0;b<=1;b++)for(let h=0;h<=1;h++){const y=(v+1)%3,x=(v+2)%3,w=b<<y|h<<x,_=1<<v|b<<y|h<<x,A=p[w],P=p[_];t[g].set(A,P);const T=s[v],I=s[y],B=s[x],D=e[g],z=D.start,E=D.end;z[T]=a[T],z[I]=b?a[I]:d[I],z[B]=h?a[B]:d[B],E[T]=d[T],E[I]=b?a[I]:d[I],E[B]=h?a[B]:d[B],g++}for(let v=0;v<=1;v++)for(let b=0;b<=1;b++)for(let h=0;h<=1;h++){i.x=v?d.x:a.x,i.y=b?d.y:a.y,i.z=h?d.z:a.z,this.closestPointToPoint(i,n);const y=i.distanceToSquared(n);if(y<m&&(m=y,c&&c.copy(n),u&&u.copy(i),y<f))return Math.sqrt(y)}for(let v=0;v<12;v++){const b=t[v];for(let h=0;h<12;h++){const y=e[h];wn(b,y,n,i);const x=n.distanceToSquared(i);if(x<m&&(m=x,c&&c.copy(n),u&&u.copy(i),x<f))return Math.sqrt(x)}}return Math.sqrt(m)}})();class Os extends Qt{constructor(){super(()=>new J)}}const tt=new Os,ne=new M,An=new M;function qs(s,t,e={},n=0,i=1/0){const r=n*n,o=i*i;let l=1/0,c=null;if(s.shapecast({boundsTraverseOrder:f=>(ne.copy(t).clamp(f.min,f.max),ne.distanceToSquared(t)),intersectsBounds:(f,a,d)=>d<l&&d<o,intersectsTriangle:(f,a)=>{f.closestPointToPoint(t,ne);const d=t.distanceToSquared(ne);return d<l&&(An.copy(ne),l=d,c=a),d<r}}),l===1/0)return null;const u=Math.sqrt(l);return e.point?e.point.copy(An):e.point=An.clone(),e.distance=u,e.faceIndex=c,e}const Se=parseInt(Zt)>=169,Ws=parseInt(Zt)<=161,wt=new M,At=new M,Bt=new M,Ie=new $,Me=new $,De=new $,di=new M,pi=new M,hi=new M,ie=new M;function $s(s,t,e,n,i,r,o,l){let c;if(r===$n?c=s.intersectTriangle(n,e,t,!0,i):c=s.intersectTriangle(t,e,n,r!==ps,i),c===null)return null;const u=s.origin.distanceTo(i);return u<o||u>l?null:{distance:u,point:i.clone()}}function mi(s,t,e,n,i,r,o,l,c,u,f){wt.fromBufferAttribute(t,r),At.fromBufferAttribute(t,o),Bt.fromBufferAttribute(t,l);const a=$s(s,wt,At,Bt,ie,c,u,f);if(a){if(n){Ie.fromBufferAttribute(n,r),Me.fromBufferAttribute(n,o),De.fromBufferAttribute(n,l),a.uv=new $;const p=K.getInterpolation(ie,wt,At,Bt,Ie,Me,De,a.uv);Se||(a.uv=p)}if(i){Ie.fromBufferAttribute(i,r),Me.fromBufferAttribute(i,o),De.fromBufferAttribute(i,l),a.uv1=new $;const p=K.getInterpolation(ie,wt,At,Bt,Ie,Me,De,a.uv1);Se||(a.uv1=p),Ws&&(a.uv2=a.uv1)}if(e){di.fromBufferAttribute(e,r),pi.fromBufferAttribute(e,o),hi.fromBufferAttribute(e,l),a.normal=new M;const p=K.getInterpolation(ie,wt,At,Bt,di,pi,hi,a.normal);a.normal.dot(s.direction)>0&&a.normal.multiplyScalar(-1),Se||(a.normal=p)}const d={a:r,b:o,c:l,normal:new M,materialIndex:0};if(K.getNormal(wt,At,Bt,d.normal),a.face=d,a.faceIndex=r,Se){const p=new M;K.getBarycoord(ie,wt,At,Bt,p),a.barycoord=p}}return a}function yi(s){return s&&s.isMaterial?s.side:s}function ze(s,t,e,n,i,r,o){const l=n*3;let c=l+0,u=l+1,f=l+2;const{index:a,groups:d}=s;s.index&&(c=a.getX(c),u=a.getX(u),f=a.getX(f));const{position:p,normal:m,uv:g,uv1:v}=s.attributes;if(Array.isArray(t)){const b=n*3;for(let h=0,y=d.length;h<y;h++){const{start:x,count:w,materialIndex:_}=d[h];if(b>=x&&b<x+w){const A=yi(t[_]),P=mi(e,p,m,g,v,c,u,f,A,r,o);if(P)if(P.faceIndex=n,P.face.materialIndex=_,i)i.push(P);else return P}}}else{const b=yi(t),h=mi(e,p,m,g,v,c,u,f,b,r,o);if(h)if(h.faceIndex=n,h.face.materialIndex=0,i)i.push(h);else return h}return null}function L(s,t,e,n){const i=s.a,r=s.b,o=s.c;let l=t,c=t+1,u=t+2;e&&(l=e.getX(l),c=e.getX(c),u=e.getX(u)),i.x=n.getX(l),i.y=n.getY(l),i.z=n.getZ(l),r.x=n.getX(c),r.y=n.getY(c),r.z=n.getZ(c),o.x=n.getX(u),o.y=n.getY(u),o.z=n.getZ(u)}const se=new M,oe=new M,re=new M,xi=new $,gi=new $,vi=new $;function Xs(s,t,e,n){const i=t.getIndex().array,r=t.getAttribute("position"),o=t.getAttribute("uv"),l=i[e*3],c=i[e*3+1],u=i[e*3+2];se.fromBufferAttribute(r,l),oe.fromBufferAttribute(r,c),re.fromBufferAttribute(r,u);let f=0;const a=t.groups,d=e*3;for(let g=0,v=a.length;g<v;g++){const b=a[g],{start:h,count:y}=b;if(d>=h&&d<h+y){f=b.materialIndex;break}}const p=n&&n.barycoord?n.barycoord:new M;K.getBarycoord(s,se,oe,re,p);let m=null;return o&&(xi.fromBufferAttribute(o,l),gi.fromBufferAttribute(o,c),vi.fromBufferAttribute(o,u),n&&n.uv?m=n.uv:m=new $,K.getInterpolation(s,se,oe,re,xi,gi,vi,m)),n?(n.face||(n.face={}),n.face.a=l,n.face.b=c,n.face.c=u,n.face.materialIndex=f,n.face.normal||(n.face.normal=new M),K.getNormal(se,oe,re,n.face.normal),m&&(n.uv=m),n.barycoord=p,n):{face:{a:l,b:c,c:u,materialIndex:f,normal:K.getNormal(se,oe,re,new M)},uv:m,barycoord:p}}function Ys(s,t,e,n,i,r,o,l){const{geometry:c,_indirectBuffer:u}=s;for(let f=n,a=n+i;f<a;f++)ze(c,t,e,f,r,o,l)}function Zs(s,t,e,n,i,r,o){const{geometry:l,_indirectBuffer:c}=s;let u=1/0,f=null;for(let a=n,d=n+i;a<d;a++){let p;p=ze(l,t,e,a,null,r,o),p&&p.distance<u&&(f=p,u=p.distance)}return f}function Ks(s,t,e,n,i,r,o){const{geometry:l}=e,{index:c}=l,u=l.attributes.position;for(let f=s,a=t+s;f<a;f++){let d;if(d=f,L(o,d*3,c,u),o.needsUpdate=!0,n(o,d,i,r))return!0}return!1}function Gs(s,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=s.geometry,n=e.index?e.index.array:null,i=e.attributes.position;let r,o,l,c,u=0;const f=s._roots;for(let d=0,p=f.length;d<p;d++)r=f[d],o=new Uint32Array(r),l=new Uint16Array(r),c=new Float32Array(r),a(0,u),u+=r.byteLength;function a(d,p,m=!1){const g=d*2;if(C(g,l)){const v=H(d,o),b=X(g,l);let h=1/0,y=1/0,x=1/0,w=-1/0,_=-1/0,A=-1/0;for(let P=3*v,S=3*(v+b);P<S;P++){let T=n[P];const I=i.getX(T),B=i.getY(T),D=i.getZ(T);I<h&&(h=I),I>w&&(w=I),B<y&&(y=B),B>_&&(_=B),D<x&&(x=D),D>A&&(A=D)}return c[d+0]!==h||c[d+1]!==y||c[d+2]!==x||c[d+3]!==w||c[d+4]!==_||c[d+5]!==A?(c[d+0]=h,c[d+1]=y,c[d+2]=x,c[d+3]=w,c[d+4]=_,c[d+5]=A,!0):!1}else{const v=U(d),b=k(d,o);let h=m,y=!1,x=!1;if(t){if(!h){const T=v/N+p/G,I=b/N+p/G;y=t.has(T),x=t.has(I),h=!y&&!x}}else y=!0,x=!0;const w=h||y,_=h||x;let A=!1;w&&(A=a(v,p,h));let P=!1;_&&(P=a(b,p,h));const S=A||P;if(S)for(let T=0;T<3;T++){const I=v+T,B=b+T,D=c[I],z=c[I+3],E=c[B],V=c[B+3];c[d+T]=D<E?D:E,c[d+T+3]=z>V?z:V}return S}}}function et(s,t,e,n,i){let r,o,l,c,u,f;const a=1/e.direction.x,d=1/e.direction.y,p=1/e.direction.z,m=e.origin.x,g=e.origin.y,v=e.origin.z;let b=t[s],h=t[s+3],y=t[s+1],x=t[s+3+1],w=t[s+2],_=t[s+3+2];return a>=0?(r=(b-m)*a,o=(h-m)*a):(r=(h-m)*a,o=(b-m)*a),d>=0?(l=(y-g)*d,c=(x-g)*d):(l=(x-g)*d,c=(y-g)*d),r>c||l>o||((l>r||isNaN(r))&&(r=l),(c<o||isNaN(o))&&(o=c),p>=0?(u=(w-v)*p,f=(_-v)*p):(u=(_-v)*p,f=(w-v)*p),r>f||u>o)?!1:((u>r||r!==r)&&(r=u),(f<o||o!==o)&&(o=f),r<=i&&o>=n)}function js(s,t,e,n,i,r,o,l){const{geometry:c,_indirectBuffer:u}=s;for(let f=n,a=n+i;f<a;f++){let d=u?u[f]:f;ze(c,t,e,d,r,o,l)}}function Js(s,t,e,n,i,r,o){const{geometry:l,_indirectBuffer:c}=s;let u=1/0,f=null;for(let a=n,d=n+i;a<d;a++){let p;p=ze(l,t,e,c?c[a]:a,null,r,o),p&&p.distance<u&&(f=p,u=p.distance)}return f}function Qs(s,t,e,n,i,r,o){const{geometry:l}=e,{index:c}=l,u=l.attributes.position;for(let f=s,a=t+s;f<a;f++){let d;if(d=e.resolveTriangleIndex(f),L(o,d*3,c,u),o.needsUpdate=!0,n(o,d,i,r))return!0}return!1}function to(s,t,e,n,i,r,o){F.setBuffer(s._roots[t]),et(0,F.float32Array,n,r,o)&&Bn(0,s,e,n,i,r,o),F.clearBuffer()}function Bn(s,t,e,n,i,r,o){const{float32Array:l,uint16Array:c,uint32Array:u}=F,f=s*2;if(C(f,c)){const d=H(s,u),p=X(f,c);Ys(t,e,n,d,p,i,r,o)}else{const d=U(s);et(d,l,n,r,o)&&Bn(d,t,e,n,i,r,o);const p=k(s,u);et(p,l,n,r,o)&&Bn(p,t,e,n,i,r,o)}}const eo=["x","y","z"];function no(s,t,e,n,i,r){F.setBuffer(s._roots[t]);let o=null;return et(0,F.float32Array,n,i,r)&&(o=Tn(0,s,e,n,i,r)),F.clearBuffer(),o}function Tn(s,t,e,n,i,r){const{float32Array:o,uint16Array:l,uint32Array:c}=F;let u=s*2;if(C(u,l)){const a=H(s,c),d=X(u,l);return Zs(t,e,n,a,d,i,r)}else{const a=be(s,c),d=eo[a],m=n.direction[d]>=0;let g,v;m?(g=U(s),v=k(s,c)):(g=k(s,c),v=U(s));const h=et(g,o,n,i,r)?Tn(g,t,e,n,i,r):null;if(h){const w=h.point[d];if(m?w<=o[v+a]:w>=o[v+a+3])return h}const x=et(v,o,n,i,r)?Tn(v,t,e,n,i,r):null;return h&&x?h.distance<=x.distance?h:x:h||x||null}}const Ee=new W,Ht=new J,Ut=new J,ce=new O,bi=new Z,Fe=new Z;function io(s,t,e,n){F.setBuffer(s._roots[t]);const i=Pn(0,s,e,n);return F.clearBuffer(),i}function Pn(s,t,e,n,i=null){const{float32Array:r,uint16Array:o,uint32Array:l}=F;let c=s*2;if(i===null&&(e.boundingBox||e.computeBoundingBox(),bi.set(e.boundingBox.min,e.boundingBox.max,n),i=bi),C(c,o)){const f=t.geometry,a=f.index,d=f.attributes.position,p=e.index,m=e.attributes.position,g=H(s,l),v=X(c,o);if(ce.copy(n).invert(),e.boundsTree)return R(s,r,Fe),Fe.matrix.copy(ce),Fe.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:h=>Fe.intersectsBox(h),intersectsTriangle:h=>{h.a.applyMatrix4(n),h.b.applyMatrix4(n),h.c.applyMatrix4(n),h.needsUpdate=!0;for(let y=g*3,x=(v+g)*3;y<x;y+=3)if(L(Ut,y,a,d),Ut.needsUpdate=!0,h.intersectsTriangle(Ut))return!0;return!1}});{const b=_e(e);for(let h=g*3,y=(v+g)*3;h<y;h+=3){L(Ht,h,a,d),Ht.a.applyMatrix4(ce),Ht.b.applyMatrix4(ce),Ht.c.applyMatrix4(ce),Ht.needsUpdate=!0;for(let x=0,w=b*3;x<w;x+=3)if(L(Ut,x,p,m),Ut.needsUpdate=!0,Ht.intersectsTriangle(Ut))return!0}}}else{const f=U(s),a=k(s,l);return R(f,r,Ee),!!(i.intersectsBox(Ee)&&Pn(f,t,e,n,i)||(R(a,r,Ee),i.intersectsBox(Ee)&&Pn(a,t,e,n,i)))}}const Ve=new O,_n=new Z,ae=new Z,so=new M,oo=new M,ro=new M,co=new M;function ao(s,t,e,n={},i={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),_n.set(t.boundingBox.min,t.boundingBox.max,e),_n.needsUpdate=!0;const l=s.geometry,c=l.attributes.position,u=l.index,f=t.attributes.position,a=t.index,d=tt.getPrimitive(),p=tt.getPrimitive();let m=so,g=oo,v=null,b=null;i&&(v=ro,b=co);let h=1/0,y=null,x=null;return Ve.copy(e).invert(),ae.matrix.copy(Ve),s.shapecast({boundsTraverseOrder:w=>_n.distanceToBox(w),intersectsBounds:(w,_,A)=>A<h&&A<o?(_&&(ae.min.copy(w.min),ae.max.copy(w.max),ae.needsUpdate=!0),!0):!1,intersectsRange:(w,_)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:P=>ae.distanceToBox(P),intersectsBounds:(P,S,T)=>T<h&&T<o,intersectsRange:(P,S)=>{for(let T=P,I=P+S;T<I;T++){L(p,3*T,a,f),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let B=w,D=w+_;B<D;B++){L(d,3*B,u,c),d.needsUpdate=!0;const z=d.distanceToTriangle(p,m,v);if(z<h&&(g.copy(m),b&&b.copy(v),h=z,y=B,x=T),z<r)return!0}}}});{const A=_e(t);for(let P=0,S=A;P<S;P++){L(p,3*P,a,f),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let T=w,I=w+_;T<I;T++){L(d,3*T,u,c),d.needsUpdate=!0;const B=d.distanceToTriangle(p,m,v);if(B<h&&(g.copy(m),b&&b.copy(v),h=B,y=T,x=P),B<r)return!0}}}}}),tt.releasePrimitive(d),tt.releasePrimitive(p),h===1/0?null:(n.point?n.point.copy(g):n.point=g.clone(),n.distance=h,n.faceIndex=y,i&&(i.point?i.point.copy(b):i.point=b.clone(),i.point.applyMatrix4(Ve),g.applyMatrix4(Ve),i.distance=g.sub(i.point).length(),i.faceIndex=x),n)}function lo(s,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=s.geometry,n=e.index?e.index.array:null,i=e.attributes.position;let r,o,l,c,u=0;const f=s._roots;for(let d=0,p=f.length;d<p;d++)r=f[d],o=new Uint32Array(r),l=new Uint16Array(r),c=new Float32Array(r),a(0,u),u+=r.byteLength;function a(d,p,m=!1){const g=d*2;if(C(g,l)){const v=H(d,o),b=X(g,l);let h=1/0,y=1/0,x=1/0,w=-1/0,_=-1/0,A=-1/0;for(let P=v,S=v+b;P<S;P++){const T=3*s.resolveTriangleIndex(P);for(let I=0;I<3;I++){let B=T+I;B=n?n[B]:B;const D=i.getX(B),z=i.getY(B),E=i.getZ(B);D<h&&(h=D),D>w&&(w=D),z<y&&(y=z),z>_&&(_=z),E<x&&(x=E),E>A&&(A=E)}}return c[d+0]!==h||c[d+1]!==y||c[d+2]!==x||c[d+3]!==w||c[d+4]!==_||c[d+5]!==A?(c[d+0]=h,c[d+1]=y,c[d+2]=x,c[d+3]=w,c[d+4]=_,c[d+5]=A,!0):!1}else{const v=U(d),b=k(d,o);let h=m,y=!1,x=!1;if(t){if(!h){const T=v/N+p/G,I=b/N+p/G;y=t.has(T),x=t.has(I),h=!y&&!x}}else y=!0,x=!0;const w=h||y,_=h||x;let A=!1;w&&(A=a(v,p,h));let P=!1;_&&(P=a(b,p,h));const S=A||P;if(S)for(let T=0;T<3;T++){const I=v+T,B=b+T,D=c[I],z=c[I+3],E=c[B],V=c[B+3];c[d+T]=D<E?D:E,c[d+T+3]=z>V?z:V}return S}}}function uo(s,t,e,n,i,r,o){F.setBuffer(s._roots[t]),et(0,F.float32Array,n,r,o)&&Sn(0,s,e,n,i,r,o),F.clearBuffer()}function Sn(s,t,e,n,i,r,o){const{float32Array:l,uint16Array:c,uint32Array:u}=F,f=s*2;if(C(f,c)){const d=H(s,u),p=X(f,c);js(t,e,n,d,p,i,r,o)}else{const d=U(s);et(d,l,n,r,o)&&Sn(d,t,e,n,i,r,o);const p=k(s,u);et(p,l,n,r,o)&&Sn(p,t,e,n,i,r,o)}}const fo=["x","y","z"];function po(s,t,e,n,i,r){F.setBuffer(s._roots[t]);let o=null;return et(0,F.float32Array,n,i,r)&&(o=In(0,s,e,n,i,r)),F.clearBuffer(),o}function In(s,t,e,n,i,r){const{float32Array:o,uint16Array:l,uint32Array:c}=F;let u=s*2;if(C(u,l)){const a=H(s,c),d=X(u,l);return Js(t,e,n,a,d,i,r)}else{const a=be(s,c),d=fo[a],m=n.direction[d]>=0;let g,v;m?(g=U(s),v=k(s,c)):(g=k(s,c),v=U(s));const h=et(g,o,n,i,r)?In(g,t,e,n,i,r):null;if(h){const w=h.point[d];if(m?w<=o[v+a]:w>=o[v+a+3])return h}const x=et(v,o,n,i,r)?In(v,t,e,n,i,r):null;return h&&x?h.distance<=x.distance?h:x:h||x||null}}const Re=new W,kt=new J,Ot=new J,le=new O,wi=new Z,Ce=new Z;function ho(s,t,e,n){F.setBuffer(s._roots[t]);const i=Mn(0,s,e,n);return F.clearBuffer(),i}function Mn(s,t,e,n,i=null){const{float32Array:r,uint16Array:o,uint32Array:l}=F;let c=s*2;if(i===null&&(e.boundingBox||e.computeBoundingBox(),wi.set(e.boundingBox.min,e.boundingBox.max,n),i=wi),C(c,o)){const f=t.geometry,a=f.index,d=f.attributes.position,p=e.index,m=e.attributes.position,g=H(s,l),v=X(c,o);if(le.copy(n).invert(),e.boundsTree)return R(s,r,Ce),Ce.matrix.copy(le),Ce.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:h=>Ce.intersectsBox(h),intersectsTriangle:h=>{h.a.applyMatrix4(n),h.b.applyMatrix4(n),h.c.applyMatrix4(n),h.needsUpdate=!0;for(let y=g,x=v+g;y<x;y++)if(L(Ot,3*t.resolveTriangleIndex(y),a,d),Ot.needsUpdate=!0,h.intersectsTriangle(Ot))return!0;return!1}});{const b=_e(e);for(let h=g,y=v+g;h<y;h++){const x=t.resolveTriangleIndex(h);L(kt,3*x,a,d),kt.a.applyMatrix4(le),kt.b.applyMatrix4(le),kt.c.applyMatrix4(le),kt.needsUpdate=!0;for(let w=0,_=b*3;w<_;w+=3)if(L(Ot,w,p,m),Ot.needsUpdate=!0,kt.intersectsTriangle(Ot))return!0}}}else{const f=U(s),a=k(s,l);return R(f,r,Re),!!(i.intersectsBox(Re)&&Mn(f,t,e,n,i)||(R(a,r,Re),i.intersectsBox(Re)&&Mn(a,t,e,n,i)))}}const Ne=new O,Dn=new Z,ue=new Z,mo=new M,yo=new M,xo=new M,go=new M;function vo(s,t,e,n={},i={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Dn.set(t.boundingBox.min,t.boundingBox.max,e),Dn.needsUpdate=!0;const l=s.geometry,c=l.attributes.position,u=l.index,f=t.attributes.position,a=t.index,d=tt.getPrimitive(),p=tt.getPrimitive();let m=mo,g=yo,v=null,b=null;i&&(v=xo,b=go);let h=1/0,y=null,x=null;return Ne.copy(e).invert(),ue.matrix.copy(Ne),s.shapecast({boundsTraverseOrder:w=>Dn.distanceToBox(w),intersectsBounds:(w,_,A)=>A<h&&A<o?(_&&(ue.min.copy(w.min),ue.max.copy(w.max),ue.needsUpdate=!0),!0):!1,intersectsRange:(w,_)=>{if(t.boundsTree){const A=t.boundsTree;return A.shapecast({boundsTraverseOrder:P=>ue.distanceToBox(P),intersectsBounds:(P,S,T)=>T<h&&T<o,intersectsRange:(P,S)=>{for(let T=P,I=P+S;T<I;T++){const B=A.resolveTriangleIndex(T);L(p,3*B,a,f),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let D=w,z=w+_;D<z;D++){const E=s.resolveTriangleIndex(D);L(d,3*E,u,c),d.needsUpdate=!0;const V=d.distanceToTriangle(p,m,v);if(V<h&&(g.copy(m),b&&b.copy(v),h=V,y=D,x=T),V<r)return!0}}}})}else{const A=_e(t);for(let P=0,S=A;P<S;P++){L(p,3*P,a,f),p.a.applyMatrix4(e),p.b.applyMatrix4(e),p.c.applyMatrix4(e),p.needsUpdate=!0;for(let T=w,I=w+_;T<I;T++){const B=s.resolveTriangleIndex(T);L(d,3*B,u,c),d.needsUpdate=!0;const D=d.distanceToTriangle(p,m,v);if(D<h&&(g.copy(m),b&&b.copy(v),h=D,y=T,x=P),D<r)return!0}}}}}),tt.releasePrimitive(d),tt.releasePrimitive(p),h===1/0?null:(n.point?n.point.copy(g):n.point=g.clone(),n.distance=h,n.faceIndex=y,i&&(i.point?i.point.copy(b):i.point=b.clone(),i.point.applyMatrix4(Ne),g.applyMatrix4(Ne),i.distance=g.sub(i.point).length(),i.faceIndex=x),n)}function Ai(s,t,e){return s===null?null:(s.point.applyMatrix4(t.matrixWorld),s.distance=s.point.distanceTo(e.ray.origin),s.object=t,s)}const Le=new Z,He=new Kt,Bi=new M,Ti=new O,Pi=new M,zn=["getX","getY","getZ"];class vt extends ee{static serialize(t,e={}){e={cloneBuffers:!0,...e};const n=t.geometry,i=t._roots,r=t._indirectBuffer,o=n.getIndex(),l={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(l.roots=i.map(c=>c.slice()),l.index=o?o.array.slice():null,l.indirectBuffer=r?r.slice():null):(l.roots=i,l.index=o?o.array:null,l.indirectBuffer=r),l}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};const{index:i,roots:r,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),c(r));const l=new vt(e,{...n,[zt]:!0});if(l._roots=r,l._indirectBuffer=o||null,n.setIndex){const u=e.getIndex();if(u===null){const f=new mt(t.index,1,!1);e.setIndex(f)}else u.array!==i&&(u.array.set(i),u.needsUpdate=!0)}return l;function c(u){for(let f=0;f<u.length;f++){const a=u[f],d=new Uint32Array(a),p=new Uint16Array(a);for(let m=0,g=a.byteLength/G;m<g;m++){const v=N*m,b=2*v;C(b,p)||(d[v+6]=d[v+6]/N-m)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}constructor(t,e={}){e.maxLeafTris&&(console.warn('MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.'),e={...e,targetLeafSize:e.maxLeafTris}),super(t,e)}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){const i=this.geometry,r=this._indirectBuffer,o=i.attributes.position,l=i.index?i.index.array:null,u=(r?r[t]:t)*3;let f=u+0,a=u+1,d=u+2;l&&(f=l[f],a=l[a],d=l[d]);for(let p=0;p<3;p++){const m=o[zn[p]](f),g=o[zn[p]](a),v=o[zn[p]](d);let b=m;g<b&&(b=g),v<b&&(b=v);let h=m;g>h&&(h=g),v>h&&(h=v),e[n+p]=b,e[n+p+3]=h}return e}computePrimitiveBounds(t,e,n){const i=this.geometry,r=this._indirectBuffer,o=i.attributes.position,l=i.index?i.index.array:null,c=o.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");const u=o.array,f=o.offset||0;let a=3;o.isInterleavedBufferAttribute&&(a=o.data.stride);const d=["getX","getY","getZ"],p=n.offset;for(let m=t,g=t+e;m<g;m++){const b=(r?r[m]:m)*3,h=(m-p)*6;let y=b+0,x=b+1,w=b+2;l&&(y=l[y],x=l[x],w=l[w]),c||(y=y*a+f,x=x*a+f,w=w*a+f);for(let _=0;_<3;_++){let A,P,S;c?(A=o[d[_]](y),P=o[d[_]](x),S=o[d[_]](w)):(A=u[y+_],P=u[x+_],S=u[w+_]);let T=A;P<T&&(T=P),S<T&&(T=S);let I=A;P>I&&(I=P),S>I&&(I=S);const B=(I-T)/2,D=_*2;n[h+D+0]=T+B,n[h+D+1]=B+(Math.abs(T)+B)*ve}}return n}raycastObject3D(t,e,n=[]){const{material:i}=t;if(i===void 0)return;Ti.copy(t.matrixWorld).invert(),He.copy(e.ray).applyMatrix4(Ti),Pi.setFromMatrixScale(t.matrixWorld),Bi.copy(He.direction).multiply(Pi);const r=Bi.length(),o=e.near/r,l=e.far/r;if(e.firstHitOnly===!0){let c=this.raycastFirst(He,i,o,l);c=Ai(c,t,e),c&&n.push(c)}else{const c=this.raycast(He,i,o,l);for(let u=0,f=c.length;u<f;u++){const a=Ai(c[u],t,e);a&&n.push(a)}}return n}refit(t=null){return(this.indirect?lo:Gs)(this,t)}raycast(t,e=en,n=0,i=1/0){const r=this._roots,o=[],l=this.indirect?uo:to;for(let c=0,u=r.length;c<u;c++)l(this,c,e,t,o,n,i);return o}raycastFirst(t,e=en,n=0,i=1/0){const r=this._roots;let o=null;const l=this.indirect?po:no;for(let c=0,u=r.length;c<u;c++){const f=l(this,c,e,t,n,i);f!=null&&(o==null||f.distance<o.distance)&&(o=f)}return o}intersectsGeometry(t,e){let n=!1;const i=this._roots,r=this.indirect?ho:io;for(let o=0,l=i.length;o<l&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){const e=tt.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?Qs:Ks});return tt.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:i,intersectsTriangles:r}=n;const o=tt.getPrimitive(),l=this.geometry.index,c=this.geometry.attributes.position,u=this.indirect?m=>{const g=this.resolveTriangleIndex(m);L(o,g*3,l,c)}:m=>{L(o,m*3,l,c)},f=tt.getPrimitive(),a=t.geometry.index,d=t.geometry.attributes.position,p=t.indirect?m=>{const g=t.resolveTriangleIndex(m);L(f,g*3,a,d)}:m=>{L(f,m*3,a,d)};if(r){if(!(t instanceof vt))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');const m=(g,v,b,h,y,x,w,_)=>{for(let A=b,P=b+h;A<P;A++){p(A),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let S=g,T=g+v;S<T;S++)if(u(S),o.needsUpdate=!0,r(o,f,S,A,y,x,w,_))return!0}return!1};if(i){const g=i;i=function(v,b,h,y,x,w,_,A){return g(v,b,h,y,x,w,_,A)?!0:m(v,b,h,y,x,w,_,A)}}else i=m}return super.bvhcast(t,e,{intersectsRanges:i})}intersectsBox(t,e){return Le.set(t.min,t.max,e),Le.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Le.intersectsBox(n),intersectsTriangle:n=>Le.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},i={},r=0,o=1/0){return(this.indirect?vo:ao)(this,t,e,n,i,r,o)}closestPointToPoint(t,e={},n=0,i=1/0){return qs(this,t,e,n,i)}}const _i=new O,qt=new Kt,Si=new Qt(()=>new rt),En=new M,Ii=new M,Ue=new W,Fn=new M,Mi=["getX","getY","getZ"];class Di extends ee{get primitiveStride(){return 2}writePrimitiveBounds(t,e,n){const i=this._indirectBuffer,{geometry:r,primitiveStride:o}=this,l=r.attributes.position,c=r.index,u=c?c.count:l.count;let a=(i?i[t]:t)*o,d=(a+1)%u;c&&(a=c.getX(a),d=c.getX(d));for(let p=0;p<3;p++){const m=l[Mi[p]](a),g=l[Mi[p]](d),v=m<g?m:g,b=m>g?m:g;e[n+p]=v,e[n+p+3]=b}return e}shapecast(t){const e=Si.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsLine,scratchPrimitive:e,iterate:wo});return Si.releasePrimitive(e),n}raycastObject3D(t,e,n=[]){const{matrixWorld:i}=t,{firstHitOnly:r}=e;_i.copy(i).invert(),qt.copy(e.ray).applyMatrix4(_i);const l=e.params.Line.threshold/((t.scale.x+t.scale.y+t.scale.z)/3),c=l*l;let u=null,f=1/0;return this.shapecast({boundsTraverseOrder:a=>a.distanceToPoint(qt.origin),intersectsBounds:a=>{if(Ue.copy(a).expandByScalar(l),r){if(!qt.intersectBox(Ue,Fn))return j;let d;return Ue.containsPoint(qt.origin)?d=0:(Fn.applyMatrix4(i),d=e.ray.origin.distanceTo(Fn)),d<f?ut:j}else return qt.intersectsBox(Ue)?ut:j},intersectsLine:(a,d)=>{if(qt.distanceSqToSegment(a.start,a.end,En,Ii)>c)return;En.applyMatrix4(t.matrixWorld);const m=e.ray.origin.distanceTo(En);m<e.near||m>e.far||r&&m>=f||(f=m,d=this.resolvePrimitiveIndex(d),u={distance:m,point:Ii.clone().applyMatrix4(i),index:d*this.primitiveStride,face:null,faceIndex:null,barycoord:null,object:t},r||n.push(u))}}),r&&u&&n.push(u),n}}class zi extends Di{get primitiveStride(){return 1}constructor(t,e={}){e={...e,indirect:!0},super(t,e)}}class bo extends zi{getRootRanges(...t){const e=super.getRootRanges(...t);return e.forEach(n=>n.count--),e}}function wo(s,t,e,n,i,r,o){const{geometry:l,primitiveStride:c}=e,{index:u}=l,f=l.attributes.position,a=u?u.count:f.count;for(let d=s,p=t+s;d<p;d++){let g=e.resolvePrimitiveIndex(d)*c,v=(g+1)%a;if(u&&(g=u.getX(g),v=u.getX(v)),o.start.fromBufferAttribute(f,g),o.end.fromBufferAttribute(f,v),n(o,d,i,r))return!0}return!1}const Ei=new O,Tt=new Kt,Fi=new Qt(()=>new M),ke=new W,Vn=new M;class Ao extends ee{get primitiveStride(){return 1}writePrimitiveBounds(t,e,n){const i=this._indirectBuffer,{geometry:r}=this,o=r.attributes.position,l=r.index;let c=i?i[t]:t;l&&(c=l.getX(c));const u=o.getX(c),f=o.getY(c),a=o.getZ(c);return e[n+0]=u,e[n+1]=f,e[n+2]=a,e[n+3]=u,e[n+4]=f,e[n+5]=a,e}shapecast(t){const e=Fi.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsPoint,scratchPrimitive:e,iterate:Bo});return Fi.releasePrimitive(e),n}raycastObject3D(t,e,n=[]){const{geometry:i}=this,{matrixWorld:r}=t,{firstHitOnly:o}=e;Ei.copy(r).invert(),Tt.copy(e.ray).applyMatrix4(Ei);const c=e.params.Points.threshold/((t.scale.x+t.scale.y+t.scale.z)/3),u=c*c;let f=null,a=1/0;return this.shapecast({boundsTraverseOrder:d=>d.distanceToPoint(Tt.origin),intersectsBounds:d=>{if(ke.copy(d).expandByScalar(c),o){if(!Tt.intersectBox(ke,Vn))return j;let p;return ke.containsPoint(Tt.origin)?p=0:(Vn.applyMatrix4(r),p=e.ray.origin.distanceTo(Vn)),p<a?ut:j}else return Tt.intersectsBox(ke)?ut:j},intersectsPoint:(d,p)=>{const m=Tt.distanceSqToPoint(d);if(m<u){const g=new M;Tt.closestPointToPoint(d,g),g.applyMatrix4(r);const v=e.ray.origin.distanceTo(g);if(v<e.near||v>e.far||o&&v>=a)return;a=v,p=this.resolvePrimitiveIndex(p),f={distance:v,distanceToRay:Math.sqrt(m),point:g,index:i.index?i.index.getX(p):p,face:null,faceIndex:null,barycoord:null,object:t},o||n.push(f)}}}),o&&f&&n.push(f),n}}function Bo(s,t,e,n,i,r,o){const{geometry:l}=e,{index:c}=l,u=l.attributes.position;for(let f=s,a=t+s;f<a;f++){const d=e.resolvePrimitiveIndex(f),p=c?c.array[d]:d;if(o.fromBufferAttribute(u,p),n(o,f,i,r))return!0}return!1}const nt=new bt,q=new O,fe=new O,Vi=new W,Wt=new Xn,dt=new M,de=new Kt,it=new Gt,Ri={};class To extends bn{constructor(t,e={}){e={precise:!1,includeInstances:!0,matrixWorld:Array.isArray(t)?new O:t.matrixWorld,targetLeafSize:1,...e},super();const n=new Set;Ci(t,n);const i=Array.from(n),r=Math.ceil(Math.log2(i.length)),o=(1<<r)-1;this.objects=i,this.idBits=r,this.idMask=o,this.primitiveBuffer=null,this.primitiveBufferStride=1,this.precise=e.precise,this.includeInstances=e.includeInstances,this.matrixWorld=e.matrixWorld,this.init(e)}getObjectFromId(t){const{idMask:e,objects:n}=this,i=Rn(t,e);return n[i]}getInstanceFromId(t){const{idMask:e,idBits:n}=this;return Cn(t,n,e)}init(t){const{objects:e,idBits:n,matrixWorld:i}=this;fe.copy(i).invert(),this.primitiveBuffer=new Uint32Array(this._countPrimitives(e)),this._fillPrimitiveBuffer(e,n,this.primitiveBuffer),super.init(t)}refit(...t){fe.copy(this.matrixWorld).invert(),super.refit(...t)}writePrimitiveBounds(t,e,n){const{primitiveBuffer:i}=this;this._getPrimitiveBoundingBox(i[t],fe,Vi);const{min:r,max:o}=Vi;e[n+0]=r.x,e[n+1]=r.y,e[n+2]=r.z,e[n+3]=o.x,e[n+4]=o.y,e[n+5]=o.z}getRootRanges(){return[{offset:0,count:this.primitiveBuffer.length}]}shapecast(t){return super.shapecast({...t,intersectsPrimitive:t.intersectsObject,scratchPrimitive:null,iterate:Po})}raycast(t,e=[]){const{matrixWorld:n,includeInstances:i}=this,{firstHitOnly:r}=t,o=[];fe.copy(n).invert(),de.copy(t.ray).applyMatrix4(fe);let l=1/0,c=null;return this.shapecast({boundsTraverseOrder:u=>u.distanceToPoint(de.origin),intersectsBounds:u=>{if(r){if(!de.intersectBox(u,dt))return j;let f;return u.containsPoint(de.origin)?f=0:(dt.applyMatrix4(n),f=t.ray.origin.distanceTo(dt)),f<l?ut:j}else return de.intersectsBox(u)?ut:j},intersectsObject(u,f){if(u.visible){if(o.length=0,u.isInstancedMesh&&i)it.geometry=u.geometry,it.material=u.material,u.getMatrixAt(f,it.matrixWorld),it.matrixWorld.premultiply(u.matrixWorld),it.raycast(t,o),o.forEach(a=>{a.object=u,a.instanceId=f}),it.material=null;else if(u.isBatchedMesh&&i){if(!u.getVisibleAt(f))return;const a=u.getGeometryIdAt(f),d=u.getGeometryRangeAt(a,Ri);nt.index=u.geometry.index,nt.attributes=u.geometry.attributes,nt.setDrawRange(d.start,d.count),it.geometry=nt,it.material=u.material,u.getMatrixAt(f,it.matrixWorld),it.matrixWorld.premultiply(u.matrixWorld),it.raycast(t,o),o.forEach(p=>{p.object=u,p.batchId=f}),it.material=null,nt.index=null,nt.attributes=null,nt.setDrawRange(0,1/0)}else u.raycast(t,o);r?o.forEach(a=>{a.distance<l&&(l=a.distance,c=a)}):e.push(...o)}}}),r&&c&&e.push(c),e}_getPrimitiveBoundingBox(t,e,n){const{objects:i,idMask:r,idBits:o,precise:l,includeInstances:c}=this,u=Rn(t,r),f=Cn(t,o,r),a=i[u];if(!c&&(a.isInstancedMesh||a.isBatchedMesh))a.boundingBox||a.computeBoundingBox(),a.boundingSphere||a.computeBoundingSphere(),q.copy(a.matrixWorld).premultiply(e),Wt.copy(a.boundingSphere).applyMatrix4(q),n.copy(a.boundingBox).applyMatrix4(q),Nn(n,Wt);else if(l)if(a.isInstancedMesh)a.getMatrixAt(f,q),q.premultiply(a.matrixWorld).premultiply(e),Ni(a.geometry,q,n);else if(a.isBatchedMesh){const d=a.getGeometryIdAt(f),p=a.getGeometryRangeAt(d,Ri);nt.index=a.geometry.index,nt.attributes=a.geometry.attributes,nt.setDrawRange(p.start,p.count),a.getMatrixAt(f,q),q.premultiply(a.matrixWorld).premultiply(e),Ni(nt,q,n),nt.attributes=null}else q.copy(a.matrixWorld).premultiply(e),n.setFromObject(a,!0).applyMatrix4(e);else if(a.isInstancedMesh)a.geometry.boundingBox||a.geometry.computeBoundingBox(),a.geometry.boundingSphere||a.geometry.computeBoundingSphere(),a.getMatrixAt(f,q),q.premultiply(a.matrixWorld).premultiply(e),Wt.copy(a.geometry.boundingSphere).applyMatrix4(q),n.copy(a.geometry.boundingBox).applyMatrix4(q),Nn(n,Wt);else if(a.isBatchedMesh){const d=a.getGeometryIdAt(f);a.getMatrixAt(f,q),q.premultiply(a.matrixWorld).premultiply(e),a.getBoundingSphereAt(d,Wt).applyMatrix4(q),a.getBoundingBoxAt(d,n).applyMatrix4(q),Nn(n,Wt)}else n.setFromObject(a,!1).applyMatrix4(e)}_countPrimitives(t){const{includeInstances:e}=this;let n=0;return t.forEach(i=>{if(i.isInstancedMesh&&e)n+=i.count;else if(i.isBatchedMesh&&e){if(!("instanceCount"in i))throw new Error("ObjectBVH: Three.js revision >= r169 is required to use BatchedMesh.");n+=i.instanceCount}else n++}),n}_fillPrimitiveBuffer(t,e,n){const{includeInstances:i}=this;let r=0;t.forEach((o,l)=>{if(o.isInstancedMesh&&i){const c=o.count;for(let u=0;u<c;u++)n[r]=u<<e|l,r++}else if(o.isBatchedMesh&&i){const{instanceCount:c,maxInstanceCount:u}=o;let f=0,a=0;for(;f<c&&a<u;){try{o.getVisibleAt(a),n[r]=a<<e|l,f++,r++}catch{}a++}}else n[r]=l,r++})}}function Rn(s,t){return s&t}function Cn(s,t,e){return(s&~e)>>>t}function Ci(s,t=new Set){Array.isArray(s)?s.forEach(e=>Ci(e,t)):s.traverse(e=>{(e.isMesh||e.isLine||e.isPoints)&&t.add(e)})}function Ni(s,t,e){e.makeEmpty();const n=s.drawRange,i=s.index,r=s.attributes.position,o=n.start,l=i?i.count:r.count,c=Math.min(l-o,n.count);for(let u=o,f=o+c;u<f;u++){let a=u;i&&(a=i.getX(a)),dt.fromBufferAttribute(r,a).applyMatrix4(t),e.expandByPoint(dt)}return e}function Po(s,t,e,n,i,r){const{primitiveBuffer:o,objects:l,idMask:c,idBits:u}=e;for(let f=s,a=t+s;f<a;f++){const d=o[f],p=Rn(d,c),m=Cn(d,u,c),g=l[p];if(n(g,m,i,r))return!0}return!1}function Nn(s,t){dt.copy(t.center).addScalar(-t.radius),s.min.max(dt),dt.copy(t.center).addScalar(t.radius),s.max.min(dt)}const Li=new M,Hi=new M,Ui=new M,pt=new Kt,ki=new O,Pt=new M,Ln=new M,_o=["x","y","z"],Oe=parseInt(Zt)>=169,So=parseInt(Zt)<=161,qe=new $,We=new $,$e=new $,Oi=new M,qi=new M,Wi=new M;class Io extends ee{get primitiveStride(){return 3}constructor(t,e={}){if(!t.isMesh)throw new Error("SkinnedMeshBVH: First argument must be a Mesh.");super(t.geometry,{...e,[zt]:!0}),this.mesh=t,e[zt]||this.init(e)}writePrimitiveBounds(t,e,n){const{mesh:i,geometry:r}=this,o=this._indirectBuffer,l=r.index?r.index.array:null,u=(o?o[t]:t)*3;let f=u+0,a=u+1,d=u+2;l&&(f=l[f],a=l[a],d=l[d]),i.getVertexPosition(f,Li),i.getVertexPosition(a,Hi),i.getVertexPosition(d,Ui);for(let p=0;p<3;p++){const m=_o[p],g=Li[m],v=Hi[m],b=Ui[m];let h=g;v<h&&(h=v),b<h&&(h=b);let y=g;v>y&&(y=v),b>y&&(y=b),e[n+p]=h,e[n+p+3]=y}return e}shapecast(t){const e=new J;return super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:Mo})}raycastObject3D(t,e,n=[]){const{material:i}=t;if(i===void 0)return;const{matrixWorld:r}=t,{firstHitOnly:o}=e;ki.copy(r).invert(),pt.copy(e.ray).applyMatrix4(ki);let l=null,c=1/0;return this.shapecast({boundsTraverseOrder:u=>u.distanceToPoint(pt.origin),intersectsBounds:u=>{if(o){if(!pt.intersectBox(u,Ln))return j;let f;return u.containsPoint(pt.origin)?f=0:(Ln.applyMatrix4(r),f=e.ray.origin.distanceTo(Ln)),f<c?ut:j}else return pt.intersectsBox(u)?ut:j},intersectsTriangle:(u,f)=>{let a=null;if(i.side===en?a=pt.intersectTriangle(u.a,u.b,u.c,!0,Pt):i.side===$n?a=pt.intersectTriangle(u.c,u.b,u.a,!0,Pt):a=pt.intersectTriangle(u.a,u.b,u.c,!1,Pt),!a)return;a=a.clone().applyMatrix4(r);const d=e.ray.origin.distanceTo(a);if(d>=e.near&&d<=e.far){if(o&&d>=c)return;const{geometry:p}=this,{index:m}=p,g=this.resolvePrimitiveIndex(f),v=g*3;let b=v+0,h=v+1,y=v+2;m&&(b=m.array[b],h=m.array[h],y=m.array[y]);const x={distance:d,point:a.clone(),object:t,uv:null,uv1:null,normal:null,face:{a:b,b:h,c:y,normal:K.getNormal(u.a,u.b,u.c,new M),materialIndex:0},faceIndex:g};if(Oe){const P=new M;K.getBarycoord(Pt,u.a,u.b,u.c,P),x.barycoord=P}const w=p.attributes.uv,_=p.attributes.uv1,A=p.attributes.normal;if(w){qe.fromBufferAttribute(w,b),We.fromBufferAttribute(w,h),$e.fromBufferAttribute(w,y),x.uv=new $;const P=K.getInterpolation(Pt,u.a,u.b,u.c,qe,We,$e,x.uv);Oe||(x.uv=P)}if(_){qe.fromBufferAttribute(_,b),We.fromBufferAttribute(_,h),$e.fromBufferAttribute(_,y),x.uv1=new $;const P=K.getInterpolation(Pt,u.a,u.b,u.c,qe,We,$e,x.uv1);Oe||(x.uv1=P),So&&(x.uv2=x.uv1)}if(A){Oi.fromBufferAttribute(A,b),qi.fromBufferAttribute(A,h),Wi.fromBufferAttribute(A,y),x.normal=new M;const P=K.getInterpolation(Pt,u.a,u.b,u.c,Oi,qi,Wi,x.normal);x.normal.dot(pt.direction)>0&&x.normal.multiplyScalar(-1),Oe||(x.normal=P)}c=x.distance,l=x,o||n.push(x)}}}),o&&l&&n.push(l),n}}function Mo(s,t,e,n,i,r,o){const{mesh:l,geometry:c}=e,u=c.index?c.index.array:null;for(let f=s,a=t+s;f<a;f++){const d=e.resolvePrimitiveIndex(f);let p=3*d+0,m=3*d+1,g=3*d+2;if(u&&(p=u[p],m=u[m],g=u[g]),l.getVertexPosition(p,o.a),l.getVertexPosition(m,o.b),l.getVertexPosition(g,o.c),o.needsUpdate=!0,n(o,f,i,r))return!0}return!1}const $i=new W,Xi=new O,Hn=new M;class Do extends hs{get isMesh(){return!this.displayEdges}get isLineSegments(){return this.displayEdges}get isLine(){return this.displayEdges}getVertexPosition(...t){return Gt.prototype.getVertexPosition.call(this,...t)}constructor(t,e,n=10,i=0){super(),this.material=e,this.geometry=new bt,this.name="BVHRootHelper",this.depth=n,this.displayParents=!1,this.bvh=t,this.displayEdges=!0,this._group=i}raycast(){}intersectsFrustum(t){return t.intersectsObject(this)}update(){const t=this.bvh;this.geometry.dispose(),this.visible=!1,t&&(this.geometry=this.getGeometry(t),this.visible=!0)}getGeometry(t){const e=this._group;let n=null;if(e!==-1)n=this.getBVHBoundPositions(t,e);else{const o=t._roots.map((u,f)=>this.getBVHBoundPositions(t,f)),l=o.reduce((u,f)=>u+f.length,0);n=new Float32Array(l);let c=0;o.forEach(u=>{n.set(u,c),c+=u.length})}const i=this.getBVHBoundIndices(n),r=new bt;return r.setIndex(new mt(i,1,!1)),r.setAttribute("position",new mt(n,3,!1)),r}getBVHBoundIndices(t){const e=t.length/24;let n,i;this.displayEdges?i=new Uint8Array([0,4,1,5,2,6,3,7,0,2,1,3,4,6,5,7,0,1,2,3,4,5,6,7]):i=new Uint8Array([0,1,2,2,1,3,4,6,5,6,7,5,1,4,5,0,4,1,2,3,6,3,7,6,0,2,4,2,6,4,1,5,3,3,5,7]),t.length>65535?n=new Uint32Array(i.length*e):n=new Uint16Array(i.length*e);const r=i.length;for(let o=0;o<e;o++){const l=o*8,c=o*r;for(let u=0;u<r;u++)n[c+u]=l+i[u]}return n}getBVHBoundPositions(t,e=0,n=null){const i=this.depth-1,r=this.displayParents;let o=0;t.traverse((u,f)=>{if(u>=i||f)return o++,!0;r&&o++},e);let l=0;const c=new Float32Array(24*o);return t.traverse((u,f,a)=>{const d=u>=i||f;if(d||r){R(0,a,$i);const{min:p,max:m}=$i;for(let g=-1;g<=1;g+=2){const v=g<0?p.x:m.x;for(let b=-1;b<=1;b+=2){const h=b<0?p.y:m.y;for(let y=-1;y<=1;y+=2){const x=y<0?p.z:m.z;Hn.set(v,h,x),n&&Hn.applyMatrix4(n),Hn.toArray(c,l),l+=3}}}return d}},e),c}}class Ge extends ms{get color(){return this.edgeMaterial.color}get opacity(){return this.edgeMaterial.opacity}set opacity(t){this.edgeMaterial.opacity=t,this.meshMaterial.opacity=t}get objectIndex(){return console.warn('BVHHelper: "objectIndex" has been renamed "instanceId".'),this.instanceId}set objectIndex(t){console.warn('BVHHelper: "objectIndex" has been renamed "instanceId".'),this.instanceId=t}constructor(t=null,e=null,n=10){t instanceof vt&&(n=e||10,e=t,t=null),typeof e=="number"&&(n=e,e=null),super(),this.name="BVHHelper",this.depth=n,this.mesh=t,this.bvh=e,this.displayParents=!1,this.displayEdges=!0,this.instanceId=0,this._roots=[];const i=new ys({color:65416,transparent:!0,opacity:.3,depthWrite:!1}),r=new xs({color:65416,transparent:!0,opacity:.3,depthWrite:!1});r.color=i.color,this.edgeMaterial=i,this.meshMaterial=r,this.update()}update(){const t=this.mesh,e=this.instanceId;let n=this.bvh||t.boundsTree||t.geometry&&t.geometry.boundsTree||null;if(t&&t.isBatchedMesh&&t.boundsTrees&&!n&&e>=0){const r=t._drawInfo[e];r&&(n=t.boundsTrees[r.geometryIndex]||n)}const i=n?n._roots.length:0;for(;this._roots.length>i;){const r=this._roots.pop();r.geometry.dispose(),this.remove(r)}for(let r=0;r<i;r++){const{depth:o,edgeMaterial:l,meshMaterial:c,displayParents:u,displayEdges:f}=this;if(r>=this._roots.length){const d=new Do(n,l,o,r);this.add(d),this._roots.push(d)}const a=this._roots[r];a.bvh=n,a.depth=o,a.displayParents=u,a.displayEdges=f,a.material=f?l:c,a.update()}}updateMatrixWorld(...t){const e=this.mesh,n=this.parent,i=this.instanceId;e!==null&&(e.updateWorldMatrix(!0,!1),n?this.matrix.copy(n.matrixWorld).invert().multiply(e.matrixWorld):this.matrix.copy(e.matrixWorld),(e.isInstancedMesh||e.isBatchedMesh)&&i>=0&&(e.getMatrixAt(i,Xi),this.matrix.multiply(Xi)),this.matrix.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(...t)}copy(t){this.depth=t.depth,this.mesh=t.mesh,this.bvh=t.bvh,this.opacity=t.opacity,this.color.copy(t.color)}clone(){return new Ge().copy(this)}dispose(){this.edgeMaterial.dispose(),this.meshMaterial.dispose();const t=this.children;for(let e=0,n=t.length;e<n;e++)t[e].geometry.dispose()}}class zo extends Ge{constructor(...t){console.warn("MeshBVHHelper: Class has been deprecated. Use BVHHelper instead."),super(...t)}}const Un=new W,pe=new W;function Yi(s){switch(typeof s){case"number":return 8;case"string":return s.length*2;case"boolean":return 4;default:return 0}}function Eo(s){return/(Uint|Int|Float)(8|16|32)Array/.test(s.constructor.name)}function Fo(s,t){const e={nodeCount:0,leafNodeCount:0,depth:{min:1/0,max:-1/0},primitives:{min:1/0,max:-1/0},splits:[0,0,0],surfaceAreaScore:0};return s.traverse((n,i,r,o,l)=>{const c=r[3]-r[0],u=r[4]-r[1],f=r[5]-r[2],a=2*(c*u+u*f+f*c);e.nodeCount++,i?(e.leafNodeCount++,e.depth.min=Math.min(n,e.depth.min),e.depth.max=Math.max(n,e.depth.max),e.primitives.min=Math.min(l,e.primitives.min),e.primitives.max=Math.max(l,e.primitives.max),e.surfaceAreaScore+=a*ge*l):(e.splits[o]++,e.surfaceAreaScore+=a*an)},t),e.primitives.min===1/0&&(e.primitives.min=0,e.primitives.max=0),e.depth.min===1/0&&(e.depth.min=0,e.depth.max=0),e}function Vo(s){return s._roots.map((t,e)=>Fo(s,e))}function Ro(s){const t=new Set,e=[s];let n=0;for(;e.length;){const i=e.pop();if(!t.has(i)){t.add(i);for(let r in i){if(!Object.hasOwn(i,r))continue;n+=Yi(r);const o=i[r];o&&(typeof o=="object"||typeof o=="function")?Eo(o)||ci()&&o instanceof SharedArrayBuffer||o instanceof ArrayBuffer?n+=o.byteLength:e.push(o):n+=Yi(o)}}}return n}function Co(s){const t=[],e=new Float32Array(6);let n=!0;return s.traverse((i,r,o,l,c)=>{const u={depth:i,isLeaf:r,boundingData:o,offset:l,count:c};t[i]=u,R(0,o,Un);const f=t[i-1];if(r){s.writePrimitiveRangeBounds(l,c,e,0),pe.min.set(e[0],e[1],e[2]),pe.max.set(e[3],e[4],e[5]);const a=Un.containsBox(pe);console.assert(a,"Leaf bounds does not fully contain primitives."),n=n&&a}if(f){R(0,f.boundingData,pe);const a=pe.containsBox(Un);console.assert(a,"Parent bounds does not fully contain child."),n=n&&a}}),n}function No(s){const t=[];return s.traverse((e,n,i,r,o)=>{const l={bounds:R(0,i,new W)};n?(l.count=o,l.offset=r):(l.left=null,l.right=null),t[e]=l;const c=t[e-1];c&&(c.left===null?c.left=l:c.right=l)}),t[0]}const Lo=parseInt(Zt)>=166,$t={Mesh:Gt.prototype.raycast,Line:Yn.prototype.raycast,LineSegments:Zn.prototype.raycast,LineLoop:Kn.prototype.raycast,Points:Gn.prototype.raycast,BatchedMesh:gs.prototype.raycast},Y=new Gt,Xe=[];function Ho(s,t){if(this.isBatchedMesh)Uo.call(this,s,t);else{const{geometry:e}=this;if(e.boundsTree)e.boundsTree.raycastObject3D(this,s,t);else{let n;if(this instanceof Gt)n=$t.Mesh;else if(this instanceof Zn)n=$t.LineSegments;else if(this instanceof Kn)n=$t.LineLoop;else if(this instanceof Yn)n=$t.Line;else if(this instanceof Gn)n=$t.Points;else throw new Error("BVH: Fallback raycast function not found.");n.call(this,s,t)}}}function Uo(s,t){if(this.boundsTrees){const e=this.boundsTrees,n=this._drawInfo||this._instanceInfo,i=this._drawRanges||this._geometryInfo,r=this.matrixWorld;Y.material=this.material,Y.geometry=this.geometry;const o=Y.geometry.boundsTree,l=Y.geometry.drawRange;Y.geometry.boundingSphere===null&&(Y.geometry.boundingSphere=new Xn);for(let c=0,u=n.length;c<u;c++){if(!this.getVisibleAt(c))continue;const f=n[c].geometryIndex;if(Y.geometry.boundsTree=e[f],this.getMatrixAt(c,Y.matrixWorld).premultiply(r),!Y.geometry.boundsTree){this.getBoundingBoxAt(f,Y.geometry.boundingBox),this.getBoundingSphereAt(f,Y.geometry.boundingSphere);const a=i[f];Y.geometry.setDrawRange(a.start,a.count)}Y.raycast(s,Xe);for(let a=0,d=Xe.length;a<d;a++){const p=Xe[a];p.object=this,p.batchId=c,t.push(p)}Xe.length=0}Y.geometry.boundsTree=o,Y.geometry.drawRange=l,Y.material=null,Y.geometry=null}else $t.BatchedMesh.call(this,s,t)}function ko(s={}){const{type:t=vt}=s;return this.boundsTree=new t(this,s),this.boundsTree}function Oo(){this.boundsTree=null}function qo(s=-1,t={}){if(!Lo)throw new Error("BatchedMesh: Three r166+ is required to compute bounds trees.");t={...t,range:null};const e=this._drawRanges||this._geometryInfo,n=this._geometryCount;this.boundsTrees||(this.boundsTrees=new Array(n).fill(null));const i=this.boundsTrees;for(;i.length<n;)i.push(null);if(s<0){for(let r=0;r<n;r++)t.range=e[r],i[r]=new vt(this.geometry,t);return i}else return s<e.length&&(t.range=e[s],i[s]=new vt(this.geometry,t)),i[s]||null}function Wo(s=-1){s<0?this.boundsTrees.fill(null):s<this.boundsTrees.length&&(this.boundsTrees[s]=null)}function $o(s){switch(s){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function Xo(s){switch(s){case 1:return bs;case 2:return vs;case 3:return ye;case 4:return ye}}function Zi(s){switch(s){case 1:return ws;case 2:return jn;case 3:return nn;case 4:return nn}}class Ye extends sn{constructor(){super(),this.minFilter=Dt,this.magFilter=Dt,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(t){const e=this.overrideItemSize,n=t.itemSize,i=t.count;if(e!==null){if(n*i%e!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");t.itemSize=e,t.count=i*n/e}const r=t.itemSize,o=t.count,l=t.normalized,c=t.array.constructor,u=c.BYTES_PER_ELEMENT;let f=this._forcedType,a=r;if(f===null)switch(c){case Float32Array:f=Jt;break;case Uint8Array:case Uint16Array:case Uint32Array:f=jt;break;case Int8Array:case Int16Array:case Int32Array:f=xe;break}let d,p,m,g,v=$o(r);switch(f){case Jt:m=1,p=Xo(r),l&&u===1?(g=c,v+="8",c===Uint8Array?d=Jn:(d=Qn,v+="_SNORM")):(g=Float32Array,v+="32F",d=Jt);break;case xe:v+=u*8+"I",m=l?Math.pow(2,c.BYTES_PER_ELEMENT*8-1):1,p=Zi(r),u===1?(g=Int8Array,d=Qn):u===2?(g=Int16Array,d=Bs):(g=Int32Array,d=xe);break;case jt:v+=u*8+"UI",m=l?Math.pow(2,c.BYTES_PER_ELEMENT*8-1):1,p=Zi(r),u===1?(g=Uint8Array,d=Jn):u===2?(g=Uint16Array,d=As):(g=Uint32Array,d=jt);break}a===3&&(p===ye||p===nn)&&(a=4);const b=Math.ceil(Math.sqrt(o))||1,h=a*b*b,y=new g(h),x=t.normalized;t.normalized=!1;for(let w=0;w<o;w++){const _=a*w;y[_]=t.getX(w)/m,r>=2&&(y[_+1]=t.getY(w)/m),r>=3&&(y[_+2]=t.getZ(w)/m,a===4&&(y[_+3]=1)),r>=4&&(y[_+3]=t.getW(w)/m)}t.normalized=x,this.internalFormat=v,this.format=p,this.type=d,this.image.width=b,this.image.height=b,this.image.data=y,this.needsUpdate=!0,this.dispose(),t.itemSize=n,t.count=i}}class Ki extends Ye{constructor(){super(),this._forcedType=jt}}class Yo extends Ye{constructor(){super(),this._forcedType=xe}}class Gi extends Ye{constructor(){super(),this._forcedType=Jt}}class Zo{constructor(){this.index=new Ki,this.position=new Gi,this.bvhBounds=new sn,this.bvhContents=new sn,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(t){const{geometry:e}=t;if(Go(t,this.bvhBounds,this.bvhContents),this.position.updateFrom(e.attributes.position),t.indirect){const n=t._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==n.length)if(e.index)this._cachedIndexAttr=e.index.clone();else{const i=ai(Pe(e));this._cachedIndexAttr=new mt(i,1,!1)}Ko(e,n,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(e.index)}dispose(){const{index:t,position:e,bvhBounds:n,bvhContents:i}=this;t&&t.dispose(),e&&e.dispose(),n&&n.dispose(),i&&i.dispose()}}function Ko(s,t,e){const n=e.array,i=s.index?s.index.array:null;for(let r=0,o=t.length;r<o;r++){const l=3*r,c=3*t[r];for(let u=0;u<3;u++)n[l+u]=i?i[c+u]:c+u}}function Go(s,t,e){const n=s._roots;if(n.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");const i=n[0],r=new Uint16Array(i),o=new Uint32Array(i),l=new Float32Array(i),c=i.byteLength/G,u=2*Math.ceil(Math.sqrt(c/2)),f=new Float32Array(4*u*u),a=Math.ceil(Math.sqrt(c)),d=new Uint32Array(2*a*a);for(let p=0;p<c;p++){const m=p*G/4,g=m*2,v=m;for(let b=0;b<3;b++)f[8*p+0+b]=l[v+0+b],f[8*p+4+b]=l[v+3+b];if(C(g,r)){const b=X(g,r),h=H(m,o),y=Ps|b;d[p*2+0]=y,d[p*2+1]=h}else{const b=o[m+6],h=be(m,o);d[p*2+0]=h,d[p*2+1]=b}}t.image.data=f,t.image.width=u,t.image.height=u,t.format=ye,t.type=Jt,t.internalFormat="RGBA32F",t.minFilter=Dt,t.magFilter=Dt,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose(),e.image.data=d,e.image.width=a,e.image.height=a,e.format=jn,e.type=jt,e.internalFormat="RG32UI",e.minFilter=Dt,e.magFilter=Dt,e.generateMipmaps=!1,e.needsUpdate=!0,e.dispose()}const _t=new M,St=new M,It=new M,ji=new on,Ze=new M,kn=new M,Ji=new on,Qi=new on,Ke=new O,ts=new O;function he(s,t){if(!s&&!t)return;const e=s.count===t.count,n=s.normalized===t.normalized,i=s.array.constructor===t.array.constructor,r=s.itemSize===t.itemSize;if(!e||!n||!i||!r)throw new Error}function me(s,t=null){const e=s.array.constructor,n=s.normalized,i=s.itemSize,r=t===null?s.count:t;return new mt(new e(i*r),i,n)}function es(s,t,e=0){if(s.isInterleavedBufferAttribute){const n=s.itemSize;for(let i=0,r=s.count;i<r;i++){const o=i+e;t.setX(o,s.getX(i)),n>=2&&t.setY(o,s.getY(i)),n>=3&&t.setZ(o,s.getZ(i)),n>=4&&t.setW(o,s.getW(i))}}else{const n=t.array,i=n.constructor,r=n.BYTES_PER_ELEMENT*s.itemSize*e;new i(n.buffer,r,s.array.length).set(s.array)}}function jo(s,t,e){const n=s.elements,i=t.elements;for(let r=0,o=i.length;r<o;r++)n[r]+=i[r]*e}function ns(s,t,e){const n=s.skeleton,i=s.geometry,r=n.bones,o=n.boneInverses;Ji.fromBufferAttribute(i.attributes.skinIndex,t),Qi.fromBufferAttribute(i.attributes.skinWeight,t),Ke.elements.fill(0);for(let l=0;l<4;l++){const c=Qi.getComponent(l);if(c!==0){const u=Ji.getComponent(l);ts.multiplyMatrices(r[u].matrixWorld,o[u]),jo(Ke,ts,c)}}return Ke.multiply(s.bindMatrix).premultiply(s.bindMatrixInverse),e.transformDirection(Ke),e}function On(s,t,e,n,i){Ze.set(0,0,0);for(let r=0,o=s.length;r<o;r++){const l=t[r],c=s[r];l!==0&&(kn.fromBufferAttribute(c,n),e?Ze.addScaledVector(kn,l):Ze.addScaledVector(kn.sub(i),l))}i.add(Ze)}function Jo(s,t={useGroups:!1,updateIndex:!1,skipAttributes:[]},e=new bt){const n=s[0].index!==null,{useGroups:i=!1,updateIndex:r=!1,skipAttributes:o=[]}=t,l=new Set(Object.keys(s[0].attributes)),c={};let u=0;e.clearGroups();for(let f=0;f<s.length;++f){const a=s[f];let d=0;if(n!==(a.index!==null))throw new Error("StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");for(const p in a.attributes){if(!l.has(p))throw new Error('StaticGeometryGenerator: All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.');c[p]===void 0&&(c[p]=[]),c[p].push(a.attributes[p]),d++}if(d!==l.size)throw new Error("StaticGeometryGenerator: Make sure all geometries have the same number of attributes.");if(i){let p;if(n)p=a.index.count;else if(a.attributes.position!==void 0)p=a.attributes.position.count;else throw new Error("StaticGeometryGenerator: The geometry must have either an index or a position attribute");e.addGroup(u,p,f),u+=p}}if(n){let f=!1;if(!e.index){let a=0;for(let d=0;d<s.length;++d)a+=s[d].index.count;e.setIndex(new mt(new Uint32Array(a),1,!1)),f=!0}if(r||f){const a=e.index;let d=0,p=0;for(let m=0;m<s.length;++m){const g=s[m],v=g.index;if(o[m]!==!0)for(let b=0;b<v.count;++b)a.setX(d,v.getX(b)+p),d++;p+=g.attributes.position.count}}}for(const f in c){const a=c[f];if(!(f in e.attributes)){let m=0;for(const g in a)m+=a[g].count;e.setAttribute(f,me(c[f][0],m))}const d=e.attributes[f];let p=0;for(let m=0,g=a.length;m<g;m++){const v=a[m];o[m]!==!0&&es(v,d,p),p+=v.count}}return e}function Qo(s,t){if(s===null||t===null)return s===t;if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function tr(s){const{index:t,attributes:e}=s;if(t)for(let n=0,i=t.count;n<i;n+=3){const r=t.getX(n),o=t.getX(n+2);t.setX(n,o),t.setX(n+2,r)}else for(const n in e){const i=e[n],r=i.itemSize;for(let o=0,l=i.count;o<l;o+=3)for(let c=0;c<r;c++){const u=i.getComponent(o,c),f=i.getComponent(o+2,c);i.setComponent(o,c,f),i.setComponent(o+2,c,u)}}return s}class er{constructor(t){this.matrixWorld=new O,this.geometryHash=null,this.boneMatrices=null,this.primitiveCount=-1,this.mesh=t,this.update()}update(){const t=this.mesh,e=t.geometry,n=t.skeleton,i=(e.index?e.index.count:e.attributes.position.count)/3;if(this.matrixWorld.copy(t.matrixWorld),this.geometryHash=e.attributes.position.version,this.primitiveCount=i,n){n.boneTexture||n.computeBoneTexture(),n.update();const r=n.boneMatrices;!this.boneMatrices||this.boneMatrices.length!==r.length?this.boneMatrices=r.slice():this.boneMatrices.set(r)}else this.boneMatrices=null}didChange(){const t=this.mesh,e=t.geometry,n=(e.index?e.index.count:e.attributes.position.count)/3;return!(this.matrixWorld.equals(t.matrixWorld)&&this.geometryHash===e.attributes.position.version&&Qo(t.skeleton&&t.skeleton.boneMatrices||null,this.boneMatrices)&&this.primitiveCount===n)}}class nr{constructor(t){Array.isArray(t)||(t=[t]);const e=[];t.forEach(n=>{n.traverseVisible(i=>{i.isMesh&&e.push(i)})}),this.meshes=e,this.useGroups=!0,this.applyWorldTransforms=!0,this.attributes=["position","normal","color","tangent","uv","uv2"],this._intermediateGeometry=new Array(e.length).fill().map(()=>new bt),this._diffMap=new WeakMap}getMaterials(){const t=[];return this.meshes.forEach(e=>{Array.isArray(e.material)?t.push(...e.material):t.push(e.material)}),t}generate(t=new bt){let e=[];const{meshes:n,useGroups:i,_intermediateGeometry:r,_diffMap:o}=this;for(let l=0,c=n.length;l<c;l++){const u=n[l],f=r[l],a=o.get(u);!a||a.didChange(u)?(this._convertToStaticGeometry(u,f),e.push(!1),a?a.update():o.set(u,new er(u))):e.push(!0)}if(r.length===0){t.setIndex(null);const l=t.attributes;for(const c in l)t.deleteAttribute(c);for(const c in this.attributes)t.setAttribute(this.attributes[c],new mt(new Float32Array(0),4,!1))}else Jo(r,{useGroups:i,skipAttributes:e},t);for(const l in t.attributes)t.attributes[l].needsUpdate=!0;return t}_convertToStaticGeometry(t,e=new bt){const n=t.geometry,i=this.applyWorldTransforms,r=this.attributes.includes("normal"),o=this.attributes.includes("tangent"),l=n.attributes,c=e.attributes;!e.index&&n.index&&(e.index=n.index.clone()),c.position||e.setAttribute("position",me(l.position)),r&&!c.normal&&l.normal&&e.setAttribute("normal",me(l.normal)),o&&!c.tangent&&l.tangent&&e.setAttribute("tangent",me(l.tangent)),he(n.index,e.index),he(l.position,c.position),r&&he(l.normal,c.normal),o&&he(l.tangent,c.tangent);const u=l.position,f=r?l.normal:null,a=o?l.tangent:null,d=n.morphAttributes.position,p=n.morphAttributes.normal,m=n.morphAttributes.tangent,g=n.morphTargetsRelative,v=t.morphTargetInfluences,b=new Ts;b.getNormalMatrix(t.matrixWorld),n.index&&e.index.array.set(n.index.array);for(let h=0,y=l.position.count;h<y;h++)_t.fromBufferAttribute(u,h),f&&St.fromBufferAttribute(f,h),a&&(ji.fromBufferAttribute(a,h),It.fromBufferAttribute(a,h)),v&&(d&&On(d,v,g,h,_t),p&&On(p,v,g,h,St),m&&On(m,v,g,h,It)),t.isSkinnedMesh&&(t.applyBoneTransform(h,_t),f&&ns(t,h,St),a&&ns(t,h,It)),i&&_t.applyMatrix4(t.matrixWorld),c.position.setXYZ(h,_t.x,_t.y,_t.z),f&&(i&&St.applyNormalMatrix(b),c.normal.setXYZ(h,St.x,St.y,St.z)),a&&(i&&It.transformDirection(t.matrixWorld),c.tangent.setXYZW(h,It.x,It.y,It.z,ji.w));for(const h in this.attributes){const y=this.attributes[h];y==="position"||y==="tangent"||y==="normal"||!(y in l)||(c[y]||e.setAttribute(y,me(l[y])),he(l[y],c[y]),es(l[y],c[y]))}return t.matrixWorld.determinant()<0&&tr(e),e}}const is=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`,ss=`

float dot2( vec3 v ) {

	return dot( v, v );

}

// implementation from https://www.shadertoy.com/view/ttfGWl, though method 2 has been removed
// and is now available at this fork: https://www.shadertoy.com/view/WlB3zW
vec3 closestPointToTriangle( vec3 p, vec3 v0, vec3 v1, vec3 v2, out vec3 barycoord ) {

    vec3 v10 = v1 - v0;
    vec3 v21 = v2 - v1;
    vec3 v02 = v0 - v2;

	vec3 p0 = p - v0;
	vec3 p1 = p - v1;
	vec3 p2 = p - v2;

    vec3 nor = cross( v10, v02 );

    // method 2, in barycentric space
    vec3  q = cross( nor, p0 );
    float d = 1.0 / dot2( nor );
    float u = d * dot( q, v02 );
    float v = d * dot( q, v10 );
    float w = 1.0 - u - v;

	if( u < 0.0 ) {

		w = clamp( dot( p2, v02 ) / dot2( v02 ), 0.0, 1.0 );
		u = 0.0;
		v = 1.0 - w;

	} else if( v < 0.0 ) {

		u = clamp( dot( p0, v10 ) / dot2( v10 ), 0.0, 1.0 );
		v = 0.0;
		w = 1.0 - u;

	} else if( w < 0.0 ) {

		v = clamp( dot( p1, v21 ) / dot2( v21 ), 0.0, 1.0 );
		w = 0.0;
		u = 1.0 - v;

	}

	// output the barycoord in v0, v1, v2 weight order
	barycoord = vec3( w, u, v );
    return u * v1 + v * v2 + w * v0;

}

float distanceToTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// point and cut off range
	vec3 point, float closestDistanceSquared,

	// outputs
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord, inout float side, inout vec3 outPoint
) {

	bool found = false;
	vec3 localBarycoord;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		// get the closest point and barycoord
		vec3 closestPoint = closestPointToTriangle( point, a, b, c, localBarycoord );
		vec3 delta = point - closestPoint;
		float sqDist = dot2( delta );
		if ( sqDist < closestDistanceSquared ) {

			// set the output results
			closestDistanceSquared = sqDist;
			faceIndices = uvec4( indices.xyz, i );
			faceNormal = normalize( cross( a - b, b - c ) );
			barycoord = localBarycoord;
			outPoint = closestPoint;
			side = sign( dot( faceNormal, delta ) );

		}

	}

	return closestDistanceSquared;

}

float distanceSqToBounds( vec3 point, vec3 boundsMin, vec3 boundsMax ) {

	vec3 clampedPoint = clamp( point, boundsMin, boundsMax );
	vec3 delta = point - clampedPoint;
	return dot( delta, delta );

}

float distanceSqToBVHNodeBoundsPoint( vec3 point, sampler2D bvhBounds, uint currNodeIndex ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return distanceSqToBounds( point, boundsMin, boundsMax );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhClosestPointToPoint(		bvh,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)	_bvhClosestPointToPoint(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)

float _bvhClosestPointToPoint(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// point to check
	vec3 point, float maxDistance,

	// output variables
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout vec3 outPoint
 ) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float closestDistanceSquared = maxDistance * maxDistance;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, currNodeIndex );
		if ( boundsHitDistance > closestDistanceSquared ) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );
		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;
			closestDistanceSquared = distanceToTriangles(
				bvh_position, bvh_index, offset, count, point, closestDistanceSquared,

				// outputs
				faceIndices, faceNormal, barycoord, side, outPoint
			);

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;
			bool leftToRight = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, leftIndex ) < distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, rightIndex );//rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;
			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return sqrt( closestDistanceSquared );

}
`,os=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;

			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return found;

}
`,rs=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;var ir=Object.freeze({__proto__:null,bvh_distance_functions:ss,bvh_ray_functions:os,bvh_struct_definitions:rs,common_functions:is});const sr=rs,or=ss,rr=`
	${is}
	${os}
`;export{ti as AVERAGE,bn as BVH,Ge as BVHHelper,ir as BVHShaderGLSL,rn as CENTER,cn as CONTAINED,J as ExtendedTriangle,Gi as FloatVertexAttributeTexture,ee as GeometryBVH,ut as INTERSECTED,Yo as IntVertexAttributeTexture,bo as LineBVH,zi as LineLoopBVH,Di as LineSegmentsBVH,vt as MeshBVH,zo as MeshBVHHelper,Zo as MeshBVHUniformStruct,j as NOT_INTERSECTED,To as ObjectBVH,Z as OrientedBox,Ao as PointsBVH,ei as SAH,zt as SKIP_GENERATION,Io as SkinnedMeshBVH,nr as StaticGeometryGenerator,Ki as UIntVertexAttributeTexture,Ye as VertexAttributeTexture,Ho as acceleratedRaycast,qo as computeBatchedBoundsTree,ko as computeBoundsTree,Wo as disposeBatchedBoundsTree,Oo as disposeBoundsTree,Ro as estimateMemoryInBytes,ui as generateIndirectBuffer,Vo as getBVHExtremes,No as getJSONStructure,Xs as getTriangleHitPointInfo,or as shaderDistanceFunction,rr as shaderIntersectFunction,sr as shaderStructs,Co as validateBounds};
