((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
evd(d){var x=$.eh0()
return D.b.p(D.b.cF(D.b.cF(A.a4(d,x,""),$.e6M(),""),A.V("^[.:\u2013\u2014-]+",!0,!1,!1,!1),"")).length!==0},
f2_(d){return A.hb(A.hb(A.hb(d,A.V("([;:])\\s+(\xa7\\s*\\d|Par\xe1grafo\\s+\xfanico)",!1,!1,!1,!1),new B.dU6(),null),A.V("([;:.])\\s+([IVXLCDM]{1,6}\\s+[-\u2013\u2014]\\s+)",!0,!1,!1,!1),new B.dU7(),null),A.V("([;:])\\s+([a-z]\\s*\\)\\s+)",!0,!1,!1,!1),new B.dU8(),null)},
eZj(d){var x=A.V("^[IVXLCDM]+\\s*[-\u2013\u2014.]\\s*",!1,!1,!1,!1)
if(x.b.test(d))return C.azl
x=A.V("^[a-z]\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)",!1,!1,!1,!1)
if(x.b.test(d))return C.exN
x=A.V("^(\xa7\\s*\\d+[\xba\xb0]?|Par\xe1grafo\\s+\xfanico)",!1,!1,!1,!1)
if(x.b.test(d))return C.exO
return C.exP},
Vy(d,e){var x,w=$.eue,v=!1
if(w!=null)if($.euf===e){v=$.eug===d
v=v||v}if(v)return w
x=B.f0Z(d,e)
$.eug=d
$.euf=e
return $.eue=x},
f0Z(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="^[.:\u2013\u2014-]+"
if(D.b.p(d).length===0)return C.adv
x=B.f2_(A.a4(d,"\r",""))
w=A.a([],y.h)
for(v=x.split("\n"),u=v.length,t=0;t<u;++t){s=D.b.p(v[t])
if(s.length===0)continue
r=$.egW()
if(r.b.test(s))continue
r=!0
if(w.length!==0){q=$.eDC()
if(!q.b.test(s)){r=$.eEj()
r=r.b.test(s)}}if(r)w.push(s)
else{p=D.c.gam(w)
r=w.length
q=A.V("[a-zA-Z\xc0-\xff][-\u2013]$",!0,!1,!1,!1)
if(q.b.test(p)){q=A.V("[-\u2013]$",!0,!1,!1,!1)
q=A.h2(p,q,"",0)+s}else q=p+" "+s
w[r-1]=q}}o=w.length!==0&&D.c.cH(w,new B.dSJ())
n=A.a([],y.a)
for(v=!e,u=!o,m=0;m<w.length;++m){s=w[m]
r=$.eF5()
l=r.b.test(s)
if(!l&&v){r=$.eh0()
k=D.b.p(A.a4(s,r,""))
if(k.length===0){r=A.a4(s,r,"")
q=$.e6M()
r=A.h2(r,q,"",0)
q=A.V(j,!0,!1,!1,!1)
r=D.b.p(A.h2(r,q,"",0)).length===0}else r=!0
if(r)s=k
if(s.length===0)continue}if(m===0&&u){r=$.e6M()
r=A.h2(s,r,"",0)
q=A.V(j,!0,!1,!1,!1)
s=D.b.p(A.h2(r,q,"",0))}r=$.eEp()
s=A.e5H(s,r,new B.dSK(),0)
r=$.egW()
q=D.b.p(s)
if(r.b.test(q))continue
if(s.length===0)continue
n.push(new B.aDD(s,n.length===0?C.exM:B.eZj(s),l))}return n},
SP:function SP(d,e){this.a=d
this.b=e},
aDD:function aDD(d,e,f){this.a=d
this.b=e
this.c=f},
dU6:function dU6(){},
dU7:function dU7(){},
dU8:function dU8(){},
dSJ:function dSJ(){},
dSK:function dSK(){}},C
A=c[0]
D=c[2]
B=a.updateHolder(c[176],B)
C=c[978]
B.SP.prototype={
P(){return"TipoLinhaArtigoVacatio."+this.b}}
B.aDD.prototype={}
var z=a.updateTypes([])
B.dU6.prototype={
$1(d){return A.n(d.dC(1))+"\n"+A.n(d.dC(2))},
$S:14}
B.dU7.prototype={
$1(d){return A.n(d.dC(1))+"\n"+A.n(d.dC(2))},
$S:14}
B.dU8.prototype={
$1(d){return A.n(d.dC(1))+"\n"+A.n(d.dC(2))},
$S:14}
B.dSJ.prototype={
$1(d){return!B.evd(d)},
$S:1}
B.dSK.prototype={
$1(d){return A.n(d.b[1])+". "},
$S:14};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.SP,A.eR)
x(B.aDD,A.T)
w(A.bD,[B.dU6,B.dU7,B.dU8,B.dSJ,B.dSK])})()
var y={a:A.D("o<aDD>"),h:A.D("o<c>")};(function constants(){var x=a.makeConstList
C.jY=new A.F(1,0.13333333333333333,0.1411764705882353,0.16470588235294117,D.p)
C.adv=x([],y.a)
C.exM=new B.SP(0,"caput")
C.azl=new B.SP(1,"inciso")
C.exN=new B.SP(2,"alinea")
C.exO=new B.SP(3,"paragrafo")
C.exP=new B.SP(4,"texto")})();(function staticFields(){$.eug=null
$.euf=!1
$.eue=null})();(function lazyInitializers(){var x=a.lazyFinal
x($,"fnb","eh0",()=>A.V("\\s*[([]\\s*(?:Reda[\xe7c][\xe3a]o(?:\\s+dada)?|Inclu[\xedi]d[oa]|Acrescid[oa]|Alterad[oa]|Revogad[oa]|Vide|Vig[\xeae]ncia|Vigente|Regulamento|Vetado|Veto\\s+rejeitado|Promulga[\xe7c][\xe3a]o|Nova\\s+reda[\xe7c][\xe3a]o|Renumerad[oa]|Transformad[oa]|Restabelecid[oa]|Ressalvad[oa]|Suprimid[oa]|Produ[\xe7c][\xe3a]o\\s+de\\s+efeitos?|Execu[\xe7c][\xe3a]o\\s+suspensa)\\b[^)\\]]*[)\\]]",!1,!1,!1,!1))
x($,"fop","eF5",()=>A.V("[([]\\s*(?:Vetad[oa]|Revogad[oa]|Suprimid[oa])[^)\\]]*[)\\]]",!1,!1,!1,!1))
x($,"fnq","e6M",()=>A.V("^Art(?:igo)?\\s*\\.?\\s*\\d+(?:\\.\\d+)*\\s*[\xba\xb0o]?(?:\\s*\\.?\\s*[-\u2013\u2014][A-Za-z]{1,2}\\b)?(?:\\s*[.:\u2013\u2014-]+)*\\s*(?:\xba\\s+)?",!1,!1,!1,!1))
x($,"fnj","eEp",()=>A.V("^((?:\xa7|Par\xe1grafo)\\s*\\d+\xba)\\.\\s*\xba\\s+",!1,!1,!1,!1))
x($,"fmO","egW",()=>A.V("^\xba(?:\\s+\xba)*$",!0,!1,!1,!1))
x($,"fmb","eDC",()=>A.V("^(?:Art(?:igo)?\\s*\\.|\xa7|Par\xe1grafo\\b|[IVXLCDM]+\\s*[-\u2013\u2014.)]|[a-z]\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)|\\d+\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)|LIVRO\\b|PARTE\\b|T\xcdTULO\\b|CAP\xcdTULO\\b|SE\xc7\xc3O\\b|SUBSE\xc7\xc3O\\b)",!1,!1,!1,!1))
x($,"fnc","eEj",()=>A.V("^[([]\\s*(?:Reda[\xe7c][\xe3a]o|Inclu[\xedi]d[oa]|Acrescid[oa]|Alterad[oa]|Vide|Vig[\xeae]ncia|Vigente|Regulamento|Revogad[oa]|Vetado|Promulga[\xe7c][\xe3a]o|Produ[\xe7c][\xe3a]o\\s+de\\s+efeitos?)\\b",!1,!1,!1,!1))})()};
(a=>{a["Gnco/b3B9nnZjUHkdyoNIdBru/Y="]=a.current})($__dart_deferred_initializers__);