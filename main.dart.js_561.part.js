((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,D,A={
avQ(d){var x=d==null?null:C.b.p(J.a0(d))
return x==null?"":x},
a5o(d){var x
if(typeof d=="number")return C.k.ab(d)
x=B.be(A.avQ(d),null)
return x==null?0:x},
eQW(d){var x,w=new A.bRZ(),v=A.avQ(d.h(0,"id")),u=A.avQ(d.h(0,"subtema")),t=A.avQ(d.h(0,"ordem")),s=w.$1(d.h(0,"markdown")),r=w.$1(d.h(0,"exemplos")),q=w.$1(d.h(0,"termos")),p=d.h(0,"audio_url")
p=w.$1(p==null?d.h(0,"audioUrl"):p)
x=d.h(0,"imageUrl")
return new A.Co(v,u,t,s,r,q,p,w.$1(x==null?d.h(0,"image_url"):x))},
eSO(d){var x,w,v,u,t,s,r=B.a([],y.f),q=d.h(0,"subtemas")
if(y.i.b(q))for(x=J.af(q),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t)){s=A.eQW(J.cK(t,v,u))
if(s.b.length!==0)r.push(s)}}x=A.avQ(d.h(0,"tema"))
return new A.pA(x,A.a5o(d.h(0,"total"))===0?r.length:A.a5o(d.h(0,"total")),r)},
ehV(d){var x,w,v,u,t,s,r,q=B.a([],y.j),p=d.h(0,"temas")
if(y.i.b(p))for(x=J.af(p),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t)){s=A.eSO(J.cK(t,v,u))
if(s.a.length!==0)q.push(s)}}r=C.c.c4(q,0,new A.b9Q())
x=A.avQ(d.h(0,"area"))
return new A.lO(x,A.a5o(d.h(0,"total"))===0?r:A.a5o(d.h(0,"total")),q)},
f8S(d){var x,w,v,u,t,s=B.a([],y.v)
for(x=J.af(d),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t))s.push(A.ehV(J.cK(t,v,u)))}x=y.l
s=B.I(new B.X(s,new A.e1c(),x),x.i("N.E"))
return s},
dYq(){var x=$.eco
return x==null?$.eco=new A.dYr().$0():x},
Co:function Co(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bRZ:function bRZ(){},
pA:function pA(d,e,f){this.a=d
this.b=e
this.c=f},
lO:function lO(d,e,f){this.a=d
this.b=e
this.c=f},
b9Q:function b9Q(){},
e1c:function e1c(){},
dYr:function dYr(){}},E
J=c[1]
B=c[0]
C=c[2]
D=c[212]
A=a.updateHolder(c[182],A)
E=c[913]
A.Co.prototype={
gaZJ(){var x=this.d
return x!=null&&C.b.p(x).length!==0}}
A.pA.prototype={}
A.lO.prototype={}
var z=a.updateTypes(["p(p,pA)","C(lO)","a3<K<lO>>()"])
A.bRZ.prototype={
$1(d){var x=d==null?null:J.a0(d)
return x==null||C.b.p(x).length===0?null:x},
$S:261}
A.b9Q.prototype={
$2(d,e){return d+e.b},
$S:z+0}
A.e1c.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
A.dYr.prototype={
$0(){var x=0,w=B.m(y.c),v,u=2,t=[],s,r,q,p,o,n
var $async$$0=B.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return B.b($.oS().uw("assets/resumos/catalogo_reserva.ndjson"),$async$$0)
case 7:s=e
x=8
return B.b(D.avm(s,4),$async$$0)
case 8:r=e
q=A.f8S(r)
if(J.al(q)===0){p=B.aW("Catalogo reserva de resumos vazio.")
throw B.y(p)}v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
$.eco=null
throw n
x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$$0,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.T,[A.Co,A.pA,A.lO])
x(B.bD,[A.bRZ,A.e1c])
w(A.b9Q,B.cn)
w(A.dYr,B.c3)})()
var y={v:B.D("o<lO>"),f:B.D("o<Co>"),j:B.D("o<pA>"),c:B.D("K<lO>"),i:B.D("K<@>"),B:B.D("S<@,@>"),w:B.D("c"),l:B.D("X<lO>"),b:B.D("@")};(function constants(){var x=a.makeConstList
E.G_=x([],y.v)})();(function staticFields(){$.eco=null})()};
(a=>{a["DUu6XVxRPvg78cZlH6ITsLERtTE="]=a.current})($__dart_deferred_initializers__);