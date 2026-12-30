((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
f0C(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=A.cs(d,y.w)
for(x=J.ag(e),w="favorito_"+f,v=y.B;x.t();){u=x.gC(x)
t=J.R(u)
s=t.h(u,"user_id")
if((s==null?null:J.a_(s))!==g)continue
r=t.h(u,"dados")
if(!v.b(r))continue
s=J.R(r)
q=s.h(r,"feature_key")
if((q==null?null:J.a_(q))!==w)continue
s=s.h(r,"scope_value")
p=s==null?null:J.a_(s)
if(p==null)p=""
if(p.length===0)continue
if(J.D(t.h(u,"acao"),"favorito_ligar"))o.E(0,p)
else if(J.D(t.h(u,"acao"),"favorito_desligar"))o.H(0,p)}return o},
Vz(d,e,f,g,h){var x=0,w=A.m(y.v),v,u,t,s
var $async$Vz=A.i(function(i,j){if(i===1)return A.j(j,w)
for(;;)switch(x){case 0:s=C.b5g()
if(s==null)u=null
else{s=s.gaP().e.a
u=s==null?null:s.r}if(u==null||h<=0){x=1
break}s=u.a
t=y.w
x=3
return A.b(C.eaQ(A.a6(["acao","insert","tabela","study_sessions","user_id",s,"dados",A.a6(["user_id",s,"tabela_nome",g,"artigo_numero",d,"mode",f,"total",h,"correct",D.m.K(e,0,h)],t,y.E)],t,y.b)),$async$Vz)
case 3:case 1:return A.k(v,w)}})
return A.l($async$Vz,w)},
HB(d){var x=0,w=A.m(y.q),v,u,t,s,r
var $async$HB=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:s=C.b5g()
r=s==null
if(r)u=null
else{t=s.gaP().e.a
u=t==null?null:t.r}if(r||u==null){v=D.r
x=1
break}v=C.esa(new B.e_5(s,u,d),y.q)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$HB,w)},
e_5:function e_5(d,e,f){this.a=d
this.b=e
this.c=f},
e_2:function e_2(d,e,f){this.a=d
this.b=e
this.c=f},
e_3:function e_3(){},
e_4:function e_4(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[261],B)
C=c[278]
var z=a.updateTypes([])
B.e_5.prototype={
$0(){var x=0,w=A.m(y.q),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.a
o=s.b
n=o.a
x=3
return A.b(C.a4D(p,n),$async$$0)
case 3:m=e
l=y.w
k=A.ar(l)
u=5
x=8
return A.b(A.fW(new B.e_2(p,o,s.c),null,1000),$async$$0)
case 8:r=e
p=J.bI(r,new B.e_3(),l).bI(0,new B.e_4())
k=A.cs(p,p.$ti.i("L.E"))
u=2
x=7
break
case 5:u=4
j=t.pop()
x=7
break
case 4:x=2
break
case 7:v=B.f0C(k,m,s.c,n)
x=1
break
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$$0,w)},
$S:635}
B.e_2.prototype={
$2(d,e){return this.a.a1("feature_usage").aB(0,"id,scope_value").ab("user_id",this.b.a).ab("feature_key","favorito_"+this.c).bi(0,"scope_value",!0).bi(0,"id",!0).cO(d,e).aH(0,D.ln)},
$S:110}
B.e_3.prototype={
$1(d){var x=J.v(d,"scope_value")
x=x==null?null:J.a_(x)
return x==null?"":x},
$S:77}
B.e_4.prototype={
$1(d){return d.length!==0},
$S:1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.e_5,A.c7)
x(B.e_2,A.cn)
w(A.bA,[B.e_3,B.e_4])})()
var y={B:A.G("U<@,@>"),E:A.G("T"),q:A.G("ct<c>"),w:A.G("c"),b:A.G("@"),v:A.G("~")}};
(a=>{a["JpjccsFedKuC0z4NPOXWagpihmk="]=a.current})($__dart_deferred_initializers__);