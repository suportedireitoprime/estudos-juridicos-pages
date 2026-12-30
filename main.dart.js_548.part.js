((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Ap,Aq,Ar,As,At,Au,R,A4,Av,A5,Aw,Ax,Ay,Az,AA,AB,AC,AD,AE,AF,AG,L,AH,S,AI,AJ,A6,AK,AL,AM,A7,AN,A8,AO,A9,AP,AQ,AR,AS,AT,AU,Aa,X,Y,AV,Ab,T,AW,AX,AY,AZ,Ac,B_,U,B0,Z,B1,B2,V,N,B3,B4,Ad,B5,G,B6,B7,Ae,O,B8,B9,A_,Af,Ba,Bb,C={
Vg(d){var w=d==null?null:B.b.p(J.a_(d))
return w==null?"":w},
b60(d,e){var w,v=J.r(d,e)
if(!x.j.b(v))return I.bc
w=J.fs(v,x.f)
w=A.eO(w,new C.dS1(),w.$ti.i("M.E"),x.P)
w=A.I(w,A.N(w).i("M.E"))
return w},
ecH(d){var w
if(!x.j.b(d))return B.t
w=J.bI(d,C.f8H(),x.N).bI(0,new C.dTW())
w=A.I(w,w.$ti.i("M.E"))
return w},
eue(d){var w,v,u,t,s=A.ar(x.N),r=A.a([],x.s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,A.K)(d),++v){u=B.b.p(d[v])
if(u.length===0)continue
t=A.V("[^a-z0-9]+",!0,!1,!1,!1)
if(!s.E(0,B.b.p(A.a4(u.toLowerCase(),t," "))))continue
r.push(u)}return r},
auV(d,e,f){var w=x.N,v=x.z
return A.a7(["titulo",d,"palavra_chave",C.Vy(A.a7(["titulo",d],w,v)),"resumo",f,"itens",C.eue(e),"nota",f,"aprofundamento",!0,"narrar",!1],w,v)},
ebL(d){var w=C.Vg(J.r(d,"titulo")),v=A.V("[^a-z0-9]+",!0,!1,!1,!1),u=B.b.p(A.a4(w.toLowerCase(),v," "))
return B.b.k(u,"nao confunda")||B.b.k(u,"pegadinha")},
f2W(c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5="titulo",c6="Liga\xe7\xf5es e organiza\xe7\xe3o",c7="Veja como as partes se conectam antes de decorar cada ramo isolado.",c8=C.b60(c9,"ramos")
if(c8.length===0)return c9
if(B.c.aO(c8,new C.dVq()))return c9
w=A.a3(c8)
v=new A.ab(c8,new C.dVr(),w.i("ab<1,c>")).bI(0,new C.dVs())
u=A.I(v,v.$ti.i("M.E"))
v=w.i("eV<1,c>")
t=v.i("X<M.E>")
s=A.I(new A.X(new A.eV(new A.X(c8,new C.dVt(),w.i("X<1>")),new C.dVu(),v),new C.dVv(),t),t.i("M.E"))
r=B.b.p(B.c.gN(C.Vg(c9.h(0,"central")).split("\n")))
q=r.length!==0?r:C.Vg(c9.h(0,c5))
w=x.t
p=A.a([],w)
v=J.Q(d0)
o=v.h(d0,"infografico")
if(o!=null){t=x.s
n=A.a([],t)
for(m=C.b60(o,"cards"),l=m.length,k=0;k<m.length;m.length===l||(0,A.K)(m),++k){j=m[k]
i=J.Q(j)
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
n.push(B.c.a5(h," \u2014 "))}if(n.length!==0)p.push(C.auV("Destaques para memorizar",n,"Guarde estes destaques: s\xe3o os n\xfameros, prazos e palavras que a banca costuma cobrar."))}d=v.h(d0,"fluxograma")
if(d!=null){t=x.s
a0=A.a([],t)
m=J.Q(d)
a1=C.Vg(m.h(d,"entrada"))
if(a1.length!==0)a0.push("Ponto de partida: "+a1)
for(l=C.b60(d,"decisoes"),i=l.length,k=0;k<l.length;l.length===i||(0,A.K)(l),++k){a2=l[k]
h=J.Q(a2)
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
a0.push(B.c.a5(h," "))}a8=C.Vg(m.h(d,"resultado"))
if(a8.length!==0)a0.push("Resultado da rota: "+a8)
if(a0.length>1)p.push(C.auV("Rota de decis\xe3o",a0,"Siga as perguntas na ordem: cada resposta muda o caminho e mostra onde o tema se decide."))}a9=v.h(d0,"diagrama")
if(a9!=null){v=x.s
b0=A.a([],v)
for(t=C.b60(a9,"grupos"),m=t.length,k=0;k<t.length;t.length===m||(0,A.K)(t),++k){b1=t[k]
l=J.Q(b1)
i=l.h(b1,c5)
f=i==null?c4:B.b.p(J.a_(i))
if(f==null)f=""
b2=C.ecH(l.h(b1,"itens"))
l=l.h(b1,"nota")
b3=l==null?c4:B.b.p(J.a_(l))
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
for(t=c8.length,k=0;k<c8.length;c8.length===t||(0,A.K)(c8),++k){b7=c8[k]
m=J.Q(b7)
l=m.h(b7,c5)
f=l==null?c4:B.b.p(J.a_(l))
if(f==null)f=""
if(f.length!==0){l=m.h(b7,c5)
l=l==null?c4:B.b.p(J.a_(l))
if(l==null)l=""
i=A.V("[^a-z0-9]+",!0,!1,!1,!1)
b8=B.b.p(A.a4(l.toLowerCase(),i," "))
if(!A.dg(b8,"nao confunda",0))l=A.dg(b8,"pegadinha",0)
else l=!0
l=!l}else l=!1
if(l)b6.push(f)
for(m=C.ecH(m.h(b7,"itens")),l=m.length,b9=0;b9<m.length;m.length===l||(0,A.K)(m),++b9){c0=m[b9]
c1=B.b.cc(c0,":")
if(c1>2&&c1<=34)b6.push(B.b.p(B.b.Z(c0,0,c1)))}}t=C.eue(b6)
c2=A.bV(t,0,A.cv(8,"count",x.S),A.a3(t).c).bx(0)
if(c2.length!==0){v=A.a([],v)
for(t=c2.length,k=0;k<c2.length;c2.length===t||(0,A.K)(c2),++k)v.push("Termo: "+c2[k])
p.push(C.auV("Palavras-chave do mapa",v,"Se voc\xea reconhece estas palavras, reconhece o tema inteiro na quest\xe3o."))}}v=A.a([],x.s)
if(q.length!==0)v.push("Explique em voz alta, sem olhar: o que \xe9 "+q+" e por que ele importa?")
if(s.length!==0)v.push("Recite a rota do mapa na ordem: "+B.c.a5(s," \u2192 ")+".")
for(t=B.c.gT(c8),m=new A.jx(t,new C.dVw());m.t();){l=J.r(t.gC(0),c5)
l=l==null?c4:B.b.p(J.a_(l))
v.push("Teste-se em "+(l==null?"":l)+": quais s\xe3o os elementos deste ramo?")}if(B.c.aO(u,new C.dVx()))v.push("Separe as confus\xf5es: volte ao ramo N\xe3o confunda e diga a diferen\xe7a com as suas palavras.")
if(B.c.aO(u,new C.dVy()))v.push("Olho vivo: releia Pegadinhas da banca e marque a palavra que derruba cada alternativa.")
v.push("Feche o mapa e liste todos os ramos de mem\xf3ria. O ramo que faltar \xe9 o que voc\xea revisa primeiro.")
c3=B.c.kc(c8,C.f8G())
t=A.a([],w)
for(b4=0;b4<c8.length;++b4){m=A.a([],w)
if(b4===c3)B.c.v(m,p)
m.push(c8[b4])
B.c.v(t,m)}if(c3<0)B.c.v(t,p)
t.push(C.auV("Revis\xe3o ativa",v,"Se travar em algum item, volte ao ramo correspondente e tente de novo sem olhar a resposta."))
w=A.c8(c9,x.N,x.z)
w.n(0,"ramos",t)
w.n(0,"aprofundado",!0)
return w},
fdE(d){var w,v,u,t,s,r
for(w=C.b60(d,"ramos"),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.K)(w),++t){s=w[t]
r=J.Q(s)
u+=1+C.ecH(r.h(s,"itens")).length
r=r.h(s,"nota")
r=r==null?null:B.b.p(J.a_(r))
if((r==null?"":r).length!==0)++u}return u},
dS1:function dS1(){},
dTW:function dTW(){},
dVq:function dVq(){},
dVr:function dVr(){},
dVs:function dVs(){},
dVt:function dVt(){},
dVu:function dVu(){},
dVv:function dVv(){},
dVw:function dVw(){},
dVx:function dVx(){},
dVy:function dVy(){},
ecW(d,e){var w,v=B.b.cc(d,"#tema-")
if(v<0)return null
w=B.b.p(B.b.aw(d,v+6))
if(w.length===0)return null
return A.nh("mapas/narracao/"+w+"-b"+B.b.aQ(B.m.q(e+1),2,"0")+".mp3")},
f29(d){var w=d==null?null:B.b.p(J.a_(d))
return w==null?"":w},
esN(d){var w=A.V("\\s+",!0,!1,!1,!1),v=B.b.p(A.a4(d,w," "))
if(v.length===0)return""
v=A.a4(v,"\xa7","par\xe1grafo ")
v=A.a4(v,"\u203a",", ")
w=A.V("[.!?]$",!0,!1,!1,!1)
return!w.b.test(v)?v+".":v},
f1z(d){var w=new A.k4(d)
return w.bZ(w,0,new C.dTw())},
eXm(d,e,f){var w=e.length===0||e===d?"":" No centro do mapa est\xe1 "+e+"."
if(B.b.k(d.toLowerCase(),"infantic\xeddio"))return"Vamos l\xe1. Vou explicar para voc\xea o Infantic\xeddio em mapa mental. Me siga nos blocos, que eu vou destacando cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo, sem pressa e ligando uma ideia na outra."
return["Vamos l\xe1. Vou explicar para voc\xea "+d+" em mapa mental. Me siga nos blocos, que eu destaco cada parte enquanto falo."+w+" Pronto? Ent\xe3o vem comigo.","Olha s\xf3: "+d+" fica bem mais simples quando a gente segue a rota do mapa. Eu vou descendo com voc\xea, bloco a bloco, e o bloco aceso mostra onde estamos."+w,"Bora destrinchar "+d+"? Nada de decorar solto: vou conectar os t\xf3picos na ordem do mapa e parar nos pontos que merecem aten\xe7\xe3o."+w+" Me acompanha na descida.","Se "+d+" parecia confuso, respira. Neste mapa mental eu organizo a ideia em partes pequenas e explico uma de cada vez."+w+" Fica de olho no bloco em destaque.","Agora \xe9 a vez de "+d+". Vou te guiar pelo mapa como quem segue uma trilha: cada bloco prepara o pr\xf3ximo."+w+" Vamos come\xe7ar pelo caminho mais simples.","Vem c\xe1, vamos montar "+d+" como um quebra-cabe\xe7a. Primeiro a pe\xe7a central, depois cada bloco encaixando no seu lugar."+w+" Eu falo e voc\xea acompanha o destaque na tela.","Direto ao ponto, mas sem correr: vou explicar "+d+" em mapa mental, com exemplos de liga\xe7\xe3o entre os t\xf3picos e pausas para voc\xea pensar."+w+" Me siga nos blocos.","Pronto para enxergar "+d+" de um jeito mais leve? A gente desce pelo mapa, entende um bloco, respira e s\xf3 ent\xe3o passa para o seguinte."+w][B.m.a3(Math.abs(f),8)]},
f27(d,e,f){var w=d.toLowerCase()
if(B.b.k(w,"n\xe3o confunda")||B.b.k(w,"nao confunda"))return["Agora vem a parte de separar as coisas: "+d+". \xc9 aqui que muita gente mistura os conceitos.","Segura um pouco a descida, porque "+d+" evita uma confus\xe3o cl\xe1ssica.","Antes de fechar, vamos limpar o terreno em "+d+". Presta aten\xe7\xe3o no contraste."][B.m.a3(Math.abs(f+e),3)]
if(B.b.k(w,"pegadinha"))return["E agora, olho vivo: "+d+". Vou falar devagar para voc\xea perceber onde a banca tenta te pegar.","Chegamos ao bloco de alerta, "+d+". Aqui, cada palavra faz diferen\xe7a.","Para terminar com seguran\xe7a, "+d+". Repara nos detalhes que costumam derrubar quem l\xea r\xe1pido demais."][B.m.a3(Math.abs(f+e),3)]
if(B.b.k(w,"o que \xe9")||B.b.k(w,"conceito"))return["Vamos come\xe7ar pela base, em "+d+". Se esta parte ficar clara, o resto encaixa.","Primeiro, a ideia central de "+d+". Sem pressa, porque ela sustenta os pr\xf3ximos blocos.","O ponto de partida \xe9 "+d+". Entendeu aqui, voc\xea j\xe1 anda metade do caminho."][B.m.a3(Math.abs(f+e),3)]
if(B.b.k(w,"consequ"))return["Agora que a ideia est\xe1 de p\xe9, olha o que ela provoca em "+d+".","Descendo mais um pouco, chegamos ao efeito pr\xe1tico em "+d+".","E o que acontece depois? \xc9 isso que "+d+" mostra."][B.m.a3(Math.abs(f+e),3)]
if(e===0)return["Come\xe7ando a descida por "+d+". Olha para o bloco aceso e vem comigo.","Primeira parada: "+d+". Vou explicar com calma e j\xe1 deixar a ponte para o pr\xf3ximo bloco.","Vamos abrir o mapa por "+d+", que \xe9 a porta de entrada do tema."][B.m.a3(Math.abs(f),3)]
return["Descendo mais um pouco, chegamos a "+d+".","Agora repara neste bloco: "+d+". Ele conversa direto com o que acabamos de ver.","Seguindo a trilha, a pr\xf3xima parada \xe9 "+d+".","Olha que interessante: "+d+" amarra a ideia anterior e prepara a seguinte.","Sem perder o fio, vamos para "+d+".","Aqui o mapa muda de \xe2ngulo e mostra "+d+".","Pr\xf3ximo bloco aceso: "+d+". Fica comigo nesta parte.","E a hist\xf3ria continua em "+d+"."][B.m.a3(Math.abs(f+e*3),8)]},
f_Q(d,e,f){var w,v,u=C.esN(d)
if(u.length===0||e===0)return u
w=["Al\xe9m disso,","Repara tamb\xe9m:","E tem um detalhe importante:","Junto com isso,","Outro ponto que entra aqui:","Na mesma linha,","E n\xe3o para por a\xed:","Somando a essa ideia,"][B.m.a3(Math.abs(f+e*5),8)]
v=B.b.cU(w,":")?u:u[0].toLowerCase()+B.b.aw(u,1)
return w+" "+v},
f0S(d,e,f){if(d==null||d.length===0)return["Com isso, a gente fecha a descida e j\xe1 pode amarrar o mapa inteiro.","\xdaltima pe\xe7a encaixada. Agora vamos olhar o desenho completo.","Pronto, percorremos a trilha. Falta s\xf3 fechar a ideia."][B.m.a3(Math.abs(f+e),3)]
return["Agora que isso ficou claro, a gente desce para "+d+".","Segura essa ideia, porque ela abre a porta de "+d+".","Com essa base, o pr\xf3ximo bloco, "+d+", vai fazer muito mais sentido.","E \xe9 justamente daqui que nasce a pr\xf3xima parada: "+d+".","Vamos seguir a seta do mapa at\xe9 "+d+"."][B.m.a3(Math.abs(f+e*13),5)]},
eZp(d,e,f){var w=new A.X(e,new C.dQm(),A.a3(e).i("X<1>")).a5(0,", ")
return["E assim a gente fecha "+d+". Olha a rota que percorremos: "+w+". Se algum bloco ainda estiver nebuloso, volta nele e ouve de novo, sem pressa.","Pronto, "+d+" j\xe1 n\xe3o \xe9 um monte de t\xf3picos soltos. Passamos por "+w+", ligando uma ideia na outra. Respira, revisa o bloco que pesou mais e segue confiante.","Para amarrar "+d+", volta mentalmente pela trilha: "+w+". Percebe como cada bloco preparou o seguinte? \xc9 essa liga\xe7\xe3o que faz o mapa funcionar na mem\xf3ria.","Fechamos "+d+" com o mapa inteiro na cabe\xe7a: "+w+". Se quiser, ouve de novo s\xf3 o bloco em que voc\xea travou e depois desce at\xe9 o fim."][B.m.a3(Math.abs(f),4)]},
f90(a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1="titulo",a2=B.b.p(B.b.cF(a9,A.V("^\\d+\\.\\s*",!0,!1,!1,!1),"")),a3=x.s,a4=new A.ab(A.a(a6.split("\n"),a3),new C.e1D(),x.e).bI(0,new C.e1E()),a5=A.I(a4,a4.$ti.i("M.E"))
if(a5.length===0)w=""
else w=B.c.gN(a5)===a2&&a5.length>1?A.bV(a5,1,a0,A.a3(a5).c).a5(0,", "):B.c.gN(a5)
v=C.f1z(a2)
C.eXm(a2,w,v)
u=A.a([new C.Ij(-1,"Abertura",C.ecW(a7,-1))],x.gF)
a4=A.a([],x.X)
for(t=0;t<a8.length;++t)if(!J.E(J.r(a8[t],"narrar"),!1)&&!J.E(J.r(a8[t],"aprofundamento"),!0))a4.push(t)
for(s=x.cc,r=x.j,q=x.N,p=0;p<a4.length;p=h){t=a4[p]
o=a8[t]
n=J.Q(o)
m=n.h(o,a1)
l=m==null?a0:B.b.p(J.a_(m))
if(l==null)l=""
k=n.h(o,"itens")
if(r.b(k)){m=J.bI(k,C.f8I(),q).bI(0,new C.e1F())
j=A.I(m,m.$ti.i("M.E"))}else j=B.t
n=n.h(o,"nota")
i=n==null?a0:B.b.p(J.a_(n))
if(i==null)i=""
h=p+1
if(h<a4.length){n=J.r(a8[a4[h]],a1)
n=n==null?a0:B.b.p(J.a_(n))
g=n==null?"":n}else g=a0
f=A.a([C.f27(l,p,v)],a3)
for(n=v+p,e=0;e<j.length;++e)f.push(C.f_Q(j[e],e,n))
if(i.length!==0)f.push(["Guarda isso com carinho:","Aqui vai um alerta r\xe1pido:","N\xe3o deixa este detalhe escapar:","Ponto de aten\xe7\xe3o, sem drama:","Se for para lembrar de uma coisa neste bloco, lembra disto:","Olho vivo neste aviso:"][B.m.a3(Math.abs(v+p*7),6)]+" "+C.esN(i))
f.push(["Percebe como "+l+" se encaixa no desenho inteiro do mapa?","Pensa comigo por um instante: qual palavra de "+l+" voc\xea guardaria primeiro?","Respira e fixa a liga\xe7\xe3o: "+l+" n\xe3o est\xe1 solto, ele conversa com os outros blocos.","Se algu\xe9m te perguntasse sobre "+l+" agora, voc\xea j\xe1 teria por onde come\xe7ar, n\xe3o \xe9?","Repara na l\xf3gica: entender "+l+" deixa o pr\xf3ximo passo bem mais leve.","Antes de descer, deixa esta ideia assentar por um segundo.","Viu como o mapa transforma um tema grande em partes que cabem na cabe\xe7a?","Guarda o sentido de "+l+", porque a gente ainda vai usar essa pe\xe7a."][B.m.a3(Math.abs(v+p*11),8)])
f.push(C.f0S(g,p,v))
new A.X(f,new C.e1G(),s).a5(0," ")
u.push(new C.Ij(t,l,C.ecW(a7,p)))}s=a8.length
a3=A.a([],a3)
for(r=a4.length,d=0;d<a4.length;a4.length===r||(0,A.K)(a4),++d){q=J.r(a8[a4[d]],a1)
q=q==null?a0:B.b.p(J.a_(q))
a3.push(q==null?"":q)}C.eZp(a2,a3,v)
u.push(new C.Ij(s,"Fechamento",C.ecW(a7,a4.length)))
return u},
Ij:function Ij(d,e,f){this.a=d
this.b=e
this.d=f},
dTw:function dTw(){},
dQm:function dQm(){},
e1D:function e1D(){},
e1E:function e1E(){},
e1F:function e1F(){},
e1G:function e1G(){},
aEu:function aEu(d){this.a=d
this.b=0},
axt:function axt(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
eux(d){var w=d==null?null:B.b.p(J.a_(d))
return w==null?"":w},
evj(d){var w=new A.ab(A.a(d.toLowerCase().split(""),x.s),new C.dYn(),x.e).hz(0),v=A.V("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.p(A.a4(w,v," "))},
f0y(d,e){var w=new C.dT2(),v=x.s,u=new A.ab(A.a(e.split(" "),v),w,x.e).dj(0)
return B.c.cH(A.a(d.split(" "),v),new C.dT1(u,w))},
Vy(d){var w=J.Q(d),v=C.eux(w.h(d,"titulo")),u=A.V(", parte \\d+$",!0,!1,!1,!1),t=C.evj(B.b.p(A.a4(v,u,""))),s=D.d80.h(0,t),r=C.eux(w.h(d,"palavra_chave")),q=C.evj(r)
w=!1
if(r.length!==0)if(q.length!==0)if(q!==t)w=s==null||!C.f0y(q,t)
if(w)return r
if(s!=null)return s
return""},
dYn:function dYn(){},
dT2:function dT2(){},
dT1:function dT1(d,e){this.a=d
this.b=e},
f3Y(d){var w,v,u,t=D.d7r.h(0,d)
if(t!=null)return t
w=A.V("^([a-z][a-z0-9]*)_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).bq(d)
if(w==null)return null
v=w.b
u=v[1]
u.toString
v=v[2]
v.toString
return"mapas/"+u+"/personagem-"+u+"-art-"+A.a4(v,"_","-")+".jpg"},
e5j(d){var w=C.f3Y(d)
return w==null?null:A.nh(w)},
fcq(d,e){var w,v,u=B.b.p(e)
if(u.length!==0)return u
w=D.amM.h(0,d)
if(w!=null)return w
v=A.V("^[a-z][a-z0-9]*_art_([0-9]+(?:_[a-z]+)*)$",!0,!1,!1,!1).bq(d)
if(v==null)return""
u=v.b[1]
u.toString
return A.a4(u,"_","-").toUpperCase()},
f5H(d){var w,v,u,t,s,r,q,p=null,o=d.length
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
return new A.aXw(r,q)}if(u===218)return p
w+=2+s}return p},
ecd(d){var w,v=A.a4(d,"\u203a",">")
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
for(w=C.ecd(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.K)(w),++u){t=B.b.dv(B.b.p(w[u]),A.V("\\s+",!0,!1,!1,!1))
for(s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.K)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
eZc(d){var w=C.ecd(d)
w=A.a4(w,"\\","\\\\")
w=A.a4(w,"(","\\(")
return A.a4(w,")","\\)")},
f8r(a2,a3,a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=A.a([],x.dP),d=new C.e0W(e),a0=new C.e12(),a1=new C.e0Y(a2)
d.$5(a4.toUpperCase(),10,!0,0,92)
d.$5(a6,20,!0,6,46)
if(a5.length!==0)d.$5(a5,11,!1,4,84)
w=a0.$1(a2.h(0,"subtitulo"))
if(w.length!==0)d.$5(w,11,!1,8,84)
v=J.am(a0.$1(a2.h(0,"central")))!==0?a0.$1(a2.h(0,"central")):a0.$1(a2.h(0,"raiz"))
if(v.length!==0)d.$5(A.a4(v,"\n"," - "),14,!0,14,64)
u=new C.e1_(a0,d,new C.e10(a0))
for(t=a1.$1("ramos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.K)(t),++r)u.$1(t[r])
for(t=a1.$1("grupos"),s=t.length,r=0;r<t.length;t.length===s||(0,A.K)(t),++r)u.$1(t[r])
t=a1.$1("cards")
s=A.a3(t).i("X<1>")
q=A.I(new A.X(t,new C.e0X(a0),s),s.i("M.E"))
for(p=0;p<q.length;p=n){o=a0.$1(J.r(q[p],"destaque"))
n=p+1
t=""+n
d.$5(o.length===0?t+". "+A.n(a0.$1(J.r(q[p],"titulo"))):t+". "+o+" - "+A.n(a0.$1(J.r(q[p],"titulo"))),13,!0,14,70)
d.$5(a0.$1(J.r(q[p],"texto")),11,!1,3,88)}m=a0.$1(a2.h(0,"entrada"))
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
f6Z(a5,a6,a7,a8,a9,b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
if(D.dR6.k(0,a7))return C.eZH(a5,a6,a7,a8,a9,b0)
w=C.f8r(a5,a6,a7,a9,b0)
v=A.a([],x.ef)
u=x.cA
t=A.a([],u)
for(s=w.length,r=744,q=0;q<w.length;w.length===s||(0,A.K)(w),++q){p=w[q].a
o=p[0]
n=p[1]
m=p[2]
l=p[3]
if(r-(n*1.45+l)<52&&t.length!==0){v.push(t)
t=A.a([],u)
r=744}r-=l+n
t.push(new A.da([o,n,m,r]))
r-=n*0.45}if(t.length!==0||v.length===0)v.push(t)
k=A.a([],x.s)
u=x.X
s=A.a([],u)
for(j=0;j<v.length;++j)s.push(5+j*2)
k.push("<< /Type /Catalog /Pages 2 0 R >>")
k.push("<< /Type /Pages /Kids ["+new A.ab(s,new C.e_v(),x.cM).a5(0," ")+"] /Count "+v.length+" >>")
k.push(y.e)
k.push(y.j)
for(j=0;j<v.length;){k.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents "+(s[j]+1)+" 0 R >>")
i=new A.eB("")
i.a="0.08 0.08 0.10 rg 0 800 595 42 re f\n"
i.a="0.08 0.08 0.10 rg 0 800 595 42 re f\n0.66 0.33 0.97 rg 0 796 595 4 re f\n"
for(p=v[j],h=p.length,q=0;q<p.length;p.length===h||(0,A.K)(p),++q){g=p[q].a
o=g[0]
n=g[1]
m=g[2]
f=g[3]
if(o.length===0)continue
g=m?"F2":"F1"
e=B.k.aZ(f,1)
d=C.ecd(o)
d=A.a4(d,"\\","\\\\")
d=A.a4(d,"(","\\(")
g="BT /"+g+" "+n+" Tf 0.10 0.10 0.12 rg 48 "+e+" Td ("+A.a4(d,")","\\)")+") Tj ET\n"
i.a+=g}++j
p=i.a+="BT /F1 8 Tf 0.45 0.45 0.50 rg 48 34 Td (Pagina "+j+" de "+v.length+") Tj ET\n"
k.push("<< /Length "+B.fy.bL(p.charCodeAt(0)==0?p:p).length+" >>\nstream\n"+i.q(0)+"endstream")}a0=new A.D0($.xQ())
a1=new C.e_w(a0)
a1.$1("%PDF-1.4\n")
a2=A.a([],u)
for(j=0;j<k.length;j=a3){a2.push(a0.gD(0))
a3=j+1
a1.$1(""+a3+" 0 obj\n"+k[j]+"\nendobj\n")}a4=a0.gD(0)
a1.$1("xref\n0 "+(k.length+1)+"\n")
a1.$1("0000000000 65535 f \n")
for(u=a2.length,q=0;q<a2.length;a2.length===u||(0,A.K)(a2),++q)a1.$1(B.b.aQ(B.m.q(a2[q]),10,"0")+" 00000 n \n")
a1.$1("trailer\n<< /Size "+(k.length+1)+" /Root 1 0 R >>\nstartxref\n"+a4+"\n%%EOF\n")
return a0.qe()},
eZH(g3,g4,g5,g6,g7,g8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1="destaque",f2="decisoes",f3="0.02 0.16 0.37",f4="1 1 1",f5="0.00 0.36 1.00",f6="0.86 0.91 1.00",f7="0.91 0.93 0.96",f8="0.10 0.10 0.10",f9="0.47 0.47 0.47",g0={},g1=new C.dR1(),g2=new C.dQS(g3)
switch(g5){case"Infogr\xe1fico":w=A.a([],x.t)
for(v=J.af(g2.$1("cards")),u=new A.jx(v,new C.dQM(g1)),t=x.N,s=x.z,r=x.s;u.t();){q=v.gC(v)
p=J.Q(q)
o=g1.$1(p.h(q,"titulo"))
n=A.a([],r)
if(J.am(g1.$1(p.h(q,f1)))!==0)n.push("Destaque: "+A.n(g1.$1(p.h(q,f1))))
n.push(g1.$1(p.h(q,"texto")))
w.push(A.a7(["titulo",o,"itens",n],t,s))}break
case"Diagrama":w=g2.$1("grupos")
break
case"Fluxograma":w=x.s
v=x.N
u=x.z
t=A.a([A.a7(["titulo","Entrada","itens",A.a([g1.$1(g3.h(0,"entrada"))],w)],v,u)],x.t)
for(m=0;m<J.am(g2.$1(f2));m=l){l=m+1
t.push(A.a7(["titulo","Decisao "+l+": "+A.n(g1.$1(J.r(J.r(g2.$1(f2),m),"pergunta"))),"itens",A.a(["Se sim: "+A.n(g1.$1(J.r(J.r(g2.$1(f2),m),"seSim"))),"Se nao: "+A.n(g1.$1(J.r(J.r(g2.$1(f2),m),"seNao")))],w),"nota",g1.$1(J.r(J.r(g2.$1(f2),m),"base"))],v,u))}t.push(A.a7(["titulo","Resultado","itens",A.a([g1.$1(g3.h(0,"resultado"))],w)],v,u))
w=t
break
default:w=g2.$1("ramos")
break}if(J.am(g1.$1(g3.h(0,"central")))!==0)k=g1.$1(g3.h(0,"central"))
else k=J.am(g1.$1(g3.h(0,"raiz")))!==0?g1.$1(g3.h(0,"raiz")):g8
j=g1.$1(g3.h(0,"personagem"))
i=g1.$1(g3.h(0,"selo"))
v=g6==null
h=v?null:C.f5H(g6)
g=!v&&h!=null&&C.e5j(j)!=null
f=new C.dQU()
e=new C.dR_(f)
d=new C.dQX(f)
a0=new C.dQL(f)
a1=new A.eB("")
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
t=A.n(e.$6(A.bV(a2,1,null,x.N).a5(0," - "),48,455,12,!0,f3))+"\n"
u.a+=t}u=g0.a
t=A.n(e.$6(g7.length===0?g8:g7,48,439,11,!0,f3))+"\n"
u.a+=t
a3=new C.dQJ(g0,a0,f)
a4=new C.dQY(g0,d,e)
a5=new C.dQZ(g0,f,a4)
a6=new C.dQR(g0,f)
a7=new C.dQK(a6,648,445)
a8=new C.dQW(g0,a0,f,a6)
a9=new C.dQV(g0,a0,a6)
b0=new C.dQH(g0,f,a0)
b1=new C.dQN(g0,f,a6)
b2=new C.dQF(g0,f,a6,a0)
if(g){u=h.b
t=h.a
b3=110/(u>t?u:t)
b4=u*b3
u=g0.a
t="q "+A.n(f.$1(b4))+" 0 0 "+A.n(f.$1(t*b3))+" "+A.n(f.$1(736-b4/2))+" "+A.n(f.$1(431))+" cm /Im1 Do Q\n"
u.a+=t
a4.$3(736,417,C.fcq(j,i))}else switch(j){case"duas_condutas":a3.$3(688,485,1)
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
c1=new C.dQI(c0,f,d,e,g5,a2,g7,g8)
c2=new C.dR0()
c3=new C.dQP(g1)
c4=new C.dQG(c3,g1)
c5=A.a([],x.hc)
c6=c2.$1(0)
for(u=w.length,c7=0,c8=0,b7=0;b7<w.length;w.length===u||(0,A.K)(w),++b7){c9=c4.$1(w[b7])
if(c6-c9<56){if(c8===0){c6=c2.$1(c7)
c8=1}if(c6-c9<56){++c7
c6=c2.$1(c7)
c8=0}}c5.push(new A.aYu([c9,c8,c7,44+c8*391,c6]))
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
d6=C.Vy(d0)
if(d6.length!==0){t=g0.a
r=A.n(e.$6(d6,b8+34,d5,13,!0,f5))+"\n"
t.a+=r
d5-=17}d7=g1.$1(s.h(d0,"resumo"))
if(d7.length!==0){for(t=C.a5_(d7,54),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.K)(t),++b7){d8=t[b7]
p=g0.a
o=A.n(e.$6(d8,q,d5,10,!1,f8))+"\n"
p.a+=o
d5-=11}d5-=5}for(t=c3.$1(d0),r=t.length,q=b8+34,b7=0;b7<t.length;t.length===r||(0,A.K)(t),++b7)for(p=C.a5_("- "+t[b7],56),o=p.length,d9=0;d9<p.length;p.length===o||(0,A.K)(p),++d9){e0=p[d9]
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
for(t=C.a5_(e2,58),s=t.length,b7=0;b7<t.length;t.length===s||(0,A.K)(t),++b7){e0=t[b7]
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
B.c.v(w,A.a([u+(6+e5*2)+" 0 R >>","<< /Length "+B.fy.bL(t.charCodeAt(0)==0?t:t).length+" >>\nstream\n"+c0[e5].q(0)+"endstream"],v))}if(g)w.push("<< /Type /XObject /Subtype /Image /Width "+h.b+" /Height "+h.a+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+g6.length+" >>\nstream\n"+B.kr.cv(0,g6)+"\nendstream")
e7=new A.D0($.xQ())
e8=new C.dQO(e7)
e8.$1("%PDF-1.4\n")
e9=A.a([],x.X)
for(m=0;m<w.length;m=l){e9.push(e7.gD(0))
l=m+1
e8.$1(""+l+" 0 obj\n"+w[m]+"\nendobj\n")}f0=e7.gD(0)
e8.$1("xref\n0 "+(w.length+1)+"\n")
e8.$1("0000000000 65535 f \n")
for(v=e9.length,b7=0;b7<e9.length;e9.length===v||(0,A.K)(e9),++b7)e8.$1(B.b.aQ(B.m.q(e9[b7]),10,"0")+" 00000 n \n")
e8.$1("trailer\n<< /Size "+(w.length+1)+" /Root 1 0 R >>\nstartxref\n"+f0+"\n%%EOF\n")
return e7.qe()},
e0W:function e0W(d){this.a=d},
e12:function e12(){},
e0Y:function e0Y(d){this.a=d},
e0Z:function e0Z(){},
e10:function e10(d){this.a=d},
e11:function e11(){},
e1_:function e1_(d,e,f){this.a=d
this.b=e
this.c=f},
e0X:function e0X(d){this.a=d},
e_v:function e_v(){},
e_w:function e_w(d){this.a=d},
dR1:function dR1(){},
dQS:function dQS(d){this.a=d},
dQT:function dQT(){},
dQM:function dQM(d){this.a=d},
dQU:function dQU(){},
dR_:function dR_(d){this.a=d},
dQX:function dQX(d){this.a=d},
dQL:function dQL(d){this.a=d},
dQJ:function dQJ(d,e,f){this.a=d
this.b=e
this.c=f},
dQY:function dQY(d,e,f){this.a=d
this.b=e
this.c=f},
dQZ:function dQZ(d,e,f){this.a=d
this.b=e
this.c=f},
dQR:function dQR(d,e){this.a=d
this.b=e},
dQK:function dQK(d,e,f){this.a=d
this.b=e
this.c=f},
dQW:function dQW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dQV:function dQV(d,e,f){this.a=d
this.b=e
this.c=f},
dQH:function dQH(d,e,f){this.a=d
this.b=e
this.c=f},
dQN:function dQN(d,e,f){this.a=d
this.b=e
this.c=f},
dQF:function dQF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dQI:function dQI(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dR0:function dR0(){},
dQP:function dQP(d){this.a=d},
dQQ:function dQQ(){},
dQG:function dQG(d,e){this.a=d
this.b=e},
dQO:function dQO(d){this.a=d},
e4(d){var w=d==null?null:B.b.p(J.a_(d))
return w==null?"":w},
e3M(d){var w,v,u,t,s,r,q,p,o,n="Toque para abrir o detalhe deste ramo.",m=J.Q(d),l=C.e4(m.h(d,"resumo"))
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
if(x.j.b(u)){m=J.bI(u,C.edX(),x.N).bI(0,new C.e3N())
t=A.I(m,m.$ti.i("M.E"))}else t=B.t
if(t.length===0)return n
m=B.c.gN(t)
w=A.V("^(I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII|XIII|XIV|XV|XVI|XVII|XVIII|XIX|XX|XXI|XXII|XXIII|XXIV|XXV|XXVI|XXVII|XXVIII|XXIX|XXX)\\s*-\\s*",!0,!1,!1,!1)
m=A.a4(m,w,"")
w=A.V("^\xa7\\s*\\d+\xba(?:-[A-Z])?\\s*",!0,!1,!1,!1)
s=B.b.p(A.a4(m,w,""))
for(r=0;r<3;++r){q=B.b.cc(s,D.cu6[r])
if(q>=35&&q<=118){p=B.b.p(B.b.Z(s,0,q))
s=p
break}}if(s.length>118){m=B.b.dv(s,A.V("\\s+",!0,!1,!1,!1))
s=A.bV(m,0,A.cv(16,"count",x.S),A.a3(m).c).a5(0," ")
m=A.V("[,;:]+$",!0,!1,!1,!1)
s=A.a4(s,m,"")}if(s.length===0)return n
o=s[0].toUpperCase()+B.b.aw(s,1)
return B.b.cU(o,".")?o:o+"."},
eSM(d){return C.aLK(d)},
aLK(d){var w,v,u,t,s,r,q,p,o,n="titulo",m="fonte",l=x.N,k=x.z,j=A.J(l,k),i=J.Q(d),h=i.h(d,"conteudo"),g=x.f
if(g.b(h))j=J.cL(h,l,k)
else if(typeof h=="string"&&h.length!==0)try{w=B.R.bw(0,h,null)
if(g.b(w))j=J.cL(w,l,k)}catch(t){v=A.a2(t)
u=A.ak(t)}l=C.e4(i.h(d,"id"))
k=C.e4(i.h(d,"tipo")).length===0?"mapa_mental":C.e4(i.h(d,"tipo"))
g=C.e4(i.h(d,"categoria"))
s=C.e4(i.h(d,"item_key"))
r=C.e4(i.h(d,"item_label"))
q=C.e4(i.h(d,n)).length===0?C.e4(J.r(j,n)):C.e4(i.h(d,n))
p=j
o=C.e4(i.h(d,m)).length===0?C.e4(J.r(j,m)):C.e4(i.h(d,m))
return new C.jc(l,k,g,s,r,q,p,o,M.a5o(i.h(d,"views")),J.E(i.h(d,"pronto_sem_conteudo"),!0))},
avb(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=A.J(x.N,x.bZ)
for(w=J.d0(d),v=w.gT(d);v.t();){u=v.gC(v)
t=u.b
if(t==="mapa_mental")continue
J.bn(k.bl(0,u.d,new C.dVz()),t,u.r)}v=A.a([],x.B)
for(w=w.gT(d);w.t();){u=w.gC(w)
t=u.b
if(t==="mapa_mental"){s=u.r
r=u.d
q=k.h(0,r)
s=C.f2W(s,q==null?A2.zK:q)
q=u.a
p=u.c
o=u.e
n=u.f
m=u.w
l=u.x
v.push(new C.jc(q,t,p,r,o,n,s,m,l,u.y&&s.gae(s)))}else v.push(u)}return v},
edS(d){var w=B.b.cF(B.b.p(d),A.V("^Estatuto\\s+(da\\s+Pessoa\\s+com\\s+C\xe2ncer|da\\s+Pessoa\\s+com\\s+Defici\xeancia|da\\s+Crian\xe7a\\s+e\\s+do\\s+Adolescente|da\\s+Igualdade\\s+Racial|Nacional\\s+da\\s+Microempresa|do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),"")
if(B.b.k(d.toLowerCase(),"crian\xe7a"))return"Crian\xe7a e Adolescente"
if(B.b.k(d.toLowerCase(),"defici\xeancia"))return"Pessoa com Defici\xeancia"
if(B.b.k(d.toLowerCase(),"c\xe2ncer"))return"Pessoa com C\xe2ncer"
if(B.b.k(d.toLowerCase(),"igualdade"))return"Igualdade Racial"
if(B.b.k(d.toLowerCase(),"microempresa"))return"Microempresa"
w=B.b.p(B.b.cF(B.b.cF(B.b.cF(w,A.V("^Direito\\s+Processual\\s+Civil",!1,!1,!1,!1),"Processo Civil"),A.V("^Direito\\s+Processual\\s+Penal",!1,!1,!1,!1),"Processo Penal"),A.V("^Direito\\s+(do\\s+|da\\s+|de\\s+|dos\\s+|das\\s+)?",!1,!1,!1,!1),""))
return w.length===0?d:w},
Vq(d,e,f){var w,v,u=B.b.cF(B.b.p(e),A.V("^art\\.?\\s*",!1,!1,!1,!1),"")
if(u.length===0)return d.a
w=f==="tema"?"tema":"art"
v=E.dF(u)
return d.a+"#"+w+"-"+A.a4(v," ","-")},
b6S(d){var w,v=B.b.dv(d.e,A.V("\\s*[\xb7\u203a>]\\s*",!0,!1,!1,!1))
v=new A.ab(v,new C.dXb(),A.a3(v).i("ab<1,c>")).bI(0,new C.dXc())
w=A.I(v,v.$ti.i("M.E"))
v=d.f
if(v.length!==0&&!B.c.k(w,v))w.push(v)
if(w.length===0)return v
return B.c.a5(w," \u203a ")},
f9c(d,e){var w,v,u,t,s=new C.e29(),r=D.pN.h(0,B.b.p(e))
r=r==null?null:r.a[0]
w=s.$1(r==null?e:r)
r=C.b6S(d)
v=s.$1(A.a4(r," \u203a "," - "))
if(v.length===0)v=s.$1(d.f)
if(v.length===0)v="Mapa Jur\xeddico"
u=w.length===0?"Mapa Mental":w
if(!B.b.cU(v.toLowerCase(),u.toLowerCase()))v=v+" - "+u
if(v.length>180){t=" - "+u
v=B.b.G6(B.b.Z(v,0,180-t.length))+t}return v+".pdf"},
euU(d){var w,v=B.b.p(d.b)
if(v.length!==0){w=A.V("\\d",!0,!1,!1,!1)
w=!w.b.test(v)}else w=!0
if(w)return!1
w=A.V("^(parte|livro|t[i\xed]tulo|cap[i\xed]tulo|se[\xe7c][\xe3a]o|subse[\xe7c][\xe3a]o|disposi)",!1,!1,!1,!1)
return!w.b.test(v)},
ewZ(d){var w=E.dF(B.b.p(d))
if(B.b.R(w,"parte"))return 0
if(B.b.R(w,"livro"))return 1
if(B.b.R(w,"titulo"))return 2
if(B.b.R(w,"capitulo"))return 3
if(B.b.R(w,"subsecao"))return 5
if(B.b.R(w,"secao"))return 4
if(B.b.R(w,"anexo"))return 0
return null},
f0x(d,e){var w,v,u=d.toUpperCase()
if(D.dRI.k(0,u))return u
w=A.V("^[IVXLCDM]+$",!0,!1,!1,!1)
if(w.b.test(u)&&d===u&&d.length<=6)return u
v=d.toLowerCase()
if(!e&&D.dSe.k(0,v))return v
if(v.length===0)return d
return v[0].toUpperCase()+B.b.aw(v,1)},
euy(d){var w,v=B.b.dv(B.b.p(d),A.V("\\s+",!0,!1,!1,!1)),u=A.a([],x.s)
for(w=0;w<v.length;++w)u.push(C.f0x(v[w],w===0))
return B.c.a5(u," ")},
fcj(d){var w,v,u,t=d.b,s=C.euy(B.b.p(t)),r=B.b.p(d.d)
if(r.length===0){w=new A.ab(A.a(d.c.split("\n"),x.s),new C.e3T(),x.e).bI(0,new C.e3U())
v=A.I(w,w.$ti.i("M.E"))
if(v.length>1)r=B.c.a5(B.c.ft(v,1)," ")}w=A.V("\\s+",!0,!1,!1,!1)
r=B.b.p(A.a4(r,w," "))
if(r.length===0||E.dF(r)===E.dF(t))return s
u=r===r.toUpperCase()?C.euy(r):r
return s+" \xb7 "+u},
f3a(d){var w,v,u,t,s,r,q,p=A.a([],x.ek),o=A.a([],x.I)
for(w=d.length,v=x.bY,u=p.$flags|0,t=0;t<d.length;d.length===w||(0,A.K)(d),++t){s=d[t]
r=s.b
q=C.ewZ(r)
if(q!=null&&!C.euU(s)){u&1&&A.bu(p,16)
B.c.alj(p,new C.dVR(q),!0)
p.push(new A.W(q,C.fcj(s)))
continue}if(!C.euU(s))continue
o.push(s.f.length!==0?s:new C.pO(s.a,r,s.c,s.d,s.e,new A.ab(p,new C.dVS(),v).a5(0," \u203a "),s.r))}return o},
ew0(d,e){var w,v=E.dF(e)
if(v.length===0)return d
w=A.a3(d).i("X<1>")
w=A.I(new A.X(d,new C.dZG(v),w),w.i("M.E"))
return w},
fd8(d,e){var w=A.I(d,x.L)
B.c.bg(w,new C.e4U(new C.e4V(A.dm(e))))
return A.bV(w,0,A.cv(15,"count",x.S),A.a3(w).c).bx(0)},
ecT(d){var w,v=E.dF(d)
A:{if("teoria geral do direito"===v||"teoria e filosofia do direito"===v||"filosofia do direito"===v){w="Teoria E Filosofia Do Direito"
break A}if("direito internacional"===v){w="Direito Internacional Privado"
break A}w=d
break A}return w},
Dg(){var w,v
try{w=$.b3().b
w===$&&A.e()
return w}catch(v){return null}},
evg(d,e,f,g){var w
if(g==="constituicao")return"constituicoes"
if(g==="codigo")return"codigos"
if(g==="oab")return"oab"
if(g==="estatuto"||B.b.R(f,"Estatuto"))return"estatutos"
if(B.Te.k(0,e))return"leis_penais"
w=A.V("^LC\\b|Lei Complementar",!1,!1,!1,!1)
if(w.b.test(d))return"complementares"
if(B.b.R(d,"Decreto-Lei"))return"decretos_leis"
if(B.b.R(d,"Decreto"))return"decretos"
if(B.Tg.k(0,e))return"leis_especiais"
return"ordinarias"},
b6Z(){var w=0,v=A.m(x.d),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$b6Z=A.i(function(b6,b7){if(b6===1){s.push(b7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.Wy("mapas/leis_catalogo_reserva.json"),$async$b6Z)
case 3:b2=b7
b3=b2==null||b2.length===0?I.bc:J.dA(x.j.a(B.R.bw(0,b2,null)),x.P)
b4=A.a([],x.A)
for(f=J.af(b3);f.t();){e=f.gC(f)
d=J.Q(e)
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
a4=C.evg(a2,a0,a1,a3==null?"":a3)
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
J.b6(b4,new C.iM("lei:"+a0,a1,a4,a2+" \xb7 "+a3,a5+" ("+a6+") \xb7 "+a7+". Legisla\xe7\xe3o brasileira vigente.","",a8,e,""))}r=C.Dg()
w=r!=null?4:5
break
case 4:t=7
w=10
return A.b(r.a1("vade_mecum_leis").av(0,"id, nome, slug").bi(0,"nome",!0).c4(500).aB(0,B.bd),$async$b6Z)
case 10:q=b7
f=x.N
e=x.P
p=A.J(f,e)
o=A.J(f,e)
for(f=J.dA(q,e),d=A.N(f),f=new A.b9(f,f.gD(f),d.i("b9<b7.E>")),d=d.i("b7.E");f.t();){a0=f.d
n=a0==null?d.a(a0):a0
a0=J.r(n,"slug")
a0=a0==null?null:B.b.p(J.a_(a0))
J.bn(p,E.dF(a0==null?"":a0),n)
a0=J.r(n,"nome")
a0=a0==null?null:B.b.p(J.a_(a0))
J.bn(o,E.dF(a0==null?"":a0),n)}for(m=0;m<J.am(b4);++m){n=J.r(p,E.dF(J.r(b4,m).r))
l=n==null?J.r(o,E.dF(J.r(b4,m).b)):n
if(l!=null){f=m
d=J.r(b4,m)
a0=J.r(l,"id")
a0=a0==null?null:B.b.p(J.a_(a0))
if(a0==null)a0=""
J.bn(b4,f,new C.iM(d.a,d.b,d.c,d.d,d.e,a0,d.r,d.w,d.x))}}f=b4
k=new A.ab(f,new C.dXK(),A.a3(f).i("ab<1,c>")).dj(0)
f=b4
j=new A.ab(f,new C.dXL(),A.a3(f).i("ab<1,c>")).dj(0)
for(f=J.dA(q,e),e=A.N(f),f=new A.b9(f,f.gD(f),e.i("b9<b7.E>")),e=e.i("b7.E");f.t();){d=f.d
i=d==null?e.a(d):d
d=J.r(i,"nome")
a9=d==null?null:B.b.p(J.a_(d))
h=a9==null?"":a9
d=J.r(i,"slug")
d=d==null?null:B.b.p(J.a_(d))
if((d==null?"":d).length===0){d=E.dF(h)
b0=A.a4(d," ","-")}else{d=J.r(i,"slug")
d=d==null?null:B.b.p(J.a_(d))
b0=d==null?"":d}g=b0
if(J.am(h)===0||J.lN(k,E.dF(h))||J.lN(j,E.dF(g)))continue
J.b6(k,E.dF(h))
J.b6(j,E.dF(g))
d=A.n(g)
a0=A.n(h)
a1=C.evg("",g,h,"")
a2=J.r(i,"id")
a2=a2==null?null:B.b.p(J.a_(a2))
if(a2==null)a2=""
J.b6(b4,new C.iM("lei:"+d,h,a1,"Lei do Vade Mecum",a0+". Legisla\xe7\xe3o brasileira vigente.",a2,g,"",""))}t=2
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
return A.l($async$b6Z,v)},
fdJ(d){var w,v=A.V("\\s+",!0,!1,!1,!1),u=B.b.cF(B.b.p(A.a4(d,v," ")),A.V("^Art(?:igo)?\\.?\\s*\\d+(?:[.-][A-Za-z0-9]+)*\\s*[\xba\xb0o]?\\s*\\.?\\s*[-\u2013\u2014]?\\s*",!1,!1,!1,!1),"")
v=A.V("\\s*\\((?:Reda\xe7\xe3o dada|Inclu\xedd[oa]|Acrescid[oa]|Revogad[oa]|Alterad[oa]|Vide|Regulamento|Nova reda\xe7\xe3o|Renumerad[oa])[^)]*\\)",!1,!1,!1,!1)
u=B.b.p(B.b.cF(A.a4(u,v,""),A.V("^[\\s\xba\xb0\xaa.\\-\u2013\u2014:;\xb7\u2022|/\\\\]+",!0,!1,!1,!1),""))
if(u.length===0){w=A.V("\\((?:Revogad[oa]|Vetad[oa])[^)]*\\)",!1,!1,!1,!1).bq(d)
if(w!=null){v=w.b[0]
v.toString
return v}}return u},
dXl(d){return C.f46(d)},
f46(d){var w=0,v=A.m(x.Q),u,t=2,s=[],r=[],q,p,o,n,m,l,k
var $async$dXl=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=d.r
l=m.length!==0?m:d.a
k=$.ebn.h(0,l)
if(k!=null){p=$.erU.h(0,l)
if((p==null||new A.aD(Date.now(),0,!1).c7(p).a>18e8)&&!$.aus.W(0,l)){q=C.aut(d)
$.aus.n(0,l,q)
q.bT(new C.dXm(k)).eQ(new C.dXn(l))}u=k
w=1
break}q=$.aus.bl(0,l,new C.dXo(d))
t=3
w=6
return A.b(q,$async$dXl)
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
return A.l($async$dXl,v)},
aut(a4){var w=0,v=A.m(x.Q),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$aut=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0=a4.r
a1=B.b.p(a0)
a2=A.V("^[a-z0-9_-]+$",!0,!1,!1,!1)
if(!a2.b.test(a1)){u=D.zf
w=1
break}w=3
return A.b(At.HA(a4.b,a1,a4.w),$async$aut)
case 3:r=a6
w=J.bB(r)?4:5
break
case 4:t=7
w=10
return A.b($.oP().uA("assets/leis/"+A.n(a1)+".json"),$async$aut)
case 10:q=a6
p=B.R.bw(0,q,null)
o=x.f.b(p)?J.r(p,"artigos"):null
a2=x.j
if(a2.b(o)){n=A.a([],x.t)
for(m=0,l=x.N,k=x.z;m<J.am(o);++m)if(a2.b(J.r(o,m))&&J.am(a2.a(J.r(o,m)))>=3)J.b6(n,A.a7(["id",A.n(a1)+"-"+A.n(m),"numero",A.n(J.r(a2.a(J.r(o,m)),0)),"epigrafe",A.n(J.r(a2.a(J.r(o,m)),1)),"texto",A.n(J.r(a2.a(J.r(o,m)),2)),"ordem",m,"capitulo",""],l,k))
r=n}t=2
w=9
break
case 7:t=6
a3=s.pop()
r=I.bc
w=9
break
case 6:w=2
break
case 9:case 5:i=A.a([],x.I)
for(m=0;m<J.am(r);++m){h=J.r(r,m)
n=J.Q(h)
a2=n.h(h,"texto")
g=a2==null?null:B.b.p(J.a_(a2))
if(g==null)g=""
a2=n.h(h,"numero")
a2=a2==null?null:B.b.p(J.a_(a2))
f=C.f9g(a2==null?"":a2,g)
a2=C.ewZ(f)==null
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
k=M.a5o(n.h(h,"ordem"))===0?m:M.a5o(n.h(h,"ordem"))
e=n.h(h,"capitulo")
e=e==null?null:B.b.p(J.a_(e))
if(e==null)e=""
n=n.h(h,"epigrafe")
n=n==null?null:B.b.p(J.a_(n))
if(n==null)n=""
i.push(new C.pO(a2,f,g,l,k,e,E.dF("art "+f+" "+n+" "+g)))}d=C.f3a(i)
if(d.length!==0){n=a0.length!==0
$.ebn.n(0,n?a0:a4.a,d)
n=n?a0:a4.a
$.erU.n(0,n,new A.aD(Date.now(),0,!1))}u=d
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$aut,v)},
f9g(d,e){var w=A.V("^Art\\.?\\s*(\\d+)\\s*[\xba\xb0o]?\\s*(?:-([A-Za-z]))?\\s*\\.?\\s*(?:-([A-Za-z]))?(?=[\\s.:\\-]|$)",!0,!1,!1,!1).bq(B.b.p(e)),v=w==null,u=v?null:w.b[2],t=x.eJ,s=A.I(new A.ed(A.a([u,v?null:w.b[3]],x.d4),t),t.i("M.E"))
if(!v&&s.length!==0)return A.n(w.b[1])+"-"+new A.ab(s,new C.e2q(),A.a3(s).i("ab<1,c>")).a5(0,"-")
return B.b.p(d)},
dYf(d){return C.f4m(d)},
f4m(d){var w=0,v=A.m(x.N),u,t=2,s=[],r,q,p,o,n,m,l
var $async$dYf=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m=C.Dg()
if(m==null||d.length===0){u=""
w=1
break}t=4
w=7
return A.b(m.a1("vade_mecum_artigos").av(0,"texto").a8("id",d).ej().aB(0,B.eK),$async$dYf)
case 7:r=f
o=r
o=C.e4(o==null?null:J.r(o,"texto"))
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
return A.l($async$dYf,v)},
ee4(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h="item_key",g="item_label",f=J.Q(d),e=f.h(d,"conteudo")
if(typeof e=="string"&&e.length!==0)try{e=B.R.bw(0,e,null)}catch(w){e=null}v=x.N
u=x.z
t=x.f.b(e)?A.bQ(e,v,u):A.J(v,u)
for(s=0;s<5;++s){r=D.cUk[s]
if(f.h(d,r)!=null&&t.h(0,r)==null)t.n(0,r,f.h(d,r))}q=C.e4(f.h(d,h)).length!==0?C.e4(f.h(d,h)):C.e4(f.h(d,"chave"))
if(q.length===0){p=C.e4(f.h(d,"lei_slug"))
o=C.e4(f.h(d,"artigo_numero"))
if(p.length!==0&&o.length!==0){n=E.dF(o)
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
f7C(d){var w,v,u=A.a([],x.B)
for(w=J.af(d);w.t();){v=C.ee4(w.gC(w),!1)
if(v!=null)u.push(C.aLK(v))}w=x.U
u=A.I(new A.X(u,new C.e_Y(),w),w.i("M.E"))
return u},
eeZ(d){var w,v,u=A.a([],x.B)
for(w=J.af(d);w.t();){v=C.ee4(w.gC(w),!0)
if(v!=null)u.push(C.aLK(v))}w=x.U
u=A.I(new A.X(u,new C.e5s(),w),w.i("M.E"))
return u},
dY0(){var w=0,v=A.m(x.v),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$dY0=A.i(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:a0=C.Dg()
if(a0==null){u=D.FY
w=1
break}t=4
r=A.a([],x.t)
j=x.P
case 7:w=9
return A.b(a0.a1("visuais_juridicos").av(0,"id, tipo, categoria, item_key, item_label, titulo, fonte, views, created_at").bi(0,"created_at",!1).cO(J.am(r),J.am(r)+999).aB(0,B.et),$async$dY0)
case 9:q=a3
p=J.dA(q,j)
if(J.am(p)===0){w=8
break}J.e0(r,p)
if(J.am(p)<1000){w=8
break}w=7
break
case 8:o=A.a([],x.B)
for(j=r,i=j.length,h=x.N,g=x.z,f=0;f<j.length;j.length===i||(0,A.K)(j),++f){n=j[f]
e=A.tt(null,null,h,g)
e.v(0,n)
m=e
J.bn(m,"pronto_sem_conteudo",!0)
J.b6(o,C.aLK(m))}o=o
m=A.a3(o).i("X<1>")
o=A.I(new A.X(o,new C.dY1(),m),m.i("M.E"))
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
u=D.FY
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dY0,v)},
etv(d){var w=x.N,v=x.z
return x.f.b(d)?J.mJ(d,new C.dSQ(),w,v):A.J(w,v)},
dXC(){return C.f4a()},
f4a(){var w=0,v=A.m(x.Z),u,t,s,r,q,p,o
var $async$dXC=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:p={}
o=C.Dg()
if(o==null){u=D.bpv
w=1
break}t=o.gaP().e.a
s=t==null?null:t.r
t=x.s
p.a=A.a([],t)
p.b=A.a([],t)
r=A.a([],t)
p.c=A.a([],x.F)
q=A.J(x.N,x.P)
t=new C.dXH(p,s,o,q)
w=3
return A.b(A.e_(A.a([t.$3("mapas_favoritos","updated_at",!0),t.$3("mapas_recentes","aberto_em",!1),new C.dXF(o,r,q).$0(),new C.dXG(p,o).$0()],x.fG),!1,x.H),$async$dXC)
case 3:u=new C.aaf(p.a,p.b,q,r,p.c)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dXC,v)},
b7p(d,e,f){return C.f7n(d,e,f)},
f7n(d,e,f){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$b7p=A.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=C.Dg()
n=o
if(n==null)q=null
else{n=n.gaP().e.a
q=n==null?null:n.r}r=q
if(o==null||r==null||d.length===0){w=1
break}t=4
w=f?7:9
break
case 7:w=10
return A.b(o.a1("mapas_favoritos").hD(A.a7(["user_id",r.a,"chave",d,"metadados",e,"updated_at",new A.aD(Date.now(),0,!1).d5().ce()],x.N,x.K),"user_id,chave").aB(0,B.eK),$async$b7p)
case 10:w=8
break
case 9:w=11
return A.b(o.a1("mapas_favoritos").hv(0).a8("user_id",r.a).a8("chave",d).aB(0,B.eK),$async$b7p)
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
return A.l($async$b7p,v)},
e3B(d,e){return C.faE(d,e)},
faE(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m
var $async$e3B=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=C.Dg()
n=o
if(n==null)q=null
else{n=n.gaP().e.a
q=n==null?null:n.r}r=q
if(o==null||r==null||d.length===0){w=1
break}t=4
w=7
return A.b(o.a1("mapas_recentes").hD(A.a7(["user_id",r.a,"chave",d,"metadados",e,"aberto_em",new A.aD(Date.now(),0,!1).d5().ce()],x.N,x.K),"user_id,chave").aB(0,B.eK),$async$e3B)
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
return A.l($async$e3B,v)},
eve(){var w,v,u=$.a4Z
if(u!=null){w=$.erW
if(w==null||new A.aD(Date.now(),0,!1).c7(w).a>18e8){$.a4Z=null
C.eve().b6(new C.dY2(u),x.a).bT(new C.dY3(u))}return u}v=$.a4Z=new C.dY4().$0()
return v},
dRy(){var w=0,v=A.m(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$dRy=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:g=C.Dg()
if(g==null){u=I.bc
w=1
break}l=x.P,k=x.t,j=0
case 3:if(!(j<6)){w=5
break}r=D.cGC[j]
t=7
q=A.a([],k)
case 10:w=12
return A.b(g.a1("mapas_conteudo").av(0,r).cO(J.am(q),J.am(q)+999).aB(0,B.et),$async$dRy)
case 12:p=e
o=J.dA(p,l)
if(J.am(o)===0){w=11
break}J.e0(q,o)
if(J.am(o)<1000){w=11
break}w=10
break
case 11:if(J.am(q)!==0){i=q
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
case 5:u=I.bc
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dRy,v)},
b6X(d){return C.f49(d)},
f49(d){var w=0,v=A.m(x.v),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i
var $async$b6X=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=d.r
if(k.gbA(k)){u=A.a([d],x.B)
w=1
break}k=d.d
i=C
w=3
return A.b(C.Vn(k,"",50),$async$b6X)
case 3:r=i.eeZ(f)
w=J.am(r)===0?4:5
break
case 4:q=C.Dg()
w=q!=null?6:7
break
case 6:t=9
w=12
return A.b(q.a1("visuais_juridicos").av(0,y.o).a8("item_key",k).bi(0,"created_at",!1).aB(0,B.bd),$async$b6X)
case 12:p=f
k=J.dA(p,x.P)
k=new A.ab(k,C.ewM(),A.N(k).i("ab<b7.E,jc>")).bI(0,new C.dXA())
m=A.I(k,k.$ti.i("M.E"))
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
return A.l($async$b6X,v)},
f4W(d){var w=A.a3(d),v=w.i("eV<1,c>")
return A.ct(new A.eV(new A.X(d,new C.dYL(),w.i("X<1>")),new C.dYM(),v),v.i("M.E")).a},
Va(d,e){var w=0,v=A.m(x.v),u,t,s,r,q,p
var $async$Va=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:r="mapas_conteudo/"+d
w=3
return A.b(A0.AN(r),$async$Va)
case 3:q=g
w=x.j.b(q)&&J.c_(q)?4:5
break
case 4:w=6
return A.b(A.Wz("supabase:"+r,AV.MN),$async$Va)
case 6:if(g)C.Vn(d,"",50).b6(new C.dSE(d),x.a).bT(new C.dSF())
r=J.fs(q,x.f)
u=C.eeZ(A.eO(r,new C.dSG(),r.$ti.i("M.E"),x.P))
w=1
break
case 5:w=7
return A.b(C.Vn(d,"",50),$async$Va)
case 7:t=g
w=J.bB(t)&&B.b.p(e).length!==0?8:9
break
case 8:p=J
w=10
return A.b(C.Vn("",B.b.p(e).toLowerCase(),5000),$async$Va)
case 10:s=p.bN(g,new C.dSH(d))
t=A.I(s,s.$ti.i("M.E"))
case 9:w=J.c_(t)?11:12
break
case 11:w=13
return A.b(A0.y5(r,t),$async$Va)
case 13:case 12:u=C.eeZ(t)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Va,v)},
b5G(d,e,f){return C.eY7(d,e,f)},
eY7(d,e,f){var w=0,v=A.m(x.u),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$b5G=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)A:switch(w){case 0:w=3
return A.b(C.Va(d,e),$async$b5G)
case 3:h=a1
w=J.bB(h)?4:5
break
case 4:r=C.Dg()
w=r!=null?6:7
break
case 6:t=9
w=12
return A.b(r.a1("visuais_juridicos").av(0,y.o).a8("item_key",d).bi(0,"created_at",!1).aB(0,B.eK),$async$b5G)
case 12:q=a1
n=J.dA(q,x.P)
n=new A.ab(n,C.ewM(),A.N(n).i("ab<b7.E,jc>")).bI(0,new C.dPk())
m=A.I(n,n.$ti.i("M.E"))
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
return A.l($async$b5G,v)},
evc(d,e){var w,v=C.Vq(new C.iM("lei:"+B.b.p(d),"","","","","","","",""),e,"artigo"),u=$.b5C.h(0,v)
if(u!=null){w=$.erV.h(0,v)
if(w==null||new A.aD(Date.now(),0,!1).c7(w).a>18e8){$.b5C.H(0,v)
C.evc(d,e).bT(new C.dXO())}return u}return $.b5C.bl(0,v,new C.dXP(d,e,v))},
b6w(d,e,f){var w=0,v=A.m(x.cJ),u,t,s
var $async$b6w=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:w=3
return A.b(C.evc(e,f),$async$b6w)
case 3:s=h
if(s==null||d.e==null){u=!1
w=1
break}t=A.bm(new C.dUR(s),null,x.H)
w=4
return A.b(A.ag(d,!1).al(t),$async$b6w)
case 4:u=!0
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$b6w,v)},
ejS(d){return new C.Bo(d)},
e_C(d,e,f,g,h){return C.f71(d,e,f,g,h)},
f71(d,e,a0,a1,a2){var w=0,v=A.m(x.m),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$e_C=A.i(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:g=C.Dg()
if(g==null)throw A.y(D.bpw)
r=g.gaP().e.a
if(r==null)throw A.y(D.bpz)
t=4
l=g.ax
l===$&&A.e()
k=x.N
j=A.a7(["Authorization","Bearer "+r.c],k,k)
w=7
return A.b(l.kx("visual-juridico-gerar",A.a7(["tipo",a2,"categoria",d,"item_key",a0,"item_label",a1,"contexto",e],k,k),j).aB(0,B.MK),$async$e_C)
case 7:q=a4
p=q.a
if(typeof p=="string")p=B.R.bw(0,p,null)
l=x.f
if(l.b(p)&&J.r(p,"error")!=null){l=C.ejS(C.e4(J.r(p,"error")))
throw A.y(l)}if(l.b(p)){j=J.r(p,"visual")
i=j==null?p:j}else i=null
o=i
if(!l.b(o))throw A.y(D.bpx)
n=C.aLK(J.cL(o,k,x.z))
l=n.r
if(l.gae(l))throw A.y(D.bpy)
l=B.c.gN(C.avb(A.a([n],x.B)))
u=l
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
l=A.a2(f)
if(l instanceof C.Bo)throw f
else{m=l
l=C.ejS("N\xe3o foi poss\xedvel gerar agora. A fun\xe7\xe3o visual-juridico-gerar pode ainda n\xe3o estar publicada no banco novo. Detalhe: "+A.n(m))
throw A.y(l)}w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$e_C,v)},
eR7(){return new C.LD(null)},
aio:function aio(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aNq:function aNq(d,e){var _=this
_.e=_.d=$
_.f=!1
_.cs$=d
_.aC$=e
_.c=_.a=null},
c57:function c57(d,e){this.a=d
this.b=e},
aqQ:function aqQ(d){this.a=d},
b1W:function b1W(d,e){var _=this
_.d=$
_.e=!1
_.cs$=d
_.aC$=e
_.c=_.a=null},
dJn:function dJn(d){this.a=d},
dJm:function dJm(d){this.a=d},
e3N:function e3N(){},
a1c:function a1c(d,e,f){this.c=d
this.d=e
this.a=f},
b2x:function b2x(d,e){var _=this
_.d=$
_.e=!1
_.cs$=d
_.aC$=e
_.c=_.a=null},
dL0:function dL0(d,e){this.a=d
this.b=e},
aVh:function aVh(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
iM:function iM(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
pO:function pO(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
jc:function jc(d,e,f,g,h,i,j,k,l,m){var _=this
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
dVz:function dVz(){},
dXb:function dXb(){},
dXc:function dXc(){},
e29:function e29(){},
e3T:function e3T(){},
e3U:function e3U(){},
dVR:function dVR(d){this.a=d},
dVS:function dVS(){},
dZG:function dZG(d){this.a=d},
e4V:function e4V(d){this.a=d},
e4U:function e4U(d){this.a=d},
dXK:function dXK(){},
dXL:function dXL(){},
dXm:function dXm(d){this.a=d},
dXn:function dXn(d){this.a=d},
dXo:function dXo(d){this.a=d},
e2q:function e2q(){},
e_Y:function e_Y(){},
e5s:function e5s(){},
dY1:function dY1(){},
aQW:function aQW(d){this.a=d},
b_n:function b_n(d){this.a=d},
aPV:function aPV(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ccy:function ccy(d){this.a=d},
b32:function b32(d,e,f){this.b=d
this.c=e
this.a=f},
dLJ:function dLJ(d,e){this.a=d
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
cio:function cio(d){this.a=d},
cip:function cip(d,e){this.a=d
this.b=e},
ciq:function ciq(d){this.a=d},
cit:function cit(){},
cir:function cir(d){this.a=d},
cis:function cis(d){this.a=d},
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
cuP:function cuP(){},
cuS:function cuS(){},
cuR:function cuR(d,e,f){this.a=d
this.b=e
this.c=f},
cuQ:function cuQ(d,e,f){this.a=d
this.b=e
this.c=f},
cuO:function cuO(){},
cuT:function cuT(d,e,f){this.a=d
this.b=e
this.c=f},
EF:function EF(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aaf:function aaf(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dSQ:function dSQ(){},
dXH:function dXH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dXF:function dXF(d,e,f){this.a=d
this.b=e
this.c=f},
dXG:function dXG(d,e){this.a=d
this.b=e},
dXD:function dXD(){},
dXE:function dXE(){},
dY2:function dY2(d){this.a=d},
dY3:function dY3(d){this.a=d},
dY4:function dY4(){},
dXA:function dXA(){},
dYL:function dYL(){},
dYM:function dYM(){},
dSE:function dSE(d){this.a=d},
dSF:function dSF(){},
dSG:function dSG(){},
dSH:function dSH(d){this.a=d},
dPk:function dPk(){},
dXO:function dXO(){},
dXP:function dXP(d,e,f){this.a=d
this.b=e
this.c=f},
dUR:function dUR(d){this.a=d},
Bo:function Bo(d){this.a=d},
LD:function LD(d){this.a=d},
aqe:function aqe(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
doM:function doM(d){this.a=d},
dot:function dot(){},
dou:function dou(){},
dov:function dov(d,e){this.a=d
this.b=e},
dow:function dow(d){this.a=d},
dom:function dom(){},
don:function don(){},
doo:function doo(d,e){this.a=d
this.b=e},
dop:function dop(d,e){this.a=d
this.b=e},
doq:function doq(d){this.a=d},
doN:function doN(){},
dor:function dor(){},
dos:function dos(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dob:function dob(d,e,f){this.a=d
this.b=e
this.c=f},
do9:function do9(d){this.a=d},
doa:function doa(d){this.a=d},
dp2:function dp2(d,e){this.a=d
this.b=e},
dp1:function dp1(d){this.a=d},
dnQ:function dnQ(d,e,f){this.a=d
this.b=e
this.c=f},
dnR:function dnR(d,e){this.a=d
this.b=e},
dnS:function dnS(d,e){this.a=d
this.b=e},
dnT:function dnT(d){this.a=d},
dnU:function dnU(){},
dnV:function dnV(d,e){this.a=d
this.b=e},
dnW:function dnW(d){this.a=d},
dnX:function dnX(d,e){this.a=d
this.b=e},
dnY:function dnY(d,e){this.a=d
this.b=e},
dnZ:function dnZ(d){this.a=d},
dpz:function dpz(d){this.a=d},
dpA:function dpA(d){this.a=d},
dpB:function dpB(d){this.a=d},
dpm:function dpm(d){this.a=d},
dpn:function dpn(d,e,f){this.a=d
this.b=e
this.c=f},
dpo:function dpo(d){this.a=d},
do_:function do_(d){this.a=d},
do0:function do0(d,e){this.a=d
this.b=e},
do1:function do1(d){this.a=d},
do2:function do2(d){this.a=d},
do3:function do3(d){this.a=d},
do4:function do4(d){this.a=d},
do5:function do5(d,e){this.a=d
this.b=e},
doB:function doB(){},
doC:function doC(){},
doD:function doD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
doA:function doA(d){this.a=d},
dol:function dol(d,e){this.a=d
this.b=e},
dp4:function dp4(){},
dp3:function dp3(d){this.a=d},
dpC:function dpC(d){this.a=d},
dpp:function dpp(){},
dpq:function dpq(d,e){this.a=d
this.b=e},
dp5:function dp5(d){this.a=d},
dp6:function dp6(d,e){this.a=d
this.b=e},
doL:function doL(){},
doc:function doc(d){this.a=d},
dod:function dod(d){this.a=d},
doe:function doe(d){this.a=d},
dof:function dof(d){this.a=d},
doh:function doh(d){this.a=d},
dog:function dog(d,e){this.a=d
this.b=e},
doi:function doi(d,e){this.a=d
this.b=e},
dp8:function dp8(){},
dp7:function dp7(d,e){this.a=d
this.b=e},
dok:function dok(d,e){this.a=d
this.b=e},
doj:function doj(d,e){this.a=d
this.b=e},
doG:function doG(d){this.a=d},
doF:function doF(d){this.a=d},
doE:function doE(d,e){this.a=d
this.b=e},
dnN:function dnN(d,e){this.a=d
this.b=e},
dnO:function dnO(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dnM:function dnM(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dnL:function dnL(d,e,f,g,h,i,j,k,l,m){var _=this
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
dnH:function dnH(d){this.a=d},
dnI:function dnI(d,e){this.a=d
this.b=e},
dnG:function dnG(d,e){this.a=d
this.b=e},
dnK:function dnK(){},
dnJ:function dnJ(d,e){this.a=d
this.b=e},
doR:function doR(d){this.a=d},
doT:function doT(d,e){this.a=d
this.b=e},
doS:function doS(d,e){this.a=d
this.b=e},
doO:function doO(d,e){this.a=d
this.b=e},
dpa:function dpa(d,e){this.a=d
this.b=e},
dp9:function dp9(d,e){this.a=d
this.b=e},
doJ:function doJ(d,e,f){this.a=d
this.b=e
this.c=f},
doI:function doI(d,e,f){this.a=d
this.b=e
this.c=f},
doK:function doK(d){this.a=d},
doH:function doH(d){this.a=d},
doz:function doz(d,e,f){this.a=d
this.b=e
this.c=f},
doy:function doy(d,e){this.a=d
this.b=e},
dpu:function dpu(d){this.a=d},
dpv:function dpv(d){this.a=d},
dpw:function dpw(d){this.a=d},
dpx:function dpx(d){this.a=d},
dpy:function dpy(d){this.a=d},
dnD:function dnD(d,e){this.a=d
this.b=e},
dnE:function dnE(d,e,f){this.a=d
this.b=e
this.c=f},
dnC:function dnC(d){this.a=d},
dnF:function dnF(d){this.a=d},
doY:function doY(d,e){this.a=d
this.b=e},
dox:function dox(d,e,f){this.a=d
this.b=e
this.c=f},
dnP:function dnP(d){this.a=d},
dpk:function dpk(){},
dpl:function dpl(){},
dpt:function dpt(d,e,f){this.a=d
this.b=e
this.c=f},
dps:function dps(d){this.a=d},
dpr:function dpr(d,e){this.a=d
this.b=e},
dp_:function dp_(){},
dp0:function dp0(d,e){this.a=d
this.b=e},
doX:function doX(d,e){this.a=d
this.b=e},
doW:function doW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
doZ:function doZ(){},
doU:function doU(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
doV:function doV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
do6:function do6(d){this.a=d},
do8:function do8(d,e){this.a=d
this.b=e},
do7:function do7(d,e){this.a=d
this.b=e},
dpc:function dpc(d){this.a=d},
dpd:function dpd(d,e){this.a=d
this.b=e},
dpe:function dpe(d,e){this.a=d
this.b=e},
dpf:function dpf(d,e){this.a=d
this.b=e},
dpg:function dpg(d,e){this.a=d
this.b=e},
dph:function dph(){},
dpi:function dpi(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dpj:function dpj(d){this.a=d},
dpb:function dpb(d){this.a=d},
doP:function doP(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
doQ:function doQ(d,e,f,g,h,i){var _=this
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
arH:function arH(d,e){var _=this
_.d=d
_.e=$
_.f=e
_.r=-2
_.y=_.x=_.w=!1
_.z=0
_.Q=null
_.as=$
_.c=_.a=null},
dMK:function dMK(d,e){this.a=d
this.b=e},
dMI:function dMI(d,e){this.a=d
this.b=e},
dN2:function dN2(d){this.a=d},
dN6:function dN6(d){this.a=d},
dN7:function dN7(d,e){this.a=d
this.b=e},
dN8:function dN8(d){this.a=d},
dN9:function dN9(d){this.a=d},
dMJ:function dMJ(d){this.a=d},
dMW:function dMW(d,e){this.a=d
this.b=e},
dMY:function dMY(d){this.a=d},
dMX:function dMX(){},
dN5:function dN5(){},
dN4:function dN4(d){this.a=d},
dN1:function dN1(d){this.a=d},
dMZ:function dMZ(d){this.a=d},
dN_:function dN_(d){this.a=d},
dN0:function dN0(d){this.a=d},
dNa:function dNa(d,e){this.a=d
this.b=e},
dNb:function dNb(d){this.a=d},
dNc:function dNc(d,e,f){this.a=d
this.b=e
this.c=f},
dNd:function dNd(d){this.a=d},
dNe:function dNe(d,e){this.a=d
this.b=e},
dMV:function dMV(d,e,f){this.a=d
this.b=e
this.c=f},
dMQ:function dMQ(d,e){this.a=d
this.b=e},
dMR:function dMR(d){this.a=d},
dMN:function dMN(){},
dMO:function dMO(d,e,f){this.a=d
this.b=e
this.c=f},
dMM:function dMM(d,e,f){this.a=d
this.b=e
this.c=f},
dMP:function dMP(d,e,f){this.a=d
this.b=e
this.c=f},
dMU:function dMU(){},
dN3:function dN3(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dMT:function dMT(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dMS:function dMS(d){this.a=d},
dML:function dML(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
asb:function asb(){},
au3:function au3(){},
aua:function aua(){},
aHu:function aHu(d,e,f,g){var _=this
_.dL$=d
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
aZ0:function aZ0(){},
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
b_O:function b_O(d,e,f){var _=this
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
Vn(d,e,f){return C.f3I(d,e,f)},
f3I(a5,a6,a7){var w=0,v=A.m(x.D),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Vn=A.i(function(a8,a9){if(a8===1){s.push(a9)
w=t}for(;;)switch(w){case 0:a2=Bc.dYs()
if(a2==null){u=I.bc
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
case 9:if(!(!g||J.am(r)<a7)){w=10
break}e=a2.a1("mapas_conteudo").iZ(0)
d=J.am(r)
w=11
return A.b(e.cO(d,h&&J.am(r)+999>=a7?f:J.am(r)+999).aB(0,B.et),$async$Vn)
case 11:q=a9
p=J.dA(q,i)
if(J.am(p)===0){w=10
break}J.e0(r,p)
if(J.am(p)<1000){w=10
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
u=I.bc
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
e=a2.a1("mapas_conteudo").iZ(0).a8(m,l)
w=19
return A.b(e.c4(f?a7:1000).aB(0,B.bd),$async$Vn)
case 19:k=a9
j=J.dA(k,g)
if(!J.bB(j)){e=j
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
case 18:case 13:i.length===h||(0,A.K)(i),++a1
w=12
break
case 14:u=I.bc
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Vn,v)}},D,E,K,A0,Bc,A1,M,Ag,A2,P,H,Bd,F,A3,Q,Be,Ah,Bf,Bg,Bh,Bi,Bj,Bk,W,Bl,Ai,Bm,Bn,Aj,Bo,Bp,Ak,Bq,Br,Al,Bs,Bt,Am,Bu,Bv,Bw,Bx,By,Bz,BA,BB,An,I,BC,BD,Ao,BE,BF,BG
J=c[1]
A=c[0]
B=c[2]
Ap=c[939]
Aq=c[798]
Ar=c[799]
As=c[479]
At=c[271]
Au=c[944]
R=c[930]
A4=c[710]
Av=c[711]
A5=c[810]
Aw=c[579]
Ax=c[365]
Ay=c[597]
Az=c[927]
AA=c[893]
AB=c[562]
AC=c[923]
AD=c[542]
AE=c[545]
AF=c[594]
AG=c[431]
L=c[886]
AH=c[940]
S=c[321]
AI=c[749]
AJ=c[695]
A6=c[889]
AK=c[516]
AL=c[932]
AM=c[555]
A7=c[317]
AN=c[936]
A8=c[293]
AO=c[255]
A9=c[599]
AP=c[399]
AQ=c[603]
AR=c[876]
AS=c[687]
AT=c[364]
AU=c[706]
Aa=c[737]
X=c[455]
Y=c[354]
AV=c[947]
Ab=c[880]
T=c[500]
AW=c[447]
AX=c[825]
AY=c[938]
AZ=c[416]
Ac=c[417]
B_=c[588]
U=c[860]
B0=c[945]
Z=c[884]
B1=c[563]
B2=c[919]
V=c[587]
N=c[857]
B3=c[499]
B4=c[686]
Ad=c[508]
B5=c[708]
G=c[289]
B6=c[840]
B7=c[848]
Ae=c[806]
O=c[525]
B8=c[929]
B9=c[748]
A_=c[358]
Af=c[507]
Ba=c[627]
Bb=c[924]
C=a.updateHolder(c[7],C)
D=c[915]
E=c[155]
K=c[925]
A0=c[290]
Bc=c[285]
A1=c[801]
M=c[182]
Ag=c[922]
A2=c[411]
P=c[227]
H=c[918]
Bd=c[946]
F=c[541]
A3=c[574]
Q=c[608]
Be=c[224]
Ah=c[943]
Bf=c[600]
Bg=c[476]
Bh=c[477]
Bi=c[916]
Bj=c[917]
Bk=c[933]
W=c[928]
Bl=c[330]
Ai=c[496]
Bm=c[920]
Bn=c[352]
Aj=c[333]
Bo=c[921]
Bp=c[360]
Ak=c[815]
Bq=c[369]
Br=c[935]
Al=c[403]
Bs=c[642]
Bt=c[398]
Am=c[941]
Bu=c[512]
Bv=c[651]
Bw=c[942]
Bx=c[586]
By=c[583]
Bz=c[934]
BA=c[302]
BB=c[243]
An=c[273]
I=c[322]
BC=c[286]
BD=c[274]
Ao=c[926]
BE=c[937]
BF=c[419]
BG=c[931]
C.Ij.prototype={
gaq(){return this.b}}
C.aEu.prototype={
wN(d){return this.c7j(d)},
c7j(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$wN=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=d.d
if(k==null||k.length===0)throw A.y(A.aX("Narra\xe7\xe3o gerada ausente para "+d.b+"."))
q=++r.b
t=4
m=r.a
w=7
return A.b(m.aS(0),$async$wN)
case 7:if(!J.E(q,r.b)){w=1
break}w=8
return A.b(A.ay0(k),$async$wN)
case 8:p=f
if(!J.E(q,r.b)){w=1
break}w=p!=null?9:11
break
case 9:w=12
return A.b(m.b2N(p),$async$wN)
case 12:w=10
break
case 11:w=13
return A.b(m.Nk(k),$async$wN)
case 13:A.E1(k,!1)
case 10:w=14
return A.b(m.hE(1),$async$wN)
case 14:if(!J.E(q,r.b)){w=1
break}w=15
return A.b(m.el(0),$async$wN)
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
return A.l($async$wN,v)},
i4(){var w=0,v=A.m(x.H),u=this
var $async$i4=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.aS(0),$async$i4)
case 2:return A.k(null,v)}})
return A.l($async$i4,v)},
m7(){var w=0,v=A.m(x.H),u=this
var $async$m7=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:++u.b
w=2
return A.b(u.a.m(),$async$m7)
case 2:return A.k(null,v)}})
return A.l($async$m7,v)}}
C.axt.prototype={
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.w
if(o===0)w=0
else if(q.c){o=(q.r+1)/o
w=o}else{o=q.f?1:0
w=o}v=q.c||q.e
o=A.q(999)
if(v){u=A.be(B.f,D.KG,B.CV,p,D.bBj,p,p,q.y,B.W,p,A.ik(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.o1,p),"Bloco anterior",B.dN)
t=q.d
s=t?"Pausar narra\xe7\xe3o":"Continuar narra\xe7\xe3o"
r=A.ik(p,D.d4,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.o1,p)
u=new A.cN(B.aU,B.v,B.h,A.G(A.a([u,A.be(B.f,D.aJ6,p,p,A.an(t?Bg.Pd:Bh.ms,p,p,p,p,22),p,D.aA8,q.x,B.W,p,r,s,B.dN),A.be(B.f,D.KG,B.CV,p,D.bA2,p,p,q.z,B.W,p,A.ik(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.o1,p),"Pr\xf3ximo bloco",B.dN),A.be(B.f,D.KG,B.CV,p,D.bxz,p,p,q.Q,B.W,p,A.ik(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.o1,p),"Parar narra\xe7\xe3o",B.dN)],x.p),B.i,p,B.ap,B.F,0,p),p)}else{u=A.c1(D.d4,p,p,p,p,B.f,p,Bi.oc,B.a0W,p,new A.bj(A.q(12),B.A),p,p,p)
u=new A.cN(B.aU,B.v,B.h,S.de(Bj.a59,D.aA8,A.d(q.f?"Ouvir de novo":"Ouvir mapa",p,1,p,p,p,B.bj,p,p,p),q.x,u),p)}return A.b4(!1,B.H,!0,o,new A.aa(p,52,new A.aL(B.Q,p,B.X,B.u,A.a([A.cO(0,A.aQ(u,p,p,p),p,0,0,0),A.bb(0,A.fL(D.aVk,D.aIe,p,p,3,B.k.K(w,0,1),D.aCI),p,p,0,0,p,p)],x.p),p),p),B.h,B.ZL,0,D.fjR,p,p,p,p,B.T)}}
C.aio.prototype={
J(){return new C.aNq(null,null)}}
C.aNq.prototype={
a2(){var w,v,u=this,t=null
u.a7()
w=A.bJ(t,D.b4J,t,1,t,u)
u.d!==$&&A.bR()
u.d=w
v=B.k.K(u.a.e*0.16,0,0.55)
w=A.ds(new A.cx(v,v+0.42,B.dC),w,t)
u.e!==$&&A.bR()
u.e=w},
ah(){var w,v,u=this
u.b4()
if(u.f)return
u.f=!0
w=u.c
w.toString
w=A.ad(w,B.ak,x.w).w
v=u.d
if(w.ax){v===$&&A.e()
v.sB(0,1)}else{v===$&&A.e()
v.ca(0)}},
m(){var w=this.d
w===$&&A.e()
w.m()
this.b8V()},
A(d){var w=this.a.c,v=this.e
v===$&&A.e()
return A.cU(v,new C.c57(this,w),null,null)}}
C.aqQ.prototype={
J(){return new C.b1W(null,null)}}
C.b1W.prototype={
a2(){var w,v=this
v.a7()
w=A.bJ(null,D.b4G,null,1,null,v)
v.d!==$&&A.bR()
v.d=w},
ah(){var w,v,u=this
u.b4()
if(u.e)return
u.e=!0
w=u.c
w.toString
w=A.ad(w,B.ak,x.w).w
v=u.d
if(w.ax){v===$&&A.e()
v.sB(0,0.35)}else{v===$&&A.e()
v.hC(0)}},
m(){var w=this.d
w===$&&A.e()
w.m()
this.bbd()},
A(d){var w=null,v=this.d
v===$&&A.e()
return new A.dS(!0,new A.eM(!0,new A.dc(A.cU(v,new C.dJn(this),w,w),w),w),w)}}
C.a1c.prototype={
J(){return new C.b2x(null,null)}}
C.b2x.prototype={
a2(){var w,v=this
v.a7()
w=A.bJ(null,D.b5a,null,1,null,v)
v.d!==$&&A.bR()
v.d=w},
ah(){var w,v=this
v.b4()
w=v.c
w.toString
if(A.ad(w,B.ak,x.w).w.ax){w=v.d
w===$&&A.e()
w.aS(0)
w.sB(0,1)
v.e=!1
return}if(v.e)return
v.e=!0
w=v.d
w===$&&A.e()
w.ka(0,0)},
m(){var w=this.d
w===$&&A.e()
w.m()
this.bbp()},
A(d){var w=null,v=A.ad(d,B.ak,x.w).w,u=this.d
u===$&&A.e()
return new A.eM(!0,new A.dc(new A.aa(32,32,A.cU(u,new C.dL0(this,v.ax),w,w),w),w),w)}}
C.aVh.prototype={
aj(d,e){var w,v,u,t,s,r,q=this,p=new A.x(e.a/2,e.b/2)
if(q.e){$.as()
w=A.aE()
w.r=q.d.j(0.32).gB(0)
w.b=B.aC
w.c=2
d.aX(p,11,w)
return}w=q.c
if(w<=0)return
for(v=q.b,u=q.d,t=0;t<2;++t){s=B.k.a3(v+D.cyU[t],1)
$.as()
r=new A.cI(B.aH,B.ay,B.aP,B.aS,B.aK)
r.r=u.j((1-s)*0.55*w).gB(0)
r.b=B.aC
r.c=1.7
d.aX(p,5+10*s,r)}},
bm(d){var w=this
return d.b!==w.b||d.c!==w.c||!d.d.u(0,w.d)||d.e!==w.e}}
C.iM.prototype={}
C.pO.prototype={}
C.jc.prototype={
gaq(){return this.f}}
C.aQW.prototype={
aj(d,e){var w,v,u
$.as()
w=A.aE()
w.r=D.de.gB(0)
w.c=2
w.d=B.b8
for(v=e.b,u=0;u<v;){d.bR(new A.x(1,u),new A.x(1,u+3),w)
u+=8}},
bm(d){return!1}}
C.b_n.prototype={
aj(d,e){var w,v,u,t,s,r,q
$.as()
w=A.aE()
w.r=D.de.gB(0)
w.c=2
w.d=B.b8
w.b=B.aC
for(v=e.a,u=v-5,t=e.b,s=t/2,r=0;r<u;){d.bR(new A.x(r,s),new A.x(r+3,s),w)
r+=7}q=new A.bs($.as().r,B.a7,null,null,A.a([],x.gr))
u=v-6
q.I(new A.ci(u,1))
q.I(new A.b2(v,s))
q.I(new A.b2(u,t-1))
d.b7(q,w)},
bm(d){return!1}}
C.aPV.prototype={
A(d){return A.d9(new C.ccy(this))}}
C.b32.prototype={
aj(d,e){var w,v,u,t,s,r,q,p,o,n,m
$.as()
w=A.aE()
w.r=D.de.gB(0)
w.b=B.aC
w.c=2
w.d=B.b8
v=new C.dLJ(d,w)
u=e.a
t=u/2
s=e.b
r=s*0.52
v.$2(new A.x(t,0),new A.x(t,r))
q=x.n
p=this.c===1?A.a([t],q):A.a([u*0.25,u*0.75],q)
if(p.length>1)v.$2(new A.x(B.c.gN(p),r),new A.x(B.c.gam(p),r))
for(u=p.length,q=s-4,o=0;o<p.length;p.length===u||(0,A.K)(p),++o){n=p[o]
v.$2(new A.x(n,r),new A.x(n,s))
m=new A.cI(B.aH,B.ay,B.aP,B.aS,B.aK)
m.r=H.jl.gB(0)
d.aX(new A.x(n,q),6,m)
m=new A.cI(B.aH,B.ay,B.aP,B.aS,B.aK)
m.r=D.de.gB(0)
m.c=1.4
m.b=B.aC
d.aX(new A.x(n,q),6,m)}},
bm(d){return!d.b.u(0,this.b)||d.c!==this.c}}
C.akx.prototype={
J(){return new C.aky(A.a([],x.f7),new A.ch(null,x.C))}}
C.aky.prototype={
aeK(){$.aO.p1$.push(new C.cio(this))},
aI1(d){this.l(new C.cip(this,d))
this.aeK()},
bZv(){this.l(new C.ciq(this))
this.aeK()},
bOL(){this.l(B.c.gzS(this.d))
this.aeK()},
ak9(d,e,f){var w=null,v=A.q(14),u=A.ai(D.d4,1.2)
return A.v(w,A.w(A.a([A.d(d.toUpperCase(),w,w,w,w,w,D.axm,w,w,w),B.dL,A.d(e,w,w,w,w,w,D.e6l,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.t(B.f,w,u,v,w,w,B.l),w,w,w,w,B.ac,w,w,w)},
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="pergunta",l=o.a,k=l.d.length,j=o.d,i=j.length,h=x.p
l=A.a([o.ak9("Entrada",l.c,l.f)],h)
w=0
for(;;){if(!(w<i&&w<k))break
v=w+1
u=j[w]?"Sim":"N\xe3o"
t=J.r(o.a.d[w],m)
t=t==null?n:B.b.p(J.a_(t))
if(t==null)t=""
s=j[w]
r=o.a
if(s){s=J.r(r.d[w],"seSim")
s=s==null?n:B.b.p(J.a_(s))
if(s==null)s=""}else{s=J.r(r.d[w],"seNao")
s=s==null?n:B.b.p(J.a_(s))
if(s==null)s=""}r=J.r(o.a.d[w],"base")
r=r==null?n:B.b.p(J.a_(r))
if((r==null?"":r).length===0)r=""
else{r=J.r(o.a.d[w],"base")
r=r==null?n:B.b.p(J.a_(r))
r="\nBase: "+(r==null?"":r)}B.c.v(l,A.a([D.Sg,o.ak9("Decis\xe3o "+v+" - "+u,t+"\n"+s+r,o.a.f)],h))
w=v}j=i<k
u=o.e
if(j){t=A.ad(d,B.ak,x.w).w.ax?B.a_:B.eJ
s=A.q(14)
r=A.ai(D.de,1.6)
q=A.d("DECIS\xc3O "+(i+1)+" DE "+k,n,n,n,n,n,D.axm,n,n,n)
p=k===0?0:i/k
B.c.v(l,A.a([D.Sg,new A.hR(new A.fe(A.v(n,A.w(A.a([q,B.Z,A.fL(D.aU0,A.q(999),n,n,7,p,D.aCH),B.a8,A.d(C.e4(J.r(o.a.d[i],m)),n,n,n,n,n,D.e5o,n,n,n),B.J,A.G(A.a([A.a1(S.de(B2.nU,n,D.enp,new C.cir(o),A.c1(D.d4,n,n,n,n,n,n,D.TC,n,n,n,n,n,n)),1),B.U,A.a1(S.de(B.hC,n,D.evp,new C.cis(o),A.c1(B.f,n,n,n,n,D.de,n,D.TC,n,n,n,D.aIE,n,n)),1)],h),B.i,n,B.d,B.e,0,n)],h),B.as,n,B.d,B.e,0,B.j),B.h,n,n,new A.t(B.f,n,r,s,n,n,B.l),n,n,new A.z(i,x.ac),n,B.ee,n,n,n),t,n,B.ax,B.ad,new C.cit(),A.hW(),n),u)],h))}else B.c.v(l,A.a([D.Sg,new A.hR(o.ak9("Resultado",o.a.e,D.d4),u),B.J,A.fw(D.bzu,n,D.er1,o.gbOK(),A.h5(n,n,n,n,n,n,n,n,n,D.d4,n,n,B.jv,n,n,D.aIC,n,n,n,n))],h))
if(i>0&&j)B.c.v(l,A.a([B.a8,A.n8(D.bzQ,n,D.epz,o.gbZu(),A.hE(n,n,n,n,n,n,n,n,n,n,n,D.d4,n,n,n,n,n,n,n,n,n,n,n,n,n,n))],h))
return A.w(l,B.as,n,B.d,B.e,0,B.j)}}
C.am_.prototype={
a66(d){var w=d==null?null:B.b.p(J.a_(d))
return w==null?"":w},
bEE(d){var w,v=J.r(d,"itens")
if(!x.j.b(v))return B.t
w=J.bI(v,this.gbXk(),x.N).bI(0,new C.cuP())
w=A.I(w,w.$ti.i("M.E"))
return w},
bQy(d,e){var w=null,v=new C.cuS(),u=A.q(999),t=A.ai(D.d4.j(0.35),1)
return new A.bL(B.a2,w,w,new A.cN(B.aU,B.a2,B.h,A.v(w,A.G(A.a([v.$2(Q.im,"Mapa"),B.U,v.$2(B.fX,""+d+" ramos"),B.U,v.$2(Ak.yP,""+e+" elementos")],x.p),B.i,w,B.d,B.F,0,w),B.h,w,w,new A.t(D.aWh,w,t,u,w,w,B.l),w,w,D.fga,w,Af.nE,w,w,w),w),w)},
bCW(d,e){var w,v=J.Q(d)
if(!J.E(v.h(d,"aprofundamento"),!0))return H.ad5[B.m.a3(e,6)]
w=this.a66(v.h(d,"titulo")).toLowerCase()
if(B.b.k(w,"destaques"))return Ak.yP
if(B.b.k(w,"rota"))return Bq.lu
if(B.b.k(w,"palavras"))return B.a4g
if(B.b.k(w,"revis\xe3o")||B.b.k(w,"revisao"))return B.co
return B.fX},
bGT(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.f[a2],i=J.Q(j),h=l.a66(i.h(j,"titulo")),g=C.Vy(j),f=C.e3M(j),e=l.bEE(j),d=l.a66(i.h(j,"nota")),a0=J.E(i.h(j,"aprofundamento"),!0)
i=g.length
w=i===0
v=h+". "
v=w?v+f:v+g+". "+f
u=A.q(12)
t=A.q(8)
t=A.v(k,A.d(h,k,k,k,k,k,B_.IY,k,k,k),B.h,k,k,new A.t(D.de,k,k,t,k,k,B.l),k,k,k,k,AX.yh,k,k,k)
s=l.bCW(j,a2)
r=x.p
s=A.a([A.G(A.a([new A.bS(1,B.aq,t,k),B.ae,new A.B(Bt.me,A.an(s,a0?D.d4:D.de,k,k,k,22),k)],r),B.n,k,B.d,B.e,0,k)],r)
if(!w)B.c.v(s,A.a([O.f9,A.d(g,new A.z("palavra-chave-ramo-"+a2,x.O),k,k,k,k,A.ae(k,k,D.d4,k,k,k,k,k,k,k,k,i>24?20:24,k,k,B.q,k,1.12,!0,k,k,k,k,k,k,k,k),k,k,k)],r))
s.push(B.ai)
s.push(A.d(f,k,k,k,k,k,D.e8L,k,k,k))
s.push(B.Z)
if(l.Q===a2){i=A.a([],r)
for(w=e.length,t=x.R,q=0;q<e.length;e.length===w||(0,A.K)(e),++q){p=e[q]
o=B.b.cc(p,":")
if(o>2&&o<=34){n=B.b.Z(p,0,o)
m=B.b.p(B.b.aw(p,o+1))
n=A.a([new A.bq(n+": ",k,k,B.a4,k,k,k,k,k,k,D.e7B),new A.bq(m,k,k,B.a4,k,k,k,k,k,k,D.awQ)],t)
n=A.eQ(new A.bq(k,n,k,B.a4,k,k,k,k,k,k,k),k,k,k,k,k)}else n=A.d(p,k,k,k,k,k,D.awQ,k,k,k)
i.push(new A.B(Bm.MY,A.G(A.a([D.dkL,B.N,new A.aN(1,B.O,n,k)],r),B.n,k,B.d,B.e,0,k),k))}if(d.length!==0){w=A.q(8)
t=A.ai(D.d4,1.2)
i.push(A.v(k,new A.aL(B.Q,k,B.X,B.h,A.a([A.d(d,k,k,k,k,k,D.ed6,k,k,k),A.bb(k,A.v(k,D.dOS,B.h,k,k,new A.t(H.jl,k,k,A.q(4),k,k,B.l),k,k,k,k,AM.f6,k,k,k),k,k,0,k,-22,k)],r),k),B.h,k,k,new A.t(B.f,k,t,w,k,k,B.l),k,k,k,Aj.iS,Bo.DI,k,k,k))}B.c.v(s,i)}else{i=e.length
w=i===1?"item":"itens"
s.push(A.G(A.a([new C.a1c(a2,D.d4,k),B.bC,A.a1(A.d("Toque para o detalhe \xb7 "+i+" "+w,k,k,k,k,k,D.ayh,k,k,k),1),D.a4q],r),B.i,k,B.d,B.e,0,k))}return A.b5(k,!0,k,A.b4(!1,B.H,!0,k,A.aG(!1,u,!0,new A.b8(Al.oD,new A.B(Bs.kJ,A.w(s,B.n,k,B.d,B.e,0,B.j),k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new C.cuQ(l,a1,j),k,k,k,k,k,k,k),B.h,B.K,0,k,k,k,k,k,B.T),!1,k,k,k,k,!0,k,!1,k,k,k,k,"Toque para abrir o detalhe completo",k,k,k,k,k,k,k,v,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.cuR(l,a1,j),k,k,k,k,k,k,k,k,k,k,k,k,B.S,k)},
bt7(d,e,f){if(A.ad(d,B.ak,x.w).w.ax)return f
return A.fq(new C.cuO(),f,B.ax,A.cM(0,0,380+B.m.a3(e,6)*70,0,0),null,null,new A.aM(0,1,x.Y),x.i)},
A(d){return A.d9(new C.cuT(this,A.a(this.e.split("\n"),x.s),d))},
gaq(){return this.c}}
C.EF.prototype={
gaq(){return this.a}}
C.aaf.prototype={}
C.Bo.prototype={
q(d){return this.a},
$ibF:1}
C.LD.prototype={
J(){var w=$.aA()
return new C.aqe(Ag.FV,D.ade,D.d6H,B.t,B.t,B.t,D.adf,A2.zK,D.FW,D.ze,D.zf,new A.cq(B.b_,w),new A.cq(B.b_,w))}}
C.aqe.prototype={
ga3n(){var w=this.cy
return w==null?this.cy=AC.Ru:w},
a2(){var w=this
w.a7()
w.a.toString
w.k4=null
w.RD()},
m(){var w=this.p1,v=$.aA()
w.a4$=v
w.X$=0
w=this.p2
w.a4$=v
w.X$=0
this.a_()},
gCU(){var w,v,u,t,s,r,q,p="Mat\xe9ria jur\xeddica brasileira: ",o=". Panorama geral dos institutos centrais da disciplina.",n="materias"
if(J.bB(this.d)){w=A.a([],x.A)
for(v=0;v<16;++v){u=D.cnD[v]
t=u.a
s=E.dF(t)
w.push(new C.iM("materia:"+A.a4(s," ","-"),t,n,u.b,p+t+o,"","","",C.ecT(t)))}return w}w=A.a([],x.A)
for(t=J.af(this.d);t.t();){s=t.gC(t)
r=s.a
q=E.dF(r)
w.push(new C.iM("materia:"+A.a4(q," ","-"),r,n,E.vT(s.b)+" t\xf3picos \xb7 "+s.c.length+" temas",p+r+o,"","","",r))}return w},
gaO6(){var w,v,u,t,s=A.a([],x.A)
for(w=0;w<8;++w){v=D.cqK[w]
u=v.b
t=v.c
s.push(new C.iM("juris:"+v.a,u,"sumulas",t,"Jurisprud\xeancia brasileira: "+u+". "+t+". Use apenas entendimentos efetivamente consolidados.","","","",""))}return s},
a2U(d){var w
if(d==="materias")return this.gCU()
if(d==="sumulas")return this.gaO6()
w=J.bN(this.e,new C.doM(d))
w=A.I(w,w.$ti.i("M.E"))
return w},
gaOT(){var w=A.I(this.gCU(),x.L)
B.c.v(w,this.e)
B.c.v(w,this.gaO6())
return w},
RD(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$RD=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.P3()
r.P2()
r.a07()
t=4
r.a.toString
p=M.dXw().bT(new C.dot())
r.a.toString
w=7
return A.b(A.e_(A.a([p,C.b6Z().bT(new C.dou())],x.G),!1,x.k),$async$RD)
case 7:q=e
if(r.c==null){w=1
break}r.l(new C.dov(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
if(r.c==null){w=1
break}r.l(new C.dow(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$RD,v)},
a07(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$a07=A.i(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:t=4
a0=C.eve().bT(new C.dom())
r.a.toString
w=7
return A.b(A.e_(A.a([a0,C.dY0().bT(new C.don())],x.cY),!1,x.v),$async$a07)
case 7:q=a8
if(r.c==null){w=1
break}a0=x.m
a1=A.I(J.r(q,0),a0)
p=a1
J.e0(p,J.r(q,1))
o=p
p=x.B
n=A.a([],p)
for(a1=o,a2=a1.length,a3=0;a3<a1.length;a1.length===a2||(0,A.K)(a1),++a3){m=a1[a3]
a4=m.r
if(a4.gbA(a4))J.b6(n,m)}l=n
k=A.J(x.N,a0)
for(n=C.avb(l),a0=n.length,a3=0;a3<n.length;n.length===a0||(0,A.K)(n),++a3){j=n[a3]
J.bn(k,j.d+"|"+j.b,j)}i=k
h=A.a([],p)
for(p=o,n=p.length,a3=0;a3<p.length;p.length===n||(0,A.K)(p),++a3){g=p[a3]
k=J.r(i,g.d+"|"+g.b)
if(k==null)k=g
J.b6(h,k)}f=h
r.l(new C.doo(r,f))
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
P2(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$P2=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.k4!=null){w=1
break}t=4
q=new BB.KV()
w=7
return A.b(q.rF(),$async$P2)
case 7:p=e
w=8
return A.b(q.Ul(p),$async$P2)
case 8:o=e
if(r.c!=null)r.l(new C.dop(r,o))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(r.c!=null)r.l(new C.doq(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$P2,v)},
Rp(d){return this.bFo(d)},
bFo(d){var w=0,v=A.m(x.h),u,t=2,s=[],r,q,p,o,n
var $async$Rp=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bi(),$async$Rp)
case 7:r=f
q=A.bh(J.r(r.a,d))
if(q==null||q.length===0){u=B.t
w=1
break}p=J.bI(x.j.a(B.R.bw(0,q,null)),C.edX(),x.N).bI(0,new C.doN())
p=A.I(p,p.$ti.i("M.E"))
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
return A.l($async$Rp,v)},
P3(){return this.bmG()},
bmG(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$P3=A.i(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:h={}
w=3
return A.b(A.e_(A.a([r.Rp("vj:favoritos"),r.Rp("vj:recentes"),An.HH("mapas_mentais"),C.dXC(),P.ry("resumo_mapas")],x.G),!1,x.k),$async$P3)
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
return A.b(A.bi(),$async$P3)
case 8:q=a4
p=A.bh(J.r(q.a,"vj:metadados"))
if(p!=null&&p.length!==0){o=B.R.bw(0,p,null)
if(x.f.b(o))h.a=J.mJ(o,new C.dor(),e,l)}t=2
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
break}r.l(new C.dos(h,r,i,j,a1,d,a0))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$P3,v)},
yO(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$yO=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bi(),$async$yO)
case 6:r=e
w=7
return A.b(r.aN("String","vj:favoritos",B.R.bo(s.w,null)),$async$yO)
case 7:o=s.x
w=8
return A.b(r.aN("String","vj:recentes",B.R.bo(A.bV(o,0,A.cv(60,"count",x.S),A.a3(o).c).bx(0),null)),$async$yO)
case 8:w=9
return A.b(r.aN("String","vj:metadados",B.R.bo(s.Q,null)),$async$yO)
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
return A.l($async$yO,v)},
aKT(d,e,f,g,h,i){var w=x.N,v=A.c8(this.Q,w,x.P)
v.n(0,d,A.a7(["label",g,"categoria",f.c,"item_key",f.a,"item_label",f.b,"area",f.x,"slug",f.r,"lei_id",f.f,"tema",i,"subtema",h,"artigo",e],w,x.z))
this.Q=v},
CT(d,e,f,g,h,i){return this.bgA(d,e,f,g,h,i)},
bGO(d,e,f,g,h){return this.CT(d,e,f,g,h,"")},
bGP(d,e,f,g,h){return this.CT(d,"",e,f,g,h)},
bGN(d,e,f,g){return this.CT(d,"",e,f,"",g)},
ajN(d,e,f){return this.CT(d,"",e,f,"","")},
bgA(d,e,f,g,h,i){var w=0,v=A.m(x.H),u=this,t,s
var $async$CT=A.i(function(j,k){if(j===1)return A.j(k,v)
for(;;)switch(w){case 0:s=!B.c.k(u.w,d)
u.aKT(d,e,f,g,h,i)
u.l(new C.dob(u,s,d))
w=2
return A.b(u.yO(),$async$CT)
case 2:P.jw("resumo_mapas",d,!1,null,s,null)
BD.ND("mapas_mentais",d,s)
t=u.Q.h(0,d)
C.b7p(d,t==null?B.bJ:t,s)
return A.k(null,v)}})
return A.l($async$CT,v)},
a3o(d,e,f,g,h){return this.bGY(d,e,f,g,h)},
bGY(d,e,f,g,h){var w=0,v=A.m(x.H),u=this,t
var $async$a3o=A.i(function(i,j){if(i===1)return A.j(j,v)
for(;;)switch(w){case 0:u.aKT(d,"",e,f,g,h)
u.l(new C.dp2(u,d))
w=2
return A.b(u.yO(),$async$a3o)
case 2:P.jw("resumo_mapas",d,!0,null,null,null)
BC.Ak("mapas_mentais",d,0)
t=u.Q.h(0,d)
C.e3B(d,t==null?B.bJ:t)
An.VC(g,1,"mapas_mentais",e.b,1)
return A.k(null,v)}})
return A.l($async$a3o,v)},
y0(d,e){return this.beg(d,e)},
ZG(d){return this.y0(d,null)},
beg(a3,a4){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$y0=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:d=++r.k2
r.p2.cn(0,B.bO)
r.l(new C.dnQ(r,a3,a4))
t=4
h=a3.c
w=h==="materias"?7:9
break
case 7:g={}
h=a3.x
q=C.ecT(h.length===0?a3.b:h)
p=E.b6z(r.d,q)
w=p==null&&J.bB(r.d)?10:11
break
case 10:t=13
r.a.toString
w=16
return A.b(J.a5Z(M.dXw(),B.bd),$async$y0)
case 16:o=a6
if(r.c==null||!J.E(d,r.k2)){w=1
break}if(J.c_(o)){r.l(new C.dnR(r,o))
p=E.b6z(r.d,q)}t=4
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
if(e==null)e=D.FW
g.a=e
w=e.length===0&&C.Dg()!=null?17:18
break
case 17:t=20
w=23
return A.b(E.avf(q).aB(0,B.bd),$async$y0)
case 23:n=a6
m=A.a([],x._)
for(h=J.af(n);h.t();){l=h.gC(h)
J.b6(m,new M.px(l.a,l.c,D.ze))}g.a=m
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
break}r.l(new C.dnS(g,r))
w=a4!=null?24:25
break
case 24:w=26
return A.b(r.O0(a4),$async$y0)
case 26:case 25:w=8
break
case 9:w=h==="sumulas"||h==="jurisprudencia"?27:29
break
case 27:if(r.c!=null)r.l(new C.dnT(r))
w=28
break
case 29:r.a.toString
w=30
return A.b(C.dXl(a3).bT(new C.dnU()),$async$y0)
case 30:i=a6
m=!0
if(r.c!=null)if(J.E(d,r.k2)){m=r.dy
m=m==null?null:m.a
m=m!==a3.a}if(m){w=1
break}r.l(new C.dnV(r,i))
case 28:case 8:t=2
w=6
break
case 4:t=3
a2=s.pop()
if(r.c!=null&&J.E(d,r.k2))r.l(new C.dnW(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$y0,v)},
O0(d){return this.bf_(d)},
bf_(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$O0=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:l=r.dy
if(l==null){w=1
break}q=++r.k2
r.p2.cn(0,B.bO)
r.l(new C.dnX(r,d))
if(d.c.length!==0){w=1
break}t=4
o=d.a
w=7
return A.b(E.b74(C.ecT(l.x.length===0?l.b:l.x),o).aB(0,B.bd),$async$O0)
case 7:p=f
n=!0
if(r.c!=null)if(J.E(q,r.k2)){n=r.fr
o=(n==null?null:n.a)!==o}else o=n
else o=n
if(o){w=1
break}r.l(new C.dnY(r,p))
t=2
w=6
break
case 4:t=3
k=s.pop()
if(r.c!=null&&J.E(q,r.k2))r.l(new C.dnZ(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$O0,v)},
aI3(){var w,v=this;++v.k2
if(v.fr!=null){v.l(new C.dpz(v))
v.p2.cn(0,B.bO)
return}if(v.dy!=null){v.l(new C.dpA(v))
v.p2.cn(0,B.bO)
return}if(v.at!=="todos"){v.l(new C.dpB(v))
return}v.a.toString
w=v.c
w.toString
A.dt(w)},
tO(d,e,f,g,h){return this.bUa(d,e,f,g,h)},
bU9(d,e,f,g){return this.tO(d,e,f,g,"")},
aNy(d,e,f,g){return this.tO("",d,e,f,g)},
bUa(a4,a5,a6,a7,a8){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$tO=A.i(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a0=a8.length===0
a1=C.Vq(a5,a0?a7:a8+" "+a7,a6)
a2=a7.length===0
if(a2)i=a5.b
else{h=a5.b
if(a6==="tema"){g=a0?a7:a8+" \xb7 "+a7
g=h+" \xb7 "+g
i=g}else{h=h+" \xb7 Art. "+B.b.cF(a7,A.V("^art\\.?\\s*",!1,!1,!1,!1),"")
i=h}}p=i
h=A.ar(x.N)
for(g=J.af(D.pN.gcb(D.pN));g.t();){f=g.gC(g)
if(q.f.W(0,A.n(a1)+"|"+f))h.E(0,f)}if(h.a===0){g=q.k4===!1
if(g)q.a.toString}else g=!1
w=g?3:4
break
case 3:w=5
return A.b(q.RR(),$async$tO)
case 5:w=1
break
case 4:w=6
return A.b(q.btp(h),$async$tO)
case 6:o=b0
if(o==null||q.c==null){w=1
break}e=q.f.h(0,A.n(a1)+"|"+o)
w=e!=null?7:8
break
case 7:w=9
return A.b(q.vn(e,a1,a5,p,a7,a8),$async$tO)
case 9:w=1
break
case 8:h=q.k4===!1
if(h)q.a.toString
w=h?10:11
break
case 10:w=12
return A.b(q.RR(),$async$tO)
case 12:w=1
break
case 11:q.l(new C.dpm(q))
t=14
n=A.a([a5.e],x.s)
a2=!a2
if(a2&&a6==="tema"){a0=a0?"":', dentro de "'+a8+'"'
J.b6(n,'Foque no subt\xf3pico "'+a7+'"'+a0+".")}if(a2&&a6==="artigo")J.b6(n,"Foque no artigo "+a7+".")
if(a4.length!==0)J.b6(n,a4)
m=J.NM(n," ")
q.a.toString
w=17
return A.b(C.f8J().$5$categoria$contexto$itemKey$itemLabel$tipo(a5.c,m,a1,p,o),$async$tO)
case 17:l=b0
if(q.c==null){r=[1]
w=15
break}k=l.b==="mapa_mental"&&!q.f.W(0,l.d+"|mapa_mental")
q.l(new C.dpn(q,l,k))
w=18
return A.b(q.vn(l,a1,a5,p,a7,a8),$async$tO)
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
n.aR(A.cX(null,null,null,null,null,B.u,null,A.d(j instanceof C.Bo?j.a:"N\xe3o foi poss\xedvel gerar no momento.",null,null,null,null,null,null,null,null,null),null,B.kF,null,null,null,null,null,null,null,null,null,null))
r.push(16)
w=15
break
case 13:r=[2]
case 15:t=2
if(q.c!=null)q.l(new C.dpo(q))
w=r.pop()
break
case 16:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$tO,v)},
vn(d,e,f,g,h,i){return this.bfa(d,e,f,g,h,i)},
bfa(d,e,f,g,h,a0){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i
var $async$vn=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:j={}
j.a=d
m=d.r
w=m.gae(m)?3:4
break
case 3:q.l(new C.do_(q))
t=6
w=9
return A.b(C.b6X(d),$async$vn)
case 9:p=a2
if(q.c==null){r=[1]
w=7
break}if(J.c_(p)){q.l(new C.do0(q,p))
j.a=J.a5W(p,new C.do1(j),new C.do2(p))}r.push(8)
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
if(q.c!=null)q.l(new C.do3(q))
w=r.pop()
break
case 8:if(q.c==null){w=1
break}m=j.a.r
if(m.gae(m)){q.c.a0(x.q).f.aR(D.dWT)
w=1
break}case 4:w=10
return A.b(q.a3o(e,f,g,h,a0),$async$vn)
case 10:m=q.c
if(m==null){w=1
break}j=A.bm(new C.do4(j),null,x.H)
w=11
return A.b(A.ag(m,!1).al(j),$async$vn)
case 11:w=12
return A.b(P.ry("resumo_mapas"),$async$vn)
case 12:k=a2
if(q.c!=null)q.l(new C.do5(q,k))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$vn,v)},
btp(d){var w,v=null,u=D.pN.gc3(D.pN),t=u.hQ(u,new C.doB())
u=D.pN.gc3(D.pN)
w=u.eq(u,new C.doC()).bx(0)
u=this.c
u.toString
return A.dL(B.K,v,new C.doD(this,t,d,w),v,u,!0,!0,!0,v,v,v,!1,!1,x.N)},
aAk(d,e,f,g,h){var w,v,u,t=null,s=A.q(g?18:14),r=g?58:40,q=g?58:40,p=B.bU.j(g?0.3:0.14),o=g?A.ai(F.e3.j(0.7),1):t,n=e.b.a,m=n[3],l=n[2],k=A.v(t,A.an(m,l,t,t,t,g?32:23),B.h,t,t,new A.t(p,t,o,t,t,t,B.ag),t,q,t,t,t,t,t,r)
r=n[0]
r=A.d(r,t,1,t,t,!1,A.ae(t,t,B.f,t,t,t,t,t,t,t,t,g?19:14.5,t,t,B.q,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)
q=g?5:4
p=x.p
q=A.a([new A.cN(B.aU,B.a2,B.h,r,t),new A.aa(t,q,t,t)],p)
if(g)q.push(A.d(n[1],t,2,B.x,t,t,A.ae(t,t,B.f.j(0.82),t,t,t,t,t,t,t,t,13,t,t,t,t,1.25,!0,t,t,t,t,t,t,t,t),t,t,t))
else q.push(A.d(n[1],t,3,B.IM,t,!0,AI.Jh,t,t,t))
w=A.w(q,B.n,t,B.ap,B.e,0,B.j)
r=e.a
q=x.O
v=new C.aio(g,h,f,new A.z("mapas-acessar-"+r,q))
o=g?148:96
n=g?D.c3s:t
m=g?t:D.aWX
l=g?B.bU:B.d1
l=A.ai(l,g?1.6:1)
u=g?A.a([new A.bv(0,B.am,B.bU.j(0.28),B.iw,18)],x.V):t
p=g?A.dR(s,new A.aL(B.Q,t,B.X,B.u,A.a([D.dyu,new A.B(Bb.a1v,A.w(A.a([A.G(A.a([k,B.eA,A.a1(w,1)],p),B.i,t,B.d,B.e,0,t),B.z,new A.bL(B.aE,t,t,v,t)],p),B.i,t,B.d,B.e,0,B.j),t)],p),t),B.a1,t):new A.B(D.b6F,A.G(A.a([k,Ai.wi,A.a1(w,1),B.ae,v],p),B.i,t,B.d,B.e,0,t),t)
return A.b4(!1,B.H,!0,s,A.aG(!1,s,!0,A.v(t,p,B.h,t,new A.aF(0,1/0,o,1/0),new A.t(m,t,l,s,u,n,B.l),t,t,t,t,B.W,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.dol(d,e),t,t,t,t,t,t,t),B.h,B.K,0,new A.z("mapas-formato-"+r,q),t,t,t,t,B.T)},
RR(){var w=0,v=A.m(x.H),u=this,t
var $async$RR=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.dL(B.K,null,new C.dp4(),null,t,!0,!0,!1,null,null,null,!1,!1,x.H),$async$RR)
case 2:return A.k(null,v)}})
return A.l($async$RR,v)},
A(d){var w,v=this,u=null,t=v.dy==null,s=t&&v.fr==null&&v.at==="todos",r=A.a([t?v.bVq(d):v.bVr(d)],x.p)
if(v.k3){t=B.D.j(0.86)
w=A.q(22)
r.push(A.cO(0,new A.ft(t,!0,A.aQ(A.v(u,D.b05,B.h,u,u,new A.t(B.y,u,A.ai(B.d1,1),w,u,u,B.l),u,u,u,u,AK.ph,u,u,300),u,u,u),u),u,0,0,0))}return A.bEx(s,A.b4(!1,B.H,!0,u,new A.aL(B.Q,u,B.X,B.u,r,u),B.h,B.L,0,u,u,u,u,u,B.T),new C.dpC(v),x.K)},
bVq(d){var w,v,u=this,t=null,s=A.ad(d,B.Y,x.w).w.a.a>=1024,r=s?56:16,q=B.b.p(u.ax).length!==0,p=q?u.bQt():C.ew0(u.a2U(u.as),u.ax),o=new C.dpp(),n=u.axY(d,s),m=s?n:n-32,l=x.p
m=A.a([new G.dk(new A.aL(B.Q,t,B.X,B.h,A.a([new A.B(new A.P(0,m,0,0),u.bkO(s),t),u.bCz(d)],l),t),t),new A.iE(new A.P(r,14,r,0),new G.dk(o.$1(u.bit()),t),t)],l)
if(q){w=p.length
v=w===1?"":"s"
m.push(new A.iE(new A.P(r,16,r,48),new G.dk(o.$1(A.w(A.a([A.d(""+w+" resultado"+v+" em mat\xe9rias, temas, constitui\xe7\xf5es, c\xf3digos, estatutos, leis e s\xfamulas",t,t,t,t,t,V.fa,t,t,t),B.z,new C.dpq(u,p).$0()],l),B.as,t,B.d,B.e,0,B.j)),t),t))}else{w=s?r:0
B.c.v(m,A.a([new A.iE(new A.P(r,20,w,0),new G.dk(o.$1(u.bSn()),t),t),new A.iE(new A.P(r,24,r,0),new G.dk(o.$1(u.bu6()),t),t),new A.iE(new A.P(r,24,r,48),new G.dk(o.$1(u.bSp()),t),t)],l))}return G.oh(t,t,t,t,m)},
bQt(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1="materias",a2=E.dF(a0.ax),a3=A.a([],x.A),a4=A.ar(x.N)
for(w=a0.gaOT(),v=w.length,u=0;u<w.length;w.length===v||(0,A.K)(w),++u){t=w[u]
s=E.dF(t.b+" "+t.d)
if(A.dg(s,a2,0)&&a4.E(0,t.a))a3.push(t)}for(w=J.af(a0.d);w.t();){v=w.gC(w)
for(s=v.c,r=s.length,q=v.a,p="T\xf3pico \xb7 "+q+" \xb7 ",o="Mat\xe9ria jur\xeddica brasileira: "+q+'. Foque no subt\xf3pico "',n="Tema \xb7 "+q+" \xb7 ",u=0;u<s.length;s.length===r||(0,A.K)(s),++u){m=s[u]
l=m.a
k=E.dF(l)
if(A.dg(k,a2,0)){t=B.c.eW(a0.gCU(),new C.dp5(v),new C.dp6(v,m))
j=t.a+"|"+l
if(a4.E(0,j))a3.push(new C.iM(j,l,a1,n+m.b+" subtemas",t.e,"","","",q))}for(k=m.c,i=k.length,h=p+l,g=0;g<k.length;k.length===i||(0,A.K)(k),++g){f=k[g]
e=f.b
d=E.dF(e)
if(!A.dg(d,a2,0))continue
j="subtema:"+f.a
if(a4.E(0,j))a3.push(new C.iM(j,e,a1,h,o+e+'", dentro de "'+l+'".',"","","",q))
if(a3.length>=100)return a3}}}return A.bV(a3,0,A.cv(100,"count",x.S),x.L).bx(0)},
bCz(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="PlayfairDisplay",d=x.w,a0=A.ad(a2,B.Y,d).w.a.a>=1024,a1=a0?0:A.ad(a2,B.bz,d).w.r.b
d=this.axY(a2,a0)
w=A.cO(0,new A.qB(A.e1("assets/images/praticar/mapas-mentais-hero.webp",D.WJ,f,1080,f,f,new C.doL(),!1,B.b5,B.b3,!0,f,f,f,f,f),D.WJ,!0,f),f,0,0,0)
v=a0?56:16
u=a0?16:14+a1
t=a0?56:16
s=a0?14:18
r=a0?8:14
q=a0?25:28
p=x.g5
q=A.d("Mapas",f,f,f,f,f,A.ae(f,f,B.f,f,f,f,f,f,e,f,f,q,f,f,B.q,f,1.02,!0,f,f,f,f,f,A.a([new A.eY(B.D,B.G,8)],p),f,f),f,f,f)
o=a0?27:30
p=A.d("Mentais",f,f,f,f,f,A.ae(f,f,A.dD(4290807036),f,f,f,f,f,e,f,f,o,B.bG,f,B.q,f,1.02,!0,f,f,f,f,f,A.a([new A.eY(A.dD(2796049911),B.G,14)],p),f,f),f,f,f)
o=a0?5:8
n=x.p
m=A.G(A.a([A.v(f,f,B.h,f,f,new A.t(f,f,f,A.q(999),f,D.c4I,B.l),f,f,f,f,f,f,f,3),Av.j4,D.bbh],n),B.as,f,B.d,B.e,0,f)
l=a0?8:9
k=this.r
if(k==null)j="Contando mapas mentais..."
else j=k===1?"1 mapa mental dispon\xedvel":E.vT(k)+" mapas mentais dispon\xedveis"
i=B.D.j(0.48)
h=A.q(999)
g=A.ai(F.e3.j(0.58),1)
return A.v(f,new A.aL(B.Q,f,B.X,B.u,A.a([w,D.dyn,D.dyX,A.cO(0,new A.B(new A.P(v,u,t,s),A.w(A.a([new A.dQ(this.gaI2(),"Voltar",f),new A.aa(f,r,f,f),q,p,new A.aa(f,o,f,f),new A.q5(m,f),new A.aa(f,l,f,f),A.b5(f,f,f,new A.eM(!0,new A.bL(B.a2,f,f,new A.b8(B.Xz,new A.cN(B.aU,B.a2,B.h,A.v(f,A.G(A.a([D.byT,B.iB,A.d(j,f,1,f,f,f,D.e3r,f,f,f)],n),B.i,f,B.d,B.F,0,f),B.h,f,f,new A.t(i,f,g,h,B.a9F,f,B.l),f,f,D.feZ,f,Af.nE,f,f,f),f),f),f),f),!1,f,f,f,f,!1,f,!1,f,f,f,f,f,f,f,f,f,f,f,f,j,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.S,f),B.bK],n),B.n,f,B.d,B.e,0,B.j),f),f,0,0,0)],n),f),B.a1,f,f,D.aJT,f,d,D.fez,f,f,f,f,f)},
axY(d,e){var w,v,u=e?0:A.ad(d,B.bz,x.w).w.r.b,t=A.bO(d,B.bq)
t=t==null?null:t.gbV()
w=(t==null?B.aM:t).b0(0,10)/10
v=w>1?B.k.K((w-1)*160,0,110):0
return(e?225:250+u)+v},
bit(){var w=this,v=null,u=A.q(26),t=A.ai(B.d1,1)
return A.v(v,A.G(A.a([w.a_k(B.d7,"Favoritos",new C.doc(w)),w.a_k(B.e6,"Recentes",new C.dod(w)),w.a_k(B.dW,"Sugeridos",new C.doe(w)),w.a_k(AT.ik,"Sobre",new C.dof(w))],x.p),B.i,v,B.d,B.e,0,v),B.h,v,v,new A.t(B.y,v,t,u,v,v,B.l),v,v,D.fbT,v,D.b9n,v,v,v)},
a_k(d,e,f){var w=null
return A.a1(A.b4(!1,B.H,!0,A.q(18),A.aG(!1,A.q(18),!0,new A.B(D.b95,A.w(A.a([A.an(d,F.e3,w,w,w,22),A_.fk,A.d(e.toUpperCase(),w,1,B.x,w,w,D.eea,w,w,w)],x.p),B.i,w,B.d,B.F,0,B.j),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,B.K,0,w,w,w,w,w,B.T),1)},
bkO(d){var w=this,v=null,u=w.ajO(w.p1,"Pesquisar mat\xe9ria, c\xf3digo, tema de mapas mentais...",new C.doh(w),w.ax),t=d?B.cM:B.fr,s=d?B.uK:B.yo,r=x.p
return A.v(v,new A.aL(B.Q,v,B.X,B.u,A.a([A1.arY,new A.B(s,d?A.G(A.a([D.bbT,B.eA,new A.aa(520,v,u,v)],r),B.i,v,B.d,B.e,0,v):A.w(A.a([D.elS,B.Z,u],r),B.i,v,B.d,B.e,0,B.j),v)],r),v),B.a1,v,v,new A.t(v,v,v,t,v,B.z3,B.l),v,v,D.fey,v,v,v,v,v)},
ajO(d,e,f,g){var w=null,v=A.q(999),u=A.ai(B.f.j(0.15),1),t=A.ae(w,w,B.f.j(0.72),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),s=A.v(w,Aq.vd,B.h,w,w,D.XP,w,40,w,B.dT,w,w,w,40)
return A.v(w,A.d3(w,B.t,!1,w,!0,B.u,w,A.d5(),d,w,w,w,w,w,2,A.eq(w,B.jX,w,D.b5H,w,w,"",w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,t,e,w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,s,w,w,w,w,w,w,g.length===0?w:A.be(w,w,w,w,A.an(B.cQ,B.f.j(0.72),w,w,w,18),w,w,new C.doi(d,f),w,w,w,"Limpar busca",w),w,w,w,w,w,w),B.E,!0,w,w,!0,w,!1,w,B.aT,w,w,w,w,w,w,w,60,w,1,w,w,!1,"\u2022",w,f,w,w,w,!1,w,w,!1,w,!0,w,B.an,w,w,w,w,w,w,w,w,w,w,w,B.l7,!0,B.ah,w,B.b1,w,w,w,w),B.h,w,w,new A.t(Ar.qA,w,u,v,w,w,B.l),w,60,D.fh8,w,w,w,w,w)},
an3(d){var w=null
return new A.B(B.cP,A.G(A.a([A.v(w,w,B.h,w,w,new A.t(B.bU,w,w,A.q(999),w,w,B.l),w,20,w,w,w,w,w,4),B.N,A.a1(A.d(d.toUpperCase(),w,1,B.x,w,w,B.awx,w,w,w),1)],x.p),B.i,w,B.d,B.e,0,w),w)},
bSn(){var w,v=this,u=null,t=v.gCU(),s=v.c
s.toString
s=A.ad(s,B.Y,x.w).w
w=v.an3("\xc1reas do Direito")
s=s.a.a>=1024?0:16
return A.w(A.a([w,B.z,new A.aa(u,164,A7.fZ(!0,180,u,new C.dp7(v,t),t.length,u,new A.P(0,0,s,0),B.er,u,B.a9,new C.dp8(),!1),u)],x.p),B.n,u,B.d,B.e,0,B.j)},
blV(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=D.FA[B.m.a3(e,8)],i=l.c
i.toString
i=A.ad(i,B.Y,x.w).w
w=d.a
v=B.c.k(l.w,w)
u=A.q(18)
i=i.a.a>=1024?176:148
t=A.q(18)
s=A.ai(j.j(0.42),1)
r=A.a([j.j(0.42),D.aZG,D.aZb],x.W)
q=A.bb(k,A.an(l.QZ(d),j.j(0.16),k,k,k,86),k,k,k,-14,8,k)
p=j.j(0.22)
o=A.q(12)
n=A.ai(j.j(0.45),1)
o=A.v(k,A.an(l.QZ(d),j,k,k,k,21),B.h,k,k,new A.t(p,k,n,o,k,k,B.l),k,38,k,k,k,k,k,38)
p=v?"Remover dos favoritos":"Favoritar \xe1rea"
n=v?L.mi:B.d7
m=x.p
return A.b4(!1,B.H,!0,k,A.aG(!1,u,!0,A.v(k,new A.aL(B.Q,k,B.X,B.u,A.a([q,new A.B(B.b7,A.w(A.a([A.G(A.a([o,B.bK,A.be(k,k,k,k,A.an(n,v?F.e3:B.a6,k,k,k,18),k,k,new C.doj(l,d),k,k,k,p,B.dN)],m),B.i,k,B.d,B.e,0,k),B.bK,A.d(C.edS(d.b),k,2,B.x,k,k,D.edD,k,k,k),B.aa,A.d(d.d,k,2,B.x,k,k,N.AZ,k,k,k)],m),B.n,k,B.d,B.e,0,B.j),k)],m),k),B.a1,k,k,new A.t(k,k,s,t,K.a9C,new A.aZ(B.aJ,B.b2,B.P,r,B.dY,k),B.l),k,k,k,k,k,k,k,i),k,!0,k,k,k,k,new A.z("mapas-area-carrossel-"+w,x.O),k,k,k,k,k,k,new C.dok(l,d),k,k,k,k,k,k,k),B.h,B.K,0,k,k,k,k,k,B.T)},
bu6(){return A.w(A.a([this.an3("Explorar Cat\xe1logo"),B.z,A.d9(new C.doG(this))],x.p),B.n,null,B.d,B.e,0,B.j)},
ZC(d){return this.bdB(d)},
bdB(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o,n
var $async$ZC=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:n={}
u.l(new C.dnN(u,d))
t=d.a
s=u.a2U(t)
r=D.GY.h(0,t)
if(r==null)r="Cat\xe1logo"
if(t==="sumulas")q=s.length===1?"tema":"temas"
else q=s.length===1?"lei":"leis"
n.a=""
t=$.aA()
p=new A.cq(B.b_,t)
o=u.c
o.toString
w=2
return A.b(A.dL(B.L,null,new C.dnO(n,u,s,d,r,q,p),Aa.qo,o,!0,!0,!0,AG.dK,null,null,!1,!0,x.H),$async$ZC)
case 2:p.a4$=t
p.X$=0
return A.k(null,v)}})
return A.l($async$ZC,v)},
bFY(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=D.FA[B.m.a3(e,8)],k=d.a,j=B.c.k(n.w,k),i=n.f.W(0,k),h=J.dr(n.ga3n())
h=h.eq(h,new C.doR(d))
w=h.gD(h)
h=A.q(16)
v=x.O
u=A.q(16)
t=A.ai(B.d1,1)
s=A.an(n.QZ(d),l,new A.z("mapas-explorar-icone-"+k,v),m,m,27)
r=x.p
q=A.a([A.d(d.b,m,2,B.x,m,m,Aw.B2,m,m,m)],r)
p=d.d
if(p.length!==0){if(!(w===0)){o=w===1?"":"s"
o=p+" \xb7 "+w+" conclu\xeddo"+o
p=o}q.push(A.d(p,m,1,B.x,m,m,U.mW,m,m,m))}s=A.a([new A.aa(44,44,s,m),B.U,A.a1(A.w(q,B.n,m,B.ap,B.e,0,B.j),1)],r)
if(i)s.push(D.dmt)
r=j?"Remover dos favoritos":"Favoritar"
q=j?L.mi:B.d7
s.push(A.be(m,m,m,m,A.an(q,j?F.e3:B.a6,m,m,m,18),m,m,new C.doS(n,d),m,m,m,r,B.dN))
s.push(N.ET)
return A.b4(!1,B.H,!0,h,A.aG(!1,m,!0,A.v(m,A.G(s,B.i,m,B.d,B.e,0,m),B.h,m,AB.KM,new A.t(m,m,t,u,m,m,B.l),m,m,m,m,Ao.N7,m,m,m),m,!0,m,m,m,m,new A.z("mapas-explorar-item-"+k,v),m,m,m,m,m,m,new C.doT(n,d),m,m,m,m,m,m,m),B.a1,B.y,0,m,m,m,m,m,B.T)},
aHG(d,e){var w=null,v=D.FA[B.m.a3(e,8)],u=x.p
return A.aG(!1,w,!0,A.v(w,A.G(A.a([A.an(this.QZ(d),v,w,w,w,24),B.cd,A.a1(A.w(A.a([A.d(C.edS(d.b),w,1,B.x,w,w,B3.e9,w,w,w),A.d(d.d,w,1,B.x,w,w,B.by,w,w,w)],u),B.n,w,B.ap,B.e,0,B.j),1),B.U,A.an(B.c3,B.f.j(0.42),w,w,w,16)],u),B.i,w,B.d,B.e,0,w),B.h,w,B.i6,w,w,w,w,w,Az.a1g,w,w,w),w,!0,w,w,w,w,new A.z("mapas-area-lista-"+d.a,x.O),w,w,w,w,w,w,new C.doO(this,d),w,w,w,w,w,w,w)},
bSp(){var w=this.gCU()
return A.w(A.a([this.an3("\xc1reas do Direito"),B.z,A.d9(new C.dpa(this,w))],x.p),B.n,null,B.d,B.e,0,B.j)},
aFl(d,e){var w,v,u,t=this,s=null
if(d.length===0)return t.a1n("Nenhum item encontrado. Tente alterar o termo de busca ou navegar por outras categorias.")
w=x.p
v=A.a([A.d9(new C.doJ(t,A.bV(d,0,A.cv(t.ch,"count",x.S),A.a3(d).c).bx(0),e))],w)
if(d.length>t.ch){u=A.h5(s,s,s,s,s,s,s,s,s,B.f,s,s,B.jv,s,s,W.oB,s,s,s,s)
B.c.v(v,A.a([B.J,A.f7(A.d("Carregar mais itens ("+(d.length-t.ch)+" restantes)...",s,s,s,s,s,s,s,s,s),s,new C.doK(t),u)],w))}return A.w(v,B.as,s,B.d,B.e,0,B.j)},
bxg(d){return this.aFl(d,null)},
QZ(d){var w,v=E.dF(d.b+" "+d.d)
if(B.b.k(v,"penal"))return B.cn
if(B.b.k(v,"civil"))return Ax.re
if(B.b.k(v,"constitucional"))return B.cb
if(B.b.k(v,"trabalho"))return B.il
if(B.b.k(v,"tribut"))return AD.pq
if(B.b.k(v,"administr"))return B.eg
if(B.b.k(v,"consumidor"))return AA.P2
if(B.b.k(v,"previd"))return B.ev
if(B.b.k(v,"ambiental"))return AE.v5
if(B.b.k(v,"sumula")||B.b.k(v,"jurisprud"))return B.cn
w=d.c
if(w==="materias")return B.aV
if(w==="constituicoes")return B.eg
if(w==="leis_penais")return B.cn
if(w==="estatutos")return B.hf
return B.bW},
bn1(d,e,f){var w,v,u=this,t=null,s=D.FA[B.m.a3(e,8)],r=d.a,q=B.c.k(u.w,r),p=u.f.W(0,r),o=A.q(16),n=A.v(t,t,B.h,t,t,new A.t(s.j(0.24),t,A.ai(B.d1,1),D.aIg,t,t,B.l),t,14,t,BF.uE,t,t,t,64),m=A.ai(B.d1,1),l=x.p,k=A.a([A.an(u.QZ(d),s,t,t,t,27),B.bK],l)
if(p){w=A.q(6)
k.push(A.v(t,D.eqm,B.h,t,t,new A.t(D.aUR,t,A.ai(K.a_X,1),w,t,t,B.l),t,t,t,t,Bf.NB,t,t,t))}w=q?"Remover dos favoritos":"Salvar nos favoritos"
v=q?L.mi:B.d7
k.push(A.be(t,t,t,t,A.an(v,q?F.e3:B.a6,t,t,t,18),t,t,new C.doy(u,d),t,t,t,w,B.dN))
k=A.a([A.G(k,B.i,t,B.d,B.e,0,t),B.bK,A.d(C.edS(d.b),t,2,B.x,t,t,D.ebh,t,t,t)],l)
w=d.d
if(w.length!==0)B.c.v(k,A.a([B.cu,A.d(w,t,1,B.x,t,t,N.AZ,t,t,t)],l))
return A.b4(!1,B.H,!0,t,A.aG(!1,o,!0,A.w(A.a([n,A.a1(A.v(t,A.w(k,B.n,t,B.d,B.e,0,B.j),B.h,t,t,new A.t(B.y,t,m,D.aI2,t,t,B.l),t,t,t,t,B.uF,t,t,1/0),1)],l),B.n,t,B.d,B.e,0,B.j),t,!0,t,t,t,t,new A.z("mapas-item-"+r,x.O),t,t,t,t,t,t,new C.doz(u,f,d),t,t,t,t,t,t,t),B.h,B.K,0,t,t,t,t,t,B.T)},
tS(d){return this.bWm(d)},
bWm(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o
var $async$tS=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:o=d.a
w=B.b.k(o,"|")?3:4
break
case 3:s=A.a(o.split("|"),x.s)
r=B.c.eW(t.gCU(),new C.dpu(s),new C.dpv(d))
q=E.b6z(t.d,d.x)
if(q==null)p=null
else{o=q.c
p=A.eU(new A.X(o,new C.dpw(s),A.a3(o).i("X<1>")))}w=5
return A.b(t.y0(r,p),$async$tS)
case 5:w=1
break
case 4:w=B.b.R(o,"subtema:")?6:7
break
case 6:w=8
return A.b(t.aNy(B.c.eW(t.gCU(),new C.dpx(d),new C.dpy(d)),"tema",d.b,B.b.p(B.c.gam(d.d.split("\xb7")))),$async$tS)
case 8:w=1
break
case 7:w=9
return A.b(t.ZG(d),$async$tS)
case 9:case 1:return A.k(u,v)}})
return A.l($async$tS,v)},
a1o(d,e){var w=null,v=A.q(16),u=x.p
v=A.a([A.v(w,D.buP,B.h,w,w,new A.t(B.y,w,A.ai(B.d1,1),v,w,w,B.l),w,52,w,w,w,w,w,52),B.a8,A.d(d,w,w,w,w,w,A6.AQ,B.I,w,w)],u)
if(e!=null)B.c.v(v,A.a([B.J,A.f7(B.cL,w,e,w)],u))
return new A.B(K.Ny,A.w(v,B.i,w,B.d,B.e,0,B.j),w)},
a1n(d){return this.a1o(d,null)},
BM(d){return this.bdo(d)},
bdo(d){var w=0,v=A.m(x.H),u=this,t,s
var $async$BM=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:u.l(new C.dnD(u,d))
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
return A.b(A.ag(s,!1).al(A.bm(new C.dnE(u,d,t),new A.fB("/mapas-mentais/"+d,null),x.z)),$async$BM)
case 2:if(u.c!=null)u.l(new C.dnF(u))
return A.k(null,v)}})
return A.l($async$BM,v)},
bGa(d,e){var w,v,u,t,s,r,q=this
if(d==="sugeridos"){if(q.y.length!==0){w=x.p
v=A.a([],w)
for(u=q.y,t=u.length,s=0;s<u.length;u.length===t||(0,A.K)(u),++s)B.c.v(v,A.a([q.aAp(u[s],e),O.f9],w))
return A.w(v,B.as,null,B.d,B.e,0,B.j)}return q.aFl(C.fd8(q.a2U(q.as),new A.aD(Date.now(),0,!1)),new C.doY(q,e))}w=d==="favoritos"
r=w?q.w:q.x
if(r.length===0)return q.a1n(w?"Nenhum mapa favoritado ainda.":"Nenhum mapa aberto ainda.")
w=x.p
v=A.a([],w)
for(u=r.length,s=0;s<r.length;r.length===u||(0,A.K)(r),++s)B.c.v(v,A.a([q.aAp(r[s],e),O.f9],w))
return A.w(v,B.as,null,B.d,B.e,0,B.j)},
aAp(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=this.Q.h(0,d)
if(l==null)l=B.bJ
w=J.Q(l)
v=C.e4(w.h(l,"label")).length===0?d:C.e4(w.h(l,"label"))
u=C.e4(w.h(l,"categoria"))
t=this.f.h(0,d)
w=A.q(16)
s=A.q(16)
r=A.q(16)
q=A.ai(B.d1,1)
p=A.d(v,m,2,B.x,m,m,B.h4,m,m,m)
o=D.GY.h(0,u)
if(o==null)o="Mapa"
n=x.p
return A.b4(!1,B.H,!0,w,A.aG(!1,s,!0,A.v(m,A.G(A.a([D.bvq,B.U,A.a1(A.w(A.a([p,B.cu,A.d(o+(t==null?"":" \xb7 Pronto"),m,m,m,m,m,U.mW,m,m,m)],n),B.n,m,B.d,B.e,0,B.j),1),B5.jE],n),B.i,m,B.d,B.e,0,m),B.h,m,m,new A.t(m,m,q,r,m,m,B.l),m,m,m,m,B.b7,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.dox(this,e,d),m,m,m,m,m,m,m),B.h,B.y,0,m,m,m,m,m,B.T)},
NR(d){return this.bdD(d)},
bdD(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$NR=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:j=t.Q.h(0,d)
if(j==null)j=B.bJ
s=J.Q(j)
r=C.e4(s.h(j,"item_key")).length===0?B.c.gN(d.split("#")):C.e4(s.h(j,"item_key"))
q=t.gaOT()
p=A.eU(new A.X(q,new C.dnP(r),A.a3(q).i("X<1>")))
if(p==null){q=C.e4(s.h(j,"item_label")).length===0?C.e4(s.h(j,"label")):C.e4(s.h(j,"item_label"))
o=C.e4(s.h(j,"categoria")).length===0?"materias":C.e4(s.h(j,"categoria"))
n=C.e4(s.h(j,"area"))
m=C.e4(s.h(j,"slug"))
l=C.e4(s.h(j,"lei_id"))
p=new C.iM(r,q,o,"","Tema jur\xeddico brasileiro: "+C.e4(s.h(j,"label"))+".",l,m,"",n)}k=t.f.h(0,d)
w=k!=null?3:4
break
case 3:q=C.e4(s.h(j,"label"))
o=C.e4(s.h(j,"tema"))
w=5
return A.b(t.vn(k,d,p,q,C.e4(s.h(j,"subtema")),o),$async$NR)
case 5:w=1
break
case 4:w=6
return A.b(t.ZG(p),$async$NR)
case 6:case 1:return A.k(u,v)}})
return A.l($async$NR,v)},
bU8(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=new C.dpk(),f=new C.dpl()
if(this.z.length!==0){w=A.a([],x.T)
for(v=this.z,u=v.length,t=0;t<v.length;v.length===u||(0,A.K)(v),++t){s=v[t]
w.push(new A.eb([s.a,s.b,s.c,g.$1(s.d),f.$1(s.e)]))}r=w}else r=D.cje
w=x.p
v=A.a([D.esg,B.M,D.ehC,B.aR],w)
for(u=r.length,t=0;t<r.length;r.length===u||(0,A.K)(r),++t){q=new A.ao(18,18)
p=new A.av(B.d1,1,B.B,-1)
o=r[t].a
n=o[3].j(0.12)
m=new A.ao(14,14)
l=new A.av(o[3].j(0.3),1,B.B,-1)
m=A.v(h,A.an(o[4],o[3],h,h,h,27),B.h,h,h,new A.t(n,h,new A.br(l,l,l,l),new A.aB(m,m,m,m),h,h,B.l),h,50,h,h,h,h,h,50)
n=A.d(o[0],h,h,h,h,h,T.dM,h,h,h)
k=A.d(o[1],h,h,h,h,h,D.axG,h,h,h)
j=B.D.j(0.32)
i=new A.ao(10,10)
l=new A.av(B.d1,1,B.B,-1)
B.c.v(v,A.a([A.v(h,A.G(A.a([m,B.cd,new A.aN(1,B.O,A.w(A.a([n,B.dL,k,B8.Im,A.v(h,A.w(A.a([D.eoT,B.aa,A.d(o[2],h,h,h,h,h,D.e2J,h,h,h)],w),B.n,h,B.d,B.e,0,B.j),B.h,h,h,new A.t(j,h,new A.br(l,l,l,l),new A.aB(i,i,i,i),h,h,B.l),h,h,h,h,B.a10,h,h,h)],w),B.n,h,B.d,B.e,0,B.j),h)],w),B.n,h,B.d,B.e,0,h),B.h,h,h,new A.t(B.y,h,new A.br(p,p,p,p),new A.aB(q,q,q,q),h,h,B.l),h,h,h,h,B.ee,h,h,h),B.a8],w))}return A.aQ(new A.b8(B.BP,A.w(v,B.as,h,B.d,B.e,0,B.j),h),h,h,h)},
bVr(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.dy
n.toString
w=A.ad(d,B.Y,x.w).w.a.a>=1024?56:16
v=D.GY.h(0,n.c)
if(v==null)v="Cat\xe1logo"
u=p.fr
t=u==null
s=t?"":" \u203a "+n.b
s=A.d("In\xedcio \u203a "+v+s,o,1,B.x,o,o,U.mW,o,o,o)
v=t?o:u.a
u=x.p
v=A.a([new A.dQ(p.gaI2(),"Voltar",o),B.cd,A.a1(A.w(A.a([s,B.cu,A.d(v==null?n.b:v,o,1,B.x,o,o,T.dM,o,o,o)],u),B.n,o,B.d,B.e,0,B.j),1)],u)
t=n.d
if(B.b.k(t,"\xb7")){s=B.bU.j(0.18)
r=A.q(7)
q=A.ai(B.bU.j(0.35),1)
v.push(A.v(o,A.d(B.b.p(B.c.gN(t.split("\xb7"))).toUpperCase(),o,o,o,o,o,D.e9B,o,o,o),B.h,o,o,new A.t(s,o,q,r,o,o,B.l),o,o,o,o,B.nJ,o,o,o))}return A.w(A.a([A.v(o,A.aQ(new A.b8(D.Xr,A.G(v,B.i,o,B.d,B.e,0,o),o),o,o,o),B.h,o,o,K.KP,o,o,o,o,new A.P(w,12,w,12),o,o,o),A.a1(A.d9(new C.dpt(p,w,n)),1)],u),B.i,o,B.d,B.e,0,B.j)},
bGg(d){var w,v,u,t,s,r,q=this,p=E.dF(q.ay),o=A.a([],x.gP)
for(w=p.length!==0,v=0;u=q.fx,v<u.length;++v){if(w){u=E.dF(u[v].a)
u=A.dg(u,p,0)}else u=!0
if(u)o.push(new A.W(v,q.fx[v]))}B.c.bg(o,new C.dp_())
if(o.length===0){o=B.b.p(q.ay).length===0
w=o?"Nenhum t\xf3pico de mapa mental em "+d.b+" ainda. Toque em tentar de novo ou volte para outra mat\xe9ria.":"Nenhum t\xf3pico encontrado para esse termo."
return q.a1o(w,o?new C.dp0(q,d):null)}w=x.p
u=A.a([],w)
for(t=o.length,s=0;s<o.length;o.length===t||(0,A.K)(o),++s){r=o[s]
B.c.v(u,A.a([q.bG4(d,r.b,r.a),B.z],w))}return A.w(u,B.as,null,B.d,B.e,0,B.j)},
bG4(d,e,f){var w,v,u,t=this,s=null,r=e.a,q=C.Vq(d,r,"tema"),p=B.c.k(t.w,q),o=t.f.W(0,q),n=A.q(18),m=A.q(18),l=A.ai(B.f.j(0.08),1)
r=A.d(r,s,s,s,s,!0,D.e90,s,s,s)
w=e.b
v=w===1?"subtema":"subtemas"
u=x.p
v=A.a([A.d(""+w+" "+v,s,s,s,s,s,B.by,s,s,s)],u)
if(o)B.c.v(v,A.a([B.N,D.ayy],u))
r=A.a1(A.w(A.a([r,A_.fk,A.G(v,B.i,s,B.d,B.e,0,s)],u),B.n,s,B.d,B.e,0,B.j),1)
w=p?"Remover dos favoritos":"Favoritar tema"
v=p?L.mi:B.d7
return A.b4(!1,B.H,!0,s,A.aG(!1,n,!0,A.v(s,A.G(A.a([D.dmz,B.eA,r,A.be(s,s,s,s,A.an(v,p?F.e3:B.a6,s,s,s,19),s,s,new C.doW(t,q,d,e),s,s,s,w,B.dN),AU.ps],u),B.n,s,B.d,B.e,0,s),B.h,s,s,new A.t(D.aUy,s,l,m,s,s,B.l),s,s,s,s,D.b7J,s,s,s),s,!0,s,s,s,s,new A.z("mapas-lista-tema-"+f,x.O),s,s,s,s,s,s,new C.doX(t,e),s,s,s,s,s,s,s),B.h,B.K,0,s,s,s,s,s,B.T)},
bGe(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.fr
k.toString
w=E.dF(m.ay)
v=A.a([],x.ar)
for(u=w.length!==0,t=0;s=m.fy,t<s.length;++t){if(u){s=E.dF(s[t].b)
s=A.dg(s,w,0)}else s=!0
if(s)v.push(new A.W(t,m.fy[t]))}if(v.length===0)return m.a1n("Nenhum subtema encontrado para este t\xf3pico.")
u=m.c
u.toString
s=k.a
u=A.ad(u,B.ak,x.w).w.ax?B.a_:B.Dk
r=x.p
q=A.a([A.d("Subtemas de "+s+" ("+v.length+")",l,l,l,l,l,V.fa,l,l,l),B.z],r)
for(p=v.length,o=0;o<v.length;v.length===p||(0,A.K)(v),++o){n=v[o]
B.c.v(q,A.a([m.bG3(d,k,n.b,n.a),O.f9],r))}return A.fq(new C.doZ(),A.w(q,B.as,l,B.d,B.e,0,B.j),B.ax,u,new A.z("mapas-subtemas-"+s,x.O),l,new A.aM(0,1,x.Y),x.i)},
bG3(d,e,f,g){var w,v,u,t,s=this,r=null,q=f.b,p=C.Vq(d,e.a+" "+q,"tema"),o=B.c.k(s.w,p),n=s.f.h(0,p),m=A.q(14),l=A.ai(B.d1,1),k=B.bU.j(0.14),j=A.ai(B.bU.j(0.3),1)
j=A.v(r,A.aQ(A.d(""+(g+1),r,r,r,r,r,D.ea1,r,r,r),r,r,r),B.h,r,r,new A.t(k,r,j,r,r,r,B.ag),r,29,r,r,r,r,r,29)
q=B.b.p(q)
w=B.b.cF(q,A.V("^\\d{1,3}\\s*[.)]\\s+",!0,!1,!1,!1),"")
q=A.a1(A.d(w.length===0?q:w,r,r,r,r,!0,D.e21,r,r,r),1)
k=o?"Remover dos favoritos":"Salvar nos favoritos"
v=o?L.mi:B.d7
k=A.be(r,r,r,r,A.an(v,o?F.e3:B.a6,r,r,r,19),r,r,new C.doU(s,p,d,f,e),r,r,r,k,r)
v=n==null
u=v?R.jm.j(0.18):R.jm
t=v?F.e3:B.f
u=A.c1(u,r,r,r,r,t,r,B.hY,Ay.yi,r,r,v?D.Xd:B.A,r,r)
return A.v(r,A.G(A.a([j,B.U,q,k,A.cE(A.d(v?"Gerar":"Ver",r,r,r,r,r,r,r,r,r),r,new C.doV(s,d,f,e),u)],x.p),B.i,r,B.d,B.e,0,r),B.h,r,r,new A.t(B.y,r,l,m,r,r,B.l),r,r,r,r,B.uF,r,r,r)},
bga(d,e,f,g){var w=null,v=new C.do6(this),u=A.q(999),t=A.ai(B.d1,1)
return A.v(w,A.G(A.a([v.$4("todos",D.bqw,"Todos",g),v.$4("capitulos",B.aV,"Cap\xedtulos",d),v.$4("favoritos",L.mi,"Favoritos",f),v.$4("concluidos",B.d5,"Conclu\xeddos",e)],x.p),B.i,w,B.d,B.e,0,w),B.h,w,w,new A.t(B.y,w,t,u,w,w,B.l),w,w,w,w,B.f4,w,w,w)},
bU4(c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=null,b6={},b7=E.dF(b4.ay),b8=J.bN(b4.go,new C.dpc(b7)),b9=A.I(b8,b8.$ti.i("M.E"))
b8=A.a3(b9).i("X<1>")
w=b8.i("M.E")
v=A.I(new A.X(b9,new C.dpd(b4,c0),b8),w)
u=A.I(new A.X(b9,new C.dpe(b4,c0),b8),w)
t=J.bN(b4.go,new C.dpf(b4,c0)).gD(0)
b8=x.N
w=A.ar(b8)
for(s=b9.length,r=0;q=b9.length,r<q;b9.length===s||(0,A.K)(b9),++r){q=b9[r].f
if(q.length!==0)w.E(0,q)}p=w.a
switch(b4.cx){case"favoritos":w=v
break
case"concluidos":w=u
break
default:w=b9
break}s=v.length
q=b4.bga(p,u.length,s,q)
s=J.am(b4.go)
o=s===0?0:B.k.K(t/s,0,1)
n=x.p
m=A.w(A.a([q,B.z,A.w(A.a([A.G(A.a([D.bw8,B.aW,A.a1(A.d(t===0?"Nenhum mapa conclu\xeddo nesta lei ainda":""+t+" de "+s+" mapas conclu\xeddos nesta lei",D.ffo,b5,b5,b5,b5,V.fa,b5,b5,b5),1),A.d(""+B.k.a6(o*100)+"%",b5,b5,b5,b5,b5,BG.Vj,b5,b5,b5)],n),B.i,b5,B.d,B.e,0,b5),B.ai,A.fL(B.f.j(0.08),A.q(999),b5,D.flt,6,o,D.aCK)],n),B.as,b5,B.d,B.e,0,B.j)],n),B.as,b5,B.d,B.e,0,B.j)
if(w.length===0){b8=b4.cx
if(b8==="favoritos")w="Nenhum artigo favoritado nesta lei ainda. Toque no marcador de um artigo para ele aparecer aqui."
else w=b8==="concluidos"?"Nenhum mapa conclu\xeddo nesta lei ainda. Abra um mapa e toque em Concluir para ele aparecer aqui.":"Nenhum artigo encontrado nesta lei."
return new G.dk(A.w(A.a([m,b4.a1o(w,b8==="todos"&&J.bB(b4.go)&&B.b.p(b4.ay).length===0?new C.dpg(b4,c0):b5)],n),B.as,b5,B.d,B.e,0,B.j),b5)}s=x.S
l=A.bV(w,0,A.cv(b4.CW,"count",s),A.a3(w).c).bx(0)
k=B.c.aO(l,new C.dph())
q=b4.c
q.toString
q=A.bO(q,B.bq)
j=q==null?b5:q.gbV()
if(j==null)j=B.aM
i=c0.a+"|"+b4.cx+"|"+b4.ay+"|"+B.k.a6(c1)+"|"+B.k.aZ(j.b0(0,10),2)+"|"+l.length+"|"+k+"|"+B.c.gN(l).b+"|"+B.c.gam(l).b
b6.a=null
if(b4.db===i)b6.a=b4.dx
else{h=B.k.K(c1-28-48-76,80,1/0)
for(q=l.length,g=x.E,f=x.R,e=x.x,d=0,r=0;r<l.length;l.length===q||(0,A.K)(l),++r){a0=l[r]
a1=A.V("^art\\.?\\s*",!1,!1,!1,!1)
a2=A.h0(a0.b,a1,"",0)
a1=b4.c.a0(e)
if(a1==null)a1=B.hU
a3=A.a([new A.bq("Art. "+a2,b5,b5,B.a4,b5,b5,b5,b5,b5,b5,D.e9p)],f)
a4=a0.d
if(a4.length!==0)a3.push(new A.bq(" \xb7 "+a4,b5,b5,B.a4,b5,b5,b5,b5,b5,b5,D.e0A))
a4=b4.c.a0(g).w
a5=j.u(0,B.ia)?new A.lg(1):j
a6=new A.n9(new A.bq(b5,a3,b5,B.a4,b5,b5,b5,b5,b5,b5,a1.w),B.ah,a4,a5,b5,b5,b5,b5,B.bE,b5,B.c6)
a6.Fr(h)
a1=a6.b.a.c
if(a1.gbf(a1)>d){a1=a6.b.a.c
d=a1.gbf(a1)}a6.m()}a7=k?5+j.b0(0,12)*1.4*2:0
a8=28+d+a7+2
a9=a8<76?76:a8
b6.a=a9
b4.db=i
b4.dx=a9}q=x.f0
b0=A.a([],q)
if(b4.cx==="capitulos")for(q=l.length,b1=b5,r=0;r<l.length;l.length===q||(0,A.K)(l),++r){a0=l[r]
b2=a0.f
if(b2!==b1){b0.push(new A.W(b2,b5))
b1=b2}b0.push(new A.W(b5,a0))}else{q=A.a([],q)
for(g=l.length,r=0;r<l.length;l.length===g||(0,A.K)(l),++r)q.push(new A.W(b5,l[r]))
B.c.v(b0,q)}b3=A.J(b8,s)
for(b8=w.length,r=0;s=w.length,r<s;w.length===b8||(0,A.K)(w),++r){s=w[r].f
q=b3.h(0,s)
b3.n(0,s,(q==null?0:q)+1)}switch(b4.cx){case"concluidos":b8=s===1?"1 conclu\xeddo nesta lei":E.vT(s)+" conclu\xeddos nesta lei"
break
case"favoritos":b8=s===1?"1 favorito nesta lei":E.vT(s)+" favoritos nesta lei"
break
case"capitulos":b8=E.vT(s)+" artigos em "+E.vT(p)+" cap\xedtulos"
break
default:b8=E.vT(s)+" artigos"
break}n=A.a([new G.dk(A.w(A.a([m,B.a8,A.d(b8,b5,b5,b5,b5,b5,V.fa,b5,b5,b5),B.z],n),B.as,b5,B.d,B.e,0,B.j),b5),new A.rA(new A.pq(new C.dpi(b6,b4,b0,b3,c0,k),b0.length,!0,!0,!0,0,A.xN(),b5),b5)],n)
if(w.length>l.length){b8=A.h5(b5,b5,b5,b5,b5,b5,b5,b5,b5,F.e3,b5,B.hY,b5,b5,b5,W.oB,b5,b5,b5,b5)
n.push(new G.dk(new A.B(B.jv,A.f7(A.d("Mostrar mais artigos ("+(w.length-l.length)+" restantes)",b5,b5,b5,b5,b5,b5,b5,b5,b5),D.fbV,new C.dpj(b4),b8),b5),b5))}return new C.aJp(n,b5)},
bGS(d,e,f,g){var w,v,u=this,t=null,s=B.b.cF(e.b,A.V("^art\\.?\\s*",!1,!1,!1,!1),""),r=C.Vq(d,s,"artigo"),q=B.c.k(u.w,r),p=u.f.h(0,r),o=C.fdJ(e.c),n=A.q(14),m=A.ai(B.d1,1),l=A.a([A.bD(t,t,t,t,t,t,t,t,t,D.e8C,"Art. "+s)],x.R),k=e.d
if(k.length!==0)l.push(A.bD(t,t,t,t,t,t,t,t,t,D.ed3," \xb7 "+k))
k=x.p
l=A.a([A.eQ(A.bD(l,t,t,t,t,t,t,t,t,t,t),t,t,t,t,t)],k)
if(g){w=u.c
w.toString
w=A.bO(w,B.bq)
w=w==null?t:w.gbV()
w=(w==null?B.aM:w).b0(0,12)
v=o.length===0?t:new A.bL(B.aJ,t,t,A.d(o,t,2,B.x,t,t,AL.V8,t,t,t),t)
B.c.v(l,A.a([A_.fk,new A.aa(t,w*1.4*2,v,t)],k))}l=A.a([A.a1(A.w(l,B.n,t,B.d,B.e,0,B.j),1)],k)
k=J.r(u.ga3n(),r)
if((k==null?t:k.b)===!0)l.push(D.dm8)
k=q?"Remover dos favoritos":"Salvar nos favoritos"
w=q?L.mi:B.d7
l.push(A.be(t,t,t,t,A.an(w,q?F.e3:B.a6,t,t,t,19),t,t,new C.doP(u,r,d,s,e),t,t,t,k,t))
k=p==null
w=k?R.jm.j(0.18):R.jm
v=k?F.e3:B.f
w=A.c1(w,t,t,t,t,v,t,D.dUt,D.b9A,t,t,k?D.Xd:B.A,t,t)
l.push(new A.aa(76,t,A.cE(A.d(k?"Gerar":"Ver",t,t,t,t,t,t,t,t,t),t,new C.doQ(u,o,p,e,d,s),w),t))
return A.v(t,A.G(l,B.i,t,B.d,B.e,0,t),B.h,t,t,new A.t(B.y,t,m,n,t,t,B.l),t,f,new A.z("mapas-artigo-card-"+s,x.O),t,B.b7,t,t,t)}}
C.a34.prototype={
A(d){var w=null
return new A.B(B.bk,A.G(A.a([A.v(w,w,B.h,w,w,D.XP,w,8,w,w,w,w,w,8),B.ae,A.a1(A.d(this.c,w,w,w,w,w,D.eaV,w,w,w),1)],x.p),B.i,w,B.d,B.e,0,w),w)}}
C.Mr.prototype={
J(){return new C.arH(A.iD(0,!0,null,null),A.a([],x.o))}}
C.arH.prototype={
gJ1(){var w,v=this.e
if(v===$){this.a.toString
w=A.pP()
v=new C.aEu(w)
v=this.e=v}return v},
ga0G(){var w=this.Q
return w==null?this.Q=!1:w},
a2(){this.a7()
this.a03()},
a03(){var w=0,v=A.m(x.H),u,t=this,s
var $async$a03=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(P.ry("resumo_mapas"),$async$a03)
case 3:s=e
if(t.c==null){w=1
break}t.l(new C.dMK(t,s))
case 1:return A.k(u,v)}})
return A.l($async$a03,v)},
a_6(){var w=0,v=A.m(x.H),u=this,t,s,r
var $async$a_6=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=!u.ga0G()
u.l(new C.dMI(u,r))
t=u.a.c
s=r?100:0
w=2
return A.b(P.jw("resumo_mapas",t.d,!1,r,null,s),$async$a_6)
case 2:return A.k(null,v)}})
return A.l($async$a_6,v)},
geN(){var w=this.as
return w===$?this.as=B.c.gN(C.avb(A.a([this.a.c],x.B))):w},
gaAx(){var w,v=this
if(C.e4(v.geN().r.h(0,"central")).length!==0)w=C.e4(v.geN().r.h(0,"central"))
else w=C.e4(v.geN().r.h(0,"raiz")).length!==0?C.e4(v.geN().r.h(0,"raiz")):v.geN().f
return w},
gakH(){var w=this,v=!1
if(w.geN().b==="mapa_mental")if(w.vM("ramos").length!==0)v=B.b.k(w.geN().d,"tema-concurso-de-crimes-")||B.b.k(w.geN().d,"tema-crimes-contra-a-vida-")
return v},
ga_F(){var w=this,v=w.geN().f.length===0?w.geN().e:w.geN().f,u=w.gaAx(),t=w.vM("ramos")
return C.f90(u,w.geN().d,t,v)},
aEz(){var w,v,u,t=this.vM("ramos").length
if(this.f.length!==t){w=J.iv(t,x.eS)
for(v=x.C,u=0;u<t;++u)w[u]=new A.ch(null,v)
this.f=w}},
aI(d){var w,v,u=this
u.aT(d)
w=d.c
v=u.a.c
if(w.a!==v.a||w.d!==v.d||w.b!==v.b||w.r!==v.r){u.as=B.c.gN(C.avb(A.a([v],x.B)));++u.z
u.gJ1().i4()
u.r=-2
u.y=u.x=u.w=!1
u.f=A.a([],x.o)}u.a.toString},
m(){var w=this;++w.z
w.gJ1().m7()
w.d.m()
w.a_()},
vF(d){return this.brk(d)},
brk(d){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$vF=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=3
return A.b($.aO.gVx(),$async$vF)
case 3:s=t.c
if(s==null){w=1
break}r=A.ad(s,B.ak,x.w).w.ax
w=d<0||d>=t.vM("ramos").length?4:5
break
case 4:s=t.d
w=s.f.length!==0?6:7
break
case 6:w=8
return A.b(s.fn(0,B.fe,r?B.a_:B.pb),$async$vF)
case 8:case 7:w=1
break
case 5:t.aEz()
s=t.f[d]
q=$.aO.b_$.x.h(0,s)
if(q==null){w=1
break}w=9
return A.b(A.tJ(q,0.14,B.iz,B.fe,r?B.a_:D.b58),$async$vF)
case 9:case 1:return A.k(u,v)}})
return A.l($async$vF,v)},
gakL(){var w=B.c.kc(this.ga_F(),new C.dN2(this))
return w<0?0:w},
zA(d){return this.bWp(d)},
bWp(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zA=A.i(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:i=++r.z
h=r.ga_F()
g=B.c.kc(h,new C.dN6(d))
if(g<0)g=0
n=x.H
case 3:if(!(r.c!=null&&J.E(i,r.z)&&g<h.length)){w=4
break}q=h[g]
m=q.a
new C.dN7(r,m).$0()
r.c.f6()
w=5
return A.b(r.vF(m),$async$zA)
case 5:if(r.c==null||!J.E(i,r.z)){w=1
break}t=7
l=r.e
if(l===$){r.a.toString
k=A.pP()
l=new C.aEu(k)
l=r.e=l}w=10
return A.b(l.wN(q),$async$zA)
case 10:t=2
w=9
break
case 7:t=6
f=s.pop()
p=A.a2(f)
o=A.ak(f)
if(r.c!=null&&J.E(i,r.z)){new C.dN8(r).$0()
r.c.f6()
r.c.a0(x.q).f.aR(D.dWc)}w=1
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
return A.b(A.hh(As.dS,null,n),$async$zA)
case 13:case 12:w=3
break
case 4:if(r.c==null||!J.E(i,r.z)){w=1
break}r.l(new C.dN9(r))
w=14
return A.b(r.vF(-1),$async$zA)
case 14:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$zA,v)},
Og(){var w=0,v=A.m(x.H),u,t=this
var $async$Og=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=t.w?3:4
break
case 3:++t.z
w=5
return A.b(t.gJ1().i4(),$async$Og)
case 5:if(t.c==null){w=1
break}t.l(new C.dMJ(t))
w=1
break
case 4:w=6
return A.b(t.zA(t.x&&t.r!==-2?t.r:-1),$async$Og)
case 6:case 1:return A.k(u,v)}})
return A.l($async$Og,v)},
yQ(d){return this.bE1(d)},
bE1(d){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$yQ=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:r=t.ga_F()
q=r.length
if(q===0){w=1
break}s=r[B.m.K(d,0,q-1)].a
w=t.w?3:4
break
case 3:w=5
return A.b(t.gJ1().i4(),$async$yQ)
case 5:w=6
return A.b(t.zA(s),$async$yQ)
case 6:w=1
break
case 4:++t.z
w=7
return A.b(t.gJ1().i4(),$async$yQ)
case 7:if(t.c==null){w=1
break}t.l(new C.dMW(t,s))
w=8
return A.b(t.vF(s),$async$yQ)
case 8:case 1:return A.k(u,v)}})
return A.l($async$yQ,v)},
S6(){var w=0,v=A.m(x.H),u,t=this
var $async$S6=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:++t.z
w=3
return A.b(t.gJ1().i4(),$async$S6)
case 3:if(t.c==null){w=1
break}t.l(new C.dMY(t))
w=4
return A.b(t.vF(-1),$async$S6)
case 4:case 1:return A.k(u,v)}})
return A.l($async$S6,v)},
vM(d){var w,v=this.geN().r.h(0,d)
if(!x.j.b(v))return I.bc
w=J.fs(v,x.f)
w=A.eO(w,new C.dMX(),w.$ti.i("M.E"),x.P)
w=A.I(w,A.N(w).i("M.E"))
return w},
aOI(d){var w
if(!x.j.b(d))return B.t
w=J.bI(d,C.edX(),x.N).bI(0,new C.dN5())
w=A.I(w,w.$ti.i("M.E"))
return w},
aOF(){var w=this,v=A.a([C.b6S(w.geN()),w.geN().f,""],x.s)
new C.dN4(v).$1(w.geN().r)
if(w.geN().w.length!==0)v.push("Fonte: "+w.geN().w)
return B.c.a5(v,"\n")},
Qf(d,e){return this.bu7(d,e)},
bu7(d,e){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Qf=A.i(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
r=C.b6S(s.geN())
q=C.e4(s.geN().r.h(0,"imagem_url")).length!==0?A.nh(C.e4(s.geN().r.h(0,"imagem_url"))):C.e5j(C.e4(s.geN().r.h(0,"personagem")))
w=q==null?6:8
break
case 6:g=null
w=7
break
case 8:w=9
return A.b(A.E1(q,!0),$async$Qf)
case 9:case 7:p=g
k=s.geN().f.length===0?s.geN().e:s.geN().f
o=C.f6Z(s.geN().r,s.geN().w,e,p,r,k)
n=C.f9c(s.geN(),e)
k=$.t0()
j=A.a([Be.T7(o,"application/pdf",n)],x.fH)
w=10
return A.b(k.hF(0,A8.tN(A.a([n],x.s),j,J.e6g(n,0,J.am(n)-4),J.e6g(n,0,J.am(n)-4))),$async$Qf)
case 10:u=1
w=5
break
case 3:u=2
h=t.pop()
m=A.a2(h)
l=A.ak(h)
if(d.e!=null)d.a0(x.q).f.aR(K.Ao)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$Qf,v)},
PG(d){return this.bpY(d)},
bpY(d){var w=0,v=A.m(x.H),u=this
var $async$PG=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(A.of(new A.mV(u.aOF())),$async$PG)
case 2:if(d.e!=null)d.a0(x.q).f.aR(D.dWh)
return A.k(null,v)}})
return A.l($async$PG,v)},
bN2(){var w=this,v=null,u=w.r!==-2,t=w.w,s=w.x,r=w.y,q=u?w.gakL()+1:0,p=w.ga_F().length,o=w.r,n=o!==-2,m=n&&o>-1?new C.dMZ(w):v
o=n&&o<w.vM("ramos").length?new C.dN_(w):v
n=w.r!==-2?new C.dN0(w):v
return new C.axt(u,t,s,r,q,p,new C.dN1(w),m,o,n,v)},
afH(d,e,f,g,h,i){var w=null,v=A.c1(f,w,w,w,w,g,w,D.TC,N.a1X,w,new A.bj(A.q(999),new A.av(e,1,B.B,-1)),w,w,w)
return S.de(A.an(h,w,w,w,w,18),w,new A.cN(B.aU,B.v,B.h,A.d(i,w,1,w,w,w,B.lM,w,w,w),w),d,v)},
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=D.pN.h(0,o.geN().b)
if(m==null)m=D.asX
w=A.ad(d,B.Y,x.w).w.a.a>=1024?56:16
v=A.q(999)
u=A.ai(B.f.j(0.14),1)
t=A.a([new A.bv(0,B.am,B.D.j(0.45),B.rY,24)],x.V)
s=x.p
t=A.cp(!0,new A.B(Bk.a1b,new A.bL(B.v,n,1,new A.b8(Aa.qo,A.v(n,A.G(A.a([A.a1(o.gakH()?o.bN2():o.afH(new C.dNa(o,d),D.aXg,D.aUa,D.ZM,B4.mm,"Copiar"),1),B.aW,A.a1(o.afH(new C.dNb(o),D.aTL,D.aVK,D.ZM,AQ.mq,"Compartilhar"),1),B.aW,A.a1(o.afH(new C.dNc(o,d,m),D.aWP,D.aY0,B.f,B1.v8,"Exportar PDF"),1)],s),B.i,n,B.d,B.e,0,n),B.h,n,n,new A.t(B.y,n,u,v,t,n,B.l),n,n,D.fl6,n,B.DW,n,n,n),n),n),n),B.W,!1)
v=m.a
u=A.d(v[0].toUpperCase(),n,n,n,n,n,A.ae(n,n,v[2],n,n,n,n,n,n,n,n,10,n,n,B.V,n,n,!0,n,1,n,n,n,n,n,n),n,n,n)
u=A.a1(A.w(A.a([u,A.d(o.geN().f.length===0?o.geN().e:o.geN().f,n,1,B.x,n,n,T.dM,n,n,n)],s),B.n,n,B.d,B.e,0,B.j),1)
r=o.ga0G()?"Mapa conclu\xeddo, tocar para desmarcar":"Concluir mapa"
q=o.ga0G()?Y.bF:B.f
p=A.ik(n,B.f.j(0.08),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
u=A.a([new A.dQ(new C.dNd(d),"Voltar",n),Ai.wi,u,B.N,A.be(q,n,n,n,A.an(o.ga0G()?B.dV:B.d5,n,n,n,n,n),n,D.fdx,o.gbgo(),n,n,p,r,n)],s)
if(o.gakH())B.c.v(u,A.a([B.N,A.be(B.f,n,n,n,B7.Pl,n,D.fei,new C.dNe(o,d),n,n,A.ik(n,B.f.j(0.08),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),"Copiar",n)],s))
return A.bE(n,B.L,A.cp(!0,A.w(A.a([A.v(n,A.aQ(new A.b8(Bl.kq,A.G(u,B.i,n,B.d,B.e,0,n),n),n,n,n),B.h,n,n,K.KP,n,n,n,n,new A.P(w,12,w,12),n,n,n),A.a1(A.bw(!0,n,A.a([A.aQ(new A.b8(new A.aF(0,1/0,0,1/0),A.w(A.a([o.bGR(d,v[2])],s),B.as,n,B.d,B.e,0,B.j),n),n,n,n)],s),o.d,n,B.W,n,n,B.C,!1),1)],s),B.i,n,B.d,B.e,0,B.j),B.W,!0),t,n,n)},
aFk(d,e,f){if(f===0)return B.ba
return A.d9(new C.dMV(d,f,e))},
bGR(d,e){var w,v,u,t,s,r=this,q=r.gaAx()
r.aEz()
w=new C.dMQ(r,q)
switch(r.geN().b){case"infografico":v=r.vM("cards")
u=A.a3(v).i("X<1>")
t=A.I(new A.X(v,new C.dMN(),u),u.i("M.E"))
return w.$1(A.d9(new C.dMO(r,t,e)))
case"fluxograma":return w.$1(new C.akx(C.e4(r.geN().r.h(0,"entrada")),r.vM("decisoes"),C.e4(r.geN().r.h(0,"resultado")),e,null))
case"diagrama":s=r.vM("grupos")
return w.$1(new C.aPV(C.e4(r.geN().r.h(0,"raiz")),s.length,e,r.gbxe(),new C.dMP(r,s,e),null))
default:return w.$1(B.ba)}},
aDr(d,e,f){if(A.ad(d,B.ak,x.w).w.ax)return f
return A.fq(new C.dMU(),f,B.ax,A.cM(0,0,380+B.m.a3(e,6)*70,0,0),null,null,new A.aM(0,1,x.Y),x.i)},
bGU(d,e,f,g,h,i){var w,v=null,u=e-1,t=A.q(14),s=A.q(14),r=A.ai(D.d4,1.2),q=A.v(B.v,A.d(""+e,v,v,v,v,v,D.ec6,v,v,v),B.h,v,v,H.tX,v,24,v,v,v,v,v,24),p=A.q(8),o=x.p
p=A.a([A.G(A.a([q,B.ae,new A.bS(1,B.aq,A.v(v,A.d(f,v,v,v,v,v,By.Ji,v,v,v),B.h,v,v,new A.t(D.de,v,v,p,v,v,B.l),v,v,v,v,B.fg,v,v,v),v)],o),B.n,v,B.d,B.e,0,v)],o)
q=x.N
w=x.z
if(C.Vy(A.a7(["titulo",f,"itens",g],q,w)).length!==0)B.c.v(p,A.a([B.Z,A.d(C.Vy(A.a7(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.e33,v,v,v)],o))
p.push(B.ai)
p.push(A.d(C.e3M(A.a7(["titulo",f,"itens",g],q,w)),v,v,v,v,v,D.e9A,v,v,v))
p.push(B.Z)
q=g.length
w=q===1?"item":"itens"
p.push(A.G(A.a([new C.a1c(u,D.d4,v),B.bC,A.a1(A.d("Toque para o detalhe \xb7 "+q+" "+w,v,v,v,v,v,D.ayh,v,v,v),1),D.a4q],o),B.i,v,B.d,B.e,0,v))
return this.aDr(d,u,A.b4(!1,B.H,!0,v,A.aG(!1,t,!0,A.v(v,A.w(p,B.n,v,B.d,B.e,0,B.j),B.h,v,v,new A.t(B.f,v,r,s,v,v,B.l),v,v,v,v,Ae.pg,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dN3(this,d,f,g,h,i),v,v,v,v,v,v,v),B.h,B.K,0,v,v,v,v,v,B.T))},
agZ(d,e,f,g,h,i,j){var w=null
A.dL(B.K,w,new C.dMT(i,e,j,f,g),w,d,!0,!0,!0,w,w,w,!1,!1,x.H)},
brF(d,e,f,g,h){return this.agZ(d,e,f,g,h,"","")},
bn_(d,e,f,g,h,i){var w,v=null,u=A.q(14),t=A.q(14),s=A.ai(D.d4,1.2),r=A.v(v,v,B.h,D.d4,v,v,v,6,v,v,v,v,v,v),q=x.p,p=A.a([A.v(B.v,A.d(""+e,v,v,v,v,v,D.e7i,v,v,v),B.h,v,v,H.tX,v,30,v,v,v,v,v,30)],q)
if(i.length!==0)B.c.v(p,A.a([B.U,A.a1(A.d(i,v,v,v,v,v,D.ecJ,v,v,v),1)],q))
p=A.G(p,B.n,v,B.d,B.e,0,v)
w=A.q(8)
return this.aDr(d,e-1,A.b4(!1,B.H,!0,v,A.aG(!1,u,!0,A.v(v,A.w(A.a([r,new A.B(Ae.pg,A.w(A.a([p,B.z,A.v(v,A.d(f,v,v,v,v,v,Bz.V4,v,v,v),B.h,v,v,new A.t(D.de,v,v,w,v,v,B.l),v,v,v,v,AZ.kK,v,v,v),O.f9,A.d(g,v,v,v,v,v,D.ecg,v,v,v)],q),B.n,v,B.d,B.e,0,B.j),v)],q),B.n,v,B.d,B.e,0,B.j),B.a1,v,v,new A.t(B.f,v,s,t,v,v,B.l),v,v,v,v,v,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dML(this,d,f,g,h),v,v,v,v,v,v,v),B.h,B.K,0,v,v,v,v,v,B.T))}}
C.asb.prototype={
m(){var w=this,v=w.aC$
if(v!=null)v.U(0,w.gcV())
w.aC$=null
w.a_()},
aU(){this.ba()
this.c1()
this.cW()}}
C.au3.prototype={
m(){var w=this,v=w.aC$
if(v!=null)v.U(0,w.gcV())
w.aC$=null
w.a_()},
aU(){this.ba()
this.c1()
this.cW()}}
C.aua.prototype={
m(){var w=this,v=w.aC$
if(v!=null)v.U(0,w.gcV())
w.aC$=null
w.a_()},
aU(){this.ba()
this.c1()
this.cW()}}
C.aHu.prototype={
i9(d){if(!(d.b instanceof A.tP))d.b=new A.tP(null,null,B.G)},
a7z(d){var w,v,u,t,s,r=this
x.fu.a(d)
w=r.bH9(d)
switch(x.r.a(A.az.prototype.gap.call(r)).b.a){case 0:v=d.b
v.toString
u=A.N(r).i("bM.1")
t=u.a(v).eH$
for(s=0;t!=null;){s+=t.dy.a
v=t.b
v.toString
t=u.a(v).eH$}return s-w
case 1:v=d.b
v.toString
u=A.N(r).i("bM.1")
t=u.a(v).bb$
for(s=0;t!=null;){s-=t.dy.a
v=t.b
v.toString
t=u.a(v).bb$}return s-w}},
bH9(d){var w,v,u,t=this
switch(x.r.a(A.az.prototype.gap.call(d)).b.a){case 0:w=t.aL$
for(v=A.N(t).i("bM.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).bb$}return 0
case 1:w=t.e2$
for(v=A.N(t).i("bM.1");w!==d;){w.dy.toString
u=w.b
u.toString
w=v.a(u).eH$}return 0}},
KB(d){var w,v=d.b
v.toString
x.g.a(v)
w=x.r
switch(A.xG(w.a(A.az.prototype.gap.call(d)).a,w.a(A.az.prototype.gap.call(d)).b).a){case 2:v=v.a.b
break
case 1:v=v.a.a
break
case 0:v=this.dy.c-d.dy.c-v.a.b
break
case 3:v=this.dy.c-d.dy.c-v.a.a
break
default:v=null}return v},
cC(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=x.r,a7=a6.a(A.az.prototype.gap.call(a4)).f,a8=a6.a(A.az.prototype.gap.call(a4)).z,a9=a6.a(A.az.prototype.gap.call(a4)).Q
switch(a6.a(A.az.prototype.gap.call(a4)).b.a){case 0:w=new A.W(a4.aL$,a4.gu4())
break
case 1:w=new A.W(a4.e2$,a4.gwy())
break
default:w=a5}v=w.a
u=a5
t=!1
s=w.b
w=x.cB.b(s)
if(w)u=s
if(!w)throw A.y(A.aX("Pattern matching error"))
for(w=x.g,r=v,q=0,p=0,o=0;r!=null;){n=a4.zR(a6.a(A.az.prototype.gap.call(a4)),0,q)
m=Math.max(0,a6.a(A.az.prototype.gap.call(a4)).d-q)
l=Math.max(a8,-m)
k=a8-l
t=a6.a(A.az.prototype.gap.call(a4))
j=a7-n
if(Math.abs(j)<1e-10)j=0
j=Math.max(0,j)
i=a6.a(A.az.prototype.gap.call(a4)).r-n
if(Math.abs(i)<1e-10)i=0
h=a9+k
if(Math.abs(h)<1e-10)h=0
h=Math.max(0,h)
r.dA(t.c53(l,j,q+a6.a(A.az.prototype.gap.call(a4)).e,h,i,m),!0)
g=r.dy
f=g.y
if(f!=null){a4.dy=A.qp(a5,!1,a5,a5,0,0,0,0,f)
return}e=p+g.b
t=r.b
t.toString
w.a(t)
switch(A.dP(a6.a(A.az.prototype.gap.call(a4)).a).a){case 1:j=new A.x(0,e)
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
a8=Math.min(l+t,0)}r=u.$1(r)}d=Math.max(0,q-a6.a(A.az.prototype.gap.call(a4)).d)
if(a7>d){a6.a(A.az.prototype.gap.call(a4))
a0=a7-d
r=a4.aL$
for(t=A.N(a4).i("bM.1");r!=null;){j=r.dy
j.toString
i=r.b
i.toString
w.a(i)
switch(A.dP(a6.a(A.az.prototype.gap.call(a4)).a).a){case 1:h=i.a.b
break
case 0:h=i.a.a
break
default:h=a5}if(h+j.c>d){switch(A.dP(a6.a(A.az.prototype.gap.call(a4)).a).a){case 1:j=new A.x(0,i.a.b-a0)
break
case 0:j=new A.x(i.a.a-a0,0)
break
default:j=a5}i.a=j}j=r.b
j.toString
r=t.a(j).bb$}a7=d}a1=a4.Ef(a6.a(A.az.prototype.gap.call(a4)),Math.min(a6.a(A.az.prototype.gap.call(a4)).d,0),q)
a2=A.aH(a7,0,a6.a(A.az.prototype.gap.call(a4)).r)
a4.dy=A.qp(a1,q>a6.a(A.az.prototype.gap.call(a4)).r||a6.a(A.az.prototype.gap.call(a4)).d>0,a5,a5,o,a2,0,q,a5)
for(r=v;r!=null;){t=r.b
t.toString
w.a(t)
a3=A.xG(a6.a(A.az.prototype.gap.call(a4)).a,a6.a(A.az.prototype.gap.call(a4)).b)
A:{if(B.h7===a3){j=new A.x(0,a2-t.a.b-r.dy.c)
break A}if(B.hQ===a3){j=new A.x(a2-t.a.a-r.dy.c,0)
break A}if(B.lb===a3||B.fI===a3){j=t.a
break A}j=a5}t.a=j
r=u.$1(r)}},
aj(d,e){var w,v,u,t,s,r=this.e2$
for(w=A.N(this).i("bM.1"),v=x.g,u=e.a,t=e.b;r!=null;){if(r.dy.w){s=r.b
s.toString
s=v.a(s).a
d.f7(r,new A.x(u+s.a,t+s.b))}s=r.b
s.toString
r=w.a(s).eH$}},
fE(d,e){var w=d.b
w.toString
x.g.a(w).a72(e)},
W7(d,e,f){var w,v,u,t,s=this.aL$
for(w=A.N(this).i("bM.1"),v=x.g;s!=null;){u=s.b
u.toString
t=v.a(u).a
u=this.KB(s)
if(d.aRe(0,e,s.gaVL(),u,f,t))return!0
u=s.b
u.toString
s=w.a(u).bb$}return!1},
lh(d){var w,v,u=this.aL$
for(w=A.N(this).i("bM.1");u!=null;){v=u.dy
if(!v.w)v=v.z>0
else v=!0
if(v)d.$1(u)
v=u.b
v.toString
u=w.a(v).bb$}}}
C.aZ0.prototype={
bk(d){var w,v,u
this.fM(d)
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
C.aCT.prototype={
bD(d){var w=new C.all(!0,this.e,null,new A.d_(),A.bU())
w.bC()
w.sc9(null)
return w},
bM(d,e){var w
x.cQ.a(e)
e.sui(0,!0)
w=this.e
if(!w.u(0,e.aE)){e.aE=w
e.arm()}}}
C.all.prototype={
sui(d,e){return},
gmL(){var w=this.S$
return w!=null},
gjp(){var w=this.S$
return w!=null},
G7(d){var w=d==null?A.ek9(null):d
w.sWb(this.aE)
return w}}
C.aJp.prototype={
eT(d){return new C.b_O(A.jG(null,null,x.dk),this,B.e0)},
bD(d){var w=new C.aHu(0,null,null,A.bU())
w.bC()
return w}}
C.b_O.prototype={}
var z=a.updateTypes(["C(jc)","C(iM)","C(pO)","c(S?)","iM()","~()","a6<~>()","c(iM)","L<pO>(@)","Mr(A)","L<jc>(@)","C(Ij)","p(iM,iM)","EF(U<c,@>)","C(EF)","p(iM)","a6<L<jc>>()","c(jc)","a6<jc?>()","bC(L<jc>)","a6<~>(iM)","L<lO>(@)","L<iM>(@)","a6<jc>({categoria!c,contexto!c,itemKey!c,itemLabel!c,tipo!c})","a6<L<pO>>()","C(b1<c,fD>)","C(px)","~(iM)","IG(A,aF)","p(+(p,px),+(p,px))","jc()","h({colunas!p,construir!h(A,p),total!p})","C(U<c,@>)","jc(U<c,@>)","a6<L<pO>>?()"])
C.dS1.prototype={
$1(d){return J.cL(d,x.N,x.z)},
$S:45}
C.dTW.prototype={
$1(d){return d.length!==0},
$S:1}
C.dVq.prototype={
$1(d){return J.E(J.r(d,"aprofundamento"),!0)},
$S:16}
C.dVr.prototype={
$1(d){return C.Vg(J.r(d,"titulo"))},
$S:76}
C.dVs.prototype={
$1(d){return d.length!==0},
$S:1}
C.dVt.prototype={
$1(d){return!C.ebL(d)},
$S:16}
C.dVu.prototype={
$1(d){return C.Vg(J.r(d,"titulo"))},
$S:76}
C.dVv.prototype={
$1(d){return d.length!==0},
$S:1}
C.dVw.prototype={
$1(d){return!C.ebL(d)},
$S:16}
C.dVx.prototype={
$1(d){var w=A.V("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.p(A.a4(d.toLowerCase(),w," ")),"nao confunda")},
$S:1}
C.dVy.prototype={
$1(d){var w=A.V("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.k(B.b.p(A.a4(d.toLowerCase(),w," ")),"pegadinha")},
$S:1}
C.dTw.prototype={
$2(d,e){return B.m.a3(d*17+e,1000003)},
$S:44}
C.dQm.prototype={
$1(d){return d.length!==0},
$S:1}
C.e1D.prototype={
$1(d){return B.b.p(d)},
$S:6}
C.e1E.prototype={
$1(d){return d.length!==0},
$S:1}
C.e1F.prototype={
$1(d){return d.length!==0},
$S:1}
C.e1G.prototype={
$1(d){return d.length!==0},
$S:1}
C.dYn.prototype={
$1(d){var w=D.d2y.h(0,d)
return w==null?d:w},
$S:6}
C.dT2.prototype={
$1(d){var w=d.length
return w>3&&B.b.cU(d,"s")?B.b.Z(d,0,w-1):d},
$S:6}
C.dT1.prototype={
$1(d){return this.a.k(0,this.b.$1(d))},
$S:1}
C.e0W.prototype={
$5(d,e,f,g,h){var w,v,u,t,s,r
for(w=C.a5_(d,h),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.K)(w),++s,t=!1){r=w[s]
u.push(new A.da([r,e,f,t?g:0]))}},
$S:1555}
C.e12.prototype={
$1(d){var w=d==null?null:B.b.p(J.a_(d))
return w==null?"":w},
$S:103}
C.e0Y.prototype={
$1(d){var w,v=this.a.h(0,d)
if(!x.j.b(v))return I.bc
w=J.fs(v,x.f)
w=A.eO(w,new C.e0Z(),w.$ti.i("M.E"),x.P)
w=A.I(w,A.N(w).i("M.E"))
return w},
$S:577}
C.e0Z.prototype={
$1(d){return J.cL(d,x.N,x.z)},
$S:45}
C.e10.prototype={
$1(d){var w
if(x.j.b(d)){w=J.bI(d,this.a,x.N).bI(0,new C.e11())
w=A.I(w,w.$ti.i("M.E"))}else w=B.t
return w},
$S:381}
C.e11.prototype={
$1(d){return d.length!==0},
$S:1}
C.e1_.prototype={
$1(d){var w,v,u,t,s=this.a,r=J.Q(d),q=this.b
q.$5(s.$1(r.h(d,"titulo")),13,!0,14,70)
for(w=this.c.$1(r.h(d,"itens")),v=w.length,u=0;u<w.length;w.length===v||(0,A.K)(w),++u)q.$5("- "+w[u],11,!1,3,88)
t=s.$1(r.h(d,"nota"))
if(t.length!==0)q.$5(t,10,!1,5,92)},
$S:230}
C.e0X.prototype={
$1(d){var w=A.V("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.r(d,"destaque"))
return!w.b.test(v)},
$S:16}
C.e_v.prototype={
$1(d){return""+d+" 0 R"},
$S:34}
C.e_w.prototype={
$1(d){return this.a.E(0,B.fy.bL(d))},
$S:3}
C.dR1.prototype={
$1(d){var w=d==null?null:B.b.p(J.a_(d))
return w==null?"":w},
$S:103}
C.dQS.prototype={
$1(d){var w,v=this.a.h(0,d)
if(x.j.b(v)){w=J.fs(v,x.f)
w=A.eO(w,new C.dQT(),w.$ti.i("M.E"),x.P)
w=A.I(w,A.N(w).i("M.E"))}else w=A.a([],x.t)
return w},
$S:577}
C.dQT.prototype={
$1(d){return J.cL(d,x.N,x.z)},
$S:45}
C.dQM.prototype={
$1(d){var w=A.V("^0(\\s|$)",!0,!1,!1,!1),v=this.a.$1(J.r(d,"destaque"))
return!w.b.test(v)},
$S:16}
C.dQU.prototype={
$1(d){return B.k.aZ(d,1)},
$S:132}
C.dR_.prototype={
$6(d,e,f,g,h,i){var w=h?"F2":"F1",v=this.a
return"BT /"+w+" "+g+" Tf "+i+" rg "+A.n(v.$1(e))+" "+A.n(v.$1(f))+" Td ("+C.eZc(d)+") Tj ET"},
$S:1557}
C.dQX.prototype={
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
$S:1558}
C.dQL.prototype={
$5$borda(d,e,f,g,h){var w=f*0.5523,v=this.a,u=d+f,t=e+w,s=d+w,r=e+f,q=d-w,p=d-f,o=e-w,n=e-f,m=A.n(v.$1(u))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(u))+" "+A.n(v.$1(t))+" "+A.n(v.$1(s))+" "+A.n(v.$1(r))+" "+A.n(v.$1(d))+" "+A.n(v.$1(r))+" c "+A.n(v.$1(q))+" "+A.n(v.$1(r))+" "+A.n(v.$1(p))+" "+A.n(v.$1(t))+" "+A.n(v.$1(p))+" "+A.n(v.$1(e))+" c "+A.n(v.$1(p))+" "+A.n(v.$1(o))+" "+A.n(v.$1(q))+" "+A.n(v.$1(n))+" "+A.n(v.$1(d))+" "+A.n(v.$1(n))+" c "+A.n(v.$1(s))+" "+A.n(v.$1(n))+" "+A.n(v.$1(u))+" "+A.n(v.$1(o))+" "+A.n(v.$1(u))+" "+A.n(v.$1(e))+" c h"
return h?g+" RG 2 w "+m+" S":g+" rg "+m+" f"},
$4(d,e,f,g){return this.$5$borda(d,e,f,g,!1)},
$S:1559}
C.dQJ.prototype={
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
$S:197}
C.dQY.prototype={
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
$S:1560}
C.dQZ.prototype={
$5$rotulo(d,e,f,g,h){var w=this.a.a,v=this.b
v="0.02 0.16 0.37 RG 2 w [2 4] 0 d "+A.n(v.$1(d))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(f))+" "+A.n(v.$1(g))+" l S [] 0 d\n"
w.a+=v
if(h.length!==0)this.c.$3(f,g,h)},
$4(d,e,f,g){return this.$5$rotulo(d,e,f,g,"")},
$S:1561}
C.dQR.prototype={
$6$cor$largura(d,e,f,g,h,i){var w=this.a.a,v=this.b
v=h+" RG "+A.n(v.$1(i))+" w 1 J "+A.n(v.$1(d))+" "+A.n(v.$1(e))+" m "+A.n(v.$1(f))+" "+A.n(v.$1(g))+" l S\n"
w.a+=v},
$4(d,e,f,g){return this.$6$cor$largura(d,e,f,g,"0.00 0.36 1.00",3)},
$S:1562}
C.dQK.prototype={
$0(){var w,v,u="0.41 0.45 0.51",t=this.a,s=this.b,r=this.c,q=r+8
t.$6$cor$largura(s+2,q,s+148,q,u,2)
for(s+=18,q=r+5,w=0;w<5;++w){v=s+w*28
t.$6$cor$largura(v,q,v-5,r,u,1.4)}},
$S:0}
C.dQW.prototype={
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
$S:1563}
C.dQV.prototype={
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
$S:197}
C.dQH.prototype={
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
$S:197}
C.dQN.prototype={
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
$S:1564}
C.dQF.prototype={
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
$S:197}
C.dQI.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j="0.02 0.16 0.37",i="0.00 0.36 1.00"
for(w=k.a,v=k.r,u=v.length===0,t=k.b,s=k.c,r=k.d,q=k.e,p=k.f,o=k.w;n=w.length,n<=d;){m=new A.eB("")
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
$S:1565}
C.dR0.prototype={
$1(d){return d===0?399:483},
$S:178}
C.dQP.prototype={
$1(d){var w,v=J.r(d,"itens")
if(x.j.b(v)){w=J.bI(v,this.a,x.N).bI(0,new C.dQQ())
w=A.I(w,w.$ti.i("M.E"))}else w=A.a([],x.s)
return w},
$S:1566}
C.dQQ.prototype={
$1(d){return d.length!==0},
$S:1}
C.dQG.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n
for(w=this.a.$1(d),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.K)(w),++t)u+=C.a5_("- "+w[t],56).length
w=this.b
v=J.Q(d)
s=w.$1(v.h(d,"nota"))
r=s.length===0
q=r?0:C.a5_(s,58).length
p=C.Vy(d)
o=w.$1(v.h(d,"resumo"))
w=o.length===0
n=w?0:C.a5_(o,54).length
v=p.length===0?0:17
w=w?0:n*11+5
r=r?0:20+q*11
return 52+v+w+u*11.5+r+16},
$S:579}
C.dQO.prototype={
$1(d){return this.a.E(0,B.fy.bL(d))},
$S:3}
C.c57.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=o.e
n===$&&A.e()
w=n.gB(0)
n=this.b
v=n?38:32
u=A.q(999)
t=A.a([new A.bv(0,B.am,H.jl.j(o.a.d?0.32:0.18),B.mN,12)],x.V)
s=A.q(999)
o=n?16:12
r=A.d("Acessar",p,p,p,p,p,A.ae(p,p,D.de,p,p,p,p,p,p,p,p,n?13:11.5,p,p,B.V,p,p,!0,p,0.2,p,p,p,p,p,p),p,p,p)
q=x.p
return A.v(p,A.dR(s,new A.aL(B.v,p,B.X,B.u,A.a([new A.B(new A.P(o,0,o,0),A.G(A.a([r,Ac.j3,A.an(B.EL,D.de,p,p,p,n?17:15)],q),B.i,p,B.d,B.F,0,p),p),A.bb(-12,A.lE(B.v,0.32,A.v(p,p,B.h,p,p,new A.t(p,p,p,p,p,new A.aZ(B.a2,B.aE,B.P,A.a([B.f.j(0),B.f.j(0.55),B.f.j(0)],x.W),p,p),B.l),p,p,p,p,p,p,p,34),p),p,p,-56+w*190,p,-12,p)],q),p),B.a1,p),B.h,p,p,new A.t(p,p,p,u,t,D.c3m,B.l),p,v,p,p,p,p,p,p)},
$S:223}
C.dJn.prototype={
$2(d,e){return A.d9(new C.dJm(this.a))},
$S:212}
C.dJm.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=e.b,i=A.a([],x.p)
for(w=e.d+40,v=this.a,u=0;u<8;++u){t=D.cw2[u].a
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
l=A.d(s,k,1,k,k,!1,new A.u(!0,l,k,k,k,k,p,B.V,k,1.4,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)
i.push(new A.dC(r*j+(t*16-4),k,k,-20+n*w,k,k,new A.nU(A.ahd(-0.06+n*0.12),k,B.v,!0,k,l,k),k))}return new A.aL(B.Q,k,B.X,B.u,i,k)},
$S:98}
C.e3N.prototype={
$1(d){return d.length!==0},
$S:1}
C.dL0.prototype={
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
return new A.aL(B.v,s,B.X,B.u,A.a([A.cO(0,A.cH(s,s,s,new C.aVh(v,u,r,this.b,s),B.aA),s,0,0,0),A.f2(A.eW(B.v,A.an(Br.OJ,r,s,s,s,19),s,1-0.12*t,s,s),new A.x(0,1.6*t))],x.p),s)},
$S:54}
C.dVz.prototype={
$0(){return A.J(x.N,x.P)},
$S:1568}
C.dXb.prototype={
$1(d){return B.b.p(d)},
$S:6}
C.dXc.prototype={
$1(d){return d.length!==0},
$S:1}
C.e29.prototype={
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
C.e3T.prototype={
$1(d){return B.b.p(d)},
$S:6}
C.e3U.prototype={
$1(d){return d.length!==0},
$S:1}
C.dVR.prototype={
$1(d){return d.a>=this.a},
$S:1569}
C.dVS.prototype={
$1(d){return d.b},
$S:1570}
C.dZG.prototype={
$1(d){return B.b.k(E.dF(d.b+" "+d.d),this.a)},
$S:z+1}
C.e4V.prototype={
$1(d){var w=d.a,v=w.length
if(v===0)return 0
return B.m.a3((w.charCodeAt(0)+w.charCodeAt(v-1))*this.a,100)},
$S:z+15}
C.e4U.prototype={
$2(d,e){var w=this.a
return J.qQ(w.$1(d),w.$1(e))},
$S:z+12}
C.dXK.prototype={
$1(d){return E.dF(d.b)},
$S:z+7}
C.dXL.prototype={
$1(d){return E.dF(d.r)},
$S:z+7}
C.dXm.prototype={
$1(d){return this.a},
$S:z+8}
C.dXn.prototype={
$0(){return $.aus.H(0,this.a)},
$S:z+34}
C.dXo.prototype={
$0(){return C.aut(this.a)},
$S:z+24}
C.e2q.prototype={
$1(d){return d.toUpperCase()},
$S:6}
C.e_Y.prototype={
$1(d){return d.d.length!==0},
$S:z+0}
C.e5s.prototype={
$1(d){var w
if(d.d.length!==0){w=d.r
w=w.gbA(w)}else w=!1
return w},
$S:z+0}
C.dY1.prototype={
$1(d){return d.d.length!==0},
$S:z+0}
C.ccy.prototype={
$2(d,e){var w=null,v=e.b>=760?2:1,u=A.q(12),t=this.a
return A.w(A.a([A.aQ(A.v(w,A.d(t.c,w,w,w,w,w,Bx.J0,B.I,w,w),B.h,w,D.aJ5,new A.t(D.d4,w,w,u,w,w,B.l),w,w,w,w,Bv.jx,w,w,w),w,w,w),new A.aa(w,46,A.cH(w,w,w,new C.b32(t.e,v,w),B.aA),w),t.f.$3$colunas$construir$total(v,t.r,t.d)],x.p),B.as,w,B.d,B.e,0,B.j)},
$S:109}
C.dLJ.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=e.an(0,d).gdw()
if(n===0)return
w=e.an(0,d).fz(0,n)
for(v=this.a,u=w.a,t=w.b,s=d.a,r=d.b,q=this.b,p=0;p<n;){o=p+4
if(o>n)o=n
v.bR(new A.x(s+u*p,r+t*p),new A.x(s+u*o,r+t*o),q)
p+=9}},
$S:1571}
C.cio.prototype={
$1(d){var w=this.a,v=$.aO.b_$.x.h(0,w.e)
w=w.c
if(w==null||v==null)return
w=w.qm(x.w)
w=w==null?null:w.w.ax
A.tJ(v,0.06,B.iz,B.fe,w===!0?B.a_:A4.mc)},
$S:5}
C.cip.prototype={
$0(){return this.a.d.push(this.b)},
$S:0}
C.ciq.prototype={
$0(){return this.a.d.pop()},
$S:0}
C.cit.prototype={
$2(d,e){var w=x.dJ
return new A.dK(e,!1,A.hj(d,new A.aY(e,new A.aM(D.djb,B.G,w),w.i("aY<bt.T>")),null,!0),null)},
$S:69}
C.cir.prototype={
$0(){return this.a.aI1(!0)},
$S:0}
C.cis.prototype={
$0(){return this.a.aI1(!1)},
$S:0}
C.cuP.prototype={
$1(d){return d.length!==0},
$S:1}
C.cuS.prototype={
$2(d,e){var w=null
return A.G(A.a([A.an(d,D.d4,w,w,w,15),Ac.j3,A.d(e,w,1,w,w,!1,D.ed_,w,w,w)],x.p),B.i,w,B.d,B.F,0,w)},
$S:346}
C.cuR.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.cuQ.prototype={
$0(){return this.a.x.$2(this.b,this.c)},
$S:0}
C.cuO.prototype={
$3(d,e,f){return A.fp(A.f2(f,new A.x(0,16*(1-e))),null,e)},
$S:91}
C.cuT.prototype={
$2(b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=null,b6="Personagem do mapa: cena propria e exclusiva do artigo ",b7=c0.b,b8=b7>=720
b7=isFinite(b7)?b7:720
w=this.b
v=B.c.gN(w)
u=b8?30:18
t=b8?30:18
s=A.q(6)
r=this.a
s=A.v(b5,A.d(r.y,b5,1,b5,b5,!1,A.ae(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,11,b5,b5,B.V,b5,b5,!0,b5,1.2,b5,b5,b5,b5,b5,b5),b5,b5,b5),B.h,b5,b5,new A.t(D.de,b5,b5,s,b5,b5,B.l),b5,b5,b5,b5,B.fu,b5,b5,b5)
q=B.k.K(b7-(b8?60:36),120,1e4)
p=A.q(12)
if(v.length>42)o=A.d(v,b5,b5,b5,b5,b5,A.ae(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:18,b5,b5,B.q,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5)
else o=new A.cN(B.aU,B.a2,B.h,A.d(v,b5,1,b5,b5,!1,A.ae(b5,b5,B.f,b5,b5,b5,b5,b5,b5,b5,b5,b8?26:21,b5,b5,B.q,b5,1.2,!0,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5),b5)
n=x.p
p=A.a([A.v(b5,o,B.h,b5,new A.aF(0,q,0,1/0),new A.t(D.d4,b5,b5,p,b5,b5,B.l),b5,b5,b5,b5,AN.a1y,b5,b5,b5)],n)
if(w.length>1)B.c.v(p,A.a([B.dL,new A.B(Ab.DT,A.d(A.bV(w,1,b5,A.a3(w).c).a5(0," \xb7 "),b5,b5,b5,b5,b5,D.e4L,b5,b5,b5),b5)],n))
p.push(B.M)
w=r.d
q=w.length===0
o=q?r.c:w
m=A.a([],n)
l=r.c
k=0
for(;;){if(!(k<(q?l:w).split(" \u203a ").length))break
j=A.a([],n)
if(k>0)j.push(D.bAe)
i=(q?l:w).split(" \u203a ")[k]
h=k===(q?l:w).split(" \u203a ").length-1?D.d4:D.de
j.push(A.d(i,b5,b5,b5,b5,b5,new A.u(!0,h,b5,b5,b5,b5,12.5,B.q,b5,b5,b5,b5,1.3,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5),b5,b5,b5))
B.c.v(m,j);++k}p.push(new A.B(Ab.DT,A.b5(b5,b5,b5,A.cF(B.aG,m,B.fn,b5,2,2),!1,b5,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,o,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.S,b5),b5))
w=r.r
if(w.length!==0){q=b8?560:1/0
o=A.q(24)
m=A.ai(D.d4.j(0.34),1.2)
l=A.a([new A.bv(0,B.am,D.de.j(0.16),B.hK,26)],x.V)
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
if(C.e5j(w)!=null){h=C.e5j(w)
h.toString
h=new A.oo(h,B.cT,B.v,960,B.jy,b5,b5,A.v(B.v,D.a4T,B.h,b5,b5,b5,b5,b5,D.aAe,b5,b5,b5,b5,b5),D.fhf)}else h=A.v(B.v,D.a4T,B.h,b5,b5,b5,b5,b5,D.aAe,b5,b5,b5,b5,b5)
h=A.dR(i,new BA.jm(1.3333333333333333,new A.ft(B.f,!0,h,b5),b5),B.a1,b5)
i=A.q(999)
g=A.ai(D.de,1.6)
f=r.w
if(f.length!==0)w=f
else{w=D.amM.h(0,w)
if(w==null)w=""}B.c.v(p,A.a([B.bx,new A.bL(B.v,b5,b5,new A.b8(new A.aF(0,q,0,1/0),A.v(b5,A.b5(b5,b5,b5,A.w(A.a([h,new A.B(H.a1Z,A.G(A.a([D.byK,B.iB,D.bag,B.ae,A.v(B.v,A.d(w,b5,b5,b5,b5,b5,D.axx,b5,b5,b5),B.h,b5,D.aJL,new A.t(H.jl,b5,g,i,b5,b5,B.l),b5,b5,D.fed,b5,D.b9m,b5,b5,b5)],n),B.i,b5,B.d,B.e,0,b5),b5)],n),B.as,b5,B.d,B.e,0,B.j),!1,b5,b5,b5,b5,!1,b5,!1,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,j,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,b5,B.S,b5),B.h,b5,b5,new A.t(B.f,b5,m,o,l,b5,B.l),b5,b5,D.fdf,b5,B.dT,b5,b5,b5),b5),b5)],n))}w=A.a([new A.bL(B.a2,b5,b5,new A.cN(B.aU,B.a2,B.h,s,b5),b5),B.bx,A.w(p,B.as,b5,B.d,B.e,0,B.j),B.cS],n)
s=r.z
q=s instanceof A.aa
if(q){p=r.f
B.c.v(w,A.a([r.bQy(p.length,C.fdE(A.a7(["ramos",p],x.N,x.z))),B.bx],n))}if(!q)w.push(s)
else{s=A.bb(14,A.cH(b5,b5,b5,new C.aQW(b5),B.aA),b5,b5,10,b5,14,2)
q=A.a([],n)
for(p=r.f,o=x.w,m=this.c,e=r.Q,d=e!=null,l=r.as,j=x.O,k=0;k<p.length;k=a0){i=A.a([],n)
if(k>0)i.push(B.aR)
a0=k+1
a1=new A.aL(B.Q,b5,B.X,B.h,A.a([new A.B(H.a1T,r.bt7(m,k,r.bGT(m,k)),b5),new A.dC(0,8,b5,b5,b5,b5,A.G(A.a([A.v(B.v,A.d(""+a0,b5,b5,b5,b5,b5,D.axx,b5,b5,b5),B.h,b5,b5,H.tX,b5,22,b5,b5,b5,b5,b5,22),new A.lS(new C.b_n(b5),b5,H.auQ,b5,b5)],n),B.i,b5,B.d,B.e,0,b5),b5)],n),b5)
a2=d&&e===k
a3=d&&!a2
a4=A.ad(m,B.ak,o).w.ax
if(a3)a1=new C.aCT(new A.XJ(2.4,2.4,b5),a1,b5)
h=k<l.length?l[k]:b5
g=a2&&!a4?1.035:1
f=a4?B.a_:A4.mc
a5=a3?0.34:1
a6=a4?B.a_:A9.fQ
a7=A.a([a1],n)
if(d){a8=a2?"bloco-mapa-narrado-atual":"bloco-mapa-narrado-esmaecido"
a9=a4?B.a_:A9.fQ
b0=a3?B.kt:B.K
b1=new A.ao(16,16)
if(a2){b2=new A.av(D.aVB,3,B.B,-1)
b3=new A.br(b2,b2,b2,b2)}else b3=b5
b4=a2?D.c7t:b5
a7.push(new A.dC(0,0,0,0,b5,b5,new A.dS(!0,A.i5(b5,b5,B.h,b5,B.ad,new A.t(b0,b5,b3,new A.aB(b1,b1,b1,b1),b4,b5,B.l),a9,b5,b5,new A.z(a8,j),b5,b5,b5,b5),b5),b5))}i.push(new A.hR(new A.W7(new A.W5(new A.aL(B.Q,b5,B.X,B.h,a7,b5),a5,B.ax,a6,b5,b5),g,B.a2,B.ax,f,b5,b5),h))
B.c.v(q,i)}w.push(new A.aL(B.Q,b5,B.X,B.u,A.a([s,A.w(q,B.as,b5,B.d,B.e,0,B.j)],n),b5))}return A.v(b5,A.w(w,B.as,b5,B.d,B.e,0,B.j),B.h,b5,b5,D.aKT,b5,b5,D.fl3,b5,new A.P(u,20,t,24),b5,b5,1/0)},
$S:261}
C.dSQ.prototype={
$2(d,e){return new A.b1(J.a_(d),e,x.e1)},
$S:257}
C.dXH.prototype={
b0h(d,e,a0){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$$3=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:g=r.b
if(g==null){w=1
break}t=4
w=7
return A.b(r.c.a1(d).av(0,"chave, metadados").a8("user_id",g.a).bi(0,e,!1).c4(500).aB(0,B.eK),$async$$3)
case 7:q=a2
p=A.a([],x.s)
for(g=J.dA(q,x.P),l=A.N(g),g=new A.b9(g,g.gD(g),l.i("b9<b7.E>")),l=l.i("b7.E"),k=r.d;g.t();){j=g.d
o=j==null?l.a(j):j
j=J.r(o,"chave")
i=j==null?null:B.b.p(J.a_(j))
n=i==null?"":i
if(J.am(n)===0)continue
J.b6(p,n)
m=C.etv(J.r(o,"metadados"))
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
$3(d,e,f){return this.b0h(d,e,f)},
$S:1572}
C.dXF.prototype={
$0(){var w=0,v=A.m(x.a),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$0=A.i(function(d,a0){if(d===1){t.push(a0)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.a.a1("mapas_sugeridos").av(0,"chave, titulo, subtitulo, categoria, metadados").a8("ativo",!0).bi(0,"ordem",!0).c4(60).aB(0,B.eK),$async$$0)
case 6:r=a0
for(n=J.dA(r,x.P),m=A.N(n),n=new A.b9(n,n.gD(n),m.i("b9<b7.E>")),l=s.b,k=s.c,j=x.N,i=x.z,m=m.i("b7.E");n.t();){h=n.d
q=h==null?m.a(h):h
h=J.r(q,"chave")
g=h==null?null:B.b.p(J.a_(h))
p=g==null?"":g
if(J.am(p)===0)continue
l.push(p)
o=A.J(j,i)
h=J.r(q,"titulo")
h=h==null?null:B.b.p(J.a_(h))
if(h==null)h=""
J.bn(o,"label",h)
h=J.r(q,"categoria")
h=h==null?null:B.b.p(J.a_(h))
if(h==null)h=""
J.bn(o,"categoria",h)
J.e0(o,C.etv(J.r(q,"metadados")))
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
C.dXG.prototype={
$0(){var w=0,v=A.m(x.a),u=1,t=[],s=this,r,q,p,o,n
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.b.a1("mapas_sobre").av(0,"titulo, descricao, quando_usar, cor, icone").a8("ativo",!0).bi(0,"ordem",!0).c4(20).aB(0,B.eK),$async$$0)
case 6:r=e
q=J.dA(r,x.P)
q=new A.ab(q,new C.dXD(),A.N(q).i("ab<b7.E,EF>")).bI(0,new C.dXE())
p=A.I(q,q.$ti.i("M.E"))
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
C.dXD.prototype={
$1(d){var w=J.Q(d)
return new C.EF(C.e4(w.h(d,"titulo")),C.e4(w.h(d,"descricao")),C.e4(w.h(d,"quando_usar")),C.e4(w.h(d,"cor")),C.e4(w.h(d,"icone")))},
$S:z+13}
C.dXE.prototype={
$1(d){return d.a.length!==0},
$S:z+14}
C.dY2.prototype={
$1(d){if(J.bB(d))$.a4Z=this.a},
$S:z+19}
C.dY3.prototype={
$1(d){$.a4Z=this.a},
$S:13}
C.dY4.prototype={
$0(){var w=0,v=A.m(x.v),u,t=2,s=[],r,q,p,o
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=C
w=7
return A.b(C.dRy(),$async$$0)
case 7:r=o.f7C(e)
if(J.am(r)===0)$.a4Z=null
else $.erW=new A.aD(Date.now(),0,!1)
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
C.dXA.prototype={
$1(d){var w=d.r
return w.gbA(w)},
$S:z+0}
C.dYL.prototype={
$1(d){var w=!1
if(d.b==="mapa_mental")if(d.d.length!==0){w=d.r
w=w.gbA(w)||d.y}return w},
$S:z+0}
C.dYM.prototype={
$1(d){return d.d},
$S:z+17}
C.dSE.prototype={
$1(d){return this.b0c(d)},
b0c(d){var w=0,v=A.m(x.a),u=this
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=J.c_(d)?2:3
break
case 2:w=4
return A.b(A0.y5("mapas_conteudo/"+u.a,d),$async$$1)
case 4:case 3:return A.k(null,v)}})
return A.l($async$$1,v)},
$S:1573}
C.dSF.prototype={
$1(d){},
$S:13}
C.dSG.prototype={
$1(d){return A.bQ(d,x.N,x.z)},
$S:45}
C.dSH.prototype={
$1(d){var w=C.ee4(d,!0)
w=w==null?null:w.h(0,"item_key")
return J.E(w,this.a)},
$S:16}
C.dPk.prototype={
$1(d){var w=d.r
return w.gbA(w)},
$S:z+0}
C.dXO.prototype={
$1(d){return null},
$S:13}
C.dXP.prototype={
$0(){var w=0,v=A.m(x.u),u,t=2,s=[],r=this,q,p,o,n
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
p=r.c
w=7
return A.b(C.b5G(p,r.a,r.b),$async$$0)
case 7:q=e
if(q!=null)$.erV.n(0,p,new A.aD(Date.now(),0,!1))
else $.b5C.H(0,p)
u=q
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
$.b5C.H(0,r.c)
throw n
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+18}
C.dUR.prototype={
$1(d){return new C.Mr(this.a,null)},
$S:z+9}
C.doM.prototype={
$1(d){return d.c===this.a},
$S:z+1}
C.dot.prototype={
$1(d){return Ag.FV},
$S:z+21}
C.dou.prototype={
$1(d){return D.ade},
$S:z+22}
C.dov.prototype={
$0(){var w=this.a,v=this.b,u=J.Q(v)
w.d=x.fj.a(u.h(v,0))
w.e=x.d.a(u.h(v,1))
v=w.id=!1
w.ok=(J.bB(w.d)?J.bB(w.e):v)?y.f:null},
$S:0}
C.dow.prototype={
$0(){var w=this.a
w.id=!1
w.ok=y.f},
$S:0}
C.dom.prototype={
$1(d){return D.FY},
$S:z+10}
C.don.prototype={
$1(d){return D.FY},
$S:z+10}
C.doo.prototype={
$0(){var w,v,u,t,s,r,q=this.a,p=A.c8(q.f,x.N,x.m)
for(u=this.b,t=u.length,s=0;r=u.length,s<r;u.length===t||(0,A.K)(u),++s){w=u[s]
J.bn(p,w.d,w)}for(s=0;s<u.length;u.length===r||(0,A.K)(u),++s){v=u[s]
J.bn(p,v.d+"|"+v.b,v)}q.f=p
q.r=C.f4W(u)},
$S:0}
C.dop.prototype={
$0(){return this.a.k4=this.b.a},
$S:0}
C.doq.prototype={
$0(){return this.a.k4=!1},
$S:0}
C.doN.prototype={
$1(d){return d.length!==0},
$S:1}
C.dor.prototype={
$2(d,e){var w=J.a_(d),v=x.N,u=x.z
v=x.f.b(e)?J.cL(e,v,u):A.J(v,u)
return new A.b1(w,v,x.aw)},
$S:1574}
C.dos.prototype={
$0(){var w,v,u,t,s=this,r=s.b,q=s.c
r.cy=q
w=s.d
v=x.N
u=A.ct(w.a,v)
u.v(0,s.e)
u.v(0,s.f)
for(q=J.dr(q),q=q.gT(q);q.t();){t=q.gC(q)
if(t.b.c)u.E(0,t.a)}q=A.I(u,A.N(u).c)
r.w=q
q=A.ct(w.b,v)
q.v(0,s.r)
q=A.kb(q,60,A.N(q).c)
q=A.I(q,A.N(q).i("M.E"))
r.x=q
q=A.c8(w.c,v,x.P)
q.v(0,s.a.a)
r.Q=q
r.y=w.d
r.z=w.e},
$S:0}
C.dob.prototype={
$0(){var w,v,u=this.a,t=this.c
if(this.b){w=A.a([t],x.s)
v=u.w
B.c.v(w,new A.X(v,new C.do9(t),A.a3(v).i("X<1>")))
t=w}else{w=u.w
v=A.a3(w).i("X<1>")
t=A.I(new A.X(w,new C.doa(t),v),v.i("M.E"))}u.w=t},
$S:0}
C.do9.prototype={
$1(d){return d!==this.a},
$S:1}
C.doa.prototype={
$1(d){return d!==this.a},
$S:1}
C.dp2.prototype={
$0(){var w=this.a,v=this.b,u=A.a([v],x.s),t=w.x
B.c.v(u,new A.X(t,new C.dp1(v),A.a3(t).i("X<1>")))
w.x=A.bV(u,0,A.cv(60,"count",x.S),x.N).bx(0)},
$S:0}
C.dp1.prototype={
$1(d){return d!==this.a},
$S:1}
C.dnQ.prototype={
$0(){var w=this.a,v=this.b,u=v.c
w.as=u==="previdenciario"?"leis_especiais":u
w.dy=v
w.fr=this.c
w.ay=""
w.CW=60
w.cx="todos"
w.fx=D.FW
w.fy=D.ze
if(u==="materias")v=D.zf
else{u=v.r
v=$.ebn.h(0,u.length!==0?u:v.a)
if(v==null)v=D.zf}w.go=v
w.k1=B.c.gae(v)
w.at="todos"},
$S:0}
C.dnR.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dnS.prototype={
$0(){var w=this.b
w.fx=this.a.a
w.k1=!1},
$S:0}
C.dnT.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.dnU.prototype={
$1(d){return D.zf},
$S:z+8}
C.dnV.prototype={
$0(){var w=this.a
w.go=this.b
w.k1=!1},
$S:0}
C.dnW.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.dnX.prototype={
$0(){var w=this.a,v=this.b
w.fr=v
w.ay=""
v=v.c
w.fy=v
w.k1=v.length===0},
$S:0}
C.dnY.prototype={
$0(){var w,v,u,t,s,r=null,q=this.a,p=A.a([],x.b)
for(v=J.af(this.b);v.t();){w=v.gC(v)
u=w.a
t=w
s=t.d
t=s==null||s.length===0?t.c:s
s=w.e
J.b6(p,new M.Co(u,t,A.n(s==null?"":s),r,r,r,r,r))}q.fy=p
q.k1=!1},
$S:0}
C.dnZ.prototype={
$0(){return this.a.k1=!1},
$S:0}
C.dpz.prototype={
$0(){var w=this.a
w.fr=null
w.fy=D.ze
w.k1=!1
w.ay=""},
$S:0}
C.dpA.prototype={
$0(){var w=this.a
w.dy=null
w.fx=D.FW
w.fy=D.ze
w.k1=!1
w.ay=""},
$S:0}
C.dpB.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.dpm.prototype={
$0(){return this.a.k3=!0},
$S:0}
C.dpn.prototype={
$0(){var w=this.a,v=A.c8(w.f,x.N,x.m),u=this.b,t=u.d
J.bn(v,t,u)
J.bn(v,t+"|"+u.b,u)
w.f=v
if(this.c&&w.r!=null){v=w.r
v.toString
w.r=v+1}},
$S:0}
C.dpo.prototype={
$0(){return this.a.k3=!1},
$S:0}
C.do_.prototype={
$0(){return this.a.k3=!0},
$S:0}
C.do0.prototype={
$0(){var w,v,u,t,s,r=this.a,q=A.c8(r.f,x.N,x.m)
for(u=this.b,t=J.d0(u),s=t.gT(u);s.t();){w=s.gC(s)
J.bn(q,w.d,w)}for(u=t.gT(u);u.t();){v=u.gC(u)
J.bn(q,v.d+"|"+v.b,v)}r.f=q},
$S:0}
C.do1.prototype={
$1(d){return d.b===this.a.a.b},
$S:z+0}
C.do2.prototype={
$0(){return J.ek(this.a)},
$S:z+30}
C.do3.prototype={
$0(){return this.a.k3=!1},
$S:0}
C.do4.prototype={
$1(d){return new C.Mr(this.a.a,null)},
$S:z+9}
C.do5.prototype={
$0(){return this.a.cy=this.b},
$S:0}
C.doB.prototype={
$1(d){return d.a==="mapa_mental"},
$S:581}
C.doC.prototype={
$1(d){return d.a!=="mapa_mental"},
$S:581}
C.doD.prototype={
$1(d){var w,v,u,t,s,r=this,q=null,p=x.p,o=r.a,n=r.b,m=r.c
n=A.a([A.aQ(A.v(q,q,B.h,q,q,new A.t(B.f.j(0.18),q,q,A.q(999),q,q,B.l),q,6,q,q,q,q,q,48),q,q,q),B.J,A.G(A.a([D.bb4,A.be(q,q,q,q,B6.EV,q,q,new C.doA(d),q,q,q,"Fechar",q)],p),B.i,q,B.d,B.e,0,q),B.a8,o.aAk(d,n,0,!0,m.k(0,n.a)),B.J,D.enE,B.Z],p)
for(w=A.h4(r.d,0,x.dr),v=J.af(w.a),w=w.b,u=new A.fR(v,w);u.t();){t=u.c
t=t>=0?new A.W(w+t,v.gC(v)):A.ay(A.d7())
s=t.b
B.c.v(n,A.a([o.aAk(d,s,t.a+1,!1,m.k(0,s.a)),B.Z],p))}return A.cp(!0,A.v(q,A.dp(A.w(n,B.as,q,B.d,B.e,0,B.j),q,B.E,q,q,q,q,!1,B.C),B.h,q,q,D.aKY,q,q,q,B.f5,BE.DR,q,q,q),B.W,!1)},
$S:59}
C.doA.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
C.dol.prototype={
$0(){A.ag(this.a,!1).aK(this.b.a)
return null},
$S:0}
C.dp4.prototype={
$1(d){var w=null
return A.cp(!0,A.v(w,A.w(A.a([A.v(w,D.bym,B.h,w,w,new A.t(B.bU.j(0.16),w,A.ai(B.bU.j(0.4),1),w,w,w,B.ag),w,58,w,w,w,w,w,58),B.a8,D.euM,B.M,D.emg,B.bx,A.cE(AJ.ayH,w,new C.dp3(d),A.c1(B.bU,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),B.i,w,B.d,B.F,0,B.j),B.h,w,w,D.aLi,w,w,w,B.f5,D.b8u,w,w,w),B.W,!1)},
$S:59}
C.dp3.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
C.dpC.prototype={
$2(d,e){if(!d)this.a.aI3()},
$S:214}
C.dpp.prototype={
$1(d){var w=null
return A.aQ(new A.b8(D.Xr,d,w),w,w,w)},
$S:355}
C.dpq.prototype={
$0(){var w,v=this.a
if(v.id)v=D.dlb
else{w=v.ok
v=w!=null&&this.b.length===0?v.a1o(w,v.gbGQ()):v.bxg(this.b)}return v},
$S:114}
C.dp5.prototype={
$1(d){return E.dF(d.x)===E.dF(this.a.a)},
$S:z+1}
C.dp6.prototype={
$0(){var w=this.a.a,v=E.dF(w)
return new C.iM("materia:"+A.a4(v," ","-"),w,"materias","Tema \xb7 "+this.b.a,"Mat\xe9ria jur\xeddica brasileira: "+w+".","","","",w)},
$S:z+4}
C.doL.prototype={
$3(d,e,f){return D.b_n},
$S:71}
C.doc.prototype={
$0(){return this.a.BM("favoritos")},
$S:0}
C.dod.prototype={
$0(){return this.a.BM("recentes")},
$S:0}
C.doe.prototype={
$0(){return this.a.BM("sugeridos")},
$S:0}
C.dof.prototype={
$0(){return this.a.BM("sobre")},
$S:0}
C.doh.prototype={
$1(d){var w=this.a
return w.l(new C.dog(w,d))},
$S:3}
C.dog.prototype={
$0(){var w=this.a
w.ax=this.b
w.ch=30},
$S:0}
C.doi.prototype={
$0(){this.a.cn(0,B.bO)
this.b.$1("")},
$S:0}
C.dp8.prototype={
$2(d,e){return B.U},
$S:11}
C.dp7.prototype={
$2(d,e){return this.a.blV(this.b[e],e)},
$S:27}
C.dok.prototype={
$0(){return this.a.tS(this.b)},
$S:0}
C.doj.prototype={
$0(){var w=this.b
return this.a.ajN(w.a,w,w.b)},
$S:0}
C.doG.prototype={
$2(d,e){var w=null,v=e.b>=640?3:2,u=this.a,t=u.c
t.toString
t=A.bO(t,B.bq)
t=t==null?w:t.gbV()
return A.ol(w,B.E,new A.kX(v,10,10,1,68*(t==null?B.aM:t).b0(0,10)/10),new C.doF(u),11,w,w,B.d6,!0)},
$S:152}
C.doF.prototype={
$2(d,e){var w,v,u=null,t=D.c8d[e],s=this.a,r=t.a,q=s.a2U(r).length,p=A.q(16),o=A.q(16),n=A.ai(B.f.j(0.1),1),m=A.an(t.b,t.c,u,u,u,20),l=D.GY.h(0,r)
l.toString
l=A.d(l,u,1,u,u,!1,Ba.ws,u,u,u)
w=""+q
if(r==="sumulas")w+=" temas"
else{v=q===1?"lei":"leis"
v=w+" "+v
w=v}v=x.p
return A.b4(!1,B.H,!0,u,A.aG(!1,p,!0,A.v(u,A.G(A.a([m,B.ae,A.a1(A.w(A.a([new A.cN(B.aU,B.a2,B.h,l,u),A.d(w,u,1,u,u,u,N.AZ,u,u,u)],v),B.n,u,B.ap,B.e,0,B.j),1),A.an(B.c3,B.f.j(0.42),u,u,u,15)],v),B.i,u,B.d,B.e,0,u),B.h,u,u,new A.t(B.y,u,n,o,u,u,B.l),u,u,u,u,Ao.N7,u,u,u),u,!0,u,u,u,u,new A.z("mapas-explorar-"+r,x.O),u,u,u,u,u,u,new C.doE(s,t),u,u,u,u,u,u,u),B.h,B.K,0,u,u,u,u,u,B.T)},
$S:72}
C.doE.prototype={
$0(){return this.a.ZC(this.b)},
$S:0}
C.dnN.prototype={
$0(){return this.a.as=this.b.a},
$S:0}
C.dnO.prototype={
$1(d){var w=this
return new A.lC(new C.dnM(w.a,w.b,w.c,w.d,w.e,w.f,w.r),null)},
$S:80}
C.dnM.prototype={
$2(d,e){var w=this,v=w.c,u=w.a
return A.XC(new C.dnL(u,w.b,w.d,w.e,v,w.f,d,w.r,e,C.ew0(v,u.a)),!1,0.9,null,0.9,0.5)},
$S:1576}
C.dnL.prototype={
$2(d,e){var w=this,v=null,u=w.c,t=w.d,s=w.e,r=x.p
r=A.a([B.Z,A.v(v,v,B.h,v,v,new A.t(B.f.j(0.28),v,v,A.q(999),v,v,B.l),v,5,v,v,v,v,v,44),new A.B(D.b7F,A.G(A.a([new A.aa(42,42,A.an(u.b,u.c,D.fi7,v,v,28),v),B.U,A.a1(A.w(A.a([A.d(t,v,v,v,v,v,X.cK,v,v,v),A.d(""+s.length+" "+w.f+" no cat\xe1logo",v,v,v,v,v,B.by,v,v,v)],r),B.n,v,B.d,B.e,0,B.j),1),A.be(v,v,v,v,AW.ew,v,D.fkr,new C.dnH(w.r),v,v,v,"Fechar",v)],r),B.i,v,B.d,B.e,0,v),v)],r)
if(s.length>8){u=w.a
r.push(new A.B(D.b7Q,w.b.ajO(w.w,"Pesquisar em "+t+"...",new C.dnI(u,w.x),u.a),v))}u=w.y
t=u.length
s=w.b
r.push(A.a1(t===0?s.a1n("Nenhuma lei nesta categoria com esse termo."):A7.fZ(!0,v,e,new C.dnJ(s,u),t,v,D.b7P,v,v,B.C,new C.dnK(),!1),1))
return A.w(r,B.i,v,B.d,B.e,0,B.j)},
$S:1577}
C.dnH.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
C.dnI.prototype={
$1(d){return this.b.$1(new C.dnG(this.a,d))},
$S:3}
C.dnG.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.dnK.prototype={
$2(d,e){return O.f9},
$S:11}
C.dnJ.prototype={
$2(d,e){return this.a.bFY(this.b[e],e)},
$S:27}
C.doR.prototype={
$1(d){var w,v
if(d.b.b){w=d.a
v=this.a.a
w=w===v||B.b.R(w,v+"#")}else w=!1
return w},
$S:z+25}
C.doT.prototype={
$0(){var w=this.a,v=w.c
v.toString
A.ag(v,!1).aK(null)
w.tS(this.b)},
$S:0}
C.doS.prototype={
$0(){var w=this.b
return this.a.ajN(w.a,w,w.b)},
$S:0}
C.doO.prototype={
$0(){return this.a.tS(this.b)},
$S:0}
C.dpa.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=this,o=null,n=e.b
if(n>=1024){w=p.b
v=w.length
return A.ol(o,B.E,new A.kX(n>=1280?3:2,12,12,1,70),new C.dp9(p.a,w),v,o,o,B.d6,!0)}n=A.q(16)
w=A.ai(B.f.j(0.1),1)
v=x.p
u=A.a([],v)
for(t=p.b,s=p.a,r=0;r<t.length;++r){q=A.a([],v)
if(r>0)q.push(new A.it(1,1,o,o,B.f.j(0.1),o))
q.push(s.aHG(t[r],r))
B.c.v(u,q)}return A.v(o,A.b4(!1,B.H,!0,o,A.w(u,B.i,o,B.d,B.e,0,B.j),B.h,B.y,0,o,o,o,o,o,B.T),B.a1,o,o,new A.t(B.y,o,w,n,o,o,B.l),o,o,o,o,o,o,o,o)},
$S:1578}
C.dp9.prototype={
$2(d,e){var w=null
return A.b4(!1,B.H,!0,A.q(16),this.a.aHG(this.b[e],e),B.a1,B.y,0,w,w,w,w,w,B.T)},
$S:72}
C.doJ.prototype={
$2(d,e){var w,v=e.b
if(v>=1200)w=6
else if(v>=960)w=5
else{if(v>=720)v=4
else v=v>=520?3:2
w=v}v=this.b
return A.ol(null,B.E,new A.kX(w,11,11,1,132),new C.doI(this.a,v,this.c),v.length,null,null,B.d6,!0)},
$S:152}
C.doI.prototype={
$2(d,e){return this.a.bn1(this.b[e],e,this.c)},
$S:27}
C.doK.prototype={
$0(){var w=this.a
return w.l(new C.doH(w))},
$S:0}
C.doH.prototype={
$0(){return this.a.ch+=30},
$S:0}
C.doz.prototype={
$0(){var w=this.b
if(w==null)w=this.a.gbWk()
return w.$1(this.c)},
$S:0}
C.doy.prototype={
$0(){var w=this.b
return this.a.ajN(w.a,w,w.b)},
$S:0}
C.dpu.prototype={
$1(d){return d.a===B.c.gN(this.a)},
$S:z+1}
C.dpv.prototype={
$0(){return this.a},
$S:z+4}
C.dpw.prototype={
$1(d){return d.a===B.c.gam(this.a)},
$S:z+26}
C.dpx.prototype={
$1(d){return E.dF(d.x)===E.dF(this.a.x)},
$S:z+1}
C.dpy.prototype={
$0(){return this.a},
$S:z+4}
C.dnD.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.dnE.prototype={
$1(d){var w=null,v=this.b,u=x.p,t=A.v(w,A.G(A.a([new A.dQ(new C.dnC(d),"Voltar",w),B.cd,A.d(this.c.toUpperCase(),w,w,w,w,w,D.e71,w,w,w)],u),B.i,w,B.d,B.e,0,w),B.h,w,w,D.aKK,w,w,w,w,D.b79,w,w,w),s=this.a
return A.bE(w,B.L,A.cp(!0,A.w(A.a([t,A.a1(A.dp(v==="sobre"?s.bU8():s.bGa(v,d),w,B.E,w,D.b7b,w,w,!1,B.C),1)],u),B.i,w,B.d,B.e,0,B.j),B.W,!0),w,w,new A.z("mapas-atalho-tela-"+v,x.O))},
$S:200}
C.dnC.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
C.dnF.prototype={
$0(){return this.a.at="todos"},
$S:0}
C.doY.prototype={
$1(d){A.ag(this.b,!1).aK(null)
this.a.tS(d)},
$S:z+27}
C.dox.prototype={
$0(){var w=0,v=A.m(x.H),u=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:A.ag(u.b,!1).aK(null)
w=2
return A.b(u.a.NR(u.c),$async$$0)
case 2:return A.k(null,v)}})
return A.l($async$$0,v)},
$S:2}
C.dnP.prototype={
$1(d){return d.a===this.a},
$S:z+1}
C.dpk.prototype={
$1(d){var w
switch(d){case"ambar":w=B.ar
break
case"verde":w=B.bw
break
case"violeta":w=B.cF
break
default:w=B.bU
break}return w},
$S:1579}
C.dpl.prototype={
$1(d){var w
switch(d){case"infografico":w=A3.jC
break
case"fluxograma":w=Q.im
break
case"diagrama":w=B.fX
break
default:w=B.fW
break}return w},
$S:1580}
C.dpt.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=e.b,p=B.k.K(q-this.b*2,0,1400),o=(q-p)/2
q=this.a
w=this.c
v=w.c
u=v==="materias"
if(u){t=q.fr
t=t==null?"Pesquisar t\xf3pico da mat\xe9ria...":"Pesquisar subtema de "+t.a+"..."}else t="Pesquisar artigo (ex: 121, homic\xeddio...)"
s=x.p
t=A.w(A.a([q.ajO(q.p2,t,new C.dps(q),q.ay),B.J],s),B.as,r,B.d,B.e,0,B.j)
if(q.k1)q=D.dW_
else if(u&&q.fr==null)q=new G.dk(q.bGg(w),r)
else if(u)q=new G.dk(q.bGe(w),r)
else if(v==="sumulas"||v==="jurisprudencia"){q=A.q(18)
v=A.ai(B.d1,1)
q=new G.dk(A.v(r,A.w(A.a([D.btV,B.z,A.d(w.b,r,r,r,r,r,X.cK,r,r,r),B.dL,A.d(w.d,r,r,r,r,r,A6.AQ,r,r,r),B.z,D.etN],s),B.n,r,B.d,B.e,0,B.j),B.h,r,r,new A.t(B.y,r,v,q,r,r,B.l),r,r,r,r,B.ee,r,r,r),r)}else q=q.bU4(w,p)
return G.oh(r,r,r,r,A.a([new A.iE(new A.P(o,16,o,0),new G.dk(t,r),r),new A.iE(new A.P(o,0,o,0),q,r),D.dW3],s))},
$S:z+28}
C.dps.prototype={
$1(d){var w=this.a
return w.l(new C.dpr(w,d))},
$S:3}
C.dpr.prototype={
$0(){var w=this.a
w.ay=this.b
w.CW=60},
$S:0}
C.dp_.prototype={
$2(d,e){return B.b.ac(d.b.a,e.b.a)},
$S:z+29}
C.dp0.prototype={
$0(){return this.a.ZG(this.b)},
$S:0}
C.doX.prototype={
$0(){return this.a.O0(this.b)},
$S:0}
C.doW.prototype={
$0(){var w=this,v=w.d.a
return w.a.bGN(w.b,w.c,v,v)},
$S:0}
C.doZ.prototype={
$3(d,e,f){return A.f2(f,new A.x(72*(1-e),0))},
$S:52}
C.doU.prototype={
$0(){var w=this,v=w.d.b
return w.a.bGP(w.b,w.c,v,v,w.e.a)},
$S:0}
C.doV.prototype={
$0(){var w=this
return w.a.aNy(w.b,"tema",w.c.b,w.d.a)},
$S:0}
C.do6.prototype={
$4(d,e,f,g){var w=null,v=this.a,u=v.cx===d,t=u?B.bU:B.K,s=A.q(999),r=A.q(999),q=A.an(e,u?B.f:B.a6,w,w,w,16),p=A.d(f,w,1,w,w,w,A.ae(w,w,u?B.f:B.a6,w,w,w,w,w,w,w,w,13,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),o=u?B.f.j(0.22):B.f.j(0.07),n=A.q(999),m=E.vT(g)
return A.a1(A.b5(w,!0,w,A.b4(!1,B.H,!0,s,A.aG(!1,r,!0,A.v(B.v,new A.cN(B.aU,B.v,B.h,A.G(A.a([q,B.aW,p,B.aW,A.v(w,A.d(m,w,w,w,w,w,A.ae(w,w,u?B.f:B.a6,w,w,w,w,w,w,w,w,11,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,w,w,new A.t(o,w,w,n,w,w,B.l),w,w,w,w,AY.yv,w,w,w)],x.p),B.i,w,B.d,B.F,0,w),w),B.h,w,Al.oD,w,w,w,w,w,Ap.NC,w,w,w),w,!0,w,w,w,w,new A.z("mapas-aba-artigos-"+d,x.O),w,w,w,w,w,w,new C.do8(v,d),w,w,w,w,w,w,w),B.h,t,0,w,w,w,w,w,B.T),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,f+", "+g,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,w,B.S,w),1)},
$S:1581}
C.do8.prototype={
$0(){var w=this.a
return w.l(new C.do7(w,this.b))},
$S:0}
C.do7.prototype={
$0(){var w=this.a
w.cx=this.b
w.CW=60},
$S:0}
C.dpc.prototype={
$1(d){var w,v=this.a
if(v.length===0)return!0
w=d.r
return B.b.k(w.length!==0?w:E.dF("art "+d.b+" "+d.d+" "+d.c),v)},
$S:z+2}
C.dpd.prototype={
$1(d){return B.c.k(this.a.w,C.Vq(this.b,d.b,"artigo"))},
$S:z+2}
C.dpe.prototype={
$1(d){var w=J.r(this.a.ga3n(),C.Vq(this.b,d.b,"artigo"))
return(w==null?null:w.b)===!0},
$S:z+2}
C.dpf.prototype={
$1(d){var w=J.r(this.a.ga3n(),C.Vq(this.b,d.b,"artigo"))
return(w==null?null:w.b)===!0},
$S:z+2}
C.dpg.prototype={
$0(){return this.a.ZG(this.b)},
$S:0}
C.dph.prototype={
$1(d){return B.b.p(d.c).length!==0},
$S:z+2}
C.dpi.prototype={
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
p=A.q(10)
p=A.v(j,D.bzN,B.h,j,j,new A.t(r,j,A.ai(B.bU.j(0.35),1),p,j,j,B.l),j,34,j,j,j,j,j,34)
r=x.p
o=A.a([],r)
if(q.length!==0)o.push(A.d(q,j,j,j,j,j,U.mW,j,j,j))
o.push(A.d(s,j,j,j,j,j,B.awY,j,j,j))
o=A.a1(A.w(o,B.n,j,B.d,B.e,0,B.j),1)
n=B.f.j(0.07)
m=A.q(999)
l=A.ai(B.d1,1)
return new A.B(D.b93,A.G(A.a([p,B.ae,o,B.N,A.v(j,A.d(u===1?"1 artigo":""+u+" artigos",j,j,j,j,j,AH.ayb,j,j,j),B.h,j,j,new A.t(n,j,l,m,j,j,B.l),j,j,j,j,B.hd,j,j,j)],r),B.n,j,B.d,B.e,0,j),new A.z("mapas-capitulo-"+v,x.O))}return new A.B(K.MZ,k.b.bGS(k.e,g,k.a.a,k.f),j)},
$S:27}
C.dpj.prototype={
$0(){var w=this.a
return w.l(new C.dpb(w))},
$S:0}
C.dpb.prototype={
$0(){return this.a.CW+=100},
$S:0}
C.doP.prototype={
$0(){var w=this,v=w.c,u=w.d
return w.a.bGO(w.b,u,v,v.b+" \xb7 Art. "+u,w.e.f)},
$S:0}
C.doQ.prototype={
$0(){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:q=t.b
w=q.length===0&&t.c==null?3:4
break
case 3:w=5
return A.b(C.dYf(t.d.a),$async$$0)
case 5:s=e
r=A.V("\\s+",!0,!1,!1,!1)
q=B.b.p(A.a4(s,r," "))
case 4:s=t.a
if(s.c==null){w=1
break}r=q.length
r=r===0?"":"Texto do artigo: "+B.b.Z(q,0,B.m.K(r,0,1800))
w=6
return A.b(s.bU9(r,t.e,"artigo",t.f),$async$$0)
case 6:case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:2}
C.dMK.prototype={
$0(){var w=this.a,v=J.r(this.b,w.a.c.d)
return w.Q=(v==null?null:v.b)===!0},
$S:0}
C.dMI.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.dN2.prototype={
$1(d){return d.a===this.a.r},
$S:z+11}
C.dN6.prototype={
$1(d){return d.a===this.a},
$S:z+11}
C.dN7.prototype={
$0(){var w=this.a
w.r=this.b
w.w=!0
w.y=w.x=!1},
$S:0}
C.dN8.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.dN9.prototype={
$0(){var w=this.a
w.r=-2
w.x=w.w=!1
w.y=!0},
$S:0}
C.dMJ.prototype={
$0(){var w=this.a
w.w=!1
w.x=!0},
$S:0}
C.dMW.prototype={
$0(){var w=this.a
w.r=this.b
w.x=!0
w.y=!1},
$S:0}
C.dMY.prototype={
$0(){var w=this.a
w.r=-2
w.y=w.x=w.w=!1},
$S:0}
C.dMX.prototype={
$1(d){return J.cL(d,x.N,x.z)},
$S:45}
C.dN5.prototype={
$1(d){return d.length!==0},
$S:1}
C.dN4.prototype={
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
$S:20}
C.dN1.prototype={
$0(){this.a.Og()
return null},
$S:0}
C.dMZ.prototype={
$0(){var w=this.a
w.yQ(w.gakL()-1)
return null},
$S:0}
C.dN_.prototype={
$0(){var w=this.a
w.yQ(w.gakL()+1)
return null},
$S:0}
C.dN0.prototype={
$0(){this.a.S6()
return null},
$S:0}
C.dNa.prototype={
$0(){this.a.PG(this.b)
return null},
$S:0}
C.dNb.prototype={
$0(){var w=$.t0(),v=this.a,u=v.aOF()
return w.hF(0,A8.tN(null,null,C.b6S(v.geN()),u))},
$S:0}
C.dNc.prototype={
$0(){return this.a.Qf(this.b,this.c.a[0])},
$S:0}
C.dNd.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
C.dNe.prototype={
$0(){this.a.PG(this.b)
return null},
$S:0}
C.dMV.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([],m)
for(w=this.b,v=this.a,u=this.c,t=0;t<w;t+=v){s=A.a([],m)
if(t>0)s.push(B.z)
r=A.a([],m)
for(q=0;q<v;++q){p=A.a([],m)
if(q>0)p.push(B.U)
o=t+q
p.push(new A.aN(1,B.O,o<w?u.$2(d,o):B.ba,n))
B.c.v(r,p)}s.push(new A.q5(A.G(r,B.as,n,B.d,B.e,0,n),n))
B.c.v(l,s)}return A.w(l,B.as,n,B.d,B.e,0,B.j)},
$S:109}
C.dMQ.prototype={
$1(d){var w,v=this.a,u=v.geN(),t=C.b6S(v.geN()),s=v.vM("ramos"),r=C.e4(v.geN().r.h(0,"personagem")),q=C.e4(v.geN().r.h(0,"selo")),p=v.gakH()&&v.r!==-2?v.r:null,o=v.f
switch(v.geN().b){case"infografico":w="INFOGRAFICO"
break
case"fluxograma":w="FLUXOGRAMA"
break
case"diagrama":w="DIAGRAMA"
break
default:w="MAPA MENTAL"
break}return new C.am_(u.f,t,this.b,s,r,q,new C.dMR(v),w,d,p,o,null)},
$S:355}
C.dMR.prototype={
$2(d,e){var w=this.a,v=J.Q(e)
return w.agZ(d,C.e4(v.h(e,"titulo")),w.aOI(v.h(e,"itens")),C.e4(v.h(e,"nota")),D.d4,C.Vy(e),C.e3M(e))},
$S:1582}
C.dMN.prototype={
$1(d){var w=A.V("^0(\\s|$)",!0,!1,!1,!1),v=C.e4(J.r(d,"destaque"))
return!w.b.test(v)},
$S:16}
C.dMO.prototype={
$2(d,e){var w,v,u=e.b
if(u>=900)w=3
else w=u>=560?2:1
u=this.a
v=this.b
return u.aFk(w,new C.dMM(u,v,this.c),v.length)},
$S:107}
C.dMM.prototype={
$2(d,e){var w=this.b
return this.a.bn_(d,e+1,C.e4(J.r(w[e],"titulo")),C.e4(J.r(w[e],"texto")),this.c,C.e4(J.r(w[e],"destaque")))},
$S:27}
C.dMP.prototype={
$2(d,e){var w=this.a,v=this.b
return w.bGU(d,e+1,C.e4(J.r(v[e],"titulo")),w.aOI(J.r(v[e],"itens")),C.e4(J.r(v[e],"nota")),this.c)},
$S:27}
C.dMU.prototype={
$3(d,e,f){return A.fp(A.f2(f,new A.x(0,16*(1-e))),null,e)},
$S:91}
C.dN3.prototype={
$0(){var w=this,v=w.c,u=w.d,t=x.N,s=x.z
return w.a.agZ(w.b,v,u,w.e,w.f,C.Vy(A.a7(["titulo",v,"itens",u],t,s)),C.e3M(A.a7(["titulo",v,"itens",u],t,s)))},
$S:0}
C.dMT.prototype={
$1(d){var w,v,u,t=this,s=null,r=A.ad(d,B.Y,x.w).w,q=x.p,p=A.G(A.a([AP.od,A.a1(A.aQ(A.v(s,s,B.h,s,s,new A.t(D.de.j(0.25),s,s,A.q(999),s,s,B.l),s,6,s,s,s,s,s,48),s,s,s),1),AO.yt(B.lc,B.hC,D.fii,new C.dMS(d),A.ik(s,D.de,s,s,s,s,s,s,s,B.f,s,s,s,s,s,s,s,s,s,s),"Fechar")],q),B.i,s,B.d,B.e,0,s),o=A.a([],q),n=t.a
if(n.length!==0)B.c.v(o,A.a([A.d(n,s,s,s,s,s,D.edZ,s,s,s),B.M],q))
o.push(A.d(t.b,s,s,s,s,s,D.e6X,s,s,s))
n=t.c
if(n.length!==0)B.c.v(o,A.a([B.M,A.d(n,s,s,s,s,s,D.edd,s,s,s)],q))
o.push(B.J)
for(n=t.d,w=n.length,v=0;v<n.length;n.length===w||(0,A.K)(n),++v){u=n[v]
B.c.v(o,A.a([A.G(A.a([new A.B(Aj.iS,A.v(s,s,B.h,s,s,new A.t(D.d4,s,s,s,s,s,B.ag),s,7,s,s,s,s,s,7),s),B9.q0,new A.aN(1,B.O,A.d(u,s,s,s,s,s,D.e3V,s,s,s),s)],q),B.n,s,B.d,B.e,0,s),B.Z],q))}n=t.e
if(n.length!==0)B.c.v(o,A.a([D.b45,B.ai,A.d(n,s,s,s,s,s,D.edO,s,s,s)],q))
return A.cp(!0,A.v(s,new A.b8(new A.aF(0,1/0,0,r.a.b*0.88),A.w(A.a([p,B.Z,new A.bS(1,B.aq,A.dp(A.w(o,B.as,s,B.d,B.e,0,B.j),s,B.E,s,s,s,s,!1,B.C),s)],q),B.as,s,B.d,B.F,0,B.j),s),B.h,s,s,D.aLD,s,s,s,B.f5,D.b8s,s,s,s),B.W,!1)},
$S:59}
C.dMS.prototype={
$0(){return A.ag(this.a,!1).cf()},
$S:0}
C.dML.prototype={
$0(){var w=this
return w.a.brF(w.b,w.c,A.a([w.d],x.s),"",w.e)},
$S:0};(function aliases(){var w=C.asb.prototype
w.b8V=w.m
w=C.au3.prototype
w.bbd=w.m
w=C.aua.prototype
w.bbp=w.m})();(function installTearOffs(){var w=a._static_1,v=a.installStaticTearOff,u=a._instance_0u,t=a._instance_1u,s=a.installInstanceTearOff
w(C,"f8H","Vg",3)
w(C,"f8G","ebL",32)
w(C,"f8I","f29",3)
w(C,"edX","e4",3)
w(C,"ewM","eSM",33)
v(C,"f8J",0,null,["$5$categoria$contexto$itemKey$itemLabel$tipo"],["e_C"],23,0)
var r
u(r=C.aky.prototype,"gbZu","bZv",5)
u(r,"gbOK","bOL",5)
t(C.am_.prototype,"gbXk","a66",3)
u(r=C.aqe.prototype,"gbGQ","RD",6)
u(r,"gaI2","aI3",5)
t(r,"gbWk","tS",20)
u(r=C.arH.prototype,"gbgo","a_6",6)
s(r,"gbxe",0,0,function(){return{colunas:B.Ys,construir:B.Ys,total:B.Ys}},["$3$colunas$construir$total"],["aFk"],31,0,0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.bA,[C.dS1,C.dTW,C.dVq,C.dVr,C.dVs,C.dVt,C.dVu,C.dVv,C.dVw,C.dVx,C.dVy,C.dQm,C.e1D,C.e1E,C.e1F,C.e1G,C.dYn,C.dT2,C.dT1,C.e0W,C.e12,C.e0Y,C.e0Z,C.e10,C.e11,C.e1_,C.e0X,C.e_v,C.e_w,C.dR1,C.dQS,C.dQT,C.dQM,C.dQU,C.dR_,C.dQX,C.dQL,C.dQJ,C.dQY,C.dQZ,C.dQR,C.dQW,C.dQV,C.dQH,C.dQN,C.dQF,C.dQI,C.dR0,C.dQP,C.dQQ,C.dQG,C.dQO,C.e3N,C.dXb,C.dXc,C.e29,C.e3T,C.e3U,C.dVR,C.dVS,C.dZG,C.e4V,C.dXK,C.dXL,C.dXm,C.e2q,C.e_Y,C.e5s,C.dY1,C.cio,C.cuP,C.cuO,C.dXH,C.dXD,C.dXE,C.dY2,C.dY3,C.dXA,C.dYL,C.dYM,C.dSE,C.dSF,C.dSG,C.dSH,C.dPk,C.dXO,C.dUR,C.doM,C.dot,C.dou,C.dom,C.don,C.doN,C.do9,C.doa,C.dp1,C.dnU,C.do1,C.do4,C.doB,C.doC,C.doD,C.dp4,C.dpp,C.dp5,C.doL,C.doh,C.dnO,C.dnI,C.doR,C.dpu,C.dpw,C.dpx,C.dnE,C.doY,C.dnP,C.dpk,C.dpl,C.dps,C.doZ,C.do6,C.dpc,C.dpd,C.dpe,C.dpf,C.dph,C.dN2,C.dN6,C.dMX,C.dN5,C.dN4,C.dMQ,C.dMN,C.dMU,C.dMT])
v(A.S,[C.Ij,C.aEu,C.iM,C.pO,C.jc,C.EF,C.aaf,C.Bo])
v(A.cj,[C.dTw,C.c57,C.dJn,C.dJm,C.dL0,C.e4U,C.ccy,C.dLJ,C.cit,C.cuS,C.cuT,C.dSQ,C.dor,C.dpC,C.dp8,C.dp7,C.doG,C.doF,C.dnM,C.dnL,C.dnK,C.dnJ,C.dpa,C.dp9,C.doJ,C.doI,C.dpt,C.dp_,C.dpi,C.dMV,C.dMR,C.dMO,C.dMM,C.dMP])
v(A.T,[C.axt,C.aPV,C.am_,C.a34])
v(A.c3,[C.dQK,C.dVz,C.dXn,C.dXo,C.cip,C.ciq,C.cir,C.cis,C.cuR,C.cuQ,C.dXF,C.dXG,C.dY4,C.dXP,C.dov,C.dow,C.doo,C.dop,C.doq,C.dos,C.dob,C.dp2,C.dnQ,C.dnR,C.dnS,C.dnT,C.dnV,C.dnW,C.dnX,C.dnY,C.dnZ,C.dpz,C.dpA,C.dpB,C.dpm,C.dpn,C.dpo,C.do_,C.do0,C.do2,C.do3,C.do5,C.doA,C.dol,C.dp3,C.dpq,C.dp6,C.doc,C.dod,C.doe,C.dof,C.dog,C.doi,C.dok,C.doj,C.doE,C.dnN,C.dnH,C.dnG,C.doT,C.doS,C.doO,C.doK,C.doH,C.doz,C.doy,C.dpv,C.dpy,C.dnD,C.dnC,C.dnF,C.dox,C.dpr,C.dp0,C.doX,C.doW,C.doU,C.doV,C.do8,C.do7,C.dpg,C.dpj,C.dpb,C.doP,C.doQ,C.dMK,C.dMI,C.dN7,C.dN8,C.dN9,C.dMJ,C.dMW,C.dMY,C.dN1,C.dMZ,C.dN_,C.dN0,C.dNa,C.dNb,C.dNc,C.dNd,C.dNe,C.dN3,C.dMS,C.dML])
v(A.R,[C.aio,C.aqQ,C.a1c,C.akx,C.LD,C.Mr])
v(A.Z,[C.asb,C.au3,C.aua,C.aky,C.aqe,C.arH])
u(C.aNq,C.asb)
u(C.b1W,C.au3)
u(C.b2x,C.aua)
v(A.by,[C.aVh,C.aQW,C.b_n,C.b32])
u(C.aZ0,A.h8)
u(C.aHu,C.aZ0)
u(C.aCT,A.cW)
u(C.all,A.z3)
u(C.aJp,A.k8)
u(C.b_O,A.rj)
w(C.asb,A.ez)
w(C.au3,A.ez)
w(C.aua,A.ez)
w(C.aZ0,A.bM)})()
A.bk(b.typeUniverse,JSON.parse('{"axt":{"T":[],"h":[]},"aio":{"R":[],"h":[]},"aqQ":{"R":[],"h":[]},"a1c":{"R":[],"h":[]},"akx":{"R":[],"h":[]},"Mr":{"R":[],"h":[]},"aNq":{"Z":["aio"]},"b1W":{"Z":["aqQ"]},"b2x":{"Z":["a1c"]},"aVh":{"by":[],"aR":[]},"aQW":{"by":[],"aR":[]},"b_n":{"by":[],"aR":[]},"aPV":{"T":[],"h":[]},"b32":{"by":[],"aR":[]},"aky":{"Z":["akx"]},"am_":{"T":[],"h":[]},"Bo":{"bF":[]},"LD":{"R":[],"h":[]},"aqe":{"Z":["LD"]},"a34":{"T":[],"h":[]},"arH":{"Z":["Mr"]},"aHu":{"h8":[],"bM":["h8","tP"],"az":[],"cg":[],"bM.1":"tP","bM.0":"h8"},"aCT":{"cW":[],"c6":[],"h":[]},"all":{"ax":[],"d2":["ax"],"az":[],"cg":[]},"aJp":{"k8":[],"c6":[],"h":[]},"b_O":{"dY":[],"dJ":[],"A":[]}}'))
var y={e:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",j:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",f:"N\xe3o foi poss\xedvel carregar o cat\xe1logo de mapas agora.",o:"id, tipo, categoria, item_key, item_label, titulo, conteudo, fonte, views, created_at"}
var x=(function rtii(){var w=A.D
return{c:w("fl<F?>"),l:w("a5<c,c>"),M:w("c0<c>"),x:w("mk"),E:w("k6"),dk:w("dJ"),Z:w("aaf"),eS:w("iW<Z<R>>"),L:w("iM"),I:w("o<pO>"),gF:w("o<Ij>"),V:w("o<bv>"),W:w("o<F>"),cY:w("o<a6<L<jc>>>"),G:w("o<a6<S?>>"),fG:w("o<a6<~>>"),o:w("o<iW<Z<R>>>"),R:w("o<fS>"),A:w("o<iM>"),F:w("o<EF>"),ef:w("o<L<+(c,p,C,O)>>"),t:w("o<U<c,@>>"),gr:w("o<dI>"),J:w("o<+(c,c)>"),ek:w("o<+(p,c)>"),ar:w("o<+(p,Co)>"),gP:w("o<+(p,px)>"),f0:w("o<+(c?,pO?)>"),cA:w("o<+(c,p,C,O)>"),dP:w("o<+(c,p,C,p)>"),T:w("o<+(c,c,c,F,ah)>"),hc:w("o<+altura,coluna,pagina,x,yTopo(O,p,p,O,O)>"),g5:w("o<eY>"),s:w("o<c>"),fA:w("o<eB>"),b:w("o<Co>"),_:w("o<px>"),B:w("o<jc>"),p:w("o<h>"),fH:w("o<qA>"),f7:w("o<C>"),n:w("o<O>"),X:w("o<p>"),d4:w("o<c?>"),C:w("ch<Z<R>>"),fj:w("L<lO>"),Q:w("L<pO>"),d:w("L<iM>"),D:w("L<U<c,@>>"),h:w("L<c>"),v:w("L<jc>"),j:w("L<@>"),e1:w("b1<c,@>"),aw:w("b1<c,U<c,@>>"),dr:w("b1<c,+(c,c,F,ah)>"),bQ:w("U<c,fD>"),P:w("U<c,@>"),f:w("U<@,@>"),bZ:w("U<c,U<c,@>>"),e:w("ab<c,c>"),cM:w("ab<p,c>"),bY:w("ab<+(p,c),c>"),w:w("dd"),a:w("bC"),K:w("S"),fu:w("h8"),cq:w("cu<c>"),r:w("x0"),y:w("tP"),g:w("x1"),N:w("c"),dJ:w("aM<x>"),Y:w("aM<O>"),O:w("z<c>"),ac:w("z<p>"),m:w("jc"),cc:w("X<c>"),U:w("X<jc>"),eJ:w("ed<c>"),cQ:w("all"),q:w("fE"),cJ:w("C"),i:w("O"),z:w("@"),S:w("p"),k:w("S?"),cB:w("h8?(h8)"),u:w("jc?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.WJ=new A.ev(0.5,0)
D.aCH=new A.fl(H.jl,A.D("fl<F>"))
D.aCI=new A.fl(H.jl,x.c)
D.aCK=new A.fl(B.bU,x.c)
D.aI2=new A.aB(B.aD,B.eT,B.eT,B.eT)
D.aIe=new A.aB(B.aD,B.aD,B.pR,B.pR)
D.aIg=new A.aB(B.l2,B.l2,B.aD,B.aD)
D.Xd=new A.av(R.jm,1,B.B,-1)
D.d4=new A.F(1,0,0.3568627450980392,1,B.p)
D.aIC=new A.av(D.d4,1.4,B.B,-1)
D.de=new A.F(1,0.023529411764705882,0.16470588235294117,0.3686274509803922,B.p)
D.aIE=new A.av(D.de,1.4,B.B,-1)
D.KG=new A.aF(26,26,36,36)
D.aJ5=new A.aF(0,340,0,1/0)
D.aJ6=new A.aF(36,36,36,36)
D.Xr=new A.aF(0,1400,0,1/0)
D.aJL=new A.aF(30,1/0,30,1/0)
D.aVN=new A.F(1,0.03529411764705882,0.00784313725490196,0.0784313725490196,B.p)
D.aJT=new A.t(D.aVN,null,null,B.fr,null,null,B.l)
D.aY7=new A.F(1,0.07058823529411765,0.0196078431372549,0.1411764705882353,B.p)
D.aKK=new A.t(D.aY7,null,K.Xm,null,null,null,B.l)
D.aKT=new A.t(B.f,null,null,null,null,null,B.l)
D.aKY=new A.t(B.y,null,W.tS,B.jY,null,null,B.l)
D.XP=new A.t(B.bU,null,null,null,null,null,B.ag)
D.asI=new A.ao(30,30)
D.aI9=new A.aB(D.asI,D.asI,B.aD,B.aD)
D.aLi=new A.t(B.y,null,W.tS,D.aI9,null,null,B.l)
D.aID=new A.av(D.d4,2,B.B,-1)
D.aIX=new A.br(D.aID,B.A,B.A,B.A)
D.aLD=new A.t(B.f,null,D.aIX,B.jY,null,null,B.l)
D.aTL=new A.F(1,0.7254901960784313,0.7568627450980392,0.8117647058823529,B.p)
D.aU0=new A.F(1,0.8627450980392157,0.9137254901960784,1,B.p)
D.aUa=new A.F(1,0.9254901960784314,0.9333333333333333,0.9490196078431372,B.p)
D.aUy=new A.F(1,0.09019607843137255,0.07450980392156863,0.12156862745098039,B.p)
D.aUR=new A.F(0.2,0.06274509803921569,0.7254901960784313,0.5058823529411764,B.p)
D.aVk=new A.F(1,0.14901960784313725,0.19607843137254902,0.2901960784313726,B.p)
D.aVB=new A.F(1,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.p)
D.aVK=new A.F(1,0.8666666666666667,0.8862745098039215,0.9176470588235294,B.p)
D.aWh=new A.F(1,0.9176470588235294,0.9450980392156862,1,B.p)
D.ZM=new A.F(1,0.13725490196078433,0.14901960784313725,0.17647058823529413,B.p)
D.aWP=new A.F(1,0.6588235294117647,0.058823529411764705,0.18823529411764706,B.p)
D.aWX=new A.F(1,0.09019607843137255,0.09019607843137255,0.10196078431372549,B.p)
D.aXg=new A.F(1,0.788235294117647,0.807843137254902,0.8470588235294118,B.p)
D.aY0=new A.F(1,0.8431372549019608,0.09803921568627451,0.24705882352941178,B.p)
D.aZb=new A.F(1,0.06274509803921569,0.0392156862745098,0.11372549019607843,B.p)
D.aZG=new A.F(1,0.10588235294117647,0.06274509803921569,0.1803921568627451,B.p)
D.aUM=new A.F(1,0.11764705882352941,0.03137254901960784,0.21176470588235294,B.p)
D.b_n=new A.ft(D.aUM,!0,null,null)
D.aSP=new A.ii(3,null,null,null,null,B.bU,null,null,null,null)
D.dV6=new A.aa(62,62,D.aSP,null)
D.ft5=new C.a34("Analisando legisla\xe7\xe3o e doutrina...",null)
D.ft4=new C.a34("Estruturando t\xf3picos e conex\xf5es...",null)
D.ft6=new C.a34("Renderizando material visual...",null)
D.coA=w([D.dV6,B.bx,D.ft5,D.ft4,D.ft6],x.p)
D.b05=new A.ei(B.C,B.d,B.F,B.i,null,B.j,null,0,D.coA,null)
D.aZN=new A.F(1,0.8431372549019608,0.8941176470588236,1,B.p)
D.b45=new A.it(null,null,null,null,D.aZN,null)
D.b4G=new A.aP(16e6)
D.b4J=new A.aP(175e4)
D.b58=new A.aP(68e4)
D.b5a=new A.aP(76e5)
D.b5H=new A.P(0,17,0,17)
D.b6F=new A.P(15,14,15,14)
D.b79=new A.P(16,18,16,14)
D.b7b=new A.P(16,18,16,40)
D.b7F=new A.P(18,14,10,6)
D.b7J=new A.P(18,16,10,16)
D.b7P=new A.P(18,4,18,32)
D.b7Q=new A.P(18,6,18,10)
D.b8s=new A.P(22,10,22,26)
D.b8u=new A.P(22,14,22,26)
D.b93=new A.P(2,14,2,10)
D.b95=new A.P(2,7,2,7)
D.b9m=new A.P(7,5,7,5)
D.b9n=new A.P(7,7,7,7)
D.b9A=new A.P(8,9,8,9)
D.e40=new A.u(!0,D.de,null,null,null,null,12.5,B.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eu_=new A.H("Cena ilustrativa do mapa",null,D.e40,null,null,null,null,null,null,null,null)
D.bag=new A.aN(1,B.O,D.eu_,null)
D.efM=new A.H("Escolha o Formato Visual",null,B.iG,null,null,null,null,null,null,null,null)
D.bb4=new A.aN(1,B.O,D.efM,null)
D.ebz=new A.u(!0,B.eH,null,"PlayfairDisplay",null,null,12,null,B.bG,null,null,null,1.25,null,null,null,null,null,null,null,null,null,A1.PW,null,null,null)
D.eqr=new A.H("Conex\xf5es neurais e esquematizadas.\nFixa\xe7\xe3o visual acelerada.",null,D.ebz,null,null,null,null,null,null,null,null)
D.bbh=new A.aN(1,B.O,D.eqr,null)
D.ett=new A.H("Mapas, em segundos",null,T.dM,null,null,null,B.x,null,2,null,null)
D.eob=new A.H("Busque por mat\xe9ria, c\xf3digo, tema ou subtema",null,A5.Vk,null,null,null,B.x,null,2,null,null)
D.cie=w([D.ett,B.aN,D.eob],x.p)
D.b0b=new A.ei(B.C,B.d,B.e,B.n,null,B.j,null,0,D.cie,null)
D.bbT=new A.aN(1,B.O,D.b0b,null)
D.adf=w([],x.F)
D.bpv=new C.aaf(B.t,B.t,A2.zK,B.t,D.adf)
D.bpw=new C.Bo("A gera\xe7\xe3o precisa da chave p\xfablica e da conta conectada.")
D.bpx=new C.Bo("A fun\xe7\xe3o respondeu sem o mapa.")
D.bpy=new C.Bo("A fun\xe7\xe3o respondeu sem conte\xfado.")
D.bpz=new C.Bo("Entre na sua conta para gerar este mapa.")
D.bqw=new A.ah(58245,"MaterialIcons",!0)
D.a4q=new A.a8(B.c3,18,D.d4,null,null,null)
D.btV=new A.a8(B.cn,34,F.e3,null,null,null)
D.brs=new A.ah(61585,"MaterialIcons",!1)
D.buP=new A.a8(D.brs,26,B.a6,null,null,null)
D.bvq=new A.a8(B.fW,27,F.e3,null,null,null)
D.bw8=new A.a8(B.d5,16,F.e3,null,null,null)
D.aUn=new A.F(1,0.4117647058823529,0.45098039215686275,0.5254901960784314,B.p)
D.a4T=new A.a8(Am.mn,44,D.aUn,null,null,null)
D.bsL=new A.ah(983516,"MaterialIcons",!1)
D.bxz=new A.a8(D.bsL,20,null,null,null,null)
D.bym=new A.a8(B.hf,29,F.e3,null,null,null)
D.byK=new A.a8(Am.mn,17,D.d4,null,null,null)
D.byT=new A.a8(Q.im,18,Z.nb,null,null,null)
D.bzu=new A.a8(Bw.yU,null,null,null,null,null)
D.bzN=new A.a8(B.aV,18,F.e3,null,null,null)
D.bsm=new A.ah(62575,"MaterialIcons",!0)
D.bzQ=new A.a8(D.bsm,18,null,null,null,null)
D.bA2=new A.a8(Ah.a4b,20,null,null,null,null)
D.bAe=new A.a8(B.c3,15,D.d4,null,null,null)
D.bBj=new A.a8(Ah.a4c,20,null,null,null,null)
D.aUb=new A.F(1,1,0.8823529411764706,0.30196078431372547,B.p)
D.cuy=w([D.aUb,H.jl],x.W)
D.c3m=new A.aZ(B.aJ,B.b2,B.P,D.cuy,null,null)
D.aZk=new A.F(1,0.23137254901960785,0.0784313725490196,0.4392156862745098,B.p)
D.aXe=new A.F(1,0.11372549019607843,0.06274509803921569,0.2,B.p)
D.cmC=w([D.aZk,D.aXe],x.W)
D.c3s=new A.aZ(B.aJ,B.b2,B.P,D.cmC,null,null)
D.cOK=w([F.e3,B.CD,Au.LN],x.W)
D.c4I=new A.aZ(B.aQ,B.aY,B.P,D.cOK,null,null)
D.aUl=new A.F(0.25098039215686274,0.043137254901960784,0.12156862745098039,0.22745098039215686,B.p)
D.aMH=new A.bv(0,B.am,D.aUl,B.fB,20)
D.c7t=w([D.aMH],x.V)
D.dJS=new A.aK("constituicoes",B.fw,B.ao)
D.dIR=new A.aK("codigos",B.k9,B.df)
D.dJ5=new A.aK("estatutos",B.bW,B.ar)
D.dJ7=new A.aK("leis_penais",B.eM,B.cx)
D.dHs=new A.aK("sumulas",B.di,B.cF)
D.dHR=new A.aK("oab",B.co,B.h9)
D.dKa=new A.aK("ordinarias",B.fx,B.oZ)
D.dJn=new A.aK("complementares",B.d7,B.ht)
D.dJH=new A.aK("decretos",B.ON,B.k_)
D.dHh=new A.aK("decretos_leis",B.kb,B.fd)
D.dH5=new A.aK("leis_especiais",B.dW,B.cr)
D.c8d=w([D.dJS,D.dIR,D.dJ5,D.dJ7,D.dHs,D.dHR,D.dKa,D.dJn,D.dJH,D.dHh,D.dH5],A.D("o<+(c,ah,F)>"))
D.dLm=new A.eb(["Mapas Mentais","Apresenta as informa\xe7\xf5es organizadas a partir de um n\xfacleo central, irradiando t\xf3picos secund\xe1rios. Foca na hierarquia e conex\xe3o de conceitos-chave.","Use para iniciar estudos de um tema amplo, ter uma vis\xe3o panor\xe2mica e fixar as ramifica\xe7\xf5es de uma mat\xe9ria.",B.bU,B.fW])
D.dLu=new A.eb(["Infogr\xe1ficos","Combina textos curtos, dados e elementos visuais ricos para explicar conceitos, prazos ou estat\xedsticas.","Use para decorar prazos, listas, princ\xedpios e conceitos complexos atrav\xe9s da mem\xf3ria fotogr\xe1fica.",B.ar,A3.jC])
D.dLy=new A.eb(["Fluxogramas","Sequ\xeancias de etapas l\xf3gicas demonstradas com setas e formas geom\xe9tricas, revelando o fluxo de um processo passo a passo.","Use essencialmente para entender processos judiciais, procedimentos administrativos e caminhos legais.",B.bw,Q.im])
D.dLS=new A.eb(["Diagramas","Estruturas gr\xe1ficas para comparar, diferenciar ou classificar elementos e \xe1rvores de classifica\xe7\xe3o.","Use para n\xe3o confundir institutos semelhantes, memorizar exce\xe7\xf5es e cruzar regras conflitantes.",B.cF,B.fX])
D.cje=w([D.dLm,D.dLu,D.dLy,D.dLS],x.T)
D.FA=w([B.bU,B.cq,B.ar,B.bw,B.h9,B.k_,B.fd,B.cF],x.W)
D.dDS=new A.W("Direito Penal","Crime, pena, tipicidade")
D.dCp=new A.W("Direito Civil","Contratos, fam\xedlia, sucess\xf5es")
D.dB4=new A.W("Direito Constitucional","CF/88, direitos fundamentais")
D.dEM=new A.W("Direito Processual Civil","CPC, recursos, senten\xe7a")
D.dCo=new A.W("Direito Processual Penal","CPP, inqu\xe9rito, pris\xf5es")
D.dBo=new A.W("Direito Administrativo","Atos, licita\xe7\xf5es, improbidade")
D.dG3=new A.W("Direito Tribut\xe1rio","Tributos, obriga\xe7\xe3o, lan\xe7amento")
D.dEX=new A.W("Direito do Trabalho","CLT, contrato de trabalho")
D.dFI=new A.W("Direito Empresarial","Sociedades, t\xedtulos, fal\xeancia")
D.dBt=new A.W("Direito do Consumidor","CDC, responsabilidade")
D.dAI=new A.W("Direito Previdenci\xe1rio","Benef\xedcios, custeio")
D.dDW=new A.W("Direito Ambiental","Licenciamento, crimes ambientais")
D.dCc=new A.W("Direito Eleitoral","Elegibilidade, propaganda")
D.dBv=new A.W("Direito Internacional","Tratados, migra\xe7\xe3o")
D.dAD=new A.W("\xc9tica Profissional (OAB)","Estatuto e C\xf3digo de \xc9tica")
D.dGN=new A.W("Teoria Geral do Direito","Fontes, norma, interpreta\xe7\xe3o")
D.cnD=w([D.dDS,D.dCp,D.dB4,D.dEM,D.dCo,D.dBo,D.dG3,D.dEX,D.dFI,D.dBt,D.dAI,D.dDW,D.dCc,D.dBv,D.dAD,D.dGN],x.J)
D.dI7=new A.aK("sumulas-vinculantes","S\xfamulas Vinculantes do STF","Efeito vinculante para todo o Judici\xe1rio")
D.dIX=new A.aK("sumulas-stf","S\xfamulas do STF","Entendimento consolidado do Supremo")
D.dIN=new A.aK("sumulas-stj","S\xfamulas do STJ","Entendimento consolidado do Superior Tribunal de Justi\xe7a")
D.dI_=new A.aK("repercussao-geral","Repercuss\xe3o Geral (STF)","Requisitos, efeitos e processamento")
D.dIl=new A.aK("recursos-repetitivos","Recursos Repetitivos (STJ)","Tema, afeta\xe7\xe3o e suspens\xe3o")
D.dI8=new A.aK("controle-concentrado","Controle Concentrado","ADI, ADC, ADO e ADPF")
D.dHI=new A.aK("habeas-corpus","Habeas Corpus na jurisprud\xeancia","Cabimento e hip\xf3teses firmadas")
D.dJ8=new A.aK("precedentes-obrigatorios","Precedentes Obrigat\xf3rios","Art. 927 do CPC e sua aplica\xe7\xe3o")
D.cqK=w([D.dI7,D.dIX,D.dIN,D.dI_,D.dIl,D.dI8,D.dHI,D.dJ8],A.D("o<+(c,c,c)>"))
D.cu6=w([". ","; ",": "],x.s)
D.dLt=new A.eb(["JUSTI\xc7A",0.04,0,11,F.e3])
D.dLA=new A.eb(["LEI",0.78,0.14,10,H.jl])
D.dLh=new A.eb(["ARTIGO",0.58,0.28,9.5,B.f])
D.dM0=new A.eb(["DOUTRINA",0.1,0.42,9.5,F.e3])
D.dLo=new A.eb(["JURISPRUD\xcaNCIA",0.46,0.56,9,B.f])
D.dLg=new A.eb(["CONSTITUI\xc7\xc3O",0.06,0.7,9,H.jl])
D.dLz=new A.eb(["DIREITO",0.72,0.82,10.5,F.e3])
D.dLR=new A.eb(["PROCESSO",0.34,0.92,9.5,B.f])
D.cw2=w([D.dLt,D.dLA,D.dLh,D.dM0,D.dLo,D.dLg,D.dLz,D.dLR],A.D("o<+(c,O,O,O,F)>"))
D.cyU=w([0,0.5],x.n)
D.zf=w([],x.I)
D.ade=w([],x.A)
D.ze=w([],x.b)
D.FW=w([],x._)
D.FY=w([],x.B)
D.cGC=w(["id,tipo,categoria,item_key,item_label,titulo,fonte,views","id,tipo,item_key,titulo","id,formato,item_key,titulo","id,tipo,chave,titulo","id,tipo,lei_slug,artigo_numero,titulo","id,formato,lei_slug,artigo_numero,titulo"],x.s)
D.cUk=w(["coordenadas","imagem_url","audio_url","personagem","selo"],x.s)
D.df5={mapa_mental:0,infografico:1,fluxograma:2,diagrama:3}
D.asX=new A.da(["Mapa Mental","Para enxergar o tema inteiro e suas ligacoes",F.e3,B.fW])
D.dKJ=new A.da(["Infogr\xe1fico","Para memorizar n\xfameros, prazos e destaques",B.bU,A3.jC])
D.dKZ=new A.da(["Fluxograma","Para decidir passo a passo com Sim ou N\xe3o",F.e3,Q.im])
D.dLa=new A.da(["Diagrama","Para organizar do g\xeanero \xe0s esp\xe9cies",B.bU,B.fX])
D.pN=new A.a5(D.df5,[D.asX,D.dKJ,D.dKZ,D.dLa],A.D("a5<c,+(c,c,F,ah)>"))
D.dfD={"\xe0":0,"\xe1":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe8":5,"\xe9":6,"\xea":7,"\xeb":8,"\xec":9,"\xed":10,"\xee":11,"\xef":12,"\xf2":13,"\xf3":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xf9":18,"\xfa":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23}
D.d2y=new A.a5(D.dfD,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n"],x.l)
D.dfk={materias:0,constituicoes:1,codigos:2,estatutos:3,leis_penais:4,leis_especiais:5,oab:6,ordinarias:7,complementares:8,decretos:9,decretos_leis:10,sumulas:11,previdenciario:12,leis:13,jurisprudencia:14}
D.GY=new A.a5(D.dfk,["Mat\xe9rias","Constitui\xe7\xf5es","C\xf3digos","Estatutos","Leis Penais","Leis Especiais","OAB","Ordin\xe1rias","Complementares","Decretos","Decretos-Leis","S\xfamulas","Previdenci\xe1rio","Leis","Jurisprud\xeancia"],x.l)
D.d6H=new A.a5(B.cI,[],A.D("a5<c,jc>"))
D.anh={vida_fundamental:0,homicidio:1,privilegiado:2,qualificadoras:3,culposo:4,inducao:5,infanticidio:6,aborto:7,pluralidade:8,duas_condutas:9,uma_conduta:10,continuacao:11,fe_moeda_falsa:12,fe_doc_publico:13,fe_doc_particular:14,fe_ideologica:15,fe_certidao:16,fe_uso_identidade:17,fe_veiculo:18,fe_certame:19,honra_introducao:20,honra_calunia_tipo:21,honra_calunia_formas:22,honra_excecao_verdade:23,honra_difamacao:24,honra_injuria_1:25,honra_injuria_2:26,honra_sujeitos:27,honra_aumento:28,honra_excludentes:29,honra_acao_penal:30,cp_art1_legalidade:31,cp_art2_tempo:32}
D.d7r=new A.a5(D.anh,["mapas/personagem-crimes-vida-vida_fundamental.jpg","mapas/personagem-crimes-vida-homicidio.jpg","mapas/personagem-crimes-vida-privilegiado.jpg","mapas/personagem-crimes-vida-qualificadoras.jpg","mapas/personagem-crimes-vida-culposo.jpg","mapas/personagem-crimes-vida-inducao.jpg","mapas/personagem-crimes-vida-infanticidio.jpg","mapas/personagem-crimes-vida-aborto.jpg","mapas/personagem-concurso-crimes-pluralidade.jpg","mapas/personagem-concurso-crimes-duas_condutas.jpg","mapas/personagem-concurso-crimes-uma_conduta.jpg","mapas/personagem-concurso-crimes-continuacao.jpg","mapas/personagem-crimes-fe-publica-moeda_falsa.jpg","mapas/personagem-crimes-fe-publica-doc_publico.jpg","mapas/personagem-crimes-fe-publica-doc_particular.jpg","mapas/personagem-crimes-fe-publica-ideologica.jpg","mapas/personagem-crimes-fe-publica-certidao.jpg","mapas/personagem-crimes-fe-publica-uso_identidade.jpg","mapas/personagem-crimes-fe-publica-veiculo.jpg","mapas/personagem-crimes-fe-publica-certame.jpg","mapas/personagem-crimes-honra-introducao.jpg","mapas/personagem-crimes-honra-calunia_tipo.jpg","mapas/personagem-crimes-honra-calunia_formas.jpg","mapas/personagem-crimes-honra-excecao_verdade.jpg","mapas/personagem-crimes-honra-difamacao.jpg","mapas/personagem-crimes-honra-injuria_1.jpg","mapas/personagem-crimes-honra-injuria_2.jpg","mapas/personagem-crimes-honra-sujeitos.jpg","mapas/personagem-crimes-honra-aumento.jpg","mapas/personagem-crimes-honra-excludentes.jpg","mapas/personagem-crimes-honra-acao_penal.jpg","mapas/personagem-codigo-penal-art1-legalidade.jpg","mapas/personagem-codigo-penal-art2-tempo.jpg"],x.l)
D.amM=new A.a5(D.anh,["5\xba","121","1\xba","2\xba","3\xba","122","123","124","69-71","69","70","71","289","297","298","299","301","304","311","311-A","5\xba,X","138","138","138","139","140","140","142","141","142","144","1\xba","2\xba"],x.l)
D.dgo={"regra do caput":0,"regra central":1,"a regra em duas frases":2,"lista do artigo":3,"paragrafos incisos e desdobramentos":4,"paragrafos e desdobramentos":5,"lista e desdobramentos":6,"como ler este artigo":7,"nao confunda":8,"pegadinhas da banca":9,"pegadinha da banca":10,"destaques para memorizar":11,"rota de decisao":12,"ligacoes e organizacao":13,"ligacao com outro artigo":14,"revisao ativa":15,"palavras chave do mapa":16,atencao:17,localizacao:18,"pena prevista":19,"ajustes excecoes e efeitos":20,"exemplo pratico":21,"dispositivo revogado":22,"dispositivo vetado":23,"o que e":24,"consequencias juridicas":25,"tipo penal":26,consumacao:27,tentativa:28}
D.d80=new A.a5(D.dgo,["IDEIA CENTRAL","IDEIA CENTRAL","IDEIA CENTRAL","ELEMENTOS","DETALHES","DETALHES","DETALHES","ROTA DE LEITURA","ERRO COMUM","ARMADILHA","ARMADILHA","MEMORIZE","SIM OU N\xc3O","CONEX\xd5ES","OUTRO ARTIGO","TESTE-SE","TERMOS","CUIDADO","CONTEXTO","SAN\xc7\xc3O","CONSEQU\xcaNCIAS","NA PR\xc1TICA","FORA DE VIGOR","N\xc3O ENTROU","CONCEITO","EFEITOS","CONDUTA","RESULTADO","N\xc3O CONSUMOU"],x.l)
D.djb=new A.x(0,0.04)
D.bAo=new A.a8(Bn.yG,6,D.d4,null,null,null)
D.dkL=new A.B(Ad.iR,D.bAo,null)
D.b5V=new A.P(0,70,0,70)
D.aSD=new A.ii(null,null,null,null,null,B.bU,null,null,null,null)
D.YM=new A.d1(B.v,null,null,D.aSD,null)
D.dlb=new A.B(D.b5V,D.YM,null)
D.bzi=new A.a8(Bu.pj,24,D.de,null,null,null)
D.Sg=new A.B(B0.N3,D.bzi,null)
D.b5x=new A.P(0,0,2,0)
D.bug=new A.a8(B.dV,20,F.e3,null,null,null)
D.dm8=new A.B(D.b5x,D.bug,null)
D.e2B=new A.u(!0,Y.bF,null,null,null,null,8.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ayy=new A.H("PRONTO",null,D.e2B,null,null,null,null,null,null,null,null)
D.dmt=new A.B(Bd.a1W,D.ayy,null)
D.bwf=new A.a8(Q.im,27,B.bU,null,null,null)
D.dmz=new A.B(Ad.iR,D.bwf,null)
D.cpn=w([B.qE,B.ul,B.K],x.W)
D.c4D=new A.aZ(B.a2,B.aE,B.P,D.cpn,B.dY,null)
D.aLC=new A.t(null,null,null,null,null,D.c4D,B.l)
D.b2E=new A.cb(D.aLC,B.aw,null,null)
D.dyn=new A.dC(0,0,0,0,null,null,D.b2E,null)
D.fuZ=new C.aqQ(null)
D.fi6=new A.z("mapas-termos-juridicos-subindo",x.O)
D.dyu=new A.dC(0,0,0,0,null,null,D.fuZ,D.fi6)
D.aN7=new A.pR(!1,!1,B.bU,!1,90,!0,!0,null)
D.dMH=new A.dc(D.aN7,null)
D.dyX=new A.dC(0,0,0,0,null,null,D.dMH,null)
D.byR=new A.a8(H.a3n,11,D.de,null,null,null)
D.ebM=new A.u(!0,D.de,null,null,null,null,10.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emJ=new A.H("Aten\xe7\xe3o!",null,D.ebM,null,null,null,null,null,null,null,null)
D.csn=w([D.byR,Bp.Ij,D.emJ],x.p)
D.dOS=new A.dn(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.csn,null)
D.dg7={"Mapa Mental":0,"Infogr\xe1fico":1,Fluxograma:2,Diagrama:3}
D.dR6=new A.c0(D.dg7,4,x.M)
D.dhI={OAB:0,CF:1,CP:2,CC:3,CPC:4,CPP:5,CLT:6,CDC:7,CTN:8}
D.dRI=new A.c0(D.dhI,9,x.M)
D.dfj={de:0,da:1,do:2,das:3,dos:4,e:5,a:6,o:7,em:8}
D.dSe=new A.c0(D.dfj,9,x.M)
D.TC=new A.al(0,52)
D.dUt=new A.al(76,48)
D.dmb=new A.B(AS.qX,D.YM,null)
D.dW_=new G.dk(D.dmb,null)
D.dW3=new G.dk(AR.An,null)
D.ej6=new A.H("N\xe3o foi poss\xedvel narrar o mapa agora.",null,null,null,null,null,null,null,null,null,null)
D.dWc=new A.ew(D.ej6,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.emB=new A.H("Mapa copiado.",null,null,null,null,null,null,null,null,null,null)
D.dWh=new A.ew(D.emB,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.ejC=new A.H("N\xe3o foi poss\xedvel abrir este mapa agora. Confira a conex\xe3o e tente de novo.",null,null,null,null,null,null,null,null,null,null)
D.dWT=new A.ew(D.ejC,null,null,null,null,null,null,null,null,null,null,null,null,B.kF,!1,null,null,null,B.u,null)
D.e0A=new A.u(!0,null,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e21=new A.u(!0,B.f,null,null,null,null,13.5,B.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2J=new A.u(!0,B.f2,null,null,null,null,12.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e33=new A.u(!0,D.d4,null,null,null,null,22,B.al,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.LK=new A.F(1,0.10196078431372549,0.10196078431372549,0.10196078431372549,B.p)
D.awQ=new A.u(!0,D.LK,null,null,null,null,13,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3r=new A.u(!0,B.f,null,null,null,null,13.5,B.V,null,0.1,null,null,null,null,null,null,null,null,null,null,null,null,A1.PW,null,null,null)
D.e3V=new A.u(!0,B.y,null,null,null,null,15,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4L=new A.u(!0,D.de,null,null,null,null,13.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5o=new A.u(!0,D.de,null,null,null,null,16,B.al,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6l=new A.u(!0,B.y,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6X=new A.u(!0,D.de,null,null,null,null,19,B.al,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e71=new A.u(!0,B.f,null,null,null,null,17,B.al,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7i=new A.u(!0,D.de,null,null,null,null,14,B.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axm=new A.u(!0,D.d4,null,null,null,null,10,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7B=new A.u(!0,D.d4,null,null,null,null,13,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axx=new A.u(!0,D.de,null,null,null,null,12,B.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8C=new A.u(!0,B.f,null,null,null,null,13.5,B.q,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8L=new A.u(!0,D.LK,null,null,null,null,13.5,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axG=new A.u(!0,B.jk,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e90=new A.u(!0,B.f,null,null,null,null,15,B.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9p=new A.u(!0,null,null,null,null,null,13.5,B.q,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9A=new A.u(!0,B.y,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9B=new A.u(!0,Z.nb,null,null,null,null,10,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ea1=new A.u(!0,F.e3,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaV=new A.u(!0,B.jk,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebh=new A.u(!0,B.f,null,null,null,null,12.5,B.q,null,null,null,null,1.18,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ec6=new A.u(!0,D.de,null,null,null,null,12.5,B.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecg=new A.u(!0,B.y,null,null,null,null,12.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecJ=new A.u(!0,D.d4,null,null,null,null,26,B.ef,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ayh=new A.u(!0,D.de,null,null,null,null,11.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ed_=new A.u(!0,D.de,null,null,null,null,11.5,B.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ed3=new A.u(!0,Z.nb,null,null,null,null,12.5,null,null,null,null,null,1.43,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ed6=new A.u(!0,D.LK,null,null,null,null,12.5,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edd=new A.u(!0,B.y,null,null,null,null,14.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edD=new A.u(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,B.zv,null,null,null)
D.edO=new A.u(!0,D.de,null,null,null,null,13,null,B.bG,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edZ=new A.u(!0,D.d4,null,null,null,null,26,B.ef,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXl=new A.F(0.9019607843137255,0.9137254901960784,0.8352941176470589,1,B.p)
D.eea=new A.u(!0,D.aXl,null,null,null,null,9,B.V,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehC=new A.H("Nossa metodologia utiliza quatro tipos de esbo\xe7os visuais distintos. Cada um tem um prop\xf3sito espec\xedfico para acelerar a fixa\xe7\xe3o. Saiba quando usar cada um:",null,N.UX,null,null,null,null,null,null,null,null)
D.elS=new A.H("Mapas, em segundos",null,A5.V_,B.I,null,null,B.x,null,2,null,null)
D.emg=new A.H("A gera\xe7\xe3o de um novo mapa \xe9 Premium. Mapas j\xe1 prontos continuam abertos para leitura.",null,AF.Jk,B.I,null,null,null,null,null,null,null)
D.enp=new A.H("Sim",null,B.kl,null,null,null,null,null,null,null,null)
D.e6T=new A.u(!0,B.a6,null,null,null,null,12,B.V,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.enE=new A.H("Outros formatos",null,D.e6T,null,null,null,null,null,null,null,null)
D.e87=new A.u(!0,B.a6,null,null,null,null,10,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eoT=new A.H("QUANDO USAR",null,D.e87,null,null,null,null,null,null,null,null)
D.epz=new A.H("Voltar uma decis\xe3o",null,null,null,null,null,null,null,null,null,null)
D.e6f=new A.u(!0,Y.bF,null,null,null,null,9,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eqm=new A.H("PRONTO",null,D.e6f,null,null,null,null,null,null,null,null)
D.er1=new A.H("Recome\xe7ar o fluxograma",null,null,null,null,null,null,null,null,null,null)
D.ebv=new A.u(!0,B.f,null,null,null,null,20,B.al,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.esg=new A.H("Guia de Esbo\xe7os Visuais",null,D.ebv,null,null,null,null,null,null,null,null)
D.etN=new A.H("Toque em Gerar para criar mapa mental, infogr\xe1fico, fluxograma ou diagrama deste entendimento consolidado.",null,D.axG,null,null,null,null,null,null,null,null)
D.euM=new A.H("Mapas Mentais Premium",null,X.cK,null,null,null,null,null,null,null,null)
D.evp=new A.H("N\xe3o",null,B.bj,null,null,null,null,null,null,null,null)
D.fbT=new A.z("mapas-atalhos-fora-capa",x.O)
D.fbV=new A.z("mapas-artigos-mostrar-mais",x.O)
D.aA8=new A.z("player-narracao-alternar",x.O)
D.fdf=new A.z("moldura-foto-mapa",x.O)
D.fdx=new A.z("mapas-concluir",x.O)
D.fed=new A.z("selo-personagem-mapa",x.O)
D.fei=new A.z("copiar-mapa-topo",x.O)
D.fey=new A.z("mapas-busca-fundo-brilho-inicio",x.O)
D.fez=new A.z("mapas-capa",x.O)
D.feZ=new A.z("mapas-capa-quantidade",x.O)
D.aAe=new A.z("personagem-mapa-sem-imagem",x.O)
D.ffo=new A.z("mapas-lei-progresso-rotulo",x.O)
D.fga=new A.z("resumo-mapa-uma-linha",x.O)
D.fh8=new A.z("mapas-busca-padrao-preta-inicio",x.O)
D.fhf=new A.z("imagem-personagem-mapa",x.O)
D.fi7=new A.z("mapas-explorar-cabecalho-icone",x.O)
D.fii=new A.z("fechar-detalhe-ramo",x.O)
D.fjR=new A.z("player-narracao-mapa",x.O)
D.fkr=new A.z("mapas-explorar-fechar",x.O)
D.fl3=new A.z("folha-mapa-pdf-v2",x.O)
D.fl6=new A.z("menu-flutuante-mapa",x.O)
D.flt=new A.z("mapas-lei-progresso-barra",x.O)})();(function staticFields(){$.ebn=A.J(x.N,x.Q)
$.aus=A.J(x.N,A.D("a6<L<pO>>"))
$.erU=A.J(x.N,A.D("aD"))
$.a4Z=null
$.erW=null
$.b5C=A.J(x.N,A.D("a6<jc?>"))
$.erV=A.J(x.N,A.D("aD"))})()};
(a=>{a["8XyUbQMh+GLaCINvB4qgFlFIeTI="]=a.current})($__dart_deferred_initializers__);