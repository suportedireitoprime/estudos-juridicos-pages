((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,E,B={
f_d(d){var x
switch(d.a){case 0:x=C.bdB
break
case 1:x=C.bdC
break
case 2:x=C.a2U
break
default:x=null}return x},
a9w:function a9w(d,e){this.a=d
this.b=e},
Pd:function Pd(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a9X:function a9X(d,e){this.a=d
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
bnt:function bnt(d){this.a=d},
bns:function bns(d){this.a=d},
aRM:function aRM(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h}},C,F
J=c[1]
A=c[0]
D=c[2]
E=c[312]
B=a.updateHolder(c[197],B)
C=c[733]
F=c[313]
B.a9w.prototype={
P(){return"EstiloFloreioEstudos."+this.b}}
B.Pd.prototype={
A(d){return new B.aBr(!0,B.f_d(this.d),this.e,this.f,4.5,D.qQ,null,null)},
gdA(){return D.qQ}}
B.a9X.prototype={
P(){return"FlourishStyle."+this.b}}
B.aBr.prototype={
A(d){var x=null
return new A.ew(!0,A.fp(new B.bns(this),x,D.ad,E.im(d,this.w),x,new B.bnt(this),new A.aN(x,1,y.f),y.m),x)}}
B.aRM.prototype={
bUY(d,e){var x,w,v,u,t,s,r,q=$.as(),p=A.a([],y.a),o=new A.bj(q.r,D.a7,null,null,p)
o.I(new A.c6(d*0.09,0))
switch(this.c.a){case 0:q=-e
o.I(new A.hf(d*0.26,q*1.05,d*0.42,q*0.55,d*0.52,e*0.1))
o.I(new A.hf(d*0.62,e*0.78,d*0.9,e*0.95,d*0.97,e*0.2))
o.I(new A.hf(d,q*0.5,d*0.8,q*0.72,d*0.755,q*0.12))
o.I(new A.hf(d*0.74,e*0.3,d*0.86,e*0.36,d*0.88,e*0.06))
break
case 1:for(x=0.09,w=!0,v=0;v<5;++v,x=t){q=C.csj[v]
u=q.a
t=x+u
s=(w?-1:1)*e*q.b*1.2
q=u*0.35
q=new A.hf(d*(x+q),s,d*(t-q),s,d*t,0)
p.push(q)
r=o.f
if(r!=null)q.bw(r)
o.bE()
w=!w}break
case 2:q=-e
o.I(new A.hf(d*0.3,e*0.5,d*0.42,q*0.6,d*0.64,q*0.1))
o.I(new A.hf(d*0.78,e*0.22,d*0.88,e*0.1,d*0.98,q*0.4))
break}return o},
ah(b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null,b0=a8.b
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
q=w*0.13*D.kA.aa(0,D.k.K(b0/0.22,0,1))
v=v.r
w=y.a
p=new A.bj(v,D.a7,a9,a9,A.a([],w))
o=-q
n=y.o
m=y.b
o=A.I(A.a([new A.q(0,o*1.25),new A.q(q*0.85,0),new A.q(0,q*1.25),new A.q(o*0.85,0)],n),m)
p.I(new A.W2(o,!0))
b1.b0(p,r)
l=C.b2c.aa(0,D.k.K((b0-0.1)/0.9,0,1))
if(l<=0)return
b0=A.a([],w)
k=new A.bj(v,D.a7,a9,a9,b0)
for(w=A.ol(a8.bUY(x,t)),v=A.a([],y.C),w=new A.om(w,!1,v),p=a8.c===C.a2U,o=y.g;w.t();){j=w.c
if(j===0||w.f)A.ay(A.jt('PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".'));--j
w.hi()
i=v[j].b
i===$&&A.e()
h=Math.max(2,D.k.a6(i.a.length()/2.5))
g=D.k.eu(h*l)
f=A.a([],n)
e=A.a([],n)
for(d=0;d<=g;++d){a0=Math.min(d/h,l)
w.hi()
i=v[j].b
i===$&&A.e()
i=i.a.length()
w.hi()
a1=v[j].N1(i*a0)
i=a1.b
a2=i.b
a3=0.35+u*Math.pow(Math.sin(3.141592653589793*(0.06+0.9*a0)),0.8)*(0.55+0.45*Math.abs(a2))
a2=-a2*a3
i=i.a*a3
a4=a1.a
a5=a4.a
a4=a4.b
f.push(new A.q(a5+a2,a4+i))
e.push(new A.q(a5-a2,a4-i))}if(f.length<2)continue
i=A.I(f,m)
D.c.v(i,new A.e0(e,o))
i=A.I(i,m)
i=new A.W2(i,!0)
b0.push(i)
a2=k.f
if(a2!=null)i.bw(a2)
k.bE()
if(p){w.hi()
i=v[j].b
i===$&&A.e()
a8.bFe(k,i.a.length(),new A.yn(w,j).gb1z(),l,t)}}for(b0=[1,-1],w=b0.length,a6=0;a6<w;++a6){a7=b0[a6]
J.bF(s.save())
s.scale(a7,1)
b1.b0(k,r)
s.restore()}},
bFe(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
for(x=d.r,w=0;w<6;++w){v=0.16+w*0.145
u=D.kA.aa(0,D.k.K((a1-v)/0.14,0,1))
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
g=new A.c6(k,j)
x.push(g)
f=d.f
if(f!=null)g.bw(f)
d.bE()
r=new A.ee(h+l,i+m,k+r*p,j+n*p)
x.push(r)
n=d.f
if(n!=null)r.bw(n)
d.bE()
r=new A.ee(h-l,i-m,k,j)
x.push(r)
n=d.f
if(n!=null)r.bw(n)
d.bE()
r=new A.dk()
x.push(r)
n=d.f
if(n!=null)r.bw(n)
d.bE()}},
bl(d){var x=this
return d.b!==x.b||d.c!==x.c||!d.d.u(0,x.d)||d.e!==x.e}}
var z=a.updateTypes([])
B.bnt.prototype={
$0(){F.rn(this.a.x)},
$S:0}
B.bns.prototype={
$3(d,e,f){var x=null,w=this.a
return A.cD(x,x,x,new B.aRM(e,w.d,w.e,w.r,x),w.f)},
$S:86};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.eR,[B.a9w,B.a9X])
x(A.U,[B.Pd,B.aBr])
w(B.bnt,A.c3)
w(B.bns,A.bD)
w(B.aRM,A.bx)})()
A.bm(b.typeUniverse,JSON.parse('{"Pd":{"U":[],"h":[]},"aBr":{"U":[],"h":[]},"aRM":{"bx":[],"aQ":[]}}'))
var y={C:A.D("o<w6>"),o:A.D("o<q>"),a:A.D("o<dJ>"),b:A.D("q"),g:A.D("e0<q>"),f:A.D("aN<O>"),m:A.D("O")};(function constants(){var x=a.makeConstList
C.bam=new B.a9w(2,"vinha")
C.b2c=new A.hC(0.445,0.05,0.55,0.95)
C.a2m=new B.a9w(0,"voluta")
C.bal=new B.a9w(1,"onda")
C.bdB=new B.a9X(0,"scroll")
C.bdC=new B.a9X(1,"wave")
C.a2U=new B.a9X(2,"vine")
C.dEX=new A.W(0.28,0.95)
C.dDz=new A.W(0.22,0.72)
C.dEE=new A.W(0.17,0.5)
C.dCa=new A.W(0.12,0.3)
C.dIn=new A.W(0.09,0.14)
C.csj=x([C.dEX,C.dDz,C.dEE,C.dCa,C.dIn],A.D("o<+(O,O)>"))})()};
(a=>{a["jLr55XN4vF2JFX7TpVHsZYSQU/8="]=a.current})($__dart_deferred_initializers__);