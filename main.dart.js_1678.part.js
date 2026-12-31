((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,K,L,M,N,O,P,Q,E,R,S,F,T,U,V,G,C={
e3l(d,e){var x,w=C.Hs(d)
if(w==null)return!1
x=e.c6(w).a
return x>=-6e7&&x<=3e8},
e4M(d){var x,w,v=A.b.p(d).toLowerCase()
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
w=A.c.gM(B.a4(v,x,"").split("/"))
if(w.length===0)return"In\xedcio"
return new B.ab(B.a(B.a4(w,"-"," ").split(" "),y.s),new C.e4N(),y.e).a5(0," ")},
eep(d){var x,w,v,u,t=Math.max(0,A.m.a6(d))
if(t<60)return B.n(t)+" s"
x=A.m.ag(t,60)
if(x<60)return""+x+" min"
w=A.m.ag(x,60)
v=A.m.a3(x,60)
u=""+w
return v===0?u+"h":u+"h "+v+"min"},
a4T(d){if(y.P.b(d))return d
if(y.f.b(d))return J.mN(d,new C.dTp(),y.N,y.z)
return B.J(y.N,y.z)},
a4S(d){var x
if(!y.j.b(d))return A6.bd
x=J.bI(d,C.f3A(),y.P)
x=B.I(x,x.$ti.i("at.E"))
x.$flags=1
return x},
iI(d){var x
if(typeof d=="number")return A.k.a6(d)
x=B.be(B.n(d==null?"":d),null)
return x==null?0:x},
fh(d,e){var x=A.b.p(B.n(d==null?"":d))
return x.length===0||x==="null"?e:x},
Hs(d){var x
if(y.k.b(d))return d.i7()
x=B.eu(B.n(d==null?"":d))
return x==null?null:x.i7()},
Dg(d){var x=C.Hs(d)
if(x==null)return"Sem registro"
return A.b.aV(A.m.q(x.geN()),2,"0")+"/"+A.b.aV(A.m.q(x.gen()),2,"0")+"/"+x.gef()+" \xe0s "+A.b.aV(A.m.q(x.gW6()),2,"0")+":"+A.b.aV(A.m.q(x.gWD()),2,"0")},
edv(d,e){var x,w,v=C.Hs(d)
if(v==null)return"sem sinal"
x=e.c6(v).a
if(A.m.ag(x,1e6)<45)return"agora"
w=A.m.ag(x,6e7)
if(w<60)return"h\xe1 "+w+" min"
w=A.m.ag(x,36e8)
if(w<24)return"h\xe1 "+w+"h"
return"h\xe1 "+A.m.ag(x,864e8)+" d"},
b6a(d){var x,w=J.Q(d),v=C.fh(w.h(d,"nome"),"")
if(v.length!==0)return v
x=C.fh(w.h(d,"email"),"")
return A.b.k(x,"@")?A.c.gM(x.split("@")):"Sem nome"},
f0f(d){var x=A.b.dw(A.b.p(d),B.V("\\s+",!0,!1,!1,!1))
if(x.length===0||A.c.gM(x).length===0)return"?"
if(x.length===1)return A.c.gM(x)[0].toUpperCase()
return(A.c.gM(x)[0]+A.c.gam(x)[0]).toUpperCase()},
b6e(d){var x
switch(C.fh(d,"").toLowerCase()){case"google":x="Google"
break
case"apple":x="Apple iOS"
break
case"phone":x="Celular"
break
default:x="E-mail"
break}return x},
dTC(d){var x=B.n(d)
if(A.b.k(x,"PGRST202")||A.b.k(x,"404")||A.b.k(x,"Could not find the function"))return"A tabela de presen\xe7a e as fun\xe7\xf5es do Cadastro ainda n\xe3o foram ativadas no servidor. A migration 024 precisa rodar no banco do Estudos."
if(A.b.k(x,"admin_required")||A.b.k(x,"Acesso restrito"))return"Esta conta n\xe3o tem acesso de administrador no servidor."
if(A.b.k(x,"Failed host lookup")||A.b.k(x,"SocketException")||A.b.k(x,"TimeoutException"))return"Sem conex\xe3o com o servidor agora. Tente de novo em instantes."
return"N\xe3o foi poss\xedvel carregar os cadastros agora."},
Vf(d,e){var x=0,w=B.m(y.P),v,u,t
var $async$Vf=B.i(function(f,g){if(f===1)return B.j(g,w)
for(;;)switch(x){case 0:u=$.b3().b
u===$&&B.e()
t=C
x=3
return B.b(u.fW(d,e,y.z).aw(0,A.dh),$async$Vf)
case 3:v=t.a4T(g)
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$Vf,w)},
esD(d,e,f,g){var x=null,w=y.p
w=B.a([new B.dN(new C.dPW(d),"Voltar",x),A.U,B.a1(B.x(B.a([B.d(g,x,1,A.y,x,x,O.AP,x,x,x),B.d(f,x,1,A.y,x,x,M.be,x,x,x)],w),A.n,x,A.ap,A.e,0,A.j),1)],w)
A.c.v(w,e)
return B.w(x,new B.aa(x,68,B.G(w,A.i,x,A.d,A.e,0,x),x),A.h,x,x,A5.la,x,x,x,x,A.ci,x,x,x)},
e4N:function e4N(){},
dTp:function dTp(){},
an2:function an2(d){this.a=d},
aWR:function aWR(d,e){var _=this
_.d=$
_.ct$=d
_.aD$=e
_.c=_.a=null},
a1X:function a1X(d,e,f){this.c=d
this.d=e
this.a=f},
c4y:function c4y(){},
Hh:function Hh(d,e,f){this.c=d
this.d=e
this.a=f},
TH:function TH(d,e,f){this.c=d
this.d=e
this.a=f},
dPW:function dPW(d){this.a=d},
vu:function vu(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b1e:function b1e(d){var _=this
_.d=d
_.e=null
_.f=!0
_.r=!1
_.c=_.a=null},
dbN:function dbN(d){this.a=d},
dbO:function dbO(d,e){this.a=d
this.b=e},
dbP:function dbP(d,e){this.a=d
this.b=e},
dbS:function dbS(d,e,f){this.a=d
this.b=e
this.c=f},
dbQ:function dbQ(d){this.a=d},
dbR:function dbR(d){this.a=d},
dbT:function dbT(d){this.a=d},
dbU:function dbU(d){this.a=d},
dc4:function dc4(d){this.a=d},
dbV:function dbV(d){this.a=d},
dbW:function dbW(){},
dbX:function dbX(){},
dbY:function dbY(){},
dbZ:function dbZ(){},
dc_:function dc_(){},
dc0:function dc0(){},
dc1:function dc1(){},
dc2:function dc2(d){this.a=d},
dc3:function dc3(d,e){this.a=d
this.b=e},
dbL:function dbL(d){this.a=d},
dbM:function dbM(d){this.a=d},
att:function att(){}},D,H,W,X,Y,Z,A_,A0,A1,I,A2,A3,A4,A5,A6,A7,A8
J=c[1]
B=c[0]
A=c[2]
K=c[753]
L=c[327]
M=c[334]
N=c[816]
O=c[325]
P=c[697]
Q=c[357]
E=c[346]
R=c[386]
S=c[377]
F=c[293]
T=c[301]
U=c[1113]
V=c[955]
G=c[319]
C=a.updateHolder(c[126],C)
D=c[324]
H=c[385]
W=c[310]
X=c[297]
Y=c[936]
Z=c[338]
A_=c[854]
A0=c[796]
A1=c[523]
I=c[356]
A2=c[342]
A3=c[467]
A4=c[652]
A5=c[336]
A6=c[320]
A7=c[1023]
A8=c[1018]
C.an2.prototype={
J(){return new C.aWR(null,null)}}
C.aWR.prototype={
a2(){var x,w=this
w.a7()
x=B.bJ(null,A3.di,null,1,null,w)
w.d!==$&&B.bR()
w.d=x},
aj(){this.b6()
this.ay1()},
aI(d){this.aS(d)
this.ay1()},
ay1(){var x,w,v=this
v.a.toString
x=v.c
x.toString
x=B.ad(x,A.al,y.w).w
if(x.ax){x=v.d
x===$&&B.e()
x.aR(0)
x.sB(0,1)}else{x=v.d
x===$&&B.e()
w=x.r
if(!(w!=null&&w.a!=null))x.uQ(0,!0)}},
m(){var x=this.d
x===$&&B.e()
x.m()
this.baz()},
A(d){var x,w,v=null,u=B.ad(d,A.al,y.w).w
this.a.toString
x=B.w(v,v,A.h,v,v,new B.u(A.bw,v,v,v,v,v,A.ac),v,10,v,v,v,v,v,10)
if(u.ax)return x
u=y.t
w=this.d
w===$&&B.e()
return new B.dI(new B.aZ(w,new B.aN(0.45,1,u),u.i("aZ<br.T>")),!1,x,v)}}
C.a1X.prototype={
A(d){var x,w,v,u,t,s,r=null,q=this.c,p=J.Q(q),o=0
for(;;){if(!(o<5)){x=""
break}w=p.h(q,D.a7I[o])
v=A.b.p(B.n(w==null?"":w))
u=v.length===0||v==="null"?"":v
if(A.b.R(u,"http")){x=u
break}++o}t=C.b6a(q)
q=B.n(p.h(q,"id"))
p=this.d
w=x.length===0
s=w?r:new B.ot(x,1,r,A.cl)
w=w?r:new C.c4y()
return X.Iw(A.b3,B.d(C.f0f(t),r,r,r,r,r,B.ae(r,r,A.a5,r,r,r,r,r,r,r,r,p*0.72,r,r,A.q,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),s,new B.z("admin-cadastro-avatar-"+q,y.O),w,p)}}
C.Hh.prototype={
A(d){var x=null,w=this.d,v=w.j(0.16),u=B.r(999),t=B.ai(w.j(0.55),1)
return B.w(x,B.d(this.c,x,x,x,x,x,B.ae(x,x,w,x,x,x,x,x,x,x,x,10,x,x,A.V,x,x,!0,x,0.4,x,x,x,x,x,x),x,x,x),A.h,x,x,new B.u(v,x,t,u,x,x,A.l),x,x,x,x,A.NI,x,x,x)}}
C.TH.prototype={
A(d){var x=null,w=this.c
return B.aO(B.dp(B.x(B.a([D.bxp,A.a8,B.d(C.dTC(w),x,x,x,x,x,D.Ve,A.I,x,x),A.Z,B.d(B.n(w),x,3,A.y,x,x,Q.hl,A.I,x,x),A.J,G.di(Z.iT,x,A.cL,this.d,x)],y.p),A.i,x,A.d,A.F,0,A.j),x,A.E,x,A.c1,x,x,!1,A.C),x,x,x)}}
C.vu.prototype={
J(){return new C.b1e(A.bK)}}
C.b1e.prototype={
gSc(){var x=B.c9(this.a.c,y.N,y.z)
x.v(0,C.a4T(J.t(this.d,"usuario")))
return x},
a2(){this.a7()
this.hs()},
hs(){var x=0,w=B.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$hs=B.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.c!=null)s.l(new C.dbN(s))
u=4
x=7
return B.b(C.Vf("admin_dossie_usuario_estudos",B.a7(["p_user_id",C.fh(J.t(s.a.c,"id"),"")],y.N,y.z)),$async$hs)
case 7:o=e
r=o
if(s.c==null){x=1
break}s.l(new C.dbO(s,r))
u=2
x=6
break
case 4:u=3
m=t.pop()
q=B.a2(m)
p=B.ak(m)
if(s.c==null){x=1
break}s.l(new C.dbP(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$hs,w)},
gaDo(){var x=this.gSc().h(0,"admin"),w=J.fV(x)
return w.u(x,!0)||w.u(x,1)||B.n(x).toLowerCase()==="true"||B.uf(C.fh(this.gSc().h(0,"email"),""))},
gbt6(){var x,w,v,u,t
try{v=$.b3().b
v===$&&B.e()
v=v.gaP().e.a
v=v==null?null:v.r
v=v==null?null:v.a
u=C.fh(J.t(this.a.c,"id"),"")
return v===u}catch(t){x=B.a2(t)
w=B.ak(t)
return!1}},
ga_A(){var x=C.Hs(this.gSc().h(0,"banido_ate"))
return x!=null&&x.hQ(new B.aF(Date.now(),0,!1))},
C7(d){return this.bpG(d)},
bpG(a0){var x=0,w=B.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$C7=B.i(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:g=r.gSc()
f=C.b6a(g)
e=C.fh(g.h(0,"email"),"sem e-mail")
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
return B.b(B.md(null,null,!0,null,new C.dbS(l,k,a0),j,null,!0,y.y),$async$C7)
case 3:if(a2!==!0||r.c==null){x=1
break}r.l(new C.dbT(r))
u=5
x=8
return B.b(C.Vf("admin_gerenciar_usuario_estudos",B.a7(["p_user_id",C.fh(J.t(r.a.c,"id"),""),"p_acao",a0],y.N,y.z)),$async$C7)
case 8:i=a2
q=i
if(r.c==null){s=[1]
x=6
break}l=J.t(q,"mensagem")
p=null
switch(a0){case"ban":p="Conta banida."
break
case"unban":p="Conta desbanida."
break
default:p="Conta exclu\xedda."
break}o=C.fh(l,p)
r.c.a0(y.q).f.aQ(B.cZ(null,null,null,null,null,A.u,null,B.d(o,null,null,null,null,null,null,null,null,null),null,A.ab,null,null,null,null,null,null,null,null,null,null))
x=a0==="delete"?9:11
break
case 9:p=r.c
p.toString
B.ag(p,!1).aK(!0)
x=10
break
case 11:x=12
return B.b(r.hs(),$async$C7)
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
break}p.a0(y.q).f.aQ(B.cZ(null,null,null,null,null,A.u,null,B.d("N\xe3o foi poss\xedvel concluir. "+C.dTC(n),null,null,null,null,null,null,null,null,null),null,A.ab,null,null,null,null,null,null,null,null,null,null))
s.push(7)
x=6
break
case 4:s=[2]
case 6:u=2
if(r.c!=null)r.l(new C.dbU(r))
x=s.pop()
break
case 7:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$C7,w)},
A(d){var x=null,w=y.p
return B.bB(x,A.L,B.ck(!1,B.x(B.a([C.esD(d,B.a([B.bd(x,x,x,x,D.ET,x,x,new C.dc4(this),x,x,x,"Atualizar dossi\xea",x)],w),"Cadastro, presen\xe7a e m\xe9tricas","Usu\xe1rio"),B.a1(this.af2(),1)],w),A.i,x,A.d,A.e,0,A.j),A.W,!0),x,x,x)},
af2(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="ultimo_sinal_em",b2="areas_interesse",b3="interesses",b4="fontes_indisponiveis",b5="funcao_atual",b6="rota_atual",b7="N\xe3o informado",b8="criado_em",b9="categoria",c0="cliente_plano",c1="cliente_fim_em",c2="rotulo",c3="ultimo_em"
if(a9.f&&J.bA(a9.d))return A2.h8
if(a9.e!=null&&J.bA(a9.d)){x=a9.e
x.toString
return new C.TH(x,new C.dbV(a9),b0)}w=a9.gSc()
v=C.a4T(J.t(a9.d,"metricas"))
u=new B.aF(Date.now(),0,!1)
x=w.h(0,"online_agora")
t=J.fV(x)
s=t.u(x,!0)||t.u(x,1)||B.n(x).toLowerCase()==="true"||C.e3l(w.h(0,b1),u)
r=C.fh(w.h(0,"celular"),C.fh(w.h(0,"whatsapp"),""))
x=y.j
q=x.b(w.h(0,b2))?J.bI(x.a(w.h(0,b2)),new C.dbW(),y.N).bI(0,new C.dbX()).a5(0,", "):C.fh(w.h(0,b2),"")
p=x.b(w.h(0,b3))?J.bI(x.a(w.h(0,b3)),new C.dbY(),y.N).bI(0,new C.dbZ()).a5(0,", "):C.fh(w.h(0,b3),"")
o=C.a4S(J.t(a9.d,"funcoes"))
n=C.a4S(J.t(a9.d,"eventos"))
m=C.a4T(J.t(a9.d,"assinatura"))
if(x.b(J.t(a9.d,b4))){x=J.bI(x.a(J.t(a9.d,b4)),new C.dc_(),y.N).bI(0,new C.dc0())
l=B.I(x,x.$ti.i("N.E"))}else l=A.t
x=B.r(18)
t=B.ai(A.a0,1)
k=y.p
j=B.a([new C.a1X(w,34,b0)],k)
if(s)j.push(D.SB)
i=B.a([B.d(C.b6a(w),b0,b0,b0,b0,b0,H.awF,b0,b0,b0)],k)
if(a9.gaDo())i.push(D.aBx)
h=w.h(0,"premium")
g=J.fV(h)
if(g.u(h,!0)||g.u(h,1)||B.n(h).toLowerCase()==="true")i.push(D.Wq)
if(s)i.push(D.fwk)
if(a9.ga_A())i.push(D.aBy)
i=B.cG(A.aG,i,A.fk,b0,5,6)
h=B.d(C.fh(w.h(0,"email"),"Sem e-mail"),b0,b0,b0,b0,b0,R.hM,b0,b0,b0)
x=B.w(b0,B.cG(A.aG,B.a([new B.aL(A.Q,b0,A.X,A.u,j,b0),new B.b7(D.aJC,B.x(B.a([i,I.h_,h,I.h_,B.d(s?"Agora em "+C.fh(w.h(0,b5),C.e4M(C.fh(w.h(0,b6),""))):"\xdaltimo sinal "+C.edv(w.h(0,b1),u),b0,b0,b0,b0,b0,A.hL,b0,b0,b0)],k),A.n,b0,A.d,A.e,0,A.j),b0)],k),A.fk,b0,14,16),A.h,b0,b0,new B.u(A.x,b0,t,x,b0,b0,A.l),b0,b0,b0,b0,A.e5,b0,b0,1/0)
t=J.Q(v)
j=a9.bxz(B.a([new B.aK("Tempo hoje",C.eep(C.iI(t.h(v,"segundos_hoje"))),A.nT),new B.aK("Entradas hoje",""+C.iI(t.h(v,"acessos_hoje")),P.EJ),new B.aK("Tempo em 30 dias",C.eep(C.iI(t.h(v,"segundos_30d"))),A.iS),new B.aK("Dias ativos em 30 dias",""+C.iI(t.h(v,"dias_ativos_30d")),K.EC),new B.aK("Quest\xf5es respondidas",""+C.iI(t.h(v,"questoes_respondidas")),A.nS),new B.aK("Acertos em quest\xf5es",""+C.iI(t.h(v,"questoes_acertos")),A.d5),new B.aK("Flashcards revisados",""+C.iI(t.h(v,"flashcards_revisados")),A.mu),new B.aK("Sess\xf5es de estudo",""+C.iI(t.h(v,"sessoes_estudo")),A.co),new B.aK("Favoritos",""+C.iI(t.h(v,"favoritos")),A.ck),new B.aK("Grifos",""+C.iI(t.h(v,"grifos")),A.nQ),new B.aK("Anota\xe7\xf5es",""+C.iI(t.h(v,"anotacoes")),A.pk),new B.aK("Mapas favoritos",""+C.iI(t.h(v,"mapas_favoritos")),A.hY)],y.c))
i=a9.ir("E-mail",w.h(0,"email"))
h=a9.ir("Celular ou WhatsApp",r.length===0?b7:r)
g=a9.ir("Origem da conta",C.b6e(w.h(0,"provider")))
f=a9.ir("Cadastro",C.Dg(w.h(0,b8)))
e=a9.ir("\xdaltimo login",C.Dg(w.h(0,"ultimo_acesso_em")))
d=a9.ir("Momento escolhido",C.fh(w.h(0,"persona_label"),C.fh(w.h(0,b9),b7)))
a0=a9.ir("Categoria",C.fh(w.h(0,b9),b7))
a1=a9.ir("G\xeanero informado",C.fh(w.h(0,"genero"),b7))
a2=a9.ir("Faixa et\xe1ria",C.fh(w.h(0,"faixa_etaria"),b7))
a3=a9.ir("Dor principal",C.fh(w.h(0,"dor_label"),b7))
a4=a9.ir("\xc1reas de interesse",q.length===0?b7:q)
i=a9.a5c("Cadastro e triagem",B.a([i,h,g,f,e,d,a0,a1,a2,a3,a4,a9.ir("Interesses",p.length===0?b7:p),a9.ir("Triagem respondida em",C.Dg(w.h(0,"triagem_em")))],k))
h=a9.ir("Fun\xe7\xe3o atual",C.fh(w.h(0,b5),C.e4M(C.fh(w.h(0,b6),""))))
g=a9.ir("Primeiro acesso hoje",C.Dg(t.h(v,"primeiro_acesso_hoje")))
t=a9.ir("\xdaltimo acesso hoje",C.Dg(t.h(v,"ultimo_acesso_hoje")))
f=w.h(0,"premium")
e=J.fV(f)
d=a9.ir("Plano",e.u(f,!0)||e.u(f,1)||B.n(f).toLowerCase()==="true"||C.fh(w.h(0,c0),"").length!==0?C.fh(w.h(0,c0),C.fh(w.h(0,"plano"),"Premium")):"Gratuito")
a0=J.Q(m)
a1=a9.ir("Situa\xe7\xe3o do plano",C.fh(w.h(0,"cliente_status"),C.fh(a0.h(m,"status"),C.fh(w.h(0,"plano_status"),"Sem assinatura"))))
a2=w.h(0,"cliente_inicio_em")
f=a2==null?a0.h(m,"inicio_em"):a2
f=a9.ir("In\xedcio do plano",C.Dg(f==null?w.h(0,"plano_inicio_em"):f))
if(A.b.k(C.fh(w.h(0,c0),"").toLowerCase(),"vital"))e="Sem renova\xe7\xe3o, vital\xedcio"
else{e=w.h(0,"cliente_renovacao_em")
if(e==null)e=w.h(0,c1)
e=C.Dg(e==null?a0.h(m,"fim_em"):e)}e=a9.ir("Renova\xe7\xe3o",e)
a2=w.h(0,c1)
t=B.a([h,g,t,d,a1,f,e,a9.ir("Fim do per\xedodo",C.Dg(a2==null?a0.h(m,"fim_em"):a2)),a9.ir("Origem do plano",C.fh(w.h(0,"cliente_origem"),C.fh(a0.h(m,"origem"),b7)))],k)
if(o.length!==0)t.push(a9.ir("Fun\xe7\xe3o mais acessada",C.fh(J.t(A.c.gM(o),c2),"Fun\xe7\xe3o")+", "+C.iI(J.t(A.c.gM(o),"acessos"))+" acessos"))
x=B.a([x,A.J,j,A.J,i,A.J,a9.a5c("Presen\xe7a e plano",t)],k)
if(o.length!==0){t=B.a([],k)
for(j=o.length,a5=0;a5<o.length;o.length===j||(0,B.L)(o),++a5){a6=o[a5]
i=J.Q(a6)
h=i.h(a6,c2)
a7=A.b.p(B.n(h==null?"":h))
h=a7.length===0||a7==="null"?"Fun\xe7\xe3o":a7
g=C.iI(i.h(a6,"acessos"))
i=C.Hs(i.h(a6,c3))==null?"":", \xfaltimo "+C.Dg(i.h(a6,c3))
t.push(a9.ir(h,""+g+" acessos"+i))}A.c.v(x,B.a([A.J,a9.a5c("Fun\xe7\xf5es mais usadas",t)],k))}if(n.length!==0){t=B.a([],k)
for(j=n.length,i=y.s,h=y.U,a5=0;a5<n.length;n.length===j||(0,B.L)(n),++a5){a8=n[a5]
g=J.Q(a8)
f=g.h(a8,c2)
a7=A.b.p(B.n(f==null?"":f))
f=a7.length===0||a7==="null"?"Atividade":a7
e=C.Dg(g.h(a8,b8))
g=g.h(a8,"detalhe")
a7=A.b.p(B.n(g==null?"":g))
t.push(a9.ir(f,new B.X(B.a([e,a7.length===0||a7==="null"?"":a7],i),new C.dc1(),h).a5(0," \xb7 ")))}A.c.v(x,B.a([A.J,a9.a5c("Atividade recente",t)],k))}if(l.length!==0){t=B.r(16)
j=B.ai(A.aq.j(0.55),1)
A.c.v(x,B.a([A.J,B.w(b0,B.d("Fontes ainda n\xe3o ativadas no servidor: "+A.c.a5(l,", ")+". Elas n\xe3o foram contadas como zero.",b0,b0,b0,b0,b0,D.Ve,b0,b0,b0),A.h,b0,b0,new B.u(A.x,b0,j,t,b0,b0,A.l),b0,b0,b0,b0,A.b9,b0,b0,1/0)],k))}x.push(A.aK)
x.push(a9.bfo())
return B.by(!0,b0,B.a([B.aO(new B.b7(A7.XC,B.x(x,A.n,b0,A.d,A.e,0,A.j),b0),b0,b0,b0)],k),b0,b0,S.fR,b0,b0,A.C,!1)},
bxz(d){return B.db(new C.dc2(d))},
a5c(d,e){var x=null,w=B.r(16),v=B.ai(A.a0,1),u=B.a([B.d(d,x,x,x,x,x,E.tm,x,x,x),A.M],y.p)
A.c.v(u,e)
return B.w(x,B.x(u,A.n,x,A.d,A.e,0,A.j),A.h,x,x,new B.u(A.x,x,v,w,x,x,A.l),x,x,x,x,A.af,x,x,1/0)},
ir(d,e){return new B.B(Y.Na,B.db(new C.dc3(d,C.fh(e,"N\xe3o informado"))),null)},
bfo(){var x,w=this,v=null,u=w.gaDo()||w.gbt6(),t=B.r(16),s=B.ai(A.o.j(0.5),1),r=B.d(u?"Conta de administrador ou a sua pr\xf3pria conta n\xe3o pode ser banida nem exclu\xedda por aqui.":"Banir impede entrar com este e-mail e pode ser desfeito. Excluir \xe9 definitivo.",v,v,v,v,v,D.e5c,v,v,v),q=!u,p=!q||w.r?v:new C.dbL(w),o=B.an(w.ga_A()?D.brX:H.a3e,v,v,v,v,v)
p=B.fw(o,D.fle,B.d(w.ga_A()?"Desbanir conta":"Banir conta",v,v,v,v,v,v,v,v,v),p,v)
o=B.c7(A.o,v,v,v,v,v,v,v,v,v,v,v,v,v)
q=!q||w.r?v:new C.dbM(w)
x=y.p
return B.w(v,B.x(B.a([D.end,A.ai,r,A.a8,B.cG(A.aG,B.a([p,G.di(w.r?A4.TR:A8.EZ,D.fgI,D.equ,q,o)],x),A.aW,v,10,10)],x),A.n,v,A.d,A.e,0,A.j),A.h,v,v,new B.u(A.x,v,s,t,v,v,A.l),v,v,v,v,A.af,v,v,1/0)}}
C.att.prototype={
m(){var x=this,w=x.aD$
if(w!=null)w.U(0,x.gd3())
x.aD$=null
x.a_()},
aT(){this.bb()
this.c1()
this.d4()}}
var z=a.updateTypes(["ii(A)","S<c,@>(T?)"])
C.e4N.prototype={
$1(d){return d.length===0?d:d[0].toUpperCase()+A.b.az(d,1)},
$S:6}
C.dTp.prototype={
$2(d,e){return new B.b2(B.n(d),e,y.I)},
$S:280}
C.c4y.prototype={
$2(d,e){},
$S:79}
C.dPW.prototype={
$0(){return W.oR(this.a,null)},
$S:0}
C.dbN.prototype={
$0(){var x=this.a
x.f=!0
x.e=null},
$S:0}
C.dbO.prototype={
$0(){var x=this.a
x.d=this.b
x.f=!1},
$S:0}
C.dbP.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
C.dbS.prototype={
$1(d){var x=null,w=B.d(this.a,x,x,x,x,x,x,x,x,x),v=B.d(this.b,x,x,x,x,x,x,x,x,x),u=B.dC(A0.on,x,x,x,new C.dbQ(d),x,x),t=this.c,s=B.c7(t==="unban"?A.an:A.o,x,x,x,x,x,x,x,x,x,x,x,x,x)
switch(t){case"ban":t="Banir conta"
break
case"unban":t="Desbanir conta"
break
default:t="Excluir definitivamente"
break}return T.o9(B.a([u,B.cF(B.d(t,x,x,x,x,x,x,x,x,x),x,new C.dbR(d),s)],y.p),x,v,x,x,w)},
$S:z+0}
C.dbQ.prototype={
$0(){B.ag(this.a,!1).aK(!1)
return null},
$S:0}
C.dbR.prototype={
$0(){B.ag(this.a,!1).aK(!0)
return null},
$S:0}
C.dbT.prototype={
$0(){return this.a.r=!0},
$S:0}
C.dbU.prototype={
$0(){return this.a.r=!1},
$S:0}
C.dc4.prototype={
$0(){this.a.hs()
return null},
$S:0}
C.dbV.prototype={
$0(){this.a.hs()
return null},
$S:0}
C.dbW.prototype={
$1(d){return A.b.p(B.n(d))},
$S:26}
C.dbX.prototype={
$1(d){return d.length!==0},
$S:1}
C.dbY.prototype={
$1(d){return A.b.p(B.n(d))},
$S:26}
C.dbZ.prototype={
$1(d){return d.length!==0},
$S:1}
C.dc_.prototype={
$1(d){return A.b.p(B.n(d))},
$S:26}
C.dc0.prototype={
$1(d){return d.length!==0},
$S:1}
C.dc1.prototype={
$1(d){return d.length!==0},
$S:1}
C.dc2.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o=e.b
if(o>=760)x=4
else x=o>=480?3:2
w=(o-(x-1)*10)/x
o=y.p
v=B.a([],o)
for(u=this.a,t=0;t<12;++t){s=u[t]
r=new B.ao(16,16)
q=new B.av(A.a0,1,A.B,-1)
v.push(new B.aa(w,p,B.w(p,B.x(B.a([B.an(s.c,A.bV,p,p,p,21),A1.f6,B.d(s.b,p,2,p,p,p,N.J6,p,p,p),A.cu,B.d(s.a,p,2,p,p,p,D.e82,p,p,p)],o),A.n,p,A.d,A.e,0,A.j),A.h,p,V.XF,new B.u(A.x,p,new B.bs(q,q,q,q),new B.aC(r,r,r,r),p,p,A.l),p,p,p,p,A.uB,p,p,p),p))}return B.cG(A.aG,v,A.aW,p,10,10)},
$S:108}
C.dc3.prototype={
$2(d,e){var x=this,w=null
if(e.b<520)return B.x(B.a([B.d(x.a,w,w,w,w,w,L.to,w,w,w),A.cu,F.jL(x.b,w,w,D.axO,w)],y.p),A.n,w,A.d,A.e,0,A.j)
return B.G(B.a([new B.aa(210,w,B.d(x.a,w,w,w,w,w,U.axS,w,w,w),w),B.a1(F.jL(x.b,w,w,D.axO,w),1)],y.p),A.n,w,A.d,A.e,0,w)},
$S:134}
C.dbL.prototype={
$0(){var x=this.a
x.C7(x.ga_A()?"unban":"ban")
return null},
$S:0}
C.dbM.prototype={
$0(){this.a.C7("delete")
return null},
$S:0};(function aliases(){var x=C.att.prototype
x.baz=x.m})();(function installTearOffs(){var x=a._static_1
x(C,"f3A","a4T",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(B.bD,[C.e4N,C.dbS,C.dbW,C.dbX,C.dbY,C.dbZ,C.dc_,C.dc0,C.dc1])
w(B.cn,[C.dTp,C.c4y,C.dc2,C.dc3])
w(B.R,[C.an2,C.vu])
w(B.Z,[C.att,C.b1e])
v(C.aWR,C.att)
w(B.U,[C.a1X,C.Hh,C.TH])
w(B.c3,[C.dPW,C.dbN,C.dbO,C.dbP,C.dbQ,C.dbR,C.dbT,C.dbU,C.dc4,C.dbV,C.dbL,C.dbM])
x(C.att,B.eB)})()
B.bm(b.typeUniverse,JSON.parse('{"an2":{"R":[],"h":[]},"vu":{"R":[],"h":[]},"aWR":{"Z":["an2"]},"a1X":{"U":[],"h":[]},"Hh":{"U":[],"h":[]},"TH":{"U":[],"h":[]},"b1e":{"Z":["vu"]}}'))
var y=(function rtii(){var x=B.D
return{k:x("aF"),c:x("o<+(c,c,ah)>"),s:x("o<c>"),p:x("o<h>"),j:x("K<@>"),I:x("b2<c,@>"),P:x("S<c,@>"),f:x("S<@,@>"),e:x("ab<c,c>"),w:x("de"),N:x("c"),t:x("aN<O>"),O:x("z<c>"),U:x("X<c>"),q:x("fE"),y:x("C"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aJC=new B.aE(220,1/0,0,1/0)
D.brX=new B.ah(61846,"MaterialIcons",!1)
D.ET=new B.a9(A_.hd,null,A.a3,null,null,null)
D.bxp=new B.a9(A.mp,42,A.bV,null,null,null)
D.a7I=x(["avatar_url","foto_url","photo_url","picture","avatar"],y.s)
D.aBl=new C.an2(null)
D.SB=new B.dA(null,null,0,0,null,null,D.aBl,null)
D.e5c=new B.v(!0,A.a3,null,null,null,null,null,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e82=new B.v(!0,A.a3,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axO=new B.v(!0,A.a5,null,null,null,null,null,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Ve=new B.v(!0,A.a5,null,null,null,null,null,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.end=new B.H("Gerenciar conta",null,E.tm,null,null,null,null,null,null,null,null)
D.equ=new B.H("Excluir conta",null,null,null,null,null,null,null,null,null,null)
D.fgI=new B.z("admin-usuario-excluir",y.O)
D.fle=new B.z("admin-usuario-banir",y.O)
D.fwk=new C.Hh("ONLINE AGORA",A.bw,null)
D.Wq=new C.Hh("PREMIUM",A.aq,null)
D.aBx=new C.Hh("ADMIN",A.o,null)
D.aBy=new C.Hh("BANIDO",A.cx,null)})()};
(a=>{a["dEswIpg7RZnqwK9XYglLYcSq/XM="]=a.current})($__dart_deferred_initializers__);