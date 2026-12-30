((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
eui(d){var x=$.ega()
return D.b.p(D.b.cF(D.b.cF(A.a4(d,x,""),$.e5W(),""),A.V("^[.:\u2013\u2014-]+",!0,!1,!1,!1),"")).length!==0},
f0Z(d){return A.ha(A.ha(A.ha(d,A.V("([;:])\\s+(\xa7\\s*\\d|Par\xe1grafo\\s+\xfanico)",!1,!1,!1,!1),new B.dTe(),null),A.V("([;:.])\\s+([IVXLCDM]{1,6}\\s+[-\u2013\u2014]\\s+)",!0,!1,!1,!1),new B.dTf(),null),A.V("([;:])\\s+([a-z]\\s*\\)\\s+)",!0,!1,!1,!1),new B.dTg(),null)},
eYk(d){var x=A.V("^[IVXLCDM]+\\s*[-\u2013\u2014.]\\s*",!1,!1,!1,!1)
if(x.b.test(d))return C.az9
x=A.V("^[a-z]\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)",!1,!1,!1,!1)
if(x.b.test(d))return C.evZ
x=A.V("^(\xa7\\s*\\d+[\xba\xb0]?|Par\xe1grafo\\s+\xfanico)",!1,!1,!1,!1)
if(x.b.test(d))return C.ew_
return C.ew0},
Vw(d,e){var x,w=$.etj,v=!1
if(w!=null)if($.etk===e){v=$.etl===d
v=v||v}if(v)return w
x=B.f_Z(d,e)
$.etl=d
$.etk=e
return $.etj=x},
f_Z(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j="^[.:\u2013\u2014-]+"
if(D.b.p(d).length===0)return C.adp
x=B.f0Z(A.a4(d,"\r",""))
w=A.a([],y.h)
for(v=x.split("\n"),u=v.length,t=0;t<u;++t){s=D.b.p(v[t])
if(s.length===0)continue
r=$.eg5()
if(r.b.test(s))continue
r=!0
if(w.length!==0){q=$.eCC()
if(!q.b.test(s)){r=$.eDj()
r=r.b.test(s)}}if(r)w.push(s)
else{p=D.c.gam(w)
r=w.length
q=A.V("[a-zA-Z\xc0-\xff][-\u2013]$",!0,!1,!1,!1)
if(q.b.test(p)){q=A.V("[-\u2013]$",!0,!1,!1,!1)
q=A.h0(p,q,"",0)+s}else q=p+" "+s
w[r-1]=q}}o=w.length!==0&&D.c.cH(w,new B.dRU())
n=A.a([],y.a)
for(v=!e,u=!o,m=0;m<w.length;++m){s=w[m]
r=$.eE5()
l=r.b.test(s)
if(!l&&v){r=$.ega()
k=D.b.p(A.a4(s,r,""))
if(k.length===0){r=A.a4(s,r,"")
q=$.e5W()
r=A.h0(r,q,"",0)
q=A.V(j,!0,!1,!1,!1)
r=D.b.p(A.h0(r,q,"",0)).length===0}else r=!0
if(r)s=k
if(s.length===0)continue}if(m===0&&u){r=$.e5W()
r=A.h0(s,r,"",0)
q=A.V(j,!0,!1,!1,!1)
s=D.b.p(A.h0(r,q,"",0))}r=$.eDp()
s=A.e4R(s,r,new B.dRV(),0)
r=$.eg5()
q=D.b.p(s)
if(r.b.test(q))continue
if(s.length===0)continue
n.push(new B.aDD(s,n.length===0?C.evY:B.eYk(s),l))}return n},
SP:function SP(d,e){this.a=d
this.b=e},
aDD:function aDD(d,e,f){this.a=d
this.b=e
this.c=f},
dTe:function dTe(){},
dTf:function dTf(){},
dTg:function dTg(){},
dRU:function dRU(){},
dRV:function dRV(){}},C
A=c[0]
D=c[2]
B=a.updateHolder(c[176],B)
C=c[989]
B.SP.prototype={
P(){return"TipoLinhaArtigoVacatio."+this.b}}
B.aDD.prototype={}
var z=a.updateTypes([])
B.dTe.prototype={
$1(d){return A.n(d.dB(1))+"\n"+A.n(d.dB(2))},
$S:14}
B.dTf.prototype={
$1(d){return A.n(d.dB(1))+"\n"+A.n(d.dB(2))},
$S:14}
B.dTg.prototype={
$1(d){return A.n(d.dB(1))+"\n"+A.n(d.dB(2))},
$S:14}
B.dRU.prototype={
$1(d){return!B.eui(d)},
$S:1}
B.dRV.prototype={
$1(d){return A.n(d.b[1])+". "},
$S:14};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.SP,A.eR)
x(B.aDD,A.S)
w(A.bA,[B.dTe,B.dTf,B.dTg,B.dRU,B.dRV])})()
var y={a:A.D("o<aDD>"),h:A.D("o<c>")};(function constants(){var x=a.makeConstList
C.k0=new A.F(1,0.13333333333333333,0.1411764705882353,0.16470588235294117,D.p)
C.EJ=new A.ah(62610,"MaterialIcons",!1)
C.adp=x([],y.a)
C.evY=new B.SP(0,"caput")
C.az9=new B.SP(1,"inciso")
C.evZ=new B.SP(2,"alinea")
C.ew_=new B.SP(3,"paragrafo")
C.ew0=new B.SP(4,"texto")})();(function staticFields(){$.etl=null
$.etk=!1
$.etj=null})();(function lazyInitializers(){var x=a.lazyFinal
x($,"fm8","ega",()=>A.V("\\s*[([]\\s*(?:Reda[\xe7c][\xe3a]o(?:\\s+dada)?|Inclu[\xedi]d[oa]|Acrescid[oa]|Alterad[oa]|Revogad[oa]|Vide|Vig[\xeae]ncia|Vigente|Regulamento|Vetado|Veto\\s+rejeitado|Promulga[\xe7c][\xe3a]o|Nova\\s+reda[\xe7c][\xe3a]o|Renumerad[oa]|Transformad[oa]|Restabelecid[oa]|Ressalvad[oa]|Suprimid[oa]|Produ[\xe7c][\xe3a]o\\s+de\\s+efeitos?|Execu[\xe7c][\xe3a]o\\s+suspensa)\\b[^)\\]]*[)\\]]",!1,!1,!1,!1))
x($,"fnm","eE5",()=>A.V("[([]\\s*(?:Vetad[oa]|Revogad[oa]|Suprimid[oa])[^)\\]]*[)\\]]",!1,!1,!1,!1))
x($,"fmn","e5W",()=>A.V("^Art(?:igo)?\\s*\\.?\\s*\\d+(?:\\.\\d+)*\\s*[\xba\xb0o]?(?:\\s*\\.?\\s*[-\u2013\u2014][A-Za-z]{1,2}\\b)?(?:\\s*[.:\u2013\u2014-]+)*\\s*(?:\xba\\s+)?",!1,!1,!1,!1))
x($,"fmg","eDp",()=>A.V("^((?:\xa7|Par\xe1grafo)\\s*\\d+\xba)\\.\\s*\xba\\s+",!1,!1,!1,!1))
x($,"flL","eg5",()=>A.V("^\xba(?:\\s+\xba)*$",!0,!1,!1,!1))
x($,"fl8","eCC",()=>A.V("^(?:Art(?:igo)?\\s*\\.|\xa7|Par\xe1grafo\\b|[IVXLCDM]+\\s*[-\u2013\u2014.)]|[a-z]\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)|\\d+\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)|LIVRO\\b|PARTE\\b|T\xcdTULO\\b|CAP\xcdTULO\\b|SE\xc7\xc3O\\b|SUBSE\xc7\xc3O\\b)",!1,!1,!1,!1))
x($,"fm9","eDj",()=>A.V("^[([]\\s*(?:Reda[\xe7c][\xe3a]o|Inclu[\xedi]d[oa]|Acrescid[oa]|Alterad[oa]|Vide|Vig[\xeae]ncia|Vigente|Regulamento|Revogad[oa]|Vetado|Promulga[\xe7c][\xe3a]o|Produ[\xe7c][\xe3a]o\\s+de\\s+efeitos?)\\b",!1,!1,!1,!1))})()};
(a=>{a["gKt+QtArkOneJ8jorycrLVUGD/g="]=a.current})($__dart_deferred_initializers__);