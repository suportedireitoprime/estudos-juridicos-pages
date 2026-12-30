((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,U,V,W,X,Y,Z,A_,A0,A1,A2,H,M,A3,A4,A5,A6,N,O,K,A7,A8,A9,Aa,E,F,I,A={
xv(d){var w=d==null?null:C.b.p(J.a_(d))
return w==null?"":w},
eT1(d){return A.eoU(d)},
eoU(d){var w,v,u,t,s,r,q,p,o,n,m,l="gabarito_comentado",k=x.N,j=B.K(k,k)
for(k=J.R(d),w=0;w<5;++w){v=Al.PZ[w]
u=k.h(d,"alt_"+v)
t=u==null?null:C.b.p(J.a_(u))
if(t==null)t=""
if(t.length!==0)j.n(0,v,t)}u=A.xv(k.h(d,"gabarito_oficial"))
u=B.V("[a-e]",!0,!1,!1,!1).bs(u.toLowerCase())
v=u==null?null:u.b[0]
if(v==null)v=""
s=A.xv(k.h(d,l)).length!==0?A.xv(k.h(d,l)):A.xv(k.h(d,"comentario_ia"))
u=A.xv(k.h(d,"id"))
r=A.xv(k.h(d,"enunciado"))
q=A.xv(k.h(d,"disciplina"))
p=A.xv(k.h(d,"assunto")).length!==0?A.xv(k.h(d,"assunto")):A.xv(k.h(d,"tema_central"))
o=A.xv(k.h(d,"banca"))
n=k.h(d,"ano")
n=typeof n=="number"?C.k.aa(n):B.b8(A.xv(n),null)
m=k.h(d,"audio_url")
if(m==null)m=k.h(d,"audio_comentado_url")
m=A.xv(m==null?k.h(d,"comentario_audio_url"):m)
B.c6(k.h(d,"audio_duracao_segundos"))
return new A.tY(u,r,j,v,s,q,p,o,n,m)},
b5c(d,e){return A.eWa(d,e,e)},
eWa(d,e,f){var w=0,v=B.m(f),u,t=2,s=[],r,q,p
var $async$b5c=B.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return B.b(d.$1("id,disciplina,assunto,tema_central,ano,banca,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,gabarito_comentado,comentario_ia,audio_url,audio_duracao_segundos"),$async$b5c)
case 7:r=h
u=r
w=1
break
t=2
w=6
break
case 4:t=3
p=s.pop()
r=d.$1("id,disciplina,assunto,tema_central,ano,banca,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,gabarito_comentado,comentario_ia")
u=r
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$b5c,v)},
eso(d){var w=x.s,v=B.a([],w),u=d.w
if(u.length!==0)v.push(u)
u=d.x
if(u!=null)v.push(B.n(u))
v.push("gabarito "+d.d.toUpperCase())
v.push(E.b7q(d.garR()).a)
return C.c.a5(B.a([C.c.a5(v," \xb7 "),d.b],w),"\n")},
ePm(){return new A.LY(null)},
dNs(d,e,f,g,h,i,j,k){return B.af(d,!1).al(B.bm(new A.dNx(e,k,g,h,f,i,j),new B.fB("atalho-"+e,null),x.H))},
erC(d){var w,v,u,t,s,r
for(w=d.toLowerCase().split(""),v=w.length,u=0,t="";u<v;++u){s=w[u]
r=C.nY.h(0,s)
t+=r==null?s:r}return t.charCodeAt(0)==0?t:t},
pO:function pO(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
tY:function tY(d,e,f,g,h,i,j,k,l,m){var _=this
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
LY:function LY(d){this.a=d},
aql:function aql(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.c=_.a=_.z=_.y=_.x=_.w=null},
dB3:function dB3(d){this.a=d},
dB2:function dB2(d,e){this.a=d
this.b=e},
dAJ:function dAJ(d,e){this.a=d
this.b=e},
dAK:function dAK(d,e){this.a=d
this.b=e},
dAL:function dAL(d,e){this.a=d
this.b=e},
dAQ:function dAQ(d,e){this.a=d
this.b=e},
dAR:function dAR(d){this.a=d},
dAS:function dAS(d){this.a=d},
dAT:function dAT(d,e){this.a=d
this.b=e},
dAN:function dAN(d){this.a=d},
dAO:function dAO(d,e){this.a=d
this.b=e},
dAM:function dAM(){},
dAP:function dAP(d){this.a=d},
dAV:function dAV(d){this.a=d},
dAX:function dAX(d){this.a=d},
dAY:function dAY(d){this.a=d},
dAZ:function dAZ(d){this.a=d},
dAW:function dAW(d){this.a=d},
dB0:function dB0(d,e){this.a=d
this.b=e},
dB_:function dB_(d,e,f){this.a=d
this.b=e
this.c=f},
dAU:function dAU(d,e){this.a=d
this.b=e},
dB1:function dB1(d){this.a=d},
dAH:function dAH(d,e){this.a=d
this.b=e},
dAG:function dAG(d){this.a=d},
dAI:function dAI(d,e){this.a=d
this.b=e},
dAF:function dAF(d){this.a=d},
aTu:function aTu(d,e){this.c=d
this.a=e},
ct1:function ct1(d,e){this.a=d
this.b=e},
ct0:function ct0(d){this.a=d},
D2:function D2(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apV:function apV(d,e,f,g,h,i){var _=this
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
dkZ:function dkZ(d){this.a=d},
dkY:function dkY(d,e){this.a=d
this.b=e},
dkC:function dkC(d,e){this.a=d
this.b=e},
dkD:function dkD(d,e){this.a=d
this.b=e},
dkE:function dkE(d,e){this.a=d
this.b=e},
dkG:function dkG(d){this.a=d},
dkH:function dkH(d){this.a=d},
dkI:function dkI(d,e,f){this.a=d
this.b=e
this.c=f},
dkJ:function dkJ(){},
dkK:function dkK(d,e){this.a=d
this.b=e},
dkL:function dkL(d){this.a=d},
dkM:function dkM(d){this.a=d},
dkF:function dkF(d,e){this.a=d
this.b=e},
dkB:function dkB(d,e){this.a=d
this.b=e},
dkA:function dkA(d,e,f){this.a=d
this.b=e
this.c=f},
dkV:function dkV(d){this.a=d},
dkW:function dkW(d){this.a=d},
dkU:function dkU(d,e){this.a=d
this.b=e},
dkX:function dkX(d){this.a=d},
dkP:function dkP(d){this.a=d},
dkQ:function dkQ(d){this.a=d},
dkR:function dkR(){},
dkT:function dkT(){},
dkS:function dkS(d,e){this.a=d
this.b=e},
dkN:function dkN(d,e){this.a=d
this.b=e},
dkO:function dkO(d,e){this.a=d
this.b=e},
aTs:function aTs(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
dNx:function dNx(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
UD:function UD(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b0o:function b0o(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cW4:function cW4(d){this.a=d},
cW5:function cW5(d){this.a=d},
cW6:function cW6(d){this.a=d},
cVI:function cVI(d,e){this.a=d
this.b=e},
cW7:function cW7(d,e){this.a=d
this.b=e},
cVH:function cVH(d,e){this.a=d
this.b=e},
pk:function pk(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
As:function As(d,e,f){this.a=d
this.b=e
this.c=f},
bF9:function bF9(){}},D,Ab,Ac,Ad,Ae,Af,Ag,P,Q,L,R,Ah,S,Ai,T,Aj,G,Ak,Al,Am
J=c[1]
B=c[0]
C=c[2]
U=c[273]
V=c[451]
W=c[921]
X=c[878]
Y=c[529]
Z=c[920]
A_=c[998]
A0=c[230]
A1=c[220]
A2=c[562]
H=c[256]
M=c[265]
A3=c[880]
A4=c[247]
A5=c[264]
A6=c[533]
N=c[211]
O=c[719]
K=c[436]
A7=c[422]
A8=c[742]
A9=c[879]
Aa=c[312]
E=c[151]
F=c[877]
I=c[997]
A=a.updateHolder(c[19],A)
D=c[983]
Ab=c[999]
Ac=c[433]
Ad=c[828]
Ae=c[456]
Af=c[528]
Ag=c[845]
P=c[701]
Q=c[246]
L=c[282]
R=c[237]
Ah=c[218]
S=c[172]
Ai=c[628]
T=c[284]
Aj=c[349]
G=c[885]
Ak=c[376]
Al=c[677]
Am=c[850]
A.pO.prototype={
gaq(){return this.b}}
A.tY.prototype={
gn8(){return this.b.length!==0&&this.c.a>=2&&this.d.length!==0},
garR(){var w=this.f.toLowerCase()
if(C.b.k(w,"constitucional")||C.b.k(w,"penal")||C.b.k(w,"processo civil"))return 3
if(C.b.k(w,"empresarial"))return 1
return 2}}
A.LY.prototype={
J(){var w=null
return new A.aql(new B.cq(C.b_,$.aB()),B.jF(!0,w,!0,!0,w,w,!1),B.iA(0,!0,w,w))}}
A.aql.prototype={
galm(){var w=this.x
return w==null?this.x=D.Qv:w},
gbtS(){var w=this.z
return w==null?this.z=B.ar(x.N):w},
a2(){this.a7()
E.IQ("questoes-comentadas").b8(new A.dB3(this),x.P)},
a_3(d){return this.bgb(d)},
bgb(d){var w=0,v=B.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$a_3=B.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:p=s.gbtS()
o=B.cs(p,x.N)
n=d.a
if(!o.H(0,n))o.E(0,n)
s.l(new A.dAJ(s,o))
u=3
w=6
return B.b(E.Bc("questoes-comentadas",n,p),$async$a_3)
case 6:r=f
if(s.c!=null)s.l(new A.dAK(s,r))
u=1
w=5
break
case 3:u=2
m=t.pop()
if(s.c!=null)s.l(new A.dAL(s,p))
w=5
break
case 2:w=1
break
case 5:return B.k(null,v)
case 1:return B.j(t.at(-1),v)}})
return B.l($async$a_3,v)},
m(){var w=this,v=w.w
if(v!=null)v.V(0)
v=w.d
v.a4$=$.aB()
v.Y$=0
w.e.m()
w.f.m()
w.a_()},
akK(d){var w,v=this
v.l(new A.dAQ(v,d))
w=v.w
if(w!=null)w.V(0)
if(C.b.p(d).length<2){v.l(new A.dAR(v))
return}v.l(new A.dAS(v))
v.w=B.cD(C.er,new A.dAT(v,d))},
A(a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="questoes-comentadas-audio",a1="Buscar quest\xe3o, assunto ou banca",a2=C.b.p(e.r).toLowerCase(),a3=x.G,a4=B.I(new B.W(D.Fg,new A.dAV(a2),a3),a3.i("L.E"))
a3=e.f
w=A5.JR(A4.a5_(new A.dAW(e),new A.dAX(e),new A.dAY(e),new A.dAZ(e)),e.d,e.e,a1,"Busca s\xf3 das Quest\xf5es Comentadas",a0,C.dQ,C.xG,"Ou\xe7a a quest\xe3o, o gabarito e o coment\xe1rio de cada alternativa.","assets/images/questoes-comentadas-painel.webp",e.gakJ(),d,!1,"Quest\xf5es","Comentadas")
v=x.p
u=B.a([],v)
if(a2.length!==0){t=B.a([],v)
s=e.y
if(s===!0)C.c.v(t,B.a([D.b9O,C.Z],v))
if(e.galm().length!==0){s=B.a([D.ey8,C.z],v)
for(r=e.galm(),q=r.length,p=x.O,o=x.s,n=x.N,m=0;m<r.length;r.length===q||(0,B.J)(r),++m){l=r[m]
k=B.a([],o)
j=l.f
if(j.length!==0)k.push(j)
j=l.r
if(j.length!==0)k.push(j)
i=C.c.a5(k," \xb7 ")
k=i.length===0?"Quest\xe3o comentada":i
j=A.eso(l)
if(C.b.p(l.y).length===0){h=l.b
if(B.dm(h,"cerca el\xe9trica",0))h=B.dm(h,"Jaime",0)
else h=!1}else h=!0
g=e.z
if(g==null)g=e.z=B.ar(n)
f=l.a
C.c.v(s,B.a([new H.nz(k,j,C.dQ,h,!1,d,new A.dB_(e,a5,l),g.k(0,f),new A.dB0(e,l),d,d,d,new B.z("questoes-busca-"+f,p),new B.z("questoes-busca-favorito-"+f,p),56,d),C.L],v))}s.push(C.a7)
C.c.v(t,s)}s=e.y
if(s!==!0&&e.galm().length===0&&a4.length===0)t.push(D.dmz)
C.c.v(u,t)}if(a4.length!==0){t=B.a([D.ey5,C.z],v)
for(s=a4.length,m=0;m<a4.length;a4.length===s||(0,B.J)(a4),++m)C.c.v(t,B.a([new A.aTu(a4[m],d),C.Z],v))
C.c.v(u,t)}return B.bC(d,C.M,new B.aK(C.Q,d,C.X,C.u,B.a([B.bv(!0,d,B.a([w,new B.B(F.Nj,B.w(u,C.as,d,C.d,C.e,0,C.j),d)],v),a3,d,F.MV,d,d,C.C,!1),R.HW(a0,C.bw,320,new A.dB1(e),d,a1,a3)],v),d),d,d,d)},
tC(d){return this.bcV(d)},
bcV(d){var w=0,v=B.m(x.H),u=this,t,s,r,q
var $async$tC=B.i(function(e,f){if(e===1)return B.j(f,v)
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
s=B.a([new N.eI("10 mat\xe9rias","Quest\xe3o, gabarito e coment\xe1rio de cada alternativa.",C.d2,null,null)],x.Y)
for(r=0;r<10;++r){q=D.Fg[r]
s.push(new N.eI(q.b,q.c,q.r,q.f,new A.dAH(u,q)))}w=8
return B.b(A.dNs(t,"questoes-comentadas-desempenho",C.dQ,"N\xfameros reais desta fun\xe7\xe3o.",C.f6,s,"","Desempenho"),$async$tC)
case 8:w=3
break
case 5:t=u.c
t.toString
w=9
return B.b(A.dNs(t,"questoes-comentadas-favoritos",C.dQ,"O que voc\xea marcou para voltar depois.",C.cj,O.Qw,"Nenhum favorito ainda. Favorite um item e ele aparece aqui.","Favoritos"),$async$tC)
case 9:w=3
break
case 6:t=u.c
t.toString
w=10
return B.b(A.dNs(t,"questoes-comentadas-recentes",C.dQ,"O que voc\xea abriu por \xfaltimo aqui.",C.e6,O.Qw,"Nada recente ainda. Comece por Em Alta.","Recentes"),$async$tC)
case 10:w=3
break
case 7:t=u.c
t.toString
s=B.a([],x.Y)
for(r=0;r<10;++r){q=D.Fg[r]
s.push(new N.eI(q.b,q.c,q.r,q.f,new A.dAI(u,q)))}w=11
return B.b(A.dNs(t,"questoes-comentadas-em-alta",C.dQ,"Comece pelo mais importante.",C.dX,s,"","Em Alta"),$async$tC)
case 11:w=3
break
case 3:return B.k(null,v)}})
return B.l($async$tC,v)}}
A.aTu.prototype={
A(d){var w=null,v=this.c,u=x.p
return B.b3(!1,C.H,!0,B.q(16),B.aG(!1,B.q(16),!0,new B.B(C.b9,B.F(B.a([new B.aa(48,48,B.am(v.r,v.f,w,w,w,26),w),C.V,B.a1(B.w(B.a([B.d(v.b,w,w,w,w,w,Am.UW,w,w,w),C.aN,B.d(v.c,w,w,w,w,w,A8.Jf,w,w,w),Aj.fk,new E.a0n(v.e,w)],u),C.n,w,C.d,C.e,0,C.j),1),P.jE],u),C.i,w,C.d,C.e,0,w),w),w,!0,w,w,w,w,new B.z("questoes-comentadas-categoria-"+v.a,x.O),w,w,w,w,w,w,new A.ct1(this,d),w,w,w,w,w,w,w),C.h,C.y,0,w,w,w,w,w,C.U)}}
A.D2.prototype={
J(){var w=null,v=B.iA(0,!0,w,w)
return new A.apV(v,new B.cq(C.b_,$.aB()),B.jF(!0,w,!0,!0,w,w,!1),B.a([],x.y),I.Sd,B.ar(x.N))}}
A.apV.prototype={
a2(){var w,v=this
v.a7()
v.d.ai(0,v.gbNv())
E.IQ("questoes-comentadas").b8(new A.dkZ(v),x.P)
w=v.a.d
if(w.length!==0){v.w=w
v.e.sd8(0,w)}v.Db(!0)},
a4l(d){return this.bg8(d)},
bg8(d){var w=0,v=B.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$a4l=B.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:p=s.at
o=B.cs(p,x.N)
n=d.a
if(!o.H(0,n))o.E(0,n)
s.l(new A.dkC(s,o))
u=3
w=6
return B.b(E.Bc("questoes-comentadas",n,p),$async$a4l)
case 6:r=f
if(s.c!=null)s.l(new A.dkD(s,r))
u=1
w=5
break
case 3:u=2
m=t.pop()
if(s.c!=null)s.l(new A.dkE(s,p))
w=5
break
case 2:w=1
break
case 5:return B.k(null,v)
case 1:return B.j(t.at(-1),v)}})
return B.l($async$a4l,v)},
m(){var w=this,v=w.ax
if(v!=null)v.V(0)
v=w.e
v.a4$=$.aB()
v.Y$=0
w.f.m()
w.d.m()
w.a_()},
bNw(){var w,v=this,u=v.d.f
if(u.length===0||v.y||v.Q)return
w=C.c.gdm(u).at
w.toString
u=C.c.gdm(u).Q
u.toString
if(w>u-600)v.bNx()},
Db(d){return this.blV(d)},
bNx(){return this.Db(!1)},
blV(d){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$Db=B.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(d)r.l(new A.dkG(r))
else r.l(new A.dkH(r))
t=4
q=r.a.c
p=q.d
o=C.b.p(r.w)
k=r.r
n=k.length
w=7
return B.b(A.b5c(new A.dkI(p,o,n),x.D),$async$Db)
case 7:m=f
j=J.dE(m,x.a)
j=new B.ab(j,A.f7R(),B.M(j).i("ab<b7.E,tY>")).bI(0,new A.dkJ())
i=B.I(j,j.$ti.i("L.E"))
l=i
if(r.c==null){w=1
break}r.l(new A.dkK(r,l))
if(d&&r.a.e&&k.length!==0)$.aO.p1$.push(new A.dkL(r))
t=2
w=6
break
case 4:t=3
g=s.pop()
if(r.c==null){w=1
break}r.l(new A.dkM(r))
w=6
break
case 3:w=2
break
case 6:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$Db,v)},
akK(d){var w=this.ax
if(w!=null)w.V(0)
this.ax=B.cD(C.er,new A.dkF(this,d))},
aK1(d){var w=null,v=this.c
v.toString
B.dL(X.nt,w,new A.dkB(this,d),w,v,!0,!0,!0,A7.dK,w,w,!1,!1,x.H)},
A(d){var w=this,v=null,u="Buscar tema, assunto ou banca",t=w.a.c,s=w.d,r=t.f,q=x.p
return B.bC(v,C.M,new B.aK(C.Q,v,C.X,C.u,B.a([L.oe(v,s,v,v,B.a([new L.dh(new B.B(new B.P(8,B.ae(d,C.by,x.w).w.r.b+8,16,0),B.F(B.a([new B.dV(new A.dkV(d),"Voltar",v),B.a1(new M.oy(t.b,t.c,t.r,r,v),1)],q),C.i,v,C.d,C.e,0,v),v),v),new L.dh(new B.B(Ak.ed,H.um(D.fgU,v,w.e,r,u,w.f,w.gakJ(),v),v),v),new L.dh(new B.B(A_.ym,new A1.Eo(w.as.b,r,new A.dkW(w),I.aae,"questoes-comentadas-audio-ordenar",v),v),v),w.bNy()],q)),R.HW("questoes-comentadas-audio-lista",r,180,new A.dkX(w),v,u,s),Ah.a79(D.fkB,r,24,s)],q),v),v,v,v)},
bNy(){var w,v,u,t=this,s=null
if(t.x)return D.dVQ
if(t.z)return S.a_T(B.aR(B.w(B.a([C.EM,C.z,D.eta,C.a7,B.cM(C.cN,s,new A.dkP(t),s)],x.p),C.i,s,C.d,C.F,0,C.j),s,s,s),!1)
switch(t.as.a){case 2:w=t.r
v=B.a3(w).i("W<1>")
w=B.I(new B.W(w,new A.dkQ(t),v),v.i("L.E"))
break
case 1:w=B.I(t.r,x.L)
C.c.bg(w,new A.dkR())
break
case 0:w=t.r
break
default:w=s}v=w.length
if(v===0)return S.a_T(B.aR(B.d(t.as===I.zN?"Nenhum favorito ainda. Toque no cora\xe7\xe3o de uma quest\xe3o para ela aparecer aqui.":"Nenhuma quest\xe3o comentada encontrada.",s,s,s,s,s,C.bQ,C.I,s,s),s,s,s),!1)
u=t.y?1:0
return new B.iL(F.uE,A0.KN(new A.dkS(t,w),v+u,s,new A.dkT()),s)}}
A.aTs.prototype={
A(d){var w=this,v=null,u=w.e,t=u?w.f.j(0.16):C.y,s=B.q(12),r=u?B.ah(w.f.j(0.55),1):v,q=u?w.f:C.d0,p=x.p
q=B.a([B.u(C.v,B.d(w.c.toUpperCase(),v,v,v,v,v,W.Vh,v,v,v),C.h,v,v,new B.r(q,v,v,v,v,v,C.af),v,26,v,v,v,v,v,26),C.ag,B.a1(new T.jI(B.d(w.d,v,v,v,v,v,D.e0U,v,v,v),v),1)],p)
if(u)C.c.v(q,B.a([C.N,B.am(C.dV,w.f,v,v,v,20)],p))
return B.u(v,B.F(q,C.n,v,C.d,C.e,0,v),C.h,v,v,new B.r(t,v,r,s,v,v,C.l),v,v,v,v,C.hx,v,v,v)}}
A.UD.prototype={
J(){return new A.b0o(new B.cq(C.b_,$.aB()))},
gaq(){return this.d}}
A.b0o.prototype={
m(){var w=this.d
w.a4$=$.aB()
w.Y$=0
this.a_()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.erC(C.b.p(n.e)),k=n.a
if(l.length===0)w=k.w
else{k=k.w
v=B.a3(k).i("W<1>")
w=B.I(new B.W(k,new A.cW4(l),v),v.i("L.E"))}k=n.a
v=k.c
u=x.O
t=x.p
k=B.a([new B.dV(new A.cW5(d),"Voltar",new B.z("voltar-tela-atalho-"+v,u)),C.V,B.am(k.f,k.r,m,m,m,28),C.ag,B.a1(B.d(k.d,m,1,C.x,m,m,C.km,m,m,m),1)],t)
s=n.a.w.length
if(s!==0)k.push(B.d(""+w.length+" de "+s,m,m,m,m,m,F.UO,m,m,m))
k=B.F(k,C.i,m,C.d,C.e,0,m)
s=n.a
r=B.d(s.e,m,m,m,m,m,A9.AL,m,m,m)
q=s.d
p=s.r
p=H.um(new B.z("busca-tela-atalho-"+s.c,u),m,n.d,p,"Buscar em "+q,m,new A.cW6(n),m)
o=w.length
if(o===0){if(s.w.length===0){s=s.x
if(s.length===0)s="Nada aqui ainda."}else s='Nada encontrado para "'+C.b.p(n.e)+'" em '+q+". Limpe a busca para ver tudo."
s=new B.B(K.yr,B.d(s,m,m,m,m,m,A3.Je,C.I,m,m),m)}else s=B.jR(!0,m,m,new A.cW7(n,w),o,m,m,m,K.yq,m,m,C.C)
return B.bC(m,C.M,B.cp(!0,B.aR(new B.b6(C.i7,B.w(B.a([new B.B(K.uF,k,m),new B.B(K.uH,r,m),new B.B(K.uG,p,m),B.a1(s,1)],t),C.n,m,C.d,C.e,0,C.j),m),m,m,m),C.W,!0),m,m,new B.z("tela-atalho-aprenda-audio-"+v,u))}}
A.pk.prototype={
gaZ7(){return this.c!=null}}
A.As.prototype={}
A.bF9.prototype={
gaq(){return"OAB 13 \xb7 Quest\xe3o 61 \xb7 Direito Penal"}}
var z=a.updateTypes(["D2(A)","C(tY)","~(c)","C(pO)","~()","p(tY,tY)","UD(A)","C(eI)","tY(U<c,@>)"])
A.dB3.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new A.dB2(w,d))},
$S:370}
A.dB2.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.dAJ.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.dAK.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.dAL.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.dAQ.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.dAR.prototype={
$0(){var w=this.a
w.x=D.Qv
w.y=!1},
$S:0}
A.dAS.prototype={
$0(){return this.a.y=!0},
$S:0}
A.dAT.prototype={
$0(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$$0=B.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.b
n=C.b.p(o)
m=B.V("[%(),*]",!0,!1,!1,!1)
q=C.b.p(B.a5(n,m," "))
w=7
return B.b(A.b5c(new A.dAN(q),x.D),$async$$0)
case 7:p=e
n=r.a
if(n.c==null||n.r!==o){w=1
break}n.l(new A.dAO(n,p))
t=2
w=6
break
case 4:t=3
k=s.pop()
o=r.a
if(o.c!=null&&o.r===r.b)o.l(new A.dAP(o))
w=6
break
case 3:w=2
break
case 6:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$$0,v)},
$S:3}
A.dAN.prototype={
$1(d){var w,v=$.b4().b
v===$&&B.e()
w=this.a
return v.a1("questoes").aB(0,d).jq(y.b).jq("enunciado.ilike.%"+w+"%,assunto.ilike.%"+w+"%,tema_central.ilike.%"+w+"%,disciplina.ilike.%"+w+"%,banca.ilike.%"+w+"%").co(30).aH(0,C.bh)},
$S:363}
A.dAO.prototype={
$0(){var w,v,u,t,s,r=this.a,q=B.a([],x.y)
for(v=J.ag(this.b),u=x.f,t=x.N,s=x.z;v.t();){w=v.gC(v)
J.be(q,A.eoU(B.bV(u.a(w),t,s)))}q=q
v=B.a3(q).i("W<1>")
q=B.I(new B.W(q,new A.dAM(),v),v.i("L.E"))
r.x=q
r.y=!1},
$S:0}
A.dAM.prototype={
$1(d){return d.gn8()},
$S:z+1}
A.dAP.prototype={
$0(){var w=this.a
w.x=D.Qv
w.y=!1},
$S:0}
A.dAV.prototype={
$1(d){var w=this.a
return w.length===0||C.b.k(d.b.toLowerCase(),w)||C.b.k(d.c.toLowerCase(),w)},
$S:z+3}
A.dAX.prototype={
$0(){return this.a.tC("alta")},
$S:0}
A.dAY.prototype={
$0(){return this.a.tC("favoritos")},
$S:0}
A.dAZ.prototype={
$0(){return this.a.tC("recentes")},
$S:0}
A.dAW.prototype={
$0(){return this.a.tC("desempenho")},
$S:0}
A.dB0.prototype={
$0(){return this.a.a_3(this.b)},
$S:0}
A.dB_.prototype={
$0(){return B.af(this.b,!1).al(B.bm(new A.dAU(this.a,this.c),null,x.z))},
$S:0}
A.dAU.prototype={
$1(d){var w=C.c.gN(D.Fg),v=this.b.r
return new A.D2(w,v.length!==0?v:this.a.r,!0,null)},
$S:z+0}
A.dB1.prototype={
$0(){var w=this.a
return Q.Ae(w.f,w.e)},
$S:0}
A.dAH.prototype={
$0(){var w=this.a.c
w.toString
return B.af(w,!1).al(B.bm(new A.dAG(this.b),null,x.z))},
$S:0}
A.dAG.prototype={
$1(d){return new A.D2(this.a,"",!1,null)},
$S:z+0}
A.dAI.prototype={
$0(){var w=this.a.c
w.toString
return B.af(w,!1).al(B.bm(new A.dAF(this.b),null,x.z))},
$S:0}
A.dAF.prototype={
$1(d){return new A.D2(this.a,"",!1,null)},
$S:z+0}
A.ct1.prototype={
$0(){return B.af(this.b,!1).al(B.bm(new A.ct0(this.a),null,x.z))},
$S:0}
A.ct0.prototype={
$1(d){return new A.D2(this.a.c,"",!1,null)},
$S:z+0}
A.dkZ.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new A.dkY(w,d))},
$S:370}
A.dkY.prototype={
$0(){return this.a.at=this.b},
$S:0}
A.dkC.prototype={
$0(){return this.a.at=this.b},
$S:0}
A.dkD.prototype={
$0(){return this.a.at=this.b},
$S:0}
A.dkE.prototype={
$0(){return this.a.at=this.b},
$S:0}
A.dkG.prototype={
$0(){var w=this.a
w.x=!0
w.Q=w.z=!1
C.c.a9(w.r)},
$S:0}
A.dkH.prototype={
$0(){return this.a.y=!0},
$S:0}
A.dkI.prototype={
$1(d){var w,v,u,t=$.b4().b
t===$&&B.e()
w=t.a1("questoes").aB(0,d)
w=w.jq(y.b)
t=this.a
if(t!=null){u=w
w=B.jK(u.eP(u.eQ("disciplina","ilike."+("%"+t+"%"))),u.$ti.c)}t=this.b
if(t.length!==0){u=B.V("[%(),*]",!0,!1,!1,!1)
v=C.b.p(B.a5(t,u," "))
if(J.aq(v)!==0)w=w.jq("enunciado.ilike.%"+B.n(v)+"%,assunto.ilike.%"+B.n(v)+"%,tema_central.ilike.%"+B.n(v)+"%,banca.ilike.%"+B.n(v)+"%")}t=this.c
return J.ef2(w,"id").cO(t,t+50-1).aH(0,C.ds)},
$S:363}
A.dkJ.prototype={
$1(d){return d.gn8()},
$S:z+1}
A.dkK.prototype={
$0(){var w=this.a,v=this.b
C.c.v(w.r,v)
w.Q=v.length<50
w.y=w.x=!1},
$S:0}
A.dkL.prototype={
$1(d){var w=this.a
if(w.c!=null)w.aK1(C.c.gN(w.r))},
$S:5}
A.dkM.prototype={
$0(){var w=this.a
w.z=w.r.length===0
w.y=w.x=!1},
$S:0}
A.dkF.prototype={
$0(){var w=this.a
w.w=this.b
w.Db(!0)},
$S:0}
A.dkB.prototype={
$1(d){var w,v,u,t,s,r,q,p=null,o="cerca el\xe9trica",n="Jaime",m=B.ae(d,C.Y,x.w).w,l=B.aR(B.u(p,p,C.h,p,p,new B.r(Ae.dR,p,p,B.q(999),p,p,C.l),p,5,p,p,p,p,p,44),p,p,p),k=B.a([],x.s),j=this.b,i=j.f
if(i.length!==0)k.push(i)
i=j.w
if(i.length!==0)k.push(i)
i=j.x
if(i!=null)k.push(B.n(i))
i=this.a
k=B.d(C.c.a5(k," \xb7 "),p,p,p,p,p,B.ad(p,p,i.a.c.f,p,p,p,p,p,p,p,p,12.5,p,p,C.q,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
w=j.b
v=x.p
u=B.a([new T.jI(B.d(w,p,p,p,p,p,F.UX,p,p,p),p),C.J],v)
for(t=j.c,t=new B.bw(t,B.M(t).i("bw<1,2>")).gU(0),s=j.d;t.t();){r=t.d
q=r.a
C.c.v(u,B.a([new A.aTs(q,r.b,q===s,i.a.c.f,p),C.L],v))}u.push(C.L)
u.push(B.d("Gabarito: "+s.toUpperCase(),p,p,p,p,p,B.ad(p,p,i.a.c.f,p,p,p,p,p,p,p,p,14,p,p,C.q,p,p,!0,p,p,p,p,p,p,p,p),p,p,p))
t=j.e
if(t.length!==0)C.c.v(u,B.a([C.Z,D.efI,C.ai,B.d(t,p,p,p,p,p,D.ecJ,p,p,p)],v))
l=B.a([l,C.J,k,C.z,new B.bR(1,C.ap,B.dn(B.w(u,C.n,p,C.d,C.e,0,C.j),p,C.E,p,p,p,p,!1,C.C),p),C.bz],v)
k=C.b.p(j.y).length===0
if(k)u=C.b.k(w,o)&&C.b.k(w,n)
else u=!0
if(u)C.c.v(l,B.a([Aa.dd(I.a4G,D.fhj,D.emH,new A.dkA(i,d,j),B.c_(i.a.c.f,p,p,p,p,p,p,A2.wj,p,p,new B.bi(B.q(14),C.A),p,p,p)),C.z],v))
j=i.a.c.f.j(0.14)
u=B.q(14)
i=B.am(C.d2,i.a.c.f,p,p,p,20)
t=C.b.k(w,o)
if(t&&C.b.k(w,n)&&k)k="Piloto com quest\xe3o vis\xedvel, destaque sincronizado e certa por \xfaltimo. Ative a Transcri\xe7\xe3o no player."
else{if(k)k=t&&C.b.k(w,n)
else k=!0
k=k?"\xc1udio comentado pronto. Ative a Transcri\xe7\xe3o no player para acompanhar o coment\xe1rio.":"\xc1udio comentado desta quest\xe3o em produ\xe7\xe3o. Ele aparece aqui assim que o \xe1udio ficar pronto."}l.push(B.u(p,B.F(B.a([i,C.ag,B.a1(B.d(k,p,p,p,p,p,B.ad(p,p,C.f,p,p,p,p,p,p,p,p,12.5,p,p,p,p,1.35,!0,p,p,p,p,p,p,p,p),p,p,p),1)],v),C.i,p,C.d,C.e,0,p),C.h,p,p,new B.r(j,p,p,u,p,p,C.l),p,p,p,p,C.hy,p,p,p))
return B.cp(!0,new B.b6(new B.aE(0,1/0,0,m.a.b*0.88),new B.B(F.Nr,B.w(l,C.n,p,C.d,C.F,0,C.j),p),p),C.W,!0)},
$S:53}
A.dkA.prototype={
$0(){var w=0,v=B.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$$0=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:k=u.b
j=B.af(k,!0).c
j.toString
B.af(k,!1).cd()
k=u.c
t=k.y
s=C.b.p(t).length===0
r=$.cR()
q=s?"questao-comentada-oab13-q61-penal":"questao-comentada-"+k.a
if(s)p="OAB 13 \xb7 Quest\xe3o 61"
else{p=k.r
p=p.length!==0?p:k.f}o=s?"Direito Penal \xb7 Droll Barge":k.f
if(s)t="https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/questoes-comentadas/oab13-q61-penal-droll-barge.mp3"
n=u.a.a.c
m=s?D.c7w:C.eu
l=s?D.aOy:null
r.kG(B.a([U.oX(null,null,null,n.f,V.f8,null,null,!1,null,null,Ai.pp,q,!1,!0,l,null,null,o,C.ew,p,m,k.e,t)],x.I))
w=j.e!=null?2:3
break
case 2:w=4
return B.b(B.xy(j,null,null,null),$async$$0)
case 4:case 3:return B.k(null,v)}})
return B.l($async$$0,v)},
$S:3}
A.dkV.prototype={
$0(){return B.af(this.a,!1).dd()},
$S:0}
A.dkW.prototype={
$1(d){var w=this.a
return w.l(new A.dkU(w,d))},
$S:2}
A.dkU.prototype={
$0(){return this.a.as=B.aA2(I.a9J,this.b)},
$S:0}
A.dkX.prototype={
$0(){var w=this.a
return Q.Ae(w.d,w.f)},
$S:0}
A.dkP.prototype={
$0(){return this.a.Db(!0)},
$S:0}
A.dkQ.prototype={
$1(d){return this.a.at.k(0,d.a)},
$S:z+1}
A.dkR.prototype={
$2(d,e){return C.m.ac(e.garR(),d.garR())},
$S:z+5}
A.dkT.prototype={
$2(d,e){return C.Z},
$S:11}
A.dkS.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.b
if(e>=o.length)return I.a28
w=o[e]
o=w.r
o=o.length!==0?o:w.f
v=A.eso(w)
u=this.a
t=u.a.c
if(C.b.p(w.y).length===0){s=w.b
s=C.b.k(s,"cerca el\xe9trica")&&C.b.k(s,"Jaime")}else s=!0
r=w.a
q=x.O
return H.p3(56,new B.z("questoes-comentadas-favorito-"+r,q),new B.z("questoes-comentadas-item-"+r,q),!1,t.f,s,u.at.k(0,r),p,new A.dkN(u,w),new A.dkO(u,w),p,p,v,o,p)},
$S:330}
A.dkN.prototype={
$0(){return this.a.a4l(this.b)},
$S:0}
A.dkO.prototype={
$0(){return this.a.aK1(this.b)},
$S:0}
A.dNx.prototype={
$1(d){var w=this
return new A.UD(w.a,w.b,w.c,w.d,w.e,w.f,w.r,null)},
$S:z+6}
A.cW4.prototype={
$1(d){return C.b.k(A.erC(d.a+" "+d.b),this.a)},
$S:z+7}
A.cW5.prototype={
$0(){return B.af(this.a,!1).dd()},
$S:0}
A.cW6.prototype={
$1(d){var w=this.a
return w.l(new A.cVI(w,d))},
$S:2}
A.cVI.prototype={
$0(){return this.a.e=this.b},
$S:0}
A.cW7.prototype={
$2(d,e){var w,v,u,t=null,s=this.b[e],r=s.d
if(r==null)r=this.a.a.r
w=s.e==null
v=w?C.ba:P.jE
u=w?t:new A.cVH(d,s)
return new B.B(C.bM,H.p3(56,t,t,!1,r,!w,t,s.c,t,u,t,t,s.b,s.a,v),t)},
$S:90}
A.cVH.prototype={
$0(){B.af(this.a,!1).cd()
this.b.e.$0()},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_1u,u=a._instance_0u
w(A,"f7R","eT1",8)
v(A.aql.prototype,"gakJ","akK",2)
var t
u(t=A.apV.prototype,"gbNv","bNw",4)
v(t,"gakJ","akK",2)})();(function inheritance(){var w=a.inheritMany
w(B.T,[A.pO,A.tY,A.pk,A.As,A.bF9])
w(B.Q,[A.LY,A.D2,A.UD])
w(B.Z,[A.aql,A.apV,A.b0o])
w(B.bA,[A.dB3,A.dAN,A.dAM,A.dAV,A.dAU,A.dAG,A.dAF,A.ct0,A.dkZ,A.dkI,A.dkJ,A.dkL,A.dkB,A.dkW,A.dkQ,A.dNx,A.cW4,A.cW6])
w(B.c7,[A.dB2,A.dAJ,A.dAK,A.dAL,A.dAQ,A.dAR,A.dAS,A.dAT,A.dAO,A.dAP,A.dAX,A.dAY,A.dAZ,A.dAW,A.dB0,A.dB_,A.dB1,A.dAH,A.dAI,A.ct1,A.dkY,A.dkC,A.dkD,A.dkE,A.dkG,A.dkH,A.dkK,A.dkM,A.dkF,A.dkA,A.dkV,A.dkU,A.dkX,A.dkP,A.dkN,A.dkO,A.cW5,A.cVI,A.cVH])
w(B.S,[A.aTu,A.aTs])
w(B.cn,[A.dkR,A.dkT,A.dkS,A.cW7])})()
B.bl(b.typeUniverse,JSON.parse('{"D2":{"Q":[],"h":[]},"UD":{"Q":[],"h":[]},"LY":{"Q":[],"h":[]},"aql":{"Z":["LY"]},"aTu":{"S":[],"h":[]},"apV":{"Z":["D2"]},"aTs":{"S":[],"h":[]},"b0o":{"Z":["UD"]}}'))
var y={b:"gabarito_comentado.not.is.null,comentario_ia.not.is.null"}
var x=(function rtii(){var w=B.G
return{I:w("o<jm>"),Y:w("o<eI>"),s:w("o<c>"),p:w("o<h>"),y:w("o<tY>"),D:w("N<U<c,@>>"),a:w("U<c,@>"),f:w("U<@,@>"),w:w("dc"),P:w("bH"),N:w("c"),O:w("z<c>"),G:w("W<pO>"),L:w("tY"),z:w("@"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.dPT=new A.pk("enunciado-1","Jaime, objetivando ",null,null,null)
D.dPN=new A.pk("enunciado-1","proteger sua resid\xeancia",4280468830,"chave-proteger","Proteger a resid\xeancia")
D.dPO=new A.pk("enunciado-1",", instala uma cerca el\xe9trica no muro. ",null,null,null)
D.dPU=new A.pk("enunciado-2","Cl\xe1udio, com o intuito de furtar a casa, resolve pular o muro, acreditando que escaparia da ",null,null,null)
D.dPM=new A.pk("enunciado-2","cerca el\xe9trica bem vis\xedvel",4281908728,"chave-visivel","Cerca bem vis\xedvel")
D.dPS=new A.pk("enunciado-2",". ",null,null,null)
D.dPW=new A.pk("enunciado-3","Ele leva um choque do mecanismo de prote\xe7\xe3o. ",null,null,null)
D.dPP=new A.pk("enunciado-4","Por sofrer de doen\xe7a cardiovascular, falece quase instantaneamente. ",null,null,null)
D.dPR=new A.pk("enunciado-5","A per\xedcia constatou que a descarga ",null,null,null)
D.dPV=new A.pk("enunciado-5","n\xe3o era suficiente para matar uma pessoa em condi\xe7\xf5es normais de sa\xfade",4294677052,"chave-normal","N\xe3o mataria uma pessoa normal")
D.dPQ=new A.pk("enunciado-5",", ",null,null,null)
D.dPL=new A.pk("enunciado-6","mas foi suficiente para provocar o \xf3bito de Cl\xe1udio em virtude de sua cardiopatia.",null,null,null)
D.acT=w([D.dPT,D.dPN,D.dPO,D.dPU,D.dPM,D.dPS,D.dPW,D.dPP,D.dPR,D.dPV,D.dPQ,D.dPL],B.G("o<pk>"))
D.aCv=new A.As("A","Jaime deve responder por homic\xeddio culposo, na modalidade culpa consciente.","C\xf3digo Penal, art. 18, II: culpa exige imprud\xeancia, neglig\xeancia ou imper\xedcia.")
D.aCy=new A.As("B","Jaime deve responder por homic\xeddio doloso, na modalidade dolo eventual.","C\xf3digo Penal, art. 18, I: dolo eventual \xe9 assumir o risco do resultado.")
D.aCw=new A.As("C","Pode ser aplicado o instituto do resultado diverso do pretendido.","C\xf3digo Penal, art. 74: resultado diverso do pretendido pede erro na execu\xe7\xe3o.")
D.aCx=new A.As("D","Pode ser aplicado o instituto da leg\xedtima defesa preordenada.","C\xf3digo Penal, arts. 23, II, e 25: leg\xedtima defesa com meios necess\xe1rios e uso moderado.")
D.PY=w([D.aCv,D.aCy,D.aCw,D.aCx],B.G("o<As>"))
D.aOy=new A.bF9()
D.fgj=new B.z("questoes-busca-esqueleto",x.O)
D.b9O=new H.td(8,D.fgj)
D.bes=new E.Y(0,0,4.72,"Uma cerca el\xe9trica, um ladr\xe3o e uma morte que ningu\xe9m previu.",G.b6,"titulo")
D.bmU=new E.Y(0,4.72,10.08,"Quest\xe3o sessenta e um do d\xe9cimo terceiro Exame da OAB, Direito Penal.",G.c1,"titulo")
D.bj7=new E.Y(1,10.08,13.24,"Primeiro, olhe a quest\xe3o comigo.",G.b6,"enunciado")
D.biQ=new E.Y(1,13.24,18.4,"Jaime, para proteger a resid\xeancia, instala uma cerca el\xe9trica no muro.",F.w,"enunciado-1")
D.bdF=new E.Y(1,18.4,24.52,"Cl\xe1udio tenta pular o muro para furtar a casa, mesmo vendo a cerca bem vis\xedvel.",F.w,"enunciado-2")
D.bkR=new E.Y(1,24.52,27.4,"Ele leva o choque do mecanismo de prote\xe7\xe3o.",F.w,"enunciado-3")
D.bgj=new E.Y(1,27.4,31.92,"Mas Cl\xe1udio tinha doen\xe7a cardiovascular e morre quase na hora.",F.w,"enunciado-4")
D.bpi=new E.Y(1,31.92,38.08,"A per\xedcia diz: a descarga n\xe3o mataria uma pessoa em condi\xe7\xf5es normais de sa\xfade.",F.w,"enunciado-5")
D.bh5=new E.Y(1,38.08,42.88,"Ela s\xf3 foi suficiente para matar Cl\xe1udio por causa da cardiopatia dele.",F.w,"enunciado-6")
D.bjW=new E.Y(2,42.88,47.36,"Agora preste aten\xe7\xe3o nas tr\xeas palavras que decidem tudo.",G.b6,"chaves")
D.bdL=new E.Y(2,47.36,49.28,"Proteger a resid\xeancia.",G.eJ,"chave-proteger")
D.bkC=new E.Y(2,49.28,51.08,"Cerca bem vis\xedvel.",G.eJ,"chave-visivel")
D.bm9=new E.Y(2,51.08,54.64,"N\xe3o mataria uma pessoa normal.",G.eJ,"chave-normal")
D.beT=new E.Y(2,54.64,59.24,"Guarde isso. A banca colocou cada detalhe de prop\xf3sito.",F.w,"chaves")
D.bo1=new E.Y(3,59.24,63.72,"Vamos descartar as erradas primeiro. A certa fica por \xfaltimo.",G.b6,"alternativas")
D.bja=new E.Y(3,63.72,68.44,"Alternativa A: homic\xeddio culposo, culpa consciente.",F.w,"alt-a")
D.bh4=new E.Y(3,68.44,74.48,"Descarta. Culpa consciente exige prever o resultado e confiar que ele n\xe3o vai acontecer.",F.w,"alt-a-descarta")
D.bl3=new E.Y(3,74.48,80.68,"Aqui, a per\xedcia afasta a previsibilidade da morte: o choque n\xe3o era letal para uma pessoa normal.",F.w,"alt-a-descarta")
D.bl_=new E.Y(3,80.68,91.84,"Base legal: o artigo dezoito, inciso dois, do C\xf3digo Penal exige imprud\xeancia, neglig\xeancia ou imper\xedcia, e aqui falta a previsibilidade da morte.",F.w,"alt-a-descarta")
D.bhw=new E.Y(4,91.84,95.96,"Alternativa B: homic\xeddio doloso, dolo eventual.",F.w,"alt-b")
D.bg8=new E.Y(4,95.96,101.36,"Descarta tamb\xe9m. Dolo eventual \xe9 prever a morte e aceitar esse resultado.",F.w,"alt-b-descarta")
D.bjq=new E.Y(4,101.36,107.56,"Jaime instalou prote\xe7\xe3o vis\xedvel contra invas\xe3o. N\xe3o h\xe1 sinal de que aceitou matar algu\xe9m.",F.w,"alt-b-descarta")
D.bke=new E.Y(4,107.56,118.24,"Base legal: o artigo dezoito, inciso um, do C\xf3digo Penal s\xf3 fala em dolo eventual quando o agente assume o risco de produzir o resultado.",F.w,"alt-b-descarta")
D.bej=new E.Y(5,118.24,122.4,"Alternativa C: resultado diverso do pretendido.",F.w,"alt-c")
D.bkG=new E.Y(5,122.4,130.76,"Descarta. Esse instituto trata de erro na execu\xe7\xe3o, quando o agente atinge pessoa ou bem diferente do alvo.",F.w,"alt-c-descarta")
D.bfG=new E.Y(5,130.76,136.92,"Aqui n\xe3o houve desvio de alvo. O mecanismo atingiu justamente quem tentava invadir.",F.w,"alt-c-descarta")
D.bpa=new E.Y(5,136.92,146.52,"Base legal: o resultado diverso do pretendido est\xe1 no artigo setenta e quatro do C\xf3digo Penal e pede erro na execu\xe7\xe3o, que n\xe3o houve aqui.",F.w,"alt-c-descarta")
D.bjl=new E.Y(6,146.52,150.08,"Sobrou uma. E agora sim, a certa.",G.b6,"sobrou")
D.bho=new E.Y(6,150.08,153.72,"Alternativa D: leg\xedtima defesa preordenada.",F.w,"alt-d")
D.bgT=new E.Y(6,153.72,161.56,"\xc9 o gabarito. Jaime preparou antes um meio de defesa para reagir a uma agress\xe3o futura e eventual.",F.w,"alt-d-certa")
D.bmH=new E.Y(6,161.56,169.64,"A cerca era vis\xedvel, protegia a casa e n\xe3o era letal em condi\xe7\xf5es normais. Sem excesso, n\xe3o vira homic\xeddio.",F.w,"alt-d-certa")
D.bfK=new E.Y(6,169.64,183.64,"Base legal: a leg\xedtima defesa est\xe1 nos artigos vinte e tr\xeas, inciso dois, e vinte e cinco do C\xf3digo Penal, usando moderadamente os meios necess\xe1rios contra agress\xe3o injusta, atual ou iminente.",F.w,"alt-d-certa")
D.bnx=new E.Y(7,183.64,186.24,"Frase para levar para a prova.",G.b6,"fecho")
D.bio=new E.Y(7,186.24,193.36,"Defesa mec\xe2nica vis\xedvel e proporcional, sem excesso, \xe9 leg\xedtima defesa preordenada.",G.c1,"fecho")
D.bg3=new E.Y(7,193.36,200.5,"Viu o caminho? Destaque as palavras chave, descarte as erradas e deixe a certa aparecer por \xfaltimo.",F.w,"fecho")
D.c7w=w([D.bes,D.bmU,D.bj7,D.biQ,D.bdF,D.bkR,D.bgj,D.bpi,D.bh5,D.bjW,D.bdL,D.bkC,D.bm9,D.beT,D.bo1,D.bja,D.bh4,D.bl3,D.bl_,D.bhw,D.bg8,D.bjq,D.bke,D.bej,D.bkG,D.bfG,D.bpa,D.bjl,D.bho,D.bgT,D.bmH,D.bfK,D.bnx,D.bio,D.bg3],B.G("o<Y>"))
D.aQO=new A.pO("todas","Todas as mat\xe9rias","Quest\xf5es comentadas de todas as \xe1reas",null,2,C.dQ,C.k9)
D.aQT=new A.pO("constitucional","Direito Constitucional","Constitui\xe7\xe3o, direitos e garantias fundamentais","Constitucional",3,C.o,C.eg)
D.aQQ=new A.pO("penal","Direito Penal","Crimes, penas e parte geral","Direito Penal",3,C.cA,C.cn)
D.aQP=new A.pO("processo-penal","Processo Penal","Inqu\xe9rito, a\xe7\xe3o penal e procedimentos","Processo Penal",3,Z.jm,Ab.P_)
D.aQU=new A.pO("civil","Direito Civil","Pessoas, bens, obriga\xe7\xf5es e contratos","Direito Civil",2,C.bk,Y.rs)
D.aQS=new A.pO("processo-civil","Processo Civil","CPC, peti\xe7\xe3o inicial, recursos e execu\xe7\xe3o","Processo Civil",3,C.k1,C.bW)
D.aQR=new A.pO("administrativo","Direito Administrativo","Administra\xe7\xe3o p\xfablica, atos e licita\xe7\xf5es","Administrativo",2,C.fe,Af.nN)
D.aQW=new A.pO("trabalho","Direito do Trabalho","CLT, contrato de trabalho e processo trabalhista","Trabalho",2,C.kx,C.il)
D.aQX=new A.pO("tributario","Direito Tribut\xe1rio","Tributos, CTN e sistema tribut\xe1rio","Tribut\xe1rio",2,C.ns,A6.pn)
D.aQV=new A.pO("empresarial","Direito Empresarial","Empresas, sociedades e t\xedtulos de cr\xe9dito","Empresarial",1,C.ea,C.P3)
D.Fg=w([D.aQO,D.aQT,D.aQQ,D.aQP,D.aQU,D.aQS,D.aQR,D.aQW,D.aQX,D.aQV],B.G("o<pO>"))
D.Qv=w([],x.y)
D.eks=new B.H("Nenhuma quest\xe3o comentada com esse nome.",null,Ag.wA,C.I,null,null,null,null,null,null,null)
D.dmz=new B.B(Ad.jv,D.eks,null)
D.fie=new B.z("questoes-comentadas-esqueleto-lista",x.O)
D.b9Q=new H.td(8,D.fie)
D.dVZ=new L.dh(D.b9Q,null)
D.dVQ=new B.iL(F.uE,D.dVZ,null)
D.e0U=new B.t(!0,C.f0,null,null,null,null,13.5,C.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecJ=new B.t(!0,C.f0,null,null,null,null,14,C.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efI=new B.H("Coment\xe1rio",null,C.h4,null,null,null,null,null,null,null,null)
D.emH=new B.H("Ouvir quest\xe3o comentada",null,Ac.bY,null,null,null,null,null,null,null,null)
D.eta=new B.H("N\xe3o foi poss\xedvel carregar as quest\xf5es.",null,C.bu,null,null,null,null,null,null,null,null)
D.ey5=new M.oy("Mat\xe9rias","Na ordem de import\xe2ncia para a prova",C.aV,C.dQ,null)
D.ey8=new M.oy("Quest\xf5es encontradas","Toque para abrir a quest\xe3o comentada",C.k9,C.dQ,null)
D.fgU=new B.z("questoes-comentadas-busca",x.O)
D.fhj=new B.z("questoes-comentadas-piloto-penal",x.O)
D.fkB=new B.z("voltar-topo-questoes-comentadas-audio",x.O)})()};
(a=>{a["4OhdvgiY7bNh0WzWgNUjIueaxhU="]=a.current})($__dart_deferred_initializers__);