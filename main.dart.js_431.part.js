((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,E,B={
faT(d){var x,w,v,u,t,s,r=A.J(y.g,y.n)
for(x=J.af(d);x.t();){w=x.gC(x)
v=J.Q(w)
u=v.h(w,"tribunal")
u=u==null?null:E.b.p(J.a_(u))
if(u==null)u=""
t=u.toUpperCase()
v=v.h(w,"tipo")
v=v==null?null:E.b.p(J.a_(v))
if(v==null)v=""
s=v.toLowerCase()
if(t.length===0||s.length===0)continue
v=D.auM(w,C.cTn)
if(v==null)v=0
w=D.auM(w,C.cTZ)
if(w==null)w=0
r.n(0,t.toLowerCase()+"|"+s,new B.z7(v,w))}return r},
eyv(d,e,f){var x,w,v,u,t,s,r
for(x=e.length,w=J.Q(d),v=0,u=0,t=!1,s=0;s<x;++s){r=w.h(d,f.toLowerCase()+"|"+e[s].toLowerCase())
if(r==null)continue
v+=r.c
u+=r.d
t=!0}if(!t)return null
return new A.aXC(u,v)},
dYa(){var x,w=$.erN
if(w!=null)return A.dl(w,y.e)
x=$.ebm
return x==null?$.ebm=new B.dYb().$0():x},
z7:function z7(d,e){this.c=d
this.d=e},
dYb:function dYb(){}},C,D
J=c[1]
A=c[0]
E=c[2]
B=a.updateHolder(c[114],B)
C=c[850]
D=c[179]
B.z7.prototype={}
var z=a.updateTypes(["a6<U<c,z7>>()"])
B.dYb.prototype={
$0(){var x=0,w=A.m(y.e),v,u,t
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:t=B
x=3
return A.b(D.auW("sumulas_resumo_tribunais"),$async$$0)
case 3:u=t.faT(e)
$.ebm=null
if(u.a!==0)$.erN=u
v=u
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$0,w)},
$S:z+0};(function inheritance(){var x=a.inherit
x(B.z7,A.S)
x(B.dYb,A.c3)})()
var y={h:A.D("o<c>"),e:A.D("U<c,z7>"),n:A.D("z7"),g:A.D("c")};(function constants(){var x=a.makeConstList
C.agD=x(["vinculante","proposta_vinculante"],y.h)
C.mF=x(["sumula"],y.h)
C.cTn=x(["total","total_sumulas","quantidade"],y.h)
C.cTZ=x(["com_audio","total_com_audio","com_audioaula","audioaulas"],y.h)})();(function staticFields(){$.erN=null
$.ebm=null})()};
(a=>{a["pKqcyJcyK5q6SY/hVvLxDzgXW3Q="]=a.current})($__dart_deferred_initializers__);