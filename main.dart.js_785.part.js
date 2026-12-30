((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,L,M,N,O,P,Q,R,S,C={
f3_(d){var x,w,v,u
for(x=F.b6B(),w=x.length,v=0;v<w;++v){u=x[v]
if(u.a===d)return u}return null},
f15(d){return A.a7(["id",d.a,"enunciado",d.b,"alternativas",d.c,"gabarito",d.d,"disciplina",d.e,"assunto",d.f,"tema",d.r,"nivel",d.w,"ano",d.x,"banca",d.y,"orgao",d.z,"prova",d.Q,"texto_associado",d.as,"imagem_url",d.at,"explicacao",d.ax,"incorrect_comment",d.ay,"segmento",d.db,"cargo",d.dx],y.N,y.z)},
dPZ(d){var x=A.em(E.hI(d)),w=x==null?null:x.hT()
if(w==null)return""
x=new C.dQ_()
return A.n(x.$1(A.dm(w)))+"/"+A.n(x.$1(A.cK(w)))+"/"+A.cP(w)+" \xe0s "+A.n(x.$1(A.jr(w)))+":"+A.n(x.$1(A.kT(w)))},
dQ1(d){var x=J.Q(d),w=x.h(d,"data_ultimo_acesso")
if(w==null)w=x.h(d,"dataUltimoAcesso")
x=A.em(E.hI(w==null?x.h(d,"data_inicio"):w))
return x==null?new A.aD(A.i_(0,0),0,!1):x},
etu(d,e){var x,w,v,u,t,s,r,q,p,o,n,m="sessao_id",l=y.N,k=y.P,j=A.J(l,k)
k=A.I(d,k)
B.c.v(k,e)
x=k.length
w=y.z
v=0
for(;v<k.length;k.length===x||(0,A.K)(k),++v){u=k[v]
t=J.Q(u)
s=t.h(u,m)
t=s==null?t.h(u,"id"):s
r=t==null?null:B.b.p(J.a_(t))
if(r==null)r=""
if(r.length===0)continue
q=j.h(0,r)
t=q!=null
s=!0
if(t){p=C.dQ1(u)
o=C.dQ1(q)
n=p.a
if(n<=o.gdO())s=n===o.gdO()&&p.b>o.giA()}if(s){s=A.J(l,w)
if(t)s.v(0,q)
s.v(0,u)
s.n(0,"id",r)
s.n(0,m,r)
j.n(0,r,s)}}l=j.$ti.i("bp<2>")
l=A.I(new A.bp(j,l),l.i("M.E"))
B.c.bg(l,new C.dSP())
return l},
eRt(d){return new C.Sm(d,null)},
dQ_:function dQ_(){},
dSP:function dSP(){},
Sm:function Sm(d,e){this.c=d
this.a=e},
aqv:function aqv(d,e,f){var _=this
_.d=$
_.e=!1
_.f=!0
_.r=d
_.w=e
_.x=f
_.c=_.a=null},
dxy:function dxy(d,e,f){this.a=d
this.b=e
this.c=f},
dxw:function dxw(d){this.a=d},
dxx:function dxx(d){this.a=d},
dxA:function dxA(d){this.a=d},
dxu:function dxu(d){this.a=d},
dxv:function dxv(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dxt:function dxt(d,e){this.a=d
this.b=e},
dxs:function dxs(d){this.a=d},
dxz:function dxz(d){this.a=d},
dxq:function dxq(d,e,f){this.a=d
this.b=e
this.c=f},
dxp:function dxp(d,e){this.a=d
this.b=e},
dxr:function dxr(d){this.a=d},
dxC:function dxC(d,e){this.a=d
this.b=e},
dxD:function dxD(d){this.a=d},
dxE:function dxE(d){this.a=d},
dxB:function dxB(d){this.a=d}},D,E,F,G,T,U,V,H,W,I,X,Y,Z,K
J=c[1]
A=c[0]
B=c[2]
L=c[420]
M=c[312]
N=c[416]
O=c[417]
P=c[415]
Q=c[422]
R=c[411]
S=c[344]
C=a.updateHolder(c[82],C)
D=c[412]
E=c[167]
F=c[128]
G=c[418]
T=c[414]
U=c[77]
V=c[80]
H=c[233]
W=c[79]
I=c[322]
X=c[413]
Y=c[78]
Z=c[421]
K=c[419]
C.Sm.prototype={
J(){return new C.aqv(I.bc,I.bc,R.zK)}}
C.aqv.prototype={
a2(){var x,w=this
w.a7()
x=C.f3_(w.a.c)
w.d=x==null?B.c.gN(F.b6B()):x
w.o6()},
bsP(d){var x,w=J.Q(d),v=E.li(w.h(d,"artigo_cp_numero")),u=this.d
u===$&&A.e()
if(v===u.a)return!0
w=[w.h(d,"filtro_aplicado"),w.h(d,"filtroAplicado"),w.h(d,"contexto"),w.h(d,"query_string")]
x=new A.ab(w,E.euW(),A.a3(w).i("ab<1,c>")).a5(0," ")
return B.b.k(x,"C\xf3digo Penal, "+this.d.ged())||B.b.k(x,"artigo_cp="+this.d.a)},
o6(){var x=0,w=A.m(y.H),v,u=this,t,s,r
var $async$o6=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:t=F.b6B()
s=$.awb()
x=3
return A.b(A.e_(A.a([s.Uy(t),s.AJ("APP_PRIME_SESSOES_HISTORICO"),s.W6("questoes_sessoes_historico"),s.AJ("APP_PRIME_FLASHCARDS_SESSOES"),s.W6("flashcards_sessoes_historico"),s.FM()],y.T),!1,y.z),$async$o6)
case 3:r=e
if(u.c==null){x=1
break}u.l(new C.dxy(u,y.q.a(J.r(r,0)),r))
case 1:return A.k(v,w)}})
return A.l($async$o6,w)},
gSB(){var x=this.x,w=this.d
w===$&&A.e()
return J.r(x,w.r.a)},
gbQz(){var x,w,v,u,t,s,r="respostas",q=this.r,p=q.length===0?null:B.c.gN(q)
if(p==null)return this.f?"Carregando seu hist\xf3rico":"Voc\xea ainda n\xe3o fez quest\xf5es deste artigo"
q=J.Q(p)
x=y.f
w=x.b(q.h(p,r))?A.bQ(x.a(q.h(p,r)),y.N,y.z):B.bJ
v=Math.max(E.li(q.h(p,"respondidas")),w.gD(w))
u=E.li(q.h(p,"acertos"))
t=v===0?0:B.k.a6(u*100/v)
s=J.E(q.h(p,"concluida"),!0)?"Nota":"Em andamento"
x=q.h(p,"data_ultimo_acesso")
return s+" "+t+"% \xb7 "+u+" de "+A.n(v)+" acertos \xb7 "+C.dPZ(x==null?q.h(p,"dataUltimoAcesso"):x)},
gbQx(){var x,w,v,u,t,s=this.w,r=s.length===0?null:B.c.gN(s)
if(r==null)return this.f?"Carregando seu hist\xf3rico":"Voc\xea ainda n\xe3o revisou os flashcards deste artigo"
s=J.Q(r)
x=s.h(r,"cards_revisados")
w=E.li(x==null?s.h(r,"cardsRevisados"):x)
v=E.li(s.h(r,"compreendidos"))
u=E.li(s.h(r,"revisar"))
t=w===0?0:B.k.a6(v*100/w)
x=s.h(r,"data_ultimo_acesso")
return"Nota "+t+"% \xb7 "+v+" compreendidos \xb7 "+u+" para revisar \xb7 "+C.dPZ(x==null?s.h(r,"dataUltimoAcesso"):x)},
gaLx(){var x,w,v,u,t="tentativas",s=this.gSB()
if(s==null||E.li(J.r(s,t))===0)return this.f?"Carregando seu progresso":"Voc\xea ainda n\xe3o fez a li\xe7\xe3o deste artigo"
x=J.Q(s)
w=E.li(x.h(s,"melhor_pontuacao"))
v=E.li(x.h(s,"estrelas"))
u=E.li(x.h(s,t))
x=E.li(x.h(s,t))===1?"":"s"
return"Melhor nota "+w+"% \xb7 "+v+" de 3 estrelas \xb7 "+u+" tentativa"+x},
Dx(d){return this.bRN(d)},
bRN(a0){var x=0,w=A.m(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Dx=A.i(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:h=$.awb()
x=3
return A.b(h.AJ("APP_PRIME_SESSOES_HISTORICO"),$async$Dx)
case 3:g=a2
f=E.hI(a0.h(0,"sessao_id"))
e=A.a([a0],y.t)
B.c.v(e,J.bN(g,new C.dxA(f)))
x=4
return A.b(h.Bi("APP_PRIME_SESSOES_HISTORICO",A.bV(e,0,A.cv(30,"count",y.S),y.P).bx(0)),$async$Dx)
case 4:s=h.gjG(0)
r=h.gXV()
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
return A.b(h.hD(A.a7(["sessao_id",f,"user_id",r,"data_inicio",e,"data_ultimo_acesso",o,"filtro_aplicado",n,"questoes",m,"respostas",l,"idx",k,"streak",j,"contexto",a0.h(0,"contexto")],y.N,y.z),"sessao_id,user_id"),$async$Dx)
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
return A.l($async$Dx,w)},
NZ(d){return this.beM(d)},
beM(d){var x=0,w=A.m(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k,j
var $async$NZ=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:m={}
l=Date.now()
k=new A.aD(l,0,!1)
j=d==null
if(j)u=B.m.q(l)
else{l=J.Q(d)
t=l.h(d,"sessao_id")
u=E.hI(t==null?l.h(d,"id"):t)}l=j?null:J.r(d,"respostas")
t=y.f
if(t.b(l)){d.toString
s=A.bQ(t.a(J.r(d,"respostas")),y.N,y.z)}else s=B.bJ
l=y.N
t=A.J(l,l)
for(r=s.gc3(s),r=r.gT(r);r.t();){q=r.gC(r)
p=q.a
q=q.b
q=q==null?null:B.b.p(J.a_(q))
t.n(0,p,q==null?"":q)}r=E.li(j?null:J.r(d,"idx"))
q=v.d
q===$&&A.e()
o=B.m.K(r,0,q.e.length-1)
q=v.d
n=V.wm(B.cX,"Direito Penal",null,null,A.a([q.w+", "+q.ged()+", "+q.b],y.s),D.cek,X.FN,!1,null,null,null,B.t,"sortear",!1,v.d.e.length,!1,T.acR,B.t)
q=y.z
l=A.J(l,q)
if(!j)l.v(0,d)
l.n(0,"id",u)
l.n(0,"sessao_id",u)
r=j?null:J.r(d,"dataInicio")
if(r==null)r=j?null:J.r(d,"data_inicio")
l.n(0,"dataInicio",r==null?k.ce():r)
r=j?null:J.r(d,"data_inicio")
if(r==null)r=j?null:J.r(d,"dataInicio")
l.n(0,"data_inicio",r==null?k.ce():r)
l.n(0,"dataUltimoAcesso",k.ce())
l.n(0,"data_ultimo_acesso",k.ce())
r=v.d
l.n(0,"filtroAplicado",r.w+", "+r.ged()+", "+r.b+" \xb7 "+v.d.e.length+" quest\xf5es")
r=v.d
l.n(0,"filtro_aplicado",r.w+", "+r.ged()+", "+r.b+" \xb7 "+v.d.e.length+" quest\xf5es")
r=v.d.e
p=A.a3(r).i("ab<1,U<c,@>>")
r=A.I(new A.ab(r,C.f30(),p),p.i("at.E"))
l.n(0,"questoes",r)
l.n(0,"respostas",t)
l.n(0,"idx",o)
r=j?null:J.r(d,"streak")
l.n(0,"streak",r==null?0:r)
l.n(0,"contexto","artigo_cp="+v.d.a)
l.n(0,"artigo_cp_numero",v.d.a)
l.n(0,"filtro",n.aJ())
l.n(0,"concluida",J.E(j?null:J.r(d,"concluida"),!0)&&t.a>=v.d.e.length)
l.n(0,"respondidas",t.a)
r=v.d.e
l.n(0,"acertos",new A.X(r,new C.dxu(t),A.a3(r).i("X<1>")).gD(0))
m.a=l
v.Dx(l)
l=v.c
l.toString
x=2
return A.b(A.ag(l,!1).al(A.bm(new C.dxv(m,v,n,t,o),null,q)),$async$NZ)
case 2:if(v.c!=null)v.o6()
return A.k(null,w)}})
return A.l($async$NZ,w)},
Dw(d){return this.bRM(d)},
bRM(d){var x=0,w=A.m(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$Dw=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=$.awb()
x=3
return A.b(n.AJ("APP_PRIME_FLASHCARDS_SESSOES"),$async$Dw)
case 3:m=f
l=d.h(0,"sessao_id")
k=E.hI(l==null?d.h(0,"id"):l)
l=A.a([d],y.t)
B.c.v(l,J.bN(m,new C.dxz(k)))
x=4
return A.b(n.Bi("APP_PRIME_FLASHCARDS_SESSOES",A.bV(l,0,A.cv(30,"count",y.S),y.P).bx(0)),$async$Dw)
case 4:s=n.gjG(0)
r=n.gXV()
if(s==null||r==null){x=1
break}u=6
x=9
return A.b(s.a1("flashcards_sessoes_historico").hD(A.a7(["sessao_id",k,"user_id",r,"data_inicio",d.h(0,"data_inicio"),"data_ultimo_acesso",d.h(0,"data_ultimo_acesso"),"query_string",d.h(0,"query_string"),"filtro_aplicado",d.h(0,"filtro_aplicado"),"cards_revisados",d.h(0,"cards_revisados"),"total_cards",d.h(0,"total_cards")],y.N,y.z),"sessao_id,user_id"),$async$Dw)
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
return A.l($async$Dw,w)},
ZF(){return this.be2()},
be2(){var x=0,w=A.m(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$ZF=A.i(function(a5,a6){if(a5===1)return A.j(a6,w)
for(;;)switch(x){case 0:a1={}
a2=Date.now()
a3=new A.aD(a2,0,!1)
a4=B.m.q(a2)
a2=v.d
a2===$&&A.e()
u=a2.ged()
t=v.d
t=A.a([t.w+", "+t.ged()+", "+t.b],y.s)
s=v.d.f.length
r=a3.ce()
q=a3.ce()
p=a3.ce()
o=a3.ce()
n=v.d
m=n.ged()
l=v.d
k=l.f.length
j=l.ged()
i=v.d
h=i.f.length
g=A.hV(2,i.w+", "+i.ged()+", "+i.b,B.aZ,!1)
f=v.d
e=f.f.length
d=y.z
a0=A.a7(["id",a4,"sessao_id",a4,"dataInicio",r,"data_inicio",q,"dataUltimoAcesso",p,"data_ultimo_acesso",o,"filtroAplicado",n.w+", "+m+", "+n.b+" \xb7 "+k+" Cards","filtro_aplicado",l.w+", "+j+", "+l.b+" \xb7 "+h+" Cards","query_string","artigo_cp="+i.a+"&area=Direito Penal&tema="+g+"&limite="+e,"cardsRevisados",0,"cards_revisados",0,"totalCards",e,"total_cards",e,"compreendidos",0,"revisar",0,"concluida",!1,"artigo_cp_numero",f.a],y.N,d)
a1.a=a0
v.Dw(a0)
f=v.c
f.toString
x=2
return A.b(A.ag(f,!1).al(A.bm(new C.dxq(a1,v,new Y.p2("todos",null,"Direito Penal",a2.w+", "+u+", "+a2.b,t,B.t,s,!1,D.cxY,null,null,null,null)),null,d)),$async$ZF)
case 2:if(v.c!=null)v.o6()
return A.k(null,w)}})
return A.l($async$ZF,w)},
ZJ(){var x=0,w=A.m(y.H),v=this,u
var $async$ZJ=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ag(u,!1).al(A.bm(new C.dxr(v),null,y.z)),$async$ZJ)
case 2:if(v.c!=null)v.o6()
return A.k(null,w)}})
return A.l($async$ZJ,w)},
ag3(d,e,f,g,h,i,j,k,l){var x,w,v,u=null,t=A.q(22),s=A.q(22),r=A.q(22),q=A.ai(f.j(0.55),1),p=f.j(0.16),o=A.q(15)
o=A.v(u,A.an(h,f,u,u,u,27),B.h,u,u,new A.t(p,u,u,o,u,u,B.l),u,48,u,u,u,u,u,48)
p=A.a1(A.d(l,u,u,u,u,u,P.wB,u,u,u),1)
x=f.j(0.16)
w=A.q(99)
v=y.p
return A.b4(!1,B.H,!0,t,A.aG(!1,s,!0,A.v(u,A.w(A.a([A.G(A.a([o,B.U,p,A.v(u,A.d(j,u,u,u,u,u,A.ae(u,u,f,u,u,u,u,u,u,u,u,12.5,u,u,B.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.h,u,u,new A.t(x,u,u,w,u,u,B.l),u,u,u,u,N.kK,u,u,u)],v),B.i,u,B.d,B.e,0,u),B.av3,A.d(g,u,u,u,u,u,B.j9,u,u,u),B.z,A.d(k,u,u,u,u,u,D.e9n,u,u,u),B.J,A.G(A.a([A.d(d,u,u,u,u,u,A.ae(u,u,f,u,u,u,u,u,u,u,u,u,u,u,B.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),O.j3,A.an(B.kN,f,u,u,u,18)],v),B.i,u,B.d,B.e,0,u)],v),B.n,u,B.d,B.e,0,B.j),B.h,u,u,new A.t(u,u,q,r,u,u,B.l),u,u,u,u,B.ee,u,u,u),u,!0,u,u,u,u,e,u,u,u,u,u,u,i,u,u,u,u,u,u,u),B.h,B.y,0,u,u,u,u,u,B.T)},
bEB(d,e,f,g,h){var x=null,w=A.q(16),v=A.q(16),u=A.an(e,d,x,x,x,x),t=A.d(h,x,x,x,x,x,B.bj,x,x,x)
return A.b4(!1,B.H,!0,w,A.ix(!1,x,x,x,!0,x,x,x,!0,x,x,u,x,x,x,x,f,!1,x,x,new A.bj(v,B.A),x,x,A.d(g,x,x,x,x,x,x,x,x,x),x,t,B.kR,x),B.h,B.y,0,x,x,x,x,x,B.T)},
A(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="concluida",h="respostas",g="data_ultimo_acesso",f="dataUltimoAcesso",e=y.p,d=A.a([],e)
for(x=k.r,w=y.S,x=A.bV(x,0,A.cv(5,"count",w),A.a3(x).c),v=x.$ti,x=new A.b9(x,x.gD(0),v.i("b9<at.E>")),u=y.f,v=v.i("at.E");x.t();){t=x.d
if(t==null)t=v.a(t)
s=J.Q(t)
r=J.E(s.h(t,i),!0)?"Quest\xf5es conclu\xeddas":"Quest\xf5es em andamento"
q=s.h(t,"acertos")
if(typeof q=="number")q=B.k.ab(q)
else{q=q==null?j:B.b.p(J.a_(q))
q=A.ba(q==null?"":q,j)
if(q==null)q=0}p=s.h(t,"respondidas")
if(typeof p=="number")p=B.k.ab(p)
else{p=p==null?j:B.b.p(J.a_(p))
p=A.ba(p==null?"":p,j)
if(p==null)p=0}o=u.b(s.h(t,h))?J.am(u.a(s.h(t,h))):0
o=Math.max(p,o)
p=s.h(t,g)
s=C.dPZ(p==null?s.h(t,f):p)
p=new A.ao(16,16)
n=new A.ao(16,16)
m=A.an(B.nQ,B.o,j,j,j,j)
r=A.d(r,j,j,j,j,j,B.bj,j,j,j)
d.push(new A.fN(A.ix(!1,j,j,j,!0,j,j,j,!0,j,j,m,j,j,j,j,new C.dxC(k,t),!1,j,j,new A.bj(new A.aB(n,n,n,n),B.A),j,j,A.d(""+q+" acertos em "+A.n(o)+" respondidas \xb7 "+s,j,j,j,j,j,j,j,j,j),j,r,B.kR,j),B.T,!1,0,B.y,j,j,j,j,!0,B.h,B.H,new A.aB(p,p,p,p),j))}for(x=k.w,x=A.bV(x,0,A.cv(5,"count",w),A.a3(x).c),w=x.$ti,x=new A.b9(x,x.gD(0),w.i("b9<at.E>")),v=k.gax3(),w=w.i("at.E");x.t();){u=x.d
if(u==null)u=w.a(u)
t=J.Q(u)
s=J.E(t.h(u,i),!0)?"Flashcards conclu\xeddos":"Flashcards revisados"
r=t.h(u,"compreendidos")
if(typeof r=="number")r=B.k.ab(r)
else{r=r==null?j:B.b.p(J.a_(r))
r=A.ba(r==null?"":r,j)
if(r==null)r=0}q=t.h(u,"revisar")
if(typeof q=="number")q=B.k.ab(q)
else{q=q==null?j:B.b.p(J.a_(q))
q=A.ba(q==null?"":q,j)
if(q==null)q=0}p=t.h(u,g)
u=C.dPZ(p==null?t.h(u,f):p)
t=new A.ao(16,16)
p=new A.ao(16,16)
o=A.an(B.mr,B.cq,j,j,j,j)
s=A.d(s,j,j,j,j,j,B.bj,j,j,j)
d.push(new A.fN(A.ix(!1,j,j,j,!0,j,j,j,!0,j,j,o,j,j,j,j,v,!1,j,j,new A.bj(new A.aB(p,p,p,p),B.A),j,j,A.d(""+r+" compreendidos \xb7 "+q+" para revisar \xb7 "+u,j,j,j,j,j,j,j,j,j),j,s,B.kR,j),B.T,!1,0,B.y,j,j,j,j,!0,B.h,B.H,new A.aB(t,t,t,t),j))}if(k.gSB()!=null){x=k.gSB()
x.toString
x=E.li(J.r(x,"tentativas"))>0}else x=!1
if(x)d.push(k.bEB(B.ao,B.co,k.gax8(),k.gaLx(),"Li\xe7\xe3o do artigo"))
x=A.G(A.a([new A.dQ(new C.dxD(a0),"Voltar ao artigo",j),D.bbG],e),B.i,j,B.d,B.e,0,j)
w=k.d
w===$&&A.e()
w=A.d(w.ged()+" \xb7 C\xf3digo Penal\n"+k.d.b,j,j,j,j,j,G.axn,j,j,j)
v=B.ao.j(0.12)
u=A.q(99)
t=A.ai(B.ao.j(0.45),1)
x=A.a([x,new A.B(K.uE,w,j),B.a8,A.v(j,A.d(k.e?"Mesmo acervo das fun\xe7\xf5es Quest\xf5es, Flashcards e Li\xe7\xf5es":"Reserva embutida com os mesmos IDs do banco compartilhado",j,j,j,j,j,D.e1D,j,j,j),B.h,j,j,new A.t(v,j,t,u,j,j,B.l),j,j,j,K.uE,B.pf,j,j,j),B.aR,A.d9(new C.dxE(k)),L.lH,D.enz,B.z],e)
if(k.f)x.push(S.fM)
else if(d.length===0)x.push(D.ev8)
else for(l=0;l<d.length;++l){w=A.a([d[l]],e)
if(l<d.length-1)w.push(B.Z)
B.c.v(x,w)}return A.bE(j,B.L,A.cp(!0,A.aQ(new A.b8(D.aJM,A.bw(!0,j,x,j,j,Z.DJ,j,j,B.C,!1),j),j,j,j),B.W,!0),j,j,j)}}
var z=a.updateTypes(["a6<~>()","C(h7)","uA(A)","C(U<c,@>)","C(l3)","l3()","x7(A)","U<c,@>(h7)"])
C.dQ_.prototype={
$1(d){return B.b.aQ(B.m.q(d),2,"0")},
$S:34}
C.dSP.prototype={
$2(d,e){return C.dQ1(e).ac(0,C.dQ1(d))},
$S:102}
C.dxy.prototype={
$0(){var x,w,v,u,t,s=this.a,r=this.b
s.d=J.a5W(r.a,new C.dxw(s),new C.dxx(s))
s.e=r.b
r=this.c
x=J.Q(r)
w=y.D
v=C.etu(w.a(x.h(r,1)),w.a(x.h(r,2)))
u=s.gbsO()
t=A.a3(v).i("X<1>")
v=A.I(new A.X(v,u,t),t.i("M.E"))
s.r=v
w=C.etu(w.a(x.h(r,3)),w.a(x.h(r,4)))
v=A.a3(w).i("X<1>")
w=A.I(new A.X(w,u,v),v.i("M.E"))
s.w=w
s.x=y.W.a(x.h(r,5))
s.f=!1},
$S:0}
C.dxw.prototype={
$1(d){return d.a===this.a.a.c},
$S:z+4}
C.dxx.prototype={
$0(){var x=this.a.d
x===$&&A.e()
return x},
$S:z+5}
C.dxA.prototype={
$1(d){var x=J.Q(d),w=x.h(d,"sessao_id")
return E.hI(w==null?x.h(d,"id"):w)!==this.a},
$S:16}
C.dxu.prototype={
$1(d){return this.a.h(0,d.a)===d.d},
$S:z+1}
C.dxv.prototype={
$1(d){var x,w=this,v=w.b
v.a.toString
x=v.d
x===$&&A.e()
return H.az1(!1,B.o,W.bXv(new C.dxt(w.a,v),w.c,null,w.e,x.e,!0,!1,!0,w.d,null),"Quest\xf5es")},
$S:z+2}
C.dxt.prototype={
$3(d,e,f){var x,w,v=this.a,u=A.c8(v.a,y.N,y.z)
u.n(0,"respostas",d)
u.n(0,"idx",e)
u.n(0,"concluida",f)
u.n(0,"respondidas",d.a)
x=this.b
w=x.d
w===$&&A.e()
w=w.e
u.n(0,"acertos",new A.X(w,new C.dxs(d),A.a3(w).i("X<1>")).gD(0))
u.n(0,"dataUltimoAcesso",new A.aD(Date.now(),0,!1).ce())
u.n(0,"data_ultimo_acesso",new A.aD(Date.now(),0,!1).ce())
v.a=u
x.Dx(u)},
$S:412}
C.dxs.prototype={
$1(d){return this.a.h(0,d.a)===d.d},
$S:z+1}
C.dxz.prototype={
$1(d){var x=J.Q(d),w=x.h(d,"sessao_id")
return E.hI(w==null?x.h(d,"id"):w)!==this.a},
$S:16}
C.dxq.prototype={
$1(d){var x,w=this.b
w.a.toString
x=w.d
x===$&&A.e()
return H.az1(!1,B.cq,U.e9L(new C.dxp(this.a,w),this.c,null,x.f),"Flashcards")},
$S:z+2}
C.dxp.prototype={
$4(d,e,f,g){var x=this.a,w=A.c8(x.a,y.N,y.z)
w.n(0,"cardsRevisados",d)
w.n(0,"cards_revisados",d)
w.n(0,"compreendidos",e)
w.n(0,"revisar",f)
w.n(0,"concluida",g)
w.n(0,"dataUltimoAcesso",new A.aD(Date.now(),0,!1).ce())
w.n(0,"data_ultimo_acesso",new A.aD(Date.now(),0,!1).ce())
x.a=w
this.b.Dw(w)},
$S:411}
C.dxr.prototype={
$1(d){var x=this.a,w=x.d
w===$&&A.e()
return new E.x7(w,x.gSB(),"Voltar ao artigo",null)},
$S:z+6}
C.dxC.prototype={
$0(){return this.a.NZ(this.b)},
$S:0}
C.dxD.prototype={
$0(){return M.oO(this.a,null)},
$S:0}
C.dxE.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=this.a,p=q.d
p===$&&A.e()
p=p.e.length
x=q.gbQz()
w=q.r
w=w.length===0?r:B.c.gN(w)
w=J.E(w==null?r:J.r(w,"concluida"),!1)?"Continuar quest\xf5es":"Come\xe7ar quest\xf5es"
x=q.ag3(w,D.fee,B.o,"Do conceitual ao aprofundamento, com coment\xe1rio da correta e de cada alternativa errada.",B.nQ,new C.dxB(q),""+p,x,"Quest\xf5es")
p=q.ag3("Revisar flashcards",D.fg0,B.cq,"Vire o cart\xe3o, marque compreendido ou revisar e acompanhe sua nota.",B.mr,q.gax3(),""+q.d.f.length,q.gbQx(),"Flashcards")
w=q.d.r.d.length
v=q.gaLx()
u=q.gSB()
u=E.li(u==null?r:J.r(u,"tentativas"))>0?"Refazer li\xe7\xe3o":"Come\xe7ar li\xe7\xe3o"
t=[x,p,q.ag3(u,D.ffB,B.ao,"Trilha Lei Seca com completar, ligar ideias, classificar, organizar e ca\xe7a-palavra.",B.co,q.gax8(),""+w+" exerc\xedcios",v,"Li\xe7\xe3o")]
if(e.b<760){q=y.p
p=A.a([],q)
for(s=0;s<3;++s){x=A.a([t[s]],q)
if(s<2)x.push(B.z)
B.c.v(p,x)}return A.w(p,B.i,r,B.d,B.e,0,B.j)}q=y.p
p=A.a([],q)
for(s=0;s<3;++s){x=A.a([new A.aN(1,B.O,t[s],r)],q)
if(s<2)x.push(B.U)
B.c.v(p,x)}return A.G(p,B.n,r,B.d,B.e,0,r)},
$S:139}
C.dxB.prototype={
$0(){var x=null,w=this.a,v=w.r
v=v.length===0?x:B.c.gN(v)
if(J.E(v==null?x:J.r(v,"concluida"),!1)){v=w.r
v=v.length===0?x:B.c.gN(v)}else v=x
return w.NZ(v)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_1u,v=a._instance_0u
x(C,"f30","f15",7)
var u
w(u=C.aqv.prototype,"gbsO","bsP",3)
v(u,"gax3","ZF",0)
v(u,"gax8","ZJ",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bA,[C.dQ_,C.dxw,C.dxA,C.dxu,C.dxv,C.dxt,C.dxs,C.dxz,C.dxq,C.dxp,C.dxr])
x(A.cj,[C.dSP,C.dxE])
w(C.Sm,A.R)
w(C.aqv,A.Z)
x(A.c3,[C.dxy,C.dxx,C.dxC,C.dxD,C.dxB])})()
A.bk(b.typeUniverse,JSON.parse('{"Sm":{"R":[],"h":[]},"aqv":{"Z":["Sm"]}}'))
var y=(function rtii(){var x=A.D
return{T:x("o<a6<@>>"),t:x("o<U<c,@>>"),s:x("o<c>"),p:x("o<h>"),D:x("L<U<c,@>>"),P:x("U<c,@>"),f:x("U<@,@>"),W:x("U<c,U<c,@>>"),q:x("+artigos,doBanco(L<l3>,C)"),N:x("c"),O:x("z<c>"),z:x("@"),S:x("p"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aJM=new A.aF(0,980,0,1/0)
D.ejB=new A.H("Praticar",null,G.awF,null,null,null,null,null,null,null,null)
D.bbG=new A.aN(1,B.O,D.ejB,null)
D.cek=x(["Conceitual"],y.s)
D.cxY=x(["conceitual"],y.s)
D.e1D=new A.u(!0,Q.fO,null,null,null,null,12.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9n=new A.u(!0,null,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.enz=new A.H("Seu hist\xf3rico neste artigo",null,B.jU,null,null,null,null,null,null,null,null)
D.ev8=new A.H("Nenhuma pr\xe1tica ainda. Sua nota e suas tentativas v\xe3o aparecer aqui.",null,B.j9,null,null,null,null,null,null,null,null)
D.fee=new A.z("praticar-artigo-questoes",y.O)
D.ffB=new A.z("praticar-artigo-licao",y.O)
D.fg0=new A.z("praticar-artigo-flashcards",y.O)})()};
(a=>{a["HHKieGMl3zy/u8JgrU7DhmBsBHU="]=a.current})($__dart_deferred_initializers__);