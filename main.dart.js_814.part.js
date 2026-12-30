((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
b5g(){var x,w
try{x=$.b4().b
x===$&&A.e()
return x}catch(w){return null}},
f6x(d,e){var x,w,v,u,t=e.h(0,"dedupe"),s=t==null?null:J.a_(t)
if(s==null)s=""
t=A.a([],y.k)
for(x=J.ag(d),w=s.length!==0;x.t();){v=x.gC(x)
if(w){u=J.v(v,"dedupe")
u=(u==null?null:J.a_(u))!==s}else u=!0
if(u)t.push(v)}t.push(e)
x=t.length
if(x>200)C.c.xm(t,0,x-200)
return t},
esa(d,e){var x=$.eA2().b8(new B.dSg(d,e),e)
$.eVK=x.d2(new B.dSh(e),new B.dSi(),y.v)
return x},
dQA(){var x=0,w=A.m(y.E),v,u=2,t=[],s,r,q,p,o
var $async$dQA=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bj(),$async$dQA)
case 7:s=e
r=A.bh(J.v(s.a,"metricas_fila_v1"))
if(r==null||r.length===0){v=D.bd
x=1
break}q=J.fr(y.i.a(C.R.bw(0,r,null)),y.B)
q=A.eQ(q,new B.dQB(),q.$ti.i("L.E"),y.y)
q=A.I(q,A.M(q).i("L.E"))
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
return A.l($async$dQA,w)},
a4F(d){return B.eXI(d)},
eXI(d){var x=0,w=A.m(y.v),v=1,u=[],t,s,r,q,p
var $async$a4F=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(A.bj(),$async$a4F)
case 6:t=f
x=d.length===0?7:9
break
case 7:x=10
return A.b(J.ll(t,"metricas_fila_v1"),$async$a4F)
case 10:x=8
break
case 9:x=11
return A.b(t.aW("String","metricas_fila_v1",C.R.bo(d,null)),$async$a4F)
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
return A.l($async$a4F,w)},
V3(d,e){return B.eWU(d,e)},
eWU(d,e){var x=0,w=A.m(y.e),v,u=2,t=[],s,r,q,p,o
var $async$V3=A.i(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:q=J.R(e)
p=q.h(e,"dados")
if(!y.B.b(p)){v=!0
x=1
break}s=A.bV(p,y.w,y.b)
u=4
case 7:switch(q.h(e,"acao")){case"favorito_ligar":x=9
break
case"favorito_desligar":x=10
break
default:x=11
break}break
case 9:x=12
return A.b(d.a1("feature_usage").hw(0).ab("user_id",J.v(s,"user_id")).ab("feature_key",J.v(s,"feature_key")).ab("scope_value",J.v(s,"scope_value")).aH(0,C.ln),$async$V3)
case 12:x=13
return A.b(d.a1("feature_usage").eO(0,s).aH(0,C.ln),$async$V3)
case 13:x=8
break
case 10:x=14
return A.b(d.a1("feature_usage").hw(0).ab("user_id",J.v(s,"user_id")).ab("feature_key",J.v(s,"feature_key")).ab("scope_value",J.v(s,"scope_value")).aH(0,C.ln),$async$V3)
case 14:x=8
break
case 11:q=q.h(e,"tabela")
q=q==null?null:J.a_(q)
x=15
return A.b(d.a1(q==null?"":q).eO(0,s).aH(0,C.ln),$async$V3)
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
return A.l($async$V3,w)},
a4D(d,e){var x=0,w=A.m(y.E),v,u,t,s,r,q,p
var $async$a4D=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.dQA(),$async$a4D)
case 3:q=g
p=J.R(q)
if(p.gae(q)){v=q
x=1
break}u=A.a([],y.k)
p=p.gU(q),t=!1
case 4:if(!p.t()){x=5
break}s=p.gC(p)
if(!t){r=J.v(s,"user_id")
r=(r==null?null:J.a_(r))!==e}else r=!0
if(r){u.push(s)
x=4
break}x=6
return A.b(B.V3(d,s),$async$a4D)
case 6:if(!g){u.push(s)
t=!0}x=4
break
case 5:x=7
return A.b(B.a4F(u),$async$a4D)
case 7:v=u
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$a4D,w)},
b5T(d){return B.f0_(d)},
f0_(d){var x=0,w=A.m(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$b5T=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bj(),$async$b5T)
case 7:s=f
r=A.bh(J.v(s.a,"metricas_uso_recente_v1"))
q=A.K(y.w,y.C)
if(r!=null&&r.length!==0){p=C.R.bw(0,r,null)
if(y.B.b(p))for(k=J.ds(p),k=k.gU(k);k.t();){o=k.gC(k)
j=A.c6(o.b)
n=j==null?null:C.k.aa(j)
if(n!=null)J.bp(q,A.n(o.a),n)}}m=Date.now()
J.a5H(q,new B.dSU(m))
l=J.eS(q,d)
J.bp(q,d,m)
x=8
return A.b(s.aW("String","metricas_uso_recente_v1",C.R.bo(q,null)),$async$b5T)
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
return A.l($async$b5T,w)},
eaQ(d){return B.esa(new B.dS3(d),y.v)},
dSg:function dSg(d,e){this.a=d
this.b=e},
dSh:function dSh(d){this.a=d},
dSi:function dSi(){},
dQB:function dQB(){},
dSU:function dSU(d){this.a=d},
dS3:function dS3(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[278],B)
D=c[313]
var z=a.updateTypes([])
B.dSg.prototype={
$1(d){return this.a.$0()},
$S(){return this.b.i("a9<0>(~)")}}
B.dSh.prototype={
$1(d){},
$S(){return this.a.i("bH(0)")}}
B.dSi.prototype={
$1(d){},
$S:13}
B.dQB.prototype={
$1(d){return A.bV(d,y.w,y.b)},
$S:45}
B.dSU.prototype={
$2(d,e){return this.a-e>12e4},
$S:1567}
B.dS3.prototype={
$0(){var x=0,w=A.m(y.v),v,u=this,t,s,r,q,p,o,n,m
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:o=B.b5g()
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
return A.b(B.b5T(q),$async$$0)
case 5:case 4:if(e){x=1
break}x=6
return A.b(B.a4D(o,r),$async$$0)
case 6:p=e
x=7
return A.b(B.V3(o,n),$async$$0)
case 7:if(e){x=1
break}x=8
return A.b(B.a4F(B.f6x(p,n)),$async$$0)
case 8:case 1:return A.k(v,w)}})
return A.l($async$$0,w)},
$S:3};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bA,[B.dSg,B.dSh,B.dSi,B.dQB])
w(B.dSU,A.cn)
w(B.dS3,A.c7)})()
var y=(function rtii(){var x=A.G
return{k:x("o<U<c,@>>"),E:x("N<U<c,@>>"),i:x("N<@>"),y:x("U<c,@>"),B:x("U<@,@>"),w:x("c"),e:x("C"),b:x("@"),C:x("p"),v:x("~")}})();(function lazyInitializers(){var x=a.lazy
x($,"eVK","eA2",()=>A.dx(null,y.v))})()};
(a=>{a["a5hKYkCvXcA4X4argmhKSkAsWAw="]=a.current})($__dart_deferred_initializers__);