((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Ap,Aq,Ar,As,At,Au,Av,A4,R,Aw,A5,Ax,Ay,Az,AA,AB,AC,AD,L,AE,AF,AG,AH,AI,A6,S,AJ,AK,AL,A7,A8,AM,A9,AN,Aa,AO,AP,AQ,AR,AS,AT,Ab,Y,Z,T,AU,AV,Ac,AW,AX,Ad,AY,U,AZ,A_,B_,B0,V,N,B1,B2,Ae,B3,G,B4,B5,Af,O,B6,B7,A0,Ag,B8,B9,C={
Vc(d){var w=d==null?null:B.b.p(J.a_(d))
return w==null?"":w},
b5u(d,e){var w,v=J.v(d,e)
if(!x.j.b(v))return K.bd
w=J.fr(v,x.f)
w=A.eQ(w,new C.dQK(),w.$ti.i("L.E"),x.P)
w=A.I(w,A.M(w).i("L.E"))
return w},
eb0(d){var w
if(!x.j.b(d))return B.t
w=J.bI(d,C.f6k(),x.N).bI(0,new C.dSE())
w=A.I(w,w.$ti.i("L.E"))
return w},
es9(d){var w,v,u,t,s=A.ar(x.N),r=A.a([],x.s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,A.J)(d),++v){u=B.b.p(d[v])
if(u.length===0)continue
t=A.V("[^a-z0-9]+",!0,!1,!1,!1)
if(!s.E(0,B.b.p(A.a5(u.toLowerCase(),t," "))))continue
r.push(u)}return r},
auB(d,e,f){var w=x.N,v=x.z
return A.a6(["titulo",d,"palavra_chave",C.Vv(A.a6(["titulo",d],w,v)),"resumo",f,"itens",C.es9(e),"nota",f,"aprofundamento",!0,"narrar",!1],w,v)},
ea5(d){var w=C.Vc(J.v(d,"titulo")),v=A.V("[^a-z0-9]+",!0,!1,!1,!1),u=B.b.p(A.a5(w.toLowerCase(),v," "))
return B.b.k(u,"nao confunda")||B.b.k(u,"pegadinha")},
esL(c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5="titulo",c6="Liga\xe7\xf5es e organiza\xe7\xe3o",c7="Veja como as partes se conectam antes de decorar cada ramo isolado.",c8=C.b5u(c9,"ramos")
if(c8.length===0)return c9
if(B.c.aN(c8,new C.dU6()))return c9
w=A.a3(c8)
v=new A.ab(c8,new C.dU7(),w.i("ab<1,c>")).bI(0,new C.dU8())
u=A.I(v,v.$ti.i("L.E"))
v=w.i("eU<1,c>")
t=v.i("W<L.E>")
s=A.I(new A.W(new A.eU(new A.W(c8,new C.dU9(),w.i("W<1>")),new C.dUa(),v),new C.dUb(),t),t.i("L.E"))
r=B.b.p(B.c.gN(C.Vc(c9.h(0,"central")).split("\n")))
q=r.length!==0?r:C.Vc(c9.h(0,c5))
w=x.t
p=A.a([],w)
v=J.R(d0)
o=v.h(d0,"infografico")
if(o!=null){t=x.s
n=A.a([],t)
for(m=C.b5u(o,"cards"),l=m.length,k=0;k<m.length;m.length===l||(0,A.J)(m),++k){j=m[k]
i=J.R(j)
h=i.h(j,"destaque")
g=h==null?c4:B.b.p(J.a_(h))
if(g==null)g=""
h=i.h(j,c5)
f=h==null?c4:B.b.p(J.a_(h))
if(f==null)f=""
i=i.h(j,"texto")
e=i==null?c4:B.b.p(J.a_(i))
if(e==null)e=""
i=f.length===0
if(i&&e.length===0)continue
h=A.V("^0(\\s|$)",!0,!1,!1,!1)
if(h.b.test(g))continue
h=A.a([],t)
if(g.length!==0)h.push(g)
if(!i)h.push(f)
if(e.length!==0)h.push(e)
n.push(B.c.a5(h," \u2014 "))}if(n.length!==0)p.push(C.auB("Destaques para memorizar",n,"Guarde estes destaques: s\xe3o os n\xfameros, prazos e palavras que a banca costuma cobrar."))}d=v.h(d0,"fluxograma")
if(d!=null){t=x.s
a0=A.a([],t)
m=J.R(d)
a1=C.Vc(m.h(d,"entrada"))
if(a1.length!==0)a0.push("Ponto de partida: "+a1)
for(l=C.b5u(d,"decisoes"),i=l.length,k=0;k<l.length;l.length===i||(0,A.J)(l),++k){a2=l[k]
h=J.R(a2)
a3=h.h(a2,"pergunta")
a4=a3==null?c4:B.b.p(J.a_(a3))
if(a4==null)a4=""
a3=h.h(a2,"seSim")
a5=a3==null?c4:B.b.p(J.a_(a3))
if(a5==null)a5=""
a3=h.h(a2,"seNao")
a6=a3==null?c4:B.b.p(J.a_(a3))
if(a6==null)a6=""
h=h.h(a2,"base")
a7=h==null?c4:B.b.p(J.a_(h))
if(a7==null)a7=""
if(a4.length===0)continue
h=A.a([a4],t)
if(a5.length!==0)h.push("Sim: "+a5)
if(a6.length!==0)h.push("N\xe3o: "+a6)
if(a7.length!==0)h.push("Base: "+a7)
a0.push(B.c.a5(h," "))}a8=C.Vc(m.h(d,"resultado"))
if(a8.length!==0)a0.push("Resultado da rota: "+a8)
if(a0.length>1)p.push(C.auB("Rota de decis\xe3o",a0,"Siga as perguntas na ordem: cada resposta muda o caminho e mostra onde o tema se decide."))}a9=v.h(d0,"diagrama")
if(a9!=null){v=x.s
b0=A.a([],v)
for(t=C.b5u(a9,"grupos"),m=t.length,k=0;k<t.length;t.length===m||(0,A.J)(t),++k){b1=t[k]
l=J.R(b1)
i=l.h(b1,c5)
f=i==null?c4:B.b.p(J.a_(i))
if(f==null)f=""
b2=C.eb0(l.h(b1,"itens"))
l=l.h(b1,"nota")
b3=l==null?c4:B.b.p(J.a_(l))
if(b3==null)b3=""
l=f.length===0
if(l&&b2.length===0)continue
i=A.a([],v)
if(!l)i.push(f+":")
if(b2.length!==0)i.push(B.c.a5(b2,"; "))
if(b3.length!==0)i.push(b3)
b0.push(B.c.a5(i," "))}if(b0.length!==0)p.push(C.auB(c6,b0,c7))}if(p.length===0){v=x.s
t=A.a([],v)
if(q.length!==0&&s.length!==0)t.push("Ideia central: "+q+" se abre em "+B.c.a5(s,", ")+".")
for(b4=0;b5=b4+1,b5<s.length;b4=b5)t.push(s[b4]+" prepara "+s[b5]+".")
if(t.length!==0)p.push(C.auB(c6,t,c7))
b6=A.a([],v)
for(t=c8.length,k=0;k<c8.length;c8.length===t||(0,A.J)(c8),++k){b7=c8[k]
m=J.R(b7)
l=m.h(b7,c5)
f=l==null?c4:B.b.p(J.a_(l))
if(f==null)f=""
if(f.length!==0){l=m.h(b7,c5)
l=l==null?c4:B.b.p(J.a_(l))
if(l==null)l=""
i=A.V("[^a-z0-9]+",!0,!1,!1,!1)
b8=B.b.p(A.a5(l.toLowerCase(),i," "))
if(!A.dm(b8,"nao confunda",0))l=A.dm(b8,"pegadinha",0)
else l=!0
l=!l}else l=!1
if(l)b6.push(f)
for(m=C.eb0(m.h(b7,"itens")),l=m.length,b9=0;b9<m.length;m.length===l||(0,A.J)(m),++b9){c0=m[b9]
c1=B.b.ca(c0,":")
if(c1>2&&c1<=34)b6.push(B.b.p(B.b.Z(c0,0,c1)))}}t=C.es9(b6)
c2=A.bX(t,0,A.cv(8,"count",x.S),A.a3(t).c).bA(0)
if(c2.length!==0){v=A.a([],v)
for(t=c2.length,k=0;k<c2.length;c2.length===t||(0,A.J)(c2),++k)v.push("Termo: "+c2[k])
p.push(C.auB("Palavras-chave do mapa",v,"Se voc\xea reconhece estas palavras, reconhece o tema inteiro na quest\xe3o."))}}v=A.a([],x.s)
if(q.length!==0)v.push("Explique em voz alta, sem olhar: o que \xe9 "+q+" e por que ele importa?")
if(s.length!==0)v.push("Recite a rota do mapa na ordem: "+B.c.a5(s," \u2192 ")+".")
for(t=B.c.gU(c8),m=new A.jx(t,new C.dUc());m.t();){l=J.v(t.gC(0),c5)
l=l==null?c4:B.b.p(J.a_(l))
v.push("Teste-se em "+(l==null?"":l)+": quais s\xe3o os elementos deste ramo?")}if(B.c.aN(u,new C.dUd()))v.push("Separe as confus\xf5es: volte ao ramo N\xe3o confunda e diga a diferen\xe7a com as suas palavras.")
if(B.c.aN(u,new C.dUe()))v.push("Olho vivo: releia Pegadinhas da banca e marque a palavra que derruba cada alternativa.")
v.push("Feche o mapa e liste todos os ramos de mem\xf3ria. O ramo que faltar \xe9 o que voc\xea revisa primeiro.")
c3=B.c.kv(c8,C.f6j())
t=A.a([],w)
for(b4=0;b4<c8.length;++b4){m=A.a([],w)
if(b4===c3)B.c.v(m,p)
m.push(c8[b4])
B.c.v(t,m)}if(c3<0)B.c.v(t,p)
t.push(C.auB("Revis\xe3o ativa",v,"Se travar em algum item, volte ao ramo correspondente e tente de novo sem olhar a resposta."))
w=A.ca(c9,x.N,x.z)
w.n(0,"ramos",t)
w.n(0,"aprofundado",!0)
return w},
fbf(d){var w,v,u,t,s,r
for(w=C.b5u(d,"ramos"),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.J)(w),++t){s=w[t]
r=J.R(s)
u+=1+C.eb0(r.h(s,"itens")).length
r=r.h(s,"nota")
r=r==null?null:B.b.p(J.a_(r))
if((r==null?"":r).length!==0)++u}return u},
dQK:function dQK(){},
dSE:function dSE(){},
dU6:function dU6(){},
dU7:function dU7(){},
dU8:function dU8(){},
dU9:function dU9(){},
dUa:function dUa(){},
dUb:function dUb(){},
dUc:function dUc(){},
dUd:function dUd(){},
dUe:function dUe(){},
ebg(d,e){var w,v=B.b.ca(d,"#tema-")
if(v<0)return null
w=B.b.p(B.b.aw(d,v+6))
if(w.length===0)return null
return A.ne("mapas/narracao/"+w+"-b"+B.b.aO(B.m.q(e+1),2,"0")+".mp3")},
f_U(d){var w=d==null?null:B.b.p(J.a_(d))
return w==null?"":w},
eqQ(d){var w=A.V("\\s+",!0,!1,!1,!1),v=B.b.p(A.a5(d,w," "))
if(v.length===0)return""
v=A.a5(v,"\xa7","par\xe1grafo ")
v=A.a5(v,"\u203a",", ")
w=A.V("[.!?]$",!0,!1,!1,!1)
return!w.b.test(v)?v+".":v},
f_j(d){var w=new A.k3(d)
return w.bZ(w,0,new C.dSe())},
eVa(d,e,f){var w=e.length===0||e===d?"":" No centro do mapa est\xe1 "+e+"."
if(B.b.k(d.toLowerCase(),"infantic\xeddio"))return"Vamos l\xe1. Vou explicar para voc\xea o Infantic\xeddio em mapa mental. Me siga nos blocos, que eu vou destacando cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo, sem pressa e ligando uma ideia na outra."
return["Vamos l\xe1. Vou explicar para voc\xea "+d+" em mapa mental. Me siga nos blocos, que eu destaco cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo.","Olha s\xf3: "+d+" fica bem mais simples quando a gente segue a rota do mapa. Eu vou descendo com voc\xea, bloco a bloco, e o bloco aceso mostra onde estamos."+w,"Bora destrinchar "+d+"? Nada de decorar solto: vou conectar os t\xf3picos na ordem do mapa e parar nos pontos que merecem aten\xe7\xe3o."+w+" Me acompanha na descida.","Se "+d+" parecia confuso, respira. Neste mapa mental eu organizo a ideia em partes pequenas e explico uma de cada vez."+w+" Fica de olho no bloco em destaque.","Agora \xe9 a vez de "+d+". Vou te guiar pelo mapa como quem segue uma trilha: cada bloco prepara o pr\xf3ximo."+w+" Vamos come\xe7ar pelo caminho mais simples.","Vem c\xe1, vamos montar "+d+" como um quebra-cabe\xe7a. Primeiro a pe\xe7a central, depois cada bloco encaixando no seu lugar."+w+" Eu falo e voc\xea acompanha o destaque na tela.","Direto ao ponto, mas sem correr: vou explicar "+d+" em mapa mental, com exemplos de liga\xe7\xe3o entre os t\xf3picos e pausas para voc\xea pensar."+w+" Me siga nos blocos.","Pronto para enxergar "+d+" de um jeito mais leve? A gente desce pelo mapa, entende um bloco, respira e s\xf3 ent\xe3o passa para o seguinte."+w][B.m.a3(Math.abs(f),8)]},
f_S(d,e,f){var w=d.toLowerCase()
if(B.b.k(w,"n\xe3o confunda")||B.b.k(w,"nao confunda"))return["Agora vem a parte de separar as coisas: "+d+". \xc9 aqui que muita gente mistura os conceitos.","Segura um pouco a descida, porque "+d+" evita uma confus\xe3o cl\xe1ssica.","Antes de fechar, vamos limpar o terreno em "+d+". Presta aten\xe7\xe3o no contraste."][B.m.a3(Math.abs(f+e),3)]
if(B.b.k(w,"pegadinha"))return["E agora, olho vivo: "+d+". Vou falar devagar para voc\xea perceber onde a banca tenta te pegar.","Chegamos ao bloco de alerta, "+d+". Aqui, cada palavra faz diferen\xe7a.","Para terminar com seguran\xe7a, "+d+". Repara nos detalhes que costumam derrubar quem l\xea r\xe1pido demais."][B.m.a3(Math.abs(f+e),3)]
if(B.b.k(w,"o que \xe9")||B.b.k(w,"conceito"))return["Vamos come\xe7ar pela base, em "+d+". Se esta parte ficar clara, o resto encaixa.","Primeiro, a ideia central de "+d+". Sem pressa, porque ela sustenta os pr\xf3ximos blocos.","O ponto de partida \xe9 "+d+". Entendeu aqui, voc\xea j\xe1 anda metade do caminho."][B.m.a3(Math.abs(f+e),3)]
if(B.b.k(w,"consequ"))return["Agora que a ideia est\xe1 de p\xe9, olha o que ela provoca em "+d+".","Descendo mais um pouco, chegamos ao efeito pr\xe1tico em "+d+".","E o que acontece depois? \xc9 isso que "+d+" mostra."][B.m.a3(Math.abs(f+e),3)]
if(e===0)return["Come\xe7ando a descida por "+d+". Olha para o bloco aceso e vem comigo.","Primeira parada: "+d+". Vou explicar com calma e j\xe1 deixar a ponte para o pr\xf3ximo bloco.","Vamos abrir o mapa por "+d+", que \xe9 a porta de entrada do tema."][B.m.a3(Math.abs(f),3)]
return["Descendo mais um pouco, chegamos a "+d+".","Agora repara neste bloco: "+d+". Ele conversa direto com o que acabamos de ver.","Seguindo a trilha, a pr\xf3xima parada \xe9 "+d+".","Olha que interessante: "+d+" amarra a ideia anterior e prepara a seguinte.","Sem perder o fio, vamos para "+d+".","Aqui o mapa muda de \xe2ngulo e mostra "+d+".","Pr\xf3ximo bloco aceso: "+d+". Fica comigo nesta parte.","E a hist\xf3ria continua em "+d+"."][B.m.a3(Math.abs(f+e*3),8)]},
eYA(d,e,f){var w,v,u=C.eqQ(d)
if(u.length===0||e===0)return u
w=["Al\xe9m disso,","Repara tamb\xe9m:","E tem um detalhe importante:","Junto com isso,","Outro ponto que entra aqui:","Na mesma linha,","E n\xe3o para por a\xed:","Somando a essa ideia,"][B.m.a3(Math.abs(f+e*5),8)]
v=B.b.cT(w,":")?u:u[0].toLowerCase()+B.b.aw(u,1)
return w+" "+v},
eZC(d,e,f){if(d==null||d.length===0)return["Com isso, a gente fecha a descida e j\xe1 pode amarrar o mapa inteiro.","\xdaltima pe\xe7a encaixada. Agora vamos olhar o desenho completo.","Pronto, percorremos a trilha. Falta s\xf3 fechar a ideia."][B.m.a3(Math.abs(f+e),3)]
return["Agora que isso ficou claro, a gente desce para "+d+".","Segura essa ideia, porque ela abre a porta de "+d+".","Com essa base, o pr\xf3ximo bloco, "+d+", vai fazer muito mais sentido.","E \xe9 justamente daqui que nasce a pr\xf3xima parada: "+d+".","Vamos seguir a seta do mapa at\xe9 "+d+"."][B.m.a3(Math.abs(f+e*13),5)]},
eX9(d,e,f){var w=new A.W(e,new C.dP9(),A.a3(e).i("W<1>")).a5(0,", ")
return["E assim a gente fecha "+d+". Olha a rota que percorremos: "+w+". Se algum bloco ainda estiver nebuloso, volta nele e ouve de novo, sem pressa.","Pronto, "+d+" j\xe1 n\xe3o \xe9 um monte de t\xf3picos soltos. Passamos por "+w+", ligando uma ideia na outra. Respira, revisa o bloco que pesou mais e segue confiante.","Para amarrar "+d+", volta mentalmente pela trilha: "+w+". Percebe como cada bloco preparou o seguinte? \xc9 essa liga\xe7\xe3o que faz o mapa funcionar na mem\xf3ria.","Fechamos "+d+" com o mapa inteiro na cabe\xe7a: "+w+". Se quiser, ouve de novo s\xf3 o bloco em que voc\xea travou e depois desce at\xe9 o fim."][B.m.a3(Math.abs(f),4)]},
f6D(a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1="titulo",a2=B.b.p(B.b.cD(a9,A.V("^\\d+\\.\\s*",!0,!1,!1,!1),"")),a3=x.s,a4=new A.ab(A.a(a6.split("\n"),a3),new C.e04(),x.e).bI(0,new C.e05()),a5=A.I(a4,a4.$ti.i("L.E"))
if(a5.length===0)w=""
else w=B.c.gN(a5)===a2&&a5.length>1?A.bX(a5,1,a0,A.a3(a5).c).a5(0,", "):B.c.gN(a5)
v=C.f_j(a2)
C.eVa(a2,w,v)
u=A.a([new C.Id(-1,"Abertura",C.ebg(a7,-1))],x.gF)
a4=A.a([],x.X)
for(t=0;t<a8.length;++t)if(!J.D(J.v(a8[t],"narrar"),!1)&&!J.D(J.v(a8[t],"aprofundamento"),!0))a4.push(t)
for(s=x.cc,r=x.j,q=x.N,p=0;p<a4.length;p=h){t=a4[p]
o=a8[t]
n=J.R(o)
m=n.h(o,a1)
l=m==null?a0:B.b.p(J.a_(m))
if(l==null)l=""
k=n.h(o,"itens")
if(r.b(k)){m=J.bI(k,C.f6l(),q).bI(0,new C.e06())
j=A.I(m,m.$ti.i("L.E"))}else j=B.t
n=n.h(o,"nota")
i=n==null?a0:B.b.p(J.a_(n))
if(i==null)i=""
h=p+1
if(h<a4.length){n=J.v(a8[a4[h]],a1)
n=n==null?a0:B.b.p(J.a_(n))
g=n==null?"":n}else g=a0
f=A.a([C.f_S(l,p,v)],a3)
for(n=v+p,e=0;e<j.length;++e)f.push(C.eYA(j[e],e,n))
if(i.length!==0)f.push(["Guarda isso com carinho:","Aqui vai um alerta r\xe1pido:","N\xe3o deixa este detalhe escapar:","Ponto de aten\xe7\xe3o, sem drama:","Se for para lembrar de uma coisa neste bloco, lembra disto:","Olho vivo neste aviso:"][B.m.a3(Math.abs(v+p*7),6)]+" "+C.eqQ(i))
f.push(["Percebe como "+l+" se encaixa no desenho inteiro do mapa?","Pensa comigo por um instante: qual palavra de "+l+" voc\xea guardaria primeiro?","Respira e fixa a liga\xe7\xe3o: "+l+" n\xe3o est\xe1 solto, ele conversa com os outros blocos.","Se algu\xe9m te perguntasse sobre "+l+" agora, voc\xea j\xe1 teria por onde come\xe7ar, n\xe3o \xe9?","Repara na l\xf3gica: entender "+l+" deixa o pr\xf3ximo passo bem mais leve.","Antes de descer, deixa esta ideia assentar por um segundo.","Viu como o mapa transforma um tema grande em partes que cabem na cabe\xe7a?","Guarda o sentido de "+l+", porque a gente ainda vai usar essa pe\xe7a."][B.m.a3(Math.abs(v+p*11),8)])
f.push(C.eZC(g,p,v))
new A.W(f,new C.e07(),s).a5(0," ")
u.push(new C.Id(t,l,C.ebg(a7,p)))}s=a8.length
a3=A.a([],a3)
for(r=a4.length,d=0;d<a4.length;a4.length===r||(0,A.J)(a4),++d){q=J.v(a8[a4[d]],a1)
q=q==null?a0:B.b.p(J.a_(q))
a3.push(q==null?"":q)}C.eX9(a2,a3,v)
u.push(new C.Id(s,"Fechamento",C.ebg(a7,a4.length)))
return u},
Id:function Id(d,e,f){this.a=d
this.b=e
this.d=f},
dSe:function dSe(){},
dP9:function dP9(){},
e04:function e04(){},
e05:function e05(){},
e06:function e06(){},
e07:function e07(){},
aE4:function aE4(d){this.a=d
this.b=0},
ax1:function ax1(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.a=n},
ess(d){var w=d==null?null:B.b.p(J.a_(d))
return w==null?"":w},
ete(d){var w=new A.ab(A.a(d.toLowerCase().split(""),x.s),new C.dWS(),x.e).hz(0),v=A.V("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.p(A.a5(w,v," "))},
eZh(d,e){var w=new C.dRL(),v=x.s,u=new A.ab(A.a(e.split(" "),v),w,x.e).di(0)
return B.c.cG(A.a(d.split(" "),v),new C.dRK(u,w))},
Vv(d){var w=J.R(d),v=C.ess(w.h(d,"titulo")),u=A.V(", parte \\d+$",!0,!1,!1,!1),t=C.ete(B.b.p(A.a5(v,u,""))),s=D.d7R.h(0,t),r=C.ess(w.h(d,"palavra_chave")),q=C.ete(r)
w=!1
if(r.length!==0)if(q.length!==0)if(q!==t)w=s==null||!C.eZh(q,t)
if(w)return r
if(s!=null)return s
return""},
dWS:function dWS(){},
dRL:function dRL(){},
dRK:function dRK(d,e){this.a=d
this.b=e},
f1D(d){var w,v,u,t=D.d7h.h(0,d)
if(t!=null)return t
w=A.V("^([a-z][a-z0-9]*)_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).bs(d)
if(w==null)return null
v=w.b
u=v[1]
u.toString
v=v[2]
v.toString
return"mapas/"+u+"/personagem-"+u+"-art-"+A.a5(v,"_","-")+".jpg"},
e3I(d){var w=C.f1D(d)
return w==null?null:A.ne(w)},
fa1(d,e){var w,v,u=B.b.p(e)
if(u.length!==0)return u
w=D.amH.h(0,d)
if(w!=null)return w
v=A.V("^[a-z][a-z0-9]*_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).bs(d)
if(v==null)return""
u=v.b[1]
u.toString
return A.a5(u,"_","-").toUpperCase()},
f3l(d){var w,v,u,t,s,r,q,p=null,o=d.length
if(o<4||d[0]!==255||d[1]!==216)return p
for(w=2;v=w+1,v<o;){if(d[w]!==255)return p
u=d[v]
for(;;){if(!(u===255&&w+2<o))break;++w
u=d[w+1]}v=!0
if(u!==216)if(u!==217)if(u!==1)v=u>=208&&u<=215
if(v){w+=2
continue}v=w+3
if(v>=o)return p
t=w+2
s=(d[t]<<8|d[v])>>>0
if(s<2||t+s>o)return p
if(u>=192&&u<=207&&u!==196&&u!==200&&u!==204){if(s<7)return p
r=(d[w+5]<<8|d[w+6])>>>0
q=(d[w+7]<<8|d[w+8])>>>0
if(q<=0||r<=0)return p
return new A.aX5(r,q)}if(u===218)return p
w+=2+s}return p},
eax(d){var w,v=A.a5(d,"\u203a",">")
v=A.a5(v,"\xb7","-")
v=A.a5(v,"\u2014","-")
v=A.a5(v,"\u2013","-")
v=A.a5(v,"\u2192","->")
v=A.a5(v,"\u201c",'"')
v=A.a5(v,"\u201d",'"')
v=A.a5(v,"\u2018","'")
v=A.a5(v,"\u2019","'")
w=A.V("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a5(v,w,"")},
a4O(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.eax(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=B.b.dv(B.b.p(w[u]),A.V("\\s+",!0,!1,!1,!1))
for(s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
eWX(d){var w=C.eax(d)
w=A.a5(w,"\\","\\\\")
w=A.a5(w,"(","\\(")
return A.a5(w,")","\\)")},
f64(a2,a3,a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.a([],x.dP),d=new C.e_n(e),a0=new C.e_u(),a1=new C.e_p(a2)
d.$5(a4.toUpperCase(),10,!0,0,92)
d.$5(a6,20,!0,6,46)
if(a5.length!==0)d.$5(a5,11,!1,4,84)
w=a0.$1(a2.h(0,"subtitulo"))
if(w.length!==0)d.$5(w,11,!1,8,84)
v=J.aq(a0.$1(a2.h(0,"central")))!==0?a0.$1(a2.h(0,"central")):a0.$1(a2.h(0,"raiz"))
if(v.length!==0)d.$5(A.a5(v,"\n"," - "),14,!0,14,64)
u=new C.e_r(a0,d,new C.e_s(a0))
for(t=a1.$1("ramos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.J)(t),++r)u.$1(t[r])
for(t=a1.$1("grupos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.J)(t),++r)u.$1(t[r])
t=a1.$1("cards")
s=A.a3(t).i("W<1>")
q=A.I(new A.W(t,new C.e_o(a0),s),s.i("L.E"))
for(p=0;p<q.length;p=n){o=a0.$1(J.v(q[p],"destaque"))
n=p+1
t=""+n
d.$5(o.length===0?t+". "+A.n(a0.$1(J.v(q[p],"titulo"))):t+". "+o+" - "+A.n(a0.$1(J.v(q[p],"titulo"))),13,!0,14,70)
d.$5(a0.$1(J.v(q[p],"texto")),11,!1,3,88)}m=a0.$1(a2.h(0,"entrada"))
if(m.length!==0){d.$5("Entrada",13,!0,14,70)
d.$5(m,11,!1,3,88)}l=a1.$1("decisoes")
for(t=J.R(l),p=0;p<t.gD(l);){k=t.h(l,p);++p
s=J.R(k)
d.$5("Decisao "+p+": "+A.n(a0.$1(s.h(k,"pergunta"))),13,!0,14,70)
j=a0.$1(s.h(k,"seSim"))
if(j.length!==0)d.$5("Se sim: "+j,11,!1,3,88)
i=a0.$1(s.h(k,"seNao"))
if(i.length!==0)d.$5("Se nao: "+i,11,!1,3,88)
h=a0.$1(s.h(k,"base"))
if(h.length!==0)d.$5("Base: "+h,10,!1,3,92)}g=a0.$1(a2.h(0,"resultado"))
if(g.length!==0){d.$5("Resultado",13,!0,14,70)
d.$5(g,11,!1,3,88)}f=a3.length!==0?a3:a0.$1(a2.h(0,"fonte"))
if(f.length!==0)d.$5("Fonte: "+f,9,!1,18,100)
d.$5("Estudos Juridicos - Mapas Mentais",9,!1,6,100)
return e},
f4D(a5,a6,a7,a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(D.dR1.k(0,a7))return C.eXr(a5,a6,a7,a8,a9,b0)
w=C.f64(a5,a6,a7,a9,b0)
v=A.a([],x.ef)
u=x.cA
t=A.a([],u)
for(s=w.length,r=744,q=0;q<w.length;w.length===s||(0,A.J)(w),++q){p=w[q].a
o=p[0]
n=p[1]
m=p[2]
l=p[3]
if(r-(n*1.45+l)<52&&t.length!==0){v.push(t)
t=A.a([],u)
r=744}r-=l+n
t.push(new A.d9([o,n,m,r]))
r-=n*0.45}if(t.length!==0||v.length===0)v.push(t)
k=A.a([],x.s)
u=x.X
s=A.a([],u)
for(j=0;j<v.length;++j)s.push(5+j*2)
k.push("<< /Type /Catalog /Pages 2 0 R >>")
k.push("<< /Type /Pages /Kids ["+new A.ab(s,new C.dYW(),x.cM).a5(0," ")+"] /Count "+v.length+" >>")
k.push(y.e)
k.push(y.j)
for(j=0;j<v.length;){k.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents "+(s[j]+1)+" 0 R >>")
i=new A.ey("")
i.a="0.08 0.08 0.10 rg 0 800 595 42 re f\n"
i.a="0.08 0.08 0.10 rg 0 800 595 42 re f\n0.66 0.33 0.97 rg 0 796 595 4 re f\n"
for(p=v[j],h=p.length,q=0;q<p.length;p.length===h||(0,A.J)(p),++q){g=p[q].a
o=g[0]
n=g[1]
m=g[2]
f=g[3]
if(o.length===0)continue
g=m?"F2":"F1"
e=B.k.aZ(f,1)
d=C.eax(o)
d=A.a5(d,"\\","\\\\")
d=A.a5(d,"(","\\(")
g="BT /"+g+" "+n+" Tf 0.10 0.10 0.12 rg 48 "+e+" Td ("+A.a5(d,")","\\)")+") Tj ET\n"
i.a+=g}++j
p=i.a+="BT /F1 8 Tf 0.45 0.45 0.50 rg 48 34 Td (Pagina "+j+" de "+v.length+") Tj ET\n"
k.push("<< /Length "+B.fy.bL(p.charCodeAt(0)==0?p:p).length+" >>\nstream\n"+i.q(0)+"endstream")}a0=new A.CV($.xI())
a1=new C.dYX(a0)
a1.$1("%PDF-1.4\n")
a2=A.a([],u)
for(j=0;j<k.length;j=a3){a2.push(a0.gD(0))
a3=j+1
a1.$1(""+a3+" 0 obj\n"+k[j]+"\nendobj\n")}a4=a0.gD(0)
a1.$1("xref\n0 "+(k.length+1)+"\n")
a1.$1("0000000000 65535 f \n")
for(u=a2.length,q=0;q<a2.length;a2.length===u||(0,A.J)(a2),++q)a1.$1(B.b.aO(B.m.q(a2[q]),10,"0")+" 00000 n \n")
a1.$1("trailer\n<< /Size "+(k.length+1)+" /Root 1 0 R >>\nstartxref\n"+a4+"\n%%EOF\n")
return a0.qd()},
eXr(g3,g4,g5,g6,g7,g8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1="destaque",f2="decisoes",f3="0.02 0.16 0.37",f4="1 1 1",f5="0.00 0.36 1.00",f6="0.86 0.91 1.00",f7="0.91 0.93 0.96",f8="0.10 0.10 0.10",f9="0.47 0.47 0.47",g0={},g1=new C.dPP(),g2=new C.dPF(g3)
switch(g5){case"Infogr\xe1fico":w=A.a([],x.t)
for(v=J.ag(g2.$1("cards")),u=new A.jx(v,new C.dPz(g1)),t=x.N,s=x.z,r=x.s;u.t();){q=v.gC(v)
p=J.R(q)
o=g1.$1(p.h(q,"titulo"))
n=A.a([],r)
if(J.aq(g1.$1(p.h(q,f1)))!==0)n.push("Destaque: "+A.n(g1.$1(p.h(q,f1))))
n.push(g1.$1(p.h(q,"texto")))
w.push(A.a6(["titulo",o,"itens",n],t,s))}break
case"Diagrama":w=g2.$1("grupos")
break
case"Fluxograma":w=x.s
v=x.N
u=x.z
t=A.a([A.a6(["titulo","Entrada","itens",A.a([g1.$1(g3.h(0,"entrada"))],w)],v,u)],x.t)
for(m=0;m<J.aq(g2.$1(f2));m=l){l=m+1
t.push(A.a6(["titulo","Decisao "+l+": "+A.n(g1.$1(J.v(J.v(g2.$1(f2),m),"pergunta"))),"itens",A.a(["Se sim: "+A.n(g1.$1(J.v(J.v(g2.$1(f2),m),"seSim"))),"Se nao: "+A.n(g1.$1(J.v(J.v(g2.$1(f2),m),"seNao")))],w),"nota",g1.$1(J.v(J.v(g2.$1(f2),m),"base"))],v,u))}t.push(A.a6(["titulo","Resultado","itens",A.a([g1.$1(g3.h(0,"resultado"))],w)],v,u))
w=t
break
default:w=g2.$1("ramos")
break}if(J.aq(g1.$1(g3.h(0,"central")))!==0)k=g1.$1(g3.h(0,"central"))
else k=J.aq(g1.$1(g3.h(0,"raiz")))!==0?g1.$1(g3.h(0,"raiz")):g8
j=g1.$1(g3.h(0,"personagem"))
i=g1.$1(g3.h(0,"selo"))
v=g6==null
h=v?null:C.f3l(g6)
g=!v&&h!=null&&C.e3I(j)!=null
f=new C.dPH()
e=new C.dPN(f)
d=new C.dPK(f)
a0=new C.dPy(f)
a1=new A.ey("")
v="1 1 1 rg 0 0 "+A.n(f.$1(842))+" "+A.n(f.$1(595))+" re f\n"
a1.a=v
v+=A.n(d.$5(44,543,118,20,f3))+"\n"
a1.a=v
a1.a=v+(A.n(e.$6(g5.toUpperCase(),56,550,10,!0,f4))+"\n")
g0.a=a1
v=x.s
a2=A.a(k.split("\n"),v)
u=g0.a
t=A.n(d.$5(44,473,330,46,f5))+"\n"
u.a+=t
t=g0.a
u=A.n(e.$6(B.c.gN(a2),64,487,24,!0,f4))+"\n"
t.a+=u
if(a2.length>1){u=g0.a
t=A.n(e.$6(A.bX(a2,1,null,x.N).a5(0," - "),48,455,12,!0,f3))+"\n"
u.a+=t}u=g0.a
t=A.n(e.$6(g7.length===0?g8:g7,48,439,11,!0,f3))+"\n"
u.a+=t
a3=new C.dPw(g0,a0,f)
a4=new C.dPL(g0,d,e)
a5=new C.dPM(g0,f,a4)
a6=new C.dPE(g0,f)
a7=new C.dPx(a6,648,445)
a8=new C.dPJ(g0,a0,f,a6)
a9=new C.dPI(g0,a0,a6)
b0=new C.dPu(g0,f,a0)
b1=new C.dPA(g0,f,a6)
b2=new C.dPs(g0,f,a6,a0)
if(g){u=h.b
t=h.a
b3=110/(u>t?u:t)
b4=u*b3
u=g0.a
t="q "+A.n(f.$1(b4))+" 0 0 "+A.n(f.$1(t*b3))+" "+A.n(f.$1(736-b4/2))+" "+A.n(f.$1(431))+" cm /Im1 Do Q\n"
u.a+=t
a4.$3(736,417,C.fa1(j,i))}else switch(j){case"duas_condutas":a3.$3(688,485,1)
a5.$5$rotulo(720,497,780,523,"1")
a5.$5$rotulo(720,475,780,453,"2")
break
case"uma_conduta":a3.$3(682,485,1)
a5.$4(714,487,744,487)
u=g0.a
t=A.n(a0.$4(744,487,4,f3))+"\n"
u.a+=t
a5.$5$rotulo(744,487,784,525,"1")
a5.$5$rotulo(744,487,784,449,"2")
break
case"continuacao":a3.$3(678,489,0.95)
for(m=0;m<3;){b5=730+m*26
b6=517-m*30
if(m<2)a5.$4(b5+8,b6-8,b5+18,b6-22);++m
a4.$3(b5,b6,""+m)}break
case"vida_fundamental":u=g0.a
t="0.89 0.94 1.00 rg 0.00 0.36 1.00 RG 3 w "+A.n(f.$1(702))+" "+A.n(f.$1(541))+" m "+A.n(f.$1(744))+" "+A.n(f.$1(529))+" l "+A.n(f.$1(744))+" "+A.n(f.$1(493))+" l "+A.n(f.$1(744))+" "+A.n(f.$1(467))+" "+A.n(f.$1(702))+" "+A.n(f.$1(451))+" "+A.n(f.$1(702))+" "+A.n(f.$1(451))+" c "+A.n(f.$1(660))+" "+A.n(f.$1(467))+" "+A.n(f.$1(660))+" "+A.n(f.$1(493))+" "+A.n(f.$1(660))+" "+A.n(f.$1(493))+" c "+A.n(f.$1(660))+" "+A.n(f.$1(529))+" l h B\n"
u.a+=t
a8.$3(702,461,0.82)
b1.$3(768,517,0.82)
a4.$3(774,469,"5o")
break
case"homicidio":a7.$0()
a8.$5$maoDireitaX$maoDireitaY(680,455,0.96,708,503)
b0.$3(708,503,0.92)
a9.$3(736,467,0.82)
a4.$3(782,531,"121")
break
case"privilegiado":a7.$0()
a8.$6$maoDireitaX$maoDireitaY$triste(680,455,0.94,706,485,!0)
b0.$3(706,485,0.82)
b1.$4$partido(720,527,0.78,!0)
a9.$3(740,467,0.8)
a4.$3(784,531,"1o")
break
case"qualificadoras":a7.$0()
a8.$6$maoDireitaX$maoDireitaY$mascara(680,455,0.96,708,503,!0)
b0.$3(708,503,0.92)
b2.$3(732,525,0.78)
a9.$3(740,467,0.8)
a4.$3(784,531,"2o")
break
case"culposo":a7.$0()
u=g0.a
t=A.n(d.$5(652,469,78,22,f5))+"\n"
u.a+=t
t=g0.a
u="0.75 0.84 1.00 rg 0.02 0.16 0.37 RG 2 w "+A.n(f.$1(668))+" "+A.n(f.$1(491))+" m "+A.n(f.$1(682))+" "+A.n(f.$1(509))+" l "+A.n(f.$1(710))+" "+A.n(f.$1(509))+" l "+A.n(f.$1(724))+" "+A.n(f.$1(491))+" l h B\n"
t.a+=u
u=g0.a
t=A.n(a0.$4(696,499,7,f6))+"\n"
u.a+=t
t=g0.a
u=A.n(a0.$5$borda(696,499,7,f3,!0))+"\n"
t.a+=u
for(u=[670,714],t=u.length,b7=0;b7<t;++b7){b8=u[b7]
s=g0.a
r=A.n(a0.$4(b8,463,9,f3))+"\n"
s.a+=r
r=g0.a
s=A.n(a0.$4(b8,463,3.5,f4))+"\n"
r.a+=s}b2.$3(690,529,0.72)
a9.$3(742,467,0.78)
a4.$3(784,531,"3o")
break
case"inducao":a7.$0()
a8.$5$maoDireitaX$maoDireitaY(680,455,0.94,710,503)
u=g0.a
t=A.n(d.$5(700,521,52,24,f4))+"\n"
u.a+=t
for(m=0;m<3;++m){u=g0.a
t=A.n(a0.$4(714+m*12,533,2.6,f3))+"\n"
u.a+=t}a5.$4(746,517,762,501)
a8.$6$cor$sentada$triste(774,455,0.88,f3,!0,!0)
a4.$3(786,535,"122")
break
case"infanticidio":a7.$0()
a8.$9$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$sentada$triste(700,455,0.96,746,487,718,487,!0,!0)
u=g0.a
t=A.n(a0.$4(734,487,17,"1.00 0.89 0.93"))+"\n"
u.a+=t
t=g0.a
u=A.n(a0.$5$borda(734,487,17,f5,!0))+"\n"
t.a+=u
u=g0.a
t=A.n(a0.$4(726,493,8,f6))+"\n"
u.a+=t
t=g0.a
u=A.n(a0.$5$borda(726,493,8,f3,!0))+"\n"
t.a+=u
u=g0.a
t=A.n(a0.$4(752,527,18,f7))+"\n"
u.a+=t
t=g0.a
u=A.n(a0.$4(770,527,15,f7))+"\n"
t.a+=u
a4.$3(670,531,"123")
break
case"aborto":a7.$0()
a8.$8$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY(692,455,0.96,!0,710,483,668,485)
u=g0.a
t="1 1 1 rg 0.02 0.16 0.37 RG 2 w "+A.n(f.$1(740))+" "+A.n(f.$1(479))+" 46 48 re B\n"
u.a+=t
t=g0.a
u="0.84 0.10 0.25 rg "+A.n(f.$1(740))+" "+A.n(f.$1(515))+" 46 12 re f\n"
t.a+=u
b1.$3(763,497,0.62)
a4.$3(784,535,"124")
break
default:a3.$3(682,479,0.88)
a3.$3(754,479,0.88)
u=g0.a
t="0.02 0.16 0.37 RG 2 w "+A.n(f.$1(718))+" "+A.n(f.$1(537))+" m "+A.n(f.$1(718))+" "+A.n(f.$1(521))+" l "+A.n(f.$1(682))+" "+A.n(f.$1(531))+" m "+A.n(f.$1(754))+" "+A.n(f.$1(531))+" l S\n"
u.a+=t
a4.$3(718,443,"2+")}b9=g0.a
c0=A.a([b9],x.fA)
c1=new C.dPv(c0,f,d,e,g5,a2,g7,g8)
c2=new C.dPO()
c3=new C.dPC(g1)
c4=new C.dPt(c3,g1)
c5=A.a([],x.hc)
c6=c2.$1(0)
for(u=w.length,c7=0,c8=0,b7=0;b7<w.length;w.length===u||(0,A.J)(w),++b7){c9=c4.$1(w[b7])
if(c6-c9<56){if(c8===0){c6=c2.$1(c7)
c8=1}if(c6-c9<56){++c7
c6=c2.$1(c7)
c8=0}}c5.push(new A.aY0([c9,c8,c7,44+c8*391,c6]))
c6-=c9}for(u=J.R(w),m=0;m<u.gD(w);){d0=u.h(w,m)
t=c5[m].a
a1=c1.$1(t[2])
g0.a=a1
b8=t[3]
d1=t[4]
s=b8+8
t="0.02 0.16 0.37 RG 2 w [2 4] 0 d "+A.n(f.$1(s))+" "+A.n(f.$1(d1-6))+" m "+A.n(f.$1(s))+" "+A.n(f.$1(d1-t[0]+16))+" l S [] 0 d\n"
a1.a+=t;++m
a4.$3(s,d1-14,B.m.q(m))
s=J.R(d0)
d2=g1.$1(s.h(d0,"titulo"))
t=d2.length
if(t>34)d3=10
else d3=t>26?11:12
d4=B.k.K(t*d3*0.62+28,90,319)
t=g0.a
r=A.n(d.$5(b8+30,d1-30,d4,26,f3))+"\n"
t.a+=r
r=g0.a
t=A.n(e.$6(d2,b8+44,d1-21,d3,!0,f4))+"\n"
r.a+=t
d5=d1-48
d6=C.Vv(d0)
if(d6.length!==0){t=g0.a
r=A.n(e.$6(d6,b8+34,d5,13,!0,f5))+"\n"
t.a+=r
d5-=17}d7=g1.$1(s.h(d0,"resumo"))
if(d7.length!==0){for(t=C.a4O(d7,54),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.J)(t),++b7){d8=t[b7]
p=g0.a
o=A.n(e.$6(d8,q,d5,10,!1,f8))+"\n"
p.a+=o
d5-=11}d5-=5}for(t=c3.$1(d0),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.J)(t),++b7)for(p=C.a4O("- "+t[b7],56),o=p.length,d9=0;d9<p.length;p.length===o||(0,A.J)(p),++d9){e0=p[d9]
n=g0.a
e1=A.n(e.$6(e0,q,d5,10,!1,f8))+"\n"
n.a+=e1
d5-=11.5}e2=g1.$1(s.h(d0,"nota"))
if(e2.length!==0){d5-=4
t=g0.a
s=A.n(d.$5(q,d5-4,64,15,"1.00 0.83 0.00"))+"\n"
t.a+=s
s=g0.a
t=A.n(e.$6("Atencao!",b8+42,d5,9,!0,f3))+"\n"
s.a+=t
d5-=16
for(t=C.a4O(e2,58),s=t.length,b7=0;b7<t.length;t.length===s||(0,A.J)(t),++b7){e0=t[b7]
r=g0.a
p=A.n(e.$6(e0,q,d5,10,!1,f3))+"\n"
r.a+=p
d5-=11}}}e3=g4.length!==0?g4:g1.$1(g3.h(0,"fonte"))
e4=c0.length
for(w=""+e4,u=e3.length!==0,t="Fonte: "+e3,e5=0;e5<e4;){a1=c0[e5]
g0.a=a1
if(u){s=A.n(e.$6(t,44,38,8,!1,f9))+"\n"
a1.a+=s}s=g0.a;++e5
r=A.n(e.$6("Estudos Juridicos - Mapas Mentais - pagina "+e5+" de "+w,44,26,8,!1,f9))+"\n"
s.a+=r}g0.a=b9
e6=g?"/XObject << /Im1 "+(5+e4*2)+" 0 R >> ":""
u=A.a([],v)
for(m=0;m<e4;++m)u.push(""+(5+m*2)+" 0 R")
w=A.a(["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Kids ["+B.c.a5(u," ")+"] /Count "+w+" >>",y.e,y.j],v)
for(u="<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> "+e6+">> /Contents ",e5=0;e5<e4;++e5){t=c0[e5].a
B.c.v(w,A.a([u+(6+e5*2)+" 0 R >>","<< /Length "+B.fy.bL(t.charCodeAt(0)==0?t:t).length+" >>\nstream\n"+c0[e5].q(0)+"endstream"],v))}if(g)w.push("<< /Type /XObject /Subtype /Image /Width "+h.b+" /Height "+h.a+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+g6.length+" >>\nstream\n"+B.kr.ct(0,g6)+"\nendstream")
e7=new A.CV($.xI())
e8=new C.dPB(e7)
e8.$1("%PDF-1.4\n")
e9=A.a([],x.X)
for(m=0;m<w.length;m=l){e9.push(e7.gD(0))
l=m+1
e8.$1(""+l+" 0 obj\n"+w[m]+"\nendobj\n")}f0=e7.gD(0)
e8.$1("xref\n0 "+(w.length+1)+"\n")
e8.$1("0000000000 65535 f \n")
for(v=e9.length,b7=0;b7<e9.length;e9.length===v||(0,A.J)(e9),++b7)e8.$1(B.b.aO(B.m.q(e9[b7]),10,"0")+" 00000 n \n")
e8.$1("trailer\n<< /Size "+(w.length+1)+" /Root 1 0 R >>\nstartxref\n"+f0+"\n%%EOF\n")
return e7.qd()},
e_n:function e_n(d){this.a=d},
e_u:function e_u(){},
e_p:function e_p(d){this.a=d},
e_q:function e_q(){},
e_s:function e_s(d){this.a=d},
e_t:function e_t(){},
e_r:function e_r(d,e,f){this.a=d
this.b=e
this.c=f},
e_o:function e_o(d){this.a=d},
dYW:function dYW(){},
dYX:function dYX(d){this.a=d},
dPP:function dPP(){},
dPF:function dPF(d){this.a=d},
dPG:function dPG(){},
dPz:function dPz(d){this.a=d},
dPH:function dPH(){},
dPN:function dPN(d){this.a=d},
dPK:function dPK(d){this.a=d},
dPy:function dPy(d){this.a=d},
dPw:function dPw(d,e,f){this.a=d
this.b=e
this.c=f},
dPL:function dPL(d,e,f){this.a=d
this.b=e
this.c=f},
dPM:function dPM(d,e,f){this.a=d
this.b=e
this.c=f},
dPE:function dPE(d,e){this.a=d
this.b=e},
dPx:function dPx(d,e,f){this.a=d
this.b=e
this.c=f},
dPJ:function dPJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dPI:function dPI(d,e,f){this.a=d
this.b=e
this.c=f},
dPu:function dPu(d,e,f){this.a=d
this.b=e
this.c=f},
dPA:function dPA(d,e,f){this.a=d
this.b=e
this.c=f},
dPs:function dPs(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dPv:function dPv(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dPO:function dPO(){},
dPC:function dPC(d){this.a=d},
dPD:function dPD(){},
dPt:function dPt(d,e){this.a=d
this.b=e},
dPB:function dPB(d){this.a=d},
e2(d){var w=d==null?null:B.b.p(J.a_(d))
return w==null?"":w},
e2b(d){var w,v,u,t,s,r,q,p,o,n="Toque para abrir o detalhe deste ramo.",m=J.R(d),l=C.e2(m.h(d,"resumo"))
if(l.length!==0)return l
w=C.e2(m.h(d,"titulo"))
v=A.V(", parte \\d+$",!0,!1,!1,!1)
switch(B.b.p(A.a5(w,v,"")).toLowerCase()){case"como ler este artigo":w="Rota curta para n\xe3o perder sujeito, condi\xe7\xe3o e consequ\xeancia."
break
case"n\xe3o confunda":w="O erro de leitura mais comum neste tema."
break
case"pegadinhas da banca":w="A troca que a banca faz para derrubar a quest\xe3o."
break
case"aten\xe7\xe3o":w="O cuidado final antes de fechar o tema."
break
case"localiza\xe7\xe3o":w="O lugar deste tema dentro do material."
break
default:w=""
break}if(w.length!==0)return w
u=m.h(d,"itens")
if(x.j.b(u)){m=J.bI(u,C.eci(),x.N).bI(0,new C.e2c())
t=A.I(m,m.$ti.i("L.E"))}else t=B.t
if(t.length===0)return n
m=B.c.gN(t)
w=A.V("^(I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII|XIII|XIV|XV|XVI|XVII|XVIII|XIX|XX|XXI|XXII|XXIII|XXIV|XXV|XXVI|XXVII|XXVIII|XXIX|XXX)\\s*-\\s*",!0,!1,!1,!1)
m=A.a5(m,w,"")
w=A.V("^\xa7\\s*\\d+\xba(?:-[A-Z])?\\s*",!0,!1,!1,!1)
s=B.b.p(A.a5(m,w,""))
for(r=0;r<3;++r){q=B.b.ca(s,D.ctW[r])
if(q>=35&&q<=118){p=B.b.p(B.b.Z(s,0,q))
s=p
break}}if(s.length>118){m=B.b.dv(s,A.V("\\s+",!0,!1,!1,!1))
s=A.bX(m,0,A.cv(16,"count",x.S),A.a3(m).c).a5(0," ")
m=A.V("[,;:]+$",!0,!1,!1,!1)
s=A.a5(s,m,"")}if(s.length===0)return n
o=s[0].toUpperCase()+B.b.aw(s,1)
return B.b.cT(o,".")?o:o+"."},
eQB(d){return C.e8p(d)},
e8p(d){var w,v,u,t,s,r,q,p,o,n="titulo",m="fonte",l=x.N,k=x.z,j=A.K(l,k),i=J.R(d),h=i.h(d,"conteudo"),g=x.f
if(g.b(h))j=J.cL(h,l,k)
else if(typeof h=="string"&&h.length!==0)try{w=B.R.bw(0,h,null)
if(g.b(w))j=J.cL(w,l,k)}catch(t){v=A.a2(t)
u=A.ak(t)}l=C.e2(i.h(d,"id"))
k=C.e2(i.h(d,"tipo")).length===0?"mapa_mental":C.e2(i.h(d,"tipo"))
g=C.e2(i.h(d,"categoria"))
s=C.e2(i.h(d,"item_key"))
r=C.e2(i.h(d,"item_label"))
q=C.e2(i.h(d,n)).length===0?C.e2(J.v(j,n)):C.e2(i.h(d,n))
p=j
o=C.e2(i.h(d,m)).length===0?C.e2(J.v(j,m)):C.e2(i.h(d,m))
return new C.iN(l,k,g,s,r,q,p,o,M.a5a(i.h(d,"views")))},
b63(d){var w,v,u,t,s,r=A.K(x.N,x.d)
for(w=J.d2(d),v=w.gU(d);v.t();){u=v.gC(v)
t=u.b
if(t==="mapa_mental")continue
J.bp(r.bv(0,u.d,new C.dUg()),t,u.r)}v=A.a([],x.B)
for(w=w.gU(d);w.t();){u=w.gC(w)
if(u.b==="mapa_mental"){t=u.r
s=r.h(0,u.d)
v.push(u.aSr(C.esL(t,s==null?W.vL:s)))}else v.push(u)}return v},
b64(d){var w=0,v=A.m(x.v),u,t,s,r,q,p,o,n,m
var $async$b64=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:m=A.K(x.N,x.d)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.J)(d),++s){r=d[s]
q=r.b
if(q==="mapa_mental")continue
J.bp(m.bv(0,r.d,new C.dUf()),q,r.r)}p=A.a([],x.B)
t=d.length,q=x.H,o=0,s=0
case 3:if(!(s<d.length)){w=5
break}r=d[s]
if(r.b==="mapa_mental"){n=m.h(0,r.d)
if(n==null)n=W.vL
n=r.aSr(C.esL(r.r,n))}else n=r
p.push(n);++o
w=o>=200?6:7
break
case 6:w=8
return A.b(A.fO(B.a_,null,q),$async$b64)
case 8:o=0
case 7:case 4:d.length===t||(0,A.J)(d),++s
w=3
break
case 5:u=p
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$b64,v)},
ecd(d){var w=B.b.cD(B.b.p(d),A.V("^Estatuto\\s+(da\\s+Pessoa\\s+com\\s+C\xe2ncer|da\\s+Pessoa\\s+com\\s+Defici\xeancia|da\\s+Crian\xe7a\\s+e\\s+do\\s+Adolescente|da\\s+Igualdade\\s+Racial|Nacional\\s+da\\s+Microempresa|do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),"")
if(B.b.k(d.toLowerCase(),"crian\xe7a"))return"Crian\xe7a e Adolescente"
if(B.b.k(d.toLowerCase(),"defici\xeancia"))return"Pessoa com Defici\xeancia"
if(B.b.k(d.toLowerCase(),"c\xe2ncer"))return"Pessoa com C\xe2ncer"
if(B.b.k(d.toLowerCase(),"igualdade"))return"Igualdade Racial"
if(B.b.k(d.toLowerCase(),"microempresa"))return"Microempresa"
w=B.b.p(B.b.cD(B.b.cD(B.b.cD(w,A.V("^Direito\\s+Processual\\s+Civil",!1,!1,!1,!1),"Processo Civil"),A.V("^Direito\\s+Processual\\s+Penal",!1,!1,!1,!1),"Processo Penal"),A.V("^Direito\\s+(do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),""))
return w.length===0?d:w},
Vn(d,e,f){var w,v,u=B.b.cD(B.b.p(e),A.V("^art\\.?\\s*",!1,!1,!1,!1),"")
if(u.length===0)return d.a
w=f==="tema"?"tema":"art"
v=E.dC(u)
return d.a+"#"+w+"-"+A.a5(v," ","-")},
b6s(d){var w,v=B.b.dv(d.e,A.V("\\s*[\xb7\u203a>]\\s*",!0,!1,!1,!1))
v=new A.ab(v,new C.dVL(),A.a3(v).i("ab<1,c>")).bI(0,new C.dVM())
w=A.I(v,v.$ti.i("L.E"))
v=d.f
if(v.length!==0&&!B.c.k(w,v))w.push(v)
if(w.length===0)return v
return B.c.a5(w," \u203a ")},
f6P(d,e){var w,v,u,t,s=new C.e0B(),r=D.pN.h(0,B.b.p(e))
r=r==null?null:r.a[0]
w=s.$1(r==null?e:r)
r=C.b6s(d)
v=s.$1(A.a5(r," \u203a "," - "))
if(v.length===0)v=s.$1(d.f)
if(v.length===0)v="Mapa Jur\xeddico"
u=w.length===0?"Mapa Mental":w
if(!B.b.cT(v.toLowerCase(),u.toLowerCase()))v=v+" - "+u
if(v.length>180){t=" - "+u
v=B.b.G4(B.b.Z(v,0,180-t.length))+t}return v+".pdf"},
esP(d){var w,v=B.b.p(d.b)
if(v.length!==0){w=A.V("\\d",!0,!1,!1,!1)
w=!w.b.test(v)}else w=!0
if(w)return!1
w=A.V("^(parte|livro|t[i\xed]tulo|cap[i\xed]tulo|se[\xe7c][\xe3a]o|subse[\xe7c][\xe3a]o|disposi)",!1,!1,!1,!1)
return!w.b.test(v)},
euU(d){var w=E.dC(B.b.p(d))
if(B.b.R(w,"parte"))return 0
if(B.b.R(w,"livro"))return 1
if(B.b.R(w,"titulo"))return 2
if(B.b.R(w,"capitulo"))return 3
if(B.b.R(w,"subsecao"))return 5
if(B.b.R(w,"secao"))return 4
if(B.b.R(w,"anexo"))return 0
return null},
eZg(d,e){var w,v,u=d.toUpperCase()
if(D.dRD.k(0,u))return u
w=A.V("^[IVXLCDM]+$",!0,!1,!1,!1)
if(w.b.test(u)&&d===u&&d.length<=6)return u
v=d.toLowerCase()
if(!e&&D.dSa.k(0,v))return v
if(v.length===0)return d
return v[0].toUpperCase()+B.b.aw(v,1)},
est(d){var w,v=B.b.dv(B.b.p(d),A.V("\\s+",!0,!1,!1,!1)),u=A.a([],x.s)
for(w=0;w<v.length;++w)u.push(C.eZg(v[w],w===0))
return B.c.a5(u," ")},
f9V(d){var w,v,u,t=d.b,s=C.est(B.b.p(t)),r=B.b.p(d.d)
if(r.length===0){w=new A.ab(A.a(d.c.split("\n"),x.s),new C.e2i(),x.e).bI(0,new C.e2j())
v=A.I(w,w.$ti.i("L.E"))
if(v.length>1)r=B.c.a5(B.c.ft(v,1)," ")}w=A.V("\\s+",!0,!1,!1,!1)
r=B.b.p(A.a5(r,w," "))
if(r.length===0||E.dC(r)===E.dC(t))return s
u=r===r.toUpperCase()?C.est(r):r
return s+" \xb7 "+u},
f0U(d){var w,v,u,t,s,r,q,p=A.a([],x.ek),o=A.a([],x.I)
for(w=d.length,v=x.bY,u=p.$flags|0,t=0;t<d.length;d.length===w||(0,A.J)(d),++t){s=d[t]
r=s.b
q=C.euU(r)
if(q!=null&&!C.esP(s)){u&1&&A.bt(p,16)
B.c.al2(p,new C.dUw(q),!0)
p.push(new A.X(q,C.f9V(s)))
continue}if(!C.esP(s))continue
o.push(s.f.length!==0?s:new C.pI(s.a,r,s.c,s.d,s.e,new A.ab(p,new C.dUx(),v).a5(0," \u203a "),s.r))}return o},
etW(d,e){var w,v=E.dC(e)
if(v.length===0)return d
w=A.a3(d).i("W<1>")
w=A.I(new A.W(d,new C.dY7(v),w),w.i("L.E"))
return w},
faK(d,e){var w=A.I(d,x.L)
B.c.bg(w,new C.e3k(new C.e3l(A.dk(e))))
return A.bX(w,0,A.cv(15,"count",x.S),A.a3(w).c).bA(0)},
ebc(d){var w,v=E.dC(d)
A:{if("teoria geral do direito"===v||"teoria e filosofia do direito"===v||"filosofia do direito"===v){w="Teoria E Filosofia Do Direito"
break A}if("direito internacional"===v){w="Direito Internacional Privado"
break A}w=d
break A}return w},
Nl(){var w,v
try{w=$.b4().b
w===$&&A.e()
return w}catch(v){return null}},
etb(d,e,f,g){var w
if(g==="constituicao")return"constituicoes"
if(g==="codigo")return"codigos"
if(g==="oab")return"oab"
if(g==="estatuto"||B.b.R(f,"Estatuto"))return"estatutos"
if(B.Td.k(0,e))return"leis_penais"
w=A.V("^LC\\b|Lei Complementar",!1,!1,!1,!1)
if(w.b.test(d))return"complementares"
if(B.b.R(d,"Decreto-Lei"))return"decretos_leis"
if(B.b.R(d,"Decreto"))return"decretos"
if(B.Tf.k(0,e))return"leis_especiais"
return"ordinarias"},
b6B(){var w=0,v=A.m(x.b),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$b6B=A.i(function(b6,b7){if(b6===1){s.push(b7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.Wv("mapas/leis_catalogo_reserva.json"),$async$b6B)
case 3:b2=b7
b3=b2==null||b2.length===0?K.bd:J.dE(x.j.a(B.R.bw(0,b2,null)),x.P)
b4=A.a([],x.A)
for(f=J.ag(b3);f.t();){e=f.gC(f)
d=J.R(e)
a0=d.h(e,"id")
a0=a0==null?null:B.b.p(J.a_(a0))
if(a0==null)a0=""
a1=d.h(e,"nome")
a1=a1==null?null:B.b.p(J.a_(a1))
if(a1==null)a1=""
a2=d.h(e,"descricao")
a2=a2==null?null:B.b.p(J.a_(a2))
if(a2==null)a2=""
a3=d.h(e,"tipo")
a3=a3==null?null:B.b.p(J.a_(a3))
a4=C.etb(a2,a0,a1,a3==null?"":a3)
a0=d.h(e,"id")
a0=a0==null?null:B.b.p(J.a_(a0))
if(a0==null)a0=""
a1=d.h(e,"nome")
a1=a1==null?null:B.b.p(J.a_(a1))
if(a1==null)a1=""
a2=d.h(e,"sigla")
a2=a2==null?null:B.b.p(J.a_(a2))
if(a2==null)a2=""
a3=d.h(e,"descricao")
a3=a3==null?null:B.b.p(J.a_(a3))
if(a3==null)a3=""
a5=d.h(e,"nome")
a5=a5==null?null:B.b.p(J.a_(a5))
if(a5==null)a5=""
a6=d.h(e,"sigla")
a6=a6==null?null:B.b.p(J.a_(a6))
if(a6==null)a6=""
a7=d.h(e,"descricao")
a7=a7==null?null:B.b.p(J.a_(a7))
if(a7==null)a7=""
a8=d.h(e,"id")
a8=a8==null?null:B.b.p(J.a_(a8))
if(a8==null)a8=""
e=d.h(e,"tabela")
e=e==null?null:B.b.p(J.a_(e))
if(e==null)e=""
J.be(b4,new C.iI("lei:"+a0,a1,a4,a2+" \xb7 "+a3,a5+" ("+a6+") \xb7 "+a7+". Legisla\xe7\xe3o brasileira vigente.","",a8,e,""))}r=C.Nl()
w=r!=null?4:5
break
case 4:t=7
w=10
return A.b(r.a1("vade_mecum_leis").aB(0,"id, nome, slug").bi(0,"nome",!0).co(500).aH(0,B.bh),$async$b6B)
case 10:q=b7
f=x.N
e=x.P
p=A.K(f,e)
o=A.K(f,e)
for(f=J.dE(q,e),d=A.M(f),f=new A.ba(f,f.gD(f),d.i("ba<b7.E>")),d=d.i("b7.E");f.t();){a0=f.d
n=a0==null?d.a(a0):a0
a0=J.v(n,"slug")
a0=a0==null?null:B.b.p(J.a_(a0))
J.bp(p,E.dC(a0==null?"":a0),n)
a0=J.v(n,"nome")
a0=a0==null?null:B.b.p(J.a_(a0))
J.bp(o,E.dC(a0==null?"":a0),n)}for(m=0;m<J.aq(b4);++m){n=J.v(p,E.dC(J.v(b4,m).r))
l=n==null?J.v(o,E.dC(J.v(b4,m).b)):n
if(l!=null){f=m
d=J.v(b4,m)
a0=J.v(l,"id")
a0=a0==null?null:B.b.p(J.a_(a0))
if(a0==null)a0=""
J.bp(b4,f,new C.iI(d.a,d.b,d.c,d.d,d.e,a0,d.r,d.w,d.x))}}f=b4
k=new A.ab(f,new C.dWe(),A.a3(f).i("ab<1,c>")).di(0)
f=b4
j=new A.ab(f,new C.dWf(),A.a3(f).i("ab<1,c>")).di(0)
for(f=J.dE(q,e),e=A.M(f),f=new A.ba(f,f.gD(f),e.i("ba<b7.E>")),e=e.i("b7.E");f.t();){d=f.d
i=d==null?e.a(d):d
d=J.v(i,"nome")
a9=d==null?null:B.b.p(J.a_(d))
h=a9==null?"":a9
d=J.v(i,"slug")
d=d==null?null:B.b.p(J.a_(d))
if((d==null?"":d).length===0){d=E.dC(h)
b0=A.a5(d," ","-")}else{d=J.v(i,"slug")
d=d==null?null:B.b.p(J.a_(d))
b0=d==null?"":d}g=b0
if(J.aq(h)===0||J.lk(k,E.dC(h))||J.lk(j,E.dC(g)))continue
J.be(k,E.dC(h))
J.be(j,E.dC(g))
d=A.n(g)
a0=A.n(h)
a1=C.etb("",g,h,"")
a2=J.v(i,"id")
a2=a2==null?null:B.b.p(J.a_(a2))
if(a2==null)a2=""
J.be(b4,new C.iI("lei:"+d,h,a1,"Lei do Vade Mecum",a0+". Legisla\xe7\xe3o brasileira vigente.",a2,g,"",""))}t=2
w=9
break
case 7:t=6
b5=s.pop()
w=9
break
case 6:w=2
break
case 9:case 5:u=b4
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b6B,v)},
fbk(d){var w,v=A.V("\\s+",!0,!1,!1,!1),u=B.b.cD(B.b.p(A.a5(d,v," ")),A.V("^Art(?:igo)?\\.?\\s*\\d+(?:[.-][A-Za-z0-9]+)*\\s*[\xba\xb0o]?\\s*\\.?\\s*[-\u2013\u2014]?\\s*",!1,!1,!1,!1),"")
v=A.V("\\s*\\((?:Reda\xe7\xe3o dada|Inclu\xedd[oa]|Acrescid[oa]|Revogad[oa]|Alterad[oa]|Vide|Regulamento|Nova reda\xe7\xe3o|Renumerad[oa])[^)]*\\)",!1,!1,!1,!1)
u=B.b.p(B.b.cD(A.a5(u,v,""),A.V("^[\\s\xba\xb0\xaa.\\-\u2013\u2014:;\xb7\u2022|/\\\\]+",!0,!1,!1,!1),""))
if(u.length===0){w=A.V("\\((?:Revogad[oa]|Vetad[oa])[^)]*\\)",!1,!1,!1,!1).bs(d)
if(w!=null){v=w.b[0]
v.toString
return v}}return u},
b6x(d){return C.f1M(d)},
f1M(d){var w=0,v=A.m(x.Q),u,t=2,s=[],r=[],q,p,o,n,m,l,k
var $async$b6x=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=d.r
l=m.length!==0?m:d.a
k=$.e9J.h(0,l)
if(k!=null){p=$.eq0.h(0,l)
if((p==null||new A.aL(Date.now(),0,!1).cL(p).a>18e8)&&!$.aub.W(0,l)){q=C.auc(d)
$.aub.n(0,l,q)
q.bU(new C.dVV(k)).fe(new C.dVW(l))}u=k
w=1
break}q=$.aub.bv(0,l,new C.dVX(d))
t=3
w=6
return A.b(q,$async$b6x)
case 6:o=f
u=o
r=[1]
w=4
break
r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
o=$.aub.h(0,l)
n=q
if(o==null?n==null:o===n)$.aub.H(0,l)
w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b6x,v)},
auc(a4){var w=0,v=A.m(x.Q),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$auc=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0=a4.r
a1=B.b.p(a0)
a2=A.V("^[a-z0-9_-]+$",!0,!1,!1,!1)
if(!a2.b.test(a1)){u=D.vz
w=1
break}w=3
return A.b(Au.Df(a4.b,a1,a4.w),$async$auc)
case 3:r=a6
w=J.bE(r)?4:5
break
case 4:t=7
w=10
return A.b($.oK().ux("assets/leis/"+A.n(a1)+".json"),$async$auc)
case 10:q=a6
p=B.R.bw(0,q,null)
o=x.f.b(p)?J.v(p,"artigos"):null
a2=x.j
if(a2.b(o)){n=A.a([],x.t)
for(m=0,l=x.N,k=x.z;m<J.aq(o);++m)if(a2.b(J.v(o,m))&&J.aq(a2.a(J.v(o,m)))>=3)J.be(n,A.a6(["id",A.n(a1)+"-"+A.n(m),"numero",A.n(J.v(a2.a(J.v(o,m)),0)),"epigrafe",A.n(J.v(a2.a(J.v(o,m)),1)),"texto",A.n(J.v(a2.a(J.v(o,m)),2)),"ordem",m,"capitulo",""],l,k))
r=n}t=2
w=9
break
case 7:t=6
a3=s.pop()
r=K.bd
w=9
break
case 6:w=2
break
case 9:case 5:i=A.a([],x.I)
for(m=0;m<J.aq(r);++m){h=J.v(r,m)
n=J.R(h)
a2=n.h(h,"texto")
g=a2==null?null:B.b.p(J.a_(a2))
if(g==null)g=""
a2=n.h(h,"numero")
a2=a2==null?null:B.b.p(J.a_(a2))
f=C.f6T(a2==null?"":a2,g)
a2=C.euU(f)==null
l=A.V("^\\d",!0,!1,!1,!1)
if(!l.b.test(f)&&a2||g.length===0)continue
a2=n.h(h,"id")
a2=a2==null?null:B.b.p(J.a_(a2))
if((a2==null?"":a2).length===0)a2=A.n(a1)+"-"+f
else{a2=n.h(h,"id")
a2=a2==null?null:B.b.p(J.a_(a2))
if(a2==null)a2=""}l=n.h(h,"epigrafe")
l=l==null?null:B.b.p(J.a_(l))
if(l==null)l=""
k=M.a5a(n.h(h,"ordem"))===0?m:M.a5a(n.h(h,"ordem"))
e=n.h(h,"capitulo")
e=e==null?null:B.b.p(J.a_(e))
if(e==null)e=""
n=n.h(h,"epigrafe")
n=n==null?null:B.b.p(J.a_(n))
if(n==null)n=""
i.push(new C.pI(a2,f,g,l,k,e,E.dC("art "+f+" "+n+" "+g)))}d=C.f0U(i)
if(d.length!==0){n=a0.length!==0
$.e9J.n(0,n?a0:a4.a,d)
n=n?a0:a4.a
$.eq0.n(0,n,new A.aL(Date.now(),0,!1))}u=d
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$auc,v)},
f6T(d,e){var w=A.V("^Art\\.?\\s*(\\d+)\\s*[\xba\xb0o]?\\s*(?:-([A-Za-z]))?\\s*\\.?\\s*(?:-([A-Za-z]))?(?=[\\s.:\\-]|$)",!0,!1,!1,!1).bs(B.b.p(e)),v=w==null,u=v?null:w.b[2],t=x.eJ,s=A.I(new A.ea(A.a([u,v?null:w.b[3]],x.d4),t),t.i("L.E"))
if(!v&&s.length!==0)return A.n(w.b[1])+"-"+new A.ab(s,new C.e0R(),A.a3(s).i("ab<1,c>")).a5(0,"-")
return B.b.p(d)},
dWK(d){return C.f20(d)},
f20(d){var w=0,v=A.m(x.N),u,t=2,s=[],r,q,p,o,n,m,l
var $async$dWK=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=C.Nl()
if(m==null||d.length===0){u=""
w=1
break}t=4
w=7
return A.b(m.a1("vade_mecum_artigos").aB(0,"texto").ab("id",d).ew().aH(0,B.fg),$async$dWK)
case 7:r=f
o=r
o=C.e2(o==null?null:J.v(o,"texto"))
u=o
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
q=A.a2(l)
p=A.ak(l)
u=""
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dWK,v)},
euY(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h="item_key",g="item_label",f=J.R(d),e=f.h(d,"conteudo")
if(typeof e=="string"&&e.length!==0)try{e=B.R.bw(0,e,null)}catch(w){e=null}v=x.N
u=x.z
t=x.f.b(e)?A.bV(e,v,u):A.K(v,u)
for(s=0;s<5;++s){r=D.cUa[s]
if(f.h(d,r)!=null&&t.h(0,r)==null)t.n(0,r,f.h(d,r))}q=C.e2(f.h(d,h)).length!==0?C.e2(f.h(d,h)):C.e2(f.h(d,"chave"))
if(q.length===0){p=C.e2(f.h(d,"lei_slug"))
o=C.e2(f.h(d,"artigo_numero"))
if(p.length!==0&&o.length!==0){n=E.dC(o)
q="lei:"+p+"#art-"+A.a5(n," ","-")}}if(q.length===0||t.a===0)return null
n=C.e2(f.h(d,"id"))
if(C.e2(f.h(d,"tipo")).length!==0)m=C.e2(f.h(d,"tipo"))
else m=C.e2(f.h(d,"formato")).length!==0?C.e2(f.h(d,"formato")):"mapa_mental"
l=C.e2(f.h(d,"categoria"))
k=C.e2(f.h(d,g)).length!==0?C.e2(f.h(d,g)):C.e2(f.h(d,"label"))
j=C.e2(f.h(d,"titulo"))
i=C.e2(f.h(d,"fonte"))
f=f.h(d,"views")
return A.a6(["id",n,"tipo",m,"categoria",l,"item_key",q,"item_label",k,"titulo",j,"conteudo",t,"fonte",i,"views",f==null?0:f],v,u)},
edi(d){var w,v,u=A.a([],x.B)
for(w=J.ag(d);w.t();){v=C.euY(w.gC(w))
if(v!=null)u.push(C.e8p(v))}w=x.cb
u=A.I(new A.W(u,new C.e3Q(),w),w.i("L.E"))
return u},
b6H(){var w=0,v=A.m(x.v),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$b6H=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=C.Nl()
if(k==null){u=D.FV
w=1
break}t=4
r=A.a([],x.t)
m=x.P
case 7:w=9
return A.b(k.a1("visuais_juridicos").aB(0,y.o).bi(0,"created_at",!1).cO(J.aq(r),J.aq(r)+999).aH(0,B.f1),$async$b6H)
case 9:q=e
p=J.dE(q,m)
if(J.aq(p)===0){w=8
break}J.ef(r,p)
if(J.aq(p)<1000){w=8
break}w=7
break
case 8:m=r
m=new A.ab(m,C.euH(),A.a3(m).i("ab<1,iN>")).bI(0,new C.dWw())
m=A.I(m,m.$ti.i("L.E"))
w=10
return A.b(C.b64(m),$async$b6H)
case 10:m=e
u=m
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
o=A.a2(j)
n=A.ak(j)
u=D.FV
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b6H,v)},
erv(d){var w=x.N,v=x.z
return x.f.b(d)?J.mG(d,new C.dRx(),w,v):A.K(w,v)},
dW6(){return C.f1P()},
f1P(){var w=0,v=A.m(x.E),u,t,s,r,q,p,o
var $async$dW6=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:p={}
o=C.Nl()
if(o==null){u=D.bpp
w=1
break}t=o.gaP().e.a
s=t==null?null:t.r
t=x.s
p.a=A.a([],t)
p.b=A.a([],t)
r=A.a([],t)
p.c=A.a([],x.F)
q=A.K(x.N,x.P)
t=new C.dWb(p,s,o,q)
w=3
return A.b(A.er(A.a([t.$3("mapas_favoritos","updated_at",!0),t.$3("mapas_recentes","aberto_em",!1),new C.dW9(o,r,q).$0(),new C.dWa(p,o).$0()],x.fG),!1,x.H),$async$dW6)
case 3:u=new C.a9Z(p.a,p.b,q,r,p.c)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dW6,v)},
b72(d,e,f){return C.f51(d,e,f)},
f51(d,e,f){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$b72=A.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=C.Nl()
n=o
if(n==null)q=null
else{n=n.gaP().e.a
q=n==null?null:n.r}r=q
if(o==null||r==null||d.length===0){w=1
break}t=4
w=f?7:9
break
case 7:w=10
return A.b(o.a1("mapas_favoritos").hD(A.a6(["user_id",r.a,"chave",d,"metadados",e,"updated_at",new A.aL(Date.now(),0,!1).d5().cc()],x.N,x.K),"user_id,chave").aH(0,B.fg),$async$b72)
case 10:w=8
break
case 9:w=11
return A.b(o.a1("mapas_favoritos").hw(0).ab("user_id",r.a).ab("chave",d).aH(0,B.fg),$async$b72)
case 11:case 8:t=2
w=6
break
case 4:t=3
m=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b72,v)},
e20(d,e){return C.f8f(d,e)},
f8f(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$e20=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=C.Nl()
n=o
if(n==null)q=null
else{n=n.gaP().e.a
q=n==null?null:n.r}r=q
if(o==null||r==null||d.length===0){w=1
break}t=4
w=7
return A.b(o.a1("mapas_recentes").hD(A.a6(["user_id",r.a,"chave",d,"metadados",e,"aberto_em",new A.aL(Date.now(),0,!1).d5().cc()],x.N,x.K),"user_id,chave").aH(0,B.fg),$async$e20)
case 7:t=2
w=6
break
case 4:t=3
m=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$e20,v)},
et9(){var w,v,u=$.a4N
if(u!=null){w=$.eq2
if(w==null||new A.aL(Date.now(),0,!1).cL(w).a>18e8){$.a4N=null
C.et9().b8(new C.dWx(u),x.a).bU(new C.dWy(u))}return u}v=$.a4N=new C.dWz().$0()
return v},
f2A(d){var w=A.a3(d),v=w.i("eU<1,c>")
return A.cs(new A.eU(new A.W(d,new C.dXe(),w.i("W<1>")),new C.dXf(),v),v.i("L.E")).a},
V6(d,e){var w=0,v=A.m(x.v),u,t,s,r,q,p
var $async$V6=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:r="mapas_conteudo/"+d
w=3
return A.b(A1.DY(r),$async$V6)
case 3:q=g
w=x.j.b(q)&&J.c5(q)?4:5
break
case 4:w=6
return A.b(A.Ww("supabase:"+r,Bc.MM),$async$V6)
case 6:if(g)C.Vk(d,"",50).b8(new C.dRm(d),x.a).bU(new C.dRn())
r=J.fr(q,x.f)
u=C.edi(A.eQ(r,new C.dRo(),r.$ti.i("L.E"),x.P))
w=1
break
case 5:w=7
return A.b(C.Vk(d,"",50),$async$V6)
case 7:t=g
w=J.bE(t)&&B.b.p(e).length!==0?8:9
break
case 8:p=J
w=10
return A.b(C.Vk("",B.b.p(e).toLowerCase(),5000),$async$V6)
case 10:s=p.bK(g,new C.dRp(d))
t=A.I(s,s.$ti.i("L.E"))
case 9:w=J.c5(t)?11:12
break
case 11:w=13
return A.b(A1.AG(r,t),$async$V6)
case 13:case 12:u=C.edi(t)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$V6,v)},
b58(d,e,f){return C.eVS(d,e,f)},
eVS(d,e,f){var w=0,v=A.m(x.U),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$b58=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)A:switch(w){case 0:w=3
return A.b(C.V6(d,e),$async$b58)
case 3:h=a1
w=J.bE(h)?4:5
break
case 4:r=C.Nl()
w=r!=null?6:7
break
case 6:t=9
w=12
return A.b(r.a1("visuais_juridicos").aB(0,y.o).ab("item_key",d).bi(0,"created_at",!1).aH(0,B.fg),$async$b58)
case 12:q=a1
n=J.dE(q,x.P)
n=new A.ab(n,C.euH(),A.M(n).i("ab<b7.E,iN>")).bI(0,new C.dOb())
m=A.I(n,n.$ti.i("L.E"))
h=m
t=2
w=11
break
case 9:t=8
g=s.pop()
p=A.a2(g)
o=A.ak(g)
w=11
break
case 8:w=2
break
case 11:case 7:case 5:for(n=C.b63(h),k=n.length,j=0;j<k;++j){i=n[j]
if(i.b==="mapa_mental"){u=i
w=1
break A}}u=null
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b58,v)},
et7(d,e){var w,v=C.Vn(new C.iI("lei:"+B.b.p(d),"","","","","","","",""),e,"artigo"),u=$.b55.h(0,v)
if(u!=null){w=$.eq1.h(0,v)
if(w==null||new A.aL(Date.now(),0,!1).cL(w).a>18e8){$.b55.H(0,v)
C.et7(d,e).bU(new C.dWi())}return u}return $.b55.bv(0,v,new C.dWj(d,e,v))},
b61(d,e,f){var w=0,v=A.m(x.cJ),u,t,s
var $async$b61=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:w=3
return A.b(C.et7(e,f),$async$b61)
case 3:s=h
if(s==null||d.e==null){u=!1
w=1
break}t=A.bm(new C.dTx(s),null,x.H)
w=4
return A.b(A.af(d,!1).al(t),$async$b61)
case 4:u=!0
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$b61,v)},
ei7(d){return new C.Bh(d)},
dZ2(d,e,f,g,h){return C.f4G(d,e,f,g,h)},
f4G(d,e,a0,a1,a2){var w=0,v=A.m(x.m),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$dZ2=A.i(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:g=C.Nl()
if(g==null)throw A.y(D.bpq)
r=g.gaP().e.a
if(r==null)throw A.y(D.bpt)
t=4
l=g.ax
l===$&&A.e()
k=x.N
j=A.a6(["Authorization","Bearer "+r.c],k,k)
w=7
return A.b(l.kw("visual-juridico-gerar",A.a6(["tipo",a2,"categoria",d,"item_key",a0,"item_label",a1,"contexto",e],k,k),j).aH(0,B.MJ),$async$dZ2)
case 7:q=a4
p=q.a
if(typeof p=="string")p=B.R.bw(0,p,null)
l=x.f
if(l.b(p)&&J.v(p,"error")!=null){l=C.ei7(C.e2(J.v(p,"error")))
throw A.y(l)}if(l.b(p)){j=J.v(p,"visual")
i=j==null?p:j}else i=null
o=i
if(!l.b(o))throw A.y(D.bpr)
n=C.e8p(J.cL(o,k,x.z))
l=n.r
if(l.gae(l))throw A.y(D.bps)
l=B.c.gN(C.b63(A.a([n],x.B)))
u=l
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
l=A.a2(f)
if(l instanceof C.Bh)throw f
else{m=l
l=C.ei7("N\xe3o foi poss\xedvel gerar agora. A fun\xe7\xe3o visual-juridico-gerar pode ainda n\xe3o estar publicada no banco novo. Detalhe: "+A.n(m))
throw A.y(l)}w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dZ2,v)},
eOY(){return new C.LA(null)},
ai8:function ai8(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aN_:function aN_(d,e){var _=this
_.e=_.d=$
_.f=!1
_.cr$=d
_.aA$=e
_.c=_.a=null},
c4B:function c4B(d,e){this.a=d
this.b=e},
aqy:function aqy(d){this.a=d},
b1t:function b1t(d,e){var _=this
_.d=$
_.e=!1
_.cr$=d
_.aA$=e
_.c=_.a=null},
dIl:function dIl(d){this.a=d},
dIk:function dIk(d){this.a=d},
e2c:function e2c(){},
a15:function a15(d,e,f){this.c=d
this.d=e
this.a=f},
b24:function b24(d,e){var _=this
_.d=$
_.e=!1
_.cr$=d
_.aA$=e
_.c=_.a=null},
dJZ:function dJZ(d,e){this.a=d
this.b=e},
aUR:function aUR(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
iI:function iI(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
pI:function pI(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
iN:function iN(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
dUg:function dUg(){},
dUf:function dUf(){},
dVL:function dVL(){},
dVM:function dVM(){},
e0B:function e0B(){},
e2i:function e2i(){},
e2j:function e2j(){},
dUw:function dUw(d){this.a=d},
dUx:function dUx(){},
dY7:function dY7(d){this.a=d},
e3l:function e3l(d){this.a=d},
e3k:function e3k(d){this.a=d},
dWe:function dWe(){},
dWf:function dWf(){},
dVV:function dVV(d){this.a=d},
dVW:function dVW(d){this.a=d},
dVX:function dVX(d){this.a=d},
e0R:function e0R(){},
e3Q:function e3Q(){},
dWw:function dWw(){},
aQv:function aQv(d){this.a=d},
aZU:function aZU(d){this.a=d},
aPu:function aPu(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
cc0:function cc0(d){this.a=d},
b2A:function b2A(d,e,f){this.b=d
this.c=e
this.a=f},
dKH:function dKH(d,e){this.a=d
this.b=e},
akg:function akg(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
akh:function akh(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
chT:function chT(d){this.a=d},
chU:function chU(d,e){this.a=d
this.b=e},
chV:function chV(d){this.a=d},
chY:function chY(){},
chW:function chW(d){this.a=d},
chX:function chX(d){this.a=d},
alJ:function alJ(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.a=o},
cug:function cug(){},
cuj:function cuj(){},
cui:function cui(d,e,f){this.a=d
this.b=e
this.c=f},
cuh:function cuh(d,e,f){this.a=d
this.b=e
this.c=f},
cuf:function cuf(){},
cuk:function cuk(d,e,f){this.a=d
this.b=e
this.c=f},
EC:function EC(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a9Z:function a9Z(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dRx:function dRx(){},
dWb:function dWb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dW9:function dW9(d,e,f){this.a=d
this.b=e
this.c=f},
dWa:function dWa(d,e){this.a=d
this.b=e},
dW7:function dW7(){},
dW8:function dW8(){},
dWx:function dWx(d){this.a=d},
dWy:function dWy(d){this.a=d},
dWz:function dWz(){},
dXe:function dXe(){},
dXf:function dXf(){},
dRm:function dRm(d){this.a=d},
dRn:function dRn(){},
dRo:function dRo(){},
dRp:function dRp(d){this.a=d},
dOb:function dOb(){},
dWi:function dWi(){},
dWj:function dWj(d,e,f){this.a=d
this.b=e
this.c=f},
dTx:function dTx(d){this.a=d},
Bh:function Bh(d){this.a=d},
LA:function LA(d){this.a=d},
apY:function apY(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.w=g
_.x=h
_.y=i
_.z=j
_.Q=k
_.as="constituicoes"
_.at="todos"
_.ay=_.ax=""
_.ch=30
_.CW=60
_.cx="todos"
_.cy=null
_.db=""
_.dx=76
_.fr=_.dy=null
_.fx=l
_.fy=m
_.go=n
_.id=!0
_.k1=!1
_.k2=0
_.k3=!1
_.ok=_.k4=null
_.p1=o
_.p2=p
_.c=_.a=null},
do6:function do6(d){this.a=d},
dnJ:function dnJ(){},
dnK:function dnK(){},
dnL:function dnL(){},
dnM:function dnM(){},
dnN:function dnN(){},
dnO:function dnO(d,e,f){this.a=d
this.b=e
this.c=f},
dnP:function dnP(d){this.a=d},
dnQ:function dnQ(){},
dnR:function dnR(){},
dnF:function dnF(d,e){this.a=d
this.b=e},
dnG:function dnG(d){this.a=d},
do7:function do7(){},
dnH:function dnH(){},
dnI:function dnI(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dnu:function dnu(d,e,f){this.a=d
this.b=e
this.c=f},
dns:function dns(d){this.a=d},
dnt:function dnt(d){this.a=d},
don:function don(d,e){this.a=d
this.b=e},
dom:function dom(d){this.a=d},
dnd:function dnd(d,e,f){this.a=d
this.b=e
this.c=f},
dne:function dne(d,e){this.a=d
this.b=e},
dnf:function dnf(d,e){this.a=d
this.b=e},
dng:function dng(d){this.a=d},
dnh:function dnh(){},
dni:function dni(d,e){this.a=d
this.b=e},
dnj:function dnj(d){this.a=d},
dnk:function dnk(d,e){this.a=d
this.b=e},
dnl:function dnl(d,e){this.a=d
this.b=e},
dnm:function dnm(d){this.a=d},
doU:function doU(d){this.a=d},
doV:function doV(d){this.a=d},
doW:function doW(d){this.a=d},
doH:function doH(d){this.a=d},
doI:function doI(d,e,f){this.a=d
this.b=e
this.c=f},
doJ:function doJ(d){this.a=d},
dnn:function dnn(d){this.a=d},
dno:function dno(d,e){this.a=d
this.b=e},
dnW:function dnW(){},
dnX:function dnX(){},
dnY:function dnY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dnV:function dnV(d){this.a=d},
dnE:function dnE(d,e){this.a=d
this.b=e},
dop:function dop(){},
doo:function doo(d){this.a=d},
doX:function doX(d){this.a=d},
doK:function doK(){},
doL:function doL(d,e){this.a=d
this.b=e},
doq:function doq(d){this.a=d},
dor:function dor(d,e){this.a=d
this.b=e},
do5:function do5(){},
dnv:function dnv(d){this.a=d},
dnw:function dnw(d){this.a=d},
dnx:function dnx(d){this.a=d},
dny:function dny(d){this.a=d},
dnA:function dnA(d){this.a=d},
dnz:function dnz(d,e){this.a=d
this.b=e},
dnB:function dnB(d,e){this.a=d
this.b=e},
dot:function dot(){},
dos:function dos(d,e){this.a=d
this.b=e},
dnD:function dnD(d,e){this.a=d
this.b=e},
dnC:function dnC(d,e){this.a=d
this.b=e},
do0:function do0(d){this.a=d},
do_:function do_(d){this.a=d},
dnZ:function dnZ(d,e){this.a=d
this.b=e},
dna:function dna(d,e){this.a=d
this.b=e},
dnb:function dnb(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dn9:function dn9(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dn8:function dn8(d,e,f,g,h,i,j,k,l,m){var _=this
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
dn4:function dn4(d){this.a=d},
dn5:function dn5(d,e){this.a=d
this.b=e},
dn3:function dn3(d,e){this.a=d
this.b=e},
dn7:function dn7(){},
dn6:function dn6(d,e){this.a=d
this.b=e},
dob:function dob(d){this.a=d},
dod:function dod(d,e){this.a=d
this.b=e},
doc:function doc(d,e){this.a=d
this.b=e},
do8:function do8(d,e){this.a=d
this.b=e},
dov:function dov(d,e){this.a=d
this.b=e},
dou:function dou(d,e){this.a=d
this.b=e},
do3:function do3(d,e,f){this.a=d
this.b=e
this.c=f},
do2:function do2(d,e,f){this.a=d
this.b=e
this.c=f},
do4:function do4(d){this.a=d},
do1:function do1(d){this.a=d},
dnU:function dnU(d,e,f){this.a=d
this.b=e
this.c=f},
dnT:function dnT(d,e){this.a=d
this.b=e},
doP:function doP(d){this.a=d},
doQ:function doQ(d){this.a=d},
doR:function doR(d){this.a=d},
doS:function doS(d){this.a=d},
doT:function doT(d){this.a=d},
dn0:function dn0(d,e){this.a=d
this.b=e},
dn1:function dn1(d,e,f){this.a=d
this.b=e
this.c=f},
dn_:function dn_(d){this.a=d},
dn2:function dn2(d){this.a=d},
doi:function doi(d,e){this.a=d
this.b=e},
dnS:function dnS(d,e,f){this.a=d
this.b=e
this.c=f},
dnc:function dnc(d){this.a=d},
doF:function doF(){},
doG:function doG(){},
doO:function doO(d,e,f){this.a=d
this.b=e
this.c=f},
doN:function doN(d){this.a=d},
doM:function doM(d,e){this.a=d
this.b=e},
dok:function dok(){},
dol:function dol(d,e){this.a=d
this.b=e},
doh:function doh(d,e){this.a=d
this.b=e},
dog:function dog(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
doj:function doj(){},
doe:function doe(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dof:function dof(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dnp:function dnp(d){this.a=d},
dnr:function dnr(d,e){this.a=d
this.b=e},
dnq:function dnq(d,e){this.a=d
this.b=e},
dox:function dox(d){this.a=d},
doy:function doy(d,e){this.a=d
this.b=e},
doz:function doz(d,e){this.a=d
this.b=e},
doA:function doA(d,e){this.a=d
this.b=e},
doB:function doB(d,e){this.a=d
this.b=e},
doC:function doC(){},
doD:function doD(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
doE:function doE(d){this.a=d},
dow:function dow(d){this.a=d},
do9:function do9(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
doa:function doa(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
a2X:function a2X(d,e){this.c=d
this.a=e},
Mn:function Mn(d,e){this.c=d
this.a=e},
arp:function arp(d,e){var _=this
_.d=d
_.e=$
_.f=e
_.r=-2
_.y=_.x=_.w=!1
_.z=0
_.Q=null
_.as=$
_.c=_.a=null},
dLI:function dLI(d,e){this.a=d
this.b=e},
dLG:function dLG(d,e){this.a=d
this.b=e},
dM0:function dM0(d){this.a=d},
dM4:function dM4(d){this.a=d},
dM5:function dM5(d,e){this.a=d
this.b=e},
dM6:function dM6(d){this.a=d},
dM7:function dM7(d){this.a=d},
dLH:function dLH(d){this.a=d},
dLU:function dLU(d,e){this.a=d
this.b=e},
dLW:function dLW(d){this.a=d},
dLV:function dLV(){},
dM3:function dM3(){},
dM2:function dM2(d){this.a=d},
dM_:function dM_(d){this.a=d},
dLX:function dLX(d){this.a=d},
dLY:function dLY(d){this.a=d},
dLZ:function dLZ(d){this.a=d},
dM8:function dM8(d,e){this.a=d
this.b=e},
dM9:function dM9(d){this.a=d},
dMa:function dMa(d,e,f){this.a=d
this.b=e
this.c=f},
dMb:function dMb(d){this.a=d},
dMc:function dMc(d,e){this.a=d
this.b=e},
dLT:function dLT(d,e,f){this.a=d
this.b=e
this.c=f},
dLO:function dLO(d,e){this.a=d
this.b=e},
dLP:function dLP(d){this.a=d},
dLL:function dLL(){},
dLM:function dLM(d,e,f){this.a=d
this.b=e
this.c=f},
dLK:function dLK(d,e,f){this.a=d
this.b=e
this.c=f},
dLN:function dLN(d,e,f){this.a=d
this.b=e
this.c=f},
dLS:function dLS(){},
dM1:function dM1(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dLR:function dLR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dLQ:function dLQ(d){this.a=d},
dLJ:function dLJ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
arU:function arU(){},
atM:function atM(){},
atT:function atT(){},
aH4:function aH4(d,e,f,g){var _=this
_.dK$=d
_.aL$=e
_.e1$=f
_.b=_.dy=null
_.c=0
_.y=_.d=null
_.z=!0
_.Q=null
_.as=!1
_.at=null
_.ay=$
_.ch=g
_.CW=!1
_.cx=$
_.cy=!0
_.db=!1
_.dx=$},
aYx:function aYx(){},
aCs:function aCs(d,e,f){this.e=d
this.c=e
this.a=f},
al4:function al4(d,e,f,g,h){var _=this
_.X=d
_.aD=e
_.S$=f
_.dy=g
_.b=_.fy=null
_.c=0
_.y=_.d=null
_.z=!0
_.Q=null
_.as=!1
_.at=null
_.ay=$
_.ch=h
_.CW=!1
_.cx=$
_.cy=!0
_.db=!1
_.dx=$},
aJ_:function aJ_(d,e){this.c=d
this.a=e},
b_k:function b_k(d,e,f){var _=this
_.p1=$
_.p2=d
_.c=_.b=_.a=_.CW=_.ay=null
_.d=$
_.e=e
_.r=_.f=null
_.w=f
_.z=_.y=null
_.Q=!1
_.as=!0
_.at=!1},
Vk(d,e,f){return C.f1o(d,e,f)},
f1o(a5,a6,a7){var w=0,v=A.m(x.fO),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Vk=A.i(function(a8,a9){if(a8===1){s.push(a9)
w=t}for(;;)switch(w){case 0:a2=Bb.ebu()
if(a2==null){u=K.bd
w=1
break}i=A.a([],x.J)
h=B.b.p(a5)
g=h.length!==0
if(g)i.push(new A.X("item_key",h))
if(g)i.push(new A.X("chave",h))
h=B.b.p(a6)
if(h.length!==0)i.push(new A.X("lei_slug",h))
h=i.length
w=h===0?3:4
break
case 3:t=6
r=A.a([],x.t)
i=x.P
h=a7>0
g=a7>0
f=a7-1
case 9:if(!(!g||J.aq(r)<a7)){w=10
break}e=a2.a1("mapas_conteudo").iX(0)
d=J.aq(r)
w=11
return A.b(e.cO(d,h&&J.aq(r)+999>=a7?f:J.aq(r)+999).aH(0,B.f1),$async$Vk)
case 11:q=a9
p=J.dE(q,i)
if(J.aq(p)===0){w=10
break}J.ef(r,p)
if(J.aq(p)<1000){w=10
break}w=9
break
case 10:u=r
w=1
break
t=2
w=8
break
case 6:t=5
a3=s.pop()
o=A.a2(a3)
n=A.ak(a3)
u=K.bd
w=1
break
w=8
break
case 5:w=2
break
case 8:case 4:g=x.P,f=a7>0,a1=0
case 12:if(!(a1<i.length)){w=14
break}e=i[a1]
m=null
l=null
m=e.a
l=e.b
t=16
e=a2.a1("mapas_conteudo").iX(0).ab(m,l)
w=19
return A.b(e.co(f?a7:1000).aH(0,B.bh),$async$Vk)
case 19:k=a9
j=J.dE(k,g)
if(!J.bE(j)){e=j
u=e
w=1
break}t=2
w=18
break
case 16:t=15
a4=s.pop()
w=18
break
case 15:w=2
break
case 18:case 13:i.length===h||(0,A.J)(i),++a1
w=12
break
case 14:u=K.bd
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Vk,v)}},D,E,I,Ba,A1,Bb,Bc,A2,M,Ah,W,P,H,Bd,F,A3,Q,Be,Ai,Bf,Bg,Bh,Bi,Bj,X,Bk,Aj,Bl,Bm,Bn,Bo,Ak,Bp,Bq,Al,Br,Bs,Am,Bt,Bu,Bv,Bw,Bx,By,Bz,BA,An,BB,BC,K,Ao,BD,BE,BF,BG
J=c[1]
A=c[0]
B=c[2]
Ap=c[470]
Aq=c[921]
Ar=c[929]
As=c[789]
At=c[790]
Au=c[269]
Av=c[934]
A4=c[703]
R=c[920]
Aw=c[704]
A5=c[801]
Ax=c[356]
Ay=c[588]
Az=c[917]
AA=c[883]
AB=c[553]
AC=c[913]
AD=c[533]
L=c[876]
AE=c[585]
AF=c[930]
AG=c[422]
AH=c[742]
AI=c[688]
A6=c[879]
S=c[312]
AJ=c[507]
AK=c[922]
AL=c[546]
A7=c[308]
A8=c[324]
AM=c[926]
A9=c[286]
AN=c[249]
Aa=c[590]
AO=c[594]
AP=c[390]
AQ=c[866]
AR=c[680]
AS=c[355]
AT=c[699]
Ab=c[730]
Y=c[446]
Z=c[345]
T=c[491]
AU=c[438]
AV=c[817]
Ac=c[870]
AW=c[928]
AX=c[407]
Ad=c[408]
AY=c[579]
U=c[851]
AZ=c[935]
A_=c[874]
B_=c[554]
B0=c[909]
V=c[578]
N=c[848]
B1=c[490]
B2=c[679]
Ae=c[499]
B3=c[701]
G=c[282]
B4=c[831]
B5=c[839]
Af=c[797]
O=c[516]
B6=c[919]
B7=c[741]
A0=c[349]
Ag=c[498]
B8=c[618]
B9=c[914]
C=a.updateHolder(c[7],C)
D=c[905]
E=c[152]
I=c[915]
Ba=c[907]
A1=c[283]
Bb=c[277]
Bc=c[937]
A2=c[792]
M=c[176]
Ah=c[912]
W=c[402]
P=c[222]
H=c[908]
Bd=c[936]
F=c[532]
A3=c[565]
Q=c[599]
Be=c[219]
Ai=c[933]
Bf=c[591]
Bg=c[467]
Bh=c[468]
Bi=c[906]
Bj=c[923]
X=c[918]
Bk=c[321]
Aj=c[487]
Bl=c[910]
Bm=c[343]
Bn=c[911]
Bo=c[351]
Ak=c[806]
Bp=c[360]
Bq=c[925]
Al=c[394]
Br=c[633]
Bs=c[389]
Am=c[931]
Bt=c[503]
Bu=c[932]
Bv=c[577]
Bw=c[574]
Bx=c[924]
By=c[642]
Bz=c[294]
BA=c[238]
An=c[261]
BB=c[266]
BC=c[274]
K=c[313]
Ao=c[916]
BD=c[927]
BE=c[410]
BF=c[536]
BG=c[570]
C.Id.prototype={
gaq(){return this.b}}
C.aE4.prototype={
wI(d){return this.c6C(d)},
c6C(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$wI=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=d.d
if(k==null||k.length===0)throw A.y(A.aX("Narra\xe7\xe3o gerada ausente para "+d.b+"."))
q=++r.b
t=4
m=r.a
w=7
return A.b(m.aR(0),$async$wI)
case 7:if(!J.D(q,r.b)){w=1
break}w=8
return A.b(A.axy(k),$async$wI)
case 8:p=f
if(!J.D(q,r.b)){w=1
break}w=p!=null?9:11
break
case 9:w=12
return A.b(m.b2o(p),$async$wI)
case 12:w=10
break
case 11:w=13
return A.b(m.Nl(k),$async$wI)
case 13:A.DX(k,!1)
case 10:w=14
return A.b(m.hE(1),$async$wI)
case 14:if(!J.D(q,r.b)){w=1
break}w=15
return A.b(m.ek(0),$async$wI)
case 15:t=2
w=6
break
case 4:t=3
j=s.pop()
o=A.a2(j)
n=A.ak(j)
throw j
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$wI,v)},
i3(){var w=0,v=A.m(x.H),u=this
var $async$i3=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.aR(0),$async$i3)
case 2:return A.k(null,v)}})
return A.l($async$i3,v)},
m7(){var w=0,v=A.m(x.H),u=this
var $async$m7=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.m(),$async$m7)
case 2:return A.k(null,v)}})
return A.l($async$m7,v)}}
C.ax1.prototype={
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.w
if(o===0)w=0
else if(q.c){o=(q.r+1)/o
w=o}else{o=q.f?1:0
w=o}v=q.c||q.e
o=A.q(999)
if(v){u=A.bd(B.f,D.KE,B.CQ,p,D.bBa,p,p,q.y,B.W,p,A.ih(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.o_,p),"Bloco anterior",B.dN)
t=q.d
s=t?"Pausar narra\xe7\xe3o":"Continuar narra\xe7\xe3o"
r=A.ih(p,D.d4,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.o_,p)
u=new A.cJ(B.aU,B.v,B.h,A.F(A.a([u,A.bd(B.f,D.aJ0,p,p,A.am(t?Bg.Pc:Bh.mu,p,p,p,p,22),p,D.aA1,q.x,B.W,p,r,s,B.dN),A.bd(B.f,D.KE,B.CQ,p,D.bzV,p,p,q.z,B.W,p,A.ih(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.o_,p),"Pr\xf3ximo bloco",B.dN),A.bd(B.f,D.KE,B.CQ,p,D.bxr,p,p,q.Q,B.W,p,A.ih(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.o_,p),"Parar narra\xe7\xe3o",B.dN)],x.p),B.i,p,B.aq,B.F,0,p),p)}else{u=A.c_(D.d4,p,p,p,p,B.f,p,Bi.oa,B.a0U,p,new A.bi(A.q(12),B.A),p,p,p)
u=new A.cJ(B.aU,B.v,B.h,S.dd(Ba.a56,D.aA1,A.d(q.f?"Ouvir de novo":"Ouvir mapa",p,1,p,p,p,B.bj,p,p,p),q.x,u),p)}return A.b3(!1,B.H,!0,o,new A.aa(p,52,new A.aK(B.Q,p,B.X,B.u,A.a([A.cN(0,A.aR(u,p,p,p),p,0,0,0),A.b9(0,A.fR(D.aVa,D.aI8,p,p,3,B.k.K(w,0,1),D.aCC),p,p,0,0,p,p)],x.p),p),p),B.h,B.ZI,0,D.fjA,p,p,p,p,B.U)}}
C.ai8.prototype={
J(){return new C.aN_(null,null)}}
C.aN_.prototype={
a2(){var w,v,u=this,t=null
u.a7()
w=A.bJ(t,D.b4C,t,1,t,u)
u.d!==$&&A.bQ()
u.d=w
v=B.k.K(u.a.e*0.16,0,0.55)
w=A.dq(new A.cx(v,v+0.42,B.dB),w,t)
u.e!==$&&A.bQ()
u.e=w},
ah(){var w,v,u=this
u.b4()
if(u.f)return
u.f=!0
w=u.c
w.toString
w=A.ae(w,B.ak,x.w).w
v=u.d
if(w.ax){v===$&&A.e()
v.sB(0,1)}else{v===$&&A.e()
v.c9(0)}},
m(){var w=this.d
w===$&&A.e()
w.m()
this.b8w()},
A(d){var w=this.a.c,v=this.e
v===$&&A.e()
return A.cU(v,new C.c4B(this,w),null,null)}}
C.aqy.prototype={
J(){return new C.b1t(null,null)}}
C.b1t.prototype={
a2(){var w,v=this
v.a7()
w=A.bJ(null,D.b4z,null,1,null,v)
v.d!==$&&A.bQ()
v.d=w},
ah(){var w,v,u=this
u.b4()
if(u.e)return
u.e=!0
w=u.c
w.toString
w=A.ae(w,B.ak,x.w).w
v=u.d
if(w.ax){v===$&&A.e()
v.sB(0,0.35)}else{v===$&&A.e()
v.hC(0)}},
m(){var w=this.d
w===$&&A.e()
w.m()
this.baP()},
A(d){var w=null,v=this.d
v===$&&A.e()
return new A.dS(!0,new A.eL(!0,new A.da(A.cU(v,new C.dIl(this),w,w),w),w),w)}}
C.a15.prototype={
J(){return new C.b24(null,null)}}
C.b24.prototype={
a2(){var w,v=this
v.a7()
w=A.bJ(null,D.b52,null,1,null,v)
v.d!==$&&A.bQ()
v.d=w},
ah(){var w,v=this
v.b4()
w=v.c
w.toString
if(A.ae(w,B.ak,x.w).w.ax){w=v.d
w===$&&A.e()
w.aR(0)
w.sB(0,1)
v.e=!1
return}if(v.e)return
v.e=!0
w=v.d
w===$&&A.e()
w.k9(0,0)},
m(){var w=this.d
w===$&&A.e()
w.m()
this.bb0()},
A(d){var w=null,v=A.ae(d,B.ak,x.w).w,u=this.d
u===$&&A.e()
return new A.eL(!0,new A.da(new A.aa(32,32,A.cU(u,new C.dJZ(this,v.ax),w,w),w),w),w)}}
C.aUR.prototype={
aj(d,e){var w,v,u,t,s,r,q=this,p=new A.x(e.a/2,e.b/2)
if(q.e){$.as()
w=A.aD()
w.r=q.d.j(0.32).gB(0)
w.b=B.aC
w.c=2
d.aX(p,11,w)
return}w=q.c
if(w<=0)return
for(v=q.b,u=q.d,t=0;t<2;++t){s=B.k.a3(v+D.cyK[t],1)
$.as()
r=new A.cG(B.aH,B.ay,B.aP,B.aS,B.aK)
r.r=u.j((1-s)*0.55*w).gB(0)
r.b=B.aC
r.c=1.7
d.aX(p,5+10*s,r)}},
bl(d){var w=this
return d.b!==w.b||d.c!==w.c||!d.d.u(0,w.d)||d.e!==w.e}}
C.iI.prototype={}
C.pI.prototype={}
C.iN.prototype={
aSr(d){var w=this
return new C.iN(w.a,w.b,w.c,w.d,w.e,w.f,d,w.w,w.x)},
gaq(){return this.f}}
C.aQv.prototype={
aj(d,e){var w,v,u
$.as()
w=A.aD()
w.r=D.de.gB(0)
w.c=2
w.d=B.b7
for(v=e.b,u=0;u<v;){d.bR(new A.x(1,u),new A.x(1,u+3),w)
u+=8}},
bl(d){return!1}}
C.aZU.prototype={
aj(d,e){var w,v,u,t,s,r,q
$.as()
w=A.aD()
w.r=D.de.gB(0)
w.c=2
w.d=B.b7
w.b=B.aC
for(v=e.a,u=v-5,t=e.b,s=t/2,r=0;r<u;){d.bR(new A.x(r,s),new A.x(r+3,s),w)
r+=7}q=new A.bo($.as().r,B.a8,null,null,A.a([],x.gr))
u=v-6
q.I(new A.ci(u,1))
q.I(new A.b2(v,s))
q.I(new A.b2(u,t-1))
d.b6(q,w)},
bl(d){return!1}}
C.aPu.prototype={
A(d){return A.d8(new C.cc0(this))}}
C.b2A.prototype={
aj(d,e){var w,v,u,t,s,r,q,p,o,n,m
$.as()
w=A.aD()
w.r=D.de.gB(0)
w.b=B.aC
w.c=2
w.d=B.b7
v=new C.dKH(d,w)
u=e.a
t=u/2
s=e.b
r=s*0.52
v.$2(new A.x(t,0),new A.x(t,r))
q=x.n
p=this.c===1?A.a([t],q):A.a([u*0.25,u*0.75],q)
if(p.length>1)v.$2(new A.x(B.c.gN(p),r),new A.x(B.c.gam(p),r))
for(u=p.length,q=s-4,o=0;o<p.length;p.length===u||(0,A.J)(p),++o){n=p[o]
v.$2(new A.x(n,r),new A.x(n,s))
m=new A.cG(B.aH,B.ay,B.aP,B.aS,B.aK)
m.r=H.jl.gB(0)
d.aX(new A.x(n,q),6,m)
m=new A.cG(B.aH,B.ay,B.aP,B.aS,B.aK)
m.r=D.de.gB(0)
m.c=1.4
m.b=B.aC
d.aX(new A.x(n,q),6,m)}},
bl(d){return!d.b.u(0,this.b)||d.c!==this.c}}
C.akg.prototype={
J(){return new C.akh(A.a([],x.f7),new A.ch(null,x.C))}}
C.akh.prototype={
aeE(){$.aO.p1$.push(new C.chT(this))},
aHG(d){this.l(new C.chU(this,d))
this.aeE()},
bYN(){this.l(new C.chV(this))
this.aeE()},
bO7(){this.l(B.c.gzP(this.d))
this.aeE()},
ajV(d,e,f){var w=null,v=A.q(14),u=A.ah(D.d4,1.2)
return A.u(w,A.w(A.a([A.d(d.toUpperCase(),w,w,w,w,w,D.axi,w,w,w),B.dL,A.d(e,w,w,w,w,w,D.e6c,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.r(B.f,w,u,v,w,w,B.l),w,w,w,w,B.ad,w,w,w)},
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="pergunta",l=o.a,k=l.d.length,j=o.d,i=j.length,h=x.p
l=A.a([o.ajV("Entrada",l.c,l.f)],h)
w=0
for(;;){if(!(w<i&&w<k))break
v=w+1
u=j[w]?"Sim":"N\xe3o"
t=J.v(o.a.d[w],m)
t=t==null?n:B.b.p(J.a_(t))
if(t==null)t=""
s=j[w]
r=o.a
if(s){s=J.v(r.d[w],"seSim")
s=s==null?n:B.b.p(J.a_(s))
if(s==null)s=""}else{s=J.v(r.d[w],"seNao")
s=s==null?n:B.b.p(J.a_(s))
if(s==null)s=""}r=J.v(o.a.d[w],"base")
r=r==null?n:B.b.p(J.a_(r))
if((r==null?"":r).length===0)r=""
else{r=J.v(o.a.d[w],"base")
r=r==null?n:B.b.p(J.a_(r))
r="\nBase: "+(r==null?"":r)}B.c.v(l,A.a([D.Sf,o.ajV("Decis\xe3o "+v+" - "+u,t+"\n"+s+r,o.a.f)],h))
w=v}j=i<k
u=o.e
if(j){t=A.ae(d,B.ak,x.w).w.ax?B.a_:B.eI
s=A.q(14)
r=A.ah(D.de,1.6)
q=A.d("DECIS\xc3O "+(i+1)+" DE "+k,n,n,n,n,n,D.axi,n,n,n)
p=k===0?0:i/k
B.c.v(l,A.a([D.Sf,new A.hR(new A.fc(A.u(n,A.w(A.a([q,B.Z,A.fR(D.aTR,A.q(999),n,n,7,p,D.aCB),B.a7,A.d(C.e2(J.v(o.a.d[i],m)),n,n,n,n,n,D.e5f,n,n,n),B.J,A.F(A.a([A.a1(S.dd(B0.ps,n,D.en9,new C.chW(o),A.c_(D.d4,n,n,n,n,n,n,D.TB,n,n,n,n,n,n)),1),B.V,A.a1(S.dd(B.hV,n,D.evc,new C.chX(o),A.c_(B.f,n,n,n,n,D.de,n,D.TB,n,n,n,D.aIy,n,n)),1)],h),B.i,n,B.d,B.e,0,n)],h),B.as,n,B.d,B.e,0,B.j),B.h,n,n,new A.r(B.f,n,r,s,n,n,B.l),n,n,new A.z(i,x.ac),n,B.ee,n,n,n),t,n,B.ax,B.ac,new C.chY(),A.hW(),n),u)],h))}else B.c.v(l,A.a([D.Sf,new A.hR(o.ajV("Resultado",o.a.e,D.d4),u),B.J,A.fA(D.bzm,n,D.eqN,o.gbO6(),A.hf(n,n,n,n,n,n,n,n,n,D.d4,n,n,B.ju,n,n,D.aIw,n,n,n,n))],h))
if(i>0&&j)B.c.v(l,A.a([B.a7,A.n5(D.bzI,n,D.epk,o.gbYM(),A.hE(n,n,n,n,n,n,n,n,n,n,n,D.d4,n,n,n,n,n,n,n,n,n,n,n,n,n,n))],h))
return A.w(l,B.as,n,B.d,B.e,0,B.j)}}
C.alJ.prototype={
a6_(d){var w=d==null?null:B.b.p(J.a_(d))
return w==null?"":w},
bE2(d){var w,v=J.v(d,"itens")
if(!x.j.b(v))return B.t
w=J.bI(v,this.gbWA(),x.N).bI(0,new C.cug())
w=A.I(w,w.$ti.i("L.E"))
return w},
bPT(d,e){var w=null,v=new C.cuj(),u=A.q(999),t=A.ah(D.d4.j(0.35),1)
return new A.bM(B.a2,w,w,new A.cJ(B.aU,B.a2,B.h,A.u(w,A.F(A.a([v.$2(Q.im,"Mapa"),B.V,v.$2(B.fX,""+d+" ramos"),B.V,v.$2(Ak.yO,""+e+" elementos")],x.p),B.i,w,B.d,B.F,0,w),B.h,w,w,new A.r(D.aW7,w,t,u,w,w,B.l),w,w,D.ffX,w,Ag.nF,w,w,w),w),w)},
bCl(d,e){var w,v=J.R(d)
if(!J.D(v.h(d,"aprofundamento"),!0))return H.ad1[B.m.a3(e,6)]
w=this.a6_(v.h(d,"titulo")).toLowerCase()
if(B.b.k(w,"destaques"))return Ak.yO
if(B.b.k(w,"rota"))return Bp.lw
if(B.b.k(w,"palavras"))return B.a4e
if(B.b.k(w,"revis\xe3o")||B.b.k(w,"revisao"))return B.co
return B.fX},
bGi(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.f[a2],i=J.R(j),h=l.a6_(i.h(j,"titulo")),g=C.Vv(j),f=C.e2b(j),e=l.bE2(j),d=l.a6_(i.h(j,"nota")),a0=J.D(i.h(j,"aprofundamento"),!0)
i=g.length
w=i===0
v=h+". "
v=w?v+f:v+g+". "+f
u=A.q(12)
t=A.q(8)
t=A.u(k,A.d(h,k,k,k,k,k,AY.IW,k,k,k),B.h,k,k,new A.r(D.de,k,k,t,k,k,B.l),k,k,k,k,AV.yj,k,k,k)
s=l.bCl(j,a2)
r=x.p
s=A.a([A.F(A.a([new A.bR(1,B.ap,t,k),B.ag,new A.B(Bs.mi,A.am(s,a0?D.d4:D.de,k,k,k,22),k)],r),B.n,k,B.d,B.e,0,k)],r)
if(!w)B.c.v(s,A.a([O.f9,A.d(g,new A.z("palavra-chave-ramo-"+a2,x.O),k,k,k,k,A.ad(k,k,D.d4,k,k,k,k,k,k,k,k,i>24?20:24,k,k,B.q,k,1.12,!0,k,k,k,k,k,k,k,k),k,k,k)],r))
s.push(B.ai)
s.push(A.d(f,k,k,k,k,k,D.e8C,k,k,k))
s.push(B.Z)
if(l.Q===a2){i=A.a([],r)
for(w=e.length,t=x.R,q=0;q<e.length;e.length===w||(0,A.J)(e),++q){p=e[q]
o=B.b.ca(p,":")
if(o>2&&o<=34){n=B.b.Z(p,0,o)
m=B.b.p(B.b.aw(p,o+1))
n=A.a([new A.bn(n+": ",k,k,B.a3,k,k,k,k,k,k,D.e7s),new A.bn(m,k,k,B.a3,k,k,k,k,k,k,D.awL)],t)
n=A.eO(new A.bn(k,n,k,B.a3,k,k,k,k,k,k,k),k,k,k,k,k)}else n=A.d(p,k,k,k,k,k,D.awL,k,k,k)
i.push(new A.B(Bl.MX,A.F(A.a([D.dkE,B.N,new A.aN(1,B.P,n,k)],r),B.n,k,B.d,B.e,0,k),k))}if(d.length!==0){w=A.q(8)
t=A.ah(D.d4,1.2)
i.push(A.u(k,new A.aK(B.Q,k,B.X,B.h,A.a([A.d(d,k,k,k,k,k,D.ecU,k,k,k),A.b9(k,A.u(k,D.dOM,B.h,k,k,new A.r(H.jl,k,k,A.q(4),k,k,B.l),k,k,k,k,AL.f5,k,k,k),k,k,0,k,-22,k)],r),k),B.h,k,k,new A.r(B.f,k,t,w,k,k,B.l),k,k,k,A8.iS,Bn.DF,k,k,k))}B.c.v(s,i)}else{i=e.length
w=i===1?"item":"itens"
s.push(A.F(A.a([new C.a15(a2,D.d4,k),B.bC,A.a1(A.d("Toque para o detalhe \xb7 "+i+" "+w,k,k,k,k,k,D.ayb,k,k,k),1),D.a4o],r),B.i,k,B.d,B.e,0,k))}return A.b5(k,!0,k,A.b3(!1,B.H,!0,k,A.aG(!1,u,!0,new A.b6(Al.oA,new A.B(Br.kJ,A.w(s,B.n,k,B.d,B.e,0,B.j),k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.cuh(l,a1,j),k,k,k,k,k,k,k),B.h,B.K,0,k,k,k,k,k,B.U),!1,k,k,k,k,!0,k,!1,k,k,k,k,"Toque para abrir o detalhe completo",k,k,k,k,k,k,k,v,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.cui(l,a1,j),k,k,k,k,k,k,k,k,k,k,k,k,B.S,k)},
bsE(d,e,f){if(A.ae(d,B.ak,x.w).w.ax)return f
return A.fp(new C.cuf(),f,B.ax,A.cH(0,0,380+B.m.a3(e,6)*70,0,0),null,null,new A.aM(0,1,x.Y),x.i)},
A(d){return A.d8(new C.cuk(this,A.a(this.e.split("\n"),x.s),d))},
gaq(){return this.c}}
C.EC.prototype={
gaq(){return this.a}}
C.a9Z.prototype={}
C.Bh.prototype={
q(d){return this.a},
$ibD:1}
C.LA.prototype={
J(){var w=$.aB()
return new C.apY(Ah.FS,D.ada,D.d6y,B.t,B.t,B.t,D.adb,W.vL,D.FT,D.zc,D.vz,new A.cq(B.b_,w),new A.cq(B.b_,w))}}
C.apY.prototype={
ga3h(){var w=this.cy
return w==null?this.cy=AC.Ru:w},
a2(){var w=this
w.a7()
w.a.toString
w.k4=null
w.IS()},
m(){var w=this.p1,v=$.aB()
w.a4$=v
w.Y$=0
w=this.p2
w.a4$=v
w.Y$=0
this.a_()},
gCU(){var w,v,u,t,s,r,q,p="Mat\xe9ria jur\xeddica brasileira: ",o=". Panorama geral dos institutos centrais da disciplina.",n="materias"
if(J.bE(this.d)){w=A.a([],x.A)
for(v=0;v<16;++v){u=D.cns[v]
t=u.a
s=E.dC(t)
w.push(new C.iI("materia:"+A.a5(s," ","-"),t,n,u.b,p+t+o,"","","",C.ebc(t)))}return w}w=A.a([],x.A)
for(t=J.ag(this.d);t.t();){s=t.gC(t)
r=s.a
q=E.dC(r)
w.push(new C.iI("materia:"+A.a5(q," ","-"),r,n,E.vO(s.b)+" t\xf3picos \xb7 "+s.c.length+" temas",p+r+o,"","","",r))}return w},
gaNL(){var w,v,u,t,s=A.a([],x.A)
for(w=0;w<8;++w){v=D.cqz[w]
u=v.b
t=v.c
s.push(new C.iI("juris:"+v.a,u,"sumulas",t,"Jurisprud\xeancia brasileira: "+u+". "+t+". Use apenas entendimentos efetivamente consolidados.","","","",""))}return s},
a2N(d){var w
if(d==="materias")return this.gCU()
if(d==="sumulas")return this.gaNL()
w=J.bK(this.e,new C.do6(d))
w=A.I(w,w.$ti.i("L.E"))
return w},
gaOy(){var w=A.I(this.gCU(),x.L)
B.c.v(w,this.e)
B.c.v(w,this.gaNL())
return w},
IS(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$IS=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.vx(),$async$IS)
case 3:t=5
r.a.toString
o=M.dW1().bU(new C.dnJ())
r.a.toString
n=C.b6B().bU(new C.dnK())
m=C.et9().bU(new C.dnL())
r.a.toString
l=x.v
k=x.cK
w=8
return A.b(A.er(A.a([o,n,A.er(A.a([m,C.b6H().bU(new C.dnM())],x.cY),!1,l).b8(new C.dnN(),k)],x.G),!1,k),$async$IS)
case 8:q=e
if(r.c==null){w=1
break}p=C.b63(l.a(J.v(q,2)))
r.l(new C.dnO(r,q,p))
t=2
w=7
break
case 5:t=4
h=s.pop()
if(r.c==null){w=1
break}r.l(new C.dnP(r))
w=7
break
case 4:w=2
break
case 7:i=A.eZ(J.bK(r.e,new C.dnQ()))
if(i!=null)C.b6x(i).bU(new C.dnR())
r.P4()
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$IS,v)},
P4(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$P4=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.k4!=null){w=1
break}t=4
q=new BA.KR()
w=7
return A.b(q.rA(),$async$P4)
case 7:p=e
w=8
return A.b(q.Ug(p),$async$P4)
case 8:o=e
if(r.c!=null)r.l(new C.dnF(r,o))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(r.c!=null)r.l(new C.dnG(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$P4,v)},
Rm(d){return this.bEN(d)},
bEN(d){var w=0,v=A.m(x.dy),u,t=2,s=[],r,q,p,o,n
var $async$Rm=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$Rm)
case 7:r=f
q=A.bh(J.v(r.a,d))
if(q==null||q.length===0){u=B.t
w=1
break}p=J.bI(x.j.a(B.R.bw(0,q,null)),C.eci(),x.N).bI(0,new C.do7())
p=A.I(p,p.$ti.i("L.E"))
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=B.t
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Rm,v)},
vx(){return this.bme()},
bme(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$vx=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:i={}
w=3
return A.b(r.Rm("vj:favoritos"),$async$vx)
case 3:h=a2
w=4
return A.b(r.Rm("vj:recentes"),$async$vx)
case 4:g=a2
w=5
return A.b(An.HB("mapas_mentais"),$async$vx)
case 5:f=a2
e=x.N
d=x.P
i.a=A.K(e,d)
t=7
w=10
return A.b(A.bj(),$async$vx)
case 10:q=a2
p=A.bh(J.v(q.a,"vj:metadados"))
if(p!=null&&p.length!==0){o=B.R.bw(0,p,null)
if(x.f.b(o))i.a=J.mG(o,new C.dnH(),e,d)}t=2
w=9
break
case 7:t=6
a0=s.pop()
n=A.a2(a0)
m=A.ak(a0)
w=9
break
case 6:w=2
break
case 9:w=11
return A.b(C.dW6(),$async$vx)
case 11:k=a2
w=12
return A.b(P.rs("resumo_mapas"),$async$vx)
case 12:j=a2
if(r.c==null){w=1
break}r.l(new C.dnI(i,r,j,k,f,h,g))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$vx,v)},
yM(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$yM=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bj(),$async$yM)
case 6:r=e
w=7
return A.b(r.aW("String","vj:favoritos",B.R.bo(s.w,null)),$async$yM)
case 7:o=s.x
w=8
return A.b(r.aW("String","vj:recentes",B.R.bo(A.bX(o,0,A.cv(60,"count",x.S),A.a3(o).c).bA(0),null)),$async$yM)
case 8:w=9
return A.b(r.aW("String","vj:metadados",B.R.bo(s.Q,null)),$async$yM)
case 9:u=1
w=5
break
case 3:u=2
m=t.pop()
q=A.a2(m)
p=A.ak(m)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$yM,v)},
aKw(d,e,f,g,h,i){var w=x.N,v=A.ca(this.Q,w,x.P)
v.n(0,d,A.a6(["label",g,"categoria",f.c,"item_key",f.a,"item_label",f.b,"area",f.x,"slug",f.r,"lei_id",f.f,"tema",i,"subtema",h,"artigo",e],w,x.z))
this.Q=v},
CT(d,e,f,g,h,i){return this.bga(d,e,f,g,h,i)},
bGc(d,e,f,g,h){return this.CT(d,e,f,g,h,"")},
bGd(d,e,f,g,h){return this.CT(d,"",e,f,g,h)},
bGb(d,e,f,g){return this.CT(d,"",e,f,"",g)},
ajy(d,e,f){return this.CT(d,"",e,f,"","")},
bga(d,e,f,g,h,i){var w=0,v=A.m(x.H),u=this,t,s
var $async$CT=A.i(function(j,k){if(j===1)return A.j(k,v)
for(;;)switch(w){case 0:s=!B.c.k(u.w,d)
u.aKw(d,e,f,g,h,i)
u.l(new C.dnu(u,s,d))
w=2
return A.b(u.yM(),$async$CT)
case 2:P.jw("resumo_mapas",d,!1,null,s,null)
BB.NA("mapas_mentais",d,s)
t=u.Q.h(0,d)
C.b72(d,t==null?B.bN:t,s)
return A.k(null,v)}})
return A.l($async$CT,v)},
a3i(d,e,f,g,h){return this.bGn(d,e,f,g,h)},
bGn(d,e,f,g,h){var w=0,v=A.m(x.H),u=this,t
var $async$a3i=A.i(function(i,j){if(i===1)return A.j(j,v)
for(;;)switch(w){case 0:u.aKw(d,"",e,f,g,h)
u.l(new C.don(u,d))
w=2
return A.b(u.yM(),$async$a3i)
case 2:P.jw("resumo_mapas",d,!0,null,null,null)
BC.Ab("mapas_mentais",d,0)
t=u.Q.h(0,d)
C.e20(d,t==null?B.bN:t)
An.Vz(g,1,"mapas_mentais",e.b,1)
return A.k(null,v)}})
return A.l($async$a3i,v)},
xY(d,e){return this.bdR(d,e)},
ZC(d){return this.xY(d,null)},
bdR(a3,a4){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$xY=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:d=++r.k2
r.p2.cl(0,B.bO)
r.l(new C.dnd(r,a3,a4))
t=4
h=a3.c
w=h==="materias"?7:9
break
case 7:g={}
h=a3.x
q=C.ebc(h.length===0?a3.b:h)
p=E.b66(r.d,q)
w=p==null&&J.bE(r.d)?10:11
break
case 10:t=13
r.a.toString
w=16
return A.b(J.a5J(M.dW1(),B.bh),$async$xY)
case 16:o=a6
if(r.c==null||!J.D(d,r.k2)){w=1
break}if(J.c5(o)){r.l(new C.dne(r,o))
p=E.b66(r.d,q)}t=4
w=15
break
case 13:t=12
a0=s.pop()
w=15
break
case 12:w=4
break
case 15:case 11:h=p
e=h==null?null:h.c
if(e==null)e=D.FT
g.a=e
w=e.length===0&&C.Nl()!=null?17:18
break
case 17:t=20
w=23
return A.b(E.auT(q).aH(0,B.bh),$async$xY)
case 23:n=a6
m=A.a([],x._)
for(h=J.ag(n);h.t();){l=h.gC(h)
J.be(m,new M.ps(l.a,l.c,D.zc))}g.a=m
t=4
w=22
break
case 20:t=19
a1=s.pop()
k=A.a2(a1)
j=A.ak(a1)
w=22
break
case 19:w=4
break
case 22:case 18:m=!0
if(r.c!=null)if(J.D(d,r.k2)){m=r.dy
m=m==null?null:m.a
m=m!==a3.a}if(m){w=1
break}r.l(new C.dnf(g,r))
w=a4!=null?24:25
break
case 24:w=26
return A.b(r.O1(a4),$async$xY)
case 26:case 25:w=8
break
case 9:w=h==="sumulas"||h==="jurisprudencia"?27:29
break
case 27:if(r.c!=null)r.l(new C.dng(r))
w=28
break
case 29:r.a.toString
w=30
return A.b(C.b6x(a3).bU(new C.dnh()),$async$xY)
case 30:i=a6
m=!0
if(r.c!=null)if(J.D(d,r.k2)){m=r.dy
m=m==null?null:m.a
m=m!==a3.a}if(m){w=1
break}r.l(new C.dni(r,i))
case 28:case 8:t=2
w=6
break
case 4:t=3
a2=s.pop()
if(r.c!=null&&J.D(d,r.k2))r.l(new C.dnj(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$xY,v)},
O1(d){return this.beA(d)},
beA(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$O1=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:l=r.dy
if(l==null){w=1
break}q=++r.k2
r.p2.cl(0,B.bO)
r.l(new C.dnk(r,d))
if(d.c.length!==0){w=1
break}t=4
o=d.a
w=7
return A.b(E.b6I(C.ebc(l.x.length===0?l.b:l.x),o).aH(0,B.bh),$async$O1)
case 7:p=f
n=!0
if(r.c!=null)if(J.D(q,r.k2)){n=r.fr
o=(n==null?null:n.a)!==o}else o=n
else o=n
if(o){w=1
break}r.l(new C.dnl(r,p))
t=2
w=6
break
case 4:t=3
k=s.pop()
if(r.c!=null&&J.D(q,r.k2))r.l(new C.dnm(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$O1,v)},
aHI(){var w,v=this;++v.k2
if(v.fr!=null){v.l(new C.doU(v))
v.p2.cl(0,B.bO)
return}if(v.dy!=null){v.l(new C.doV(v))
v.p2.cl(0,B.bO)
return}if(v.at!=="todos"){v.l(new C.doW(v))
return}v.a.toString
w=v.c
w.toString
A.dz(w)},
tL(d,e,f,g,h){return this.bTv(d,e,f,g,h)},
bTu(d,e,f,g){return this.tL(d,e,f,g,"")},
aNd(d,e,f,g){return this.tL("",d,e,f,g)},
bTv(a4,a5,a6,a7,a8){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$tL=A.i(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a0=a8.length===0
a1=C.Vn(a5,a0?a7:a8+" "+a7,a6)
a2=a7.length===0
if(a2)i=a5.b
else{h=a5.b
if(a6==="tema"){g=a0?a7:a8+" \xb7 "+a7
g=h+" \xb7 "+g
i=g}else{h=h+" \xb7 Art. "+B.b.cD(a7,A.V("^art\\.?\\s*",!1,!1,!1,!1),"")
i=h}}p=i
h=A.ar(x.N)
for(g=J.ag(D.pN.gc4(D.pN));g.t();){f=g.gC(g)
if(q.f.W(0,A.n(a1)+"|"+f))h.E(0,f)}if(h.a===0){g=q.k4===!1
if(g)q.a.toString}else g=!1
w=g?3:4
break
case 3:w=5
return A.b(q.RN(),$async$tL)
case 5:w=1
break
case 4:w=6
return A.b(q.bsW(h),$async$tL)
case 6:o=b0
if(o==null||q.c==null){w=1
break}e=q.f.h(0,A.n(a1)+"|"+o)
w=e!=null?7:8
break
case 7:w=9
return A.b(q.y4(e,a1,a5,p,a7,a8),$async$tL)
case 9:w=1
break
case 8:h=q.k4===!1
if(h)q.a.toString
w=h?10:11
break
case 10:w=12
return A.b(q.RN(),$async$tL)
case 12:w=1
break
case 11:q.l(new C.doH(q))
t=14
n=A.a([a5.e],x.s)
a2=!a2
if(a2&&a6==="tema"){a0=a0?"":', dentro de "'+a8+'"'
J.be(n,'Foque no subt\xf3pico "'+a7+'"'+a0+".")}if(a2&&a6==="artigo")J.be(n,"Foque no artigo "+a7+".")
if(a4.length!==0)J.be(n,a4)
m=J.NK(n," ")
q.a.toString
w=17
return A.b(C.f6m().$5$categoria$contexto$itemKey$itemLabel$tipo(a5.c,m,a1,p,o),$async$tL)
case 17:l=b0
if(q.c==null){r=[1]
w=15
break}k=l.b==="mapa_mental"&&!q.f.W(0,l.d+"|mapa_mental")
q.l(new C.doI(q,l,k))
w=18
return A.b(q.y4(l,a1,a5,p,a7,a8),$async$tL)
case 18:r.push(16)
w=15
break
case 14:t=13
a3=s.pop()
j=A.a2(a3)
n=q.c
if(n==null){r=[1]
w=15
break}n=n.a0(x.q).f
n.aQ(A.cX(null,null,null,null,null,B.u,null,A.d(j instanceof C.Bh?j.a:"N\xe3o foi poss\xedvel gerar no momento.",null,null,null,null,null,null,null,null,null),null,B.ln,null,null,null,null,null,null,null,null,null,null))
r.push(16)
w=15
break
case 13:r=[2]
case 15:t=2
if(q.c!=null)q.l(new C.doJ(q))
w=r.pop()
break
case 16:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$tL,v)},
y4(d,e,f,g,h,i){return this.beL(d,e,f,g,h,i)},
beL(d,e,f,g,h,i){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$y4=A.i(function(j,k){if(j===1)return A.j(k,v)
for(;;)switch(w){case 0:w=3
return A.b(t.a3i(e,f,g,h,i),$async$y4)
case 3:s=t.c
if(s==null){w=1
break}r=A.bm(new C.dnn(d),null,x.H)
w=4
return A.b(A.af(s,!1).al(r),$async$y4)
case 4:w=5
return A.b(P.rs("resumo_mapas"),$async$y4)
case 5:q=k
if(t.c!=null)t.l(new C.dno(t,q))
case 1:return A.k(u,v)}})
return A.l($async$y4,v)},
bsW(d){var w,v=null,u=D.pN.gc3(D.pN),t=u.hQ(u,new C.dnW())
u=D.pN.gc3(D.pN)
w=u.ep(u,new C.dnX()).bA(0)
u=this.c
u.toString
return A.dL(B.K,v,new C.dnY(this,t,d,w),v,u,!0,!0,!0,v,v,v,!1,!1,x.N)},
aA_(d,e,f,g,h){var w,v,u,t=null,s=A.q(g?18:14),r=g?58:40,q=g?58:40,p=B.bU.j(g?0.3:0.14),o=g?A.ah(F.e3.j(0.7),1):t,n=e.b.a,m=n[3],l=n[2],k=A.u(t,A.am(m,l,t,t,t,g?32:23),B.h,t,t,new A.r(p,t,o,t,t,t,B.af),t,q,t,t,t,t,t,r)
r=n[0]
r=A.d(r,t,1,t,t,!1,A.ad(t,t,B.f,t,t,t,t,t,t,t,t,g?19:14.5,t,t,B.q,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
q=g?5:4
p=x.p
q=A.a([new A.cJ(B.aU,B.a2,B.h,r,t),new A.aa(t,q,t,t)],p)
if(g)q.push(A.d(n[1],t,2,B.x,t,t,A.ad(t,t,B.f.j(0.82),t,t,t,t,t,t,t,t,13,t,t,t,t,1.25,!0,t,t,t,t,t,t,t,t),t,t,t))
else q.push(A.d(n[1],t,3,B.IK,t,!0,AH.Jf,t,t,t))
w=A.w(q,B.n,t,B.aq,B.e,0,B.j)
r=e.a
q=x.O
v=new C.ai8(g,h,f,new A.z("mapas-acessar-"+r,q))
o=g?148:96
n=g?D.c3j:t
m=g?t:D.aWN
l=g?B.bU:B.d0
l=A.ah(l,g?1.6:1)
u=g?A.a([new A.bu(0,B.am,B.bU.j(0.28),B.iw,18)],x.V):t
p=g?A.dR(s,new A.aK(B.Q,t,B.X,B.u,A.a([D.dyo,new A.B(B9.a1t,A.w(A.a([A.F(A.a([k,B.ez,A.a1(w,1)],p),B.i,t,B.d,B.e,0,t),B.z,new A.bM(B.aE,t,t,v,t)],p),B.i,t,B.d,B.e,0,B.j),t)],p),t),B.a1,t):new A.B(D.b6x,A.F(A.a([k,Aj.wk,A.a1(w,1),B.ag,v],p),B.i,t,B.d,B.e,0,t),t)
return A.b3(!1,B.H,!0,s,A.aG(!1,s,!0,A.u(t,p,B.h,t,new A.aE(0,1/0,o,1/0),new A.r(m,t,l,s,u,n,B.l),t,t,t,t,B.W,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.dnE(d,e),t,t,t,t,t,t,t),B.h,B.K,0,new A.z("mapas-formato-"+r,q),t,t,t,t,B.U)},
RN(){var w=0,v=A.m(x.H),u=this,t
var $async$RN=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.dL(B.K,null,new C.dop(),null,t,!0,!0,!1,null,null,null,!1,!1,x.H),$async$RN)
case 2:return A.k(null,v)}})
return A.l($async$RN,v)},
A(d){var w,v=this,u=null,t=v.dy==null,s=t&&v.fr==null&&v.at==="todos",r=A.a([t?v.bUK(d):v.bUL(d)],x.p)
if(v.k3){t=B.D.j(0.86)
w=A.q(22)
r.push(A.cN(0,new A.fs(t,!0,A.aR(A.u(u,D.b_Z,B.h,u,u,new A.r(B.y,u,A.ah(B.d0,1),w,u,u,B.l),u,u,u,u,AJ.r3,u,u,300),u,u,u),u),u,0,0,0))}return A.bEd(s,A.b3(!1,B.H,!0,u,new A.aK(B.Q,u,B.X,B.u,r,u),B.h,B.M,0,u,u,u,u,u,B.U),new C.doX(v),x.K)},
bUK(d){var w,v,u=this,t=null,s=A.ae(d,B.Y,x.w).w.a.a>=1024,r=s?56:16,q=B.b.p(u.ax).length!==0,p=q?u.bPP():C.etW(u.a2N(u.as),u.ax),o=new C.doK(),n=u.axI(d,s),m=s?n:n-32,l=x.p
m=A.a([new G.dh(new A.aK(B.Q,t,B.X,B.h,A.a([new A.B(new A.P(0,m,0,0),u.bko(s),t),u.bGg(d)],l),t),t),new A.iL(new A.P(r,14,r,0),new G.dh(o.$1(u.bi2()),t),t)],l)
if(q){w=p.length
v=w===1?"":"s"
m.push(new A.iL(new A.P(r,16,r,48),new G.dh(o.$1(A.w(A.a([A.d(""+w+" resultado"+v+" em mat\xe9rias, temas, constitui\xe7\xf5es, c\xf3digos, estatutos, leis e s\xfamulas",t,t,t,t,t,V.fa,t,t,t),B.z,new C.doL(u,p).$0()],l),B.as,t,B.d,B.e,0,B.j)),t),t))}else{w=s?r:0
B.c.v(m,A.a([new A.iL(new A.P(r,20,w,0),new G.dh(o.$1(u.bRG()),t),t),new A.iL(new A.P(r,24,r,0),new G.dh(o.$1(u.btC()),t),t),new A.iL(new A.P(r,24,r,48),new G.dh(o.$1(u.bRI()),t),t)],l))}return G.oe(t,t,t,t,m)},
bPP(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1="materias",a2=E.dC(a0.ax),a3=A.a([],x.A),a4=A.ar(x.N)
for(w=a0.gaOy(),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
s=E.dC(t.b+" "+t.d)
if(A.dm(s,a2,0)&&a4.E(0,t.a))a3.push(t)}for(w=J.ag(a0.d);w.t();){v=w.gC(w)
for(s=v.c,r=s.length,q=v.a,p="T\xf3pico \xb7 "+q+" \xb7 ",o="Mat\xe9ria jur\xeddica brasileira: "+q+'. Foque no subt\xf3pico "',n="Tema \xb7 "+q+" \xb7 ",u=0;u<s.length;s.length===r||(0,A.J)(s),++u){m=s[u]
l=m.a
k=E.dC(l)
if(A.dm(k,a2,0)){t=B.c.eV(a0.gCU(),new C.doq(v),new C.dor(v,m))
j=t.a+"|"+l
if(a4.E(0,j))a3.push(new C.iI(j,l,a1,n+m.b+" subtemas",t.e,"","","",q))}for(k=m.c,i=k.length,h=p+l,g=0;g<k.length;k.length===i||(0,A.J)(k),++g){f=k[g]
e=f.b
d=E.dC(e)
if(!A.dm(d,a2,0))continue
j="subtema:"+f.a
if(a4.E(0,j))a3.push(new C.iI(j,e,a1,h,o+e+'", dentro de "'+l+'".',"","","",q))
if(a3.length>=100)return a3}}}return A.bX(a3,0,A.cv(100,"count",x.S),x.L).bA(0)},
bGg(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="PlayfairDisplay",d=x.w,a0=A.ae(a2,B.Y,d).w.a.a>=1024,a1=a0?0:A.ae(a2,B.by,d).w.r.b
d=this.axI(a2,a0)
w=A.cN(0,new A.qx(A.dY("assets/images/praticar/mapas-mentais-hero.webp",D.WG,f,f,f,f,new C.do5(),!1,B.b5,B.b3,!0,f,f,f,f,f),D.WG,!0,f),f,0,0,0)
v=a0?56:16
u=a0?16:14+a1
t=a0?56:16
s=a0?14:18
r=a0?8:14
q=a0?25:28
p=x.g5
q=A.d("Mapas",f,f,f,f,f,A.ad(f,f,B.f,f,f,f,f,f,e,f,f,q,f,f,B.q,f,1.02,!0,f,f,f,f,f,A.a([new A.eW(B.D,B.G,8)],p),f,f),f,f,f)
o=a0?27:30
p=A.d("Mentais",f,f,f,f,f,A.ad(f,f,A.dB(4290807036),f,f,f,f,f,e,f,f,o,B.bG,f,B.q,f,1.02,!0,f,f,f,f,f,A.a([new A.eW(A.dB(2796049911),B.G,14)],p),f,f),f,f,f)
o=a0?5:8
n=x.p
m=A.F(A.a([A.u(f,f,B.h,f,f,new A.r(f,f,f,A.q(999),f,D.c4z,B.l),f,f,f,f,f,f,f,3),Aw.j4,D.bbb],n),B.as,f,B.d,B.e,0,f)
l=a0?8:9
k=this.r
if(k==null)j="Contando mapas mentais..."
else j=k===1?"1 mapa mental dispon\xedvel":E.vO(k)+" mapas mentais dispon\xedveis"
i=B.D.j(0.48)
h=A.q(999)
g=A.ah(F.e3.j(0.58),1)
return A.u(f,new A.aK(B.Q,f,B.X,B.u,A.a([w,D.dyh,D.dyR,A.cN(0,new A.B(new A.P(v,u,t,s),A.w(A.a([new A.dV(this.gaHH(),"Voltar",f),new A.aa(f,r,f,f),q,p,new A.aa(f,o,f,f),new A.q_(m,f),new A.aa(f,l,f,f),A.b5(f,f,f,new A.eL(!0,new A.bM(B.a2,f,f,new A.b6(B.Xw,new A.cJ(B.aU,B.a2,B.h,A.u(f,A.F(A.a([D.byL,B.iB,A.d(j,f,1,f,f,f,D.e3l,f,f,f)],n),B.i,f,B.d,B.F,0,f),B.h,f,f,new A.r(i,f,g,h,B.a9B,f,B.l),f,f,D.feM,f,Ag.nF,f,f,f),f),f),f),f),!1,f,f,f,f,!1,f,!1,f,f,f,f,f,f,f,f,f,f,f,f,j,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.S,f),B.bJ],n),B.n,f,B.d,B.e,0,B.j),f),f,0,0,0)],n),f),B.a1,f,f,D.aJM,f,d,D.fem,f,f,f,f,f)},
axI(d,e){var w,v,u=e?0:A.ae(d,B.by,x.w).w.r.b,t=A.bO(d,B.bq)
t=t==null?null:t.gbV()
w=(t==null?B.aM:t).b0(0,10)/10
v=w>1?B.k.K((w-1)*160,0,110):0
return(e?225:250+u)+v},
bi2(){var w=this,v=null,u=A.q(26),t=A.ah(B.d0,1)
return A.u(v,A.F(A.a([w.a_f(B.d7,"Favoritos",new C.dnv(w)),w.a_f(B.e6,"Recentes",new C.dnw(w)),w.a_f(B.dW,"Sugeridos",new C.dnx(w)),w.a_f(AS.ik,"Sobre",new C.dny(w))],x.p),B.i,v,B.d,B.e,0,v),B.h,v,v,new A.r(B.y,v,t,u,v,v,B.l),v,v,D.fbG,v,D.b9i,v,v,v)},
a_f(d,e,f){var w=null
return A.a1(A.b3(!1,B.H,!0,A.q(18),A.aG(!1,A.q(18),!0,new A.B(D.b9_,A.w(A.a([A.am(d,F.e3,w,w,w,22),A0.fk,A.d(e.toUpperCase(),w,1,B.x,w,w,D.edY,w,w,w)],x.p),B.i,w,B.d,B.F,0,B.j),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,B.K,0,w,w,w,w,w,B.U),1)},
bko(d){var w=this,v=null,u=w.ajz(w.p1,"Pesquisar mat\xe9ria, c\xf3digo, tema de mapas mentais...",new C.dnA(w),w.ax),t=d?B.cL:B.fd,s=d?B.uI:B.yp,r=x.p
return A.u(v,new A.aK(B.Q,v,B.X,B.u,A.a([A2.arS,new A.B(s,d?A.F(A.a([D.bbN,B.ez,new A.aa(520,v,u,v)],r),B.i,v,B.d,B.e,0,v):A.w(A.a([D.elD,B.Z,u],r),B.i,v,B.d,B.e,0,B.j),v)],r),v),B.a1,v,v,new A.r(v,v,v,t,v,B.z1,B.l),v,v,D.fel,v,v,v,v,v)},
ajz(d,e,f,g){var w=null,v=A.q(999),u=A.ah(B.f.j(0.15),1),t=A.ad(w,w,B.f.j(0.72),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),s=A.u(w,As.ve,B.h,w,w,D.XM,w,40,w,B.dT,w,w,w,40)
return A.u(w,A.d3(w,B.t,!1,w,!0,B.u,w,A.d5(),d,w,w,w,w,w,2,A.em(w,B.jW,w,D.b5z,w,w,"",w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,t,e,w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,s,w,w,w,w,w,w,g.length===0?w:A.bd(w,w,w,w,A.am(B.cQ,B.f.j(0.72),w,w,w,18),w,w,new C.dnB(d,f),w,w,w,"Limpar busca",w),w,w,w,w,w,w),B.E,!0,w,w,!0,w,!1,w,B.aT,w,w,w,w,w,w,w,60,w,1,w,w,!1,"\u2022",w,f,w,w,w,!1,w,w,!1,w,!0,w,B.an,w,w,w,w,w,w,w,w,w,w,w,B.l6,!0,B.ah,w,B.b1,w,w,w,w),B.h,w,w,new A.r(At.qB,w,u,v,w,w,B.l),w,60,D.fgV,w,w,w,w,w)},
amO(d){var w=null
return new A.B(B.cP,A.F(A.a([A.u(w,w,B.h,w,w,new A.r(B.bU,w,w,A.q(999),w,w,B.l),w,20,w,w,w,w,w,4),B.N,A.a1(A.d(d.toUpperCase(),w,1,B.x,w,w,B.aws,w,w,w),1)],x.p),B.i,w,B.d,B.e,0,w),w)},
bRG(){var w,v=this,u=null,t=v.gCU(),s=v.c
s.toString
s=A.ae(s,B.Y,x.w).w
w=v.amO("\xc1reas do Direito")
s=s.a.a>=1024?0:16
return A.w(A.a([w,B.z,new A.aa(u,164,A7.fX(!0,180,u,new C.dos(v,t),t.length,u,new A.P(0,0,s,0),B.ep,u,B.a9,new C.dot(),!1),u)],x.p),B.n,u,B.d,B.e,0,B.j)},
blt(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=D.Fx[B.m.a3(e,8)],i=l.c
i.toString
i=A.ae(i,B.Y,x.w).w
w=d.a
v=B.c.k(l.w,w)
u=A.q(18)
i=i.a.a>=1024?176:148
t=A.q(18)
s=A.ah(j.j(0.42),1)
r=A.a([j.j(0.42),D.aZw,D.aZ1],x.W)
q=A.b9(k,A.am(l.QW(d),j.j(0.16),k,k,k,86),k,k,k,-14,8,k)
p=j.j(0.22)
o=A.q(12)
n=A.ah(j.j(0.45),1)
o=A.u(k,A.am(l.QW(d),j,k,k,k,21),B.h,k,k,new A.r(p,k,n,o,k,k,B.l),k,38,k,k,k,k,k,38)
p=v?"Remover dos favoritos":"Favoritar \xe1rea"
n=v?L.ml:B.d7
m=x.p
return A.b3(!1,B.H,!0,k,A.aG(!1,u,!0,A.u(k,new A.aK(B.Q,k,B.X,B.u,A.a([q,new A.B(B.b9,A.w(A.a([A.F(A.a([o,B.bJ,A.bd(k,k,k,k,A.am(n,v?F.e3:B.a4,k,k,k,18),k,k,new C.dnC(l,d),k,k,k,p,B.dN)],m),B.i,k,B.d,B.e,0,k),B.bJ,A.d(C.ecd(d.b),k,2,B.x,k,k,D.edq,k,k,k),B.aa,A.d(d.d,k,2,B.x,k,k,N.AU,k,k,k)],m),B.n,k,B.d,B.e,0,B.j),k)],m),k),B.a1,k,k,new A.r(k,k,s,t,I.a9y,new A.aY(B.aI,B.b2,B.O,r,B.dY,k),B.l),k,k,k,k,k,k,k,i),k,!0,k,k,k,k,new A.z("mapas-area-carrossel-"+w,x.O),k,k,k,k,k,k,new C.dnD(l,d),k,k,k,k,k,k,k),B.h,B.K,0,k,k,k,k,k,B.U)},
btC(){return A.w(A.a([this.amO("Explorar Cat\xe1logo"),B.z,A.d8(new C.do0(this))],x.p),B.n,null,B.d,B.e,0,B.j)},
Zy(d){return this.bdb(d)},
bdb(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o,n
var $async$Zy=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:n={}
u.l(new C.dna(u,d))
t=d.a
s=u.a2N(t)
r=D.GU.h(0,t)
if(r==null)r="Cat\xe1logo"
if(t==="sumulas")q=s.length===1?"tema":"temas"
else q=s.length===1?"lei":"leis"
n.a=""
t=$.aB()
p=new A.cq(B.b_,t)
o=u.c
o.toString
w=2
return A.b(A.dL(B.M,null,new C.dnb(n,u,s,d,r,q,p),Ab.qp,o,!0,!0,!0,AG.dK,null,null,!1,!0,x.H),$async$Zy)
case 2:p.a4$=t
p.Y$=0
return A.k(null,v)}})
return A.l($async$Zy,v)},
bFm(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=D.Fx[B.m.a3(e,8)],k=d.a,j=B.c.k(n.w,k),i=n.f.W(0,k),h=J.ds(n.ga3h())
h=h.ep(h,new C.dob(d))
w=h.gD(h)
h=A.q(16)
v=x.O
u=A.q(16)
t=A.ah(B.d0,1)
s=A.am(n.QW(d),l,new A.z("mapas-explorar-icone-"+k,v),m,m,27)
r=x.p
q=A.a([A.d(d.b,m,2,B.x,m,m,BG.AY,m,m,m)],r)
p=d.d
if(p.length!==0){if(!(w===0)){o=w===1?"":"s"
o=p+" \xb7 "+w+" conclu\xeddo"+o
p=o}q.push(A.d(p,m,1,B.x,m,m,U.mY,m,m,m))}s=A.a([new A.aa(44,44,s,m),B.V,A.a1(A.w(q,B.n,m,B.aq,B.e,0,B.j),1)],r)
if(i)s.push(D.dmn)
r=j?"Remover dos favoritos":"Favoritar"
q=j?L.ml:B.d7
s.push(A.bd(m,m,m,m,A.am(q,j?F.e3:B.a4,m,m,m,18),m,m,new C.doc(n,d),m,m,m,r,B.dN))
s.push(N.EQ)
return A.b3(!1,B.H,!0,h,A.aG(!1,m,!0,A.u(m,A.F(s,B.i,m,B.d,B.e,0,m),B.h,m,AB.KK,new A.r(m,m,t,u,m,m,B.l),m,m,m,m,Ao.N6,m,m,m),m,!0,m,m,m,m,new A.z("mapas-explorar-item-"+k,v),m,m,m,m,m,m,new C.dod(n,d),m,m,m,m,m,m,m),B.a1,B.y,0,m,m,m,m,m,B.U)},
aHj(d,e){var w=null,v=D.Fx[B.m.a3(e,8)],u=x.p
return A.aG(!1,w,!0,A.u(w,A.F(A.a([A.am(this.QW(d),v,w,w,w,24),B.cd,A.a1(A.w(A.a([A.d(C.ecd(d.b),w,1,B.x,w,w,B1.e9,w,w,w),A.d(d.d,w,1,B.x,w,w,B.bx,w,w,w)],u),B.n,w,B.aq,B.e,0,B.j),1),B.V,A.am(B.c2,B.f.j(0.42),w,w,w,16)],u),B.i,w,B.d,B.e,0,w),B.h,w,B.i6,w,w,w,w,w,Az.a1e,w,w,w),w,!0,w,w,w,w,new A.z("mapas-area-lista-"+d.a,x.O),w,w,w,w,w,w,new C.do8(this,d),w,w,w,w,w,w,w)},
bRI(){var w=this.gCU()
return A.w(A.a([this.amO("\xc1reas do Direito"),B.z,A.d8(new C.dov(this,w))],x.p),B.n,null,B.d,B.e,0,B.j)},
aF_(d,e){var w,v,u,t=this,s=null
if(d.length===0)return t.a1g("Nenhum item encontrado. Tente alterar o termo de busca ou navegar por outras categorias.")
w=x.p
v=A.a([A.d8(new C.do3(t,A.bX(d,0,A.cv(t.ch,"count",x.S),A.a3(d).c).bA(0),e))],w)
if(d.length>t.ch){u=A.hf(s,s,s,s,s,s,s,s,s,B.f,s,s,B.ju,s,s,X.oy,s,s,s,s)
B.c.v(v,A.a([B.J,A.fv(A.d("Carregar mais itens ("+(d.length-t.ch)+" restantes)...",s,s,s,s,s,s,s,s,s),s,new C.do4(t),u)],w))}return A.w(v,B.as,s,B.d,B.e,0,B.j)},
bwF(d){return this.aF_(d,null)},
QW(d){var w,v=E.dC(d.b+" "+d.d)
if(B.b.k(v,"penal"))return B.cn
if(B.b.k(v,"civil"))return Ax.rg
if(B.b.k(v,"constitucional"))return B.cb
if(B.b.k(v,"trabalho"))return B.il
if(B.b.k(v,"tribut"))return AD.pn
if(B.b.k(v,"administr"))return B.eg
if(B.b.k(v,"consumidor"))return AA.P1
if(B.b.k(v,"previd"))return B.es
if(B.b.k(v,"ambiental"))return BF.v5
if(B.b.k(v,"sumula")||B.b.k(v,"jurisprud"))return B.cn
w=d.c
if(w==="materias")return B.aV
if(w==="constituicoes")return B.eg
if(w==="leis_penais")return B.cn
if(w==="estatutos")return B.he
return B.bW},
bmA(d,e,f){var w,v,u=this,t=null,s=D.Fx[B.m.a3(e,8)],r=d.a,q=B.c.k(u.w,r),p=u.f.W(0,r),o=A.q(16),n=A.u(t,t,B.h,t,t,new A.r(s.j(0.24),t,A.ah(B.d0,1),D.aIa,t,t,B.l),t,14,t,BE.uC,t,t,t,64),m=A.ah(B.d0,1),l=x.p,k=A.a([A.am(u.QW(d),s,t,t,t,27),B.bJ],l)
if(p){w=A.q(6)
k.push(A.u(t,D.eq7,B.h,t,t,new A.r(D.aUH,t,A.ah(I.a_U,1),w,t,t,B.l),t,t,t,t,Bf.Nz,t,t,t))}w=q?"Remover dos favoritos":"Salvar nos favoritos"
v=q?L.ml:B.d7
k.push(A.bd(t,t,t,t,A.am(v,q?F.e3:B.a4,t,t,t,18),t,t,new C.dnT(u,d),t,t,t,w,B.dN))
k=A.a([A.F(k,B.i,t,B.d,B.e,0,t),B.bJ,A.d(C.ecd(d.b),t,2,B.x,t,t,D.eb4,t,t,t)],l)
w=d.d
if(w.length!==0)B.c.v(k,A.a([B.cu,A.d(w,t,1,B.x,t,t,N.AU,t,t,t)],l))
return A.b3(!1,B.H,!0,t,A.aG(!1,o,!0,A.w(A.a([n,A.a1(A.u(t,A.w(k,B.n,t,B.d,B.e,0,B.j),B.h,t,t,new A.r(B.y,t,m,D.aHX,t,t,B.l),t,t,t,t,B.uD,t,t,1/0),1)],l),B.n,t,B.d,B.e,0,B.j),t,!0,t,t,t,t,new A.z("mapas-item-"+r,x.O),t,t,t,t,t,t,new C.dnU(u,f,d),t,t,t,t,t,t,t),B.h,B.K,0,t,t,t,t,t,B.U)},
tP(d){return this.bVF(d)},
bVF(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o
var $async$tP=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:o=d.a
w=B.b.k(o,"|")?3:4
break
case 3:s=A.a(o.split("|"),x.s)
r=B.c.eV(t.gCU(),new C.doP(s),new C.doQ(d))
q=E.b66(t.d,d.x)
if(q==null)p=null
else{o=q.c
p=A.eZ(new A.W(o,new C.doR(s),A.a3(o).i("W<1>")))}w=5
return A.b(t.xY(r,p),$async$tP)
case 5:w=1
break
case 4:w=B.b.R(o,"subtema:")?6:7
break
case 6:w=8
return A.b(t.aNd(B.c.eV(t.gCU(),new C.doS(d),new C.doT(d)),"tema",d.b,B.b.p(B.c.gam(d.d.split("\xb7")))),$async$tP)
case 8:w=1
break
case 7:w=9
return A.b(t.ZC(d),$async$tP)
case 9:case 1:return A.k(u,v)}})
return A.l($async$tP,v)},
a1h(d,e){var w=null,v=A.q(16),u=x.p
v=A.a([A.u(w,D.buG,B.h,w,w,new A.r(B.y,w,A.ah(B.d0,1),v,w,w,B.l),w,52,w,w,w,w,w,52),B.a7,A.d(d,w,w,w,w,w,A6.AL,B.I,w,w)],u)
if(e!=null)B.c.v(v,A.a([B.J,A.fv(B.cN,w,e,w)],u))
return new A.B(I.Nw,A.w(v,B.i,w,B.d,B.e,0,B.j),w)},
a1g(d){return this.a1h(d,null)},
BF(d){return this.bcZ(d)},
bcZ(d){var w=0,v=A.m(x.H),u=this,t,s
var $async$BF=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:u.l(new C.dn0(u,d))
switch(d){case"favoritos":t="Favoritos"
break
case"recentes":t="Recentes"
break
case"sugeridos":t="Sugeridos"
break
default:t="Sobre"
break}s=u.c
s.toString
w=2
return A.b(A.af(s,!1).al(A.bm(new C.dn1(u,d,t),new A.fB("/mapas-mentais/"+d,null),x.z)),$async$BF)
case 2:if(u.c!=null)u.l(new C.dn2(u))
return A.k(null,v)}})
return A.l($async$BF,v)},
bFz(d,e){var w,v,u,t,s,r,q=this
if(d==="sugeridos"){if(q.y.length!==0){w=x.p
v=A.a([],w)
for(u=q.y,t=u.length,s=0;s<u.length;u.length===t||(0,A.J)(u),++s)B.c.v(v,A.a([q.aA2(u[s],e),O.f9],w))
return A.w(v,B.as,null,B.d,B.e,0,B.j)}return q.aF_(C.faK(q.a2N(q.as),new A.aL(Date.now(),0,!1)),new C.doi(q,e))}w=d==="favoritos"
r=w?q.w:q.x
if(r.length===0)return q.a1g(w?"Nenhum mapa favoritado ainda.":"Nenhum mapa aberto ainda.")
w=x.p
v=A.a([],w)
for(u=r.length,s=0;s<r.length;r.length===u||(0,A.J)(r),++s)B.c.v(v,A.a([q.aA2(r[s],e),O.f9],w))
return A.w(v,B.as,null,B.d,B.e,0,B.j)},
aA2(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.Q.h(0,d)
if(l==null)l=B.bN
w=J.R(l)
v=C.e2(w.h(l,"label")).length===0?d:C.e2(w.h(l,"label"))
u=C.e2(w.h(l,"categoria"))
t=this.f.h(0,d)
w=A.q(16)
s=A.q(16)
r=A.q(16)
q=A.ah(B.d0,1)
p=A.d(v,m,2,B.x,m,m,B.h4,m,m,m)
o=D.GU.h(0,u)
if(o==null)o="Mapa"
n=x.p
return A.b3(!1,B.H,!0,w,A.aG(!1,s,!0,A.u(m,A.F(A.a([D.bvh,B.V,A.a1(A.w(A.a([p,B.cu,A.d(o+(t==null?"":" \xb7 Pronto"),m,m,m,m,m,U.mY,m,m,m)],n),B.n,m,B.d,B.e,0,B.j),1),B3.jE],n),B.i,m,B.d,B.e,0,m),B.h,m,m,new A.r(m,m,q,r,m,m,B.l),m,m,m,m,B.b9,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.dnS(this,e,d),m,m,m,m,m,m,m),B.h,B.y,0,m,m,m,m,m,B.U)},
NS(d){return this.bdd(d)},
bdd(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$NS=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:j=t.Q.h(0,d)
if(j==null)j=B.bN
s=J.R(j)
r=C.e2(s.h(j,"item_key")).length===0?B.c.gN(d.split("#")):C.e2(s.h(j,"item_key"))
q=t.gaOy()
p=A.eZ(new A.W(q,new C.dnc(r),A.a3(q).i("W<1>")))
if(p==null){q=C.e2(s.h(j,"item_label")).length===0?C.e2(s.h(j,"label")):C.e2(s.h(j,"item_label"))
o=C.e2(s.h(j,"categoria")).length===0?"materias":C.e2(s.h(j,"categoria"))
n=C.e2(s.h(j,"area"))
m=C.e2(s.h(j,"slug"))
l=C.e2(s.h(j,"lei_id"))
p=new C.iI(r,q,o,"","Tema jur\xeddico brasileiro: "+C.e2(s.h(j,"label"))+".",l,m,"",n)}k=t.f.h(0,d)
w=k!=null?3:4
break
case 3:q=C.e2(s.h(j,"label"))
o=C.e2(s.h(j,"tema"))
w=5
return A.b(t.y4(k,d,p,q,C.e2(s.h(j,"subtema")),o),$async$NS)
case 5:w=1
break
case 4:w=6
return A.b(t.ZC(p),$async$NS)
case 6:case 1:return A.k(u,v)}})
return A.l($async$NS,v)},
bTt(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=new C.doF(),f=new C.doG()
if(this.z.length!==0){w=A.a([],x.T)
for(v=this.z,u=v.length,t=0;t<v.length;v.length===u||(0,A.J)(v),++t){s=v[t]
w.push(new A.e9([s.a,s.b,s.c,g.$1(s.d),f.$1(s.e)]))}r=w}else r=D.cj4
w=x.p
v=A.a([D.es3,B.L,D.ehn,B.aR],w)
for(u=r.length,t=0;t<r.length;r.length===u||(0,A.J)(r),++t){q=new A.ao(18,18)
p=new A.at(B.d0,1,B.B,-1)
o=r[t].a
n=o[3].j(0.12)
m=new A.ao(14,14)
l=new A.at(o[3].j(0.3),1,B.B,-1)
m=A.u(h,A.am(o[4],o[3],h,h,h,27),B.h,h,h,new A.r(n,h,new A.br(l,l,l,l),new A.aC(m,m,m,m),h,h,B.l),h,50,h,h,h,h,h,50)
n=A.d(o[0],h,h,h,h,h,T.dM,h,h,h)
k=A.d(o[1],h,h,h,h,h,D.axB,h,h,h)
j=B.D.j(0.32)
i=new A.ao(10,10)
l=new A.at(B.d0,1,B.B,-1)
B.c.v(v,A.a([A.u(h,A.F(A.a([m,B.cd,new A.aN(1,B.P,A.w(A.a([n,B.dL,k,B6.Ij,A.u(h,A.w(A.a([D.eoE,B.aa,A.d(o[2],h,h,h,h,h,D.e2D,h,h,h)],w),B.n,h,B.d,B.e,0,B.j),B.h,h,h,new A.r(j,h,new A.br(l,l,l,l),new A.aC(i,i,i,i),h,h,B.l),h,h,h,h,B.a0Z,h,h,h)],w),B.n,h,B.d,B.e,0,B.j),h)],w),B.n,h,B.d,B.e,0,h),B.h,h,h,new A.r(B.y,h,new A.br(p,p,p,p),new A.aC(q,q,q,q),h,h,B.l),h,h,h,h,B.ee,h,h,h),B.a7],w))}return A.aR(new A.b6(B.BK,A.w(v,B.as,h,B.d,B.e,0,B.j),h),h,h,h)},
bUL(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.dy
n.toString
w=A.ae(d,B.Y,x.w).w.a.a>=1024?56:16
v=D.GU.h(0,n.c)
if(v==null)v="Cat\xe1logo"
u=p.fr
t=u==null
s=t?"":" \u203a "+n.b
s=A.d("In\xedcio \u203a "+v+s,o,1,B.x,o,o,U.mY,o,o,o)
v=t?o:u.a
u=x.p
v=A.a([new A.dV(p.gaHH(),"Voltar",o),B.cd,A.a1(A.w(A.a([s,B.cu,A.d(v==null?n.b:v,o,1,B.x,o,o,T.dM,o,o,o)],u),B.n,o,B.d,B.e,0,B.j),1)],u)
t=n.d
if(B.b.k(t,"\xb7")){s=B.bU.j(0.18)
r=A.q(7)
q=A.ah(B.bU.j(0.35),1)
v.push(A.u(o,A.d(B.b.p(B.c.gN(t.split("\xb7"))).toUpperCase(),o,o,o,o,o,D.e9r,o,o,o),B.h,o,o,new A.r(s,o,q,r,o,o,B.l),o,o,o,o,B.nJ,o,o,o))}return A.w(A.a([A.u(o,A.aR(new A.b6(D.Xo,A.F(v,B.i,o,B.d,B.e,0,o),o),o,o,o),B.h,o,o,I.KN,o,o,o,o,new A.P(w,12,w,12),o,o,o),A.a1(A.d8(new C.doO(p,w,n)),1)],u),B.i,o,B.d,B.e,0,B.j)},
bFF(d){var w,v,u,t,s,r,q=this,p=E.dC(q.ay),o=A.a([],x.gP)
for(w=p.length!==0,v=0;u=q.fx,v<u.length;++v){if(w){u=E.dC(u[v].a)
u=A.dm(u,p,0)}else u=!0
if(u)o.push(new A.X(v,q.fx[v]))}B.c.bg(o,new C.dok())
if(o.length===0){o=B.b.p(q.ay).length===0
w=o?"Nenhum t\xf3pico de mapa mental em "+d.b+" ainda. Toque em tentar de novo ou volte para outra mat\xe9ria.":"Nenhum t\xf3pico encontrado para esse termo."
return q.a1h(w,o?new C.dol(q,d):null)}w=x.p
u=A.a([],w)
for(t=o.length,s=0;s<o.length;o.length===t||(0,A.J)(o),++s){r=o[s]
B.c.v(u,A.a([q.bFt(d,r.b,r.a),B.z],w))}return A.w(u,B.as,null,B.d,B.e,0,B.j)},
bFt(d,e,f){var w,v,u,t=this,s=null,r=e.a,q=C.Vn(d,r,"tema"),p=B.c.k(t.w,q),o=t.f.W(0,q),n=A.q(18),m=A.q(18),l=A.ah(B.f.j(0.08),1)
r=A.d(r,s,s,s,s,!0,D.e8S,s,s,s)
w=e.b
v=w===1?"subtema":"subtemas"
u=x.p
v=A.a([A.d(""+w+" "+v,s,s,s,s,s,B.bx,s,s,s)],u)
if(o)B.c.v(v,A.a([B.N,D.ayr],u))
r=A.a1(A.w(A.a([r,A0.fk,A.F(v,B.i,s,B.d,B.e,0,s)],u),B.n,s,B.d,B.e,0,B.j),1)
w=p?"Remover dos favoritos":"Favoritar tema"
v=p?L.ml:B.d7
return A.b3(!1,B.H,!0,s,A.aG(!1,n,!0,A.u(s,A.F(A.a([D.dmt,B.ez,r,A.bd(s,s,s,s,A.am(v,p?F.e3:B.a4,s,s,s,19),s,s,new C.dog(t,q,d,e),s,s,s,w,B.dN),AT.pq],u),B.n,s,B.d,B.e,0,s),B.h,s,s,new A.r(D.aUo,s,l,m,s,s,B.l),s,s,s,s,D.b7D,s,s,s),s,!0,s,s,s,s,new A.z("mapas-lista-tema-"+f,x.O),s,s,s,s,s,s,new C.doh(t,e),s,s,s,s,s,s,s),B.h,B.K,0,s,s,s,s,s,B.U)},
bFD(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.fr
k.toString
w=E.dC(m.ay)
v=A.a([],x.ar)
for(u=w.length!==0,t=0;s=m.fy,t<s.length;++t){if(u){s=E.dC(s[t].b)
s=A.dm(s,w,0)}else s=!0
if(s)v.push(new A.X(t,m.fy[t]))}if(v.length===0)return m.a1g("Nenhum subtema encontrado para este t\xf3pico.")
u=m.c
u.toString
s=k.a
u=A.ae(u,B.ak,x.w).w.ax?B.a_:B.Dg
r=x.p
q=A.a([A.d("Subtemas de "+s+" ("+v.length+")",l,l,l,l,l,V.fa,l,l,l),B.z],r)
for(p=v.length,o=0;o<v.length;v.length===p||(0,A.J)(v),++o){n=v[o]
B.c.v(q,A.a([m.bFs(d,k,n.b,n.a),O.f9],r))}return A.fp(new C.doj(),A.w(q,B.as,l,B.d,B.e,0,B.j),B.ax,u,new A.z("mapas-subtemas-"+s,x.O),l,new A.aM(0,1,x.Y),x.i)},
bFs(d,e,f,g){var w,v,u,t,s=this,r=null,q=f.b,p=C.Vn(d,e.a+" "+q,"tema"),o=B.c.k(s.w,p),n=s.f.h(0,p),m=A.q(14),l=A.ah(B.d0,1),k=B.bU.j(0.14),j=A.ah(B.bU.j(0.3),1)
j=A.u(r,A.aR(A.d(""+(g+1),r,r,r,r,r,D.e9Q,r,r,r),r,r,r),B.h,r,r,new A.r(k,r,j,r,r,r,B.af),r,29,r,r,r,r,r,29)
q=B.b.p(q)
w=B.b.cD(q,A.V("^\\d{1,3}\\s*[.)]\\s+",!0,!1,!1,!1),"")
q=A.a1(A.d(w.length===0?q:w,r,r,r,r,!0,D.e1X,r,r,r),1)
k=o?"Remover dos favoritos":"Salvar nos favoritos"
v=o?L.ml:B.d7
k=A.bd(r,r,r,r,A.am(v,o?F.e3:B.a4,r,r,r,19),r,r,new C.doe(s,p,d,f,e),r,r,r,k,r)
v=n==null
u=v?R.jm.j(0.18):R.jm
t=v?F.e3:B.f
u=A.c_(u,r,r,r,r,t,r,B.hX,Ay.yk,r,r,v?D.Xa:B.A,r,r)
return A.u(r,A.F(A.a([j,B.V,q,k,A.cM(A.d(v?"Gerar":"Ver",r,r,r,r,r,r,r,r,r),r,new C.dof(s,d,f,e),u)],x.p),B.i,r,B.d,B.e,0,r),B.h,r,r,new A.r(B.y,r,l,m,r,r,B.l),r,r,r,r,B.uD,r,r,r)},
bfL(d,e,f,g){var w=null,v=new C.dnp(this),u=A.q(999),t=A.ah(B.d0,1)
return A.u(w,A.F(A.a([v.$4("todos",D.bqq,"Todos",g),v.$4("capitulos",B.aV,"Cap\xedtulos",d),v.$4("favoritos",L.ml,"Favoritos",f),v.$4("concluidos",B.d1,"Conclu\xeddos",e)],x.p),B.i,w,B.d,B.e,0,w),B.h,w,w,new A.r(B.y,w,t,u,w,w,B.l),w,w,w,w,B.f3,w,w,w)},
bTp(c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=null,b6={},b7=E.dC(b4.ay),b8=J.bK(b4.go,new C.dox(b7)),b9=A.I(b8,b8.$ti.i("L.E"))
b8=A.a3(b9).i("W<1>")
w=b8.i("L.E")
v=A.I(new A.W(b9,new C.doy(b4,c0),b8),w)
u=A.I(new A.W(b9,new C.doz(b4,c0),b8),w)
t=J.bK(b4.go,new C.doA(b4,c0)).gD(0)
b8=x.N
w=A.ar(b8)
for(s=b9.length,r=0;q=b9.length,r<q;b9.length===s||(0,A.J)(b9),++r){q=b9[r].f
if(q.length!==0)w.E(0,q)}p=w.a
switch(b4.cx){case"favoritos":w=v
break
case"concluidos":w=u
break
default:w=b9
break}s=v.length
q=b4.bfL(p,u.length,s,q)
s=J.aq(b4.go)
o=s===0?0:B.k.K(t/s,0,1)
n=x.p
m=A.w(A.a([q,B.z,A.w(A.a([A.F(A.a([D.bw_,B.aW,A.a1(A.d(t===0?"Nenhum mapa conclu\xeddo nesta lei ainda":""+t+" de "+s+" mapas conclu\xeddos nesta lei",D.ffa,b5,b5,b5,b5,V.fa,b5,b5,b5),1),A.d(""+B.k.a6(o*100)+"%",b5,b5,b5,b5,b5,Aq.Vh,b5,b5,b5)],n),B.i,b5,B.d,B.e,0,b5),B.ai,A.fR(B.f.j(0.08),A.q(999),b5,D.flc,6,o,D.aCE)],n),B.as,b5,B.d,B.e,0,B.j)],n),B.as,b5,B.d,B.e,0,B.j)
if(w.length===0){b8=b4.cx
if(b8==="favoritos")w="Nenhum artigo favoritado nesta lei ainda. Toque no marcador de um artigo para ele aparecer aqui."
else w=b8==="concluidos"?"Nenhum mapa conclu\xeddo nesta lei ainda. Abra um mapa e toque em Concluir para ele aparecer aqui.":"Nenhum artigo encontrado nesta lei."
return new G.dh(A.w(A.a([m,b4.a1h(w,b8==="todos"&&J.bE(b4.go)&&B.b.p(b4.ay).length===0?new C.doB(b4,c0):b5)],n),B.as,b5,B.d,B.e,0,B.j),b5)}s=x.S
l=A.bX(w,0,A.cv(b4.CW,"count",s),A.a3(w).c).bA(0)
k=B.c.aN(l,new C.doC())
q=b4.c
q.toString
q=A.bO(q,B.bq)
j=q==null?b5:q.gbV()
if(j==null)j=B.aM
i=c0.a+"|"+b4.cx+"|"+b4.ay+"|"+B.k.a6(c1)+"|"+B.k.aZ(j.b0(0,10),2)+"|"+l.length+"|"+k+"|"+B.c.gN(l).b+"|"+B.c.gam(l).b
b6.a=null
if(b4.db===i)b6.a=b4.dx
else{h=B.k.K(c1-28-48-76,80,1/0)
for(q=l.length,g=x.x,f=x.R,e=x.D,d=0,r=0;r<l.length;l.length===q||(0,A.J)(l),++r){a0=l[r]
a1=A.V("^art\\.?\\s*",!1,!1,!1,!1)
a2=A.h7(a0.b,a1,"",0)
a1=b4.c.a0(e)
if(a1==null)a1=B.hR
a3=A.a([new A.bn("Art. "+a2,b5,b5,B.a3,b5,b5,b5,b5,b5,b5,D.e9f)],f)
a4=a0.d
if(a4.length!==0)a3.push(new A.bn(" \xb7 "+a4,b5,b5,B.a3,b5,b5,b5,b5,b5,b5,D.e0w))
a4=b4.c.a0(g).w
a5=j.u(0,B.ia)?new A.ld(1):j
a6=new A.n6(new A.bn(b5,a3,b5,B.a3,b5,b5,b5,b5,b5,b5,a1.w),B.ah,a4,a5,b5,b5,b5,b5,B.bE,b5,B.c6)
a6.Fo(h)
a1=a6.b.a.c
if(a1.gbf(a1)>d){a1=a6.b.a.c
d=a1.gbf(a1)}a6.m()}a7=k?5+j.b0(0,12)*1.4*2:0
a8=28+d+a7+2
a9=a8<76?76:a8
b6.a=a9
b4.db=i
b4.dx=a9}q=x.u
b0=A.a([],q)
if(b4.cx==="capitulos")for(q=l.length,b1=b5,r=0;r<l.length;l.length===q||(0,A.J)(l),++r){a0=l[r]
b2=a0.f
if(b2!==b1){b0.push(new A.X(b2,b5))
b1=b2}b0.push(new A.X(b5,a0))}else{q=A.a([],q)
for(g=l.length,r=0;r<l.length;l.length===g||(0,A.J)(l),++r)q.push(new A.X(b5,l[r]))
B.c.v(b0,q)}b3=A.K(b8,s)
for(b8=w.length,r=0;s=w.length,r<s;w.length===b8||(0,A.J)(w),++r){s=w[r].f
q=b3.h(0,s)
b3.n(0,s,(q==null?0:q)+1)}switch(b4.cx){case"concluidos":b8=s===1?"1 conclu\xeddo nesta lei":E.vO(s)+" conclu\xeddos nesta lei"
break
case"favoritos":b8=s===1?"1 favorito nesta lei":E.vO(s)+" favoritos nesta lei"
break
case"capitulos":b8=E.vO(s)+" artigos em "+E.vO(p)+" cap\xedtulos"
break
default:b8=E.vO(s)+" artigos"
break}n=A.a([new G.dh(A.w(A.a([m,B.a7,A.d(b8,b5,b5,b5,b5,b5,V.fa,b5,b5,b5),B.z],n),B.as,b5,B.d,B.e,0,B.j),b5),new A.ru(new A.pl(new C.doD(b6,b4,b0,b3,c0,k),b0.length,!0,!0,!0,0,A.xG(),b5),b5)],n)
if(w.length>l.length){b8=A.hf(b5,b5,b5,b5,b5,b5,b5,b5,b5,F.e3,b5,B.hX,b5,b5,b5,X.oy,b5,b5,b5,b5)
n.push(new G.dh(new A.B(B.ju,A.fv(A.d("Mostrar mais artigos ("+(w.length-l.length)+" restantes)",b5,b5,b5,b5,b5,b5,b5,b5,b5),D.fbI,new C.doE(b4),b8),b5),b5))}return new C.aJ_(n,b5)},
bGh(d,e,f,g){var w,v,u=this,t=null,s=B.b.cD(e.b,A.V("^art\\.?\\s*",!1,!1,!1,!1),""),r=C.Vn(d,s,"artigo"),q=B.c.k(u.w,r),p=u.f.h(0,r),o=C.fbk(e.c),n=A.q(14),m=A.ah(B.d0,1),l=A.a([A.bB(t,t,t,t,t,t,t,t,t,D.e8t,"Art. "+s)],x.R),k=e.d
if(k.length!==0)l.push(A.bB(t,t,t,t,t,t,t,t,t,D.ecR," \xb7 "+k))
k=x.p
l=A.a([A.eO(A.bB(l,t,t,t,t,t,t,t,t,t,t),t,t,t,t,t)],k)
if(g){w=u.c
w.toString
w=A.bO(w,B.bq)
w=w==null?t:w.gbV()
w=(w==null?B.aM:w).b0(0,12)
v=o.length===0?t:new A.bM(B.aI,t,t,A.d(o,t,2,B.x,t,t,AK.V6,t,t,t),t)
B.c.v(l,A.a([A0.fk,new A.aa(t,w*1.4*2,v,t)],k))}l=A.a([A.a1(A.w(l,B.n,t,B.d,B.e,0,B.j),1)],k)
k=J.v(u.ga3h(),r)
if((k==null?t:k.b)===!0)l.push(D.dm0)
k=q?"Remover dos favoritos":"Salvar nos favoritos"
w=q?L.ml:B.d7
l.push(A.bd(t,t,t,t,A.am(w,q?F.e3:B.a4,t,t,t,19),t,t,new C.do9(u,r,d,s,e),t,t,t,k,t))
k=p==null
w=k?R.jm.j(0.18):R.jm
v=k?F.e3:B.f
w=A.c_(w,t,t,t,t,v,t,D.dUp,D.b9v,t,t,k?D.Xa:B.A,t,t)
l.push(new A.aa(76,t,A.cM(A.d(k?"Gerar":"Ver",t,t,t,t,t,t,t,t,t),t,new C.doa(u,o,p,e,d,s),w),t))
return A.u(t,A.F(l,B.i,t,B.d,B.e,0,t),B.h,t,t,new A.r(B.y,t,m,n,t,t,B.l),t,f,new A.z("mapas-artigo-card-"+s,x.O),t,B.b9,t,t,t)}}
C.a2X.prototype={
A(d){var w=null
return new A.B(B.bl,A.F(A.a([A.u(w,w,B.h,w,w,D.XM,w,8,w,w,w,w,w,8),B.ag,A.a1(A.d(this.c,w,w,w,w,w,D.eaI,w,w,w),1)],x.p),B.i,w,B.d,B.e,0,w),w)}}
C.Mn.prototype={
J(){return new C.arp(A.iA(0,!0,null,null),A.a([],x.o))}}
C.arp.prototype={
gIY(){var w,v=this.e
if(v===$){this.a.toString
w=A.pJ()
v=new C.aE4(w)
v=this.e=v}return v},
ga0A(){var w=this.Q
return w==null?this.Q=!1:w},
a2(){this.a7()
this.a_Z()},
a_Z(){var w=0,v=A.m(x.H),u,t=this,s
var $async$a_Z=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(P.rs("resumo_mapas"),$async$a_Z)
case 3:s=e
if(t.c==null){w=1
break}t.l(new C.dLI(t,s))
case 1:return A.k(u,v)}})
return A.l($async$a_Z,v)},
a_2(){var w=0,v=A.m(x.H),u=this,t,s,r
var $async$a_2=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=!u.ga0A()
u.l(new C.dLG(u,r))
t=u.a.c
s=r?100:0
w=2
return A.b(P.jw("resumo_mapas",t.d,!1,r,null,s),$async$a_2)
case 2:return A.k(null,v)}})
return A.l($async$a_2,v)},
geM(){var w=this.as
return w===$?this.as=B.c.gN(C.b63(A.a([this.a.c],x.B))):w},
gaAa(){var w,v=this
if(C.e2(v.geM().r.h(0,"central")).length!==0)w=C.e2(v.geM().r.h(0,"central"))
else w=C.e2(v.geM().r.h(0,"raiz")).length!==0?C.e2(v.geM().r.h(0,"raiz")):v.geM().f
return w},
gaks(){var w=this,v=!1
if(w.geM().b==="mapa_mental")if(w.vI("ramos").length!==0)v=B.b.k(w.geM().d,"tema-concurso-de-crimes-")||B.b.k(w.geM().d,"tema-crimes-contra-a-vida-")
return v},
ga_B(){var w=this,v=w.geM().f.length===0?w.geM().e:w.geM().f,u=w.gaAa(),t=w.vI("ramos")
return C.f6D(u,w.geM().d,t,v)},
aEd(){var w,v,u,t=this.vI("ramos").length
if(this.f.length!==t){w=J.iu(t,x.eS)
for(v=x.C,u=0;u<t;++u)w[u]=new A.ch(null,v)
this.f=w}},
aI(d){var w,v,u=this
u.aS(d)
w=d.c
v=u.a.c
if(w.a!==v.a||w.d!==v.d||w.b!==v.b||w.r!==v.r){u.as=B.c.gN(C.b63(A.a([v],x.B)));++u.z
u.gIY().i3()
u.r=-2
u.y=u.x=u.w=!1
u.f=A.a([],x.o)}u.a.toString},
m(){var w=this;++w.z
w.gIY().m7()
w.d.m()
w.a_()},
vA(d){return this.bqR(d)},
bqR(d){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$vA=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=3
return A.b($.aO.gVs(),$async$vA)
case 3:s=t.c
if(s==null){w=1
break}r=A.ae(s,B.ak,x.w).w.ax
w=d<0||d>=t.vI("ramos").length?4:5
break
case 4:s=t.d
w=s.f.length!==0?6:7
break
case 6:w=8
return A.b(s.fn(0,B.ff,r?B.a_:B.p8),$async$vA)
case 8:case 7:w=1
break
case 5:t.aEd()
s=t.f[d]
q=$.aO.b_$.x.h(0,s)
if(q==null){w=1
break}w=9
return A.b(A.tC(q,0.14,B.iz,B.ff,r?B.a_:D.b50),$async$vA)
case 9:case 1:return A.k(u,v)}})
return A.l($async$vA,v)},
gakw(){var w=B.c.kv(this.ga_B(),new C.dM0(this))
return w<0?0:w},
zx(d){return this.bVI(d)},
bVI(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zx=A.i(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:i=++r.z
h=r.ga_B()
g=B.c.kv(h,new C.dM4(d))
if(g<0)g=0
n=x.H
case 3:if(!(r.c!=null&&J.D(i,r.z)&&g<h.length)){w=4
break}q=h[g]
m=q.a
new C.dM5(r,m).$0()
r.c.f4()
w=5
return A.b(r.vA(m),$async$zx)
case 5:if(r.c==null||!J.D(i,r.z)){w=1
break}t=7
l=r.e
if(l===$){r.a.toString
k=A.pJ()
l=new C.aE4(k)
l=r.e=l}w=10
return A.b(l.wI(q),$async$zx)
case 10:t=2
w=9
break
case 7:t=6
f=s.pop()
p=A.a2(f)
o=A.ak(f)
if(r.c!=null&&J.D(i,r.z)){new C.dM6(r).$0()
r.c.f4()
r.c.a0(x.q).f.aQ(D.dW9)}w=1
break
w=9
break
case 6:w=2
break
case 9:if(r.c==null||!J.D(i,r.z)){w=1
break}++g
w=g<h.length?11:12
break
case 11:w=13
return A.b(A.fO(Ap.dS,null,n),$async$zx)
case 13:case 12:w=3
break
case 4:if(r.c==null||!J.D(i,r.z)){w=1
break}r.l(new C.dM7(r))
w=14
return A.b(r.vA(-1),$async$zx)
case 14:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$zx,v)},
Oh(){var w=0,v=A.m(x.H),u,t=this
var $async$Oh=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:++t.z
w=5
return A.b(t.gIY().i3(),$async$Oh)
case 5:if(t.c==null){w=1
break}t.l(new C.dLH(t))
w=1
break
case 4:w=6
return A.b(t.zx(t.x&&t.r!==-2?t.r:-1),$async$Oh)
case 6:case 1:return A.k(u,v)}})
return A.l($async$Oh,v)},
yO(d){return this.bDq(d)},
bDq(d){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$yO=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:r=t.ga_B()
q=r.length
if(q===0){w=1
break}s=r[B.m.K(d,0,q-1)].a
w=t.w?3:4
break
case 3:w=5
return A.b(t.gIY().i3(),$async$yO)
case 5:w=6
return A.b(t.zx(s),$async$yO)
case 6:w=1
break
case 4:++t.z
w=7
return A.b(t.gIY().i3(),$async$yO)
case 7:if(t.c==null){w=1
break}t.l(new C.dLU(t,s))
w=8
return A.b(t.vA(s),$async$yO)
case 8:case 1:return A.k(u,v)}})
return A.l($async$yO,v)},
S2(){var w=0,v=A.m(x.H),u,t=this
var $async$S2=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:++t.z
w=3
return A.b(t.gIY().i3(),$async$S2)
case 3:if(t.c==null){w=1
break}t.l(new C.dLW(t))
w=4
return A.b(t.vA(-1),$async$S2)
case 4:case 1:return A.k(u,v)}})
return A.l($async$S2,v)},
vI(d){var w,v=this.geM().r.h(0,d)
if(!x.j.b(v))return K.bd
w=J.fr(v,x.f)
w=A.eQ(w,new C.dLV(),w.$ti.i("L.E"),x.P)
w=A.I(w,A.M(w).i("L.E"))
return w},
aOm(d){var w
if(!x.j.b(d))return B.t
w=J.bI(d,C.eci(),x.N).bI(0,new C.dM3())
w=A.I(w,w.$ti.i("L.E"))
return w},
aOj(){var w=this,v=A.a([C.b6s(w.geM()),w.geM().f,""],x.s)
new C.dM2(v).$1(w.geM().r)
if(w.geM().w.length!==0)v.push("Fonte: "+w.geM().w)
return B.c.a5(v,"\n")},
Qh(d,e){return this.btD(d,e)},
btD(d,e){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Qh=A.i(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
r=C.b6s(s.geM())
q=C.e2(s.geM().r.h(0,"imagem_url")).length!==0?A.ne(C.e2(s.geM().r.h(0,"imagem_url"))):C.e3I(C.e2(s.geM().r.h(0,"personagem")))
w=q==null?6:8
break
case 6:g=null
w=7
break
case 8:w=9
return A.b(A.DX(q,!0),$async$Qh)
case 9:case 7:p=g
k=s.geM().f.length===0?s.geM().e:s.geM().f
o=C.f4D(s.geM().r,s.geM().w,e,p,r,k)
n=C.f6P(s.geM(),e)
k=$.rU()
j=A.a([Be.T5(o,"application/pdf",n)],x.fH)
w=10
return A.b(k.hF(0,A9.tG(A.a([n],x.s),j,J.e4E(n,0,J.aq(n)-4),J.e4E(n,0,J.aq(n)-4))),$async$Qh)
case 10:u=1
w=5
break
case 3:u=2
h=t.pop()
m=A.a2(h)
l=A.ak(h)
if(d.e!=null)d.a0(x.q).f.aQ(I.Aj)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$Qh,v)},
PH(d){return this.bpu(d)},
bpu(d){var w=0,v=A.m(x.H),u=this
var $async$PH=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(A.oc(new A.mS(u.aOj())),$async$PH)
case 2:if(d.e!=null)d.a0(x.q).f.aQ(D.dWe)
return A.k(null,v)}})
return A.l($async$PH,v)},
bMq(){var w=this,v=null,u=w.r!==-2,t=w.w,s=w.x,r=w.y,q=u?w.gakw()+1:0,p=w.ga_B().length,o=w.r,n=o!==-2,m=n&&o>-1?new C.dLX(w):v
o=n&&o<w.vI("ramos").length?new C.dLY(w):v
n=w.r!==-2?new C.dLZ(w):v
return new C.ax1(u,t,s,r,q,p,new C.dM_(w),m,o,n,v)},
afz(d,e,f,g,h,i){var w=null,v=A.c_(f,w,w,w,w,g,w,D.TB,N.a1V,w,new A.bi(A.q(999),new A.at(e,1,B.B,-1)),w,w,w)
return S.dd(A.am(h,w,w,w,w,18),w,new A.cJ(B.aU,B.v,B.h,A.d(i,w,1,w,w,w,B.lP,w,w,w),w),d,v)},
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=D.pN.h(0,o.geM().b)
if(m==null)m=D.asR
w=A.ae(d,B.Y,x.w).w.a.a>=1024?56:16
v=A.q(999)
u=A.ah(B.f.j(0.14),1)
t=A.a([new A.bu(0,B.am,B.D.j(0.45),B.rZ,24)],x.V)
s=x.p
t=A.cp(!0,new A.B(Bj.a19,new A.bM(B.v,n,1,new A.b6(Ab.qp,A.u(n,A.F(A.a([A.a1(o.gaks()?o.bMq():o.afz(new C.dM8(o,d),D.aX6,D.aU0,D.ZJ,B2.mo,"Copiar"),1),B.aW,A.a1(o.afz(new C.dM9(o),D.aTB,D.aVA,D.ZJ,AO.ms,"Compartilhar"),1),B.aW,A.a1(o.afz(new C.dMa(o,d,m),D.aWF,D.aXR,B.f,B_.v9,"Exportar PDF"),1)],s),B.i,n,B.d,B.e,0,n),B.h,n,n,new A.r(B.y,n,u,v,t,n,B.l),n,n,D.fkQ,n,B.DU,n,n,n),n),n),n),B.W,!1)
v=m.a
u=A.d(v[0].toUpperCase(),n,n,n,n,n,A.ad(n,n,v[2],n,n,n,n,n,n,n,n,10,n,n,B.T,n,n,!0,n,1,n,n,n,n,n,n),n,n,n)
u=A.a1(A.w(A.a([u,A.d(o.geM().f.length===0?o.geM().e:o.geM().f,n,1,B.x,n,n,T.dM,n,n,n)],s),B.n,n,B.d,B.e,0,B.j),1)
r=o.ga0A()?"Mapa conclu\xeddo, tocar para desmarcar":"Concluir mapa"
q=o.ga0A()?Z.bF:B.f
p=A.ih(n,B.f.j(0.08),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
u=A.a([new A.dV(new C.dMb(d),"Voltar",n),Aj.wk,u,B.N,A.bd(q,n,n,n,A.am(o.ga0A()?B.dV:B.d1,n,n,n,n,n),n,D.fdk,o.gbfZ(),n,n,p,r,n)],s)
if(o.gaks())B.c.v(u,A.a([B.N,A.bd(B.f,n,n,n,B5.Pk,n,D.fe5,new C.dMc(o,d),n,n,A.ih(n,B.f.j(0.08),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),"Copiar",n)],s))
return A.bC(n,B.M,A.cp(!0,A.w(A.a([A.u(n,A.aR(new A.b6(Bk.kq,A.F(u,B.i,n,B.d,B.e,0,n),n),n,n,n),B.h,n,n,I.KN,n,n,n,n,new A.P(w,12,w,12),n,n,n),A.a1(A.bv(!0,n,A.a([A.aR(new A.b6(new A.aE(0,1/0,0,1/0),A.w(A.a([o.bGf(d,v[2])],s),B.as,n,B.d,B.e,0,B.j),n),n,n,n)],s),o.d,n,B.W,n,n,B.C,!1),1)],s),B.i,n,B.d,B.e,0,B.j),B.W,!0),t,n,n)},
aEZ(d,e,f){if(f===0)return B.ba
return A.d8(new C.dLT(d,f,e))},
bGf(d,e){var w,v,u,t,s,r=this,q=r.gaAa()
r.aEd()
w=new C.dLO(r,q)
switch(r.geM().b){case"infografico":v=r.vI("cards")
u=A.a3(v).i("W<1>")
t=A.I(new A.W(v,new C.dLL(),u),u.i("L.E"))
return w.$1(A.d8(new C.dLM(r,t,e)))
case"fluxograma":return w.$1(new C.akg(C.e2(r.geM().r.h(0,"entrada")),r.vI("decisoes"),C.e2(r.geM().r.h(0,"resultado")),e,null))
case"diagrama":s=r.vI("grupos")
return w.$1(new C.aPu(C.e2(r.geM().r.h(0,"raiz")),s.length,e,r.gbwD(),new C.dLN(r,s,e),null))
default:return w.$1(B.ba)}},
aD6(d,e,f){if(A.ae(d,B.ak,x.w).w.ax)return f
return A.fp(new C.dLS(),f,B.ax,A.cH(0,0,380+B.m.a3(e,6)*70,0,0),null,null,new A.aM(0,1,x.Y),x.i)},
bGj(d,e,f,g,h,i){var w,v=null,u=e-1,t=A.q(14),s=A.q(14),r=A.ah(D.d4,1.2),q=A.u(B.v,A.d(""+e,v,v,v,v,v,D.ebU,v,v,v),B.h,v,v,H.tX,v,24,v,v,v,v,v,24),p=A.q(8),o=x.p
p=A.a([A.F(A.a([q,B.ag,new A.bR(1,B.ap,A.u(v,A.d(f,v,v,v,v,v,Bw.Jg,v,v,v),B.h,v,v,new A.r(D.de,v,v,p,v,v,B.l),v,v,v,v,B.fh,v,v,v),v)],o),B.n,v,B.d,B.e,0,v)],o)
q=x.N
w=x.z
if(C.Vv(A.a6(["titulo",f,"itens",g],q,w)).length!==0)B.c.v(p,A.a([B.Z,A.d(C.Vv(A.a6(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.e2Y,v,v,v)],o))
p.push(B.ai)
p.push(A.d(C.e2b(A.a6(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.e9q,v,v,v))
p.push(B.Z)
q=g.length
w=q===1?"item":"itens"
p.push(A.F(A.a([new C.a15(u,D.d4,v),B.bC,A.a1(A.d("Toque para o detalhe \xb7 "+q+" "+w,v,v,v,v,v,D.ayb,v,v,v),1),D.a4o],o),B.i,v,B.d,B.e,0,v))
return this.aD6(d,u,A.b3(!1,B.H,!0,v,A.aG(!1,t,!0,A.u(v,A.w(p,B.n,v,B.d,B.e,0,B.j),B.h,v,v,new A.r(B.f,v,r,s,v,v,B.l),v,v,v,v,Af.pd,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dM1(this,d,f,g,h,i),v,v,v,v,v,v,v),B.h,B.K,0,v,v,v,v,v,B.U))},
agO(d,e,f,g,h,i,j){var w=null
A.dL(B.K,w,new C.dLR(i,e,j,f,g),w,d,!0,!0,!0,w,w,w,!1,!1,x.H)},
brb(d,e,f,g,h){return this.agO(d,e,f,g,h,"","")},
bmy(d,e,f,g,h,i){var w,v=null,u=A.q(14),t=A.q(14),s=A.ah(D.d4,1.2),r=A.u(v,v,B.h,D.d4,v,v,v,6,v,v,v,v,v,v),q=x.p,p=A.a([A.u(B.v,A.d(""+e,v,v,v,v,v,D.e79,v,v,v),B.h,v,v,H.tX,v,30,v,v,v,v,v,30)],q)
if(i.length!==0)B.c.v(p,A.a([B.V,A.a1(A.d(i,v,v,v,v,v,D.ecw,v,v,v),1)],q))
p=A.F(p,B.n,v,B.d,B.e,0,v)
w=A.q(8)
return this.aD6(d,e-1,A.b3(!1,B.H,!0,v,A.aG(!1,u,!0,A.u(v,A.w(A.a([r,new A.B(Af.pd,A.w(A.a([p,B.z,A.u(v,A.d(f,v,v,v,v,v,Bx.V2,v,v,v),B.h,v,v,new A.r(D.de,v,v,w,v,v,B.l),v,v,v,v,AX.kK,v,v,v),O.f9,A.d(g,v,v,v,v,v,D.ec3,v,v,v)],q),B.n,v,B.d,B.e,0,B.j),v)],q),B.n,v,B.d,B.e,0,B.j),B.a1,v,v,new A.r(B.f,v,s,t,v,v,B.l),v,v,v,v,v,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dLJ(this,d,f,g,h),v,v,v,v,v,v,v),B.h,B.K,0,v,v,v,v,v,B.U))}}
C.arU.prototype={
m(){var w=this,v=w.aA$
if(v!=null)v.T(0,w.gcU())
w.aA$=null
w.a_()},
aT(){this.ba()
this.c1()
this.cV()}}
C.atM.prototype={
m(){var w=this,v=w.aA$
if(v!=null)v.T(0,w.gcU())
w.aA$=null
w.a_()},
aT(){this.ba()
this.c1()
this.cV()}}
C.atT.prototype={
m(){var w=this,v=w.aA$
if(v!=null)v.T(0,w.gcU())
w.aA$=null
w.a_()},
aT(){this.ba()
this.c1()
this.cV()}}
C.aH4.prototype={
i8(d){if(!(d.b instanceof A.tI))d.b=new A.tI(null,null,B.G)},
a7t(d){var w,v,u,t,s,r=this
x.fu.a(d)
w=r.bGz(d)
switch(x.r.a(A.ay.prototype.gap.call(r)).b.a){case 0:v=d.b
v.toString
u=A.M(r).i("bN.1")
t=u.a(v).eG$
for(s=0;t!=null;){s+=t.dy.a
v=t.b
v.toString
t=u.a(v).eG$}return s-w
case 1:v=d.b
v.toString
u=A.M(r).i("bN.1")
t=u.a(v).bb$
for(s=0;t!=null;){s-=t.dy.a
v=t.b
v.toString
t=u.a(v).bb$}return s-w}},
bGz(d){var w,v,u,t=this
switch(x.r.a(A.ay.prototype.gap.call(d)).b.a){case 0:w=t.aL$
for(v=A.M(t).i("bN.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).bb$}return 0
case 1:w=t.e1$
for(v=A.M(t).i("bN.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).eG$}return 0}},
KA(d){var w,v=d.b
v.toString
x.g.a(v)
w=x.r
switch(A.xz(w.a(A.ay.prototype.gap.call(d)).a,w.a(A.ay.prototype.gap.call(d)).b).a){case 2:v=v.a.b
break
case 1:v=v.a.a
break
case 0:v=this.dy.c-d.dy.c-v.a.b
break
case 3:v=this.dy.c-d.dy.c-v.a.a
break
default:v=null}return v},
cA(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=x.r,a7=a6.a(A.ay.prototype.gap.call(a4)).f,a8=a6.a(A.ay.prototype.gap.call(a4)).z,a9=a6.a(A.ay.prototype.gap.call(a4)).Q
switch(a6.a(A.ay.prototype.gap.call(a4)).b.a){case 0:w=new A.X(a4.aL$,a4.gu1())
break
case 1:w=new A.X(a4.e1$,a4.gwu())
break
default:w=a5}v=w.a
u=a5
t=!1
s=w.b
w=x.k.b(s)
if(w)u=s
if(!w)throw A.y(A.aX("Pattern matching error"))
for(w=x.g,r=v,q=0,p=0,o=0;r!=null;){n=a4.zO(a6.a(A.ay.prototype.gap.call(a4)),0,q)
m=Math.max(0,a6.a(A.ay.prototype.gap.call(a4)).d-q)
l=Math.max(a8,-m)
k=a8-l
t=a6.a(A.ay.prototype.gap.call(a4))
j=a7-n
if(Math.abs(j)<1e-10)j=0
j=Math.max(0,j)
i=a6.a(A.ay.prototype.gap.call(a4)).r-n
if(Math.abs(i)<1e-10)i=0
h=a9+k
if(Math.abs(h)<1e-10)h=0
h=Math.max(0,h)
r.dA(t.c4m(l,j,q+a6.a(A.ay.prototype.gap.call(a4)).e,h,i,m),!0)
g=r.dy
f=g.y
if(f!=null){a4.dy=A.ql(a5,!1,a5,a5,0,0,0,0,f)
return}e=p+g.b
t=r.b
t.toString
w.a(t)
switch(A.dQ(a6.a(A.ay.prototype.gap.call(a4)).a).a){case 1:j=new A.x(0,e)
break
case 0:j=new A.x(e,0)
break
default:j=a5}t.a=j
q+=g.a
p+=g.d
o+=g.e
a7=Math.max(e+g.c,a7)
t=g.z
if(t!==0){a9=a9-t-k
if(Math.abs(a9)<1e-10)a9=0
a8=Math.min(l+t,0)}r=u.$1(r)}d=Math.max(0,q-a6.a(A.ay.prototype.gap.call(a4)).d)
if(a7>d){a6.a(A.ay.prototype.gap.call(a4))
a0=a7-d
r=a4.aL$
for(t=A.M(a4).i("bN.1");r!=null;){j=r.dy
j.toString
i=r.b
i.toString
w.a(i)
switch(A.dQ(a6.a(A.ay.prototype.gap.call(a4)).a).a){case 1:h=i.a.b
break
case 0:h=i.a.a
break
default:h=a5}if(h+j.c>d){switch(A.dQ(a6.a(A.ay.prototype.gap.call(a4)).a).a){case 1:j=new A.x(0,i.a.b-a0)
break
case 0:j=new A.x(i.a.a-a0,0)
break
default:j=a5}i.a=j}j=r.b
j.toString
r=t.a(j).bb$}a7=d}a1=a4.Ec(a6.a(A.ay.prototype.gap.call(a4)),Math.min(a6.a(A.ay.prototype.gap.call(a4)).d,0),q)
a2=A.aF(a7,0,a6.a(A.ay.prototype.gap.call(a4)).r)
a4.dy=A.ql(a1,q>a6.a(A.ay.prototype.gap.call(a4)).r||a6.a(A.ay.prototype.gap.call(a4)).d>0,a5,a5,o,a2,0,q,a5)
for(r=v;r!=null;){t=r.b
t.toString
w.a(t)
a3=A.xz(a6.a(A.ay.prototype.gap.call(a4)).a,a6.a(A.ay.prototype.gap.call(a4)).b)
A:{if(B.h6===a3){j=new A.x(0,a2-t.a.b-r.dy.c)
break A}if(B.hO===a3){j=new A.x(a2-t.a.a-r.dy.c,0)
break A}if(B.la===a3||B.fJ===a3){j=t.a
break A}j=a5}t.a=j
r=u.$1(r)}},
aj(d,e){var w,v,u,t,s,r=this.e1$
for(w=A.M(this).i("bN.1"),v=x.g,u=e.a,t=e.b;r!=null;){if(r.dy.w){s=r.b
s.toString
s=v.a(s).a
d.f5(r,new A.x(u+s.a,t+s.b))}s=r.b
s.toString
r=w.a(s).eG$}},
fE(d,e){var w=d.b
w.toString
x.g.a(w).a6X(e)},
W2(d,e,f){var w,v,u,t,s=this.aL$
for(w=A.M(this).i("bN.1"),v=x.g;s!=null;){u=s.b
u.toString
t=v.a(u).a
u=this.KA(s)
if(d.aQR(0,e,s.gaVo(),u,f,t))return!0
u=s.b
u.toString
s=w.a(u).bb$}return!1},
lg(d){var w,v,u=this.aL$
for(w=A.M(this).i("bN.1");u!=null;){v=u.dy
if(!v.w)v=v.z>0
else v=!0
if(v)d.$1(u)
v=u.b
v.toString
u=w.a(v).bb$}}}
C.aYx.prototype={
bk(d){var w,v,u
this.fL(d)
w=this.aL$
for(v=x.y;w!=null;){w.bk(d)
u=w.b
u.toString
w=v.a(u).bb$}},
be(d){var w,v,u
this.fA(0)
w=this.aL$
for(v=x.y;w!=null;){w.be(0)
u=w.b
u.toString
w=v.a(u).bb$}}}
C.aCs.prototype={
bC(d){var w=new C.al4(!0,this.e,null,new A.d0(),A.bT())
w.bB()
w.sc8(null)
return w},
bM(d,e){var w
x.cQ.a(e)
e.suf(0,!0)
w=this.e
if(!w.u(0,e.aD)){e.aD=w
e.ar5()}}}
C.al4.prototype={
suf(d,e){return},
gmJ(){var w=this.S$
return w!=null},
gjn(){var w=this.S$
return w!=null},
G5(d){var w=d==null?A.eip(null):d
w.sW6(this.aD)
return w}}
C.aJ_.prototype={
eS(d){return new C.b_k(A.jG(null,null,x.h),this,B.e0)},
bC(d){var w=new C.aH4(0,null,null,A.bT())
w.bB()
return w}}
C.b_k.prototype={}
var z=a.updateTypes(["C(iI)","C(pI)","C(iN)","c(T?)","iI()","N<pI>(@)","~()","a9<~>()","Mn(A)","N<iN>(@)","c(iI)","C(Id)","p(iI)","p(iI,iI)","EC(U<c,@>)","C(EC)","a9<N<pI>>()","a9<N<iN>>()","c(iN)","a9<iN?>()","bH(N<iN>)","a9<~>(iI)","N<lO>(@)","N<iI>(@)","a9<iN>({categoria!c,contexto!c,itemKey!c,itemLabel!c,tipo!c})","C(b1<c,fF>)","C(ps)","~(iI)","IA(A,aE)","p(+(p,ps),+(p,ps))","N<iN>(N<N<iN>>)","h({colunas!p,construir!h(A,p),total!p})","C(U<c,@>)","iN(U<c,@>)","a9<N<pI>>?()"])
C.dQK.prototype={
$1(d){return J.cL(d,x.N,x.z)},
$S:45}
C.dSE.prototype={
$1(d){return d.length!==0},
$S:1}
C.dU6.prototype={
$1(d){return J.D(J.v(d,"aprofundamento"),!0)},
$S:16}
C.dU7.prototype={
$1(d){return C.Vc(J.v(d,"titulo"))},
$S:77}
C.dU8.prototype={
$1(d){return d.length!==0},
$S:1}
C.dU9.prototype={
$1(d){return!C.ea5(d)},
$S:16}
C.dUa.prototype={
$1(d){return C.Vc(J.v(d,"titulo"))},
$S:77}
C.dUb.prototype={
$1(d){return d.length!==0},
$S:1}
C.dUc.prototype={
$1(d){return!C.ea5(d)},
$S:16}
C.dUd.prototype={
$1(d){var w=A.V("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.p(A.a5(d.toLowerCase(),w," ")),"nao confunda")},
$S:1}
C.dUe.prototype={
$1(d){var w=A.V("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.p(A.a5(d.toLowerCase(),w," ")),"pegadinha")},
$S:1}
C.dSe.prototype={
$2(d,e){return B.m.a3(d*17+e,1000003)},
$S:44}
C.dP9.prototype={
$1(d){return d.length!==0},
$S:1}
C.e04.prototype={
$1(d){return B.b.p(d)},
$S:6}
C.e05.prototype={
$1(d){return d.length!==0},
$S:1}
C.e06.prototype={
$1(d){return d.length!==0},
$S:1}
C.e07.prototype={
$1(d){return d.length!==0},
$S:1}
C.dWS.prototype={
$1(d){var w=D.d2o.h(0,d)
return w==null?d:w},
$S:6}
C.dRL.prototype={
$1(d){var w=d.length
return w>3&&B.b.cT(d,"s")?B.b.Z(d,0,w-1):d},
$S:6}
C.dRK.prototype={
$1(d){return this.a.k(0,this.b.$1(d))},
$S:1}
C.e_n.prototype={
$5(d,e,f,g,h){var w,v,u,t,s,r
for(w=C.a4O(d,h),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.J)(w),++s,t=!1){r=w[s]
u.push(new A.d9([r,e,f,t?g:0]))}},
$S:1539}
C.e_u.prototype={
$1(d){var w=d==null?null:B.b.p(J.a_(d))
return w==null?"":w},
$S:112}
C.e_p.prototype={
$1(d){var w,v=this.a.h(0,d)
if(!x.j.b(v))return K.bd
w=J.fr(v,x.f)
w=A.eQ(w,new C.e_q(),w.$ti.i("L.E"),x.P)
w=A.I(w,A.M(w).i("L.E"))
return w},
$S:631}
C.e_q.prototype={
$1(d){return J.cL(d,x.N,x.z)},
$S:45}
C.e_s.prototype={
$1(d){var w
if(x.j.b(d)){w=J.bI(d,this.a,x.N).bI(0,new C.e_t())
w=A.I(w,w.$ti.i("L.E"))}else w=B.t
return w},
$S:368}
C.e_t.prototype={
$1(d){return d.length!==0},
$S:1}
C.e_r.prototype={
$1(d){var w,v,u,t,s=this.a,r=J.R(d),q=this.b
q.$5(s.$1(r.h(d,"titulo")),13,!0,14,70)
for(w=this.c.$1(r.h(d,"itens")),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u)q.$5("- "+w[u],11,!1,3,88)
t=s.$1(r.h(d,"nota"))
if(t.length!==0)q.$5(t,10,!1,5,92)},
$S:231}
C.e_o.prototype={
$1(d){var w=A.V("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.v(d,"destaque"))
return!w.b.test(v)},
$S:16}
C.dYW.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dYX.prototype={
$1(d){return this.a.E(0,B.fy.bL(d))},
$S:2}
C.dPP.prototype={
$1(d){var w=d==null?null:B.b.p(J.a_(d))
return w==null?"":w},
$S:112}
C.dPF.prototype={
$1(d){var w,v=this.a.h(0,d)
if(x.j.b(v)){w=J.fr(v,x.f)
w=A.eQ(w,new C.dPG(),w.$ti.i("L.E"),x.P)
w=A.I(w,A.M(w).i("L.E"))}else w=A.a([],x.t)
return w},
$S:631}
C.dPG.prototype={
$1(d){return J.cL(d,x.N,x.z)},
$S:45}
C.dPz.prototype={
$1(d){var w=A.V("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.v(d,"destaque"))
return!w.b.test(v)},
$S:16}
C.dPH.prototype={
$1(d){return B.k.aZ(d,1)},
$S:138}
C.dPN.prototype={
$6(d,e,f,g,h,i){var w=h?"F2":"F1",v=this.a
return"BT /"+w+" "+g+" Tf "+i+" rg "+A.n(v.$1(e))+" "+A.n(v.$1(f))+" Td ("+C.eWX(d)+") Tj ET"},
$S:1541}
C.dPK.prototype={
$5(d,e,f,g,h){var w,v,u,t,s,r,q,p=g/2
if(p>12)p=12
w=this.a
v=d+p
u=d+f
t=u-p
s=e+p
r=e+g
q=r-p
return h+" rg "+(A.n(w.$1(v))+" "+A.n(w.$1(e))+" m "+A.n(w.$1(t))+" "+A.n(w.$1(e))+" l "+A.n(w.$1(u))+" "+A.n(w.$1(e))+" "+A.n(w.$1(u))+" "+A.n(w.$1(s))+" "+A.n(w.$1(u))+" "+A.n(w.$1(s))+" c "+A.n(w.$1(u))+" "+A.n(w.$1(q))+" l "+A.n(w.$1(u))+" "+A.n(w.$1(r))+" "+A.n(w.$1(t))+" "+A.n(w.$1(r))+" "+A.n(w.$1(t))+" "+A.n(w.$1(r))+" c "+A.n(w.$1(v))+" "+A.n(w.$1(r))+" l "+A.n(w.$1(d))+" "+A.n(w.$1(r))+" "+A.n(w.$1(d))+" "+A.n(w.$1(q))+" "+A.n(w.$1(d))+" "+A.n(w.$1(q))+" c "+A.n(w.$1(d))+" "+A.n(w.$1(s))+" l "+A.n(w.$1(d))+" "+A.n(w.$1(e))+" "+A.n(w.$1(v))+" "+A.n(w.$1(e))+" "+A.n(w.$1(v))+" "+A.n(w.$1(e))+" c h")+" f"},
$S:1542}
C.dPy.prototype={
$5$borda(d,e,f,g,h){var w=f*0.5523,v=this.a,u=d+f,t=e+w,s=d+w,r=e+f,q=d-w,p=d-f,o=e-w,n=e-f,m=A.n(v.$1(u))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(u))+" "+A.n(v.$1(t))+" "+A.n(v.$1(s))+" "+A.n(v.$1(r))+" "+A.n(v.$1(d))+" "+A.n(v.$1(r))+" c "+A.n(v.$1(q))+" "+A.n(v.$1(r))+" "+A.n(v.$1(p))+" "+A.n(v.$1(t))+" "+A.n(v.$1(p))+" "+A.n(v.$1(e))+" c "+A.n(v.$1(p))+" "+A.n(v.$1(o))+" "+A.n(v.$1(q))+" "+A.n(v.$1(n))+" "+A.n(v.$1(d))+" "+A.n(v.$1(n))+" c "+A.n(v.$1(s))+" "+A.n(v.$1(n))+" "+A.n(v.$1(u))+" "+A.n(v.$1(o))+" "+A.n(v.$1(u))+" "+A.n(v.$1(e))+" c h"
return h?g+" RG 2 w "+m+" S":g+" rg "+m+" f"},
$4(d,e,f,g){return this.$5$borda(d,e,f,g,!1)},
$S:1543}
C.dPw.prototype={
$3(d,e,f){var w,v,u,t="0.02 0.16 0.37",s="0.00 0.36 1.00 RG 2 w ",r=this.a,q=r.a,p=this.b,o=21*f,n=A.n(p.$4(d,e,o,"0.86 0.91 1.00"))+"\n"
q.a+=n
n=r.a
o=A.n(p.$5$borda(d,e,o,"0.00 0.36 1.00",!0))+"\n"
n.a+=o
o=r.a
n=this.c
q=15*f
w=e+12*f
w=s+A.n(n.$1(d-q))+" "+A.n(n.$1(w))+" m "+A.n(n.$1(d))+" "+A.n(n.$1(e+30*f))+" "+A.n(n.$1(d+q))+" "+A.n(n.$1(w))+" v S\n"
o.a+=w
w=r.a
o=6*f
q=e+2*f
v=A.n(p.$4(d-o,q,1.8,t))+"\n"
w.a+=v
v=r.a
q=A.n(p.$4(d+o,q,1.8,t))+"\n"
v.a+=q
q=r.a
v=5*f
o=e-9*f
o=s+A.n(n.$1(d-v))+" "+A.n(n.$1(o))+" m "+A.n(n.$1(d))+" "+A.n(n.$1(e-13*f))+" "+A.n(n.$1(d+v))+" "+A.n(n.$1(o))+" v S\n"
q.a+=o
r=r.a
o=27*f
q=e-48*f
v=24*f
p=e-v
w=8*f
u=e-20*f
q="0.86 0.91 1.00 rg 0.00 0.36 1.00 RG 2 w "+A.n(n.$1(d-o))+" "+A.n(n.$1(q))+" m "+A.n(n.$1(d-v))+" "+A.n(n.$1(p))+" "+A.n(n.$1(d-w))+" "+A.n(n.$1(u))+" "+A.n(n.$1(d))+" "+A.n(n.$1(e-32*f))+" "+A.n(n.$1(d+w))+" "+A.n(n.$1(u))+" "+A.n(n.$1(d+v))+" "+A.n(n.$1(p))+" "+A.n(n.$1(d+o))+" "+A.n(n.$1(q))+" l h B\n"
r.a+=q},
$S:205}
C.dPL.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p,o,n="0.02 0.16 0.37",m=f.length
if(m===0)return
w=m>1?11:9
v=w*2
u=B.m.K(m*7+14,v,92)
t=this.a
s=t.a
r=this.b
q=d-u/2
p=e-w
o=A.n(r.$5(q-1.5,p-1.5,u+3,v+3,n))+"\n"
s.a+=o
o=t.a
v=A.n(r.$5(q,p,u,v,"1.00 0.83 0.00"))+"\n"
o.a+=v
t=t.a
m=A.n(this.c.$6(f,d-m*3.2,e-4,11,!0,n))+"\n"
t.a+=m},
$S:1544}
C.dPM.prototype={
$5$rotulo(d,e,f,g,h){var w=this.a.a,v=this.b
v="0.02 0.16 0.37 RG 2 w [2 4] 0 d "+A.n(v.$1(d))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(f))+" "+A.n(v.$1(g))+" l S [] 0 d\n"
w.a+=v
if(h.length!==0)this.c.$3(f,g,h)},
$4(d,e,f,g){return this.$5$rotulo(d,e,f,g,"")},
$S:1545}
C.dPE.prototype={
$6$cor$largura(d,e,f,g,h,i){var w=this.a.a,v=this.b
v=h+" RG "+A.n(v.$1(i))+" w 1 J "+A.n(v.$1(d))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(f))+" "+A.n(v.$1(g))+" l S\n"
w.a+=v},
$4(d,e,f,g){return this.$6$cor$largura(d,e,f,g,"0.00 0.36 1.00",3)},
$S:1546}
C.dPx.prototype={
$0(){var w,v,u="0.41 0.45 0.51",t=this.a,s=this.b,r=this.c,q=r+8
t.$6$cor$largura(s+2,q,s+148,q,u,2)
for(s+=18,q=r+5,w=0;w<5;++w){v=s+w*28
t.$6$cor$largura(v,q,v-5,r,u,1.4)}},
$S:0}
C.dPJ.prototype={
$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,g,a0,a1,a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p=this,o="0.86 0.91 1.00",n="0.02 0.16 0.37",m=e+62*f,l=p.a,k=l.a,j=p.b,i=11*f,h=A.n(j.$4(d,m,i,o))+"\n"
k.a+=h
h=l.a
k=A.n(j.$5$borda(d,m,i,g,!0))+"\n"
h.a+=k
k=l.a
h=4*f
if(a5){w=p.c
w="0.02 0.16 0.37 rg "+A.n(w.$1(d-i))+" "+A.n(w.$1(m-h))+" "+A.n(w.$1(22*f))+" "+A.n(w.$1(9*f))+" re f\n"
k.a+=w}else{w=d-h
v=m+f
u=A.n(j.$4(w,v,1.4,n))+"\n"
k.a+=u
u=l.a
k=d+h
v=A.n(j.$4(k,v,1.4,n))+"\n"
u.a+=v
v=a7?7:5
u=a7?7:5
p.d.$6$cor$largura(w,m-v*f,k,m-u*f,n,1.7)}t=e+49*f
s=e+(a6?24:27)*f
k=p.d
k.$6$cor$largura(d,t,d,s,g,5*f)
if(a0){w=l.a
v=d+8*f
u=e+32*f
r=14*f
q=A.n(j.$4(v,u,r,o))+"\n"
w.a+=q
l=l.a
r=A.n(j.$5$borda(v,u,r,g,!0))+"\n"
l.a+=r}l=a3==null?d-18*f:a3
k.$6$cor$largura(d,t,l,a4==null?e+30*f:a4,g,h)
l=a1==null?d+18*f:a1
k.$6$cor$largura(d,t,l,a2==null?e+30*f:a2,g,h)
if(a6){l=d+17*f
j=e+15*f
k.$6$cor$largura(d,s,l,j,n,h)
k.$6$cor$largura(l,j,l,e,n,h)
l=13*f
j=d-l
l=e+l
k.$6$cor$largura(d,s,j,l,n,h)
k.$6$cor$largura(j,l,j,e,n,h)}else{l=4.5*f
k.$6$cor$largura(d,s,d-i,e,n,l)
k.$6$cor$largura(d,s,d+12*f,e,n,l)}},
$3(d,e,f){var w=null
return this.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,"0.00 0.36 1.00",!1,w,w,w,w,!1,!1,!1)},
$4$cor(d,e,f,g){var w=null
return this.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,g,!1,w,w,w,w,!1,!1,!1)},
$5$maoDireitaX$maoDireitaY(d,e,f,g,h){return this.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,"0.00 0.36 1.00",!1,g,h,null,null,!1,!1,!1)},
$6$maoDireitaX$maoDireitaY$triste(d,e,f,g,h,i){return this.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,"0.00 0.36 1.00",!1,g,h,null,null,!1,!1,i)},
$6$maoDireitaX$maoDireitaY$mascara(d,e,f,g,h,i){return this.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,"0.00 0.36 1.00",!1,g,h,null,null,i,!1,!1)},
$6$cor$sentada$triste(d,e,f,g,h,i){var w=null
return this.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,g,!1,w,w,w,w,!1,h,i)},
$9$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$sentada$triste(d,e,f,g,h,i,j,k,l){return this.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,"0.00 0.36 1.00",!1,g,h,i,j,!1,k,l)},
$8$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY(d,e,f,g,h,i,j,k){return this.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,"0.00 0.36 1.00",g,h,i,j,k,!1,!1,!1)},
$S:1547}
C.dPI.prototype={
$3(d,e,f){var w,v,u="0.02 0.16 0.37",t=this.a,s=t.a,r=this.b,q=9*f,p=A.n(r.$4(d,e,q,"0.86 0.91 1.00"))+"\n"
s.a+=p
t=t.a
q=A.n(r.$5$borda(d,e,q,u,!0))+"\n"
t.a+=q
w=d+34*f
v=e-5*f
q=this.c
q.$6$cor$largura(d+8*f,e-3*f,w,v,u,6*f)
q.$6$cor$largura(d+14*f,v,d+25*f,e-13*f,u,3.5*f)
t=4*f
q.$6$cor$largura(w,v,d+54*f,e-f,u,t)
q.$6$cor$largura(w,v,d+55*f,e-12*f,u,t)},
$S:205}
C.dPu.prototype={
$3(d,e,f){var w=this.a,v=w.a,u=this.b,t=d-3*f,s=5*f,r=8*f
u="0.02 0.16 0.37 rg "+A.n(u.$1(t))+" "+A.n(u.$1(e+s))+" m "+A.n(u.$1(d+25*f))+" "+A.n(u.$1(e+r))+" l "+A.n(u.$1(d+27*f))+" "+A.n(u.$1(e+2*f))+" l "+A.n(u.$1(d+r))+" "+A.n(u.$1(e))+" l "+A.n(u.$1(d+s))+" "+A.n(u.$1(e-13*f))+" l "+A.n(u.$1(t))+" "+A.n(u.$1(e-12*f))+" l h f\n"
v.a+=u
u=w.a
v=this.c
t=4*f
s=A.n(v.$4(d,e,t,"0.86 0.91 1.00"))+"\n"
u.a+=s
w=w.a
t=A.n(v.$5$borda(d,e,t,"0.00 0.36 1.00",!0))+"\n"
w.a+=t},
$S:205}
C.dPA.prototype={
$4$partido(d,e,f,g){var w="1 1 1",v=this.a.a,u=this.b,t=e-13*f,s=20*f,r=14*f,q=e+16*f
t="0.84 0.10 0.25 rg "+A.n(u.$1(d))+" "+A.n(u.$1(t))+" m "+A.n(u.$1(d-s))+" "+A.n(u.$1(e))+" "+A.n(u.$1(d-r))+" "+A.n(u.$1(q))+" "+A.n(u.$1(d))+" "+A.n(u.$1(e+6*f))+" c "+A.n(u.$1(d+r))+" "+A.n(u.$1(q))+" "+A.n(u.$1(d+s))+" "+A.n(u.$1(e))+" "+A.n(u.$1(d))+" "+A.n(u.$1(t))+" c h f\n"
v.a+=t
if(g){v=this.c
u=4*f
t=d-u
s=e+f
v.$6$cor$largura(d,e+7*f,t,s,w,2)
r=d+3*f
u=e-u
v.$6$cor$largura(t,s,r,u,w,2)
v.$6$cor$largura(r,u,d-2*f,e-12*f,w,2)}},
$3(d,e,f){return this.$4$partido(d,e,f,!1)},
$S:1548}
C.dPs.prototype={
$3(d,e,f){var w,v=this,u="0.02 0.16 0.37",t=v.a,s=t.a,r=v.b,q=e+15*f,p=16*f,o=d+p,n=e-12*f
p=d-p
w="1.00 0.83 0.00 rg "+A.n(r.$1(d))+" "+A.n(r.$1(q))+" m "+A.n(r.$1(o))+" "+A.n(r.$1(n))+" l "+A.n(r.$1(p))+" "+A.n(r.$1(n))+" l h f\n"
s.a+=w
w=t.a
n="0.02 0.16 0.37 RG 2 w "+A.n(r.$1(d))+" "+A.n(r.$1(q))+" m "+A.n(r.$1(o))+" "+A.n(r.$1(n))+" l "+A.n(r.$1(p))+" "+A.n(r.$1(n))+" l h S\n"
w.a+=n
v.c.$6$cor$largura(d,e+6*f,d,e-4*f,u,3)
t=t.a
n=A.n(v.d.$4(d,e-8*f,1.8,u))+"\n"
t.a+=n},
$S:205}
C.dPv.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j="0.02 0.16 0.37",i="0.00 0.36 1.00"
for(w=k.a,v=k.r,u=v.length===0,t=k.b,s=k.c,r=k.d,q=k.e,p=k.f,o=k.w;n=w.length,n<=d;){m=new A.ey("")
l="1 1 1 rg 0 0 "+A.n(t.$1(842))+" "+A.n(t.$1(595))+" re f\n"
m.a=l
l+=A.n(s.$5(44,543,118,20,j))+"\n"
m.a=l
l+=A.n(r.$6(q.toUpperCase(),56,550,10,!0,"1 1 1"))+"\n"
m.a=l
n=l+(A.n(r.$6("continuacao - pagina "+(n+1),648,550,11,!0,i))+"\n")
m.a=n
n+=A.n(r.$6(B.c.gN(p),48,519,16,!0,j))+"\n"
m.a=n
m.a=n+(A.n(r.$6(u?o:v,48,503,10,!0,i))+"\n")
w.push(m)}return w[d]},
$S:1549}
C.dPO.prototype={
$1(d){return d===0?399:483},
$S:154}
C.dPC.prototype={
$1(d){var w,v=J.v(d,"itens")
if(x.j.b(v)){w=J.bI(v,this.a,x.N).bI(0,new C.dPD())
w=A.I(w,w.$ti.i("L.E"))}else w=A.a([],x.s)
return w},
$S:1550}
C.dPD.prototype={
$1(d){return d.length!==0},
$S:1}
C.dPt.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n
for(w=this.a.$1(d),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.J)(w),++t)u+=C.a4O("- "+w[t],56).length
w=this.b
v=J.R(d)
s=w.$1(v.h(d,"nota"))
r=s.length===0
q=r?0:C.a4O(s,58).length
p=C.Vv(d)
o=w.$1(v.h(d,"resumo"))
w=o.length===0
n=w?0:C.a4O(o,54).length
v=p.length===0?0:17
w=w?0:n*11+5
r=r?0:20+q*11
return 52+v+w+u*11.5+r+16},
$S:632}
C.dPB.prototype={
$1(d){return this.a.E(0,B.fy.bL(d))},
$S:2}
C.c4B.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=o.e
n===$&&A.e()
w=n.gB(0)
n=this.b
v=n?38:32
u=A.q(999)
t=A.a([new A.bu(0,B.am,H.jl.j(o.a.d?0.32:0.18),B.mP,12)],x.V)
s=A.q(999)
o=n?16:12
r=A.d("Acessar",p,p,p,p,p,A.ad(p,p,D.de,p,p,p,p,p,p,p,p,n?13:11.5,p,p,B.T,p,p,!0,p,0.2,p,p,p,p,p,p),p,p,p)
q=x.p
return A.u(p,A.dR(s,new A.aK(B.v,p,B.X,B.u,A.a([new A.B(new A.P(o,0,o,0),A.F(A.a([r,Ad.j3,A.am(B.EI,D.de,p,p,p,n?17:15)],q),B.i,p,B.d,B.F,0,p),p),A.b9(-12,A.lF(B.v,0.32,A.u(p,p,B.h,p,p,new A.r(p,p,p,p,p,new A.aY(B.a2,B.aE,B.O,A.a([B.f.j(0),B.f.j(0.55),B.f.j(0)],x.W),p,p),B.l),p,p,p,p,p,p,p,34),p),p,p,-56+w*190,p,-12,p)],q),p),B.a1,p),B.h,p,p,new A.r(p,p,p,u,t,D.c3d,B.l),p,v,p,p,p,p,p,p)},
$S:211}
C.dIl.prototype={
$2(d,e){return A.d8(new C.dIk(this.a))},
$S:216}
C.dIk.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=e.b,i=A.a([],x.p)
for(w=e.d+40,v=this.a,u=0;u<8;++u){t=D.cvS[u].a
s=t[0]
r=t[1]
q=t[2]
p=t[3]
o=t[4]
t=v.d
t===$&&A.e()
t=t.x
t===$&&A.e()
n=B.k.a3(t+q,1)
if(n<0.18)m=n/0.18
else m=n>0.82?(1-n)/0.18:1
t=n<0.5?n:1-n
l=o.j(0.05+0.14*m)
l=A.d(s,k,1,k,k,!1,new A.t(!0,l,k,k,k,k,p,B.T,k,1.4,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)
i.push(new A.dA(r*j+(t*16-4),k,k,-20+n*w,k,k,new A.nR(A.agY(-0.06+n*0.12),k,B.v,!0,k,l,k),k))}return new A.aK(B.Q,k,B.X,B.u,i,k)},
$S:98}
C.e2c.prototype={
$1(d){return d.length!==0},
$S:1}
C.dJZ.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=B.m.a3(r.a.c,8),p=r.d
p===$&&A.e()
p=p.x
p===$&&A.e()
w=B.k.K((p-q*0.035)/0.72,0,1)
v=B.k.a3(w*4,1)
if(w<=0||w>=1)u=0
else u=w<0.85?1:(1-w)/0.15
if(v<0.34){q=v/0.34
t=q<0.5?q*2:(1-q)*2}else t=0
r=r.a.d
return new A.aK(B.v,s,B.X,B.u,A.a([A.cN(0,A.cF(s,s,s,new C.aUR(v,u,r,this.b,s),B.aA),s,0,0,0),A.f1(A.eV(B.v,A.am(Bq.OI,r,s,s,s,19),s,1-0.12*t,s,s),new A.x(0,1.6*t))],x.p),s)},
$S:58}
C.dUg.prototype={
$0(){return A.K(x.N,x.P)},
$S:633}
C.dUf.prototype={
$0(){return A.K(x.N,x.P)},
$S:633}
C.dVL.prototype={
$1(d){return B.b.p(d)},
$S:6}
C.dVM.prototype={
$1(d){return d.length!==0},
$S:1}
C.e0B.prototype={
$1(d){var w,v=A.V('[\\\\/:*?"<>|\\u0000-\\u001F]',!0,!1,!1,!1)
v=A.a5(d,v," ")
w=A.V("\\s+",!0,!1,!1,!1)
v=A.a5(v,w," ")
w=A.V("\\s+-\\s+",!0,!1,!1,!1)
v=A.a5(v,w," - ")
w=A.V("( - )+",!0,!1,!1,!1)
v=B.b.p(A.a5(v,w," - "))
w=A.V("^[. -]+|[. -]+$",!0,!1,!1,!1)
return A.a5(v,w,"")},
$S:6}
C.e2i.prototype={
$1(d){return B.b.p(d)},
$S:6}
C.e2j.prototype={
$1(d){return d.length!==0},
$S:1}
C.dUw.prototype={
$1(d){return d.a>=this.a},
$S:1553}
C.dUx.prototype={
$1(d){return d.b},
$S:1554}
C.dY7.prototype={
$1(d){return B.b.k(E.dC(d.b+" "+d.d),this.a)},
$S:z+0}
C.e3l.prototype={
$1(d){var w=d.a,v=w.length
if(v===0)return 0
return B.m.a3((w.charCodeAt(0)+w.charCodeAt(v-1))*this.a,100)},
$S:z+12}
C.e3k.prototype={
$2(d,e){var w=this.a
return J.qM(w.$1(d),w.$1(e))},
$S:z+13}
C.dWe.prototype={
$1(d){return E.dC(d.b)},
$S:z+10}
C.dWf.prototype={
$1(d){return E.dC(d.r)},
$S:z+10}
C.dVV.prototype={
$1(d){return this.a},
$S:z+5}
C.dVW.prototype={
$0(){return $.aub.H(0,this.a)},
$S:z+34}
C.dVX.prototype={
$0(){return C.auc(this.a)},
$S:z+16}
C.e0R.prototype={
$1(d){return d.toUpperCase()},
$S:6}
C.e3Q.prototype={
$1(d){var w
if(d.d.length!==0){w=d.r
w=w.gbF(w)}else w=!1
return w},
$S:z+2}
C.dWw.prototype={
$1(d){var w
if(d.d.length!==0){w=d.r
w=w.gbF(w)}else w=!1
return w},
$S:z+2}
C.cc0.prototype={
$2(d,e){var w=null,v=e.b>=760?2:1,u=A.q(12),t=this.a
return A.w(A.a([A.aR(A.u(w,A.d(t.c,w,w,w,w,w,Bv.IZ,B.I,w,w),B.h,w,D.aJ_,new A.r(D.d4,w,w,u,w,w,B.l),w,w,w,w,By.jw,w,w,w),w,w,w),new A.aa(w,46,A.cF(w,w,w,new C.b2A(t.e,v,w),B.aA),w),t.f.$3$colunas$construir$total(v,t.r,t.d)],x.p),B.as,w,B.d,B.e,0,B.j)},
$S:109}
C.dKH.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=e.an(0,d).gdw()
if(n===0)return
w=e.an(0,d).fz(0,n)
for(v=this.a,u=w.a,t=w.b,s=d.a,r=d.b,q=this.b,p=0;p<n;){o=p+4
if(o>n)o=n
v.bR(new A.x(s+u*p,r+t*p),new A.x(s+u*o,r+t*o),q)
p+=9}},
$S:1555}
C.chT.prototype={
$1(d){var w=this.a,v=$.aO.b_$.x.h(0,w.e)
w=w.c
if(w==null||v==null)return
w=w.qk(x.w)
w=w==null?null:w.w.ax
A.tC(v,0.06,B.iz,B.ff,w===!0?B.a_:A4.mf)},
$S:5}
C.chU.prototype={
$0(){return this.a.d.push(this.b)},
$S:0}
C.chV.prototype={
$0(){return this.a.d.pop()},
$S:0}
C.chY.prototype={
$2(d,e){var w=x.dJ
return new A.dJ(e,!1,A.hg(d,new A.aZ(e,new A.aM(D.dj2,B.G,w),w.i("aZ<bq.T>")),null,!0),null)},
$S:64}
C.chW.prototype={
$0(){return this.a.aHG(!0)},
$S:0}
C.chX.prototype={
$0(){return this.a.aHG(!1)},
$S:0}
C.cug.prototype={
$1(d){return d.length!==0},
$S:1}
C.cuj.prototype={
$2(d,e){var w=null
return A.F(A.a([A.am(d,D.d4,w,w,w,15),Ad.j3,A.d(e,w,1,w,w,!1,D.ecN,w,w,w)],x.p),B.i,w,B.d,B.F,0,w)},
$S:318}
C.cui.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.cuh.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.cuf.prototype={
$3(d,e,f){return A.fo(A.f1(f,new A.x(0,16*(1-e))),null,e)},
$S:89}
C.cuk.prototype={
$2(b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6="Personagem do mapa: cena propria e exclusiva do artigo ",b7=c0.b,b8=b7>=720
b7=isFinite(b7)?b7:720
w=this.b
v=B.c.gN(w)
u=b8?30:18
t=b8?30:18
s=A.q(6)
r=this.a
s=A.u(b5,A.d(r.y,b5,1,b5,b5,!1,A.ad(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,11,b5,b5,B.T,b5,b5,!0,b5,1.2,b5,b5,b5,b5,b5,b5),b5,b5,b5),B.h,b5,b5,new A.r(D.de,b5,b5,s,b5,b5,B.l),b5,b5,b5,b5,B.fu,b5,b5,b5)
q=B.k.K(b7-(b8?60:36),120,1e4)
p=A.q(12)
if(v.length>42)o=A.d(v,b5,b5,b5,b5,b5,A.ad(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:18,b5,b5,B.q,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5)
else o=new A.cJ(B.aU,B.a2,B.h,A.d(v,b5,1,b5,b5,!1,A.ad(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:21,b5,b5,B.q,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5),b5)
n=x.p
p=A.a([A.u(b5,o,B.h,b5,new A.aE(0,q,0,1/0),new A.r(D.d4,b5,b5,p,b5,b5,B.l),b5,b5,b5,b5,AM.a1w,b5,b5,b5)],n)
if(w.length>1)B.c.v(p,A.a([B.dL,new A.B(Ac.DR,A.d(A.bX(w,1,b5,A.a3(w).c).a5(0," \xb7 "),b5,b5,b5,b5,b5,D.e4D,b5,b5,b5),b5)],n))
p.push(B.L)
w=r.d
q=w.length===0
o=q?r.c:w
m=A.a([],n)
l=r.c
k=0
for(;;){if(!(k<(q?l:w).split(" \u203a ").length))break
j=A.a([],n)
if(k>0)j.push(D.bA6)
i=(q?l:w).split(" \u203a ")[k]
h=k===(q?l:w).split(" \u203a ").length-1?D.d4:D.de
j.push(A.d(i,b5,b5,b5,b5,b5,new A.t(!0,h,b5,b5,b5,b5,12.5,B.q,b5,b5,b5,b5,1.3,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5))
B.c.v(m,j);++k}p.push(new A.B(Ac.DR,A.b5(b5,b5,b5,A.cE(B.aG,m,B.fn,b5,2,2),!1,b5,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,o,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.S,b5),b5))
w=r.r
if(w.length!==0){q=b8?560:1/0
o=A.q(24)
m=A.ah(D.d4.j(0.34),1.2)
l=A.a([new A.bu(0,B.am,D.de.j(0.16),B.hI,26)],x.V)
if(B.b.R(w,"cp_art_"))j=b6+r.w+" do Codigo Penal"
else if(B.b.R(w,"eoab_art_"))j=b6+r.w+" do Estatuto da OAB"
else if(B.b.R(w,"ei_art_"))j=b6+r.w+" do Estatuto da Pessoa Idosa"
else if(B.b.R(w,"cc_art_"))j=b6+r.w+" do Codigo Civil"
else if(B.b.R(w,"cpc_art_"))j=b6+r.w+" do Codigo de Processo Civil"
else switch(w){case"pluralidade":j="Personagem do mapa: pessoa diante da balanca com crimes 1 e 2, artigos 69 a 71"
break
case"duas_condutas":j="Personagem do mapa: uma pessoa com duas condutas, crimes 1 e 2"
break
case"uma_conduta":j="Personagem do mapa: uma conduta com dois resultados, crimes 1 e 2"
break
case"continuacao":j="Personagem do mapa: conduta repetida nos crimes 1, 2 e 3"
break
case"vida_fundamental":j="Personagem do mapa: pessoa protegida por escudo e coracao, artigo quinto da Constituicao"
break
case"homicidio":j="Personagem do mapa: pessoa apontando arma e outra pessoa deitada no chao, artigo 121"
break
case"privilegiado":j="Personagem do mapa: pessoa com coracao partido, arma abaixada e outra pessoa deitada no chao, paragrafo primeiro"
break
case"qualificadoras":j="Personagem do mapa: pessoa mascarada apontando arma, sinal de alerta e outra pessoa deitada no chao, paragrafo segundo"
break
case"culposo":j="Personagem do mapa: carro, sinal de alerta e pessoa deitada no chao, paragrafo terceiro"
break
case"inducao":j="Personagem do mapa: uma pessoa falando e outra sentada triste, artigo 122"
break
case"infanticidio":j="Personagem do mapa: mae sentada segurando o bebe, artigo 123"
break
case"aborto":j="Personagem do mapa: gestante com a mao na barriga e calendario, artigos 124 a 128"
break
case"fe_moeda_falsa":j="Personagem do mapa: pessoa conferindo cedula com lupa e moedas na bandeja, artigo 289"
break
case"fe_doc_publico":j="Personagem do mapa: pessoa com documento publico, selo e carimbo no cartorio, artigo 297"
break
case"fe_doc_particular":j="Personagem do mapa: contrato particular, cartao generico e prancheta medica, artigos 298 e 302"
break
case"fe_ideologica":j="Personagem do mapa: certidao verdadeira com campo destacado sendo preenchido, artigo 299"
break
case"fe_certidao":j="Personagem do mapa: funcionario entregando certidao com selo e livro de registro, artigo 301"
break
case"fe_uso_identidade":j="Personagem do mapa: pessoa apresentando habilitacao conferida com lupa, artigos 304, 307 e 308"
break
case"fe_veiculo":j="Personagem do mapa: carro com fita cobrindo parte da placa, artigo 311"
break
case"fe_certame":j="Personagem do mapa: envelope lacrado de provas com cadeado em sala de concurso, artigo 311-A"
break
case"honra_introducao":j="Personagem do mapa: pessoa protegida por escudo, coracao e balanca, artigo quinto, inciso dez"
break
case"honra_calunia_tipo":j="Personagem do mapa: pessoa acusando outra de furto falso, artigo 138"
break
case"honra_calunia_formas":j="Personagem do mapa: pessoa compartilhando fake news no celular, artigo 138"
break
case"honra_excecao_verdade":j="Personagem do mapa: pessoa apresentando prova ao juiz com lupa, artigo 138"
break
case"honra_difamacao":j="Personagem do mapa: boato de divida espalhado para grupo, artigo 139"
break
case"honra_injuria_1":j="Personagem do mapa: pessoa xingando outra cara a cara, artigo 140"
break
case"honra_injuria_2":j="Personagem do mapa: tapa humilhante estilizado e escudo de protecao, artigo 140"
break
case"honra_sujeitos":j="Personagem do mapa: advogado em juizo, empresa e crianca, artigo 142"
break
case"honra_aumento":j="Personagem do mapa: ofensa divulgada em redes sociais para multidao, artigo 141"
break
case"honra_excludentes":j="Personagem do mapa: pessoa se retratando com microfone, artigos 142 e 143"
break
case"honra_acao_penal":j="Personagem do mapa: pessoa pedindo explicacoes ao juiz, artigo 144"
break
case"cp_art1_legalidade":j="Personagem do mapa: pessoa protegida por escudo ao lado de livro da lei, calendario e balanca, artigo primeiro do Codigo Penal"
break
case"cp_art2_tempo":j="Personagem do mapa: pessoa caminhando na linha do tempo com calendarios, corrente aberta e porta de luz, artigo segundo do Codigo Penal"
break
default:j="Personagem do mapa: dois ou mais crimes na balanca"
break}i=A.q(17)
if(C.e3I(w)!=null){h=C.e3I(w)
h.toString
h=new A.ol(h,B.cT,B.v,960,B.jy,b5,b5,A.u(B.v,D.a4R,B.h,b5,b5,b5,b5,b5,D.aA7,b5,b5,b5,b5,b5),D.fh1)}else h=A.u(B.v,D.a4R,B.h,b5,b5,b5,b5,b5,D.aA7,b5,b5,b5,b5,b5)
h=A.dR(i,new Bz.jk(1.3333333333333333,new A.fs(B.f,!0,h,b5),b5),B.a1,b5)
i=A.q(999)
g=A.ah(D.de,1.6)
f=r.w
if(f.length!==0)w=f
else{w=D.amH.h(0,w)
if(w==null)w=""}B.c.v(p,A.a([B.bz,new A.bM(B.v,b5,b5,new A.b6(new A.aE(0,q,0,1/0),A.u(b5,A.b5(b5,b5,b5,A.w(A.a([h,new A.B(H.a1X,A.F(A.a([D.byC,B.iB,D.baa,B.ag,A.u(B.v,A.d(w,b5,b5,b5,b5,b5,D.axs,b5,b5,b5),B.h,b5,D.aJF,new A.r(H.jl,b5,g,i,b5,b5,B.l),b5,b5,D.fe0,b5,D.b9h,b5,b5,b5)],n),B.i,b5,B.d,B.e,0,b5),b5)],n),B.as,b5,B.d,B.e,0,B.j),!1,b5,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,j,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.S,b5),B.h,b5,b5,new A.r(B.f,b5,m,o,l,b5,B.l),b5,b5,D.fd2,b5,B.dT,b5,b5,b5),b5),b5)],n))}w=A.a([new A.bM(B.a2,b5,b5,new A.cJ(B.aU,B.a2,B.h,s,b5),b5),B.bz,A.w(p,B.as,b5,B.d,B.e,0,B.j),B.cS],n)
s=r.z
q=s instanceof A.aa
if(q){p=r.f
B.c.v(w,A.a([r.bPT(p.length,C.fbf(A.a6(["ramos",p],x.N,x.z))),B.bz],n))}if(!q)w.push(s)
else{s=A.b9(14,A.cF(b5,b5,b5,new C.aQv(b5),B.aA),b5,b5,10,b5,14,2)
q=A.a([],n)
for(p=r.f,o=x.w,m=this.c,e=r.Q,d=e!=null,l=r.as,j=x.O,k=0;k<p.length;k=a0){i=A.a([],n)
if(k>0)i.push(B.aR)
a0=k+1
a1=new A.aK(B.Q,b5,B.X,B.h,A.a([new A.B(H.a1R,r.bsE(m,k,r.bGi(m,k)),b5),new A.dA(0,8,b5,b5,b5,b5,A.F(A.a([A.u(B.v,A.d(""+a0,b5,b5,b5,b5,b5,D.axs,b5,b5,b5),B.h,b5,b5,H.tX,b5,22,b5,b5,b5,b5,b5,22),new A.lS(new C.aZU(b5),b5,H.auJ,b5,b5)],n),B.i,b5,B.d,B.e,0,b5),b5)],n),b5)
a2=d&&e===k
a3=d&&!a2
a4=A.ae(m,B.ak,o).w.ax
if(a3)a1=new C.aCs(new A.XF(2.4,2.4,b5),a1,b5)
h=k<l.length?l[k]:b5
g=a2&&!a4?1.035:1
f=a4?B.a_:A4.mf
a5=a3?0.34:1
a6=a4?B.a_:Aa.fR
a7=A.a([a1],n)
if(d){a8=a2?"bloco-mapa-narrado-atual":"bloco-mapa-narrado-esmaecido"
a9=a4?B.a_:Aa.fR
b0=a3?B.kt:B.K
b1=new A.ao(16,16)
if(a2){b2=new A.at(D.aVr,3,B.B,-1)
b3=new A.br(b2,b2,b2,b2)}else b3=b5
b4=a2?D.c7j:b5
a7.push(new A.dA(0,0,0,0,b5,b5,new A.dS(!0,A.i3(b5,b5,B.h,b5,B.ac,new A.r(b0,b5,b3,new A.aC(b1,b1,b1,b1),b4,b5,B.l),a9,b5,b5,new A.z(a8,j),b5,b5,b5,b5),b5),b5))}i.push(new A.hR(new A.W4(new A.W2(new A.aK(B.Q,b5,B.X,B.h,a7,b5),a5,B.ax,a6,b5,b5),g,B.a2,B.ax,f,b5,b5),h))
B.c.v(q,i)}w.push(new A.aK(B.Q,b5,B.X,B.u,A.a([s,A.w(q,B.as,b5,B.d,B.e,0,B.j)],n),b5))}return A.u(b5,A.w(w,B.as,b5,B.d,B.e,0,B.j),B.h,b5,b5,D.aKM,b5,b5,D.fkN,b5,new A.P(u,20,t,24),b5,b5,1/0)},
$S:210}
C.dRx.prototype={
$2(d,e){return new A.b1(J.a_(d),e,x.e1)},
$S:259}
C.dWb.prototype={
b_S(d,e,a0){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$$3=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:g=r.b
if(g==null){w=1
break}t=4
w=7
return A.b(r.c.a1(d).aB(0,"chave, metadados").ab("user_id",g.a).bi(0,e,!1).co(500).aH(0,B.fg),$async$$3)
case 7:q=a2
p=A.a([],x.s)
for(g=J.dE(q,x.P),l=A.M(g),g=new A.ba(g,g.gD(g),l.i("ba<b7.E>")),l=l.i("b7.E"),k=r.d;g.t();){j=g.d
o=j==null?l.a(j):j
j=J.v(o,"chave")
i=j==null?null:B.b.p(J.a_(j))
n=i==null?"":i
if(J.aq(n)===0)continue
J.be(p,n)
m=C.erv(J.v(o,"metadados"))
if(m.a!==0)k.n(0,n,m)}g=r.a
if(a0)g.a=p
else g.b=p
t=2
w=6
break
case 4:t=3
f=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$3,v)},
$3(d,e,f){return this.b_S(d,e,f)},
$S:1556}
C.dW9.prototype={
$0(){var w=0,v=A.m(x.a),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$0=A.i(function(d,a0){if(d===1){t.push(a0)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.a.a1("mapas_sugeridos").aB(0,"chave, titulo, subtitulo, categoria, metadados").ab("ativo",!0).bi(0,"ordem",!0).co(60).aH(0,B.fg),$async$$0)
case 6:r=a0
for(n=J.dE(r,x.P),m=A.M(n),n=new A.ba(n,n.gD(n),m.i("ba<b7.E>")),l=s.b,k=s.c,j=x.N,i=x.z,m=m.i("b7.E");n.t();){h=n.d
q=h==null?m.a(h):h
h=J.v(q,"chave")
g=h==null?null:B.b.p(J.a_(h))
p=g==null?"":g
if(J.aq(p)===0)continue
l.push(p)
o=A.K(j,i)
h=J.v(q,"titulo")
h=h==null?null:B.b.p(J.a_(h))
if(h==null)h=""
J.bp(o,"label",h)
h=J.v(q,"categoria")
h=h==null?null:B.b.p(J.a_(h))
if(h==null)h=""
J.bp(o,"categoria",h)
J.ef(o,C.erv(J.v(q,"metadados")))
k.n(0,p,o)}u=1
w=5
break
case 3:u=2
e=t.pop()
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$0,v)},
$S:29}
C.dWa.prototype={
$0(){var w=0,v=A.m(x.a),u=1,t=[],s=this,r,q,p,o,n
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.b.a1("mapas_sobre").aB(0,"titulo, descricao, quando_usar, cor, icone").ab("ativo",!0).bi(0,"ordem",!0).co(20).aH(0,B.fg),$async$$0)
case 6:r=e
q=J.dE(r,x.P)
q=new A.ab(q,new C.dW7(),A.M(q).i("ab<b7.E,EC>")).bI(0,new C.dW8())
p=A.I(q,q.$ti.i("L.E"))
s.a.c=p
u=1
w=5
break
case 3:u=2
n=t.pop()
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$0,v)},
$S:29}
C.dW7.prototype={
$1(d){var w=J.R(d)
return new C.EC(C.e2(w.h(d,"titulo")),C.e2(w.h(d,"descricao")),C.e2(w.h(d,"quando_usar")),C.e2(w.h(d,"cor")),C.e2(w.h(d,"icone")))},
$S:z+14}
C.dW8.prototype={
$1(d){return d.a.length!==0},
$S:z+15}
C.dWx.prototype={
$1(d){if(J.bE(d))$.a4N=this.a},
$S:z+20}
C.dWy.prototype={
$1(d){$.a4N=this.a},
$S:13}
C.dWz.prototype={
$0(){var w=0,v=A.m(x.v),u,t=2,s=[],r,q,p,o,n
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(C.Vk("","",0),$async$$0)
case 7:r=e
q=C.edi(r)
if(J.aq(q)===0)$.a4N=null
else $.eq2=new A.aL(Date.now(),0,!1)
w=8
return A.b(C.b64(q),$async$$0)
case 8:p=e
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
$.a4N=null
throw n
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+17}
C.dXe.prototype={
$1(d){var w=!1
if(d.b==="mapa_mental")if(d.d.length!==0){w=d.r
w=w.gbF(w)}return w},
$S:z+2}
C.dXf.prototype={
$1(d){return d.d},
$S:z+18}
C.dRm.prototype={
$1(d){return this.b_O(d)},
b_O(d){var w=0,v=A.m(x.a),u=this
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=J.c5(d)?2:3
break
case 2:w=4
return A.b(A1.AG("mapas_conteudo/"+u.a,d),$async$$1)
case 4:case 3:return A.k(null,v)}})
return A.l($async$$1,v)},
$S:1557}
C.dRn.prototype={
$1(d){},
$S:13}
C.dRo.prototype={
$1(d){return A.bV(d,x.N,x.z)},
$S:45}
C.dRp.prototype={
$1(d){var w=C.euY(d)
w=w==null?null:w.h(0,"item_key")
return J.D(w,this.a)},
$S:16}
C.dOb.prototype={
$1(d){var w=d.r
return w.gbF(w)},
$S:z+2}
C.dWi.prototype={
$1(d){return null},
$S:13}
C.dWj.prototype={
$0(){var w=0,v=A.m(x.U),u,t=2,s=[],r=this,q,p,o,n
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
p=r.c
w=7
return A.b(C.b58(p,r.a,r.b),$async$$0)
case 7:q=e
if(q!=null)$.eq1.n(0,p,new A.aL(Date.now(),0,!1))
else $.b55.H(0,p)
u=q
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
$.b55.H(0,r.c)
throw n
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+19}
C.dTx.prototype={
$1(d){return new C.Mn(this.a,null)},
$S:z+8}
C.do6.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.dnJ.prototype={
$1(d){return Ah.FS},
$S:z+22}
C.dnK.prototype={
$1(d){return D.ada},
$S:z+23}
C.dnL.prototype={
$1(d){return D.FV},
$S:z+9}
C.dnM.prototype={
$1(d){return D.FV},
$S:z+9}
C.dnN.prototype={
$1(d){var w=J.R(d),v=A.I(w.h(d,0),x.m),u=v
J.ef(u,w.h(d,1))
return u},
$S:z+30}
C.dnO.prototype={
$0(){var w,v,u,t,s,r=this.a,q=this.b,p=J.R(q)
r.d=x.fj.a(p.h(q,0))
r.e=x.b.a(p.h(q,1))
w=A.K(x.N,x.m)
for(q=this.c,p=q.length,t=0;s=q.length,t<s;q.length===p||(0,A.J)(q),++t){v=q[t]
J.bp(w,v.d,v)}for(t=0;t<q.length;q.length===s||(0,A.J)(q),++t){u=q[t]
J.bp(w,u.d+"|"+u.b,u)}r.f=w
r.r=C.f2A(q)
w=r.id=!1
r.ok=(J.bE(r.d)?J.bE(r.e):w)?y.f:null},
$S:0}
C.dnP.prototype={
$0(){var w=this.a
w.id=!1
w.ok=y.f},
$S:0}
C.dnQ.prototype={
$1(d){return d.r==="cp"},
$S:z+0}
C.dnR.prototype={
$1(d){return D.vz},
$S:z+5}
C.dnF.prototype={
$0(){return this.a.k4=this.b.a},
$S:0}
C.dnG.prototype={
$0(){return this.a.k4=!1},
$S:0}
C.do7.prototype={
$1(d){return d.length!==0},
$S:1}
C.dnH.prototype={
$2(d,e){var w=J.a_(d),v=x.N,u=x.z
v=x.f.b(e)?J.cL(e,v,u):A.K(v,u)
return new A.b1(w,v,x.aw)},
$S:1558}
C.dnI.prototype={
$0(){var w,v,u,t,s=this,r=s.b,q=s.c
r.cy=q
w=s.d
v=x.N
u=A.cs(w.a,v)
u.v(0,s.e)
u.v(0,s.f)
for(q=J.ds(q),q=q.gU(q);q.t();){t=q.gC(q)
if(t.b.c)u.E(0,t.a)}q=A.I(u,A.M(u).c)
r.w=q
q=A.cs(w.b,v)
q.v(0,s.r)
q=A.ka(q,60,A.M(q).c)
q=A.I(q,A.M(q).i("L.E"))
r.x=q
q=A.ca(w.c,v,x.P)
q.v(0,s.a.a)
r.Q=q
r.y=w.d
r.z=w.e},
$S:0}
C.dnu.prototype={
$0(){var w,v,u=this.a,t=this.c
if(this.b){w=A.a([t],x.s)
v=u.w
B.c.v(w,new A.W(v,new C.dns(t),A.a3(v).i("W<1>")))
t=w}else{w=u.w
v=A.a3(w).i("W<1>")
t=A.I(new A.W(w,new C.dnt(t),v),v.i("L.E"))}u.w=t},
$S:0}
C.dns.prototype={
$1(d){return d!==this.a},
$S:1}
C.dnt.prototype={
$1(d){return d!==this.a},
$S:1}
C.don.prototype={
$0(){var w=this.a,v=this.b,u=A.a([v],x.s),t=w.x
B.c.v(u,new A.W(t,new C.dom(v),A.a3(t).i("W<1>")))
w.x=A.bX(u,0,A.cv(60,"count",x.S),x.N).bA(0)},
$S:0}
C.dom.prototype={
$1(d){return d!==this.a},
$S:1}
C.dnd.prototype={
$0(){var w=this.a,v=this.b,u=v.c
w.as=u==="previdenciario"?"leis_especiais":u
w.dy=v
w.fr=this.c
w.ay=""
w.CW=60
w.cx="todos"
w.fx=D.FT
w.fy=D.zc
if(u==="materias")v=D.vz
else{u=v.r
v=$.e9J.h(0,u.length!==0?u:v.a)
if(v==null)v=D.vz}w.go=v
w.k1=B.c.gae(v)
w.at="todos"},
$S:0}
C.dne.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dnf.prototype={
$0(){var w=this.b
w.fx=this.a.a
w.k1=!1},
$S:0}
C.dng.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.dnh.prototype={
$1(d){return D.vz},
$S:z+5}
C.dni.prototype={
$0(){var w=this.a
w.go=this.b
w.k1=!1},
$S:0}
C.dnj.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.dnk.prototype={
$0(){var w=this.a,v=this.b
w.fr=v
w.ay=""
v=v.c
w.fy=v
w.k1=v.length===0},
$S:0}
C.dnl.prototype={
$0(){var w,v,u,t,s,r=null,q=this.a,p=A.a([],x.Z)
for(v=J.ag(this.b);v.t();){w=v.gC(v)
u=w.a
t=w
s=t.d
t=s==null||s.length===0?t.c:s
s=w.e
J.be(p,new M.Ci(u,t,A.n(s==null?"":s),r,r,r,r,r))}q.fy=p
q.k1=!1},
$S:0}
C.dnm.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.doU.prototype={
$0(){var w=this.a
w.fr=null
w.fy=D.zc
w.k1=!1
w.ay=""},
$S:0}
C.doV.prototype={
$0(){var w=this.a
w.dy=null
w.fx=D.FT
w.fy=D.zc
w.k1=!1
w.ay=""},
$S:0}
C.doW.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.doH.prototype={
$0(){return this.a.k3=!0},
$S:0}
C.doI.prototype={
$0(){var w=this.a,v=A.ca(w.f,x.N,x.m),u=this.b,t=u.d
J.bp(v,t,u)
J.bp(v,t+"|"+u.b,u)
w.f=v
if(this.c&&w.r!=null){v=w.r
v.toString
w.r=v+1}},
$S:0}
C.doJ.prototype={
$0(){return this.a.k3=!1},
$S:0}
C.dnn.prototype={
$1(d){return new C.Mn(this.a,null)},
$S:z+8}
C.dno.prototype={
$0(){return this.a.cy=this.b},
$S:0}
C.dnW.prototype={
$1(d){return d.a==="mapa_mental"},
$S:634}
C.dnX.prototype={
$1(d){return d.a!=="mapa_mental"},
$S:634}
C.dnY.prototype={
$1(d){var w,v,u,t,s,r=this,q=null,p=x.p,o=r.a,n=r.b,m=r.c
n=A.a([A.aR(A.u(q,q,B.h,q,q,new A.r(B.f.j(0.18),q,q,A.q(999),q,q,B.l),q,6,q,q,q,q,q,48),q,q,q),B.J,A.F(A.a([D.baZ,A.bd(q,q,q,q,B4.ES,q,q,new C.dnV(d),q,q,q,"Fechar",q)],p),B.i,q,B.d,B.e,0,q),B.a7,o.aA_(d,n,0,!0,m.k(0,n.a)),B.J,D.eno,B.Z],p)
for(w=A.h2(r.d,0,x.dr),v=J.ag(w.a),w=w.b,u=new A.fP(v,w);u.t();){t=u.c
t=t>=0?new A.X(w+t,v.gC(v)):A.az(A.df())
s=t.b
B.c.v(n,A.a([o.aA_(d,s,t.a+1,!1,m.k(0,s.a)),B.Z],p))}return A.cp(!0,A.u(q,A.dn(A.w(n,B.as,q,B.d,B.e,0,B.j),q,B.E,q,q,q,q,!1,B.C),B.h,q,q,D.aKR,q,q,q,B.f4,BD.DP,q,q,q),B.W,!1)},
$S:53}
C.dnV.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.dnE.prototype={
$0(){A.af(this.a,!1).aK(this.b.a)
return null},
$S:0}
C.dop.prototype={
$1(d){var w=null
return A.cp(!0,A.u(w,A.w(A.a([A.u(w,D.bye,B.h,w,w,new A.r(B.bU.j(0.16),w,A.ah(B.bU.j(0.4),1),w,w,w,B.af),w,58,w,w,w,w,w,58),B.a7,D.euz,B.L,D.em0,B.bz,A.cM(AI.ayA,w,new C.doo(d),A.c_(B.bU,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),B.i,w,B.d,B.F,0,B.j),B.h,w,w,D.aLb,w,w,w,B.f4,D.b8o,w,w,w),B.W,!1)},
$S:53}
C.doo.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.doX.prototype={
$2(d,e){if(!d)this.a.aHI()},
$S:236}
C.doK.prototype={
$1(d){var w=null
return A.aR(new A.b6(D.Xo,d,w),w,w,w)},
$S:339}
C.doL.prototype={
$0(){var w,v=this.a
if(v.id)v=D.dl3
else{w=v.ok
v=w!=null&&this.b.length===0?v.a1h(w,v.gbGe()):v.bwF(this.b)}return v},
$S:115}
C.doq.prototype={
$1(d){return E.dC(d.x)===E.dC(this.a.a)},
$S:z+0}
C.dor.prototype={
$0(){var w=this.a.a,v=E.dC(w)
return new C.iI("materia:"+A.a5(v," ","-"),w,"materias","Tema \xb7 "+this.b.a,"Mat\xe9ria jur\xeddica brasileira: "+w+".","","","",w)},
$S:z+4}
C.do5.prototype={
$3(d,e,f){return D.b_d},
$S:75}
C.dnv.prototype={
$0(){return this.a.BF("favoritos")},
$S:0}
C.dnw.prototype={
$0(){return this.a.BF("recentes")},
$S:0}
C.dnx.prototype={
$0(){return this.a.BF("sugeridos")},
$S:0}
C.dny.prototype={
$0(){return this.a.BF("sobre")},
$S:0}
C.dnA.prototype={
$1(d){var w=this.a
return w.l(new C.dnz(w,d))},
$S:2}
C.dnz.prototype={
$0(){var w=this.a
w.ax=this.b
w.ch=30},
$S:0}
C.dnB.prototype={
$0(){this.a.cl(0,B.bO)
this.b.$1("")},
$S:0}
C.dot.prototype={
$2(d,e){return B.V},
$S:11}
C.dos.prototype={
$2(d,e){return this.a.blt(this.b[e],e)},
$S:26}
C.dnD.prototype={
$0(){return this.a.tP(this.b)},
$S:0}
C.dnC.prototype={
$0(){var w=this.b
return this.a.ajy(w.a,w,w.b)},
$S:0}
C.do0.prototype={
$2(d,e){var w=null,v=e.b>=640?3:2,u=this.a,t=u.c
t.toString
t=A.bO(t,B.bq)
t=t==null?w:t.gbV()
return A.oi(w,B.E,new A.kW(v,10,10,1,68*(t==null?B.aM:t).b0(0,10)/10),new C.do_(u),11,w,w,B.d6,!0)},
$S:160}
C.do_.prototype={
$2(d,e){var w,v,u=null,t=D.c83[e],s=this.a,r=t.a,q=s.a2N(r).length,p=A.q(16),o=A.q(16),n=A.ah(B.f.j(0.1),1),m=A.am(t.b,t.c,u,u,u,20),l=D.GU.h(0,r)
l.toString
l=A.d(l,u,1,u,u,!1,B8.wu,u,u,u)
w=""+q
if(r==="sumulas")w+=" temas"
else{v=q===1?"lei":"leis"
v=w+" "+v
w=v}v=x.p
return A.b3(!1,B.H,!0,u,A.aG(!1,p,!0,A.u(u,A.F(A.a([m,B.ag,A.a1(A.w(A.a([new A.cJ(B.aU,B.a2,B.h,l,u),A.d(w,u,1,u,u,u,N.AU,u,u,u)],v),B.n,u,B.aq,B.e,0,B.j),1),A.am(B.c2,B.f.j(0.42),u,u,u,15)],v),B.i,u,B.d,B.e,0,u),B.h,u,u,new A.r(B.y,u,n,o,u,u,B.l),u,u,u,u,Ao.N6,u,u,u),u,!0,u,u,u,u,new A.z("mapas-explorar-"+r,x.O),u,u,u,u,u,u,new C.dnZ(s,t),u,u,u,u,u,u,u),B.h,B.K,0,u,u,u,u,u,B.U)},
$S:73}
C.dnZ.prototype={
$0(){return this.a.Zy(this.b)},
$S:0}
C.dna.prototype={
$0(){return this.a.as=this.b.a},
$S:0}
C.dnb.prototype={
$1(d){var w=this
return new A.lD(new C.dn9(w.a,w.b,w.c,w.d,w.e,w.f,w.r),null)},
$S:83}
C.dn9.prototype={
$2(d,e){var w=this,v=w.c,u=w.a
return A.Xy(new C.dn8(u,w.b,w.d,w.e,v,w.f,d,w.r,e,C.etW(v,u.a)),!1,0.9,null,0.9,0.5)},
$S:1560}
C.dn8.prototype={
$2(d,e){var w=this,v=null,u=w.c,t=w.d,s=w.e,r=x.p
r=A.a([B.Z,A.u(v,v,B.h,v,v,new A.r(B.f.j(0.28),v,v,A.q(999),v,v,B.l),v,5,v,v,v,v,v,44),new A.B(D.b7z,A.F(A.a([new A.aa(42,42,A.am(u.b,u.c,D.fhT,v,v,28),v),B.V,A.a1(A.w(A.a([A.d(t,v,v,v,v,v,Y.cK,v,v,v),A.d(""+s.length+" "+w.f+" no cat\xe1logo",v,v,v,v,v,B.bx,v,v,v)],r),B.n,v,B.d,B.e,0,B.j),1),A.bd(v,v,v,v,AU.et,v,D.fka,new C.dn4(w.r),v,v,v,"Fechar",v)],r),B.i,v,B.d,B.e,0,v),v)],r)
if(s.length>8){u=w.a
r.push(new A.B(D.b7K,w.b.ajz(w.w,"Pesquisar em "+t+"...",new C.dn5(u,w.x),u.a),v))}u=w.y
t=u.length
s=w.b
r.push(A.a1(t===0?s.a1g("Nenhuma lei nesta categoria com esse termo."):A7.fX(!0,v,e,new C.dn6(s,u),t,v,D.b7J,v,v,B.C,new C.dn7(),!1),1))
return A.w(r,B.i,v,B.d,B.e,0,B.j)},
$S:1561}
C.dn4.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.dn5.prototype={
$1(d){return this.b.$1(new C.dn3(this.a,d))},
$S:2}
C.dn3.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.dn7.prototype={
$2(d,e){return O.f9},
$S:11}
C.dn6.prototype={
$2(d,e){return this.a.bFm(this.b[e],e)},
$S:26}
C.dob.prototype={
$1(d){var w,v
if(d.b.b){w=d.a
v=this.a.a
w=w===v||B.b.R(w,v+"#")}else w=!1
return w},
$S:z+25}
C.dod.prototype={
$0(){var w=this.a,v=w.c
v.toString
A.af(v,!1).aK(null)
w.tP(this.b)},
$S:0}
C.doc.prototype={
$0(){var w=this.b
return this.a.ajy(w.a,w,w.b)},
$S:0}
C.do8.prototype={
$0(){return this.a.tP(this.b)},
$S:0}
C.dov.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=this,o=null,n=e.b
if(n>=1024){w=p.b
v=w.length
return A.oi(o,B.E,new A.kW(n>=1280?3:2,12,12,1,70),new C.dou(p.a,w),v,o,o,B.d6,!0)}n=A.q(16)
w=A.ah(B.f.j(0.1),1)
v=x.p
u=A.a([],v)
for(t=p.b,s=p.a,r=0;r<t.length;++r){q=A.a([],v)
if(r>0)q.push(new A.is(1,1,o,o,B.f.j(0.1),o))
q.push(s.aHj(t[r],r))
B.c.v(u,q)}return A.u(o,A.b3(!1,B.H,!0,o,A.w(u,B.i,o,B.d,B.e,0,B.j),B.h,B.y,0,o,o,o,o,o,B.U),B.a1,o,o,new A.r(B.y,o,w,n,o,o,B.l),o,o,o,o,o,o,o,o)},
$S:1562}
C.dou.prototype={
$2(d,e){var w=null
return A.b3(!1,B.H,!0,A.q(16),this.a.aHj(this.b[e],e),B.a1,B.y,0,w,w,w,w,w,B.U)},
$S:73}
C.do3.prototype={
$2(d,e){var w,v=e.b
if(v>=1200)w=6
else if(v>=960)w=5
else{if(v>=720)v=4
else v=v>=520?3:2
w=v}v=this.b
return A.oi(null,B.E,new A.kW(w,11,11,1,132),new C.do2(this.a,v,this.c),v.length,null,null,B.d6,!0)},
$S:160}
C.do2.prototype={
$2(d,e){return this.a.bmA(this.b[e],e,this.c)},
$S:26}
C.do4.prototype={
$0(){var w=this.a
return w.l(new C.do1(w))},
$S:0}
C.do1.prototype={
$0(){return this.a.ch+=30},
$S:0}
C.dnU.prototype={
$0(){var w=this.b
if(w==null)w=this.a.gbVD()
return w.$1(this.c)},
$S:0}
C.dnT.prototype={
$0(){var w=this.b
return this.a.ajy(w.a,w,w.b)},
$S:0}
C.doP.prototype={
$1(d){return d.a===B.c.gN(this.a)},
$S:z+0}
C.doQ.prototype={
$0(){return this.a},
$S:z+4}
C.doR.prototype={
$1(d){return d.a===B.c.gam(this.a)},
$S:z+26}
C.doS.prototype={
$1(d){return E.dC(d.x)===E.dC(this.a.x)},
$S:z+0}
C.doT.prototype={
$0(){return this.a},
$S:z+4}
C.dn0.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.dn1.prototype={
$1(d){var w=null,v=this.b,u=x.p,t=A.u(w,A.F(A.a([new A.dV(new C.dn_(d),"Voltar",w),B.cd,A.d(this.c.toUpperCase(),w,w,w,w,w,D.e6T,w,w,w)],u),B.i,w,B.d,B.e,0,w),B.h,w,w,D.aKD,w,w,w,w,D.b71,w,w,w),s=this.a
return A.bC(w,B.M,A.cp(!0,A.w(A.a([t,A.a1(A.dn(v==="sobre"?s.bTt():s.bFz(v,d),w,B.E,w,D.b73,w,w,!1,B.C),1)],u),B.i,w,B.d,B.e,0,B.j),B.W,!0),w,w,new A.z("mapas-atalho-tela-"+v,x.O))},
$S:202}
C.dn_.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.dn2.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.doi.prototype={
$1(d){A.af(this.b,!1).aK(null)
this.a.tP(d)},
$S:z+27}
C.dnS.prototype={
$0(){var w=0,v=A.m(x.H),u=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:A.af(u.b,!1).aK(null)
w=2
return A.b(u.a.NS(u.c),$async$$0)
case 2:return A.k(null,v)}})
return A.l($async$$0,v)},
$S:3}
C.dnc.prototype={
$1(d){return d.a===this.a},
$S:z+0}
C.doF.prototype={
$1(d){var w
switch(d){case"ambar":w=B.ar
break
case"verde":w=B.bw
break
case"violeta":w=B.cF
break
default:w=B.bU
break}return w},
$S:1563}
C.doG.prototype={
$1(d){var w
switch(d){case"infografico":w=A3.jC
break
case"fluxograma":w=Q.im
break
case"diagrama":w=B.fX
break
default:w=B.fW
break}return w},
$S:1564}
C.doO.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=e.b,p=B.k.K(q-this.b*2,0,1400),o=(q-p)/2
q=this.a
w=this.c
v=w.c
u=v==="materias"
if(u){t=q.fr
t=t==null?"Pesquisar t\xf3pico da mat\xe9ria...":"Pesquisar subtema de "+t.a+"..."}else t="Pesquisar artigo (ex: 121, homic\xeddio...)"
s=x.p
t=A.w(A.a([q.ajz(q.p2,t,new C.doN(q),q.ay),B.J],s),B.as,r,B.d,B.e,0,B.j)
if(q.k1)q=D.dVX
else if(u&&q.fr==null)q=new G.dh(q.bFF(w),r)
else if(u)q=new G.dh(q.bFD(w),r)
else if(v==="sumulas"||v==="jurisprudencia"){q=A.q(18)
v=A.ah(B.d0,1)
q=new G.dh(A.u(r,A.w(A.a([D.btO,B.z,A.d(w.b,r,r,r,r,r,Y.cK,r,r,r),B.dL,A.d(w.d,r,r,r,r,r,A6.AL,r,r,r),B.z,D.etA],s),B.n,r,B.d,B.e,0,B.j),B.h,r,r,new A.r(B.y,r,v,q,r,r,B.l),r,r,r,r,B.ee,r,r,r),r)}else q=q.bTp(w,p)
return G.oe(r,r,r,r,A.a([new A.iL(new A.P(o,16,o,0),new G.dh(t,r),r),new A.iL(new A.P(o,0,o,0),q,r),D.dW0],s))},
$S:z+28}
C.doN.prototype={
$1(d){var w=this.a
return w.l(new C.doM(w,d))},
$S:2}
C.doM.prototype={
$0(){var w=this.a
w.ay=this.b
w.CW=60},
$S:0}
C.dok.prototype={
$2(d,e){return B.b.ac(d.b.a,e.b.a)},
$S:z+29}
C.dol.prototype={
$0(){return this.a.ZC(this.b)},
$S:0}
C.doh.prototype={
$0(){return this.a.O1(this.b)},
$S:0}
C.dog.prototype={
$0(){var w=this,v=w.d.a
return w.a.bGb(w.b,w.c,v,v)},
$S:0}
C.doj.prototype={
$3(d,e,f){return A.f1(f,new A.x(72*(1-e),0))},
$S:51}
C.doe.prototype={
$0(){var w=this,v=w.d.b
return w.a.bGd(w.b,w.c,v,v,w.e.a)},
$S:0}
C.dof.prototype={
$0(){var w=this
return w.a.aNd(w.b,"tema",w.c.b,w.d.a)},
$S:0}
C.dnp.prototype={
$4(d,e,f,g){var w=null,v=this.a,u=v.cx===d,t=u?B.bU:B.K,s=A.q(999),r=A.q(999),q=A.am(e,u?B.f:B.a4,w,w,w,16),p=A.d(f,w,1,w,w,w,A.ad(w,w,u?B.f:B.a4,w,w,w,w,w,w,w,w,13,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),o=u?B.f.j(0.22):B.f.j(0.07),n=A.q(999),m=E.vO(g)
return A.a1(A.b5(w,!0,w,A.b3(!1,B.H,!0,s,A.aG(!1,r,!0,A.u(B.v,new A.cJ(B.aU,B.v,B.h,A.F(A.a([q,B.aW,p,B.aW,A.u(w,A.d(m,w,w,w,w,w,A.ad(w,w,u?B.f:B.a4,w,w,w,w,w,w,w,w,11,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,w,w,new A.r(o,w,w,n,w,w,B.l),w,w,w,w,AW.yw,w,w,w)],x.p),B.i,w,B.d,B.F,0,w),w),B.h,w,Al.oA,w,w,w,w,w,Ar.NA,w,w,w),w,!0,w,w,w,w,new A.z("mapas-aba-artigos-"+d,x.O),w,w,w,w,w,w,new C.dnr(v,d),w,w,w,w,w,w,w),B.h,t,0,w,w,w,w,w,B.U),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,f+", "+g,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,w,B.S,w),1)},
$S:1565}
C.dnr.prototype={
$0(){var w=this.a
return w.l(new C.dnq(w,this.b))},
$S:0}
C.dnq.prototype={
$0(){var w=this.a
w.cx=this.b
w.CW=60},
$S:0}
C.dox.prototype={
$1(d){var w,v=this.a
if(v.length===0)return!0
w=d.r
return B.b.k(w.length!==0?w:E.dC("art "+d.b+" "+d.d+" "+d.c),v)},
$S:z+1}
C.doy.prototype={
$1(d){return B.c.k(this.a.w,C.Vn(this.b,d.b,"artigo"))},
$S:z+1}
C.doz.prototype={
$1(d){var w=J.v(this.a.ga3h(),C.Vn(this.b,d.b,"artigo"))
return(w==null?null:w.b)===!0},
$S:z+1}
C.doA.prototype={
$1(d){var w=J.v(this.a.ga3h(),C.Vn(this.b,d.b,"artigo"))
return(w==null?null:w.b)===!0},
$S:z+1}
C.doB.prototype={
$0(){return this.a.ZC(this.b)},
$S:0}
C.doC.prototype={
$1(d){return B.b.p(d.c).length!==0},
$S:z+1}
C.doD.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c[e],h=i.a,g=i.b
if(g==null){w=h==null?"":h
v=w.length===0?"Artigos sem cap\xedtulo na base":w
u=k.d.h(0,w)
if(u==null)u=0
t=A.a(v.split(" \u203a "),x.s)
s=B.c.gam(t)
r=t.length
q=r>1?B.c.a5(B.c.dZ(t,0,r-1)," \u203a "):""
r=B.bU.j(0.16)
p=A.q(10)
p=A.u(j,D.bzF,B.h,j,j,new A.r(r,j,A.ah(B.bU.j(0.35),1),p,j,j,B.l),j,34,j,j,j,j,j,34)
r=x.p
o=A.a([],r)
if(q.length!==0)o.push(A.d(q,j,j,j,j,j,U.mY,j,j,j))
o.push(A.d(s,j,j,j,j,j,B.awT,j,j,j))
o=A.a1(A.w(o,B.n,j,B.d,B.e,0,B.j),1)
n=B.f.j(0.07)
m=A.q(999)
l=A.ah(B.d0,1)
return new A.B(D.b8Y,A.F(A.a([p,B.ag,o,B.N,A.u(j,A.d(u===1?"1 artigo":""+u+" artigos",j,j,j,j,j,AF.ay5,j,j,j),B.h,j,j,new A.r(n,j,l,m,j,j,B.l),j,j,j,j,B.hc,j,j,j)],r),B.n,j,B.d,B.e,0,j),new A.z("mapas-capitulo-"+v,x.O))}return new A.B(I.MY,k.b.bGh(k.e,g,k.a.a,k.f),j)},
$S:26}
C.doE.prototype={
$0(){var w=this.a
return w.l(new C.dow(w))},
$S:0}
C.dow.prototype={
$0(){return this.a.CW+=100},
$S:0}
C.do9.prototype={
$0(){var w=this,v=w.c,u=w.d
return w.a.bGc(w.b,u,v,v.b+" \xb7 Art. "+u,w.e.f)},
$S:0}
C.doa.prototype={
$0(){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:q=t.b
w=q.length===0&&t.c==null?3:4
break
case 3:w=5
return A.b(C.dWK(t.d.a),$async$$0)
case 5:s=e
r=A.V("\\s+",!0,!1,!1,!1)
q=B.b.p(A.a5(s,r," "))
case 4:s=t.a
if(s.c==null){w=1
break}r=q.length
r=r===0?"":"Texto do artigo: "+B.b.Z(q,0,B.m.K(r,0,1800))
w=6
return A.b(s.bTu(r,t.e,"artigo",t.f),$async$$0)
case 6:case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:3}
C.dLI.prototype={
$0(){var w=this.a,v=J.v(this.b,w.a.c.d)
return w.Q=(v==null?null:v.b)===!0},
$S:0}
C.dLG.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.dM0.prototype={
$1(d){return d.a===this.a.r},
$S:z+11}
C.dM4.prototype={
$1(d){return d.a===this.a},
$S:z+11}
C.dM5.prototype={
$0(){var w=this.a
w.r=this.b
w.w=!0
w.y=w.x=!1},
$S:0}
C.dM6.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.dM7.prototype={
$0(){var w=this.a
w.r=-2
w.x=w.w=!1
w.y=!0},
$S:0}
C.dLH.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.dLU.prototype={
$0(){var w=this.a
w.r=this.b
w.x=!0
w.y=!1},
$S:0}
C.dLW.prototype={
$0(){var w=this.a
w.r=-2
w.y=w.x=w.w=!1},
$S:0}
C.dLV.prototype={
$1(d){return J.cL(d,x.N,x.z)},
$S:45}
C.dM3.prototype={
$1(d){return d.length!==0},
$S:1}
C.dM2.prototype={
$1(d){var w,v,u,t,s
if(x.f.b(d))for(w=J.ds(d),w=w.gU(w),v=this.a;w.t();){u=w.gC(w)
t=u.a
s=J.fU(t)
if(s.u(t,"aprofundamento")||s.u(t,"aprofundado")||s.u(t,"narrar")||s.u(t,"palavra_chave")||s.u(t,"resumo")||s.u(t,"curado"))continue
u=u.b
if(typeof u=="string"){s=B.b.p(u)
s=(s===null?"":s).length!==0}else s=!1
if(s){t=A.n(t)
u=B.b.p(u)
if(u===null)u=""
v.push(t+": "+u)}else this.$1(u)}else if(x.j.b(d))for(w=J.ag(d);w.t();)this.$1(w.gC(w))},
$S:20}
C.dM_.prototype={
$0(){this.a.Oh()
return null},
$S:0}
C.dLX.prototype={
$0(){var w=this.a
w.yO(w.gakw()-1)
return null},
$S:0}
C.dLY.prototype={
$0(){var w=this.a
w.yO(w.gakw()+1)
return null},
$S:0}
C.dLZ.prototype={
$0(){this.a.S2()
return null},
$S:0}
C.dM8.prototype={
$0(){this.a.PH(this.b)
return null},
$S:0}
C.dM9.prototype={
$0(){var w=$.rU(),v=this.a,u=v.aOj()
return w.hF(0,A9.tG(null,null,C.b6s(v.geM()),u))},
$S:0}
C.dMa.prototype={
$0(){return this.a.Qh(this.b,this.c.a[0])},
$S:0}
C.dMb.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.dMc.prototype={
$0(){this.a.PH(this.b)
return null},
$S:0}
C.dLT.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([],m)
for(w=this.b,v=this.a,u=this.c,t=0;t<w;t+=v){s=A.a([],m)
if(t>0)s.push(B.z)
r=A.a([],m)
for(q=0;q<v;++q){p=A.a([],m)
if(q>0)p.push(B.V)
o=t+q
p.push(new A.aN(1,B.P,o<w?u.$2(d,o):B.ba,n))
B.c.v(r,p)}s.push(new A.q_(A.F(r,B.as,n,B.d,B.e,0,n),n))
B.c.v(l,s)}return A.w(l,B.as,n,B.d,B.e,0,B.j)},
$S:109}
C.dLO.prototype={
$1(d){var w,v=this.a,u=v.geM(),t=C.b6s(v.geM()),s=v.vI("ramos"),r=C.e2(v.geM().r.h(0,"personagem")),q=C.e2(v.geM().r.h(0,"selo")),p=v.gaks()&&v.r!==-2?v.r:null,o=v.f
switch(v.geM().b){case"infografico":w="INFOGRAFICO"
break
case"fluxograma":w="FLUXOGRAMA"
break
case"diagrama":w="DIAGRAMA"
break
default:w="MAPA MENTAL"
break}return new C.alJ(u.f,t,this.b,s,r,q,new C.dLP(v),w,d,p,o,null)},
$S:339}
C.dLP.prototype={
$2(d,e){var w=this.a,v=J.R(e)
return w.agO(d,C.e2(v.h(e,"titulo")),w.aOm(v.h(e,"itens")),C.e2(v.h(e,"nota")),D.d4,C.Vv(e),C.e2b(e))},
$S:1566}
C.dLL.prototype={
$1(d){var w=A.V("^0(\\s|$)",!0,!1,!1,!1),v=C.e2(J.v(d,"destaque"))
return!w.b.test(v)},
$S:16}
C.dLM.prototype={
$2(d,e){var w,v,u=e.b
if(u>=900)w=3
else w=u>=560?2:1
u=this.a
v=this.b
return u.aEZ(w,new C.dLK(u,v,this.c),v.length)},
$S:107}
C.dLK.prototype={
$2(d,e){var w=this.b
return this.a.bmy(d,e+1,C.e2(J.v(w[e],"titulo")),C.e2(J.v(w[e],"texto")),this.c,C.e2(J.v(w[e],"destaque")))},
$S:26}
C.dLN.prototype={
$2(d,e){var w=this.a,v=this.b
return w.bGj(d,e+1,C.e2(J.v(v[e],"titulo")),w.aOm(J.v(v[e],"itens")),C.e2(J.v(v[e],"nota")),this.c)},
$S:26}
C.dLS.prototype={
$3(d,e,f){return A.fo(A.f1(f,new A.x(0,16*(1-e))),null,e)},
$S:89}
C.dM1.prototype={
$0(){var w=this,v=w.c,u=w.d,t=x.N,s=x.z
return w.a.agO(w.b,v,u,w.e,w.f,C.Vv(A.a6(["titulo",v,"itens",u],t,s)),C.e2b(A.a6(["titulo",v,"itens",u],t,s)))},
$S:0}
C.dLR.prototype={
$1(d){var w,v,u,t=this,s=null,r=A.ae(d,B.Y,x.w).w,q=x.p,p=A.F(A.a([AP.ob,A.a1(A.aR(A.u(s,s,B.h,s,s,new A.r(D.de.j(0.25),s,s,A.q(999),s,s,B.l),s,6,s,s,s,s,s,48),s,s,s),1),AN.yj(B.lb,B.hV,D.fi2,new C.dLQ(d),A.ih(s,D.de,s,s,s,s,s,s,s,B.f,s,s,s,s,s,s,s,s,s,s),"Fechar")],q),B.i,s,B.d,B.e,0,s),o=A.a([],q),n=t.a
if(n.length!==0)B.c.v(o,A.a([A.d(n,s,s,s,s,s,D.edM,s,s,s),B.L],q))
o.push(A.d(t.b,s,s,s,s,s,D.e6O,s,s,s))
n=t.c
if(n.length!==0)B.c.v(o,A.a([B.L,A.d(n,s,s,s,s,s,D.ed0,s,s,s)],q))
o.push(B.J)
for(n=t.d,w=n.length,v=0;v<n.length;n.length===w||(0,A.J)(n),++v){u=n[v]
B.c.v(o,A.a([A.F(A.a([new A.B(A8.iS,A.u(s,s,B.h,s,s,new A.r(D.d4,s,s,s,s,s,B.af),s,7,s,s,s,s,s,7),s),B7.q0,new A.aN(1,B.P,A.d(u,s,s,s,s,s,D.e3O,s,s,s),s)],q),B.n,s,B.d,B.e,0,s),B.Z],q))}n=t.e
if(n.length!==0)B.c.v(o,A.a([D.b3Z,B.ai,A.d(n,s,s,s,s,s,D.edB,s,s,s)],q))
return A.cp(!0,A.u(s,new A.b6(new A.aE(0,1/0,0,r.a.b*0.88),A.w(A.a([p,B.Z,new A.bR(1,B.ap,A.dn(A.w(o,B.as,s,B.d,B.e,0,B.j),s,B.E,s,s,s,s,!1,B.C),s)],q),B.as,s,B.d,B.F,0,B.j),s),B.h,s,s,D.aLw,s,s,s,B.f4,D.b8m,s,s,s),B.W,!1)},
$S:53}
C.dLQ.prototype={
$0(){return A.af(this.a,!1).cd()},
$S:0}
C.dLJ.prototype={
$0(){var w=this
return w.a.brb(w.b,w.c,A.a([w.d],x.s),"",w.e)},
$S:0};(function aliases(){var w=C.arU.prototype
w.b8w=w.m
w=C.atM.prototype
w.baP=w.m
w=C.atT.prototype
w.bb0=w.m})();(function installTearOffs(){var w=a._static_1,v=a.installStaticTearOff,u=a._instance_0u,t=a._instance_1u,s=a.installInstanceTearOff
w(C,"f6k","Vc",3)
w(C,"f6j","ea5",32)
w(C,"f6l","f_U",3)
w(C,"eci","e2",3)
w(C,"euH","eQB",33)
v(C,"f6m",0,null,["$5$categoria$contexto$itemKey$itemLabel$tipo"],["dZ2"],24,0)
var r
u(r=C.akh.prototype,"gbYM","bYN",6)
u(r,"gbO6","bO7",6)
t(C.alJ.prototype,"gbWA","a6_",3)
u(r=C.apY.prototype,"gbGe","IS",7)
u(r,"gaHH","aHI",6)
t(r,"gbVD","tP",21)
u(r=C.arp.prototype,"gbfZ","a_2",7)
s(r,"gbwD",0,0,function(){return{colunas:B.Yp,construir:B.Yp,total:B.Yp}},["$3$colunas$construir$total"],["aEZ"],31,0,0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.bA,[C.dQK,C.dSE,C.dU6,C.dU7,C.dU8,C.dU9,C.dUa,C.dUb,C.dUc,C.dUd,C.dUe,C.dP9,C.e04,C.e05,C.e06,C.e07,C.dWS,C.dRL,C.dRK,C.e_n,C.e_u,C.e_p,C.e_q,C.e_s,C.e_t,C.e_r,C.e_o,C.dYW,C.dYX,C.dPP,C.dPF,C.dPG,C.dPz,C.dPH,C.dPN,C.dPK,C.dPy,C.dPw,C.dPL,C.dPM,C.dPE,C.dPJ,C.dPI,C.dPu,C.dPA,C.dPs,C.dPv,C.dPO,C.dPC,C.dPD,C.dPt,C.dPB,C.e2c,C.dVL,C.dVM,C.e0B,C.e2i,C.e2j,C.dUw,C.dUx,C.dY7,C.e3l,C.dWe,C.dWf,C.dVV,C.e0R,C.e3Q,C.dWw,C.chT,C.cug,C.cuf,C.dWb,C.dW7,C.dW8,C.dWx,C.dWy,C.dXe,C.dXf,C.dRm,C.dRn,C.dRo,C.dRp,C.dOb,C.dWi,C.dTx,C.do6,C.dnJ,C.dnK,C.dnL,C.dnM,C.dnN,C.dnQ,C.dnR,C.do7,C.dns,C.dnt,C.dom,C.dnh,C.dnn,C.dnW,C.dnX,C.dnY,C.dop,C.doK,C.doq,C.do5,C.dnA,C.dnb,C.dn5,C.dob,C.doP,C.doR,C.doS,C.dn1,C.doi,C.dnc,C.doF,C.doG,C.doN,C.doj,C.dnp,C.dox,C.doy,C.doz,C.doA,C.doC,C.dM0,C.dM4,C.dLV,C.dM3,C.dM2,C.dLO,C.dLL,C.dLS,C.dLR])
v(A.T,[C.Id,C.aE4,C.iI,C.pI,C.iN,C.EC,C.a9Z,C.Bh])
v(A.cn,[C.dSe,C.c4B,C.dIl,C.dIk,C.dJZ,C.e3k,C.cc0,C.dKH,C.chY,C.cuj,C.cuk,C.dRx,C.dnH,C.doX,C.dot,C.dos,C.do0,C.do_,C.dn9,C.dn8,C.dn7,C.dn6,C.dov,C.dou,C.do3,C.do2,C.doO,C.dok,C.doD,C.dLT,C.dLP,C.dLM,C.dLK,C.dLN])
v(A.S,[C.ax1,C.aPu,C.alJ,C.a2X])
v(A.c7,[C.dPx,C.dUg,C.dUf,C.dVW,C.dVX,C.chU,C.chV,C.chW,C.chX,C.cui,C.cuh,C.dW9,C.dWa,C.dWz,C.dWj,C.dnO,C.dnP,C.dnF,C.dnG,C.dnI,C.dnu,C.don,C.dnd,C.dne,C.dnf,C.dng,C.dni,C.dnj,C.dnk,C.dnl,C.dnm,C.doU,C.doV,C.doW,C.doH,C.doI,C.doJ,C.dno,C.dnV,C.dnE,C.doo,C.doL,C.dor,C.dnv,C.dnw,C.dnx,C.dny,C.dnz,C.dnB,C.dnD,C.dnC,C.dnZ,C.dna,C.dn4,C.dn3,C.dod,C.doc,C.do8,C.do4,C.do1,C.dnU,C.dnT,C.doQ,C.doT,C.dn0,C.dn_,C.dn2,C.dnS,C.doM,C.dol,C.doh,C.dog,C.doe,C.dof,C.dnr,C.dnq,C.doB,C.doE,C.dow,C.do9,C.doa,C.dLI,C.dLG,C.dM5,C.dM6,C.dM7,C.dLH,C.dLU,C.dLW,C.dM_,C.dLX,C.dLY,C.dLZ,C.dM8,C.dM9,C.dMa,C.dMb,C.dMc,C.dM1,C.dLQ,C.dLJ])
v(A.Q,[C.ai8,C.aqy,C.a15,C.akg,C.LA,C.Mn])
v(A.Z,[C.arU,C.atM,C.atT,C.akh,C.apY,C.arp])
u(C.aN_,C.arU)
u(C.b1t,C.atM)
u(C.b24,C.atT)
v(A.bx,[C.aUR,C.aQv,C.aZU,C.b2A])
u(C.aYx,A.h5)
u(C.aH4,C.aYx)
u(C.aCs,A.cW)
u(C.al4,A.yU)
u(C.aJ_,A.k7)
u(C.b_k,A.rd)
w(C.arU,A.et)
w(C.atM,A.et)
w(C.atT,A.et)
w(C.aYx,A.bN)})()
A.bl(b.typeUniverse,JSON.parse('{"ax1":{"S":[],"h":[]},"ai8":{"Q":[],"h":[]},"aqy":{"Q":[],"h":[]},"a15":{"Q":[],"h":[]},"akg":{"Q":[],"h":[]},"Mn":{"Q":[],"h":[]},"aN_":{"Z":["ai8"]},"b1t":{"Z":["aqy"]},"b24":{"Z":["a15"]},"aUR":{"bx":[],"aP":[]},"aQv":{"bx":[],"aP":[]},"aZU":{"bx":[],"aP":[]},"aPu":{"S":[],"h":[]},"b2A":{"bx":[],"aP":[]},"akh":{"Z":["akg"]},"alJ":{"S":[],"h":[]},"Bh":{"bD":[]},"LA":{"Q":[],"h":[]},"apY":{"Z":["LA"]},"a2X":{"S":[],"h":[]},"arp":{"Z":["Mn"]},"aH4":{"h5":[],"bN":["h5","tI"],"ay":[],"cg":[],"bN.1":"tI","bN.0":"h5"},"aCs":{"cW":[],"c4":[],"h":[]},"al4":{"ax":[],"d1":["ax"],"ay":[],"cg":[]},"aJ_":{"k7":[],"c4":[],"h":[]},"b_k":{"dX":[],"dI":[],"A":[]}}'))
var y={e:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",j:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",f:"N\xe3o foi poss\xedvel carregar o cat\xe1logo de mapas agora.",o:"id, tipo, categoria, item_key, item_label, titulo, conteudo, fonte, views, created_at"}
var x=(function rtii(){var w=A.G
return{c:w("fk<E?>"),l:w("a4<c,c>"),M:w("c0<c>"),D:w("mj"),x:w("k5"),h:w("dI"),E:w("a9Z"),eS:w("iT<Z<Q>>"),L:w("iI"),I:w("o<pI>"),gF:w("o<Id>"),V:w("o<bu>"),W:w("o<E>"),cY:w("o<a9<N<iN>>>"),G:w("o<a9<T?>>"),fG:w("o<a9<~>>"),o:w("o<iT<Z<Q>>>"),R:w("o<fQ>"),A:w("o<iI>"),F:w("o<EC>"),ef:w("o<N<+(c,p,C,O)>>"),t:w("o<U<c,@>>"),gr:w("o<dG>"),J:w("o<+(c,c)>"),ek:w("o<+(p,c)>"),ar:w("o<+(p,Ci)>"),gP:w("o<+(p,ps)>"),u:w("o<+(c?,pI?)>"),cA:w("o<+(c,p,C,O)>"),dP:w("o<+(c,p,C,p)>"),T:w("o<+(c,c,c,E,ai)>"),hc:w("o<+altura,coluna,pagina,x,yTopo(O,p,p,O,O)>"),g5:w("o<eW>"),s:w("o<c>"),fA:w("o<ey>"),Z:w("o<Ci>"),_:w("o<ps>"),B:w("o<iN>"),p:w("o<h>"),fH:w("o<qw>"),f7:w("o<C>"),n:w("o<O>"),X:w("o<p>"),d4:w("o<c?>"),C:w("ch<Z<Q>>"),fj:w("N<lO>"),Q:w("N<pI>"),b:w("N<iI>"),fO:w("N<U<c,@>>"),dy:w("N<c>"),v:w("N<iN>"),j:w("N<@>"),e1:w("b1<c,@>"),aw:w("b1<c,U<c,@>>"),dr:w("b1<c,+(c,c,E,ai)>"),P:w("U<c,@>"),f:w("U<@,@>"),d:w("U<c,U<c,@>>"),e:w("ab<c,c>"),cM:w("ab<p,c>"),bY:w("ab<+(p,c),c>"),w:w("dc"),a:w("bH"),K:w("T"),fu:w("h5"),r:w("wV"),y:w("tI"),g:w("wW"),N:w("c"),dJ:w("aM<x>"),Y:w("aM<O>"),O:w("z<c>"),ac:w("z<p>"),m:w("iN"),cc:w("W<c>"),cb:w("W<iN>"),eJ:w("ea<c>"),cQ:w("al4"),q:w("fC"),cJ:w("C"),i:w("O"),z:w("@"),S:w("p"),cK:w("T?"),k:w("h5?(h5)"),U:w("iN?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.WG=new A.ep(0.5,0)
D.aCB=new A.fk(H.jl,A.G("fk<E>"))
D.aCC=new A.fk(H.jl,x.c)
D.aCE=new A.fk(B.bU,x.c)
D.aHX=new A.aC(B.aD,B.eR,B.eR,B.eR)
D.aI8=new A.aC(B.aD,B.aD,B.pR,B.pR)
D.aIa=new A.aC(B.l1,B.l1,B.aD,B.aD)
D.Xa=new A.at(R.jm,1,B.B,-1)
D.d4=new A.E(1,0,0.3568627450980392,1,B.p)
D.aIw=new A.at(D.d4,1.4,B.B,-1)
D.de=new A.E(1,0.023529411764705882,0.16470588235294117,0.3686274509803922,B.p)
D.aIy=new A.at(D.de,1.4,B.B,-1)
D.KE=new A.aE(26,26,36,36)
D.aJ_=new A.aE(0,340,0,1/0)
D.aJ0=new A.aE(36,36,36,36)
D.Xo=new A.aE(0,1400,0,1/0)
D.aJF=new A.aE(30,1/0,30,1/0)
D.aVD=new A.E(1,0.03529411764705882,0.00784313725490196,0.0784313725490196,B.p)
D.aJM=new A.r(D.aVD,null,null,B.fd,null,null,B.l)
D.aXY=new A.E(1,0.07058823529411765,0.0196078431372549,0.1411764705882353,B.p)
D.aKD=new A.r(D.aXY,null,I.Xj,null,null,null,B.l)
D.aKM=new A.r(B.f,null,null,null,null,null,B.l)
D.aKR=new A.r(B.y,null,X.tS,B.jX,null,null,B.l)
D.XM=new A.r(B.bU,null,null,null,null,null,B.af)
D.asC=new A.ao(30,30)
D.aI3=new A.aC(D.asC,D.asC,B.aD,B.aD)
D.aLb=new A.r(B.y,null,X.tS,D.aI3,null,null,B.l)
D.aIx=new A.at(D.d4,2,B.B,-1)
D.aIR=new A.br(D.aIx,B.A,B.A,B.A)
D.aLw=new A.r(B.f,null,D.aIR,B.jX,null,null,B.l)
D.aTB=new A.E(1,0.7254901960784313,0.7568627450980392,0.8117647058823529,B.p)
D.aTR=new A.E(1,0.8627450980392157,0.9137254901960784,1,B.p)
D.aU0=new A.E(1,0.9254901960784314,0.9333333333333333,0.9490196078431372,B.p)
D.aUo=new A.E(1,0.09019607843137255,0.07450980392156863,0.12156862745098039,B.p)
D.aUH=new A.E(0.2,0.06274509803921569,0.7254901960784313,0.5058823529411764,B.p)
D.aVa=new A.E(1,0.14901960784313725,0.19607843137254902,0.2901960784313726,B.p)
D.aVr=new A.E(1,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.p)
D.aVA=new A.E(1,0.8666666666666667,0.8862745098039215,0.9176470588235294,B.p)
D.aW7=new A.E(1,0.9176470588235294,0.9450980392156862,1,B.p)
D.ZJ=new A.E(1,0.13725490196078433,0.14901960784313725,0.17647058823529413,B.p)
D.aWF=new A.E(1,0.6588235294117647,0.058823529411764705,0.18823529411764706,B.p)
D.aWN=new A.E(1,0.09019607843137255,0.09019607843137255,0.10196078431372549,B.p)
D.aX6=new A.E(1,0.788235294117647,0.807843137254902,0.8470588235294118,B.p)
D.aXR=new A.E(1,0.8431372549019608,0.09803921568627451,0.24705882352941178,B.p)
D.aZ1=new A.E(1,0.06274509803921569,0.0392156862745098,0.11372549019607843,B.p)
D.aZw=new A.E(1,0.10588235294117647,0.06274509803921569,0.1803921568627451,B.p)
D.aUC=new A.E(1,0.11764705882352941,0.03137254901960784,0.21176470588235294,B.p)
D.b_d=new A.fs(D.aUC,!0,null,null)
D.aSF=new A.i4(3,null,null,null,null,B.bU,null,null,null,null)
D.dV2=new A.aa(62,62,D.aSF,null)
D.fsO=new C.a2X("Analisando legisla\xe7\xe3o e doutrina...",null)
D.fsN=new C.a2X("Estruturando t\xf3picos e conex\xf5es...",null)
D.fsP=new C.a2X("Renderizando material visual...",null)
D.cop=w([D.dV2,B.bz,D.fsO,D.fsN,D.fsP],x.p)
D.b_Z=new A.eb(B.C,B.d,B.F,B.i,null,B.j,null,0,D.cop,null)
D.aZD=new A.E(1,0.8431372549019608,0.8941176470588236,1,B.p)
D.b3Z=new A.is(null,null,null,null,D.aZD,null)
D.b4z=new A.aS(16e6)
D.b4C=new A.aS(175e4)
D.b50=new A.aS(68e4)
D.b52=new A.aS(76e5)
D.b5z=new A.P(0,17,0,17)
D.b6x=new A.P(15,14,15,14)
D.b71=new A.P(16,18,16,14)
D.b73=new A.P(16,18,16,40)
D.b7z=new A.P(18,14,10,6)
D.b7D=new A.P(18,16,10,16)
D.b7J=new A.P(18,4,18,32)
D.b7K=new A.P(18,6,18,10)
D.b8m=new A.P(22,10,22,26)
D.b8o=new A.P(22,14,22,26)
D.b8Y=new A.P(2,14,2,10)
D.b9_=new A.P(2,7,2,7)
D.b9h=new A.P(7,5,7,5)
D.b9i=new A.P(7,7,7,7)
D.b9v=new A.P(8,9,8,9)
D.e3U=new A.t(!0,D.de,null,null,null,null,12.5,B.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.etN=new A.H("Cena ilustrativa do mapa",null,D.e3U,null,null,null,null,null,null,null,null)
D.baa=new A.aN(1,B.P,D.etN,null)
D.efy=new A.H("Escolha o Formato Visual",null,B.iG,null,null,null,null,null,null,null,null)
D.baZ=new A.aN(1,B.P,D.efy,null)
D.ebm=new A.t(!0,B.eG,null,"PlayfairDisplay",null,null,12,null,B.bG,null,null,null,1.25,null,null,null,null,null,null,null,null,null,A2.PV,null,null,null)
D.eqc=new A.H("Conex\xf5es neurais e esquematizadas.\nFixa\xe7\xe3o visual acelerada.",null,D.ebm,null,null,null,null,null,null,null,null)
D.bbb=new A.aN(1,B.P,D.eqc,null)
D.etg=new A.H("Mapas, em segundos",null,T.dM,null,null,null,B.x,null,2,null,null)
D.enW=new A.H("Busque por mat\xe9ria, c\xf3digo, tema ou subtema",null,A5.Vi,null,null,null,B.x,null,2,null,null)
D.ci3=w([D.etg,B.aN,D.enW],x.p)
D.b04=new A.eb(B.C,B.d,B.e,B.n,null,B.j,null,0,D.ci3,null)
D.bbN=new A.aN(1,B.P,D.b04,null)
D.adb=w([],x.F)
D.bpp=new C.a9Z(B.t,B.t,W.vL,B.t,D.adb)
D.bpq=new C.Bh("A gera\xe7\xe3o precisa da chave p\xfablica e da conta conectada.")
D.bpr=new C.Bh("A fun\xe7\xe3o respondeu sem o mapa.")
D.bps=new C.Bh("A fun\xe7\xe3o respondeu sem conte\xfado.")
D.bpt=new C.Bh("Entre na sua conta para gerar este mapa.")
D.bqq=new A.ai(58245,"MaterialIcons",!0)
D.a4o=new A.a7(B.c2,18,D.d4,null,null,null)
D.btO=new A.a7(B.cn,34,F.e3,null,null,null)
D.brm=new A.ai(61585,"MaterialIcons",!1)
D.buG=new A.a7(D.brm,26,B.a4,null,null,null)
D.bvh=new A.a7(B.fW,27,F.e3,null,null,null)
D.bw_=new A.a7(B.d1,16,F.e3,null,null,null)
D.aUd=new A.E(1,0.4117647058823529,0.45098039215686275,0.5254901960784314,B.p)
D.a4R=new A.a7(Am.mp,44,D.aUd,null,null,null)
D.bsE=new A.ai(983516,"MaterialIcons",!1)
D.bxr=new A.a7(D.bsE,20,null,null,null,null)
D.bye=new A.a7(B.he,29,F.e3,null,null,null)
D.byC=new A.a7(Am.mp,17,D.d4,null,null,null)
D.byL=new A.a7(Q.im,18,A_.nd,null,null,null)
D.bzm=new A.a7(Bu.yS,null,null,null,null,null)
D.bzF=new A.a7(B.aV,18,F.e3,null,null,null)
D.bsf=new A.ai(62575,"MaterialIcons",!0)
D.bzI=new A.a7(D.bsf,18,null,null,null,null)
D.bzV=new A.a7(Ai.a49,20,null,null,null,null)
D.bA6=new A.a7(B.c2,15,D.d4,null,null,null)
D.bBa=new A.a7(Ai.a4a,20,null,null,null,null)
D.aU1=new A.E(1,1,0.8823529411764706,0.30196078431372547,B.p)
D.cun=w([D.aU1,H.jl],x.W)
D.c3d=new A.aY(B.aI,B.b2,B.O,D.cun,null,null)
D.aZa=new A.E(1,0.23137254901960785,0.0784313725490196,0.4392156862745098,B.p)
D.aX4=new A.E(1,0.11372549019607843,0.06274509803921569,0.2,B.p)
D.cmr=w([D.aZa,D.aX4],x.W)
D.c3j=new A.aY(B.aI,B.b2,B.O,D.cmr,null,null)
D.cOB=w([F.e3,B.Cy,Av.LN],x.W)
D.c4z=new A.aY(B.aQ,B.aY,B.O,D.cOB,null,null)
D.aUb=new A.E(0.25098039215686274,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.p)
D.aMA=new A.bu(0,B.am,D.aUb,B.fB,20)
D.c7j=w([D.aMA],x.V)
D.dJM=new A.aJ("constituicoes",B.fw,B.ao)
D.dIL=new A.aJ("codigos",B.k7,B.df)
D.dJ_=new A.aJ("estatutos",B.bW,B.ar)
D.dJ1=new A.aJ("leis_penais",B.eK,B.cx)
D.dHm=new A.aJ("sumulas",B.di,B.cF)
D.dHL=new A.aJ("oab",B.co,B.h8)
D.dK4=new A.aJ("ordinarias",B.fx,B.oW)
D.dJh=new A.aJ("complementares",B.d7,B.hs)
D.dJB=new A.aJ("decretos",B.OM,B.jZ)
D.dHb=new A.aJ("decretos_leis",B.k9,B.fe)
D.dH_=new A.aJ("leis_especiais",B.dW,B.cr)
D.c83=w([D.dJM,D.dIL,D.dJ_,D.dJ1,D.dHm,D.dHL,D.dK4,D.dJh,D.dJB,D.dHb,D.dH_],A.G("o<+(c,ai,E)>"))
D.dLg=new A.e9(["Mapas Mentais","Apresenta as informa\xe7\xf5es organizadas a partir de um n\xfacleo central, irradiando t\xf3picos secund\xe1rios. Foca na hierarquia e conex\xe3o de conceitos-chave.","Use para iniciar estudos de um tema amplo, ter uma vis\xe3o panor\xe2mica e fixar as ramifica\xe7\xf5es de uma mat\xe9ria.",B.bU,B.fW])
D.dLo=new A.e9(["Infogr\xe1ficos","Combina textos curtos, dados e elementos visuais ricos para explicar conceitos, prazos ou estat\xedsticas.","Use para decorar prazos, listas, princ\xedpios e conceitos complexos atrav\xe9s da mem\xf3ria fotogr\xe1fica.",B.ar,A3.jC])
D.dLs=new A.e9(["Fluxogramas","Sequ\xeancias de etapas l\xf3gicas demonstradas com setas e formas geom\xe9tricas, revelando o fluxo de um processo passo a passo.","Use essencialmente para entender processos judiciais, procedimentos administrativos e caminhos legais.",B.bw,Q.im])
D.dLM=new A.e9(["Diagramas","Estruturas gr\xe1ficas para comparar, diferenciar ou classificar elementos e \xe1rvores de classifica\xe7\xe3o.","Use para n\xe3o confundir institutos semelhantes, memorizar exce\xe7\xf5es e cruzar regras conflitantes.",B.cF,B.fX])
D.cj4=w([D.dLg,D.dLo,D.dLs,D.dLM],x.T)
D.Fx=w([B.bU,B.cq,B.ar,B.bw,B.h8,B.jZ,B.fe,B.cF],x.W)
D.dDM=new A.X("Direito Penal","Crime, pena, tipicidade")
D.dCi=new A.X("Direito Civil","Contratos, fam\xedlia, sucess\xf5es")
D.dAZ=new A.X("Direito Constitucional","CF/88, direitos fundamentais")
D.dEH=new A.X("Direito Processual Civil","CPC, recursos, senten\xe7a")
D.dCh=new A.X("Direito Processual Penal","CPP, inqu\xe9rito, pris\xf5es")
D.dBi=new A.X("Direito Administrativo","Atos, licita\xe7\xf5es, improbidade")
D.dFY=new A.X("Direito Tribut\xe1rio","Tributos, obriga\xe7\xe3o, lan\xe7amento")
D.dES=new A.X("Direito do Trabalho","CLT, contrato de trabalho")
D.dFD=new A.X("Direito Empresarial","Sociedades, t\xedtulos, fal\xeancia")
D.dBn=new A.X("Direito do Consumidor","CDC, responsabilidade")
D.dAC=new A.X("Direito Previdenci\xe1rio","Benef\xedcios, custeio")
D.dDQ=new A.X("Direito Ambiental","Licenciamento, crimes ambientais")
D.dC5=new A.X("Direito Eleitoral","Elegibilidade, propaganda")
D.dBp=new A.X("Direito Internacional","Tratados, migra\xe7\xe3o")
D.dAx=new A.X("\xc9tica Profissional (OAB)","Estatuto e C\xf3digo de \xc9tica")
D.dGH=new A.X("Teoria Geral do Direito","Fontes, norma, interpreta\xe7\xe3o")
D.cns=w([D.dDM,D.dCi,D.dAZ,D.dEH,D.dCh,D.dBi,D.dFY,D.dES,D.dFD,D.dBn,D.dAC,D.dDQ,D.dC5,D.dBp,D.dAx,D.dGH],x.J)
D.dI1=new A.aJ("sumulas-vinculantes","S\xfamulas Vinculantes do STF","Efeito vinculante para todo o Judici\xe1rio")
D.dIR=new A.aJ("sumulas-stf","S\xfamulas do STF","Entendimento consolidado do Supremo")
D.dIH=new A.aJ("sumulas-stj","S\xfamulas do STJ","Entendimento consolidado do Superior Tribunal de Justi\xe7a")
D.dHU=new A.aJ("repercussao-geral","Repercuss\xe3o Geral (STF)","Requisitos, efeitos e processamento")
D.dIf=new A.aJ("recursos-repetitivos","Recursos Repetitivos (STJ)","Tema, afeta\xe7\xe3o e suspens\xe3o")
D.dI2=new A.aJ("controle-concentrado","Controle Concentrado","ADI, ADC, ADO e ADPF")
D.dHC=new A.aJ("habeas-corpus","Habeas Corpus na jurisprud\xeancia","Cabimento e hip\xf3teses firmadas")
D.dJ2=new A.aJ("precedentes-obrigatorios","Precedentes Obrigat\xf3rios","Art. 927 do CPC e sua aplica\xe7\xe3o")
D.cqz=w([D.dI1,D.dIR,D.dIH,D.dHU,D.dIf,D.dI2,D.dHC,D.dJ2],A.G("o<+(c,c,c)>"))
D.ctW=w([". ","; ",": "],x.s)
D.dLn=new A.e9(["JUSTI\xc7A",0.04,0,11,F.e3])
D.dLu=new A.e9(["LEI",0.78,0.14,10,H.jl])
D.dLb=new A.e9(["ARTIGO",0.58,0.28,9.5,B.f])
D.dLV=new A.e9(["DOUTRINA",0.1,0.42,9.5,F.e3])
D.dLi=new A.e9(["JURISPRUD\xcaNCIA",0.46,0.56,9,B.f])
D.dLa=new A.e9(["CONSTITUI\xc7\xc3O",0.06,0.7,9,H.jl])
D.dLt=new A.e9(["DIREITO",0.72,0.82,10.5,F.e3])
D.dLL=new A.e9(["PROCESSO",0.34,0.92,9.5,B.f])
D.cvS=w([D.dLn,D.dLu,D.dLb,D.dLV,D.dLi,D.dLa,D.dLt,D.dLL],A.G("o<+(c,O,O,O,E)>"))
D.cyK=w([0,0.5],x.n)
D.vz=w([],x.I)
D.ada=w([],x.A)
D.zc=w([],x.Z)
D.FT=w([],x._)
D.FV=w([],x.B)
D.cUa=w(["coordenadas","imagem_url","audio_url","personagem","selo"],x.s)
D.deX={mapa_mental:0,infografico:1,fluxograma:2,diagrama:3}
D.asR=new A.d9(["Mapa Mental","Para enxergar o tema inteiro e suas ligacoes",F.e3,B.fW])
D.dKC=new A.d9(["Infogr\xe1fico","Para memorizar n\xfameros, prazos e destaques",B.bU,A3.jC])
D.dKV=new A.d9(["Fluxograma","Para decidir passo a passo com Sim ou N\xe3o",F.e3,Q.im])
D.dL5=new A.d9(["Diagrama","Para organizar do g\xeanero \xe0s esp\xe9cies",B.bU,B.fX])
D.pN=new A.a4(D.deX,[D.asR,D.dKC,D.dKV,D.dL5],A.G("a4<c,+(c,c,E,ai)>"))
D.dfu={"\xe0":0,"\xe1":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe8":5,"\xe9":6,"\xea":7,"\xeb":8,"\xec":9,"\xed":10,"\xee":11,"\xef":12,"\xf2":13,"\xf3":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xf9":18,"\xfa":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23}
D.d2o=new A.a4(D.dfu,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n"],x.l)
D.dfb={materias:0,constituicoes:1,codigos:2,estatutos:3,leis_penais:4,leis_especiais:5,oab:6,ordinarias:7,complementares:8,decretos:9,decretos_leis:10,sumulas:11,previdenciario:12,leis:13,jurisprudencia:14}
D.GU=new A.a4(D.dfb,["Mat\xe9rias","Constitui\xe7\xf5es","C\xf3digos","Estatutos","Leis Penais","Leis Especiais","OAB","Ordin\xe1rias","Complementares","Decretos","Decretos-Leis","S\xfamulas","Previdenci\xe1rio","Leis","Jurisprud\xeancia"],x.l)
D.d6y=new A.a4(B.cI,[],A.G("a4<c,iN>"))
D.anb={vida_fundamental:0,homicidio:1,privilegiado:2,qualificadoras:3,culposo:4,inducao:5,infanticidio:6,aborto:7,pluralidade:8,duas_condutas:9,uma_conduta:10,continuacao:11,fe_moeda_falsa:12,fe_doc_publico:13,fe_doc_particular:14,fe_ideologica:15,fe_certidao:16,fe_uso_identidade:17,fe_veiculo:18,fe_certame:19,honra_introducao:20,honra_calunia_tipo:21,honra_calunia_formas:22,honra_excecao_verdade:23,honra_difamacao:24,honra_injuria_1:25,honra_injuria_2:26,honra_sujeitos:27,honra_aumento:28,honra_excludentes:29,honra_acao_penal:30,cp_art1_legalidade:31,cp_art2_tempo:32}
D.d7h=new A.a4(D.anb,["mapas/personagem-crimes-vida-vida_fundamental.jpg","mapas/personagem-crimes-vida-homicidio.jpg","mapas/personagem-crimes-vida-privilegiado.jpg","mapas/personagem-crimes-vida-qualificadoras.jpg","mapas/personagem-crimes-vida-culposo.jpg","mapas/personagem-crimes-vida-inducao.jpg","mapas/personagem-crimes-vida-infanticidio.jpg","mapas/personagem-crimes-vida-aborto.jpg","mapas/personagem-concurso-crimes-pluralidade.jpg","mapas/personagem-concurso-crimes-duas_condutas.jpg","mapas/personagem-concurso-crimes-uma_conduta.jpg","mapas/personagem-concurso-crimes-continuacao.jpg","mapas/personagem-crimes-fe-publica-moeda_falsa.jpg","mapas/personagem-crimes-fe-publica-doc_publico.jpg","mapas/personagem-crimes-fe-publica-doc_particular.jpg","mapas/personagem-crimes-fe-publica-ideologica.jpg","mapas/personagem-crimes-fe-publica-certidao.jpg","mapas/personagem-crimes-fe-publica-uso_identidade.jpg","mapas/personagem-crimes-fe-publica-veiculo.jpg","mapas/personagem-crimes-fe-publica-certame.jpg","mapas/personagem-crimes-honra-introducao.jpg","mapas/personagem-crimes-honra-calunia_tipo.jpg","mapas/personagem-crimes-honra-calunia_formas.jpg","mapas/personagem-crimes-honra-excecao_verdade.jpg","mapas/personagem-crimes-honra-difamacao.jpg","mapas/personagem-crimes-honra-injuria_1.jpg","mapas/personagem-crimes-honra-injuria_2.jpg","mapas/personagem-crimes-honra-sujeitos.jpg","mapas/personagem-crimes-honra-aumento.jpg","mapas/personagem-crimes-honra-excludentes.jpg","mapas/personagem-crimes-honra-acao_penal.jpg","mapas/personagem-codigo-penal-art1-legalidade.jpg","mapas/personagem-codigo-penal-art2-tempo.jpg"],x.l)
D.amH=new A.a4(D.anb,["5\xba","121","1\xba","2\xba","3\xba","122","123","124","69-71","69","70","71","289","297","298","299","301","304","311","311-A","5\xba,X","138","138","138","139","140","140","142","141","142","144","1\xba","2\xba"],x.l)
D.dgf={"regra do caput":0,"regra central":1,"a regra em duas frases":2,"lista do artigo":3,"paragrafos incisos e desdobramentos":4,"paragrafos e desdobramentos":5,"lista e desdobramentos":6,"como ler este artigo":7,"nao confunda":8,"pegadinhas da banca":9,"pegadinha da banca":10,"destaques para memorizar":11,"rota de decisao":12,"ligacoes e organizacao":13,"ligacao com outro artigo":14,"revisao ativa":15,"palavras chave do mapa":16,atencao:17,localizacao:18,"pena prevista":19,"ajustes excecoes e efeitos":20,"exemplo pratico":21,"dispositivo revogado":22,"dispositivo vetado":23,"o que e":24,"consequencias juridicas":25,"tipo penal":26,consumacao:27,tentativa:28}
D.d7R=new A.a4(D.dgf,["IDEIA CENTRAL","IDEIA CENTRAL","IDEIA CENTRAL","ELEMENTOS","DETALHES","DETALHES","DETALHES","ROTA DE LEITURA","ERRO COMUM","ARMADILHA","ARMADILHA","MEMORIZE","SIM OU N\xc3O","CONEX\xd5ES","OUTRO ARTIGO","TESTE-SE","TERMOS","CUIDADO","CONTEXTO","SAN\xc7\xc3O","CONSEQU\xcaNCIAS","NA PR\xc1TICA","FORA DE VIGOR","N\xc3O ENTROU","CONCEITO","EFEITOS","CONDUTA","RESULTADO","N\xc3O CONSUMOU"],x.l)
D.dj2=new A.x(0,0.04)
D.bAg=new A.a7(Bm.yG,6,D.d4,null,null,null)
D.dkE=new A.B(Ae.iR,D.bAg,null)
D.b5N=new A.P(0,70,0,70)
D.aSt=new A.i4(null,null,null,null,null,B.bU,null,null,null,null)
D.YJ=new A.cZ(B.v,null,null,D.aSt,null)
D.dl3=new A.B(D.b5N,D.YJ,null)
D.bza=new A.a7(Bt.pg,24,D.de,null,null,null)
D.Sf=new A.B(AZ.N2,D.bza,null)
D.b5p=new A.P(0,0,2,0)
D.bu8=new A.a7(B.dV,20,F.e3,null,null,null)
D.dm0=new A.B(D.b5p,D.bu8,null)
D.e2v=new A.t(!0,Z.bF,null,null,null,null,8.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ayr=new A.H("PRONTO",null,D.e2v,null,null,null,null,null,null,null,null)
D.dmn=new A.B(Bd.a1U,D.ayr,null)
D.bw6=new A.a7(Q.im,27,B.bU,null,null,null)
D.dmt=new A.B(Ae.iR,D.bw6,null)
D.cpb=w([B.qF,B.ul,B.K],x.W)
D.c4u=new A.aY(B.a2,B.aE,B.O,D.cpb,B.dY,null)
D.aLv=new A.r(null,null,null,null,null,D.c4u,B.l)
D.b2x=new A.c9(D.aLv,B.aw,null,null)
D.dyh=new A.dA(0,0,0,0,null,null,D.b2x,null)
D.fuH=new C.aqy(null)
D.fhS=new A.z("mapas-termos-juridicos-subindo",x.O)
D.dyo=new A.dA(0,0,0,0,null,null,D.fuH,D.fhS)
D.aN0=new A.pL(!1,!1,B.bU,!1,90,!0,!0,null)
D.dMB=new A.da(D.aN0,null)
D.dyR=new A.dA(0,0,0,0,null,null,D.dMB,null)
D.byJ=new A.a7(H.a3l,11,D.de,null,null,null)
D.ebz=new A.t(!0,D.de,null,null,null,null,10.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emt=new A.H("Aten\xe7\xe3o!",null,D.ebz,null,null,null,null,null,null,null,null)
D.csc=w([D.byJ,Bo.Ig,D.emt],x.p)
D.dOM=new A.dl(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.csc,null)
D.dfZ={"Mapa Mental":0,"Infogr\xe1fico":1,Fluxograma:2,Diagrama:3}
D.dR1=new A.c0(D.dfZ,4,x.M)
D.dhz={OAB:0,CF:1,CP:2,CC:3,CPC:4,CPP:5,CLT:6,CDC:7,CTN:8}
D.dRD=new A.c0(D.dhz,9,x.M)
D.dfa={de:0,da:1,do:2,das:3,dos:4,e:5,a:6,o:7,em:8}
D.dSa=new A.c0(D.dfa,9,x.M)
D.TB=new A.al(0,52)
D.dUp=new A.al(76,48)
D.dm3=new A.B(AR.qZ,D.YJ,null)
D.dVX=new G.dh(D.dm3,null)
D.dW0=new G.dh(AQ.Ai,null)
D.eiS=new A.H("N\xe3o foi poss\xedvel narrar o mapa agora.",null,null,null,null,null,null,null,null,null,null)
D.dW9=new A.eu(D.eiS,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.eml=new A.H("Mapa copiado.",null,null,null,null,null,null,null,null,null,null)
D.dWe=new A.eu(D.eml,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.e0w=new A.t(!0,null,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1X=new A.t(!0,B.f,null,null,null,null,13.5,B.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2D=new A.t(!0,B.f0,null,null,null,null,12.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2Y=new A.t(!0,D.d4,null,null,null,null,22,B.al,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.LK=new A.E(1,0.10196078431372549,0.10196078431372549,0.10196078431372549,B.p)
D.awL=new A.t(!0,D.LK,null,null,null,null,13,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3l=new A.t(!0,B.f,null,null,null,null,13.5,B.T,null,0.1,null,null,null,null,null,null,null,null,null,null,null,null,A2.PV,null,null,null)
D.e3O=new A.t(!0,B.y,null,null,null,null,15,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4D=new A.t(!0,D.de,null,null,null,null,13.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5f=new A.t(!0,D.de,null,null,null,null,16,B.al,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6c=new A.t(!0,B.y,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6O=new A.t(!0,D.de,null,null,null,null,19,B.al,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6T=new A.t(!0,B.f,null,null,null,null,17,B.al,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e79=new A.t(!0,D.de,null,null,null,null,14,B.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axi=new A.t(!0,D.d4,null,null,null,null,10,B.T,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7s=new A.t(!0,D.d4,null,null,null,null,13,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axs=new A.t(!0,D.de,null,null,null,null,12,B.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8t=new A.t(!0,B.f,null,null,null,null,13.5,B.q,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8C=new A.t(!0,D.LK,null,null,null,null,13.5,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axB=new A.t(!0,B.jk,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8S=new A.t(!0,B.f,null,null,null,null,15,B.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9f=new A.t(!0,null,null,null,null,null,13.5,B.q,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9q=new A.t(!0,B.y,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9r=new A.t(!0,A_.nd,null,null,null,null,10,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9Q=new A.t(!0,F.e3,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaI=new A.t(!0,B.jk,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eb4=new A.t(!0,B.f,null,null,null,null,12.5,B.q,null,null,null,null,1.18,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebU=new A.t(!0,D.de,null,null,null,null,12.5,B.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ec3=new A.t(!0,B.y,null,null,null,null,12.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecw=new A.t(!0,D.d4,null,null,null,null,26,B.ef,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ayb=new A.t(!0,D.de,null,null,null,null,11.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecN=new A.t(!0,D.de,null,null,null,null,11.5,B.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecR=new A.t(!0,A_.nd,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecU=new A.t(!0,D.LK,null,null,null,null,12.5,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ed0=new A.t(!0,B.y,null,null,null,null,14.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edq=new A.t(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,B.zr,null,null,null)
D.edB=new A.t(!0,D.de,null,null,null,null,13,null,B.bG,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edM=new A.t(!0,D.d4,null,null,null,null,26,B.ef,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXb=new A.E(0.9019607843137255,0.9137254901960784,0.8352941176470589,1,B.p)
D.edY=new A.t(!0,D.aXb,null,null,null,null,9,B.T,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehn=new A.H("Nossa metodologia utiliza quatro tipos de esbo\xe7os visuais distintos. Cada um tem um prop\xf3sito espec\xedfico para acelerar a fixa\xe7\xe3o. Saiba quando usar cada um:",null,N.UV,null,null,null,null,null,null,null,null)
D.elD=new A.H("Mapas, em segundos",null,A5.UY,B.I,null,null,B.x,null,2,null,null)
D.em0=new A.H("A gera\xe7\xe3o de um novo mapa \xe9 Premium. Mapas j\xe1 prontos continuam abertos para leitura.",null,AE.Ji,B.I,null,null,null,null,null,null,null)
D.en9=new A.H("Sim",null,B.kl,null,null,null,null,null,null,null,null)
D.e6K=new A.t(!0,B.a4,null,null,null,null,12,B.T,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eno=new A.H("Outros formatos",null,D.e6K,null,null,null,null,null,null,null,null)
D.e7Z=new A.t(!0,B.a4,null,null,null,null,10,B.T,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eoE=new A.H("QUANDO USAR",null,D.e7Z,null,null,null,null,null,null,null,null)
D.epk=new A.H("Voltar uma decis\xe3o",null,null,null,null,null,null,null,null,null,null)
D.e66=new A.t(!0,Z.bF,null,null,null,null,9,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eq7=new A.H("PRONTO",null,D.e66,null,null,null,null,null,null,null,null)
D.eqN=new A.H("Recome\xe7ar o fluxograma",null,null,null,null,null,null,null,null,null,null)
D.ebi=new A.t(!0,B.f,null,null,null,null,20,B.al,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.es3=new A.H("Guia de Esbo\xe7os Visuais",null,D.ebi,null,null,null,null,null,null,null,null)
D.etA=new A.H("Toque em Gerar para criar mapa mental, infogr\xe1fico, fluxograma ou diagrama deste entendimento consolidado.",null,D.axB,null,null,null,null,null,null,null,null)
D.euz=new A.H("Mapas Mentais Premium",null,Y.cK,null,null,null,null,null,null,null,null)
D.evc=new A.H("N\xe3o",null,B.bj,null,null,null,null,null,null,null,null)
D.fbG=new A.z("mapas-atalhos-fora-capa",x.O)
D.fbI=new A.z("mapas-artigos-mostrar-mais",x.O)
D.aA1=new A.z("player-narracao-alternar",x.O)
D.fd2=new A.z("moldura-foto-mapa",x.O)
D.fdk=new A.z("mapas-concluir",x.O)
D.fe0=new A.z("selo-personagem-mapa",x.O)
D.fe5=new A.z("copiar-mapa-topo",x.O)
D.fel=new A.z("mapas-busca-fundo-brilho-inicio",x.O)
D.fem=new A.z("mapas-capa",x.O)
D.feM=new A.z("mapas-capa-quantidade",x.O)
D.aA7=new A.z("personagem-mapa-sem-imagem",x.O)
D.ffa=new A.z("mapas-lei-progresso-rotulo",x.O)
D.ffX=new A.z("resumo-mapa-uma-linha",x.O)
D.fgV=new A.z("mapas-busca-padrao-preta-inicio",x.O)
D.fh1=new A.z("imagem-personagem-mapa",x.O)
D.fhT=new A.z("mapas-explorar-cabecalho-icone",x.O)
D.fi2=new A.z("fechar-detalhe-ramo",x.O)
D.fjA=new A.z("player-narracao-mapa",x.O)
D.fka=new A.z("mapas-explorar-fechar",x.O)
D.fkN=new A.z("folha-mapa-pdf-v2",x.O)
D.fkQ=new A.z("menu-flutuante-mapa",x.O)
D.flc=new A.z("mapas-lei-progresso-barra",x.O)})();(function staticFields(){$.e9J=A.K(x.N,x.Q)
$.aub=A.K(x.N,A.G("a9<N<pI>>"))
$.eq0=A.K(x.N,A.G("aL"))
$.a4N=null
$.eq2=null
$.b55=A.K(x.N,A.G("a9<iN?>"))
$.eq1=A.K(x.N,A.G("aL"))})()};
(a=>{a["ruEeskcdjxFsYPFpIZtb4LwmddA="]=a.current})($__dart_deferred_initializers__);