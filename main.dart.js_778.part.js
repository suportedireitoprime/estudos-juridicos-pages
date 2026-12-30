((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,M,N,O,P,Q,R,S,T,C={
f0J(d){var x,w,v,u
for(x=D.b68(),w=x.length,v=0;v<w;++v){u=x[v]
if(u.a===d)return u}return null},
eZQ(d){return A.a6(["id",d.a,"enunciado",d.b,"alternativas",d.c,"gabarito",d.d,"disciplina",d.e,"assunto",d.f,"tema",d.r,"nivel",d.w,"ano",d.x,"banca",d.y,"orgao",d.z,"prova",d.Q,"texto_associado",d.as,"imagem_url",d.at,"explicacao",d.ax,"incorrect_comment",d.ay,"segmento",d.db,"cargo",d.dx],y.N,y.z)},
dOM(d){var x=A.ei(D.hI(d)),w=x==null?null:x.hT()
if(w==null)return""
x=new C.dON()
return A.n(x.$1(A.dk(w)))+"/"+A.n(x.$1(A.cK(w)))+"/"+A.cO(w)+" \xe0s "+A.n(x.$1(A.jq(w)))+":"+A.n(x.$1(A.kS(w)))},
dOP(d){var x=J.R(d),w=x.h(d,"data_ultimo_acesso")
if(w==null)w=x.h(d,"dataUltimoAcesso")
x=A.ei(D.hI(w==null?x.h(d,"data_inicio"):w))
return x==null?new A.aL(A.ir(0,0),0,!1):x},
eru(d,e){var x,w,v,u,t,s,r,q,p,o,n,m="sessao_id",l=y.N,k=y.P,j=A.K(l,k)
k=A.I(d,k)
B.c.v(k,e)
x=k.length
w=y.z
v=0
for(;v<k.length;k.length===x||(0,A.J)(k),++v){u=k[v]
t=J.R(u)
s=t.h(u,m)
t=s==null?t.h(u,"id"):s
r=t==null?null:B.b.p(J.a_(t))
if(r==null)r=""
if(r.length===0)continue
q=j.h(0,r)
t=q!=null
s=!0
if(t){p=C.dOP(u)
o=C.dOP(q)
n=p.a
if(n<=o.gdX())s=n===o.gdX()&&p.b>o.giR()}if(s){s=A.K(l,w)
if(t)s.v(0,q)
s.v(0,u)
s.n(0,"id",r)
s.n(0,m,r)
j.n(0,r,s)}}l=j.$ti.i("bs<2>")
l=A.I(new A.bs(j,l),l.i("L.E"))
B.c.bg(l,new C.dRw())
return l},
ePi(d){return new C.Sk(d,null)},
dON:function dON(){},
dRw:function dRw(){},
Sk:function Sk(d,e){this.c=d
this.a=e},
aqe:function aqe(d,e,f){var _=this
_.d=$
_.e=!1
_.f=!0
_.r=d
_.w=e
_.x=f
_.c=_.a=null},
dwO:function dwO(d,e,f){this.a=d
this.b=e
this.c=f},
dwM:function dwM(d){this.a=d},
dwN:function dwN(d){this.a=d},
dwQ:function dwQ(d){this.a=d},
dwK:function dwK(d){this.a=d},
dwL:function dwL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dwJ:function dwJ(d,e){this.a=d
this.b=e},
dwI:function dwI(d){this.a=d},
dwP:function dwP(d){this.a=d},
dwG:function dwG(d,e,f){this.a=d
this.b=e
this.c=f},
dwF:function dwF(d,e){this.a=d
this.b=e},
dwH:function dwH(d){this.a=d},
dwS:function dwS(d,e){this.a=d
this.b=e},
dwT:function dwT(d){this.a=d},
dwU:function dwU(d){this.a=d},
dwR:function dwR(d){this.a=d}},E,D,F,U,G,H,I,K,V,W,L
J=c[1]
A=c[0]
B=c[2]
M=c[411]
N=c[303]
O=c[407]
P=c[408]
Q=c[406]
R=c[413]
S=c[402]
T=c[335]
C=a.updateHolder(c[80],C)
E=c[403]
D=c[125]
F=c[409]
U=c[405]
G=c[77]
H=c[78]
I=c[228]
K=c[313]
V=c[404]
W=c[412]
L=c[410]
C.Sk.prototype={
J(){return new C.aqe(K.bd,K.bd,S.vL)}}
C.aqe.prototype={
a2(){var x,w=this
w.a7()
x=C.f0J(w.a.c)
w.d=x==null?B.c.gN(D.b68()):x
w.o7()},
bsl(d){var x,w=J.R(d),v=D.lf(w.h(d,"artigo_cp_numero")),u=this.d
u===$&&A.e()
if(v===u.a)return!0
w=[w.h(d,"filtro_aplicado"),w.h(d,"filtroAplicado"),w.h(d,"contexto"),w.h(d,"query_string")]
x=new A.ab(w,D.esR(),A.a3(w).i("ab<1,c>")).a5(0," ")
return B.b.k(x,"C\xf3digo Penal, "+this.d.gec())||B.b.k(x,"artigo_cp="+this.d.a)},
o7(){var x=0,w=A.m(y.H),v,u=this,t,s,r
var $async$o7=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:t=D.b68()
s=$.avK()
x=3
return A.b(A.er(A.a([s.Ut(t),s.AE("APP_PRIME_SESSOES_HISTORICO"),s.W1("questoes_sessoes_historico"),s.AE("APP_PRIME_FLASHCARDS_SESSOES"),s.W1("flashcards_sessoes_historico"),s.FJ()],y.T),!1,y.z),$async$o7)
case 3:r=e
if(u.c==null){x=1
break}u.l(new C.dwO(u,y.q.a(J.v(r,0)),r))
case 1:return A.k(v,w)}})
return A.l($async$o7,w)},
gSv(){var x=this.x,w=this.d
w===$&&A.e()
return J.v(x,w.r.a)},
gbPU(){var x,w,v,u,t,s,r="respostas",q=this.r,p=q.length===0?null:B.c.gN(q)
if(p==null)return this.f?"Carregando seu hist\xf3rico":"Voc\xea ainda n\xe3o fez quest\xf5es deste artigo"
q=J.R(p)
x=y.f
w=x.b(q.h(p,r))?A.bV(x.a(q.h(p,r)),y.N,y.z):B.bN
v=Math.max(D.lf(q.h(p,"respondidas")),w.gD(w))
u=D.lf(q.h(p,"acertos"))
t=v===0?0:B.k.a6(u*100/v)
s=J.D(q.h(p,"concluida"),!0)?"Nota":"Em andamento"
x=q.h(p,"data_ultimo_acesso")
return s+" "+t+"% \xb7 "+u+" de "+A.n(v)+" acertos \xb7 "+C.dOM(x==null?q.h(p,"dataUltimoAcesso"):x)},
gbPS(){var x,w,v,u,t,s=this.w,r=s.length===0?null:B.c.gN(s)
if(r==null)return this.f?"Carregando seu hist\xf3rico":"Voc\xea ainda n\xe3o revisou os flashcards deste artigo"
s=J.R(r)
x=s.h(r,"cards_revisados")
w=D.lf(x==null?s.h(r,"cardsRevisados"):x)
v=D.lf(s.h(r,"compreendidos"))
u=D.lf(s.h(r,"revisar"))
t=w===0?0:B.k.a6(v*100/w)
x=s.h(r,"data_ultimo_acesso")
return"Nota "+t+"% \xb7 "+v+" compreendidos \xb7 "+u+" para revisar \xb7 "+C.dOM(x==null?s.h(r,"dataUltimoAcesso"):x)},
gaLa(){var x,w,v,u,t="tentativas",s=this.gSv()
if(s==null||D.lf(J.v(s,t))===0)return this.f?"Carregando seu progresso":"Voc\xea ainda n\xe3o fez a li\xe7\xe3o deste artigo"
x=J.R(s)
w=D.lf(x.h(s,"melhor_pontuacao"))
v=D.lf(x.h(s,"estrelas"))
u=D.lf(x.h(s,t))
x=D.lf(x.h(s,t))===1?"":"s"
return"Melhor nota "+w+"% \xb7 "+v+" de 3 estrelas \xb7 "+u+" tentativa"+x},
Du(d){return this.bR5(d)},
bR5(a0){var x=0,w=A.m(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Du=A.i(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:h=$.avK()
x=3
return A.b(h.AE("APP_PRIME_SESSOES_HISTORICO"),$async$Du)
case 3:g=a2
f=D.hI(a0.h(0,"sessao_id"))
e=A.a([a0],y.t)
B.c.v(e,J.bK(g,new C.dwQ(f)))
x=4
return A.b(h.Bb("APP_PRIME_SESSOES_HISTORICO",A.bX(e,0,A.cv(30,"count",y.S),y.P).bA(0)),$async$Du)
case 4:s=h.gk7(0)
r=h.gXR()
if(s==null||r==null){x=1
break}u=6
h=s.a1("questoes_sessoes_historico")
e=a0.h(0,"data_inicio")
o=a0.h(0,"data_ultimo_acesso")
n=a0.h(0,"filtro_aplicado")
m=a0.h(0,"questoes")
l=a0.h(0,"respostas")
k=a0.h(0,"idx")
j=a0.h(0,"streak")
if(j==null)j=0
x=9
return A.b(h.hD(A.a6(["sessao_id",f,"user_id",r,"data_inicio",e,"data_ultimo_acesso",o,"filtro_aplicado",n,"questoes",m,"respostas",l,"idx",k,"streak",j,"contexto",a0.h(0,"contexto")],y.N,y.z),"sessao_id,user_id"),$async$Du)
case 9:u=2
x=8
break
case 6:u=5
d=t.pop()
q=A.a2(d)
p=A.ak(d)
x=8
break
case 5:x=2
break
case 8:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Du,w)},
O_(d){return this.bem(d)},
bem(d){var x=0,w=A.m(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k,j
var $async$O_=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:m={}
l=Date.now()
k=new A.aL(l,0,!1)
j=d==null
if(j)u=B.m.q(l)
else{l=J.R(d)
t=l.h(d,"sessao_id")
u=D.hI(t==null?l.h(d,"id"):t)}l=j?null:J.v(d,"respostas")
t=y.f
if(t.b(l)){d.toString
s=A.bV(t.a(J.v(d,"respostas")),y.N,y.z)}else s=B.bN
l=y.N
t=A.K(l,l)
for(r=s.gc3(s),r=r.gU(r);r.t();){q=r.gC(r)
p=q.a
q=q.b
q=q==null?null:B.b.p(J.a_(q))
t.n(0,p,q==null?"":q)}r=D.lf(j?null:J.v(d,"idx"))
q=v.d
q===$&&A.e()
o=B.m.K(r,0,q.e.length-1)
q=v.d
n=H.yc(B.d3,"Direito Penal",null,A.a([q.w+", "+q.gec()+", "+q.b],y.s),E.cea,V.FK,!1,null,null,null,B.t,"sortear",!1,v.d.e.length,!1,U.acN,B.t)
q=y.z
l=A.K(l,q)
if(!j)l.v(0,d)
l.n(0,"id",u)
l.n(0,"sessao_id",u)
r=j?null:J.v(d,"dataInicio")
if(r==null)r=j?null:J.v(d,"data_inicio")
l.n(0,"dataInicio",r==null?k.cc():r)
r=j?null:J.v(d,"data_inicio")
if(r==null)r=j?null:J.v(d,"dataInicio")
l.n(0,"data_inicio",r==null?k.cc():r)
l.n(0,"dataUltimoAcesso",k.cc())
l.n(0,"data_ultimo_acesso",k.cc())
r=v.d
l.n(0,"filtroAplicado",r.w+", "+r.gec()+", "+r.b+" \xb7 "+v.d.e.length+" quest\xf5es")
r=v.d
l.n(0,"filtro_aplicado",r.w+", "+r.gec()+", "+r.b+" \xb7 "+v.d.e.length+" quest\xf5es")
r=v.d.e
p=A.a3(r).i("ab<1,U<c,@>>")
r=A.I(new A.ab(r,C.f0K(),p),p.i("au.E"))
l.n(0,"questoes",r)
l.n(0,"respostas",t)
l.n(0,"idx",o)
r=j?null:J.v(d,"streak")
l.n(0,"streak",r==null?0:r)
l.n(0,"contexto","artigo_cp="+v.d.a)
l.n(0,"artigo_cp_numero",v.d.a)
l.n(0,"filtro",n.aJ())
l.n(0,"concluida",J.D(j?null:J.v(d,"concluida"),!0)&&t.a>=v.d.e.length)
l.n(0,"respondidas",t.a)
r=v.d.e
l.n(0,"acertos",new A.W(r,new C.dwK(t),A.a3(r).i("W<1>")).gD(0))
m.a=l
v.Du(l)
l=v.c
l.toString
x=2
return A.b(A.af(l,!1).al(A.bm(new C.dwL(m,v,n,t,o),null,q)),$async$O_)
case 2:if(v.c!=null)v.o7()
return A.k(null,w)}})
return A.l($async$O_,w)},
Dt(d){return this.bR4(d)},
bR4(d){var x=0,w=A.m(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$Dt=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=$.avK()
x=3
return A.b(n.AE("APP_PRIME_FLASHCARDS_SESSOES"),$async$Dt)
case 3:m=f
l=d.h(0,"sessao_id")
k=D.hI(l==null?d.h(0,"id"):l)
l=A.a([d],y.t)
B.c.v(l,J.bK(m,new C.dwP(k)))
x=4
return A.b(n.Bb("APP_PRIME_FLASHCARDS_SESSOES",A.bX(l,0,A.cv(30,"count",y.S),y.P).bA(0)),$async$Dt)
case 4:s=n.gk7(0)
r=n.gXR()
if(s==null||r==null){x=1
break}u=6
x=9
return A.b(s.a1("flashcards_sessoes_historico").hD(A.a6(["sessao_id",k,"user_id",r,"data_inicio",d.h(0,"data_inicio"),"data_ultimo_acesso",d.h(0,"data_ultimo_acesso"),"query_string",d.h(0,"query_string"),"filtro_aplicado",d.h(0,"filtro_aplicado"),"cards_revisados",d.h(0,"cards_revisados"),"total_cards",d.h(0,"total_cards")],y.N,y.z),"sessao_id,user_id"),$async$Dt)
case 9:u=2
x=8
break
case 6:u=5
j=t.pop()
q=A.a2(j)
p=A.ak(j)
x=8
break
case 5:x=2
break
case 8:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Dt,w)},
ZB(){return this.bdD()},
bdD(){var x=0,w=A.m(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$ZB=A.i(function(a5,a6){if(a5===1)return A.j(a6,w)
for(;;)switch(x){case 0:a1={}
a2=Date.now()
a3=new A.aL(a2,0,!1)
a4=B.m.q(a2)
a2=v.d
a2===$&&A.e()
u=a2.gec()
t=v.d
t=A.a([t.w+", "+t.gec()+", "+t.b],y.s)
s=v.d.f.length
r=a3.cc()
q=a3.cc()
p=a3.cc()
o=a3.cc()
n=v.d
m=n.gec()
l=v.d
k=l.f.length
j=l.gec()
i=v.d
h=i.f.length
g=A.hV(2,i.w+", "+i.gec()+", "+i.b,B.aZ,!1)
f=v.d
e=f.f.length
d=y.z
a0=A.a6(["id",a4,"sessao_id",a4,"dataInicio",r,"data_inicio",q,"dataUltimoAcesso",p,"data_ultimo_acesso",o,"filtroAplicado",n.w+", "+m+", "+n.b+" \xb7 "+k+" Cards","filtro_aplicado",l.w+", "+j+", "+l.b+" \xb7 "+h+" Cards","query_string","artigo_cp="+i.a+"&area=Direito Penal&tema="+g+"&limite="+e,"cardsRevisados",0,"cards_revisados",0,"totalCards",e,"total_cards",e,"compreendidos",0,"revisar",0,"concluida",!1,"artigo_cp_numero",f.a],y.N,d)
a1.a=a0
v.Dt(a0)
f=v.c
f.toString
x=2
return A.b(A.af(f,!1).al(A.bm(new C.dwG(a1,v,new G.pV("todos",null,"Direito Penal",a2.w+", "+u+", "+a2.b,t,B.t,s,!1,E.cxN,null,null,null)),null,d)),$async$ZB)
case 2:if(v.c!=null)v.o7()
return A.k(null,w)}})
return A.l($async$ZB,w)},
ZF(){var x=0,w=A.m(y.H),v=this,u
var $async$ZF=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.af(u,!1).al(A.bm(new C.dwH(v),null,y.z)),$async$ZF)
case 2:if(v.c!=null)v.o7()
return A.k(null,w)}})
return A.l($async$ZF,w)},
afc(d,e,f,g,h,i,j,k,l){var x,w,v,u=null,t=A.q(22),s=A.q(22),r=A.q(22),q=A.ah(f.j(0.55),1),p=f.j(0.16),o=A.q(15)
o=A.u(u,A.am(h,f,u,u,u,27),B.h,u,u,new A.r(p,u,u,o,u,u,B.l),u,48,u,u,u,u,u,48)
p=A.a1(A.d(l,u,u,u,u,u,Q.wD,u,u,u),1)
x=f.j(0.16)
w=A.q(99)
v=y.p
return A.b3(!1,B.H,!0,t,A.aG(!1,s,!0,A.u(u,A.w(A.a([A.F(A.a([o,B.V,p,A.u(u,A.d(j,u,u,u,u,u,A.ad(u,u,f,u,u,u,u,u,u,u,u,12.5,u,u,B.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.h,u,u,new A.r(x,u,u,w,u,u,B.l),u,u,u,u,O.kK,u,u,u)],v),B.i,u,B.d,B.e,0,u),B.auX,A.d(g,u,u,u,u,u,B.j9,u,u,u),B.z,A.d(k,u,u,u,u,u,E.e9d,u,u,u),B.J,A.F(A.a([A.d(d,u,u,u,u,u,A.ad(u,u,f,u,u,u,u,u,u,u,u,u,u,u,B.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),P.j3,A.am(B.kN,f,u,u,u,18)],v),B.i,u,B.d,B.e,0,u)],v),B.n,u,B.d,B.e,0,B.j),B.h,u,u,new A.r(u,u,q,r,u,u,B.l),u,u,u,u,B.ee,u,u,u),u,!0,u,u,u,u,e,u,u,u,u,u,u,i,u,u,u,u,u,u,u),B.h,B.y,0,u,u,u,u,u,B.U)},
bE_(d,e,f,g,h){var x=null,w=A.q(16),v=A.q(16),u=A.am(e,d,x,x,x,x),t=A.d(h,x,x,x,x,x,B.bj,x,x,x)
return A.b3(!1,B.H,!0,w,A.iv(!1,x,x,x,!0,x,x,x,!0,x,x,u,x,x,x,x,f,!1,x,x,new A.bi(v,B.A),x,x,A.d(g,x,x,x,x,x,x,x,x,x),x,t,B.kQ,x),B.h,B.y,0,x,x,x,x,x,B.U)},
A(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="concluida",h="respostas",g="data_ultimo_acesso",f="dataUltimoAcesso",e=y.p,d=A.a([],e)
for(x=k.r,w=y.S,x=A.bX(x,0,A.cv(5,"count",w),A.a3(x).c),v=x.$ti,x=new A.ba(x,x.gD(0),v.i("ba<au.E>")),u=y.f,v=v.i("au.E");x.t();){t=x.d
if(t==null)t=v.a(t)
s=J.R(t)
r=J.D(s.h(t,i),!0)?"Quest\xf5es conclu\xeddas":"Quest\xf5es em andamento"
q=s.h(t,"acertos")
if(typeof q=="number")q=B.k.aa(q)
else{q=q==null?j:B.b.p(J.a_(q))
q=A.b8(q==null?"":q,j)
if(q==null)q=0}p=s.h(t,"respondidas")
if(typeof p=="number")p=B.k.aa(p)
else{p=p==null?j:B.b.p(J.a_(p))
p=A.b8(p==null?"":p,j)
if(p==null)p=0}o=u.b(s.h(t,h))?J.aq(u.a(s.h(t,h))):0
o=Math.max(p,o)
p=s.h(t,g)
s=C.dOM(p==null?s.h(t,f):p)
p=new A.ao(16,16)
n=new A.ao(16,16)
m=A.am(B.nQ,B.o,j,j,j,j)
r=A.d(r,j,j,j,j,j,B.bj,j,j,j)
d.push(new A.fK(A.iv(!1,j,j,j,!0,j,j,j,!0,j,j,m,j,j,j,j,new C.dwS(k,t),!1,j,j,new A.bi(new A.aC(n,n,n,n),B.A),j,j,A.d(""+q+" acertos em "+A.n(o)+" respondidas \xb7 "+s,j,j,j,j,j,j,j,j,j),j,r,B.kQ,j),B.U,!1,0,B.y,j,j,j,j,!0,B.h,B.H,new A.aC(p,p,p,p),j))}for(x=k.w,x=A.bX(x,0,A.cv(5,"count",w),A.a3(x).c),w=x.$ti,x=new A.ba(x,x.gD(0),w.i("ba<au.E>")),v=k.gawO(),w=w.i("au.E");x.t();){u=x.d
if(u==null)u=w.a(u)
t=J.R(u)
s=J.D(t.h(u,i),!0)?"Flashcards conclu\xeddos":"Flashcards revisados"
r=t.h(u,"compreendidos")
if(typeof r=="number")r=B.k.aa(r)
else{r=r==null?j:B.b.p(J.a_(r))
r=A.b8(r==null?"":r,j)
if(r==null)r=0}q=t.h(u,"revisar")
if(typeof q=="number")q=B.k.aa(q)
else{q=q==null?j:B.b.p(J.a_(q))
q=A.b8(q==null?"":q,j)
if(q==null)q=0}p=t.h(u,g)
u=C.dOM(p==null?t.h(u,f):p)
t=new A.ao(16,16)
p=new A.ao(16,16)
o=A.am(B.mt,B.cq,j,j,j,j)
s=A.d(s,j,j,j,j,j,B.bj,j,j,j)
d.push(new A.fK(A.iv(!1,j,j,j,!0,j,j,j,!0,j,j,o,j,j,j,j,v,!1,j,j,new A.bi(new A.aC(p,p,p,p),B.A),j,j,A.d(""+r+" compreendidos \xb7 "+q+" para revisar \xb7 "+u,j,j,j,j,j,j,j,j,j),j,s,B.kQ,j),B.U,!1,0,B.y,j,j,j,j,!0,B.h,B.H,new A.aC(t,t,t,t),j))}if(k.gSv()!=null){x=k.gSv()
x.toString
x=D.lf(J.v(x,"tentativas"))>0}else x=!1
if(x)d.push(k.bE_(B.ao,B.co,k.gawT(),k.gaLa(),"Li\xe7\xe3o do artigo"))
x=A.F(A.a([new A.dV(new C.dwT(a0),"Voltar ao artigo",j),E.bbA],e),B.i,j,B.d,B.e,0,j)
w=k.d
w===$&&A.e()
w=A.d(w.gec()+" \xb7 C\xf3digo Penal\n"+k.d.b,j,j,j,j,j,F.axj,j,j,j)
v=B.ao.j(0.12)
u=A.q(99)
t=A.ah(B.ao.j(0.45),1)
x=A.a([x,new A.B(L.uC,w,j),B.a7,A.u(j,A.d(k.e?"Mesmo acervo das fun\xe7\xf5es Quest\xf5es, Flashcards e Li\xe7\xf5es":"Reserva embutida com os mesmos IDs do banco compartilhado",j,j,j,j,j,E.e1y,j,j,j),B.h,j,j,new A.r(v,j,t,u,j,j,B.l),j,j,j,L.uC,B.pc,j,j,j),B.aR,A.d8(new C.dwU(k)),M.lJ,E.enj,B.z],e)
if(k.f)x.push(T.fN)
else if(d.length===0)x.push(E.euW)
else for(l=0;l<d.length;++l){w=A.a([d[l]],e)
if(l<d.length-1)w.push(B.Z)
B.c.v(x,w)}return A.bC(j,B.M,A.cp(!0,A.aR(new A.b6(E.aJG,A.bv(!0,j,x,j,j,W.DG,j,j,B.C,!1),j),j,j,j),B.W,!0),j,j,j)}}
var z=a.updateTypes(["a9<~>()","C(hl)","us(A)","C(U<c,@>)","C(lo)","lo()","zs(A)","U<c,@>(hl)"])
C.dON.prototype={
$1(d){return B.b.aO(B.m.q(d),2,"0")},
$S:32}
C.dRw.prototype={
$2(d,e){return C.dOP(e).ac(0,C.dOP(d))},
$S:104}
C.dwO.prototype={
$0(){var x,w,v,u,t,s=this.a,r=this.b
s.d=J.avR(r.a,new C.dwM(s),new C.dwN(s))
s.e=r.b
r=this.c
x=J.R(r)
w=y.D
v=C.eru(w.a(x.h(r,1)),w.a(x.h(r,2)))
u=s.gbsk()
t=A.a3(v).i("W<1>")
v=A.I(new A.W(v,u,t),t.i("L.E"))
s.r=v
w=C.eru(w.a(x.h(r,3)),w.a(x.h(r,4)))
v=A.a3(w).i("W<1>")
w=A.I(new A.W(w,u,v),v.i("L.E"))
s.w=w
s.x=y.W.a(x.h(r,5))
s.f=!1},
$S:0}
C.dwM.prototype={
$1(d){return d.a===this.a.a.c},
$S:z+4}
C.dwN.prototype={
$0(){var x=this.a.d
x===$&&A.e()
return x},
$S:z+5}
C.dwQ.prototype={
$1(d){var x=J.R(d),w=x.h(d,"sessao_id")
return D.hI(w==null?x.h(d,"id"):w)!==this.a},
$S:16}
C.dwK.prototype={
$1(d){return this.a.h(0,d.a)===d.d},
$S:z+1}
C.dwL.prototype={
$1(d){var x,w=this,v=w.b
v.a.toString
x=v.d
x===$&&A.e()
return I.ayz(!1,B.o,H.bWZ(new C.dwJ(w.a,v),w.c,null,w.e,x.e,!0,!1,!0,w.d,null),"Quest\xf5es")},
$S:z+2}
C.dwJ.prototype={
$3(d,e,f){var x,w,v=this.a,u=A.ca(v.a,y.N,y.z)
u.n(0,"respostas",d)
u.n(0,"idx",e)
u.n(0,"concluida",f)
u.n(0,"respondidas",d.a)
x=this.b
w=x.d
w===$&&A.e()
w=w.e
u.n(0,"acertos",new A.W(w,new C.dwI(d),A.a3(w).i("W<1>")).gD(0))
u.n(0,"dataUltimoAcesso",new A.aL(Date.now(),0,!1).cc())
u.n(0,"data_ultimo_acesso",new A.aL(Date.now(),0,!1).cc())
v.a=u
x.Du(u)},
$S:566}
C.dwI.prototype={
$1(d){return this.a.h(0,d.a)===d.d},
$S:z+1}
C.dwP.prototype={
$1(d){var x=J.R(d),w=x.h(d,"sessao_id")
return D.hI(w==null?x.h(d,"id"):w)!==this.a},
$S:16}
C.dwG.prototype={
$1(d){var x,w=this.b
w.a.toString
x=w.d
x===$&&A.e()
return I.ayz(!1,B.cq,G.e88(new C.dwF(this.a,w),this.c,null,x.f),"Flashcards")},
$S:z+2}
C.dwF.prototype={
$4(d,e,f,g){var x=this.a,w=A.ca(x.a,y.N,y.z)
w.n(0,"cardsRevisados",d)
w.n(0,"cards_revisados",d)
w.n(0,"compreendidos",e)
w.n(0,"revisar",f)
w.n(0,"concluida",g)
w.n(0,"dataUltimoAcesso",new A.aL(Date.now(),0,!1).cc())
w.n(0,"data_ultimo_acesso",new A.aL(Date.now(),0,!1).cc())
x.a=w
this.b.Dt(w)},
$S:567}
C.dwH.prototype={
$1(d){var x=this.a,w=x.d
w===$&&A.e()
return new D.zs(w,x.gSv(),"Voltar ao artigo",null)},
$S:z+6}
C.dwS.prototype={
$0(){return this.a.O_(this.b)},
$S:0}
C.dwT.prototype={
$0(){return N.oJ(this.a,null)},
$S:0}
C.dwU.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=this.a,p=q.d
p===$&&A.e()
p=p.e.length
x=q.gbPU()
w=q.r
w=w.length===0?r:B.c.gN(w)
w=J.D(w==null?r:J.v(w,"concluida"),!1)?"Continuar quest\xf5es":"Come\xe7ar quest\xf5es"
x=q.afc(w,E.fe1,B.o,"Do conceitual ao aprofundamento, com coment\xe1rio da correta e de cada alternativa errada.",B.nQ,new C.dwR(q),""+p,x,"Quest\xf5es")
p=q.afc("Revisar flashcards",E.ffN,B.cq,"Vire o cart\xe3o, marque compreendido ou revisar e acompanhe sua nota.",B.mt,q.gawO(),""+q.d.f.length,q.gbPS(),"Flashcards")
w=q.d.r.d.length
v=q.gaLa()
u=q.gSv()
u=D.lf(u==null?r:J.v(u,"tentativas"))>0?"Refazer li\xe7\xe3o":"Come\xe7ar li\xe7\xe3o"
t=[x,p,q.afc(u,E.ffn,B.ao,"Trilha Lei Seca com completar, ligar ideias, classificar, organizar e ca\xe7a-palavra.",B.co,q.gawT(),""+w+" exerc\xedcios",v,"Li\xe7\xe3o")]
if(e.b<760){q=y.p
p=A.a([],q)
for(s=0;s<3;++s){x=A.a([t[s]],q)
if(s<2)x.push(B.z)
B.c.v(p,x)}return A.w(p,B.i,r,B.d,B.e,0,B.j)}q=y.p
p=A.a([],q)
for(s=0;s<3;++s){x=A.a([new A.aN(1,B.P,t[s],r)],q)
if(s<2)x.push(B.V)
B.c.v(p,x)}return A.F(p,B.n,r,B.d,B.e,0,r)},
$S:136}
C.dwR.prototype={
$0(){var x=null,w=this.a,v=w.r
v=v.length===0?x:B.c.gN(v)
if(J.D(v==null?x:J.v(v,"concluida"),!1)){v=w.r
v=v.length===0?x:B.c.gN(v)}else v=x
return w.O_(v)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_1u,v=a._instance_0u
x(C,"f0K","eZQ",7)
var u
w(u=C.aqe.prototype,"gbsk","bsl",3)
v(u,"gawO","ZB",0)
v(u,"gawT","ZF",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bA,[C.dON,C.dwM,C.dwQ,C.dwK,C.dwL,C.dwJ,C.dwI,C.dwP,C.dwG,C.dwF,C.dwH])
x(A.cn,[C.dRw,C.dwU])
w(C.Sk,A.Q)
w(C.aqe,A.Z)
x(A.c7,[C.dwO,C.dwN,C.dwS,C.dwT,C.dwR])})()
A.bl(b.typeUniverse,JSON.parse('{"Sk":{"Q":[],"h":[]},"aqe":{"Z":["Sk"]}}'))
var y=(function rtii(){var x=A.G
return{T:x("o<a9<@>>"),t:x("o<U<c,@>>"),s:x("o<c>"),p:x("o<h>"),D:x("N<U<c,@>>"),P:x("U<c,@>"),f:x("U<@,@>"),W:x("U<c,U<c,@>>"),q:x("+artigos,doBanco(N<lo>,C)"),N:x("c"),O:x("z<c>"),z:x("@"),S:x("p"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.aJG=new A.aE(0,980,0,1/0)
E.ejn=new A.H("Praticar",null,F.awA,null,null,null,null,null,null,null,null)
E.bbA=new A.aN(1,B.P,E.ejn,null)
E.cea=x(["Conceitual"],y.s)
E.cxN=x(["conceitual"],y.s)
E.e1y=new A.t(!0,R.fP,null,null,null,null,12.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.e9d=new A.t(!0,null,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.enj=new A.H("Seu hist\xf3rico neste artigo",null,B.jT,null,null,null,null,null,null,null,null)
E.euW=new A.H("Nenhuma pr\xe1tica ainda. Sua nota e suas tentativas v\xe3o aparecer aqui.",null,B.j9,null,null,null,null,null,null,null,null)
E.fe1=new A.z("praticar-artigo-questoes",y.O)
E.ffn=new A.z("praticar-artigo-licao",y.O)
E.ffN=new A.z("praticar-artigo-flashcards",y.O)})()};
(a=>{a["9scxp1Xso+ozEy4ej+UuNXiEi84="]=a.current})($__dart_deferred_initializers__);