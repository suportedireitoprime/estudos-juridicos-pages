((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
ehq(d,e,f,g,h){return new B.axE(h,g,e,d,f,null)},
a0T:function a0T(d,e,f){this.a=d
this.b=e
this.c=f},
axE:function axE(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ah5:function ah5(d,e,f){this.a=d
this.b=e
this.c=f},
ah6:function ah6(d,e,f,g,h,i,j,k,l,m){var _=this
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
arg:function arg(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.d=$
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.y=i
_.z=j
_.as=_.Q=0
_.b3$=k
_.b1$=l
_.bS$=m
_.b5$=n
_.c=_.a=null},
dL_:function dL_(d,e,f){this.a=d
this.b=e
this.c=f},
dKY:function dKY(d,e){this.a=d
this.b=e},
dKZ:function dKZ(d,e){this.a=d
this.b=e},
a25:function a25(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
c5W:function c5W(d,e){this.a=d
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
E=c[314]
B=a.updateHolder(c[143],B)
D=c[1131]
F=c[693]
G=c[320]
H=c[319]
I=c[318]
B.a0T.prototype={}
B.axE.prototype={
A(d){var x,w,v,u,t=this,s=A.a([],y.q)
for(x=t.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.K)(x),++v){u=x[v]
s.push(new B.ah5(u.a,u.b,u.c))}return new B.ah6(s,t.d,t.e,t.f,t.r,1.28,5,null,null,null)}}
B.ah5.prototype={}
B.ah6.prototype={
J(){var x=y.g,w=y.n
return new B.arg(new A.dz(0,$.aA()),A.a([],x),A.a([],x),A.a([],w),A.a([],w),C.aA,C.a_,A.ar(y.y),null,1,!1)},
cdK(d){return this.e.$1(d)}}
B.arg.prototype={
a2(){var x,w=this
w.a7()
x=w.mO(w.gbWG())
w.d!==$&&A.bR()
w.d=x},
a2d(d){var x=this.a,w=x.r,v=x.c[d]
x=x.d.k(0,d)?this.a.w:1
return w*v.c*x},
bMY(d){var x,w,v,u,t,s,r=this
if(d.u(0,r.y)&&r.f.length===r.a.c.length)return
x=r.f.length
w=r.a.c.length
r.y=d
if(x!==w){x=A.a([],y.g)
for(w=0+d.a/2,v=0+d.b/2,u=0;t=r.a,u<t.c.length;++u){s=u*2.399963
t=t.r*1.5*Math.sqrt(u)
x.push(new A.x(t*Math.cos(s)+w,t*Math.sin(s)+v))}r.f=x
r.r=A.db(x.length,C.G,!0,y.H)
x=A.a([],y.n)
for(u=0;w=r.f.length,u<w;++u)x.push(r.a2d(u))
r.w=x
r.x=A.db(w,0,!0,y.i)}r.aP_()},
aP_(){var x,w,v=this
for(x=0;x<v.f.length;++x){v.w[x]=v.a2d(x)
v.x[x]=0}for(x=0;x<700;++x)v.aNV(0.008333333333333333)
w=v.r
C.c.uo(w,0,w.length,C.G)},
aI(d){var x,w,v,u=this
u.aT(d)
if(u.f.length!==u.a.c.length||u.y.gae(0))return
for(x=!1,w=0;w<u.f.length;++w)x=C.hD.N8(x,Math.abs(u.a2d(w)-u.w[w])>0.1)
if(!C.hD.N8(x,d.x!==u.a.x))return
v=u.c
v.toString
v=A.bO(v,C.ak)
v=v==null?null:v.ax
if(v===!0){v=u.d
v===$&&A.e()
v.aS(0)
u.aP_()
return}u.as=0
v=u.d
v===$&&A.e()
if(v.a==null){u.z=C.a_
v.fK(0)}},
bWH(d){var x,w,v,u,t,s,r=this,q=C.k.K((d.a-r.z.a)/1e6,0,0.05)
r.z=d
r.Q+=q
r.as+=q
x=A.I(r.f,y.H)
while(r.Q>=0.008333333333333333){r.aNV(0.008333333333333333)
r.Q-=0.008333333333333333}for(w=0,v=0;u=r.f,v<u.length;++v){u=u[v]
t=x[v]
s=u.a-t.a
t=u.b-t.b
w=Math.max(Math.max(w,Math.sqrt(s*s+t*t)),Math.abs(r.x[v])*0.016)}x=r.as
if(x>0.4)x=w<0.06||x>2.6
else x=!1
if(x){x=r.d
x===$&&A.e()
x.aS(0)}x=r.e
x.sB(0,x.a+1)},
aNV(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.y,e=f.f1(C.G),d=f.a/Math.max(1,f.b)
for(f=e.a,x=e.b,w=9*a0,v=1-6*a0,u=0;u<g.f.length;++u){t=g.x
s=t[u]
r=g.a2d(u)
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
p[u]=new A.x(t,s)
q=Math.max(0,v)
t*=q
q=s*q
p[u]=new A.x(t,q)
p=o[u]
o[u]=new A.x(p.a+t*a0,p.b+q*a0)}for(f=1.6*a0*60,n=0;n<3;++n)for(u=0;u<g.f.length;u=m){for(m=u+1,l=m;x=g.f,l<x.length;++l){w=x[l]
x=x[u]
v=w.a-x.a
x=w.b-x.b
w=g.w
k=w[u]+w[l]+g.a.x
j=Math.sqrt(v*v+x*x)
if(j>=k)continue
i=j<0.01?C.l_:new A.x(v/j,x/j)
x=(k-j)*0.5
w=i.a*x
x=i.b*x
v=g.f
t=v[u]
v[u]=new A.x(t.a-w,t.b-x)
t=v[l]
v[l]=new A.x(t.a+w,t.b+x)
t=g.r
v=t[u]
w*=f
x*=f
t[u]=new A.x(v.a-w,v.b-x)
v=t[l]
t[l]=new A.x(v.a+w,v.b+x)}w=g.w[u]
v=g.y
t=v.a
h=Math.min(w,Math.min(Math.abs(t),Math.abs(v.b))/2)
x[u]=new A.x(C.k.K(x[u].a,h,Math.max(h,t-h)),C.k.K(g.f[u].b,h,Math.max(h,g.y.b-h)))}},
m(){var x=this.d
x===$&&A.e()
x.m()
x=this.e
x.a4$=$.aA()
x.X$=0
this.bbo()},
A(d){var x=A.aw(d).ax,w=this.a
return new A.aa(null,w.f,A.d9(new B.dL_(this,x.k2,x)),null)}}
B.a25.prototype={
A(d){var x=this,w=null,v=A.SM(x.c.b)===C.dq?C.f:F.Zn,u=x.d,t=u?1:0
return A.b5(w,!0,w,A.cd(C.bs,A.fq(new B.c5W(x,v),w,C.ax,E.il(d,C.eJ),w,w,new A.aM(w,t,y.t),y.i),C.E,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,x.w,w,w,w,w,w,w,w,w,w,w,w,!1,C.at),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,w,C.S,w)}}
B.aRr.prototype={
aj(d,e){var x,w=e.f1(C.G),v=e.gdu()/2,u=this.b
if(u<1){$.as()
x=A.aE()
x.r=this.c.gB(0)
d.aX(w,v,x)}if(u>0){$.as()
x=A.aE()
x.r=this.d.gB(0)
d.aX(w,v*u,x)}},
bm(d){return d.b!==this.b||!d.c.u(0,this.c)||!d.d.u(0,this.d)}}
B.au9.prototype={
aU(){var x=this
x.ba()
x.dT()
x.b3$.ar(0,x.gdU())},
ah(){var x,w,v,u,t=this
t.b4()
x=t.c
x.toString
t.bS$=G.fo(x)
x=t.c
x.toString
w=H.fv(x)
if(t.b5$&&!w)for(x=t.b3$,x=A.cc(x,x.r,A.N(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b5$=w},
m(){var x=this,w=x.b1$
if(w!=null)w.U(0,x.gdH())
x.b1$=null
x.a_()}}
var z=a.updateTypes(["~(aP)"])
B.dL_.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this.a
o.bMY(new A.al(e.b,o.a.f))
x=A.a([],y.a)
for(w=A.h4(o.a.c,0,y.u),v=J.af(w.a),w=w.b,u=new A.fR(v,w),t=this.b,s=this.c.k3;u.t();){r={}
q=u.c
q=q>=0?new A.W(w+q,v.gC(v)):A.ay(A.d7())
r.a=null
p=q.a
r.a=p
x.push(new B.a25(q.b,o.a.d.k(0,p),t,s,o.a.z,new B.dKY(r,o),null))}return A.cU(o.e,new B.dKZ(o,x),null,null)},
$S:150}
B.dKY.prototype={
$0(){return this.b.a.cdK(this.a.a)},
$S:0}
B.dKZ.prototype={
$2(d,e){var x,w,v,u,t,s,r=A.a([],y.p)
for(x=A.h4(this.b,0,y.X),w=J.af(x.a),x=x.b,v=new A.fR(w,x),u=this.a;v.t();){t=v.c
t=t>=0?new A.W(x+t,w.gC(w)):A.ay(A.d7())
s=t.a
r.push(A.bEF(t.b,null,A.fx(u.f[s],Math.max(4,u.w[s]))))}return new A.aL(C.Q,null,C.X,C.h,r,null)},
$S:54}
B.c5W.prototype={
$3(d,e,f){var x=null,w=this.a,v=w.c
return A.cH(new A.B(D.b9C,A.aQ(new A.cN(C.aU,C.v,C.h,A.d(v.a,x,x,x,x,x,A.ae(x,x,A.aI(w.f,this.b,e),x,x,x,x,x,x,x,x,15,x,x,C.V,x,1.1,!0,x,x,x,x,x,x,x,x).c2(w.r),C.I,x,x),x),x,x,x),x),x,x,new B.aRr(e,w.e,v.b,x),C.aA)},
$S:83};(function aliases(){var x=B.au9.prototype
x.bbo=x.m})();(function installTearOffs(){var x=a._instance_1u
x(B.arg.prototype,"gbWG","bWH",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.S,[B.a0T,B.ah5])
w(A.T,[B.axE,B.a25])
v(B.ah6,A.R)
v(B.au9,A.Z)
v(B.arg,B.au9)
w(A.cj,[B.dL_,B.dKZ])
v(B.dKY,A.c3)
v(B.c5W,A.bA)
v(B.aRr,A.by)
x(B.au9,I.f6)})()
A.bk(b.typeUniverse,JSON.parse('{"axE":{"T":[],"h":[]},"ah6":{"R":[],"h":[]},"a25":{"T":[],"h":[]},"arg":{"Z":["ah6"]},"aRr":{"by":[],"aR":[]}}'))
var y=(function rtii(){var x=A.D
return{g:x("o<x>"),q:x("o<ah5>"),p:x("o<h>"),a:x("o<a25>"),n:x("o<O>"),H:x("x"),u:x("ah5"),t:x("aM<O>"),X:x("a25"),y:x("hx"),i:x("O")}})();(function constants(){D.b9C=new A.P(9,9,9,9)})()};
(a=>{a["CeYdr2IdZkXWn4CJfTg6hs8FgJY="]=a.current})($__dart_deferred_initializers__);