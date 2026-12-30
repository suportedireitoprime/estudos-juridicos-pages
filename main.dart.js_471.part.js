((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,D,F,G,H,B={WK:function WK(d,e,f){this.c=d
this.d=e
this.a=f},aa3:function aa3(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},aS1:function aS1(d,e,f,g){var _=this
_.d=$
_.b3$=d
_.b1$=e
_.bS$=f
_.b5$=g
_.c=_.a=null},aS0:function aS0(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},cpm:function cpm(d){this.a=d},cpl:function cpl(d){this.a=d},GT:function GT(d,e){this.a=d
this.b=e},asB:function asB(){}}
J=c[1]
A=c[0]
C=c[2]
E=c[291]
D=c[299]
F=c[311]
G=c[310]
H=c[309]
B=a.updateHolder(c[198],B)
B.WK.prototype={
A(d){return new B.aa3(this.c,this.d,3,C.qW,1,"Carregando",null)}}
B.aa3.prototype={
J(){return new B.aS1(A.ar(y.b),null,1,!1)}}
B.aS1.prototype={
ga27(){var x,w=this,v=w.d
if(v===$){x=A.bJ(null,w.a.f,null,1,null,w)
w.d!==$&&A.aW()
w.d=x
v=x}return v},
ah(){this.b9i()
var x=this.c
x.toString
E.q7(x,this.ga27(),0.1)},
aI(d){var x,w,v=this
v.aS(d)
x=v.a.f
if(d.f.a!==x.a){x=v.ga27()
x.aR(0)
x.e=v.a.f
w=v.c
w.toString
E.q7(w,x,0.1)}},
m(){this.ga27().m()
this.b9j()},
A(d){var x,w,v,u=null,t=this.a,s=t.w
t=t.c
x=this.ga27()
w=this.a
v=w.d
return A.b5(u,u,u,new A.da(A.cF(u,u,u,new B.aS0(x,v,w.e,w.r,x),new A.al(t,t)),u),!1,u,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,u,u,u,u,s,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,C.S,u)}}
B.aS0.prototype={
aj(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.gdu(),f=a0.f_(C.G),e=i.b.x
e===$&&A.e()
x=e*3.141592653589793*2
w=new A.bo($.as().r,C.a8,h,h,A.a([],y.a))
w.sLh(C.a8)
v=new B.cpm(w)
e=x*2
u=new B.GT(f,g*(0.15+0.02*Math.sin(e)))
t=A.a([],y.f)
for(s=i.d,r=f.a,q=f.b,p=0;p<s;++p){o=p*3.141592653589793
n=x+o*2/s
m=n+0.5*Math.sin(n)
o=g*(0.23+0.12*Math.sin(e+o*4/s))
t.push(new B.GT(new A.x(r+o*Math.cos(m),q+o*Math.sin(m)),g*(0.085+0.02*Math.cos(n))))}v.$1(u)
for(e=y.l,s=A.h2(t,0,e),r=J.ag(s.a),s=s.b,q=new A.fP(r,s),o=y.j,n=o.i("ba<au.E>"),m=o.i("au.E");q.t();){l=q.c
l=l>=0?new A.X(s+l,r.gC(r)):A.az(A.df())
k=l.b
v.$1(k)
i.azm(w,u,k,g)
for(l=l.a+1,j=new A.iZ(t,l,h,o),j.nh(t,l,h,e),j=new A.ba(j,j.gD(0),n);j.t();){l=j.d
i.azm(w,k,l==null?m.a(l):l,g)}}$.as()
e=A.aD()
t=i.c
e.r=t.gB(t)
d.b6(w,e)},
azm(b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=b2.a,a3=b1.a,a4=a2.an(0,a3),a5=a4.gdw(),a6=b1.b,a7=b2.b,a8=a6+a7,a9=a6-a7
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
k=a3.ak(0,D.BO(m,a6))
j=a3.ak(0,D.BO(w,a6))
i=a2.ak(0,D.BO(l,a7))
h=a2.ak(0,D.BO(v,a7))
a2=Math.sin(p)
a3=Math.sin(o)
g=a6*Math.cos(p)+a7*Math.cos(o)
f=g<=0?1/0:1.1*(a6*a2+a7*a3)/g
a2=new B.cpl(Math.min(f,Math.min(r*2.4,k.an(0,i).gdw()/a8)*Math.min(1,a5*2/a8)))
e=a2.$3(k,m-1.5707963267948966,a6)
d=a2.$3(i,l+1.5707963267948966,a7)
a0=a2.$3(h,v-1.5707963267948966,a7)
a1=a2.$3(j,w+1.5707963267948966,a6)
b0.I(new A.ci(j.a,j.b))
b0.I(new A.hc(a1.a,a1.b,a0.a,a0.b,h.a,h.b))
b0.I(new A.b2(i.a,i.b))
b0.I(new A.hc(d.a,d.b,e.a,e.b,k.a,k.b))
b0.I(new A.du())},
bl(d){return!d.c.u(0,this.c)||d.d!==this.d||d.e!==this.e}}
B.GT.prototype={}
B.asB.prototype={
aT(){var x=this
x.ba()
x.dR()
x.b3$.ar(0,x.gdS())},
ah(){var x,w,v,u,t=this
t.b4()
x=t.c
x.toString
t.bS$=F.fn(x)
x=t.c
x.toString
w=G.fu(x)
if(t.b5$&&!w)for(x=t.b3$,x=A.ce(x,x.r,A.M(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b5$=w},
m(){var x=this,w=x.b1$
if(w!=null)w.T(0,x.gdH())
x.b1$=null
x.a_()}}
var z=a.updateTypes(["~(GT)"])
B.cpm.prototype={
$1(d){this.a.I(new A.pG(A.fw(d.a,d.b)))
return null},
$S:z+0}
B.cpl.prototype={
$3(d,e,f){return d.ak(0,D.BO(e,f*this.a))},
$S:1616};(function aliases(){var x=B.asB.prototype
x.b9i=x.ah
x.b9j=x.m})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.WK,A.S)
w(B.aa3,A.Q)
w(B.asB,A.Z)
w(B.aS1,B.asB)
w(B.aS0,A.bx)
v(A.bA,[B.cpm,B.cpl])
w(B.GT,A.T)
x(B.asB,H.f7)})()
A.bl(b.typeUniverse,JSON.parse('{"WK":{"S":[],"h":[]},"aa3":{"Q":[],"h":[]},"aS1":{"Z":["aa3"]},"aS0":{"bx":[],"aP":[]}}'))
var y={a:A.G("o<dG>"),f:A.G("o<GT>"),j:A.G("iZ<GT>"),l:A.G("GT"),b:A.G("hw")}};
(a=>{a["UpDSShGIO3STEO+1hUxFzDRTnnI="]=a.current})($__dart_deferred_initializers__);