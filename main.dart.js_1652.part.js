((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,S,T,H,U,I,V,F,W,X,K,G,L,M,Y,N,O,Z,P,E,A_,B={
e60(d,e,f,g,h){return new B.aA3(g,d,h,f,e,null)},
aA3:function aA3(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.x=h
_.a=i},
m8(d){var x=d==null?null:C.b.p(J.a_(d))
return x==null?"":x},
eap(d){var x
if(typeof d=="number")x=C.k.aa(d)
else{x=A.b8(B.m8(d),null)
if(x==null)x=0}return x},
dOL(d){var x=A.ei(B.m8(d))
return x==null?null:x.hT()},
e2n(d){var x="Aberto"
switch(d){case"aberto":break
case"em_atendimento":x="Em atendimento"
break
case"aguardando_usuario":x="Aguardando pessoa"
break
case"resolvido":x="Resolvido"
break
case"fechado":x="Fechado"
break
default:break}return x},
f2K(d){var x
switch(d){case"resolvido":x=C.bw
break
case"fechado":x=C.a6
break
case"aguardando_usuario":x=C.ar
break
case"em_atendimento":x=C.cq
break
default:x=C.o
break}return x},
dSc(d){var x,w,v,u=d.toLowerCase()
for(x=0;x<24;++x){w="\xe1\xe0\xe2\xe3\xe4\xe9\xe8\xea\xeb\xed\xec\xee\xef\xf3\xf2\xf4\xf5\xf6\xfa\xf9\xfb\xfc\xe7\xf1"[x]
v="aaaaaeeeeiiiiooooouuuucn"[x]
u=A.a5(u,w,v)}return u},
ed3(d,e){var x=new B.e3m(B.dSc(d+" "+e)),w=y.s
if(x.$1(A.a(["pagamento","pix","cartao","assinatura","premium","plano","cobranca","reembolso","estorno"],w)))return"Pagamento e plano"
if(x.$1(A.a(["login","senha","entrar","acesso","conta","google","cadastro"],w)))return"Login e conta"
if(x.$1(A.a(["erro","nao abre","nao carrega","travou","bug","falha","quebrou"],w)))return"Erro no aplicativo"
if(x.$1(A.a(["audio","video","aula","lei","artigo","questao","flashcard","conteudo","livro"],w)))return"Conte\xfado"
if(x.$1(A.a(["sugestao","ideia","melhoria"],w)))return"Sugest\xe3o"
return"Outro assunto"},
e1Q(d){var x,w,v,u,t,s=36e8
if(D.we.k(0,d.r))return"Baixa"
x=B.dSc(d.f+" "+d.x)
w=C.c.aN(A.a(["urgente","pagamento","pix","nao consigo entrar","sem acesso","cobranca"],y.s),C.b.ge_(x))
v=d.w
if(v==null)v=d.Q
if(v==null)u=C.a_
else{t=Date.now()
u=new A.aL(t,0,!1).cL(v)}if(w||d.z>=3||C.m.ag(u.a,s)>=48)return"Alta"
if(d.z>0||C.m.ag(u.a,s)>=12)return"M\xe9dia"
return"Normal"},
ed4(d){var x,w,v
if(d==null)return"sem data registrada"
x=Date.now()
x=new A.aL(x,0,!1).cL(d).a
if(x<0||C.m.ag(x,6e7)<1)return"agora mesmo"
w=C.m.ag(x,6e7)
if(w<60)return"h\xe1 "+w+" min"
w=C.m.ag(x,36e8)
if(w<24)return"h\xe1 "+w+" h"
x=C.m.ag(x,864e8)
if(x<30)return x===1?"h\xe1 1 dia":"h\xe1 "+x+" dias"
v=C.m.ag(x,30)
return v===1?"h\xe1 1 m\xeas":"h\xe1 "+v+" meses"},
f5h(d,e){var x,w,v,u=C.b.p(d)
u=u.length!==0?u:C.b.p(e)
x=C.b.dv(u,A.V("[\\s@._-]+",!0,!1,!1,!1))
w=A.a3(x).i("W<1>")
v=A.I(new A.W(x,new B.dZq(),w),w.i("L.E"))
x=v.length
if(x===0)return"?"
if(x===1)return C.b.Z(C.c.gN(v),0,1).toUpperCase()
return(C.b.Z(C.c.gN(v),0,1)+C.b.Z(C.c.gam(v),0,1)).toUpperCase()},
e5k(d){var x,w,v,u,t,s,r="created_at",q="foto_url",p="telefone",o=J.R(d),n=B.m8(o.h(d,"id")),m=B.eap(o.h(d,"numero")),l=B.m8(o.h(d,"user_id")),k=B.m8(o.h(d,"email")),j=B.m8(o.h(d,"nome")),i=B.m8(o.h(d,"assunto")),h=B.m8(o.h(d,"status")).length===0?"aberto":B.m8(o.h(d,"status")),g=B.dOL(o.h(d,"ultima_mensagem_em"))
if(g==null)g=B.dOL(o.h(d,r))
x=B.m8(o.h(d,"ultima_mensagem_resumo"))
w=B.eap(o.h(d,"nao_lidas_usuario"))
v=B.eap(o.h(d,"nao_lidas_admin"))
u=B.dOL(o.h(d,r))
t=B.m8(o.h(d,q)).length!==0?B.m8(o.h(d,q)):B.m8(o.h(d,"avatar_url"))
if(B.m8(o.h(d,p)).length!==0)s=B.m8(o.h(d,p))
else s=B.m8(o.h(d,"celular")).length!==0?B.m8(o.h(d,"celular")):B.m8(o.h(d,"whatsapp"))
return new B.no(n,m,l,k,j,i,h,g,x,w,v,u,t,s,B.m8(o.h(d,"plano")))},
ejh(d){var x=J.R(d)
B.m8(x.h(d,"id"))
B.m8(x.h(d,"chamado_id"))
return new B.YT(B.m8(x.h(d,"autor_tipo")),B.m8(x.h(d,"mensagem")),B.dOL(x.h(d,"created_at")))},
ea_(d){var x,w
if(d==null)return""
x=new A.aL(Date.now(),0,!1)
w=C.b.aO(C.m.q(A.jq(d)),2,"0")+":"+C.b.aO(C.m.q(A.kS(d)),2,"0")
if(A.cO(d)===A.cO(x)&&A.cK(d)===A.cK(x)&&A.dk(d)===A.dk(x))return"Hoje, "+w
return C.b.aO(C.m.q(A.dk(d)),2,"0")+"/"+C.b.aO(C.m.q(A.cK(d)),2,"0")+"/"+A.cO(d)+", "+w},
eqk(d){var x
switch(d){case"Alta":x=C.o
break
case"M\xe9dia":x=C.ar
break
default:x=C.a6
break}return x},
e8a(d,e){return new B.CD(d,e,null)},
e3m:function e3m(d){this.a=d},
dZq:function dZq(){},
no:function no(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=q
_.ax=r},
YT:function YT(d,e,f){this.c=d
this.d=e
this.e=f},
afW:function afW(){this.a=null},
bTh:function bTh(){},
bTi:function bTi(){},
bTj:function bTj(d){this.a=d},
bTk:function bTk(d){this.a=d},
bTl:function bTl(d){this.a=d},
bTm:function bTm(d){this.a=d},
bTn:function bTn(d){this.a=d},
a21:function a21(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
c69:function c69(d,e){this.a=d
this.b=e},
aov:function aov(d,e){this.c=d
this.a=e},
aME:function aME(d,e){this.c=d
this.a=e},
c3O:function c3O(){},
Hh:function Hh(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
CD:function CD(d,e,f){this.c=d
this.e=e
this.a=f},
aqt:function aqt(d,e){var _=this
_.d=$
_.e=d
_.f=!0
_.r=null
_.w="abertos"
_.x=e
_.y=""
_.c=_.a=_.z=null},
dFJ:function dFJ(d){this.a=d},
dFK:function dFK(d){this.a=d},
dFL:function dFL(d,e){this.a=d
this.b=e},
dFM:function dFM(d){this.a=d},
dFN:function dFN(){},
dFO:function dFO(){},
dFP:function dFP(d){this.a=d},
dFS:function dFS(){},
dFT:function dFT(){},
dFU:function dFU(d){this.a=d},
dFV:function dFV(d){this.a=d},
dFX:function dFX(){},
dFW:function dFW(d){this.a=d},
dFQ:function dFQ(d){this.a=d},
dFR:function dFR(d){this.a=d},
dFI:function dFI(d,e){this.a=d
this.b=e},
dG1:function dG1(){},
dG2:function dG2(d){this.a=d},
dG4:function dG4(d){this.a=d},
dG_:function dG_(d,e){this.a=d
this.b=e},
dG3:function dG3(d){this.a=d},
dG0:function dG0(d){this.a=d},
dG5:function dG5(d,e){this.a=d
this.b=e},
dFZ:function dFZ(d,e){this.a=d
this.b=e},
dG6:function dG6(d){this.a=d},
dG8:function dG8(){},
dG7:function dG7(d,e){this.a=d
this.b=e},
dFY:function dFY(d,e){this.a=d
this.b=e},
UT:function UT(d,e){this.c=d
this.a=e},
aq4:function aq4(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=null},
drA:function drA(d){this.a=d},
drB:function drB(d){this.a=d},
drC:function drC(d){this.a=d},
Cs:function Cs(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apD:function apD(d,e,f){var _=this
_.d=$
_.e=d
_.f=e
_.r=$
_.w=f
_.x=!0
_.y=!1
_.c=_.a=_.Q=_.z=null},
d8z:function d8z(d){this.a=d},
d8B:function d8B(d){this.a=d},
d8C:function d8C(d,e,f){this.a=d
this.b=e
this.c=f},
d8D:function d8D(){},
d8E:function d8E(d){this.a=d},
d8H:function d8H(d){this.a=d},
d8F:function d8F(d){this.a=d},
d8G:function d8G(d){this.a=d},
d8A:function d8A(d,e){this.a=d
this.b=e},
d8J:function d8J(d){this.a=d},
d8I:function d8I(d){this.a=d},
d8K:function d8K(d,e){this.a=d
this.b=e},
d8L:function d8L(d){this.a=d},
d8M:function d8M(d){this.a=d},
a85:function a85(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aOi:function aOi(d,e,f,g){var _=this
_.e=_.d=$
_.b3$=d
_.b1$=e
_.bS$=f
_.b5$=g
_.c=_.a=null},
aVQ:function aVQ(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
asc:function asc(){}},D,Q,A0,A1,A2,A3,A4,A5,A6,R,A7,A8,A9,Aa,Ab,Ac
J=c[1]
A=c[0]
C=c[2]
S=c[305]
T=c[1125]
H=c[1029]
U=c[240]
I=c[254]
V=c[513]
F=c[689]
W=c[202]
X=c[291]
K=c[1006]
G=c[1106]
L=c[192]
M=c[1059]
Y=c[288]
N=c[206]
O=c[201]
Z=c[325]
P=c[166]
E=c[706]
A_=c[611]
B=a.updateHolder(c[14],B)
D=c[1123]
Q=c[369]
A0=c[308]
A1=c[590]
A2=c[303]
A3=c[290]
A4=c[311]
A5=c[310]
A6=c[309]
R=c[304]
A7=c[668]
A8=c[647]
A9=c[329]
Aa=c[1124]
Ab=c[572]
Ac=c[377]
B.aA3.prototype={
A(d){var x=this
return new B.a85(x.c,x.d,x.e,x.f,"Tentar de novo","Reconectando",x.x,220,null)},
gaq(){return this.e}}
B.no.prototype={}
B.YT.prototype={}
B.afW.prototype={
gDT(){var x,w=$.b4().b
w===$&&A.e()
w=w.gaP().e.a
x=w==null?null:w.r
if(x==null)throw A.y(A.aX("Entre na sua conta para falar com o suporte."))
return x.a},
Sq(d){return this.bN3(d)},
bN3(d){var x=0,w=A.m(y.H),v=1,u=[],t,s,r,q,p,o
var $async$Sq=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
r=$.b4().b
r===$&&A.e()
r=r.ax
r===$&&A.e()
q=y.N
x=6
return A.b(r.ro("suporte-email",A.a6(["chamado_id",d],q,q)),$async$Sq)
case 6:v=1
x=5
break
case 3:v=2
o=u.pop()
t=A.a2(o)
s=A.ak(o)
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$Sq,w)},
Ao(d){return this.cak(d)},
cak(c1){var x=0,w=A.m(y.a),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
var $async$Ao=A.i(function(c2,c3){if(c2===1){t.push(c3)
x=u}for(;;)switch(x){case 0:s.gDT()
j=$.b4().b
j===$&&A.e()
i=j.a1("suporte_chamados").aB(0,"id,numero,user_id,email,nome,assunto,status,ultima_mensagem_em,ultima_mensagem_resumo,nao_lidas_usuario,nao_lidas_admin,created_at")
x=3
return A.b((!c1?i.ab("user_id",s.gDT()):i).bi(0,"ultima_mensagem_em",!1).co(200),$async$Ao)
case 3:h=c3
j=y.G
g=A.a([],j)
for(f=y.f,e=J.fr(h,f),d=J.ag(e.a),e=e.$ti,a0=new A.hh(d,e.i("hh<1>")),e=e.c;a0.t();)g.push(B.e5k(e.a(d.gC(d))))
r=g
if(!c1||J.aq(r)===0){v=r
x=1
break}g=r
g=new A.ab(g,new B.bTh(),A.a3(g).i("ab<1,c>")).bI(0,new B.bTi())
g=A.cs(g,g.$ti.i("L.E"))
a1=A.I(g,A.M(g).c)
q=a1
if(J.aq(q)===0){v=r
x=1
break}g=y.N,a2=0
case 4:if(!(a2<5)){x=6
break}p=D.cGh[a2]
u=8
e=$.b4().b
e===$&&A.e()
e=e.a1("profiles").aB(0,p)
d=e.eP(e.eQ("id","in.("+e.o9(q)+")"))
x=11
return A.b(new A.kq(d.a,d.b,A.h3("supabase.postgrest"),e.$ti),$async$Ao)
case 11:o=c3
n=A.K(g,f)
for(e=J.fr(o,f),d=J.ag(e.a),e=e.$ti,a0=new A.hh(d,e.i("hh<1>")),e=e.c;a0.t();){m=e.a(d.gC(d))
a3=J.v(m,"id")
a3=a3==null?null:C.b.p(J.a_(a3))
if(a3==null)a3=""
J.rV(n,a3,new B.bTj(m))}l=A.a([],j)
for(e=r,d=e.length,a4=0;a4<e.length;e.length===d||(0,A.J)(e),++a4){k=e[a4]
a0=k
a3=J.v(n,k.c)
a3=a3==null?null:J.v(a3,"avatar_url")
a3=a3==null?null:C.b.p(J.a_(a3))
if(a3==null)a3=""
a5=J.v(n,k.c)
a5=a5==null?null:J.v(a5,"celular")
a5=a5==null?null:C.b.p(J.a_(a5))
if((a5==null?"":a5).length!==0){a5=J.v(n,k.c)
a5=a5==null?null:J.v(a5,"celular")
a5=a5==null?null:C.b.p(J.a_(a5))
if(a5==null)a5=""}else{a5=J.v(n,k.c)
a5=a5==null?null:J.v(a5,"whatsapp")
a5=a5==null?null:C.b.p(J.a_(a5))
if(a5==null)a5=""}a6=J.v(n,k.c)
a6=a6==null?null:J.v(a6,"plano")
a6=a6==null?null:C.b.p(J.a_(a6))
if((a6==null?"":a6).length!==0){a6=J.v(n,k.c)
a6=a6==null?null:J.v(a6,"plano")
a6=a6==null?null:C.b.p(J.a_(a6))
if(a6==null)a6=""}else{a6=J.v(n,k.c)
a6=J.D(a6==null?null:J.v(a6,"is_premium"),!0)?"Premium":""}a7=a0.a
a8=a0.b
a9=a0.c
b0=a0.d
b1=a0.e
b2=a0.f
b3=a0.r
b4=a0.w
b5=a0.x
b6=a0.y
b7=a0.z
b8=a0.Q
a3=a3.length!==0?a3:a0.as
a5=a5.length!==0?a5:a0.at
a0=a6.length!==0?a6:a0.ax
J.be(l,new B.no(a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,a3,a5,a0))}e=l
v=e
x=1
break
u=2
x=10
break
case 8:u=7
c0=t.pop()
x=5
break
x=10
break
case 7:x=2
break
case 10:case 5:++a2
x=4
break
case 6:v=r
x=1
break
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Ao,w)},
aaw(d){return this.cbc(d)},
cbc(d){var x=0,w=A.m(y.K),v,u=this,t,s,r,q,p
var $async$aaw=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u.gDT()
t=$.b4().b
t===$&&A.e()
x=3
return A.b(t.a1("suporte_mensagens").aB(0,"id,chamado_id,autor_tipo,mensagem,created_at").ab("chamado_id",d).bi(0,"created_at",!0).co(500),$async$aaw)
case 3:s=f
t=A.a([],y.R)
for(r=J.fr(s,y.f),q=J.ag(r.a),r=r.$ti,p=new A.hh(q,r.i("hh<1>")),r=r.c;p.t();)t.push(B.ejh(r.a(q.gC(q))))
v=t
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$aaw,w)},
a6w(d,e){return this.bZj(d,e)},
bZj(d,e){var x=0,w=A.m(y.w),v,u=this,t,s,r,q,p,o
var $async$a6w=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:u.gDT()
t=$.b4().b
t===$&&A.e()
s=y.z
q=B
p=A
o=y.f
x=3
return A.b(t.h9("suporte_abrir_chamado_estudos",A.a6(["p_assunto",d,"p_mensagem",e],y.N,s),s),$async$a6w)
case 3:r=q.e5k(p.bV(o.a(g),s,s))
u.Sq(r.a)
v=r
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$a6w,w)},
a8I(d,e){return this.c6d(d,e)},
c6d(d,e){var x=0,w=A.m(y.t),v,u=this,t,s,r,q,p,o,n,m,l
var $async$a8I=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:u.gDT()
t=$.b4().b
t===$&&A.e()
s=y.z
r=y.f
p=B
o=A
n=r
m=A
l=r
x=3
return A.b(t.h9("suporte_enviar_mensagem_estudos",A.a6(["p_chamado_id",d,"p_mensagem",e],y.N,s),s),$async$a8I)
case 3:q=p.ejh(o.bV(n.a(m.bV(l.a(g),s,s).h(0,"mensagem")),s,s))
u.Sq(d)
v=q
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$a8I,w)},
aar(d){return this.caY(d)},
caY(d){var x=0,w=A.m(y.H),v=this,u,t
var $async$aar=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:v.gDT()
u=$.b4().b
u===$&&A.e()
t=y.z
x=2
return A.b(u.h9("suporte_marcar_lido_estudos",A.a6(["p_chamado_id",d],y.N,t),t),$async$aar)
case 2:return A.k(null,w)}})
return A.l($async$aar,w)},
a6P(d,e){return this.c_3(d,e)},
c_3(d,e){var x=0,w=A.m(y.w),v,u=this,t,s,r,q,p
var $async$a6P=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:u.gDT()
t=$.b4().b
t===$&&A.e()
s=y.z
r=B
q=A
p=y.f
x=3
return A.b(t.h9("suporte_alterar_status_estudos",A.a6(["p_chamado_id",d,"p_status",e],y.N,s),s),$async$a6P)
case 3:v=r.e5k(q.bV(p.a(g),s,s))
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$a6P,w)},
cda(d){var x,w,v,u,t
this.abd()
try{v=$.b4().b
v===$&&A.e()
u=Date.now()
v=v.ch
v===$&&A.e()
this.a=v.Uu(0,"suporte-chamados-"+1000*u,C.xf).FB(new B.bTk(d),C.o3,"public","suporte_chamados").FB(new B.bTl(d),C.arW,"public","suporte_mensagens").Zc(0)}catch(t){x=A.a2(t)
w=A.ak(t)}},
cdb(d,e){var x,w,v,u,t
this.abd()
try{v=$.b4().b
v===$&&A.e()
u=Date.now()
v=v.ch
v===$&&A.e()
this.a=v.Uu(0,"suporte-conversa-"+d+"-"+1000*u,C.xf).aaX(new B.bTm(e),C.o3,new L.ZQ(M.Hy,"chamado_id",d),"public","suporte_mensagens").aaX(new B.bTn(e),C.arX,new L.ZQ(M.Hy,"id",d),"public","suporte_chamados").Zc(0)}catch(t){x=A.a2(t)
w=A.ak(t)}},
abd(){var x,w,v,u,t=this.a
this.a=null
if(t==null)return
try{v=$.b4().b
v===$&&A.e()
v=v.ch
v===$&&A.e()
v.xl(t)}catch(u){x=A.a2(u)
w=A.ak(u)}}}
B.a21.prototype={
A(d){var x=this,w=null,v=A.ae(d,C.by,y.l).w,u=y.p,t=A.a([A.d(x.c,w,1,C.x,w,w,D.e81,w,w,w)],u)
t.push(A.d(x.d,w,1,C.x,w,w,G.AO,w,w,w))
u=A.a([new A.dV(new B.c69(x,d),"Voltar",w),C.V,A.a1(A.w(t,C.n,w,C.d,C.e,0,C.j),1)],u)
t=x.f
if(t!=null)u.push(t)
return A.u(w,A.F(u,C.i,w,C.d,C.e,0,w),C.h,w,w,A9.lc,w,w,w,w,new A.P(16,v.r.b+8,16,12),w,w,w)},
gaq(){return this.c}}
B.aov.prototype={
A(d){var x,w=null,v=this.c,u=B.f2K(v),t=u.j(0.16),s=A.ah(u.j(0.55),1),r=A.q(999)
A:{if("em_atendimento"===v||"resolvido"===v){x=E.asq
break A}if("aguardando_usuario"===v){x=E.dz6
break A}if("fechado"===v){x=E.dz7
break A}x=E.asr
break A}return A.u(w,A.F(A.a([new P.ZH(x,9,w),C.aW,A.d(B.e2n(v),w,w,w,w,w,A.ad(w,w,u,w,w,w,w,w,"Barlow",w,w,12,w,w,C.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],y.p),C.i,w,C.d,C.F,0,w),C.h,w,w,new A.r(t,w,s,r,w,w,C.l),w,w,w,w,C.ND,w,w,w)}}
B.aME.prototype={
A(d){var x,w,v=null,u=this.c,t=u.as
t=C.b.R(t,"http")?t:""
x=t.length===0
w=x?v:new A.pb(t,1,v,C.cl)
x=x?v:new B.c3O()
return P.ei1(2.5,A3.Iq(C.b4,A.d(B.f5h(u.e,u.d),v,v,v,v,v,A.ad(v,v,C.a5,v,v,v,v,v,"Barlow",v,v,17.28,v,v,C.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),w,v,x,24),2,v,48)}}
B.Hh.prototype={
A(d){var x=null,w=this.d,v=w.j(0.14),u=A.ah(w.j(0.5),1),t=A.q(999),s=y.p,r=A.a([],s)
C.c.v(r,A.a([A.am(this.e,w,x,x,x,13),C.bC],s))
r.push(A.d(this.c,x,x,x,x,x,A.ad(x,x,w,x,x,x,x,x,"Barlow",x,x,11.5,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x))
return A.u(x,A.F(r,C.i,x,C.d,C.F,0,x),C.h,x,x,new A.r(v,x,u,t,x,x,C.l),x,x,x,x,C.nJ,x,x,x)}}
B.CD.prototype={
J(){return new B.aqt(D.cBa,new A.cq(C.b_,$.aB()))}}
B.aqt.prototype={
gqX(){var x=this.d
if(x===$){this.a.toString
x=this.d=new B.afW()}return x},
a2(){var x=this
x.a7()
x.DF()
x.gqX().cda(x.gaeU())},
m(){var x=this,w=x.z
if(w!=null)w.V(0)
w=x.x
w.a4$=$.aB()
w.Y$=0
x.gqX().abd()
x.a_()},
aeV(){var x=this.z
if(x!=null)x.V(0)
this.z=A.cD(C.hS,new B.dFJ(this))},
lW(d){return this.bm0(d)},
DF(){return this.lW(!1)},
bm0(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$lW=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(!d&&s.c!=null)s.l(new B.dFK(s))
u=4
x=7
return A.b(s.gqX().Ao(s.a.c),$async$lW)
case 7:r=f
if(s.c==null){x=1
break}s.l(new B.dFL(s,r))
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.a2(n)
p=A.ak(n)
if(s.c==null){x=1
break}s.l(new B.dFM(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$lW,w)},
bpa(d){var x=this.e
switch(d){case"abertos":x=J.bK(x,new B.dFN()).gD(0)
break
case"resolvido":x=J.bK(x,new B.dFO()).gD(0)
break
case"todos":x=J.aq(x)
break
default:x=J.bK(x,new B.dFP(d)).gD(0)
break}return x},
gbUk(){var x,w,v=this,u=v.w,t=v.e
switch(u){case"abertos":u=J.bK(t,new B.dFS())
u=A.I(u,u.$ti.i("L.E"))
break
case"resolvido":u=J.bK(t,new B.dFT())
u=A.I(u,u.$ti.i("L.E"))
break
case"todos":u=A.I(t,y.w)
break
default:u=J.bK(t,new B.dFU(v))
u=A.I(u,u.$ti.i("L.E"))
break}x=B.dSc(C.b.p(v.y))
if(x.length!==0){t=A.a3(u).i("W<1>")
w=A.I(new A.W(u,new B.dFV(x),t),t.i("L.E"))}else w=u
if(v.a.c)C.c.bg(w,new B.dFW(new B.dFX()))
return w},
gbUj(){return J.k0(this.e,0,new B.dFQ(this))},
J2(){var x=0,w=A.m(y.H),v,u=this,t,s
var $async$J2=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.b(A.af(s,!1).al(A.bm(new B.dFR(u),null,y.w)),$async$J2)
case 3:t=e
if(t==null||u.c==null){x=1
break}x=4
return A.b(u.lW(!0),$async$J2)
case 4:if(u.c==null){x=1
break}x=5
return A.b(u.JU(t),$async$J2)
case 5:case 1:return A.k(v,w)}})
return A.l($async$J2,w)},
JU(d){return this.bdk(d)},
bdk(d){var x=0,w=A.m(y.H),v=this,u
var $async$JU=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.af(u,!1).al(A.bm(new B.dFI(v,d),null,y.H)),$async$JU)
case 2:x=v.c!=null?3:4
break
case 3:x=5
return A.b(v.lW(!0),$async$JU)
case 5:case 4:return A.k(null,w)}})
return A.l($async$JU,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.gbUk(),i=l.a.c,h=i?k:new A.IT(D.bys,k,C.f,C.o,l.gbHV(),!0,C.Bg,D.egn,D.fl1),g=i?"Suporte":"Fale com o Suporte"
i=i?""+J.bK(l.e,new B.dG1()).gD(0)+" abertos, "+l.gbUj()+" n\xe3o lidas":"Chamados e conversa com a equipe"
x=l.a
w=x.e
v=A.bd(k,k,k,k,Q.a4S,k,k,new B.dG2(l),k,k,k,"Atualizar",k)
x=x.c?"Buscar nome, e-mail, telefone, assunto ou n\xfamero":"Buscar nos meus chamados"
u=l.y.length===0?k:A.bd(k,k,k,k,D.buR,k,k,new B.dG3(l),k,k,k,"Limpar busca",k)
u=A.d3(k,C.t,!1,k,!0,C.u,k,A.d5(),l.x,k,k,k,k,k,2,A.em(k,new A.cc(4,A.q(14),C.bo),k,k,k,k,k,k,!0,new A.cc(4,A.q(14),C.bo),k,k,k,k,k,C.y,!0,k,k,k,k,new A.cc(4,A.q(14),D.Kz),k,k,k,k,k,k,k,k,D.IP,x,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,Ac.vf,k,k,k,k,k,k,u,k,k,k,k,k,k),C.E,!0,k,k,!0,k,!1,k,C.aT,k,k,k,D.feo,k,k,k,k,k,1,k,k,!1,"\u2022",k,new B.dG4(l),k,k,k,!1,k,k,!1,k,!0,k,C.an,k,k,k,k,k,k,k,k,k,k,k,D.J1,!0,C.ah,k,C.b1,k,k,k,k)
x=y.p
t=A.a([],x)
for(s=y.O,r=0;r<6;++r){q=D.clZ[r]
p=q.a
o=A.d(q.b+" ("+l.bpa(p)+")",k,k,k,k,k,k,k,k,k)
n=l.w===p
m=n?C.f:C.a5
C.c.v(t,A.a([R.km(C.y,new A.z("suporte-triagem-"+p,s),o,k,new A.t(!0,m,k,"Barlow",k,k,k,C.q,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),new B.dG5(l,q),k,n,C.o,k,k,C.bo),C.N],x))}t=A.bv(!0,k,t,k,k,C.lo,k,k,C.a9,!1)
if(l.f)s=C.hr
else{s=l.r
if(s!=null)s=A.aR(new A.B(C.c5,B.e60(new B.dG6(l),C.o,"Confira a conex\xe3o e tente de novo.",!1,s),k),k,k,k)
else{s=j.length
if(s===0){s=l.a.c
p=s?"Nenhum chamado aqui.":"Nenhum chamado ainda."
p=A.aR(new A.B(C.lq,W.blh(C.o,s?"Quando algu\xe9m pedir ajuda, o chamado aparece aqui na hora.":"Toque em Novo chamado, conte o problema e acompanhe a conversa aqui.",120,p),k),k,k,k)
s=p}else s=U.aGs(A0.fX(!0,k,k,new B.dG7(l,j),s,k,D.b7s,k,k,C.C,new B.dG8(),!1),k,l.gbUi())}}return A.bC(k,C.M,A.w(A.a([new B.a21(g,i,w,v,k),new A.B(Q.DJ,u,k),new A.aa(k,52,t,k),A.a1(s,1)],x),C.i,k,C.d,C.e,0,C.j),k,h,k)}}
B.UT.prototype={
J(){var x=$.aB()
return new B.aq4(new A.cq(C.b_,x),new A.cq(C.b_,x))}}
B.aq4.prototype={
m(){var x=this.d,w=$.aB()
x.a4$=w
x.Y$=0
x=this.e
x.a4$=w
x.Y$=0
this.a_()},
aC_(d){var x=null
return A.em(x,new A.cc(4,A.q(12),C.bo),x,x,x,x,"",x,!0,new A.cc(4,A.q(12),C.bo),x,x,x,x,x,C.y,!0,x,x,x,x,new A.cc(4,A.q(12),D.Kz),x,x,x,x,x,x,x,x,D.IP,d,x,x,x,x,x,x,x,x,x,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)},
tM(){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$tM=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=C.b.p(r.d.a.a)
k=C.b.p(r.e.a.a)
if(J.aq(l)===0||J.aq(k)===0){r.c.a0(y.q).f.aQ(D.dWR)
x=1
break}r.l(new B.drA(r))
u=4
x=7
return A.b(r.a.c.a6w(l,k),$async$tM)
case 7:q=e
n=r.c
if(n==null){s=[1]
x=5
break}n.a0(y.q).f.aQ(A.cX(null,null,null,null,null,C.u,null,A.d("Chamado #"+q.b+" aberto. Enviamos a confirma\xe7\xe3o para seu e-mail.",null,null,null,null,null,null,null,null,null),null,C.ab,null,null,null,null,null,null,null,null,null,null))
n=r.c
n.toString
A.af(n,!1).aK(q)
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
p=A.a2(j)
o=A.ak(j)
n=r.c
if(n!=null)n.a0(y.q).f.aQ(D.dWh)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.drB(r))
x=s.pop()
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$tM,w)},
A(d){var x=this,w=null,v=y.p
return A.bC(w,C.M,A.w(A.a([D.foV,A.a1(A.dn(A.aR(new A.b6(Ab.BI,A.w(A.a([D.enh,C.ai,A.d3(w,C.t,!1,w,!0,C.u,w,A.d5(),x.d,w,w,w,w,w,2,x.aC_("Ex: Problema ao carregar artigos"),C.E,!0,w,w,!0,w,!1,w,C.aT,w,w,w,w,w,w,w,100,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.an,w,w,w,w,w,w,w,w,w,w,w,D.J1,!0,C.ah,w,C.b1,w,w,w,w),C.J,D.ejT,C.ai,A.d3(w,C.t,!1,w,!0,C.u,w,A.d5(),x.e,w,w,w,w,w,2,x.aC_("Descreva seu problema ou sugest\xe3o..."),C.E,!0,w,w,!0,w,!1,w,C.aT,w,w,w,w,w,w,w,4000,w,10,7,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.an,w,w,w,w,w,w,w,w,w,w,w,D.J1,!0,C.ah,w,C.b1,w,w,w,w),C.J,A.d8(new B.drC(x)),C.z,D.elG],v),C.as,w,C.d,C.e,0,C.j),w),w,w,w),w,C.E,w,C.ad,w,w,!1,C.C),1)],v),C.i,w,C.d,C.e,0,C.j),w,w,w)}}
B.Cs.prototype={
J(){return new B.apD(new A.cq(C.b_,$.aB()),A.iA(0,!0,null,null),D.cBb)}}
B.apD.prototype={
gqX(){var x,w=this.d
if(w===$){x=this.a.e
this.d=x
w=x}return w},
giZ(){var x=this.r
return x===$?this.r=this.a.c:x},
a2(){var x=this
x.a7()
x.DF()
x.gqX().cdb(x.giZ().a,x.gaeU())},
m(){var x=this,w=x.Q
if(w!=null)w.V(0)
x.gqX().abd()
w=x.e
w.a4$=$.aB()
w.Y$=0
x.f.m()
x.a_()},
aeV(){var x=this.Q
if(x!=null)x.V(0)
this.Q=A.cD(C.cR,new B.d8z(this))},
lW(d){return this.blS(d)},
DF(){return this.lW(!1)},
blS(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$lW=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(!d&&s.c!=null)s.l(new B.d8B(s))
u=4
n=s.gqX()
x=7
return A.b(n.aaw(s.giZ().a),$async$lW)
case 7:r=f
x=8
return A.b(n.Ao(s.a.d),$async$lW)
case 8:q=f
if(s.c==null){x=1
break}s.l(new B.d8C(s,r,q))
n.aar(s.giZ().a).bU(new B.d8D())
s.bQm()
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.a2(l)
o=A.ak(l)
if(s.c==null){x=1
break}s.l(new B.d8E(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$lW,w)},
bQm(){$.aO.p1$.push(new B.d8H(this))},
tM(){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l
var $async$tM=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:n=r.e
m=C.b.p(n.a.a)
if(J.aq(m)===0||r.y){x=1
break}r.l(new B.d8F(r))
u=4
x=7
return A.b(r.gqX().a8I(r.giZ().a,m),$async$tM)
case 7:n.cl(0,C.bO)
x=8
return A.b(r.lW(!0),$async$tM)
case 8:s.push(6)
x=5
break
case 4:u=3
l=t.pop()
q=A.a2(l)
p=A.ak(l)
n=r.c
if(n!=null)n.a0(y.q).f.aQ(D.dWd)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.d8G(r))
x=s.pop()
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$tM,w)},
Oc(d){return this.bfJ(d)},
bfJ(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Oc=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.gqX().a6P(s.giZ().a,d),$async$Oc)
case 7:r=f
if(s.c==null){x=1
break}s.l(new B.d8A(s,r))
s.c.a0(y.q).f.aQ(A.cX(null,null,null,null,null,C.u,null,A.d("Chamado #"+r.b+": "+B.e2n(d)+".",null,null,null,null,null,null,null,null,null),null,C.ab,null,null,null,null,null,null,null,null,null,null))
u=2
x=6
break
case 4:u=3
m=t.pop()
q=A.a2(m)
p=A.ak(m)
n=s.c
if(n!=null)n.a0(y.q).f.aQ(D.dX_)
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Oc,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.giZ(),i=l.giZ()
if(l.a.d){x=l.giZ()
w=l.giZ()
v=l.giZ().at.length===0?"":" \u2022 "+l.giZ().at
v=x.e+" \u2022 "+w.d+v
x=v}else x="Conversa com a equipe"
w=l.a.d?N.bEe(k,k,D.bwe,k,new B.d8I(l),new B.d8J(l),"Status do chamado",y.N):k
v=y.p
u=A.a([new B.aov(l.giZ().r,k),new B.Hh(B.ed3(l.giZ().f,l.giZ().x),C.cq,H.P0,k)],v)
if(l.a.d)u.push(new B.Hh("Prioridade "+B.e1Q(l.giZ()),B.eqk(B.e1Q(l.giZ())),C.rl,k))
if(l.a.d&&l.giZ().ax.length!==0)u.push(new B.Hh(l.giZ().ax,C.ar,C.he,k))
u=A.cE(C.aG,u,C.fn,k,6,6)
t=B.ea_(l.giZ().Q)
s=B.ed4(l.giZ().Q)
r=l.giZ().r==="fechado"&&!l.a.d?"Chamado fechado. Abra um novo chamado se precisar.":"Mensagens novas aparecem aqui na hora."
r=A.a([u,C.L,A.d("Aberto em "+t+" ("+s+"). "+r,k,k,k,k,k,D.axR,k,k,k)],v)
if(l.a.d){u=A.a([],v)
for(t=y.O,q=0;q<4;++q){p=D.cQi[q]
s=A.d(B.e2n(p),k,k,k,k,k,k,k,k,k)
o=l.r
if(o===$){o=l.r=l.a.c
n=o}else n=o
m=n.r===p?C.f:C.a5
u.push(R.km(C.y,new A.z("suporte-triagem-interna-"+p,t),s,k,new A.t(!0,m,k,"Barlow",k,k,12.5,C.q,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),new B.d8K(l,p),k,o.r===p,C.o,k,k,C.bo))}C.c.v(r,A.a([C.Z,D.eig,C.ai,A.cE(C.aG,u,C.aX,k,6,6)],v))}u=A.w(r,C.n,k,C.d,C.e,0,C.j)
if(l.x)t=C.hr
else{t=l.z
t=t!=null?A.aR(new A.B(C.c5,B.e60(new B.d8L(l),C.o,"Confira a conex\xe3o e tente de novo.",!1,t),k),k,k,k):A.jR(!0,k,l.f,new B.d8M(l),J.aq(l.w),k,k,k,Aa.a1c,k,k,C.C)}t=A.a1(t,1)
s=l.a.d||l.giZ().r!=="fechado"
r=l.a.d?"Responder como equipe...":"Escreva sua mensagem..."
s=A.a1(A.d3(k,C.t,!1,k,!0,C.u,k,A.d5(),l.e,k,k,k,k,k,2,A.em(k,new A.cc(4,A.q(18),C.bo),k,k,k,k,"",k,!0,new A.cc(4,A.q(18),C.bo),k,k,k,k,k,C.b4,!0,k,k,k,k,new A.cc(4,A.q(18),D.Kz),k,k,k,k,k,k,k,k,D.IP,r,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),C.E,!0,k,k,!0,s,!1,k,C.aT,k,k,k,D.fgz,k,k,k,4000,k,5,1,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,C.an,k,k,k,k,k,k,k,k,k,k,k,D.J1,!0,C.ah,k,C.b1,k,C.Uo,k,k),1)
r=l.y
m=r?F.uQ:F.r7
return A.bC(k,C.M,A.w(A.a([new B.a21("#"+j.b+" "+i.f,x,k,w,k),new A.B(A_.a1d,u,k),t,A.cp(!0,A.u(k,A.F(A.a([s,C.N,I.Wn(50,r?k:l.gamv(),C.o,m,D.fl0,104,"Enviar")],v),C.dg,k,C.d,C.e,0,k),C.h,k,k,A8.KP,k,k,k,k,D.b6_,k,k,k),C.W,!1)],v),C.i,k,C.d,C.e,0,C.j),k,k,k)}}
B.a85.prototype={
J(){return new B.aOi(A.ar(y.y),null,1,!1)}}
B.aOi.prototype={
gSd(){var x,w=this,v=w.d
if(v===$){x=A.bJ(null,A1.fR,T.MQ,1,w.a.c?1:0,w)
w.d!==$&&A.aW()
w.d=x
v=x}return v},
gagq(){var x,w=this,v=w.e
if(v===$){x=A.bJ(null,C.nz,null,1,null,w)
w.e!==$&&A.aW()
w.e=x
v=x}return v},
ah(){this.b8P()
var x=this.c
x.toString
X.q7(x,this.gagq(),0)},
aI(d){var x,w=this
w.aS(d)
if(d.c===w.a.c)return
x=w.c
x.toString
x=A.bO(x,C.ak)
x=x==null?null:x.ax
if(x===!0){x=w.gSd()
x.sB(0,w.a.c?1:0)}else if(w.a.c)w.gSd().c9(0)
else w.gSd().ds(0)},
m(){this.gSd().m()
this.gagq().m()
this.b8Q()},
A(d){var x,w,v=this,u=null,t=A.aw(d).ax,s=S.ij(d,C.qV),r=v.a.y,q=v.gSd(),p=v.gagq(),o=v.a.x,n=t.k3
r=A.cF(u,u,u,new B.aVQ(q,p,o,n,new A.le(A.a([q,p],y.U))),new A.al(r,r*0.42))
p=A.d(v.a.e,u,u,u,u,u,A.ad(u,u,n,u,u,u,u,u,u,u,u,21,u,u,C.al,u,u,!0,u,-0.3,u,u,u,u,u,u),C.I,u,u)
q=v.a.f
o=t.rx
q=A.d(q,u,u,u,u,u,A.ad(u,u,o==null?n:o,u,u,u,u,u,u,u,u,15,u,u,u,u,1.4,!0,u,u,u,u,u,u,u,u),C.I,u,u)
o=v.a
o=o.c?u:o.d
n=A.c_(u,u,u,u,u,u,u,D.dTS,u,u,u,u,u,u)
x=v.a
w=x.c
x=w?x.w:x.r
return A.w(A.a([new A.eL(!0,new A.da(r,u),u),C.bz,p,C.ai,q,C.bz,A.cM(new A.fc(A.d(x,new A.z(w,y.j),u,u,u,u,u,u,u,u),s,u,C.ac,C.ac,A.oI(),A.hW(),u),u,o,n)],y.p),C.i,u,C.d,C.F,0,C.j)}}
B.aVQ.prototype={
aj(b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null,a9=b5.a,b0=b5.b,b1=b0*0.52,b2=a7.b,b3=b2.Q
b3===$&&A.e()
x=b2.x
if(b3===C.fq){x===$&&A.e()
w=1-V.TV.a8(0,1-x)}else{x===$&&A.e()
w=D.b22.a8(0,x)}b3=a7.c
x=b3.x
x===$&&A.e()
x=Math.sin(x*3.141592653589793*2)
b2=b2.x
b2===$&&A.e()
v=$.as()
u=A.aD()
u.b=C.aC
u.c=b0*0.075
u.d=C.b7
t=a7.d
u.r=t.gB(t)
s=A.aD()
t=a7.e
s.r=t.gB(0)
r=a9/2
q=a9*0.16*(1-w)/2
p=r+q
o=r-q
n=1-C.k.K(w,0,1)
q=b0*0.05
m=b1+(q+x*b0*0.02)*n
v=v.r
x=y.v
l=new A.bo(v,C.a8,a8,a8,A.a([],x))
l.I(new A.ci(0,b0*0.82))
r=b0*0.42
l.I(new A.hc(a9*0.12,b0*0.95,a9*0.14,m,o-r,m))
b4.b6(l,u)
k=b4.c
J.bF(k.save())
k.translate(o,m)
b4.h8(0,0.09*n)
j=A.aD()
j.r=A.aH(t,D.aTG,0.6).gB(0)
j.c=b0*0.06
j.d=C.b7
t=-b0
i=t*0.05
h=t*0.1
g=b0*0.14
b4.bR(new A.x(i,h),new A.x(g,h),j)
h=b0*0.1
b4.bR(new A.x(i,h),new A.x(g,h),j)
g=b0*0.2
i=b0*0.16
b4.b9(A.qg(new A.ac(t*0.42,t*0.2,t*0.02,g),new A.ao(i,i),new A.ao(q,q),new A.ao(i,i),new A.ao(q,q)),s)
k.restore()
f=new A.bo(v,C.a8,a8,a8,A.a([],x))
f.I(new A.ci(p+r,b1))
f.I(new A.hc(a9*0.86,b1,a9*0.88,h,a9,g))
b4.b6(f,u)
h=b0*0.18
b4.b9(A.qg(new A.ac(p+b0*0.02,t*0.23+b1,p+b0*0.44,b0*0.23+b1),new A.ao(q,q),new A.ao(h,h),new A.ao(q,q),new A.ao(h,h)),s)
if(b2===1)for(b2=[new A.X(l,0),new A.X(f,0.5)],x=b2.length,v=b0*0.028,t=y.Y,r=y.L,e=0;e<x;++e){q=b2[e]
d=q.a
a0=new A.oh(new A.bo(d.a,d.b,d.c,d.d,A.iw(d.r,!0,t)),!1,A.a([],r))
if(!a0.t())A.az(A.df())
a1=a0.gC(0)
a2=C.k.a3(b3.x*2+q.b,1)
q=a1.a
k=a1.b
q.hh()
i=q.e
h=i[k].b
h===$&&A.e()
h=h.a.length()
q.hh()
a3=i[k].N2(h*a2)
q=new A.cG(C.aH,C.ay,C.aP,C.aS,C.aK)
q.r=C.f.gB(0)
b4.aX(a3.a,v,q)}else if(w<0.4){a4=D.bCL.a8(0,b3.x)
if(a4>0&&a4<1){a5=A.aD()
a5.r=E.a_G.j(1-a4).gB(0)
a5.c=b0*0.032
a5.d=C.b7
for(b2=o+g,b3=0.05+0.1*a4,e=0;e<3;++e){a6=D.cP1[e]
x=Math.cos(a6)*b0
v=Math.sin(a6)*b0
t=0.1+0.16*Math.sqrt(a4)
b4.bR(new A.x(b2+x*b3,m+v*b3),new A.x(b2+x*t,m+v*t),a5)}}}},
bl(d){return!d.d.u(0,this.d)||!d.e.u(0,this.e)}}
B.asc.prototype={
aT(){var x=this
x.ba()
x.dR()
x.b3$.ar(0,x.gdS())},
ah(){var x,w,v,u,t=this
t.b4()
x=t.c
x.toString
t.bS$=A4.fn(x)
x=t.c
x.toString
w=A5.fu(x)
if(t.b5$&&!w)for(x=t.b3$,x=A.ce(x,x.r,A.M(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b5$=w},
m(){var x=this,w=x.b1$
if(w!=null)w.T(0,x.gdH())
x.b1$=null
x.a_()}}
var z=a.updateTypes(["C(no)","a9<~>()","~()","c(no)","a9<~>({silencioso:C})","p(no)","p(no,no)","p(p,no)","UT(A)","Cs(A)","w0(A,aE)","N<tu<c>>(A)","XI(A,p)"])
B.e3m.prototype={
$1(d){return C.c.aN(d,C.b.ge_(this.a))},
$S:153}
B.dZq.prototype={
$1(d){return d.length!==0},
$S:1}
B.bTh.prototype={
$1(d){return d.c},
$S:z+3}
B.bTi.prototype={
$1(d){return d.length!==0},
$S:1}
B.bTj.prototype={
$0(){return this.a},
$S:1587}
B.bTk.prototype={
$1(d){return this.a.$0()},
$S:161}
B.bTl.prototype={
$1(d){return this.a.$0()},
$S:161}
B.bTm.prototype={
$1(d){return this.a.$0()},
$S:161}
B.bTn.prototype={
$1(d){return this.a.$0()},
$S:161}
B.c69.prototype={
$0(){return A2.oJ(this.b,this.a.e)},
$S:0}
B.c3O.prototype={
$2(d,e){},
$S:84}
B.dFJ.prototype={
$0(){var x=this.a
if(x.c!=null)x.lW(!0)},
$S:0}
B.dFK.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
B.dFL.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1
x.r=null},
$S:0}
B.dFM.prototype={
$0(){var x=this.a
x.f=!1
x.r="N\xe3o foi poss\xedvel carregar os chamados. Toque para tentar de novo."},
$S:0}
B.dFN.prototype={
$1(d){return!D.we.k(0,d.r)},
$S:z+0}
B.dFO.prototype={
$1(d){return D.we.k(0,d.r)},
$S:z+0}
B.dFP.prototype={
$1(d){return d.r===this.a},
$S:z+0}
B.dFS.prototype={
$1(d){return!D.we.k(0,d.r)},
$S:z+0}
B.dFT.prototype={
$1(d){return D.we.k(0,d.r)},
$S:z+0}
B.dFU.prototype={
$1(d){return d.r===this.a.w},
$S:z+0}
B.dFV.prototype={
$1(d){var x=d.f
return C.b.k(B.dSc("#"+d.b+" "+d.e+" "+d.d+" "+d.at+" "+x+" "+B.ed3(x,d.x)+" "+d.ax),this.a)},
$S:z+0}
B.dFX.prototype={
$1(d){var x
switch(B.e1Q(d)){case"Alta":x=0
break
case"M\xe9dia":x=1
break
default:x=2
break}return x},
$S:z+5}
B.dFW.prototype={
$2(d,e){var x,w,v=this.a,u=J.qM(v.$1(d),v.$1(e))
if(u!==0)return u
x=C.m.ac(e.z,d.z)
if(x!==0)return x
v=e.w
if(v==null)v=A.dv(2000,1,1,0,0,0)
w=d.w
return v.ac(0,w==null?A.dv(2000,1,1,0,0,0):w)},
$S:z+6}
B.dFQ.prototype={
$2(d,e){return d+(this.a.a.c?e.z:e.y)},
$S:z+7}
B.dFR.prototype={
$1(d){return new B.UT(this.a.gqX(),null)},
$S:z+8}
B.dFI.prototype={
$1(d){var x=this.a
return new B.Cs(this.b,x.a.c,x.gqX(),null)},
$S:z+9}
B.dG1.prototype={
$1(d){return!D.we.k(0,d.r)},
$S:z+0}
B.dG2.prototype={
$0(){this.a.DF()
return null},
$S:0}
B.dG4.prototype={
$1(d){var x=this.a
return x.l(new B.dG_(x,d))},
$S:2}
B.dG_.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.dG3.prototype={
$0(){var x=this.a
return x.l(new B.dG0(x))},
$S:0}
B.dG0.prototype={
$0(){var x=this.a
x.x.cl(0,C.bO)
x.y=""},
$S:0}
B.dG5.prototype={
$1(d){var x=this.a
return x.l(new B.dFZ(x,this.b))},
$S:7}
B.dFZ.prototype={
$0(){return this.a.w=this.b.a},
$S:0}
B.dG6.prototype={
$0(){this.a.DF()
return null},
$S:0}
B.dG8.prototype={
$2(d,e){return C.Z},
$S:11}
B.dG7.prototype={
$2(d,e){var x,w,v,u=null,t=this.b[e],s=this.a,r=s.a.c?t.z:t.y,q=B.e1Q(t),p=A.q(16),o=A.q(16),n=y.p,m=A.a([],n)
if(s.a.c)C.c.v(m,A.a([new B.aME(t,u),C.V],n))
x=A.a([A.d(s.a.c&&t.e.length!==0?t.e:"#"+t.b+" "+t.f,u,1,C.x,u,u,D.e7x,u,u,u)],n)
if(s.a.c){w=A.a([C.aN,A.d(t.d,u,1,C.x,u,u,G.AO,u,u,u)],n)
v=t.at
if(v.length!==0)w.push(A.d(v,u,1,C.x,u,u,G.AO,u,u,u))
C.c.v(x,w)}m.push(A.a1(A.w(x,C.n,u,C.d,C.e,0,C.j),1))
m.push(C.N)
x=A.a([new B.aov(t.r,u)],n)
if(r>0)C.c.v(x,A.a([C.ai,O.ekY(C.o,D.bAR,r),C.aN,A.d(""+r+" n\xe3o lidas",u,u,u,u,u,G.axn,u,u,u)],n))
m.push(A.w(x,C.dg,u,C.d,C.e,0,C.j))
m=A.F(m,C.n,u,C.d,C.e,0,u)
x=t.f
w=A.d("#"+t.b+" "+x,u,2,C.x,u,u,D.ec9,u,u,u)
v=t.x
x=A.a([new B.Hh(B.ed3(x,v),C.cq,H.P0,u)],n)
if(s.a.c)x.push(new B.Hh("Prioridade "+q,B.eqk(q),C.rl,u))
if(s.a.c&&t.ax.length!==0)x.push(new B.Hh(t.ax,C.ar,C.he,u))
m=A.a([m,C.Z,w,C.L,A.cE(C.aG,x,C.aX,u,6,6)],n)
if(v.length!==0)C.c.v(m,A.a([C.L,A.d(v,u,2,C.x,u,u,D.IP,u,u,u)],n))
m.push(C.Z)
x=t.Q
m.push(A.cE(C.aG,A.a([A.d("Aberto em "+B.ea_(x)+" ("+B.ed4(x)+")",u,u,u,u,u,D.eax,u,u,u),A.d("\xdaltima mensagem "+B.ed4(t.w),u,u,u,u,u,D.axR,u,u,u)],n),C.aX,u,4,14))
return A.b3(!1,C.H,!0,u,A.aG(!1,o,!0,new A.B(C.ad,A.w(m,C.n,u,C.d,C.e,0,C.j),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,new B.dFY(s,t),u,u,u,u,u,u,u),C.h,C.y,0,u,u,new A.bi(p,C.bo),u,u,C.U)},
$S:73}
B.dFY.prototype={
$0(){this.a.JU(this.b)
return null},
$S:0}
B.drA.prototype={
$0(){return this.a.f=!0},
$S:0}
B.drB.prototype={
$0(){return this.a.f=!1},
$S:0}
B.drC.prototype={
$2(d,e){var x=this.a,w=x.f,v=w?F.uQ:F.r7
x=w?null:x.gamv()
return I.Wn(52,x,C.o,v,null,e.b,"Abrir chamado")},
$S:z+10}
B.d8z.prototype={
$0(){var x=this.a
if(x.c!=null)x.lW(!0)},
$S:0}
B.d8B.prototype={
$0(){var x=this.a
x.x=!0
x.z=null},
$S:0}
B.d8C.prototype={
$0(){var x,w,v,u,t=this.a
t.w=this.b
for(w=J.ag(this.c);w.t();){x=w.gC(w)
v=x.a
u=t.r
if(v===(u===$?t.r=t.a.c:u).a)t.r=x}t.x=!1
t.z=null},
$S:0}
B.d8D.prototype={
$2(d,e){},
$S:22}
B.d8E.prototype={
$0(){var x=this.a
x.x=!1
x.z="N\xe3o foi poss\xedvel carregar a conversa."},
$S:0}
B.d8H.prototype={
$1(d){var x=this.a.f,w=x.f
if(w.length===0)return
w=C.c.gdm(w).Q
w.toString
x.fn(w,C.ce,C.ha)},
$S:5}
B.d8F.prototype={
$0(){return this.a.y=!0},
$S:0}
B.d8G.prototype={
$0(){return this.a.y=!1},
$S:0}
B.d8A.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.d8J.prototype={
$1(d){this.a.Oc(d)
return null},
$S:2}
B.d8I.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=A.a([],y.X)
for(x=y.N,w=this.a,v=y.p,u=0;u<5;++u){t=D.cwB[u]
s=A.a([],v)
r=w.r
if((r===$?w.r=w.a.c:r).r===t)s.push(D.bAt)
r=w.r
if((r===$?w.r=w.a.c:r).r===t)s.push(C.N)
s.push(A.d(B.e2n(t),q,q,q,q,q,q,q,q,q))
p.push(N.bEi(A.F(s,C.i,q,C.d,C.e,0,q),t,x))}return p},
$S:z+11}
B.d8K.prototype={
$1(d){this.a.Oc(this.b)
return null},
$S:7}
B.d8L.prototype={
$0(){this.a.DF()
return null},
$S:0}
B.d8M.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o=this.a,n=J.v(o.w,e),m=o.a.d,l=n.c,k=m?l==="admin":l==="usuario"
if(l==="admin")x="Equipe Estudos Jur\xeddicos"
else x=m?o.giZ().e:"Voc\xea"
o=k?C.aE:C.a2
m=A.ae(d,C.Y,y.l).w
l=k?C.o:C.y
w=A.ah(k?C.o:C.a0,1)
v=k?16:4
u=k?4:16
t=A.d(x,p,p,p,p,p,A.ad(p,p,k?C.b8:C.a6,p,p,p,p,p,"Barlow",p,p,12,p,p,C.q,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
s=Y.jv(n.d,p,p,D.e7m,p)
r=B.ea_(n.e)
q=y.p
return O.e5Z(A.a([new A.bM(o,p,p,A.u(p,A.w(A.a([t,C.cu,s,C.aa,A.d(r,p,p,p,p,p,A.ad(p,p,k?C.b8:C.a6,p,p,p,p,p,"Barlow",p,p,11,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],q),C.n,p,C.d,C.e,0,C.j),C.h,p,new A.aE(0,m.a.a*0.82,0,1/0),new A.r(l,p,w,new A.aC(C.eR,C.eR,new A.ao(v,v),new A.ao(u,u)),p,p,C.l),p,p,p,C.bl,D.b6i,p,p,p),p)],q))},
$S:z+12};(function aliases(){var x=B.asc.prototype
x.b8P=x.ah
x.b8Q=x.m})();(function installTearOffs(){var x=a._instance_0u,w=a.installInstanceTearOff
var v
x(v=B.aqt.prototype,"gaeU","aeV",2)
w(v,"gbUi",0,0,null,["$1$silencioso","$0"],["lW","DF"],4,0,0)
x(v,"gbHV","J2",1)
x(B.aq4.prototype,"gamv","tM",1)
x(v=B.apD.prototype,"gaeU","aeV",2)
x(v,"gamv","tM",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.S,[B.aA3,B.a21,B.aov,B.aME,B.Hh])
w(A.bA,[B.e3m,B.dZq,B.bTh,B.bTi,B.bTk,B.bTl,B.bTm,B.bTn,B.dFN,B.dFO,B.dFP,B.dFS,B.dFT,B.dFU,B.dFV,B.dFX,B.dFR,B.dFI,B.dG1,B.dG4,B.dG5,B.d8H,B.d8J,B.d8I,B.d8K])
w(A.T,[B.no,B.YT,B.afW])
w(A.c7,[B.bTj,B.c69,B.dFJ,B.dFK,B.dFL,B.dFM,B.dG2,B.dG_,B.dG3,B.dG0,B.dFZ,B.dG6,B.dFY,B.drA,B.drB,B.d8z,B.d8B,B.d8C,B.d8E,B.d8F,B.d8G,B.d8A,B.d8L])
w(A.cn,[B.c3O,B.dFW,B.dFQ,B.dG8,B.dG7,B.drC,B.d8D,B.d8M])
w(A.Q,[B.CD,B.UT,B.Cs,B.a85])
w(A.Z,[B.aqt,B.aq4,B.apD,B.asc])
v(B.aOi,B.asc)
v(B.aVQ,A.bx)
x(B.asc,A6.f7)})()
A.bl(b.typeUniverse,JSON.parse('{"aA3":{"S":[],"h":[]},"UT":{"Q":[],"h":[]},"Cs":{"Q":[],"h":[]},"a21":{"S":[],"h":[]},"aov":{"S":[],"h":[]},"aME":{"S":[],"h":[]},"Hh":{"S":[],"h":[]},"CD":{"Q":[],"h":[]},"aqt":{"Z":["CD"]},"aq4":{"Z":["UT"]},"apD":{"Z":["Cs"]},"a85":{"Q":[],"h":[]},"aOi":{"Z":["a85"]},"aVQ":{"bx":[],"aP":[]}}'))
var y=(function rtii(){var x=A.G
return{w:x("no"),L:x("o<vX>"),G:x("o<no>"),R:x("o<YT>"),v:x("o<dG>"),X:x("o<tu<c>>"),s:x("o<c>"),p:x("o<h>"),U:x("o<aP?>"),a:x("N<no>"),K:x("N<YT>"),f:x("U<@,@>"),l:x("dc"),t:x("YT"),Y:x("dG"),N:x("c"),O:x("z<c>"),j:x("z<C>"),q:x("fC"),y:x("hw"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Kz=new A.at(C.o,2,C.B,-1)
D.aTG=new A.E(1,0.6039215686274509,0.6392156862745098,0.7098039215686275,C.p)
D.b22=new A.hA(0.6,-0.28,0.735,0.045)
D.b6_=new A.P(12,10,12,12)
D.b6i=new A.P(14,10,14,9)
D.b7s=new A.P(16,8,16,96)
D.buR=new A.a7(C.cQ,null,C.a6,null,null,null)
D.bwe=new A.a7(C.Em,null,C.a5,null,null,null)
D.bys=new A.a7(A7.OL,null,null,null,null,null)
D.bAt=new A.a7(C.dI,18,null,null,null,null)
D.bAR=new A.a7(C.pl,22,C.a5,null,null,null)
D.bCL=new A.cx(0.1,0.4,C.ac)
D.dG7=new A.X("abertos","Em aberto")
D.dDE=new A.X("aberto","Aberto")
D.dEM=new A.X("em_atendimento","Em atendimento")
D.dEr=new A.X("aguardando_usuario","Aguardando pessoa")
D.dFX=new A.X("resolvido","Resolvido")
D.clZ=x([D.dG7,D.dDE,D.dEM,D.dEr,D.dFX,Z.t8],A.G("o<+(c,c)>"))
D.cwB=x(["aberto","em_atendimento","aguardando_usuario","resolvido","fechado"],y.s)
D.cBa=x([],y.G)
D.cBb=x([],y.R)
D.cGh=x(["id,avatar_url,plano,is_premium,celular,whatsapp","id,avatar_url,plano,is_premium,whatsapp","id,avatar_url,plano,is_premium","id,avatar_url,plano","id,avatar_url"],y.s)
D.cP1=x([-0.9,0,0.9],A.G("o<O>"))
D.cQi=x(["aberto","em_atendimento","aguardando_usuario","resolvido"],y.s)
D.dgX={resolvido:0,fechado:1}
D.we=new A.c0(D.dgX,2,A.G("c0<c>"))
D.dTS=new A.al(148,48)
D.ejs=new A.H("Erro ao enviar mensagem. Tente de novo.",null,null,null,null,null,null,null,null,null,null)
D.dWd=new A.eu(D.ejs,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.epr=new A.H("Erro ao abrir chamado. Tente de novo.",null,null,null,null,null,null,null,null,null,null)
D.dWh=new A.eu(D.epr,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.ehN=new A.H("Preencha todos os campos",null,null,null,null,null,null,null,null,null,null)
D.dWR=new A.eu(D.ehN,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.el3=new A.H("Erro ao mudar o status.",null,null,null,null,null,null,null,null,null,null)
D.dX_=new A.eu(D.el3,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.IP=new A.t(!0,C.a6,null,"Barlow",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.J1=new A.t(!0,C.a5,null,"Barlow",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7m=new A.t(!0,C.a5,null,"Barlow",null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7x=new A.t(!0,C.a5,null,"Barlow",null,null,16.5,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e81=new A.t(!0,C.a5,null,"Barlow",null,null,20,C.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axR=new A.t(!0,C.a6,null,"Barlow",null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eax=new A.t(!0,C.a5,null,"Barlow",null,null,12.5,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ec9=new A.t(!0,C.a5,null,"Barlow",null,null,15,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.egn=new A.H("Novo chamado",null,null,null,null,null,null,null,null,null,null)
D.e78=new A.t(!0,C.a6,null,"Barlow",null,null,12,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eig=new A.H("Triagem interna",null,D.e78,null,null,null,null,null,null,null,null)
D.ejT=new A.H("Mensagem",null,K.AM,null,null,null,null,null,null,null,null)
D.ee9=new A.t(!0,C.a6,null,"Barlow",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.elG=new A.H("Voc\xea recebe um e-mail confirmando o chamado e outro quando a equipe responder.",null,D.ee9,C.I,null,null,null,null,null,null,null)
D.enh=new A.H("Assunto",null,K.AM,null,null,null,null,null,null,null,null)
D.feo=new A.z("suporte-busca",y.O)
D.fgz=new A.z("suporte-campo-mensagem",y.O)
D.fl0=new A.z("suporte-enviar-mensagem",y.O)
D.fl1=new A.z("suporte-novo-chamado",y.O)
D.foV=new B.a21("Novo chamado","A equipe responde nesta conversa",null,null,null)})()};
(a=>{a["An89Qi/FlX3QSsPZg6KbFDkfUPs="]=a.current})($__dart_deferred_initializers__);