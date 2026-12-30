((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,AH,Aa,O,Ab,AI,Aj,A0,AJ,AK,Ak,V,Al,AL,AM,AN,AO,H,Am,An,Ao,I,W,Ap,AP,Ac,AQ,Aq,Ad,C={
eaV(d,e,f,g,h,i,j){return new C.UN(d,j,h,i,g,e,f,null)},
kk(d){var w
switch(d){case"cornell":w=D.dHT
break
case"feynman":w=D.dJJ
break
case"sq3r":w=D.dIn
break
case"comparativas":w=D.dK_
break
case"fluxograma":w=D.dHD
break
case"mapas":w=D.dHW
break
case"palacio":w=D.dH4
break
default:w=D.dIg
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
Dr(d){var w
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
Dl(d){var w=d.d
if(w==null)w=""
return new A.ab(A.a([d.a,d.b,d.c,w],x.s),A.evx(),x.e).a5(0,"|")},
Al(d){var w,v,u,t,s,r,q,p=null,o=A.a(d.split("|"),x.s)
if(J.am(o)<4)return p
try{v=o
u=A.a3(v).i("ab<1,c>")
t=A.I(new A.ab(v,A.evw(),u),u.i("at.E"))
w=t
if(J.r(w,1).length===0||J.r(w,2).length===0)return p
v=J.r(w,0)
u=J.r(w,1)
s=J.r(w,2)
r=J.r(w,3).length===0?p:J.r(w,3)
return new E.hU(v,u,s,r,p,p,p,p,p,p)}catch(q){return p}},
exJ(d){var w,v,u,t,s,r,q,p,o,n,m=null,l="C\xf3digo Penal"
if(d<1||d>5)return m
w=""+d
v=A3.ewU("",l,w,"CP","","")
u="## Ideia central\n"+(v.b+"\n")+"\n"+(v.c+"\n")
for(t=v.d,s=t.length,r=0;r<s;++r){q=t[r]
u=u+"\n"+("## "+q.a+"\n")+(q.b+"\n")}u=u+"\n"+("## Exemplo, "+v.x+"\n")+(v.y+"\n")
t=v.w
s=t.length
if(s!==0){u+="\n## Pegadinhas\n"
for(r=0;r<s;++r){p=t[r]
u+="- **"+p.a+".** "+p.b+"\n"}}t=A.a([],x.s)
for(s=v.r,o=s.length,r=0;r<s.length;s.length===o||(0,A.K)(s),++r){n=s[r]
t.push("## "+n.a+"\n"+n.b)}return new E.hU("cp-art-"+w+"-conceitual","Direito Penal",l,"Art. "+w+"\xba, "+v.a,d,u.charCodeAt(0)==0?u:u,m,B.c.a5(t,"\n\n"),m,m)},
ex3(d){var w,v,u,t=d.toLowerCase()
for(w=0;w<27;++w){v="\xe0\xe1\xe2\xe3\xe4\xe5\xe8\xe9\xea\xeb\xec\xed\xee\xef\xf2\xf3\xf4\xf5\xf6\xf9\xfa\xfb\xfc\xe7\xf1\xfd\xff"[w]
u="aaaaaaeeeeiiiiooooouuuucnyy"[w]
t=A.a4(t,v,u)}return t},
eFu(d){var w=J.Q(d),v=E.iR(w.h(d,"area"))
w=E.b5Y(w.h(d,"total"))
return new C.lp(v,w==null?0:w)},
e75(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="conteudo",j="resumo_geral",i=A.a([],x.eJ),h=J.Q(d),g=h.h(d,"perguntas"),f=x.j
if(f.b(g))for(w=J.af(g),v=x.f;w.t();){u=w.gC(w)
if(v.b(u)){t=J.Q(u)
s=t.h(u,"pergunta")
r=s==null?l:B.b.p(J.a_(s))
if(r==null)r=""
if(r.length!==0){t=t.h(u,"resposta")
t=t==null?l:B.b.p(J.a_(t))
i.push(new C.ad4(r,t==null?"":t))}}else{t=u==null
s=t?l:B.b.p(J.a_(u))
if((s==null?"":s).length!==0){t=t?l:B.b.p(J.a_(u))
i.push(new C.ad4(t==null?"":t,""))}}}q=A.a([],x.gG)
p=h.h(d,"anotacoes")
if(f.b(p))for(w=J.af(p),v=x.f;w.t();){o=w.gC(w)
if(v.b(o)){t=J.r(o,k)
t=t==null?l:B.b.p(J.a_(t))
t=(t==null?"":t).length!==0}else t=!1
if(t){t=J.Q(o)
s=t.h(o,"topico")
s=s==null?l:B.b.p(J.a_(s))
if(s==null)s=""
t=t.h(o,k)
t=t==null?l:B.b.p(J.a_(t))
q.push(new C.awK(s,t==null?"":t))}}n=A.a([],x.s)
m=h.h(d,"palavras_chave")
if(f.b(m))B.c.v(n,J.bI(m,E.faU(),x.N).bI(0,new C.bgJ()))
return new C.bgI(n,i,q,E.iR(h.h(d,j)).length===0?l:E.iR(h.h(d,j)))},
e7I(d){var w="revisao_final",v=new C.bms(),u=J.Q(d),t=E.iR(u.h(d,"conceito")),s=E.iR(u.h(d,"explicacao_simples")),r=v.$3(u.h(d,"lacunas"),"ponto","explicacao")
v=v.$3(u.h(d,"analogias"),"analogia","relacao")
return new C.bmr(t,s,r,v,E.iR(u.h(d,w)).length===0?null:E.iR(u.h(d,w)))},
ela(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
for(w=A.N(d),v=new A.b9(d,d.gD(d),w.i("b9<b7.E>")),u=x.f,w=w.i("b7.E"),t=x.N,s=x.z,r=i,q=r;v.t();){p=v.d
if(p==null)p=w.a(p)
o=J.Q(p)
n=o.h(p,"conteudo")
if(u.b(n))m=J.cL(n,t,s)
else m=typeof n=="string"&&n.length!==0?J.cL(u.a(B.R.bw(0,n,i)),t,s):i
if(m==null)continue
l=o.h(p,"metodo")
l=l==null?i:B.b.p(J.a_(l))
if((l==null?"":l)==="cornell"){k=C.e75(m)
p=!1
if(k.a.length===0)if(k.b.length===0)if(k.c.length===0){p=k.d
p=p==null||p.length===0}if(!p)q=k}else{p=o.h(p,"metodo")
p=p==null?i:B.b.p(J.a_(p))
if((p==null?"":p)==="feynman"){j=C.e7I(m)
if(!j.gqh())r=j}}}return new C.Z0(q,r)},
f2C(d){var w,v,u,t,s=A.J(x.N,x.S)
for(w=J.af(d);w.t();){v=J.r(w.gC(w),"area")
u=v==null?null:B.b.p(J.a_(v))
if(u==null)u=""
if(u.length===0)continue
v=s.h(0,u)
s.n(0,u,(v==null?0:v)+1)}w=s.$ti.i("bx<1,2>")
w=A.eO(new A.bx(s,w),new C.dV5(),w.i("M.E"),x.U)
t=A.I(w,A.N(w).i("M.E"))
B.c.bg(t,new C.dV6())
return t},
b6U(){var w=0,v=A.m(x.eP),u,t=2,s=[],r,q,p,o,n,m,l
var $async$b6U=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
p=$.b3().b
p===$&&A.e()
w=7
return A.b(p.rO("get_resumos_areas_counts",x.z).aB(0,B.bd),$async$b6U)
case 7:r=e
p=J.dA(x.j.a(r),x.P)
p=new A.ab(p,C.exK(),A.N(p).i("ab<b7.E,lp>")).bI(0,new C.dXj())
o=A.I(p,p.$ti.i("M.E"))
B.c.bg(o,new C.dXk())
q=o
if(J.am(q)!==0){u=q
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
return A.b(E.b6o("area",B.H_),$async$b6U)
case 8:u=l.f2C(e)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b6U,v)},
dWX(d){var w=0,v=A.m(x.Z),u,t,s,r
var $async$dWX=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=B.b.p(d)
s=A.a4(s,"%","")
t=A.a4(s,","," ")
if(t.length<2){u=D.adh
w=1
break}s=$.b3().b
s===$&&A.e()
r=J
w=3
return A.b(s.a1("resumos_juridicos").av(0,"id, area, tema, subtema, ordem_subtema").jb("area.ilike.%"+t+"%,tema.ilike.%"+t+"%,subtema.ilike.%"+t+"%").c4(80).aB(0,B.bd),$async$dWX)
case 3:s=r.dA(f,x.P)
s=new A.ab(s,E.eel(),A.N(s).i("ab<b7.E,hU>")).bI(0,new C.dWY())
s=A.I(s,s.$ti.i("M.E"))
u=s
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dWX,v)},
dY8(d,e,f,g){var w=0,v=A.m(x.d),u,t,s,r
var $async$dY8=A.i(function(h,i){if(h===1)return A.j(i,v)
for(;;)switch(w){case 0:r=$.b3().b
r===$&&A.e()
t=r.a1("resumos_juridicos").av(0,"id, area, tema, subtema, ordem_subtema, markdown, exemplos, termos")
r=B.b.p(e)
if(r.length!==0)t=t.a8("id",r)
else{if(d.length!==0)t=t.a8("area",d)
if(g.length!==0)t=t.a8("tema",g)
if(f.length!==0)t=t.a8("subtema",f)}r=t.c4(1).ej().aB(0,B.bd)
w=3
return A.b(r,$async$dY8)
case 3:s=i
if(s==null){u=null
w=1
break}u=E.emx(J.cL(x.f.a(s),x.N,x.z))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dY8,v)},
dXQ(d){return C.f4c(d)},
f4c(d){var w=0,v=A.m(x.g6),u,t,s,r
var $async$dXQ=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=$.b3().b
t===$&&A.e()
s=C
r=J
w=3
return A.b(t.a1("resumo_metodologias").av(0,"metodo, conteudo").a8("resumo_id",d).aB(0,B.bd),$async$dXQ)
case 3:u=s.ela(r.dA(f,x.P))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dXQ,v)},
avs(d,e){return C.f6V(d,e)},
f6V(b5,b6){var w=0,v=A.m(x.P),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$avs=A.i(function(b8,b9){if(b8===1){s.push(b9)
w=t}for(;;)switch(w){case 0:b1=$.b3().b
b1===$&&A.e()
r=b1
q=r.gaP().e.a
if(q==null)throw A.y(D.bpA)
t=4
w=7
return A.b(r.a1("resumo_metodologias").av(0,"conteudo").a8("resumo_id",b5.a).a8("metodo",b6).ej().aB(0,B.bd),$async$avs)
case 7:p=b9
b1=p
o=b1==null?null:J.r(b1,"conteudo")
if(x.f.b(o)&&J.c_(o)){b1=J.cL(o,x.N,x.z)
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
return A.b(b1.kx("assistente-juridica",BH.dYU(A.a([a1,A.a7(["role","user","content",b6==="cornell"?a4+'Crie um resumo usando o M\xe9todo Cornell. Retorne ESTRITAMENTE JSON:\n{\n  "palavras_chave": ["...", "..."],\n  "perguntas": [\n    { "pergunta": "...", "resposta": "..." }\n  ],\n  "anotacoes": [\n    { "topico": "...", "conteudo": "..." }\n  ],\n  "resumo_geral": "..."\n}':a4+'Crie um resumo usando a T\xe9cnica Feynman. Retorne ESTRITAMENTE JSON:\n{\n  "conceito": "...",\n  "explicacao_simples": "...",\n  "lacunas": [\n    { "ponto": "...", "explicacao": "..." }\n  ],\n  "analogias": [\n    { "analogia": "...", "relacao": "..." }\n  ],\n  "revisao_final": "..."\n}'],e,a0)],x.t),"resumos"),d).aB(0,B.MK),$async$avs)
case 12:m=b9
n=m.a
t=2
w=11
break
case 9:t=8
b3=s.pop()
b1=A.a2(b3)
if(b1 instanceof A.wo){l=b1
if(l.a===403)throw A.y(D.bpC)
if(l.a===429)throw A.y(D.bpB)
throw A.y(D.uX)}else throw A.y(D.uX)
w=11
break
case 8:w=2
break
case 11:if(typeof n=="string")try{n=B.R.bw(0,n,null)}catch(b7){k=A.a2(b7)
j=A.ak(b7)}b1=x.f
a3=""
if(b1.b(n)){if(J.r(n,"error")!=null)throw A.y(D.uX)
a5=J.r(n,"choices")
if(x.j.b(a5)){e=J.Q(a5)
e=e.gbA(a5)&&b1.b(e.gN(a5))}else e=!1
if(e){a6=J.r(b1.a(J.ek(a5)),"message")
if(b1.b(a6)){e=J.r(a6,"content")
a3=B.b.p(A.n(e==null?"":e))}}if(a3.length===0){e=J.r(n,"reply")
if(e==null)e=J.r(n,"text")
a3=B.b.p(A.n(e==null?"":e))}}if(a3.length===0)throw A.y(D.uX)
e=A.a4(a3,"```json","")
a7=B.b.p(A.a4(e,"```",""))
a8=B.b.cc(a7,"{")
a9=B.b.mX(a7,"}")
b0=B.R.bw(0,a8>=0&&a9>=a8?B.b.Z(a7,a8,a9+1):a7,null)
if(!b1.b(b0))A.ay(D.uX)
b1=x.N
i=J.cL(b0,b1,x.z)
if(!(b6==="cornell"?!C.e75(i).gqh():!C.e7I(i).gqh()))throw A.y(D.uX)
t=14
w=17
return A.b(r.a1("resumo_metodologias").hD(A.a7(["resumo_id",b5.a,"metodo",b6,"conteudo",i],b1,x.aU),"resumo_id,metodo").aB(0,B.ds),$async$avs)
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
eom(d,e,f,g,h,i,j,k,l,m){return new C.CI(l,i,j,k,e,g,d,f,h,m,null)},
b6p(d){var w=E.dF(d)
if(B.b.k(w,"lei penal especial"))return D.dHM
if(B.b.k(w,"processual penal"))return D.dJh
if(B.b.k(w,"penal"))return D.dJc
if(B.b.k(w,"processual civil"))return D.dHX
if(B.b.k(w,"civil"))return D.dH2
if(B.b.k(w,"constitucional"))return D.dJ4
if(B.b.k(w,"administrativo"))return D.dJY
if(B.b.k(w,"tributario"))return D.dHb
if(B.b.k(w,"processual do trabalho"))return D.dHq
if(B.b.k(w,"trabalho"))return D.dJ9
if(B.b.k(w,"empresarial"))return D.dHk
if(B.b.k(w,"financeiro"))return D.dHK
if(B.b.k(w,"previdenciario"))return D.dHd
if(B.b.k(w,"ambiental"))return D.dHV
if(B.b.k(w,"urbanistico"))return D.dJL
if(B.b.k(w,"humanos"))return D.dHJ
if(B.b.k(w,"internacional"))return D.dJI
if(B.b.k(w,"desportivo"))return D.dH6
if(B.b.k(w,"portugues"))return D.dIz
if(B.b.k(w,"politicas publicas"))return D.dIM
if(B.b.k(w,"formacao"))return D.dIk
if(B.b.k(w,"teoria")||B.b.k(w,"filosofia"))return D.dJX
if(B.b.k(w,"concorrencial"))return D.dKg
return D.dKc},
UN:function UN(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b0Z:function b0Z(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cXm:function cXm(d){this.a=d},
cXn:function cXn(d){this.a=d},
cXl:function cXl(d,e){this.a=d
this.b=e},
cXo:function cXo(d){this.a=d},
cXk:function cXk(){},
GV:function GV(d,e){this.c=d
this.a=e},
c6X:function c6X(d){this.a=d},
aSl:function aSl(d,e){this.b=d
this.a=e},
a2r:function a2r(d,e){this.c=d
this.a=e},
a2s:function a2s(d,e){this.c=d
this.a=e},
ccZ:function ccZ(d){this.a=d},
cd_:function cd_(d){this.a=d},
TW:function TW(d,e,f,g,h){var _=this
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
co1:function co1(d){this.a=d},
co2:function co2(d,e){this.a=d
this.b=e},
co3:function co3(d){this.a=d},
co5:function co5(d,e){this.a=d
this.b=e},
co4:function co4(d){this.a=d},
MQ:function MQ(d,e){this.a=d
this.b=e},
lp:function lp(d,e){this.a=d
this.b=e},
ad4:function ad4(d,e){this.a=d
this.b=e},
awK:function awK(d,e){this.a=d
this.b=e},
bgI:function bgI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bgJ:function bgJ(){},
K8:function K8(d,e){this.a=d
this.b=e},
bmr:function bmr(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bms:function bms(){},
Z0:function Z0(d,e){this.a=d
this.b=e},
dV5:function dV5(){},
dV6:function dV6(){},
dXj:function dXj(){},
dXk:function dXk(){},
dWY:function dWY(){},
Ja:function Ja(d){this.a=d},
abj:function abj(d,e,f,g,h,i){var _=this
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
csG:function csG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
csF:function csF(d){this.a=d},
csH:function csH(d){this.a=d},
csu:function csu(d,e){this.a=d
this.b=e},
csv:function csv(d){this.a=d},
cst:function cst(d,e){this.a=d
this.b=e},
csW:function csW(d,e){this.a=d
this.b=e},
csX:function csX(d,e){this.a=d
this.b=e},
csI:function csI(d,e){this.a=d
this.b=e},
csJ:function csJ(d,e){this.a=d
this.b=e},
csK:function csK(d){this.a=d},
csO:function csO(d,e){this.a=d
this.b=e},
csP:function csP(d,e,f){this.a=d
this.b=e
this.c=f},
csQ:function csQ(d,e){this.a=d
this.b=e},
csR:function csR(d){this.a=d},
csM:function csM(d){this.a=d},
csN:function csN(d){this.a=d},
csL:function csL(d){this.a=d},
csE:function csE(d,e,f){this.a=d
this.b=e
this.c=f},
csD:function csD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
csV:function csV(d,e){this.a=d
this.b=e},
csT:function csT(d,e){this.a=d
this.b=e},
csU:function csU(d){this.a=d},
csS:function csS(d){this.a=d},
ct_:function ct_(){},
ct0:function ct0(d){this.a=d},
ct1:function ct1(d){this.a=d},
ct2:function ct2(d,e){this.a=d
this.b=e},
csZ:function csZ(d,e){this.a=d
this.b=e},
ct3:function ct3(){},
ct5:function ct5(d){this.a=d},
ct4:function ct4(d){this.a=d},
csB:function csB(){},
csC:function csC(d){this.a=d},
ct6:function ct6(){},
csY:function csY(d){this.a=d},
csy:function csy(d){this.a=d},
csx:function csx(d){this.a=d},
csz:function csz(d){this.a=d},
csw:function csw(d){this.a=d},
csA:function csA(d){this.a=d},
amS:function amS(d,e,f){this.c=d
this.d=e
this.a=f},
aVZ:function aVZ(){this.d=!1
this.c=this.a=null},
cEX:function cEX(d){this.a=d},
cEW:function cEW(d){this.a=d},
aKR:function aKR(d,e,f){this.c=d
this.d=e
this.a=f},
c_X:function c_X(d){this.a=d},
c_Z:function c_Z(d,e){this.a=d
this.b=e},
c_Y:function c_Y(){},
c0_:function c0_(){},
c00:function c00(){},
c01:function c01(){},
c02:function c02(){},
c03:function c03(d,e,f,g){var _=this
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
aqH:function aqH(d,e,f,g,h,i,j,k){var _=this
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
dFJ:function dFJ(){},
dFK:function dFK(){},
dFg:function dFg(){},
dEW:function dEW(){},
dEX:function dEX(){},
dEY:function dEY(d,e){this.a=d
this.b=e},
dEZ:function dEZ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dFs:function dFs(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dF3:function dF3(){},
dF4:function dF4(){},
dF5:function dF5(){},
dFb:function dFb(){},
dFc:function dFc(){},
dFd:function dFd(){},
dFa:function dFa(d,e){this.a=d
this.b=e},
dF1:function dF1(d){this.a=d},
dF2:function dF2(d,e){this.a=d
this.b=e},
dEQ:function dEQ(){},
dFI:function dFI(d){this.a=d},
dES:function dES(d,e){this.a=d
this.b=e},
dET:function dET(d,e){this.a=d
this.b=e},
dEU:function dEU(){},
dEV:function dEV(d){this.a=d},
dEk:function dEk(d,e){this.a=d
this.b=e},
dEl:function dEl(d,e,f){this.a=d
this.b=e
this.c=f},
dEm:function dEm(d,e){this.a=d
this.b=e},
dEn:function dEn(){},
dEo:function dEo(d){this.a=d},
dFe:function dFe(d){this.a=d},
dEM:function dEM(d,e){this.a=d
this.b=e},
dEN:function dEN(d){this.a=d},
dEO:function dEO(d){this.a=d},
dEP:function dEP(d,e){this.a=d
this.b=e},
dF7:function dF7(d){this.a=d},
dF8:function dF8(d,e){this.a=d
this.b=e},
dF9:function dF9(d,e,f){this.a=d
this.b=e
this.c=f},
dEJ:function dEJ(d,e,f){this.a=d
this.b=e
this.c=f},
dEI:function dEI(d,e,f){this.a=d
this.b=e
this.c=f},
dEH:function dEH(){},
dEF:function dEF(d){this.a=d},
dEG:function dEG(d){this.a=d},
dED:function dED(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dEC:function dEC(d){this.a=d},
dEE:function dEE(){},
dFr:function dFr(d,e){this.a=d
this.b=e},
dFo:function dFo(d){this.a=d},
dFp:function dFp(d){this.a=d},
dFq:function dFq(d){this.a=d},
dEr:function dEr(d,e,f){this.a=d
this.b=e
this.c=f},
dEq:function dEq(d,e){this.a=d
this.b=e},
dEp:function dEp(d,e,f){this.a=d
this.b=e
this.c=f},
dEB:function dEB(d){this.a=d},
dEA:function dEA(d){this.a=d},
dEy:function dEy(){},
dEz:function dEz(){},
dEx:function dEx(d){this.a=d},
dEv:function dEv(d){this.a=d},
dEw:function dEw(d){this.a=d},
dEt:function dEt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dEs:function dEs(d,e,f){this.a=d
this.b=e
this.c=f},
dEu:function dEu(d,e,f){this.a=d
this.b=e
this.c=f},
dFf:function dFf(d){this.a=d},
dF6:function dF6(d,e,f){this.a=d
this.b=e
this.c=f},
dEL:function dEL(d){this.a=d},
dEK:function dEK(d,e){this.a=d
this.b=e},
dFh:function dFh(d,e){this.a=d
this.b=e},
dFj:function dFj(d){this.a=d},
dFB:function dFB(d){this.a=d},
dFC:function dFC(d){this.a=d},
dFz:function dFz(d){this.a=d},
dFA:function dFA(d,e){this.a=d
this.b=e},
dFy:function dFy(d,e){this.a=d
this.b=e},
dFx:function dFx(){},
dFw:function dFw(d){this.a=d},
dFn:function dFn(d){this.a=d},
dFm:function dFm(d){this.a=d},
dFl:function dFl(d,e){this.a=d
this.b=e},
dFk:function dFk(d,e,f){this.a=d
this.b=e
this.c=f},
dER:function dER(d,e){this.a=d
this.b=e},
dFi:function dFi(){},
dF_:function dF_(d,e,f){this.a=d
this.b=e
this.c=f},
dFv:function dFv(d,e){this.a=d
this.b=e},
dFt:function dFt(d){this.a=d},
dFu:function dFu(d,e){this.a=d
this.b=e},
dFE:function dFE(d,e,f){this.a=d
this.b=e
this.c=f},
dFF:function dFF(){},
dFG:function dFG(d){this.a=d},
dFD:function dFD(d,e){this.a=d
this.b=e},
dFH:function dFH(d,e){this.a=d
this.b=e},
dF0:function dF0(d,e,f){this.a=d
this.b=e
this.c=f},
fde(d,e,f){var w,v,u,t,s,r=E.b6z(d,e)
if(r==null)return null
w=E.dF(f)
for(v=r.c,u=v.length,t=0;t<v.length;v.length===u||(0,A.K)(v),++t){s=v[t]
if(E.dF(s.a)===w)return s}return null},
eyu(d){var w,v,u="process",t=E.dF(d),s=A.a4(t," ","-")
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
f7R(d){var w
if(!x.f.b(d))return null
w=AB.eh3(J.cL(d,x.N,x.z))
if(w.a.length===0||w.c.length===0)return null
return B.c.bZ(w.c,0,new C.e0k())===0?null:w},
evd(d,e){var w=C.eyu(d),v=$.a4U.H(0,w)
if(v!=null){$.a4U.n(0,w,v)
if(new A.aD(Date.now(),0,!1).c7(v.a).a>=18e8&&!$.dSM.W(0,w))C.erF(d,w,e)
return A.dl(v.b,x.M)}return C.erF(d,w,e)},
erF(d,e,f){var w=$.dSM.h(0,e)
if(w==null){w=new C.dOL(f,d,e).$0()
$.dSM.n(0,e,w)}return w},
f5O(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=B.b.p(e)
if(l.length!==0)for(w=d.c,v=w.length,u=0;u<v;++u)for(t=w[u].c,s=t.length,r=0;r<s;++r){q=t[r]
if(q.a===l){p=q.d
p=p!=null&&B.b.p(p).length!==0}else p=!1
if(p)return q}o=E.dF(g)
n=E.dF(f==null?"":f)
if(o.length===0||n.length===0)return null
for(l=d.c,w=l.length,u=0;u<l.length;l.length===w||(0,A.K)(l),++u){m=l[u]
if(E.dF(m.a)!==o)continue
for(v=m.c,t=v.length,r=0;r<v.length;v.length===t||(0,A.K)(v),++r){q=v[r]
if(E.dF(q.b)===n){s=q.d
s=s!=null&&B.b.p(s).length!==0}else s=!1
if(s)return q}}return null},
dXz(d,e,f,g){var w=0,v=A.m(x.cK),u,t
var $async$dXz=A.i(function(h,i){if(h===1)return A.j(i,v)
for(;;)switch(w){case 0:w=3
return A.b(C.evd(d,null),$async$dXz)
case 3:t=i
if(t==null){u=null
w=1
break}u=C.f5O(t,e,f,g)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dXz,v)},
f3B(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=E.dF(a4)
if(a2.length===0)return D.FZ
w=$.efY()
A.h2(a3)
v=w.a.get(a3)
if(v==null){w=A.a([],x.d2)
for(u=J.af(a3),t=x.s,s=x.bN;u.t();){r=u.gC(u)
q=E.dF(r.a)
p=A.a([],s)
for(r=r.c,o=r.length,n=0;n<r.length;r.length===o||(0,A.K)(r),++n){m=r[n]
l=E.dF(m.a)
k=A.a([],t)
for(j=m.c,i=j.length,h=0;h<j.length;j.length===i||(0,A.K)(j),++h)k.push(E.dF(j[h].b))
p.push(new A.aY_(k,l))}w.push(new A.aXy(q,p))}$.efY().n(0,a3,w)
v=w}g=A.a([],x.a)
for(w=J.Q(a3),u=J.Q(v),f=0;f<w.gD(a3);++f){e=w.h(a3,f)
t=u.h(v,f)
if(A.dg(t.a,a2,0))g.push(new C.z6(e.a,null,null,""))
for(t=e.c,s=e.a,d=0;d<t.length;++d){m=t[d]
r=J.r(u.h(v,f).b,d)
if(A.dg(r.b,a2,0))g.push(new C.z6(s,m.a,null,""))
for(r=m.c,q=m.a,a0=0;a0<r.length;++a0){a1=r[a0]
p=J.r(J.r(u.h(v,f).b,d).a,a0)
if(A.dg(p,a2,0))g.push(new C.z6(s,q,a1.b,a1.a))
if(g.length>=80)return g}}}return A.bV(g,0,A.cv(80,"count",x.S),x.g).bx(0)},
e0k:function e0k(){},
e0j:function e0j(){},
dOL:function dOL(d,e,f){this.a=d
this.b=e
this.c=f},
z6:function z6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b7f(d,e,f,g){return C.f60(d,e,f,g)},
f60(d,e,f,g){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$b7f=A.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
s=C.f6W(e,f)
p=$.t0()
o=A.a([A6.T7(s,"application/pdf",g)],x.r)
n=A.a([g],x.s)
m=B.b.Z(g,0,g.length-4)
w=6
return A.b(p.hF(0,X.tN(n,o,m,m)),$async$b7f)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a2(k)
q=A.ak(k)
if(d.e!=null)d.a0(x.q).f.aR(M.Ao)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$b7f,v)},
eth(d){var w,v=A.a4(d,"\u2014",",")
v=A.a4(v,"\u2013","-")
v=A.a4(v,"\u201c",'"')
v=A.a4(v,"\u201d",'"')
v=A.a4(v,"\u2018","'")
v=A.a4(v,"\u2019","'")
w=A.V("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a4(v,w,"")},
f12(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.eth(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.K)(w),++u){for(t=B.b.dv(B.b.p(w[u]),A.V("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.K)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
f6W(b7,b8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=null,a9="0.15 0.39 0.92",b0="0.12 0.23 0.54",b1="0.94 0.96 1.00",b2="0.12 0.16 0.22",b3="1.00 0.95 0.95",b4="0.57 0.25 0.05",b5="1.00 0.98 0.92",b6=A.a([],x._)
for(w=b7.length,v=x.R,u=0;u<b7.length;b7.length===w||(0,A.K)(b7),++u){t=b7[u]
s=A.a([],v)
r=new C.e_m(s)
q=t.x
if(q==null)q="Art. "+t.a+"\xba"
r.$7("METODO CORNELL, "+b8.toUpperCase()+", "+q.toUpperCase(),10,!0,a9,a8,0,92)
r.$7(t.b,20,!0,b0,a8,6,46)
r.$7("Texto da lei",11,!0,b0,b1,14,88)
r.$7(t.c,11,!1,b2,b1,4,88)
r.$7("Perguntas",12,!0,a9,a8,16,88)
for(q=t.d,p=0;p<q.length;p=o){o=p+1
r.$7(""+o+". "+q[p],11,!0,b0,a8,5,88)}r.$7("Anotacoes",12,!0,a9,a8,16,88)
for(q=t.e,n=q.length,m=0;m<q.length;q.length===n||(0,A.K)(q),++m)r.$7("- "+q[m],11,!1,b2,a8,5,88)
r.$7("Pegadinhas de prova",11,!0,"0.60 0.11 0.11",b3,16,88)
for(q=t.f,n=q.length,m=0;m<q.length;q.length===n||(0,A.K)(q),++m)r.$7("- "+q[m],11,!1,b2,b3,4,88)
r.$7("Sintese Cornell",11,!0,b4,b5,16,88)
r.$7(t.r,11,!1,b2,b5,4,88)
r.$7("Frase para guardar: "+t.w,11,!0,b4,b5,6,88)
r.$7("Estudos Juridicos, Resumos Cornell",9,!1,"0.42 0.45 0.50",a8,18,100)
l=A.a([],v)
for(q=s.length,k=744,m=0;m<s.length;s.length===q||(0,A.K)(s),++m){n=s[m].a
if(k-(n[1]*1.45+n[5])<52&&l.length!==0){b6.push(l)
l=A.a([],v)
k=744}j=n[5]
i=n[1]
k-=j+i
l.push(new A.pB([n[0],i,n[2],n[3],n[4],k]))
k-=n[1]*0.45}if(l.length!==0)b6.push(l)}if(b6.length===0)b6.push(A.a([],v))
h=A.a([],x.s)
w=x.X
v=A.a([],w)
for(p=0;p<b6.length;++p)v.push(5+p*2)
h.push("<< /Type /Catalog /Pages 2 0 R >>")
h.push("<< /Type /Pages /Kids ["+new A.ab(v,new C.e_n(),x.E).a5(0," ")+"] /Count "+b6.length+" >>")
h.push(y.E)
h.push(y.d)
for(p=0;p<b6.length;){h.push(y.s+(v[p]+1)+" 0 R >>")
g=new A.eB("")
g.a="1 1 1 rg 0 0 595 842 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.15 0.39 0.92 rg 0 800 595 42 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.15 0.39 0.92 rg 0 800 595 42 re f\n0.12 0.23 0.54 rg 0 796 595 4 re f\n"
for(q=b6[p],n=q.length,u=0;u<q.length;q.length===n||(0,A.K)(q),++u){j=q[u].a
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
a3=C.eth(f)
a3=A.a4(a3,"\\","\\\\")
a3=A.a4(a3,"(","\\(")
j="BT /"+j+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a4(a3,")","\\)")+") Tj ET\n"
g.a+=j}++p
q=g.a+=y.x+p+" de "+b6.length+") Tj ET\n"
h.push("<< /Length "+B.fy.bL(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.q(0)+"endstream")}a4=new A.D0($.xQ())
a5=new C.e_o(a4)
a5.$1("%PDF-1.4\n")
a6=A.a([],w)
for(p=0;p<h.length;p=o){a6.push(a4.gD(0))
o=p+1
a5.$1(""+o+" 0 obj\n"+h[p]+"\nendobj\n")}a7=a4.gD(0)
a5.$1("xref\n0 "+(h.length+1)+"\n")
a5.$1("0000000000 65535 f \n")
for(w=a6.length,u=0;u<a6.length;a6.length===w||(0,A.K)(a6),++u)a5.$1(B.b.aQ(B.m.q(a6[u]),10,"0")+" 00000 n \n")
a5.$1("trailer\n<< /Size "+(h.length+1)+" /Root 1 0 R >>\nstartxref\n"+a7+"\n%%EOF\n")
return a4.qe()},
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
bLR:function bLR(d){this.a=d},
bLS:function bLS(d,e){this.a=d
this.b=e},
bLQ:function bLQ(d){this.a=d},
J1:function J1(d,e,f){this.c=d
this.d=e
this.a=f},
aS5:function aS5(d){var _=this
_.d=!1
_.e=d
_.c=_.a=null},
ckN:function ckN(d){this.a=d},
ckO:function ckO(d){this.a=d},
ckM:function ckM(d){this.a=d},
ckP:function ckP(d,e,f){this.a=d
this.b=e
this.c=f},
ckL:function ckL(d,e){this.a=d
this.b=e},
ckK:function ckK(d,e){this.a=d
this.b=e},
e_m:function e_m(d){this.a=d},
e_n:function e_n(){},
e_o:function e_o(d){this.a=d},
b7g(d,e,f,g){return C.f61(d,e,f,g)},
f61(d,e,f,g){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$b7g=A.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
s=C.f6X(e,f)
p=$.t0()
o=A.a([A6.T7(s,"application/pdf",g)],x.r)
n=A.a([g],x.s)
m=B.b.Z(g,0,g.length-4)
w=6
return A.b(p.hF(0,X.tN(n,o,m,m)),$async$b7g)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a2(k)
q=A.ak(k)
if(d.e!=null)d.a0(x.q).f.aR(M.Ao)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$b7g,v)},
etg(d){var w,v=A.a4(d,"\u2014",",")
v=A.a4(v,"\u2013","-")
v=A.a4(v,"\u201c",'"')
v=A.a4(v,"\u201d",'"')
v=A.a4(v,"\u2018","'")
v=A.a4(v,"\u2019","'")
w=A.V("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a4(v,w,"")},
f11(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.etg(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.K)(w),++u){for(t=B.b.dv(B.b.p(w[u]),A.V("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.K)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
f6X(b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=null,a9="0.57 0.25 0.05",b0="1.00 0.98 0.92",b1="0.12 0.16 0.22",b2="1.00 0.97 0.93",b3="1.00 0.95 0.95",b4=A.a([],x._)
for(w=b5.length,v=x.R,u=0;u<b5.length;b5.length===w||(0,A.K)(b5),++u){t=b5[u]
s=A.a([],v)
r=new C.e_p(s)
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
for(q=t.r,p=q.length,o=0;o<q.length;q.length===p||(0,A.K)(q),++o)r.$7("- "+q[o],11,!1,b1,a8,5,88)
r.$7("5. Ensine de volta, sem olhar",11,!0,"0.60 0.20 0.07",b2,16,88)
for(q=t.w,n=0;n<q.length;n=m){m=n+1
r.$7(""+m+". "+q[n],11,!0,b1,b2,5,88)}r.$7("Pegadinhas de prova",11,!0,"0.60 0.11 0.11",b3,16,88)
for(q=t.x,p=q.length,o=0;o<q.length;q.length===p||(0,A.K)(q),++o)r.$7("- "+q[o],11,!1,b1,b3,4,88)
r.$7("Frase para guardar: "+t.y,11,!0,a9,b0,14,88)
r.$7("Estudos Juridicos, Resumos Feynman",9,!1,"0.42 0.45 0.50",a8,18,100)
l=A.a([],v)
for(q=s.length,k=744,o=0;o<s.length;s.length===q||(0,A.K)(s),++o){p=s[o].a
if(k-(p[1]*1.45+p[5])<52&&l.length!==0){b4.push(l)
l=A.a([],v)
k=744}j=p[5]
i=p[1]
k-=j+i
l.push(new A.pB([p[0],i,p[2],p[3],p[4],k]))
k-=p[1]*0.45}if(l.length!==0)b4.push(l)}if(b4.length===0)b4.push(A.a([],v))
h=A.a([],x.s)
w=x.X
v=A.a([],w)
for(n=0;n<b4.length;++n)v.push(5+n*2)
h.push("<< /Type /Catalog /Pages 2 0 R >>")
h.push("<< /Type /Pages /Kids ["+new A.ab(v,new C.e_q(),x.E).a5(0," ")+"] /Count "+b4.length+" >>")
h.push(y.E)
h.push(y.d)
for(n=0;n<b4.length;){h.push(y.s+(v[n]+1)+" 0 R >>")
g=new A.eB("")
g.a="1 1 1 rg 0 0 595 842 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.96 0.62 0.04 rg 0 800 595 42 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.96 0.62 0.04 rg 0 800 595 42 re f\n0.57 0.25 0.05 rg 0 796 595 4 re f\n"
for(q=b4[n],p=q.length,u=0;u<q.length;q.length===p||(0,A.K)(q),++u){j=q[u].a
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
a3=C.etg(f)
a3=A.a4(a3,"\\","\\\\")
a3=A.a4(a3,"(","\\(")
j="BT /"+j+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a4(a3,")","\\)")+") Tj ET\n"
g.a+=j}++n
q=g.a+=y.x+n+" de "+b4.length+") Tj ET\n"
h.push("<< /Length "+B.fy.bL(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.q(0)+"endstream")}a4=new A.D0($.xQ())
a5=new C.e_r(a4)
a5.$1("%PDF-1.4\n")
a6=A.a([],w)
for(n=0;n<h.length;n=m){a6.push(a4.gD(0))
m=n+1
a5.$1(""+m+" 0 obj\n"+h[n]+"\nendobj\n")}a7=a4.gD(0)
a5.$1("xref\n0 "+(h.length+1)+"\n")
a5.$1("0000000000 65535 f \n")
for(w=a6.length,u=0;u<a6.length;a6.length===w||(0,A.K)(a6),++u)a5.$1(B.b.aQ(B.m.q(a6[u]),10,"0")+" 00000 n \n")
a5.$1("trailer\n<< /Size "+(h.length+1)+" /Root 1 0 R >>\nstartxref\n"+a7+"\n%%EOF\n")
return a4.qe()},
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
bLU:function bLU(d){this.a=d},
bLV:function bLV(d,e){this.a=d
this.b=e},
bLT:function bLT(d){this.a=d},
J3:function J3(d,e,f){this.c=d
this.d=e
this.a=f},
aS8:function aS8(d){var _=this
_.d=!1
_.e=d
_.c=_.a=null},
cln:function cln(d){this.a=d},
clo:function clo(d){this.a=d},
clm:function clm(d){this.a=d},
clp:function clp(d,e,f){this.a=d
this.b=e
this.c=f},
cll:function cll(d,e){this.a=d
this.b=e},
clk:function clk(d,e){this.a=d
this.b=e},
clj:function clj(d,e){this.a=d
this.b=e},
cli:function cli(d,e){this.a=d
this.b=e},
e_p:function e_p(d){this.a=d},
e_q:function e_q(){},
e_r:function e_r(d){this.a=d},
b7h(d,e,f,g){return C.f62(d,e,f,g)},
f62(d,e,f,g){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$b7h=A.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
s=C.f6Y(e,f)
p=$.t0()
o=A.a([A6.T7(s,"application/pdf",g)],x.r)
n=A.a([g],x.s)
m=B.b.Z(g,0,g.length-4)
w=6
return A.b(p.hF(0,X.tN(n,o,m,m)),$async$b7h)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a2(k)
q=A.ak(k)
if(d.e!=null)d.a0(x.q).f.aR(M.Ao)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$b7h,v)},
etf(d){var w,v=A.a4(d,"\u2014",",")
v=A.a4(v,"\u2013","-")
v=A.a4(v,"\u201c",'"')
v=A.a4(v,"\u201d",'"')
v=A.a4(v,"\u2018","'")
v=A.a4(v,"\u2019","'")
w=A.V("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a4(v,w,"")},
f10(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.etf(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.K)(w),++u){for(t=B.b.dv(B.b.p(w[u]),A.V("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.K)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
f6Y(b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="0.25 0.38 0.07",b1="0.12 0.16 0.22",b2="segue para a proxima pergunta.",b3="1.00 0.95 0.95",b4=A.a([],x._)
for(w=b5.length,v=x.R,u=0;u<b5.length;b5.length===w||(0,A.K)(b5),++u){t=b5[u]
s=A.a([],v)
r=new C.e_s(s)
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
for(q=t.r,n=q.length,m=0;m<q.length;q.length===n||(0,A.K)(q),++m)r.$7("- "+q[m],11,!1,b1,b3,4,88)
r.$7("Frase para guardar: "+t.w,11,!0,b0,"0.97 1.00 0.93",14,88)
r.$7("Estudos Juridicos, Resumos Fluxograma",9,!1,"0.42 0.45 0.50",a9,18,100)
l=A.a([],v)
for(q=s.length,k=744,m=0;m<s.length;s.length===q||(0,A.K)(s),++m){n=s[m].a
if(k-(n[1]*1.45+n[5])<52&&l.length!==0){b4.push(l)
l=A.a([],v)
k=744}j=n[5]
i=n[1]
k-=j+i
l.push(new A.pB([n[0],i,n[2],n[3],n[4],k]))
k-=n[1]*0.45}if(l.length!==0)b4.push(l)}if(b4.length===0)b4.push(A.a([],v))
h=A.a([],x.s)
w=x.X
v=A.a([],w)
for(p=0;p<b4.length;++p)v.push(5+p*2)
h.push("<< /Type /Catalog /Pages 2 0 R >>")
h.push("<< /Type /Pages /Kids ["+new A.ab(v,new C.e_t(),x.E).a5(0," ")+"] /Count "+b4.length+" >>")
h.push(y.E)
h.push(y.d)
for(p=0;p<b4.length;){h.push(y.s+(v[p]+1)+" 0 R >>")
g=new A.eB("")
g.a="1 1 1 rg 0 0 595 842 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.40 0.64 0.05 rg 0 800 595 42 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.40 0.64 0.05 rg 0 800 595 42 re f\n0.25 0.38 0.07 rg 0 796 595 4 re f\n"
for(q=b4[p],n=q.length,u=0;u<q.length;q.length===n||(0,A.K)(q),++u){j=q[u].a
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
a3=C.etf(f)
a3=A.a4(a3,"\\","\\\\")
a3=A.a4(a3,"(","\\(")
j="BT /"+j+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a4(a3,")","\\)")+") Tj ET\n"
g.a+=j}++p
q=g.a+=y.x+p+" de "+b4.length+") Tj ET\n"
h.push("<< /Length "+B.fy.bL(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.q(0)+"endstream")}a4=new A.D0($.xQ())
a5=new C.e_u(a4)
a5.$1("%PDF-1.4\n")
a6=A.a([],w)
for(p=0;p<h.length;p=a7){a6.push(a4.gD(0))
a7=p+1
a5.$1(""+a7+" 0 obj\n"+h[p]+"\nendobj\n")}a8=a4.gD(0)
a5.$1("xref\n0 "+(h.length+1)+"\n")
a5.$1("0000000000 65535 f \n")
for(w=a6.length,u=0;u<a6.length;a6.length===w||(0,A.K)(a6),++u)a5.$1(B.b.aQ(B.m.q(a6[u]),10,"0")+" 00000 n \n")
a5.$1("trailer\n<< /Size "+(h.length+1)+" /Root 1 0 R >>\nstartxref\n"+a8+"\n%%EOF\n")
return a4.qe()},
qe:function qe(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
uk:function uk(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j},
aIo:function aIo(d){this.a=d},
bLX:function bLX(d){this.a=d},
bLY:function bLY(d,e){this.a=d
this.b=e},
bLW:function bLW(d){this.a=d},
Es:function Es(d,e,f){this.c=d
this.d=e
this.a=f},
akL:function akL(d){var _=this
_.d=0
_.e=null
_.f=d
_.c=_.a=_.r=null},
clw:function clw(){},
clv:function clv(d){this.a=d},
clr:function clr(d){this.a=d},
cls:function cls(d,e){this.a=d
this.b=e},
clq:function clq(d,e){this.a=d
this.b=e},
clt:function clt(d,e){this.a=d
this.b=e},
clu:function clu(d){this.a=d},
clx:function clx(d){this.a=d},
clz:function clz(d,e,f){this.a=d
this.b=e
this.c=f},
cly:function cly(d){this.a=d},
clA:function clA(d){this.a=d},
clB:function clB(d,e,f){this.a=d
this.b=e
this.c=f},
clC:function clC(d){this.a=d},
clD:function clD(d){this.a=d},
clE:function clE(d,e,f){this.a=d
this.b=e
this.c=f},
e_s:function e_s(d){this.a=d},
e_t:function e_t(){},
e_u:function e_u(d){this.a=d},
k_(d){var w,v=B.b.p(d==null?"":d)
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
switch(C.k_(d)){case"cornell":w="Cornell"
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
HC(d){var w
switch(C.k_(d)){case"cornell":w=B.bl
break
case"feynman":w=B.ar
break
case"sq3r":w=B.fs
break
case"comparativas":w=S.p0
break
case"fluxograma":w=B.dQ
break
case"mapas":w=B.nn
break
case"palacio":w=B.m9
break
default:w=B.ao
break}return w},
ewq(d){var w
switch(C.k_(d)){case"cornell":w=L.EJ
break
case"feynman":w=B.mo
break
case"sq3r":w=D.bsl
break
case"comparativas":w=BL.EI
break
case"fluxograma":w=BE.im
break
case"mapas":w=B.fX
break
case"palacio":w=D.bsR
break
default:w=B.aV
break}return w},
vQ(d){var w=d==null?null:B.b.p(J.a_(d))
return w==null?"":w},
f0c(d){var w,v,u=x.f
if(u.b(d))return J.cL(d,x.N,x.z)
if(typeof d=="string"&&B.b.p(d).length!==0)try{w=B.R.bw(0,d,null)
if(u.b(w)){u=J.cL(w,x.N,x.z)
return u}if(typeof w=="string"&&B.b.p(w).length!==0){u=A.a7(["texto",w],x.N,x.z)
return u}}catch(v){u=A.a7(["texto",B.b.p(d)],x.N,x.z)
return u}return B.bJ},
dS2(d){var w,v,u=x.j
if(u.b(d))return d
if(typeof d=="string"&&B.b.p(d).length!==0)try{w=B.R.bw(0,d,null)
if(u.b(w))return w}catch(v){u=new A.ab(A.a(d.split("\n"),x.s),new C.dS3(),x.e).bI(0,new C.dS4())
u=A.I(u,u.$ti.i("M.E"))
return u}if(d==null)return B.d8
return[d]},
a54(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=A.a([],x.s)
for(w=J.af(C.dS2(d)),v=x.f,u=x.N,t=x.z;w.t();){s=w.gC(w)
if(v.b(s)){r=J.cL(s,u,t)
q=r.h(0,"texto")
if(q==null)q=r.h(0,"conteudo")
if(q==null)q=r.h(0,"resposta")
if(q==null)q=r.h(0,"explicacao")
if(q==null)q=r.h(0,"descricao")
p=q==null?m:B.b.p(J.a_(q))
if(p==null)p=""
q=r.h(0,"titulo")
if(q==null)q=r.h(0,"topico")
if(q==null)q=r.h(0,"nome")
o=q==null?m:B.b.p(J.a_(q))
if(o==null)o=""
q=o.length!==0
if(q&&p.length!==0)l.push(o+": "+p)
else if(p.length!==0)l.push(p)
else if(q)l.push(o)}else{q=s==null
n=q?m:B.b.p(J.a_(s))
if((n==null?"":n).length!==0){q=q?m:B.b.p(J.a_(s))
l.push(q==null?"":q)}}}return l},
f0d(d){var w,v,u,t,s,r=A.a([],x.t)
for(w=J.af(C.dS2(d)),v=x.f,u=x.N,t=x.z;w.t();){s=w.gC(w)
if(v.b(s))r.push(J.cL(s,u,t))}return r},
bJT(d,e){var w,v,u,t,s,r,q,p,o,n=J.Q(d),m=C.f0c(n.h(d,"conteudo")),l=n.h(d,"artigo_id")
l=C.vQ(l==null?n.h(d,"id"):l)
w=n.h(d,"lei_slug")
w=C.vQ(w==null?n.h(d,"slug"):w)
v=n.h(d,"numero_canonico")
if(v==null)v=n.h(d,"numero")
v=C.vQ(v==null?n.h(d,"artigo_numero"):v)
u=C.k_(C.vQ(n.h(d,"metodo")))
t=C.vQ(n.h(d,"titulo"))
s=n.h(d,"frase_guardar")
if(s==null)s=n.h(d,"frase_para_guardar")
s=C.vQ(s==null?n.h(d,"frase"):s)
r=C.a54(n.h(d,"pegadinhas"))
q=new C.bJU().$1(n.h(d,"aplicavel"))
p=n.h(d,"motivo_nao_aplicavel")
if(p==null)p=n.h(d,"motivo")
p=C.vQ(p==null?n.h(d,"nao_aplicavel_motivo"):p)
o=n.h(d,"versao_padrao")
n=C.vQ(o==null?n.h(d,"versao"):o)
o=e&&m.gbA(m)
return new C.mv(l,w.toLowerCase(),v,u,t,s,r,q,p,m,n,o)},
f4H(d,e){var w,v="^\\D*\\d+"
if(d.guH()!==e.guH())return B.m.ac(d.guH(),e.guH())
w=d.c
if(B.b.p(B.b.cF(w,A.V(v,!0,!1,!1,!1),"")).length===0&&B.b.p(B.b.cF(e.c,A.V(v,!0,!1,!1,!1),"")).length!==0)return-1
if(B.b.p(B.b.cF(w,A.V(v,!0,!1,!1,!1),"")).length!==0&&B.b.p(B.b.cF(e.c,A.V(v,!0,!1,!1,!1),"")).length===0)return 1
return B.b.ac(w,e.c)},
e8_(d,e,f,g,h,i,j,k,l,m){return new C.aBB(f,g,j,m,k,l,i,e,d,h,null)},
dS3:function dS3(){},
dS4:function dS4(){},
mv:function mv(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
bJU:function bJU(){},
bJV:function bJV(){},
bJW:function bJW(){},
bJX:function bJX(d){this.a=d},
bJY:function bJY(){},
bJZ:function bJZ(){},
bK_:function bK_(){},
P_:function P_(d){this.a=d},
bPp:function bPp(){},
bPr:function bPr(){},
bPs:function bPs(){},
bPq:function bPq(){},
af0:function af0(d,e){this.c=d
this.a=e},
aZX:function aZX(){var _=this
_.f=_.e=_.d=null
_.r=""
_.c=_.a=_.w=null},
cML:function cML(d,e){this.a=d
this.b=e},
cMQ:function cMQ(d,e){this.a=d
this.b=e},
cMP:function cMP(d,e){this.a=d
this.b=e},
cMR:function cMR(d){this.a=d},
cMO:function cMO(d,e){this.a=d
this.b=e},
cMS:function cMS(d,e,f){this.a=d
this.b=e
this.c=f},
cMN:function cMN(d,e){this.a=d
this.b=e},
cMT:function cMT(d){this.a=d},
cMM:function cMM(d){this.a=d},
RY:function RY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b0Q:function b0Q(d,e){var _=this
_.d=d
_.e=!0
_.f=null
_.r=""
_.w=60
_.x=null
_.y=e
_.z=0
_.c=_.a=_.Q=null},
cW8:function cW8(){},
cW4:function cW4(d){this.a=d},
cW5:function cW5(d,e){this.a=d
this.b=e},
cW6:function cW6(d,e){this.a=d
this.b=e},
cW7:function cW7(d){this.a=d},
cW3:function cW3(d,e){this.a=d
this.b=e},
cWb:function cWb(d){this.a=d},
cWc:function cWc(d){this.a=d},
cWa:function cWa(d,e){this.a=d
this.b=e},
cWd:function cWd(d){this.a=d},
cWe:function cWe(d,e){this.a=d
this.b=e},
cWf:function cWf(d){this.a=d},
cW9:function cW9(d){this.a=d},
Se:function Se(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aq0:function aq0(){var _=this
_.d=null
_.e=!0
_.c=_.a=_.f=null},
deq:function deq(d){this.a=d},
der:function der(d,e){this.a=d
this.b=e},
des:function des(d,e){this.a=d
this.b=e},
det:function det(d){this.a=d},
deu:function deu(d){this.a=d},
aBD:function aBD(d,e,f){this.c=d
this.d=e
this.a=f},
bo2:function bo2(d){this.a=d},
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
bnY:function bnY(d){this.a=d},
cl:function cl(d,e,f){this.a=d
this.b=e
this.c=f},
eqS(d,e,f,g,h,i,j,k){return new C.aZW(d,f,g,k,i,e,j,h,null)},
epW(d,e,f,g,h,i,j,k,l,m,n,o,p){return new C.aS3(e,f,g,h,p,d,k,l,o,m,n,i,j,null)},
b5E(d,e,f,g,h){var w=null,v=A.q(14),u=A.ai(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ae(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.V,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.v(w,A.w(t,B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.t(e,w,u,v,w,w,B.l),w,w,w,w,B.ac,w,w,1/0)},
erQ(d){var w,v,u,t=null,s=x.p,r=A.a([],s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,A.K)(d),++v){u=d[v]
r.push(new A.B(B.bk,A.G(A.a([A.v(t,t,B.h,t,t,new A.t(B.cZ,t,t,t,t,t,B.ag),t,7,t,F.nD,t,t,t,7),B.ae,new A.aN(1,B.O,A.d(u,t,t,t,t,t,D.q4,t,t,t),t)],s),B.n,t,B.d,B.e,0,t),t))}return C.b5E(B.f0,D.Ln,B.cZ,r,"Pegadinhas de prova")},
erP(d,e,f,g){var w=null
return C.b5E(g,f,e,A.a([A.d(d,w,w,w,w,w,A.ae(w,w,e,w,w,w,w,w,w,w,w,16,w,w,B.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),"Frase para guardar")},
a4Q(d,e,f,g){return C.eZi(d,e,f,g)},
eZi(d,e,f,g){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$a4Q=A.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
q=$.t0()
p=A.a([A6.T7(e,"application/pdf",f)],x.r)
o=A.a([f],x.s)
n=B.b.Z(f,0,f.length-4)
w=6
return A.b(q.hF(0,X.tN(o,p,n,n)),$async$a4Q)
case 6:u=1
w=5
break
case 3:u=2
l=t.pop()
s=A.a2(l)
r=A.ak(l)
if(d.e!=null)d.a0(x.q).f.aR(M.Ao)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$a4Q,v)},
ete(d){var w,v=A.a4(d,"\u2014",",")
v=A.a4(v,"\u2013","-")
v=A.a4(v,"\u201c",'"')
v=A.a4(v,"\u201d",'"')
v=A.a4(v,"\u2018","'")
v=A.a4(v,"\u2019","'")
w=A.V("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a4(v,w,"")},
f1_(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.ete(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.K)(w),++u){for(t=B.b.dv(B.b.p(w[u]),A.V("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.K)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
ewg(d,e){var w,v,u,t,s,r,q,p,o,n,m="0.08 0.37 0.45",l="0.98 0.98 0.98",k="0.12 0.16 0.22",j="1.00 0.95 0.95",i=A.a([],x.J)
for(w=d.length,v=x.s,u=x.R,t=0;t<d.length;d.length===w||(0,A.K)(d),++t){s=d[t]
r=new C.akR("0.03 0.57 0.70",m,A.a([],u))
q=s.z
if(q==null)q="Art. "+s.a+"\xba"
r.E2(0,"SQ3R, "+e.toUpperCase()+", "+q.toUpperCase(),10,!0,m,null,0,92)
r.E2(0,s.b,20,!0,m,null,6,46)
r.kV(0,"Texto da lei",11,!0,m,l,14)
r.kV(0,s.c,11,!1,k,l,4)
p=new C.e_x(r)
p.$3(1,"Explorar",A.a([s.d],v))
p.$4$numerado(2,"Perguntar",s.e,!0)
p.$3(3,"Ler",s.f)
p.$4$numerado(4,"Recitar sem olhar",s.r,!0)
p.$3(5,"Revisar",s.w)
r.kV(0,"Pegadinhas de prova",11,!0,"0.60 0.11 0.11",j,16)
for(q=s.x,o=q.length,n=0;n<q.length;q.length===o||(0,A.K)(q),++n)r.kV(0,"- "+q[n],11,!1,k,j,4)
r.kV(0,"Frase para guardar: "+s.y,11,!0,m,"0.93 0.99 1.00",14)
r.E2(0,"Estudos Juridicos, Resumos SQ3R",9,!1,"0.42 0.45 0.50",null,18,100)
i.push(r)}return C.etw(i)},
ewf(d,e){var w,v,u,t,s,r,q,p,o,n,m,l="0.62 0.09 0.30",k=null,j="0.98 0.98 0.98",i="0.12 0.16 0.22",h="0.99 0.95 0.97",g="1.00 0.95 0.95",f=A.a([],x.J)
for(w=d.length,v=x.R,u=0;u<d.length;d.length===w||(0,A.K)(d),++u){t=d[u]
s=new C.akR("0.86 0.15 0.47",l,A.a([],v))
r=t.y
if(r==null)r="Art. "+t.a+"\xba"
s.E2(0,"TABELAS COMPARATIVAS, "+e.toUpperCase()+", "+r.toUpperCase(),10,!0,l,k,0,92)
s.E2(0,t.b,20,!0,l,k,6,46)
s.kV(0,"Texto da lei",11,!0,l,j,14)
s.kV(0,t.c,11,!1,i,j,4)
r=t.d
q=t.e
s.kV(0,r+"  x  "+q,12,!0,l,h,16)
for(p=t.f,o=p.length,r+=": ",q+=": ",n=0;n<p.length;p.length===o||(0,A.K)(p),++n){m=p[n]
s.kV(0,m.a.toUpperCase(),11,!0,l,h,12)
s.kV(0,r+m.b,11,!1,i,k,4)
s.kV(0,q+m.c,11,!1,i,"1.00 0.98 0.92",4)}s.kV(0,"Conclusao da comparacao",12,!0,l,h,16)
s.kV(0,t.r,11,!1,i,h,4)
s.kV(0,"Pegadinhas de prova",11,!0,"0.60 0.11 0.11",g,16)
for(r=t.w,q=r.length,n=0;n<r.length;r.length===q||(0,A.K)(r),++n)s.kV(0,"- "+r[n],11,!1,i,g,4)
s.kV(0,"Frase para guardar: "+t.x,11,!0,l,h,14)
s.E2(0,"Estudos Juridicos, Resumos Tabelas Comparativas",9,!1,"0.42 0.45 0.50",k,18,100)
f.push(s)}return C.etw(f)},
etw(b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1="1 1 1 rg 0 0 595 842 re f\n",b2=A.a([],x.aX)
for(w=b3.length,v=x.R,u=0;u<b3.length;b3.length===w||(0,A.K)(b3),++u){t=b3[u]
s=A.a([],v)
for(r=t.c,q=r.length,p=t.a,o=t.b,n=744,m=0;m<r.length;r.length===q||(0,A.K)(r),++m){l=r[m].a
if(n-(l[1]*1.45+l[5])<52&&s.length!==0){b2.push(new A.aK(s,p,o))
s=A.a([],v)
n=744}k=l[5]
j=l[1]
n-=k+j
s.push(new A.pB([l[0],j,l[2],l[3],l[4],n]))
n-=l[1]*0.45}if(s.length!==0)b2.push(new A.aK(s,p,o))}if(b2.length===0)b2.push(new A.aK(A.a([],v),"0.03 0.57 0.70","0.08 0.37 0.45"))
i=A.a([],x.s)
w=x.X
v=A.a([],w)
for(h=0;h<b2.length;++h)v.push(5+h*2)
i.push("<< /Type /Catalog /Pages 2 0 R >>")
i.push("<< /Type /Pages /Kids ["+new A.ab(v,new C.dSR(),x.E).a5(0," ")+"] /Count "+b2.length+" >>")
i.push(y.E)
i.push(y.d)
for(h=0;h<b2.length;){g=v[h]
f=b2[h]
e=f.a
i.push(y.s+(g+1)+" 0 R >>")
d=new A.eB("")
d.a=b1
r=b1+(f.b+" rg 0 800 595 42 re f\n")
d.a=r
d.a=r+(f.c+" rg 0 796 595 4 re f\n")
for(r=e.length,u=0;u<e.length;e.length===r||(0,A.K)(e),++u){q=e[u].a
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
o=C.ete(a0)
o=A.a4(o,"\\","\\\\")
o=A.a4(o,"(","\\(")
q="BT /"+q+" "+a1+" Tf "+a3+" rg 48 "+p+" Td ("+A.a4(o,")","\\)")+") Tj ET\n"
d.a+=q}++h
r=d.a+=y.x+h+" de "+b2.length+") Tj ET\n"
i.push("<< /Length "+B.fy.bL(r.charCodeAt(0)==0?r:r).length+" >>\nstream\n"+d.q(0)+"endstream")}a6=new A.D0($.xQ())
a7=new C.dSS(a6)
a7.$1("%PDF-1.4\n")
a8=A.a([],w)
for(h=0;h<i.length;h=a9){a8.push(a6.gD(0))
a9=h+1
a7.$1(""+a9+" 0 obj\n"+i[h]+"\nendobj\n")}b0=a6.gD(0)
a7.$1("xref\n0 "+(i.length+1)+"\n")
a7.$1("0000000000 65535 f \n")
for(w=a8.length,u=0;u<a8.length;a8.length===w||(0,A.K)(a8),++u)a7.$1(B.b.aQ(B.m.q(a8[u]),10,"0")+" 00000 n \n")
a7.$1("trailer\n<< /Size "+(i.length+1)+" /Root 1 0 R >>\nstartxref\n"+b0+"\n%%EOF\n")
return a6.qe()},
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
bM0:function bM0(d){this.a=d},
bM_:function bM_(d){this.a=d},
bLZ:function bLZ(d){this.a=d},
aIl:function aIl(d){this.a=d},
bLP:function bLP(d){this.a=d},
bLO:function bLO(d){this.a=d},
bLN:function bLN(d){this.a=d},
aZW:function aZW(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
cMK:function cMK(d,e){this.a=d
this.b=e},
Pl:function Pl(d,e,f){this.c=d
this.d=e
this.a=f},
bo3:function bo3(d,e){this.a=d
this.b=e},
Pi:function Pi(d,e,f){this.c=d
this.d=e
this.a=f},
bnX:function bnX(d,e){this.a=d
this.b=e},
bnW:function bnW(){},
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
ckp:function ckp(d){this.a=d},
akR:function akR(d,e,f){this.a=d
this.b=e
this.c=f},
e_x:function e_x(d){this.a=d},
dSR:function dSR(){},
dSS:function dSS(d){this.a=d},
eht(d,e,f,g){return new C.axM(g,e,f,d,null)},
axM:function axM(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
bcW:function bcW(){},
bcX:function bcX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bcV:function bcV(d){this.a=d}},D,AR,AS,AT,Ar,As,AU,AV,AW,R,AX,At,AY,S,AZ,B_,B0,B1,B2,B3,B4,Au,B5,A1,A2,Ae,Av,Aw,B6,Ax,B7,B8,K,B9,Ay,Az,Ba,Bb,X,Bc,Bd,Be,Bf,AA,Bg,Bh,Af,Bi,Bj,Bk,Bl,Bm,Bn,Bo,Bp,Bq,A3,F,Br,Bs,Ag,Y,Bt,Bu,Bv,Bw,Bx,By,Ah,Bz,Ai,A4,BA,L,BB,Z,P,A5,BC,E,M,AB,AC,N,BD,BE,A6,Q,BF,AD,AE,AF,BG,BH,BI,BJ,BK,BL,A7,T,BM,BN,BO,BP,G,BQ,AG,BR,BS,BT,A8,A9,U,A_
J=c[1]
A=c[0]
B=c[2]
AH=c[538]
Aa=c[479]
O=c[336]
Ab=c[1018]
AI=c[930]
Aj=c[628]
A0=c[592]
AJ=c[1052]
AK=c[504]
Ak=c[705]
V=c[349]
Al=c[711]
AL=c[797]
AM=c[609]
AN=c[597]
AO=c[1079]
H=c[310]
Am=c[786]
An=c[225]
Ao=c[571]
I=c[264]
W=c[564]
Ap=c[585]
AP=c[468]
Ac=c[303]
AQ=c[493]
Aq=c[272]
Ad=c[457]
C=a.updateHolder(c[30],C)
D=c[1097]
AR=c[623]
AS=c[923]
AT=c[546]
Ar=c[129]
As=c[386]
AU=c[375]
AV=c[890]
AW=c[1095]
R=c[495]
AX=c[750]
At=c[175]
AY=c[153]
S=c[986]
AZ=c[253]
B_=c[270]
B0=c[481]
B1=c[206]
B2=c[542]
B3=c[543]
B4=c[545]
Au=c[550]
B5=c[1087]
A1=c[910]
A2=c[762]
Ae=c[727]
Av=c[394]
Aw=c[226]
B6=c[1007]
Ax=c[712]
B7=c[606]
B8=c[405]
K=c[321]
B9=c[519]
Ay=c[442]
Az=c[655]
Ba=c[317]
Bb=c[470]
X=c[293]
Bc=c[837]
Bd=c[617]
Be=c[721]
Bf=c[737]
AA=c[733]
Bg=c[718]
Bh=c[312]
Af=c[473]
Bi=c[354]
Bj=c[305]
Bk=c[500]
Bl=c[615]
Bm=c[417]
Bn=c[607]
Bo=c[517]
Bp=c[884]
Bq=c[221]
A3=c[147]
F=c[763]
Br=c[563]
Bs=c[747]
Ag=c[852]
Y=c[587]
Bt=c[296]
Bu=c[499]
Bv=c[537]
Bw=c[686]
Bx=c[494]
By=c[252]
Ah=c[1099]
Bz=c[840]
Ai=c[422]
A4=c[441]
BA=c[611]
L=c[989]
BB=c[575]
Z=c[525]
P=c[234]
A5=c[533]
BC=c[191]
E=c[155]
M=c[925]
AB=c[182]
AC=c[922]
N=c[227]
BD=c[574]
BE=c[608]
A6=c[224]
Q=c[928]
BF=c[496]
AD=c[642]
AE=c[398]
AF=c[512]
BG=c[651]
BH=c[170]
BI=c[427]
BJ=c[1100]
BK=c[281]
BL=c[531]
A7=c[273]
T=c[322]
BM=c[286]
BN=c[274]
BO=c[532]
BP=c[937]
G=c[256]
BQ=c[754]
AG=c[1098]
BR=c[282]
BS=c[460]
BT=c[549]
A8=c[547]
A9=c[614]
U=c[778]
A_=c[548]
C.UN.prototype={
J(){return new C.b0Z(new A.cq(B.b_,$.aA()))},
c2s(d,e,f){return this.x.$3(d,e,f)},
gaq(){return this.d}}
C.b0Z.prototype={
m(){var w=this.d
w.a4$=$.aA()
w.X$=0
this.a_()},
A(d){var w,v,u,t,s=this,r=null,q=A.ad(d,B.Y,x.w).w.a.a>=1024?32:16,p=s.a,o=p.c,n=x.O,m=x.p
p=A.eX(r,B.L,r,r,r,r,B.nT,A.fc(new A.z("resumos-atalho-voltar-"+o,n),new C.cXm(d)),64,r,A.G(A.a([A.an(p.f,p.r,r,r,r,24),B.ae,A.a1(A.d(p.d,r,1,B.x,r,r,AP.J6,r,r,r),1)],m),B.i,r,B.d,B.e,0,r),r)
w=A.a([A.d(s.a.e,r,r,r,r,r,B0.Jc,r,r,r),B.J],m)
v=s.a
if(v.w){u=v.d
t=v.r
B.c.v(w,A.a([I.ut(new A.z("resumos-atalho-busca-"+v.c,n),r,s.d,t,"Buscar em "+u,r,new C.cXn(s),r),B.J],m))}w.push(s.a.c2s(d,s.e,new C.cXo(s)))
return A.bE(p,B.L,A.bw(!0,r,w,r,r,new A.P(q,12,q,110),r,r,B.C,!1),r,r,new A.z("tela-atalho-resumos-"+o,n))}}
C.GV.prototype={
A(d){var w=null,v=this.c
return A.b5(w,w,w,new A.eM(!0,A.d9(new C.c6X(C.b6p(v))),w),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,!0,w,w,w,w,"Capa de "+v,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,B.S,w)}}
C.aSl.prototype={
aj(d,e){var w,v,u,t,s,r,q,p,o
$.as()
w=A.aE()
w.r=B.f.j(0.13).gB(0)
w.c=1
for(v=e.a,u=e.b,t=u*0.12,s=u*0.88,r=1;r<=3;++r){q=v*r/4
d.bR(new A.x(q,t),new A.x(q,s),w)}t=v*0.82
s=$.as()
p=A.aE()
p.r=B.f.j(0.1).gB(0)
d.aX(new A.x(t,u*0.16),v*0.34,p)
o=new A.bs(s.r,B.a7,null,null,A.a([],x.gr))
o.I(new A.ci(-v*0.2,u))
o.I(new A.b2(v*0.55,0))
o.I(new A.b2(t,0))
o.I(new A.b2(v*0.08,u))
o.I(new A.dw())
t=A.aE()
t.r=B.f.j(0.07).gB(0)
d.b7(o,t)
u-=3
t=A.aE()
t.r=A.aI(this.b,B.f,0.35).gB(0)
d.cM(new A.ac(0,u,0+v,u+3),t)},
bm(d){return!d.b.u(0,this.b)}}
C.a2r.prototype={
A(d){var w=null,v=A.ad(d,B.Y,x.w).w.a.a,u=A.q(20),t=v<420?v-96:340
return Ac.mM(w,B.y,new A.aa(t,w,A.w(A.a([D.YR,B.J,A.d(this.c.gaq(),w,3,B.x,w,w,Bk.dM,B.I,w,w),B.ai,D.elI],x.p),B.i,w,B.d,B.F,0,B.j),w),D.fla,new A.bj(u,B.A),w)}}
C.a2s.prototype={
A(d){var w=null,v=A.q(20),u=A.d('O texto de "'+this.c.gaq()+'" n\xe3o chegou agora. Confira a conex\xe3o e tente de novo.',w,w,w,w,w,AV.Jg,w,w,w)
return Ac.mM(A.a([A.du(Bg.Jp,w,w,w,new C.ccZ(d),w,w),A.cE(B.cL,D.fi4,new C.cd_(d),A.c1(B.ao,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),B.y,u,D.fiV,new A.bj(v,B.A),D.enY)}}
C.TW.prototype={
J(){return new C.akU(D.adh)},
hZ(){return this.f.$0()}}
C.akU.prototype={
a2(){this.a7()
this.SY()},
SY(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o
var $async$SY=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.l(new C.co1(r))
t=4
w=7
return A.b(r.a.hZ(),$async$SY)
case 7:q=e
if(r.c==null){w=1
break}r.l(new C.co2(r,q))
t=2
w=6
break
case 4:t=3
o=s.pop()
if(r.c==null){w=1
break}r.l(new C.co3(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$SY,v)},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(l.e||l.f||J.bB(l.d)){w=A.ad(d,B.Y,x.w).w
if(l.e)v=Ap.a2b
else{v=x.p
u=A.a([A.d(l.f?"N\xe3o foi poss\xedvel carregar os subtemas agora.":"Nenhum subtema.",k,k,k,k,k,B.fb,B.I,k,k)],v)
if(l.f)B.c.v(u,A.a([B.a8,A.f7(B.cL,k,l.gbQE(),k)],v))
v=A.w(u,B.i,k,B.d,B.F,0,B.j)}return A.v(k,new A.B(M.Ny,v,k),B.h,k,new A.aF(0,1/0,0,w.a.b*0.88),D.aLf,k,k,k,k,k,k,k,k)}w=l.a
v=C.kj(w.e)
w=w.d
u=A.a([],x.dB)
for(t=J.af(l.d),s=x.s,r=x.e;t.t();){q=t.gC(t)
p=q.a
o=q.b
n=q.c
q=q.d
m=q==null
p=new A.ab(A.a([p,o,n,m?"":q],s),A.evx(),r).a5(0,"|")
if(m||q.length===0)q=n
o=l.a
u.push(new Ar.to(p,q,o.c+" \xb7 "+C.Dr(o.e),!0))}return new Ar.J2(w,"resumo_"+v,u,new C.co5(l,d),k)}}
C.MQ.prototype={
P(){return"_MetodoResumo."+this.b}}
C.lp.prototype={
aJ(){return A.a7(["area",this.a,"total",this.b],x.N,x.z)}}
C.ad4.prototype={}
C.awK.prototype={}
C.bgI.prototype={
gqh(){var w=this,v=!1
if(w.a.length===0)if(w.b.length===0)if(w.c.length===0){v=w.d
v=v==null||v.length===0}return v}}
C.K8.prototype={
gaq(){return this.a}}
C.bmr.prototype={
gqh(){var w=this,v=!1
if(w.a.length===0)if(w.b.length===0)if(w.c.length===0)if(w.d.length===0){v=w.e
v=v==null||v.length===0}return v}}
C.Z0.prototype={}
C.Ja.prototype={
q(d){return this.a},
$ibF:1}
C.abj.prototype={
J(){return new C.alK(D.Br,D.ddx)}}
C.alK.prototype={
ga4U(){var w=this.at
return w==null?this.at=!1:w},
a2(){var w,v=this
v.a7()
switch(v.a.w){case"cornell":w=D.tA
break
case"feynman":w=D.tB
break
case"sq3r":w=D.aB6
break
case"comparativas":w=D.aB7
break
case"fluxograma":w=D.aB8
break
default:w=D.Br
break}v.d=w
v.vB()
v.vC()},
IS(d){return this.bFr(d)},
bFr(d){var w=0,v=A.m(x.D),u,t=2,s=[],r,q,p,o,n
var $async$IS=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bi(),$async$IS)
case 7:r=f
q=A.bh(J.r(r.a,d))
if(q==null||q.length===0){p=A.a([],x.t)
u=p
w=1
break}p=J.dA(x.j.a(B.R.bw(0,q,null)),x.P)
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
return A.l($async$IS,v)},
vB(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$vB=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.IS("resumos:favoritos"),$async$vB)
case 3:j=e
w=4
return A.b(A7.HH("resumos"),$async$vB)
case 4:i=e
f=J
w=5
return A.b(N.ry("resumo_"+C.kj(r.d.b)),$async$vB)
case 5:h=f.r(e,C.Dl(r.a.c))
if(r.c==null){w=1
break}r.l(new C.csG(r,h,j,i))
m=r.a
if(m.x)N.jw("resumo_"+C.kj(r.d.b),C.Dl(m.c),!0,null,null,null)
w=6
return A.b(r.IS("resumos:recentes"),$async$vB)
case 6:l=e
J.a5X(l,new C.csH(r))
q=l
m=r.a.c
J.VM(q,0,A.a7(["id",m.a,"area",m.b,"tema",m.c,"subtema",m.d,"metodo",C.kj(r.d.b),"ts",Date.now()],x.N,x.z))
t=8
w=11
return A.b(A.bi(),$async$vB)
case 11:p=e
w=12
return A.b(p.aN("String","resumos:recentes",B.R.bo(J.qR(q,500).bx(0),null)),$async$vB)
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
case 10:BM.Ak("resumos",r.a.c.a,0)
m=r.a.c
A7.VC(m.gaq(),1,"resumos",m.b,1)
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$vB,v)},
Dm(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$Dm=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:j=!r.r
if(r.c!=null)r.l(new C.csu(r,j))
w=3
return A.b(N.jw("resumo_"+C.kj(r.d.b),C.Dl(r.a.c),!1,null,j,null),$async$Dm)
case 3:if(r.d!==D.Br){w=1
break}w=4
return A.b(r.IS("resumos:favoritos"),$async$Dm)
case 4:m=e
J.a5X(m,new C.csv(r))
q=m
if(j){l=r.a.c
J.VM(q,0,A.a7(["id",l.a,"area",l.b,"tema",l.c,"subtema",l.d,"ts",Date.now()],x.N,x.z))}t=6
w=9
return A.b(A.bi(),$async$Dm)
case 9:p=e
w=10
return A.b(p.aN("String","resumos:favoritos",B.R.bo(q,null)),$async$Dm)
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
case 8:BN.ND("resumos",r.a.c.a,j)
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Dm,v)},
a_5(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$a_5=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:q=!u.ga4U()
if(u.c!=null)u.l(new C.cst(u,q))
t=C.kj(u.d.b)
s=C.Dl(u.a.c)
r=q?100:0
w=2
return A.b(N.jw("resumo_"+t,s,!1,q,null,r),$async$a_5)
case 2:return A.k(null,v)}})
return A.l($async$a_5,v)},
a65(d){return this.bXf(d)},
bXf(d){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$a65=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(d===t.d){w=1
break}t.l(new C.csW(t,d))
r=J
w=3
return A.b(N.ry("resumo_"+C.kj(t.d.b)),$async$a65)
case 3:s=r.r(f,C.Dl(t.a.c))
N.jw("resumo_"+C.kj(t.d.b),C.Dl(t.a.c),!0,null,null,null)
if(t.c==null||t.d!==d){w=1
break}t.l(new C.csX(t,s))
case 1:return A.k(u,v)}})
return A.l($async$a65,v)},
vC(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$vC=A.i(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bi(),$async$vC)
case 7:q=a5
d=r.a.c
p=A.bh(J.r(q.a,"metodologias_"+d.a))
if(p!=null&&p.length!==0){o=J.dA(x.j.a(B.R.bw(0,p,null)),x.P)
n=C.ela(o)
if(r.c!=null)d=n.a!=null||n.b!=null
else d=!1
if(d)r.l(new C.csI(r,n))}t=2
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
return A.b(C.dXQ(d.c.a),$async$vC)
case 12:k=a5
if(r.c==null){w=1
break}r.l(new C.csJ(r,k))
j=A.a([],x.t)
if(k.a!=null){d=k.a
d.toString
J.b6(j,A.a7(["metodo","cornell","conteudo",r.aC4(d)],x.N,x.z))}if(k.b!=null){d=k.b
d.toString
J.b6(j,A.a7(["metodo","feynman","conteudo",r.aDS(d)],x.N,x.z))}i=j
w=J.am(i)!==0?13:14
break
case 13:t=16
w=19
return A.b(A.bi(),$async$vC)
case 19:h=a5
w=20
return A.b(h.aN("String","metodologias_"+r.a.c.a,B.R.bo(i,null)),$async$vC)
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
return A.b(r.CA(J.E(e,"cornell")?D.tA:D.tB),$async$vC)
case 23:case 22:r.a.toString
t=2
w=11
break
case 9:t=8
a3=s.pop()
if(r.c==null){w=1
break}r.l(new C.csK(r))
w=11
break
case 8:w=2
break
case 11:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$vC,v)},
CA(d){return this.bwb(d)},
bwb(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e
var $async$CA=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d===D.tA
if(!g&&d!==D.tB||q.z!=null){w=1
break}p=g?"cornell":"feynman"
q.l(new C.csO(q,d))
t=4
g=q.a
w=7
return A.b(C.avs(g.c,p),$async$CA)
case 7:o=a1
if(q.c==null){r=[1]
w=5
break}q.l(new C.csP(q,d,o))
t=9
w=12
return A.b(A.bi(),$async$CA)
case 12:n=a1
m=A.a([],x.t)
g=q.as.a
if(g!=null)J.b6(m,A.a7(["metodo","cornell","conteudo",q.aC4(g)],x.N,x.z))
g=q.as.b
if(g!=null)J.b6(m,A.a7(["metodo","feynman","conteudo",q.aDS(g)],x.N,x.z))
l=m
w=13
return A.b(n.aN("String","metodologias_"+q.a.c.a,B.R.bo(l,null)),$async$CA)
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
break}q.l(new C.csQ(q,i))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new C.csR(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$CA,v)},
aC4(d){var w,v,u,t,s,r,q=x.G,p=A.a([],q)
for(w=d.b,v=w.length,u=x.N,t=0;t<w.length;w.length===v||(0,A.K)(w),++t){s=w[t]
p.push(A.a7(["pergunta",s.a,"resposta",s.b],u,u))}q=A.a([],q)
for(w=d.c,v=w.length,t=0;t<w.length;w.length===v||(0,A.K)(w),++t){r=w[t]
q.push(A.a7(["topico",r.a,"conteudo",r.b],u,u))}return A.a7(["palavras_chave",d.a,"perguntas",p,"anotacoes",q,"resumo_geral",d.d],u,x.z)},
aDS(d){var w,v,u,t,s,r,q=x.G,p=A.a([],q)
for(w=d.c,v=w.length,u=x.N,t=0;t<w.length;w.length===v||(0,A.K)(w),++t){s=w[t]
p.push(A.a7(["ponto",s.a,"explicacao",s.b],u,u))}q=A.a([],q)
for(w=d.d,v=w.length,t=0;t<w.length;w.length===v||(0,A.K)(w),++t){r=w[t]
q.push(A.a7(["analogia",r.a,"relacao",r.b],u,u))}return A.a7(["conceito",d.a,"explicacao_simples",d.b,"lacunas",p,"analogias",q,"revisao_final",d.e],u,x.z)},
aOE(){var w,v,u,t,s,r,q,p,o,n,m=this,l=m.a.c,k=l.b+" \xb7 "+l.c+"\n"+l.gaq()+"\n\n",j=m.d
if(j===D.tA&&m.as.a!=null){j=m.as.a
j.toString
w=x.s
v=A.a(["Palavras-chave"],w)
B.c.v(v,j.a)
v.push("")
v.push("Perguntas de revis\xe3o")
for(u=j.b,t=u.length,s=0;s<u.length;u.length===t||(0,A.K)(u),++s){r=u[s]
v.push(r.a)
q=r.b
if(q.length!==0)v.push(q)}B.c.v(v,A.a(["","Anota\xe7\xf5es"],w))
for(u=j.c,t=u.length,s=0;s<u.length;u.length===t||(0,A.K)(u),++s){p=u[s]
B.c.v(v,A.a([p.a,p.b,""],w))}j=j.d
if(j!=null)B.c.v(v,A.a(["Resumo-s\xedntese",j],w))
return k+B.c.a5(v,"\n")}if(j===D.tB&&m.as.b!=null){o=m.as.b
j=x.s
w=A.a(["1. Conceito",o.a,"","2. Explica\xe7\xe3o simples",o.b,"","3. Lacunas"],j)
for(v=o.c,u=v.length,s=0;s<v.length;v.length===u||(0,A.K)(v),++s){n=v[s]
w.push(n.a+": "+n.b)}w.push("")
w.push("4. Analogias")
for(v=o.d,u=v.length,s=0;s<v.length;v.length===u||(0,A.K)(v),++s){p=v[s]
w.push(p.a+": "+p.b)}v=o.e
if(v!=null)B.c.v(w,A.a(["","Revis\xe3o final",v],j))
return k+B.c.a5(w,"\n")}j=new A.ed(A.a([l.f,l.r,l.w],x.m),x.y).a5(0,"\n\n")
w=A.V("<!--[\\s\\S]*?-->",!0,!1,!1,!1)
j=A.a4(j,w,"")
w=A.V("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
j=A.a4(j,w,"")
w=A.V(">\\s*\\[!(WARNING|NOTE|TIP|IMPORTANT)\\]",!1,!1,!1,!1)
j=A.a4(j,w,"")
w=A.V("[#*`>]",!0,!1,!1,!1)
return k+A.a4(j,w,"")},
a4V(){var w=0,v=A.m(x.H),u,t=this
var $async$a4V=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.of(new A.mV(t.aOE())),$async$a4V)
case 3:if(t.c==null){w=1
break}t.l(new C.csM(t))
A.hh(B.nx,new C.csN(t),x.H)
case 1:return A.k(u,v)}})
return A.l($async$a4V,v)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.ad(d,B.Y,x.w).w.a,m=n.a,l=m>=1024,k=p.a.c,j=m>=840?800:m,i=n.b
i=l?i:i*0.96
w=l?D.aIV:o
v=l?o:B8.i5
u=p.bQD(k)
m=m<380
t=m?16:20
m=m?16:20
s=x.p
r=A.a([A.d(k.b.toUpperCase(),o,o,o,o,o,D.e77,o,o,o),B.aa,A.d(k.gaq(),o,o,o,o,o,D.e5q,o,o,o),B.J,D.y6,B.J,p.bT_()],s)
q=k.x
if(q!=null&&B.b.p(q).length!==0)B.c.v(r,A.a([B.a8,p.bjM(k)],s))
r.push(B.J)
r.push(p.bQH(k))
return A.b4(!1,B.H,!0,o,A.v(o,A.w(A.a([u,A.a1(A.bw(!0,o,r,o,o,new A.P(t,20,m,96),o,o,B.C,!1),1),p.bjh()],s),B.i,o,B.d,B.e,0,B.j),B.a1,o,o,new A.t(B.y,o,w,v,o,o,B.l),o,i,o,o,o,o,o,j),B.h,B.y,0,o,o,o,o,o,B.T)},
bQD(d){var w,v,u,t,s=null,r=this.a.r
r=A.b4(!1,B.H,!0,s,A.aG(!1,s,!0,D.dUE,B.bb,!0,s,s,s,s,s,s,s,s,s,s,s,r,s,s,s,s,s,s,s),B.h,B.y,0,s,s,B.bb,s,s,B.T)
w=x.p
v=A.a1(A.w(A.a([A.d(d.c,s,1,B.x,s,s,D.e1k,B.I,s,s),B.aN,A.d(d.b,s,1,B.x,s,s,B.dz,B.I,s,s)],w),B.i,s,B.d,B.e,0,B.j),1)
u=this.r
t=u?B.dt:B.cj
return A.v(s,A.G(A.a([r,v,A.b4(!1,B.H,!0,s,A.aG(!1,s,!0,new A.aa(44,44,A.an(t,u?D.M3:B.f,s,s,s,22),s),B.bb,!0,s,s,s,s,s,s,s,s,s,s,s,this.gbQB(),s,s,s,s,s,s,s),B.h,B.y,0,s,s,B.bb,s,s,B.T)],w),B.i,s,B.d,B.e,0,s),B.h,s,s,M.KP,s,s,s,s,B.fS,s,s,s)},
bjM(d){var w=$.cG()
return A.cU(w,new C.csE(w,"resumo:"+d.a,d),null,null)},
bT_(){var w,v,u,t,s,r,q,p,o,n=null,m=[D.dDx,D.dDy,D.dDz,D.dDB,D.dDC,D.dDA],l=A.q(999),k=A.ai(B.d1,1),j=A.a([],x.p)
for(w=x.O,v=0;v<6;++v){u={}
t=m[v]
u.a=null
s=u.a=t.a
r=this.d===s
q=r?B.ao:B.K
p=new A.ao(999,999)
o=new A.ao(999,999)
r=r?B.f:B.a6
j.push(new A.fN(A.aG(!1,new A.aB(o,o,o,o),!0,new A.B(AN.yi,A.d(t.b,n,1,n,n,n,new A.u(!0,r,n,n,n,n,13,B.q,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),n),n,!0,n,n,n,n,new A.z("resumo-metodo-"+s.b,w),n,n,n,n,n,n,new C.csV(u,this),n,n,n,n,n,n,n),B.T,!1,0,q,n,n,n,n,!0,B.h,B.H,new A.aB(p,p,p,p),n))}return A.dp(A.v(n,A.G(j,B.i,n,B.d,B.e,0,n),B.h,n,n,new A.t(B.y,n,k,l,n,n,B.l),n,n,n,n,B.f4,n,n,n),n,B.E,n,n,n,n,!1,B.a9)},
bQH(d){var w,v,u=this
switch(u.d.a){case 1:if(u.x&&u.as.a==null)return u.aAl("Cornell")
w=u.as.a
if(w==null)return u.aIl("Cornell")
return u.bZg(w)
case 2:if(u.x&&u.as.b==null)return u.aAl("Feynman")
v=u.as.b
if(v==null)return u.aIl("Feynman")
return u.bZh(v)
case 0:return u.bZf(d)
case 3:return u.bZn(d)
case 4:return u.bZe(d)
case 5:return u.bZi(d)}},
aAl(d){var w=null
return new A.B(Bd.uC,A.w(A.a([D.YR,B.a8,A.d("Carregando o m\xe9todo "+d+"...",w,w,w,w,w,Ax.mV,w,w,w)],x.p),B.i,w,B.d,B.e,0,B.j),w)},
aIl(d){var w,v,u,t=this,s=null,r=A.q(16),q=A.ai(D.aUG,1),p=x.p,o=A.a([A.d(d==="Cornell"?"O M\xe9todo Cornell organiza o conte\xfado em palavras-chave, perguntas de revis\xe3o e anota\xe7\xf5es.":"O M\xe9todo Feynman explica o conte\xfado em 4 passos, com linguagem simples e analogias.",s,s,s,s,s,D.eeo,B.I,s,s),B.z],p),n=t.Q
if(n!=null)B.c.v(o,A.a([B.aa,A.d(n,s,s,s,s,s,D.axa,B.I,s,s)],p))
else if(t.y)o.push(A.d("N\xe3o foi poss\xedvel consultar o m\xe9todo "+d+" agora. Confira a conex\xe3o e tente de novo.",s,s,s,s,s,D.axa,B.I,s,s))
o.push(B.a8)
n=t.z!=null?s:new C.csT(t,d)
w=A.c1(D.M3,s,s,s,s,s,s,s,BG.jx,s,new A.bj(A.q(999),B.A),s,s,s)
v=t.z!=null
u=v?B.tg:Ab.a54
o.push(K.de(u,new A.z("resumo-gerar-"+d.toLowerCase(),x.O),A.d(v?"Gerando\u2026":"Gerar com IA",s,s,s,s,s,B.c9,s,s,s),n,w))
if(t.y)B.c.v(o,A.a([B.a8,A.f7(B.cL,s,new C.csU(t),s)],p))
return A.v(s,A.w(o,B.i,s,B.d,B.e,0,B.j),B.h,s,s,new A.t(s,s,q,r,s,s,B.l),s,s,s,s,B.c1,s,s,s)},
bZf(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=d.r,k=d.w,j=x.gz,i=A.I(new A.X(A.a([new A.aK("resumo","Resumo",d.f),new A.aK("exemplos","Exemplos",l),new A.aK("termos","Termos",k)],x.gE),new C.ct_(),j),j.i("M.E"))
if(i.length===0)return D.dl5
w=B.c.aO(i,new C.ct0(n))?n.e:B.c.gN(i).a
j=B.c.hQ(i,new C.ct1(w)).c
j.toString
v=x.p
u=A.a([],v)
if(l!=null||k!=null){l=A.a([],v)
for(k=i.length,t=0;t<i.length;i.length===k||(0,A.K)(i),++t){s={}
r=i[t]
s.a=null
q=r.a
s.a=q
p=w===q
o=p?B.ao:B.K
p=p?B.f:B.a6
l.push(A.aG(!1,m,!0,A.v(m,A.d(r.b,m,m,m,m,m,new A.u(!0,p,m,m,m,m,14,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m),B.h,m,m,new A.t(m,m,new A.br(B.A,B.A,new A.av(o,2,B.B,-1),B.A),m,m,m,B.l),m,m,m,m,B.lo,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.ct2(s,n),m,m,m,m,m,m,m))}B.c.v(u,A.a([A.G(l,B.i,m,B.d,B.e,0,m),D.y6,B.J],v))}u.push(new C.aKR(j,n.f,m))
return A.w(u,B.n,m,B.d,B.e,0,B.j)},
bZg(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.c
h.toString
h=A.ad(h,B.Y,x.w).w
w=A.d("Palavras-chave".toUpperCase(),i,i,i,i,i,D.B4,i,i,i)
v=x.p
u=A.a([],v)
for(t=d.a,s=t.length,r=0;r<t.length;t.length===s||(0,A.K)(t),++r){q=t[r]
p=B.ao.j(0.12)
o=new A.ao(999,999)
n=j.f
u.push(A.v(i,A.d(q,i,i,i,i,i,new A.u(!0,A0.es,i,i,i,i,13*n,B.q,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i),B.h,i,i,new A.t(p,i,i,new A.aB(o,o,o,o),i,i,B.l),i,i,i,i,B.fu,i,i,i))}w=A.a([new A.B(B.cm,w,i),A.cF(B.aG,u,B.aX,i,8,8),B.bp,new A.B(B.cm,A.d("Perguntas de revis\xe3o".toUpperCase(),i,i,i,i,i,D.B4,i,i,i),i)],v)
for(u=d.b,t=u.length,r=0;r<u.length;u.length===t||(0,A.K)(u),++r)B.c.v(w,A.a([new C.amS(u[r],j.f,i),B.M],v))
m=A.w(w,B.n,i,B.d,B.e,0,B.j)
w=A.a([new A.B(B.cm,A.d("Anota\xe7\xf5es".toUpperCase(),i,i,i,i,i,D.B4,i,i,i),i)],v)
for(u=d.c,t=u.length,r=0;r<u.length;u.length===t||(0,A.K)(u),++r){l=u[r]
s=14*j.f
p=A.d(l.a,i,i,i,i,i,new A.u(!0,B.f,i,i,i,i,s,B.q,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i)
B.c.v(w,A.a([p,B.aa,A.d(l.b,i,i,i,i,i,new A.u(!0,B.nd,i,i,i,i,s,i,i,i,i,i,1.6,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i),B.J],v))}k=A.w(w,B.n,i,B.d,B.e,0,B.j)
w=A.q(16)
u=A.ai(B.d1,1)
t=A.a([],v)
if(h.a.a>=768)t.push(new A.q5(A.G(A.a([A.a1(new A.B(B.ac,m,i),36),D.fmU,A.a1(new A.B(B.ac,k,i),64)],v),B.as,i,B.d,B.e,0,i),i))
else B.c.v(t,A.a([new A.B(B.ac,m,i),D.y6,new A.B(B.ac,k,i)],v))
h=d.d
if(h!=null)B.c.v(t,A.a([D.y6,new A.B(B.ac,A.w(A.a([new A.B(B.cm,A.d("Resumo-s\xedntese".toUpperCase(),i,i,i,i,i,D.B4,i,i,i),i),A.d(h,i,i,i,i,i,A.ae(i,i,B.eH,i,i,i,i,i,i,i,i,14*j.f,i,i,i,i,1.6,!0,i,i,i,i,i,i,i,i),i,i,i)],v),B.n,i,B.d,B.e,0,B.j),i)],v))
return A.v(i,A.w(t,B.i,i,B.d,B.e,0,B.j),B.a1,i,i,new A.t(i,i,u,w,i,i,B.l),i,i,i,i,i,i,i,i)},
bZh(d){var w,v,u=null,t=new C.ct3(),s=new C.ct5(this),r=new C.ct4(this),q=x.p
r=A.a([t.$3(1,"Conceito",s.$1(d.a)),t.$3(2,"Explica\xe7\xe3o simples",s.$1(d.b)),t.$3(3,"Lacunas",r.$1(d.c)),t.$3(4,"Analogias",r.$1(d.d))],q)
t=d.e
if(t!=null){w=A.q(16)
v=A.ai(B.d1,1)
r.push(A.v(u,A.w(A.a([new A.B(B.cm,A.d("Revis\xe3o final".toUpperCase(),u,u,u,u,u,D.B4,u,u,u),u),s.$1(t)],q),B.n,u,B.d,B.e,0,B.j),B.h,u,u,new A.t(u,u,v,w,u,u,B.l),u,u,u,u,B.ac,u,u,1/0))}return A.w(r,B.i,u,B.d,B.e,0,B.j)},
afB(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new C.csB(),j=A.a([],x.gd),i=new C.csC(j),h=new A.ed(A.a([d.f,d.r,d.w],x.m),x.y).a5(0,"\n\n"),g=A.V("<!--[\\s\\S]*?-->",!0,!1,!1,!1)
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
for(q=j.length,t=0;t<j.length;j.length===q||(0,A.K)(j),++t){o=j[t]
r=o.a
o=o.b.a
o=B.b.p(o.charCodeAt(0)==0?o:o)
if(o.length!==0){if(r.length===0)l=!v||w.length===0?u:w
else l=r
g.push(new A.W(l,o))}}if(g.length!==0)return A.bV(g,0,A.cv(14,"count",x.S),x.fz).bx(0)
return A.a([new A.W(d.gaq(),"Sem conte\xfado neste t\xf3pico.")],h)},
P9(d,e){var w=null,v=A.q(16),u=A.ai(B.d1,1),t=this.f
return A.v(w,A.w(A.a([A.d(d,w,w,w,w,w,A.ae(w,w,A_.qC,w,w,w,w,w,w,w,w,15*t,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.M,e],x.p),B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.t(B.y,w,u,v,w,w,B.l),w,w,w,B.cm,B.ac,w,w,1/0)},
amY(d){var w=null
return A.d(d,w,w,w,w,w,A.ae(w,w,B.eH,w,w,w,w,w,w,w,w,14*this.f,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w)},
bZn(d){var w,v,u,t,s,r,q=this,p=null,o=q.afB(d),n=q.P9("1 \xb7 Explore",q.amY("Passe os olhos pelos pontos do tema: "+new A.ab(o,new C.ct6(),A.a3(o).i("ab<1,c>")).a5(0," \xb7 ")+".")),m=x.p,l=A.a([],m)
for(w=o.length,v=0;v<o.length;o.length===w||(0,A.K)(o),++v){u=o[v]
t=q.f
l.push(new A.B(B7.kH,A.d("\u2022 O que \xe9 "+u.a+" e quando se aplica?",p,p,p,p,p,new A.u(!0,B.eH,p,p,p,p,14*t,p,p,p,p,p,1.6,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),p))}l=q.P9("2 \xb7 Pergunte",A.w(l,B.n,p,B.d,B.e,0,B.j))
w=A.a([],m)
for(t=o.length,v=0;v<o.length;o.length===t||(0,A.K)(o),++v){u=o[v]
s=14*q.f
r=A.d(u.a,p,p,p,p,p,new A.u(!0,B.f,p,p,p,p,s,B.q,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p)
B.c.v(w,A.a([r,B.aa,A.d(u.b,p,p,p,p,p,new A.u(!0,B.eH,p,p,p,p,s,p,p,p,p,p,1.6,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.a8],m))}return A.w(A.a([n,l,q.P9("3 \xb7 Leia",A.w(w,B.n,p,B.d,B.e,0,B.j)),q.P9("4 \xb7 Recite",q.amY("Feche o texto e explique "+d.gaq()+" em voz alta, com as suas palavras, sem olhar. Travou num ponto? \xc9 esse ponto que volta para a leitura.")),q.P9("5 \xb7 Revise",q.amY("Volte \xe0s perguntas do passo 2 e responda cada uma de cabe\xe7a. O que sair f\xe1cil est\xe1 fixado, o que travar entra na pr\xf3xima revis\xe3o."))],m),B.i,p,B.d,B.e,0,B.j)},
bZe(d){var w,v,u,t=null,s=this.afB(d),r=new C.csY(this),q=A.q(16),p=A.ai(B.d1,1),o=x.p,n=A.a([new P.ks(t,A.a([r.$2$cabecalho("CONCEITO",!0),r.$2$cabecalho("O ESSENCIAL",!0)],o))],x.V)
for(w=s.length,v=0;v<s.length;s.length===w||(0,A.K)(s),++v){u=s[v]
n.push(new P.ks(t,A.a([r.$1(u.a),r.$1(u.b)],o)))}return A.v(t,P.a0t(D.dY_,n,D.d6y,A5.uU,A5.tk),B.a1,t,t,new A.t(B.y,t,p,q,t,t,B.l),t,t,t,t,t,t,t,t)},
bZi(d){var w,v,u,t,s,r,q=null,p=this.afB(d),o=x.p,n=A.a([],o)
for(w=0;w<p.length;++w){v=new A.ao(16,16)
u=new A.av(B.ao,1.4,B.B,-1)
t=p[w]
s=this.f
r=A.d(t.a,q,q,q,q,q,new A.u(!0,A_.qC,q,q,q,q,15*s,B.q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q)
v=A.a([A.v(q,A.w(A.a([r,B.M,A.d(t.b,q,q,q,q,q,new A.u(!0,B.eH,q,q,q,q,14*s,q,q,q,q,q,1.6,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q)],o),B.n,q,B.d,B.e,0,B.j),B.h,q,q,new A.t(B.y,q,new A.br(u,u,u,u),new A.aB(v,v,v,v),q,q,B.l),q,q,q,q,B.ac,q,q,1/0)],o)
if(w<p.length-1)v.push(D.dmo)
B.c.v(n,v)}return A.w(n,B.i,q,B.d,B.e,0,B.j)},
bjh(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c
i.toString
w=A.ad(i,B.Y,x.w).w.a.a<430
v=w?40:48
i=w?12:16
u=w?12:16
t=k.azo("A",13,new C.csy(k),v)
s=w?40:52
r=A.d(""+B.k.a6(k.f*100)+"%",j,j,j,j,j,Bb.lL,B.I,j,j)
q=k.azo("A",18,new C.csz(k),v)
p=k.ga4U()?B.ao:B.y
o=w?10:12
o=A.c1(p,j,j,j,j,B.f,j,AK.q_,new A.P(o,0,o,0),j,new A.bj(A.q(999),B.A),j,j,B.Uw)
p=A.an(k.ga4U()?B.dV:B.d5,j,j,j,j,17)
p=K.de(p,D.fjk,A.d(k.ga4U()?"Conclu\xeddo":"Concluir",j,j,j,j,j,j,j,j,j),k.gbgn(),o)
o=A.jN(v,v)
n=k.w
m=n?B.dI:Bw.mm
l=x.p
return A.v(j,A.G(A.a([t,new A.aa(s,j,r,j),q,B.N,new A.bS(1,B.aq,new A.bL(B.aE,j,j,new A.cN(B.aU,B.aE,B.h,A.G(A.a([p,A.be(j,o,j,j,A.an(m,n?Bo.kA:B.f,j,j,j,20),j,j,k.gbQG(),B.W,j,j,"Copiar",j),A.be(j,A.jN(v,v),j,j,D.bwB,j,j,new C.csA(k),B.W,j,j,"Enviar",j)],l),B.i,j,B.d,B.F,0,j),j),j),j)],l),B.i,j,B.d,B.e,0,j),B.h,j,j,D.aLN,j,j,j,j,new A.P(i,10,u,14),j,j,j)},
azo(d,e,f,g){var w=null
return A.b4(!1,B.H,!0,A.q(8),A.aG(!1,A.q(8),!0,new A.aa(g,40,A.aQ(A.d(d,w,w,w,w,w,A.ae(w,w,B.f,w,w,w,w,w,w,w,w,e,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,B.y,0,w,w,w,w,w,B.T)}}
C.amS.prototype={
J(){return new C.aVZ()}}
C.aVZ.prototype={
A(d){var w=this,v=null,u=w.a.c,t=B.y.j(0.5),s=A.q(12),r=A.ai(B.d1,1),q=A.q(12),p=A.a1(A.d(u.a,v,v,v,v,v,A.ae(v,v,B.f,v,v,v,v,v,v,v,v,14*w.a.d,v,v,B.q,v,1.4,!0,v,v,v,v,v,v,v,v),v,v,v),1),o=x.p
o=A.a([A.aG(!1,q,!0,new A.B(B.be,A.G(A.a([p,B.N,A.an(w.d?Bs.rb:BB.lr,B.a6,v,v,v,16)],o),B.n,v,B.d,B.e,0,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.cEX(w),v,v,v,v,v,v,v)],o)
if(w.d&&u.b.length!==0)o.push(new A.B(AX.a12,new A.bL(B.a2,v,v,A.d(u.b,v,v,v,v,v,A.ae(v,v,B.a6,v,v,v,v,v,v,v,v,14*w.a.d,v,v,v,v,1.6,!0,v,v,v,v,v,v,v,v),v,v,v),v),v))
return A.v(v,A.DH(B.aQ,A.w(o,B.i,v,B.d,B.e,0,B.j),B.u,B.ax,Aa.dS,v),B.h,v,v,new A.t(t,v,r,s,v,v,B.l),v,v,v,v,v,v,v,v)}}
C.aKR.prototype={
Dp(d,e){var w,v,u,t,s,r,q,p=A.a([],x.ce),o=new C.c_X(p)
for(w=A.V("(\\*\\*[^*]+\\*\\*|__[^_]+__|\\*[^*\\n]+\\*|_[^_\\n]+_|`[^`]+`|\\[[^\\]]+\\]\\([^)]*\\))",!0,!1,!1,!1).hf(0,d),w=new A.nZ(w.a,w.b,w.c),v=x.cz,u=0;w.t();){t=w.d
s=(t==null?v.a(t):t).b
r=s.index
o.$2(B.b.Z(d,u,r),e)
q=s[0]
q.toString
if(B.b.R(q,"**")||B.b.R(q,"__"))o.$2(B.b.Z(q,2,q.length-2),e.pM(B.f,B.q))
else if(B.b.R(q,"`"))o.$2(B.b.Z(q,1,q.length-1),e.c48(Ai.fO,"monospace"))
else if(B.b.R(q,"["))o.$2(B.b.Z(q,1,B.b.cc(q,"]")),e.UQ(Ai.fO,B.l5))
else o.$2(B.b.Z(q,1,q.length-1),e.c4a(B.b9,B.bG))
u=r+s[0].length}o.$2(B.b.aw(d,u),e)
return p},
A(c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7="resumos-heading-",b8="^[-*+]\\s+",b9=b5.d,c0=A.ae(b6,b6,B.eH,b6,b6,b6,b6,b6,b6,b6,b6,15*b9,b6,b6,b6,b6,1.8,!0,b6,b6,b6,b6,b6,b6,b6,b6),c1=x.p,c2=A.a([],c1),c3=A.V("<!--[\\s\\S]*?-->",!0,!1,!1,!1),c4=A.a4(b5.c,c3,"").split("\n")
for(c3=x.O,w=x.s,v=x.e,u=v.i("at.E"),t=x.v,s=x.V,r=0;q=c4.length,r<q;++r){p=c4[r]
o=B.b.p(p)
if(o.length===0){c2.push(B.M)
continue}n=A.V("^!\\[([^\\]]*)\\]\\(([^)]+)\\)$",!0,!1,!1,!1).bq(o)
if(n!=null){c2.push(new A.B(B.pd,new A.q7(new C.c_Z(A.lk(n.b[2]),n),b6),b6))
continue}if(B.b.R(o,"|")&&B.b.cU(o,"|")){m=A.a([],t)
while(r<q){l=B.b.p(c4[r])
if(!B.b.R(l,"|")||!B.b.cU(l,"|"))break
k=A.I(new A.ab(A.a(B.b.Z(l,1,l.length-1).split("|"),w),new C.c0_(),v),u)
if(!B.c.cH(k,new C.c00()))m.push(k);++r}--r
if(m.length!==0){j=B.c.bZ(m,0,new C.c01())
q=BC.bUo(B.d1)
i=A.a([],s)
for(h=0;h<m.length;++h){g=h===0
f=g?B.ao.j(0.16):B.K
e=A.a([],c1)
for(d=0;d<j;++d){a0=m[h]
a0=d<a0.length?a0[d]:""
a0=b5.Dp(a0,g?c0.pM(B.f,B.q):c0)
e.push(new A.b8(D.aJK,new A.B(B.hc,A.eQ(new A.bq(b6,a0,b6,B.a4,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6),b6))}i.push(new P.ks(new A.t(f,b6,b6,b6,b6,b6,B.l),e))}c2.push(new A.B(B.md,new A.KP(B.a9,!1,b6,b6,b6,P.a0t(q,i,b6,AM.Y6,A5.tk),B.E,b6,b6),b6))}continue}i=A.V("^(---+|\\*\\*\\*+|___+)$",!0,!1,!1,!1)
if(i.b.test(o)){c2.push(D.dkG)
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
q=b5.Dp(a2,new A.u(!0,B.f,b6,b6,b6,b6,q*b9,B.q,b6,b6,b6,b6,1.3,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6))
c2.push(new A.B(new A.P(0,i,0,7),A.eQ(new A.bq(b6,q,b6,B.a4,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),new A.z(b7+a2,c3)))}else{i=A.V(b8,!0,!1,!1,!1)
if(!i.b.test(o)){i=A.V("^\\d+[.)]\\s+",!0,!1,!1,!1)
i=i.b.test(o)}else i=!0
if(i){a3=A.V("^(\\d+[.)])\\s+(.*)$",!0,!1,!1,!1).bq(o)
a4=B.m.K(p.length-B.b.aZO(p).length,0,8)
q=a3==null
i=q?18:30
if(q)g=new A.B(B9.uB,A.v(b6,b6,B.h,b6,b6,D.aK_,b6,5,b6,b6,b6,b6,b6,5),b6)
else{g=a3.b[1]
g.toString
g=A.d(g,b6,b6,b6,b6,b6,c0.pM(B.ao,B.q),b6,b6,b6)}q=q?b6:a3.b[2]
if(q==null){q=A.V(b8,!0,!1,!1,!1)
q=A.h0(o,q,"",0)}q=b5.Dp(q,c0)
c2.push(new A.B(new A.P(8+a4*2,0,0,5),A.G(A.a([new A.aa(i,b6,g,b6),new A.aN(1,B.O,A.eQ(new A.bq(b6,q,b6,B.a4,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6)],c1),B.n,b6,B.d,B.e,0,b6),b6))}else if(B.b.R(o,">")){i=A.V("^>\\s?",!0,!1,!1,!1)
a5=B.b.p(A.h0(o,i,"",0))
for(;;){a6=r+1
if(!(a6<q&&B.b.R(B.b.p(c4[a6]),">")))break
i=B.b.p(c4[a6])
g=A.V("^>\\s?",!0,!1,!1,!1)
a7=B.b.p(A.h0(i,g,"",0))
if(a7.length!==0)a5=a5.length===0?a7:a5+"\n"+a7
r=a6}a8=A.V("^\\[!(WARNING|NOTE|TIP|IMPORTANT)\\]\\s*",!1,!1,!1,!1).bq(a5)
a9=a8!=null
if(a9){q=a8.b
a5=B.b.p(B.b.aw(a5,q.index+q[0].length))}if(a5.length===0)continue
b0=a9?B.ar:B.ao
b1=B.c.aO(c2,new C.c02())
if(a9)q=b1?new A.z("resumos-alerta-prova-"+c2.length,c3):D.aAd
else q=b6
i=b0.j(a9?0.13:0.08)
g=new A.ao(10,10)
f=A.a([],c1)
if(a9)B.c.v(f,A.a([A.an(R.a4f,b0,b6,b6,b6,20),Al.j4],c1))
e=b5.Dp(a5,c0)
f.push(new A.aN(1,B.O,A.eQ(new A.bq(b6,e,b6,B.a4,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6))
c2.push(A.v(b6,A.G(f,B.n,b6,B.d,B.e,0,b6),B.h,b6,b6,new A.t(i,b6,new A.br(B.A,B.A,B.A,new A.av(b0,4,B.B,-1)),new A.aB(g,g,g,g),b6,b6,B.l),b6,b6,q,AD.kJ,B.hy,b6,b6,1/0))}else{b2=A.V("^([^:]{2,36}):\\s+(.+)$",!0,!1,!1,!1).bq(o)
if(b2!=null&&!B.b.R(o,"http")){q=b2.b
i=q[1]
i.toString
b3=B.b.p(i)
q=q[2]
q.toString
i=new A.ao(10,10)
b4=new A.av(B.d1,1,B.B,-1)
c2.push(A.v(b6,new A.q7(new C.c03(b5,b3,c0,B.b.p(q)),b6),B.h,b6,b6,new A.t(B.f.j(0.035),b6,new A.br(b4,b4,b4,b4),new A.aB(i,i,i,i),b6,b6,B.l),b6,b6,b6,B.bN,BO.yg,b6,b6,1/0))}else{q=b5.Dp(o,c0)
c2.push(new A.B(B.bN,A.eQ(new A.bq(b6,q,b6,B.a4,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6))}}}}return new A.b8(Bf.qo,Bq.e9k(A.w(c2,B.n,b6,B.d,B.e,0,B.j)),b6)}}
C.CI.prototype={
J(){return new C.aqH(D.cAN,D.adg,AC.FV,T.bc,T.bc,D.FZ,B.r,new A.cq(B.b_,$.aA()))}}
C.aqH.prototype={
galN(){var w=this.dx
return w==null?this.dx=A.iD(0,!0,null,null):w},
gaEg(){var w=this.dy
return w==null?this.dy=A.jF(!0,null,!0,!0,null,null,!1):w},
ga0k(){var w=this.fx
return w==null?this.fx="materias":w},
ga1J(){var w=this.fy
return w==null?this.fy="todos":w},
gzd(){var w=this.go
return w==null?this.go=AS.Ru:w},
gaKB(){var w,v,u,t,s=A.a([],x.t)
for(w=J.af(this.w);w.t();){v=w.gC(w)
u=J.Q(v)
t=u.h(v,"metodo")
t=t==null?null:B.b.p(J.a_(t))
if((t==null?"":t).length===0)u=C.kj(this.a.d)==="conceituais"
else{u=u.h(v,"metodo")
u=u==null?null:B.b.p(J.a_(u))
u=C.kj(u==null?"":u)===C.kj(this.a.d)}if(u)s.push(v)}return s},
gaP2(){return J.k1(this.d,0,new C.dFJ())},
gbWP(){return J.k1(this.f,0,new C.dFK())},
a2(){var w,v=this
v.a7()
if(v.a.at!=null){w=v.gazW()
v.cx=w
v.cy.sd8(0,w)}v.Dn()
v.vA()},
m(){var w=this,v=w.db
if(v!=null)v.V(0)
v=w.cy
v.a4$=$.aA()
v.X$=0
v=w.dx
if(v!=null)v.m()
v=w.dy
if(v!=null)v.m()
v=w.fr
if(v!=null)v.m()
w.a_()},
CN(d){return this.bFv(d)},
bFv(d){var w=0,v=A.m(x.D),u,t=2,s=[],r,q,p,o,n
var $async$CN=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bi(),$async$CN)
case 7:r=f
q=A.bh(J.r(r.a,d))
if(q==null||q.length===0){u=T.bc
w=1
break}p=J.fs(x.j.a(B.R.bw(0,q,null)),x.f)
p=A.eO(p,new C.dFg(),p.$ti.i("M.E"),x.P)
p=A.I(p,A.N(p).i("M.E"))
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=T.bc
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$CN,v)},
vA(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$vA=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:n=AB.dXw().bT(new C.dEW())
m=t.CN("resumos:favoritos")
l=t.CN("resumos:recentes")
k=A7.HH("resumos").bT(new C.dEX())
w=3
return A.b(n,$async$vA)
case 3:j=e
if(t.c==null){w=1
break}t.l(new C.dEY(t,j))
w=4
return A.b(m,$async$vA)
case 4:s=e
w=5
return A.b(l,$async$vA)
case 5:r=e
w=6
return A.b(k,$async$vA)
case 6:q=e
w=7
return A.b(N.ry("resumo_"+C.kj(t.a.d)),$async$vA)
case 7:p=e
if(t.c==null){w=1
break}t.l(new C.dEZ(t,s,r,q,p))
w=t.a.at!=null?8:10
break
case 8:w=11
return A.b(t.Tx(),$async$vA)
case 11:w=9
break
case 10:o=t.cx
if(B.b.p(o).length!==0)t.I9(o)
case 9:case 1:return A.k(u,v)}})
return A.l($async$vA,v)},
Df(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$Df=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.CN("resumos:favoritos"),$async$Df)
case 3:s=e
w=4
return A.b(t.CN("resumos:recentes"),$async$Df)
case 4:r=e
w=5
return A.b(A7.HH("resumos"),$async$Df)
case 5:q=e
w=6
return A.b(N.ry("resumo_"+C.kj(t.a.d)),$async$Df)
case 6:p=e
if(t.c==null){w=1
break}t.l(new C.dFs(t,s,r,q,p))
case 1:return A.k(u,v)}})
return A.l($async$Df,v)},
aBN(d){var w=J.dr(this.gzd()),v=x.c,u=v.i("eV<M.E,c>")
return A.ct(new A.eV(new A.X(new A.ed(w.eq(w,new C.dF3()).e3(0,new C.dF4(),x.d),v),d,v.i("X<M.E>")),new C.dF5(),u),u.i("M.E")).a},
bun(d){var w=J.dr(this.gzd()),v=x.c,u=v.i("eV<M.E,c>")
return A.ct(new A.eV(new A.X(new A.ed(w.eq(w,new C.dFb()).e3(0,new C.dFc(),x.d),v),d,v.i("X<M.E>")),new C.dFd(),u),u.i("M.E")).a},
aDJ(d,e){return this.bun(new C.dFa(E.dF(d),E.dF(e)))},
aBL(d){return this.aBN(new C.dF1(E.dF(d)))},
aBM(d,e){return this.aBN(new C.dF2(E.dF(d),E.dF(e)))},
IR(d,e,f){return this.bFm(d,e,f,f.i("L<0>?"))},
bFm(d,e,f,g){var w=0,v=A.m(g),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$IR=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bi(),$async$IR)
case 7:r=i
q=A.bh(J.r(r.a,d))
if(q==null||q.length===0){u=null
w=1
break}o=J.dA(x.j.a(B.R.bw(0,q,null)),x.P)
n=A.N(o).i("@<b7.E>").cA(f).i("ab<1,2>")
m=A.I(new A.ab(o,e,n),n.i("at.E"))
p=m
o=J.am(p)===0?null:p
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
return A.l($async$IR,v)},
Do(d,e){return this.bxw(d,e)},
bxw(d,e){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o
var $async$Do=A.i(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bi(),$async$Do)
case 6:s=g
w=7
return A.b(s.aN("String",d,B.R.bo(e,null)),$async$Do)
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
return A.l($async$Do,v)},
gazW(){var w=this,v=A.a([w.a.ax],x.m),u=w.a.at
if(u!=null)v.push("artigo "+A.n(u))
v.push(w.a.ay)
v.push(w.a.ch)
return new A.X(v,new C.dEQ(),x.an).a5(0," ")},
bQr(d){var w,v,u,t,s,r=this,q=r.a.at
if(q==null)return!1
w=d.b
if(w==null)w=""
v=d.c
if(v==null)v=""
u=E.dF(d.a+" "+w+" "+v+" "+d.gaq())
v=A.V("(?:art\\.?|artigo)\\s*"+A.n(q)+"(?![0-9])",!0,!1,!1,!1)
if(!v.b.test(u))return!1
w=r.a.ax
t=E.dF(w==null?"":w)
w=r.a.ay
s=E.dF(w==null?"":w)
w=!0
if(!(t.length!==0&&B.b.k(u,t)))if(!(s.length!==0&&B.b.k(u,s))){w=r.a.as
w=B.b.k(u,E.dF(w==null?"":w))}return w},
Tx(){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$Tx=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(t.ax||t.a.at==null){w=1
break}t.ax=!0
w=3
return A.b(t.I9(t.gazW()),$async$Tx)
case 3:if(t.c==null){w=1
break}s=t.x
r=A.a3(s).i("X<1>")
q=A.I(new A.X(s,t.gbQq(),r),r.i("M.E"))
w=q.length!==0?4:5
break
case 4:w=6
return A.b(t.BP(B.c.gN(q)),$async$Tx)
case 6:w=1
break
case 5:t.l(new C.dFI(t))
case 1:return A.k(u,v)}})
return A.l($async$Tx,v)},
Dn(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Dn=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.IR("resumos_areas_cache_v1",C.exK(),x.U),$async$Dn)
case 3:n=e
if(r.c==null){w=1
break}if(n!=null)r.l(new C.dES(r,n))
t=5
r.a.toString
w=8
return A.b(C.b6U(),$async$Dn)
case 8:q=e
if(r.c==null){w=1
break}if(J.bB(q)){p=A.aX("Base de resumos vazia.")
throw A.y(p)}r.l(new C.dET(r,q))
p=J.bI(q,new C.dEU(),x.P)
p=A.I(p,p.$ti.i("at.E"))
w=9
return A.b(r.Do("resumos_areas_cache_v1",p),$async$Dn)
case 9:t=2
w=7
break
case 5:t=4
m=s.pop()
if(r.c==null){w=1
break}r.l(new C.dEV(r))
w=7
break
case 4:w=2
break
case 7:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Dn,v)},
pr(d){return this.bde(d)},
bde(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$pr=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:r.a.toString
C.evd(d,null)
r.cy.cn(0,B.bO)
p=r.dy
if(p!=null)p.hb()
r.l(new C.dEk(r,d))
p="resumos_temas_cache_v1:"+d
w=3
return A.b(r.IR(p,E.exL(),x.cm),$async$pr)
case 3:o=f
if(r.c==null||r.z!==d){w=1
break}r.a.toString
n=E.b6z(r.f,d)
if(o!=null||n!=null)r.l(new C.dEl(r,o,n))
t=5
r.a.toString
w=8
return A.b(E.avf(d),$async$pr)
case 8:q=f
if(r.c==null||r.z!==d){w=1
break}if(J.bB(q)){p=A.aX("Temas vazios.")
throw A.y(p)}r.l(new C.dEm(r,q))
m=J.bI(q,new C.dEn(),x.P)
m=A.I(m,m.$ti.i("at.E"))
w=9
return A.b(r.Do(p,m),$async$pr)
case 9:t=2
w=7
break
case 5:t=4
k=s.pop()
if(r.c==null||r.z!==d){w=1
break}r.l(new C.dEo(r))
w=7
break
case 4:w=2
break
case 7:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$pr,v)},
but(){var w,v=this
v.cy.cn(0,B.bO)
w=v.fr
if(w!=null)w.hb()
v.l(new C.dFe(v))},
bQC(d){var w,v=this
v.l(new C.dEM(v,d))
w=v.db
if(w!=null)w.V(0)
if(v.z!=null)return
if(B.b.p(d).length===0){v.l(new C.dEN(v))
return}v.l(new C.dEO(v))
v.db=A.cD(B.jt,new C.dEP(v,d))},
I9(d){return this.btV(d)},
btV(a5){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$I9=A.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a0=C.f3B(r.f,a5)
a1=E.dF(a5)
a2=x.a
a3=A.a([],a2)
for(i=J.af(r.d);i.t();){h=i.gC(i)
g=h.a
f=E.dF(g)
if(A.dg(f,a1,0)&&!B.c.aO(a0,new C.dF7(h)))a3.push(new C.z6(g,null,null,""))}a3=A.I(a3,x.g)
B.c.v(a3,a0)
q=a3
if(r.c!=null&&r.cx===a5)r.l(new C.dF8(r,q))
t=4
w=7
return A.b(C.dWX(a5),$async$I9)
case 7:p=a7
if(r.c==null||r.cx!==a5||J.bB(p)){w=1
break}o=A.ar(x.N)
for(a3=q,i=a3.length,e=0;e<a3.length;a3.length===i||(0,A.K)(a3),++e){n=a3[e]
h=E.dF(n.a)
g=n.b
g=E.dF(g==null?"":g)
f=n.c
J.b6(o,h+"|"+g+"|"+E.dF(f==null?"":f))}m=o
l=A.a([],a2)
for(o=J.af(p);o.t();){k=o.gC(o)
a2=E.dF(k.b)
a3=E.dF(k.c)
i=k.d
j=a2+"|"+a3+"|"+E.dF(i==null?"":i)
if(J.b6(m,j))J.b6(l,new C.z6(k.b,k.c,k.d,k.a))}r.l(new C.dF9(r,q,l))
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
return A.l($async$I9,v)},
JE(d,e){return this.bf0(d,e)},
bf0(d,e){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$JE=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.dL(B.K,null,new C.dEJ(t,e,d),null,r,!0,!0,!0,null,null,null,!1,!1,x.A),$async$JE)
case 3:s=g
if(s==null||t.c==null){w=1
break}w=4
return A.b(t.t6(s,!1),$async$JE)
case 4:case 1:return A.k(u,v)}})
return A.l($async$JE,v)},
HI(d){return this.boN(d)},
boN(a7){var w=0,v=A.m(x.A),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$HI=A.i(function(a8,a9){if(a8===1){s.push(a9)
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
return A.b(q.$4$area$id$subtema$tema(a4,i,h,j),$async$HI)
case 10:g=a9
w=8
break
case 9:a4=a7.b
j=a7.c
i=a7.a
h=a7.d
w=11
return A.b(C.dXz(a4,i,h,j),$async$HI)
case 11:g=a9
case 8:p=g
if(p!=null&&p.gaZv()){if(i.length===0)i=p.a
if(h==null)h=p.b
f=a7.e
if(f==null)f=A.ba(p.c,null)
e=p.d
d=p.e
if(d==null)d=a7.r
a0=p.f
if(a0==null)a0=a7.w
a1=p.r
if(a1==null)a1=a7.x
a2=p.w
if(a2==null)a2=a7.y
u=new E.hU(i,a4,j,h,f,e,d,a0,a1,a2)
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
return A.b(C.dY8(a7.b,a7.a,a4,a7.c),$async$HI)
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
return A.l($async$HI,v)},
t6(d,e){return this.beP(d,e)},
ZN(d){return this.t6(d,!0)},
beP(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$t6=A.i(function(f,g){if(f===1){s.push(g)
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
A.ll(null,null,!1,null,new C.dEF(d),m,null,!0,x.H)
w=8
return A.b(q.HI(d),$async$t6)
case 8:o=g
m=q.c
if(m!=null&&p){A.ag(m,!0).cf()
p=!1}case 7:m=q.c
if(m==null){r=[1]
w=4
break}if(o.f!=null){l=o.f
l.toString
l=B.b.p(l).length===0}else l=!0
w=l?9:10
break
case 9:w=11
return A.b(A.ll(null,null,!0,null,new C.dEG(d),m,null,!0,x.cJ),$async$t6)
case 11:n=g
w=J.E(n,!0)&&q.c!=null?12:13
break
case 12:q.at=!1
w=14
return A.b(q.t6(d,e),$async$t6)
case 14:case 13:r=[1]
w=4
break
case 10:w=15
return A.b(q.ZI(o,e),$async$t6)
case 15:w=16
return A.b(q.Df(),$async$t6)
case 16:r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(p&&q.c!=null){m=q.c
m.toString
A.ag(m,!0).cf()}q.at=!1
w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$t6,v)},
BO(d){return this.beN(d)},
beN(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$BO=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=J.Q(d)
r=E.iR(s.h(d,"id"))
q=E.iR(s.h(d,"area"))
p=E.iR(s.h(d,"tema"))
s=E.iR(s.h(d,"subtema")).length===0?null:E.iR(s.h(d,"subtema"))
if(q.length===0){w=1
break}w=p.length===0?3:4
break
case 3:w=5
return A.b(t.pr(q),$async$BO)
case 5:w=1
break
case 4:w=6
return A.b(t.ZN(new E.hU(r,q,p,s,null,null,null,null,null,null)),$async$BO)
case 6:case 1:return A.k(u,v)}})
return A.l($async$BO,v)},
BP(d){return this.beO(d)},
beO(d){var w=0,v=A.m(x.H),u=this,t,s
var $async$BP=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=d.c
w=s!=null&&d.b!=null?2:4
break
case 2:t=d.b
t.toString
w=5
return A.b(u.ZN(new E.hU(d.d,d.a,t,s,null,null,null,null,null,null)),$async$BP)
case 5:w=3
break
case 4:s=d.b
t=d.a
w=s!=null?6:8
break
case 6:w=9
return A.b(u.JE(s,t),$async$BP)
case 9:w=7
break
case 8:w=10
return A.b(u.pr(t),$async$BP)
case 10:case 7:case 3:return A.k(null,v)}})
return A.l($async$BP,v)},
ZI(d,e){return this.bek(d,e)},
bek(d,e){var w=0,v=A.m(x.H),u=this,t,s
var $async$ZI=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:s=u.c
s.toString
s=A.ad(s,B.Y,x.w).w
t=u.c
t.toString
w=2
return A.b(BK.HM(B.D.j(0.8),!0,"Fechar resumo",t,new C.dED(u,s.a.a>=1024,d,e),new C.dEE(),B.jt,x.H),$async$ZI)
case 2:return A.k(null,v)}})
return A.l($async$ZI,v)},
A(d){var w=null,v=this.z
return A.v(w,v==null?this.bVn(d):this.bVx(d,v),B.h,B.L,w,w,w,w,w,w,w,w,w,w)},
bW9(){switch(this.a.d){case"cornell":var w=D.dJ1
break
case"feynman":w=D.dJs
break
case"sq3r":w=D.dJV
break
case"comparativas":w=D.dIc
break
case"fluxograma":w=D.dJB
break
case"mapas":w=D.dIU
break
case"palacio":w=D.dH9
break
default:w=D.dHg
break}return w},
bLi(d){var w=this,v=C.kk(w.a.d),u=w.bW9(),t=w.gaEg(),s=AZ.a5c(null,w.gbdU(),new C.dFo(w),new C.dFp(w))
s=A.I(A.bV(s,0,A.cv(3,"count",x.S),A.a3(s).c),x.bJ)
s.push(new A.da([B.d5,"Conclu\xeddos",new C.dFq(w),!1]))
s.push(new A.da([B.f7,"Estat\xedsticas",w.gbdW(),!1]))
return B_.JX(s,w.cy,t,"Buscar mat\xe9ria, tema ou t\xf3pico","Busque por mat\xe9ria, tema ou t\xf3pico","resumos",v.a,v.b,u.c,v.c,w.gaLy(),new C.dFr(w,d),!1,u.a,u.b)},
aeB(d){var w,v={}
v.a=v.b=v.c=null
w=this.a
switch(d){case"concluidos":w=new A.aK("Conclu\xeddos","Resumos conclu\xeddos neste m\xe9todo ("+C.Dr(w.d)+").",B.d5)
break
case"recentes":w=new A.aK("Recentes","Resumos abertos por \xfaltimo neste m\xe9todo ("+C.Dr(w.d)+").",B.e6)
break
default:w=new A.aK("Favoritos","Resumos guardados neste m\xe9todo ("+C.Dr(w.d)+").",B.d7)
break}v.c=w.a
v.b=w.b
v.a=w.c
w=this.c
w.toString
A.ag(w,!1).al(A.n3(new C.dEr(v,this,d),x.H))},
bdX(){var w=this.c
w.toString
A.ag(w,!1).al(A.n3(new C.dEB(this),x.H))},
akf(d,e,f){var w=null,v=A.q(16)
return A.a1(A.v(w,A.w(A.a([A.an(d,Bi.bF,w,w,w,21),B.ai,A.d(E.vT(e),w,w,w,w,w,B.wv,w,w,w),A.d(f.toUpperCase(),w,w,w,w,w,D.ecP,w,w,w)],x.p),B.i,w,B.d,B.e,0,B.j),B.h,w,w,new A.t(B.y,w,w,v,w,w,B.l),w,w,w,w,AQ.DV,w,w,w),1)},
bdV(){var w,v=this
v.id=B1.Rx("resumo_"+C.kj(v.a.d))
w=v.c
w.toString
A.ag(w,!1).al(A.n3(new C.dEx(v),x.H))},
bvF(d,e,f,g,h,i){var w=null,v=A.ad(d,B.Y,x.w).w,u=A.aQ(A.v(w,w,B.h,w,w,new A.t(B.f.j(0.22),w,w,A.q(999),w,w,B.l),w,6,w,w,w,w,w,48),w,w,w),t=A.v(w,w,B.h,w,w,new A.t(e,w,w,A.q(999),w,w,B.l),w,22,D.fjC,w,w,w,w,4),s=A.an(g,e,w,w,w,21),r=x.p,q=A.a([A.d(i,w,w,w,w,w,B.iG,w,w,w)],r)
B.c.v(q,A.a([B.aN,A.d(h,w,w,w,w,w,B.by,w,w,w)],r))
return A.cp(!0,A.v(w,A.dp(A.w(A.a([u,B.J,A.G(A.a([t,B.ae,s,Al.j4,A.a1(A.w(q,B.n,w,B.d,B.e,0,B.j),1),A.be(w,w,w,w,Bz.EV,w,w,new C.dFf(d),w,w,w,"Fechar",w)],r),B.i,w,B.d,B.e,0,w),B.Z,f],r),B.as,w,B.d,B.e,0,B.j),w,B.E,w,w,w,w,!1,B.C),B.h,w,new A.aF(0,1/0,0,v.a.b*0.88),D.aLa,w,w,w,B.f5,BP.DR,w,w,w),B.W,!1)},
alF(d,e){var w=null,v=x.p,u=A.a([D.but,B.Z,A.d(d,w,w,w,w,w,B.fb,B.I,w,w)],v)
if(e!=null)B.c.v(u,A.a([B.J,A.f7(B.cL,w,e,A.h5(w,w,w,w,w,w,w,w,w,Ai.fO,w,w,w,w,w,D.aIw,w,w,w,w))],v))
return new A.B(M.Ny,A.w(u,B.i,w,B.d,B.e,0,B.j),w)},
SZ(d){return this.alF(d,null)},
aC_(){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.eU(n.gaKB()),k=l==null,j=k?"Direito Constitucional":E.iR(J.r(l,"area"))
if(k)w="Direitos e Garantias Fundamentais"
else{k=J.Q(l)
w=E.iR(k.h(l,"subtema")).length===0?E.iR(k.h(l,"tema")):E.iR(k.h(l,"subtema"))}k=A.q(16)
v=A.q(16)
u=A.a([C.kk(n.a.d).a.j(0.2),C.kk(n.a.d).a.j(0.05)],x.Y)
t=A.q(16)
s=A.dR(Bx.x7,new A.aa(76,88,new C.GV(j,m),m),B.a1,m)
r=n.a.d
q=x.p
r=A.G(A.a([A.an(B.k9,C.kk(r).b,m,m,m,12),Bm.j3,A.a1(new A.cN(B.aU,B.a2,B.h,A.d("CONTINUAR ESTUDANDO",m,1,m,m,m,A.ae(m,m,C.kk(r).b,m,m,m,m,m,m,m,m,10,m,m,B.V,m,m,!0,m,0.7,m,m,m,m,m,m),m,m,m),m),1)],q),B.i,m,B.d,B.e,0,m)
p=A.d(w,m,1,B.x,m,m,R.awT,m,m,m)
o=n.a.d
return A.b4(!1,B.H,!0,k,A.aG(!1,v,!0,A.yw(A.G(A.a([s,BF.wi,A.a1(A.w(A.a([r,B.cu,p,B.cu,A.G(A.a([A.v(m,m,B.h,m,m,new A.t(C.kk(o).b,m,m,m,m,m,B.ag),m,6,m,m,m,m,m,6),B.aW,A.a1(A.d(j,m,1,B.x,m,m,A.ae(m,m,C.kk(o).b.j(0.9),m,m,m,m,m,m,m,m,11.5,m,m,B.q,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),1)],q),B.i,m,B.d,B.e,0,m)],q),B.n,m,B.ap,B.e,0,B.j),1),new A.B(R.a0F,A.an(B.kN,C.kk(n.a.d).b,m,m,m,28),m)],q),B.i,m,B.d,B.e,0,m),m,new A.t(m,m,m,t,m,new A.aZ(B.a2,B.aE,B.P,u,m,m),B.l),88,m,m),m,!0,m,m,m,m,D.fgI,m,m,m,m,m,m,new C.dF6(n,l,j),m,m,m,m,m,m,m),B.h,B.K,0,m,m,m,m,m,B.T)},
bgb(){return new An.Er(this.ga0k(),C.kk(this.a.d).a,new C.dEL(this),D.cqD,"resumos-feynman-categoria",null)},
bGb(){var w,v,u,t,s,r=null,q=A.a([],x.p)
for(w=x.O,v=0;v<11;++v){u=B.FD[v]
t=u.a
if(t!=="S\xfamulas"){s=this.a.y==null?r:new C.dFh(this,u)
q.push(new A.B(M.MZ,new I.nB(t,"",u.c,!0,!1,r,s,r,r,r,u.b,r,new A.z("resumos-feynman-lei-"+t,w),r,64,r),r))}}return A.w(q,B.as,D.fd3,B.d,B.e,0,B.j)},
bGf(){var w,v,u,t,s=null,r=A.a([],x.p)
for(w=x.O,v=0;v<6;++v){u=D.c6Y[v]
t=this.a.y==null?s:new C.dFj(this)
r.push(new A.B(M.MZ,new I.nB(u,"",B.cF,!0,!1,s,t,s,s,s,B.di,s,new A.z("resumos-feynman-sumula-"+u,w),s,64,s),s))}return A.w(r,B.as,D.fgH,B.d,B.e,0,B.j)},
bVn(d){var w,v,u,t,s,r=this,q=null,p=A.ad(d,B.Y,x.w).w.a.a>=1024?32:16,o=B.b.p(r.cx).length===0,n=r.galN(),m=r.bLi(d),l=x.p,k=A.a([],l)
if(o&&C.kj(r.a.d)==="feynman"){w=A.a([r.bgb(),B.bx],l)
if(r.ga0k()==="materias")B.c.v(w,A.a([r.aC_(),B.cS],l))
B.c.v(k,w)}else if(o)B.c.v(k,A.a([r.aC_(),B.cS],l))
if(!o)k.push(r.bQu())
else if(C.kj(r.a.d)==="feynman"&&r.ga0k()==="lei-seca")k.push(r.bGb())
else if(C.kj(r.a.d)==="feynman"&&r.ga0k()==="sumulas")k.push(r.bGf())
else if(r.Q&&J.bB(r.d))k.push(Ad.uL)
else if(r.ch)k.push(r.alF("N\xe3o foi poss\xedvel carregar os resumos agora.",r.gbQF()))
else if(J.bB(r.d))k.push(r.SZ("Nenhum resumo importado ainda."))
else{o=A.a([],l)
w=A.a([r.bSo()],l)
v=r.a
u=v.d
if(C.kj(u)!=="feynman"){t=v.Q
u=C.kk(u)
s=v.z
v=v.y==null?q:new C.dFB(r)
B.c.v(w,A.a([B.bp,new A.IU(v,s,u.a,t,B.FD,q)],l))}if(C.kj(r.a.d)==="conceituais")B.c.v(w,A.a([B.bp,r.bSq()],l))
if(C.kj(r.a.d)==="cornell")B.c.v(w,A.a([B.bp,D.dPy],l))
if(C.kj(r.a.d)==="feynman")B.c.v(w,A.a([B.bp,D.dPN],l))
if(C.kj(r.a.d)==="fluxograma")B.c.v(w,A.a([B.bp,D.dPO],l))
if(C.kj(r.a.d)==="sq3r")B.c.v(w,A.a([B.bp,D.dPP],l))
if(C.kj(r.a.d)==="comparativas")B.c.v(w,A.a([B.bp,D.dPx],l))
w.push(B.bp)
w.push(new C.af0(r.a.d,q))
B.c.v(o,w)
B.c.v(k,o)}o=A.bw(!0,q,A.a([m,new A.B(new A.P(p,14,p,48),A.aQ(new A.b8(Ag.oE,A.w(k,B.as,q,B.d,B.e,0,B.j),q),q,q,q),q)],l),n,q,B.W,q,q,B.C,!1)
n=r.galN()
return new A.aL(B.Q,q,B.X,B.u,A.a([o,C.eht("resumos",C.kk(r.a.d).a,new C.dFC(r),n)],l),q)},
bSq(){var w,v,u,t,s,r,q,p,o,n=A.a([],x.Q)
for(w=1;w<=5;++w)if(C.exJ(w)!=null){v=C.exJ(w)
v.toString
n.push(v)}u=new A.X(n,new C.dFz(this),x.b3).gD(0)
v=n.length
t=v===0?0:u/v
s=this.a.d
r=C.kk(s)
q=B.k.a6(t*100)
p=x.p
v=A.a([new Aq.oD("C\xf3digo Penal, artigos 1 a 5","Conceituais do piloto, um artigo por vez",B.aV,r.a,null),B.z,Aw.a_5(D.ffG,C.kk(s).a,t,D.fme,q,""+u+" de "+v+" conclu\xeddos"),B.z],p)
for(s=n.length,o=0;o<n.length;n.length===s||(0,A.K)(n),++o)B.c.v(v,A.a([new A.eh(new C.dFA(this,n[o]),null),B.Z],p))
return A.w(v,B.n,D.fiy,B.d,B.e,0,B.j)},
bSo(){var w,v,u=this,t=null,s=u.c
s.toString
A.ad(s,B.Y,x.w).toString
s=u.a.d
w=C.kk(s)
v=C.kk(s)
s=C.kk(s).a.rg()>0.45?B.L:B.f
return A.w(A.a([new A.zM("\xc1reas do Direito",A.cE(B.Jq,D.fmp,u.gbHL(),A.c1(v.a,t,t,t,t,s,t,B.kg,B.e5,t,new A.bj(A.q(999),B.A),t,B.ey,B.q3)),w.a,t),B.z,new A.aa(t,164,Ba.fZ(!0,180,t,new C.dFw(u),J.am(u.d),D.fbM,t,B.er,t,B.a9,new C.dFx(),!1),t)],x.p),B.n,t,B.d,B.e,0,B.j)},
bHM(){var w=null,v=this.c
v.toString
A.dL(B.K,w,new C.dFn(this),w,v,!0,!0,!0,w,w,w,!1,!1,x.H)},
blU(d){var w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
n=A.ad(n,B.Y,x.w).w
w=d.a
C.b6p(w)
v=E.dF(w)
v=A.a4(v," ","-")
u=A.q(18)
n=n.a.a>=1024?176:148
t=A.q(18)
s=A.d(w,o,2,B.x,o,o,D.e8b,o,o,o)
r=d.b
q=E.vT(r)
r=r===1?"t\xf3pico":"t\xf3picos"
p=x.p
return A.b4(!1,B.H,!0,o,A.aG(!1,u,!0,A.v(o,new A.aL(B.Q,o,B.bL,B.u,A.a([new C.GV(w,o),D.b2K,new A.B(B.b7,A.w(A.a([B.bK,s,B.aa,A.d(q+" "+r,o,1,o,o,o,D.e4k,o,o,o)],p),B.n,o,B.d,B.e,0,B.j),o)],p),o),B.a1,o,o,new A.t(o,o,o,t,M.a9C,o,B.l),o,o,o,o,o,o,o,n),o,!0,o,o,o,o,new A.z("resumos-area-carrossel-"+v,x.O),o,o,o,o,o,o,new C.dER(this,d),o,o,o,o,o,o,o),B.h,B.K,0,o,o,o,o,o,B.T)},
bGd(d,e,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=d==="favoritos",h=d==="concluidos",g=x.t,f=A.a([],g)
for(w=J.dr(k.gzd()),w=w.gT(w),v=x.N,u=x.z;w.t();){t=w.gC(w)
if(!(i&&t.b.c))s=h&&t.b.b
else s=!0
if(s){t=t.a
if(C.Al(t)!=null)f.push(A.a7(["id",C.Al(t).a,"area",C.Al(t).b,"tema",C.Al(t).c,"subtema",C.Al(t).d],v,u))}}r=new A.ab(f,new C.dFi(),x.bi).dj(0)
if(h)q=f
else if(i){f=A.I(f,x.P)
if(C.kj(k.a.d)==="conceituais")for(w=J.af(k.r);w.t();){v=w.gC(w)
u=J.r(v,"id")
u=u==null?j:B.b.p(J.a_(u))
if(!r.k(0,u==null?"":u))f.push(v)}q=f}else{f=k.gaKB()
q=f}p=C.kj(k.a.d)==="conceituais"?k.y:B.r
o=E.dF(a0)
if(o.length===0)n=q
else{g=A.a([],g)
for(f=q.length,m=0;m<q.length;q.length===f||(0,A.K)(q),++m){l=q[m]
w=J.Q(l)
v=w.h(l,"area")
v=v==null?j:B.b.p(J.a_(v))
if(v==null)v=""
u=w.h(l,"tema")
u=u==null?j:B.b.p(J.a_(u))
if(u==null)u=""
w=w.h(l,"subtema")
w=w==null?j:B.b.p(J.a_(w))
if(w==null)w=""
w=E.dF(v+" "+u+" "+w)
if(A.dg(w,o,0))g.push(l)}n=g}g=x.p
f=A.a([],g)
if(q.length===0)w=!(i&&p.gbA(p))
else w=!1
if(w){if(h)g="Nenhum resumo conclu\xeddo neste m\xe9todo ainda. Abra um t\xf3pico e toque em Concluir."
else g=i?"Nenhum resumo favoritado neste m\xe9todo ainda.":"Nenhum resumo aberto neste m\xe9todo ainda."
f.push(k.SZ(g))}else{w=n.length
if(w===0)f.push(k.SZ("Nenhum resumo com esse nome aqui."))
else for(m=0;m<n.length;n.length===w||(0,A.K)(n),++m)B.c.v(f,A.a([k.bn4(n[m],e,h,i),Z.f9],g))}if(i&&p.gbA(p)){g=p.gD(p)
w=p.gD(p)===1?"":"s"
v=p.gD(p)===1?"":"s"
f.push(new A.B(AE.me,A.d(""+g+" favorito"+w+" sincronizado"+v+" na conta.",j,j,j,j,j,B.by,j,j,j),j))}return A.w(f,B.as,j,B.d,B.e,0,B.j)},
bn4(d,e,f,g){var w,v,u=null,t=J.Q(d),s=E.iR(t.h(d,"area")),r=E.iR(t.h(d,"subtema")).length===0?E.iR(t.h(d,"tema")):E.iR(t.h(d,"subtema"))
t=E.iR(t.h(d,"tema"))
w=C.kk(this.a.d)
if(f)v=B.d5
else v=g?B.cj:B.e6
return I.p9(56,u,u,f,w.a,!0,u,v,u,new C.dF_(this,e,d),u,"Abrir",s+" \xb7 "+t,r,A.G(A.a([A.dR(A.q(8),new A.aa(34,44,new C.GV(s,u),u),B.a1,u),B.N,D.B8,W.pu],x.p),B.i,u,B.d,B.F,0,u))},
bQu(){var w,v,u,t,s,r=this,q=null
if(r.as&&r.x.length===0)return Ad.uL
if(r.x.length===0){w=x.p
v=A.a([],w)
u=r.ay
if(u!=null)B.c.v(v,A.a([A.d(u,D.aAj,q,q,q,q,AG.Vh,q,q,q),B.z],w))
v.push(r.SZ("Nenhuma mat\xe9ria, tema ou t\xf3pico com esse nome."))
return A.w(v,B.as,q,B.d,B.e,0,B.j)}w=x.p
v=A.a([],w)
u=r.ay
if(u!=null)B.c.v(v,A.a([A.d(u,D.aAj,q,q,q,q,AG.Vh,q,q,q),B.Z],w))
u=r.x.length
t=u===1?"":"s"
v.push(A.d(""+u+" resultado"+t,q,q,q,q,q,Y.fa,q,q,q))
v.push(B.Z)
for(u=r.x,t=u.length,s=0;s<u.length;u.length===t||(0,A.K)(u),++s)B.c.v(v,A.a([new A.eh(new C.dFv(r,u[s]),q),Z.f9],w))
return A.w(v,B.as,q,B.d,B.e,0,B.j)},
bmN(d,e,f){var w,v,u,t,s,r,q=null,p=d.a,o=this.aBL(p),n=d.b,m=n===0?0:B.k.K(o/n,0,1),l=E.dF(p)
l=A.a4(l," ","-")
w=B.b.aQ(B.m.q(e+1),2,"0")
v=E.vT(n)
u=n===1?"t\xf3pico dispon\xedvel":"t\xf3picos dispon\xedveis"
n=o===0?"":" \xb7 "+o+" de "+n+" conclu\xeddos neste m\xe9todo \xb7 "+B.k.a6(m*100)+"%"
t=C.kk(this.a.d)
s=C.b6p(p)
r=A.G(A.a([A.dR(A.q(8),new A.aa(34,44,new C.GV(p,q),q),B.a1,q),B.N,D.B8,W.pu],x.p),B.i,q,B.d,B.F,0,q)
return I.p9(56,q,new A.z("resumos-area-"+l,x.O),!1,t.a,!0,q,s.b,q,f,m,"Abrir",w+" \xb7 "+v+" "+u+n,p,r)},
bVx(d,e){var w,v,u,t,s,r,q=this,p=null,o=A.ad(d,B.Y,x.w).w.a.a>=1024?32:16,n=C.ex3(B.b.p(q.cx)),m=J.bN(q.e,new C.dFE(q,n,e)),l=A.I(m,m.$ti.i("M.E")),k=J.k1(q.e,0,new C.dFF()),j=q.aBL(e),i=k===0?0:B.k.K(j/k,0,1)
m=C.Dr(q.a.d)
w=J.am(q.e)
v=J.am(q.e)===1?"tema":"temas"
u=E.vT(k)
t=k===1?"t\xf3pico":"t\xf3picos"
s=x.p
t=A.G(A.a([new A.dQ(q.gbus(),"Voltar",p),B.U,A.a1(new Aq.oD(e,"\xc1rea \xb7 "+m+" \xb7 "+w+" "+v+" \xb7 "+u+" "+t,C.b6p(e).b,C.kk(q.a.d).a,p),1)],s),B.i,p,B.d,B.e,0,p)
u=E.vT(k)
v=B.k.a6(i*100)
w=q.a.d
u=Aw.a_5(D.fcl,C.kk(w).a,i,D.fe7,v,""+j+" de "+u+" conclu\xeddos neste m\xe9todo")
w=C.kk(w)
v=q.fr
m=v==null?q.fr=A.jF(!0,p,!0,!0,p,p,!1):v
m=A.v(p,A.aQ(new A.b8(Ag.oE,A.w(A.a([t,B.a8,u,B.z,I.ut(D.fcN,p,q.cy,w.a,"Buscar tema ou t\xf3pico",m,q.gaLy(),p),B.z,new An.Er(q.ga1J(),C.kk(q.a.d).a,new C.dFG(q),Ao.aeR,"resumos-temas-filtro",p)],s),B.as,p,B.d,B.e,0,B.j),p),p,p,p),B.h,B.L,p,p,p,p,p,p,new A.P(o,12,o,12),p,p,p)
w=A.a([],s)
if(q.Q&&J.bB(q.e))w.push(Ad.uL)
else if(q.ch)w.push(q.alF("N\xe3o foi poss\xedvel carregar os temas agora.",new C.dFH(q,e)))
else if(l.length===0){if(n.length!==0)v="Nenhum tema com esse nome."
else if(q.ga1J()==="concluidos")v="Nenhum tema com resumo conclu\xeddo neste m\xe9todo ainda."
else v=q.ga1J()==="favoritos"?"Nenhum tema com resumo favoritado neste m\xe9todo ainda.":"Nenhum tema nesta \xe1rea."
w.push(q.SZ(v))}else for(r=0;r<l.length;++r)B.c.v(w,A.a([q.bn6(l[r],e,r),Z.f9],s))
return A.w(A.a([m,A.a1(A.bw(!0,p,A.a([A.aQ(new A.b8(Ag.oE,A.w(w,B.as,p,B.d,B.e,0,B.j),p),p,p,p)],s),p,p,new A.P(o,16,o,48),p,p,B.C,!1),1)],s),B.i,p,B.d,B.e,0,B.j)},
bn6(d,e,f){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=d.a,k=n.aBM(e,l),j=n.aDJ(e,l),i=d.c,h=i===0?0:B.k.K(k/i,0,1),g=E.dF(l)
g=A.a4(g," ","-")
w=B.b.aQ(B.m.q(f+1),2,"0")
v=i===1?"subtema":"subtemas"
u=k===0?"":" \xb7 "+k+" conclu\xeddos neste m\xe9todo"
if(j===0)t=""
else{t=j===1?"favorito":"favoritos"
t=" \xb7 "+j+" "+t}s=C.kk(n.a.d)
r=C.b6p(e)
q=i>0&&k>=i
p=x.p
o=A.a([],p)
if(j>0)B.c.v(o,A.a([D.a4Z,B.N],p))
o.push(A.dR(A.q(8),new A.aa(34,44,new C.GV(e,m),m),B.a1,m))
o.push(B.N)
o.push(D.B8)
o.push(W.pu)
return I.p9(56,m,new A.z("resumos-tema-"+g,x.O),q,s.a,!0,m,r.b,m,new C.dF0(n,d,e),h,"Abrir",w+" \xb7 "+i+" "+v+u+t,l,A.G(o,B.i,m,B.d,B.F,0,m))}}
C.z6.prototype={
gaq(){var w=this.c
if(w==null)w=this.b
return w==null?this.a:w}}
C.DM.prototype={
ged(){var w=this.x
return w==null?"Art. "+this.a+"\xba":w},
gaq(){return this.b}}
C.aIm.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([A.G(A.a([A.v(n,n,B.h,n,n,new A.t(B.bl,n,n,A.q(2),n,n,B.l),n,18,n,n,n,n,n,3),B.N,D.E1,K.de(D.pt,D.ffJ,D.qa,new C.bLR(d),A.c1(B.bl,n,n,n,n,B.f,n,B.kg,B.e5,n,new A.bj(A.q(999),B.A),n,n,B.q3))],m),B.i,n,B.d,B.e,0,n),B.z],m)
for(w=x.O,v=0;v<5;++v){u=D.aaF[v]
t=new A.ao(16,16)
s=""+u.a
r=new A.ao(16,16)
q=new A.av(B.a0,1,B.B,-1)
p=new A.ao(999,999)
o=u.x
B.c.v(l,A.a([new A.fN(A.aG(!1,n,!0,A.v(n,A.G(A.a([A.v(n,A.d(o==null?"Art. "+s+"\xba":o,n,n,n,n,n,Af.fl,n,n,n),B.h,n,n,new A.t(B.bl,n,n,new A.aB(p,p,p,p),n,n,B.l),n,n,n,n,U.fv,n,n,n),B.U,new A.aN(1,B.O,A.w(A.a([A.d(u.b,n,n,n,n,n,B.mU,n,n,n),B.aN,A.d(""+u.d.length+" perguntas, anota\xe7\xf5es, pegadinhas e s\xedntese",n,n,n,n,n,O.bf,n,n,n)],m),B.n,n,B.d,B.e,0,B.j),n),V.pv],m),B.i,n,B.d,B.e,0,n),B.h,n,n,new A.t(n,n,new A.br(q,q,q,q),new A.aB(r,r,r,r),n,n,B.l),n,n,n,n,B.b7,n,n,n),n,!0,n,n,n,n,new A.z("cornell-cp-artigo-"+s,w),n,n,n,n,n,n,new C.bLS(d,u),n,n,n,n,n,n,n),B.T,!1,0,B.y,n,n,n,n,!0,B.a1,B.H,new A.aB(t,t,t,t),n),B.Z],m))}return A.w(l,B.n,D.fhF,B.d,B.e,0,B.j)}}
C.J1.prototype={
J(){return new C.aS5(A.ar(x.S))}}
C.aS5.prototype={
A(d){var w,v,u,t=this,s=null,r=t.a.c,q=A.ad(d,B.Y,x.w).w,p=H.dT(d)?64:s,o=H.dT(d)?A.fc(s,new C.ckN(d)):s,n=A.d("Cornell, "+t.a.d+" "+r.ged(),s,s,s,s,s,B.dp,s,s,s),m=t.d,l=m?"Mostrar anota\xe7\xf5es":"Modo revis\xe3o",k=""+r.a,j=x.O,i=x.p
n=A.eX(A.a([A.be(s,s,s,s,A.an(m?B.rm:B.va,s,s,s,s,s),s,D.ffu,new C.ckO(t),s,s,s,l,s),new A.B(A4.iQ,K.de(D.pt,new A.z("cornell-cp-exportar-pdf-"+k,j),D.qa,new C.ckP(t,d,r),A.c1(B.y,s,s,s,s,A8.iN,s,B.kg,B.e5,s,new A.bj(A.q(999),B.A),s,s,A2.mX)),s)],i),B.jZ,s,s,s,B.f,s,o,p,s,n,s)
p=A.q(18)
o=A.v(s,A.w(A.a([A.d(t.a.d.toUpperCase()+", "+r.ged().toUpperCase(),s,s,s,s,s,D.e76,s,s,s),B.ai,A.d(r.b,s,s,s,s,s,R.J5,s,s,s),B.aa,D.eti],i),B.n,s,B.d,B.e,0,B.j),B.h,B.bl,s,s,s,s,s,s,B.an,s,s,1/0)
l=A.a([t.alG(B.a0,L.k0,A8.iN,A.a([A.d(r.c,s,s,s,s,s,D.UO,s,s,s)],i),"Texto da lei"),B.bx],i)
if(q.a.a>=768)l.push(new A.q5(A.G(A.a([A.a1(t.aJU(r),36),D.fmV,A.a1(t.ay5(r),64)],i),B.as,s,B.d,B.e,0,s),s))
else B.c.v(l,A.a([t.aJU(r),D.b41,t.ay5(r)],i))
l.push(B.bx)
q=A.a([],i)
for(m=r.f,w=m.length,v=0;v<m.length;m.length===w||(0,A.K)(m),++v){u=m[v]
q.push(new A.B(B.bk,A.G(A.a([A.v(s,s,B.h,s,s,new A.t(B.cZ,s,s,s,s,s,B.ag),s,7,s,F.nD,s,s,s,7),B.ae,new A.aN(1,B.O,A.d(u,s,s,s,s,s,D.q4,s,s,s),s)],i),B.n,s,B.d,B.e,0,s),s))}l.push(t.alG(B.f0,D.Ln,B.cZ,q,"Pegadinhas de prova"))
l.push(B.a8)
l.push(t.alG(B.ic,F.xw,B.bh,A.a([A.d(r.r,s,s,s,s,s,D.q4,s,s,s),B.Z,A.d("Frase para guardar: "+r.w,s,s,s,s,s,D.e4G,s,s,s)],i),"S\xedntese Cornell"))
return A.bE(n,B.L,A.dp(A.aQ(new A.b8(B.i7,A.v(s,A.w(A.a([o,new A.B(B.an,A.w(l,B.n,s,B.d,B.e,0,B.j),s)],i),B.n,s,B.d,B.e,0,B.j),B.a1,s,s,new A.t(B.y,s,s,p,D.R0,s,B.l),s,s,new A.z("cornell-cp-folha-"+k,j),s,s,s,s,s),s),s,s,s),s,B.E,s,B.ac,s,s,!1,B.C),s,s,s)},
aJU(d){var w,v,u,t=null,s=x.p,r=A.a([D.eoX,B.Z],s)
for(w=d.d,v=0;v<w.length;v=u){u=v+1
B.c.v(r,A.a([A.d(""+u+". "+w[v],t,t,t,t,t,D.edN,t,t,t),B.z],s))}return A.w(r,B.n,t,B.d,B.e,0,B.j)},
ay5(d){var w,v,u,t,s,r,q=this,p=null,o=x.p,n=A.a([D.ekI,B.Z],o)
for(w=d.e,v=q.e,u=0;u<w.length;++u){t=q.d
s=t?new C.ckL(q,u):p
t=t&&!v.k(0,u)?0.12:1
r=w[u]
n.push(A.cd(p,new A.mr(t,new A.B(B.bk,A.G(A.a([A.v(p,p,B.h,p,p,new A.t(B.bl,p,p,p,p,p,B.ag),p,7,p,F.nD,p,p,p,7),B.ae,new A.aN(1,B.O,A.d(r,p,p,p,p,p,D.q4,p,p,p),p)],o),B.n,p,B.d,B.e,0,p),p),p),B.E,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,p,p,p,p,p,p,p,p,p,p,p,!1,B.at))}if(q.d)n.push(D.dlV)
return A.w(n,B.n,p,B.d,B.e,0,B.j)},
alG(d,e,f,g,h){var w=null,v=A.q(14),u=A.ai(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ae(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.V,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.v(w,A.w(t,B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.t(e,w,u,v,w,w,B.l),w,w,w,w,B.ac,w,w,1/0)}}
C.DN.prototype={
ged(){var w=this.z
return w==null?"Art. "+this.a+"\xba":w},
gaq(){return this.b}}
C.aIn.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([A.G(A.a([A.v(n,n,B.h,n,n,new A.t(B.ar,n,n,A.q(2),n,n,B.l),n,18,n,n,n,n,n,3),B.N,D.E1,K.de(D.pt,D.fbI,D.qa,new C.bLU(d),A.c1(B.ar,n,n,n,n,B.L,n,B.kg,B.e5,n,new A.bj(A.q(999),B.A),n,n,B.q3))],m),B.i,n,B.d,B.e,0,n),B.z],m)
for(w=x.O,v=0;v<5;++v){u=D.abd[v]
t=new A.ao(16,16)
s=""+u.a
r=new A.ao(16,16)
q=new A.av(B.a0,1,B.B,-1)
p=new A.ao(999,999)
o=u.z
B.c.v(l,A.a([new A.fN(A.aG(!1,n,!0,A.v(n,A.G(A.a([A.v(n,A.d(o==null?"Art. "+s+"\xba":o,n,n,n,n,n,D.e9i,n,n,n),B.h,n,n,new A.t(B.ar,n,n,new A.aB(p,p,p,p),n,n,B.l),n,n,n,n,U.fv,n,n,n),B.U,new A.aN(1,B.O,A.w(A.a([A.d(u.b,n,n,n,n,n,B.mU,n,n,n),B.aN,A.d("Explique simples, analogia, lacunas e ensine de volta",n,n,n,n,n,O.bf,n,n,n)],m),B.n,n,B.d,B.e,0,B.j),n),V.pv],m),B.i,n,B.d,B.e,0,n),B.h,n,n,new A.t(n,n,new A.br(q,q,q,q),new A.aB(r,r,r,r),n,n,B.l),n,n,n,n,B.b7,n,n,n),n,!0,n,n,n,n,new A.z("feynman-cp-artigo-"+s,w),n,n,n,n,n,n,new C.bLV(d,u),n,n,n,n,n,n,n),B.T,!1,0,B.y,n,n,n,n,!0,B.a1,B.H,new A.aB(t,t,t,t),n),B.Z],m))}return A.w(l,B.n,D.fjc,B.d,B.e,0,B.j)}}
C.J3.prototype={
J(){return new C.aS8(A.ar(x.S))}}
C.aS8.prototype={
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.a.c,n=H.dT(d)?64:p,m=H.dT(d)?A.fc(p,new C.cln(d)):p,l=A.d("Feynman, "+q.a.d+" "+o.ged(),p,p,p,p,p,B.dp,p,p,p),k=q.d,j=k?"Mostrar explica\xe7\xe3o":"Modo revis\xe3o",i=""+o.a,h=x.O,g=x.p
l=A.eX(A.a([A.be(p,p,p,p,A.an(k?B.rm:B.va,p,p,p,p,p),p,D.fmf,new C.clo(q),p,p,p,j,p),new A.B(A4.iQ,K.de(D.pt,new A.z("feynman-cp-exportar-pdf-"+i,h),D.qa,new C.clp(q,d,o),A.c1(B.y,p,p,p,p,B.bh,p,B.kg,B.e5,p,new A.bj(A.q(999),B.A),p,p,A2.mX)),p)],g),B.ic,p,p,p,B.f,p,m,n,p,l,p)
n=A.q(18)
m=A.v(p,A.w(A.a([A.d(q.a.d.toUpperCase()+", "+o.ged().toUpperCase(),p,p,p,p,p,D.eax,p,p,p),B.ai,A.d(o.b,p,p,p,p,p,D.e24,p,p,p),B.aa,D.egg],g),B.n,p,B.d,B.e,0,B.j),B.h,B.ar,p,p,p,p,p,p,B.an,p,p,1/0)
j=A.a([q.a4W(B.ic,F.xw,B.bh,A.a([A.d(o.c,p,p,p,p,p,D.UO,p,p,p)],g),"Texto da lei"),B.bx,q.alH(0,"1. Explique simples",o.d),q.alH(1,"2. Analogia do dia a dia",o.e),q.alH(2,"3. Exemplo resolvido",o.f),q.bM4(3,"4. Lacunas, onde trava",o.r)],g)
if(q.d)j.push(D.dlT)
k=A.a([],g)
for(w=o.w,v=0;v<w.length;v=u){u=v+1
k.push(new A.B(B.bN,A.d(""+u+". "+w[v],p,p,p,p,p,D.e1L,p,p,p),p))}j.push(q.a4W(B.a0,L.k0,A_.CK,k,"5. Ensine de volta, sem olhar"))
j.push(B.a8)
k=A.a([],g)
for(w=o.x,t=w.length,s=0;s<w.length;w.length===t||(0,A.K)(w),++s){r=w[s]
k.push(new A.B(B.bk,A.G(A.a([A.v(p,p,B.h,p,p,new A.t(B.cZ,p,p,p,p,p,B.ag),p,7,p,F.nD,p,p,p,7),B.ae,new A.aN(1,B.O,A.d(r,p,p,p,p,p,D.q4,p,p,p),p)],g),B.n,p,B.d,B.e,0,p),p))}j.push(q.a4W(B.f0,D.Ln,B.cZ,k,"Pegadinhas de prova"))
j.push(B.a8)
j.push(q.a4W(B.ic,F.xw,B.bh,A.a([A.d(o.y,p,p,p,p,p,D.edr,p,p,p)],g),"Frase para guardar"))
return A.bE(l,B.L,A.dp(A.aQ(new A.b8(B.i7,A.v(p,A.w(A.a([m,new A.B(B.an,A.w(j,B.n,p,B.d,B.e,0,B.j),p)],g),B.n,p,B.d,B.e,0,B.j),B.a1,p,p,new A.t(B.y,p,p,n,D.R0,p,B.l),p,p,new A.z("feynman-cp-folha-"+i,h),p,p,p,p,p),p),p,p,p),p,B.E,p,B.ac,p,p,!1,B.C),p,p,p)},
alH(d,e,f){var w=null,v=this.d,u=v?new C.cll(this,d):w,t=A.d(e.toUpperCase(),w,w,w,w,w,D.ayf,w,w,w)
return new A.B(B.kG,A.cd(w,A.w(A.a([t,B.M,A.d(f,w,w,w,w,w,A.ae(w,w,B.a5.j(v&&!this.e.k(0,d)?0.12:1),w,w,w,w,w,w,w,w,15,w,w,w,w,1.55,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.n,w,B.d,B.e,0,B.j),B.E,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,w,w,w,w,w,!1,B.at),w)},
bM4(d,e,f){var w,v,u,t,s,r=null,q=this.d,p=q?new C.clj(this,d):r,o=A.d(e.toUpperCase(),r,r,r,r,r,D.ayf,r,r,r)
q=q&&!this.e.k(0,d)?0.12:1
w=x.p
v=A.a([],w)
for(u=f.length,t=0;t<f.length;f.length===u||(0,A.K)(f),++t){s=f[t]
v.push(new A.B(B.bk,A.G(A.a([A.v(r,r,B.h,r,r,new A.t(B.ar,r,r,r,r,r,B.ag),r,7,r,F.nD,r,r,r,7),B.ae,new A.aN(1,B.O,A.d(s,r,r,r,r,r,D.q4,r,r,r),r)],w),B.n,r,B.d,B.e,0,r),r))}return new A.B(B.kG,A.cd(r,A.w(A.a([o,B.M,A.fp(A.w(v,B.i,r,B.d,B.e,0,B.j),r,q)],w),B.n,r,B.d,B.e,0,B.j),B.E,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,p,r,r,r,r,r,r,r,r,r,r,r,!1,B.at),r)},
a4W(d,e,f,g,h){var w=null,v=A.q(14),u=A.ai(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ae(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.V,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.v(w,A.w(t,B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.t(e,w,u,v,w,w,B.l),w,w,w,w,B.ac,w,w,1/0)}}
C.qe.prototype={}
C.uk.prototype={
ged(){var w=this.x
return w==null?"Art. "+this.a+"\xba":w},
gaq(){return this.b}}
C.aIo.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([A.G(A.a([A.v(n,n,B.h,n,n,new A.t(B.dQ,n,n,A.q(2),n,n,B.l),n,18,n,n,n,n,n,3),B.N,D.E1,K.de(D.pt,D.ffU,D.qa,new C.bLX(d),A.c1(B.dQ,n,n,n,n,B.f,n,B.kg,B.e5,n,new A.bj(A.q(999),B.A),n,n,B.q3))],m),B.i,n,B.d,B.e,0,n),B.z],m)
for(w=x.O,v=0;v<5;++v){u=D.PY[v]
t=new A.ao(16,16)
s=""+u.a
r=new A.ao(16,16)
q=new A.av(B.a0,1,B.B,-1)
p=new A.ao(999,999)
o=u.x
B.c.v(l,A.a([new A.fN(A.aG(!1,n,!0,A.v(n,A.G(A.a([A.v(n,A.d(o==null?"Art. "+s+"\xba":o,n,n,n,n,n,Af.fl,n,n,n),B.h,n,n,new A.t(B.dQ,n,n,new A.aB(p,p,p,p),n,n,B.l),n,n,n,n,U.fv,n,n,n),B.U,new A.aN(1,B.O,A.w(A.a([A.d(u.b,n,n,n,n,n,Bu.e9,n,n,n),B.aN,A.d("Decis\xe3o SIM e N\xc3O, caminho acendendo at\xe9 a resposta",n,n,n,n,n,D.e5U,n,n,n)],m),B.n,n,B.d,B.e,0,B.j),n),D.byi],m),B.i,n,B.d,B.e,0,n),B.h,n,n,new A.t(n,n,new A.br(q,q,q,q),new A.aB(r,r,r,r),n,n,B.l),n,n,n,n,B.b7,n,n,n),n,!0,n,n,n,n,new A.z("fluxograma-cp-artigo-"+s,w),n,n,n,n,n,n,new C.bLY(d,u),n,n,n,n,n,n,n),B.T,!1,0,B.y,n,n,n,n,!0,B.a1,B.H,new A.aB(t,t,t,t),n),B.Z],m))}return A.w(l,B.n,D.ffW,B.d,B.e,0,B.j)}}
C.Es.prototype={
J(){return new C.akL(A.a([],x.f7))}}
C.akL.prototype={
galM(){var w=this.r
return w==null?this.r=A.iD(0,!0,null,null):w},
m(){var w=this.r
if(w!=null)w.m()
this.a_()},
a40(){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$a40=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.ll(null,null,!0,null,new C.clw(),r,null,!0,x.e_),$async$a40)
case 3:s=e
r=t.c
if(r==null||s==null){w=1
break}if(s.a===t.a.c.a){t.galM().fn(0,B.ax,B.eu)
w=1
break}A.ag(r,!1).aYr(A.bm(new C.clx(s),null,x.H))
case 1:return A.k(u,v)}})
return A.l($async$a40,v)},
aLA(d){var w=this
w.l(new C.clz(w,d,w.a.c.e[w.d]))},
bQJ(){return this.l(new C.cly(this))},
A(a0){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.a.c,i=H.dT(a0)?64:k,h=H.dT(a0)?A.fc(k,new C.clA(a0)):k,g=A.d("Fluxograma, "+l.a.d+" "+j.ged(),k,k,k,k,k,F.Vd,k,k,k),f=""+j.a,e=x.O,d=x.p
g=A.eX(A.a([new A.B(A4.iQ,K.de(D.pt,new A.z("fluxograma-cp-exportar-pdf-"+f,e),D.qa,new C.clB(l,a0,j),A.c1(B.f,k,k,k,k,D.a_B,k,B.kg,B.e5,k,new A.bj(A.q(999),B.A),k,k,A2.mX)),k)],d),D.a_B,k,k,k,B.f,k,h,i,k,g,k)
i=l.galM()
h=A.q(18)
w=A.ai(B.a0,1)
v=A.v(k,A.w(A.a([A.d(l.a.d.toUpperCase()+", "+j.ged().toUpperCase(),k,k,k,k,k,D.e6t,k,k,k),B.ai,A.d(j.b,k,k,k,k,k,R.J5,k,k,k),B.aa,D.eeY],d),B.n,k,B.d,B.e,0,B.j),B.h,B.dQ,k,k,k,k,k,k,B.an,k,k,1/0)
u=A.a([A.d("Percorra a decis\xe3o".toUpperCase(),k,k,k,k,k,D.axo,k,k,k),B.Z],d)
for(t=l.f,s=j.e,r=0;r<t.length;++r){q=A.a([],d)
if(r>0)q.push(D.Cf)
p=s[r]
o=t[r]?"SIM, "+p.b:"N\xc3O, "+p.c
q.push(l.blm(p.a+"\nResposta: "+o,!0))
B.c.v(u,q)}q=l.e
if(q==null){q=A.a([],d)
if(t.length!==0)q.push(D.Cf)
q.push(l.aA5(s[l.d].a,!0))
q.push(B.a8)
t=A.c1(B.dQ,k,k,k,k,B.f,k,Am.TE,k,k,k,k,k,B.dp)
t=A.a1(A.cE(A.d("SIM, "+s[l.d].b,k,k,k,k,k,k,k,k,k),D.fgp,new C.clC(l),t),1)
p=A.c1(B.d0,k,k,k,k,B.f,k,Am.TE,k,k,k,k,k,B.dp)
q.push(A.G(A.a([t,B.U,A.a1(A.cE(A.d("N\xc3O, "+s[l.d].c,k,k,k,k,k,k,k,k,k),D.fhj,new C.clD(l),p),1)],d),B.i,k,B.d,B.e,0,k))
B.c.v(u,q)}else{t=A.q(16)
B.c.v(u,A.a([D.Cf,A.v(k,A.d(q,k,k,k,k,k,D.e8q,k,k,k),B.h,k,k,new A.t(D.aUv,k,k,t,k,k,B.l),k,k,D.feO,k,B.ac,k,k,1/0),B.a8,A.fw(D.bvB,D.ffQ,D.evb,l.gbQI(),A.h5(k,k,k,k,k,k,k,k,k,D.nc,k,B.iA,k,k,k,k,k,k,k,k))],d))}u.push(B.bp)
u.push(A.d("Mapa completo do fluxo".toUpperCase(),k,k,k,k,k,D.axo,k,k,k))
u.push(B.Z)
for(r=0;r<s.length;++r){t=A.a([],d)
if(r>0)t.push(D.Cf)
t.push(new C.clE(l,j,r).$0())
B.c.v(u,t)}u.push(B.aR)
u.push(l.alI(D.Zz,D.a_Q,D.nc,A.a([A.d(j.f,k,k,k,k,k,Av.V7,k,k,k)],d),"Exemplo percorrendo o fluxo"))
u.push(B.a8)
t=A.a([],d)
for(s=j.r,q=s.length,n=0;n<s.length;s.length===q||(0,A.K)(s),++n){m=s[n]
t.push(new A.B(B.bk,A.G(A.a([A.v(k,k,B.h,k,k,new A.t(B.cZ,k,k,k,k,k,B.ag),k,7,k,F.nD,k,k,k,7),B.ae,new A.aN(1,B.O,A.d(m,k,k,k,k,k,Av.V7,k,k,k),k)],d),B.n,k,B.d,B.e,0,k),k))}u.push(l.alI(B.f0,D.aZl,A9.m6,t,"Pegadinhas de prova"))
u.push(B.a8)
u.push(l.alI(D.Zz,D.a_Q,D.nc,A.a([A.d(j.w,k,k,k,k,k,D.ebH,k,k,k)],d),"Frase para guardar"))
return A.bE(g,B.L,new A.aL(B.Q,k,B.X,B.u,A.a([A.dp(A.aQ(new A.b8(B.i7,A.v(k,A.w(A.a([v,new A.B(B.an,A.w(u,B.n,k,B.d,B.e,0,B.j),k)],d),B.n,k,B.d,B.e,0,B.j),B.a1,k,k,new A.t(L.k0,k,w,h,k,k,B.l),k,k,new A.z("fluxograma-cp-folha-"+f,e),k,k,k,k,k),k),k,k,k),i,B.E,k,B.ac,k,k,!1,B.C),C.eht("fluxograma-cp",B.dQ,l.gbMM(),l.galM())],d),k),k,k,k)},
aA6(d,e,f){var w,v,u,t=null
if(e)w=D.aXh
else w=f?D.aTD:B.y
v=A.q(16)
u=f?B.ar:B.dQ
u=A.ai(u,f||e?2:1)
return A.v(t,A.d(d,t,t,t,t,t,D.eeh,t,t,t),B.h,t,t,new A.t(w,t,u,v,t,t,B.l),t,t,t,t,B.b7,t,t,1/0)},
blm(d,e){return this.aA6(d,e,!1)},
aA5(d,e){return this.aA6(d,!1,e)},
aLz(d,e,f,g){var w=null,v=g.j(0.08),u=A.q(14),t=A.ai(g.j(0.45),1),s=A.d(d+", "+e,w,w,w,w,w,A.ae(w,w,g.u(0,B.dQ)?D.nc:A9.m6,w,w,w,w,w,w,w,w,13,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.v(w,A.w(A.a([s,B.ai,A.d(f==null?"Segue para a pr\xf3xima pergunta do fluxo, logo abaixo.":f,w,w,w,w,w,D.e1S,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.t(v,w,t,u,w,w,B.l),w,w,w,w,B.be,w,w,w)},
alI(d,e,f,g,h){var w=null,v=A.q(14),u=A.ai(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ae(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.V,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.M],x.p)
B.c.v(t,g)
return A.v(w,A.w(t,B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.t(e,w,u,v,w,w,B.l),w,w,w,w,B.ac,w,w,1/0)}}
C.mv.prototype={
guH(){var w,v,u=this.c,t=A.V("\\d+",!0,!1,!1,!1).bq(u)
if(t==null)w=0
else{v=t.b[0]
v.toString
v=A.ba(v,null)
w=v==null?0:v}if(B.b.R(u.toUpperCase(),"ADCT"))return 1e5+w
return w},
M2(){var w=this
return A.a7(["artigo_id",w.a,"lei_slug",w.b,"numero_canonico",w.c,"metodo",w.d,"titulo",w.e,"frase_guardar",w.f,"pegadinhas",w.r,"aplicavel",w.w,"motivo_nao_aplicavel",w.x,"conteudo",w.y,"versao_padrao",w.z],x.N,x.z)},
hs(d){var w,v,u,t,s,r,q,p,o,n,m
for(w=d.length,v=x.f,u=this.y,t=x.N,s=x.z,r=0;r<w;++r){q=u.h(0,d[r])
if(v.b(q)){p=J.cL(q,t,s)
o=p.h(0,"texto")
if(o==null)o=p.h(0,"conteudo")
n=o==null?null:B.b.p(J.a_(o))
if(n==null)n=""
if(n.length!==0)return n}else{o=q==null
m=o?null:B.b.p(J.a_(q))
if((m==null?"":m).length!==0){w=o?null:B.b.p(J.a_(q))
return w==null?"":w}}}return""},
qR(d){var w,v,u,t,s
for(w=d.length,v=this.y,u=0;u<w;++u){t=d[u]
if(!v.W(0,t))continue
s=C.a54(v.h(0,t))
if(s.length!==0)return s}return B.t},
zb(d){var w,v,u,t,s
for(w=d.length,v=this.y,u=0;u<w;++u){t=d[u]
if(!v.W(0,t))continue
s=C.f0d(v.h(0,t))
if(s.length!==0)return s}return T.bc},
gS9(){var w=this.r
return w.length!==0?w:this.qR(D.cNF)},
cec(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.zb(D.cNK),j=x.s,i=A.a([],j),h=A.a([],j)
for(j=k.length,w=0;w<k.length;k.length===j||(0,A.K)(k),++w){v=k[w]
u=v.h(0,"pergunta")
if(u==null)u=v.h(0,"titulo")
if(u==null)u=v.h(0,"texto")
t=u==null?null:B.b.p(J.a_(u))
if(t==null)t=""
if(t.length===0)continue
i.push(t)
u=v.h(0,"resposta")
if(u==null)u=v.h(0,"conteudo")
s=u==null?null:B.b.p(J.a_(u))
if(s==null)s=""
if(s.length!==0)h.push(s)}if(i.length===0)B.c.v(i,l.qR(D.cNJ))
r=l.qR(D.chg)
if(r.length===0&&h.length!==0)r=h
q=l.hs(D.cFn)
if(i.length===0&&r.length===0&&q.length===0)return null
j=l.guH()
u=G.fX(l.c)
p=l.e
p=p.length!==0?p:l.hs(D.zs)
o=l.hs(D.vz)
n=l.gS9()
m=l.f
return new C.DM(j,p,o,i,r,n,q,m.length!==0?m:l.hs(D.za),u)},
ced(){var w,v,u,t,s,r,q,p,o,n=this,m=null,l="explicacao",k=n.hs(D.cIG),j=n.qR(D.cvc),i=n.hs(D.adS),h=n.zb(D.cIN),g=x.s,f=A.a([],g)
for(w=h.length,v=x.K,u=0;u<h.length;h.length===w||(0,A.K)(h),++u){t=h[u]
s=t.h(0,"ponto")
if(s==null)s=t.h(0,"titulo")
s=s==null?m:B.b.p(J.a_(s))
if((s==null?"":s).length===0){s=t.h(0,l)
if(s==null)s=t.h(0,"texto")
s=s==null?m:B.b.p(J.a_(s))
s=(s==null?"":s).length!==0}else s=!0
if(s){s=t.h(0,"ponto")
if(s==null)s=t.h(0,"titulo")
s=s==null?m:B.b.p(J.a_(s))
if(s==null)s=""
r=t.h(0,l)
if(r==null)r=t.h(0,"texto")
r=r==null?m:B.b.p(J.a_(r))
f.push(new A.X(A.a([s,r==null?"":r],g),new C.bJV(),v).a5(0,": "))}}if(f.length===0)B.c.v(f,n.qR(D.cIO))
q=n.qR(D.cGz)
if(k.length===0&&j.length===0&&i.length===0)return m
g=n.guH()
w=G.fX(n.c)
v=n.e
v=v.length!==0?v:n.hs(D.zs)
s=n.hs(D.vz)
r=B.c.a5(j,"\n\n")
p=n.gS9()
o=n.f
return new C.DN(g,v,s,k,r,i,f,q,p,o.length!==0?o:n.hs(D.za),w)},
cef(){var w,v,u,t,s,r,q=this,p=q.hs(D.cll),o=q.qR(D.cNL),n=q.qR(D.cIU),m=q.qR(D.cPT),l=q.qR(D.cPW)
if(p.length===0&&o.length===0&&n.length===0)return null
w=q.guH()
v=G.fX(q.c)
u=q.e
u=u.length!==0?u:q.hs(D.zs)
t=q.hs(D.vz)
s=q.gS9()
r=q.f
return new C.DO(w,u,t,p,o,n,m,l,s,r.length!==0?r:q.hs(D.za),v)},
ceb(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.zb(D.cIW),e=A.a([],x.W)
for(w=f.length,v=0;v<f.length;f.length===w||(0,A.K)(f),++v){u=f[v]
t=u.h(0,"criterio")
if(t==null)t=u.h(0,"item")
if(t==null)t=u.h(0,"aspecto")
s=t==null?g:B.b.p(J.a_(t))
if(s==null)s=""
t=u.h(0,"primeira")
if(t==null)t=u.h(0,"a")
if(t==null)t=u.h(0,"coluna_a")
if(t==null)t=u.h(0,"primeiro")
r=t==null?g:B.b.p(J.a_(t))
if(r==null)r=""
t=u.h(0,"segunda")
if(t==null)t=u.h(0,"b")
if(t==null)t=u.h(0,"coluna_b")
if(t==null)t=u.h(0,"segundo")
q=t==null?g:B.b.p(J.a_(t))
if(q==null)q=""
if(s.length===0&&r.length===0&&q.length===0)continue
e.push(new C.jH(s,r,q))}if(e.length===0)for(w=J.af(C.dS2(h.y.h(0,"linhas"))),t=x.j;w.t();){p=w.gC(w)
if(t.b(p)&&J.am(p)>=3){o=J.Q(p)
n=o.h(p,0)
n=n==null?g:B.b.p(J.a_(n))
if(n==null)n=""
m=o.h(p,1)
m=m==null?g:B.b.p(J.a_(m))
if(m==null)m=""
o=o.h(p,2)
o=o==null?g:B.b.p(J.a_(o))
e.push(new C.jH(n,m,o==null?"":o))}}if(e.length===0)return g
w=h.guH()
t=G.fX(h.c)
o=h.e
o=o.length!==0?o:h.hs(D.zs)
n=h.hs(D.vz)
m=h.hs(D.ca4)
l=h.hs(D.cnY)
k=h.hs(D.cxZ)
j=h.gS9()
i=h.f
return new C.DL(w,o,n,m,l,e,k,j,i.length!==0?i:h.hs(D.za),t)},
cee(){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="caminho_sim",j="caminho_nao",i=m.zb(D.cNt),h=A.a([],x.l)
for(w=i.length,v=0;v<i.length;i.length===w||(0,A.K)(i),++v){u=i[v]
t=u.h(0,"pergunta")
if(t==null)t=u.h(0,"decisao")
if(t==null)t=u.h(0,"titulo")
s=t==null?l:B.b.p(J.a_(t))
if(s==null)s=""
if(s.length===0)continue
t=new C.bJW()
r=u.h(0,"sim")
if(r==null)r=u.h(0,k)
r=r==null?l:B.b.p(J.a_(r))
if((r==null?"":r).length===0)r="Segue"
else{r=u.h(0,"sim")
if(r==null)r=u.h(0,k)
r=r==null?l:B.b.p(J.a_(r))
if(r==null)r=""}q=u.h(0,"nao")
if(q==null)q=u.h(0,"n\xe3o")
if(q==null)q=u.h(0,j)
q=q==null?l:B.b.p(J.a_(q))
if((q==null?"":q).length===0)q="Para aqui"
else{q=u.h(0,"nao")
if(q==null)q=u.h(0,"n\xe3o")
if(q==null)q=u.h(0,j)
q=q==null?l:B.b.p(J.a_(q))
if(q==null)q=""}p=u.h(0,"resultado_sim")
p=t.$1(p==null?u.h(0,"resultadoSim"):p)
o=u.h(0,"resultado_nao")
h.push(new C.qe(s,r,q,p,t.$1(o==null?u.h(0,"resultadoNao"):o)))}if(h.length===0)return l
n=m.hs(D.cG1)
w=m.guH()
t=m.c
r=G.fX(t)
q=m.e
q=q.length!==0?q:m.hs(D.zs)
m.hs(D.vz)
if(n.length===0)G.fX(t)
t=m.hs(D.adS)
p=m.gS9()
o=m.f
return new C.uk(w,q,h,t,p,o.length!==0?o:m.hs(D.za),r)},
cfR(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3=this.zb(D.cPM),a4=A.a([],x.aq)
for(w=a3.length,v=x.f,u=x.j,t=x.s,s=x.N,r=x.z,q=x.v,p=0;p<a3.length;a3.length===w||(0,A.K)(a3),++p){o=a3[p]
n=o.h(0,"titulo")
if(n==null)n=o.h(0,"nome")
if(n==null)n=o.h(0,"topico")
m=n==null?a2:B.b.p(J.a_(n))
if(m==null)m=""
n=o.h(0,"resumo")
if(n==null)n=o.h(0,"texto")
if(n==null)n=o.h(0,"conteudo")
l=n==null?a2:B.b.p(J.a_(n))
if(l==null)l=""
if(m.length===0&&l.length===0)continue
k=o.h(0,"tabela")
j=a2
if(v.b(k)){i=J.cL(k,s,r)
h=C.a54(i.h(0,"colunas"))
n=A.a([],q)
for(g=J.af(C.dS2(i.h(0,"linhas")));g.t();){f=g.gC(g)
if(u.b(f)){e=A.a([],t)
for(d=J.af(f);d.t();){a0=d.gC(d)
a1=a0==null?a2:B.b.p(J.a_(a0))
e.push(a1==null?"":a1)}n.push(e)}}if(h.length!==0&&n.length!==0){g=i.h(0,"titulo")
g=g==null?a2:B.b.p(J.a_(g))
j=new A3.aKk(g==null?"":g,h,n)}}n=o.h(0,"palavra_chave")
if(n==null)n=o.h(0,"palavraChave")
if(n==null)n=o.h(0,"chave")
n=n==null?a2:B.b.p(J.a_(n))
if(n==null)n=""
g=o.h(0,"itens")
g=C.a54(g==null?o.h(0,"pontos"):g)
e=o.h(0,"nota")
if(e==null)e=o.h(0,"observacao")
e=e==null?a2:B.b.p(J.a_(e))
if(e==null)e=""
a4.push(new A3.hs(m,n,l,g,e,a2,C.a54(o.h(0,"destaques")),j,C.a54(o.h(0,"fluxo"))))}return a4},
b24(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d="titulo",a0=null,a1="nome",a2="texto",a3="conteudo",a4=A.a([],x.k),a5=new C.bJX(a4),a6=e.d
if(a6==="conceituais"){w=x.s
a5.$2("Ideia central",A.a([e.hs(D.cFL),e.hs(D.cxN)],w))
for(v=e.zb(D.cwh),u=v.length,t=0;t<v.length;v.length===u||(0,A.K)(v),++t){s=v[t]
r=s.h(0,d)
if(r==null)r=s.h(0,a1)
r=r==null?a0:B.b.p(J.a_(r))
if((r==null?"":r).length===0)r="Bloco"
else{r=s.h(0,d)
if(r==null)r=s.h(0,a1)
r=r==null?a0:B.b.p(J.a_(r))
if(r==null)r=""}q=s.h(0,a2)
if(q==null)q=s.h(0,a3)
q=q==null?a0:B.b.p(J.a_(q))
a5.$2(r,A.a([q==null?"":q],w))}p=e.y.h(0,"exemplo")
if(x.f.b(p)){o=J.cL(p,x.N,x.z)
v=C.vQ(o.h(0,d))
u=o.h(0,a2)
a5.$2("Exemplo",A.a([v,C.vQ(u==null?o.h(0,a3):u)],w))}else a5.$2("Exemplo",A.a([C.vQ(p)],w))
v=A.a([],w)
for(u=e.zb(D.cT4),r=u.length,q=x.K,t=0;t<u.length;u.length===r||(0,A.K)(u),++t){n=u[t]
m=n.h(0,d)
if(m==null)m=n.h(0,"termo")
m=m==null?a0:B.b.p(J.a_(m))
if(m==null)m=""
l=n.h(0,a2)
if(l==null)l=n.h(0,"definicao")
l=l==null?a0:B.b.p(J.a_(l))
v.push(new A.X(A.a([m,l==null?"":l],w),new C.bJZ(),q).a5(0,": "))}a5.$2("Termos",v)}if(a6==="palacio"){a6=x.s
a5.$2("O pal\xe1cio",A.a([e.hs(D.cc9)],a6))
k=e.zb(D.cEt)
for(j=0;j<k.length;){i=k[j]
w=i.h(0,a1)
if(w==null)w=i.h(0,"lugar")
if(w==null)w=i.h(0,"comodo")
if(w==null)w=i.h(0,d)
h=w==null?a0:B.b.p(J.a_(w))
if(h==null)h="";++j
w=""+j
w=h.length===0?"Parada "+w:w+". "+h
v=i.h(0,"imagem")
if(v==null)v=i.h(0,"cena")
v=v==null?a0:B.b.p(J.a_(v))
if(v==null)v=""
u=i.h(0,"associacao")
if(u==null)u=i.h(0,a2)
if(u==null)u=i.h(0,a3)
u=u==null?a0:B.b.p(J.a_(u))
if(u==null)u=""
r=i.h(0,"item")
if(r==null)r=i.h(0,"regra")
r=r==null?a0:B.b.p(J.a_(r))
a5.$2(w,A.a([v,u,r==null?"":r],a6))}a5.$2("Percurso de revis\xe3o",e.qR(D.cNI))}if(a4.length===0)for(a6=e.y,a6=a6.gc3(a6),a6=a6.gT(a6),w=x.f,v=x.s,u=x.N,r=x.z;a6.t();){q=a6.gC(a6)
m=q.a
if(D.dR5.k(0,m))continue
m=A.a4(m,"_"," ")
l=A.V("^\\w",!0,!1,!1,!1)
h=A.e4R(m,l,new C.bK_(),0)
g=q.b
if(w.b(g)){f=J.cL(g,u,r)
q=f.h(0,d)
q=q==null?a0:B.b.p(J.a_(q))
if(q==null)q=""
m=f.h(0,a2)
if(m==null)m=f.h(0,a3)
if(m==null)m=f.h(0,"resumo")
m=m==null?a0:B.b.p(J.a_(m))
a5.$2(h,A.a([q,m==null?"":m],v))}else a5.$2(h,C.a54(g))}return a4},
gaq(){return this.e}}
C.P_.prototype={
q(d){return this.a},
$ibF:1}
C.bPp.prototype={
Wy(d,e,f){return this.cb4(d,e,f)},
cb4(a2,a3,a4){var w=0,v=A.m(x.fw),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Wy=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:f=B.b.p(a2).toLowerCase()
e=C.k_(a3)
d=C.k_(e)+":"+B.b.p(f).toLowerCase()
a0=$.emN.h(0,d)
if(!a4&&a0!=null&&new A.aD(Date.now(),0,!1).c7(a0.a).a<18e8){u=a0.b
w=1
break}t=4
q=A.a([],x.t)
p=0
case 7:w=9
return A.b(r.a4X(f,e,!1,p,p+500-1),$async$Wy)
case 9:o=a6
J.e0(q,o)
if(J.am(o)<500){w=8
break}p+=500
if(p>6e4){w=8
break}w=7
break
case 8:j=q
j=new A.ab(j,new C.bPr(),A.a3(j).i("ab<1,mv>")).bI(0,new C.bPs())
i=A.I(j,j.$ti.i("M.E"))
B.c.bg(i,C.exM())
n=i
$.emN.n(0,d,new A.W(new A.aD(Date.now(),0,!1),n))
r.QO(d,n)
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
return A.b(r.a34(d),$async$Wy)
case 10:g=a6
k=g
if(k!=null){u=k
w=1
break}if(a0!=null){u=a0.b
w=1
break}throw A.y(D.b9Q)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Wy,v)},
Eh(d,e,f,g){return this.c1n(d,e,f,g)},
c1n(a1,a2,a3,a4){var w=0,v=A.m(x.fa),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$Eh=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:i=B.b.p(a1).toLowerCase()
h=C.k_(a3)
g=B.b.p(a4)
f=g.length!==0
e=f?A.n(h)+":id:"+g:C.k_(h)+":"+B.b.p(i).toLowerCase()+":"+a2
d=$.emM.h(0,e)
if(d!=null&&new A.aD(Date.now(),0,!1).c7(d.a).a<18e8){u=d.b
w=1
break}t=4
w=f?7:9
break
case 7:w=10
return A.b(r.a_g(g,h),$async$Eh)
case 10:g=a6
w=g==null?11:13
break
case 11:w=14
return A.b(r.T_(i,a2,h),$async$Eh)
case 14:w=12
break
case 13:a6=g
case 12:l=a6
w=8
break
case 9:w=15
return A.b(r.T_(i,a2,h),$async$Eh)
case 15:l=a6
case 8:q=l
if(q==null){u=null
w=1
break}p=C.bJT(q,!0)
$.emM.n(0,e,new A.W(new A.aD(Date.now(),0,!1),p))
r.QN(e,p)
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
return A.b(r.a32(e),$async$Eh)
case 16:j=a6
m=j
if(m!=null){u=m
w=1
break}if(d!=null){u=d.b
w=1
break}throw A.y(D.b9P)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Eh,v)},
a4X(d,e,f,g,h){return this.bLd(d,e,!1,g,h)},
bLd(d,e,f,g,h){var w=0,v=A.m(x.D),u,t,s
var $async$a4X=A.i(function(i,j){if(i===1)return A.j(j,v)
for(;;)switch(w){case 0:t=$.b3().b
t===$&&A.e()
s=J
w=3
return A.b(t.a1("resumos_lei_seca_metodos").av(0,"artigo_id, lei_slug, numero_canonico, metodo, titulo, aplicavel, motivo_nao_aplicavel, versao_padrao").a8("lei_slug",d).a8("metodo",e).cO(g,h).aB(0,B.ds),$async$a4X)
case 3:u=s.dA(j,x.P)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a4X,v)},
T_(d,e,f){return this.bia(d,e,f)},
bia(d,e,f){var w=0,v=A.m(x.h),u,t,s
var $async$T_=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:s=$.b3().b
s===$&&A.e()
w=3
return A.b(s.a1("resumos_lei_seca_metodos").av(0,y.q).a8("lei_slug",d).a8("metodo",f).a8("numero_canonico",e).c4(1).ej().aB(0,B.ds),$async$T_)
case 3:t=h
if(t==null){u=null
w=1
break}u=J.cL(t,x.N,x.z)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$T_,v)},
a_g(d,e){return this.bic(d,e)},
bic(d,e){var w=0,v=A.m(x.h),u,t,s
var $async$a_g=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:s=$.b3().b
s===$&&A.e()
w=3
return A.b(s.a1("resumos_lei_seca_metodos").av(0,y.q).a8("artigo_id",d).a8("metodo",e).c4(1).ej().aB(0,B.ds),$async$a_g)
case 3:t=g
if(t==null){u=null
w=1
break}u=J.cL(t,x.N,x.z)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a_g,v)},
QO(d,e){return this.bxx(d,e)},
bxx(d,e){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$QO=A.i(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bi(),$async$QO)
case 6:s=g
r=A.a([],x.t)
for(n=e.length,m=0;m<e.length;e.length===n||(0,A.K)(e),++m){q=e[m]
J.b6(r,q.M2())}w=7
return A.b(s.aN("String","resumos_lei_seca_indice_v1:"+d,B.R.bo(r,null)),$async$QO)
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
return A.l($async$QO,v)},
a34(d){return this.bFq(d)},
bFq(d){var w=0,v=A.m(x.bA),u,t=2,s=[],r,q,p,o,n,m,l
var $async$a34=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bi(),$async$a34)
case 7:r=f
q=A.bh(J.r(r.a,"resumos_lei_seca_indice_v1:"+d))
if(q==null||q.length===0){u=null
w=1
break}o=J.fs(x.j.a(B.R.bw(0,q,null)),x.f)
o=A.eO(o,new C.bPq(),o.$ti.i("M.E"),x.i)
n=A.I(o,A.N(o).i("M.E"))
B.c.bg(n,C.exM())
p=n
o=J.am(p)===0?null:p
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
return A.l($async$a34,v)},
QN(d,e){return this.bxu(d,e)},
bxu(d,e){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o
var $async$QN=A.i(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bi(),$async$QN)
case 6:s=g
w=7
return A.b(s.aN("String","resumos_lei_seca_artigo_v1:"+d,B.R.bo(e.M2(),null)),$async$QN)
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
return A.l($async$QN,v)},
a32(d){return this.bFl(d)},
bFl(d){var w=0,v=A.m(x.fa),u,t=2,s=[],r,q,p,o,n,m
var $async$a32=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bi(),$async$a32)
case 7:r=f
q=A.bh(J.r(r.a,"resumos_lei_seca_artigo_v1:"+d))
if(q==null||q.length===0){u=null
w=1
break}p=J.cL(x.f.a(B.R.bw(0,q,null)),x.N,x.z)
o=C.bJT(p,!0)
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
return A.l($async$a32,v)}}
C.af0.prototype={
J(){return new C.aZX()}}
C.aZX.prototype={
gak_(){var w=this.d
return w==null?this.d=C.k_(this.a.c):w},
gaQy(){var w=this.e
return w==null?this.e=!1:w},
a2(){this.a7()
this.a09()},
a09(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$a09=A.i(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(AY.Vm(),$async$a09)
case 7:q=a5
if(r.c==null||J.bB(q)){w=1
break}p=A.ar(x.N)
for(f=0;f<130;++f){o=D.agj[f]
J.b6(p,o.a)}n=p
m=A.a([],x.C)
for(p=J.af(q);p.t();){l=p.gC(p)
e=J.r(l,"slug")
e=e==null?null:B.b.p(J.a_(e))
if(e==null)e=""
k=e.toLowerCase()
e=J.r(l,"nome")
d=e==null?null:B.b.p(J.a_(e))
j=d==null?"":d
if(J.am(k)===0||J.am(j)===0||J.lN(n,k))continue
if(J.xS(k,"constituicao-"))continue
J.b6(n,k)
e=J.r(l,"sigla")
if(e==null)e=J.r(l,"abreviacao")
a0=e==null?null:B.b.p(J.a_(e))
i=a0==null?"":a0
e=J.am(i)===0?k.toUpperCase():i
a1=J.r(l,"categoria")
if(a1==null)a1=J.r(l,"tipo")
if(a1!=null)B.b.p(J.a_(a1))
J.b6(m,new C.cl(k,j,e))}if(J.am(m)!==0&&r.c!=null)r.l(new C.cML(r,m))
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
if(w!=null){w.a4$=$.aA()
w.X$=0}this.a_()},
aIx(d){var w,v,u,t=d.toLowerCase()
for(w=0;w<27;++w){v="\xe0\xe1\xe2\xe3\xe4\xe5\xe8\xe9\xea\xeb\xec\xed\xee\xef\xf2\xf3\xf4\xf5\xf6\xf9\xfa\xfb\xfc\xe7\xf1\xfd\xff"[w]
u="aaaaaaeeeeiiiiooooouuuucnyy"[w]
t=A.a4(t,v,u)}return t},
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=C.HC(i.gak_()),f=i.aIx(B.b.p(i.r)),e=A.a([],x.C),d=x.dd,a0=A.I(D.agj,d),a1=i.w
B.c.v(a0,a1==null?i.w=D.cAO:a1)
a1=a0.length
w=f.length===0
v=!w
u=0
for(;u<a0.length;a0.length===a1||(0,A.K)(a0),++u){t=a0[u]
if(v){s=i.aIx(t.b+" "+t.c+" "+t.a)
s=A.dg(s,f,0)}else s=!0
if(s)e.push(t)}r=!w||i.gaQy()?e:A.bV(e,0,A.cv(10,"count",x.S),d).bx(0)
d=x.p
a0=A.G(A.a([A.v(h,h,B.h,h,h,new A.t(g,h,h,A.q(2),h,h,B.l),h,18,h,h,h,h,h,3),B.N,D.baK],d),B.i,h,B.d,B.e,0,h)
a1=A.d("Resumos prontos de cada artigo em "+C.Am(i.gak_())+". Escolha a lei e toque no artigo.",h,h,h,h,h,B.hN,h,h,h)
v=A.a([],d)
for(s=x.O,u=0;u<8;++u){q=D.c86[u]
p=i.d
p=q===(p==null?i.d=C.k_(i.a.c):p)?C.HC(q):B.y
o=new A.ao(999,999)
n=new A.ao(999,999)
m=C.ewq(q)
l=i.d
m=A.an(m,q===(l==null?i.d=C.k_(i.a.c):l)?B.f:B.a3,h,h,h,15)
k=C.Am(q)
l=i.d
l=q===(l==null?i.d=C.k_(i.a.c):l)?B.f:B.a3
B.c.v(v,A.a([new A.fN(A.aG(!1,new A.aB(n,n,n,n),!0,new A.B(D.b6o,A.G(A.a([m,B.aW,A.d(k,h,h,h,h,h,new A.u(!0,l,h,h,h,h,12.5,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h,h)],d),B.i,h,B.d,B.F,0,h),h),h,!0,h,h,h,h,new A.z("resumos-lei-seca-formato-"+q,s),h,h,h,h,h,h,new C.cMQ(i,q),h,h,h,h,h,h,h),B.T,!1,0,p,h,h,h,h,!0,B.h,B.H,new A.aB(o,o,o,o),h),B.N],d))}v=A.dp(A.G(v,B.i,h,B.d,B.e,0,h),h,B.E,h,h,h,h,!1,B.a9)
p=i.f
if(p==null)p=i.f=new A.cq(B.b_,$.aA())
p=A.a([a0,B.aa,a1,B.z,v,B.z,A.d3(h,B.t,!1,h,!0,B.u,h,A.d5(),p,h,h,h,h,h,2,A.eq(h,new A.ce(4,A.q(14),B.bo),h,h,h,h,h,h,!0,new A.ce(4,A.q(14),B.bo),h,h,h,h,h,B.y,!0,h,h,h,h,new A.ce(4,A.q(14),new A.av(g,1,B.B,-1)),h,h,h,h,h,h,h,h,B.ho,"Buscar lei, por exemplo C\xf3digo Penal ou CDC",h,h,h,h,h,h,h,h,h,h,!0,!0,!1,h,As.ve,h,h,h,h,h,h,h,h,h,h,h,h,h),B.E,!0,h,h,!0,h,!1,h,B.aT,h,h,h,D.ffI,h,h,h,h,h,1,h,h,!1,"\u2022",h,new C.cMR(i),h,h,h,!1,h,h,!1,h,!0,h,B.an,h,h,h,h,h,h,h,h,h,h,h,Aj.lO,!0,B.ah,h,B.b1,h,h,h,h),B.z],d)
a0=r.length
if(a0===0)p.push(D.dln)
else for(u=0;u<r.length;r.length===a0||(0,A.K)(r),++u){t=r[u]
a1=new A.ao(16,16)
v=new A.ao(16,16)
j=new A.av(B.a0,1,B.B,-1)
o=new A.ao(999,999)
o=A.v(h,A.d(t.c,h,h,h,h,h,Az.mT,h,h,h),B.h,h,h,new A.t(g,h,h,new A.aB(o,o,o,o),h,h,B.l),h,h,h,h,U.fv,h,h,h)
n=A.d(t.b,h,h,h,h,h,Ab.US,h,h,h)
m=i.d
B.c.v(p,A.a([new A.fN(A.aG(!1,h,!0,A.v(h,A.G(A.a([o,B.U,new A.aN(1,B.O,A.w(A.a([n,B.aN,A.d("Artigos em "+C.Am(m==null?i.d=C.k_(i.a.c):m),h,h,h,h,h,O.bf,h,h,h)],d),B.n,h,B.d,B.e,0,B.j),h),V.pv],d),B.i,h,B.d,B.e,0,h),B.h,h,h,new A.t(h,h,new A.br(j,j,j,j),new A.aB(v,v,v,v),h,h,B.l),h,h,h,h,B.b7,h,h,h),h,!0,h,h,h,h,new A.z("resumos-lei-seca-lei-"+t.a,s),h,h,h,h,h,h,new C.cMS(i,a2,t),h,h,h,h,h,h,h),B.T,!1,0,B.y,h,h,h,h,!0,B.a1,B.H,new A.aB(a1,a1,a1,a1),h),B.Z],d))}if(w&&!i.gaQy()&&e.length>r.length){d=g.j(0.6)
d=A.h5(h,h,h,h,h,h,h,h,h,g,h,B.kg,h,h,new A.bj(A.q(999),B.A),new A.av(d,1,B.B,-1),h,h,h,h)
p.push(A.f7(A.d("Ver todas as "+e.length+" leis",h,h,h,h,h,h,h,h,h),D.fkw,new C.cMT(i),d))}return A.w(p,B.n,D.few,B.d,B.e,0,B.j)}}
C.RY.prototype={
J(){return new C.b0Q(D.cAP,B.t)}}
C.b0Q.prototype={
bw3(){var w,v,u=this,t=u.x,s=u.d
if(t===s)return
u.x=s
t=A.a([],x.s)
for(s=J.af(u.d);s.t();){w=s.gC(s)
v=w.c
t.push((G.fX(v)+" "+v+" "+w.e).toLowerCase())}u.y=t
u.z=J.bN(u.d,new C.cW8()).gD(0)},
gaLB(){var w=this.a.e
return w},
a2(){this.a7()
this.Dq()},
m(){var w=this.Q
if(w!=null){w.a4$=$.aA()
w.X$=0}this.a_()},
T0(d){return this.bmg(d)},
Dq(){return this.T0(!1)},
bmg(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$T0=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:r.l(new C.cW4(r))
t=4
o=r.gaLB()
n=r.a
w=7
return A.b(o.Wy(n.c.a,C.k_(n.d),d),$async$T0)
case 7:q=f
if(r.c==null){w=1
break}r.l(new C.cW5(r,q))
t=2
w=6
break
case 4:t=3
l=s.pop()
o=A.a2(l)
if(o instanceof C.P_){p=o
if(r.c==null){w=1
break}r.l(new C.cW6(r,p))}else{if(r.c==null){w=1
break}r.l(new C.cW7(r))}w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$T0,v)},
ZA(d){return this.bdg(d)},
bdg(d){var w=0,v=A.m(x.H),u=this,t
var $async$ZA=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.ag(t,!1).al(A.bm(new C.cW3(u,d),null,x.H)),$async$ZA)
case 2:return A.k(null,v)}})
return A.l($async$ZA,v)},
A(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null
a1.bw3()
w=B.b.p(a1.r).toLowerCase()
v=A.a([],x.T)
for(u=w.length!==0,t=0;t<J.am(a1.d);++t){if(u){s=a1.y[t]
s=A.dg(s,w,0)}else s=!0
if(s)v.push(J.r(a1.d,t))}r=a1.z
u=H.dT(a3)?64:a2
s=H.dT(a3)?A.fc(a2,new C.cWb(a3)):a2
u=A.eX(a2,C.HC(C.k_(a1.a.d)),a2,a2,a2,B.f,a2,s,u,a2,A.d(C.Am(C.k_(a1.a.d))+", "+a1.a.c.b,a2,a2,a2,a2,a2,A1.AU,a2,a2,a2),a2)
s=x.p
q=A.a([],s)
if(!a1.e&&a1.f==null)q.push(A.d(J.bB(a1.d)?"Nenhum artigo publicado ainda":""+r+" de "+J.am(a1.d)+" artigos com resumo em "+C.Am(C.k_(a1.a.d)),D.fdV,a2,a2,a2,a2,B.hN,a2,a2,a2))
q.push(B.z)
p=a1.Q
if(p==null)p=a1.Q=new A.cq(B.b_,$.aA())
q.push(A.d3(a2,B.t,!1,a2,!0,B.u,a2,A.d5(),p,a2,a2,a2,a2,a2,2,A.eq(a2,new A.ce(4,A.q(14),B.bo),a2,a2,a2,a2,a2,a2,!0,new A.ce(4,A.q(14),B.bo),a2,a2,a2,a2,a2,B.y,!0,a2,a2,a2,a2,new A.ce(4,A.q(14),new A.av(C.HC(C.k_(a1.a.d)),1,B.B,-1)),a2,a2,a2,a2,a2,a2,a2,a2,B.ho,"Buscar artigo, por exemplo 121 ou furto",a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,!0,!0,!1,a2,As.ve,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2),B.E,!0,a2,a2,!0,a2,!1,a2,B.aT,a2,a2,a2,D.fbK,a2,a2,a2,a2,a2,1,a2,a2,!1,"\u2022",a2,new C.cWc(a1),a2,a2,a2,!1,a2,a2,!1,a2,!0,a2,B.an,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,Aj.lO,!0,B.ah,a2,B.b1,a2,a2,a2,a2))
q.push(B.a8)
if(a1.e)q.push(BQ.yy)
else{p=a1.f
if(p!=null)q.push(a1.aDx(p,"resumos-lei-seca-erro",new C.cWd(a1)))
else if(J.bB(a1.d))q.push(a1.aDw("Nenhum resumo de "+C.Am(C.k_(a1.a.d))+" publicado ainda para "+a1.a.c.b+". Assim que a produ\xe7\xe3o publicar, ele aparece aqui, artigo por artigo.","resumos-lei-seca-vazio"))
else if(v.length===0)q.push(a1.aDw("Nenhum artigo com esse nome ou n\xfamero aqui.","resumos-lei-seca-busca-vazia"))
else{p=A.a([],s)
for(o=A.bV(v,0,A.cv(a1.w,"count",x.S),x.i),n=o.$ti,o=new A.b9(o,o.gD(0),n.i("b9<at.E>")),m=x.O,n=n.i("at.E");o.t();){l=o.d
if(l==null)l=n.a(l)
k=new A.ao(16,16)
j=a1.a
i=j.c
h=l.c
g=l.a
f=new A.ao(16,16)
e=new A.av(B.a0,1,B.B,-1)
d=l.w
j=d?C.HC(C.k_(j.d)):B.a0
a0=new A.ao(999,999)
a0=A.v(a2,A.d(G.fX(h),a2,a2,a2,a2,a2,Az.mT,a2,a2,a2),B.h,a2,a2,new A.t(j,a2,a2,new A.aB(a0,a0,a0,a0),a2,a2,B.l),a2,a2,a2,a2,U.fv,a2,a2,a2)
j=l.e
j=A.d(j.length===0?G.fX(h):j,a2,a2,a2,a2,a2,Ab.US,a2,a2,a2)
if(d){d=a1.a
d=d.c.b+" \xb7 "+C.Am(C.k_(d.d))}else d="N\xe3o se aplica neste formato"
B.c.v(p,A.a([new A.fN(A.aG(!1,a2,!0,A.v(a2,A.G(A.a([a0,B.U,new A.aN(1,B.O,A.w(A.a([j,B.aN,A.d(d,a2,a2,a2,a2,a2,O.bf,a2,a2,a2)],s),B.n,a2,B.d,B.e,0,B.j),a2),V.pv],s),B.i,a2,B.d,B.e,0,a2),B.h,a2,a2,new A.t(a2,a2,new A.br(e,e,e,e),new A.aB(f,f,f,f),a2,a2,B.l),a2,a2,a2,a2,B.b7,a2,a2,a2),a2,!0,a2,a2,a2,a2,new A.z("resumos-lei-seca-artigo-"+i.a+"-"+h+"-"+g,m),a2,a2,a2,a2,a2,a2,new C.cWe(a1,l),a2,a2,a2,a2,a2,a2,a2),B.T,!1,0,B.y,a2,a2,a2,a2,!0,B.a1,B.H,new A.aB(k,k,k,k),a2),B.Z],s))}v=v.length
o=a1.w
if(v>o)p.push(A.f7(A.d("Mostrar mais artigos ("+(v-o)+" restantes)",a2,a2,a2,a2,a2,a2,a2,a2,a2),D.fjN,new C.cWf(a1),a2))
B.c.v(q,p)}}return A.bE(u,B.L,A.bw(!0,a2,A.a([A.aQ(new A.b8(B.i7,A.w(q,B.as,a2,B.d,B.e,0,B.j),a2),a2,a2,a2)],s),a2,a2,Be.Nh,a2,a2,B.C,!1),a2,a2,a2)},
aDx(d,e,f){var w,v,u=null,t=x.p,s=A.a([A.an(C.ewq(C.k_(this.a.d)),B.a3.j(0.6),u,u,u,40),B.z,A.d(d,new A.z(e,x.O),u,u,u,u,D.axk,B.I,u,u)],t)
if(f!=null){w=C.HC(C.k_(this.a.d))
v=C.HC(C.k_(this.a.d)).j(0.6)
B.c.v(s,A.a([B.J,A.f7(B.cL,D.flP,f,A.h5(u,u,u,u,u,u,u,u,u,w,u,B.kg,u,u,new A.bj(A.q(999),B.A),new A.av(v,1,B.B,-1),u,u,u,u))],t))}return new A.B(D.b7l,A.w(s,B.i,u,B.d,B.e,0,B.j),u)},
aDw(d,e){return this.aDx(d,e,null)}}
C.Se.prototype={
J(){return new C.aq0()}}
C.aq0.prototype={
a2(){var w,v=this
v.a7()
w=v.a.e
if(!w.w){v.d=w
v.e=!1}else if(w.Q){v.d=w
v.e=!1}else v.Dq()},
Dq(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Dq=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.l(new C.deq(r))
t=4
o=r.a
n=o.f
w=7
return A.b(n.Eh(o.c.a,o.e.c,C.k_(o.d),r.a.e.a),$async$Dq)
case 7:q=e
if(r.c==null){w=1
break}r.l(new C.der(r,q))
t=2
w=6
break
case 4:t=3
l=s.pop()
o=A.a2(l)
if(o instanceof C.P_){p=o
if(r.c==null){w=1
break}r.l(new C.des(r,p))}else{if(r.c==null){w=1
break}r.l(new C.det(r))}w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Dq,v)},
A(d){var w,v,u,t,s,r,q=this,p=null
if(q.e){w=H.dT(d)?64:p
v=H.dT(d)?A.fc(p,new C.deu(d)):p
u=C.HC(C.k_(q.a.d))
t=C.Am(C.k_(q.a.d))
s=q.a
return A.bE(A.eX(p,u,p,p,p,B.f,p,v,w,p,A.d(t+", "+s.c.b+" "+G.fX(s.e.c),p,p,p,p,p,A1.AU,p,p,p),p),B.L,D.aRv,p,p,p)}if(q.f!=null||q.d==null){w=q.a
v=w.c
w=C.k_(w.d)
u=G.fX(q.a.e.c)
t=q.a.e
s=t.e
t=s.length===0?G.fX(t.c):s
s=q.f
s=A.a([new A.W("Resumo ainda n\xe3o publicado",A.a([s==null?"Este artigo ainda n\xe3o tem resumo de "+C.Am(C.k_(q.a.d))+" publicado. Assim que a produ\xe7\xe3o publicar, ele aparece aqui.":s],x.s))],x.k)
r=q.f==null?p:q.gbQK()
return C.e8_("resumos-lei-seca-folha-vazia","",v.b,w,r,B.t,u,s,"",t)}w=q.d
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
return C.e8_("resumos-lei-seca-nao-aplicavel","",o.d,w,n,B.t,u,A.a([new A.W("Este formato n\xe3o se aplica a este artigo",A.a([m.length===0?"A produ\xe7\xe3o marcou este artigo como n\xe3o aplic\xe1vel em "+C.Am(w)+".":m],x.s))],x.k),"",v)}w=m.d
switch(w){case"cornell":s=m.cec()
if(s!=null)return new C.J1(s,o.d,n)
break
case"feynman":s=m.ced()
if(s!=null)return new C.J3(s,o.d,n)
break
case"sq3r":s=m.cef()
if(s!=null)return new C.Pl(s,o.d,n)
break
case"comparativas":s=m.ceb()
if(s!=null)return new C.Pi(s,o.d,n)
break
case"fluxograma":s=m.cee()
if(s!=null)return new C.Es(s,o.d,n)
break
case"mapas":r=m.cfR()
if(r.length!==0){w=H.dT(d)?64:n
v=H.dT(d)?A.fc(n,new C.bo2(d)):n
u=o.d
t=m.c
w=A.eX(n,C.HC("mapas"),n,n,n,B.f,n,v,w,n,A.d("Mapas Mentais, "+u+" "+G.fX(t),n,n,n,n,n,A1.AU,n,n,n),n)
v=m.guH()
q=m.e
if(q.length===0)q=G.fX(t)
p=G.fX(t)
return A.bE(w,B.L,A.dp(A3.J4(m.hs(D.c8O),15,"Mapa Mental",m.b+"-"+t+"-mapas",n,u,!0,v,r,m.f,n,p,t,q),n,B.E,n,n,n,n,!1,B.C),n,n,n)}break}v=m.c
u=G.fX(v)
t=m.e
v=t.length===0?G.fX(v):t
t=m.hs(D.vz)
return C.e8_(n,m.f,o.d,w,n,m.r,u,m.b24(),t,v)}}
C.aBB.prototype={
A(a0){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.d,i=C.HC(j),h=j==="feynman"||j==="fluxograma"?B.L:B.f,g=H.dT(a0)?64:k,f=H.dT(a0)?A.fc(k,new C.bnY(a0)):k,e=l.c,d=l.e
g=A.eX(k,i,k,k,k,h,k,f,g,k,A.d(C.Am(j)+", "+e+" "+d,k,k,k,k,k,A1.AU,k,k,k),k)
f=A.a4(d," ","-")
w=x.O
v=A.q(18)
u=A.ai(B.a0,1)
t=x.p
d=A.v(k,A.w(A.a([A.d(e.toUpperCase()+", "+d.toUpperCase(),k,k,k,k,k,A.ae(k,k,h.j(0.85),k,k,k,k,k,k,k,k,12,k,k,B.V,k,k,!0,k,1.2,k,k,k,k,k,k),k,k,k),B.ai,A.d(l.f,k,k,k,k,k,A.ae(k,k,h,k,k,k,k,k,k,k,k,26,k,k,B.ef,k,1.15,!0,k,k,k,k,k,k,k,k),k,k,k),B.aa,A.d(C.Am(j),k,k,k,k,k,A.ae(k,k,h.j(0.9),k,k,k,k,k,k,k,k,13,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],t),B.n,k,B.d,B.e,0,B.j),B.h,i,k,k,k,k,k,k,B.an,k,k,1/0)
e=A.a([],t)
s=l.w
if(s.length!==0){r=A.q(14)
q=A.ai(B.a0,1)
B.c.v(e,A.a([A.v(k,A.w(A.a([D.egZ,B.ai,A.d(s,k,k,k,k,k,D.axp,k,k,k)],t),B.n,k,B.d,B.e,0,B.j),B.h,k,k,new A.t(L.k0,k,q,r,k,k,B.l),k,k,k,k,B.b7,k,k,1/0),B.J],t))}s=l.r
r=s.length
if(r===0){s=l.z
e.push(A.d("Conte\xfado ainda n\xe3o publicado para este artigo neste formato.",s==null?k:new A.z(s,w),k,k,k,k,D.axk,k,k,k))}else for(q=l.z,p=q==null,o=0;o<s.length;s.length===r||(0,A.K)(s),++o){n=s[o]
m=p?k:new A.z(q,w)
m=A.a([A.d(n.a,m,k,k,k,k,new A.u(!0,i,k,k,k,k,16,B.al,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),B.M],t)
for(n=J.af(n.b);n.t();)B.c.v(m,A.a([A.d(n.gC(n),k,k,k,k,k,D.ebW,k,k,k),B.M],t))
m.push(B.M)
B.c.v(e,m)}s=l.x
if(s.length!==0){r=A.q(14)
q=A.ai(D.aZH,1)
p=A.a([D.ep5,B.M],t)
for(n=s.length,o=0;o<s.length;s.length===n||(0,A.K)(s),++o)B.c.v(p,A.a([A.d(s[o],k,k,k,k,k,D.axp,k,k,k),B.ai],t))
B.c.v(e,A.a([A.v(k,A.w(p,B.n,k,B.d,B.e,0,B.j),B.h,k,k,new A.t(Ak.ZW,k,q,r,k,k,B.l),k,k,k,k,B.b7,k,k,1/0),B.J],t))}s=l.y
if(s.length!==0){r=i.j(0.14)
q=A.q(14)
p=A.ai(i.j(0.5),1)
e.push(A.v(k,A.w(A.a([A.d("FRASE PARA GUARDAR",k,k,k,k,k,A.ae(k,k,i,k,k,k,k,k,k,k,k,11,k,k,B.V,k,k,!0,k,1.1,k,k,k,k,k,k),k,k,k),B.ai,A.d(s,k,k,k,k,k,D.e2V,k,k,k)],t),B.n,k,B.d,B.e,0,B.j),B.h,k,k,new A.t(r,k,p,q,k,k,B.l),k,k,k,k,B.b7,k,k,1/0))}s=l.Q
if(s!=null){r=i.j(0.6)
B.c.v(e,A.a([B.J,A.f7(B.cL,D.ff8,s,A.h5(k,k,k,k,k,k,k,k,k,i,k,B.kg,k,k,new A.bj(A.q(999),B.A),new A.av(r,1,B.B,-1),k,k,k,k))],t))}return A.bE(g,B.L,A.dp(A.aQ(new A.b8(B.i7,A.v(k,A.w(A.a([d,new A.B(B.an,A.w(e,B.n,k,B.d,B.e,0,B.j),k)],t),B.n,k,B.d,B.e,0,B.j),B.a1,k,k,new A.t(B.y,k,u,v,k,k,B.l),k,k,new A.z("resumos-lei-seca-folha-"+j+"-"+f,w),k,k,k,k,k),k),k,k,k),k,B.E,k,B.ac,k,k,!1,B.C),k,k,k)},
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
for(w=0;w<5;++w){v=D.R5[w]
u=v.a
t=v.z
if(t==null)t="Art. "+u+"\xba"
s.push(new A.aK(u,t,v.b))}return C.eqS("sq3r-codigo-penal-secao","sq3r-cp-exportar-pdf-todos",B.fs,"Explorar, Perguntar, Ler, Recitar e Revisar",new C.bM_(d),new C.bM0(d),"sq3r-cp-artigo",s)}}
C.aIl.prototype={
A(d){var w,v,u,t,s=A.a([],x.I)
for(w=0;w<5;++w){v=D.PM[w]
u=v.a
t=v.y
if(t==null)t="Art. "+u+"\xba"
s.push(new A.aK(u,t,v.b))}return C.eqS("comparativas-codigo-penal-secao","comparativas-cp-exportar-pdf-todos",S.p0,"Tabela lado a lado para n\xe3o confundir",new C.bLO(d),new C.bLP(d),"comparativas-cp-artigo",s)}}
C.aZW.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=x.O,h=k.d,g=x.p,f=A.a([A.G(A.a([A.v(j,j,B.h,j,j,new A.t(h,j,j,A.q(2),j,j,B.l),j,18,j,j,j,j,j,3),B.N,D.E1,K.de(D.pt,new A.z(k.w,i),D.qa,k.r,A.c1(h,j,j,j,j,B.f,j,B.kg,B.e5,j,new A.bj(A.q(999),B.A),j,j,B.q3))],g),B.i,j,B.d,B.e,0,j),B.z],g)
for(w=k.f,v=w.length,u=k.x+"-",t=k.e,s=0;s<w.length;w.length===v||(0,A.K)(w),++s){r={}
q=w[s]
r.a=null
p=q.a
r.a=p
o=new A.ao(16,16)
n=new A.ao(16,16)
m=new A.av(B.a0,1,B.B,-1)
l=new A.ao(999,999)
B.c.v(f,A.a([new A.fN(A.aG(!1,j,!0,A.v(j,A.G(A.a([A.v(j,A.d(q.b,j,j,j,j,j,Af.fl,j,j,j),B.h,j,j,new A.t(h,j,j,new A.aB(l,l,l,l),j,j,B.l),j,j,j,j,U.fv,j,j,j),B.U,new A.aN(1,B.O,A.w(A.a([A.d(q.c,j,j,j,j,j,B.mU,j,j,j),B.aN,A.d(t,j,j,j,j,j,O.bf,j,j,j)],g),B.n,j,B.d,B.e,0,B.j),j),V.pv],g),B.i,j,B.d,B.e,0,j),B.h,j,j,new A.t(j,j,new A.br(m,m,m,m),new A.aB(n,n,n,n),j,j,B.l),j,j,j,j,B.b7,j,j,j),j,!0,j,j,j,j,new A.z(u+p,i),j,j,j,j,j,j,new C.cMK(r,k),j,j,j,j,j,j,j),B.T,!1,0,B.y,j,j,j,j,!0,B.a1,B.H,new A.aB(o,o,o,o),j),B.Z],g))}return A.w(f,B.n,new A.z(k.c,i),B.d,B.e,0,B.j)}}
C.Pl.prototype={
A(d){var w=this,v=w.c,u=""+v.a,t=w.d,s=v.ged(),r=v.ged()
return C.epW("sq3r-cp-exportar-pdf-"+u,"sq3r-cp-folha-"+u,B.fs,D.aXw,B.p1,A.a([w.akC(1,"Explorar",A.a([v.d],x.s)),w.akD(2,"Perguntar",v.e,!0),w.akC(3,"Ler",v.f),w.akD(4,"Recitar sem olhar",v.r,!0),w.akC(5,"Revisar",v.w),C.erQ(v.x),B.a8,C.erP(v.y,B.p1,L.k0,B.a0)],x.p),t,new C.bo3(w,d),r,"SQ3R, Explorar, Perguntar, Ler, Recitar e Revisar",v.c,v.b,"SQ3R, "+t+" "+s)},
akD(d,e,f,g){var w,v,u=null,t=x.p,s=A.a([],t)
for(w=0;w<f.length;++w){v=g?""+(w+1)+". "+f[w]:f[w]
s.push(new A.B(B.bk,A.G(A.a([A.v(u,u,B.h,u,u,new A.t(B.fs,u,u,u,u,u,B.ag),u,7,u,F.nD,u,u,u,7),B.ae,new A.aN(1,B.O,A.d(v,u,u,u,u,u,D.q4,u,u,u),u)],t),B.n,u,B.d,B.e,0,u),u))}return new A.B(B.fR,C.b5E(B.a0,L.k0,B.p1,s,""+d+". "+e),u)},
akC(d,e,f){return this.akD(d,e,f,!1)}}
C.Pi.prototype={
A(d){var w=this,v=null,u=w.c,t=""+u.a,s=w.d,r=u.ged(),q=u.ged(),p=x.p
return C.epW("comparativas-cp-exportar-pdf-"+t,"comparativas-cp-folha-"+t,S.p0,D.Z3,F.ub,A.a([w.bQL(),B.a8,C.b5E(B.a0,L.k0,F.ub,A.a([A.d(u.r,v,v,v,v,v,D.q4,v,v,v)],p),"Conclus\xe3o da compara\xe7\xe3o"),B.a8,C.erQ(u.w),B.a8,C.erP(u.x,F.ub,L.k0,B.a0)],p),s,new C.bnX(w,d),q,"Tabela comparativa, lado a lado para n\xe3o confundir",u.c,u.b,"Comparativas, "+s+" "+r)},
bQL(){var w,v,u,t,s=null,r=new C.bnW(),q=this.c,p=A.ai(B.a0,1),o=A.q(14),n=x.p,m=A.a([A.G(A.a([A.a1(r.$4$cabecalho$corTexto$fundo(q.d,!0,B.f,S.p0),1),A.a1(r.$4$cabecalho$corTexto$fundo(q.e,!0,B.f,D.Z3),1)],n),B.n,s,B.d,B.e,0,s)],n)
for(w=q.f,v=w.length,u=0;u<w.length;w.length===v||(0,A.K)(w),++u){t=w[u]
B.c.v(m,A.a([r.$3$cabecalho$fundo(t.a.toUpperCase(),!0,L.k0),A.G(A.a([new A.aN(1,B.O,r.$1(t.b),s),new A.aN(1,B.O,r.$2$fundo(t.c,F.xw),s)],n),B.n,s,B.d,B.e,0,s)],n))}return A.v(s,A.w(m,B.i,s,B.d,B.e,0,B.j),B.a1,s,s,new A.t(s,s,p,o,s,s,B.l),s,s,new A.z("comparativas-cp-tabela-"+q.a,x.O),s,s,s,s,s)}}
C.aS3.prototype={
A(d){var w=this,v=null,u=H.dT(d)?64:v,t=H.dT(d)?A.fc(v,new C.ckp(d)):v,s=A.d(w.r,v,v,v,v,v,F.Vd,v,v,v),r=x.O,q=w.f,p=x.p
s=A.eX(A.a([new A.B(A4.iQ,K.de(D.pt,new A.z(w.w,r),D.qa,w.x,A.c1(B.y,v,v,v,v,q,v,B.kg,B.e5,v,new A.bj(A.q(999),B.A),v,v,A2.mX)),v)],p),w.e,v,v,v,B.f,v,t,u,v,s,v)
u=A.q(18)
t=A.v(v,A.w(A.a([A.d(w.ax.toUpperCase()+", "+w.y.toUpperCase(),v,v,v,v,v,B.UL,v,v,v),B.ai,A.d(w.z,v,v,v,v,v,R.J5,v,v,v),B.aa,A.d(w.Q,v,v,v,v,v,B.AX,v,v,v)],p),B.n,v,B.d,B.e,0,B.j),B.h,w.d,v,v,v,v,v,v,B.an,v,v,1/0)
q=A.a([C.b5E(B.a0,L.k0,q,A.a([A.d(w.as,v,v,v,v,v,D.UO,v,v,v)],p),"Texto da lei"),B.a8],p)
B.c.v(q,w.at)
return A.bE(s,B.L,A.dp(A.aQ(new A.b8(B.i7,A.v(v,A.w(A.a([t,new A.B(B.an,A.w(q,B.n,v,B.d,B.e,0,B.j),v)],p),B.n,v,B.d,B.e,0,B.j),B.a1,v,v,new A.t(B.y,v,v,u,D.R0,v,B.l),v,v,new A.z(w.c,r),v,v,v,v,v),v),v,v,v),v,B.E,v,B.ac,v,v,!1,B.C),v,v,v)},
gaq(){return this.z}}
C.akR.prototype={
E2(d,e,f,g,h,i,j,k){var w,v,u,t,s,r
for(w=C.f1_(e,k),v=w.length,u=this.c,t=!0,s=0;s<w.length;w.length===v||(0,A.K)(w),++s,t=!1){r=w[s]
u.push(new A.pB([r,f,g,h,i,t?j:0]))}},
kV(d,e,f,g,h,i,j){return this.E2(0,e,f,g,h,i,j,88)}}
C.axM.prototype={
A(d){var w=A.ad(d,B.bz,x.w).w,v=this.d.rg()>0.45?B.up:B.f
return A.cU(this.c,new C.bcX(this,w.r.b+10+0,new C.bcW(),v),null,null)}}
var z=a.updateTypes(["a6<~>()","C(hU)","~()","UN(A)","C(b1<c,fD>)","C(mv)","hU?(b1<c,fD>)","C(z6)","Es(A)","nB(A)","C(fD)","p(lp,lp)","c(hU)","L<lO>(@)","L<K8>(S?,c,c)","lp(b1<c,p>)","p(p,lO)","U<c,@>(lp)","U<c,@>(lb)","TW(A)","a6<L<hU>>()","U<c,@>(hU)","h(L<K8>)","a2s(A)","p(p,lp)","~(c)","~(to)","C(lb)","p(p,lb)","p(mv,mv)","C(Co)","a6<lO?>()","J1(A)","J3(A)","C(lp)","ih(A,~(~()))","C(uk)","mv(U<c,@>)","p(p,px)","mv(U<@,@>)","RY(A)","Se(A)","Pl(A)","Pi(A)","lp(U<c,@>)","a2r(A)"])
C.cXm.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.cXn.prototype={
$1(d){var w=this.a
return w.l(new C.cXl(w,d))},
$S:3}
C.cXl.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cXo.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cXk())},
$S:0}
C.cXk.prototype={
$0(){},
$S:0}
C.c6X.prototype={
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
t=A.cH(n,n,n,new C.aSl(t,n),B.aA)
s=v?-8:-12
q=v?8:16
p=u.b
o=v?34:52
s=A.bb(q,A.an(p,B.f.j(0.16),n,n,n,o),n,n,n,s,n,n)
q=v?8:14
q=A.aQ(new A.B(new A.P(0,0,0,q),A.an(p,B.f,n,n,n,v?24:34),n),n,n,n)
p=B.f.j(0.92)
return new A.cb(new A.t(n,n,n,n,n,new A.aZ(B.aJ,B.b2,B.P,r,B.Gu,n),B.l),B.aw,new A.aL(B.Q,n,B.bL,B.u,A.a([t,s,q,A.bb(6,A.d(u.c,n,1,B.x,n,n,A.ae(n,n,p,n,n,n,n,n,n,n,n,v?7.5:9,n,n,B.V,n,n,!0,n,1.1,n,n,n,n,n,n),B.I,n,n),n,n,6,6,n,n)],x.p),n),D.fc9)},
$S:1674}
C.ccZ.prototype={
$0(){return A.ag(this.a,!1).aK(!1)},
$S:0}
C.cd_.prototype={
$0(){return A.ag(this.a,!1).aK(!0)},
$S:0}
C.co1.prototype={
$0(){var w=this.a
w.e=!0
w.f=!1},
$S:0}
C.co2.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.co3.prototype={
$0(){var w=this.a
w.e=!1
w.f=!0},
$S:0}
C.co5.prototype={
$1(d){var w=A.eU(J.bN(this.a.d,new C.co4(d)))
if(w!=null)A.ag(this.b,!1).aK(w)},
$S:z+26}
C.co4.prototype={
$1(d){return C.Dl(d)===this.a.b},
$S:z+1}
C.bgJ.prototype={
$1(d){return d.length!==0},
$S:1}
C.bms.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p=A.a([],x.ev)
if(x.j.b(d))for(w=J.af(d),v=x.f;w.t();){u=w.gC(w)
if(v.b(u)){t=J.Q(u)
s=t.h(u,e)
r=s==null?null:B.b.p(J.a_(s))
if(r==null)r=""
t=t.h(u,f)
q=t==null?null:B.b.p(J.a_(t))
if(q==null)q=""
if(r.length!==0||q.length!==0)p.push(new C.K8(r,q))}}return p},
$S:z+14}
C.dV5.prototype={
$1(d){return new C.lp(d.a,d.b)},
$S:z+15}
C.dV6.prototype={
$2(d,e){return B.b.ac(d.a,e.a)},
$S:z+11}
C.dXj.prototype={
$1(d){return d.a.length!==0&&d.b>0},
$S:z+34}
C.dXk.prototype={
$2(d,e){return B.b.ac(d.a,e.a)},
$S:z+11}
C.dWY.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
C.csG.prototype={
$0(){var w,v=this,u=v.a,t=v.b,s=t==null
if((s?null:t.c)!==!0)if(u.d===D.Br)w=J.iS(v.c,new C.csF(u))||v.d.k(0,u.a.c.a)
else w=!1
else w=!0
u.r=w
u.at=(s?null:t.b)===!0},
$S:0}
C.csF.prototype={
$1(d){return E.iR(J.r(d,"id"))===this.a.a.c.a},
$S:16}
C.csH.prototype={
$1(d){var w=J.Q(d),v=this.a
return E.iR(w.h(d,"id"))===v.a.c.a&&C.kj(E.iR(w.h(d,"metodo")))===C.kj(v.d.b)},
$S:16}
C.csu.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.csv.prototype={
$1(d){return E.iR(J.r(d,"id"))===this.a.a.c.a},
$S:16}
C.cst.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.csW.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.csX.prototype={
$0(){var w=this.a,v=this.b,u=v==null
w.r=(u?null:v.c)===!0
w.at=(u?null:v.b)===!0},
$S:0}
C.csI.prototype={
$0(){var w=this.a
w.as=this.b
w.x=!1},
$S:0}
C.csJ.prototype={
$0(){var w=this.a
w.as=this.b
w.y=w.x=!1},
$S:0}
C.csK.prototype={
$0(){var w=this.a,v=w.x=!1,u=w.as
w.y=u.a==null?u.b==null:v},
$S:0}
C.csO.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=null},
$S:0}
C.csP.prototype={
$0(){var w=this,v=w.a,u=w.b,t=u===D.tA?C.e75(w.c):v.as.a
v.as=new C.Z0(t,u===D.tB?C.e7I(w.c):v.as.b)
v.y=!1},
$S:0}
C.csQ.prototype={
$0(){var w=this.b
w=w instanceof C.Ja?w.a:y.Y
return this.a.Q=w},
$S:0}
C.csR.prototype={
$0(){return this.a.z=null},
$S:0}
C.csM.prototype={
$0(){return this.a.w=!0},
$S:0}
C.csN.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.csL(w))},
$S:12}
C.csL.prototype={
$0(){return this.a.w=!1},
$S:0}
C.csE.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=r.gf_()
q=q==null?s:q.a
w=this.b
v=q===w
u=v&&r.r
q=A.c1(B.ao,s,s,s,s,B.f,s,Ao.wh,s,s,new A.bj(A.q(14),B.A),s,s,s)
t=A.an(u?B.nM:B.du,s,s,s,s,s)
return new A.aa(1/0,s,K.de(t,D.fdS,A.d(u?"Pausar \xe1udio":"Ouvir resumo",s,s,s,s,s,s,s,s,s),new C.csD(v,r,w,this.c),q),s)},
$S:530}
C.csD.prototype={
$0(){var w=0,v=A.m(x.H),u,t=this,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=t.a?3:4
break
case 3:w=5
return A.b(t.b.ks(),$async$$0)
case 5:w=1
break
case 4:s=t.d
w=6
return A.b(t.b.kH(A.a([BR.p1(null,null,null,B.ao,BS.fi,null,null,!1,null,null,BI.eN,t.c,!1,!0,null,null,null,s.b+" \xb7 "+s.c,B.em,s.gaq(),B.el,null,A.lk(s.x))],x.gU)),$async$$0)
case 6:case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:2}
C.csV.prototype={
$0(){return this.b.a65(this.a.a)},
$S:0}
C.csT.prototype={
$0(){var w=this.b==="Cornell"?D.tA:D.tB
return this.a.CA(w)},
$S:0}
C.csU.prototype={
$0(){var w=this.a
w.l(new C.csS(w))
w.vC()},
$S:0}
C.csS.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
C.ct_.prototype={
$1(d){var w=d.c
return w!=null&&w.length!==0},
$S:302}
C.ct0.prototype={
$1(d){return d.a===this.a.e},
$S:302}
C.ct1.prototype={
$1(d){return d.a===this.a},
$S:302}
C.ct2.prototype={
$0(){var w=this.b
return w.l(new C.csZ(this.a,w))},
$S:0}
C.csZ.prototype={
$0(){return this.b.e=this.a.a},
$S:0}
C.ct3.prototype={
$3(d,e,f){var w=null,v=A.q(16),u=A.ai(B.d1,1),t=A.ai(B.ao,1),s=x.p
return A.v(w,A.w(A.a([A.G(A.a([A.v(w,A.aQ(A.d(""+d,w,w,w,w,w,AW.axM,w,w,w),w,w,w),B.h,w,w,new A.t(w,w,t,w,w,w,B.ag),w,28,w,w,w,w,w,28),B.N,A.d(e,w,w,w,w,w,D.e1i,w,w,w)],s),B.i,w,B.d,B.e,0,w),B.z,f],s),B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.t(w,w,u,v,w,w,B.l),w,w,w,B.cm,B.ac,w,w,w)},
$S:1676}
C.ct5.prototype={
$1(d){var w=null
return A.d(d,w,w,w,w,w,A.ae(w,w,B.eH,w,w,w,w,w,w,w,w,14*this.a.f,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w)},
$S:121}
C.ct4.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([],n)
for(w=d.length,v=this.a,u=0;u<d.length;d.length===w||(0,A.K)(d),++u){t=d[u]
s=new A.ao(12,12)
r=new A.av(B.d1,1,B.B,-1)
q=14*v.f
p=A.d(t.a,o,o,o,o,o,new A.u(!0,A0.es,o,o,o,o,q,B.q,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o)
B.c.v(m,A.a([A.v(o,A.w(A.a([p,B.aa,A.d(t.b,o,o,o,o,o,new A.u(!0,B.a6,o,o,o,o,q,o,o,o,o,o,1.6,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o)],n),B.n,o,B.d,B.e,0,B.j),B.h,o,o,new A.t(o,o,new A.br(r,r,r,r),new A.aB(s,s,s,s),o,o,B.l),o,o,o,o,B.be,o,o,1/0),B.z],n))}return A.w(m,B.i,o,B.d,B.e,0,B.j)},
$S:z+22}
C.csB.prototype={
$1(d){var w,v=A.V("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
v=A.a4(d,v,"")
w=A.V("\\[([^\\]]+)\\]\\([^)]*\\)",!0,!1,!1,!1)
v=A.a4(v,w,"$1")
w=A.V("[*_`>]",!0,!1,!1,!1)
return B.b.p(A.a4(v,w,""))},
$S:6}
C.csC.prototype={
$1(d){return this.a.push(new A.W(B.b.p(d),new A.eB("")))},
$S:3}
C.ct6.prototype={
$1(d){return d.a},
$S:1677}
C.csY.prototype={
$2$cabecalho(d,e){var w=null,v=e?12:13.5,u=this.a.f,t=e?A_.qC:B.eH
return new A.B(B.be,A.d(d,w,w,w,w,w,A.ae(w,w,t,w,w,w,w,w,w,w,w,v*u,w,w,B.q,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w),w)},
$1(d){return this.$2$cabecalho(d,!1)},
$S:350}
C.csy.prototype={
$0(){var w=this.a
w.l(new C.csx(w))},
$S:0}
C.csx.prototype={
$0(){var w=this.a
return w.f=B.k.K(w.f-0.1,0.9,1.6)},
$S:0}
C.csz.prototype={
$0(){var w=this.a
w.l(new C.csw(w))},
$S:0}
C.csw.prototype={
$0(){var w=this.a
return w.f=B.k.K(w.f+0.1,0.9,1.6)},
$S:0}
C.csA.prototype={
$0(){var w=$.t0(),v=this.a,u=v.aOE()
return w.hF(0,X.tN(null,null,v.a.c.gaq(),u))},
$S:0}
C.cEX.prototype={
$0(){var w=this.a
return w.l(new C.cEW(w))},
$S:0}
C.cEW.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
C.c_X.prototype={
$2(d,e){var w=null
if(d.length!==0)this.a.push(A.bD(w,w,w,w,w,w,w,w,w,e,d))},
$S:1678}
C.c_Z.prototype={
$2(d,e){var w=null,v=e.b
v=isFinite(v)?v:A.ad(d,B.Y,x.w).w.a.a-40
return A.dR(A.q(16),A.i0(this.a,B.v,B.m.K(B.k.a6(v*A.ad(d,B.fc,x.w).w.b),320,1600),new C.c_Y(),B.b3,!1,w,w,w,w,this.b.b[1],B.cl,v),B.a1,w)},
$S:1679}
C.c_Y.prototype={
$3(d,e,f){return B.ba},
$S:70}
C.c0_.prototype={
$1(d){return B.b.p(d)},
$S:6}
C.c00.prototype={
$1(d){var w=A.V("^:?-{3,}:?$",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
C.c01.prototype={
$2(d,e){var w=J.Q(e)
return w.gD(e)>d?w.gD(e):d},
$S:390}
C.c02.prototype={
$1(d){return J.E(d.a,D.aAd)},
$S:662}
C.c03.prototype={
$2(d,e){var w=this,v=null,u=w.c,t=A.d(w.b,v,v,v,v,v,u.pM(B.ao,B.q),v,v,v)
if(e.b>=600)return A.G(A.a([new A.aa(170,v,t,v),B.U,A.a1(A.eQ(A.bD(w.a.Dp(w.d,u),v,v,v,v,v,v,v,v,v,v),v,v,v,v,v),1)],x.p),B.n,v,B.d,B.e,0,v)
return A.w(A.a([t,B.cu,A.eQ(A.bD(w.a.Dp(w.d,u),v,v,v,v,v,v,v,v,v,v),v,v,v,v,v)],x.p),B.n,v,B.d,B.e,0,B.j)},
$S:139}
C.dFJ.prototype={
$2(d,e){return d+e.b},
$S:z+24}
C.dFK.prototype={
$2(d,e){return d+e.c.length},
$S:z+16}
C.dFg.prototype={
$1(d){return J.cL(d,x.N,x.z)},
$S:45}
C.dEW.prototype={
$1(d){return AC.FV},
$S:z+13}
C.dEX.prototype={
$1(d){return B.r},
$S:1680}
C.dEY.prototype={
$0(){var w,v,u=this.a,t=u.f=this.b
if(J.bB(u.d)){u.a.toString
w=J.c_(t)}else w=!1
if(w){w=A.a([],x.x)
for(t=J.af(t);t.t();){v=t.gC(t)
w.push(new C.lp(v.a,v.b))}u.d=w
u.ch=u.Q=!1}},
$S:0}
C.dEZ.prototype={
$0(){var w=this,v=w.a
v.r=w.b
v.w=w.c
v.y=w.d
v.go=w.e},
$S:0}
C.dFs.prototype={
$0(){var w=this,v=w.a
v.r=w.b
v.w=w.c
v.y=w.d
v.go=w.e},
$S:0}
C.dF3.prototype={
$1(d){return d.b.b},
$S:z+4}
C.dF4.prototype={
$1(d){return C.Al(d.a)},
$S:z+6}
C.dF5.prototype={
$1(d){var w=d.a
return w.length===0?C.Dl(d):w},
$S:z+12}
C.dFb.prototype={
$1(d){return d.b.c},
$S:z+4}
C.dFc.prototype={
$1(d){return C.Al(d.a)},
$S:z+6}
C.dFd.prototype={
$1(d){var w=d.a
return w.length===0?C.Dl(d):w},
$S:z+12}
C.dFa.prototype={
$1(d){return E.dF(d.b)===this.a&&E.dF(d.c)===this.b},
$S:z+1}
C.dF1.prototype={
$1(d){return E.dF(d.b)===this.a},
$S:z+1}
C.dF2.prototype={
$1(d){return E.dF(d.b)===this.a&&E.dF(d.c)===this.b},
$S:z+1}
C.dEQ.prototype={
$1(d){return d!=null&&B.b.p(d).length!==0},
$S:173}
C.dFI.prototype={
$0(){var w,v,u=this.a,t=u.a,s=t.at,r=t.ax
t=r==null?t.as:r
r=u.x.length
w=r===1
v=w?"":"s"
w=w?"":"s"
u.ay="0 resumos exatos do artigo "+A.n(s)+" de "+A.n(t)+". "+r+" resultado"+v+" relacionado"+w+" abaixo."},
$S:0}
C.dES.prototype={
$0(){var w=this.a
w.d=this.b
w.Q=!1},
$S:0}
C.dET.prototype={
$0(){var w=this.a
w.d=this.b
w.ch=w.Q=!1},
$S:0}
C.dEU.prototype={
$1(d){return d.aJ()},
$S:z+17}
C.dEV.prototype={
$0(){var w=this.a
w.Q=!1
w.ch=J.bB(w.d)
J.c_(w.d)},
$S:0}
C.dEk.prototype={
$0(){var w=this.a
w.z=this.b
w.e=D.adg
w.cx=""
w.fy="todos"
w.Q=!0
w.ch=!1},
$S:0}
C.dEl.prototype={
$0(){var w,v,u,t,s=this.a,r=this.b
if(r==null){r=A.a([],x.b)
for(w=this.c.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.K)(w),++u){t=w[u]
r.push(new E.lb(t.a,null,t.b))}}s.e=r
s.Q=!1},
$S:0}
C.dEm.prototype={
$0(){var w=this.a
w.e=this.b
w.ch=w.Q=!1},
$S:0}
C.dEn.prototype={
$1(d){return d.aJ()},
$S:z+18}
C.dEo.prototype={
$0(){var w=this.a
w.Q=!1
w.ch=J.bB(w.e)
J.c_(w.e)},
$S:0}
C.dFe.prototype={
$0(){var w=this.a
w.z=null
w.cx=""
w.fy="todos"
w.x=D.FZ
w.Q=w.ch=!1},
$S:0}
C.dEM.prototype={
$0(){return this.a.cx=this.b},
$S:0}
C.dEN.prototype={
$0(){var w=this.a
w.x=D.FZ
w.as=!1},
$S:0}
C.dEO.prototype={
$0(){return this.a.as=!0},
$S:0}
C.dEP.prototype={
$0(){this.a.I9(this.b)},
$S:0}
C.dF7.prototype={
$1(d){return d.b==null&&d.c==null&&E.dF(d.a)===E.dF(this.a.a)},
$S:z+7}
C.dF8.prototype={
$0(){var w=this.a
w.x=this.b
w.as=!1},
$S:0}
C.dF9.prototype={
$0(){var w=A.I(this.b,x.g),v=w
J.e0(v,this.c)
v=v
return this.a.x=A.bV(v,0,A.cv(100,"count",x.S),A.a3(v).c).bx(0)},
$S:0}
C.dEJ.prototype={
$1(d){var w=this.b,v=this.c,u=this.a
return new C.TW(w,v,u.a.d,new C.dEI(u,w,v),null)},
$S:z+19}
C.dEI.prototype={
$0(){var w=0,v=A.m(x.Z),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$$0=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:t=4
l=r.a
l.a.toString
k=r.b
j=r.c
w=7
return A.b(E.b74(k,j),$async$$0)
case 7:q=a1
if(J.bB(q)){l=A.aX("Subtemas vazios.")
throw A.y(l)}i=J.bI(q,new C.dEH(),x.P)
i=A.I(i,i.$ti.i("at.E"))
w=8
return A.b(l.Do("resumos_subtemas_cache_v1:"+k+"::"+j,i),$async$$0)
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
return A.b(l.IR("resumos_subtemas_cache_v1:"+k+"::"+j,E.eel(),x.A),$async$$0)
case 9:g=a1
p=g
if(p!=null){u=p
w=1
break}l.a.toString
f=C.fde(l.f,k,j)
o=f
if(o!=null){n=A.a([],x.Q)
for(m=0;m<o.c.length;++m){l=o.c[m]
i=o.c[m]
e=A.ba(o.c[m].c,null)
if(e==null)e=m+1
J.b6(n,new E.hU(l.a,k,j,i.b,e,null,null,null,null,null))}u=n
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
C.dEH.prototype={
$1(d){return d.aJ()},
$S:z+21}
C.dEF.prototype={
$1(d){return new C.a2r(this.a,null)},
$S:z+45}
C.dEG.prototype={
$1(d){return new C.a2s(this.a,null)},
$S:z+23}
C.dED.prototype={
$3(d,e,f){var w=this,v=null,u=w.b?B.v:B.aY
return new A.bL(u,v,v,new C.abj(w.c,v,new C.dEC(d),w.a.a.d,w.d,v),v)},
$C:"$3",
$R:3,
$S:304}
C.dEC.prototype={
$0(){return A.ag(this.a,!1).cf()},
$S:0}
C.dEE.prototype={
$4(d,e,f,g){var w=x.dJ
return A.hj(g,new A.aY(A.ds(AJ.MA,e,null),new A.aM(B.hX,B.G,w),w.i("aY<bt.T>")),null,!0)},
$S:108}
C.dFr.prototype={
$0(){return Bh.oO(this.b,this.a.a.c)},
$S:0}
C.dFo.prototype={
$0(){return this.a.aeB("favoritos")},
$S:0}
C.dFp.prototype={
$0(){return this.a.aeB("recentes")},
$S:0}
C.dFq.prototype={
$0(){return this.a.aeB("concluidos")},
$S:0}
C.dEr.prototype={
$1(d){var w,v=this.c,u=this.a,t=u.c,s=u.b
u=u.a
w=this.b
return C.eaV(v,!0,new C.dEq(w,v),C.kk(w.a.d).a,s,u,t)},
$S:z+3}
C.dEq.prototype={
$3(d,e,f){var w=this.a
return w.bGd(this.b,new C.dEp(w,d,f),e)},
$C:"$3",
$R:3,
$S:141}
C.dEp.prototype={
$1(d){return this.b07(d)},
b07(d){var w=0,v=A.m(x.H),u,t=this
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=E.iR(J.r(d,"tema")).length===0?3:4
break
case 3:A.ag(t.b,!1).cf()
w=5
return A.b(t.a.BO(d),$async$$1)
case 5:w=1
break
case 4:w=6
return A.b(t.a.BO(d),$async$$1)
case 6:t.c.$0()
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:1681}
C.dEB.prototype={
$1(d){var w=this.a,v=w.a.d,u=C.Dr(v)
return C.eaV("estatisticas",!1,new C.dEA(w),C.kk(v).a,"Estat\xedsticas do acervo e deste m\xe9todo ("+u+").",B.f7,"Estat\xedsticas")},
$S:z+3}
C.dEA.prototype={
$3(d,e,f){var w=null,v=this.a,u=x.p,t=A.G(A.a([v.akf(B.aV,v.gaP2(),"Resumos"),B.ae,v.akf(D.brF,J.am(v.d),"\xc1reas"),B.ae,v.akf(BD.jC,v.gbWP(),"Temas")],u),B.i,w,B.d,B.e,0,w),s=C.Dr(v.a.d),r=J.bN(J.hJ(v.gzd()),new C.dEy())
r=r.gD(r)
v=J.bN(J.hJ(v.gzd()),new C.dEz())
return A.w(A.a([t,B.a8,A.d("Neste m\xe9todo ("+s+"): "+r+" conclu\xeddos, "+v.gD(v)+" favoritos.",D.fix,w,w,w,w,B.iE,w,w,w),B.a8,A.v(w,D.egC,B.h,w,w,new A.t(B.f.j(0.04),w,w,A.q(16),w,w,B.l),w,w,w,w,B.b7,w,w,w)],u),B.i,w,B.d,B.e,0,B.j)},
$C:"$3",
$R:3,
$S:433}
C.dEy.prototype={
$1(d){return d.b},
$S:z+10}
C.dEz.prototype={
$1(d){return d.c},
$S:z+10}
C.dEx.prototype={
$1(d){var w=this.a,v=w.a.d,u=C.Dr(v)
return C.eaV("em-alta",!0,new C.dEv(w),C.kk(v).a,"Resumos em alta neste m\xe9todo ("+u+"), das aberturas reais dos alunos.",B.dX,"Em Alta")},
$S:z+3}
C.dEv.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p=null,o=E.dF(e),n=new C.dEw(o),m=A.a([],x.L)
for(w=0;w<8;++w){v=D.c5o[w]
if(n.$1(v.a+" "+v.b))m.push(v)}u=this.a
t=x.p
s=A.a([A.uQ(new C.dEt(u,n,o,f),u.id,x.D),B.z],t)
for(r=m.length,w=0;q=m.length,w<q;m.length===r||(0,A.K)(m),++w){v=m[w]
B.c.v(s,A.a([new I.nB(v.a,v.b,B.ar,!0,!1,p,new C.dEu(u,d,v),p,p,"Abrir",B.dX,p,p,p,56,p),Z.f9],t))}if(q===0&&o.length!==0)s.push(D.eie)
return A.w(s,B.as,p,B.d,B.e,0,B.j)},
$C:"$3",
$R:3,
$S:433}
C.dEw.prototype={
$1(d){var w=this.a
return w.length===0||B.b.k(E.dF(d),w)},
$S:1}
C.dEt.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="chave",i=e.b
if(i==null)i=T.bc
w=A.a([],x.eQ)
for(v=J.af(i),u=l.b;v.t();){t=v.gC(v)
s=J.Q(t)
r=s.h(t,j)
r=r==null?k:B.b.p(J.a_(r))
if(C.Al(r==null?"":r)!=null){r=s.h(t,j)
r=r==null?k:B.b.p(J.a_(r))
r=C.Al(r==null?"":r)
q=r.d
r=q==null||q.length===0?r.c:q
q=s.h(t,j)
q=q==null?k:B.b.p(J.a_(q))
if(u.$1(r+" "+C.Al(q==null?"":q).b)){s=s.h(t,j)
s=s==null?k:B.b.p(J.a_(s))
s=C.Al(s==null?"":s)
s.toString
w.push(new A.W(t,s))}}}if(e.a!==B.p4)return D.b9S
if(w.length===0)return A.d(l.c.length!==0?"Nenhum resumo em alta com esse nome.":"Ainda sem aberturas registradas em "+C.Dr(l.a.a.d)+". Para come\xe7ar, disciplinas fundamentais:",D.fms,k,k,k,k,Y.fa,k,k,k)
v=l.a
u=x.p
t=A.a([A.d("Mais abertos em "+C.Dr(v.a.d)+":",k,k,k,k,k,Y.fa,k,k,k),B.z],u)
for(w=A.bV(w,0,A.cv(10,"count",x.S),x.dI),s=w.$ti,w=new A.b9(w,w.gD(0),s.i("b9<at.E>")),r=l.d,q=x.O,s=s.i("at.E");w.t();){p={}
o=w.d
if(o==null)o=s.a(o)
p.a=null
n=o.a
m=p.a=o.b
o=m.d
if(o==null||o.length===0)o=m.c
B.c.v(t,A.a([new I.nB(o,m.b+" \xb7 "+A.n(J.r(n,"aberturas"))+" aberturas",B.ar,!0,!1,k,new C.dEs(p,v,r),k,k,"Abrir",B.dX,k,new A.z("resumos-em-alta-"+m.a,q),k,56,k),Z.f9],u))}t.push(B.ai)
t.push(D.eoE)
return A.w(t,B.as,k,B.d,B.e,0,B.j)},
$S:1683}
C.dEs.prototype={
$0(){var w=0,v=A.m(x.H),u=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.b.ZN(u.a.a),$async$$0)
case 2:u.c.$0()
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:2}
C.dEu.prototype={
$0(){A.ag(this.b,!1).cf()
this.a.pr(this.c.a)},
$S:0}
C.dFf.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
C.dF6.prototype={
$0(){var w=this.b,v=this.a
return w==null?v.pr(this.c):v.BO(w)},
$S:0}
C.dEL.prototype={
$1(d){var w=this.a
return w.l(new C.dEK(w,d))},
$S:3}
C.dEK.prototype={
$0(){return this.a.fx=this.b},
$S:0}
C.dFh.prototype={
$0(){return this.a.a.y.$1(this.b.a)},
$S:0}
C.dFj.prototype={
$0(){return this.a.a.y.$1("S\xfamulas")},
$S:0}
C.dFB.prototype={
$1(d){return this.a.a.y.$1(d.a)},
$S:275}
C.dFC.prototype={
$0(){var w=this.a
return By.An(w.galN(),w.gaEg())},
$S:0}
C.dFz.prototype={
$1(d){var w=J.r(this.a.gzd(),C.Dl(d))
return(w==null?null:w.b)===!0},
$S:z+1}
C.dFA.prototype={
$1(d){var w=null,v=this.a,u=this.b,t=J.r(v.gzd(),C.Dl(u)),s=A.n(u.e),r=u.gaq(),q=C.kk(v.a.d),p=t==null,o=p?w:t.b
p=(p?w:t.c)===!0?D.dO7:w
return I.p9(56,w,new A.z("conceituais-cp-artigo-"+s,x.O),o===!0,q.a,!0,w,B.aV,w,new C.dFy(v,u),w,"Abrir","Art. "+s+"\xba \xb7 C\xf3digo Penal",r,p)},
$S:z+9}
C.dFy.prototype={
$0(){return this.a.ZN(this.b)},
$S:0}
C.dFx.prototype={
$2(d,e){return B.U},
$S:11}
C.dFw.prototype={
$2(d,e){var w=this.a
return w.blU(J.r(w.d,e))},
$S:27}
C.dFn.prototype={
$1(d){var w=this.a,v=E.vT(w.gaP2()),u=J.am(w.d)
return w.bvF(d,C.kk(w.a.d).a,A.d9(new C.dFm(w)),Bn.yZ,v+" t\xf3picos em "+u+" mat\xe9rias","\xc1reas do Direito")},
$S:24}
C.dFm.prototype={
$2(d,e){var w=e.b>=768?2:1,v=this.a
return A.ol(null,B.E,new A.kX(w,12,12,1,78),new C.dFl(v,d),J.am(v.d),D.fdA,null,B.d6,!0)},
$S:152}
C.dFl.prototype={
$2(d,e){var w=this.a
return w.bmN(J.r(w.d,e),e,new C.dFk(w,this.b,e))},
$S:27}
C.dFk.prototype={
$0(){A.ag(this.b,!1).aK(null)
var w=this.a
w.pr(J.r(w.d,this.c).a)},
$S:0}
C.dER.prototype={
$0(){return this.a.pr(this.b.a)},
$S:0}
C.dFi.prototype={
$1(d){return E.iR(J.r(d,"id"))},
$S:76}
C.dF_.prototype={
$0(){var w=this.b.$1(this.c)
return w},
$S:0}
C.dFv.prototype={
$1(d){var w,v,u,t,s,r=null,q=this.a,p=J.dr(q.gzd()),o=this.b,n=p.aO(p,new C.dFt(o))
p=o.gaq()
if(o.c!=null)w="T\xf3pico"
else w=o.b!=null?"Tema":"Mat\xe9ria"
v=o.a
u=o.b
u=u==null?"":" \xb7 "+u
t=q.a.d
s=C.Dr(t)
return I.p9(56,r,r,n,C.kk(t).a,!0,r,B.aV,r,new C.dFu(q,o),r,"Abrir",w+" \xb7 "+v+u+" \xb7 "+s,p,A.G(A.a([A.dR(A.q(8),new A.aa(34,44,new C.GV(v,r),r),B.a1,r),B.N,D.B8,W.pu],x.p),B.i,r,B.d,B.F,0,r))},
$S:z+9}
C.dFt.prototype={
$1(d){var w,v
if(d.b.b){w=C.Al(d.a)
w=w==null?null:w.a
v=this.a.d
w=w===v&&v.length!==0}else w=!1
return w},
$S:z+4}
C.dFu.prototype={
$0(){return this.a.BP(this.b)},
$S:0}
C.dFE.prototype={
$1(d){var w=this,v=w.b
if(v.length!==0&&!B.b.k(C.ex3(d.a),v))return!1
v=w.a
switch(v.ga1J()){case"concluidos":v=v.aBM(w.c,d.a)>0
break
case"favoritos":v=v.aDJ(w.c,d.a)>0
break
default:v=!0
break}return v},
$S:z+27}
C.dFF.prototype={
$2(d,e){return d+e.c},
$S:z+28}
C.dFG.prototype={
$1(d){var w=this.a
return w.l(new C.dFD(w,d))},
$S:3}
C.dFD.prototype={
$0(){return this.a.fy=this.b},
$S:0}
C.dFH.prototype={
$0(){return this.a.pr(this.b)},
$S:0}
C.dF0.prototype={
$0(){return this.a.JE(this.b.a,this.c)},
$S:0}
C.e0k.prototype={
$2(d,e){var w=e.c
return d+new A.X(w,new C.e0j(),A.a3(w).i("X<1>")).gD(0)},
$S:z+38}
C.e0j.prototype={
$1(d){return d.gaZv()},
$S:z+30}
C.dOL.prototype={
$0(){var w=0,v=A.m(x.M),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
n=q.a
m=A.avU()
n=m==null?new A.AI(A.a([],x.eO)):m
w=7
return A.b(n.a5d("GET",A.di("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/resumos/materias/"+C.eyu(q.b)+".json",0,null),null).aB(0,B.ln),$async$$0)
case 7:p=e
if(p.b<200||p.b>=300){u=null
r=[1]
w=5
break}o=C.f7R(B.R.bw(0,B.aZ.cv(0,p.w),null))
if(o==null){u=null
r=[1]
w=5
break}$.a4U.n(0,q.c,new A.W(new A.aD(Date.now(),0,!1),o))
for(n=A.N($.a4U).i("bo<1>");$.a4U.a>2;){l=new A.bo($.a4U,n).gT(0)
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
$.dSM.H(0,q.c)
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+31}
C.bLR.prototype={
$0(){return C.b7f(this.a,D.aaF,"C\xf3digo Penal","Resumos Cornell - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bLS.prototype={
$0(){return A.ag(this.a,!1).al(A.bm(new C.bLQ(this.b),null,x.H))},
$S:0}
C.bLQ.prototype={
$1(d){return new C.J1(this.a,"C\xf3digo Penal",null)},
$S:z+32}
C.ckN.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.ckO.prototype={
$0(){var w=this.a
return w.l(new C.ckM(w))},
$S:0}
C.ckM.prototype={
$0(){var w=this.a
w.d=!w.d
w.e.a9(0)},
$S:0}
C.ckP.prototype={
$0(){var w=this.c,v=A.a([w],x.n),u=this.a,t=u.a.d
w=w.ged()
return C.b7f(this.b,v,u.a.d,"Resumo Cornell - "+t+" - "+w+".pdf")},
$S:0}
C.ckL.prototype={
$0(){var w=this.a
return w.l(new C.ckK(w,this.b))},
$S:0}
C.ckK.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.e_m.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.f12(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.K)(w),++s,t=!1){r=w[s]
u.push(new A.pB([r,e,f,g,h,t?i:0]))}},
$S:288}
C.e_n.prototype={
$1(d){return""+d+" 0 R"},
$S:34}
C.e_o.prototype={
$1(d){return this.a.E(0,B.fy.bL(d))},
$S:3}
C.bLU.prototype={
$0(){return C.b7g(this.a,D.abd,"C\xf3digo Penal","Resumos Feynman - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bLV.prototype={
$0(){return A.ag(this.a,!1).al(A.bm(new C.bLT(this.b),null,x.H))},
$S:0}
C.bLT.prototype={
$1(d){return new C.J3(this.a,"C\xf3digo Penal",null)},
$S:z+33}
C.cln.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.clo.prototype={
$0(){var w=this.a
return w.l(new C.clm(w))},
$S:0}
C.clm.prototype={
$0(){var w=this.a
w.d=!w.d
w.e.a9(0)},
$S:0}
C.clp.prototype={
$0(){var w=this.c,v=A.a([w],x.o),u=this.a,t=u.a.d
w=w.ged()
return C.b7g(this.b,v,u.a.d,"Resumo Feynman - "+t+" - "+w+".pdf")},
$S:0}
C.cll.prototype={
$0(){var w=this.a
return w.l(new C.clk(w,this.b))},
$S:0}
C.clk.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.clj.prototype={
$0(){var w=this.a
return w.l(new C.cli(w,this.b))},
$S:0}
C.cli.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.e_p.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.f11(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.K)(w),++s,t=!1){r=w[s]
u.push(new A.pB([r,e,f,g,h,t?i:0]))}},
$S:288}
C.e_q.prototype={
$1(d){return""+d+" 0 R"},
$S:34}
C.e_r.prototype={
$1(d){return this.a.E(0,B.fy.bL(d))},
$S:3}
C.bLX.prototype={
$0(){return C.b7h(this.a,D.PY,"C\xf3digo Penal","Resumos Fluxograma - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bLY.prototype={
$0(){return A.ag(this.a,!1).al(A.bm(new C.bLW(this.b),null,x.H))},
$S:0}
C.bLW.prototype={
$1(d){return new C.Es(this.a,"C\xf3digo Penal",null)},
$S:z+8}
C.clw.prototype={
$1(d){var w={}
w.a=""
return new A.lC(new C.clv(w),null)},
$S:80}
C.clv.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=x.bV,k=A.I(new A.X(D.PY,new C.clr(B.b.p(m.a).toLowerCase()),l),l.i("M.E"))
m=A.d3(n,B.t,!0,n,!0,B.u,n,A.d5(),n,n,n,n,n,n,2,D.bCk,B.E,!0,n,n,!0,n,!1,n,B.aT,n,n,n,D.fgi,n,n,n,n,n,1,n,n,!1,"\u2022",n,new C.cls(m,e),n,n,n,!1,n,n,!1,n,!0,n,B.an,n,n,n,n,n,n,n,n,n,n,n,B.bu,!0,B.ah,n,B.b1,n,n,n,n)
l=x.p
w=A.a([],l)
for(v=k.length,u=x.O,t=0;s=k.length,t<s;k.length===v||(0,A.K)(k),++t){r=k[t]
s=""+r.a
q=A.d(s,n,n,n,n,n,Ay.bY,n,n,n)
p=A.d(r.b,n,n,n,n,n,B.bu,n,n,n)
o=r.x
w.push(A.ix(!1,n,n,n,!0,n,n,n,!0,n,new A.z("fluxograma-cp-busca-artigo-"+s,u),new Bj.uv(q,B.dQ,n,n,n,n),n,n,n,n,new C.clt(d,r),!1,n,n,n,n,n,A.d("Codigo Penal, "+(o==null?"Art. "+s+"\xba":o),n,n,n,n,n,Ae.oi,n,n,n),n,p,n,n))}if(s===0)w.push(D.dlU)
m=A.w(A.a([m,B.z,new A.bS(1,B.aq,A.bw(!0,n,w,n,n,n,n,n,B.C,!0),n)],l),B.i,n,B.d,B.F,0,B.j)
return Ac.mM(A.a([A.du(D.eqZ,n,n,n,new C.clu(d),n,n)],l),B.y,new A.aa(420,n,m,n),n,n,D.eta)},
$S:z+35}
C.clr.prototype={
$1(d){var w=this.a
return w.length===0||B.b.k(d.b.toLowerCase(),w)||B.b.k(""+d.a,w)||B.b.k(d.ged().toLowerCase(),w)},
$S:z+36}
C.cls.prototype={
$1(d){return this.b.$1(new C.clq(this.a,d))},
$S:3}
C.clq.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.clt.prototype={
$0(){return A.ag(this.a,!1).aK(this.b)},
$S:0}
C.clu.prototype={
$0(){return A.ag(this.a,!1).cf()},
$S:0}
C.clx.prototype={
$1(d){return new C.Es(this.a,"C\xf3digo Penal",null)},
$S:z+8}
C.clz.prototype={
$0(){var w,v,u=this.a,t=this.b
u.f.push(t)
w=this.c
v=t?w.d:w.e
if(v!=null)u.e=v
else{t=u.d
if(t<u.a.c.e.length-1)u.d=t+1}},
$S:0}
C.cly.prototype={
$0(){var w=this.a
w.d=0
w.e=null
B.c.a9(w.f)},
$S:0}
C.clA.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.clB.prototype={
$0(){var w=this.c,v=A.a([w],x.F),u=this.a,t=u.a.d
w=w.ged()
return C.b7h(this.b,v,u.a.d,"Resumo Fluxograma - "+t+" - "+w+".pdf")},
$S:0}
C.clC.prototype={
$0(){return this.a.aLA(!0)},
$S:0}
C.clD.prototype={
$0(){return this.a.aLA(!1)},
$S:0}
C.clE.prototype={
$0(){var w=this.b.e[this.c],v=this.a,u=x.p
return A.w(A.a([v.aA5(w.a,!0),B.M,A.G(A.a([A.a1(v.aLz("SIM",w.b,w.d,B.dQ),1),B.ae,A.a1(v.aLz("N\xc3O",w.c,w.e,B.d0),1)],u),B.n,null,B.d,B.e,0,null)],u),B.n,null,B.d,B.e,0,B.j)},
$S:1685}
C.e_s.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.f10(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.K)(w),++s,t=!1){r=w[s]
u.push(new A.pB([r,e,f,g,h,t?i:0]))}},
$S:288}
C.e_t.prototype={
$1(d){return""+d+" 0 R"},
$S:34}
C.e_u.prototype={
$1(d){return this.a.E(0,B.fy.bL(d))},
$S:3}
C.dS3.prototype={
$1(d){return B.b.p(B.b.cF(d,A.V("^[-\u2022*]\\s*",!0,!1,!1,!1),""))},
$S:6}
C.dS4.prototype={
$1(d){return d.length!==0},
$S:1}
C.bJU.prototype={
$1(d){var w
if(A.hH(d))return d
w=C.vQ(d).toLowerCase()
if(w==="false"||w==="f"||w==="0"||w==="nao"||w==="n\xe3o")return!1
return!0},
$S:19}
C.bJV.prototype={
$1(d){return d.length!==0},
$S:1}
C.bJW.prototype={
$1(d){return C.vQ(d).length===0?null:C.vQ(d)},
$S:229}
C.bJX.prototype={
$2(d,e){var w=A.a3(e).i("X<1>"),v=A.I(new A.X(e,new C.bJY(),w),w.i("M.E"))
if(v.length!==0)this.a.push(new A.W(d,v))},
$S:1686}
C.bJY.prototype={
$1(d){return B.b.p(d).length!==0},
$S:1}
C.bJZ.prototype={
$1(d){return d.length!==0},
$S:1}
C.bK_.prototype={
$1(d){return d.b[0].toUpperCase()},
$S:14}
C.bPr.prototype={
$1(d){return C.bJT(d,!1)},
$S:z+37}
C.bPs.prototype={
$1(d){return d.c.length!==0},
$S:z+5}
C.bPq.prototype={
$1(d){return C.bJT(J.cL(d,x.N,x.z),!1)},
$S:z+39}
C.cML.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cMQ.prototype={
$0(){var w=this.a
return w.l(new C.cMP(w,this.b))},
$S:0}
C.cMP.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cMR.prototype={
$1(d){var w=this.a
return w.l(new C.cMO(w,d))},
$S:3}
C.cMO.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cMS.prototype={
$0(){return A.ag(this.b,!1).al(A.bm(new C.cMN(this.a,this.c),null,x.H))},
$S:0}
C.cMN.prototype={
$1(d){var w=this.a,v=w.gak_()
w.a.toString
return new C.RY(this.b,v,new C.bPp(),null)},
$S:z+40}
C.cMT.prototype={
$0(){var w=this.a
return w.l(new C.cMM(w))},
$S:0}
C.cMM.prototype={
$0(){return this.a.e=!0},
$S:0}
C.cW8.prototype={
$1(d){return d.w},
$S:z+5}
C.cW4.prototype={
$0(){var w=this.a
w.e=!0
w.f=null},
$S:0}
C.cW5.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.cW6.prototype={
$0(){var w=this.a
w.e=!1
w.f=this.b.a},
$S:0}
C.cW7.prototype={
$0(){var w=this.a
w.e=!1
w.f=y.y},
$S:0}
C.cW3.prototype={
$1(d){var w=this.a,v=w.a
return new C.Se(v.c,C.k_(v.d),this.b,w.gaLB(),null)},
$S:z+41}
C.cWb.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.cWc.prototype={
$1(d){var w=this.a
return w.l(new C.cWa(w,d))},
$S:3}
C.cWa.prototype={
$0(){var w=this.a
w.r=this.b
w.w=60},
$S:0}
C.cWd.prototype={
$0(){return this.a.T0(!0)},
$S:0}
C.cWe.prototype={
$0(){return this.a.ZA(this.b)},
$S:0}
C.cWf.prototype={
$0(){var w=this.a
return w.l(new C.cW9(w))},
$S:0}
C.cW9.prototype={
$0(){return this.a.w+=100},
$S:0}
C.deq.prototype={
$0(){var w=this.a
w.e=!0
w.f=null},
$S:0}
C.der.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.des.prototype={
$0(){var w=this.a
w.e=!1
w.f=this.b.a},
$S:0}
C.det.prototype={
$0(){var w=this.a
w.e=!1
w.f=y.W},
$S:0}
C.deu.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.bo2.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.bnY.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.bM0.prototype={
$0(){return C.a4Q(this.a,C.ewg(D.R5,"C\xf3digo Penal"),"Resumos SQ3R - Codigo Penal - Artigos 1 a 5.pdf","resumos_sq3r_cp_pdf")},
$S:0}
C.bM_.prototype={
$1(d){return A.ag(this.a,!1).al(A.bm(new C.bLZ(d),null,x.H))},
$S:26}
C.bLZ.prototype={
$1(d){return new C.Pl(D.R5[this.a-1],"C\xf3digo Penal",null)},
$S:z+42}
C.bLP.prototype={
$0(){return C.a4Q(this.a,C.ewf(D.PM,"C\xf3digo Penal"),"Resumos Tabelas Comparativas - Codigo Penal - Artigos 1 a 5.pdf","resumos_comparativas_cp_pdf")},
$S:0}
C.bLO.prototype={
$1(d){return A.ag(this.a,!1).al(A.bm(new C.bLN(d),null,x.H))},
$S:26}
C.bLN.prototype={
$1(d){return new C.Pi(D.PM[this.a-1],"C\xf3digo Penal",null)},
$S:z+43}
C.cMK.prototype={
$0(){return this.b.y.$1(this.a.a)},
$S:0}
C.bo3.prototype={
$0(){var w=this.a,v=w.c,u=A.a([v],x.B)
w=w.d
v=v.ged()
return C.a4Q(this.b,C.ewg(u,w),"Resumo SQ3R - "+w+" - "+v+".pdf","resumos_sq3r_cp_pdf")},
$S:0}
C.bnX.prototype={
$0(){var w=this.a,v=w.c,u=A.a([v],x.u)
w=w.d
v=v.ged()
return C.a4Q(this.b,C.ewf(u,w),"Resumo Tabelas Comparativas - "+w+" - "+v+".pdf","resumos_comparativas_cp_pdf")},
$S:0}
C.bnW.prototype={
$4$cabecalho$corTexto$fundo(d,e,f,g){var w=null,v=e?14:13.5
return A.v(w,A.d(d,w,w,w,w,w,A.ae(w,w,f==null?B.a5:f,w,w,w,w,w,w,w,w,v,w,w,B.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,g,w,w,w,w,w,w,B.be,w,w,1/0)},
$1(d){return this.$4$cabecalho$corTexto$fundo(d,!1,null,null)},
$2$cabecalho(d,e){return this.$4$cabecalho$corTexto$fundo(d,e,null,null)},
$3$cabecalho$fundo(d,e,f){return this.$4$cabecalho$corTexto$fundo(d,e,null,f)},
$2$fundo(d,e){return this.$4$cabecalho$corTexto$fundo(d,!1,null,e)},
$S:1687}
C.ckp.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.e_x.prototype={
$4$numerado(d,e,f,g){var w,v="0.93 0.99 1.00",u=this.a
u.kV(0,""+d+". "+e,12,!0,"0.08 0.37 0.45",v,16)
for(w=0;w<f.length;++w)u.kV(0,g?""+(w+1)+". "+f[w]:"- "+f[w],11,!1,"0.12 0.16 0.22",v,5)},
$3(d,e,f){return this.$4$numerado(d,e,f,!1)},
$S:1688}
C.dSR.prototype={
$1(d){return""+d+" 0 R"},
$S:34}
C.dSS.prototype={
$1(d){return this.a.E(0,B.fy.bL(d))},
$S:3}
C.bcW.prototype={
$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i,j){var w=null,v=d==null?B.f.j(0.28):d
return A.b5(w,!0,w,A.b4(!1,B.H,!0,w,A.aG(!1,w,!0,new A.aa(48,48,A.an(h,f,w,w,w,21),w),B.bb,!0,w,w,w,w,new A.z(e,x.O),w,w,w,w,w,w,i,w,w,w,w,w,w,w),B.h,g,12,w,w,new A.hA(0,new A.av(v,1,B.B,-1)),w,w,B.T),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,j,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,B.S,w)},
$6$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i){return this.$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(null,d,e,f,g,h,i)},
$S:1689}
C.bcX.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.a,o=p.c.f
if(o.length!==0){o=B.c.gde(o).at
o.toString
w=o>320}else w=!1
o=w?1:0
v=w?B.G:Ah.anQ
u=r.c
t=p.r
s=p.d
return A.bb(q,new A.dS(!w,A.qV(Bt.NX(A.w(A.a([u.$6$chave$corIcone$fundo$icone$onTap$rotulo(t+"-voltar-flutuante",B.f,Ah.Mf,Ah.a3X,new C.bcV(d),"Voltar"),B.Z,u.$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(s.j(0.45),t+"-pesquisar-flutuante",r.d,s,B.cW,p.e,"Pesquisar")],x.p),B.i,q,B.d,B.e,0,B.j),B.ax,Aa.dS,v),B.ad,Aa.dS,o),q),q,q,16,q,r.b,q)},
$S:180}
C.bcV.prototype={
$0(){return A.ag(this.a,!1).dd()},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u,t=a._static_2
w(C,"exK","eFu",44)
v(C.akU.prototype,"gbQE","SY",0)
var s
v(s=C.alK.prototype,"gbQB","Dm",0)
v(s,"gbgn","a_5",0)
v(s,"gbQG","a4V",0)
u(s=C.aqH.prototype,"gbQq","bQr",7)
v(s,"gbQF","Dn",0)
v(s,"gbus","but",2)
u(s,"gaLy","bQC",25)
v(s,"gbdW","bdX",2)
v(s,"gbdU","bdV",2)
v(s,"gbHL","bHM",2)
v(s=C.akL.prototype,"gbMM","a40",0)
v(s,"gbQI","bQJ",2)
t(C,"exM","f4H",29)
v(C.aq0.prototype,"gbQK","Dq",0)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.R,[C.UN,C.TW,C.abj,C.amS,C.CI,C.J1,C.J3,C.Es,C.af0,C.RY,C.Se])
w(A.Z,[C.b0Z,C.akU,C.alK,C.aVZ,C.aqH,C.aS5,C.aS8,C.akL,C.aZX,C.b0Q,C.aq0])
w(A.c3,[C.cXm,C.cXl,C.cXo,C.cXk,C.ccZ,C.cd_,C.co1,C.co2,C.co3,C.csG,C.csu,C.cst,C.csW,C.csX,C.csI,C.csJ,C.csK,C.csO,C.csP,C.csQ,C.csR,C.csM,C.csN,C.csL,C.csD,C.csV,C.csT,C.csU,C.csS,C.ct2,C.csZ,C.csy,C.csx,C.csz,C.csw,C.csA,C.cEX,C.cEW,C.dEY,C.dEZ,C.dFs,C.dFI,C.dES,C.dET,C.dEV,C.dEk,C.dEl,C.dEm,C.dEo,C.dFe,C.dEM,C.dEN,C.dEO,C.dEP,C.dF8,C.dF9,C.dEI,C.dEC,C.dFr,C.dFo,C.dFp,C.dFq,C.dEs,C.dEu,C.dFf,C.dF6,C.dEK,C.dFh,C.dFj,C.dFC,C.dFy,C.dFk,C.dER,C.dF_,C.dFu,C.dFD,C.dFH,C.dF0,C.dOL,C.bLR,C.bLS,C.ckN,C.ckO,C.ckM,C.ckP,C.ckL,C.ckK,C.bLU,C.bLV,C.cln,C.clo,C.clm,C.clp,C.cll,C.clk,C.clj,C.cli,C.bLX,C.bLY,C.clq,C.clt,C.clu,C.clz,C.cly,C.clA,C.clB,C.clC,C.clD,C.clE,C.cML,C.cMQ,C.cMP,C.cMO,C.cMS,C.cMT,C.cMM,C.cW4,C.cW5,C.cW6,C.cW7,C.cWb,C.cWa,C.cWd,C.cWe,C.cWf,C.cW9,C.deq,C.der,C.des,C.det,C.deu,C.bo2,C.bnY,C.bM0,C.bLP,C.cMK,C.bo3,C.bnX,C.ckp,C.bcV])
w(A.bA,[C.cXn,C.co5,C.co4,C.bgJ,C.bms,C.dV5,C.dXj,C.dWY,C.csF,C.csH,C.csv,C.ct_,C.ct0,C.ct1,C.ct3,C.ct5,C.ct4,C.csB,C.csC,C.ct6,C.csY,C.c_Y,C.c0_,C.c00,C.c02,C.dFg,C.dEW,C.dEX,C.dF3,C.dF4,C.dF5,C.dFb,C.dFc,C.dFd,C.dFa,C.dF1,C.dF2,C.dEQ,C.dEU,C.dEn,C.dF7,C.dEJ,C.dEH,C.dEF,C.dEG,C.dED,C.dEE,C.dEr,C.dEq,C.dEp,C.dEB,C.dEA,C.dEy,C.dEz,C.dEx,C.dEv,C.dEw,C.dEL,C.dFB,C.dFz,C.dFA,C.dFn,C.dFi,C.dFv,C.dFt,C.dFE,C.dFG,C.e0j,C.bLQ,C.e_m,C.e_n,C.e_o,C.bLT,C.e_p,C.e_q,C.e_r,C.bLW,C.clw,C.clr,C.cls,C.clx,C.e_s,C.e_t,C.e_u,C.dS3,C.dS4,C.bJU,C.bJV,C.bJW,C.bJY,C.bJZ,C.bK_,C.bPr,C.bPs,C.bPq,C.cMR,C.cMN,C.cW8,C.cW3,C.cWc,C.bM_,C.bLZ,C.bLO,C.bLN,C.bnW,C.e_x,C.dSR,C.dSS,C.bcW])
w(A.T,[C.GV,C.a2r,C.a2s,C.aKR,C.aIm,C.aIn,C.aIo,C.aBD,C.aBB,C.aIp,C.aIl,C.aZW,C.Pl,C.Pi,C.aS3,C.axM])
w(A.cj,[C.c6X,C.dV6,C.dXk,C.csE,C.c_X,C.c_Z,C.c01,C.c03,C.dFJ,C.dFK,C.dEt,C.dFx,C.dFw,C.dFm,C.dFl,C.dFF,C.e0k,C.clv,C.bJX,C.bcX])
v(C.aSl,A.by)
v(C.MQ,A.eR)
w(A.S,[C.lp,C.ad4,C.awK,C.bgI,C.K8,C.bmr,C.Z0,C.Ja,C.z6,C.DM,C.DN,C.qe,C.uk,C.mv,C.P_,C.bPp,C.cl,C.DO,C.jH,C.DL,C.akR])})()
A.bk(b.typeUniverse,JSON.parse('{"UN":{"R":[],"h":[]},"a2r":{"T":[],"h":[]},"a2s":{"T":[],"h":[]},"TW":{"R":[],"h":[]},"abj":{"R":[],"h":[]},"amS":{"R":[],"h":[]},"b0Z":{"Z":["UN"]},"GV":{"T":[],"h":[]},"aSl":{"by":[],"aR":[]},"akU":{"Z":["TW"]},"Ja":{"bF":[]},"alK":{"Z":["abj"]},"aVZ":{"Z":["amS"]},"aKR":{"T":[],"h":[]},"CI":{"R":[],"h":[]},"aqH":{"Z":["CI"]},"J1":{"R":[],"h":[]},"aIm":{"T":[],"h":[]},"aS5":{"Z":["J1"]},"J3":{"R":[],"h":[]},"aIn":{"T":[],"h":[]},"aS8":{"Z":["J3"]},"Es":{"R":[],"h":[]},"aIo":{"T":[],"h":[]},"akL":{"Z":["Es"]},"af0":{"R":[],"h":[]},"RY":{"R":[],"h":[]},"Se":{"R":[],"h":[]},"P_":{"bF":[]},"aZX":{"Z":["af0"]},"b0Q":{"Z":["RY"]},"aq0":{"Z":["Se"]},"aBD":{"T":[],"h":[]},"aBB":{"T":[],"h":[]},"Pl":{"T":[],"h":[]},"Pi":{"T":[],"h":[]},"aIp":{"T":[],"h":[]},"aIl":{"T":[],"h":[]},"aZW":{"T":[],"h":[]},"aS3":{"T":[],"h":[]},"axM":{"T":[],"h":[]}}'))
var y={E:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",d:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",s:"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ",w:"A lei excepcional ou tempor\xe1ria, embora decorrido o per\xedodo de sua dura\xe7\xe3o ou cessadas as circunst\xe2ncias que a determinaram, aplica-se ao fato praticado durante sua vig\xeancia.",X:"Achar que cessam todos os efeitos: s\xf3 os penais, os civis ficam.",o:"Achar que navio privado brasileiro \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar.",O:"Aplica-se a lei brasileira, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional, ao crime cometido no territ\xf3rio nacional. \xa7 1\xba: para os efeitos penais, consideram-se como extens\xe3o do territ\xf3rio nacional as embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica, ou a servi\xe7o do governo brasileiro onde quer que se encontrem, bem como as aeronaves e as embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espa\xe7o a\xe9reo correspondente ou em alto-mar. \xa7 2\xba: \xe9 tamb\xe9m aplic\xe1vel a lei brasileira aos crimes praticados a bordo de aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada, achando-se aquelas em pouso no territ\xf3rio nacional ou em voo no espa\xe7o a\xe9reo correspondente, e estas em porto ou mar territorial do Brasil.",x:"BT /F1 8 Tf 0.42 0.45 0.50 rg 48 34 Td (Pagina ",I:"Considera-se praticado o crime no momento da a\xe7\xe3o ou omiss\xe3o, ainda que outro seja o momento do resultado.",G:"Crime permanente, como sequestro, se prolonga: enquanto durar a perman\xeancia, o crime est\xe1 sendo praticado.",C:"Lei de emerg\xeancia acaba, mas o fato do tempo dela continua punido.",Q:"Lei nova severa olha para frente, lei nova ben\xe9fica volta para ajudar.",D:"Na omiss\xe3o, o tempo \xe9 o momento em que a pessoa devia agir e n\xe3o agiu.",i:"Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria. Par\xe1grafo \xfanico: a lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado.",W:"N\xe3o foi poss\xedvel abrir este resumo agora. Confira a conex\xe3o e tente de novo.",y:"N\xe3o foi poss\xedvel consultar os resumos da Lei Seca agora. Confira a conex\xe3o e tente de novo.",Y:"N\xe3o foi poss\xedvel gerar agora. Tente novamente.",U:"N\xe3o h\xe1 crime sem lei anterior que o defina. N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.",l:"Primeiro a lei, depois o fato, s\xf3 ent\xe3o a puni\xe7\xe3o.",T:"Quem aplica a lei nova ben\xe9fica depois do tr\xe2nsito em julgado \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.",L:"Tempo do crime \xe9 o tempo da conduta, n\xe3o o do resultado.",V:"Teoria do resultado n\xe3o foi a adotada para o tempo do crime.",j:"Territ\xf3rio manda, bandeira p\xfablica acompanha, bandeira privada s\xf3 em alto-mar.",q:"artigo_id, lei_slug, numero_canonico, metodo, titulo, frase_guardar, pegadinhas, aplicavel, motivo_nao_aplicavel, conteudo, versao_padrao"}
var x=(function rtii(){var w=A.D
return{U:w("lp"),e_:w("uk"),gG:w("o<awK>"),x:w("o<lp>"),u:w("o<DL>"),n:w("o<DM>"),o:w("o<DN>"),F:w("o<uk>"),B:w("o<DO>"),Y:w("o<F>"),gU:w("o<j5>"),dB:w("o<to>"),eO:w("o<aV>"),C:w("o<cl>"),W:w("o<jH>"),_:w("o<L<+(c,p,C,c,c?,O)>>"),v:w("o<L<c>>"),G:w("o<U<c,c>>"),t:w("o<U<c,@>>"),l:w("o<qe>"),gr:w("o<dI>"),eJ:w("o<ad4>"),ev:w("o<K8>"),aq:w("o<hs>"),bN:w("o<+subtemas,tema(L<c>,c)>"),eQ:w("o<+(U<c,@>,hU)>"),k:w("o<+(c,L<c>)>"),L:w("o<+(c,c)>"),gd:w("o<+(c,eB)>"),d2:w("o<+area,temas(c,L<+subtemas,tema(L<c>,c)>)>"),aX:w("o<+(L<+(c,p,C,c,c?,O)>,c,c)>"),gE:w("o<+(c,c,c?)>"),I:w("o<+(p,c,c)>"),R:w("o<+(c,p,C,c,c?,O)>"),a:w("o<z6>"),Q:w("o<hU>"),T:w("o<mv>"),s:w("o<c>"),V:w("o<ks>"),b:w("o<lb>"),ce:w("o<bq>"),p:w("o<h>"),r:w("o<qA>"),J:w("o<akR>"),f7:w("o<C>"),X:w("o<p>"),m:w("o<c?>"),dd:w("cl"),eP:w("L<lp>"),D:w("L<U<c,@>>"),Z:w("L<hU>"),fw:w("L<mv>"),j:w("L<@>"),P:w("U<c,@>"),f:w("U<@,@>"),e:w("ab<c,c>"),E:w("ab<p,c>"),bi:w("ab<U<c,@>,c>"),w:w("dd"),g6:w("Z0"),aU:w("S"),dI:w("+(U<c,@>,hU)"),fz:w("+(c,c)"),bJ:w("+(ah,c,~()?,C)"),cz:w("ou"),g:w("z6"),A:w("hU"),i:w("mv"),N:w("c"),cm:w("lb"),dJ:w("aM<x>"),O:w("z<c>"),bV:w("X<uk>"),gz:w("X<+(c,c,c?)>"),b3:w("X<hU>"),K:w("X<c>"),an:w("X<c?>"),c:w("ed<hU>"),y:w("ed<c>"),q:w("fE"),cJ:w("C"),z:w("@"),S:w("p"),M:w("lO?"),bA:w("L<mv>?"),h:w("U<c,@>?"),d:w("hU?"),fa:w("mv?"),cK:w("Co?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aIw=new A.av(M.a_X,1,B.B,-1)
D.aIV=new A.br(B.A,Q.oB,B.A,Q.oB)
D.aJK=new A.aF(96,260,0,1/0)
D.aK_=new A.t(B.ao,null,null,null,null,null,B.ag)
D.aLa=new A.t(B.y,null,Q.tS,B.Kz,null,null,B.l)
D.aLf=new A.t(B.y,null,Q.tS,AU.Ky,null,null,B.l)
D.aLN=new A.t(B.y,null,Q.tS,null,null,null,B.l)
D.eos=new A.H("Carregando o resumo do artigo...",null,B.ho,null,null,null,null,null,null,null,null)
D.cBR=w([BJ.YV,B.a8,D.eos],x.p)
D.b0i=new A.ei(B.C,B.d,B.F,B.i,null,B.j,null,0,D.cBR,null)
D.aRv=new A.d1(B.v,null,null,D.b0i,null)
D.nc=new A.F(1,0.6392156862745098,0.9019607843137255,0.20784313725490197,B.p)
D.byN=new A.a8(AF.pj,22,D.nc,null,null,null)
D.dme=new A.B(B.yd,D.byN,null)
D.Cf=new A.d1(B.v,null,null,D.dme,null)
D.YR=new A.ii(null,null,null,null,null,B.ao,null,null,null,null)
D.aTD=new A.F(1,0.2,0.16470588235294117,0.07058823529411765,B.p)
D.Z3=new A.F(1,0.615686274509804,0.09019607843137255,0.30196078431372547,B.p)
D.Ln=new A.F(1,0.22745098039215686,0.13333333333333333,0.1568627450980392,B.p)
D.aUv=new A.F(1,0.21176470588235294,0.3254901960784314,0.0784313725490196,B.p)
D.aUG=new A.F(0.1803921568627451,0.47843137254901963,0.07058823529411765,0.12549019607843137,B.p)
D.Zz=new A.F(1,0.30196078431372547,0.48627450980392156,0.058823529411764705,B.p)
D.aXh=new A.F(1,0.16470588235294117,0.22745098039215686,0.07058823529411765,B.p)
D.aXw=new A.F(1,0.08235294117647059,0.3686274509803922,0.4588235294117647,B.p)
D.a_B=new A.F(1,0.24705882352941178,0.3843137254901961,0.07058823529411765,B.p)
D.M3=new A.F(1,0.8,0.12156862745098039,0.23921568627450981,B.p)
D.aZl=new A.F(1,0.22745098039215686,0.11372549019607843,0.11372549019607843,B.p)
D.aZH=new A.F(1,0.47843137254901963,0.07058823529411765,0.12549019607843137,B.p)
D.a_Q=new A.F(1,0.1411764705882353,0.18823529411764706,0.07058823529411765,B.p)
D.coq=w([B.K,B6.CE],x.Y)
D.c4z=new A.aZ(B.aQ,B.aY,B.P,D.coq,AR.a69,null)
D.aLh=new A.t(null,null,null,null,null,D.c4z,B.l)
D.b2K=new A.cb(D.aLh,B.aw,null,null)
D.b41=new A.it(36,null,null,null,B.a0,null)
D.y6=new A.it(1,null,null,null,B.d1,null)
D.b6o=new A.P(13,9,13,9)
D.b7l=new A.P(16,48,16,48)
D.b9P=new C.P_(y.W)
D.b9Q=new C.P_(y.y)
D.b9S=new I.r4(4,null)
D.awM=new A.u(!0,B.f,null,null,null,null,16,B.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eth=new A.H("Lei Seca, artigo por artigo",null,D.awM,null,null,null,null,null,null,null,null)
D.baK=new A.aN(1,B.O,D.eth,null)
D.ekd=new A.H("C\xf3digo Penal, artigos 1 a 5",null,D.awM,null,null,null,null,null,null,null,null)
D.E1=new A.aN(1,B.O,D.ekd,null)
D.bpA=new C.Ja("Entre na sua conta para gerar este m\xe9todo.")
D.uX=new C.Ja(y.Y)
D.bpB=new C.Ja("Voc\xea atingiu o limite de gera\xe7\xe3o de hoje. Tente de novo amanh\xe3.")
D.bpC=new C.Ja("A gera\xe7\xe3o de m\xe9todos \xe9 um recurso Premium.")
D.brF=new A.ah(61792,"MaterialIcons",!1)
D.bsl=new A.ah(62559,"MaterialIcons",!1)
D.bsR=new A.ah(984518,"MaterialIcons",!1)
D.but=new A.a8(B.aV,40,B.nm,null,null,null)
D.bqH=new A.ah(58673,"MaterialIcons",!1)
D.bvB=new A.a8(D.bqH,18,null,null,null,null)
D.brD=new A.ah(61752,"MaterialIcons",!1)
D.bwB=new A.a8(D.brD,20,B.f,null,null,null)
D.a4Z=new A.a8(B.dt,19,D.M3,null,null,null)
D.byi=new A.a8(B.c3,20,AA.hu,null,null,null)
D.pt=new A.a8(Br.v8,16,null,null,null,null)
D.btm=new A.a8(B.cW,null,D.nc,null,null,null)
D.bCk=new A.hi(null,null,null,null,null,null,null,null,null,null,null,"Artigo ou tema, por exemplo 5 ou tempo",null,Ae.oi,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.btm,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.dD_=new A.W("Direito Constitucional","Direitos fundamentais, controle de constitucionalidade e poderes")
D.dBT=new A.W("Direito Penal","Teoria do crime, tipicidade, penas e crimes em esp\xe9cie")
D.dC0=new A.W("Direito Administrativo","Atos, licita\xe7\xf5es, improbidade administrativa e agentes p\xfablicos")
D.dAk=new A.W("Direito Processual Penal","Inqu\xe9rito policial, provas, recursos e pris\xe3o")
D.dCL=new A.W("Direito Civil","Parte geral, obriga\xe7\xf5es, contratos, responsabilidade e fam\xedlia")
D.dBR=new A.W("Direito Processual Civil","Peti\xe7\xe3o inicial, tutela provis\xf3ria, recursos e execu\xe7\xe3o")
D.dGQ=new A.W("Direito Tribut\xe1rio","Sistema tribut\xe1rio, compet\xeancia, imunidades e CTN")
D.dAu=new A.W("Direito do Trabalho","CLT, jornada, remunera\xe7\xe3o, estabilidade e rescis\xe3o")
D.c5o=w([D.dD_,D.dBT,D.dC0,D.dAk,D.dCL,D.dBR,D.dGQ,D.dAu],x.L)
D.c54=new C.jH("Frase do artigo","N\xe3o h\xe1 crime sem lei anterior que o defina.","N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.")
D.c57=new C.jH("O que a lei precisa fazer antes","Definir a conduta como crime.","Prever a pena daquele crime.")
D.c4Y=new C.jH("Se faltar","N\xe3o h\xe1 crime para punir.","N\xe3o h\xe1 pena para aplicar.")
D.c5a=new C.jH("Nome da prote\xe7\xe3o","Legalidade e anterioridade da conduta.","Legalidade e anterioridade da san\xe7\xe3o.")
D.c4W=new C.jH("Quem pode criar","S\xf3 lei do Congresso, nunca decreto, portaria ou medida provis\xf3ria.","S\xf3 lei do Congresso, com a pena cominada antes do fato.")
D.cdz=w([D.c54,D.c57,D.c4Y,D.c5a,D.c4W],x.W)
D.cVJ=w(["Achar que basta existir lei: precisa ser anterior e trazer a pena.","Trocar crime por pena na segunda frase.","Esquecer que lei ben\xe9fica posterior retroage pelo artigo 2."],x.s)
D.aF4=new C.DL(1,"Anterioridade da lei penal (legalidade)",y.U,"Crime","Pena",D.cdz,"As duas frases s\xe3o duas travas: a primeira impede inventar crime depois do fato, a segunda impede inventar ou agravar pena sem previs\xe3o anterior. Analogia s\xf3 vale para favorecer.",D.cVJ,y.l,null)
D.c4T=new C.jH("O que a lei nova faz","Deixa de considerar o fato crime.","Mant\xe9m o crime, mas favorece de qualquer modo.")
D.c59=new C.jH("Efeito na pena","Cessa a execu\xe7\xe3o da pena.","Melhora a situa\xe7\xe3o, como pena menor ou novo benef\xedcio.")
D.c4R=new C.jH("Efeitos da condena\xe7\xe3o","Cessam os efeitos penais, os civis continuam.","Aplica-se ao fato anterior, mesmo ap\xf3s o tr\xe2nsito em julgado.")
D.c4P=new C.jH("Onde est\xe1 no artigo","Caput.","Par\xe1grafo \xfanico.")
D.c4V=new C.jH("E a lei severa","N\xe3o \xe9 abolitio, porque n\xe3o descriminaliza.","N\xe3o retroage nunca, vale a lei do tempo do fato.")
D.cn0=w([D.c4T,D.c59,D.c4R,D.c4P,D.c4V],x.W)
D.cYz=w(["Senten\xe7a definitiva n\xe3o impede a lei ben\xe9fica.","Na abolitio s\xf3 cessam os efeitos penais, os civis ficam.","N\xe3o confundir deixar de ser crime com continuar crime e s\xf3 melhorar."],x.s)
D.aF2=new C.DL(2,"Lei penal no tempo",y.i,"Abolitio criminis","Lei ben\xe9fica",D.cn0,"Descriminalizar apaga os efeitos penais. Favorecer volta no tempo e alcan\xe7a at\xe9 senten\xe7a definitiva. Piorar n\xe3o volta nunca.",D.cYz,y.Q,null)
D.c53=new C.jH("Como nasce","Com prazo de dura\xe7\xe3o marcado na pr\xf3pria lei.","Para uma situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia.")
D.c50=new C.jH("Quando acaba","Na data prevista.","Quando cessam as circunst\xe2ncias que a determinaram.")
D.c4Q=new C.jH("Fato durante a vig\xeancia","Continua punido depois do prazo, pela ultratividade.","Continua punido depois da emerg\xeancia, pela ultratividade.")
D.c52=new C.jH("Fim da lei \xe9 abolitio","N\xe3o, o artigo 3 manda aplicar a lei do tempo do fato.","N\xe3o, pelo mesmo motivo.")
D.c4X=new C.jH("N\xe3o confundir com","Lei comum sem prazo.","Lei especial, que trata de mat\xe9ria espec\xedfica.")
D.csf=w([D.c53,D.c50,D.c4Q,D.c52,D.c4X],x.W)
D.cUl=w(["Fim da lei tempor\xe1ria n\xe3o \xe9 abolitio criminis.","Excepcional \xe9 situa\xe7\xe3o anormal, especial \xe9 mat\xe9ria espec\xedfica.","Ultratividade vale para as duas, n\xe3o s\xf3 para a tempor\xe1ria."],x.s)
D.aF1=new C.DL(3,"Lei excepcional ou tempor\xe1ria",y.w,"Lei tempor\xe1ria","Lei excepcional",D.csf,"Muda o motivo de nascer e de acabar, mas o efeito \xe9 igual: quem praticou o fato durante a vig\xeancia responde por aquela lei mesmo depois do fim.",D.cUl,y.C,null)
D.c55=new C.jH("\xc9 o tempo do crime","Sim, teoria da atividade.","N\xe3o, ainda que aconte\xe7a em outro momento.")
D.c4S=new C.jH("Exemplo do disparo","Disparo em dezembro marca o tempo do crime.","Morte em janeiro n\xe3o muda o tempo do crime.")
D.c4U=new C.jH("Lei aplic\xe1vel","A do momento da conduta, se a nova for mais severa.","Lei nova severa do resultado n\xe3o alcan\xe7a a conduta.")
D.c51=new C.jH("Maioridade penal","Conta no momento da conduta.","N\xe3o conta no momento do resultado.")
D.c5_=new C.jH("Crime permanente","A conduta se prolonga enquanto durar a perman\xeancia.","O resultado acompanha a perman\xeancia, sem virar o rel\xf3gio da regra geral.")
D.c7I=w([D.c55,D.c4S,D.c4U,D.c51,D.c5_],x.W)
D.ceM=w([y.V,"Artigo 4 \xe9 tempo e atividade, artigo 6 \xe9 lugar e ubiquidade.","Na omiss\xe3o, o tempo \xe9 quando devia agir e n\xe3o agiu."],x.s)
D.aF3=new C.DL(4,"Tempo do crime",y.I,"A\xe7\xe3o ou omiss\xe3o","Resultado",D.c7I,"O rel\xf3gio do artigo 4 marca a conduta. Resultado posterior importa para consuma\xe7\xe3o e prova, mas n\xe3o desloca o tempo do crime. Lugar do crime \xe9 outro artigo, o 6, com a teoria da ubiquidade.",D.ceM,y.L,null)
D.c4Z=new C.jH("\xc9 extens\xe3o do territ\xf3rio","Onde quer que se encontre.","S\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente.")
D.c4O=new C.jH("Em porto estrangeiro","Continua extens\xe3o do territ\xf3rio brasileiro.","Em regra vale a lei daquele pa\xeds.")
D.c56=new C.jH("Em alto-mar","Lei brasileira.","Lei brasileira.")
D.c4N=new C.jH("A servi\xe7o do governo","Entra na regra da p\xfablica, extens\xe3o onde estiver.","Se for mercante ou privada sem servi\xe7o do governo, vale a regra limitada.")
D.c58=new C.jH("E a estrangeira privada aqui","N\xe3o \xe9 este lado da tabela: pelo \xa7 2\xba, em pouso, voo, porto ou mar territorial do Brasil, cai na lei brasileira.","Mesma regra do \xa7 2\xba para a estrangeira privada que est\xe1 aqui dentro.")
D.cWY=w([D.c4Z,D.c4O,D.c56,D.c4N,D.c58],x.W)
D.cVN=w(["Embaixada estrangeira \xe9 territ\xf3rio brasileiro inviol\xe1vel, n\xe3o territ\xf3rio do outro pa\xeds.","Navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar, s\xf3 em alto-mar.","Mar territorial de 12 milhas n\xe3o se confunde com zona econ\xf4mica exclusiva."],x.s)
D.aF0=new C.DL(5,"Territorialidade",y.O,"Brasileira p\xfablica","Brasileira privada",D.cWY,"Territ\xf3rio nacional manda pela lei brasileira. A bandeira p\xfablica leva o territ\xf3rio junto para qualquer lugar, a privada brasileira s\xf3 em alto-mar, e a estrangeira privada que est\xe1 aqui dentro tamb\xe9m cai na lei brasileira pelo par\xe1grafo 2\xba.",D.cVN,y.j,null)
D.PM=w([D.aF4,D.aF2,D.aF1,D.aF3,D.aF0],x.u)
D.c6Y=w(["S\xfamulas Vinculantes","STF","STJ","TST","TSE","STM"],x.s)
D.c86=w(["conceituais","cornell","feynman","sq3r","comparativas","fluxograma","mapas","palacio"],x.s)
D.c8O=w(["imagem_url","imagem","cena_url","personagem_url"],x.s)
D.ca4=w(["primeira_coluna","coluna_a","primeiro_lado","lado_a"],x.s)
D.cc9=w(["palacio","cenario","descricao","ideia_central"],x.s)
D.du9=new C.qe("J\xe1 existia lei definindo esse fato como crime antes dele acontecer?","Segue para a pena","Para aqui",null,"N\xc3O H\xc1 CRIME. Sem lei anterior definindo, ningu\xe9m pode ser punido por esse fato. \xc9 a primeira frase do artigo 1\xba.")
D.dua=new C.qe("Essa lei anterior j\xe1 previa a pena para esse crime?","Pode punir","Para aqui","PODE PUNIR. Lei anterior definiu o crime e j\xe1 cominou a pena. Legalidade cumprida, respeitados os demais requisitos do caso.","N\xc3O H\xc1 PENA. Crime definido sem pena previamente cominada n\xe3o pode ser punido. \xc9 a segunda frase do artigo 1\xba.")
D.cYP=w([D.du9,D.dua],x.l)
D.cbp=w(["Achar que basta existir lei: ela precisa ser anterior ao fato e j\xe1 trazer a pena.","Decreto, portaria e medida provis\xf3ria n\xe3o criam crime: lei aqui \xe9 lei do Congresso.","Analogia para punir \xe9 proibida: s\xf3 vale para favorecer a pessoa."],x.s)
D.aFf=new C.uk(1,"Anterioridade da lei penal (legalidade)",D.cYP,"Conduta praticada hoje s\xf3 vira crime por lei de amanh\xe3: na primeira pergunta a resposta \xe9 N\xc3O, o fluxo para e n\xe3o h\xe1 crime para quem agiu hoje. A lei nova s\xf3 alcan\xe7a fatos de amanh\xe3 em diante, salvo se favorecer, que \xe9 o artigo 2\xba.",D.cbp,y.l,null)
D.dui=new C.qe("A lei nova deixou de considerar o fato crime?","Abolitio criminis","Segue","ABOLITIO CRIMINIS. Ningu\xe9m pode ser punido, cessam a execu\xe7\xe3o e os efeitos penais da condena\xe7\xe3o. Os efeitos civis, como indenizar a v\xedtima, continuam.",null)
D.duf=new C.qe("A lei nova, de qualquer modo, favorece o agente?","Retroage","N\xe3o retroage","LEI BEN\xc9FICA RETROAGE. Aplica-se aos fatos anteriores, ainda que j\xe1 decididos por senten\xe7a transitada em julgado. Quem aplica depois do tr\xe2nsito \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.","LEI SEVERA N\xc3O RETROAGE. Vale a lei do tempo do fato. A lei nova mais dura s\xf3 alcan\xe7a fatos praticados depois dela.")
D.ck_=w([D.dui,D.duf],x.l)
D.cL4=w(["Senten\xe7a definitiva n\xe3o impede a lei ben\xe9fica: o par\xe1grafo \xfanico manda aplicar.","Na abolitio cessam s\xf3 os efeitos penais, os civis permanecem.","N\xe3o confundir abolitio criminis, deixa de ser crime, com lei ben\xe9fica, continua crime s\xf3 melhora."],x.s)
D.aFi=new C.uk(2,"Lei penal no tempo",D.ck_,"Condenado a 4 anos com senten\xe7a definitiva, lei nova reduz a pena para 2 anos: primeira pergunta N\xc3O, segunda SIM, o benef\xedcio volta e alcan\xe7a o condenado. Se a lei nova descriminalizasse, parava j\xe1 na primeira pergunta.",D.cL4,y.Q,null)
D.due=new C.qe("O fato foi praticado durante a vig\xeancia dessa lei?","Segue","Regra geral",null,"FORA DO ARTIGO 3\xba. Fato fora do per\xedodo especial segue a regra geral dos artigos 1\xba e 2\xba, lei do tempo do fato e benef\xedcio retroagindo.")
D.duh=new C.qe("O per\xedodo acabou ou a circunst\xe2ncia excepcional cessou?","Ultratividade","Vig\xeancia normal","ULTRATIVIDADE. Mesmo com o per\xedodo decorrido ou a circunst\xe2ncia cessada, a lei excepcional ou tempor\xe1ria continua se aplicando ao fato do tempo dela. Esperar o prazo passar n\xe3o apaga a puni\xe7\xe3o.","APLICA\xc7\xc3O NORMAL. A lei especial ainda est\xe1 vigente, ent\xe3o ela se aplica ao fato como qualquer lei em vigor.")
D.cyQ=w([D.due,D.duh],x.l)
D.cne=w(["Fim da lei tempor\xe1ria n\xe3o \xe9 abolitio criminis: o artigo 3\xba manda o contr\xe1rio.","Lei tempor\xe1ria tem prazo na pr\xf3pria lei, excepcional dura enquanto durar a situa\xe7\xe3o anormal.","N\xe3o confundir lei excepcional, situa\xe7\xe3o anormal, com lei especial, mat\xe9ria espec\xedfica."],x.s)
D.aFh=new C.uk(3,"Lei excepcional ou tempor\xe1ria",D.cyQ,"Lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Furto no evento, processo terminando meses depois: primeira SIM, segunda SIM, vale a lei do evento pela ultratividade.",D.cne,y.C,null)
D.dud=new C.qe("O resultado aconteceu em momento diferente da a\xe7\xe3o ou omiss\xe3o?","Vale a conduta","Mesmo momento",null,"TEMPO \xdaNICO. A\xe7\xe3o e resultado no mesmo momento, esse \xe9 o tempo do crime, sem conflito para resolver.")
D.dug=new C.qe("\xc9 crime permanente, que se prolonga no tempo, como sequestro?","Enquanto durar","Momento da conduta","ENQUANTO DURAR A PERMAN\xcaNCIA o crime est\xe1 sendo praticado. Lei nova durante a perman\xeancia pode se aplicar, porque a conduta continua.","TEMPO DA A\xc7\xc3O OU OMISS\xc3O. Teoria da atividade: vale o momento da conduta, ainda que o resultado venha depois. Lei aplic\xe1vel e maioridade se contam na conduta.")
D.cGJ=w([D.dud,D.dug],x.l)
D.cJw=w([y.V,"Artigo 4\xba \xe9 tempo, teoria da atividade. Artigo 6\xba \xe9 lugar, teoria da ubiquidade.","Na omiss\xe3o, o tempo \xe9 quando a pessoa devia agir e n\xe3o agiu."],x.s)
D.aFj=new C.uk(4,"Tempo do crime",D.cGJ,"Disparo em dezembro, morte em janeiro: resultado em momento diferente, n\xe3o \xe9 permanente, tempo do crime \xe9 dezembro. Lei nova mais severa de janeiro n\xe3o alcan\xe7a o disparo, e a idade penal se conta em dezembro.",D.cJw,y.L,null)
D.du8=new C.qe("Foi no territ\xf3rio nacional, solo, subsolo, mar territorial de 12 milhas ou espa\xe7o a\xe9reo?","Lei brasileira","Segue","LEI BRASILEIRA, caput do artigo 5\xba, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional.",null)
D.duc=new C.qe("Foi a bordo de embarca\xe7\xe3o ou aeronave brasileira p\xfablica ou a servi\xe7o do governo?","Extens\xe3o do territ\xf3rio","Segue","LEI BRASILEIRA, \xa7 1\xba. Embarca\xe7\xe3o e aeronave p\xfablicas ou a servi\xe7o do governo s\xe3o extens\xe3o do territ\xf3rio nacional onde quer que se encontrem.",null)
D.dub=new C.qe("Foi a bordo de embarca\xe7\xe3o ou aeronave brasileira mercante ou privada em alto-mar ou no espa\xe7o a\xe9reo correspondente?","Extens\xe3o do territ\xf3rio","Segue","LEI BRASILEIRA, \xa7 1\xba. A privada brasileira s\xf3 \xe9 extens\xe3o do territ\xf3rio em alto-mar ou no espa\xe7o a\xe9reo correspondente.",null)
D.duj=new C.qe("Foi a bordo de aeronave ou embarca\xe7\xe3o estrangeira privada em pouso, voo, porto ou mar territorial do Brasil?","Lei brasileira","Fora do artigo 5\xba","LEI BRASILEIRA, \xa7 2\xba. Estrangeira privada que est\xe1 aqui dentro fica sujeita \xe0 lei brasileira.","FORA DO ARTIGO 5\xba. Em regra vale a lei do lugar do crime, e a lei brasileira s\xf3 entra se for caso de extraterritorialidade do artigo 7\xba.")
D.cD8=w([D.du8,D.duc,D.dub,D.duj],x.l)
D.cQp=w(["Embaixada estrangeira n\xe3o \xe9 territ\xf3rio do outro pa\xeds: \xe9 brasileiro inviol\xe1vel, quem protege \xe9 a imunidade da pessoa.","Navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar. O p\xfablico \xe9 onde estiver.","Mar territorial \xe9 12 milhas: zona econ\xf4mica exclusiva n\xe3o \xe9 territ\xf3rio penal."],x.s)
D.aFg=new C.uk(5,"Territorialidade",D.cD8,"Furto em navio mercante brasileiro em alto-mar: N\xc3O, N\xc3O, SIM, lei brasileira pelo \xa7 1\xba. O mesmo furto com o navio atracado em porto estrangeiro: N\xc3O em tudo, fora do artigo 5\xba. Furto em navio estrangeiro privado em porto brasileiro: SIM na \xfaltima, \xa7 2\xba.",D.cQp,y.j,null)
D.PY=w([D.aFf,D.aFi,D.aFh,D.aFj,D.aFg],x.F)
D.chg=w(["anotacoes","notas","conteudo_principal","explicacao"],x.s)
D.za=w(["frase_guardar","frase_para_guardar","frase"],x.s)
D.cll=w(["explorar","survey","visao_geral","exploracao"],x.s)
D.caq=w(["O que precisa existir antes do fato?","Crime e pena s\xe3o a mesma exig\xeancia?","Juiz pode criar crime por analogia?","Medida provis\xf3ria pode criar crime?","Qual \xe9 a pegadinha cl\xe1ssica?"],x.s)
D.cov=w(["Dois princ\xedpios em um artigo: legalidade (s\xf3 lei define crime) e anterioridade (a lei precisa ser anterior ao fato).","Primeira frase protege a conduta: sem lei anterior definindo, n\xe3o h\xe1 crime.","Segunda frase protege a pena: sem comina\xe7\xe3o legal pr\xe9via, n\xe3o h\xe1 pena. N\xe3o basta o crime existir, a pena tamb\xe9m precisa estar prevista antes.","Lei aqui \xe9 lei em sentido estrito, aprovada pelo Congresso. Decreto, portaria e medida provis\xf3ria n\xe3o criam crime nem pena.","Analogia em preju\xedzo do r\xe9u \xe9 proibida. Analogia em favor do r\xe9u \xe9 admitida.","A lei precisa ser certa e clara: tipo penal vago demais fere a legalidade.","Base constitucional: Constitui\xe7\xe3o Federal, art. 5\xba, XXXIX, com a mesma reda\xe7\xe3o.","Exemplo: conduta praticada hoje s\xf3 \xe9 crime se j\xe1 havia lei definindo esse crime antes de hoje. Lei criada amanh\xe3 n\xe3o volta para punir o fato de hoje, salvo se favorecer, que \xe9 o artigo 2."],x.s)
D.cet=w(["Confundir anterioridade com irretroatividade absoluta: lei posterior ben\xe9fica retroage, artigo 2.","Achar que basta existir lei: ela precisa ser anterior e prever a pena.","Trocar crime por pena na segunda frase."],x.s)
D.aF6=new C.DM(1,"Anterioridade da lei penal (legalidade)",y.U,D.caq,D.cov,D.cet,"Sem lei anterior definindo o crime e cominando a pena, ningu\xe9m pode ser punido. \xc9 a trava de seguran\xe7a do Direito Penal contra puni\xe7\xe3o surpresa.",y.l,null)
D.cas=w(["O que \xe9 abolitio criminis?","Lei nova mais ben\xe9fica volta no tempo?","E se j\xe1 houve tr\xe2nsito em julgado?","Lei nova mais severa pode retroagir?","Efeitos civis tamb\xe9m cessam?"],x.s)
D.cf7=w(["Caput trata da abolitio criminis: lei posterior deixa de considerar o fato crime. Cessa a execu\xe7\xe3o da pena e os efeitos penais da condena\xe7\xe3o.","Par\xe1grafo \xfanico trata da lei posterior mais ben\xe9fica, novatio legis in mellius: aplica-se aos fatos anteriores, mesmo com senten\xe7a transitada em julgado.","Lei posterior mais severa, novatio legis in pejus, nunca retroage. Vale a lei do tempo do fato, tempus regit actum.","A retroatividade ben\xe9fica alcan\xe7a qualquer favor: pena menor, novo benef\xedcio, causa de extin\xe7\xe3o, mudan\xe7a de regime.","Cessam os efeitos penais, n\xe3o os civis: a obriga\xe7\xe3o de indenizar a v\xedtima permanece.",y.T,"Exemplo: fato era crime com pena de 4 anos. Lei nova reduz para 2 anos ou descriminaliza. A pessoa condenada, mesmo com senten\xe7a definitiva, recebe o benef\xedcio."],x.s)
D.clw=w(["Dizer que tr\xe2nsito em julgado impede a lei ben\xe9fica: n\xe3o impede, o par\xe1grafo \xfanico diz o contr\xe1rio.","Confundir abolitio criminis (deixa de ser crime) com lei mais ben\xe9fica (continua crime, s\xf3 melhora).",y.X],x.s)
D.aF8=new C.DM(2,"Lei penal no tempo",y.i,D.cas,D.cf7,D.clw,"Lei penal nova s\xf3 volta no tempo para ajudar. Se descriminaliza, apaga os efeitos penais. Se apenas favorece, aplica-se mesmo ap\xf3s o tr\xe2nsito em julgado. Se piora, n\xe3o retroage nunca.",y.Q,null)
D.cyr=w(["Lei tempor\xe1ria tem prazo marcado?","E a lei excepcional, depende de qu\xea?","Acabou a vig\xeancia, o fato antigo escapa?","Isso fere a retroatividade ben\xe9fica?","Qual exemplo cl\xe1ssico cai em prova?"],x.s)
D.cwf=w(["Lei tempor\xe1ria nasce com data para acabar, escrita na pr\xf3pria lei. Lei excepcional nasce para uma situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia, e dura enquanto durar a circunst\xe2ncia.","Regra do artigo: o fato praticado durante a vig\xeancia continua punido mesmo depois que a lei acaba. \xc9 a ultratividade da lei excepcional ou tempor\xe1ria.","Sem essa regra, bastaria esperar a lei caducar para escapar da puni\xe7\xe3o, e a lei perderia a for\xe7a justamente no per\xedodo em que mais precisava valer.","N\xe3o \xe9 exce\xe7\xe3o \xe0 proibi\xe7\xe3o de retroagir para prejudicar: aplica-se a lei do tempo do fato, que \xe9 exatamente a lei excepcional ou tempor\xe1ria vigente na \xe9poca.","Tamb\xe9m n\xe3o \xe9 abolitio criminis do artigo 2: o fim do prazo n\xe3o significa que o Estado deixou de considerar o fato crime, s\xf3 que o per\xedodo especial terminou.","Exemplo: lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Quem furtou no evento responde por ela mesmo se o julgamento acontecer depois do evento."],x.s)
D.ccC=w(["Achar que, revogada ou expirada a lei tempor\xe1ria, vale a abolitio criminis: n\xe3o vale, o artigo 3 manda aplicar a lei da \xe9poca do fato.","Confundir lei excepcional com lei especial: especial \xe9 a que trata de mat\xe9ria espec\xedfica, excepcional \xe9 a feita para situa\xe7\xe3o anormal.","Dizer que a ultratividade s\xf3 vale para lei tempor\xe1ria: vale para as duas, excepcional e tempor\xe1ria."],x.s)
D.aF7=new C.DM(3,"Lei excepcional ou tempor\xe1ria",y.w,D.cyr,D.cwf,D.ccC,"Lei feita para um per\xedodo ou para uma emerg\xeancia continua valendo para os fatos daquele per\xedodo, mesmo depois de acabar. Quem praticou o fato durante a vig\xeancia n\xe3o escapa esperando o prazo passar.",y.C,null)
D.cez=w(["Crime se conta pela a\xe7\xe3o ou pelo resultado?","E se a v\xedtima morre dias depois?","Para que serve saber o tempo do crime?","Qual teoria o C\xf3digo adotou?","E no crime permanente, muda?"],x.s)
D.cFa=w(["O C\xf3digo adotou a teoria da atividade: o crime se considera praticado no momento da a\xe7\xe3o ou da omiss\xe3o, n\xe3o no momento do resultado.","Exemplo: disparo feito em dezembro, v\xedtima morre em janeiro. O tempo do crime \xe9 dezembro, quando houve a a\xe7\xe3o.","Saber o tempo do crime define qual lei se aplica, se o agente j\xe1 era maior de idade, se havia lei anterior e a contagem de prazos como a prescri\xe7\xe3o em alguns casos.","Se entre a a\xe7\xe3o e o resultado entrar lei nova mais severa, vale a lei do tempo da a\xe7\xe3o, porque \xe9 esse o tempo do crime. Lei nova ben\xe9fica continua retroagindo pelo artigo 2.",y.D,"Crime permanente, como sequestro, se prolonga no tempo: enquanto durar a perman\xeancia, o crime est\xe1 sendo praticado, e lei nova pode alcan\xe7ar o per\xedodo de vig\xeancia dela."],x.s)
D.cdf=w(["Usar o momento do resultado, teoria do resultado: o C\xf3digo n\xe3o adotou essa teoria para o tempo do crime.","Confundir tempo do crime, artigo 4, com lugar do crime, artigo 6, que usa outra teoria, a da ubiquidade.","Achar que maioridade se conta na morte da v\xedtima: conta no momento da a\xe7\xe3o."],x.s)
D.aF5=new C.DM(4,"Tempo do crime",y.I,D.cez,D.cFa,D.cdf,"O rel\xf3gio do crime marca a a\xe7\xe3o ou a omiss\xe3o, n\xe3o o resultado. \xc9 esse momento que decide a lei aplic\xe1vel e a idade penal do agente.",y.L,null)
D.cdi=w(["Crime no Brasil, lei de quem?","Navio brasileiro em alto-mar \xe9 territ\xf3rio?","E navio estrangeiro em porto brasileiro?","Embaixada \xe9 territ\xf3rio do outro pa\xeds?","Tratado internacional pode afastar a lei brasileira?"],x.s)
D.cb_=w(["Regra geral, territorialidade: crime cometido no territ\xf3rio nacional se julga pela lei brasileira, respeitados tratados e regras de direito internacional.","Territ\xf3rio nacional \xe9 solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo acima deles. Zona econ\xf4mica exclusiva, al\xe9m das 12 milhas, n\xe3o \xe9 territ\xf3rio para esse fim.","Par\xe1grafo 1\xba, extens\xe3o do territ\xf3rio: embarca\xe7\xe3o e aeronave brasileiras p\xfablicas ou a servi\xe7o do governo s\xe3o territ\xf3rio brasileiro onde quer que estejam.","Par\xe1grafo 1\xba, segunda parte: embarca\xe7\xe3o e aeronave brasileiras mercantes ou privadas tamb\xe9m s\xe3o extens\xe3o, mas s\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente. Em porto estrangeiro, vale em regra a lei daquele pa\xeds.","Par\xe1grafo 2\xba, o caminho inverso: crime a bordo de aeronave estrangeira privada em pouso ou voo no Brasil, ou de embarca\xe7\xe3o estrangeira privada em porto ou mar territorial brasileiro, tamb\xe9m cai na lei brasileira.","Embaixada n\xe3o \xe9 territ\xf3rio estrangeiro: \xe9 territ\xf3rio brasileiro com inviolabilidade. O que protege o diplomata \xe9 a imunidade da pessoa, n\xe3o o ch\xe3o da embaixada.","Exemplo: furto dentro de navio mercante brasileiro em alto-mar, lei brasileira. O mesmo furto com o navio atracado em porto estrangeiro, em regra lei do porto."],x.s)
D.cCY=w(["Dizer que embaixada estrangeira \xe9 territ\xf3rio do pa\xeds dela: n\xe3o \xe9, \xe9 inviol\xe1vel, mas continua territ\xf3rio brasileiro.","Achar que navio privado brasileiro \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar, diferente do navio p\xfablico, que \xe9 extens\xe3o onde estiver.","Confundir mar territorial, 12 milhas, com zona econ\xf4mica exclusiva, que n\xe3o entra como territ\xf3rio penal."],x.s)
D.aF9=new C.DM(5,"Territorialidade",y.O,D.cdi,D.cb_,D.cCY,"Crime em territ\xf3rio brasileiro, lei brasileira. Navios e aeronaves do governo levam o territ\xf3rio junto para qualquer lugar, os privados brasileiros s\xf3 em alto-mar ou espa\xe7o a\xe9reo correspondente, e os estrangeiros privados caem na lei brasileira quando est\xe3o aqui.",y.j,null)
D.aaF=w([D.aF6,D.aF8,D.aF7,D.aF5,D.aF9],x.n)
D.cnY=w(["segunda_coluna","coluna_b","segundo_lado","lado_b"],x.s)
D.c6p=w(["Trava comum: achar que basta existir lei. N\xe3o basta, a lei precisa ser anterior ao fato e j\xe1 trazer a pena prevista.","Trava comum: confundir crime com pena. S\xe3o duas exig\xeancias separadas, uma em cada frase do artigo.","Trava comum: pensar que decreto, portaria ou medida provis\xf3ria criam crime. N\xe3o criam, lei aqui \xe9 lei aprovada pelo Congresso.","Trava comum: analogia. Usar lei parecida para punir \xe9 proibido. Analogia s\xf3 vale para favorecer a pessoa."],x.s)
D.coW=w(["Explique, sem olhar, por que a lei precisa vir antes do fato.","Qual \xe9 a diferen\xe7a entre a primeira e a segunda frase do artigo?","Por que medida provis\xf3ria n\xe3o pode criar crime?","Quando a analogia \xe9 permitida no Direito Penal?"],x.s)
D.cb6=w(["Dizer que a lei posterior nunca alcan\xe7a fato antigo: alcan\xe7a se favorecer, artigo 2.","Trocar crime por pena na segunda frase.","Achar que lei vaga e confusa serve: a lei precisa ser certa e clara."],x.s)
D.aFe=new C.DN(1,"Anterioridade da lei penal (legalidade)",y.U,"Ningu\xe9m pode ser punido por uma regra que ainda n\xe3o existia. Antes de a pessoa fazer qualquer coisa, j\xe1 precisa existir uma lei dizendo duas coisas: aquilo \xe9 crime e a pena \xe9 esta. Sem aviso anterior, n\xe3o h\xe1 puni\xe7\xe3o.","\xc9 como o jogo que s\xf3 pode punir a falta que j\xe1 estava na regra antes da partida come\xe7ar. O juiz n\xe3o pode inventar uma falta nova no meio do jogo e expulsar o jogador por ela.","Hoje uma conduta n\xe3o \xe9 crime. Amanh\xe3 o Congresso cria uma lei tornando essa conduta crime. Quem fez a conduta hoje n\xe3o responde por ela, porque quando fez n\xe3o havia lei. A lei nova s\xf3 vale para fatos de amanh\xe3 em diante, salvo se favorecer, que \xe9 o artigo 2.",D.c6p,D.coW,D.cb6,y.l,null)
D.crj=w(["Trava comum: confundir abolitio criminis com lei mais ben\xe9fica. Na abolitio, deixa de ser crime. Na lei ben\xe9fica, continua crime, s\xf3 melhora a situa\xe7\xe3o.","Trava comum: achar que tr\xe2nsito em julgado trava tudo. N\xe3o trava, o par\xe1grafo \xfanico manda aplicar a lei ben\xe9fica mesmo assim.","Trava comum: pensar que cessam todos os efeitos. Cessam os penais, a obriga\xe7\xe3o de indenizar a v\xedtima continua.",y.T],x.s)
D.caA=w(["Explique a diferen\xe7a entre abolitio criminis e lei mais ben\xe9fica.","Por que a lei severa nova n\xe3o volta no tempo?","O que acontece com a indeniza\xe7\xe3o \xe0 v\xedtima quando o crime \xe9 abolido?","Quem aplica o benef\xedcio depois do tr\xe2nsito em julgado?"],x.s)
D.c8w=w(["Dizer que senten\xe7a definitiva impede a lei ben\xe9fica: n\xe3o impede.","Achar que cessam os efeitos civis junto com os penais: s\xf3 os penais cessam.","Confundir lei ben\xe9fica com abolitio criminis."],x.s)
D.aFa=new C.DN(2,"Lei penal no tempo",y.i,"Se a lei nova ajuda a pessoa, ela volta no tempo e ajuda quem j\xe1 fez o fato, mesmo quem j\xe1 foi condenado de forma definitiva. Se a lei nova piora, ela s\xf3 vale para o futuro. E se a lei nova diz que aquilo nem crime \xe9 mais, a puni\xe7\xe3o acaba.","\xc9 como a promo\xe7\xe3o da loja que vale tamb\xe9m para quem comprou ontem, mas o aumento de pre\xe7o de hoje n\xe3o pode ser cobrado de quem comprou ontem. Benef\xedcio volta, preju\xedzo n\xe3o.","Uma pessoa foi condenada a 4 anos e a senten\xe7a j\xe1 transitou em julgado. Depois, uma lei nova reduz a pena desse crime para 2 anos. Ela recebe o benef\xedcio mesmo assim. Se a lei nova descriminalizar a conduta, a execu\xe7\xe3o da pena e os efeitos penais cessam.",D.crj,D.caA,D.c8w,y.Q,null)
D.cjY=w(["Trava comum: lei tempor\xe1ria tem prazo marcado na pr\xf3pria lei. Lei excepcional dura enquanto durar a situa\xe7\xe3o anormal.","Trava comum: achar que o fim da lei \xe9 abolitio criminis. N\xe3o \xe9, o Estado n\xe3o deixou de considerar o fato crime, s\xf3 o per\xedodo especial terminou.","Trava comum: pensar que isso fere a proibi\xe7\xe3o de retroagir para prejudicar. N\xe3o fere, aplica-se a lei do tempo do fato.","O nome t\xe9cnico \xe9 ultratividade: a lei continua produzindo efeito depois de acabar, para os fatos do tempo dela."],x.s)
D.cqy=w(["Qual \xe9 a diferen\xe7a entre lei tempor\xe1ria e lei excepcional?","Por que o fim do prazo n\xe3o apaga a puni\xe7\xe3o?","Isso \xe9 exce\xe7\xe3o ao artigo 2? Explique.","D\xea um exemplo seu de lei tempor\xe1ria."],x.s)
D.cg6=w(["Aplicar abolitio criminis quando a lei tempor\xe1ria expira: o artigo 3 manda o contr\xe1rio.","Confundir lei excepcional com lei especial: especial trata de mat\xe9ria espec\xedfica, excepcional nasce de situa\xe7\xe3o anormal.","Dizer que a ultratividade s\xf3 vale para lei tempor\xe1ria: vale para as duas."],x.s)
D.aFb=new C.DN(3,"Lei excepcional ou tempor\xe1ria",y.w,"Lei feita para um per\xedodo curto ou para uma emerg\xeancia continua valendo para quem praticou o fato naquele per\xedodo, mesmo depois que ela acaba. Ningu\xe9m escapa s\xf3 esperando o prazo passar.","\xc9 como a regra especial do campeonato: quem fez a falta durante o torneio responde pela regra do torneio, mesmo se o julgamento acontecer depois que o campeonato terminou.","Uma lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Quem furtou no evento responde por essa lei, ainda que o processo s\xf3 termine meses depois do evento. O mesmo vale para lei excepcional de guerra, calamidade ou epidemia.",D.cjY,D.cqy,D.cg6,y.C,null)
D.csE=w(["Trava comum: usar o momento do resultado. O C\xf3digo adotou a teoria da atividade, a\xe7\xe3o ou omiss\xe3o.","Trava comum: confundir tempo do crime, artigo 4, com lugar do crime, artigo 6, que usa a teoria da ubiquidade.",y.D,y.G],x.s)
D.cDA=w(["Explique a teoria da atividade com um exemplo seu.","Se a v\xedtima morre dias depois, qual lei se aplica?","A idade penal se conta na a\xe7\xe3o ou no resultado?","O que muda no crime permanente?"],x.s)
D.cd3=w(["Usar a teoria do resultado para o tempo do crime: n\xe3o foi a adotada.","Confundir artigo 4, tempo, com artigo 6, lugar do crime.","Contar a maioridade na morte da v\xedtima: conta na a\xe7\xe3o."],x.s)
D.aFd=new C.DN(4,"Tempo do crime",y.I,"O rel\xf3gio do crime marca a hora em que a pessoa agiu, ou deixou de agir quando devia, e n\xe3o a hora em que o resultado aconteceu. \xc9 a a\xe7\xe3o que conta para saber quando o crime foi praticado.","\xc9 como a foto do momento em que a pedra \xe9 atirada. O vidro pode quebrar um segundo depois, mas o ato aconteceu no arremesso, e \xe9 esse instante que a lei olha.","Disparo feito em dezembro, v\xedtima morre em janeiro. O tempo do crime \xe9 dezembro. Se entre dezembro e janeiro entrar lei nova mais severa, vale a lei de dezembro. A maioridade do agente tamb\xe9m se conta em dezembro, na a\xe7\xe3o.",D.csE,D.cDA,D.cd3,y.L,null)
D.cMa=w(["Trava comum: embaixada estrangeira n\xe3o \xe9 territ\xf3rio do outro pa\xeds. \xc9 territ\xf3rio brasileiro inviol\xe1vel, e quem protege o diplomata \xe9 a imunidade da pessoa.","Trava comum: territ\xf3rio \xe9 solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo. Zona econ\xf4mica exclusiva n\xe3o \xe9 territ\xf3rio penal.","Trava comum: navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar, s\xf3 em alto-mar. O p\xfablico \xe9 extens\xe3o onde estiver.","Tratados e regras de direito internacional podem afastar a lei brasileira em casos previstos."],x.s)
D.c6A=w(["Explique a diferen\xe7a entre o par\xe1grafo 1\xba e o par\xe1grafo 2\xba.","Por que embaixada n\xe3o \xe9 territ\xf3rio estrangeiro?","Navio privado brasileiro em porto estrangeiro, lei de quem?","O que entra no territ\xf3rio nacional para o Direito Penal?"],x.s)
D.c5D=w(["Dizer que embaixada \xe9 territ\xf3rio do pa\xeds dela: \xe9 inviol\xe1vel, mas continua brasileira.",y.o,"Confundir mar territorial, 12 milhas, com zona econ\xf4mica exclusiva."],x.s)
D.aFc=new C.DN(5,"Territorialidade",y.O,"Crime cometido no Brasil se julga pela lei brasileira. Navio e avi\xe3o do governo brasileiro carregam um peda\xe7o do Brasil junto, onde estiverem. Navio e avi\xe3o privados brasileiros s\xf3 s\xe3o peda\xe7o do Brasil em alto-mar ou no espa\xe7o a\xe9reo correspondente. E crime em navio ou avi\xe3o estrangeiro privado que est\xe1 aqui tamb\xe9m cai na lei brasileira.","Pense no territ\xf3rio como a casa. Quem comete crime dentro da casa responde pela regra da casa. O carro oficial da casa leva a regra junto para qualquer lugar. O carro particular s\xf3 leva a regra quando est\xe1 na estrada de ningu\xe9m, o alto-mar. E o carro do vizinho estacionado na sua garagem fica sujeito \xe0 regra da sua casa.","Furto dentro de navio mercante brasileiro em alto-mar: lei brasileira. O mesmo furto com o navio atracado em porto estrangeiro: em regra, lei do porto. Furto em navio estrangeiro privado em porto brasileiro: lei brasileira, par\xe1grafo 2\xba.",D.cMa,D.c6A,D.c5D,y.j,null)
D.abd=w([D.aFe,D.aFa,D.aFb,D.aFd,D.aFc],x.o)
D.dEL=new A.W("materias","Mat\xe9rias")
D.dAU=new A.W("lei-seca","Lei Seca")
D.dBP=new A.W("sumulas","S\xfamulas")
D.cqD=w([D.dEL,D.dAU,D.dBP],x.L)
D.cvc=w(["analogia","analogias"],x.s)
D.cwh=w(["blocos","secoes","topicos"],x.s)
D.cxN=w(["complemento","explicacao"],x.s)
D.cxZ=w(["conclusao","sintese","resumo"],x.s)
D.cAN=w([],x.x)
D.cAO=w([],x.C)
D.FZ=w([],x.a)
D.adh=w([],x.Q)
D.cAP=w([],x.T)
D.adg=w([],x.b)
D.adS=w(["exemplo","exemplo_texto","caso"],x.s)
D.vz=w(["texto_lei","texto_artigo","artigo_texto","texto_integral"],x.s)
D.cEt=w(["comodos","lugares","estacoes","paradas","rota"],x.s)
D.cFn=w(["sintese","resumo_geral","resumo","ideia_central"],x.s)
D.cFL=w(["ideia_central","ideia","conceito"],x.s)
D.cG1=w(["inicio","comeco","fato"],x.s)
D.cGz=w(["ensine_de_volta","ensinar_de_volta","perguntas"],x.s)
D.cIG=w(["explique_simples","explicacao_simples","explicacao","ideia_central","conceito"],x.s)
D.cIN=w(["lacunas"],x.s)
D.cIO=w(["lacunas","onde_trava"],x.s)
D.cIU=w(["leitura","read","ler","anotacoes"],x.s)
D.cIW=w(["linhas","tabela","comparacao"],x.s)
D.cNt=w(["passos","decisoes","fluxo","etapas"],x.s)
D.cNF=w(["pegadinhas","armadilhas"],x.s)
D.cNI=w(["percurso","revisao"],x.s)
D.cNJ=w(["perguntas"],x.s)
D.cNK=w(["perguntas","perguntas_revisao"],x.s)
D.cNL=w(["perguntas","question","questoes"],x.s)
D.aMT=new A.bv(0,B.am,B.a_a,B.iw,18)
D.R0=w([D.aMT],A.D("o<bv>"))
D.cPM=w(["ramos","galhos","topicos","secoes"],x.s)
D.cPT=w(["recitar","recite","recitacao"],x.s)
D.cPW=w(["revisar","review","revisao"],x.s)
D.cT4=w(["termos"],x.s)
D.c_e=new C.cl("cf","Constitui\xe7\xe3o Federal de 1988","CF/88")
D.c_K=new C.cl("cp","C\xf3digo Penal","CP")
D.bZO=new C.cl("cc","C\xf3digo Civil","CC")
D.c_p=new C.cl("cpc","C\xf3digo de Processo Civil","CPC")
D.c0A=new C.cl("cpp","C\xf3digo de Processo Penal","CPP")
D.c0j=new C.cl("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN")
D.c0u=new C.cl("cdc","C\xf3digo de Defesa do Consumidor","CDC")
D.c06=new C.cl("clt","Consolida\xe7\xe3o das Leis do Trabalho","CLT")
D.c_F=new C.cl("ctb","C\xf3digo de Tr\xe2nsito Brasileiro","CTB")
D.c_D=new C.cl("ce","C\xf3digo Eleitoral","CE")
D.c__=new C.cl("cpm","C\xf3digo Penal Militar","CPM")
D.c0J=new C.cl("cppm","C\xf3digo de Processo Penal Militar","CPPM")
D.c09=new C.cl("cflorestal","C\xf3digo Florestal","CF/2012")
D.c_x=new C.cl("ccom","C\xf3digo Comercial","CCom")
D.c_r=new C.cl("cba","C\xf3digo Brasileiro de Aeron\xe1utica","CBA")
D.c_L=new C.cl("ca","C\xf3digo de \xc1guas","CAgua")
D.c0H=new C.cl("cdm","C\xf3digo de Minas","CMin")
D.c0v=new C.cl("cbt","C\xf3digo Brasileiro de Telecomunica\xe7\xf5es","CTel")
D.c_O=new C.cl("estatuto-eca","Estatuto da Crian\xe7a e do Adolescente","ECA")
D.c_J=new C.cl("estatuto-idoso","Estatuto do Idoso","EI")
D.c0y=new C.cl("estatuto-pessoa-deficiencia","Estatuto da Pessoa com Defici\xeancia","PCD")
D.c_V=new C.cl("estatuto-igualdade-racial","Estatuto da Igualdade Racial","EIR")
D.c_u=new C.cl("estatuto-cidade","Estatuto da Cidade","EC")
D.bZN=new C.cl("estatuto-desarmamento","Estatuto do Desarmamento","ED")
D.c0D=new C.cl("estatuto-oab","Estatuto da OAB","EOAB")
D.c_d=new C.cl("estatuto-torcedor","Estatuto do Torcedor","ET")
D.bZS=new C.cl("estatuto-juventude","Estatuto da Juventude","EJ")
D.c03=new C.cl("estatuto-militares","Estatuto dos Militares","EM")
D.c04=new C.cl("estatuto-indio","Estatuto do \xcdndio","EInd")
D.c_1=new C.cl("estatuto-terra","Estatuto da Terra","ETerra")
D.c_8=new C.cl("estatuto-migracao","Estatuto da Migra\xe7\xe3o","EMig")
D.c_I=new C.cl("estatuto-refugiado","Estatuto do Refugiado","ERef")
D.c0E=new C.cl("estatuto-metropole","Estatuto da Metr\xf3pole","EMet")
D.bZV=new C.cl("emus","Estatuto dos Museus","EMus")
D.c_R=new C.cl("lc-simples-nacional","Estatuto Nacional da Microempresa","EME")
D.c0g=new C.cl("estatuto-cancer","Estatuto da Pessoa com C\xe2ncer","EPC")
D.c0p=new C.cl("lei-lep","Lei de Execu\xe7\xe3o Penal","LEP")
D.bZP=new C.cl("lei-maria-penha","Lei Maria da Penha","LMP")
D.c0k=new C.cl("lei-drogas","Lei de Drogas","LD")
D.c0s=new C.cl("lei-organizacoes-criminosas","Lei de Organiza\xe7\xe3o Criminosa","LOC")
D.c_Y=new C.cl("lei-abuso-autoridade","Lei de Abuso de Autoridade","LAA")
D.c_P=new C.cl("lei-interceptacao-telefonica","Lei de Intercepta\xe7\xe3o Telef\xf4nica","LIT")
D.c_t=new C.cl("lei-servidor","Estatuto dos Servidores Federais","L8112")
D.c_m=new C.cl("lei-improbidade","Lei de Improbidade Administrativa","LIA")
D.bZR=new C.cl("lei-licitacoes","Nova Lei de Licita\xe7\xf5es","NLL")
D.c02=new C.cl("lei-mandado-seguranca","Lei do Mandado de Seguran\xe7a","LMS")
D.c_z=new C.cl("lei-acao-civil-publica","Lei da A\xe7\xe3o Civil P\xfablica","LACP")
D.c0e=new C.cl("lje","Lei dos Juizados Especiais","LJE")
D.c0G=new C.cl("lei-lgpd","Lei Geral de Prote\xe7\xe3o de Dados","LGPD")
D.c_h=new C.cl("lei-marco-civil","Marco Civil da Internet","MCI")
D.c0f=new C.cl("lei-falencia","Lei de Fal\xeancias e Recupera\xe7\xe3o","LF")
D.c0b=new C.cl("lei-arbitragem","Lei de Arbitragem","LA")
D.c_M=new C.cl("lei-inquilinato","Lei do Inquilinato","LI")
D.bZI=new C.cl("lei-registros-publicos","Lei de Registros P\xfablicos","LRP")
D.c05=new C.cl("lc-loman","Lei Org\xe2nica da Magistratura","LOMAN")
D.c_A=new C.cl("lei-antiterrorismo","Lei Antiterrorismo","LAT")
D.c_T=new C.cl("lei-lindb","Lei de Introdu\xe7\xe3o \xe0s Normas do Direito Brasileiro","LINDB")
D.c0c=new C.cl("lei-crimes-hediondos","Lei de Crimes Hediondos","LCH")
D.c_C=new C.cl("lei-tortura","Lei de Tortura","LTort")
D.c08=new C.cl("lei-crimes-ambientais","Lei de Crimes Ambientais","LCA")
D.c0w=new C.cl("lrac","Lei de Racismo","LRac")
D.c00=new C.cl("lei-lavagem-dinheiro","Lei de Lavagem de Dinheiro","LLav")
D.bZZ=new C.cl("lei-processo-administrativo","Lei de Processo Administrativo Federal","LPAF")
D.c_n=new C.cl("lei-lrf","Lei de Responsabilidade Fiscal","LRF")
D.c_2=new C.cl("lei-acesso-informacao","Lei de Acesso \xe0 Informa\xe7\xe3o","LAI")
D.c0L=new C.cl("lei-acao-popular","Lei da A\xe7\xe3o Popular","LAP")
D.c_H=new C.cl("lei-contravencoes","Lei de Contraven\xe7\xf5es Penais","LCP")
D.c_q=new C.cl("ldb","Lei de Diretrizes e Bases da Educa\xe7\xe3o","LDB")
D.c0x=new C.cl("lomp","Lei Org\xe2nica do Minist\xe9rio P\xfablico","LOMP")
D.c_l=new C.cl("lei-sa","Lei das Sociedades por A\xe7\xf5es","LSA")
D.c0F=new C.cl("cpi","Lei de Propriedade Industrial","LPI")
D.c_W=new C.cl("lda","Lei de Direitos Autorais","LDA")
D.c_v=new C.cl("lei-anticorrupcao","Lei Anticorrup\xe7\xe3o Empresarial","LACE")
D.c_4=new C.cl("lei-concessoes","Lei de Concess\xf5es","LCon")
D.c_B=new C.cl("lei-ppp","Lei de PPPs","LPPP")
D.c_5=new C.cl("lei-habeas-data","Lei do Habeas Data","LHD")
D.c0q=new C.cl("lmi","Lei do Mandado de Injun\xe7\xe3o","LMI")
D.c0o=new C.cl("lpp","Lei dos Partidos Pol\xedticos","LPP")
D.c_w=new C.cl("lele","Lei das Elei\xe7\xf5es","LEle")
D.c_g=new C.cl("lei-ficha-limpa","Lei da Ficha Limpa","LFL")
D.c_Z=new C.cl("lei-crimes-financeiro","Lei de Crimes contra o Sistema Financeiro","LCSF")
D.bZK=new C.cl("lpt","Lei de Prote\xe7\xe3o de Testemunhas","LPT")
D.c_9=new C.cl("lpsu","Lei de Parcelamento do Solo Urbano","LPSU")
D.c_E=new C.cl("lalp","Lei de Aliena\xe7\xe3o Parental","LAlP")
D.c_G=new C.cl("lalim","Lei de Alimentos","LAlim")
D.bZQ=new C.cl("lcade","Lei do CADE / Antitruste","LCADE")
D.c0_=new C.cl("lsus","Lei do SUS","LSUS")
D.c_f=new C.cl("lbio","Lei de Biosseguran\xe7a","LBio")
D.c0C=new C.cl("lci","Lei de Crimes Inform\xe1ticos","LCI")
D.c_0=new C.cl("lc-inelegibilidades","Lei de Inelegibilidades","LIne")
D.bZT=new C.cl("lotcu","Lei Org\xe2nica do TCU","LOTCU")
D.c0n=new C.cl("lle","Lei de Liberdade Econ\xf4mica","LLE")
D.c_X=new C.cl("decreto-etica","C\xf3digo de \xc9tica do Servidor P\xfablico","CES")
D.c0B=new C.cl("lmls","Marco Legal das Startups","LMLS")
D.c07=new C.cl("lrt","Reforma Tribut\xe1ria","LRT")
D.c0d=new C.cl("lei-desapropriacao","Lei de Desapropria\xe7\xe3o","LDES")
D.bZY=new C.cl("lei-identificacao-criminal","Lei de Identifica\xe7\xe3o Criminal","LIC")
D.c_Q=new C.cl("lei-adpf","Lei da ADPF","ADPF")
D.c_7=new C.cl("lei-adi-adc","Lei da ADI e ADC","ADI/ADC")
D.c0m=new C.cl("lei-juizados-fazenda","Juizados Especiais da Fazenda P\xfablica","JEFP")
D.bZX=new C.cl("lei-juizados-federais","Juizados Especiais Federais","JEF")
D.c_S=new C.cl("lei-crimes-responsabilidade","Crimes de Responsabilidade","LCR")
D.c0z=new C.cl("lei-crimes-tributario","Crimes contra a Ordem Tribut\xe1ria","LCOT")
D.bZW=new C.cl("lei-defensoria","Lei Org\xe2nica da Defensoria P\xfablica","LODP")
D.c_U=new C.cl("lei-governo-digital","Lei do Governo Digital","LGD")
D.c_k=new C.cl("lei-residuos-solidos","Pol\xedtica Nacional de Res\xedduos S\xf3lidos","PNRS")
D.c_c=new C.cl("lei-superendividamento","Lei do Superendividamento","LSUPER")
D.c_N=new C.cl("lei-greve","Lei de Greve","LGREV")
D.c01=new C.cl("lei-prisao-temporaria","Lei de Pris\xe3o Tempor\xe1ria","LPTEMP")
D.bZU=new C.cl("lei-pacote-anticrime","Pacote Anticrime","PAC")
D.c0I=new C.cl("lei-meio-ambiente","Pol\xedtica Nacional do Meio Ambiente","PNMA")
D.c_b=new C.cl("lei-recursos-hidricos","Pol\xedtica Nacional de Recursos H\xeddricos","PNRH")
D.c_j=new C.cl("lei-mediacao","Lei de Media\xe7\xe3o","LMED")
D.c0a=new C.cl("lei-execucao-fiscal","Lei de Execu\xe7\xe3o Fiscal","LEF")
D.c_y=new C.cl("lei-henry-borel","Lei Henry Borel","LHB")
D.c0t=new C.cl("lei-escuta-protegida","Lei da Escuta Protegida","LEPPROT")
D.bZJ=new C.cl("lei-sinase","SINASE","SINASE")
D.c_o=new C.cl("lei-oscip","Lei das OSCIP","LOSCIP")
D.c0K=new C.cl("lei-beneficios","Lei de Benef\xedcios da Previd\xeancia","LBPS")
D.c0h=new C.cl("lei-custeio","Lei do Custeio da Seguridade Social","LCSS")
D.bZL=new C.cl("complementar","Lei da Previd\xeancia Complementar","LPC")
D.c_3=new C.cl("loas","Lei Org\xe2nica da Assist\xeancia Social","LOAS")
D.c_a=new C.cl("codigo-etica-oab-2015","C\xf3digo de \xc9tica e Disciplina da OAB","CED/2015")
D.c0l=new C.cl("regulamento-geral-oab","Regulamento Geral da OAB","RG/OAB")
D.c_s=new C.cl("provimento-205-2021-oab","Marketing e Publicidade na Internet","PROV. 205/21")
D.c0i=new C.cl("provimento-188-2018-oab","Investiga\xe7\xe3o Defensiva do Advogado","PROV. 188/18")
D.c_i=new C.cl("provimento-112-2006-oab","Sociedades de Advogados","PROV. 112/06")
D.c_6=new C.cl("provimento-144-2011-oab","Exame de Ordem Unificado","PROV. 144/11")
D.bZM=new C.cl("resolucao-02-2015-oab","Aprova\xe7\xe3o do C\xf3digo de \xc9tica","RES. 02/15")
D.c0r=new C.cl("resolucao-01-2011-oab","Regimento Interno do CFOAB","RES. 01/11")
D.agj=w([D.c_e,D.c_K,D.bZO,D.c_p,D.c0A,D.c0j,D.c0u,D.c06,D.c_F,D.c_D,D.c__,D.c0J,D.c09,D.c_x,D.c_r,D.c_L,D.c0H,D.c0v,D.c_O,D.c_J,D.c0y,D.c_V,D.c_u,D.bZN,D.c0D,D.c_d,D.bZS,D.c03,D.c04,D.c_1,D.c_8,D.c_I,D.c0E,D.bZV,D.c_R,D.c0g,D.c0p,D.bZP,D.c0k,D.c0s,D.c_Y,D.c_P,D.c_t,D.c_m,D.bZR,D.c02,D.c_z,D.c0e,D.c0G,D.c_h,D.c0f,D.c0b,D.c_M,D.bZI,D.c05,D.c_A,D.c_T,D.c0c,D.c_C,D.c08,D.c0w,D.c00,D.bZZ,D.c_n,D.c_2,D.c0L,D.c_H,D.c_q,D.c0x,D.c_l,D.c0F,D.c_W,D.c_v,D.c_4,D.c_B,D.c_5,D.c0q,D.c0o,D.c_w,D.c_g,D.c_Z,D.bZK,D.c_9,D.c_E,D.c_G,D.bZQ,D.c0_,D.c_f,D.c0C,D.c_0,D.bZT,D.c0n,D.c_X,D.c0B,D.c07,D.c0d,D.bZY,D.c_Q,D.c_7,D.c0m,D.bZX,D.c_S,D.c0z,D.bZW,D.c_U,D.c_k,D.c_c,D.c_N,D.c01,D.bZU,D.c0I,D.c_b,D.c_j,D.c0a,D.c_y,D.c0t,D.bZJ,D.c_o,D.c0K,D.c0h,D.bZL,D.c_3,D.c_a,D.c0l,D.c_s,D.c0i,D.c_i,D.c_6,D.bZM,D.c0r],x.C)
D.zs=w(["titulo","tema"],x.s)
D.cqH=w(["O que precisa existir antes do fato?","Crime e pena s\xe3o exig\xeancias separadas?","Decreto ou medida provis\xf3ria pode criar crime?","Juiz pode punir por analogia?"],x.s)
D.cow=w(["Legalidade: s\xf3 lei em sentido estrito, aprovada pelo Congresso, define crime e comina pena. Decreto, portaria e medida provis\xf3ria n\xe3o criam crime.","Anterioridade: essa lei precisa existir antes do fato. Lei criada depois n\xe3o volta para punir fato antigo, salvo se favorecer, que \xe9 o artigo 2.","S\xe3o duas prote\xe7\xf5es: sem lei anterior definindo, n\xe3o h\xe1 crime. Sem pena previamente cominada, n\xe3o h\xe1 pena.","Analogia em preju\xedzo da pessoa \xe9 proibida. Analogia em favor dela \xe9 admitida. A lei tamb\xe9m precisa ser clara, tipo penal vago demais fere a legalidade.","A Constitui\xe7\xe3o repete a regra no art. 5\xba, XXXIX."],x.s)
D.cot=w(["Explique sem olhar por que crime e pena aparecem em frases separadas.","Diga um exemplo de conduta de hoje e lei criada amanh\xe3.","Responda de cabe\xe7a: medida provis\xf3ria cria crime? Por qu\xea?"],x.s)
D.cIt=w([y.l,"Anterior vale para o crime e pr\xe9via vale para a pena.","Analogia s\xf3 para favorecer, nunca para punir."],x.s)
D.cnV=w(["Achar que basta existir lei: ela precisa ser anterior e j\xe1 trazer a pena.","Confundir anterioridade com proibi\xe7\xe3o absoluta de retroagir: lei ben\xe9fica retroage pelo artigo 2.","Trocar crime por pena na segunda frase."],x.s)
D.aFr=new C.DO(1,"Anterioridade da lei penal (legalidade)",y.U,"Olhe as duas frases antes de decorar: a primeira fala de crime, a segunda fala de pena. A palavra que manda nas duas \xe9 anterior, ou pr\xe9via. O artigo inteiro \xe9 uma trava contra puni\xe7\xe3o surpresa.",D.cqH,D.cow,D.cot,D.cIt,D.cnV,y.l,null)
D.c7q=w(["O que acontece quando a lei nova deixa de considerar o fato crime?","Lei nova mais ben\xe9fica alcan\xe7a fato antigo?","Senten\xe7a definitiva impede o benef\xedcio?","Lei nova mais severa pode retroagir?"],x.s)
D.ctU=w(["Caput, abolitio criminis: a lei posterior deixa de considerar o fato crime. Cessa a execu\xe7\xe3o da pena e os efeitos penais da condena\xe7\xe3o.","Os efeitos civis continuam: a obriga\xe7\xe3o de indenizar a v\xedtima n\xe3o some com a descriminaliza\xe7\xe3o.","Par\xe1grafo \xfanico, lei ben\xe9fica: qualquer favor da lei posterior se aplica aos fatos anteriores, mesmo com senten\xe7a transitada em julgado.","Quem aplica o benef\xedcio depois do tr\xe2nsito em julgado \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.","Lei posterior mais severa nunca retroage. Para ela vale a lei do tempo do fato."],x.s)
D.cMw=w(["Diferencie abolitio criminis de lei apenas mais ben\xe9fica.","Explique por que a senten\xe7a definitiva n\xe3o trava o benef\xedcio.","Diga o que cessa e o que continua na descriminaliza\xe7\xe3o."],x.s)
D.c78=w(["Descriminalizou, efeitos penais cessam.","Favoreceu, retroage mesmo ap\xf3s o tr\xe2nsito em julgado.","Piorou, n\xe3o retroage nunca."],x.s)
D.cy4=w(["Dizer que o tr\xe2nsito em julgado impede a lei ben\xe9fica: o par\xe1grafo \xfanico diz o contr\xe1rio.",y.X,"Confundir abolitio com lei ben\xe9fica: numa deixa de ser crime, na outra continua crime e s\xf3 melhora."],x.s)
D.aFq=new C.DO(2,"Lei penal no tempo",y.i,"Separe caput e par\xe1grafo \xfanico. O caput apaga o crime, o par\xe1grafo \xfanico melhora a situa\xe7\xe3o de quem j\xe1 praticou o fato. Nos dois casos a lei nova volta no tempo para ajudar.",D.c7q,D.ctU,D.cMw,D.c78,D.cy4,y.Q,null)
D.cOS=w(["Lei tempor\xe1ria nasce com prazo marcado?","Lei excepcional dura enquanto durar o qu\xea?","Acabou a vig\xeancia, quem praticou o fato escapa?","O fim do prazo \xe9 abolitio criminis?"],x.s)
D.ciy=w(["Lei tempor\xe1ria nasce com data para acabar escrita nela. Lei excepcional nasce para situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia.","Ultratividade: o fato praticado durante a vig\xeancia continua punido mesmo depois que o per\xedodo acaba ou a circunst\xe2ncia cessa.","Sem isso, bastaria esperar a lei caducar para escapar, e ela perderia a for\xe7a justamente quando mais precisava valer.","N\xe3o fere a regra do artigo 2: aplica-se a lei do tempo do fato, e o fim do prazo n\xe3o significa que o Estado deixou de considerar o fato crime."],x.s)
D.cdU=w(["Explique a diferen\xe7a entre lei tempor\xe1ria e lei excepcional com um exemplo de cada.","Diga por que esperar o prazo passar n\xe3o apaga a puni\xe7\xe3o.","Responda de cabe\xe7a: fim da lei tempor\xe1ria \xe9 abolitio? Por qu\xea?"],x.s)
D.cAb=w(["Tempor\xe1ria, prazo na lei. Excepcional, circunst\xe2ncia anormal.","Fato durante a vig\xeancia continua punido depois do fim.","Ultratividade vale para as duas."],x.s)
D.c7j=w(["Achar que expirada a lei tempor\xe1ria vale a abolitio criminis: o artigo 3 manda o contr\xe1rio.","Confundir lei excepcional, situa\xe7\xe3o anormal, com lei especial, mat\xe9ria espec\xedfica.","Dizer que a ultratividade s\xf3 vale para a tempor\xe1ria: vale para as duas."],x.s)
D.aFt=new C.DO(3,"Lei excepcional ou tempor\xe1ria",y.w,"Repare no embora do texto: mesmo depois de acabar, a lei especial continua valendo para o fato do tempo dela. Tempor\xe1ria tem prazo, excepcional depende da circunst\xe2ncia anormal.",D.cOS,D.ciy,D.cdU,D.cAb,D.c7j,y.C,null)
D.chJ=w(["O crime se conta pela conduta ou pelo resultado?","E se a v\xedtima morre dias depois do disparo?","Para que serve saber o tempo do crime?","Crime permanente muda a resposta?"],x.s)
D.cqW=w(["Teoria da atividade: considera-se praticado o crime no momento da a\xe7\xe3o ou da omiss\xe3o, ainda que outro seja o momento do resultado.","Exemplo: disparo em dezembro e morte em janeiro. O tempo do crime \xe9 dezembro.","Esse momento decide a lei aplic\xe1vel e a maioridade penal. Lei nova mais severa entre a a\xe7\xe3o e o resultado n\xe3o alcan\xe7a a conduta.",y.D,y.G],x.s)
D.czR=w(["Explique o exemplo do disparo e da morte em meses diferentes.","Diga duas coisas que o tempo do crime decide.","Diferencie tempo do crime, artigo 4, de lugar do crime, artigo 6."],x.s)
D.cPg=w(["Conduta manda no rel\xf3gio, resultado n\xe3o.","Maioridade e lei aplic\xe1vel se contam na a\xe7\xe3o ou omiss\xe3o.","Permanente dura enquanto durar a perman\xeancia."],x.s)
D.cWO=w(["Usar o momento do resultado: essa teoria n\xe3o foi a adotada para o tempo do crime.","Confundir artigo 4, tempo e atividade, com artigo 6, lugar e ubiquidade.","Contar a maioridade na morte da v\xedtima: conta na conduta."],x.s)
D.aFp=new C.DO(4,"Tempo do crime",y.I,"O artigo escolhe um rel\xf3gio s\xf3: o momento da a\xe7\xe3o ou da omiss\xe3o. O resultado pode vir depois e n\xe3o muda esse rel\xf3gio. Guarde o nome da teoria, atividade.",D.chJ,D.cqW,D.czR,D.cPg,D.cWO,y.L,null)
D.cqe=w(["Crime no Brasil se julga pela lei de quem?","Navio brasileiro p\xfablico \xe9 territ\xf3rio onde estiver?","E o navio brasileiro privado em porto estrangeiro?","Navio estrangeiro privado em porto brasileiro cai em qual lei?"],x.s)
D.cDk=w(["Regra geral, territorialidade: crime no territ\xf3rio nacional, solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo, se julga pela lei brasileira, respeitados tratados internacionais.","Par\xe1grafo 1\xba: embarca\xe7\xe3o e aeronave brasileiras p\xfablicas ou a servi\xe7o do governo s\xe3o extens\xe3o do territ\xf3rio onde quer que estejam.","Par\xe1grafo 1\xba, segunda parte: as brasileiras mercantes ou privadas s\xf3 s\xe3o extens\xe3o em alto-mar ou no espa\xe7o a\xe9reo correspondente. Em porto estrangeiro vale, em regra, a lei daquele pa\xeds.","Par\xe1grafo 2\xba: crime a bordo de aeronave estrangeira privada em pouso ou voo no Brasil, ou de embarca\xe7\xe3o estrangeira privada em porto ou mar territorial brasileiro, tamb\xe9m cai na lei brasileira.","Embaixada n\xe3o \xe9 territ\xf3rio estrangeiro: \xe9 territ\xf3rio brasileiro inviol\xe1vel, e quem protege o diplomata \xe9 a imunidade da pessoa."],x.s)
D.cjq=w(["Explique os tr\xeas blocos do artigo sem olhar.","Compare navio p\xfablico brasileiro e navio privado brasileiro em alto-mar e em porto estrangeiro.","Diga por que embaixada n\xe3o \xe9 territ\xf3rio do outro pa\xeds."],x.s)
D.cSu=w(["Territ\xf3rio nacional, lei brasileira.","Bandeira p\xfablica acompanha sempre, privada s\xf3 em alto-mar.","Estrangeiro privado aqui dentro, lei brasileira."],x.s)
D.cd2=w(["Dizer que embaixada estrangeira \xe9 territ\xf3rio do pa\xeds dela: \xe9 brasileiro inviol\xe1vel.",y.o,"Confundir mar territorial de 12 milhas com zona econ\xf4mica exclusiva, que n\xe3o \xe9 territ\xf3rio penal."],x.s)
D.aFs=new C.DO(5,"Territorialidade",y.O,"Leia em tr\xeas blocos: caput, crime no territ\xf3rio nacional. Par\xe1grafo 1\xba, navio e aeronave brasileiros como extens\xe3o. Par\xe1grafo 2\xba, estrangeiro privado que est\xe1 aqui dentro.",D.cqe,D.cDk,D.cjq,D.cSu,D.cd2,y.j,null)
D.R5=w([D.aFr,D.aFq,D.aFt,D.aFp,D.aFs],x.B)
D.bcZ=new P.a9W(2)
D.d6y=new A.dB([0,A5.uU,1,D.bcZ],A.D("dB<p,zk>"))
D.ddx=new C.Z0(null,null)
D.dkG=new A.B(B.jv,D.y6,null)
D.eqv=new A.H("Sem conte\xfado neste t\xf3pico.",null,B.fb,null,null,null,null,null,null,null,null)
D.dl5=new A.B(Bc.jw,D.eqv,null)
D.fhZ=new A.z("resumos-lei-seca-lei-vazia",x.O)
D.ej0=new A.H("Nenhuma lei com esse nome no cat\xe1logo.",null,B.ho,null,null,null,null,null,null,null,D.fhZ)
D.dln=new A.B(BA.N1,D.ej0,null)
D.egj=new A.H("Modo revis\xe3o: responda de cabe\xe7a e toque no passo para conferir.",null,O.bf,null,null,null,null,null,null,null,null)
D.dlT=new A.B(B.cm,D.egj,null)
D.eo7=new A.H("Nenhum fluxograma encontrado.",null,Ae.oi,null,null,null,null,null,null,null,null)
D.dlU=new A.B(B.ih,D.eo7,null)
D.ef1=new A.H("Modo revis\xe3o: responda de cabe\xe7a e toque para conferir.",null,O.bf,null,null,null,null,null,null,null,null)
D.dlV=new A.B(AE.me,D.ef1,null)
D.bz5=new A.a8(AF.pj,26,B.ao,null,null,null)
D.dmo=new A.B(AD.kJ,D.bz5,null)
D.Br=new C.MQ(0,"conceitos")
D.dDx=new A.W(D.Br,"Conceitual")
D.tA=new C.MQ(1,"cornell")
D.dDy=new A.W(D.tA,"Cornell")
D.tB=new C.MQ(2,"feynman")
D.dDz=new A.W(D.tB,"Feynman")
D.aB6=new C.MQ(3,"sq3r")
D.dDA=new A.W(D.aB6,"SQ3R")
D.aB7=new C.MQ(4,"comparativas")
D.dDB=new A.W(D.aB7,"Comparativas")
D.aB8=new C.MQ(5,"fluxograma")
D.dDC=new A.W(D.aB8,"Fluxograma")
D.dH2=new A.aK(B.nq,AH.rr,"CIV")
D.dH4=new A.aK(B.m9,B.ll,"assets/images/praticar/resumos-hero.webp")
D.dH6=new A.aK(B.dQ,Au.yW,"DESP")
D.dH9=new A.aK("M\xe9todo","Pal\xe1cio da Mem\xf3ria","Guarde cada regra num lugar do pal\xe1cio.")
D.dHb=new A.aK(B.ea,B2.pq,"TRIB")
D.dHd=new A.aK(B.qL,B.Ey,"PREV")
D.dHg=new A.aK("M\xe9todo","Conceitual","Domine os conceitos. Fixe o essencial.")
D.dHk=new A.aK(Ak.xz,B3.v3,"EMP")
D.bsW=new A.ah(984875,"MaterialIcons",!1)
D.dHq=new A.aK(B.xS,D.bsW,"PT")
D.dHD=new A.aK(B.dQ,Ap.a_h,"assets/images/fluxogramas-painel.webp")
D.dHJ=new A.aK(S.p0,AT.Ph,"DH")
D.dHK=new A.aK(B.xv,F.P5,"FIN")
D.dHM=new A.aK(B.d0,B.cn,"LPE")
D.dHT=new A.aK(B.bl,A8.iN,"assets/images/cornell-painel.webp")
D.dHV=new A.aK(B.ft,B4.v5,"AMB")
D.dHW=new A.aK(B.nn,Bp.nb,"assets/images/praticar/resumos-hero.webp")
D.dHX=new A.aK(B.bl,B.bW,"PC")
D.dIc=new A.aK("Tabelas","Comparativas","Compare lado a lado sem confundir.")
D.dIg=new A.aK(B.ao,A_.qC,"assets/images/praticar/resumos-hero.webp")
D.dIk=new A.aK(B.fs,B.co,"FORM")
D.dIn=new A.aK(B.fs,B.p1,"assets/images/sq3r-painel.webp")
D.dIz=new A.aK(AI.jm,BT.lt,"PORT")
D.dIM=new A.aK(B5.YZ,B.v4,"POL")
D.dIU=new A.aK("M\xe9todo","Mapas Mentais","O artigo inteiro em ramos, de uma vez.")
D.dJ1=new A.aK("M\xe9todo","Cornell","Perguntas, anota\xe7\xf5es e s\xedntese para revisar.")
D.dJ4=new A.aK(B.qz,B.eg,"CF")
D.brl=new A.ah(61474,"MaterialIcons",!1)
D.dJ9=new A.aK(B.kx,D.brl,"TRAB")
D.dJc=new A.aK(B.jq,B.ev,"PEN")
D.dJh=new A.aK(B.cA,B.eg,"PP")
D.dJs=new A.aK("M\xe9todo","Feynman","Explique simples e descubra as lacunas.")
D.dJB=new A.aK("M\xe9todo","Fluxogramas","Se acontecer isso, o caminho \xe9 este.")
D.dJI=new A.aK(B.jZ,B.pp,"INT")
D.dJJ=new A.aK(B.ar,Bl.lj,"assets/images/feynman-painel.webp")
D.dJL=new A.aK(B.kv,Au.yR,"URB")
D.dJV=new A.aK("M\xe9todo","SQ3R","Explore, pergunte, leia, recite e revise.")
D.dJX=new A.aK(B.m9,B.fW,"TEO")
D.dJY=new A.aK(B.k4,Bv.nN,"ADM")
D.dK_=new A.aK(S.p0,F.ub,"assets/images/comparativas-painel.webp")
D.dKc=new A.aK(B.ao,B.aV,"RES")
D.dKg=new A.aK(B.nq,B.P4,"CONC")
D.B8=new A.H("Abrir",null,B.h4,null,null,null,null,null,null,null,null)
D.cXN=w([D.a4Z,B.N,D.B8,W.pu],x.p)
D.dO7=new A.dn(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.cXN,null)
D.dPx=new C.aIl(null)
D.dPy=new C.aIm(null)
D.dPN=new C.aIn(null)
D.dPO=new C.aIo(null)
D.dPP=new C.aIp(null)
D.dhK={texto_lei:0,lei:1,texto_artigo:2,pegadinhas:3,frase_guardar:4,frase_para_guardar:5,titulo:6,imagem_url:7,imagem:8}
D.dR5=new A.c0(D.dhK,9,A.D("c0<c>"))
D.dUE=new A.aa(44,44,F.a4p,null)
D.dY_=new P.RQ(B.A,B.A,B.A,B.A,Q.oB,Q.oB,B.cM)
D.e1i=new A.u(!0,A0.es,null,null,null,null,14,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1k=new A.u(!0,B.f,null,null,null,null,17,B.al,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1L=new A.u(!0,B.a5,null,null,null,null,15,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1S=new A.u(!0,B.f,null,null,null,null,13,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e24=new A.u(!0,B.L,null,null,null,null,26,B.ef,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.q4=new A.u(!0,B.a5,null,null,null,null,15,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2V=new A.u(!0,B.a5,null,null,null,null,15,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4k=new A.u(!0,B.eH,null,null,null,null,10.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4G=new A.u(!0,B.bh,null,null,null,null,15,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.UO=new A.u(!0,B.a5,null,null,null,null,15,null,B.bG,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5q=new A.u(!0,B.f,null,null,null,null,24,B.al,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5U=new A.u(!0,AA.hu,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.a_S=new A.F(1,0.9254901960784314,0.9882352941176471,0.796078431372549,B.p)
D.e6t=new A.u(!0,D.a_S,null,null,null,null,12,B.V,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axa=new A.u(!0,A9.m6,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e76=new A.u(!0,AO.Cu,null,null,null,null,12,B.V,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e77=new A.u(!0,B.a6,null,null,null,null,10,null,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axk=new A.u(!0,B.a3,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axo=new A.u(!0,D.nc,null,null,null,null,13,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axp=new A.u(!0,B.a5,null,null,null,null,14,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8b=new A.u(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,AL.abq,null,null,null)
D.e8q=new A.u(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9i=new A.u(!0,B.L,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eax=new A.u(!0,B.xD,null,null,null,null,12,B.V,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.B4=new A.u(!0,A0.es,null,null,null,null,12,B.V,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebH=new A.u(!0,D.nc,null,null,null,null,16,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebW=new A.u(!0,B.a5,null,null,null,null,14.5,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ayf=new A.u(!0,B.bh,null,null,null,null,13,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecP=new A.u(!0,B.a6,null,null,null,null,9.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edr=new A.u(!0,B.bh,null,null,null,null,16,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edN=new A.u(!0,A8.iN,null,null,null,null,15,B.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeh=new A.u(!0,B.f,null,null,null,null,15,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeo=new A.u(!0,B.a6,null,null,null,null,14,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3J=new A.u(!0,D.a_S,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeY=new A.H("Fluxograma, responda SIM ou N\xc3O e siga o caminho",null,D.e3J,null,null,null,null,null,null,null,null)
D.qa=new A.H("Exportar PDF",null,null,null,null,null,null,null,null,null,null)
D.e6D=new A.u(!0,B.m8,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.egg=new A.H("M\xe9todo Feynman, explique simples e descubra as lacunas",null,D.e6D,null,null,null,null,null,null,null,null)
D.e8V=new A.u(!0,B.a6,null,null,null,null,12.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.egC=new A.H("O acervo de resumos jur\xeddicos \xe9 atualizado constantemente com doutrina selecionada, jurisprud\xeancia recente e foco em aprova\xe7\xe3o.",null,D.e8V,null,null,null,null,null,null,null,null)
D.e9k=new A.u(!0,B.a3,null,null,null,null,11,B.V,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.egZ=new A.H("TEXTO DA LEI",null,D.e9k,null,null,null,null,null,null,null,null)
D.eie=new A.H("Nenhuma disciplina fundamental com esse nome.",null,Y.fa,null,null,null,null,null,null,null,null)
D.awH=new A.u(!0,B.bl,null,null,null,null,13,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ekI=new A.H("Anota\xe7\xf5es",null,D.awH,null,null,null,null,null,null,null,null)
D.elI=new A.H("Abrindo o resumo...",null,Ax.mV,null,null,null,null,null,null,null,null)
D.enY=new A.H("N\xe3o foi poss\xedvel abrir",null,Ay.bY,null,null,null,null,null,null,null,null)
D.eoE=new A.H("Disciplinas fundamentais para estudo di\xe1rio:",null,Y.fa,null,null,null,null,null,null,null,null)
D.eoX=new A.H("Perguntas",null,D.awH,null,null,null,null,null,null,null,null)
D.e0_=new A.u(!0,A9.m6,null,null,null,null,11,B.V,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ep5=new A.H("PEGADINHAS",null,D.e0_,null,null,null,null,null,null,null,null)
D.eaN=new A.u(!0,D.nc,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eqZ=new A.H("Fechar",null,D.eaN,null,null,null,null,null,null,null,null)
D.eta=new A.H("Pesquisar fluxograma",null,B.bu,null,null,null,null,null,null,null,null)
D.aUc=new A.F(1,0.8588235294117647,0.9176470588235294,0.996078431372549,B.p)
D.e1H=new A.u(!0,D.aUc,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eti=new A.H("M\xe9todo Cornell, perguntas, anota\xe7\xf5es e s\xedntese",null,D.e1H,null,null,null,null,null,null,null,null)
D.evb=new A.H("Percorrer de novo",null,null,null,null,null,null,null,null,null,null)
D.fbI=new A.z("feynman-cp-exportar-pdf-todos",x.O)
D.fbK=new A.z("resumos-lei-seca-busca-artigo",x.O)
D.fbM=new A.z("resumos-areas-carrossel",x.O)
D.fc9=new A.z("resumos-capa-materia-codigo",x.O)
D.fcl=new A.z("resumos-temas-progresso-barra",x.O)
D.fcN=new A.z("resumos-busca",x.O)
D.fd3=new A.z("resumos-feynman-lei-seca",x.O)
D.fdA=new A.z("resumos-areas-todas",x.O)
D.fdS=new A.z("resumos-ouvir",x.O)
D.fdV=new A.z("resumos-lei-seca-contagem",x.O)
D.fe7=new A.z("resumos-temas-progresso",x.O)
D.few=new A.z("resumos-lei-seca-secao",x.O)
D.feO=new A.z("fluxograma-cp-resultado",x.O)
D.aAd=new A.z("resumos-alerta-prova",x.O)
D.ff8=new A.z("resumos-lei-seca-folha-tentar-de-novo",x.O)
D.ffu=new A.z("cornell-cp-modo-revisao",x.O)
D.ffG=new A.z("conceituais-cp-barra",x.O)
D.ffI=new A.z("resumos-lei-seca-busca-lei",x.O)
D.ffJ=new A.z("cornell-cp-exportar-pdf-todos",x.O)
D.ffQ=new A.z("fluxograma-cp-recomecar",x.O)
D.ffU=new A.z("fluxograma-cp-exportar-pdf-todos",x.O)
D.ffW=new A.z("fluxograma-codigo-penal-secao",x.O)
D.fgi=new A.z("fluxograma-cp-busca-campo",x.O)
D.fgp=new A.z("fluxograma-cp-sim",x.O)
D.fgH=new A.z("resumos-feynman-sumulas",x.O)
D.fgI=new A.z("resumos-continuar",x.O)
D.fhj=new A.z("fluxograma-cp-nao",x.O)
D.fhF=new A.z("cornell-codigo-penal-secao",x.O)
D.fi4=new A.z("resumos-tentar-de-novo",x.O)
D.aAj=new A.z("resumos-atlas-vazio",x.O)
D.fix=new A.z("resumos-estatisticas-metodo",x.O)
D.fiy=new A.z("conceituais-codigo-penal-secao",x.O)
D.fiV=new A.z("resumos-erro-topico",x.O)
D.fjc=new A.z("feynman-codigo-penal-secao",x.O)
D.fjk=new A.z("resumo-concluir",x.O)
D.fjC=new A.z("resumos-folha-risquinho",x.O)
D.fjN=new A.z("resumos-lei-seca-mostrar-mais",x.O)
D.fkw=new A.z("resumos-lei-seca-ver-todas",x.O)
D.fla=new A.z("resumos-carregando-topico",x.O)
D.flP=new A.z("resumos-lei-seca-tentar-de-novo",x.O)
D.fme=new A.z("conceituais-cp-progresso",x.O)
D.fmf=new A.z("feynman-cp-modo-revisao",x.O)
D.fmp=new A.z("resumos-areas-ver-todos",x.O)
D.fms=new A.z("resumos-em-alta-vazio",x.O)
D.fmU=new At.T1(1,B.d1,null)
D.fmV=new At.T1(32,B.a0,null)})();(function staticFields(){$.a4U=A.J(x.N,A.D("+(aD,lO)"))
$.dSM=A.J(x.N,A.D("a6<lO?>"))
$.emN=A.J(x.N,A.D("+(aD,L<mv>)"))
$.emM=A.J(x.N,A.D("+(aD,mv)"))})();(function lazyInitializers(){var w=a.lazyFinal
w($,"fl7","efY",()=>A.kR("indiceBuscaResumos"))})()};
(a=>{a["GH6VEOhocdlFrYtNfSme18A5qNY="]=a.current})($__dart_deferred_initializers__);