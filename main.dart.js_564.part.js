((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,D,A={
avQ(d){var x=d==null?null:C.b.p(J.a_(d))
return x==null?"":x},
a5o(d){var x
if(typeof d=="number")return C.k.ab(d)
x=B.ba(A.avQ(d),null)
return x==null?0:x},
ePX(d){var x,w=new A.bRV(),v=A.avQ(d.h(0,"id")),u=A.avQ(d.h(0,"subtema")),t=A.avQ(d.h(0,"ordem")),s=w.$1(d.h(0,"markdown")),r=w.$1(d.h(0,"exemplos")),q=w.$1(d.h(0,"termos")),p=d.h(0,"audio_url")
p=w.$1(p==null?d.h(0,"audioUrl"):p)
x=d.h(0,"imageUrl")
return new A.Co(v,u,t,s,r,q,p,w.$1(x==null?d.h(0,"image_url"):x))},
eRP(d){var x,w,v,u,t,s,r=B.a([],y.f),q=d.h(0,"subtemas")
if(y.i.b(q))for(x=J.af(q),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t)){s=A.ePX(J.cL(t,v,u))
if(s.b.length!==0)r.push(s)}}x=A.avQ(d.h(0,"tema"))
return new A.px(x,A.a5o(d.h(0,"total"))===0?r.length:A.a5o(d.h(0,"total")),r)},
eh3(d){var x,w,v,u,t,s,r,q=B.a([],y.j),p=d.h(0,"temas")
if(y.i.b(p))for(x=J.af(p),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t)){s=A.eRP(J.cL(t,v,u))
if(s.a.length!==0)q.push(s)}}r=C.c.bZ(q,0,new A.b9O())
x=A.avQ(d.h(0,"area"))
return new A.lO(x,A.a5o(d.h(0,"total"))===0?r:A.a5o(d.h(0,"total")),q)},
f7Q(d){var x,w,v,u,t,s=B.a([],y.v)
for(x=J.af(d),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t))s.push(A.eh3(J.cL(t,v,u)))}x=y.l
s=B.I(new B.X(s,new A.e0i(),x),x.i("M.E"))
return s},
dXw(){var x=$.ebx
return x==null?$.ebx=new A.dXx().$0():x},
Co:function Co(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bRV:function bRV(){},
px:function px(d,e,f){this.a=d
this.b=e
this.c=f},
lO:function lO(d,e,f){this.a=d
this.b=e
this.c=f},
b9O:function b9O(){},
e0i:function e0i(){},
dXx:function dXx(){}},E
J=c[1]
B=c[0]
C=c[2]
D=c[212]
A=a.updateHolder(c[182],A)
E=c[922]
A.Co.prototype={
gaZv(){var x=this.d
return x!=null&&C.b.p(x).length!==0}}
A.px.prototype={}
A.lO.prototype={}
var z=a.updateTypes(["p(p,px)","C(lO)","a6<L<lO>>()"])
A.bRV.prototype={
$1(d){var x=d==null?null:J.a_(d)
return x==null||C.b.p(x).length===0?null:x},
$S:229}
A.b9O.prototype={
$2(d,e){return d+e.b},
$S:z+0}
A.e0i.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
A.dXx.prototype={
$0(){var x=0,w=B.m(y.c),v,u=2,t=[],s,r,q,p,o,n
var $async$$0=B.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return B.b($.oP().uA("assets/resumos/catalogo_reserva.ndjson"),$async$$0)
case 7:s=e
x=8
return B.b(D.avm(s,4),$async$$0)
case 8:r=e
q=A.f7Q(r)
if(J.am(q)===0){p=B.aX("Catalogo reserva de resumos vazio.")
throw B.y(p)}v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
$.ebx=null
throw n
x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$$0,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.S,[A.Co,A.px,A.lO])
x(B.bA,[A.bRV,A.e0i])
w(A.b9O,B.cj)
w(A.dXx,B.c3)})()
var y={v:B.D("o<lO>"),f:B.D("o<Co>"),j:B.D("o<px>"),c:B.D("L<lO>"),i:B.D("L<@>"),B:B.D("U<@,@>"),w:B.D("c"),l:B.D("X<lO>"),b:B.D("@")};(function constants(){var x=a.makeConstList
E.FV=x([],y.v)})();(function staticFields(){$.ebx=null})()};
(a=>{a["YGio4zKow8ZmqzpzuPsgD+M/RIE="]=a.current})($__dart_deferred_initializers__);