((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,A={
eZt(d){var x
switch(d.a){case 0:x=D.ddz
break
case 1:x=D.ddA
break
case 2:x=D.ddB
break
case 3:x=D.ddC
break
case 4:x=D.ddD
break
case 5:x=D.ddE
break
case 6:x=D.ddF
break
case 7:x=D.ddG
break
default:x=null}return x},
aBI:function aBI(d,e){this.a=d
this.b=e},
aac:function aac(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
eqc(d,e){var x
if(d.length!==e.length)return!1
for(x=0;x<d.length;++x)if(!J.E(d[x],e[x]))return!1
return!0},
BN:function BN(d,e){this.a=d
this.b=e},
byP:function byP(d){this.a=d},
aJ0:function aJ0(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bPR:function bPR(d){this.a=d},
xm:function xm(d,e,f){this.a=d
this.b=e
this.c=f},
aVk:function aVk(d,e){this.a=d
this.b=e},
b_t:function b_t(d,e){this.b=d
this.a=e},
b_s:function b_s(d,e){this.b=d
this.a=e}},D,G,E
J=c[1]
B=c[0]
C=c[2]
F=c[314]
A=a.updateHolder(c[105],A)
D=c[638]
G=c[662]
E=c[469]
A.aBI.prototype={
P(){return"FormaGeometricaMotion."+this.b}}
A.aac.prototype={
A(d){return new A.aJ0(A.eZt(this.c),this.d,this.e,0,E.dh,G.wk,null,null)},
gdz(){return E.dh}}
A.BN.prototype={
P(){return"MorphShape."+this.b},
cfP(d){var x,w=new A.byP(d),v=d+1.5707963267948966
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
for(x=v.c,w=0;w<180;++w)u.push(x.cfP(w/180*3.141592653589793*2-1.5707963267948966))
return B.fq(new A.bPR(v),v.x,v.w,F.il(d,v.r),null,null,new A.aVk(null,new A.xm(u,v.e,v.f)),y.j)}}
A.xm.prototype={
aY2(d,e){var x,w,v,u,t,s,r=e.f1(C.G),q=e.gdu()/2,p=this.a,o=p.length,n=new B.bs($.as().r,C.a7,null,null,B.a([],y.a)),m=B.a([],y.o)
for(x=this.c*3.141592653589793*2,w=r.a,v=r.b,u=0;u<o;++u){t=u/o*3.141592653589793*2-1.5707963267948966+x
s=q*p[u]
m.push(new B.x(w+s*Math.cos(t),v+s*Math.sin(t)))}p=B.I(m,y.b)
n.I(new B.W_(p,!0))
return n},
u(d,e){if(e==null)return!1
return e instanceof A.xm&&e.c===this.c&&A.eqc(e.a,this.a)&&A.eqc(e.b,this.b)},
gG(d){return B.aU(this.c,B.e7(this.a),B.e7(this.b),C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.aVk.prototype={
iy(d){var x,w,v,u,t=this,s=B.a([],y.h)
for(x=0;w=t.a.a,x<w.length;++x){w=w[x]
s.push(w+(t.b.a[x]-w)*d)}w=B.a([],y.c)
for(x=0;v=t.b,u=v.b,x<u.length;++x){v=t.a.b
u=B.aI(v[C.m.a3(x,v.length)],u[x],C.k.K(d,0,1))
u.toString
w.push(u)}u=t.a.c
return new A.xm(s,w,u+(v.c-u)*d)}}
A.b_t.prototype={
aj(d,e){var x,w=this.b,v=w.aY2(0,e)
$.as()
x=B.aE()
x.sdR(new B.aZ(C.aJ,C.b2,C.P,w.b,null,null).dX(0,new B.ac(0,0,0+e.a,0+e.b)))
return d.b7(v,x)},
bm(d){return!d.b.u(0,this.b)}}
A.b_s.prototype={
oX(d){return this.b.aY2(0,d)},
qo(d){return!d.b.u(0,this.b)}}
var z=a.updateTypes(["lS(A,xm,h?)"])
A.byP.prototype={
$2(d,e){var x=6.283185307179586/d,w=C.k.a3(this.a+1.5707963267948966,x)
return Math.cos(3.141592653589793/d)/Math.cos(w-x/2)*(1-e)+e*0.82},
$S:1631}
A.bPR.prototype={
$3(d,e,f){var x=null,w=f==null?x:B.B_(B.aQ(f,x,x,x),C.a1,new A.b_s(e,x))
return B.cH(B.tO(w,this.a.d),x,x,new A.b_t(e,x),C.aA)},
$S:z+0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.eR,[A.aBI,A.BN])
x(B.T,[A.aac,A.aJ0])
w(A.byP,B.cj)
w(A.bPR,B.bA)
w(A.xm,B.S)
w(A.aVk,B.aM)
w(A.b_t,B.by)
w(A.b_s,B.ye)})()
B.bk(b.typeUniverse,JSON.parse('{"aac":{"T":[],"h":[]},"aJ0":{"T":[],"h":[]},"aVk":{"aM":["xm"],"bt":["xm"],"bt.T":"xm","aM.T":"xm"},"b_t":{"by":[],"aR":[]},"b_s":{"aR":[]}}'))
var y={c:B.D("o<F>"),o:B.D("o<x>"),a:B.D("o<dI>"),h:B.D("o<O>"),b:B.D("x"),j:B.D("xm")};(function constants(){D.bdv=new A.aBI(1,"quadradoArredondado")
D.ddz=new A.BN(0,"circle")
D.ddA=new A.BN(1,"squircle")
D.ddB=new A.BN(2,"flower")
D.ddC=new A.BN(3,"star")
D.ddD=new A.BN(4,"triangle")
D.ddE=new A.BN(5,"clover")
D.ddF=new A.BN(6,"hexagon")
D.ddG=new A.BN(7,"burst")
D.bdw=new A.aBI(2,"flor")})()};
(a=>{a["8Fc2gZLPq/K7SBkOq344cLoMY2k="]=a.current})($__dart_deferred_initializers__);