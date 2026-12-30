((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,E,B={
eWZ(d){var x
switch(d.a){case 0:x=C.bdi
break
case 1:x=C.bdj
break
case 2:x=C.a2O
break
default:x=null}return x},
a9h:function a9h(d,e){this.a=d
this.b=e},
Pc:function Pc(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a9J:function a9J(d,e){this.a=d
this.b=e},
aB0:function aB0(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bn5:function bn5(d){this.a=d},
bn4:function bn4(d){this.a=d},
aRl:function aRl(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h}},C,F
J=c[1]
A=c[0]
D=c[2]
E=c[305]
B=a.updateHolder(c[191],B)
C=c[731]
F=c[307]
B.a9h.prototype={
P(){return"EstiloFloreioEstudos."+this.b}}
B.Pc.prototype={
A(d){return new B.aB0(!0,B.eWZ(this.d),this.e,this.f,4.5,D.qT,null,null)},
gdz(){return D.qT}}
B.a9J.prototype={
P(){return"FlourishStyle."+this.b}}
B.aB0.prototype={
A(d){var x=null
return new A.eL(!0,A.fp(new B.bn4(this),x,D.ac,E.ij(d,this.w),x,new B.bn5(this),new A.aM(x,1,y.f),y.m),x)}}
B.aRl.prototype={
bTZ(d,e){var x,w,v,u,t,s,r,q=$.as(),p=A.a([],y.a),o=new A.bo(q.r,D.a8,null,null,p)
o.I(new A.ci(d*0.09,0))
switch(this.c.a){case 0:q=-e
o.I(new A.hc(d*0.26,q*1.05,d*0.42,q*0.55,d*0.52,e*0.1))
o.I(new A.hc(d*0.62,e*0.78,d*0.9,e*0.95,d*0.97,e*0.2))
o.I(new A.hc(d,q*0.5,d*0.8,q*0.72,d*0.755,q*0.12))
o.I(new A.hc(d*0.74,e*0.3,d*0.86,e*0.36,d*0.88,e*0.06))
break
case 1:for(x=0.09,w=!0,v=0;v<5;++v,x=t){q=C.cs2[v]
u=q.a
t=x+u
s=(w?-1:1)*e*q.b*1.2
q=u*0.35
q=new A.hc(d*(x+q),s,d*(t-q),s,d*t,0)
p.push(q)
r=o.f
if(r!=null)q.bx(r)
o.bD()
w=!w}break
case 2:q=-e
o.I(new A.hc(d*0.3,e*0.5,d*0.42,q*0.6,d*0.64,q*0.1))
o.I(new A.hc(d*0.78,e*0.22,d*0.88,e*0.1,d*0.98,q*0.4))
break}return o},
aj(b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null,b0=a8.b
if(b0<=0)return
x=b2.a/2
w=b2.b
v=w/2
u=a8.e/2
t=v-u
s=b1.c
s.translate(x,v)
v=$.as()
r=A.aD()
r.r=a8.d.gB(0)
q=w*0.13*D.kD.a8(0,D.k.K(b0/0.22,0,1))
v=v.r
w=y.a
p=new A.bo(v,D.a8,a9,a9,A.a([],w))
o=-q
n=y.o
m=y.b
o=A.I(A.a([new A.x(0,o*1.25),new A.x(q*0.85,0),new A.x(0,q*1.25),new A.x(o*0.85,0)],n),m)
p.I(new A.VX(o,!0))
b1.b6(p,r)
l=C.b1W.a8(0,D.k.K((b0-0.1)/0.9,0,1))
if(l<=0)return
b0=A.a([],w)
k=new A.bo(v,D.a8,a9,a9,b0)
for(w=A.og(a8.bTZ(x,t)),v=A.a([],y.C),w=new A.oh(w,!1,v),p=a8.c===C.a2O,o=y.g;w.t();){j=w.c
if(j===0||w.f)A.az(A.js('PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".'));--j
w.hh()
i=v[j].b
i===$&&A.e()
h=Math.max(2,D.k.a6(i.a.length()/2.5))
g=D.k.eu(h*l)
f=A.a([],n)
e=A.a([],n)
for(d=0;d<=g;++d){a0=Math.min(d/h,l)
w.hh()
i=v[j].b
i===$&&A.e()
i=i.a.length()
w.hh()
a1=v[j].N2(i*a0)
i=a1.b
a2=i.b
a3=0.35+u*Math.pow(Math.sin(3.141592653589793*(0.06+0.9*a0)),0.8)*(0.55+0.45*Math.abs(a2))
a2=-a2*a3
i=i.a*a3
a4=a1.a
a5=a4.a
a4=a4.b
f.push(new A.x(a5+a2,a4+i))
e.push(new A.x(a5-a2,a4-i))}if(f.length<2)continue
i=A.I(f,m)
D.c.v(i,new A.e0(e,o))
i=A.I(i,m)
i=new A.VX(i,!0)
b0.push(i)
a2=k.f
if(a2!=null)i.bx(a2)
k.bD()
if(p){w.hh()
i=v[j].b
i===$&&A.e()
a8.bEl(k,i.a.length(),new A.y9(w,j).gb0X(),l,t)}}for(b0=[1,-1],w=b0.length,a6=0;a6<w;++a6){a7=b0[a6]
J.bF(s.save())
s.scale(a7,1)
b1.b6(k,r)
s.restore()}},
bEl(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
for(x=d.r,w=0;w<6;++w){v=0.16+w*0.145
u=D.kD.a8(0,D.k.K((a1-v)/0.14,0,1))
if(u<=0)continue
t=a0.$1(e*v)
if(t==null)continue
s=(w&1)===0?-1:1
r=t.b
q=Math.atan2(r.b,r.a)+s*0.85
p=a2*(0.72-w*0.05)*u
o=t.a
r=Math.cos(q)
n=Math.sin(q)
m=p*0.3
l=-n*m
m=r*m
k=o.a
j=o.b
i=p*0.45
h=k+r*i
i=j+n*i
g=new A.ci(k,j)
x.push(g)
f=d.f
if(f!=null)g.bx(f)
d.bD()
r=new A.eC(h+l,i+m,k+r*p,j+n*p)
x.push(r)
n=d.f
if(n!=null)r.bx(n)
d.bD()
r=new A.eC(h-l,i-m,k,j)
x.push(r)
n=d.f
if(n!=null)r.bx(n)
d.bD()
r=new A.du()
x.push(r)
n=d.f
if(n!=null)r.bx(n)
d.bD()}},
bl(d){var x=this
return d.b!==x.b||d.c!==x.c||!d.d.u(0,x.d)||d.e!==x.e}}
var z=a.updateTypes([])
B.bn5.prototype={
$0(){F.rc(this.a.x)},
$S:0}
B.bn4.prototype={
$3(d,e,f){var x=null,w=this.a
return A.cF(x,x,x,new B.aRl(e,w.d,w.e,w.r,x),w.f)},
$S:81};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.eR,[B.a9h,B.a9J])
x(A.S,[B.Pc,B.aB0])
w(B.bn5,A.c7)
w(B.bn4,A.bA)
w(B.aRl,A.bx)})()
A.bl(b.typeUniverse,JSON.parse('{"Pc":{"S":[],"h":[]},"aB0":{"S":[],"h":[]},"aRl":{"bx":[],"aP":[]}}'))
var y={C:A.G("o<vX>"),o:A.G("o<x>"),a:A.G("o<dG>"),b:A.G("x"),g:A.G("e0<x>"),f:A.G("aM<O>"),m:A.G("O")};(function constants(){var x=a.makeConstList
C.ba3=new B.a9h(2,"vinha")
C.b1W=new A.hA(0.445,0.05,0.55,0.95)
C.a2g=new B.a9h(0,"voluta")
C.ba2=new B.a9h(1,"onda")
C.bdi=new B.a9J(0,"scroll")
C.bdj=new B.a9J(1,"wave")
C.a2O=new B.a9J(2,"vine")
C.dDa=new A.X(0.28,0.95)
C.dBM=new A.X(0.22,0.72)
C.dCR=new A.X(0.17,0.5)
C.dAn=new A.X(0.12,0.3)
C.dGA=new A.X(0.09,0.14)
C.cs2=x([C.dDa,C.dBM,C.dCR,C.dAn,C.dGA],A.G("o<+(O,O)>"))})()};
(a=>{a["7oKculPvySBbAxPFuZNITEdffaw="]=a.current})($__dart_deferred_initializers__);