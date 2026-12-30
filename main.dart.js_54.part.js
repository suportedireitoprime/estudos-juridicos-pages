((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
e8T(d){var x=new Float32Array(d),w=new Float32Array(d),v=new Float32Array(d),u=new Float32Array(d),t=new Float32Array(d),s=new Float32Array(d),r=new Int32Array(d),q=d*4,p=new Float32Array(q)
q=new Float32Array(q)
return new C.bBP(d,x,w,v,u,t,s,r,p,q,new Int32Array(d))},
eMJ(){var x=$.elF
return x==null?$.elF=new C.bBQ().$0():x},
aFq:function aFq(d,e){this.a=d
this.b=e},
bBP:function bBP(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
bBQ:function bBQ(){}},D,E
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[90],C)
D=c[610]
E=c[133]
C.aFq.prototype={
P(){return"ParticleShape."+this.b}}
C.bBP.prototype={
apO(b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null,a9=b2.a*64
for(x=a7.a,w=a7.f,v=a7.x,u=v.$flags|0,t=a7.b,s=a7.c,r=a7.y,q=r.$flags|0,p=a9+64,o=a7.z,n=a7.w,m=o.$flags|0,l=a7.r,k=0,j=0;j<x;++j){i=l[j]
if(i<=0.004||w[j]<=0)continue
h=w[j]/60
g=k*4
u&2&&A.bu(v)
v[g]=h
f=g+1
v[f]=0
e=g+2
d=h*64/2
v[e]=t[j]-d
a0=g+3
v[a0]=s[j]-d
q&2&&A.bu(r)
r[g]=a9
r[f]=0
r[e]=p
r[a0]=64
a0=B.k.a6(B.k.K(i,0,1)*255)
e=n[j]
m&2&&A.bu(o)
o[k]=(a0<<24|e&16777215)>>>0;++k}if(k===0)return
x=C.eMJ()
w=k*4
v=E.e7T(v,0,w)
w=E.e7T(r,0,w)
a1=o.BYTES_PER_ELEMENT
a2=A.ib(0,k,B.m.hH(o.byteLength,a1),a8,a8)*a1
if(B.m.a3(a2,4)!==0)A.ay(A.d4("The number of bytes to view must be a multiple of 4",a8))
u=J.e69(B.iv.gcT(o),o.byteOffset+0*a1,B.m.af(a2,4))
$.as()
t=A.aE()
t.a=b1
t.z=B.b5
a3=w.length
if(v.length!==a3)A.ay(A.d4('"rstTransforms" and "rects" lengths must match.',a8))
if(B.m.a3(a3,4)!==0)A.ay(A.d4('"rstTransforms" and "rects" lengths must be a multiple of four.',a8))
s=u.length
if(s*4!==a3)A.ay(A.d4('If non-null, "colors" length must be one fourth the length of "rstTransforms" and "rects".',a8))
r=b0.b
if(r!=null)r.ac4(x)
r=b0.b
if(r!=null)r.la(t)
a4=b0.aia(x)
a5=J.e6b(B.iv.gcT(u),u.byteOffset,s)
a6=t.acD(B.P)
x=$.b8m()[13]
t=t.z
t=$.efX().h(0,t)
t.toString
u=a5
A.l_(b0.c,"drawAtlas",[a4,w,v,a6,x,u,t])
a6.delete()},
c6z(d,e){return this.apO(d,e,D.du7)},
gjF(d){return this.a}}
var z=a.updateTypes([])
C.bBQ.prototype={
$0(){var x,w,v,u,t
$.as()
x=new A.AY(new A.yS())
w=A.a7V(x,null)
v=A.aE()
v.r=B.f.gB(0)
w.aX(D.diX,30,v)
v=A.aE()
v.sdR(A.ejX(D.anK,31,A.a([B.f,B.f.j(0.62),B.f.j(0.2),B.f.j(0.05),B.f.j(0)],y.c),D.cdQ,B.P,null,null,0))
w.aX(D.anK,31,v)
v=A.aE()
v.r=B.f.gB(0)
w.cM(D.dMe,v)
u=x.A5()
t=u.acA(192,64)
u.m()
return t},
$S:1724};(function inheritance(){var x=a.inherit
x(C.aFq,A.eR)
x(C.bBP,A.S)
x(C.bBQ,A.c3)})()
var y={c:A.D("o<F>")};(function constants(){var x=a.makeConstList
D.cdQ=x([0,0.14,0.34,0.64,1],A.D("o<O>"))
D.diX=new A.x(32,32)
D.anK=new A.x(96,32)
D.du7=new C.aFq(0,"dot")
D.ao9=new C.aFq(1,"glow")
D.dMe=new A.ac(130,2,190,62)})();(function staticFields(){$.elF=null})()};
(a=>{a["p97XsnzO3+jKksYBOeQrxb5Wpt4="]=a.current})($__dart_deferred_initializers__);