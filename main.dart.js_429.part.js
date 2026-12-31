((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,E,B={
fbV(d){var x,w,v,u,t,s,r=A.J(y.g,y.n)
for(x=J.af(d);x.t();){w=x.gC(x)
v=J.Q(w)
u=v.h(w,"tribunal")
u=u==null?null:E.b.p(J.a0(u))
if(u==null)u=""
t=u.toUpperCase()
v=v.h(w,"tipo")
v=v==null?null:E.b.p(J.a0(v))
if(v==null)v=""
s=v.toLowerCase()
if(t.length===0||s.length===0)continue
v=D.auM(w,C.cTt)
if(v==null)v=0
w=D.auM(w,C.cU4)
if(w==null)w=0
r.n(0,t.toLowerCase()+"|"+s,new B.z9(v,w))}return r},
ezt(d,e,f){var x,w,v,u,t,s,r
for(x=e.length,w=J.Q(d),v=0,u=0,t=!1,s=0;s<x;++s){r=w.h(d,f.toLowerCase()+"|"+e[s].toLowerCase())
if(r==null)continue
v+=r.c
u+=r.d
t=!0}if(!t)return null
return new A.aXE(u,v)},
dZ4(){var x,w=$.esH
if(w!=null)return A.dm(w,y.e)
x=$.ecd
return x==null?$.ecd=new B.dZ5().$0():x},
z9:function z9(d,e){this.c=d
this.d=e},
dZ5:function dZ5(){}},C,D
J=c[1]
A=c[0]
E=c[2]
B=a.updateHolder(c[114],B)
C=c[842]
D=c[179]
B.z9.prototype={}
var z=a.updateTypes(["a3<S<c,z9>>()"])
B.dZ5.prototype={
$0(){var x=0,w=A.m(y.e),v,u,t
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:t=B
x=3
return A.b(D.auW("sumulas_resumo_tribunais"),$async$$0)
case 3:u=t.fbV(e)
$.ecd=null
if(u.a!==0)$.esH=u
v=u
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$0,w)},
$S:z+0};(function inheritance(){var x=a.inherit
x(B.z9,A.T)
x(B.dZ5,A.c3)})()
var y={h:A.D("o<c>"),e:A.D("S<c,z9>"),n:A.D("z9"),g:A.D("c")};(function constants(){var x=a.makeConstList
C.agH=x(["vinculante","proposta_vinculante"],y.h)
C.mI=x(["sumula"],y.h)
C.cTt=x(["total","total_sumulas","quantidade"],y.h)
C.cU4=x(["com_audio","total_com_audio","com_audioaula","audioaulas"],y.h)})();(function staticFields(){$.esH=null
$.ecd=null})()};
(a=>{a["eSuByOSyiRKLUerFLfxDHSRAQq4="]=a.current})($__dart_deferred_initializers__);