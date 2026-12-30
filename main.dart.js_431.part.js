((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,E,B={
f8u(d){var x,w,v,u,t,s,r=A.K(y.g,y.n)
for(x=J.ag(d);x.t();){w=x.gC(x)
v=J.R(w)
u=v.h(w,"tribunal")
u=u==null?null:E.b.p(J.a_(u))
if(u==null)u=""
t=u.toUpperCase()
v=v.h(w,"tipo")
v=v==null?null:E.b.p(J.a_(v))
if(v==null)v=""
s=v.toLowerCase()
if(t.length===0||s.length===0)continue
v=D.aut(w,C.cTd)
if(v==null)v=0
w=D.aut(w,C.cTP)
if(w==null)w=0
r.n(0,t.toLowerCase()+"|"+s,new B.yY(v,w))}return r},
ewp(d,e,f){var x,w,v,u,t,s,r
for(x=e.length,w=J.R(d),v=0,u=0,t=!1,s=0;s<x;++s){r=w.h(d,f.toLowerCase()+"|"+e[s].toLowerCase())
if(r==null)continue
v+=r.c
u+=r.d
t=!0}if(!t)return null
return new A.aXa(u,v)},
dWF(){var x,w=$.epU
if(w!=null)return A.dx(w,y.e)
x=$.e9I
return x==null?$.e9I=new B.dWG().$0():x},
yY:function yY(d,e){this.c=d
this.d=e},
dWG:function dWG(){}},C,D
J=c[1]
A=c[0]
E=c[2]
B=a.updateHolder(c[111],B)
C=c[841]
D=c[173]
B.yY.prototype={}
var z=a.updateTypes(["a9<U<c,yY>>()"])
B.dWG.prototype={
$0(){var x=0,w=A.m(y.e),v,u,t
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:t=B
x=3
return A.b(D.auC("sumulas_resumo_tribunais"),$async$$0)
case 3:u=t.f8u(e)
$.e9I=null
if(u.a!==0)$.epU=u
v=u
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$0,w)},
$S:z+0};(function inheritance(){var x=a.inherit
x(B.yY,A.T)
x(B.dWG,A.c7)})()
var y={h:A.G("o<c>"),e:A.G("U<c,yY>"),n:A.G("yY"),g:A.G("c")};(function constants(){var x=a.makeConstList
C.agz=x(["vinculante","proposta_vinculante"],y.h)
C.mH=x(["sumula"],y.h)
C.cTd=x(["total","total_sumulas","quantidade"],y.h)
C.cTP=x(["com_audio","total_com_audio","com_audioaula","audioaulas"],y.h)})();(function staticFields(){$.epU=null
$.e9I=null})()};
(a=>{a["Fsz05FIz/hYPpEJz5hs1p1jZh4g="]=a.current})($__dart_deferred_initializers__);