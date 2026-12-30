((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
b5N(){var x,w
try{x=$.b3().b
x===$&&A.e()
return x}catch(w){return null}},
f8V(d,e){var x,w,v,u,t=e.h(0,"dedupe"),s=t==null?null:J.a_(t)
if(s==null)s=""
t=A.a([],y.k)
for(x=J.af(d),w=s.length!==0;x.t();){v=x.gC(x)
if(w){u=J.r(v,"dedupe")
u=(u==null?null:J.a_(u))!==s}else u=!0
if(u)t.push(v)}t.push(e)
x=t.length
if(x>200)C.c.AO(t,0,x-200)
return t},
euf(d,e){var x=$.eCc().b6(new B.dTy(d,e),e)
$.eY_=x.cS(new B.dTz(e),new B.dTA(),y.v)
return x},
dRQ(){var x=0,w=A.m(y.E),v,u=2,t=[],s,r,q,p,o
var $async$dRQ=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bi(),$async$dRQ)
case 7:s=e
r=A.bh(J.r(s.a,"metricas_fila_v1"))
if(r==null||r.length===0){v=D.bc
x=1
break}q=J.fs(y.i.a(C.R.bw(0,r,null)),y.B)
q=A.eO(q,new B.dRR(),q.$ti.i("M.E"),y.y)
q=A.I(q,A.N(q).i("M.E"))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
v=D.bc
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$dRQ,w)},
a4R(d){return B.eZY(d)},
eZY(d){var x=0,w=A.m(y.v),v=1,u=[],t,s,r,q,p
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
return A.b(t.aN("String","metricas_fila_v1",C.R.bo(d,null)),$async$a4R)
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
V7(d,e){return B.eZ9(d,e)},
eZ9(d,e){var x=0,w=A.m(y.e),v,u=2,t=[],s,r,q,p,o
var $async$V7=A.i(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:q=J.Q(e)
p=q.h(e,"dados")
if(!y.B.b(p)){v=!0
x=1
break}s=A.bQ(p,y.w,y.b)
u=4
case 7:switch(q.h(e,"acao")){case"favorito_ligar":x=9
break
case"favorito_desligar":x=10
break
default:x=11
break}break
case 9:x=12
return A.b(d.a1("feature_usage").hv(0).a8("user_id",J.r(s,"user_id")).a8("feature_key",J.r(s,"feature_key")).a8("scope_value",J.r(s,"scope_value")).aB(0,C.kF),$async$V7)
case 12:x=13
return A.b(d.a1("feature_usage").eP(0,s).aB(0,C.kF),$async$V7)
case 13:x=8
break
case 10:x=14
return A.b(d.a1("feature_usage").hv(0).a8("user_id",J.r(s,"user_id")).a8("feature_key",J.r(s,"feature_key")).a8("scope_value",J.r(s,"scope_value")).aB(0,C.kF),$async$V7)
case 14:x=8
break
case 11:q=q.h(e,"tabela")
q=q==null?null:J.a_(q)
x=15
return A.b(d.a1(q==null?"":q).eP(0,s).aB(0,C.kF),$async$V7)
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
return A.l($async$V7,w)},
a4P(d,e){var x=0,w=A.m(y.E),v,u,t,s,r,q,p
var $async$a4P=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.dRQ(),$async$a4P)
case 3:q=g
p=J.Q(q)
if(p.gae(q)){v=q
x=1
break}u=A.a([],y.k)
p=p.gT(q),t=!1
case 4:if(!p.t()){x=5
break}s=p.gC(p)
if(!t){r=J.r(s,"user_id")
r=(r==null?null:J.a_(r))!==e}else r=!0
if(r){u.push(s)
x=4
break}x=6
return A.b(B.V7(d,s),$async$a4P)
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
b6n(d){return B.f2f(d)},
f2f(d){var x=0,w=A.m(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$b6n=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bi(),$async$b6n)
case 7:s=f
r=A.bh(J.r(s.a,"metricas_uso_recente_v1"))
q=A.J(y.w,y.C)
if(r!=null&&r.length!==0){p=C.R.bw(0,r,null)
if(y.B.b(p))for(k=J.dr(p),k=k.gT(k);k.t();){o=k.gC(k)
j=A.c7(o.b)
n=j==null?null:C.k.ab(j)
if(n!=null)J.bn(q,A.n(o.a),n)}}m=Date.now()
J.a5X(q,new B.dUb(m))
l=J.eT(q,d)
J.bn(q,d,m)
x=8
return A.b(s.aN("String","metricas_uso_recente_v1",C.R.bo(q,null)),$async$b6n)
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
return A.l($async$b6n,w)},
ecw(d){return B.euf(new B.dTl(d),y.v)},
dTy:function dTy(d,e){this.a=d
this.b=e},
dTz:function dTz(d){this.a=d},
dTA:function dTA(){},
dRR:function dRR(){},
dUb:function dUb(d){this.a=d},
dTl:function dTl(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[291],B)
D=c[322]
var z=a.updateTypes([])
B.dTy.prototype={
$1(d){return this.a.$0()},
$S(){return this.b.i("a6<0>(~)")}}
B.dTz.prototype={
$1(d){},
$S(){return this.a.i("bC(0)")}}
B.dTA.prototype={
$1(d){},
$S:13}
B.dRR.prototype={
$1(d){return A.bQ(d,y.w,y.b)},
$S:45}
B.dUb.prototype={
$2(d,e){return this.a-e>12e4},
$S:1583}
B.dTl.prototype={
$0(){var x=0,w=A.m(y.v),v,u=this,t,s,r,q,p,o,n,m
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:o=B.b5N()
n=o==null
if(n)t=null
else{s=o.gaP().e.a
t=s==null?null:s.r}if(n||t==null){x=1
break}n=u.a
s=n.h(0,"user_id")
s=s==null?null:J.a_(s)
r=t.a
if(s!==r){x=1
break}s=n.h(0,"dedupe")
q=s==null?null:J.a_(s)
if(q==null)q=""
m=C.b.R(q,"uso:")
if(m){x=3
break}else e=m
x=4
break
case 3:x=5
return A.b(B.b6n(q),$async$$0)
case 5:case 4:if(e){x=1
break}x=6
return A.b(B.a4P(o,r),$async$$0)
case 6:p=e
x=7
return A.b(B.V7(o,n),$async$$0)
case 7:if(e){x=1
break}x=8
return A.b(B.a4R(B.f8V(p,n)),$async$$0)
case 8:case 1:return A.k(v,w)}})
return A.l($async$$0,w)},
$S:2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bA,[B.dTy,B.dTz,B.dTA,B.dRR])
w(B.dUb,A.cj)
w(B.dTl,A.c3)})()
var y=(function rtii(){var x=A.D
return{k:x("o<U<c,@>>"),E:x("L<U<c,@>>"),i:x("L<@>"),y:x("U<c,@>"),B:x("U<@,@>"),w:x("c"),e:x("C"),b:x("@"),C:x("p"),v:x("~")}})();(function lazyInitializers(){var x=a.lazy
x($,"eY_","eCc",()=>A.dl(null,y.v))})()};
(a=>{a["iYlMuagbNs/y8QZyabbEP6SpBLs="]=a.current})($__dart_deferred_initializers__);