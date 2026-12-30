((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,U,V,W,X,Y,Z,H,M,A_,A0,A1,A2,N,O,K,A3,A4,A5,A6,E,F,I,A={
xC(d){var w=d==null?null:C.b.p(J.a_(d))
return w==null?"":w},
eVc(d){return A.eaI(d)},
eaI(d){var w,v,u,t,s,r,q,p,o,n,m,l="gabarito_comentado",k=x.N,j=B.J(k,k)
for(k=J.Q(d),w=0;w<5;++w){v=Ah.Q_[w]
u=k.h(d,"alt_"+v)
t=u==null?null:C.b.p(J.a_(u))
if(t==null)t=""
if(t.length!==0)j.n(0,v,t)}u=A.xC(k.h(d,"gabarito_oficial"))
u=B.V("[a-e]",!0,!1,!1,!1).bq(u.toLowerCase())
v=u==null?null:u.b[0]
if(v==null)v=""
s=A.xC(k.h(d,l)).length!==0?A.xC(k.h(d,l)):A.xC(k.h(d,"comentario_ia"))
u=A.xC(k.h(d,"id"))
r=A.xC(k.h(d,"enunciado"))
q=A.xC(k.h(d,"disciplina"))
p=A.xC(k.h(d,"assunto")).length!==0?A.xC(k.h(d,"assunto")):A.xC(k.h(d,"tema_central"))
o=A.xC(k.h(d,"banca"))
n=k.h(d,"ano")
n=typeof n=="number"?C.k.ab(n):B.ba(A.xC(n),null)
m=k.h(d,"audio_url")
if(m==null)m=k.h(d,"audio_comentado_url")
m=A.xC(m==null?k.h(d,"comentario_audio_url"):m)
B.c7(k.h(d,"audio_duracao_segundos"))
return new A.m7(u,r,j,v,s,q,p,o,n,m)},
b5y(d){return A.eXT(d)},
eXT(d){var w=0,v=B.m(x._),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$b5y=B.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(d.c.a>=2){u=d
w=1
break}o=d.a
n=$.a4N.H(0,o)
if(n!=null){$.a4N.n(0,o,n)
u=n
w=1
break}t=4
r=new A.dOY(d)
q=null
t=8
w=11
return B.b(r.$1("id,disciplina,assunto,tema_central,ano,banca,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,gabarito_comentado,comentario_ia,audio_url,audio_duracao_segundos"),$async$b5y)
case 11:q=f
t=4
w=10
break
case 8:t=7
k=s.pop()
w=12
return B.b(r.$1("id,disciplina,assunto,tema_central,ano,banca,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,gabarito_comentado,comentario_ia"),$async$b5y)
case 12:q=f
w=10
break
case 7:w=4
break
case 10:if(!x.j.b(q)||J.bB(q)){u=null
w=1
break}p=A.eaI(B.bQ(x.f.a(J.ek(q)),x.N,x.z))
$.a4N.n(0,o,p)
for(o=B.N($.a4N).i("bo<1>");$.a4N.a>24;){l=new B.bo($.a4N,o).gT(0)
if(!l.t())B.ay(B.d7())
$.a4N.H(0,l.gC(0))}u=p
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$b5y,v)},
b5J(d,e){return A.eYq(d,e,e)},
eYq(d,e,f){var w=0,v=B.m(f),u,t=2,s=[],r,q,p
var $async$b5J=B.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return B.b(d.$1("id,disciplina,assunto,tema_central,ano,banca,enunciado,gabarito_oficial,audio_url,audio_duracao_segundos"),$async$b5J)
case 7:r=h
u=r
w=1
break
t=2
w=6
break
case 4:t=3
p=s.pop()
r=d.$1("id,disciplina,assunto,tema_central,ano,banca,enunciado,gabarito_oficial")
u=r
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$b5J,v)},
eut(d){var w=x.s,v=B.a([],w),u=d.w
if(u.length!==0)v.push(u)
u=d.x
if(u!=null)v.push(B.n(u))
v.push("gabarito "+d.d.toUpperCase())
v.push(E.b7M(d.gas6()).a)
return C.c.a5(B.a([C.c.a5(v," \xb7 "),d.b],w),"\n")},
eRx(){return new A.M1(null)},
dOu(d,e,f,g,h,i,j,k){return B.ag(d,!1).al(B.bm(new A.dOz(e,k,g,h,f,i,j),new B.fB("atalho-"+e,null),x.H))},
etE(d){var w,v,u,t,s,r
for(w=d.toLowerCase().split(""),v=w.length,u=0,t="";u<v;++u){s=w[u]
r=C.o_.h(0,s)
t+=r==null?s:r}return t.charCodeAt(0)==0?t:t},
pU:function pU(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
m7:function m7(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
dOY:function dOY(d){this.a=d},
M1:function M1(d){this.a=d},
aqD:function aqD(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.c=_.a=_.z=_.y=_.x=_.w=null},
dC1:function dC1(d){this.a=d},
dC0:function dC0(d,e){this.a=d
this.b=e},
dBH:function dBH(d,e){this.a=d
this.b=e},
dBI:function dBI(d,e){this.a=d
this.b=e},
dBJ:function dBJ(d,e){this.a=d
this.b=e},
dBO:function dBO(d,e){this.a=d
this.b=e},
dBP:function dBP(d){this.a=d},
dBQ:function dBQ(d){this.a=d},
dBR:function dBR(d,e){this.a=d
this.b=e},
dBL:function dBL(d){this.a=d},
dBM:function dBM(d,e){this.a=d
this.b=e},
dBK:function dBK(){},
dBN:function dBN(d){this.a=d},
dBT:function dBT(d){this.a=d},
dBV:function dBV(d){this.a=d},
dBW:function dBW(d){this.a=d},
dBX:function dBX(d){this.a=d},
dBU:function dBU(d){this.a=d},
dBZ:function dBZ(d,e){this.a=d
this.b=e},
dBY:function dBY(d,e,f){this.a=d
this.b=e
this.c=f},
dBS:function dBS(d,e){this.a=d
this.b=e},
dC_:function dC_(d){this.a=d},
dBF:function dBF(d,e){this.a=d
this.b=e},
dBE:function dBE(d){this.a=d},
dBG:function dBG(d,e){this.a=d
this.b=e},
dBD:function dBD(d){this.a=d},
aTV:function aTV(d,e){this.c=d
this.a=e},
ctA:function ctA(d,e){this.a=d
this.b=e},
ctz:function ctz(d){this.a=d},
D8:function D8(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aqb:function aqb(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=""
_.x=!0
_.Q=_.z=_.y=!1
_.as=h
_.at=i
_.c=_.a=_.ax=null},
dlB:function dlB(d){this.a=d},
dlA:function dlA(d,e){this.a=d
this.b=e},
dle:function dle(d,e){this.a=d
this.b=e},
dlf:function dlf(d,e){this.a=d
this.b=e},
dlg:function dlg(d,e){this.a=d
this.b=e},
dli:function dli(d){this.a=d},
dlj:function dlj(d){this.a=d},
dlk:function dlk(d,e,f){this.a=d
this.b=e
this.c=f},
dll:function dll(){},
dlm:function dlm(d,e){this.a=d
this.b=e},
dln:function dln(d){this.a=d},
dlo:function dlo(d){this.a=d},
dlh:function dlh(d,e){this.a=d
this.b=e},
dlc:function dlc(d){this.a=d},
dld:function dld(d,e){this.a=d
this.b=e},
dlb:function dlb(d){this.a=d},
dla:function dla(d,e,f){this.a=d
this.b=e
this.c=f},
dlx:function dlx(d){this.a=d},
dly:function dly(d){this.a=d},
dlw:function dlw(d,e){this.a=d
this.b=e},
dlz:function dlz(d){this.a=d},
dlr:function dlr(d){this.a=d},
dls:function dls(d){this.a=d},
dlt:function dlt(){},
dlv:function dlv(){},
dlu:function dlu(d,e){this.a=d
this.b=e},
dlp:function dlp(d,e){this.a=d
this.b=e},
dlq:function dlq(d,e){this.a=d
this.b=e},
aTT:function aTT(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
dOz:function dOz(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
UF:function UF(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b0S:function b0S(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cWI:function cWI(d){this.a=d},
cWJ:function cWJ(d){this.a=d},
cWK:function cWK(d){this.a=d},
cWl:function cWl(d,e){this.a=d
this.b=e},
cWL:function cWL(d,e){this.a=d
this.b=e},
cWk:function cWk(d,e){this.a=d
this.b=e},
pp:function pp(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Az:function Az(d,e,f){this.a=d
this.b=e
this.c=f},
bFt:function bFt(){}},D,A7,A8,A9,Aa,Ab,Ac,P,Q,L,R,Ad,S,Ae,T,Af,G,Ag,Ah,Ai,Aj,Ak,Al,Am
J=c[1]
B=c[0]
C=c[2]
U=c[538]
V=c[930]
W=c[1012]
X=c[235]
Y=c[225]
Z=c[571]
H=c[264]
M=c[272]
A_=c[890]
A0=c[253]
A1=c[270]
A2=c[542]
N=c[216]
O=c[726]
K=c[445]
A3=c[431]
A4=c[321]
A5=c[749]
A6=c[889]
E=c[154]
F=c[887]
I=c[1011]
A=a.updateHolder(c[19],A)
D=c[992]
A7=c[1013]
A8=c[442]
A9=c[837]
Aa=c[465]
Ab=c[537]
Ac=c[854]
P=c[708]
Q=c[252]
L=c[289]
R=c[242]
Ad=c[223]
S=c[178]
Ae=c[637]
T=c[294]
Af=c[358]
G=c[895]
Ag=c[385]
Ah=c[684]
Ai=c[859]
Aj=c[282]
Ak=c[460]
Al=c[931]
Am=c[888]
A.pU.prototype={
gaq(){return this.b}}
A.m7.prototype={
gas6(){var w=this.f.toLowerCase()
if(C.b.k(w,"constitucional")||C.b.k(w,"penal")||C.b.k(w,"processo civil"))return 3
if(C.b.k(w,"empresarial"))return 1
return 2}}
A.M1.prototype={
J(){var w=null
return new A.aqD(new B.cq(C.b_,$.aA()),B.jF(!0,w,!0,!0,w,w,!1),B.iD(0,!0,w,w))}}
A.aqD.prototype={
galE(){var w=this.x
return w==null?this.x=D.Qw:w},
gbum(){var w=this.z
return w==null?this.z=B.ar(x.N):w},
a2(){this.a7()
E.IW("questoes-comentadas").b6(new A.dC1(this),x.P)},
a_7(d){return this.bgB(d)},
bgB(d){var w=0,v=B.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$a_7=B.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:p=s.gbum()
o=B.ct(p,x.N)
n=d.a
if(!o.H(0,n))o.E(0,n)
s.l(new A.dBH(s,o))
u=3
w=6
return B.b(E.Bj("questoes-comentadas",n,p),$async$a_7)
case 6:r=f
if(s.c!=null)s.l(new A.dBI(s,r))
u=1
w=5
break
case 3:u=2
m=t.pop()
if(s.c!=null)s.l(new A.dBJ(s,p))
w=5
break
case 2:w=1
break
case 5:return B.k(null,v)
case 1:return B.j(t.at(-1),v)}})
return B.l($async$a_7,v)},
m(){var w=this,v=w.w
if(v!=null)v.V(0)
v=w.d
v.a4$=$.aA()
v.X$=0
w.e.m()
w.f.m()
w.a_()},
al_(d){var w,v=this
v.l(new A.dBO(v,d))
w=v.w
if(w!=null)w.V(0)
if(C.b.p(d).length<2){v.l(new A.dBP(v))
return}v.l(new A.dBQ(v))
v.w=B.cD(C.eu,new A.dBR(v,d))},
A(a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="questoes-comentadas-audio",a1="Buscar quest\xe3o, assunto ou banca",a2=C.b.p(e.r).toLowerCase(),a3=x.G,a4=B.I(new B.X(D.Fj,new A.dBT(a2),a3),a3.i("M.E"))
a3=e.f
w=A1.JX(A0.a5c(new A.dBU(e),new A.dBV(e),new A.dBW(e),new A.dBX(e)),e.d,e.e,a1,"Busca s\xf3 das Quest\xf5es Comentadas",a0,C.dQ,C.xE,"Ou\xe7a a quest\xe3o, o gabarito e o coment\xe1rio de cada alternativa.","assets/images/questoes-comentadas-painel.webp",e.gakZ(),d,!1,"Quest\xf5es","Comentadas")
v=x.p
u=B.a([],v)
if(a2.length!==0){t=B.a([],v)
s=e.y
if(s===!0)C.c.v(t,B.a([D.b9T,C.Z],v))
if(e.galE().length!==0){s=B.a([D.eyl,C.z],v)
for(r=e.galE(),q=r.length,p=x.O,o=x.s,n=x.N,m=0;m<r.length;r.length===q||(0,B.K)(r),++m){l=r[m]
k=B.a([],o)
j=l.f
if(j.length!==0)k.push(j)
j=l.r
if(j.length!==0)k.push(j)
i=C.c.a5(k," \xb7 ")
k=i.length===0?"Quest\xe3o comentada":i
j=A.eut(l)
if(C.b.p(l.y).length===0){h=l.b
if(B.dg(h,"cerca el\xe9trica",0))h=B.dg(h,"Jaime",0)
else h=!1}else h=!0
g=e.z
if(g==null)g=e.z=B.ar(n)
f=l.a
C.c.v(s,B.a([new H.nB(k,j,C.dQ,h,!1,d,new A.dBY(e,a5,l),g.k(0,f),new A.dBZ(e,l),d,d,d,new B.z("questoes-busca-"+f,p),new B.z("questoes-busca-favorito-"+f,p),56,d),C.M],v))}s.push(C.a8)
C.c.v(t,s)}s=e.y
if(s!==!0&&e.galE().length===0&&a4.length===0)t.push(D.dmF)
C.c.v(u,t)}if(a4.length!==0){t=B.a([D.eyi,C.z],v)
for(s=a4.length,m=0;m<a4.length;a4.length===s||(0,B.K)(a4),++m)C.c.v(t,B.a([new A.aTV(a4[m],d),C.Z],v))
C.c.v(u,t)}return B.bE(d,C.L,new B.aL(C.Q,d,C.X,C.u,B.a([B.bw(!0,d,B.a([w,new B.B(F.Nk,B.w(u,C.as,d,C.d,C.e,0,C.j),d)],v),a3,d,F.MW,d,d,C.C,!1),R.I1(a0,C.bw,320,new A.dC_(e),d,a1,a3)],v),d),d,d,d)},
tF(d){return this.bdk(d)},
bdk(d){var w=0,v=B.m(x.H),u=this,t,s,r,q
var $async$tF=B.i(function(e,f){if(e===1)return B.j(f,v)
for(;;)switch(w){case 0:case 2:switch(d){case"desempenho":w=4
break
case"favoritos":w=5
break
case"recentes":w=6
break
case"alta":w=7
break
default:w=3
break}break
case 4:t=u.c
t.toString
s=B.a([new N.eJ("10 mat\xe9rias","Quest\xe3o, gabarito e coment\xe1rio de cada alternativa.",C.d3,null,null)],x.Y)
for(r=0;r<10;++r){q=D.Fj[r]
s.push(new N.eJ(q.b,q.c,q.r,q.f,new A.dBF(u,q)))}w=8
return B.b(A.dOu(t,"questoes-comentadas-desempenho",C.dQ,"N\xfameros reais desta fun\xe7\xe3o.",C.f7,s,"","Desempenho"),$async$tF)
case 8:w=3
break
case 5:t=u.c
t.toString
w=9
return B.b(A.dOu(t,"questoes-comentadas-favoritos",C.dQ,"O que voc\xea marcou para voltar depois.",C.cj,O.Qx,"Nenhum favorito ainda. Favorite um item e ele aparece aqui.","Favoritos"),$async$tF)
case 9:w=3
break
case 6:t=u.c
t.toString
w=10
return B.b(A.dOu(t,"questoes-comentadas-recentes",C.dQ,"O que voc\xea abriu por \xfaltimo aqui.",C.e6,O.Qx,"Nada recente ainda. Comece por Em Alta.","Recentes"),$async$tF)
case 10:w=3
break
case 7:t=u.c
t.toString
s=B.a([],x.Y)
for(r=0;r<10;++r){q=D.Fj[r]
s.push(new N.eJ(q.b,q.c,q.r,q.f,new A.dBG(u,q)))}w=11
return B.b(A.dOu(t,"questoes-comentadas-em-alta",C.dQ,"Comece pelo mais importante.",C.dX,s,"","Em Alta"),$async$tF)
case 11:w=3
break
case 3:return B.k(null,v)}})
return B.l($async$tF,v)}}
A.aTV.prototype={
A(d){var w=null,v=this.c,u=x.p
return B.b4(!1,C.H,!0,B.q(16),B.aG(!1,B.q(16),!0,new B.B(C.b7,B.G(B.a([new B.aa(48,48,B.an(v.r,v.f,w,w,w,26),w),C.U,B.a1(B.w(B.a([B.d(v.b,w,w,w,w,w,Ai.UY,w,w,w),C.aN,B.d(v.c,w,w,w,w,w,A5.Jh,w,w,w),Af.fk,new E.a0u(v.e,w)],u),C.n,w,C.d,C.e,0,C.j),1),P.jE],u),C.i,w,C.d,C.e,0,w),w),w,!0,w,w,w,w,new B.z("questoes-comentadas-categoria-"+v.a,x.O),w,w,w,w,w,w,new A.ctA(this,d),w,w,w,w,w,w,w),C.h,C.y,0,w,w,w,w,w,C.T)}}
A.D8.prototype={
J(){var w=null,v=B.iD(0,!0,w,w)
return new A.aqb(v,new B.cq(C.b_,$.aA()),B.jF(!0,w,!0,!0,w,w,!1),B.a([],x.y),I.Se,B.ar(x.N))}}
A.aqb.prototype={
a2(){var w,v=this
v.a7()
v.d.ai(0,v.gbhq())
E.IW("questoes-comentadas").b6(new A.dlB(v),x.P)
w=v.a.d
if(w.length!==0){v.w=w
v.e.sd8(0,w)}v.Db(!0)},
a4q(d){return this.bgy(d)},
bgy(d){var w=0,v=B.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$a4q=B.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:p=s.at
o=B.ct(p,x.N)
n=d.a
if(!o.H(0,n))o.E(0,n)
s.l(new A.dle(s,o))
u=3
w=6
return B.b(E.Bj("questoes-comentadas",n,p),$async$a4q)
case 6:r=f
if(s.c!=null)s.l(new A.dlf(s,r))
u=1
w=5
break
case 3:u=2
m=t.pop()
if(s.c!=null)s.l(new A.dlg(s,p))
w=5
break
case 2:w=1
break
case 5:return B.k(null,v)
case 1:return B.j(t.at(-1),v)}})
return B.l($async$a4q,v)},
m(){var w=this,v=w.ax
if(v!=null)v.V(0)
v=w.e
v.a4$=$.aA()
v.X$=0
w.f.m()
w.d.m()
w.a_()},
bhr(){var w,v=this,u=v.d.f
if(u.length===0||v.y||v.Q)return
w=C.c.gde(u).at
w.toString
u=C.c.gde(u).Q
u.toString
if(w>u-600)v.bOa()},
Db(d){return this.bmn(d)},
bOa(){return this.Db(!1)},
bmn(d){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$Db=B.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(d)r.l(new A.dli(r))
else r.l(new A.dlj(r))
t=4
q=r.a.c
p=q.d
o=C.b.p(r.w)
k=r.r
n=k.length
w=7
return B.b(A.b5J(new A.dlk(p,o,n),x.D),$async$Db)
case 7:m=f
j=J.dA(m,x.a)
j=new B.ab(j,A.fae(),B.N(j).i("ab<b7.E,m7>")).bI(0,new A.dll())
i=B.I(j,j.$ti.i("M.E"))
l=i
if(r.c==null){w=1
break}r.l(new A.dlm(r,l))
if(d&&r.a.e&&k.length!==0)$.aO.p1$.push(new A.dln(r))
t=2
w=6
break
case 4:t=3
g=s.pop()
if(r.c==null){w=1
break}r.l(new A.dlo(r))
w=6
break
case 3:w=2
break
case 6:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$Db,v)},
al_(d){var w=this.ax
if(w!=null)w.V(0)
this.ax=B.cD(C.eu,new A.dlh(this,d))},
aKo(d){var w,v=null,u=new B.dz(d,$.aA()),t=x.H
A.b5y(d).b6(new A.dlc(u),t)
w=this.c
w.toString
B.dL(Am.nr,v,new A.dld(this,u),v,w,!0,!0,!0,A3.dK,v,v,!1,!1,t).eQ(u.gev())},
A(d){var w=this,v=null,u="Buscar tema, assunto ou banca",t=w.a.c,s=w.d,r=t.f,q=x.p
return B.bE(v,C.L,new B.aL(C.Q,v,C.X,C.u,B.a([L.oh(v,s,v,v,B.a([new L.dk(new B.B(new B.P(8,B.ad(d,C.bz,x.w).w.r.b+8,16,0),B.G(B.a([new B.dQ(new A.dlx(d),"Voltar",v),B.a1(new M.oD(t.b,t.c,t.r,r,v),1)],q),C.i,v,C.d,C.e,0,v),v),v),new L.dk(new B.B(Ag.ed,H.ut(D.fh7,v,w.e,r,u,w.f,w.gakZ(),v),v),v),new L.dk(new B.B(W.yk,new Y.Er(w.as.b,r,new A.dly(w),I.aai,"questoes-comentadas-audio-ordenar",v),v),v),w.bOb()],q)),R.I1("questoes-comentadas-audio-lista",r,180,new A.dlz(w),v,u,s),Ad.a7p(D.fkS,r,24,s)],q),v),v,v,v)},
bOb(){var w,v,u,t=this,s=null
if(t.x)return D.dVU
if(t.z)return S.a0_(B.aQ(B.w(B.a([C.EP,C.z,D.etn,C.a8,B.cE(C.cL,s,new A.dlr(t),s)],x.p),C.i,s,C.d,C.F,0,C.j),s,s,s),!1)
switch(t.as.a){case 2:w=t.r
v=B.a3(w).i("X<1>")
w=B.I(new B.X(w,new A.dls(t),v),v.i("M.E"))
break
case 1:w=B.I(t.r,x.L)
C.c.bg(w,new A.dlt())
break
case 0:w=t.r
break
default:w=s}v=w.length
if(v===0)return S.a0_(B.aQ(B.d(t.as===I.zS?"Nenhum favorito ainda. Toque no cora\xe7\xe3o de uma quest\xe3o para ela aparecer aqui.":"Nenhuma quest\xe3o comentada encontrada.",s,s,s,s,s,C.bQ,C.I,s,s),s,s,s),!1)
u=t.y?1:0
return new B.iE(F.uG,X.Fv(new A.dlu(t,w),v+u,s,new A.dlv()),s)}}
A.aTT.prototype={
A(d){var w=this,v=null,u=w.e,t=u?w.f.j(0.16):C.y,s=B.q(12),r=u?B.ai(w.f.j(0.55),1):v,q=u?w.f:C.d1,p=x.p
q=B.a([B.v(C.v,B.d(w.c.toUpperCase(),v,v,v,v,v,Al.Vj,v,v,v),C.h,v,v,new B.t(q,v,v,v,v,v,C.ag),v,26,v,v,v,v,v,26),C.ae,B.a1(new T.jI(B.d(w.d,v,v,v,v,v,D.e0Z,v,v,v),v),1)],p)
if(u)C.c.v(q,B.a([C.N,B.an(C.dV,w.f,v,v,v,20)],p))
return B.v(v,B.G(q,C.n,v,C.d,C.e,0,v),C.h,v,v,new B.t(t,v,r,s,v,v,C.l),v,v,v,v,C.hy,v,v,v)}}
A.UF.prototype={
J(){return new A.b0S(new B.cq(C.b_,$.aA()))},
gaq(){return this.d}}
A.b0S.prototype={
m(){var w=this.d
w.a4$=$.aA()
w.X$=0
this.a_()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.etE(C.b.p(n.e)),k=n.a
if(l.length===0)w=k.w
else{k=k.w
v=B.a3(k).i("X<1>")
w=B.I(new B.X(k,new A.cWI(l),v),v.i("M.E"))}k=n.a
v=k.c
u=x.O
t=x.p
k=B.a([new B.dQ(new A.cWJ(d),"Voltar",new B.z("voltar-tela-atalho-"+v,u)),C.U,B.an(k.f,k.r,m,m,m,28),C.ae,B.a1(B.d(k.d,m,1,C.x,m,m,C.km,m,m,m),1)],t)
s=n.a.w.length
if(s!==0)k.push(B.d(""+w.length+" de "+s,m,m,m,m,m,F.UQ,m,m,m))
k=B.G(k,C.i,m,C.d,C.e,0,m)
s=n.a
r=B.d(s.e,m,m,m,m,m,A6.AQ,m,m,m)
q=s.d
p=s.r
p=H.ut(new B.z("busca-tela-atalho-"+s.c,u),m,n.d,p,"Buscar em "+q,m,new A.cWK(n),m)
o=w.length
if(o===0){if(s.w.length===0){s=s.x
if(s.length===0)s="Nada aqui ainda."}else s='Nada encontrado para "'+C.b.p(n.e)+'" em '+q+". Limpe a busca para ver tudo."
s=new B.B(K.yq,B.d(s,m,m,m,m,m,A_.Jg,C.I,m,m),m)}else s=B.jR(!0,m,m,new A.cWL(n,w),o,m,m,m,K.yp,m,m,C.C)
return B.bE(m,C.L,B.cp(!0,B.aQ(new B.b8(C.i7,B.w(B.a([new B.B(K.uH,k,m),new B.B(K.uJ,r,m),new B.B(K.uI,p,m),B.a1(s,1)],t),C.n,m,C.d,C.e,0,C.j),m),m,m,m),C.W,!0),m,m,new B.z("tela-atalho-aprenda-audio-"+v,u))}}
A.pp.prototype={
gaZu(){return this.c!=null}}
A.Az.prototype={}
A.bFt.prototype={
gaq(){return"OAB 13 \xb7 Quest\xe3o 61 \xb7 Direito Penal"}}
var z=a.updateTypes(["D8(A)","C(m7)","~(c)","C(pU)","~()","bC(m7?)","es<m7>(A)","wY(A,m7,h?)","p(m7,m7)","UF(A)","C(eJ)","m7(U<c,@>)"])
A.dOY.prototype={
$1(d){var w=$.b3().b
w===$&&B.e()
return w.a1("questoes").av(0,d).a8("id",this.a.a).c4(1).aB(0,C.bd)},
$S:1660}
A.dC1.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new A.dC0(w,d))},
$S:294}
A.dC0.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.dBH.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.dBI.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.dBJ.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.dBO.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.dBP.prototype={
$0(){var w=this.a
w.x=D.Qw
w.y=!1},
$S:0}
A.dBQ.prototype={
$0(){return this.a.y=!0},
$S:0}
A.dBR.prototype={
$0(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$$0=B.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.b
n=C.b.p(o)
m=B.V("[%(),*]",!0,!1,!1,!1)
q=C.b.p(B.a4(n,m," "))
w=7
return B.b(A.b5J(new A.dBL(q),x.D),$async$$0)
case 7:p=e
n=r.a
if(n.c==null||n.r!==o){w=1
break}n.l(new A.dBM(n,p))
t=2
w=6
break
case 4:t=3
k=s.pop()
o=r.a
if(o.c!=null&&o.r===r.b)o.l(new A.dBN(o))
w=6
break
case 3:w=2
break
case 6:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$$0,v)},
$S:2}
A.dBL.prototype={
$1(d){var w,v=$.b3().b
v===$&&B.e()
w=this.a
return v.a1("questoes").av(0,d).jb(y.b).jb("enunciado.ilike.%"+w+"%,assunto.ilike.%"+w+"%,tema_central.ilike.%"+w+"%,disciplina.ilike.%"+w+"%,banca.ilike.%"+w+"%").c4(30).aB(0,C.bd)},
$S:327}
A.dBM.prototype={
$0(){var w,v,u,t,s,r=this.a,q=B.a([],x.y)
for(v=J.af(this.b),u=x.f,t=x.N,s=x.z;v.t();){w=v.gC(v)
J.b6(q,A.eaI(B.bQ(u.a(w),t,s)))}q=q
v=B.a3(q).i("X<1>")
q=B.I(new B.X(q,new A.dBK(),v),v.i("M.E"))
r.x=q
r.y=!1},
$S:0}
A.dBK.prototype={
$1(d){return d.b.length!==0&&d.d.length!==0},
$S:z+1}
A.dBN.prototype={
$0(){var w=this.a
w.x=D.Qw
w.y=!1},
$S:0}
A.dBT.prototype={
$1(d){var w=this.a
return w.length===0||C.b.k(d.b.toLowerCase(),w)||C.b.k(d.c.toLowerCase(),w)},
$S:z+3}
A.dBV.prototype={
$0(){return this.a.tF("alta")},
$S:0}
A.dBW.prototype={
$0(){return this.a.tF("favoritos")},
$S:0}
A.dBX.prototype={
$0(){return this.a.tF("recentes")},
$S:0}
A.dBU.prototype={
$0(){return this.a.tF("desempenho")},
$S:0}
A.dBZ.prototype={
$0(){return this.a.a_7(this.b)},
$S:0}
A.dBY.prototype={
$0(){return B.ag(this.b,!1).al(B.bm(new A.dBS(this.a,this.c),null,x.z))},
$S:0}
A.dBS.prototype={
$1(d){var w=C.c.gN(D.Fj),v=this.b.r
return new A.D8(w,v.length!==0?v:this.a.r,!0,null)},
$S:z+0}
A.dC_.prototype={
$0(){var w=this.a
return Q.An(w.f,w.e)},
$S:0}
A.dBF.prototype={
$0(){var w=this.a.c
w.toString
return B.ag(w,!1).al(B.bm(new A.dBE(this.b),null,x.z))},
$S:0}
A.dBE.prototype={
$1(d){return new A.D8(this.a,"",!1,null)},
$S:z+0}
A.dBG.prototype={
$0(){var w=this.a.c
w.toString
return B.ag(w,!1).al(B.bm(new A.dBD(this.b),null,x.z))},
$S:0}
A.dBD.prototype={
$1(d){return new A.D8(this.a,"",!1,null)},
$S:z+0}
A.ctA.prototype={
$0(){return B.ag(this.b,!1).al(B.bm(new A.ctz(this.a),null,x.z))},
$S:0}
A.ctz.prototype={
$1(d){return new A.D8(this.a.c,"",!1,null)},
$S:z+0}
A.dlB.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new A.dlA(w,d))},
$S:294}
A.dlA.prototype={
$0(){return this.a.at=this.b},
$S:0}
A.dle.prototype={
$0(){return this.a.at=this.b},
$S:0}
A.dlf.prototype={
$0(){return this.a.at=this.b},
$S:0}
A.dlg.prototype={
$0(){return this.a.at=this.b},
$S:0}
A.dli.prototype={
$0(){var w=this.a
w.x=!0
w.Q=w.z=!1
C.c.a9(w.r)},
$S:0}
A.dlj.prototype={
$0(){return this.a.y=!0},
$S:0}
A.dlk.prototype={
$1(d){var w,v,u,t=$.b3().b
t===$&&B.e()
w=t.a1("questoes").av(0,d)
w=w.jb(y.b)
t=this.a
if(t!=null){u=w
w=B.jT(u.ez(u.eB("disciplina","ilike."+("%"+t+"%"))),u.$ti.c)}t=this.b
if(t.length!==0){u=B.V("[%(),*]",!0,!1,!1,!1)
v=C.b.p(B.a4(t,u," "))
if(J.am(v)!==0)w=w.jb("enunciado.ilike.%"+B.n(v)+"%,assunto.ilike.%"+B.n(v)+"%,tema_central.ilike.%"+B.n(v)+"%,banca.ilike.%"+B.n(v)+"%")}t=this.c
return J.egK(w,"id").cO(t,t+50-1).aB(0,C.ds)},
$S:327}
A.dll.prototype={
$1(d){return d.b.length!==0&&d.d.length!==0},
$S:z+1}
A.dlm.prototype={
$0(){var w=this.a,v=this.b
C.c.v(w.r,v)
w.Q=v.length<50
w.y=w.x=!1},
$S:0}
A.dln.prototype={
$1(d){var w=this.a
if(w.c!=null)w.aKo(C.c.gN(w.r))},
$S:5}
A.dlo.prototype={
$0(){var w=this.a
w.z=w.r.length===0
w.y=w.x=!1},
$S:0}
A.dlh.prototype={
$0(){var w=this.a
w.w=this.b
w.Db(!0)},
$S:0}
A.dlc.prototype={
$1(d){if(d!=null)this.a.sB(0,d)},
$S:z+5}
A.dld.prototype={
$1(d){return new B.es(this.b,new A.dlb(this.a),null,null,x.R)},
$S:z+6}
A.dlb.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p=null,o="cerca el\xe9trica",n="Jaime",m=B.ad(d,C.Y,x.w).w,l=B.aQ(B.v(p,p,C.h,p,p,new B.t(Aa.dR,p,p,B.q(999),p,p,C.l),p,5,p,p,p,p,p,44),p,p,p),k=B.a([],x.s),j=e.f
if(j.length!==0)k.push(j)
j=e.w
if(j.length!==0)k.push(j)
j=e.x
if(j!=null)k.push(B.n(j))
j=this.a
k=B.d(C.c.a5(k," \xb7 "),p,p,p,p,p,B.ae(p,p,j.a.c.f,p,p,p,p,p,p,p,p,12.5,p,p,C.q,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
w=e.b
v=x.p
u=B.a([new T.jI(B.d(w,p,p,p,p,p,F.UZ,p,p,p),p),C.J],v)
t=e.c
if(t.a<2)u.push(D.b9U)
for(t=new B.bx(t,B.N(t).i("bx<1,2>")).gT(0),s=e.d;t.t();){r=t.d
q=r.a
C.c.v(u,B.a([new A.aTT(q,r.b,q===s,j.a.c.f,p),C.M],v))}u.push(C.M)
u.push(B.d("Gabarito: "+s.toUpperCase(),p,p,p,p,p,B.ae(p,p,j.a.c.f,p,p,p,p,p,p,p,p,14,p,p,C.q,p,p,!0,p,p,p,p,p,p,p,p),p,p,p))
t=e.e
if(t.length!==0)C.c.v(u,B.a([C.Z,D.efW,C.ai,B.d(t,p,p,p,p,p,D.ecW,p,p,p)],v))
l=B.a([l,C.J,k,C.z,new B.bS(1,C.aq,B.dp(B.w(u,C.n,p,C.d,C.e,0,C.j),p,C.E,p,p,p,p,!1,C.C),p),C.bx],v)
k=C.b.p(e.y).length===0
if(k)u=C.b.k(w,o)&&C.b.k(w,n)
else u=!0
if(u)C.c.v(l,B.a([A4.de(I.a4I,D.fhy,D.emX,new A.dla(j,d,e),B.c1(j.a.c.f,p,p,p,p,p,p,Z.wh,p,p,new B.bj(B.q(14),C.A),p,p,p)),C.z],v))
u=j.a.c.f.j(0.14)
t=B.q(14)
j=B.an(C.d3,j.a.c.f,p,p,p,20)
s=C.b.k(w,o)
if(s&&C.b.k(w,n)&&k)k="Piloto com quest\xe3o vis\xedvel, destaque sincronizado e certa por \xfaltimo. Ative a Transcri\xe7\xe3o no player."
else{if(k)k=s&&C.b.k(w,n)
else k=!0
k=k?"\xc1udio comentado pronto. Ative a Transcri\xe7\xe3o no player para acompanhar o coment\xe1rio.":"\xc1udio comentado desta quest\xe3o em produ\xe7\xe3o. Ele aparece aqui assim que o \xe1udio ficar pronto."}l.push(B.v(p,B.G(B.a([j,C.ae,B.a1(B.d(k,p,p,p,p,p,B.ae(p,p,C.f,p,p,p,p,p,p,p,p,12.5,p,p,p,p,1.35,!0,p,p,p,p,p,p,p,p),p,p,p),1)],v),C.i,p,C.d,C.e,0,p),C.h,p,p,new B.t(u,p,p,t,p,p,C.l),p,p,p,p,C.hz,p,p,p))
return B.cp(!0,new B.b8(new B.aF(0,1/0,0,m.a.b*0.88),new B.B(F.Nt,B.w(l,C.n,p,C.d,C.F,0,C.j),p),p),C.W,!0)},
$S:z+7}
A.dla.prototype={
$0(){var w=0,v=B.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$$0=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:k=u.b
j=B.ag(k,!0).c
j.toString
B.ag(k,!1).cf()
k=u.c
t=k.y
s=C.b.p(t).length===0
r=$.cG()
q=s?"questao-comentada-oab13-q61-penal":"questao-comentada-"+k.a
if(s)p="OAB 13 \xb7 Quest\xe3o 61"
else{p=k.r
p=p.length!==0?p:k.f}o=s?"Direito Penal \xb7 Droll Barge":k.f
if(s)t="https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/questoes-comentadas/oab13-q61-penal-droll-barge.mp3"
n=u.a.a.c
m=s?D.c7G:C.el
l=s?D.aOG:null
r.kH(B.a([Aj.p1(null,null,null,n.f,Ak.fi,null,null,!1,null,null,Ae.ro,q,!1,!0,l,null,null,o,C.em,p,m,k.e,t)],x.I))
w=j.e!=null?2:3
break
case 2:w=4
return B.b(B.xF(j,null,null,null),$async$$0)
case 4:case 3:return B.k(null,v)}})
return B.l($async$$0,v)},
$S:2}
A.dlx.prototype={
$0(){return B.ag(this.a,!1).dd()},
$S:0}
A.dly.prototype={
$1(d){var w=this.a
return w.l(new A.dlw(w,d))},
$S:3}
A.dlw.prototype={
$0(){return this.a.as=B.aAv(I.a9N,this.b)},
$S:0}
A.dlz.prototype={
$0(){var w=this.a
return Q.An(w.d,w.f)},
$S:0}
A.dlr.prototype={
$0(){return this.a.Db(!0)},
$S:0}
A.dls.prototype={
$1(d){return this.a.at.k(0,d.a)},
$S:z+1}
A.dlt.prototype={
$2(d,e){return C.m.ac(e.gas6(),d.gas6())},
$S:z+8}
A.dlv.prototype={
$2(d,e){return C.Z},
$S:11}
A.dlu.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.b
if(e>=o.length)return I.a2a
w=o[e]
o=w.r
o=o.length!==0?o:w.f
v=A.eut(w)
u=this.a
t=u.a.c
if(C.b.p(w.y).length===0){s=w.b
s=C.b.k(s,"cerca el\xe9trica")&&C.b.k(s,"Jaime")}else s=!0
r=w.a
q=x.O
return H.p9(56,new B.z("questoes-comentadas-favorito-"+r,q),new B.z("questoes-comentadas-item-"+r,q),!1,t.f,s,u.at.k(0,r),p,new A.dlp(u,w),new A.dlq(u,w),p,p,v,o,p)},
$S:369}
A.dlp.prototype={
$0(){return this.a.a4q(this.b)},
$S:0}
A.dlq.prototype={
$0(){return this.a.aKo(this.b)},
$S:0}
A.dOz.prototype={
$1(d){var w=this
return new A.UF(w.a,w.b,w.c,w.d,w.e,w.f,w.r,null)},
$S:z+9}
A.cWI.prototype={
$1(d){return C.b.k(A.etE(d.a+" "+d.b),this.a)},
$S:z+10}
A.cWJ.prototype={
$0(){return B.ag(this.a,!1).dd()},
$S:0}
A.cWK.prototype={
$1(d){var w=this.a
return w.l(new A.cWl(w,d))},
$S:3}
A.cWl.prototype={
$0(){return this.a.e=this.b},
$S:0}
A.cWL.prototype={
$2(d,e){var w,v,u,t=null,s=this.b[e],r=s.d
if(r==null)r=this.a.a.r
w=s.e==null
v=w?C.ba:P.jE
u=w?t:new A.cWk(d,s)
return new B.B(C.bN,H.p9(56,t,t,!1,r,!w,t,s.c,t,u,t,t,s.b,s.a,v),t)},
$S:89}
A.cWk.prototype={
$0(){B.ag(this.a,!1).cf()
this.b.e.$0()},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_1u,u=a._instance_0u
w(A,"fae","eVc",11)
v(A.aqD.prototype,"gakZ","al_",2)
var t
u(t=A.aqb.prototype,"gbhq","bhr",4)
v(t,"gakZ","al_",2)})();(function inheritance(){var w=a.inheritMany
w(B.S,[A.pU,A.m7,A.pp,A.Az,A.bFt])
w(B.bA,[A.dOY,A.dC1,A.dBL,A.dBK,A.dBT,A.dBS,A.dBE,A.dBD,A.ctz,A.dlB,A.dlk,A.dll,A.dln,A.dlc,A.dld,A.dlb,A.dly,A.dls,A.dOz,A.cWI,A.cWK])
w(B.R,[A.M1,A.D8,A.UF])
w(B.Z,[A.aqD,A.aqb,A.b0S])
w(B.c3,[A.dC0,A.dBH,A.dBI,A.dBJ,A.dBO,A.dBP,A.dBQ,A.dBR,A.dBM,A.dBN,A.dBV,A.dBW,A.dBX,A.dBU,A.dBZ,A.dBY,A.dC_,A.dBF,A.dBG,A.ctA,A.dlA,A.dle,A.dlf,A.dlg,A.dli,A.dlj,A.dlm,A.dlo,A.dlh,A.dla,A.dlx,A.dlw,A.dlz,A.dlr,A.dlp,A.dlq,A.cWJ,A.cWl,A.cWk])
w(B.T,[A.aTV,A.aTT])
w(B.cj,[A.dlt,A.dlv,A.dlu,A.cWL])})()
B.bk(b.typeUniverse,JSON.parse('{"D8":{"R":[],"h":[]},"UF":{"R":[],"h":[]},"M1":{"R":[],"h":[]},"aqD":{"Z":["M1"]},"aTV":{"T":[],"h":[]},"aqb":{"Z":["D8"]},"aTT":{"T":[],"h":[]},"b0S":{"Z":["UF"]}}'))
var y={b:"gabarito_comentado.not.is.null,comentario_ia.not.is.null"}
var x=(function rtii(){var w=B.D
return{I:w("o<j5>"),Y:w("o<eJ>"),s:w("o<c>"),p:w("o<h>"),y:w("o<m7>"),D:w("L<U<c,@>>"),j:w("L<@>"),a:w("U<c,@>"),f:w("U<@,@>"),w:w("dd"),P:w("bC"),N:w("c"),O:w("z<c>"),R:w("es<m7>"),G:w("X<pU>"),L:w("m7"),z:w("@"),_:w("m7?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.dPZ=new A.pp("enunciado-1","Jaime, objetivando ",null,null,null)
D.dPT=new A.pp("enunciado-1","proteger sua resid\xeancia",4280468830,"chave-proteger","Proteger a resid\xeancia")
D.dPU=new A.pp("enunciado-1",", instala uma cerca el\xe9trica no muro. ",null,null,null)
D.dQ_=new A.pp("enunciado-2","Cl\xe1udio, com o intuito de furtar a casa, resolve pular o muro, acreditando que escaparia da ",null,null,null)
D.dPS=new A.pp("enunciado-2","cerca el\xe9trica bem vis\xedvel",4281908728,"chave-visivel","Cerca bem vis\xedvel")
D.dPY=new A.pp("enunciado-2",". ",null,null,null)
D.dQ1=new A.pp("enunciado-3","Ele leva um choque do mecanismo de prote\xe7\xe3o. ",null,null,null)
D.dPV=new A.pp("enunciado-4","Por sofrer de doen\xe7a cardiovascular, falece quase instantaneamente. ",null,null,null)
D.dPX=new A.pp("enunciado-5","A per\xedcia constatou que a descarga ",null,null,null)
D.dQ0=new A.pp("enunciado-5","n\xe3o era suficiente para matar uma pessoa em condi\xe7\xf5es normais de sa\xfade",4294677052,"chave-normal","N\xe3o mataria uma pessoa normal")
D.dPW=new A.pp("enunciado-5",", ",null,null,null)
D.dPR=new A.pp("enunciado-6","mas foi suficiente para provocar o \xf3bito de Cl\xe1udio em virtude de sua cardiopatia.",null,null,null)
D.acX=w([D.dPZ,D.dPT,D.dPU,D.dQ_,D.dPS,D.dPY,D.dQ1,D.dPV,D.dPX,D.dQ0,D.dPW,D.dPR],B.D("o<pp>"))
D.aCB=new A.Az("A","Jaime deve responder por homic\xeddio culposo, na modalidade culpa consciente.","C\xf3digo Penal, art. 18, II: culpa exige imprud\xeancia, neglig\xeancia ou imper\xedcia.")
D.aCE=new A.Az("B","Jaime deve responder por homic\xeddio doloso, na modalidade dolo eventual.","C\xf3digo Penal, art. 18, I: dolo eventual \xe9 assumir o risco do resultado.")
D.aCC=new A.Az("C","Pode ser aplicado o instituto do resultado diverso do pretendido.","C\xf3digo Penal, art. 74: resultado diverso do pretendido pede erro na execu\xe7\xe3o.")
D.aCD=new A.Az("D","Pode ser aplicado o instituto da leg\xedtima defesa preordenada.","C\xf3digo Penal, arts. 23, II, e 25: leg\xedtima defesa com meios necess\xe1rios e uso moderado.")
D.PZ=w([D.aCB,D.aCE,D.aCC,D.aCD],B.D("o<Az>"))
D.aOG=new A.bFt()
D.fgx=new B.z("questoes-busca-esqueleto",x.O)
D.b9T=new H.r4(8,D.fgx)
D.fhg=new B.z("questao-detalhe-esqueleto",x.O)
D.b9U=new H.r4(8,D.fhg)
D.bey=new E.Y(0,0,4.72,"Uma cerca el\xe9trica, um ladr\xe3o e uma morte que ningu\xe9m previu.",G.b6,"titulo")
D.bn_=new E.Y(0,4.72,10.08,"Quest\xe3o sessenta e um do d\xe9cimo terceiro Exame da OAB, Direito Penal.",G.c2,"titulo")
D.bjd=new E.Y(1,10.08,13.24,"Primeiro, olhe a quest\xe3o comigo.",G.b6,"enunciado")
D.biW=new E.Y(1,13.24,18.4,"Jaime, para proteger a resid\xeancia, instala uma cerca el\xe9trica no muro.",F.w,"enunciado-1")
D.bdL=new E.Y(1,18.4,24.52,"Cl\xe1udio tenta pular o muro para furtar a casa, mesmo vendo a cerca bem vis\xedvel.",F.w,"enunciado-2")
D.bkX=new E.Y(1,24.52,27.4,"Ele leva o choque do mecanismo de prote\xe7\xe3o.",F.w,"enunciado-3")
D.bgp=new E.Y(1,27.4,31.92,"Mas Cl\xe1udio tinha doen\xe7a cardiovascular e morre quase na hora.",F.w,"enunciado-4")
D.bpo=new E.Y(1,31.92,38.08,"A per\xedcia diz: a descarga n\xe3o mataria uma pessoa em condi\xe7\xf5es normais de sa\xfade.",F.w,"enunciado-5")
D.bhb=new E.Y(1,38.08,42.88,"Ela s\xf3 foi suficiente para matar Cl\xe1udio por causa da cardiopatia dele.",F.w,"enunciado-6")
D.bk1=new E.Y(2,42.88,47.36,"Agora preste aten\xe7\xe3o nas tr\xeas palavras que decidem tudo.",G.b6,"chaves")
D.bdR=new E.Y(2,47.36,49.28,"Proteger a resid\xeancia.",G.eL,"chave-proteger")
D.bkI=new E.Y(2,49.28,51.08,"Cerca bem vis\xedvel.",G.eL,"chave-visivel")
D.bmf=new E.Y(2,51.08,54.64,"N\xe3o mataria uma pessoa normal.",G.eL,"chave-normal")
D.beZ=new E.Y(2,54.64,59.24,"Guarde isso. A banca colocou cada detalhe de prop\xf3sito.",F.w,"chaves")
D.bo7=new E.Y(3,59.24,63.72,"Vamos descartar as erradas primeiro. A certa fica por \xfaltimo.",G.b6,"alternativas")
D.bjg=new E.Y(3,63.72,68.44,"Alternativa A: homic\xeddio culposo, culpa consciente.",F.w,"alt-a")
D.bha=new E.Y(3,68.44,74.48,"Descarta. Culpa consciente exige prever o resultado e confiar que ele n\xe3o vai acontecer.",F.w,"alt-a-descarta")
D.bl9=new E.Y(3,74.48,80.68,"Aqui, a per\xedcia afasta a previsibilidade da morte: o choque n\xe3o era letal para uma pessoa normal.",F.w,"alt-a-descarta")
D.bl5=new E.Y(3,80.68,91.84,"Base legal: o artigo dezoito, inciso dois, do C\xf3digo Penal exige imprud\xeancia, neglig\xeancia ou imper\xedcia, e aqui falta a previsibilidade da morte.",F.w,"alt-a-descarta")
D.bhC=new E.Y(4,91.84,95.96,"Alternativa B: homic\xeddio doloso, dolo eventual.",F.w,"alt-b")
D.bge=new E.Y(4,95.96,101.36,"Descarta tamb\xe9m. Dolo eventual \xe9 prever a morte e aceitar esse resultado.",F.w,"alt-b-descarta")
D.bjw=new E.Y(4,101.36,107.56,"Jaime instalou prote\xe7\xe3o vis\xedvel contra invas\xe3o. N\xe3o h\xe1 sinal de que aceitou matar algu\xe9m.",F.w,"alt-b-descarta")
D.bkk=new E.Y(4,107.56,118.24,"Base legal: o artigo dezoito, inciso um, do C\xf3digo Penal s\xf3 fala em dolo eventual quando o agente assume o risco de produzir o resultado.",F.w,"alt-b-descarta")
D.bep=new E.Y(5,118.24,122.4,"Alternativa C: resultado diverso do pretendido.",F.w,"alt-c")
D.bkM=new E.Y(5,122.4,130.76,"Descarta. Esse instituto trata de erro na execu\xe7\xe3o, quando o agente atinge pessoa ou bem diferente do alvo.",F.w,"alt-c-descarta")
D.bfM=new E.Y(5,130.76,136.92,"Aqui n\xe3o houve desvio de alvo. O mecanismo atingiu justamente quem tentava invadir.",F.w,"alt-c-descarta")
D.bpg=new E.Y(5,136.92,146.52,"Base legal: o resultado diverso do pretendido est\xe1 no artigo setenta e quatro do C\xf3digo Penal e pede erro na execu\xe7\xe3o, que n\xe3o houve aqui.",F.w,"alt-c-descarta")
D.bjr=new E.Y(6,146.52,150.08,"Sobrou uma. E agora sim, a certa.",G.b6,"sobrou")
D.bhu=new E.Y(6,150.08,153.72,"Alternativa D: leg\xedtima defesa preordenada.",F.w,"alt-d")
D.bgZ=new E.Y(6,153.72,161.56,"\xc9 o gabarito. Jaime preparou antes um meio de defesa para reagir a uma agress\xe3o futura e eventual.",F.w,"alt-d-certa")
D.bmN=new E.Y(6,161.56,169.64,"A cerca era vis\xedvel, protegia a casa e n\xe3o era letal em condi\xe7\xf5es normais. Sem excesso, n\xe3o vira homic\xeddio.",F.w,"alt-d-certa")
D.bfQ=new E.Y(6,169.64,183.64,"Base legal: a leg\xedtima defesa est\xe1 nos artigos vinte e tr\xeas, inciso dois, e vinte e cinco do C\xf3digo Penal, usando moderadamente os meios necess\xe1rios contra agress\xe3o injusta, atual ou iminente.",F.w,"alt-d-certa")
D.bnD=new E.Y(7,183.64,186.24,"Frase para levar para a prova.",G.b6,"fecho")
D.biu=new E.Y(7,186.24,193.36,"Defesa mec\xe2nica vis\xedvel e proporcional, sem excesso, \xe9 leg\xedtima defesa preordenada.",G.c2,"fecho")
D.bg9=new E.Y(7,193.36,200.5,"Viu o caminho? Destaque as palavras chave, descarte as erradas e deixe a certa aparecer por \xfaltimo.",F.w,"fecho")
D.c7G=w([D.bey,D.bn_,D.bjd,D.biW,D.bdL,D.bkX,D.bgp,D.bpo,D.bhb,D.bk1,D.bdR,D.bkI,D.bmf,D.beZ,D.bo7,D.bjg,D.bha,D.bl9,D.bl5,D.bhC,D.bge,D.bjw,D.bkk,D.bep,D.bkM,D.bfM,D.bpg,D.bjr,D.bhu,D.bgZ,D.bmN,D.bfQ,D.bnD,D.biu,D.bg9],B.D("o<Y>"))
D.aQW=new A.pU("todas","Todas as mat\xe9rias","Quest\xf5es comentadas de todas as \xe1reas",null,2,C.dQ,C.kb)
D.aR0=new A.pU("constitucional","Direito Constitucional","Constitui\xe7\xe3o, direitos e garantias fundamentais","Constitucional",3,C.o,C.eg)
D.aQY=new A.pU("penal","Direito Penal","Crimes, penas e parte geral","Direito Penal",3,C.cA,C.cn)
D.aQX=new A.pU("processo-penal","Processo Penal","Inqu\xe9rito, a\xe7\xe3o penal e procedimentos","Processo Penal",3,V.jm,A7.P0)
D.aR1=new A.pU("civil","Direito Civil","Pessoas, bens, obriga\xe7\xf5es e contratos","Direito Civil",2,C.bl,U.rr)
D.aR_=new A.pU("processo-civil","Processo Civil","CPC, peti\xe7\xe3o inicial, recursos e execu\xe7\xe3o","Processo Civil",3,C.k2,C.bW)
D.aQZ=new A.pU("administrativo","Direito Administrativo","Administra\xe7\xe3o p\xfablica, atos e licita\xe7\xf5es","Administrativo",2,C.fd,Ab.nN)
D.aR3=new A.pU("trabalho","Direito do Trabalho","CLT, contrato de trabalho e processo trabalhista","Trabalho",2,C.kx,C.il)
D.aR4=new A.pU("tributario","Direito Tribut\xe1rio","Tributos, CTN e sistema tribut\xe1rio","Tribut\xe1rio",2,C.nq,A2.pq)
D.aR2=new A.pU("empresarial","Direito Empresarial","Empresas, sociedades e t\xedtulos de cr\xe9dito","Empresarial",1,C.ea,C.P4)
D.Fj=w([D.aQW,D.aR0,D.aQY,D.aQX,D.aR1,D.aR_,D.aQZ,D.aR3,D.aR4,D.aR2],B.D("o<pU>"))
D.Qw=w([],x.y)
D.ekH=new B.H("Nenhuma quest\xe3o comentada com esse nome.",null,Ac.wy,C.I,null,null,null,null,null,null,null)
D.dmF=new B.B(A9.jw,D.ekH,null)
D.fiu=new B.z("questoes-comentadas-esqueleto-lista",x.O)
D.b9W=new H.r4(8,D.fiu)
D.dW1=new L.dk(D.b9W,null)
D.dVU=new B.iE(F.uG,D.dW1,null)
D.e0Z=new B.u(!0,C.f2,null,null,null,null,13.5,C.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecW=new B.u(!0,C.f2,null,null,null,null,14,C.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efW=new B.H("Coment\xe1rio",null,C.h4,null,null,null,null,null,null,null,null)
D.emX=new B.H("Ouvir quest\xe3o comentada",null,A8.bY,null,null,null,null,null,null,null,null)
D.etn=new B.H("N\xe3o foi poss\xedvel carregar as quest\xf5es.",null,C.bu,null,null,null,null,null,null,null,null)
D.eyi=new M.oD("Mat\xe9rias","Na ordem de import\xe2ncia para a prova",C.aV,C.dQ,null)
D.eyl=new M.oD("Quest\xf5es encontradas","Toque para abrir a quest\xe3o comentada",C.kb,C.dQ,null)
D.fh7=new B.z("questoes-comentadas-busca",x.O)
D.fhy=new B.z("questoes-comentadas-piloto-penal",x.O)
D.fkS=new B.z("voltar-topo-questoes-comentadas-audio",x.O)})();(function staticFields(){$.a4N=B.J(x.N,x.L)})()};
(a=>{a["01gzYI1eEIudcZqzsrro1OgMAsg="]=a.current})($__dart_deferred_initializers__);