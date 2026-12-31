((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
b5Q(){var x,w
try{x=$.b3().b
x===$&&A.e()
return x}catch(w){return null}},
f9X(d,e){var x,w,v,u,t=e.h(0,"dedupe"),s=t==null?null:J.a0(t)
if(s==null)s=""
t=A.a([],y.k)
for(x=J.af(d),w=s.length!==0;x.t();){v=x.gC(x)
if(w){u=J.t(v,"dedupe")
u=(u==null?null:J.a0(u))!==s}else u=!0
if(u)t.push(v)}t.push(e)
x=t.length
if(x>200)C.c.AK(t,0,x-200)
return t},
eva(d,e){var x=$.eDb().b1(new B.dUq(d,e),e)
$.eYZ=x.cO(new B.dUr(e),new B.dUs(),y.v)
return x},
dSF(){var x=0,w=A.m(y.E),v,u=2,t=[],s,r,q,p,o
var $async$dSF=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bi(),$async$dSF)
case 7:s=e
r=A.bh(J.t(s.a,"metricas_fila_v1"))
if(r==null||r.length===0){v=D.bd
x=1
break}q=J.fs(y.i.a(C.R.bx(0,r,null)),y.B)
q=A.eN(q,new B.dSG(),q.$ti.i("N.E"),y.y)
q=A.I(q,A.M(q).i("N.E"))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
v=D.bd
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$dSF,w)},
a4R(d){return B.f_Y(d)},
f_Y(d){var x=0,w=A.m(y.v),v=1,u=[],t,s,r,q,p
var $async$a4R=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(A.bi(),$async$a4R)
case 6:t=f
x=d.length===0?7:9
break
case 7:x=10
return A.b(J.ln(t,"metricas_fila_v1"),$async$a4R)
case 10:x=8
break
case 9:x=11
return A.b(t.aN("String","metricas_fila_v1",C.R.bn(d,null)),$async$a4R)
case 11:case 8:v=1
x=5
break
case 3:v=2
p=u.pop()
s=A.a2(p)
r=A.ak(p)
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$a4R,w)},
Va(d,e){return B.f_8(d,e)},
f_8(d,e){var x=0,w=A.m(y.e),v,u=2,t=[],s,r,q,p,o
var $async$Va=A.i(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:q=J.Q(e)
p=q.h(e,"dados")
if(!y.B.b(p)){v=!0
x=1
break}s=A.bP(p,y.w,y.b)
u=4
case 7:switch(q.h(e,"acao")){case"favorito_ligar":x=9
break
case"favorito_desligar":x=10
break
default:x=11
break}break
case 9:x=12
return A.b(d.a1("feature_usage").hw(0).a8("user_id",J.t(s,"user_id")).a8("feature_key",J.t(s,"feature_key")).a8("scope_value",J.t(s,"scope_value")).aw(0,C.kD),$async$Va)
case 12:x=13
return A.b(d.a1("feature_usage").eP(0,s).aw(0,C.kD),$async$Va)
case 13:x=8
break
case 10:x=14
return A.b(d.a1("feature_usage").hw(0).a8("user_id",J.t(s,"user_id")).a8("feature_key",J.t(s,"feature_key")).a8("scope_value",J.t(s,"scope_value")).aw(0,C.kD),$async$Va)
case 14:x=8
break
case 11:q=q.h(e,"tabela")
q=q==null?null:J.a0(q)
x=15
return A.b(d.a1(q==null?"":q).eP(0,s).aw(0,C.kD),$async$Va)
case 15:case 8:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Va,w)},
a4P(d,e){var x=0,w=A.m(y.E),v,u,t,s,r,q,p
var $async$a4P=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.dSF(),$async$a4P)
case 3:q=g
p=J.Q(q)
if(p.gae(q)){v=q
x=1
break}u=A.a([],y.k)
p=p.gT(q),t=!1
case 4:if(!p.t()){x=5
break}s=p.gC(p)
if(!t){r=J.t(s,"user_id")
r=(r==null?null:J.a0(r))!==e}else r=!0
if(r){u.push(s)
x=4
break}x=6
return A.b(B.Va(d,s),$async$a4P)
case 6:if(!g){u.push(s)
t=!0}x=4
break
case 5:x=7
return A.b(B.a4R(u),$async$a4P)
case 7:v=u
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$a4P,w)},
b6q(d){return B.f3g(d)},
f3g(d){var x=0,w=A.m(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$b6q=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bi(),$async$b6q)
case 7:s=f
r=A.bh(J.t(s.a,"metricas_uso_recente_v1"))
q=A.J(y.w,y.C)
if(r!=null&&r.length!==0){p=C.R.bx(0,r,null)
if(y.B.b(p))for(k=J.dr(p),k=k.gT(k);k.t();){o=k.gC(k)
j=A.c8(o.b)
n=j==null?null:C.k.ab(j)
if(n!=null)J.bC(q,A.n(o.a),n)}}m=Date.now()
J.a5X(q,new B.dV3(m))
l=J.eT(q,d)
J.bC(q,d,m)
x=8
return A.b(s.aN("String","metricas_uso_recente_v1",C.R.bn(q,null)),$async$b6q)
case 8:v=l
x=1
break
u=2
x=6
break
case 4:u=3
h=t.pop()
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$b6q,w)},
edn(d){return B.eva(new B.dUd(d),y.v)},
dUq:function dUq(d,e){this.a=d
this.b=e},
dUr:function dUr(d){this.a=d},
dUs:function dUs(){},
dSG:function dSG(){},
dV3:function dV3(d){this.a=d},
dUd:function dUd(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[288],B)
D=c[320]
var z=a.updateTypes([])
B.dUq.prototype={
$1(d){return this.a.$0()},
$S(){return this.b.i("a3<0>(~)")}}
B.dUr.prototype={
$1(d){},
$S(){return this.a.i("bv(0)")}}
B.dUs.prototype={
$1(d){},
$S:13}
B.dSG.prototype={
$1(d){return A.bP(d,y.w,y.b)},
$S:46}
B.dV3.prototype={
$2(d,e){return this.a-e>12e4},
$S:1597}
B.dUd.prototype={
$0(){var x=0,w=A.m(y.v),v,u=this,t,s,r,q,p,o,n,m
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:o=B.b5Q()
n=o==null
if(n)t=null
else{s=o.gaP().e.a
t=s==null?null:s.r}if(n||t==null){x=1
break}n=u.a
s=n.h(0,"user_id")
s=s==null?null:J.a0(s)
r=t.a
if(s!==r){x=1
break}s=n.h(0,"dedupe")
q=s==null?null:J.a0(s)
if(q==null)q=""
m=C.b.R(q,"uso:")
if(m){x=3
break}else e=m
x=4
break
case 3:x=5
return A.b(B.b6q(q),$async$$0)
case 5:case 4:if(e){x=1
break}x=6
return A.b(B.a4P(o,r),$async$$0)
case 6:p=e
x=7
return A.b(B.Va(o,n),$async$$0)
case 7:if(e){x=1
break}x=8
return A.b(B.a4R(B.f9X(p,n)),$async$$0)
case 8:case 1:return A.k(v,w)}})
return A.l($async$$0,w)},
$S:3};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bD,[B.dUq,B.dUr,B.dUs,B.dSG])
w(B.dV3,A.cn)
w(B.dUd,A.c3)})()
var y=(function rtii(){var x=A.D
return{k:x("o<S<c,@>>"),E:x("K<S<c,@>>"),i:x("K<@>"),y:x("S<c,@>"),B:x("S<@,@>"),w:x("c"),e:x("C"),b:x("@"),C:x("p"),v:x("~")}})();(function lazyInitializers(){var x=a.lazy
x($,"eYZ","eDb",()=>A.dm(null,y.v))})()};
(a=>{a["OHhwwz3cxP4QyA1m9+AnO32dHXk="]=a.current})($__dart_deferred_initializers__);