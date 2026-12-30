((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
iP(d){var x=d==null?null:C.b.p(J.a_(d))
return x==null?"":x},
b5r(d){if(typeof d=="number")return C.k.aa(d)
return B.b8(A.iP(d),null)},
ePF(d){var x=J.R(d),w=A.iP(x.h(d,"tema")),v=A.b5r(x.h(d,"ordem_tema"))
x=A.b5r(x.h(d,"total"))
return new A.l8(w,v,x==null?0:x)},
eMo(d){return A.ekN(d)},
ekN(d){var x,w=new A.bJy(),v=J.R(d),u=A.iP(v.h(d,"id")),t=A.iP(v.h(d,"area")),s=A.iP(v.h(d,"tema")),r=w.$1(v.h(d,"subtema")),q=A.b5r(v.h(d,"ordem_subtema")),p=w.$1(v.h(d,"markdown")),o=w.$1(v.h(d,"exemplos")),n=w.$1(v.h(d,"termos")),m=v.h(d,"audio_url")
m=w.$1(m==null?v.h(d,"audioUrl"):m)
x=v.h(d,"imageUrl")
return new A.hU(u,t,s,r,q,p,o,n,m,w.$1(x==null?v.h(d,"image_url"):x))},
f0r(d){var x,w,v,u,t,s,r,q,p=B.K(y.N,y.E)
for(x=J.ag(d);x.t();){w=x.gC(x)
v=J.R(w)
u=v.h(w,"tema")
t=u==null?null:C.b.p(J.a_(u))
if(t==null)t=""
if(t.length===0)continue
s=p.h(0,t)
u=s==null
r=u?null:s.b
w=r==null?A.b5r(v.h(w,"ordem_tema")):r
v=u?null:s.c
p.n(0,t,new A.l8(t,w,(v==null?0:v)+1))}x=p.$ti.i("bs<2>")
q=B.I(new B.bs(p,x),x.i("L.E"))
C.c.bg(q,new A.dTT())
return q},
f71(d){var x=B.I(d,y.A)
C.c.bg(x,new A.e15())
return x},
b5U(d,e){var x=0,w=B.m(y.p),v,u,t,s,r,q,p,o,n,m,l
var $async$b5U=B.i(function(f,g){if(f===1)return B.j(g,w)
for(;;)switch(x){case 0:n=B.a([],y.t)
u=y.j,t=y.P,s=0
case 3:r={}
q=$.b4().b
q===$&&B.e()
r.a=q.a1("resumos_juridicos").aB(0,d)
e.ar(0,new A.dSX(r))
p=s+1000
r=r.a.cO(s,p-1).aH(0,C.ds)
m=J
l=u
x=6
return B.b(r,$async$b5U)
case 6:o=m.dE(l.a(g),t)
C.c.v(n,o)
if(o.gD(o)<1000){x=5
break}case 4:s=p
x=3
break
case 5:v=n
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$b5U,w)},
auT(d){return A.f1Z(d)},
f1Z(d){var x=0,w=B.m(y.b),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$auT=B.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
q=$.b4().b
q===$&&B.e()
p=y.z
x=7
return B.b(q.h9("get_resumos_temas_counts",B.a6(["p_area",d],y.N,p),p).aH(0,C.bh),$async$auT)
case 7:s=f
p=J.dE(y.j.a(s),y.P)
p=new B.ab(p,A.evH(),B.M(p).i("ab<b7.E,l8>")).bI(0,new A.dWJ())
o=B.I(p,p.$ti.i("L.E"))
r=o
if(J.aq(r)!==0){v=r
x=1
break}u=2
x=6
break
case 4:u=3
m=t.pop()
x=6
break
case 3:x=2
break
case 6:l=A
x=8
return B.b(A.b5U("tema, ordem_tema",B.a6(["area",d],y.N,y.K)),$async$auT)
case 8:v=l.f0r(f)
x=1
break
case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$auT,w)},
b6I(d,e){return A.f1Y(d,e)},
f1Y(d,e){var x=0,w=B.m(y.Z),v,u,t
var $async$b6I=B.i(function(f,g){if(f===1)return B.j(g,w)
for(;;)switch(x){case 0:t=J
x=3
return B.b(B.fW(new A.dWH(d,e),null,400),$async$b6I)
case 3:u=t.dE(g,y.P)
u=new B.ab(u,A.ecG(),B.M(u).i("ab<b7.E,hU>")).bI(0,new A.dWI())
u=B.I(u,u.$ti.i("L.E"))
v=A.f71(u)
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$b6I,w)},
l8:function l8(d,e,f){this.a=d
this.b=e
this.c=f},
hU:function hU(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
bJy:function bJy(){},
dTT:function dTT(){},
e15:function e15(){},
dSX:function dSX(d){this.a=d},
dWJ:function dWJ(){},
dWH:function dWH(d,e){this.a=d
this.b=e},
dWI:function dWI(){},
dC(d){var x,w,v,u=d.toLowerCase()
for(x=0;x<27;++x){w="\xe0\xe1\xe2\xe3\xe4\xe5\xe8\xe9\xea\xeb\xec\xed\xee\xef\xf2\xf3\xf4\xf5\xf6\xf9\xfa\xfb\xfc\xe7\xf1\xfd\xff"[x]
v="aaaaaaeeeeiiiiooooouuuucnyy"[x]
u=B.a5(u,w,v)}w=B.V("[^a-z0-9]+",!0,!1,!1,!1)
return C.b.p(B.a5(u,w," "))},
vO(d){var x,w,v,u=C.m.q(Math.abs(d)),t=B.a([],y.s)
for(x=u.length;x>0;x=w){w=x-3
C.c.ev(t,0,C.b.Z(u,w<0?0:w,x))}v=d<0?"-":""
return v+C.c.a5(t,".")},
b66(d,e){var x,w,v=A.dC(e)
for(x=J.ag(d);x.t();){w=x.gC(x)
if(A.dC(w.a)===v)return w}return null}},D,E
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[152],A)
D=c[915]
E=c[918]
A.l8.prototype={
aJ(){return B.a6(["tema",this.a,"ordem_tema",this.b,"total",this.c],y.N,y.z)}}
A.hU.prototype={
gaq(){var x=this.d
return x==null||x.length===0?this.c:x},
aJ(){var x=this
return B.a6(["id",x.a,"area",x.b,"tema",x.c,"subtema",x.d,"ordem_subtema",x.e,"markdown",x.f,"exemplos",x.r,"termos",x.w,"audio_url",x.x,"imageUrl",x.y],y.N,y.z)}}
var z=a.updateTypes(["p(l8,l8)","p(hU,hU)","C(l8)","C(hU)","c(T?)","l8(U<c,@>)","hU(U<c,@>)"])
A.bJy.prototype={
$1(d){return A.iP(d).length===0?null:A.iP(d)},
$S:246}
A.dTT.prototype={
$2(d,e){var x=d.b,w=x!=null
if(w&&e.b!=null){w=e.b
w.toString
return C.m.ac(x,w)}if(w)return-1
if(e.b!=null)return 1
return C.b.ac(d.a,e.a)},
$S:z+0}
A.e15.prototype={
$2(d,e){var x=d.e,w=e.e,v=x==null,u=!v
if(u&&w!=null&&x!==w)return C.m.ac(x,w)
if(u&&w==null)return-1
if(v&&w!=null)return 1
return C.b.ac(d.gaq(),e.gaq())},
$S:z+1}
A.dSX.prototype={
$2(d,e){var x=this.a
return x.a=x.a.ab(d,e)},
$S:163}
A.dWJ.prototype={
$1(d){return d.a.length!==0&&d.c>0},
$S:z+2}
A.dWH.prototype={
$2(d,e){var x=$.b4().b
x===$&&B.e()
return x.a1("resumos_juridicos").aB(0,"id, area, tema, subtema, ordem_subtema, markdown, exemplos, termos").ab("area",this.a).ab("tema",this.b).uI(0,"ordem_subtema",!0,!1).bi(0,"subtema",!0).bi(0,"id",!0).cO(d,e).aH(0,C.ds)},
$S:110}
A.dWI.prototype={
$1(d){return d.a.length!==0},
$S:z+3};(function installTearOffs(){var x=a._static_1
x(A,"f8v","iP",4)
x(A,"evH","ePF",5)
x(A,"ecG","eMo",6)})();(function inheritance(){var x=a.inheritMany
x(B.T,[A.l8,A.hU])
x(B.bA,[A.bJy,A.dWJ,A.dWI])
x(B.cn,[A.dTT,A.e15,A.dSX,A.dWH])})()
var y=(function rtii(){var x=B.G
return{t:x("o<U<c,@>>"),s:x("o<c>"),p:x("N<U<c,@>>"),Z:x("N<hU>"),b:x("N<l8>"),j:x("N<@>"),P:x("U<c,@>"),K:x("T"),A:x("hU"),N:x("c"),E:x("l8"),z:x("@")}})();(function constants(){var x=a.makeConstList
D.a_U=new B.E(0.4,0.06274509803921569,0.7254901960784313,0.5058823529411764,C.p)
D.Xj=new B.br(C.A,C.A,E.oy,C.A)
D.KN=new B.r(C.y,null,D.Xj,null,null,null,C.l)
D.MY=new B.P(0,0,0,9)
D.Nw=new B.P(24,64,24,64)
D.aMa=new B.bu(0,C.am,C.kt,C.fB,16)
D.a9y=x([D.aMa],B.G("o<bu>"))
D.ety=new B.H("N\xe3o foi poss\xedvel exportar o PDF agora.",null,null,null,null,null,null,null,null,null,null)
D.Aj=new B.eu(D.ety,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)})()};
(a=>{a["ajJqu+KCaPOA76to6NcpYTBNviE="]=a.current})($__dart_deferred_initializers__);