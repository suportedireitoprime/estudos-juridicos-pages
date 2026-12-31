((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,U,V,W,X,Y,Z,H,M,A_,A0,A1,A2,N,O,K,A3,A4,A5,A6,E,F,I,A={
xI(d){var w=d==null?null:C.b.p(J.a0(d))
return w==null?"":w},
eWb(d){return A.eby(d)},
eby(d){var w,v,u,t,s,r,q,p,o,n,m,l="gabarito_comentado",k=x.N,j=B.J(k,k)
for(k=J.Q(d),w=0;w<5;++w){v=Ah.Q4[w]
u=k.h(d,"alt_"+v)
t=u==null?null:C.b.p(J.a0(u))
if(t==null)t=""
if(t.length!==0)j.n(0,v,t)}u=A.xI(k.h(d,"gabarito_oficial"))
u=B.V("[a-e]",!0,!1,!1,!1).bq(u.toLowerCase())
v=u==null?null:u.b[0]
if(v==null)v=""
s=A.xI(k.h(d,l)).length!==0?A.xI(k.h(d,l)):A.xI(k.h(d,"comentario_ia"))
u=A.xI(k.h(d,"id"))
r=A.xI(k.h(d,"enunciado"))
q=A.xI(k.h(d,"disciplina"))
p=A.xI(k.h(d,"assunto")).length!==0?A.xI(k.h(d,"assunto")):A.xI(k.h(d,"tema_central"))
o=A.xI(k.h(d,"banca"))
n=k.h(d,"ano")
n=typeof n=="number"?C.k.ab(n):B.be(A.xI(n),null)
m=k.h(d,"audio_url")
if(m==null)m=k.h(d,"audio_comentado_url")
m=A.xI(m==null?k.h(d,"comentario_audio_url"):m)
B.c8(k.h(d,"audio_duracao_segundos"))
return new A.m7(u,r,j,v,s,q,p,o,n,m)},
b5B(d){return A.eYS(d)},
eYS(d){var w=0,v=B.m(x._),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$b5B=B.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(d.c.a>=2){u=d
w=1
break}o=d.a
n=$.a4N.H(0,o)
if(n!=null){$.a4N.n(0,o,n)
u=n
w=1
break}t=4
r=new A.dPN(d)
q=null
t=8
w=11
return B.b(r.$1("id,disciplina,assunto,tema_central,ano,banca,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,gabarito_comentado,comentario_ia,audio_url,audio_duracao_segundos"),$async$b5B)
case 11:q=f
t=4
w=10
break
case 8:t=7
k=s.pop()
w=12
return B.b(r.$1("id,disciplina,assunto,tema_central,ano,banca,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,gabarito_comentado,comentario_ia"),$async$b5B)
case 12:q=f
w=10
break
case 7:w=4
break
case 10:if(!x.j.b(q)||J.bA(q)){u=null
w=1
break}p=A.eby(B.bP(x.f.a(J.eE(q)),x.N,x.z))
$.a4N.n(0,o,p)
for(o=B.M($.a4N).i("bn<1>");$.a4N.a>24;){l=new B.bn($.a4N,o).gT(0)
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
return B.l($async$b5B,v)},
b5M(d,e){return A.eZp(d,e,e)},
eZp(d,e,f){var w=0,v=B.m(f),u,t=2,s=[],r,q,p
var $async$b5M=B.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:t=4
w=7
return B.b(d.$1("id,disciplina,assunto,tema_central,ano,banca,enunciado,gabarito_oficial,audio_url,audio_duracao_segundos"),$async$b5M)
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
return B.l($async$b5M,v)},
evo(d){var w=x.s,v=B.a([],w),u=d.w
if(u.length!==0)v.push(u)
u=d.x
if(u!=null)v.push(B.n(u))
v.push("gabarito "+d.d.toUpperCase())
v.push(E.b7O(d.gash()).a)
return C.c.a5(B.a([C.c.a5(v," \xb7 "),d.b],w),"\n")},
eSw(){return new A.M1(null)},
dPj(d,e,f,g,h,i,j,k){return B.ag(d,!1).al(B.bo(new A.dPo(e,k,g,h,f,i,j),new B.fC("atalho-"+e,null),x.H))},
euz(d){var w,v,u,t,s,r
for(w=d.toLowerCase().split(""),v=w.length,u=0,t="";u<v;++u){s=w[u]
r=C.o0.h(0,s)
t+=r==null?s:r}return t.charCodeAt(0)==0?t:t},
pZ:function pZ(d,e,f,g,h,i,j){var _=this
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
dPN:function dPN(d){this.a=d},
M1:function M1(d){this.a=d},
aqE:function aqE(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.c=_.a=_.z=_.y=_.x=_.w=null},
dCR:function dCR(d){this.a=d},
dCQ:function dCQ(d,e){this.a=d
this.b=e},
dCw:function dCw(d,e){this.a=d
this.b=e},
dCx:function dCx(d,e){this.a=d
this.b=e},
dCy:function dCy(d,e){this.a=d
this.b=e},
dCD:function dCD(d,e){this.a=d
this.b=e},
dCE:function dCE(d){this.a=d},
dCF:function dCF(d){this.a=d},
dCG:function dCG(d,e){this.a=d
this.b=e},
dCA:function dCA(d){this.a=d},
dCB:function dCB(d,e){this.a=d
this.b=e},
dCz:function dCz(){},
dCC:function dCC(d){this.a=d},
dCI:function dCI(d){this.a=d},
dCK:function dCK(d){this.a=d},
dCL:function dCL(d){this.a=d},
dCM:function dCM(d){this.a=d},
dCJ:function dCJ(d){this.a=d},
dCO:function dCO(d,e){this.a=d
this.b=e},
dCN:function dCN(d,e,f){this.a=d
this.b=e
this.c=f},
dCH:function dCH(d,e){this.a=d
this.b=e},
dCP:function dCP(d){this.a=d},
dCu:function dCu(d,e){this.a=d
this.b=e},
dCt:function dCt(d){this.a=d},
dCv:function dCv(d,e){this.a=d
this.b=e},
dCs:function dCs(d){this.a=d},
aTW:function aTW(d,e){this.c=d
this.a=e},
cue:function cue(d,e){this.a=d
this.b=e},
cud:function cud(d){this.a=d},
D9:function D9(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aqc:function aqc(d,e,f,g,h,i){var _=this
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
dmq:function dmq(d){this.a=d},
dmp:function dmp(d,e){this.a=d
this.b=e},
dm3:function dm3(d,e){this.a=d
this.b=e},
dm4:function dm4(d,e){this.a=d
this.b=e},
dm5:function dm5(d,e){this.a=d
this.b=e},
dm7:function dm7(d){this.a=d},
dm8:function dm8(d){this.a=d},
dm9:function dm9(d,e,f){this.a=d
this.b=e
this.c=f},
dma:function dma(){},
dmb:function dmb(d,e){this.a=d
this.b=e},
dmc:function dmc(d){this.a=d},
dmd:function dmd(d){this.a=d},
dm6:function dm6(d,e){this.a=d
this.b=e},
dm1:function dm1(d){this.a=d},
dm2:function dm2(d,e){this.a=d
this.b=e},
dm0:function dm0(d){this.a=d},
dm_:function dm_(d,e,f){this.a=d
this.b=e
this.c=f},
dmm:function dmm(d){this.a=d},
dmn:function dmn(d){this.a=d},
dml:function dml(d,e){this.a=d
this.b=e},
dmo:function dmo(d){this.a=d},
dmg:function dmg(d){this.a=d},
dmh:function dmh(d){this.a=d},
dmi:function dmi(){},
dmk:function dmk(){},
dmj:function dmj(d,e){this.a=d
this.b=e},
dme:function dme(d,e){this.a=d
this.b=e},
dmf:function dmf(d,e){this.a=d
this.b=e},
aTU:function aTU(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
dPo:function dPo(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
UH:function UH(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b0U:function b0U(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cXI:function cXI(d){this.a=d},
cXJ:function cXJ(d){this.a=d},
cXK:function cXK(d){this.a=d},
cXl:function cXl(d,e){this.a=d
this.b=e},
cXL:function cXL(d,e){this.a=d
this.b=e},
cXk:function cXk(d,e){this.a=d
this.b=e},
ps:function ps(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Az:function Az(d,e,f){this.a=d
this.b=e
this.c=f},
bFu:function bFu(){}},D,A7,A8,A9,Aa,Ab,Ac,P,Q,L,R,Ad,S,Ae,T,Af,G,Ag,Ah,Ai,Aj,Ak,Al,Am
J=c[1]
B=c[0]
C=c[2]
U=c[535]
V=c[921]
W=c[1001]
X=c[235]
Y=c[225]
Z=c[568]
H=c[262]
M=c[270]
A_=c[882]
A0=c[250]
A1=c[268]
A2=c[539]
N=c[216]
O=c[721]
K=c[443]
A3=c[429]
A4=c[744]
A5=c[881]
A6=c[319]
E=c[154]
F=c[879]
I=c[1000]
A=a.updateHolder(c[19],A)
D=c[981]
A7=c[1002]
A8=c[440]
A9=c[829]
Aa=c[463]
Ab=c[534]
Ac=c[846]
P=c[703]
Q=c[249]
L=c[298]
R=c[239]
Ad=c[223]
S=c[178]
Ae=c[631]
T=c[291]
Af=c[356]
G=c[887]
Ag=c[383]
Ah=c[679]
Ai=c[851]
Aj=c[280]
Ak=c[458]
Al=c[922]
Am=c[880]
A.pZ.prototype={
gaq(){return this.b}}
A.m7.prototype={
gash(){var w=this.f.toLowerCase()
if(C.b.k(w,"constitucional")||C.b.k(w,"penal")||C.b.k(w,"processo civil"))return 3
if(C.b.k(w,"empresarial"))return 1
return 2}}
A.M1.prototype={
J(){var w=null
return new A.aqE(new B.cq(C.aZ,$.az()),B.jF(!0,w,!0,!0,w,w,!1),B.iD(0,!0,w,w))}}
A.aqE.prototype={
galN(){var w=this.x
return w==null?this.x=D.QC:w},
gbuC(){var w=this.z
return w==null?this.z=B.ar(x.N):w},
a2(){this.a7()
E.IW("questoes-comentadas").b1(new A.dCR(this),x.P)},
a_7(d){return this.bgM(d)},
bgM(d){var w=0,v=B.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$a_7=B.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:p=s.gbuC()
o=B.cs(p,x.N)
n=d.a
if(!o.H(0,n))o.E(0,n)
s.l(new A.dCw(s,o))
u=3
w=6
return B.b(E.Bj("questoes-comentadas",n,p),$async$a_7)
case 6:r=f
if(s.c!=null)s.l(new A.dCx(s,r))
u=1
w=5
break
case 3:u=2
m=t.pop()
if(s.c!=null)s.l(new A.dCy(s,p))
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
v.a4$=$.az()
v.X$=0
w.e.m()
w.f.m()
w.a_()},
al9(d){var w,v=this
v.l(new A.dCD(v,d))
w=v.w
if(w!=null)w.V(0)
if(C.b.p(d).length<2){v.l(new A.dCE(v))
return}v.l(new A.dCF(v))
v.w=B.cx(C.dK,new A.dCG(v,d))},
A(a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="questoes-comentadas-audio",a1="Buscar quest\xe3o, assunto ou banca",a2=C.b.p(e.r).toLowerCase(),a3=x.G,a4=B.I(new B.X(D.Fo,new A.dCI(a2),a3),a3.i("N.E"))
a3=e.f
w=A1.JW(A0.a5c(new A.dCJ(e),new A.dCK(e),new A.dCL(e),new A.dCM(e)),e.d,e.e,a1,"Busca s\xf3 das Quest\xf5es Comentadas",a0,C.dI,C.xG,"Ou\xe7a a quest\xe3o, o gabarito e o coment\xe1rio de cada alternativa.","assets/images/questoes-comentadas-painel.webp",e.gal8(),d,!1,"Quest\xf5es","Comentadas")
v=x.p
u=B.a([],v)
if(a2.length!==0){t=B.a([],v)
s=e.y
if(s===!0)C.c.v(t,B.a([D.ba5,C.Z],v))
if(e.galN().length!==0){s=B.a([D.eA9,C.z],v)
for(r=e.galN(),q=r.length,p=x.O,o=x.s,n=x.N,m=0;m<r.length;r.length===q||(0,B.L)(r),++m){l=r[m]
k=B.a([],o)
j=l.f
if(j.length!==0)k.push(j)
j=l.r
if(j.length!==0)k.push(j)
i=C.c.a5(k," \xb7 ")
k=i.length===0?"Quest\xe3o comentada":i
j=A.evo(l)
if(C.b.p(l.y).length===0){h=l.b
if(B.df(h,"cerca el\xe9trica",0))h=B.df(h,"Jaime",0)
else h=!1}else h=!0
g=e.z
if(g==null)g=e.z=B.ar(n)
f=l.a
C.c.v(s,B.a([new H.nH(k,j,C.dI,h,!1,d,new A.dCN(e,a5,l),g.k(0,f),new A.dCO(e,l),d,d,d,new B.z("questoes-busca-"+f,p),new B.z("questoes-busca-favorito-"+f,p),56,d),C.M],v))}s.push(C.a8)
C.c.v(t,s)}s=e.y
if(s!==!0&&e.galN().length===0&&a4.length===0)t.push(D.dom)
C.c.v(u,t)}if(a4.length!==0){t=B.a([D.eA6,C.z],v)
for(s=a4.length,m=0;m<a4.length;a4.length===s||(0,B.L)(a4),++m)C.c.v(t,B.a([new A.aTW(a4[m],d),C.Z],v))
C.c.v(u,t)}return B.bB(d,C.L,new B.aL(C.Q,d,C.X,C.u,B.a([B.by(!0,d,B.a([w,new B.B(F.Nq,B.x(u,C.as,d,C.d,C.e,0,C.j),d)],v),a3,d,F.N1,d,d,C.C,!1),R.I_(a0,C.bw,320,new A.dCP(e),d,a1,a3)],v),d),d,d,d)},
tB(d){return this.bdx(d)},
bdx(d){var w=0,v=B.m(x.H),u=this,t,s,r,q
var $async$tB=B.i(function(e,f){if(e===1)return B.j(f,v)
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
for(r=0;r<10;++r){q=D.Fo[r]
s.push(new N.eJ(q.b,q.c,q.r,q.f,new A.dCu(u,q)))}w=8
return B.b(A.dPj(t,"questoes-comentadas-desempenho",C.dI,"N\xfameros reais desta fun\xe7\xe3o.",C.f3,s,"","Desempenho"),$async$tB)
case 8:w=3
break
case 5:t=u.c
t.toString
w=9
return B.b(A.dPj(t,"questoes-comentadas-favoritos",C.dI,"O que voc\xea marcou para voltar depois.",C.ck,O.QD,"Nenhum favorito ainda. Favorite um item e ele aparece aqui.","Favoritos"),$async$tB)
case 9:w=3
break
case 6:t=u.c
t.toString
w=10
return B.b(A.dPj(t,"questoes-comentadas-recentes",C.dI,"O que voc\xea abriu por \xfaltimo aqui.",C.e7,O.QD,"Nada recente ainda. Comece por Em Alta.","Recentes"),$async$tB)
case 10:w=3
break
case 7:t=u.c
t.toString
s=B.a([],x.Y)
for(r=0;r<10;++r){q=D.Fo[r]
s.push(new N.eJ(q.b,q.c,q.r,q.f,new A.dCv(u,q)))}w=11
return B.b(A.dPj(t,"questoes-comentadas-em-alta",C.dI,"Comece pelo mais importante.",C.dW,s,"","Em Alta"),$async$tB)
case 11:w=3
break
case 3:return B.k(null,v)}})
return B.l($async$tB,v)}}
A.aTW.prototype={
A(d){var w=null,v=this.c,u=x.p
return B.b4(!1,C.H,!0,B.r(16),B.aG(!1,B.r(16),!0,new B.B(C.b9,B.G(B.a([new B.aa(48,48,B.an(v.r,v.f,w,w,w,26),w),C.U,B.a1(B.x(B.a([B.d(v.b,w,w,w,w,w,Ai.V1,w,w,w),C.aP,B.d(v.c,w,w,w,w,w,A4.Jn,w,w,w),Af.h_,new E.a0v(v.e,w)],u),C.n,w,C.d,C.e,0,C.j),1),P.jD],u),C.i,w,C.d,C.e,0,w),w),w,!0,w,w,w,w,new B.z("questoes-comentadas-categoria-"+v.a,x.O),w,w,w,w,w,w,new A.cue(this,d),w,w,w,w,w,w,w),C.h,C.x,0,w,w,w,w,w,C.T)}}
A.D9.prototype={
J(){var w=null,v=B.iD(0,!0,w,w)
return new A.aqc(v,new B.cq(C.aZ,$.az()),B.jF(!0,w,!0,!0,w,w,!1),B.a([],x.y),I.Sj,B.ar(x.N))}}
A.aqc.prototype={
a2(){var w,v=this
v.a7()
v.d.ai(0,v.gbhB())
E.IW("questoes-comentadas").b1(new A.dmq(v),x.P)
w=v.a.d
if(w.length!==0){v.w=w
v.e.sd9(0,w)}v.D8(!0)},
a4r(d){return this.bgJ(d)},
bgJ(d){var w=0,v=B.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$a4r=B.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:p=s.at
o=B.cs(p,x.N)
n=d.a
if(!o.H(0,n))o.E(0,n)
s.l(new A.dm3(s,o))
u=3
w=6
return B.b(E.Bj("questoes-comentadas",n,p),$async$a4r)
case 6:r=f
if(s.c!=null)s.l(new A.dm4(s,r))
u=1
w=5
break
case 3:u=2
m=t.pop()
if(s.c!=null)s.l(new A.dm5(s,p))
w=5
break
case 2:w=1
break
case 5:return B.k(null,v)
case 1:return B.j(t.at(-1),v)}})
return B.l($async$a4r,v)},
m(){var w=this,v=w.ax
if(v!=null)v.V(0)
v=w.e
v.a4$=$.az()
v.X$=0
w.f.m()
w.d.m()
w.a_()},
bhC(){var w,v=this,u=v.d.f
if(u.length===0||v.y||v.Q)return
w=C.c.gd1(u).at
w.toString
u=C.c.gd1(u).Q
u.toString
if(w>u-600)v.bOu()},
D8(d){return this.bmE(d)},
bOu(){return this.D8(!1)},
bmE(d){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$D8=B.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(d)r.l(new A.dm7(r))
else r.l(new A.dm8(r))
t=4
q=r.a.c
p=q.d
o=C.b.p(r.w)
k=r.r
n=k.length
w=7
return B.b(A.b5M(new A.dm9(p,o,n),x.D),$async$D8)
case 7:m=f
j=J.du(m,x.a)
j=new B.ab(j,A.fbg(),B.M(j).i("ab<b6.E,m7>")).bI(0,new A.dma())
i=B.I(j,j.$ti.i("N.E"))
l=i
if(r.c==null){w=1
break}r.l(new A.dmb(r,l))
if(d&&r.a.e&&k.length!==0)$.aM.p1$.push(new A.dmc(r))
t=2
w=6
break
case 4:t=3
g=s.pop()
if(r.c==null){w=1
break}r.l(new A.dmd(r))
w=6
break
case 3:w=2
break
case 6:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$D8,v)},
al9(d){var w=this.ax
if(w!=null)w.V(0)
this.ax=B.cx(C.dK,new A.dm6(this,d))},
aKA(d){var w,v=null,u=new B.dy(d,$.az()),t=x.H
A.b5B(d).b1(new A.dm1(u),t)
w=this.c
w.toString
B.dL(Am.nu,v,new A.dm2(this,u),v,w,!0,!0,!0,A3.dO,v,v,!1,!1,t).eQ(u.gev())},
A(d){var w=this,v=null,u="Buscar tema, assunto ou banca",t=w.a.c,s=w.d,r=t.f,q=x.p
return B.bB(v,C.L,new B.aL(C.Q,v,C.X,C.u,B.a([L.n0(v,s,v,v,v,B.a([new L.dd(new B.B(new B.P(8,B.ad(d,C.bz,x.w).w.r.b+8,16,0),B.G(B.a([new B.dN(new A.dmm(d),"Voltar",v),B.a1(new M.oF(t.b,t.c,t.r,r,v),1)],q),C.i,v,C.d,C.e,0,v),v),v),new L.dd(new B.B(Ag.ef,H.uy(D.fiO,v,w.e,r,u,w.f,w.gal8(),v),v),v),new L.dd(new B.B(W.yl,new Y.Eq(w.as.b,r,new A.dmn(w),I.aan,"questoes-comentadas-audio-ordenar",v),v),v),w.bOv()],q)),R.I_("questoes-comentadas-audio-lista",r,180,new A.dmo(w),v,u,s),Ad.a7o(D.fmx,r,24,s)],q),v),v,v,v)},
bOv(){var w,v,u,t=this,s=null
if(t.x)return D.dXS
if(t.z)return S.a00(B.aO(B.x(B.a([C.EU,C.z,D.evb,C.a8,B.cF(C.cL,s,new A.dmg(t),s)],x.p),C.i,s,C.d,C.F,0,C.j),s,s,s),!1)
switch(t.as.a){case 2:w=t.r
v=B.a5(w).i("X<1>")
w=B.I(new B.X(w,new A.dmh(t),v),v.i("N.E"))
break
case 1:w=B.I(t.r,x.L)
C.c.bi(w,new A.dmi())
break
case 0:w=t.r
break
default:w=s}v=w.length
if(v===0)return S.a00(B.aO(B.d(t.as===I.zS?"Nenhum favorito ainda. Toque no cora\xe7\xe3o de uma quest\xe3o para ela aparecer aqui.":"Nenhuma quest\xe3o comentada encontrada.",s,s,s,s,s,C.bQ,C.I,s,s),s,s,s),!1)
u=t.y?1:0
return new B.hF(F.uC,X.Fw(new A.dmj(t,w),v+u,s,new A.dmk()),s)}}
A.aTU.prototype={
A(d){var w=this,v=null,u=w.e,t=u?w.f.j(0.16):C.x,s=B.r(12),r=u?B.ai(w.f.j(0.55),1):v,q=u?w.f:C.d1,p=x.p
q=B.a([B.w(C.v,B.d(w.c.toUpperCase(),v,v,v,v,v,Al.Vl,v,v,v),C.h,v,v,new B.u(q,v,v,v,v,v,C.ac),v,26,v,v,v,v,v,26),C.ag,B.a1(new T.jI(B.d(w.d,v,v,v,v,v,D.e2W,v,v,v),v),1)],p)
if(u)C.c.v(q,B.a([C.N,B.an(C.dU,w.f,v,v,v,20)],p))
return B.w(v,B.G(q,C.n,v,C.d,C.e,0,v),C.h,v,v,new B.u(t,v,r,s,v,v,C.l),v,v,v,v,C.hv,v,v,v)}}
A.UH.prototype={
J(){return new A.b0U(new B.cq(C.aZ,$.az()))},
gaq(){return this.d}}
A.b0U.prototype={
m(){var w=this.d
w.a4$=$.az()
w.X$=0
this.a_()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.euz(C.b.p(n.e)),k=n.a
if(l.length===0)w=k.w
else{k=k.w
v=B.a5(k).i("X<1>")
w=B.I(new B.X(k,new A.cXI(l),v),v.i("N.E"))}k=n.a
v=k.c
u=x.O
t=x.p
k=B.a([new B.dN(new A.cXJ(d),"Voltar",new B.z("voltar-tela-atalho-"+v,u)),C.U,B.an(k.f,k.r,m,m,m,28),C.ag,B.a1(B.d(k.d,m,1,C.y,m,m,C.kj,m,m,m),1)],t)
s=n.a.w.length
if(s!==0)k.push(B.d(""+w.length+" de "+s,m,m,m,m,m,F.UU,m,m,m))
k=B.G(k,C.i,m,C.d,C.e,0,m)
s=n.a
r=B.d(s.e,m,m,m,m,m,A5.AT,m,m,m)
q=s.d
p=s.r
p=H.uy(new B.z("busca-tela-atalho-"+s.c,u),m,n.d,p,"Buscar em "+q,m,new A.cXK(n),m)
o=w.length
if(o===0){if(s.w.length===0){s=s.x
if(s.length===0)s="Nada aqui ainda."}else s='Nada encontrado para "'+C.b.p(n.e)+'" em '+q+". Limpe a busca para ver tudo."
s=new B.B(K.yq,B.d(s,m,m,m,m,m,A_.Jm,C.I,m,m),m)}else s=B.iX(!0,m,m,new A.cXL(n,w),o,m,m,m,K.yp,m,m,C.C)
return B.bB(m,C.L,B.ck(!0,B.aO(new B.b7(C.i8,B.x(B.a([new B.B(K.uD,k,m),new B.B(K.uF,r,m),new B.B(K.uE,p,m),B.a1(s,1)],t),C.n,m,C.d,C.e,0,C.j),m),m,m,m),C.W,!0),m,m,new B.z("tela-atalho-aprenda-audio-"+v,u))}}
A.ps.prototype={
gaZI(){return this.c!=null}}
A.Az.prototype={}
A.bFu.prototype={
gaq(){return"OAB 13 \xb7 Quest\xe3o 61 \xb7 Direito Penal"}}
var z=a.updateTypes(["D9(A)","C(m7)","~(c)","C(pZ)","~()","bv(m7?)","es<m7>(A)","x2(A,m7,h?)","p(m7,m7)","UH(A)","C(eJ)","m7(S<c,@>)"])
A.dPN.prototype={
$1(d){var w=$.b3().b
w===$&&B.e()
return w.a1("questoes").ar(0,d).a8("id",this.a.a).c0(1).aw(0,C.bc)},
$S:1677}
A.dCR.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new A.dCQ(w,d))},
$S:371}
A.dCQ.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.dCw.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.dCx.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.dCy.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.dCD.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.dCE.prototype={
$0(){var w=this.a
w.x=D.QC
w.y=!1},
$S:0}
A.dCF.prototype={
$0(){return this.a.y=!0},
$S:0}
A.dCG.prototype={
$0(){var w=0,v=B.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$$0=B.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.b
n=C.b.p(o)
m=B.V("[%(),*]",!0,!1,!1,!1)
q=C.b.p(B.a4(n,m," "))
w=7
return B.b(A.b5M(new A.dCA(q),x.D),$async$$0)
case 7:p=e
n=r.a
if(n.c==null||n.r!==o){w=1
break}n.l(new A.dCB(n,p))
t=2
w=6
break
case 4:t=3
k=s.pop()
o=r.a
if(o.c!=null&&o.r===r.b)o.l(new A.dCC(o))
w=6
break
case 3:w=2
break
case 6:case 1:return B.k(u,v)
case 2:return B.j(s.at(-1),v)}})
return B.l($async$$0,v)},
$S:3}
A.dCA.prototype={
$1(d){var w,v=$.b3().b
v===$&&B.e()
w=this.a
return v.a1("questoes").ar(0,d).iY(y.b).iY("enunciado.ilike.%"+w+"%,assunto.ilike.%"+w+"%,tema_central.ilike.%"+w+"%,disciplina.ilike.%"+w+"%,banca.ilike.%"+w+"%").c0(30).aw(0,C.bc)},
$S:363}
A.dCB.prototype={
$0(){var w,v,u,t,s,r=this.a,q=B.a([],x.y)
for(v=J.af(this.b),u=x.f,t=x.N,s=x.z;v.t();){w=v.gC(v)
J.b9(q,A.eby(B.bP(u.a(w),t,s)))}q=q
v=B.a5(q).i("X<1>")
q=B.I(new B.X(q,new A.dCz(),v),v.i("N.E"))
r.x=q
r.y=!1},
$S:0}
A.dCz.prototype={
$1(d){return d.b.length!==0&&d.d.length!==0},
$S:z+1}
A.dCC.prototype={
$0(){var w=this.a
w.x=D.QC
w.y=!1},
$S:0}
A.dCI.prototype={
$1(d){var w=this.a
return w.length===0||C.b.k(d.b.toLowerCase(),w)||C.b.k(d.c.toLowerCase(),w)},
$S:z+3}
A.dCK.prototype={
$0(){return this.a.tB("alta")},
$S:0}
A.dCL.prototype={
$0(){return this.a.tB("favoritos")},
$S:0}
A.dCM.prototype={
$0(){return this.a.tB("recentes")},
$S:0}
A.dCJ.prototype={
$0(){return this.a.tB("desempenho")},
$S:0}
A.dCO.prototype={
$0(){return this.a.a_7(this.b)},
$S:0}
A.dCN.prototype={
$0(){return B.ag(this.b,!1).al(B.bo(new A.dCH(this.a,this.c),null,x.z))},
$S:0}
A.dCH.prototype={
$1(d){var w=C.c.gM(D.Fo),v=this.b.r
return new A.D9(w,v.length!==0?v:this.a.r,!0,null)},
$S:z+0}
A.dCP.prototype={
$0(){var w=this.a
return Q.An(w.f,w.e)},
$S:0}
A.dCu.prototype={
$0(){var w=this.a.c
w.toString
return B.ag(w,!1).al(B.bo(new A.dCt(this.b),null,x.z))},
$S:0}
A.dCt.prototype={
$1(d){return new A.D9(this.a,"",!1,null)},
$S:z+0}
A.dCv.prototype={
$0(){var w=this.a.c
w.toString
return B.ag(w,!1).al(B.bo(new A.dCs(this.b),null,x.z))},
$S:0}
A.dCs.prototype={
$1(d){return new A.D9(this.a,"",!1,null)},
$S:z+0}
A.cue.prototype={
$0(){return B.ag(this.b,!1).al(B.bo(new A.cud(this.a),null,x.z))},
$S:0}
A.cud.prototype={
$1(d){return new A.D9(this.a.c,"",!1,null)},
$S:z+0}
A.dmq.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new A.dmp(w,d))},
$S:371}
A.dmp.prototype={
$0(){return this.a.at=this.b},
$S:0}
A.dm3.prototype={
$0(){return this.a.at=this.b},
$S:0}
A.dm4.prototype={
$0(){return this.a.at=this.b},
$S:0}
A.dm5.prototype={
$0(){return this.a.at=this.b},
$S:0}
A.dm7.prototype={
$0(){var w=this.a
w.x=!0
w.Q=w.z=!1
C.c.a9(w.r)},
$S:0}
A.dm8.prototype={
$0(){return this.a.y=!0},
$S:0}
A.dm9.prototype={
$1(d){var w,v,u,t=$.b3().b
t===$&&B.e()
w=t.a1("questoes").ar(0,d)
w=w.iY(y.b)
t=this.a
if(t!=null){u=w
w=B.jK(u.eD(u.eE("disciplina","ilike."+("%"+t+"%"))),u.$ti.c)}t=this.b
if(t.length!==0){u=B.V("[%(),*]",!0,!1,!1,!1)
v=C.b.p(B.a4(t,u," "))
if(J.al(v)!==0)w=w.iY("enunciado.ilike.%"+B.n(v)+"%,assunto.ilike.%"+B.n(v)+"%,tema_central.ilike.%"+B.n(v)+"%,banca.ilike.%"+B.n(v)+"%")}t=this.c
return J.ehB(w,"id").cP(t,t+50-1).aw(0,C.dh)},
$S:363}
A.dma.prototype={
$1(d){return d.b.length!==0&&d.d.length!==0},
$S:z+1}
A.dmb.prototype={
$0(){var w=this.a,v=this.b
C.c.v(w.r,v)
w.Q=v.length<50
w.y=w.x=!1},
$S:0}
A.dmc.prototype={
$1(d){var w=this.a
if(w.c!=null)w.aKA(C.c.gM(w.r))},
$S:4}
A.dmd.prototype={
$0(){var w=this.a
w.z=w.r.length===0
w.y=w.x=!1},
$S:0}
A.dm6.prototype={
$0(){var w=this.a
w.w=this.b
w.D8(!0)},
$S:0}
A.dm1.prototype={
$1(d){if(d!=null)this.a.sB(0,d)},
$S:z+5}
A.dm2.prototype={
$1(d){return new B.es(this.b,new A.dm0(this.a),null,null,x.R)},
$S:z+6}
A.dm0.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p=null,o="cerca el\xe9trica",n="Jaime",m=B.ad(d,C.Y,x.w).w,l=B.aO(B.w(p,p,C.h,p,p,new B.u(Aa.eG,p,p,B.r(999),p,p,C.l),p,5,p,p,p,p,p,44),p,p,p),k=B.a([],x.s),j=e.f
if(j.length!==0)k.push(j)
j=e.w
if(j.length!==0)k.push(j)
j=e.x
if(j!=null)k.push(B.n(j))
j=this.a
k=B.d(C.c.a5(k," \xb7 "),p,p,p,p,p,B.ae(p,p,j.a.c.f,p,p,p,p,p,p,p,p,12.5,p,p,C.q,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
w=e.b
v=x.p
u=B.a([new T.jI(B.d(w,p,p,p,p,p,F.V2,p,p,p),p),C.J],v)
t=e.c
if(t.a<2)u.push(D.ba6)
for(t=new B.bu(t,B.M(t).i("bu<1,2>")).gT(0),s=e.d;t.t();){r=t.d
q=r.a
C.c.v(u,B.a([new A.aTU(q,r.b,q===s,j.a.c.f,p),C.M],v))}u.push(C.M)
u.push(B.d("Gabarito: "+s.toUpperCase(),p,p,p,p,p,B.ae(p,p,j.a.c.f,p,p,p,p,p,p,p,p,14,p,p,C.q,p,p,!0,p,p,p,p,p,p,p,p),p,p,p))
t=e.e
if(t.length!==0)C.c.v(u,B.a([C.Z,D.ehN,C.ai,B.d(t,p,p,p,p,p,D.eeP,p,p,p)],v))
l=B.a([l,C.J,k,C.z,new B.bU(1,C.ar,B.dp(B.x(u,C.n,p,C.d,C.e,0,C.j),p,C.E,p,p,p,p,!1,C.C),p),C.bx],v)
k=C.b.p(e.y).length===0
if(k)u=C.b.k(w,o)&&C.b.k(w,n)
else u=!0
if(u)C.c.v(l,B.a([A6.di(I.a4O,D.fjf,D.eoL,new A.dm_(j,d,e),B.c7(j.a.c.f,p,p,p,p,p,p,Z.wh,p,p,new B.bk(B.r(14),C.A),p,p,p)),C.z],v))
u=j.a.c.f.j(0.14)
t=B.r(14)
j=B.an(C.d3,j.a.c.f,p,p,p,20)
s=C.b.k(w,o)
if(s&&C.b.k(w,n)&&k)k="Piloto com quest\xe3o vis\xedvel, destaque sincronizado e certa por \xfaltimo. Ative a Transcri\xe7\xe3o no player."
else{if(k)k=s&&C.b.k(w,n)
else k=!0
k=k?"\xc1udio comentado pronto. Ative a Transcri\xe7\xe3o no player para acompanhar o coment\xe1rio.":"\xc1udio comentado desta quest\xe3o em produ\xe7\xe3o. Ele aparece aqui assim que o \xe1udio ficar pronto."}l.push(B.w(p,B.G(B.a([j,C.ag,B.a1(B.d(k,p,p,p,p,p,B.ae(p,p,C.f,p,p,p,p,p,p,p,p,12.5,p,p,p,p,1.35,!0,p,p,p,p,p,p,p,p),p,p,p),1)],v),C.i,p,C.d,C.e,0,p),C.h,p,p,new B.u(u,p,p,t,p,p,C.l),p,p,p,p,C.hw,p,p,p))
return B.ck(!0,new B.b7(new B.aE(0,1/0,0,m.a.b*0.88),new B.B(F.Ny,B.x(l,C.n,p,C.d,C.F,0,C.j),p),p),C.W,!0)},
$S:z+7}
A.dm_.prototype={
$0(){var w=0,v=B.m(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$$0=B.i(function(d,e){if(d===1)return B.j(e,v)
for(;;)switch(w){case 0:k=u.b
j=B.ag(k,!0).c
j.toString
B.ag(k,!1).cj()
k=u.c
t=k.y
s=C.b.p(t).length===0
r=$.cH()
q=s?"questao-comentada-oab13-q61-penal":"questao-comentada-"+k.a
if(s)p="OAB 13 \xb7 Quest\xe3o 61"
else{p=k.r
p=p.length!==0?p:k.f}o=s?"Direito Penal \xb7 Droll Barge":k.f
if(s)t="https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/questoes-comentadas/oab13-q61-penal-droll-barge.mp3"
n=u.a.a.c
m=s?D.c7O:C.el
l=s?D.aOS:null
r.kH(B.a([Aj.p4(null,null,null,n.f,Ak.fg,null,null,!1,null,null,Ae.rk,q,!1,!0,l,null,null,o,C.em,p,m,k.e,t)],x.I))
w=j.e!=null?2:3
break
case 2:w=4
return B.b(B.xK(j,null,null,null),$async$$0)
case 4:case 3:return B.k(null,v)}})
return B.l($async$$0,v)},
$S:3}
A.dmm.prototype={
$0(){return B.ag(this.a,!1).dd()},
$S:0}
A.dmn.prototype={
$1(d){var w=this.a
return w.l(new A.dml(w,d))},
$S:2}
A.dml.prototype={
$0(){return this.a.as=B.aAu(I.a9S,this.b)},
$S:0}
A.dmo.prototype={
$0(){var w=this.a
return Q.An(w.d,w.f)},
$S:0}
A.dmg.prototype={
$0(){return this.a.D8(!0)},
$S:0}
A.dmh.prototype={
$1(d){return this.a.at.k(0,d.a)},
$S:z+1}
A.dmi.prototype={
$2(d,e){return C.m.ad(e.gash(),d.gash())},
$S:z+8}
A.dmk.prototype={
$2(d,e){return C.Z},
$S:11}
A.dmj.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.b
if(e>=o.length)return I.a2e
w=o[e]
o=w.r
o=o.length!==0?o:w.f
v=A.evo(w)
u=this.a
t=u.a.c
if(C.b.p(w.y).length===0){s=w.b
s=C.b.k(s,"cerca el\xe9trica")&&C.b.k(s,"Jaime")}else s=!0
r=w.a
q=x.O
return H.pc(56,new B.z("questoes-comentadas-favorito-"+r,q),new B.z("questoes-comentadas-item-"+r,q),!1,t.f,s,u.at.k(0,r),p,new A.dme(u,w),new A.dmf(u,w),p,p,v,o,p)},
$S:330}
A.dme.prototype={
$0(){return this.a.a4r(this.b)},
$S:0}
A.dmf.prototype={
$0(){return this.a.aKA(this.b)},
$S:0}
A.dPo.prototype={
$1(d){var w=this
return new A.UH(w.a,w.b,w.c,w.d,w.e,w.f,w.r,null)},
$S:z+9}
A.cXI.prototype={
$1(d){return C.b.k(A.euz(d.a+" "+d.b),this.a)},
$S:z+10}
A.cXJ.prototype={
$0(){return B.ag(this.a,!1).dd()},
$S:0}
A.cXK.prototype={
$1(d){var w=this.a
return w.l(new A.cXl(w,d))},
$S:2}
A.cXl.prototype={
$0(){return this.a.e=this.b},
$S:0}
A.cXL.prototype={
$2(d,e){var w,v,u,t=null,s=this.b[e],r=s.d
if(r==null)r=this.a.a.r
w=s.e==null
v=w?C.ba:P.jD
u=w?t:new A.cXk(d,s)
return new B.B(C.bN,H.pc(56,t,t,!1,r,!w,t,s.c,t,u,t,t,s.b,s.a,v),t)},
$S:72}
A.cXk.prototype={
$0(){B.ag(this.a,!1).cj()
this.b.e.$0()},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_1u,u=a._instance_0u
w(A,"fbg","eWb",11)
v(A.aqE.prototype,"gal8","al9",2)
var t
u(t=A.aqc.prototype,"gbhB","bhC",4)
v(t,"gal8","al9",2)})();(function inheritance(){var w=a.inheritMany
w(B.T,[A.pZ,A.m7,A.ps,A.Az,A.bFu])
w(B.bD,[A.dPN,A.dCR,A.dCA,A.dCz,A.dCI,A.dCH,A.dCt,A.dCs,A.cud,A.dmq,A.dm9,A.dma,A.dmc,A.dm1,A.dm2,A.dm0,A.dmn,A.dmh,A.dPo,A.cXI,A.cXK])
w(B.R,[A.M1,A.D9,A.UH])
w(B.Z,[A.aqE,A.aqc,A.b0U])
w(B.c3,[A.dCQ,A.dCw,A.dCx,A.dCy,A.dCD,A.dCE,A.dCF,A.dCG,A.dCB,A.dCC,A.dCK,A.dCL,A.dCM,A.dCJ,A.dCO,A.dCN,A.dCP,A.dCu,A.dCv,A.cue,A.dmp,A.dm3,A.dm4,A.dm5,A.dm7,A.dm8,A.dmb,A.dmd,A.dm6,A.dm_,A.dmm,A.dml,A.dmo,A.dmg,A.dme,A.dmf,A.cXJ,A.cXl,A.cXk])
w(B.U,[A.aTW,A.aTU])
w(B.cn,[A.dmi,A.dmk,A.dmj,A.cXL])})()
B.bm(b.typeUniverse,JSON.parse('{"D9":{"R":[],"h":[]},"UH":{"R":[],"h":[]},"M1":{"R":[],"h":[]},"aqE":{"Z":["M1"]},"aTW":{"U":[],"h":[]},"aqc":{"Z":["D9"]},"aTU":{"U":[],"h":[]},"b0U":{"Z":["UH"]}}'))
var y={b:"gabarito_comentado.not.is.null,comentario_ia.not.is.null"}
var x=(function rtii(){var w=B.D
return{I:w("o<j6>"),Y:w("o<eJ>"),s:w("o<c>"),p:w("o<h>"),y:w("o<m7>"),D:w("K<S<c,@>>"),j:w("K<@>"),a:w("S<c,@>"),f:w("S<@,@>"),w:w("de"),P:w("bv"),N:w("c"),O:w("z<c>"),R:w("es<m7>"),G:w("X<pZ>"),L:w("m7"),z:w("@"),_:w("m7?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.dRZ=new A.ps("enunciado-1","Jaime, objetivando ",null,null,null)
D.dRT=new A.ps("enunciado-1","proteger sua resid\xeancia",4280468830,"chave-proteger","Proteger a resid\xeancia")
D.dRU=new A.ps("enunciado-1",", instala uma cerca el\xe9trica no muro. ",null,null,null)
D.dS_=new A.ps("enunciado-2","Cl\xe1udio, com o intuito de furtar a casa, resolve pular o muro, acreditando que escaparia da ",null,null,null)
D.dRS=new A.ps("enunciado-2","cerca el\xe9trica bem vis\xedvel",4281908728,"chave-visivel","Cerca bem vis\xedvel")
D.dRY=new A.ps("enunciado-2",". ",null,null,null)
D.dS1=new A.ps("enunciado-3","Ele leva um choque do mecanismo de prote\xe7\xe3o. ",null,null,null)
D.dRV=new A.ps("enunciado-4","Por sofrer de doen\xe7a cardiovascular, falece quase instantaneamente. ",null,null,null)
D.dRX=new A.ps("enunciado-5","A per\xedcia constatou que a descarga ",null,null,null)
D.dS0=new A.ps("enunciado-5","n\xe3o era suficiente para matar uma pessoa em condi\xe7\xf5es normais de sa\xfade",4294677052,"chave-normal","N\xe3o mataria uma pessoa normal")
D.dRW=new A.ps("enunciado-5",", ",null,null,null)
D.dRR=new A.ps("enunciado-6","mas foi suficiente para provocar o \xf3bito de Cl\xe1udio em virtude de sua cardiopatia.",null,null,null)
D.ad1=w([D.dRZ,D.dRT,D.dRU,D.dS_,D.dRS,D.dRY,D.dS1,D.dRV,D.dRX,D.dS0,D.dRW,D.dRR],B.D("o<ps>"))
D.aCL=new A.Az("A","Jaime deve responder por homic\xeddio culposo, na modalidade culpa consciente.","C\xf3digo Penal, art. 18, II: culpa exige imprud\xeancia, neglig\xeancia ou imper\xedcia.")
D.aCO=new A.Az("B","Jaime deve responder por homic\xeddio doloso, na modalidade dolo eventual.","C\xf3digo Penal, art. 18, I: dolo eventual \xe9 assumir o risco do resultado.")
D.aCM=new A.Az("C","Pode ser aplicado o instituto do resultado diverso do pretendido.","C\xf3digo Penal, art. 74: resultado diverso do pretendido pede erro na execu\xe7\xe3o.")
D.aCN=new A.Az("D","Pode ser aplicado o instituto da leg\xedtima defesa preordenada.","C\xf3digo Penal, arts. 23, II, e 25: leg\xedtima defesa com meios necess\xe1rios e uso moderado.")
D.Q3=w([D.aCL,D.aCO,D.aCM,D.aCN],B.D("o<Az>"))
D.aOS=new A.bFu()
D.fie=new B.z("questoes-busca-esqueleto",x.O)
D.ba5=new H.r7(8,D.fie)
D.fiX=new B.z("questao-detalhe-esqueleto",x.O)
D.ba6=new H.r7(8,D.fiX)
D.beL=new E.Y(0,0,4.72,"Uma cerca el\xe9trica, um ladr\xe3o e uma morte que ningu\xe9m previu.",G.b6,"titulo")
D.bnc=new E.Y(0,4.72,10.08,"Quest\xe3o sessenta e um do d\xe9cimo terceiro Exame da OAB, Direito Penal.",G.c2,"titulo")
D.bjq=new E.Y(1,10.08,13.24,"Primeiro, olhe a quest\xe3o comigo.",G.b6,"enunciado")
D.bj8=new E.Y(1,13.24,18.4,"Jaime, para proteger a resid\xeancia, instala uma cerca el\xe9trica no muro.",F.w,"enunciado-1")
D.bdY=new E.Y(1,18.4,24.52,"Cl\xe1udio tenta pular o muro para furtar a casa, mesmo vendo a cerca bem vis\xedvel.",F.w,"enunciado-2")
D.bl9=new E.Y(1,24.52,27.4,"Ele leva o choque do mecanismo de prote\xe7\xe3o.",F.w,"enunciado-3")
D.bgC=new E.Y(1,27.4,31.92,"Mas Cl\xe1udio tinha doen\xe7a cardiovascular e morre quase na hora.",F.w,"enunciado-4")
D.bpB=new E.Y(1,31.92,38.08,"A per\xedcia diz: a descarga n\xe3o mataria uma pessoa em condi\xe7\xf5es normais de sa\xfade.",F.w,"enunciado-5")
D.bho=new E.Y(1,38.08,42.88,"Ela s\xf3 foi suficiente para matar Cl\xe1udio por causa da cardiopatia dele.",F.w,"enunciado-6")
D.bke=new E.Y(2,42.88,47.36,"Agora preste aten\xe7\xe3o nas tr\xeas palavras que decidem tudo.",G.b6,"chaves")
D.be3=new E.Y(2,47.36,49.28,"Proteger a resid\xeancia.",G.eJ,"chave-proteger")
D.bkV=new E.Y(2,49.28,51.08,"Cerca bem vis\xedvel.",G.eJ,"chave-visivel")
D.bms=new E.Y(2,51.08,54.64,"N\xe3o mataria uma pessoa normal.",G.eJ,"chave-normal")
D.bfb=new E.Y(2,54.64,59.24,"Guarde isso. A banca colocou cada detalhe de prop\xf3sito.",F.w,"chaves")
D.bok=new E.Y(3,59.24,63.72,"Vamos descartar as erradas primeiro. A certa fica por \xfaltimo.",G.b6,"alternativas")
D.bjt=new E.Y(3,63.72,68.44,"Alternativa A: homic\xeddio culposo, culpa consciente.",F.w,"alt-a")
D.bhn=new E.Y(3,68.44,74.48,"Descarta. Culpa consciente exige prever o resultado e confiar que ele n\xe3o vai acontecer.",F.w,"alt-a-descarta")
D.blm=new E.Y(3,74.48,80.68,"Aqui, a per\xedcia afasta a previsibilidade da morte: o choque n\xe3o era letal para uma pessoa normal.",F.w,"alt-a-descarta")
D.bli=new E.Y(3,80.68,91.84,"Base legal: o artigo dezoito, inciso dois, do C\xf3digo Penal exige imprud\xeancia, neglig\xeancia ou imper\xedcia, e aqui falta a previsibilidade da morte.",F.w,"alt-a-descarta")
D.bhP=new E.Y(4,91.84,95.96,"Alternativa B: homic\xeddio doloso, dolo eventual.",F.w,"alt-b")
D.bgr=new E.Y(4,95.96,101.36,"Descarta tamb\xe9m. Dolo eventual \xe9 prever a morte e aceitar esse resultado.",F.w,"alt-b-descarta")
D.bjJ=new E.Y(4,101.36,107.56,"Jaime instalou prote\xe7\xe3o vis\xedvel contra invas\xe3o. N\xe3o h\xe1 sinal de que aceitou matar algu\xe9m.",F.w,"alt-b-descarta")
D.bkx=new E.Y(4,107.56,118.24,"Base legal: o artigo dezoito, inciso um, do C\xf3digo Penal s\xf3 fala em dolo eventual quando o agente assume o risco de produzir o resultado.",F.w,"alt-b-descarta")
D.beC=new E.Y(5,118.24,122.4,"Alternativa C: resultado diverso do pretendido.",F.w,"alt-c")
D.bkZ=new E.Y(5,122.4,130.76,"Descarta. Esse instituto trata de erro na execu\xe7\xe3o, quando o agente atinge pessoa ou bem diferente do alvo.",F.w,"alt-c-descarta")
D.bfZ=new E.Y(5,130.76,136.92,"Aqui n\xe3o houve desvio de alvo. O mecanismo atingiu justamente quem tentava invadir.",F.w,"alt-c-descarta")
D.bpt=new E.Y(5,136.92,146.52,"Base legal: o resultado diverso do pretendido est\xe1 no artigo setenta e quatro do C\xf3digo Penal e pede erro na execu\xe7\xe3o, que n\xe3o houve aqui.",F.w,"alt-c-descarta")
D.bjE=new E.Y(6,146.52,150.08,"Sobrou uma. E agora sim, a certa.",G.b6,"sobrou")
D.bhH=new E.Y(6,150.08,153.72,"Alternativa D: leg\xedtima defesa preordenada.",F.w,"alt-d")
D.bhb=new E.Y(6,153.72,161.56,"\xc9 o gabarito. Jaime preparou antes um meio de defesa para reagir a uma agress\xe3o futura e eventual.",F.w,"alt-d-certa")
D.bn_=new E.Y(6,161.56,169.64,"A cerca era vis\xedvel, protegia a casa e n\xe3o era letal em condi\xe7\xf5es normais. Sem excesso, n\xe3o vira homic\xeddio.",F.w,"alt-d-certa")
D.bg2=new E.Y(6,169.64,183.64,"Base legal: a leg\xedtima defesa est\xe1 nos artigos vinte e tr\xeas, inciso dois, e vinte e cinco do C\xf3digo Penal, usando moderadamente os meios necess\xe1rios contra agress\xe3o injusta, atual ou iminente.",F.w,"alt-d-certa")
D.bnQ=new E.Y(7,183.64,186.24,"Frase para levar para a prova.",G.b6,"fecho")
D.biH=new E.Y(7,186.24,193.36,"Defesa mec\xe2nica vis\xedvel e proporcional, sem excesso, \xe9 leg\xedtima defesa preordenada.",G.c2,"fecho")
D.bgm=new E.Y(7,193.36,200.5,"Viu o caminho? Destaque as palavras chave, descarte as erradas e deixe a certa aparecer por \xfaltimo.",F.w,"fecho")
D.c7O=w([D.beL,D.bnc,D.bjq,D.bj8,D.bdY,D.bl9,D.bgC,D.bpB,D.bho,D.bke,D.be3,D.bkV,D.bms,D.bfb,D.bok,D.bjt,D.bhn,D.blm,D.bli,D.bhP,D.bgr,D.bjJ,D.bkx,D.beC,D.bkZ,D.bfZ,D.bpt,D.bjE,D.bhH,D.bhb,D.bn_,D.bg2,D.bnQ,D.biH,D.bgm],B.D("o<Y>"))
D.aR6=new A.pZ("todas","Todas as mat\xe9rias","Quest\xf5es comentadas de todas as \xe1reas",null,2,C.dI,C.k7)
D.aRb=new A.pZ("constitucional","Direito Constitucional","Constitui\xe7\xe3o, direitos e garantias fundamentais","Constitucional",3,C.o,C.eg)
D.aR8=new A.pZ("penal","Direito Penal","Crimes, penas e parte geral","Direito Penal",3,C.cA,C.cn)
D.aR7=new A.pZ("processo-penal","Processo Penal","Inqu\xe9rito, a\xe7\xe3o penal e procedimentos","Processo Penal",3,V.jl,A7.P5)
D.aRc=new A.pZ("civil","Direito Civil","Pessoas, bens, obriga\xe7\xf5es e contratos","Direito Civil",2,C.bh,U.rn)
D.aRa=new A.pZ("processo-civil","Processo Civil","CPC, peti\xe7\xe3o inicial, recursos e execu\xe7\xe3o","Processo Civil",3,C.jZ,C.bW)
D.aR9=new A.pZ("administrativo","Direito Administrativo","Administra\xe7\xe3o p\xfablica, atos e licita\xe7\xf5es","Administrativo",2,C.fb,Ab.nP)
D.aRe=new A.pZ("trabalho","Direito do Trabalho","CLT, contrato de trabalho e processo trabalhista","Trabalho",2,C.kv,C.ik)
D.aRf=new A.pZ("tributario","Direito Tribut\xe1rio","Tributos, CTN e sistema tribut\xe1rio","Tribut\xe1rio",2,C.nt,A2.pn)
D.aRd=new A.pZ("empresarial","Direito Empresarial","Empresas, sociedades e t\xedtulos de cr\xe9dito","Empresarial",1,C.eb,C.P9)
D.Fo=w([D.aR6,D.aRb,D.aR8,D.aR7,D.aRc,D.aRa,D.aR9,D.aRe,D.aRf,D.aRd],B.D("o<pZ>"))
D.QC=w([],x.y)
D.emx=new B.H("Nenhuma quest\xe3o comentada com esse nome.",null,Ac.wz,C.I,null,null,null,null,null,null,null)
D.dom=new B.B(A9.jv,D.emx,null)
D.fk9=new B.z("questoes-comentadas-esqueleto-lista",x.O)
D.ba8=new H.r7(8,D.fk9)
D.dY_=new L.dd(D.ba8,null)
D.dXS=new B.hF(F.uC,D.dY_,null)
D.e2W=new B.v(!0,C.f0,null,null,null,null,13.5,C.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeP=new B.v(!0,C.f0,null,null,null,null,14,C.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehN=new B.H("Coment\xe1rio",null,C.h3,null,null,null,null,null,null,null,null)
D.eoL=new B.H("Ouvir quest\xe3o comentada",null,A8.c3,null,null,null,null,null,null,null,null)
D.evb=new B.H("N\xe3o foi poss\xedvel carregar as quest\xf5es.",null,C.bu,null,null,null,null,null,null,null,null)
D.eA6=new M.oF("Mat\xe9rias","Na ordem de import\xe2ncia para a prova",C.aV,C.dI,null)
D.eA9=new M.oF("Quest\xf5es encontradas","Toque para abrir a quest\xe3o comentada",C.k7,C.dI,null)
D.fiO=new B.z("questoes-comentadas-busca",x.O)
D.fjf=new B.z("questoes-comentadas-piloto-penal",x.O)
D.fmx=new B.z("voltar-topo-questoes-comentadas-audio",x.O)})();(function staticFields(){$.a4N=B.J(x.N,x.L)})()};
(a=>{a["d1cZxVnnFXKcnV0W0tnKzT8/SvY="]=a.current})($__dart_deferred_initializers__);