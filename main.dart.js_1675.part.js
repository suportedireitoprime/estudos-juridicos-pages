((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,K,L,M,N,O,P,Q,E,F,R,S,T,G,C={
e0W(d,e){var x,w=C.Ho(d)
if(w==null)return!1
x=e.cL(w).a
return x>=-6e7&&x<=3e8},
e2k(d){var x,w,v=A.b.p(d).toLowerCase()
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
w=A.c.gN(B.a5(v,x,"").split("/"))
if(w.length===0)return"In\xedcio"
return new B.ab(B.a(B.a5(w,"-"," ").split(" "),y.s),new C.e2l(),y.e).a5(0," ")},
ebW(d){var x,w,v,u,t=Math.max(0,A.m.a6(d))
if(t<60)return B.n(t)+" s"
x=A.m.ag(t,60)
if(x<60)return""+x+" min"
w=A.m.ag(x,60)
v=A.m.a3(x,60)
u=""+w
return v===0?u+"h":u+"h "+v+"min"},
a4H(d){if(y.P.b(d))return d
if(y.f.b(d))return J.mG(d,new C.dRi(),y.N,y.z)
return B.K(y.N,y.z)},
a4G(d){var x
if(!y.j.b(d))return A5.bd
x=J.bI(d,C.f0j(),y.P)
x=B.I(x,x.$ti.i("au.E"))
x.$flags=1
return x},
iF(d){var x
if(typeof d=="number")return A.k.a6(d)
x=B.b8(B.n(d==null?"":d),null)
return x==null?0:x},
fg(d,e){var x=A.b.p(B.n(d==null?"":d))
return x.length===0||x==="null"?e:x},
Ho(d){var x
if(y.k.b(d))return d.hT()
x=B.ei(B.n(d==null?"":d))
return x==null?null:x.hT()},
D9(d){var x=C.Ho(d)
if(x==null)return"Sem registro"
return A.b.aO(A.m.q(x.geE()),2,"0")+"/"+A.b.aO(A.m.q(x.gej()),2,"0")+"/"+x.ge9()+" \xe0s "+A.b.aO(A.m.q(x.gW3()),2,"0")+":"+A.b.aO(A.m.q(x.gWB()),2,"0")},
eaY(d,e){var x,w,v=C.Ho(d)
if(v==null)return"sem sinal"
x=e.cL(v).a
if(A.m.ag(x,1e6)<45)return"agora"
w=A.m.ag(x,6e7)
if(w<60)return"h\xe1 "+w+" min"
w=A.m.ag(x,36e8)
if(w<24)return"h\xe1 "+w+"h"
return"h\xe1 "+A.m.ag(x,864e8)+" d"},
b5C(d){var x,w=J.R(d),v=C.fg(w.h(d,"nome"),"")
if(v.length!==0)return v
x=C.fg(w.h(d,"email"),"")
return A.b.k(x,"@")?A.c.gN(x.split("@")):"Sem nome"},
eY_(d){var x=A.b.dv(A.b.p(d),B.V("\\s+",!0,!1,!1,!1))
if(x.length===0||A.c.gN(x).length===0)return"?"
if(x.length===1)return A.c.gN(x)[0].toUpperCase()
return(A.c.gN(x)[0]+A.c.gam(x)[0]).toUpperCase()},
b5H(d){var x
switch(C.fg(d,"").toLowerCase()){case"google":x="Google"
break
case"apple":x="Apple iOS"
break
case"phone":x="Celular"
break
default:x="E-mail"
break}return x},
dRu(d){var x=B.n(d)
if(A.b.k(x,"PGRST202")||A.b.k(x,"404")||A.b.k(x,"Could not find the function"))return"A tabela de presen\xe7a e as fun\xe7\xf5es do Cadastro ainda n\xe3o foram ativadas no servidor. A migration 024 precisa rodar no banco do Estudos."
if(A.b.k(x,"admin_required")||A.b.k(x,"Acesso restrito"))return"Esta conta n\xe3o tem acesso de administrador no servidor."
if(A.b.k(x,"Failed host lookup")||A.b.k(x,"SocketException")||A.b.k(x,"TimeoutException"))return"Sem conex\xe3o com o servidor agora. Tente de novo em instantes."
return"N\xe3o foi poss\xedvel carregar os cadastros agora."},
V8(d,e){var x=0,w=B.m(y.P),v,u,t
var $async$V8=B.i(function(f,g){if(f===1)return B.j(g,w)
for(;;)switch(x){case 0:u=$.b4().b
u===$&&B.e()
t=C
x=3
return B.b(u.h9(d,e,y.z).aH(0,A.ds),$async$V8)
case 3:v=t.a4H(g)
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$V8,w)},
epQ(d,e,f,g){var x=null,w=y.p
w=B.a([new B.dV(new C.dNZ(d),"Voltar",x),A.V,B.a1(B.w(B.a([B.d(g,x,1,A.x,x,x,O.AI,x,x,x),B.d(f,x,1,A.x,x,x,A6.be,x,x,x)],w),A.n,x,A.aq,A.e,0,A.j),1)],w)
A.c.v(w,e)
return B.u(x,new B.aa(x,68,B.F(w,A.i,x,A.d,A.e,0,x),x),A.h,x,x,A4.lc,x,x,x,x,A.cg,x,x,x)},
e2l:function e2l(){},
dRi:function dRi(){},
amL:function amL(d){this.a=d},
aWo:function aWo(d,e){var _=this
_.d=$
_.cr$=d
_.aA$=e
_.c=_.a=null},
a1Q:function a1Q(d,e,f){this.c=d
this.d=e
this.a=f},
c3M:function c3M(){},
Hc:function Hc(d,e,f){this.c=d
this.d=e
this.a=f},
TD:function TD(d,e,f){this.c=d
this.d=e
this.a=f},
dNZ:function dNZ(d){this.a=d},
vi:function vi(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b0K:function b0K(d){var _=this
_.d=d
_.e=null
_.f=!0
_.r=!1
_.c=_.a=null},
daf:function daf(d){this.a=d},
dag:function dag(d,e){this.a=d
this.b=e},
dah:function dah(d,e){this.a=d
this.b=e},
dak:function dak(d,e,f){this.a=d
this.b=e
this.c=f},
dai:function dai(d){this.a=d},
daj:function daj(d){this.a=d},
dal:function dal(d){this.a=d},
dam:function dam(d){this.a=d},
dax:function dax(d){this.a=d},
dan:function dan(d){this.a=d},
dao:function dao(){},
dap:function dap(){},
daq:function daq(){},
dar:function dar(){},
das:function das(){},
dat:function dat(){},
dau:function dau(){},
dav:function dav(d){this.a=d},
daw:function daw(d,e){this.a=d
this.b=e},
dad:function dad(d){this.a=d},
dae:function dae(d){this.a=d},
atb:function atb(){}},D,H,U,V,W,X,Y,Z,A_,I,A0,A1,A2,A3,A4,A5,A6,A7,A8,A9
J=c[1]
B=c[0]
A=c[2]
K=c[1020]
L=c[749]
M=c[320]
N=c[816]
O=c[318]
P=c[695]
Q=c[370]
E=c[288]
F=c[339]
R=c[379]
S=c[292]
T=c[954]
G=c[312]
C=a.updateHolder(c[123],C)
D=c[317]
H=c[378]
U=c[303]
V=c[290]
W=c[935]
X=c[331]
Y=c[853]
Z=c[795]
A_=c[516]
I=c[349]
A0=c[599]
A1=c[335]
A2=c[460]
A3=c[649]
A4=c[329]
A5=c[313]
A6=c[327]
A7=c[350]
A8=c[1015]
A9=c[1111]
C.amL.prototype={
J(){return new C.aWo(null,null)}}
C.aWo.prototype={
a2(){var x,w=this
w.a7()
x=B.bJ(null,A2.dh,null,1,null,w)
w.d!==$&&B.bQ()
w.d=x},
ah(){this.b4()
this.axA()},
aI(d){this.aS(d)
this.axA()},
axA(){var x,w,v=this
v.a.toString
x=v.c
x.toString
x=B.ae(x,A.ak,y.w).w
if(x.ax){x=v.d
x===$&&B.e()
x.aR(0)
x.sB(0,1)}else{x=v.d
x===$&&B.e()
w=x.r
if(!(w!=null&&w.a!=null))x.uR(0,!0)}},
m(){var x=this.d
x===$&&B.e()
x.m()
this.b9Y()},
A(d){var x,w,v=null,u=B.ae(d,A.ak,y.w).w
this.a.toString
x=B.u(v,v,A.h,v,v,new B.r(A.bw,v,v,v,v,v,A.af),v,10,v,v,v,v,v,10)
if(u.ax)return x
u=y.t
w=this.d
w===$&&B.e()
return new B.dJ(new B.aZ(w,new B.aM(0.45,1,u),u.i("aZ<bq.T>")),!1,x,v)}}
C.a1Q.prototype={
A(d){var x,w,v,u,t,s,r=null,q=this.c,p=J.R(q),o=0
for(;;){if(!(o<5)){x=""
break}w=p.h(q,D.a7A[o])
v=A.b.p(B.n(w==null?"":w))
u=v.length===0||v==="null"?"":v
if(A.b.R(u,"http")){x=u
break}++o}t=C.b5C(q)
q=B.n(p.h(q,"id"))
p=this.d
w=x.length===0
s=w?r:new B.pb(x,1,r,A.cl)
w=w?r:new C.c3M()
return V.Iq(A.b4,B.d(C.eY_(t),r,r,r,r,r,B.ad(r,r,A.a5,r,r,r,r,r,r,r,r,p*0.72,r,r,A.q,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),s,new B.z("admin-cadastro-avatar-"+q,y.O),w,p)}}
C.Hc.prototype={
A(d){var x=null,w=this.d,v=w.j(0.16),u=B.q(999),t=B.ah(w.j(0.55),1)
return B.u(x,B.d(this.c,x,x,x,x,x,B.ad(x,x,w,x,x,x,x,x,x,x,x,10,x,x,A.T,x,x,!0,x,0.4,x,x,x,x,x,x),x,x,x),A.h,x,x,new B.r(v,x,t,u,x,x,A.l),x,x,x,x,A.NB,x,x,x)}}
C.TD.prototype={
A(d){var x=null,w=this.c
return B.aR(B.dn(B.w(B.a([D.bx8,A.a7,B.d(C.dRu(w),x,x,x,x,x,D.Va,A.I,x,x),A.Z,B.d(B.n(w),x,3,A.x,x,x,A7.hl,A.I,x,x),A.J,G.dd(X.iX,x,A.cN,this.d,x)],y.p),A.i,x,A.d,A.F,0,A.j),x,A.E,x,A.c5,x,x,!1,A.C),x,x,x)}}
C.vi.prototype={
J(){return new C.b0K(A.bN)}}
C.b0K.prototype={
gS9(){var x=B.ca(this.a.c,y.N,y.z)
x.v(0,C.a4H(J.v(this.d,"usuario")))
return x},
a2(){this.a7()
this.hs()},
hs(){var x=0,w=B.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$hs=B.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.c!=null)s.l(new C.daf(s))
u=4
x=7
return B.b(C.V8("admin_dossie_usuario_estudos",B.a6(["p_user_id",C.fg(J.v(s.a.c,"id"),"")],y.N,y.z)),$async$hs)
case 7:o=e
r=o
if(s.c==null){x=1
break}s.l(new C.dag(s,r))
u=2
x=6
break
case 4:u=3
m=t.pop()
q=B.a2(m)
p=B.ak(m)
if(s.c==null){x=1
break}s.l(new C.dah(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$hs,w)},
gaCT(){var x=this.gS9().h(0,"admin"),w=J.fU(x)
return w.u(x,!0)||w.u(x,1)||B.n(x).toLowerCase()==="true"||B.u6(C.fg(this.gS9().h(0,"email"),""))},
gbso(){var x,w,v,u,t
try{v=$.b4().b
v===$&&B.e()
v=v.gaP().e.a
v=v==null?null:v.r
v=v==null?null:v.a
u=C.fg(J.v(this.a.c,"id"),"")
return v===u}catch(t){x=B.a2(t)
w=B.ak(t)
return!1}},
ga_u(){var x=C.Ho(this.gS9().h(0,"banido_ate"))
return x!=null&&x.hR(new B.aL(Date.now(),0,!1))},
C6(d){return this.boY(d)},
boY(a0){var x=0,w=B.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$C6=B.i(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:g=r.gS9()
f=C.b5C(g)
e=C.fg(g.h(0,"email"),"sem e-mail")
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
return B.b(B.li(null,null,!0,null,new C.dak(l,k,a0),j,null,!0,y.y),$async$C6)
case 3:if(a2!==!0||r.c==null){x=1
break}r.l(new C.dal(r))
u=5
x=8
return B.b(C.V8("admin_gerenciar_usuario_estudos",B.a6(["p_user_id",C.fg(J.v(r.a.c,"id"),""),"p_acao",a0],y.N,y.z)),$async$C6)
case 8:i=a2
q=i
if(r.c==null){s=[1]
x=6
break}l=J.v(q,"mensagem")
p=null
switch(a0){case"ban":p="Conta banida."
break
case"unban":p="Conta desbanida."
break
default:p="Conta exclu\xedda."
break}o=C.fg(l,p)
r.c.a0(y.q).f.aQ(B.cX(null,null,null,null,null,A.u,null,B.d(o,null,null,null,null,null,null,null,null,null),null,A.ab,null,null,null,null,null,null,null,null,null,null))
x=a0==="delete"?9:11
break
case 9:p=r.c
p.toString
B.af(p,!1).aK(!0)
x=10
break
case 11:x=12
return B.b(r.hs(),$async$C6)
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
break}p.a0(y.q).f.aQ(B.cX(null,null,null,null,null,A.u,null,B.d("N\xe3o foi poss\xedvel concluir. "+C.dRu(n),null,null,null,null,null,null,null,null,null),null,A.ab,null,null,null,null,null,null,null,null,null,null))
s.push(7)
x=6
break
case 4:s=[2]
case 6:u=2
if(r.c!=null)r.l(new C.dam(r))
x=s.pop()
break
case 7:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$C6,w)},
A(d){var x=null,w=y.p
return B.bC(x,A.M,B.cp(!1,B.w(B.a([C.epQ(d,B.a([B.bd(x,x,x,x,D.EL,x,x,new C.dax(this),x,x,x,"Atualizar dossi\xea",x)],w),"Cadastro, presen\xe7a e m\xe9tricas","Usu\xe1rio"),B.a1(this.aeS(),1)],w),A.i,x,A.d,A.e,0,A.j),A.W,!0),x,x,x)},
aeS(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="ultimo_sinal_em",b2="areas_interesse",b3="interesses",b4="fontes_indisponiveis",b5="funcao_atual",b6="rota_atual",b7="N\xe3o informado",b8="criado_em",b9="categoria",c0="cliente_plano",c1="cliente_fim_em",c2="rotulo",c3="ultimo_em"
if(a9.f&&J.bE(a9.d))return A1.fN
if(a9.e!=null&&J.bE(a9.d)){x=a9.e
x.toString
return new C.TD(x,new C.dan(a9),b0)}w=a9.gS9()
v=C.a4H(J.v(a9.d,"metricas"))
u=new B.aL(Date.now(),0,!1)
x=w.h(0,"online_agora")
t=J.fU(x)
s=t.u(x,!0)||t.u(x,1)||B.n(x).toLowerCase()==="true"||C.e0W(w.h(0,b1),u)
r=C.fg(w.h(0,"celular"),C.fg(w.h(0,"whatsapp"),""))
x=y.j
q=x.b(w.h(0,b2))?J.bI(x.a(w.h(0,b2)),new C.dao(),y.N).bI(0,new C.dap()).a5(0,", "):C.fg(w.h(0,b2),"")
p=x.b(w.h(0,b3))?J.bI(x.a(w.h(0,b3)),new C.daq(),y.N).bI(0,new C.dar()).a5(0,", "):C.fg(w.h(0,b3),"")
o=C.a4G(J.v(a9.d,"funcoes"))
n=C.a4G(J.v(a9.d,"eventos"))
m=C.a4H(J.v(a9.d,"assinatura"))
if(x.b(J.v(a9.d,b4))){x=J.bI(x.a(J.v(a9.d,b4)),new C.das(),y.N).bI(0,new C.dat())
l=B.I(x,x.$ti.i("L.E"))}else l=A.t
x=B.q(18)
t=B.ah(A.a0,1)
k=y.p
j=B.a([new C.a1Q(w,34,b0)],k)
if(s)j.push(D.Su)
i=B.a([B.d(C.b5C(w),b0,b0,b0,b0,b0,H.awo,b0,b0,b0)],k)
if(a9.gaCT())i.push(D.aBg)
h=w.h(0,"premium")
g=J.fU(h)
if(g.u(h,!0)||g.u(h,1)||B.n(h).toLowerCase()==="true")i.push(D.Wm)
if(s)i.push(D.fus)
if(a9.ga_u())i.push(D.aBh)
i=B.cE(A.aG,i,A.fn,b0,5,6)
h=B.d(C.fg(w.h(0,"email"),"Sem e-mail"),b0,b0,b0,b0,b0,R.hM,b0,b0,b0)
x=B.u(b0,B.cE(A.aG,B.a([new B.aK(A.Q,b0,A.X,A.u,j,b0),new B.b6(D.aJl,B.w(B.a([i,I.fk,h,I.fk,B.d(s?"Agora em "+C.fg(w.h(0,b5),C.e2k(C.fg(w.h(0,b6),""))):"\xdaltimo sinal "+C.eaY(w.h(0,b1),u),b0,b0,b0,b0,b0,A.hL,b0,b0,b0)],k),A.n,b0,A.d,A.e,0,A.j),b0)],k),A.fn,b0,14,16),A.h,b0,b0,new B.r(A.y,b0,t,x,b0,b0,A.l),b0,b0,b0,b0,A.ee,b0,b0,1/0)
t=J.R(v)
j=a9.bwH(B.a([new B.aJ("Tempo hoje",C.ebW(C.iF(t.h(v,"segundos_hoje"))),A.nR),new B.aJ("Entradas hoje",""+C.iF(t.h(v,"acessos_hoje")),P.Ez),new B.aJ("Tempo em 30 dias",C.ebW(C.iF(t.h(v,"segundos_30d"))),A.iW),new B.aJ("Dias ativos em 30 dias",""+C.iF(t.h(v,"dias_ativos_30d")),L.Et),new B.aJ("Quest\xf5es respondidas",""+C.iF(t.h(v,"questoes_respondidas")),A.nQ),new B.aJ("Acertos em quest\xf5es",""+C.iF(t.h(v,"questoes_acertos")),A.d1),new B.aJ("Flashcards revisados",""+C.iF(t.h(v,"flashcards_revisados")),A.mt),new B.aJ("Sess\xf5es de estudo",""+C.iF(t.h(v,"sessoes_estudo")),A.co),new B.aJ("Favoritos",""+C.iF(t.h(v,"favoritos")),A.cj),new B.aJ("Grifos",""+C.iF(t.h(v,"grifos")),A.nO),new B.aJ("Anota\xe7\xf5es",""+C.iF(t.h(v,"anotacoes")),A.pk),new B.aJ("Mapas favoritos",""+C.iF(t.h(v,"mapas_favoritos")),A0.im)],y.c))
i=a9.ip("E-mail",w.h(0,"email"))
h=a9.ip("Celular ou WhatsApp",r.length===0?b7:r)
g=a9.ip("Origem da conta",C.b5H(w.h(0,"provider")))
f=a9.ip("Cadastro",C.D9(w.h(0,b8)))
e=a9.ip("\xdaltimo login",C.D9(w.h(0,"ultimo_acesso_em")))
d=a9.ip("Momento escolhido",C.fg(w.h(0,"persona_label"),C.fg(w.h(0,b9),b7)))
a0=a9.ip("Categoria",C.fg(w.h(0,b9),b7))
a1=a9.ip("G\xeanero informado",C.fg(w.h(0,"genero"),b7))
a2=a9.ip("Faixa et\xe1ria",C.fg(w.h(0,"faixa_etaria"),b7))
a3=a9.ip("Dor principal",C.fg(w.h(0,"dor_label"),b7))
a4=a9.ip("\xc1reas de interesse",q.length===0?b7:q)
i=a9.a52("Cadastro e triagem",B.a([i,h,g,f,e,d,a0,a1,a2,a3,a4,a9.ip("Interesses",p.length===0?b7:p),a9.ip("Triagem respondida em",C.D9(w.h(0,"triagem_em")))],k))
h=a9.ip("Fun\xe7\xe3o atual",C.fg(w.h(0,b5),C.e2k(C.fg(w.h(0,b6),""))))
g=a9.ip("Primeiro acesso hoje",C.D9(t.h(v,"primeiro_acesso_hoje")))
t=a9.ip("\xdaltimo acesso hoje",C.D9(t.h(v,"ultimo_acesso_hoje")))
f=w.h(0,"premium")
e=J.fU(f)
d=a9.ip("Plano",e.u(f,!0)||e.u(f,1)||B.n(f).toLowerCase()==="true"||C.fg(w.h(0,c0),"").length!==0?C.fg(w.h(0,c0),C.fg(w.h(0,"plano"),"Premium")):"Gratuito")
a0=J.R(m)
a1=a9.ip("Situa\xe7\xe3o do plano",C.fg(w.h(0,"cliente_status"),C.fg(a0.h(m,"status"),C.fg(w.h(0,"plano_status"),"Sem assinatura"))))
a2=w.h(0,"cliente_inicio_em")
f=a2==null?a0.h(m,"inicio_em"):a2
f=a9.ip("In\xedcio do plano",C.D9(f==null?w.h(0,"plano_inicio_em"):f))
if(A.b.k(C.fg(w.h(0,c0),"").toLowerCase(),"vital"))e="Sem renova\xe7\xe3o, vital\xedcio"
else{e=w.h(0,"cliente_renovacao_em")
if(e==null)e=w.h(0,c1)
e=C.D9(e==null?a0.h(m,"fim_em"):e)}e=a9.ip("Renova\xe7\xe3o",e)
a2=w.h(0,c1)
t=B.a([h,g,t,d,a1,f,e,a9.ip("Fim do per\xedodo",C.D9(a2==null?a0.h(m,"fim_em"):a2)),a9.ip("Origem do plano",C.fg(w.h(0,"cliente_origem"),C.fg(a0.h(m,"origem"),b7)))],k)
if(o.length!==0)t.push(a9.ip("Fun\xe7\xe3o mais acessada",C.fg(J.v(A.c.gN(o),c2),"Fun\xe7\xe3o")+", "+C.iF(J.v(A.c.gN(o),"acessos"))+" acessos"))
x=B.a([x,A.J,j,A.J,i,A.J,a9.a52("Presen\xe7a e plano",t)],k)
if(o.length!==0){t=B.a([],k)
for(j=o.length,a5=0;a5<o.length;o.length===j||(0,B.J)(o),++a5){a6=o[a5]
i=J.R(a6)
h=i.h(a6,c2)
a7=A.b.p(B.n(h==null?"":h))
h=a7.length===0||a7==="null"?"Fun\xe7\xe3o":a7
g=C.iF(i.h(a6,"acessos"))
i=C.Ho(i.h(a6,c3))==null?"":", \xfaltimo "+C.D9(i.h(a6,c3))
t.push(a9.ip(h,""+g+" acessos"+i))}A.c.v(x,B.a([A.J,a9.a52("Fun\xe7\xf5es mais usadas",t)],k))}if(n.length!==0){t=B.a([],k)
for(j=n.length,i=y.s,h=y.U,a5=0;a5<n.length;n.length===j||(0,B.J)(n),++a5){a8=n[a5]
g=J.R(a8)
f=g.h(a8,c2)
a7=A.b.p(B.n(f==null?"":f))
f=a7.length===0||a7==="null"?"Atividade":a7
e=C.D9(g.h(a8,b8))
g=g.h(a8,"detalhe")
a7=A.b.p(B.n(g==null?"":g))
t.push(a9.ip(f,new B.W(B.a([e,a7.length===0||a7==="null"?"":a7],i),new C.dau(),h).a5(0," \xb7 ")))}A.c.v(x,B.a([A.J,a9.a52("Atividade recente",t)],k))}if(l.length!==0){t=B.q(16)
j=B.ah(A.ar.j(0.55),1)
A.c.v(x,B.a([A.J,B.u(b0,B.d("Fontes ainda n\xe3o ativadas no servidor: "+A.c.a5(l,", ")+". Elas n\xe3o foram contadas como zero.",b0,b0,b0,b0,b0,D.Va,b0,b0,b0),A.h,b0,b0,new B.r(A.y,b0,j,t,b0,b0,A.l),b0,b0,b0,b0,A.b9,b0,b0,1/0)],k))}x.push(A.aR)
x.push(a9.beO())
return B.bv(!0,b0,B.a([B.aR(new B.b6(K.Xx,B.w(x,A.n,b0,A.d,A.e,0,A.j),b0),b0,b0,b0)],k),b0,b0,Q.hz,b0,b0,A.C,!1)},
bwH(d){return B.d8(new C.dav(d))},
a52(d,e){var x=null,w=B.q(16),v=B.ah(A.a0,1),u=B.a([B.d(d,x,x,x,x,x,F.tr,x,x,x),A.L],y.p)
A.c.v(u,e)
return B.u(x,B.w(u,A.n,x,A.d,A.e,0,A.j),A.h,x,x,new B.r(A.y,x,v,w,x,x,A.l),x,x,x,x,A.ad,x,x,1/0)},
ip(d,e){return new B.B(W.N2,B.d8(new C.daw(d,C.fg(e,"N\xe3o informado"))),null)},
beO(){var x,w=this,v=null,u=w.gaCT()||w.gbso(),t=B.q(16),s=B.ah(A.o.j(0.5),1),r=B.d(u?"Conta de administrador ou a sua pr\xf3pria conta n\xe3o pode ser banida nem exclu\xedda por aqui.":"Banir impede entrar com este e-mail e pode ser desfeito. Excluir \xe9 definitivo.",v,v,v,v,v,D.e3a,v,v,v),q=!u,p=!q||w.r?v:new C.dad(w),o=B.am(w.ga_u()?D.brD:H.a38,v,v,v,v,v)
p=B.fA(o,D.fji,B.d(w.ga_u()?"Desbanir conta":"Banir conta",v,v,v,v,v,v,v,v,v),p,v)
o=B.c_(A.o,v,v,v,v,v,v,v,v,v,v,v,v,v)
q=!q||w.r?v:new C.dae(w)
x=y.p
return B.u(v,B.w(B.a([D.el9,A.ai,r,A.a7,B.cE(A.aG,B.a([p,G.dd(w.r?A3.TL:A8.ER,D.feO,D.eoq,q,o)],x),A.aX,v,10,10)],x),A.n,v,A.d,A.e,0,A.j),A.h,v,v,new B.r(A.y,v,s,t,v,v,A.l),v,v,v,v,A.ad,v,v,1/0)}}
C.atb.prototype={
m(){var x=this,w=x.aA$
if(w!=null)w.T(0,x.gcU())
x.aA$=null
x.a_()},
aT(){this.ba()
this.c1()
this.cV()}}
var z=a.updateTypes(["ie(A)","U<c,@>(T?)"])
C.e2l.prototype={
$1(d){return d.length===0?d:d[0].toUpperCase()+A.b.aw(d,1)},
$S:6}
C.dRi.prototype={
$2(d,e){return new B.b1(B.n(d),e,y.I)},
$S:259}
C.c3M.prototype={
$2(d,e){},
$S:84}
C.dNZ.prototype={
$0(){return U.oJ(this.a,null)},
$S:0}
C.daf.prototype={
$0(){var x=this.a
x.f=!0
x.e=null},
$S:0}
C.dag.prototype={
$0(){var x=this.a
x.d=this.b
x.f=!1},
$S:0}
C.dah.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
C.dak.prototype={
$1(d){var x=null,w=B.d(this.a,x,x,x,x,x,x,x,x,x),v=B.d(this.b,x,x,x,x,x,x,x,x,x),u=B.dr(Z.oj,x,x,x,new C.dai(d),x,x),t=this.c,s=B.c_(t==="unban"?A.ao:A.o,x,x,x,x,x,x,x,x,x,x,x,x,x)
switch(t){case"ban":t="Banir conta"
break
case"unban":t="Desbanir conta"
break
default:t="Excluir definitivamente"
break}return S.mJ(B.a([u,B.cM(B.d(t,x,x,x,x,x,x,x,x,x),x,new C.daj(d),s)],y.p),x,v,x,x,w)},
$S:z+0}
C.dai.prototype={
$0(){B.af(this.a,!1).aK(!1)
return null},
$S:0}
C.daj.prototype={
$0(){B.af(this.a,!1).aK(!0)
return null},
$S:0}
C.dal.prototype={
$0(){return this.a.r=!0},
$S:0}
C.dam.prototype={
$0(){return this.a.r=!1},
$S:0}
C.dax.prototype={
$0(){this.a.hs()
return null},
$S:0}
C.dan.prototype={
$0(){this.a.hs()
return null},
$S:0}
C.dao.prototype={
$1(d){return A.b.p(B.n(d))},
$S:25}
C.dap.prototype={
$1(d){return d.length!==0},
$S:1}
C.daq.prototype={
$1(d){return A.b.p(B.n(d))},
$S:25}
C.dar.prototype={
$1(d){return d.length!==0},
$S:1}
C.das.prototype={
$1(d){return A.b.p(B.n(d))},
$S:25}
C.dat.prototype={
$1(d){return d.length!==0},
$S:1}
C.dau.prototype={
$1(d){return d.length!==0},
$S:1}
C.dav.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o=e.b
if(o>=760)x=4
else x=o>=480?3:2
w=(o-(x-1)*10)/x
o=y.p
v=B.a([],o)
for(u=this.a,t=0;t<12;++t){s=u[t]
r=new B.ao(16,16)
q=new B.at(A.a0,1,A.B,-1)
v.push(new B.aa(w,p,B.u(p,B.w(B.a([B.am(s.c,A.bV,p,p,p,21),A_.f9,B.d(s.b,p,2,p,p,p,N.IY,p,p,p),A.cu,B.d(s.a,p,2,p,p,p,D.e5Z,p,p,p)],o),A.n,p,A.d,A.e,0,A.j),A.h,p,T.XA,new B.r(A.y,p,new B.br(q,q,q,q),new B.aC(r,r,r,r),p,p,A.l),p,p,p,p,A.uD,p,p,p),p))}return B.cE(A.aG,v,A.aX,p,10,10)},
$S:103}
C.daw.prototype={
$2(d,e){var x=this,w=null
if(e.b<520)return B.w(B.a([B.d(x.a,w,w,w,w,w,M.q9,w,w,w),A.cu,E.jv(x.b,w,w,D.axy,w)],y.p),A.n,w,A.d,A.e,0,A.j)
return B.F(B.a([new B.aa(210,w,B.d(x.a,w,w,w,w,w,A9.axC,w,w,w),w),B.a1(E.jv(x.b,w,w,D.axy,w),1)],y.p),A.n,w,A.d,A.e,0,w)},
$S:136}
C.dad.prototype={
$0(){var x=this.a
x.C6(x.ga_u()?"unban":"ban")
return null},
$S:0}
C.dae.prototype={
$0(){this.a.C6("delete")
return null},
$S:0};(function aliases(){var x=C.atb.prototype
x.b9Y=x.m})();(function installTearOffs(){var x=a._static_1
x(C,"f0j","a4H",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(B.bA,[C.e2l,C.dak,C.dao,C.dap,C.daq,C.dar,C.das,C.dat,C.dau])
w(B.cn,[C.dRi,C.c3M,C.dav,C.daw])
w(B.Q,[C.amL,C.vi])
w(B.Z,[C.atb,C.b0K])
v(C.aWo,C.atb)
w(B.S,[C.a1Q,C.Hc,C.TD])
w(B.c7,[C.dNZ,C.daf,C.dag,C.dah,C.dai,C.daj,C.dal,C.dam,C.dax,C.dan,C.dad,C.dae])
x(C.atb,B.et)})()
B.bl(b.typeUniverse,JSON.parse('{"amL":{"Q":[],"h":[]},"vi":{"Q":[],"h":[]},"aWo":{"Z":["amL"]},"a1Q":{"S":[],"h":[]},"Hc":{"S":[],"h":[]},"TD":{"S":[],"h":[]},"b0K":{"Z":["vi"]}}'))
var y=(function rtii(){var x=B.G
return{k:x("aL"),c:x("o<+(c,c,ai)>"),s:x("o<c>"),p:x("o<h>"),j:x("N<@>"),I:x("b1<c,@>"),P:x("U<c,@>"),f:x("U<@,@>"),e:x("ab<c,c>"),w:x("dc"),N:x("c"),t:x("aM<O>"),O:x("z<c>"),U:x("W<c>"),q:x("fC"),y:x("C"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aJl=new B.aE(220,1/0,0,1/0)
D.brD=new B.ai(61846,"MaterialIcons",!1)
D.EL=new B.a7(Y.hd,null,A.a6,null,null,null)
D.bx8=new B.a7(A.mn,42,A.bV,null,null,null)
D.a7A=x(["avatar_url","foto_url","photo_url","picture","avatar"],y.s)
D.aB4=new C.amL(null)
D.Su=new B.dA(null,null,0,0,null,null,D.aB4,null)
D.e3a=new B.t(!0,A.a6,null,null,null,null,null,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5Z=new B.t(!0,A.a6,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axy=new B.t(!0,A.a5,null,null,null,null,null,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Va=new B.t(!0,A.a5,null,null,null,null,null,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.el9=new B.H("Gerenciar conta",null,F.tr,null,null,null,null,null,null,null,null)
D.eoq=new B.H("Excluir conta",null,null,null,null,null,null,null,null,null,null)
D.feO=new B.z("admin-usuario-excluir",y.O)
D.fji=new B.z("admin-usuario-banir",y.O)
D.fus=new C.Hc("ONLINE AGORA",A.bw,null)
D.Wm=new C.Hc("PREMIUM",A.ar,null)
D.aBg=new C.Hc("ADMIN",A.o,null)
D.aBh=new C.Hc("BANIDO",A.cx,null)})()};
(a=>{a["ruyaLIpuhWIPwu9H8jsu3J2He+8="]=a.current})($__dart_deferred_initializers__);