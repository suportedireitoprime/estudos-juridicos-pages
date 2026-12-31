((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,D,F,G,H,B={WQ:function WQ(d,e,f){this.c=d
this.d=e
this.a=f},aah:function aah(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},aSs:function aSs(d,e,f,g){var _=this
_.d=$
_.b5$=d
_.b3$=e
_.bT$=f
_.b7$=g
_.c=_.a=null},aSr:function aSr(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},cqz:function cqz(d){this.a=d},cqy:function cqy(d){this.a=d},GY:function GY(d,e){this.a=d
this.b=e},asT:function asT(){}}
J=c[1]
A=c[0]
C=c[2]
E=c[296]
D=c[305]
F=c[318]
G=c[317]
H=c[316]
B=a.updateHolder(c[204],B)
B.WQ.prototype={
A(d){return new B.aah(this.c,this.d,3,C.uu,1,"Carregando",null)}}
B.aah.prototype={
J(){return new B.aSs(A.ar(y.b),null,1,!1)}}
B.aSs.prototype={
ga2g(){var x,w=this,v=w.d
if(v===$){x=A.bJ(null,w.a.f,null,1,null,w)
w.d!==$&&A.aX()
w.d=x
v=x}return v},
aj(){this.b9U()
var x=this.c
x.toString
E.qg(x,this.ga2g(),0.1)},
aI(d){var x,w,v=this
v.aS(d)
x=v.a.f
if(d.f.a!==x.a){x=v.ga2g()
x.aR(0)
x.e=v.a.f
w=v.c
w.toString
E.qg(w,x,0.1)}},
m(){this.ga2g().m()
this.b9V()},
A(d){var x,w,v,u=null,t=this.a,s=t.w
t=t.c
x=this.ga2g()
w=this.a
v=w.d
return A.b5(u,u,u,new A.da(A.cD(u,u,u,new B.aSr(x,v,w.e,w.r,x),new A.am(t,t)),u),!1,u,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,u,u,u,u,s,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,C.S,u)}}
B.aSr.prototype={
ah(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.gdv(),f=a0.f0(C.G),e=i.b.x
e===$&&A.e()
x=e*3.141592653589793*2
w=new A.bj($.as().r,C.a7,h,h,A.a([],y.a))
w.sLi(C.a7)
v=new B.cqz(w)
e=x*2
u=new B.GY(f,g*(0.15+0.02*Math.sin(e)))
t=A.a([],y.f)
for(s=i.d,r=f.a,q=f.b,p=0;p<s;++p){o=p*3.141592653589793
n=x+o*2/s
m=n+0.5*Math.sin(n)
o=g*(0.23+0.12*Math.sin(e+o*4/s))
t.push(new B.GY(new A.q(r+o*Math.cos(m),q+o*Math.sin(m)),g*(0.085+0.02*Math.cos(n))))}v.$1(u)
for(e=y.l,s=A.h6(t,0,e),r=J.af(s.a),s=s.b,q=new A.fR(r,s),o=y.j,n=o.i("b8<at.E>"),m=o.i("at.E");q.t();){l=q.c
l=l>=0?new A.W(s+l,r.gC(r)):A.ay(A.d7())
k=l.b
v.$1(k)
i.azR(w,u,k,g)
for(l=l.a+1,j=new A.id(t,l,h,o),j.lQ(t,l,h,e),j=new A.b8(j,j.gD(0),n);j.t();){l=j.d
i.azR(w,k,l==null?m.a(l):l,g)}}$.as()
e=A.aD()
t=i.c
e.r=t.gB(t)
d.b0(w,e)},
azR(b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=b2.a,a3=b1.a,a4=a2.an(0,a3),a5=a4.gdz(),a6=b1.b,a7=b2.b,a8=a6+a7,a9=a6-a7
if(a5<=Math.abs(a9)||a5===0)return
x=C.k.K((a5-a8)/(b3*0.13*this.e),0,1)
if(x>=1)return
if(a5<a8){w=a6*a6
v=a7*a7
u=a5*a5
t=Math.acos(C.k.K((w+u-v)/(2*a6*a5),-1,1))
s=Math.acos(C.k.K((v+u-w)/(2*a7*a5),-1,1))}else{t=0
s=0}r=0.5*(1-x*x)
q=Math.acos(C.k.K(a9/a5,-1,1))
p=t+(q-t)*r
o=s+(3.141592653589793-s-q)*r
n=Math.atan2(a4.b,a4.a)
m=n+p
w=n-p
l=n+3.141592653589793-o
v=n-3.141592653589793+o
k=a3.ak(0,D.BW(m,a6))
j=a3.ak(0,D.BW(w,a6))
i=a2.ak(0,D.BW(l,a7))
h=a2.ak(0,D.BW(v,a7))
a2=Math.sin(p)
a3=Math.sin(o)
g=a6*Math.cos(p)+a7*Math.cos(o)
f=g<=0?1/0:1.1*(a6*a2+a7*a3)/g
a2=new B.cqy(Math.min(f,Math.min(r*2.4,k.an(0,i).gdz()/a8)*Math.min(1,a5*2/a8)))
e=a2.$3(k,m-1.5707963267948966,a6)
d=a2.$3(i,l+1.5707963267948966,a7)
a0=a2.$3(h,v-1.5707963267948966,a7)
a1=a2.$3(j,w+1.5707963267948966,a6)
b0.I(new A.c6(j.a,j.b))
b0.I(new A.hf(a1.a,a1.b,a0.a,a0.b,h.a,h.b))
b0.I(new A.aY(i.a,i.b))
b0.I(new A.hf(d.a,d.b,e.a,e.b,k.a,k.b))
b0.I(new A.dk())},
bl(d){return!d.c.u(0,this.c)||d.d!==this.d||d.e!==this.e}}
B.GY.prototype={}
B.asT.prototype={
aT(){var x=this
x.bb()
x.dT()
x.b5$.au(0,x.gdU())},
aj(){var x,w,v,u,t=this
t.b6()
x=t.c
x.toString
t.bT$=F.fo(x)
x=t.c
x.toString
w=G.fv(x)
if(t.b7$&&!w)for(x=t.b5$,x=A.cc(x,x.r,A.M(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b7$=w},
m(){var x=this,w=x.b3$
if(w!=null)w.U(0,x.gdJ())
x.b3$=null
x.a_()}}
var z=a.updateTypes(["~(GY)"])
B.cqz.prototype={
$1(d){this.a.I(new A.pQ(A.fx(d.a,d.b)))
return null},
$S:z+0}
B.cqy.prototype={
$3(d,e,f){return d.ak(0,D.BW(e,f*this.a))},
$S:1646};(function aliases(){var x=B.asT.prototype
x.b9U=x.aj
x.b9V=x.m})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.WQ,A.U)
w(B.aah,A.R)
w(B.asT,A.Z)
w(B.aSs,B.asT)
w(B.aSr,A.bx)
v(A.bD,[B.cqz,B.cqy])
w(B.GY,A.T)
x(B.asT,H.f6)})()
A.bm(b.typeUniverse,JSON.parse('{"WQ":{"U":[],"h":[]},"aah":{"R":[],"h":[]},"aSs":{"Z":["aah"]},"aSr":{"bx":[],"aQ":[]}}'))
var y={a:A.D("o<dJ>"),f:A.D("o<GY>"),j:A.D("id<GY>"),l:A.D("GY"),b:A.D("hH")}};
(a=>{a["L+qndBbsVWAnba6+PsyZgfK9/8Q="]=a.current})($__dart_deferred_initializers__);