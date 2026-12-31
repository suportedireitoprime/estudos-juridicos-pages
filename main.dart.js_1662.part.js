((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,G,A={
b6k(d){var x,w=C.V("[\xe1\xe0\xe2\xe3]",!0,!1,!1,!1)
w=C.a4(d.toLowerCase(),w,"a")
x=C.V("[\xe9\xea]",!0,!1,!1,!1)
w=C.a4(w,x,"e")
w=C.a4(w,"\xed","i")
x=C.V("[\xf3\xf4\xf5]",!0,!1,!1,!1)
w=C.a4(w,x,"o")
w=C.a4(w,"\xfa","u")
return C.a4(w,"\xe7","c")},
f8R(d,e,f){var x,w,v,u,t,s,r,q,p=null,o=D.b.p(d),n=A.b6k(o),m=C.V("(\\d+)",!0,!1,!1,!1).bq(n)
if(m==null)x=p
else{w=m.b[1]
w.toString
x=C.eS(w,p,p)}if(f===B.JB){v={}
v.a=e
for(u=0;u<9;++u){t=B.GE[u]
w=A.b6k(t.a)
if(C.df(n,w,0)||D.c.aO(t.d,new A.e17(n))){v.a=t
break}}if(v.a==null)v.a=D.c.gM(B.GE)
s=D.c.eW(B.rw,new A.e18(v),new A.e19())
w=x==null?v.a.c:x
return new C.anJ([w,s,v.a,o])}u=0
for(;;){if(!(u<9)){r=p
break}s=B.rw[u]
q=A.b6k(s.e)
if(q.length>=2){w=C.V("(^|[^a-z0-9])"+C.Aj(q)+"([^a-z0-9]|$)",!0,!1,!1,!1)
w=w.b.test(n)}else w=!1
if(!w){w=A.b6k(s.a)
w=C.df(n,w,0)}else w=!0
if(w){r=s
break}++u}if(r==null)r=D.c.eW(B.rw,new A.e1a(),new A.e1b())
return new C.anJ([x==null?5:x,r,null,o])},
eRl(d){return new A.L5(d,null)},
eUz(){var x=D.c.eW(B.rw,new A.ced(),new A.cee()),w=D.c.gM(B.GE)
return new A.ak6(x,B.azk,w,new C.cq(new C.eo("artigo 5 do C\xf3digo Penal",D.dG,D.cv),$.az()))},
aKX:function aKX(d,e){this.a=d
this.b=e},
wI:function wI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
va:function va(d,e){this.a=d
this.e=e},
e17:function e17(d){this.a=d},
e18:function e18(d){this.a=d},
e19:function e19(){},
e1a:function e1a(){},
e1b:function e1b(){},
L5:function L5(d,e){this.c=d
this.a=e},
ak6:function ak6(d,e,f,g){var _=this
_.d=d
_.e=5
_.f=e
_.r=f
_.w=""
_.x=g
_.c=_.a=null},
ced:function ced(){},
cee:function cee(){},
cef:function cef(d,e){this.a=d
this.b=e},
cek:function cek(d){this.a=d},
cej:function cej(d){this.a=d},
cel:function cel(d){this.a=d},
cei:function cei(d){this.a=d},
cen:function cen(){},
cem:function cem(d){this.a=d},
ceh:function ceh(d,e){this.a=d
this.b=e},
ceg:function ceg(d,e){this.a=d
this.b=e},
ceo:function ceo(d){this.a=d},
ai8:function ai8(d,e,f){this.c=d
this.d=e
this.a=f},
aMY:function aMY(){var _=this
_.e=_.d=$
_.c=_.a=null},
c4l:function c4l(d){this.a=d},
c4m:function c4m(d){this.a=d}},B,F,H,I,E
C=c[0]
D=c[2]
G=c[422]
A=a.updateHolder(c[10],A)
B=c[421]
F=c[424]
H=c[315]
I=c[423]
E=c[311]
A.aKX.prototype={
P(){return"TipoBuscaAtlas."+this.b}}
A.wI.prototype={}
A.va.prototype={}
A.L5.prototype={
J(){return A.eUz()}}
A.ak6.prototype={
m(){var x=this.x
x.a4$=$.az()
x.X$=0
this.a_()},
bHF(d){var x,w,v
if(this.c==null||!D.b.R(d,"atlas-funcao:"))return
x=D.b.az(d,13)
for(w=0;w<8;++w){v=B.cTW[w]
if(v.a===x){this.ZK(v)
return}}},
akP(){var x=this,w=x.x.a.a,v=x.f
x.l(new A.cef(x,A.f8R(w,x.r,v)))},
gbif(){var x,w,v=this,u=v.d,t=u.y.N(),s=v.e,r=v.f,q=r===B.JB,p=q?v.r.a:null,o=v.w,n=v.d
q=q?v.r:null
x=q==null?"":" na mat\xe9ria de "+q.a
q=D.b.p(o)
w=q.length===0?"":" Considere tamb\xe9m este tema da minha busca: "+q+"."
return C.a7(["leiId",u.d,"leiNome",u.a,"leiSigla",u.e,"leiDescricao",u.b,"leiTipo",u.f,"leiTabela",u.r,"leiCor",t,"artigo",s,"tipoBusca",r.b,"materia",p,"termo",o,"origem","atlas","perguntaChat","Explique o artigo "+s+" da lei "+n.a+" ("+n.e+")"+x+" de forma simples, com a ideia principal, um exemplo pr\xe1tico, as pegadinhas de prova e a base legal."+w],y.w,y.y)},
ZK(d){return this.beL(d)},
beL(d){var x=0,w=C.m(y.v),v,u=this,t,s
var $async$ZK=C.i(function(e,f){if(e===1)return C.j(f,w)
for(;;)switch(x){case 0:t=u.a.c
s=u.c
s.toString
x=3
return C.b(t.$3(s,d,u.gbif()),$async$ZK)
case 3:x=1
break
case 1:return C.k(v,w)}})
return C.l($async$ZK,w)},
A(d){var x,w,v=this,u=null,t=v.f===B.JB,s=C.eY(u,D.K,u,u,0,u,u,u,u,u,B.erh,u),r=y.u
r=C.a([new C.B(B.a1q,C.G(C.a([E.kn(u,B.fjw,G.ayU,u,u,new A.cek(v),u,!t,u,u,u,u),D.N,E.kn(u,B.fnY,B.esK,u,u,new A.cel(v),u,t,u,u,u,u)],r),D.i,u,D.d,D.e,0,u),u)],r)
if(t)r.push(new C.aa(u,42,H.h_(!0,u,u,new A.cem(v),9,u,D.ci,u,u,D.a9,new A.cen(),!1),u))
x=t?"Pesquisar mat\xe9ria, tema ou artigo, exemplo Penal artigo 5":"Pesquisar lei e artigo, exemplo artigo 5 do C\xf3digo Penal"
w=C.bd(u,u,u,u,B.bxe,u,u,v.gbN3(),u,u,u,"Pesquisar",u)
r.push(new C.B(B.a1q,C.d2(u,D.t,!1,u,!0,D.u,u,C.d4(),v.x,u,u,u,u,u,2,C.er(u,new C.cf(4,C.r(16),D.A),u,u,u,u,u,u,!0,u,u,u,u,u,u,D.qC,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,B.e8j,x,u,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,B.byw,u,u,u,u,u,u,w,u,u,u,u,u,u),D.E,!0,u,u,!0,u,!1,u,D.aT,u,u,u,B.fjh,u,u,u,u,u,1,u,u,!1,"\u2022",u,u,u,new A.ceo(v),u,!1,u,u,!1,u,!0,u,D.ao,u,u,u,u,u,u,u,u,u,u,u,D.bu,!0,D.ah,u,D.b0,u,u,u,u),u))
x=v.d
w=""+v.e
x=x.a
r.push(new C.B(B.b6W,new C.bM(D.a2,u,u,C.d(t?v.r.a+" \xb7 "+x+", artigo "+w:x+", artigo "+w,u,u,u,u,u,I.axn,u,u,u),u),u))
r.push(C.a1(new A.ai8("assets/atlas-juridico/index.html",v.gbHE(),u),1))
return C.bB(s,B.b_8,C.ck(!0,C.x(r,D.i,u,D.d,D.e,0,D.j),D.W,!0),u,u,u)}}
A.ai8.prototype={
J(){return new A.aMY()},
cdv(d){return this.d.$1(d)}}
A.aMY.prototype={
a2(){var x,w,v=this
v.a7()
x=C.GK().ao("assets/"+v.a.c).q(0)
w="atlas-literal-"+D.b.gG(x)
v.d!==$&&C.bR()
v.d=w
$.HS()
$.t4().rI(w,new A.c4l(x),!0)
w=C.e3(new A.c4m(v))
v.e!==$&&C.bR()
v.e=w
b.G.window.addEventListener("message",w)},
m(){var x=b.G.window,w=this.e
w===$&&C.e()
x.removeEventListener("message",w)
this.a_()},
A(d){var x=this.d
x===$&&C.e()
return C.aaz(null,D.t_,x)}}
var z=a.updateTypes(["~(c)","~()","Iv(A,p)"])
A.e17.prototype={
$1(d){return D.b.k(this.a,A.b6k(d))},
$S:1}
A.e18.prototype={
$1(d){return d.d===this.a.a.b},
$S:64}
A.e19.prototype={
$0(){return D.c.gM(B.rw)},
$S:205}
A.e1a.prototype={
$1(d){return d.d==="cp"},
$S:64}
A.e1b.prototype={
$0(){return D.c.gM(B.rw)},
$S:205}
A.ced.prototype={
$1(d){return d.d==="cp"},
$S:64}
A.cee.prototype={
$0(){return D.c.gM(B.rw)},
$S:205}
A.cef.prototype={
$0(){var x,w=this.a,v=this.b.a
w.d=v[1]
w.e=v[0]
x=v[2]
if(x!=null)w.r=x
w.w=v[3]},
$S:0}
A.cek.prototype={
$1(d){var x=this.a
return x.l(new A.cej(x))},
$S:7}
A.cej.prototype={
$0(){var x=this.a
x.f=B.azk
x.w=""},
$S:0}
A.cel.prototype={
$1(d){var x=this.a
return x.l(new A.cei(x))},
$S:7}
A.cei.prototype={
$0(){var x=this.a
x.f=B.JB
x.w=""},
$S:0}
A.cen.prototype={
$2(d,e){return D.N},
$S:11}
A.cem.prototype={
$2(d,e){var x=null,w=B.GE[e],v=w.a,u=this.a
return E.kn(x,new C.z("atlas-materia-"+w.b,y.q),C.d(v,x,x,x,x,x,x,x,x,x),x,x,new A.ceh(u,w),x,u.r.a===v,x,x,x,x)},
$S:z+2}
A.ceh.prototype={
$1(d){var x=this.a
x.l(new A.ceg(x,this.b))
x.akP()},
$S:7}
A.ceg.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ceo.prototype={
$1(d){return this.a.akP()},
$S:2}
A.c4l.prototype={
$1(d){var x=C.bqX()
x.src=this.a
x.style.border="0"
x.style.width="100%"
x.style.height="100%"
x.allow="autoplay"
return x},
$S:201}
A.c4m.prototype={
$1(d){var x,w=d.data
if(w!=null)x=typeof w==="string"
else x=!1
if(x){x=this.a.a
x.toString
x.cdv(C.bl(w))}},
$S:15};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=A.ak6.prototype,"gbHE","bHF",0)
w(v,"gbN3","akP",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.aKX,C.eR)
w(C.T,[A.wI,A.va])
w(C.bD,[A.e17,A.e18,A.e1a,A.ced,A.cek,A.cel,A.ceh,A.ceo,A.c4l,A.c4m])
w(C.c3,[A.e19,A.e1b,A.cee,A.cef,A.cej,A.cei,A.ceg])
w(C.R,[A.L5,A.ai8])
w(C.Z,[A.ak6,A.aMY])
w(C.cn,[A.cen,A.cem])})()
C.bm(b.typeUniverse,JSON.parse('{"L5":{"R":[],"h":[]},"ak6":{"Z":["L5"]},"ai8":{"R":[],"h":[]},"aMY":{"Z":["ai8"]}}'))
var y={x:C.D("o<c>"),u:C.D("o<h>"),w:C.D("c"),q:C.D("z<c>"),y:C.D("T?"),v:C.D("~")};(function constants(){var x=a.makeConstList
B.b_8=new C.F(1,0.0196078431372549,0.027450980392156862,0.058823529411764705,D.p)
B.b6W=new C.P(16,0,16,4)
B.a1q=new C.P(16,2,16,6)
B.bxe=new C.a9(D.kL,null,D.c_,null,null,null)
B.byw=new C.a9(D.cW,null,D.bb,null,null,null)
B.c0X=new C.bz("C\xf3digo Penal","Decreto-Lei n\xba 2.848/1940",D.aj,"cp","CP","codigo","CP_CODIGO_PENAL","",D.t,D.d0)
B.c2i=new C.bz("Constitui\xe7\xe3o Federal de 1988","Constitui\xe7\xe3o Cidad\xe3 de 1988",D.aj,"cf88","CF","constituicao","cf","",D.t,D.an)
B.c10=new C.bz("C\xf3digo Civil","Lei n\xba 10.406/2002",D.aj,"cc","CC","codigo","CC_CODIGO_CIVIL","",D.t,D.dg)
B.c2J=new C.bz("C\xf3digo de Processo Civil","Lei n\xba 13.105/2015",D.aj,"cpc","CPC","codigo","CPC_CODIGO_PROCESSO_CIVIL","",D.t,D.bh)
B.c2Y=new C.bz("C\xf3digo de Processo Penal","Decreto-Lei n\xba 3.689/1941",D.aj,"cpp","CPP","codigo","CPP_CODIGO_PROCESSO_PENAL","",D.t,D.cr)
B.c1C=new C.bz("Consolida\xe7\xe3o das Leis do Trabalho","Decreto-Lei n\xba 5.452/1943",D.aj,"clt","CLT","codigo","CLT_CONSOLIDACAO_LEIS_TRABALHO","",D.t,D.jm)
B.c11=new C.bz("C\xf3digo de Defesa do Consumidor","Lei n\xba 8.078/1990",D.aj,"cdc","CDC","codigo","CDC_CODIGO_DEFESA_CONSUMIDOR","",D.t,D.jZ)
B.c2Z=new C.bz("Estatuto da Crian\xe7a e do Adolescente","Lei n\xba 8.069/1990",D.aj,"eca","ECA","estatuto","ECA_ESTATUTO_CRIANCA_ADOLESCENTE","",D.t,D.de)
B.c1X=new C.bz("C\xf3digo Tribut\xe1rio Nacional","Lei n\xba 5.172/1966",D.aj,"ctn","CTN","codigo","CTN_CODIGO_TRIBUTARIO_NACIONAL","",D.t,D.ht)
B.rw=x([B.c0X,B.c2i,B.c10,B.c2J,B.c2Y,B.c1C,B.c11,B.c2Z,B.c1X],C.D("o<bz>"))
B.ddY=new A.va("flashcards","/flashcards")
B.de1=new A.va("ler-artigo","/vade-mecum")
B.ddX=new A.va("questoes","/questoes")
B.de_=new A.va("licao","/licoes")
B.ddZ=new A.va("resumo","/resumos-juridicos")
B.de0=new A.va("lei-seca","/lei-seca-audio")
B.ddW=new A.va("mapa","/mapas-mentais")
B.de2=new A.va("chat","/chat-juridico")
B.cTW=x([B.ddY,B.de1,B.ddX,B.de_,B.ddZ,B.de0,B.ddW,B.de2],C.D("o<va>"))
B.cNN=x(["penal","crime","pena"],y.x)
B.dcl=new A.wI("Penal","cp",5,B.cNN)
B.ckw=x(["constitucional","constitui\xe7\xe3o","direitos fundamentais"],y.x)
B.dcn=new A.wI("Constitucional","cf88",5,B.ckw)
B.ccV=x(["civil","contrato","fam\xedlia"],y.x)
B.dco=new A.wI("Civil","cc",1,B.ccV)
B.chq=x(["processo civil","processual civil"],y.x)
B.dck=new A.wI("Processo Civil","cpc",1,B.chq)
B.ciU=x(["processo penal","processual penal","inqu\xe9rito"],y.x)
B.dcj=new A.wI("Processo Penal","cpp",1,B.ciU)
B.dcm=new A.wI("Trabalho","clt",1,F.ags)
B.dcp=new A.wI("Consumidor","cdc",1,F.acX)
B.cob=x(["crian\xe7a","adolescente","eca"],y.x)
B.dci=new A.wI("Crian\xe7a e Adolescente","eca",1,B.cob)
B.cf8=x(["tribut\xe1rio","tributo","imposto","ctn"],y.x)
B.dch=new A.wI("Tribut\xe1rio","ctn",1,B.cf8)
B.GE=x([B.dcl,B.dcn,B.dco,B.dck,B.dcj,B.dcm,B.dcp,B.dci,B.dch],C.D("o<wI>"))
B.e8j=new C.v(!0,D.m7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.erh=new C.H("Atlas Jur\xeddico",null,null,null,null,null,null,null,null,null,null)
B.esK=new C.H("Mat\xe9rias",null,null,null,null,null,null,null,null,null,null)
B.azk=new A.aKX(0,"leis")
B.JB=new A.aKX(1,"materias")
B.fjh=new C.z("atlas-busca",y.q)
B.fjw=new C.z("atlas-busca-leis",y.q)
B.fnY=new C.z("atlas-busca-materias",y.q)})()};
(a=>{a["8nZJqCw75TF4GpJEHnFWKv0+qG8="]=a.current})($__dart_deferred_initializers__);