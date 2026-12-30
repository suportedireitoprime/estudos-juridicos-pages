((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
ejn(d,e,f){return new C.aAU(e,d,f,null)},
aAU:function aAU(d,e,f,g){var _=this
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
aNn:function aNn(d,e,f,g,h,i,j,k){var _=this
_.d=0.12
_.e=$
_.ma$=d
_.wQ$=e
_.oC$=f
_.F2$=g
_.b3$=h
_.b1$=i
_.bS$=j
_.b5$=k
_.c=_.a=null},
aNe:function aNe(d,e,f){this.b=d
this.c=e
this.a=f},
c4R:function c4R(d){this.a=d},
c4Q:function c4Q(d,e,f){this.a=d
this.b=e
this.c=f},
as9:function as9(){},
b3T:function b3T(){}},D,E,F,G,H,I
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[115],C)
D=c[878]
E=c[320]
F=c[319]
G=c[318]
H=c[213]
I=c[1082]
C.aAU.prototype={
A(d){return new C.a7h(this.c,this.d,this.e,D.cU0,2,14,0.34,1,B.Dj,null)}}
C.a7h.prototype={
J(){return new C.aNn(new A.dz(0,$.aA()),0,null,B.a_,A.ar(y.f),null,1,!1)},
gD(d){return this.x}}
C.aNn.prototype={
gakN(){var x=this.e
return x===$?this.e=0:x},
gKs(){return this.a.d||this.gakN()>0},
aI(d){this.aT(d)
this.nY()},
or(d,e){var x,w=this,v=Math.max(0.1,w.a.z.a/1e6)
w.d=B.k.a3(w.d+e/v,1)
x=w.gakN()
w.e=B.k.K(x+(w.a.d?e/0.5:-e/0.4),0,1)},
adP(){return this.e=this.a.d?1:0},
A(d){var x=this.a
x.toString
return A.cH(x.c,new C.aNe(this,x,this.ma$),null,null,B.aA)}}
C.aNe.prototype={
aj(b9,c0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=null,b7=this.b,b8=B.ce.aa(0,b7.gakN())
if(b8===0||c0.gae(0))return
x=c0.a
w=c0.b
v=this.c
u=Math.min(v.e,c0.gdu()/2)
t=A.d6(new A.ac(0,0,0+x,0+w),new A.ao(u,u))
s=new A.bs($.as().r,B.a7,b6,b6,A.a([],y.a))
s.I(new A.iT(t))
r=new A.wj(new A.ok(A.oj(s),!1,A.a([],y.m))).gN(0)
u=r.a
q=r.b
u.hh()
p=u.e
o=p[q].b
o===$&&A.e()
o=o.a.length()
n=new C.c4R(this)
m=A.aE()
m.b=B.aC
l=v.r
m.c=Math.max(1,l*0.5)
m.r=n.$1(0.6).j(0.18*b8).gB(0)
b9.b9(t,m)
for(m=v.y,k=l*1.1,j=v.w,i=j*0.4,j*=0.5,h=b9.c,g=v.x*o/34,x=Math.abs(x),w=Math.abs(w),v=0.3*b8,f=0.08*b8,e=y.c,d=0;d<m;++d){a0=B.k.a3(b7.d+d/m,1)*o
u.hh()
a1=p[q].N1(a0).a
a2=Math.min(x,w)*0.75
J.bG(h.save())
h.clipRRect(A.o3(t),$.o4(),!0)
a3=new A.cI(B.aH,B.ay,B.aP,B.aS,B.aK)
a4=A.a([n.$1(0.4).j(v),n.$1(0.7).j(f),n.$1(1).j(0)],e)
a3.sdR(new A.aAs(a1,a2,a4,I.a80,B.P,b6,b6,0))
b9.aX(a1,a2,a3)
h.restore()
for(a3=g*1.15,a5=g*3.4,a6=0;a6<2;++a6){a7=B.Gw[a6]
a8=a7?17:33
for(;a8>=0;--a8){a9=a8/34
b0=a0-a8*g
a4=a7?2.4:1.6
a4=Math.pow(1-a9,a4)
$.as()
b1=new A.cI(B.aH,B.ay,B.aP,B.aS,B.aK)
b1.b=B.aC
b1.c=l*(a7?2.4:1)*(1-0.4*a9)
b2=n.$1(a9)
b3=a7?0.34:1
b1.r=b2.j(a4*b8*b3).gB(0)
if(a7){b1.y=new A.p0(B.am,j*(1-0.5*a9))
if(B.m.a3(a8,4)!==0)continue}b4=a7?a5:0
a4=new C.c4Q(b9,r,b1)
b5=b0-a3-b4
if(b0<=0)a4.$2(b5+o,b0+o)
else if(b5<0){a4.$2(b5+o,o)
a4.$2(0,b0)}else a4.$2(b5,b0)}}$.as()
a3=new A.cI(B.aH,B.ay,B.aP,B.aS,B.aK)
a3.r=n.$1(0).j(b8).gB(0)
a3.y=new A.p0(D.aHX,i)
b9.aX(a1,k,a3)}},
bm(d){return!d.c.lo(0,this.c)}}
C.as9.prototype={
aU(){var x=this
x.ba()
x.dT()
x.b3$.ar(0,x.gdU())},
ah(){var x,w,v,u,t=this
t.b4()
x=t.c
x.toString
t.bS$=E.fo(x)
x=t.c
x.toString
w=F.fv(x)
if(t.b5$&&!w)for(x=t.b3$,x=A.cc(x,x.r,A.N(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b5$=w},
m(){var x=this,w=x.b1$
if(w!=null)w.U(0,x.gdH())
x.b1$=null
x.a_()}}
C.b3T.prototype={
ah(){this.b8S()
this.nY()},
m(){var x=this.oC$
if(x!=null)x.m()
x=this.ma$
x.a4$=$.aA()
x.X$=0
this.b8T()}}
var z=a.updateTypes([])
C.c4R.prototype={
$1(d){var x=B.k.K(d,0,1)*2,w=Math.min(B.k.dr(x),2),v=this.a.c.f
v=A.aI(v[w],v[Math.min(w+1,2)],x-w)
v.toString
return v},
$S:363}
C.c4Q.prototype={
$2(d,e){var x=this.b
return this.a.b7(A.OZ(x.a.a,x,d,e,!0),this.c)},
$S:313};(function aliases(){var x=C.as9.prototype
x.b8S=x.ah
x.b8T=x.m})();(function inheritance(){var x=a.mixinHard,w=a.inherit
w(C.aAU,A.T)
w(C.a7h,A.R)
w(C.as9,A.Z)
w(C.b3T,C.as9)
w(C.aNn,C.b3T)
w(C.aNe,A.by)
w(C.c4R,A.bA)
w(C.c4Q,A.cj)
x(C.as9,G.f6)
x(C.b3T,H.Fl)})()
A.bk(b.typeUniverse,JSON.parse('{"aAU":{"T":[],"h":[]},"a7h":{"R":[],"h":[]},"aNn":{"Z":["a7h"]},"aNe":{"by":[],"aR":[]}}'))
var y={m:A.D("o<w1>"),c:A.D("o<F>"),a:A.D("o<dI>"),f:A.D("hx")};(function constants(){var x=a.makeConstList
D.aHX=new A.a7d(1,"solid")
D.Pr=new A.a8(B.dI,16,B.o,null,null,null)
D.aTw=new A.F(1,1,0.8901960784313725,0.7215686274509804,B.p)
D.aYP=new A.F(1,1,0.615686274509804,0.3607843137254902,B.p)
D.aUV=new A.F(1,0.8862745098039215,0.2823529411764706,0.4196078431372549,B.p)
D.cU0=x([D.aTw,D.aYP,D.aUV],y.c)})()};
(a=>{a["WLLZxBdEcAL6qC9oxZM76Yu+3fQ="]=a.current})($__dart_deferred_initializers__);