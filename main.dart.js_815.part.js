((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
f3T(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=A.cs(d,y.w)
for(x=J.af(e),w="favorito_"+f,v=y.B;x.t();){u=x.gC(x)
t=J.Q(u)
s=t.h(u,"user_id")
if((s==null?null:J.a0(s))!==g)continue
r=t.h(u,"dados")
if(!v.b(r))continue
s=J.Q(r)
q=s.h(r,"feature_key")
if((q==null?null:J.a0(q))!==w)continue
s=s.h(r,"scope_value")
p=s==null?null:J.a0(s)
if(p==null)p=""
if(p.length===0)continue
if(J.E(t.h(u,"acao"),"favorito_ligar"))o.E(0,p)
else if(J.E(t.h(u,"acao"),"favorito_desligar"))o.H(0,p)}return o},
VF(d,e,f,g,h){var x=0,w=A.m(y.v),v,u,t,s
var $async$VF=A.i(function(i,j){if(i===1)return A.j(j,w)
for(;;)switch(x){case 0:s=C.b5Q()
if(s==null)u=null
else{s=s.gaP().e.a
u=s==null?null:s.r}if(u==null||h<=0){x=1
break}s=u.a
t=y.w
x=3
return A.b(C.edn(A.a7(["acao","insert","tabela","study_sessions","user_id",s,"dados",A.a7(["user_id",s,"tabela_nome",g,"artigo_numero",d,"mode",f,"total",h,"correct",D.m.K(e,0,h)],t,y.E)],t,y.b)),$async$VF)
case 3:case 1:return A.k(v,w)}})
return A.l($async$VF,w)},
HF(d){var x=0,w=A.m(y.q),v,u,t,s,r
var $async$HF=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:s=C.b5Q()
r=s==null
if(r)u=null
else{t=s.gaP().e.a
u=t==null?null:t.r}if(r||u==null){v=D.r
x=1
break}v=C.eva(new B.e1A(s,u,d),y.q)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$HF,w)},
e1A:function e1A(d,e,f){this.a=d
this.b=e
this.c=f},
e1x:function e1x(d,e,f){this.a=d
this.b=e
this.c=f},
e1y:function e1y(){},
e1z:function e1z(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[271],B)
C=c[288]
var z=a.updateTypes([])
B.e1A.prototype={
$0(){var x=0,w=A.m(y.q),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.a
o=s.b
n=o.a
x=3
return A.b(C.a4P(p,n),$async$$0)
case 3:m=e
l=y.w
k=A.ar(l)
u=5
x=8
return A.b(A.ha(new B.e1x(p,o,s.c),null,1000),$async$$0)
case 8:r=e
p=J.bI(r,new B.e1y(),l).bI(0,new B.e1z())
k=A.cs(p,p.$ti.i("N.E"))
u=2
x=7
break
case 5:u=4
j=t.pop()
x=7
break
case 4:x=2
break
case 7:v=B.f3T(k,m,s.c,n)
x=1
break
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$$0,w)},
$S:640}
B.e1x.prototype={
$2(d,e){return this.a.a1("feature_usage").ar(0,"id,scope_value").a8("user_id",this.b.a).a8("feature_key","favorito_"+this.c).bh(0,"scope_value",!0).bh(0,"id",!0).cP(d,e).aw(0,D.kD)},
$S:109}
B.e1y.prototype={
$1(d){var x=J.t(d,"scope_value")
x=x==null?null:J.a0(x)
return x==null?"":x},
$S:82}
B.e1z.prototype={
$1(d){return d.length!==0},
$S:1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.e1A,A.c3)
x(B.e1x,A.cn)
w(A.bD,[B.e1y,B.e1z])})()
var y={B:A.D("S<@,@>"),E:A.D("T"),q:A.D("cv<c>"),w:A.D("c"),b:A.D("@"),v:A.D("~")}};
(a=>{a["2Eejpii3z7BTgzAfaekbtz9LZdM="]=a.current})($__dart_deferred_initializers__);