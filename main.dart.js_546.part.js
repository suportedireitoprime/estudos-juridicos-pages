((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
iQ(d){var x=d==null?null:C.b.p(J.a0(d))
return x==null?"":x},
b60(d){if(typeof d=="number")return C.k.ab(d)
return B.be(A.iQ(d),null)},
eSP(d){var x=J.Q(d),w=A.iQ(x.h(d,"tema")),v=A.b60(x.h(d,"ordem_tema"))
x=A.b60(x.h(d,"total"))
return new A.lb(w,v,x==null?0:x)},
ePx(d){return A.eno(d)},
eno(d){var x,w=new A.bJT(),v=J.Q(d),u=A.iQ(v.h(d,"id")),t=A.iQ(v.h(d,"area")),s=A.iQ(v.h(d,"tema")),r=w.$1(v.h(d,"subtema")),q=A.b60(v.h(d,"ordem_subtema")),p=w.$1(v.h(d,"markdown")),o=w.$1(v.h(d,"exemplos")),n=w.$1(v.h(d,"termos")),m=v.h(d,"audio_url")
m=w.$1(m==null?v.h(d,"audioUrl"):m)
x=v.h(d,"imageUrl")
return new A.hT(u,t,s,r,q,p,o,n,m,w.$1(x==null?v.h(d,"image_url"):x))},
f3I(d){var x,w,v,u,t,s,r,q,p=B.J(y.N,y.E)
for(x=J.af(d);x.t();){w=x.gC(x)
v=J.Q(w)
u=v.h(w,"tema")
t=u==null?null:C.b.p(J.a0(u))
if(t==null)t=""
if(t.length===0)continue
s=p.h(0,t)
u=s==null
r=u?null:s.b
w=r==null?A.b60(v.h(w,"ordem_tema")):r
v=u?null:s.c
p.n(0,t,new A.lb(t,w,(v==null?0:v)+1))}x=p.$ti.i("bp<2>")
q=B.I(new B.bp(p,x),x.i("N.E"))
C.c.bi(q,new A.dW4())
return q},
far(d){var x=B.I(d,y.A)
C.c.bi(x,new A.e3v())
return x},
b6r(d,e){var x=0,w=B.m(y.p),v,u,t,s,r,q,p,o,n,m,l
var $async$b6r=B.i(function(f,g){if(f===1)return B.j(g,w)
for(;;)switch(x){case 0:n=B.a([],y.t)
u=y.j,t=y.P,s=0
case 3:r={}
q=$.b3().b
q===$&&B.e()
r.a=q.a1("resumos_juridicos").ar(0,d)
e.au(0,new A.dV6(r))
p=s+1000
r=r.a.cP(s,p-1).aw(0,C.dh)
m=J
l=u
x=6
return B.b(r,$async$b6r)
case 6:o=m.du(l.a(g),t)
C.c.v(n,o)
if(o.gD(o)<1000){x=5
break}case 4:s=p
x=3
break
case 5:v=n
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$b6r,w)},
avf(d){return A.f5l(d)},
f5l(d){var x=0,w=B.m(y.b),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$avf=B.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
q=$.b3().b
q===$&&B.e()
p=y.z
x=7
return B.b(q.fW("get_resumos_temas_counts",B.a7(["p_area",d],y.N,p),p).aw(0,C.bc),$async$avf)
case 7:s=f
p=J.du(y.j.a(s),y.P)
p=new B.ab(p,A.eyJ(),B.M(p).i("ab<b6.E,lb>")).bI(0,new A.dZ8())
o=B.I(p,p.$ti.i("N.E"))
r=o
if(J.al(r)!==0){v=r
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
return B.b(A.b6r("tema, ordem_tema",B.a7(["area",d],y.N,y.K)),$async$avf)
case 8:v=l.f3I(f)
x=1
break
case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$avf,w)},
b77(d,e){return A.f5k(d,e)},
f5k(d,e){var x=0,w=B.m(y.Z),v,u,t
var $async$b77=B.i(function(f,g){if(f===1)return B.j(g,w)
for(;;)switch(x){case 0:t=J
x=3
return B.b(B.ha(new A.dZ6(d,e),null,400),$async$b77)
case 3:u=t.du(g,y.P)
u=new B.ab(u,A.efb(),B.M(u).i("ab<b6.E,hT>")).bI(0,new A.dZ7())
u=B.I(u,u.$ti.i("N.E"))
v=A.far(u)
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$b77,w)},
lb:function lb(d,e,f){this.a=d
this.b=e
this.c=f},
hT:function hT(d,e,f,g,h,i,j,k,l,m){var _=this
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
bJT:function bJT(){},
dW4:function dW4(){},
e3v:function e3v(){},
dV6:function dV6(d){this.a=d},
dZ8:function dZ8(){},
dZ6:function dZ6(d,e){this.a=d
this.b=e},
dZ7:function dZ7(){},
dD(d){var x,w,v,u=d.toLowerCase()
for(x=0;x<27;++x){w="\xe0\xe1\xe2\xe3\xe4\xe5\xe8\xe9\xea\xeb\xec\xed\xee\xef\xf2\xf3\xf4\xf5\xf6\xf9\xfa\xfb\xfc\xe7\xf1\xfd\xff"[x]
v="aaaaaaeeeeiiiiooooouuuucnyy"[x]
u=B.a4(u,w,v)}w=B.V("[^a-z0-9]+",!0,!1,!1,!1)
return C.b.p(B.a4(u,w," "))},
vY(d){var x,w,v,u=C.m.q(Math.abs(d)),t=B.a([],y.s)
for(x=u.length;x>0;x=w){w=x-3
C.c.ew(t,0,C.b.Z(u,w<0?0:w,x))}v=d<0?"-":""
return v+C.c.a5(t,".")},
b6C(d,e){var x,w,v=A.dD(e)
for(x=J.af(d);x.t();){w=x.gC(x)
if(A.dD(w.a)===v)return w}return null}},D,E
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[155],A)
D=c[916]
E=c[919]
A.lb.prototype={
aJ(){return B.a7(["tema",this.a,"ordem_tema",this.b,"total",this.c],y.N,y.z)}}
A.hT.prototype={
gaq(){var x=this.d
return x==null||x.length===0?this.c:x},
aJ(){var x=this
return B.a7(["id",x.a,"area",x.b,"tema",x.c,"subtema",x.d,"ordem_subtema",x.e,"markdown",x.f,"exemplos",x.r,"termos",x.w,"audio_url",x.x,"imageUrl",x.y],y.N,y.z)}}
var z=a.updateTypes(["p(lb,lb)","p(hT,hT)","C(lb)","C(hT)","c(T?)","lb(S<c,@>)","hT(S<c,@>)"])
A.bJT.prototype={
$1(d){return A.iQ(d).length===0?null:A.iQ(d)},
$S:261}
A.dW4.prototype={
$2(d,e){var x=d.b,w=x!=null
if(w&&e.b!=null){w=e.b
w.toString
return C.m.ad(x,w)}if(w)return-1
if(e.b!=null)return 1
return C.b.ad(d.a,e.a)},
$S:z+0}
A.e3v.prototype={
$2(d,e){var x=d.e,w=e.e,v=x==null,u=!v
if(u&&w!=null&&x!==w)return C.m.ad(x,w)
if(u&&w==null)return-1
if(v&&w!=null)return 1
return C.b.ad(d.gaq(),e.gaq())},
$S:z+1}
A.dV6.prototype={
$2(d,e){var x=this.a
return x.a=x.a.a8(d,e)},
$S:153}
A.dZ8.prototype={
$1(d){return d.a.length!==0&&d.c>0},
$S:z+2}
A.dZ6.prototype={
$2(d,e){var x=$.b3().b
x===$&&B.e()
return x.a1("resumos_juridicos").ar(0,"id, area, tema, subtema, ordem_subtema").a8("area",this.a).a8("tema",this.b).uG(0,"ordem_subtema",!0,!1).bh(0,"subtema",!0).bh(0,"id",!0).cP(d,e).aw(0,C.dh)},
$S:109}
A.dZ7.prototype={
$1(d){return d.a.length!==0},
$S:z+3};(function installTearOffs(){var x=a._static_1
x(A,"fbW","iQ",4)
x(A,"eyJ","eSP",5)
x(A,"efb","ePx",6)})();(function inheritance(){var x=a.inheritMany
x(B.T,[A.lb,A.hT])
x(B.bD,[A.bJT,A.dZ8,A.dZ7])
x(B.cn,[A.dW4,A.e3v,A.dV6,A.dZ6])})()
var y=(function rtii(){var x=B.D
return{t:x("o<S<c,@>>"),s:x("o<c>"),p:x("K<S<c,@>>"),Z:x("K<hT>"),b:x("K<lb>"),j:x("K<@>"),P:x("S<c,@>"),K:x("T"),A:x("hT"),N:x("c"),E:x("lb"),z:x("@")}})();(function constants(){var x=a.makeConstList
D.a0_=new B.F(0.4,0.06274509803921569,0.7254901960784313,0.5058823529411764,C.p)
D.Xo=new B.bs(C.A,C.A,E.oC,C.A)
D.KV=new B.u(C.x,null,D.Xo,null,null,null,C.l)
D.N4=new B.P(0,0,0,9)
D.ND=new B.P(24,64,24,64)
D.aMt=new B.bw(0,C.am,C.kq,C.hh,16)
D.a9H=x([D.aMt],B.D("o<bw>"))
D.evz=new B.H("N\xe3o foi poss\xedvel exportar o PDF agora.",null,null,null,null,null,null,null,null,null,null)
D.Ao=new B.ey(D.evz,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)})()};
(a=>{a["92My1ufKZCqp1V9HGm8G6XRlieI="]=a.current})($__dart_deferred_initializers__);