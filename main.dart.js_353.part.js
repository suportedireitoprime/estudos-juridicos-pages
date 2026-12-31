((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,A,B={
eTs(){var y=C.hE()
return new B.ahb(y,$.az())},
ahb:function ahb(d,e){var _=this
_.a=d
_.X$=0
_.a4$=e
_.bc$=_.bp$=0},
aFl:function aFl(d,e){this.a=d
this.b=e},
eMA(d){var y=new C.d8(new Float64Array(16))
if(y.kY(d)===0)throw C.y(C.hK(d,"other","Matrix cannot be inverted"))
return y},
R2:function R2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
C=c[0]
A=c[2]
B=a.updateHolder(c[111],B)
D=c[815]
B.ahb.prototype={
n7(d){var y=B.eMA(this.a),x=new C.dX(new Float64Array(3))
x.ey(d.a,d.b,0)
x=y.ld(x).a
return new C.q(x[0],x[1])}}
B.aFl.prototype={
P(){return"PanAxis."+this.b}}
B.R2.prototype={
q(d){var y=this
return"[0] "+y.a.q(0)+"\n[1] "+y.b.q(0)+"\n[2] "+y.c.q(0)+"\n[3] "+y.d.q(0)+"\n"},
u(d,e){var y=this
if(e==null)return!1
return e instanceof B.R2&&y.d.u(0,e.d)&&y.c.u(0,e.c)&&y.b.u(0,e.b)&&y.a.u(0,e.a)},
gG(d){var y=this
return C.aU(y.a,y.b,y.c,y.d,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a)}}
var z=a.updateTypes([]);(function inheritance(){var y=a.inherit
y(B.ahb,C.dy)
y(B.aFl,C.eR)
y(B.R2,C.T)})()
C.bm(b.typeUniverse,JSON.parse('{"ahb":{"dy":["d8"],"aQ":[]}}'));(function constants(){D.a23=new C.P(8,6,8,6)
D.doK=new B.aFl(0,"horizontal")
D.doL=new B.aFl(3,"free")})()};
(a=>{a["4e12FeTMF0igdhZIbBQHTNTGF0Q="]=a.current})($__dart_deferred_initializers__);