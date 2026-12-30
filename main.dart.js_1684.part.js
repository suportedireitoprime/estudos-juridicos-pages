((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,G,A={
b6h(d){var x,w=C.V("[\xe1\xe0\xe2\xe3]",!0,!1,!1,!1)
w=C.a4(d.toLowerCase(),w,"a")
x=C.V("[\xe9\xea]",!0,!1,!1,!1)
w=C.a4(w,x,"e")
w=C.a4(w,"\xed","i")
x=C.V("[\xf3\xf4\xf5]",!0,!1,!1,!1)
w=C.a4(w,x,"o")
w=C.a4(w,"\xfa","u")
return C.a4(w,"\xe7","c")},
f7P(d,e,f){var x,w,v,u,t,s,r,q,p=null,o=D.b.p(d),n=A.b6h(o),m=C.V("(\\d+)",!0,!1,!1,!1).bq(n)
if(m==null)x=p
else{w=m.b[1]
w.toString
x=C.eS(w,p,p)}if(f===B.Jv){v={}
v.a=e
for(u=0;u<9;++u){t=B.Gy[u]
w=A.b6h(t.a)
if(C.dg(n,w,0)||D.c.aO(t.d,new A.e0d(n))){v.a=t
break}}if(v.a==null)v.a=D.c.gN(B.Gy)
s=D.c.eW(B.rA,new A.e0e(v),new A.e0f())
w=x==null?v.a.c:x
return new C.anI([w,s,v.a,o])}u=0
for(;;){if(!(u<9)){r=p
break}s=B.rA[u]
q=A.b6h(s.e)
if(q.length>=2){w=C.V("(^|[^a-z0-9])"+C.Aj(q)+"([^a-z0-9]|$)",!0,!1,!1,!1)
w=w.b.test(n)}else w=!1
if(!w){w=A.b6h(s.a)
w=C.dg(n,w,0)}else w=!0
if(w){r=s
break}++u}if(r==null)r=D.c.eW(B.rA,new A.e0g(),new A.e0h())
return new C.anI([x==null?5:x,r,null,o])},
eQm(d){return new A.L6(d,null)},
eTA(){var x=D.c.eW(B.rA,new A.cdV(),new A.cdW()),w=D.c.gN(B.Gy)
return new A.ak8(x,B.az8,w,new C.cq(new C.en("artigo 5 do C\xf3digo Penal",D.dG,D.cv),$.aA()))},
aKX:function aKX(d,e){this.a=d
this.b=e},
wD:function wD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
v4:function v4(d,e){this.a=d
this.e=e},
e0d:function e0d(d){this.a=d},
e0e:function e0e(d){this.a=d},
e0f:function e0f(){},
e0g:function e0g(){},
e0h:function e0h(){},
L6:function L6(d,e){this.c=d
this.a=e},
ak8:function ak8(d,e,f,g){var _=this
_.d=d
_.e=5
_.f=e
_.r=f
_.w=""
_.x=g
_.c=_.a=null},
cdV:function cdV(){},
cdW:function cdW(){},
cdX:function cdX(d,e){this.a=d
this.b=e},
ce1:function ce1(d){this.a=d},
ce0:function ce0(d){this.a=d},
ce2:function ce2(d){this.a=d},
ce_:function ce_(d){this.a=d},
ce4:function ce4(){},
ce3:function ce3(d){this.a=d},
cdZ:function cdZ(d,e){this.a=d
this.b=e},
cdY:function cdY(d,e){this.a=d
this.b=e},
ce5:function ce5(d){this.a=d},
aib:function aib(d,e,f){this.c=d
this.d=e
this.a=f},
aMW:function aMW(){var _=this
_.e=_.d=$
_.c=_.a=null},
c45:function c45(d){this.a=d},
c46:function c46(d){this.a=d}},B,F,H,I,E
C=c[0]
D=c[2]
G=c[424]
A=a.updateHolder(c[10],A)
B=c[423]
F=c[426]
H=c[317]
I=c[425]
E=c[313]
A.aKX.prototype={
P(){return"TipoBuscaAtlas."+this.b}}
A.wD.prototype={}
A.v4.prototype={}
A.L6.prototype={
J(){return A.eTA()}}
A.ak8.prototype={
m(){var x=this.x
x.a4$=$.aA()
x.X$=0
this.a_()},
bHm(d){var x,w,v
if(this.c==null||!D.b.R(d,"atlas-funcao:"))return
x=D.b.aw(d,13)
for(w=0;w<8;++w){v=B.cTQ[w]
if(v.a===x){this.ZL(v)
return}}},
akG(){var x=this,w=x.x.a.a,v=x.f
x.l(new A.cdX(x,A.f7P(w,x.r,v)))},
gbi4(){var x,w,v=this,u=v.d,t=u.y.M(),s=v.e,r=v.f,q=r===B.Jv,p=q?v.r.a:null,o=v.w,n=v.d
q=q?v.r:null
x=q==null?"":" na mat\xe9ria de "+q.a
q=D.b.p(o)
w=q.length===0?"":" Considere tamb\xe9m este tema da minha busca: "+q+"."
return C.a7(["leiId",u.d,"leiNome",u.a,"leiSigla",u.e,"leiDescricao",u.b,"leiTipo",u.f,"leiTabela",u.r,"leiCor",t,"artigo",s,"tipoBusca",r.b,"materia",p,"termo",o,"origem","atlas","perguntaChat","Explique o artigo "+s+" da lei "+n.a+" ("+n.e+")"+x+" de forma simples, com a ideia principal, um exemplo pr\xe1tico, as pegadinhas de prova e a base legal."+w],y.w,y.y)},
ZL(d){return this.bey(d)},
bey(d){var x=0,w=C.m(y.v),v,u=this,t,s
var $async$ZL=C.i(function(e,f){if(e===1)return C.j(f,w)
for(;;)switch(x){case 0:t=u.a.c
s=u.c
s.toString
x=3
return C.b(t.$3(s,d,u.gbi4()),$async$ZL)
case 3:x=1
break
case 1:return C.k(v,w)}})
return C.l($async$ZL,w)},
A(d){var x,w,v=this,u=null,t=v.f===B.Jv,s=C.eX(u,D.K,u,u,0,u,u,u,u,u,B.eps,u),r=y.u
r=C.a([new C.B(B.a1o,C.G(C.a([E.kn(u,B.fhQ,G.ayI,u,u,new A.ce1(v),u,!t,u,u,u,u),D.N,E.kn(u,B.fml,B.eqX,u,u,new A.ce2(v),u,t,u,u,u,u)],r),D.i,u,D.d,D.e,0,u),u)],r)
if(t)r.push(new C.aa(u,42,H.fZ(!0,u,u,new A.ce3(v),9,u,D.ch,u,u,D.a9,new A.ce4(),!1),u))
x=t?"Pesquisar mat\xe9ria, tema ou artigo, exemplo Penal artigo 5":"Pesquisar lei e artigo, exemplo artigo 5 do C\xf3digo Penal"
w=C.be(u,u,u,u,B.bx5,u,u,v.gbML(),u,u,u,"Pesquisar",u)
r.push(new C.B(B.a1o,C.d3(u,D.t,!1,u,!0,D.u,u,C.d5(),v.x,u,u,u,u,u,2,C.eq(u,new C.ce(4,C.q(16),D.A),u,u,u,u,u,u,!0,u,u,u,u,u,u,D.qF,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,B.e6o,x,u,u,u,u,u,u,u,u,u,u,!0,!0,!1,u,B.byo,u,u,u,u,u,u,w,u,u,u,u,u,u),D.E,!0,u,u,!0,u,!1,u,D.aT,u,u,u,B.fhA,u,u,u,u,u,1,u,u,!1,"\u2022",u,u,u,new A.ce5(v),u,!1,u,u,!1,u,!0,u,D.an,u,u,u,u,u,u,u,u,u,u,u,D.bu,!0,D.ah,u,D.b1,u,u,u,u),u))
x=v.d
w=""+v.e
x=x.a
r.push(new C.B(B.b6K,new C.bL(D.a2,u,u,C.d(t?v.r.a+" \xb7 "+x+", artigo "+w:x+", artigo "+w,u,u,u,u,u,I.axb,u,u,u),u),u))
r.push(C.a1(new A.aib("assets/atlas-juridico/index.html",v.gbHl(),u),1))
return C.bE(s,B.aZZ,C.cp(!0,C.w(r,D.i,u,D.d,D.e,0,D.j),D.W,!0),u,u,u)}}
A.aib.prototype={
J(){return new A.aMW()},
cda(d){return this.d.$1(d)}}
A.aMW.prototype={
a2(){var x,w,v=this
v.a7()
x=C.GK().ao("assets/"+v.a.c).q(0)
w="atlas-literal-"+D.b.gG(x)
v.d!==$&&C.bR()
v.d=w
$.HU()
$.t_().rK(w,new A.c45(x),!0)
w=C.e3(new A.c46(v))
v.e!==$&&C.bR()
v.e=w
b.G.window.addEventListener("message",w)},
m(){var x=b.G.window,w=this.e
w===$&&C.e()
x.removeEventListener("message",w)
this.a_()},
A(d){var x=this.d
x===$&&C.e()
return C.aaC(null,D.t3,x)}}
var z=a.updateTypes(["~(c)","~()","Iv(A,p)"])
A.e0d.prototype={
$1(d){return D.b.k(this.a,A.b6h(d))},
$S:1}
A.e0e.prototype={
$1(d){return d.d===this.a.a.b},
$S:62}
A.e0f.prototype={
$0(){return D.c.gN(B.rA)},
$S:194}
A.e0g.prototype={
$1(d){return d.d==="cp"},
$S:62}
A.e0h.prototype={
$0(){return D.c.gN(B.rA)},
$S:194}
A.cdV.prototype={
$1(d){return d.d==="cp"},
$S:62}
A.cdW.prototype={
$0(){return D.c.gN(B.rA)},
$S:194}
A.cdX.prototype={
$0(){var x,w=this.a,v=this.b.a
w.d=v[1]
w.e=v[0]
x=v[2]
if(x!=null)w.r=x
w.w=v[3]},
$S:0}
A.ce1.prototype={
$1(d){var x=this.a
return x.l(new A.ce0(x))},
$S:7}
A.ce0.prototype={
$0(){var x=this.a
x.f=B.az8
x.w=""},
$S:0}
A.ce2.prototype={
$1(d){var x=this.a
return x.l(new A.ce_(x))},
$S:7}
A.ce_.prototype={
$0(){var x=this.a
x.f=B.Jv
x.w=""},
$S:0}
A.ce4.prototype={
$2(d,e){return D.N},
$S:11}
A.ce3.prototype={
$2(d,e){var x=null,w=B.Gy[e],v=w.a,u=this.a
return E.kn(x,new C.z("atlas-materia-"+w.b,y.q),C.d(v,x,x,x,x,x,x,x,x,x),x,x,new A.cdZ(u,w),x,u.r.a===v,x,x,x,x)},
$S:z+2}
A.cdZ.prototype={
$1(d){var x=this.a
x.l(new A.cdY(x,this.b))
x.akG()},
$S:7}
A.cdY.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ce5.prototype={
$1(d){return this.a.akG()},
$S:3}
A.c45.prototype={
$1(d){var x=C.bqS()
x.src=this.a
x.style.border="0"
x.style.width="100%"
x.style.height="100%"
x.allow="autoplay"
return x},
$S:187}
A.c46.prototype={
$1(d){var x,w=d.data
if(w!=null)x=typeof w==="string"
else x=!1
if(x){x=this.a.a
x.toString
x.cda(C.bl(w))}},
$S:15};(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=A.ak8.prototype,"gbHl","bHm",0)
w(v,"gbML","akG",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.aKX,C.eR)
w(C.S,[A.wD,A.v4])
w(C.bA,[A.e0d,A.e0e,A.e0g,A.cdV,A.ce1,A.ce2,A.cdZ,A.ce5,A.c45,A.c46])
w(C.c3,[A.e0f,A.e0h,A.cdW,A.cdX,A.ce0,A.ce_,A.cdY])
w(C.R,[A.L6,A.aib])
w(C.Z,[A.ak8,A.aMW])
w(C.cj,[A.ce4,A.ce3])})()
C.bk(b.typeUniverse,JSON.parse('{"L6":{"R":[],"h":[]},"ak8":{"Z":["L6"]},"aib":{"R":[],"h":[]},"aMW":{"Z":["aib"]}}'))
var y={x:C.D("o<c>"),u:C.D("o<h>"),w:C.D("c"),q:C.D("z<c>"),y:C.D("S?"),v:C.D("~")};(function constants(){var x=a.makeConstList
B.aZZ=new C.F(1,0.0196078431372549,0.027450980392156862,0.058823529411764705,D.p)
B.b6K=new C.P(16,0,16,4)
B.a1o=new C.P(16,2,16,6)
B.bx5=new C.a8(D.kN,null,D.c0,null,null,null)
B.byo=new C.a8(D.cW,null,D.b9,null,null,null)
B.c0P=new C.bz("C\xf3digo Penal","Decreto-Lei n\xba 2.848/1940",D.aj,"cp","CP","codigo","CP_CODIGO_PENAL","",D.t,D.d0)
B.c2a=new C.bz("Constitui\xe7\xe3o Federal de 1988","Constitui\xe7\xe3o Cidad\xe3 de 1988",D.aj,"cf88","CF","constituicao","cf","",D.t,D.ao)
B.c0T=new C.bz("C\xf3digo Civil","Lei n\xba 10.406/2002",D.aj,"cc","CC","codigo","CC_CODIGO_CIVIL","",D.t,D.df)
B.c2B=new C.bz("C\xf3digo de Processo Civil","Lei n\xba 13.105/2015",D.aj,"cpc","CPC","codigo","CPC_CODIGO_PROCESSO_CIVIL","",D.t,D.bl)
B.c2Q=new C.bz("C\xf3digo de Processo Penal","Decreto-Lei n\xba 3.689/1941",D.aj,"cpp","CPP","codigo","CPP_CODIGO_PROCESSO_PENAL","",D.t,D.cr)
B.c1u=new C.bz("Consolida\xe7\xe3o das Leis do Trabalho","Decreto-Lei n\xba 5.452/1943",D.aj,"clt","CLT","codigo","CLT_CONSOLIDACAO_LEIS_TRABALHO","",D.t,D.jn)
B.c0U=new C.bz("C\xf3digo de Defesa do Consumidor","Lei n\xba 8.078/1990",D.aj,"cdc","CDC","codigo","CDC_CODIGO_DEFESA_CONSUMIDOR","",D.t,D.k2)
B.c2R=new C.bz("Estatuto da Crian\xe7a e do Adolescente","Lei n\xba 8.069/1990",D.aj,"eca","ECA","estatuto","ECA_ESTATUTO_CRIANCA_ADOLESCENTE","",D.t,D.dd)
B.c1P=new C.bz("C\xf3digo Tribut\xe1rio Nacional","Lei n\xba 5.172/1966",D.aj,"ctn","CTN","codigo","CTN_CODIGO_TRIBUTARIO_NACIONAL","",D.t,D.hw)
B.rA=x([B.c0P,B.c2a,B.c0T,B.c2B,B.c2Q,B.c1u,B.c0U,B.c2R,B.c1P],C.D("o<bz>"))
B.ddQ=new A.v4("flashcards","/flashcards")
B.ddU=new A.v4("ler-artigo","/vade-mecum")
B.ddP=new A.v4("questoes","/questoes")
B.ddS=new A.v4("licao","/licoes")
B.ddR=new A.v4("resumo","/resumos-juridicos")
B.ddT=new A.v4("lei-seca","/lei-seca-audio")
B.ddO=new A.v4("mapa","/mapas-mentais")
B.ddV=new A.v4("chat","/chat-juridico")
B.cTQ=x([B.ddQ,B.ddU,B.ddP,B.ddS,B.ddR,B.ddT,B.ddO,B.ddV],C.D("o<v4>"))
B.cNH=x(["penal","crime","pena"],y.x)
B.dcd=new A.wD("Penal","cp",5,B.cNH)
B.ckr=x(["constitucional","constitui\xe7\xe3o","direitos fundamentais"],y.x)
B.dcf=new A.wD("Constitucional","cf88",5,B.ckr)
B.ccP=x(["civil","contrato","fam\xedlia"],y.x)
B.dcg=new A.wD("Civil","cc",1,B.ccP)
B.chl=x(["processo civil","processual civil"],y.x)
B.dcc=new A.wD("Processo Civil","cpc",1,B.chl)
B.ciP=x(["processo penal","processual penal","inqu\xe9rito"],y.x)
B.dcb=new A.wD("Processo Penal","cpp",1,B.ciP)
B.dce=new A.wD("Trabalho","clt",1,F.ago)
B.dch=new A.wD("Consumidor","cdc",1,F.acS)
B.co5=x(["crian\xe7a","adolescente","eca"],y.x)
B.dca=new A.wD("Crian\xe7a e Adolescente","eca",1,B.co5)
B.cf2=x(["tribut\xe1rio","tributo","imposto","ctn"],y.x)
B.dc9=new A.wD("Tribut\xe1rio","ctn",1,B.cf2)
B.Gy=x([B.dcd,B.dcf,B.dcg,B.dcc,B.dcb,B.dce,B.dch,B.dca,B.dc9],C.D("o<wD>"))
B.e6o=new C.u(!0,D.m3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eps=new C.H("Atlas Jur\xeddico",null,null,null,null,null,null,null,null,null,null)
B.eqX=new C.H("Mat\xe9rias",null,null,null,null,null,null,null,null,null,null)
B.az8=new A.aKX(0,"leis")
B.Jv=new A.aKX(1,"materias")
B.fhA=new C.z("atlas-busca",y.q)
B.fhQ=new C.z("atlas-busca-leis",y.q)
B.fml=new C.z("atlas-busca-materias",y.q)})()};
(a=>{a["zqqCAcbd5tSNdCfy7nw3iX63dAA="]=a.current})($__dart_deferred_initializers__);