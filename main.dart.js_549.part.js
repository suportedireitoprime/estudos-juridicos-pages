((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
iR(d){var x=d==null?null:C.b.p(J.a_(d))
return x==null?"":x},
b5Y(d){if(typeof d=="number")return C.k.ab(d)
return B.ba(A.iR(d),null)},
eRQ(d){var x=J.Q(d),w=A.iR(x.h(d,"tema")),v=A.b5Y(x.h(d,"ordem_tema"))
x=A.b5Y(x.h(d,"total"))
return new A.lb(w,v,x==null?0:x)},
eOy(d){return A.emx(d)},
emx(d){var x,w=new A.bJS(),v=J.Q(d),u=A.iR(v.h(d,"id")),t=A.iR(v.h(d,"area")),s=A.iR(v.h(d,"tema")),r=w.$1(v.h(d,"subtema")),q=A.b5Y(v.h(d,"ordem_subtema")),p=w.$1(v.h(d,"markdown")),o=w.$1(v.h(d,"exemplos")),n=w.$1(v.h(d,"termos")),m=v.h(d,"audio_url")
m=w.$1(m==null?v.h(d,"audioUrl"):m)
x=v.h(d,"imageUrl")
return new A.hU(u,t,s,r,q,p,o,n,m,w.$1(x==null?v.h(d,"image_url"):x))},
f2H(d){var x,w,v,u,t,s,r,q,p=B.J(y.N,y.E)
for(x=J.af(d);x.t();){w=x.gC(x)
v=J.Q(w)
u=v.h(w,"tema")
t=u==null?null:C.b.p(J.a_(u))
if(t==null)t=""
if(t.length===0)continue
s=p.h(0,t)
u=s==null
r=u?null:s.b
w=r==null?A.b5Y(v.h(w,"ordem_tema")):r
v=u?null:s.c
p.n(0,t,new A.lb(t,w,(v==null?0:v)+1))}x=p.$ti.i("bp<2>")
q=B.I(new B.bp(p,x),x.i("M.E"))
C.c.bg(q,new A.dVc())
return q},
f9p(d){var x=B.I(d,y.A)
C.c.bg(x,new A.e2F())
return x},
b6o(d,e){var x=0,w=B.m(y.p),v,u,t,s,r,q,p,o,n,m,l
var $async$b6o=B.i(function(f,g){if(f===1)return B.j(g,w)
for(;;)switch(x){case 0:n=B.a([],y.t)
u=y.j,t=y.P,s=0
case 3:r={}
q=$.b3().b
q===$&&B.e()
r.a=q.a1("resumos_juridicos").av(0,d)
e.ar(0,new A.dUe(r))
p=s+1000
r=r.a.cO(s,p-1).aB(0,C.ds)
m=J
l=u
x=6
return B.b(r,$async$b6o)
case 6:o=m.dA(l.a(g),t)
C.c.v(n,o)
if(o.gD(o)<1000){x=5
break}case 4:s=p
x=3
break
case 5:v=n
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$b6o,w)},
avf(d){return A.f4k(d)},
f4k(d){var x=0,w=B.m(y.b),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$avf=B.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
q=$.b3().b
q===$&&B.e()
p=y.z
x=7
return B.b(q.h0("get_resumos_temas_counts",B.a7(["p_area",d],y.N,p),p).aB(0,C.bd),$async$avf)
case 7:s=f
p=J.dA(y.j.a(s),y.P)
p=new B.ab(p,A.exL(),B.N(p).i("ab<b7.E,lb>")).bI(0,new A.dYe())
o=B.I(p,p.$ti.i("M.E"))
r=o
if(J.am(r)!==0){v=r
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
return B.b(A.b6o("tema, ordem_tema",B.a7(["area",d],y.N,y.K)),$async$avf)
case 8:v=l.f2H(f)
x=1
break
case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$avf,w)},
b74(d,e){return A.f4j(d,e)},
f4j(d,e){var x=0,w=B.m(y.Z),v,u,t
var $async$b74=B.i(function(f,g){if(f===1)return B.j(g,w)
for(;;)switch(x){case 0:t=J
x=3
return B.b(B.h9(new A.dYc(d,e),null,400),$async$b74)
case 3:u=t.dA(g,y.P)
u=new B.ab(u,A.eel(),B.N(u).i("ab<b7.E,hU>")).bI(0,new A.dYd())
u=B.I(u,u.$ti.i("M.E"))
v=A.f9p(u)
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$b74,w)},
lb:function lb(d,e,f){this.a=d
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
bJS:function bJS(){},
dVc:function dVc(){},
e2F:function e2F(){},
dUe:function dUe(d){this.a=d},
dYe:function dYe(){},
dYc:function dYc(d,e){this.a=d
this.b=e},
dYd:function dYd(){},
dF(d){var x,w,v,u=d.toLowerCase()
for(x=0;x<27;++x){w="\xe0\xe1\xe2\xe3\xe4\xe5\xe8\xe9\xea\xeb\xec\xed\xee\xef\xf2\xf3\xf4\xf5\xf6\xf9\xfa\xfb\xfc\xe7\xf1\xfd\xff"[x]
v="aaaaaaeeeeiiiiooooouuuucnyy"[x]
u=B.a4(u,w,v)}w=B.V("[^a-z0-9]+",!0,!1,!1,!1)
return C.b.p(B.a4(u,w," "))},
vT(d){var x,w,v,u=C.m.q(Math.abs(d)),t=B.a([],y.s)
for(x=u.length;x>0;x=w){w=x-3
C.c.ew(t,0,C.b.Z(u,w<0?0:w,x))}v=d<0?"-":""
return v+C.c.a5(t,".")},
b6z(d,e){var x,w,v=A.dF(e)
for(x=J.af(d);x.t();){w=x.gC(x)
if(A.dF(w.a)===v)return w}return null}},D,E
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[155],A)
D=c[925]
E=c[928]
A.lb.prototype={
aJ(){return B.a7(["tema",this.a,"ordem_tema",this.b,"total",this.c],y.N,y.z)}}
A.hU.prototype={
gaq(){var x=this.d
return x==null||x.length===0?this.c:x},
aJ(){var x=this
return B.a7(["id",x.a,"area",x.b,"tema",x.c,"subtema",x.d,"ordem_subtema",x.e,"markdown",x.f,"exemplos",x.r,"termos",x.w,"audio_url",x.x,"imageUrl",x.y],y.N,y.z)}}
var z=a.updateTypes(["p(lb,lb)","p(hU,hU)","C(lb)","C(hU)","c(S?)","lb(U<c,@>)","hU(U<c,@>)"])
A.bJS.prototype={
$1(d){return A.iR(d).length===0?null:A.iR(d)},
$S:229}
A.dVc.prototype={
$2(d,e){var x=d.b,w=x!=null
if(w&&e.b!=null){w=e.b
w.toString
return C.m.ac(x,w)}if(w)return-1
if(e.b!=null)return 1
return C.b.ac(d.a,e.a)},
$S:z+0}
A.e2F.prototype={
$2(d,e){var x=d.e,w=e.e,v=x==null,u=!v
if(u&&w!=null&&x!==w)return C.m.ac(x,w)
if(u&&w==null)return-1
if(v&&w!=null)return 1
return C.b.ac(d.gaq(),e.gaq())},
$S:z+1}
A.dUe.prototype={
$2(d,e){var x=this.a
return x.a=x.a.a8(d,e)},
$S:151}
A.dYe.prototype={
$1(d){return d.a.length!==0&&d.c>0},
$S:z+2}
A.dYc.prototype={
$2(d,e){var x=$.b3().b
x===$&&B.e()
return x.a1("resumos_juridicos").av(0,"id, area, tema, subtema, ordem_subtema").a8("area",this.a).a8("tema",this.b).uK(0,"ordem_subtema",!0,!1).bi(0,"subtema",!0).bi(0,"id",!0).cO(d,e).aB(0,C.ds)},
$S:104}
A.dYd.prototype={
$1(d){return d.a.length!==0},
$S:z+3};(function installTearOffs(){var x=a._static_1
x(A,"faU","iR",4)
x(A,"exL","eRQ",5)
x(A,"eel","eOy",6)})();(function inheritance(){var x=a.inheritMany
x(B.S,[A.lb,A.hU])
x(B.bA,[A.bJS,A.dYe,A.dYd])
x(B.cj,[A.dVc,A.e2F,A.dUe,A.dYc])})()
var y=(function rtii(){var x=B.D
return{t:x("o<U<c,@>>"),s:x("o<c>"),p:x("L<U<c,@>>"),Z:x("L<hU>"),b:x("L<lb>"),j:x("L<@>"),P:x("U<c,@>"),K:x("S"),A:x("hU"),N:x("c"),E:x("lb"),z:x("@")}})();(function constants(){var x=a.makeConstList
D.a_X=new B.F(0.4,0.06274509803921569,0.7254901960784313,0.5058823529411764,C.p)
D.Xm=new B.br(C.A,C.A,E.oB,C.A)
D.KP=new B.t(C.y,null,D.Xm,null,null,null,C.l)
D.MZ=new B.P(0,0,0,9)
D.Ny=new B.P(24,64,24,64)
D.aMh=new B.bv(0,C.am,C.kt,C.fB,16)
D.a9C=x([D.aMh],B.D("o<bv>"))
D.etL=new B.H("N\xe3o foi poss\xedvel exportar o PDF agora.",null,null,null,null,null,null,null,null,null,null)
D.Ao=new B.ew(D.etL,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)})()};
(a=>{a["/0hj62E1welJPxs7e3r2gFdsbAs="]=a.current})($__dart_deferred_initializers__);