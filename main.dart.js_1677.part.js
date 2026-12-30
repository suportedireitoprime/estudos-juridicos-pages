((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,S,T,U,H,I,F,G,K,L,M,V,N,W,X,Y,Z,O,E,A_,B={
e7D(d,e,f,g,h){return new B.aAw(g,d,h,f,e,null)},
aAw:function aAw(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.x=h
_.a=i},
m9(d){var x=d==null?null:C.b.p(J.a_(d))
return x==null?"":x},
ec5(d){var x
if(typeof d=="number")x=C.k.ab(d)
else{x=A.ba(B.m9(d),null)
if(x==null)x=0}return x},
dPY(d){var x=A.em(B.m9(d))
return x==null?null:x.hT()},
e3Y(d){var x="Aberto"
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
f55(d){var x
switch(d){case"resolvido":x=C.bw
break
case"fechado":x=C.a3
break
case"aguardando_usuario":x=C.ar
break
case"em_atendimento":x=C.cq
break
default:x=C.o
break}return x},
dTu(d){var x,w,v,u=d.toLowerCase()
for(x=0;x<24;++x){w="\xe1\xe0\xe2\xe3\xe4\xe9\xe8\xea\xeb\xed\xec\xee\xef\xf3\xf2\xf4\xf5\xf6\xfa\xf9\xfb\xfc\xe7\xf1"[x]
v="aaaaaeeeeiiiiooooouuuucn"[x]
u=A.a4(u,w,v)}return u},
eeJ(d,e){var x=new B.e4W(B.dTu(d+" "+e)),w=y.s
if(x.$1(A.a(["pagamento","pix","cartao","assinatura","premium","plano","cobranca","reembolso","estorno"],w)))return"Pagamento e plano"
if(x.$1(A.a(["login","senha","entrar","acesso","conta","google","cadastro"],w)))return"Login e conta"
if(x.$1(A.a(["erro","nao abre","nao carrega","travou","bug","falha","quebrou"],w)))return"Erro no aplicativo"
if(x.$1(A.a(["audio","video","aula","lei","artigo","questao","flashcard","conteudo","livro"],w)))return"Conte\xfado"
if(x.$1(A.a(["sugestao","ideia","melhoria"],w)))return"Sugest\xe3o"
return"Outro assunto"},
e3q(d){var x,w,v,u,t,s=36e8
if(D.wc.k(0,d.r))return"Baixa"
x=B.dTu(d.f+" "+d.x)
w=C.c.aO(A.a(["urgente","pagamento","pix","nao consigo entrar","sem acesso","cobranca"],y.s),C.b.gdW(x))
v=d.w
if(v==null)v=d.Q
if(v==null)u=C.a_
else{t=Date.now()
u=new A.aD(t,0,!1).c7(v)}if(w||d.z>=3||C.m.af(u.a,s)>=48)return"Alta"
if(d.z>0||C.m.af(u.a,s)>=12)return"M\xe9dia"
return"Normal"},
eeK(d){var x,w,v
if(d==null)return"sem data registrada"
x=Date.now()
x=new A.aD(x,0,!1).c7(d).a
if(x<0||C.m.af(x,6e7)<1)return"agora mesmo"
w=C.m.af(x,6e7)
if(w<60)return"h\xe1 "+w+" min"
w=C.m.af(x,36e8)
if(w<24)return"h\xe1 "+w+" h"
x=C.m.af(x,864e8)
if(x<30)return x===1?"h\xe1 1 dia":"h\xe1 "+x+" dias"
v=C.m.af(x,30)
return v===1?"h\xe1 1 m\xeas":"h\xe1 "+v+" meses"},
f7F(d,e){var x,w,v,u=C.b.p(d)
u=u.length!==0?u:C.b.p(e)
x=C.b.dv(u,A.V("[\\s@._-]+",!0,!1,!1,!1))
w=A.a3(x).i("X<1>")
v=A.I(new A.X(x,new B.e00(),w),w.i("M.E"))
x=v.length
if(x===0)return"?"
if(x===1)return C.b.Z(C.c.gN(v),0,1).toUpperCase()
return(C.b.Z(C.c.gN(v),0,1)+C.b.Z(C.c.gam(v),0,1)).toUpperCase()},
e6X(d){var x,w,v,u,t,s,r="created_at",q="foto_url",p="telefone",o=J.Q(d),n=B.m9(o.h(d,"id")),m=B.ec5(o.h(d,"numero")),l=B.m9(o.h(d,"user_id")),k=B.m9(o.h(d,"email")),j=B.m9(o.h(d,"nome")),i=B.m9(o.h(d,"assunto")),h=B.m9(o.h(d,"status")).length===0?"aberto":B.m9(o.h(d,"status")),g=B.dPY(o.h(d,"ultima_mensagem_em"))
if(g==null)g=B.dPY(o.h(d,r))
x=B.m9(o.h(d,"ultima_mensagem_resumo"))
w=B.ec5(o.h(d,"nao_lidas_usuario"))
v=B.ec5(o.h(d,"nao_lidas_admin"))
u=B.dPY(o.h(d,r))
t=B.m9(o.h(d,q)).length!==0?B.m9(o.h(d,q)):B.m9(o.h(d,"avatar_url"))
if(B.m9(o.h(d,p)).length!==0)s=B.m9(o.h(d,p))
else s=B.m9(o.h(d,"celular")).length!==0?B.m9(o.h(d,"celular")):B.m9(o.h(d,"whatsapp"))
return new B.nr(n,m,l,k,j,i,h,g,x,w,v,u,t,s,B.m9(o.h(d,"plano")))},
el0(d){var x=J.Q(d)
B.m9(x.h(d,"id"))
B.m9(x.h(d,"chamado_id"))
return new B.YZ(B.m9(x.h(d,"autor_tipo")),B.m9(x.h(d,"mensagem")),B.dPY(x.h(d,"created_at")))},
ebF(d){var x,w
if(d==null)return""
x=new A.aD(Date.now(),0,!1)
w=C.b.aQ(C.m.q(A.jr(d)),2,"0")+":"+C.b.aQ(C.m.q(A.kT(d)),2,"0")
if(A.cP(d)===A.cP(x)&&A.cK(d)===A.cK(x)&&A.dm(d)===A.dm(x))return"Hoje, "+w
return C.b.aQ(C.m.q(A.dm(d)),2,"0")+"/"+C.b.aQ(C.m.q(A.cK(d)),2,"0")+"/"+A.cP(d)+", "+w},
esf(d){var x
switch(d){case"Alta":x=C.o
break
case"M\xe9dia":x=C.ar
break
default:x=C.a3
break}return x},
e9N(d,e){return new B.CJ(d,e,null)},
e4W:function e4W(d){this.a=d},
e00:function e00(){},
nr:function nr(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
YZ:function YZ(d,e,f){this.c=d
this.d=e
this.e=f},
agb:function agb(){this.a=null},
bTN:function bTN(){},
bTO:function bTO(){},
bTP:function bTP(d){this.a=d},
bTQ:function bTQ(d){this.a=d},
bTR:function bTR(d){this.a=d},
bTS:function bTS(d){this.a=d},
bTT:function bTT(d){this.a=d},
a28:function a28(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
c6G:function c6G(d,e){this.a=d
this.b=e},
aoM:function aoM(d,e){this.c=d
this.a=e},
aN4:function aN4(d,e){this.c=d
this.a=e},
c4k:function c4k(){},
Hm:function Hm(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
CJ:function CJ(d,e,f){this.c=d
this.e=e
this.a=f},
aqL:function aqL(d,e){var _=this
_.d=$
_.e=d
_.f=!0
_.r=null
_.w="abertos"
_.x=e
_.y=""
_.c=_.a=_.z=null},
dGL:function dGL(d){this.a=d},
dGM:function dGM(d){this.a=d},
dGN:function dGN(d,e){this.a=d
this.b=e},
dGO:function dGO(d){this.a=d},
dGP:function dGP(){},
dGQ:function dGQ(){},
dGR:function dGR(d){this.a=d},
dGU:function dGU(){},
dGV:function dGV(){},
dGW:function dGW(d){this.a=d},
dGX:function dGX(d){this.a=d},
dGZ:function dGZ(){},
dGY:function dGY(d){this.a=d},
dGS:function dGS(d){this.a=d},
dGT:function dGT(d){this.a=d},
dGK:function dGK(d,e){this.a=d
this.b=e},
dH3:function dH3(){},
dH4:function dH4(d){this.a=d},
dH6:function dH6(d){this.a=d},
dH1:function dH1(d,e){this.a=d
this.b=e},
dH5:function dH5(d){this.a=d},
dH2:function dH2(d){this.a=d},
dH7:function dH7(d,e){this.a=d
this.b=e},
dH0:function dH0(d,e){this.a=d
this.b=e},
dH8:function dH8(d){this.a=d},
dHa:function dHa(){},
dH9:function dH9(d,e){this.a=d
this.b=e},
dH_:function dH_(d,e){this.a=d
this.b=e},
UW:function UW(d,e){this.c=d
this.a=e},
aql:function aql(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=null},
dsf:function dsf(d){this.a=d},
dsg:function dsg(d){this.a=d},
dsh:function dsh(d){this.a=d},
Cy:function Cy(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apU:function apU(d,e,f){var _=this
_.d=$
_.e=d
_.f=e
_.r=$
_.w=f
_.x=!0
_.y=!1
_.c=_.a=_.Q=_.z=null},
d9b:function d9b(d){this.a=d},
d9d:function d9d(d){this.a=d},
d9e:function d9e(d,e,f){this.a=d
this.b=e
this.c=f},
d9f:function d9f(){},
d9g:function d9g(d){this.a=d},
d9j:function d9j(d){this.a=d},
d9h:function d9h(d){this.a=d},
d9i:function d9i(d){this.a=d},
d9c:function d9c(d,e){this.a=d
this.b=e},
d9l:function d9l(d){this.a=d},
d9k:function d9k(d){this.a=d},
d9m:function d9m(d,e){this.a=d
this.b=e},
d9n:function d9n(d){this.a=d},
d9o:function d9o(d){this.a=d},
a8l:function a8l(d,e,f,g,h,i,j,k,l){var _=this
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
_.b3$=d
_.b1$=e
_.bS$=f
_.b5$=g
_.c=_.a=null},
aWg:function aWg(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
asu:function asu(){}},D,P,A0,A1,A2,A3,A4,A5,A6,Q,A7,A8,A9,Aa,Ab,R,Ac
J=c[1]
A=c[0]
C=c[2]
S=c[522]
T=c[314]
U=c[208]
H=c[1020]
I=c[262]
F=c[1119]
G=c[696]
K=c[198]
L=c[1073]
M=c[211]
V=c[299]
N=c[207]
W=c[297]
X=c[334]
Y=c[386]
Z=c[1138]
O=c[172]
E=c[713]
A_=c[620]
B=a.updateHolder(c[14],B)
D=c[1136]
P=c[378]
A0=c[317]
A1=c[599]
A2=c[312]
A3=c[300]
A4=c[320]
A5=c[319]
A6=c[318]
Q=c[313]
A7=c[676]
A8=c[656]
A9=c[338]
Aa=c[1137]
Ab=c[581]
R=c[1043]
Ac=c[245]
B.aAw.prototype={
A(d){var x=this
return new B.a8l(x.c,x.d,x.e,x.f,"Tentar de novo","Reconectando",x.x,220,null)},
gaq(){return this.e}}
B.nr.prototype={}
B.YZ.prototype={}
B.agb.prototype={
gDW(){var x,w=$.b3().b
w===$&&A.e()
w=w.gaP().e.a
x=w==null?null:w.r
if(x==null)throw A.y(A.aX("Entre na sua conta para falar com o suporte."))
return x.a},
Sv(d){return this.bNG(d)},
bNG(d){var x=0,w=A.m(y.H),v=1,u=[],t,s,r,q,p,o
var $async$Sv=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
r=$.b3().b
r===$&&A.e()
r=r.ax
r===$&&A.e()
q=y.N
x=6
return A.b(r.ru("suporte-email",A.a7(["chamado_id",d],q,q)),$async$Sv)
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
return A.l($async$Sv,w)},
As(d){return this.cb3(d)},
cb3(c1){var x=0,w=A.m(y.a),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
var $async$As=A.i(function(c2,c3){if(c2===1){t.push(c3)
x=u}for(;;)switch(x){case 0:s.gDW()
j=$.b3().b
j===$&&A.e()
i=j.a1("suporte_chamados").av(0,"id,numero,user_id,email,nome,assunto,status,ultima_mensagem_em,ultima_mensagem_resumo,nao_lidas_usuario,nao_lidas_admin,created_at")
x=3
return A.b((!c1?i.a8("user_id",s.gDW()):i).bi(0,"ultima_mensagem_em",!1).c4(200),$async$As)
case 3:h=c3
j=y.G
g=A.a([],j)
for(f=y.f,e=J.fs(h,f),d=J.af(e.a),e=e.$ti,a0=new A.hk(d,e.i("hk<1>")),e=e.c;a0.t();)g.push(B.e6X(e.a(d.gC(d))))
r=g
if(!c1||J.am(r)===0){v=r
x=1
break}g=r
g=new A.ab(g,new B.bTN(),A.a3(g).i("ab<1,c>")).bI(0,new B.bTO())
g=A.ct(g,g.$ti.i("M.E"))
a1=A.I(g,A.N(g).c)
q=a1
if(J.am(q)===0){v=r
x=1
break}g=y.N,a2=0
case 4:if(!(a2<5)){x=6
break}p=D.cGp[a2]
u=8
e=$.b3().b
e===$&&A.e()
e=e.a1("profiles").av(0,p)
d=e.ez(e.eB("id","in.("+e.o9(q)+")"))
x=11
return A.b(new A.iA(d.a,d.b,A.fC("supabase.postgrest"),e.$ti),$async$As)
case 11:o=c3
n=A.J(g,f)
for(e=J.fs(o,f),d=J.af(e.a),e=e.$ti,a0=new A.hk(d,e.i("hk<1>")),e=e.c;a0.t();){m=e.a(d.gC(d))
a3=J.r(m,"id")
a3=a3==null?null:C.b.p(J.a_(a3))
if(a3==null)a3=""
J.t1(n,a3,new B.bTP(m))}l=A.a([],j)
for(e=r,d=e.length,a4=0;a4<e.length;e.length===d||(0,A.K)(e),++a4){k=e[a4]
a0=k
a3=J.r(n,k.c)
a3=a3==null?null:J.r(a3,"avatar_url")
a3=a3==null?null:C.b.p(J.a_(a3))
if(a3==null)a3=""
a5=J.r(n,k.c)
a5=a5==null?null:J.r(a5,"celular")
a5=a5==null?null:C.b.p(J.a_(a5))
if((a5==null?"":a5).length!==0){a5=J.r(n,k.c)
a5=a5==null?null:J.r(a5,"celular")
a5=a5==null?null:C.b.p(J.a_(a5))
if(a5==null)a5=""}else{a5=J.r(n,k.c)
a5=a5==null?null:J.r(a5,"whatsapp")
a5=a5==null?null:C.b.p(J.a_(a5))
if(a5==null)a5=""}a6=J.r(n,k.c)
a6=a6==null?null:J.r(a6,"plano")
a6=a6==null?null:C.b.p(J.a_(a6))
if((a6==null?"":a6).length!==0){a6=J.r(n,k.c)
a6=a6==null?null:J.r(a6,"plano")
a6=a6==null?null:C.b.p(J.a_(a6))
if(a6==null)a6=""}else{a6=J.r(n,k.c)
a6=J.E(a6==null?null:J.r(a6,"is_premium"),!0)?"Premium":""}a7=a0.a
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
J.b6(l,new B.nr(a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,a3,a5,a0))}e=l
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
return A.l($async$As,w)},
aaB(d){return this.cbW(d)},
cbW(d){var x=0,w=A.m(y.K),v,u=this,t,s,r,q,p
var $async$aaB=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u.gDW()
t=$.b3().b
t===$&&A.e()
x=3
return A.b(t.a1("suporte_mensagens").av(0,"id,chamado_id,autor_tipo,mensagem,created_at").a8("chamado_id",d).bi(0,"created_at",!0).c4(500),$async$aaB)
case 3:s=f
t=A.a([],y.R)
for(r=J.fs(s,y.f),q=J.af(r.a),r=r.$ti,p=new A.hk(q,r.i("hk<1>")),r=r.c;p.t();)t.push(B.el0(r.a(q.gC(q))))
v=t
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$aaB,w)},
a6C(d,e){return this.c_1(d,e)},
c_1(d,e){var x=0,w=A.m(y.w),v,u=this,t,s,r,q,p,o
var $async$a6C=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:u.gDW()
t=$.b3().b
t===$&&A.e()
s=y.z
q=B
p=A
o=y.f
x=3
return A.b(t.h0("suporte_abrir_chamado_estudos",A.a7(["p_assunto",d,"p_mensagem",e],y.N,s),s),$async$a6C)
case 3:r=q.e6X(p.bQ(o.a(g),s,s))
u.Sv(r.a)
v=r
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$a6C,w)},
a8N(d,e){return this.c6V(d,e)},
c6V(d,e){var x=0,w=A.m(y.t),v,u=this,t,s,r,q,p,o,n,m,l
var $async$a8N=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:u.gDW()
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
return A.b(t.h0("suporte_enviar_mensagem_estudos",A.a7(["p_chamado_id",d,"p_mensagem",e],y.N,s),s),$async$a8N)
case 3:q=p.el0(o.bQ(n.a(m.bQ(l.a(g),s,s).h(0,"mensagem")),s,s))
u.Sv(d)
v=q
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$a8N,w)},
aaw(d){return this.cbH(d)},
cbH(d){var x=0,w=A.m(y.H),v=this,u,t
var $async$aaw=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:v.gDW()
u=$.b3().b
u===$&&A.e()
t=y.z
x=2
return A.b(u.h0("suporte_marcar_lido_estudos",A.a7(["p_chamado_id",d],y.N,t),t),$async$aaw)
case 2:return A.k(null,w)}})
return A.l($async$aaw,w)},
a6V(d,e){return this.c_M(d,e)},
c_M(d,e){var x=0,w=A.m(y.w),v,u=this,t,s,r,q,p
var $async$a6V=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:u.gDW()
t=$.b3().b
t===$&&A.e()
s=y.z
r=B
q=A
p=y.f
x=3
return A.b(t.h0("suporte_alterar_status_estudos",A.a7(["p_chamado_id",d,"p_status",e],y.N,s),s),$async$a6V)
case 3:v=r.e6X(q.bQ(p.a(g),s,s))
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$a6V,w)},
cdU(d){var x,w,v,u,t
this.abi()
try{v=$.b3().b
v===$&&A.e()
u=Date.now()
v=v.ch
v===$&&A.e()
this.a=v.Uz(0,"suporte-chamados-"+1000*u,C.xd).FE(new B.bTQ(d),C.o5,"public","suporte_chamados").FE(new B.bTR(d),C.as1,"public","suporte_mensagens").Zg(0)}catch(t){x=A.a2(t)
w=A.ak(t)}},
cdV(d,e){var x,w,v,u,t
this.abi()
try{v=$.b3().b
v===$&&A.e()
u=Date.now()
v=v.ch
v===$&&A.e()
this.a=v.Uz(0,"suporte-conversa-"+d+"-"+1000*u,C.xd).ab1(new B.bTS(e),C.o5,new K.ZX(L.HB,"chamado_id",d),"public","suporte_mensagens").ab1(new B.bTT(e),C.as2,new K.ZX(L.HB,"id",d),"public","suporte_chamados").Zg(0)}catch(t){x=A.a2(t)
w=A.ak(t)}},
abi(){var x,w,v,u,t=this.a
this.a=null
if(t==null)return
try{v=$.b3().b
v===$&&A.e()
v=v.ch
v===$&&A.e()
v.xp(t)}catch(u){x=A.a2(u)
w=A.ak(u)}}}
B.a28.prototype={
A(d){var x=this,w=null,v=A.ad(d,C.bz,y.l).w,u=y.p,t=A.a([A.d(x.c,w,1,C.x,w,w,D.e8a,w,w,w)],u)
t.push(A.d(x.d,w,1,C.x,w,w,F.AT,w,w,w))
u=A.a([new A.dQ(new B.c6G(x,d),"Voltar",w),C.U,A.a1(A.w(t,C.n,w,C.d,C.e,0,C.j),1)],u)
t=x.f
if(t!=null)u.push(t)
return A.v(w,A.G(u,C.i,w,C.d,C.e,0,w),C.h,w,w,A9.ld,w,w,w,w,new A.P(16,v.r.b+8,16,12),w,w,w)},
gaq(){return this.c}}
B.aoM.prototype={
A(d){var x,w=null,v=this.c,u=B.f55(v),t=u.j(0.16),s=A.ai(u.j(0.55),1),r=A.q(999)
A:{if("em_atendimento"===v||"resolvido"===v){x=E.asw
break A}if("aguardando_usuario"===v){x=E.dzc
break A}if("fechado"===v){x=E.dzd
break A}x=E.asx
break A}return A.v(w,A.G(A.a([new O.ZO(x,9,w),C.aW,A.d(B.e3Y(v),w,w,w,w,w,A.ae(w,w,u,w,w,w,w,w,"Barlow",w,w,12,w,w,C.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],y.p),C.i,w,C.d,C.F,0,w),C.h,w,w,new A.t(t,w,s,r,w,w,C.l),w,w,w,w,C.NF,w,w,w)}}
B.aN4.prototype={
A(d){var x,w,v=null,u=this.c,t=u.as
t=C.b.R(t,"http")?t:""
x=t.length===0
w=x?v:new A.pg(t,1,v,C.cl)
x=x?v:new B.c4k()
return O.ejM(2.5,A3.Iw(C.b4,A.d(B.f7F(u.e,u.d),v,v,v,v,v,A.ae(v,v,C.a5,v,v,v,v,v,"Barlow",v,v,17.28,v,v,C.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),w,v,x,24),2,v,48)}}
B.Hm.prototype={
A(d){var x=null,w=this.d,v=w.j(0.14),u=A.ai(w.j(0.5),1),t=A.q(999),s=y.p,r=A.a([],s)
C.c.v(r,A.a([A.an(this.e,w,x,x,x,13),C.bC],s))
r.push(A.d(this.c,x,x,x,x,x,A.ae(x,x,w,x,x,x,x,x,"Barlow",x,x,11.5,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x))
return A.v(x,A.G(r,C.i,x,C.d,C.F,0,x),C.h,x,x,new A.t(v,x,u,t,x,x,C.l),x,x,x,x,C.nJ,x,x,x)}}
B.CJ.prototype={
J(){return new B.aqL(D.cBi,new A.cq(C.b_,$.aA()))}}
B.aqL.prototype={
gr1(){var x=this.d
if(x===$){this.a.toString
x=this.d=new B.agb()}return x},
a2(){var x=this
x.a7()
x.DI()
x.gr1().cdU(x.gaf_())},
m(){var x=this,w=x.z
if(w!=null)w.V(0)
w=x.x
w.a4$=$.aA()
w.X$=0
x.gr1().abi()
x.a_()},
af0(){var x=this.z
if(x!=null)x.V(0)
this.z=A.cD(C.hV,new B.dGL(this))},
lW(d){return this.bmt(d)},
DI(){return this.lW(!1)},
bmt(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$lW=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(!d&&s.c!=null)s.l(new B.dGM(s))
u=4
x=7
return A.b(s.gr1().As(s.a.c),$async$lW)
case 7:r=f
if(s.c==null){x=1
break}s.l(new B.dGN(s,r))
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.a2(n)
p=A.ak(n)
if(s.c==null){x=1
break}s.l(new B.dGO(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$lW,w)},
bpC(d){var x=this.e
switch(d){case"abertos":x=J.bN(x,new B.dGP()).gD(0)
break
case"resolvido":x=J.bN(x,new B.dGQ()).gD(0)
break
case"todos":x=J.am(x)
break
default:x=J.bN(x,new B.dGR(d)).gD(0)
break}return x},
gbV_(){var x,w,v=this,u=v.w,t=v.e
switch(u){case"abertos":u=J.bN(t,new B.dGU())
u=A.I(u,u.$ti.i("M.E"))
break
case"resolvido":u=J.bN(t,new B.dGV())
u=A.I(u,u.$ti.i("M.E"))
break
case"todos":u=A.I(t,y.w)
break
default:u=J.bN(t,new B.dGW(v))
u=A.I(u,u.$ti.i("M.E"))
break}x=B.dTu(C.b.p(v.y))
if(x.length!==0){t=A.a3(u).i("X<1>")
w=A.I(new A.X(u,new B.dGX(x),t),t.i("M.E"))}else w=u
if(v.a.c)C.c.bg(w,new B.dGY(new B.dGZ()))
return w},
gbUZ(){return J.k1(this.e,0,new B.dGS(this))},
J6(){var x=0,w=A.m(y.H),v,u=this,t,s
var $async$J6=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.b(A.ag(s,!1).al(A.bm(new B.dGT(u),null,y.w)),$async$J6)
case 3:t=e
if(t==null||u.c==null){x=1
break}x=4
return A.b(u.lW(!0),$async$J6)
case 4:if(u.c==null){x=1
break}x=5
return A.b(u.JV(t),$async$J6)
case 5:case 1:return A.k(v,w)}})
return A.l($async$J6,w)},
JV(d){return this.bdK(d)},
bdK(d){var x=0,w=A.m(y.H),v=this,u
var $async$JV=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ag(u,!1).al(A.bm(new B.dGK(v,d),null,y.H)),$async$JV)
case 2:x=v.c!=null?3:4
break
case 3:x=5
return A.b(v.lW(!0),$async$JV)
case 5:case 4:return A.k(null,w)}})
return A.l($async$JV,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.gbV_(),i=l.a.c,h=i?k:new A.IZ(D.byA,k,C.f,C.o,l.gbIv(),!0,C.Bl,D.egB,D.fli),g=i?"Suporte":"Fale com o Suporte"
i=i?""+J.bN(l.e,new B.dH3()).gD(0)+" abertos, "+l.gbUZ()+" n\xe3o lidas":"Chamados e conversa com a equipe"
x=l.a
w=x.e
v=A.be(k,k,k,k,P.a4U,k,k,new B.dH4(l),k,k,k,"Atualizar",k)
x=x.c?"Buscar nome, e-mail, telefone, assunto ou n\xfamero":"Buscar nos meus chamados"
u=l.y.length===0?k:A.be(k,k,k,k,D.bv_,k,k,new B.dH5(l),k,k,k,"Limpar busca",k)
u=A.d3(k,C.t,!1,k,!0,C.u,k,A.d5(),l.x,k,k,k,k,k,2,A.eq(k,new A.ce(4,A.q(14),C.bo),k,k,k,k,k,k,!0,new A.ce(4,A.q(14),C.bo),k,k,k,k,k,C.y,!0,k,k,k,k,new A.ce(4,A.q(14),D.KB),k,k,k,k,k,k,k,k,D.IR,x,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,Y.ve,k,k,k,k,k,k,u,k,k,k,k,k,k),C.E,!0,k,k,!0,k,!1,k,C.aT,k,k,k,D.feB,k,k,k,k,k,1,k,k,!1,"\u2022",k,new B.dH6(l),k,k,k,!1,k,k,!1,k,!0,k,C.an,k,k,k,k,k,k,k,k,k,k,k,D.J3,!0,C.ah,k,C.b1,k,k,k,k)
x=y.p
t=A.a([],x)
for(s=y.O,r=0;r<6;++r){q=D.cm9[r]
p=q.a
o=A.d(q.b+" ("+l.bpC(p)+")",k,k,k,k,k,k,k,k,k)
n=l.w===p
m=n?C.f:C.a5
C.c.v(t,A.a([Q.kn(C.y,new A.z("suporte-triagem-"+p,s),o,k,new A.u(!0,m,k,"Barlow",k,k,k,C.q,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),new B.dH7(l,q),k,n,C.o,k,k,C.bo),C.N],x))}t=A.bw(!0,k,t,k,k,C.lo,k,k,C.a9,!1)
if(l.f)s=C.hR
else{s=l.r
if(s!=null)s=A.aQ(new A.B(C.c1,B.e7D(new B.dH8(l),C.o,"Confira a conex\xe3o e tente de novo.",!1,s),k),k,k,k)
else{s=j.length
if(s===0){s=l.a.c
p=s?"Nenhum chamado aqui.":"Nenhum chamado ainda."
p=A.aQ(new A.B(C.mg,U.blA(C.o,s?"Quando algu\xe9m pedir ajuda, o chamado aparece aqui na hora.":"Toque em Novo chamado, conte o problema e acompanhe a conversa aqui.",120,p),k),k,k,k)
s=p}else s=Ac.aGS(A0.fZ(!0,k,k,new B.dH9(l,j),s,k,D.b7y,k,k,C.C,new B.dHa(),!1),k,l.gbUY())}}return A.bE(k,C.L,A.w(A.a([new B.a28(g,i,w,v,k),new A.B(P.DL,u,k),new A.aa(k,52,t,k),A.a1(s,1)],x),C.i,k,C.d,C.e,0,C.j),k,h,k)}}
B.UW.prototype={
J(){var x=$.aA()
return new B.aql(new A.cq(C.b_,x),new A.cq(C.b_,x))}}
B.aql.prototype={
m(){var x=this.d,w=$.aA()
x.a4$=w
x.X$=0
x=this.e
x.a4$=w
x.X$=0
this.a_()},
aCj(d){var x=null
return A.eq(x,new A.ce(4,A.q(12),C.bo),x,x,x,x,"",x,!0,new A.ce(4,A.q(12),C.bo),x,x,x,x,x,C.y,!0,x,x,x,x,new A.ce(4,A.q(12),D.KB),x,x,x,x,x,x,x,x,D.IR,d,x,x,x,x,x,x,x,x,x,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)},
tP(){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$tP=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=C.b.p(r.d.a.a)
k=C.b.p(r.e.a.a)
if(J.am(l)===0||J.am(k)===0){r.c.a0(y.q).f.aR(D.dWV)
x=1
break}r.l(new B.dsf(r))
u=4
x=7
return A.b(r.a.c.a6C(l,k),$async$tP)
case 7:q=e
n=r.c
if(n==null){s=[1]
x=5
break}n.a0(y.q).f.aR(A.cX(null,null,null,null,null,C.u,null,A.d("Chamado #"+q.b+" aberto. Enviamos a confirma\xe7\xe3o para seu e-mail.",null,null,null,null,null,null,null,null,null),null,C.ab,null,null,null,null,null,null,null,null,null,null))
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
if(n!=null)n.a0(y.q).f.aR(D.dWk)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.dsg(r))
x=s.pop()
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$tP,w)},
A(d){var x=this,w=null,v=y.p
return A.bE(w,C.L,A.w(A.a([D.fpc,A.a1(A.dp(A.aQ(new A.b8(Ab.BN,A.w(A.a([D.enx,C.ai,A.d3(w,C.t,!1,w,!0,C.u,w,A.d5(),x.d,w,w,w,w,w,2,x.aCj("Ex: Problema ao carregar artigos"),C.E,!0,w,w,!0,w,!1,w,C.aT,w,w,w,w,w,w,w,100,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.an,w,w,w,w,w,w,w,w,w,w,w,D.J3,!0,C.ah,w,C.b1,w,w,w,w),C.J,D.ek7,C.ai,A.d3(w,C.t,!1,w,!0,C.u,w,A.d5(),x.e,w,w,w,w,w,2,x.aCj("Descreva seu problema ou sugest\xe3o..."),C.E,!0,w,w,!0,w,!1,w,C.aT,w,w,w,w,w,w,w,4000,w,10,7,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.an,w,w,w,w,w,w,w,w,w,w,w,D.J3,!0,C.ah,w,C.b1,w,w,w,w),C.J,A.d9(new B.dsh(x)),C.z,D.elV],v),C.as,w,C.d,C.e,0,C.j),w),w,w,w),w,C.E,w,C.ac,w,w,!1,C.C),1)],v),C.i,w,C.d,C.e,0,C.j),w,w,w)}}
B.Cy.prototype={
J(){return new B.apU(new A.cq(C.b_,$.aA()),A.iD(0,!0,null,null),D.cBj)}}
B.apU.prototype={
gr1(){var x,w=this.d
if(w===$){x=this.a.e
this.d=x
w=x}return w},
gj0(){var x=this.r
return x===$?this.r=this.a.c:x},
a2(){var x=this
x.a7()
x.DI()
x.gr1().cdV(x.gj0().a,x.gaf_())},
m(){var x=this,w=x.Q
if(w!=null)w.V(0)
x.gr1().abi()
w=x.e
w.a4$=$.aA()
w.X$=0
x.f.m()
x.a_()},
af0(){var x=this.Q
if(x!=null)x.V(0)
this.Q=A.cD(C.cR,new B.d9b(this))},
lW(d){return this.bmk(d)},
DI(){return this.lW(!1)},
bmk(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$lW=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(!d&&s.c!=null)s.l(new B.d9d(s))
u=4
n=s.gr1()
x=7
return A.b(n.aaB(s.gj0().a),$async$lW)
case 7:r=f
x=8
return A.b(n.As(s.a.d),$async$lW)
case 8:q=f
if(s.c==null){x=1
break}s.l(new B.d9e(s,r,q))
n.aaw(s.gj0().a).bT(new B.d9f())
s.bR2()
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.a2(l)
o=A.ak(l)
if(s.c==null){x=1
break}s.l(new B.d9g(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$lW,w)},
bR2(){$.aO.p1$.push(new B.d9j(this))},
tP(){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l
var $async$tP=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:n=r.e
m=C.b.p(n.a.a)
if(J.am(m)===0||r.y){x=1
break}r.l(new B.d9h(r))
u=4
x=7
return A.b(r.gr1().a8N(r.gj0().a,m),$async$tP)
case 7:n.cn(0,C.bO)
x=8
return A.b(r.lW(!0),$async$tP)
case 8:s.push(6)
x=5
break
case 4:u=3
l=t.pop()
q=A.a2(l)
p=A.ak(l)
n=r.c
if(n!=null)n.a0(y.q).f.aR(D.dWg)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.d9i(r))
x=s.pop()
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$tP,w)},
Ob(d){return this.bg8(d)},
bg8(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Ob=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.gr1().a6V(s.gj0().a,d),$async$Ob)
case 7:r=f
if(s.c==null){x=1
break}s.l(new B.d9c(s,r))
s.c.a0(y.q).f.aR(A.cX(null,null,null,null,null,C.u,null,A.d("Chamado #"+r.b+": "+B.e3Y(d)+".",null,null,null,null,null,null,null,null,null),null,C.ab,null,null,null,null,null,null,null,null,null,null))
u=2
x=6
break
case 4:u=3
m=t.pop()
q=A.a2(m)
p=A.ak(m)
n=s.c
if(n!=null)n.a0(y.q).f.aR(D.dX3)
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Ob,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.gj0(),i=l.gj0()
if(l.a.d){x=l.gj0()
w=l.gj0()
v=l.gj0().at.length===0?"":" \u2022 "+l.gj0().at
v=x.e+" \u2022 "+w.d+v
x=v}else x="Conversa com a equipe"
w=l.a.d?M.bEy(k,k,D.bwn,k,new B.d9k(l),new B.d9l(l),"Status do chamado",y.N):k
v=y.p
u=A.a([new B.aoM(l.gj0().r,k),new B.Hm(B.eeJ(l.gj0().f,l.gj0().x),C.cq,R.P1,k)],v)
if(l.a.d)u.push(new B.Hm("Prioridade "+B.e3q(l.gj0()),B.esf(B.e3q(l.gj0())),C.rj,k))
if(l.a.d&&l.gj0().ax.length!==0)u.push(new B.Hm(l.gj0().ax,C.ar,C.hf,k))
u=A.cF(C.aG,u,C.fn,k,6,6)
t=B.ebF(l.gj0().Q)
s=B.eeK(l.gj0().Q)
r=l.gj0().r==="fechado"&&!l.a.d?"Chamado fechado. Abra um novo chamado se precisar.":"Mensagens novas aparecem aqui na hora."
r=A.a([u,C.M,A.d("Aberto em "+t+" ("+s+"). "+r,k,k,k,k,k,D.axX,k,k,k)],v)
if(l.a.d){u=A.a([],v)
for(t=y.O,q=0;q<4;++q){p=D.cQs[q]
s=A.d(B.e3Y(p),k,k,k,k,k,k,k,k,k)
o=l.r
if(o===$){o=l.r=l.a.c
n=o}else n=o
m=n.r===p?C.f:C.a5
u.push(Q.kn(C.y,new A.z("suporte-triagem-interna-"+p,t),s,k,new A.u(!0,m,k,"Barlow",k,k,12.5,C.q,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),new B.d9m(l,p),k,o.r===p,C.o,k,k,C.bo))}C.c.v(r,A.a([C.Z,D.eiv,C.ai,A.cF(C.aG,u,C.aX,k,6,6)],v))}u=A.w(r,C.n,k,C.d,C.e,0,C.j)
if(l.x)t=C.hR
else{t=l.z
t=t!=null?A.aQ(new A.B(C.c1,B.e7D(new B.d9n(l),C.o,"Confira a conex\xe3o e tente de novo.",!1,t),k),k,k,k):A.jR(!0,k,l.f,new B.d9o(l),J.am(l.w),k,k,k,Aa.a1e,k,k,C.C)}t=A.a1(t,1)
s=l.a.d||l.gj0().r!=="fechado"
r=l.a.d?"Responder como equipe...":"Escreva sua mensagem..."
s=A.a1(A.d3(k,C.t,!1,k,!0,C.u,k,A.d5(),l.e,k,k,k,k,k,2,A.eq(k,new A.ce(4,A.q(18),C.bo),k,k,k,k,"",k,!0,new A.ce(4,A.q(18),C.bo),k,k,k,k,k,C.b4,!0,k,k,k,k,new A.ce(4,A.q(18),D.KB),k,k,k,k,k,k,k,k,D.IR,r,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),C.E,!0,k,k,!0,s,!1,k,C.aT,k,k,k,D.fgN,k,k,k,4000,k,5,1,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,C.an,k,k,k,k,k,k,k,k,k,k,k,D.J3,!0,C.ah,k,C.b1,k,C.Uq,k,k),1)
r=l.y
m=r?G.uS:G.r4
return A.bE(k,C.L,A.w(A.a([new B.a28("#"+j.b+" "+i.f,x,k,w,k),new A.B(A_.a1f,u,k),t,A.cp(!0,A.v(k,A.G(A.a([s,C.N,I.Wq(50,r?k:l.gamM(),C.o,m,D.flh,104,"Enviar")],v),C.dg,k,C.d,C.e,0,k),C.h,k,k,A8.KR,k,k,k,k,D.b67,k,k,k),C.W,!1)],v),C.i,k,C.d,C.e,0,C.j),k,k,k)}}
B.a8l.prototype={
J(){return new B.aOJ(A.ar(y.y),null,1,!1)}}
B.aOJ.prototype={
gSh(){var x,w=this,v=w.d
if(v===$){x=A.bJ(null,A1.fQ,Z.MQ,1,w.a.c?1:0,w)
w.d!==$&&A.aW()
w.d=x
v=x}return v},
gagA(){var x,w=this,v=w.e
if(v===$){x=A.bJ(null,C.nx,null,1,null,w)
w.e!==$&&A.aW()
w.e=x
v=x}return v},
ah(){this.b9d()
var x=this.c
x.toString
V.qc(x,this.gagA(),0)},
aI(d){var x,w=this
w.aT(d)
if(d.c===w.a.c)return
x=w.c
x.toString
x=A.bO(x,C.ak)
x=x==null?null:x.ax
if(x===!0){x=w.gSh()
x.sB(0,w.a.c?1:0)}else if(w.a.c)w.gSh().ca(0)
else w.gSh().ds(0)},
m(){this.gSh().m()
this.gagA().m()
this.b9e()},
A(d){var x,w,v=this,u=null,t=A.aw(d).ax,s=T.il(d,C.qU),r=v.a.y,q=v.gSh(),p=v.gagA(),o=v.a.x,n=t.k3
r=A.cH(u,u,u,new B.aWg(q,p,o,n,new A.lh(A.a([q,p],y.U))),new A.al(r,r*0.42))
p=A.d(v.a.e,u,u,u,u,u,A.ae(u,u,n,u,u,u,u,u,u,u,u,21,u,u,C.al,u,u,!0,u,-0.3,u,u,u,u,u,u),C.I,u,u)
q=v.a.f
o=t.rx
q=A.d(q,u,u,u,u,u,A.ae(u,u,o==null?n:o,u,u,u,u,u,u,u,u,15,u,u,u,u,1.4,!0,u,u,u,u,u,u,u,u),C.I,u,u)
o=v.a
o=o.c?u:o.d
n=A.c1(u,u,u,u,u,u,u,D.dTW,u,u,u,u,u,u)
x=v.a
w=x.c
x=w?x.w:x.r
return A.w(A.a([new A.eM(!0,new A.dc(r,u),u),C.bx,p,C.ai,q,C.bx,A.cE(new A.fe(A.d(x,new A.z(w,y.j),u,u,u,u,u,u,u,u),s,u,C.ad,C.ad,A.oN(),A.hW(),u),u,o,n)],y.p),C.i,u,C.d,C.F,0,C.j)}}
B.aWg.prototype={
aj(b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null,a9=b5.a,b0=b5.b,b1=b0*0.52,b2=a7.b,b3=b2.Q
b3===$&&A.e()
x=b2.x
if(b3===C.fq){x===$&&A.e()
w=1-S.TW.aa(0,1-x)}else{x===$&&A.e()
w=D.b29.aa(0,x)}b3=a7.c
x=b3.x
x===$&&A.e()
x=Math.sin(x*3.141592653589793*2)
b2=b2.x
b2===$&&A.e()
v=$.as()
u=A.aE()
u.b=C.aC
u.c=b0*0.075
u.d=C.b8
t=a7.d
u.r=t.gB(t)
s=A.aE()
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
l=new A.bs(v,C.a7,a8,a8,A.a([],x))
l.I(new A.ci(0,b0*0.82))
r=b0*0.42
l.I(new A.hf(a9*0.12,b0*0.95,a9*0.14,m,o-r,m))
b4.b7(l,u)
k=b4.c
J.bG(k.save())
k.translate(o,m)
b4.ha(0,0.09*n)
j=A.aE()
j.r=A.aI(t,D.aTQ,0.6).gB(0)
j.c=b0*0.06
j.d=C.b8
t=-b0
i=t*0.05
h=t*0.1
g=b0*0.14
b4.bR(new A.x(i,h),new A.x(g,h),j)
h=b0*0.1
b4.bR(new A.x(i,h),new A.x(g,h),j)
g=b0*0.2
i=b0*0.16
b4.b9(A.qk(new A.ac(t*0.42,t*0.2,t*0.02,g),new A.ao(i,i),new A.ao(q,q),new A.ao(i,i),new A.ao(q,q)),s)
k.restore()
f=new A.bs(v,C.a7,a8,a8,A.a([],x))
f.I(new A.ci(p+r,b1))
f.I(new A.hf(a9*0.86,b1,a9*0.88,h,a9,g))
b4.b7(f,u)
h=b0*0.18
b4.b9(A.qk(new A.ac(p+b0*0.02,t*0.23+b1,p+b0*0.44,b0*0.23+b1),new A.ao(q,q),new A.ao(h,h),new A.ao(q,q),new A.ao(h,h)),s)
if(b2===1)for(b2=[new A.W(l,0),new A.W(f,0.5)],x=b2.length,v=b0*0.028,t=y.Y,r=y.L,e=0;e<x;++e){q=b2[e]
d=q.a
a0=new A.ok(new A.bs(d.a,d.b,d.c,d.d,A.iy(d.r,!0,t)),!1,A.a([],r))
if(!a0.t())A.ay(A.d7())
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
a3=i[k].N1(h*a2)
q=new A.cI(C.aH,C.ay,C.aP,C.aS,C.aK)
q.r=C.f.gB(0)
b4.aX(a3.a,v,q)}else if(w<0.4){a4=D.bCU.aa(0,b3.x)
if(a4>0&&a4<1){a5=A.aE()
a5.r=E.a_J.j(1-a4).gB(0)
a5.c=b0*0.032
a5.d=C.b8
for(b2=o+g,b3=0.05+0.1*a4,e=0;e<3;++e){a6=D.cPa[e]
x=Math.cos(a6)*b0
v=Math.sin(a6)*b0
t=0.1+0.16*Math.sqrt(a4)
b4.bR(new A.x(b2+x*b3,m+v*b3),new A.x(b2+x*t,m+v*t),a5)}}}},
bm(d){return!d.d.u(0,this.d)||!d.e.u(0,this.e)}}
B.asu.prototype={
aU(){var x=this
x.ba()
x.dT()
x.b3$.ar(0,x.gdU())},
ah(){var x,w,v,u,t=this
t.b4()
x=t.c
x.toString
t.bS$=A4.fo(x)
x=t.c
x.toString
w=A5.fv(x)
if(t.b5$&&!w)for(x=t.b3$,x=A.cc(x,x.r,A.N(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b5$=w},
m(){var x=this,w=x.b1$
if(w!=null)w.U(0,x.gdH())
x.b1$=null
x.a_()}}
var z=a.updateTypes(["C(nr)","a6<~>()","~()","c(nr)","a6<~>({silencioso:C})","p(nr)","p(nr,nr)","p(p,nr)","UW(A)","Cy(A)","w5(A,aF)","L<tA<c>>(A)","XM(A,p)"])
B.e4W.prototype={
$1(d){return C.c.aO(d,C.b.gdW(this.a))},
$S:156}
B.e00.prototype={
$1(d){return d.length!==0},
$S:1}
B.bTN.prototype={
$1(d){return d.c},
$S:z+3}
B.bTO.prototype={
$1(d){return d.length!==0},
$S:1}
B.bTP.prototype={
$0(){return this.a},
$S:1603}
B.bTQ.prototype={
$1(d){return this.a.$0()},
$S:165}
B.bTR.prototype={
$1(d){return this.a.$0()},
$S:165}
B.bTS.prototype={
$1(d){return this.a.$0()},
$S:165}
B.bTT.prototype={
$1(d){return this.a.$0()},
$S:165}
B.c6G.prototype={
$0(){return A2.oO(this.b,this.a.e)},
$S:0}
B.c4k.prototype={
$2(d,e){},
$S:85}
B.dGL.prototype={
$0(){var x=this.a
if(x.c!=null)x.lW(!0)},
$S:0}
B.dGM.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
B.dGN.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1
x.r=null},
$S:0}
B.dGO.prototype={
$0(){var x=this.a
x.f=!1
x.r="N\xe3o foi poss\xedvel carregar os chamados. Toque para tentar de novo."},
$S:0}
B.dGP.prototype={
$1(d){return!D.wc.k(0,d.r)},
$S:z+0}
B.dGQ.prototype={
$1(d){return D.wc.k(0,d.r)},
$S:z+0}
B.dGR.prototype={
$1(d){return d.r===this.a},
$S:z+0}
B.dGU.prototype={
$1(d){return!D.wc.k(0,d.r)},
$S:z+0}
B.dGV.prototype={
$1(d){return D.wc.k(0,d.r)},
$S:z+0}
B.dGW.prototype={
$1(d){return d.r===this.a.w},
$S:z+0}
B.dGX.prototype={
$1(d){var x=d.f
return C.b.k(B.dTu("#"+d.b+" "+d.e+" "+d.d+" "+d.at+" "+x+" "+B.eeJ(x,d.x)+" "+d.ax),this.a)},
$S:z+0}
B.dGZ.prototype={
$1(d){var x
switch(B.e3q(d)){case"Alta":x=0
break
case"M\xe9dia":x=1
break
default:x=2
break}return x},
$S:z+5}
B.dGY.prototype={
$2(d,e){var x,w,v=this.a,u=J.qQ(v.$1(d),v.$1(e))
if(u!==0)return u
x=C.m.ac(e.z,d.z)
if(x!==0)return x
v=e.w
if(v==null)v=A.dE(2000,1,1,0,0,0)
w=d.w
return v.ac(0,w==null?A.dE(2000,1,1,0,0,0):w)},
$S:z+6}
B.dGS.prototype={
$2(d,e){return d+(this.a.a.c?e.z:e.y)},
$S:z+7}
B.dGT.prototype={
$1(d){return new B.UW(this.a.gr1(),null)},
$S:z+8}
B.dGK.prototype={
$1(d){var x=this.a
return new B.Cy(this.b,x.a.c,x.gr1(),null)},
$S:z+9}
B.dH3.prototype={
$1(d){return!D.wc.k(0,d.r)},
$S:z+0}
B.dH4.prototype={
$0(){this.a.DI()
return null},
$S:0}
B.dH6.prototype={
$1(d){var x=this.a
return x.l(new B.dH1(x,d))},
$S:3}
B.dH1.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.dH5.prototype={
$0(){var x=this.a
return x.l(new B.dH2(x))},
$S:0}
B.dH2.prototype={
$0(){var x=this.a
x.x.cn(0,C.bO)
x.y=""},
$S:0}
B.dH7.prototype={
$1(d){var x=this.a
return x.l(new B.dH0(x,this.b))},
$S:7}
B.dH0.prototype={
$0(){return this.a.w=this.b.a},
$S:0}
B.dH8.prototype={
$0(){this.a.DI()
return null},
$S:0}
B.dHa.prototype={
$2(d,e){return C.Z},
$S:11}
B.dH9.prototype={
$2(d,e){var x,w,v,u=null,t=this.b[e],s=this.a,r=s.a.c?t.z:t.y,q=B.e3q(t),p=A.q(16),o=A.q(16),n=y.p,m=A.a([],n)
if(s.a.c)C.c.v(m,A.a([new B.aN4(t,u),C.U],n))
x=A.a([A.d(s.a.c&&t.e.length!==0?t.e:"#"+t.b+" "+t.f,u,1,C.x,u,u,D.e7G,u,u,u)],n)
if(s.a.c){w=A.a([C.aN,A.d(t.d,u,1,C.x,u,u,F.AT,u,u,u)],n)
v=t.at
if(v.length!==0)w.push(A.d(v,u,1,C.x,u,u,F.AT,u,u,u))
C.c.v(x,w)}m.push(A.a1(A.w(x,C.n,u,C.d,C.e,0,C.j),1))
m.push(C.N)
x=A.a([new B.aoM(t.r,u)],n)
if(r>0)C.c.v(x,A.a([C.ai,N.emI(C.o,D.bAZ,r),C.aN,A.d(""+r+" n\xe3o lidas",u,u,u,u,u,F.axr,u,u,u)],n))
m.push(A.w(x,C.dg,u,C.d,C.e,0,C.j))
m=A.G(m,C.n,u,C.d,C.e,0,u)
x=t.f
w=A.d("#"+t.b+" "+x,u,2,C.x,u,u,D.ecm,u,u,u)
v=t.x
x=A.a([new B.Hm(B.eeJ(x,v),C.cq,R.P1,u)],n)
if(s.a.c)x.push(new B.Hm("Prioridade "+q,B.esf(q),C.rj,u))
if(s.a.c&&t.ax.length!==0)x.push(new B.Hm(t.ax,C.ar,C.hf,u))
m=A.a([m,C.Z,w,C.M,A.cF(C.aG,x,C.aX,u,6,6)],n)
if(v.length!==0)C.c.v(m,A.a([C.M,A.d(v,u,2,C.x,u,u,D.IR,u,u,u)],n))
m.push(C.Z)
x=t.Q
m.push(A.cF(C.aG,A.a([A.d("Aberto em "+B.ebF(x)+" ("+B.eeK(x)+")",u,u,u,u,u,D.eaK,u,u,u),A.d("\xdaltima mensagem "+B.eeK(t.w),u,u,u,u,u,D.axX,u,u,u)],n),C.aX,u,4,14))
return A.b4(!1,C.H,!0,u,A.aG(!1,o,!0,new A.B(C.ac,A.w(m,C.n,u,C.d,C.e,0,C.j),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,new B.dH_(s,t),u,u,u,u,u,u,u),C.h,C.y,0,u,u,new A.bj(p,C.bo),u,u,C.T)},
$S:72}
B.dH_.prototype={
$0(){this.a.JV(this.b)
return null},
$S:0}
B.dsf.prototype={
$0(){return this.a.f=!0},
$S:0}
B.dsg.prototype={
$0(){return this.a.f=!1},
$S:0}
B.dsh.prototype={
$2(d,e){var x=this.a,w=x.f,v=w?G.uS:G.r4
x=w?null:x.gamM()
return I.Wq(52,x,C.o,v,null,e.b,"Abrir chamado")},
$S:z+10}
B.d9b.prototype={
$0(){var x=this.a
if(x.c!=null)x.lW(!0)},
$S:0}
B.d9d.prototype={
$0(){var x=this.a
x.x=!0
x.z=null},
$S:0}
B.d9e.prototype={
$0(){var x,w,v,u,t=this.a
t.w=this.b
for(w=J.af(this.c);w.t();){x=w.gC(w)
v=x.a
u=t.r
if(v===(u===$?t.r=t.a.c:u).a)t.r=x}t.x=!1
t.z=null},
$S:0}
B.d9f.prototype={
$2(d,e){},
$S:21}
B.d9g.prototype={
$0(){var x=this.a
x.x=!1
x.z="N\xe3o foi poss\xedvel carregar a conversa."},
$S:0}
B.d9j.prototype={
$1(d){var x=this.a.f,w=x.f
if(w.length===0)return
w=C.c.gde(w).Q
w.toString
x.fn(w,C.ce,C.hb)},
$S:5}
B.d9h.prototype={
$0(){return this.a.y=!0},
$S:0}
B.d9i.prototype={
$0(){return this.a.y=!1},
$S:0}
B.d9c.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.d9l.prototype={
$1(d){this.a.Ob(d)
return null},
$S:3}
B.d9k.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=A.a([],y.X)
for(x=y.N,w=this.a,v=y.p,u=0;u<5;++u){t=D.cwM[u]
s=A.a([],v)
r=w.r
if((r===$?w.r=w.a.c:r).r===t)s.push(D.bAB)
r=w.r
if((r===$?w.r=w.a.c:r).r===t)s.push(C.N)
s.push(A.d(B.e3Y(t),q,q,q,q,q,q,q,q,q))
p.push(M.bEC(A.G(s,C.i,q,C.d,C.e,0,q),t,x))}return p},
$S:z+11}
B.d9m.prototype={
$1(d){this.a.Ob(this.b)
return null},
$S:7}
B.d9n.prototype={
$0(){this.a.DI()
return null},
$S:0}
B.d9o.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o=this.a,n=J.r(o.w,e),m=o.a.d,l=n.c,k=m?l==="admin":l==="usuario"
if(l==="admin")x="Equipe Estudos Jur\xeddicos"
else x=m?o.gj0().e:"Voc\xea"
o=k?C.aE:C.a2
m=A.ad(d,C.Y,y.l).w
l=k?C.o:C.y
w=A.ai(k?C.o:C.a0,1)
v=k?16:4
u=k?4:16
t=A.d(x,p,p,p,p,p,A.ae(p,p,k?C.b9:C.a3,p,p,p,p,p,"Barlow",p,p,12,p,p,C.q,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
s=W.jK(n.d,p,p,D.e7v,p)
r=B.ebF(n.e)
q=y.p
return N.e7B(A.a([new A.bL(o,p,p,A.v(p,A.w(A.a([t,C.cu,s,C.aa,A.d(r,p,p,p,p,p,A.ae(p,p,k?C.b9:C.a3,p,p,p,p,p,"Barlow",p,p,11,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],q),C.n,p,C.d,C.e,0,C.j),C.h,p,new A.aF(0,m.a.a*0.82,0,1/0),new A.t(l,p,w,new A.aB(C.eT,C.eT,new A.ao(v,v),new A.ao(u,u)),p,p,C.l),p,p,p,C.bk,D.b6q,p,p,p),p)],q))},
$S:z+12};(function aliases(){var x=B.asu.prototype
x.b9d=x.ah
x.b9e=x.m})();(function installTearOffs(){var x=a._instance_0u,w=a.installInstanceTearOff
var v
x(v=B.aqL.prototype,"gaf_","af0",2)
w(v,"gbUY",0,0,null,["$1$silencioso","$0"],["lW","DI"],4,0,0)
x(v,"gbIv","J6",1)
x(B.aql.prototype,"gamM","tP",1)
x(v=B.apU.prototype,"gaf_","af0",2)
x(v,"gamM","tP",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.T,[B.aAw,B.a28,B.aoM,B.aN4,B.Hm])
w(A.bA,[B.e4W,B.e00,B.bTN,B.bTO,B.bTQ,B.bTR,B.bTS,B.bTT,B.dGP,B.dGQ,B.dGR,B.dGU,B.dGV,B.dGW,B.dGX,B.dGZ,B.dGT,B.dGK,B.dH3,B.dH6,B.dH7,B.d9j,B.d9l,B.d9k,B.d9m])
w(A.S,[B.nr,B.YZ,B.agb])
w(A.c3,[B.bTP,B.c6G,B.dGL,B.dGM,B.dGN,B.dGO,B.dH4,B.dH1,B.dH5,B.dH2,B.dH0,B.dH8,B.dH_,B.dsf,B.dsg,B.d9b,B.d9d,B.d9e,B.d9g,B.d9h,B.d9i,B.d9c,B.d9n])
w(A.cj,[B.c4k,B.dGY,B.dGS,B.dHa,B.dH9,B.dsh,B.d9f,B.d9o])
w(A.R,[B.CJ,B.UW,B.Cy,B.a8l])
w(A.Z,[B.aqL,B.aql,B.apU,B.asu])
v(B.aOJ,B.asu)
v(B.aWg,A.by)
x(B.asu,A6.f6)})()
A.bk(b.typeUniverse,JSON.parse('{"aAw":{"T":[],"h":[]},"UW":{"R":[],"h":[]},"Cy":{"R":[],"h":[]},"a28":{"T":[],"h":[]},"aoM":{"T":[],"h":[]},"aN4":{"T":[],"h":[]},"Hm":{"T":[],"h":[]},"CJ":{"R":[],"h":[]},"aqL":{"Z":["CJ"]},"aql":{"Z":["UW"]},"apU":{"Z":["Cy"]},"a8l":{"R":[],"h":[]},"aOJ":{"Z":["a8l"]},"aWg":{"by":[],"aR":[]}}'))
var y=(function rtii(){var x=A.D
return{w:x("nr"),L:x("o<w1>"),G:x("o<nr>"),R:x("o<YZ>"),v:x("o<dI>"),X:x("o<tA<c>>"),s:x("o<c>"),p:x("o<h>"),U:x("o<aR?>"),a:x("L<nr>"),K:x("L<YZ>"),f:x("U<@,@>"),l:x("dd"),t:x("YZ"),Y:x("dI"),N:x("c"),O:x("z<c>"),j:x("z<C>"),q:x("fE"),y:x("hx"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.KB=new A.av(C.o,2,C.B,-1)
D.aTQ=new A.F(1,0.6039215686274509,0.6392156862745098,0.7098039215686275,C.p)
D.b29=new A.hB(0.6,-0.28,0.735,0.045)
D.b67=new A.P(12,10,12,12)
D.b6q=new A.P(14,10,14,9)
D.b7y=new A.P(16,8,16,96)
D.bv_=new A.a8(C.cQ,null,C.a3,null,null,null)
D.bwn=new A.a8(C.Ep,null,C.a5,null,null,null)
D.byA=new A.a8(A7.OM,null,null,null,null,null)
D.bAB=new A.a8(C.dI,18,null,null,null,null)
D.bAZ=new A.a8(C.po,22,C.a5,null,null,null)
D.bCU=new A.cx(0.1,0.4,C.ad)
D.dGd=new A.W("abertos","Em aberto")
D.dDK=new A.W("aberto","Aberto")
D.dER=new A.W("em_atendimento","Em atendimento")
D.dEx=new A.W("aguardando_usuario","Aguardando pessoa")
D.dG2=new A.W("resolvido","Resolvido")
D.cm9=x([D.dGd,D.dDK,D.dER,D.dEx,D.dG2,X.t7],A.D("o<+(c,c)>"))
D.cwM=x(["aberto","em_atendimento","aguardando_usuario","resolvido","fechado"],y.s)
D.cBi=x([],y.G)
D.cBj=x([],y.R)
D.cGp=x(["id,avatar_url,plano,is_premium,celular,whatsapp","id,avatar_url,plano,is_premium,whatsapp","id,avatar_url,plano,is_premium","id,avatar_url,plano","id,avatar_url"],y.s)
D.cPa=x([-0.9,0,0.9],A.D("o<O>"))
D.cQs=x(["aberto","em_atendimento","aguardando_usuario","resolvido"],y.s)
D.dh5={resolvido:0,fechado:1}
D.wc=new A.c0(D.dh5,2,A.D("c0<c>"))
D.dTW=new A.al(148,48)
D.ejH=new A.H("Erro ao enviar mensagem. Tente de novo.",null,null,null,null,null,null,null,null,null,null)
D.dWg=new A.ew(D.ejH,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.epH=new A.H("Erro ao abrir chamado. Tente de novo.",null,null,null,null,null,null,null,null,null,null)
D.dWk=new A.ew(D.epH,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.ei1=new A.H("Preencha todos os campos",null,null,null,null,null,null,null,null,null,null)
D.dWV=new A.ew(D.ei1,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.eli=new A.H("Erro ao mudar o status.",null,null,null,null,null,null,null,null,null,null)
D.dX3=new A.ew(D.eli,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.u,null)
D.IR=new A.u(!0,C.a3,null,"Barlow",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.J3=new A.u(!0,C.a5,null,"Barlow",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7v=new A.u(!0,C.a5,null,"Barlow",null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7G=new A.u(!0,C.a5,null,"Barlow",null,null,16.5,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8a=new A.u(!0,C.a5,null,"Barlow",null,null,20,C.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axX=new A.u(!0,C.a3,null,"Barlow",null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaK=new A.u(!0,C.a5,null,"Barlow",null,null,12.5,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecm=new A.u(!0,C.a5,null,"Barlow",null,null,15,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.egB=new A.H("Novo chamado",null,null,null,null,null,null,null,null,null,null)
D.e7h=new A.u(!0,C.a3,null,"Barlow",null,null,12,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eiv=new A.H("Triagem interna",null,D.e7h,null,null,null,null,null,null,null,null)
D.ek7=new A.H("Mensagem",null,H.AR,null,null,null,null,null,null,null,null)
D.eem=new A.u(!0,C.a3,null,"Barlow",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.elV=new A.H("Voc\xea recebe um e-mail confirmando o chamado e outro quando a equipe responder.",null,D.eem,C.I,null,null,null,null,null,null,null)
D.enx=new A.H("Assunto",null,H.AR,null,null,null,null,null,null,null,null)
D.feB=new A.z("suporte-busca",y.O)
D.fgN=new A.z("suporte-campo-mensagem",y.O)
D.flh=new A.z("suporte-enviar-mensagem",y.O)
D.fli=new A.z("suporte-novo-chamado",y.O)
D.fpc=new B.a28("Novo chamado","A equipe responde nesta conversa",null,null,null)})()};
(a=>{a["HmtBAfGXCt3sGFwXZLcg3xBLMC0="]=a.current})($__dart_deferred_initializers__);