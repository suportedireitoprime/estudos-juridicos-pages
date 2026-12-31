((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,AG,A9,O,Aa,AH,Ai,U,AI,AJ,Aj,V,Ak,AK,AL,AM,AN,H,Al,Am,An,I,W,Ao,AO,AP,Ab,Ap,Ac,C={
ebM(d,e,f,g,h,i,j){return new C.UP(d,j,h,i,g,e,f,null)},
kk(d){var w
switch(d){case"cornell":w=D.dJD
break
case"feynman":w=D.dLu
break
case"sq3r":w=D.dK7
break
case"comparativas":w=D.dLL
break
case"fluxograma":w=D.dJn
break
case"mapas":w=D.dJG
break
case"palacio":w=D.dIM
break
default:w=D.dK0
break}return w},
kj(d){var w
switch(d){case"cornell":w="cornell"
break
case"feynman":w="feynman"
break
case"sq3r":w="sq3r"
break
case"comparativas":w="comparativas"
break
case"fluxograma":w="fluxograma"
break
case"mapas":w="mapas"
break
case"palacio":w="palacio"
break
default:w="conceituais"
break}return w},
Ds(d){var w
switch(C.kj(d)){case"cornell":w="Cornell"
break
case"feynman":w="Feynman"
break
case"sq3r":w="SQ3R"
break
case"comparativas":w="Tabelas Comparativas"
break
case"fluxograma":w="Fluxograma"
break
case"mapas":w="Mapas Mentais"
break
case"palacio":w="Pal\xe1cio da Mem\xf3ria"
break
default:w="Conceitual"
break}return w},
Dm(d){var w=d.d
if(w==null)w=""
return new A.ab(A.a([d.a,d.b,d.c,w],x.s),A.ewu(),x.e).a5(0,"|")},
Al(d){var w,v,u,t,s,r,q,p=null,o=A.a(d.split("|"),x.s)
if(J.al(o)<4)return p
try{v=o
u=A.a5(v).i("ab<1,c>")
t=A.I(new A.ab(v,A.ewt(),u),u.i("at.E"))
w=t
if(J.t(w,1).length===0||J.t(w,2).length===0)return p
v=J.t(w,0)
u=J.t(w,1)
s=J.t(w,2)
r=J.t(w,3).length===0?p:J.t(w,3)
return new E.hT(v,u,s,r,p,p,p,p,p,p)}catch(q){return p}},
eyH(d){var w,v,u,t,s,r,q,p,o,n,m=null,l="C\xf3digo Penal"
if(d<1||d>5)return m
w=""+d
v=A2.exT("",l,w,"CP","","")
u="## Ideia central\n"+(v.b+"\n")+"\n"+(v.c+"\n")
for(t=v.d,s=t.length,r=0;r<s;++r){q=t[r]
u=u+"\n"+("## "+q.a+"\n")+(q.b+"\n")}u=u+"\n"+("## Exemplo, "+v.x+"\n")+(v.y+"\n")
t=v.w
s=t.length
if(s!==0){u+="\n## Pegadinhas\n"
for(r=0;r<s;++r){p=t[r]
u+="- **"+p.a+".** "+p.b+"\n"}}t=A.a([],x.s)
for(s=v.r,o=s.length,r=0;r<s.length;s.length===o||(0,A.L)(s),++r){n=s[r]
t.push("## "+n.a+"\n"+n.b)}return new E.hT("cp-art-"+w+"-conceitual","Direito Penal",l,"Art. "+w+"\xba, "+v.a,d,u.charCodeAt(0)==0?u:u,m,B.c.a5(t,"\n\n"),m,m)},
ey2(d){var w,v,u,t=d.toLowerCase()
for(w=0;w<27;++w){v="\xe0\xe1\xe2\xe3\xe4\xe5\xe8\xe9\xea\xeb\xec\xed\xee\xef\xf2\xf3\xf4\xf5\xf6\xf9\xfa\xfb\xfc\xe7\xf1\xfd\xff"[w]
u="aaaaaaeeeeiiiiooooouuuucnyy"[w]
t=A.a4(t,v,u)}return t},
eGt(d){var w=J.Q(d),v=E.iQ(w.h(d,"area"))
w=E.b60(w.h(d,"total"))
return new C.lp(v,w==null?0:w)},
e7W(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="conteudo",j="resumo_geral",i=A.a([],x.eJ),h=J.Q(d),g=h.h(d,"perguntas"),f=x.j
if(f.b(g))for(w=J.af(g),v=x.f;w.t();){u=w.gC(w)
if(v.b(u)){t=J.Q(u)
s=t.h(u,"pergunta")
r=s==null?l:B.b.p(J.a0(s))
if(r==null)r=""
if(r.length!==0){t=t.h(u,"resposta")
t=t==null?l:B.b.p(J.a0(t))
i.push(new C.ad1(r,t==null?"":t))}}else{t=u==null
s=t?l:B.b.p(J.a0(u))
if((s==null?"":s).length!==0){t=t?l:B.b.p(J.a0(u))
i.push(new C.ad1(t==null?"":t,""))}}}q=A.a([],x.gG)
p=h.h(d,"anotacoes")
if(f.b(p))for(w=J.af(p),v=x.f;w.t();){o=w.gC(w)
if(v.b(o)){t=J.t(o,k)
t=t==null?l:B.b.p(J.a0(t))
t=(t==null?"":t).length!==0}else t=!1
if(t){t=J.Q(o)
s=t.h(o,"topico")
s=s==null?l:B.b.p(J.a0(s))
if(s==null)s=""
t=t.h(o,k)
t=t==null?l:B.b.p(J.a0(t))
q.push(new C.awK(s,t==null?"":t))}}n=A.a([],x.s)
m=h.h(d,"palavras_chave")
if(f.b(m))B.c.v(n,J.bI(m,E.fbW(),x.N).bI(0,new C.bgK()))
return new C.bgJ(n,i,q,E.iQ(h.h(d,j)).length===0?l:E.iQ(h.h(d,j)))},
e8z(d){var w="revisao_final",v=new C.bmx(),u=J.Q(d),t=E.iQ(u.h(d,"conceito")),s=E.iQ(u.h(d,"explicacao_simples")),r=v.$3(u.h(d,"lacunas"),"ponto","explicacao")
v=v.$3(u.h(d,"analogias"),"analogia","relacao")
return new C.bmw(t,s,r,v,E.iQ(u.h(d,w)).length===0?null:E.iQ(u.h(d,w)))},
em0(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
for(w=A.M(d),v=new A.b8(d,d.gD(d),w.i("b8<b6.E>")),u=x.f,w=w.i("b6.E"),t=x.N,s=x.z,r=i,q=r;v.t();){p=v.d
if(p==null)p=w.a(p)
o=J.Q(p)
n=o.h(p,"conteudo")
if(u.b(n))m=J.cK(n,t,s)
else m=typeof n=="string"&&n.length!==0?J.cK(u.a(B.R.bx(0,n,i)),t,s):i
if(m==null)continue
l=o.h(p,"metodo")
l=l==null?i:B.b.p(J.a0(l))
if((l==null?"":l)==="cornell"){k=C.e7W(m)
p=!1
if(k.a.length===0)if(k.b.length===0)if(k.c.length===0){p=k.d
p=p==null||p.length===0}if(!p)q=k}else{p=o.h(p,"metodo")
p=p==null?i:B.b.p(J.a0(p))
if((p==null?"":p)==="feynman"){j=C.e8z(m)
if(!j.gqe())r=j}}}return new C.Z3(q,r)},
f3D(d){var w,v,u,t,s=A.J(x.N,x.S)
for(w=J.af(d);w.t();){v=J.t(w.gC(w),"area")
u=v==null?null:B.b.p(J.a0(v))
if(u==null)u=""
if(u.length===0)continue
v=s.h(0,u)
s.n(0,u,(v==null?0:v)+1)}w=s.$ti.i("bu<1,2>")
w=A.eN(new A.bu(s,w),new C.dVY(),w.i("N.E"),x.U)
t=A.I(w,A.M(w).i("N.E"))
B.c.bi(t,new C.dVZ())
return t},
b6X(){var w=0,v=A.m(x.eP),u,t=2,s=[],r,q,p,o,n,m,l
var $async$b6X=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
p=$.b3().b
p===$&&A.e()
w=7
return A.b(p.uS("get_resumos_areas_counts",x.z).aw(0,B.bc),$async$b6X)
case 7:r=e
p=J.du(x.j.a(r),x.P)
p=new A.ab(p,C.eyI(),A.M(p).i("ab<b6.E,lp>")).bI(0,new C.dYd())
o=A.I(p,p.$ti.i("N.E"))
B.c.bi(o,new C.dYe())
q=o
if(J.al(q)!==0){u=q
w=1
break}t=2
w=6
break
case 4:t=3
m=s.pop()
w=6
break
case 3:w=2
break
case 6:l=C
w=8
return A.b(E.b6r("area",B.H5),$async$b6X)
case 8:u=l.f3D(e)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b6X,v)},
dXP(d){var w=0,v=A.m(x.Z),u,t,s,r
var $async$dXP=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=B.b.p(d)
s=A.a4(s,"%","")
t=A.a4(s,","," ")
if(t.length<2){u=D.adn
w=1
break}s=$.b3().b
s===$&&A.e()
r=J
w=3
return A.b(s.a1("resumos_juridicos").ar(0,"id, area, tema, subtema, ordem_subtema").iY("area.ilike.%"+t+"%,tema.ilike.%"+t+"%,subtema.ilike.%"+t+"%").c0(80).aw(0,B.bc),$async$dXP)
case 3:s=r.du(f,x.P)
s=new A.ab(s,E.efb(),A.M(s).i("ab<b6.E,hT>")).bI(0,new C.dXQ())
s=A.I(s,s.$ti.i("N.E"))
u=s
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dXP,v)},
dZ2(d,e,f,g){var w=0,v=A.m(x.d),u,t,s,r
var $async$dZ2=A.i(function(h,i){if(h===1)return A.j(i,v)
for(;;)switch(w){case 0:r=$.b3().b
r===$&&A.e()
t=r.a1("resumos_juridicos").ar(0,"id, area, tema, subtema, ordem_subtema, markdown, exemplos, termos")
r=B.b.p(e)
if(r.length!==0)t=t.a8("id",r)
else{if(d.length!==0)t=t.a8("area",d)
if(g.length!==0)t=t.a8("tema",g)
if(f.length!==0)t=t.a8("subtema",f)}r=t.c0(1).ec().aw(0,B.bc)
w=3
return A.b(r,$async$dZ2)
case 3:s=i
if(s==null){u=null
w=1
break}u=E.eno(J.cK(x.f.a(s),x.N,x.z))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dZ2,v)},
dYK(d){return C.f5d(d)},
f5d(d){var w=0,v=A.m(x.g6),u,t,s,r
var $async$dYK=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=$.b3().b
t===$&&A.e()
s=C
r=J
w=3
return A.b(t.a1("resumo_metodologias").ar(0,"metodo, conteudo").a8("resumo_id",d).aw(0,B.bc),$async$dYK)
case 3:u=s.em0(r.du(f,x.P))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dYK,v)},
avs(d,e){return C.f7X(d,e)},
f7X(b5,b6){var w=0,v=A.m(x.P),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$avs=A.i(function(b8,b9){if(b8===1){s.push(b9)
w=t}for(;;)switch(w){case 0:b1=$.b3().b
b1===$&&A.e()
r=b1
q=r.gaP().e.a
if(q==null)throw A.y(D.bpN)
t=4
w=7
return A.b(r.a1("resumo_metodologias").ar(0,"conteudo").a8("resumo_id",b5.a).a8("metodo",b6).ec().aw(0,B.bc),$async$avs)
case 7:p=b9
b1=p
o=b1==null?null:J.t(b1,"conteudo")
if(x.f.b(o)&&J.bT(o)){b1=J.cK(o,x.N,x.z)
u=b1
w=1
break}t=2
w=6
break
case 4:t=3
b2=s.pop()
w=6
break
case 3:w=2
break
case 6:n=null
t=9
b1=r.ax
b1===$&&A.e()
e=x.N
d=A.a7(["Authorization","Bearer "+q.c],e,e)
a0=x.z
a1=A.a7(["role","system","content","Voc\xea \xe9 um professor de direito muito did\xe1tico. Escreva em portugu\xeas do Brasil com acentua\xe7\xe3o completa e correta em todas as palavras, nunca sem acentos. Retorne apenas JSON puro sem blocos de markdown."],e,a0)
a2=b5.f
if(a2==null)a2=""
a3=a2.length>2e4?B.b.Z(a2,0,2e4):a2
a4="LEGISLA\xc7\xc3O: "+b5.b+" / "+b5.c+" / "+A.n(b5.d)+"\nRESUMO ORIGINAL: "+a3+"\n\n"
w=12
return A.b(b1.ky("assistente-juridica",BE.dZN(A.a([a1,A.a7(["role","user","content",b6==="cornell"?a4+'Crie um resumo usando o M\xe9todo Cornell. Retorne ESTRITAMENTE JSON:\n{\n  "palavras_chave": ["...", "..."],\n  "perguntas": [\n    { "pergunta": "...", "resposta": "..." }\n  ],\n  "anotacoes": [\n    { "topico": "...", "conteudo": "..." }\n  ],\n  "resumo_geral": "..."\n}':a4+'Crie um resumo usando a T\xe9cnica Feynman. Retorne ESTRITAMENTE JSON:\n{\n  "conceito": "...",\n  "explicacao_simples": "...",\n  "lacunas": [\n    { "ponto": "...", "explicacao": "..." }\n  ],\n  "analogias": [\n    { "analogia": "...", "relacao": "..." }\n  ],\n  "revisao_final": "..."\n}'],e,a0)],x.t),"resumos"),d).aw(0,B.MR),$async$avs)
case 12:m=b9
n=m.a
t=2
w=11
break
case 9:t=8
b3=s.pop()
b1=A.a2(b3)
if(b1 instanceof A.wt){l=b1
if(l.a===403)throw A.y(D.bpP)
if(l.a===429)throw A.y(D.bpO)
throw A.y(D.uU)}else throw A.y(D.uU)
w=11
break
case 8:w=2
break
case 11:if(typeof n=="string")try{n=B.R.bx(0,n,null)}catch(b7){k=A.a2(b7)
j=A.ak(b7)}b1=x.f
a3=""
if(b1.b(n)){if(J.t(n,"error")!=null)throw A.y(D.uU)
a5=J.t(n,"choices")
if(x.j.b(a5)){e=J.Q(a5)
e=e.gbA(a5)&&b1.b(e.gM(a5))}else e=!1
if(e){a6=J.t(b1.a(J.eE(a5)),"message")
if(b1.b(a6)){e=J.t(a6,"content")
a3=B.b.p(A.n(e==null?"":e))}}if(a3.length===0){e=J.t(n,"reply")
if(e==null)e=J.t(n,"text")
a3=B.b.p(A.n(e==null?"":e))}}if(a3.length===0)throw A.y(D.uU)
e=A.a4(a3,"```json","")
a7=B.b.p(A.a4(e,"```",""))
a8=B.b.cc(a7,"{")
a9=B.b.mX(a7,"}")
b0=B.R.bx(0,a8>=0&&a9>=a8?B.b.Z(a7,a8,a9+1):a7,null)
if(!b1.b(b0))A.ay(D.uU)
b1=x.N
i=J.cK(b0,b1,x.z)
if(!(b6==="cornell"?!C.e7W(i).gqe():!C.e8z(i).gqe()))throw A.y(D.uU)
t=14
w=17
return A.b(r.a1("resumo_metodologias").hU(A.a7(["resumo_id",b5.a,"metodo",b6,"conteudo",i],b1,x.aU),"resumo_id,metodo").aw(0,B.dh),$async$avs)
case 17:t=2
w=16
break
case 14:t=13
b4=s.pop()
h=A.a2(b4)
g=A.ak(b4)
w=16
break
case 13:w=2
break
case 16:u=i
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$avs,v)},
epd(d,e,f,g,h,i,j,k,l,m){return new C.CI(l,i,j,k,e,g,d,f,h,m,null)},
b6s(d){var w=E.dD(d)
if(B.b.k(w,"lei penal especial"))return D.dJw
if(B.b.k(w,"processual penal"))return D.dL2
if(B.b.k(w,"penal"))return D.dKY
if(B.b.k(w,"processual civil"))return D.dJH
if(B.b.k(w,"civil"))return D.dIK
if(B.b.k(w,"constitucional"))return D.dKQ
if(B.b.k(w,"administrativo"))return D.dLJ
if(B.b.k(w,"tributario"))return D.dIT
if(B.b.k(w,"processual do trabalho"))return D.dJ9
if(B.b.k(w,"trabalho"))return D.dKV
if(B.b.k(w,"empresarial"))return D.dJ2
if(B.b.k(w,"financeiro"))return D.dJu
if(B.b.k(w,"previdenciario"))return D.dIV
if(B.b.k(w,"ambiental"))return D.dJF
if(B.b.k(w,"urbanistico"))return D.dLw
if(B.b.k(w,"humanos"))return D.dJt
if(B.b.k(w,"internacional"))return D.dLt
if(B.b.k(w,"desportivo"))return D.dIO
if(B.b.k(w,"portugues"))return D.dKj
if(B.b.k(w,"politicas publicas"))return D.dKx
if(B.b.k(w,"formacao"))return D.dK4
if(B.b.k(w,"teoria")||B.b.k(w,"filosofia"))return D.dLI
if(B.b.k(w,"concorrencial"))return D.dM1
return D.dLY},
UP:function UP(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b10:function b10(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cYm:function cYm(d){this.a=d},
cYn:function cYn(d){this.a=d},
cYl:function cYl(d,e){this.a=d
this.b=e},
cYo:function cYo(d){this.a=d},
cYk:function cYk(){},
GU:function GU(d,e){this.c=d
this.a=e},
c7b:function c7b(d){this.a=d},
aSl:function aSl(d,e){this.b=d
this.a=e},
a2s:function a2s(d,e){this.c=d
this.a=e},
a2t:function a2t(d,e){this.c=d
this.a=e},
cda:function cda(d){this.a=d},
cdb:function cdb(d){this.a=d},
TY:function TY(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
akU:function akU(d){var _=this
_.d=d
_.e=!0
_.f=!1
_.c=_.a=null},
coF:function coF(d){this.a=d},
coG:function coG(d,e){this.a=d
this.b=e},
coH:function coH(d){this.a=d},
coJ:function coJ(d,e){this.a=d
this.b=e},
coI:function coI(d){this.a=d},
MS:function MS(d,e){this.a=d
this.b=e},
lp:function lp(d,e){this.a=d
this.b=e},
ad1:function ad1(d,e){this.a=d
this.b=e},
awK:function awK(d,e){this.a=d
this.b=e},
bgJ:function bgJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bgK:function bgK(){},
K7:function K7(d,e){this.a=d
this.b=e},
bmw:function bmw(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bmx:function bmx(){},
Z3:function Z3(d,e){this.a=d
this.b=e},
dVY:function dVY(){},
dVZ:function dVZ(){},
dYd:function dYd(){},
dYe:function dYe(){},
dXQ:function dXQ(){},
J9:function J9(d){this.a=d},
abg:function abg(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.r=f
_.w=g
_.x=h
_.a=i},
alK:function alK(d,e){var _=this
_.d=d
_.e="resumo"
_.f=1.05
_.w=_.r=!1
_.x=!0
_.y=!1
_.Q=_.z=null
_.as=e
_.c=_.a=_.at=null},
ctk:function ctk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ctj:function ctj(d){this.a=d},
ctl:function ctl(d){this.a=d},
ct8:function ct8(d,e){this.a=d
this.b=e},
ct9:function ct9(d){this.a=d},
ct7:function ct7(d,e){this.a=d
this.b=e},
ctA:function ctA(d,e){this.a=d
this.b=e},
ctB:function ctB(d,e){this.a=d
this.b=e},
ctm:function ctm(d,e){this.a=d
this.b=e},
ctn:function ctn(d,e){this.a=d
this.b=e},
cto:function cto(d){this.a=d},
cts:function cts(d,e){this.a=d
this.b=e},
ctt:function ctt(d,e,f){this.a=d
this.b=e
this.c=f},
ctu:function ctu(d,e){this.a=d
this.b=e},
ctv:function ctv(d){this.a=d},
ctq:function ctq(d){this.a=d},
ctr:function ctr(d){this.a=d},
ctp:function ctp(d){this.a=d},
cti:function cti(d,e,f){this.a=d
this.b=e
this.c=f},
cth:function cth(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ctz:function ctz(d,e){this.a=d
this.b=e},
ctx:function ctx(d,e){this.a=d
this.b=e},
cty:function cty(d){this.a=d},
ctw:function ctw(d){this.a=d},
ctE:function ctE(){},
ctF:function ctF(d){this.a=d},
ctG:function ctG(d){this.a=d},
ctH:function ctH(d,e){this.a=d
this.b=e},
ctD:function ctD(d,e){this.a=d
this.b=e},
ctI:function ctI(){},
ctK:function ctK(d){this.a=d},
ctJ:function ctJ(d){this.a=d},
ctf:function ctf(){},
ctg:function ctg(d){this.a=d},
ctL:function ctL(){},
ctC:function ctC(d){this.a=d},
ctc:function ctc(d){this.a=d},
ctb:function ctb(d){this.a=d},
ctd:function ctd(d){this.a=d},
cta:function cta(d){this.a=d},
cte:function cte(d){this.a=d},
amT:function amT(d,e,f){this.c=d
this.d=e
this.a=f},
aW0:function aW0(){this.d=!1
this.c=this.a=null},
cFO:function cFO(d){this.a=d},
cFN:function cFN(d){this.a=d},
aKR:function aKR(d,e,f){this.c=d
this.d=e
this.a=f},
c02:function c02(d){this.a=d},
c04:function c04(d,e){this.a=d
this.b=e},
c03:function c03(){},
c05:function c05(){},
c06:function c06(){},
c07:function c07(){},
c08:function c08(){},
c09:function c09(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
CI:function CI(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.c=d
_.d=e
_.y=f
_.z=g
_.Q=h
_.as=i
_.at=j
_.ax=k
_.ay=l
_.ch=m
_.a=n},
aqI:function aqI(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=null
_.Q=!0
_.ax=_.at=_.as=!1
_.ay=null
_.ch=!1
_.cx=""
_.cy=k
_.c=_.a=_.id=_.go=_.fy=_.fx=_.fr=_.dy=_.dx=_.db=null},
dGy:function dGy(){},
dGz:function dGz(){},
dG5:function dG5(){},
dFL:function dFL(){},
dFM:function dFM(){},
dFN:function dFN(d,e){this.a=d
this.b=e},
dFO:function dFO(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dGh:function dGh(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dFT:function dFT(){},
dFU:function dFU(){},
dFV:function dFV(){},
dG0:function dG0(){},
dG1:function dG1(){},
dG2:function dG2(){},
dG_:function dG_(d,e){this.a=d
this.b=e},
dFR:function dFR(d){this.a=d},
dFS:function dFS(d,e){this.a=d
this.b=e},
dFF:function dFF(){},
dGx:function dGx(d){this.a=d},
dFH:function dFH(d,e){this.a=d
this.b=e},
dFI:function dFI(d,e){this.a=d
this.b=e},
dFJ:function dFJ(){},
dFK:function dFK(d){this.a=d},
dF9:function dF9(d,e){this.a=d
this.b=e},
dFa:function dFa(d,e,f){this.a=d
this.b=e
this.c=f},
dFb:function dFb(d,e){this.a=d
this.b=e},
dFc:function dFc(){},
dFd:function dFd(d){this.a=d},
dG3:function dG3(d){this.a=d},
dFB:function dFB(d,e){this.a=d
this.b=e},
dFC:function dFC(d){this.a=d},
dFD:function dFD(d){this.a=d},
dFE:function dFE(d,e){this.a=d
this.b=e},
dFX:function dFX(d){this.a=d},
dFY:function dFY(d,e){this.a=d
this.b=e},
dFZ:function dFZ(d,e,f){this.a=d
this.b=e
this.c=f},
dFy:function dFy(d,e,f){this.a=d
this.b=e
this.c=f},
dFx:function dFx(d,e,f){this.a=d
this.b=e
this.c=f},
dFw:function dFw(){},
dFu:function dFu(d){this.a=d},
dFv:function dFv(d){this.a=d},
dFs:function dFs(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dFr:function dFr(d){this.a=d},
dFt:function dFt(){},
dGg:function dGg(d,e){this.a=d
this.b=e},
dGd:function dGd(d){this.a=d},
dGe:function dGe(d){this.a=d},
dGf:function dGf(d){this.a=d},
dFg:function dFg(d,e,f){this.a=d
this.b=e
this.c=f},
dFf:function dFf(d,e){this.a=d
this.b=e},
dFe:function dFe(d,e,f){this.a=d
this.b=e
this.c=f},
dFq:function dFq(d){this.a=d},
dFp:function dFp(d){this.a=d},
dFn:function dFn(){},
dFo:function dFo(){},
dFm:function dFm(d){this.a=d},
dFk:function dFk(d){this.a=d},
dFl:function dFl(d){this.a=d},
dFi:function dFi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dFh:function dFh(d,e,f){this.a=d
this.b=e
this.c=f},
dFj:function dFj(d,e,f){this.a=d
this.b=e
this.c=f},
dG4:function dG4(d){this.a=d},
dFW:function dFW(d,e,f){this.a=d
this.b=e
this.c=f},
dFA:function dFA(d){this.a=d},
dFz:function dFz(d,e){this.a=d
this.b=e},
dG6:function dG6(d,e){this.a=d
this.b=e},
dG8:function dG8(d){this.a=d},
dGq:function dGq(d){this.a=d},
dGr:function dGr(d){this.a=d},
dGo:function dGo(d){this.a=d},
dGp:function dGp(d,e){this.a=d
this.b=e},
dGn:function dGn(d,e){this.a=d
this.b=e},
dGm:function dGm(){},
dGl:function dGl(d){this.a=d},
dGc:function dGc(d){this.a=d},
dGb:function dGb(d){this.a=d},
dGa:function dGa(d,e){this.a=d
this.b=e},
dG9:function dG9(d,e,f){this.a=d
this.b=e
this.c=f},
dFG:function dFG(d,e){this.a=d
this.b=e},
dG7:function dG7(){},
dFP:function dFP(d,e,f){this.a=d
this.b=e
this.c=f},
dGk:function dGk(d,e){this.a=d
this.b=e},
dGi:function dGi(d){this.a=d},
dGj:function dGj(d,e){this.a=d
this.b=e},
dGt:function dGt(d,e,f){this.a=d
this.b=e
this.c=f},
dGu:function dGu(){},
dGv:function dGv(d){this.a=d},
dGs:function dGs(d,e){this.a=d
this.b=e},
dGw:function dGw(d,e){this.a=d
this.b=e},
dFQ:function dFQ(d,e,f){this.a=d
this.b=e
this.c=f},
feg(d,e,f){var w,v,u,t,s,r=E.b6C(d,e)
if(r==null)return null
w=E.dD(f)
for(v=r.c,u=v.length,t=0;t<v.length;v.length===u||(0,A.L)(v),++t){s=v[t]
if(E.dD(s.a)===w)return s}return null},
ezs(d){var w,v,u="process",t=E.dD(d),s=A.a4(t," ","-")
if(B.b.k(s,"filoso")||B.b.k(s,"teoria"))return"teoria-e-filosofia-do-direito"
if(B.b.k(s,"portug"))return"portugues"
if(B.b.k(s,"internac"))return"direito-internacional-privado"
if(B.b.k(s,"admin"))return"direito-administrativo"
t=B.b.k(s,"civil")
if(t&&B.b.k(s,u))return"direito-processual-civil"
w=B.b.k(s,"penal")
if(w&&B.b.k(s,u))return"direito-processual-penal"
v=B.b.k(s,"trab")
if(v&&B.b.k(s,u))return"direito-processual-do-trabalho"
if(B.b.k(s,"lei-penal")||B.b.k(s,"legislacao-penal"))return"lei-penal-especial"
if(w)return"direito-penal"
if(B.b.k(s,"const"))return"direito-constitucional"
if(v)return"direito-do-trabalho"
if(t)return"direito-civil"
if(B.b.k(s,"tribut"))return"direito-tributario"
if(B.b.k(s,"empres"))return"direito-empresarial"
if(B.b.k(s,"ambien"))return"direito-ambiental"
if(B.b.k(s,"previd"))return"direito-previdenciario"
if(B.b.k(s,"finan"))return"direito-financeiro"
if(B.b.k(s,"urban"))return"direito-urbanistico"
if(B.b.k(s,"human"))return"direitos-humanos"
if(B.b.k(s,"desport"))return"direito-desportivo"
if(B.b.k(s,"politic"))return"politicas-publicas"
if(B.b.k(s,"complem")||B.b.k(s,"formacao"))return"formacao-complementar"
return s},
f8T(d){var w
if(!x.f.b(d))return null
w=AA.ehV(J.cK(d,x.N,x.z))
if(w.a.length===0||w.c.length===0)return null
return B.c.c4(w.c,0,new C.e1e())===0?null:w},
ewa(d,e){var w=C.ezs(d),v=$.a4U.H(0,w)
if(v!=null){$.a4U.n(0,w,v)
if(new A.aF(Date.now(),0,!1).c6(v.a).a>=18e8&&!$.dTB.W(0,w))C.esz(d,w,e)
return A.dm(v.b,x.M)}return C.esz(d,w,e)},
esz(d,e,f){var w=$.dTB.h(0,e)
if(w==null){w=new C.dPA(f,d,e).$0()
$.dTB.n(0,e,w)}return w},
f6Q(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=B.b.p(e)
if(l.length!==0)for(w=d.c,v=w.length,u=0;u<v;++u)for(t=w[u].c,s=t.length,r=0;r<s;++r){q=t[r]
if(q.a===l){p=q.d
p=p!=null&&B.b.p(p).length!==0}else p=!1
if(p)return q}o=E.dD(g)
n=E.dD(f==null?"":f)
if(o.length===0||n.length===0)return null
for(l=d.c,w=l.length,u=0;u<l.length;l.length===w||(0,A.L)(l),++u){m=l[u]
if(E.dD(m.a)!==o)continue
for(v=m.c,t=v.length,r=0;r<v.length;v.length===t||(0,A.L)(v),++r){q=v[r]
if(E.dD(q.b)===n){s=q.d
s=s!=null&&B.b.p(s).length!==0}else s=!1
if(s)return q}}return null},
dYt(d,e,f,g){var w=0,v=A.m(x.cK),u,t
var $async$dYt=A.i(function(h,i){if(h===1)return A.j(i,v)
for(;;)switch(w){case 0:w=3
return A.b(C.ewa(d,null),$async$dYt)
case 3:t=i
if(t==null){u=null
w=1
break}u=C.f6Q(t,e,f,g)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dYt,v)},
f4C(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=E.dD(a4)
if(a2.length===0)return D.G3
w=$.egO()
A.h4(a3)
v=w.a.get(a3)
if(v==null){w=A.a([],x.d2)
for(u=J.af(a3),t=x.s,s=x.bN;u.t();){r=u.gC(u)
q=E.dD(r.a)
p=A.a([],s)
for(r=r.c,o=r.length,n=0;n<r.length;r.length===o||(0,A.L)(r),++n){m=r[n]
l=E.dD(m.a)
k=A.a([],t)
for(j=m.c,i=j.length,h=0;h<j.length;j.length===i||(0,A.L)(j),++h)k.push(E.dD(j[h].b))
p.push(new A.aY1(k,l))}w.push(new A.aXA(q,p))}$.egO().n(0,a3,w)
v=w}g=A.a([],x.a)
for(w=J.Q(a3),u=J.Q(v),f=0;f<w.gD(a3);++f){e=w.h(a3,f)
t=u.h(v,f)
if(A.df(t.a,a2,0))g.push(new C.z8(e.a,null,null,""))
for(t=e.c,s=e.a,d=0;d<t.length;++d){m=t[d]
r=J.t(u.h(v,f).b,d)
if(A.df(r.b,a2,0))g.push(new C.z8(s,m.a,null,""))
for(r=m.c,q=m.a,a0=0;a0<r.length;++a0){a1=r[a0]
p=J.t(J.t(u.h(v,f).b,d).a,a0)
if(A.df(p,a2,0))g.push(new C.z8(s,q,a1.b,a1.a))
if(g.length>=80)return g}}}return A.bQ(g,0,A.cu(80,"count",x.S),x.g).by(0)},
e1e:function e1e(){},
e1d:function e1d(){},
dPA:function dPA(d,e,f){this.a=d
this.b=e
this.c=f},
z8:function z8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b7j(d,e,f,g){return C.f72(d,e,f,g)},
f72(d,e,f,g){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$b7j=A.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
s=C.f7Y(e,f)
p=$.t5()
o=A.a([A5.T8(s,"application/pdf",g)],x.r)
n=A.a([g],x.s)
m=B.b.Z(g,0,g.length-4)
w=6
return A.b(p.hD(0,X.tP(n,o,m,m)),$async$b7j)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a2(k)
q=A.ak(k)
if(d.e!=null)d.a0(x.q).f.aQ(L.Ao)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$b7j,v)},
euc(d){var w,v=A.a4(d,"\u2014",",")
v=A.a4(v,"\u2013","-")
v=A.a4(v,"\u201c",'"')
v=A.a4(v,"\u201d",'"')
v=A.a4(v,"\u2018","'")
v=A.a4(v,"\u2019","'")
w=A.V("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a4(v,w,"")},
f23(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.euc(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.L)(w),++u){for(t=B.b.dw(B.b.p(w[u]),A.V("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.L)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
f7Y(b7,b8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=null,a9="0.15 0.39 0.92",b0="0.12 0.23 0.54",b1="0.94 0.96 1.00",b2="0.12 0.16 0.22",b3="1.00 0.95 0.95",b4="0.57 0.25 0.05",b5="1.00 0.98 0.92",b6=A.a([],x._)
for(w=b7.length,v=x.R,u=0;u<b7.length;b7.length===w||(0,A.L)(b7),++u){t=b7[u]
s=A.a([],v)
r=new C.e0g(s)
q=t.x
if(q==null)q="Art. "+t.a+"\xba"
r.$7("METODO CORNELL, "+b8.toUpperCase()+", "+q.toUpperCase(),10,!0,a9,a8,0,92)
r.$7(t.b,20,!0,b0,a8,6,46)
r.$7("Texto da lei",11,!0,b0,b1,14,88)
r.$7(t.c,11,!1,b2,b1,4,88)
r.$7("Perguntas",12,!0,a9,a8,16,88)
for(q=t.d,p=0;p<q.length;p=o){o=p+1
r.$7(""+o+". "+q[p],11,!0,b0,a8,5,88)}r.$7("Anotacoes",12,!0,a9,a8,16,88)
for(q=t.e,n=q.length,m=0;m<q.length;q.length===n||(0,A.L)(q),++m)r.$7("- "+q[m],11,!1,b2,a8,5,88)
r.$7("Pegadinhas de prova",11,!0,"0.60 0.11 0.11",b3,16,88)
for(q=t.f,n=q.length,m=0;m<q.length;q.length===n||(0,A.L)(q),++m)r.$7("- "+q[m],11,!1,b2,b3,4,88)
r.$7("Sintese Cornell",11,!0,b4,b5,16,88)
r.$7(t.r,11,!1,b2,b5,4,88)
r.$7("Frase para guardar: "+t.w,11,!0,b4,b5,6,88)
r.$7("Estudos Juridicos, Resumos Cornell",9,!1,"0.42 0.45 0.50",a8,18,100)
l=A.a([],v)
for(q=s.length,k=744,m=0;m<s.length;s.length===q||(0,A.L)(s),++m){n=s[m].a
if(k-(n[1]*1.45+n[5])<52&&l.length!==0){b6.push(l)
l=A.a([],v)
k=744}j=n[5]
i=n[1]
k-=j+i
l.push(new A.pE([n[0],i,n[2],n[3],n[4],k]))
k-=n[1]*0.45}if(l.length!==0)b6.push(l)}if(b6.length===0)b6.push(A.a([],v))
h=A.a([],x.s)
w=x.X
v=A.a([],w)
for(p=0;p<b6.length;++p)v.push(5+p*2)
h.push("<< /Type /Catalog /Pages 2 0 R >>")
h.push("<< /Type /Pages /Kids ["+new A.ab(v,new C.e0h(),x.E).a5(0," ")+"] /Count "+b6.length+" >>")
h.push(y.E)
h.push(y.d)
for(p=0;p<b6.length;){h.push(y.s+(v[p]+1)+" 0 R >>")
g=new A.eC("")
g.a="1 1 1 rg 0 0 595 842 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.15 0.39 0.92 rg 0 800 595 42 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.15 0.39 0.92 rg 0 800 595 42 re f\n0.12 0.23 0.54 rg 0 796 595 4 re f\n"
for(q=b6[p],n=q.length,u=0;u<q.length;q.length===n||(0,A.L)(q),++u){j=q[u].a
f=j[0]
e=j[1]
d=j[2]
a0=j[3]
a1=j[4]
a2=j[5]
if(f.length===0)continue
if(a1!=null){j=a1+" rg 40 "+B.k.aZ(a2-4,1)+" 515 "+B.k.aZ(e*1.45,1)+" re f\n"
g.a+=j}j=d?"F2":"F1"
i=B.k.aZ(a2,1)
a3=C.euc(f)
a3=A.a4(a3,"\\","\\\\")
a3=A.a4(a3,"(","\\(")
j="BT /"+j+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a4(a3,")","\\)")+") Tj ET\n"
g.a+=j}++p
q=g.a+=y.x+p+" de "+b6.length+") Tj ET\n"
h.push("<< /Length "+B.fy.bL(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.q(0)+"endstream")}a4=new A.D0($.xU())
a5=new C.e0i(a4)
a5.$1("%PDF-1.4\n")
a6=A.a([],w)
for(p=0;p<h.length;p=o){a6.push(a4.gD(0))
o=p+1
a5.$1(""+o+" 0 obj\n"+h[p]+"\nendobj\n")}a7=a4.gD(0)
a5.$1("xref\n0 "+(h.length+1)+"\n")
a5.$1("0000000000 65535 f \n")
for(w=a6.length,u=0;u<a6.length;a6.length===w||(0,A.L)(a6),++u)a5.$1(B.b.aV(B.m.q(a6[u]),10,"0")+" 00000 n \n")
a5.$1("trailer\n<< /Size "+(h.length+1)+" /Root 1 0 R >>\nstartxref\n"+a7+"\n%%EOF\n")
return a4.qc()},
DM:function DM(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
aIm:function aIm(d){this.a=d},
bLS:function bLS(d){this.a=d},
bLT:function bLT(d,e){this.a=d
this.b=e},
bLR:function bLR(d){this.a=d},
J1:function J1(d,e,f){this.c=d
this.d=e
this.a=f},
aS5:function aS5(d){var _=this
_.d=!1
_.e=d
_.c=_.a=null},
clq:function clq(d){this.a=d},
clr:function clr(d){this.a=d},
clp:function clp(d){this.a=d},
cls:function cls(d,e,f){this.a=d
this.b=e
this.c=f},
clo:function clo(d,e){this.a=d
this.b=e},
cln:function cln(d,e){this.a=d
this.b=e},
e0g:function e0g(d){this.a=d},
e0h:function e0h(){},
e0i:function e0i(d){this.a=d},
b7k(d,e,f,g){return C.f73(d,e,f,g)},
f73(d,e,f,g){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$b7k=A.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
s=C.f7Z(e,f)
p=$.t5()
o=A.a([A5.T8(s,"application/pdf",g)],x.r)
n=A.a([g],x.s)
m=B.b.Z(g,0,g.length-4)
w=6
return A.b(p.hD(0,X.tP(n,o,m,m)),$async$b7k)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a2(k)
q=A.ak(k)
if(d.e!=null)d.a0(x.q).f.aQ(L.Ao)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$b7k,v)},
eub(d){var w,v=A.a4(d,"\u2014",",")
v=A.a4(v,"\u2013","-")
v=A.a4(v,"\u201c",'"')
v=A.a4(v,"\u201d",'"')
v=A.a4(v,"\u2018","'")
v=A.a4(v,"\u2019","'")
w=A.V("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a4(v,w,"")},
f22(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.eub(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.L)(w),++u){for(t=B.b.dw(B.b.p(w[u]),A.V("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.L)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
f7Z(b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=null,a9="0.57 0.25 0.05",b0="1.00 0.98 0.92",b1="0.12 0.16 0.22",b2="1.00 0.97 0.93",b3="1.00 0.95 0.95",b4=A.a([],x._)
for(w=b5.length,v=x.R,u=0;u<b5.length;b5.length===w||(0,A.L)(b5),++u){t=b5[u]
s=A.a([],v)
r=new C.e0j(s)
q=t.z
if(q==null)q="Art. "+t.a+"\xba"
r.$7("METODO FEYNMAN, "+b6.toUpperCase()+", "+q.toUpperCase(),10,!0,a9,a8,0,92)
r.$7(t.b,20,!0,a9,a8,6,46)
r.$7("Texto da lei",11,!0,a9,b0,14,88)
r.$7(t.c,11,!1,b1,b0,4,88)
r.$7("1. Explique simples",12,!0,a9,a8,16,88)
r.$7(t.d,11,!1,b1,a8,4,88)
r.$7("2. Analogia do dia a dia",12,!0,a9,a8,14,88)
r.$7(t.e,11,!1,b1,a8,4,88)
r.$7("3. Exemplo resolvido",12,!0,a9,a8,14,88)
r.$7(t.f,11,!1,b1,a8,4,88)
r.$7("4. Lacunas, onde trava",12,!0,a9,a8,14,88)
for(q=t.r,p=q.length,o=0;o<q.length;q.length===p||(0,A.L)(q),++o)r.$7("- "+q[o],11,!1,b1,a8,5,88)
r.$7("5. Ensine de volta, sem olhar",11,!0,"0.60 0.20 0.07",b2,16,88)
for(q=t.w,n=0;n<q.length;n=m){m=n+1
r.$7(""+m+". "+q[n],11,!0,b1,b2,5,88)}r.$7("Pegadinhas de prova",11,!0,"0.60 0.11 0.11",b3,16,88)
for(q=t.x,p=q.length,o=0;o<q.length;q.length===p||(0,A.L)(q),++o)r.$7("- "+q[o],11,!1,b1,b3,4,88)
r.$7("Frase para guardar: "+t.y,11,!0,a9,b0,14,88)
r.$7("Estudos Juridicos, Resumos Feynman",9,!1,"0.42 0.45 0.50",a8,18,100)
l=A.a([],v)
for(q=s.length,k=744,o=0;o<s.length;s.length===q||(0,A.L)(s),++o){p=s[o].a
if(k-(p[1]*1.45+p[5])<52&&l.length!==0){b4.push(l)
l=A.a([],v)
k=744}j=p[5]
i=p[1]
k-=j+i
l.push(new A.pE([p[0],i,p[2],p[3],p[4],k]))
k-=p[1]*0.45}if(l.length!==0)b4.push(l)}if(b4.length===0)b4.push(A.a([],v))
h=A.a([],x.s)
w=x.X
v=A.a([],w)
for(n=0;n<b4.length;++n)v.push(5+n*2)
h.push("<< /Type /Catalog /Pages 2 0 R >>")
h.push("<< /Type /Pages /Kids ["+new A.ab(v,new C.e0k(),x.E).a5(0," ")+"] /Count "+b4.length+" >>")
h.push(y.E)
h.push(y.d)
for(n=0;n<b4.length;){h.push(y.s+(v[n]+1)+" 0 R >>")
g=new A.eC("")
g.a="1 1 1 rg 0 0 595 842 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.96 0.62 0.04 rg 0 800 595 42 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.96 0.62 0.04 rg 0 800 595 42 re f\n0.57 0.25 0.05 rg 0 796 595 4 re f\n"
for(q=b4[n],p=q.length,u=0;u<q.length;q.length===p||(0,A.L)(q),++u){j=q[u].a
f=j[0]
e=j[1]
d=j[2]
a0=j[3]
a1=j[4]
a2=j[5]
if(f.length===0)continue
if(a1!=null){j=a1+" rg 40 "+B.k.aZ(a2-4,1)+" 515 "+B.k.aZ(e*1.45,1)+" re f\n"
g.a+=j}j=d?"F2":"F1"
i=B.k.aZ(a2,1)
a3=C.eub(f)
a3=A.a4(a3,"\\","\\\\")
a3=A.a4(a3,"(","\\(")
j="BT /"+j+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a4(a3,")","\\)")+") Tj ET\n"
g.a+=j}++n
q=g.a+=y.x+n+" de "+b4.length+") Tj ET\n"
h.push("<< /Length "+B.fy.bL(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.q(0)+"endstream")}a4=new A.D0($.xU())
a5=new C.e0l(a4)
a5.$1("%PDF-1.4\n")
a6=A.a([],w)
for(n=0;n<h.length;n=m){a6.push(a4.gD(0))
m=n+1
a5.$1(""+m+" 0 obj\n"+h[n]+"\nendobj\n")}a7=a4.gD(0)
a5.$1("xref\n0 "+(h.length+1)+"\n")
a5.$1("0000000000 65535 f \n")
for(w=a6.length,u=0;u<a6.length;a6.length===w||(0,A.L)(a6),++u)a5.$1(B.b.aV(B.m.q(a6[u]),10,"0")+" 00000 n \n")
a5.$1("trailer\n<< /Size "+(h.length+1)+" /Root 1 0 R >>\nstartxref\n"+a7+"\n%%EOF\n")
return a4.qc()},
DN:function DN(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
aIn:function aIn(d){this.a=d},
bLV:function bLV(d){this.a=d},
bLW:function bLW(d,e){this.a=d
this.b=e},
bLU:function bLU(d){this.a=d},
J3:function J3(d,e,f){this.c=d
this.d=e
this.a=f},
aS8:function aS8(d){var _=this
_.d=!1
_.e=d
_.c=_.a=null},
cm0:function cm0(d){this.a=d},
cm1:function cm1(d){this.a=d},
cm_:function cm_(d){this.a=d},
cm2:function cm2(d,e,f){this.a=d
this.b=e
this.c=f},
clZ:function clZ(d,e){this.a=d
this.b=e},
clY:function clY(d,e){this.a=d
this.b=e},
clX:function clX(d,e){this.a=d
this.b=e},
clW:function clW(d,e){this.a=d
this.b=e},
e0j:function e0j(d){this.a=d},
e0k:function e0k(){},
e0l:function e0l(d){this.a=d},
b7l(d,e,f,g){return C.f74(d,e,f,g)},
f74(d,e,f,g){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$b7l=A.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
s=C.f8_(e,f)
p=$.t5()
o=A.a([A5.T8(s,"application/pdf",g)],x.r)
n=A.a([g],x.s)
m=B.b.Z(g,0,g.length-4)
w=6
return A.b(p.hD(0,X.tP(n,o,m,m)),$async$b7l)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a2(k)
q=A.ak(k)
if(d.e!=null)d.a0(x.q).f.aQ(L.Ao)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$b7l,v)},
eua(d){var w,v=A.a4(d,"\u2014",",")
v=A.a4(v,"\u2013","-")
v=A.a4(v,"\u201c",'"')
v=A.a4(v,"\u201d",'"')
v=A.a4(v,"\u2018","'")
v=A.a4(v,"\u2019","'")
w=A.V("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a4(v,w,"")},
f21(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.eua(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.L)(w),++u){for(t=B.b.dw(B.b.p(w[u]),A.V("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.L)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
f8_(b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="0.25 0.38 0.07",b1="0.12 0.16 0.22",b2="segue para a proxima pergunta.",b3="1.00 0.95 0.95",b4=A.a([],x._)
for(w=b5.length,v=x.R,u=0;u<b5.length;b5.length===w||(0,A.L)(b5),++u){t=b5[u]
s=A.a([],v)
r=new C.e0m(s)
q=t.x
if(q==null)q="Art. "+t.a+"\xba"
r.$7("FLUXOGRAMA, "+b6.toUpperCase()+", "+q.toUpperCase(),10,!0,b0,a9,0,92)
r.$7(t.b,20,!0,b0,a9,6,46)
r.$7("Fluxo de decisao",12,!0,b0,a9,16,88)
for(q=t.e,p=0;p<q.length;){o=q[p]
r.$7("v",11,!0,b0,a9,2,88);++p
r.$7(""+p+". "+o.a,11,!0,b1,"1.00 0.98 0.92",4,88)
n=o.d
if(n==null)n=b2
r.$7("SIM, "+o.b+": "+n,11,!1,b1,"0.95 0.99 0.88",5,88)
n=o.e
if(n==null)n=b2
r.$7("NAO, "+o.c+": "+n,11,!1,b1,b3,5,88)}r.$7("Exemplo percorrendo o fluxo",12,!0,b0,a9,16,88)
r.$7(t.f,11,!1,b1,a9,4,88)
r.$7("Pegadinhas de prova",11,!0,"0.60 0.11 0.11",b3,16,88)
for(q=t.r,n=q.length,m=0;m<q.length;q.length===n||(0,A.L)(q),++m)r.$7("- "+q[m],11,!1,b1,b3,4,88)
r.$7("Frase para guardar: "+t.w,11,!0,b0,"0.97 1.00 0.93",14,88)
r.$7("Estudos Juridicos, Resumos Fluxograma",9,!1,"0.42 0.45 0.50",a9,18,100)
l=A.a([],v)
for(q=s.length,k=744,m=0;m<s.length;s.length===q||(0,A.L)(s),++m){n=s[m].a
if(k-(n[1]*1.45+n[5])<52&&l.length!==0){b4.push(l)
l=A.a([],v)
k=744}j=n[5]
i=n[1]
k-=j+i
l.push(new A.pE([n[0],i,n[2],n[3],n[4],k]))
k-=n[1]*0.45}if(l.length!==0)b4.push(l)}if(b4.length===0)b4.push(A.a([],v))
h=A.a([],x.s)
w=x.X
v=A.a([],w)
for(p=0;p<b4.length;++p)v.push(5+p*2)
h.push("<< /Type /Catalog /Pages 2 0 R >>")
h.push("<< /Type /Pages /Kids ["+new A.ab(v,new C.e0n(),x.E).a5(0," ")+"] /Count "+b4.length+" >>")
h.push(y.E)
h.push(y.d)
for(p=0;p<b4.length;){h.push(y.s+(v[p]+1)+" 0 R >>")
g=new A.eC("")
g.a="1 1 1 rg 0 0 595 842 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.40 0.64 0.05 rg 0 800 595 42 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.40 0.64 0.05 rg 0 800 595 42 re f\n0.25 0.38 0.07 rg 0 796 595 4 re f\n"
for(q=b4[p],n=q.length,u=0;u<q.length;q.length===n||(0,A.L)(q),++u){j=q[u].a
f=j[0]
e=j[1]
d=j[2]
a0=j[3]
a1=j[4]
a2=j[5]
if(f.length===0)continue
if(a1!=null){j=a1+" rg 40 "+B.k.aZ(a2-4,1)+" 515 "+B.k.aZ(e*1.45,1)+" re f\n"
g.a+=j}j=d?"F2":"F1"
i=B.k.aZ(a2,1)
a3=C.eua(f)
a3=A.a4(a3,"\\","\\\\")
a3=A.a4(a3,"(","\\(")
j="BT /"+j+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a4(a3,")","\\)")+") Tj ET\n"
g.a+=j}++p
q=g.a+=y.x+p+" de "+b4.length+") Tj ET\n"
h.push("<< /Length "+B.fy.bL(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.q(0)+"endstream")}a4=new A.D0($.xU())
a5=new C.e0o(a4)
a5.$1("%PDF-1.4\n")
a6=A.a([],w)
for(p=0;p<h.length;p=a7){a6.push(a4.gD(0))
a7=p+1
a5.$1(""+a7+" 0 obj\n"+h[p]+"\nendobj\n")}a8=a4.gD(0)
a5.$1("xref\n0 "+(h.length+1)+"\n")
a5.$1("0000000000 65535 f \n")
for(w=a6.length,u=0;u<a6.length;a6.length===w||(0,A.L)(a6),++u)a5.$1(B.b.aV(B.m.q(a6[u]),10,"0")+" 00000 n \n")
a5.$1("trailer\n<< /Size "+(h.length+1)+" /Root 1 0 R >>\nstartxref\n"+a8+"\n%%EOF\n")
return a4.qc()},
qi:function qi(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
up:function up(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j},
aIo:function aIo(d){this.a=d},
bLY:function bLY(d){this.a=d},
bLZ:function bLZ(d,e){this.a=d
this.b=e},
bLX:function bLX(d){this.a=d},
Er:function Er(d,e,f){this.c=d
this.d=e
this.a=f},
akL:function akL(d){var _=this
_.d=0
_.e=null
_.f=d
_.c=_.a=_.r=null},
cm9:function cm9(){},
cm8:function cm8(d){this.a=d},
cm4:function cm4(d){this.a=d},
cm5:function cm5(d,e){this.a=d
this.b=e},
cm3:function cm3(d,e){this.a=d
this.b=e},
cm6:function cm6(d,e){this.a=d
this.b=e},
cm7:function cm7(d){this.a=d},
cma:function cma(d){this.a=d},
cmc:function cmc(d,e,f){this.a=d
this.b=e
this.c=f},
cmb:function cmb(d){this.a=d},
cmd:function cmd(d){this.a=d},
cme:function cme(d,e,f){this.a=d
this.b=e
this.c=f},
cmf:function cmf(d){this.a=d},
cmg:function cmg(d){this.a=d},
cmh:function cmh(d,e,f){this.a=d
this.b=e
this.c=f},
e0m:function e0m(d){this.a=d},
e0n:function e0n(){},
e0o:function e0o(d){this.a=d},
k0(d){var w,v=B.b.p(d==null?"":d)
v=A.a4(v.toLowerCase(),"\xe1","a")
v=A.a4(v," ","_")
w=A.a4(v,"-","_")
A:{if("cornell"===w){v="cornell"
break A}if("feynman"===w){v="feynman"
break A}if("sq3r"===w){v="sq3r"
break A}if("comparativas"===w||"comparativa"===w||"tabelas_comparativas"===w){v="comparativas"
break A}if("fluxograma"===w||"fluxogramas"===w){v="fluxograma"
break A}if("mapas"===w||"mapa"===w||"mapas_mentais"===w||"mapa_mental"===w){v="mapas"
break A}if("palacio"===w||"palacio_da_memoria"===w||"palacio_memoria"===w){v="palacio"
break A}v="conceituais"
break A}return v},
Am(d){var w
switch(C.k0(d)){case"cornell":w="Cornell"
break
case"feynman":w="Feynman"
break
case"sq3r":w="SQ3R"
break
case"comparativas":w="Tabelas Comparativas"
break
case"fluxograma":w="Fluxograma"
break
case"mapas":w="Mapas Mentais"
break
case"palacio":w="Pal\xe1cio da Mem\xf3ria"
break
default:w="Conceitual"
break}return w},
HA(d){var w
switch(C.k0(d)){case"cornell":w=B.bh
break
case"feynman":w=B.aq
break
case"sq3r":w=B.fa
break
case"comparativas":w=B.ns
break
case"fluxograma":w=B.dI
break
case"mapas":w=B.mc
break
case"palacio":w=B.lk
break
default:w=B.an
break}return w},
exp(d){var w
switch(C.k0(d)){case"cornell":w=B.yZ
break
case"feynman":w=B.lt
break
case"sq3r":w=B.a4_
break
case"comparativas":w=B.yY
break
case"fluxograma":w=B.hY
break
case"mapas":w=B.fx
break
case"palacio":w=B.a4k
break
default:w=B.aV
break}return w},
vU(d){var w=d==null?null:B.b.p(J.a0(d))
return w==null?"":w},
f1c(d){var w,v,u=x.f
if(u.b(d))return J.cK(d,x.N,x.z)
if(typeof d=="string"&&B.b.p(d).length!==0)try{w=B.R.bx(0,d,null)
if(u.b(w)){u=J.cK(w,x.N,x.z)
return u}if(typeof w=="string"&&B.b.p(w).length!==0){u=A.a7(["texto",w],x.N,x.z)
return u}}catch(v){u=A.a7(["texto",B.b.p(d)],x.N,x.z)
return u}return B.bK},
dSS(d){var w,v,u=x.j
if(u.b(d))return d
if(typeof d=="string"&&B.b.p(d).length!==0)try{w=B.R.bx(0,d,null)
if(u.b(w))return w}catch(v){u=new A.ab(A.a(d.split("\n"),x.s),new C.dST(),x.e).bI(0,new C.dSU())
u=A.I(u,u.$ti.i("N.E"))
return u}if(d==null)return B.d8
return[d]},
a54(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=A.a([],x.s)
for(w=J.af(C.dSS(d)),v=x.f,u=x.N,t=x.z;w.t();){s=w.gC(w)
if(v.b(s)){r=J.cK(s,u,t)
q=r.h(0,"texto")
if(q==null)q=r.h(0,"conteudo")
if(q==null)q=r.h(0,"resposta")
if(q==null)q=r.h(0,"explicacao")
if(q==null)q=r.h(0,"descricao")
p=q==null?m:B.b.p(J.a0(q))
if(p==null)p=""
q=r.h(0,"titulo")
if(q==null)q=r.h(0,"topico")
if(q==null)q=r.h(0,"nome")
o=q==null?m:B.b.p(J.a0(q))
if(o==null)o=""
q=o.length!==0
if(q&&p.length!==0)l.push(o+": "+p)
else if(p.length!==0)l.push(p)
else if(q)l.push(o)}else{q=s==null
n=q?m:B.b.p(J.a0(s))
if((n==null?"":n).length!==0){q=q?m:B.b.p(J.a0(s))
l.push(q==null?"":q)}}}return l},
f1d(d){var w,v,u,t,s,r=A.a([],x.t)
for(w=J.af(C.dSS(d)),v=x.f,u=x.N,t=x.z;w.t();){s=w.gC(w)
if(v.b(s))r.push(J.cK(s,u,t))}return r},
bJU(d,e){var w,v,u,t,s,r,q,p,o,n=J.Q(d),m=C.f1c(n.h(d,"conteudo")),l=n.h(d,"artigo_id")
l=C.vU(l==null?n.h(d,"id"):l)
w=n.h(d,"lei_slug")
w=C.vU(w==null?n.h(d,"slug"):w)
v=n.h(d,"numero_canonico")
if(v==null)v=n.h(d,"numero")
v=C.vU(v==null?n.h(d,"artigo_numero"):v)
u=C.k0(C.vU(n.h(d,"metodo")))
t=C.vU(n.h(d,"titulo"))
s=n.h(d,"frase_guardar")
if(s==null)s=n.h(d,"frase_para_guardar")
s=C.vU(s==null?n.h(d,"frase"):s)
r=C.a54(n.h(d,"pegadinhas"))
q=new C.bJV().$1(n.h(d,"aplicavel"))
p=n.h(d,"motivo_nao_aplicavel")
if(p==null)p=n.h(d,"motivo")
p=C.vU(p==null?n.h(d,"nao_aplicavel_motivo"):p)
o=n.h(d,"versao_padrao")
n=C.vU(o==null?n.h(d,"versao"):o)
o=e&&m.gbA(m)
return new C.my(l,w.toLowerCase(),v,u,t,s,r,q,p,m,n,o)},
f5J(d,e){var w,v="^\\D*\\d+"
if(d.guD()!==e.guD())return B.m.ad(d.guD(),e.guD())
w=d.c
if(B.b.p(B.b.cF(w,A.V(v,!0,!1,!1,!1),"")).length===0&&B.b.p(B.b.cF(e.c,A.V(v,!0,!1,!1,!1),"")).length!==0)return-1
if(B.b.p(B.b.cF(w,A.V(v,!0,!1,!1,!1),"")).length!==0&&B.b.p(B.b.cF(e.c,A.V(v,!0,!1,!1,!1),"")).length===0)return 1
return B.b.ad(w,e.c)},
e8R(d,e,f,g,h,i,j,k,l,m){return new C.aBB(f,g,j,m,k,l,i,e,d,h,null)},
dST:function dST(){},
dSU:function dSU(){},
my:function my(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o},
bJV:function bJV(){},
bJW:function bJW(){},
bJX:function bJX(){},
bJY:function bJY(d){this.a=d},
bJZ:function bJZ(){},
bK_:function bK_(){},
bK0:function bK0(){},
P_:function P_(d){this.a=d},
bPt:function bPt(){},
bPv:function bPv(){},
bPw:function bPw(){},
bPu:function bPu(){},
aeY:function aeY(d,e){this.c=d
this.a=e},
aZZ:function aZZ(){var _=this
_.f=_.e=_.d=null
_.r=""
_.c=_.a=_.w=null},
cNI:function cNI(d,e){this.a=d
this.b=e},
cNN:function cNN(d,e){this.a=d
this.b=e},
cNM:function cNM(d,e){this.a=d
this.b=e},
cNO:function cNO(d){this.a=d},
cNL:function cNL(d,e){this.a=d
this.b=e},
cNP:function cNP(d,e,f){this.a=d
this.b=e
this.c=f},
cNK:function cNK(d,e){this.a=d
this.b=e},
cNQ:function cNQ(d){this.a=d},
cNJ:function cNJ(d){this.a=d},
RY:function RY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b0S:function b0S(d,e){var _=this
_.d=d
_.e=!0
_.f=null
_.r=""
_.w=60
_.x=null
_.y=e
_.z=0
_.c=_.a=_.Q=null},
cX8:function cX8(){},
cX4:function cX4(d){this.a=d},
cX5:function cX5(d,e){this.a=d
this.b=e},
cX6:function cX6(d,e){this.a=d
this.b=e},
cX7:function cX7(d){this.a=d},
cX3:function cX3(d,e){this.a=d
this.b=e},
cXb:function cXb(d){this.a=d},
cXc:function cXc(d){this.a=d},
cXa:function cXa(d,e){this.a=d
this.b=e},
cXd:function cXd(d){this.a=d},
cXe:function cXe(d,e){this.a=d
this.b=e},
cXf:function cXf(d){this.a=d},
cX9:function cX9(d){this.a=d},
Se:function Se(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aq1:function aq1(){var _=this
_.d=null
_.e=!0
_.c=_.a=_.f=null},
dfl:function dfl(d){this.a=d},
dfm:function dfm(d,e){this.a=d
this.b=e},
dfn:function dfn(d,e){this.a=d
this.b=e},
dfo:function dfo(d){this.a=d},
dfp:function dfp(d){this.a=d},
aBD:function aBD(d,e,f){this.c=d
this.d=e
this.a=f},
bo7:function bo7(d){this.a=d},
aBB:function aBB(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bo2:function bo2(d){this.a=d},
cl:function cl(d,e,f){this.a=d
this.b=e
this.c=f},
erJ(d,e,f,g,h,i,j,k){return new C.aZY(d,f,g,k,i,e,j,h,null)},
eqN(d,e,f,g,h,i,j,k,l,m,n,o,p){return new C.aS3(e,f,g,h,p,d,k,l,o,m,n,i,j,null)},
b5H(d,e,f,g,h){var w=null,v=A.r(14),u=A.ai(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ae(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.V,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.w(w,A.x(t,B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.u(e,w,u,v,w,w,B.l),w,w,w,w,B.af,w,w,1/0)},
esK(d){var w,v,u,t=null,s=x.p,r=A.a([],s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,A.L)(d),++v){u=d[v]
r.push(new A.B(B.bi,A.G(A.a([A.w(t,t,B.h,t,t,new A.u(B.cZ,t,t,t,t,t,B.ac),t,7,t,F.nG,t,t,t,7),B.ag,new A.aR(1,B.O,A.d(u,t,t,t,t,t,D.q1,t,t,t),t)],s),B.n,t,B.d,B.e,0,t),t))}return C.b5H(B.eZ,D.Lt,B.cZ,r,"Pegadinhas de prova")},
esJ(d,e,f,g){var w=null
return C.b5H(g,f,e,A.a([A.d(d,w,w,w,w,w,A.ae(w,w,e,w,w,w,w,w,w,w,w,16,w,w,B.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),"Frase para guardar")},
a4Q(d,e,f,g){return C.f_h(d,e,f,g)},
f_h(d,e,f,g){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$a4Q=A.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
q=$.t5()
p=A.a([A5.T8(e,"application/pdf",f)],x.r)
o=A.a([f],x.s)
n=B.b.Z(f,0,f.length-4)
w=6
return A.b(q.hD(0,X.tP(o,p,n,n)),$async$a4Q)
case 6:u=1
w=5
break
case 3:u=2
l=t.pop()
s=A.a2(l)
r=A.ak(l)
if(d.e!=null)d.a0(x.q).f.aQ(L.Ao)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$a4Q,v)},
eu9(d){var w,v=A.a4(d,"\u2014",",")
v=A.a4(v,"\u2013","-")
v=A.a4(v,"\u201c",'"')
v=A.a4(v,"\u201d",'"')
v=A.a4(v,"\u2018","'")
v=A.a4(v,"\u2019","'")
w=A.V("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a4(v,w,"")},
f20(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.eu9(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.L)(w),++u){for(t=B.b.dw(B.b.p(w[u]),A.V("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.L)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
exf(d,e){var w,v,u,t,s,r,q,p,o,n,m="0.08 0.37 0.45",l="0.98 0.98 0.98",k="0.12 0.16 0.22",j="1.00 0.95 0.95",i=A.a([],x.J)
for(w=d.length,v=x.s,u=x.R,t=0;t<d.length;d.length===w||(0,A.L)(d),++t){s=d[t]
r=new C.akR("0.03 0.57 0.70",m,A.a([],u))
q=s.z
if(q==null)q="Art. "+s.a+"\xba"
r.DZ(0,"SQ3R, "+e.toUpperCase()+", "+q.toUpperCase(),10,!0,m,null,0,92)
r.DZ(0,s.b,20,!0,m,null,6,46)
r.kU(0,"Texto da lei",11,!0,m,l,14)
r.kU(0,s.c,11,!1,k,l,4)
p=new C.e0r(r)
p.$3(1,"Explorar",A.a([s.d],v))
p.$4$numerado(2,"Perguntar",s.e,!0)
p.$3(3,"Ler",s.f)
p.$4$numerado(4,"Recitar sem olhar",s.r,!0)
p.$3(5,"Revisar",s.w)
r.kU(0,"Pegadinhas de prova",11,!0,"0.60 0.11 0.11",j,16)
for(q=s.x,o=q.length,n=0;n<q.length;q.length===o||(0,A.L)(q),++n)r.kU(0,"- "+q[n],11,!1,k,j,4)
r.kU(0,"Frase para guardar: "+s.y,11,!0,m,"0.93 0.99 1.00",14)
r.DZ(0,"Estudos Juridicos, Resumos SQ3R",9,!1,"0.42 0.45 0.50",null,18,100)
i.push(r)}return C.eur(i)},
exe(d,e){var w,v,u,t,s,r,q,p,o,n,m,l="0.62 0.09 0.30",k=null,j="0.98 0.98 0.98",i="0.12 0.16 0.22",h="0.99 0.95 0.97",g="1.00 0.95 0.95",f=A.a([],x.J)
for(w=d.length,v=x.R,u=0;u<d.length;d.length===w||(0,A.L)(d),++u){t=d[u]
s=new C.akR("0.86 0.15 0.47",l,A.a([],v))
r=t.y
if(r==null)r="Art. "+t.a+"\xba"
s.DZ(0,"TABELAS COMPARATIVAS, "+e.toUpperCase()+", "+r.toUpperCase(),10,!0,l,k,0,92)
s.DZ(0,t.b,20,!0,l,k,6,46)
s.kU(0,"Texto da lei",11,!0,l,j,14)
s.kU(0,t.c,11,!1,i,j,4)
r=t.d
q=t.e
s.kU(0,r+"  x  "+q,12,!0,l,h,16)
for(p=t.f,o=p.length,r+=": ",q+=": ",n=0;n<p.length;p.length===o||(0,A.L)(p),++n){m=p[n]
s.kU(0,m.a.toUpperCase(),11,!0,l,h,12)
s.kU(0,r+m.b,11,!1,i,k,4)
s.kU(0,q+m.c,11,!1,i,"1.00 0.98 0.92",4)}s.kU(0,"Conclusao da comparacao",12,!0,l,h,16)
s.kU(0,t.r,11,!1,i,h,4)
s.kU(0,"Pegadinhas de prova",11,!0,"0.60 0.11 0.11",g,16)
for(r=t.w,q=r.length,n=0;n<r.length;r.length===q||(0,A.L)(r),++n)s.kU(0,"- "+r[n],11,!1,i,g,4)
s.kU(0,"Frase para guardar: "+t.x,11,!0,l,h,14)
s.DZ(0,"Estudos Juridicos, Resumos Tabelas Comparativas",9,!1,"0.42 0.45 0.50",k,18,100)
f.push(s)}return C.eur(f)},
eur(b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1="1 1 1 rg 0 0 595 842 re f\n",b2=A.a([],x.aX)
for(w=b3.length,v=x.R,u=0;u<b3.length;b3.length===w||(0,A.L)(b3),++u){t=b3[u]
s=A.a([],v)
for(r=t.c,q=r.length,p=t.a,o=t.b,n=744,m=0;m<r.length;r.length===q||(0,A.L)(r),++m){l=r[m].a
if(n-(l[1]*1.45+l[5])<52&&s.length!==0){b2.push(new A.aK(s,p,o))
s=A.a([],v)
n=744}k=l[5]
j=l[1]
n-=k+j
s.push(new A.pE([l[0],j,l[2],l[3],l[4],n]))
n-=l[1]*0.45}if(s.length!==0)b2.push(new A.aK(s,p,o))}if(b2.length===0)b2.push(new A.aK(A.a([],v),"0.03 0.57 0.70","0.08 0.37 0.45"))
i=A.a([],x.s)
w=x.X
v=A.a([],w)
for(h=0;h<b2.length;++h)v.push(5+h*2)
i.push("<< /Type /Catalog /Pages 2 0 R >>")
i.push("<< /Type /Pages /Kids ["+new A.ab(v,new C.dTJ(),x.E).a5(0," ")+"] /Count "+b2.length+" >>")
i.push(y.E)
i.push(y.d)
for(h=0;h<b2.length;){g=v[h]
f=b2[h]
e=f.a
i.push(y.s+(g+1)+" 0 R >>")
d=new A.eC("")
d.a=b1
r=b1+(f.b+" rg 0 800 595 42 re f\n")
d.a=r
d.a=r+(f.c+" rg 0 796 595 4 re f\n")
for(r=e.length,u=0;u<e.length;e.length===r||(0,A.L)(e),++u){q=e[u].a
a0=q[0]
a1=q[1]
a2=q[2]
a3=q[3]
a4=q[4]
a5=q[5]
if(a0.length===0)continue
if(a4!=null){q=a4+" rg 40 "+B.k.aZ(a5-4,1)+" 515 "+B.k.aZ(a1*1.45,1)+" re f\n"
d.a+=q}q=a2?"F2":"F1"
p=B.k.aZ(a5,1)
o=C.eu9(a0)
o=A.a4(o,"\\","\\\\")
o=A.a4(o,"(","\\(")
q="BT /"+q+" "+a1+" Tf "+a3+" rg 48 "+p+" Td ("+A.a4(o,")","\\)")+") Tj ET\n"
d.a+=q}++h
r=d.a+=y.x+h+" de "+b2.length+") Tj ET\n"
i.push("<< /Length "+B.fy.bL(r.charCodeAt(0)==0?r:r).length+" >>\nstream\n"+d.q(0)+"endstream")}a6=new A.D0($.xU())
a7=new C.dTK(a6)
a7.$1("%PDF-1.4\n")
a8=A.a([],w)
for(h=0;h<i.length;h=a9){a8.push(a6.gD(0))
a9=h+1
a7.$1(""+a9+" 0 obj\n"+i[h]+"\nendobj\n")}b0=a6.gD(0)
a7.$1("xref\n0 "+(i.length+1)+"\n")
a7.$1("0000000000 65535 f \n")
for(w=a8.length,u=0;u<a8.length;a8.length===w||(0,A.L)(a8),++u)a7.$1(B.b.aV(B.m.q(a8[u]),10,"0")+" 00000 n \n")
a7.$1("trailer\n<< /Size "+(i.length+1)+" /Root 1 0 R >>\nstartxref\n"+b0+"\n%%EOF\n")
return a6.qc()},
DO:function DO(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
jH:function jH(d,e,f){this.a=d
this.b=e
this.c=f},
DL:function DL(d,e,f,g,h,i,j,k,l,m){var _=this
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
aIp:function aIp(d){this.a=d},
bM1:function bM1(d){this.a=d},
bM0:function bM0(d){this.a=d},
bM_:function bM_(d){this.a=d},
aIl:function aIl(d){this.a=d},
bLQ:function bLQ(d){this.a=d},
bLP:function bLP(d){this.a=d},
bLO:function bLO(d){this.a=d},
aZY:function aZY(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
cNH:function cNH(d,e){this.a=d
this.b=e},
Pl:function Pl(d,e,f){this.c=d
this.d=e
this.a=f},
bo8:function bo8(d,e){this.a=d
this.b=e},
Pi:function Pi(d,e,f){this.c=d
this.d=e
this.a=f},
bo1:function bo1(d,e){this.a=d
this.b=e},
bo0:function bo0(){},
aS3:function aS3(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.at=o
_.ax=p
_.a=q},
cl2:function cl2(d){this.a=d},
akR:function akR(d,e,f){this.a=d
this.b=e
this.c=f},
e0r:function e0r(d){this.a=d},
dTJ:function dTJ(){},
dTK:function dTK(d){this.a=d},
eij(d,e,f,g){return new C.axL(g,e,f,d,null)},
axL:function axL(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
bcZ:function bcZ(){},
bd_:function bd_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bcY:function bcY(d){this.a=d}},D,AQ,AR,Aq,Ar,AS,AT,R,AU,As,AV,AW,AX,AY,AZ,B_,B0,B1,At,B2,A0,A1,Ad,Au,Av,B3,B4,Aw,B5,B6,K,B7,Ax,Ay,B8,B9,X,Ba,Bb,Bc,Bd,Az,Be,Bf,Ae,Bg,Bh,Bi,Bj,Bk,Bl,Bm,Bn,Bo,A2,F,Bp,Bq,Af,Y,Br,Bs,Bt,Bu,Bv,Bw,Ag,Bx,Ah,A3,By,M,Bz,Z,P,A4,BA,E,L,AA,AB,N,BB,A5,Q,BC,AC,AD,AE,BD,BE,BF,BG,BH,A6,BI,S,BJ,BK,BL,BM,G,AF,BN,BO,BP,A7,A8,T,A_
J=c[1]
A=c[0]
B=c[2]
AG=c[535]
A9=c[477]
O=c[334]
Aa=c[1007]
AH=c[921]
Ai=c[623]
U=c[588]
AI=c[1041]
AJ=c[502]
Aj=c[700]
V=c[347]
Ak=c[706]
AK=c[789]
AL=c[604]
AM=c[593]
AN=c[1068]
H=c[308]
Al=c[780]
Am=c[225]
An=c[568]
I=c[262]
W=c[561]
Ao=c[582]
AO=c[466]
AP=c[491]
Ab=c[301]
Ap=c[270]
Ac=c[455]
C=a.updateHolder(c[30],C)
D=c[1087]
AQ=c[914]
AR=c[543]
Aq=c[129]
Ar=c[384]
AS=c[373]
AT=c[882]
R=c[493]
AU=c[745]
As=c[175]
AV=c[153]
AW=c[250]
AX=c[268]
AY=c[479]
AZ=c[206]
B_=c[539]
B0=c[540]
B1=c[542]
At=c[547]
B2=c[1077]
A0=c[902]
A1=c[757]
Ad=c[722]
Au=c[392]
Av=c[226]
B3=c[996]
B4=c[618]
Aw=c[707]
B5=c[602]
B6=c[403]
K=c[319]
B7=c[517]
Ax=c[440]
Ay=c[650]
B8=c[315]
B9=c[468]
X=c[290]
Ba=c[829]
Bb=c[612]
Bc=c[716]
Bd=c[732]
Az=c[728]
Be=c[713]
Bf=c[310]
Ae=c[471]
Bg=c[352]
Bh=c[304]
Bi=c[498]
Bj=c[610]
Bk=c[415]
Bl=c[603]
Bm=c[515]
Bn=c[876]
Bo=c[221]
A2=c[147]
F=c[758]
Bp=c[560]
Bq=c[742]
Af=c[844]
Y=c[584]
Br=c[299]
Bs=c[497]
Bt=c[534]
Bu=c[681]
Bv=c[492]
Bw=c[249]
Ag=c[1089]
Bx=c[832]
Ah=c[420]
A3=c[439]
By=c[606]
M=c[978]
Bz=c[572]
Z=c[523]
P=c[234]
A4=c[530]
BA=c[191]
E=c[155]
L=c[916]
AA=c[182]
AB=c[913]
N=c[227]
BB=c[571]
A5=c[224]
Q=c[919]
BC=c[494]
AC=c[636]
AD=c[396]
AE=c[510]
BD=c[645]
BE=c[170]
BF=c[425]
BG=c[1090]
BH=c[279]
A6=c[271]
BI=c[284]
S=c[320]
BJ=c[272]
BK=c[529]
BL=c[749]
BM=c[928]
G=c[253]
AF=c[1088]
BN=c[280]
BO=c[458]
BP=c[546]
A7=c[544]
A8=c[609]
T=c[772]
A_=c[545]
C.UP.prototype={
J(){return new C.b10(new A.cq(B.aZ,$.az()))},
c2O(d,e,f){return this.x.$3(d,e,f)},
gaq(){return this.d}}
C.b10.prototype={
m(){var w=this.d
w.a4$=$.az()
w.X$=0
this.a_()},
A(d){var w,v,u,t,s=this,r=null,q=A.ad(d,B.Y,x.w).w.a.a>=1024?32:16,p=s.a,o=p.c,n=x.O,m=x.p
p=A.eY(r,B.L,r,r,r,r,B.pp,A.fi(new A.z("resumos-atalho-voltar-"+o,n),new C.cYm(d)),64,r,A.G(A.a([A.an(p.f,p.r,r,r,r,24),B.ag,A.a1(A.d(p.d,r,1,B.y,r,r,AO.AZ,r,r,r),1)],m),B.i,r,B.d,B.e,0,r),r)
w=A.a([A.d(s.a.e,r,r,r,r,r,AY.Ji,r,r,r),B.J],m)
v=s.a
if(v.w){u=v.d
t=v.r
B.c.v(w,A.a([I.uy(new A.z("resumos-atalho-busca-"+v.c,n),r,s.d,t,"Buscar em "+u,r,new C.cYn(s),r),B.J],m))}w.push(s.a.c2O(d,s.e,new C.cYo(s)))
return A.bB(p,B.L,A.by(!0,r,w,r,r,new A.P(q,12,q,110),r,r,B.C,!1),r,r,new A.z("tela-atalho-resumos-"+o,n))}}
C.GU.prototype={
A(d){var w=null,v=this.c
return A.b5(w,w,w,new A.ew(!0,A.db(new C.c7b(C.b6s(v))),w),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,!0,w,w,w,w,"Capa de "+v,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,B.S,w)}}
C.aSl.prototype={
ah(d,e){var w,v,u,t,s,r,q,p,o
$.as()
w=A.aD()
w.r=B.f.j(0.13).gB(0)
w.c=1
for(v=e.a,u=e.b,t=u*0.12,s=u*0.88,r=1;r<=3;++r){q=v*r/4
d.bR(new A.q(q,t),new A.q(q,s),w)}t=v*0.82
s=$.as()
p=A.aD()
p.r=B.f.j(0.1).gB(0)
d.aX(new A.q(t,u*0.16),v*0.34,p)
o=new A.bj(s.r,B.a7,null,null,A.a([],x.gr))
o.I(new A.c6(-v*0.2,u))
o.I(new A.aY(v*0.55,0))
o.I(new A.aY(t,0))
o.I(new A.aY(v*0.08,u))
o.I(new A.dk())
t=A.aD()
t.r=B.f.j(0.07).gB(0)
d.b0(o,t)
u-=3
t=A.aD()
t.r=A.aI(this.b,B.f,0.35).gB(0)
d.cM(new A.ac(0,u,0+v,u+3),t)},
bl(d){return!d.b.u(0,this.b)}}
C.a2s.prototype={
A(d){var w=null,v=A.ad(d,B.Y,x.w).w.a.a,u=A.r(20),t=v<420?v-96:340
return Ab.o9(w,B.x,new A.aa(t,w,A.x(A.a([D.YU,B.J,A.d(this.c.gaq(),w,3,B.y,w,w,Bi.dZ,B.I,w,w),B.ai,D.enx],x.p),B.i,w,B.d,B.F,0,B.j),w),D.fmQ,new A.bk(u,B.A),w)}}
C.a2t.prototype={
A(d){var w=null,v=A.r(20),u=A.d('O texto de "'+this.c.gaq()+'" n\xe3o chegou agora. Confira a conex\xe3o e tente de novo.',w,w,w,w,w,AT.Jm,w,w,w)
return Ab.o9(A.a([A.dC(Be.Jv,w,w,w,new C.cda(d),w,w),A.cF(B.cL,D.fjK,new C.cdb(d),A.c7(B.an,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),B.x,u,D.fkA,new A.bk(v,B.A),D.epO)}}
C.TY.prototype={
J(){return new C.akU(D.adn)},
hZ(){return this.f.$0()}}
C.akU.prototype={
a2(){this.a7()
this.SW()},
SW(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o
var $async$SW=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.l(new C.coF(r))
t=4
w=7
return A.b(r.a.hZ(),$async$SW)
case 7:q=e
if(r.c==null){w=1
break}r.l(new C.coG(r,q))
t=2
w=6
break
case 4:t=3
o=s.pop()
if(r.c==null){w=1
break}r.l(new C.coH(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$SW,v)},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(l.e||l.f||J.bA(l.d)){w=A.ad(d,B.Y,x.w).w
if(l.e)v=Ao.a2f
else{v=x.p
u=A.a([A.d(l.f?"N\xe3o foi poss\xedvel carregar os subtemas agora.":"Nenhum subtema.",k,k,k,k,k,B.f8,B.I,k,k)],v)
if(l.f)B.c.v(u,A.a([B.a8,A.f2(B.cL,k,l.gbQX(),k)],v))
v=A.x(u,B.i,k,B.d,B.F,0,B.j)}return A.w(k,new A.B(L.ND,v,k),B.h,k,new A.aE(0,1/0,0,w.a.b*0.88),D.aLr,k,k,k,k,k,k,k,k)}w=l.a
v=C.kj(w.e)
w=w.d
u=A.a([],x.dB)
for(t=J.af(l.d),s=x.s,r=x.e;t.t();){q=t.gC(t)
p=q.a
o=q.b
n=q.c
q=q.d
m=q==null
p=new A.ab(A.a([p,o,n,m?"":q],s),A.ewu(),r).a5(0,"|")
if(m||q.length===0)q=n
o=l.a
u.push(new Aq.tr(p,q,o.c+" \xb7 "+C.Ds(o.e),!0))}return new Aq.J2(w,"resumo_"+v,u,new C.coJ(l,d),k)}}
C.MS.prototype={
P(){return"_MetodoResumo."+this.b}}
C.lp.prototype={
aJ(){return A.a7(["area",this.a,"total",this.b],x.N,x.z)}}
C.ad1.prototype={}
C.awK.prototype={}
C.bgJ.prototype={
gqe(){var w=this,v=!1
if(w.a.length===0)if(w.b.length===0)if(w.c.length===0){v=w.d
v=v==null||v.length===0}return v}}
C.K7.prototype={
gaq(){return this.a}}
C.bmw.prototype={
gqe(){var w=this,v=!1
if(w.a.length===0)if(w.b.length===0)if(w.c.length===0)if(w.d.length===0){v=w.e
v=v==null||v.length===0}return v}}
C.Z3.prototype={}
C.J9.prototype={
q(d){return this.a},
$ibG:1}
C.abg.prototype={
J(){return new C.alK(D.Bv,D.ddF)}}
C.alK.prototype={
ga4V(){var w=this.at
return w==null?this.at=!1:w},
a2(){var w,v=this
v.a7()
switch(v.a.w){case"cornell":w=D.tw
break
case"feynman":w=D.tx
break
case"sq3r":w=D.aBg
break
case"comparativas":w=D.aBh
break
case"fluxograma":w=D.aBi
break
default:w=D.Bv
break}v.d=w
v.vx()
v.vy()},
IP(d){return this.bFJ(d)},
bFJ(d){var w=0,v=A.m(x.D),u,t=2,s=[],r,q,p,o,n
var $async$IP=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bi(),$async$IP)
case 7:r=f
q=A.bh(J.t(r.a,d))
if(q==null||q.length===0){p=A.a([],x.t)
u=p
w=1
break}p=J.du(x.j.a(B.R.bx(0,q,null)),x.P)
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
p=A.a([],x.t)
u=p
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$IP,v)},
vx(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$vx=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.IP("resumos:favoritos"),$async$vx)
case 3:j=e
w=4
return A.b(A6.HF("resumos"),$async$vx)
case 4:i=e
f=J
w=5
return A.b(N.rD("resumo_"+C.kj(r.d.b)),$async$vx)
case 5:h=f.t(e,C.Dm(r.a.c))
if(r.c==null){w=1
break}r.l(new C.ctk(r,h,j,i))
m=r.a
if(m.x)N.jw("resumo_"+C.kj(r.d.b),C.Dm(m.c),!0,null,null,null)
w=6
return A.b(r.IP("resumos:recentes"),$async$vx)
case 6:l=e
J.a5X(l,new C.ctl(r))
q=l
m=r.a.c
J.VP(q,0,A.a7(["id",m.a,"area",m.b,"tema",m.c,"subtema",m.d,"metodo",C.kj(r.d.b),"ts",Date.now()],x.N,x.z))
t=8
w=11
return A.b(A.bi(),$async$vx)
case 11:p=e
w=12
return A.b(p.aN("String","resumos:recentes",B.R.bn(J.qV(q,500).by(0),null)),$async$vx)
case 12:t=2
w=10
break
case 8:t=7
g=s.pop()
o=A.a2(g)
n=A.ak(g)
w=10
break
case 7:w=2
break
case 10:BI.Ak("resumos",r.a.c.a,0)
m=r.a.c
A6.VF(m.gaq(),1,"resumos",m.b,1)
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$vx,v)},
Dj(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$Dj=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:j=!r.r
if(r.c!=null)r.l(new C.ct8(r,j))
w=3
return A.b(N.jw("resumo_"+C.kj(r.d.b),C.Dm(r.a.c),!1,null,j,null),$async$Dj)
case 3:if(r.d!==D.Bv){w=1
break}w=4
return A.b(r.IP("resumos:favoritos"),$async$Dj)
case 4:m=e
J.a5X(m,new C.ct9(r))
q=m
if(j){l=r.a.c
J.VP(q,0,A.a7(["id",l.a,"area",l.b,"tema",l.c,"subtema",l.d,"ts",Date.now()],x.N,x.z))}t=6
w=9
return A.b(A.bi(),$async$Dj)
case 9:p=e
w=10
return A.b(p.aN("String","resumos:favoritos",B.R.bn(q,null)),$async$Dj)
case 10:t=2
w=8
break
case 6:t=5
i=s.pop()
o=A.a2(i)
n=A.ak(i)
w=8
break
case 5:w=2
break
case 8:BJ.NF("resumos",r.a.c.a,j)
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Dj,v)},
a_5(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$a_5=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:q=!u.ga4V()
if(u.c!=null)u.l(new C.ct7(u,q))
t=C.kj(u.d.b)
s=C.Dm(u.a.c)
r=q?100:0
w=2
return A.b(N.jw("resumo_"+t,s,!1,q,null,r),$async$a_5)
case 2:return A.k(null,v)}})
return A.l($async$a_5,v)},
a69(d){return this.bXz(d)},
bXz(d){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$a69=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(d===t.d){w=1
break}t.l(new C.ctA(t,d))
r=J
w=3
return A.b(N.rD("resumo_"+C.kj(t.d.b)),$async$a69)
case 3:s=r.t(f,C.Dm(t.a.c))
N.jw("resumo_"+C.kj(t.d.b),C.Dm(t.a.c),!0,null,null,null)
if(t.c==null||t.d!==d){w=1
break}t.l(new C.ctB(t,s))
case 1:return A.k(u,v)}})
return A.l($async$a69,v)},
vy(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$vy=A.i(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bi(),$async$vy)
case 7:q=a5
d=r.a.c
p=A.bh(J.t(q.a,"metodologias_"+d.a))
if(p!=null&&p.length!==0){o=J.du(x.j.a(B.R.bx(0,p,null)),x.P)
n=C.em0(o)
if(r.c!=null)d=n.a!=null||n.b!=null
else d=!1
if(d)r.l(new C.ctm(r,n))}t=2
w=6
break
case 4:t=3
a1=s.pop()
m=A.a2(a1)
l=A.ak(a1)
w=6
break
case 3:w=2
break
case 6:t=9
d=r.a
w=12
return A.b(C.dYK(d.c.a),$async$vy)
case 12:k=a5
if(r.c==null){w=1
break}r.l(new C.ctn(r,k))
j=A.a([],x.t)
if(k.a!=null){d=k.a
d.toString
J.b9(j,A.a7(["metodo","cornell","conteudo",r.aCg(d)],x.N,x.z))}if(k.b!=null){d=k.b
d.toString
J.b9(j,A.a7(["metodo","feynman","conteudo",r.aE2(d)],x.N,x.z))}i=j
w=J.al(i)!==0?13:14
break
case 13:t=16
w=19
return A.b(A.bi(),$async$vy)
case 19:h=a5
w=20
return A.b(h.aN("String","metodologias_"+r.a.c.a,B.R.bn(i,null)),$async$vy)
case 20:t=9
w=18
break
case 16:t=15
a2=s.pop()
g=A.a2(a2)
f=A.ak(a2)
w=18
break
case 15:w=9
break
case 18:case 14:e=r.a.w
if(!(J.E(e,"cornell")&&k.a==null))j=J.E(e,"feynman")&&k.b==null
else j=!0
w=j?21:22
break
case 21:w=23
return A.b(r.Cy(J.E(e,"cornell")?D.tw:D.tx),$async$vy)
case 23:case 22:r.a.toString
t=2
w=11
break
case 9:t=8
a3=s.pop()
if(r.c==null){w=1
break}r.l(new C.cto(r))
w=11
break
case 8:w=2
break
case 11:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$vy,v)},
Cy(d){return this.bws(d)},
bws(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Cy=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d===D.tw
if(!g&&d!==D.tx||q.z!=null){w=1
break}p=g?"cornell":"feynman"
q.l(new C.cts(q,d))
t=4
g=q.a
w=7
return A.b(C.avs(g.c,p),$async$Cy)
case 7:o=a1
if(q.c==null){r=[1]
w=5
break}q.l(new C.ctt(q,d,o))
t=9
w=12
return A.b(A.bi(),$async$Cy)
case 12:n=a1
m=A.a([],x.t)
g=q.as.a
if(g!=null)J.b9(m,A.a7(["metodo","cornell","conteudo",q.aCg(g)],x.N,x.z))
g=q.as.b
if(g!=null)J.b9(m,A.a7(["metodo","feynman","conteudo",q.aE2(g)],x.N,x.z))
l=m
w=13
return A.b(n.aN("String","metodologias_"+q.a.c.a,B.R.bn(l,null)),$async$Cy)
case 13:t=4
w=11
break
case 9:t=8
f=s.pop()
k=A.a2(f)
j=A.ak(f)
w=11
break
case 8:w=4
break
case 11:r.push(6)
w=5
break
case 4:t=3
e=s.pop()
i=A.a2(e)
if(q.c==null){r=[1]
w=5
break}q.l(new C.ctu(q,i))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new C.ctv(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Cy,v)},
aCg(d){var w,v,u,t,s,r,q=x.G,p=A.a([],q)
for(w=d.b,v=w.length,u=x.N,t=0;t<w.length;w.length===v||(0,A.L)(w),++t){s=w[t]
p.push(A.a7(["pergunta",s.a,"resposta",s.b],u,u))}q=A.a([],q)
for(w=d.c,v=w.length,t=0;t<w.length;w.length===v||(0,A.L)(w),++t){r=w[t]
q.push(A.a7(["topico",r.a,"conteudo",r.b],u,u))}return A.a7(["palavras_chave",d.a,"perguntas",p,"anotacoes",q,"resumo_geral",d.d],u,x.z)},
aE2(d){var w,v,u,t,s,r,q=x.G,p=A.a([],q)
for(w=d.c,v=w.length,u=x.N,t=0;t<w.length;w.length===v||(0,A.L)(w),++t){s=w[t]
p.push(A.a7(["ponto",s.a,"explicacao",s.b],u,u))}q=A.a([],q)
for(w=d.d,v=w.length,t=0;t<w.length;w.length===v||(0,A.L)(w),++t){r=w[t]
q.push(A.a7(["analogia",r.a,"relacao",r.b],u,u))}return A.a7(["conceito",d.a,"explicacao_simples",d.b,"lacunas",p,"analogias",q,"revisao_final",d.e],u,x.z)},
aOU(){var w,v,u,t,s,r,q,p,o,n,m=this,l=m.a.c,k=l.b+" \xb7 "+l.c+"\n"+l.gaq()+"\n\n",j=m.d
if(j===D.tw&&m.as.a!=null){j=m.as.a
j.toString
w=x.s
v=A.a(["Palavras-chave"],w)
B.c.v(v,j.a)
v.push("")
v.push("Perguntas de revis\xe3o")
for(u=j.b,t=u.length,s=0;s<u.length;u.length===t||(0,A.L)(u),++s){r=u[s]
v.push(r.a)
q=r.b
if(q.length!==0)v.push(q)}B.c.v(v,A.a(["","Anota\xe7\xf5es"],w))
for(u=j.c,t=u.length,s=0;s<u.length;u.length===t||(0,A.L)(u),++s){p=u[s]
B.c.v(v,A.a([p.a,p.b,""],w))}j=j.d
if(j!=null)B.c.v(v,A.a(["Resumo-s\xedntese",j],w))
return k+B.c.a5(v,"\n")}if(j===D.tx&&m.as.b!=null){o=m.as.b
j=x.s
w=A.a(["1. Conceito",o.a,"","2. Explica\xe7\xe3o simples",o.b,"","3. Lacunas"],j)
for(v=o.c,u=v.length,s=0;s<v.length;v.length===u||(0,A.L)(v),++s){n=v[s]
w.push(n.a+": "+n.b)}w.push("")
w.push("4. Analogias")
for(v=o.d,u=v.length,s=0;s<v.length;v.length===u||(0,A.L)(v),++s){p=v[s]
w.push(p.a+": "+p.b)}v=o.e
if(v!=null)B.c.v(w,A.a(["","Revis\xe3o final",v],j))
return k+B.c.a5(w,"\n")}j=new A.ef(A.a([l.f,l.r,l.w],x.m),x.y).a5(0,"\n\n")
w=A.V("<!--[\\s\\S]*?-->",!0,!1,!1,!1)
j=A.a4(j,w,"")
w=A.V("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
j=A.a4(j,w,"")
w=A.V(">\\s*\\[!(WARNING|NOTE|TIP|IMPORTANT)\\]",!1,!1,!1,!1)
j=A.a4(j,w,"")
w=A.V("[#*`>]",!0,!1,!1,!1)
return k+A.a4(j,w,"")},
a4W(){var w=0,v=A.m(x.H),u,t=this
var $async$a4W=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.oi(new A.mY(t.aOU())),$async$a4W)
case 3:if(t.c==null){w=1
break}t.l(new C.ctq(t))
A.hh(B.nB,new C.ctr(t),x.H)
case 1:return A.k(u,v)}})
return A.l($async$a4W,v)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.ad(d,B.Y,x.w).w.a,m=n.a,l=m>=1024,k=p.a.c,j=m>=840?800:m,i=n.b
i=l?i:i*0.96
w=l?D.aJ4:o
v=l?o:B6.i6
u=p.bQW(k)
m=m<380
t=m?16:20
m=m?16:20
s=x.p
r=A.a([A.d(k.b.toUpperCase(),o,o,o,o,o,D.e93,o,o,o),B.aa,A.d(k.gaq(),o,o,o,o,o,D.e7l,o,o,o),B.J,D.y7,B.J,p.bTj()],s)
q=k.x
if(q!=null&&B.b.p(q).length!==0)B.c.v(r,A.a([B.a8,p.bjY(k)],s))
r.push(B.J)
r.push(p.bR_(k))
return A.b4(!1,B.H,!0,o,A.w(o,A.x(A.a([u,A.a1(A.by(!0,o,r,o,o,new A.P(t,20,m,96),o,o,B.C,!1),1),p.bjt()],s),B.i,o,B.d,B.e,0,B.j),B.a1,o,o,new A.u(B.x,o,w,v,o,o,B.l),o,i,o,o,o,o,o,j),B.h,B.x,0,o,o,o,o,o,B.T)},
bQW(d){var w,v,u,t,s=null,r=this.a.r
r=A.b4(!1,B.H,!0,s,A.aG(!1,s,!0,D.dWD,B.b8,!0,s,s,s,s,s,s,s,s,s,s,s,r,s,s,s,s,s,s,s),B.h,B.x,0,s,s,B.b8,s,s,B.T)
w=x.p
v=A.a1(A.x(A.a([A.d(d.c,s,1,B.y,s,s,D.e3i,B.I,s,s),B.aP,A.d(d.b,s,1,B.y,s,s,B.dz,B.I,s,s)],w),B.i,s,B.d,B.e,0,B.j),1)
u=this.r
t=u?B.dt:B.ck
return A.w(s,A.G(A.a([r,v,A.b4(!1,B.H,!0,s,A.aG(!1,s,!0,new A.aa(44,44,A.an(t,u?D.Ma:B.f,s,s,s,22),s),B.b8,!0,s,s,s,s,s,s,s,s,s,s,s,this.gbQU(),s,s,s,s,s,s,s),B.h,B.x,0,s,s,B.b8,s,s,B.T)],w),B.i,s,B.d,B.e,0,s),B.h,s,s,L.KV,s,s,s,s,B.fQ,s,s,s)},
bjY(d){var w=$.cH()
return A.cR(w,new C.cti(w,"resumo:"+d.a,d),null,null)},
bTj(){var w,v,u,t,s,r,q,p,o,n=null,m=[D.dFe,D.dFf,D.dFg,D.dFi,D.dFj,D.dFh],l=A.r(999),k=A.ai(B.d1,1),j=A.a([],x.p)
for(w=x.O,v=0;v<6;++v){u={}
t=m[v]
u.a=null
s=u.a=t.a
r=this.d===s
q=r?B.an:B.K
p=new A.ao(999,999)
o=new A.ao(999,999)
r=r?B.f:B.a6
j.push(new A.h0(A.aG(!1,new A.aC(o,o,o,o),!0,new A.B(AM.yj,A.d(t.b,n,1,n,n,n,new A.v(!0,r,n,n,n,n,13,B.q,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),n),n,!0,n,n,n,n,new A.z("resumo-metodo-"+s.b,w),n,n,n,n,n,n,new C.ctz(u,this),n,n,n,n,n,n,n),B.T,!1,0,q,n,n,n,n,!0,B.h,B.H,new A.aC(p,p,p,p),n))}return A.dp(A.w(n,A.G(j,B.i,n,B.d,B.e,0,n),B.h,n,n,new A.u(B.x,n,k,l,n,n,B.l),n,n,n,n,B.f2,n,n,n),n,B.E,n,n,n,n,!1,B.a9)},
bR_(d){var w,v,u=this
switch(u.d.a){case 1:if(u.x&&u.as.a==null)return u.aAw("Cornell")
w=u.as.a
if(w==null)return u.aIw("Cornell")
return u.bZA(w)
case 2:if(u.x&&u.as.b==null)return u.aAw("Feynman")
v=u.as.b
if(v==null)return u.aIw("Feynman")
return u.bZB(v)
case 0:return u.bZz(d)
case 3:return u.bZH(d)
case 4:return u.bZy(d)
case 5:return u.bZC(d)}},
aAw(d){var w=null
return new A.B(Bb.uz,A.x(A.a([D.YU,B.a8,A.d("Carregando o m\xe9todo "+d+"...",w,w,w,w,w,Aw.mY,w,w,w)],x.p),B.i,w,B.d,B.e,0,B.j),w)},
aIw(d){var w,v,u,t=this,s=null,r=A.r(16),q=A.ai(D.aUR,1),p=x.p,o=A.a([A.d(d==="Cornell"?"O M\xe9todo Cornell organiza o conte\xfado em palavras-chave, perguntas de revis\xe3o e anota\xe7\xf5es.":"O M\xe9todo Feynman explica o conte\xfado em 4 passos, com linguagem simples e analogias.",s,s,s,s,s,D.egi,B.I,s,s),B.z],p),n=t.Q
if(n!=null)B.c.v(o,A.a([B.aa,A.d(n,s,s,s,s,s,D.axm,B.I,s,s)],p))
else if(t.y)o.push(A.d("N\xe3o foi poss\xedvel consultar o m\xe9todo "+d+" agora. Confira a conex\xe3o e tente de novo.",s,s,s,s,s,D.axm,B.I,s,s))
o.push(B.a8)
n=t.z!=null?s:new C.ctx(t,d)
w=A.c7(D.Ma,s,s,s,s,s,s,s,BD.jw,s,new A.bk(A.r(999),B.A),s,s,s)
v=t.z!=null
u=v?B.td:Aa.a5a
o.push(K.di(u,new A.z("resumo-gerar-"+d.toLowerCase(),x.O),A.d(v?"Gerando\u2026":"Gerar com IA",s,s,s,s,s,B.c9,s,s,s),n,w))
if(t.y)B.c.v(o,A.a([B.a8,A.f2(B.cL,s,new C.cty(t),s)],p))
return A.w(s,A.x(o,B.i,s,B.d,B.e,0,B.j),B.h,s,s,new A.u(s,s,q,r,s,s,B.l),s,s,s,s,B.c1,s,s,s)},
bZz(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=d.r,k=d.w,j=x.gz,i=A.I(new A.X(A.a([new A.aK("resumo","Resumo",d.f),new A.aK("exemplos","Exemplos",l),new A.aK("termos","Termos",k)],x.gE),new C.ctE(),j),j.i("N.E"))
if(i.length===0)return D.dmL
w=B.c.aO(i,new C.ctF(n))?n.e:B.c.gM(i).a
j=B.c.hP(i,new C.ctG(w)).c
j.toString
v=x.p
u=A.a([],v)
if(l!=null||k!=null){l=A.a([],v)
for(k=i.length,t=0;t<i.length;i.length===k||(0,A.L)(i),++t){s={}
r=i[t]
s.a=null
q=r.a
s.a=q
p=w===q
o=p?B.an:B.K
p=p?B.f:B.a6
l.push(A.aG(!1,m,!0,A.w(m,A.d(r.b,m,m,m,m,m,new A.v(!0,p,m,m,m,m,14,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m),B.h,m,m,new A.u(m,m,new A.bs(B.A,B.A,new A.av(o,2,B.B,-1),B.A),m,m,m,B.l),m,m,m,m,B.lo,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.ctH(s,n),m,m,m,m,m,m,m))}B.c.v(u,A.a([A.G(l,B.i,m,B.d,B.e,0,m),D.y7,B.J],v))}u.push(new C.aKR(j,n.f,m))
return A.x(u,B.n,m,B.d,B.e,0,B.j)},
bZA(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.c
h.toString
h=A.ad(h,B.Y,x.w).w
w=A.d("Palavras-chave".toUpperCase(),i,i,i,i,i,D.B8,i,i,i)
v=x.p
u=A.a([],v)
for(t=d.a,s=t.length,r=0;r<t.length;t.length===s||(0,A.L)(t),++r){q=t[r]
p=B.an.j(0.12)
o=new A.ao(999,999)
n=j.f
u.push(A.w(i,A.d(q,i,i,i,i,i,new A.v(!0,U.fN,i,i,i,i,13*n,B.q,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i),B.h,i,i,new A.u(p,i,i,new A.aC(o,o,o,o),i,i,B.l),i,i,i,i,B.fr,i,i,i))}w=A.a([new A.B(B.ch,w,i),A.cG(B.aG,u,B.aW,i,8,8),B.bo,new A.B(B.ch,A.d("Perguntas de revis\xe3o".toUpperCase(),i,i,i,i,i,D.B8,i,i,i),i)],v)
for(u=d.b,t=u.length,r=0;r<u.length;u.length===t||(0,A.L)(u),++r)B.c.v(w,A.a([new C.amT(u[r],j.f,i),B.M],v))
m=A.x(w,B.n,i,B.d,B.e,0,B.j)
w=A.a([new A.B(B.ch,A.d("Anota\xe7\xf5es".toUpperCase(),i,i,i,i,i,D.B8,i,i,i),i)],v)
for(u=d.c,t=u.length,r=0;r<u.length;u.length===t||(0,A.L)(u),++r){l=u[r]
s=14*j.f
p=A.d(l.a,i,i,i,i,i,new A.v(!0,B.f,i,i,i,i,s,B.q,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i)
B.c.v(w,A.a([p,B.aa,A.d(l.b,i,i,i,i,i,new A.v(!0,B.ng,i,i,i,i,s,i,i,i,i,i,1.6,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i),B.J],v))}k=A.x(w,B.n,i,B.d,B.e,0,B.j)
w=A.r(16)
u=A.ai(B.d1,1)
t=A.a([],v)
if(h.a.a>=768)t.push(new A.qa(A.G(A.a([A.a1(new A.B(B.af,m,i),36),D.fov,A.a1(new A.B(B.af,k,i),64)],v),B.as,i,B.d,B.e,0,i),i))
else B.c.v(t,A.a([new A.B(B.af,m,i),D.y7,new A.B(B.af,k,i)],v))
h=d.d
if(h!=null)B.c.v(t,A.a([D.y7,new A.B(B.af,A.x(A.a([new A.B(B.ch,A.d("Resumo-s\xedntese".toUpperCase(),i,i,i,i,i,D.B8,i,i,i),i),A.d(h,i,i,i,i,i,A.ae(i,i,B.es,i,i,i,i,i,i,i,i,14*j.f,i,i,i,i,1.6,!0,i,i,i,i,i,i,i,i),i,i,i)],v),B.n,i,B.d,B.e,0,B.j),i)],v))
return A.w(i,A.x(t,B.i,i,B.d,B.e,0,B.j),B.a1,i,i,new A.u(i,i,u,w,i,i,B.l),i,i,i,i,i,i,i,i)},
bZB(d){var w,v,u=null,t=new C.ctI(),s=new C.ctK(this),r=new C.ctJ(this),q=x.p
r=A.a([t.$3(1,"Conceito",s.$1(d.a)),t.$3(2,"Explica\xe7\xe3o simples",s.$1(d.b)),t.$3(3,"Lacunas",r.$1(d.c)),t.$3(4,"Analogias",r.$1(d.d))],q)
t=d.e
if(t!=null){w=A.r(16)
v=A.ai(B.d1,1)
r.push(A.w(u,A.x(A.a([new A.B(B.ch,A.d("Revis\xe3o final".toUpperCase(),u,u,u,u,u,D.B8,u,u,u),u),s.$1(t)],q),B.n,u,B.d,B.e,0,B.j),B.h,u,u,new A.u(u,u,v,w,u,u,B.l),u,u,u,u,B.af,u,u,1/0))}return A.x(r,B.i,u,B.d,B.e,0,B.j)},
afK(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new C.ctf(),j=A.a([],x.gd),i=new C.ctg(j),h=new A.ef(A.a([d.f,d.r,d.w],x.m),x.y).a5(0,"\n\n"),g=A.V("<!--[\\s\\S]*?-->",!0,!1,!1,!1)
for(h=A.a4(h,g,"").split("\n"),g=h.length,w=d.d,v=w!=null,u=d.c,t=0;t<g;++t){s=B.b.p(h[t])
if(s.length===0||B.b.R(s,"|"))continue
r=A.V("^#{1,6}\\s+(.*)$",!0,!1,!1,!1).bq(s)
if(r!=null){q=r.b[1]
q.toString
i.$1(k.$1(q))
continue}p=A.V("^([-*+]|\\d+[.)])\\s+(.*)$",!0,!1,!1,!1).bq(s)
q=p==null
o=q?null:p.b[2]
n=k.$1(o==null?s:o)
if(n.length===0)continue
if(j.length===0)i.$1(!v||w.length===0?u:w)
m=B.c.gam(j).b
o=m.a
if(o.length!==0){o+=!q?"\n\u2022 ":" "
m.a=o}m.a=(!q&&o.length===0?m.a=o+"\u2022 ":o)+n}h=x.L
g=A.a([],h)
for(q=j.length,t=0;t<j.length;j.length===q||(0,A.L)(j),++t){o=j[t]
r=o.a
o=o.b.a
o=B.b.p(o.charCodeAt(0)==0?o:o)
if(o.length!==0){if(r.length===0)l=!v||w.length===0?u:w
else l=r
g.push(new A.W(l,o))}}if(g.length!==0)return A.bQ(g,0,A.cu(14,"count",x.S),x.fz).by(0)
return A.a([new A.W(d.gaq(),"Sem conte\xfado neste t\xf3pico.")],h)},
P8(d,e){var w=null,v=A.r(16),u=A.ai(B.d1,1),t=this.f
return A.w(w,A.x(A.a([A.d(d,w,w,w,w,w,A.ae(w,w,A_.qy,w,w,w,w,w,w,w,w,15*t,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.M,e],x.p),B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.u(B.x,w,u,v,w,w,B.l),w,w,w,B.ch,B.af,w,w,1/0)},
an4(d){var w=null
return A.d(d,w,w,w,w,w,A.ae(w,w,B.es,w,w,w,w,w,w,w,w,14*this.f,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w)},
bZH(d){var w,v,u,t,s,r,q=this,p=null,o=q.afK(d),n=q.P8("1 \xb7 Explore",q.an4("Passe os olhos pelos pontos do tema: "+new A.ab(o,new C.ctL(),A.a5(o).i("ab<1,c>")).a5(0," \xb7 ")+".")),m=x.p,l=A.a([],m)
for(w=o.length,v=0;v<o.length;o.length===w||(0,A.L)(o),++v){u=o[v]
t=q.f
l.push(new A.B(B5.kF,A.d("\u2022 O que \xe9 "+u.a+" e quando se aplica?",p,p,p,p,p,new A.v(!0,B.es,p,p,p,p,14*t,p,p,p,p,p,1.6,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),p))}l=q.P8("2 \xb7 Pergunte",A.x(l,B.n,p,B.d,B.e,0,B.j))
w=A.a([],m)
for(t=o.length,v=0;v<o.length;o.length===t||(0,A.L)(o),++v){u=o[v]
s=14*q.f
r=A.d(u.a,p,p,p,p,p,new A.v(!0,B.f,p,p,p,p,s,B.q,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p)
B.c.v(w,A.a([r,B.aa,A.d(u.b,p,p,p,p,p,new A.v(!0,B.es,p,p,p,p,s,p,p,p,p,p,1.6,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.a8],m))}return A.x(A.a([n,l,q.P8("3 \xb7 Leia",A.x(w,B.n,p,B.d,B.e,0,B.j)),q.P8("4 \xb7 Recite",q.an4("Feche o texto e explique "+d.gaq()+" em voz alta, com as suas palavras, sem olhar. Travou num ponto? \xc9 esse ponto que volta para a leitura.")),q.P8("5 \xb7 Revise",q.an4("Volte \xe0s perguntas do passo 2 e responda cada uma de cabe\xe7a. O que sair f\xe1cil est\xe1 fixado, o que travar entra na pr\xf3xima revis\xe3o."))],m),B.i,p,B.d,B.e,0,B.j)},
bZy(d){var w,v,u,t=null,s=this.afK(d),r=new C.ctC(this),q=A.r(16),p=A.ai(B.d1,1),o=x.p,n=A.a([new P.kt(t,A.a([r.$2$cabecalho("CONCEITO",!0),r.$2$cabecalho("O ESSENCIAL",!0)],o))],x.V)
for(w=s.length,v=0;v<s.length;s.length===w||(0,A.L)(s),++v){u=s[v]
n.push(new P.kt(t,A.a([r.$1(u.a),r.$1(u.b)],o)))}return A.w(t,P.a0u(D.dZX,n,D.d6F,A4.uR,A4.th),B.a1,t,t,new A.u(B.x,t,p,q,t,t,B.l),t,t,t,t,t,t,t,t)},
bZC(d){var w,v,u,t,s,r,q=null,p=this.afK(d),o=x.p,n=A.a([],o)
for(w=0;w<p.length;++w){v=new A.ao(16,16)
u=new A.av(B.an,1.4,B.B,-1)
t=p[w]
s=this.f
r=A.d(t.a,q,q,q,q,q,new A.v(!0,A_.qy,q,q,q,q,15*s,B.q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q)
v=A.a([A.w(q,A.x(A.a([r,B.M,A.d(t.b,q,q,q,q,q,new A.v(!0,B.es,q,q,q,q,14*s,q,q,q,q,q,1.6,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q)],o),B.n,q,B.d,B.e,0,B.j),B.h,q,q,new A.u(B.x,q,new A.bs(u,u,u,u),new A.aC(v,v,v,v),q,q,B.l),q,q,q,q,B.af,q,q,1/0)],o)
if(w<p.length-1)v.push(D.do4)
B.c.v(n,v)}return A.x(n,B.i,q,B.d,B.e,0,B.j)},
bjt(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c
i.toString
w=A.ad(i,B.Y,x.w).w.a.a<430
v=w?40:48
i=w?12:16
u=w?12:16
t=k.azz("A",13,new C.ctc(k),v)
s=w?40:52
r=A.d(""+B.k.a6(k.f*100)+"%",j,j,j,j,j,B9.mW,B.I,j,j)
q=k.azz("A",18,new C.ctd(k),v)
p=k.ga4V()?B.an:B.x
o=w?10:12
o=A.c7(p,j,j,j,j,B.f,j,AJ.t9,new A.P(o,0,o,0),j,new A.bk(A.r(999),B.A),j,j,B.Uz)
p=A.an(k.ga4V()?B.dU:B.d5,j,j,j,j,17)
p=K.di(p,D.fl0,A.d(k.ga4V()?"Conclu\xeddo":"Concluir",j,j,j,j,j,j,j,j,j),k.gbgy(),o)
o=A.jP(v,v)
n=k.w
m=n?B.dL:Bu.mq
l=x.p
return A.w(j,A.G(A.a([t,new A.aa(s,j,r,j),q,B.N,new A.bU(1,B.ar,new A.bM(B.aE,j,j,new A.cT(B.b1,B.aE,B.h,A.G(A.a([p,A.bd(j,o,j,j,A.an(m,n?Bm.ky:B.f,j,j,j,20),j,j,k.gbQZ(),B.W,j,j,"Copiar",j),A.bd(j,A.jP(v,v),j,j,D.bwL,j,j,new C.cte(k),B.W,j,j,"Enviar",j)],l),B.i,j,B.d,B.F,0,j),j),j),j)],l),B.i,j,B.d,B.e,0,j),B.h,j,j,D.aLZ,j,j,j,j,new A.P(i,10,u,14),j,j,j)},
azz(d,e,f,g){var w=null
return A.b4(!1,B.H,!0,A.r(8),A.aG(!1,A.r(8),!0,new A.aa(g,40,A.aO(A.d(d,w,w,w,w,w,A.ae(w,w,B.f,w,w,w,w,w,w,w,w,e,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,B.x,0,w,w,w,w,w,B.T)}}
C.amT.prototype={
J(){return new C.aW0()}}
C.aW0.prototype={
A(d){var w=this,v=null,u=w.a.c,t=B.x.j(0.5),s=A.r(12),r=A.ai(B.d1,1),q=A.r(12),p=A.a1(A.d(u.a,v,v,v,v,v,A.ae(v,v,B.f,v,v,v,v,v,v,v,v,14*w.a.d,v,v,B.q,v,1.4,!0,v,v,v,v,v,v,v,v),v,v,v),1),o=x.p
o=A.a([A.aG(!1,q,!0,new A.B(B.bf,A.G(A.a([p,B.N,A.an(w.d?Bq.ra:Bz.lr,B.a6,v,v,v,16)],o),B.n,v,B.d,B.e,0,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.cFO(w),v,v,v,v,v,v,v)],o)
if(w.d&&u.b.length!==0)o.push(new A.B(AU.a14,new A.bM(B.a2,v,v,A.d(u.b,v,v,v,v,v,A.ae(v,v,B.a6,v,v,v,v,v,v,v,v,14*w.a.d,v,v,v,v,1.6,!0,v,v,v,v,v,v,v,v),v,v,v),v),v))
return A.w(v,A.AA(B.aR,A.x(o,B.i,v,B.d,B.e,0,B.j),B.u,B.aw,A9.dR,v),B.h,v,v,new A.u(t,v,r,s,v,v,B.l),v,v,v,v,v,v,v,v)}}
C.aKR.prototype={
Dm(d,e){var w,v,u,t,s,r,q,p=A.a([],x.ce),o=new C.c02(p)
for(w=A.V("(\\*\\*[^*]+\\*\\*|__[^_]+__|\\*[^*\\n]+\\*|_[^_\\n]+_|`[^`]+`|\\[[^\\]]+\\]\\([^)]*\\))",!0,!1,!1,!1).hg(0,d),w=new A.o0(w.a,w.b,w.c),v=x.cz,u=0;w.t();){t=w.d
s=(t==null?v.a(t):t).b
r=s.index
o.$2(B.b.Z(d,u,r),e)
q=s[0]
q.toString
if(B.b.R(q,"**")||B.b.R(q,"__"))o.$2(B.b.Z(q,2,q.length-2),e.pM(B.f,B.q))
else if(B.b.R(q,"`"))o.$2(B.b.Z(q,1,q.length-1),e.c4u(Ah.fL,"monospace"))
else if(B.b.R(q,"["))o.$2(B.b.Z(q,1,B.b.cc(q,"]")),e.UO(Ah.fL,B.l2))
else o.$2(B.b.Z(q,1,q.length-1),e.c4w(B.bb,B.bF))
u=r+s[0].length}o.$2(B.b.az(d,u),e)
return p},
A(c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7="resumos-heading-",b8="^[-*+]\\s+",b9=b5.d,c0=A.ae(b6,b6,B.es,b6,b6,b6,b6,b6,b6,b6,b6,15*b9,b6,b6,b6,b6,1.8,!0,b6,b6,b6,b6,b6,b6,b6,b6),c1=x.p,c2=A.a([],c1),c3=A.V("<!--[\\s\\S]*?-->",!0,!1,!1,!1),c4=A.a4(b5.c,c3,"").split("\n")
for(c3=x.O,w=x.s,v=x.e,u=v.i("at.E"),t=x.v,s=x.V,r=0;q=c4.length,r<q;++r){p=c4[r]
o=B.b.p(p)
if(o.length===0){c2.push(B.M)
continue}n=A.V("^!\\[([^\\]]*)\\]\\(([^)]+)\\)$",!0,!1,!1,!1).bq(o)
if(n!=null){c2.push(new A.B(B.pa,new A.qc(new C.c04(A.ll(n.b[2]),n),b6),b6))
continue}if(B.b.R(o,"|")&&B.b.cU(o,"|")){m=A.a([],t)
while(r<q){l=B.b.p(c4[r])
if(!B.b.R(l,"|")||!B.b.cU(l,"|"))break
k=A.I(new A.ab(A.a(B.b.Z(l,1,l.length-1).split("|"),w),new C.c05(),v),u)
if(!B.c.cH(k,new C.c06()))m.push(k);++r}--r
if(m.length!==0){j=B.c.c4(m,0,new C.c07())
q=BA.bUu(B.d1)
i=A.a([],s)
for(h=0;h<m.length;++h){g=h===0
f=g?B.an.j(0.16):B.K
e=A.a([],c1)
for(d=0;d<j;++d){a0=m[h]
a0=d<a0.length?a0[d]:""
a0=b5.Dm(a0,g?c0.pM(B.f,B.q):c0)
e.push(new A.b7(D.aJW,new A.B(B.hc,A.eP(new A.bq(b6,a0,b6,B.a4,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6),b6))}i.push(new P.kt(new A.u(f,b6,b6,b6,b6,b6,B.l),e))}c2.push(new A.B(B.mh,new A.KO(B.a9,!1,b6,b6,b6,P.a0u(q,i,b6,AL.Y8,A4.th),B.E,b6,b6),b6))}continue}i=A.V("^(---+|\\*\\*\\*+|___+)$",!0,!1,!1,!1)
if(i.b.test(o)){c2.push(D.dml)
continue}if(B.b.R(o,"#")){a1=A.V("^#{1,6}",!0,!1,!1,!1).bq(o).b[0].length
q=A.V("^#{1,6}\\s*",!0,!1,!1,!1)
a2=B.b.p(A.a4(o,q,""))
if(c2.length!==0)if(J.E(B.c.gam(c2).a,new A.z(b7+a2,c3)))continue
switch(a1){case 1:q=21
break
case 2:q=19
break
case 3:q=17
break
default:q=15.5
break}i=a1===1?22:18
q=b5.Dm(a2,new A.v(!0,B.f,b6,b6,b6,b6,q*b9,B.q,b6,b6,b6,b6,1.3,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6))
c2.push(new A.B(new A.P(0,i,0,7),A.eP(new A.bq(b6,q,b6,B.a4,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),new A.z(b7+a2,c3)))}else{i=A.V(b8,!0,!1,!1,!1)
if(!i.b.test(o)){i=A.V("^\\d+[.)]\\s+",!0,!1,!1,!1)
i=i.b.test(o)}else i=!0
if(i){a3=A.V("^(\\d+[.)])\\s+(.*)$",!0,!1,!1,!1).bq(o)
a4=B.m.K(p.length-B.b.b_1(p).length,0,8)
q=a3==null
i=q?18:30
if(q)g=new A.B(B7.uy,A.w(b6,b6,B.h,b6,b6,D.aKb,b6,5,b6,b6,b6,b6,b6,5),b6)
else{g=a3.b[1]
g.toString
g=A.d(g,b6,b6,b6,b6,b6,c0.pM(B.an,B.q),b6,b6,b6)}q=q?b6:a3.b[2]
if(q==null){q=A.V(b8,!0,!1,!1,!1)
q=A.h2(o,q,"",0)}q=b5.Dm(q,c0)
c2.push(new A.B(new A.P(8+a4*2,0,0,5),A.G(A.a([new A.aa(i,b6,g,b6),new A.aR(1,B.O,A.eP(new A.bq(b6,q,b6,B.a4,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6)],c1),B.n,b6,B.d,B.e,0,b6),b6))}else if(B.b.R(o,">")){i=A.V("^>\\s?",!0,!1,!1,!1)
a5=B.b.p(A.h2(o,i,"",0))
for(;;){a6=r+1
if(!(a6<q&&B.b.R(B.b.p(c4[a6]),">")))break
i=B.b.p(c4[a6])
g=A.V("^>\\s?",!0,!1,!1,!1)
a7=B.b.p(A.h2(i,g,"",0))
if(a7.length!==0)a5=a5.length===0?a7:a5+"\n"+a7
r=a6}a8=A.V("^\\[!(WARNING|NOTE|TIP|IMPORTANT)\\]\\s*",!1,!1,!1,!1).bq(a5)
a9=a8!=null
if(a9){q=a8.b
a5=B.b.p(B.b.az(a5,q.index+q[0].length))}if(a5.length===0)continue
b0=a9?B.aq:B.an
b1=B.c.aO(c2,new C.c08())
if(a9)q=b1?new A.z("resumos-alerta-prova-"+c2.length,c3):D.aAo
else q=b6
i=b0.j(a9?0.13:0.08)
g=new A.ao(10,10)
f=A.a([],c1)
if(a9)B.c.v(f,A.a([A.an(R.a4j,b0,b6,b6,b6,20),Ak.j2],c1))
e=b5.Dm(a5,c0)
f.push(new A.aR(1,B.O,A.eP(new A.bq(b6,e,b6,B.a4,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6))
c2.push(A.w(b6,A.G(f,B.n,b6,B.d,B.e,0,b6),B.h,b6,b6,new A.u(i,b6,new A.bs(B.A,B.A,B.A,new A.av(b0,4,B.B,-1)),new A.aC(g,g,g,g),b6,b6,B.l),b6,b6,q,AC.kH,B.hv,b6,b6,1/0))}else{b2=A.V("^([^:]{2,36}):\\s+(.+)$",!0,!1,!1,!1).bq(o)
if(b2!=null&&!B.b.R(o,"http")){q=b2.b
i=q[1]
i.toString
b3=B.b.p(i)
q=q[2]
q.toString
i=new A.ao(10,10)
b4=new A.av(B.d1,1,B.B,-1)
c2.push(A.w(b6,new A.qc(new C.c09(b5,b3,c0,B.b.p(q)),b6),B.h,b6,b6,new A.u(B.f.j(0.035),b6,new A.bs(b4,b4,b4,b4),new A.aC(i,i,i,i),b6,b6,B.l),b6,b6,b6,B.bN,BK.yh,b6,b6,1/0))}else{q=b5.Dm(o,c0)
c2.push(new A.B(B.bN,A.eP(new A.bq(b6,q,b6,B.a4,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6))}}}}return new A.b7(Bd.qk,Bo.eaa(A.x(c2,B.n,b6,B.d,B.e,0,B.j)),b6)}}
C.CI.prototype={
J(){return new C.aqI(D.cAQ,D.adm,AB.G_,S.bd,S.bd,D.G3,B.r,new A.cq(B.aZ,$.az()))}}
C.aqI.prototype={
galW(){var w=this.dx
return w==null?this.dx=A.iD(0,!0,null,null):w},
gaEq(){var w=this.dy
return w==null?this.dy=A.jF(!0,null,!0,!0,null,null,!1):w},
ga0k(){var w=this.fx
return w==null?this.fx="materias":w},
ga1L(){var w=this.fy
return w==null?this.fy="todos":w},
gz9(){var w=this.go
return w==null?this.go=AQ.Rz:w},
gaKM(){var w,v,u,t,s=A.a([],x.t)
for(w=J.af(this.w);w.t();){v=w.gC(w)
u=J.Q(v)
t=u.h(v,"metodo")
t=t==null?null:B.b.p(J.a0(t))
if((t==null?"":t).length===0)u=C.kj(this.a.d)==="conceituais"
else{u=u.h(v,"metodo")
u=u==null?null:B.b.p(J.a0(u))
u=C.kj(u==null?"":u)===C.kj(this.a.d)}if(u)s.push(v)}return s},
gaPi(){return J.jN(this.d,0,new C.dGy())},
gbX8(){return J.jN(this.f,0,new C.dGz())},
a2(){var w,v=this
v.a7()
if(v.a.at!=null){w=v.gaA6()
v.cx=w
v.cy.sd9(0,w)}v.Dk()
v.vw()},
m(){var w=this,v=w.db
if(v!=null)v.V(0)
v=w.cy
v.a4$=$.az()
v.X$=0
v=w.dx
if(v!=null)v.m()
v=w.dy
if(v!=null)v.m()
v=w.fr
if(v!=null)v.m()
w.a_()},
CL(d){return this.bFN(d)},
bFN(d){var w=0,v=A.m(x.D),u,t=2,s=[],r,q,p,o,n
var $async$CL=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bi(),$async$CL)
case 7:r=f
q=A.bh(J.t(r.a,d))
if(q==null||q.length===0){u=S.bd
w=1
break}p=J.fs(x.j.a(B.R.bx(0,q,null)),x.f)
p=A.eN(p,new C.dG5(),p.$ti.i("N.E"),x.P)
p=A.I(p,A.M(p).i("N.E"))
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=S.bd
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$CL,v)},
vw(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$vw=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:n=AA.dYq().bQ(new C.dFL())
m=t.CL("resumos:favoritos")
l=t.CL("resumos:recentes")
k=A6.HF("resumos").bQ(new C.dFM())
w=3
return A.b(n,$async$vw)
case 3:j=e
if(t.c==null){w=1
break}t.l(new C.dFN(t,j))
w=4
return A.b(m,$async$vw)
case 4:s=e
w=5
return A.b(l,$async$vw)
case 5:r=e
w=6
return A.b(k,$async$vw)
case 6:q=e
w=7
return A.b(N.rD("resumo_"+C.kj(t.a.d)),$async$vw)
case 7:p=e
if(t.c==null){w=1
break}t.l(new C.dFO(t,s,r,q,p))
w=t.a.at!=null?8:10
break
case 8:w=11
return A.b(t.Tv(),$async$vw)
case 11:w=9
break
case 10:o=t.cx
if(B.b.p(o).length!==0)t.I6(o)
case 9:case 1:return A.k(u,v)}})
return A.l($async$vw,v)},
Dc(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$Dc=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.CL("resumos:favoritos"),$async$Dc)
case 3:s=e
w=4
return A.b(t.CL("resumos:recentes"),$async$Dc)
case 4:r=e
w=5
return A.b(A6.HF("resumos"),$async$Dc)
case 5:q=e
w=6
return A.b(N.rD("resumo_"+C.kj(t.a.d)),$async$Dc)
case 6:p=e
if(t.c==null){w=1
break}t.l(new C.dGh(t,s,r,q,p))
case 1:return A.k(u,v)}})
return A.l($async$Dc,v)},
aBY(d){var w=J.dr(this.gz9()),v=x.c,u=v.i("eU<N.E,c>")
return A.cs(new A.eU(new A.X(new A.ef(w.ep(w,new C.dFT()).e3(0,new C.dFU(),x.d),v),d,v.i("X<N.E>")),new C.dFV(),u),u.i("N.E")).a},
buD(d){var w=J.dr(this.gz9()),v=x.c,u=v.i("eU<N.E,c>")
return A.cs(new A.eU(new A.X(new A.ef(w.ep(w,new C.dG0()).e3(0,new C.dG1(),x.d),v),d,v.i("X<N.E>")),new C.dG2(),u),u.i("N.E")).a},
aDU(d,e){return this.buD(new C.dG_(E.dD(d),E.dD(e)))},
aBW(d){return this.aBY(new C.dFR(E.dD(d)))},
aBX(d,e){return this.aBY(new C.dFS(E.dD(d),E.dD(e)))},
IO(d,e,f){return this.bFE(d,e,f,f.i("K<0>?"))},
bFE(d,e,f,g){var w=0,v=A.m(g),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$IO=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bi(),$async$IO)
case 7:r=i
q=A.bh(J.t(r.a,d))
if(q==null||q.length===0){u=null
w=1
break}o=J.du(x.j.a(B.R.bx(0,q,null)),x.P)
n=A.M(o).i("@<b6.E>").cA(f).i("ab<1,2>")
m=A.I(new A.ab(o,e,n),n.i("at.E"))
p=m
o=J.al(p)===0?null:p
u=o
w=1
break
t=2
w=6
break
case 4:t=3
k=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$IO,v)},
Dl(d,e){return this.bxN(d,e)},
bxN(d,e){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o
var $async$Dl=A.i(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bi(),$async$Dl)
case 6:s=g
w=7
return A.b(s.aN("String",d,B.R.bn(e,null)),$async$Dl)
case 7:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a2(o)
q=A.ak(o)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$Dl,v)},
gaA6(){var w=this,v=A.a([w.a.ax],x.m),u=w.a.at
if(u!=null)v.push("artigo "+A.n(u))
v.push(w.a.ay)
v.push(w.a.ch)
return new A.X(v,new C.dFF(),x.an).a5(0," ")},
bQK(d){var w,v,u,t,s,r=this,q=r.a.at
if(q==null)return!1
w=d.b
if(w==null)w=""
v=d.c
if(v==null)v=""
u=E.dD(d.a+" "+w+" "+v+" "+d.gaq())
v=A.V("(?:art\\.?|artigo)\\s*"+A.n(q)+"(?![0-9])",!0,!1,!1,!1)
if(!v.b.test(u))return!1
w=r.a.ax
t=E.dD(w==null?"":w)
w=r.a.ay
s=E.dD(w==null?"":w)
w=!0
if(!(t.length!==0&&B.b.k(u,t)))if(!(s.length!==0&&B.b.k(u,s))){w=r.a.as
w=B.b.k(u,E.dD(w==null?"":w))}return w},
Tv(){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$Tv=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(t.ax||t.a.at==null){w=1
break}t.ax=!0
w=3
return A.b(t.I6(t.gaA6()),$async$Tv)
case 3:if(t.c==null){w=1
break}s=t.x
r=A.a5(s).i("X<1>")
q=A.I(new A.X(s,t.gbQJ(),r),r.i("N.E"))
w=q.length!==0?4:5
break
case 4:w=6
return A.b(t.BL(B.c.gM(q)),$async$Tv)
case 6:w=1
break
case 5:t.l(new C.dGx(t))
case 1:return A.k(u,v)}})
return A.l($async$Tv,v)},
Dk(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Dk=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.IO("resumos_areas_cache_v1",C.eyI(),x.U),$async$Dk)
case 3:n=e
if(r.c==null){w=1
break}if(n!=null)r.l(new C.dFH(r,n))
t=5
r.a.toString
w=8
return A.b(C.b6X(),$async$Dk)
case 8:q=e
if(r.c==null){w=1
break}if(J.bA(q)){p=A.aW("Base de resumos vazia.")
throw A.y(p)}r.l(new C.dFI(r,q))
p=J.bI(q,new C.dFJ(),x.P)
p=A.I(p,p.$ti.i("at.E"))
w=9
return A.b(r.Dl("resumos_areas_cache_v1",p),$async$Dk)
case 9:t=2
w=7
break
case 5:t=4
m=s.pop()
if(r.c==null){w=1
break}r.l(new C.dFK(r))
w=7
break
case 4:w=2
break
case 7:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Dk,v)},
pr(d){return this.bdr(d)},
bdr(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$pr=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:r.a.toString
C.ewa(d,null)
r.cy.cn(0,B.bO)
p=r.dy
if(p!=null)p.hc()
r.l(new C.dF9(r,d))
p="resumos_temas_cache_v1:"+d
w=3
return A.b(r.IO(p,E.eyJ(),x.cm),$async$pr)
case 3:o=f
if(r.c==null||r.z!==d){w=1
break}r.a.toString
n=E.b6C(r.f,d)
if(o!=null||n!=null)r.l(new C.dFa(r,o,n))
t=5
r.a.toString
w=8
return A.b(E.avf(d),$async$pr)
case 8:q=f
if(r.c==null||r.z!==d){w=1
break}if(J.bA(q)){p=A.aW("Temas vazios.")
throw A.y(p)}r.l(new C.dFb(r,q))
m=J.bI(q,new C.dFc(),x.P)
m=A.I(m,m.$ti.i("at.E"))
w=9
return A.b(r.Dl(p,m),$async$pr)
case 9:t=2
w=7
break
case 5:t=4
k=s.pop()
if(r.c==null||r.z!==d){w=1
break}r.l(new C.dFd(r))
w=7
break
case 4:w=2
break
case 7:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$pr,v)},
buJ(){var w,v=this
v.cy.cn(0,B.bO)
w=v.fr
if(w!=null)w.hc()
v.l(new C.dG3(v))},
bQV(d){var w,v=this
v.l(new C.dFB(v,d))
w=v.db
if(w!=null)w.V(0)
if(v.z!=null)return
if(B.b.p(d).length===0){v.l(new C.dFC(v))
return}v.l(new C.dFD(v))
v.db=A.cx(B.js,new C.dFE(v,d))},
I6(d){return this.bua(d)},
bua(a5){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$I6=A.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a0=C.f4C(r.f,a5)
a1=E.dD(a5)
a2=x.a
a3=A.a([],a2)
for(i=J.af(r.d);i.t();){h=i.gC(i)
g=h.a
f=E.dD(g)
if(A.df(f,a1,0)&&!B.c.aO(a0,new C.dFX(h)))a3.push(new C.z8(g,null,null,""))}a3=A.I(a3,x.g)
B.c.v(a3,a0)
q=a3
if(r.c!=null&&r.cx===a5)r.l(new C.dFY(r,q))
t=4
w=7
return A.b(C.dXP(a5),$async$I6)
case 7:p=a7
if(r.c==null||r.cx!==a5||J.bA(p)){w=1
break}o=A.ar(x.N)
for(a3=q,i=a3.length,e=0;e<a3.length;a3.length===i||(0,A.L)(a3),++e){n=a3[e]
h=E.dD(n.a)
g=n.b
g=E.dD(g==null?"":g)
f=n.c
J.b9(o,h+"|"+g+"|"+E.dD(f==null?"":f))}m=o
l=A.a([],a2)
for(o=J.af(p);o.t();){k=o.gC(o)
a2=E.dD(k.b)
a3=E.dD(k.c)
i=k.d
j=a2+"|"+a3+"|"+E.dD(i==null?"":i)
if(J.b9(m,j))J.b9(l,new C.z8(k.b,k.c,k.d,k.a))}r.l(new C.dFZ(r,q,l))
t=2
w=6
break
case 4:t=3
a4=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$I6,v)},
JC(d,e){return this.bfd(d,e)},
bfd(d,e){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$JC=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.dL(B.K,null,new C.dFy(t,e,d),null,r,!0,!0,!0,null,null,null,!1,!1,x.A),$async$JC)
case 3:s=g
if(s==null||t.c==null){w=1
break}w=4
return A.b(t.t3(s,!1),$async$JC)
case 4:case 1:return A.k(u,v)}})
return A.l($async$JC,v)},
HF(d){return this.bp3(d)},
bp3(a7){var w=0,v=A.m(x.A),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$HF=A.i(function(a8,a9){if(a8===1){s.push(a9)
w=t}for(;;)switch(w){case 0:a4=a7.f
if(a4!=null&&B.b.p(a4).length!==0){u=a7
w=1
break}t=4
r.a.toString
q=null
w=q!=null?7:9
break
case 7:a4=a7.b
j=a7.c
i=a7.a
h=a7.d
w=10
return A.b(q.$4$area$id$subtema$tema(a4,i,h,j),$async$HF)
case 10:g=a9
w=8
break
case 9:a4=a7.b
j=a7.c
i=a7.a
h=a7.d
w=11
return A.b(C.dYt(a4,i,h,j),$async$HF)
case 11:g=a9
case 8:p=g
if(p!=null&&p.gaZJ()){if(i.length===0)i=p.a
if(h==null)h=p.b
f=a7.e
if(f==null)f=A.be(p.c,null)
e=p.d
d=p.e
if(d==null)d=a7.r
a0=p.f
if(a0==null)a0=a7.w
a1=p.r
if(a1==null)a1=a7.x
a2=p.w
if(a2==null)a2=a7.y
u=new E.hT(i,a4,j,h,f,e,d,a0,a1,a2)
w=1
break}t=2
w=6
break
case 4:t=3
a5=s.pop()
o=A.a2(a5)
n=A.ak(a5)
w=6
break
case 3:w=2
break
case 6:r.a.toString
t=13
a4=a7.d
if(a4==null)a4=""
w=16
return A.b(C.dZ2(a7.b,a7.a,a4,a7.c),$async$HF)
case 16:m=a9
a4=!1
if(m!=null)if(m.f!=null){a4=m.f
a4.toString
a4=B.b.p(a4).length!==0}if(a4){u=m
w=1
break}t=2
w=15
break
case 13:t=12
a6=s.pop()
l=A.a2(a6)
k=A.ak(a6)
w=15
break
case 12:w=2
break
case 15:u=a7
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$HF,v)},
t3(d,e){return this.bf1(d,e)},
ZM(d){return this.t3(d,!0)},
bf1(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$t3=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:if(q.at){w=1
break}q.at=!0
p=!1
t=3
o=d
m=d.f
w=m==null||B.b.p(m).length===0?6:7
break
case 6:p=!0
m=q.c
m.toString
A.md(null,null,!1,null,new C.dFu(d),m,null,!0,x.H)
w=8
return A.b(q.HF(d),$async$t3)
case 8:o=g
m=q.c
if(m!=null&&p){A.ag(m,!0).cj()
p=!1}case 7:m=q.c
if(m==null){r=[1]
w=4
break}if(o.f!=null){l=o.f
l.toString
l=B.b.p(l).length===0}else l=!0
w=l?9:10
break
case 9:w=11
return A.b(A.md(null,null,!0,null,new C.dFv(d),m,null,!0,x.cJ),$async$t3)
case 11:n=g
w=J.E(n,!0)&&q.c!=null?12:13
break
case 12:q.at=!1
w=14
return A.b(q.t3(d,e),$async$t3)
case 14:case 13:r=[1]
w=4
break
case 10:w=15
return A.b(q.ZG(o,e),$async$t3)
case 15:w=16
return A.b(q.Dc(),$async$t3)
case 16:r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(p&&q.c!=null){m=q.c
m.toString
A.ag(m,!0).cj()}q.at=!1
w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$t3,v)},
BK(d){return this.bf_(d)},
bf_(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$BK=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=J.Q(d)
r=E.iQ(s.h(d,"id"))
q=E.iQ(s.h(d,"area"))
p=E.iQ(s.h(d,"tema"))
s=E.iQ(s.h(d,"subtema")).length===0?null:E.iQ(s.h(d,"subtema"))
if(q.length===0){w=1
break}w=p.length===0?3:4
break
case 3:w=5
return A.b(t.pr(q),$async$BK)
case 5:w=1
break
case 4:w=6
return A.b(t.ZM(new E.hT(r,q,p,s,null,null,null,null,null,null)),$async$BK)
case 6:case 1:return A.k(u,v)}})
return A.l($async$BK,v)},
BL(d){return this.bf0(d)},
bf0(d){var w=0,v=A.m(x.H),u=this,t,s
var $async$BL=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=d.c
w=s!=null&&d.b!=null?2:4
break
case 2:t=d.b
t.toString
w=5
return A.b(u.ZM(new E.hT(d.d,d.a,t,s,null,null,null,null,null,null)),$async$BL)
case 5:w=3
break
case 4:s=d.b
t=d.a
w=s!=null?6:8
break
case 6:w=9
return A.b(u.JC(s,t),$async$BL)
case 9:w=7
break
case 8:w=10
return A.b(u.pr(t),$async$BL)
case 10:case 7:case 3:return A.k(null,v)}})
return A.l($async$BL,v)},
ZG(d,e){return this.bex(d,e)},
bex(d,e){var w=0,v=A.m(x.H),u=this,t,s
var $async$ZG=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:s=u.c
s.toString
s=A.ad(s,B.Y,x.w).w
t=u.c
t.toString
w=2
return A.b(BH.HK(B.D.j(0.8),!0,"Fechar resumo",t,new C.dFs(u,s.a.a>=1024,d,e),new C.dFt(),B.js,x.H),$async$ZG)
case 2:return A.k(null,v)}})
return A.l($async$ZG,v)},
A(d){var w=null,v=this.z
return A.w(w,v==null?this.bVH(d):this.bVR(d,v),B.h,B.L,w,w,w,w,w,w,w,w,w,w)},
bWt(){switch(this.a.d){case"cornell":var w=D.dKN
break
case"feynman":w=D.dLd
break
case"sq3r":w=D.dLG
break
case"comparativas":w=D.dJX
break
case"fluxograma":w=D.dLm
break
case"mapas":w=D.dKF
break
case"palacio":w=D.dIR
break
default:w=D.dIZ
break}return w},
bLB(d){var w=this,v=C.kk(w.a.d),u=w.bWt(),t=w.gaEq(),s=AW.a5c(null,w.gbe6(),new C.dGd(w),new C.dGe(w))
s=A.I(A.bQ(s,0,A.cu(3,"count",x.S),A.a5(s).c),x.bJ)
s.push(new A.d6([B.d5,"Conclu\xeddos",new C.dGf(w),!1]))
s.push(new A.d6([B.f3,"Estat\xedsticas",w.gbe8(),!1]))
return AX.JW(s,w.cy,t,"Buscar mat\xe9ria, tema ou t\xf3pico","Busque por mat\xe9ria, tema ou t\xf3pico","resumos",v.a,v.b,u.c,v.c,w.gaLL(),new C.dGg(w,d),!1,u.a,u.b)},
aeG(d){var w,v={}
v.a=v.b=v.c=null
w=this.a
switch(d){case"concluidos":w=new A.aK("Conclu\xeddos","Resumos conclu\xeddos neste m\xe9todo ("+C.Ds(w.d)+").",B.d5)
break
case"recentes":w=new A.aK("Recentes","Resumos abertos por \xfaltimo neste m\xe9todo ("+C.Ds(w.d)+").",B.e7)
break
default:w=new A.aK("Favoritos","Resumos guardados neste m\xe9todo ("+C.Ds(w.d)+").",B.d7)
break}v.c=w.a
v.b=w.b
v.a=w.c
w=this.c
w.toString
A.ag(w,!1).al(A.mz(new C.dFg(v,this,d),x.H))},
be9(){var w=this.c
w.toString
A.ag(w,!1).al(A.mz(new C.dFq(this),x.H))},
ako(d,e,f){var w=null,v=A.r(16)
return A.a1(A.w(w,A.x(A.a([A.an(d,Bg.bE,w,w,w,21),B.ai,A.d(E.vY(e),w,w,w,w,w,B.ww,w,w,w),A.d(f.toUpperCase(),w,w,w,w,w,D.eeI,w,w,w)],x.p),B.i,w,B.d,B.e,0,B.j),B.h,w,w,new A.u(B.x,w,w,v,w,w,B.l),w,w,w,w,AP.E1,w,w,w),1)},
be7(){var w,v=this
v.id=AZ.Rx("resumo_"+C.kj(v.a.d))
w=v.c
w.toString
A.ag(w,!1).al(A.mz(new C.dFm(v),x.H))},
bvW(d,e,f,g,h,i){var w=null,v=A.ad(d,B.Y,x.w).w,u=A.aO(A.w(w,w,B.h,w,w,new A.u(B.f.j(0.22),w,w,A.r(999),w,w,B.l),w,6,w,w,w,w,w,48),w,w,w),t=A.w(w,w,B.h,w,w,new A.u(e,w,w,A.r(999),w,w,B.l),w,22,D.fli,w,w,w,w,4),s=A.an(g,e,w,w,w,21),r=x.p,q=A.a([A.d(i,w,w,w,w,w,B.iC,w,w,w)],r)
B.c.v(q,A.a([B.aP,A.d(h,w,w,w,w,w,B.by,w,w,w)],r))
return A.ck(!0,A.w(w,A.dp(A.x(A.a([u,B.J,A.G(A.a([t,B.ag,s,Ak.j2,A.a1(A.x(q,B.n,w,B.d,B.e,0,B.j),1),A.bd(w,w,w,w,Bx.F_,w,w,new C.dG4(d),w,w,w,"Fechar",w)],r),B.i,w,B.d,B.e,0,w),B.Z,f],r),B.as,w,B.d,B.e,0,B.j),w,B.E,w,w,w,w,!1,B.C),B.h,w,new A.aE(0,1/0,0,v.a.b*0.88),D.aLm,w,w,w,B.ft,BM.DY,w,w,w),B.W,!1)},
alO(d,e){var w=null,v=x.p,u=A.a([D.buE,B.Z,A.d(d,w,w,w,w,w,B.f8,B.I,w,w)],v)
if(e!=null)B.c.v(u,A.a([B.J,A.f2(B.cL,w,e,A.h7(w,w,w,w,w,w,w,w,w,Ah.fL,w,w,w,w,w,D.aIG,w,w,w,w))],v))
return new A.B(L.ND,A.x(u,B.i,w,B.d,B.e,0,B.j),w)},
SX(d){return this.alO(d,null)},
aCb(){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.eV(n.gaKM()),k=l==null,j=k?"Direito Constitucional":E.iQ(J.t(l,"area"))
if(k)w="Direitos e Garantias Fundamentais"
else{k=J.Q(l)
w=E.iQ(k.h(l,"subtema")).length===0?E.iQ(k.h(l,"tema")):E.iQ(k.h(l,"subtema"))}k=A.r(16)
v=A.r(16)
u=A.a([C.kk(n.a.d).a.j(0.2),C.kk(n.a.d).a.j(0.05)],x.Y)
t=A.r(16)
s=A.dU(Bv.x9,new A.aa(76,88,new C.GU(j,m),m),B.a1,m)
r=n.a.d
q=x.p
r=A.G(A.a([A.an(B.k5,C.kk(r).b,m,m,m,12),Bk.jQ,A.a1(new A.cT(B.b1,B.a2,B.h,A.d("CONTINUAR ESTUDANDO",m,1,m,m,m,A.ae(m,m,C.kk(r).b,m,m,m,m,m,m,m,m,10,m,m,B.V,m,m,!0,m,0.7,m,m,m,m,m,m),m,m,m),m),1)],q),B.i,m,B.d,B.e,0,m)
p=A.d(w,m,1,B.y,m,m,R.ax4,m,m,m)
o=n.a.d
return A.b4(!1,B.H,!0,k,A.aG(!1,v,!0,A.v0(A.G(A.a([s,BC.wi,A.a1(A.x(A.a([r,B.cu,p,B.cu,A.G(A.a([A.w(m,m,B.h,m,m,new A.u(C.kk(o).b,m,m,m,m,m,B.ac),m,6,m,m,m,m,m,6),B.aY,A.a1(A.d(j,m,1,B.y,m,m,A.ae(m,m,C.kk(o).b.j(0.9),m,m,m,m,m,m,m,m,11.5,m,m,B.q,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),1)],q),B.i,m,B.d,B.e,0,m)],q),B.n,m,B.ap,B.e,0,B.j),1),new A.B(R.a0I,A.an(B.kL,C.kk(n.a.d).b,m,m,m,28),m)],q),B.i,m,B.d,B.e,0,m),m,new A.u(m,m,m,t,m,new A.b1(B.a2,B.aE,B.P,u,m,m),B.l),88,m,m),m,!0,m,m,m,m,D.fip,m,m,m,m,m,m,new C.dFW(n,l,j),m,m,m,m,m,m,m),B.h,B.K,0,m,m,m,m,m,B.T)},
bgm(){return new Am.Eq(this.ga0k(),C.kk(this.a.d).a,new C.dFA(this),D.cqJ,"resumos-feynman-categoria",null)},
bGt(){var w,v,u,t,s,r=null,q=A.a([],x.p)
for(w=x.O,v=0;v<11;++v){u=B.FI[v]
t=u.a
if(t!=="S\xfamulas"){s=this.a.y==null?r:new C.dG6(this,u)
q.push(new A.B(L.N4,new I.nH(t,"",u.c,!0,!1,r,s,r,r,r,u.b,r,new A.z("resumos-feynman-lei-"+t,w),r,64,r),r))}}return A.x(q,B.as,D.feP,B.d,B.e,0,B.j)},
bGx(){var w,v,u,t,s=null,r=A.a([],x.p)
for(w=x.O,v=0;v<6;++v){u=D.c75[v]
t=this.a.y==null?s:new C.dG8(this)
r.push(new A.B(L.N4,new I.nH(u,"",B.cF,!0,!1,s,t,s,s,s,B.dj,s,new A.z("resumos-feynman-sumula-"+u,w),s,64,s),s))}return A.x(r,B.as,D.fio,B.d,B.e,0,B.j)},
bVH(d){var w,v,u,t,s,r=this,q=null,p=A.ad(d,B.Y,x.w).w.a.a>=1024?32:16,o=B.b.p(r.cx).length===0,n=r.galW(),m=r.bLB(d),l=x.p,k=A.a([],l)
if(o&&C.kj(r.a.d)==="feynman"){w=A.a([r.bgm(),B.bx],l)
if(r.ga0k()==="materias")B.c.v(w,A.a([r.aCb(),B.cS],l))
B.c.v(k,w)}else if(o)B.c.v(k,A.a([r.aCb(),B.cS],l))
if(!o)k.push(r.bQN())
else if(C.kj(r.a.d)==="feynman"&&r.ga0k()==="lei-seca")k.push(r.bGt())
else if(C.kj(r.a.d)==="feynman"&&r.ga0k()==="sumulas")k.push(r.bGx())
else if(r.Q&&J.bA(r.d))k.push(Ac.uH)
else if(r.ch)k.push(r.alO("N\xe3o foi poss\xedvel carregar os resumos agora.",r.gbQY()))
else if(J.bA(r.d))k.push(r.SX("Nenhum resumo importado ainda."))
else{o=A.a([],l)
w=A.a([r.bSI()],l)
v=r.a
u=v.d
if(C.kj(u)!=="feynman"){t=v.Q
u=C.kk(u)
s=v.z
v=v.y==null?q:new C.dGq(r)
B.c.v(w,A.a([B.bo,new A.IU(v,s,u.a,t,B.FI,q)],l))}if(C.kj(r.a.d)==="conceituais")B.c.v(w,A.a([B.bo,r.bSK()],l))
if(C.kj(r.a.d)==="cornell")B.c.v(w,A.a([B.bo,D.dRy],l))
if(C.kj(r.a.d)==="feynman")B.c.v(w,A.a([B.bo,D.dRN],l))
if(C.kj(r.a.d)==="fluxograma")B.c.v(w,A.a([B.bo,D.dRO],l))
if(C.kj(r.a.d)==="sq3r")B.c.v(w,A.a([B.bo,D.dRP],l))
if(C.kj(r.a.d)==="comparativas")B.c.v(w,A.a([B.bo,D.dRx],l))
w.push(B.bo)
w.push(new C.aeY(r.a.d,q))
B.c.v(o,w)
B.c.v(k,o)}o=A.by(!0,q,A.a([m,new A.B(new A.P(p,14,p,48),A.aO(new A.b7(Af.oF,A.x(k,B.as,q,B.d,B.e,0,B.j),q),q,q,q),q)],l),n,q,B.W,q,q,B.C,!1)
n=r.galW()
return new A.aL(B.Q,q,B.X,B.u,A.a([o,C.eij("resumos",C.kk(r.a.d).a,new C.dGr(r),n)],l),q)},
bSK(){var w,v,u,t,s,r,q,p,o,n=A.a([],x.Q)
for(w=1;w<=5;++w)if(C.eyH(w)!=null){v=C.eyH(w)
v.toString
n.push(v)}u=new A.X(n,new C.dGo(this),x.b3).gD(0)
v=n.length
t=v===0?0:u/v
s=this.a.d
r=C.kk(s)
q=B.k.a6(t*100)
p=x.p
v=A.a([new Ap.oF("C\xf3digo Penal, artigos 1 a 5","Conceituais do piloto, um artigo por vez",B.aV,r.a,null),B.z,Av.a_7(D.fhm,C.kk(s).a,t,D.fnR,q,""+u+" de "+v+" conclu\xeddos"),B.z],p)
for(s=n.length,o=0;o<n.length;n.length===s||(0,A.L)(n),++o)B.c.v(v,A.a([new A.em(new C.dGp(this,n[o]),null),B.Z],p))
return A.x(v,B.n,D.fkd,B.d,B.e,0,B.j)},
bSI(){var w,v,u=this,t=null,s=u.c
s.toString
A.ad(s,B.Y,x.w).toString
s=u.a.d
w=C.kk(s)
v=C.kk(s)
s=C.kk(s).a.re()>0.45?B.L:B.f
return A.x(A.a([new A.zO("\xc1reas do Direito",A.cF(B.Jw,D.fo0,u.gbI3(),A.c7(v.a,t,t,t,t,s,t,B.kc,B.e4,t,new A.bk(A.r(999),B.A),t,B.f5,B.q0)),w.a,t),B.z,new A.aa(t,164,B8.h_(!0,180,t,new C.dGl(u),J.al(u.d),D.fdA,t,B.er,t,B.a9,new C.dGm(),!1),t)],x.p),B.n,t,B.d,B.e,0,B.j)},
bI4(){var w=null,v=this.c
v.toString
A.dL(B.K,w,new C.dGc(this),w,v,!0,!0,!0,w,w,w,!1,!1,x.H)},
bm9(d){var w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
n=A.ad(n,B.Y,x.w).w
w=d.a
C.b6s(w)
v=E.dD(w)
v=A.a4(v," ","-")
u=A.r(18)
n=n.a.a>=1024?176:148
t=A.r(18)
s=A.d(w,o,2,B.y,o,o,D.ea8,o,o,o)
r=d.b
q=E.vY(r)
r=r===1?"t\xf3pico":"t\xf3picos"
p=x.p
return A.b4(!1,B.H,!0,o,A.aG(!1,u,!0,A.w(o,new A.aL(B.Q,o,B.bL,B.u,A.a([new C.GU(w,o),D.b2U,new A.B(B.b9,A.x(A.a([B.bJ,s,B.aa,A.d(q+" "+r,o,1,o,o,o,D.e6h,o,o,o)],p),B.n,o,B.d,B.e,0,B.j),o)],p),o),B.a1,o,o,new A.u(o,o,o,t,L.a9H,o,B.l),o,o,o,o,o,o,o,n),o,!0,o,o,o,o,new A.z("resumos-area-carrossel-"+v,x.O),o,o,o,o,o,o,new C.dFG(this,d),o,o,o,o,o,o,o),B.h,B.K,0,o,o,o,o,o,B.T)},
bGv(d,e,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=d==="favoritos",h=d==="concluidos",g=x.t,f=A.a([],g)
for(w=J.dr(k.gz9()),w=w.gT(w),v=x.N,u=x.z;w.t();){t=w.gC(w)
if(!(i&&t.b.c))s=h&&t.b.b
else s=!0
if(s){t=t.a
if(C.Al(t)!=null)f.push(A.a7(["id",C.Al(t).a,"area",C.Al(t).b,"tema",C.Al(t).c,"subtema",C.Al(t).d],v,u))}}r=new A.ab(f,new C.dG7(),x.bi).dn(0)
if(h)q=f
else if(i){f=A.I(f,x.P)
if(C.kj(k.a.d)==="conceituais")for(w=J.af(k.r);w.t();){v=w.gC(w)
u=J.t(v,"id")
u=u==null?j:B.b.p(J.a0(u))
if(!r.k(0,u==null?"":u))f.push(v)}q=f}else{f=k.gaKM()
q=f}p=C.kj(k.a.d)==="conceituais"?k.y:B.r
o=E.dD(a0)
if(o.length===0)n=q
else{g=A.a([],g)
for(f=q.length,m=0;m<q.length;q.length===f||(0,A.L)(q),++m){l=q[m]
w=J.Q(l)
v=w.h(l,"area")
v=v==null?j:B.b.p(J.a0(v))
if(v==null)v=""
u=w.h(l,"tema")
u=u==null?j:B.b.p(J.a0(u))
if(u==null)u=""
w=w.h(l,"subtema")
w=w==null?j:B.b.p(J.a0(w))
if(w==null)w=""
w=E.dD(v+" "+u+" "+w)
if(A.df(w,o,0))g.push(l)}n=g}g=x.p
f=A.a([],g)
if(q.length===0)w=!(i&&p.gbA(p))
else w=!1
if(w){if(h)g="Nenhum resumo conclu\xeddo neste m\xe9todo ainda. Abra um t\xf3pico e toque em Concluir."
else g=i?"Nenhum resumo favoritado neste m\xe9todo ainda.":"Nenhum resumo aberto neste m\xe9todo ainda."
f.push(k.SX(g))}else{w=n.length
if(w===0)f.push(k.SX("Nenhum resumo com esse nome aqui."))
else for(m=0;m<n.length;n.length===w||(0,A.L)(n),++m)B.c.v(f,A.a([k.bnl(n[m],e,h,i),Z.f6],g))}if(i&&p.gbA(p)){g=p.gD(p)
w=p.gD(p)===1?"":"s"
v=p.gD(p)===1?"":"s"
f.push(new A.B(AD.mi,A.d(""+g+" favorito"+w+" sincronizado"+v+" na conta.",j,j,j,j,j,B.by,j,j,j),j))}return A.x(f,B.as,j,B.d,B.e,0,B.j)},
bnl(d,e,f,g){var w,v,u=null,t=J.Q(d),s=E.iQ(t.h(d,"area")),r=E.iQ(t.h(d,"subtema")).length===0?E.iQ(t.h(d,"tema")):E.iQ(t.h(d,"subtema"))
t=E.iQ(t.h(d,"tema"))
w=C.kk(this.a.d)
if(f)v=B.d5
else v=g?B.ck:B.e7
return I.pc(56,u,u,f,w.a,!0,u,v,u,new C.dFP(this,e,d),u,"Abrir",s+" \xb7 "+t,r,A.G(A.a([A.dU(A.r(8),new A.aa(34,44,new C.GU(s,u),u),B.a1,u),B.N,D.Bc,W.ps],x.p),B.i,u,B.d,B.F,0,u))},
bQN(){var w,v,u,t,s,r=this,q=null
if(r.as&&r.x.length===0)return Ac.uH
if(r.x.length===0){w=x.p
v=A.a([],w)
u=r.ay
if(u!=null)B.c.v(v,A.a([A.d(u,D.aAu,q,q,q,q,AF.Vj,q,q,q),B.z],w))
v.push(r.SX("Nenhuma mat\xe9ria, tema ou t\xf3pico com esse nome."))
return A.x(v,B.as,q,B.d,B.e,0,B.j)}w=x.p
v=A.a([],w)
u=r.ay
if(u!=null)B.c.v(v,A.a([A.d(u,D.aAu,q,q,q,q,AF.Vj,q,q,q),B.Z],w))
u=r.x.length
t=u===1?"":"s"
v.push(A.d(""+u+" resultado"+t,q,q,q,q,q,Y.f7,q,q,q))
v.push(B.Z)
for(u=r.x,t=u.length,s=0;s<u.length;u.length===t||(0,A.L)(u),++s)B.c.v(v,A.a([new A.em(new C.dGk(r,u[s]),q),Z.f6],w))
return A.x(v,B.as,q,B.d,B.e,0,B.j)},
bn3(d,e,f){var w,v,u,t,s,r,q=null,p=d.a,o=this.aBW(p),n=d.b,m=n===0?0:B.k.K(o/n,0,1),l=E.dD(p)
l=A.a4(l," ","-")
w=B.b.aV(B.m.q(e+1),2,"0")
v=E.vY(n)
u=n===1?"t\xf3pico dispon\xedvel":"t\xf3picos dispon\xedveis"
n=o===0?"":" \xb7 "+o+" de "+n+" conclu\xeddos neste m\xe9todo \xb7 "+B.k.a6(m*100)+"%"
t=C.kk(this.a.d)
s=C.b6s(p)
r=A.G(A.a([A.dU(A.r(8),new A.aa(34,44,new C.GU(p,q),q),B.a1,q),B.N,D.Bc,W.ps],x.p),B.i,q,B.d,B.F,0,q)
return I.pc(56,q,new A.z("resumos-area-"+l,x.O),!1,t.a,!0,q,s.b,q,f,m,"Abrir",w+" \xb7 "+v+" "+u+n,p,r)},
bVR(d,e){var w,v,u,t,s,r,q=this,p=null,o=A.ad(d,B.Y,x.w).w.a.a>=1024?32:16,n=C.ey2(B.b.p(q.cx)),m=J.c_(q.e,new C.dGt(q,n,e)),l=A.I(m,m.$ti.i("N.E")),k=J.jN(q.e,0,new C.dGu()),j=q.aBW(e),i=k===0?0:B.k.K(j/k,0,1)
m=C.Ds(q.a.d)
w=J.al(q.e)
v=J.al(q.e)===1?"tema":"temas"
u=E.vY(k)
t=k===1?"t\xf3pico":"t\xf3picos"
s=x.p
t=A.G(A.a([new A.dN(q.gbuI(),"Voltar",p),B.U,A.a1(new Ap.oF(e,"\xc1rea \xb7 "+m+" \xb7 "+w+" "+v+" \xb7 "+u+" "+t,C.b6s(e).b,C.kk(q.a.d).a,p),1)],s),B.i,p,B.d,B.e,0,p)
u=E.vY(k)
v=B.k.a6(i*100)
w=q.a.d
u=Av.a_7(D.fe6,C.kk(w).a,i,D.ffR,v,""+j+" de "+u+" conclu\xeddos neste m\xe9todo")
w=C.kk(w)
v=q.fr
m=v==null?q.fr=A.jF(!0,p,!0,!0,p,p,!1):v
m=A.w(p,A.aO(new A.b7(Af.oF,A.x(A.a([t,B.a8,u,B.z,I.uy(D.fey,p,q.cy,w.a,"Buscar tema ou t\xf3pico",m,q.gaLL(),p),B.z,new Am.Eq(q.ga1L(),C.kk(q.a.d).a,new C.dGv(q),An.aeW,"resumos-temas-filtro",p)],s),B.as,p,B.d,B.e,0,B.j),p),p,p,p),B.h,B.L,p,p,p,p,p,p,new A.P(o,12,o,12),p,p,p)
w=A.a([],s)
if(q.Q&&J.bA(q.e))w.push(Ac.uH)
else if(q.ch)w.push(q.alO("N\xe3o foi poss\xedvel carregar os temas agora.",new C.dGw(q,e)))
else if(l.length===0){if(n.length!==0)v="Nenhum tema com esse nome."
else if(q.ga1L()==="concluidos")v="Nenhum tema com resumo conclu\xeddo neste m\xe9todo ainda."
else v=q.ga1L()==="favoritos"?"Nenhum tema com resumo favoritado neste m\xe9todo ainda.":"Nenhum tema nesta \xe1rea."
w.push(q.SX(v))}else for(r=0;r<l.length;++r)B.c.v(w,A.a([q.bnn(l[r],e,r),Z.f6],s))
return A.x(A.a([m,A.a1(A.by(!0,p,A.a([A.aO(new A.b7(Af.oF,A.x(w,B.as,p,B.d,B.e,0,B.j),p),p,p,p)],s),p,p,new A.P(o,16,o,48),p,p,B.C,!1),1)],s),B.i,p,B.d,B.e,0,B.j)},
bnn(d,e,f){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=d.a,k=n.aBX(e,l),j=n.aDU(e,l),i=d.c,h=i===0?0:B.k.K(k/i,0,1),g=E.dD(l)
g=A.a4(g," ","-")
w=B.b.aV(B.m.q(f+1),2,"0")
v=i===1?"subtema":"subtemas"
u=k===0?"":" \xb7 "+k+" conclu\xeddos neste m\xe9todo"
if(j===0)t=""
else{t=j===1?"favorito":"favoritos"
t=" \xb7 "+j+" "+t}s=C.kk(n.a.d)
r=C.b6s(e)
q=i>0&&k>=i
p=x.p
o=A.a([],p)
if(j>0)B.c.v(o,A.a([D.a54,B.N],p))
o.push(A.dU(A.r(8),new A.aa(34,44,new C.GU(e,m),m),B.a1,m))
o.push(B.N)
o.push(D.Bc)
o.push(W.ps)
return I.pc(56,m,new A.z("resumos-tema-"+g,x.O),q,s.a,!0,m,r.b,m,new C.dFQ(n,d,e),h,"Abrir",w+" \xb7 "+i+" "+v+u+t,l,A.G(o,B.i,m,B.d,B.F,0,m))}}
C.z8.prototype={
gaq(){var w=this.c
if(w==null)w=this.b
return w==null?this.a:w}}
C.DM.prototype={
ged(){var w=this.x
return w==null?"Art. "+this.a+"\xba":w},
gaq(){return this.b}}
C.aIm.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([A.G(A.a([A.w(n,n,B.h,n,n,new A.u(B.bh,n,n,A.r(2),n,n,B.l),n,18,n,n,n,n,n,3),B.N,D.E8,K.di(D.pr,D.fhp,D.q6,new C.bLS(d),A.c7(B.bh,n,n,n,n,B.f,n,B.kc,B.e4,n,new A.bk(A.r(999),B.A),n,n,B.q0))],m),B.i,n,B.d,B.e,0,n),B.z],m)
for(w=x.O,v=0;v<5;++v){u=D.aaK[v]
t=new A.ao(16,16)
s=""+u.a
r=new A.ao(16,16)
q=new A.av(B.a0,1,B.B,-1)
p=new A.ao(999,999)
o=u.x
B.c.v(l,A.a([new A.h0(A.aG(!1,n,!0,A.w(n,A.G(A.a([A.w(n,A.d(o==null?"Art. "+s+"\xba":o,n,n,n,n,n,Ae.fi,n,n,n),B.h,n,n,new A.u(B.bh,n,n,new A.aC(p,p,p,p),n,n,B.l),n,n,n,n,T.fs,n,n,n),B.U,new A.aR(1,B.O,A.x(A.a([A.d(u.b,n,n,n,n,n,B.mX,n,n,n),B.aP,A.d(""+u.d.length+" perguntas, anota\xe7\xf5es, pegadinhas e s\xedntese",n,n,n,n,n,O.be,n,n,n)],m),B.n,n,B.d,B.e,0,B.j),n),V.pt],m),B.i,n,B.d,B.e,0,n),B.h,n,n,new A.u(n,n,new A.bs(q,q,q,q),new A.aC(r,r,r,r),n,n,B.l),n,n,n,n,B.b9,n,n,n),n,!0,n,n,n,n,new A.z("cornell-cp-artigo-"+s,w),n,n,n,n,n,n,new C.bLT(d,u),n,n,n,n,n,n,n),B.T,!1,0,B.x,n,n,n,n,!0,B.a1,B.H,new A.aC(t,t,t,t),n),B.Z],m))}return A.x(l,B.n,D.fjm,B.d,B.e,0,B.j)}}
C.J1.prototype={
J(){return new C.aS5(A.ar(x.S))}}
C.aS5.prototype={
A(d){var w,v,u,t=this,s=null,r=t.a.c,q=A.ad(d,B.Y,x.w).w,p=H.dW(d)?64:s,o=H.dW(d)?A.fi(s,new C.clq(d)):s,n=A.d("Cornell, "+t.a.d+" "+r.ged(),s,s,s,s,s,B.dq,s,s,s),m=t.d,l=m?"Mostrar anota\xe7\xf5es":"Modo revis\xe3o",k=""+r.a,j=x.O,i=x.p
n=A.eY(A.a([A.bd(s,s,s,s,A.an(m?B.rj:B.v8,s,s,s,s,s),s,D.fha,new C.clr(t),s,s,s,l,s),new A.B(A3.iM,K.di(D.pr,new A.z("cornell-cp-exportar-pdf-"+k,j),D.q6,new C.cls(t,d,r),A.c7(B.x,s,s,s,s,A7.iJ,s,B.kc,B.e4,s,new A.bk(A.r(999),B.A),s,s,A1.n_)),s)],i),B.jW,s,s,s,B.f,s,o,p,s,n,s)
p=A.r(18)
o=A.w(s,A.x(A.a([A.d(t.a.d.toUpperCase()+", "+r.ged().toUpperCase(),s,s,s,s,s,D.e92,s,s,s),B.ai,A.d(r.b,s,s,s,s,s,R.Jc,s,s,s),B.aa,D.ev6],i),B.n,s,B.d,B.e,0,B.j),B.h,B.bh,s,s,s,s,s,s,B.ao,s,s,1/0)
l=A.a([t.alP(B.a0,M.jY,A7.iJ,A.a([A.d(r.c,s,s,s,s,s,D.US,s,s,s)],i),"Texto da lei"),B.bx],i)
if(q.a.a>=768)l.push(new A.qa(A.G(A.a([A.a1(t.aK4(r),36),D.fow,A.a1(t.ayh(r),64)],i),B.as,s,B.d,B.e,0,s),s))
else B.c.v(l,A.a([t.aK4(r),D.b4b,t.ayh(r)],i))
l.push(B.bx)
q=A.a([],i)
for(m=r.f,w=m.length,v=0;v<m.length;m.length===w||(0,A.L)(m),++v){u=m[v]
q.push(new A.B(B.bi,A.G(A.a([A.w(s,s,B.h,s,s,new A.u(B.cZ,s,s,s,s,s,B.ac),s,7,s,F.nG,s,s,s,7),B.ag,new A.aR(1,B.O,A.d(u,s,s,s,s,s,D.q1,s,s,s),s)],i),B.n,s,B.d,B.e,0,s),s))}l.push(t.alP(B.eZ,D.Lt,B.cZ,q,"Pegadinhas de prova"))
l.push(B.a8)
l.push(t.alP(B.ic,F.xy,B.bk,A.a([A.d(r.r,s,s,s,s,s,D.q1,s,s,s),B.Z,A.d("Frase para guardar: "+r.w,s,s,s,s,s,D.e6C,s,s,s)],i),"S\xedntese Cornell"))
return A.bB(n,B.L,A.dp(A.aO(new A.b7(B.i8,A.w(s,A.x(A.a([o,new A.B(B.ao,A.x(l,B.n,s,B.d,B.e,0,B.j),s)],i),B.n,s,B.d,B.e,0,B.j),B.a1,s,s,new A.u(B.x,s,s,p,D.R5,s,B.l),s,s,new A.z("cornell-cp-folha-"+k,j),s,s,s,s,s),s),s,s,s),s,B.E,s,B.af,s,s,!1,B.C),s,s,s)},
aK4(d){var w,v,u,t=null,s=x.p,r=A.a([D.eqM,B.Z],s)
for(w=d.d,v=0;v<w.length;v=u){u=v+1
B.c.v(r,A.a([A.d(""+u+". "+w[v],t,t,t,t,t,D.efH,t,t,t),B.z],s))}return A.x(r,B.n,t,B.d,B.e,0,B.j)},
ayh(d){var w,v,u,t,s,r,q=this,p=null,o=x.p,n=A.a([D.emy,B.Z],o)
for(w=d.e,v=q.e,u=0;u<w.length;++u){t=q.d
s=t?new C.clo(q,u):p
t=t&&!v.k(0,u)?0.12:1
r=w[u]
n.push(A.ce(p,new A.mt(t,new A.B(B.bi,A.G(A.a([A.w(p,p,B.h,p,p,new A.u(B.bh,p,p,p,p,p,B.ac),p,7,p,F.nG,p,p,p,7),B.ag,new A.aR(1,B.O,A.d(r,p,p,p,p,p,D.q1,p,p,p),p)],o),B.n,p,B.d,B.e,0,p),p),p),B.E,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,p,p,p,p,p,p,p,p,p,p,p,!1,B.at))}if(q.d)n.push(D.dnB)
return A.x(n,B.n,p,B.d,B.e,0,B.j)},
alP(d,e,f,g,h){var w=null,v=A.r(14),u=A.ai(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ae(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.V,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.w(w,A.x(t,B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.u(e,w,u,v,w,w,B.l),w,w,w,w,B.af,w,w,1/0)}}
C.DN.prototype={
ged(){var w=this.z
return w==null?"Art. "+this.a+"\xba":w},
gaq(){return this.b}}
C.aIn.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([A.G(A.a([A.w(n,n,B.h,n,n,new A.u(B.aq,n,n,A.r(2),n,n,B.l),n,18,n,n,n,n,n,3),B.N,D.E8,K.di(D.pr,D.fdw,D.q6,new C.bLV(d),A.c7(B.aq,n,n,n,n,B.L,n,B.kc,B.e4,n,new A.bk(A.r(999),B.A),n,n,B.q0))],m),B.i,n,B.d,B.e,0,n),B.z],m)
for(w=x.O,v=0;v<5;++v){u=D.abi[v]
t=new A.ao(16,16)
s=""+u.a
r=new A.ao(16,16)
q=new A.av(B.a0,1,B.B,-1)
p=new A.ao(999,999)
o=u.z
B.c.v(l,A.a([new A.h0(A.aG(!1,n,!0,A.w(n,A.G(A.a([A.w(n,A.d(o==null?"Art. "+s+"\xba":o,n,n,n,n,n,D.ebe,n,n,n),B.h,n,n,new A.u(B.aq,n,n,new A.aC(p,p,p,p),n,n,B.l),n,n,n,n,T.fs,n,n,n),B.U,new A.aR(1,B.O,A.x(A.a([A.d(u.b,n,n,n,n,n,B.mX,n,n,n),B.aP,A.d("Explique simples, analogia, lacunas e ensine de volta",n,n,n,n,n,O.be,n,n,n)],m),B.n,n,B.d,B.e,0,B.j),n),V.pt],m),B.i,n,B.d,B.e,0,n),B.h,n,n,new A.u(n,n,new A.bs(q,q,q,q),new A.aC(r,r,r,r),n,n,B.l),n,n,n,n,B.b9,n,n,n),n,!0,n,n,n,n,new A.z("feynman-cp-artigo-"+s,w),n,n,n,n,n,n,new C.bLW(d,u),n,n,n,n,n,n,n),B.T,!1,0,B.x,n,n,n,n,!0,B.a1,B.H,new A.aC(t,t,t,t),n),B.Z],m))}return A.x(l,B.n,D.fkS,B.d,B.e,0,B.j)}}
C.J3.prototype={
J(){return new C.aS8(A.ar(x.S))}}
C.aS8.prototype={
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.a.c,n=H.dW(d)?64:p,m=H.dW(d)?A.fi(p,new C.cm0(d)):p,l=A.d("Feynman, "+q.a.d+" "+o.ged(),p,p,p,p,p,B.dq,p,p,p),k=q.d,j=k?"Mostrar explica\xe7\xe3o":"Modo revis\xe3o",i=""+o.a,h=x.O,g=x.p
l=A.eY(A.a([A.bd(p,p,p,p,A.an(k?B.rj:B.v8,p,p,p,p,p),p,D.fnS,new C.cm1(q),p,p,p,j,p),new A.B(A3.iM,K.di(D.pr,new A.z("feynman-cp-exportar-pdf-"+i,h),D.q6,new C.cm2(q,d,o),A.c7(B.x,p,p,p,p,B.bk,p,B.kc,B.e4,p,new A.bk(A.r(999),B.A),p,p,A1.n_)),p)],g),B.ic,p,p,p,B.f,p,m,n,p,l,p)
n=A.r(18)
m=A.w(p,A.x(A.a([A.d(q.a.d.toUpperCase()+", "+o.ged().toUpperCase(),p,p,p,p,p,D.ect,p,p,p),B.ai,A.d(o.b,p,p,p,p,p,D.e40,p,p,p),B.aa,D.ei7],g),B.n,p,B.d,B.e,0,B.j),B.h,B.aq,p,p,p,p,p,p,B.ao,p,p,1/0)
j=A.a([q.a4X(B.ic,F.xy,B.bk,A.a([A.d(o.c,p,p,p,p,p,D.US,p,p,p)],g),"Texto da lei"),B.bx,q.alQ(0,"1. Explique simples",o.d),q.alQ(1,"2. Analogia do dia a dia",o.e),q.alQ(2,"3. Exemplo resolvido",o.f),q.bMn(3,"4. Lacunas, onde trava",o.r)],g)
if(q.d)j.push(D.dnz)
k=A.a([],g)
for(w=o.w,v=0;v<w.length;v=u){u=v+1
k.push(new A.B(B.bN,A.d(""+u+". "+w[v],p,p,p,p,p,D.e3H,p,p,p),p))}j.push(q.a4X(B.a0,M.jY,A_.CN,k,"5. Ensine de volta, sem olhar"))
j.push(B.a8)
k=A.a([],g)
for(w=o.x,t=w.length,s=0;s<w.length;w.length===t||(0,A.L)(w),++s){r=w[s]
k.push(new A.B(B.bi,A.G(A.a([A.w(p,p,B.h,p,p,new A.u(B.cZ,p,p,p,p,p,B.ac),p,7,p,F.nG,p,p,p,7),B.ag,new A.aR(1,B.O,A.d(r,p,p,p,p,p,D.q1,p,p,p),p)],g),B.n,p,B.d,B.e,0,p),p))}j.push(q.a4X(B.eZ,D.Lt,B.cZ,k,"Pegadinhas de prova"))
j.push(B.a8)
j.push(q.a4X(B.ic,F.xy,B.bk,A.a([A.d(o.y,p,p,p,p,p,D.efm,p,p,p)],g),"Frase para guardar"))
return A.bB(l,B.L,A.dp(A.aO(new A.b7(B.i8,A.w(p,A.x(A.a([m,new A.B(B.ao,A.x(j,B.n,p,B.d,B.e,0,B.j),p)],g),B.n,p,B.d,B.e,0,B.j),B.a1,p,p,new A.u(B.x,p,p,n,D.R5,p,B.l),p,p,new A.z("feynman-cp-folha-"+i,h),p,p,p,p,p),p),p,p,p),p,B.E,p,B.af,p,p,!1,B.C),p,p,p)},
alQ(d,e,f){var w=null,v=this.d,u=v?new C.clZ(this,d):w,t=A.d(e.toUpperCase(),w,w,w,w,w,D.ays,w,w,w)
return new A.B(B.kE,A.ce(w,A.x(A.a([t,B.M,A.d(f,w,w,w,w,w,A.ae(w,w,B.a5.j(v&&!this.e.k(0,d)?0.12:1),w,w,w,w,w,w,w,w,15,w,w,w,w,1.55,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.n,w,B.d,B.e,0,B.j),B.E,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,w,w,w,w,w,!1,B.at),w)},
bMn(d,e,f){var w,v,u,t,s,r=null,q=this.d,p=q?new C.clX(this,d):r,o=A.d(e.toUpperCase(),r,r,r,r,r,D.ays,r,r,r)
q=q&&!this.e.k(0,d)?0.12:1
w=x.p
v=A.a([],w)
for(u=f.length,t=0;t<f.length;f.length===u||(0,A.L)(f),++t){s=f[t]
v.push(new A.B(B.bi,A.G(A.a([A.w(r,r,B.h,r,r,new A.u(B.aq,r,r,r,r,r,B.ac),r,7,r,F.nG,r,r,r,7),B.ag,new A.aR(1,B.O,A.d(s,r,r,r,r,r,D.q1,r,r,r),r)],w),B.n,r,B.d,B.e,0,r),r))}return new A.B(B.kE,A.ce(r,A.x(A.a([o,B.M,A.fj(A.x(v,B.i,r,B.d,B.e,0,B.j),r,q)],w),B.n,r,B.d,B.e,0,B.j),B.E,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,p,r,r,r,r,r,r,r,r,r,r,r,!1,B.at),r)},
a4X(d,e,f,g,h){var w=null,v=A.r(14),u=A.ai(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ae(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.V,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.w(w,A.x(t,B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.u(e,w,u,v,w,w,B.l),w,w,w,w,B.af,w,w,1/0)}}
C.qi.prototype={}
C.up.prototype={
ged(){var w=this.x
return w==null?"Art. "+this.a+"\xba":w},
gaq(){return this.b}}
C.aIo.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([A.G(A.a([A.w(n,n,B.h,n,n,new A.u(B.dI,n,n,A.r(2),n,n,B.l),n,18,n,n,n,n,n,3),B.N,D.E8,K.di(D.pr,D.fhA,D.q6,new C.bLY(d),A.c7(B.dI,n,n,n,n,B.f,n,B.kc,B.e4,n,new A.bk(A.r(999),B.A),n,n,B.q0))],m),B.i,n,B.d,B.e,0,n),B.z],m)
for(w=x.O,v=0;v<5;++v){u=D.Q2[v]
t=new A.ao(16,16)
s=""+u.a
r=new A.ao(16,16)
q=new A.av(B.a0,1,B.B,-1)
p=new A.ao(999,999)
o=u.x
B.c.v(l,A.a([new A.h0(A.aG(!1,n,!0,A.w(n,A.G(A.a([A.w(n,A.d(o==null?"Art. "+s+"\xba":o,n,n,n,n,n,Ae.fi,n,n,n),B.h,n,n,new A.u(B.dI,n,n,new A.aC(p,p,p,p),n,n,B.l),n,n,n,n,T.fs,n,n,n),B.U,new A.aR(1,B.O,A.x(A.a([A.d(u.b,n,n,n,n,n,Bs.ea,n,n,n),B.aP,A.d("Decis\xe3o SIM e N\xc3O, caminho acendendo at\xe9 a resposta",n,n,n,n,n,D.e7P,n,n,n)],m),B.n,n,B.d,B.e,0,B.j),n),D.byq],m),B.i,n,B.d,B.e,0,n),B.h,n,n,new A.u(n,n,new A.bs(q,q,q,q),new A.aC(r,r,r,r),n,n,B.l),n,n,n,n,B.b9,n,n,n),n,!0,n,n,n,n,new A.z("fluxograma-cp-artigo-"+s,w),n,n,n,n,n,n,new C.bLZ(d,u),n,n,n,n,n,n,n),B.T,!1,0,B.x,n,n,n,n,!0,B.a1,B.H,new A.aC(t,t,t,t),n),B.Z],m))}return A.x(l,B.n,D.fhD,B.d,B.e,0,B.j)}}
C.Er.prototype={
J(){return new C.akL(A.a([],x.f7))}}
C.akL.prototype={
galV(){var w=this.r
return w==null?this.r=A.iD(0,!0,null,null):w},
m(){var w=this.r
if(w!=null)w.m()
this.a_()},
a42(){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$a42=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.md(null,null,!0,null,new C.cm9(),r,null,!0,x.e_),$async$a42)
case 3:s=e
r=t.c
if(r==null||s==null){w=1
break}if(s.a===t.a.c.a){t.galV().fm(0,B.aw,B.dK)
w=1
break}A.ag(r,!1).aYF(A.bo(new C.cma(s),null,x.H))
case 1:return A.k(u,v)}})
return A.l($async$a42,v)},
aLN(d){var w=this
w.l(new C.cmc(w,d,w.a.c.e[w.d]))},
bR1(){return this.l(new C.cmb(this))},
A(a0){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.a.c,i=H.dW(a0)?64:k,h=H.dW(a0)?A.fi(k,new C.cmd(a0)):k,g=A.d("Fluxograma, "+l.a.d+" "+j.ged(),k,k,k,k,k,F.Vf,k,k,k),f=""+j.a,e=x.O,d=x.p
g=A.eY(A.a([new A.B(A3.iM,K.di(D.pr,new A.z("fluxograma-cp-exportar-pdf-"+f,e),D.q6,new C.cme(l,a0,j),A.c7(B.f,k,k,k,k,D.a_E,k,B.kc,B.e4,k,new A.bk(A.r(999),B.A),k,k,A1.n_)),k)],d),D.a_E,k,k,k,B.f,k,h,i,k,g,k)
i=l.galV()
h=A.r(18)
w=A.ai(B.a0,1)
v=A.w(k,A.x(A.a([A.d(l.a.d.toUpperCase()+", "+j.ged().toUpperCase(),k,k,k,k,k,D.e8o,k,k,k),B.ai,A.d(j.b,k,k,k,k,k,R.Jc,k,k,k),B.aa,D.egR],d),B.n,k,B.d,B.e,0,B.j),B.h,B.dI,k,k,k,k,k,k,B.ao,k,k,1/0)
u=A.a([A.d("Percorra a decis\xe3o".toUpperCase(),k,k,k,k,k,D.axz,k,k,k),B.Z],d)
for(t=l.f,s=j.e,r=0;r<t.length;++r){q=A.a([],d)
if(r>0)q.push(D.Cj)
p=s[r]
o=t[r]?"SIM, "+p.b:"N\xc3O, "+p.c
q.push(l.blB(p.a+"\nResposta: "+o,!0))
B.c.v(u,q)}q=l.e
if(q==null){q=A.a([],d)
if(t.length!==0)q.push(D.Cj)
q.push(l.aAg(s[l.d].a,!0))
q.push(B.a8)
t=A.c7(B.dI,k,k,k,k,B.f,k,Al.TK,k,k,k,k,k,B.dq)
t=A.a1(A.cF(A.d("SIM, "+s[l.d].b,k,k,k,k,k,k,k,k,k),D.fi6,new C.cmf(l),t),1)
p=A.c7(B.d0,k,k,k,k,B.f,k,Al.TK,k,k,k,k,k,B.dq)
q.push(A.G(A.a([t,B.U,A.a1(A.cF(A.d("N\xc3O, "+s[l.d].c,k,k,k,k,k,k,k,k,k),D.fj_,new C.cmg(l),p),1)],d),B.i,k,B.d,B.e,0,k))
B.c.v(u,q)}else{t=A.r(16)
B.c.v(u,A.a([D.Cj,A.w(k,A.d(q,k,k,k,k,k,D.ean,k,k,k),B.h,k,k,new A.u(D.aUG,k,k,t,k,k,B.l),k,k,D.fgv,k,B.af,k,k,1/0),B.a8,A.fw(D.bvL,D.fhw,D.ex_,l.gbR0(),A.h7(k,k,k,k,k,k,k,k,k,D.nf,k,B.iy,k,k,k,k,k,k,k,k))],d))}u.push(B.bo)
u.push(A.d("Mapa completo do fluxo".toUpperCase(),k,k,k,k,k,D.axz,k,k,k))
u.push(B.Z)
for(r=0;r<s.length;++r){t=A.a([],d)
if(r>0)t.push(D.Cj)
t.push(new C.cmh(l,j,r).$0())
B.c.v(u,t)}u.push(B.aK)
u.push(l.alR(D.ZC,D.a_T,D.nf,A.a([A.d(j.f,k,k,k,k,k,Au.Vb,k,k,k)],d),"Exemplo percorrendo o fluxo"))
u.push(B.a8)
t=A.a([],d)
for(s=j.r,q=s.length,n=0;n<s.length;s.length===q||(0,A.L)(s),++n){m=s[n]
t.push(new A.B(B.bi,A.G(A.a([A.w(k,k,B.h,k,k,new A.u(B.cZ,k,k,k,k,k,B.ac),k,7,k,F.nG,k,k,k,7),B.ag,new A.aR(1,B.O,A.d(m,k,k,k,k,k,Au.Vb,k,k,k),k)],d),B.n,k,B.d,B.e,0,k),k))}u.push(l.alR(B.eZ,D.aZv,A8.ma,t,"Pegadinhas de prova"))
u.push(B.a8)
u.push(l.alR(D.ZC,D.a_T,D.nf,A.a([A.d(j.w,k,k,k,k,k,D.edB,k,k,k)],d),"Frase para guardar"))
return A.bB(g,B.L,new A.aL(B.Q,k,B.X,B.u,A.a([A.dp(A.aO(new A.b7(B.i8,A.w(k,A.x(A.a([v,new A.B(B.ao,A.x(u,B.n,k,B.d,B.e,0,B.j),k)],d),B.n,k,B.d,B.e,0,B.j),B.a1,k,k,new A.u(M.jY,k,w,h,k,k,B.l),k,k,new A.z("fluxograma-cp-folha-"+f,e),k,k,k,k,k),k),k,k,k),i,B.E,k,B.af,k,k,!1,B.C),C.eij("fluxograma-cp",B.dI,l.gbN4(),l.galV())],d),k),k,k,k)},
aAh(d,e,f){var w,v,u,t=null
if(e)w=D.aXr
else w=f?D.aTO:B.x
v=A.r(16)
u=f?B.aq:B.dI
u=A.ai(u,f||e?2:1)
return A.w(t,A.d(d,t,t,t,t,t,D.egb,t,t,t),B.h,t,t,new A.u(w,t,u,v,t,t,B.l),t,t,t,t,B.b9,t,t,1/0)},
blB(d,e){return this.aAh(d,e,!1)},
aAg(d,e){return this.aAh(d,!1,e)},
aLM(d,e,f,g){var w=null,v=g.j(0.08),u=A.r(14),t=A.ai(g.j(0.45),1),s=A.d(d+", "+e,w,w,w,w,w,A.ae(w,w,g.u(0,B.dI)?D.nf:A8.ma,w,w,w,w,w,w,w,w,13,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.w(w,A.x(A.a([s,B.ai,A.d(f==null?"Segue para a pr\xf3xima pergunta do fluxo, logo abaixo.":f,w,w,w,w,w,D.e3O,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.u(v,w,t,u,w,w,B.l),w,w,w,w,B.bf,w,w,w)},
alR(d,e,f,g,h){var w=null,v=A.r(14),u=A.ai(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ae(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.V,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.w(w,A.x(t,B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.u(e,w,u,v,w,w,B.l),w,w,w,w,B.af,w,w,1/0)}}
C.my.prototype={
guD(){var w,v,u=this.c,t=A.V("\\d+",!0,!1,!1,!1).bq(u)
if(t==null)w=0
else{v=t.b[0]
v.toString
v=A.be(v,null)
w=v==null?0:v}if(B.b.R(u.toUpperCase(),"ADCT"))return 1e5+w
return w},
M2(){var w=this
return A.a7(["artigo_id",w.a,"lei_slug",w.b,"numero_canonico",w.c,"metodo",w.d,"titulo",w.e,"frase_guardar",w.f,"pegadinhas",w.r,"aplicavel",w.w,"motivo_nao_aplicavel",w.x,"conteudo",w.y,"versao_padrao",w.z],x.N,x.z)},
ht(d){var w,v,u,t,s,r,q,p,o,n,m
for(w=d.length,v=x.f,u=this.y,t=x.N,s=x.z,r=0;r<w;++r){q=u.h(0,d[r])
if(v.b(q)){p=J.cK(q,t,s)
o=p.h(0,"texto")
if(o==null)o=p.h(0,"conteudo")
n=o==null?null:B.b.p(J.a0(o))
if(n==null)n=""
if(n.length!==0)return n}else{o=q==null
m=o?null:B.b.p(J.a0(q))
if((m==null?"":m).length!==0){w=o?null:B.b.p(J.a0(q))
return w==null?"":w}}}return""},
qQ(d){var w,v,u,t,s
for(w=d.length,v=this.y,u=0;u<w;++u){t=d[u]
if(!v.W(0,t))continue
s=C.a54(v.h(0,t))
if(s.length!==0)return s}return B.t},
z7(d){var w,v,u,t,s
for(w=d.length,v=this.y,u=0;u<w;++u){t=d[u]
if(!v.W(0,t))continue
s=C.f1d(v.h(0,t))
if(s.length!==0)return s}return S.bd},
gS8(){var w=this.r
return w.length!==0?w:this.qQ(D.cNL)},
cex(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.z7(D.cNQ),j=x.s,i=A.a([],j),h=A.a([],j)
for(j=k.length,w=0;w<k.length;k.length===j||(0,A.L)(k),++w){v=k[w]
u=v.h(0,"pergunta")
if(u==null)u=v.h(0,"titulo")
if(u==null)u=v.h(0,"texto")
t=u==null?null:B.b.p(J.a0(u))
if(t==null)t=""
if(t.length===0)continue
i.push(t)
u=v.h(0,"resposta")
if(u==null)u=v.h(0,"conteudo")
s=u==null?null:B.b.p(J.a0(u))
if(s==null)s=""
if(s.length!==0)h.push(s)}if(i.length===0)B.c.v(i,l.qQ(D.cNP))
r=l.qQ(D.chl)
if(r.length===0&&h.length!==0)r=h
q=l.ht(D.cFs)
if(i.length===0&&r.length===0&&q.length===0)return null
j=l.guD()
u=G.fX(l.c)
p=l.e
p=p.length!==0?p:l.ht(D.zt)
o=l.ht(D.vy)
n=l.gS8()
m=l.f
return new C.DM(j,p,o,i,r,n,q,m.length!==0?m:l.ht(D.zc),u)},
cey(){var w,v,u,t,s,r,q,p,o,n=this,m=null,l="explicacao",k=n.ht(D.cIL),j=n.qQ(D.cvi),i=n.ht(D.adX),h=n.z7(D.cIS),g=x.s,f=A.a([],g)
for(w=h.length,v=x.K,u=0;u<h.length;h.length===w||(0,A.L)(h),++u){t=h[u]
s=t.h(0,"ponto")
if(s==null)s=t.h(0,"titulo")
s=s==null?m:B.b.p(J.a0(s))
if((s==null?"":s).length===0){s=t.h(0,l)
if(s==null)s=t.h(0,"texto")
s=s==null?m:B.b.p(J.a0(s))
s=(s==null?"":s).length!==0}else s=!0
if(s){s=t.h(0,"ponto")
if(s==null)s=t.h(0,"titulo")
s=s==null?m:B.b.p(J.a0(s))
if(s==null)s=""
r=t.h(0,l)
if(r==null)r=t.h(0,"texto")
r=r==null?m:B.b.p(J.a0(r))
f.push(new A.X(A.a([s,r==null?"":r],g),new C.bJW(),v).a5(0,": "))}}if(f.length===0)B.c.v(f,n.qQ(D.cIT))
q=n.qQ(D.cGE)
if(k.length===0&&j.length===0&&i.length===0)return m
g=n.guD()
w=G.fX(n.c)
v=n.e
v=v.length!==0?v:n.ht(D.zt)
s=n.ht(D.vy)
r=B.c.a5(j,"\n\n")
p=n.gS8()
o=n.f
return new C.DN(g,v,s,k,r,i,f,q,p,o.length!==0?o:n.ht(D.zc),w)},
ceA(){var w,v,u,t,s,r,q=this,p=q.ht(D.clq),o=q.qQ(D.cNR),n=q.qQ(D.cIZ),m=q.qQ(D.cPZ),l=q.qQ(D.cQ1)
if(p.length===0&&o.length===0&&n.length===0)return null
w=q.guD()
v=G.fX(q.c)
u=q.e
u=u.length!==0?u:q.ht(D.zt)
t=q.ht(D.vy)
s=q.gS8()
r=q.f
return new C.DO(w,u,t,p,o,n,m,l,s,r.length!==0?r:q.ht(D.zc),v)},
cew(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.z7(D.cJ0),e=A.a([],x.W)
for(w=f.length,v=0;v<f.length;f.length===w||(0,A.L)(f),++v){u=f[v]
t=u.h(0,"criterio")
if(t==null)t=u.h(0,"item")
if(t==null)t=u.h(0,"aspecto")
s=t==null?g:B.b.p(J.a0(t))
if(s==null)s=""
t=u.h(0,"primeira")
if(t==null)t=u.h(0,"a")
if(t==null)t=u.h(0,"coluna_a")
if(t==null)t=u.h(0,"primeiro")
r=t==null?g:B.b.p(J.a0(t))
if(r==null)r=""
t=u.h(0,"segunda")
if(t==null)t=u.h(0,"b")
if(t==null)t=u.h(0,"coluna_b")
if(t==null)t=u.h(0,"segundo")
q=t==null?g:B.b.p(J.a0(t))
if(q==null)q=""
if(s.length===0&&r.length===0&&q.length===0)continue
e.push(new C.jH(s,r,q))}if(e.length===0)for(w=J.af(C.dSS(h.y.h(0,"linhas"))),t=x.j;w.t();){p=w.gC(w)
if(t.b(p)&&J.al(p)>=3){o=J.Q(p)
n=o.h(p,0)
n=n==null?g:B.b.p(J.a0(n))
if(n==null)n=""
m=o.h(p,1)
m=m==null?g:B.b.p(J.a0(m))
if(m==null)m=""
o=o.h(p,2)
o=o==null?g:B.b.p(J.a0(o))
e.push(new C.jH(n,m,o==null?"":o))}}if(e.length===0)return g
w=h.guD()
t=G.fX(h.c)
o=h.e
o=o.length!==0?o:h.ht(D.zt)
n=h.ht(D.vy)
m=h.ht(D.cac)
l=h.ht(D.co3)
k=h.ht(D.cy3)
j=h.gS8()
i=h.f
return new C.DL(w,o,n,m,l,e,k,j,i.length!==0?i:h.ht(D.zc),t)},
cez(){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="caminho_sim",j="caminho_nao",i=m.z7(D.cNz),h=A.a([],x.l)
for(w=i.length,v=0;v<i.length;i.length===w||(0,A.L)(i),++v){u=i[v]
t=u.h(0,"pergunta")
if(t==null)t=u.h(0,"decisao")
if(t==null)t=u.h(0,"titulo")
s=t==null?l:B.b.p(J.a0(t))
if(s==null)s=""
if(s.length===0)continue
t=new C.bJX()
r=u.h(0,"sim")
if(r==null)r=u.h(0,k)
r=r==null?l:B.b.p(J.a0(r))
if((r==null?"":r).length===0)r="Segue"
else{r=u.h(0,"sim")
if(r==null)r=u.h(0,k)
r=r==null?l:B.b.p(J.a0(r))
if(r==null)r=""}q=u.h(0,"nao")
if(q==null)q=u.h(0,"n\xe3o")
if(q==null)q=u.h(0,j)
q=q==null?l:B.b.p(J.a0(q))
if((q==null?"":q).length===0)q="Para aqui"
else{q=u.h(0,"nao")
if(q==null)q=u.h(0,"n\xe3o")
if(q==null)q=u.h(0,j)
q=q==null?l:B.b.p(J.a0(q))
if(q==null)q=""}p=u.h(0,"resultado_sim")
p=t.$1(p==null?u.h(0,"resultadoSim"):p)
o=u.h(0,"resultado_nao")
h.push(new C.qi(s,r,q,p,t.$1(o==null?u.h(0,"resultadoNao"):o)))}if(h.length===0)return l
n=m.ht(D.cG6)
w=m.guD()
t=m.c
r=G.fX(t)
q=m.e
q=q.length!==0?q:m.ht(D.zt)
m.ht(D.vy)
if(n.length===0)G.fX(t)
t=m.ht(D.adX)
p=m.gS8()
o=m.f
return new C.up(w,q,h,t,p,o.length!==0?o:m.ht(D.zc),r)},
cgc(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3=this.z7(D.cPS),a4=A.a([],x.aq)
for(w=a3.length,v=x.f,u=x.j,t=x.s,s=x.N,r=x.z,q=x.v,p=0;p<a3.length;a3.length===w||(0,A.L)(a3),++p){o=a3[p]
n=o.h(0,"titulo")
if(n==null)n=o.h(0,"nome")
if(n==null)n=o.h(0,"topico")
m=n==null?a2:B.b.p(J.a0(n))
if(m==null)m=""
n=o.h(0,"resumo")
if(n==null)n=o.h(0,"texto")
if(n==null)n=o.h(0,"conteudo")
l=n==null?a2:B.b.p(J.a0(n))
if(l==null)l=""
if(m.length===0&&l.length===0)continue
k=o.h(0,"tabela")
j=a2
if(v.b(k)){i=J.cK(k,s,r)
h=C.a54(i.h(0,"colunas"))
n=A.a([],q)
for(g=J.af(C.dSS(i.h(0,"linhas")));g.t();){f=g.gC(g)
if(u.b(f)){e=A.a([],t)
for(d=J.af(f);d.t();){a0=d.gC(d)
a1=a0==null?a2:B.b.p(J.a0(a0))
e.push(a1==null?"":a1)}n.push(e)}}if(h.length!==0&&n.length!==0){g=i.h(0,"titulo")
g=g==null?a2:B.b.p(J.a0(g))
j=new A2.aKk(g==null?"":g,h,n)}}n=o.h(0,"palavra_chave")
if(n==null)n=o.h(0,"palavraChave")
if(n==null)n=o.h(0,"chave")
n=n==null?a2:B.b.p(J.a0(n))
if(n==null)n=""
g=o.h(0,"itens")
g=C.a54(g==null?o.h(0,"pontos"):g)
e=o.h(0,"nota")
if(e==null)e=o.h(0,"observacao")
e=e==null?a2:B.b.p(J.a0(e))
if(e==null)e=""
a4.push(new A2.hu(m,n,l,g,e,a2,C.a54(o.h(0,"destaques")),j,C.a54(o.h(0,"fluxo"))))}return a4},
b2i(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d="titulo",a0=null,a1="nome",a2="texto",a3="conteudo",a4=A.a([],x.k),a5=new C.bJY(a4),a6=e.d
if(a6==="conceituais"){w=x.s
a5.$2("Ideia central",A.a([e.ht(D.cFQ),e.ht(D.cxS)],w))
for(v=e.z7(D.cwn),u=v.length,t=0;t<v.length;v.length===u||(0,A.L)(v),++t){s=v[t]
r=s.h(0,d)
if(r==null)r=s.h(0,a1)
r=r==null?a0:B.b.p(J.a0(r))
if((r==null?"":r).length===0)r="Bloco"
else{r=s.h(0,d)
if(r==null)r=s.h(0,a1)
r=r==null?a0:B.b.p(J.a0(r))
if(r==null)r=""}q=s.h(0,a2)
if(q==null)q=s.h(0,a3)
q=q==null?a0:B.b.p(J.a0(q))
a5.$2(r,A.a([q==null?"":q],w))}p=e.y.h(0,"exemplo")
if(x.f.b(p)){o=J.cK(p,x.N,x.z)
v=C.vU(o.h(0,d))
u=o.h(0,a2)
a5.$2("Exemplo",A.a([v,C.vU(u==null?o.h(0,a3):u)],w))}else a5.$2("Exemplo",A.a([C.vU(p)],w))
v=A.a([],w)
for(u=e.z7(D.cTa),r=u.length,q=x.K,t=0;t<u.length;u.length===r||(0,A.L)(u),++t){n=u[t]
m=n.h(0,d)
if(m==null)m=n.h(0,"termo")
m=m==null?a0:B.b.p(J.a0(m))
if(m==null)m=""
l=n.h(0,a2)
if(l==null)l=n.h(0,"definicao")
l=l==null?a0:B.b.p(J.a0(l))
v.push(new A.X(A.a([m,l==null?"":l],w),new C.bK_(),q).a5(0,": "))}a5.$2("Termos",v)}if(a6==="palacio"){a6=x.s
a5.$2("O pal\xe1cio",A.a([e.ht(D.ccf)],a6))
k=e.z7(D.cEx)
for(j=0;j<k.length;){i=k[j]
w=i.h(0,a1)
if(w==null)w=i.h(0,"lugar")
if(w==null)w=i.h(0,"comodo")
if(w==null)w=i.h(0,d)
h=w==null?a0:B.b.p(J.a0(w))
if(h==null)h="";++j
w=""+j
w=h.length===0?"Parada "+w:w+". "+h
v=i.h(0,"imagem")
if(v==null)v=i.h(0,"cena")
v=v==null?a0:B.b.p(J.a0(v))
if(v==null)v=""
u=i.h(0,"associacao")
if(u==null)u=i.h(0,a2)
if(u==null)u=i.h(0,a3)
u=u==null?a0:B.b.p(J.a0(u))
if(u==null)u=""
r=i.h(0,"item")
if(r==null)r=i.h(0,"regra")
r=r==null?a0:B.b.p(J.a0(r))
a5.$2(w,A.a([v,u,r==null?"":r],a6))}a5.$2("Percurso de revis\xe3o",e.qQ(D.cNO))}if(a4.length===0)for(a6=e.y,a6=a6.gc3(a6),a6=a6.gT(a6),w=x.f,v=x.s,u=x.N,r=x.z;a6.t();){q=a6.gC(a6)
m=q.a
if(D.dT5.k(0,m))continue
m=A.a4(m,"_"," ")
l=A.V("^\\w",!0,!1,!1,!1)
h=A.e5H(m,l,new C.bK0(),0)
g=q.b
if(w.b(g)){f=J.cK(g,u,r)
q=f.h(0,d)
q=q==null?a0:B.b.p(J.a0(q))
if(q==null)q=""
m=f.h(0,a2)
if(m==null)m=f.h(0,a3)
if(m==null)m=f.h(0,"resumo")
m=m==null?a0:B.b.p(J.a0(m))
a5.$2(h,A.a([q,m==null?"":m],v))}else a5.$2(h,C.a54(g))}return a4},
gaq(){return this.e}}
C.P_.prototype={
q(d){return this.a},
$ibG:1}
C.bPt.prototype={
Wv(d,e,f){return this.cbq(d,e,f)},
cbq(a2,a3,a4){var w=0,v=A.m(x.fw),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Wv=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:f=B.b.p(a2).toLowerCase()
e=C.k0(a3)
d=C.k0(e)+":"+B.b.p(f).toLowerCase()
a0=$.enE.h(0,d)
if(!a4&&a0!=null&&new A.aF(Date.now(),0,!1).c6(a0.a).a<18e8){u=a0.b
w=1
break}t=4
q=A.a([],x.t)
p=0
case 7:w=9
return A.b(r.a4Y(f,e,!1,p,p+500-1),$async$Wv)
case 9:o=a6
J.ea(q,o)
if(J.al(o)<500){w=8
break}p+=500
if(p>6e4){w=8
break}w=7
break
case 8:j=q
j=new A.ab(j,new C.bPv(),A.a5(j).i("ab<1,my>")).bI(0,new C.bPw())
i=A.I(j,j.$ti.i("N.E"))
B.c.bi(i,C.eyK())
n=i
$.enE.n(0,d,new A.W(new A.aF(Date.now(),0,!1),n))
r.QL(d,n)
u=n
w=1
break
t=2
w=6
break
case 4:t=3
a1=s.pop()
m=A.a2(a1)
l=A.ak(a1)
w=10
return A.b(r.a36(d),$async$Wv)
case 10:g=a6
k=g
if(k!=null){u=k
w=1
break}if(a0!=null){u=a0.b
w=1
break}throw A.y(D.ba2)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Wv,v)},
Ed(d,e,f,g){return this.c1J(d,e,f,g)},
c1J(a1,a2,a3,a4){var w=0,v=A.m(x.fa),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$Ed=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:i=B.b.p(a1).toLowerCase()
h=C.k0(a3)
g=B.b.p(a4)
f=g.length!==0
e=f?A.n(h)+":id:"+g:C.k0(h)+":"+B.b.p(i).toLowerCase()+":"+a2
d=$.enD.h(0,e)
if(d!=null&&new A.aF(Date.now(),0,!1).c6(d.a).a<18e8){u=d.b
w=1
break}t=4
w=f?7:9
break
case 7:w=10
return A.b(r.a_g(g,h),$async$Ed)
case 10:g=a6
w=g==null?11:13
break
case 11:w=14
return A.b(r.SY(i,a2,h),$async$Ed)
case 14:w=12
break
case 13:a6=g
case 12:l=a6
w=8
break
case 9:w=15
return A.b(r.SY(i,a2,h),$async$Ed)
case 15:l=a6
case 8:q=l
if(q==null){u=null
w=1
break}p=C.bJU(q,!0)
$.enD.n(0,e,new A.W(new A.aF(Date.now(),0,!1),p))
r.QK(e,p)
u=p
w=1
break
t=2
w=6
break
case 4:t=3
a0=s.pop()
o=A.a2(a0)
n=A.ak(a0)
w=16
return A.b(r.a34(e),$async$Ed)
case 16:j=a6
m=j
if(m!=null){u=m
w=1
break}if(d!=null){u=d.b
w=1
break}throw A.y(D.ba1)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Ed,v)},
a4Y(d,e,f,g,h){return this.bLw(d,e,!1,g,h)},
bLw(d,e,f,g,h){var w=0,v=A.m(x.D),u,t,s
var $async$a4Y=A.i(function(i,j){if(i===1)return A.j(j,v)
for(;;)switch(w){case 0:t=$.b3().b
t===$&&A.e()
s=J
w=3
return A.b(t.a1("resumos_lei_seca_metodos").ar(0,"artigo_id, lei_slug, numero_canonico, metodo, titulo, aplicavel, motivo_nao_aplicavel, versao_padrao").a8("lei_slug",d).a8("metodo",e).cP(g,h).aw(0,B.dh),$async$a4Y)
case 3:u=s.du(j,x.P)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a4Y,v)},
SY(d,e,f){return this.bim(d,e,f)},
bim(d,e,f){var w=0,v=A.m(x.h),u,t,s
var $async$SY=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:s=$.b3().b
s===$&&A.e()
w=3
return A.b(s.a1("resumos_lei_seca_metodos").ar(0,y.q).a8("lei_slug",d).a8("metodo",f).a8("numero_canonico",e).c0(1).ec().aw(0,B.dh),$async$SY)
case 3:t=h
if(t==null){u=null
w=1
break}u=J.cK(t,x.N,x.z)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$SY,v)},
a_g(d,e){return this.bio(d,e)},
bio(d,e){var w=0,v=A.m(x.h),u,t,s
var $async$a_g=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:s=$.b3().b
s===$&&A.e()
w=3
return A.b(s.a1("resumos_lei_seca_metodos").ar(0,y.q).a8("artigo_id",d).a8("metodo",e).c0(1).ec().aw(0,B.dh),$async$a_g)
case 3:t=g
if(t==null){u=null
w=1
break}u=J.cK(t,x.N,x.z)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a_g,v)},
QL(d,e){return this.bxO(d,e)},
bxO(d,e){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$QL=A.i(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bi(),$async$QL)
case 6:s=g
r=A.a([],x.t)
for(n=e.length,m=0;m<e.length;e.length===n||(0,A.L)(e),++m){q=e[m]
J.b9(r,q.M2())}w=7
return A.b(s.aN("String","resumos_lei_seca_indice_v1:"+d,B.R.bn(r,null)),$async$QL)
case 7:u=1
w=5
break
case 3:u=2
k=t.pop()
p=A.a2(k)
o=A.ak(k)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$QL,v)},
a36(d){return this.bFI(d)},
bFI(d){var w=0,v=A.m(x.bA),u,t=2,s=[],r,q,p,o,n,m,l
var $async$a36=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bi(),$async$a36)
case 7:r=f
q=A.bh(J.t(r.a,"resumos_lei_seca_indice_v1:"+d))
if(q==null||q.length===0){u=null
w=1
break}o=J.fs(x.j.a(B.R.bx(0,q,null)),x.f)
o=A.eN(o,new C.bPu(),o.$ti.i("N.E"),x.i)
n=A.I(o,A.M(o).i("N.E"))
B.c.bi(n,C.eyK())
p=n
o=J.al(p)===0?null:p
u=o
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a36,v)},
QK(d,e){return this.bxL(d,e)},
bxL(d,e){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o
var $async$QK=A.i(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bi(),$async$QK)
case 6:s=g
w=7
return A.b(s.aN("String","resumos_lei_seca_artigo_v1:"+d,B.R.bn(e.M2(),null)),$async$QK)
case 7:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a2(o)
q=A.ak(o)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$QK,v)},
a34(d){return this.bFD(d)},
bFD(d){var w=0,v=A.m(x.fa),u,t=2,s=[],r,q,p,o,n,m
var $async$a34=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bi(),$async$a34)
case 7:r=f
q=A.bh(J.t(r.a,"resumos_lei_seca_artigo_v1:"+d))
if(q==null||q.length===0){u=null
w=1
break}p=J.cK(x.f.a(B.R.bx(0,q,null)),x.N,x.z)
o=C.bJU(p,!0)
u=o
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a34,v)}}
C.aeY.prototype={
J(){return new C.aZZ()}}
C.aZZ.prototype={
gak8(){var w=this.d
return w==null?this.d=C.k0(this.a.c):w},
gaQN(){var w=this.e
return w==null?this.e=!1:w},
a2(){this.a7()
this.a09()},
a09(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$a09=A.i(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(AV.Vp(),$async$a09)
case 7:q=a5
if(r.c==null||J.bA(q)){w=1
break}p=A.ar(x.N)
for(f=0;f<130;++f){o=D.agn[f]
J.b9(p,o.a)}n=p
m=A.a([],x.C)
for(p=J.af(q);p.t();){l=p.gC(p)
e=J.t(l,"slug")
e=e==null?null:B.b.p(J.a0(e))
if(e==null)e=""
k=e.toLowerCase()
e=J.t(l,"nome")
d=e==null?null:B.b.p(J.a0(e))
j=d==null?"":d
if(J.al(k)===0||J.al(j)===0||J.lN(n,k))continue
if(J.xV(k,"constituicao-"))continue
J.b9(n,k)
e=J.t(l,"sigla")
if(e==null)e=J.t(l,"abreviacao")
a0=e==null?null:B.b.p(J.a0(e))
i=a0==null?"":a0
e=J.al(i)===0?k.toUpperCase():i
a1=J.t(l,"categoria")
if(a1==null)a1=J.t(l,"tipo")
if(a1!=null)B.b.p(J.a0(a1))
J.b9(m,new C.cl(k,j,e))}if(J.al(m)!==0&&r.c!=null)r.l(new C.cNI(r,m))
t=2
w=6
break
case 4:t=3
a3=s.pop()
h=A.a2(a3)
g=A.ak(a3)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a09,v)},
m(){var w=this.f
if(w!=null){w.a4$=$.az()
w.X$=0}this.a_()},
aII(d){var w,v,u,t=d.toLowerCase()
for(w=0;w<27;++w){v="\xe0\xe1\xe2\xe3\xe4\xe5\xe8\xe9\xea\xeb\xec\xed\xee\xef\xf2\xf3\xf4\xf5\xf6\xf9\xfa\xfb\xfc\xe7\xf1\xfd\xff"[w]
u="aaaaaaeeeeiiiiooooouuuucnyy"[w]
t=A.a4(t,v,u)}return t},
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=C.HA(i.gak8()),f=i.aII(B.b.p(i.r)),e=A.a([],x.C),d=x.dd,a0=A.I(D.agn,d),a1=i.w
B.c.v(a0,a1==null?i.w=D.cAR:a1)
a1=a0.length
w=f.length===0
v=!w
u=0
for(;u<a0.length;a0.length===a1||(0,A.L)(a0),++u){t=a0[u]
if(v){s=i.aII(t.b+" "+t.c+" "+t.a)
s=A.df(s,f,0)}else s=!0
if(s)e.push(t)}r=!w||i.gaQN()?e:A.bQ(e,0,A.cu(10,"count",x.S),d).by(0)
d=x.p
a0=A.G(A.a([A.w(h,h,B.h,h,h,new A.u(g,h,h,A.r(2),h,h,B.l),h,18,h,h,h,h,h,3),B.N,D.baX],d),B.i,h,B.d,B.e,0,h)
a1=A.d("Resumos prontos de cada artigo em "+C.Am(i.gak8())+". Escolha a lei e toque no artigo.",h,h,h,h,h,B.hL,h,h,h)
v=A.a([],d)
for(s=x.O,u=0;u<8;++u){q=D.c8e[u]
p=i.d
p=q===(p==null?i.d=C.k0(i.a.c):p)?C.HA(q):B.x
o=new A.ao(999,999)
n=new A.ao(999,999)
m=C.exp(q)
l=i.d
m=A.an(m,q===(l==null?i.d=C.k0(i.a.c):l)?B.f:B.a3,h,h,h,15)
k=C.Am(q)
l=i.d
l=q===(l==null?i.d=C.k0(i.a.c):l)?B.f:B.a3
B.c.v(v,A.a([new A.h0(A.aG(!1,new A.aC(n,n,n,n),!0,new A.B(D.b6z,A.G(A.a([m,B.aY,A.d(k,h,h,h,h,h,new A.v(!0,l,h,h,h,h,12.5,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h,h)],d),B.i,h,B.d,B.F,0,h),h),h,!0,h,h,h,h,new A.z("resumos-lei-seca-formato-"+q,s),h,h,h,h,h,h,new C.cNN(i,q),h,h,h,h,h,h,h),B.T,!1,0,p,h,h,h,h,!0,B.h,B.H,new A.aC(o,o,o,o),h),B.N],d))}v=A.dp(A.G(v,B.i,h,B.d,B.e,0,h),h,B.E,h,h,h,h,!1,B.a9)
p=i.f
if(p==null)p=i.f=new A.cq(B.aZ,$.az())
p=A.a([a0,B.aa,a1,B.z,v,B.z,A.d2(h,B.t,!1,h,!0,B.u,h,A.d4(),p,h,h,h,h,h,2,A.er(h,new A.cf(4,A.r(14),B.bp),h,h,h,h,h,h,!0,new A.cf(4,A.r(14),B.bp),h,h,h,h,h,B.x,!0,h,h,h,h,new A.cf(4,A.r(14),new A.av(g,1,B.B,-1)),h,h,h,h,h,h,h,h,B.hn,"Buscar lei, por exemplo C\xf3digo Penal ou CDC",h,h,h,h,h,h,h,h,h,h,!0,!0,!1,h,Ar.vd,h,h,h,h,h,h,h,h,h,h,h,h,h),B.E,!0,h,h,!0,h,!1,h,B.aT,h,h,h,D.fho,h,h,h,h,h,1,h,h,!1,"\u2022",h,new C.cNO(i),h,h,h,!1,h,h,!1,h,!0,h,B.ao,h,h,h,h,h,h,h,h,h,h,h,Ai.lS,!0,B.ah,h,B.b0,h,h,h,h),B.z],d)
a0=r.length
if(a0===0)p.push(D.dn3)
else for(u=0;u<r.length;r.length===a0||(0,A.L)(r),++u){t=r[u]
a1=new A.ao(16,16)
v=new A.ao(16,16)
j=new A.av(B.a0,1,B.B,-1)
o=new A.ao(999,999)
o=A.w(h,A.d(t.c,h,h,h,h,h,Ay.oj,h,h,h),B.h,h,h,new A.u(g,h,h,new A.aC(o,o,o,o),h,h,B.l),h,h,h,h,T.fs,h,h,h)
n=A.d(t.b,h,h,h,h,h,Aa.UW,h,h,h)
m=i.d
B.c.v(p,A.a([new A.h0(A.aG(!1,h,!0,A.w(h,A.G(A.a([o,B.U,new A.aR(1,B.O,A.x(A.a([n,B.aP,A.d("Artigos em "+C.Am(m==null?i.d=C.k0(i.a.c):m),h,h,h,h,h,O.be,h,h,h)],d),B.n,h,B.d,B.e,0,B.j),h),V.pt],d),B.i,h,B.d,B.e,0,h),B.h,h,h,new A.u(h,h,new A.bs(j,j,j,j),new A.aC(v,v,v,v),h,h,B.l),h,h,h,h,B.b9,h,h,h),h,!0,h,h,h,h,new A.z("resumos-lei-seca-lei-"+t.a,s),h,h,h,h,h,h,new C.cNP(i,a2,t),h,h,h,h,h,h,h),B.T,!1,0,B.x,h,h,h,h,!0,B.a1,B.H,new A.aC(a1,a1,a1,a1),h),B.Z],d))}if(w&&!i.gaQN()&&e.length>r.length){d=g.j(0.6)
d=A.h7(h,h,h,h,h,h,h,h,h,g,h,B.kc,h,h,new A.bk(A.r(999),B.A),new A.av(d,1,B.B,-1),h,h,h,h)
p.push(A.f2(A.d("Ver todas as "+e.length+" leis",h,h,h,h,h,h,h,h,h),D.fmb,new C.cNQ(i),d))}return A.x(p,B.n,D.fgd,B.d,B.e,0,B.j)}}
C.RY.prototype={
J(){return new C.b0S(D.cAS,B.t)}}
C.b0S.prototype={
bwk(){var w,v,u=this,t=u.x,s=u.d
if(t===s)return
u.x=s
t=A.a([],x.s)
for(s=J.af(u.d);s.t();){w=s.gC(s)
v=w.c
t.push((G.fX(v)+" "+v+" "+w.e).toLowerCase())}u.y=t
u.z=J.c_(u.d,new C.cX8()).gD(0)},
gaLO(){var w=this.a.e
return w},
a2(){this.a7()
this.Dn()},
m(){var w=this.Q
if(w!=null){w.a4$=$.az()
w.X$=0}this.a_()},
SZ(d){return this.bmw(d)},
Dn(){return this.SZ(!1)},
bmw(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$SZ=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:r.l(new C.cX4(r))
t=4
o=r.gaLO()
n=r.a
w=7
return A.b(o.Wv(n.c.a,C.k0(n.d),d),$async$SZ)
case 7:q=f
if(r.c==null){w=1
break}r.l(new C.cX5(r,q))
t=2
w=6
break
case 4:t=3
l=s.pop()
o=A.a2(l)
if(o instanceof C.P_){p=o
if(r.c==null){w=1
break}r.l(new C.cX6(r,p))}else{if(r.c==null){w=1
break}r.l(new C.cX7(r))}w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$SZ,v)},
Zy(d){return this.bdt(d)},
bdt(d){var w=0,v=A.m(x.H),u=this,t
var $async$Zy=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.ag(t,!1).al(A.bo(new C.cX3(u,d),null,x.H)),$async$Zy)
case 2:return A.k(null,v)}})
return A.l($async$Zy,v)},
A(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null
a1.bwk()
w=B.b.p(a1.r).toLowerCase()
v=A.a([],x.T)
for(u=w.length!==0,t=0;t<J.al(a1.d);++t){if(u){s=a1.y[t]
s=A.df(s,w,0)}else s=!0
if(s)v.push(J.t(a1.d,t))}r=a1.z
u=H.dW(a3)?64:a2
s=H.dW(a3)?A.fi(a2,new C.cXb(a3)):a2
u=A.eY(a2,C.HA(C.k0(a1.a.d)),a2,a2,a2,B.f,a2,s,u,a2,A.d(C.Am(C.k0(a1.a.d))+", "+a1.a.c.b,a2,a2,a2,a2,a2,A0.AX,a2,a2,a2),a2)
s=x.p
q=A.a([],s)
if(!a1.e&&a1.f==null)q.push(A.d(J.bA(a1.d)?"Nenhum artigo publicado ainda":""+r+" de "+J.al(a1.d)+" artigos com resumo em "+C.Am(C.k0(a1.a.d)),D.ffE,a2,a2,a2,a2,B.hL,a2,a2,a2))
q.push(B.z)
p=a1.Q
if(p==null)p=a1.Q=new A.cq(B.aZ,$.az())
q.push(A.d2(a2,B.t,!1,a2,!0,B.u,a2,A.d4(),p,a2,a2,a2,a2,a2,2,A.er(a2,new A.cf(4,A.r(14),B.bp),a2,a2,a2,a2,a2,a2,!0,new A.cf(4,A.r(14),B.bp),a2,a2,a2,a2,a2,B.x,!0,a2,a2,a2,a2,new A.cf(4,A.r(14),new A.av(C.HA(C.k0(a1.a.d)),1,B.B,-1)),a2,a2,a2,a2,a2,a2,a2,a2,B.hn,"Buscar artigo, por exemplo 121 ou furto",a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,!0,!0,!1,a2,Ar.vd,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2),B.E,!0,a2,a2,!0,a2,!1,a2,B.aT,a2,a2,a2,D.fdy,a2,a2,a2,a2,a2,1,a2,a2,!1,"\u2022",a2,new C.cXc(a1),a2,a2,a2,!1,a2,a2,!1,a2,!0,a2,B.ao,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,Ai.lS,!0,B.ah,a2,B.b0,a2,a2,a2,a2))
q.push(B.a8)
if(a1.e)q.push(BL.uI)
else{p=a1.f
if(p!=null)q.push(a1.aDI(p,"resumos-lei-seca-erro",new C.cXd(a1)))
else if(J.bA(a1.d))q.push(a1.aDH("Nenhum resumo de "+C.Am(C.k0(a1.a.d))+" publicado ainda para "+a1.a.c.b+". Assim que a produ\xe7\xe3o publicar, ele aparece aqui, artigo por artigo.","resumos-lei-seca-vazio"))
else if(v.length===0)q.push(a1.aDH("Nenhum artigo com esse nome ou n\xfamero aqui.","resumos-lei-seca-busca-vazia"))
else{p=A.a([],s)
for(o=A.bQ(v,0,A.cu(a1.w,"count",x.S),x.i),n=o.$ti,o=new A.b8(o,o.gD(0),n.i("b8<at.E>")),m=x.O,n=n.i("at.E");o.t();){l=o.d
if(l==null)l=n.a(l)
k=new A.ao(16,16)
j=a1.a
i=j.c
h=l.c
g=l.a
f=new A.ao(16,16)
e=new A.av(B.a0,1,B.B,-1)
d=l.w
j=d?C.HA(C.k0(j.d)):B.a0
a0=new A.ao(999,999)
a0=A.w(a2,A.d(G.fX(h),a2,a2,a2,a2,a2,Ay.oj,a2,a2,a2),B.h,a2,a2,new A.u(j,a2,a2,new A.aC(a0,a0,a0,a0),a2,a2,B.l),a2,a2,a2,a2,T.fs,a2,a2,a2)
j=l.e
j=A.d(j.length===0?G.fX(h):j,a2,a2,a2,a2,a2,Aa.UW,a2,a2,a2)
if(d){d=a1.a
d=d.c.b+" \xb7 "+C.Am(C.k0(d.d))}else d="N\xe3o se aplica neste formato"
B.c.v(p,A.a([new A.h0(A.aG(!1,a2,!0,A.w(a2,A.G(A.a([a0,B.U,new A.aR(1,B.O,A.x(A.a([j,B.aP,A.d(d,a2,a2,a2,a2,a2,O.be,a2,a2,a2)],s),B.n,a2,B.d,B.e,0,B.j),a2),V.pt],s),B.i,a2,B.d,B.e,0,a2),B.h,a2,a2,new A.u(a2,a2,new A.bs(e,e,e,e),new A.aC(f,f,f,f),a2,a2,B.l),a2,a2,a2,a2,B.b9,a2,a2,a2),a2,!0,a2,a2,a2,a2,new A.z("resumos-lei-seca-artigo-"+i.a+"-"+h+"-"+g,m),a2,a2,a2,a2,a2,a2,new C.cXe(a1,l),a2,a2,a2,a2,a2,a2,a2),B.T,!1,0,B.x,a2,a2,a2,a2,!0,B.a1,B.H,new A.aC(k,k,k,k),a2),B.Z],s))}v=v.length
o=a1.w
if(v>o)p.push(A.f2(A.d("Mostrar mais artigos ("+(v-o)+" restantes)",a2,a2,a2,a2,a2,a2,a2,a2,a2),D.flt,new C.cXf(a1),a2))
B.c.v(q,p)}}return A.bB(u,B.L,A.by(!0,a2,A.a([A.aO(new A.b7(B.i8,A.x(q,B.as,a2,B.d,B.e,0,B.j),a2),a2,a2,a2)],s),a2,a2,Bc.Nn,a2,a2,B.C,!1),a2,a2,a2)},
aDI(d,e,f){var w,v,u=null,t=x.p,s=A.a([A.an(C.exp(C.k0(this.a.d)),B.a3.j(0.6),u,u,u,40),B.z,A.d(d,new A.z(e,x.O),u,u,u,u,D.axv,B.I,u,u)],t)
if(f!=null){w=C.HA(C.k0(this.a.d))
v=C.HA(C.k0(this.a.d)).j(0.6)
B.c.v(s,A.a([B.J,A.f2(B.cL,D.fnr,f,A.h7(u,u,u,u,u,u,u,u,u,w,u,B.kc,u,u,new A.bk(A.r(999),B.A),new A.av(v,1,B.B,-1),u,u,u,u))],t))}return new A.B(D.b7x,A.x(s,B.i,u,B.d,B.e,0,B.j),u)},
aDH(d,e){return this.aDI(d,e,null)}}
C.Se.prototype={
J(){return new C.aq1()}}
C.aq1.prototype={
a2(){var w,v=this
v.a7()
w=v.a.e
if(!w.w){v.d=w
v.e=!1}else if(w.Q){v.d=w
v.e=!1}else v.Dn()},
Dn(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Dn=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.l(new C.dfl(r))
t=4
o=r.a
n=o.f
w=7
return A.b(n.Ed(o.c.a,o.e.c,C.k0(o.d),r.a.e.a),$async$Dn)
case 7:q=e
if(r.c==null){w=1
break}r.l(new C.dfm(r,q))
t=2
w=6
break
case 4:t=3
l=s.pop()
o=A.a2(l)
if(o instanceof C.P_){p=o
if(r.c==null){w=1
break}r.l(new C.dfn(r,p))}else{if(r.c==null){w=1
break}r.l(new C.dfo(r))}w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Dn,v)},
A(d){var w,v,u,t,s,r,q=this,p=null
if(q.e){w=H.dW(d)?64:p
v=H.dW(d)?A.fi(p,new C.dfp(d)):p
u=C.HA(C.k0(q.a.d))
t=C.Am(C.k0(q.a.d))
s=q.a
return A.bB(A.eY(p,u,p,p,p,B.f,p,v,w,p,A.d(t+", "+s.c.b+" "+G.fX(s.e.c),p,p,p,p,p,A0.AX,p,p,p),p),B.L,D.aRG,p,p,p)}if(q.f!=null||q.d==null){w=q.a
v=w.c
w=C.k0(w.d)
u=G.fX(q.a.e.c)
t=q.a.e
s=t.e
t=s.length===0?G.fX(t.c):s
s=q.f
s=A.a([new A.W("Resumo ainda n\xe3o publicado",A.a([s==null?"Este artigo ainda n\xe3o tem resumo de "+C.Am(C.k0(q.a.d))+" publicado. Assim que a produ\xe7\xe3o publicar, ele aparece aqui.":s],x.s))],x.k)
r=q.f==null?p:q.gbR2()
return C.e8R("resumos-lei-seca-folha-vazia","",v.b,w,r,B.t,u,s,"",t)}w=q.d
w.toString
return new C.aBD(w,q.a.c.b,p)}}
C.aBD.prototype={
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
if(!m.w){w=m.d
v=m.c
u=G.fX(v)
t=m.e
v=t.length===0?G.fX(v):t
m=m.x
return C.e8R("resumos-lei-seca-nao-aplicavel","",o.d,w,n,B.t,u,A.a([new A.W("Este formato n\xe3o se aplica a este artigo",A.a([m.length===0?"A produ\xe7\xe3o marcou este artigo como n\xe3o aplic\xe1vel em "+C.Am(w)+".":m],x.s))],x.k),"",v)}w=m.d
switch(w){case"cornell":s=m.cex()
if(s!=null)return new C.J1(s,o.d,n)
break
case"feynman":s=m.cey()
if(s!=null)return new C.J3(s,o.d,n)
break
case"sq3r":s=m.ceA()
if(s!=null)return new C.Pl(s,o.d,n)
break
case"comparativas":s=m.cew()
if(s!=null)return new C.Pi(s,o.d,n)
break
case"fluxograma":s=m.cez()
if(s!=null)return new C.Er(s,o.d,n)
break
case"mapas":r=m.cgc()
if(r.length!==0){w=H.dW(d)?64:n
v=H.dW(d)?A.fi(n,new C.bo7(d)):n
u=o.d
t=m.c
w=A.eY(n,C.HA("mapas"),n,n,n,B.f,n,v,w,n,A.d("Mapas Mentais, "+u+" "+G.fX(t),n,n,n,n,n,A0.AX,n,n,n),n)
v=m.guD()
q=m.e
if(q.length===0)q=G.fX(t)
p=G.fX(t)
return A.bB(w,B.L,A.dp(A2.J4(m.ht(D.c8W),15,"Mapa Mental",m.b+"-"+t+"-mapas",n,u,!0,v,r,m.f,n,p,t,q),n,B.E,n,n,n,n,!1,B.C),n,n,n)}break}v=m.c
u=G.fX(v)
t=m.e
v=t.length===0?G.fX(v):t
t=m.ht(D.vy)
return C.e8R(n,m.f,o.d,w,n,m.r,u,m.b2i(),t,v)}}
C.aBB.prototype={
A(a0){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.d,i=C.HA(j),h=j==="feynman"||j==="fluxograma"?B.L:B.f,g=H.dW(a0)?64:k,f=H.dW(a0)?A.fi(k,new C.bo2(a0)):k,e=l.c,d=l.e
g=A.eY(k,i,k,k,k,h,k,f,g,k,A.d(C.Am(j)+", "+e+" "+d,k,k,k,k,k,A0.AX,k,k,k),k)
f=A.a4(d," ","-")
w=x.O
v=A.r(18)
u=A.ai(B.a0,1)
t=x.p
d=A.w(k,A.x(A.a([A.d(e.toUpperCase()+", "+d.toUpperCase(),k,k,k,k,k,A.ae(k,k,h.j(0.85),k,k,k,k,k,k,k,k,12,k,k,B.V,k,k,!0,k,1.2,k,k,k,k,k,k),k,k,k),B.ai,A.d(l.f,k,k,k,k,k,A.ae(k,k,h,k,k,k,k,k,k,k,k,26,k,k,B.e6,k,1.15,!0,k,k,k,k,k,k,k,k),k,k,k),B.aa,A.d(C.Am(j),k,k,k,k,k,A.ae(k,k,h.j(0.9),k,k,k,k,k,k,k,k,13,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],t),B.n,k,B.d,B.e,0,B.j),B.h,i,k,k,k,k,k,k,B.ao,k,k,1/0)
e=A.a([],t)
s=l.w
if(s.length!==0){r=A.r(14)
q=A.ai(B.a0,1)
B.c.v(e,A.a([A.w(k,A.x(A.a([D.eiS,B.ai,A.d(s,k,k,k,k,k,D.axA,k,k,k)],t),B.n,k,B.d,B.e,0,B.j),B.h,k,k,new A.u(M.jY,k,q,r,k,k,B.l),k,k,k,k,B.b9,k,k,1/0),B.J],t))}s=l.r
r=s.length
if(r===0){s=l.z
e.push(A.d("Conte\xfado ainda n\xe3o publicado para este artigo neste formato.",s==null?k:new A.z(s,w),k,k,k,k,D.axv,k,k,k))}else for(q=l.z,p=q==null,o=0;o<s.length;s.length===r||(0,A.L)(s),++o){n=s[o]
m=p?k:new A.z(q,w)
m=A.a([A.d(n.a,m,k,k,k,k,new A.v(!0,i,k,k,k,k,16,B.ak,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),B.M],t)
for(n=J.af(n.b);n.t();)B.c.v(m,A.a([A.d(n.gC(n),k,k,k,k,k,D.edQ,k,k,k),B.M],t))
m.push(B.M)
B.c.v(e,m)}s=l.x
if(s.length!==0){r=A.r(14)
q=A.ai(D.aZR,1)
p=A.a([D.eqV,B.M],t)
for(n=s.length,o=0;o<s.length;s.length===n||(0,A.L)(s),++o)B.c.v(p,A.a([A.d(s[o],k,k,k,k,k,D.axA,k,k,k),B.ai],t))
B.c.v(e,A.a([A.w(k,A.x(p,B.n,k,B.d,B.e,0,B.j),B.h,k,k,new A.u(Aj.ZZ,k,q,r,k,k,B.l),k,k,k,k,B.b9,k,k,1/0),B.J],t))}s=l.y
if(s.length!==0){r=i.j(0.14)
q=A.r(14)
p=A.ai(i.j(0.5),1)
e.push(A.w(k,A.x(A.a([A.d("FRASE PARA GUARDAR",k,k,k,k,k,A.ae(k,k,i,k,k,k,k,k,k,k,k,11,k,k,B.V,k,k,!0,k,1.1,k,k,k,k,k,k),k,k,k),B.ai,A.d(s,k,k,k,k,k,D.e4R,k,k,k)],t),B.n,k,B.d,B.e,0,B.j),B.h,k,k,new A.u(r,k,p,q,k,k,B.l),k,k,k,k,B.b9,k,k,1/0))}s=l.Q
if(s!=null){r=i.j(0.6)
B.c.v(e,A.a([B.J,A.f2(B.cL,D.fgP,s,A.h7(k,k,k,k,k,k,k,k,k,i,k,B.kc,k,k,new A.bk(A.r(999),B.A),new A.av(r,1,B.B,-1),k,k,k,k))],t))}return A.bB(g,B.L,A.dp(A.aO(new A.b7(B.i8,A.w(k,A.x(A.a([d,new A.B(B.ao,A.x(e,B.n,k,B.d,B.e,0,B.j),k)],t),B.n,k,B.d,B.e,0,B.j),B.a1,k,k,new A.u(B.x,k,u,v,k,k,B.l),k,k,new A.z("resumos-lei-seca-folha-"+j+"-"+f,w),k,k,k,k,k),k),k,k,k),k,B.E,k,B.af,k,k,!1,B.C),k,k,k)},
gaq(){return this.f}}
C.cl.prototype={}
C.DO.prototype={
ged(){var w=this.z
return w==null?"Art. "+this.a+"\xba":w},
gaq(){return this.b}}
C.jH.prototype={}
C.DL.prototype={
ged(){var w=this.y
return w==null?"Art. "+this.a+"\xba":w},
gaq(){return this.b}}
C.aIp.prototype={
A(d){var w,v,u,t,s=A.a([],x.I)
for(w=0;w<5;++w){v=D.Ra[w]
u=v.a
t=v.z
if(t==null)t="Art. "+u+"\xba"
s.push(new A.aK(u,t,v.b))}return C.erJ("sq3r-codigo-penal-secao","sq3r-cp-exportar-pdf-todos",B.fa,"Explorar, Perguntar, Ler, Recitar e Revisar",new C.bM0(d),new C.bM1(d),"sq3r-cp-artigo",s)}}
C.aIl.prototype={
A(d){var w,v,u,t,s=A.a([],x.I)
for(w=0;w<5;++w){v=D.PR[w]
u=v.a
t=v.y
if(t==null)t="Art. "+u+"\xba"
s.push(new A.aK(u,t,v.b))}return C.erJ("comparativas-codigo-penal-secao","comparativas-cp-exportar-pdf-todos",B.ns,"Tabela lado a lado para n\xe3o confundir",new C.bLP(d),new C.bLQ(d),"comparativas-cp-artigo",s)}}
C.aZY.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=x.O,h=k.d,g=x.p,f=A.a([A.G(A.a([A.w(j,j,B.h,j,j,new A.u(h,j,j,A.r(2),j,j,B.l),j,18,j,j,j,j,j,3),B.N,D.E8,K.di(D.pr,new A.z(k.w,i),D.q6,k.r,A.c7(h,j,j,j,j,B.f,j,B.kc,B.e4,j,new A.bk(A.r(999),B.A),j,j,B.q0))],g),B.i,j,B.d,B.e,0,j),B.z],g)
for(w=k.f,v=w.length,u=k.x+"-",t=k.e,s=0;s<w.length;w.length===v||(0,A.L)(w),++s){r={}
q=w[s]
r.a=null
p=q.a
r.a=p
o=new A.ao(16,16)
n=new A.ao(16,16)
m=new A.av(B.a0,1,B.B,-1)
l=new A.ao(999,999)
B.c.v(f,A.a([new A.h0(A.aG(!1,j,!0,A.w(j,A.G(A.a([A.w(j,A.d(q.b,j,j,j,j,j,Ae.fi,j,j,j),B.h,j,j,new A.u(h,j,j,new A.aC(l,l,l,l),j,j,B.l),j,j,j,j,T.fs,j,j,j),B.U,new A.aR(1,B.O,A.x(A.a([A.d(q.c,j,j,j,j,j,B.mX,j,j,j),B.aP,A.d(t,j,j,j,j,j,O.be,j,j,j)],g),B.n,j,B.d,B.e,0,B.j),j),V.pt],g),B.i,j,B.d,B.e,0,j),B.h,j,j,new A.u(j,j,new A.bs(m,m,m,m),new A.aC(n,n,n,n),j,j,B.l),j,j,j,j,B.b9,j,j,j),j,!0,j,j,j,j,new A.z(u+p,i),j,j,j,j,j,j,new C.cNH(r,k),j,j,j,j,j,j,j),B.T,!1,0,B.x,j,j,j,j,!0,B.a1,B.H,new A.aC(o,o,o,o),j),B.Z],g))}return A.x(f,B.n,new A.z(k.c,i),B.d,B.e,0,B.j)}}
C.Pl.prototype={
A(d){var w=this,v=w.c,u=""+v.a,t=w.d,s=v.ged(),r=v.ged()
return C.eqN("sq3r-cp-exportar-pdf-"+u,"sq3r-cp-folha-"+u,B.fa,D.aXG,B.p_,A.a([w.akL(1,"Explorar",A.a([v.d],x.s)),w.akM(2,"Perguntar",v.e,!0),w.akL(3,"Ler",v.f),w.akM(4,"Recitar sem olhar",v.r,!0),w.akL(5,"Revisar",v.w),C.esK(v.x),B.a8,C.esJ(v.y,B.p_,M.jY,B.a0)],x.p),t,new C.bo8(w,d),r,"SQ3R, Explorar, Perguntar, Ler, Recitar e Revisar",v.c,v.b,"SQ3R, "+t+" "+s)},
akM(d,e,f,g){var w,v,u=null,t=x.p,s=A.a([],t)
for(w=0;w<f.length;++w){v=g?""+(w+1)+". "+f[w]:f[w]
s.push(new A.B(B.bi,A.G(A.a([A.w(u,u,B.h,u,u,new A.u(B.fa,u,u,u,u,u,B.ac),u,7,u,F.nG,u,u,u,7),B.ag,new A.aR(1,B.O,A.d(v,u,u,u,u,u,D.q1,u,u,u),u)],t),B.n,u,B.d,B.e,0,u),u))}return new A.B(B.fP,C.b5H(B.a0,M.jY,B.p_,s,""+d+". "+e),u)},
akL(d,e,f){return this.akM(d,e,f,!1)}}
C.Pi.prototype={
A(d){var w=this,v=null,u=w.c,t=""+u.a,s=w.d,r=u.ged(),q=u.ged(),p=x.p
return C.eqN("comparativas-cp-exportar-pdf-"+t,"comparativas-cp-folha-"+t,B.ns,D.Z6,F.u7,A.a([w.bR3(),B.a8,C.b5H(B.a0,M.jY,F.u7,A.a([A.d(u.r,v,v,v,v,v,D.q1,v,v,v)],p),"Conclus\xe3o da compara\xe7\xe3o"),B.a8,C.esK(u.w),B.a8,C.esJ(u.x,F.u7,M.jY,B.a0)],p),s,new C.bo1(w,d),q,"Tabela comparativa, lado a lado para n\xe3o confundir",u.c,u.b,"Comparativas, "+s+" "+r)},
bR3(){var w,v,u,t,s=null,r=new C.bo0(),q=this.c,p=A.ai(B.a0,1),o=A.r(14),n=x.p,m=A.a([A.G(A.a([A.a1(r.$4$cabecalho$corTexto$fundo(q.d,!0,B.f,B.ns),1),A.a1(r.$4$cabecalho$corTexto$fundo(q.e,!0,B.f,D.Z6),1)],n),B.n,s,B.d,B.e,0,s)],n)
for(w=q.f,v=w.length,u=0;u<w.length;w.length===v||(0,A.L)(w),++u){t=w[u]
B.c.v(m,A.a([r.$3$cabecalho$fundo(t.a.toUpperCase(),!0,M.jY),A.G(A.a([new A.aR(1,B.O,r.$1(t.b),s),new A.aR(1,B.O,r.$2$fundo(t.c,F.xy),s)],n),B.n,s,B.d,B.e,0,s)],n))}return A.w(s,A.x(m,B.i,s,B.d,B.e,0,B.j),B.a1,s,s,new A.u(s,s,p,o,s,s,B.l),s,s,new A.z("comparativas-cp-tabela-"+q.a,x.O),s,s,s,s,s)}}
C.aS3.prototype={
A(d){var w=this,v=null,u=H.dW(d)?64:v,t=H.dW(d)?A.fi(v,new C.cl2(d)):v,s=A.d(w.r,v,v,v,v,v,F.Vf,v,v,v),r=x.O,q=w.f,p=x.p
s=A.eY(A.a([new A.B(A3.iM,K.di(D.pr,new A.z(w.w,r),D.q6,w.x,A.c7(B.x,v,v,v,v,q,v,B.kc,B.e4,v,new A.bk(A.r(999),B.A),v,v,A1.n_)),v)],p),w.e,v,v,v,B.f,v,t,u,v,s,v)
u=A.r(18)
t=A.w(v,A.x(A.a([A.d(w.ax.toUpperCase()+", "+w.y.toUpperCase(),v,v,v,v,v,B.UP,v,v,v),B.ai,A.d(w.z,v,v,v,v,v,R.Jc,v,v,v),B.aa,A.d(w.Q,v,v,v,v,v,B.B0,v,v,v)],p),B.n,v,B.d,B.e,0,B.j),B.h,w.d,v,v,v,v,v,v,B.ao,v,v,1/0)
q=A.a([C.b5H(B.a0,M.jY,q,A.a([A.d(w.as,v,v,v,v,v,D.US,v,v,v)],p),"Texto da lei"),B.a8],p)
B.c.v(q,w.at)
return A.bB(s,B.L,A.dp(A.aO(new A.b7(B.i8,A.w(v,A.x(A.a([t,new A.B(B.ao,A.x(q,B.n,v,B.d,B.e,0,B.j),v)],p),B.n,v,B.d,B.e,0,B.j),B.a1,v,v,new A.u(B.x,v,v,u,D.R5,v,B.l),v,v,new A.z(w.c,r),v,v,v,v,v),v),v,v,v),v,B.E,v,B.af,v,v,!1,B.C),v,v,v)},
gaq(){return this.z}}
C.akR.prototype={
DZ(d,e,f,g,h,i,j,k){var w,v,u,t,s,r
for(w=C.f20(e,k),v=w.length,u=this.c,t=!0,s=0;s<w.length;w.length===v||(0,A.L)(w),++s,t=!1){r=w[s]
u.push(new A.pE([r,f,g,h,i,t?j:0]))}},
kU(d,e,f,g,h,i,j){return this.DZ(0,e,f,g,h,i,j,88)}}
C.axL.prototype={
A(d){var w=A.ad(d,B.bz,x.w).w,v=this.d.re()>0.45?B.ul:B.f
return A.cR(this.c,new C.bd_(this,w.r.b+10+0,new C.bcZ(),v),null,null)}}
var z=a.updateTypes(["a3<~>()","C(hT)","~()","UP(A)","C(b2<c,fD>)","C(my)","hT?(b2<c,fD>)","C(z8)","Er(A)","nH(A)","C(fD)","p(lp,lp)","c(hT)","K<lO>(@)","K<K7>(T?,c,c)","lp(b2<c,p>)","p(p,lO)","S<c,@>(lp)","S<c,@>(lb)","TY(A)","a3<K<hT>>()","S<c,@>(hT)","h(K<K7>)","a2t(A)","p(p,lp)","~(c)","~(tr)","C(lb)","p(p,lb)","p(my,my)","C(Co)","a3<lO?>()","J1(A)","J3(A)","C(lp)","ii(A,~(~()))","C(up)","my(S<c,@>)","p(p,pA)","my(S<@,@>)","RY(A)","Se(A)","Pl(A)","Pi(A)","lp(S<c,@>)","a2s(A)"])
C.cYm.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.cYn.prototype={
$1(d){var w=this.a
return w.l(new C.cYl(w,d))},
$S:2}
C.cYl.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cYo.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cYk())},
$S:0}
C.cYk.prototype={
$0(){},
$S:0}
C.c7b.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=e.b
m=isFinite(m)?m:64
w=e.d
w=isFinite(w)?w:92
v=m<52||w<66
u=this.a
t=u.a
s=A.aI(t,B.f,0.18)
s.toString
r=A.aI(t,B.D,0.62)
r.toString
r=A.a([s,t,r],x.Y)
t=A.cD(n,n,n,new C.aSl(t,n),B.ay)
s=v?-8:-12
q=v?8:16
p=u.b
o=v?34:52
s=A.ba(q,A.an(p,B.f.j(0.16),n,n,n,o),n,n,n,s,n,n)
q=v?8:14
q=A.aO(new A.B(new A.P(0,0,0,q),A.an(p,B.f,n,n,n,v?24:34),n),n,n,n)
p=B.f.j(0.92)
return new A.cd(new A.u(n,n,n,n,n,new A.b1(B.aN,B.b5,B.P,r,B.GA,n),B.l),B.ax,new A.aL(B.Q,n,B.bL,B.u,A.a([t,s,q,A.ba(6,A.d(u.c,n,1,B.y,n,n,A.ae(n,n,p,n,n,n,n,n,n,n,n,v?7.5:9,n,n,B.V,n,n,!0,n,1.1,n,n,n,n,n,n),B.I,n,n),n,n,6,6,n,n)],x.p),n),D.fdW)},
$S:1693}
C.cda.prototype={
$0(){return A.ag(this.a,!1).aK(!1)},
$S:0}
C.cdb.prototype={
$0(){return A.ag(this.a,!1).aK(!0)},
$S:0}
C.coF.prototype={
$0(){var w=this.a
w.e=!0
w.f=!1},
$S:0}
C.coG.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.coH.prototype={
$0(){var w=this.a
w.e=!1
w.f=!0},
$S:0}
C.coJ.prototype={
$1(d){var w=A.eV(J.c_(this.a.d,new C.coI(d)))
if(w!=null)A.ag(this.b,!1).aK(w)},
$S:z+26}
C.coI.prototype={
$1(d){return C.Dm(d)===this.a.b},
$S:z+1}
C.bgK.prototype={
$1(d){return d.length!==0},
$S:1}
C.bmx.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p=A.a([],x.ev)
if(x.j.b(d))for(w=J.af(d),v=x.f;w.t();){u=w.gC(w)
if(v.b(u)){t=J.Q(u)
s=t.h(u,e)
r=s==null?null:B.b.p(J.a0(s))
if(r==null)r=""
t=t.h(u,f)
q=t==null?null:B.b.p(J.a0(t))
if(q==null)q=""
if(r.length!==0||q.length!==0)p.push(new C.K7(r,q))}}return p},
$S:z+14}
C.dVY.prototype={
$1(d){return new C.lp(d.a,d.b)},
$S:z+15}
C.dVZ.prototype={
$2(d,e){return B.b.ad(d.a,e.a)},
$S:z+11}
C.dYd.prototype={
$1(d){return d.a.length!==0&&d.b>0},
$S:z+34}
C.dYe.prototype={
$2(d,e){return B.b.ad(d.a,e.a)},
$S:z+11}
C.dXQ.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
C.ctk.prototype={
$0(){var w,v=this,u=v.a,t=v.b,s=t==null
if((s?null:t.c)!==!0)if(u.d===D.Bv)w=J.iR(v.c,new C.ctj(u))||v.d.k(0,u.a.c.a)
else w=!1
else w=!0
u.r=w
u.at=(s?null:t.b)===!0},
$S:0}
C.ctj.prototype={
$1(d){return E.iQ(J.t(d,"id"))===this.a.a.c.a},
$S:19}
C.ctl.prototype={
$1(d){var w=J.Q(d),v=this.a
return E.iQ(w.h(d,"id"))===v.a.c.a&&C.kj(E.iQ(w.h(d,"metodo")))===C.kj(v.d.b)},
$S:19}
C.ct8.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.ct9.prototype={
$1(d){return E.iQ(J.t(d,"id"))===this.a.a.c.a},
$S:19}
C.ct7.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.ctA.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.ctB.prototype={
$0(){var w=this.a,v=this.b,u=v==null
w.r=(u?null:v.c)===!0
w.at=(u?null:v.b)===!0},
$S:0}
C.ctm.prototype={
$0(){var w=this.a
w.as=this.b
w.x=!1},
$S:0}
C.ctn.prototype={
$0(){var w=this.a
w.as=this.b
w.y=w.x=!1},
$S:0}
C.cto.prototype={
$0(){var w=this.a,v=w.x=!1,u=w.as
w.y=u.a==null?u.b==null:v},
$S:0}
C.cts.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=null},
$S:0}
C.ctt.prototype={
$0(){var w=this,v=w.a,u=w.b,t=u===D.tw?C.e7W(w.c):v.as.a
v.as=new C.Z3(t,u===D.tx?C.e8z(w.c):v.as.b)
v.y=!1},
$S:0}
C.ctu.prototype={
$0(){var w=this.b
w=w instanceof C.J9?w.a:y.Y
return this.a.Q=w},
$S:0}
C.ctv.prototype={
$0(){return this.a.z=null},
$S:0}
C.ctq.prototype={
$0(){return this.a.w=!0},
$S:0}
C.ctr.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.ctp(w))},
$S:12}
C.ctp.prototype={
$0(){return this.a.w=!1},
$S:0}
C.cti.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=r.geZ()
q=q==null?s:q.a
w=this.b
v=q===w
u=v&&r.r
q=A.c7(B.an,s,s,s,s,B.f,s,An.wh,s,s,new A.bk(A.r(14),B.A),s,s,s)
t=A.an(u?B.nO:B.du,s,s,s,s,s)
return new A.aa(1/0,s,K.di(t,D.ffC,A.d(u?"Pausar \xe1udio":"Ouvir resumo",s,s,s,s,s,s,s,s,s),new C.cth(v,r,w,this.c),q),s)},
$S:625}
C.cth.prototype={
$0(){var w=0,v=A.m(x.H),u,t=this,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=t.a?3:4
break
case 3:w=5
return A.b(t.b.kt(),$async$$0)
case 5:w=1
break
case 4:s=t.d
w=6
return A.b(t.b.kH(A.a([BN.p4(null,null,null,B.an,BO.fg,null,null,!1,null,null,BF.eL,t.c,!1,!0,null,null,null,s.b+" \xb7 "+s.c,B.em,s.gaq(),B.el,null,A.ll(s.x))],x.gU)),$async$$0)
case 6:case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:3}
C.ctz.prototype={
$0(){return this.b.a69(this.a.a)},
$S:0}
C.ctx.prototype={
$0(){var w=this.b==="Cornell"?D.tw:D.tx
return this.a.Cy(w)},
$S:0}
C.cty.prototype={
$0(){var w=this.a
w.l(new C.ctw(w))
w.vy()},
$S:0}
C.ctw.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
C.ctE.prototype={
$1(d){var w=d.c
return w!=null&&w.length!==0},
$S:313}
C.ctF.prototype={
$1(d){return d.a===this.a.e},
$S:313}
C.ctG.prototype={
$1(d){return d.a===this.a},
$S:313}
C.ctH.prototype={
$0(){var w=this.b
return w.l(new C.ctD(this.a,w))},
$S:0}
C.ctD.prototype={
$0(){return this.b.e=this.a.a},
$S:0}
C.ctI.prototype={
$3(d,e,f){var w=null,v=A.r(16),u=A.ai(B.d1,1),t=A.ai(B.an,1),s=x.p
return A.w(w,A.x(A.a([A.G(A.a([A.w(w,A.aO(A.d(""+d,w,w,w,w,w,D.ebt,w,w,w),w,w,w),B.h,w,w,new A.u(w,w,t,w,w,w,B.ac),w,28,w,w,w,w,w,28),B.N,A.d(e,w,w,w,w,w,D.e3g,w,w,w)],s),B.i,w,B.d,B.e,0,w),B.z,f],s),B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.u(w,w,u,v,w,w,B.l),w,w,w,B.ch,B.af,w,w,w)},
$S:1695}
C.ctK.prototype={
$1(d){var w=null
return A.d(d,w,w,w,w,w,A.ae(w,w,B.es,w,w,w,w,w,w,w,w,14*this.a.f,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w)},
$S:119}
C.ctJ.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([],n)
for(w=d.length,v=this.a,u=0;u<d.length;d.length===w||(0,A.L)(d),++u){t=d[u]
s=new A.ao(12,12)
r=new A.av(B.d1,1,B.B,-1)
q=14*v.f
p=A.d(t.a,o,o,o,o,o,new A.v(!0,U.fN,o,o,o,o,q,B.q,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o)
B.c.v(m,A.a([A.w(o,A.x(A.a([p,B.aa,A.d(t.b,o,o,o,o,o,new A.v(!0,B.a6,o,o,o,o,q,o,o,o,o,o,1.6,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o)],n),B.n,o,B.d,B.e,0,B.j),B.h,o,o,new A.u(o,o,new A.bs(r,r,r,r),new A.aC(s,s,s,s),o,o,B.l),o,o,o,o,B.bf,o,o,1/0),B.z],n))}return A.x(m,B.i,o,B.d,B.e,0,B.j)},
$S:z+22}
C.ctf.prototype={
$1(d){var w,v=A.V("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
v=A.a4(d,v,"")
w=A.V("\\[([^\\]]+)\\]\\([^)]*\\)",!0,!1,!1,!1)
v=A.a4(v,w,"$1")
w=A.V("[*_`>]",!0,!1,!1,!1)
return B.b.p(A.a4(v,w,""))},
$S:6}
C.ctg.prototype={
$1(d){return this.a.push(new A.W(B.b.p(d),new A.eC("")))},
$S:2}
C.ctL.prototype={
$1(d){return d.a},
$S:1696}
C.ctC.prototype={
$2$cabecalho(d,e){var w=null,v=e?12:13.5,u=this.a.f,t=e?A_.qy:B.es
return new A.B(B.bf,A.d(d,w,w,w,w,w,A.ae(w,w,t,w,w,w,w,w,w,w,w,v*u,w,w,B.q,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w),w)},
$1(d){return this.$2$cabecalho(d,!1)},
$S:320}
C.ctc.prototype={
$0(){var w=this.a
w.l(new C.ctb(w))},
$S:0}
C.ctb.prototype={
$0(){var w=this.a
return w.f=B.k.K(w.f-0.1,0.9,1.6)},
$S:0}
C.ctd.prototype={
$0(){var w=this.a
w.l(new C.cta(w))},
$S:0}
C.cta.prototype={
$0(){var w=this.a
return w.f=B.k.K(w.f+0.1,0.9,1.6)},
$S:0}
C.cte.prototype={
$0(){var w=$.t5(),v=this.a,u=v.aOU()
return w.hD(0,X.tP(null,null,v.a.c.gaq(),u))},
$S:0}
C.cFO.prototype={
$0(){var w=this.a
return w.l(new C.cFN(w))},
$S:0}
C.cFN.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
C.c02.prototype={
$2(d,e){var w=null
if(d.length!==0)this.a.push(A.bE(w,w,w,w,w,w,w,w,w,e,d))},
$S:1697}
C.c04.prototype={
$2(d,e){var w=null,v=e.b
v=isFinite(v)?v:A.ad(d,B.Y,x.w).w.a.a-40
return A.dU(A.r(16),A.i_(this.a,B.v,B.m.K(B.k.a6(v*A.ad(d,B.f9,x.w).w.b),320,1600),new C.c03(),B.b2,!1,w,w,w,w,this.b.b[1],B.cl,v),B.a1,w)},
$S:1698}
C.c03.prototype={
$3(d,e,f){return B.ba},
$S:66}
C.c05.prototype={
$1(d){return B.b.p(d)},
$S:6}
C.c06.prototype={
$1(d){var w=A.V("^:?-{3,}:?$",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
C.c07.prototype={
$2(d,e){var w=J.Q(e)
return w.gD(e)>d?w.gD(e):d},
$S:579}
C.c08.prototype={
$1(d){return J.E(d.a,D.aAo)},
$S:437}
C.c09.prototype={
$2(d,e){var w=this,v=null,u=w.c,t=A.d(w.b,v,v,v,v,v,u.pM(B.an,B.q),v,v,v)
if(e.b>=600)return A.G(A.a([new A.aa(170,v,t,v),B.U,A.a1(A.eP(A.bE(w.a.Dm(w.d,u),v,v,v,v,v,v,v,v,v,v),v,v,v,v,v),1)],x.p),B.n,v,B.d,B.e,0,v)
return A.x(A.a([t,B.cu,A.eP(A.bE(w.a.Dm(w.d,u),v,v,v,v,v,v,v,v,v,v),v,v,v,v,v)],x.p),B.n,v,B.d,B.e,0,B.j)},
$S:134}
C.dGy.prototype={
$2(d,e){return d+e.b},
$S:z+24}
C.dGz.prototype={
$2(d,e){return d+e.c.length},
$S:z+16}
C.dG5.prototype={
$1(d){return J.cK(d,x.N,x.z)},
$S:46}
C.dFL.prototype={
$1(d){return AB.G_},
$S:z+13}
C.dFM.prototype={
$1(d){return B.r},
$S:1699}
C.dFN.prototype={
$0(){var w,v,u=this.a,t=u.f=this.b
if(J.bA(u.d)){u.a.toString
w=J.bT(t)}else w=!1
if(w){w=A.a([],x.x)
for(t=J.af(t);t.t();){v=t.gC(t)
w.push(new C.lp(v.a,v.b))}u.d=w
u.ch=u.Q=!1}},
$S:0}
C.dFO.prototype={
$0(){var w=this,v=w.a
v.r=w.b
v.w=w.c
v.y=w.d
v.go=w.e},
$S:0}
C.dGh.prototype={
$0(){var w=this,v=w.a
v.r=w.b
v.w=w.c
v.y=w.d
v.go=w.e},
$S:0}
C.dFT.prototype={
$1(d){return d.b.b},
$S:z+4}
C.dFU.prototype={
$1(d){return C.Al(d.a)},
$S:z+6}
C.dFV.prototype={
$1(d){var w=d.a
return w.length===0?C.Dm(d):w},
$S:z+12}
C.dG0.prototype={
$1(d){return d.b.c},
$S:z+4}
C.dG1.prototype={
$1(d){return C.Al(d.a)},
$S:z+6}
C.dG2.prototype={
$1(d){var w=d.a
return w.length===0?C.Dm(d):w},
$S:z+12}
C.dG_.prototype={
$1(d){return E.dD(d.b)===this.a&&E.dD(d.c)===this.b},
$S:z+1}
C.dFR.prototype={
$1(d){return E.dD(d.b)===this.a},
$S:z+1}
C.dFS.prototype={
$1(d){return E.dD(d.b)===this.a&&E.dD(d.c)===this.b},
$S:z+1}
C.dFF.prototype={
$1(d){return d!=null&&B.b.p(d).length!==0},
$S:150}
C.dGx.prototype={
$0(){var w,v,u=this.a,t=u.a,s=t.at,r=t.ax
t=r==null?t.as:r
r=u.x.length
w=r===1
v=w?"":"s"
w=w?"":"s"
u.ay="0 resumos exatos do artigo "+A.n(s)+" de "+A.n(t)+". "+r+" resultado"+v+" relacionado"+w+" abaixo."},
$S:0}
C.dFH.prototype={
$0(){var w=this.a
w.d=this.b
w.Q=!1},
$S:0}
C.dFI.prototype={
$0(){var w=this.a
w.d=this.b
w.ch=w.Q=!1},
$S:0}
C.dFJ.prototype={
$1(d){return d.aJ()},
$S:z+17}
C.dFK.prototype={
$0(){var w=this.a
w.Q=!1
w.ch=J.bA(w.d)
J.bT(w.d)},
$S:0}
C.dF9.prototype={
$0(){var w=this.a
w.z=this.b
w.e=D.adm
w.cx=""
w.fy="todos"
w.Q=!0
w.ch=!1},
$S:0}
C.dFa.prototype={
$0(){var w,v,u,t,s=this.a,r=this.b
if(r==null){r=A.a([],x.b)
for(w=this.c.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.L)(w),++u){t=w[u]
r.push(new E.lb(t.a,null,t.b))}}s.e=r
s.Q=!1},
$S:0}
C.dFb.prototype={
$0(){var w=this.a
w.e=this.b
w.ch=w.Q=!1},
$S:0}
C.dFc.prototype={
$1(d){return d.aJ()},
$S:z+18}
C.dFd.prototype={
$0(){var w=this.a
w.Q=!1
w.ch=J.bA(w.e)
J.bT(w.e)},
$S:0}
C.dG3.prototype={
$0(){var w=this.a
w.z=null
w.cx=""
w.fy="todos"
w.x=D.G3
w.Q=w.ch=!1},
$S:0}
C.dFB.prototype={
$0(){return this.a.cx=this.b},
$S:0}
C.dFC.prototype={
$0(){var w=this.a
w.x=D.G3
w.as=!1},
$S:0}
C.dFD.prototype={
$0(){return this.a.as=!0},
$S:0}
C.dFE.prototype={
$0(){this.a.I6(this.b)},
$S:0}
C.dFX.prototype={
$1(d){return d.b==null&&d.c==null&&E.dD(d.a)===E.dD(this.a.a)},
$S:z+7}
C.dFY.prototype={
$0(){var w=this.a
w.x=this.b
w.as=!1},
$S:0}
C.dFZ.prototype={
$0(){var w=A.I(this.b,x.g),v=w
J.ea(v,this.c)
v=v
return this.a.x=A.bQ(v,0,A.cu(100,"count",x.S),A.a5(v).c).by(0)},
$S:0}
C.dFy.prototype={
$1(d){var w=this.b,v=this.c,u=this.a
return new C.TY(w,v,u.a.d,new C.dFx(u,w,v),null)},
$S:z+19}
C.dFx.prototype={
$0(){var w=0,v=A.m(x.Z),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$$0=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:t=4
l=r.a
l.a.toString
k=r.b
j=r.c
w=7
return A.b(E.b77(k,j),$async$$0)
case 7:q=a1
if(J.bA(q)){l=A.aW("Subtemas vazios.")
throw A.y(l)}i=J.bI(q,new C.dFw(),x.P)
i=A.I(i,i.$ti.i("at.E"))
w=8
return A.b(l.Dl("resumos_subtemas_cache_v1:"+k+"::"+j,i),$async$$0)
case 8:u=q
w=1
break
t=2
w=6
break
case 4:t=3
d=s.pop()
l=r.a
k=r.b
j=r.c
w=9
return A.b(l.IO("resumos_subtemas_cache_v1:"+k+"::"+j,E.efb(),x.A),$async$$0)
case 9:g=a1
p=g
if(p!=null){u=p
w=1
break}l.a.toString
f=C.feg(l.f,k,j)
o=f
if(o!=null){n=A.a([],x.Q)
for(m=0;m<o.c.length;++m){l=o.c[m]
i=o.c[m]
e=A.be(o.c[m].c,null)
if(e==null)e=m+1
J.b9(n,new E.hT(l.a,k,j,i.b,e,null,null,null,null,null))}u=n
w=1
break}throw d
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+20}
C.dFw.prototype={
$1(d){return d.aJ()},
$S:z+21}
C.dFu.prototype={
$1(d){return new C.a2s(this.a,null)},
$S:z+45}
C.dFv.prototype={
$1(d){return new C.a2t(this.a,null)},
$S:z+23}
C.dFs.prototype={
$3(d,e,f){var w=this,v=null,u=w.b?B.v:B.aU
return new A.bM(u,v,v,new C.abg(w.c,v,new C.dFr(d),w.a.a.d,w.d,v),v)},
$C:"$3",
$R:3,
$S:291}
C.dFr.prototype={
$0(){return A.ag(this.a,!1).cj()},
$S:0}
C.dFt.prototype={
$4(d,e,f,g){var w=x.dJ
return A.hj(g,new A.aZ(A.ds(AI.MH,e,null),new A.aN(B.hZ,B.G,w),w.i("aZ<br.T>")),null,!0)},
$S:110}
C.dGg.prototype={
$0(){return Bf.oR(this.b,this.a.a.c)},
$S:0}
C.dGd.prototype={
$0(){return this.a.aeG("favoritos")},
$S:0}
C.dGe.prototype={
$0(){return this.a.aeG("recentes")},
$S:0}
C.dGf.prototype={
$0(){return this.a.aeG("concluidos")},
$S:0}
C.dFg.prototype={
$1(d){var w,v=this.c,u=this.a,t=u.c,s=u.b
u=u.a
w=this.b
return C.ebM(v,!0,new C.dFf(w,v),C.kk(w.a.d).a,s,u,t)},
$S:z+3}
C.dFf.prototype={
$3(d,e,f){var w=this.a
return w.bGv(this.b,new C.dFe(w,d,f),e)},
$C:"$3",
$R:3,
$S:143}
C.dFe.prototype={
$1(d){return this.b0l(d)},
b0l(d){var w=0,v=A.m(x.H),u,t=this
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=E.iQ(J.t(d,"tema")).length===0?3:4
break
case 3:A.ag(t.b,!1).cj()
w=5
return A.b(t.a.BK(d),$async$$1)
case 5:w=1
break
case 4:w=6
return A.b(t.a.BK(d),$async$$1)
case 6:t.c.$0()
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:1700}
C.dFq.prototype={
$1(d){var w=this.a,v=w.a.d,u=C.Ds(v)
return C.ebM("estatisticas",!1,new C.dFp(w),C.kk(v).a,"Estat\xedsticas do acervo e deste m\xe9todo ("+u+").",B.f3,"Estat\xedsticas")},
$S:z+3}
C.dFp.prototype={
$3(d,e,f){var w=null,v=this.a,u=x.p,t=A.G(A.a([v.ako(B.aV,v.gaPi(),"Resumos"),B.ag,v.ako(D.brS,J.al(v.d),"\xc1reas"),B.ag,v.ako(BB.jB,v.gbX8(),"Temas")],u),B.i,w,B.d,B.e,0,w),s=C.Ds(v.a.d),r=J.c_(J.i5(v.gz9()),new C.dFn())
r=r.gD(r)
v=J.c_(J.i5(v.gz9()),new C.dFo())
return A.x(A.a([t,B.a8,A.d("Neste m\xe9todo ("+s+"): "+r+" conclu\xeddos, "+v.gD(v)+" favoritos.",D.fkc,w,w,w,w,B.iB,w,w,w),B.a8,A.w(w,D.eiu,B.h,w,w,new A.u(B.f.j(0.04),w,w,A.r(16),w,w,B.l),w,w,w,w,B.b9,w,w,w)],u),B.i,w,B.d,B.e,0,B.j)},
$C:"$3",
$R:3,
$S:658}
C.dFn.prototype={
$1(d){return d.b},
$S:z+10}
C.dFo.prototype={
$1(d){return d.c},
$S:z+10}
C.dFm.prototype={
$1(d){var w=this.a,v=w.a.d,u=C.Ds(v)
return C.ebM("em-alta",!0,new C.dFk(w),C.kk(v).a,"Resumos em alta neste m\xe9todo ("+u+"), das aberturas reais dos alunos.",B.dW,"Em Alta")},
$S:z+3}
C.dFk.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p=null,o=E.dD(e),n=new C.dFl(o),m=A.a([],x.L)
for(w=0;w<8;++w){v=D.c5w[w]
if(n.$1(v.a+" "+v.b))m.push(v)}u=this.a
t=x.p
s=A.a([A.rc(new C.dFi(u,n,o,f),u.id,x.D),B.z],t)
for(r=m.length,w=0;q=m.length,w<q;m.length===r||(0,A.L)(m),++w){v=m[w]
B.c.v(s,A.a([new I.nH(v.a,v.b,B.aq,!0,!1,p,new C.dFj(u,d,v),p,p,"Abrir",B.dW,p,p,p,56,p),Z.f6],t))}if(q===0&&o.length!==0)s.push(D.ek6)
return A.x(s,B.as,p,B.d,B.e,0,B.j)},
$C:"$3",
$R:3,
$S:658}
C.dFl.prototype={
$1(d){var w=this.a
return w.length===0||B.b.k(E.dD(d),w)},
$S:1}
C.dFi.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="chave",i=e.b
if(i==null)i=S.bd
w=A.a([],x.eQ)
for(v=J.af(i),u=l.b;v.t();){t=v.gC(v)
s=J.Q(t)
r=s.h(t,j)
r=r==null?k:B.b.p(J.a0(r))
if(C.Al(r==null?"":r)!=null){r=s.h(t,j)
r=r==null?k:B.b.p(J.a0(r))
r=C.Al(r==null?"":r)
q=r.d
r=q==null||q.length===0?r.c:q
q=s.h(t,j)
q=q==null?k:B.b.p(J.a0(q))
if(u.$1(r+" "+C.Al(q==null?"":q).b)){s=s.h(t,j)
s=s==null?k:B.b.p(J.a0(s))
s=C.Al(s==null?"":s)
s.toString
w.push(new A.W(t,s))}}}if(e.a!==B.nw)return D.ba4
if(w.length===0)return A.d(l.c.length!==0?"Nenhum resumo em alta com esse nome.":"Ainda sem aberturas registradas em "+C.Ds(l.a.a.d)+". Para come\xe7ar, disciplinas fundamentais:",D.fo2,k,k,k,k,Y.f7,k,k,k)
v=l.a
u=x.p
t=A.a([A.d("Mais abertos em "+C.Ds(v.a.d)+":",k,k,k,k,k,Y.f7,k,k,k),B.z],u)
for(w=A.bQ(w,0,A.cu(10,"count",x.S),x.dI),s=w.$ti,w=new A.b8(w,w.gD(0),s.i("b8<at.E>")),r=l.d,q=x.O,s=s.i("at.E");w.t();){p={}
o=w.d
if(o==null)o=s.a(o)
p.a=null
n=o.a
m=p.a=o.b
o=m.d
if(o==null||o.length===0)o=m.c
B.c.v(t,A.a([new I.nH(o,m.b+" \xb7 "+A.n(J.t(n,"aberturas"))+" aberturas",B.aq,!0,!1,k,new C.dFh(p,v,r),k,k,"Abrir",B.dW,k,new A.z("resumos-em-alta-"+m.a,q),k,56,k),Z.f6],u))}t.push(B.ai)
t.push(D.eqt)
return A.x(t,B.as,k,B.d,B.e,0,B.j)},
$S:1702}
C.dFh.prototype={
$0(){var w=0,v=A.m(x.H),u=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.b.ZM(u.a.a),$async$$0)
case 2:u.c.$0()
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:3}
C.dFj.prototype={
$0(){A.ag(this.b,!1).cj()
this.a.pr(this.c.a)},
$S:0}
C.dG4.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
C.dFW.prototype={
$0(){var w=this.b,v=this.a
return w==null?v.pr(this.c):v.BK(w)},
$S:0}
C.dFA.prototype={
$1(d){var w=this.a
return w.l(new C.dFz(w,d))},
$S:2}
C.dFz.prototype={
$0(){return this.a.fx=this.b},
$S:0}
C.dG6.prototype={
$0(){return this.a.a.y.$1(this.b.a)},
$S:0}
C.dG8.prototype={
$0(){return this.a.a.y.$1("S\xfamulas")},
$S:0}
C.dGq.prototype={
$1(d){return this.a.a.y.$1(d.a)},
$S:269}
C.dGr.prototype={
$0(){var w=this.a
return Bw.An(w.galW(),w.gaEq())},
$S:0}
C.dGo.prototype={
$1(d){var w=J.t(this.a.gz9(),C.Dm(d))
return(w==null?null:w.b)===!0},
$S:z+1}
C.dGp.prototype={
$1(d){var w=null,v=this.a,u=this.b,t=J.t(v.gz9(),C.Dm(u)),s=A.n(u.e),r=u.gaq(),q=C.kk(v.a.d),p=t==null,o=p?w:t.b
p=(p?w:t.c)===!0?D.dQ8:w
return I.pc(56,w,new A.z("conceituais-cp-artigo-"+s,x.O),o===!0,q.a,!0,w,B.aV,w,new C.dGn(v,u),w,"Abrir","Art. "+s+"\xba \xb7 C\xf3digo Penal",r,p)},
$S:z+9}
C.dGn.prototype={
$0(){return this.a.ZM(this.b)},
$S:0}
C.dGm.prototype={
$2(d,e){return B.U},
$S:11}
C.dGl.prototype={
$2(d,e){var w=this.a
return w.bm9(J.t(w.d,e))},
$S:28}
C.dGc.prototype={
$1(d){var w=this.a,v=E.vY(w.gaPi()),u=J.al(w.d)
return w.bvW(d,C.kk(w.a.d).a,A.db(new C.dGb(w)),Bl.z0,v+" t\xf3picos em "+u+" mat\xe9rias","\xc1reas do Direito")},
$S:23}
C.dGb.prototype={
$2(d,e){var w=e.b>=768?2:1,v=this.a
return A.p7(null,B.E,new A.la(w,12,12,1,78),new C.dGa(v,d),J.al(v.d),D.ffk,null,B.d9,!0)},
$S:159}
C.dGa.prototype={
$2(d,e){var w=this.a
return w.bn3(J.t(w.d,e),e,new C.dG9(w,this.b,e))},
$S:28}
C.dG9.prototype={
$0(){A.ag(this.b,!1).aK(null)
var w=this.a
w.pr(J.t(w.d,this.c).a)},
$S:0}
C.dFG.prototype={
$0(){return this.a.pr(this.b.a)},
$S:0}
C.dG7.prototype={
$1(d){return E.iQ(J.t(d,"id"))},
$S:82}
C.dFP.prototype={
$0(){var w=this.b.$1(this.c)
return w},
$S:0}
C.dGk.prototype={
$1(d){var w,v,u,t,s,r=null,q=this.a,p=J.dr(q.gz9()),o=this.b,n=p.aO(p,new C.dGi(o))
p=o.gaq()
if(o.c!=null)w="T\xf3pico"
else w=o.b!=null?"Tema":"Mat\xe9ria"
v=o.a
u=o.b
u=u==null?"":" \xb7 "+u
t=q.a.d
s=C.Ds(t)
return I.pc(56,r,r,n,C.kk(t).a,!0,r,B.aV,r,new C.dGj(q,o),r,"Abrir",w+" \xb7 "+v+u+" \xb7 "+s,p,A.G(A.a([A.dU(A.r(8),new A.aa(34,44,new C.GU(v,r),r),B.a1,r),B.N,D.Bc,W.ps],x.p),B.i,r,B.d,B.F,0,r))},
$S:z+9}
C.dGi.prototype={
$1(d){var w,v
if(d.b.b){w=C.Al(d.a)
w=w==null?null:w.a
v=this.a.d
w=w===v&&v.length!==0}else w=!1
return w},
$S:z+4}
C.dGj.prototype={
$0(){return this.a.BL(this.b)},
$S:0}
C.dGt.prototype={
$1(d){var w=this,v=w.b
if(v.length!==0&&!B.b.k(C.ey2(d.a),v))return!1
v=w.a
switch(v.ga1L()){case"concluidos":v=v.aBX(w.c,d.a)>0
break
case"favoritos":v=v.aDU(w.c,d.a)>0
break
default:v=!0
break}return v},
$S:z+27}
C.dGu.prototype={
$2(d,e){return d+e.c},
$S:z+28}
C.dGv.prototype={
$1(d){var w=this.a
return w.l(new C.dGs(w,d))},
$S:2}
C.dGs.prototype={
$0(){return this.a.fy=this.b},
$S:0}
C.dGw.prototype={
$0(){return this.a.pr(this.b)},
$S:0}
C.dFQ.prototype={
$0(){return this.a.JC(this.b.a,this.c)},
$S:0}
C.e1e.prototype={
$2(d,e){var w=e.c
return d+new A.X(w,new C.e1d(),A.a5(w).i("X<1>")).gD(0)},
$S:z+38}
C.e1d.prototype={
$1(d){return d.gaZJ()},
$S:z+30}
C.dPA.prototype={
$0(){var w=0,v=A.m(x.M),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
n=q.a
m=A.avU()
n=m==null?new A.AJ(A.a([],x.eO)):m
w=7
return A.b(n.a5h("GET",A.dj("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/resumos/materias/"+C.ezs(q.b)+".json",0,null),null).aw(0,B.ln),$async$$0)
case 7:p=e
if(p.b<200||p.b>=300){u=null
r=[1]
w=5
break}o=C.f8T(B.R.bx(0,B.aX.cv(0,p.w),null))
if(o==null){u=null
r=[1]
w=5
break}$.a4U.n(0,q.c,new A.W(new A.aF(Date.now(),0,!1),o))
for(n=A.M($.a4U).i("bn<1>");$.a4U.a>2;){l=new A.bn($.a4U,n).gT(0)
if(!l.t())A.ay(A.d7())
$.a4U.H(0,l.gC(0))}u=o
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
j=s.pop()
u=null
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
$.dTB.H(0,q.c)
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+31}
C.bLS.prototype={
$0(){return C.b7j(this.a,D.aaK,"C\xf3digo Penal","Resumos Cornell - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bLT.prototype={
$0(){return A.ag(this.a,!1).al(A.bo(new C.bLR(this.b),null,x.H))},
$S:0}
C.bLR.prototype={
$1(d){return new C.J1(this.a,"C\xf3digo Penal",null)},
$S:z+32}
C.clq.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.clr.prototype={
$0(){var w=this.a
return w.l(new C.clp(w))},
$S:0}
C.clp.prototype={
$0(){var w=this.a
w.d=!w.d
w.e.a9(0)},
$S:0}
C.cls.prototype={
$0(){var w=this.c,v=A.a([w],x.n),u=this.a,t=u.a.d
w=w.ged()
return C.b7j(this.b,v,u.a.d,"Resumo Cornell - "+t+" - "+w+".pdf")},
$S:0}
C.clo.prototype={
$0(){var w=this.a
return w.l(new C.cln(w,this.b))},
$S:0}
C.cln.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.e0g.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.f23(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.L)(w),++s,t=!1){r=w[s]
u.push(new A.pE([r,e,f,g,h,t?i:0]))}},
$S:309}
C.e0h.prototype={
$1(d){return""+d+" 0 R"},
$S:33}
C.e0i.prototype={
$1(d){return this.a.E(0,B.fy.bL(d))},
$S:2}
C.bLV.prototype={
$0(){return C.b7k(this.a,D.abi,"C\xf3digo Penal","Resumos Feynman - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bLW.prototype={
$0(){return A.ag(this.a,!1).al(A.bo(new C.bLU(this.b),null,x.H))},
$S:0}
C.bLU.prototype={
$1(d){return new C.J3(this.a,"C\xf3digo Penal",null)},
$S:z+33}
C.cm0.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.cm1.prototype={
$0(){var w=this.a
return w.l(new C.cm_(w))},
$S:0}
C.cm_.prototype={
$0(){var w=this.a
w.d=!w.d
w.e.a9(0)},
$S:0}
C.cm2.prototype={
$0(){var w=this.c,v=A.a([w],x.o),u=this.a,t=u.a.d
w=w.ged()
return C.b7k(this.b,v,u.a.d,"Resumo Feynman - "+t+" - "+w+".pdf")},
$S:0}
C.clZ.prototype={
$0(){var w=this.a
return w.l(new C.clY(w,this.b))},
$S:0}
C.clY.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.clX.prototype={
$0(){var w=this.a
return w.l(new C.clW(w,this.b))},
$S:0}
C.clW.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.e0j.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.f22(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.L)(w),++s,t=!1){r=w[s]
u.push(new A.pE([r,e,f,g,h,t?i:0]))}},
$S:309}
C.e0k.prototype={
$1(d){return""+d+" 0 R"},
$S:33}
C.e0l.prototype={
$1(d){return this.a.E(0,B.fy.bL(d))},
$S:2}
C.bLY.prototype={
$0(){return C.b7l(this.a,D.Q2,"C\xf3digo Penal","Resumos Fluxograma - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bLZ.prototype={
$0(){return A.ag(this.a,!1).al(A.bo(new C.bLX(this.b),null,x.H))},
$S:0}
C.bLX.prototype={
$1(d){return new C.Er(this.a,"C\xf3digo Penal",null)},
$S:z+8}
C.cm9.prototype={
$1(d){var w={}
w.a=""
return new A.lD(new C.cm8(w),null)},
$S:81}
C.cm8.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=x.bV,k=A.I(new A.X(D.Q2,new C.cm4(B.b.p(m.a).toLowerCase()),l),l.i("N.E"))
m=A.d2(n,B.t,!0,n,!0,B.u,n,A.d4(),n,n,n,n,n,n,2,D.bCs,B.E,!0,n,n,!0,n,!1,n,B.aT,n,n,n,D.fi_,n,n,n,n,n,1,n,n,!1,"\u2022",n,new C.cm5(m,e),n,n,n,!1,n,n,!1,n,!0,n,B.ao,n,n,n,n,n,n,n,n,n,n,n,B.bu,!0,B.ah,n,B.b0,n,n,n,n)
l=x.p
w=A.a([],l)
for(v=k.length,u=x.O,t=0;s=k.length,t<s;k.length===v||(0,A.L)(k),++t){r=k[t]
s=""+r.a
q=A.d(s,n,n,n,n,n,Ax.c3,n,n,n)
p=A.d(r.b,n,n,n,n,n,B.bu,n,n,n)
o=r.x
w.push(A.iy(!1,n,n,n,!0,n,n,n,!0,n,new A.z("fluxograma-cp-busca-artigo-"+s,u),new Bh.uA(q,B.dI,n,n,n,n),n,n,n,n,new C.cm6(d,r),!1,n,n,n,n,n,A.d("Codigo Penal, "+(o==null?"Art. "+s+"\xba":o),n,n,n,n,n,Ad.lP,n,n,n),n,p,n,n))}if(s===0)w.push(D.dnA)
m=A.x(A.a([m,B.z,new A.bU(1,B.ar,A.by(!0,n,w,n,n,n,n,n,B.C,!0),n)],l),B.i,n,B.d,B.F,0,B.j)
return Ab.o9(A.a([A.dC(D.esL,n,n,n,new C.cm7(d),n,n)],l),B.x,new A.aa(420,n,m,n),n,n,D.euZ)},
$S:z+35}
C.cm4.prototype={
$1(d){var w=this.a
return w.length===0||B.b.k(d.b.toLowerCase(),w)||B.b.k(""+d.a,w)||B.b.k(d.ged().toLowerCase(),w)},
$S:z+36}
C.cm5.prototype={
$1(d){return this.b.$1(new C.cm3(this.a,d))},
$S:2}
C.cm3.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.cm6.prototype={
$0(){return A.ag(this.a,!1).aK(this.b)},
$S:0}
C.cm7.prototype={
$0(){return A.ag(this.a,!1).cj()},
$S:0}
C.cma.prototype={
$1(d){return new C.Er(this.a,"C\xf3digo Penal",null)},
$S:z+8}
C.cmc.prototype={
$0(){var w,v,u=this.a,t=this.b
u.f.push(t)
w=this.c
v=t?w.d:w.e
if(v!=null)u.e=v
else{t=u.d
if(t<u.a.c.e.length-1)u.d=t+1}},
$S:0}
C.cmb.prototype={
$0(){var w=this.a
w.d=0
w.e=null
B.c.a9(w.f)},
$S:0}
C.cmd.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.cme.prototype={
$0(){var w=this.c,v=A.a([w],x.F),u=this.a,t=u.a.d
w=w.ged()
return C.b7l(this.b,v,u.a.d,"Resumo Fluxograma - "+t+" - "+w+".pdf")},
$S:0}
C.cmf.prototype={
$0(){return this.a.aLN(!0)},
$S:0}
C.cmg.prototype={
$0(){return this.a.aLN(!1)},
$S:0}
C.cmh.prototype={
$0(){var w=this.b.e[this.c],v=this.a,u=x.p
return A.x(A.a([v.aAg(w.a,!0),B.M,A.G(A.a([A.a1(v.aLM("SIM",w.b,w.d,B.dI),1),B.ag,A.a1(v.aLM("N\xc3O",w.c,w.e,B.d0),1)],u),B.n,null,B.d,B.e,0,null)],u),B.n,null,B.d,B.e,0,B.j)},
$S:1704}
C.e0m.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.f21(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.L)(w),++s,t=!1){r=w[s]
u.push(new A.pE([r,e,f,g,h,t?i:0]))}},
$S:309}
C.e0n.prototype={
$1(d){return""+d+" 0 R"},
$S:33}
C.e0o.prototype={
$1(d){return this.a.E(0,B.fy.bL(d))},
$S:2}
C.dST.prototype={
$1(d){return B.b.p(B.b.cF(d,A.V("^[-\u2022*]\\s*",!0,!1,!1,!1),""))},
$S:6}
C.dSU.prototype={
$1(d){return d.length!==0},
$S:1}
C.bJV.prototype={
$1(d){var w
if(A.hI(d))return d
w=C.vU(d).toLowerCase()
if(w==="false"||w==="f"||w==="0"||w==="nao"||w==="n\xe3o")return!1
return!0},
$S:20}
C.bJW.prototype={
$1(d){return d.length!==0},
$S:1}
C.bJX.prototype={
$1(d){return C.vU(d).length===0?null:C.vU(d)},
$S:261}
C.bJY.prototype={
$2(d,e){var w=A.a5(e).i("X<1>"),v=A.I(new A.X(e,new C.bJZ(),w),w.i("N.E"))
if(v.length!==0)this.a.push(new A.W(d,v))},
$S:1705}
C.bJZ.prototype={
$1(d){return B.b.p(d).length!==0},
$S:1}
C.bK_.prototype={
$1(d){return d.length!==0},
$S:1}
C.bK0.prototype={
$1(d){return d.b[0].toUpperCase()},
$S:14}
C.bPv.prototype={
$1(d){return C.bJU(d,!1)},
$S:z+37}
C.bPw.prototype={
$1(d){return d.c.length!==0},
$S:z+5}
C.bPu.prototype={
$1(d){return C.bJU(J.cK(d,x.N,x.z),!1)},
$S:z+39}
C.cNI.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cNN.prototype={
$0(){var w=this.a
return w.l(new C.cNM(w,this.b))},
$S:0}
C.cNM.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cNO.prototype={
$1(d){var w=this.a
return w.l(new C.cNL(w,d))},
$S:2}
C.cNL.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cNP.prototype={
$0(){return A.ag(this.b,!1).al(A.bo(new C.cNK(this.a,this.c),null,x.H))},
$S:0}
C.cNK.prototype={
$1(d){var w=this.a,v=w.gak8()
w.a.toString
return new C.RY(this.b,v,new C.bPt(),null)},
$S:z+40}
C.cNQ.prototype={
$0(){var w=this.a
return w.l(new C.cNJ(w))},
$S:0}
C.cNJ.prototype={
$0(){return this.a.e=!0},
$S:0}
C.cX8.prototype={
$1(d){return d.w},
$S:z+5}
C.cX4.prototype={
$0(){var w=this.a
w.e=!0
w.f=null},
$S:0}
C.cX5.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.cX6.prototype={
$0(){var w=this.a
w.e=!1
w.f=this.b.a},
$S:0}
C.cX7.prototype={
$0(){var w=this.a
w.e=!1
w.f=y.y},
$S:0}
C.cX3.prototype={
$1(d){var w=this.a,v=w.a
return new C.Se(v.c,C.k0(v.d),this.b,w.gaLO(),null)},
$S:z+41}
C.cXb.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.cXc.prototype={
$1(d){var w=this.a
return w.l(new C.cXa(w,d))},
$S:2}
C.cXa.prototype={
$0(){var w=this.a
w.r=this.b
w.w=60},
$S:0}
C.cXd.prototype={
$0(){return this.a.SZ(!0)},
$S:0}
C.cXe.prototype={
$0(){return this.a.Zy(this.b)},
$S:0}
C.cXf.prototype={
$0(){var w=this.a
return w.l(new C.cX9(w))},
$S:0}
C.cX9.prototype={
$0(){return this.a.w+=100},
$S:0}
C.dfl.prototype={
$0(){var w=this.a
w.e=!0
w.f=null},
$S:0}
C.dfm.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.dfn.prototype={
$0(){var w=this.a
w.e=!1
w.f=this.b.a},
$S:0}
C.dfo.prototype={
$0(){var w=this.a
w.e=!1
w.f=y.W},
$S:0}
C.dfp.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.bo7.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.bo2.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.bM1.prototype={
$0(){return C.a4Q(this.a,C.exf(D.Ra,"C\xf3digo Penal"),"Resumos SQ3R - Codigo Penal - Artigos 1 a 5.pdf","resumos_sq3r_cp_pdf")},
$S:0}
C.bM0.prototype={
$1(d){return A.ag(this.a,!1).al(A.bo(new C.bM_(d),null,x.H))},
$S:27}
C.bM_.prototype={
$1(d){return new C.Pl(D.Ra[this.a-1],"C\xf3digo Penal",null)},
$S:z+42}
C.bLQ.prototype={
$0(){return C.a4Q(this.a,C.exe(D.PR,"C\xf3digo Penal"),"Resumos Tabelas Comparativas - Codigo Penal - Artigos 1 a 5.pdf","resumos_comparativas_cp_pdf")},
$S:0}
C.bLP.prototype={
$1(d){return A.ag(this.a,!1).al(A.bo(new C.bLO(d),null,x.H))},
$S:27}
C.bLO.prototype={
$1(d){return new C.Pi(D.PR[this.a-1],"C\xf3digo Penal",null)},
$S:z+43}
C.cNH.prototype={
$0(){return this.b.y.$1(this.a.a)},
$S:0}
C.bo8.prototype={
$0(){var w=this.a,v=w.c,u=A.a([v],x.B)
w=w.d
v=v.ged()
return C.a4Q(this.b,C.exf(u,w),"Resumo SQ3R - "+w+" - "+v+".pdf","resumos_sq3r_cp_pdf")},
$S:0}
C.bo1.prototype={
$0(){var w=this.a,v=w.c,u=A.a([v],x.u)
w=w.d
v=v.ged()
return C.a4Q(this.b,C.exe(u,w),"Resumo Tabelas Comparativas - "+w+" - "+v+".pdf","resumos_comparativas_cp_pdf")},
$S:0}
C.bo0.prototype={
$4$cabecalho$corTexto$fundo(d,e,f,g){var w=null,v=e?14:13.5
return A.w(w,A.d(d,w,w,w,w,w,A.ae(w,w,f==null?B.a5:f,w,w,w,w,w,w,w,w,v,w,w,B.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,g,w,w,w,w,w,w,B.bf,w,w,1/0)},
$1(d){return this.$4$cabecalho$corTexto$fundo(d,!1,null,null)},
$2$cabecalho(d,e){return this.$4$cabecalho$corTexto$fundo(d,e,null,null)},
$3$cabecalho$fundo(d,e,f){return this.$4$cabecalho$corTexto$fundo(d,e,null,f)},
$2$fundo(d,e){return this.$4$cabecalho$corTexto$fundo(d,!1,null,e)},
$S:1706}
C.cl2.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.e0r.prototype={
$4$numerado(d,e,f,g){var w,v="0.93 0.99 1.00",u=this.a
u.kU(0,""+d+". "+e,12,!0,"0.08 0.37 0.45",v,16)
for(w=0;w<f.length;++w)u.kU(0,g?""+(w+1)+". "+f[w]:"- "+f[w],11,!1,"0.12 0.16 0.22",v,5)},
$3(d,e,f){return this.$4$numerado(d,e,f,!1)},
$S:1707}
C.dTJ.prototype={
$1(d){return""+d+" 0 R"},
$S:33}
C.dTK.prototype={
$1(d){return this.a.E(0,B.fy.bL(d))},
$S:2}
C.bcZ.prototype={
$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i,j){var w=null,v=d==null?B.f.j(0.28):d
return A.b5(w,!0,w,A.b4(!1,B.H,!0,w,A.aG(!1,w,!0,new A.aa(48,48,A.an(h,f,w,w,w,21),w),B.b8,!0,w,w,w,w,new A.z(e,x.O),w,w,w,w,w,w,i,w,w,w,w,w,w,w),B.h,g,12,w,w,new A.hB(0,new A.av(v,1,B.B,-1)),w,w,B.T),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,j,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,B.S,w)},
$6$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i){return this.$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(null,d,e,f,g,h,i)},
$S:1708}
C.bd_.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.a,o=p.c.f
if(o.length!==0){o=B.c.gd1(o).at
o.toString
w=o>320}else w=!1
o=w?1:0
v=w?B.G:Ag.ao3
u=r.c
t=p.r
s=p.d
return A.ba(q,new A.dR(!w,A.pR(Br.I3(A.x(A.a([u.$6$chave$corIcone$fundo$icone$onTap$rotulo(t+"-voltar-flutuante",B.f,Ag.Mm,Ag.a41,new C.bcY(d),"Voltar"),B.Z,u.$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(s.j(0.45),t+"-pesquisar-flutuante",r.d,s,B.cW,p.e,"Pesquisar")],x.p),B.i,q,B.d,B.e,0,B.j),B.aw,A9.dR,v),B.ad,A9.dR,o),q),q,q,16,q,r.b,q)},
$S:194}
C.bcY.prototype={
$0(){return A.ag(this.a,!1).dd()},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u,t=a._static_2
w(C,"eyI","eGt",44)
v(C.akU.prototype,"gbQX","SW",0)
var s
v(s=C.alK.prototype,"gbQU","Dj",0)
v(s,"gbgy","a_5",0)
v(s,"gbQZ","a4W",0)
u(s=C.aqI.prototype,"gbQJ","bQK",7)
v(s,"gbQY","Dk",0)
v(s,"gbuI","buJ",2)
u(s,"gaLL","bQV",25)
v(s,"gbe8","be9",2)
v(s,"gbe6","be7",2)
v(s,"gbI3","bI4",2)
v(s=C.akL.prototype,"gbN4","a42",0)
v(s,"gbR0","bR1",2)
t(C,"eyK","f5J",29)
v(C.aq1.prototype,"gbR2","Dn",0)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.R,[C.UP,C.TY,C.abg,C.amT,C.CI,C.J1,C.J3,C.Er,C.aeY,C.RY,C.Se])
w(A.Z,[C.b10,C.akU,C.alK,C.aW0,C.aqI,C.aS5,C.aS8,C.akL,C.aZZ,C.b0S,C.aq1])
w(A.c3,[C.cYm,C.cYl,C.cYo,C.cYk,C.cda,C.cdb,C.coF,C.coG,C.coH,C.ctk,C.ct8,C.ct7,C.ctA,C.ctB,C.ctm,C.ctn,C.cto,C.cts,C.ctt,C.ctu,C.ctv,C.ctq,C.ctr,C.ctp,C.cth,C.ctz,C.ctx,C.cty,C.ctw,C.ctH,C.ctD,C.ctc,C.ctb,C.ctd,C.cta,C.cte,C.cFO,C.cFN,C.dFN,C.dFO,C.dGh,C.dGx,C.dFH,C.dFI,C.dFK,C.dF9,C.dFa,C.dFb,C.dFd,C.dG3,C.dFB,C.dFC,C.dFD,C.dFE,C.dFY,C.dFZ,C.dFx,C.dFr,C.dGg,C.dGd,C.dGe,C.dGf,C.dFh,C.dFj,C.dG4,C.dFW,C.dFz,C.dG6,C.dG8,C.dGr,C.dGn,C.dG9,C.dFG,C.dFP,C.dGj,C.dGs,C.dGw,C.dFQ,C.dPA,C.bLS,C.bLT,C.clq,C.clr,C.clp,C.cls,C.clo,C.cln,C.bLV,C.bLW,C.cm0,C.cm1,C.cm_,C.cm2,C.clZ,C.clY,C.clX,C.clW,C.bLY,C.bLZ,C.cm3,C.cm6,C.cm7,C.cmc,C.cmb,C.cmd,C.cme,C.cmf,C.cmg,C.cmh,C.cNI,C.cNN,C.cNM,C.cNL,C.cNP,C.cNQ,C.cNJ,C.cX4,C.cX5,C.cX6,C.cX7,C.cXb,C.cXa,C.cXd,C.cXe,C.cXf,C.cX9,C.dfl,C.dfm,C.dfn,C.dfo,C.dfp,C.bo7,C.bo2,C.bM1,C.bLQ,C.cNH,C.bo8,C.bo1,C.cl2,C.bcY])
w(A.bD,[C.cYn,C.coJ,C.coI,C.bgK,C.bmx,C.dVY,C.dYd,C.dXQ,C.ctj,C.ctl,C.ct9,C.ctE,C.ctF,C.ctG,C.ctI,C.ctK,C.ctJ,C.ctf,C.ctg,C.ctL,C.ctC,C.c03,C.c05,C.c06,C.c08,C.dG5,C.dFL,C.dFM,C.dFT,C.dFU,C.dFV,C.dG0,C.dG1,C.dG2,C.dG_,C.dFR,C.dFS,C.dFF,C.dFJ,C.dFc,C.dFX,C.dFy,C.dFw,C.dFu,C.dFv,C.dFs,C.dFt,C.dFg,C.dFf,C.dFe,C.dFq,C.dFp,C.dFn,C.dFo,C.dFm,C.dFk,C.dFl,C.dFA,C.dGq,C.dGo,C.dGp,C.dGc,C.dG7,C.dGk,C.dGi,C.dGt,C.dGv,C.e1d,C.bLR,C.e0g,C.e0h,C.e0i,C.bLU,C.e0j,C.e0k,C.e0l,C.bLX,C.cm9,C.cm4,C.cm5,C.cma,C.e0m,C.e0n,C.e0o,C.dST,C.dSU,C.bJV,C.bJW,C.bJX,C.bJZ,C.bK_,C.bK0,C.bPv,C.bPw,C.bPu,C.cNO,C.cNK,C.cX8,C.cX3,C.cXc,C.bM0,C.bM_,C.bLP,C.bLO,C.bo0,C.e0r,C.dTJ,C.dTK,C.bcZ])
w(A.U,[C.GU,C.a2s,C.a2t,C.aKR,C.aIm,C.aIn,C.aIo,C.aBD,C.aBB,C.aIp,C.aIl,C.aZY,C.Pl,C.Pi,C.aS3,C.axL])
w(A.cn,[C.c7b,C.dVZ,C.dYe,C.cti,C.c02,C.c04,C.c07,C.c09,C.dGy,C.dGz,C.dFi,C.dGm,C.dGl,C.dGb,C.dGa,C.dGu,C.e1e,C.cm8,C.bJY,C.bd_])
v(C.aSl,A.bx)
v(C.MS,A.eR)
w(A.T,[C.lp,C.ad1,C.awK,C.bgJ,C.K7,C.bmw,C.Z3,C.J9,C.z8,C.DM,C.DN,C.qi,C.up,C.my,C.P_,C.bPt,C.cl,C.DO,C.jH,C.DL,C.akR])})()
A.bm(b.typeUniverse,JSON.parse('{"UP":{"R":[],"h":[]},"a2s":{"U":[],"h":[]},"a2t":{"U":[],"h":[]},"TY":{"R":[],"h":[]},"abg":{"R":[],"h":[]},"amT":{"R":[],"h":[]},"b10":{"Z":["UP"]},"GU":{"U":[],"h":[]},"aSl":{"bx":[],"aQ":[]},"akU":{"Z":["TY"]},"J9":{"bG":[]},"alK":{"Z":["abg"]},"aW0":{"Z":["amT"]},"aKR":{"U":[],"h":[]},"CI":{"R":[],"h":[]},"aqI":{"Z":["CI"]},"J1":{"R":[],"h":[]},"aIm":{"U":[],"h":[]},"aS5":{"Z":["J1"]},"J3":{"R":[],"h":[]},"aIn":{"U":[],"h":[]},"aS8":{"Z":["J3"]},"Er":{"R":[],"h":[]},"aIo":{"U":[],"h":[]},"akL":{"Z":["Er"]},"aeY":{"R":[],"h":[]},"RY":{"R":[],"h":[]},"Se":{"R":[],"h":[]},"P_":{"bG":[]},"aZZ":{"Z":["aeY"]},"b0S":{"Z":["RY"]},"aq1":{"Z":["Se"]},"aBD":{"U":[],"h":[]},"aBB":{"U":[],"h":[]},"Pl":{"U":[],"h":[]},"Pi":{"U":[],"h":[]},"aIp":{"U":[],"h":[]},"aIl":{"U":[],"h":[]},"aZY":{"U":[],"h":[]},"aS3":{"U":[],"h":[]},"axL":{"U":[],"h":[]}}'))
var y={E:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",d:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",s:"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ",w:"A lei excepcional ou tempor\xe1ria, embora decorrido o per\xedodo de sua dura\xe7\xe3o ou cessadas as circunst\xe2ncias que a determinaram, aplica-se ao fato praticado durante sua vig\xeancia.",X:"Achar que cessam todos os efeitos: s\xf3 os penais, os civis ficam.",o:"Achar que navio privado brasileiro \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar.",O:"Aplica-se a lei brasileira, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional, ao crime cometido no territ\xf3rio nacional. \xa7 1\xba: para os efeitos penais, consideram-se como extens\xe3o do territ\xf3rio nacional as embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica, ou a servi\xe7o do governo brasileiro onde quer que se encontrem, bem como as aeronaves e as embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espa\xe7o a\xe9reo correspondente ou em alto-mar. \xa7 2\xba: \xe9 tamb\xe9m aplic\xe1vel a lei brasileira aos crimes praticados a bordo de aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada, achando-se aquelas em pouso no territ\xf3rio nacional ou em voo no espa\xe7o a\xe9reo correspondente, e estas em porto ou mar territorial do Brasil.",x:"BT /F1 8 Tf 0.42 0.45 0.50 rg 48 34 Td (Pagina ",I:"Considera-se praticado o crime no momento da a\xe7\xe3o ou omiss\xe3o, ainda que outro seja o momento do resultado.",G:"Crime permanente, como sequestro, se prolonga: enquanto durar a perman\xeancia, o crime est\xe1 sendo praticado.",C:"Lei de emerg\xeancia acaba, mas o fato do tempo dela continua punido.",Q:"Lei nova severa olha para frente, lei nova ben\xe9fica volta para ajudar.",D:"Na omiss\xe3o, o tempo \xe9 o momento em que a pessoa devia agir e n\xe3o agiu.",i:"Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria. Par\xe1grafo \xfanico: a lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado.",W:"N\xe3o foi poss\xedvel abrir este resumo agora. Confira a conex\xe3o e tente de novo.",y:"N\xe3o foi poss\xedvel consultar os resumos da Lei Seca agora. Confira a conex\xe3o e tente de novo.",Y:"N\xe3o foi poss\xedvel gerar agora. Tente novamente.",U:"N\xe3o h\xe1 crime sem lei anterior que o defina. N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.",l:"Primeiro a lei, depois o fato, s\xf3 ent\xe3o a puni\xe7\xe3o.",T:"Quem aplica a lei nova ben\xe9fica depois do tr\xe2nsito em julgado \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.",L:"Tempo do crime \xe9 o tempo da conduta, n\xe3o o do resultado.",V:"Teoria do resultado n\xe3o foi a adotada para o tempo do crime.",j:"Territ\xf3rio manda, bandeira p\xfablica acompanha, bandeira privada s\xf3 em alto-mar.",q:"artigo_id, lei_slug, numero_canonico, metodo, titulo, frase_guardar, pegadinhas, aplicavel, motivo_nao_aplicavel, conteudo, versao_padrao"}
var x=(function rtii(){var w=A.D
return{U:w("lp"),e_:w("up"),gG:w("o<awK>"),x:w("o<lp>"),u:w("o<DL>"),n:w("o<DM>"),o:w("o<DN>"),F:w("o<up>"),B:w("o<DO>"),Y:w("o<F>"),gU:w("o<j6>"),dB:w("o<tr>"),eO:w("o<aV>"),C:w("o<cl>"),W:w("o<jH>"),_:w("o<K<+(c,p,C,c,c?,O)>>"),v:w("o<K<c>>"),G:w("o<S<c,c>>"),t:w("o<S<c,@>>"),l:w("o<qi>"),gr:w("o<dJ>"),eJ:w("o<ad1>"),ev:w("o<K7>"),aq:w("o<hu>"),bN:w("o<+subtemas,tema(K<c>,c)>"),eQ:w("o<+(S<c,@>,hT)>"),k:w("o<+(c,K<c>)>"),L:w("o<+(c,c)>"),gd:w("o<+(c,eC)>"),d2:w("o<+area,temas(c,K<+subtemas,tema(K<c>,c)>)>"),aX:w("o<+(K<+(c,p,C,c,c?,O)>,c,c)>"),gE:w("o<+(c,c,c?)>"),I:w("o<+(p,c,c)>"),R:w("o<+(c,p,C,c,c?,O)>"),a:w("o<z8>"),Q:w("o<hT>"),T:w("o<my>"),s:w("o<c>"),V:w("o<kt>"),b:w("o<lb>"),ce:w("o<bq>"),p:w("o<h>"),r:w("o<qF>"),J:w("o<akR>"),f7:w("o<C>"),X:w("o<p>"),m:w("o<c?>"),dd:w("cl"),eP:w("K<lp>"),D:w("K<S<c,@>>"),Z:w("K<hT>"),fw:w("K<my>"),j:w("K<@>"),P:w("S<c,@>"),f:w("S<@,@>"),e:w("ab<c,c>"),E:w("ab<p,c>"),bi:w("ab<S<c,@>,c>"),w:w("de"),g6:w("Z3"),aU:w("T"),dI:w("+(S<c,@>,hT)"),fz:w("+(c,c)"),bJ:w("+(ah,c,~()?,C)"),cz:w("ow"),g:w("z8"),A:w("hT"),i:w("my"),N:w("c"),cm:w("lb"),dJ:w("aN<q>"),O:w("z<c>"),bV:w("X<up>"),gz:w("X<+(c,c,c?)>"),b3:w("X<hT>"),K:w("X<c>"),an:w("X<c?>"),c:w("ef<hT>"),y:w("ef<c>"),q:w("fE"),cJ:w("C"),z:w("@"),S:w("p"),M:w("lO?"),bA:w("K<my>?"),h:w("S<c,@>?"),d:w("hT?"),fa:w("my?"),cK:w("Co?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aIG=new A.av(L.a0_,1,B.B,-1)
D.aJ4=new A.bs(B.A,Q.oC,B.A,Q.oC)
D.aJW=new A.aE(96,260,0,1/0)
D.aKb=new A.u(B.an,null,null,null,null,null,B.ac)
D.aLm=new A.u(B.x,null,Q.tO,B.KF,null,null,B.l)
D.aLr=new A.u(B.x,null,Q.tO,AS.KE,null,null,B.l)
D.aLZ=new A.u(B.x,null,Q.tO,null,null,null,B.l)
D.eqh=new A.H("Carregando o resumo do artigo...",null,B.hn,null,null,null,null,null,null,null,null)
D.cBV=w([BG.YY,B.a8,D.eqh],x.p)
D.b0t=new A.eg(B.C,B.d,B.F,B.i,null,B.j,null,0,D.cBV,null)
D.aRG=new A.cS(B.v,null,null,D.b0t,null)
D.nf=new A.F(1,0.6392156862745098,0.9019607843137255,0.20784313725490197,B.p)
D.byU=new A.a9(AE.pg,22,D.nf,null,null,null)
D.dnV=new A.B(B.ye,D.byU,null)
D.Cj=new A.cS(B.v,null,null,D.dnV,null)
D.YU=new A.ij(null,null,null,null,null,B.an,null,null,null,null)
D.aTO=new A.F(1,0.2,0.16470588235294117,0.07058823529411765,B.p)
D.Z6=new A.F(1,0.615686274509804,0.09019607843137255,0.30196078431372547,B.p)
D.Lt=new A.F(1,0.22745098039215686,0.13333333333333333,0.1568627450980392,B.p)
D.aUG=new A.F(1,0.21176470588235294,0.3254901960784314,0.0784313725490196,B.p)
D.aUR=new A.F(0.1803921568627451,0.47843137254901963,0.07058823529411765,0.12549019607843137,B.p)
D.ZC=new A.F(1,0.30196078431372547,0.48627450980392156,0.058823529411764705,B.p)
D.aXr=new A.F(1,0.16470588235294117,0.22745098039215686,0.07058823529411765,B.p)
D.aXG=new A.F(1,0.08235294117647059,0.3686274509803922,0.4588235294117647,B.p)
D.a_E=new A.F(1,0.24705882352941178,0.3843137254901961,0.07058823529411765,B.p)
D.Ma=new A.F(1,0.8,0.12156862745098039,0.23921568627450981,B.p)
D.aZv=new A.F(1,0.22745098039215686,0.11372549019607843,0.11372549019607843,B.p)
D.aZR=new A.F(1,0.47843137254901963,0.07058823529411765,0.12549019607843137,B.p)
D.a_T=new A.F(1,0.1411764705882353,0.18823529411764706,0.07058823529411765,B.p)
D.cow=w([B.K,B3.CH],x.Y)
D.c4H=new A.b1(B.aR,B.aU,B.P,D.cow,B4.a6e,null)
D.aLt=new A.u(null,null,null,null,null,D.c4H,B.l)
D.b2U=new A.cd(D.aLt,B.ax,null,null)
D.b4b=new A.iu(36,null,null,null,B.a0,null)
D.y7=new A.iu(1,null,null,null,B.d1,null)
D.b6z=new A.P(13,9,13,9)
D.b7x=new A.P(16,48,16,48)
D.ba1=new C.P_(y.W)
D.ba2=new C.P_(y.y)
D.ba4=new I.r7(4,null)
D.awY=new A.v(!0,B.f,null,null,null,null,16,B.ak,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ev5=new A.H("Lei Seca, artigo por artigo",null,D.awY,null,null,null,null,null,null,null,null)
D.baX=new A.aR(1,B.O,D.ev5,null)
D.em3=new A.H("C\xf3digo Penal, artigos 1 a 5",null,D.awY,null,null,null,null,null,null,null,null)
D.E8=new A.aR(1,B.O,D.em3,null)
D.bpN=new C.J9("Entre na sua conta para gerar este m\xe9todo.")
D.uU=new C.J9(y.Y)
D.bpO=new C.J9("Voc\xea atingiu o limite de gera\xe7\xe3o de hoje. Tente de novo amanh\xe3.")
D.bpP=new C.J9("A gera\xe7\xe3o de m\xe9todos \xe9 um recurso Premium.")
D.brS=new A.ah(61792,"MaterialIcons",!1)
D.buE=new A.a9(B.aV,40,B.np,null,null,null)
D.bqU=new A.ah(58673,"MaterialIcons",!1)
D.bvL=new A.a9(D.bqU,18,null,null,null,null)
D.brQ=new A.ah(61752,"MaterialIcons",!1)
D.bwL=new A.a9(D.brQ,20,B.f,null,null,null)
D.a54=new A.a9(B.dt,19,D.Ma,null,null,null)
D.byq=new A.a9(B.bY,20,Az.hR,null,null,null)
D.pr=new A.a9(Bp.v6,16,null,null,null,null)
D.btx=new A.a9(B.cW,null,D.nf,null,null,null)
D.bCs=new A.hi(null,null,null,null,null,null,null,null,null,null,null,"Artigo ou tema, por exemplo 5 ou tempo",null,Ad.lP,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.btx,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.dEH=new A.W("Direito Constitucional","Direitos fundamentais, controle de constitucionalidade e poderes")
D.dDA=new A.W("Direito Penal","Teoria do crime, tipicidade, penas e crimes em esp\xe9cie")
D.dDI=new A.W("Direito Administrativo","Atos, licita\xe7\xf5es, improbidade administrativa e agentes p\xfablicos")
D.dC1=new A.W("Direito Processual Penal","Inqu\xe9rito policial, provas, recursos e pris\xe3o")
D.dEs=new A.W("Direito Civil","Parte geral, obriga\xe7\xf5es, contratos, responsabilidade e fam\xedlia")
D.dDy=new A.W("Direito Processual Civil","Peti\xe7\xe3o inicial, tutela provis\xf3ria, recursos e execu\xe7\xe3o")
D.dIx=new A.W("Direito Tribut\xe1rio","Sistema tribut\xe1rio, compet\xeancia, imunidades e CTN")
D.dCb=new A.W("Direito do Trabalho","CLT, jornada, remunera\xe7\xe3o, estabilidade e rescis\xe3o")
D.c5w=w([D.dEH,D.dDA,D.dDI,D.dC1,D.dEs,D.dDy,D.dIx,D.dCb],x.L)
D.c5c=new C.jH("Frase do artigo","N\xe3o h\xe1 crime sem lei anterior que o defina.","N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.")
D.c5f=new C.jH("O que a lei precisa fazer antes","Definir a conduta como crime.","Prever a pena daquele crime.")
D.c55=new C.jH("Se faltar","N\xe3o h\xe1 crime para punir.","N\xe3o h\xe1 pena para aplicar.")
D.c5i=new C.jH("Nome da prote\xe7\xe3o","Legalidade e anterioridade da conduta.","Legalidade e anterioridade da san\xe7\xe3o.")
D.c53=new C.jH("Quem pode criar","S\xf3 lei do Congresso, nunca decreto, portaria ou medida provis\xf3ria.","S\xf3 lei do Congresso, com a pena cominada antes do fato.")
D.cdF=w([D.c5c,D.c5f,D.c55,D.c5i,D.c53],x.W)
D.cVQ=w(["Achar que basta existir lei: precisa ser anterior e trazer a pena.","Trocar crime por pena na segunda frase.","Esquecer que lei ben\xe9fica posterior retroage pelo artigo 2."],x.s)
D.aFe=new C.DL(1,"Anterioridade da lei penal (legalidade)",y.U,"Crime","Pena",D.cdF,"As duas frases s\xe3o duas travas: a primeira impede inventar crime depois do fato, a segunda impede inventar ou agravar pena sem previs\xe3o anterior. Analogia s\xf3 vale para favorecer.",D.cVQ,y.l,null)
D.c50=new C.jH("O que a lei nova faz","Deixa de considerar o fato crime.","Mant\xe9m o crime, mas favorece de qualquer modo.")
D.c5h=new C.jH("Efeito na pena","Cessa a execu\xe7\xe3o da pena.","Melhora a situa\xe7\xe3o, como pena menor ou novo benef\xedcio.")
D.c4Z=new C.jH("Efeitos da condena\xe7\xe3o","Cessam os efeitos penais, os civis continuam.","Aplica-se ao fato anterior, mesmo ap\xf3s o tr\xe2nsito em julgado.")
D.c4X=new C.jH("Onde est\xe1 no artigo","Caput.","Par\xe1grafo \xfanico.")
D.c52=new C.jH("E a lei severa","N\xe3o \xe9 abolitio, porque n\xe3o descriminaliza.","N\xe3o retroage nunca, vale a lei do tempo do fato.")
D.cn6=w([D.c50,D.c5h,D.c4Z,D.c4X,D.c52],x.W)
D.cYG=w(["Senten\xe7a definitiva n\xe3o impede a lei ben\xe9fica.","Na abolitio s\xf3 cessam os efeitos penais, os civis ficam.","N\xe3o confundir deixar de ser crime com continuar crime e s\xf3 melhorar."],x.s)
D.aFc=new C.DL(2,"Lei penal no tempo",y.i,"Abolitio criminis","Lei ben\xe9fica",D.cn6,"Descriminalizar apaga os efeitos penais. Favorecer volta no tempo e alcan\xe7a at\xe9 senten\xe7a definitiva. Piorar n\xe3o volta nunca.",D.cYG,y.Q,null)
D.c5b=new C.jH("Como nasce","Com prazo de dura\xe7\xe3o marcado na pr\xf3pria lei.","Para uma situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia.")
D.c58=new C.jH("Quando acaba","Na data prevista.","Quando cessam as circunst\xe2ncias que a determinaram.")
D.c4Y=new C.jH("Fato durante a vig\xeancia","Continua punido depois do prazo, pela ultratividade.","Continua punido depois da emerg\xeancia, pela ultratividade.")
D.c5a=new C.jH("Fim da lei \xe9 abolitio","N\xe3o, o artigo 3 manda aplicar a lei do tempo do fato.","N\xe3o, pelo mesmo motivo.")
D.c54=new C.jH("N\xe3o confundir com","Lei comum sem prazo.","Lei especial, que trata de mat\xe9ria espec\xedfica.")
D.csl=w([D.c5b,D.c58,D.c4Y,D.c5a,D.c54],x.W)
D.cUr=w(["Fim da lei tempor\xe1ria n\xe3o \xe9 abolitio criminis.","Excepcional \xe9 situa\xe7\xe3o anormal, especial \xe9 mat\xe9ria espec\xedfica.","Ultratividade vale para as duas, n\xe3o s\xf3 para a tempor\xe1ria."],x.s)
D.aFb=new C.DL(3,"Lei excepcional ou tempor\xe1ria",y.w,"Lei tempor\xe1ria","Lei excepcional",D.csl,"Muda o motivo de nascer e de acabar, mas o efeito \xe9 igual: quem praticou o fato durante a vig\xeancia responde por aquela lei mesmo depois do fim.",D.cUr,y.C,null)
D.c5d=new C.jH("\xc9 o tempo do crime","Sim, teoria da atividade.","N\xe3o, ainda que aconte\xe7a em outro momento.")
D.c5_=new C.jH("Exemplo do disparo","Disparo em dezembro marca o tempo do crime.","Morte em janeiro n\xe3o muda o tempo do crime.")
D.c51=new C.jH("Lei aplic\xe1vel","A do momento da conduta, se a nova for mais severa.","Lei nova severa do resultado n\xe3o alcan\xe7a a conduta.")
D.c59=new C.jH("Maioridade penal","Conta no momento da conduta.","N\xe3o conta no momento do resultado.")
D.c57=new C.jH("Crime permanente","A conduta se prolonga enquanto durar a perman\xeancia.","O resultado acompanha a perman\xeancia, sem virar o rel\xf3gio da regra geral.")
D.c7Q=w([D.c5d,D.c5_,D.c51,D.c59,D.c57],x.W)
D.ceT=w([y.V,"Artigo 4 \xe9 tempo e atividade, artigo 6 \xe9 lugar e ubiquidade.","Na omiss\xe3o, o tempo \xe9 quando devia agir e n\xe3o agiu."],x.s)
D.aFd=new C.DL(4,"Tempo do crime",y.I,"A\xe7\xe3o ou omiss\xe3o","Resultado",D.c7Q,"O rel\xf3gio do artigo 4 marca a conduta. Resultado posterior importa para consuma\xe7\xe3o e prova, mas n\xe3o desloca o tempo do crime. Lugar do crime \xe9 outro artigo, o 6, com a teoria da ubiquidade.",D.ceT,y.L,null)
D.c56=new C.jH("\xc9 extens\xe3o do territ\xf3rio","Onde quer que se encontre.","S\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente.")
D.c4W=new C.jH("Em porto estrangeiro","Continua extens\xe3o do territ\xf3rio brasileiro.","Em regra vale a lei daquele pa\xeds.")
D.c5e=new C.jH("Em alto-mar","Lei brasileira.","Lei brasileira.")
D.c4V=new C.jH("A servi\xe7o do governo","Entra na regra da p\xfablica, extens\xe3o onde estiver.","Se for mercante ou privada sem servi\xe7o do governo, vale a regra limitada.")
D.c5g=new C.jH("E a estrangeira privada aqui","N\xe3o \xe9 este lado da tabela: pelo \xa7 2\xba, em pouso, voo, porto ou mar territorial do Brasil, cai na lei brasileira.","Mesma regra do \xa7 2\xba para a estrangeira privada que est\xe1 aqui dentro.")
D.cX4=w([D.c56,D.c4W,D.c5e,D.c4V,D.c5g],x.W)
D.cVU=w(["Embaixada estrangeira \xe9 territ\xf3rio brasileiro inviol\xe1vel, n\xe3o territ\xf3rio do outro pa\xeds.","Navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar, s\xf3 em alto-mar.","Mar territorial de 12 milhas n\xe3o se confunde com zona econ\xf4mica exclusiva."],x.s)
D.aFa=new C.DL(5,"Territorialidade",y.O,"Brasileira p\xfablica","Brasileira privada",D.cX4,"Territ\xf3rio nacional manda pela lei brasileira. A bandeira p\xfablica leva o territ\xf3rio junto para qualquer lugar, a privada brasileira s\xf3 em alto-mar, e a estrangeira privada que est\xe1 aqui dentro tamb\xe9m cai na lei brasileira pelo par\xe1grafo 2\xba.",D.cVU,y.j,null)
D.PR=w([D.aFe,D.aFc,D.aFb,D.aFd,D.aFa],x.u)
D.c75=w(["S\xfamulas Vinculantes","STF","STJ","TST","TSE","STM"],x.s)
D.c8e=w(["conceituais","cornell","feynman","sq3r","comparativas","fluxograma","mapas","palacio"],x.s)
D.c8W=w(["imagem_url","imagem","cena_url","personagem_url"],x.s)
D.cac=w(["primeira_coluna","coluna_a","primeiro_lado","lado_a"],x.s)
D.ccf=w(["palacio","cenario","descricao","ideia_central"],x.s)
D.dvR=new C.qi("J\xe1 existia lei definindo esse fato como crime antes dele acontecer?","Segue para a pena","Para aqui",null,"N\xc3O H\xc1 CRIME. Sem lei anterior definindo, ningu\xe9m pode ser punido por esse fato. \xc9 a primeira frase do artigo 1\xba.")
D.dvS=new C.qi("Essa lei anterior j\xe1 previa a pena para esse crime?","Pode punir","Para aqui","PODE PUNIR. Lei anterior definiu o crime e j\xe1 cominou a pena. Legalidade cumprida, respeitados os demais requisitos do caso.","N\xc3O H\xc1 PENA. Crime definido sem pena previamente cominada n\xe3o pode ser punido. \xc9 a segunda frase do artigo 1\xba.")
D.cYW=w([D.dvR,D.dvS],x.l)
D.cbw=w(["Achar que basta existir lei: ela precisa ser anterior ao fato e j\xe1 trazer a pena.","Decreto, portaria e medida provis\xf3ria n\xe3o criam crime: lei aqui \xe9 lei do Congresso.","Analogia para punir \xe9 proibida: s\xf3 vale para favorecer a pessoa."],x.s)
D.aFp=new C.up(1,"Anterioridade da lei penal (legalidade)",D.cYW,"Conduta praticada hoje s\xf3 vira crime por lei de amanh\xe3: na primeira pergunta a resposta \xe9 N\xc3O, o fluxo para e n\xe3o h\xe1 crime para quem agiu hoje. A lei nova s\xf3 alcan\xe7a fatos de amanh\xe3 em diante, salvo se favorecer, que \xe9 o artigo 2\xba.",D.cbw,y.l,null)
D.dw_=new C.qi("A lei nova deixou de considerar o fato crime?","Abolitio criminis","Segue","ABOLITIO CRIMINIS. Ningu\xe9m pode ser punido, cessam a execu\xe7\xe3o e os efeitos penais da condena\xe7\xe3o. Os efeitos civis, como indenizar a v\xedtima, continuam.",null)
D.dvX=new C.qi("A lei nova, de qualquer modo, favorece o agente?","Retroage","N\xe3o retroage","LEI BEN\xc9FICA RETROAGE. Aplica-se aos fatos anteriores, ainda que j\xe1 decididos por senten\xe7a transitada em julgado. Quem aplica depois do tr\xe2nsito \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.","LEI SEVERA N\xc3O RETROAGE. Vale a lei do tempo do fato. A lei nova mais dura s\xf3 alcan\xe7a fatos praticados depois dela.")
D.ck4=w([D.dw_,D.dvX],x.l)
D.cLa=w(["Senten\xe7a definitiva n\xe3o impede a lei ben\xe9fica: o par\xe1grafo \xfanico manda aplicar.","Na abolitio cessam s\xf3 os efeitos penais, os civis permanecem.","N\xe3o confundir abolitio criminis, deixa de ser crime, com lei ben\xe9fica, continua crime s\xf3 melhora."],x.s)
D.aFs=new C.up(2,"Lei penal no tempo",D.ck4,"Condenado a 4 anos com senten\xe7a definitiva, lei nova reduz a pena para 2 anos: primeira pergunta N\xc3O, segunda SIM, o benef\xedcio volta e alcan\xe7a o condenado. Se a lei nova descriminalizasse, parava j\xe1 na primeira pergunta.",D.cLa,y.Q,null)
D.dvW=new C.qi("O fato foi praticado durante a vig\xeancia dessa lei?","Segue","Regra geral",null,"FORA DO ARTIGO 3\xba. Fato fora do per\xedodo especial segue a regra geral dos artigos 1\xba e 2\xba, lei do tempo do fato e benef\xedcio retroagindo.")
D.dvZ=new C.qi("O per\xedodo acabou ou a circunst\xe2ncia excepcional cessou?","Ultratividade","Vig\xeancia normal","ULTRATIVIDADE. Mesmo com o per\xedodo decorrido ou a circunst\xe2ncia cessada, a lei excepcional ou tempor\xe1ria continua se aplicando ao fato do tempo dela. Esperar o prazo passar n\xe3o apaga a puni\xe7\xe3o.","APLICA\xc7\xc3O NORMAL. A lei especial ainda est\xe1 vigente, ent\xe3o ela se aplica ao fato como qualquer lei em vigor.")
D.cyU=w([D.dvW,D.dvZ],x.l)
D.cnk=w(["Fim da lei tempor\xe1ria n\xe3o \xe9 abolitio criminis: o artigo 3\xba manda o contr\xe1rio.","Lei tempor\xe1ria tem prazo na pr\xf3pria lei, excepcional dura enquanto durar a situa\xe7\xe3o anormal.","N\xe3o confundir lei excepcional, situa\xe7\xe3o anormal, com lei especial, mat\xe9ria espec\xedfica."],x.s)
D.aFr=new C.up(3,"Lei excepcional ou tempor\xe1ria",D.cyU,"Lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Furto no evento, processo terminando meses depois: primeira SIM, segunda SIM, vale a lei do evento pela ultratividade.",D.cnk,y.C,null)
D.dvV=new C.qi("O resultado aconteceu em momento diferente da a\xe7\xe3o ou omiss\xe3o?","Vale a conduta","Mesmo momento",null,"TEMPO \xdaNICO. A\xe7\xe3o e resultado no mesmo momento, esse \xe9 o tempo do crime, sem conflito para resolver.")
D.dvY=new C.qi("\xc9 crime permanente, que se prolonga no tempo, como sequestro?","Enquanto durar","Momento da conduta","ENQUANTO DURAR A PERMAN\xcaNCIA o crime est\xe1 sendo praticado. Lei nova durante a perman\xeancia pode se aplicar, porque a conduta continua.","TEMPO DA A\xc7\xc3O OU OMISS\xc3O. Teoria da atividade: vale o momento da conduta, ainda que o resultado venha depois. Lei aplic\xe1vel e maioridade se contam na conduta.")
D.cGO=w([D.dvV,D.dvY],x.l)
D.cJB=w([y.V,"Artigo 4\xba \xe9 tempo, teoria da atividade. Artigo 6\xba \xe9 lugar, teoria da ubiquidade.","Na omiss\xe3o, o tempo \xe9 quando a pessoa devia agir e n\xe3o agiu."],x.s)
D.aFt=new C.up(4,"Tempo do crime",D.cGO,"Disparo em dezembro, morte em janeiro: resultado em momento diferente, n\xe3o \xe9 permanente, tempo do crime \xe9 dezembro. Lei nova mais severa de janeiro n\xe3o alcan\xe7a o disparo, e a idade penal se conta em dezembro.",D.cJB,y.L,null)
D.dvQ=new C.qi("Foi no territ\xf3rio nacional, solo, subsolo, mar territorial de 12 milhas ou espa\xe7o a\xe9reo?","Lei brasileira","Segue","LEI BRASILEIRA, caput do artigo 5\xba, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional.",null)
D.dvU=new C.qi("Foi a bordo de embarca\xe7\xe3o ou aeronave brasileira p\xfablica ou a servi\xe7o do governo?","Extens\xe3o do territ\xf3rio","Segue","LEI BRASILEIRA, \xa7 1\xba. Embarca\xe7\xe3o e aeronave p\xfablicas ou a servi\xe7o do governo s\xe3o extens\xe3o do territ\xf3rio nacional onde quer que se encontrem.",null)
D.dvT=new C.qi("Foi a bordo de embarca\xe7\xe3o ou aeronave brasileira mercante ou privada em alto-mar ou no espa\xe7o a\xe9reo correspondente?","Extens\xe3o do territ\xf3rio","Segue","LEI BRASILEIRA, \xa7 1\xba. A privada brasileira s\xf3 \xe9 extens\xe3o do territ\xf3rio em alto-mar ou no espa\xe7o a\xe9reo correspondente.",null)
D.dw0=new C.qi("Foi a bordo de aeronave ou embarca\xe7\xe3o estrangeira privada em pouso, voo, porto ou mar territorial do Brasil?","Lei brasileira","Fora do artigo 5\xba","LEI BRASILEIRA, \xa7 2\xba. Estrangeira privada que est\xe1 aqui dentro fica sujeita \xe0 lei brasileira.","FORA DO ARTIGO 5\xba. Em regra vale a lei do lugar do crime, e a lei brasileira s\xf3 entra se for caso de extraterritorialidade do artigo 7\xba.")
D.cDc=w([D.dvQ,D.dvU,D.dvT,D.dw0],x.l)
D.cQv=w(["Embaixada estrangeira n\xe3o \xe9 territ\xf3rio do outro pa\xeds: \xe9 brasileiro inviol\xe1vel, quem protege \xe9 a imunidade da pessoa.","Navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar. O p\xfablico \xe9 onde estiver.","Mar territorial \xe9 12 milhas: zona econ\xf4mica exclusiva n\xe3o \xe9 territ\xf3rio penal."],x.s)
D.aFq=new C.up(5,"Territorialidade",D.cDc,"Furto em navio mercante brasileiro em alto-mar: N\xc3O, N\xc3O, SIM, lei brasileira pelo \xa7 1\xba. O mesmo furto com o navio atracado em porto estrangeiro: N\xc3O em tudo, fora do artigo 5\xba. Furto em navio estrangeiro privado em porto brasileiro: SIM na \xfaltima, \xa7 2\xba.",D.cQv,y.j,null)
D.Q2=w([D.aFp,D.aFs,D.aFr,D.aFt,D.aFq],x.F)
D.chl=w(["anotacoes","notas","conteudo_principal","explicacao"],x.s)
D.zc=w(["frase_guardar","frase_para_guardar","frase"],x.s)
D.clq=w(["explorar","survey","visao_geral","exploracao"],x.s)
D.cay=w(["O que precisa existir antes do fato?","Crime e pena s\xe3o a mesma exig\xeancia?","Juiz pode criar crime por analogia?","Medida provis\xf3ria pode criar crime?","Qual \xe9 a pegadinha cl\xe1ssica?"],x.s)
D.coB=w(["Dois princ\xedpios em um artigo: legalidade (s\xf3 lei define crime) e anterioridade (a lei precisa ser anterior ao fato).","Primeira frase protege a conduta: sem lei anterior definindo, n\xe3o h\xe1 crime.","Segunda frase protege a pena: sem comina\xe7\xe3o legal pr\xe9via, n\xe3o h\xe1 pena. N\xe3o basta o crime existir, a pena tamb\xe9m precisa estar prevista antes.","Lei aqui \xe9 lei em sentido estrito, aprovada pelo Congresso. Decreto, portaria e medida provis\xf3ria n\xe3o criam crime nem pena.","Analogia em preju\xedzo do r\xe9u \xe9 proibida. Analogia em favor do r\xe9u \xe9 admitida.","A lei precisa ser certa e clara: tipo penal vago demais fere a legalidade.","Base constitucional: Constitui\xe7\xe3o Federal, art. 5\xba, XXXIX, com a mesma reda\xe7\xe3o.","Exemplo: conduta praticada hoje s\xf3 \xe9 crime se j\xe1 havia lei definindo esse crime antes de hoje. Lei criada amanh\xe3 n\xe3o volta para punir o fato de hoje, salvo se favorecer, que \xe9 o artigo 2."],x.s)
D.ceA=w(["Confundir anterioridade com irretroatividade absoluta: lei posterior ben\xe9fica retroage, artigo 2.","Achar que basta existir lei: ela precisa ser anterior e prever a pena.","Trocar crime por pena na segunda frase."],x.s)
D.aFg=new C.DM(1,"Anterioridade da lei penal (legalidade)",y.U,D.cay,D.coB,D.ceA,"Sem lei anterior definindo o crime e cominando a pena, ningu\xe9m pode ser punido. \xc9 a trava de seguran\xe7a do Direito Penal contra puni\xe7\xe3o surpresa.",y.l,null)
D.caA=w(["O que \xe9 abolitio criminis?","Lei nova mais ben\xe9fica volta no tempo?","E se j\xe1 houve tr\xe2nsito em julgado?","Lei nova mais severa pode retroagir?","Efeitos civis tamb\xe9m cessam?"],x.s)
D.cfd=w(["Caput trata da abolitio criminis: lei posterior deixa de considerar o fato crime. Cessa a execu\xe7\xe3o da pena e os efeitos penais da condena\xe7\xe3o.","Par\xe1grafo \xfanico trata da lei posterior mais ben\xe9fica, novatio legis in mellius: aplica-se aos fatos anteriores, mesmo com senten\xe7a transitada em julgado.","Lei posterior mais severa, novatio legis in pejus, nunca retroage. Vale a lei do tempo do fato, tempus regit actum.","A retroatividade ben\xe9fica alcan\xe7a qualquer favor: pena menor, novo benef\xedcio, causa de extin\xe7\xe3o, mudan\xe7a de regime.","Cessam os efeitos penais, n\xe3o os civis: a obriga\xe7\xe3o de indenizar a v\xedtima permanece.",y.T,"Exemplo: fato era crime com pena de 4 anos. Lei nova reduz para 2 anos ou descriminaliza. A pessoa condenada, mesmo com senten\xe7a definitiva, recebe o benef\xedcio."],x.s)
D.clC=w(["Dizer que tr\xe2nsito em julgado impede a lei ben\xe9fica: n\xe3o impede, o par\xe1grafo \xfanico diz o contr\xe1rio.","Confundir abolitio criminis (deixa de ser crime) com lei mais ben\xe9fica (continua crime, s\xf3 melhora).",y.X],x.s)
D.aFi=new C.DM(2,"Lei penal no tempo",y.i,D.caA,D.cfd,D.clC,"Lei penal nova s\xf3 volta no tempo para ajudar. Se descriminaliza, apaga os efeitos penais. Se apenas favorece, aplica-se mesmo ap\xf3s o tr\xe2nsito em julgado. Se piora, n\xe3o retroage nunca.",y.Q,null)
D.cyw=w(["Lei tempor\xe1ria tem prazo marcado?","E a lei excepcional, depende de qu\xea?","Acabou a vig\xeancia, o fato antigo escapa?","Isso fere a retroatividade ben\xe9fica?","Qual exemplo cl\xe1ssico cai em prova?"],x.s)
D.cwl=w(["Lei tempor\xe1ria nasce com data para acabar, escrita na pr\xf3pria lei. Lei excepcional nasce para uma situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia, e dura enquanto durar a circunst\xe2ncia.","Regra do artigo: o fato praticado durante a vig\xeancia continua punido mesmo depois que a lei acaba. \xc9 a ultratividade da lei excepcional ou tempor\xe1ria.","Sem essa regra, bastaria esperar a lei caducar para escapar da puni\xe7\xe3o, e a lei perderia a for\xe7a justamente no per\xedodo em que mais precisava valer.","N\xe3o \xe9 exce\xe7\xe3o \xe0 proibi\xe7\xe3o de retroagir para prejudicar: aplica-se a lei do tempo do fato, que \xe9 exatamente a lei excepcional ou tempor\xe1ria vigente na \xe9poca.","Tamb\xe9m n\xe3o \xe9 abolitio criminis do artigo 2: o fim do prazo n\xe3o significa que o Estado deixou de considerar o fato crime, s\xf3 que o per\xedodo especial terminou.","Exemplo: lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Quem furtou no evento responde por ela mesmo se o julgamento acontecer depois do evento."],x.s)
D.ccI=w(["Achar que, revogada ou expirada a lei tempor\xe1ria, vale a abolitio criminis: n\xe3o vale, o artigo 3 manda aplicar a lei da \xe9poca do fato.","Confundir lei excepcional com lei especial: especial \xe9 a que trata de mat\xe9ria espec\xedfica, excepcional \xe9 a feita para situa\xe7\xe3o anormal.","Dizer que a ultratividade s\xf3 vale para lei tempor\xe1ria: vale para as duas, excepcional e tempor\xe1ria."],x.s)
D.aFh=new C.DM(3,"Lei excepcional ou tempor\xe1ria",y.w,D.cyw,D.cwl,D.ccI,"Lei feita para um per\xedodo ou para uma emerg\xeancia continua valendo para os fatos daquele per\xedodo, mesmo depois de acabar. Quem praticou o fato durante a vig\xeancia n\xe3o escapa esperando o prazo passar.",y.C,null)
D.ceG=w(["Crime se conta pela a\xe7\xe3o ou pelo resultado?","E se a v\xedtima morre dias depois?","Para que serve saber o tempo do crime?","Qual teoria o C\xf3digo adotou?","E no crime permanente, muda?"],x.s)
D.cFe=w(["O C\xf3digo adotou a teoria da atividade: o crime se considera praticado no momento da a\xe7\xe3o ou da omiss\xe3o, n\xe3o no momento do resultado.","Exemplo: disparo feito em dezembro, v\xedtima morre em janeiro. O tempo do crime \xe9 dezembro, quando houve a a\xe7\xe3o.","Saber o tempo do crime define qual lei se aplica, se o agente j\xe1 era maior de idade, se havia lei anterior e a contagem de prazos como a prescri\xe7\xe3o em alguns casos.","Se entre a a\xe7\xe3o e o resultado entrar lei nova mais severa, vale a lei do tempo da a\xe7\xe3o, porque \xe9 esse o tempo do crime. Lei nova ben\xe9fica continua retroagindo pelo artigo 2.",y.D,"Crime permanente, como sequestro, se prolonga no tempo: enquanto durar a perman\xeancia, o crime est\xe1 sendo praticado, e lei nova pode alcan\xe7ar o per\xedodo de vig\xeancia dela."],x.s)
D.cdl=w(["Usar o momento do resultado, teoria do resultado: o C\xf3digo n\xe3o adotou essa teoria para o tempo do crime.","Confundir tempo do crime, artigo 4, com lugar do crime, artigo 6, que usa outra teoria, a da ubiquidade.","Achar que maioridade se conta na morte da v\xedtima: conta no momento da a\xe7\xe3o."],x.s)
D.aFf=new C.DM(4,"Tempo do crime",y.I,D.ceG,D.cFe,D.cdl,"O rel\xf3gio do crime marca a a\xe7\xe3o ou a omiss\xe3o, n\xe3o o resultado. \xc9 esse momento que decide a lei aplic\xe1vel e a idade penal do agente.",y.L,null)
D.cdo=w(["Crime no Brasil, lei de quem?","Navio brasileiro em alto-mar \xe9 territ\xf3rio?","E navio estrangeiro em porto brasileiro?","Embaixada \xe9 territ\xf3rio do outro pa\xeds?","Tratado internacional pode afastar a lei brasileira?"],x.s)
D.cb7=w(["Regra geral, territorialidade: crime cometido no territ\xf3rio nacional se julga pela lei brasileira, respeitados tratados e regras de direito internacional.","Territ\xf3rio nacional \xe9 solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo acima deles. Zona econ\xf4mica exclusiva, al\xe9m das 12 milhas, n\xe3o \xe9 territ\xf3rio para esse fim.","Par\xe1grafo 1\xba, extens\xe3o do territ\xf3rio: embarca\xe7\xe3o e aeronave brasileiras p\xfablicas ou a servi\xe7o do governo s\xe3o territ\xf3rio brasileiro onde quer que estejam.","Par\xe1grafo 1\xba, segunda parte: embarca\xe7\xe3o e aeronave brasileiras mercantes ou privadas tamb\xe9m s\xe3o extens\xe3o, mas s\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente. Em porto estrangeiro, vale em regra a lei daquele pa\xeds.","Par\xe1grafo 2\xba, o caminho inverso: crime a bordo de aeronave estrangeira privada em pouso ou voo no Brasil, ou de embarca\xe7\xe3o estrangeira privada em porto ou mar territorial brasileiro, tamb\xe9m cai na lei brasileira.","Embaixada n\xe3o \xe9 territ\xf3rio estrangeiro: \xe9 territ\xf3rio brasileiro com inviolabilidade. O que protege o diplomata \xe9 a imunidade da pessoa, n\xe3o o ch\xe3o da embaixada.","Exemplo: furto dentro de navio mercante brasileiro em alto-mar, lei brasileira. O mesmo furto com o navio atracado em porto estrangeiro, em regra lei do porto."],x.s)
D.cD1=w(["Dizer que embaixada estrangeira \xe9 territ\xf3rio do pa\xeds dela: n\xe3o \xe9, \xe9 inviol\xe1vel, mas continua territ\xf3rio brasileiro.","Achar que navio privado brasileiro \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar, diferente do navio p\xfablico, que \xe9 extens\xe3o onde estiver.","Confundir mar territorial, 12 milhas, com zona econ\xf4mica exclusiva, que n\xe3o entra como territ\xf3rio penal."],x.s)
D.aFj=new C.DM(5,"Territorialidade",y.O,D.cdo,D.cb7,D.cD1,"Crime em territ\xf3rio brasileiro, lei brasileira. Navios e aeronaves do governo levam o territ\xf3rio junto para qualquer lugar, os privados brasileiros s\xf3 em alto-mar ou espa\xe7o a\xe9reo correspondente, e os estrangeiros privados caem na lei brasileira quando est\xe3o aqui.",y.j,null)
D.aaK=w([D.aFg,D.aFi,D.aFh,D.aFf,D.aFj],x.n)
D.co3=w(["segunda_coluna","coluna_b","segundo_lado","lado_b"],x.s)
D.c6x=w(["Trava comum: achar que basta existir lei. N\xe3o basta, a lei precisa ser anterior ao fato e j\xe1 trazer a pena prevista.","Trava comum: confundir crime com pena. S\xe3o duas exig\xeancias separadas, uma em cada frase do artigo.","Trava comum: pensar que decreto, portaria ou medida provis\xf3ria criam crime. N\xe3o criam, lei aqui \xe9 lei aprovada pelo Congresso.","Trava comum: analogia. Usar lei parecida para punir \xe9 proibido. Analogia s\xf3 vale para favorecer a pessoa."],x.s)
D.cp1=w(["Explique, sem olhar, por que a lei precisa vir antes do fato.","Qual \xe9 a diferen\xe7a entre a primeira e a segunda frase do artigo?","Por que medida provis\xf3ria n\xe3o pode criar crime?","Quando a analogia \xe9 permitida no Direito Penal?"],x.s)
D.cbd=w(["Dizer que a lei posterior nunca alcan\xe7a fato antigo: alcan\xe7a se favorecer, artigo 2.","Trocar crime por pena na segunda frase.","Achar que lei vaga e confusa serve: a lei precisa ser certa e clara."],x.s)
D.aFo=new C.DN(1,"Anterioridade da lei penal (legalidade)",y.U,"Ningu\xe9m pode ser punido por uma regra que ainda n\xe3o existia. Antes de a pessoa fazer qualquer coisa, j\xe1 precisa existir uma lei dizendo duas coisas: aquilo \xe9 crime e a pena \xe9 esta. Sem aviso anterior, n\xe3o h\xe1 puni\xe7\xe3o.","\xc9 como o jogo que s\xf3 pode punir a falta que j\xe1 estava na regra antes da partida come\xe7ar. O juiz n\xe3o pode inventar uma falta nova no meio do jogo e expulsar o jogador por ela.","Hoje uma conduta n\xe3o \xe9 crime. Amanh\xe3 o Congresso cria uma lei tornando essa conduta crime. Quem fez a conduta hoje n\xe3o responde por ela, porque quando fez n\xe3o havia lei. A lei nova s\xf3 vale para fatos de amanh\xe3 em diante, salvo se favorecer, que \xe9 o artigo 2.",D.c6x,D.cp1,D.cbd,y.l,null)
D.crp=w(["Trava comum: confundir abolitio criminis com lei mais ben\xe9fica. Na abolitio, deixa de ser crime. Na lei ben\xe9fica, continua crime, s\xf3 melhora a situa\xe7\xe3o.","Trava comum: achar que tr\xe2nsito em julgado trava tudo. N\xe3o trava, o par\xe1grafo \xfanico manda aplicar a lei ben\xe9fica mesmo assim.","Trava comum: pensar que cessam todos os efeitos. Cessam os penais, a obriga\xe7\xe3o de indenizar a v\xedtima continua.",y.T],x.s)
D.caI=w(["Explique a diferen\xe7a entre abolitio criminis e lei mais ben\xe9fica.","Por que a lei severa nova n\xe3o volta no tempo?","O que acontece com a indeniza\xe7\xe3o \xe0 v\xedtima quando o crime \xe9 abolido?","Quem aplica o benef\xedcio depois do tr\xe2nsito em julgado?"],x.s)
D.c8E=w(["Dizer que senten\xe7a definitiva impede a lei ben\xe9fica: n\xe3o impede.","Achar que cessam os efeitos civis junto com os penais: s\xf3 os penais cessam.","Confundir lei ben\xe9fica com abolitio criminis."],x.s)
D.aFk=new C.DN(2,"Lei penal no tempo",y.i,"Se a lei nova ajuda a pessoa, ela volta no tempo e ajuda quem j\xe1 fez o fato, mesmo quem j\xe1 foi condenado de forma definitiva. Se a lei nova piora, ela s\xf3 vale para o futuro. E se a lei nova diz que aquilo nem crime \xe9 mais, a puni\xe7\xe3o acaba.","\xc9 como a promo\xe7\xe3o da loja que vale tamb\xe9m para quem comprou ontem, mas o aumento de pre\xe7o de hoje n\xe3o pode ser cobrado de quem comprou ontem. Benef\xedcio volta, preju\xedzo n\xe3o.","Uma pessoa foi condenada a 4 anos e a senten\xe7a j\xe1 transitou em julgado. Depois, uma lei nova reduz a pena desse crime para 2 anos. Ela recebe o benef\xedcio mesmo assim. Se a lei nova descriminalizar a conduta, a execu\xe7\xe3o da pena e os efeitos penais cessam.",D.crp,D.caI,D.c8E,y.Q,null)
D.ck2=w(["Trava comum: lei tempor\xe1ria tem prazo marcado na pr\xf3pria lei. Lei excepcional dura enquanto durar a situa\xe7\xe3o anormal.","Trava comum: achar que o fim da lei \xe9 abolitio criminis. N\xe3o \xe9, o Estado n\xe3o deixou de considerar o fato crime, s\xf3 o per\xedodo especial terminou.","Trava comum: pensar que isso fere a proibi\xe7\xe3o de retroagir para prejudicar. N\xe3o fere, aplica-se a lei do tempo do fato.","O nome t\xe9cnico \xe9 ultratividade: a lei continua produzindo efeito depois de acabar, para os fatos do tempo dela."],x.s)
D.cqE=w(["Qual \xe9 a diferen\xe7a entre lei tempor\xe1ria e lei excepcional?","Por que o fim do prazo n\xe3o apaga a puni\xe7\xe3o?","Isso \xe9 exce\xe7\xe3o ao artigo 2? Explique.","D\xea um exemplo seu de lei tempor\xe1ria."],x.s)
D.cgc=w(["Aplicar abolitio criminis quando a lei tempor\xe1ria expira: o artigo 3 manda o contr\xe1rio.","Confundir lei excepcional com lei especial: especial trata de mat\xe9ria espec\xedfica, excepcional nasce de situa\xe7\xe3o anormal.","Dizer que a ultratividade s\xf3 vale para lei tempor\xe1ria: vale para as duas."],x.s)
D.aFl=new C.DN(3,"Lei excepcional ou tempor\xe1ria",y.w,"Lei feita para um per\xedodo curto ou para uma emerg\xeancia continua valendo para quem praticou o fato naquele per\xedodo, mesmo depois que ela acaba. Ningu\xe9m escapa s\xf3 esperando o prazo passar.","\xc9 como a regra especial do campeonato: quem fez a falta durante o torneio responde pela regra do torneio, mesmo se o julgamento acontecer depois que o campeonato terminou.","Uma lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Quem furtou no evento responde por essa lei, ainda que o processo s\xf3 termine meses depois do evento. O mesmo vale para lei excepcional de guerra, calamidade ou epidemia.",D.ck2,D.cqE,D.cgc,y.C,null)
D.csK=w(["Trava comum: usar o momento do resultado. O C\xf3digo adotou a teoria da atividade, a\xe7\xe3o ou omiss\xe3o.","Trava comum: confundir tempo do crime, artigo 4, com lugar do crime, artigo 6, que usa a teoria da ubiquidade.",y.D,y.G],x.s)
D.cDE=w(["Explique a teoria da atividade com um exemplo seu.","Se a v\xedtima morre dias depois, qual lei se aplica?","A idade penal se conta na a\xe7\xe3o ou no resultado?","O que muda no crime permanente?"],x.s)
D.cd9=w(["Usar a teoria do resultado para o tempo do crime: n\xe3o foi a adotada.","Confundir artigo 4, tempo, com artigo 6, lugar do crime.","Contar a maioridade na morte da v\xedtima: conta na a\xe7\xe3o."],x.s)
D.aFn=new C.DN(4,"Tempo do crime",y.I,"O rel\xf3gio do crime marca a hora em que a pessoa agiu, ou deixou de agir quando devia, e n\xe3o a hora em que o resultado aconteceu. \xc9 a a\xe7\xe3o que conta para saber quando o crime foi praticado.","\xc9 como a foto do momento em que a pedra \xe9 atirada. O vidro pode quebrar um segundo depois, mas o ato aconteceu no arremesso, e \xe9 esse instante que a lei olha.","Disparo feito em dezembro, v\xedtima morre em janeiro. O tempo do crime \xe9 dezembro. Se entre dezembro e janeiro entrar lei nova mais severa, vale a lei de dezembro. A maioridade do agente tamb\xe9m se conta em dezembro, na a\xe7\xe3o.",D.csK,D.cDE,D.cd9,y.L,null)
D.cMg=w(["Trava comum: embaixada estrangeira n\xe3o \xe9 territ\xf3rio do outro pa\xeds. \xc9 territ\xf3rio brasileiro inviol\xe1vel, e quem protege o diplomata \xe9 a imunidade da pessoa.","Trava comum: territ\xf3rio \xe9 solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo. Zona econ\xf4mica exclusiva n\xe3o \xe9 territ\xf3rio penal.","Trava comum: navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar, s\xf3 em alto-mar. O p\xfablico \xe9 extens\xe3o onde estiver.","Tratados e regras de direito internacional podem afastar a lei brasileira em casos previstos."],x.s)
D.c6I=w(["Explique a diferen\xe7a entre o par\xe1grafo 1\xba e o par\xe1grafo 2\xba.","Por que embaixada n\xe3o \xe9 territ\xf3rio estrangeiro?","Navio privado brasileiro em porto estrangeiro, lei de quem?","O que entra no territ\xf3rio nacional para o Direito Penal?"],x.s)
D.c5L=w(["Dizer que embaixada \xe9 territ\xf3rio do pa\xeds dela: \xe9 inviol\xe1vel, mas continua brasileira.",y.o,"Confundir mar territorial, 12 milhas, com zona econ\xf4mica exclusiva."],x.s)
D.aFm=new C.DN(5,"Territorialidade",y.O,"Crime cometido no Brasil se julga pela lei brasileira. Navio e avi\xe3o do governo brasileiro carregam um peda\xe7o do Brasil junto, onde estiverem. Navio e avi\xe3o privados brasileiros s\xf3 s\xe3o peda\xe7o do Brasil em alto-mar ou no espa\xe7o a\xe9reo correspondente. E crime em navio ou avi\xe3o estrangeiro privado que est\xe1 aqui tamb\xe9m cai na lei brasileira.","Pense no territ\xf3rio como a casa. Quem comete crime dentro da casa responde pela regra da casa. O carro oficial da casa leva a regra junto para qualquer lugar. O carro particular s\xf3 leva a regra quando est\xe1 na estrada de ningu\xe9m, o alto-mar. E o carro do vizinho estacionado na sua garagem fica sujeito \xe0 regra da sua casa.","Furto dentro de navio mercante brasileiro em alto-mar: lei brasileira. O mesmo furto com o navio atracado em porto estrangeiro: em regra, lei do porto. Furto em navio estrangeiro privado em porto brasileiro: lei brasileira, par\xe1grafo 2\xba.",D.cMg,D.c6I,D.c5L,y.j,null)
D.abi=w([D.aFo,D.aFk,D.aFl,D.aFn,D.aFm],x.o)
D.dGs=new A.W("materias","Mat\xe9rias")
D.dCB=new A.W("lei-seca","Lei Seca")
D.dDw=new A.W("sumulas","S\xfamulas")
D.cqJ=w([D.dGs,D.dCB,D.dDw],x.L)
D.cvi=w(["analogia","analogias"],x.s)
D.cwn=w(["blocos","secoes","topicos"],x.s)
D.cxS=w(["complemento","explicacao"],x.s)
D.cy3=w(["conclusao","sintese","resumo"],x.s)
D.cAQ=w([],x.x)
D.cAR=w([],x.C)
D.G3=w([],x.a)
D.adn=w([],x.Q)
D.cAS=w([],x.T)
D.adm=w([],x.b)
D.adX=w(["exemplo","exemplo_texto","caso"],x.s)
D.vy=w(["texto_lei","texto_artigo","artigo_texto","texto_integral"],x.s)
D.cEx=w(["comodos","lugares","estacoes","paradas","rota"],x.s)
D.cFs=w(["sintese","resumo_geral","resumo","ideia_central"],x.s)
D.cFQ=w(["ideia_central","ideia","conceito"],x.s)
D.cG6=w(["inicio","comeco","fato"],x.s)
D.cGE=w(["ensine_de_volta","ensinar_de_volta","perguntas"],x.s)
D.cIL=w(["explique_simples","explicacao_simples","explicacao","ideia_central","conceito"],x.s)
D.cIS=w(["lacunas"],x.s)
D.cIT=w(["lacunas","onde_trava"],x.s)
D.cIZ=w(["leitura","read","ler","anotacoes"],x.s)
D.cJ0=w(["linhas","tabela","comparacao"],x.s)
D.cNz=w(["passos","decisoes","fluxo","etapas"],x.s)
D.cNL=w(["pegadinhas","armadilhas"],x.s)
D.cNO=w(["percurso","revisao"],x.s)
D.cNP=w(["perguntas"],x.s)
D.cNQ=w(["perguntas","perguntas_revisao"],x.s)
D.cNR=w(["perguntas","question","questoes"],x.s)
D.aN4=new A.bw(0,B.am,B.a_d,B.iu,18)
D.R5=w([D.aN4],A.D("o<bw>"))
D.cPS=w(["ramos","galhos","topicos","secoes"],x.s)
D.cPZ=w(["recitar","recite","recitacao"],x.s)
D.cQ1=w(["revisar","review","revisao"],x.s)
D.cTa=w(["termos"],x.s)
D.c_m=new C.cl("cf","Constitui\xe7\xe3o Federal de 1988","CF/88")
D.c_S=new C.cl("cp","C\xf3digo Penal","CP")
D.bZW=new C.cl("cc","C\xf3digo Civil","CC")
D.c_x=new C.cl("cpc","C\xf3digo de Processo Civil","CPC")
D.c0I=new C.cl("cpp","C\xf3digo de Processo Penal","CPP")
D.c0r=new C.cl("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN")
D.c0C=new C.cl("cdc","C\xf3digo de Defesa do Consumidor","CDC")
D.c0e=new C.cl("clt","Consolida\xe7\xe3o das Leis do Trabalho","CLT")
D.c_N=new C.cl("ctb","C\xf3digo de Tr\xe2nsito Brasileiro","CTB")
D.c_L=new C.cl("ce","C\xf3digo Eleitoral","CE")
D.c_7=new C.cl("cpm","C\xf3digo Penal Militar","CPM")
D.c0R=new C.cl("cppm","C\xf3digo de Processo Penal Militar","CPPM")
D.c0h=new C.cl("cflorestal","C\xf3digo Florestal","CF/2012")
D.c_F=new C.cl("ccom","C\xf3digo Comercial","CCom")
D.c_z=new C.cl("cba","C\xf3digo Brasileiro de Aeron\xe1utica","CBA")
D.c_T=new C.cl("ca","C\xf3digo de \xc1guas","CAgua")
D.c0P=new C.cl("cdm","C\xf3digo de Minas","CMin")
D.c0D=new C.cl("cbt","C\xf3digo Brasileiro de Telecomunica\xe7\xf5es","CTel")
D.c_W=new C.cl("estatuto-eca","Estatuto da Crian\xe7a e do Adolescente","ECA")
D.c_R=new C.cl("estatuto-idoso","Estatuto do Idoso","EI")
D.c0G=new C.cl("estatuto-pessoa-deficiencia","Estatuto da Pessoa com Defici\xeancia","PCD")
D.c02=new C.cl("estatuto-igualdade-racial","Estatuto da Igualdade Racial","EIR")
D.c_C=new C.cl("estatuto-cidade","Estatuto da Cidade","EC")
D.bZV=new C.cl("estatuto-desarmamento","Estatuto do Desarmamento","ED")
D.c0L=new C.cl("estatuto-oab","Estatuto da OAB","EOAB")
D.c_l=new C.cl("estatuto-torcedor","Estatuto do Torcedor","ET")
D.c__=new C.cl("estatuto-juventude","Estatuto da Juventude","EJ")
D.c0b=new C.cl("estatuto-militares","Estatuto dos Militares","EM")
D.c0c=new C.cl("estatuto-indio","Estatuto do \xcdndio","EInd")
D.c_9=new C.cl("estatuto-terra","Estatuto da Terra","ETerra")
D.c_g=new C.cl("estatuto-migracao","Estatuto da Migra\xe7\xe3o","EMig")
D.c_Q=new C.cl("estatuto-refugiado","Estatuto do Refugiado","ERef")
D.c0M=new C.cl("estatuto-metropole","Estatuto da Metr\xf3pole","EMet")
D.c_2=new C.cl("emus","Estatuto dos Museus","EMus")
D.c_Z=new C.cl("lc-simples-nacional","Estatuto Nacional da Microempresa","EME")
D.c0o=new C.cl("estatuto-cancer","Estatuto da Pessoa com C\xe2ncer","EPC")
D.c0x=new C.cl("lei-lep","Lei de Execu\xe7\xe3o Penal","LEP")
D.bZX=new C.cl("lei-maria-penha","Lei Maria da Penha","LMP")
D.c0s=new C.cl("lei-drogas","Lei de Drogas","LD")
D.c0A=new C.cl("lei-organizacoes-criminosas","Lei de Organiza\xe7\xe3o Criminosa","LOC")
D.c05=new C.cl("lei-abuso-autoridade","Lei de Abuso de Autoridade","LAA")
D.c_X=new C.cl("lei-interceptacao-telefonica","Lei de Intercepta\xe7\xe3o Telef\xf4nica","LIT")
D.c_B=new C.cl("lei-servidor","Estatuto dos Servidores Federais","L8112")
D.c_u=new C.cl("lei-improbidade","Lei de Improbidade Administrativa","LIA")
D.bZZ=new C.cl("lei-licitacoes","Nova Lei de Licita\xe7\xf5es","NLL")
D.c0a=new C.cl("lei-mandado-seguranca","Lei do Mandado de Seguran\xe7a","LMS")
D.c_H=new C.cl("lei-acao-civil-publica","Lei da A\xe7\xe3o Civil P\xfablica","LACP")
D.c0m=new C.cl("lje","Lei dos Juizados Especiais","LJE")
D.c0O=new C.cl("lei-lgpd","Lei Geral de Prote\xe7\xe3o de Dados","LGPD")
D.c_p=new C.cl("lei-marco-civil","Marco Civil da Internet","MCI")
D.c0n=new C.cl("lei-falencia","Lei de Fal\xeancias e Recupera\xe7\xe3o","LF")
D.c0j=new C.cl("lei-arbitragem","Lei de Arbitragem","LA")
D.c_U=new C.cl("lei-inquilinato","Lei do Inquilinato","LI")
D.bZQ=new C.cl("lei-registros-publicos","Lei de Registros P\xfablicos","LRP")
D.c0d=new C.cl("lc-loman","Lei Org\xe2nica da Magistratura","LOMAN")
D.c_I=new C.cl("lei-antiterrorismo","Lei Antiterrorismo","LAT")
D.c00=new C.cl("lei-lindb","Lei de Introdu\xe7\xe3o \xe0s Normas do Direito Brasileiro","LINDB")
D.c0k=new C.cl("lei-crimes-hediondos","Lei de Crimes Hediondos","LCH")
D.c_K=new C.cl("lei-tortura","Lei de Tortura","LTort")
D.c0g=new C.cl("lei-crimes-ambientais","Lei de Crimes Ambientais","LCA")
D.c0E=new C.cl("lrac","Lei de Racismo","LRac")
D.c08=new C.cl("lei-lavagem-dinheiro","Lei de Lavagem de Dinheiro","LLav")
D.c_6=new C.cl("lei-processo-administrativo","Lei de Processo Administrativo Federal","LPAF")
D.c_v=new C.cl("lei-lrf","Lei de Responsabilidade Fiscal","LRF")
D.c_a=new C.cl("lei-acesso-informacao","Lei de Acesso \xe0 Informa\xe7\xe3o","LAI")
D.c0T=new C.cl("lei-acao-popular","Lei da A\xe7\xe3o Popular","LAP")
D.c_P=new C.cl("lei-contravencoes","Lei de Contraven\xe7\xf5es Penais","LCP")
D.c_y=new C.cl("ldb","Lei de Diretrizes e Bases da Educa\xe7\xe3o","LDB")
D.c0F=new C.cl("lomp","Lei Org\xe2nica do Minist\xe9rio P\xfablico","LOMP")
D.c_t=new C.cl("lei-sa","Lei das Sociedades por A\xe7\xf5es","LSA")
D.c0N=new C.cl("cpi","Lei de Propriedade Industrial","LPI")
D.c03=new C.cl("lda","Lei de Direitos Autorais","LDA")
D.c_D=new C.cl("lei-anticorrupcao","Lei Anticorrup\xe7\xe3o Empresarial","LACE")
D.c_c=new C.cl("lei-concessoes","Lei de Concess\xf5es","LCon")
D.c_J=new C.cl("lei-ppp","Lei de PPPs","LPPP")
D.c_d=new C.cl("lei-habeas-data","Lei do Habeas Data","LHD")
D.c0y=new C.cl("lmi","Lei do Mandado de Injun\xe7\xe3o","LMI")
D.c0w=new C.cl("lpp","Lei dos Partidos Pol\xedticos","LPP")
D.c_E=new C.cl("lele","Lei das Elei\xe7\xf5es","LEle")
D.c_o=new C.cl("lei-ficha-limpa","Lei da Ficha Limpa","LFL")
D.c06=new C.cl("lei-crimes-financeiro","Lei de Crimes contra o Sistema Financeiro","LCSF")
D.bZS=new C.cl("lpt","Lei de Prote\xe7\xe3o de Testemunhas","LPT")
D.c_h=new C.cl("lpsu","Lei de Parcelamento do Solo Urbano","LPSU")
D.c_M=new C.cl("lalp","Lei de Aliena\xe7\xe3o Parental","LAlP")
D.c_O=new C.cl("lalim","Lei de Alimentos","LAlim")
D.bZY=new C.cl("lcade","Lei do CADE / Antitruste","LCADE")
D.c07=new C.cl("lsus","Lei do SUS","LSUS")
D.c_n=new C.cl("lbio","Lei de Biosseguran\xe7a","LBio")
D.c0K=new C.cl("lci","Lei de Crimes Inform\xe1ticos","LCI")
D.c_8=new C.cl("lc-inelegibilidades","Lei de Inelegibilidades","LIne")
D.c_0=new C.cl("lotcu","Lei Org\xe2nica do TCU","LOTCU")
D.c0v=new C.cl("lle","Lei de Liberdade Econ\xf4mica","LLE")
D.c04=new C.cl("decreto-etica","C\xf3digo de \xc9tica do Servidor P\xfablico","CES")
D.c0J=new C.cl("lmls","Marco Legal das Startups","LMLS")
D.c0f=new C.cl("lrt","Reforma Tribut\xe1ria","LRT")
D.c0l=new C.cl("lei-desapropriacao","Lei de Desapropria\xe7\xe3o","LDES")
D.c_5=new C.cl("lei-identificacao-criminal","Lei de Identifica\xe7\xe3o Criminal","LIC")
D.c_Y=new C.cl("lei-adpf","Lei da ADPF","ADPF")
D.c_f=new C.cl("lei-adi-adc","Lei da ADI e ADC","ADI/ADC")
D.c0u=new C.cl("lei-juizados-fazenda","Juizados Especiais da Fazenda P\xfablica","JEFP")
D.c_4=new C.cl("lei-juizados-federais","Juizados Especiais Federais","JEF")
D.c0_=new C.cl("lei-crimes-responsabilidade","Crimes de Responsabilidade","LCR")
D.c0H=new C.cl("lei-crimes-tributario","Crimes contra a Ordem Tribut\xe1ria","LCOT")
D.c_3=new C.cl("lei-defensoria","Lei Org\xe2nica da Defensoria P\xfablica","LODP")
D.c01=new C.cl("lei-governo-digital","Lei do Governo Digital","LGD")
D.c_s=new C.cl("lei-residuos-solidos","Pol\xedtica Nacional de Res\xedduos S\xf3lidos","PNRS")
D.c_k=new C.cl("lei-superendividamento","Lei do Superendividamento","LSUPER")
D.c_V=new C.cl("lei-greve","Lei de Greve","LGREV")
D.c09=new C.cl("lei-prisao-temporaria","Lei de Pris\xe3o Tempor\xe1ria","LPTEMP")
D.c_1=new C.cl("lei-pacote-anticrime","Pacote Anticrime","PAC")
D.c0Q=new C.cl("lei-meio-ambiente","Pol\xedtica Nacional do Meio Ambiente","PNMA")
D.c_j=new C.cl("lei-recursos-hidricos","Pol\xedtica Nacional de Recursos H\xeddricos","PNRH")
D.c_r=new C.cl("lei-mediacao","Lei de Media\xe7\xe3o","LMED")
D.c0i=new C.cl("lei-execucao-fiscal","Lei de Execu\xe7\xe3o Fiscal","LEF")
D.c_G=new C.cl("lei-henry-borel","Lei Henry Borel","LHB")
D.c0B=new C.cl("lei-escuta-protegida","Lei da Escuta Protegida","LEPPROT")
D.bZR=new C.cl("lei-sinase","SINASE","SINASE")
D.c_w=new C.cl("lei-oscip","Lei das OSCIP","LOSCIP")
D.c0S=new C.cl("lei-beneficios","Lei de Benef\xedcios da Previd\xeancia","LBPS")
D.c0p=new C.cl("lei-custeio","Lei do Custeio da Seguridade Social","LCSS")
D.bZT=new C.cl("complementar","Lei da Previd\xeancia Complementar","LPC")
D.c_b=new C.cl("loas","Lei Org\xe2nica da Assist\xeancia Social","LOAS")
D.c_i=new C.cl("codigo-etica-oab-2015","C\xf3digo de \xc9tica e Disciplina da OAB","CED/2015")
D.c0t=new C.cl("regulamento-geral-oab","Regulamento Geral da OAB","RG/OAB")
D.c_A=new C.cl("provimento-205-2021-oab","Marketing e Publicidade na Internet","PROV. 205/21")
D.c0q=new C.cl("provimento-188-2018-oab","Investiga\xe7\xe3o Defensiva do Advogado","PROV. 188/18")
D.c_q=new C.cl("provimento-112-2006-oab","Sociedades de Advogados","PROV. 112/06")
D.c_e=new C.cl("provimento-144-2011-oab","Exame de Ordem Unificado","PROV. 144/11")
D.bZU=new C.cl("resolucao-02-2015-oab","Aprova\xe7\xe3o do C\xf3digo de \xc9tica","RES. 02/15")
D.c0z=new C.cl("resolucao-01-2011-oab","Regimento Interno do CFOAB","RES. 01/11")
D.agn=w([D.c_m,D.c_S,D.bZW,D.c_x,D.c0I,D.c0r,D.c0C,D.c0e,D.c_N,D.c_L,D.c_7,D.c0R,D.c0h,D.c_F,D.c_z,D.c_T,D.c0P,D.c0D,D.c_W,D.c_R,D.c0G,D.c02,D.c_C,D.bZV,D.c0L,D.c_l,D.c__,D.c0b,D.c0c,D.c_9,D.c_g,D.c_Q,D.c0M,D.c_2,D.c_Z,D.c0o,D.c0x,D.bZX,D.c0s,D.c0A,D.c05,D.c_X,D.c_B,D.c_u,D.bZZ,D.c0a,D.c_H,D.c0m,D.c0O,D.c_p,D.c0n,D.c0j,D.c_U,D.bZQ,D.c0d,D.c_I,D.c00,D.c0k,D.c_K,D.c0g,D.c0E,D.c08,D.c_6,D.c_v,D.c_a,D.c0T,D.c_P,D.c_y,D.c0F,D.c_t,D.c0N,D.c03,D.c_D,D.c_c,D.c_J,D.c_d,D.c0y,D.c0w,D.c_E,D.c_o,D.c06,D.bZS,D.c_h,D.c_M,D.c_O,D.bZY,D.c07,D.c_n,D.c0K,D.c_8,D.c_0,D.c0v,D.c04,D.c0J,D.c0f,D.c0l,D.c_5,D.c_Y,D.c_f,D.c0u,D.c_4,D.c0_,D.c0H,D.c_3,D.c01,D.c_s,D.c_k,D.c_V,D.c09,D.c_1,D.c0Q,D.c_j,D.c_r,D.c0i,D.c_G,D.c0B,D.bZR,D.c_w,D.c0S,D.c0p,D.bZT,D.c_b,D.c_i,D.c0t,D.c_A,D.c0q,D.c_q,D.c_e,D.bZU,D.c0z],x.C)
D.zt=w(["titulo","tema"],x.s)
D.cqN=w(["O que precisa existir antes do fato?","Crime e pena s\xe3o exig\xeancias separadas?","Decreto ou medida provis\xf3ria pode criar crime?","Juiz pode punir por analogia?"],x.s)
D.coC=w(["Legalidade: s\xf3 lei em sentido estrito, aprovada pelo Congresso, define crime e comina pena. Decreto, portaria e medida provis\xf3ria n\xe3o criam crime.","Anterioridade: essa lei precisa existir antes do fato. Lei criada depois n\xe3o volta para punir fato antigo, salvo se favorecer, que \xe9 o artigo 2.","S\xe3o duas prote\xe7\xf5es: sem lei anterior definindo, n\xe3o h\xe1 crime. Sem pena previamente cominada, n\xe3o h\xe1 pena.","Analogia em preju\xedzo da pessoa \xe9 proibida. Analogia em favor dela \xe9 admitida. A lei tamb\xe9m precisa ser clara, tipo penal vago demais fere a legalidade.","A Constitui\xe7\xe3o repete a regra no art. 5\xba, XXXIX."],x.s)
D.coz=w(["Explique sem olhar por que crime e pena aparecem em frases separadas.","Diga um exemplo de conduta de hoje e lei criada amanh\xe3.","Responda de cabe\xe7a: medida provis\xf3ria cria crime? Por qu\xea?"],x.s)
D.cIy=w([y.l,"Anterior vale para o crime e pr\xe9via vale para a pena.","Analogia s\xf3 para favorecer, nunca para punir."],x.s)
D.co0=w(["Achar que basta existir lei: ela precisa ser anterior e j\xe1 trazer a pena.","Confundir anterioridade com proibi\xe7\xe3o absoluta de retroagir: lei ben\xe9fica retroage pelo artigo 2.","Trocar crime por pena na segunda frase."],x.s)
D.aFB=new C.DO(1,"Anterioridade da lei penal (legalidade)",y.U,"Olhe as duas frases antes de decorar: a primeira fala de crime, a segunda fala de pena. A palavra que manda nas duas \xe9 anterior, ou pr\xe9via. O artigo inteiro \xe9 uma trava contra puni\xe7\xe3o surpresa.",D.cqN,D.coC,D.coz,D.cIy,D.co0,y.l,null)
D.c7y=w(["O que acontece quando a lei nova deixa de considerar o fato crime?","Lei nova mais ben\xe9fica alcan\xe7a fato antigo?","Senten\xe7a definitiva impede o benef\xedcio?","Lei nova mais severa pode retroagir?"],x.s)
D.cu_=w(["Caput, abolitio criminis: a lei posterior deixa de considerar o fato crime. Cessa a execu\xe7\xe3o da pena e os efeitos penais da condena\xe7\xe3o.","Os efeitos civis continuam: a obriga\xe7\xe3o de indenizar a v\xedtima n\xe3o some com a descriminaliza\xe7\xe3o.","Par\xe1grafo \xfanico, lei ben\xe9fica: qualquer favor da lei posterior se aplica aos fatos anteriores, mesmo com senten\xe7a transitada em julgado.","Quem aplica o benef\xedcio depois do tr\xe2nsito em julgado \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.","Lei posterior mais severa nunca retroage. Para ela vale a lei do tempo do fato."],x.s)
D.cMC=w(["Diferencie abolitio criminis de lei apenas mais ben\xe9fica.","Explique por que a senten\xe7a definitiva n\xe3o trava o benef\xedcio.","Diga o que cessa e o que continua na descriminaliza\xe7\xe3o."],x.s)
D.c7g=w(["Descriminalizou, efeitos penais cessam.","Favoreceu, retroage mesmo ap\xf3s o tr\xe2nsito em julgado.","Piorou, n\xe3o retroage nunca."],x.s)
D.cy9=w(["Dizer que o tr\xe2nsito em julgado impede a lei ben\xe9fica: o par\xe1grafo \xfanico diz o contr\xe1rio.",y.X,"Confundir abolitio com lei ben\xe9fica: numa deixa de ser crime, na outra continua crime e s\xf3 melhora."],x.s)
D.aFA=new C.DO(2,"Lei penal no tempo",y.i,"Separe caput e par\xe1grafo \xfanico. O caput apaga o crime, o par\xe1grafo \xfanico melhora a situa\xe7\xe3o de quem j\xe1 praticou o fato. Nos dois casos a lei nova volta no tempo para ajudar.",D.c7y,D.cu_,D.cMC,D.c7g,D.cy9,y.Q,null)
D.cOY=w(["Lei tempor\xe1ria nasce com prazo marcado?","Lei excepcional dura enquanto durar o qu\xea?","Acabou a vig\xeancia, quem praticou o fato escapa?","O fim do prazo \xe9 abolitio criminis?"],x.s)
D.ciD=w(["Lei tempor\xe1ria nasce com data para acabar escrita nela. Lei excepcional nasce para situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia.","Ultratividade: o fato praticado durante a vig\xeancia continua punido mesmo depois que o per\xedodo acaba ou a circunst\xe2ncia cessa.","Sem isso, bastaria esperar a lei caducar para escapar, e ela perderia a for\xe7a justamente quando mais precisava valer.","N\xe3o fere a regra do artigo 2: aplica-se a lei do tempo do fato, e o fim do prazo n\xe3o significa que o Estado deixou de considerar o fato crime."],x.s)
D.ce0=w(["Explique a diferen\xe7a entre lei tempor\xe1ria e lei excepcional com um exemplo de cada.","Diga por que esperar o prazo passar n\xe3o apaga a puni\xe7\xe3o.","Responda de cabe\xe7a: fim da lei tempor\xe1ria \xe9 abolitio? Por qu\xea?"],x.s)
D.cAf=w(["Tempor\xe1ria, prazo na lei. Excepcional, circunst\xe2ncia anormal.","Fato durante a vig\xeancia continua punido depois do fim.","Ultratividade vale para as duas."],x.s)
D.c7r=w(["Achar que expirada a lei tempor\xe1ria vale a abolitio criminis: o artigo 3 manda o contr\xe1rio.","Confundir lei excepcional, situa\xe7\xe3o anormal, com lei especial, mat\xe9ria espec\xedfica.","Dizer que a ultratividade s\xf3 vale para a tempor\xe1ria: vale para as duas."],x.s)
D.aFD=new C.DO(3,"Lei excepcional ou tempor\xe1ria",y.w,"Repare no embora do texto: mesmo depois de acabar, a lei especial continua valendo para o fato do tempo dela. Tempor\xe1ria tem prazo, excepcional depende da circunst\xe2ncia anormal.",D.cOY,D.ciD,D.ce0,D.cAf,D.c7r,y.C,null)
D.chO=w(["O crime se conta pela conduta ou pelo resultado?","E se a v\xedtima morre dias depois do disparo?","Para que serve saber o tempo do crime?","Crime permanente muda a resposta?"],x.s)
D.cr1=w(["Teoria da atividade: considera-se praticado o crime no momento da a\xe7\xe3o ou da omiss\xe3o, ainda que outro seja o momento do resultado.","Exemplo: disparo em dezembro e morte em janeiro. O tempo do crime \xe9 dezembro.","Esse momento decide a lei aplic\xe1vel e a maioridade penal. Lei nova mais severa entre a a\xe7\xe3o e o resultado n\xe3o alcan\xe7a a conduta.",y.D,y.G],x.s)
D.czV=w(["Explique o exemplo do disparo e da morte em meses diferentes.","Diga duas coisas que o tempo do crime decide.","Diferencie tempo do crime, artigo 4, de lugar do crime, artigo 6."],x.s)
D.cPm=w(["Conduta manda no rel\xf3gio, resultado n\xe3o.","Maioridade e lei aplic\xe1vel se contam na a\xe7\xe3o ou omiss\xe3o.","Permanente dura enquanto durar a perman\xeancia."],x.s)
D.cWV=w(["Usar o momento do resultado: essa teoria n\xe3o foi a adotada para o tempo do crime.","Confundir artigo 4, tempo e atividade, com artigo 6, lugar e ubiquidade.","Contar a maioridade na morte da v\xedtima: conta na conduta."],x.s)
D.aFz=new C.DO(4,"Tempo do crime",y.I,"O artigo escolhe um rel\xf3gio s\xf3: o momento da a\xe7\xe3o ou da omiss\xe3o. O resultado pode vir depois e n\xe3o muda esse rel\xf3gio. Guarde o nome da teoria, atividade.",D.chO,D.cr1,D.czV,D.cPm,D.cWV,y.L,null)
D.cqk=w(["Crime no Brasil se julga pela lei de quem?","Navio brasileiro p\xfablico \xe9 territ\xf3rio onde estiver?","E o navio brasileiro privado em porto estrangeiro?","Navio estrangeiro privado em porto brasileiro cai em qual lei?"],x.s)
D.cDo=w(["Regra geral, territorialidade: crime no territ\xf3rio nacional, solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo, se julga pela lei brasileira, respeitados tratados internacionais.","Par\xe1grafo 1\xba: embarca\xe7\xe3o e aeronave brasileiras p\xfablicas ou a servi\xe7o do governo s\xe3o extens\xe3o do territ\xf3rio onde quer que estejam.","Par\xe1grafo 1\xba, segunda parte: as brasileiras mercantes ou privadas s\xf3 s\xe3o extens\xe3o em alto-mar ou no espa\xe7o a\xe9reo correspondente. Em porto estrangeiro vale, em regra, a lei daquele pa\xeds.","Par\xe1grafo 2\xba: crime a bordo de aeronave estrangeira privada em pouso ou voo no Brasil, ou de embarca\xe7\xe3o estrangeira privada em porto ou mar territorial brasileiro, tamb\xe9m cai na lei brasileira.","Embaixada n\xe3o \xe9 territ\xf3rio estrangeiro: \xe9 territ\xf3rio brasileiro inviol\xe1vel, e quem protege o diplomata \xe9 a imunidade da pessoa."],x.s)
D.cjv=w(["Explique os tr\xeas blocos do artigo sem olhar.","Compare navio p\xfablico brasileiro e navio privado brasileiro em alto-mar e em porto estrangeiro.","Diga por que embaixada n\xe3o \xe9 territ\xf3rio do outro pa\xeds."],x.s)
D.cSA=w(["Territ\xf3rio nacional, lei brasileira.","Bandeira p\xfablica acompanha sempre, privada s\xf3 em alto-mar.","Estrangeiro privado aqui dentro, lei brasileira."],x.s)
D.cd8=w(["Dizer que embaixada estrangeira \xe9 territ\xf3rio do pa\xeds dela: \xe9 brasileiro inviol\xe1vel.",y.o,"Confundir mar territorial de 12 milhas com zona econ\xf4mica exclusiva, que n\xe3o \xe9 territ\xf3rio penal."],x.s)
D.aFC=new C.DO(5,"Territorialidade",y.O,"Leia em tr\xeas blocos: caput, crime no territ\xf3rio nacional. Par\xe1grafo 1\xba, navio e aeronave brasileiros como extens\xe3o. Par\xe1grafo 2\xba, estrangeiro privado que est\xe1 aqui dentro.",D.cqk,D.cDo,D.cjv,D.cSA,D.cd8,y.j,null)
D.Ra=w([D.aFB,D.aFA,D.aFD,D.aFz,D.aFC],x.B)
D.bda=new P.a9T(2)
D.d6F=new A.dz([0,A4.uR,1,D.bda],A.D("dz<p,zm>"))
D.ddF=new C.Z3(null,null)
D.dml=new A.B(B.ju,D.y7,null)
D.esj=new A.H("Sem conte\xfado neste t\xf3pico.",null,B.f8,null,null,null,null,null,null,null,null)
D.dmL=new A.B(Ba.jv,D.esj,null)
D.fjE=new A.z("resumos-lei-seca-lei-vazia",x.O)
D.ekS=new A.H("Nenhuma lei com esse nome no cat\xe1logo.",null,B.hn,null,null,null,null,null,null,null,D.fjE)
D.dn3=new A.B(By.N8,D.ekS,null)
D.eia=new A.H("Modo revis\xe3o: responda de cabe\xe7a e toque no passo para conferir.",null,O.be,null,null,null,null,null,null,null,null)
D.dnz=new A.B(B.ch,D.eia,null)
D.epX=new A.H("Nenhum fluxograma encontrado.",null,Ad.lP,null,null,null,null,null,null,null,null)
D.dnA=new A.B(B.ig,D.epX,null)
D.egV=new A.H("Modo revis\xe3o: responda de cabe\xe7a e toque para conferir.",null,O.be,null,null,null,null,null,null,null,null)
D.dnB=new A.B(AD.mi,D.egV,null)
D.bzc=new A.a9(AE.pg,26,B.an,null,null,null)
D.do4=new A.B(AC.kH,D.bzc,null)
D.Bv=new C.MS(0,"conceitos")
D.dFe=new A.W(D.Bv,"Conceitual")
D.tw=new C.MS(1,"cornell")
D.dFf=new A.W(D.tw,"Cornell")
D.tx=new C.MS(2,"feynman")
D.dFg=new A.W(D.tx,"Feynman")
D.aBg=new C.MS(3,"sq3r")
D.dFh=new A.W(D.aBg,"SQ3R")
D.aBh=new C.MS(4,"comparativas")
D.dFi=new A.W(D.aBh,"Comparativas")
D.aBi=new C.MS(5,"fluxograma")
D.dFj=new A.W(D.aBi,"Fluxograma")
D.dIK=new A.aK(B.nt,AG.rn,"CIV")
D.dIM=new A.aK(B.lk,B.li,"assets/images/praticar/resumos-hero.webp")
D.dIO=new A.aK(B.dI,At.yW,"DESP")
D.dIR=new A.aK("M\xe9todo","Pal\xe1cio da Mem\xf3ria","Guarde cada regra num lugar do pal\xe1cio.")
D.dIT=new A.aK(B.eb,B_.pn,"TRIB")
D.dIV=new A.aK(B.qJ,B.EF,"PREV")
D.dIZ=new A.aK("M\xe9todo","Conceitual","Domine os conceitos. Fixe o essencial.")
D.dJ2=new A.aK(Aj.xB,B0.v1,"EMP")
D.bt6=new A.ah(984875,"MaterialIcons",!1)
D.dJ9=new A.aK(B.xT,D.bt6,"PT")
D.dJn=new A.aK(B.dI,Ao.a_k,"assets/images/fluxogramas-painel.webp")
D.dJt=new A.aK(B.ns,AR.Pm,"DH")
D.dJu=new A.aK(B.xx,F.Pa,"FIN")
D.dJw=new A.aK(B.d0,B.cn,"LPE")
D.dJD=new A.aK(B.bh,A7.iJ,"assets/images/cornell-painel.webp")
D.dJF=new A.aK(B.h9,B1.v3,"AMB")
D.dJG=new A.aK(B.mc,Bn.ne,"assets/images/praticar/resumos-hero.webp")
D.dJH=new A.aK(B.bh,B.bW,"PC")
D.dJX=new A.aK("Tabelas","Comparativas","Compare lado a lado sem confundir.")
D.dK0=new A.aK(B.an,A_.qy,"assets/images/praticar/resumos-hero.webp")
D.dK4=new A.aK(B.fa,B.co,"FORM")
D.dK7=new A.aK(B.fa,B.p_,"assets/images/sq3r-painel.webp")
D.dKj=new A.aK(AH.jl,BP.lu,"PORT")
D.dKx=new A.aK(B2.Z1,B.v2,"POL")
D.dKF=new A.aK("M\xe9todo","Mapas Mentais","O artigo inteiro em ramos, de uma vez.")
D.dKN=new A.aK("M\xe9todo","Cornell","Perguntas, anota\xe7\xf5es e s\xedntese para revisar.")
D.dKQ=new A.aK(B.qv,B.eg,"CF")
D.bry=new A.ah(61474,"MaterialIcons",!1)
D.dKV=new A.aK(B.kv,D.bry,"TRAB")
D.dKY=new A.aK(B.jp,B.eu,"PEN")
D.dL2=new A.aK(B.cA,B.eg,"PP")
D.dLd=new A.aK("M\xe9todo","Feynman","Explique simples e descubra as lacunas.")
D.dLm=new A.aK("M\xe9todo","Fluxogramas","Se acontecer isso, o caminho \xe9 este.")
D.dLt=new A.aK(B.jW,B.pm,"INT")
D.dLu=new A.aK(B.aq,Bj.lg,"assets/images/feynman-painel.webp")
D.dLw=new A.aK(B.ks,At.yQ,"URB")
D.dLG=new A.aK("M\xe9todo","SQ3R","Explore, pergunte, leia, recite e revise.")
D.dLI=new A.aK(B.lk,B.fU,"TEO")
D.dLJ=new A.aK(B.k0,Bt.nP,"ADM")
D.dLL=new A.aK(B.ns,F.u7,"assets/images/comparativas-painel.webp")
D.dLY=new A.aK(B.an,B.aV,"RES")
D.dM1=new A.aK(B.nt,B.P9,"CONC")
D.Bc=new A.H("Abrir",null,B.h3,null,null,null,null,null,null,null,null)
D.cXU=w([D.a54,B.N,D.Bc,W.ps],x.p)
D.dQ8=new A.dn(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.cXU,null)
D.dRx=new C.aIl(null)
D.dRy=new C.aIm(null)
D.dRN=new C.aIn(null)
D.dRO=new C.aIo(null)
D.dRP=new C.aIp(null)
D.dhS={texto_lei:0,lei:1,texto_artigo:2,pegadinhas:3,frase_guardar:4,frase_para_guardar:5,titulo:6,imagem_url:7,imagem:8}
D.dT5=new A.c1(D.dhS,9,A.D("c1<c>"))
D.dWD=new A.aa(44,44,F.a4u,null)
D.dZX=new P.RQ(B.A,B.A,B.A,B.A,Q.oC,Q.oC,B.cM)
D.e3g=new A.v(!0,U.fN,null,null,null,null,14,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3i=new A.v(!0,B.f,null,null,null,null,17,B.ak,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3H=new A.v(!0,B.a5,null,null,null,null,15,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3O=new A.v(!0,B.f,null,null,null,null,13,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e40=new A.v(!0,B.L,null,null,null,null,26,B.e6,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.q1=new A.v(!0,B.a5,null,null,null,null,15,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4R=new A.v(!0,B.a5,null,null,null,null,15,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6h=new A.v(!0,B.es,null,null,null,null,10.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6C=new A.v(!0,B.bk,null,null,null,null,15,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.US=new A.v(!0,B.a5,null,null,null,null,15,null,B.bF,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7l=new A.v(!0,B.f,null,null,null,null,24,B.ak,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7P=new A.v(!0,Az.hR,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.a_V=new A.F(1,0.9254901960784314,0.9882352941176471,0.796078431372549,B.p)
D.e8o=new A.v(!0,D.a_V,null,null,null,null,12,B.V,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axm=new A.v(!0,A8.ma,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e92=new A.v(!0,AN.Cy,null,null,null,null,12,B.V,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e93=new A.v(!0,B.a6,null,null,null,null,10,null,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axv=new A.v(!0,B.a3,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axz=new A.v(!0,D.nf,null,null,null,null,13,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axA=new A.v(!0,B.a5,null,null,null,null,14,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ea8=new A.v(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,AK.abv,null,null,null)
D.ean=new A.v(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebe=new A.v(!0,B.L,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebt=new A.v(!0,U.fN,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ect=new A.v(!0,B.xF,null,null,null,null,12,B.V,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.B8=new A.v(!0,U.fN,null,null,null,null,12,B.V,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edB=new A.v(!0,D.nf,null,null,null,null,16,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edQ=new A.v(!0,B.a5,null,null,null,null,14.5,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ays=new A.v(!0,B.bk,null,null,null,null,13,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeI=new A.v(!0,B.a6,null,null,null,null,9.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efm=new A.v(!0,B.bk,null,null,null,null,16,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efH=new A.v(!0,A7.iJ,null,null,null,null,15,B.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.egb=new A.v(!0,B.f,null,null,null,null,15,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.egi=new A.v(!0,B.a6,null,null,null,null,14,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5G=new A.v(!0,D.a_V,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.egR=new A.H("Fluxograma, responda SIM ou N\xc3O e siga o caminho",null,D.e5G,null,null,null,null,null,null,null,null)
D.q6=new A.H("Exportar PDF",null,null,null,null,null,null,null,null,null,null)
D.e8y=new A.v(!0,B.md,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ei7=new A.H("M\xe9todo Feynman, explique simples e descubra as lacunas",null,D.e8y,null,null,null,null,null,null,null,null)
D.eaR=new A.v(!0,B.a6,null,null,null,null,12.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eiu=new A.H("O acervo de resumos jur\xeddicos \xe9 atualizado constantemente com doutrina selecionada, jurisprud\xeancia recente e foco em aprova\xe7\xe3o.",null,D.eaR,null,null,null,null,null,null,null,null)
D.ebg=new A.v(!0,B.a3,null,null,null,null,11,B.V,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eiS=new A.H("TEXTO DA LEI",null,D.ebg,null,null,null,null,null,null,null,null)
D.ek6=new A.H("Nenhuma disciplina fundamental com esse nome.",null,Y.f7,null,null,null,null,null,null,null,null)
D.awT=new A.v(!0,B.bh,null,null,null,null,13,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emy=new A.H("Anota\xe7\xf5es",null,D.awT,null,null,null,null,null,null,null,null)
D.enx=new A.H("Abrindo o resumo...",null,Aw.mY,null,null,null,null,null,null,null,null)
D.epO=new A.H("N\xe3o foi poss\xedvel abrir",null,Ax.c3,null,null,null,null,null,null,null,null)
D.eqt=new A.H("Disciplinas fundamentais para estudo di\xe1rio:",null,Y.f7,null,null,null,null,null,null,null,null)
D.eqM=new A.H("Perguntas",null,D.awT,null,null,null,null,null,null,null,null)
D.e1X=new A.v(!0,A8.ma,null,null,null,null,11,B.V,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eqV=new A.H("PEGADINHAS",null,D.e1X,null,null,null,null,null,null,null,null)
D.ecJ=new A.v(!0,D.nf,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.esL=new A.H("Fechar",null,D.ecJ,null,null,null,null,null,null,null,null)
D.euZ=new A.H("Pesquisar fluxograma",null,B.bu,null,null,null,null,null,null,null,null)
D.aUn=new A.F(1,0.8588235294117647,0.9176470588235294,0.996078431372549,B.p)
D.e3D=new A.v(!0,D.aUn,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ev6=new A.H("M\xe9todo Cornell, perguntas, anota\xe7\xf5es e s\xedntese",null,D.e3D,null,null,null,null,null,null,null,null)
D.ex_=new A.H("Percorrer de novo",null,null,null,null,null,null,null,null,null,null)
D.fdw=new A.z("feynman-cp-exportar-pdf-todos",x.O)
D.fdy=new A.z("resumos-lei-seca-busca-artigo",x.O)
D.fdA=new A.z("resumos-areas-carrossel",x.O)
D.fdW=new A.z("resumos-capa-materia-codigo",x.O)
D.fe6=new A.z("resumos-temas-progresso-barra",x.O)
D.fey=new A.z("resumos-busca",x.O)
D.feP=new A.z("resumos-feynman-lei-seca",x.O)
D.ffk=new A.z("resumos-areas-todas",x.O)
D.ffC=new A.z("resumos-ouvir",x.O)
D.ffE=new A.z("resumos-lei-seca-contagem",x.O)
D.ffR=new A.z("resumos-temas-progresso",x.O)
D.fgd=new A.z("resumos-lei-seca-secao",x.O)
D.fgv=new A.z("fluxograma-cp-resultado",x.O)
D.aAo=new A.z("resumos-alerta-prova",x.O)
D.fgP=new A.z("resumos-lei-seca-folha-tentar-de-novo",x.O)
D.fha=new A.z("cornell-cp-modo-revisao",x.O)
D.fhm=new A.z("conceituais-cp-barra",x.O)
D.fho=new A.z("resumos-lei-seca-busca-lei",x.O)
D.fhp=new A.z("cornell-cp-exportar-pdf-todos",x.O)
D.fhw=new A.z("fluxograma-cp-recomecar",x.O)
D.fhA=new A.z("fluxograma-cp-exportar-pdf-todos",x.O)
D.fhD=new A.z("fluxograma-codigo-penal-secao",x.O)
D.fi_=new A.z("fluxograma-cp-busca-campo",x.O)
D.fi6=new A.z("fluxograma-cp-sim",x.O)
D.fio=new A.z("resumos-feynman-sumulas",x.O)
D.fip=new A.z("resumos-continuar",x.O)
D.fj_=new A.z("fluxograma-cp-nao",x.O)
D.fjm=new A.z("cornell-codigo-penal-secao",x.O)
D.fjK=new A.z("resumos-tentar-de-novo",x.O)
D.aAu=new A.z("resumos-atlas-vazio",x.O)
D.fkc=new A.z("resumos-estatisticas-metodo",x.O)
D.fkd=new A.z("conceituais-codigo-penal-secao",x.O)
D.fkA=new A.z("resumos-erro-topico",x.O)
D.fkS=new A.z("feynman-codigo-penal-secao",x.O)
D.fl0=new A.z("resumo-concluir",x.O)
D.fli=new A.z("resumos-folha-risquinho",x.O)
D.flt=new A.z("resumos-lei-seca-mostrar-mais",x.O)
D.fmb=new A.z("resumos-lei-seca-ver-todas",x.O)
D.fmQ=new A.z("resumos-carregando-topico",x.O)
D.fnr=new A.z("resumos-lei-seca-tentar-de-novo",x.O)
D.fnR=new A.z("conceituais-cp-progresso",x.O)
D.fnS=new A.z("feynman-cp-modo-revisao",x.O)
D.fo0=new A.z("resumos-areas-ver-todos",x.O)
D.fo2=new A.z("resumos-em-alta-vazio",x.O)
D.fov=new As.T2(1,B.d1,null)
D.fow=new As.T2(32,B.a0,null)})();(function staticFields(){$.a4U=A.J(x.N,A.D("+(aF,lO)"))
$.dTB=A.J(x.N,A.D("a3<lO?>"))
$.enE=A.J(x.N,A.D("+(aF,K<my>)"))
$.enD=A.J(x.N,A.D("+(aF,my)"))})();(function lazyInitializers(){var w=a.lazyFinal
w($,"fma","egO",()=>A.kT("indiceBuscaResumos"))})()};
(a=>{a["Y65jcU+CfJg68MOClnMW217N6iE="]=a.current})($__dart_deferred_initializers__);