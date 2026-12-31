((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Ap,Aq,Ar,As,At,Au,Q,A3,Av,A4,Aw,Ax,Ay,Az,AA,AB,AC,AD,AE,AF,L,AG,AH,AI,AJ,A5,R,AK,AL,AM,A6,AN,A7,AO,A8,AP,AQ,AR,AS,AT,AU,A9,W,X,AV,Aa,S,AW,AX,AY,AZ,Ab,B_,T,B0,Y,B1,B2,U,N,B3,B4,Ac,B5,G,B6,B7,Ad,O,B8,B9,Z,Ae,Ba,Bb,C={
Vj(d){var w=d==null?null:B.b.p(J.a0(d))
return w==null?"":w},
b63(d,e){var w,v=J.t(d,e)
if(!x.j.b(v))return I.bd
w=J.fs(v,x.f)
w=A.eN(w,new C.dSR(),w.$ti.i("N.E"),x.P)
w=A.I(w,A.M(w).i("N.E"))
return w},
edy(d){var w
if(!x.j.b(d))return B.t
w=J.bI(d,C.f9J(),x.N).bI(0,new C.dUO())
w=A.I(w,w.$ti.i("N.E"))
return w},
ev9(d){var w,v,u,t,s=A.ar(x.N),r=A.a([],x.s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,A.L)(d),++v){u=B.b.p(d[v])
if(u.length===0)continue
t=A.V("[^a-z0-9]+",!0,!1,!1,!1)
if(!s.E(0,B.b.p(A.a4(u.toLowerCase(),t," "))))continue
r.push(u)}return r},
auV(d,e,f){var w=x.N,v=x.z
return A.a7(["titulo",d,"palavra_chave",C.VA(A.a7(["titulo",d],w,v)),"resumo",f,"itens",C.ev9(e),"nota",f,"aprofundamento",!0,"narrar",!1],w,v)},
ecC(d){var w=C.Vj(J.t(d,"titulo")),v=A.V("[^a-z0-9]+",!0,!1,!1,!1),u=B.b.p(A.a4(w.toLowerCase(),v," "))
return B.b.k(u,"nao confunda")||B.b.k(u,"pegadinha")},
f3X(c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5="titulo",c6="Liga\xe7\xf5es e organiza\xe7\xe3o",c7="Veja como as partes se conectam antes de decorar cada ramo isolado.",c8=C.b63(c9,"ramos")
if(c8.length===0)return c9
if(B.c.aO(c8,new C.dWi()))return c9
w=A.a5(c8)
v=new A.ab(c8,new C.dWj(),w.i("ab<1,c>")).bI(0,new C.dWk())
u=A.I(v,v.$ti.i("N.E"))
v=w.i("eU<1,c>")
t=v.i("X<N.E>")
s=A.I(new A.X(new A.eU(new A.X(c8,new C.dWl(),w.i("X<1>")),new C.dWm(),v),new C.dWn(),t),t.i("N.E"))
r=B.b.p(B.c.gM(C.Vj(c9.h(0,"central")).split("\n")))
q=r.length!==0?r:C.Vj(c9.h(0,c5))
w=x.t
p=A.a([],w)
v=J.Q(d0)
o=v.h(d0,"infografico")
if(o!=null){t=x.s
n=A.a([],t)
for(m=C.b63(o,"cards"),l=m.length,k=0;k<m.length;m.length===l||(0,A.L)(m),++k){j=m[k]
i=J.Q(j)
h=i.h(j,"destaque")
g=h==null?c4:B.b.p(J.a0(h))
if(g==null)g=""
h=i.h(j,c5)
f=h==null?c4:B.b.p(J.a0(h))
if(f==null)f=""
i=i.h(j,"texto")
e=i==null?c4:B.b.p(J.a0(i))
if(e==null)e=""
i=f.length===0
if(i&&e.length===0)continue
h=A.V("^0(\\s|$)",!0,!1,!1,!1)
if(h.b.test(g))continue
h=A.a([],t)
if(g.length!==0)h.push(g)
if(!i)h.push(f)
if(e.length!==0)h.push(e)
n.push(B.c.a5(h," \u2014 "))}if(n.length!==0)p.push(C.auV("Destaques para memorizar",n,"Guarde estes destaques: s\xe3o os n\xfameros, prazos e palavras que a banca costuma cobrar."))}d=v.h(d0,"fluxograma")
if(d!=null){t=x.s
a0=A.a([],t)
m=J.Q(d)
a1=C.Vj(m.h(d,"entrada"))
if(a1.length!==0)a0.push("Ponto de partida: "+a1)
for(l=C.b63(d,"decisoes"),i=l.length,k=0;k<l.length;l.length===i||(0,A.L)(l),++k){a2=l[k]
h=J.Q(a2)
a3=h.h(a2,"pergunta")
a4=a3==null?c4:B.b.p(J.a0(a3))
if(a4==null)a4=""
a3=h.h(a2,"seSim")
a5=a3==null?c4:B.b.p(J.a0(a3))
if(a5==null)a5=""
a3=h.h(a2,"seNao")
a6=a3==null?c4:B.b.p(J.a0(a3))
if(a6==null)a6=""
h=h.h(a2,"base")
a7=h==null?c4:B.b.p(J.a0(h))
if(a7==null)a7=""
if(a4.length===0)continue
h=A.a([a4],t)
if(a5.length!==0)h.push("Sim: "+a5)
if(a6.length!==0)h.push("N\xe3o: "+a6)
if(a7.length!==0)h.push("Base: "+a7)
a0.push(B.c.a5(h," "))}a8=C.Vj(m.h(d,"resultado"))
if(a8.length!==0)a0.push("Resultado da rota: "+a8)
if(a0.length>1)p.push(C.auV("Rota de decis\xe3o",a0,"Siga as perguntas na ordem: cada resposta muda o caminho e mostra onde o tema se decide."))}a9=v.h(d0,"diagrama")
if(a9!=null){v=x.s
b0=A.a([],v)
for(t=C.b63(a9,"grupos"),m=t.length,k=0;k<t.length;t.length===m||(0,A.L)(t),++k){b1=t[k]
l=J.Q(b1)
i=l.h(b1,c5)
f=i==null?c4:B.b.p(J.a0(i))
if(f==null)f=""
b2=C.edy(l.h(b1,"itens"))
l=l.h(b1,"nota")
b3=l==null?c4:B.b.p(J.a0(l))
if(b3==null)b3=""
l=f.length===0
if(l&&b2.length===0)continue
i=A.a([],v)
if(!l)i.push(f+":")
if(b2.length!==0)i.push(B.c.a5(b2,"; "))
if(b3.length!==0)i.push(b3)
b0.push(B.c.a5(i," "))}if(b0.length!==0)p.push(C.auV(c6,b0,c7))}if(p.length===0){v=x.s
t=A.a([],v)
if(q.length!==0&&s.length!==0)t.push("Ideia central: "+q+" se abre em "+B.c.a5(s,", ")+".")
for(b4=0;b5=b4+1,b5<s.length;b4=b5)t.push(s[b4]+" prepara "+s[b5]+".")
if(t.length!==0)p.push(C.auV(c6,t,c7))
b6=A.a([],v)
for(t=c8.length,k=0;k<c8.length;c8.length===t||(0,A.L)(c8),++k){b7=c8[k]
m=J.Q(b7)
l=m.h(b7,c5)
f=l==null?c4:B.b.p(J.a0(l))
if(f==null)f=""
if(f.length!==0){l=m.h(b7,c5)
l=l==null?c4:B.b.p(J.a0(l))
if(l==null)l=""
i=A.V("[^a-z0-9]+",!0,!1,!1,!1)
b8=B.b.p(A.a4(l.toLowerCase(),i," "))
if(!A.df(b8,"nao confunda",0))l=A.df(b8,"pegadinha",0)
else l=!0
l=!l}else l=!1
if(l)b6.push(f)
for(m=C.edy(m.h(b7,"itens")),l=m.length,b9=0;b9<m.length;m.length===l||(0,A.L)(m),++b9){c0=m[b9]
c1=B.b.cc(c0,":")
if(c1>2&&c1<=34)b6.push(B.b.p(B.b.Z(c0,0,c1)))}}t=C.ev9(b6)
c2=A.bQ(t,0,A.cu(8,"count",x.S),A.a5(t).c).by(0)
if(c2.length!==0){v=A.a([],v)
for(t=c2.length,k=0;k<c2.length;c2.length===t||(0,A.L)(c2),++k)v.push("Termo: "+c2[k])
p.push(C.auV("Palavras-chave do mapa",v,"Se voc\xea reconhece estas palavras, reconhece o tema inteiro na quest\xe3o."))}}v=A.a([],x.s)
if(q.length!==0)v.push("Explique em voz alta, sem olhar: o que \xe9 "+q+" e por que ele importa?")
if(s.length!==0)v.push("Recite a rota do mapa na ordem: "+B.c.a5(s," \u2192 ")+".")
for(t=B.c.gT(c8),m=new A.jx(t,new C.dWo());m.t();){l=J.t(t.gC(0),c5)
l=l==null?c4:B.b.p(J.a0(l))
v.push("Teste-se em "+(l==null?"":l)+": quais s\xe3o os elementos deste ramo?")}if(B.c.aO(u,new C.dWp()))v.push("Separe as confus\xf5es: volte ao ramo N\xe3o confunda e diga a diferen\xe7a com as suas palavras.")
if(B.c.aO(u,new C.dWq()))v.push("Olho vivo: releia Pegadinhas da banca e marque a palavra que derruba cada alternativa.")
v.push("Feche o mapa e liste todos os ramos de mem\xf3ria. O ramo que faltar \xe9 o que voc\xea revisa primeiro.")
c3=B.c.kd(c8,C.f9I())
t=A.a([],w)
for(b4=0;b4<c8.length;++b4){m=A.a([],w)
if(b4===c3)B.c.v(m,p)
m.push(c8[b4])
B.c.v(t,m)}if(c3<0)B.c.v(t,p)
t.push(C.auV("Revis\xe3o ativa",v,"Se travar em algum item, volte ao ramo correspondente e tente de novo sem olhar a resposta."))
w=A.c9(c9,x.N,x.z)
w.n(0,"ramos",t)
w.n(0,"aprofundado",!0)
return w},
feG(d){var w,v,u,t,s,r
for(w=C.b63(d,"ramos"),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.L)(w),++t){s=w[t]
r=J.Q(s)
u+=1+C.edy(r.h(s,"itens")).length
r=r.h(s,"nota")
r=r==null?null:B.b.p(J.a0(r))
if((r==null?"":r).length!==0)++u}return u},
dSR:function dSR(){},
dUO:function dUO(){},
dWi:function dWi(){},
dWj:function dWj(){},
dWk:function dWk(){},
dWl:function dWl(){},
dWm:function dWm(){},
dWn:function dWn(){},
dWo:function dWo(){},
dWp:function dWp(){},
dWq:function dWq(){},
edN(d,e){var w,v=B.b.cc(d,"#tema-")
if(v<0)return null
w=B.b.p(B.b.az(d,v+6))
if(w.length===0)return null
return A.nn("mapas/narracao/"+w+"-b"+B.b.aV(B.m.q(e+1),2,"0")+".mp3")},
f3a(d){var w=d==null?null:B.b.p(J.a0(d))
return w==null?"":w},
etH(d){var w=A.V("\\s+",!0,!1,!1,!1),v=B.b.p(A.a4(d,w," "))
if(v.length===0)return""
v=A.a4(v,"\xa7","par\xe1grafo ")
v=A.a4(v,"\u203a",", ")
w=A.V("[.!?]$",!0,!1,!1,!1)
return!w.b.test(v)?v+".":v},
f2A(d){var w=new A.k4(d)
return w.c4(w,0,new C.dUo())},
eYl(d,e,f){var w=e.length===0||e===d?"":" No centro do mapa est\xe1 "+e+"."
if(B.b.k(d.toLowerCase(),"infantic\xeddio"))return"Vamos l\xe1. Vou explicar para voc\xea o Infantic\xeddio em mapa mental. Me siga nos blocos, que eu vou destacando cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo, sem pressa e ligando uma ideia na outra."
return["Vamos l\xe1. Vou explicar para voc\xea "+d+" em mapa mental. Me siga nos blocos, que eu destaco cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo.","Olha s\xf3: "+d+" fica bem mais simples quando a gente segue a rota do mapa. Eu vou descendo com voc\xea, bloco a bloco, e o bloco aceso mostra onde estamos."+w,"Bora destrinchar "+d+"? Nada de decorar solto: vou conectar os t\xf3picos na ordem do mapa e parar nos pontos que merecem aten\xe7\xe3o."+w+" Me acompanha na descida.","Se "+d+" parecia confuso, respira. Neste mapa mental eu organizo a ideia em partes pequenas e explico uma de cada vez."+w+" Fica de olho no bloco em destaque.","Agora \xe9 a vez de "+d+". Vou te guiar pelo mapa como quem segue uma trilha: cada bloco prepara o pr\xf3ximo."+w+" Vamos come\xe7ar pelo caminho mais simples.","Vem c\xe1, vamos montar "+d+" como um quebra-cabe\xe7a. Primeiro a pe\xe7a central, depois cada bloco encaixando no seu lugar."+w+" Eu falo e voc\xea acompanha o destaque na tela.","Direto ao ponto, mas sem correr: vou explicar "+d+" em mapa mental, com exemplos de liga\xe7\xe3o entre os t\xf3picos e pausas para voc\xea pensar."+w+" Me siga nos blocos.","Pronto para enxergar "+d+" de um jeito mais leve? A gente desce pelo mapa, entende um bloco, respira e s\xf3 ent\xe3o passa para o seguinte."+w][B.m.a3(Math.abs(f),8)]},
f38(d,e,f){var w=d.toLowerCase()
if(B.b.k(w,"n\xe3o confunda")||B.b.k(w,"nao confunda"))return["Agora vem a parte de separar as coisas: "+d+". \xc9 aqui que muita gente mistura os conceitos.","Segura um pouco a descida, porque "+d+" evita uma confus\xe3o cl\xe1ssica.","Antes de fechar, vamos limpar o terreno em "+d+". Presta aten\xe7\xe3o no contraste."][B.m.a3(Math.abs(f+e),3)]
if(B.b.k(w,"pegadinha"))return["E agora, olho vivo: "+d+". Vou falar devagar para voc\xea perceber onde a banca tenta te pegar.","Chegamos ao bloco de alerta, "+d+". Aqui, cada palavra faz diferen\xe7a.","Para terminar com seguran\xe7a, "+d+". Repara nos detalhes que costumam derrubar quem l\xea r\xe1pido demais."][B.m.a3(Math.abs(f+e),3)]
if(B.b.k(w,"o que \xe9")||B.b.k(w,"conceito"))return["Vamos come\xe7ar pela base, em "+d+". Se esta parte ficar clara, o resto encaixa.","Primeiro, a ideia central de "+d+". Sem pressa, porque ela sustenta os pr\xf3ximos blocos.","O ponto de partida \xe9 "+d+". Entendeu aqui, voc\xea j\xe1 anda metade do caminho."][B.m.a3(Math.abs(f+e),3)]
if(B.b.k(w,"consequ"))return["Agora que a ideia est\xe1 de p\xe9, olha o que ela provoca em "+d+".","Descendo mais um pouco, chegamos ao efeito pr\xe1tico em "+d+".","E o que acontece depois? \xc9 isso que "+d+" mostra."][B.m.a3(Math.abs(f+e),3)]
if(e===0)return["Come\xe7ando a descida por "+d+". Olha para o bloco aceso e vem comigo.","Primeira parada: "+d+". Vou explicar com calma e j\xe1 deixar a ponte para o pr\xf3ximo bloco.","Vamos abrir o mapa por "+d+", que \xe9 a porta de entrada do tema."][B.m.a3(Math.abs(f),3)]
return["Descendo mais um pouco, chegamos a "+d+".","Agora repara neste bloco: "+d+". Ele conversa direto com o que acabamos de ver.","Seguindo a trilha, a pr\xf3xima parada \xe9 "+d+".","Olha que interessante: "+d+" amarra a ideia anterior e prepara a seguinte.","Sem perder o fio, vamos para "+d+".","Aqui o mapa muda de \xe2ngulo e mostra "+d+".","Pr\xf3ximo bloco aceso: "+d+". Fica comigo nesta parte.","E a hist\xf3ria continua em "+d+"."][B.m.a3(Math.abs(f+e*3),8)]},
f0Q(d,e,f){var w,v,u=C.etH(d)
if(u.length===0||e===0)return u
w=["Al\xe9m disso,","Repara tamb\xe9m:","E tem um detalhe importante:","Junto com isso,","Outro ponto que entra aqui:","Na mesma linha,","E n\xe3o para por a\xed:","Somando a essa ideia,"][B.m.a3(Math.abs(f+e*5),8)]
v=B.b.cU(w,":")?u:u[0].toLowerCase()+B.b.az(u,1)
return w+" "+v},
f1T(d,e,f){if(d==null||d.length===0)return["Com isso, a gente fecha a descida e j\xe1 pode amarrar o mapa inteiro.","\xdaltima pe\xe7a encaixada. Agora vamos olhar o desenho completo.","Pronto, percorremos a trilha. Falta s\xf3 fechar a ideia."][B.m.a3(Math.abs(f+e),3)]
return["Agora que isso ficou claro, a gente desce para "+d+".","Segura essa ideia, porque ela abre a porta de "+d+".","Com essa base, o pr\xf3ximo bloco, "+d+", vai fazer muito mais sentido.","E \xe9 justamente daqui que nasce a pr\xf3xima parada: "+d+".","Vamos seguir a seta do mapa at\xe9 "+d+"."][B.m.a3(Math.abs(f+e*13),5)]},
f_o(d,e,f){var w=new A.X(e,new C.dRb(),A.a5(e).i("X<1>")).a5(0,", ")
return["E assim a gente fecha "+d+". Olha a rota que percorremos: "+w+". Se algum bloco ainda estiver nebuloso, volta nele e ouve de novo, sem pressa.","Pronto, "+d+" j\xe1 n\xe3o \xe9 um monte de t\xf3picos soltos. Passamos por "+w+", ligando uma ideia na outra. Respira, revisa o bloco que pesou mais e segue confiante.","Para amarrar "+d+", volta mentalmente pela trilha: "+w+". Percebe como cada bloco preparou o seguinte? \xc9 essa liga\xe7\xe3o que faz o mapa funcionar na mem\xf3ria.","Fechamos "+d+" com o mapa inteiro na cabe\xe7a: "+w+". Se quiser, ouve de novo s\xf3 o bloco em que voc\xea travou e depois desce at\xe9 o fim."][B.m.a3(Math.abs(f),4)]},
fa2(a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1="titulo",a2=B.b.p(B.b.cF(a9,A.V("^\\d+\\.\\s*",!0,!1,!1,!1),"")),a3=x.s,a4=new A.ab(A.a(a6.split("\n"),a3),new C.e2t(),x.e).bI(0,new C.e2u()),a5=A.I(a4,a4.$ti.i("N.E"))
if(a5.length===0)w=""
else w=B.c.gM(a5)===a2&&a5.length>1?A.bQ(a5,1,a0,A.a5(a5).c).a5(0,", "):B.c.gM(a5)
v=C.f2A(a2)
C.eYl(a2,w,v)
u=A.a([new C.Ij(-1,"Abertura",C.edN(a7,-1))],x.gF)
a4=A.a([],x.X)
for(t=0;t<a8.length;++t)if(!J.E(J.t(a8[t],"narrar"),!1)&&!J.E(J.t(a8[t],"aprofundamento"),!0))a4.push(t)
for(s=x.cc,r=x.j,q=x.N,p=0;p<a4.length;p=h){t=a4[p]
o=a8[t]
n=J.Q(o)
m=n.h(o,a1)
l=m==null?a0:B.b.p(J.a0(m))
if(l==null)l=""
k=n.h(o,"itens")
if(r.b(k)){m=J.bI(k,C.f9K(),q).bI(0,new C.e2v())
j=A.I(m,m.$ti.i("N.E"))}else j=B.t
n=n.h(o,"nota")
i=n==null?a0:B.b.p(J.a0(n))
if(i==null)i=""
h=p+1
if(h<a4.length){n=J.t(a8[a4[h]],a1)
n=n==null?a0:B.b.p(J.a0(n))
g=n==null?"":n}else g=a0
f=A.a([C.f38(l,p,v)],a3)
for(n=v+p,e=0;e<j.length;++e)f.push(C.f0Q(j[e],e,n))
if(i.length!==0)f.push(["Guarda isso com carinho:","Aqui vai um alerta r\xe1pido:","N\xe3o deixa este detalhe escapar:","Ponto de aten\xe7\xe3o, sem drama:","Se for para lembrar de uma coisa neste bloco, lembra disto:","Olho vivo neste aviso:"][B.m.a3(Math.abs(v+p*7),6)]+" "+C.etH(i))
f.push(["Percebe como "+l+" se encaixa no desenho inteiro do mapa?","Pensa comigo por um instante: qual palavra de "+l+" voc\xea guardaria primeiro?","Respira e fixa a liga\xe7\xe3o: "+l+" n\xe3o est\xe1 solto, ele conversa com os outros blocos.","Se algu\xe9m te perguntasse sobre "+l+" agora, voc\xea j\xe1 teria por onde come\xe7ar, n\xe3o \xe9?","Repara na l\xf3gica: entender "+l+" deixa o pr\xf3ximo passo bem mais leve.","Antes de descer, deixa esta ideia assentar por um segundo.","Viu como o mapa transforma um tema grande em partes que cabem na cabe\xe7a?","Guarda o sentido de "+l+", porque a gente ainda vai usar essa pe\xe7a."][B.m.a3(Math.abs(v+p*11),8)])
f.push(C.f1T(g,p,v))
new A.X(f,new C.e2w(),s).a5(0," ")
u.push(new C.Ij(t,l,C.edN(a7,p)))}s=a8.length
a3=A.a([],a3)
for(r=a4.length,d=0;d<a4.length;a4.length===r||(0,A.L)(a4),++d){q=J.t(a8[a4[d]],a1)
q=q==null?a0:B.b.p(J.a0(q))
a3.push(q==null?"":q)}C.f_o(a2,a3,v)
u.push(new C.Ij(s,"Fechamento",C.edN(a7,a4.length)))
return u},
Ij:function Ij(d,e,f){this.a=d
this.b=e
this.d=f},
dUo:function dUo(){},
dRb:function dRb(){},
e2t:function e2t(){},
e2u:function e2u(){},
e2v:function e2v(){},
e2w:function e2w(){},
aEu:function aEu(d){this.a=d
this.b=0},
axs:function axs(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
evt(d){var w=d==null?null:B.b.p(J.a0(d))
return w==null?"":w},
ewg(d){var w=new A.ab(A.a(d.toLowerCase().split(""),x.s),new C.dZh(),x.e).hz(0),v=A.V("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.p(A.a4(w,v," "))},
f1z(d,e){var w=new C.dTV(),v=x.s,u=new A.ab(A.a(e.split(" "),v),w,x.e).dn(0)
return B.c.cH(A.a(d.split(" "),v),new C.dTU(u,w))},
VA(d){var w=J.Q(d),v=C.evt(w.h(d,"titulo")),u=A.V(", parte \\d+$",!0,!1,!1,!1),t=C.ewg(B.b.p(A.a4(v,u,""))),s=D.d88.h(0,t),r=C.evt(w.h(d,"palavra_chave")),q=C.ewg(r)
w=!1
if(r.length!==0)if(q.length!==0)if(q!==t)w=s==null||!C.f1z(q,t)
if(w)return r
if(s!=null)return s
return""},
dZh:function dZh(){},
dTV:function dTV(){},
dTU:function dTU(d,e){this.a=d
this.b=e},
f4Z(d){var w,v,u,t=D.d7z.h(0,d)
if(t!=null)return t
w=A.V("^([a-z][a-z0-9]*)_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).bq(d)
if(w==null)return null
v=w.b
u=v[1]
u.toString
v=v[2]
v.toString
return"mapas/"+u+"/personagem-"+u+"-art-"+A.a4(v,"_","-")+".jpg"},
e69(d){var w=C.f4Z(d)
return w==null?null:A.nn(w)},
fds(d,e){var w,v,u=B.b.p(e)
if(u.length!==0)return u
w=D.amQ.h(0,d)
if(w!=null)return w
v=A.V("^[a-z][a-z0-9]*_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).bq(d)
if(v==null)return""
u=v.b[1]
u.toString
return A.a4(u,"_","-").toUpperCase()},
f6J(d){var w,v,u,t,s,r,q,p=null,o=d.length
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
return new A.aXy(r,q)}if(u===218)return p
w+=2+s}return p},
ed4(d){var w,v=A.a4(d,"\u203a",">")
v=A.a4(v,"\xb7","-")
v=A.a4(v,"\u2014","-")
v=A.a4(v,"\u2013","-")
v=A.a4(v,"\u2192","->")
v=A.a4(v,"\u201c",'"')
v=A.a4(v,"\u201d",'"')
v=A.a4(v,"\u2018","'")
v=A.a4(v,"\u2019","'")
w=A.V("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a4(v,w,"")},
a5_(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.ed4(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.L)(w),++u){t=B.b.dw(B.b.p(w[u]),A.V("\\s+",!0,!1,!1,!1))
for(s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.L)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
f_b(d){var w=C.ed4(d)
w=A.a4(w,"\\","\\\\")
w=A.a4(w,"(","\\(")
return A.a4(w,")","\\)")},
f9t(a2,a3,a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.a([],x.dP),d=new C.e1M(e),a0=new C.e1T(),a1=new C.e1O(a2)
d.$5(a4.toUpperCase(),10,!0,0,92)
d.$5(a6,20,!0,6,46)
if(a5.length!==0)d.$5(a5,11,!1,4,84)
w=a0.$1(a2.h(0,"subtitulo"))
if(w.length!==0)d.$5(w,11,!1,8,84)
v=J.al(a0.$1(a2.h(0,"central")))!==0?a0.$1(a2.h(0,"central")):a0.$1(a2.h(0,"raiz"))
if(v.length!==0)d.$5(A.a4(v,"\n"," - "),14,!0,14,64)
u=new C.e1Q(a0,d,new C.e1R(a0))
for(t=a1.$1("ramos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.L)(t),++r)u.$1(t[r])
for(t=a1.$1("grupos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.L)(t),++r)u.$1(t[r])
t=a1.$1("cards")
s=A.a5(t).i("X<1>")
q=A.I(new A.X(t,new C.e1N(a0),s),s.i("N.E"))
for(p=0;p<q.length;p=n){o=a0.$1(J.t(q[p],"destaque"))
n=p+1
t=""+n
d.$5(o.length===0?t+". "+A.n(a0.$1(J.t(q[p],"titulo"))):t+". "+o+" - "+A.n(a0.$1(J.t(q[p],"titulo"))),13,!0,14,70)
d.$5(a0.$1(J.t(q[p],"texto")),11,!1,3,88)}m=a0.$1(a2.h(0,"entrada"))
if(m.length!==0){d.$5("Entrada",13,!0,14,70)
d.$5(m,11,!1,3,88)}l=a1.$1("decisoes")
for(t=J.Q(l),p=0;p<t.gD(l);){k=t.h(l,p);++p
s=J.Q(k)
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
f80(a5,a6,a7,a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(D.dT6.k(0,a7))return C.f_H(a5,a6,a7,a8,a9,b0)
w=C.f9t(a5,a6,a7,a9,b0)
v=A.a([],x.ef)
u=x.cA
t=A.a([],u)
for(s=w.length,r=744,q=0;q<w.length;w.length===s||(0,A.L)(w),++q){p=w[q].a
o=p[0]
n=p[1]
m=p[2]
l=p[3]
if(r-(n*1.45+l)<52&&t.length!==0){v.push(t)
t=A.a([],u)
r=744}r-=l+n
t.push(new A.d6([o,n,m,r]))
r-=n*0.45}if(t.length!==0||v.length===0)v.push(t)
k=A.a([],x.s)
u=x.X
s=A.a([],u)
for(j=0;j<v.length;++j)s.push(5+j*2)
k.push("<< /Type /Catalog /Pages 2 0 R >>")
k.push("<< /Type /Pages /Kids ["+new A.ab(s,new C.e0p(),x.cM).a5(0," ")+"] /Count "+v.length+" >>")
k.push(y.e)
k.push(y.j)
for(j=0;j<v.length;){k.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents "+(s[j]+1)+" 0 R >>")
i=new A.eC("")
i.a="0.08 0.08 0.10 rg 0 800 595 42 re f\n"
i.a="0.08 0.08 0.10 rg 0 800 595 42 re f\n0.66 0.33 0.97 rg 0 796 595 4 re f\n"
for(p=v[j],h=p.length,q=0;q<p.length;p.length===h||(0,A.L)(p),++q){g=p[q].a
o=g[0]
n=g[1]
m=g[2]
f=g[3]
if(o.length===0)continue
g=m?"F2":"F1"
e=B.k.aZ(f,1)
d=C.ed4(o)
d=A.a4(d,"\\","\\\\")
d=A.a4(d,"(","\\(")
g="BT /"+g+" "+n+" Tf 0.10 0.10 0.12 rg 48 "+e+" Td ("+A.a4(d,")","\\)")+") Tj ET\n"
i.a+=g}++j
p=i.a+="BT /F1 8 Tf 0.45 0.45 0.50 rg 48 34 Td (Pagina "+j+" de "+v.length+") Tj ET\n"
k.push("<< /Length "+B.fy.bL(p.charCodeAt(0)==0?p:p).length+" >>\nstream\n"+i.q(0)+"endstream")}a0=new A.D0($.xU())
a1=new C.e0q(a0)
a1.$1("%PDF-1.4\n")
a2=A.a([],u)
for(j=0;j<k.length;j=a3){a2.push(a0.gD(0))
a3=j+1
a1.$1(""+a3+" 0 obj\n"+k[j]+"\nendobj\n")}a4=a0.gD(0)
a1.$1("xref\n0 "+(k.length+1)+"\n")
a1.$1("0000000000 65535 f \n")
for(u=a2.length,q=0;q<a2.length;a2.length===u||(0,A.L)(a2),++q)a1.$1(B.b.aV(B.m.q(a2[q]),10,"0")+" 00000 n \n")
a1.$1("trailer\n<< /Size "+(k.length+1)+" /Root 1 0 R >>\nstartxref\n"+a4+"\n%%EOF\n")
return a0.qc()},
f_H(g3,g4,g5,g6,g7,g8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1="destaque",f2="decisoes",f3="0.02 0.16 0.37",f4="1 1 1",f5="0.00 0.36 1.00",f6="0.86 0.91 1.00",f7="0.91 0.93 0.96",f8="0.10 0.10 0.10",f9="0.47 0.47 0.47",g0={},g1=new C.dRR(),g2=new C.dRH(g3)
switch(g5){case"Infogr\xe1fico":w=A.a([],x.t)
for(v=J.af(g2.$1("cards")),u=new A.jx(v,new C.dRB(g1)),t=x.N,s=x.z,r=x.s;u.t();){q=v.gC(v)
p=J.Q(q)
o=g1.$1(p.h(q,"titulo"))
n=A.a([],r)
if(J.al(g1.$1(p.h(q,f1)))!==0)n.push("Destaque: "+A.n(g1.$1(p.h(q,f1))))
n.push(g1.$1(p.h(q,"texto")))
w.push(A.a7(["titulo",o,"itens",n],t,s))}break
case"Diagrama":w=g2.$1("grupos")
break
case"Fluxograma":w=x.s
v=x.N
u=x.z
t=A.a([A.a7(["titulo","Entrada","itens",A.a([g1.$1(g3.h(0,"entrada"))],w)],v,u)],x.t)
for(m=0;m<J.al(g2.$1(f2));m=l){l=m+1
t.push(A.a7(["titulo","Decisao "+l+": "+A.n(g1.$1(J.t(J.t(g2.$1(f2),m),"pergunta"))),"itens",A.a(["Se sim: "+A.n(g1.$1(J.t(J.t(g2.$1(f2),m),"seSim"))),"Se nao: "+A.n(g1.$1(J.t(J.t(g2.$1(f2),m),"seNao")))],w),"nota",g1.$1(J.t(J.t(g2.$1(f2),m),"base"))],v,u))}t.push(A.a7(["titulo","Resultado","itens",A.a([g1.$1(g3.h(0,"resultado"))],w)],v,u))
w=t
break
default:w=g2.$1("ramos")
break}if(J.al(g1.$1(g3.h(0,"central")))!==0)k=g1.$1(g3.h(0,"central"))
else k=J.al(g1.$1(g3.h(0,"raiz")))!==0?g1.$1(g3.h(0,"raiz")):g8
j=g1.$1(g3.h(0,"personagem"))
i=g1.$1(g3.h(0,"selo"))
v=g6==null
h=v?null:C.f6J(g6)
g=!v&&h!=null&&C.e69(j)!=null
f=new C.dRJ()
e=new C.dRP(f)
d=new C.dRM(f)
a0=new C.dRA(f)
a1=new A.eC("")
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
u=A.n(e.$6(B.c.gM(a2),64,487,24,!0,f4))+"\n"
t.a+=u
if(a2.length>1){u=g0.a
t=A.n(e.$6(A.bQ(a2,1,null,x.N).a5(0," - "),48,455,12,!0,f3))+"\n"
u.a+=t}u=g0.a
t=A.n(e.$6(g7.length===0?g8:g7,48,439,11,!0,f3))+"\n"
u.a+=t
a3=new C.dRy(g0,a0,f)
a4=new C.dRN(g0,d,e)
a5=new C.dRO(g0,f,a4)
a6=new C.dRG(g0,f)
a7=new C.dRz(a6,648,445)
a8=new C.dRL(g0,a0,f,a6)
a9=new C.dRK(g0,a0,a6)
b0=new C.dRw(g0,f,a0)
b1=new C.dRC(g0,f,a6)
b2=new C.dRu(g0,f,a6,a0)
if(g){u=h.b
t=h.a
b3=110/(u>t?u:t)
b4=u*b3
u=g0.a
t="q "+A.n(f.$1(b4))+" 0 0 "+A.n(f.$1(t*b3))+" "+A.n(f.$1(736-b4/2))+" "+A.n(f.$1(431))+" cm /Im1 Do Q\n"
u.a+=t
a4.$3(736,417,C.fds(j,i))}else switch(j){case"duas_condutas":a3.$3(688,485,1)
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
c1=new C.dRx(c0,f,d,e,g5,a2,g7,g8)
c2=new C.dRQ()
c3=new C.dRE(g1)
c4=new C.dRv(c3,g1)
c5=A.a([],x.hc)
c6=c2.$1(0)
for(u=w.length,c7=0,c8=0,b7=0;b7<w.length;w.length===u||(0,A.L)(w),++b7){c9=c4.$1(w[b7])
if(c6-c9<56){if(c8===0){c6=c2.$1(c7)
c8=1}if(c6-c9<56){++c7
c6=c2.$1(c7)
c8=0}}c5.push(new A.aYw([c9,c8,c7,44+c8*391,c6]))
c6-=c9}for(u=J.Q(w),m=0;m<u.gD(w);){d0=u.h(w,m)
t=c5[m].a
a1=c1.$1(t[2])
g0.a=a1
b8=t[3]
d1=t[4]
s=b8+8
t="0.02 0.16 0.37 RG 2 w [2 4] 0 d "+A.n(f.$1(s))+" "+A.n(f.$1(d1-6))+" m "+A.n(f.$1(s))+" "+A.n(f.$1(d1-t[0]+16))+" l S [] 0 d\n"
a1.a+=t;++m
a4.$3(s,d1-14,B.m.q(m))
s=J.Q(d0)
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
d6=C.VA(d0)
if(d6.length!==0){t=g0.a
r=A.n(e.$6(d6,b8+34,d5,13,!0,f5))+"\n"
t.a+=r
d5-=17}d7=g1.$1(s.h(d0,"resumo"))
if(d7.length!==0){for(t=C.a5_(d7,54),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.L)(t),++b7){d8=t[b7]
p=g0.a
o=A.n(e.$6(d8,q,d5,10,!1,f8))+"\n"
p.a+=o
d5-=11}d5-=5}for(t=c3.$1(d0),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.L)(t),++b7)for(p=C.a5_("- "+t[b7],56),o=p.length,d9=0;d9<p.length;p.length===o||(0,A.L)(p),++d9){e0=p[d9]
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
for(t=C.a5_(e2,58),s=t.length,b7=0;b7<t.length;t.length===s||(0,A.L)(t),++b7){e0=t[b7]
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
B.c.v(w,A.a([u+(6+e5*2)+" 0 R >>","<< /Length "+B.fy.bL(t.charCodeAt(0)==0?t:t).length+" >>\nstream\n"+c0[e5].q(0)+"endstream"],v))}if(g)w.push("<< /Type /XObject /Subtype /Image /Width "+h.b+" /Height "+h.a+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+g6.length+" >>\nstream\n"+B.ko.cv(0,g6)+"\nendstream")
e7=new A.D0($.xU())
e8=new C.dRD(e7)
e8.$1("%PDF-1.4\n")
e9=A.a([],x.X)
for(m=0;m<w.length;m=l){e9.push(e7.gD(0))
l=m+1
e8.$1(""+l+" 0 obj\n"+w[m]+"\nendobj\n")}f0=e7.gD(0)
e8.$1("xref\n0 "+(w.length+1)+"\n")
e8.$1("0000000000 65535 f \n")
for(v=e9.length,b7=0;b7<e9.length;e9.length===v||(0,A.L)(e9),++b7)e8.$1(B.b.aV(B.m.q(e9[b7]),10,"0")+" 00000 n \n")
e8.$1("trailer\n<< /Size "+(w.length+1)+" /Root 1 0 R >>\nstartxref\n"+f0+"\n%%EOF\n")
return e7.qc()},
e1M:function e1M(d){this.a=d},
e1T:function e1T(){},
e1O:function e1O(d){this.a=d},
e1P:function e1P(){},
e1R:function e1R(d){this.a=d},
e1S:function e1S(){},
e1Q:function e1Q(d,e,f){this.a=d
this.b=e
this.c=f},
e1N:function e1N(d){this.a=d},
e0p:function e0p(){},
e0q:function e0q(d){this.a=d},
dRR:function dRR(){},
dRH:function dRH(d){this.a=d},
dRI:function dRI(){},
dRB:function dRB(d){this.a=d},
dRJ:function dRJ(){},
dRP:function dRP(d){this.a=d},
dRM:function dRM(d){this.a=d},
dRA:function dRA(d){this.a=d},
dRy:function dRy(d,e,f){this.a=d
this.b=e
this.c=f},
dRN:function dRN(d,e,f){this.a=d
this.b=e
this.c=f},
dRO:function dRO(d,e,f){this.a=d
this.b=e
this.c=f},
dRG:function dRG(d,e){this.a=d
this.b=e},
dRz:function dRz(d,e,f){this.a=d
this.b=e
this.c=f},
dRL:function dRL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dRK:function dRK(d,e,f){this.a=d
this.b=e
this.c=f},
dRw:function dRw(d,e,f){this.a=d
this.b=e
this.c=f},
dRC:function dRC(d,e,f){this.a=d
this.b=e
this.c=f},
dRu:function dRu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dRx:function dRx(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dRQ:function dRQ(){},
dRE:function dRE(d){this.a=d},
dRF:function dRF(){},
dRv:function dRv(d,e){this.a=d
this.b=e},
dRD:function dRD(d){this.a=d},
e4(d){var w=d==null?null:B.b.p(J.a0(d))
return w==null?"":w},
e4C(d){var w,v,u,t,s,r,q,p,o,n="Toque para abrir o detalhe deste ramo.",m=J.Q(d),l=C.e4(m.h(d,"resumo"))
if(l.length!==0)return l
w=C.e4(m.h(d,"titulo"))
v=A.V(", parte \\d+$",!0,!1,!1,!1)
switch(B.b.p(A.a4(w,v,"")).toLowerCase()){case"como ler este artigo":w="Rota curta para n\xe3o perder sujeito, condi\xe7\xe3o e consequ\xeancia."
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
if(x.j.b(u)){m=J.bI(u,C.eeM(),x.N).bI(0,new C.e4D())
t=A.I(m,m.$ti.i("N.E"))}else t=B.t
if(t.length===0)return n
m=B.c.gM(t)
w=A.V("^(I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII|XIII|XIV|XV|XVI|XVII|XVIII|XIX|XX|XXI|XXII|XXIII|XXIV|XXV|XXVI|XXVII|XXVIII|XXIX|XXX)\\s*-\\s*",!0,!1,!1,!1)
m=A.a4(m,w,"")
w=A.V("^\xa7\\s*\\d+\xba(?:-[A-Z])?\\s*",!0,!1,!1,!1)
s=B.b.p(A.a4(m,w,""))
for(r=0;r<3;++r){q=B.b.cc(s,D.cuc[r])
if(q>=35&&q<=118){p=B.b.p(B.b.Z(s,0,q))
s=p
break}}if(s.length>118){m=B.b.dw(s,A.V("\\s+",!0,!1,!1,!1))
s=A.bQ(m,0,A.cu(16,"count",x.S),A.a5(m).c).a5(0," ")
m=A.V("[,;:]+$",!0,!1,!1,!1)
s=A.a4(s,m,"")}if(s.length===0)return n
o=s[0].toUpperCase()+B.b.az(s,1)
return B.b.cU(o,".")?o:o+"."},
eTL(d){return C.aLK(d)},
aLK(d){var w,v,u,t,s,r,q,p,o,n="titulo",m="fonte",l=x.N,k=x.z,j=A.J(l,k),i=J.Q(d),h=i.h(d,"conteudo"),g=x.f
if(g.b(h))j=J.cK(h,l,k)
else if(typeof h=="string"&&h.length!==0)try{w=B.R.bx(0,h,null)
if(g.b(w))j=J.cK(w,l,k)}catch(t){v=A.a2(t)
u=A.ak(t)}l=C.e4(i.h(d,"id"))
k=C.e4(i.h(d,"tipo")).length===0?"mapa_mental":C.e4(i.h(d,"tipo"))
g=C.e4(i.h(d,"categoria"))
s=C.e4(i.h(d,"item_key"))
r=C.e4(i.h(d,"item_label"))
q=C.e4(i.h(d,n)).length===0?C.e4(J.t(j,n)):C.e4(i.h(d,n))
p=j
o=C.e4(i.h(d,m)).length===0?C.e4(J.t(j,m)):C.e4(i.h(d,m))
return new C.jd(l,k,g,s,r,q,p,o,M.a5o(i.h(d,"views")),J.E(i.h(d,"pronto_sem_conteudo"),!0))},
avb(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=A.J(x.N,x.bZ)
for(w=J.cW(d),v=w.gT(d);v.t();){u=v.gC(v)
t=u.b
if(t==="mapa_mental")continue
J.bC(k.bj(0,u.d,new C.dWr()),t,u.r)}v=A.a([],x.B)
for(w=w.gT(d);w.t();){u=w.gC(w)
t=u.b
if(t==="mapa_mental"){s=u.r
r=u.d
q=k.h(0,r)
s=C.f3X(s,q==null?A1.zK:q)
q=u.a
p=u.c
o=u.e
n=u.f
m=u.w
l=u.x
v.push(new C.jd(q,t,p,r,o,n,s,m,l,u.y&&s.gae(s)))}else v.push(u)}return v},
eeH(d){var w=B.b.cF(B.b.p(d),A.V("^Estatuto\\s+(da\\s+Pessoa\\s+com\\s+C\xe2ncer|da\\s+Pessoa\\s+com\\s+Defici\xeancia|da\\s+Crian\xe7a\\s+e\\s+do\\s+Adolescente|da\\s+Igualdade\\s+Racial|Nacional\\s+da\\s+Microempresa|do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),"")
if(B.b.k(d.toLowerCase(),"crian\xe7a"))return"Crian\xe7a e Adolescente"
if(B.b.k(d.toLowerCase(),"defici\xeancia"))return"Pessoa com Defici\xeancia"
if(B.b.k(d.toLowerCase(),"c\xe2ncer"))return"Pessoa com C\xe2ncer"
if(B.b.k(d.toLowerCase(),"igualdade"))return"Igualdade Racial"
if(B.b.k(d.toLowerCase(),"microempresa"))return"Microempresa"
w=B.b.p(B.b.cF(B.b.cF(B.b.cF(w,A.V("^Direito\\s+Processual\\s+Civil",!1,!1,!1,!1),"Processo Civil"),A.V("^Direito\\s+Processual\\s+Penal",!1,!1,!1,!1),"Processo Penal"),A.V("^Direito\\s+(do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),""))
return w.length===0?d:w},
Vs(d,e,f){var w,v,u=B.b.cF(B.b.p(e),A.V("^art\\.?\\s*",!1,!1,!1,!1),"")
if(u.length===0)return d.a
w=f==="tema"?"tema":"art"
v=E.dD(u)
return d.a+"#"+w+"-"+A.a4(v," ","-")},
b6V(d){var w,v=B.b.dw(d.e,A.V("\\s*[\xb7\u203a>]\\s*",!0,!1,!1,!1))
v=new A.ab(v,new C.dY5(),A.a5(v).i("ab<1,c>")).bI(0,new C.dY6())
w=A.I(v,v.$ti.i("N.E"))
v=d.f
if(v.length!==0&&!B.c.k(w,v))w.push(v)
if(w.length===0)return v
return B.c.a5(w," \u203a ")},
fae(d,e){var w,v,u,t,s=new C.e3_(),r=D.pL.h(0,B.b.p(e))
r=r==null?null:r.a[0]
w=s.$1(r==null?e:r)
r=C.b6V(d)
v=s.$1(A.a4(r," \u203a "," - "))
if(v.length===0)v=s.$1(d.f)
if(v.length===0)v="Mapa Jur\xeddico"
u=w.length===0?"Mapa Mental":w
if(!B.b.cU(v.toLowerCase(),u.toLowerCase()))v=v+" - "+u
if(v.length>180){t=" - "+u
v=B.b.G2(B.b.Z(v,0,180-t.length))+t}return v+".pdf"},
evQ(d){var w,v=B.b.p(d.b)
if(v.length!==0){w=A.V("\\d",!0,!1,!1,!1)
w=!w.b.test(v)}else w=!0
if(w)return!1
w=A.V("^(parte|livro|t[i\xed]tulo|cap[i\xed]tulo|se[\xe7c][\xe3a]o|subse[\xe7c][\xe3a]o|disposi)",!1,!1,!1,!1)
return!w.b.test(v)},
exY(d){var w=E.dD(B.b.p(d))
if(B.b.R(w,"parte"))return 0
if(B.b.R(w,"livro"))return 1
if(B.b.R(w,"titulo"))return 2
if(B.b.R(w,"capitulo"))return 3
if(B.b.R(w,"subsecao"))return 5
if(B.b.R(w,"secao"))return 4
if(B.b.R(w,"anexo"))return 0
return null},
f1y(d,e){var w,v,u=d.toUpperCase()
if(D.dTI.k(0,u))return u
w=A.V("^[IVXLCDM]+$",!0,!1,!1,!1)
if(w.b.test(u)&&d===u&&d.length<=6)return u
v=d.toLowerCase()
if(!e&&D.dUe.k(0,v))return v
if(v.length===0)return d
return v[0].toUpperCase()+B.b.az(v,1)},
evu(d){var w,v=B.b.dw(B.b.p(d),A.V("\\s+",!0,!1,!1,!1)),u=A.a([],x.s)
for(w=0;w<v.length;++w)u.push(C.f1y(v[w],w===0))
return B.c.a5(u," ")},
fdl(d){var w,v,u,t=d.b,s=C.evu(B.b.p(t)),r=B.b.p(d.d)
if(r.length===0){w=new A.ab(A.a(d.c.split("\n"),x.s),new C.e4K(),x.e).bI(0,new C.e4L())
v=A.I(w,w.$ti.i("N.E"))
if(v.length>1)r=B.c.a5(B.c.ft(v,1)," ")}w=A.V("\\s+",!0,!1,!1,!1)
r=B.b.p(A.a4(r,w," "))
if(r.length===0||E.dD(r)===E.dD(t))return s
u=r===r.toUpperCase()?C.evu(r):r
return s+" \xb7 "+u},
f4b(d){var w,v,u,t,s,r,q,p=A.a([],x.ek),o=A.a([],x.I)
for(w=d.length,v=x.bY,u=p.$flags|0,t=0;t<d.length;d.length===w||(0,A.L)(d),++t){s=d[t]
r=s.b
q=C.exY(r)
if(q!=null&&!C.evQ(s)){u&1&&A.bt(p,16)
B.c.alu(p,new C.dWJ(q),!0)
p.push(new A.W(q,C.fdl(s)))
continue}if(!C.evQ(s))continue
o.push(s.f.length!==0?s:new C.pT(s.a,r,s.c,s.d,s.e,new A.ab(p,new C.dWK(),v).a5(0," \u203a "),s.r))}return o},
ex0(d,e){var w,v=E.dD(e)
if(v.length===0)return d
w=A.a5(d).i("X<1>")
w=A.I(new A.X(d,new C.e_A(v),w),w.i("N.E"))
return w},
fea(d,e){var w=A.I(d,x.L)
B.c.bi(w,new C.e5K(new C.e5L(A.dK(e))))
return A.bQ(w,0,A.cu(15,"count",x.S),A.a5(w).c).by(0)},
edK(d){var w,v=E.dD(d)
A:{if("teoria geral do direito"===v||"teoria e filosofia do direito"===v||"filosofia do direito"===v){w="Teoria E Filosofia Do Direito"
break A}if("direito internacional"===v){w="Direito Internacional Privado"
break A}w=d
break A}return w},
Dh(){var w,v
try{w=$.b3().b
w===$&&A.e()
return w}catch(v){return null}},
ewd(d,e,f,g){var w
if(g==="constituicao")return"constituicoes"
if(g==="codigo")return"codigos"
if(g==="oab")return"oab"
if(g==="estatuto"||B.b.R(f,"Estatuto"))return"estatutos"
if(B.Tk.k(0,e))return"leis_penais"
w=A.V("^LC\\b|Lei Complementar",!1,!1,!1,!1)
if(w.b.test(d))return"complementares"
if(B.b.R(d,"Decreto-Lei"))return"decretos_leis"
if(B.b.R(d,"Decreto"))return"decretos"
if(B.Tm.k(0,e))return"leis_especiais"
return"ordinarias"},
b71(){var w=0,v=A.m(x.d),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$b71=A.i(function(b6,b7){if(b6===1){s.push(b7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.WB("mapas/leis_catalogo_reserva.json"),$async$b71)
case 3:b2=b7
b3=b2==null||b2.length===0?I.bd:J.du(x.j.a(B.R.bx(0,b2,null)),x.P)
b4=A.a([],x.A)
for(f=J.af(b3);f.t();){e=f.gC(f)
d=J.Q(e)
a0=d.h(e,"id")
a0=a0==null?null:B.b.p(J.a0(a0))
if(a0==null)a0=""
a1=d.h(e,"nome")
a1=a1==null?null:B.b.p(J.a0(a1))
if(a1==null)a1=""
a2=d.h(e,"descricao")
a2=a2==null?null:B.b.p(J.a0(a2))
if(a2==null)a2=""
a3=d.h(e,"tipo")
a3=a3==null?null:B.b.p(J.a0(a3))
a4=C.ewd(a2,a0,a1,a3==null?"":a3)
a0=d.h(e,"id")
a0=a0==null?null:B.b.p(J.a0(a0))
if(a0==null)a0=""
a1=d.h(e,"nome")
a1=a1==null?null:B.b.p(J.a0(a1))
if(a1==null)a1=""
a2=d.h(e,"sigla")
a2=a2==null?null:B.b.p(J.a0(a2))
if(a2==null)a2=""
a3=d.h(e,"descricao")
a3=a3==null?null:B.b.p(J.a0(a3))
if(a3==null)a3=""
a5=d.h(e,"nome")
a5=a5==null?null:B.b.p(J.a0(a5))
if(a5==null)a5=""
a6=d.h(e,"sigla")
a6=a6==null?null:B.b.p(J.a0(a6))
if(a6==null)a6=""
a7=d.h(e,"descricao")
a7=a7==null?null:B.b.p(J.a0(a7))
if(a7==null)a7=""
a8=d.h(e,"id")
a8=a8==null?null:B.b.p(J.a0(a8))
if(a8==null)a8=""
e=d.h(e,"tabela")
e=e==null?null:B.b.p(J.a0(e))
if(e==null)e=""
J.b9(b4,new C.iL("lei:"+a0,a1,a4,a2+" \xb7 "+a3,a5+" ("+a6+") \xb7 "+a7+". Legisla\xe7\xe3o brasileira vigente.","",a8,e,""))}r=C.Dh()
w=r!=null?4:5
break
case 4:t=7
w=10
return A.b(r.a1("vade_mecum_leis").ar(0,"id, nome, slug").bh(0,"nome",!0).c0(500).aw(0,B.bc),$async$b71)
case 10:q=b7
f=x.N
e=x.P
p=A.J(f,e)
o=A.J(f,e)
for(f=J.du(q,e),d=A.M(f),f=new A.b8(f,f.gD(f),d.i("b8<b6.E>")),d=d.i("b6.E");f.t();){a0=f.d
n=a0==null?d.a(a0):a0
a0=J.t(n,"slug")
a0=a0==null?null:B.b.p(J.a0(a0))
J.bC(p,E.dD(a0==null?"":a0),n)
a0=J.t(n,"nome")
a0=a0==null?null:B.b.p(J.a0(a0))
J.bC(o,E.dD(a0==null?"":a0),n)}for(m=0;m<J.al(b4);++m){n=J.t(p,E.dD(J.t(b4,m).r))
l=n==null?J.t(o,E.dD(J.t(b4,m).b)):n
if(l!=null){f=m
d=J.t(b4,m)
a0=J.t(l,"id")
a0=a0==null?null:B.b.p(J.a0(a0))
if(a0==null)a0=""
J.bC(b4,f,new C.iL(d.a,d.b,d.c,d.d,d.e,a0,d.r,d.w,d.x))}}f=b4
k=new A.ab(f,new C.dYE(),A.a5(f).i("ab<1,c>")).dn(0)
f=b4
j=new A.ab(f,new C.dYF(),A.a5(f).i("ab<1,c>")).dn(0)
for(f=J.du(q,e),e=A.M(f),f=new A.b8(f,f.gD(f),e.i("b8<b6.E>")),e=e.i("b6.E");f.t();){d=f.d
i=d==null?e.a(d):d
d=J.t(i,"nome")
a9=d==null?null:B.b.p(J.a0(d))
h=a9==null?"":a9
d=J.t(i,"slug")
d=d==null?null:B.b.p(J.a0(d))
if((d==null?"":d).length===0){d=E.dD(h)
b0=A.a4(d," ","-")}else{d=J.t(i,"slug")
d=d==null?null:B.b.p(J.a0(d))
b0=d==null?"":d}g=b0
if(J.al(h)===0||J.lN(k,E.dD(h))||J.lN(j,E.dD(g)))continue
J.b9(k,E.dD(h))
J.b9(j,E.dD(g))
d=A.n(g)
a0=A.n(h)
a1=C.ewd("",g,h,"")
a2=J.t(i,"id")
a2=a2==null?null:B.b.p(J.a0(a2))
if(a2==null)a2=""
J.b9(b4,new C.iL("lei:"+d,h,a1,"Lei do Vade Mecum",a0+". Legisla\xe7\xe3o brasileira vigente.",a2,g,"",""))}t=2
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
return A.l($async$b71,v)},
feL(d){var w,v=A.V("\\s+",!0,!1,!1,!1),u=B.b.cF(B.b.p(A.a4(d,v," ")),A.V("^Art(?:igo)?\\.?\\s*\\d+(?:[.-][A-Za-z0-9]+)*\\s*[\xba\xb0o]?\\s*\\.?\\s*[-\u2013\u2014]?\\s*",!1,!1,!1,!1),"")
v=A.V("\\s*\\((?:Reda\xe7\xe3o dada|Inclu\xedd[oa]|Acrescid[oa]|Revogad[oa]|Alterad[oa]|Vide|Regulamento|Nova reda\xe7\xe3o|Renumerad[oa])[^)]*\\)",!1,!1,!1,!1)
u=B.b.p(B.b.cF(A.a4(u,v,""),A.V("^[\\s\xba\xb0\xaa.\\-\u2013\u2014:;\xb7\u2022|/\\\\]+",!0,!1,!1,!1),""))
if(u.length===0){w=A.V("\\((?:Revogad[oa]|Vetad[oa])[^)]*\\)",!1,!1,!1,!1).bq(d)
if(w!=null){v=w.b[0]
v.toString
return v}}return u},
dYf(d){return C.f57(d)},
f57(d){var w=0,v=A.m(x.Q),u,t=2,s=[],r=[],q,p,o,n,m,l,k
var $async$dYf=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=d.r
l=m.length!==0?m:d.a
k=$.ece.h(0,l)
if(k!=null){p=$.esO.h(0,l)
if((p==null||new A.aF(Date.now(),0,!1).c6(p).a>18e8)&&!$.aus.W(0,l)){q=C.aut(d)
$.aus.n(0,l,q)
q.bQ(new C.dYg(k)).eQ(new C.dYh(l))}u=k
w=1
break}q=$.aus.bj(0,l,new C.dYi(d))
t=3
w=6
return A.b(q,$async$dYf)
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
o=$.aus.h(0,l)
n=q
if(o==null?n==null:o===n)$.aus.H(0,l)
w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dYf,v)},
aut(a4){var w=0,v=A.m(x.Q),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$aut=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0=a4.r
a1=B.b.p(a0)
a2=A.V("^[a-z0-9_-]+$",!0,!1,!1,!1)
if(!a2.b.test(a1)){u=D.zg
w=1
break}w=3
return A.b(At.Nv(a4.b,a1,a4.w),$async$aut)
case 3:r=a6
w=J.bA(r)?4:5
break
case 4:t=7
w=10
return A.b($.oS().uw("assets/leis/"+A.n(a1)+".json"),$async$aut)
case 10:q=a6
p=B.R.bx(0,q,null)
o=x.f.b(p)?J.t(p,"artigos"):null
a2=x.j
if(a2.b(o)){n=A.a([],x.t)
for(m=0,l=x.N,k=x.z;m<J.al(o);++m)if(a2.b(J.t(o,m))&&J.al(a2.a(J.t(o,m)))>=3)J.b9(n,A.a7(["id",A.n(a1)+"-"+A.n(m),"numero",A.n(J.t(a2.a(J.t(o,m)),0)),"epigrafe",A.n(J.t(a2.a(J.t(o,m)),1)),"texto",A.n(J.t(a2.a(J.t(o,m)),2)),"ordem",m,"capitulo",""],l,k))
r=n}t=2
w=9
break
case 7:t=6
a3=s.pop()
r=I.bd
w=9
break
case 6:w=2
break
case 9:case 5:i=A.a([],x.I)
for(m=0;m<J.al(r);++m){h=J.t(r,m)
n=J.Q(h)
a2=n.h(h,"texto")
g=a2==null?null:B.b.p(J.a0(a2))
if(g==null)g=""
a2=n.h(h,"numero")
a2=a2==null?null:B.b.p(J.a0(a2))
f=C.fai(a2==null?"":a2,g)
a2=C.exY(f)==null
l=A.V("^\\d",!0,!1,!1,!1)
if(!l.b.test(f)&&a2||g.length===0)continue
a2=n.h(h,"id")
a2=a2==null?null:B.b.p(J.a0(a2))
if((a2==null?"":a2).length===0)a2=A.n(a1)+"-"+f
else{a2=n.h(h,"id")
a2=a2==null?null:B.b.p(J.a0(a2))
if(a2==null)a2=""}l=n.h(h,"epigrafe")
l=l==null?null:B.b.p(J.a0(l))
if(l==null)l=""
k=M.a5o(n.h(h,"ordem"))===0?m:M.a5o(n.h(h,"ordem"))
e=n.h(h,"capitulo")
e=e==null?null:B.b.p(J.a0(e))
if(e==null)e=""
n=n.h(h,"epigrafe")
n=n==null?null:B.b.p(J.a0(n))
if(n==null)n=""
i.push(new C.pT(a2,f,g,l,k,e,E.dD("art "+f+" "+n+" "+g)))}d=C.f4b(i)
if(d.length!==0){n=a0.length!==0
$.ece.n(0,n?a0:a4.a,d)
n=n?a0:a4.a
$.esO.n(0,n,new A.aF(Date.now(),0,!1))}u=d
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aut,v)},
fai(d,e){var w=A.V("^Art\\.?\\s*(\\d+)\\s*[\xba\xb0o]?\\s*(?:-([A-Za-z]))?\\s*\\.?\\s*(?:-([A-Za-z]))?(?=[\\s.:\\-]|$)",!0,!1,!1,!1).bq(B.b.p(e)),v=w==null,u=v?null:w.b[2],t=x.eJ,s=A.I(new A.ef(A.a([u,v?null:w.b[3]],x.d4),t),t.i("N.E"))
if(!v&&s.length!==0)return A.n(w.b[1])+"-"+new A.ab(s,new C.e3g(),A.a5(s).i("ab<1,c>")).a5(0,"-")
return B.b.p(d)},
dZ9(d){return C.f5n(d)},
f5n(d){var w=0,v=A.m(x.N),u,t=2,s=[],r,q,p,o,n,m,l
var $async$dZ9=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=C.Dh()
if(m==null||d.length===0){u=""
w=1
break}t=4
w=7
return A.b(m.a1("vade_mecum_artigos").ar(0,"texto").a8("id",d).ec().aw(0,B.ee),$async$dZ9)
case 7:r=f
o=r
o=C.e4(o==null?null:J.t(o,"texto"))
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
return A.l($async$dZ9,v)},
eeU(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h="item_key",g="item_label",f=J.Q(d),e=f.h(d,"conteudo")
if(typeof e=="string"&&e.length!==0)try{e=B.R.bx(0,e,null)}catch(w){e=null}v=x.N
u=x.z
t=x.f.b(e)?A.bP(e,v,u):A.J(v,u)
for(s=0;s<5;++s){r=D.cUq[s]
if(f.h(d,r)!=null&&t.h(0,r)==null)t.n(0,r,f.h(d,r))}q=C.e4(f.h(d,h)).length!==0?C.e4(f.h(d,h)):C.e4(f.h(d,"chave"))
if(q.length===0){p=C.e4(f.h(d,"lei_slug"))
o=C.e4(f.h(d,"artigo_numero"))
if(p.length!==0&&o.length!==0){n=E.dD(o)
q="lei:"+p+"#art-"+A.a4(n," ","-")}}if(q.length!==0)n=a0&&t.a===0
else n=!0
if(n)return null
n=C.e4(f.h(d,"id"))
if(C.e4(f.h(d,"tipo")).length!==0)m=C.e4(f.h(d,"tipo"))
else m=C.e4(f.h(d,"formato")).length!==0?C.e4(f.h(d,"formato")):"mapa_mental"
l=C.e4(f.h(d,"categoria"))
k=C.e4(f.h(d,g)).length!==0?C.e4(f.h(d,g)):C.e4(f.h(d,"label"))
j=C.e4(f.h(d,"titulo"))
i=C.e4(f.h(d,"fonte"))
f=f.h(d,"views")
if(f==null)f=0
return A.a7(["id",n,"tipo",m,"categoria",l,"item_key",q,"item_label",k,"titulo",j,"conteudo",t,"fonte",i,"views",f,"pronto_sem_conteudo",!a0&&t.a===0],v,u)},
f8E(d){var w,v,u=A.a([],x.B)
for(w=J.af(d);w.t();){v=C.eeU(w.gC(w),!1)
if(v!=null)u.push(C.aLK(v))}w=x.U
u=A.I(new A.X(u,new C.e0S(),w),w.i("N.E"))
return u},
efP(d){var w,v,u=A.a([],x.B)
for(w=J.af(d);w.t();){v=C.eeU(w.gC(w),!0)
if(v!=null)u.push(C.aLK(v))}w=x.U
u=A.I(new A.X(u,new C.e6i(),w),w.i("N.E"))
return u},
dYV(){var w=0,v=A.m(x.v),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$dYV=A.i(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:a0=C.Dh()
if(a0==null){u=D.G2
w=1
break}t=4
r=A.a([],x.t)
j=x.P
case 7:w=9
return A.b(a0.a1("visuais_juridicos").ar(0,"id, tipo, categoria, item_key, item_label, titulo, fonte, views, created_at").bh(0,"created_at",!1).cP(J.al(r),J.al(r)+999).aw(0,B.et),$async$dYV)
case 9:q=a3
p=J.du(q,j)
if(J.al(p)===0){w=8
break}J.ea(r,p)
if(J.al(p)<1000){w=8
break}w=7
break
case 8:o=A.a([],x.B)
for(j=r,i=j.length,h=x.N,g=x.z,f=0;f<j.length;j.length===i||(0,A.L)(j),++f){n=j[f]
e=A.tv(null,null,h,g)
e.v(0,n)
m=e
J.bC(m,"pronto_sem_conteudo",!0)
J.b9(o,C.aLK(m))}o=o
m=A.a5(o).i("X<1>")
o=A.I(new A.X(o,new C.dYW(),m),m.i("N.E"))
u=o
w=1
break
t=2
w=6
break
case 4:t=3
a1=s.pop()
l=A.a2(a1)
k=A.ak(a1)
u=D.G2
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dYV,v)},
euq(d){var w=x.N,v=x.z
return x.f.b(d)?J.mN(d,new C.dTF(),w,v):A.J(w,v)},
dYw(){return C.f5b()},
f5b(){var w=0,v=A.m(x.Z),u,t,s,r,q,p,o
var $async$dYw=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:p={}
o=C.Dh()
if(o==null){u=D.bpI
w=1
break}t=o.gaP().e.a
s=t==null?null:t.r
t=x.s
p.a=A.a([],t)
p.b=A.a([],t)
r=A.a([],t)
p.c=A.a([],x.F)
q=A.J(x.N,x.P)
t=new C.dYB(p,s,o,q)
w=3
return A.b(A.dQ(A.a([t.$3("mapas_favoritos","updated_at",!0),t.$3("mapas_recentes","aberto_em",!1),new C.dYz(o,r,q).$0(),new C.dYA(p,o).$0()],x.fG),!1,x.H),$async$dYw)
case 3:u=new C.aac(p.a,p.b,q,r,p.c)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dYw,v)},
b7s(d,e,f){return C.f8p(d,e,f)},
f8p(d,e,f){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$b7s=A.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=C.Dh()
n=o
if(n==null)q=null
else{n=n.gaP().e.a
q=n==null?null:n.r}r=q
if(o==null||r==null||d.length===0){w=1
break}t=4
w=f?7:9
break
case 7:w=10
return A.b(o.a1("mapas_favoritos").hU(A.a7(["user_id",r.a,"chave",d,"metadados",e,"updated_at",new A.aF(Date.now(),0,!1).de().ck()],x.N,x.K),"user_id,chave").aw(0,B.ee),$async$b7s)
case 10:w=8
break
case 9:w=11
return A.b(o.a1("mapas_favoritos").hw(0).a8("user_id",r.a).a8("chave",d).aw(0,B.ee),$async$b7s)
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
return A.l($async$b7s,v)},
e4r(d,e){return C.fbG(d,e)},
fbG(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$e4r=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=C.Dh()
n=o
if(n==null)q=null
else{n=n.gaP().e.a
q=n==null?null:n.r}r=q
if(o==null||r==null||d.length===0){w=1
break}t=4
w=7
return A.b(o.a1("mapas_recentes").hU(A.a7(["user_id",r.a,"chave",d,"metadados",e,"aberto_em",new A.aF(Date.now(),0,!1).de().ck()],x.N,x.K),"user_id,chave").aw(0,B.ee),$async$e4r)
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
return A.l($async$e4r,v)},
ewb(){var w,v,u=$.a4Z
if(u!=null){w=$.esQ
if(w==null||new A.aF(Date.now(),0,!1).c6(w).a>18e8){$.a4Z=null
C.ewb().b1(new C.dYX(u),x.a).bQ(new C.dYY(u))}return u}v=$.a4Z=new C.dYZ().$0()
return v},
dSn(){var w=0,v=A.m(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$dSn=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:g=C.Dh()
if(g==null){u=I.bd
w=1
break}l=x.P,k=x.t,j=0
case 3:if(!(j<6)){w=5
break}r=D.cGH[j]
t=7
q=A.a([],k)
case 10:w=12
return A.b(g.a1("mapas_conteudo").ar(0,r).cP(J.al(q),J.al(q)+999).aw(0,B.et),$async$dSn)
case 12:p=e
o=J.du(p,l)
if(J.al(o)===0){w=11
break}J.ea(q,o)
if(J.al(o)<1000){w=11
break}w=10
break
case 11:if(J.al(q)!==0){i=q
u=i
w=1
break}t=2
w=9
break
case 7:t=6
f=s.pop()
n=A.a2(f)
m=A.ak(f)
w=9
break
case 6:w=2
break
case 9:case 4:++j
w=3
break
case 5:u=I.bd
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dSn,v)},
b7_(d){return C.f5a(d)},
f5a(d){var w=0,v=A.m(x.v),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$b7_=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=d.r
if(k.gbA(k)){u=A.a([d],x.B)
w=1
break}k=d.d
i=C
w=3
return A.b(C.Vq(k,"",50),$async$b7_)
case 3:r=i.efP(f)
w=J.al(r)===0?4:5
break
case 4:q=C.Dh()
w=q!=null?6:7
break
case 6:t=9
w=12
return A.b(q.a1("visuais_juridicos").ar(0,y.o).a8("item_key",k).bh(0,"created_at",!1).aw(0,B.bc),$async$b7_)
case 12:p=f
k=J.du(p,x.P)
k=new A.ab(k,C.exL(),A.M(k).i("ab<b6.E,jd>")).bI(0,new C.dYu())
m=A.I(k,k.$ti.i("N.E"))
r=m
t=2
w=11
break
case 9:t=8
j=s.pop()
o=A.a2(j)
n=A.ak(j)
w=11
break
case 8:w=2
break
case 11:case 7:case 5:u=C.avb(r)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b7_,v)},
f5Y(d){var w=A.a5(d),v=w.i("eU<1,c>")
return A.cs(new A.eU(new A.X(d,new C.dZE(),w.i("X<1>")),new C.dZF(),v),v.i("N.E")).a},
Vd(d,e){var w=0,v=A.m(x.v),u,t,s,r,q,p
var $async$Vd=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:r="mapas_conteudo/"+d
w=3
return A.b(A_.y8(r),$async$Vd)
case 3:q=g
w=x.j.b(q)&&J.bT(q)?4:5
break
case 4:w=6
return A.b(A.WC("supabase:"+r,AV.MU),$async$Vd)
case 6:if(g)C.Vq(d,"",50).b1(new C.dTt(d),x.a).bQ(new C.dTu())
r=J.fs(q,x.f)
u=C.efP(A.eN(r,new C.dTv(),r.$ti.i("N.E"),x.P))
w=1
break
case 5:w=7
return A.b(C.Vq(d,"",50),$async$Vd)
case 7:t=g
w=J.bA(t)&&B.b.p(e).length!==0?8:9
break
case 8:p=J
w=10
return A.b(C.Vq("",B.b.p(e).toLowerCase(),5000),$async$Vd)
case 10:s=p.c_(g,new C.dTw(d))
t=A.I(s,s.$ti.i("N.E"))
case 9:w=J.bT(t)?11:12
break
case 11:w=13
return A.b(A_.wc(r,t),$async$Vd)
case 13:case 12:u=C.efP(t)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Vd,v)},
b5J(d,e,f){return C.eZ6(d,e,f)},
eZ6(d,e,f){var w=0,v=A.m(x.u),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$b5J=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)A:switch(w){case 0:w=3
return A.b(C.Vd(d,e),$async$b5J)
case 3:h=a1
w=J.bA(h)?4:5
break
case 4:r=C.Dh()
w=r!=null?6:7
break
case 6:t=9
w=12
return A.b(r.a1("visuais_juridicos").ar(0,y.o).a8("item_key",d).bh(0,"created_at",!1).aw(0,B.ee),$async$b5J)
case 12:q=a1
n=J.du(q,x.P)
n=new A.ab(n,C.exL(),A.M(n).i("ab<b6.E,jd>")).bI(0,new C.dQ9())
m=A.I(n,n.$ti.i("N.E"))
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
case 11:case 7:case 5:for(n=C.avb(h),k=n.length,j=0;j<k;++j){i=n[j]
if(i.b==="mapa_mental"){u=i
w=1
break A}}u=null
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b5J,v)},
ew9(d,e){var w,v=C.Vs(new C.iL("lei:"+B.b.p(d),"","","","","","","",""),e,"artigo"),u=$.b5F.h(0,v)
if(u!=null){w=$.esP.h(0,v)
if(w==null||new A.aF(Date.now(),0,!1).c6(w).a>18e8){$.b5F.H(0,v)
C.ew9(d,e).bQ(new C.dYI())}return u}return $.b5F.bj(0,v,new C.dYJ(d,e,v))},
b6z(d,e,f){var w=0,v=A.m(x.cJ),u,t,s
var $async$b6z=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:w=3
return A.b(C.ew9(e,f),$async$b6z)
case 3:s=h
if(s==null||d.e==null){u=!1
w=1
break}t=A.bo(new C.dVJ(s),null,x.H)
w=4
return A.b(A.ag(d,!1).al(t),$async$b6z)
case 4:u=!0
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$b6z,v)},
ekI(d){return new C.Bp(d)},
e0w(d,e,f,g,h){return C.f83(d,e,f,g,h)},
f83(d,e,a0,a1,a2){var w=0,v=A.m(x.m),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$e0w=A.i(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:g=C.Dh()
if(g==null)throw A.y(D.bpJ)
r=g.gaP().e.a
if(r==null)throw A.y(D.bpM)
t=4
l=g.ax
l===$&&A.e()
k=x.N
j=A.a7(["Authorization","Bearer "+r.c],k,k)
w=7
return A.b(l.ky("visual-juridico-gerar",A.a7(["tipo",a2,"categoria",d,"item_key",a0,"item_label",a1,"contexto",e],k,k),j).aw(0,B.MR),$async$e0w)
case 7:q=a4
p=q.a
if(typeof p=="string")p=B.R.bx(0,p,null)
l=x.f
if(l.b(p)&&J.t(p,"error")!=null){l=C.ekI(C.e4(J.t(p,"error")))
throw A.y(l)}if(l.b(p)){j=J.t(p,"visual")
i=j==null?p:j}else i=null
o=i
if(!l.b(o))throw A.y(D.bpK)
n=C.aLK(J.cK(o,k,x.z))
l=n.r
if(l.gae(l))throw A.y(D.bpL)
l=B.c.gM(C.avb(A.a([n],x.B)))
u=l
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
l=A.a2(f)
if(l instanceof C.Bp)throw f
else{m=l
l=C.ekI("N\xe3o foi poss\xedvel gerar agora. A fun\xe7\xe3o visual-juridico-gerar pode ainda n\xe3o estar publicada no banco novo. Detalhe: "+A.n(m))
throw A.y(l)}w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$e0w,v)},
eS6(){return new C.LD(null)},
ail:function ail(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aNs:function aNs(d,e){var _=this
_.e=_.d=$
_.f=!1
_.ct$=d
_.aD$=e
_.c=_.a=null},
c5n:function c5n(d,e){this.a=d
this.b=e},
aqR:function aqR(d){this.a=d},
b1Y:function b1Y(d,e){var _=this
_.d=$
_.e=!1
_.ct$=d
_.aD$=e
_.c=_.a=null},
dKc:function dKc(d){this.a=d},
dKb:function dKb(d){this.a=d},
e4D:function e4D(){},
a1d:function a1d(d,e,f){this.c=d
this.d=e
this.a=f},
b2z:function b2z(d,e){var _=this
_.d=$
_.e=!1
_.ct$=d
_.aD$=e
_.c=_.a=null},
dLQ:function dLQ(d,e){this.a=d
this.b=e},
aVi:function aVi(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
iL:function iL(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
pT:function pT(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
jd:function jd(d,e,f,g,h,i,j,k,l,m){var _=this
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
dWr:function dWr(){},
dY5:function dY5(){},
dY6:function dY6(){},
e3_:function e3_(){},
e4K:function e4K(){},
e4L:function e4L(){},
dWJ:function dWJ(d){this.a=d},
dWK:function dWK(){},
e_A:function e_A(d){this.a=d},
e5L:function e5L(d){this.a=d},
e5K:function e5K(d){this.a=d},
dYE:function dYE(){},
dYF:function dYF(){},
dYg:function dYg(d){this.a=d},
dYh:function dYh(d){this.a=d},
dYi:function dYi(d){this.a=d},
e3g:function e3g(){},
e0S:function e0S(){},
e6i:function e6i(){},
dYW:function dYW(){},
aQW:function aQW(d){this.a=d},
b_p:function b_p(d){this.a=d},
aPU:function aPU(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ccK:function ccK(d){this.a=d},
b34:function b34(d,e,f){this.b=d
this.c=e
this.a=f},
dMy:function dMy(d,e){this.a=d
this.b=e},
akx:function akx(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aky:function aky(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
cj1:function cj1(d){this.a=d},
cj2:function cj2(d,e){this.a=d
this.b=e},
cj3:function cj3(d){this.a=d},
cj6:function cj6(){},
cj4:function cj4(d){this.a=d},
cj5:function cj5(d){this.a=d},
am_:function am_(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
cvt:function cvt(){},
cvw:function cvw(){},
cvv:function cvv(d,e,f){this.a=d
this.b=e
this.c=f},
cvu:function cvu(d,e,f){this.a=d
this.b=e
this.c=f},
cvs:function cvs(){},
cvx:function cvx(d,e,f){this.a=d
this.b=e
this.c=f},
EE:function EE(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aac:function aac(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dTF:function dTF(){},
dYB:function dYB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dYz:function dYz(d,e,f){this.a=d
this.b=e
this.c=f},
dYA:function dYA(d,e){this.a=d
this.b=e},
dYx:function dYx(){},
dYy:function dYy(){},
dYX:function dYX(d){this.a=d},
dYY:function dYY(d){this.a=d},
dYZ:function dYZ(){},
dYu:function dYu(){},
dZE:function dZE(){},
dZF:function dZF(){},
dTt:function dTt(d){this.a=d},
dTu:function dTu(){},
dTv:function dTv(){},
dTw:function dTw(d){this.a=d},
dQ9:function dQ9(){},
dYI:function dYI(){},
dYJ:function dYJ(d,e,f){this.a=d
this.b=e
this.c=f},
dVJ:function dVJ(d){this.a=d},
Bp:function Bp(d){this.a=d},
LD:function LD(d){this.a=d},
aqf:function aqf(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
dpB:function dpB(d){this.a=d},
dpi:function dpi(){},
dpj:function dpj(){},
dpk:function dpk(d,e){this.a=d
this.b=e},
dpl:function dpl(d){this.a=d},
dpb:function dpb(){},
dpc:function dpc(){},
dpd:function dpd(d,e){this.a=d
this.b=e},
dpe:function dpe(d,e){this.a=d
this.b=e},
dpf:function dpf(d){this.a=d},
dpC:function dpC(){},
dpg:function dpg(){},
dph:function dph(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dp0:function dp0(d,e,f){this.a=d
this.b=e
this.c=f},
doZ:function doZ(d){this.a=d},
dp_:function dp_(d){this.a=d},
dpS:function dpS(d,e){this.a=d
this.b=e},
dpR:function dpR(d){this.a=d},
doF:function doF(d,e,f){this.a=d
this.b=e
this.c=f},
doG:function doG(d,e){this.a=d
this.b=e},
doH:function doH(d,e){this.a=d
this.b=e},
doI:function doI(d){this.a=d},
doJ:function doJ(){},
doK:function doK(d,e){this.a=d
this.b=e},
doL:function doL(d){this.a=d},
doM:function doM(d,e){this.a=d
this.b=e},
doN:function doN(d,e){this.a=d
this.b=e},
doO:function doO(d){this.a=d},
dqo:function dqo(d){this.a=d},
dqp:function dqp(d){this.a=d},
dqq:function dqq(d){this.a=d},
dqb:function dqb(d){this.a=d},
dqc:function dqc(d,e,f){this.a=d
this.b=e
this.c=f},
dqd:function dqd(d){this.a=d},
doP:function doP(d){this.a=d},
doQ:function doQ(d,e){this.a=d
this.b=e},
doR:function doR(d){this.a=d},
doS:function doS(d){this.a=d},
doT:function doT(d){this.a=d},
doU:function doU(d){this.a=d},
doV:function doV(d,e){this.a=d
this.b=e},
dpq:function dpq(){},
dpr:function dpr(){},
dps:function dps(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dpp:function dpp(d){this.a=d},
dpa:function dpa(d,e){this.a=d
this.b=e},
dpU:function dpU(){},
dpT:function dpT(d){this.a=d},
dqr:function dqr(d){this.a=d},
dqe:function dqe(){},
dqf:function dqf(d,e){this.a=d
this.b=e},
dpV:function dpV(d){this.a=d},
dpW:function dpW(d,e){this.a=d
this.b=e},
dpA:function dpA(){},
dp1:function dp1(d){this.a=d},
dp2:function dp2(d){this.a=d},
dp3:function dp3(d){this.a=d},
dp4:function dp4(d){this.a=d},
dp6:function dp6(d){this.a=d},
dp5:function dp5(d,e){this.a=d
this.b=e},
dp7:function dp7(d,e){this.a=d
this.b=e},
dpY:function dpY(){},
dpX:function dpX(d,e){this.a=d
this.b=e},
dp9:function dp9(d,e){this.a=d
this.b=e},
dp8:function dp8(d,e){this.a=d
this.b=e},
dpv:function dpv(d){this.a=d},
dpu:function dpu(d){this.a=d},
dpt:function dpt(d,e){this.a=d
this.b=e},
doC:function doC(d,e){this.a=d
this.b=e},
doD:function doD(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
doB:function doB(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
doA:function doA(d,e,f,g,h,i,j,k,l,m){var _=this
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
dow:function dow(d){this.a=d},
dox:function dox(d,e){this.a=d
this.b=e},
dov:function dov(d,e){this.a=d
this.b=e},
doz:function doz(){},
doy:function doy(d,e){this.a=d
this.b=e},
dpG:function dpG(d){this.a=d},
dpI:function dpI(d,e){this.a=d
this.b=e},
dpH:function dpH(d,e){this.a=d
this.b=e},
dpD:function dpD(d,e){this.a=d
this.b=e},
dq_:function dq_(d,e){this.a=d
this.b=e},
dpZ:function dpZ(d,e){this.a=d
this.b=e},
dpy:function dpy(d,e,f){this.a=d
this.b=e
this.c=f},
dpx:function dpx(d,e,f){this.a=d
this.b=e
this.c=f},
dpz:function dpz(d){this.a=d},
dpw:function dpw(d){this.a=d},
dpo:function dpo(d,e,f){this.a=d
this.b=e
this.c=f},
dpn:function dpn(d,e){this.a=d
this.b=e},
dqj:function dqj(d){this.a=d},
dqk:function dqk(d){this.a=d},
dql:function dql(d){this.a=d},
dqm:function dqm(d){this.a=d},
dqn:function dqn(d){this.a=d},
dos:function dos(d,e){this.a=d
this.b=e},
dot:function dot(d,e,f){this.a=d
this.b=e
this.c=f},
dor:function dor(d){this.a=d},
dou:function dou(d){this.a=d},
dpN:function dpN(d,e){this.a=d
this.b=e},
dpm:function dpm(d,e,f){this.a=d
this.b=e
this.c=f},
doE:function doE(d){this.a=d},
dq9:function dq9(){},
dqa:function dqa(){},
dqi:function dqi(d,e,f){this.a=d
this.b=e
this.c=f},
dqh:function dqh(d){this.a=d},
dqg:function dqg(d,e){this.a=d
this.b=e},
dpP:function dpP(){},
dpQ:function dpQ(d,e){this.a=d
this.b=e},
dpM:function dpM(d,e){this.a=d
this.b=e},
dpL:function dpL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dpO:function dpO(){},
dpJ:function dpJ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dpK:function dpK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
doW:function doW(d){this.a=d},
doY:function doY(d,e){this.a=d
this.b=e},
doX:function doX(d,e){this.a=d
this.b=e},
dq1:function dq1(d){this.a=d},
dq2:function dq2(d,e){this.a=d
this.b=e},
dq3:function dq3(d,e){this.a=d
this.b=e},
dq4:function dq4(d,e){this.a=d
this.b=e},
dq5:function dq5(d,e){this.a=d
this.b=e},
dq6:function dq6(){},
dq7:function dq7(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dq8:function dq8(d){this.a=d},
dq0:function dq0(d){this.a=d},
dpE:function dpE(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dpF:function dpF(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
a34:function a34(d,e){this.c=d
this.a=e},
Mr:function Mr(d,e){this.c=d
this.a=e},
arI:function arI(d,e){var _=this
_.d=d
_.e=$
_.f=e
_.r=-2
_.y=_.x=_.w=!1
_.z=0
_.Q=null
_.as=$
_.c=_.a=null},
dNz:function dNz(d,e){this.a=d
this.b=e},
dNx:function dNx(d,e){this.a=d
this.b=e},
dNS:function dNS(d){this.a=d},
dNW:function dNW(d){this.a=d},
dNX:function dNX(d,e){this.a=d
this.b=e},
dNY:function dNY(d){this.a=d},
dNZ:function dNZ(d){this.a=d},
dNy:function dNy(d){this.a=d},
dNL:function dNL(d,e){this.a=d
this.b=e},
dNN:function dNN(d){this.a=d},
dNM:function dNM(){},
dNV:function dNV(){},
dNU:function dNU(d){this.a=d},
dNR:function dNR(d){this.a=d},
dNO:function dNO(d){this.a=d},
dNP:function dNP(d){this.a=d},
dNQ:function dNQ(d){this.a=d},
dO_:function dO_(d,e){this.a=d
this.b=e},
dO0:function dO0(d){this.a=d},
dO1:function dO1(d,e,f){this.a=d
this.b=e
this.c=f},
dO2:function dO2(d){this.a=d},
dO3:function dO3(d,e){this.a=d
this.b=e},
dNK:function dNK(d,e,f){this.a=d
this.b=e
this.c=f},
dNF:function dNF(d,e){this.a=d
this.b=e},
dNG:function dNG(d){this.a=d},
dNC:function dNC(){},
dND:function dND(d,e,f){this.a=d
this.b=e
this.c=f},
dNB:function dNB(d,e,f){this.a=d
this.b=e
this.c=f},
dNE:function dNE(d,e,f){this.a=d
this.b=e
this.c=f},
dNJ:function dNJ(){},
dNT:function dNT(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dNI:function dNI(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dNH:function dNH(d){this.a=d},
dNA:function dNA(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
asc:function asc(){},
au3:function au3(){},
aua:function aua(){},
aHu:function aHu(d,e,f,g){var _=this
_.dM$=d
_.aL$=e
_.e2$=f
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
aZ2:function aZ2(){},
aCT:function aCT(d,e,f){this.e=d
this.c=e
this.a=f},
all:function all(d,e,f,g,h){var _=this
_.Y=d
_.aE=e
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
aJp:function aJp(d,e){this.c=d
this.a=e},
b_Q:function b_Q(d,e,f){var _=this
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
Vq(d,e,f){return C.f4J(d,e,f)},
f4J(a5,a6,a7){var w=0,v=A.m(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Vq=A.i(function(a8,a9){if(a8===1){s.push(a9)
w=t}for(;;)switch(w){case 0:a2=Bc.b7a()
if(a2==null){u=I.bd
w=1
break}i=A.a([],x.J)
h=B.b.p(a5)
g=h.length!==0
if(g)i.push(new A.W("item_key",h))
if(g)i.push(new A.W("chave",h))
h=B.b.p(a6)
if(h.length!==0)i.push(new A.W("lei_slug",h))
h=i.length
w=h===0?3:4
break
case 3:t=6
r=A.a([],x.t)
i=x.P
h=a7>0
g=a7>0
f=a7-1
case 9:if(!(!g||J.al(r)<a7)){w=10
break}e=a2.a1("mapas_conteudo").jW(0)
d=J.al(r)
w=11
return A.b(e.cP(d,h&&J.al(r)+999>=a7?f:J.al(r)+999).aw(0,B.et),$async$Vq)
case 11:q=a9
p=J.du(q,i)
if(J.al(p)===0){w=10
break}J.ea(r,p)
if(J.al(p)<1000){w=10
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
u=I.bd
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
e=a2.a1("mapas_conteudo").jW(0).a8(m,l)
w=19
return A.b(e.c0(f?a7:1000).aw(0,B.bc),$async$Vq)
case 19:k=a9
j=J.du(k,g)
if(!J.bA(j)){e=j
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
case 18:case 13:i.length===h||(0,A.L)(i),++a1
w=12
break
case 14:u=I.bd
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Vq,v)}},D,E,K,A_,Bc,A0,M,Af,A1,P,H,Bd,F,A2,Be,Ag,Bf,Bg,Ah,Bh,Bi,V,Bj,Ai,Bk,Bl,Aj,Bm,Bn,Ak,Bo,Bp,Al,Bq,Br,Am,Bs,Bt,Bu,Bv,Bw,Bx,By,Bz,An,BA,I,BB,Ao,BC,BD,BE
J=c[1]
A=c[0]
B=c[2]
Ap=c[930]
Aq=c[790]
Ar=c[791]
As=c[477]
At=c[261]
Au=c[935]
Q=c[921]
A3=c[705]
Av=c[706]
A4=c[802]
Aw=c[576]
Ax=c[363]
Ay=c[593]
Az=c[918]
AA=c[885]
AB=c[559]
AC=c[914]
AD=c[539]
AE=c[542]
AF=c[590]
L=c[878]
AG=c[429]
AH=c[931]
AI=c[744]
AJ=c[690]
A5=c[881]
R=c[319]
AK=c[514]
AL=c[923]
AM=c[552]
A6=c[315]
AN=c[927]
A7=c[290]
AO=c[252]
A8=c[595]
AP=c[599]
AQ=c[397]
AR=c[868]
AS=c[682]
AT=c[362]
AU=c[701]
A9=c[732]
W=c[453]
X=c[352]
AV=c[938]
Aa=c[872]
S=c[498]
AW=c[445]
AX=c[817]
AY=c[929]
AZ=c[414]
Ab=c[415]
B_=c[585]
T=c[852]
B0=c[936]
Y=c[876]
B1=c[560]
B2=c[910]
U=c[584]
N=c[849]
B3=c[497]
B4=c[681]
Ac=c[506]
B5=c[703]
G=c[298]
B6=c[832]
B7=c[840]
Ad=c[798]
O=c[523]
B8=c[920]
B9=c[743]
Z=c[356]
Ae=c[505]
Ba=c[622]
Bb=c[915]
C=a.updateHolder(c[7],C)
D=c[907]
E=c[155]
K=c[916]
A_=c[287]
Bc=c[283]
A0=c[793]
M=c[182]
Af=c[913]
A1=c[409]
P=c[227]
H=c[909]
Bd=c[937]
F=c[538]
A2=c[571]
Be=c[224]
Ag=c[934]
Bf=c[596]
Bg=c[474]
Ah=c[475]
Bh=c[908]
Bi=c[924]
V=c[919]
Bj=c[328]
Ai=c[494]
Bk=c[911]
Bl=c[350]
Aj=c[331]
Bm=c[912]
Bn=c[358]
Ak=c[807]
Bo=c[367]
Bp=c[926]
Al=c[401]
Bq=c[636]
Br=c[396]
Am=c[932]
Bs=c[510]
Bt=c[933]
Bu=c[583]
Bv=c[580]
Bw=c[925]
Bx=c[645]
By=c[300]
Bz=c[240]
An=c[271]
BA=c[284]
I=c[320]
BB=c[272]
Ao=c[917]
BC=c[928]
BD=c[417]
BE=c[922]
C.Ij.prototype={
gaq(){return this.b}}
C.aEu.prototype={
wH(d){return this.c7F(d)},
c7F(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$wH=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=d.d
if(k==null||k.length===0)throw A.y(A.aW("Narra\xe7\xe3o gerada ausente para "+d.b+"."))
q=++r.b
t=4
m=r.a
w=7
return A.b(m.aR(0),$async$wH)
case 7:if(!J.E(q,r.b)){w=1
break}w=8
return A.b(A.ay_(k),$async$wH)
case 8:p=f
if(!J.E(q,r.b)){w=1
break}w=p!=null?9:11
break
case 9:w=12
return A.b(m.b30(p),$async$wH)
case 12:w=10
break
case 11:w=13
return A.b(m.Nj(k),$async$wH)
case 13:A.E1(k,!1)
case 10:w=14
return A.b(m.hC(1),$async$wH)
case 14:if(!J.E(q,r.b)){w=1
break}w=15
return A.b(m.ek(0),$async$wH)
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
return A.l($async$wH,v)},
i4(){var w=0,v=A.m(x.H),u=this
var $async$i4=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.aR(0),$async$i4)
case 2:return A.k(null,v)}})
return A.l($async$i4,v)},
m9(){var w=0,v=A.m(x.H),u=this
var $async$m9=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.m(),$async$m9)
case 2:return A.k(null,v)}})
return A.l($async$m9,v)}}
C.axs.prototype={
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.w
if(o===0)w=0
else if(q.c){o=(q.r+1)/o
w=o}else{o=q.f?1:0
w=o}v=q.c||q.e
o=A.r(999)
if(v){u=A.bd(B.f,D.KM,B.CY,p,D.bBr,p,p,q.y,B.W,p,A.il(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.o2,p),"Bloco anterior",B.dH)
t=q.d
s=t?"Pausar narra\xe7\xe3o":"Continuar narra\xe7\xe3o"
r=A.il(p,D.d4,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.o2,p)
u=new A.cT(B.b1,B.v,B.h,A.G(A.a([u,A.bd(B.f,D.aJg,p,p,A.an(t?Bg.Pi:Ah.mv,p,p,p,p,22),p,D.aAk,q.x,B.W,p,r,s,B.dH),A.bd(B.f,D.KM,B.CY,p,D.bAa,p,p,q.z,B.W,p,A.il(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.o2,p),"Pr\xf3ximo bloco",B.dH),A.bd(B.f,D.KM,B.CY,p,D.bxH,p,p,q.Q,B.W,p,A.il(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.o2,p),"Parar narra\xe7\xe3o",B.dH)],x.p),B.i,p,B.ap,B.F,0,p),p)}else{u=A.c7(D.d4,p,p,p,p,B.f,p,Bh.od,B.a0Y,p,new A.bk(A.r(12),B.A),p,p,p)
u=new A.cT(B.b1,B.v,B.h,R.di(D.bzo,D.aAk,A.d(q.f?"Ouvir de novo":"Ouvir mapa",p,1,p,p,p,B.bl,p,p,p),q.x,u),p)}return A.b4(!1,B.H,!0,o,new A.aa(p,52,new A.aL(B.Q,p,B.X,B.u,A.a([A.cM(0,A.aO(u,p,p,p),p,0,0,0),A.ba(0,A.fZ(D.aVu,D.aIo,p,p,3,B.k.K(w,0,1),D.aCS),p,p,0,0,p,p)],x.p),p),p),B.h,B.ZO,0,D.flx,p,p,p,p,B.T)}}
C.ail.prototype={
J(){return new C.aNs(null,null)}}
C.aNs.prototype={
a2(){var w,v,u=this,t=null
u.a7()
w=A.bJ(t,D.b4T,t,1,t,u)
u.d!==$&&A.bR()
u.d=w
v=B.k.K(u.a.e*0.16,0,0.55)
w=A.ds(new A.cz(v,v+0.42,B.dC),w,t)
u.e!==$&&A.bR()
u.e=w},
aj(){var w,v,u=this
u.b6()
if(u.f)return
u.f=!0
w=u.c
w.toString
w=A.ad(w,B.al,x.w).w
v=u.d
if(w.ax){v===$&&A.e()
v.sB(0,1)}else{v===$&&A.e()
v.ca(0)}},
m(){var w=this.d
w===$&&A.e()
w.m()
this.b98()},
A(d){var w=this.a.c,v=this.e
v===$&&A.e()
return A.cR(v,new C.c5n(this,w),null,null)}}
C.aqR.prototype={
J(){return new C.b1Y(null,null)}}
C.b1Y.prototype={
a2(){var w,v=this
v.a7()
w=A.bJ(null,D.b4Q,null,1,null,v)
v.d!==$&&A.bR()
v.d=w},
aj(){var w,v,u=this
u.b6()
if(u.e)return
u.e=!0
w=u.c
w.toString
w=A.ad(w,B.al,x.w).w
v=u.d
if(w.ax){v===$&&A.e()
v.sB(0,0.35)}else{v===$&&A.e()
v.hS(0)}},
m(){var w=this.d
w===$&&A.e()
w.m()
this.bbq()},
A(d){var w=null,v=this.d
v===$&&A.e()
return new A.dR(!0,new A.ew(!0,new A.da(A.cR(v,new C.dKc(this),w,w),w),w),w)}}
C.a1d.prototype={
J(){return new C.b2z(null,null)}}
C.b2z.prototype={
a2(){var w,v=this
v.a7()
w=A.bJ(null,D.b5k,null,1,null,v)
v.d!==$&&A.bR()
v.d=w},
aj(){var w,v=this
v.b6()
w=v.c
w.toString
if(A.ad(w,B.al,x.w).w.ax){w=v.d
w===$&&A.e()
w.aR(0)
w.sB(0,1)
v.e=!1
return}if(v.e)return
v.e=!0
w=v.d
w===$&&A.e()
w.kb(0,0)},
m(){var w=this.d
w===$&&A.e()
w.m()
this.bbC()},
A(d){var w=null,v=A.ad(d,B.al,x.w).w,u=this.d
u===$&&A.e()
return new A.ew(!0,new A.da(new A.aa(32,32,A.cR(u,new C.dLQ(this,v.ax),w,w),w),w),w)}}
C.aVi.prototype={
ah(d,e){var w,v,u,t,s,r,q=this,p=new A.q(e.a/2,e.b/2)
if(q.e){$.as()
w=A.aD()
w.r=q.d.j(0.32).gB(0)
w.b=B.aB
w.c=2
d.aX(p,11,w)
return}w=q.c
if(w<=0)return
for(v=q.b,u=q.d,t=0;t<2;++t){s=B.k.a3(v+D.cyY[t],1)
$.as()
r=new A.cI(B.aH,B.az,B.aQ,B.aS,B.aJ)
r.r=u.j((1-s)*0.55*w).gB(0)
r.b=B.aB
r.c=1.7
d.aX(p,5+10*s,r)}},
bl(d){var w=this
return d.b!==w.b||d.c!==w.c||!d.d.u(0,w.d)||d.e!==w.e}}
C.iL.prototype={}
C.pT.prototype={}
C.jd.prototype={
gaq(){return this.f}}
C.aQW.prototype={
ah(d,e){var w,v,u
$.as()
w=A.aD()
w.r=D.df.gB(0)
w.c=2
w.d=B.b7
for(v=e.b,u=0;u<v;){d.bR(new A.q(1,u),new A.q(1,u+3),w)
u+=8}},
bl(d){return!1}}
C.b_p.prototype={
ah(d,e){var w,v,u,t,s,r,q
$.as()
w=A.aD()
w.r=D.df.gB(0)
w.c=2
w.d=B.b7
w.b=B.aB
for(v=e.a,u=v-5,t=e.b,s=t/2,r=0;r<u;){d.bR(new A.q(r,s),new A.q(r+3,s),w)
r+=7}q=new A.bj($.as().r,B.a7,null,null,A.a([],x.gr))
u=v-6
q.I(new A.c6(u,1))
q.I(new A.aY(v,s))
q.I(new A.aY(u,t-1))
d.b0(q,w)},
bl(d){return!1}}
C.aPU.prototype={
A(d){return A.db(new C.ccK(this))}}
C.b34.prototype={
ah(d,e){var w,v,u,t,s,r,q,p,o,n,m
$.as()
w=A.aD()
w.r=D.df.gB(0)
w.b=B.aB
w.c=2
w.d=B.b7
v=new C.dMy(d,w)
u=e.a
t=u/2
s=e.b
r=s*0.52
v.$2(new A.q(t,0),new A.q(t,r))
q=x.n
p=this.c===1?A.a([t],q):A.a([u*0.25,u*0.75],q)
if(p.length>1)v.$2(new A.q(B.c.gM(p),r),new A.q(B.c.gam(p),r))
for(u=p.length,q=s-4,o=0;o<p.length;p.length===u||(0,A.L)(p),++o){n=p[o]
v.$2(new A.q(n,r),new A.q(n,s))
m=new A.cI(B.aH,B.az,B.aQ,B.aS,B.aJ)
m.r=H.jk.gB(0)
d.aX(new A.q(n,q),6,m)
m=new A.cI(B.aH,B.az,B.aQ,B.aS,B.aJ)
m.r=D.df.gB(0)
m.c=1.4
m.b=B.aB
d.aX(new A.q(n,q),6,m)}},
bl(d){return!d.b.u(0,this.b)||d.c!==this.c}}
C.akx.prototype={
J(){return new C.aky(A.a([],x.f7),new A.ci(null,x.C))}}
C.aky.prototype={
aeP(){$.aM.p1$.push(new C.cj1(this))},
aIc(d){this.l(new C.cj2(this,d))
this.aeP()},
bZP(){this.l(new C.cj3(this))
this.aeP()},
bP4(){this.l(B.c.gzO(this.d))
this.aeP()},
aki(d,e,f){var w=null,v=A.r(14),u=A.ai(D.d4,1.2)
return A.w(w,A.x(A.a([A.d(d.toUpperCase(),w,w,w,w,w,D.axx,w,w,w),B.ez,A.d(e,w,w,w,w,w,D.e8g,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.u(B.f,w,u,v,w,w,B.l),w,w,w,w,B.af,w,w,w)},
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="pergunta",l=o.a,k=l.d.length,j=o.d,i=j.length,h=x.p
l=A.a([o.aki("Entrada",l.c,l.f)],h)
w=0
for(;;){if(!(w<i&&w<k))break
v=w+1
u=j[w]?"Sim":"N\xe3o"
t=J.t(o.a.d[w],m)
t=t==null?n:B.b.p(J.a0(t))
if(t==null)t=""
s=j[w]
r=o.a
if(s){s=J.t(r.d[w],"seSim")
s=s==null?n:B.b.p(J.a0(s))
if(s==null)s=""}else{s=J.t(r.d[w],"seNao")
s=s==null?n:B.b.p(J.a0(s))
if(s==null)s=""}r=J.t(o.a.d[w],"base")
r=r==null?n:B.b.p(J.a0(r))
if((r==null?"":r).length===0)r=""
else{r=J.t(o.a.d[w],"base")
r=r==null?n:B.b.p(J.a0(r))
r="\nBase: "+(r==null?"":r)}B.c.v(l,A.a([D.Sl,o.aki("Decis\xe3o "+v+" - "+u,t+"\n"+s+r,o.a.f)],h))
w=v}j=i<k
u=o.e
if(j){t=A.ad(d,B.al,x.w).w.ax?B.a_:B.eI
s=A.r(14)
r=A.ai(D.df,1.6)
q=A.d("DECIS\xc3O "+(i+1)+" DE "+k,n,n,n,n,n,D.axx,n,n,n)
p=k===0?0:i/k
B.c.v(l,A.a([D.Sl,new A.hr(new A.fc(A.w(n,A.x(A.a([q,B.Z,A.fZ(D.aUb,A.r(999),n,n,7,p,D.aCR),B.a8,A.d(C.e4(J.t(o.a.d[i],m)),n,n,n,n,n,D.e7j,n,n,n),B.J,A.G(A.a([A.a1(R.di(B2.nV,n,D.epe,new C.cj4(o),A.c7(D.d4,n,n,n,n,n,n,D.TI,n,n,n,n,n,n)),1),B.U,A.a1(R.di(B.hA,n,D.exd,new C.cj5(o),A.c7(B.f,n,n,n,n,D.df,n,D.TI,n,n,n,D.aIO,n,n)),1)],h),B.i,n,B.d,B.e,0,n)],h),B.as,n,B.d,B.e,0,B.j),B.h,n,n,new A.u(B.f,n,r,s,n,n,B.l),n,n,new A.z(i,x.ac),n,B.e5,n,n,n),t,n,B.aw,B.ad,new C.cj6(),A.hV(),n),u)],h))}else B.c.v(l,A.a([D.Sl,new A.hr(o.aki("Resultado",o.a.e,D.d4),u),B.J,A.fw(D.bzC,n,D.esO,o.gbP3(),A.h7(n,n,n,n,n,n,n,n,n,D.d4,n,n,B.ju,n,n,D.aIM,n,n,n,n))],h))
if(i>0&&j)B.c.v(l,A.a([B.a8,A.nc(D.bzY,n,D.ero,o.gbZO(),A.i2(n,n,n,n,n,n,n,n,n,n,n,D.d4,n,n,n,n,n,n,n,n,n,n,n,n,n,n))],h))
return A.x(l,B.as,n,B.d,B.e,0,B.j)}}
C.am_.prototype={
a6a(d){var w=d==null?null:B.b.p(J.a0(d))
return w==null?"":w},
bEW(d){var w,v=J.t(d,"itens")
if(!x.j.b(v))return B.t
w=J.bI(v,this.gbXE(),x.N).bI(0,new C.cvt())
w=A.I(w,w.$ti.i("N.E"))
return w},
bQR(d,e){var w=null,v=new C.cvw(),u=A.r(999),t=A.ai(D.d4.j(0.35),1)
return new A.bM(B.a2,w,w,new A.cT(B.b1,B.a2,B.h,A.w(w,A.G(A.a([v.$2(B.hY,"Mapa"),B.U,v.$2(B.fx,""+d+" ramos"),B.U,v.$2(Ak.yO,""+e+" elementos")],x.p),B.i,w,B.d,B.F,0,w),B.h,w,w,new A.u(D.aWr,w,t,u,w,w,B.l),w,w,D.fhS,w,Ae.nH,w,w,w),w),w)},
bDd(d,e){var w,v=J.Q(d)
if(!J.E(v.h(d,"aprofundamento"),!0))return H.ada[B.m.a3(e,6)]
w=this.a6a(v.h(d,"titulo")).toLowerCase()
if(B.b.k(w,"destaques"))return Ak.yO
if(B.b.k(w,"rota"))return Bo.lv
if(B.b.k(w,"palavras"))return B.a4l
if(B.b.k(w,"revis\xe3o")||B.b.k(w,"revisao"))return B.co
return B.fx},
bHa(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.f[a2],i=J.Q(j),h=l.a6a(i.h(j,"titulo")),g=C.VA(j),f=C.e4C(j),e=l.bEW(j),d=l.a6a(i.h(j,"nota")),a0=J.E(i.h(j,"aprofundamento"),!0)
i=g.length
w=i===0
v=h+". "
v=w?v+f:v+g+". "+f
u=A.r(12)
t=A.r(8)
t=A.w(k,A.d(h,k,k,k,k,k,B_.J4,k,k,k),B.h,k,k,new A.u(D.df,k,k,t,k,k,B.l),k,k,k,k,AX.yi,k,k,k)
s=l.bDd(j,a2)
r=x.p
s=A.a([A.G(A.a([new A.bU(1,B.ar,t,k),B.ag,new A.B(Br.mi,A.an(s,a0?D.d4:D.df,k,k,k,22),k)],r),B.n,k,B.d,B.e,0,k)],r)
if(!w)B.c.v(s,A.a([O.f6,A.d(g,new A.z("palavra-chave-ramo-"+a2,x.O),k,k,k,k,A.ae(k,k,D.d4,k,k,k,k,k,k,k,k,i>24?20:24,k,k,B.q,k,1.12,!0,k,k,k,k,k,k,k,k),k,k,k)],r))
s.push(B.ai)
s.push(A.d(f,k,k,k,k,k,D.eaH,k,k,k))
s.push(B.Z)
if(l.Q===a2){i=A.a([],r)
for(w=e.length,t=x.R,q=0;q<e.length;e.length===w||(0,A.L)(e),++q){p=e[q]
o=B.b.cc(p,":")
if(o>2&&o<=34){n=B.b.Z(p,0,o)
m=B.b.p(B.b.az(p,o+1))
n=A.a([new A.bq(n+": ",k,k,B.a4,k,k,k,k,k,k,D.e9x),new A.bq(m,k,k,B.a4,k,k,k,k,k,k,D.ax1)],t)
n=A.eP(new A.bq(k,n,k,B.a4,k,k,k,k,k,k,k),k,k,k,k,k)}else n=A.d(p,k,k,k,k,k,D.ax1,k,k,k)
i.push(new A.B(Bk.N3,A.G(A.a([D.dmq,B.N,new A.aR(1,B.O,n,k)],r),B.n,k,B.d,B.e,0,k),k))}if(d.length!==0){w=A.r(8)
t=A.ai(D.d4,1.2)
i.push(A.w(k,new A.aL(B.Q,k,B.X,B.h,A.a([A.d(d,k,k,k,k,k,D.ef0,k,k,k),A.ba(k,A.w(k,D.dQS,B.h,k,k,new A.u(H.jk,k,k,A.r(4),k,k,B.l),k,k,k,k,AM.fu,k,k,k),k,k,0,k,-22,k)],r),k),B.h,k,k,new A.u(B.f,k,t,w,k,k,B.l),k,k,k,Aj.iO,Bm.DM,k,k,k))}B.c.v(s,i)}else{i=e.length
w=i===1?"item":"itens"
s.push(A.G(A.a([new C.a1d(a2,D.d4,k),B.bG,A.a1(A.d("Toque para o detalhe \xb7 "+i+" "+w,k,k,k,k,k,D.ayu,k,k,k),1),D.a4v],r),B.i,k,B.d,B.e,0,k))}return A.b5(k,!0,k,A.b4(!1,B.H,!0,k,A.aG(!1,u,!0,new A.b7(Al.oE,new A.B(Bq.kH,A.x(s,B.n,k,B.d,B.e,0,B.j),k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.cvu(l,a1,j),k,k,k,k,k,k,k),B.h,B.K,0,k,k,k,k,k,B.T),!1,k,k,k,k,!0,k,!1,k,k,k,k,"Toque para abrir o detalhe completo",k,k,k,k,k,k,k,v,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.cvv(l,a1,j),k,k,k,k,k,k,k,k,k,k,k,k,B.S,k)},
btm(d,e,f){if(A.ad(d,B.al,x.w).w.ax)return f
return A.fp(new C.cvs(),f,B.aw,A.cL(0,0,380+B.m.a3(e,6)*70,0,0),null,null,new A.aN(0,1,x.Y),x.i)},
A(d){return A.db(new C.cvx(this,A.a(this.e.split("\n"),x.s),d))},
gaq(){return this.c}}
C.EE.prototype={
gaq(){return this.a}}
C.aac.prototype={}
C.Bp.prototype={
q(d){return this.a},
$ibG:1}
C.LD.prototype={
J(){var w=$.az()
return new C.aqf(Af.G_,D.adk,D.d6O,B.t,B.t,B.t,D.adl,A1.zK,D.G1,D.zf,D.zg,new A.cq(B.aZ,w),new A.cq(B.aZ,w))}}
C.aqf.prototype={
ga3p(){var w=this.cy
return w==null?this.cy=AC.Rz:w},
a2(){var w=this
w.a7()
w.a.toString
w.k4=null
w.RC()},
m(){var w=this.p1,v=$.az()
w.a4$=v
w.X$=0
w=this.p2
w.a4$=v
w.X$=0
this.a_()},
gCS(){var w,v,u,t,s,r,q,p="Mat\xe9ria jur\xeddica brasileira: ",o=". Panorama geral dos institutos centrais da disciplina.",n="materias"
if(J.bA(this.d)){w=A.a([],x.A)
for(v=0;v<16;++v){u=D.cnJ[v]
t=u.a
s=E.dD(t)
w.push(new C.iL("materia:"+A.a4(s," ","-"),t,n,u.b,p+t+o,"","","",C.edK(t)))}return w}w=A.a([],x.A)
for(t=J.af(this.d);t.t();){s=t.gC(t)
r=s.a
q=E.dD(r)
w.push(new C.iL("materia:"+A.a4(q," ","-"),r,n,E.vY(s.b)+" t\xf3picos \xb7 "+s.c.length+" temas",p+r+o,"","","",r))}return w},
gaOm(){var w,v,u,t,s=A.a([],x.A)
for(w=0;w<8;++w){v=D.cqQ[w]
u=v.b
t=v.c
s.push(new C.iL("juris:"+v.a,u,"sumulas",t,"Jurisprud\xeancia brasileira: "+u+". "+t+". Use apenas entendimentos efetivamente consolidados.","","","",""))}return s},
a2W(d){var w
if(d==="materias")return this.gCS()
if(d==="sumulas")return this.gaOm()
w=J.c_(this.e,new C.dpB(d))
w=A.I(w,w.$ti.i("N.E"))
return w},
gaP8(){var w=A.I(this.gCS(),x.L)
B.c.v(w,this.e)
B.c.v(w,this.gaOm())
return w},
RC(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$RC=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.P2()
r.P1()
r.a07()
t=4
r.a.toString
p=M.dYq().bQ(new C.dpi())
r.a.toString
w=7
return A.b(A.dQ(A.a([p,C.b71().bQ(new C.dpj())],x.G),!1,x.k),$async$RC)
case 7:q=e
if(r.c==null){w=1
break}r.l(new C.dpk(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
if(r.c==null){w=1
break}r.l(new C.dpl(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$RC,v)},
a07(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$a07=A.i(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:t=4
a0=C.ewb().bQ(new C.dpb())
r.a.toString
w=7
return A.b(A.dQ(A.a([a0,C.dYV().bQ(new C.dpc())],x.cY),!1,x.v),$async$a07)
case 7:q=a8
if(r.c==null){w=1
break}a0=x.m
a1=A.I(J.t(q,0),a0)
p=a1
J.ea(p,J.t(q,1))
o=p
p=x.B
n=A.a([],p)
for(a1=o,a2=a1.length,a3=0;a3<a1.length;a1.length===a2||(0,A.L)(a1),++a3){m=a1[a3]
a4=m.r
if(a4.gbA(a4))J.b9(n,m)}l=n
k=A.J(x.N,a0)
for(n=C.avb(l),a0=n.length,a3=0;a3<n.length;n.length===a0||(0,A.L)(n),++a3){j=n[a3]
J.bC(k,j.d+"|"+j.b,j)}i=k
h=A.a([],p)
for(p=o,n=p.length,a3=0;a3<p.length;p.length===n||(0,A.L)(p),++a3){g=p[a3]
k=J.t(i,g.d+"|"+g.b)
if(k==null)k=g
J.b9(h,k)}f=h
r.l(new C.dpd(r,f))
t=2
w=6
break
case 4:t=3
a6=s.pop()
e=A.a2(a6)
d=A.ak(a6)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a07,v)},
P1(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$P1=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.k4!=null){w=1
break}t=4
q=new Bz.KU()
w=7
return A.b(q.rD(),$async$P1)
case 7:p=e
w=8
return A.b(q.Uj(p),$async$P1)
case 8:o=e
if(r.c!=null)r.l(new C.dpe(r,o))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(r.c!=null)r.l(new C.dpf(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$P1,v)},
Rm(d){return this.bFG(d)},
bFG(d){var w=0,v=A.m(x.h),u,t=2,s=[],r,q,p,o,n
var $async$Rm=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bi(),$async$Rm)
case 7:r=f
q=A.bh(J.t(r.a,d))
if(q==null||q.length===0){u=B.t
w=1
break}p=J.bI(x.j.a(B.R.bx(0,q,null)),C.eeM(),x.N).bI(0,new C.dpC())
p=A.I(p,p.$ti.i("N.E"))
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
P2(){return this.bmX()},
bmX(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$P2=A.i(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:h={}
w=3
return A.b(A.dQ(A.a([r.Rm("vj:favoritos"),r.Rm("vj:recentes"),An.HF("mapas_mentais"),C.dYw(),P.rD("resumo_mapas")],x.G),!1,x.k),$async$P2)
case 3:g=a4
f=J.Q(g)
e=x.h
d=e.a(f.h(g,0))
a0=e.a(f.h(g,1))
a1=x.cq.a(f.h(g,2))
e=x.N
l=x.P
h.a=A.J(e,l)
t=5
w=8
return A.b(A.bi(),$async$P2)
case 8:q=a4
p=A.bh(J.t(q.a,"vj:metadados"))
if(p!=null&&p.length!==0){o=B.R.bx(0,p,null)
if(x.f.b(o))h.a=J.mN(o,new C.dpg(),e,l)}t=2
w=7
break
case 5:t=4
a2=s.pop()
n=A.a2(a2)
m=A.ak(a2)
w=7
break
case 4:w=2
break
case 7:j=x.Z.a(f.h(g,3))
i=x.bQ.a(f.h(g,4))
if(r.c==null){w=1
break}r.l(new C.dph(h,r,i,j,a1,d,a0))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$P2,v)},
yJ(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$yJ=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bi(),$async$yJ)
case 6:r=e
w=7
return A.b(r.aN("String","vj:favoritos",B.R.bn(s.w,null)),$async$yJ)
case 7:o=s.x
w=8
return A.b(r.aN("String","vj:recentes",B.R.bn(A.bQ(o,0,A.cu(60,"count",x.S),A.a5(o).c).by(0),null)),$async$yJ)
case 8:w=9
return A.b(r.aN("String","vj:metadados",B.R.bn(s.Q,null)),$async$yJ)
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
return A.l($async$yJ,v)},
aL5(d,e,f,g,h,i){var w=x.N,v=A.c9(this.Q,w,x.P)
v.n(0,d,A.a7(["label",g,"categoria",f.c,"item_key",f.a,"item_label",f.b,"area",f.x,"slug",f.r,"lei_id",f.f,"tema",i,"subtema",h,"artigo",e],w,x.z))
this.Q=v},
CR(d,e,f,g,h,i){return this.bgL(d,e,f,g,h,i)},
bH5(d,e,f,g,h){return this.CR(d,e,f,g,h,"")},
bH6(d,e,f,g,h){return this.CR(d,"",e,f,g,h)},
bH4(d,e,f,g){return this.CR(d,"",e,f,"",g)},
ajW(d,e,f){return this.CR(d,"",e,f,"","")},
bgL(d,e,f,g,h,i){var w=0,v=A.m(x.H),u=this,t,s
var $async$CR=A.i(function(j,k){if(j===1)return A.j(k,v)
for(;;)switch(w){case 0:s=!B.c.k(u.w,d)
u.aL5(d,e,f,g,h,i)
u.l(new C.dp0(u,s,d))
w=2
return A.b(u.yJ(),$async$CR)
case 2:P.jw("resumo_mapas",d,!1,null,s,null)
BB.NF("mapas_mentais",d,s)
t=u.Q.h(0,d)
C.b7s(d,t==null?B.bK:t,s)
return A.k(null,v)}})
return A.l($async$CR,v)},
a3q(d,e,f,g,h){return this.bHf(d,e,f,g,h)},
bHf(d,e,f,g,h){var w=0,v=A.m(x.H),u=this,t
var $async$a3q=A.i(function(i,j){if(i===1)return A.j(j,v)
for(;;)switch(w){case 0:u.aL5(d,"",e,f,g,h)
u.l(new C.dpS(u,d))
w=2
return A.b(u.yJ(),$async$a3q)
case 2:P.jw("resumo_mapas",d,!0,null,null,null)
BA.Ak("mapas_mentais",d,0)
t=u.Q.h(0,d)
C.e4r(d,t==null?B.bK:t)
An.VF(g,1,"mapas_mentais",e.b,1)
return A.k(null,v)}})
return A.l($async$a3q,v)},
xV(d,e){return this.bet(d,e)},
ZE(d){return this.xV(d,null)},
bet(a3,a4){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$xV=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:d=++r.k2
r.p2.cn(0,B.bO)
r.l(new C.doF(r,a3,a4))
t=4
h=a3.c
w=h==="materias"?7:9
break
case 7:g={}
h=a3.x
q=C.edK(h.length===0?a3.b:h)
p=E.b6C(r.d,q)
w=p==null&&J.bA(r.d)?10:11
break
case 10:t=13
r.a.toString
w=16
return A.b(J.a5Z(M.dYq(),B.bc),$async$xV)
case 16:o=a6
if(r.c==null||!J.E(d,r.k2)){w=1
break}if(J.bT(o)){r.l(new C.doG(r,o))
p=E.b6C(r.d,q)}t=4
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
if(e==null)e=D.G1
g.a=e
w=e.length===0&&C.Dh()!=null?17:18
break
case 17:t=20
w=23
return A.b(E.avf(q).aw(0,B.bc),$async$xV)
case 23:n=a6
m=A.a([],x._)
for(h=J.af(n);h.t();){l=h.gC(h)
J.b9(m,new M.pA(l.a,l.c,D.zf))}g.a=m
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
if(r.c!=null)if(J.E(d,r.k2)){m=r.dy
m=m==null?null:m.a
m=m!==a3.a}if(m){w=1
break}r.l(new C.doH(g,r))
w=a4!=null?24:25
break
case 24:w=26
return A.b(r.O_(a4),$async$xV)
case 26:case 25:w=8
break
case 9:w=h==="sumulas"||h==="jurisprudencia"?27:29
break
case 27:if(r.c!=null)r.l(new C.doI(r))
w=28
break
case 29:r.a.toString
w=30
return A.b(C.dYf(a3).bQ(new C.doJ()),$async$xV)
case 30:i=a6
m=!0
if(r.c!=null)if(J.E(d,r.k2)){m=r.dy
m=m==null?null:m.a
m=m!==a3.a}if(m){w=1
break}r.l(new C.doK(r,i))
case 28:case 8:t=2
w=6
break
case 4:t=3
a2=s.pop()
if(r.c!=null&&J.E(d,r.k2))r.l(new C.doL(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$xV,v)},
O_(d){return this.bfc(d)},
bfc(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$O_=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:l=r.dy
if(l==null){w=1
break}q=++r.k2
r.p2.cn(0,B.bO)
r.l(new C.doM(r,d))
if(d.c.length!==0){w=1
break}t=4
o=d.a
w=7
return A.b(E.b77(C.edK(l.x.length===0?l.b:l.x),o).aw(0,B.bc),$async$O_)
case 7:p=f
n=!0
if(r.c!=null)if(J.E(q,r.k2)){n=r.fr
o=(n==null?null:n.a)!==o}else o=n
else o=n
if(o){w=1
break}r.l(new C.doN(r,p))
t=2
w=6
break
case 4:t=3
k=s.pop()
if(r.c!=null&&J.E(q,r.k2))r.l(new C.doO(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$O_,v)},
aIe(){var w,v=this;++v.k2
if(v.fr!=null){v.l(new C.dqo(v))
v.p2.cn(0,B.bO)
return}if(v.dy!=null){v.l(new C.dqp(v))
v.p2.cn(0,B.bO)
return}if(v.at!=="todos"){v.l(new C.dqq(v))
return}v.a.toString
w=v.c
w.toString
A.dt(w)},
tK(d,e,f,g,h){return this.bUu(d,e,f,g,h)},
bUt(d,e,f,g){return this.tK(d,e,f,g,"")},
aNO(d,e,f,g){return this.tK("",d,e,f,g)},
bUu(a4,a5,a6,a7,a8){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$tK=A.i(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a0=a8.length===0
a1=C.Vs(a5,a0?a7:a8+" "+a7,a6)
a2=a7.length===0
if(a2)i=a5.b
else{h=a5.b
if(a6==="tema"){g=a0?a7:a8+" \xb7 "+a7
g=h+" \xb7 "+g
i=g}else{h=h+" \xb7 Art. "+B.b.cF(a7,A.V("^art\\.?\\s*",!1,!1,!1,!1),"")
i=h}}p=i
h=A.ar(x.N)
for(g=J.af(D.pL.gcb(D.pL));g.t();){f=g.gC(g)
if(q.f.W(0,A.n(a1)+"|"+f))h.E(0,f)}if(h.a===0){g=q.k4===!1
if(g)q.a.toString}else g=!1
w=g?3:4
break
case 3:w=5
return A.b(q.RQ(),$async$tK)
case 5:w=1
break
case 4:w=6
return A.b(q.btE(h),$async$tK)
case 6:o=b0
if(o==null||q.c==null){w=1
break}e=q.f.h(0,A.n(a1)+"|"+o)
w=e!=null?7:8
break
case 7:w=9
return A.b(q.vj(e,a1,a5,p,a7,a8),$async$tK)
case 9:w=1
break
case 8:h=q.k4===!1
if(h)q.a.toString
w=h?10:11
break
case 10:w=12
return A.b(q.RQ(),$async$tK)
case 12:w=1
break
case 11:q.l(new C.dqb(q))
t=14
n=A.a([a5.e],x.s)
a2=!a2
if(a2&&a6==="tema"){a0=a0?"":', dentro de "'+a8+'"'
J.b9(n,'Foque no subt\xf3pico "'+a7+'"'+a0+".")}if(a2&&a6==="artigo")J.b9(n,"Foque no artigo "+a7+".")
if(a4.length!==0)J.b9(n,a4)
m=J.NO(n," ")
q.a.toString
w=17
return A.b(C.f9L().$5$categoria$contexto$itemKey$itemLabel$tipo(a5.c,m,a1,p,o),$async$tK)
case 17:l=b0
if(q.c==null){r=[1]
w=15
break}k=l.b==="mapa_mental"&&!q.f.W(0,l.d+"|mapa_mental")
q.l(new C.dqc(q,l,k))
w=18
return A.b(q.vj(l,a1,a5,p,a7,a8),$async$tK)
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
n.aQ(A.cZ(null,null,null,null,null,B.u,null,A.d(j instanceof C.Bp?j.a:"N\xe3o foi poss\xedvel gerar no momento.",null,null,null,null,null,null,null,null,null),null,B.kD,null,null,null,null,null,null,null,null,null,null))
r.push(16)
w=15
break
case 13:r=[2]
case 15:t=2
if(q.c!=null)q.l(new C.dqd(q))
w=r.pop()
break
case 16:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$tK,v)},
vj(d,e,f,g,h,i){return this.bfl(d,e,f,g,h,i)},
bfl(d,e,f,g,h,a0){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i
var $async$vj=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:j={}
j.a=d
m=d.r
w=m.gae(m)?3:4
break
case 3:q.l(new C.doP(q))
t=6
w=9
return A.b(C.b7_(d),$async$vj)
case 9:p=a2
if(q.c==null){r=[1]
w=7
break}if(J.bT(p)){q.l(new C.doQ(q,p))
j.a=J.a5W(p,new C.doR(j),new C.doS(p))}r.push(8)
w=7
break
case 6:t=5
i=s.pop()
o=A.a2(i)
n=A.ak(i)
r.push(8)
w=7
break
case 5:r=[2]
case 7:t=2
if(q.c!=null)q.l(new C.doT(q))
w=r.pop()
break
case 8:if(q.c==null){w=1
break}m=j.a.r
if(m.gae(m)){q.c.a0(x.q).f.aQ(D.dYQ)
w=1
break}case 4:w=10
return A.b(q.a3q(e,f,g,h,a0),$async$vj)
case 10:m=q.c
if(m==null){w=1
break}j=A.bo(new C.doU(j),null,x.H)
w=11
return A.b(A.ag(m,!1).al(j),$async$vj)
case 11:w=12
return A.b(P.rD("resumo_mapas"),$async$vj)
case 12:k=a2
if(q.c!=null)q.l(new C.doV(q,k))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$vj,v)},
btE(d){var w,v=null,u=D.pL.gc3(D.pL),t=u.hP(u,new C.dpq())
u=D.pL.gc3(D.pL)
w=u.ep(u,new C.dpr()).by(0)
u=this.c
u.toString
return A.dL(B.K,v,new C.dps(this,t,d,w),v,u,!0,!0,!0,v,v,v,!1,!1,x.N)},
aAv(d,e,f,g,h){var w,v,u,t=null,s=A.r(g?18:14),r=g?58:40,q=g?58:40,p=B.bU.j(g?0.3:0.14),o=g?A.ai(F.e2.j(0.7),1):t,n=e.b.a,m=n[3],l=n[2],k=A.w(t,A.an(m,l,t,t,t,g?32:23),B.h,t,t,new A.u(p,t,o,t,t,t,B.ac),t,q,t,t,t,t,t,r)
r=n[0]
r=A.d(r,t,1,t,t,!1,A.ae(t,t,B.f,t,t,t,t,t,t,t,t,g?19:14.5,t,t,B.q,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
q=g?5:4
p=x.p
q=A.a([new A.cT(B.b1,B.a2,B.h,r,t),new A.aa(t,q,t,t)],p)
if(g)q.push(A.d(n[1],t,2,B.y,t,t,A.ae(t,t,B.f.j(0.82),t,t,t,t,t,t,t,t,13,t,t,t,t,1.25,!0,t,t,t,t,t,t,t,t),t,t,t))
else q.push(A.d(n[1],t,3,B.IT,t,!0,AI.Jn,t,t,t))
w=A.x(q,B.n,t,B.ap,B.e,0,B.j)
r=e.a
q=x.O
v=new C.ail(g,h,f,new A.z("mapas-acessar-"+r,q))
o=g?148:96
n=g?D.c3A:t
m=g?t:D.aX6
l=g?B.bU:B.d1
l=A.ai(l,g?1.6:1)
u=g?A.a([new A.bw(0,B.am,B.bU.j(0.28),B.iu,18)],x.V):t
p=g?A.dU(s,new A.aL(B.Q,t,B.X,B.u,A.a([D.dAb,new A.B(Bb.a1x,A.x(A.a([A.G(A.a([k,B.ey,A.a1(w,1)],p),B.i,t,B.d,B.e,0,t),B.z,new A.bM(B.aE,t,t,v,t)],p),B.i,t,B.d,B.e,0,B.j),t)],p),t),B.a1,t):new A.B(D.b6R,A.G(A.a([k,Ai.wi,A.a1(w,1),B.ag,v],p),B.i,t,B.d,B.e,0,t),t)
return A.b4(!1,B.H,!0,s,A.aG(!1,s,!0,A.w(t,p,B.h,t,new A.aE(0,1/0,o,1/0),new A.u(m,t,l,s,u,n,B.l),t,t,t,t,B.W,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.dpa(d,e),t,t,t,t,t,t,t),B.h,B.K,0,new A.z("mapas-formato-"+r,q),t,t,t,t,B.T)},
RQ(){var w=0,v=A.m(x.H),u=this,t
var $async$RQ=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.dL(B.K,null,new C.dpU(),null,t,!0,!0,!1,null,null,null,!1,!1,x.H),$async$RQ)
case 2:return A.k(null,v)}})
return A.l($async$RQ,v)},
A(d){var w,v=this,u=null,t=v.dy==null,s=t&&v.fr==null&&v.at==="todos",r=A.a([t?v.bVK(d):v.bVL(d)],x.p)
if(v.k3){t=B.D.j(0.86)
w=A.r(22)
r.push(A.cM(0,new A.ft(t,!0,A.aO(A.w(u,D.b0g,B.h,u,u,new A.u(B.x,u,A.ai(B.d1,1),w,u,u,B.l),u,u,u,u,AK.pe,u,u,300),u,u,u),u),u,0,0,0))}return A.bEy(s,A.b4(!1,B.H,!0,u,new A.aL(B.Q,u,B.X,B.u,r,u),B.h,B.L,0,u,u,u,u,u,B.T),new C.dqr(v),x.K)},
bVK(d){var w,v,u=this,t=null,s=A.ad(d,B.Y,x.w).w.a.a>=1024,r=s?56:16,q=B.b.p(u.ax).length!==0,p=q?u.bQM():C.ex0(u.a2W(u.as),u.ax),o=new C.dqe(),n=u.ay9(d,s),m=s?n:n-32,l=x.p
m=A.a([new G.dd(new A.aL(B.Q,t,B.X,B.h,A.a([new A.B(new A.P(0,m,0,0),u.bl_(s),t),u.bCR(d)],l),t),t),new A.hF(new A.P(r,14,r,0),new G.dd(o.$1(u.biE()),t),t)],l)
if(q){w=p.length
v=w===1?"":"s"
m.push(new A.hF(new A.P(r,16,r,48),new G.dd(o.$1(A.x(A.a([A.d(""+w+" resultado"+v+" em mat\xe9rias, temas, constitui\xe7\xf5es, c\xf3digos, estatutos, leis e s\xfamulas",t,t,t,t,t,U.f7,t,t,t),B.z,new C.dqf(u,p).$0()],l),B.as,t,B.d,B.e,0,B.j)),t),t))}else{w=s?r:0
B.c.v(m,A.a([new A.hF(new A.P(r,20,w,0),new G.dd(o.$1(u.bSH()),t),t),new A.hF(new A.P(r,24,r,0),new G.dd(o.$1(u.bum()),t),t),new A.hF(new A.P(r,24,r,48),new G.dd(o.$1(u.bSJ()),t),t)],l))}return G.n0(t,t,t,t,t,m)},
bQM(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1="materias",a2=E.dD(a0.ax),a3=A.a([],x.A),a4=A.ar(x.N)
for(w=a0.gaP8(),v=w.length,u=0;u<w.length;w.length===v||(0,A.L)(w),++u){t=w[u]
s=E.dD(t.b+" "+t.d)
if(A.df(s,a2,0)&&a4.E(0,t.a))a3.push(t)}for(w=J.af(a0.d);w.t();){v=w.gC(w)
for(s=v.c,r=s.length,q=v.a,p="T\xf3pico \xb7 "+q+" \xb7 ",o="Mat\xe9ria jur\xeddica brasileira: "+q+'. Foque no subt\xf3pico "',n="Tema \xb7 "+q+" \xb7 ",u=0;u<s.length;s.length===r||(0,A.L)(s),++u){m=s[u]
l=m.a
k=E.dD(l)
if(A.df(k,a2,0)){t=B.c.eW(a0.gCS(),new C.dpV(v),new C.dpW(v,m))
j=t.a+"|"+l
if(a4.E(0,j))a3.push(new C.iL(j,l,a1,n+m.b+" subtemas",t.e,"","","",q))}for(k=m.c,i=k.length,h=p+l,g=0;g<k.length;k.length===i||(0,A.L)(k),++g){f=k[g]
e=f.b
d=E.dD(e)
if(!A.df(d,a2,0))continue
j="subtema:"+f.a
if(a4.E(0,j))a3.push(new C.iL(j,e,a1,h,o+e+'", dentro de "'+l+'".',"","","",q))
if(a3.length>=100)return a3}}}return A.bQ(a3,0,A.cu(100,"count",x.S),x.L).by(0)},
bCR(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="PlayfairDisplay",d=x.w,a0=A.ad(a2,B.Y,d).w.a.a>=1024,a1=a0?0:A.ad(a2,B.bz,d).w.r.b
d=this.ay9(a2,a0)
w=A.cM(0,new A.qG(A.e1("assets/images/praticar/mapas-mentais-hero.webp",D.WL,f,1080,f,f,new C.dpA(),!1,B.b4,B.b2,!0,f,f,f,f,f),D.WL,!0,f),f,0,0,0)
v=a0?56:16
u=a0?16:14+a1
t=a0?56:16
s=a0?14:18
r=a0?8:14
q=a0?25:28
p=x.g5
q=A.d("Mapas",f,f,f,f,f,A.ae(f,f,B.f,f,f,f,f,f,e,f,f,q,f,f,B.q,f,1.02,!0,f,f,f,f,f,A.a([new A.eW(B.D,B.G,8)],p),f,f),f,f,f)
o=a0?27:30
p=A.d("Mentais",f,f,f,f,f,A.ae(f,f,A.dB(4290807036),f,f,f,f,f,e,f,f,o,B.bF,f,B.q,f,1.02,!0,f,f,f,f,f,A.a([new A.eW(A.dB(2796049911),B.G,14)],p),f,f),f,f,f)
o=a0?5:8
n=x.p
m=A.G(A.a([A.w(f,f,B.h,f,f,new A.u(f,f,f,A.r(999),f,D.c4Q,B.l),f,f,f,f,f,f,f,3),Av.j2,D.bbu],n),B.as,f,B.d,B.e,0,f)
l=a0?8:9
k=this.r
if(k==null)j="Contando mapas mentais..."
else j=k===1?"1 mapa mental dispon\xedvel":E.vY(k)+" mapas mentais dispon\xedveis"
i=B.D.j(0.48)
h=A.r(999)
g=A.ai(F.e2.j(0.58),1)
return A.w(f,new A.aL(B.Q,f,B.X,B.u,A.a([w,D.dA4,D.dAE,A.cM(0,new A.B(new A.P(v,u,t,s),A.x(A.a([new A.dN(this.gaId(),"Voltar",f),new A.aa(f,r,f,f),q,p,new A.aa(f,o,f,f),new A.qa(m,f),new A.aa(f,l,f,f),A.b5(f,f,f,new A.ew(!0,new A.bM(B.a2,f,f,new A.b7(B.XB,new A.cT(B.b1,B.a2,B.h,A.w(f,A.G(A.a([D.bz_,B.j1,A.d(j,f,1,f,f,f,D.e5n,f,f,f)],n),B.i,f,B.d,B.F,0,f),B.h,f,f,new A.u(i,f,g,h,B.a9K,f,B.l),f,f,D.fgF,f,Ae.nH,f,f,f),f),f),f),f),!1,f,f,f,f,!1,f,!1,f,f,f,f,f,f,f,f,f,f,f,f,j,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.S,f),B.bJ],n),B.n,f,B.d,B.e,0,B.j),f),f,0,0,0)],n),f),B.a1,f,f,D.aK4,f,d,D.fgg,f,f,f,f,f)},
ay9(d,e){var w,v,u=e?0:A.ad(d,B.bz,x.w).w.r.b,t=A.bN(d,B.br)
t=t==null?null:t.gbX()
w=(t==null?B.aM:t).b2(0,10)/10
v=w>1?B.k.K((w-1)*160,0,110):0
return(e?225:250+u)+v},
biE(){var w=this,v=null,u=A.r(26),t=A.ai(B.d1,1)
return A.w(v,A.G(A.a([w.a_k(B.d7,"Favoritos",new C.dp1(w)),w.a_k(B.e7,"Recentes",new C.dp2(w)),w.a_k(B.dV,"Sugeridos",new C.dp3(w)),w.a_k(AT.ij,"Sobre",new C.dp4(w))],x.p),B.i,v,B.d,B.e,0,v),B.h,v,v,new A.u(B.x,v,t,u,v,v,B.l),v,v,D.fdH,v,D.b9z,v,v,v)},
a_k(d,e,f){var w=null
return A.a1(A.b4(!1,B.H,!0,A.r(18),A.aG(!1,A.r(18),!0,new A.B(D.b9g,A.x(A.a([A.an(d,F.e2,w,w,w,22),Z.h_,A.d(e.toUpperCase(),w,1,B.y,w,w,D.eg4,w,w,w)],x.p),B.i,w,B.d,B.F,0,B.j),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,B.K,0,w,w,w,w,w,B.T),1)},
bl_(d){var w=this,v=null,u=w.ajX(w.p1,"Pesquisar mat\xe9ria, c\xf3digo, tema de mapas mentais...",new C.dp6(w),w.ax),t=d?B.cM:B.fp,s=d?B.uG:B.yo,r=x.p
return A.w(v,new A.aL(B.Q,v,B.X,B.u,A.a([A0.asa,new A.B(s,d?A.G(A.a([D.bc4,B.ey,new A.aa(520,v,u,v)],r),B.i,v,B.d,B.e,0,v):A.x(A.a([D.enH,B.Z,u],r),B.i,v,B.d,B.e,0,B.j),v)],r),v),B.a1,v,v,new A.u(v,v,v,t,v,B.z5,B.l),v,v,D.fgf,v,v,v,v,v)},
ajX(d,e,f,g){var w=null,v=A.r(999),u=A.ai(B.f.j(0.15),1),t=A.ae(w,w,B.f.j(0.72),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),s=A.w(w,Aq.vc,B.h,w,w,D.XR,w,40,w,B.dS,w,w,w,40)
return A.w(w,A.d2(w,B.t,!1,w,!0,B.u,w,A.d4(),d,w,w,w,w,w,2,A.er(w,B.jU,w,D.b5R,w,w,"",w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,t,e,w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,s,w,w,w,w,w,w,g.length===0?w:A.bd(w,w,w,w,A.an(B.cQ,B.f.j(0.72),w,w,w,18),w,w,new C.dp7(d,f),w,w,w,"Limpar busca",w),w,w,w,w,w,w),B.E,!0,w,w,!0,w,!1,w,B.aT,w,w,w,w,w,w,w,60,w,1,w,w,!1,"\u2022",w,f,w,w,w,!1,w,w,!1,w,!0,w,B.ao,w,w,w,w,w,w,w,w,w,w,w,B.l4,!0,B.ah,w,B.b0,w,w,w,w),B.h,w,w,new A.u(Ar.qw,w,u,v,w,w,B.l),w,60,D.fiP,w,w,w,w,w)},
anb(d){var w=null
return new A.B(B.cP,A.G(A.a([A.w(w,w,B.h,w,w,new A.u(B.bU,w,w,A.r(999),w,w,B.l),w,20,w,w,w,w,w,4),B.N,A.a1(A.d(d.toUpperCase(),w,1,B.y,w,w,B.UD,w,w,w),1)],x.p),B.i,w,B.d,B.e,0,w),w)},
bSH(){var w,v=this,u=null,t=v.gCS(),s=v.c
s.toString
s=A.ad(s,B.Y,x.w).w
w=v.anb("\xc1reas do Direito")
s=s.a.a>=1024?0:16
return A.x(A.a([w,B.z,new A.aa(u,164,A6.h_(!0,180,u,new C.dpX(v,t),t.length,u,new A.P(0,0,s,0),B.er,u,B.a9,new C.dpY(),!1),u)],x.p),B.n,u,B.d,B.e,0,B.j)},
bma(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=D.FF[B.m.a3(e,8)],i=l.c
i.toString
i=A.ad(i,B.Y,x.w).w
w=d.a
v=B.c.k(l.w,w)
u=A.r(18)
i=i.a.a>=1024?176:148
t=A.r(18)
s=A.ai(j.j(0.42),1)
r=A.a([j.j(0.42),D.aZQ,D.aZl],x.W)
q=A.ba(k,A.an(l.QW(d),j.j(0.16),k,k,k,86),k,k,k,-14,8,k)
p=j.j(0.22)
o=A.r(12)
n=A.ai(j.j(0.45),1)
o=A.w(k,A.an(l.QW(d),j,k,k,k,21),B.h,k,k,new A.u(p,k,n,o,k,k,B.l),k,38,k,k,k,k,k,38)
p=v?"Remover dos favoritos":"Favoritar \xe1rea"
n=v?L.mm:B.d7
m=x.p
return A.b4(!1,B.H,!0,k,A.aG(!1,u,!0,A.w(k,new A.aL(B.Q,k,B.X,B.u,A.a([q,new A.B(B.b9,A.x(A.a([A.G(A.a([o,B.bJ,A.bd(k,k,k,k,A.an(n,v?F.e2:B.a6,k,k,k,18),k,k,new C.dp8(l,d),k,k,k,p,B.dH)],m),B.i,k,B.d,B.e,0,k),B.bJ,A.d(C.eeH(d.b),k,2,B.y,k,k,D.efx,k,k,k),B.aa,A.d(d.d,k,2,B.y,k,k,N.B2,k,k,k)],m),B.n,k,B.d,B.e,0,B.j),k)],m),k),B.a1,k,k,new A.u(k,k,s,t,K.a9H,new A.b1(B.aN,B.b5,B.P,r,B.dM,k),B.l),k,k,k,k,k,k,k,i),k,!0,k,k,k,k,new A.z("mapas-area-carrossel-"+w,x.O),k,k,k,k,k,k,new C.dp9(l,d),k,k,k,k,k,k,k),B.h,B.K,0,k,k,k,k,k,B.T)},
bum(){return A.x(A.a([this.anb("Explorar Cat\xe1logo"),B.z,A.db(new C.dpv(this))],x.p),B.n,null,B.d,B.e,0,B.j)},
ZA(d){return this.bdO(d)},
bdO(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o,n
var $async$ZA=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:n={}
u.l(new C.doC(u,d))
t=d.a
s=u.a2W(t)
r=D.H3.h(0,t)
if(r==null)r="Cat\xe1logo"
if(t==="sumulas")q=s.length===1?"tema":"temas"
else q=s.length===1?"lei":"leis"
n.a=""
t=$.az()
p=new A.cq(B.aZ,t)
o=u.c
o.toString
w=2
return A.b(A.dL(B.L,null,new C.doD(n,u,s,d,r,q,p),A9.qk,o,!0,!0,!0,AG.dO,null,null,!1,!0,x.H),$async$ZA)
case 2:p.a4$=t
p.X$=0
return A.k(null,v)}})
return A.l($async$ZA,v)},
bGf(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=D.FF[B.m.a3(e,8)],k=d.a,j=B.c.k(n.w,k),i=n.f.W(0,k),h=J.dr(n.ga3p())
h=h.ep(h,new C.dpG(d))
w=h.gD(h)
h=A.r(16)
v=x.O
u=A.r(16)
t=A.ai(B.d1,1)
s=A.an(n.QW(d),l,new A.z("mapas-explorar-icone-"+k,v),m,m,27)
r=x.p
q=A.a([A.d(d.b,m,2,B.y,m,m,Aw.B6,m,m,m)],r)
p=d.d
if(p.length!==0){if(!(w===0)){o=w===1?"":"s"
o=p+" \xb7 "+w+" conclu\xeddo"+o
p=o}q.push(A.d(p,m,1,B.y,m,m,T.mZ,m,m,m))}s=A.a([new A.aa(44,44,s,m),B.U,A.a1(A.x(q,B.n,m,B.ap,B.e,0,B.j),1)],r)
if(i)s.push(D.do9)
r=j?"Remover dos favoritos":"Favoritar"
q=j?L.mm:B.d7
s.push(A.bd(m,m,m,m,A.an(q,j?F.e2:B.a6,m,m,m,18),m,m,new C.dpH(n,d),m,m,m,r,B.dH))
s.push(N.EY)
return A.b4(!1,B.H,!0,h,A.aG(!1,m,!0,A.w(m,A.G(s,B.i,m,B.d,B.e,0,m),B.h,m,AB.KS,new A.u(m,m,t,u,m,m,B.l),m,m,m,m,Ao.Ne,m,m,m),m,!0,m,m,m,m,new A.z("mapas-explorar-item-"+k,v),m,m,m,m,m,m,new C.dpI(n,d),m,m,m,m,m,m,m),B.a1,B.x,0,m,m,m,m,m,B.T)},
aHR(d,e){var w=null,v=D.FF[B.m.a3(e,8)],u=x.p
return A.aG(!1,w,!0,A.w(w,A.G(A.a([A.an(this.QW(d),v,w,w,w,24),B.cd,A.a1(A.x(A.a([A.d(C.eeH(d.b),w,1,B.y,w,w,B3.ea,w,w,w),A.d(d.d,w,1,B.y,w,w,B.by,w,w,w)],u),B.n,w,B.ap,B.e,0,B.j),1),B.U,A.an(B.bY,B.f.j(0.42),w,w,w,16)],u),B.i,w,B.d,B.e,0,w),B.h,w,B.i7,w,w,w,w,w,Az.a1i,w,w,w),w,!0,w,w,w,w,new A.z("mapas-area-lista-"+d.a,x.O),w,w,w,w,w,w,new C.dpD(this,d),w,w,w,w,w,w,w)},
bSJ(){var w=this.gCS()
return A.x(A.a([this.anb("\xc1reas do Direito"),B.z,A.db(new C.dq_(this,w))],x.p),B.n,null,B.d,B.e,0,B.j)},
aFw(d,e){var w,v,u,t=this,s=null
if(d.length===0)return t.a1o("Nenhum item encontrado. Tente alterar o termo de busca ou navegar por outras categorias.")
w=x.p
v=A.a([A.db(new C.dpy(t,A.bQ(d,0,A.cu(t.ch,"count",x.S),A.a5(d).c).by(0),e))],w)
if(d.length>t.ch){u=A.h7(s,s,s,s,s,s,s,s,s,B.f,s,s,B.ju,s,s,V.oC,s,s,s,s)
B.c.v(v,A.a([B.J,A.f2(A.d("Carregar mais itens ("+(d.length-t.ch)+" restantes)...",s,s,s,s,s,s,s,s,s),s,new C.dpz(t),u)],w))}return A.x(v,B.as,s,B.d,B.e,0,B.j)},
bxx(d){return this.aFw(d,null)},
QW(d){var w,v=E.dD(d.b+" "+d.d)
if(B.b.k(v,"penal"))return B.cn
if(B.b.k(v,"civil"))return Ax.rd
if(B.b.k(v,"constitucional"))return B.cb
if(B.b.k(v,"trabalho"))return B.ik
if(B.b.k(v,"tribut"))return AD.pn
if(B.b.k(v,"administr"))return B.eg
if(B.b.k(v,"consumidor"))return AA.P7
if(B.b.k(v,"previd"))return B.eu
if(B.b.k(v,"ambiental"))return AE.v3
if(B.b.k(v,"sumula")||B.b.k(v,"jurisprud"))return B.cn
w=d.c
if(w==="materias")return B.aV
if(w==="constituicoes")return B.eg
if(w==="leis_penais")return B.cn
if(w==="estatutos")return B.he
return B.bW},
bni(d,e,f){var w,v,u=this,t=null,s=D.FF[B.m.a3(e,8)],r=d.a,q=B.c.k(u.w,r),p=u.f.W(0,r),o=A.r(16),n=A.w(t,t,B.h,t,t,new A.u(s.j(0.24),t,A.ai(B.d1,1),D.aIq,t,t,B.l),t,14,t,BD.qW,t,t,t,64),m=A.ai(B.d1,1),l=x.p,k=A.a([A.an(u.QW(d),s,t,t,t,27),B.bJ],l)
if(p){w=A.r(6)
k.push(A.w(t,D.esa,B.h,t,t,new A.u(D.aV1,t,A.ai(K.a0_,1),w,t,t,B.l),t,t,t,t,Bf.NG,t,t,t))}w=q?"Remover dos favoritos":"Salvar nos favoritos"
v=q?L.mm:B.d7
k.push(A.bd(t,t,t,t,A.an(v,q?F.e2:B.a6,t,t,t,18),t,t,new C.dpn(u,d),t,t,t,w,B.dH))
k=A.a([A.G(k,B.i,t,B.d,B.e,0,t),B.bJ,A.d(C.eeH(d.b),t,2,B.y,t,t,D.edc,t,t,t)],l)
w=d.d
if(w.length!==0)B.c.v(k,A.a([B.cu,A.d(w,t,1,B.y,t,t,N.B2,t,t,t)],l))
return A.b4(!1,B.H,!0,t,A.aG(!1,o,!0,A.x(A.a([n,A.a1(A.w(t,A.x(k,B.n,t,B.d,B.e,0,B.j),B.h,t,t,new A.u(B.x,t,m,D.aIc,t,t,B.l),t,t,t,t,B.uB,t,t,1/0),1)],l),B.n,t,B.d,B.e,0,B.j),t,!0,t,t,t,t,new A.z("mapas-item-"+r,x.O),t,t,t,t,t,t,new C.dpo(u,f,d),t,t,t,t,t,t,t),B.h,B.K,0,t,t,t,t,t,B.T)},
tO(d){return this.bWG(d)},
bWG(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o
var $async$tO=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:o=d.a
w=B.b.k(o,"|")?3:4
break
case 3:s=A.a(o.split("|"),x.s)
r=B.c.eW(t.gCS(),new C.dqj(s),new C.dqk(d))
q=E.b6C(t.d,d.x)
if(q==null)p=null
else{o=q.c
p=A.eV(new A.X(o,new C.dql(s),A.a5(o).i("X<1>")))}w=5
return A.b(t.xV(r,p),$async$tO)
case 5:w=1
break
case 4:w=B.b.R(o,"subtema:")?6:7
break
case 6:w=8
return A.b(t.aNO(B.c.eW(t.gCS(),new C.dqm(d),new C.dqn(d)),"tema",d.b,B.b.p(B.c.gam(d.d.split("\xb7")))),$async$tO)
case 8:w=1
break
case 7:w=9
return A.b(t.ZE(d),$async$tO)
case 9:case 1:return A.k(u,v)}})
return A.l($async$tO,v)},
a1p(d,e){var w=null,v=A.r(16),u=x.p
v=A.a([A.w(w,D.buZ,B.h,w,w,new A.u(B.x,w,A.ai(B.d1,1),v,w,w,B.l),w,52,w,w,w,w,w,52),B.a8,A.d(d,w,w,w,w,w,A5.AT,B.I,w,w)],u)
if(e!=null)B.c.v(v,A.a([B.J,A.f2(B.cL,w,e,w)],u))
return new A.B(K.ND,A.x(v,B.i,w,B.d,B.e,0,B.j),w)},
a1o(d){return this.a1p(d,null)},
BI(d){return this.bdB(d)},
bdB(d){var w=0,v=A.m(x.H),u=this,t,s
var $async$BI=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:u.l(new C.dos(u,d))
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
return A.b(A.ag(s,!1).al(A.bo(new C.dot(u,d,t),new A.fC("/mapas-mentais/"+d,null),x.z)),$async$BI)
case 2:if(u.c!=null)u.l(new C.dou(u))
return A.k(null,v)}})
return A.l($async$BI,v)},
bGs(d,e){var w,v,u,t,s,r,q=this
if(d==="sugeridos"){if(q.y.length!==0){w=x.p
v=A.a([],w)
for(u=q.y,t=u.length,s=0;s<u.length;u.length===t||(0,A.L)(u),++s)B.c.v(v,A.a([q.aAA(u[s],e),O.f6],w))
return A.x(v,B.as,null,B.d,B.e,0,B.j)}return q.aFw(C.fea(q.a2W(q.as),new A.aF(Date.now(),0,!1)),new C.dpN(q,e))}w=d==="favoritos"
r=w?q.w:q.x
if(r.length===0)return q.a1o(w?"Nenhum mapa favoritado ainda.":"Nenhum mapa aberto ainda.")
w=x.p
v=A.a([],w)
for(u=r.length,s=0;s<r.length;r.length===u||(0,A.L)(r),++s)B.c.v(v,A.a([q.aAA(r[s],e),O.f6],w))
return A.x(v,B.as,null,B.d,B.e,0,B.j)},
aAA(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.Q.h(0,d)
if(l==null)l=B.bK
w=J.Q(l)
v=C.e4(w.h(l,"label")).length===0?d:C.e4(w.h(l,"label"))
u=C.e4(w.h(l,"categoria"))
t=this.f.h(0,d)
w=A.r(16)
s=A.r(16)
r=A.r(16)
q=A.ai(B.d1,1)
p=A.d(v,m,2,B.y,m,m,B.h3,m,m,m)
o=D.H3.h(0,u)
if(o==null)o="Mapa"
n=x.p
return A.b4(!1,B.H,!0,w,A.aG(!1,s,!0,A.w(m,A.G(A.a([D.bvA,B.U,A.a1(A.x(A.a([p,B.cu,A.d(o+(t==null?"":" \xb7 Pronto"),m,m,m,m,m,T.mZ,m,m,m)],n),B.n,m,B.d,B.e,0,B.j),1),B5.jD],n),B.i,m,B.d,B.e,0,m),B.h,m,m,new A.u(m,m,q,r,m,m,B.l),m,m,m,m,B.b9,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.dpm(this,e,d),m,m,m,m,m,m,m),B.h,B.x,0,m,m,m,m,m,B.T)},
NQ(d){return this.bdQ(d)},
bdQ(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$NQ=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:j=t.Q.h(0,d)
if(j==null)j=B.bK
s=J.Q(j)
r=C.e4(s.h(j,"item_key")).length===0?B.c.gM(d.split("#")):C.e4(s.h(j,"item_key"))
q=t.gaP8()
p=A.eV(new A.X(q,new C.doE(r),A.a5(q).i("X<1>")))
if(p==null){q=C.e4(s.h(j,"item_label")).length===0?C.e4(s.h(j,"label")):C.e4(s.h(j,"item_label"))
o=C.e4(s.h(j,"categoria")).length===0?"materias":C.e4(s.h(j,"categoria"))
n=C.e4(s.h(j,"area"))
m=C.e4(s.h(j,"slug"))
l=C.e4(s.h(j,"lei_id"))
p=new C.iL(r,q,o,"","Tema jur\xeddico brasileiro: "+C.e4(s.h(j,"label"))+".",l,m,"",n)}k=t.f.h(0,d)
w=k!=null?3:4
break
case 3:q=C.e4(s.h(j,"label"))
o=C.e4(s.h(j,"tema"))
w=5
return A.b(t.vj(k,d,p,q,C.e4(s.h(j,"subtema")),o),$async$NQ)
case 5:w=1
break
case 4:w=6
return A.b(t.ZE(p),$async$NQ)
case 6:case 1:return A.k(u,v)}})
return A.l($async$NQ,v)},
bUs(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=new C.dq9(),f=new C.dqa()
if(this.z.length!==0){w=A.a([],x.T)
for(v=this.z,u=v.length,t=0;t<v.length;v.length===u||(0,A.L)(v),++t){s=v[t]
w.push(new A.dG([s.a,s.b,s.c,g.$1(s.d),f.$1(s.e)]))}r=w}else r=D.cjj
w=x.p
v=A.a([D.eu3,B.M,D.eju,B.aK],w)
for(u=r.length,t=0;t<r.length;r.length===u||(0,A.L)(r),++t){q=new A.ao(18,18)
p=new A.av(B.d1,1,B.B,-1)
o=r[t].a
n=o[3].j(0.12)
m=new A.ao(14,14)
l=new A.av(o[3].j(0.3),1,B.B,-1)
m=A.w(h,A.an(o[4],o[3],h,h,h,27),B.h,h,h,new A.u(n,h,new A.bs(l,l,l,l),new A.aC(m,m,m,m),h,h,B.l),h,50,h,h,h,h,h,50)
n=A.d(o[0],h,h,h,h,h,S.dZ,h,h,h)
k=A.d(o[1],h,h,h,h,h,D.axR,h,h,h)
j=B.D.j(0.32)
i=new A.ao(10,10)
l=new A.av(B.d1,1,B.B,-1)
B.c.v(v,A.a([A.w(h,A.G(A.a([m,B.cd,new A.aR(1,B.O,A.x(A.a([n,B.ez,k,B8.Iu,A.w(h,A.x(A.a([D.eqI,B.aa,A.d(o[2],h,h,h,h,h,D.e4F,h,h,h)],w),B.n,h,B.d,B.e,0,B.j),B.h,h,h,new A.u(j,h,new A.bs(l,l,l,l),new A.aC(i,i,i,i),h,h,B.l),h,h,h,h,B.a12,h,h,h)],w),B.n,h,B.d,B.e,0,B.j),h)],w),B.n,h,B.d,B.e,0,h),B.h,h,h,new A.u(B.x,h,new A.bs(p,p,p,p),new A.aC(q,q,q,q),h,h,B.l),h,h,h,h,B.e5,h,h,h),B.a8],w))}return A.aO(new A.b7(B.BT,A.x(v,B.as,h,B.d,B.e,0,B.j),h),h,h,h)},
bVL(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.dy
n.toString
w=A.ad(d,B.Y,x.w).w.a.a>=1024?56:16
v=D.H3.h(0,n.c)
if(v==null)v="Cat\xe1logo"
u=p.fr
t=u==null
s=t?"":" \u203a "+n.b
s=A.d("In\xedcio \u203a "+v+s,o,1,B.y,o,o,T.mZ,o,o,o)
v=t?o:u.a
u=x.p
v=A.a([new A.dN(p.gaId(),"Voltar",o),B.cd,A.a1(A.x(A.a([s,B.cu,A.d(v==null?n.b:v,o,1,B.y,o,o,S.dZ,o,o,o)],u),B.n,o,B.d,B.e,0,B.j),1)],u)
t=n.d
if(B.b.k(t,"\xb7")){s=B.bU.j(0.18)
r=A.r(7)
q=A.ai(B.bU.j(0.35),1)
v.push(A.w(o,A.d(B.b.p(B.c.gM(t.split("\xb7"))).toUpperCase(),o,o,o,o,o,D.ebx,o,o,o),B.h,o,o,new A.u(s,o,q,r,o,o,B.l),o,o,o,o,B.nL,o,o,o))}return A.x(A.a([A.w(o,A.aO(new A.b7(D.Xt,A.G(v,B.i,o,B.d,B.e,0,o),o),o,o,o),B.h,o,o,K.KV,o,o,o,o,new A.P(w,12,w,12),o,o,o),A.a1(A.db(new C.dqi(p,w,n)),1)],u),B.i,o,B.d,B.e,0,B.j)},
bGy(d){var w,v,u,t,s,r,q=this,p=E.dD(q.ay),o=A.a([],x.gP)
for(w=p.length!==0,v=0;u=q.fx,v<u.length;++v){if(w){u=E.dD(u[v].a)
u=A.df(u,p,0)}else u=!0
if(u)o.push(new A.W(v,q.fx[v]))}B.c.bi(o,new C.dpP())
if(o.length===0){o=B.b.p(q.ay).length===0
w=o?"Nenhum t\xf3pico de mapa mental em "+d.b+" ainda. Toque em tentar de novo ou volte para outra mat\xe9ria.":"Nenhum t\xf3pico encontrado para esse termo."
return q.a1p(w,o?new C.dpQ(q,d):null)}w=x.p
u=A.a([],w)
for(t=o.length,s=0;s<o.length;o.length===t||(0,A.L)(o),++s){r=o[s]
B.c.v(u,A.a([q.bGm(d,r.b,r.a),B.z],w))}return A.x(u,B.as,null,B.d,B.e,0,B.j)},
bGm(d,e,f){var w,v,u,t=this,s=null,r=e.a,q=C.Vs(d,r,"tema"),p=B.c.k(t.w,q),o=t.f.W(0,q),n=A.r(18),m=A.r(18),l=A.ai(B.f.j(0.08),1)
r=A.d(r,s,s,s,s,!0,D.eaX,s,s,s)
w=e.b
v=w===1?"subtema":"subtemas"
u=x.p
v=A.a([A.d(""+w+" "+v,s,s,s,s,s,B.by,s,s,s)],u)
if(o)B.c.v(v,A.a([B.N,D.ayK],u))
r=A.a1(A.x(A.a([r,Z.h_,A.G(v,B.i,s,B.d,B.e,0,s)],u),B.n,s,B.d,B.e,0,B.j),1)
w=p?"Remover dos favoritos":"Favoritar tema"
v=p?L.mm:B.d7
return A.b4(!1,B.H,!0,s,A.aG(!1,n,!0,A.w(s,A.G(A.a([D.dog,B.ey,r,A.bd(s,s,s,s,A.an(v,p?F.e2:B.a6,s,s,s,19),s,s,new C.dpL(t,q,d,e),s,s,s,w,B.dH),AU.pq],u),B.n,s,B.d,B.e,0,s),B.h,s,s,new A.u(D.aUJ,s,l,m,s,s,B.l),s,s,s,s,D.b7V,s,s,s),s,!0,s,s,s,s,new A.z("mapas-lista-tema-"+f,x.O),s,s,s,s,s,s,new C.dpM(t,e),s,s,s,s,s,s,s),B.h,B.K,0,s,s,s,s,s,B.T)},
bGw(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.fr
k.toString
w=E.dD(m.ay)
v=A.a([],x.ar)
for(u=w.length!==0,t=0;s=m.fy,t<s.length;++t){if(u){s=E.dD(s[t].b)
s=A.df(s,w,0)}else s=!0
if(s)v.push(new A.W(t,m.fy[t]))}if(v.length===0)return m.a1o("Nenhum subtema encontrado para este t\xf3pico.")
u=m.c
u.toString
s=k.a
u=A.ad(u,B.al,x.w).w.ax?B.a_:B.Dn
r=x.p
q=A.a([A.d("Subtemas de "+s+" ("+v.length+")",l,l,l,l,l,U.f7,l,l,l),B.z],r)
for(p=v.length,o=0;o<v.length;v.length===p||(0,A.L)(v),++o){n=v[o]
B.c.v(q,A.a([m.bGl(d,k,n.b,n.a),O.f6],r))}return A.fp(new C.dpO(),A.x(q,B.as,l,B.d,B.e,0,B.j),B.aw,u,new A.z("mapas-subtemas-"+s,x.O),l,new A.aN(0,1,x.Y),x.i)},
bGl(d,e,f,g){var w,v,u,t,s=this,r=null,q=f.b,p=C.Vs(d,e.a+" "+q,"tema"),o=B.c.k(s.w,p),n=s.f.h(0,p),m=A.r(14),l=A.ai(B.d1,1),k=B.bU.j(0.14),j=A.ai(B.bU.j(0.3),1)
j=A.w(r,A.aO(A.d(""+(g+1),r,r,r,r,r,D.ebY,r,r,r),r,r,r),B.h,r,r,new A.u(k,r,j,r,r,r,B.ac),r,29,r,r,r,r,r,29)
q=B.b.p(q)
w=B.b.cF(q,A.V("^\\d{1,3}\\s*[.)]\\s+",!0,!1,!1,!1),"")
q=A.a1(A.d(w.length===0?q:w,r,r,r,r,!0,D.e3Y,r,r,r),1)
k=o?"Remover dos favoritos":"Salvar nos favoritos"
v=o?L.mm:B.d7
k=A.bd(r,r,r,r,A.an(v,o?F.e2:B.a6,r,r,r,19),r,r,new C.dpJ(s,p,d,f,e),r,r,r,k,r)
v=n==null
u=v?Q.jl.j(0.18):Q.jl
t=v?F.e2:B.f
u=A.c7(u,r,r,r,r,t,r,B.j_,Ay.yj,r,r,v?D.Xf:B.A,r,r)
return A.w(r,A.G(A.a([j,B.U,q,k,A.cF(A.d(v?"Gerar":"Ver",r,r,r,r,r,r,r,r,r),r,new C.dpK(s,d,f,e),u)],x.p),B.i,r,B.d,B.e,0,r),B.h,r,r,new A.u(B.x,r,l,m,r,r,B.l),r,r,r,r,B.uB,r,r,r)},
bgl(d,e,f,g){var w=null,v=new C.doW(this),u=A.r(999),t=A.ai(B.d1,1)
return A.w(w,A.G(A.a([v.$4("todos",D.bqJ,"Todos",g),v.$4("capitulos",B.aV,"Cap\xedtulos",d),v.$4("favoritos",L.mm,"Favoritos",f),v.$4("concluidos",B.d5,"Conclu\xeddos",e)],x.p),B.i,w,B.d,B.e,0,w),B.h,w,w,new A.u(B.x,w,t,u,w,w,B.l),w,w,w,w,B.f2,w,w,w)},
bUo(c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=null,b6={},b7=E.dD(b4.ay),b8=J.c_(b4.go,new C.dq1(b7)),b9=A.I(b8,b8.$ti.i("N.E"))
b8=A.a5(b9).i("X<1>")
w=b8.i("N.E")
v=A.I(new A.X(b9,new C.dq2(b4,c0),b8),w)
u=A.I(new A.X(b9,new C.dq3(b4,c0),b8),w)
t=J.c_(b4.go,new C.dq4(b4,c0)).gD(0)
b8=x.N
w=A.ar(b8)
for(s=b9.length,r=0;q=b9.length,r<q;b9.length===s||(0,A.L)(b9),++r){q=b9[r].f
if(q.length!==0)w.E(0,q)}p=w.a
switch(b4.cx){case"favoritos":w=v
break
case"concluidos":w=u
break
default:w=b9
break}s=v.length
q=b4.bgl(p,u.length,s,q)
s=J.al(b4.go)
o=s===0?0:B.k.K(t/s,0,1)
n=x.p
m=A.x(A.a([q,B.z,A.x(A.a([A.G(A.a([D.bwi,B.aY,A.a1(A.d(t===0?"Nenhum mapa conclu\xeddo nesta lei ainda":""+t+" de "+s+" mapas conclu\xeddos nesta lei",D.fh4,b5,b5,b5,b5,U.f7,b5,b5,b5),1),A.d(""+B.k.a6(o*100)+"%",b5,b5,b5,b5,b5,BE.Vl,b5,b5,b5)],n),B.i,b5,B.d,B.e,0,b5),B.ai,A.fZ(B.f.j(0.08),A.r(999),b5,D.fn7,6,o,D.aCU)],n),B.as,b5,B.d,B.e,0,B.j)],n),B.as,b5,B.d,B.e,0,B.j)
if(w.length===0){b8=b4.cx
if(b8==="favoritos")w="Nenhum artigo favoritado nesta lei ainda. Toque no marcador de um artigo para ele aparecer aqui."
else w=b8==="concluidos"?"Nenhum mapa conclu\xeddo nesta lei ainda. Abra um mapa e toque em Concluir para ele aparecer aqui.":"Nenhum artigo encontrado nesta lei."
return new G.dd(A.x(A.a([m,b4.a1p(w,b8==="todos"&&J.bA(b4.go)&&B.b.p(b4.ay).length===0?new C.dq5(b4,c0):b5)],n),B.as,b5,B.d,B.e,0,B.j),b5)}s=x.S
l=A.bQ(w,0,A.cu(b4.CW,"count",s),A.a5(w).c).by(0)
k=B.c.aO(l,new C.dq6())
q=b4.c
q.toString
q=A.bN(q,B.br)
j=q==null?b5:q.gbX()
if(j==null)j=B.aM
i=c0.a+"|"+b4.cx+"|"+b4.ay+"|"+B.k.a6(c1)+"|"+B.k.aZ(j.b2(0,10),2)+"|"+l.length+"|"+k+"|"+B.c.gM(l).b+"|"+B.c.gam(l).b
b6.a=null
if(b4.db===i)b6.a=b4.dx
else{h=B.k.K(c1-28-48-76,80,1/0)
for(q=l.length,g=x.E,f=x.R,e=x.x,d=0,r=0;r<l.length;l.length===q||(0,A.L)(l),++r){a0=l[r]
a1=A.V("^art\\.?\\s*",!1,!1,!1,!1)
a2=A.h2(a0.b,a1,"",0)
a1=b4.c.a0(e)
if(a1==null)a1=B.hU
a3=A.a([new A.bq("Art. "+a2,b5,b5,B.a4,b5,b5,b5,b5,b5,b5,D.ebl)],f)
a4=a0.d
if(a4.length!==0)a3.push(new A.bq(" \xb7 "+a4,b5,b5,B.a4,b5,b5,b5,b5,b5,b5,D.e2x))
a4=b4.c.a0(g).w
a5=j.u(0,B.hP)?new A.lh(1):j
a6=new A.nd(new A.bq(b5,a3,b5,B.a4,b5,b5,b5,b5,b5,b5,a1.w),B.ah,a4,a5,b5,b5,b5,b5,B.bD,b5,B.c4)
a6.Fn(h)
a1=a6.b.a.c
if(a1.gbf(a1)>d){a1=a6.b.a.c
d=a1.gbf(a1)}a6.m()}a7=k?5+j.b2(0,12)*1.4*2:0
a8=28+d+a7+2
a9=a8<76?76:a8
b6.a=a9
b4.db=i
b4.dx=a9}q=x.f0
b0=A.a([],q)
if(b4.cx==="capitulos")for(q=l.length,b1=b5,r=0;r<l.length;l.length===q||(0,A.L)(l),++r){a0=l[r]
b2=a0.f
if(b2!==b1){b0.push(new A.W(b2,b5))
b1=b2}b0.push(new A.W(b5,a0))}else{q=A.a([],q)
for(g=l.length,r=0;r<l.length;l.length===g||(0,A.L)(l),++r)q.push(new A.W(b5,l[r]))
B.c.v(b0,q)}b3=A.J(b8,s)
for(b8=w.length,r=0;s=w.length,r<s;w.length===b8||(0,A.L)(w),++r){s=w[r].f
q=b3.h(0,s)
b3.n(0,s,(q==null?0:q)+1)}switch(b4.cx){case"concluidos":b8=s===1?"1 conclu\xeddo nesta lei":E.vY(s)+" conclu\xeddos nesta lei"
break
case"favoritos":b8=s===1?"1 favorito nesta lei":E.vY(s)+" favoritos nesta lei"
break
case"capitulos":b8=E.vY(s)+" artigos em "+E.vY(p)+" cap\xedtulos"
break
default:b8=E.vY(s)+" artigos"
break}n=A.a([new G.dd(A.x(A.a([m,B.a8,A.d(b8,b5,b5,b5,b5,b5,U.f7,b5,b5,b5),B.z],n),B.as,b5,B.d,B.e,0,B.j),b5),new A.pt(new A.nS(new C.dq7(b6,b4,b0,b3,c0,k),b0.length,!0,!0,!0,0,A.uk(),b5),b5)],n)
if(w.length>l.length){b8=A.h7(b5,b5,b5,b5,b5,b5,b5,b5,b5,F.e2,b5,B.j_,b5,b5,b5,V.oC,b5,b5,b5,b5)
n.push(new G.dd(new A.B(B.ju,A.f2(A.d("Mostrar mais artigos ("+(w.length-l.length)+" restantes)",b5,b5,b5,b5,b5,b5,b5,b5,b5),D.fdJ,new C.dq8(b4),b8),b5),b5))}return new C.aJp(n,b5)},
bH9(d,e,f,g){var w,v,u=this,t=null,s=B.b.cF(e.b,A.V("^art\\.?\\s*",!1,!1,!1,!1),""),r=C.Vs(d,s,"artigo"),q=B.c.k(u.w,r),p=u.f.h(0,r),o=C.feL(e.c),n=A.r(14),m=A.ai(B.d1,1),l=A.a([A.bE(t,t,t,t,t,t,t,t,t,D.eay,"Art. "+s)],x.R),k=e.d
if(k.length!==0)l.push(A.bE(t,t,t,t,t,t,t,t,t,D.eeX," \xb7 "+k))
k=x.p
l=A.a([A.eP(A.bE(l,t,t,t,t,t,t,t,t,t,t),t,t,t,t,t)],k)
if(g){w=u.c
w.toString
w=A.bN(w,B.br)
w=w==null?t:w.gbX()
w=(w==null?B.aM:w).b2(0,12)
v=o.length===0?t:new A.bM(B.aN,t,t,A.d(o,t,2,B.y,t,t,AL.Vc,t,t,t),t)
B.c.v(l,A.a([Z.h_,new A.aa(t,w*1.4*2,v,t)],k))}l=A.a([A.a1(A.x(l,B.n,t,B.d,B.e,0,B.j),1)],k)
k=J.t(u.ga3p(),r)
if((k==null?t:k.b)===!0)l.push(D.dnP)
k=q?"Remover dos favoritos":"Salvar nos favoritos"
w=q?L.mm:B.d7
l.push(A.bd(t,t,t,t,A.an(w,q?F.e2:B.a6,t,t,t,19),t,t,new C.dpE(u,r,d,s,e),t,t,t,k,t))
k=p==null
w=k?Q.jl.j(0.18):Q.jl
v=k?F.e2:B.f
w=A.c7(w,t,t,t,t,v,t,D.dWs,D.b9N,t,t,k?D.Xf:B.A,t,t)
l.push(new A.aa(76,t,A.cF(A.d(k?"Gerar":"Ver",t,t,t,t,t,t,t,t,t),t,new C.dpF(u,o,p,e,d,s),w),t))
return A.w(t,A.G(l,B.i,t,B.d,B.e,0,t),B.h,t,t,new A.u(B.x,t,m,n,t,t,B.l),t,f,new A.z("mapas-artigo-card-"+s,x.O),t,B.b9,t,t,t)}}
C.a34.prototype={
A(d){var w=null
return new A.B(B.bi,A.G(A.a([A.w(w,w,B.h,w,w,D.XR,w,8,w,w,w,w,w,8),B.ag,A.a1(A.d(this.c,w,w,w,w,w,D.ecR,w,w,w),1)],x.p),B.i,w,B.d,B.e,0,w),w)}}
C.Mr.prototype={
J(){return new C.arI(A.iD(0,!0,null,null),A.a([],x.o))}}
C.arI.prototype={
gIZ(){var w,v=this.e
if(v===$){this.a.toString
w=A.pU()
v=new C.aEu(w)
v=this.e=v}return v},
ga0H(){var w=this.Q
return w==null?this.Q=!1:w},
a2(){this.a7()
this.a03()},
a03(){var w=0,v=A.m(x.H),u,t=this,s
var $async$a03=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(P.rD("resumo_mapas"),$async$a03)
case 3:s=e
if(t.c==null){w=1
break}t.l(new C.dNz(t,s))
case 1:return A.k(u,v)}})
return A.l($async$a03,v)},
a_6(){var w=0,v=A.m(x.H),u=this,t,s,r
var $async$a_6=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=!u.ga0H()
u.l(new C.dNx(u,r))
t=u.a.c
s=r?100:0
w=2
return A.b(P.jw("resumo_mapas",t.d,!1,r,null,s),$async$a_6)
case 2:return A.k(null,v)}})
return A.l($async$a_6,v)},
geM(){var w=this.as
return w===$?this.as=B.c.gM(C.avb(A.a([this.a.c],x.B))):w},
gaAI(){var w,v=this
if(C.e4(v.geM().r.h(0,"central")).length!==0)w=C.e4(v.geM().r.h(0,"central"))
else w=C.e4(v.geM().r.h(0,"raiz")).length!==0?C.e4(v.geM().r.h(0,"raiz")):v.geM().f
return w},
gakQ(){var w=this,v=!1
if(w.geM().b==="mapa_mental")if(w.vH("ramos").length!==0)v=B.b.k(w.geM().d,"tema-concurso-de-crimes-")||B.b.k(w.geM().d,"tema-crimes-contra-a-vida-")
return v},
ga_G(){var w=this,v=w.geM().f.length===0?w.geM().e:w.geM().f,u=w.gaAI(),t=w.vH("ramos")
return C.fa2(u,w.geM().d,t,v)},
aEK(){var w,v,u,t=this.vH("ramos").length
if(this.f.length!==t){w=J.iw(t,x.eS)
for(v=x.C,u=0;u<t;++u)w[u]=new A.ci(null,v)
this.f=w}},
aI(d){var w,v,u=this
u.aS(d)
w=d.c
v=u.a.c
if(w.a!==v.a||w.d!==v.d||w.b!==v.b||w.r!==v.r){u.as=B.c.gM(C.avb(A.a([v],x.B)));++u.z
u.gIZ().i4()
u.r=-2
u.y=u.x=u.w=!1
u.f=A.a([],x.o)}u.a.toString},
m(){var w=this;++w.z
w.gIZ().m9()
w.d.m()
w.a_()},
vB(d){return this.brA(d)},
brA(d){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$vB=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=3
return A.b($.aM.gVv(),$async$vB)
case 3:s=t.c
if(s==null){w=1
break}r=A.ad(s,B.al,x.w).w.ax
w=d<0||d>=t.vH("ramos").length?4:5
break
case 4:s=t.d
w=s.f.length!==0?6:7
break
case 6:w=8
return A.b(s.fm(0,B.fc,r?B.a_:B.p8),$async$vB)
case 8:case 7:w=1
break
case 5:t.aEK()
s=t.f[d]
q=$.aM.b_$.x.h(0,s)
if(q==null){w=1
break}w=9
return A.b(A.tL(q,0.14,B.ix,B.fc,r?B.a_:D.b5i),$async$vB)
case 9:case 1:return A.k(u,v)}})
return A.l($async$vB,v)},
gakU(){var w=B.c.kd(this.ga_G(),new C.dNS(this))
return w<0?0:w},
zw(d){return this.bWJ(d)},
bWJ(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zw=A.i(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:i=++r.z
h=r.ga_G()
g=B.c.kd(h,new C.dNW(d))
if(g<0)g=0
n=x.H
case 3:if(!(r.c!=null&&J.E(i,r.z)&&g<h.length)){w=4
break}q=h[g]
m=q.a
new C.dNX(r,m).$0()
r.c.f5()
w=5
return A.b(r.vB(m),$async$zw)
case 5:if(r.c==null||!J.E(i,r.z)){w=1
break}t=7
l=r.e
if(l===$){r.a.toString
k=A.pU()
l=new C.aEu(k)
l=r.e=l}w=10
return A.b(l.wH(q),$async$zw)
case 10:t=2
w=9
break
case 7:t=6
f=s.pop()
p=A.a2(f)
o=A.ak(f)
if(r.c!=null&&J.E(i,r.z)){new C.dNY(r).$0()
r.c.f5()
r.c.a0(x.q).f.aQ(D.dYa)}w=1
break
w=9
break
case 6:w=2
break
case 9:if(r.c==null||!J.E(i,r.z)){w=1
break}++g
w=g<h.length?11:12
break
case 11:w=13
return A.b(A.hh(As.dR,null,n),$async$zw)
case 13:case 12:w=3
break
case 4:if(r.c==null||!J.E(i,r.z)){w=1
break}r.l(new C.dNZ(r))
w=14
return A.b(r.vB(-1),$async$zw)
case 14:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$zw,v)},
Og(){var w=0,v=A.m(x.H),u,t=this
var $async$Og=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:++t.z
w=5
return A.b(t.gIZ().i4(),$async$Og)
case 5:if(t.c==null){w=1
break}t.l(new C.dNy(t))
w=1
break
case 4:w=6
return A.b(t.zw(t.x&&t.r!==-2?t.r:-1),$async$Og)
case 6:case 1:return A.k(u,v)}})
return A.l($async$Og,v)},
yL(d){return this.bEj(d)},
bEj(d){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$yL=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:r=t.ga_G()
q=r.length
if(q===0){w=1
break}s=r[B.m.K(d,0,q-1)].a
w=t.w?3:4
break
case 3:w=5
return A.b(t.gIZ().i4(),$async$yL)
case 5:w=6
return A.b(t.zw(s),$async$yL)
case 6:w=1
break
case 4:++t.z
w=7
return A.b(t.gIZ().i4(),$async$yL)
case 7:if(t.c==null){w=1
break}t.l(new C.dNL(t,s))
w=8
return A.b(t.vB(s),$async$yL)
case 8:case 1:return A.k(u,v)}})
return A.l($async$yL,v)},
S5(){var w=0,v=A.m(x.H),u,t=this
var $async$S5=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:++t.z
w=3
return A.b(t.gIZ().i4(),$async$S5)
case 3:if(t.c==null){w=1
break}t.l(new C.dNN(t))
w=4
return A.b(t.vB(-1),$async$S5)
case 4:case 1:return A.k(u,v)}})
return A.l($async$S5,v)},
vH(d){var w,v=this.geM().r.h(0,d)
if(!x.j.b(v))return I.bd
w=J.fs(v,x.f)
w=A.eN(w,new C.dNM(),w.$ti.i("N.E"),x.P)
w=A.I(w,A.M(w).i("N.E"))
return w},
aOY(d){var w
if(!x.j.b(d))return B.t
w=J.bI(d,C.eeM(),x.N).bI(0,new C.dNV())
w=A.I(w,w.$ti.i("N.E"))
return w},
aOV(){var w=this,v=A.a([C.b6V(w.geM()),w.geM().f,""],x.s)
new C.dNU(v).$1(w.geM().r)
if(w.geM().w.length!==0)v.push("Fonte: "+w.geM().w)
return B.c.a5(v,"\n")},
Qd(d,e){return this.bun(d,e)},
bun(d,e){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Qd=A.i(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
r=C.b6V(s.geM())
q=C.e4(s.geM().r.h(0,"imagem_url")).length!==0?A.nn(C.e4(s.geM().r.h(0,"imagem_url"))):C.e69(C.e4(s.geM().r.h(0,"personagem")))
w=q==null?6:8
break
case 6:g=null
w=7
break
case 8:w=9
return A.b(A.E1(q,!0),$async$Qd)
case 9:case 7:p=g
k=s.geM().f.length===0?s.geM().e:s.geM().f
o=C.f80(s.geM().r,s.geM().w,e,p,r,k)
n=C.fae(s.geM(),e)
k=$.t5()
j=A.a([Be.T8(o,"application/pdf",n)],x.fH)
w=10
return A.b(k.hD(0,A7.tP(A.a([n],x.s),j,J.e76(n,0,J.al(n)-4),J.e76(n,0,J.al(n)-4))),$async$Qd)
case 10:u=1
w=5
break
case 3:u=2
h=t.pop()
m=A.a2(h)
l=A.ak(h)
if(d.e!=null)d.a0(x.q).f.aQ(K.Ao)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$Qd,v)},
PF(d){return this.bqc(d)},
bqc(d){var w=0,v=A.m(x.H),u=this
var $async$PF=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(A.oi(new A.mY(u.aOV())),$async$PF)
case 2:if(d.e!=null)d.a0(x.q).f.aQ(D.dYf)
return A.k(null,v)}})
return A.l($async$PF,v)},
bNl(){var w=this,v=null,u=w.r!==-2,t=w.w,s=w.x,r=w.y,q=u?w.gakU()+1:0,p=w.ga_G().length,o=w.r,n=o!==-2,m=n&&o>-1?new C.dNO(w):v
o=n&&o<w.vH("ramos").length?new C.dNP(w):v
n=w.r!==-2?new C.dNQ(w):v
return new C.axs(u,t,s,r,q,p,new C.dNR(w),m,o,n,v)},
afQ(d,e,f,g,h,i){var w=null,v=A.c7(f,w,w,w,w,g,w,D.TI,N.a20,w,new A.bk(A.r(999),new A.av(e,1,B.B,-1)),w,w,w)
return R.di(A.an(h,w,w,w,w,18),w,new A.cT(B.b1,B.v,B.h,A.d(i,w,1,w,w,w,B.lQ,w,w,w),w),d,v)},
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=D.pL.h(0,o.geM().b)
if(m==null)m=D.at9
w=A.ad(d,B.Y,x.w).w.a.a>=1024?56:16
v=A.r(999)
u=A.ai(B.f.j(0.14),1)
t=A.a([new A.bw(0,B.am,B.D.j(0.45),B.rU,24)],x.V)
s=x.p
t=A.ck(!0,new A.B(Bi.a1d,new A.bM(B.v,n,1,new A.b7(A9.qk,A.w(n,A.G(A.a([A.a1(o.gakQ()?o.bNl():o.afQ(new C.dO_(o,d),D.aXq,D.aUl,D.ZP,B4.mq,"Copiar"),1),B.aY,A.a1(o.afQ(new C.dO0(o),D.aTW,D.aVU,D.ZP,AP.mt,"Compartilhar"),1),B.aY,A.a1(o.afQ(new C.dO1(o,d,m),D.aWZ,D.aYa,B.f,B1.v6,"Exportar PDF"),1)],s),B.i,n,B.d,B.e,0,n),B.h,n,n,new A.u(B.x,n,u,v,t,n,B.l),n,n,D.fmM,n,B.E2,n,n,n),n),n),n),B.W,!1)
v=m.a
u=A.d(v[0].toUpperCase(),n,n,n,n,n,A.ae(n,n,v[2],n,n,n,n,n,n,n,n,10,n,n,B.V,n,n,!0,n,1,n,n,n,n,n,n),n,n,n)
u=A.a1(A.x(A.a([u,A.d(o.geM().f.length===0?o.geM().e:o.geM().f,n,1,B.y,n,n,S.dZ,n,n,n)],s),B.n,n,B.d,B.e,0,B.j),1)
r=o.ga0H()?"Mapa conclu\xeddo, tocar para desmarcar":"Concluir mapa"
q=o.ga0H()?X.bE:B.f
p=A.il(n,B.f.j(0.08),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
u=A.a([new A.dN(new C.dO2(d),"Voltar",n),Ai.wi,u,B.N,A.bd(q,n,n,n,A.an(o.ga0H()?B.dU:B.d5,n,n,n,n,n),n,D.ffi,o.gbgz(),n,n,p,r,n)],s)
if(o.gakQ())B.c.v(u,A.a([B.N,A.bd(B.f,n,n,n,B7.Pq,n,D.fg1,new C.dO3(o,d),n,n,A.il(n,B.f.j(0.08),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),"Copiar",n)],s))
return A.bB(n,B.L,A.ck(!0,A.x(A.a([A.w(n,A.aO(new A.b7(Bj.kn,A.G(u,B.i,n,B.d,B.e,0,n),n),n,n,n),B.h,n,n,K.KV,n,n,n,n,new A.P(w,12,w,12),n,n,n),A.a1(A.by(!0,n,A.a([A.aO(new A.b7(new A.aE(0,1/0,0,1/0),A.x(A.a([o.bH8(d,v[2])],s),B.as,n,B.d,B.e,0,B.j),n),n,n,n)],s),o.d,n,B.W,n,n,B.C,!1),1)],s),B.i,n,B.d,B.e,0,B.j),B.W,!0),t,n,n)},
aFv(d,e,f){if(f===0)return B.ba
return A.db(new C.dNK(d,f,e))},
bH8(d,e){var w,v,u,t,s,r=this,q=r.gaAI()
r.aEK()
w=new C.dNF(r,q)
switch(r.geM().b){case"infografico":v=r.vH("cards")
u=A.a5(v).i("X<1>")
t=A.I(new A.X(v,new C.dNC(),u),u.i("N.E"))
return w.$1(A.db(new C.dND(r,t,e)))
case"fluxograma":return w.$1(new C.akx(C.e4(r.geM().r.h(0,"entrada")),r.vH("decisoes"),C.e4(r.geM().r.h(0,"resultado")),e,null))
case"diagrama":s=r.vH("grupos")
return w.$1(new C.aPU(C.e4(r.geM().r.h(0,"raiz")),s.length,e,r.gbxv(),new C.dNE(r,s,e),null))
default:return w.$1(B.ba)}},
aDC(d,e,f){if(A.ad(d,B.al,x.w).w.ax)return f
return A.fp(new C.dNJ(),f,B.aw,A.cL(0,0,380+B.m.a3(e,6)*70,0,0),null,null,new A.aN(0,1,x.Y),x.i)},
bHb(d,e,f,g,h,i){var w,v=null,u=e-1,t=A.r(14),s=A.r(14),r=A.ai(D.d4,1.2),q=A.w(B.v,A.d(""+e,v,v,v,v,v,D.ee_,v,v,v),B.h,v,v,H.tT,v,24,v,v,v,v,v,24),p=A.r(8),o=x.p
p=A.a([A.G(A.a([q,B.ag,new A.bU(1,B.ar,A.w(v,A.d(f,v,v,v,v,v,Bv.Jo,v,v,v),B.h,v,v,new A.u(D.df,v,v,p,v,v,B.l),v,v,v,v,B.fe,v,v,v),v)],o),B.n,v,B.d,B.e,0,v)],o)
q=x.N
w=x.z
if(C.VA(A.a7(["titulo",f,"itens",g],q,w)).length!==0)B.c.v(p,A.a([B.Z,A.d(C.VA(A.a7(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.e5_,v,v,v)],o))
p.push(B.ai)
p.push(A.d(C.e4C(A.a7(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.ebw,v,v,v))
p.push(B.Z)
q=g.length
w=q===1?"item":"itens"
p.push(A.G(A.a([new C.a1d(u,D.d4,v),B.bG,A.a1(A.d("Toque para o detalhe \xb7 "+q+" "+w,v,v,v,v,v,D.ayu,v,v,v),1),D.a4v],o),B.i,v,B.d,B.e,0,v))
return this.aDC(d,u,A.b4(!1,B.H,!0,v,A.aG(!1,t,!0,A.w(v,A.x(p,B.n,v,B.d,B.e,0,B.j),B.h,v,v,new A.u(B.f,v,r,s,v,v,B.l),v,v,v,v,Ad.pd,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dNT(this,d,f,g,h,i),v,v,v,v,v,v,v),B.h,B.K,0,v,v,v,v,v,B.T))},
ah7(d,e,f,g,h,i,j){var w=null
A.dL(B.K,w,new C.dNI(i,e,j,f,g),w,d,!0,!0,!0,w,w,w,!1,!1,x.H)},
brV(d,e,f,g,h){return this.ah7(d,e,f,g,h,"","")},
bng(d,e,f,g,h,i){var w,v=null,u=A.r(14),t=A.r(14),s=A.ai(D.d4,1.2),r=A.w(v,v,B.h,D.d4,v,v,v,6,v,v,v,v,v,v),q=x.p,p=A.a([A.w(B.v,A.d(""+e,v,v,v,v,v,D.e9e,v,v,v),B.h,v,v,H.tT,v,30,v,v,v,v,v,30)],q)
if(i.length!==0)B.c.v(p,A.a([B.U,A.a1(A.d(i,v,v,v,v,v,D.eeC,v,v,v),1)],q))
p=A.G(p,B.n,v,B.d,B.e,0,v)
w=A.r(8)
return this.aDC(d,e-1,A.b4(!1,B.H,!0,v,A.aG(!1,u,!0,A.w(v,A.x(A.a([r,new A.B(Ad.pd,A.x(A.a([p,B.z,A.w(v,A.d(f,v,v,v,v,v,Bw.V8,v,v,v),B.h,v,v,new A.u(D.df,v,v,w,v,v,B.l),v,v,v,v,AZ.kI,v,v,v),O.f6,A.d(g,v,v,v,v,v,D.ee9,v,v,v)],q),B.n,v,B.d,B.e,0,B.j),v)],q),B.n,v,B.d,B.e,0,B.j),B.a1,v,v,new A.u(B.f,v,s,t,v,v,B.l),v,v,v,v,v,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dNA(this,d,f,g,h),v,v,v,v,v,v,v),B.h,B.K,0,v,v,v,v,v,B.T))}}
C.asc.prototype={
m(){var w=this,v=w.aD$
if(v!=null)v.U(0,w.gd3())
w.aD$=null
w.a_()},
aT(){this.bb()
this.c1()
this.d4()}}
C.au3.prototype={
m(){var w=this,v=w.aD$
if(v!=null)v.U(0,w.gd3())
w.aD$=null
w.a_()},
aT(){this.bb()
this.c1()
this.d4()}}
C.aua.prototype={
m(){var w=this,v=w.aD$
if(v!=null)v.U(0,w.gd3())
w.aD$=null
w.a_()},
aT(){this.bb()
this.c1()
this.d4()}}
C.aHu.prototype={
ia(d){if(!(d.b instanceof A.tR))d.b=new A.tR(null,null,B.G)},
a7D(d){var w,v,u,t,s,r=this
x.fu.a(d)
w=r.bHr(d)
switch(x.r.a(A.aA.prototype.gap.call(r)).b.a){case 0:v=d.b
v.toString
u=A.M(r).i("bL.1")
t=u.a(v).eG$
for(s=0;t!=null;){s+=t.dy.a
v=t.b
v.toString
t=u.a(v).eG$}return s-w
case 1:v=d.b
v.toString
u=A.M(r).i("bL.1")
t=u.a(v).ba$
for(s=0;t!=null;){s-=t.dy.a
v=t.b
v.toString
t=u.a(v).ba$}return s-w}},
bHr(d){var w,v,u,t=this
switch(x.r.a(A.aA.prototype.gap.call(d)).b.a){case 0:w=t.aL$
for(v=A.M(t).i("bL.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).ba$}return 0
case 1:w=t.e2$
for(v=A.M(t).i("bL.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).eG$}return 0}},
KB(d){var w,v=d.b
v.toString
x.g.a(v)
w=x.r
switch(A.xL(w.a(A.aA.prototype.gap.call(d)).a,w.a(A.aA.prototype.gap.call(d)).b).a){case 2:v=v.a.b
break
case 1:v=v.a.a
break
case 0:v=this.dy.c-d.dy.c-v.a.b
break
case 3:v=this.dy.c-d.dy.c-v.a.a
break
default:v=null}return v},
cC(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=x.r,a7=a6.a(A.aA.prototype.gap.call(a4)).f,a8=a6.a(A.aA.prototype.gap.call(a4)).z,a9=a6.a(A.aA.prototype.gap.call(a4)).Q
switch(a6.a(A.aA.prototype.gap.call(a4)).b.a){case 0:w=new A.W(a4.aL$,a4.gu0())
break
case 1:w=new A.W(a4.e2$,a4.gws())
break
default:w=a5}v=w.a
u=a5
t=!1
s=w.b
w=x.cB.b(s)
if(w)u=s
if(!w)throw A.y(A.aW("Pattern matching error"))
for(w=x.g,r=v,q=0,p=0,o=0;r!=null;){n=a4.zN(a6.a(A.aA.prototype.gap.call(a4)),0,q)
m=Math.max(0,a6.a(A.aA.prototype.gap.call(a4)).d-q)
l=Math.max(a8,-m)
k=a8-l
t=a6.a(A.aA.prototype.gap.call(a4))
j=a7-n
if(Math.abs(j)<1e-10)j=0
j=Math.max(0,j)
i=a6.a(A.aA.prototype.gap.call(a4)).r-n
if(Math.abs(i)<1e-10)i=0
h=a9+k
if(Math.abs(h)<1e-10)h=0
h=Math.max(0,h)
r.dB(t.c5p(l,j,q+a6.a(A.aA.prototype.gap.call(a4)).e,h,i,m),!0)
g=r.dy
f=g.y
if(f!=null){a4.dy=A.qu(a5,!1,a5,a5,0,0,0,0,f)
return}e=p+g.b
t=r.b
t.toString
w.a(t)
switch(A.dT(a6.a(A.aA.prototype.gap.call(a4)).a).a){case 1:j=new A.q(0,e)
break
case 0:j=new A.q(e,0)
break
default:j=a5}t.a=j
q+=g.a
p+=g.d
o+=g.e
a7=Math.max(e+g.c,a7)
t=g.z
if(t!==0){a9=a9-t-k
if(Math.abs(a9)<1e-10)a9=0
a8=Math.min(l+t,0)}r=u.$1(r)}d=Math.max(0,q-a6.a(A.aA.prototype.gap.call(a4)).d)
if(a7>d){a6.a(A.aA.prototype.gap.call(a4))
a0=a7-d
r=a4.aL$
for(t=A.M(a4).i("bL.1");r!=null;){j=r.dy
j.toString
i=r.b
i.toString
w.a(i)
switch(A.dT(a6.a(A.aA.prototype.gap.call(a4)).a).a){case 1:h=i.a.b
break
case 0:h=i.a.a
break
default:h=a5}if(h+j.c>d){switch(A.dT(a6.a(A.aA.prototype.gap.call(a4)).a).a){case 1:j=new A.q(0,i.a.b-a0)
break
case 0:j=new A.q(i.a.a-a0,0)
break
default:j=a5}i.a=j}j=r.b
j.toString
r=t.a(j).ba$}a7=d}a1=a4.Eb(a6.a(A.aA.prototype.gap.call(a4)),Math.min(a6.a(A.aA.prototype.gap.call(a4)).d,0),q)
a2=A.aH(a7,0,a6.a(A.aA.prototype.gap.call(a4)).r)
a4.dy=A.qu(a1,q>a6.a(A.aA.prototype.gap.call(a4)).r||a6.a(A.aA.prototype.gap.call(a4)).d>0,a5,a5,o,a2,0,q,a5)
for(r=v;r!=null;){t=r.b
t.toString
w.a(t)
a3=A.xL(a6.a(A.aA.prototype.gap.call(a4)).a,a6.a(A.aA.prototype.gap.call(a4)).b)
A:{if(B.h7===a3){j=new A.q(0,a2-t.a.b-r.dy.c)
break A}if(B.hO===a3){j=new A.q(a2-t.a.a-r.dy.c,0)
break A}if(B.l8===a3||B.fG===a3){j=t.a
break A}j=a5}t.a=j
r=u.$1(r)}},
ah(d,e){var w,v,u,t,s,r=this.e2$
for(w=A.M(this).i("bL.1"),v=x.g,u=e.a,t=e.b;r!=null;){if(r.dy.w){s=r.b
s.toString
s=v.a(s).a
d.f6(r,new A.q(u+s.a,t+s.b))}s=r.b
s.toString
r=w.a(s).eG$}},
fF(d,e){var w=d.b
w.toString
x.g.a(w).a76(e)},
W5(d,e,f){var w,v,u,t,s=this.aL$
for(w=A.M(this).i("bL.1"),v=x.g;s!=null;){u=s.b
u.toString
t=v.a(u).a
u=this.KB(s)
if(d.aRt(0,e,s.gaW_(),u,f,t))return!0
u=s.b
u.toString
s=w.a(u).ba$}return!1},
lg(d){var w,v,u=this.aL$
for(w=A.M(this).i("bL.1");u!=null;){v=u.dy
if(!v.w)v=v.z>0
else v=!0
if(v)d.$1(u)
v=u.b
v.toString
u=w.a(v).ba$}}}
C.aZ2.prototype={
bm(d){var w,v,u
this.fN(d)
w=this.aL$
for(v=x.y;w!=null;){w.bm(d)
u=w.b
u.toString
w=v.a(u).ba$}},
be(d){var w,v,u
this.fB(0)
w=this.aL$
for(v=x.y;w!=null;){w.be(0)
u=w.b
u.toString
w=v.a(u).ba$}}}
C.aCT.prototype={
bD(d){var w=new C.all(!0,this.e,null,new A.d_(),A.bV())
w.bC()
w.sc9(null)
return w},
bM(d,e){var w
x.cQ.a(e)
e.sue(0,!0)
w=this.e
if(!w.u(0,e.aE)){e.aE=w
e.arx()}}}
C.all.prototype={
sue(d,e){return},
gmL(){var w=this.S$
return w!=null},
gjp(){var w=this.S$
return w!=null},
G3(d){var w=d==null?A.el_(null):d
w.sW9(this.aE)
return w}}
C.aJp.prototype={
eT(d){return new C.b_Q(A.jG(null,null,x.dk),this,B.e_)},
bD(d){var w=new C.aHu(0,null,null,A.bV())
w.bC()
return w}}
C.b_Q.prototype={}
var z=a.updateTypes(["C(jd)","C(iL)","C(pT)","c(T?)","iL()","~()","a3<~>()","c(iL)","K<pT>(@)","Mr(A)","K<jd>(@)","C(Ij)","p(iL,iL)","EE(S<c,@>)","C(EE)","p(iL)","a3<K<jd>>()","c(jd)","a3<jd?>()","bv(K<jd>)","a3<~>(iL)","K<lO>(@)","K<iL>(@)","a3<jd>({categoria!c,contexto!c,itemKey!c,itemLabel!c,tipo!c})","a3<K<pT>>()","C(b2<c,fD>)","C(pA)","~(iL)","IG(A,aE)","p(+(p,pA),+(p,pA))","jd()","h({colunas!p,construir!h(A,p),total!p})","C(S<c,@>)","jd(S<c,@>)","a3<K<pT>>?()"])
C.dSR.prototype={
$1(d){return J.cK(d,x.N,x.z)},
$S:46}
C.dUO.prototype={
$1(d){return d.length!==0},
$S:1}
C.dWi.prototype={
$1(d){return J.E(J.t(d,"aprofundamento"),!0)},
$S:19}
C.dWj.prototype={
$1(d){return C.Vj(J.t(d,"titulo"))},
$S:82}
C.dWk.prototype={
$1(d){return d.length!==0},
$S:1}
C.dWl.prototype={
$1(d){return!C.ecC(d)},
$S:19}
C.dWm.prototype={
$1(d){return C.Vj(J.t(d,"titulo"))},
$S:82}
C.dWn.prototype={
$1(d){return d.length!==0},
$S:1}
C.dWo.prototype={
$1(d){return!C.ecC(d)},
$S:19}
C.dWp.prototype={
$1(d){var w=A.V("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.p(A.a4(d.toLowerCase(),w," ")),"nao confunda")},
$S:1}
C.dWq.prototype={
$1(d){var w=A.V("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.p(A.a4(d.toLowerCase(),w," ")),"pegadinha")},
$S:1}
C.dUo.prototype={
$2(d,e){return B.m.a3(d*17+e,1000003)},
$S:43}
C.dRb.prototype={
$1(d){return d.length!==0},
$S:1}
C.e2t.prototype={
$1(d){return B.b.p(d)},
$S:6}
C.e2u.prototype={
$1(d){return d.length!==0},
$S:1}
C.e2v.prototype={
$1(d){return d.length!==0},
$S:1}
C.e2w.prototype={
$1(d){return d.length!==0},
$S:1}
C.dZh.prototype={
$1(d){var w=D.d2F.h(0,d)
return w==null?d:w},
$S:6}
C.dTV.prototype={
$1(d){var w=d.length
return w>3&&B.b.cU(d,"s")?B.b.Z(d,0,w-1):d},
$S:6}
C.dTU.prototype={
$1(d){return this.a.k(0,this.b.$1(d))},
$S:1}
C.e1M.prototype={
$5(d,e,f,g,h){var w,v,u,t,s,r
for(w=C.a5_(d,h),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.L)(w),++s,t=!1){r=w[s]
u.push(new A.d6([r,e,f,t?g:0]))}},
$S:1569}
C.e1T.prototype={
$1(d){var w=d==null?null:B.b.p(J.a0(d))
return w==null?"":w},
$S:106}
C.e1O.prototype={
$1(d){var w,v=this.a.h(0,d)
if(!x.j.b(v))return I.bd
w=J.fs(v,x.f)
w=A.eN(w,new C.e1P(),w.$ti.i("N.E"),x.P)
w=A.I(w,A.M(w).i("N.E"))
return w},
$S:637}
C.e1P.prototype={
$1(d){return J.cK(d,x.N,x.z)},
$S:46}
C.e1R.prototype={
$1(d){var w
if(x.j.b(d)){w=J.bI(d,this.a,x.N).bI(0,new C.e1S())
w=A.I(w,w.$ti.i("N.E"))}else w=B.t
return w},
$S:368}
C.e1S.prototype={
$1(d){return d.length!==0},
$S:1}
C.e1Q.prototype={
$1(d){var w,v,u,t,s=this.a,r=J.Q(d),q=this.b
q.$5(s.$1(r.h(d,"titulo")),13,!0,14,70)
for(w=this.c.$1(r.h(d,"itens")),v=w.length,u=0;u<w.length;w.length===v||(0,A.L)(w),++u)q.$5("- "+w[u],11,!1,3,88)
t=s.$1(r.h(d,"nota"))
if(t.length!==0)q.$5(t,10,!1,5,92)},
$S:243}
C.e1N.prototype={
$1(d){var w=A.V("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.t(d,"destaque"))
return!w.b.test(v)},
$S:19}
C.e0p.prototype={
$1(d){return""+d+" 0 R"},
$S:33}
C.e0q.prototype={
$1(d){return this.a.E(0,B.fy.bL(d))},
$S:2}
C.dRR.prototype={
$1(d){var w=d==null?null:B.b.p(J.a0(d))
return w==null?"":w},
$S:106}
C.dRH.prototype={
$1(d){var w,v=this.a.h(0,d)
if(x.j.b(v)){w=J.fs(v,x.f)
w=A.eN(w,new C.dRI(),w.$ti.i("N.E"),x.P)
w=A.I(w,A.M(w).i("N.E"))}else w=A.a([],x.t)
return w},
$S:637}
C.dRI.prototype={
$1(d){return J.cK(d,x.N,x.z)},
$S:46}
C.dRB.prototype={
$1(d){var w=A.V("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.t(d,"destaque"))
return!w.b.test(v)},
$S:19}
C.dRJ.prototype={
$1(d){return B.k.aZ(d,1)},
$S:140}
C.dRP.prototype={
$6(d,e,f,g,h,i){var w=h?"F2":"F1",v=this.a
return"BT /"+w+" "+g+" Tf "+i+" rg "+A.n(v.$1(e))+" "+A.n(v.$1(f))+" Td ("+C.f_b(d)+") Tj ET"},
$S:1571}
C.dRM.prototype={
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
$S:1572}
C.dRA.prototype={
$5$borda(d,e,f,g,h){var w=f*0.5523,v=this.a,u=d+f,t=e+w,s=d+w,r=e+f,q=d-w,p=d-f,o=e-w,n=e-f,m=A.n(v.$1(u))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(u))+" "+A.n(v.$1(t))+" "+A.n(v.$1(s))+" "+A.n(v.$1(r))+" "+A.n(v.$1(d))+" "+A.n(v.$1(r))+" c "+A.n(v.$1(q))+" "+A.n(v.$1(r))+" "+A.n(v.$1(p))+" "+A.n(v.$1(t))+" "+A.n(v.$1(p))+" "+A.n(v.$1(e))+" c "+A.n(v.$1(p))+" "+A.n(v.$1(o))+" "+A.n(v.$1(q))+" "+A.n(v.$1(n))+" "+A.n(v.$1(d))+" "+A.n(v.$1(n))+" c "+A.n(v.$1(s))+" "+A.n(v.$1(n))+" "+A.n(v.$1(u))+" "+A.n(v.$1(o))+" "+A.n(v.$1(u))+" "+A.n(v.$1(e))+" c h"
return h?g+" RG 2 w "+m+" S":g+" rg "+m+" f"},
$4(d,e,f,g){return this.$5$borda(d,e,f,g,!1)},
$S:1573}
C.dRy.prototype={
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
$S:190}
C.dRN.prototype={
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
$S:1574}
C.dRO.prototype={
$5$rotulo(d,e,f,g,h){var w=this.a.a,v=this.b
v="0.02 0.16 0.37 RG 2 w [2 4] 0 d "+A.n(v.$1(d))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(f))+" "+A.n(v.$1(g))+" l S [] 0 d\n"
w.a+=v
if(h.length!==0)this.c.$3(f,g,h)},
$4(d,e,f,g){return this.$5$rotulo(d,e,f,g,"")},
$S:1575}
C.dRG.prototype={
$6$cor$largura(d,e,f,g,h,i){var w=this.a.a,v=this.b
v=h+" RG "+A.n(v.$1(i))+" w 1 J "+A.n(v.$1(d))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(f))+" "+A.n(v.$1(g))+" l S\n"
w.a+=v},
$4(d,e,f,g){return this.$6$cor$largura(d,e,f,g,"0.00 0.36 1.00",3)},
$S:1576}
C.dRz.prototype={
$0(){var w,v,u="0.41 0.45 0.51",t=this.a,s=this.b,r=this.c,q=r+8
t.$6$cor$largura(s+2,q,s+148,q,u,2)
for(s+=18,q=r+5,w=0;w<5;++w){v=s+w*28
t.$6$cor$largura(v,q,v-5,r,u,1.4)}},
$S:0}
C.dRL.prototype={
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
$5$maoDireitaX$maoDireitaY(d,e,f,g,h){return this.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,"0.00 0.36 1.00",!1,g,h,null,null,!1,!1,!1)},
$6$maoDireitaX$maoDireitaY$triste(d,e,f,g,h,i){return this.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,"0.00 0.36 1.00",!1,g,h,null,null,!1,!1,i)},
$6$maoDireitaX$maoDireitaY$mascara(d,e,f,g,h,i){return this.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,"0.00 0.36 1.00",!1,g,h,null,null,i,!1,!1)},
$6$cor$sentada$triste(d,e,f,g,h,i){var w=null
return this.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,g,!1,w,w,w,w,!1,h,i)},
$9$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$sentada$triste(d,e,f,g,h,i,j,k,l){return this.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,"0.00 0.36 1.00",!1,g,h,i,j,!1,k,l)},
$8$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY(d,e,f,g,h,i,j,k){return this.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,"0.00 0.36 1.00",g,h,i,j,k,!1,!1,!1)},
$4$cor(d,e,f,g){var w=null
return this.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,g,!1,w,w,w,w,!1,!1,!1)},
$S:1577}
C.dRK.prototype={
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
$S:190}
C.dRw.prototype={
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
$S:190}
C.dRC.prototype={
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
$S:1578}
C.dRu.prototype={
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
$S:190}
C.dRx.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j="0.02 0.16 0.37",i="0.00 0.36 1.00"
for(w=k.a,v=k.r,u=v.length===0,t=k.b,s=k.c,r=k.d,q=k.e,p=k.f,o=k.w;n=w.length,n<=d;){m=new A.eC("")
l="1 1 1 rg 0 0 "+A.n(t.$1(842))+" "+A.n(t.$1(595))+" re f\n"
m.a=l
l+=A.n(s.$5(44,543,118,20,j))+"\n"
m.a=l
l+=A.n(r.$6(q.toUpperCase(),56,550,10,!0,"1 1 1"))+"\n"
m.a=l
n=l+(A.n(r.$6("continuacao - pagina "+(n+1),648,550,11,!0,i))+"\n")
m.a=n
n+=A.n(r.$6(B.c.gM(p),48,519,16,!0,j))+"\n"
m.a=n
m.a=n+(A.n(r.$6(u?o:v,48,503,10,!0,i))+"\n")
w.push(m)}return w[d]},
$S:1579}
C.dRQ.prototype={
$1(d){return d===0?399:483},
$S:165}
C.dRE.prototype={
$1(d){var w,v=J.t(d,"itens")
if(x.j.b(v)){w=J.bI(v,this.a,x.N).bI(0,new C.dRF())
w=A.I(w,w.$ti.i("N.E"))}else w=A.a([],x.s)
return w},
$S:1580}
C.dRF.prototype={
$1(d){return d.length!==0},
$S:1}
C.dRv.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n
for(w=this.a.$1(d),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.L)(w),++t)u+=C.a5_("- "+w[t],56).length
w=this.b
v=J.Q(d)
s=w.$1(v.h(d,"nota"))
r=s.length===0
q=r?0:C.a5_(s,58).length
p=C.VA(d)
o=w.$1(v.h(d,"resumo"))
w=o.length===0
n=w?0:C.a5_(o,54).length
v=p.length===0?0:17
w=w?0:n*11+5
r=r?0:20+q*11
return 52+v+w+u*11.5+r+16},
$S:638}
C.dRD.prototype={
$1(d){return this.a.E(0,B.fy.bL(d))},
$S:2}
C.c5n.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=o.e
n===$&&A.e()
w=n.gB(0)
n=this.b
v=n?38:32
u=A.r(999)
t=A.a([new A.bw(0,B.am,H.jk.j(o.a.d?0.32:0.18),B.mQ,12)],x.V)
s=A.r(999)
o=n?16:12
r=A.d("Acessar",p,p,p,p,p,A.ae(p,p,D.df,p,p,p,p,p,p,p,p,n?13:11.5,p,p,B.V,p,p,!0,p,0.2,p,p,p,p,p,p),p,p,p)
q=x.p
return A.w(p,A.dU(s,new A.aL(B.v,p,B.X,B.u,A.a([new A.B(new A.P(o,0,o,0),A.G(A.a([r,Ab.jQ,A.an(B.EQ,D.df,p,p,p,n?17:15)],q),B.i,p,B.d,B.F,0,p),p),A.ba(-12,A.lE(B.v,0.32,A.w(p,p,B.h,p,p,new A.u(p,p,p,p,p,new A.b1(B.a2,B.aE,B.P,A.a([B.f.j(0),B.f.j(0.55),B.f.j(0)],x.W),p,p),B.l),p,p,p,p,p,p,p,34),p),p,p,-56+w*190,p,-12,p)],q),p),B.a1,p),B.h,p,p,new A.u(p,p,p,u,t,D.c3u,B.l),p,v,p,p,p,p,p,p)},
$S:230}
C.dKc.prototype={
$2(d,e){return A.db(new C.dKb(this.a))},
$S:234}
C.dKb.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=e.b,i=A.a([],x.p)
for(w=e.d+40,v=this.a,u=0;u<8;++u){t=D.cw8[u].a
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
l=A.d(s,k,1,k,k,!1,new A.v(!0,l,k,k,k,k,p,B.V,k,1.4,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)
i.push(new A.dA(r*j+(t*16-4),k,k,-20+n*w,k,k,new A.nW(A.aha(-0.06+n*0.12),k,B.v,!0,k,l,k),k))}return new A.aL(B.Q,k,B.X,B.u,i,k)},
$S:98}
C.e4D.prototype={
$1(d){return d.length!==0},
$S:1}
C.dLQ.prototype={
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
return new A.aL(B.v,s,B.X,B.u,A.a([A.cM(0,A.cD(s,s,s,new C.aVi(v,u,r,this.b,s),B.ay),s,0,0,0),A.f0(A.eQ(B.v,A.an(Bp.OO,r,s,s,s,19),s,1-0.12*t,s,s),new A.q(0,1.6*t))],x.p),s)},
$S:53}
C.dWr.prototype={
$0(){return A.J(x.N,x.P)},
$S:1582}
C.dY5.prototype={
$1(d){return B.b.p(d)},
$S:6}
C.dY6.prototype={
$1(d){return d.length!==0},
$S:1}
C.e3_.prototype={
$1(d){var w,v=A.V('[\\\\/:*?"<>|\\u0000-\\u001F]',!0,!1,!1,!1)
v=A.a4(d,v," ")
w=A.V("\\s+",!0,!1,!1,!1)
v=A.a4(v,w," ")
w=A.V("\\s+-\\s+",!0,!1,!1,!1)
v=A.a4(v,w," - ")
w=A.V("( - )+",!0,!1,!1,!1)
v=B.b.p(A.a4(v,w," - "))
w=A.V("^[. -]+|[. -]+$",!0,!1,!1,!1)
return A.a4(v,w,"")},
$S:6}
C.e4K.prototype={
$1(d){return B.b.p(d)},
$S:6}
C.e4L.prototype={
$1(d){return d.length!==0},
$S:1}
C.dWJ.prototype={
$1(d){return d.a>=this.a},
$S:1583}
C.dWK.prototype={
$1(d){return d.b},
$S:1584}
C.e_A.prototype={
$1(d){return B.b.k(E.dD(d.b+" "+d.d),this.a)},
$S:z+1}
C.e5L.prototype={
$1(d){var w=d.a,v=w.length
if(v===0)return 0
return B.m.a3((w.charCodeAt(0)+w.charCodeAt(v-1))*this.a,100)},
$S:z+15}
C.e5K.prototype={
$2(d,e){var w=this.a
return J.qU(w.$1(d),w.$1(e))},
$S:z+12}
C.dYE.prototype={
$1(d){return E.dD(d.b)},
$S:z+7}
C.dYF.prototype={
$1(d){return E.dD(d.r)},
$S:z+7}
C.dYg.prototype={
$1(d){return this.a},
$S:z+8}
C.dYh.prototype={
$0(){return $.aus.H(0,this.a)},
$S:z+34}
C.dYi.prototype={
$0(){return C.aut(this.a)},
$S:z+24}
C.e3g.prototype={
$1(d){return d.toUpperCase()},
$S:6}
C.e0S.prototype={
$1(d){return d.d.length!==0},
$S:z+0}
C.e6i.prototype={
$1(d){var w
if(d.d.length!==0){w=d.r
w=w.gbA(w)}else w=!1
return w},
$S:z+0}
C.dYW.prototype={
$1(d){return d.d.length!==0},
$S:z+0}
C.ccK.prototype={
$2(d,e){var w=null,v=e.b>=760?2:1,u=A.r(12),t=this.a
return A.x(A.a([A.aO(A.w(w,A.d(t.c,w,w,w,w,w,Bu.J7,B.I,w,w),B.h,w,D.aJf,new A.u(D.d4,w,w,u,w,w,B.l),w,w,w,w,Bx.jw,w,w,w),w,w,w),new A.aa(w,46,A.cD(w,w,w,new C.b34(t.e,v,w),B.ay),w),t.f.$3$colunas$construir$total(v,t.r,t.d)],x.p),B.as,w,B.d,B.e,0,B.j)},
$S:130}
C.dMy.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=e.an(0,d).gdz()
if(n===0)return
w=e.an(0,d).fA(0,n)
for(v=this.a,u=w.a,t=w.b,s=d.a,r=d.b,q=this.b,p=0;p<n;){o=p+4
if(o>n)o=n
v.bR(new A.q(s+u*p,r+t*p),new A.q(s+u*o,r+t*o),q)
p+=9}},
$S:1585}
C.cj1.prototype={
$1(d){var w=this.a,v=$.aM.b_$.x.h(0,w.e)
w=w.c
if(w==null||v==null)return
w=w.qj(x.w)
w=w==null?null:w.w.ax
A.tL(v,0.06,B.ix,B.fc,w===!0?B.a_:A3.mf)},
$S:4}
C.cj2.prototype={
$0(){return this.a.d.push(this.b)},
$S:0}
C.cj3.prototype={
$0(){return this.a.d.pop()},
$S:0}
C.cj6.prototype={
$2(d,e){var w=x.dJ
return new A.dI(e,!1,A.hj(d,new A.aZ(e,new A.aN(D.dkw,B.G,w),w.i("aZ<br.T>")),null,!0),null)},
$S:71}
C.cj4.prototype={
$0(){return this.a.aIc(!0)},
$S:0}
C.cj5.prototype={
$0(){return this.a.aIc(!1)},
$S:0}
C.cvt.prototype={
$1(d){return d.length!==0},
$S:1}
C.cvw.prototype={
$2(d,e){var w=null
return A.G(A.a([A.an(d,D.d4,w,w,w,15),Ab.jQ,A.d(e,w,1,w,w,!1,D.eeT,w,w,w)],x.p),B.i,w,B.d,B.F,0,w)},
$S:319}
C.cvv.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.cvu.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.cvs.prototype={
$3(d,e,f){return A.fj(A.f0(f,new A.q(0,16*(1-e))),null,e)},
$S:90}
C.cvx.prototype={
$2(b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6="Personagem do mapa: cena propria e exclusiva do artigo ",b7=c0.b,b8=b7>=720
b7=isFinite(b7)?b7:720
w=this.b
v=B.c.gM(w)
u=b8?30:18
t=b8?30:18
s=A.r(6)
r=this.a
s=A.w(b5,A.d(r.y,b5,1,b5,b5,!1,A.ae(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,11,b5,b5,B.V,b5,b5,!0,b5,1.2,b5,b5,b5,b5,b5,b5),b5,b5,b5),B.h,b5,b5,new A.u(D.df,b5,b5,s,b5,b5,B.l),b5,b5,b5,b5,B.fr,b5,b5,b5)
q=B.k.K(b7-(b8?60:36),120,1e4)
p=A.r(12)
if(v.length>42)o=A.d(v,b5,b5,b5,b5,b5,A.ae(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:18,b5,b5,B.q,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5)
else o=new A.cT(B.b1,B.a2,B.h,A.d(v,b5,1,b5,b5,!1,A.ae(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:21,b5,b5,B.q,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5),b5)
n=x.p
p=A.a([A.w(b5,o,B.h,b5,new A.aE(0,q,0,1/0),new A.u(D.d4,b5,b5,p,b5,b5,B.l),b5,b5,b5,b5,AN.a1B,b5,b5,b5)],n)
if(w.length>1)B.c.v(p,A.a([B.ez,new A.B(Aa.E_,A.d(A.bQ(w,1,b5,A.a5(w).c).a5(0," \xb7 "),b5,b5,b5,b5,b5,D.e6H,b5,b5,b5),b5)],n))
p.push(B.M)
w=r.d
q=w.length===0
o=q?r.c:w
m=A.a([],n)
l=r.c
k=0
for(;;){if(!(k<(q?l:w).split(" \u203a ").length))break
j=A.a([],n)
if(k>0)j.push(D.bAm)
i=(q?l:w).split(" \u203a ")[k]
h=k===(q?l:w).split(" \u203a ").length-1?D.d4:D.df
j.push(A.d(i,b5,b5,b5,b5,b5,new A.v(!0,h,b5,b5,b5,b5,12.5,B.q,b5,b5,b5,b5,1.3,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5))
B.c.v(m,j);++k}p.push(new A.B(Aa.E_,A.b5(b5,b5,b5,A.cG(B.aG,m,B.fk,b5,2,2),!1,b5,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,o,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.S,b5),b5))
w=r.r
if(w.length!==0){q=b8?560:1/0
o=A.r(24)
m=A.ai(D.d4.j(0.34),1.2)
l=A.a([new A.bw(0,B.am,D.df.j(0.16),B.hI,26)],x.V)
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
break}i=A.r(17)
if(C.e69(w)!=null){h=C.e69(w)
h.toString
h=new A.op(h,B.cT,B.v,960,B.jx,b5,b5,A.w(B.v,D.a4Z,B.h,b5,b5,b5,b5,b5,D.aAp,b5,b5,b5,b5,b5),D.fiW)}else h=A.w(B.v,D.a4Z,B.h,b5,b5,b5,b5,b5,D.aAp,b5,b5,b5,b5,b5)
h=A.dU(i,new By.jn(1.3333333333333333,new A.ft(B.f,!0,h,b5),b5),B.a1,b5)
i=A.r(999)
g=A.ai(D.df,1.6)
f=r.w
if(f.length!==0)w=f
else{w=D.amQ.h(0,w)
if(w==null)w=""}B.c.v(p,A.a([B.bx,new A.bM(B.v,b5,b5,new A.b7(new A.aE(0,q,0,1/0),A.w(b5,A.b5(b5,b5,b5,A.x(A.a([h,new A.B(H.a22,A.G(A.a([D.byR,B.j1,D.bat,B.ag,A.w(B.v,A.d(w,b5,b5,b5,b5,b5,D.axI,b5,b5,b5),B.h,b5,D.aJX,new A.u(H.jk,b5,g,i,b5,b5,B.l),b5,b5,D.ffX,b5,D.b9y,b5,b5,b5)],n),B.i,b5,B.d,B.e,0,b5),b5)],n),B.as,b5,B.d,B.e,0,B.j),!1,b5,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,j,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.S,b5),B.h,b5,b5,new A.u(B.f,b5,m,o,l,b5,B.l),b5,b5,D.ff0,b5,B.dS,b5,b5,b5),b5),b5)],n))}w=A.a([new A.bM(B.a2,b5,b5,new A.cT(B.b1,B.a2,B.h,s,b5),b5),B.bx,A.x(p,B.as,b5,B.d,B.e,0,B.j),B.cS],n)
s=r.z
q=s instanceof A.aa
if(q){p=r.f
B.c.v(w,A.a([r.bQR(p.length,C.feG(A.a7(["ramos",p],x.N,x.z))),B.bx],n))}if(!q)w.push(s)
else{s=A.ba(14,A.cD(b5,b5,b5,new C.aQW(b5),B.ay),b5,b5,10,b5,14,2)
q=A.a([],n)
for(p=r.f,o=x.w,m=this.c,e=r.Q,d=e!=null,l=r.as,j=x.O,k=0;k<p.length;k=a0){i=A.a([],n)
if(k>0)i.push(B.aK)
a0=k+1
a1=new A.aL(B.Q,b5,B.X,B.h,A.a([new A.B(H.a1X,r.btm(m,k,r.bHa(m,k)),b5),new A.dA(0,8,b5,b5,b5,b5,A.G(A.a([A.w(B.v,A.d(""+a0,b5,b5,b5,b5,b5,D.axI,b5,b5,b5),B.h,b5,b5,H.tT,b5,22,b5,b5,b5,b5,b5,22),new A.lS(new C.b_p(b5),b5,H.av2,b5,b5)],n),B.i,b5,B.d,B.e,0,b5),b5)],n),b5)
a2=d&&e===k
a3=d&&!a2
a4=A.ad(m,B.al,o).w.ax
if(a3)a1=new C.aCT(new A.XL(2.4,2.4,b5),a1,b5)
h=k<l.length?l[k]:b5
g=a2&&!a4?1.035:1
f=a4?B.a_:A3.mf
a5=a3?0.34:1
a6=a4?B.a_:A8.fO
a7=A.a([a1],n)
if(d){a8=a2?"bloco-mapa-narrado-atual":"bloco-mapa-narrado-esmaecido"
a9=a4?B.a_:A8.fO
b0=a3?B.kq:B.K
b1=new A.ao(16,16)
if(a2){b2=new A.av(D.aVL,3,B.B,-1)
b3=new A.bs(b2,b2,b2,b2)}else b3=b5
b4=a2?D.c7B:b5
a7.push(new A.dA(0,0,0,0,b5,b5,new A.dR(!0,A.i6(b5,b5,B.h,b5,B.ad,new A.u(b0,b5,b3,new A.aC(b1,b1,b1,b1),b4,b5,B.l),a9,b5,b5,new A.z(a8,j),b5,b5,b5,b5),b5),b5))}i.push(new A.hr(new A.Wa(new A.W8(new A.aL(B.Q,b5,B.X,B.h,a7,b5),a5,B.aw,a6,b5,b5),g,B.a2,B.aw,f,b5,b5),h))
B.c.v(q,i)}w.push(new A.aL(B.Q,b5,B.X,B.u,A.a([s,A.x(q,B.as,b5,B.d,B.e,0,B.j)],n),b5))}return A.w(b5,A.x(w,B.as,b5,B.d,B.e,0,B.j),B.h,b5,b5,D.aL4,b5,b5,D.fmJ,b5,new A.P(u,20,t,24),b5,b5,1/0)},
$S:268}
C.dTF.prototype={
$2(d,e){return new A.b2(J.a0(d),e,x.e1)},
$S:280}
C.dYB.prototype={
b0v(d,e,a0){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$$3=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:g=r.b
if(g==null){w=1
break}t=4
w=7
return A.b(r.c.a1(d).ar(0,"chave, metadados").a8("user_id",g.a).bh(0,e,!1).c0(500).aw(0,B.ee),$async$$3)
case 7:q=a2
p=A.a([],x.s)
for(g=J.du(q,x.P),l=A.M(g),g=new A.b8(g,g.gD(g),l.i("b8<b6.E>")),l=l.i("b6.E"),k=r.d;g.t();){j=g.d
o=j==null?l.a(j):j
j=J.t(o,"chave")
i=j==null?null:B.b.p(J.a0(j))
n=i==null?"":i
if(J.al(n)===0)continue
J.b9(p,n)
m=C.euq(J.t(o,"metadados"))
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
$3(d,e,f){return this.b0v(d,e,f)},
$S:1586}
C.dYz.prototype={
$0(){var w=0,v=A.m(x.a),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$0=A.i(function(d,a0){if(d===1){t.push(a0)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.a.a1("mapas_sugeridos").ar(0,"chave, titulo, subtitulo, categoria, metadados").a8("ativo",!0).bh(0,"ordem",!0).c0(60).aw(0,B.ee),$async$$0)
case 6:r=a0
for(n=J.du(r,x.P),m=A.M(n),n=new A.b8(n,n.gD(n),m.i("b8<b6.E>")),l=s.b,k=s.c,j=x.N,i=x.z,m=m.i("b6.E");n.t();){h=n.d
q=h==null?m.a(h):h
h=J.t(q,"chave")
g=h==null?null:B.b.p(J.a0(h))
p=g==null?"":g
if(J.al(p)===0)continue
l.push(p)
o=A.J(j,i)
h=J.t(q,"titulo")
h=h==null?null:B.b.p(J.a0(h))
if(h==null)h=""
J.bC(o,"label",h)
h=J.t(q,"categoria")
h=h==null?null:B.b.p(J.a0(h))
if(h==null)h=""
J.bC(o,"categoria",h)
J.ea(o,C.euq(J.t(q,"metadados")))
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
$S:25}
C.dYA.prototype={
$0(){var w=0,v=A.m(x.a),u=1,t=[],s=this,r,q,p,o,n
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.b.a1("mapas_sobre").ar(0,"titulo, descricao, quando_usar, cor, icone").a8("ativo",!0).bh(0,"ordem",!0).c0(20).aw(0,B.ee),$async$$0)
case 6:r=e
q=J.du(r,x.P)
q=new A.ab(q,new C.dYx(),A.M(q).i("ab<b6.E,EE>")).bI(0,new C.dYy())
p=A.I(q,q.$ti.i("N.E"))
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
$S:25}
C.dYx.prototype={
$1(d){var w=J.Q(d)
return new C.EE(C.e4(w.h(d,"titulo")),C.e4(w.h(d,"descricao")),C.e4(w.h(d,"quando_usar")),C.e4(w.h(d,"cor")),C.e4(w.h(d,"icone")))},
$S:z+13}
C.dYy.prototype={
$1(d){return d.a.length!==0},
$S:z+14}
C.dYX.prototype={
$1(d){if(J.bA(d))$.a4Z=this.a},
$S:z+19}
C.dYY.prototype={
$1(d){$.a4Z=this.a},
$S:13}
C.dYZ.prototype={
$0(){var w=0,v=A.m(x.v),u,t=2,s=[],r,q,p,o
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=C
w=7
return A.b(C.dSn(),$async$$0)
case 7:r=o.f8E(e)
if(J.al(r)===0)$.a4Z=null
else $.esQ=new A.aF(Date.now(),0,!1)
u=r
w=1
break
t=2
w=6
break
case 4:t=3
p=s.pop()
$.a4Z=null
throw p
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+16}
C.dYu.prototype={
$1(d){var w=d.r
return w.gbA(w)},
$S:z+0}
C.dZE.prototype={
$1(d){var w=!1
if(d.b==="mapa_mental")if(d.d.length!==0){w=d.r
w=w.gbA(w)||d.y}return w},
$S:z+0}
C.dZF.prototype={
$1(d){return d.d},
$S:z+17}
C.dTt.prototype={
$1(d){return this.b0q(d)},
b0q(d){var w=0,v=A.m(x.a),u=this
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=J.bT(d)?2:3
break
case 2:w=4
return A.b(A_.wc("mapas_conteudo/"+u.a,d),$async$$1)
case 4:case 3:return A.k(null,v)}})
return A.l($async$$1,v)},
$S:1587}
C.dTu.prototype={
$1(d){},
$S:13}
C.dTv.prototype={
$1(d){return A.bP(d,x.N,x.z)},
$S:46}
C.dTw.prototype={
$1(d){var w=C.eeU(d,!0)
w=w==null?null:w.h(0,"item_key")
return J.E(w,this.a)},
$S:19}
C.dQ9.prototype={
$1(d){var w=d.r
return w.gbA(w)},
$S:z+0}
C.dYI.prototype={
$1(d){return null},
$S:13}
C.dYJ.prototype={
$0(){var w=0,v=A.m(x.u),u,t=2,s=[],r=this,q,p,o,n
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
p=r.c
w=7
return A.b(C.b5J(p,r.a,r.b),$async$$0)
case 7:q=e
if(q!=null)$.esP.n(0,p,new A.aF(Date.now(),0,!1))
else $.b5F.H(0,p)
u=q
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
$.b5F.H(0,r.c)
throw n
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+18}
C.dVJ.prototype={
$1(d){return new C.Mr(this.a,null)},
$S:z+9}
C.dpB.prototype={
$1(d){return d.c===this.a},
$S:z+1}
C.dpi.prototype={
$1(d){return Af.G_},
$S:z+21}
C.dpj.prototype={
$1(d){return D.adk},
$S:z+22}
C.dpk.prototype={
$0(){var w=this.a,v=this.b,u=J.Q(v)
w.d=x.fj.a(u.h(v,0))
w.e=x.d.a(u.h(v,1))
v=w.id=!1
w.ok=(J.bA(w.d)?J.bA(w.e):v)?y.f:null},
$S:0}
C.dpl.prototype={
$0(){var w=this.a
w.id=!1
w.ok=y.f},
$S:0}
C.dpb.prototype={
$1(d){return D.G2},
$S:z+10}
C.dpc.prototype={
$1(d){return D.G2},
$S:z+10}
C.dpd.prototype={
$0(){var w,v,u,t,s,r,q=this.a,p=A.c9(q.f,x.N,x.m)
for(u=this.b,t=u.length,s=0;r=u.length,s<r;u.length===t||(0,A.L)(u),++s){w=u[s]
J.bC(p,w.d,w)}for(s=0;s<u.length;u.length===r||(0,A.L)(u),++s){v=u[s]
J.bC(p,v.d+"|"+v.b,v)}q.f=p
q.r=C.f5Y(u)},
$S:0}
C.dpe.prototype={
$0(){return this.a.k4=this.b.a},
$S:0}
C.dpf.prototype={
$0(){return this.a.k4=!1},
$S:0}
C.dpC.prototype={
$1(d){return d.length!==0},
$S:1}
C.dpg.prototype={
$2(d,e){var w=J.a0(d),v=x.N,u=x.z
v=x.f.b(e)?J.cK(e,v,u):A.J(v,u)
return new A.b2(w,v,x.aw)},
$S:1588}
C.dph.prototype={
$0(){var w,v,u,t,s=this,r=s.b,q=s.c
r.cy=q
w=s.d
v=x.N
u=A.cs(w.a,v)
u.v(0,s.e)
u.v(0,s.f)
for(q=J.dr(q),q=q.gT(q);q.t();){t=q.gC(q)
if(t.b.c)u.E(0,t.a)}q=A.I(u,A.M(u).c)
r.w=q
q=A.cs(w.b,v)
q.v(0,s.r)
q=A.kb(q,60,A.M(q).c)
q=A.I(q,A.M(q).i("N.E"))
r.x=q
q=A.c9(w.c,v,x.P)
q.v(0,s.a.a)
r.Q=q
r.y=w.d
r.z=w.e},
$S:0}
C.dp0.prototype={
$0(){var w,v,u=this.a,t=this.c
if(this.b){w=A.a([t],x.s)
v=u.w
B.c.v(w,new A.X(v,new C.doZ(t),A.a5(v).i("X<1>")))
t=w}else{w=u.w
v=A.a5(w).i("X<1>")
t=A.I(new A.X(w,new C.dp_(t),v),v.i("N.E"))}u.w=t},
$S:0}
C.doZ.prototype={
$1(d){return d!==this.a},
$S:1}
C.dp_.prototype={
$1(d){return d!==this.a},
$S:1}
C.dpS.prototype={
$0(){var w=this.a,v=this.b,u=A.a([v],x.s),t=w.x
B.c.v(u,new A.X(t,new C.dpR(v),A.a5(t).i("X<1>")))
w.x=A.bQ(u,0,A.cu(60,"count",x.S),x.N).by(0)},
$S:0}
C.dpR.prototype={
$1(d){return d!==this.a},
$S:1}
C.doF.prototype={
$0(){var w=this.a,v=this.b,u=v.c
w.as=u==="previdenciario"?"leis_especiais":u
w.dy=v
w.fr=this.c
w.ay=""
w.CW=60
w.cx="todos"
w.fx=D.G1
w.fy=D.zf
if(u==="materias")v=D.zg
else{u=v.r
v=$.ece.h(0,u.length!==0?u:v.a)
if(v==null)v=D.zg}w.go=v
w.k1=B.c.gae(v)
w.at="todos"},
$S:0}
C.doG.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.doH.prototype={
$0(){var w=this.b
w.fx=this.a.a
w.k1=!1},
$S:0}
C.doI.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.doJ.prototype={
$1(d){return D.zg},
$S:z+8}
C.doK.prototype={
$0(){var w=this.a
w.go=this.b
w.k1=!1},
$S:0}
C.doL.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.doM.prototype={
$0(){var w=this.a,v=this.b
w.fr=v
w.ay=""
v=v.c
w.fy=v
w.k1=v.length===0},
$S:0}
C.doN.prototype={
$0(){var w,v,u,t,s,r=null,q=this.a,p=A.a([],x.b)
for(v=J.af(this.b);v.t();){w=v.gC(v)
u=w.a
t=w
s=t.d
t=s==null||s.length===0?t.c:s
s=w.e
J.b9(p,new M.Co(u,t,A.n(s==null?"":s),r,r,r,r,r))}q.fy=p
q.k1=!1},
$S:0}
C.doO.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.dqo.prototype={
$0(){var w=this.a
w.fr=null
w.fy=D.zf
w.k1=!1
w.ay=""},
$S:0}
C.dqp.prototype={
$0(){var w=this.a
w.dy=null
w.fx=D.G1
w.fy=D.zf
w.k1=!1
w.ay=""},
$S:0}
C.dqq.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.dqb.prototype={
$0(){return this.a.k3=!0},
$S:0}
C.dqc.prototype={
$0(){var w=this.a,v=A.c9(w.f,x.N,x.m),u=this.b,t=u.d
J.bC(v,t,u)
J.bC(v,t+"|"+u.b,u)
w.f=v
if(this.c&&w.r!=null){v=w.r
v.toString
w.r=v+1}},
$S:0}
C.dqd.prototype={
$0(){return this.a.k3=!1},
$S:0}
C.doP.prototype={
$0(){return this.a.k3=!0},
$S:0}
C.doQ.prototype={
$0(){var w,v,u,t,s,r=this.a,q=A.c9(r.f,x.N,x.m)
for(u=this.b,t=J.cW(u),s=t.gT(u);s.t();){w=s.gC(s)
J.bC(q,w.d,w)}for(u=t.gT(u);u.t();){v=u.gC(u)
J.bC(q,v.d+"|"+v.b,v)}r.f=q},
$S:0}
C.doR.prototype={
$1(d){return d.b===this.a.a.b},
$S:z+0}
C.doS.prototype={
$0(){return J.eE(this.a)},
$S:z+30}
C.doT.prototype={
$0(){return this.a.k3=!1},
$S:0}
C.doU.prototype={
$1(d){return new C.Mr(this.a.a,null)},
$S:z+9}
C.doV.prototype={
$0(){return this.a.cy=this.b},
$S:0}
C.dpq.prototype={
$1(d){return d.a==="mapa_mental"},
$S:639}
C.dpr.prototype={
$1(d){return d.a!=="mapa_mental"},
$S:639}
C.dps.prototype={
$1(d){var w,v,u,t,s,r=this,q=null,p=x.p,o=r.a,n=r.b,m=r.c
n=A.a([A.aO(A.w(q,q,B.h,q,q,new A.u(B.f.j(0.18),q,q,A.r(999),q,q,B.l),q,6,q,q,q,q,q,48),q,q,q),B.J,A.G(A.a([D.bbh,A.bd(q,q,q,q,B6.F_,q,q,new C.dpp(d),q,q,q,"Fechar",q)],p),B.i,q,B.d,B.e,0,q),B.a8,o.aAv(d,n,0,!0,m.k(0,n.a)),B.J,D.ept,B.Z],p)
for(w=A.h6(r.d,0,x.dr),v=J.af(w.a),w=w.b,u=new A.fR(v,w);u.t();){t=u.c
t=t>=0?new A.W(w+t,v.gC(v)):A.ay(A.d7())
s=t.b
B.c.v(n,A.a([o.aAv(d,s,t.a+1,!1,m.k(0,s.a)),B.Z],p))}return A.ck(!0,A.w(q,A.dp(A.x(n,B.as,q,B.d,B.e,0,B.j),q,B.E,q,q,q,q,!1,B.C),B.h,q,q,D.aL9,q,q,q,B.ft,BC.DY,q,q,q),B.W,!1)},
$S:59}
C.dpp.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
C.dpa.prototype={
$0(){A.ag(this.a,!1).aK(this.b.a)
return null},
$S:0}
C.dpU.prototype={
$1(d){var w=null
return A.ck(!0,A.w(w,A.x(A.a([A.w(w,D.byu,B.h,w,w,new A.u(B.bU.j(0.16),w,A.ai(B.bU.j(0.4),1),w,w,w,B.ac),w,58,w,w,w,w,w,58),B.a8,D.ewA,B.M,D.eo4,B.bx,A.cF(AJ.ayT,w,new C.dpT(d),A.c7(B.bU,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),B.i,w,B.d,B.F,0,B.j),B.h,w,w,D.aLu,w,w,w,B.ft,D.b8F,w,w,w),B.W,!1)},
$S:59}
C.dpT.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
C.dqr.prototype={
$2(d,e){if(!d)this.a.aIe()},
$S:260}
C.dqe.prototype={
$1(d){var w=null
return A.aO(new A.b7(D.Xt,d,w),w,w,w)},
$S:338}
C.dqf.prototype={
$0(){var w,v=this.a
if(v.id)v=D.dmR
else{w=v.ok
v=w!=null&&this.b.length===0?v.a1p(w,v.gbH7()):v.bxx(this.b)}return v},
$S:102}
C.dpV.prototype={
$1(d){return E.dD(d.x)===E.dD(this.a.a)},
$S:z+1}
C.dpW.prototype={
$0(){var w=this.a.a,v=E.dD(w)
return new C.iL("materia:"+A.a4(v," ","-"),w,"materias","Tema \xb7 "+this.b.a,"Mat\xe9ria jur\xeddica brasileira: "+w+".","","","",w)},
$S:z+4}
C.dpA.prototype={
$3(d,e,f){return D.b_x},
$S:75}
C.dp1.prototype={
$0(){return this.a.BI("favoritos")},
$S:0}
C.dp2.prototype={
$0(){return this.a.BI("recentes")},
$S:0}
C.dp3.prototype={
$0(){return this.a.BI("sugeridos")},
$S:0}
C.dp4.prototype={
$0(){return this.a.BI("sobre")},
$S:0}
C.dp6.prototype={
$1(d){var w=this.a
return w.l(new C.dp5(w,d))},
$S:2}
C.dp5.prototype={
$0(){var w=this.a
w.ax=this.b
w.ch=30},
$S:0}
C.dp7.prototype={
$0(){this.a.cn(0,B.bO)
this.b.$1("")},
$S:0}
C.dpY.prototype={
$2(d,e){return B.U},
$S:11}
C.dpX.prototype={
$2(d,e){return this.a.bma(this.b[e],e)},
$S:28}
C.dp9.prototype={
$0(){return this.a.tO(this.b)},
$S:0}
C.dp8.prototype={
$0(){var w=this.b
return this.a.ajW(w.a,w,w.b)},
$S:0}
C.dpv.prototype={
$2(d,e){var w=null,v=e.b>=640?3:2,u=this.a,t=u.c
t.toString
t=A.bN(t,B.br)
t=t==null?w:t.gbX()
return A.p7(w,B.E,new A.la(v,10,10,1,68*(t==null?B.aM:t).b2(0,10)/10),new C.dpu(u),11,w,w,B.d9,!0)},
$S:159}
C.dpu.prototype={
$2(d,e){var w,v,u=null,t=D.c8l[e],s=this.a,r=t.a,q=s.a2W(r).length,p=A.r(16),o=A.r(16),n=A.ai(B.f.j(0.1),1),m=A.an(t.b,t.c,u,u,u,20),l=D.H3.h(0,r)
l.toString
l=A.d(l,u,1,u,u,!1,Ba.AS,u,u,u)
w=""+q
if(r==="sumulas")w+=" temas"
else{v=q===1?"lei":"leis"
v=w+" "+v
w=v}v=x.p
return A.b4(!1,B.H,!0,u,A.aG(!1,p,!0,A.w(u,A.G(A.a([m,B.ag,A.a1(A.x(A.a([new A.cT(B.b1,B.a2,B.h,l,u),A.d(w,u,1,u,u,u,N.B2,u,u,u)],v),B.n,u,B.ap,B.e,0,B.j),1),A.an(B.bY,B.f.j(0.42),u,u,u,15)],v),B.i,u,B.d,B.e,0,u),B.h,u,u,new A.u(B.x,u,n,o,u,u,B.l),u,u,u,u,Ao.Ne,u,u,u),u,!0,u,u,u,u,new A.z("mapas-explorar-"+r,x.O),u,u,u,u,u,u,new C.dpt(s,t),u,u,u,u,u,u,u),B.h,B.K,0,u,u,u,u,u,B.T)},
$S:74}
C.dpt.prototype={
$0(){return this.a.ZA(this.b)},
$S:0}
C.doC.prototype={
$0(){return this.a.as=this.b.a},
$S:0}
C.doD.prototype={
$1(d){var w=this
return new A.lD(new C.doB(w.a,w.b,w.c,w.d,w.e,w.f,w.r),null)},
$S:81}
C.doB.prototype={
$2(d,e){var w=this,v=w.c,u=w.a
return A.XE(new C.doA(u,w.b,w.d,w.e,v,w.f,d,w.r,e,C.ex0(v,u.a)),!1,0.9,null,0.9,0.5)},
$S:1590}
C.doA.prototype={
$2(d,e){var w=this,v=null,u=w.c,t=w.d,s=w.e,r=x.p
r=A.a([B.Z,A.w(v,v,B.h,v,v,new A.u(B.f.j(0.28),v,v,A.r(999),v,v,B.l),v,5,v,v,v,v,v,44),new A.B(D.b7R,A.G(A.a([new A.aa(42,42,A.an(u.b,u.c,D.fjN,v,v,28),v),B.U,A.a1(A.x(A.a([A.d(t,v,v,v,v,v,W.cK,v,v,v),A.d(""+s.length+" "+w.f+" no cat\xe1logo",v,v,v,v,v,B.by,v,v,v)],r),B.n,v,B.d,B.e,0,B.j),1),A.bd(v,v,v,v,AW.ev,v,D.fm6,new C.dow(w.r),v,v,v,"Fechar",v)],r),B.i,v,B.d,B.e,0,v),v)],r)
if(s.length>8){u=w.a
r.push(new A.B(D.b81,w.b.ajX(w.w,"Pesquisar em "+t+"...",new C.dox(u,w.x),u.a),v))}u=w.y
t=u.length
s=w.b
r.push(A.a1(t===0?s.a1o("Nenhuma lei nesta categoria com esse termo."):A6.h_(!0,v,e,new C.doy(s,u),t,v,D.b80,v,v,B.C,new C.doz(),!1),1))
return A.x(r,B.i,v,B.d,B.e,0,B.j)},
$S:1591}
C.dow.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
C.dox.prototype={
$1(d){return this.b.$1(new C.dov(this.a,d))},
$S:2}
C.dov.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.doz.prototype={
$2(d,e){return O.f6},
$S:11}
C.doy.prototype={
$2(d,e){return this.a.bGf(this.b[e],e)},
$S:28}
C.dpG.prototype={
$1(d){var w,v
if(d.b.b){w=d.a
v=this.a.a
w=w===v||B.b.R(w,v+"#")}else w=!1
return w},
$S:z+25}
C.dpI.prototype={
$0(){var w=this.a,v=w.c
v.toString
A.ag(v,!1).aK(null)
w.tO(this.b)},
$S:0}
C.dpH.prototype={
$0(){var w=this.b
return this.a.ajW(w.a,w,w.b)},
$S:0}
C.dpD.prototype={
$0(){return this.a.tO(this.b)},
$S:0}
C.dq_.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=this,o=null,n=e.b
if(n>=1024){w=p.b
v=w.length
return A.p7(o,B.E,new A.la(n>=1280?3:2,12,12,1,70),new C.dpZ(p.a,w),v,o,o,B.d9,!0)}n=A.r(16)
w=A.ai(B.f.j(0.1),1)
v=x.p
u=A.a([],v)
for(t=p.b,s=p.a,r=0;r<t.length;++r){q=A.a([],v)
if(r>0)q.push(new A.iu(1,1,o,o,B.f.j(0.1),o))
q.push(s.aHR(t[r],r))
B.c.v(u,q)}return A.w(o,A.b4(!1,B.H,!0,o,A.x(u,B.i,o,B.d,B.e,0,B.j),B.h,B.x,0,o,o,o,o,o,B.T),B.a1,o,o,new A.u(B.x,o,w,n,o,o,B.l),o,o,o,o,o,o,o,o)},
$S:1592}
C.dpZ.prototype={
$2(d,e){var w=null
return A.b4(!1,B.H,!0,A.r(16),this.a.aHR(this.b[e],e),B.a1,B.x,0,w,w,w,w,w,B.T)},
$S:74}
C.dpy.prototype={
$2(d,e){var w,v=e.b
if(v>=1200)w=6
else if(v>=960)w=5
else{if(v>=720)v=4
else v=v>=520?3:2
w=v}v=this.b
return A.p7(null,B.E,new A.la(w,11,11,1,132),new C.dpx(this.a,v,this.c),v.length,null,null,B.d9,!0)},
$S:159}
C.dpx.prototype={
$2(d,e){return this.a.bni(this.b[e],e,this.c)},
$S:28}
C.dpz.prototype={
$0(){var w=this.a
return w.l(new C.dpw(w))},
$S:0}
C.dpw.prototype={
$0(){return this.a.ch+=30},
$S:0}
C.dpo.prototype={
$0(){var w=this.b
if(w==null)w=this.a.gbWE()
return w.$1(this.c)},
$S:0}
C.dpn.prototype={
$0(){var w=this.b
return this.a.ajW(w.a,w,w.b)},
$S:0}
C.dqj.prototype={
$1(d){return d.a===B.c.gM(this.a)},
$S:z+1}
C.dqk.prototype={
$0(){return this.a},
$S:z+4}
C.dql.prototype={
$1(d){return d.a===B.c.gam(this.a)},
$S:z+26}
C.dqm.prototype={
$1(d){return E.dD(d.x)===E.dD(this.a.x)},
$S:z+1}
C.dqn.prototype={
$0(){return this.a},
$S:z+4}
C.dos.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.dot.prototype={
$1(d){var w=null,v=this.b,u=x.p,t=A.w(w,A.G(A.a([new A.dN(new C.dor(d),"Voltar",w),B.cd,A.d(this.c.toUpperCase(),w,w,w,w,w,D.e8X,w,w,w)],u),B.i,w,B.d,B.e,0,w),B.h,w,w,D.aKW,w,w,w,w,D.b7l,w,w,w),s=this.a
return A.bB(w,B.L,A.ck(!0,A.x(A.a([t,A.a1(A.dp(v==="sobre"?s.bUs():s.bGs(v,d),w,B.E,w,D.b7n,w,w,!1,B.C),1)],u),B.i,w,B.d,B.e,0,B.j),B.W,!0),w,w,new A.z("mapas-atalho-tela-"+v,x.O))},
$S:193}
C.dor.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
C.dou.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.dpN.prototype={
$1(d){A.ag(this.b,!1).aK(null)
this.a.tO(d)},
$S:z+27}
C.dpm.prototype={
$0(){var w=0,v=A.m(x.H),u=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:A.ag(u.b,!1).aK(null)
w=2
return A.b(u.a.NQ(u.c),$async$$0)
case 2:return A.k(null,v)}})
return A.l($async$$0,v)},
$S:3}
C.doE.prototype={
$1(d){return d.a===this.a},
$S:z+1}
C.dq9.prototype={
$1(d){var w
switch(d){case"ambar":w=B.aq
break
case"verde":w=B.bw
break
case"violeta":w=B.cF
break
default:w=B.bU
break}return w},
$S:1593}
C.dqa.prototype={
$1(d){var w
switch(d){case"infografico":w=A2.jB
break
case"fluxograma":w=B.hY
break
case"diagrama":w=B.fx
break
default:w=B.fU
break}return w},
$S:1594}
C.dqi.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=e.b,p=B.k.K(q-this.b*2,0,1400),o=(q-p)/2
q=this.a
w=this.c
v=w.c
u=v==="materias"
if(u){t=q.fr
t=t==null?"Pesquisar t\xf3pico da mat\xe9ria...":"Pesquisar subtema de "+t.a+"..."}else t="Pesquisar artigo (ex: 121, homic\xeddio...)"
s=x.p
t=A.x(A.a([q.ajX(q.p2,t,new C.dqh(q),q.ay),B.J],s),B.as,r,B.d,B.e,0,B.j)
if(q.k1)q=D.dXY
else if(u&&q.fr==null)q=new G.dd(q.bGy(w),r)
else if(u)q=new G.dd(q.bGw(w),r)
else if(v==="sumulas"||v==="jurisprudencia"){q=A.r(18)
v=A.ai(B.d1,1)
q=new G.dd(A.w(r,A.x(A.a([D.bu5,B.z,A.d(w.b,r,r,r,r,r,W.cK,r,r,r),B.ez,A.d(w.d,r,r,r,r,r,A5.AT,r,r,r),B.z,D.evB],s),B.n,r,B.d,B.e,0,B.j),B.h,r,r,new A.u(B.x,r,v,q,r,r,B.l),r,r,r,r,B.e5,r,r,r),r)}else q=q.bUo(w,p)
return G.n0(r,r,r,r,r,A.a([new A.hF(new A.P(o,16,o,0),new G.dd(t,r),r),new A.hF(new A.P(o,0,o,0),q,r),D.dY1],s))},
$S:z+28}
C.dqh.prototype={
$1(d){var w=this.a
return w.l(new C.dqg(w,d))},
$S:2}
C.dqg.prototype={
$0(){var w=this.a
w.ay=this.b
w.CW=60},
$S:0}
C.dpP.prototype={
$2(d,e){return B.b.ad(d.b.a,e.b.a)},
$S:z+29}
C.dpQ.prototype={
$0(){return this.a.ZE(this.b)},
$S:0}
C.dpM.prototype={
$0(){return this.a.O_(this.b)},
$S:0}
C.dpL.prototype={
$0(){var w=this,v=w.d.a
return w.a.bH4(w.b,w.c,v,v)},
$S:0}
C.dpO.prototype={
$3(d,e,f){return A.f0(f,new A.q(72*(1-e),0))},
$S:51}
C.dpJ.prototype={
$0(){var w=this,v=w.d.b
return w.a.bH6(w.b,w.c,v,v,w.e.a)},
$S:0}
C.dpK.prototype={
$0(){var w=this
return w.a.aNO(w.b,"tema",w.c.b,w.d.a)},
$S:0}
C.doW.prototype={
$4(d,e,f,g){var w=null,v=this.a,u=v.cx===d,t=u?B.bU:B.K,s=A.r(999),r=A.r(999),q=A.an(e,u?B.f:B.a6,w,w,w,16),p=A.d(f,w,1,w,w,w,A.ae(w,w,u?B.f:B.a6,w,w,w,w,w,w,w,w,13,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),o=u?B.f.j(0.22):B.f.j(0.07),n=A.r(999),m=E.vY(g)
return A.a1(A.b5(w,!0,w,A.b4(!1,B.H,!0,s,A.aG(!1,r,!0,A.w(B.v,new A.cT(B.b1,B.v,B.h,A.G(A.a([q,B.aY,p,B.aY,A.w(w,A.d(m,w,w,w,w,w,A.ae(w,w,u?B.f:B.a6,w,w,w,w,w,w,w,w,11,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,w,w,new A.u(o,w,w,n,w,w,B.l),w,w,w,w,AY.yv,w,w,w)],x.p),B.i,w,B.d,B.F,0,w),w),B.h,w,Al.oE,w,w,w,w,w,Ap.NH,w,w,w),w,!0,w,w,w,w,new A.z("mapas-aba-artigos-"+d,x.O),w,w,w,w,w,w,new C.doY(v,d),w,w,w,w,w,w,w),B.h,t,0,w,w,w,w,w,B.T),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,f+", "+g,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,w,B.S,w),1)},
$S:1595}
C.doY.prototype={
$0(){var w=this.a
return w.l(new C.doX(w,this.b))},
$S:0}
C.doX.prototype={
$0(){var w=this.a
w.cx=this.b
w.CW=60},
$S:0}
C.dq1.prototype={
$1(d){var w,v=this.a
if(v.length===0)return!0
w=d.r
return B.b.k(w.length!==0?w:E.dD("art "+d.b+" "+d.d+" "+d.c),v)},
$S:z+2}
C.dq2.prototype={
$1(d){return B.c.k(this.a.w,C.Vs(this.b,d.b,"artigo"))},
$S:z+2}
C.dq3.prototype={
$1(d){var w=J.t(this.a.ga3p(),C.Vs(this.b,d.b,"artigo"))
return(w==null?null:w.b)===!0},
$S:z+2}
C.dq4.prototype={
$1(d){var w=J.t(this.a.ga3p(),C.Vs(this.b,d.b,"artigo"))
return(w==null?null:w.b)===!0},
$S:z+2}
C.dq5.prototype={
$0(){return this.a.ZE(this.b)},
$S:0}
C.dq6.prototype={
$1(d){return B.b.p(d.c).length!==0},
$S:z+2}
C.dq7.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c[e],h=i.a,g=i.b
if(g==null){w=h==null?"":h
v=w.length===0?"Artigos sem cap\xedtulo na base":w
u=k.d.h(0,w)
if(u==null)u=0
t=A.a(v.split(" \u203a "),x.s)
s=B.c.gam(t)
r=t.length
q=r>1?B.c.a5(B.c.e0(t,0,r-1)," \u203a "):""
r=B.bU.j(0.16)
p=A.r(10)
p=A.w(j,D.bzV,B.h,j,j,new A.u(r,j,A.ai(B.bU.j(0.35),1),p,j,j,B.l),j,34,j,j,j,j,j,34)
r=x.p
o=A.a([],r)
if(q.length!==0)o.push(A.d(q,j,j,j,j,j,T.mZ,j,j,j))
o.push(A.d(s,j,j,j,j,j,B.ax9,j,j,j))
o=A.a1(A.x(o,B.n,j,B.d,B.e,0,B.j),1)
n=B.f.j(0.07)
m=A.r(999)
l=A.ai(B.d1,1)
return new A.B(D.b9e,A.G(A.a([p,B.ag,o,B.N,A.w(j,A.d(u===1?"1 artigo":""+u+" artigos",j,j,j,j,j,AH.ayo,j,j,j),B.h,j,j,new A.u(n,j,l,m,j,j,B.l),j,j,j,j,B.hx,j,j,j)],r),B.n,j,B.d,B.e,0,j),new A.z("mapas-capitulo-"+v,x.O))}return new A.B(K.N4,k.b.bH9(k.e,g,k.a.a,k.f),j)},
$S:28}
C.dq8.prototype={
$0(){var w=this.a
return w.l(new C.dq0(w))},
$S:0}
C.dq0.prototype={
$0(){return this.a.CW+=100},
$S:0}
C.dpE.prototype={
$0(){var w=this,v=w.c,u=w.d
return w.a.bH5(w.b,u,v,v.b+" \xb7 Art. "+u,w.e.f)},
$S:0}
C.dpF.prototype={
$0(){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:q=t.b
w=q.length===0&&t.c==null?3:4
break
case 3:w=5
return A.b(C.dZ9(t.d.a),$async$$0)
case 5:s=e
r=A.V("\\s+",!0,!1,!1,!1)
q=B.b.p(A.a4(s,r," "))
case 4:s=t.a
if(s.c==null){w=1
break}r=q.length
r=r===0?"":"Texto do artigo: "+B.b.Z(q,0,B.m.K(r,0,1800))
w=6
return A.b(s.bUt(r,t.e,"artigo",t.f),$async$$0)
case 6:case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:3}
C.dNz.prototype={
$0(){var w=this.a,v=J.t(this.b,w.a.c.d)
return w.Q=(v==null?null:v.b)===!0},
$S:0}
C.dNx.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.dNS.prototype={
$1(d){return d.a===this.a.r},
$S:z+11}
C.dNW.prototype={
$1(d){return d.a===this.a},
$S:z+11}
C.dNX.prototype={
$0(){var w=this.a
w.r=this.b
w.w=!0
w.y=w.x=!1},
$S:0}
C.dNY.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.dNZ.prototype={
$0(){var w=this.a
w.r=-2
w.x=w.w=!1
w.y=!0},
$S:0}
C.dNy.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.dNL.prototype={
$0(){var w=this.a
w.r=this.b
w.x=!0
w.y=!1},
$S:0}
C.dNN.prototype={
$0(){var w=this.a
w.r=-2
w.y=w.x=w.w=!1},
$S:0}
C.dNM.prototype={
$1(d){return J.cK(d,x.N,x.z)},
$S:46}
C.dNV.prototype={
$1(d){return d.length!==0},
$S:1}
C.dNU.prototype={
$1(d){var w,v,u,t,s
if(x.f.b(d))for(w=J.dr(d),w=w.gT(w),v=this.a;w.t();){u=w.gC(w)
t=u.a
s=J.fV(t)
if(s.u(t,"aprofundamento")||s.u(t,"aprofundado")||s.u(t,"narrar")||s.u(t,"palavra_chave")||s.u(t,"resumo")||s.u(t,"curado"))continue
u=u.b
if(typeof u=="string"){s=B.b.p(u)
s=(s===null?"":s).length!==0}else s=!1
if(s){t=A.n(t)
u=B.b.p(u)
if(u===null)u=""
v.push(t+": "+u)}else this.$1(u)}else if(x.j.b(d))for(w=J.af(d);w.t();)this.$1(w.gC(w))},
$S:21}
C.dNR.prototype={
$0(){this.a.Og()
return null},
$S:0}
C.dNO.prototype={
$0(){var w=this.a
w.yL(w.gakU()-1)
return null},
$S:0}
C.dNP.prototype={
$0(){var w=this.a
w.yL(w.gakU()+1)
return null},
$S:0}
C.dNQ.prototype={
$0(){this.a.S5()
return null},
$S:0}
C.dO_.prototype={
$0(){this.a.PF(this.b)
return null},
$S:0}
C.dO0.prototype={
$0(){var w=$.t5(),v=this.a,u=v.aOV()
return w.hD(0,A7.tP(null,null,C.b6V(v.geM()),u))},
$S:0}
C.dO1.prototype={
$0(){return this.a.Qd(this.b,this.c.a[0])},
$S:0}
C.dO2.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
C.dO3.prototype={
$0(){this.a.PF(this.b)
return null},
$S:0}
C.dNK.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([],m)
for(w=this.b,v=this.a,u=this.c,t=0;t<w;t+=v){s=A.a([],m)
if(t>0)s.push(B.z)
r=A.a([],m)
for(q=0;q<v;++q){p=A.a([],m)
if(q>0)p.push(B.U)
o=t+q
p.push(new A.aR(1,B.O,o<w?u.$2(d,o):B.ba,n))
B.c.v(r,p)}s.push(new A.qa(A.G(r,B.as,n,B.d,B.e,0,n),n))
B.c.v(l,s)}return A.x(l,B.as,n,B.d,B.e,0,B.j)},
$S:130}
C.dNF.prototype={
$1(d){var w,v=this.a,u=v.geM(),t=C.b6V(v.geM()),s=v.vH("ramos"),r=C.e4(v.geM().r.h(0,"personagem")),q=C.e4(v.geM().r.h(0,"selo")),p=v.gakQ()&&v.r!==-2?v.r:null,o=v.f
switch(v.geM().b){case"infografico":w="INFOGRAFICO"
break
case"fluxograma":w="FLUXOGRAMA"
break
case"diagrama":w="DIAGRAMA"
break
default:w="MAPA MENTAL"
break}return new C.am_(u.f,t,this.b,s,r,q,new C.dNG(v),w,d,p,o,null)},
$S:338}
C.dNG.prototype={
$2(d,e){var w=this.a,v=J.Q(e)
return w.ah7(d,C.e4(v.h(e,"titulo")),w.aOY(v.h(e,"itens")),C.e4(v.h(e,"nota")),D.d4,C.VA(e),C.e4C(e))},
$S:1596}
C.dNC.prototype={
$1(d){var w=A.V("^0(\\s|$)",!0,!1,!1,!1),v=C.e4(J.t(d,"destaque"))
return!w.b.test(v)},
$S:19}
C.dND.prototype={
$2(d,e){var w,v,u=e.b
if(u>=900)w=3
else w=u>=560?2:1
u=this.a
v=this.b
return u.aFv(w,new C.dNB(u,v,this.c),v.length)},
$S:107}
C.dNB.prototype={
$2(d,e){var w=this.b
return this.a.bng(d,e+1,C.e4(J.t(w[e],"titulo")),C.e4(J.t(w[e],"texto")),this.c,C.e4(J.t(w[e],"destaque")))},
$S:28}
C.dNE.prototype={
$2(d,e){var w=this.a,v=this.b
return w.bHb(d,e+1,C.e4(J.t(v[e],"titulo")),w.aOY(J.t(v[e],"itens")),C.e4(J.t(v[e],"nota")),this.c)},
$S:28}
C.dNJ.prototype={
$3(d,e,f){return A.fj(A.f0(f,new A.q(0,16*(1-e))),null,e)},
$S:90}
C.dNT.prototype={
$0(){var w=this,v=w.c,u=w.d,t=x.N,s=x.z
return w.a.ah7(w.b,v,u,w.e,w.f,C.VA(A.a7(["titulo",v,"itens",u],t,s)),C.e4C(A.a7(["titulo",v,"itens",u],t,s)))},
$S:0}
C.dNI.prototype={
$1(d){var w,v,u,t=this,s=null,r=A.ad(d,B.Y,x.w).w,q=x.p,p=A.G(A.a([AQ.oe,A.a1(A.aO(A.w(s,s,B.h,s,s,new A.u(D.df.j(0.25),s,s,A.r(999),s,s,B.l),s,6,s,s,s,s,s,48),s,s,s),1),AO.yw(B.l9,B.hA,D.fjY,new C.dNH(d),A.il(s,D.df,s,s,s,s,s,s,s,B.f,s,s,s,s,s,s,s,s,s,s),"Fechar")],q),B.i,s,B.d,B.e,0,s),o=A.a([],q),n=t.a
if(n.length!==0)B.c.v(o,A.a([A.d(n,s,s,s,s,s,D.efT,s,s,s),B.M],q))
o.push(A.d(t.b,s,s,s,s,s,D.e8S,s,s,s))
n=t.c
if(n.length!==0)B.c.v(o,A.a([B.M,A.d(n,s,s,s,s,s,D.ef7,s,s,s)],q))
o.push(B.J)
for(n=t.d,w=n.length,v=0;v<n.length;n.length===w||(0,A.L)(n),++v){u=n[v]
B.c.v(o,A.a([A.G(A.a([new A.B(Aj.iO,A.w(s,s,B.h,s,s,new A.u(D.d4,s,s,s,s,s,B.ac),s,7,s,s,s,s,s,7),s),B9.pY,new A.aR(1,B.O,A.d(u,s,s,s,s,s,D.e5S,s,s,s),s)],q),B.n,s,B.d,B.e,0,s),B.Z],q))}n=t.e
if(n.length!==0)B.c.v(o,A.a([D.b4f,B.ai,A.d(n,s,s,s,s,s,D.efI,s,s,s)],q))
return A.ck(!0,A.w(s,new A.b7(new A.aE(0,1/0,0,r.a.b*0.88),A.x(A.a([p,B.Z,new A.bU(1,B.ar,A.dp(A.x(o,B.as,s,B.d,B.e,0,B.j),s,B.E,s,s,s,s,!1,B.C),s)],q),B.as,s,B.d,B.F,0,B.j),s),B.h,s,s,D.aLP,s,s,s,B.ft,D.b8D,s,s,s),B.W,!1)},
$S:59}
C.dNH.prototype={
$0(){return A.ag(this.a,!1).cj()},
$S:0}
C.dNA.prototype={
$0(){var w=this
return w.a.brV(w.b,w.c,A.a([w.d],x.s),"",w.e)},
$S:0};(function aliases(){var w=C.asc.prototype
w.b98=w.m
w=C.au3.prototype
w.bbq=w.m
w=C.aua.prototype
w.bbC=w.m})();(function installTearOffs(){var w=a._static_1,v=a.installStaticTearOff,u=a._instance_0u,t=a._instance_1u,s=a.installInstanceTearOff
w(C,"f9J","Vj",3)
w(C,"f9I","ecC",32)
w(C,"f9K","f3a",3)
w(C,"eeM","e4",3)
w(C,"exL","eTL",33)
v(C,"f9L",0,null,["$5$categoria$contexto$itemKey$itemLabel$tipo"],["e0w"],23,0)
var r
u(r=C.aky.prototype,"gbZO","bZP",5)
u(r,"gbP3","bP4",5)
t(C.am_.prototype,"gbXE","a6a",3)
u(r=C.aqf.prototype,"gbH7","RC",6)
u(r,"gaId","aIe",5)
t(r,"gbWE","tO",20)
u(r=C.arI.prototype,"gbgz","a_6",6)
s(r,"gbxv",0,0,function(){return{colunas:B.Yu,construir:B.Yu,total:B.Yu}},["$3$colunas$construir$total"],["aFv"],31,0,0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.bD,[C.dSR,C.dUO,C.dWi,C.dWj,C.dWk,C.dWl,C.dWm,C.dWn,C.dWo,C.dWp,C.dWq,C.dRb,C.e2t,C.e2u,C.e2v,C.e2w,C.dZh,C.dTV,C.dTU,C.e1M,C.e1T,C.e1O,C.e1P,C.e1R,C.e1S,C.e1Q,C.e1N,C.e0p,C.e0q,C.dRR,C.dRH,C.dRI,C.dRB,C.dRJ,C.dRP,C.dRM,C.dRA,C.dRy,C.dRN,C.dRO,C.dRG,C.dRL,C.dRK,C.dRw,C.dRC,C.dRu,C.dRx,C.dRQ,C.dRE,C.dRF,C.dRv,C.dRD,C.e4D,C.dY5,C.dY6,C.e3_,C.e4K,C.e4L,C.dWJ,C.dWK,C.e_A,C.e5L,C.dYE,C.dYF,C.dYg,C.e3g,C.e0S,C.e6i,C.dYW,C.cj1,C.cvt,C.cvs,C.dYB,C.dYx,C.dYy,C.dYX,C.dYY,C.dYu,C.dZE,C.dZF,C.dTt,C.dTu,C.dTv,C.dTw,C.dQ9,C.dYI,C.dVJ,C.dpB,C.dpi,C.dpj,C.dpb,C.dpc,C.dpC,C.doZ,C.dp_,C.dpR,C.doJ,C.doR,C.doU,C.dpq,C.dpr,C.dps,C.dpU,C.dqe,C.dpV,C.dpA,C.dp6,C.doD,C.dox,C.dpG,C.dqj,C.dql,C.dqm,C.dot,C.dpN,C.doE,C.dq9,C.dqa,C.dqh,C.dpO,C.doW,C.dq1,C.dq2,C.dq3,C.dq4,C.dq6,C.dNS,C.dNW,C.dNM,C.dNV,C.dNU,C.dNF,C.dNC,C.dNJ,C.dNI])
v(A.T,[C.Ij,C.aEu,C.iL,C.pT,C.jd,C.EE,C.aac,C.Bp])
v(A.cn,[C.dUo,C.c5n,C.dKc,C.dKb,C.dLQ,C.e5K,C.ccK,C.dMy,C.cj6,C.cvw,C.cvx,C.dTF,C.dpg,C.dqr,C.dpY,C.dpX,C.dpv,C.dpu,C.doB,C.doA,C.doz,C.doy,C.dq_,C.dpZ,C.dpy,C.dpx,C.dqi,C.dpP,C.dq7,C.dNK,C.dNG,C.dND,C.dNB,C.dNE])
v(A.U,[C.axs,C.aPU,C.am_,C.a34])
v(A.c3,[C.dRz,C.dWr,C.dYh,C.dYi,C.cj2,C.cj3,C.cj4,C.cj5,C.cvv,C.cvu,C.dYz,C.dYA,C.dYZ,C.dYJ,C.dpk,C.dpl,C.dpd,C.dpe,C.dpf,C.dph,C.dp0,C.dpS,C.doF,C.doG,C.doH,C.doI,C.doK,C.doL,C.doM,C.doN,C.doO,C.dqo,C.dqp,C.dqq,C.dqb,C.dqc,C.dqd,C.doP,C.doQ,C.doS,C.doT,C.doV,C.dpp,C.dpa,C.dpT,C.dqf,C.dpW,C.dp1,C.dp2,C.dp3,C.dp4,C.dp5,C.dp7,C.dp9,C.dp8,C.dpt,C.doC,C.dow,C.dov,C.dpI,C.dpH,C.dpD,C.dpz,C.dpw,C.dpo,C.dpn,C.dqk,C.dqn,C.dos,C.dor,C.dou,C.dpm,C.dqg,C.dpQ,C.dpM,C.dpL,C.dpJ,C.dpK,C.doY,C.doX,C.dq5,C.dq8,C.dq0,C.dpE,C.dpF,C.dNz,C.dNx,C.dNX,C.dNY,C.dNZ,C.dNy,C.dNL,C.dNN,C.dNR,C.dNO,C.dNP,C.dNQ,C.dO_,C.dO0,C.dO1,C.dO2,C.dO3,C.dNT,C.dNH,C.dNA])
v(A.R,[C.ail,C.aqR,C.a1d,C.akx,C.LD,C.Mr])
v(A.Z,[C.asc,C.au3,C.aua,C.aky,C.aqf,C.arI])
u(C.aNs,C.asc)
u(C.b1Y,C.au3)
u(C.b2z,C.aua)
v(A.bx,[C.aVi,C.aQW,C.b_p,C.b34])
u(C.aZ2,A.h9)
u(C.aHu,C.aZ2)
u(C.aCT,A.cV)
u(C.all,A.z5)
u(C.aJp,A.k8)
u(C.b_Q,A.ro)
w(C.asc,A.eB)
w(C.au3,A.eB)
w(C.aua,A.eB)
w(C.aZ2,A.bL)})()
A.bm(b.typeUniverse,JSON.parse('{"axs":{"U":[],"h":[]},"ail":{"R":[],"h":[]},"aqR":{"R":[],"h":[]},"a1d":{"R":[],"h":[]},"akx":{"R":[],"h":[]},"Mr":{"R":[],"h":[]},"aNs":{"Z":["ail"]},"b1Y":{"Z":["aqR"]},"b2z":{"Z":["a1d"]},"aVi":{"bx":[],"aQ":[]},"aQW":{"bx":[],"aQ":[]},"b_p":{"bx":[],"aQ":[]},"aPU":{"U":[],"h":[]},"b34":{"bx":[],"aQ":[]},"aky":{"Z":["akx"]},"am_":{"U":[],"h":[]},"Bp":{"bG":[]},"LD":{"R":[],"h":[]},"aqf":{"Z":["LD"]},"a34":{"U":[],"h":[]},"arI":{"Z":["Mr"]},"aHu":{"h9":[],"bL":["h9","tR"],"aA":[],"ch":[],"bL.1":"tR","bL.0":"h9"},"aCT":{"cV":[],"c0":[],"h":[]},"all":{"ax":[],"d0":["ax"],"aA":[],"ch":[]},"aJp":{"k8":[],"c0":[],"h":[]},"b_Q":{"e_":[],"dH":[],"A":[]}}'))
var y={e:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",j:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",f:"N\xe3o foi poss\xedvel carregar o cat\xe1logo de mapas agora.",o:"id, tipo, categoria, item_key, item_label, titulo, conteudo, fonte, views, created_at"}
var x=(function rtii(){var w=A.D
return{c:w("fl<F?>"),l:w("a6<c,c>"),M:w("c1<c>"),x:w("ml"),E:w("k6"),dk:w("dH"),Z:w("aac"),eS:w("iV<Z<R>>"),L:w("iL"),I:w("o<pT>"),gF:w("o<Ij>"),V:w("o<bw>"),W:w("o<F>"),cY:w("o<a3<K<jd>>>"),G:w("o<a3<T?>>"),fG:w("o<a3<~>>"),o:w("o<iV<Z<R>>>"),R:w("o<fS>"),A:w("o<iL>"),F:w("o<EE>"),ef:w("o<K<+(c,p,C,O)>>"),t:w("o<S<c,@>>"),gr:w("o<dJ>"),J:w("o<+(c,c)>"),ek:w("o<+(p,c)>"),ar:w("o<+(p,Co)>"),gP:w("o<+(p,pA)>"),f0:w("o<+(c?,pT?)>"),cA:w("o<+(c,p,C,O)>"),dP:w("o<+(c,p,C,p)>"),T:w("o<+(c,c,c,F,ah)>"),hc:w("o<+altura,coluna,pagina,x,yTopo(O,p,p,O,O)>"),g5:w("o<eW>"),s:w("o<c>"),fA:w("o<eC>"),b:w("o<Co>"),_:w("o<pA>"),B:w("o<jd>"),p:w("o<h>"),fH:w("o<qF>"),f7:w("o<C>"),n:w("o<O>"),X:w("o<p>"),d4:w("o<c?>"),C:w("ci<Z<R>>"),fj:w("K<lO>"),Q:w("K<pT>"),d:w("K<iL>"),D:w("K<S<c,@>>"),h:w("K<c>"),v:w("K<jd>"),j:w("K<@>"),e1:w("b2<c,@>"),aw:w("b2<c,S<c,@>>"),dr:w("b2<c,+(c,c,F,ah)>"),bQ:w("S<c,fD>"),P:w("S<c,@>"),f:w("S<@,@>"),bZ:w("S<c,S<c,@>>"),e:w("ab<c,c>"),cM:w("ab<p,c>"),bY:w("ab<+(p,c),c>"),w:w("de"),a:w("bv"),K:w("T"),fu:w("h9"),cq:w("cv<c>"),r:w("x5"),y:w("tR"),g:w("x6"),N:w("c"),dJ:w("aN<q>"),Y:w("aN<O>"),O:w("z<c>"),ac:w("z<p>"),m:w("jd"),cc:w("X<c>"),U:w("X<jd>"),eJ:w("ef<c>"),cQ:w("all"),q:w("fE"),cJ:w("C"),i:w("O"),z:w("@"),S:w("p"),k:w("T?"),cB:w("h9?(h9)"),u:w("jd?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.WL=new A.ez(0.5,0)
D.aCR=new A.fl(H.jk,A.D("fl<F>"))
D.aCS=new A.fl(H.jk,x.c)
D.aCU=new A.fl(B.bU,x.c)
D.aIc=new A.aC(B.aD,B.eR,B.eR,B.eR)
D.aIo=new A.aC(B.aD,B.aD,B.pP,B.pP)
D.aIq=new A.aC(B.l_,B.l_,B.aD,B.aD)
D.Xf=new A.av(Q.jl,1,B.B,-1)
D.d4=new A.F(1,0,0.3568627450980392,1,B.p)
D.aIM=new A.av(D.d4,1.4,B.B,-1)
D.df=new A.F(1,0.023529411764705882,0.16470588235294117,0.3686274509803922,B.p)
D.aIO=new A.av(D.df,1.4,B.B,-1)
D.KM=new A.aE(26,26,36,36)
D.aJf=new A.aE(0,340,0,1/0)
D.aJg=new A.aE(36,36,36,36)
D.Xt=new A.aE(0,1400,0,1/0)
D.aJX=new A.aE(30,1/0,30,1/0)
D.aVX=new A.F(1,0.03529411764705882,0.00784313725490196,0.0784313725490196,B.p)
D.aK4=new A.u(D.aVX,null,null,B.fp,null,null,B.l)
D.aYh=new A.F(1,0.07058823529411765,0.0196078431372549,0.1411764705882353,B.p)
D.aKW=new A.u(D.aYh,null,K.Xo,null,null,null,B.l)
D.aL4=new A.u(B.f,null,null,null,null,null,B.l)
D.aL9=new A.u(B.x,null,V.tO,B.jV,null,null,B.l)
D.XR=new A.u(B.bU,null,null,null,null,null,B.ac)
D.asV=new A.ao(30,30)
D.aIj=new A.aC(D.asV,D.asV,B.aD,B.aD)
D.aLu=new A.u(B.x,null,V.tO,D.aIj,null,null,B.l)
D.aIN=new A.av(D.d4,2,B.B,-1)
D.aJ6=new A.bs(D.aIN,B.A,B.A,B.A)
D.aLP=new A.u(B.f,null,D.aJ6,B.jV,null,null,B.l)
D.aTW=new A.F(1,0.7254901960784313,0.7568627450980392,0.8117647058823529,B.p)
D.aUb=new A.F(1,0.8627450980392157,0.9137254901960784,1,B.p)
D.aUl=new A.F(1,0.9254901960784314,0.9333333333333333,0.9490196078431372,B.p)
D.aUJ=new A.F(1,0.09019607843137255,0.07450980392156863,0.12156862745098039,B.p)
D.aV1=new A.F(0.2,0.06274509803921569,0.7254901960784313,0.5058823529411764,B.p)
D.aVu=new A.F(1,0.14901960784313725,0.19607843137254902,0.2901960784313726,B.p)
D.aVL=new A.F(1,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.p)
D.aVU=new A.F(1,0.8666666666666667,0.8862745098039215,0.9176470588235294,B.p)
D.aWr=new A.F(1,0.9176470588235294,0.9450980392156862,1,B.p)
D.ZP=new A.F(1,0.13725490196078433,0.14901960784313725,0.17647058823529413,B.p)
D.aWZ=new A.F(1,0.6588235294117647,0.058823529411764705,0.18823529411764706,B.p)
D.aX6=new A.F(1,0.09019607843137255,0.09019607843137255,0.10196078431372549,B.p)
D.aXq=new A.F(1,0.788235294117647,0.807843137254902,0.8470588235294118,B.p)
D.aYa=new A.F(1,0.8431372549019608,0.09803921568627451,0.24705882352941178,B.p)
D.aZl=new A.F(1,0.06274509803921569,0.0392156862745098,0.11372549019607843,B.p)
D.aZQ=new A.F(1,0.10588235294117647,0.06274509803921569,0.1803921568627451,B.p)
D.aUX=new A.F(1,0.11764705882352941,0.03137254901960784,0.21176470588235294,B.p)
D.b_x=new A.ft(D.aUX,!0,null,null)
D.aT_=new A.ij(3,null,null,null,null,B.bU,null,null,null,null)
D.dX5=new A.aa(62,62,D.aT_,null)
D.fuG=new C.a34("Analisando legisla\xe7\xe3o e doutrina...",null)
D.fuF=new C.a34("Estruturando t\xf3picos e conex\xf5es...",null)
D.fuH=new C.a34("Renderizando material visual...",null)
D.coG=w([D.dX5,B.bx,D.fuG,D.fuF,D.fuH],x.p)
D.b0g=new A.eg(B.C,B.d,B.F,B.i,null,B.j,null,0,D.coG,null)
D.aZX=new A.F(1,0.8431372549019608,0.8941176470588236,1,B.p)
D.b4f=new A.iu(null,null,null,null,D.aZX,null)
D.b4Q=new A.aP(16e6)
D.b4T=new A.aP(175e4)
D.b5i=new A.aP(68e4)
D.b5k=new A.aP(76e5)
D.b5R=new A.P(0,17,0,17)
D.b6R=new A.P(15,14,15,14)
D.b7l=new A.P(16,18,16,14)
D.b7n=new A.P(16,18,16,40)
D.b7R=new A.P(18,14,10,6)
D.b7V=new A.P(18,16,10,16)
D.b80=new A.P(18,4,18,32)
D.b81=new A.P(18,6,18,10)
D.b8D=new A.P(22,10,22,26)
D.b8F=new A.P(22,14,22,26)
D.b9e=new A.P(2,14,2,10)
D.b9g=new A.P(2,7,2,7)
D.b9y=new A.P(7,5,7,5)
D.b9z=new A.P(7,7,7,7)
D.b9N=new A.P(8,9,8,9)
D.e5Y=new A.v(!0,D.df,null,null,null,null,12.5,B.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.evO=new A.H("Cena ilustrativa do mapa",null,D.e5Y,null,null,null,null,null,null,null,null)
D.bat=new A.aR(1,B.O,D.evO,null)
D.ehD=new A.H("Escolha o Formato Visual",null,B.iC,null,null,null,null,null,null,null,null)
D.bbh=new A.aR(1,B.O,D.ehD,null)
D.edt=new A.v(!0,B.es,null,"PlayfairDisplay",null,null,12,null,B.bF,null,null,null,1.25,null,null,null,null,null,null,null,null,null,A0.Q0,null,null,null)
D.esf=new A.H("Conex\xf5es neurais e esquematizadas.\nFixa\xe7\xe3o visual acelerada.",null,D.edt,null,null,null,null,null,null,null,null)
D.bbu=new A.aR(1,B.O,D.esf,null)
D.evh=new A.H("Mapas, em segundos",null,S.dZ,null,null,null,B.y,null,2,null,null)
D.eq0=new A.H("Busque por mat\xe9ria, c\xf3digo, tema ou subtema",null,A4.Vm,null,null,null,B.y,null,2,null,null)
D.cij=w([D.evh,B.aP,D.eq0],x.p)
D.b0m=new A.eg(B.C,B.d,B.e,B.n,null,B.j,null,0,D.cij,null)
D.bc4=new A.aR(1,B.O,D.b0m,null)
D.adl=w([],x.F)
D.bpI=new C.aac(B.t,B.t,A1.zK,B.t,D.adl)
D.bpJ=new C.Bp("A gera\xe7\xe3o precisa da chave p\xfablica e da conta conectada.")
D.bpK=new C.Bp("A fun\xe7\xe3o respondeu sem o mapa.")
D.bpL=new C.Bp("A fun\xe7\xe3o respondeu sem conte\xfado.")
D.bpM=new C.Bp("Entre na sua conta para gerar este mapa.")
D.bqJ=new A.ah(58245,"MaterialIcons",!0)
D.a4v=new A.a9(B.bY,18,D.d4,null,null,null)
D.bu5=new A.a9(B.cn,34,F.e2,null,null,null)
D.brF=new A.ah(61585,"MaterialIcons",!1)
D.buZ=new A.a9(D.brF,26,B.a6,null,null,null)
D.bvA=new A.a9(B.fU,27,F.e2,null,null,null)
D.bwi=new A.a9(B.d5,16,F.e2,null,null,null)
D.aUy=new A.F(1,0.4117647058823529,0.45098039215686275,0.5254901960784314,B.p)
D.a4Z=new A.a9(Am.mr,44,D.aUy,null,null,null)
D.bsX=new A.ah(983516,"MaterialIcons",!1)
D.bxH=new A.a9(D.bsX,20,null,null,null,null)
D.byu=new A.a9(B.he,29,F.e2,null,null,null)
D.byR=new A.a9(Am.mr,17,D.d4,null,null,null)
D.bz_=new A.a9(B.hY,18,Y.ne,null,null,null)
D.bzo=new A.a9(Ah.mv,20,null,null,null,null)
D.bzC=new A.a9(Bt.yU,null,null,null,null,null)
D.bzV=new A.a9(B.aV,18,F.e2,null,null,null)
D.bsy=new A.ah(62575,"MaterialIcons",!0)
D.bzY=new A.a9(D.bsy,18,null,null,null,null)
D.bAa=new A.a9(Ag.a4f,20,null,null,null,null)
D.bAm=new A.a9(B.bY,15,D.d4,null,null,null)
D.bBr=new A.a9(Ag.a4g,20,null,null,null,null)
D.aUm=new A.F(1,1,0.8823529411764706,0.30196078431372547,B.p)
D.cuE=w([D.aUm,H.jk],x.W)
D.c3u=new A.b1(B.aN,B.b5,B.P,D.cuE,null,null)
D.aZu=new A.F(1,0.23137254901960785,0.0784313725490196,0.4392156862745098,B.p)
D.aXo=new A.F(1,0.11372549019607843,0.06274509803921569,0.2,B.p)
D.cmI=w([D.aZu,D.aXo],x.W)
D.c3A=new A.b1(B.aN,B.b5,B.P,D.cmI,null,null)
D.cOQ=w([F.e2,B.CG,Au.LT],x.W)
D.c4Q=new A.b1(B.aR,B.aU,B.P,D.cOQ,null,null)
D.aUw=new A.F(0.25098039215686274,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.p)
D.aMT=new A.bw(0,B.am,D.aUw,B.hh,20)
D.c7B=w([D.aMT],x.V)
D.dLD=new A.aK("constituicoes",B.fv,B.an)
D.dKC=new A.aK("codigos",B.k5,B.dg)
D.dKR=new A.aK("estatutos",B.bW,B.aq)
D.dKT=new A.aK("leis_penais",B.eK,B.cx)
D.dJc=new A.aK("sumulas",B.dj,B.cF)
D.dJB=new A.aK("oab",B.co,B.ha)
D.dLW=new A.aK("ordinarias",B.fw,B.oY)
D.dL8=new A.aK("complementares",B.d7,B.hr)
D.dLs=new A.aK("decretos",B.OS,B.jX)
D.dJ_=new A.aK("decretos_leis",B.k7,B.fb)
D.dIN=new A.aK("leis_especiais",B.dV,B.cr)
D.c8l=w([D.dLD,D.dKC,D.dKR,D.dKT,D.dJc,D.dJB,D.dLW,D.dL8,D.dLs,D.dJ_,D.dIN],A.D("o<+(c,ah,F)>"))
D.dNb=new A.dG(["Mapas Mentais","Apresenta as informa\xe7\xf5es organizadas a partir de um n\xfacleo central, irradiando t\xf3picos secund\xe1rios. Foca na hierarquia e conex\xe3o de conceitos-chave.","Use para iniciar estudos de um tema amplo, ter uma vis\xe3o panor\xe2mica e fixar as ramifica\xe7\xf5es de uma mat\xe9ria.",B.bU,B.fU])
D.dNn=new A.dG(["Infogr\xe1ficos","Combina textos curtos, dados e elementos visuais ricos para explicar conceitos, prazos ou estat\xedsticas.","Use para decorar prazos, listas, princ\xedpios e conceitos complexos atrav\xe9s da mem\xf3ria fotogr\xe1fica.",B.aq,A2.jB])
D.dNr=new A.dG(["Fluxogramas","Sequ\xeancias de etapas l\xf3gicas demonstradas com setas e formas geom\xe9tricas, revelando o fluxo de um processo passo a passo.","Use essencialmente para entender processos judiciais, procedimentos administrativos e caminhos legais.",B.bw,B.hY])
D.dNP=new A.dG(["Diagramas","Estruturas gr\xe1ficas para comparar, diferenciar ou classificar elementos e \xe1rvores de classifica\xe7\xe3o.","Use para n\xe3o confundir institutos semelhantes, memorizar exce\xe7\xf5es e cruzar regras conflitantes.",B.cF,B.fx])
D.cjj=w([D.dNb,D.dNn,D.dNr,D.dNP],x.T)
D.FF=w([B.bU,B.cq,B.aq,B.bw,B.ha,B.jX,B.fb,B.cF],x.W)
D.dFz=new A.W("Direito Penal","Crime, pena, tipicidade")
D.dE6=new A.W("Direito Civil","Contratos, fam\xedlia, sucess\xf5es")
D.dCM=new A.W("Direito Constitucional","CF/88, direitos fundamentais")
D.dGt=new A.W("Direito Processual Civil","CPC, recursos, senten\xe7a")
D.dE5=new A.W("Direito Processual Penal","CPP, inqu\xe9rito, pris\xf5es")
D.dD5=new A.W("Direito Administrativo","Atos, licita\xe7\xf5es, improbidade")
D.dHL=new A.W("Direito Tribut\xe1rio","Tributos, obriga\xe7\xe3o, lan\xe7amento")
D.dGE=new A.W("Direito do Trabalho","CLT, contrato de trabalho")
D.dHp=new A.W("Direito Empresarial","Sociedades, t\xedtulos, fal\xeancia")
D.dDa=new A.W("Direito do Consumidor","CDC, responsabilidade")
D.dCp=new A.W("Direito Previdenci\xe1rio","Benef\xedcios, custeio")
D.dFD=new A.W("Direito Ambiental","Licenciamento, crimes ambientais")
D.dDU=new A.W("Direito Eleitoral","Elegibilidade, propaganda")
D.dDc=new A.W("Direito Internacional","Tratados, migra\xe7\xe3o")
D.dCk=new A.W("\xc9tica Profissional (OAB)","Estatuto e C\xf3digo de \xc9tica")
D.dIu=new A.W("Teoria Geral do Direito","Fontes, norma, interpreta\xe7\xe3o")
D.cnJ=w([D.dFz,D.dE6,D.dCM,D.dGt,D.dE5,D.dD5,D.dHL,D.dGE,D.dHp,D.dDa,D.dCp,D.dFD,D.dDU,D.dDc,D.dCk,D.dIu],x.J)
D.dJS=new A.aK("sumulas-vinculantes","S\xfamulas Vinculantes do STF","Efeito vinculante para todo o Judici\xe1rio")
D.dKI=new A.aK("sumulas-stf","S\xfamulas do STF","Entendimento consolidado do Supremo")
D.dKy=new A.aK("sumulas-stj","S\xfamulas do STJ","Entendimento consolidado do Superior Tribunal de Justi\xe7a")
D.dJK=new A.aK("repercussao-geral","Repercuss\xe3o Geral (STF)","Requisitos, efeitos e processamento")
D.dK5=new A.aK("recursos-repetitivos","Recursos Repetitivos (STJ)","Tema, afeta\xe7\xe3o e suspens\xe3o")
D.dJT=new A.aK("controle-concentrado","Controle Concentrado","ADI, ADC, ADO e ADPF")
D.dJs=new A.aK("habeas-corpus","Habeas Corpus na jurisprud\xeancia","Cabimento e hip\xf3teses firmadas")
D.dKU=new A.aK("precedentes-obrigatorios","Precedentes Obrigat\xf3rios","Art. 927 do CPC e sua aplica\xe7\xe3o")
D.cqQ=w([D.dJS,D.dKI,D.dKy,D.dJK,D.dK5,D.dJT,D.dJs,D.dKU],A.D("o<+(c,c,c)>"))
D.cuc=w([". ","; ",": "],x.s)
D.dNl=new A.dG(["JUSTI\xc7A",0.04,0,11,F.e2])
D.dNt=new A.dG(["LEI",0.78,0.14,10,H.jk])
D.dN6=new A.dG(["ARTIGO",0.58,0.28,9.5,B.f])
D.dNY=new A.dG(["DOUTRINA",0.1,0.42,9.5,F.e2])
D.dNd=new A.dG(["JURISPRUD\xcaNCIA",0.46,0.56,9,B.f])
D.dN5=new A.dG(["CONSTITUI\xc7\xc3O",0.06,0.7,9,H.jk])
D.dNs=new A.dG(["DIREITO",0.72,0.82,10.5,F.e2])
D.dNO=new A.dG(["PROCESSO",0.34,0.92,9.5,B.f])
D.cw8=w([D.dNl,D.dNt,D.dN6,D.dNY,D.dNd,D.dN5,D.dNs,D.dNO],A.D("o<+(c,O,O,O,F)>"))
D.cyY=w([0,0.5],x.n)
D.zg=w([],x.I)
D.adk=w([],x.A)
D.zf=w([],x.b)
D.G1=w([],x._)
D.G2=w([],x.B)
D.cGH=w(["id,tipo,categoria,item_key,item_label,titulo,fonte,views","id,tipo,item_key,titulo","id,formato,item_key,titulo","id,tipo,chave,titulo","id,tipo,lei_slug,artigo_numero,titulo","id,formato,lei_slug,artigo_numero,titulo"],x.s)
D.cUq=w(["coordenadas","imagem_url","audio_url","personagem","selo"],x.s)
D.dfd={mapa_mental:0,infografico:1,fluxograma:2,diagrama:3}
D.at9=new A.d6(["Mapa Mental","Para enxergar o tema inteiro e suas ligacoes",F.e2,B.fU])
D.dMv=new A.d6(["Infogr\xe1fico","Para memorizar n\xfameros, prazos e destaques",B.bU,A2.jB])
D.dMM=new A.d6(["Fluxograma","Para decidir passo a passo com Sim ou N\xe3o",F.e2,B.hY])
D.dN_=new A.d6(["Diagrama","Para organizar do g\xeanero \xe0s esp\xe9cies",B.bU,B.fx])
D.pL=new A.a6(D.dfd,[D.at9,D.dMv,D.dMM,D.dN_],A.D("a6<c,+(c,c,F,ah)>"))
D.dfL={"\xe0":0,"\xe1":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe8":5,"\xe9":6,"\xea":7,"\xeb":8,"\xec":9,"\xed":10,"\xee":11,"\xef":12,"\xf2":13,"\xf3":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xf9":18,"\xfa":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23}
D.d2F=new A.a6(D.dfL,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n"],x.l)
D.dfs={materias:0,constituicoes:1,codigos:2,estatutos:3,leis_penais:4,leis_especiais:5,oab:6,ordinarias:7,complementares:8,decretos:9,decretos_leis:10,sumulas:11,previdenciario:12,leis:13,jurisprudencia:14}
D.H3=new A.a6(D.dfs,["Mat\xe9rias","Constitui\xe7\xf5es","C\xf3digos","Estatutos","Leis Penais","Leis Especiais","OAB","Ordin\xe1rias","Complementares","Decretos","Decretos-Leis","S\xfamulas","Previdenci\xe1rio","Leis","Jurisprud\xeancia"],x.l)
D.d6O=new A.a6(B.cG,[],A.D("a6<c,jd>"))
D.anl={vida_fundamental:0,homicidio:1,privilegiado:2,qualificadoras:3,culposo:4,inducao:5,infanticidio:6,aborto:7,pluralidade:8,duas_condutas:9,uma_conduta:10,continuacao:11,fe_moeda_falsa:12,fe_doc_publico:13,fe_doc_particular:14,fe_ideologica:15,fe_certidao:16,fe_uso_identidade:17,fe_veiculo:18,fe_certame:19,honra_introducao:20,honra_calunia_tipo:21,honra_calunia_formas:22,honra_excecao_verdade:23,honra_difamacao:24,honra_injuria_1:25,honra_injuria_2:26,honra_sujeitos:27,honra_aumento:28,honra_excludentes:29,honra_acao_penal:30,cp_art1_legalidade:31,cp_art2_tempo:32}
D.d7z=new A.a6(D.anl,["mapas/personagem-crimes-vida-vida_fundamental.jpg","mapas/personagem-crimes-vida-homicidio.jpg","mapas/personagem-crimes-vida-privilegiado.jpg","mapas/personagem-crimes-vida-qualificadoras.jpg","mapas/personagem-crimes-vida-culposo.jpg","mapas/personagem-crimes-vida-inducao.jpg","mapas/personagem-crimes-vida-infanticidio.jpg","mapas/personagem-crimes-vida-aborto.jpg","mapas/personagem-concurso-crimes-pluralidade.jpg","mapas/personagem-concurso-crimes-duas_condutas.jpg","mapas/personagem-concurso-crimes-uma_conduta.jpg","mapas/personagem-concurso-crimes-continuacao.jpg","mapas/personagem-crimes-fe-publica-moeda_falsa.jpg","mapas/personagem-crimes-fe-publica-doc_publico.jpg","mapas/personagem-crimes-fe-publica-doc_particular.jpg","mapas/personagem-crimes-fe-publica-ideologica.jpg","mapas/personagem-crimes-fe-publica-certidao.jpg","mapas/personagem-crimes-fe-publica-uso_identidade.jpg","mapas/personagem-crimes-fe-publica-veiculo.jpg","mapas/personagem-crimes-fe-publica-certame.jpg","mapas/personagem-crimes-honra-introducao.jpg","mapas/personagem-crimes-honra-calunia_tipo.jpg","mapas/personagem-crimes-honra-calunia_formas.jpg","mapas/personagem-crimes-honra-excecao_verdade.jpg","mapas/personagem-crimes-honra-difamacao.jpg","mapas/personagem-crimes-honra-injuria_1.jpg","mapas/personagem-crimes-honra-injuria_2.jpg","mapas/personagem-crimes-honra-sujeitos.jpg","mapas/personagem-crimes-honra-aumento.jpg","mapas/personagem-crimes-honra-excludentes.jpg","mapas/personagem-crimes-honra-acao_penal.jpg","mapas/personagem-codigo-penal-art1-legalidade.jpg","mapas/personagem-codigo-penal-art2-tempo.jpg"],x.l)
D.amQ=new A.a6(D.anl,["5\xba","121","1\xba","2\xba","3\xba","122","123","124","69-71","69","70","71","289","297","298","299","301","304","311","311-A","5\xba,X","138","138","138","139","140","140","142","141","142","144","1\xba","2\xba"],x.l)
D.dgw={"regra do caput":0,"regra central":1,"a regra em duas frases":2,"lista do artigo":3,"paragrafos incisos e desdobramentos":4,"paragrafos e desdobramentos":5,"lista e desdobramentos":6,"como ler este artigo":7,"nao confunda":8,"pegadinhas da banca":9,"pegadinha da banca":10,"destaques para memorizar":11,"rota de decisao":12,"ligacoes e organizacao":13,"ligacao com outro artigo":14,"revisao ativa":15,"palavras chave do mapa":16,atencao:17,localizacao:18,"pena prevista":19,"ajustes excecoes e efeitos":20,"exemplo pratico":21,"dispositivo revogado":22,"dispositivo vetado":23,"o que e":24,"consequencias juridicas":25,"tipo penal":26,consumacao:27,tentativa:28}
D.d88=new A.a6(D.dgw,["IDEIA CENTRAL","IDEIA CENTRAL","IDEIA CENTRAL","ELEMENTOS","DETALHES","DETALHES","DETALHES","ROTA DE LEITURA","ERRO COMUM","ARMADILHA","ARMADILHA","MEMORIZE","SIM OU N\xc3O","CONEX\xd5ES","OUTRO ARTIGO","TESTE-SE","TERMOS","CUIDADO","CONTEXTO","SAN\xc7\xc3O","CONSEQU\xcaNCIAS","NA PR\xc1TICA","FORA DE VIGOR","N\xc3O ENTROU","CONCEITO","EFEITOS","CONDUTA","RESULTADO","N\xc3O CONSUMOU"],x.l)
D.dkw=new A.q(0,0.04)
D.bAw=new A.a9(Bl.yF,6,D.d4,null,null,null)
D.dmq=new A.B(Ac.iN,D.bAw,null)
D.b64=new A.P(0,70,0,70)
D.aSO=new A.ij(null,null,null,null,null,B.bU,null,null,null,null)
D.YP=new A.cS(B.v,null,null,D.aSO,null)
D.dmR=new A.B(D.b64,D.YP,null)
D.bzq=new A.a9(Bs.pg,24,D.df,null,null,null)
D.Sl=new A.B(B0.Na,D.bzq,null)
D.b5H=new A.P(0,0,2,0)
D.bur=new A.a9(B.dU,20,F.e2,null,null,null)
D.dnP=new A.B(D.b5H,D.bur,null)
D.e4x=new A.v(!0,X.bE,null,null,null,null,8.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ayK=new A.H("PRONTO",null,D.e4x,null,null,null,null,null,null,null,null)
D.do9=new A.B(Bd.a2_,D.ayK,null)
D.bwp=new A.a9(B.hY,27,B.bU,null,null,null)
D.dog=new A.B(Ac.iN,D.bwp,null)
D.cpt=w([B.qB,B.uh,B.K],x.W)
D.c4L=new A.b1(B.a2,B.aE,B.P,D.cpt,B.dM,null)
D.aLO=new A.u(null,null,null,null,null,D.c4L,B.l)
D.b2O=new A.cd(D.aLO,B.ax,null,null)
D.dA4=new A.dA(0,0,0,0,null,null,D.b2O,null)
D.fwz=new C.aqR(null)
D.fjM=new A.z("mapas-termos-juridicos-subindo",x.O)
D.dAb=new A.dA(0,0,0,0,null,null,D.fwz,D.fjM)
D.aNj=new A.pW(!1,!1,B.bU,!1,90,!0,!0,null)
D.dOH=new A.da(D.aNj,null)
D.dAE=new A.dA(0,0,0,0,null,null,D.dOH,null)
D.byY=new A.a9(H.a3r,11,D.df,null,null,null)
D.edG=new A.v(!0,D.df,null,null,null,null,10.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eox=new A.H("Aten\xe7\xe3o!",null,D.edG,null,null,null,null,null,null,null,null)
D.cst=w([D.byY,Bn.Iq,D.eox],x.p)
D.dQS=new A.dn(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.cst,null)
D.dgf={"Mapa Mental":0,"Infogr\xe1fico":1,Fluxograma:2,Diagrama:3}
D.dT6=new A.c1(D.dgf,4,x.M)
D.dhQ={OAB:0,CF:1,CP:2,CC:3,CPC:4,CPP:5,CLT:6,CDC:7,CTN:8}
D.dTI=new A.c1(D.dhQ,9,x.M)
D.dfr={de:0,da:1,do:2,das:3,dos:4,e:5,a:6,o:7,em:8}
D.dUe=new A.c1(D.dfr,9,x.M)
D.TI=new A.am(0,52)
D.dWs=new A.am(76,48)
D.dnS=new A.B(AS.qV,D.YP,null)
D.dXY=new G.dd(D.dnS,null)
D.dY1=new G.dd(AR.An,null)
D.ekY=new A.H("N\xe3o foi poss\xedvel narrar o mapa agora.",null,null,null,null,null,null,null,null,null,null)
D.dYa=new A.ey(D.ekY,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.eop=new A.H("Mapa copiado.",null,null,null,null,null,null,null,null,null,null)
D.dYf=new A.ey(D.eop,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.elt=new A.H("N\xe3o foi poss\xedvel abrir este mapa agora. Confira a conex\xe3o e tente de novo.",null,null,null,null,null,null,null,null,null,null)
D.dYQ=new A.ey(D.elt,null,null,null,null,null,null,null,null,null,null,null,null,B.kD,!1,null,null,null,B.u,null)
D.e2x=new A.v(!0,null,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3Y=new A.v(!0,B.f,null,null,null,null,13.5,B.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4F=new A.v(!0,B.f0,null,null,null,null,12.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5_=new A.v(!0,D.d4,null,null,null,null,22,B.ak,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.LQ=new A.F(1,0.10196078431372549,0.10196078431372549,0.10196078431372549,B.p)
D.ax1=new A.v(!0,D.LQ,null,null,null,null,13,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5n=new A.v(!0,B.f,null,null,null,null,13.5,B.V,null,0.1,null,null,null,null,null,null,null,null,null,null,null,null,A0.Q0,null,null,null)
D.e5S=new A.v(!0,B.x,null,null,null,null,15,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6H=new A.v(!0,D.df,null,null,null,null,13.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7j=new A.v(!0,D.df,null,null,null,null,16,B.ak,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8g=new A.v(!0,B.x,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8S=new A.v(!0,D.df,null,null,null,null,19,B.ak,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8X=new A.v(!0,B.f,null,null,null,null,17,B.ak,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9e=new A.v(!0,D.df,null,null,null,null,14,B.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axx=new A.v(!0,D.d4,null,null,null,null,10,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9x=new A.v(!0,D.d4,null,null,null,null,13,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axI=new A.v(!0,D.df,null,null,null,null,12,B.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eay=new A.v(!0,B.f,null,null,null,null,13.5,B.q,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaH=new A.v(!0,D.LQ,null,null,null,null,13.5,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axR=new A.v(!0,B.jj,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaX=new A.v(!0,B.f,null,null,null,null,15,B.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebl=new A.v(!0,null,null,null,null,null,13.5,B.q,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebw=new A.v(!0,B.x,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebx=new A.v(!0,Y.ne,null,null,null,null,10,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebY=new A.v(!0,F.e2,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecR=new A.v(!0,B.jj,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edc=new A.v(!0,B.f,null,null,null,null,12.5,B.q,null,null,null,null,1.18,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ee_=new A.v(!0,D.df,null,null,null,null,12.5,B.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ee9=new A.v(!0,B.x,null,null,null,null,12.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeC=new A.v(!0,D.d4,null,null,null,null,26,B.e6,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ayu=new A.v(!0,D.df,null,null,null,null,11.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeT=new A.v(!0,D.df,null,null,null,null,11.5,B.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeX=new A.v(!0,Y.ne,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ef0=new A.v(!0,D.LQ,null,null,null,null,12.5,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ef7=new A.v(!0,B.x,null,null,null,null,14.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efx=new A.v(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,B.vE,null,null,null)
D.efI=new A.v(!0,D.df,null,null,null,null,13,null,B.bF,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efT=new A.v(!0,D.d4,null,null,null,null,26,B.e6,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXv=new A.F(0.9019607843137255,0.9137254901960784,0.8352941176470589,1,B.p)
D.eg4=new A.v(!0,D.aXv,null,null,null,null,9,B.V,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eju=new A.H("Nossa metodologia utiliza quatro tipos de esbo\xe7os visuais distintos. Cada um tem um prop\xf3sito espec\xedfico para acelerar a fixa\xe7\xe3o. Saiba quando usar cada um:",null,N.V0,null,null,null,null,null,null,null,null)
D.enH=new A.H("Mapas, em segundos",null,A4.V3,B.I,null,null,B.y,null,2,null,null)
D.eo4=new A.H("A gera\xe7\xe3o de um novo mapa \xe9 Premium. Mapas j\xe1 prontos continuam abertos para leitura.",null,AF.Jq,B.I,null,null,null,null,null,null,null)
D.epe=new A.H("Sim",null,B.kh,null,null,null,null,null,null,null,null)
D.e8O=new A.v(!0,B.a6,null,null,null,null,12,B.V,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ept=new A.H("Outros formatos",null,D.e8O,null,null,null,null,null,null,null,null)
D.ea4=new A.v(!0,B.a6,null,null,null,null,10,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eqI=new A.H("QUANDO USAR",null,D.ea4,null,null,null,null,null,null,null,null)
D.ero=new A.H("Voltar uma decis\xe3o",null,null,null,null,null,null,null,null,null,null)
D.e8a=new A.v(!0,X.bE,null,null,null,null,9,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.esa=new A.H("PRONTO",null,D.e8a,null,null,null,null,null,null,null,null)
D.esO=new A.H("Recome\xe7ar o fluxograma",null,null,null,null,null,null,null,null,null,null)
D.edp=new A.v(!0,B.f,null,null,null,null,20,B.ak,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eu3=new A.H("Guia de Esbo\xe7os Visuais",null,D.edp,null,null,null,null,null,null,null,null)
D.evB=new A.H("Toque em Gerar para criar mapa mental, infogr\xe1fico, fluxograma ou diagrama deste entendimento consolidado.",null,D.axR,null,null,null,null,null,null,null,null)
D.ewA=new A.H("Mapas Mentais Premium",null,W.cK,null,null,null,null,null,null,null,null)
D.exd=new A.H("N\xe3o",null,B.bl,null,null,null,null,null,null,null,null)
D.fdH=new A.z("mapas-atalhos-fora-capa",x.O)
D.fdJ=new A.z("mapas-artigos-mostrar-mais",x.O)
D.aAk=new A.z("player-narracao-alternar",x.O)
D.ff0=new A.z("moldura-foto-mapa",x.O)
D.ffi=new A.z("mapas-concluir",x.O)
D.ffX=new A.z("selo-personagem-mapa",x.O)
D.fg1=new A.z("copiar-mapa-topo",x.O)
D.fgf=new A.z("mapas-busca-fundo-brilho-inicio",x.O)
D.fgg=new A.z("mapas-capa",x.O)
D.fgF=new A.z("mapas-capa-quantidade",x.O)
D.aAp=new A.z("personagem-mapa-sem-imagem",x.O)
D.fh4=new A.z("mapas-lei-progresso-rotulo",x.O)
D.fhS=new A.z("resumo-mapa-uma-linha",x.O)
D.fiP=new A.z("mapas-busca-padrao-preta-inicio",x.O)
D.fiW=new A.z("imagem-personagem-mapa",x.O)
D.fjN=new A.z("mapas-explorar-cabecalho-icone",x.O)
D.fjY=new A.z("fechar-detalhe-ramo",x.O)
D.flx=new A.z("player-narracao-mapa",x.O)
D.fm6=new A.z("mapas-explorar-fechar",x.O)
D.fmJ=new A.z("folha-mapa-pdf-v2",x.O)
D.fmM=new A.z("menu-flutuante-mapa",x.O)
D.fn7=new A.z("mapas-lei-progresso-barra",x.O)})();(function staticFields(){$.ece=A.J(x.N,x.Q)
$.aus=A.J(x.N,A.D("a3<K<pT>>"))
$.esO=A.J(x.N,A.D("aF"))
$.a4Z=null
$.esQ=null
$.b5F=A.J(x.N,A.D("a3<jd?>"))
$.esP=A.J(x.N,A.D("aF"))})()};
(a=>{a["lHmfO9vcHBgPU2KA8ENF/d6UeK8="]=a.current})($__dart_deferred_initializers__);