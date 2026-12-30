((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,E,B={
f6E(d){var x,w,v,u,t,s,r,q,p=" ",o={},n=A.V("\\s+",!0,!1,!1,!1),m=C.b.cF(C.b.p(A.a4(d,n,p)),A.V("^Art\\.?\\s*\\d+[\xbao\xb0.]?\\s*[-\u2013.]?\\s*",!1,!1,!1,!1),""),l=m.toLowerCase()
o.a=m
x=A.V("\\([^)]*(reda\xe7\xe3o|inclu\xedd|vig\xeancia|acrescentad|alterad|renumerad|produ\xe7\xe3o de efeito|vide)[^)]*\\)",!1,!1,!1,!1)
for(n=m,w=0;w<3;++w,n=v){v=A.a4(n,x,p)
n=o.a
if(v===n)break
o.a=v}u=A.V("\\(?\\s*(revogad\\w*|vetado)\\b[^)]*\\)?",!1,!1,!1,!1)
n=A.a4(n,u,p)
u=A.V("\xa7\\s*\\d+[\xbao\xb0]?|par\xe1grafo \xfanico|\\b[IVX]+\\s*[\u2013-]|\\b[a-z]\\)|\\b\\d{2,}\\b",!1,!1,!1,!1)
n=A.a4(n,u,p)
u=A.V("[^A-Za-z\xc0-\xd6\xd8-\xf6\xf8-\xff ]",!0,!1,!1,!1)
n=A.a4(n,u,p)
u=A.V("\\s+",!0,!1,!1,!1)
t=C.b.p(A.a4(n,u,p))
n=C.b.k(l,"revogad")
if((n||C.b.k(l,"vetado")||C.b.k(l,"vig\xeancia encerrada"))&&t.length<25){if(n){s=A.V("revogad\\w*\\s+pela\\s+([^)]+)",!1,!1,!1,!1).bq(m)
if(s==null)r=""
else{n=s.b[1]
n.toString
r=" pela "+C.b.p(n)}return A.a(["O texto oficial marca o artigo como revogado"+r+", sem regra vigente neste artigo"],y.x)}if(C.b.k(l,"vetado"))return D.c7f
return D.cjH}n=new B.e_d(o)
q=n.$1(25)
return J.am(q)!==0?q:n.$1(15)},
etL(d){var x=A.V("[A-Za-z\xc0-\xd6\xd8-\xf6\xf8-\xff][A-Za-z\xc0-\xd6\xd8-\xf6\xf8-\xff-]{3,}",!0,!1,!1,!1).hf(0,d)
x=A.eO(x,new B.dT3(),A.N(x).i("M.E"),y.w)
x=A.I(x,A.N(x).i("M.E"))
return x},
fdg(d){var x,w,v,u,t,s=A.ar(y.w),r=A.a([],y.x)
for(x=B.etL(d),w=x.length,v=0;v<x.length;x.length===w||(0,A.K)(x),++v){u=x[v]
t=u.toLowerCase()
if(D.au7.k(0,t)||u.length<5)continue
if(!s.E(0,t))continue
r.push(u)}C.c.bg(r,new B.e53())
if(r.length>=3)return r
s.v(0,new A.ab(r,new B.e54(),y.e))
for(x=B.etL(d),w=x.length,v=0;v<x.length;x.length===w||(0,A.K)(x),++v){u=x[v]
t=u.toLowerCase()
if(D.au7.k(0,t)||u.length<4)continue
if(!s.E(0,t))continue
r.push(u)}C.c.bg(r,new B.e55())
return r},
f1y(d){var x=new A.ab(A.a(d.toUpperCase().split(""),y.x),new B.dTv(),y.e).hz(0),w=A.V("[^A-Z]",!0,!1,!1,!1)
return A.a4(x,w,"")},
ebM(d,e){var x=A.I(d,y.w)
C.c.lM(x,e)
if(x.length>1&&C.c.a5(x,"|")===C.c.a5(d,"|"))x.push(C.c.iE(x,0))
return x},
ewI(b9,c0,c1,c2,c3,c4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=null,b7=B.f6E(c3),b8=B.fdg(c3+" "+C.c.a5(b7," "))
if(b7.length===0||b8.length<2)return b6
x=A.V("^\\d+",!0,!1,!1,!1).bq(c1)
x=x==null?b6:x.b[0]
w=A.ba(x==null?"":x,b6)
if(w==null)w=0
v=new A.xn()
v.t4(C.b.gG(b9))
u=A.a([],y.B)
t=C.b.p(c2)
if(!(t.length!==0))t=w>0?"Art. "+c1:c4
s=C.b.R(t.toLowerCase(),"s\xfamula")
for(x=b7.length,r="Complete o "+t+": ",q="O texto do "+t+" de "+c0+" diz: ",p=y.x,o=y.w,n=y.b,m=y.t,l=A.a3(b8),k=l.i("X<1>"),j=k.i("M.E"),i=0,h=0;h<b7.length;b7.length===x||(0,A.K)(b7),++h){g=b7[h]
if(i>=2)break
f=A.I(new A.X(b8,new B.e0Q(g),k),j)
if(f.length===0)continue
e=C.c.gN(f)
d=A.a([],p)
for(a0=b8.length,a1=0;a1<b8.length;b8.length===a0||(0,A.K)(b8),++a1){a2=b8[a1]
if(a2.toLowerCase()!==e.toLowerCase())a3=!A.dg(g.toLowerCase(),a2.toLowerCase(),0)
else a3=!1
if(a3)d.push(a2)}for(a1=0;a1<16;++a1){a2=D.a6T[a1]
if(!A.dg(c3.toLowerCase(),a2.toLowerCase(),0)){a0=C.c.a5(b7," ")
a0=!A.dg(a0.toLowerCase(),a2.toLowerCase(),0)}else a0=!1
if(a0)d.push(a2)}a0=new A.ic(d,0,3,m)
a0.lP(d,0,3,o)
a4=a0.bx(0)
if(a4.length<3)continue
d=A.V(A.Aj(e),!1,!1,!1,!1)
a5=A.h0(g,d,"______",0)
d=A.a([e],p)
C.c.v(d,a4)
u.push(new E.uH(A.a7(["tipo","completar","parte","Lei Seca, preencher lacuna","enunciado",r+a5,"explicacao",q+g,"opcoes",B.ebM(d,v),"resposta",e],o,n)));++i}a6=A.a([],y.j)
for(x=b8.length,h=0;h<b8.length;b8.length===x||(0,A.K)(b8),++h){a7=b8[h]
if(a6.length>=4)break
for(r=b7.length,a1=0;a1<b7.length;b7.length===r||(0,A.K)(b7),++a1){g=b7[a1]
q={}
if(!A.dg(g.toLowerCase(),a7.toLowerCase(),0))continue
r=A.V(A.Aj(a7),!1,!1,!1,!1)
a8=q.a=A.h0(g,r,"______",0)
if(a8.length>110)q.a=C.b.Z(a8,0,107)+"..."
if(C.c.aO(a6,new B.e0R(q)))break
a6.push(new A.W(a7,q.a))
break}}if(a6.length>=3){x=A.a([],p)
for(r=a6.length,h=0;h<a6.length;a6.length===r||(0,A.K)(a6),++h)x.push(a6[h].a)
r=A.a([],p)
for(q=a6.length,h=0;h<a6.length;a6.length===q||(0,A.K)(a6),++h)r.push(a6[h].b)
u.push(new E.uH(A.a7(["tipo","ligar","parte","Lei Seca, liga\xe7\xe3o de termos","enunciado","Ligue cada termo ao trecho do "+t+" onde ele aparece. Toque no termo e depois no trecho.","explicacao","Cada termo foi tirado do texto do "+t+" de "+c0+", no trecho ligado a ele.","itens",x,"respostas",r],o,n)))}x=y.C
a9=A.bV(b8,0,A.cv(2,"count",x),l.c).bx(0)
l=y.u
l=A.kb(new A.X(D.a6T,new B.e0S(c3,b7),l),2,l.i("M.E"))
b0=A.I(l,A.N(l).i("M.E"))
if(a9.length!==0&&b0.length===2){r=A.I(a9,o)
C.c.v(r,b0)
b1=B.ebM(r,v)
r=s?D.cp9:D.cNj
q=A.a([],p)
for(m=b1.length,h=0;h<b1.length;b1.length===m||(0,A.K)(b1),++h){if(C.c.k(a9,b1[h]))l=s?"Est\xe1 na s\xfamula":"Est\xe1 no artigo"
else l=s?"N\xe3o est\xe1 na s\xfamula":"N\xe3o est\xe1 no artigo"
q.push(l)}u.push(new E.uH(A.a7(["tipo","classificar","parte","Lei Seca, termos do artigo","enunciado","Classifique cada termo pelo texto do "+t+".","explicacao","Termo presente aparece no texto do "+t+" de "+c0+". Termo ausente nao aparece neste artigo.","categorias",r,"itens",b1,"respostas",q],o,n)))}if(b7.length>=2){r=A.a([],p)
for(q=A.bV(b7,0,A.cv(4,"count",x),A.a3(b7).c),m=q.$ti,q=new A.b9(q,q.gD(0),m.i("b9<at.E>")),m=m.i("at.E");q.t();){l=q.d
if(l==null)l=m.a(l)
r.push(l.length>110?C.b.Z(l,0,107)+"...":l)}u.push(new E.uH(A.a7(["tipo","organizar","parte","Lei Seca, ordem do artigo","enunciado","Organize os trechos na ordem em que aparecem no "+t+".","explicacao","A ordem e a do texto oficial do "+t+" de "+c0+", do comeco para o fim.","itens",r,"ordem",r],o,n)))}if(w>0){x=A.dX([w],x)
if(w>1)x.E(0,w-1)
x.E(0,w+1)
x.E(0,w+2)
b2=A.I(x,x.$ti.c)
C.c.em(b2)
x=s?"Lei Seca, qual s\xfamula":"Lei Seca, qual artigo"
r=s?"s\xfamula":"artigo"
q=C.c.gN(b7).length>140?C.b.Z(C.c.gN(b7),0,137)+"...":C.c.gN(b7)
m=A.a([],p)
for(l=b2.length,h=0;h<b2.length;b2.length===l||(0,A.K)(b2),++h){k=""+b2[h]
if(s){j=A.V("\\d+.*$",!0,!1,!1,!1)
k=A.h0(t,j,k,0)}else k="Art. "+k
m.push(k)}m=B.ebM(m,v)
l=""+w
l=s?C.b.cF(t,A.V("\\d+.*$",!0,!1,!1,!1),l):"Art. "+l
u.push(new E.uH(A.a7(["tipo","qual_artigo","parte",x,"enunciado","Qual "+r+" de "+c0+' traz este trecho? "'+q+'"',"explicacao","O trecho e do "+t+" de "+c0+".","opcoes",m,"resposta",l],o,n)))}b3=A.a([],p)
for(x=b8.length,h=0;h<b8.length;b8.length===x||(0,A.K)(b8),++h){b4=B.f1y(b8[h])
r=b4.length
if(r<4||r>13)continue
if(C.c.k(b3,b4))continue
b3.push(b4)
if(b3.length>=5)break}if(b3.length>=3){b5=C.c.bZ(b3,0,new B.e0T())
x=A.a([],p)
for(r=b3.length,h=0;h<b3.length;b3.length===r||(0,A.K)(b3),++h)x.push(C.b.aXT(b3[h],b5,"X"))
u.push(new E.uH(A.a7(["tipo","caca_palavra","parte","Lei Seca, ca\xe7a-palavra","enunciado","Encontre os termos ligados ao "+t+".","explicacao","Os termos do caca palavra sairam do texto do "+t+" de "+c0+".","grade",x,"palavras",b3],o,n)))}if(u.length<3)return b6
x=A.V("\\s+",!0,!1,!1,!1)
return new E.l3(w,c4,c0+", "+t,C.b.p(A.a4(c3,x," ")),F.nY,F.zi,new E.PZ(b9,t+", Lei Seca interativa",c0,u),c0,t)},
e_d:function e_d(d){this.a=d},
e_e:function e_e(){},
dT3:function dT3(){},
e53:function e53(){},
e54:function e54(){},
e55:function e55(){},
dTv:function dTv(){},
e0Q:function e0Q(d){this.a=d},
e0R:function e0R(d){this.a=d},
e0S:function e0S(d,e){this.a=d
this.b=e},
e0T:function e0T(){}},D
J=c[1]
A=c[0]
C=c[2]
F=c[994]
E=c[167]
B=a.updateHolder(c[157],B)
D=c[1135]
var z=a.updateTypes([])
B.e_d.prototype={
$1(d){var x,w,v,u,t=A.a([],y.x),s=this.a.a,r=A.V("\\s+",!0,!1,!1,!1)
s=A.ha(C.b.p(A.a4(s,r," ")),A.V("([.;])\\s+",!0,!1,!1,!1),new B.e_e(),null).split("\n")
r=s.length
x=0
for(;x<r;++x){w=C.b.p(s[x])
v=A.V("^[.; ]+|[.; ]+$",!0,!1,!1,!1)
u=A.a4(w,v,"")
w=A.V("\\([^)]*(reda\xe7\xe3o|inclu\xedd|revogad|vig\xeancia|acrescentad|alterad|renumerad|vetado|vide)[^)]*\\)",!1,!1,!1,!1)
w=A.a4(u,w," ")
v=A.V("\\s+",!0,!1,!1,!1)
u=C.b.p(A.a4(w,v," "))
if(u.length>=d)t.push(u)}return t},
$S:1551}
B.e_e.prototype={
$1(d){return A.n(d.dB(1))+"\n"},
$S:14}
B.dT3.prototype={
$1(d){var x=d.b[0]
x.toString
return x},
$S:391}
B.e53.prototype={
$2(d,e){return C.m.ac(e.length,d.length)},
$S:58}
B.e54.prototype={
$1(d){return d.toLowerCase()},
$S:6}
B.e55.prototype={
$2(d,e){return C.m.ac(e.length,d.length)},
$S:58}
B.dTv.prototype={
$1(d){var x=D.d8U.h(0,d.toLowerCase())
return x==null?d:x},
$S:6}
B.e0Q.prototype={
$1(d){return C.b.k(this.a.toLowerCase(),d.toLowerCase())},
$S:1}
B.e0R.prototype={
$1(d){return d.b===this.a.a},
$S:218}
B.e0S.prototype={
$1(d){return!C.b.k(this.a.toLowerCase(),d.toLowerCase())&&!C.b.k(C.c.a5(this.b," ").toLowerCase(),d.toLowerCase())},
$S:1}
B.e0T.prototype={
$2(d,e){return Math.max(d,e.length)},
$S:264};(function inheritance(){var x=a.inheritMany
x(A.bA,[B.e_d,B.e_e,B.dT3,B.e54,B.dTv,B.e0Q,B.e0R,B.e0S])
x(A.cj,[B.e53,B.e55,B.e0T])})()
var y={B:A.D("o<uH>"),j:A.D("o<+(c,c)>"),x:A.D("o<c>"),e:A.D("ab<c,c>"),w:A.D("c"),t:A.D("ic<c>"),u:A.D("X<c>"),b:A.D("@"),C:A.D("p")};(function constants(){var x=a.makeConstList
D.c7f=x(["O texto oficial marca o artigo como vetado, sem regra vigente neste artigo"],y.x)
D.a6T=x(["prescri\xe7\xe3o","compet\xeancia","jurisdi\xe7\xe3o","recurso","senten\xe7a","cita\xe7\xe3o","intima\xe7\xe3o","prova","audi\xeancia","prazo","nulidade","execu\xe7\xe3o","penhora","custas","honor\xe1rios","liminar"],y.x)
D.cjH=x(["O texto oficial marca a vig\xeancia encerrada neste artigo, sem regra vigente neste artigo"],y.x)
D.cp9=x(["Est\xe1 na s\xfamula","N\xe3o est\xe1 na s\xfamula"],y.x)
D.cNj=x(["Est\xe1 no artigo","N\xe3o est\xe1 no artigo"],y.x)
D.d8U=new A.a5(C.ane,["A","A","A","A","A","E","E","E","E","I","I","I","I","O","O","O","O","O","U","U","U","U","C","N"],A.D("a5<c,c>"))
D.dfV={para:0,pela:1,pelo:2,pelas:3,pelos:4,como:5,quando:6,onde:7,sobre:8,entre:9,"ap\xf3s":10,antes:11,depois:12,desde:13,contra:14,sem:15,com:16,que:17,"n\xe3o":18,"ser\xe1":19,"ser\xe3o":20,"dever\xe1":21,"poder\xe1":22,pode:23,deve:24,art:25,artigo:26,"par\xe1grafo":27,inciso:28,"al\xednea":29,lei:30,forma:31,caso:32,casos:33,termos:34,disposto:35,seguinte:36,seguintes:37,respectivo:38,respectiva:39}
D.au7=new A.c0(D.dfV,40,A.D("c0<c>"))})()};
(a=>{a["oG11EcSvUi2YUwWZPsjh0NbEi9E="]=a.current})($__dart_deferred_initializers__);