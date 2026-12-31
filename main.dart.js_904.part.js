((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,E,B={
f7G(d){var x,w,v,u,t,s,r,q,p=" ",o={},n=A.V("\\s+",!0,!1,!1,!1),m=C.b.cF(C.b.p(A.a4(d,n,p)),A.V("^Art\\.?\\s*\\d+[\xbao\xb0.]?\\s*[-\u2013.]?\\s*",!1,!1,!1,!1),""),l=m.toLowerCase()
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
r=" pela "+C.b.p(n)}return A.a(["O texto oficial marca o artigo como revogado"+r+", sem regra vigente neste artigo"],y.x)}if(C.b.k(l,"vetado"))return D.c7n
return D.cjM}n=new B.e07(o)
q=n.$1(25)
return J.al(q)!==0?q:n.$1(15)},
euG(d){var x=A.V("[A-Za-z\xc0-\xd6\xd8-\xf6\xf8-\xff][A-Za-z\xc0-\xd6\xd8-\xf6\xf8-\xff-]{3,}",!0,!1,!1,!1).hg(0,d)
x=A.eN(x,new B.dTW(),A.M(x).i("N.E"),y.w)
x=A.I(x,A.M(x).i("N.E"))
return x},
fei(d){var x,w,v,u,t,s=A.ar(y.w),r=A.a([],y.x)
for(x=B.euG(d),w=x.length,v=0;v<x.length;x.length===w||(0,A.L)(x),++v){u=x[v]
t=u.toLowerCase()
if(D.auj.k(0,t)||u.length<5)continue
if(!s.E(0,t))continue
r.push(u)}C.c.bi(r,new B.e5U())
if(r.length>=3)return r
s.v(0,new A.ab(r,new B.e5V(),y.e))
for(x=B.euG(d),w=x.length,v=0;v<x.length;x.length===w||(0,A.L)(x),++v){u=x[v]
t=u.toLowerCase()
if(D.auj.k(0,t)||u.length<4)continue
if(!s.E(0,t))continue
r.push(u)}C.c.bi(r,new B.e5W())
return r},
f2z(d){var x=new A.ab(A.a(d.toUpperCase().split(""),y.x),new B.dUn(),y.e).hz(0),w=A.V("[^A-Z]",!0,!1,!1,!1)
return A.a4(x,w,"")},
ecD(d,e){var x=A.I(d,y.w)
C.c.lN(x,e)
if(x.length>1&&C.c.a5(x,"|")===C.c.a5(d,"|"))x.push(C.c.iG(x,0))
return x},
exH(d,e,f,g,h,i){var x,w,v,u,t=d+"|"+e+"|"+f+"|"+i+"|"+g+"|"+h.length+"|"+C.b.gG(h)
if($.V8.W(0,t)){x=$.V8.H(0,t)
$.V8.n(0,t,x)
return x}w=B.f1l(d,e,f,g,h,i)
$.V8.n(0,t,w)
for(v=A.M($.V8).i("bn<1>");$.V8.a>6;){u=new A.bn($.V8,v).gT(0)
if(!u.t())A.ay(A.d7())
$.V8.H(0,u.gC(0))}return w},
f1l(c3,c4,c5,c6,c7,c8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=null,c0="count",c1=B.f7G(c7),c2=B.fei(c7+" "+C.c.a5(c1," "))
if(c1.length===0||c2.length<2)return b9
x=y.C
w=A.bQ(c2,0,A.cu(60,c0,x),A.a5(c2).c).by(0)
v=c7.toLowerCase()
u=y.x
t=A.a([],u)
for(s=c1.length,r=0;r<c1.length;c1.length===s||(0,A.L)(c1),++r)t.push(c1[r].toLowerCase())
q=C.c.a5(t," ")
s=A.a([],u)
for(p=w.length,r=0;r<w.length;w.length===p||(0,A.L)(w),++r)s.push(w[r].toLowerCase())
p=A.V("^\\d+",!0,!1,!1,!1).bq(c5)
p=p==null?b9:p.b[0]
o=A.be(p==null?"":p,b9)
if(o==null)o=0
n=new A.xs()
n.t2(C.b.gG(c3))
m=A.a([],y.B)
l=C.b.p(c6)
if(!(l.length!==0))l=o>0?"Art. "+c5:c8
k=C.b.R(l.toLowerCase(),"s\xfamula")
for(p="Complete o "+l+": ",j="O texto do "+l+" de "+c4+" diz: ",i=y.w,h=y.b,g=y.t,f=0,e=0;e<c1.length;++e){if(f>=2)break
d=c1[e]
a0=t[e]
a3=0
for(;;){if(!(a3<w.length)){a1=b9
a2=""
break}a4=s[a3]
if(A.df(a0,a4,0)){a1=w[a3]
a2=s[a3]
break}++a3}if(a1==null)continue
a4=A.a([],u)
for(a3=0;a3<w.length;++a3){a5=s[a3]
if(a5!==a2)a5=!A.df(a0,a5,0)
else a5=!1
if(a5)a4.push(w[a3])}for(r=0;r<16;++r){a6=D.a6Y[r]
if(!A.df(v,a6.toLowerCase(),0))a5=!A.df(q,a6.toLowerCase(),0)
else a5=!1
if(a5)a4.push(a6)}a5=new A.id(a4,0,3,g)
a5.lQ(a4,0,3,i)
a7=a5.by(0)
if(a7.length<3)continue
a4=A.V(A.Aj(a1),!1,!1,!1,!1)
a8=A.h2(d,a4,"______",0)
a4=A.a([a1],u)
C.c.v(a4,a7)
m.push(new E.uM(A.a7(["tipo","completar","parte","Lei Seca, preencher lacuna","enunciado",p+a8,"explicacao",j+d,"opcoes",B.ecD(a4,n),"resposta",a1],i,h)));++f}a9=A.a([],y.j)
for(a3=0;a3<w.length;++a3){if(a9.length>=4)break
b0=w[a3]
for(e=0;e<c1.length;++e){p={}
d=c1[e]
j=t[e]
g=s[a3]
if(!A.df(j,g,0))continue
j=A.V(A.Aj(b0),!1,!1,!1,!1)
b1=p.a=A.h2(d,j,"______",0)
if(b1.length>110)p.a=C.b.Z(b1,0,107)+"..."
if(C.c.aO(a9,new B.dTG(p)))break
a9.push(new A.W(b0,p.a))
break}}if(a9.length>=3){t=A.a([],u)
for(s=a9.length,r=0;r<a9.length;a9.length===s||(0,A.L)(a9),++r)t.push(a9[r].a)
s=A.a([],u)
for(p=a9.length,r=0;r<a9.length;a9.length===p||(0,A.L)(a9),++r)s.push(a9[r].b)
m.push(new E.uM(A.a7(["tipo","ligar","parte","Lei Seca, liga\xe7\xe3o de termos","enunciado","Ligue cada termo ao trecho do "+l+" onde ele aparece. Toque no termo e depois no trecho.","explicacao","Cada termo foi tirado do texto do "+l+" de "+c4+", no trecho ligado a ele.","itens",t,"respostas",s],i,h)))}b2=A.bQ(w,0,A.cu(2,c0,x),A.a5(w).c).by(0)
t=y.u
t=A.kb(new A.X(D.a6Y,new B.dTH(v,q),t),2,t.i("N.E"))
b3=A.I(t,A.M(t).i("N.E"))
if(b2.length!==0&&b3.length===2){t=A.I(b2,i)
C.c.v(t,b3)
b4=B.ecD(t,n)
t=k?D.cpf:D.cNp
s=A.a([],u)
for(p=b4.length,r=0;r<b4.length;b4.length===p||(0,A.L)(b4),++r){if(C.c.k(b2,b4[r]))j=k?"Est\xe1 na s\xfamula":"Est\xe1 no artigo"
else j=k?"N\xe3o est\xe1 na s\xfamula":"N\xe3o est\xe1 no artigo"
s.push(j)}m.push(new E.uM(A.a7(["tipo","classificar","parte","Lei Seca, termos do artigo","enunciado","Classifique cada termo pelo texto do "+l+".","explicacao","Termo presente aparece no texto do "+l+" de "+c4+". Termo ausente nao aparece neste artigo.","categorias",t,"itens",b4,"respostas",s],i,h)))}if(c1.length>=2){t=A.a([],u)
for(s=A.bQ(c1,0,A.cu(4,c0,x),A.a5(c1).c),p=s.$ti,s=new A.b8(s,s.gD(0),p.i("b8<at.E>")),p=p.i("at.E");s.t();){j=s.d
if(j==null)j=p.a(j)
t.push(j.length>110?C.b.Z(j,0,107)+"...":j)}m.push(new E.uM(A.a7(["tipo","organizar","parte","Lei Seca, ordem do artigo","enunciado","Organize os trechos na ordem em que aparecem no "+l+".","explicacao","A ordem e a do texto oficial do "+l+" de "+c4+", do comeco para o fim.","itens",t,"ordem",t],i,h)))}if(o>0){x=A.dS([o],x)
if(o>1)x.E(0,o-1)
x.E(0,o+1)
x.E(0,o+2)
b5=A.I(x,x.$ti.c)
C.c.er(b5)
x=k?"Lei Seca, qual s\xfamula":"Lei Seca, qual artigo"
t=k?"s\xfamula":"artigo"
s=C.c.gM(c1).length>140?C.b.Z(C.c.gM(c1),0,137)+"...":C.c.gM(c1)
p=A.a([],u)
for(j=b5.length,r=0;r<b5.length;b5.length===j||(0,A.L)(b5),++r){g=""+b5[r]
if(k){a4=A.V("\\d+.*$",!0,!1,!1,!1)
g=A.h2(l,a4,g,0)}else g="Art. "+g
p.push(g)}p=B.ecD(p,n)
j=""+o
j=k?C.b.cF(l,A.V("\\d+.*$",!0,!1,!1,!1),j):"Art. "+j
m.push(new E.uM(A.a7(["tipo","qual_artigo","parte",x,"enunciado","Qual "+t+" de "+c4+' traz este trecho? "'+s+'"',"explicacao","O trecho e do "+l+" de "+c4+".","opcoes",p,"resposta",j],i,h)))}b6=A.a([],u)
for(x=w.length,r=0;r<w.length;w.length===x||(0,A.L)(w),++r){b7=B.f2z(w[r])
t=b7.length
if(t<4||t>13)continue
if(C.c.k(b6,b7))continue
b6.push(b7)
if(b6.length>=5)break}if(b6.length>=3){b8=C.c.c4(b6,0,new B.dTI())
x=A.a([],u)
for(u=b6.length,r=0;r<b6.length;b6.length===u||(0,A.L)(b6),++r)x.push(C.b.aY6(b6[r],b8,"X"))
m.push(new E.uM(A.a7(["tipo","caca_palavra","parte","Lei Seca, ca\xe7a-palavra","enunciado","Encontre os termos ligados ao "+l+".","explicacao","Os termos do caca palavra sairam do texto do "+l+" de "+c4+".","grade",x,"palavras",b6],i,h)))}if(m.length<3)return b9
x=A.V("\\s+",!0,!1,!1,!1)
return new E.kN(o,c8,c4+", "+l,C.b.p(A.a4(c7,x," ")),F.nZ,F.zi,new E.PZ(c3,l+", Lei Seca interativa",c4,m),c4,l)},
e07:function e07(d){this.a=d},
e08:function e08(){},
dTW:function dTW(){},
e5U:function e5U(){},
e5V:function e5V(){},
e5W:function e5W(){},
dUn:function dUn(){},
dTG:function dTG(d){this.a=d},
dTH:function dTH(d,e){this.a=d
this.b=e},
dTI:function dTI(){}},D
J=c[1]
A=c[0]
C=c[2]
F=c[983]
E=c[167]
B=a.updateHolder(c[157],B)
D=c[1124]
var z=a.updateTypes([])
B.e07.prototype={
$1(d){var x,w,v,u,t=A.a([],y.x),s=this.a.a,r=A.V("\\s+",!0,!1,!1,!1)
s=A.hb(C.b.p(A.a4(s,r," ")),A.V("([.;])\\s+",!0,!1,!1,!1),new B.e08(),null).split("\n")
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
$S:1565}
B.e08.prototype={
$1(d){return A.n(d.dC(1))+"\n"},
$S:14}
B.dTW.prototype={
$1(d){var x=d.b[0]
x.toString
return x},
$S:390}
B.e5U.prototype={
$2(d,e){return C.m.ad(e.length,d.length)},
$S:60}
B.e5V.prototype={
$1(d){return d.toLowerCase()},
$S:6}
B.e5W.prototype={
$2(d,e){return C.m.ad(e.length,d.length)},
$S:60}
B.dUn.prototype={
$1(d){var x=D.d91.h(0,d.toLowerCase())
return x==null?d:x},
$S:6}
B.dTG.prototype={
$1(d){return d.b===this.a.a},
$S:239}
B.dTH.prototype={
$1(d){return!C.b.k(this.a,d.toLowerCase())&&!C.b.k(this.b,d.toLowerCase())},
$S:1}
B.dTI.prototype={
$2(d,e){return Math.max(d,e.length)},
$S:240};(function inheritance(){var x=a.inheritMany
x(A.bD,[B.e07,B.e08,B.dTW,B.e5V,B.dUn,B.dTG,B.dTH])
x(A.cn,[B.e5U,B.e5W,B.dTI])})()
var y={B:A.D("o<uM>"),j:A.D("o<+(c,c)>"),x:A.D("o<c>"),e:A.D("ab<c,c>"),w:A.D("c"),t:A.D("id<c>"),u:A.D("X<c>"),b:A.D("@"),C:A.D("p")};(function constants(){var x=a.makeConstList
D.c7n=x(["O texto oficial marca o artigo como vetado, sem regra vigente neste artigo"],y.x)
D.a6Y=x(["prescri\xe7\xe3o","compet\xeancia","jurisdi\xe7\xe3o","recurso","senten\xe7a","cita\xe7\xe3o","intima\xe7\xe3o","prova","audi\xeancia","prazo","nulidade","execu\xe7\xe3o","penhora","custas","honor\xe1rios","liminar"],y.x)
D.cjM=x(["O texto oficial marca a vig\xeancia encerrada neste artigo, sem regra vigente neste artigo"],y.x)
D.cpf=x(["Est\xe1 na s\xfamula","N\xe3o est\xe1 na s\xfamula"],y.x)
D.cNp=x(["Est\xe1 no artigo","N\xe3o est\xe1 no artigo"],y.x)
D.d91=new A.a6(C.ani,["A","A","A","A","A","E","E","E","E","I","I","I","I","O","O","O","O","O","U","U","U","U","C","N"],A.D("a6<c,c>"))
D.dg2={para:0,pela:1,pelo:2,pelas:3,pelos:4,como:5,quando:6,onde:7,sobre:8,entre:9,"ap\xf3s":10,antes:11,depois:12,desde:13,contra:14,sem:15,com:16,que:17,"n\xe3o":18,"ser\xe1":19,"ser\xe3o":20,"dever\xe1":21,"poder\xe1":22,pode:23,deve:24,art:25,artigo:26,"par\xe1grafo":27,inciso:28,"al\xednea":29,lei:30,forma:31,caso:32,casos:33,termos:34,disposto:35,seguinte:36,seguintes:37,respectivo:38,respectiva:39}
D.auj=new A.c1(D.dg2,40,A.D("c1<c>"))})();(function staticFields(){$.V8=A.J(y.w,A.D("kN?"))})()};
(a=>{a["d4t8quZcCU1DRmmBbXwNF09RDv8="]=a.current})($__dart_deferred_initializers__);