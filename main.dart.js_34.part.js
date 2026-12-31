((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
ekd(d,e,f){return new C.aAT(e,d,f,null)},
aAT:function aAT(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
a7h:function a7h(d,e,f,g,h,i,j,k,l,m){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.a=m},
aNp:function aNp(d,e,f,g,h,i,j,k){var _=this
_.d=0.12
_.e=$
_.mc$=d
_.wK$=e
_.oA$=f
_.EZ$=g
_.b5$=h
_.b3$=i
_.bT$=j
_.b7$=k
_.c=_.a=null},
aNg:function aNg(d,e,f){this.b=d
this.c=e
this.a=f},
c56:function c56(d){this.a=d},
c55:function c55(d,e,f){this.a=d
this.b=e
this.c=f},
asa:function asa(){},
b3V:function b3V(){}},D,E,F,G,H,I
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[115],C)
D=c[870]
E=c[318]
F=c[317]
G=c[316]
H=c[213]
I=c[1072]
C.aAT.prototype={
A(d){return new C.a7h(this.c,this.d,this.e,D.cU6,2,14,0.34,1,B.Dm,null)}}
C.a7h.prototype={
J(){return new C.aNp(new A.dy(0,$.az()),0,null,B.a_,A.ar(y.f),null,1,!1)},
gD(d){return this.x}}
C.aNp.prototype={
gakW(){var x=this.e
return x===$?this.e=0:x},
gKs(){return this.a.d||this.gakW()>0},
aI(d){this.aS(d)
this.nX()},
oo(d,e){var x,w=this,v=Math.max(0.1,w.a.z.a/1e6)
w.d=B.k.a3(w.d+e/v,1)
x=w.gakW()
w.e=B.k.K(x+(w.a.d?e/0.5:-e/0.4),0,1)},
adU(){return this.e=this.a.d?1:0},
A(d){var x=this.a
x.toString
return A.cD(x.c,new C.aNg(this,x,this.mc$),null,null,B.ay)}}
C.aNg.prototype={
ah(b9,c0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=null,b7=this.b,b8=B.ce.aa(0,b7.gakW())
if(b8===0||c0.gae(0))return
x=c0.a
w=c0.b
v=this.c
u=Math.min(v.e,c0.gdv()/2)
t=A.d1(new A.ac(0,0,0+x,0+w),new A.ao(u,u))
s=new A.bj($.as().r,B.a7,b6,b6,A.a([],y.a))
s.I(new A.iS(t))
r=new A.wp(new A.om(A.ol(s),!1,A.a([],y.m))).gM(0)
u=r.a
q=r.b
u.hi()
p=u.e
o=p[q].b
o===$&&A.e()
o=o.a.length()
n=new C.c56(this)
m=A.aD()
m.b=B.aB
l=v.r
m.c=Math.max(1,l*0.5)
m.r=n.$1(0.6).j(0.18*b8).gB(0)
b9.b8(t,m)
for(m=v.y,k=l*1.1,j=v.w,i=j*0.4,j*=0.5,h=b9.c,g=v.x*o/34,x=Math.abs(x),w=Math.abs(w),v=0.3*b8,f=0.08*b8,e=y.c,d=0;d<m;++d){a0=B.k.a3(b7.d+d/m,1)*o
u.hi()
a1=p[q].N1(a0).a
a2=Math.min(x,w)*0.75
J.bF(h.save())
h.clipRRect(A.o5(t),$.o6(),!0)
a3=new A.cI(B.aH,B.az,B.aQ,B.aS,B.aJ)
a4=A.a([n.$1(0.4).j(v),n.$1(0.7).j(f),n.$1(1).j(0)],e)
a3.sdR(new A.aAr(a1,a2,a4,I.a85,B.P,b6,b6,0))
b9.aX(a1,a2,a3)
h.restore()
for(a3=g*1.15,a5=g*3.4,a6=0;a6<2;++a6){a7=B.GC[a6]
a8=a7?17:33
for(;a8>=0;--a8){a9=a8/34
b0=a0-a8*g
a4=a7?2.4:1.6
a4=Math.pow(1-a9,a4)
$.as()
b1=new A.cI(B.aH,B.az,B.aQ,B.aS,B.aJ)
b1.b=B.aB
b1.c=l*(a7?2.4:1)*(1-0.4*a9)
b2=n.$1(a9)
b3=a7?0.34:1
b1.r=b2.j(a4*b8*b3).gB(0)
if(a7){b1.y=new A.p3(B.am,j*(1-0.5*a9))
if(B.m.a3(a8,4)!==0)continue}b4=a7?a5:0
a4=new C.c55(b9,r,b1)
b5=b0-a3-b4
if(b0<=0)a4.$2(b5+o,b0+o)
else if(b5<0){a4.$2(b5+o,o)
a4.$2(0,b0)}else a4.$2(b5,b0)}}$.as()
a3=new A.cI(B.aH,B.az,B.aQ,B.aS,B.aJ)
a3.r=n.$1(0).j(b8).gB(0)
a3.y=new A.p3(D.aI6,i)
b9.aX(a1,k,a3)}},
bl(d){return!d.c.lo(0,this.c)}}
C.asa.prototype={
aT(){var x=this
x.bb()
x.dT()
x.b5$.au(0,x.gdU())},
aj(){var x,w,v,u,t=this
t.b6()
x=t.c
x.toString
t.bT$=E.fo(x)
x=t.c
x.toString
w=F.fv(x)
if(t.b7$&&!w)for(x=t.b5$,x=A.cc(x,x.r,A.M(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b7$=w},
m(){var x=this,w=x.b3$
if(w!=null)w.U(0,x.gdJ())
x.b3$=null
x.a_()}}
C.b3V.prototype={
aj(){this.b95()
this.nX()},
m(){var x=this.oA$
if(x!=null)x.m()
x=this.mc$
x.a4$=$.az()
x.X$=0
this.b96()}}
var z=a.updateTypes([])
C.c56.prototype={
$1(d){var x=B.k.K(d,0,1)*2,w=Math.min(B.k.dl(x),2),v=this.a.c.f
v=A.aI(v[w],v[Math.min(w+1,2)],x-w)
v.toString
return v},
$S:381}
C.c55.prototype={
$2(d,e){var x=this.b
return this.a.b0(A.OZ(x.a.a,x,d,e,!0),this.c)},
$S:297};(function aliases(){var x=C.asa.prototype
x.b95=x.aj
x.b96=x.m})();(function inheritance(){var x=a.mixinHard,w=a.inherit
w(C.aAT,A.U)
w(C.a7h,A.R)
w(C.asa,A.Z)
w(C.b3V,C.asa)
w(C.aNp,C.b3V)
w(C.aNg,A.bx)
w(C.c56,A.bD)
w(C.c55,A.cn)
x(C.asa,G.f6)
x(C.b3V,H.Fm)})()
A.bm(b.typeUniverse,JSON.parse('{"aAT":{"U":[],"h":[]},"a7h":{"R":[],"h":[]},"aNp":{"Z":["a7h"]},"aNg":{"bx":[],"aQ":[]}}'))
var y={m:A.D("o<w6>"),c:A.D("o<F>"),a:A.D("o<dJ>"),f:A.D("hH")};(function constants(){var x=a.makeConstList
D.aI6=new A.a7d(1,"solid")
D.Pw=new A.a9(B.dL,16,B.o,null,null,null)
D.aTH=new A.F(1,1,0.8901960784313725,0.7215686274509804,B.p)
D.aYZ=new A.F(1,1,0.615686274509804,0.3607843137254902,B.p)
D.aV5=new A.F(1,0.8862745098039215,0.2823529411764706,0.4196078431372549,B.p)
D.cU6=x([D.aTH,D.aYZ,D.aV5],y.c)})()};
(a=>{a["yQxOC0WvaPTIPN9x1pohhyKcKGI="]=a.current})($__dart_deferred_initializers__);