((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,E,B={
eZe(d){var x
switch(d.a){case 0:x=C.bdo
break
case 1:x=C.bdp
break
case 2:x=C.a2Q
break
default:x=null}return x},
a9z:function a9z(d,e){this.a=d
this.b=e},
Pd:function Pd(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aa_:function aa_(d,e){this.a=d
this.b=e},
aBr:function aBr(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bno:function bno(d){this.a=d},
bnn:function bnn(d){this.a=d},
aRM:function aRM(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h}},C,F
J=c[1]
A=c[0]
D=c[2]
E=c[314]
B=a.updateHolder(c[197],B)
C=c[738]
F=c[316]
B.a9z.prototype={
P(){return"EstiloFloreioEstudos."+this.b}}
B.Pd.prototype={
A(d){return new B.aBr(!0,B.eZe(this.d),this.e,this.f,4.5,D.qS,null,null)},
gdz(){return D.qS}}
B.aa_.prototype={
P(){return"FlourishStyle."+this.b}}
B.aBr.prototype={
A(d){var x=null
return new A.eM(!0,A.fq(new B.bnn(this),x,D.ad,E.il(d,this.w),x,new B.bno(this),new A.aM(x,1,y.f),y.m),x)}}
B.aRM.prototype={
bUE(d,e){var x,w,v,u,t,s,r,q=$.as(),p=A.a([],y.a),o=new A.bs(q.r,D.a7,null,null,p)
o.I(new A.ci(d*0.09,0))
switch(this.c.a){case 0:q=-e
o.I(new A.hf(d*0.26,q*1.05,d*0.42,q*0.55,d*0.52,e*0.1))
o.I(new A.hf(d*0.62,e*0.78,d*0.9,e*0.95,d*0.97,e*0.2))
o.I(new A.hf(d,q*0.5,d*0.8,q*0.72,d*0.755,q*0.12))
o.I(new A.hf(d*0.74,e*0.3,d*0.86,e*0.36,d*0.88,e*0.06))
break
case 1:for(x=0.09,w=!0,v=0;v<5;++v,x=t){q=C.csd[v]
u=q.a
t=x+u
s=(w?-1:1)*e*q.b*1.2
q=u*0.35
q=new A.hf(d*(x+q),s,d*(t-q),s,d*t,0)
p.push(q)
r=o.f
if(r!=null)q.by(r)
o.bE()
w=!w}break
case 2:q=-e
o.I(new A.hf(d*0.3,e*0.5,d*0.42,q*0.6,d*0.64,q*0.1))
o.I(new A.hf(d*0.78,e*0.22,d*0.88,e*0.1,d*0.98,q*0.4))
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
r=A.aE()
r.r=a8.d.gB(0)
q=w*0.13*D.kC.aa(0,D.k.K(b0/0.22,0,1))
v=v.r
w=y.a
p=new A.bs(v,D.a7,a9,a9,A.a([],w))
o=-q
n=y.o
m=y.b
o=A.I(A.a([new A.x(0,o*1.25),new A.x(q*0.85,0),new A.x(0,q*1.25),new A.x(o*0.85,0)],n),m)
p.I(new A.W_(o,!0))
b1.b7(p,r)
l=C.b22.aa(0,D.k.K((b0-0.1)/0.9,0,1))
if(l<=0)return
b0=A.a([],w)
k=new A.bs(v,D.a7,a9,a9,b0)
for(w=A.oj(a8.bUE(x,t)),v=A.a([],y.C),w=new A.ok(w,!1,v),p=a8.c===C.a2Q,o=y.g;w.t();){j=w.c
if(j===0||w.f)A.ay(A.jt('PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".'));--j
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
a1=v[j].N1(i*a0)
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
D.c.v(i,new A.dZ(e,o))
i=A.I(i,m)
i=new A.W_(i,!0)
b0.push(i)
a2=k.f
if(a2!=null)i.by(a2)
k.bE()
if(p){w.hh()
i=v[j].b
i===$&&A.e()
a8.bEX(k,i.a.length(),new A.yk(w,j).gb1l(),l,t)}}for(b0=[1,-1],w=b0.length,a6=0;a6<w;++a6){a7=b0[a6]
J.bG(s.save())
s.scale(a7,1)
b1.b7(k,r)
s.restore()}},
bEX(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
for(x=d.r,w=0;w<6;++w){v=0.16+w*0.145
u=D.kC.aa(0,D.k.K((a1-v)/0.14,0,1))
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
if(f!=null)g.by(f)
d.bE()
r=new A.eF(h+l,i+m,k+r*p,j+n*p)
x.push(r)
n=d.f
if(n!=null)r.by(n)
d.bE()
r=new A.eF(h-l,i-m,k,j)
x.push(r)
n=d.f
if(n!=null)r.by(n)
d.bE()
r=new A.dw()
x.push(r)
n=d.f
if(n!=null)r.by(n)
d.bE()}},
bm(d){var x=this
return d.b!==x.b||d.c!==x.c||!d.d.u(0,x.d)||d.e!==x.e}}
var z=a.updateTypes([])
B.bno.prototype={
$0(){F.ri(this.a.x)},
$S:0}
B.bnn.prototype={
$3(d,e,f){var x=null,w=this.a
return A.cH(x,x,x,new B.aRM(e,w.d,w.e,w.r,x),w.f)},
$S:83};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.eR,[B.a9z,B.aa_])
x(A.T,[B.Pd,B.aBr])
w(B.bno,A.c3)
w(B.bnn,A.bA)
w(B.aRM,A.by)})()
A.bk(b.typeUniverse,JSON.parse('{"Pd":{"T":[],"h":[]},"aBr":{"T":[],"h":[]},"aRM":{"by":[],"aR":[]}}'))
var y={C:A.D("o<w1>"),o:A.D("o<x>"),a:A.D("o<dI>"),b:A.D("x"),g:A.D("dZ<x>"),f:A.D("aM<O>"),m:A.D("O")};(function constants(){var x=a.makeConstList
C.ba9=new B.a9z(2,"vinha")
C.b22=new A.hB(0.445,0.05,0.55,0.95)
C.a2i=new B.a9z(0,"voluta")
C.ba8=new B.a9z(1,"onda")
C.bdo=new B.aa_(0,"scroll")
C.bdp=new B.aa_(1,"wave")
C.a2Q=new B.aa_(2,"vine")
C.dDf=new A.W(0.28,0.95)
C.dBS=new A.W(0.22,0.72)
C.dCX=new A.W(0.17,0.5)
C.dAt=new A.W(0.12,0.3)
C.dGG=new A.W(0.09,0.14)
C.csd=x([C.dDf,C.dBS,C.dCX,C.dAt,C.dGG],A.D("o<+(O,O)>"))})()};
(a=>{a["ImMK2vSWbh15+9PdiQi0fk7KWP4="]=a.current})($__dart_deferred_initializers__);