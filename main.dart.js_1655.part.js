((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,S,T,H,I,F,G,K,L,M,U,N,V,W,X,O,E,Y,Z,B={
e8u(d,e,f,g,h){return new B.aAv(g,d,h,f,e,null)},
aAv:function aAv(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.x=h
_.a=i},
m9(d){var x=d==null?null:C.b.p(J.a0(d))
return x==null?"":x},
ecX(d){var x
if(typeof d=="number")x=C.k.ab(d)
else{x=A.be(B.m9(d),null)
if(x==null)x=0}return x},
dQN(d){var x=A.eu(B.m9(d))
return x==null?null:x.i7()},
e4P(d){var x="Aberto"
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
f67(d){var x
switch(d){case"resolvido":x=C.bw
break
case"fechado":x=C.a3
break
case"aguardando_usuario":x=C.aq
break
case"em_atendimento":x=C.cq
break
default:x=C.o
break}return x},
dUm(d){var x,w,v,u=d.toLowerCase()
for(x=0;x<24;++x){w="\xe1\xe0\xe2\xe3\xe4\xe9\xe8\xea\xeb\xed\xec\xee\xef\xf3\xf2\xf4\xf5\xf6\xfa\xf9\xfb\xfc\xe7\xf1"[x]
v="aaaaaeeeeiiiiooooouuuucn"[x]
u=A.a4(u,w,v)}return u},
efz(d,e){var x=new B.e5M(B.dUm(d+" "+e)),w=y.s
if(x.$1(A.a(["pagamento","pix","cartao","assinatura","premium","plano","cobranca","reembolso","estorno"],w)))return"Pagamento e plano"
if(x.$1(A.a(["login","senha","entrar","acesso","conta","google","cadastro"],w)))return"Login e conta"
if(x.$1(A.a(["erro","nao abre","nao carrega","travou","bug","falha","quebrou"],w)))return"Erro no aplicativo"
if(x.$1(A.a(["audio","video","aula","lei","artigo","questao","flashcard","conteudo","livro"],w)))return"Conte\xfado"
if(x.$1(A.a(["sugestao","ideia","melhoria"],w)))return"Sugest\xe3o"
return"Outro assunto"},
e4g(d){var x,w,v,u,t,s=36e8
if(D.wc.k(0,d.r))return"Baixa"
x=B.dUm(d.f+" "+d.x)
w=C.c.aO(A.a(["urgente","pagamento","pix","nao consigo entrar","sem acesso","cobranca"],y.s),C.b.gdW(x))
v=d.w
if(v==null)v=d.Q
if(v==null)u=C.a_
else{t=Date.now()
u=new A.aF(t,0,!1).c6(v)}if(w||d.z>=3||C.m.ag(u.a,s)>=48)return"Alta"
if(d.z>0||C.m.ag(u.a,s)>=12)return"M\xe9dia"
return"Normal"},
efA(d){var x,w,v
if(d==null)return"sem data registrada"
x=Date.now()
x=new A.aF(x,0,!1).c6(d).a
if(x<0||C.m.ag(x,6e7)<1)return"agora mesmo"
w=C.m.ag(x,6e7)
if(w<60)return"h\xe1 "+w+" min"
w=C.m.ag(x,36e8)
if(w<24)return"h\xe1 "+w+" h"
x=C.m.ag(x,864e8)
if(x<30)return x===1?"h\xe1 1 dia":"h\xe1 "+x+" dias"
v=C.m.ag(x,30)
return v===1?"h\xe1 1 m\xeas":"h\xe1 "+v+" meses"},
f8H(d,e){var x,w,v,u=C.b.p(d)
u=u.length!==0?u:C.b.p(e)
x=C.b.dw(u,A.V("[\\s@._-]+",!0,!1,!1,!1))
w=A.a5(x).i("X<1>")
v=A.I(new A.X(x,new B.e0V(),w),w.i("N.E"))
x=v.length
if(x===0)return"?"
if(x===1)return C.b.Z(C.c.gM(v),0,1).toUpperCase()
return(C.b.Z(C.c.gM(v),0,1)+C.b.Z(C.c.gam(v),0,1)).toUpperCase()},
e7N(d){var x,w,v,u,t,s,r="created_at",q="foto_url",p="telefone",o=J.Q(d),n=B.m9(o.h(d,"id")),m=B.ecX(o.h(d,"numero")),l=B.m9(o.h(d,"user_id")),k=B.m9(o.h(d,"email")),j=B.m9(o.h(d,"nome")),i=B.m9(o.h(d,"assunto")),h=B.m9(o.h(d,"status")).length===0?"aberto":B.m9(o.h(d,"status")),g=B.dQN(o.h(d,"ultima_mensagem_em"))
if(g==null)g=B.dQN(o.h(d,r))
x=B.m9(o.h(d,"ultima_mensagem_resumo"))
w=B.ecX(o.h(d,"nao_lidas_usuario"))
v=B.ecX(o.h(d,"nao_lidas_admin"))
u=B.dQN(o.h(d,r))
t=B.m9(o.h(d,q)).length!==0?B.m9(o.h(d,q)):B.m9(o.h(d,"avatar_url"))
if(B.m9(o.h(d,p)).length!==0)s=B.m9(o.h(d,p))
else s=B.m9(o.h(d,"celular")).length!==0?B.m9(o.h(d,"celular")):B.m9(o.h(d,"whatsapp"))
return new B.nx(n,m,l,k,j,i,h,g,x,w,v,u,t,s,B.m9(o.h(d,"plano")))},
elR(d){var x=J.Q(d)
B.m9(x.h(d,"id"))
B.m9(x.h(d,"chamado_id"))
return new B.Z1(B.m9(x.h(d,"autor_tipo")),B.m9(x.h(d,"mensagem")),B.dQN(x.h(d,"created_at")))},
ecw(d){var x,w
if(d==null)return""
x=new A.aF(Date.now(),0,!1)
w=C.b.aV(C.m.q(A.jU(d)),2,"0")+":"+C.b.aV(C.m.q(A.lx(d)),2,"0")
if(A.d9(d)===A.d9(x)&&A.d5(d)===A.d5(x)&&A.dK(d)===A.dK(x))return"Hoje, "+w
return C.b.aV(C.m.q(A.dK(d)),2,"0")+"/"+C.b.aV(C.m.q(A.d5(d)),2,"0")+"/"+A.d9(d)+", "+w},
et9(d){var x
switch(d){case"Alta":x=C.o
break
case"M\xe9dia":x=C.aq
break
default:x=C.a3
break}return x},
eaD(d,e){return new B.CJ(d,e,null)},
e5M:function e5M(d){this.a=d},
e0V:function e0V(){},
nx:function nx(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
Z1:function Z1(d,e,f){this.c=d
this.d=e
this.e=f},
ag8:function ag8(){this.a=null},
bTT:function bTT(){},
bTU:function bTU(){},
bTV:function bTV(d){this.a=d},
bTW:function bTW(d){this.a=d},
bTX:function bTX(d){this.a=d},
bTY:function bTY(d){this.a=d},
bTZ:function bTZ(d){this.a=d},
a28:function a28(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
c6V:function c6V(d,e){this.a=d
this.b=e},
aoN:function aoN(d,e){this.c=d
this.a=e},
aN6:function aN6(d,e){this.c=d
this.a=e},
c4A:function c4A(){},
Hl:function Hl(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
CJ:function CJ(d,e,f){this.c=d
this.e=e
this.a=f},
aqM:function aqM(d,e){var _=this
_.d=$
_.e=d
_.f=!0
_.r=null
_.w="abertos"
_.x=e
_.y=""
_.c=_.a=_.z=null},
dHA:function dHA(d){this.a=d},
dHB:function dHB(d){this.a=d},
dHC:function dHC(d,e){this.a=d
this.b=e},
dHD:function dHD(d){this.a=d},
dHE:function dHE(){},
dHF:function dHF(){},
dHG:function dHG(d){this.a=d},
dHJ:function dHJ(){},
dHK:function dHK(){},
dHL:function dHL(d){this.a=d},
dHM:function dHM(d){this.a=d},
dHO:function dHO(){},
dHN:function dHN(d){this.a=d},
dHH:function dHH(d){this.a=d},
dHI:function dHI(d){this.a=d},
dHz:function dHz(d,e){this.a=d
this.b=e},
dHT:function dHT(){},
dHU:function dHU(d){this.a=d},
dHW:function dHW(d){this.a=d},
dHR:function dHR(d,e){this.a=d
this.b=e},
dHV:function dHV(d){this.a=d},
dHS:function dHS(d){this.a=d},
dHX:function dHX(d,e){this.a=d
this.b=e},
dHQ:function dHQ(d,e){this.a=d
this.b=e},
dHY:function dHY(d){this.a=d},
dI_:function dI_(){},
dHZ:function dHZ(d,e){this.a=d
this.b=e},
dHP:function dHP(d,e){this.a=d
this.b=e},
UY:function UY(d,e){this.c=d
this.a=e},
aqm:function aqm(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=null},
dt4:function dt4(d){this.a=d},
dt5:function dt5(d){this.a=d},
dt6:function dt6(d){this.a=d},
Cy:function Cy(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apV:function apV(d,e,f){var _=this
_.d=$
_.e=d
_.f=e
_.r=$
_.w=f
_.x=!0
_.y=!1
_.c=_.a=_.Q=_.z=null},
dab:function dab(d){this.a=d},
dad:function dad(d){this.a=d},
dae:function dae(d,e,f){this.a=d
this.b=e
this.c=f},
daf:function daf(){},
dag:function dag(d){this.a=d},
daj:function daj(d){this.a=d},
dah:function dah(d){this.a=d},
dai:function dai(d){this.a=d},
dac:function dac(d,e){this.a=d
this.b=e},
dal:function dal(d){this.a=d},
dak:function dak(d){this.a=d},
dam:function dam(d,e){this.a=d
this.b=e},
dan:function dan(d){this.a=d},
dao:function dao(d){this.a=d},
a8k:function a8k(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aOJ:function aOJ(d,e,f,g){var _=this
_.e=_.d=$
_.b5$=d
_.b3$=e
_.bT$=f
_.b7$=g
_.c=_.a=null},
aWi:function aWi(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
asu:function asu(){}},D,P,A_,A0,A1,A2,A3,A4,A5,Q,A6,A7,A8,A9,Aa,R,Ab,Ac
J=c[1]
A=c[0]
C=c[2]
S=c[312]
T=c[208]
H=c[1009]
I=c[259]
F=c[1109]
G=c[691]
K=c[198]
L=c[1062]
M=c[211]
U=c[296]
N=c[207]
V=c[293]
W=c[332]
X=c[384]
O=c[172]
E=c[708]
Y=c[615]
Z=c[1071]
B=a.updateHolder(c[14],B)
D=c[1125]
P=c[376]
A_=c[315]
A0=c[595]
A1=c[310]
A2=c[297]
A3=c[318]
A4=c[317]
A5=c[316]
Q=c[311]
A6=c[671]
A7=c[651]
A8=c[336]
A9=c[1126]
Aa=c[578]
R=c[1032]
Ab=c[242]
Ac=c[520]
B.aAv.prototype={
A(d){var x=this
return new B.a8k(x.c,x.d,x.e,x.f,"Tentar de novo","Reconectando",x.x,220,null)},
gaq(){return this.e}}
B.nx.prototype={}
B.Z1.prototype={}
B.ag8.prototype={
gDS(){var x,w=$.b3().b
w===$&&A.e()
w=w.gaP().e.a
x=w==null?null:w.r
if(x==null)throw A.y(A.aW("Entre na sua conta para falar com o suporte."))
return x.a},
St(d){return this.bNZ(d)},
bNZ(d){var x=0,w=A.m(y.H),v=1,u=[],t,s,r,q,p,o
var $async$St=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
r=$.b3().b
r===$&&A.e()
r=r.ax
r===$&&A.e()
q=y.N
x=6
return A.b(r.rs("suporte-email",A.a7(["chamado_id",d],q,q)),$async$St)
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
return A.l($async$St,w)},
Ao(d){return this.cbp(d)},
cbp(c1){var x=0,w=A.m(y.a),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
var $async$Ao=A.i(function(c2,c3){if(c2===1){t.push(c3)
x=u}for(;;)switch(x){case 0:s.gDS()
j=$.b3().b
j===$&&A.e()
i=j.a1("suporte_chamados").ar(0,"id,numero,user_id,email,nome,assunto,status,ultima_mensagem_em,ultima_mensagem_resumo,nao_lidas_usuario,nao_lidas_admin,created_at")
x=3
return A.b((!c1?i.a8("user_id",s.gDS()):i).bh(0,"ultima_mensagem_em",!1).c0(200),$async$Ao)
case 3:h=c3
j=y.G
g=A.a([],j)
for(f=y.f,e=J.fs(h,f),d=J.af(e.a),e=e.$ti,a0=new A.hk(d,e.i("hk<1>")),e=e.c;a0.t();)g.push(B.e7N(e.a(d.gC(d))))
r=g
if(!c1||J.al(r)===0){v=r
x=1
break}g=r
g=new A.ab(g,new B.bTT(),A.a5(g).i("ab<1,c>")).bI(0,new B.bTU())
g=A.cs(g,g.$ti.i("N.E"))
a1=A.I(g,A.M(g).c)
q=a1
if(J.al(q)===0){v=r
x=1
break}g=y.N,a2=0
case 4:if(!(a2<5)){x=6
break}p=D.cGu[a2]
u=8
e=$.b3().b
e===$&&A.e()
e=e.a1("profiles").ar(0,p)
d=e.eD(e.eE("id","in.("+e.qx(q)+")"))
x=11
return A.b(new A.j1(d.a,d.b,A.fN("supabase.postgrest"),e.$ti),$async$Ao)
case 11:o=c3
n=A.J(g,f)
for(e=J.fs(o,f),d=J.af(e.a),e=e.$ti,a0=new A.hk(d,e.i("hk<1>")),e=e.c;a0.t();){m=e.a(d.gC(d))
a3=J.t(m,"id")
a3=a3==null?null:C.b.p(J.a0(a3))
if(a3==null)a3=""
J.w2(n,a3,new B.bTV(m))}l=A.a([],j)
for(e=r,d=e.length,a4=0;a4<e.length;e.length===d||(0,A.L)(e),++a4){k=e[a4]
a0=k
a3=J.t(n,k.c)
a3=a3==null?null:J.t(a3,"avatar_url")
a3=a3==null?null:C.b.p(J.a0(a3))
if(a3==null)a3=""
a5=J.t(n,k.c)
a5=a5==null?null:J.t(a5,"celular")
a5=a5==null?null:C.b.p(J.a0(a5))
if((a5==null?"":a5).length!==0){a5=J.t(n,k.c)
a5=a5==null?null:J.t(a5,"celular")
a5=a5==null?null:C.b.p(J.a0(a5))
if(a5==null)a5=""}else{a5=J.t(n,k.c)
a5=a5==null?null:J.t(a5,"whatsapp")
a5=a5==null?null:C.b.p(J.a0(a5))
if(a5==null)a5=""}a6=J.t(n,k.c)
a6=a6==null?null:J.t(a6,"plano")
a6=a6==null?null:C.b.p(J.a0(a6))
if((a6==null?"":a6).length!==0){a6=J.t(n,k.c)
a6=a6==null?null:J.t(a6,"plano")
a6=a6==null?null:C.b.p(J.a0(a6))
if(a6==null)a6=""}else{a6=J.t(n,k.c)
a6=J.E(a6==null?null:J.t(a6,"is_premium"),!0)?"Premium":""}a7=a0.a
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
J.b9(l,new B.nx(a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,a3,a5,a0))}e=l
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
aaG(d){return this.cch(d)},
cch(d){var x=0,w=A.m(y.K),v,u=this,t,s,r,q,p
var $async$aaG=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u.gDS()
t=$.b3().b
t===$&&A.e()
x=3
return A.b(t.a1("suporte_mensagens").ar(0,"id,chamado_id,autor_tipo,mensagem,created_at").a8("chamado_id",d).bh(0,"created_at",!0).c0(500),$async$aaG)
case 3:s=f
t=A.a([],y.R)
for(r=J.fs(s,y.f),q=J.af(r.a),r=r.$ti,p=new A.hk(q,r.i("hk<1>")),r=r.c;p.t();)t.push(B.elR(r.a(q.gC(q))))
v=t
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$aaG,w)},
a6G(d,e){return this.c_l(d,e)},
c_l(d,e){var x=0,w=A.m(y.w),v,u=this,t,s,r,q,p,o
var $async$a6G=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:u.gDS()
t=$.b3().b
t===$&&A.e()
s=y.z
q=B
p=A
o=y.f
x=3
return A.b(t.fW("suporte_abrir_chamado_estudos",A.a7(["p_assunto",d,"p_mensagem",e],y.N,s),s),$async$a6G)
case 3:r=q.e7N(p.bP(o.a(g),s,s))
u.St(r.a)
v=r
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$a6G,w)},
a8R(d,e){return this.c7g(d,e)},
c7g(d,e){var x=0,w=A.m(y.t),v,u=this,t,s,r,q,p,o,n,m,l
var $async$a8R=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:u.gDS()
t=$.b3().b
t===$&&A.e()
s=y.z
r=y.f
p=B
o=A
n=r
m=A
l=r
x=3
return A.b(t.fW("suporte_enviar_mensagem_estudos",A.a7(["p_chamado_id",d,"p_mensagem",e],y.N,s),s),$async$a8R)
case 3:q=p.elR(o.bP(n.a(m.bP(l.a(g),s,s).h(0,"mensagem")),s,s))
u.St(d)
v=q
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$a8R,w)},
aaB(d){return this.cc2(d)},
cc2(d){var x=0,w=A.m(y.H),v=this,u,t
var $async$aaB=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:v.gDS()
u=$.b3().b
u===$&&A.e()
t=y.z
x=2
return A.b(u.fW("suporte_marcar_lido_estudos",A.a7(["p_chamado_id",d],y.N,t),t),$async$aaB)
case 2:return A.k(null,w)}})
return A.l($async$aaB,w)},
a6Z(d,e){return this.c05(d,e)},
c05(d,e){var x=0,w=A.m(y.w),v,u=this,t,s,r,q,p
var $async$a6Z=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:u.gDS()
t=$.b3().b
t===$&&A.e()
s=y.z
r=B
q=A
p=y.f
x=3
return A.b(t.fW("suporte_alterar_status_estudos",A.a7(["p_chamado_id",d,"p_status",e],y.N,s),s),$async$a6Z)
case 3:v=r.e7N(q.bP(p.a(g),s,s))
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$a6Z,w)},
cee(d){var x,w,v,u,t
this.abp()
try{v=$.b3().b
v===$&&A.e()
u=Date.now()
v=v.ch
v===$&&A.e()
this.a=v.Ux(0,"suporte-chamados-"+1000*u,C.xf).FA(new B.bTW(d),C.o6,"public","suporte_chamados").FA(new B.bTX(d),C.ase,"public","suporte_mensagens").Ze(0)}catch(t){x=A.a2(t)
w=A.ak(t)}},
cef(d,e){var x,w,v,u,t
this.abp()
try{v=$.b3().b
v===$&&A.e()
u=Date.now()
v=v.ch
v===$&&A.e()
this.a=v.Ux(0,"suporte-conversa-"+d+"-"+1000*u,C.xf).ab8(new B.bTY(e),C.o6,new K.ZZ(L.HI,"chamado_id",d),"public","suporte_mensagens").ab8(new B.bTZ(e),C.asf,new K.ZZ(L.HI,"id",d),"public","suporte_chamados").Ze(0)}catch(t){x=A.a2(t)
w=A.ak(t)}},
abp(){var x,w,v,u,t=this.a
this.a=null
if(t==null)return
try{v=$.b3().b
v===$&&A.e()
v=v.ch
v===$&&A.e()
v.xj(t)}catch(u){x=A.a2(u)
w=A.ak(u)}}}
B.a28.prototype={
A(d){var x=this,w=null,v=A.ad(d,C.bz,y.l).w,u=y.p,t=A.a([A.d(x.c,w,1,C.y,w,w,D.ea7,w,w,w)],u)
t.push(A.d(x.d,w,1,C.y,w,w,F.AW,w,w,w))
u=A.a([new A.dN(new B.c6V(x,d),"Voltar",w),C.U,A.a1(A.x(t,C.n,w,C.d,C.e,0,C.j),1)],u)
t=x.f
if(t!=null)u.push(t)
return A.w(w,A.G(u,C.i,w,C.d,C.e,0,w),C.h,w,w,A8.la,w,w,w,w,new A.P(16,v.r.b+8,16,12),w,w,w)},
gaq(){return this.c}}
B.aoN.prototype={
A(d){var x,w=null,v=this.c,u=B.f67(v),t=u.j(0.16),s=A.ai(u.j(0.55),1),r=A.r(999)
A:{if("em_atendimento"===v||"resolvido"===v){x=E.asJ
break A}if("aguardando_usuario"===v){x=E.dAU
break A}if("fechado"===v){x=E.dAV
break A}x=E.asK
break A}return A.w(w,A.G(A.a([new O.ZQ(x,9,w),C.aY,A.d(B.e4P(v),w,w,w,w,w,A.ae(w,w,u,w,w,w,w,w,"Barlow",w,w,12,w,w,C.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],y.p),C.i,w,C.d,C.F,0,w),C.h,w,w,new A.u(t,w,s,r,w,w,C.l),w,w,w,w,C.NK,w,w,w)}}
B.aN6.prototype={
A(d){var x,w,v=null,u=this.c,t=u.as
t=C.b.R(t,"http")?t:""
x=t.length===0
w=x?v:new A.ot(t,1,v,C.cl)
x=x?v:new B.c4A()
return O.ekC(2.5,A2.Iw(C.b3,A.d(B.f8H(u.e,u.d),v,v,v,v,v,A.ae(v,v,C.a5,v,v,v,v,v,"Barlow",v,v,17.28,v,v,C.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),w,v,x,24),2,v,48)}}
B.Hl.prototype={
A(d){var x=null,w=this.d,v=w.j(0.14),u=A.ai(w.j(0.5),1),t=A.r(999),s=y.p,r=A.a([],s)
C.c.v(r,A.a([A.an(this.e,w,x,x,x,13),C.bG],s))
r.push(A.d(this.c,x,x,x,x,x,A.ae(x,x,w,x,x,x,x,x,"Barlow",x,x,11.5,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x))
return A.w(x,A.G(r,C.i,x,C.d,C.F,0,x),C.h,x,x,new A.u(v,x,u,t,x,x,C.l),x,x,x,x,C.nL,x,x,x)}}
B.CJ.prototype={
J(){return new B.aqM(D.cBn,new A.cq(C.aZ,$.az()))}}
B.aqM.prototype={
gr_(){var x=this.d
if(x===$){this.a.toString
x=this.d=new B.ag8()}return x},
a2(){var x=this
x.a7()
x.DF()
x.gr_().cee(x.gaf4())},
m(){var x=this,w=x.z
if(w!=null)w.V(0)
w=x.x
w.a4$=$.az()
w.X$=0
x.gr_().abp()
x.a_()},
af5(){var x=this.z
if(x!=null)x.V(0)
this.z=A.cx(C.hV,new B.dHA(this))},
lY(d){return this.bmK(d)},
DF(){return this.lY(!1)},
bmK(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$lY=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(!d&&s.c!=null)s.l(new B.dHB(s))
u=4
x=7
return A.b(s.gr_().Ao(s.a.c),$async$lY)
case 7:r=f
if(s.c==null){x=1
break}s.l(new B.dHC(s,r))
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.a2(n)
p=A.ak(n)
if(s.c==null){x=1
break}s.l(new B.dHD(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$lY,w)},
bpT(d){var x=this.e
switch(d){case"abertos":x=J.c_(x,new B.dHE()).gD(0)
break
case"resolvido":x=J.c_(x,new B.dHF()).gD(0)
break
case"todos":x=J.al(x)
break
default:x=J.c_(x,new B.dHG(d)).gD(0)
break}return x},
gbVj(){var x,w,v=this,u=v.w,t=v.e
switch(u){case"abertos":u=J.c_(t,new B.dHJ())
u=A.I(u,u.$ti.i("N.E"))
break
case"resolvido":u=J.c_(t,new B.dHK())
u=A.I(u,u.$ti.i("N.E"))
break
case"todos":u=A.I(t,y.w)
break
default:u=J.c_(t,new B.dHL(v))
u=A.I(u,u.$ti.i("N.E"))
break}x=B.dUm(C.b.p(v.y))
if(x.length!==0){t=A.a5(u).i("X<1>")
w=A.I(new A.X(u,new B.dHM(x),t),t.i("N.E"))}else w=u
if(v.a.c)C.c.bi(w,new B.dHN(new B.dHO()))
return w},
gbVi(){return J.jN(this.e,0,new B.dHH(this))},
J3(){var x=0,w=A.m(y.H),v,u=this,t,s
var $async$J3=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.b(A.ag(s,!1).al(A.bo(new B.dHI(u),null,y.w)),$async$J3)
case 3:t=e
if(t==null||u.c==null){x=1
break}x=4
return A.b(u.lY(!0),$async$J3)
case 4:if(u.c==null){x=1
break}x=5
return A.b(u.JU(t),$async$J3)
case 5:case 1:return A.k(v,w)}})
return A.l($async$J3,w)},
JU(d){return this.bdX(d)},
bdX(d){var x=0,w=A.m(y.H),v=this,u
var $async$JU=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ag(u,!1).al(A.bo(new B.dHz(v,d),null,y.H)),$async$JU)
case 2:x=v.c!=null?3:4
break
case 3:x=5
return A.b(v.lY(!0),$async$JU)
case 5:case 4:return A.k(null,w)}})
return A.l($async$JU,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.gbVj(),i=l.a.c,h=i?k:new A.IZ(D.byI,k,C.f,C.o,l.gbIO(),!0,C.Bp,D.eit,D.fmY),g=i?"Suporte":"Fale com o Suporte"
i=i?""+J.c_(l.e,new B.dHT()).gD(0)+" abertos, "+l.gbVi()+" n\xe3o lidas":"Chamados e conversa com a equipe"
x=l.a
w=x.e
v=A.bd(k,k,k,k,P.a5_,k,k,new B.dHU(l),k,k,k,"Atualizar",k)
x=x.c?"Buscar nome, e-mail, telefone, assunto ou n\xfamero":"Buscar nos meus chamados"
u=l.y.length===0?k:A.bd(k,k,k,k,D.bv9,k,k,new B.dHV(l),k,k,k,"Limpar busca",k)
u=A.d2(k,C.t,!1,k,!0,C.u,k,A.d4(),l.x,k,k,k,k,k,2,A.er(k,new A.cf(4,A.r(14),C.bp),k,k,k,k,k,k,!0,new A.cf(4,A.r(14),C.bp),k,k,k,k,k,C.x,!0,k,k,k,k,new A.cf(4,A.r(14),D.KH),k,k,k,k,k,k,k,k,D.IY,x,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,X.vd,k,k,k,k,k,k,u,k,k,k,k,k,k),C.E,!0,k,k,!0,k,!1,k,C.aT,k,k,k,D.fgi,k,k,k,k,k,1,k,k,!1,"\u2022",k,new B.dHW(l),k,k,k,!1,k,k,!1,k,!0,k,C.ao,k,k,k,k,k,k,k,k,k,k,k,D.Ja,!0,C.ah,k,C.b0,k,k,k,k)
x=y.p
t=A.a([],x)
for(s=y.O,r=0;r<6;++r){q=D.cmf[r]
p=q.a
o=A.d(q.b+" ("+l.bpT(p)+")",k,k,k,k,k,k,k,k,k)
n=l.w===p
m=n?C.f:C.a5
C.c.v(t,A.a([Q.kn(C.x,new A.z("suporte-triagem-"+p,s),o,k,new A.v(!0,m,k,"Barlow",k,k,k,C.q,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),new B.dHX(l,q),k,n,C.o,k,k,C.bp),C.N],x))}t=A.by(!0,k,t,k,k,C.lo,k,k,C.a9,!1)
if(l.f)s=C.hQ
else{s=l.r
if(s!=null)s=A.aO(new A.B(C.c1,B.e8u(new B.dHY(l),C.o,"Confira a conex\xe3o e tente de novo.",!1,s),k),k,k,k)
else{s=j.length
if(s===0){s=l.a.c
p=s?"Nenhum chamado aqui.":"Nenhum chamado ainda."
p=A.aO(new A.B(C.mk,T.blA(C.o,s?"Quando algu\xe9m pedir ajuda, o chamado aparece aqui na hora.":"Toque em Novo chamado, conte o problema e acompanhe a conversa aqui.",120,p),k),k,k,k)
s=p}else s=Ab.aGS(A_.h_(!0,k,k,new B.dHZ(l,j),s,k,D.b7K,k,k,C.C,new B.dI_(),!1),k,l.gbVh())}}return A.bB(k,C.L,A.x(A.a([new B.a28(g,i,w,v,k),new A.B(P.DR,u,k),new A.aa(k,52,t,k),A.a1(s,1)],x),C.i,k,C.d,C.e,0,C.j),k,h,k)}}
B.UY.prototype={
J(){var x=$.az()
return new B.aqm(new A.cq(C.aZ,x),new A.cq(C.aZ,x))}}
B.aqm.prototype={
m(){var x=this.d,w=$.az()
x.a4$=w
x.X$=0
x=this.e
x.a4$=w
x.X$=0
this.a_()},
aCv(d){var x=null
return A.er(x,new A.cf(4,A.r(12),C.bp),x,x,x,x,"",x,!0,new A.cf(4,A.r(12),C.bp),x,x,x,x,x,C.x,!0,x,x,x,x,new A.cf(4,A.r(12),D.KH),x,x,x,x,x,x,x,x,D.IY,d,x,x,x,x,x,x,x,x,x,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)},
tL(){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$tL=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=C.b.p(r.d.a.a)
k=C.b.p(r.e.a.a)
if(J.al(l)===0||J.al(k)===0){r.c.a0(y.q).f.aQ(D.dYS)
x=1
break}r.l(new B.dt4(r))
u=4
x=7
return A.b(r.a.c.a6G(l,k),$async$tL)
case 7:q=e
n=r.c
if(n==null){s=[1]
x=5
break}n.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,C.u,null,A.d("Chamado #"+q.b+" aberto. Enviamos a confirma\xe7\xe3o para seu e-mail.",null,null,null,null,null,null,null,null,null),null,C.ab,null,null,null,null,null,null,null,null,null,null))
n=r.c
n.toString
A.ag(n,!1).aK(q)
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
p=A.a2(j)
o=A.ak(j)
n=r.c
if(n!=null)n.a0(y.q).f.aQ(D.dYi)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.dt5(r))
x=s.pop()
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$tL,w)},
A(d){var x=this,w=null,v=y.p
return A.bB(w,C.L,A.x(A.a([D.fqN,A.a1(A.dp(A.aO(new A.b7(Aa.BR,A.x(A.a([D.epm,C.ai,A.d2(w,C.t,!1,w,!0,C.u,w,A.d4(),x.d,w,w,w,w,w,2,x.aCv("Ex: Problema ao carregar artigos"),C.E,!0,w,w,!0,w,!1,w,C.aT,w,w,w,w,w,w,w,100,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ao,w,w,w,w,w,w,w,w,w,w,w,D.Ja,!0,C.ah,w,C.b0,w,w,w,w),C.J,D.elY,C.ai,A.d2(w,C.t,!1,w,!0,C.u,w,A.d4(),x.e,w,w,w,w,w,2,x.aCv("Descreva seu problema ou sugest\xe3o..."),C.E,!0,w,w,!0,w,!1,w,C.aT,w,w,w,w,w,w,w,4000,w,10,7,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ao,w,w,w,w,w,w,w,w,w,w,w,D.Ja,!0,C.ah,w,C.b0,w,w,w,w),C.J,A.db(new B.dt6(x)),C.z,D.enK],v),C.as,w,C.d,C.e,0,C.j),w),w,w,w),w,C.E,w,C.af,w,w,!1,C.C),1)],v),C.i,w,C.d,C.e,0,C.j),w,w,w)}}
B.Cy.prototype={
J(){return new B.apV(new A.cq(C.aZ,$.az()),A.iD(0,!0,null,null),D.cBo)}}
B.apV.prototype={
gr_(){var x,w=this.d
if(w===$){x=this.a.e
this.d=x
w=x}return w},
gj2(){var x=this.r
return x===$?this.r=this.a.c:x},
a2(){var x=this
x.a7()
x.DF()
x.gr_().cef(x.gj2().a,x.gaf4())},
m(){var x=this,w=x.Q
if(w!=null)w.V(0)
x.gr_().abp()
w=x.e
w.a4$=$.az()
w.X$=0
x.f.m()
x.a_()},
af5(){var x=this.Q
if(x!=null)x.V(0)
this.Q=A.cx(C.cR,new B.dab(this))},
lY(d){return this.bmA(d)},
DF(){return this.lY(!1)},
bmA(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$lY=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(!d&&s.c!=null)s.l(new B.dad(s))
u=4
n=s.gr_()
x=7
return A.b(n.aaG(s.gj2().a),$async$lY)
case 7:r=f
x=8
return A.b(n.Ao(s.a.d),$async$lY)
case 8:q=f
if(s.c==null){x=1
break}s.l(new B.dae(s,r,q))
n.aaB(s.gj2().a).bQ(new B.daf())
s.bRm()
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.a2(l)
o=A.ak(l)
if(s.c==null){x=1
break}s.l(new B.dag(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$lY,w)},
bRm(){$.aM.p1$.push(new B.daj(this))},
tL(){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l
var $async$tL=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:n=r.e
m=C.b.p(n.a.a)
if(J.al(m)===0||r.y){x=1
break}r.l(new B.dah(r))
u=4
x=7
return A.b(r.gr_().a8R(r.gj2().a,m),$async$tL)
case 7:n.cn(0,C.bO)
x=8
return A.b(r.lY(!0),$async$tL)
case 8:s.push(6)
x=5
break
case 4:u=3
l=t.pop()
q=A.a2(l)
p=A.ak(l)
n=r.c
if(n!=null)n.a0(y.q).f.aQ(D.dYe)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.dai(r))
x=s.pop()
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$tL,w)},
Ob(d){return this.bgj(d)},
bgj(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Ob=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.gr_().a6Z(s.gj2().a,d),$async$Ob)
case 7:r=f
if(s.c==null){x=1
break}s.l(new B.dac(s,r))
s.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,C.u,null,A.d("Chamado #"+r.b+": "+B.e4P(d)+".",null,null,null,null,null,null,null,null,null),null,C.ab,null,null,null,null,null,null,null,null,null,null))
u=2
x=6
break
case 4:u=3
m=t.pop()
q=A.a2(m)
p=A.ak(m)
n=s.c
if(n!=null)n.a0(y.q).f.aQ(D.dZ0)
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Ob,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.gj2(),i=l.gj2()
if(l.a.d){x=l.gj2()
w=l.gj2()
v=l.gj2().at.length===0?"":" \u2022 "+l.gj2().at
v=x.e+" \u2022 "+w.d+v
x=v}else x="Conversa com a equipe"
w=l.a.d?M.bEz(k,k,D.bwx,k,new B.dak(l),new B.dal(l),"Status do chamado",y.N):k
v=y.p
u=A.a([new B.aoN(l.gj2().r,k),new B.Hl(B.efz(l.gj2().f,l.gj2().x),C.cq,R.P6,k)],v)
if(l.a.d)u.push(new B.Hl("Prioridade "+B.e4g(l.gj2()),B.et9(B.e4g(l.gj2())),C.ED,k))
if(l.a.d&&l.gj2().ax.length!==0)u.push(new B.Hl(l.gj2().ax,C.aq,C.he,k))
u=A.cG(C.aG,u,C.fk,k,6,6)
t=B.ecw(l.gj2().Q)
s=B.efA(l.gj2().Q)
r=l.gj2().r==="fechado"&&!l.a.d?"Chamado fechado. Abra um novo chamado se precisar.":"Mensagens novas aparecem aqui na hora."
r=A.a([u,C.M,A.d("Aberto em "+t+" ("+s+"). "+r,k,k,k,k,k,D.ay7,k,k,k)],v)
if(l.a.d){u=A.a([],v)
for(t=y.O,q=0;q<4;++q){p=D.cQy[q]
s=A.d(B.e4P(p),k,k,k,k,k,k,k,k,k)
o=l.r
if(o===$){o=l.r=l.a.c
n=o}else n=o
m=n.r===p?C.f:C.a5
u.push(Q.kn(C.x,new A.z("suporte-triagem-interna-"+p,t),s,k,new A.v(!0,m,k,"Barlow",k,k,12.5,C.q,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),new B.dam(l,p),k,o.r===p,C.o,k,k,C.bp))}C.c.v(r,A.a([C.Z,D.ekn,C.ai,A.cG(C.aG,u,C.aW,k,6,6)],v))}u=A.x(r,C.n,k,C.d,C.e,0,C.j)
if(l.x)t=C.hQ
else{t=l.z
t=t!=null?A.aO(new A.B(C.c1,B.e8u(new B.dan(l),C.o,"Confira a conex\xe3o e tente de novo.",!1,t),k),k,k,k):A.iX(!0,k,l.f,new B.dao(l),J.al(l.w),k,k,k,A9.a1g,k,k,C.C)}t=A.a1(t,1)
s=l.a.d||l.gj2().r!=="fechado"
r=l.a.d?"Responder como equipe...":"Escreva sua mensagem..."
s=A.a1(A.d2(k,C.t,!1,k,!0,C.u,k,A.d4(),l.e,k,k,k,k,k,2,A.er(k,new A.cf(4,A.r(18),C.bp),k,k,k,k,"",k,!0,new A.cf(4,A.r(18),C.bp),k,k,k,k,k,C.b3,!0,k,k,k,k,new A.cf(4,A.r(18),D.KH),k,k,k,k,k,k,k,k,D.IY,r,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),C.E,!0,k,k,!0,s,!1,k,C.aT,k,k,k,D.fiu,k,k,k,4000,k,5,1,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,C.ao,k,k,k,k,k,k,k,k,k,k,k,D.Ja,!0,C.ah,k,C.b0,k,C.Ut,k,k),1)
r=l.y
m=r?G.uP:G.r3
return A.bB(k,C.L,A.x(A.a([new B.a28("#"+j.b+" "+i.f,x,k,w,k),new A.B(Y.a1h,u,k),t,A.ck(!0,A.w(k,A.G(A.a([s,C.N,I.Wt(50,r?k:l.gamT(),C.o,m,D.fmX,104,"Enviar")],v),C.d6,k,C.d,C.e,0,k),C.h,k,k,A7.KX,k,k,k,k,D.b6i,k,k,k),C.W,!1)],v),C.i,k,C.d,C.e,0,C.j),k,k,k)}}
B.a8k.prototype={
J(){return new B.aOJ(A.ar(y.y),null,1,!1)}}
B.aOJ.prototype={
gSg(){var x,w=this,v=w.d
if(v===$){x=A.bJ(null,A0.fO,Z.MW,1,w.a.c?1:0,w)
w.d!==$&&A.aX()
w.d=x
v=x}return v},
gagJ(){var x,w=this,v=w.e
if(v===$){x=A.bJ(null,C.nB,null,1,null,w)
w.e!==$&&A.aX()
w.e=x
v=x}return v},
aj(){this.b9q()
var x=this.c
x.toString
U.qg(x,this.gagJ(),0)},
aI(d){var x,w=this
w.aS(d)
if(d.c===w.a.c)return
x=w.c
x.toString
x=A.bN(x,C.al)
x=x==null?null:x.ax
if(x===!0){x=w.gSg()
x.sB(0,w.a.c?1:0)}else if(w.a.c)w.gSg().ca(0)
else w.gSg().dt(0)},
m(){this.gSg().m()
this.gagJ().m()
this.b9r()},
A(d){var x,w,v=this,u=null,t=A.aw(d).ax,s=S.im(d,C.qS),r=v.a.y,q=v.gSg(),p=v.gagJ(),o=v.a.x,n=t.k3
r=A.cD(u,u,u,new B.aWi(q,p,o,n,new A.li(A.a([q,p],y.U))),new A.am(r,r*0.42))
p=A.d(v.a.e,u,u,u,u,u,A.ae(u,u,n,u,u,u,u,u,u,u,u,21,u,u,C.ak,u,u,!0,u,-0.3,u,u,u,u,u,u),C.I,u,u)
q=v.a.f
o=t.rx
q=A.d(q,u,u,u,u,u,A.ae(u,u,o==null?n:o,u,u,u,u,u,u,u,u,15,u,u,u,u,1.4,!0,u,u,u,u,u,u,u,u),C.I,u,u)
o=v.a
o=o.c?u:o.d
n=A.c7(u,u,u,u,u,u,u,D.dVV,u,u,u,u,u,u)
x=v.a
w=x.c
x=w?x.w:x.r
return A.x(A.a([new A.ew(!0,new A.da(r,u),u),C.bx,p,C.ai,q,C.bx,A.cF(new A.fc(A.d(x,new A.z(w,y.j),u,u,u,u,u,u,u,u),s,u,C.ad,C.ad,A.oQ(),A.hV(),u),u,o,n)],y.p),C.i,u,C.d,C.F,0,C.j)}}
B.aWi.prototype={
ah(b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null,a9=b5.a,b0=b5.b,b1=b0*0.52,b2=a7.b,b3=b2.Q
b3===$&&A.e()
x=b2.x
if(b3===C.fn){x===$&&A.e()
w=1-Ac.TZ.aa(0,1-x)}else{x===$&&A.e()
w=D.b2j.aa(0,x)}b3=a7.c
x=b3.x
x===$&&A.e()
x=Math.sin(x*3.141592653589793*2)
b2=b2.x
b2===$&&A.e()
v=$.as()
u=A.aD()
u.b=C.aB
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
l=new A.bj(v,C.a7,a8,a8,A.a([],x))
l.I(new A.c6(0,b0*0.82))
r=b0*0.42
l.I(new A.hf(a9*0.12,b0*0.95,a9*0.14,m,o-r,m))
b4.b0(l,u)
k=b4.c
J.bF(k.save())
k.translate(o,m)
b4.fq(0,0.09*n)
j=A.aD()
j.r=A.aI(t,D.aU0,0.6).gB(0)
j.c=b0*0.06
j.d=C.b7
t=-b0
i=t*0.05
h=t*0.1
g=b0*0.14
b4.bR(new A.q(i,h),new A.q(g,h),j)
h=b0*0.1
b4.bR(new A.q(i,h),new A.q(g,h),j)
g=b0*0.2
i=b0*0.16
b4.b8(A.qp(new A.ac(t*0.42,t*0.2,t*0.02,g),new A.ao(i,i),new A.ao(q,q),new A.ao(i,i),new A.ao(q,q)),s)
k.restore()
f=new A.bj(v,C.a7,a8,a8,A.a([],x))
f.I(new A.c6(p+r,b1))
f.I(new A.hf(a9*0.86,b1,a9*0.88,h,a9,g))
b4.b0(f,u)
h=b0*0.18
b4.b8(A.qp(new A.ac(p+b0*0.02,t*0.23+b1,p+b0*0.44,b0*0.23+b1),new A.ao(q,q),new A.ao(h,h),new A.ao(q,q),new A.ao(h,h)),s)
if(b2===1)for(b2=[new A.W(l,0),new A.W(f,0.5)],x=b2.length,v=b0*0.028,t=y.Y,r=y.L,e=0;e<x;++e){q=b2[e]
d=q.a
a0=new A.om(new A.bj(d.a,d.b,d.c,d.d,A.iz(d.r,!0,t)),!1,A.a([],r))
if(!a0.t())A.ay(A.d7())
a1=a0.gC(0)
a2=C.k.a3(b3.x*2+q.b,1)
q=a1.a
k=a1.b
q.hi()
i=q.e
h=i[k].b
h===$&&A.e()
h=h.a.length()
q.hi()
a3=i[k].N1(h*a2)
q=new A.cI(C.aH,C.az,C.aQ,C.aS,C.aJ)
q.r=C.f.gB(0)
b4.aX(a3.a,v,q)}else if(w<0.4){a4=D.bD1.aa(0,b3.x)
if(a4>0&&a4<1){a5=A.aD()
a5.r=E.a_M.j(1-a4).gB(0)
a5.c=b0*0.032
a5.d=C.b7
for(b2=o+g,b3=0.05+0.1*a4,e=0;e<3;++e){a6=D.cPg[e]
x=Math.cos(a6)*b0
v=Math.sin(a6)*b0
t=0.1+0.16*Math.sqrt(a4)
b4.bR(new A.q(b2+x*b3,m+v*b3),new A.q(b2+x*t,m+v*t),a5)}}}},
bl(d){return!d.d.u(0,this.d)||!d.e.u(0,this.e)}}
B.asu.prototype={
aT(){var x=this
x.bb()
x.dT()
x.b5$.au(0,x.gdU())},
aj(){var x,w,v,u,t=this
t.b6()
x=t.c
x.toString
t.bT$=A3.fo(x)
x=t.c
x.toString
w=A4.fv(x)
if(t.b7$&&!w)for(x=t.b5$,x=A.cc(x,x.r,A.M(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b7$=w},
m(){var x=this,w=x.b3$
if(w!=null)w.U(0,x.gdJ())
x.b3$=null
x.a_()}}
var z=a.updateTypes(["C(nx)","a3<~>()","~()","c(nx)","a3<~>({silencioso:C})","p(nx)","p(nx,nx)","p(p,nx)","UY(A)","Cy(A)","wa(A,aE)","K<tC<c>>(A)","XO(A,p)"])
B.e5M.prototype={
$1(d){return C.c.aO(d,C.b.gdW(this.a))},
$S:176}
B.e0V.prototype={
$1(d){return d.length!==0},
$S:1}
B.bTT.prototype={
$1(d){return d.c},
$S:z+3}
B.bTU.prototype={
$1(d){return d.length!==0},
$S:1}
B.bTV.prototype={
$0(){return this.a},
$S:1617}
B.bTW.prototype={
$1(d){return this.a.$0()},
$S:167}
B.bTX.prototype={
$1(d){return this.a.$0()},
$S:167}
B.bTY.prototype={
$1(d){return this.a.$0()},
$S:167}
B.bTZ.prototype={
$1(d){return this.a.$0()},
$S:167}
B.c6V.prototype={
$0(){return A1.oR(this.b,this.a.e)},
$S:0}
B.c4A.prototype={
$2(d,e){},
$S:79}
B.dHA.prototype={
$0(){var x=this.a
if(x.c!=null)x.lY(!0)},
$S:0}
B.dHB.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
B.dHC.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1
x.r=null},
$S:0}
B.dHD.prototype={
$0(){var x=this.a
x.f=!1
x.r="N\xe3o foi poss\xedvel carregar os chamados. Toque para tentar de novo."},
$S:0}
B.dHE.prototype={
$1(d){return!D.wc.k(0,d.r)},
$S:z+0}
B.dHF.prototype={
$1(d){return D.wc.k(0,d.r)},
$S:z+0}
B.dHG.prototype={
$1(d){return d.r===this.a},
$S:z+0}
B.dHJ.prototype={
$1(d){return!D.wc.k(0,d.r)},
$S:z+0}
B.dHK.prototype={
$1(d){return D.wc.k(0,d.r)},
$S:z+0}
B.dHL.prototype={
$1(d){return d.r===this.a.w},
$S:z+0}
B.dHM.prototype={
$1(d){var x=d.f
return C.b.k(B.dUm("#"+d.b+" "+d.e+" "+d.d+" "+d.at+" "+x+" "+B.efz(x,d.x)+" "+d.ax),this.a)},
$S:z+0}
B.dHO.prototype={
$1(d){var x
switch(B.e4g(d)){case"Alta":x=0
break
case"M\xe9dia":x=1
break
default:x=2
break}return x},
$S:z+5}
B.dHN.prototype={
$2(d,e){var x,w,v=this.a,u=J.qU(v.$1(d),v.$1(e))
if(u!==0)return u
x=C.m.ad(e.z,d.z)
if(x!==0)return x
v=e.w
if(v==null)v=A.dV(2000,1,1,0,0,0)
w=d.w
return v.ad(0,w==null?A.dV(2000,1,1,0,0,0):w)},
$S:z+6}
B.dHH.prototype={
$2(d,e){return d+(this.a.a.c?e.z:e.y)},
$S:z+7}
B.dHI.prototype={
$1(d){return new B.UY(this.a.gr_(),null)},
$S:z+8}
B.dHz.prototype={
$1(d){var x=this.a
return new B.Cy(this.b,x.a.c,x.gr_(),null)},
$S:z+9}
B.dHT.prototype={
$1(d){return!D.wc.k(0,d.r)},
$S:z+0}
B.dHU.prototype={
$0(){this.a.DF()
return null},
$S:0}
B.dHW.prototype={
$1(d){var x=this.a
return x.l(new B.dHR(x,d))},
$S:2}
B.dHR.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.dHV.prototype={
$0(){var x=this.a
return x.l(new B.dHS(x))},
$S:0}
B.dHS.prototype={
$0(){var x=this.a
x.x.cn(0,C.bO)
x.y=""},
$S:0}
B.dHX.prototype={
$1(d){var x=this.a
return x.l(new B.dHQ(x,this.b))},
$S:7}
B.dHQ.prototype={
$0(){return this.a.w=this.b.a},
$S:0}
B.dHY.prototype={
$0(){this.a.DF()
return null},
$S:0}
B.dI_.prototype={
$2(d,e){return C.Z},
$S:11}
B.dHZ.prototype={
$2(d,e){var x,w,v,u=null,t=this.b[e],s=this.a,r=s.a.c?t.z:t.y,q=B.e4g(t),p=A.r(16),o=A.r(16),n=y.p,m=A.a([],n)
if(s.a.c)C.c.v(m,A.a([new B.aN6(t,u),C.U],n))
x=A.a([A.d(s.a.c&&t.e.length!==0?t.e:"#"+t.b+" "+t.f,u,1,C.y,u,u,D.e9C,u,u,u)],n)
if(s.a.c){w=A.a([C.aP,A.d(t.d,u,1,C.y,u,u,F.AW,u,u,u)],n)
v=t.at
if(v.length!==0)w.push(A.d(v,u,1,C.y,u,u,F.AW,u,u,u))
C.c.v(x,w)}m.push(A.a1(A.x(x,C.n,u,C.d,C.e,0,C.j),1))
m.push(C.N)
x=A.a([new B.aoN(t.r,u)],n)
if(r>0)C.c.v(x,A.a([C.ai,N.enz(C.o,D.bB6,r),C.aP,A.d(""+r+" n\xe3o lidas",u,u,u,u,u,F.axC,u,u,u)],n))
m.push(A.x(x,C.d6,u,C.d,C.e,0,C.j))
m=A.G(m,C.n,u,C.d,C.e,0,u)
x=t.f
w=A.d("#"+t.b+" "+x,u,2,C.y,u,u,D.eef,u,u,u)
v=t.x
x=A.a([new B.Hl(B.efz(x,v),C.cq,R.P6,u)],n)
if(s.a.c)x.push(new B.Hl("Prioridade "+q,B.et9(q),C.ED,u))
if(s.a.c&&t.ax.length!==0)x.push(new B.Hl(t.ax,C.aq,C.he,u))
m=A.a([m,C.Z,w,C.M,A.cG(C.aG,x,C.aW,u,6,6)],n)
if(v.length!==0)C.c.v(m,A.a([C.M,A.d(v,u,2,C.y,u,u,D.IY,u,u,u)],n))
m.push(C.Z)
x=t.Q
m.push(A.cG(C.aG,A.a([A.d("Aberto em "+B.ecw(x)+" ("+B.efA(x)+")",u,u,u,u,u,D.ecG,u,u,u),A.d("\xdaltima mensagem "+B.efA(t.w),u,u,u,u,u,D.ay7,u,u,u)],n),C.aW,u,4,14))
return A.b4(!1,C.H,!0,u,A.aG(!1,o,!0,new A.B(C.af,A.x(m,C.n,u,C.d,C.e,0,C.j),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,new B.dHP(s,t),u,u,u,u,u,u,u),C.h,C.x,0,u,u,new A.bk(p,C.bp),u,u,C.T)},
$S:74}
B.dHP.prototype={
$0(){this.a.JU(this.b)
return null},
$S:0}
B.dt4.prototype={
$0(){return this.a.f=!0},
$S:0}
B.dt5.prototype={
$0(){return this.a.f=!1},
$S:0}
B.dt6.prototype={
$2(d,e){var x=this.a,w=x.f,v=w?G.uP:G.r3
x=w?null:x.gamT()
return I.Wt(52,x,C.o,v,null,e.b,"Abrir chamado")},
$S:z+10}
B.dab.prototype={
$0(){var x=this.a
if(x.c!=null)x.lY(!0)},
$S:0}
B.dad.prototype={
$0(){var x=this.a
x.x=!0
x.z=null},
$S:0}
B.dae.prototype={
$0(){var x,w,v,u,t=this.a
t.w=this.b
for(w=J.af(this.c);w.t();){x=w.gC(w)
v=x.a
u=t.r
if(v===(u===$?t.r=t.a.c:u).a)t.r=x}t.x=!1
t.z=null},
$S:0}
B.daf.prototype={
$2(d,e){},
$S:18}
B.dag.prototype={
$0(){var x=this.a
x.x=!1
x.z="N\xe3o foi poss\xedvel carregar a conversa."},
$S:0}
B.daj.prototype={
$1(d){var x=this.a.f,w=x.f
if(w.length===0)return
w=C.c.gd1(w).Q
w.toString
x.fm(w,C.ce,C.fd)},
$S:4}
B.dah.prototype={
$0(){return this.a.y=!0},
$S:0}
B.dai.prototype={
$0(){return this.a.y=!1},
$S:0}
B.dac.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.dal.prototype={
$1(d){this.a.Ob(d)
return null},
$S:2}
B.dak.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=A.a([],y.X)
for(x=y.N,w=this.a,v=y.p,u=0;u<5;++u){t=D.cwS[u]
s=A.a([],v)
r=w.r
if((r===$?w.r=w.a.c:r).r===t)s.push(D.bAJ)
r=w.r
if((r===$?w.r=w.a.c:r).r===t)s.push(C.N)
s.push(A.d(B.e4P(t),q,q,q,q,q,q,q,q,q))
p.push(M.bED(A.G(s,C.i,q,C.d,C.e,0,q),t,x))}return p},
$S:z+11}
B.dam.prototype={
$1(d){this.a.Ob(this.b)
return null},
$S:7}
B.dan.prototype={
$0(){this.a.DF()
return null},
$S:0}
B.dao.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o=this.a,n=J.t(o.w,e),m=o.a.d,l=n.c,k=m?l==="admin":l==="usuario"
if(l==="admin")x="Equipe Estudos Jur\xeddicos"
else x=m?o.gj2().e:"Voc\xea"
o=k?C.aE:C.a2
m=A.ad(d,C.Y,y.l).w
l=k?C.o:C.x
w=A.ai(k?C.o:C.a0,1)
v=k?16:4
u=k?4:16
t=A.d(x,p,p,p,p,p,A.ae(p,p,k?C.bb:C.a3,p,p,p,p,p,"Barlow",p,p,12,p,p,C.q,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
s=V.jL(n.d,p,p,D.e9r,p)
r=B.ecw(n.e)
q=y.p
return N.e8s(A.a([new A.bM(o,p,p,A.w(p,A.x(A.a([t,C.cu,s,C.aa,A.d(r,p,p,p,p,p,A.ae(p,p,k?C.bb:C.a3,p,p,p,p,p,"Barlow",p,p,11,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],q),C.n,p,C.d,C.e,0,C.j),C.h,p,new A.aE(0,m.a.a*0.82,0,1/0),new A.u(l,p,w,new A.aC(C.eR,C.eR,new A.ao(v,v),new A.ao(u,u)),p,p,C.l),p,p,p,C.bi,D.b6B,p,p,p),p)],q))},
$S:z+12};(function aliases(){var x=B.asu.prototype
x.b9q=x.aj
x.b9r=x.m})();(function installTearOffs(){var x=a._instance_0u,w=a.installInstanceTearOff
var v
x(v=B.aqM.prototype,"gaf4","af5",2)
w(v,"gbVh",0,0,null,["$1$silencioso","$0"],["lY","DF"],4,0,0)
x(v,"gbIO","J3",1)
x(B.aqm.prototype,"gamT","tL",1)
x(v=B.apV.prototype,"gaf4","af5",2)
x(v,"gamT","tL",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.U,[B.aAv,B.a28,B.aoN,B.aN6,B.Hl])
w(A.bD,[B.e5M,B.e0V,B.bTT,B.bTU,B.bTW,B.bTX,B.bTY,B.bTZ,B.dHE,B.dHF,B.dHG,B.dHJ,B.dHK,B.dHL,B.dHM,B.dHO,B.dHI,B.dHz,B.dHT,B.dHW,B.dHX,B.daj,B.dal,B.dak,B.dam])
w(A.T,[B.nx,B.Z1,B.ag8])
w(A.c3,[B.bTV,B.c6V,B.dHA,B.dHB,B.dHC,B.dHD,B.dHU,B.dHR,B.dHV,B.dHS,B.dHQ,B.dHY,B.dHP,B.dt4,B.dt5,B.dab,B.dad,B.dae,B.dag,B.dah,B.dai,B.dac,B.dan])
w(A.cn,[B.c4A,B.dHN,B.dHH,B.dI_,B.dHZ,B.dt6,B.daf,B.dao])
w(A.R,[B.CJ,B.UY,B.Cy,B.a8k])
w(A.Z,[B.aqM,B.aqm,B.apV,B.asu])
v(B.aOJ,B.asu)
v(B.aWi,A.bx)
x(B.asu,A5.f6)})()
A.bm(b.typeUniverse,JSON.parse('{"aAv":{"U":[],"h":[]},"UY":{"R":[],"h":[]},"Cy":{"R":[],"h":[]},"a28":{"U":[],"h":[]},"aoN":{"U":[],"h":[]},"aN6":{"U":[],"h":[]},"Hl":{"U":[],"h":[]},"CJ":{"R":[],"h":[]},"aqM":{"Z":["CJ"]},"aqm":{"Z":["UY"]},"apV":{"Z":["Cy"]},"a8k":{"R":[],"h":[]},"aOJ":{"Z":["a8k"]},"aWi":{"bx":[],"aQ":[]}}'))
var y=(function rtii(){var x=A.D
return{w:x("nx"),L:x("o<w6>"),G:x("o<nx>"),R:x("o<Z1>"),v:x("o<dJ>"),X:x("o<tC<c>>"),s:x("o<c>"),p:x("o<h>"),U:x("o<aQ?>"),a:x("K<nx>"),K:x("K<Z1>"),f:x("S<@,@>"),l:x("de"),t:x("Z1"),Y:x("dJ"),N:x("c"),O:x("z<c>"),j:x("z<C>"),q:x("fE"),y:x("hH"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.KH=new A.av(C.o,2,C.B,-1)
D.aU0=new A.F(1,0.6039215686274509,0.6392156862745098,0.7098039215686275,C.p)
D.b2j=new A.hC(0.6,-0.28,0.735,0.045)
D.b6i=new A.P(12,10,12,12)
D.b6B=new A.P(14,10,14,9)
D.b7K=new A.P(16,8,16,96)
D.bv9=new A.a9(C.cQ,null,C.a3,null,null,null)
D.bwx=new A.a9(C.Ev,null,C.a5,null,null,null)
D.byI=new A.a9(A6.OR,null,null,null,null,null)
D.bAJ=new A.a9(C.dL,18,null,null,null,null)
D.bB6=new A.a9(C.pl,22,C.a5,null,null,null)
D.bD1=new A.cz(0.1,0.4,C.ad)
D.dHV=new A.W("abertos","Em aberto")
D.dFr=new A.W("aberto","Aberto")
D.dGy=new A.W("em_atendimento","Em atendimento")
D.dGe=new A.W("aguardando_usuario","Aguardando pessoa")
D.dHK=new A.W("resolvido","Resolvido")
D.cmf=x([D.dHV,D.dFr,D.dGy,D.dGe,D.dHK,W.t3],A.D("o<+(c,c)>"))
D.cwS=x(["aberto","em_atendimento","aguardando_usuario","resolvido","fechado"],y.s)
D.cBn=x([],y.G)
D.cBo=x([],y.R)
D.cGu=x(["id,avatar_url,plano,is_premium,celular,whatsapp","id,avatar_url,plano,is_premium,whatsapp","id,avatar_url,plano,is_premium","id,avatar_url,plano","id,avatar_url"],y.s)
D.cPg=x([-0.9,0,0.9],A.D("o<O>"))
D.cQy=x(["aberto","em_atendimento","aguardando_usuario","resolvido"],y.s)
D.dhd={resolvido:0,fechado:1}
D.wc=new A.c1(D.dhd,2,A.D("c1<c>"))
D.dVV=new A.am(148,48)
D.elx=new A.H("Erro ao enviar mensagem. Tente de novo.",null,null,null,null,null,null,null,null,null,null)
D.dYe=new A.ey(D.elx,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.erw=new A.H("Erro ao abrir chamado. Tente de novo.",null,null,null,null,null,null,null,null,null,null)
D.dYi=new A.ey(D.erw,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.ejU=new A.H("Preencha todos os campos",null,null,null,null,null,null,null,null,null,null)
D.dYS=new A.ey(D.ejU,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.en7=new A.H("Erro ao mudar o status.",null,null,null,null,null,null,null,null,null,null)
D.dZ0=new A.ey(D.en7,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.IY=new A.v(!0,C.a3,null,"Barlow",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Ja=new A.v(!0,C.a5,null,"Barlow",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9r=new A.v(!0,C.a5,null,"Barlow",null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9C=new A.v(!0,C.a5,null,"Barlow",null,null,16.5,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ea7=new A.v(!0,C.a5,null,"Barlow",null,null,20,C.ak,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ay7=new A.v(!0,C.a3,null,"Barlow",null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecG=new A.v(!0,C.a5,null,"Barlow",null,null,12.5,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eef=new A.v(!0,C.a5,null,"Barlow",null,null,15,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eit=new A.H("Novo chamado",null,null,null,null,null,null,null,null,null,null)
D.e9d=new A.v(!0,C.a3,null,"Barlow",null,null,12,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ekn=new A.H("Triagem interna",null,D.e9d,null,null,null,null,null,null,null,null)
D.elY=new A.H("Mensagem",null,H.AU,null,null,null,null,null,null,null,null)
D.egg=new A.v(!0,C.a3,null,"Barlow",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.enK=new A.H("Voc\xea recebe um e-mail confirmando o chamado e outro quando a equipe responder.",null,D.egg,C.I,null,null,null,null,null,null,null)
D.epm=new A.H("Assunto",null,H.AU,null,null,null,null,null,null,null,null)
D.fgi=new A.z("suporte-busca",y.O)
D.fiu=new A.z("suporte-campo-mensagem",y.O)
D.fmX=new A.z("suporte-enviar-mensagem",y.O)
D.fmY=new A.z("suporte-novo-chamado",y.O)
D.fqN=new B.a28("Novo chamado","A equipe responde nesta conversa",null,null,null)})()};
(a=>{a["HD7Cj1inFxUjoTfygfGx9bjFwXw="]=a.current})($__dart_deferred_initializers__);