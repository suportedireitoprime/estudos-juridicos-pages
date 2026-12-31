((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,L,M,N,O,P,Q,R,S,C={
f40(d){var x,w,v,u
for(x=F.b6E(),w=x.length,v=0;v<w;++v){u=x[v]
if(u.a===d)return u}return null},
f26(d){return A.a7(["id",d.a,"enunciado",d.b,"alternativas",d.c,"gabarito",d.d,"disciplina",d.e,"assunto",d.f,"tema",d.r,"nivel",d.w,"ano",d.x,"banca",d.y,"orgao",d.z,"prova",d.Q,"texto_associado",d.as,"imagem_url",d.at,"explicacao",d.ax,"incorrect_comment",d.ay,"segmento",d.db,"cargo",d.dx],y.N,y.z)},
dQO(d){var x=A.eu(E.hJ(d)),w=x==null?null:x.i7()
if(w==null)return""
x=new C.dQP()
return A.n(x.$1(A.dK(w)))+"/"+A.n(x.$1(A.d5(w)))+"/"+A.d9(w)+" \xe0s "+A.n(x.$1(A.jU(w)))+":"+A.n(x.$1(A.lx(w)))},
dQR(d){var x=J.Q(d),w=x.h(d,"data_ultimo_acesso")
if(w==null)w=x.h(d,"dataUltimoAcesso")
x=A.eu(E.hJ(w==null?x.h(d,"data_inicio"):w))
return x==null?new A.aF(A.hZ(0,0),0,!1):x},
eup(d,e){var x,w,v,u,t,s,r,q,p,o,n,m="sessao_id",l=y.N,k=y.P,j=A.J(l,k)
k=A.I(d,k)
B.c.v(k,e)
x=k.length
w=y.z
v=0
for(;v<k.length;k.length===x||(0,A.L)(k),++v){u=k[v]
t=J.Q(u)
s=t.h(u,m)
t=s==null?t.h(u,"id"):s
r=t==null?null:B.b.p(J.a0(t))
if(r==null)r=""
if(r.length===0)continue
q=j.h(0,r)
t=q!=null
s=!0
if(t){p=C.dQR(u)
o=C.dQR(q)
n=p.a
if(n<=o.gdO())s=n===o.gdO()&&p.b>o.giB()}if(s){s=A.J(l,w)
if(t)s.v(0,q)
s.v(0,u)
s.n(0,"id",r)
s.n(0,m,r)
j.n(0,r,s)}}l=j.$ti.i("bp<2>")
l=A.I(new A.bp(j,l),l.i("N.E"))
B.c.bi(l,new C.dTE())
return l},
eSs(d){return new C.Sl(d,null)},
dQP:function dQP(){},
dTE:function dTE(){},
Sl:function Sl(d,e){this.c=d
this.a=e},
aqw:function aqw(d,e,f){var _=this
_.d=$
_.e=!1
_.f=!0
_.r=d
_.w=e
_.x=f
_.c=_.a=null},
dyn:function dyn(d,e,f){this.a=d
this.b=e
this.c=f},
dyl:function dyl(d){this.a=d},
dym:function dym(d){this.a=d},
dyp:function dyp(d){this.a=d},
dyj:function dyj(d){this.a=d},
dyk:function dyk(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dyi:function dyi(d,e){this.a=d
this.b=e},
dyh:function dyh(d){this.a=d},
dyo:function dyo(d){this.a=d},
dyf:function dyf(d,e,f){this.a=d
this.b=e
this.c=f},
dye:function dye(d,e){this.a=d
this.b=e},
dyg:function dyg(d){this.a=d},
dyr:function dyr(d,e){this.a=d
this.b=e},
dys:function dys(d){this.a=d},
dyt:function dyt(d){this.a=d},
dyq:function dyq(d){this.a=d}},D,E,F,G,T,U,V,H,W,I,X,Y,Z,K
J=c[1]
A=c[0]
B=c[2]
L=c[418]
M=c[310]
N=c[414]
O=c[415]
P=c[413]
Q=c[420]
R=c[409]
S=c[342]
C=a.updateHolder(c[82],C)
D=c[410]
E=c[167]
F=c[128]
G=c[416]
T=c[412]
U=c[77]
V=c[80]
H=c[233]
W=c[79]
I=c[320]
X=c[411]
Y=c[78]
Z=c[419]
K=c[417]
C.Sl.prototype={
J(){return new C.aqw(I.bd,I.bd,R.zK)}}
C.aqw.prototype={
a2(){var x,w=this
w.a7()
x=C.f40(w.a.c)
w.d=x==null?B.c.gM(F.b6E()):x
w.o5()},
bt3(d){var x,w=J.Q(d),v=E.lj(w.h(d,"artigo_cp_numero")),u=this.d
u===$&&A.e()
if(v===u.a)return!0
w=[w.h(d,"filtro_aplicado"),w.h(d,"filtroAplicado"),w.h(d,"contexto"),w.h(d,"query_string")]
x=new A.ab(w,E.evS(),A.a5(w).i("ab<1,c>")).a5(0," ")
return B.b.k(x,"C\xf3digo Penal, "+this.d.ged())||B.b.k(x,"artigo_cp="+this.d.a)},
o5(){var x=0,w=A.m(y.H),v,u=this,t,s,r
var $async$o5=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:t=F.b6E()
s=$.awb()
x=3
return A.b(A.dQ(A.a([s.Uw(t),s.AF("APP_PRIME_SESSOES_HISTORICO"),s.W4("questoes_sessoes_historico"),s.AF("APP_PRIME_FLASHCARDS_SESSOES"),s.W4("flashcards_sessoes_historico"),s.FI()],y.T),!1,y.z),$async$o5)
case 3:r=e
if(u.c==null){x=1
break}u.l(new C.dyn(u,y.q.a(J.t(r,0)),r))
case 1:return A.k(v,w)}})
return A.l($async$o5,w)},
gSz(){var x=this.x,w=this.d
w===$&&A.e()
return J.t(x,w.r.a)},
gbQS(){var x,w,v,u,t,s,r="respostas",q=this.r,p=q.length===0?null:B.c.gM(q)
if(p==null)return this.f?"Carregando seu hist\xf3rico":"Voc\xea ainda n\xe3o fez quest\xf5es deste artigo"
q=J.Q(p)
x=y.f
w=x.b(q.h(p,r))?A.bP(x.a(q.h(p,r)),y.N,y.z):B.bK
v=Math.max(E.lj(q.h(p,"respondidas")),w.gD(w))
u=E.lj(q.h(p,"acertos"))
t=v===0?0:B.k.a6(u*100/v)
s=J.E(q.h(p,"concluida"),!0)?"Nota":"Em andamento"
x=q.h(p,"data_ultimo_acesso")
return s+" "+t+"% \xb7 "+u+" de "+A.n(v)+" acertos \xb7 "+C.dQO(x==null?q.h(p,"dataUltimoAcesso"):x)},
gbQQ(){var x,w,v,u,t,s=this.w,r=s.length===0?null:B.c.gM(s)
if(r==null)return this.f?"Carregando seu hist\xf3rico":"Voc\xea ainda n\xe3o revisou os flashcards deste artigo"
s=J.Q(r)
x=s.h(r,"cards_revisados")
w=E.lj(x==null?s.h(r,"cardsRevisados"):x)
v=E.lj(s.h(r,"compreendidos"))
u=E.lj(s.h(r,"revisar"))
t=w===0?0:B.k.a6(v*100/w)
x=s.h(r,"data_ultimo_acesso")
return"Nota "+t+"% \xb7 "+v+" compreendidos \xb7 "+u+" para revisar \xb7 "+C.dQO(x==null?s.h(r,"dataUltimoAcesso"):x)},
gaLK(){var x,w,v,u,t="tentativas",s=this.gSz()
if(s==null||E.lj(J.t(s,t))===0)return this.f?"Carregando seu progresso":"Voc\xea ainda n\xe3o fez a li\xe7\xe3o deste artigo"
x=J.Q(s)
w=E.lj(x.h(s,"melhor_pontuacao"))
v=E.lj(x.h(s,"estrelas"))
u=E.lj(x.h(s,t))
x=E.lj(x.h(s,t))===1?"":"s"
return"Melhor nota "+w+"% \xb7 "+v+" de 3 estrelas \xb7 "+u+" tentativa"+x},
Du(d){return this.bS6(d)},
bS6(a0){var x=0,w=A.m(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Du=A.i(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:h=$.awb()
x=3
return A.b(h.AF("APP_PRIME_SESSOES_HISTORICO"),$async$Du)
case 3:g=a2
f=E.hJ(a0.h(0,"sessao_id"))
e=A.a([a0],y.t)
B.c.v(e,J.c_(g,new C.dyp(f)))
x=4
return A.b(h.Be("APP_PRIME_SESSOES_HISTORICO",A.bQ(e,0,A.cu(30,"count",y.S),y.P).by(0)),$async$Du)
case 4:s=h.gjG(0)
r=h.gXT()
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
return A.b(h.hU(A.a7(["sessao_id",f,"user_id",r,"data_inicio",e,"data_ultimo_acesso",o,"filtro_aplicado",n,"questoes",m,"respostas",l,"idx",k,"streak",j,"contexto",a0.h(0,"contexto")],y.N,y.z),"sessao_id,user_id"),$async$Du)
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
NY(d){return this.beZ(d)},
beZ(d){var x=0,w=A.m(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k,j
var $async$NY=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:m={}
l=Date.now()
k=new A.aF(l,0,!1)
j=d==null
if(j)u=B.m.q(l)
else{l=J.Q(d)
t=l.h(d,"sessao_id")
u=E.hJ(t==null?l.h(d,"id"):t)}l=j?null:J.t(d,"respostas")
t=y.f
if(t.b(l)){d.toString
s=A.bP(t.a(J.t(d,"respostas")),y.N,y.z)}else s=B.bK
l=y.N
t=A.J(l,l)
for(r=s.gc3(s),r=r.gT(r);r.t();){q=r.gC(r)
p=q.a
q=q.b
q=q==null?null:B.b.p(J.a0(q))
t.n(0,p,q==null?"":q)}r=E.lj(j?null:J.t(d,"idx"))
q=v.d
q===$&&A.e()
o=B.m.K(r,0,q.e.length-1)
q=v.d
n=V.yp(B.cX,"Direito Penal",null,null,A.a([q.w+", "+q.ged()+", "+q.b],y.s),D.cer,X.FT,!1,null,null,null,B.t,"sortear",!1,v.d.e.length,!1,T.acW,B.t)
q=y.z
l=A.J(l,q)
if(!j)l.v(0,d)
l.n(0,"id",u)
l.n(0,"sessao_id",u)
r=j?null:J.t(d,"dataInicio")
if(r==null)r=j?null:J.t(d,"data_inicio")
l.n(0,"dataInicio",r==null?k.ck():r)
r=j?null:J.t(d,"data_inicio")
if(r==null)r=j?null:J.t(d,"dataInicio")
l.n(0,"data_inicio",r==null?k.ck():r)
l.n(0,"dataUltimoAcesso",k.ck())
l.n(0,"data_ultimo_acesso",k.ck())
r=v.d
l.n(0,"filtroAplicado",r.w+", "+r.ged()+", "+r.b+" \xb7 "+v.d.e.length+" quest\xf5es")
r=v.d
l.n(0,"filtro_aplicado",r.w+", "+r.ged()+", "+r.b+" \xb7 "+v.d.e.length+" quest\xf5es")
r=v.d.e
p=A.a5(r).i("ab<1,S<c,@>>")
r=A.I(new A.ab(r,C.f41(),p),p.i("at.E"))
l.n(0,"questoes",r)
l.n(0,"respostas",t)
l.n(0,"idx",o)
r=j?null:J.t(d,"streak")
l.n(0,"streak",r==null?0:r)
l.n(0,"contexto","artigo_cp="+v.d.a)
l.n(0,"artigo_cp_numero",v.d.a)
l.n(0,"filtro",n.aJ())
l.n(0,"concluida",J.E(j?null:J.t(d,"concluida"),!0)&&t.a>=v.d.e.length)
l.n(0,"respondidas",t.a)
r=v.d.e
l.n(0,"acertos",new A.X(r,new C.dyj(t),A.a5(r).i("X<1>")).gD(0))
m.a=l
v.Du(l)
l=v.c
l.toString
x=2
return A.b(A.ag(l,!1).al(A.bo(new C.dyk(m,v,n,t,o),null,q)),$async$NY)
case 2:if(v.c!=null)v.o5()
return A.k(null,w)}})
return A.l($async$NY,w)},
Dt(d){return this.bS5(d)},
bS5(d){var x=0,w=A.m(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$Dt=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=$.awb()
x=3
return A.b(n.AF("APP_PRIME_FLASHCARDS_SESSOES"),$async$Dt)
case 3:m=f
l=d.h(0,"sessao_id")
k=E.hJ(l==null?d.h(0,"id"):l)
l=A.a([d],y.t)
B.c.v(l,J.c_(m,new C.dyo(k)))
x=4
return A.b(n.Be("APP_PRIME_FLASHCARDS_SESSOES",A.bQ(l,0,A.cu(30,"count",y.S),y.P).by(0)),$async$Dt)
case 4:s=n.gjG(0)
r=n.gXT()
if(s==null||r==null){x=1
break}u=6
x=9
return A.b(s.a1("flashcards_sessoes_historico").hU(A.a7(["sessao_id",k,"user_id",r,"data_inicio",d.h(0,"data_inicio"),"data_ultimo_acesso",d.h(0,"data_ultimo_acesso"),"query_string",d.h(0,"query_string"),"filtro_aplicado",d.h(0,"filtro_aplicado"),"cards_revisados",d.h(0,"cards_revisados"),"total_cards",d.h(0,"total_cards")],y.N,y.z),"sessao_id,user_id"),$async$Dt)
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
ZD(){return this.bef()},
bef(){var x=0,w=A.m(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$ZD=A.i(function(a5,a6){if(a5===1)return A.j(a6,w)
for(;;)switch(x){case 0:a1={}
a2=Date.now()
a3=new A.aF(a2,0,!1)
a4=B.m.q(a2)
a2=v.d
a2===$&&A.e()
u=a2.ged()
t=v.d
t=A.a([t.w+", "+t.ged()+", "+t.b],y.s)
s=v.d.f.length
r=a3.ck()
q=a3.ck()
p=a3.ck()
o=a3.ck()
n=v.d
m=n.ged()
l=v.d
k=l.f.length
j=l.ged()
i=v.d
h=i.f.length
g=A.hU(2,i.w+", "+i.ged()+", "+i.b,B.aX,!1)
f=v.d
e=f.f.length
d=y.z
a0=A.a7(["id",a4,"sessao_id",a4,"dataInicio",r,"data_inicio",q,"dataUltimoAcesso",p,"data_ultimo_acesso",o,"filtroAplicado",n.w+", "+m+", "+n.b+" \xb7 "+k+" Cards","filtro_aplicado",l.w+", "+j+", "+l.b+" \xb7 "+h+" Cards","query_string","artigo_cp="+i.a+"&area=Direito Penal&tema="+g+"&limite="+e,"cardsRevisados",0,"cards_revisados",0,"totalCards",e,"total_cards",e,"compreendidos",0,"revisar",0,"concluida",!1,"artigo_cp_numero",f.a],y.N,d)
a1.a=a0
v.Dt(a0)
f=v.c
f.toString
x=2
return A.b(A.ag(f,!1).al(A.bo(new C.dyf(a1,v,new Y.q5("todos",null,"Direito Penal",a2.w+", "+u+", "+a2.b,t,B.t,s,!1,D.cy2,null,null,null,null)),null,d)),$async$ZD)
case 2:if(v.c!=null)v.o5()
return A.k(null,w)}})
return A.l($async$ZD,w)},
ZH(){var x=0,w=A.m(y.H),v=this,u
var $async$ZH=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ag(u,!1).al(A.bo(new C.dyg(v),null,y.z)),$async$ZH)
case 2:if(v.c!=null)v.o5()
return A.k(null,w)}})
return A.l($async$ZH,w)},
agd(d,e,f,g,h,i,j,k,l){var x,w,v,u=null,t=A.r(22),s=A.r(22),r=A.r(22),q=A.ai(f.j(0.55),1),p=f.j(0.16),o=A.r(15)
o=A.w(u,A.an(h,f,u,u,u,27),B.h,u,u,new A.u(p,u,u,o,u,u,B.l),u,48,u,u,u,u,u,48)
p=A.a1(A.d(l,u,u,u,u,u,P.wC,u,u,u),1)
x=f.j(0.16)
w=A.r(99)
v=y.p
return A.b4(!1,B.H,!0,t,A.aG(!1,s,!0,A.w(u,A.x(A.a([A.G(A.a([o,B.U,p,A.w(u,A.d(j,u,u,u,u,u,A.ae(u,u,f,u,u,u,u,u,u,u,u,12.5,u,u,B.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.h,u,u,new A.u(x,u,u,w,u,u,B.l),u,u,u,u,N.kI,u,u,u)],v),B.i,u,B.d,B.e,0,u),B.avh,A.d(g,u,u,u,u,u,B.j8,u,u,u),B.z,A.d(k,u,u,u,u,u,D.ebj,u,u,u),B.J,A.G(A.a([A.d(d,u,u,u,u,u,A.ae(u,u,f,u,u,u,u,u,u,u,u,u,u,u,B.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),O.jQ,A.an(B.kL,f,u,u,u,18)],v),B.i,u,B.d,B.e,0,u)],v),B.n,u,B.d,B.e,0,B.j),B.h,u,u,new A.u(u,u,q,r,u,u,B.l),u,u,u,u,B.e5,u,u,u),u,!0,u,u,u,u,e,u,u,u,u,u,u,i,u,u,u,u,u,u,u),B.h,B.x,0,u,u,u,u,u,B.T)},
bET(d,e,f,g,h){var x=null,w=A.r(16),v=A.r(16),u=A.an(e,d,x,x,x,x),t=A.d(h,x,x,x,x,x,B.bl,x,x,x)
return A.b4(!1,B.H,!0,w,A.iy(!1,x,x,x,!0,x,x,x,!0,x,x,u,x,x,x,x,f,!1,x,x,new A.bk(v,B.A),x,x,A.d(g,x,x,x,x,x,x,x,x,x),x,t,B.kO,x),B.h,B.x,0,x,x,x,x,x,B.T)},
A(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="concluida",h="respostas",g="data_ultimo_acesso",f="dataUltimoAcesso",e=y.p,d=A.a([],e)
for(x=k.r,w=y.S,x=A.bQ(x,0,A.cu(5,"count",w),A.a5(x).c),v=x.$ti,x=new A.b8(x,x.gD(0),v.i("b8<at.E>")),u=y.f,v=v.i("at.E");x.t();){t=x.d
if(t==null)t=v.a(t)
s=J.Q(t)
r=J.E(s.h(t,i),!0)?"Quest\xf5es conclu\xeddas":"Quest\xf5es em andamento"
q=s.h(t,"acertos")
if(typeof q=="number")q=B.k.ab(q)
else{q=q==null?j:B.b.p(J.a0(q))
q=A.be(q==null?"":q,j)
if(q==null)q=0}p=s.h(t,"respondidas")
if(typeof p=="number")p=B.k.ab(p)
else{p=p==null?j:B.b.p(J.a0(p))
p=A.be(p==null?"":p,j)
if(p==null)p=0}o=u.b(s.h(t,h))?J.al(u.a(s.h(t,h))):0
o=Math.max(p,o)
p=s.h(t,g)
s=C.dQO(p==null?s.h(t,f):p)
p=new A.ao(16,16)
n=new A.ao(16,16)
m=A.an(B.nS,B.o,j,j,j,j)
r=A.d(r,j,j,j,j,j,B.bl,j,j,j)
d.push(new A.h0(A.iy(!1,j,j,j,!0,j,j,j,!0,j,j,m,j,j,j,j,new C.dyr(k,t),!1,j,j,new A.bk(new A.aC(n,n,n,n),B.A),j,j,A.d(""+q+" acertos em "+A.n(o)+" respondidas \xb7 "+s,j,j,j,j,j,j,j,j,j),j,r,B.kO,j),B.T,!1,0,B.x,j,j,j,j,!0,B.h,B.H,new A.aC(p,p,p,p),j))}for(x=k.w,x=A.bQ(x,0,A.cu(5,"count",w),A.a5(x).c),w=x.$ti,x=new A.b8(x,x.gD(0),w.i("b8<at.E>")),v=k.gaxf(),w=w.i("at.E");x.t();){u=x.d
if(u==null)u=w.a(u)
t=J.Q(u)
s=J.E(t.h(u,i),!0)?"Flashcards conclu\xeddos":"Flashcards revisados"
r=t.h(u,"compreendidos")
if(typeof r=="number")r=B.k.ab(r)
else{r=r==null?j:B.b.p(J.a0(r))
r=A.be(r==null?"":r,j)
if(r==null)r=0}q=t.h(u,"revisar")
if(typeof q=="number")q=B.k.ab(q)
else{q=q==null?j:B.b.p(J.a0(q))
q=A.be(q==null?"":q,j)
if(q==null)q=0}p=t.h(u,g)
u=C.dQO(p==null?t.h(u,f):p)
t=new A.ao(16,16)
p=new A.ao(16,16)
o=A.an(B.mu,B.cq,j,j,j,j)
s=A.d(s,j,j,j,j,j,B.bl,j,j,j)
d.push(new A.h0(A.iy(!1,j,j,j,!0,j,j,j,!0,j,j,o,j,j,j,j,v,!1,j,j,new A.bk(new A.aC(p,p,p,p),B.A),j,j,A.d(""+r+" compreendidos \xb7 "+q+" para revisar \xb7 "+u,j,j,j,j,j,j,j,j,j),j,s,B.kO,j),B.T,!1,0,B.x,j,j,j,j,!0,B.h,B.H,new A.aC(t,t,t,t),j))}if(k.gSz()!=null){x=k.gSz()
x.toString
x=E.lj(J.t(x,"tentativas"))>0}else x=!1
if(x)d.push(k.bET(B.an,B.co,k.gaxk(),k.gaLK(),"Li\xe7\xe3o do artigo"))
x=A.G(A.a([new A.dN(new C.dys(a0),"Voltar ao artigo",j),D.bbR],e),B.i,j,B.d,B.e,0,j)
w=k.d
w===$&&A.e()
w=A.d(w.ged()+" \xb7 C\xf3digo Penal\n"+k.d.b,j,j,j,j,j,G.axy,j,j,j)
v=B.an.j(0.12)
u=A.r(99)
t=A.ai(B.an.j(0.45),1)
x=A.a([x,new A.B(K.qW,w,j),B.a8,A.w(j,A.d(k.e?"Mesmo acervo das fun\xe7\xf5es Quest\xf5es, Flashcards e Li\xe7\xf5es":"Reserva embutida com os mesmos IDs do banco compartilhado",j,j,j,j,j,D.e3z,j,j,j),B.h,j,j,new A.u(v,j,t,u,j,j,B.l),j,j,j,K.qW,B.pb,j,j,j),B.aK,A.db(new C.dyt(k)),L.lL,D.epo,B.z],e)
if(k.f)x.push(S.h8)
else if(d.length===0)x.push(D.ewX)
else for(l=0;l<d.length;++l){w=A.a([d[l]],e)
if(l<d.length-1)w.push(B.Z)
B.c.v(x,w)}return A.bB(j,B.L,A.ck(!0,A.aO(new A.b7(D.aJY,A.by(!0,j,x,j,j,Z.DO,j,j,B.C,!1),j),j,j,j),B.W,!0),j,j,j)}}
var z=a.updateTypes(["a3<~>()","C(fB)","uF(A)","C(S<c,@>)","C(kN)","kN()","xc(A)","S<c,@>(fB)"])
C.dQP.prototype={
$1(d){return B.b.aV(B.m.q(d),2,"0")},
$S:33}
C.dTE.prototype={
$2(d,e){return C.dQR(e).ad(0,C.dQR(d))},
$S:104}
C.dyn.prototype={
$0(){var x,w,v,u,t,s=this.a,r=this.b
s.d=J.a5W(r.a,new C.dyl(s),new C.dym(s))
s.e=r.b
r=this.c
x=J.Q(r)
w=y.D
v=C.eup(w.a(x.h(r,1)),w.a(x.h(r,2)))
u=s.gbt2()
t=A.a5(v).i("X<1>")
v=A.I(new A.X(v,u,t),t.i("N.E"))
s.r=v
w=C.eup(w.a(x.h(r,3)),w.a(x.h(r,4)))
v=A.a5(w).i("X<1>")
w=A.I(new A.X(w,u,v),v.i("N.E"))
s.w=w
s.x=y.W.a(x.h(r,5))
s.f=!1},
$S:0}
C.dyl.prototype={
$1(d){return d.a===this.a.a.c},
$S:z+4}
C.dym.prototype={
$0(){var x=this.a.d
x===$&&A.e()
return x},
$S:z+5}
C.dyp.prototype={
$1(d){var x=J.Q(d),w=x.h(d,"sessao_id")
return E.hJ(w==null?x.h(d,"id"):w)!==this.a},
$S:19}
C.dyj.prototype={
$1(d){return this.a.h(0,d.a)===d.d},
$S:z+1}
C.dyk.prototype={
$1(d){var x,w=this,v=null,u=w.b
u.a.toString
x=u.d
x===$&&A.e()
return H.az0(!1,B.o,W.bXB(new C.dyi(w.a,u),v,v,w.c,v,w.e,x.e,!0,!1,!0,w.d,v),"Quest\xf5es")},
$S:z+2}
C.dyi.prototype={
$3(d,e,f){var x,w,v=this.a,u=A.c9(v.a,y.N,y.z)
u.n(0,"respostas",d)
u.n(0,"idx",e)
u.n(0,"concluida",f)
u.n(0,"respondidas",d.a)
x=this.b
w=x.d
w===$&&A.e()
w=w.e
u.n(0,"acertos",new A.X(w,new C.dyh(d),A.a5(w).i("X<1>")).gD(0))
u.n(0,"dataUltimoAcesso",new A.aF(Date.now(),0,!1).ck())
u.n(0,"data_ultimo_acesso",new A.aF(Date.now(),0,!1).ck())
v.a=u
x.Du(u)},
$S:569}
C.dyh.prototype={
$1(d){return this.a.h(0,d.a)===d.d},
$S:z+1}
C.dyo.prototype={
$1(d){var x=J.Q(d),w=x.h(d,"sessao_id")
return E.hJ(w==null?x.h(d,"id"):w)!==this.a},
$S:19}
C.dyf.prototype={
$1(d){var x,w=this.b
w.a.toString
x=w.d
x===$&&A.e()
return H.az0(!1,B.cq,U.eaB(new C.dye(this.a,w),this.c,null,x.f),"Flashcards")},
$S:z+2}
C.dye.prototype={
$4(d,e,f,g){var x=this.a,w=A.c9(x.a,y.N,y.z)
w.n(0,"cardsRevisados",d)
w.n(0,"cards_revisados",d)
w.n(0,"compreendidos",e)
w.n(0,"revisar",f)
w.n(0,"concluida",g)
w.n(0,"dataUltimoAcesso",new A.aF(Date.now(),0,!1).ck())
w.n(0,"data_ultimo_acesso",new A.aF(Date.now(),0,!1).ck())
x.a=w
this.b.Dt(w)},
$S:570}
C.dyg.prototype={
$1(d){var x=this.a,w=x.d
w===$&&A.e()
return new E.xc(w,x.gSz(),"Voltar ao artigo",null)},
$S:z+6}
C.dyr.prototype={
$0(){return this.a.NY(this.b)},
$S:0}
C.dys.prototype={
$0(){return M.oR(this.a,null)},
$S:0}
C.dyt.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=this.a,p=q.d
p===$&&A.e()
p=p.e.length
x=q.gbQS()
w=q.r
w=w.length===0?r:B.c.gM(w)
w=J.E(w==null?r:J.t(w,"concluida"),!1)?"Continuar quest\xf5es":"Come\xe7ar quest\xf5es"
x=q.agd(w,D.ffY,B.o,"Do conceitual ao aprofundamento, com coment\xe1rio da correta e de cada alternativa errada.",B.nS,new C.dyq(q),""+p,x,"Quest\xf5es")
p=q.agd("Revisar flashcards",D.fhI,B.cq,"Vire o cart\xe3o, marque compreendido ou revisar e acompanhe sua nota.",B.mu,q.gaxf(),""+q.d.f.length,q.gbQQ(),"Flashcards")
w=q.d.r.d.length
v=q.gaLK()
u=q.gSz()
u=E.lj(u==null?r:J.t(u,"tentativas"))>0?"Refazer li\xe7\xe3o":"Come\xe7ar li\xe7\xe3o"
t=[x,p,q.agd(u,D.fhh,B.an,"Trilha Lei Seca com completar, ligar ideias, classificar, organizar e ca\xe7a-palavra.",B.co,q.gaxk(),""+w+" exerc\xedcios",v,"Li\xe7\xe3o")]
if(e.b<760){q=y.p
p=A.a([],q)
for(s=0;s<3;++s){x=A.a([t[s]],q)
if(s<2)x.push(B.z)
B.c.v(p,x)}return A.x(p,B.i,r,B.d,B.e,0,B.j)}q=y.p
p=A.a([],q)
for(s=0;s<3;++s){x=A.a([new A.aR(1,B.O,t[s],r)],q)
if(s<2)x.push(B.U)
B.c.v(p,x)}return A.G(p,B.n,r,B.d,B.e,0,r)},
$S:134}
C.dyq.prototype={
$0(){var x=null,w=this.a,v=w.r
v=v.length===0?x:B.c.gM(v)
if(J.E(v==null?x:J.t(v,"concluida"),!1)){v=w.r
v=v.length===0?x:B.c.gM(v)}else v=x
return w.NY(v)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_1u,v=a._instance_0u
x(C,"f41","f26",7)
var u
w(u=C.aqw.prototype,"gbt2","bt3",3)
v(u,"gaxf","ZD",0)
v(u,"gaxk","ZH",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bD,[C.dQP,C.dyl,C.dyp,C.dyj,C.dyk,C.dyi,C.dyh,C.dyo,C.dyf,C.dye,C.dyg])
x(A.cn,[C.dTE,C.dyt])
w(C.Sl,A.R)
w(C.aqw,A.Z)
x(A.c3,[C.dyn,C.dym,C.dyr,C.dys,C.dyq])})()
A.bm(b.typeUniverse,JSON.parse('{"Sl":{"R":[],"h":[]},"aqw":{"Z":["Sl"]}}'))
var y=(function rtii(){var x=A.D
return{T:x("o<a3<@>>"),t:x("o<S<c,@>>"),s:x("o<c>"),p:x("o<h>"),D:x("K<S<c,@>>"),P:x("S<c,@>"),f:x("S<@,@>"),W:x("S<c,S<c,@>>"),q:x("+artigos,doBanco(K<kN>,C)"),N:x("c"),O:x("z<c>"),z:x("@"),S:x("p"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aJY=new A.aE(0,980,0,1/0)
D.els=new A.H("Praticar",null,G.awR,null,null,null,null,null,null,null,null)
D.bbR=new A.aR(1,B.O,D.els,null)
D.cer=x(["Conceitual"],y.s)
D.cy2=x(["conceitual"],y.s)
D.e3z=new A.v(!0,Q.fL,null,null,null,null,12.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebj=new A.v(!0,null,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.epo=new A.H("Seu hist\xf3rico neste artigo",null,B.jR,null,null,null,null,null,null,null,null)
D.ewX=new A.H("Nenhuma pr\xe1tica ainda. Sua nota e suas tentativas v\xe3o aparecer aqui.",null,B.j8,null,null,null,null,null,null,null,null)
D.ffY=new A.z("praticar-artigo-questoes",y.O)
D.fhh=new A.z("praticar-artigo-licao",y.O)
D.fhI=new A.z("praticar-artigo-flashcards",y.O)})()};
(a=>{a["bQ2j5ahGjh4wLMibKFtj9GQpPfk="]=a.current})($__dart_deferred_initializers__);