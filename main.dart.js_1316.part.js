((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,A={
f_t(d){var x
switch(d.a){case 0:x=D.ddH
break
case 1:x=D.ddI
break
case 2:x=D.ddJ
break
case 3:x=D.ddK
break
case 4:x=D.ddL
break
case 5:x=D.ddM
break
case 6:x=D.ddN
break
case 7:x=D.ddO
break
default:x=null}return x},
aBI:function aBI(d,e){this.a=d
this.b=e},
aa9:function aa9(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
er3(d,e){var x
if(d.length!==e.length)return!1
for(x=0;x<d.length;++x)if(!J.E(d[x],e[x]))return!1
return!0},
BO:function BO(d,e){this.a=d
this.b=e},
byU:function byU(d){this.a=d},
aJ0:function aJ0(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bPV:function bPV(d){this.a=d},
xr:function xr(d,e,f){this.a=d
this.b=e
this.c=f},
aVl:function aVl(d,e){this.a=d
this.b=e},
b_v:function b_v(d,e){this.b=d
this.a=e},
b_u:function b_u(d,e){this.b=d
this.a=e}},D,G,E
J=c[1]
B=c[0]
C=c[2]
F=c[312]
A=a.updateHolder(c[105],A)
D=c[632]
G=c[657]
E=c[467]
A.aBI.prototype={
P(){return"FormaGeometricaMotion."+this.b}}
A.aa9.prototype={
A(d){return new A.aJ0(A.f_t(this.c),this.d,this.e,0,E.di,G.wk,null,null)},
gdA(){return E.di}}
A.BO.prototype={
P(){return"MorphShape."+this.b},
cga(d){var x,w=new A.byU(d),v=d+1.5707963267948966
switch(this.a){case 0:x=0.86
break
case 1:x=0.8/Math.pow(Math.pow(Math.abs(Math.cos(d)),4.5)+Math.pow(Math.abs(Math.sin(d)),4.5),0.2222222222222222)
break
case 2:x=0.84+0.12*Math.cos(v*8)
break
case 3:x=0.72+0.22*Math.cos(v*5)+0.03*Math.cos(v*10)
break
case 4:x=w.$2(3,0.34)*1.06
break
case 5:x=0.8+0.17*Math.cos(v*4+3.141592653589793)
break
case 6:x=w.$2(6,0.2)
break
case 7:x=0.86+0.07*Math.cos(v*12)
break
default:x=null}return x}}
A.aJ0.prototype={
A(d){var x,w,v=this,u=B.a([],y.h)
for(x=v.c,w=0;w<180;++w)u.push(x.cga(w/180*3.141592653589793*2-1.5707963267948966))
return B.fp(new A.bPV(v),v.x,v.w,F.im(d,v.r),null,null,new A.aVl(null,new A.xr(u,v.e,v.f)),y.j)}}
A.xr.prototype={
aYg(d,e){var x,w,v,u,t,s,r=e.f0(C.G),q=e.gdv()/2,p=this.a,o=p.length,n=new B.bj($.as().r,C.a7,null,null,B.a([],y.a)),m=B.a([],y.o)
for(x=this.c*3.141592653589793*2,w=r.a,v=r.b,u=0;u<o;++u){t=u/o*3.141592653589793*2-1.5707963267948966+x
s=q*p[u]
m.push(new B.q(w+s*Math.cos(t),v+s*Math.sin(t)))}p=B.I(m,y.b)
n.I(new B.W2(p,!0))
return n},
u(d,e){if(e==null)return!1
return e instanceof A.xr&&e.c===this.c&&A.er3(e.a,this.a)&&A.er3(e.b,this.b)},
gG(d){return B.aU(this.c,B.e7(this.a),B.e7(this.b),C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.aVl.prototype={
iz(d){var x,w,v,u,t=this,s=B.a([],y.h)
for(x=0;w=t.a.a,x<w.length;++x){w=w[x]
s.push(w+(t.b.a[x]-w)*d)}w=B.a([],y.c)
for(x=0;v=t.b,u=v.b,x<u.length;++x){v=t.a.b
u=B.aI(v[C.m.a3(x,v.length)],u[x],C.k.K(d,0,1))
u.toString
w.push(u)}u=t.a.c
return new A.xr(s,w,u+(v.c-u)*d)}}
A.b_v.prototype={
ah(d,e){var x,w=this.b,v=w.aYg(0,e)
$.as()
x=B.aD()
x.sdR(new B.b1(C.aN,C.b5,C.P,w.b,null,null).dX(0,new B.ac(0,0,0+e.a,0+e.b)))
return d.b0(v,x)},
bl(d){return!d.b.u(0,this.b)}}
A.b_u.prototype={
oW(d){return this.b.aYg(0,d)},
ql(d){return!d.b.u(0,this.b)}}
var z=a.updateTypes(["lS(A,xr,h?)"])
A.byU.prototype={
$2(d,e){var x=6.283185307179586/d,w=C.k.a3(this.a+1.5707963267948966,x)
return Math.cos(3.141592653589793/d)/Math.cos(w-x/2)*(1-e)+e*0.82},
$S:1645}
A.bPV.prototype={
$3(d,e,f){var x=null,w=f==null?x:B.B_(B.aO(f,x,x,x),C.a1,new A.b_u(e,x))
return B.cD(B.tQ(w,this.a.d),x,x,new A.b_v(e,x),C.ay)},
$S:z+0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.eR,[A.aBI,A.BO])
x(B.U,[A.aa9,A.aJ0])
w(A.byU,B.cn)
w(A.bPV,B.bD)
w(A.xr,B.T)
w(A.aVl,B.aN)
w(A.b_v,B.bx)
w(A.b_u,B.yh)})()
B.bm(b.typeUniverse,JSON.parse('{"aa9":{"U":[],"h":[]},"aJ0":{"U":[],"h":[]},"aVl":{"aN":["xr"],"br":["xr"],"br.T":"xr","aN.T":"xr"},"b_v":{"bx":[],"aQ":[]},"b_u":{"aQ":[]}}'))
var y={c:B.D("o<F>"),o:B.D("o<q>"),a:B.D("o<dJ>"),h:B.D("o<O>"),b:B.D("q"),j:B.D("xr")};(function constants(){D.bdI=new A.aBI(1,"quadradoArredondado")
D.ddH=new A.BO(0,"circle")
D.ddI=new A.BO(1,"squircle")
D.ddJ=new A.BO(2,"flower")
D.ddK=new A.BO(3,"star")
D.ddL=new A.BO(4,"triangle")
D.ddM=new A.BO(5,"clover")
D.ddN=new A.BO(6,"hexagon")
D.ddO=new A.BO(7,"burst")
D.bdJ=new A.aBI(2,"flor")})()};
(a=>{a["siHpZV537BERc+K1BP6/TPqYd6s="]=a.current})($__dart_deferred_initializers__);