((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,K,L,M,N,O,P,Q,E,R,S,F,T,U,V,G,C={
e2v(d,e){var x,w=C.Ht(d)
if(w==null)return!1
x=e.c7(w).a
return x>=-6e7&&x<=3e8},
e3V(d){var x,w,v=A.b.p(d).toLowerCase()
if(v.length===0||v==="/")return"In\xedcio"
if(A.b.R(v,"/admin-clientes"))return"Admin, Clientes"
if(A.b.R(v,"/admin-cadastros"))return"Admin, Cadastro"
if(A.b.R(v,"/admin"))return"\xc1rea Admin"
if(A.b.R(v,"/vade-mecum")||A.b.R(v,"/leis"))return"Vade Mecum"
if(A.b.R(v,"/aulas"))return"Aulas Interativas"
if(A.b.R(v,"/biblioteca"))return"Biblioteca"
if(A.b.R(v,"/tutoriais"))return"Tutoriais"
if(A.b.R(v,"/praticar")||A.b.R(v,"/questoes")||A.b.R(v,"/flashcards")||A.b.R(v,"/simulados")||A.b.R(v,"/licoes"))return"Praticar"
if(A.b.R(v,"/chat"))return"Chat Jur\xeddico"
if(A.b.R(v,"/me-explique")||A.b.R(v,"/professor"))return"Professor"
if(A.b.R(v,"/horus"))return"Horus"
if(A.b.R(v,"/dicionario"))return"Dicion\xe1rio Jur\xeddico"
if(A.b.R(v,"/mapas"))return"Mapas Mentais"
if(A.b.R(v,"/resumos"))return"Resumos"
if(A.b.R(v,"/audioaulas"))return"Audioaulas"
if(A.b.R(v,"/videoaulas"))return"Videoaulas"
if(A.b.R(v,"/pilulas"))return"P\xedlulas"
if(A.b.R(v,"/filmes"))return"Filmes Jur\xeddicos"
if(A.b.R(v,"/boletins"))return"Boletins"
if(A.b.R(v,"/noticias")||A.b.R(v,"/feed"))return"Not\xedcias"
if(A.b.R(v,"/blog"))return"Blog"
if(A.b.R(v,"/offline")||A.b.R(v,"/modo-offline"))return"Offline"
if(A.b.R(v,"/planos")||A.b.R(v,"/assinatura"))return"Planos"
if(A.b.R(v,"/perfil")||A.b.R(v,"/conta"))return"Conta"
if(A.b.R(v,"/configuracoes"))return"Configura\xe7\xf5es"
if(A.b.R(v,"/buscar"))return"Busca"
if(A.b.R(v,"/desktop"))return"Desktop"
x=B.V("^/+",!0,!1,!1,!1)
w=A.c.gN(B.a4(v,x,"").split("/"))
if(w.length===0)return"In\xedcio"
return new B.ab(B.a(B.a4(w,"-"," ").split(" "),y.s),new C.e3W(),y.e).a5(0," ")},
edA(d){var x,w,v,u,t=Math.max(0,A.m.a6(d))
if(t<60)return B.n(t)+" s"
x=A.m.af(t,60)
if(x<60)return""+x+" min"
w=A.m.af(x,60)
v=A.m.a3(x,60)
u=""+w
return v===0?u+"h":u+"h "+v+"min"},
a4T(d){if(y.P.b(d))return d
if(y.f.b(d))return J.mJ(d,new C.dSA(),y.N,y.z)
return B.J(y.N,y.z)},
a4S(d){var x
if(!y.j.b(d))return A7.bc
x=J.bI(d,C.f2z(),y.P)
x=B.I(x,x.$ti.i("at.E"))
x.$flags=1
return x},
iJ(d){var x
if(typeof d=="number")return A.k.a6(d)
x=B.ba(B.n(d==null?"":d),null)
return x==null?0:x},
fj(d,e){var x=A.b.p(B.n(d==null?"":d))
return x.length===0||x==="null"?e:x},
Ht(d){var x
if(y.k.b(d))return d.hT()
x=B.em(B.n(d==null?"":d))
return x==null?null:x.hT()},
Df(d){var x=C.Ht(d)
if(x==null)return"Sem registro"
return A.b.aQ(A.m.q(x.geF()),2,"0")+"/"+A.b.aQ(A.m.q(x.gek()),2,"0")+"/"+x.gea()+" \xe0s "+A.b.aQ(A.m.q(x.gW8()),2,"0")+":"+A.b.aQ(A.m.q(x.gWG()),2,"0")},
ecE(d,e){var x,w,v=C.Ht(d)
if(v==null)return"sem sinal"
x=e.c7(v).a
if(A.m.af(x,1e6)<45)return"agora"
w=A.m.af(x,6e7)
if(w<60)return"h\xe1 "+w+" min"
w=A.m.af(x,36e8)
if(w<24)return"h\xe1 "+w+"h"
return"h\xe1 "+A.m.af(x,864e8)+" d"},
b67(d){var x,w=J.Q(d),v=C.fj(w.h(d,"nome"),"")
if(v.length!==0)return v
x=C.fj(w.h(d,"email"),"")
return A.b.k(x,"@")?A.c.gN(x.split("@")):"Sem nome"},
f_f(d){var x=A.b.dv(A.b.p(d),B.V("\\s+",!0,!1,!1,!1))
if(x.length===0||A.c.gN(x).length===0)return"?"
if(x.length===1)return A.c.gN(x)[0].toUpperCase()
return(A.c.gN(x)[0]+A.c.gam(x)[0]).toUpperCase()},
b6b(d){var x
switch(C.fj(d,"").toLowerCase()){case"google":x="Google"
break
case"apple":x="Apple iOS"
break
case"phone":x="Celular"
break
default:x="E-mail"
break}return x},
dSN(d){var x=B.n(d)
if(A.b.k(x,"PGRST202")||A.b.k(x,"404")||A.b.k(x,"Could not find the function"))return"A tabela de presen\xe7a e as fun\xe7\xf5es do Cadastro ainda n\xe3o foram ativadas no servidor. A migration 024 precisa rodar no banco do Estudos."
if(A.b.k(x,"admin_required")||A.b.k(x,"Acesso restrito"))return"Esta conta n\xe3o tem acesso de administrador no servidor."
if(A.b.k(x,"Failed host lookup")||A.b.k(x,"SocketException")||A.b.k(x,"TimeoutException"))return"Sem conex\xe3o com o servidor agora. Tente de novo em instantes."
return"N\xe3o foi poss\xedvel carregar os cadastros agora."},
Vc(d,e){var x=0,w=B.m(y.P),v,u,t
var $async$Vc=B.i(function(f,g){if(f===1)return B.j(g,w)
for(;;)switch(x){case 0:u=$.b3().b
u===$&&B.e()
t=C
x=3
return B.b(u.h0(d,e,y.z).aB(0,A.ds),$async$Vc)
case 3:v=t.a4T(g)
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$Vc,w)},
erJ(d,e,f,g){var x=null,w=y.p
w=B.a([new B.dQ(new C.dP6(d),"Voltar",x),A.U,B.a1(B.w(B.a([B.d(g,x,1,A.x,x,x,O.AN,x,x,x),B.d(f,x,1,A.x,x,x,M.bf,x,x,x)],w),A.n,x,A.ap,A.e,0,A.j),1)],w)
A.c.v(w,e)
return B.v(x,new B.aa(x,68,B.G(w,A.i,x,A.d,A.e,0,x),x),A.h,x,x,A6.ld,x,x,x,x,A.ch,x,x,x)},
e3W:function e3W(){},
dSA:function dSA(){},
an1:function an1(d){this.a=d},
aWP:function aWP(d,e){var _=this
_.d=$
_.cs$=d
_.aC$=e
_.c=_.a=null},
a1X:function a1X(d,e,f){this.c=d
this.d=e
this.a=f},
c4i:function c4i(){},
Hi:function Hi(d,e,f){this.c=d
this.d=e
this.a=f},
TF:function TF(d,e,f){this.c=d
this.d=e
this.a=f},
dP6:function dP6(d){this.a=d},
vo:function vo(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b1c:function b1c(d){var _=this
_.d=d
_.e=null
_.f=!0
_.r=!1
_.c=_.a=null},
daS:function daS(d){this.a=d},
daT:function daT(d,e){this.a=d
this.b=e},
daU:function daU(d,e){this.a=d
this.b=e},
daX:function daX(d,e,f){this.a=d
this.b=e
this.c=f},
daV:function daV(d){this.a=d},
daW:function daW(d){this.a=d},
daY:function daY(d){this.a=d},
daZ:function daZ(d){this.a=d},
db9:function db9(d){this.a=d},
db_:function db_(d){this.a=d},
db0:function db0(){},
db1:function db1(){},
db2:function db2(){},
db3:function db3(){},
db4:function db4(){},
db5:function db5(){},
db6:function db6(){},
db7:function db7(d){this.a=d},
db8:function db8(d,e){this.a=d
this.b=e},
daQ:function daQ(d){this.a=d},
daR:function daR(d){this.a=d},
att:function att(){}},D,H,W,X,Y,Z,A_,A0,A1,I,A2,A3,A4,A5,A6,A7,A8,A9
J=c[1]
B=c[0]
A=c[2]
K=c[758]
L=c[329]
M=c[336]
N=c[824]
O=c[327]
P=c[702]
Q=c[359]
E=c[348]
R=c[388]
S=c[379]
F=c[297]
T=c[303]
U=c[1124]
V=c[964]
G=c[321]
C=a.updateHolder(c[126],C)
D=c[326]
H=c[387]
W=c[312]
X=c[300]
Y=c[945]
Z=c[340]
A_=c[862]
A0=c[804]
A1=c[525]
I=c[358]
A2=c[608]
A3=c[344]
A4=c[469]
A5=c[657]
A6=c[338]
A7=c[322]
A8=c[1034]
A9=c[1029]
C.an1.prototype={
J(){return new C.aWP(null,null)}}
C.aWP.prototype={
a2(){var x,w=this
w.a7()
x=B.bJ(null,A4.dh,null,1,null,w)
w.d!==$&&B.bR()
w.d=x},
ah(){this.b4()
this.axQ()},
aI(d){this.aT(d)
this.axQ()},
axQ(){var x,w,v=this
v.a.toString
x=v.c
x.toString
x=B.ad(x,A.ak,y.w).w
if(x.ax){x=v.d
x===$&&B.e()
x.aS(0)
x.sB(0,1)}else{x=v.d
x===$&&B.e()
w=x.r
if(!(w!=null&&w.a!=null))x.uU(0,!0)}},
m(){var x=this.d
x===$&&B.e()
x.m()
this.bam()},
A(d){var x,w,v=null,u=B.ad(d,A.ak,y.w).w
this.a.toString
x=B.v(v,v,A.h,v,v,new B.t(A.bw,v,v,v,v,v,A.ag),v,10,v,v,v,v,v,10)
if(u.ax)return x
u=y.t
w=this.d
w===$&&B.e()
return new B.dK(new B.aY(w,new B.aM(0.45,1,u),u.i("aY<bt.T>")),!1,x,v)}}
C.a1X.prototype={
A(d){var x,w,v,u,t,s,r=null,q=this.c,p=J.Q(q),o=0
for(;;){if(!(o<5)){x=""
break}w=p.h(q,D.a7D[o])
v=A.b.p(B.n(w==null?"":w))
u=v.length===0||v==="null"?"":v
if(A.b.R(u,"http")){x=u
break}++o}t=C.b67(q)
q=B.n(p.h(q,"id"))
p=this.d
w=x.length===0
s=w?r:new B.pg(x,1,r,A.cl)
w=w?r:new C.c4i()
return X.Iw(A.b4,B.d(C.f_f(t),r,r,r,r,r,B.ae(r,r,A.a5,r,r,r,r,r,r,r,r,p*0.72,r,r,A.q,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),s,new B.z("admin-cadastro-avatar-"+q,y.O),w,p)}}
C.Hi.prototype={
A(d){var x=null,w=this.d,v=w.j(0.16),u=B.q(999),t=B.ai(w.j(0.55),1)
return B.v(x,B.d(this.c,x,x,x,x,x,B.ae(x,x,w,x,x,x,x,x,x,x,x,10,x,x,A.V,x,x,!0,x,0.4,x,x,x,x,x,x),x,x,x),A.h,x,x,new B.t(v,x,t,u,x,x,A.l),x,x,x,x,A.ND,x,x,x)}}
C.TF.prototype={
A(d){var x=null,w=this.c
return B.aQ(B.dp(B.w(B.a([D.bxh,A.a8,B.d(C.dSN(w),x,x,x,x,x,D.Vc,A.I,x,x),A.Z,B.d(B.n(w),x,3,A.x,x,x,Q.hm,A.I,x,x),A.J,G.de(Z.iX,x,A.cL,this.d,x)],y.p),A.i,x,A.d,A.F,0,A.j),x,A.E,x,A.c1,x,x,!1,A.C),x,x,x)}}
C.vo.prototype={
J(){return new C.b1c(A.bJ)}}
C.b1c.prototype={
gSd(){var x=B.c8(this.a.c,y.N,y.z)
x.v(0,C.a4T(J.r(this.d,"usuario")))
return x},
a2(){this.a7()
this.hr()},
hr(){var x=0,w=B.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$hr=B.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.c!=null)s.l(new C.daS(s))
u=4
x=7
return B.b(C.Vc("admin_dossie_usuario_estudos",B.a7(["p_user_id",C.fj(J.r(s.a.c,"id"),"")],y.N,y.z)),$async$hr)
case 7:o=e
r=o
if(s.c==null){x=1
break}s.l(new C.daT(s,r))
u=2
x=6
break
case 4:u=3
m=t.pop()
q=B.a2(m)
p=B.ak(m)
if(s.c==null){x=1
break}s.l(new C.daU(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$hr,w)},
gaDd(){var x=this.gSd().h(0,"admin"),w=J.fV(x)
return w.u(x,!0)||w.u(x,1)||B.n(x).toLowerCase()==="true"||B.ud(C.fj(this.gSd().h(0,"email"),""))},
gbsS(){var x,w,v,u,t
try{v=$.b3().b
v===$&&B.e()
v=v.gaP().e.a
v=v==null?null:v.r
v=v==null?null:v.a
u=C.fj(J.r(this.a.c,"id"),"")
return v===u}catch(t){x=B.a2(t)
w=B.ak(t)
return!1}},
ga_z(){var x=C.Ht(this.gSd().h(0,"banido_ate"))
return x!=null&&x.hR(new B.aD(Date.now(),0,!1))},
Ca(d){return this.bpp(d)},
bpp(a0){var x=0,w=B.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Ca=B.i(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:g=r.gSd()
f=C.b67(g)
e=C.fj(g.h(0,"email"),"sem e-mail")
switch(a0){case"ban":l="Banir esta conta?"
break
case"unban":l="Desbanir esta conta?"
break
default:l="Excluir esta conta?"
break}k=f+", "+e
switch(a0){case"ban":k+=", n\xe3o conseguir\xe1 entrar com este e-mail at\xe9 ser desbanido. As sess\xf5es atuais ser\xe3o encerradas no servidor."
break
case"unban":k+=", voltar\xe1 a poder entrar com este e-mail."
break
default:k+=", ser\xe1 exclu\xeddo de forma definitiva, junto com os dados ligados \xe0 conta. Registros que a lei obriga guardar podem ficar anonimizados. Esta a\xe7\xe3o n\xe3o tem volta."
break}j=r.c
j.toString
x=3
return B.b(B.ll(null,null,!0,null,new C.daX(l,k,a0),j,null,!0,y.y),$async$Ca)
case 3:if(a2!==!0||r.c==null){x=1
break}r.l(new C.daY(r))
u=5
x=8
return B.b(C.Vc("admin_gerenciar_usuario_estudos",B.a7(["p_user_id",C.fj(J.r(r.a.c,"id"),""),"p_acao",a0],y.N,y.z)),$async$Ca)
case 8:i=a2
q=i
if(r.c==null){s=[1]
x=6
break}l=J.r(q,"mensagem")
p=null
switch(a0){case"ban":p="Conta banida."
break
case"unban":p="Conta desbanida."
break
default:p="Conta exclu\xedda."
break}o=C.fj(l,p)
r.c.a0(y.q).f.aR(B.cX(null,null,null,null,null,A.u,null,B.d(o,null,null,null,null,null,null,null,null,null),null,A.ab,null,null,null,null,null,null,null,null,null,null))
x=a0==="delete"?9:11
break
case 9:p=r.c
p.toString
B.ag(p,!1).aK(!0)
x=10
break
case 11:x=12
return B.b(r.hr(),$async$Ca)
case 12:case 10:s.push(7)
x=6
break
case 5:u=4
d=t.pop()
n=B.a2(d)
m=B.ak(d)
p=r.c
if(p==null){s=[1]
x=6
break}p.a0(y.q).f.aR(B.cX(null,null,null,null,null,A.u,null,B.d("N\xe3o foi poss\xedvel concluir. "+C.dSN(n),null,null,null,null,null,null,null,null,null),null,A.ab,null,null,null,null,null,null,null,null,null,null))
s.push(7)
x=6
break
case 4:s=[2]
case 6:u=2
if(r.c!=null)r.l(new C.daZ(r))
x=s.pop()
break
case 7:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$Ca,w)},
A(d){var x=null,w=y.p
return B.bE(x,A.L,B.cp(!1,B.w(B.a([C.erJ(d,B.a([B.be(x,x,x,x,D.EO,x,x,new C.db9(this),x,x,x,"Atualizar dossi\xea",x)],w),"Cadastro, presen\xe7a e m\xe9tricas","Usu\xe1rio"),B.a1(this.aeY(),1)],w),A.i,x,A.d,A.e,0,A.j),A.W,!0),x,x,x)},
aeY(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="ultimo_sinal_em",b2="areas_interesse",b3="interesses",b4="fontes_indisponiveis",b5="funcao_atual",b6="rota_atual",b7="N\xe3o informado",b8="criado_em",b9="categoria",c0="cliente_plano",c1="cliente_fim_em",c2="rotulo",c3="ultimo_em"
if(a9.f&&J.bB(a9.d))return A3.fM
if(a9.e!=null&&J.bB(a9.d)){x=a9.e
x.toString
return new C.TF(x,new C.db_(a9),b0)}w=a9.gSd()
v=C.a4T(J.r(a9.d,"metricas"))
u=new B.aD(Date.now(),0,!1)
x=w.h(0,"online_agora")
t=J.fV(x)
s=t.u(x,!0)||t.u(x,1)||B.n(x).toLowerCase()==="true"||C.e2v(w.h(0,b1),u)
r=C.fj(w.h(0,"celular"),C.fj(w.h(0,"whatsapp"),""))
x=y.j
q=x.b(w.h(0,b2))?J.bI(x.a(w.h(0,b2)),new C.db0(),y.N).bI(0,new C.db1()).a5(0,", "):C.fj(w.h(0,b2),"")
p=x.b(w.h(0,b3))?J.bI(x.a(w.h(0,b3)),new C.db2(),y.N).bI(0,new C.db3()).a5(0,", "):C.fj(w.h(0,b3),"")
o=C.a4S(J.r(a9.d,"funcoes"))
n=C.a4S(J.r(a9.d,"eventos"))
m=C.a4T(J.r(a9.d,"assinatura"))
if(x.b(J.r(a9.d,b4))){x=J.bI(x.a(J.r(a9.d,b4)),new C.db4(),y.N).bI(0,new C.db5())
l=B.I(x,x.$ti.i("M.E"))}else l=A.t
x=B.q(18)
t=B.ai(A.a0,1)
k=y.p
j=B.a([new C.a1X(w,34,b0)],k)
if(s)j.push(D.Sv)
i=B.a([B.d(C.b67(w),b0,b0,b0,b0,b0,H.awt,b0,b0,b0)],k)
if(a9.gaDd())i.push(D.aBn)
h=w.h(0,"premium")
g=J.fV(h)
if(g.u(h,!0)||g.u(h,1)||B.n(h).toLowerCase()==="true")i.push(D.Wo)
if(s)i.push(D.fuK)
if(a9.ga_z())i.push(D.aBo)
i=B.cF(A.aG,i,A.fn,b0,5,6)
h=B.d(C.fj(w.h(0,"email"),"Sem e-mail"),b0,b0,b0,b0,b0,R.hO,b0,b0,b0)
x=B.v(b0,B.cF(A.aG,B.a([new B.aL(A.Q,b0,A.X,A.u,j,b0),new B.b8(D.aJr,B.w(B.a([i,I.fk,h,I.fk,B.d(s?"Agora em "+C.fj(w.h(0,b5),C.e3V(C.fj(w.h(0,b6),""))):"\xdaltimo sinal "+C.ecE(w.h(0,b1),u),b0,b0,b0,b0,b0,A.hN,b0,b0,b0)],k),A.n,b0,A.d,A.e,0,A.j),b0)],k),A.fn,b0,14,16),A.h,b0,b0,new B.t(A.y,b0,t,x,b0,b0,A.l),b0,b0,b0,b0,A.ee,b0,b0,1/0)
t=J.Q(v)
j=a9.bxi(B.a([new B.aK("Tempo hoje",C.edA(C.iJ(t.h(v,"segundos_hoje"))),A.nR),new B.aK("Entradas hoje",""+C.iJ(t.h(v,"acessos_hoje")),P.EC),new B.aK("Tempo em 30 dias",C.edA(C.iJ(t.h(v,"segundos_30d"))),A.iW),new B.aK("Dias ativos em 30 dias",""+C.iJ(t.h(v,"dias_ativos_30d")),K.Ew),new B.aK("Quest\xf5es respondidas",""+C.iJ(t.h(v,"questoes_respondidas")),A.nQ),new B.aK("Acertos em quest\xf5es",""+C.iJ(t.h(v,"questoes_acertos")),A.d5),new B.aK("Flashcards revisados",""+C.iJ(t.h(v,"flashcards_revisados")),A.mr),new B.aK("Sess\xf5es de estudo",""+C.iJ(t.h(v,"sessoes_estudo")),A.co),new B.aK("Favoritos",""+C.iJ(t.h(v,"favoritos")),A.cj),new B.aK("Grifos",""+C.iJ(t.h(v,"grifos")),A.nO),new B.aK("Anota\xe7\xf5es",""+C.iJ(t.h(v,"anotacoes")),A.pn),new B.aK("Mapas favoritos",""+C.iJ(t.h(v,"mapas_favoritos")),A2.im)],y.c))
i=a9.iq("E-mail",w.h(0,"email"))
h=a9.iq("Celular ou WhatsApp",r.length===0?b7:r)
g=a9.iq("Origem da conta",C.b6b(w.h(0,"provider")))
f=a9.iq("Cadastro",C.Df(w.h(0,b8)))
e=a9.iq("\xdaltimo login",C.Df(w.h(0,"ultimo_acesso_em")))
d=a9.iq("Momento escolhido",C.fj(w.h(0,"persona_label"),C.fj(w.h(0,b9),b7)))
a0=a9.iq("Categoria",C.fj(w.h(0,b9),b7))
a1=a9.iq("G\xeanero informado",C.fj(w.h(0,"genero"),b7))
a2=a9.iq("Faixa et\xe1ria",C.fj(w.h(0,"faixa_etaria"),b7))
a3=a9.iq("Dor principal",C.fj(w.h(0,"dor_label"),b7))
a4=a9.iq("\xc1reas de interesse",q.length===0?b7:q)
i=a9.a58("Cadastro e triagem",B.a([i,h,g,f,e,d,a0,a1,a2,a3,a4,a9.iq("Interesses",p.length===0?b7:p),a9.iq("Triagem respondida em",C.Df(w.h(0,"triagem_em")))],k))
h=a9.iq("Fun\xe7\xe3o atual",C.fj(w.h(0,b5),C.e3V(C.fj(w.h(0,b6),""))))
g=a9.iq("Primeiro acesso hoje",C.Df(t.h(v,"primeiro_acesso_hoje")))
t=a9.iq("\xdaltimo acesso hoje",C.Df(t.h(v,"ultimo_acesso_hoje")))
f=w.h(0,"premium")
e=J.fV(f)
d=a9.iq("Plano",e.u(f,!0)||e.u(f,1)||B.n(f).toLowerCase()==="true"||C.fj(w.h(0,c0),"").length!==0?C.fj(w.h(0,c0),C.fj(w.h(0,"plano"),"Premium")):"Gratuito")
a0=J.Q(m)
a1=a9.iq("Situa\xe7\xe3o do plano",C.fj(w.h(0,"cliente_status"),C.fj(a0.h(m,"status"),C.fj(w.h(0,"plano_status"),"Sem assinatura"))))
a2=w.h(0,"cliente_inicio_em")
f=a2==null?a0.h(m,"inicio_em"):a2
f=a9.iq("In\xedcio do plano",C.Df(f==null?w.h(0,"plano_inicio_em"):f))
if(A.b.k(C.fj(w.h(0,c0),"").toLowerCase(),"vital"))e="Sem renova\xe7\xe3o, vital\xedcio"
else{e=w.h(0,"cliente_renovacao_em")
if(e==null)e=w.h(0,c1)
e=C.Df(e==null?a0.h(m,"fim_em"):e)}e=a9.iq("Renova\xe7\xe3o",e)
a2=w.h(0,c1)
t=B.a([h,g,t,d,a1,f,e,a9.iq("Fim do per\xedodo",C.Df(a2==null?a0.h(m,"fim_em"):a2)),a9.iq("Origem do plano",C.fj(w.h(0,"cliente_origem"),C.fj(a0.h(m,"origem"),b7)))],k)
if(o.length!==0)t.push(a9.iq("Fun\xe7\xe3o mais acessada",C.fj(J.r(A.c.gN(o),c2),"Fun\xe7\xe3o")+", "+C.iJ(J.r(A.c.gN(o),"acessos"))+" acessos"))
x=B.a([x,A.J,j,A.J,i,A.J,a9.a58("Presen\xe7a e plano",t)],k)
if(o.length!==0){t=B.a([],k)
for(j=o.length,a5=0;a5<o.length;o.length===j||(0,B.K)(o),++a5){a6=o[a5]
i=J.Q(a6)
h=i.h(a6,c2)
a7=A.b.p(B.n(h==null?"":h))
h=a7.length===0||a7==="null"?"Fun\xe7\xe3o":a7
g=C.iJ(i.h(a6,"acessos"))
i=C.Ht(i.h(a6,c3))==null?"":", \xfaltimo "+C.Df(i.h(a6,c3))
t.push(a9.iq(h,""+g+" acessos"+i))}A.c.v(x,B.a([A.J,a9.a58("Fun\xe7\xf5es mais usadas",t)],k))}if(n.length!==0){t=B.a([],k)
for(j=n.length,i=y.s,h=y.U,a5=0;a5<n.length;n.length===j||(0,B.K)(n),++a5){a8=n[a5]
g=J.Q(a8)
f=g.h(a8,c2)
a7=A.b.p(B.n(f==null?"":f))
f=a7.length===0||a7==="null"?"Atividade":a7
e=C.Df(g.h(a8,b8))
g=g.h(a8,"detalhe")
a7=A.b.p(B.n(g==null?"":g))
t.push(a9.iq(f,new B.X(B.a([e,a7.length===0||a7==="null"?"":a7],i),new C.db6(),h).a5(0," \xb7 ")))}A.c.v(x,B.a([A.J,a9.a58("Atividade recente",t)],k))}if(l.length!==0){t=B.q(16)
j=B.ai(A.ar.j(0.55),1)
A.c.v(x,B.a([A.J,B.v(b0,B.d("Fontes ainda n\xe3o ativadas no servidor: "+A.c.a5(l,", ")+". Elas n\xe3o foram contadas como zero.",b0,b0,b0,b0,b0,D.Vc,b0,b0,b0),A.h,b0,b0,new B.t(A.y,b0,j,t,b0,b0,A.l),b0,b0,b0,b0,A.b7,b0,b0,1/0)],k))}x.push(A.aR)
x.push(a9.bfd())
return B.bw(!0,b0,B.a([B.aQ(new B.b8(A8.XA,B.w(x,A.n,b0,A.d,A.e,0,A.j),b0),b0,b0,b0)],k),b0,b0,S.fT,b0,b0,A.C,!1)},
bxi(d){return B.d9(new C.db7(d))},
a58(d,e){var x=null,w=B.q(16),v=B.ai(A.a0,1),u=B.a([B.d(d,x,x,x,x,x,E.tq,x,x,x),A.M],y.p)
A.c.v(u,e)
return B.v(x,B.w(u,A.n,x,A.d,A.e,0,A.j),A.h,x,x,new B.t(A.y,x,v,w,x,x,A.l),x,x,x,x,A.ac,x,x,1/0)},
iq(d,e){return new B.B(Y.N3,B.d9(new C.db8(d,C.fj(e,"N\xe3o informado"))),null)},
bfd(){var x,w=this,v=null,u=w.gaDd()||w.gbsS(),t=B.q(16),s=B.ai(A.o.j(0.5),1),r=B.d(u?"Conta de administrador ou a sua pr\xf3pria conta n\xe3o pode ser banida nem exclu\xedda por aqui.":"Banir impede entrar com este e-mail e pode ser desfeito. Excluir \xe9 definitivo.",v,v,v,v,v,D.e3g,v,v,v),q=!u,p=!q||w.r?v:new C.daQ(w),o=B.an(w.ga_z()?D.brK:H.a3a,v,v,v,v,v)
p=B.fw(o,D.fjy,B.d(w.ga_z()?"Desbanir conta":"Banir conta",v,v,v,v,v,v,v,v,v),p,v)
o=B.c1(A.o,v,v,v,v,v,v,v,v,v,v,v,v,v)
q=!q||w.r?v:new C.daR(w)
x=y.p
return B.v(v,B.w(B.a([D.elo,A.ai,r,A.a8,B.cF(A.aG,B.a([p,G.de(w.r?A5.TM:A9.EU,D.ff1,D.eoF,q,o)],x),A.aX,v,10,10)],x),A.n,v,A.d,A.e,0,A.j),A.h,v,v,new B.t(A.y,v,s,t,v,v,A.l),v,v,v,v,A.ac,v,v,1/0)}}
C.att.prototype={
m(){var x=this,w=x.aC$
if(w!=null)w.U(0,x.gcV())
x.aC$=null
x.a_()},
aU(){this.ba()
this.c1()
this.cW()}}
var z=a.updateTypes(["ih(A)","U<c,@>(S?)"])
C.e3W.prototype={
$1(d){return d.length===0?d:d[0].toUpperCase()+A.b.aw(d,1)},
$S:6}
C.dSA.prototype={
$2(d,e){return new B.b1(B.n(d),e,y.I)},
$S:257}
C.c4i.prototype={
$2(d,e){},
$S:85}
C.dP6.prototype={
$0(){return W.oO(this.a,null)},
$S:0}
C.daS.prototype={
$0(){var x=this.a
x.f=!0
x.e=null},
$S:0}
C.daT.prototype={
$0(){var x=this.a
x.d=this.b
x.f=!1},
$S:0}
C.daU.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
C.daX.prototype={
$1(d){var x=null,w=B.d(this.a,x,x,x,x,x,x,x,x,x),v=B.d(this.b,x,x,x,x,x,x,x,x,x),u=B.du(A0.om,x,x,x,new C.daV(d),x,x),t=this.c,s=B.c1(t==="unban"?A.ao:A.o,x,x,x,x,x,x,x,x,x,x,x,x,x)
switch(t){case"ban":t="Banir conta"
break
case"unban":t="Desbanir conta"
break
default:t="Excluir definitivamente"
break}return T.mM(B.a([u,B.cE(B.d(t,x,x,x,x,x,x,x,x,x),x,new C.daW(d),s)],y.p),x,v,x,x,w)},
$S:z+0}
C.daV.prototype={
$0(){B.ag(this.a,!1).aK(!1)
return null},
$S:0}
C.daW.prototype={
$0(){B.ag(this.a,!1).aK(!0)
return null},
$S:0}
C.daY.prototype={
$0(){return this.a.r=!0},
$S:0}
C.daZ.prototype={
$0(){return this.a.r=!1},
$S:0}
C.db9.prototype={
$0(){this.a.hr()
return null},
$S:0}
C.db_.prototype={
$0(){this.a.hr()
return null},
$S:0}
C.db0.prototype={
$1(d){return A.b.p(B.n(d))},
$S:25}
C.db1.prototype={
$1(d){return d.length!==0},
$S:1}
C.db2.prototype={
$1(d){return A.b.p(B.n(d))},
$S:25}
C.db3.prototype={
$1(d){return d.length!==0},
$S:1}
C.db4.prototype={
$1(d){return A.b.p(B.n(d))},
$S:25}
C.db5.prototype={
$1(d){return d.length!==0},
$S:1}
C.db6.prototype={
$1(d){return d.length!==0},
$S:1}
C.db7.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o=e.b
if(o>=760)x=4
else x=o>=480?3:2
w=(o-(x-1)*10)/x
o=y.p
v=B.a([],o)
for(u=this.a,t=0;t<12;++t){s=u[t]
r=new B.ao(16,16)
q=new B.av(A.a0,1,A.B,-1)
v.push(new B.aa(w,p,B.v(p,B.w(B.a([B.an(s.c,A.bV,p,p,p,21),A1.f9,B.d(s.b,p,2,p,p,p,N.J_,p,p,p),A.cu,B.d(s.a,p,2,p,p,p,D.e67,p,p,p)],o),A.n,p,A.d,A.e,0,A.j),A.h,p,V.XD,new B.t(A.y,p,new B.br(q,q,q,q),new B.aB(r,r,r,r),p,p,A.l),p,p,p,p,A.uF,p,p,p),p))}return B.cF(A.aG,v,A.aX,p,10,10)},
$S:111}
C.db8.prototype={
$2(d,e){var x=this,w=null
if(e.b<520)return B.w(B.a([B.d(x.a,w,w,w,w,w,L.ts,w,w,w),A.cu,F.jK(x.b,w,w,D.axD,w)],y.p),A.n,w,A.d,A.e,0,A.j)
return B.G(B.a([new B.aa(210,w,B.d(x.a,w,w,w,w,w,U.axH,w,w,w),w),B.a1(F.jK(x.b,w,w,D.axD,w),1)],y.p),A.n,w,A.d,A.e,0,w)},
$S:139}
C.daQ.prototype={
$0(){var x=this.a
x.Ca(x.ga_z()?"unban":"ban")
return null},
$S:0}
C.daR.prototype={
$0(){this.a.Ca("delete")
return null},
$S:0};(function aliases(){var x=C.att.prototype
x.bam=x.m})();(function installTearOffs(){var x=a._static_1
x(C,"f2z","a4T",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(B.bA,[C.e3W,C.daX,C.db0,C.db1,C.db2,C.db3,C.db4,C.db5,C.db6])
w(B.cj,[C.dSA,C.c4i,C.db7,C.db8])
w(B.R,[C.an1,C.vo])
w(B.Z,[C.att,C.b1c])
v(C.aWP,C.att)
w(B.T,[C.a1X,C.Hi,C.TF])
w(B.c3,[C.dP6,C.daS,C.daT,C.daU,C.daV,C.daW,C.daY,C.daZ,C.db9,C.db_,C.daQ,C.daR])
x(C.att,B.ez)})()
B.bk(b.typeUniverse,JSON.parse('{"an1":{"R":[],"h":[]},"vo":{"R":[],"h":[]},"aWP":{"Z":["an1"]},"a1X":{"T":[],"h":[]},"Hi":{"T":[],"h":[]},"TF":{"T":[],"h":[]},"b1c":{"Z":["vo"]}}'))
var y=(function rtii(){var x=B.D
return{k:x("aD"),c:x("o<+(c,c,ah)>"),s:x("o<c>"),p:x("o<h>"),j:x("L<@>"),I:x("b1<c,@>"),P:x("U<c,@>"),f:x("U<@,@>"),e:x("ab<c,c>"),w:x("dd"),N:x("c"),t:x("aM<O>"),O:x("z<c>"),U:x("X<c>"),q:x("fE"),y:x("C"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aJr=new B.aF(220,1/0,0,1/0)
D.brK=new B.ah(61846,"MaterialIcons",!1)
D.EO=new B.a8(A_.he,null,A.a3,null,null,null)
D.bxh=new B.a8(A.ml,42,A.bV,null,null,null)
D.a7D=x(["avatar_url","foto_url","photo_url","picture","avatar"],y.s)
D.aBb=new C.an1(null)
D.Sv=new B.dC(null,null,0,0,null,null,D.aBb,null)
D.e3g=new B.u(!0,A.a3,null,null,null,null,null,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e67=new B.u(!0,A.a3,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axD=new B.u(!0,A.a5,null,null,null,null,null,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Vc=new B.u(!0,A.a5,null,null,null,null,null,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.elo=new B.H("Gerenciar conta",null,E.tq,null,null,null,null,null,null,null,null)
D.eoF=new B.H("Excluir conta",null,null,null,null,null,null,null,null,null,null)
D.ff1=new B.z("admin-usuario-excluir",y.O)
D.fjy=new B.z("admin-usuario-banir",y.O)
D.fuK=new C.Hi("ONLINE AGORA",A.bw,null)
D.Wo=new C.Hi("PREMIUM",A.ar,null)
D.aBn=new C.Hi("ADMIN",A.o,null)
D.aBo=new C.Hi("BANIDO",A.cx,null)})()};
(a=>{a["J8fHlmQNfMoSBerZWlkNL5rHzKU="]=a.current})($__dart_deferred_initializers__);