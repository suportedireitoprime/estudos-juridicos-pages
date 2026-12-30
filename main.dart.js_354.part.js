((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,A,B={
eSt(){var y=C.hD()
return new B.ahe(y,$.aA())},
ahe:function ahe(d,e){var _=this
_.a=d
_.X$=0
_.a4$=e
_.bc$=_.bp$=0},
aFl:function aFl(d,e){this.a=d
this.b=e},
eLB(d){var y=new C.d8(new Float64Array(16))
if(y.kZ(d)===0)throw C.y(C.hK(d,"other","Matrix cannot be inverted"))
return y},
R3:function R3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
C=c[0]
A=c[2]
B=a.updateHolder(c[111],B)
D=c[823]
B.ahe.prototype={
n8(d){var y=B.eLB(this.a),x=new C.dU(new Float64Array(3))
x.ey(d.a,d.b,0)
x=y.le(x).a
return new C.x(x[0],x[1])}}
B.aFl.prototype={
P(){return"PanAxis."+this.b}}
B.R3.prototype={
q(d){var y=this
return"[0] "+y.a.q(0)+"\n[1] "+y.b.q(0)+"\n[2] "+y.c.q(0)+"\n[3] "+y.d.q(0)+"\n"},
u(d,e){var y=this
if(e==null)return!1
return e instanceof B.R3&&y.d.u(0,e.d)&&y.c.u(0,e.c)&&y.b.u(0,e.b)&&y.a.u(0,e.a)},
gG(d){var y=this
return C.aU(y.a,y.b,y.c,y.d,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a)}}
var z=a.updateTypes([]);(function inheritance(){var y=a.inherit
y(B.ahe,C.dz)
y(B.aFl,C.eR)
y(B.R3,C.S)})()
C.bk(b.typeUniverse,JSON.parse('{"ahe":{"dz":["d8"],"aR":[]}}'));(function constants(){D.a2_=new C.P(8,6,8,6)
D.dn2=new B.aFl(0,"horizontal")
D.dn3=new B.aFl(3,"free")})()};
(a=>{a["XcHfWeshfWxrV6W3Kv37OduisUk="]=a.current})($__dart_deferred_initializers__);