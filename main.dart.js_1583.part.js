((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
ePl(d){var x,w,v,u,t=null,s=J.Q(d),r=s.h(d,"tabela_nome")
r=r==null?t:J.a_(r)
if(r==null)r=""
x=s.h(d,"artigo_numero")
x=x==null?t:J.a_(x)
if(x==null)x=""
w=s.h(d,"mode")
w=w==null?t:J.a_(w)
if(w==null)w=""
v=A.c7(s.h(d,"total"))
v=v==null?t:D.k.ab(v)
if(v==null)v=0
u=A.c7(s.h(d,"correct"))
u=u==null?t:D.k.ab(u)
if(u==null)u=0
s=s.h(d,"created_at")
s=s==null?t:J.a_(s)
s=A.em(s==null?"":s)
return new B.la(r,x,w,v,u,s==null?new A.aD(Date.now(),0,!1):s)},
e6r(d,e){var x
if(!y.j.b(d))return D.t
x=J.bI(d,new B.ba3(e),y.N).bI(0,new B.ba4())
x=A.I(x,x.$ti.i("M.E"))
return x},
eFv(d){var x,w,v=J.Q(d),u=v.h(d,"numero")
u=u==null?null:J.a_(u)
if(u==null)u=""
x=v.h(d,"rotulo")
x=x==null?null:J.a_(x)
w=v.h(d,"caput")
w=w==null?null:J.a_(w)
return new B.AB(u,x,w,B.e6r(v.h(d,"paragrafos"),"\xa7"),B.e6r(v.h(d,"incisos"),""),B.e6r(v.h(d,"alineas"),""))},
la:function la(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
IP:function IP(d,e){this.b=d
this.c=e},
AB:function AB(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ba3:function ba3(d){this.a=d},
ba4:function ba4(){},
ag9:function ag9(){},
bSq:function bSq(d,e){this.a=d
this.b=e},
bSo:function bSo(){},
bSm:function bSm(d,e){this.a=d
this.b=e},
bSn:function bSn(d,e,f){this.a=d
this.b=e
this.c=f},
bSp:function bSp(d){this.a=d}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[145],B)
C=c[742]
B.la.prototype={}
B.IP.prototype={}
B.AB.prototype={}
B.ag9.prototype={
ga1t(){var x,w
try{x=$.b3().b
x===$&&A.e()
return x}catch(w){return null}},
Gv(){var x=0,w=A.m(y.M),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Gv=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:n=s.ga1t()
m=n
if(m==null)p=null
else{m=m.gaP().e.a
p=m==null?null:m.r}r=p
if(n==null||r==null){v=C.zj
x=1
break}u=4
x=7
return A.b(A.h9(new B.bSq(n,r),null,1000),$async$Gv)
case 7:q=e
m=J.bI(q,B.f5V(),y.k)
m=A.I(m,m.$ti.i("at.E"))
v=m
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=C.zj
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Gv,w)},
a8S(){var x=0,w=A.m(y.l),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a8S=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:n=s.ga1t()
m=n
if(m==null)p=null
else{m=m.gaP().e.a
p=m==null?null:m.r}r=p
if(n==null||r==null){v=C.G0
x=1
break}u=4
m=y.z
x=7
return A.b(n.h0("estatisticas_estudo",A.a7(["p_user_id",r.a],y.N,m),m),$async$a8S)
case 7:q=e
if(!y.j.b(q)){v=C.G0
x=1
break}m=J.bI(q,new B.bSo(),y.H)
m=A.I(m,m.$ti.i("at.E"))
v=m
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=C.G0
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$a8S,w)},
E9(d){return this.c0o(d)},
c0o(d){var x=0,w=A.m(y.G),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$E9=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:m=s.ga1t()
if(m==null){v=C.QB
x=1
break}r=new B.bSm(m,d)
u=4
x=7
return A.b(r.$1("numero, rotulo, caput, paragrafos, incisos, alineas"),$async$E9)
case 7:q=f
o=J.bI(q,B.evT(),y.A)
o=A.I(o,o.$ti.i("at.E"))
v=o
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
u=9
x=12
return A.b(r.$1("numero, rotulo, caput"),$async$E9)
case 12:p=f
o=J.bI(p,B.evT(),y.A)
o=A.I(o,o.$ti.i("at.E"))
v=o
x=1
break
u=3
x=11
break
case 9:u=8
k=t.pop()
v=C.QB
x=1
break
x=11
break
case 8:x=3
break
case 11:x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$E9,w)},
FJ(d,e){return this.cf1(d,e)},
cf1(a1,a2){var x=0,w=A.m(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$FJ=A.i(function(a3,a4){if(a3===1){t.push(a4)
x=u}for(;;)switch(x){case 0:e=s.ga1t()
d=e
if(d==null)h=null
else{d=d.gaP().e.a
h=d==null?null:d.r}r=h
if(e==null||r==null){v=!0
x=1
break}if(A.ud(r.z)){v=!0
x=1
break}u=4
x=7
return A.b(e.a1("profiles").av(0,"is_premium, plano").a8("id",r.a).ej(),$async$FJ)
case 7:q=a4
d=q
if(!A.e5m(d==null?null:J.r(d,"is_premium"))){d=q
if(d==null)d=null
else{d=J.r(d,"plano")
d=d==null?null:J.a_(d).length!==0}d=d===!0}else d=!0
if(d){v=!0
x=1
break}x=8
return A.b(e.a1("feature_limits").av(0,"feature_key, limit_value, period, enabled").a8("feature_key","mapa_mental").ej(),$async$FJ)
case 8:p=a4
if(p==null||!J.E(J.r(p,"enabled"),!0)){v=!0
x=1
break}d=J.r(p,"period")
g=d==null?null:J.a_(d)
o=g==null?"monthly":g
n=new A.aD(Date.now(),0,!1)
m=null
switch(o){case"daily":m=A.dE(A.cP(n),A.cK(n),A.dm(n),0,0,0)
break
case"monthly":m=A.dE(A.cP(n),A.cK(n),1,0,0,0)
break
default:m=A.dE(1970,1,1,0,0,0)
break}l=m
m=e.a1("feature_usage").av(0,"id, ref_key, scope_value, used_at").a8("user_id",r.a).a8("feature_key","mapa_mental")
x=9
return A.b(A.jT(m.ez(m.eB("used_at","gte."+l.d5().ce())),m.$ti.c),$async$FJ)
case 9:k=a4
j=a1.d+"_"+a2
i=J.iS(k,new B.bSp(j))
if(!i){m=J.am(k)
d=A.c7(J.r(p,"limit_value"))
d=d==null?null:D.k.ab(d)
m=m>=(d==null?0:d)}else m=!1
if(m){v=!1
x=1
break}x=!i?10:11
break
case 10:m=y.N
x=12
return A.b(e.a1("feature_usage").eP(0,A.a7(["user_id",r.a,"feature_key","mapa_mental","scope_value",j,"ref_key",j],m,m)),$async$FJ)
case 12:case 11:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t.pop()
v=!0
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$FJ,w)}}
var z=a.updateTypes(["IP(@)","la(U<c,@>)","AB(U<c,@>)"])
B.ba3.prototype={
$1(d){var x,w,v,u,t
if(y.f.b(d)){x=J.Q(d)
w=x.h(d,"numero")
v=w==null?x.h(d,"letra"):w
if(v==null)v=""
w=x.h(d,"texto")
u=w==null?x.h(d,"caput"):w
if(u==null)u=""
t=D.b.p(J.a_(v))
return t.length===0?D.b.p(J.a_(u)):D.b.p(this.a+" "+t+" "+A.n(u))}return D.b.p(J.a_(d))},
$S:25}
B.ba4.prototype={
$1(d){return d.length!==0},
$S:1}
B.bSq.prototype={
$2(d,e){return this.a.a1("study_sessions").av(0,"id,tabela_nome,artigo_numero,mode,total,correct,created_at").a8("user_id",this.b.a).bi(0,"created_at",!1).bi(0,"id",!1).cO(d,e)},
$S:28}
B.bSo.prototype={
$1(d){var x,w,v=A.bQ(y.f.a(d),y.N,y.z),u=J.r(v,"tabela_nome"),t=u==null?null:J.a_(u),s=t==null?"":t
u=C.amt.h(0,s)
if(u==null)u=s
x=A.c7(J.r(v,"pct_acerto"))
x=x==null?null:D.k.ab(x)
if(x==null)x=0
w=A.c7(J.r(v,"total_questoes"))
if(w!=null)D.k.ab(w)
w=A.c7(J.r(v,"total_corretas"))
if(w!=null)D.k.ab(w)
w=A.c7(J.r(v,"total_sessoes"))
if(w!=null)D.k.ab(w)
return new B.IP(u,x)},
$S:z+0}
B.bSm.prototype={
$1(d){return A.h9(new B.bSn(this.a,this.b,d),null,400)},
$S:327}
B.bSn.prototype={
$2(d,e){return this.a.a1(this.b.d).av(0,this.c).bi(0,"ordem_numero",!0).bi(0,"numero",!0).cO(d,e)},
$S:28}
B.bSp.prototype={
$1(d){var x=J.Q(d),w=this.a
return J.E(x.h(d,"ref_key"),w)||J.E(x.h(d,"scope_value"),w)},
$S:16};(function installTearOffs(){var x=a._static_1
x(B,"f5V","ePl",1)
x(B,"evT","eFv",2)})();(function inheritance(){var x=a.inheritMany
x(A.S,[B.la,B.IP,B.AB,B.ag9])
x(A.bA,[B.ba3,B.ba4,B.bSo,B.bSm,B.bSp])
x(A.cj,[B.bSq,B.bSn])})()
var y=(function rtii(){var x=A.D
return{A:x("AB"),H:x("IP"),G:x("L<AB>"),l:x("L<IP>"),M:x("L<la>"),j:x("L<@>"),f:x("U<@,@>"),k:x("la"),N:x("c"),y:x("C"),z:x("@")}})();(function constants(){var x=a.makeConstList
C.QB=x([],A.D("o<AB>"))
C.G0=x([],A.D("o<IP>"))
C.zj=x([],A.D("o<la>"))
C.dgW={CF88_CONSTITUICAO_FEDERAL:0,CP_CODIGO_PENAL:1,CC_CODIGO_CIVIL:2,CPC_CODIGO_PROCESSO_CIVIL:3,CPP_CODIGO_PROCESSO_PENAL:4,CTN_CODIGO_TRIBUTARIO_NACIONAL:5,CDC_CODIGO_DEFESA_CONSUMIDOR:6,CLT_CONSOLIDACAO_LEIS_TRABALHO:7,CTB_CODIGO_TRANSITO_BRASILEIRO:8,ECA_ESTATUTO_CRIANCA_ADOLESCENTE:9,EI_ESTATUTO_IDOSO:10,EPD_ESTATUTO_PESSOA_DEFICIENCIA:11}
C.amt=new A.a5(C.dgW,["CF/88","C\xf3digo Penal","C\xf3digo Civil","CPC","CPP","CTN","CDC","CLT","CTB","ECA","Est. Idoso","EPD"],A.D("a5<c,c>"))
C.AL=new A.u(!0,D.a6,null,null,null,null,10,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["6HcoHWuJnY+oyBLfcrunn2fnNTA="]=a.current})($__dart_deferred_initializers__);