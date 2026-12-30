((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
ehD(d,e,f){return new C.aAt(e,d,f,null)},
aAt:function aAt(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
a71:function a71(d,e,f,g,h,i,j,k,l,m){var _=this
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
aMX:function aMX(d,e,f,g,h,i,j,k){var _=this
_.d=0.12
_.e=$
_.ma$=d
_.wL$=e
_.oC$=f
_.F_$=g
_.b3$=h
_.b1$=i
_.bS$=j
_.b5$=k
_.c=_.a=null},
aMO:function aMO(d,e,f){this.b=d
this.c=e
this.a=f},
c4k:function c4k(d){this.a=d},
c4j:function c4j(d,e,f){this.a=d
this.b=e
this.c=f},
arS:function arS(){},
b3q:function b3q(){}},D,E,F,G,H,I
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[112],C)
D=c[868]
E=c[311]
F=c[310]
G=c[309]
H=c[208]
I=c[1068]
C.aAt.prototype={
A(d){return new C.a71(this.c,this.d,this.e,D.cTR,2,14,0.34,1,B.Df,null)}}
C.a71.prototype={
J(){return new C.aMX(new A.dP(0,$.aB()),0,null,B.a_,A.ar(y.f),null,1,!1)},
gD(d){return this.x}}
C.aMX.prototype={
gaky(){var x=this.e
return x===$?this.e=0:x},
gKr(){return this.a.d||this.gaky()>0},
aI(d){this.aS(d)
this.nZ()},
or(d,e){var x,w=this,v=Math.max(0.1,w.a.z.a/1e6)
w.d=B.k.a3(w.d+e/v,1)
x=w.gaky()
w.e=B.k.K(x+(w.a.d?e/0.5:-e/0.4),0,1)},
adJ(){return this.e=this.a.d?1:0},
A(d){var x=this.a
x.toString
return A.cF(x.c,new C.aMO(this,x,this.ma$),null,null,B.aA)}}
C.aMO.prototype={
aj(b9,c0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=null,b7=this.b,b8=B.ce.a8(0,b7.gaky())
if(b8===0||c0.gae(0))return
x=c0.a
w=c0.b
v=this.c
u=Math.min(v.e,c0.gdu()/2)
t=A.d6(new A.ac(0,0,0+x,0+w),new A.ao(u,u))
s=new A.bo($.as().r,B.a8,b6,b6,A.a([],y.a))
s.I(new A.iQ(t))
r=new A.we(new A.oh(A.og(s),!1,A.a([],y.m))).gN(0)
u=r.a
q=r.b
u.hh()
p=u.e
o=p[q].b
o===$&&A.e()
o=o.a.length()
n=new C.c4k(this)
m=A.aD()
m.b=B.aC
l=v.r
m.c=Math.max(1,l*0.5)
m.r=n.$1(0.6).j(0.18*b8).gB(0)
b9.b9(t,m)
for(m=v.y,k=l*1.1,j=v.w,i=j*0.4,j*=0.5,h=b9.c,g=v.x*o/34,x=Math.abs(x),w=Math.abs(w),v=0.3*b8,f=0.08*b8,e=y.c,d=0;d<m;++d){a0=B.k.a3(b7.d+d/m,1)*o
u.hh()
a1=p[q].N2(a0).a
a2=Math.min(x,w)*0.75
J.bF(h.save())
h.clipRRect(A.o0(t),$.o1(),!0)
a3=new A.cG(B.aH,B.ay,B.aP,B.aS,B.aK)
a4=A.a([n.$1(0.4).j(v),n.$1(0.7).j(f),n.$1(1).j(0)],e)
a3.sdP(new A.aA_(a1,a2,a4,I.a7Y,B.O,b6,b6,0))
b9.aX(a1,a2,a3)
h.restore()
for(a3=g*1.15,a5=g*3.4,a6=0;a6<2;++a6){a7=B.Gs[a6]
a8=a7?17:33
for(;a8>=0;--a8){a9=a8/34
b0=a0-a8*g
a4=a7?2.4:1.6
a4=Math.pow(1-a9,a4)
$.as()
b1=new A.cG(B.aH,B.ay,B.aP,B.aS,B.aK)
b1.b=B.aC
b1.c=l*(a7?2.4:1)*(1-0.4*a9)
b2=n.$1(a9)
b3=a7?0.34:1
b1.r=b2.j(a4*b8*b3).gB(0)
if(a7){b1.y=new A.oW(B.am,j*(1-0.5*a9))
if(B.m.a3(a8,4)!==0)continue}b4=a7?a5:0
a4=new C.c4j(b9,r,b1)
b5=b0-a3-b4
if(b0<=0)a4.$2(b5+o,b0+o)
else if(b5<0){a4.$2(b5+o,o)
a4.$2(0,b0)}else a4.$2(b5,b0)}}$.as()
a3=new A.cG(B.aH,B.ay,B.aP,B.aS,B.aK)
a3.r=n.$1(0).j(b8).gB(0)
a3.y=new A.oW(D.aHR,i)
b9.aX(a1,k,a3)}},
bl(d){return!d.c.ln(0,this.c)}}
C.arS.prototype={
aT(){var x=this
x.ba()
x.dR()
x.b3$.ar(0,x.gdS())},
ah(){var x,w,v,u,t=this
t.b4()
x=t.c
x.toString
t.bS$=E.fn(x)
x=t.c
x.toString
w=F.fu(x)
if(t.b5$&&!w)for(x=t.b3$,x=A.ce(x,x.r,A.M(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b5$=w},
m(){var x=this,w=x.b1$
if(w!=null)w.T(0,x.gdH())
x.b1$=null
x.a_()}}
C.b3q.prototype={
ah(){this.b8t()
this.nZ()},
m(){var x=this.oC$
if(x!=null)x.m()
x=this.ma$
x.a4$=$.aB()
x.Y$=0
this.b8u()}}
var z=a.updateTypes([])
C.c4k.prototype={
$1(d){var x=B.k.K(d,0,1)*2,w=Math.min(B.k.dr(x),2),v=this.a.c.f
v=A.aH(v[w],v[Math.min(w+1,2)],x-w)
v.toString
return v},
$S:380}
C.c4j.prototype={
$2(d,e){var x=this.b
return this.a.b6(A.OY(x.a.a,x,d,e,!0),this.c)},
$S:297};(function aliases(){var x=C.arS.prototype
x.b8t=x.ah
x.b8u=x.m})();(function inheritance(){var x=a.mixinHard,w=a.inherit
w(C.aAt,A.S)
w(C.a71,A.Q)
w(C.arS,A.Z)
w(C.b3q,C.arS)
w(C.aMX,C.b3q)
w(C.aMO,A.bx)
w(C.c4k,A.bA)
w(C.c4j,A.cn)
x(C.arS,G.f7)
x(C.b3q,H.Fh)})()
A.bl(b.typeUniverse,JSON.parse('{"aAt":{"S":[],"h":[]},"a71":{"Q":[],"h":[]},"aMX":{"Z":["a71"]},"aMO":{"bx":[],"aP":[]}}'))
var y={m:A.G("o<vX>"),c:A.G("o<E>"),a:A.G("o<dG>"),f:A.G("hw")};(function constants(){var x=a.makeConstList
D.aHR=new A.a6Y(1,"solid")
D.Pq=new A.a7(B.dI,16,B.o,null,null,null)
D.aTm=new A.E(1,1,0.8901960784313725,0.7215686274509804,B.p)
D.aYF=new A.E(1,1,0.615686274509804,0.3607843137254902,B.p)
D.aUL=new A.E(1,0.8862745098039215,0.2823529411764706,0.4196078431372549,B.p)
D.cTR=x([D.aTm,D.aYF,D.aUL],y.c)})()};
(a=>{a["OrezqWfEWutyIGOZamajTGdq3GY="]=a.current})($__dart_deferred_initializers__);