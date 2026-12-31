((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
eih(d,e,f,g,h){return new B.axD(h,g,e,d,f,null)},
a0U:function a0U(d,e,f){this.a=d
this.b=e
this.c=f},
axD:function axD(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ah2:function ah2(d,e,f){this.a=d
this.b=e
this.c=f},
ah3:function ah3(d,e,f,g,h,i,j,k,l,m){var _=this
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
arh:function arh(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.d=$
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.y=i
_.z=j
_.as=_.Q=0
_.b5$=k
_.b3$=l
_.bT$=m
_.b7$=n
_.c=_.a=null},
dLP:function dLP(d,e,f){this.a=d
this.b=e
this.c=f},
dLN:function dLN(d,e){this.a=d
this.b=e},
dLO:function dLO(d,e){this.a=d
this.b=e},
a25:function a25(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
c6a:function c6a(d,e){this.a=d
this.b=e},
aRr:function aRr(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
au9:function au9(){}},D,F,G,H,I
J=c[1]
A=c[0]
C=c[2]
E=c[312]
B=a.updateHolder(c[143],B)
D=c[1120]
F=c[688]
G=c[318]
H=c[317]
I=c[316]
B.a0U.prototype={}
B.axD.prototype={
A(d){var x,w,v,u,t=this,s=A.a([],y.q)
for(x=t.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.L)(x),++v){u=x[v]
s.push(new B.ah2(u.a,u.b,u.c))}return new B.ah3(s,t.d,t.e,t.f,t.r,1.28,5,null,null,null)}}
B.ah2.prototype={}
B.ah3.prototype={
J(){var x=y.g,w=y.n
return new B.arh(new A.dy(0,$.az()),A.a([],x),A.a([],x),A.a([],w),A.a([],w),C.ay,C.a_,A.ar(y.y),null,1,!1)},
ce4(d){return this.e.$1(d)}}
B.arh.prototype={
a2(){var x,w=this
w.a7()
x=w.mO(w.gbX_())
w.d!==$&&A.bR()
w.d=x},
a2f(d){var x=this.a,w=x.r,v=x.c[d]
x=x.d.k(0,d)?this.a.w:1
return w*v.c*x},
bNg(d){var x,w,v,u,t,s,r=this
if(d.u(0,r.y)&&r.f.length===r.a.c.length)return
x=r.f.length
w=r.a.c.length
r.y=d
if(x!==w){x=A.a([],y.g)
for(w=0+d.a/2,v=0+d.b/2,u=0;t=r.a,u<t.c.length;++u){s=u*2.399963
t=t.r*1.5*Math.sqrt(u)
x.push(new A.q(t*Math.cos(s)+w,t*Math.sin(s)+v))}r.f=x
r.r=A.dc(x.length,C.G,!0,y.H)
x=A.a([],y.n)
for(u=0;w=r.f.length,u<w;++u)x.push(r.a2f(u))
r.w=x
r.x=A.dc(w,0,!0,y.i)}r.aPf()},
aPf(){var x,w,v=this
for(x=0;x<v.f.length;++x){v.w[x]=v.a2f(x)
v.x[x]=0}for(x=0;x<700;++x)v.aOa(0.008333333333333333)
w=v.r
C.c.uk(w,0,w.length,C.G)},
aI(d){var x,w,v,u=this
u.aS(d)
if(u.f.length!==u.a.c.length||u.y.gae(0))return
for(x=!1,w=0;w<u.f.length;++w)x=C.hB.N8(x,Math.abs(u.a2f(w)-u.w[w])>0.1)
if(!C.hB.N8(x,d.x!==u.a.x))return
v=u.c
v.toString
v=A.bN(v,C.al)
v=v==null?null:v.ax
if(v===!0){v=u.d
v===$&&A.e()
v.aR(0)
u.aPf()
return}u.as=0
v=u.d
v===$&&A.e()
if(v.a==null){u.z=C.a_
v.fL(0)}},
bX0(d){var x,w,v,u,t,s,r=this,q=C.k.K((d.a-r.z.a)/1e6,0,0.05)
r.z=d
r.Q+=q
r.as+=q
x=A.I(r.f,y.H)
while(r.Q>=0.008333333333333333){r.aOa(0.008333333333333333)
r.Q-=0.008333333333333333}for(w=0,v=0;u=r.f,v<u.length;++v){u=u[v]
t=x[v]
s=u.a-t.a
t=u.b-t.b
w=Math.max(Math.max(w,Math.sqrt(s*s+t*t)),Math.abs(r.x[v])*0.016)}x=r.as
if(x>0.4)x=w<0.06||x>2.6
else x=!1
if(x){x=r.d
x===$&&A.e()
x.aR(0)}x=r.e
x.sB(0,x.a+1)},
aOa(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.y,e=f.f0(C.G),d=f.a/Math.max(1,f.b)
for(f=e.a,x=e.b,w=9*a0,v=1-6*a0,u=0;u<g.f.length;++u){t=g.x
s=t[u]
r=g.a2f(u)
q=g.w
p=q[u]
o=g.x
t[u]=s+((r-p)*260-o[u]*19)*a0
q[u]=q[u]+o[u]*a0
o=g.f
q=o[u]
p=g.r
r=p[u]
s=Math.max(1,d)
t=r.a+(f-q.a)/s*w
s=r.b+(x-q.b)*s*w
p[u]=new A.q(t,s)
q=Math.max(0,v)
t*=q
q=s*q
p[u]=new A.q(t,q)
p=o[u]
o[u]=new A.q(p.a+t*a0,p.b+q*a0)}for(f=1.6*a0*60,n=0;n<3;++n)for(u=0;u<g.f.length;u=m){for(m=u+1,l=m;x=g.f,l<x.length;++l){w=x[l]
x=x[u]
v=w.a-x.a
x=w.b-x.b
w=g.w
k=w[u]+w[l]+g.a.x
j=Math.sqrt(v*v+x*x)
if(j>=k)continue
i=j<0.01?C.kX:new A.q(v/j,x/j)
x=(k-j)*0.5
w=i.a*x
x=i.b*x
v=g.f
t=v[u]
v[u]=new A.q(t.a-w,t.b-x)
t=v[l]
v[l]=new A.q(t.a+w,t.b+x)
t=g.r
v=t[u]
w*=f
x*=f
t[u]=new A.q(v.a-w,v.b-x)
v=t[l]
t[l]=new A.q(v.a+w,v.b+x)}w=g.w[u]
v=g.y
t=v.a
h=Math.min(w,Math.min(Math.abs(t),Math.abs(v.b))/2)
x[u]=new A.q(C.k.K(x[u].a,h,Math.max(h,t-h)),C.k.K(g.f[u].b,h,Math.max(h,g.y.b-h)))}},
m(){var x=this.d
x===$&&A.e()
x.m()
x=this.e
x.a4$=$.az()
x.X$=0
this.bbB()},
A(d){var x=A.aw(d).ax,w=this.a
return new A.aa(null,w.f,A.db(new B.dLP(this,x.k2,x)),null)}}
B.a25.prototype={
A(d){var x=this,w=null,v=A.SM(x.c.b)===C.dr?C.f:F.Zq,u=x.d,t=u?1:0
return A.b5(w,!0,w,A.ce(C.bs,A.fp(new B.c6a(x,v),w,C.aw,E.im(d,C.eI),w,w,new A.aN(w,t,y.t),y.i),C.E,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,x.w,w,w,w,w,w,w,w,w,w,w,w,!1,C.at),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,w,C.S,w)}}
B.aRr.prototype={
ah(d,e){var x,w=e.f0(C.G),v=e.gdv()/2,u=this.b
if(u<1){$.as()
x=A.aD()
x.r=this.c.gB(0)
d.aX(w,v,x)}if(u>0){$.as()
x=A.aD()
x.r=this.d.gB(0)
d.aX(w,v*u,x)}},
bl(d){return d.b!==this.b||!d.c.u(0,this.c)||!d.d.u(0,this.d)}}
B.au9.prototype={
aT(){var x=this
x.bb()
x.dT()
x.b5$.au(0,x.gdU())},
aj(){var x,w,v,u,t=this
t.b6()
x=t.c
x.toString
t.bT$=G.fo(x)
x=t.c
x.toString
w=H.fv(x)
if(t.b7$&&!w)for(x=t.b5$,x=A.cc(x,x.r,A.M(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b7$=w},
m(){var x=this,w=x.b3$
if(w!=null)w.U(0,x.gdJ())
x.b3$=null
x.a_()}}
var z=a.updateTypes(["~(aP)"])
B.dLP.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this.a
o.bNg(new A.am(e.b,o.a.f))
x=A.a([],y.a)
for(w=A.h6(o.a.c,0,y.u),v=J.af(w.a),w=w.b,u=new A.fR(v,w),t=this.b,s=this.c.k3;u.t();){r={}
q=u.c
q=q>=0?new A.W(w+q,v.gC(v)):A.ay(A.d7())
r.a=null
p=q.a
r.a=p
x.push(new B.a25(q.b,o.a.d.k(0,p),t,s,o.a.z,new B.dLN(r,o),null))}return A.cR(o.e,new B.dLO(o,x),null,null)},
$S:147}
B.dLN.prototype={
$0(){return this.b.a.ce4(this.a.a)},
$S:0}
B.dLO.prototype={
$2(d,e){var x,w,v,u,t,s,r=A.a([],y.p)
for(x=A.h6(this.b,0,y.X),w=J.af(x.a),x=x.b,v=new A.fR(w,x),u=this.a;v.t();){t=v.c
t=t>=0?new A.W(x+t,w.gC(w)):A.ay(A.d7())
s=t.a
r.push(A.bEG(t.b,null,A.fx(u.f[s],Math.max(4,u.w[s]))))}return new A.aL(C.Q,null,C.X,C.h,r,null)},
$S:53}
B.c6a.prototype={
$3(d,e,f){var x=null,w=this.a,v=w.c
return A.cD(new A.B(D.b9P,A.aO(new A.cT(C.b1,C.v,C.h,A.d(v.a,x,x,x,x,x,A.ae(x,x,A.aI(w.f,this.b,e),x,x,x,x,x,x,x,x,15,x,x,C.V,x,1.1,!0,x,x,x,x,x,x,x,x).c2(w.r),C.I,x,x),x),x,x,x),x),x,x,new B.aRr(e,w.e,v.b,x),C.ay)},
$S:86};(function aliases(){var x=B.au9.prototype
x.bbB=x.m})();(function installTearOffs(){var x=a._instance_1u
x(B.arh.prototype,"gbX_","bX0",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.T,[B.a0U,B.ah2])
w(A.U,[B.axD,B.a25])
v(B.ah3,A.R)
v(B.au9,A.Z)
v(B.arh,B.au9)
w(A.cn,[B.dLP,B.dLO])
v(B.dLN,A.c3)
v(B.c6a,A.bD)
v(B.aRr,A.bx)
x(B.au9,I.f6)})()
A.bm(b.typeUniverse,JSON.parse('{"axD":{"U":[],"h":[]},"ah3":{"R":[],"h":[]},"a25":{"U":[],"h":[]},"arh":{"Z":["ah3"]},"aRr":{"bx":[],"aQ":[]}}'))
var y=(function rtii(){var x=A.D
return{g:x("o<q>"),q:x("o<ah2>"),p:x("o<h>"),a:x("o<a25>"),n:x("o<O>"),H:x("q"),u:x("ah2"),t:x("aN<O>"),X:x("a25"),y:x("hH"),i:x("O")}})();(function constants(){D.b9P=new A.P(9,9,9,9)})()};
(a=>{a["/sBXk6kZ8oZe7Ke5AmrjAcqpraA="]=a.current})($__dart_deferred_initializers__);