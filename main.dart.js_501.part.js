((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
esd(d){var x=$.ees()
return D.b.p(D.b.cD(D.b.cD(A.a5(d,x,""),$.e4j(),""),A.V("^[.:\u2013\u2014-]+",!0,!1,!1,!1),"")).length!==0},
eZJ(d){return A.h6(A.h6(A.h6(d,A.V("([;:])\\s+(\xa7\\s*\\d|Par\xe1grafo\\s+\xfanico)",!1,!1,!1,!1),new B.dRX(),null),A.V("([;:.])\\s+([IVXLCDM]{1,6}\\s+[-\u2013\u2014]\\s+)",!0,!1,!1,!1),new B.dRY(),null),A.V("([;:])\\s+([a-z]\\s*\\)\\s+)",!0,!1,!1,!1),new B.dRZ(),null)},
eW4(d){var x=A.V("^[IVXLCDM]+\\s*[-\u2013\u2014.]\\s*",!1,!1,!1,!1)
if(x.b.test(d))return C.az2
x=A.V("^[a-z]\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)",!1,!1,!1,!1)
if(x.b.test(d))return C.evM
x=A.V("^(\xa7\\s*\\d+[\xba\xb0]?|Par\xe1grafo\\s+\xfanico)",!1,!1,!1,!1)
if(x.b.test(d))return C.evN
return C.evO},
Vt(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="^[.:\u2013\u2014-]+"
if(D.b.p(d).length===0)return C.adl
x=B.eZJ(A.a5(d,"\r",""))
w=A.a([],y.h)
for(v=x.split("\n"),u=v.length,t=0;t<u;++t){s=D.b.p(v[t])
if(s.length===0)continue
r=$.een()
if(r.b.test(s))continue
r=!0
if(w.length!==0){q=$.eAs()
if(!q.b.test(s)){r=$.eB9()
r=r.b.test(s)}}if(r)w.push(s)
else{p=D.c.gam(w)
r=w.length
q=A.V("[a-zA-Z\xc0-\xff][-\u2013]$",!0,!1,!1,!1)
if(q.b.test(p)){q=A.V("[-\u2013]$",!0,!1,!1,!1)
q=A.h7(p,q,"",0)+s}else q=p+" "+s
w[r-1]=q}}o=w.length!==0&&D.c.cG(w,new B.e_l())
n=A.a([],y.a)
for(v=!e,u=!o,m=0;m<w.length;++m){s=w[m]
r=$.eBV()
l=r.b.test(s)
if(!l&&v){r=$.ees()
k=D.b.p(A.a5(s,r,""))
if(k.length===0){r=A.a5(s,r,"")
q=$.e4j()
r=A.h7(r,q,"",0)
q=A.V(j,!0,!1,!1,!1)
r=D.b.p(A.h7(r,q,"",0)).length===0}else r=!0
if(r)s=k
if(s.length===0)continue}if(m===0&&u){r=$.e4j()
r=A.h7(s,r,"",0)
q=A.V(j,!0,!1,!1,!1)
s=D.b.p(A.h7(r,q,"",0))}r=$.eBf()
s=A.e3h(s,r,new B.e_m(),0)
r=$.een()
q=D.b.p(s)
if(r.b.test(q))continue
if(s.length===0)continue
n.push(new B.aDd(s,n.length===0?C.evL:B.eW4(s),l))}return n},
SN:function SN(d,e){this.a=d
this.b=e},
aDd:function aDd(d,e,f){this.a=d
this.b=e
this.c=f},
dRX:function dRX(){},
dRY:function dRY(){},
dRZ:function dRZ(){},
e_l:function e_l(){},
e_m:function e_m(){}},C
A=c[0]
D=c[2]
B=a.updateHolder(c[170],B)
C=c[980]
B.SN.prototype={
P(){return"TipoLinhaArtigoVacatio."+this.b}}
B.aDd.prototype={}
var z=a.updateTypes([])
B.dRX.prototype={
$1(d){return A.n(d.dB(1))+"\n"+A.n(d.dB(2))},
$S:14}
B.dRY.prototype={
$1(d){return A.n(d.dB(1))+"\n"+A.n(d.dB(2))},
$S:14}
B.dRZ.prototype={
$1(d){return A.n(d.dB(1))+"\n"+A.n(d.dB(2))},
$S:14}
B.e_l.prototype={
$1(d){return!B.esd(d)},
$S:1}
B.e_m.prototype={
$1(d){return A.n(d.b[1])+". "},
$S:14};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.SN,A.eR)
x(B.aDd,A.T)
w(A.bA,[B.dRX,B.dRY,B.dRZ,B.e_l,B.e_m])})()
var y={a:A.G("o<aDd>"),h:A.G("o<c>")};(function constants(){var x=a.makeConstList
C.k_=new A.E(1,0.13333333333333333,0.1411764705882353,0.16470588235294117,D.p)
C.EG=new A.ai(62610,"MaterialIcons",!1)
C.adl=x([],y.a)
C.evL=new B.SN(0,"caput")
C.az2=new B.SN(1,"inciso")
C.evM=new B.SN(2,"alinea")
C.evN=new B.SN(3,"paragrafo")
C.evO=new B.SN(4,"texto")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"fjF","ees",()=>A.V("\\s*[([]\\s*(?:Reda[\xe7c][\xe3a]o(?:\\s+dada)?|Inclu[\xedi]d[oa]|Acrescid[oa]|Alterad[oa]|Revogad[oa]|Vide|Vig[\xeae]ncia|Vigente|Regulamento|Vetado|Veto\\s+rejeitado|Promulga[\xe7c][\xe3a]o|Nova\\s+reda[\xe7c][\xe3a]o|Renumerad[oa]|Transformad[oa]|Restabelecid[oa]|Ressalvad[oa]|Suprimid[oa]|Produ[\xe7c][\xe3a]o\\s+de\\s+efeitos?|Execu[\xe7c][\xe3a]o\\s+suspensa)\\b[^)\\]]*[)\\]]",!1,!1,!1,!1))
x($,"fkS","eBV",()=>A.V("[([]\\s*(?:Vetad[oa]|Revogad[oa]|Suprimid[oa])[^)\\]]*[)\\]]",!1,!1,!1,!1))
x($,"fjU","e4j",()=>A.V("^Art(?:igo)?\\s*\\.?\\s*\\d+(?:\\.\\d+)*\\s*[\xba\xb0o]?(?:\\s*\\.?\\s*[-\u2013\u2014][A-Za-z]{1,2}\\b)?(?:\\s*[.:\u2013\u2014-]+)*\\s*(?:\xba\\s+)?",!1,!1,!1,!1))
x($,"fjN","eBf",()=>A.V("^((?:\xa7|Par\xe1grafo)\\s*\\d+\xba)\\.\\s*\xba\\s+",!1,!1,!1,!1))
x($,"fjh","een",()=>A.V("^\xba(?:\\s+\xba)*$",!0,!1,!1,!1))
x($,"fiG","eAs",()=>A.V("^(?:Art(?:igo)?\\s*\\.|\xa7|Par\xe1grafo\\b|[IVXLCDM]+\\s*[-\u2013\u2014.)]|[a-z]\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)|\\d+\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)|LIVRO\\b|PARTE\\b|T\xcdTULO\\b|CAP\xcdTULO\\b|SE\xc7\xc3O\\b|SUBSE\xc7\xc3O\\b)",!1,!1,!1,!1))
x($,"fjG","eB9",()=>A.V("^[([]\\s*(?:Reda[\xe7c][\xe3a]o|Inclu[\xedi]d[oa]|Acrescid[oa]|Alterad[oa]|Vide|Vig[\xeae]ncia|Vigente|Regulamento|Revogad[oa]|Vetado|Promulga[\xe7c][\xe3a]o|Produ[\xe7c][\xe3a]o\\s+de\\s+efeitos?)\\b",!1,!1,!1,!1))})()};
(a=>{a["zlvxP1MCm7Kcz9LhIEogiyoZ3UA="]=a.current})($__dart_deferred_initializers__);