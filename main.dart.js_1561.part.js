((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
eQk(d){var x,w,v,u,t=null,s=J.Q(d),r=s.h(d,"tabela_nome")
r=r==null?t:J.a0(r)
if(r==null)r=""
x=s.h(d,"artigo_numero")
x=x==null?t:J.a0(x)
if(x==null)x=""
w=s.h(d,"mode")
w=w==null?t:J.a0(w)
if(w==null)w=""
v=A.c8(s.h(d,"total"))
v=v==null?t:D.k.ab(v)
if(v==null)v=0
u=A.c8(s.h(d,"correct"))
u=u==null?t:D.k.ab(u)
if(u==null)u=0
s=s.h(d,"created_at")
s=s==null?t:J.a0(s)
s=A.eu(s==null?"":s)
return new B.l9(r,x,w,v,u,s==null?new A.aF(Date.now(),0,!1):s)},
e7h(d,e){var x
if(!y.j.b(d))return D.t
x=J.bI(d,new B.ba5(e),y.N).bI(0,new B.ba6())
x=A.I(x,x.$ti.i("N.E"))
return x},
eGu(d){var x,w,v=J.Q(d),u=v.h(d,"numero")
u=u==null?null:J.a0(u)
if(u==null)u=""
x=v.h(d,"rotulo")
x=x==null?null:J.a0(x)
w=v.h(d,"caput")
w=w==null?null:J.a0(w)
return new B.AC(u,x,w,B.e7h(v.h(d,"paragrafos"),"\xa7"),B.e7h(v.h(d,"incisos"),""),B.e7h(v.h(d,"alineas"),""))},
l9:function l9(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
IP:function IP(d,e){this.b=d
this.c=e},
AC:function AC(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ba5:function ba5(d){this.a=d},
ba6:function ba6(){},
ag6:function ag6(){},
bSu:function bSu(d,e){this.a=d
this.b=e},
bSs:function bSs(){},
bSq:function bSq(d,e){this.a=d
this.b=e},
bSr:function bSr(d,e,f){this.a=d
this.b=e
this.c=f},
bSt:function bSt(d){this.a=d}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[145],B)
C=c[737]
B.l9.prototype={}
B.IP.prototype={}
B.AC.prototype={}
B.ag6.prototype={
ga1u(){var x,w
try{x=$.b3().b
x===$&&A.e()
return x}catch(w){return null}},
Gs(){var x=0,w=A.m(y.M),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Gs=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:n=s.ga1u()
m=n
if(m==null)p=null
else{m=m.gaP().e.a
p=m==null?null:m.r}r=p
if(n==null||r==null){v=C.zk
x=1
break}u=4
x=7
return A.b(A.ha(new B.bSu(n,r),null,1000),$async$Gs)
case 7:q=e
m=J.bI(q,B.f6X(),y.k)
m=A.I(m,m.$ti.i("at.E"))
v=m
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=C.zk
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Gs,w)},
a8W(){var x=0,w=A.m(y.l),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a8W=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:n=s.ga1u()
m=n
if(m==null)p=null
else{m=m.gaP().e.a
p=m==null?null:m.r}r=p
if(n==null||r==null){v=C.G5
x=1
break}u=4
m=y.z
x=7
return A.b(n.fW("estatisticas_estudo",A.a7(["p_user_id",r.a],y.N,m),m),$async$a8W)
case 7:q=e
if(!y.j.b(q)){v=C.G5
x=1
break}m=J.bI(q,new B.bSs(),y.H)
m=A.I(m,m.$ti.i("at.E"))
v=m
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=C.G5
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$a8W,w)},
E5(d){return this.c0I(d)},
c0I(d){var x=0,w=A.m(y.G),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$E5=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:m=s.ga1u()
if(m==null){v=C.QG
x=1
break}r=new B.bSq(m,d)
u=4
x=7
return A.b(r.$1("numero, rotulo, caput, paragrafos, incisos, alineas"),$async$E5)
case 7:q=f
o=J.bI(q,B.ewS(),y.A)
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
return A.b(r.$1("numero, rotulo, caput"),$async$E5)
case 12:p=f
o=J.bI(p,B.ewS(),y.A)
o=A.I(o,o.$ti.i("at.E"))
v=o
x=1
break
u=3
x=11
break
case 9:u=8
k=t.pop()
v=C.QG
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
return A.l($async$E5,w)},
FF(d,e){return this.cfm(d,e)},
cfm(a1,a2){var x=0,w=A.m(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$FF=A.i(function(a3,a4){if(a3===1){t.push(a4)
x=u}for(;;)switch(x){case 0:e=s.ga1u()
d=e
if(d==null)h=null
else{d=d.gaP().e.a
h=d==null?null:d.r}r=h
if(e==null||r==null){v=!0
x=1
break}if(A.uf(r.z)){v=!0
x=1
break}u=4
x=7
return A.b(e.a1("profiles").ar(0,"is_premium, plano").a8("id",r.a).ec(),$async$FF)
case 7:q=a4
d=q
if(!A.e6c(d==null?null:J.t(d,"is_premium"))){d=q
if(d==null)d=null
else{d=J.t(d,"plano")
d=d==null?null:J.a0(d).length!==0}d=d===!0}else d=!0
if(d){v=!0
x=1
break}x=8
return A.b(e.a1("feature_limits").ar(0,"feature_key, limit_value, period, enabled").a8("feature_key","mapa_mental").ec(),$async$FF)
case 8:p=a4
if(p==null||!J.E(J.t(p,"enabled"),!0)){v=!0
x=1
break}d=J.t(p,"period")
g=d==null?null:J.a0(d)
o=g==null?"monthly":g
n=new A.aF(Date.now(),0,!1)
m=null
switch(o){case"daily":m=A.dV(A.d9(n),A.d5(n),A.dK(n),0,0,0)
break
case"monthly":m=A.dV(A.d9(n),A.d5(n),1,0,0,0)
break
default:m=A.dV(1970,1,1,0,0,0)
break}l=m
m=e.a1("feature_usage").ar(0,"id, ref_key, scope_value, used_at").a8("user_id",r.a).a8("feature_key","mapa_mental")
x=9
return A.b(A.jK(m.eD(m.eE("used_at","gte."+l.de().ck())),m.$ti.c),$async$FF)
case 9:k=a4
j=a1.d+"_"+a2
i=J.iR(k,new B.bSt(j))
if(!i){m=J.al(k)
d=A.c8(J.t(p,"limit_value"))
d=d==null?null:D.k.ab(d)
m=m>=(d==null?0:d)}else m=!1
if(m){v=!1
x=1
break}x=!i?10:11
break
case 10:m=y.N
x=12
return A.b(e.a1("feature_usage").eP(0,A.a7(["user_id",r.a,"feature_key","mapa_mental","scope_value",j,"ref_key",j],m,m)),$async$FF)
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
return A.l($async$FF,w)}}
var z=a.updateTypes(["IP(@)","l9(S<c,@>)","AC(S<c,@>)"])
B.ba5.prototype={
$1(d){var x,w,v,u,t
if(y.f.b(d)){x=J.Q(d)
w=x.h(d,"numero")
v=w==null?x.h(d,"letra"):w
if(v==null)v=""
w=x.h(d,"texto")
u=w==null?x.h(d,"caput"):w
if(u==null)u=""
t=D.b.p(J.a0(v))
return t.length===0?D.b.p(J.a0(u)):D.b.p(this.a+" "+t+" "+A.n(u))}return D.b.p(J.a0(d))},
$S:26}
B.ba6.prototype={
$1(d){return d.length!==0},
$S:1}
B.bSu.prototype={
$2(d,e){return this.a.a1("study_sessions").ar(0,"id,tabela_nome,artigo_numero,mode,total,correct,created_at").a8("user_id",this.b.a).bh(0,"created_at",!1).bh(0,"id",!1).cP(d,e)},
$S:29}
B.bSs.prototype={
$1(d){var x,w,v=A.bP(y.f.a(d),y.N,y.z),u=J.t(v,"tabela_nome"),t=u==null?null:J.a0(u),s=t==null?"":t
u=C.amx.h(0,s)
if(u==null)u=s
x=A.c8(J.t(v,"pct_acerto"))
x=x==null?null:D.k.ab(x)
if(x==null)x=0
w=A.c8(J.t(v,"total_questoes"))
if(w!=null)D.k.ab(w)
w=A.c8(J.t(v,"total_corretas"))
if(w!=null)D.k.ab(w)
w=A.c8(J.t(v,"total_sessoes"))
if(w!=null)D.k.ab(w)
return new B.IP(u,x)},
$S:z+0}
B.bSq.prototype={
$1(d){return A.ha(new B.bSr(this.a,this.b,d),null,400)},
$S:363}
B.bSr.prototype={
$2(d,e){return this.a.a1(this.b.d).ar(0,this.c).bh(0,"ordem_numero",!0).bh(0,"numero",!0).cP(d,e)},
$S:29}
B.bSt.prototype={
$1(d){var x=J.Q(d),w=this.a
return J.E(x.h(d,"ref_key"),w)||J.E(x.h(d,"scope_value"),w)},
$S:19};(function installTearOffs(){var x=a._static_1
x(B,"f6X","eQk",1)
x(B,"ewS","eGu",2)})();(function inheritance(){var x=a.inheritMany
x(A.T,[B.l9,B.IP,B.AC,B.ag6])
x(A.bD,[B.ba5,B.ba6,B.bSs,B.bSq,B.bSt])
x(A.cn,[B.bSu,B.bSr])})()
var y=(function rtii(){var x=A.D
return{A:x("AC"),H:x("IP"),G:x("K<AC>"),l:x("K<IP>"),M:x("K<l9>"),j:x("K<@>"),f:x("S<@,@>"),k:x("l9"),N:x("c"),y:x("C"),z:x("@")}})();(function constants(){var x=a.makeConstList
C.QG=x([],A.D("o<AC>"))
C.G5=x([],A.D("o<IP>"))
C.zk=x([],A.D("o<l9>"))
C.dh3={CF88_CONSTITUICAO_FEDERAL:0,CP_CODIGO_PENAL:1,CC_CODIGO_CIVIL:2,CPC_CODIGO_PROCESSO_CIVIL:3,CPP_CODIGO_PROCESSO_PENAL:4,CTN_CODIGO_TRIBUTARIO_NACIONAL:5,CDC_CODIGO_DEFESA_CONSUMIDOR:6,CLT_CONSOLIDACAO_LEIS_TRABALHO:7,CTB_CODIGO_TRANSITO_BRASILEIRO:8,ECA_ESTATUTO_CRIANCA_ADOLESCENTE:9,EI_ESTATUTO_IDOSO:10,EPD_ESTATUTO_PESSOA_DEFICIENCIA:11}
C.amx=new A.a6(C.dh3,["CF/88","C\xf3digo Penal","C\xf3digo Civil","CPC","CPP","CTN","CDC","CLT","CTB","ECA","Est. Idoso","EPD"],A.D("a6<c,c>"))
C.AN=new A.v(!0,D.a6,null,null,null,null,10,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["/IsLXFIR1ivmYglwvWOeqOgDfvM="]=a.current})($__dart_deferred_initializers__);