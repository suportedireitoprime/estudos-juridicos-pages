((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,G,A={
b5N(d){var x,w=C.V("[\xe1\xe0\xe2\xe3]",!0,!1,!1,!1)
w=C.a5(d.toLowerCase(),w,"a")
x=C.V("[\xe9\xea]",!0,!1,!1,!1)
w=C.a5(w,x,"e")
w=C.a5(w,"\xed","i")
x=C.V("[\xf3\xf4\xf5]",!0,!1,!1,!1)
w=C.a5(w,x,"o")
w=C.a5(w,"\xfa","u")
return C.a5(w,"\xe7","c")},
f5r(d,e,f){var x,w,v,u,t,s,r,q,p=null,o=D.b.p(d),n=A.b5N(o),m=C.V("(\\d+)",!0,!1,!1,!1).bs(n)
if(m==null)x=p
else{w=m.b[1]
w.toString
x=C.eP(w,p,p)}if(f===B.Jt){v={}
v.a=e
for(u=0;u<9;++u){t=B.Gu[u]
w=A.b5N(t.a)
if(C.dm(n,w,0)||D.c.aN(t.d,new A.dZD(n))){v.a=t
break}}if(v.a==null)v.a=D.c.gN(B.Gu)
s=D.c.eV(B.rB,new A.dZE(v),new A.dZF())
w=x==null?v.a.c:x
return new C.anr([w,s,v.a,o])}u=0
for(;;){if(!(u<9)){r=p
break}s=B.rB[u]
q=A.b5N(s.e)
if(q.length>=2){w=C.V("(^|[^a-z0-9])"+C.Aa(q)+"([^a-z0-9]|$)",!0,!1,!1,!1)
w=w.b.test(n)}else w=!1
if(!w){w=A.b5N(s.a)
w=C.dm(n,w,0)}else w=!0
if(w){r=s
break}++u}if(r==null)r=D.c.eV(B.rB,new A.dZG(),new A.dZH())
return new C.anr([x==null?5:x,r,null,o])},
eOc(d){return new A.L3(d,null)},
eRp(){var x=D.c.eV(B.rB,new A.cdn(),new A.cdo()),w=D.c.gN(B.Gu)
return new A.ajS(x,B.az1,w,new C.cq(new C.ej("artigo 5 do C\xf3digo Penal",D.dF,D.cv),$.aB()))},
aKx:function aKx(d,e){this.a=d
this.b=e},
wz:function wz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
uZ:function uZ(d,e){this.a=d
this.e=e},
dZD:function dZD(d){this.a=d},
dZE:function dZE(d){this.a=d},
dZF:function dZF(){},
dZG:function dZG(){},
dZH:function dZH(){},
L3:function L3(d,e){this.c=d
this.a=e},
ajS:function ajS(d,e,f,g){var _=this
_.d=d
_.e=5
_.f=e
_.r=f
_.w=""
_.x=g
_.c=_.a=null},
cdn:function cdn(){},
cdo:function cdo(){},
cdp:function cdp(d,e){this.a=d
this.b=e},
cdu:function cdu(d){this.a=d},
cdt:function cdt(d){this.a=d},
cdv:function cdv(d){this.a=d},
cds:function cds(d){this.a=d},
cdx:function cdx(){},
cdw:function cdw(d){this.a=d},
cdr:function cdr(d,e){this.a=d
this.b=e},
cdq:function cdq(d,e){this.a=d
this.b=e},
cdy:function cdy(d){this.a=d},
ahW:function ahW(d,e,f){this.c=d
this.d=e
this.a=f},
aMv:function aMv(){var _=this
_.e=_.d=$
_.c=_.a=null},
c3z:function c3z(d){this.a=d},
c3A:function c3A(d){this.a=d}},B,F,H,I,E
C=c[0]
D=c[2]
G=c[415]
A=a.updateHolder(c[10],A)
B=c[414]
F=c[417]
H=c[308]
I=c[416]
E=c[304]
A.aKx.prototype={
P(){return"TipoBuscaAtlas."+this.b}}
A.wz.prototype={}
A.uZ.prototype={}
A.L3.prototype={
J(){return A.eRp()}}
A.ajS.prototype={
m(){var x=this.x
x.a4$=$.aB()
x.Y$=0
this.a_()},
bGM(d){var x,w,v
if(this.c==null||!D.b.R(d,"atlas-funcao:"))return
x=D.b.aw(d,13)
for(w=0;w<8;++w){v=B.cTG[w]
if(v.a===x){this.ZH(v)
return}}},
akr(){var x=this,w=x.x.a.a,v=x.f
x.l(new A.cdp(x,A.f5r(w,x.r,v)))},
gbhF(){var x,w,v=this,u=v.d,t=u.y.M(),s=v.e,r=v.f,q=r===B.Jt,p=q?v.r.a:null,o=v.w,n=v.d
q=q?v.r:null
x=q==null?"":" na mat\xe9ria de "+q.a
q=D.b.p(o)
w=q.length===0?"":" Considere tamb\xe9m este tema da minha busca: "+q+"."
return C.a6(["leiId",u.d,"leiNome",u.a,"leiSigla",u.e,"leiDescricao",u.b,"leiTipo",u.f,"leiTabela",u.r,"leiCor",t,"artigo",s,"tipoBusca",r.b,"materia",p,"termo",o,"origem","atlas","perguntaChat","Explique o artigo "+s+" da lei "+n.a+" ("+n.e+")"+x+" de forma simples, com a ideia principal, um exemplo pr\xe1tico, as pegadinhas de prova e a base legal."+w],y.w,y.y)},
ZH(d){return this.be8(d)},
be8(d){var x=0,w=C.m(y.v),v,u=this,t,s
var $async$ZH=C.i(function(e,f){if(e===1)return C.j(f,w)
for(;;)switch(x){case 0:t=u.a.c
s=u.c
s.toString
x=3
return C.b(t.$3(s,d,u.gbhF()),$async$ZH)
case 3:x=1
break
case 1:return C.k(v,w)}})
return C.l($async$ZH,w)},
A(d){var x,w,v=this,u=null,t=v.f===B.Jt,s=C.eT(u,D.K,u,u,0,u,u,u,u,u,B.epd,u),r=y.u
r=C.a([new C.B(B.a1m,C.F(C.a([E.km(u,B.fhB,G.ayB,u,u,new A.cdu(v),u,!t,u,u,u,u),D.N,E.km(u,B.fm3,B.eqI,u,u,new A.cdv(v),u,t,u,u,u,u)],r),D.i,u,D.d,D.e,0,u),u)],r)
if(t)r.push(new C.aa(u,42,H.fX(!0,u,u,new A.cdw(v),9,u,D.cg,u,u,D.a9,new A.cdx(),!1),u))
x=t?"Pesquisar mat\xe9ria, tema ou artigo, exemplo Penal artigo 5":"Pesquisar lei e artigo, exemplo artigo 5 do C\xf3digo Penal"
w=C.bd(u,u,u,u,B.bwX,u,u,v.gbM8(),u,u,u,"Pesquisar",u)
r.push(new C.B(B.a1m,C.d3(u,D.t,!1,u,!0,D.u,u,C.d5(),v.x,u,u,u,u,u,2,C.em(u,new C.cc(4,C.q(16),D.A),u,u,u,u,u,u,!0,u,u,u,u,u,u,D.qG,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,B.e6f,x,u,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,B.byg,u,u,u,u,u,u,w,u,u,u,u,u,u),D.E,!0,u,u,!0,u,!1,u,D.aT,u,u,u,B.fhl,u,u,u,u,u,1,u,u,!1,"\u2022",u,u,u,new A.cdy(v),u,!1,u,u,!1,u,!0,u,D.an,u,u,u,u,u,u,u,u,u,u,u,D.bu,!0,D.ah,u,D.b1,u,u,u,u),u))
x=v.d
w=""+v.e
x=x.a
r.push(new C.B(B.b6C,new C.bM(D.a2,u,u,C.d(t?v.r.a+" \xb7 "+x+", artigo "+w:x+", artigo "+w,u,u,u,u,u,I.ax7,u,u,u),u),u))
r.push(C.a1(new A.ahW("assets/atlas-juridico/index.html",v.gbGL(),u),1))
return C.bC(s,B.aZP,C.cp(!0,C.w(r,D.i,u,D.d,D.e,0,D.j),D.W,!0),u,u,u)}}
A.ahW.prototype={
J(){return new A.aMv()},
ccr(d){return this.d.$1(d)}}
A.aMv.prototype={
a2(){var x,w,v=this
v.a7()
x=C.GE().ao("assets/"+v.a.c).q(0)
w="atlas-literal-"+D.b.gG(x)
v.d!==$&&C.bQ()
v.d=w
$.HO()
$.rT().rF(w,new A.c3z(x),!0)
w=C.e1(new A.c3A(v))
v.e!==$&&C.bQ()
v.e=w
b.G.window.addEventListener("message",w)},
m(){var x=b.G.window,w=this.e
w===$&&C.e()
x.removeEventListener("message",w)
this.a_()},
A(d){var x=this.d
x===$&&C.e()
return C.aal(null,D.t4,x)}}
var z=a.updateTypes(["~(c)","~()","Ip(A,p)"])
A.dZD.prototype={
$1(d){return D.b.k(this.a,A.b5N(d))},
$S:1}
A.dZE.prototype={
$1(d){return d.d===this.a.a.b},
$S:62}
A.dZF.prototype={
$0(){return D.c.gN(B.rB)},
$S:191}
A.dZG.prototype={
$1(d){return d.d==="cp"},
$S:62}
A.dZH.prototype={
$0(){return D.c.gN(B.rB)},
$S:191}
A.cdn.prototype={
$1(d){return d.d==="cp"},
$S:62}
A.cdo.prototype={
$0(){return D.c.gN(B.rB)},
$S:191}
A.cdp.prototype={
$0(){var x,w=this.a,v=this.b.a
w.d=v[1]
w.e=v[0]
x=v[2]
if(x!=null)w.r=x
w.w=v[3]},
$S:0}
A.cdu.prototype={
$1(d){var x=this.a
return x.l(new A.cdt(x))},
$S:7}
A.cdt.prototype={
$0(){var x=this.a
x.f=B.az1
x.w=""},
$S:0}
A.cdv.prototype={
$1(d){var x=this.a
return x.l(new A.cds(x))},
$S:7}
A.cds.prototype={
$0(){var x=this.a
x.f=B.Jt
x.w=""},
$S:0}
A.cdx.prototype={
$2(d,e){return D.N},
$S:11}
A.cdw.prototype={
$2(d,e){var x=null,w=B.Gu[e],v=w.a,u=this.a
return E.km(x,new C.z("atlas-materia-"+w.b,y.q),C.d(v,x,x,x,x,x,x,x,x,x),x,x,new A.cdr(u,w),x,u.r.a===v,x,x,x,x)},
$S:z+2}
A.cdr.prototype={
$1(d){var x=this.a
x.l(new A.cdq(x,this.b))
x.akr()},
$S:7}
A.cdq.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cdy.prototype={
$1(d){return this.a.akr()},
$S:2}
A.c3z.prototype={
$1(d){var x=C.bqA()
x.src=this.a
x.style.border="0"
x.style.width="100%"
x.style.height="100%"
x.allow="autoplay"
return x},
$S:179}
A.c3A.prototype={
$1(d){var x,w=d.data
if(w!=null)x=typeof w==="string"
else x=!1
if(x){x=this.a.a
x.toString
x.ccr(C.bk(w))}},
$S:15};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=A.ajS.prototype,"gbGL","bGM",0)
w(v,"gbM8","akr",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.aKx,C.eR)
w(C.T,[A.wz,A.uZ])
w(C.bA,[A.dZD,A.dZE,A.dZG,A.cdn,A.cdu,A.cdv,A.cdr,A.cdy,A.c3z,A.c3A])
w(C.c7,[A.dZF,A.dZH,A.cdo,A.cdp,A.cdt,A.cds,A.cdq])
w(C.Q,[A.L3,A.ahW])
w(C.Z,[A.ajS,A.aMv])
w(C.cn,[A.cdx,A.cdw])})()
C.bl(b.typeUniverse,JSON.parse('{"L3":{"Q":[],"h":[]},"ajS":{"Z":["L3"]},"ahW":{"Q":[],"h":[]},"aMv":{"Z":["ahW"]}}'))
var y={x:C.G("o<c>"),u:C.G("o<h>"),w:C.G("c"),q:C.G("z<c>"),y:C.G("T?"),v:C.G("~")};(function constants(){var x=a.makeConstList
B.aZP=new C.E(1,0.0196078431372549,0.027450980392156862,0.058823529411764705,D.p)
B.b6C=new C.P(16,0,16,4)
B.a1m=new C.P(16,2,16,6)
B.bwX=new C.a7(D.kN,null,D.bZ,null,null,null)
B.byg=new C.a7(D.cW,null,D.b8,null,null,null)
B.c0G=new C.by("C\xf3digo Penal","Decreto-Lei n\xba 2.848/1940",D.aj,"cp","CP","codigo","CP_CODIGO_PENAL","",D.t,D.d_)
B.c21=new C.by("Constitui\xe7\xe3o Federal de 1988","Constitui\xe7\xe3o Cidad\xe3 de 1988",D.aj,"cf88","CF","constituicao","cf","",D.t,D.ao)
B.c0K=new C.by("C\xf3digo Civil","Lei n\xba 10.406/2002",D.aj,"cc","CC","codigo","CC_CODIGO_CIVIL","",D.t,D.df)
B.c2s=new C.by("C\xf3digo de Processo Civil","Lei n\xba 13.105/2015",D.aj,"cpc","CPC","codigo","CPC_CODIGO_PROCESSO_CIVIL","",D.t,D.bk)
B.c2H=new C.by("C\xf3digo de Processo Penal","Decreto-Lei n\xba 3.689/1941",D.aj,"cpp","CPP","codigo","CPP_CODIGO_PROCESSO_PENAL","",D.t,D.cr)
B.c1l=new C.by("Consolida\xe7\xe3o das Leis do Trabalho","Decreto-Lei n\xba 5.452/1943",D.aj,"clt","CLT","codigo","CLT_CONSOLIDACAO_LEIS_TRABALHO","",D.t,D.jn)
B.c0L=new C.by("C\xf3digo de Defesa do Consumidor","Lei n\xba 8.078/1990",D.aj,"cdc","CDC","codigo","CDC_CODIGO_DEFESA_CONSUMIDOR","",D.t,D.k1)
B.c2I=new C.by("Estatuto da Crian\xe7a e do Adolescente","Lei n\xba 8.069/1990",D.aj,"eca","ECA","estatuto","ECA_ESTATUTO_CRIANCA_ADOLESCENTE","",D.t,D.dd)
B.c1G=new C.by("C\xf3digo Tribut\xe1rio Nacional","Lei n\xba 5.172/1966",D.aj,"ctn","CTN","codigo","CTN_CODIGO_TRIBUTARIO_NACIONAL","",D.t,D.hv)
B.rB=x([B.c0G,B.c21,B.c0K,B.c2s,B.c2H,B.c1l,B.c0L,B.c2I,B.c1G],C.G("o<by>"))
B.ddG=new A.uZ("flashcards","/flashcards")
B.ddK=new A.uZ("ler-artigo","/vade-mecum")
B.ddF=new A.uZ("questoes","/questoes")
B.ddI=new A.uZ("licao","/licoes")
B.ddH=new A.uZ("resumo","/resumos-juridicos")
B.ddJ=new A.uZ("lei-seca","/lei-seca-audio")
B.ddE=new A.uZ("mapa","/mapas-mentais")
B.ddL=new A.uZ("chat","/chat-juridico")
B.cTG=x([B.ddG,B.ddK,B.ddF,B.ddI,B.ddH,B.ddJ,B.ddE,B.ddL],C.G("o<uZ>"))
B.cNy=x(["penal","crime","pena"],y.x)
B.dc3=new A.wz("Penal","cp",5,B.cNy)
B.ckg=x(["constitucional","constitui\xe7\xe3o","direitos fundamentais"],y.x)
B.dc5=new A.wz("Constitucional","cf88",5,B.ckg)
B.ccF=x(["civil","contrato","fam\xedlia"],y.x)
B.dc6=new A.wz("Civil","cc",1,B.ccF)
B.cha=x(["processo civil","processual civil"],y.x)
B.dc2=new A.wz("Processo Civil","cpc",1,B.cha)
B.ciE=x(["processo penal","processual penal","inqu\xe9rito"],y.x)
B.dc1=new A.wz("Processo Penal","cpp",1,B.ciE)
B.dc4=new A.wz("Trabalho","clt",1,F.agk)
B.dc7=new A.wz("Consumidor","cdc",1,F.acO)
B.cnV=x(["crian\xe7a","adolescente","eca"],y.x)
B.dc0=new A.wz("Crian\xe7a e Adolescente","eca",1,B.cnV)
B.ceT=x(["tribut\xe1rio","tributo","imposto","ctn"],y.x)
B.dc_=new A.wz("Tribut\xe1rio","ctn",1,B.ceT)
B.Gu=x([B.dc3,B.dc5,B.dc6,B.dc2,B.dc1,B.dc4,B.dc7,B.dc0,B.dc_],C.G("o<wz>"))
B.e6f=new C.t(!0,D.m6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.epd=new C.H("Atlas Jur\xeddico",null,null,null,null,null,null,null,null,null,null)
B.eqI=new C.H("Mat\xe9rias",null,null,null,null,null,null,null,null,null,null)
B.az1=new A.aKx(0,"leis")
B.Jt=new A.aKx(1,"materias")
B.fhl=new C.z("atlas-busca",y.q)
B.fhB=new C.z("atlas-busca-leis",y.q)
B.fm3=new C.z("atlas-busca-materias",y.q)})()};
(a=>{a["muUC77/KbflkssGRb+5ZtScBwCw="]=a.current})($__dart_deferred_initializers__);