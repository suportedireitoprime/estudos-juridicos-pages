((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,A={
eXd(d){var x
switch(d.a){case 0:x=D.ddp
break
case 1:x=D.ddq
break
case 2:x=D.ddr
break
case 3:x=D.dds
break
case 4:x=D.ddt
break
case 5:x=D.ddu
break
case 6:x=D.ddv
break
case 7:x=D.ddw
break
default:x=null}return x},
aBh:function aBh(d,e){this.a=d
this.b=e},
a9W:function a9W(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
eoq(d,e){var x
if(d.length!==e.length)return!1
for(x=0;x<d.length;++x)if(!J.D(d[x],e[x]))return!1
return!0},
BG:function BG(d,e){this.a=d
this.b=e},
byv:function byv(d){this.a=d},
aIB:function aIB(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bPt:function bPt(d){this.a=d},
xf:function xf(d,e,f){this.a=d
this.b=e
this.c=f},
aUU:function aUU(d,e){this.a=d
this.b=e},
b__:function b__(d,e){this.b=d
this.a=e},
aZZ:function aZZ(d,e){this.b=d
this.a=e}},D,G,E
J=c[1]
B=c[0]
C=c[2]
F=c[305]
A=a.updateHolder(c[102],A)
D=c[629]
G=c[654]
E=c[460]
A.aBh.prototype={
P(){return"FormaGeometricaMotion."+this.b}}
A.a9W.prototype={
A(d){return new A.aIB(A.eXd(this.c),this.d,this.e,0,E.dh,G.wm,null,null)},
gdz(){return E.dh}}
A.BG.prototype={
P(){return"MorphShape."+this.b},
cf5(d){var x,w=new A.byv(d),v=d+1.5707963267948966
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
A.aIB.prototype={
A(d){var x,w,v=this,u=B.a([],y.h)
for(x=v.c,w=0;w<180;++w)u.push(x.cf5(w/180*3.141592653589793*2-1.5707963267948966))
return B.fp(new A.bPt(v),v.x,v.w,F.ij(d,v.r),null,null,new A.aUU(null,new A.xf(u,v.e,v.f)),y.j)}}
A.xf.prototype={
aXG(d,e){var x,w,v,u,t,s,r=e.f_(C.G),q=e.gdu()/2,p=this.a,o=p.length,n=new B.bo($.as().r,C.a8,null,null,B.a([],y.a)),m=B.a([],y.o)
for(x=this.c*3.141592653589793*2,w=r.a,v=r.b,u=0;u<o;++u){t=u/o*3.141592653589793*2-1.5707963267948966+x
s=q*p[u]
m.push(new B.x(w+s*Math.cos(t),v+s*Math.sin(t)))}p=B.I(m,y.b)
n.I(new B.VX(p,!0))
return n},
u(d,e){if(e==null)return!1
return e instanceof A.xf&&e.c===this.c&&A.eoq(e.a,this.a)&&A.eoq(e.b,this.b)},
gG(d){return B.aU(this.c,B.e4(this.a),B.e4(this.b),C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.aUU.prototype={
ix(d){var x,w,v,u,t=this,s=B.a([],y.h)
for(x=0;w=t.a.a,x<w.length;++x){w=w[x]
s.push(w+(t.b.a[x]-w)*d)}w=B.a([],y.c)
for(x=0;v=t.b,u=v.b,x<u.length;++x){v=t.a.b
u=B.aH(v[C.m.a3(x,v.length)],u[x],C.k.K(d,0,1))
u.toString
w.push(u)}u=t.a.c
return new A.xf(s,w,u+(v.c-u)*d)}}
A.b__.prototype={
aj(d,e){var x,w=this.b,v=w.aXG(0,e)
$.as()
x=B.aD()
x.sdP(new B.aY(C.aI,C.b2,C.O,w.b,null,null).dU(0,new B.ac(0,0,0+e.a,0+e.b)))
return d.b6(v,x)},
bl(d){return!d.b.u(0,this.b)}}
A.aZZ.prototype={
oX(d){return this.b.aXG(0,d)},
qm(d){return!d.b.u(0,this.b)}}
var z=a.updateTypes(["lS(A,xf,h?)"])
A.byv.prototype={
$2(d,e){var x=6.283185307179586/d,w=C.k.a3(this.a+1.5707963267948966,x)
return Math.cos(3.141592653589793/d)/Math.cos(w-x/2)*(1-e)+e*0.82},
$S:1615}
A.bPt.prototype={
$3(d,e,f){var x=null,w=f==null?x:B.AT(B.aR(f,x,x,x),C.a1,new A.aZZ(e,x))
return B.cF(B.tH(w,this.a.d),x,x,new A.b__(e,x),C.aA)},
$S:z+0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.eR,[A.aBh,A.BG])
x(B.S,[A.a9W,A.aIB])
w(A.byv,B.cn)
w(A.bPt,B.bA)
w(A.xf,B.T)
w(A.aUU,B.aM)
w(A.b__,B.bx)
w(A.aZZ,B.y3)})()
B.bl(b.typeUniverse,JSON.parse('{"a9W":{"S":[],"h":[]},"aIB":{"S":[],"h":[]},"aUU":{"aM":["xf"],"bq":["xf"],"bq.T":"xf","aM.T":"xf"},"b__":{"bx":[],"aP":[]},"aZZ":{"aP":[]}}'))
var y={c:B.G("o<E>"),o:B.G("o<x>"),a:B.G("o<dG>"),h:B.G("o<O>"),b:B.G("x"),j:B.G("xf")};(function constants(){D.bdp=new A.aBh(1,"quadradoArredondado")
D.ddp=new A.BG(0,"circle")
D.ddq=new A.BG(1,"squircle")
D.ddr=new A.BG(2,"flower")
D.dds=new A.BG(3,"star")
D.ddt=new A.BG(4,"triangle")
D.ddu=new A.BG(5,"clover")
D.ddv=new A.BG(6,"hexagon")
D.ddw=new A.BG(7,"burst")
D.bdq=new A.aBh(2,"flor")})()};
(a=>{a["rss08hhxx/4RzTC5xjxxYmMF7b4="]=a.current})($__dart_deferred_initializers__);