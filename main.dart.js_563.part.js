((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,D,A={
avp(d){var x=d==null?null:C.b.p(J.a_(d))
return x==null?"":x},
a5a(d){var x
if(typeof d=="number")return C.k.aa(d)
x=B.b8(A.avp(d),null)
return x==null?0:x},
eNN(d){var x,w=new A.bRw(),v=A.avp(d.h(0,"id")),u=A.avp(d.h(0,"subtema")),t=A.avp(d.h(0,"ordem")),s=w.$1(d.h(0,"markdown")),r=w.$1(d.h(0,"exemplos")),q=w.$1(d.h(0,"termos")),p=d.h(0,"audio_url")
p=w.$1(p==null?d.h(0,"audioUrl"):p)
x=d.h(0,"imageUrl")
return new A.Ci(v,u,t,s,r,q,p,w.$1(x==null?d.h(0,"image_url"):x))},
ePE(d){var x,w,v,u,t,s,r=B.a([],y.f),q=d.h(0,"subtemas")
if(y.i.b(q))for(x=J.ag(q),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t)){s=A.eNN(J.cL(t,v,u))
if(s.b.length!==0)r.push(s)}}x=A.avp(d.h(0,"tema"))
return new A.ps(x,A.a5a(d.h(0,"total"))===0?r.length:A.a5a(d.h(0,"total")),r)},
efm(d){var x,w,v,u,t,s,r,q=B.a([],y.j),p=d.h(0,"temas")
if(y.i.b(p))for(x=J.ag(p),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t)){s=A.ePE(J.cL(t,v,u))
if(s.a.length!==0)q.push(s)}}r=C.c.bZ(q,0,new A.b9v())
x=A.avp(d.h(0,"area"))
return new A.lO(x,A.a5a(d.h(0,"total"))===0?r:A.a5a(d.h(0,"total")),q)},
f5s(d){var x,w,v,u,t,s=B.a([],y.v)
for(x=J.ag(d),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t))s.push(A.efm(J.cL(t,v,u)))}x=y.l
s=B.I(new B.W(s,new A.dZI(),x),x.i("L.E"))
return s},
dW1(){var x=$.e9S
return x==null?$.e9S=new A.dW2().$0():x},
Ci:function Ci(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bRw:function bRw(){},
ps:function ps(d,e,f){this.a=d
this.b=e
this.c=f},
lO:function lO(d,e,f){this.a=d
this.b=e
this.c=f},
b9v:function b9v(){},
dZI:function dZI(){},
dW2:function dW2(){}},E
J=c[1]
B=c[0]
C=c[2]
D=c[207]
A=a.updateHolder(c[176],A)
E=c[912]
A.Ci.prototype={
gaZ8(){var x=this.d
return x!=null&&C.b.p(x).length!==0}}
A.ps.prototype={}
A.lO.prototype={}
var z=a.updateTypes(["p(p,ps)","C(lO)","a9<N<lO>>()"])
A.bRw.prototype={
$1(d){var x=d==null?null:J.a_(d)
return x==null||C.b.p(x).length===0?null:x},
$S:246}
A.b9v.prototype={
$2(d,e){return d+e.b},
$S:z+0}
A.dZI.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
A.dW2.prototype={
$0(){var x=0,w=B.m(y.c),v,u=2,t=[],s,r,q,p,o,n
var $async$$0=B.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return B.b($.oK().ux("assets/resumos/catalogo_reserva.ndjson"),$async$$0)
case 7:s=e
x=8
return B.b(D.av_(s,4),$async$$0)
case 8:r=e
q=A.f5s(r)
if(J.aq(q)===0){p=B.aX("Catalogo reserva de resumos vazio.")
throw B.y(p)}v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
$.e9S=null
throw n
x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$$0,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.T,[A.Ci,A.ps,A.lO])
x(B.bA,[A.bRw,A.dZI])
w(A.b9v,B.cn)
w(A.dW2,B.c7)})()
var y={v:B.G("o<lO>"),f:B.G("o<Ci>"),j:B.G("o<ps>"),c:B.G("N<lO>"),i:B.G("N<@>"),B:B.G("U<@,@>"),w:B.G("c"),l:B.G("W<lO>"),b:B.G("@")};(function constants(){var x=a.makeConstList
E.FS=x([],y.v)})();(function staticFields(){$.e9S=null})()};
(a=>{a["E5NsqvtD11SuOq130VA1SZEIFo0="]=a.current})($__dart_deferred_initializers__);