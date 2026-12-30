((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,A,B={
eQi(){var y=C.hD()
return new B.agZ(y,$.aB())},
agZ:function agZ(d,e){var _=this
_.a=d
_.Y$=0
_.a4$=e
_.bc$=_.bn$=0},
aEW:function aEW(d,e){this.a=d
this.b=e},
eJq(d){var y=new C.d7(new Float64Array(16))
if(y.kY(d)===0)throw C.y(C.hK(d,"other","Matrix cannot be inverted"))
return y},
R1:function R1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
C=c[0]
A=c[2]
B=a.updateHolder(c[108],B)
D=c[815]
B.agZ.prototype={
n6(d){var y=B.eJq(this.a),x=new C.dT(new Float64Array(3))
x.ey(d.a,d.b,0)
x=y.ld(x).a
return new C.x(x[0],x[1])}}
B.aEW.prototype={
P(){return"PanAxis."+this.b}}
B.R1.prototype={
q(d){var y=this
return"[0] "+y.a.q(0)+"\n[1] "+y.b.q(0)+"\n[2] "+y.c.q(0)+"\n[3] "+y.d.q(0)+"\n"},
u(d,e){var y=this
if(e==null)return!1
return e instanceof B.R1&&y.d.u(0,e.d)&&y.c.u(0,e.c)&&y.b.u(0,e.b)&&y.a.u(0,e.a)},
gG(d){var y=this
return C.aU(y.a,y.b,y.c,y.d,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a)}}
var z=a.updateTypes([]);(function inheritance(){var y=a.inherit
y(B.agZ,C.dP)
y(B.aEW,C.eR)
y(B.R1,C.T)})()
C.bl(b.typeUniverse,JSON.parse('{"agZ":{"dP":["d7"],"aP":[]}}'));(function constants(){D.a1Y=new C.P(8,6,8,6)
D.dmX=new B.aEW(0,"horizontal")
D.dmY=new B.aEW(3,"free")})()};
(a=>{a["fXVMG2KQ5EVGKVVavxffCKHVDQo="]=a.current})($__dart_deferred_initializers__);