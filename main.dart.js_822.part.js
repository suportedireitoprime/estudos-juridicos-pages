((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
f2S(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=A.ct(d,y.w)
for(x=J.af(e),w="favorito_"+f,v=y.B;x.t();){u=x.gC(x)
t=J.Q(u)
s=t.h(u,"user_id")
if((s==null?null:J.a_(s))!==g)continue
r=t.h(u,"dados")
if(!v.b(r))continue
s=J.Q(r)
q=s.h(r,"feature_key")
if((q==null?null:J.a_(q))!==w)continue
s=s.h(r,"scope_value")
p=s==null?null:J.a_(s)
if(p==null)p=""
if(p.length===0)continue
if(J.E(t.h(u,"acao"),"favorito_ligar"))o.E(0,p)
else if(J.E(t.h(u,"acao"),"favorito_desligar"))o.H(0,p)}return o},
VC(d,e,f,g,h){var x=0,w=A.m(y.v),v,u,t,s
var $async$VC=A.i(function(i,j){if(i===1)return A.j(j,w)
for(;;)switch(x){case 0:s=C.b5N()
if(s==null)u=null
else{s=s.gaP().e.a
u=s==null?null:s.r}if(u==null||h<=0){x=1
break}s=u.a
t=y.w
x=3
return A.b(C.ecw(A.a7(["acao","insert","tabela","study_sessions","user_id",s,"dados",A.a7(["user_id",s,"tabela_nome",g,"artigo_numero",d,"mode",f,"total",h,"correct",D.m.K(e,0,h)],t,y.E)],t,y.b)),$async$VC)
case 3:case 1:return A.k(v,w)}})
return A.l($async$VC,w)},
HH(d){var x=0,w=A.m(y.q),v,u,t,s,r
var $async$HH=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:s=C.b5N()
r=s==null
if(r)u=null
else{t=s.gaP().e.a
u=t==null?null:t.r}if(r||u==null){v=D.r
x=1
break}v=C.euf(new B.e0G(s,u,d),y.q)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$HH,w)},
e0G:function e0G(d,e,f){this.a=d
this.b=e
this.c=f},
e0D:function e0D(d,e,f){this.a=d
this.b=e
this.c=f},
e0E:function e0E(){},
e0F:function e0F(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[273],B)
C=c[291]
var z=a.updateTypes([])
B.e0G.prototype={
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
return A.b(A.h9(new B.e0D(p,o,s.c),null,1000),$async$$0)
case 8:r=e
p=J.bI(r,new B.e0E(),l).bI(0,new B.e0F())
k=A.ct(p,p.$ti.i("M.E"))
u=2
x=7
break
case 5:u=4
j=t.pop()
x=7
break
case 4:x=2
break
case 7:v=B.f2S(k,m,s.c,n)
x=1
break
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$$0,w)},
$S:592}
B.e0D.prototype={
$2(d,e){return this.a.a1("feature_usage").av(0,"id,scope_value").a8("user_id",this.b.a).a8("feature_key","favorito_"+this.c).bi(0,"scope_value",!0).bi(0,"id",!0).cO(d,e).aB(0,D.kF)},
$S:104}
B.e0E.prototype={
$1(d){var x=J.r(d,"scope_value")
x=x==null?null:J.a_(x)
return x==null?"":x},
$S:76}
B.e0F.prototype={
$1(d){return d.length!==0},
$S:1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.e0G,A.c3)
x(B.e0D,A.cj)
w(A.bA,[B.e0E,B.e0F])})()
var y={B:A.D("U<@,@>"),E:A.D("S"),q:A.D("cu<c>"),w:A.D("c"),b:A.D("@"),v:A.D("~")}};
(a=>{a["9pT1Wa5kSXOambo891LZ5SAm/s4="]=a.current})($__dart_deferred_initializers__);