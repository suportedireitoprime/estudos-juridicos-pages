((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
e7h(d){var x=new Float32Array(d),w=new Float32Array(d),v=new Float32Array(d),u=new Float32Array(d),t=new Float32Array(d),s=new Float32Array(d),r=new Int32Array(d),q=d*4,p=new Float32Array(q)
q=new Float32Array(q)
return new C.bBv(d,x,w,v,u,t,s,r,p,q,new Int32Array(d))},
eKz(){var x=$.ejV
return x==null?$.ejV=new C.bBw().$0():x},
aF0:function aF0(d,e){this.a=d
this.b=e},
bBv:function bBv(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bBw:function bBw(){}},D,E
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[87],C)
D=c[601]
E=c[130]
C.aF0.prototype={
P(){return"ParticleShape."+this.b}}
C.bBv.prototype={
apz(b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null,a9=b2.a*64
for(x=a7.a,w=a7.f,v=a7.x,u=v.$flags|0,t=a7.b,s=a7.c,r=a7.y,q=r.$flags|0,p=a9+64,o=a7.z,n=a7.w,m=o.$flags|0,l=a7.r,k=0,j=0;j<x;++j){i=l[j]
if(i<=0.004||w[j]<=0)continue
h=w[j]/60
g=k*4
u&2&&A.bt(v)
v[g]=h
f=g+1
v[f]=0
e=g+2
d=h*64/2
v[e]=t[j]-d
a0=g+3
v[a0]=s[j]-d
q&2&&A.bt(r)
r[g]=a9
r[f]=0
r[e]=p
r[a0]=64
a0=B.k.a6(B.k.K(i,0,1)*255)
e=n[j]
m&2&&A.bt(o)
o[k]=(a0<<24|e&16777215)>>>0;++k}if(k===0)return
x=C.eKz()
w=k*4
v=E.e6h(v,0,w)
w=E.e6h(r,0,w)
a1=o.BYTES_PER_ELEMENT
a2=A.ia(0,k,B.m.hH(o.byteLength,a1),a8,a8)*a1
if(B.m.a3(a2,4)!==0)A.az(A.d4("The number of bytes to view must be a multiple of 4",a8))
u=J.e4w(B.iv.gcS(o),o.byteOffset+0*a1,B.m.ag(a2,4))
$.as()
t=A.aD()
t.a=b1
t.z=B.b5
a3=w.length
if(v.length!==a3)A.az(A.d4('"rstTransforms" and "rects" lengths must match.',a8))
if(B.m.a3(a3,4)!==0)A.az(A.d4('"rstTransforms" and "rects" lengths must be a multiple of four.',a8))
s=u.length
if(s*4!==a3)A.az(A.d4('If non-null, "colors" length must be one fourth the length of "rstTransforms" and "rects".',a8))
r=b0.b
if(r!=null)r.ac_(x)
r=b0.b
if(r!=null)r.l9(t)
a4=b0.ahZ(x)
a5=J.e4y(B.iv.gcS(u),u.byteOffset,s)
a6=t.acx(B.O)
x=$.b82()[13]
t=t.z
t=$.eeg().h(0,t)
t.toString
u=a5
A.kZ(b0.c,"drawAtlas",[a4,w,v,a6,x,u,t])
a6.delete()},
c5S(d,e){return this.apz(d,e,D.du1)},
gjF(d){return this.a}}
var z=a.updateTypes([])
C.bBw.prototype={
$0(){var x,w,v,u,t
$.as()
x=new A.AR(new A.yI())
w=A.a7F(x,null)
v=A.aD()
v.r=B.f.gB(0)
w.aX(D.diO,30,v)
v=A.aD()
v.sdP(A.eic(D.anE,31,A.a([B.f,B.f.j(0.62),B.f.j(0.2),B.f.j(0.05),B.f.j(0)],y.c),D.cdG,B.O,null,null,0))
w.aX(D.anE,31,v)
v=A.aD()
v.r=B.f.gB(0)
w.cM(D.dM8,v)
u=x.A2()
t=u.acu(192,64)
u.m()
return t},
$S:1713};(function inheritance(){var x=a.inherit
x(C.aF0,A.eR)
x(C.bBv,A.T)
x(C.bBw,A.c7)})()
var y={c:A.G("o<E>")};(function constants(){var x=a.makeConstList
D.cdG=x([0,0.14,0.34,0.64,1],A.G("o<O>"))
D.diO=new A.x(32,32)
D.anE=new A.x(96,32)
D.du1=new C.aF0(0,"dot")
D.ao3=new C.aF0(1,"glow")
D.dM8=new A.ac(130,2,190,62)})();(function staticFields(){$.ejV=null})()};
(a=>{a["3rjieuplyfhx6Z1lWFPm1ISjl0c="]=a.current})($__dart_deferred_initializers__);