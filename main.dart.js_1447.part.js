((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Aj,AJ,Aa,F,Ak,AK,AL,AM,A0,R,V,AN,Ab,AO,Al,A1,AP,AQ,Am,An,H,AR,AS,AT,Ac,Ao,Ap,Aq,I,W,Ar,AU,As,Ad,C={
e9j(d,e,f,g,h,i,j){return new C.UL(d,j,h,i,g,e,f,null)},
kj(d){var w
switch(d){case"cornell":w=D.dHN
break
case"feynman":w=D.dJD
break
case"sq3r":w=D.dIh
break
case"comparativas":w=D.dJU
break
case"fluxograma":w=D.dHx
break
case"mapas":w=D.dHQ
break
case"palacio":w=D.dGZ
break
default:w=D.dIa
break}return w},
ki(d){var w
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
Dm(d){var w
switch(C.ki(d)){case"cornell":w="Cornell"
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
Dg(d){var w=d.d
if(w==null)w=""
return new A.ab(A.a([d.a,d.b,d.c,w],x.s),A.ets(),x.e).a5(0,"|")},
Ac(d){var w,v,u,t,s,r,q,p=null,o=A.a(d.split("|"),x.s)
if(J.aq(o)<4)return p
try{v=o
u=A.a3(v).i("ab<1,c>")
t=A.I(new A.ab(v,A.etr(),u),u.i("au.E"))
w=t
if(J.v(w,1).length===0||J.v(w,2).length===0)return p
v=J.v(w,0)
u=J.v(w,1)
s=J.v(w,2)
r=J.v(w,3).length===0?p:J.v(w,3)
return new E.hU(v,u,s,r,p,p,p,p,p,p)}catch(q){return p}},
evF(d){var w,v,u,t,s,r,q,p,o,n,m=null,l="C\xf3digo Penal"
if(d<1||d>5)return m
w=""+d
v=A3.euP("",l,w,"CP","","")
u="## Ideia central\n"+(v.b+"\n")+"\n"+(v.c+"\n")
for(t=v.d,s=t.length,r=0;r<s;++r){q=t[r]
u=u+"\n"+("## "+q.a+"\n")+(q.b+"\n")}u=u+"\n"+("## Exemplo, "+v.x+"\n")+(v.y+"\n")
t=v.w
s=t.length
if(s!==0){u+="\n## Pegadinhas\n"
for(r=0;r<s;++r){p=t[r]
u+="- **"+p.a+".** "+p.b+"\n"}}t=A.a([],x.s)
for(s=v.r,o=s.length,r=0;r<s.length;s.length===o||(0,A.J)(s),++r){n=s[r]
t.push("## "+n.a+"\n"+n.b)}return new E.hU("cp-art-"+w+"-conceitual","Direito Penal",l,"Art. "+w+"\xba, "+v.a,d,u.charCodeAt(0)==0?u:u,m,B.c.a5(t,"\n\n"),m,m)},
ev_(d){var w,v,u,t=d.toLowerCase()
for(w=0;w<27;++w){v="\xe0\xe1\xe2\xe3\xe4\xe5\xe8\xe9\xea\xeb\xec\xed\xee\xef\xf2\xf3\xf4\xf5\xf6\xf9\xfa\xfb\xfc\xe7\xf1\xfd\xff"[w]
u="aaaaaaeeeeiiiiooooouuuucnyy"[w]
t=A.a5(t,v,u)}return t},
eDk(d){var w=J.R(d),v=E.iP(w.h(d,"area"))
w=E.b5r(w.h(d,"total"))
return new C.ln(v,w==null?0:w)},
e5t(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="conteudo",j="resumo_geral",i=A.a([],x.eJ),h=J.R(d),g=h.h(d,"perguntas"),f=x.j
if(f.b(g))for(w=J.ag(g),v=x.f;w.t();){u=w.gC(w)
if(v.b(u)){t=J.R(u)
s=t.h(u,"pergunta")
r=s==null?l:B.b.p(J.a_(s))
if(r==null)r=""
if(r.length!==0){t=t.h(u,"resposta")
t=t==null?l:B.b.p(J.a_(t))
i.push(new C.acP(r,t==null?"":t))}}else{t=u==null
s=t?l:B.b.p(J.a_(u))
if((s==null?"":s).length!==0){t=t?l:B.b.p(J.a_(u))
i.push(new C.acP(t==null?"":t,""))}}}q=A.a([],x.gG)
p=h.h(d,"anotacoes")
if(f.b(p))for(w=J.ag(p),v=x.f;w.t();){o=w.gC(w)
if(v.b(o)){t=J.v(o,k)
t=t==null?l:B.b.p(J.a_(t))
t=(t==null?"":t).length!==0}else t=!1
if(t){t=J.R(o)
s=t.h(o,"topico")
s=s==null?l:B.b.p(J.a_(s))
if(s==null)s=""
t=t.h(o,k)
t=t==null?l:B.b.p(J.a_(t))
q.push(new C.awi(s,t==null?"":t))}}n=A.a([],x.s)
m=h.h(d,"palavras_chave")
if(f.b(m))B.c.v(n,J.bI(m,E.f8v(),x.N).bI(0,new C.bgq()))
return new C.bgp(n,i,q,E.iP(h.h(d,j)).length===0?l:E.iP(h.h(d,j)))},
e66(d){var w="revisao_final",v=new C.bm9(),u=J.R(d),t=E.iP(u.h(d,"conceito")),s=E.iP(u.h(d,"explicacao_simples")),r=v.$3(u.h(d,"lacunas"),"ponto","explicacao")
v=v.$3(u.h(d,"analogias"),"analogia","relacao")
return new C.bm8(t,s,r,v,E.iP(u.h(d,w)).length===0?null:E.iP(u.h(d,w)))},
ejr(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
for(w=A.M(d),v=new A.ba(d,d.gD(d),w.i("ba<b7.E>")),u=x.f,w=w.i("b7.E"),t=x.N,s=x.z,r=i,q=r;v.t();){p=v.d
if(p==null)p=w.a(p)
o=J.R(p)
n=o.h(p,"conteudo")
if(u.b(n))m=J.cL(n,t,s)
else m=typeof n=="string"&&n.length!==0?J.cL(u.a(B.R.bw(0,n,i)),t,s):i
if(m==null)continue
l=o.h(p,"metodo")
l=l==null?i:B.b.p(J.a_(l))
if((l==null?"":l)==="cornell"){k=C.e5t(m)
p=!1
if(k.a.length===0)if(k.b.length===0)if(k.c.length===0){p=k.d
p=p==null||p.length===0}if(!p)q=k}else{p=o.h(p,"metodo")
p=p==null?i:B.b.p(J.a_(p))
if((p==null?"":p)==="feynman"){j=C.e66(m)
if(!j.gqf())r=j}}}return new C.YV(q,r)},
f0m(d){var w,v,u,t,s=A.K(x.N,x.S)
for(w=J.ag(d);w.t();){v=J.v(w.gC(w),"area")
u=v==null?null:B.b.p(J.a_(v))
if(u==null)u=""
if(u.length===0)continue
v=s.h(0,u)
s.n(0,u,(v==null?0:v)+1)}w=s.$ti.i("bw<1,2>")
w=A.eQ(new A.bw(s,w),new C.dTM(),w.i("L.E"),x.U)
t=A.I(w,A.M(w).i("L.E"))
B.c.bg(t,new C.dTN())
return t},
b6v(){var w=0,v=A.m(x.eP),u,t=2,s=[],r,q,p,o,n,m,l
var $async$b6v=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
p=$.b4().b
p===$&&A.e()
w=7
return A.b(p.rK("get_resumos_areas_counts",x.z).aH(0,B.bh),$async$b6v)
case 7:r=e
p=J.dE(x.j.a(r),x.P)
p=new A.ab(p,C.evG(),A.M(p).i("ab<b7.E,ln>")).bI(0,new C.dVT())
o=A.I(p,p.$ti.i("L.E"))
B.c.bg(o,new C.dVU())
q=o
if(J.aq(q)!==0){u=q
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
return A.b(E.b5U("area",B.GX),$async$b6v)
case 8:u=l.f0m(e)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b6v,v)},
dVv(d){var w=0,v=A.m(x.Z),u,t,s,r
var $async$dVv=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=B.b.p(d)
s=A.a5(s,"%","")
t=A.a5(s,","," ")
if(t.length<2){u=D.add
w=1
break}s=$.b4().b
s===$&&A.e()
r=J
w=3
return A.b(s.a1("resumos_juridicos").aB(0,"id, area, tema, subtema, ordem_subtema").jq("area.ilike.%"+t+"%,tema.ilike.%"+t+"%,subtema.ilike.%"+t+"%").co(80).aH(0,B.bh),$async$dVv)
case 3:s=r.dE(f,x.P)
s=new A.ab(s,E.ecG(),A.M(s).i("ab<b7.E,hU>")).bI(0,new C.dVw())
s=A.I(s,s.$ti.i("L.E"))
u=s
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dVv,v)},
dWD(d,e,f,g){var w=0,v=A.m(x.d),u,t,s,r
var $async$dWD=A.i(function(h,i){if(h===1)return A.j(i,v)
for(;;)switch(w){case 0:r=$.b4().b
r===$&&A.e()
t=r.a1("resumos_juridicos").aB(0,"id, area, tema, subtema, ordem_subtema, markdown, exemplos, termos")
r=B.b.p(e)
if(r.length!==0)t=t.ab("id",r)
else{if(d.length!==0)t=t.ab("area",d)
if(g.length!==0)t=t.ab("tema",g)
if(f.length!==0)t=t.ab("subtema",f)}r=t.co(1).ew().aH(0,B.bh)
w=3
return A.b(r,$async$dWD)
case 3:s=i
if(s==null){u=null
w=1
break}u=E.ekN(J.cL(x.f.a(s),x.N,x.z))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dWD,v)},
dWl(d){return C.f1R(d)},
f1R(d){var w=0,v=A.m(x.g6),u,t,s,r
var $async$dWl=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=$.b4().b
t===$&&A.e()
s=C
r=J
w=3
return A.b(t.a1("resumo_metodologias").aB(0,"metodo, conteudo").ab("resumo_id",d).aH(0,B.bh),$async$dWl)
case 3:u=s.ejr(r.dE(f,x.P))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dWl,v)},
av5(d,e){return C.f4z(d,e)},
f4z(b5,b6){var w=0,v=A.m(x.P),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$av5=A.i(function(b8,b9){if(b8===1){s.push(b9)
w=t}for(;;)switch(w){case 0:b1=$.b4().b
b1===$&&A.e()
r=b1
q=r.gaP().e.a
if(q==null)throw A.y(D.bpu)
t=4
w=7
return A.b(r.a1("resumo_metodologias").aB(0,"conteudo").ab("resumo_id",b5.a).ab("metodo",b6).ew().aH(0,B.bh),$async$av5)
case 7:p=b9
b1=p
o=b1==null?null:J.v(b1,"conteudo")
if(x.f.b(o)&&J.c5(o)){b1=J.cL(o,x.N,x.z)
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
d=A.a6(["Authorization","Bearer "+q.c],e,e)
a0=x.z
a1=A.a6(["role","system","content","Voc\xea \xe9 um professor de direito muito did\xe1tico. Escreva em portugu\xeas do Brasil com acentua\xe7\xe3o completa e correta em todas as palavras, nunca sem acentos. Retorne apenas JSON puro sem blocos de markdown."],e,a0)
a2=b5.f
if(a2==null)a2=""
a3=a2.length>2e4?B.b.Z(a2,0,2e4):a2
a4="LEGISLA\xc7\xc3O: "+b5.b+" / "+b5.c+" / "+A.n(b5.d)+"\nRESUMO ORIGINAL: "+a3+"\n\n"
w=12
return A.b(b1.kw("assistente-juridica",BI.dXn(A.a([a1,A.a6(["role","user","content",b6==="cornell"?a4+'Crie um resumo usando o M\xe9todo Cornell. Retorne ESTRITAMENTE JSON:\n{\n  "palavras_chave": ["...", "..."],\n  "perguntas": [\n    { "pergunta": "...", "resposta": "..." }\n  ],\n  "anotacoes": [\n    { "topico": "...", "conteudo": "..." }\n  ],\n  "resumo_geral": "..."\n}':a4+'Crie um resumo usando a T\xe9cnica Feynman. Retorne ESTRITAMENTE JSON:\n{\n  "conceito": "...",\n  "explicacao_simples": "...",\n  "lacunas": [\n    { "ponto": "...", "explicacao": "..." }\n  ],\n  "analogias": [\n    { "analogia": "...", "relacao": "..." }\n  ],\n  "revisao_final": "..."\n}'],e,a0)],x.t),"resumos"),d).aH(0,B.MJ),$async$av5)
case 12:m=b9
n=m.a
t=2
w=11
break
case 9:t=8
b3=s.pop()
b1=A.a2(b3)
if(b1 instanceof A.wj){l=b1
if(l.a===403)throw A.y(D.bpw)
if(l.a===429)throw A.y(D.bpv)
throw A.y(D.uV)}else throw A.y(D.uV)
w=11
break
case 8:w=2
break
case 11:if(typeof n=="string")try{n=B.R.bw(0,n,null)}catch(b7){k=A.a2(b7)
j=A.ak(b7)}b1=x.f
a3=""
if(b1.b(n)){if(J.v(n,"error")!=null)throw A.y(D.uV)
a5=J.v(n,"choices")
if(x.j.b(a5)){e=J.R(a5)
e=e.gbF(a5)&&b1.b(e.gN(a5))}else e=!1
if(e){a6=J.v(b1.a(J.eH(a5)),"message")
if(b1.b(a6)){e=J.v(a6,"content")
a3=B.b.p(A.n(e==null?"":e))}}if(a3.length===0){e=J.v(n,"reply")
if(e==null)e=J.v(n,"text")
a3=B.b.p(A.n(e==null?"":e))}}if(a3.length===0)throw A.y(D.uV)
e=A.a5(a3,"```json","")
a7=B.b.p(A.a5(e,"```",""))
a8=B.b.ca(a7,"{")
a9=B.b.nQ(a7,"}")
b0=B.R.bw(0,a8>=0&&a9>=a8?B.b.Z(a7,a8,a9+1):a7,null)
if(!b1.b(b0))A.az(D.uV)
b1=x.N
i=J.cL(b0,b1,x.z)
if(!(b6==="cornell"?!C.e5t(i).gqf():!C.e66(i).gqf()))throw A.y(D.uV)
t=14
w=17
return A.b(r.a1("resumo_metodologias").hD(A.a6(["resumo_id",b5.a,"metodo",b6,"conteudo",i],b1,x.aU),"resumo_id,metodo").aH(0,B.ds),$async$av5)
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
return A.l($async$av5,v)},
emA(d,e,f,g,h,i,j,k,l,m){return new C.CC(l,i,j,k,e,g,d,f,h,m,null)},
b5V(d){var w=E.dC(d)
if(B.b.k(w,"lei penal especial"))return D.dHG
if(B.b.k(w,"processual penal"))return D.dJb
if(B.b.k(w,"penal"))return D.dJ6
if(B.b.k(w,"processual civil"))return D.dHR
if(B.b.k(w,"civil"))return D.dGX
if(B.b.k(w,"constitucional"))return D.dIZ
if(B.b.k(w,"administrativo"))return D.dJS
if(B.b.k(w,"tributario"))return D.dH5
if(B.b.k(w,"processual do trabalho"))return D.dHk
if(B.b.k(w,"trabalho"))return D.dJ3
if(B.b.k(w,"empresarial"))return D.dHe
if(B.b.k(w,"financeiro"))return D.dHE
if(B.b.k(w,"previdenciario"))return D.dH7
if(B.b.k(w,"ambiental"))return D.dHP
if(B.b.k(w,"urbanistico"))return D.dJF
if(B.b.k(w,"humanos"))return D.dHD
if(B.b.k(w,"internacional"))return D.dJC
if(B.b.k(w,"desportivo"))return D.dH0
if(B.b.k(w,"portugues"))return D.dIt
if(B.b.k(w,"politicas publicas"))return D.dIG
if(B.b.k(w,"formacao"))return D.dIe
if(B.b.k(w,"teoria")||B.b.k(w,"filosofia"))return D.dJR
if(B.b.k(w,"concorrencial"))return D.dKa
return D.dK6},
UL:function UL(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b0v:function b0v(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cWJ:function cWJ(d){this.a=d},
cWK:function cWK(d){this.a=d},
cWI:function cWI(d,e){this.a=d
this.b=e},
cWL:function cWL(d){this.a=d},
cWH:function cWH(){},
GP:function GP(d,e){this.c=d
this.a=e},
c6q:function c6q(d){this.a=d},
aRV:function aRV(d,e){this.b=d
this.a=e},
a2j:function a2j(d,e){this.c=d
this.a=e},
a2k:function a2k(d,e){this.c=d
this.a=e},
ccr:function ccr(d){this.a=d},
ccs:function ccs(d){this.a=d},
TU:function TU(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
akD:function akD(d){var _=this
_.d=d
_.e=!0
_.f=!1
_.c=_.a=null},
cnt:function cnt(d){this.a=d},
cnu:function cnu(d,e){this.a=d
this.b=e},
cnv:function cnv(d){this.a=d},
cnx:function cnx(d,e){this.a=d
this.b=e},
cnw:function cnw(d){this.a=d},
MM:function MM(d,e){this.a=d
this.b=e},
ln:function ln(d,e){this.a=d
this.b=e},
acP:function acP(d,e){this.a=d
this.b=e},
awi:function awi(d,e){this.a=d
this.b=e},
bgp:function bgp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bgq:function bgq(){},
K2:function K2(d,e){this.a=d
this.b=e},
bm8:function bm8(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bm9:function bm9(){},
YV:function YV(d,e){this.a=d
this.b=e},
dTM:function dTM(){},
dTN:function dTN(){},
dVT:function dVT(){},
dVU:function dVU(){},
dVw:function dVw(){},
J4:function J4(d){this.a=d},
ab3:function ab3(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.r=f
_.w=g
_.x=h
_.a=i},
alt:function alt(d,e){var _=this
_.d=d
_.e="resumo"
_.f=1.05
_.w=_.r=!1
_.x=!0
_.y=!1
_.Q=_.z=null
_.as=e
_.c=_.a=_.at=null},
cs7:function cs7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cs6:function cs6(d){this.a=d},
cs8:function cs8(d){this.a=d},
crW:function crW(d,e){this.a=d
this.b=e},
crX:function crX(d){this.a=d},
crV:function crV(d,e){this.a=d
this.b=e},
csn:function csn(d,e){this.a=d
this.b=e},
cso:function cso(d,e){this.a=d
this.b=e},
cs9:function cs9(d,e){this.a=d
this.b=e},
csa:function csa(d,e){this.a=d
this.b=e},
csb:function csb(d){this.a=d},
csf:function csf(d,e){this.a=d
this.b=e},
csg:function csg(d,e,f){this.a=d
this.b=e
this.c=f},
csh:function csh(d,e){this.a=d
this.b=e},
csi:function csi(d){this.a=d},
csd:function csd(d){this.a=d},
cse:function cse(d){this.a=d},
csc:function csc(d){this.a=d},
cs5:function cs5(d,e,f){this.a=d
this.b=e
this.c=f},
cs4:function cs4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
csm:function csm(d,e){this.a=d
this.b=e},
csk:function csk(d,e){this.a=d
this.b=e},
csl:function csl(d){this.a=d},
csj:function csj(d){this.a=d},
csr:function csr(){},
css:function css(d){this.a=d},
cst:function cst(d){this.a=d},
csu:function csu(d,e){this.a=d
this.b=e},
csq:function csq(d,e){this.a=d
this.b=e},
csv:function csv(){},
csx:function csx(d){this.a=d},
csw:function csw(d){this.a=d},
cs2:function cs2(){},
cs3:function cs3(d){this.a=d},
csy:function csy(){},
csp:function csp(d){this.a=d},
cs_:function cs_(d){this.a=d},
crZ:function crZ(d){this.a=d},
cs0:function cs0(d){this.a=d},
crY:function crY(d){this.a=d},
cs1:function cs1(d){this.a=d},
amB:function amB(d,e,f){this.c=d
this.d=e
this.a=f},
aVy:function aVy(){this.d=!1
this.c=this.a=null},
cEo:function cEo(d){this.a=d},
cEn:function cEn(d){this.a=d},
aKr:function aKr(d,e,f){this.c=d
this.d=e
this.a=f},
c_q:function c_q(d){this.a=d},
c_s:function c_s(d,e){this.a=d
this.b=e},
c_r:function c_r(){},
c_t:function c_t(){},
c_u:function c_u(){},
c_v:function c_v(){},
c_w:function c_w(){},
c_x:function c_x(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
CC:function CC(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
aqp:function aqp(d,e,f,g,h,i,j,k){var _=this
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
dEH:function dEH(){},
dEI:function dEI(){},
dEe:function dEe(){},
dDU:function dDU(){},
dDV:function dDV(){},
dDW:function dDW(d,e){this.a=d
this.b=e},
dDX:function dDX(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dEq:function dEq(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dE1:function dE1(){},
dE2:function dE2(){},
dE3:function dE3(){},
dE9:function dE9(){},
dEa:function dEa(){},
dEb:function dEb(){},
dE8:function dE8(d,e){this.a=d
this.b=e},
dE_:function dE_(d){this.a=d},
dE0:function dE0(d,e){this.a=d
this.b=e},
dDO:function dDO(){},
dEG:function dEG(d){this.a=d},
dDQ:function dDQ(d,e){this.a=d
this.b=e},
dDR:function dDR(d,e){this.a=d
this.b=e},
dDS:function dDS(){},
dDT:function dDT(d){this.a=d},
dDi:function dDi(d,e){this.a=d
this.b=e},
dDj:function dDj(d,e,f){this.a=d
this.b=e
this.c=f},
dDk:function dDk(d,e){this.a=d
this.b=e},
dDl:function dDl(){},
dDm:function dDm(d){this.a=d},
dEc:function dEc(d){this.a=d},
dDK:function dDK(d,e){this.a=d
this.b=e},
dDL:function dDL(d){this.a=d},
dDM:function dDM(d){this.a=d},
dDN:function dDN(d,e){this.a=d
this.b=e},
dE5:function dE5(d){this.a=d},
dE6:function dE6(d,e){this.a=d
this.b=e},
dE7:function dE7(d,e,f){this.a=d
this.b=e
this.c=f},
dDH:function dDH(d,e,f){this.a=d
this.b=e
this.c=f},
dDG:function dDG(d,e,f){this.a=d
this.b=e
this.c=f},
dDF:function dDF(){},
dDD:function dDD(d){this.a=d},
dDE:function dDE(d){this.a=d},
dDB:function dDB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dDA:function dDA(d){this.a=d},
dDC:function dDC(){},
dEp:function dEp(d,e){this.a=d
this.b=e},
dEm:function dEm(d){this.a=d},
dEn:function dEn(d){this.a=d},
dEo:function dEo(d){this.a=d},
dDp:function dDp(d,e,f){this.a=d
this.b=e
this.c=f},
dDo:function dDo(d,e){this.a=d
this.b=e},
dDn:function dDn(d,e,f){this.a=d
this.b=e
this.c=f},
dDz:function dDz(d){this.a=d},
dDy:function dDy(d){this.a=d},
dDw:function dDw(){},
dDx:function dDx(){},
dDv:function dDv(d){this.a=d},
dDt:function dDt(d){this.a=d},
dDu:function dDu(d){this.a=d},
dDr:function dDr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dDq:function dDq(d,e,f){this.a=d
this.b=e
this.c=f},
dDs:function dDs(d,e,f){this.a=d
this.b=e
this.c=f},
dEd:function dEd(d){this.a=d},
dE4:function dE4(d,e,f){this.a=d
this.b=e
this.c=f},
dDJ:function dDJ(d){this.a=d},
dDI:function dDI(d,e){this.a=d
this.b=e},
dEf:function dEf(d,e){this.a=d
this.b=e},
dEh:function dEh(d){this.a=d},
dEz:function dEz(d){this.a=d},
dEA:function dEA(d){this.a=d},
dEx:function dEx(d){this.a=d},
dEy:function dEy(d,e){this.a=d
this.b=e},
dEw:function dEw(d,e){this.a=d
this.b=e},
dEv:function dEv(){},
dEu:function dEu(d){this.a=d},
dEl:function dEl(d){this.a=d},
dEk:function dEk(d){this.a=d},
dEj:function dEj(d,e){this.a=d
this.b=e},
dEi:function dEi(d,e,f){this.a=d
this.b=e
this.c=f},
dDP:function dDP(d,e){this.a=d
this.b=e},
dEg:function dEg(){},
dDY:function dDY(d,e,f){this.a=d
this.b=e
this.c=f},
dEt:function dEt(d,e){this.a=d
this.b=e},
dEr:function dEr(d){this.a=d},
dEs:function dEs(d,e){this.a=d
this.b=e},
dEC:function dEC(d,e,f){this.a=d
this.b=e
this.c=f},
dED:function dED(){},
dEE:function dEE(d){this.a=d},
dEB:function dEB(d,e){this.a=d
this.b=e},
dEF:function dEF(d,e){this.a=d
this.b=e},
dDZ:function dDZ(d,e,f){this.a=d
this.b=e
this.c=f},
faQ(d,e,f){var w,v,u,t,s,r=E.b66(d,e)
if(r==null)return null
w=E.dC(f)
for(v=r.c,u=v.length,t=0;t<v.length;v.length===u||(0,A.J)(v),++t){s=v[t]
if(E.dC(s.a)===w)return s}return null},
ewo(d){var w,v,u="process",t=E.dC(d),s=A.a5(t," ","-")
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
f5t(d){var w
if(!x.f.b(d))return null
w=AC.efm(J.cL(d,x.N,x.z))
if(w.a.length===0||w.c.length===0)return null
return B.c.bZ(w.c,0,new C.dZK())===0?null:w},
et8(d,e){var w,v=C.ewo(d),u=$.a4I.H(0,v)
if(u!=null){$.a4I.n(0,v,u)
return A.dx(u,x.K)}w=$.eaC.h(0,v)
if(w==null){w=new C.dWk(e,d,v).$0()
$.eaC.n(0,v,w)}return w},
f3s(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=B.b.p(e)
if(l.length!==0)for(w=d.c,v=w.length,u=0;u<v;++u)for(t=w[u].c,s=t.length,r=0;r<s;++r){q=t[r]
if(q.a===l){p=q.d
p=p!=null&&B.b.p(p).length!==0}else p=!1
if(p)return q}o=E.dC(g)
n=E.dC(f==null?"":f)
if(o.length===0||n.length===0)return null
for(l=d.c,w=l.length,u=0;u<l.length;l.length===w||(0,A.J)(l),++u){m=l[u]
if(E.dC(m.a)!==o)continue
for(v=m.c,t=v.length,r=0;r<v.length;v.length===t||(0,A.J)(v),++r){q=v[r]
if(E.dC(q.b)===n){s=q.d
s=s!=null&&B.b.p(s).length!==0}else s=!1
if(s)return q}}return null},
dW4(d,e,f,g){var w=0,v=A.m(x.cK),u,t
var $async$dW4=A.i(function(h,i){if(h===1)return A.j(i,v)
for(;;)switch(w){case 0:w=3
return A.b(C.et8(d,null),$async$dW4)
case 3:t=i
if(t==null){u=null
w=1
break}u=C.f3s(t,e,f,g)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$dW4,v)},
f1j(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=E.dC(e)
if(i.length===0)return D.FW
w=A.a([],x.a)
for(v=J.ag(d);v.t();){u=v.gC(v)
t=u.a
s=E.dC(t)
if(A.dm(s,i,0))w.push(new C.yX(t,null,null,""))
for(u=u.c,s=u.length,r=0;r<u.length;u.length===s||(0,A.J)(u),++r){q=u[r]
p=q.a
o=E.dC(p)
if(A.dm(o,i,0))w.push(new C.yX(t,p,null,""))
for(o=q.c,n=o.length,m=0;m<o.length;o.length===n||(0,A.J)(o),++m){l=o[m]
k=l.b
j=E.dC(k)
if(A.dm(j,i,0))w.push(new C.yX(t,p,k,l.a))
if(w.length>=80)return w}}}return A.bX(w,0,A.cv(80,"count",x.S),x.g).bA(0)},
dZK:function dZK(){},
dZJ:function dZJ(){},
dWk:function dWk(d,e,f){this.a=d
this.b=e
this.c=f},
yX:function yX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b6T(d,e,f,g){return C.f3F(d,e,f,g)},
f3F(d,e,f,g){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$b6T=A.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
s=C.f4A(e,f)
p=$.rU()
o=A.a([A6.T5(s,"application/pdf",g)],x.r)
n=A.a([g],x.s)
m=B.b.Z(g,0,g.length-4)
w=6
return A.b(p.hF(0,X.tG(n,o,m,m)),$async$b6T)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a2(k)
q=A.ak(k)
if(d.e!=null)d.a0(x.q).f.aQ(M.Aj)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$b6T,v)},
erk(d){var w,v=A.a5(d,"\u2014",",")
v=A.a5(v,"\u2013","-")
v=A.a5(v,"\u201c",'"')
v=A.a5(v,"\u201d",'"')
v=A.a5(v,"\u2018","'")
v=A.a5(v,"\u2019","'")
w=A.V("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a5(v,w,"")},
eZN(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.erk(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){for(t=B.b.dv(B.b.p(w[u]),A.V("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
f4A(b7,b8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=null,a9="0.15 0.39 0.92",b0="0.12 0.23 0.54",b1="0.94 0.96 1.00",b2="0.12 0.16 0.22",b3="1.00 0.95 0.95",b4="0.57 0.25 0.05",b5="1.00 0.98 0.92",b6=A.a([],x._)
for(w=b7.length,v=x.R,u=0;u<b7.length;b7.length===w||(0,A.J)(b7),++u){t=b7[u]
s=A.a([],v)
r=new C.dYN(s)
q=t.x
if(q==null)q="Art. "+t.a+"\xba"
r.$7("METODO CORNELL, "+b8.toUpperCase()+", "+q.toUpperCase(),10,!0,a9,a8,0,92)
r.$7(t.b,20,!0,b0,a8,6,46)
r.$7("Texto da lei",11,!0,b0,b1,14,88)
r.$7(t.c,11,!1,b2,b1,4,88)
r.$7("Perguntas",12,!0,a9,a8,16,88)
for(q=t.d,p=0;p<q.length;p=o){o=p+1
r.$7(""+o+". "+q[p],11,!0,b0,a8,5,88)}r.$7("Anotacoes",12,!0,a9,a8,16,88)
for(q=t.e,n=q.length,m=0;m<q.length;q.length===n||(0,A.J)(q),++m)r.$7("- "+q[m],11,!1,b2,a8,5,88)
r.$7("Pegadinhas de prova",11,!0,"0.60 0.11 0.11",b3,16,88)
for(q=t.f,n=q.length,m=0;m<q.length;q.length===n||(0,A.J)(q),++m)r.$7("- "+q[m],11,!1,b2,b3,4,88)
r.$7("Sintese Cornell",11,!0,b4,b5,16,88)
r.$7(t.r,11,!1,b2,b5,4,88)
r.$7("Frase para guardar: "+t.w,11,!0,b4,b5,6,88)
r.$7("Estudos Juridicos, Resumos Cornell",9,!1,"0.42 0.45 0.50",a8,18,100)
l=A.a([],v)
for(q=s.length,k=744,m=0;m<s.length;s.length===q||(0,A.J)(s),++m){n=s[m].a
if(k-(n[1]*1.45+n[5])<52&&l.length!==0){b6.push(l)
l=A.a([],v)
k=744}j=n[5]
i=n[1]
k-=j+i
l.push(new A.pw([n[0],i,n[2],n[3],n[4],k]))
k-=n[1]*0.45}if(l.length!==0)b6.push(l)}if(b6.length===0)b6.push(A.a([],v))
h=A.a([],x.s)
w=x.X
v=A.a([],w)
for(p=0;p<b6.length;++p)v.push(5+p*2)
h.push("<< /Type /Catalog /Pages 2 0 R >>")
h.push("<< /Type /Pages /Kids ["+new A.ab(v,new C.dYO(),x.E).a5(0," ")+"] /Count "+b6.length+" >>")
h.push(y.E)
h.push(y.d)
for(p=0;p<b6.length;){h.push(y.s+(v[p]+1)+" 0 R >>")
g=new A.ey("")
g.a="1 1 1 rg 0 0 595 842 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.15 0.39 0.92 rg 0 800 595 42 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.15 0.39 0.92 rg 0 800 595 42 re f\n0.12 0.23 0.54 rg 0 796 595 4 re f\n"
for(q=b6[p],n=q.length,u=0;u<q.length;q.length===n||(0,A.J)(q),++u){j=q[u].a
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
a3=C.erk(f)
a3=A.a5(a3,"\\","\\\\")
a3=A.a5(a3,"(","\\(")
j="BT /"+j+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a5(a3,")","\\)")+") Tj ET\n"
g.a+=j}++p
q=g.a+=y.x+p+" de "+b6.length+") Tj ET\n"
h.push("<< /Length "+B.fy.bL(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.q(0)+"endstream")}a4=new A.CV($.xI())
a5=new C.dYP(a4)
a5.$1("%PDF-1.4\n")
a6=A.a([],w)
for(p=0;p<h.length;p=o){a6.push(a4.gD(0))
o=p+1
a5.$1(""+o+" 0 obj\n"+h[p]+"\nendobj\n")}a7=a4.gD(0)
a5.$1("xref\n0 "+(h.length+1)+"\n")
a5.$1("0000000000 65535 f \n")
for(w=a6.length,u=0;u<a6.length;a6.length===w||(0,A.J)(a6),++u)a5.$1(B.b.aO(B.m.q(a6[u]),10,"0")+" 00000 n \n")
a5.$1("trailer\n<< /Size "+(h.length+1)+" /Root 1 0 R >>\nstartxref\n"+a7+"\n%%EOF\n")
return a4.qd()},
DH:function DH(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
aHX:function aHX(d){this.a=d},
bLx:function bLx(d){this.a=d},
bLy:function bLy(d,e){this.a=d
this.b=e},
bLw:function bLw(d){this.a=d},
IW:function IW(d,e,f){this.c=d
this.d=e
this.a=f},
aRF:function aRF(d){var _=this
_.d=!1
_.e=d
_.c=_.a=null},
cke:function cke(d){this.a=d},
ckf:function ckf(d){this.a=d},
ckd:function ckd(d){this.a=d},
ckg:function ckg(d,e,f){this.a=d
this.b=e
this.c=f},
ckc:function ckc(d,e){this.a=d
this.b=e},
ckb:function ckb(d,e){this.a=d
this.b=e},
dYN:function dYN(d){this.a=d},
dYO:function dYO(){},
dYP:function dYP(d){this.a=d},
b6U(d,e,f,g){return C.f3G(d,e,f,g)},
f3G(d,e,f,g){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$b6U=A.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
s=C.f4B(e,f)
p=$.rU()
o=A.a([A6.T5(s,"application/pdf",g)],x.r)
n=A.a([g],x.s)
m=B.b.Z(g,0,g.length-4)
w=6
return A.b(p.hF(0,X.tG(n,o,m,m)),$async$b6U)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a2(k)
q=A.ak(k)
if(d.e!=null)d.a0(x.q).f.aQ(M.Aj)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$b6U,v)},
erj(d){var w,v=A.a5(d,"\u2014",",")
v=A.a5(v,"\u2013","-")
v=A.a5(v,"\u201c",'"')
v=A.a5(v,"\u201d",'"')
v=A.a5(v,"\u2018","'")
v=A.a5(v,"\u2019","'")
w=A.V("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a5(v,w,"")},
eZM(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.erj(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){for(t=B.b.dv(B.b.p(w[u]),A.V("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
f4B(b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=null,a9="0.57 0.25 0.05",b0="1.00 0.98 0.92",b1="0.12 0.16 0.22",b2="1.00 0.97 0.93",b3="1.00 0.95 0.95",b4=A.a([],x._)
for(w=b5.length,v=x.R,u=0;u<b5.length;b5.length===w||(0,A.J)(b5),++u){t=b5[u]
s=A.a([],v)
r=new C.dYQ(s)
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
for(q=t.r,p=q.length,o=0;o<q.length;q.length===p||(0,A.J)(q),++o)r.$7("- "+q[o],11,!1,b1,a8,5,88)
r.$7("5. Ensine de volta, sem olhar",11,!0,"0.60 0.20 0.07",b2,16,88)
for(q=t.w,n=0;n<q.length;n=m){m=n+1
r.$7(""+m+". "+q[n],11,!0,b1,b2,5,88)}r.$7("Pegadinhas de prova",11,!0,"0.60 0.11 0.11",b3,16,88)
for(q=t.x,p=q.length,o=0;o<q.length;q.length===p||(0,A.J)(q),++o)r.$7("- "+q[o],11,!1,b1,b3,4,88)
r.$7("Frase para guardar: "+t.y,11,!0,a9,b0,14,88)
r.$7("Estudos Juridicos, Resumos Feynman",9,!1,"0.42 0.45 0.50",a8,18,100)
l=A.a([],v)
for(q=s.length,k=744,o=0;o<s.length;s.length===q||(0,A.J)(s),++o){p=s[o].a
if(k-(p[1]*1.45+p[5])<52&&l.length!==0){b4.push(l)
l=A.a([],v)
k=744}j=p[5]
i=p[1]
k-=j+i
l.push(new A.pw([p[0],i,p[2],p[3],p[4],k]))
k-=p[1]*0.45}if(l.length!==0)b4.push(l)}if(b4.length===0)b4.push(A.a([],v))
h=A.a([],x.s)
w=x.X
v=A.a([],w)
for(n=0;n<b4.length;++n)v.push(5+n*2)
h.push("<< /Type /Catalog /Pages 2 0 R >>")
h.push("<< /Type /Pages /Kids ["+new A.ab(v,new C.dYR(),x.E).a5(0," ")+"] /Count "+b4.length+" >>")
h.push(y.E)
h.push(y.d)
for(n=0;n<b4.length;){h.push(y.s+(v[n]+1)+" 0 R >>")
g=new A.ey("")
g.a="1 1 1 rg 0 0 595 842 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.96 0.62 0.04 rg 0 800 595 42 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.96 0.62 0.04 rg 0 800 595 42 re f\n0.57 0.25 0.05 rg 0 796 595 4 re f\n"
for(q=b4[n],p=q.length,u=0;u<q.length;q.length===p||(0,A.J)(q),++u){j=q[u].a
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
a3=C.erj(f)
a3=A.a5(a3,"\\","\\\\")
a3=A.a5(a3,"(","\\(")
j="BT /"+j+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a5(a3,")","\\)")+") Tj ET\n"
g.a+=j}++n
q=g.a+=y.x+n+" de "+b4.length+") Tj ET\n"
h.push("<< /Length "+B.fy.bL(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.q(0)+"endstream")}a4=new A.CV($.xI())
a5=new C.dYS(a4)
a5.$1("%PDF-1.4\n")
a6=A.a([],w)
for(n=0;n<h.length;n=m){a6.push(a4.gD(0))
m=n+1
a5.$1(""+m+" 0 obj\n"+h[n]+"\nendobj\n")}a7=a4.gD(0)
a5.$1("xref\n0 "+(h.length+1)+"\n")
a5.$1("0000000000 65535 f \n")
for(w=a6.length,u=0;u<a6.length;a6.length===w||(0,A.J)(a6),++u)a5.$1(B.b.aO(B.m.q(a6[u]),10,"0")+" 00000 n \n")
a5.$1("trailer\n<< /Size "+(h.length+1)+" /Root 1 0 R >>\nstartxref\n"+a7+"\n%%EOF\n")
return a4.qd()},
DI:function DI(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
aHY:function aHY(d){this.a=d},
bLA:function bLA(d){this.a=d},
bLB:function bLB(d,e){this.a=d
this.b=e},
bLz:function bLz(d){this.a=d},
IY:function IY(d,e,f){this.c=d
this.d=e
this.a=f},
aRI:function aRI(d){var _=this
_.d=!1
_.e=d
_.c=_.a=null},
ckP:function ckP(d){this.a=d},
ckQ:function ckQ(d){this.a=d},
ckO:function ckO(d){this.a=d},
ckR:function ckR(d,e,f){this.a=d
this.b=e
this.c=f},
ckN:function ckN(d,e){this.a=d
this.b=e},
ckM:function ckM(d,e){this.a=d
this.b=e},
ckL:function ckL(d,e){this.a=d
this.b=e},
ckK:function ckK(d,e){this.a=d
this.b=e},
dYQ:function dYQ(d){this.a=d},
dYR:function dYR(){},
dYS:function dYS(d){this.a=d},
b6V(d,e,f,g){return C.f3H(d,e,f,g)},
f3H(d,e,f,g){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$b6V=A.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
s=C.f4C(e,f)
p=$.rU()
o=A.a([A6.T5(s,"application/pdf",g)],x.r)
n=A.a([g],x.s)
m=B.b.Z(g,0,g.length-4)
w=6
return A.b(p.hF(0,X.tG(n,o,m,m)),$async$b6V)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a2(k)
q=A.ak(k)
if(d.e!=null)d.a0(x.q).f.aQ(M.Aj)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$b6V,v)},
eri(d){var w,v=A.a5(d,"\u2014",",")
v=A.a5(v,"\u2013","-")
v=A.a5(v,"\u201c",'"')
v=A.a5(v,"\u201d",'"')
v=A.a5(v,"\u2018","'")
v=A.a5(v,"\u2019","'")
w=A.V("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a5(v,w,"")},
eZL(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.eri(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){for(t=B.b.dv(B.b.p(w[u]),A.V("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
f4C(b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=null,b0="0.25 0.38 0.07",b1="0.12 0.16 0.22",b2="segue para a proxima pergunta.",b3="1.00 0.95 0.95",b4=A.a([],x._)
for(w=b5.length,v=x.R,u=0;u<b5.length;b5.length===w||(0,A.J)(b5),++u){t=b5[u]
s=A.a([],v)
r=new C.dYT(s)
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
for(q=t.r,n=q.length,m=0;m<q.length;q.length===n||(0,A.J)(q),++m)r.$7("- "+q[m],11,!1,b1,b3,4,88)
r.$7("Frase para guardar: "+t.w,11,!0,b0,"0.97 1.00 0.93",14,88)
r.$7("Estudos Juridicos, Resumos Fluxograma",9,!1,"0.42 0.45 0.50",a9,18,100)
l=A.a([],v)
for(q=s.length,k=744,m=0;m<s.length;s.length===q||(0,A.J)(s),++m){n=s[m].a
if(k-(n[1]*1.45+n[5])<52&&l.length!==0){b4.push(l)
l=A.a([],v)
k=744}j=n[5]
i=n[1]
k-=j+i
l.push(new A.pw([n[0],i,n[2],n[3],n[4],k]))
k-=n[1]*0.45}if(l.length!==0)b4.push(l)}if(b4.length===0)b4.push(A.a([],v))
h=A.a([],x.s)
w=x.X
v=A.a([],w)
for(p=0;p<b4.length;++p)v.push(5+p*2)
h.push("<< /Type /Catalog /Pages 2 0 R >>")
h.push("<< /Type /Pages /Kids ["+new A.ab(v,new C.dYU(),x.E).a5(0," ")+"] /Count "+b4.length+" >>")
h.push(y.E)
h.push(y.d)
for(p=0;p<b4.length;){h.push(y.s+(v[p]+1)+" 0 R >>")
g=new A.ey("")
g.a="1 1 1 rg 0 0 595 842 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.40 0.64 0.05 rg 0 800 595 42 re f\n"
g.a="1 1 1 rg 0 0 595 842 re f\n0.40 0.64 0.05 rg 0 800 595 42 re f\n0.25 0.38 0.07 rg 0 796 595 4 re f\n"
for(q=b4[p],n=q.length,u=0;u<q.length;q.length===n||(0,A.J)(q),++u){j=q[u].a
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
a3=C.eri(f)
a3=A.a5(a3,"\\","\\\\")
a3=A.a5(a3,"(","\\(")
j="BT /"+j+" "+e+" Tf "+a0+" rg 48 "+i+" Td ("+A.a5(a3,")","\\)")+") Tj ET\n"
g.a+=j}++p
q=g.a+=y.x+p+" de "+b4.length+") Tj ET\n"
h.push("<< /Length "+B.fy.bL(q.charCodeAt(0)==0?q:q).length+" >>\nstream\n"+g.q(0)+"endstream")}a4=new A.CV($.xI())
a5=new C.dYV(a4)
a5.$1("%PDF-1.4\n")
a6=A.a([],w)
for(p=0;p<h.length;p=a7){a6.push(a4.gD(0))
a7=p+1
a5.$1(""+a7+" 0 obj\n"+h[p]+"\nendobj\n")}a8=a4.gD(0)
a5.$1("xref\n0 "+(h.length+1)+"\n")
a5.$1("0000000000 65535 f \n")
for(w=a6.length,u=0;u<a6.length;a6.length===w||(0,A.J)(a6),++u)a5.$1(B.b.aO(B.m.q(a6[u]),10,"0")+" 00000 n \n")
a5.$1("trailer\n<< /Size "+(h.length+1)+" /Root 1 0 R >>\nstartxref\n"+a8+"\n%%EOF\n")
return a4.qd()},
q9:function q9(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ud:function ud(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j},
aHZ:function aHZ(d){this.a=d},
bLD:function bLD(d){this.a=d},
bLE:function bLE(d,e){this.a=d
this.b=e},
bLC:function bLC(d){this.a=d},
Ep:function Ep(d,e,f){this.c=d
this.d=e
this.a=f},
aku:function aku(d){var _=this
_.d=0
_.e=null
_.f=d
_.c=_.a=_.r=null},
ckY:function ckY(){},
ckX:function ckX(d){this.a=d},
ckT:function ckT(d){this.a=d},
ckU:function ckU(d,e){this.a=d
this.b=e},
ckS:function ckS(d,e){this.a=d
this.b=e},
ckV:function ckV(d,e){this.a=d
this.b=e},
ckW:function ckW(d){this.a=d},
ckZ:function ckZ(d){this.a=d},
cl0:function cl0(d,e,f){this.a=d
this.b=e
this.c=f},
cl_:function cl_(d){this.a=d},
cl1:function cl1(d){this.a=d},
cl2:function cl2(d,e,f){this.a=d
this.b=e
this.c=f},
cl3:function cl3(d){this.a=d},
cl4:function cl4(d){this.a=d},
cl5:function cl5(d,e,f){this.a=d
this.b=e
this.c=f},
dYT:function dYT(d){this.a=d},
dYU:function dYU(){},
dYV:function dYV(d){this.a=d},
jZ(d){var w,v=B.b.p(d==null?"":d)
v=A.a5(v.toLowerCase(),"\xe1","a")
v=A.a5(v," ","_")
w=A.a5(v,"-","_")
A:{if("cornell"===w){v="cornell"
break A}if("feynman"===w){v="feynman"
break A}if("sq3r"===w){v="sq3r"
break A}if("comparativas"===w||"comparativa"===w||"tabelas_comparativas"===w){v="comparativas"
break A}if("fluxograma"===w||"fluxogramas"===w){v="fluxograma"
break A}if("mapas"===w||"mapa"===w||"mapas_mentais"===w||"mapa_mental"===w){v="mapas"
break A}if("palacio"===w||"palacio_da_memoria"===w||"palacio_memoria"===w){v="palacio"
break A}v="conceituais"
break A}return v},
Ad(d){var w
switch(C.jZ(d)){case"cornell":w="Cornell"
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
Hw(d){var w
switch(C.jZ(d)){case"cornell":w=B.bk
break
case"feynman":w=B.ar
break
case"sq3r":w=B.fr
break
case"comparativas":w=T.oY
break
case"fluxograma":w=B.dQ
break
case"mapas":w=B.np
break
case"palacio":w=B.mc
break
default:w=B.ao
break}return w},
eul(d){var w
switch(C.jZ(d)){case"cornell":w=L.EG
break
case"feynman":w=B.mq
break
case"sq3r":w=D.bse
break
case"comparativas":w=BL.EF
break
case"fluxograma":w=BF.im
break
case"mapas":w=B.fX
break
case"palacio":w=D.bsK
break
default:w=B.aV
break}return w},
vK(d){var w=d==null?null:B.b.p(J.a_(d))
return w==null?"":w},
eYW(d){var w,v,u=x.f
if(u.b(d))return J.cL(d,x.N,x.z)
if(typeof d=="string"&&B.b.p(d).length!==0)try{w=B.R.bw(0,d,null)
if(u.b(w)){u=J.cL(w,x.N,x.z)
return u}if(typeof w=="string"&&B.b.p(w).length!==0){u=A.a6(["texto",w],x.N,x.z)
return u}}catch(v){u=A.a6(["texto",B.b.p(d)],x.N,x.z)
return u}return B.bN},
dQL(d){var w,v,u=x.j
if(u.b(d))return d
if(typeof d=="string"&&B.b.p(d).length!==0)try{w=B.R.bw(0,d,null)
if(u.b(w))return w}catch(v){u=new A.ab(A.a(d.split("\n"),x.s),new C.dQM(),x.e).bI(0,new C.dQN())
u=A.I(u,u.$ti.i("L.E"))
return u}if(d==null)return B.d8
return[d]},
a4T(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=A.a([],x.s)
for(w=J.ag(C.dQL(d)),v=x.f,u=x.N,t=x.z;w.t();){s=w.gC(w)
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
eYX(d){var w,v,u,t,s,r=A.a([],x.t)
for(w=J.ag(C.dQL(d)),v=x.f,u=x.N,t=x.z;w.t();){s=w.gC(w)
if(v.b(s))r.push(J.cL(s,u,t))}return r},
bJz(d,e){var w,v,u,t,s,r,q,p,o,n=J.R(d),m=C.eYW(n.h(d,"conteudo")),l=n.h(d,"artigo_id")
l=C.vK(l==null?n.h(d,"id"):l)
w=n.h(d,"lei_slug")
w=C.vK(w==null?n.h(d,"slug"):w)
v=n.h(d,"numero_canonico")
if(v==null)v=n.h(d,"numero")
v=C.vK(v==null?n.h(d,"artigo_numero"):v)
u=C.jZ(C.vK(n.h(d,"metodo")))
t=C.vK(n.h(d,"titulo"))
s=n.h(d,"frase_guardar")
if(s==null)s=n.h(d,"frase_para_guardar")
s=C.vK(s==null?n.h(d,"frase"):s)
r=C.a4T(n.h(d,"pegadinhas"))
q=new C.bJA().$1(n.h(d,"aplicavel"))
p=n.h(d,"motivo_nao_aplicavel")
if(p==null)p=n.h(d,"motivo")
p=C.vK(p==null?n.h(d,"nao_aplicavel_motivo"):p)
o=n.h(d,"versao_padrao")
n=C.vK(o==null?n.h(d,"versao"):o)
o=e&&m.gbF(m)
return new C.ms(l,w.toLowerCase(),v,u,t,s,r,q,p,m,n,o)},
f2l(d,e){var w,v="^\\D*\\d+"
if(d.guE()!==e.guE())return B.m.ac(d.guE(),e.guE())
w=d.c
if(B.b.p(B.b.cD(w,A.V(v,!0,!1,!1,!1),"")).length===0&&B.b.p(B.b.cD(e.c,A.V(v,!0,!1,!1,!1),"")).length!==0)return-1
if(B.b.p(B.b.cD(w,A.V(v,!0,!1,!1,!1),"")).length!==0&&B.b.p(B.b.cD(e.c,A.V(v,!0,!1,!1,!1),"")).length===0)return 1
return B.b.ac(w,e.c)},
e6o(d,e,f,g,h,i,j,k,l,m){return new C.aBa(f,g,j,m,k,l,i,e,d,h,null)},
dQM:function dQM(){},
dQN:function dQN(){},
ms:function ms(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
bJA:function bJA(){},
bJB:function bJB(){},
bJC:function bJC(){},
bJD:function bJD(d){this.a=d},
bJE:function bJE(){},
bJF:function bJF(){},
bJG:function bJG(){},
OZ:function OZ(d){this.a=d},
bP1:function bP1(){},
bP3:function bP3(){},
bP4:function bP4(){},
bP2:function bP2(){},
aeL:function aeL(d,e){this.c=d
this.a=e},
aZt:function aZt(){var _=this
_.f=_.e=_.d=null
_.r=""
_.c=_.a=_.w=null},
cMb:function cMb(d,e){this.a=d
this.b=e},
cMg:function cMg(d,e){this.a=d
this.b=e},
cMf:function cMf(d,e){this.a=d
this.b=e},
cMh:function cMh(d){this.a=d},
cMe:function cMe(d,e){this.a=d
this.b=e},
cMi:function cMi(d,e,f){this.a=d
this.b=e
this.c=f},
cMd:function cMd(d,e){this.a=d
this.b=e},
cMj:function cMj(d){this.a=d},
cMc:function cMc(d){this.a=d},
RW:function RW(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b0m:function b0m(d){var _=this
_.d=d
_.e=!0
_.f=null
_.r=""
_.c=_.a=_.w=null},
cVt:function cVt(d){this.a=d},
cVu:function cVu(d,e){this.a=d
this.b=e},
cVv:function cVv(d,e){this.a=d
this.b=e},
cVw:function cVw(d){this.a=d},
cVs:function cVs(d,e){this.a=d
this.b=e},
cVy:function cVy(){},
cVz:function cVz(d){this.a=d},
cVA:function cVA(d){this.a=d},
cVx:function cVx(d,e){this.a=d
this.b=e},
cVB:function cVB(d){this.a=d},
cVC:function cVC(d,e){this.a=d
this.b=e},
Sd:function Sd(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
apK:function apK(){var _=this
_.d=null
_.e=!0
_.c=_.a=_.f=null},
ddQ:function ddQ(d){this.a=d},
ddR:function ddR(d,e){this.a=d
this.b=e},
ddS:function ddS(d,e){this.a=d
this.b=e},
ddT:function ddT(d){this.a=d},
ddU:function ddU(d){this.a=d},
aBc:function aBc(d,e,f){this.c=d
this.d=e
this.a=f},
bnK:function bnK(d){this.a=d},
aBa:function aBa(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bnF:function bnF(d){this.a=d},
ck:function ck(d,e,f){this.a=d
this.b=e
this.c=f},
ep5(d,e,f,g,h,i,j,k){return new C.aZs(d,f,g,k,i,e,j,h,null)},
eo9(d,e,f,g,h,i,j,k,l,m,n,o,p){return new C.aRD(e,f,g,h,p,d,k,l,o,m,n,i,j,null)},
b57(d,e,f,g,h){var w=null,v=A.q(14),u=A.ah(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ad(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.T,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.L],x.p)
B.c.v(t,g)
return A.u(w,A.w(t,B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.r(e,w,u,v,w,w,B.l),w,w,w,w,B.ad,w,w,1/0)},
epX(d){var w,v,u,t=null,s=x.p,r=A.a([],s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,A.J)(d),++v){u=d[v]
r.push(new A.B(B.bl,A.F(A.a([A.u(t,t,B.h,t,t,new A.r(B.cY,t,t,t,t,t,B.af),t,7,t,G.nE,t,t,t,7),B.ag,new A.aN(1,B.P,A.d(u,t,t,t,t,t,D.q4,t,t,t),t)],s),B.n,t,B.d,B.e,0,t),t))}return C.b57(B.eZ,D.Ln,B.cY,r,"Pegadinhas de prova")},
epW(d,e,f,g){var w=null
return C.b57(g,f,e,A.a([A.d(d,w,w,w,w,w,A.ad(w,w,e,w,w,w,w,w,w,w,w,16,w,w,B.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),"Frase para guardar")},
a4E(d,e,f,g){return C.eX2(d,e,f,g)},
eX2(d,e,f,g){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l
var $async$a4E=A.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
q=$.rU()
p=A.a([A6.T5(e,"application/pdf",f)],x.r)
o=A.a([f],x.s)
n=B.b.Z(f,0,f.length-4)
w=6
return A.b(q.hF(0,X.tG(o,p,n,n)),$async$a4E)
case 6:u=1
w=5
break
case 3:u=2
l=t.pop()
s=A.a2(l)
r=A.ak(l)
if(d.e!=null)d.a0(x.q).f.aQ(M.Aj)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$a4E,v)},
erh(d){var w,v=A.a5(d,"\u2014",",")
v=A.a5(v,"\u2013","-")
v=A.a5(v,"\u201c",'"')
v=A.a5(v,"\u201d",'"')
v=A.a5(v,"\u2018","'")
v=A.a5(v,"\u2019","'")
w=A.V("[^\\x00-\\xFF]",!0,!1,!1,!1)
return A.a5(v,w,"")},
eZK(d,e){var w,v,u,t,s,r,q,p,o,n,m=A.a([],x.s)
for(w=C.erh(d).split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){for(t=B.b.dv(B.b.p(w[u]),A.V("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.J)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}}m.push(r)}return m},
eub(d,e){var w,v,u,t,s,r,q,p,o,n,m="0.08 0.37 0.45",l="0.98 0.98 0.98",k="0.12 0.16 0.22",j="1.00 0.95 0.95",i=A.a([],x.I)
for(w=d.length,v=x.s,u=x.R,t=0;t<d.length;d.length===w||(0,A.J)(d),++t){s=d[t]
r=new C.akA("0.03 0.57 0.70",m,A.a([],u))
q=s.z
if(q==null)q="Art. "+s.a+"\xba"
r.E_(0,"SQ3R, "+e.toUpperCase()+", "+q.toUpperCase(),10,!0,m,null,0,92)
r.E_(0,s.b,20,!0,m,null,6,46)
r.kU(0,"Texto da lei",11,!0,m,l,14)
r.kU(0,s.c,11,!1,k,l,4)
p=new C.dYY(r)
p.$3(1,"Explorar",A.a([s.d],v))
p.$4$numerado(2,"Perguntar",s.e,!0)
p.$3(3,"Ler",s.f)
p.$4$numerado(4,"Recitar sem olhar",s.r,!0)
p.$3(5,"Revisar",s.w)
r.kU(0,"Pegadinhas de prova",11,!0,"0.60 0.11 0.11",j,16)
for(q=s.x,o=q.length,n=0;n<q.length;q.length===o||(0,A.J)(q),++n)r.kU(0,"- "+q[n],11,!1,k,j,4)
r.kU(0,"Frase para guardar: "+s.y,11,!0,m,"0.93 0.99 1.00",14)
r.E_(0,"Estudos Juridicos, Resumos SQ3R",9,!1,"0.42 0.45 0.50",null,18,100)
i.push(r)}return C.erw(i)},
eua(d,e){var w,v,u,t,s,r,q,p,o,n,m,l="0.62 0.09 0.30",k=null,j="0.98 0.98 0.98",i="0.12 0.16 0.22",h="0.99 0.95 0.97",g="1.00 0.95 0.95",f=A.a([],x.I)
for(w=d.length,v=x.R,u=0;u<d.length;d.length===w||(0,A.J)(d),++u){t=d[u]
s=new C.akA("0.86 0.15 0.47",l,A.a([],v))
r=t.y
if(r==null)r="Art. "+t.a+"\xba"
s.E_(0,"TABELAS COMPARATIVAS, "+e.toUpperCase()+", "+r.toUpperCase(),10,!0,l,k,0,92)
s.E_(0,t.b,20,!0,l,k,6,46)
s.kU(0,"Texto da lei",11,!0,l,j,14)
s.kU(0,t.c,11,!1,i,j,4)
r=t.d
q=t.e
s.kU(0,r+"  x  "+q,12,!0,l,h,16)
for(p=t.f,o=p.length,r+=": ",q+=": ",n=0;n<p.length;p.length===o||(0,A.J)(p),++n){m=p[n]
s.kU(0,m.a.toUpperCase(),11,!0,l,h,12)
s.kU(0,r+m.b,11,!1,i,k,4)
s.kU(0,q+m.c,11,!1,i,"1.00 0.98 0.92",4)}s.kU(0,"Conclusao da comparacao",12,!0,l,h,16)
s.kU(0,t.r,11,!1,i,h,4)
s.kU(0,"Pegadinhas de prova",11,!0,"0.60 0.11 0.11",g,16)
for(r=t.w,q=r.length,n=0;n<r.length;r.length===q||(0,A.J)(r),++n)s.kU(0,"- "+r[n],11,!1,i,g,4)
s.kU(0,"Frase para guardar: "+t.x,11,!0,l,h,14)
s.E_(0,"Estudos Juridicos, Resumos Tabelas Comparativas",9,!1,"0.42 0.45 0.50",k,18,100)
f.push(s)}return C.erw(f)},
erw(b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1="1 1 1 rg 0 0 595 842 re f\n",b2=A.a([],x.aX)
for(w=b3.length,v=x.R,u=0;u<b3.length;b3.length===w||(0,A.J)(b3),++u){t=b3[u]
s=A.a([],v)
for(r=t.c,q=r.length,p=t.a,o=t.b,n=744,m=0;m<r.length;r.length===q||(0,A.J)(r),++m){l=r[m].a
if(n-(l[1]*1.45+l[5])<52&&s.length!==0){b2.push(new A.aJ(s,p,o))
s=A.a([],v)
n=744}k=l[5]
j=l[1]
n-=k+j
s.push(new A.pw([l[0],j,l[2],l[3],l[4],n]))
n-=l[1]*0.45}if(s.length!==0)b2.push(new A.aJ(s,p,o))}if(b2.length===0)b2.push(new A.aJ(A.a([],v),"0.03 0.57 0.70","0.08 0.37 0.45"))
i=A.a([],x.s)
w=x.X
v=A.a([],w)
for(h=0;h<b2.length;++h)v.push(5+h*2)
i.push("<< /Type /Catalog /Pages 2 0 R >>")
i.push("<< /Type /Pages /Kids ["+new A.ab(v,new C.dRy(),x.E).a5(0," ")+"] /Count "+b2.length+" >>")
i.push(y.E)
i.push(y.d)
for(h=0;h<b2.length;){g=v[h]
f=b2[h]
e=f.a
i.push(y.s+(g+1)+" 0 R >>")
d=new A.ey("")
d.a=b1
r=b1+(f.b+" rg 0 800 595 42 re f\n")
d.a=r
d.a=r+(f.c+" rg 0 796 595 4 re f\n")
for(r=e.length,u=0;u<e.length;e.length===r||(0,A.J)(e),++u){q=e[u].a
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
o=C.erh(a0)
o=A.a5(o,"\\","\\\\")
o=A.a5(o,"(","\\(")
q="BT /"+q+" "+a1+" Tf "+a3+" rg 48 "+p+" Td ("+A.a5(o,")","\\)")+") Tj ET\n"
d.a+=q}++h
r=d.a+=y.x+h+" de "+b2.length+") Tj ET\n"
i.push("<< /Length "+B.fy.bL(r.charCodeAt(0)==0?r:r).length+" >>\nstream\n"+d.q(0)+"endstream")}a6=new A.CV($.xI())
a7=new C.dRz(a6)
a7.$1("%PDF-1.4\n")
a8=A.a([],w)
for(h=0;h<i.length;h=a9){a8.push(a6.gD(0))
a9=h+1
a7.$1(""+a9+" 0 obj\n"+i[h]+"\nendobj\n")}b0=a6.gD(0)
a7.$1("xref\n0 "+(i.length+1)+"\n")
a7.$1("0000000000 65535 f \n")
for(w=a8.length,u=0;u<a8.length;a8.length===w||(0,A.J)(a8),++u)a7.$1(B.b.aO(B.m.q(a8[u]),10,"0")+" 00000 n \n")
a7.$1("trailer\n<< /Size "+(i.length+1)+" /Root 1 0 R >>\nstartxref\n"+b0+"\n%%EOF\n")
return a6.qd()},
DJ:function DJ(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
DG:function DG(d,e,f,g,h,i,j,k,l,m){var _=this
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
aI_:function aI_(d){this.a=d},
bLH:function bLH(d){this.a=d},
bLG:function bLG(d){this.a=d},
bLF:function bLF(d){this.a=d},
aHW:function aHW(d){this.a=d},
bLv:function bLv(d){this.a=d},
bLu:function bLu(d){this.a=d},
bLt:function bLt(d){this.a=d},
aZs:function aZs(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
cMa:function cMa(d,e){this.a=d
this.b=e},
Pk:function Pk(d,e,f){this.c=d
this.d=e
this.a=f},
bnL:function bnL(d,e){this.a=d
this.b=e},
Ph:function Ph(d,e,f){this.c=d
this.d=e
this.a=f},
bnE:function bnE(d,e){this.a=d
this.b=e},
bnD:function bnD(){},
aRD:function aRD(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
cjR:function cjR(d){this.a=d},
akA:function akA(d,e,f){this.a=d
this.b=e
this.c=f},
dYY:function dYY(d){this.a=d},
dRy:function dRy(){},
dRz:function dRz(d){this.a=d},
efL(d,e,f,g){return new C.axj(g,e,f,d,null)},
axj:function axj(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.r=g
_.a=h},
bcD:function bcD(){},
bcE:function bcE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bcC:function bcC(d){this.a=d}},D,AV,AW,AX,At,AY,AZ,B_,S,B0,Au,B1,T,B2,B3,B4,B5,B6,B7,A2,Ae,Av,Aw,B8,Ax,B9,Ba,K,Bb,Ay,Az,Bc,Bd,X,Be,AA,Bf,Bg,AB,Bh,Bi,Af,Bj,Bk,Bl,Bm,Bn,Bo,Bp,Bq,Br,A3,G,Bs,Bt,Ag,Y,Bu,Bv,Bw,Bx,By,Bz,Ah,BA,Ai,A4,L,BB,BC,Z,O,A5,BD,E,M,AC,AD,N,BE,BF,A6,P,BG,AE,AF,AG,BH,BI,BJ,AH,BK,BL,A7,BM,BN,U,BO,BP,BQ,BR,Q,AI,A8,BS,A9,A_
J=c[1]
A=c[0]
B=c[2]
Aj=c[541]
AJ=c[1065]
Aa=c[470]
F=c[236]
Ak=c[1085]
AK=c[273]
AL=c[451]
AM=c[540]
A0=c[605]
R=c[769]
V=c[539]
AN=c[529]
Ab=c[1004]
AO=c[920]
Al=c[619]
A1=c[583]
AP=c[1038]
AQ=c[495]
Am=c[698]
An=c[704]
H=c[302]
AR=c[788]
AS=c[600]
AT=c[588]
Ac=c[292]
Ao=c[777]
Ap=c[220]
Aq=c[562]
I=c[256]
W=c[555]
Ar=c[576]
AU=c[459]
As=c[265]
Ad=c[448]
C=a.updateHolder(c[30],C)
D=c[1084]
AV=c[614]
AW=c[913]
AX=c[537]
At=c[126]
AY=c[366]
AZ=c[880]
B_=c[1081]
S=c[486]
B0=c[743]
Au=c[169]
B1=c[150]
T=c[977]
B2=c[247]
B3=c[264]
B4=c[472]
B5=c[200]
B6=c[533]
B7=c[1073]
A2=c[900]
Ae=c[720]
Av=c[385]
Aw=c[221]
B8=c[993]
Ax=c[705]
B9=c[597]
Ba=c[396]
K=c[312]
Bb=c[510]
Ay=c[433]
Az=c[646]
Bc=c[308]
Bd=c[461]
X=c[286]
Be=c[828]
AA=c[608]
Bf=c[714]
Bg=c[730]
AB=c[726]
Bh=c[711]
Bi=c[303]
Af=c[464]
Bj=c[345]
Bk=c[295]
Bl=c[491]
Bm=c[606]
Bn=c[408]
Bo=c[598]
Bp=c[508]
Bq=c[874]
Br=c[216]
A3=c[144]
G=c[754]
Bs=c[554]
Bt=c[740]
Ag=c[843]
Y=c[578]
Bu=c[287]
Bv=c[490]
Bw=c[528]
Bx=c[679]
By=c[485]
Bz=c[246]
Ah=c[1086]
BA=c[831]
Ai=c[413]
A4=c[432]
L=c[980]
BB=c[602]
BC=c[566]
Z=c[516]
O=c[229]
A5=c[524]
BD=c[185]
E=c[152]
M=c[915]
AC=c[176]
AD=c[912]
N=c[222]
BE=c[565]
BF=c[599]
A6=c[219]
P=c[918]
BG=c[487]
AE=c[633]
AF=c[389]
AG=c[503]
BH=c[642]
BI=c[164]
BJ=c[418]
AH=c[1087]
BK=c[272]
BL=c[522]
A7=c[261]
BM=c[266]
BN=c[274]
U=c[313]
BO=c[523]
BP=c[927]
BQ=c[534]
BR=c[536]
Q=c[327]
AI=c[377]
A8=c[538]
BS=c[484]
A9=c[753]
A_=c[340]
C.UL.prototype={
J(){return new C.b0v(new A.cq(B.b_,$.aB()))},
c1L(d,e,f){return this.x.$3(d,e,f)},
gaq(){return this.d}}
C.b0v.prototype={
m(){var w=this.d
w.a4$=$.aB()
w.Y$=0
this.a_()},
A(d){var w,v,u,t,s=this,r=null,q=A.ae(d,B.Y,x.w).w.a.a>=1024?32:16,p=s.a,o=p.c,n=x.O,m=x.p
p=A.eT(r,B.M,r,r,r,r,B.nT,A.f6(new A.z("resumos-atalho-voltar-"+o,n),new C.cWJ(d)),64,r,A.F(A.a([A.am(p.f,p.r,r,r,r,24),B.ag,A.a1(A.d(p.d,r,1,B.x,r,r,AU.J4,r,r,r),1)],m),B.i,r,B.d,B.e,0,r),r)
w=A.a([A.d(s.a.e,r,r,r,r,r,B4.Ja,r,r,r),B.J],m)
v=s.a
if(v.w){u=v.d
t=v.r
B.c.v(w,A.a([I.um(new A.z("resumos-atalho-busca-"+v.c,n),r,s.d,t,"Buscar em "+u,r,new C.cWK(s),r),B.J],m))}w.push(s.a.c1L(d,s.e,new C.cWL(s)))
return A.bC(p,B.M,A.bv(!0,r,w,r,r,new A.P(q,12,q,110),r,r,B.C,!1),r,r,new A.z("tela-atalho-resumos-"+o,n))}}
C.GP.prototype={
A(d){var w=null,v=this.c
return A.b5(w,w,w,new A.eL(!0,A.d8(new C.c6q(C.b5V(v))),w),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,!0,w,w,w,w,"Capa de "+v,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,B.S,w)}}
C.aRV.prototype={
aj(d,e){var w,v,u,t,s,r,q,p,o
$.as()
w=A.aD()
w.r=B.f.j(0.13).gB(0)
w.c=1
for(v=e.a,u=e.b,t=u*0.12,s=u*0.88,r=1;r<=3;++r){q=v*r/4
d.bR(new A.x(q,t),new A.x(q,s),w)}t=v*0.82
s=$.as()
p=A.aD()
p.r=B.f.j(0.1).gB(0)
d.aX(new A.x(t,u*0.16),v*0.34,p)
o=new A.bo(s.r,B.a8,null,null,A.a([],x.gr))
o.I(new A.ci(-v*0.2,u))
o.I(new A.b2(v*0.55,0))
o.I(new A.b2(t,0))
o.I(new A.b2(v*0.08,u))
o.I(new A.du())
t=A.aD()
t.r=B.f.j(0.07).gB(0)
d.b6(o,t)
u-=3
t=A.aD()
t.r=A.aH(this.b,B.f,0.35).gB(0)
d.cM(new A.ac(0,u,0+v,u+3),t)},
bl(d){return!d.b.u(0,this.b)}}
C.a2j.prototype={
A(d){var w=null,v=A.ae(d,B.Y,x.w).w.a.a,u=A.q(20),t=v<420?v-96:340
return Ac.mJ(w,B.y,new A.aa(t,w,A.w(A.a([D.YP,B.J,A.d(this.c.gaq(),w,3,B.x,w,w,Bl.dM,B.I,w,w),B.ai,D.elt],x.p),B.i,w,B.d,B.F,0,B.j),w),D.fkU,new A.bi(u,B.A),w)}}
C.a2k.prototype={
A(d){var w=null,v=A.q(20),u=A.d('O texto de "'+this.c.gaq()+'" n\xe3o chegou agora. Confira a conex\xe3o e tente de novo.',w,w,w,w,w,AZ.Je,w,w,w)
return Ac.mJ(A.a([A.dr(Bh.Jn,w,w,w,new C.ccr(d),w,w),A.cM(B.cN,D.fhQ,new C.ccs(d),A.c_(B.ao,w,w,w,w,w,w,w,w,w,w,w,w,w))],x.p),B.y,u,D.fiF,new A.bi(v,B.A),D.enI)}}
C.TU.prototype={
J(){return new C.akD(D.add)},
hi(){return this.f.$0()}}
C.akD.prototype={
a2(){this.a7()
this.SS()},
SS(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o
var $async$SS=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.l(new C.cnt(r))
t=4
w=7
return A.b(r.a.hi(),$async$SS)
case 7:q=e
if(r.c==null){w=1
break}r.l(new C.cnu(r,q))
t=2
w=6
break
case 4:t=3
o=s.pop()
if(r.c==null){w=1
break}r.l(new C.cnv(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$SS,v)},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(l.e||l.f||J.bE(l.d)){w=A.ae(d,B.Y,x.w).w
if(l.e)v=Ar.a29
else{v=x.p
u=A.a([A.d(l.f?"N\xe3o foi poss\xedvel carregar os subtemas agora.":"Nenhum subtema.",k,k,k,k,k,B.fb,B.I,k,k)],v)
if(l.f)B.c.v(u,A.a([B.a7,A.fv(B.cN,k,l.gbPZ(),k)],v))
v=A.w(u,B.i,k,B.d,B.F,0,B.j)}return A.u(k,new A.B(M.Nw,v,k),B.h,k,new A.aE(0,1/0,0,w.a.b*0.88),D.aL8,k,k,k,k,k,k,k,k)}w=l.a
v=C.ki(w.e)
w=w.d
u=A.a([],x.dB)
for(t=J.ag(l.d),s=x.s,r=x.e;t.t();){q=t.gC(t)
p=q.a
o=q.b
n=q.c
q=q.d
m=q==null
p=new A.ab(A.a([p,o,n,m?"":q],s),A.ets(),r).a5(0,"|")
if(m||q.length===0)q=n
o=l.a
u.push(new At.tl(p,q,o.c+" \xb7 "+C.Dm(o.e),!0))}return new At.IX(w,"resumo_"+v,u,new C.cnx(l,d),k)}}
C.MM.prototype={
P(){return"_MetodoResumo."+this.b}}
C.ln.prototype={
aJ(){return A.a6(["area",this.a,"total",this.b],x.N,x.z)}}
C.acP.prototype={}
C.awi.prototype={}
C.bgp.prototype={
gqf(){var w=this,v=!1
if(w.a.length===0)if(w.b.length===0)if(w.c.length===0){v=w.d
v=v==null||v.length===0}return v}}
C.K2.prototype={
gaq(){return this.a}}
C.bm8.prototype={
gqf(){var w=this,v=!1
if(w.a.length===0)if(w.b.length===0)if(w.c.length===0)if(w.d.length===0){v=w.e
v=v==null||v.length===0}return v}}
C.YV.prototype={}
C.J4.prototype={
q(d){return this.a},
$ibD:1}
C.ab3.prototype={
J(){return new C.alt(D.Bm,D.ddn)}}
C.alt.prototype={
ga4O(){var w=this.at
return w==null?this.at=!1:w},
a2(){var w,v=this
v.a7()
switch(v.a.w){case"cornell":w=D.tA
break
case"feynman":w=D.tB
break
case"sq3r":w=D.aB_
break
case"comparativas":w=D.aB0
break
case"fluxograma":w=D.aB1
break
default:w=D.Bm
break}v.d=w
v.vv()
v.vw()},
IO(d){return this.bEQ(d)},
bEQ(d){var w=0,v=A.m(x.D),u,t=2,s=[],r,q,p,o,n
var $async$IO=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$IO)
case 7:r=f
q=A.bh(J.v(r.a,d))
if(q==null||q.length===0){p=A.a([],x.t)
u=p
w=1
break}p=J.dE(x.j.a(B.R.bw(0,q,null)),x.P)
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
return A.l($async$IO,v)},
vv(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$vv=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.IO("resumos:favoritos"),$async$vv)
case 3:j=e
w=4
return A.b(A7.HB("resumos"),$async$vv)
case 4:i=e
f=J
w=5
return A.b(N.rs("resumo_"+C.ki(r.d.b)),$async$vv)
case 5:h=f.v(e,C.Dg(r.a.c))
if(r.c==null){w=1
break}r.l(new C.cs7(r,h,j,i))
m=r.a
if(m.x)N.jw("resumo_"+C.ki(r.d.b),C.Dg(m.c),!0,null,null,null)
w=6
return A.b(r.IO("resumos:recentes"),$async$vv)
case 6:l=e
J.a5H(l,new C.cs8(r))
q=l
m=r.a.c
J.VK(q,0,A.a6(["id",m.a,"area",m.b,"tema",m.c,"subtema",m.d,"metodo",C.ki(r.d.b),"ts",Date.now()],x.N,x.z))
t=8
w=11
return A.b(A.bj(),$async$vv)
case 11:p=e
w=12
return A.b(p.aW("String","resumos:recentes",B.R.bo(J.qN(q,500).bA(0),null)),$async$vv)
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
case 10:BN.Ab("resumos",r.a.c.a,0)
m=r.a.c
A7.Vz(m.gaq(),1,"resumos",m.b,1)
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$vv,v)},
Dl(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$Dl=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:j=!r.r
if(r.c!=null)r.l(new C.crW(r,j))
w=3
return A.b(N.jw("resumo_"+C.ki(r.d.b),C.Dg(r.a.c),!1,null,j,null),$async$Dl)
case 3:if(r.d!==D.Bm){w=1
break}w=4
return A.b(r.IO("resumos:favoritos"),$async$Dl)
case 4:m=e
J.a5H(m,new C.crX(r))
q=m
if(j){l=r.a.c
J.VK(q,0,A.a6(["id",l.a,"area",l.b,"tema",l.c,"subtema",l.d,"ts",Date.now()],x.N,x.z))}t=6
w=9
return A.b(A.bj(),$async$Dl)
case 9:p=e
w=10
return A.b(p.aW("String","resumos:favoritos",B.R.bo(q,null)),$async$Dl)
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
case 8:BM.NA("resumos",r.a.c.a,j)
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Dl,v)},
a_1(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$a_1=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:q=!u.ga4O()
if(u.c!=null)u.l(new C.crV(u,q))
t=C.ki(u.d.b)
s=C.Dg(u.a.c)
r=q?100:0
w=2
return A.b(N.jw("resumo_"+t,s,!1,q,null,r),$async$a_1)
case 2:return A.k(null,v)}})
return A.l($async$a_1,v)},
a5Z(d){return this.bWv(d)},
bWv(d){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$a5Z=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(d===t.d){w=1
break}t.l(new C.csn(t,d))
r=J
w=3
return A.b(N.rs("resumo_"+C.ki(t.d.b)),$async$a5Z)
case 3:s=r.v(f,C.Dg(t.a.c))
N.jw("resumo_"+C.ki(t.d.b),C.Dg(t.a.c),!0,null,null,null)
if(t.c==null||t.d!==d){w=1
break}t.l(new C.cso(t,s))
case 1:return A.k(u,v)}})
return A.l($async$a5Z,v)},
vw(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$vw=A.i(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$vw)
case 7:q=a5
d=r.a.c
p=A.bh(J.v(q.a,"metodologias_"+d.a))
if(p!=null&&p.length!==0){o=J.dE(x.j.a(B.R.bw(0,p,null)),x.P)
n=C.ejr(o)
if(r.c!=null)d=n.a!=null||n.b!=null
else d=!1
if(d)r.l(new C.cs9(r,n))}t=2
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
return A.b(C.dWl(d.c.a),$async$vw)
case 12:k=a5
if(r.c==null){w=1
break}r.l(new C.csa(r,k))
j=A.a([],x.t)
if(k.a!=null){d=k.a
d.toString
J.be(j,A.a6(["metodo","cornell","conteudo",r.aBL(d)],x.N,x.z))}if(k.b!=null){d=k.b
d.toString
J.be(j,A.a6(["metodo","feynman","conteudo",r.aDz(d)],x.N,x.z))}i=j
w=J.aq(i)!==0?13:14
break
case 13:t=16
w=19
return A.b(A.bj(),$async$vw)
case 19:h=a5
w=20
return A.b(h.aW("String","metodologias_"+r.a.c.a,B.R.bo(i,null)),$async$vw)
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
if(!(J.D(e,"cornell")&&k.a==null))j=J.D(e,"feynman")&&k.b==null
else j=!0
w=j?21:22
break
case 21:w=23
return A.b(r.Cz(J.D(e,"cornell")?D.tA:D.tB),$async$vw)
case 23:case 22:r.a.toString
t=2
w=11
break
case 9:t=8
a3=s.pop()
if(r.c==null){w=1
break}r.l(new C.csb(r))
w=11
break
case 8:w=2
break
case 11:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$vw,v)},
Cz(d){return this.bvA(d)},
bvA(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Cz=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d===D.tA
if(!g&&d!==D.tB||q.z!=null){w=1
break}p=g?"cornell":"feynman"
q.l(new C.csf(q,d))
t=4
g=q.a
w=7
return A.b(C.av5(g.c,p),$async$Cz)
case 7:o=a1
if(q.c==null){r=[1]
w=5
break}q.l(new C.csg(q,d,o))
t=9
w=12
return A.b(A.bj(),$async$Cz)
case 12:n=a1
m=A.a([],x.t)
g=q.as.a
if(g!=null)J.be(m,A.a6(["metodo","cornell","conteudo",q.aBL(g)],x.N,x.z))
g=q.as.b
if(g!=null)J.be(m,A.a6(["metodo","feynman","conteudo",q.aDz(g)],x.N,x.z))
l=m
w=13
return A.b(n.aW("String","metodologias_"+q.a.c.a,B.R.bo(l,null)),$async$Cz)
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
break}q.l(new C.csh(q,i))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new C.csi(q))
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Cz,v)},
aBL(d){var w,v,u,t,s,r,q=x.v,p=A.a([],q)
for(w=d.b,v=w.length,u=x.N,t=0;t<w.length;w.length===v||(0,A.J)(w),++t){s=w[t]
p.push(A.a6(["pergunta",s.a,"resposta",s.b],u,u))}q=A.a([],q)
for(w=d.c,v=w.length,t=0;t<w.length;w.length===v||(0,A.J)(w),++t){r=w[t]
q.push(A.a6(["topico",r.a,"conteudo",r.b],u,u))}return A.a6(["palavras_chave",d.a,"perguntas",p,"anotacoes",q,"resumo_geral",d.d],u,x.z)},
aDz(d){var w,v,u,t,s,r,q=x.v,p=A.a([],q)
for(w=d.c,v=w.length,u=x.N,t=0;t<w.length;w.length===v||(0,A.J)(w),++t){s=w[t]
p.push(A.a6(["ponto",s.a,"explicacao",s.b],u,u))}q=A.a([],q)
for(w=d.d,v=w.length,t=0;t<w.length;w.length===v||(0,A.J)(w),++t){r=w[t]
q.push(A.a6(["analogia",r.a,"relacao",r.b],u,u))}return A.a6(["conceito",d.a,"explicacao_simples",d.b,"lacunas",p,"analogias",q,"revisao_final",d.e],u,x.z)},
aOi(){var w,v,u,t,s,r,q,p,o,n,m=this,l=m.a.c,k=l.b+" \xb7 "+l.c+"\n"+l.gaq()+"\n\n",j=m.d
if(j===D.tA&&m.as.a!=null){j=m.as.a
j.toString
w=x.s
v=A.a(["Palavras-chave"],w)
B.c.v(v,j.a)
v.push("")
v.push("Perguntas de revis\xe3o")
for(u=j.b,t=u.length,s=0;s<u.length;u.length===t||(0,A.J)(u),++s){r=u[s]
v.push(r.a)
q=r.b
if(q.length!==0)v.push(q)}B.c.v(v,A.a(["","Anota\xe7\xf5es"],w))
for(u=j.c,t=u.length,s=0;s<u.length;u.length===t||(0,A.J)(u),++s){p=u[s]
B.c.v(v,A.a([p.a,p.b,""],w))}j=j.d
if(j!=null)B.c.v(v,A.a(["Resumo-s\xedntese",j],w))
return k+B.c.a5(v,"\n")}if(j===D.tB&&m.as.b!=null){o=m.as.b
j=x.s
w=A.a(["1. Conceito",o.a,"","2. Explica\xe7\xe3o simples",o.b,"","3. Lacunas"],j)
for(v=o.c,u=v.length,s=0;s<v.length;v.length===u||(0,A.J)(v),++s){n=v[s]
w.push(n.a+": "+n.b)}w.push("")
w.push("4. Analogias")
for(v=o.d,u=v.length,s=0;s<v.length;v.length===u||(0,A.J)(v),++s){p=v[s]
w.push(p.a+": "+p.b)}v=o.e
if(v!=null)B.c.v(w,A.a(["","Revis\xe3o final",v],j))
return k+B.c.a5(w,"\n")}j=new A.ea(A.a([l.f,l.r,l.w],x.m),x.y).a5(0,"\n\n")
w=A.V("<!--[\\s\\S]*?-->",!0,!1,!1,!1)
j=A.a5(j,w,"")
w=A.V("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
j=A.a5(j,w,"")
w=A.V(">\\s*\\[!(WARNING|NOTE|TIP|IMPORTANT)\\]",!1,!1,!1,!1)
j=A.a5(j,w,"")
w=A.V("[#*`>]",!0,!1,!1,!1)
return k+A.a5(j,w,"")},
a4P(){var w=0,v=A.m(x.H),u,t=this
var $async$a4P=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(A.oc(new A.mS(t.aOi())),$async$a4P)
case 3:if(t.c==null){w=1
break}t.l(new C.csd(t))
A.fO(B.nz,new C.cse(t),x.H)
case 1:return A.k(u,v)}})
return A.l($async$a4P,v)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=A.ae(d,B.Y,x.w).w.a,m=n.a,l=m>=1024,k=p.a.c,j=m>=840?800:m,i=n.b
i=l?i:i*0.96
w=l?D.aIP:o
v=l?o:Ba.i5
u=p.bPY(k)
m=m<380
t=m?16:20
m=m?16:20
s=x.p
r=A.a([A.d(k.b.toUpperCase(),o,o,o,o,o,D.e6Z,o,o,o),B.aa,A.d(k.gaq(),o,o,o,o,o,D.e5h,o,o,o),B.J,D.y8,B.J,p.bSj()],s)
q=k.x
if(q!=null&&B.b.p(q).length!==0)B.c.v(r,A.a([B.a7,p.bjm(k)],s))
r.push(B.J)
r.push(p.bQ0(k))
return A.b3(!1,B.H,!0,o,A.u(o,A.w(A.a([u,A.a1(A.bv(!0,o,r,o,o,new A.P(t,20,m,96),o,o,B.C,!1),1),p.biR()],s),B.i,o,B.d,B.e,0,B.j),B.a1,o,o,new A.r(B.y,o,w,v,o,o,B.l),o,i,o,o,o,o,o,j),B.h,B.y,0,o,o,o,o,o,B.U)},
bPY(d){var w,v,u,t,s=null,r=this.a.r
r=A.b3(!1,B.H,!0,s,A.aG(!1,s,!0,D.dUA,B.bb,!0,s,s,s,s,s,s,s,s,s,s,s,r,s,s,s,s,s,s,s),B.h,B.y,0,s,s,B.bb,s,s,B.U)
w=x.p
v=A.a1(A.w(A.a([A.d(d.c,s,1,B.x,s,s,D.e1f,B.I,s,s),B.aN,A.d(d.b,s,1,B.x,s,s,B.dG,B.I,s,s)],w),B.i,s,B.d,B.e,0,B.j),1)
u=this.r
t=u?B.dt:B.cj
return A.u(s,A.F(A.a([r,v,A.b3(!1,B.H,!0,s,A.aG(!1,s,!0,new A.aa(44,44,A.am(t,u?D.M3:B.f,s,s,s,22),s),B.bb,!0,s,s,s,s,s,s,s,s,s,s,s,this.gbPW(),s,s,s,s,s,s,s),B.h,B.y,0,s,s,B.bb,s,s,B.U)],w),B.i,s,B.d,B.e,0,s),B.h,s,s,M.KN,s,s,s,s,B.fT,s,s,s)},
bjm(d){var w=$.cR()
return A.cU(w,new C.cs5(w,"resumo:"+d.a,d),null,null)},
bSj(){var w,v,u,t,s,r,q,p,o,n=null,m=[D.dDr,D.dDs,D.dDt,D.dDv,D.dDw,D.dDu],l=A.q(999),k=A.ah(B.d0,1),j=A.a([],x.p)
for(w=x.O,v=0;v<6;++v){u={}
t=m[v]
u.a=null
s=u.a=t.a
r=this.d===s
q=r?B.ao:B.K
p=new A.ao(999,999)
o=new A.ao(999,999)
r=r?B.f:B.a4
j.push(new A.fK(A.aG(!1,new A.aC(o,o,o,o),!0,new A.B(AT.yk,A.d(t.b,n,1,n,n,n,new A.t(!0,r,n,n,n,n,13,B.q,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),n),n,!0,n,n,n,n,new A.z("resumo-metodo-"+s.b,w),n,n,n,n,n,n,new C.csm(u,this),n,n,n,n,n,n,n),B.U,!1,0,q,n,n,n,n,!0,B.h,B.H,new A.aC(p,p,p,p),n))}return A.dn(A.u(n,A.F(j,B.i,n,B.d,B.e,0,n),B.h,n,n,new A.r(B.y,n,k,l,n,n,B.l),n,n,n,n,B.f3,n,n,n),n,B.E,n,n,n,n,!1,B.a9)},
bQ0(d){var w,v,u=this
switch(u.d.a){case 1:if(u.x&&u.as.a==null)return u.aA0("Cornell")
w=u.as.a
if(w==null)return u.aI_("Cornell")
return u.bYy(w)
case 2:if(u.x&&u.as.b==null)return u.aA0("Feynman")
v=u.as.b
if(v==null)return u.aI_("Feynman")
return u.bYz(v)
case 0:return u.bYx(d)
case 3:return u.bYF(d)
case 4:return u.bYw(d)
case 5:return u.bYA(d)}},
aA0(d){var w=null
return new A.B(AA.qY,A.w(A.a([D.YP,B.a7,A.d("Carregando o m\xe9todo "+d+"...",w,w,w,w,w,Ax.mX,w,w,w)],x.p),B.i,w,B.d,B.e,0,B.j),w)},
aI_(d){var w,v,u,t=this,s=null,r=A.q(16),q=A.ah(D.aUw,1),p=x.p,o=A.a([A.d(d==="Cornell"?"O M\xe9todo Cornell organiza o conte\xfado em palavras-chave, perguntas de revis\xe3o e anota\xe7\xf5es.":"O M\xe9todo Feynman explica o conte\xfado em 4 passos, com linguagem simples e analogias.",s,s,s,s,s,D.eeb,B.I,s,s),B.z],p),n=t.Q
if(n!=null)B.c.v(o,A.a([B.aa,A.d(n,s,s,s,s,s,D.ax6,B.I,s,s)],p))
else if(t.y)o.push(A.d("N\xe3o foi poss\xedvel consultar o m\xe9todo "+d+" agora. Confira a conex\xe3o e tente de novo.",s,s,s,s,s,D.ax6,B.I,s,s))
o.push(B.a7)
n=t.z!=null?s:new C.csk(t,d)
w=A.c_(D.M3,s,s,s,s,s,s,s,BH.jw,s,new A.bi(A.q(999),B.A),s,s,s)
v=t.z!=null
u=v?B.th:Ab.a51
o.push(K.dd(u,new A.z("resumo-gerar-"+d.toLowerCase(),x.O),A.d(v?"Gerando\u2026":"Gerar com IA",s,s,s,s,s,B.c9,s,s,s),n,w))
if(t.y)B.c.v(o,A.a([B.a7,A.fv(B.cN,s,new C.csl(t),s)],p))
return A.u(s,A.w(o,B.i,s,B.d,B.e,0,B.j),B.h,s,s,new A.r(s,s,q,r,s,s,B.l),s,s,s,s,B.c5,s,s,s)},
bYx(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=d.r,k=d.w,j=x.gz,i=A.I(new A.W(A.a([new A.aJ("resumo","Resumo",d.f),new A.aJ("exemplos","Exemplos",l),new A.aJ("termos","Termos",k)],x.gE),new C.csr(),j),j.i("L.E"))
if(i.length===0)return D.dkY
w=B.c.aN(i,new C.css(n))?n.e:B.c.gN(i).a
j=B.c.hQ(i,new C.cst(w)).c
j.toString
v=x.p
u=A.a([],v)
if(l!=null||k!=null){l=A.a([],v)
for(k=i.length,t=0;t<i.length;i.length===k||(0,A.J)(i),++t){s={}
r=i[t]
s.a=null
q=r.a
s.a=q
p=w===q
o=p?B.ao:B.K
p=p?B.f:B.a4
l.push(A.aG(!1,m,!0,A.u(m,A.d(r.b,m,m,m,m,m,new A.t(!0,p,m,m,m,m,14,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m),B.h,m,m,new A.r(m,m,new A.br(B.A,B.A,new A.at(o,2,B.B,-1),B.A),m,m,m,B.l),m,m,m,m,B.lo,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.csu(s,n),m,m,m,m,m,m,m))}B.c.v(u,A.a([A.F(l,B.i,m,B.d,B.e,0,m),D.y8,B.J],v))}u.push(new C.aKr(j,n.f,m))
return A.w(u,B.n,m,B.d,B.e,0,B.j)},
bYy(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.c
h.toString
h=A.ae(h,B.Y,x.w).w
w=A.d("Palavras-chave".toUpperCase(),i,i,i,i,i,D.B_,i,i,i)
v=x.p
u=A.a([],v)
for(t=d.a,s=t.length,r=0;r<t.length;t.length===s||(0,A.J)(t),++r){q=t[r]
p=B.ao.j(0.12)
o=new A.ao(999,999)
n=j.f
u.push(A.u(i,A.d(q,i,i,i,i,i,new A.t(!0,A1.eq,i,i,i,i,13*n,B.q,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i),B.h,i,i,new A.r(p,i,i,new A.aC(o,o,o,o),i,i,B.l),i,i,i,i,B.fu,i,i,i))}w=A.a([new A.B(B.cm,w,i),A.cE(B.aG,u,B.aX,i,8,8),B.bp,new A.B(B.cm,A.d("Perguntas de revis\xe3o".toUpperCase(),i,i,i,i,i,D.B_,i,i,i),i)],v)
for(u=d.b,t=u.length,r=0;r<u.length;u.length===t||(0,A.J)(u),++r)B.c.v(w,A.a([new C.amB(u[r],j.f,i),B.L],v))
m=A.w(w,B.n,i,B.d,B.e,0,B.j)
w=A.a([new A.B(B.cm,A.d("Anota\xe7\xf5es".toUpperCase(),i,i,i,i,i,D.B_,i,i,i),i)],v)
for(u=d.c,t=u.length,r=0;r<u.length;u.length===t||(0,A.J)(u),++r){l=u[r]
s=14*j.f
p=A.d(l.a,i,i,i,i,i,new A.t(!0,B.f,i,i,i,i,s,B.q,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i)
B.c.v(w,A.a([p,B.aa,A.d(l.b,i,i,i,i,i,new A.t(!0,B.nf,i,i,i,i,s,i,i,i,i,i,1.6,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i),B.J],v))}k=A.w(w,B.n,i,B.d,B.e,0,B.j)
w=A.q(16)
u=A.ah(B.d0,1)
t=A.a([],v)
if(h.a.a>=768)t.push(new A.q_(A.F(A.a([A.a1(new A.B(B.ad,m,i),36),D.fmC,A.a1(new A.B(B.ad,k,i),64)],v),B.as,i,B.d,B.e,0,i),i))
else B.c.v(t,A.a([new A.B(B.ad,m,i),D.y8,new A.B(B.ad,k,i)],v))
h=d.d
if(h!=null)B.c.v(t,A.a([D.y8,new A.B(B.ad,A.w(A.a([new A.B(B.cm,A.d("Resumo-s\xedntese".toUpperCase(),i,i,i,i,i,D.B_,i,i,i),i),A.d(h,i,i,i,i,i,A.ad(i,i,B.eG,i,i,i,i,i,i,i,i,14*j.f,i,i,i,i,1.6,!0,i,i,i,i,i,i,i,i),i,i,i)],v),B.n,i,B.d,B.e,0,B.j),i)],v))
return A.u(i,A.w(t,B.i,i,B.d,B.e,0,B.j),B.a1,i,i,new A.r(i,i,u,w,i,i,B.l),i,i,i,i,i,i,i,i)},
bYz(d){var w,v,u=null,t=new C.csv(),s=new C.csx(this),r=new C.csw(this),q=x.p
r=A.a([t.$3(1,"Conceito",s.$1(d.a)),t.$3(2,"Explica\xe7\xe3o simples",s.$1(d.b)),t.$3(3,"Lacunas",r.$1(d.c)),t.$3(4,"Analogias",r.$1(d.d))],q)
t=d.e
if(t!=null){w=A.q(16)
v=A.ah(B.d0,1)
r.push(A.u(u,A.w(A.a([new A.B(B.cm,A.d("Revis\xe3o final".toUpperCase(),u,u,u,u,u,D.B_,u,u,u),u),s.$1(t)],q),B.n,u,B.d,B.e,0,B.j),B.h,u,u,new A.r(u,u,v,w,u,u,B.l),u,u,u,u,B.ad,u,u,1/0))}return A.w(r,B.i,u,B.d,B.e,0,B.j)},
aft(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new C.cs2(),j=A.a([],x.gd),i=new C.cs3(j),h=new A.ea(A.a([d.f,d.r,d.w],x.m),x.y).a5(0,"\n\n"),g=A.V("<!--[\\s\\S]*?-->",!0,!1,!1,!1)
for(h=A.a5(h,g,"").split("\n"),g=h.length,w=d.d,v=w!=null,u=d.c,t=0;t<g;++t){s=B.b.p(h[t])
if(s.length===0||B.b.R(s,"|"))continue
r=A.V("^#{1,6}\\s+(.*)$",!0,!1,!1,!1).bs(s)
if(r!=null){q=r.b[1]
q.toString
i.$1(k.$1(q))
continue}p=A.V("^([-*+]|\\d+[.)])\\s+(.*)$",!0,!1,!1,!1).bs(s)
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
for(q=j.length,t=0;t<j.length;j.length===q||(0,A.J)(j),++t){o=j[t]
r=o.a
o=o.b.a
o=B.b.p(o.charCodeAt(0)==0?o:o)
if(o.length!==0){if(r.length===0)l=!v||w.length===0?u:w
else l=r
g.push(new A.X(l,o))}}if(g.length!==0)return A.bX(g,0,A.cv(14,"count",x.S),x.fz).bA(0)
return A.a([new A.X(d.gaq(),"Sem conte\xfado neste t\xf3pico.")],h)},
Pa(d,e){var w=null,v=A.q(16),u=A.ah(B.d0,1),t=this.f
return A.u(w,A.w(A.a([A.d(d,w,w,w,w,w,A.ad(w,w,V.qD,w,w,w,w,w,w,w,w,15*t,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.L,e],x.p),B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.r(B.y,w,u,v,w,w,B.l),w,w,w,B.cm,B.ad,w,w,1/0)},
amH(d){var w=null
return A.d(d,w,w,w,w,w,A.ad(w,w,B.eG,w,w,w,w,w,w,w,w,14*this.f,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w)},
bYF(d){var w,v,u,t,s,r,q=this,p=null,o=q.aft(d),n=q.Pa("1 \xb7 Explore",q.amH("Passe os olhos pelos pontos do tema: "+new A.ab(o,new C.csy(),A.a3(o).i("ab<1,c>")).a5(0," \xb7 ")+".")),m=x.p,l=A.a([],m)
for(w=o.length,v=0;v<o.length;o.length===w||(0,A.J)(o),++v){u=o[v]
t=q.f
l.push(new A.B(B9.kH,A.d("\u2022 O que \xe9 "+u.a+" e quando se aplica?",p,p,p,p,p,new A.t(!0,B.eG,p,p,p,p,14*t,p,p,p,p,p,1.6,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),p))}l=q.Pa("2 \xb7 Pergunte",A.w(l,B.n,p,B.d,B.e,0,B.j))
w=A.a([],m)
for(t=o.length,v=0;v<o.length;o.length===t||(0,A.J)(o),++v){u=o[v]
s=14*q.f
r=A.d(u.a,p,p,p,p,p,new A.t(!0,B.f,p,p,p,p,s,B.q,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p)
B.c.v(w,A.a([r,B.aa,A.d(u.b,p,p,p,p,p,new A.t(!0,B.eG,p,p,p,p,s,p,p,p,p,p,1.6,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.a7],m))}return A.w(A.a([n,l,q.Pa("3 \xb7 Leia",A.w(w,B.n,p,B.d,B.e,0,B.j)),q.Pa("4 \xb7 Recite",q.amH("Feche o texto e explique "+d.gaq()+" em voz alta, com as suas palavras, sem olhar. Travou num ponto? \xc9 esse ponto que volta para a leitura.")),q.Pa("5 \xb7 Revise",q.amH("Volte \xe0s perguntas do passo 2 e responda cada uma de cabe\xe7a. O que sair f\xe1cil est\xe1 fixado, o que travar entra na pr\xf3xima revis\xe3o."))],m),B.i,p,B.d,B.e,0,B.j)},
bYw(d){var w,v,u,t=null,s=this.aft(d),r=new C.csp(this),q=A.q(16),p=A.ah(B.d0,1),o=x.p,n=A.a([new O.ks(t,A.a([r.$2$cabecalho("CONCEITO",!0),r.$2$cabecalho("O ESSENCIAL",!0)],o))],x.V)
for(w=s.length,v=0;v<s.length;s.length===w||(0,A.J)(s),++v){u=s[v]
n.push(new O.ks(t,A.a([r.$1(u.a),r.$1(u.b)],o)))}return A.u(t,O.a0m(D.dXW,n,D.d6o,A5.uS,A5.tl),B.a1,t,t,new A.r(B.y,t,p,q,t,t,B.l),t,t,t,t,t,t,t,t)},
bYA(d){var w,v,u,t,s,r,q=null,p=this.aft(d),o=x.p,n=A.a([],o)
for(w=0;w<p.length;++w){v=new A.ao(16,16)
u=new A.at(B.ao,1.4,B.B,-1)
t=p[w]
s=this.f
r=A.d(t.a,q,q,q,q,q,new A.t(!0,V.qD,q,q,q,q,15*s,B.q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q)
v=A.a([A.u(q,A.w(A.a([r,B.L,A.d(t.b,q,q,q,q,q,new A.t(!0,B.eG,q,q,q,q,14*s,q,q,q,q,q,1.6,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q)],o),B.n,q,B.d,B.e,0,B.j),B.h,q,q,new A.r(B.y,q,new A.br(u,u,u,u),new A.aC(v,v,v,v),q,q,B.l),q,q,q,q,B.ad,q,q,1/0)],o)
if(w<p.length-1)v.push(D.dmi)
B.c.v(n,v)}return A.w(n,B.i,q,B.d,B.e,0,B.j)},
biR(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.c
i.toString
w=A.ae(i,B.Y,x.w).w.a.a<430
v=w?40:48
i=w?12:16
u=w?12:16
t=k.az4("A",13,new C.cs_(k),v)
s=w?40:52
r=A.d(""+B.k.a6(k.f*100)+"%",j,j,j,j,j,Bd.lN,B.I,j,j)
q=k.az4("A",18,new C.cs0(k),v)
p=k.ga4O()?B.ao:B.y
o=w?10:12
o=A.c_(p,j,j,j,j,B.f,j,AQ.q_,new A.P(o,0,o,0),j,new A.bi(A.q(999),B.A),j,j,B.Uu)
p=A.am(k.ga4O()?B.dV:B.d1,j,j,j,j,17)
p=K.dd(p,D.fj4,A.d(k.ga4O()?"Conclu\xeddo":"Concluir",j,j,j,j,j,j,j,j,j),k.gbfY(),o)
o=A.jN(v,v)
n=k.w
m=n?B.dI:Bx.mo
l=x.p
return A.u(j,A.F(A.a([t,new A.aa(s,j,r,j),q,B.N,new A.bR(1,B.ap,new A.bM(B.aE,j,j,new A.cJ(B.aU,B.aE,B.h,A.F(A.a([p,A.bd(j,o,j,j,A.am(m,n?Bp.kA:B.f,j,j,j,20),j,j,k.gbQ_(),B.W,j,j,"Copiar",j),A.bd(j,A.jN(v,v),j,j,D.bws,j,j,new C.cs1(k),B.W,j,j,"Enviar",j)],l),B.i,j,B.d,B.F,0,j),j),j),j)],l),B.i,j,B.d,B.e,0,j),B.h,j,j,D.aLG,j,j,j,j,new A.P(i,10,u,14),j,j,j)},
az4(d,e,f,g){var w=null
return A.b3(!1,B.H,!0,A.q(8),A.aG(!1,A.q(8),!0,new A.aa(g,40,A.aR(A.d(d,w,w,w,w,w,A.ad(w,w,B.f,w,w,w,w,w,w,w,w,e,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,B.y,0,w,w,w,w,w,B.U)}}
C.amB.prototype={
J(){return new C.aVy()}}
C.aVy.prototype={
A(d){var w=this,v=null,u=w.a.c,t=B.y.j(0.5),s=A.q(12),r=A.ah(B.d0,1),q=A.q(12),p=A.a1(A.d(u.a,v,v,v,v,v,A.ad(v,v,B.f,v,v,v,v,v,v,v,v,14*w.a.d,v,v,B.q,v,1.4,!0,v,v,v,v,v,v,v,v),v,v,v),1),o=x.p
o=A.a([A.aG(!1,q,!0,new A.B(B.bc,A.F(A.a([p,B.N,A.am(w.d?Bt.rd:BC.ls,B.a4,v,v,v,16)],o),B.n,v,B.d,B.e,0,v),v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.cEo(w),v,v,v,v,v,v,v)],o)
if(w.d&&u.b.length!==0)o.push(new A.B(B0.a10,new A.bM(B.a2,v,v,A.d(u.b,v,v,v,v,v,A.ad(v,v,B.a4,v,v,v,v,v,v,v,v,14*w.a.d,v,v,v,v,1.6,!0,v,v,v,v,v,v,v,v),v,v,v),v),v))
return A.u(v,A.DC(B.aQ,A.w(o,B.i,v,B.d,B.e,0,B.j),B.u,B.ax,Aa.dS,v),B.h,v,v,new A.r(t,v,r,s,v,v,B.l),v,v,v,v,v,v,v,v)}}
C.aKr.prototype={
Dn(d,e){var w,v,u,t,s,r,q,p=A.a([],x.ce),o=new C.c_q(p)
for(w=A.V("(\\*\\*[^*]+\\*\\*|__[^_]+__|\\*[^*\\n]+\\*|_[^_\\n]+_|`[^`]+`|\\[[^\\]]+\\]\\([^)]*\\))",!0,!1,!1,!1).hf(0,d),w=new A.nW(w.a,w.b,w.c),v=x.cz,u=0;w.t();){t=w.d
s=(t==null?v.a(t):t).b
r=s.index
o.$2(B.b.Z(d,u,r),e)
q=s[0]
q.toString
if(B.b.R(q,"**")||B.b.R(q,"__"))o.$2(B.b.Z(q,2,q.length-2),e.pM(B.f,B.q))
else if(B.b.R(q,"`"))o.$2(B.b.Z(q,1,q.length-1),e.c3r(Ai.fP,"monospace"))
else if(B.b.R(q,"["))o.$2(B.b.Z(q,1,B.b.ca(q,"]")),e.UL(Ai.fP,B.l4))
else o.$2(B.b.Z(q,1,q.length-1),e.c3t(B.b8,B.bG))
u=r+s[0].length}o.$2(B.b.aw(d,u),e)
return p},
A(c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7="resumos-heading-",b8="^[-*+]\\s+",b9=b5.d,c0=A.ad(b6,b6,B.eG,b6,b6,b6,b6,b6,b6,b6,b6,15*b9,b6,b6,b6,b6,1.8,!0,b6,b6,b6,b6,b6,b6,b6,b6),c1=x.p,c2=A.a([],c1),c3=A.V("<!--[\\s\\S]*?-->",!0,!1,!1,!1),c4=A.a5(b5.c,c3,"").split("\n")
for(c3=x.O,w=x.s,v=x.e,u=v.i("au.E"),t=x.o,s=x.V,r=0;q=c4.length,r<q;++r){p=c4[r]
o=B.b.p(p)
if(o.length===0){c2.push(B.L)
continue}n=A.V("^!\\[([^\\]]*)\\]\\(([^)]+)\\)$",!0,!1,!1,!1).bs(o)
if(n!=null){c2.push(new A.B(B.pa,new A.q1(new C.c_s(A.lh(n.b[2]),n),b6),b6))
continue}if(B.b.R(o,"|")&&B.b.cT(o,"|")){m=A.a([],t)
while(r<q){l=B.b.p(c4[r])
if(!B.b.R(l,"|")||!B.b.cT(l,"|"))break
k=A.I(new A.ab(A.a(B.b.Z(l,1,l.length-1).split("|"),w),new C.c_t(),v),u)
if(!B.c.cG(k,new C.c_u()))m.push(k);++r}--r
if(m.length!==0){j=B.c.bZ(m,0,new C.c_v())
q=BD.bTT(B.d0)
i=A.a([],s)
for(h=0;h<m.length;++h){g=h===0
f=g?B.ao.j(0.16):B.K
e=A.a([],c1)
for(d=0;d<j;++d){a0=m[h]
a0=d<a0.length?a0[d]:""
a0=b5.Dn(a0,g?c0.pM(B.f,B.q):c0)
e.push(new A.b6(D.aJE,new A.B(B.hb,A.eO(new A.bn(b6,a0,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6),b6))}i.push(new O.ks(new A.r(f,b6,b6,b6,b6,b6,B.l),e))}c2.push(new A.B(B.mh,new A.KK(B.a9,!1,b6,b6,b6,O.a0m(q,i,b6,AS.Y3,A5.tl),B.E,b6,b6),b6))}continue}i=A.V("^(---+|\\*\\*\\*+|___+)$",!0,!1,!1,!1)
if(i.b.test(o)){c2.push(D.dkx)
continue}if(B.b.R(o,"#")){a1=A.V("^#{1,6}",!0,!1,!1,!1).bs(o).b[0].length
q=A.V("^#{1,6}\\s*",!0,!1,!1,!1)
a2=B.b.p(A.a5(o,q,""))
if(c2.length!==0)if(J.D(B.c.gam(c2).a,new A.z(b7+a2,c3)))continue
switch(a1){case 1:q=21
break
case 2:q=19
break
case 3:q=17
break
default:q=15.5
break}i=a1===1?22:18
q=b5.Dn(a2,new A.t(!0,B.f,b6,b6,b6,b6,q*b9,B.q,b6,b6,b6,b6,1.3,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6,b6))
c2.push(new A.B(new A.P(0,i,0,7),A.eO(new A.bn(b6,q,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),new A.z(b7+a2,c3)))}else{i=A.V(b8,!0,!1,!1,!1)
if(!i.b.test(o)){i=A.V("^\\d+[.)]\\s+",!0,!1,!1,!1)
i=i.b.test(o)}else i=!0
if(i){a3=A.V("^(\\d+[.)])\\s+(.*)$",!0,!1,!1,!1).bs(o)
a4=B.m.K(p.length-B.b.aZr(p).length,0,8)
q=a3==null
i=q?18:30
if(q)g=new A.B(Bb.uA,A.u(b6,b6,B.h,b6,b6,D.aJT,b6,5,b6,b6,b6,b6,b6,5),b6)
else{g=a3.b[1]
g.toString
g=A.d(g,b6,b6,b6,b6,b6,c0.pM(B.ao,B.q),b6,b6,b6)}q=q?b6:a3.b[2]
if(q==null){q=A.V(b8,!0,!1,!1,!1)
q=A.h7(o,q,"",0)}q=b5.Dn(q,c0)
c2.push(new A.B(new A.P(8+a4*2,0,0,5),A.F(A.a([new A.aa(i,b6,g,b6),new A.aN(1,B.P,A.eO(new A.bn(b6,q,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6)],c1),B.n,b6,B.d,B.e,0,b6),b6))}else if(B.b.R(o,">")){i=A.V("^>\\s?",!0,!1,!1,!1)
a5=B.b.p(A.h7(o,i,"",0))
for(;;){a6=r+1
if(!(a6<q&&B.b.R(B.b.p(c4[a6]),">")))break
i=B.b.p(c4[a6])
g=A.V("^>\\s?",!0,!1,!1,!1)
a7=B.b.p(A.h7(i,g,"",0))
if(a7.length!==0)a5=a5.length===0?a7:a5+"\n"+a7
r=a6}a8=A.V("^\\[!(WARNING|NOTE|TIP|IMPORTANT)\\]\\s*",!1,!1,!1,!1).bs(a5)
a9=a8!=null
if(a9){q=a8.b
a5=B.b.p(B.b.aw(a5,q.index+q[0].length))}if(a5.length===0)continue
b0=a9?B.ar:B.ao
b1=B.c.aN(c2,new C.c_w())
if(a9)q=b1?new A.z("resumos-alerta-prova-"+c2.length,c3):D.aA6
else q=b6
i=b0.j(a9?0.13:0.08)
g=new A.ao(10,10)
f=A.a([],c1)
if(a9)B.c.v(f,A.a([A.am(S.a4d,b0,b6,b6,b6,20),An.j4],c1))
e=b5.Dn(a5,c0)
f.push(new A.aN(1,B.P,A.eO(new A.bn(b6,e,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6))
c2.push(A.u(b6,A.F(f,B.n,b6,B.d,B.e,0,b6),B.h,b6,b6,new A.r(i,b6,new A.br(B.A,B.A,B.A,new A.at(b0,4,B.B,-1)),new A.aC(g,g,g,g),b6,b6,B.l),b6,b6,q,AE.kJ,B.hx,b6,b6,1/0))}else{b2=A.V("^([^:]{2,36}):\\s+(.+)$",!0,!1,!1,!1).bs(o)
if(b2!=null&&!B.b.R(o,"http")){q=b2.b
i=q[1]
i.toString
b3=B.b.p(i)
q=q[2]
q.toString
i=new A.ao(10,10)
b4=new A.at(B.d0,1,B.B,-1)
c2.push(A.u(b6,new A.q1(new C.c_x(b5,b3,c0,B.b.p(q)),b6),B.h,b6,b6,new A.r(B.f.j(0.035),b6,new A.br(b4,b4,b4,b4),new A.aC(i,i,i,i),b6,b6,B.l),b6,b6,b6,B.bM,BO.yi,b6,b6,1/0))}else{q=b5.Dn(o,c0)
c2.push(new A.B(B.bM,A.eO(new A.bn(b6,q,b6,B.a3,b6,b6,b6,b6,b6,b6,b6),b6,b6,b6,b6,b6),b6))}}}}return new A.b6(Bg.qp,Br.e7J(A.w(c2,B.n,b6,B.d,B.e,0,B.j)),b6)}}
C.CC.prototype={
J(){return new C.aqp(D.cAD,D.adc,AD.FS,U.bd,U.bd,D.FW,B.r,new A.cq(B.b_,$.aB()))}}
C.aqp.prototype={
galw(){var w=this.dx
return w==null?this.dx=A.iA(0,!0,null,null):w},
gaDV(){var w=this.dy
return w==null?this.dy=A.jF(!0,null,!0,!0,null,null,!1):w},
ga0e(){var w=this.fx
return w==null?this.fx="materias":w},
ga1B(){var w=this.fy
return w==null?this.fy="todos":w},
gza(){var w=this.go
return w==null?this.go=AW.Ru:w},
gaKe(){var w,v,u,t,s=A.a([],x.t)
for(w=J.ag(this.w);w.t();){v=w.gC(w)
u=J.R(v)
t=u.h(v,"metodo")
t=t==null?null:B.b.p(J.a_(t))
if((t==null?"":t).length===0)u=C.ki(this.a.d)==="conceituais"
else{u=u.h(v,"metodo")
u=u==null?null:B.b.p(J.a_(u))
u=C.ki(u==null?"":u)===C.ki(this.a.d)}if(u)s.push(v)}return s},
gaOI(){return J.k0(this.d,0,new C.dEH())},
gbW7(){return J.k0(this.f,0,new C.dEI())},
a2(){var w,v=this
v.a7()
if(v.a.at!=null){w=v.gazC()
v.cx=w
v.cy.sd8(0,w)}v.BX()
v.vu()},
m(){var w=this,v=w.db
if(v!=null)v.V(0)
v=w.cy
v.a4$=$.aB()
v.Y$=0
v=w.dx
if(v!=null)v.m()
v=w.dy
if(v!=null)v.m()
v=w.fr
if(v!=null)v.m()
w.a_()},
CN(d){return this.bEU(d)},
bEU(d){var w=0,v=A.m(x.D),u,t=2,s=[],r,q,p,o,n
var $async$CN=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$CN)
case 7:r=f
q=A.bh(J.v(r.a,d))
if(q==null||q.length===0){u=U.bd
w=1
break}p=J.fr(x.j.a(B.R.bw(0,q,null)),x.f)
p=A.eQ(p,new C.dEe(),p.$ti.i("L.E"),x.P)
p=A.I(p,A.M(p).i("L.E"))
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=U.bd
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$CN,v)},
vu(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j
var $async$vu=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:n=AC.dW1().bU(new C.dDU())
m=t.CN("resumos:favoritos")
l=t.CN("resumos:recentes")
k=A7.HB("resumos").bU(new C.dDV())
w=3
return A.b(n,$async$vu)
case 3:j=e
if(t.c==null){w=1
break}t.l(new C.dDW(t,j))
w=4
return A.b(m,$async$vu)
case 4:s=e
w=5
return A.b(l,$async$vu)
case 5:r=e
w=6
return A.b(k,$async$vu)
case 6:q=e
w=7
return A.b(N.rs("resumo_"+C.ki(t.a.d)),$async$vu)
case 7:p=e
if(t.c==null){w=1
break}t.l(new C.dDX(t,s,r,q,p))
w=t.a.at!=null?8:10
break
case 8:w=11
return A.b(t.Tt(),$async$vu)
case 11:w=9
break
case 10:o=t.cx
if(B.b.p(o).length!==0)t.I7(o)
case 9:case 1:return A.k(u,v)}})
return A.l($async$vu,v)},
De(){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$De=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=3
return A.b(t.CN("resumos:favoritos"),$async$De)
case 3:s=e
w=4
return A.b(t.CN("resumos:recentes"),$async$De)
case 4:r=e
w=5
return A.b(A7.HB("resumos"),$async$De)
case 5:q=e
w=6
return A.b(N.rs("resumo_"+C.ki(t.a.d)),$async$De)
case 6:p=e
if(t.c==null){w=1
break}t.l(new C.dEq(t,s,r,q,p))
case 1:return A.k(u,v)}})
return A.l($async$De,v)},
aBq(d){var w=J.ds(this.gza()),v=x.c,u=v.i("eU<L.E,c>")
return A.cs(new A.eU(new A.W(new A.ea(w.ep(w,new C.dE1()).e2(0,new C.dE2(),x.d),v),d,v.i("W<L.E>")),new C.dE3(),u),u.i("L.E")).a},
btT(d){var w=J.ds(this.gza()),v=x.c,u=v.i("eU<L.E,c>")
return A.cs(new A.eU(new A.W(new A.ea(w.ep(w,new C.dE9()).e2(0,new C.dEa(),x.d),v),d,v.i("W<L.E>")),new C.dEb(),u),u.i("L.E")).a},
aDq(d,e){return this.btT(new C.dE8(E.dC(d),E.dC(e)))},
aBo(d){return this.aBq(new C.dE_(E.dC(d)))},
aBp(d,e){return this.aBq(new C.dE0(E.dC(d),E.dC(e)))},
IN(d,e,f){return this.bEL(d,e,f,f.i("N<0>?"))},
bEL(d,e,f,g){var w=0,v=A.m(g),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$IN=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$IN)
case 7:r=i
q=A.bh(J.v(r.a,d))
if(q==null||q.length===0){u=null
w=1
break}o=J.dE(x.j.a(B.R.bw(0,q,null)),x.P)
n=A.M(o).i("@<b7.E>").cw(f).i("ab<1,2>")
m=A.I(new A.ab(o,e,n),n.i("au.E"))
p=m
o=J.aq(p)===0?null:p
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
return A.l($async$IN,v)},
Dm(d,e){return this.bwV(d,e)},
bwV(d,e){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o
var $async$Dm=A.i(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bj(),$async$Dm)
case 6:s=g
w=7
return A.b(s.aW("String",d,B.R.bo(e,null)),$async$Dm)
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
return A.l($async$Dm,v)},
gazC(){var w=this,v=A.a([w.a.ax],x.m),u=w.a.at
if(u!=null)v.push("artigo "+A.n(u))
v.push(w.a.ay)
v.push(w.a.ch)
return new A.W(v,new C.dDO(),x.an).a5(0," ")},
bPN(d){var w,v,u,t,s,r=this,q=r.a.at
if(q==null)return!1
w=d.b
if(w==null)w=""
v=d.c
if(v==null)v=""
u=E.dC(d.a+" "+w+" "+v+" "+d.gaq())
v=A.V("(?:art\\.?|artigo)\\s*"+A.n(q)+"(?![0-9])",!0,!1,!1,!1)
if(!v.b.test(u))return!1
w=r.a.ax
t=E.dC(w==null?"":w)
w=r.a.ay
s=E.dC(w==null?"":w)
w=!0
if(!(t.length!==0&&B.b.k(u,t)))if(!(s.length!==0&&B.b.k(u,s))){w=r.a.as
w=B.b.k(u,E.dC(w==null?"":w))}return w},
Tt(){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$Tt=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:if(t.ax||t.a.at==null){w=1
break}t.ax=!0
w=3
return A.b(t.I7(t.gazC()),$async$Tt)
case 3:if(t.c==null){w=1
break}s=t.x
r=A.a3(s).i("W<1>")
q=A.I(new A.W(s,t.gbPM(),r),r.i("L.E"))
w=q.length!==0?4:5
break
case 4:w=6
return A.b(t.BI(B.c.gN(q)),$async$Tt)
case 6:w=1
break
case 5:t.l(new C.dEG(t))
case 1:return A.k(u,v)}})
return A.l($async$Tt,v)},
BX(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$BX=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.IN("resumos_areas_cache_v1",C.evG(),x.U),$async$BX)
case 3:n=e
if(r.c==null){w=1
break}if(n!=null)r.l(new C.dDQ(r,n))
t=5
r.a.toString
w=8
return A.b(C.b6v(),$async$BX)
case 8:q=e
if(r.c==null){w=1
break}if(J.bE(q)){p=A.aX("Base de resumos vazia.")
throw A.y(p)}r.l(new C.dDR(r,q))
p=J.bI(q,new C.dDS(),x.P)
p=A.I(p,p.$ti.i("au.E"))
w=9
return A.b(r.Dm("resumos_areas_cache_v1",p),$async$BX)
case 9:t=2
w=7
break
case 5:t=4
m=s.pop()
if(r.c==null){w=1
break}r.l(new C.dDT(r))
w=7
break
case 4:w=2
break
case 7:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$BX,v)},
pr(d){return this.bcP(d)},
bcP(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$pr=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:r.a.toString
C.et8(d,null)
r.cy.cl(0,B.bO)
p=r.dy
if(p!=null)p.ha()
r.l(new C.dDi(r,d))
p="resumos_temas_cache_v1:"+d
w=3
return A.b(r.IN(p,E.evH(),x.cm),$async$pr)
case 3:o=f
if(r.c==null||r.z!==d){w=1
break}r.a.toString
n=E.b66(r.f,d)
if(o!=null||n!=null)r.l(new C.dDj(r,o,n))
t=5
r.a.toString
w=8
return A.b(E.auT(d),$async$pr)
case 8:q=f
if(r.c==null||r.z!==d){w=1
break}if(J.bE(q)){p=A.aX("Temas vazios.")
throw A.y(p)}r.l(new C.dDk(r,q))
m=J.bI(q,new C.dDl(),x.P)
m=A.I(m,m.$ti.i("au.E"))
w=9
return A.b(r.Dm(p,m),$async$pr)
case 9:t=2
w=7
break
case 5:t=4
k=s.pop()
if(r.c==null||r.z!==d){w=1
break}r.l(new C.dDm(r))
w=7
break
case 4:w=2
break
case 7:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$pr,v)},
btZ(){var w,v=this
v.cy.cl(0,B.bO)
w=v.fr
if(w!=null)w.ha()
v.l(new C.dEc(v))},
bPX(d){var w,v=this
v.l(new C.dDK(v,d))
w=v.db
if(w!=null)w.V(0)
if(v.z!=null)return
if(B.b.p(d).length===0){v.l(new C.dDL(v))
return}v.l(new C.dDM(v))
v.db=A.cD(B.js,new C.dDN(v,d))},
I7(d){return this.btq(d)},
btq(a5){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$I7=A.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:a0=C.f1j(r.f,a5)
a1=E.dC(a5)
a2=x.a
a3=A.a([],a2)
for(i=J.ag(r.d);i.t();){h=i.gC(i)
g=h.a
f=E.dC(g)
if(A.dm(f,a1,0)&&!B.c.aN(a0,new C.dE5(h)))a3.push(new C.yX(g,null,null,""))}a3=A.I(a3,x.g)
B.c.v(a3,a0)
q=a3
if(r.c!=null&&r.cx===a5)r.l(new C.dE6(r,q))
t=4
w=7
return A.b(C.dVv(a5),$async$I7)
case 7:p=a7
if(r.c==null||r.cx!==a5||J.bE(p)){w=1
break}o=A.ar(x.N)
for(a3=q,i=a3.length,e=0;e<a3.length;a3.length===i||(0,A.J)(a3),++e){n=a3[e]
h=E.dC(n.a)
g=n.b
g=E.dC(g==null?"":g)
f=n.c
J.be(o,h+"|"+g+"|"+E.dC(f==null?"":f))}m=o
l=A.a([],a2)
for(o=J.ag(p);o.t();){k=o.gC(o)
a2=E.dC(k.b)
a3=E.dC(k.c)
i=k.d
j=a2+"|"+a3+"|"+E.dC(i==null?"":i)
if(J.be(m,j))J.be(l,new C.yX(k.b,k.c,k.d,k.a))}r.l(new C.dE7(r,q,l))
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
return A.l($async$I7,v)},
JD(d,e){return this.beB(d,e)},
beB(d,e){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$JD=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.dL(B.K,null,new C.dDH(t,e,d),null,r,!0,!0,!0,null,null,null,!1,!1,x.A),$async$JD)
case 3:s=g
if(s==null||t.c==null){w=1
break}w=4
return A.b(t.t2(s,!1),$async$JD)
case 4:case 1:return A.k(u,v)}})
return A.l($async$JD,v)},
HH(d){return this.bol(d)},
bol(a7){var w=0,v=A.m(x.A),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$HH=A.i(function(a8,a9){if(a8===1){s.push(a9)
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
return A.b(q.$4$area$id$subtema$tema(a4,i,h,j),$async$HH)
case 10:g=a9
w=8
break
case 9:a4=a7.b
j=a7.c
i=a7.a
h=a7.d
w=11
return A.b(C.dW4(a4,i,h,j),$async$HH)
case 11:g=a9
case 8:p=g
if(p!=null&&p.gaZ8()){if(i.length===0)i=p.a
if(h==null)h=p.b
f=a7.e
if(f==null)f=A.b8(p.c,null)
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
return A.b(C.dWD(a7.b,a7.a,a4,a7.c),$async$HH)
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
return A.l($async$HH,v)},
t2(d,e){return this.bep(d,e)},
ZJ(d){return this.t2(d,!0)},
bep(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l
var $async$t2=A.i(function(f,g){if(f===1){s.push(g)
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
A.li(null,null,!1,null,new C.dDD(d),m,null,!0,x.H)
w=8
return A.b(q.HH(d),$async$t2)
case 8:o=g
m=q.c
if(m!=null&&p){A.af(m,!0).cd()
p=!1}case 7:m=q.c
if(m==null){r=[1]
w=4
break}if(o.f!=null){l=o.f
l.toString
l=B.b.p(l).length===0}else l=!0
w=l?9:10
break
case 9:w=11
return A.b(A.li(null,null,!0,null,new C.dDE(d),m,null,!0,x.cJ),$async$t2)
case 11:n=g
w=J.D(n,!0)&&q.c!=null?12:13
break
case 12:q.at=!1
w=14
return A.b(q.t2(d,e),$async$t2)
case 14:case 13:r=[1]
w=4
break
case 10:w=15
return A.b(q.ZE(o,e),$async$t2)
case 15:w=16
return A.b(q.De(),$async$t2)
case 16:r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(p&&q.c!=null){m=q.c
m.toString
A.af(m,!0).cd()}q.at=!1
w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$t2,v)},
BH(d){return this.ben(d)},
ben(d){var w=0,v=A.m(x.H),u,t=this,s,r,q,p
var $async$BH=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=J.R(d)
r=E.iP(s.h(d,"id"))
q=E.iP(s.h(d,"area"))
p=E.iP(s.h(d,"tema"))
s=E.iP(s.h(d,"subtema")).length===0?null:E.iP(s.h(d,"subtema"))
if(q.length===0){w=1
break}w=p.length===0?3:4
break
case 3:w=5
return A.b(t.pr(q),$async$BH)
case 5:w=1
break
case 4:w=6
return A.b(t.ZJ(new E.hU(r,q,p,s,null,null,null,null,null,null)),$async$BH)
case 6:case 1:return A.k(u,v)}})
return A.l($async$BH,v)},
BI(d){return this.beo(d)},
beo(d){var w=0,v=A.m(x.H),u=this,t,s
var $async$BI=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=d.c
w=s!=null&&d.b!=null?2:4
break
case 2:t=d.b
t.toString
w=5
return A.b(u.ZJ(new E.hU(d.d,d.a,t,s,null,null,null,null,null,null)),$async$BI)
case 5:w=3
break
case 4:s=d.b
t=d.a
w=s!=null?6:8
break
case 6:w=9
return A.b(u.JD(s,t),$async$BI)
case 9:w=7
break
case 8:w=10
return A.b(u.pr(t),$async$BI)
case 10:case 7:case 3:return A.k(null,v)}})
return A.l($async$BI,v)},
ZE(d,e){return this.bdV(d,e)},
bdV(d,e){var w=0,v=A.m(x.H),u=this,t,s
var $async$ZE=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:s=u.c
s.toString
s=A.ae(s,B.Y,x.w).w
t=u.c
t.toString
w=2
return A.b(BK.HG(B.D.j(0.8),!0,"Fechar resumo",t,new C.dDB(u,s.a.a>=1024,d,e),new C.dDC(),B.js,x.H),$async$ZE)
case 2:return A.k(null,v)}})
return A.l($async$ZE,v)},
A(d){var w=null,v=this.z
return A.u(w,v==null?this.bUH(d):this.bUR(d,v),B.h,B.M,w,w,w,w,w,w,w,w,w,w)},
bVs(){switch(this.a.d){case"cornell":var w=D.dIW
break
case"feynman":w=D.dJm
break
case"sq3r":w=D.dJP
break
case"comparativas":w=D.dI6
break
case"fluxograma":w=D.dJv
break
case"mapas":w=D.dIO
break
case"palacio":w=D.dH3
break
default:w=D.dHa
break}return w},
bKG(d){var w=this,v=C.kj(w.a.d),u=w.bVs(),t=w.gaDV(),s=B2.a5_(null,w.gbdu(),new C.dEm(w),new C.dEn(w))
s=A.I(A.bX(s,0,A.cv(3,"count",x.S),A.a3(s).c),x.bJ)
s.push(new A.d9([B.d1,"Conclu\xeddos",new C.dEo(w),!1]))
s.push(new A.d9([B.f6,"Estat\xedsticas",w.gbdw(),!1]))
return B3.JR(s,w.cy,t,"Buscar mat\xe9ria, tema ou t\xf3pico","Busque por mat\xe9ria, tema ou t\xf3pico","resumos",v.a,v.b,u.c,v.c,w.gaLb(),new C.dEp(w,d),!1,u.a,u.b)},
aev(d){var w,v={}
v.a=v.b=v.c=null
w=this.a
switch(d){case"concluidos":w=new A.aJ("Conclu\xeddos","Resumos conclu\xeddos neste m\xe9todo ("+C.Dm(w.d)+").",B.d1)
break
case"recentes":w=new A.aJ("Recentes","Resumos abertos por \xfaltimo neste m\xe9todo ("+C.Dm(w.d)+").",B.e6)
break
default:w=new A.aJ("Favoritos","Resumos guardados neste m\xe9todo ("+C.Dm(w.d)+").",B.d7)
break}v.c=w.a
v.b=w.b
v.a=w.c
w=this.c
w.toString
A.af(w,!1).al(A.n0(new C.dDp(v,this,d),x.H))},
bdx(){var w=this.c
w.toString
A.af(w,!1).al(A.n0(new C.dDz(this),x.H))},
ak0(d,e,f){var w=null,v=A.q(16)
return A.a1(A.u(w,A.w(A.a([A.am(d,Bj.bF,w,w,w,21),B.ai,A.d(E.vO(e),w,w,w,w,w,B.wx,w,w,w),A.d(f.toUpperCase(),w,w,w,w,w,D.ecC,w,w,w)],x.p),B.i,w,B.d,B.e,0,B.j),B.h,w,w,new A.r(B.y,w,w,v,w,w,B.l),w,w,w,w,BS.DT,w,w,w),1)},
bdv(){var w,v=this
v.id=B5.Rv("resumo_"+C.ki(v.a.d))
w=v.c
w.toString
A.af(w,!1).al(A.n0(new C.dDv(v),x.H))},
bv4(d,e,f,g,h,i){var w=null,v=A.ae(d,B.Y,x.w).w,u=A.aR(A.u(w,w,B.h,w,w,new A.r(B.f.j(0.22),w,w,A.q(999),w,w,B.l),w,6,w,w,w,w,w,48),w,w,w),t=A.u(w,w,B.h,w,w,new A.r(e,w,w,A.q(999),w,w,B.l),w,22,D.fjm,w,w,w,w,4),s=A.am(g,e,w,w,w,21),r=x.p,q=A.a([A.d(i,w,w,w,w,w,B.iG,w,w,w)],r)
B.c.v(q,A.a([B.aN,A.d(h,w,w,w,w,w,B.bx,w,w,w)],r))
return A.cp(!0,A.u(w,A.dn(A.w(A.a([u,B.J,A.F(A.a([t,B.ag,s,An.j4,A.a1(A.w(q,B.n,w,B.d,B.e,0,B.j),1),A.bd(w,w,w,w,BA.ES,w,w,new C.dEd(d),w,w,w,"Fechar",w)],r),B.i,w,B.d,B.e,0,w),B.Z,f],r),B.as,w,B.d,B.e,0,B.j),w,B.E,w,w,w,w,!1,B.C),B.h,w,new A.aE(0,1/0,0,v.a.b*0.88),D.aL3,w,w,w,B.f4,BP.DP,w,w,w),B.W,!1)},
aln(d,e){var w=null,v=x.p,u=A.a([D.bul,B.Z,A.d(d,w,w,w,w,w,B.fb,B.I,w,w)],v)
if(e!=null)B.c.v(u,A.a([B.J,A.fv(B.cN,w,e,A.hf(w,w,w,w,w,w,w,w,w,Ai.fP,w,w,w,w,w,D.aIq,w,w,w,w))],v))
return new A.B(M.Nw,A.w(u,B.i,w,B.d,B.e,0,B.j),w)},
ST(d){return this.aln(d,null)},
aBF(){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.eZ(n.gaKe()),k=l==null,j=k?"Direito Constitucional":E.iP(J.v(l,"area"))
if(k)w="Direitos e Garantias Fundamentais"
else{k=J.R(l)
w=E.iP(k.h(l,"subtema")).length===0?E.iP(k.h(l,"tema")):E.iP(k.h(l,"subtema"))}k=A.q(16)
v=A.q(16)
u=A.a([C.kj(n.a.d).a.j(0.2),C.kj(n.a.d).a.j(0.05)],x.Y)
t=A.q(16)
s=A.dR(By.x9,new A.aa(76,88,new C.GP(j,m),m),B.a1,m)
r=n.a.d
q=x.p
r=A.F(A.a([A.am(B.k7,C.kj(r).b,m,m,m,12),Bn.j3,A.a1(new A.cJ(B.aU,B.a2,B.h,A.d("CONTINUAR ESTUDANDO",m,1,m,m,m,A.ad(m,m,C.kj(r).b,m,m,m,m,m,m,m,m,10,m,m,B.T,m,m,!0,m,0.7,m,m,m,m,m,m),m,m,m),m),1)],q),B.i,m,B.d,B.e,0,m)
p=A.d(w,m,1,B.x,m,m,S.awO,m,m,m)
o=n.a.d
return A.b3(!1,B.H,!0,k,A.aG(!1,v,!0,A.ym(A.F(A.a([s,BG.wk,A.a1(A.w(A.a([r,B.cu,p,B.cu,A.F(A.a([A.u(m,m,B.h,m,m,new A.r(C.kj(o).b,m,m,m,m,m,B.af),m,6,m,m,m,m,m,6),B.aW,A.a1(A.d(j,m,1,B.x,m,m,A.ad(m,m,C.kj(o).b.j(0.9),m,m,m,m,m,m,m,m,11.5,m,m,B.q,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),1)],q),B.i,m,B.d,B.e,0,m)],q),B.n,m,B.aq,B.e,0,B.j),1),new A.B(S.a0D,A.am(B.kN,C.kj(n.a.d).b,m,m,m,28),m)],q),B.i,m,B.d,B.e,0,m),m,new A.r(m,m,m,t,m,new A.aY(B.a2,B.aE,B.O,u,m,m),B.l),88,m,m),m,!0,m,m,m,m,D.fgu,m,m,m,m,m,m,new C.dE4(n,l,j),m,m,m,m,m,m,m),B.h,B.K,0,m,m,m,m,m,B.U)},
bfM(){return new Ap.Eo(this.ga0e(),C.kj(this.a.d).a,new C.dDJ(this),D.cqs,"resumos-feynman-categoria",null)},
bFA(){var w,v,u,t,s,r=null,q=A.a([],x.p)
for(w=x.O,v=0;v<11;++v){u=B.FA[v]
t=u.a
if(t!=="S\xfamulas"){s=this.a.y==null?r:new C.dEf(this,u)
q.push(new A.B(M.MY,new I.nz(t,"",u.c,!0,!1,r,s,r,r,r,u.b,r,new A.z("resumos-feynman-lei-"+t,w),r,64,r),r))}}return A.w(q,B.as,D.fcR,B.d,B.e,0,B.j)},
bFE(){var w,v,u,t,s=null,r=A.a([],x.p)
for(w=x.O,v=0;v<6;++v){u=D.c6P[v]
t=this.a.y==null?s:new C.dEh(this)
r.push(new A.B(M.MY,new I.nz(u,"",B.cF,!0,!1,s,t,s,s,s,B.di,s,new A.z("resumos-feynman-sumula-"+u,w),s,64,s),s))}return A.w(r,B.as,D.fgt,B.d,B.e,0,B.j)},
bUH(d){var w,v,u,t,s,r=this,q=null,p=A.ae(d,B.Y,x.w).w.a.a>=1024?32:16,o=B.b.p(r.cx).length===0,n=r.galw(),m=r.bKG(d),l=x.p,k=A.a([],l)
if(o&&C.ki(r.a.d)==="feynman"){w=A.a([r.bfM(),B.bz],l)
if(r.ga0e()==="materias")B.c.v(w,A.a([r.aBF(),B.cS],l))
B.c.v(k,w)}else if(o)B.c.v(k,A.a([r.aBF(),B.cS],l))
if(!o)k.push(r.bPQ())
else if(C.ki(r.a.d)==="feynman"&&r.ga0e()==="lei-seca")k.push(r.bFA())
else if(C.ki(r.a.d)==="feynman"&&r.ga0e()==="sumulas")k.push(r.bFE())
else if(r.Q&&J.bE(r.d))k.push(Ad.uJ)
else if(r.ch)k.push(r.aln("N\xe3o foi poss\xedvel carregar os resumos agora.",r.gbm5()))
else if(J.bE(r.d))k.push(r.ST("Nenhum resumo importado ainda."))
else{o=A.a([],l)
w=A.a([r.bRH()],l)
v=r.a
u=v.d
if(C.ki(u)!=="feynman"){t=v.Q
u=C.kj(u)
s=v.z
v=v.y==null?q:new C.dEz(r)
B.c.v(w,A.a([B.bp,new A.IO(v,s,u.a,t,B.FA,q)],l))}if(C.ki(r.a.d)==="conceituais")B.c.v(w,A.a([B.bp,r.bRJ()],l))
if(C.ki(r.a.d)==="cornell")B.c.v(w,A.a([B.bp,D.dPs],l))
if(C.ki(r.a.d)==="feynman")B.c.v(w,A.a([B.bp,D.dPH],l))
if(C.ki(r.a.d)==="fluxograma")B.c.v(w,A.a([B.bp,D.dPI],l))
if(C.ki(r.a.d)==="sq3r")B.c.v(w,A.a([B.bp,D.dPJ],l))
if(C.ki(r.a.d)==="comparativas")B.c.v(w,A.a([B.bp,D.dPr],l))
w.push(B.bp)
w.push(new C.aeL(r.a.d,q))
B.c.v(o,w)
B.c.v(k,o)}o=A.bv(!0,q,A.a([m,new A.B(new A.P(p,14,p,48),A.aR(new A.b6(Ag.oB,A.w(k,B.as,q,B.d,B.e,0,B.j),q),q,q,q),q)],l),n,q,B.W,q,q,B.C,!1)
n=r.galw()
return new A.aK(B.Q,q,B.X,B.u,A.a([o,C.efL("resumos",C.kj(r.a.d).a,new C.dEA(r),n)],l),q)},
bRJ(){var w,v,u,t,s,r,q,p,o,n=A.a([],x.Q)
for(w=1;w<=5;++w)if(C.evF(w)!=null){v=C.evF(w)
v.toString
n.push(v)}u=new A.W(n,new C.dEx(this),x.b3).gD(0)
v=n.length
t=v===0?0:u/v
s=this.a.d
r=C.kj(s)
q=B.k.a6(t*100)
p=x.p
v=A.a([new As.oy("C\xf3digo Penal, artigos 1 a 5","Conceituais do piloto, um artigo por vez",B.aV,r.a,null),B.z,Aw.ZZ(D.ffs,C.kj(s).a,t,D.flX,q,""+u+" de "+v+" conclu\xeddos"),B.z],p)
for(s=n.length,o=0;o<n.length;n.length===s||(0,A.J)(n),++o)B.c.v(v,A.a([new A.eg(new C.dEy(this,n[o]),null),B.Z],p))
return A.w(v,B.n,D.fii,B.d,B.e,0,B.j)},
bRH(){var w,v,u=this,t=null,s=u.c
s.toString
A.ae(s,B.Y,x.w).toString
s=u.a.d
w=C.kj(s)
v=C.kj(s)
s=C.kj(s).a.r9()>0.45?B.M:B.f
return A.w(A.a([new A.zE("\xc1reas do Direito",A.cM(B.Jo,D.fm7,u.gbHa(),A.c_(v.a,t,t,t,t,s,t,B.kg,B.e5,t,new A.bi(A.q(999),B.A),t,B.ex,B.q3)),w.a,t),B.z,new A.aa(t,164,Bc.fX(!0,180,t,new C.dEu(u),J.aq(u.d),D.fbz,t,B.ep,t,B.a9,new C.dEv(),!1),t)],x.p),B.n,t,B.d,B.e,0,B.j)},
bHb(){var w=null,v=this.c
v.toString
A.dL(B.K,w,new C.dEl(this),w,v,!0,!0,!0,w,w,w,!1,!1,x.H)},
bls(d){var w,v,u,t,s,r,q,p,o=null,n=this.c
n.toString
n=A.ae(n,B.Y,x.w).w
w=d.a
C.b5V(w)
v=E.dC(w)
v=A.a5(v," ","-")
u=A.q(18)
n=n.a.a>=1024?176:148
t=A.q(18)
s=A.d(w,o,2,B.x,o,o,D.e82,o,o,o)
r=d.b
q=E.vO(r)
r=r===1?"t\xf3pico":"t\xf3picos"
p=x.p
return A.b3(!1,B.H,!0,o,A.aG(!1,u,!0,A.u(o,new A.aK(B.Q,o,B.bK,B.u,A.a([new C.GP(w,o),D.b2D,new A.B(B.b9,A.w(A.a([B.bJ,s,B.aa,A.d(q+" "+r,o,1,o,o,o,D.e4c,o,o,o)],p),B.n,o,B.d,B.e,0,B.j),o)],p),o),B.a1,o,o,new A.r(o,o,o,t,M.a9y,o,B.l),o,o,o,o,o,o,o,n),o,!0,o,o,o,o,new A.z("resumos-area-carrossel-"+v,x.O),o,o,o,o,o,o,new C.dDP(this,d),o,o,o,o,o,o,o),B.h,B.K,0,o,o,o,o,o,B.U)},
bFC(d,e,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=d==="favoritos",h=d==="concluidos",g=x.t,f=A.a([],g)
for(w=J.ds(k.gza()),w=w.gU(w),v=x.N,u=x.z;w.t();){t=w.gC(w)
if(!(i&&t.b.c))s=h&&t.b.b
else s=!0
if(s){t=t.a
if(C.Ac(t)!=null)f.push(A.a6(["id",C.Ac(t).a,"area",C.Ac(t).b,"tema",C.Ac(t).c,"subtema",C.Ac(t).d],v,u))}}r=new A.ab(f,new C.dEg(),x.bi).di(0)
if(h)q=f
else if(i){f=A.I(f,x.P)
if(C.ki(k.a.d)==="conceituais")for(w=J.ag(k.r);w.t();){v=w.gC(w)
u=J.v(v,"id")
u=u==null?j:B.b.p(J.a_(u))
if(!r.k(0,u==null?"":u))f.push(v)}q=f}else{f=k.gaKe()
q=f}p=C.ki(k.a.d)==="conceituais"?k.y:B.r
o=E.dC(a0)
if(o.length===0)n=q
else{g=A.a([],g)
for(f=q.length,m=0;m<q.length;q.length===f||(0,A.J)(q),++m){l=q[m]
w=J.R(l)
v=w.h(l,"area")
v=v==null?j:B.b.p(J.a_(v))
if(v==null)v=""
u=w.h(l,"tema")
u=u==null?j:B.b.p(J.a_(u))
if(u==null)u=""
w=w.h(l,"subtema")
w=w==null?j:B.b.p(J.a_(w))
if(w==null)w=""
w=E.dC(v+" "+u+" "+w)
if(A.dm(w,o,0))g.push(l)}n=g}g=x.p
f=A.a([],g)
if(q.length===0)w=!(i&&p.gbF(p))
else w=!1
if(w){if(h)g="Nenhum resumo conclu\xeddo neste m\xe9todo ainda. Abra um t\xf3pico e toque em Concluir."
else g=i?"Nenhum resumo favoritado neste m\xe9todo ainda.":"Nenhum resumo aberto neste m\xe9todo ainda."
f.push(k.ST(g))}else{w=n.length
if(w===0)f.push(k.ST("Nenhum resumo com esse nome aqui."))
else for(m=0;m<n.length;n.length===w||(0,A.J)(n),++m)B.c.v(f,A.a([k.bmD(n[m],e,h,i),Z.f9],g))}if(i&&p.gbF(p)){g=p.gD(p)
w=p.gD(p)===1?"":"s"
v=p.gD(p)===1?"":"s"
f.push(new A.B(AF.mi,A.d(""+g+" favorito"+w+" sincronizado"+v+" na conta.",j,j,j,j,j,B.bx,j,j,j),j))}return A.w(f,B.as,j,B.d,B.e,0,B.j)},
bmD(d,e,f,g){var w,v,u=null,t=J.R(d),s=E.iP(t.h(d,"area")),r=E.iP(t.h(d,"subtema")).length===0?E.iP(t.h(d,"tema")):E.iP(t.h(d,"subtema"))
t=E.iP(t.h(d,"tema"))
w=C.kj(this.a.d)
if(f)v=B.d1
else v=g?B.cj:B.e6
return I.p3(56,u,u,f,w.a,!0,u,v,u,new C.dDY(this,e,d),u,"Abrir",s+" \xb7 "+t,r,A.F(A.a([A.dR(A.q(8),new A.aa(34,44,new C.GP(s,u),u),B.a1,u),B.N,D.B3,W.pt],x.p),B.i,u,B.d,B.F,0,u))},
bPQ(){var w,v,u,t,s,r=this,q=null
if(r.as&&r.x.length===0)return Ad.uJ
if(r.x.length===0){w=x.p
v=A.a([],w)
u=r.ay
if(u!=null)B.c.v(v,A.a([A.d(u,D.aAc,q,q,q,q,Ak.Vf,q,q,q),B.z],w))
v.push(r.ST("Nenhuma mat\xe9ria, tema ou t\xf3pico com esse nome."))
return A.w(v,B.as,q,B.d,B.e,0,B.j)}w=x.p
v=A.a([],w)
u=r.ay
if(u!=null)B.c.v(v,A.a([A.d(u,D.aAc,q,q,q,q,Ak.Vf,q,q,q),B.Z],w))
u=r.x.length
t=u===1?"":"s"
v.push(A.d(""+u+" resultado"+t,q,q,q,q,q,Y.fa,q,q,q))
v.push(B.Z)
for(u=r.x,t=u.length,s=0;s<u.length;u.length===t||(0,A.J)(u),++s)B.c.v(v,A.a([new A.eg(new C.dEt(r,u[s]),q),Z.f9],w))
return A.w(v,B.as,q,B.d,B.e,0,B.j)},
bml(d,e,f){var w,v,u,t,s,r,q=null,p=d.a,o=this.aBo(p),n=d.b,m=n===0?0:B.k.K(o/n,0,1),l=E.dC(p)
l=A.a5(l," ","-")
w=B.b.aO(B.m.q(e+1),2,"0")
v=E.vO(n)
u=n===1?"t\xf3pico dispon\xedvel":"t\xf3picos dispon\xedveis"
n=o===0?"":" \xb7 "+o+" de "+n+" conclu\xeddos neste m\xe9todo \xb7 "+B.k.a6(m*100)+"%"
t=C.kj(this.a.d)
s=C.b5V(p)
r=A.F(A.a([A.dR(A.q(8),new A.aa(34,44,new C.GP(p,q),q),B.a1,q),B.N,D.B3,W.pt],x.p),B.i,q,B.d,B.F,0,q)
return I.p3(56,q,new A.z("resumos-area-"+l,x.O),!1,t.a,!0,q,s.b,q,f,m,"Abrir",w+" \xb7 "+v+" "+u+n,p,r)},
bUR(d,e){var w,v,u,t,s,r,q=this,p=null,o=A.ae(d,B.Y,x.w).w.a.a>=1024?32:16,n=C.ev_(B.b.p(q.cx)),m=J.bK(q.e,new C.dEC(q,n,e)),l=A.I(m,m.$ti.i("L.E")),k=J.k0(q.e,0,new C.dED()),j=q.aBo(e),i=k===0?0:B.k.K(j/k,0,1)
m=C.Dm(q.a.d)
w=J.aq(q.e)
v=J.aq(q.e)===1?"tema":"temas"
u=E.vO(k)
t=k===1?"t\xf3pico":"t\xf3picos"
s=x.p
t=A.F(A.a([new A.dV(q.gbtY(),"Voltar",p),B.V,A.a1(new As.oy(e,"\xc1rea \xb7 "+m+" \xb7 "+w+" "+v+" \xb7 "+u+" "+t,C.b5V(e).b,C.kj(q.a.d).a,p),1)],s),B.i,p,B.d,B.e,0,p)
u=E.vO(k)
v=B.k.a6(i*100)
w=q.a.d
u=Aw.ZZ(D.fc8,C.kj(w).a,i,D.fdV,v,""+j+" de "+u+" conclu\xeddos neste m\xe9todo")
w=C.kj(w)
v=q.fr
m=v==null?q.fr=A.jF(!0,p,!0,!0,p,p,!1):v
m=A.u(p,A.aR(new A.b6(Ag.oB,A.w(A.a([t,B.a7,u,B.z,I.um(D.fcA,p,q.cy,w.a,"Buscar tema ou t\xf3pico",m,q.gaLb(),p),B.z,new Ap.Eo(q.ga1B(),C.kj(q.a.d).a,new C.dEE(q),Aq.aeL,"resumos-temas-filtro",p)],s),B.as,p,B.d,B.e,0,B.j),p),p,p,p),B.h,B.M,p,p,p,p,p,p,new A.P(o,12,o,12),p,p,p)
w=A.a([],s)
if(q.Q&&J.bE(q.e))w.push(Ad.uJ)
else if(q.ch)w.push(q.aln("N\xe3o foi poss\xedvel carregar os temas agora.",new C.dEF(q,e)))
else if(l.length===0){if(n.length!==0)v="Nenhum tema com esse nome."
else if(q.ga1B()==="concluidos")v="Nenhum tema com resumo conclu\xeddo neste m\xe9todo ainda."
else v=q.ga1B()==="favoritos"?"Nenhum tema com resumo favoritado neste m\xe9todo ainda.":"Nenhum tema nesta \xe1rea."
w.push(q.ST(v))}else for(r=0;r<l.length;++r)B.c.v(w,A.a([q.bmF(l[r],e,r),Z.f9],s))
return A.w(A.a([m,A.a1(A.bv(!0,p,A.a([A.aR(new A.b6(Ag.oB,A.w(w,B.as,p,B.d,B.e,0,B.j),p),p,p,p)],s),p,p,new A.P(o,16,o,48),p,p,B.C,!1),1)],s),B.i,p,B.d,B.e,0,B.j)},
bmF(d,e,f){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=d.a,k=n.aBp(e,l),j=n.aDq(e,l),i=d.c,h=i===0?0:B.k.K(k/i,0,1),g=E.dC(l)
g=A.a5(g," ","-")
w=B.b.aO(B.m.q(f+1),2,"0")
v=i===1?"subtema":"subtemas"
u=k===0?"":" \xb7 "+k+" conclu\xeddos neste m\xe9todo"
if(j===0)t=""
else{t=j===1?"favorito":"favoritos"
t=" \xb7 "+j+" "+t}s=C.kj(n.a.d)
r=C.b5V(e)
q=i>0&&k>=i
p=x.p
o=A.a([],p)
if(j>0)B.c.v(o,A.a([D.a4W,B.N],p))
o.push(A.dR(A.q(8),new A.aa(34,44,new C.GP(e,m),m),B.a1,m))
o.push(B.N)
o.push(D.B3)
o.push(W.pt)
return I.p3(56,m,new A.z("resumos-tema-"+g,x.O),q,s.a,!0,m,r.b,m,new C.dDZ(n,d,e),h,"Abrir",w+" \xb7 "+i+" "+v+u+t,l,A.F(o,B.i,m,B.d,B.F,0,m))}}
C.yX.prototype={
gaq(){var w=this.c
if(w==null)w=this.b
return w==null?this.a:w}}
C.DH.prototype={
gec(){var w=this.x
return w==null?"Art. "+this.a+"\xba":w},
gaq(){return this.b}}
C.aHX.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([A.F(A.a([A.u(n,n,B.h,n,n,new A.r(B.bk,n,n,A.q(2),n,n,B.l),n,18,n,n,n,n,n,3),B.N,D.E_,K.dd(D.pr,D.ffv,D.qb,new C.bLx(d),A.c_(B.bk,n,n,n,n,B.f,n,B.kg,B.e5,n,new A.bi(A.q(999),B.A),n,n,B.q3))],m),B.i,n,B.d,B.e,0,n),B.z],m)
for(w=x.O,v=0;v<5;++v){u=D.aaB[v]
t=new A.ao(16,16)
s=""+u.a
r=new A.ao(16,16)
q=new A.at(B.a0,1,B.B,-1)
p=new A.ao(999,999)
o=u.x
B.c.v(l,A.a([new A.fK(A.aG(!1,n,!0,A.u(n,A.F(A.a([A.u(n,A.d(o==null?"Art. "+s+"\xba":o,n,n,n,n,n,Af.fl,n,n,n),B.h,n,n,new A.r(B.bk,n,n,new A.aC(p,p,p,p),n,n,B.l),n,n,n,n,R.fv,n,n,n),B.V,new A.aN(1,B.P,A.w(A.a([A.d(u.b,n,n,n,n,n,B.mW,n,n,n),B.aN,A.d(""+u.d.length+" perguntas, anota\xe7\xf5es, pegadinhas e s\xedntese",n,n,n,n,n,Q.be,n,n,n)],m),B.n,n,B.d,B.e,0,B.j),n),A_.pu],m),B.i,n,B.d,B.e,0,n),B.h,n,n,new A.r(n,n,new A.br(q,q,q,q),new A.aC(r,r,r,r),n,n,B.l),n,n,n,n,B.b9,n,n,n),n,!0,n,n,n,n,new A.z("cornell-cp-artigo-"+s,w),n,n,n,n,n,n,new C.bLy(d,u),n,n,n,n,n,n,n),B.U,!1,0,B.y,n,n,n,n,!0,B.a1,B.H,new A.aC(t,t,t,t),n),B.Z],m))}return A.w(l,B.n,D.fhq,B.d,B.e,0,B.j)}}
C.IW.prototype={
J(){return new C.aRF(A.ar(x.S))}}
C.aRF.prototype={
A(d){var w,v,u,t=this,s=null,r=t.a.c,q=A.ae(d,B.Y,x.w).w,p=H.dK(d)?64:s,o=H.dK(d)?A.f6(s,new C.cke(d)):s,n=A.d("Cornell, "+t.a.d+" "+r.gec(),s,s,s,s,s,B.dp,s,s,s),m=t.d,l=m?"Mostrar anota\xe7\xf5es":"Modo revis\xe3o",k=""+r.a,j=x.O,i=x.p
n=A.eT(A.a([A.bd(s,s,s,s,A.am(m?B.ro:B.vb,s,s,s,s,s),s,D.ffg,new C.ckf(t),s,s,s,l,s),new A.B(A4.iQ,K.dd(D.pr,new A.z("cornell-cp-exportar-pdf-"+k,j),D.qb,new C.ckg(t,d,r),A.c_(B.y,s,s,s,s,A8.iN,s,B.kg,B.e5,s,new A.bi(A.q(999),B.A),s,s,A9.mZ)),s)],i),B.jY,s,s,s,B.f,s,o,p,s,n,s)
p=A.q(18)
o=A.u(s,A.w(A.a([A.d(t.a.d.toUpperCase()+", "+r.gec().toUpperCase(),s,s,s,s,s,D.e6Y,s,s,s),B.ai,A.d(r.b,s,s,s,s,s,S.J3,s,s,s),B.aa,D.et5],i),B.n,s,B.d,B.e,0,B.j),B.h,B.bk,s,s,s,s,s,s,B.an,s,s,1/0)
l=A.a([t.alo(B.a0,L.k_,A8.iN,A.a([A.d(r.c,s,s,s,s,s,D.UM,s,s,s)],i),"Texto da lei"),B.bz],i)
if(q.a.a>=768)l.push(new A.q_(A.F(A.a([A.a1(t.aJx(r),36),D.fmD,A.a1(t.axQ(r),64)],i),B.as,s,B.d,B.e,0,s),s))
else B.c.v(l,A.a([t.aJx(r),D.b3V,t.axQ(r)],i))
l.push(B.bz)
q=A.a([],i)
for(m=r.f,w=m.length,v=0;v<m.length;m.length===w||(0,A.J)(m),++v){u=m[v]
q.push(new A.B(B.bl,A.F(A.a([A.u(s,s,B.h,s,s,new A.r(B.cY,s,s,s,s,s,B.af),s,7,s,G.nE,s,s,s,7),B.ag,new A.aN(1,B.P,A.d(u,s,s,s,s,s,D.q4,s,s,s),s)],i),B.n,s,B.d,B.e,0,s),s))}l.push(t.alo(B.eZ,D.Ln,B.cY,q,"Pegadinhas de prova"))
l.push(B.a7)
l.push(t.alo(B.ic,G.xy,B.bg,A.a([A.d(r.r,s,s,s,s,s,D.q4,s,s,s),B.Z,A.d("Frase para guardar: "+r.w,s,s,s,s,s,D.e4y,s,s,s)],i),"S\xedntese Cornell"))
return A.bC(n,B.M,A.dn(A.aR(new A.b6(B.i7,A.u(s,A.w(A.a([o,new A.B(B.an,A.w(l,B.n,s,B.d,B.e,0,B.j),s)],i),B.n,s,B.d,B.e,0,B.j),B.a1,s,s,new A.r(B.y,s,s,p,D.R0,s,B.l),s,s,new A.z("cornell-cp-folha-"+k,j),s,s,s,s,s),s),s,s,s),s,B.E,s,B.ad,s,s,!1,B.C),s,s,s)},
aJx(d){var w,v,u,t=null,s=x.p,r=A.a([D.eoH,B.Z],s)
for(w=d.d,v=0;v<w.length;v=u){u=v+1
B.c.v(r,A.a([A.d(""+u+". "+w[v],t,t,t,t,t,D.edA,t,t,t),B.z],s))}return A.w(r,B.n,t,B.d,B.e,0,B.j)},
axQ(d){var w,v,u,t,s,r,q=this,p=null,o=x.p,n=A.a([D.ekt,B.Z],o)
for(w=d.e,v=q.e,u=0;u<w.length;++u){t=q.d
s=t?new C.ckc(q,u):p
t=t&&!v.k(0,u)?0.12:1
r=w[u]
n.push(A.cb(p,new A.mo(t,new A.B(B.bl,A.F(A.a([A.u(p,p,B.h,p,p,new A.r(B.bk,p,p,p,p,p,B.af),p,7,p,G.nE,p,p,p,7),B.ag,new A.aN(1,B.P,A.d(r,p,p,p,p,p,D.q4,p,p,p),p)],o),B.n,p,B.d,B.e,0,p),p),p),B.E,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,s,p,p,p,p,p,p,p,p,p,p,p,!1,B.at))}if(q.d)n.push(D.dlN)
return A.w(n,B.n,p,B.d,B.e,0,B.j)},
alo(d,e,f,g,h){var w=null,v=A.q(14),u=A.ah(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ad(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.T,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.L],x.p)
B.c.v(t,g)
return A.u(w,A.w(t,B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.r(e,w,u,v,w,w,B.l),w,w,w,w,B.ad,w,w,1/0)}}
C.DI.prototype={
gec(){var w=this.z
return w==null?"Art. "+this.a+"\xba":w},
gaq(){return this.b}}
C.aHY.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([A.F(A.a([A.u(n,n,B.h,n,n,new A.r(B.ar,n,n,A.q(2),n,n,B.l),n,18,n,n,n,n,n,3),B.N,D.E_,K.dd(D.pr,D.fbv,D.qb,new C.bLA(d),A.c_(B.ar,n,n,n,n,B.M,n,B.kg,B.e5,n,new A.bi(A.q(999),B.A),n,n,B.q3))],m),B.i,n,B.d,B.e,0,n),B.z],m)
for(w=x.O,v=0;v<5;++v){u=D.ab9[v]
t=new A.ao(16,16)
s=""+u.a
r=new A.ao(16,16)
q=new A.at(B.a0,1,B.B,-1)
p=new A.ao(999,999)
o=u.z
B.c.v(l,A.a([new A.fK(A.aG(!1,n,!0,A.u(n,A.F(A.a([A.u(n,A.d(o==null?"Art. "+s+"\xba":o,n,n,n,n,n,D.e98,n,n,n),B.h,n,n,new A.r(B.ar,n,n,new A.aC(p,p,p,p),n,n,B.l),n,n,n,n,R.fv,n,n,n),B.V,new A.aN(1,B.P,A.w(A.a([A.d(u.b,n,n,n,n,n,B.mW,n,n,n),B.aN,A.d("Explique simples, analogia, lacunas e ensine de volta",n,n,n,n,n,Q.be,n,n,n)],m),B.n,n,B.d,B.e,0,B.j),n),A_.pu],m),B.i,n,B.d,B.e,0,n),B.h,n,n,new A.r(n,n,new A.br(q,q,q,q),new A.aC(r,r,r,r),n,n,B.l),n,n,n,n,B.b9,n,n,n),n,!0,n,n,n,n,new A.z("feynman-cp-artigo-"+s,w),n,n,n,n,n,n,new C.bLB(d,u),n,n,n,n,n,n,n),B.U,!1,0,B.y,n,n,n,n,!0,B.a1,B.H,new A.aC(t,t,t,t),n),B.Z],m))}return A.w(l,B.n,D.fiX,B.d,B.e,0,B.j)}}
C.IY.prototype={
J(){return new C.aRI(A.ar(x.S))}}
C.aRI.prototype={
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.a.c,n=H.dK(d)?64:p,m=H.dK(d)?A.f6(p,new C.ckP(d)):p,l=A.d("Feynman, "+q.a.d+" "+o.gec(),p,p,p,p,p,B.dp,p,p,p),k=q.d,j=k?"Mostrar explica\xe7\xe3o":"Modo revis\xe3o",i=""+o.a,h=x.O,g=x.p
l=A.eT(A.a([A.bd(p,p,p,p,A.am(k?B.ro:B.vb,p,p,p,p,p),p,D.flY,new C.ckQ(q),p,p,p,j,p),new A.B(A4.iQ,K.dd(D.pr,new A.z("feynman-cp-exportar-pdf-"+i,h),D.qb,new C.ckR(q,d,o),A.c_(B.y,p,p,p,p,B.bg,p,B.kg,B.e5,p,new A.bi(A.q(999),B.A),p,p,A9.mZ)),p)],g),B.ic,p,p,p,B.f,p,m,n,p,l,p)
n=A.q(18)
m=A.u(p,A.w(A.a([A.d(q.a.d.toUpperCase()+", "+o.gec().toUpperCase(),p,p,p,p,p,D.eak,p,p,p),B.ai,A.d(o.b,p,p,p,p,p,D.e2_,p,p,p),B.aa,D.eg2],g),B.n,p,B.d,B.e,0,B.j),B.h,B.ar,p,p,p,p,p,p,B.an,p,p,1/0)
j=A.a([q.a4Q(B.ic,G.xy,B.bg,A.a([A.d(o.c,p,p,p,p,p,D.UM,p,p,p)],g),"Texto da lei"),B.bz,q.alp(0,"1. Explique simples",o.d),q.alp(1,"2. Analogia do dia a dia",o.e),q.alp(2,"3. Exemplo resolvido",o.f),q.bLs(3,"4. Lacunas, onde trava",o.r)],g)
if(q.d)j.push(D.dlL)
k=A.a([],g)
for(w=o.w,v=0;v<w.length;v=u){u=v+1
k.push(new A.B(B.bM,A.d(""+u+". "+w[v],p,p,p,p,p,D.e1G,p,p,p),p))}j.push(q.a4Q(B.a0,L.k_,V.CF,k,"5. Ensine de volta, sem olhar"))
j.push(B.a7)
k=A.a([],g)
for(w=o.x,t=w.length,s=0;s<w.length;w.length===t||(0,A.J)(w),++s){r=w[s]
k.push(new A.B(B.bl,A.F(A.a([A.u(p,p,B.h,p,p,new A.r(B.cY,p,p,p,p,p,B.af),p,7,p,G.nE,p,p,p,7),B.ag,new A.aN(1,B.P,A.d(r,p,p,p,p,p,D.q4,p,p,p),p)],g),B.n,p,B.d,B.e,0,p),p))}j.push(q.a4Q(B.eZ,D.Ln,B.cY,k,"Pegadinhas de prova"))
j.push(B.a7)
j.push(q.a4Q(B.ic,G.xy,B.bg,A.a([A.d(o.y,p,p,p,p,p,D.ede,p,p,p)],g),"Frase para guardar"))
return A.bC(l,B.M,A.dn(A.aR(new A.b6(B.i7,A.u(p,A.w(A.a([m,new A.B(B.an,A.w(j,B.n,p,B.d,B.e,0,B.j),p)],g),B.n,p,B.d,B.e,0,B.j),B.a1,p,p,new A.r(B.y,p,p,n,D.R0,p,B.l),p,p,new A.z("feynman-cp-folha-"+i,h),p,p,p,p,p),p),p,p,p),p,B.E,p,B.ad,p,p,!1,B.C),p,p,p)},
alp(d,e,f){var w=null,v=this.d,u=v?new C.ckN(this,d):w,t=A.d(e.toUpperCase(),w,w,w,w,w,D.ay9,w,w,w)
return new A.B(B.kG,A.cb(w,A.w(A.a([t,B.L,A.d(f,w,w,w,w,w,A.ad(w,w,B.a5.j(v&&!this.e.k(0,d)?0.12:1),w,w,w,w,w,w,w,w,15,w,w,w,w,1.55,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.n,w,B.d,B.e,0,B.j),B.E,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,w,w,w,w,w,!1,B.at),w)},
bLs(d,e,f){var w,v,u,t,s,r=null,q=this.d,p=q?new C.ckL(this,d):r,o=A.d(e.toUpperCase(),r,r,r,r,r,D.ay9,r,r,r)
q=q&&!this.e.k(0,d)?0.12:1
w=x.p
v=A.a([],w)
for(u=f.length,t=0;t<f.length;f.length===u||(0,A.J)(f),++t){s=f[t]
v.push(new A.B(B.bl,A.F(A.a([A.u(r,r,B.h,r,r,new A.r(B.ar,r,r,r,r,r,B.af),r,7,r,G.nE,r,r,r,7),B.ag,new A.aN(1,B.P,A.d(s,r,r,r,r,r,D.q4,r,r,r),r)],w),B.n,r,B.d,B.e,0,r),r))}return new A.B(B.kG,A.cb(r,A.w(A.a([o,B.L,A.fo(A.w(v,B.i,r,B.d,B.e,0,B.j),r,q)],w),B.n,r,B.d,B.e,0,B.j),B.E,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,p,r,r,r,r,r,r,r,r,r,r,r,!1,B.at),r)},
a4Q(d,e,f,g,h){var w=null,v=A.q(14),u=A.ah(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ad(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.T,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.L],x.p)
B.c.v(t,g)
return A.u(w,A.w(t,B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.r(e,w,u,v,w,w,B.l),w,w,w,w,B.ad,w,w,1/0)}}
C.q9.prototype={}
C.ud.prototype={
gec(){var w=this.x
return w==null?"Art. "+this.a+"\xba":w},
gaq(){return this.b}}
C.aHZ.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=A.a([A.F(A.a([A.u(n,n,B.h,n,n,new A.r(B.dQ,n,n,A.q(2),n,n,B.l),n,18,n,n,n,n,n,3),B.N,D.E_,K.dd(D.pr,D.ffG,D.qb,new C.bLD(d),A.c_(B.dQ,n,n,n,n,B.f,n,B.kg,B.e5,n,new A.bi(A.q(999),B.A),n,n,B.q3))],m),B.i,n,B.d,B.e,0,n),B.z],m)
for(w=x.O,v=0;v<5;++v){u=D.PX[v]
t=new A.ao(16,16)
s=""+u.a
r=new A.ao(16,16)
q=new A.at(B.a0,1,B.B,-1)
p=new A.ao(999,999)
o=u.x
B.c.v(l,A.a([new A.fK(A.aG(!1,n,!0,A.u(n,A.F(A.a([A.u(n,A.d(o==null?"Art. "+s+"\xba":o,n,n,n,n,n,Af.fl,n,n,n),B.h,n,n,new A.r(B.dQ,n,n,new A.aC(p,p,p,p),n,n,B.l),n,n,n,n,R.fv,n,n,n),B.V,new A.aN(1,B.P,A.w(A.a([A.d(u.b,n,n,n,n,n,Bv.e9,n,n,n),B.aN,A.d("Decis\xe3o SIM e N\xc3O, caminho acendendo at\xe9 a resposta",n,n,n,n,n,D.e5L,n,n,n)],m),B.n,n,B.d,B.e,0,B.j),n),D.bya],m),B.i,n,B.d,B.e,0,n),B.h,n,n,new A.r(n,n,new A.br(q,q,q,q),new A.aC(r,r,r,r),n,n,B.l),n,n,n,n,B.b9,n,n,n),n,!0,n,n,n,n,new A.z("fluxograma-cp-artigo-"+s,w),n,n,n,n,n,n,new C.bLE(d,u),n,n,n,n,n,n,n),B.U,!1,0,B.y,n,n,n,n,!0,B.a1,B.H,new A.aC(t,t,t,t),n),B.Z],m))}return A.w(l,B.n,D.ffI,B.d,B.e,0,B.j)}}
C.Ep.prototype={
J(){return new C.aku(A.a([],x.f7))}}
C.aku.prototype={
galv(){var w=this.r
return w==null?this.r=A.iA(0,!0,null,null):w},
m(){var w=this.r
if(w!=null)w.m()
this.a_()},
a3V(){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$a3V=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.b(A.li(null,null,!0,null,new C.ckY(),r,null,!0,x.e_),$async$a3V)
case 3:s=e
r=t.c
if(r==null||s==null){w=1
break}if(s.a===t.a.c.a){t.galv().fn(0,B.ax,B.er)
w=1
break}A.af(r,!1).aY4(A.bm(new C.ckZ(s),null,x.H))
case 1:return A.k(u,v)}})
return A.l($async$a3V,v)},
aLd(d){var w=this
w.l(new C.cl0(w,d,w.a.c.e[w.d]))},
bQ2(){return this.l(new C.cl_(this))},
A(a0){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.a.c,i=H.dK(a0)?64:k,h=H.dK(a0)?A.f6(k,new C.cl1(a0)):k,g=A.d("Fluxograma, "+l.a.d+" "+j.gec(),k,k,k,k,k,G.Vb,k,k,k),f=""+j.a,e=x.O,d=x.p
g=A.eT(A.a([new A.B(A4.iQ,K.dd(D.pr,new A.z("fluxograma-cp-exportar-pdf-"+f,e),D.qb,new C.cl2(l,a0,j),A.c_(B.f,k,k,k,k,D.a_y,k,B.kg,B.e5,k,new A.bi(A.q(999),B.A),k,k,A9.mZ)),k)],d),D.a_y,k,k,k,B.f,k,h,i,k,g,k)
i=l.galv()
h=A.q(18)
w=A.ah(B.a0,1)
v=A.u(k,A.w(A.a([A.d(l.a.d.toUpperCase()+", "+j.gec().toUpperCase(),k,k,k,k,k,D.e6k,k,k,k),B.ai,A.d(j.b,k,k,k,k,k,S.J3,k,k,k),B.aa,D.eeL],d),B.n,k,B.d,B.e,0,B.j),B.h,B.dQ,k,k,k,k,k,k,B.an,k,k,1/0)
u=A.a([A.d("Percorra a decis\xe3o".toUpperCase(),k,k,k,k,k,D.axk,k,k,k),B.Z],d)
for(t=l.f,s=j.e,r=0;r<t.length;++r){q=A.a([],d)
if(r>0)q.push(D.Ca)
p=s[r]
o=t[r]?"SIM, "+p.b:"N\xc3O, "+p.c
q.push(l.bkW(p.a+"\nResposta: "+o,!0))
B.c.v(u,q)}q=l.e
if(q==null){q=A.a([],d)
if(t.length!==0)q.push(D.Ca)
q.push(l.azL(s[l.d].a,!0))
q.push(B.a7)
t=A.c_(B.dQ,k,k,k,k,B.f,k,Ao.TD,k,k,k,k,k,B.dp)
t=A.a1(A.cM(A.d("SIM, "+s[l.d].b,k,k,k,k,k,k,k,k,k),D.fgb,new C.cl3(l),t),1)
p=A.c_(B.d_,k,k,k,k,B.f,k,Ao.TD,k,k,k,k,k,B.dp)
q.push(A.F(A.a([t,B.V,A.a1(A.cM(A.d("N\xc3O, "+s[l.d].c,k,k,k,k,k,k,k,k,k),D.fh4,new C.cl4(l),p),1)],d),B.i,k,B.d,B.e,0,k))
B.c.v(u,q)}else{t=A.q(16)
B.c.v(u,A.a([D.Ca,A.u(k,A.d(q,k,k,k,k,k,D.e8h,k,k,k),B.h,k,k,new A.r(D.aUl,k,k,t,k,k,B.l),k,k,D.feB,k,B.ad,k,k,1/0),B.a7,A.fA(D.bvs,D.ffC,D.euZ,l.gbQ1(),A.hf(k,k,k,k,k,k,k,k,k,D.ne,k,B.iA,k,k,k,k,k,k,k,k))],d))}u.push(B.bp)
u.push(A.d("Mapa completo do fluxo".toUpperCase(),k,k,k,k,k,D.axk,k,k,k))
u.push(B.Z)
for(r=0;r<s.length;++r){t=A.a([],d)
if(r>0)t.push(D.Ca)
t.push(new C.cl5(l,j,r).$0())
B.c.v(u,t)}u.push(B.aR)
u.push(l.alq(D.Zw,D.a_N,D.ne,A.a([A.d(j.f,k,k,k,k,k,Av.V5,k,k,k)],d),"Exemplo percorrendo o fluxo"))
u.push(B.a7)
t=A.a([],d)
for(s=j.r,q=s.length,n=0;n<s.length;s.length===q||(0,A.J)(s),++n){m=s[n]
t.push(new A.B(B.bl,A.F(A.a([A.u(k,k,B.h,k,k,new A.r(B.cY,k,k,k,k,k,B.af),k,7,k,G.nE,k,k,k,7),B.ag,new A.aN(1,B.P,A.d(m,k,k,k,k,k,Av.V5,k,k,k),k)],d),B.n,k,B.d,B.e,0,k),k))}u.push(l.alq(B.eZ,D.aZb,A0.m9,t,"Pegadinhas de prova"))
u.push(B.a7)
u.push(l.alq(D.Zw,D.a_N,D.ne,A.a([A.d(j.w,k,k,k,k,k,D.ebu,k,k,k)],d),"Frase para guardar"))
return A.bC(g,B.M,new A.aK(B.Q,k,B.X,B.u,A.a([A.dn(A.aR(new A.b6(B.i7,A.u(k,A.w(A.a([v,new A.B(B.an,A.w(u,B.n,k,B.d,B.e,0,B.j),k)],d),B.n,k,B.d,B.e,0,B.j),B.a1,k,k,new A.r(L.k_,k,w,h,k,k,B.l),k,k,new A.z("fluxograma-cp-folha-"+f,e),k,k,k,k,k),k),k,k,k),i,B.E,k,B.ad,k,k,!1,B.C),C.efL("fluxograma-cp",B.dQ,l.gbM9(),l.galv())],d),k),k,k,k)},
azM(d,e,f){var w,v,u,t=null
if(e)w=D.aX7
else w=f?D.aTt:B.y
v=A.q(16)
u=f?B.ar:B.dQ
u=A.ah(u,f||e?2:1)
return A.u(t,A.d(d,t,t,t,t,t,D.ee4,t,t,t),B.h,t,t,new A.r(w,t,u,v,t,t,B.l),t,t,t,t,B.b9,t,t,1/0)},
bkW(d,e){return this.azM(d,e,!1)},
azL(d,e){return this.azM(d,!1,e)},
aLc(d,e,f,g){var w=null,v=g.j(0.08),u=A.q(14),t=A.ah(g.j(0.45),1),s=A.d(d+", "+e,w,w,w,w,w,A.ad(w,w,g.u(0,B.dQ)?D.ne:A0.m9,w,w,w,w,w,w,w,w,13,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.u(w,A.w(A.a([s,B.ai,A.d(f==null?"Segue para a pr\xf3xima pergunta do fluxo, logo abaixo.":f,w,w,w,w,w,D.e1N,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.r(v,w,t,u,w,w,B.l),w,w,w,w,B.bc,w,w,w)},
alq(d,e,f,g,h){var w=null,v=A.q(14),u=A.ah(d,1),t=A.a([A.d(h.toUpperCase(),w,w,w,w,w,A.ad(w,w,f,w,w,w,w,w,w,w,w,12,w,w,B.T,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.L],x.p)
B.c.v(t,g)
return A.u(w,A.w(t,B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.r(e,w,u,v,w,w,B.l),w,w,w,w,B.ad,w,w,1/0)}}
C.ms.prototype={
guE(){var w,v,u=this.c,t=A.V("\\d+",!0,!1,!1,!1).bs(u)
if(t==null)w=0
else{v=t.b[0]
v.toString
v=A.b8(v,null)
w=v==null?0:v}if(B.b.R(u.toUpperCase(),"ADCT"))return 1e5+w
return w},
M3(){var w=this
return A.a6(["artigo_id",w.a,"lei_slug",w.b,"numero_canonico",w.c,"metodo",w.d,"titulo",w.e,"frase_guardar",w.f,"pegadinhas",w.r,"aplicavel",w.w,"motivo_nao_aplicavel",w.x,"conteudo",w.y,"versao_padrao",w.z],x.N,x.z)},
ht(d){var w,v,u,t,s,r,q,p,o,n,m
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
qN(d){var w,v,u,t,s
for(w=d.length,v=this.y,u=0;u<w;++u){t=d[u]
if(!v.W(0,t))continue
s=C.a4T(v.h(0,t))
if(s.length!==0)return s}return B.t},
z8(d){var w,v,u,t,s
for(w=d.length,v=this.y,u=0;u<w;++u){t=d[u]
if(!v.W(0,t))continue
s=C.eYX(v.h(0,t))
if(s.length!==0)return s}return U.bd},
gS5(){var w=this.r
return w.length!==0?w:this.qN(D.cNw)},
cdt(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.z8(D.cNB),j=x.s,i=A.a([],j),h=A.a([],j)
for(j=k.length,w=0;w<k.length;k.length===j||(0,A.J)(k),++w){v=k[w]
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
if(s.length!==0)h.push(s)}if(i.length===0)B.c.v(i,l.qN(D.cNA))
r=l.qN(D.ch5)
if(r.length===0&&h.length!==0)r=h
q=l.ht(D.cFf)
if(i.length===0&&r.length===0&&q.length===0)return null
j=l.guE()
u=F.h_(l.c)
p=l.e
p=p.length!==0?p:l.ht(D.zo)
o=l.ht(D.vB)
n=l.gS5()
m=l.f
return new C.DH(j,p,o,i,r,n,q,m.length!==0?m:l.ht(D.z8),u)},
cdu(){var w,v,u,t,s,r,q,p,o,n=this,m=null,l="explicacao",k=n.ht(D.cIx),j=n.qN(D.cv1),i=n.ht(D.adM),h=n.z8(D.cIE),g=x.s,f=A.a([],g)
for(w=h.length,v=x.J,u=0;u<h.length;h.length===w||(0,A.J)(h),++u){t=h[u]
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
f.push(new A.W(A.a([s,r==null?"":r],g),new C.bJB(),v).a5(0,": "))}}if(f.length===0)B.c.v(f,n.qN(D.cIF))
q=n.qN(D.cGr)
if(k.length===0&&j.length===0&&i.length===0)return m
g=n.guE()
w=F.h_(n.c)
v=n.e
v=v.length!==0?v:n.ht(D.zo)
s=n.ht(D.vB)
r=B.c.a5(j,"\n\n")
p=n.gS5()
o=n.f
return new C.DI(g,v,s,k,r,i,f,q,p,o.length!==0?o:n.ht(D.z8),w)},
cdw(){var w,v,u,t,s,r,q=this,p=q.ht(D.cla),o=q.qN(D.cNC),n=q.qN(D.cIL),m=q.qN(D.cPJ),l=q.qN(D.cPM)
if(p.length===0&&o.length===0&&n.length===0)return null
w=q.guE()
v=F.h_(q.c)
u=q.e
u=u.length!==0?u:q.ht(D.zo)
t=q.ht(D.vB)
s=q.gS5()
r=q.f
return new C.DJ(w,u,t,p,o,n,m,l,s,r.length!==0?r:q.ht(D.z8),v)},
cds(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.z8(D.cIN),e=A.a([],x.W)
for(w=f.length,v=0;v<f.length;f.length===w||(0,A.J)(f),++v){u=f[v]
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
e.push(new C.jH(s,r,q))}if(e.length===0)for(w=J.ag(C.dQL(h.y.h(0,"linhas"))),t=x.j;w.t();){p=w.gC(w)
if(t.b(p)&&J.aq(p)>=3){o=J.R(p)
n=o.h(p,0)
n=n==null?g:B.b.p(J.a_(n))
if(n==null)n=""
m=o.h(p,1)
m=m==null?g:B.b.p(J.a_(m))
if(m==null)m=""
o=o.h(p,2)
o=o==null?g:B.b.p(J.a_(o))
e.push(new C.jH(n,m,o==null?"":o))}}if(e.length===0)return g
w=h.guE()
t=F.h_(h.c)
o=h.e
o=o.length!==0?o:h.ht(D.zo)
n=h.ht(D.vB)
m=h.ht(D.c9V)
l=h.ht(D.cnN)
k=h.ht(D.cxO)
j=h.gS5()
i=h.f
return new C.DG(w,o,n,m,l,e,k,j,i.length!==0?i:h.ht(D.z8),t)},
cdv(){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="caminho_sim",j="caminho_nao",i=m.z8(D.cNk),h=A.a([],x.l)
for(w=i.length,v=0;v<i.length;i.length===w||(0,A.J)(i),++v){u=i[v]
t=u.h(0,"pergunta")
if(t==null)t=u.h(0,"decisao")
if(t==null)t=u.h(0,"titulo")
s=t==null?l:B.b.p(J.a_(t))
if(s==null)s=""
if(s.length===0)continue
t=new C.bJC()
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
h.push(new C.q9(s,r,q,p,t.$1(o==null?u.h(0,"resultadoNao"):o)))}if(h.length===0)return l
n=m.ht(D.cFU)
w=m.guE()
t=m.c
r=F.h_(t)
q=m.e
q=q.length!==0?q:m.ht(D.zo)
m.ht(D.vB)
if(n.length===0)F.h_(t)
t=m.ht(D.adM)
p=m.gS5()
o=m.f
return new C.ud(w,q,h,t,p,o.length!==0?o:m.ht(D.z8),r)},
cf7(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3=this.z8(D.cPC),a4=A.a([],x.aq)
for(w=a3.length,v=x.f,u=x.j,t=x.s,s=x.N,r=x.z,q=x.o,p=0;p<a3.length;a3.length===w||(0,A.J)(a3),++p){o=a3[p]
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
h=C.a4T(i.h(0,"colunas"))
n=A.a([],q)
for(g=J.ag(C.dQL(i.h(0,"linhas")));g.t();){f=g.gC(g)
if(u.b(f)){e=A.a([],t)
for(d=J.ag(f);d.t();){a0=d.gC(d)
a1=a0==null?a2:B.b.p(J.a_(a0))
e.push(a1==null?"":a1)}n.push(e)}}if(h.length!==0&&n.length!==0){g=i.h(0,"titulo")
g=g==null?a2:B.b.p(J.a_(g))
j=new A3.aJV(g==null?"":g,h,n)}}n=o.h(0,"palavra_chave")
if(n==null)n=o.h(0,"palavraChave")
if(n==null)n=o.h(0,"chave")
n=n==null?a2:B.b.p(J.a_(n))
if(n==null)n=""
g=o.h(0,"itens")
g=C.a4T(g==null?o.h(0,"pontos"):g)
e=o.h(0,"nota")
if(e==null)e=o.h(0,"observacao")
e=e==null?a2:B.b.p(J.a_(e))
if(e==null)e=""
a4.push(new A3.hr(m,n,l,g,e,a2,C.a4T(o.h(0,"destaques")),j,C.a4T(o.h(0,"fluxo"))))}return a4},
b1G(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d="titulo",a0=null,a1="nome",a2="texto",a3="conteudo",a4=A.a([],x.k),a5=new C.bJD(a4),a6=e.d
if(a6==="conceituais"){w=x.s
a5.$2("Ideia central",A.a([e.ht(D.cFD),e.ht(D.cxC)],w))
for(v=e.z8(D.cw6),u=v.length,t=0;t<v.length;v.length===u||(0,A.J)(v),++t){s=v[t]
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
v=C.vK(o.h(0,d))
u=o.h(0,a2)
a5.$2("Exemplo",A.a([v,C.vK(u==null?o.h(0,a3):u)],w))}else a5.$2("Exemplo",A.a([C.vK(p)],w))
v=A.a([],w)
for(u=e.z8(D.cSV),r=u.length,q=x.J,t=0;t<u.length;u.length===r||(0,A.J)(u),++t){n=u[t]
m=n.h(0,d)
if(m==null)m=n.h(0,"termo")
m=m==null?a0:B.b.p(J.a_(m))
if(m==null)m=""
l=n.h(0,a2)
if(l==null)l=n.h(0,"definicao")
l=l==null?a0:B.b.p(J.a_(l))
v.push(new A.W(A.a([m,l==null?"":l],w),new C.bJF(),q).a5(0,": "))}a5.$2("Termos",v)}if(a6==="palacio"){a6=x.s
a5.$2("O pal\xe1cio",A.a([e.ht(D.cc_)],a6))
k=e.z8(D.cEl)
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
a5.$2(w,A.a([v,u,r==null?"":r],a6))}a5.$2("Percurso de revis\xe3o",e.qN(D.cNz))}if(a4.length===0)for(a6=e.y,a6=a6.gc3(a6),a6=a6.gU(a6),w=x.f,v=x.s,u=x.N,r=x.z;a6.t();){q=a6.gC(a6)
m=q.a
if(D.dR0.k(0,m))continue
m=A.a5(m,"_"," ")
l=A.V("^\\w",!0,!1,!1,!1)
h=A.e3h(m,l,new C.bJG(),0)
g=q.b
if(w.b(g)){f=J.cL(g,u,r)
q=f.h(0,d)
q=q==null?a0:B.b.p(J.a_(q))
if(q==null)q=""
m=f.h(0,a2)
if(m==null)m=f.h(0,a3)
if(m==null)m=f.h(0,"resumo")
m=m==null?a0:B.b.p(J.a_(m))
a5.$2(h,A.a([q,m==null?"":m],v))}else a5.$2(h,C.a4T(g))}return a4},
gaq(){return this.e}}
C.OZ.prototype={
q(d){return this.a},
$ibD:1}
C.bP1.prototype={
Wt(d,e,f){return this.cal(d,e,f)},
cal(a2,a3,a4){var w=0,v=A.m(x.fw),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Wt=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:f=B.b.p(a2).toLowerCase()
e=C.jZ(a3)
d=C.jZ(e)+":"+B.b.p(f).toLowerCase()
a0=$.el2.h(0,d)
if(!a4&&a0!=null&&new A.aL(Date.now(),0,!1).cL(a0.a).a<18e8){u=a0.b
w=1
break}t=4
q=A.a([],x.t)
p=0
case 7:w=9
return A.b(r.a4R(f,e,!1,p,p+500-1),$async$Wt)
case 9:o=a6
J.ef(q,o)
if(J.aq(o)<500){w=8
break}p+=500
if(p>6e4){w=8
break}w=7
break
case 8:j=q
j=new A.ab(j,new C.bP3(),A.a3(j).i("ab<1,ms>")).bI(0,new C.bP4())
i=A.I(j,j.$ti.i("L.E"))
B.c.bg(i,C.evI())
n=i
$.el2.n(0,d,new A.X(new A.aL(Date.now(),0,!1),n))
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
return A.b(r.a2Y(d),$async$Wt)
case 10:g=a6
k=g
if(k!=null){u=k
w=1
break}if(a0!=null){u=a0.b
w=1
break}throw A.y(D.b9L)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Wt,v)},
Ee(d,e,f,g){return this.c0G(d,e,f,g)},
c0G(a1,a2,a3,a4){var w=0,v=A.m(x.M),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$Ee=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:i=B.b.p(a1).toLowerCase()
h=C.jZ(a3)
g=B.b.p(a4)
f=g.length!==0
e=f?A.n(h)+":id:"+g:C.jZ(h)+":"+B.b.p(i).toLowerCase()+":"+a2
d=$.el1.h(0,e)
if(d!=null&&new A.aL(Date.now(),0,!1).cL(d.a).a<18e8){u=d.b
w=1
break}t=4
w=f?7:9
break
case 7:w=10
return A.b(r.a_c(g,h),$async$Ee)
case 10:g=a6
w=g==null?11:13
break
case 11:w=14
return A.b(r.SU(i,a2,h),$async$Ee)
case 14:w=12
break
case 13:a6=g
case 12:l=a6
w=8
break
case 9:w=15
return A.b(r.SU(i,a2,h),$async$Ee)
case 15:l=a6
case 8:q=l
if(q==null){u=null
w=1
break}p=C.bJz(q,!0)
$.el1.n(0,e,new A.X(new A.aL(Date.now(),0,!1),p))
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
return A.b(r.a2W(e),$async$Ee)
case 16:j=a6
m=j
if(m!=null){u=m
w=1
break}if(d!=null){u=d.b
w=1
break}throw A.y(D.b9K)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Ee,v)},
a4R(d,e,f,g,h){return this.bKB(d,e,!1,g,h)},
bKB(d,e,f,g,h){var w=0,v=A.m(x.D),u,t,s
var $async$a4R=A.i(function(i,j){if(i===1)return A.j(j,v)
for(;;)switch(w){case 0:t=$.b4().b
t===$&&A.e()
s=J
w=3
return A.b(t.a1("resumos_lei_seca_metodos").aB(0,"artigo_id, lei_slug, numero_canonico, metodo, titulo, aplicavel, motivo_nao_aplicavel, versao_padrao").ab("lei_slug",d).ab("metodo",e).cO(g,h).aH(0,B.ds),$async$a4R)
case 3:u=s.dE(j,x.P)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a4R,v)},
SU(d,e,f){return this.bhL(d,e,f)},
bhL(d,e,f){var w=0,v=A.m(x.h),u,t,s
var $async$SU=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:s=$.b4().b
s===$&&A.e()
w=3
return A.b(s.a1("resumos_lei_seca_metodos").aB(0,y.q).ab("lei_slug",d).ab("metodo",f).ab("numero_canonico",e).co(1).ew().aH(0,B.ds),$async$SU)
case 3:t=h
if(t==null){u=null
w=1
break}u=J.cL(t,x.N,x.z)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$SU,v)},
a_c(d,e){return this.bhN(d,e)},
bhN(d,e){var w=0,v=A.m(x.h),u,t,s
var $async$a_c=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:s=$.b4().b
s===$&&A.e()
w=3
return A.b(s.a1("resumos_lei_seca_metodos").aB(0,y.q).ab("artigo_id",d).ab("metodo",e).co(1).ew().aH(0,B.ds),$async$a_c)
case 3:t=g
if(t==null){u=null
w=1
break}u=J.cL(t,x.N,x.z)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$a_c,v)},
QL(d,e){return this.bwW(d,e)},
bwW(d,e){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k
var $async$QL=A.i(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bj(),$async$QL)
case 6:s=g
r=A.a([],x.t)
for(n=e.length,m=0;m<e.length;e.length===n||(0,A.J)(e),++m){q=e[m]
J.be(r,q.M3())}w=7
return A.b(s.aW("String","resumos_lei_seca_indice_v1:"+d,B.R.bo(r,null)),$async$QL)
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
a2Y(d){return this.bEP(d)},
bEP(d){var w=0,v=A.m(x.bA),u,t=2,s=[],r,q,p,o,n,m,l
var $async$a2Y=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$a2Y)
case 7:r=f
q=A.bh(J.v(r.a,"resumos_lei_seca_indice_v1:"+d))
if(q==null||q.length===0){u=null
w=1
break}o=J.fr(x.j.a(B.R.bw(0,q,null)),x.f)
o=A.eQ(o,new C.bP2(),o.$ti.i("L.E"),x.ak)
n=A.I(o,A.M(o).i("L.E"))
B.c.bg(n,C.evI())
p=n
o=J.aq(p)===0?null:p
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
return A.l($async$a2Y,v)},
QK(d,e){return this.bwT(d,e)},
bwT(d,e){var w=0,v=A.m(x.H),u=1,t=[],s,r,q,p,o
var $async$QK=A.i(function(f,g){if(f===1){t.push(g)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bj(),$async$QK)
case 6:s=g
w=7
return A.b(s.aW("String","resumos_lei_seca_artigo_v1:"+d,B.R.bo(e.M3(),null)),$async$QK)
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
a2W(d){return this.bEK(d)},
bEK(d){var w=0,v=A.m(x.M),u,t=2,s=[],r,q,p,o,n,m
var $async$a2W=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$a2W)
case 7:r=f
q=A.bh(J.v(r.a,"resumos_lei_seca_artigo_v1:"+d))
if(q==null||q.length===0){u=null
w=1
break}p=J.cL(x.f.a(B.R.bw(0,q,null)),x.N,x.z)
o=C.bJz(p,!0)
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
return A.l($async$a2W,v)}}
C.aeL.prototype={
J(){return new C.aZt()}}
C.aZt.prototype={
gajL(){var w=this.d
return w==null?this.d=C.jZ(this.a.c):w},
gaQ9(){var w=this.e
return w==null?this.e=!1:w},
a2(){this.a7()
this.a03()},
a03(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$a03=A.i(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(B1.Vj(),$async$a03)
case 7:q=a5
if(r.c==null||J.bE(q)){w=1
break}p=A.ar(x.N)
for(f=0;f<130;++f){o=D.agf[f]
J.be(p,o.a)}n=p
m=A.a([],x.C)
for(p=J.ag(q);p.t();){l=p.gC(p)
e=J.v(l,"slug")
e=e==null?null:B.b.p(J.a_(e))
if(e==null)e=""
k=e.toLowerCase()
e=J.v(l,"nome")
d=e==null?null:B.b.p(J.a_(e))
j=d==null?"":d
if(J.aq(k)===0||J.aq(j)===0||J.lk(n,k))continue
if(J.xJ(k,"constituicao-"))continue
J.be(n,k)
e=J.v(l,"sigla")
if(e==null)e=J.v(l,"abreviacao")
a0=e==null?null:B.b.p(J.a_(e))
i=a0==null?"":a0
e=J.aq(i)===0?k.toUpperCase():i
a1=J.v(l,"categoria")
if(a1==null)a1=J.v(l,"tipo")
if(a1!=null)B.b.p(J.a_(a1))
J.be(m,new C.ck(k,j,e))}if(J.aq(m)!==0&&r.c!=null)r.l(new C.cMb(r,m))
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
return A.l($async$a03,v)},
m(){var w=this.f
if(w!=null){w.a4$=$.aB()
w.Y$=0}this.a_()},
aIb(d){var w,v,u,t=d.toLowerCase()
for(w=0;w<27;++w){v="\xe0\xe1\xe2\xe3\xe4\xe5\xe8\xe9\xea\xeb\xec\xed\xee\xef\xf2\xf3\xf4\xf5\xf6\xf9\xfa\xfb\xfc\xe7\xf1\xfd\xff"[w]
u="aaaaaaeeeeiiiiooooouuuucnyy"[w]
t=A.a5(t,v,u)}return t},
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=C.Hw(i.gajL()),f=i.aIb(B.b.p(i.r)),e=A.a([],x.C),d=x.dd,a0=A.I(D.agf,d),a1=i.w
B.c.v(a0,a1==null?i.w=D.cAE:a1)
a1=a0.length
w=f.length===0
v=!w
u=0
for(;u<a0.length;a0.length===a1||(0,A.J)(a0),++u){t=a0[u]
if(v){s=i.aIb(t.b+" "+t.c+" "+t.a)
s=A.dm(s,f,0)}else s=!0
if(s)e.push(t)}r=!w||i.gaQ9()?e:A.bX(e,0,A.cv(10,"count",x.S),d).bA(0)
d=x.p
a0=A.F(A.a([A.u(h,h,B.h,h,h,new A.r(g,h,h,A.q(2),h,h,B.l),h,18,h,h,h,h,h,3),B.N,D.baE],d),B.i,h,B.d,B.e,0,h)
a1=A.d("Resumos prontos de cada artigo em "+C.Ad(i.gajL())+". Escolha a lei e toque no artigo.",h,h,h,h,h,B.hL,h,h,h)
v=A.a([],d)
for(s=x.O,u=0;u<8;++u){q=D.c7X[u]
p=i.d
p=q===(p==null?i.d=C.jZ(i.a.c):p)?C.Hw(q):B.y
o=new A.ao(999,999)
n=new A.ao(999,999)
m=C.eul(q)
l=i.d
m=A.am(m,q===(l==null?i.d=C.jZ(i.a.c):l)?B.f:B.a6,h,h,h,15)
k=C.Ad(q)
l=i.d
l=q===(l==null?i.d=C.jZ(i.a.c):l)?B.f:B.a6
B.c.v(v,A.a([new A.fK(A.aG(!1,new A.aC(n,n,n,n),!0,new A.B(D.b6g,A.F(A.a([m,B.aW,A.d(k,h,h,h,h,h,new A.t(!0,l,h,h,h,h,12.5,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h,h)],d),B.i,h,B.d,B.F,0,h),h),h,!0,h,h,h,h,new A.z("resumos-lei-seca-formato-"+q,s),h,h,h,h,h,h,new C.cMg(i,q),h,h,h,h,h,h,h),B.U,!1,0,p,h,h,h,h,!0,B.h,B.H,new A.aC(o,o,o,o),h),B.N],d))}v=A.dn(A.F(v,B.i,h,B.d,B.e,0,h),h,B.E,h,h,h,h,!1,B.a9)
p=i.f
if(p==null)p=i.f=new A.cq(B.b_,$.aB())
p=A.a([a0,B.aa,a1,B.z,v,B.z,A.d3(h,B.t,!1,h,!0,B.u,h,A.d5(),p,h,h,h,h,h,2,A.em(h,new A.cc(4,A.q(14),B.bo),h,h,h,h,h,h,!0,new A.cc(4,A.q(14),B.bo),h,h,h,h,h,B.y,!0,h,h,h,h,new A.cc(4,A.q(14),new A.at(g,1,B.B,-1)),h,h,h,h,h,h,h,h,B.hZ,"Buscar lei, por exemplo C\xf3digo Penal ou CDC",h,h,h,h,h,h,h,h,h,h,!0,!0,!1,h,AI.vf,h,h,h,h,h,h,h,h,h,h,h,h,h),B.E,!0,h,h,!0,h,!1,h,B.aT,h,h,h,D.ffu,h,h,h,h,h,1,h,h,!1,"\u2022",h,new C.cMh(i),h,h,h,!1,h,h,!1,h,!0,h,B.an,h,h,h,h,h,h,h,h,h,h,h,Al.lR,!0,B.ah,h,B.b1,h,h,h,h),B.z],d)
a0=r.length
if(a0===0)p.push(D.dlf)
else for(u=0;u<r.length;r.length===a0||(0,A.J)(r),++u){t=r[u]
a1=new A.ao(16,16)
v=new A.ao(16,16)
j=new A.at(B.a0,1,B.B,-1)
o=new A.ao(999,999)
o=A.u(h,A.d(t.c,h,h,h,h,h,Az.mV,h,h,h),B.h,h,h,new A.r(g,h,h,new A.aC(o,o,o,o),h,h,B.l),h,h,h,h,R.fv,h,h,h)
n=A.d(t.b,h,h,h,h,h,Ab.UQ,h,h,h)
m=i.d
B.c.v(p,A.a([new A.fK(A.aG(!1,h,!0,A.u(h,A.F(A.a([o,B.V,new A.aN(1,B.P,A.w(A.a([n,B.aN,A.d("Artigos em "+C.Ad(m==null?i.d=C.jZ(i.a.c):m),h,h,h,h,h,Q.be,h,h,h)],d),B.n,h,B.d,B.e,0,B.j),h),A_.pu],d),B.i,h,B.d,B.e,0,h),B.h,h,h,new A.r(h,h,new A.br(j,j,j,j),new A.aC(v,v,v,v),h,h,B.l),h,h,h,h,B.b9,h,h,h),h,!0,h,h,h,h,new A.z("resumos-lei-seca-lei-"+t.a,s),h,h,h,h,h,h,new C.cMi(i,a2,t),h,h,h,h,h,h,h),B.U,!1,0,B.y,h,h,h,h,!0,B.a1,B.H,new A.aC(a1,a1,a1,a1),h),B.Z],d))}if(w&&!i.gaQ9()&&e.length>r.length){d=g.j(0.6)
d=A.hf(h,h,h,h,h,h,h,h,h,g,h,B.kg,h,h,new A.bi(A.q(999),B.A),new A.at(d,1,B.B,-1),h,h,h,h)
p.push(A.fv(A.d("Ver todas as "+e.length+" leis",h,h,h,h,h,h,h,h,h),D.fkf,new C.cMj(i),d))}return A.w(p,B.n,D.fej,B.d,B.e,0,B.j)}}
C.RW.prototype={
J(){return new C.b0m(D.cAF)}}
C.b0m.prototype={
gaLe(){var w=this.a.e
return w},
a2(){this.a7()
this.Do()},
m(){var w=this.w
if(w!=null){w.a4$=$.aB()
w.Y$=0}this.a_()},
SV(d){return this.blP(d)},
Do(){return this.SV(!1)},
blP(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$SV=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:r.l(new C.cVt(r))
t=4
o=r.gaLe()
n=r.a
w=7
return A.b(o.Wt(n.c.a,C.jZ(n.d),d),$async$SV)
case 7:q=f
if(r.c==null){w=1
break}r.l(new C.cVu(r,q))
t=2
w=6
break
case 4:t=3
l=s.pop()
o=A.a2(l)
if(o instanceof C.OZ){p=o
if(r.c==null){w=1
break}r.l(new C.cVv(r,p))}else{if(r.c==null){w=1
break}r.l(new C.cVw(r))}w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$SV,v)},
Zw(d){return this.bcR(d)},
bcR(d){var w=0,v=A.m(x.H),u=this,t
var $async$Zw=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.b(A.af(t,!1).al(A.bm(new C.cVs(u,d),null,x.H)),$async$Zw)
case 2:return A.k(null,v)}})
return A.l($async$Zw,v)},
A(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=B.b.p(g.r).toLowerCase(),d=A.a([],x.T)
for(w=J.ag(g.d),v=e.length!==0;w.t();){u=w.gC(w)
if(v){t=u.c
s=F.h_(t)
r=u.e
t=A.dm((s+" "+t+" "+r).toLowerCase(),e,0)}else t=!0
if(t)d.push(u)}q=J.bK(g.d,new C.cVy()).gD(0)
w=H.dK(a0)?64:f
v=H.dK(a0)?A.f6(f,new C.cVz(a0)):f
w=A.eT(f,C.Hw(C.jZ(g.a.d)),f,f,f,B.f,f,v,w,f,A.d(C.Ad(C.jZ(g.a.d))+", "+g.a.c.b,f,f,f,f,f,A2.AP,f,f,f),f)
v=x.p
u=A.a([],v)
if(!g.e&&g.f==null)u.push(A.d(J.bE(g.d)?"Nenhum artigo publicado ainda":""+q+" de "+J.aq(g.d)+" artigos com resumo em "+C.Ad(C.jZ(g.a.d)),D.fdI,f,f,f,f,B.hL,f,f,f))
u.push(B.z)
t=g.w
if(t==null)t=g.w=new A.cq(B.b_,$.aB())
u.push(A.d3(f,B.t,!1,f,!0,B.u,f,A.d5(),t,f,f,f,f,f,2,A.em(f,new A.cc(4,A.q(14),B.bo),f,f,f,f,f,f,!0,new A.cc(4,A.q(14),B.bo),f,f,f,f,f,B.y,!0,f,f,f,f,new A.cc(4,A.q(14),new A.at(C.Hw(C.jZ(g.a.d)),1,B.B,-1)),f,f,f,f,f,f,f,f,B.hZ,"Buscar artigo, por exemplo 121 ou furto",f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,AI.vf,f,f,f,f,f,f,f,f,f,f,f,f,f),B.E,!0,f,f,!0,f,!1,f,B.aT,f,f,f,D.fbx,f,f,f,f,f,1,f,f,!1,"\u2022",f,new C.cVA(g),f,f,f,!1,f,f,!1,f,!0,f,B.an,f,f,f,f,f,f,f,f,f,f,f,Al.lR,!0,B.ah,f,B.b1,f,f,f,f))
u.push(B.a7)
if(g.e)u.push(D.dm6)
else{t=g.f
if(t!=null)u.push(g.aDc(t,"resumos-lei-seca-erro",new C.cVB(g)))
else if(J.bE(g.d))u.push(g.aDb("Nenhum resumo de "+C.Ad(C.jZ(g.a.d))+" publicado ainda para "+g.a.c.b+". Assim que a produ\xe7\xe3o publicar, ele aparece aqui, artigo por artigo.","resumos-lei-seca-vazio"))
else{t=d.length
if(t===0)u.push(g.aDb("Nenhum artigo com esse nome ou n\xfamero aqui.","resumos-lei-seca-busca-vazia"))
else for(s=x.O,p=0;p<d.length;d.length===t||(0,A.J)(d),++p){o=d[p]
r=new A.ao(16,16)
n=g.a
m=n.c
l=o.c
k=new A.ao(16,16)
j=new A.at(B.a0,1,B.B,-1)
i=o.w
n=i?C.Hw(C.jZ(n.d)):B.a0
h=new A.ao(999,999)
h=A.u(f,A.d(F.h_(l),f,f,f,f,f,Az.mV,f,f,f),B.h,f,f,new A.r(n,f,f,new A.aC(h,h,h,h),f,f,B.l),f,f,f,f,R.fv,f,f,f)
n=o.e
n=A.d(n.length===0?F.h_(l):n,f,f,f,f,f,Ab.UQ,f,f,f)
if(i){i=g.a
i=i.c.b+" \xb7 "+C.Ad(C.jZ(i.d))}else i="N\xe3o se aplica neste formato"
B.c.v(u,A.a([new A.fK(A.aG(!1,f,!0,A.u(f,A.F(A.a([h,B.V,new A.aN(1,B.P,A.w(A.a([n,B.aN,A.d(i,f,f,f,f,f,Q.be,f,f,f)],v),B.n,f,B.d,B.e,0,B.j),f),A_.pu],v),B.i,f,B.d,B.e,0,f),B.h,f,f,new A.r(f,f,new A.br(j,j,j,j),new A.aC(k,k,k,k),f,f,B.l),f,f,f,f,B.b9,f,f,f),f,!0,f,f,f,f,new A.z("resumos-lei-seca-artigo-"+m.a+"-"+l+"-"+o.a,s),f,f,f,f,f,f,new C.cVC(g,o),f,f,f,f,f,f,f),B.U,!1,0,B.y,f,f,f,f,!0,B.a1,B.H,new A.aC(r,r,r,r),f),B.Z],v))}}}return A.bC(w,B.M,A.bv(!0,f,A.a([A.aR(new A.b6(B.i7,A.w(u,B.as,f,B.d,B.e,0,B.j),f),f,f,f)],v),f,f,Bf.Ng,f,f,B.C,!1),f,f,f)},
aDc(d,e,f){var w,v,u=null,t=x.p,s=A.a([A.am(C.eul(C.jZ(this.a.d)),B.a6.j(0.6),u,u,u,40),B.z,A.d(d,new A.z(e,x.O),u,u,u,u,D.axg,B.I,u,u)],t)
if(f!=null){w=C.Hw(C.jZ(this.a.d))
v=C.Hw(C.jZ(this.a.d)).j(0.6)
B.c.v(s,A.a([B.J,A.fv(B.cN,D.fly,f,A.hf(u,u,u,u,u,u,u,u,u,w,u,B.kg,u,u,new A.bi(A.q(999),B.A),new A.at(v,1,B.B,-1),u,u,u,u))],t))}return new A.B(D.b7e,A.w(s,B.i,u,B.d,B.e,0,B.j),u)},
aDb(d,e){return this.aDc(d,e,null)}}
C.Sd.prototype={
J(){return new C.apK()}}
C.apK.prototype={
a2(){var w,v=this
v.a7()
w=v.a.e
if(!w.w){v.d=w
v.e=!1}else if(w.Q){v.d=w
v.e=!1}else v.Do()},
Do(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Do=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.l(new C.ddQ(r))
t=4
o=r.a
n=o.f
w=7
return A.b(n.Ee(o.c.a,o.e.c,C.jZ(o.d),r.a.e.a),$async$Do)
case 7:q=e
if(r.c==null){w=1
break}r.l(new C.ddR(r,q))
t=2
w=6
break
case 4:t=3
l=s.pop()
o=A.a2(l)
if(o instanceof C.OZ){p=o
if(r.c==null){w=1
break}r.l(new C.ddS(r,p))}else{if(r.c==null){w=1
break}r.l(new C.ddT(r))}w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Do,v)},
A(d){var w,v,u,t,s,r,q=this,p=null
if(q.e){w=H.dK(d)?64:p
v=H.dK(d)?A.f6(p,new C.ddU(d)):p
u=C.Hw(C.jZ(q.a.d))
t=C.Ad(C.jZ(q.a.d))
s=q.a
return A.bC(A.eT(p,u,p,p,p,B.f,p,v,w,p,A.d(t+", "+s.c.b+" "+F.h_(s.e.c),p,p,p,p,p,A2.AP,p,p,p),p),B.M,D.aRn,p,p,p)}if(q.f!=null||q.d==null){w=q.a
v=w.c
w=C.jZ(w.d)
u=F.h_(q.a.e.c)
t=q.a.e
s=t.e
t=s.length===0?F.h_(t.c):s
s=q.f
s=A.a([new A.X("Resumo ainda n\xe3o publicado",A.a([s==null?"Este artigo ainda n\xe3o tem resumo de "+C.Ad(C.jZ(q.a.d))+" publicado. Assim que a produ\xe7\xe3o publicar, ele aparece aqui.":s],x.s))],x.k)
r=q.f==null?p:q.gbQ3()
return C.e6o("resumos-lei-seca-folha-vazia","",v.b,w,r,B.t,u,s,"",t)}w=q.d
w.toString
return new C.aBc(w,q.a.c.b,p)}}
C.aBc.prototype={
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.c
if(!m.w){w=m.d
v=m.c
u=F.h_(v)
t=m.e
v=t.length===0?F.h_(v):t
m=m.x
return C.e6o("resumos-lei-seca-nao-aplicavel","",o.d,w,n,B.t,u,A.a([new A.X("Este formato n\xe3o se aplica a este artigo",A.a([m.length===0?"A produ\xe7\xe3o marcou este artigo como n\xe3o aplic\xe1vel em "+C.Ad(w)+".":m],x.s))],x.k),"",v)}w=m.d
switch(w){case"cornell":s=m.cdt()
if(s!=null)return new C.IW(s,o.d,n)
break
case"feynman":s=m.cdu()
if(s!=null)return new C.IY(s,o.d,n)
break
case"sq3r":s=m.cdw()
if(s!=null)return new C.Pk(s,o.d,n)
break
case"comparativas":s=m.cds()
if(s!=null)return new C.Ph(s,o.d,n)
break
case"fluxograma":s=m.cdv()
if(s!=null)return new C.Ep(s,o.d,n)
break
case"mapas":r=m.cf7()
if(r.length!==0){w=H.dK(d)?64:n
v=H.dK(d)?A.f6(n,new C.bnK(d)):n
u=o.d
t=m.c
w=A.eT(n,C.Hw("mapas"),n,n,n,B.f,n,v,w,n,A.d("Mapas Mentais, "+u+" "+F.h_(t),n,n,n,n,n,A2.AP,n,n,n),n)
v=m.guE()
q=m.e
if(q.length===0)q=F.h_(t)
p=F.h_(t)
return A.bC(w,B.M,A.dn(A3.IZ(m.ht(D.c8E),15,"Mapa Mental",m.b+"-"+t+"-mapas",n,u,!0,v,r,m.f,n,p,t,q),n,B.E,n,n,n,n,!1,B.C),n,n,n)}break}v=m.c
u=F.h_(v)
t=m.e
v=t.length===0?F.h_(v):t
t=m.ht(D.vB)
return C.e6o(n,m.f,o.d,w,n,m.r,u,m.b1G(),t,v)}}
C.aBa.prototype={
A(a0){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.d,i=C.Hw(j),h=j==="feynman"||j==="fluxograma"?B.M:B.f,g=H.dK(a0)?64:k,f=H.dK(a0)?A.f6(k,new C.bnF(a0)):k,e=l.c,d=l.e
g=A.eT(k,i,k,k,k,h,k,f,g,k,A.d(C.Ad(j)+", "+e+" "+d,k,k,k,k,k,A2.AP,k,k,k),k)
f=A.a5(d," ","-")
w=x.O
v=A.q(18)
u=A.ah(B.a0,1)
t=x.p
d=A.u(k,A.w(A.a([A.d(e.toUpperCase()+", "+d.toUpperCase(),k,k,k,k,k,A.ad(k,k,h.j(0.85),k,k,k,k,k,k,k,k,12,k,k,B.T,k,k,!0,k,1.2,k,k,k,k,k,k),k,k,k),B.ai,A.d(l.f,k,k,k,k,k,A.ad(k,k,h,k,k,k,k,k,k,k,k,26,k,k,B.ef,k,1.15,!0,k,k,k,k,k,k,k,k),k,k,k),B.aa,A.d(C.Ad(j),k,k,k,k,k,A.ad(k,k,h.j(0.9),k,k,k,k,k,k,k,k,13,k,k,k,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)],t),B.n,k,B.d,B.e,0,B.j),B.h,i,k,k,k,k,k,k,B.an,k,k,1/0)
e=A.a([],t)
s=l.w
if(s.length!==0){r=A.q(14)
q=A.ah(B.a0,1)
B.c.v(e,A.a([A.u(k,A.w(A.a([D.egK,B.ai,A.d(s,k,k,k,k,k,D.axl,k,k,k)],t),B.n,k,B.d,B.e,0,B.j),B.h,k,k,new A.r(L.k_,k,q,r,k,k,B.l),k,k,k,k,B.b9,k,k,1/0),B.J],t))}s=l.r
r=s.length
if(r===0){s=l.z
e.push(A.d("Conte\xfado ainda n\xe3o publicado para este artigo neste formato.",s==null?k:new A.z(s,w),k,k,k,k,D.axg,k,k,k))}else for(q=l.z,p=q==null,o=0;o<s.length;s.length===r||(0,A.J)(s),++o){n=s[o]
m=p?k:new A.z(q,w)
m=A.a([A.d(n.a,m,k,k,k,k,new A.t(!0,i,k,k,k,k,16,B.al,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),B.L],t)
for(n=J.ag(n.b);n.t();)B.c.v(m,A.a([A.d(n.gC(n),k,k,k,k,k,D.ebJ,k,k,k),B.L],t))
m.push(B.L)
B.c.v(e,m)}s=l.x
if(s.length!==0){r=A.q(14)
q=A.ah(D.aZx,1)
p=A.a([D.eoQ,B.L],t)
for(n=s.length,o=0;o<s.length;s.length===n||(0,A.J)(s),++o)B.c.v(p,A.a([A.d(s[o],k,k,k,k,k,D.axl,k,k,k),B.ai],t))
B.c.v(e,A.a([A.u(k,A.w(p,B.n,k,B.d,B.e,0,B.j),B.h,k,k,new A.r(Am.ZT,k,q,r,k,k,B.l),k,k,k,k,B.b9,k,k,1/0),B.J],t))}s=l.y
if(s.length!==0){r=i.j(0.14)
q=A.q(14)
p=A.ah(i.j(0.5),1)
e.push(A.u(k,A.w(A.a([A.d("FRASE PARA GUARDAR",k,k,k,k,k,A.ad(k,k,i,k,k,k,k,k,k,k,k,11,k,k,B.T,k,k,!0,k,1.1,k,k,k,k,k,k),k,k,k),B.ai,A.d(s,k,k,k,k,k,D.e2P,k,k,k)],t),B.n,k,B.d,B.e,0,B.j),B.h,k,k,new A.r(r,k,p,q,k,k,B.l),k,k,k,k,B.b9,k,k,1/0))}s=l.Q
if(s!=null){r=i.j(0.6)
B.c.v(e,A.a([B.J,A.fv(B.cN,D.feV,s,A.hf(k,k,k,k,k,k,k,k,k,i,k,B.kg,k,k,new A.bi(A.q(999),B.A),new A.at(r,1,B.B,-1),k,k,k,k))],t))}return A.bC(g,B.M,A.dn(A.aR(new A.b6(B.i7,A.u(k,A.w(A.a([d,new A.B(B.an,A.w(e,B.n,k,B.d,B.e,0,B.j),k)],t),B.n,k,B.d,B.e,0,B.j),B.a1,k,k,new A.r(B.y,k,u,v,k,k,B.l),k,k,new A.z("resumos-lei-seca-folha-"+j+"-"+f,w),k,k,k,k,k),k),k,k,k),k,B.E,k,B.ad,k,k,!1,B.C),k,k,k)},
gaq(){return this.f}}
C.ck.prototype={}
C.DJ.prototype={
gec(){var w=this.z
return w==null?"Art. "+this.a+"\xba":w},
gaq(){return this.b}}
C.jH.prototype={}
C.DG.prototype={
gec(){var w=this.y
return w==null?"Art. "+this.a+"\xba":w},
gaq(){return this.b}}
C.aI_.prototype={
A(d){var w,v,u,t,s=A.a([],x.G)
for(w=0;w<5;++w){v=D.R5[w]
u=v.a
t=v.z
if(t==null)t="Art. "+u+"\xba"
s.push(new A.aJ(u,t,v.b))}return C.ep5("sq3r-codigo-penal-secao","sq3r-cp-exportar-pdf-todos",B.fr,"Explorar, Perguntar, Ler, Recitar e Revisar",new C.bLG(d),new C.bLH(d),"sq3r-cp-artigo",s)}}
C.aHW.prototype={
A(d){var w,v,u,t,s=A.a([],x.G)
for(w=0;w<5;++w){v=D.PL[w]
u=v.a
t=v.y
if(t==null)t="Art. "+u+"\xba"
s.push(new A.aJ(u,t,v.b))}return C.ep5("comparativas-codigo-penal-secao","comparativas-cp-exportar-pdf-todos",T.oY,"Tabela lado a lado para n\xe3o confundir",new C.bLu(d),new C.bLv(d),"comparativas-cp-artigo",s)}}
C.aZs.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=x.O,h=k.d,g=x.p,f=A.a([A.F(A.a([A.u(j,j,B.h,j,j,new A.r(h,j,j,A.q(2),j,j,B.l),j,18,j,j,j,j,j,3),B.N,D.E_,K.dd(D.pr,new A.z(k.w,i),D.qb,k.r,A.c_(h,j,j,j,j,B.f,j,B.kg,B.e5,j,new A.bi(A.q(999),B.A),j,j,B.q3))],g),B.i,j,B.d,B.e,0,j),B.z],g)
for(w=k.f,v=w.length,u=k.x+"-",t=k.e,s=0;s<w.length;w.length===v||(0,A.J)(w),++s){r={}
q=w[s]
r.a=null
p=q.a
r.a=p
o=new A.ao(16,16)
n=new A.ao(16,16)
m=new A.at(B.a0,1,B.B,-1)
l=new A.ao(999,999)
B.c.v(f,A.a([new A.fK(A.aG(!1,j,!0,A.u(j,A.F(A.a([A.u(j,A.d(q.b,j,j,j,j,j,Af.fl,j,j,j),B.h,j,j,new A.r(h,j,j,new A.aC(l,l,l,l),j,j,B.l),j,j,j,j,R.fv,j,j,j),B.V,new A.aN(1,B.P,A.w(A.a([A.d(q.c,j,j,j,j,j,B.mW,j,j,j),B.aN,A.d(t,j,j,j,j,j,Q.be,j,j,j)],g),B.n,j,B.d,B.e,0,B.j),j),A_.pu],g),B.i,j,B.d,B.e,0,j),B.h,j,j,new A.r(j,j,new A.br(m,m,m,m),new A.aC(n,n,n,n),j,j,B.l),j,j,j,j,B.b9,j,j,j),j,!0,j,j,j,j,new A.z(u+p,i),j,j,j,j,j,j,new C.cMa(r,k),j,j,j,j,j,j,j),B.U,!1,0,B.y,j,j,j,j,!0,B.a1,B.H,new A.aC(o,o,o,o),j),B.Z],g))}return A.w(f,B.n,new A.z(k.c,i),B.d,B.e,0,B.j)}}
C.Pk.prototype={
A(d){var w=this,v=w.c,u=""+v.a,t=w.d,s=v.gec(),r=v.gec()
return C.eo9("sq3r-cp-exportar-pdf-"+u,"sq3r-cp-folha-"+u,B.fr,D.aXm,B.oZ,A.a([w.akn(1,"Explorar",A.a([v.d],x.s)),w.ako(2,"Perguntar",v.e,!0),w.akn(3,"Ler",v.f),w.ako(4,"Recitar sem olhar",v.r,!0),w.akn(5,"Revisar",v.w),C.epX(v.x),B.a7,C.epW(v.y,B.oZ,L.k_,B.a0)],x.p),t,new C.bnL(w,d),r,"SQ3R, Explorar, Perguntar, Ler, Recitar e Revisar",v.c,v.b,"SQ3R, "+t+" "+s)},
ako(d,e,f,g){var w,v,u=null,t=x.p,s=A.a([],t)
for(w=0;w<f.length;++w){v=g?""+(w+1)+". "+f[w]:f[w]
s.push(new A.B(B.bl,A.F(A.a([A.u(u,u,B.h,u,u,new A.r(B.fr,u,u,u,u,u,B.af),u,7,u,G.nE,u,u,u,7),B.ag,new A.aN(1,B.P,A.d(v,u,u,u,u,u,D.q4,u,u,u),u)],t),B.n,u,B.d,B.e,0,u),u))}return new A.B(B.fS,C.b57(B.a0,L.k_,B.oZ,s,""+d+". "+e),u)},
akn(d,e,f){return this.ako(d,e,f,!1)}}
C.Ph.prototype={
A(d){var w=this,v=null,u=w.c,t=""+u.a,s=w.d,r=u.gec(),q=u.gec(),p=x.p
return C.eo9("comparativas-cp-exportar-pdf-"+t,"comparativas-cp-folha-"+t,T.oY,D.Z0,G.ub,A.a([w.bQ4(),B.a7,C.b57(B.a0,L.k_,G.ub,A.a([A.d(u.r,v,v,v,v,v,D.q4,v,v,v)],p),"Conclus\xe3o da compara\xe7\xe3o"),B.a7,C.epX(u.w),B.a7,C.epW(u.x,G.ub,L.k_,B.a0)],p),s,new C.bnE(w,d),q,"Tabela comparativa, lado a lado para n\xe3o confundir",u.c,u.b,"Comparativas, "+s+" "+r)},
bQ4(){var w,v,u,t,s=null,r=new C.bnD(),q=this.c,p=A.ah(B.a0,1),o=A.q(14),n=x.p,m=A.a([A.F(A.a([A.a1(r.$4$cabecalho$corTexto$fundo(q.d,!0,B.f,T.oY),1),A.a1(r.$4$cabecalho$corTexto$fundo(q.e,!0,B.f,D.Z0),1)],n),B.n,s,B.d,B.e,0,s)],n)
for(w=q.f,v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
B.c.v(m,A.a([r.$3$cabecalho$fundo(t.a.toUpperCase(),!0,L.k_),A.F(A.a([new A.aN(1,B.P,r.$1(t.b),s),new A.aN(1,B.P,r.$2$fundo(t.c,G.xy),s)],n),B.n,s,B.d,B.e,0,s)],n))}return A.u(s,A.w(m,B.i,s,B.d,B.e,0,B.j),B.a1,s,s,new A.r(s,s,p,o,s,s,B.l),s,s,new A.z("comparativas-cp-tabela-"+q.a,x.O),s,s,s,s,s)}}
C.aRD.prototype={
A(d){var w=this,v=null,u=H.dK(d)?64:v,t=H.dK(d)?A.f6(v,new C.cjR(d)):v,s=A.d(w.r,v,v,v,v,v,G.Vb,v,v,v),r=x.O,q=w.f,p=x.p
s=A.eT(A.a([new A.B(A4.iQ,K.dd(D.pr,new A.z(w.w,r),D.qb,w.x,A.c_(B.y,v,v,v,v,q,v,B.kg,B.e5,v,new A.bi(A.q(999),B.A),v,v,A9.mZ)),v)],p),w.e,v,v,v,B.f,v,t,u,v,s,v)
u=A.q(18)
t=A.u(v,A.w(A.a([A.d(w.ax.toUpperCase()+", "+w.y.toUpperCase(),v,v,v,v,v,B.UJ,v,v,v),B.ai,A.d(w.z,v,v,v,v,v,S.J3,v,v,v),B.aa,A.d(w.Q,v,v,v,v,v,B.AS,v,v,v)],p),B.n,v,B.d,B.e,0,B.j),B.h,w.d,v,v,v,v,v,v,B.an,v,v,1/0)
q=A.a([C.b57(B.a0,L.k_,q,A.a([A.d(w.as,v,v,v,v,v,D.UM,v,v,v)],p),"Texto da lei"),B.a7],p)
B.c.v(q,w.at)
return A.bC(s,B.M,A.dn(A.aR(new A.b6(B.i7,A.u(v,A.w(A.a([t,new A.B(B.an,A.w(q,B.n,v,B.d,B.e,0,B.j),v)],p),B.n,v,B.d,B.e,0,B.j),B.a1,v,v,new A.r(B.y,v,v,u,D.R0,v,B.l),v,v,new A.z(w.c,r),v,v,v,v,v),v),v,v,v),v,B.E,v,B.ad,v,v,!1,B.C),v,v,v)},
gaq(){return this.z}}
C.akA.prototype={
E_(d,e,f,g,h,i,j,k){var w,v,u,t,s,r
for(w=C.eZK(e,k),v=w.length,u=this.c,t=!0,s=0;s<w.length;w.length===v||(0,A.J)(w),++s,t=!1){r=w[s]
u.push(new A.pw([r,f,g,h,i,t?j:0]))}},
kU(d,e,f,g,h,i,j){return this.E_(0,e,f,g,h,i,j,88)}}
C.axj.prototype={
A(d){var w=A.ae(d,B.by,x.w).w,v=this.d.r9()>0.45?B.up:B.f
return A.cU(this.c,new C.bcE(this,w.r.b+10+0,new C.bcD(),v),null,null)}}
var z=a.updateTypes(["a9<~>()","C(hU)","~()","UL(A)","C(b1<c,fF>)","C(ms)","hU?(b1<c,fF>)","C(yX)","Ep(A)","nz(A)","C(fF)","p(ln,ln)","c(hU)","N<lO>(@)","N<K2>(T?,c,c)","ln(b1<c,p>)","p(p,lO)","U<c,@>(ln)","U<c,@>(l8)","TU(A)","a9<N<hU>>()","U<c,@>(hU)","h(N<K2>)","a2k(A)","p(p,ln)","~(c)","~(tl)","C(l8)","p(p,l8)","p(ms,ms)","C(Ci)","a9<lO?>()","IW(A)","IY(A)","C(ln)","ie(A,~(~()))","C(ud)","ms(U<c,@>)","p(p,ps)","ms(U<@,@>)","RW(A)","Sd(A)","Pk(A)","Ph(A)","ln(U<c,@>)","a2j(A)"])
C.cWJ.prototype={
$0(){return A.dz(this.a)},
$S:0}
C.cWK.prototype={
$1(d){var w=this.a
return w.l(new C.cWI(w,d))},
$S:2}
C.cWI.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cWL.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cWH())},
$S:0}
C.cWH.prototype={
$0(){},
$S:0}
C.c6q.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=e.b
m=isFinite(m)?m:64
w=e.d
w=isFinite(w)?w:92
v=m<52||w<66
u=this.a
t=u.a
s=A.aH(t,B.f,0.18)
s.toString
r=A.aH(t,B.D,0.62)
r.toString
r=A.a([s,t,r],x.Y)
t=A.cF(n,n,n,new C.aRV(t,n),B.aA)
s=v?-8:-12
q=v?8:16
p=u.b
o=v?34:52
s=A.b9(q,A.am(p,B.f.j(0.16),n,n,n,o),n,n,n,s,n,n)
q=v?8:14
q=A.aR(new A.B(new A.P(0,0,0,q),A.am(p,B.f,n,n,n,v?24:34),n),n,n,n)
p=B.f.j(0.92)
return new A.c9(new A.r(n,n,n,n,n,new A.aY(B.aI,B.b2,B.O,r,B.Gq,n),B.l),B.aw,new A.aK(B.Q,n,B.bK,B.u,A.a([t,s,q,A.b9(6,A.d(u.c,n,1,B.x,n,n,A.ad(n,n,p,n,n,n,n,n,n,n,n,v?7.5:9,n,n,B.T,n,n,!0,n,1.1,n,n,n,n,n,n),B.I,n,n),n,n,6,6,n,n)],x.p),n),D.fbX)},
$S:1655}
C.ccr.prototype={
$0(){return A.af(this.a,!1).aK(!1)},
$S:0}
C.ccs.prototype={
$0(){return A.af(this.a,!1).aK(!0)},
$S:0}
C.cnt.prototype={
$0(){var w=this.a
w.e=!0
w.f=!1},
$S:0}
C.cnu.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.cnv.prototype={
$0(){var w=this.a
w.e=!1
w.f=!0},
$S:0}
C.cnx.prototype={
$1(d){var w=A.eZ(J.bK(this.a.d,new C.cnw(d)))
if(w!=null)A.af(this.b,!1).aK(w)},
$S:z+26}
C.cnw.prototype={
$1(d){return C.Dg(d)===this.a.b},
$S:z+1}
C.bgq.prototype={
$1(d){return d.length!==0},
$S:1}
C.bm9.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p=A.a([],x.ev)
if(x.j.b(d))for(w=J.ag(d),v=x.f;w.t();){u=w.gC(w)
if(v.b(u)){t=J.R(u)
s=t.h(u,e)
r=s==null?null:B.b.p(J.a_(s))
if(r==null)r=""
t=t.h(u,f)
q=t==null?null:B.b.p(J.a_(t))
if(q==null)q=""
if(r.length!==0||q.length!==0)p.push(new C.K2(r,q))}}return p},
$S:z+14}
C.dTM.prototype={
$1(d){return new C.ln(d.a,d.b)},
$S:z+15}
C.dTN.prototype={
$2(d,e){return B.b.ac(d.a,e.a)},
$S:z+11}
C.dVT.prototype={
$1(d){return d.a.length!==0&&d.b>0},
$S:z+34}
C.dVU.prototype={
$2(d,e){return B.b.ac(d.a,e.a)},
$S:z+11}
C.dVw.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
C.cs7.prototype={
$0(){var w,v=this,u=v.a,t=v.b,s=t==null
if((s?null:t.c)!==!0)if(u.d===D.Bm)w=J.jh(v.c,new C.cs6(u))||v.d.k(0,u.a.c.a)
else w=!1
else w=!0
u.r=w
u.at=(s?null:t.b)===!0},
$S:0}
C.cs6.prototype={
$1(d){return E.iP(J.v(d,"id"))===this.a.a.c.a},
$S:16}
C.cs8.prototype={
$1(d){var w=J.R(d),v=this.a
return E.iP(w.h(d,"id"))===v.a.c.a&&C.ki(E.iP(w.h(d,"metodo")))===C.ki(v.d.b)},
$S:16}
C.crW.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.crX.prototype={
$1(d){return E.iP(J.v(d,"id"))===this.a.a.c.a},
$S:16}
C.crV.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.csn.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cso.prototype={
$0(){var w=this.a,v=this.b,u=v==null
w.r=(u?null:v.c)===!0
w.at=(u?null:v.b)===!0},
$S:0}
C.cs9.prototype={
$0(){var w=this.a
w.as=this.b
w.x=!1},
$S:0}
C.csa.prototype={
$0(){var w=this.a
w.as=this.b
w.y=w.x=!1},
$S:0}
C.csb.prototype={
$0(){var w=this.a,v=w.x=!1,u=w.as
w.y=u.a==null?u.b==null:v},
$S:0}
C.csf.prototype={
$0(){var w=this.a
w.z=this.b
w.Q=null},
$S:0}
C.csg.prototype={
$0(){var w=this,v=w.a,u=w.b,t=u===D.tA?C.e5t(w.c):v.as.a
v.as=new C.YV(t,u===D.tB?C.e66(w.c):v.as.b)
v.y=!1},
$S:0}
C.csh.prototype={
$0(){var w=this.b
w=w instanceof C.J4?w.a:y.Y
return this.a.Q=w},
$S:0}
C.csi.prototype={
$0(){return this.a.z=null},
$S:0}
C.csd.prototype={
$0(){return this.a.w=!0},
$S:0}
C.cse.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.csc(w))},
$S:12}
C.csc.prototype={
$0(){return this.a.w=!1},
$S:0}
C.cs5.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=r.gfg()
q=q==null?s:q.a
w=this.b
v=q===w
u=v&&r.r
q=A.c_(B.ao,s,s,s,s,B.f,s,Aq.wj,s,s,new A.bi(A.q(14),B.A),s,s,s)
t=A.am(u?B.nM:B.du,s,s,s,s,s)
return new A.aa(1/0,s,K.dd(t,D.fdF,A.d(u?"Pausar \xe1udio":"Ouvir resumo",s,s,s,s,s,s,s,s,s),new C.cs4(v,r,w,this.c),q),s)},
$S:621}
C.cs4.prototype={
$0(){var w=0,v=A.m(x.H),u,t=this,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=t.a?3:4
break
case 3:w=5
return A.b(t.b.kq(),$async$$0)
case 5:w=1
break
case 4:s=t.d
w=6
return A.b(t.b.kG(A.a([AK.oX(null,null,null,B.ao,AL.f8,null,null,!1,null,null,BJ.eL,t.c,!1,!0,null,null,null,s.b+" \xb7 "+s.c,B.ew,s.gaq(),B.eu,null,A.lh(s.x))],x.gU)),$async$$0)
case 6:case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:3}
C.csm.prototype={
$0(){return this.b.a5Z(this.a.a)},
$S:0}
C.csk.prototype={
$0(){var w=this.b==="Cornell"?D.tA:D.tB
return this.a.Cz(w)},
$S:0}
C.csl.prototype={
$0(){var w=this.a
w.l(new C.csj(w))
w.vw()},
$S:0}
C.csj.prototype={
$0(){var w=this.a
w.x=!0
w.y=!1},
$S:0}
C.csr.prototype={
$1(d){var w=d.c
return w!=null&&w.length!==0},
$S:323}
C.css.prototype={
$1(d){return d.a===this.a.e},
$S:323}
C.cst.prototype={
$1(d){return d.a===this.a},
$S:323}
C.csu.prototype={
$0(){var w=this.b
return w.l(new C.csq(this.a,w))},
$S:0}
C.csq.prototype={
$0(){return this.b.e=this.a.a},
$S:0}
C.csv.prototype={
$3(d,e,f){var w=null,v=A.q(16),u=A.ah(B.d0,1),t=A.ah(B.ao,1),s=x.p
return A.u(w,A.w(A.a([A.F(A.a([A.u(w,A.aR(A.d(""+d,w,w,w,w,w,B_.axH,w,w,w),w,w,w),B.h,w,w,new A.r(w,w,t,w,w,w,B.af),w,28,w,w,w,w,w,28),B.N,A.d(e,w,w,w,w,w,D.e1d,w,w,w)],s),B.i,w,B.d,B.e,0,w),B.z,f],s),B.n,w,B.d,B.e,0,B.j),B.h,w,w,new A.r(w,w,u,v,w,w,B.l),w,w,w,B.cm,B.ad,w,w,w)},
$S:1657}
C.csx.prototype={
$1(d){var w=null
return A.d(d,w,w,w,w,w,A.ad(w,w,B.eG,w,w,w,w,w,w,w,w,14*this.a.f,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w)},
$S:119}
C.csw.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=x.p,m=A.a([],n)
for(w=d.length,v=this.a,u=0;u<d.length;d.length===w||(0,A.J)(d),++u){t=d[u]
s=new A.ao(12,12)
r=new A.at(B.d0,1,B.B,-1)
q=14*v.f
p=A.d(t.a,o,o,o,o,o,new A.t(!0,A1.eq,o,o,o,o,q,B.q,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o)
B.c.v(m,A.a([A.u(o,A.w(A.a([p,B.aa,A.d(t.b,o,o,o,o,o,new A.t(!0,B.a4,o,o,o,o,q,o,o,o,o,o,1.6,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o)],n),B.n,o,B.d,B.e,0,B.j),B.h,o,o,new A.r(o,o,new A.br(r,r,r,r),new A.aC(s,s,s,s),o,o,B.l),o,o,o,o,B.bc,o,o,1/0),B.z],n))}return A.w(m,B.i,o,B.d,B.e,0,B.j)},
$S:z+22}
C.cs2.prototype={
$1(d){var w,v=A.V("!\\[[^\\]]*\\]\\([^)]*\\)",!0,!1,!1,!1)
v=A.a5(d,v,"")
w=A.V("\\[([^\\]]+)\\]\\([^)]*\\)",!0,!1,!1,!1)
v=A.a5(v,w,"$1")
w=A.V("[*_`>]",!0,!1,!1,!1)
return B.b.p(A.a5(v,w,""))},
$S:6}
C.cs3.prototype={
$1(d){return this.a.push(new A.X(B.b.p(d),new A.ey("")))},
$S:2}
C.csy.prototype={
$1(d){return d.a},
$S:1658}
C.csp.prototype={
$2$cabecalho(d,e){var w=null,v=e?12:13.5,u=this.a.f,t=e?V.qD:B.eG
return new A.B(B.bc,A.d(d,w,w,w,w,w,A.ad(w,w,t,w,w,w,w,w,w,w,w,v*u,w,w,B.q,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w),w)},
$1(d){return this.$2$cabecalho(d,!1)},
$S:319}
C.cs_.prototype={
$0(){var w=this.a
w.l(new C.crZ(w))},
$S:0}
C.crZ.prototype={
$0(){var w=this.a
return w.f=B.k.K(w.f-0.1,0.9,1.6)},
$S:0}
C.cs0.prototype={
$0(){var w=this.a
w.l(new C.crY(w))},
$S:0}
C.crY.prototype={
$0(){var w=this.a
return w.f=B.k.K(w.f+0.1,0.9,1.6)},
$S:0}
C.cs1.prototype={
$0(){var w=$.rU(),v=this.a,u=v.aOi()
return w.hF(0,X.tG(null,null,v.a.c.gaq(),u))},
$S:0}
C.cEo.prototype={
$0(){var w=this.a
return w.l(new C.cEn(w))},
$S:0}
C.cEn.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
C.c_q.prototype={
$2(d,e){var w=null
if(d.length!==0)this.a.push(A.bB(w,w,w,w,w,w,w,w,w,e,d))},
$S:1659}
C.c_s.prototype={
$2(d,e){var w=null,v=e.b
v=isFinite(v)?v:A.ae(d,B.Y,x.w).w.a.a-40
return A.dR(A.q(16),A.i_(this.a,B.v,B.m.K(B.k.a6(v*A.ae(d,B.fc,x.w).w.b),320,1600),new C.c_r(),B.b3,!1,w,w,w,w,this.b.b[1],B.cl,v),B.a1,w)},
$S:1660}
C.c_r.prototype={
$3(d,e,f){return B.ba},
$S:70}
C.c_t.prototype={
$1(d){return B.b.p(d)},
$S:6}
C.c_u.prototype={
$1(d){var w=A.V("^:?-{3,}:?$",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
C.c_v.prototype={
$2(d,e){var w=J.R(e)
return w.gD(e)>d?w.gD(e):d},
$S:578}
C.c_w.prototype={
$1(d){return J.D(d.a,D.aA6)},
$S:433}
C.c_x.prototype={
$2(d,e){var w=this,v=null,u=w.c,t=A.d(w.b,v,v,v,v,v,u.pM(B.ao,B.q),v,v,v)
if(e.b>=600)return A.F(A.a([new A.aa(170,v,t,v),B.V,A.a1(A.eO(A.bB(w.a.Dn(w.d,u),v,v,v,v,v,v,v,v,v,v),v,v,v,v,v),1)],x.p),B.n,v,B.d,B.e,0,v)
return A.w(A.a([t,B.cu,A.eO(A.bB(w.a.Dn(w.d,u),v,v,v,v,v,v,v,v,v,v),v,v,v,v,v)],x.p),B.n,v,B.d,B.e,0,B.j)},
$S:136}
C.dEH.prototype={
$2(d,e){return d+e.b},
$S:z+24}
C.dEI.prototype={
$2(d,e){return d+e.c.length},
$S:z+16}
C.dEe.prototype={
$1(d){return J.cL(d,x.N,x.z)},
$S:45}
C.dDU.prototype={
$1(d){return AD.FS},
$S:z+13}
C.dDV.prototype={
$1(d){return B.r},
$S:1661}
C.dDW.prototype={
$0(){var w,v,u=this.a,t=u.f=this.b
if(J.bE(u.d)){u.a.toString
w=J.c5(t)}else w=!1
if(w){w=A.a([],x.x)
for(t=J.ag(t);t.t();){v=t.gC(t)
w.push(new C.ln(v.a,v.b))}u.d=w
u.ch=u.Q=!1}},
$S:0}
C.dDX.prototype={
$0(){var w=this,v=w.a
v.r=w.b
v.w=w.c
v.y=w.d
v.go=w.e},
$S:0}
C.dEq.prototype={
$0(){var w=this,v=w.a
v.r=w.b
v.w=w.c
v.y=w.d
v.go=w.e},
$S:0}
C.dE1.prototype={
$1(d){return d.b.b},
$S:z+4}
C.dE2.prototype={
$1(d){return C.Ac(d.a)},
$S:z+6}
C.dE3.prototype={
$1(d){var w=d.a
return w.length===0?C.Dg(d):w},
$S:z+12}
C.dE9.prototype={
$1(d){return d.b.c},
$S:z+4}
C.dEa.prototype={
$1(d){return C.Ac(d.a)},
$S:z+6}
C.dEb.prototype={
$1(d){var w=d.a
return w.length===0?C.Dg(d):w},
$S:z+12}
C.dE8.prototype={
$1(d){return E.dC(d.b)===this.a&&E.dC(d.c)===this.b},
$S:z+1}
C.dE_.prototype={
$1(d){return E.dC(d.b)===this.a},
$S:z+1}
C.dE0.prototype={
$1(d){return E.dC(d.b)===this.a&&E.dC(d.c)===this.b},
$S:z+1}
C.dDO.prototype={
$1(d){return d!=null&&B.b.p(d).length!==0},
$S:175}
C.dEG.prototype={
$0(){var w,v,u=this.a,t=u.a,s=t.at,r=t.ax
t=r==null?t.as:r
r=u.x.length
w=r===1
v=w?"":"s"
w=w?"":"s"
u.ay="0 resumos exatos do artigo "+A.n(s)+" de "+A.n(t)+". "+r+" resultado"+v+" relacionado"+w+" abaixo."},
$S:0}
C.dDQ.prototype={
$0(){var w=this.a
w.d=this.b
w.Q=!1},
$S:0}
C.dDR.prototype={
$0(){var w=this.a
w.d=this.b
w.ch=w.Q=!1},
$S:0}
C.dDS.prototype={
$1(d){return d.aJ()},
$S:z+17}
C.dDT.prototype={
$0(){var w=this.a
w.Q=!1
w.ch=J.bE(w.d)
J.c5(w.d)},
$S:0}
C.dDi.prototype={
$0(){var w=this.a
w.z=this.b
w.e=D.adc
w.cx=""
w.fy="todos"
w.Q=!0
w.ch=!1},
$S:0}
C.dDj.prototype={
$0(){var w,v,u,t,s=this.a,r=this.b
if(r==null){r=A.a([],x.b)
for(w=this.c.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
r.push(new E.l8(t.a,null,t.b))}}s.e=r
s.Q=!1},
$S:0}
C.dDk.prototype={
$0(){var w=this.a
w.e=this.b
w.ch=w.Q=!1},
$S:0}
C.dDl.prototype={
$1(d){return d.aJ()},
$S:z+18}
C.dDm.prototype={
$0(){var w=this.a
w.Q=!1
w.ch=J.bE(w.e)
J.c5(w.e)},
$S:0}
C.dEc.prototype={
$0(){var w=this.a
w.z=null
w.cx=""
w.fy="todos"
w.x=D.FW
w.Q=w.ch=!1},
$S:0}
C.dDK.prototype={
$0(){return this.a.cx=this.b},
$S:0}
C.dDL.prototype={
$0(){var w=this.a
w.x=D.FW
w.as=!1},
$S:0}
C.dDM.prototype={
$0(){return this.a.as=!0},
$S:0}
C.dDN.prototype={
$0(){this.a.I7(this.b)},
$S:0}
C.dE5.prototype={
$1(d){return d.b==null&&d.c==null&&E.dC(d.a)===E.dC(this.a.a)},
$S:z+7}
C.dE6.prototype={
$0(){var w=this.a
w.x=this.b
w.as=!1},
$S:0}
C.dE7.prototype={
$0(){var w=A.I(this.b,x.g),v=w
J.ef(v,this.c)
v=v
return this.a.x=A.bX(v,0,A.cv(100,"count",x.S),A.a3(v).c).bA(0)},
$S:0}
C.dDH.prototype={
$1(d){var w=this.b,v=this.c,u=this.a
return new C.TU(w,v,u.a.d,new C.dDG(u,w,v),null)},
$S:z+19}
C.dDG.prototype={
$0(){var w=0,v=A.m(x.Z),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$$0=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:t=4
l=r.a
l.a.toString
k=r.b
j=r.c
w=7
return A.b(E.b6I(k,j),$async$$0)
case 7:q=a1
if(J.bE(q)){l=A.aX("Subtemas vazios.")
throw A.y(l)}i=J.bI(q,new C.dDF(),x.P)
i=A.I(i,i.$ti.i("au.E"))
w=8
return A.b(l.Dm("resumos_subtemas_cache_v1:"+k+"::"+j,i),$async$$0)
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
return A.b(l.IN("resumos_subtemas_cache_v1:"+k+"::"+j,E.ecG(),x.A),$async$$0)
case 9:g=a1
p=g
if(p!=null){u=p
w=1
break}l.a.toString
f=C.faQ(l.f,k,j)
o=f
if(o!=null){n=A.a([],x.Q)
for(m=0;m<o.c.length;++m){l=o.c[m]
i=o.c[m]
e=A.b8(o.c[m].c,null)
if(e==null)e=m+1
J.be(n,new E.hU(l.a,k,j,i.b,e,null,null,null,null,null))}u=n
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
C.dDF.prototype={
$1(d){return d.aJ()},
$S:z+21}
C.dDD.prototype={
$1(d){return new C.a2j(this.a,null)},
$S:z+45}
C.dDE.prototype={
$1(d){return new C.a2k(this.a,null)},
$S:z+23}
C.dDB.prototype={
$3(d,e,f){var w=this,v=null,u=w.b?B.v:B.aY
return new A.bM(u,v,v,new C.ab3(w.c,v,new C.dDA(d),w.a.a.d,w.d,v),v)},
$C:"$3",
$R:3,
$S:292}
C.dDA.prototype={
$0(){return A.af(this.a,!1).cd()},
$S:0}
C.dDC.prototype={
$4(d,e,f,g){var w=x.dJ
return A.hg(g,new A.aZ(A.dq(AP.Mz,e,null),new A.aM(B.hW,B.G,w),w.i("aZ<bq.T>")),null,!0)},
$S:106}
C.dEp.prototype={
$0(){return Bi.oJ(this.b,this.a.a.c)},
$S:0}
C.dEm.prototype={
$0(){return this.a.aev("favoritos")},
$S:0}
C.dEn.prototype={
$0(){return this.a.aev("recentes")},
$S:0}
C.dEo.prototype={
$0(){return this.a.aev("concluidos")},
$S:0}
C.dDp.prototype={
$1(d){var w,v=this.c,u=this.a,t=u.c,s=u.b
u=u.a
w=this.b
return C.e9j(v,!0,new C.dDo(w,v),C.kj(w.a.d).a,s,u,t)},
$S:z+3}
C.dDo.prototype={
$3(d,e,f){var w=this.a
return w.bFC(this.b,new C.dDn(w,d,f),e)},
$C:"$3",
$R:3,
$S:139}
C.dDn.prototype={
$1(d){return this.b_J(d)},
b_J(d){var w=0,v=A.m(x.H),u,t=this
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=E.iP(J.v(d,"tema")).length===0?3:4
break
case 3:A.af(t.b,!1).cd()
w=5
return A.b(t.a.BH(d),$async$$1)
case 5:w=1
break
case 4:w=6
return A.b(t.a.BH(d),$async$$1)
case 6:t.c.$0()
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:1662}
C.dDz.prototype={
$1(d){var w=this.a,v=w.a.d,u=C.Dm(v)
return C.e9j("estatisticas",!1,new C.dDy(w),C.kj(v).a,"Estat\xedsticas do acervo e deste m\xe9todo ("+u+").",B.f6,"Estat\xedsticas")},
$S:z+3}
C.dDy.prototype={
$3(d,e,f){var w=null,v=this.a,u=x.p,t=A.F(A.a([v.ak0(B.aV,v.gaOI(),"Resumos"),B.ag,v.ak0(D.bry,J.aq(v.d),"\xc1reas"),B.ag,v.ak0(BE.jC,v.gbW7(),"Temas")],u),B.i,w,B.d,B.e,0,w),s=C.Dm(v.a.d),r=J.bK(J.hJ(v.gza()),new C.dDw())
r=r.gD(r)
v=J.bK(J.hJ(v.gza()),new C.dDx())
return A.w(A.a([t,B.a7,A.d("Neste m\xe9todo ("+s+"): "+r+" conclu\xeddos, "+v.gD(v)+" favoritos.",D.fih,w,w,w,w,B.iE,w,w,w),B.a7,A.u(w,D.ego,B.h,w,w,new A.r(B.f.j(0.04),w,w,A.q(16),w,w,B.l),w,w,w,w,B.b9,w,w,w)],u),B.i,w,B.d,B.e,0,B.j)},
$C:"$3",
$R:3,
$S:655}
C.dDw.prototype={
$1(d){return d.b},
$S:z+10}
C.dDx.prototype={
$1(d){return d.c},
$S:z+10}
C.dDv.prototype={
$1(d){var w=this.a,v=w.a.d,u=C.Dm(v)
return C.e9j("em-alta",!0,new C.dDt(w),C.kj(v).a,"Resumos em alta neste m\xe9todo ("+u+"), das aberturas reais dos alunos.",B.dX,"Em Alta")},
$S:z+3}
C.dDt.prototype={
$3(d,e,f){var w,v,u,t,s,r,q,p=null,o=E.dC(e),n=new C.dDu(o),m=A.a([],x.L)
for(w=0;w<8;++w){v=D.c5f[w]
if(n.$1(v.a+" "+v.b))m.push(v)}u=this.a
t=x.p
s=A.a([A.uH(new C.dDr(u,n,o,f),u.id,x.D),B.z],t)
for(r=m.length,w=0;q=m.length,w<q;m.length===r||(0,A.J)(m),++w){v=m[w]
B.c.v(s,A.a([new I.nz(v.a,v.b,B.ar,!0,!1,p,new C.dDs(u,d,v),p,p,"Abrir",B.dX,p,p,p,56,p),Z.f9],t))}if(q===0&&o.length!==0)s.push(D.ei_)
return A.w(s,B.as,p,B.d,B.e,0,B.j)},
$C:"$3",
$R:3,
$S:655}
C.dDu.prototype={
$1(d){var w=this.a
return w.length===0||B.b.k(E.dC(d),w)},
$S:1}
C.dDr.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j="chave",i=e.b
if(i==null)i=U.bd
w=A.a([],x.eQ)
for(v=J.ag(i),u=l.b;v.t();){t=v.gC(v)
s=J.R(t)
r=s.h(t,j)
r=r==null?k:B.b.p(J.a_(r))
if(C.Ac(r==null?"":r)!=null){r=s.h(t,j)
r=r==null?k:B.b.p(J.a_(r))
r=C.Ac(r==null?"":r)
q=r.d
r=q==null||q.length===0?r.c:q
q=s.h(t,j)
q=q==null?k:B.b.p(J.a_(q))
if(u.$1(r+" "+C.Ac(q==null?"":q).b)){s=s.h(t,j)
s=s==null?k:B.b.p(J.a_(s))
s=C.Ac(s==null?"":s)
s.toString
w.push(new A.X(t,s))}}}if(e.a!==B.p1)return D.b9N
if(w.length===0)return A.d(l.c.length!==0?"Nenhum resumo em alta com esse nome.":"Ainda sem aberturas registradas em "+C.Dm(l.a.a.d)+". Para come\xe7ar, disciplinas fundamentais:",D.fma,k,k,k,k,Y.fa,k,k,k)
v=l.a
u=x.p
t=A.a([A.d("Mais abertos em "+C.Dm(v.a.d)+":",k,k,k,k,k,Y.fa,k,k,k),B.z],u)
for(w=A.bX(w,0,A.cv(10,"count",x.S),x.dI),s=w.$ti,w=new A.ba(w,w.gD(0),s.i("ba<au.E>")),r=l.d,q=x.O,s=s.i("au.E");w.t();){p={}
o=w.d
if(o==null)o=s.a(o)
p.a=null
n=o.a
m=p.a=o.b
o=m.d
if(o==null||o.length===0)o=m.c
B.c.v(t,A.a([new I.nz(o,m.b+" \xb7 "+A.n(J.v(n,"aberturas"))+" aberturas",B.ar,!0,!1,k,new C.dDq(p,v,r),k,k,"Abrir",B.dX,k,new A.z("resumos-em-alta-"+m.a,q),k,56,k),Z.f9],u))}t.push(B.ai)
t.push(D.eoo)
return A.w(t,B.as,k,B.d,B.e,0,B.j)},
$S:1664}
C.dDq.prototype={
$0(){var w=0,v=A.m(x.H),u=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.b.ZJ(u.a.a),$async$$0)
case 2:u.c.$0()
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:3}
C.dDs.prototype={
$0(){A.af(this.b,!1).cd()
this.a.pr(this.c.a)},
$S:0}
C.dEd.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.dE4.prototype={
$0(){var w=this.b,v=this.a
return w==null?v.pr(this.c):v.BH(w)},
$S:0}
C.dDJ.prototype={
$1(d){var w=this.a
return w.l(new C.dDI(w,d))},
$S:2}
C.dDI.prototype={
$0(){return this.a.fx=this.b},
$S:0}
C.dEf.prototype={
$0(){return this.a.a.y.$1(this.b.a)},
$S:0}
C.dEh.prototype={
$0(){return this.a.a.y.$1("S\xfamulas")},
$S:0}
C.dEz.prototype={
$1(d){return this.a.a.y.$1(d.a)},
$S:219}
C.dEA.prototype={
$0(){var w=this.a
return Bz.Ae(w.galw(),w.gaDV())},
$S:0}
C.dEx.prototype={
$1(d){var w=J.v(this.a.gza(),C.Dg(d))
return(w==null?null:w.b)===!0},
$S:z+1}
C.dEy.prototype={
$1(d){var w=null,v=this.a,u=this.b,t=J.v(v.gza(),C.Dg(u)),s=A.n(u.e),r=u.gaq(),q=C.kj(v.a.d),p=t==null,o=p?w:t.b
p=(p?w:t.c)===!0?D.dO1:w
return I.p3(56,w,new A.z("conceituais-cp-artigo-"+s,x.O),o===!0,q.a,!0,w,B.aV,w,new C.dEw(v,u),w,"Abrir","Art. "+s+"\xba \xb7 C\xf3digo Penal",r,p)},
$S:z+9}
C.dEw.prototype={
$0(){return this.a.ZJ(this.b)},
$S:0}
C.dEv.prototype={
$2(d,e){return B.V},
$S:11}
C.dEu.prototype={
$2(d,e){var w=this.a
return w.bls(J.v(w.d,e))},
$S:26}
C.dEl.prototype={
$1(d){var w=this.a,v=E.vO(w.gaOI()),u=J.aq(w.d)
return w.bv4(d,C.kj(w.a.d).a,A.d8(new C.dEk(w)),Bo.yX,v+" t\xf3picos em "+u+" mat\xe9rias","\xc1reas do Direito")},
$S:23}
C.dEk.prototype={
$2(d,e){var w=e.b>=768?2:1,v=this.a
return A.oi(null,B.E,new A.kW(w,12,12,1,78),new C.dEj(v,d),J.aq(v.d),D.fdn,null,B.d6,!0)},
$S:160}
C.dEj.prototype={
$2(d,e){var w=this.a
return w.bml(J.v(w.d,e),e,new C.dEi(w,this.b,e))},
$S:26}
C.dEi.prototype={
$0(){A.af(this.b,!1).aK(null)
var w=this.a
w.pr(J.v(w.d,this.c).a)},
$S:0}
C.dDP.prototype={
$0(){return this.a.pr(this.b.a)},
$S:0}
C.dEg.prototype={
$1(d){return E.iP(J.v(d,"id"))},
$S:77}
C.dDY.prototype={
$0(){var w=this.b.$1(this.c)
return w},
$S:0}
C.dEt.prototype={
$1(d){var w,v,u,t,s,r=null,q=this.a,p=J.ds(q.gza()),o=this.b,n=p.aN(p,new C.dEr(o))
p=o.gaq()
if(o.c!=null)w="T\xf3pico"
else w=o.b!=null?"Tema":"Mat\xe9ria"
v=o.a
u=o.b
u=u==null?"":" \xb7 "+u
t=q.a.d
s=C.Dm(t)
return I.p3(56,r,r,n,C.kj(t).a,!0,r,B.aV,r,new C.dEs(q,o),r,"Abrir",w+" \xb7 "+v+u+" \xb7 "+s,p,A.F(A.a([A.dR(A.q(8),new A.aa(34,44,new C.GP(v,r),r),B.a1,r),B.N,D.B3,W.pt],x.p),B.i,r,B.d,B.F,0,r))},
$S:z+9}
C.dEr.prototype={
$1(d){var w,v
if(d.b.b){w=C.Ac(d.a)
w=w==null?null:w.a
v=this.a.d
w=w===v&&v.length!==0}else w=!1
return w},
$S:z+4}
C.dEs.prototype={
$0(){return this.a.BI(this.b)},
$S:0}
C.dEC.prototype={
$1(d){var w=this,v=w.b
if(v.length!==0&&!B.b.k(C.ev_(d.a),v))return!1
v=w.a
switch(v.ga1B()){case"concluidos":v=v.aBp(w.c,d.a)>0
break
case"favoritos":v=v.aDq(w.c,d.a)>0
break
default:v=!0
break}return v},
$S:z+27}
C.dED.prototype={
$2(d,e){return d+e.c},
$S:z+28}
C.dEE.prototype={
$1(d){var w=this.a
return w.l(new C.dEB(w,d))},
$S:2}
C.dEB.prototype={
$0(){return this.a.fy=this.b},
$S:0}
C.dEF.prototype={
$0(){return this.a.pr(this.b)},
$S:0}
C.dDZ.prototype={
$0(){return this.a.JD(this.b.a,this.c)},
$S:0}
C.dZK.prototype={
$2(d,e){var w=e.c
return d+new A.W(w,new C.dZJ(),A.a3(w).i("W<1>")).gD(0)},
$S:z+38}
C.dZJ.prototype={
$1(d){return d.gaZ8()},
$S:z+30}
C.dWk.prototype={
$0(){var w=0,v=A.m(x.K),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$$0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
n=q.a
m=A.avs()
n=m==null?new A.AB(A.a([],x.eO)):m
w=7
return A.b(n.a57("GET",A.di("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/resumos/materias/"+C.ewo(q.b)+".json",0,null),null).aH(0,B.lm),$async$$0)
case 7:p=e
if(p.b<200||p.b>=300){u=null
r=[1]
w=5
break}o=C.f5t(B.R.bw(0,B.aZ.ct(0,p.w),null))
if(o==null){u=null
r=[1]
w=5
break}$.a4I.n(0,q.c,o)
for(n=A.M($.a4I).i("bz<1>");$.a4I.a>2;){l=new A.bz($.a4I,n).gU(0)
if(!l.t())A.az(A.df())
$.a4I.H(0,l.gC(0))}u=o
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
$.eaC.H(0,q.c)
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$0,v)},
$S:z+31}
C.bLx.prototype={
$0(){return C.b6T(this.a,D.aaB,"C\xf3digo Penal","Resumos Cornell - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bLy.prototype={
$0(){return A.af(this.a,!1).al(A.bm(new C.bLw(this.b),null,x.H))},
$S:0}
C.bLw.prototype={
$1(d){return new C.IW(this.a,"C\xf3digo Penal",null)},
$S:z+32}
C.cke.prototype={
$0(){return A.dz(this.a)},
$S:0}
C.ckf.prototype={
$0(){var w=this.a
return w.l(new C.ckd(w))},
$S:0}
C.ckd.prototype={
$0(){var w=this.a
w.d=!w.d
w.e.a9(0)},
$S:0}
C.ckg.prototype={
$0(){var w=this.c,v=A.a([w],x.i),u=this.a,t=u.a.d
w=w.gec()
return C.b6T(this.b,v,u.a.d,"Resumo Cornell - "+t+" - "+w+".pdf")},
$S:0}
C.ckc.prototype={
$0(){var w=this.a
return w.l(new C.ckb(w,this.b))},
$S:0}
C.ckb.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.dYN.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.eZN(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.J)(w),++s,t=!1){r=w[s]
u.push(new A.pw([r,e,f,g,h,t?i:0]))}},
$S:324}
C.dYO.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dYP.prototype={
$1(d){return this.a.E(0,B.fy.bL(d))},
$S:2}
C.bLA.prototype={
$0(){return C.b6U(this.a,D.ab9,"C\xf3digo Penal","Resumos Feynman - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bLB.prototype={
$0(){return A.af(this.a,!1).al(A.bm(new C.bLz(this.b),null,x.H))},
$S:0}
C.bLz.prototype={
$1(d){return new C.IY(this.a,"C\xf3digo Penal",null)},
$S:z+33}
C.ckP.prototype={
$0(){return A.dz(this.a)},
$S:0}
C.ckQ.prototype={
$0(){var w=this.a
return w.l(new C.ckO(w))},
$S:0}
C.ckO.prototype={
$0(){var w=this.a
w.d=!w.d
w.e.a9(0)},
$S:0}
C.ckR.prototype={
$0(){var w=this.c,v=A.a([w],x.n),u=this.a,t=u.a.d
w=w.gec()
return C.b6U(this.b,v,u.a.d,"Resumo Feynman - "+t+" - "+w+".pdf")},
$S:0}
C.ckN.prototype={
$0(){var w=this.a
return w.l(new C.ckM(w,this.b))},
$S:0}
C.ckM.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.ckL.prototype={
$0(){var w=this.a
return w.l(new C.ckK(w,this.b))},
$S:0}
C.ckK.prototype={
$0(){var w=this.a.e,v=this.b
if(!w.H(0,v))w.E(0,v)},
$S:0}
C.dYQ.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.eZM(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.J)(w),++s,t=!1){r=w[s]
u.push(new A.pw([r,e,f,g,h,t?i:0]))}},
$S:324}
C.dYR.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dYS.prototype={
$1(d){return this.a.E(0,B.fy.bL(d))},
$S:2}
C.bLD.prototype={
$0(){return C.b6V(this.a,D.PX,"C\xf3digo Penal","Resumos Fluxograma - Codigo Penal - Artigos 1 a 5.pdf")},
$S:0}
C.bLE.prototype={
$0(){return A.af(this.a,!1).al(A.bm(new C.bLC(this.b),null,x.H))},
$S:0}
C.bLC.prototype={
$1(d){return new C.Ep(this.a,"C\xf3digo Penal",null)},
$S:z+8}
C.ckY.prototype={
$1(d){var w={}
w.a=""
return new A.lD(new C.ckX(w),null)},
$S:83}
C.ckX.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=this.a,l=x.bV,k=A.I(new A.W(D.PX,new C.ckT(B.b.p(m.a).toLowerCase()),l),l.i("L.E"))
m=A.d3(n,B.t,!0,n,!0,B.u,n,A.d5(),n,n,n,n,n,n,2,D.bCb,B.E,!0,n,n,!0,n,!1,n,B.aT,n,n,n,D.fg4,n,n,n,n,n,1,n,n,!1,"\u2022",n,new C.ckU(m,e),n,n,n,!1,n,n,!1,n,!0,n,B.an,n,n,n,n,n,n,n,n,n,n,n,B.bu,!0,B.ah,n,B.b1,n,n,n,n)
l=x.p
w=A.a([],l)
for(v=k.length,u=x.O,t=0;s=k.length,t<s;k.length===v||(0,A.J)(k),++t){r=k[t]
s=""+r.a
q=A.d(s,n,n,n,n,n,Ay.bY,n,n,n)
p=A.d(r.b,n,n,n,n,n,B.bu,n,n,n)
o=r.x
w.push(A.iv(!1,n,n,n,!0,n,n,n,!0,n,new A.z("fluxograma-cp-busca-artigo-"+s,u),new Bk.un(q,B.dQ,n,n,n,n),n,n,n,n,new C.ckV(d,r),!1,n,n,n,n,n,A.d("Codigo Penal, "+(o==null?"Art. "+s+"\xba":o),n,n,n,n,n,Ae.lO,n,n,n),n,p,n,n))}if(s===0)w.push(D.dlM)
m=A.w(A.a([m,B.z,new A.bR(1,B.ap,A.bv(!0,n,w,n,n,n,n,n,B.C,!0),n)],l),B.i,n,B.d,B.F,0,B.j)
return Ac.mJ(A.a([A.dr(D.eqJ,n,n,n,new C.ckW(d),n,n)],l),B.y,new A.aa(420,n,m,n),n,n,D.esY)},
$S:z+35}
C.ckT.prototype={
$1(d){var w=this.a
return w.length===0||B.b.k(d.b.toLowerCase(),w)||B.b.k(""+d.a,w)||B.b.k(d.gec().toLowerCase(),w)},
$S:z+36}
C.ckU.prototype={
$1(d){return this.b.$1(new C.ckS(this.a,d))},
$S:2}
C.ckS.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.ckV.prototype={
$0(){return A.af(this.a,!1).aK(this.b)},
$S:0}
C.ckW.prototype={
$0(){return A.af(this.a,!1).cd()},
$S:0}
C.ckZ.prototype={
$1(d){return new C.Ep(this.a,"C\xf3digo Penal",null)},
$S:z+8}
C.cl0.prototype={
$0(){var w,v,u=this.a,t=this.b
u.f.push(t)
w=this.c
v=t?w.d:w.e
if(v!=null)u.e=v
else{t=u.d
if(t<u.a.c.e.length-1)u.d=t+1}},
$S:0}
C.cl_.prototype={
$0(){var w=this.a
w.d=0
w.e=null
B.c.a9(w.f)},
$S:0}
C.cl1.prototype={
$0(){return A.dz(this.a)},
$S:0}
C.cl2.prototype={
$0(){var w=this.c,v=A.a([w],x.F),u=this.a,t=u.a.d
w=w.gec()
return C.b6V(this.b,v,u.a.d,"Resumo Fluxograma - "+t+" - "+w+".pdf")},
$S:0}
C.cl3.prototype={
$0(){return this.a.aLd(!0)},
$S:0}
C.cl4.prototype={
$0(){return this.a.aLd(!1)},
$S:0}
C.cl5.prototype={
$0(){var w=this.b.e[this.c],v=this.a,u=x.p
return A.w(A.a([v.azL(w.a,!0),B.L,A.F(A.a([A.a1(v.aLc("SIM",w.b,w.d,B.dQ),1),B.ag,A.a1(v.aLc("N\xc3O",w.c,w.e,B.d_),1)],u),B.n,null,B.d,B.e,0,null)],u),B.n,null,B.d,B.e,0,B.j)},
$S:1666}
C.dYT.prototype={
$7(d,e,f,g,h,i,j){var w,v,u,t,s,r
for(w=C.eZL(d,j),v=w.length,u=this.a,t=!0,s=0;s<w.length;w.length===v||(0,A.J)(w),++s,t=!1){r=w[s]
u.push(new A.pw([r,e,f,g,h,t?i:0]))}},
$S:324}
C.dYU.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dYV.prototype={
$1(d){return this.a.E(0,B.fy.bL(d))},
$S:2}
C.dQM.prototype={
$1(d){return B.b.p(B.b.cD(d,A.V("^[-\u2022*]\\s*",!0,!1,!1,!1),""))},
$S:6}
C.dQN.prototype={
$1(d){return d.length!==0},
$S:1}
C.bJA.prototype={
$1(d){var w
if(A.hH(d))return d
w=C.vK(d).toLowerCase()
if(w==="false"||w==="f"||w==="0"||w==="nao"||w==="n\xe3o")return!1
return!0},
$S:19}
C.bJB.prototype={
$1(d){return d.length!==0},
$S:1}
C.bJC.prototype={
$1(d){return C.vK(d).length===0?null:C.vK(d)},
$S:246}
C.bJD.prototype={
$2(d,e){var w=A.a3(e).i("W<1>"),v=A.I(new A.W(e,new C.bJE(),w),w.i("L.E"))
if(v.length!==0)this.a.push(new A.X(d,v))},
$S:1667}
C.bJE.prototype={
$1(d){return B.b.p(d).length!==0},
$S:1}
C.bJF.prototype={
$1(d){return d.length!==0},
$S:1}
C.bJG.prototype={
$1(d){return d.b[0].toUpperCase()},
$S:14}
C.bP3.prototype={
$1(d){return C.bJz(d,!1)},
$S:z+37}
C.bP4.prototype={
$1(d){return d.c.length!==0},
$S:z+5}
C.bP2.prototype={
$1(d){return C.bJz(J.cL(d,x.N,x.z),!1)},
$S:z+39}
C.cMb.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cMg.prototype={
$0(){var w=this.a
return w.l(new C.cMf(w,this.b))},
$S:0}
C.cMf.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cMh.prototype={
$1(d){var w=this.a
return w.l(new C.cMe(w,d))},
$S:2}
C.cMe.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cMi.prototype={
$0(){return A.af(this.b,!1).al(A.bm(new C.cMd(this.a,this.c),null,x.H))},
$S:0}
C.cMd.prototype={
$1(d){var w=this.a,v=w.gajL()
w.a.toString
return new C.RW(this.b,v,new C.bP1(),null)},
$S:z+40}
C.cMj.prototype={
$0(){var w=this.a
return w.l(new C.cMc(w))},
$S:0}
C.cMc.prototype={
$0(){return this.a.e=!0},
$S:0}
C.cVt.prototype={
$0(){var w=this.a
w.e=!0
w.f=null},
$S:0}
C.cVu.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.cVv.prototype={
$0(){var w=this.a
w.e=!1
w.f=this.b.a},
$S:0}
C.cVw.prototype={
$0(){var w=this.a
w.e=!1
w.f=y.y},
$S:0}
C.cVs.prototype={
$1(d){var w=this.a,v=w.a
return new C.Sd(v.c,C.jZ(v.d),this.b,w.gaLe(),null)},
$S:z+41}
C.cVy.prototype={
$1(d){return d.w},
$S:z+5}
C.cVz.prototype={
$0(){return A.dz(this.a)},
$S:0}
C.cVA.prototype={
$1(d){var w=this.a
return w.l(new C.cVx(w,d))},
$S:2}
C.cVx.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cVB.prototype={
$0(){return this.a.SV(!0)},
$S:0}
C.cVC.prototype={
$0(){return this.a.Zw(this.b)},
$S:0}
C.ddQ.prototype={
$0(){var w=this.a
w.e=!0
w.f=null},
$S:0}
C.ddR.prototype={
$0(){var w=this.a
w.d=this.b
w.e=!1},
$S:0}
C.ddS.prototype={
$0(){var w=this.a
w.e=!1
w.f=this.b.a},
$S:0}
C.ddT.prototype={
$0(){var w=this.a
w.e=!1
w.f=y.W},
$S:0}
C.ddU.prototype={
$0(){return A.dz(this.a)},
$S:0}
C.bnK.prototype={
$0(){return A.dz(this.a)},
$S:0}
C.bnF.prototype={
$0(){return A.dz(this.a)},
$S:0}
C.bLH.prototype={
$0(){return C.a4E(this.a,C.eub(D.R5,"C\xf3digo Penal"),"Resumos SQ3R - Codigo Penal - Artigos 1 a 5.pdf","resumos_sq3r_cp_pdf")},
$S:0}
C.bLG.prototype={
$1(d){return A.af(this.a,!1).al(A.bm(new C.bLF(d),null,x.H))},
$S:27}
C.bLF.prototype={
$1(d){return new C.Pk(D.R5[this.a-1],"C\xf3digo Penal",null)},
$S:z+42}
C.bLv.prototype={
$0(){return C.a4E(this.a,C.eua(D.PL,"C\xf3digo Penal"),"Resumos Tabelas Comparativas - Codigo Penal - Artigos 1 a 5.pdf","resumos_comparativas_cp_pdf")},
$S:0}
C.bLu.prototype={
$1(d){return A.af(this.a,!1).al(A.bm(new C.bLt(d),null,x.H))},
$S:27}
C.bLt.prototype={
$1(d){return new C.Ph(D.PL[this.a-1],"C\xf3digo Penal",null)},
$S:z+43}
C.cMa.prototype={
$0(){return this.b.y.$1(this.a.a)},
$S:0}
C.bnL.prototype={
$0(){var w=this.a,v=w.c,u=A.a([v],x.B)
w=w.d
v=v.gec()
return C.a4E(this.b,C.eub(u,w),"Resumo SQ3R - "+w+" - "+v+".pdf","resumos_sq3r_cp_pdf")},
$S:0}
C.bnE.prototype={
$0(){var w=this.a,v=w.c,u=A.a([v],x.u)
w=w.d
v=v.gec()
return C.a4E(this.b,C.eua(u,w),"Resumo Tabelas Comparativas - "+w+" - "+v+".pdf","resumos_comparativas_cp_pdf")},
$S:0}
C.bnD.prototype={
$4$cabecalho$corTexto$fundo(d,e,f,g){var w=null,v=e?14:13.5
return A.u(w,A.d(d,w,w,w,w,w,A.ad(w,w,f==null?B.a5:f,w,w,w,w,w,w,w,w,v,w,w,B.q,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,g,w,w,w,w,w,w,B.bc,w,w,1/0)},
$1(d){return this.$4$cabecalho$corTexto$fundo(d,!1,null,null)},
$2$cabecalho(d,e){return this.$4$cabecalho$corTexto$fundo(d,e,null,null)},
$3$cabecalho$fundo(d,e,f){return this.$4$cabecalho$corTexto$fundo(d,e,null,f)},
$2$fundo(d,e){return this.$4$cabecalho$corTexto$fundo(d,!1,null,e)},
$S:1668}
C.cjR.prototype={
$0(){return A.dz(this.a)},
$S:0}
C.dYY.prototype={
$4$numerado(d,e,f,g){var w,v="0.93 0.99 1.00",u=this.a
u.kU(0,""+d+". "+e,12,!0,"0.08 0.37 0.45",v,16)
for(w=0;w<f.length;++w)u.kU(0,g?""+(w+1)+". "+f[w]:"- "+f[w],11,!1,"0.12 0.16 0.22",v,5)},
$3(d,e,f){return this.$4$numerado(d,e,f,!1)},
$S:1669}
C.dRy.prototype={
$1(d){return""+d+" 0 R"},
$S:32}
C.dRz.prototype={
$1(d){return this.a.E(0,B.fy.bL(d))},
$S:2}
C.bcD.prototype={
$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i,j){var w=null,v=d==null?B.f.j(0.28):d
return A.b5(w,!0,w,A.b3(!1,B.H,!0,w,A.aG(!1,w,!0,new A.aa(48,48,A.am(h,f,w,w,w,21),w),B.bb,!0,w,w,w,w,new A.z(e,x.O),w,w,w,w,w,w,i,w,w,w,w,w,w,w),B.h,g,12,w,w,new A.hz(0,new A.at(v,1,B.B,-1)),w,w,B.U),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,j,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,B.S,w)},
$6$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i){return this.$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(null,d,e,f,g,h,i)},
$S:1670}
C.bcE.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.a,o=p.c.f
if(o.length!==0){o=B.c.gdm(o).at
o.toString
w=o>320}else w=!1
o=w?1:0
v=w?B.G:Ah.anK
u=r.c
t=p.r
s=p.d
return A.b9(q,new A.dS(!w,A.qR(Bu.NW(A.w(A.a([u.$6$chave$corIcone$fundo$icone$onTap$rotulo(t+"-voltar-flutuante",B.f,Ah.Mf,Ah.a3V,new C.bcC(d),"Voltar"),B.Z,u.$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(s.j(0.45),t+"-pesquisar-flutuante",r.d,s,B.cW,p.e,"Pesquisar")],x.p),B.i,q,B.d,B.e,0,B.j),B.ax,Aa.dS,v),B.ac,Aa.dS,o),q),q,q,16,q,r.b,q)},
$S:182}
C.bcC.prototype={
$0(){return A.af(this.a,!1).dd()},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u,t=a._static_2
w(C,"evG","eDk",44)
v(C.akD.prototype,"gbPZ","SS",0)
var s
v(s=C.alt.prototype,"gbPW","Dl",0)
v(s,"gbfY","a_1",0)
v(s,"gbQ_","a4P",0)
u(s=C.aqp.prototype,"gbPM","bPN",7)
v(s,"gbm5","BX",0)
v(s,"gbtY","btZ",2)
u(s,"gaLb","bPX",25)
v(s,"gbdw","bdx",2)
v(s,"gbdu","bdv",2)
v(s,"gbHa","bHb",2)
v(s=C.aku.prototype,"gbM9","a3V",0)
v(s,"gbQ1","bQ2",2)
t(C,"evI","f2l",29)
v(C.apK.prototype,"gbQ3","Do",0)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.Q,[C.UL,C.TU,C.ab3,C.amB,C.CC,C.IW,C.IY,C.Ep,C.aeL,C.RW,C.Sd])
w(A.Z,[C.b0v,C.akD,C.alt,C.aVy,C.aqp,C.aRF,C.aRI,C.aku,C.aZt,C.b0m,C.apK])
w(A.c7,[C.cWJ,C.cWI,C.cWL,C.cWH,C.ccr,C.ccs,C.cnt,C.cnu,C.cnv,C.cs7,C.crW,C.crV,C.csn,C.cso,C.cs9,C.csa,C.csb,C.csf,C.csg,C.csh,C.csi,C.csd,C.cse,C.csc,C.cs4,C.csm,C.csk,C.csl,C.csj,C.csu,C.csq,C.cs_,C.crZ,C.cs0,C.crY,C.cs1,C.cEo,C.cEn,C.dDW,C.dDX,C.dEq,C.dEG,C.dDQ,C.dDR,C.dDT,C.dDi,C.dDj,C.dDk,C.dDm,C.dEc,C.dDK,C.dDL,C.dDM,C.dDN,C.dE6,C.dE7,C.dDG,C.dDA,C.dEp,C.dEm,C.dEn,C.dEo,C.dDq,C.dDs,C.dEd,C.dE4,C.dDI,C.dEf,C.dEh,C.dEA,C.dEw,C.dEi,C.dDP,C.dDY,C.dEs,C.dEB,C.dEF,C.dDZ,C.dWk,C.bLx,C.bLy,C.cke,C.ckf,C.ckd,C.ckg,C.ckc,C.ckb,C.bLA,C.bLB,C.ckP,C.ckQ,C.ckO,C.ckR,C.ckN,C.ckM,C.ckL,C.ckK,C.bLD,C.bLE,C.ckS,C.ckV,C.ckW,C.cl0,C.cl_,C.cl1,C.cl2,C.cl3,C.cl4,C.cl5,C.cMb,C.cMg,C.cMf,C.cMe,C.cMi,C.cMj,C.cMc,C.cVt,C.cVu,C.cVv,C.cVw,C.cVz,C.cVx,C.cVB,C.cVC,C.ddQ,C.ddR,C.ddS,C.ddT,C.ddU,C.bnK,C.bnF,C.bLH,C.bLv,C.cMa,C.bnL,C.bnE,C.cjR,C.bcC])
w(A.bA,[C.cWK,C.cnx,C.cnw,C.bgq,C.bm9,C.dTM,C.dVT,C.dVw,C.cs6,C.cs8,C.crX,C.csr,C.css,C.cst,C.csv,C.csx,C.csw,C.cs2,C.cs3,C.csy,C.csp,C.c_r,C.c_t,C.c_u,C.c_w,C.dEe,C.dDU,C.dDV,C.dE1,C.dE2,C.dE3,C.dE9,C.dEa,C.dEb,C.dE8,C.dE_,C.dE0,C.dDO,C.dDS,C.dDl,C.dE5,C.dDH,C.dDF,C.dDD,C.dDE,C.dDB,C.dDC,C.dDp,C.dDo,C.dDn,C.dDz,C.dDy,C.dDw,C.dDx,C.dDv,C.dDt,C.dDu,C.dDJ,C.dEz,C.dEx,C.dEy,C.dEl,C.dEg,C.dEt,C.dEr,C.dEC,C.dEE,C.dZJ,C.bLw,C.dYN,C.dYO,C.dYP,C.bLz,C.dYQ,C.dYR,C.dYS,C.bLC,C.ckY,C.ckT,C.ckU,C.ckZ,C.dYT,C.dYU,C.dYV,C.dQM,C.dQN,C.bJA,C.bJB,C.bJC,C.bJE,C.bJF,C.bJG,C.bP3,C.bP4,C.bP2,C.cMh,C.cMd,C.cVs,C.cVy,C.cVA,C.bLG,C.bLF,C.bLu,C.bLt,C.bnD,C.dYY,C.dRy,C.dRz,C.bcD])
w(A.S,[C.GP,C.a2j,C.a2k,C.aKr,C.aHX,C.aHY,C.aHZ,C.aBc,C.aBa,C.aI_,C.aHW,C.aZs,C.Pk,C.Ph,C.aRD,C.axj])
w(A.cn,[C.c6q,C.dTN,C.dVU,C.cs5,C.c_q,C.c_s,C.c_v,C.c_x,C.dEH,C.dEI,C.dDr,C.dEv,C.dEu,C.dEk,C.dEj,C.dED,C.dZK,C.ckX,C.bJD,C.bcE])
v(C.aRV,A.bx)
v(C.MM,A.eR)
w(A.T,[C.ln,C.acP,C.awi,C.bgp,C.K2,C.bm8,C.YV,C.J4,C.yX,C.DH,C.DI,C.q9,C.ud,C.ms,C.OZ,C.bP1,C.ck,C.DJ,C.jH,C.DG,C.akA])})()
A.bl(b.typeUniverse,JSON.parse('{"UL":{"Q":[],"h":[]},"a2j":{"S":[],"h":[]},"a2k":{"S":[],"h":[]},"TU":{"Q":[],"h":[]},"ab3":{"Q":[],"h":[]},"amB":{"Q":[],"h":[]},"b0v":{"Z":["UL"]},"GP":{"S":[],"h":[]},"aRV":{"bx":[],"aP":[]},"akD":{"Z":["TU"]},"J4":{"bD":[]},"alt":{"Z":["ab3"]},"aVy":{"Z":["amB"]},"aKr":{"S":[],"h":[]},"CC":{"Q":[],"h":[]},"aqp":{"Z":["CC"]},"IW":{"Q":[],"h":[]},"aHX":{"S":[],"h":[]},"aRF":{"Z":["IW"]},"IY":{"Q":[],"h":[]},"aHY":{"S":[],"h":[]},"aRI":{"Z":["IY"]},"Ep":{"Q":[],"h":[]},"aHZ":{"S":[],"h":[]},"aku":{"Z":["Ep"]},"aeL":{"Q":[],"h":[]},"RW":{"Q":[],"h":[]},"Sd":{"Q":[],"h":[]},"OZ":{"bD":[]},"aZt":{"Z":["aeL"]},"b0m":{"Z":["RW"]},"apK":{"Z":["Sd"]},"aBc":{"S":[],"h":[]},"aBa":{"S":[],"h":[]},"Pk":{"S":[],"h":[]},"Ph":{"S":[],"h":[]},"aI_":{"S":[],"h":[]},"aHW":{"S":[],"h":[]},"aZs":{"S":[],"h":[]},"aRD":{"S":[],"h":[]},"axj":{"S":[],"h":[]}}'))
var y={E:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",d:"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",s:"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ",w:"A lei excepcional ou tempor\xe1ria, embora decorrido o per\xedodo de sua dura\xe7\xe3o ou cessadas as circunst\xe2ncias que a determinaram, aplica-se ao fato praticado durante sua vig\xeancia.",X:"Achar que cessam todos os efeitos: s\xf3 os penais, os civis ficam.",o:"Achar que navio privado brasileiro \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar.",O:"Aplica-se a lei brasileira, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional, ao crime cometido no territ\xf3rio nacional. \xa7 1\xba: para os efeitos penais, consideram-se como extens\xe3o do territ\xf3rio nacional as embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica, ou a servi\xe7o do governo brasileiro onde quer que se encontrem, bem como as aeronaves e as embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, que se achem, respectivamente, no espa\xe7o a\xe9reo correspondente ou em alto-mar. \xa7 2\xba: \xe9 tamb\xe9m aplic\xe1vel a lei brasileira aos crimes praticados a bordo de aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada, achando-se aquelas em pouso no territ\xf3rio nacional ou em voo no espa\xe7o a\xe9reo correspondente, e estas em porto ou mar territorial do Brasil.",x:"BT /F1 8 Tf 0.42 0.45 0.50 rg 48 34 Td (Pagina ",I:"Considera-se praticado o crime no momento da a\xe7\xe3o ou omiss\xe3o, ainda que outro seja o momento do resultado.",G:"Crime permanente, como sequestro, se prolonga: enquanto durar a perman\xeancia, o crime est\xe1 sendo praticado.",C:"Lei de emerg\xeancia acaba, mas o fato do tempo dela continua punido.",Q:"Lei nova severa olha para frente, lei nova ben\xe9fica volta para ajudar.",D:"Na omiss\xe3o, o tempo \xe9 o momento em que a pessoa devia agir e n\xe3o agiu.",i:"Ningu\xe9m pode ser punido por fato que lei posterior deixa de considerar crime, cessando em virtude dela a execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria. Par\xe1grafo \xfanico: a lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores, ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado.",W:"N\xe3o foi poss\xedvel abrir este resumo agora. Confira a conex\xe3o e tente de novo.",y:"N\xe3o foi poss\xedvel consultar os resumos da Lei Seca agora. Confira a conex\xe3o e tente de novo.",Y:"N\xe3o foi poss\xedvel gerar agora. Tente novamente.",U:"N\xe3o h\xe1 crime sem lei anterior que o defina. N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.",l:"Primeiro a lei, depois o fato, s\xf3 ent\xe3o a puni\xe7\xe3o.",T:"Quem aplica a lei nova ben\xe9fica depois do tr\xe2nsito em julgado \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.",L:"Tempo do crime \xe9 o tempo da conduta, n\xe3o o do resultado.",V:"Teoria do resultado n\xe3o foi a adotada para o tempo do crime.",j:"Territ\xf3rio manda, bandeira p\xfablica acompanha, bandeira privada s\xf3 em alto-mar.",q:"artigo_id, lei_slug, numero_canonico, metodo, titulo, frase_guardar, pegadinhas, aplicavel, motivo_nao_aplicavel, conteudo, versao_padrao"}
var x=(function rtii(){var w=A.G
return{U:w("ln"),e_:w("ud"),gG:w("o<awi>"),x:w("o<ln>"),u:w("o<DG>"),i:w("o<DH>"),n:w("o<DI>"),F:w("o<ud>"),B:w("o<DJ>"),Y:w("o<E>"),gU:w("o<jm>"),dB:w("o<tl>"),eO:w("o<aV>"),C:w("o<ck>"),W:w("o<jH>"),_:w("o<N<+(c,p,C,c,c?,O)>>"),o:w("o<N<c>>"),v:w("o<U<c,c>>"),t:w("o<U<c,@>>"),l:w("o<q9>"),gr:w("o<dG>"),eJ:w("o<acP>"),ev:w("o<K2>"),aq:w("o<hr>"),eQ:w("o<+(U<c,@>,hU)>"),k:w("o<+(c,N<c>)>"),L:w("o<+(c,c)>"),gd:w("o<+(c,ey)>"),aX:w("o<+(N<+(c,p,C,c,c?,O)>,c,c)>"),gE:w("o<+(c,c,c?)>"),G:w("o<+(p,c,c)>"),R:w("o<+(c,p,C,c,c?,O)>"),a:w("o<yX>"),Q:w("o<hU>"),T:w("o<ms>"),s:w("o<c>"),V:w("o<ks>"),b:w("o<l8>"),ce:w("o<bn>"),p:w("o<h>"),r:w("o<qw>"),I:w("o<akA>"),f7:w("o<C>"),X:w("o<p>"),m:w("o<c?>"),dd:w("ck"),eP:w("N<ln>"),D:w("N<U<c,@>>"),Z:w("N<hU>"),fw:w("N<ms>"),j:w("N<@>"),P:w("U<c,@>"),f:w("U<@,@>"),e:w("ab<c,c>"),E:w("ab<p,c>"),bi:w("ab<U<c,@>,c>"),w:w("dc"),g6:w("YV"),aU:w("T"),dI:w("+(U<c,@>,hU)"),fz:w("+(c,c)"),bJ:w("+(ai,c,~()?,C)"),cz:w("op"),g:w("yX"),A:w("hU"),ak:w("ms"),N:w("c"),cm:w("l8"),dJ:w("aM<x>"),O:w("z<c>"),bV:w("W<ud>"),gz:w("W<+(c,c,c?)>"),b3:w("W<hU>"),J:w("W<c>"),an:w("W<c?>"),c:w("ea<hU>"),y:w("ea<c>"),q:w("fC"),cJ:w("C"),z:w("@"),S:w("p"),K:w("lO?"),bA:w("N<ms>?"),h:w("U<c,@>?"),d:w("hU?"),M:w("ms?"),cK:w("Ci?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aIq=new A.at(M.a_U,1,B.B,-1)
D.aIP=new A.br(B.A,P.oy,B.A,P.oy)
D.aJE=new A.aE(96,260,0,1/0)
D.aJT=new A.r(B.ao,null,null,null,null,null,B.af)
D.aL3=new A.r(B.y,null,P.tS,B.Kx,null,null,B.l)
D.aL8=new A.r(B.y,null,P.tS,AY.Kw,null,null,B.l)
D.aLG=new A.r(B.y,null,P.tS,null,null,null,B.l)
D.eoc=new A.H("Carregando o resumo do artigo...",null,B.hZ,null,null,null,null,null,null,null,null)
D.cBJ=w([AH.Lb,B.a7,D.eoc],x.p)
D.b0b=new A.eb(B.C,B.d,B.F,B.i,null,B.j,null,0,D.cBJ,null)
D.aRn=new A.cZ(B.v,null,null,D.b0b,null)
D.ne=new A.E(1,0.6392156862745098,0.9019607843137255,0.20784313725490197,B.p)
D.byF=new A.a7(AG.pg,22,D.ne,null,null,null)
D.dm7=new A.B(B.yf,D.byF,null)
D.Ca=new A.cZ(B.v,null,null,D.dm7,null)
D.YP=new A.i4(null,null,null,null,null,B.ao,null,null,null,null)
D.aTt=new A.E(1,0.2,0.16470588235294117,0.07058823529411765,B.p)
D.Z0=new A.E(1,0.615686274509804,0.09019607843137255,0.30196078431372547,B.p)
D.Ln=new A.E(1,0.22745098039215686,0.13333333333333333,0.1568627450980392,B.p)
D.aUl=new A.E(1,0.21176470588235294,0.3254901960784314,0.0784313725490196,B.p)
D.aUw=new A.E(0.1803921568627451,0.47843137254901963,0.07058823529411765,0.12549019607843137,B.p)
D.Zw=new A.E(1,0.30196078431372547,0.48627450980392156,0.058823529411764705,B.p)
D.aX7=new A.E(1,0.16470588235294117,0.22745098039215686,0.07058823529411765,B.p)
D.aXm=new A.E(1,0.08235294117647059,0.3686274509803922,0.4588235294117647,B.p)
D.a_y=new A.E(1,0.24705882352941178,0.3843137254901961,0.07058823529411765,B.p)
D.M3=new A.E(1,0.8,0.12156862745098039,0.23921568627450981,B.p)
D.aZb=new A.E(1,0.22745098039215686,0.11372549019607843,0.11372549019607843,B.p)
D.aZx=new A.E(1,0.47843137254901963,0.07058823529411765,0.12549019607843137,B.p)
D.a_N=new A.E(1,0.1411764705882353,0.18823529411764706,0.07058823529411765,B.p)
D.cof=w([B.K,B8.Cz],x.Y)
D.c4q=new A.aY(B.aQ,B.aY,B.O,D.cof,AV.a66,null)
D.aLa=new A.r(null,null,null,null,null,D.c4q,B.l)
D.b2D=new A.c9(D.aLa,B.aw,null,null)
D.b3V=new A.is(36,null,null,null,B.a0,null)
D.y8=new A.is(1,null,null,null,B.d0,null)
D.b6g=new A.P(13,9,13,9)
D.b7e=new A.P(16,48,16,48)
D.b9K=new C.OZ(y.W)
D.b9L=new C.OZ(y.y)
D.b9N=new I.td(4,null)
D.awH=new A.t(!0,B.f,null,null,null,null,16,B.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.et4=new A.H("Lei Seca, artigo por artigo",null,D.awH,null,null,null,null,null,null,null,null)
D.baE=new A.aN(1,B.P,D.et4,null)
D.ejZ=new A.H("C\xf3digo Penal, artigos 1 a 5",null,D.awH,null,null,null,null,null,null,null,null)
D.E_=new A.aN(1,B.P,D.ejZ,null)
D.bpu=new C.J4("Entre na sua conta para gerar este m\xe9todo.")
D.uV=new C.J4(y.Y)
D.bpv=new C.J4("Voc\xea atingiu o limite de gera\xe7\xe3o de hoje. Tente de novo amanh\xe3.")
D.bpw=new C.J4("A gera\xe7\xe3o de m\xe9todos \xe9 um recurso Premium.")
D.bry=new A.ai(61792,"MaterialIcons",!1)
D.bse=new A.ai(62559,"MaterialIcons",!1)
D.bsK=new A.ai(984518,"MaterialIcons",!1)
D.bul=new A.a7(B.aV,40,B.no,null,null,null)
D.bqB=new A.ai(58673,"MaterialIcons",!1)
D.bvs=new A.a7(D.bqB,18,null,null,null,null)
D.brw=new A.ai(61752,"MaterialIcons",!1)
D.bws=new A.a7(D.brw,20,B.f,null,null,null)
D.a4W=new A.a7(B.dt,19,D.M3,null,null,null)
D.bya=new A.a7(B.c2,20,AB.ht,null,null,null)
D.pr=new A.a7(Bs.v9,16,null,null,null,null)
D.btf=new A.a7(B.cW,null,D.ne,null,null,null)
D.bCb=new A.he(null,null,null,null,null,null,null,null,null,null,null,"Artigo ou tema, por exemplo 5 ou tempo",null,Ae.lO,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,D.btf,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.dCU=new A.X("Direito Constitucional","Direitos fundamentais, controle de constitucionalidade e poderes")
D.dBN=new A.X("Direito Penal","Teoria do crime, tipicidade, penas e crimes em esp\xe9cie")
D.dBU=new A.X("Direito Administrativo","Atos, licita\xe7\xf5es, improbidade administrativa e agentes p\xfablicos")
D.dAe=new A.X("Direito Processual Penal","Inqu\xe9rito policial, provas, recursos e pris\xe3o")
D.dCE=new A.X("Direito Civil","Parte geral, obriga\xe7\xf5es, contratos, responsabilidade e fam\xedlia")
D.dBL=new A.X("Direito Processual Civil","Peti\xe7\xe3o inicial, tutela provis\xf3ria, recursos e execu\xe7\xe3o")
D.dGK=new A.X("Direito Tribut\xe1rio","Sistema tribut\xe1rio, compet\xeancia, imunidades e CTN")
D.dAo=new A.X("Direito do Trabalho","CLT, jornada, remunera\xe7\xe3o, estabilidade e rescis\xe3o")
D.c5f=w([D.dCU,D.dBN,D.dBU,D.dAe,D.dCE,D.dBL,D.dGK,D.dAo],x.L)
D.c4W=new C.jH("Frase do artigo","N\xe3o h\xe1 crime sem lei anterior que o defina.","N\xe3o h\xe1 pena sem pr\xe9via comina\xe7\xe3o legal.")
D.c4Z=new C.jH("O que a lei precisa fazer antes","Definir a conduta como crime.","Prever a pena daquele crime.")
D.c4P=new C.jH("Se faltar","N\xe3o h\xe1 crime para punir.","N\xe3o h\xe1 pena para aplicar.")
D.c51=new C.jH("Nome da prote\xe7\xe3o","Legalidade e anterioridade da conduta.","Legalidade e anterioridade da san\xe7\xe3o.")
D.c4N=new C.jH("Quem pode criar","S\xf3 lei do Congresso, nunca decreto, portaria ou medida provis\xf3ria.","S\xf3 lei do Congresso, com a pena cominada antes do fato.")
D.cdp=w([D.c4W,D.c4Z,D.c4P,D.c51,D.c4N],x.W)
D.cVz=w(["Achar que basta existir lei: precisa ser anterior e trazer a pena.","Trocar crime por pena na segunda frase.","Esquecer que lei ben\xe9fica posterior retroage pelo artigo 2."],x.s)
D.aEZ=new C.DG(1,"Anterioridade da lei penal (legalidade)",y.U,"Crime","Pena",D.cdp,"As duas frases s\xe3o duas travas: a primeira impede inventar crime depois do fato, a segunda impede inventar ou agravar pena sem previs\xe3o anterior. Analogia s\xf3 vale para favorecer.",D.cVz,y.l,null)
D.c4K=new C.jH("O que a lei nova faz","Deixa de considerar o fato crime.","Mant\xe9m o crime, mas favorece de qualquer modo.")
D.c50=new C.jH("Efeito na pena","Cessa a execu\xe7\xe3o da pena.","Melhora a situa\xe7\xe3o, como pena menor ou novo benef\xedcio.")
D.c4I=new C.jH("Efeitos da condena\xe7\xe3o","Cessam os efeitos penais, os civis continuam.","Aplica-se ao fato anterior, mesmo ap\xf3s o tr\xe2nsito em julgado.")
D.c4G=new C.jH("Onde est\xe1 no artigo","Caput.","Par\xe1grafo \xfanico.")
D.c4M=new C.jH("E a lei severa","N\xe3o \xe9 abolitio, porque n\xe3o descriminaliza.","N\xe3o retroage nunca, vale a lei do tempo do fato.")
D.cmQ=w([D.c4K,D.c50,D.c4I,D.c4G,D.c4M],x.W)
D.cYp=w(["Senten\xe7a definitiva n\xe3o impede a lei ben\xe9fica.","Na abolitio s\xf3 cessam os efeitos penais, os civis ficam.","N\xe3o confundir deixar de ser crime com continuar crime e s\xf3 melhorar."],x.s)
D.aEX=new C.DG(2,"Lei penal no tempo",y.i,"Abolitio criminis","Lei ben\xe9fica",D.cmQ,"Descriminalizar apaga os efeitos penais. Favorecer volta no tempo e alcan\xe7a at\xe9 senten\xe7a definitiva. Piorar n\xe3o volta nunca.",D.cYp,y.Q,null)
D.c4V=new C.jH("Como nasce","Com prazo de dura\xe7\xe3o marcado na pr\xf3pria lei.","Para uma situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia.")
D.c4S=new C.jH("Quando acaba","Na data prevista.","Quando cessam as circunst\xe2ncias que a determinaram.")
D.c4H=new C.jH("Fato durante a vig\xeancia","Continua punido depois do prazo, pela ultratividade.","Continua punido depois da emerg\xeancia, pela ultratividade.")
D.c4U=new C.jH("Fim da lei \xe9 abolitio","N\xe3o, o artigo 3 manda aplicar a lei do tempo do fato.","N\xe3o, pelo mesmo motivo.")
D.c4O=new C.jH("N\xe3o confundir com","Lei comum sem prazo.","Lei especial, que trata de mat\xe9ria espec\xedfica.")
D.cs4=w([D.c4V,D.c4S,D.c4H,D.c4U,D.c4O],x.W)
D.cUb=w(["Fim da lei tempor\xe1ria n\xe3o \xe9 abolitio criminis.","Excepcional \xe9 situa\xe7\xe3o anormal, especial \xe9 mat\xe9ria espec\xedfica.","Ultratividade vale para as duas, n\xe3o s\xf3 para a tempor\xe1ria."],x.s)
D.aEW=new C.DG(3,"Lei excepcional ou tempor\xe1ria",y.w,"Lei tempor\xe1ria","Lei excepcional",D.cs4,"Muda o motivo de nascer e de acabar, mas o efeito \xe9 igual: quem praticou o fato durante a vig\xeancia responde por aquela lei mesmo depois do fim.",D.cUb,y.C,null)
D.c4X=new C.jH("\xc9 o tempo do crime","Sim, teoria da atividade.","N\xe3o, ainda que aconte\xe7a em outro momento.")
D.c4J=new C.jH("Exemplo do disparo","Disparo em dezembro marca o tempo do crime.","Morte em janeiro n\xe3o muda o tempo do crime.")
D.c4L=new C.jH("Lei aplic\xe1vel","A do momento da conduta, se a nova for mais severa.","Lei nova severa do resultado n\xe3o alcan\xe7a a conduta.")
D.c4T=new C.jH("Maioridade penal","Conta no momento da conduta.","N\xe3o conta no momento do resultado.")
D.c4R=new C.jH("Crime permanente","A conduta se prolonga enquanto durar a perman\xeancia.","O resultado acompanha a perman\xeancia, sem virar o rel\xf3gio da regra geral.")
D.c7y=w([D.c4X,D.c4J,D.c4L,D.c4T,D.c4R],x.W)
D.ceC=w([y.V,"Artigo 4 \xe9 tempo e atividade, artigo 6 \xe9 lugar e ubiquidade.","Na omiss\xe3o, o tempo \xe9 quando devia agir e n\xe3o agiu."],x.s)
D.aEY=new C.DG(4,"Tempo do crime",y.I,"A\xe7\xe3o ou omiss\xe3o","Resultado",D.c7y,"O rel\xf3gio do artigo 4 marca a conduta. Resultado posterior importa para consuma\xe7\xe3o e prova, mas n\xe3o desloca o tempo do crime. Lugar do crime \xe9 outro artigo, o 6, com a teoria da ubiquidade.",D.ceC,y.L,null)
D.c4Q=new C.jH("\xc9 extens\xe3o do territ\xf3rio","Onde quer que se encontre.","S\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente.")
D.c4F=new C.jH("Em porto estrangeiro","Continua extens\xe3o do territ\xf3rio brasileiro.","Em regra vale a lei daquele pa\xeds.")
D.c4Y=new C.jH("Em alto-mar","Lei brasileira.","Lei brasileira.")
D.c4E=new C.jH("A servi\xe7o do governo","Entra na regra da p\xfablica, extens\xe3o onde estiver.","Se for mercante ou privada sem servi\xe7o do governo, vale a regra limitada.")
D.c5_=new C.jH("E a estrangeira privada aqui","N\xe3o \xe9 este lado da tabela: pelo \xa7 2\xba, em pouso, voo, porto ou mar territorial do Brasil, cai na lei brasileira.","Mesma regra do \xa7 2\xba para a estrangeira privada que est\xe1 aqui dentro.")
D.cWO=w([D.c4Q,D.c4F,D.c4Y,D.c4E,D.c5_],x.W)
D.cVD=w(["Embaixada estrangeira \xe9 territ\xf3rio brasileiro inviol\xe1vel, n\xe3o territ\xf3rio do outro pa\xeds.","Navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar, s\xf3 em alto-mar.","Mar territorial de 12 milhas n\xe3o se confunde com zona econ\xf4mica exclusiva."],x.s)
D.aEV=new C.DG(5,"Territorialidade",y.O,"Brasileira p\xfablica","Brasileira privada",D.cWO,"Territ\xf3rio nacional manda pela lei brasileira. A bandeira p\xfablica leva o territ\xf3rio junto para qualquer lugar, a privada brasileira s\xf3 em alto-mar, e a estrangeira privada que est\xe1 aqui dentro tamb\xe9m cai na lei brasileira pelo par\xe1grafo 2\xba.",D.cVD,y.j,null)
D.PL=w([D.aEZ,D.aEX,D.aEW,D.aEY,D.aEV],x.u)
D.c6P=w(["S\xfamulas Vinculantes","STF","STJ","TST","TSE","STM"],x.s)
D.c7X=w(["conceituais","cornell","feynman","sq3r","comparativas","fluxograma","mapas","palacio"],x.s)
D.c8E=w(["imagem_url","imagem","cena_url","personagem_url"],x.s)
D.c9V=w(["primeira_coluna","coluna_a","primeiro_lado","lado_a"],x.s)
D.cc_=w(["palacio","cenario","descricao","ideia_central"],x.s)
D.du3=new C.q9("J\xe1 existia lei definindo esse fato como crime antes dele acontecer?","Segue para a pena","Para aqui",null,"N\xc3O H\xc1 CRIME. Sem lei anterior definindo, ningu\xe9m pode ser punido por esse fato. \xc9 a primeira frase do artigo 1\xba.")
D.du4=new C.q9("Essa lei anterior j\xe1 previa a pena para esse crime?","Pode punir","Para aqui","PODE PUNIR. Lei anterior definiu o crime e j\xe1 cominou a pena. Legalidade cumprida, respeitados os demais requisitos do caso.","N\xc3O H\xc1 PENA. Crime definido sem pena previamente cominada n\xe3o pode ser punido. \xc9 a segunda frase do artigo 1\xba.")
D.cYF=w([D.du3,D.du4],x.l)
D.cbe=w(["Achar que basta existir lei: ela precisa ser anterior ao fato e j\xe1 trazer a pena.","Decreto, portaria e medida provis\xf3ria n\xe3o criam crime: lei aqui \xe9 lei do Congresso.","Analogia para punir \xe9 proibida: s\xf3 vale para favorecer a pessoa."],x.s)
D.aF9=new C.ud(1,"Anterioridade da lei penal (legalidade)",D.cYF,"Conduta praticada hoje s\xf3 vira crime por lei de amanh\xe3: na primeira pergunta a resposta \xe9 N\xc3O, o fluxo para e n\xe3o h\xe1 crime para quem agiu hoje. A lei nova s\xf3 alcan\xe7a fatos de amanh\xe3 em diante, salvo se favorecer, que \xe9 o artigo 2\xba.",D.cbe,y.l,null)
D.duc=new C.q9("A lei nova deixou de considerar o fato crime?","Abolitio criminis","Segue","ABOLITIO CRIMINIS. Ningu\xe9m pode ser punido, cessam a execu\xe7\xe3o e os efeitos penais da condena\xe7\xe3o. Os efeitos civis, como indenizar a v\xedtima, continuam.",null)
D.du9=new C.q9("A lei nova, de qualquer modo, favorece o agente?","Retroage","N\xe3o retroage","LEI BEN\xc9FICA RETROAGE. Aplica-se aos fatos anteriores, ainda que j\xe1 decididos por senten\xe7a transitada em julgado. Quem aplica depois do tr\xe2nsito \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.","LEI SEVERA N\xc3O RETROAGE. Vale a lei do tempo do fato. A lei nova mais dura s\xf3 alcan\xe7a fatos praticados depois dela.")
D.cjP=w([D.duc,D.du9],x.l)
D.cKW=w(["Senten\xe7a definitiva n\xe3o impede a lei ben\xe9fica: o par\xe1grafo \xfanico manda aplicar.","Na abolitio cessam s\xf3 os efeitos penais, os civis permanecem.","N\xe3o confundir abolitio criminis, deixa de ser crime, com lei ben\xe9fica, continua crime s\xf3 melhora."],x.s)
D.aFc=new C.ud(2,"Lei penal no tempo",D.cjP,"Condenado a 4 anos com senten\xe7a definitiva, lei nova reduz a pena para 2 anos: primeira pergunta N\xc3O, segunda SIM, o benef\xedcio volta e alcan\xe7a o condenado. Se a lei nova descriminalizasse, parava j\xe1 na primeira pergunta.",D.cKW,y.Q,null)
D.du8=new C.q9("O fato foi praticado durante a vig\xeancia dessa lei?","Segue","Regra geral",null,"FORA DO ARTIGO 3\xba. Fato fora do per\xedodo especial segue a regra geral dos artigos 1\xba e 2\xba, lei do tempo do fato e benef\xedcio retroagindo.")
D.dub=new C.q9("O per\xedodo acabou ou a circunst\xe2ncia excepcional cessou?","Ultratividade","Vig\xeancia normal","ULTRATIVIDADE. Mesmo com o per\xedodo decorrido ou a circunst\xe2ncia cessada, a lei excepcional ou tempor\xe1ria continua se aplicando ao fato do tempo dela. Esperar o prazo passar n\xe3o apaga a puni\xe7\xe3o.","APLICA\xc7\xc3O NORMAL. A lei especial ainda est\xe1 vigente, ent\xe3o ela se aplica ao fato como qualquer lei em vigor.")
D.cyG=w([D.du8,D.dub],x.l)
D.cn3=w(["Fim da lei tempor\xe1ria n\xe3o \xe9 abolitio criminis: o artigo 3\xba manda o contr\xe1rio.","Lei tempor\xe1ria tem prazo na pr\xf3pria lei, excepcional dura enquanto durar a situa\xe7\xe3o anormal.","N\xe3o confundir lei excepcional, situa\xe7\xe3o anormal, com lei especial, mat\xe9ria espec\xedfica."],x.s)
D.aFb=new C.ud(3,"Lei excepcional ou tempor\xe1ria",D.cyG,"Lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Furto no evento, processo terminando meses depois: primeira SIM, segunda SIM, vale a lei do evento pela ultratividade.",D.cn3,y.C,null)
D.du7=new C.q9("O resultado aconteceu em momento diferente da a\xe7\xe3o ou omiss\xe3o?","Vale a conduta","Mesmo momento",null,"TEMPO \xdaNICO. A\xe7\xe3o e resultado no mesmo momento, esse \xe9 o tempo do crime, sem conflito para resolver.")
D.dua=new C.q9("\xc9 crime permanente, que se prolonga no tempo, como sequestro?","Enquanto durar","Momento da conduta","ENQUANTO DURAR A PERMAN\xcaNCIA o crime est\xe1 sendo praticado. Lei nova durante a perman\xeancia pode se aplicar, porque a conduta continua.","TEMPO DA A\xc7\xc3O OU OMISS\xc3O. Teoria da atividade: vale o momento da conduta, ainda que o resultado venha depois. Lei aplic\xe1vel e maioridade se contam na conduta.")
D.cGA=w([D.du7,D.dua],x.l)
D.cJn=w([y.V,"Artigo 4\xba \xe9 tempo, teoria da atividade. Artigo 6\xba \xe9 lugar, teoria da ubiquidade.","Na omiss\xe3o, o tempo \xe9 quando a pessoa devia agir e n\xe3o agiu."],x.s)
D.aFd=new C.ud(4,"Tempo do crime",D.cGA,"Disparo em dezembro, morte em janeiro: resultado em momento diferente, n\xe3o \xe9 permanente, tempo do crime \xe9 dezembro. Lei nova mais severa de janeiro n\xe3o alcan\xe7a o disparo, e a idade penal se conta em dezembro.",D.cJn,y.L,null)
D.du2=new C.q9("Foi no territ\xf3rio nacional, solo, subsolo, mar territorial de 12 milhas ou espa\xe7o a\xe9reo?","Lei brasileira","Segue","LEI BRASILEIRA, caput do artigo 5\xba, sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional.",null)
D.du6=new C.q9("Foi a bordo de embarca\xe7\xe3o ou aeronave brasileira p\xfablica ou a servi\xe7o do governo?","Extens\xe3o do territ\xf3rio","Segue","LEI BRASILEIRA, \xa7 1\xba. Embarca\xe7\xe3o e aeronave p\xfablicas ou a servi\xe7o do governo s\xe3o extens\xe3o do territ\xf3rio nacional onde quer que se encontrem.",null)
D.du5=new C.q9("Foi a bordo de embarca\xe7\xe3o ou aeronave brasileira mercante ou privada em alto-mar ou no espa\xe7o a\xe9reo correspondente?","Extens\xe3o do territ\xf3rio","Segue","LEI BRASILEIRA, \xa7 1\xba. A privada brasileira s\xf3 \xe9 extens\xe3o do territ\xf3rio em alto-mar ou no espa\xe7o a\xe9reo correspondente.",null)
D.dud=new C.q9("Foi a bordo de aeronave ou embarca\xe7\xe3o estrangeira privada em pouso, voo, porto ou mar territorial do Brasil?","Lei brasileira","Fora do artigo 5\xba","LEI BRASILEIRA, \xa7 2\xba. Estrangeira privada que est\xe1 aqui dentro fica sujeita \xe0 lei brasileira.","FORA DO ARTIGO 5\xba. Em regra vale a lei do lugar do crime, e a lei brasileira s\xf3 entra se for caso de extraterritorialidade do artigo 7\xba.")
D.cD0=w([D.du2,D.du6,D.du5,D.dud],x.l)
D.cQf=w(["Embaixada estrangeira n\xe3o \xe9 territ\xf3rio do outro pa\xeds: \xe9 brasileiro inviol\xe1vel, quem protege \xe9 a imunidade da pessoa.","Navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar. O p\xfablico \xe9 onde estiver.","Mar territorial \xe9 12 milhas: zona econ\xf4mica exclusiva n\xe3o \xe9 territ\xf3rio penal."],x.s)
D.aFa=new C.ud(5,"Territorialidade",D.cD0,"Furto em navio mercante brasileiro em alto-mar: N\xc3O, N\xc3O, SIM, lei brasileira pelo \xa7 1\xba. O mesmo furto com o navio atracado em porto estrangeiro: N\xc3O em tudo, fora do artigo 5\xba. Furto em navio estrangeiro privado em porto brasileiro: SIM na \xfaltima, \xa7 2\xba.",D.cQf,y.j,null)
D.PX=w([D.aF9,D.aFc,D.aFb,D.aFd,D.aFa],x.F)
D.ch5=w(["anotacoes","notas","conteudo_principal","explicacao"],x.s)
D.z8=w(["frase_guardar","frase_para_guardar","frase"],x.s)
D.cla=w(["explorar","survey","visao_geral","exploracao"],x.s)
D.caf=w(["O que precisa existir antes do fato?","Crime e pena s\xe3o a mesma exig\xeancia?","Juiz pode criar crime por analogia?","Medida provis\xf3ria pode criar crime?","Qual \xe9 a pegadinha cl\xe1ssica?"],x.s)
D.cok=w(["Dois princ\xedpios em um artigo: legalidade (s\xf3 lei define crime) e anterioridade (a lei precisa ser anterior ao fato).","Primeira frase protege a conduta: sem lei anterior definindo, n\xe3o h\xe1 crime.","Segunda frase protege a pena: sem comina\xe7\xe3o legal pr\xe9via, n\xe3o h\xe1 pena. N\xe3o basta o crime existir, a pena tamb\xe9m precisa estar prevista antes.","Lei aqui \xe9 lei em sentido estrito, aprovada pelo Congresso. Decreto, portaria e medida provis\xf3ria n\xe3o criam crime nem pena.","Analogia em preju\xedzo do r\xe9u \xe9 proibida. Analogia em favor do r\xe9u \xe9 admitida.","A lei precisa ser certa e clara: tipo penal vago demais fere a legalidade.","Base constitucional: Constitui\xe7\xe3o Federal, art. 5\xba, XXXIX, com a mesma reda\xe7\xe3o.","Exemplo: conduta praticada hoje s\xf3 \xe9 crime se j\xe1 havia lei definindo esse crime antes de hoje. Lei criada amanh\xe3 n\xe3o volta para punir o fato de hoje, salvo se favorecer, que \xe9 o artigo 2."],x.s)
D.cej=w(["Confundir anterioridade com irretroatividade absoluta: lei posterior ben\xe9fica retroage, artigo 2.","Achar que basta existir lei: ela precisa ser anterior e prever a pena.","Trocar crime por pena na segunda frase."],x.s)
D.aF0=new C.DH(1,"Anterioridade da lei penal (legalidade)",y.U,D.caf,D.cok,D.cej,"Sem lei anterior definindo o crime e cominando a pena, ningu\xe9m pode ser punido. \xc9 a trava de seguran\xe7a do Direito Penal contra puni\xe7\xe3o surpresa.",y.l,null)
D.cah=w(["O que \xe9 abolitio criminis?","Lei nova mais ben\xe9fica volta no tempo?","E se j\xe1 houve tr\xe2nsito em julgado?","Lei nova mais severa pode retroagir?","Efeitos civis tamb\xe9m cessam?"],x.s)
D.ceY=w(["Caput trata da abolitio criminis: lei posterior deixa de considerar o fato crime. Cessa a execu\xe7\xe3o da pena e os efeitos penais da condena\xe7\xe3o.","Par\xe1grafo \xfanico trata da lei posterior mais ben\xe9fica, novatio legis in mellius: aplica-se aos fatos anteriores, mesmo com senten\xe7a transitada em julgado.","Lei posterior mais severa, novatio legis in pejus, nunca retroage. Vale a lei do tempo do fato, tempus regit actum.","A retroatividade ben\xe9fica alcan\xe7a qualquer favor: pena menor, novo benef\xedcio, causa de extin\xe7\xe3o, mudan\xe7a de regime.","Cessam os efeitos penais, n\xe3o os civis: a obriga\xe7\xe3o de indenizar a v\xedtima permanece.",y.T,"Exemplo: fato era crime com pena de 4 anos. Lei nova reduz para 2 anos ou descriminaliza. A pessoa condenada, mesmo com senten\xe7a definitiva, recebe o benef\xedcio."],x.s)
D.cll=w(["Dizer que tr\xe2nsito em julgado impede a lei ben\xe9fica: n\xe3o impede, o par\xe1grafo \xfanico diz o contr\xe1rio.","Confundir abolitio criminis (deixa de ser crime) com lei mais ben\xe9fica (continua crime, s\xf3 melhora).",y.X],x.s)
D.aF2=new C.DH(2,"Lei penal no tempo",y.i,D.cah,D.ceY,D.cll,"Lei penal nova s\xf3 volta no tempo para ajudar. Se descriminaliza, apaga os efeitos penais. Se apenas favorece, aplica-se mesmo ap\xf3s o tr\xe2nsito em julgado. Se piora, n\xe3o retroage nunca.",y.Q,null)
D.cyg=w(["Lei tempor\xe1ria tem prazo marcado?","E a lei excepcional, depende de qu\xea?","Acabou a vig\xeancia, o fato antigo escapa?","Isso fere a retroatividade ben\xe9fica?","Qual exemplo cl\xe1ssico cai em prova?"],x.s)
D.cw4=w(["Lei tempor\xe1ria nasce com data para acabar, escrita na pr\xf3pria lei. Lei excepcional nasce para uma situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia, e dura enquanto durar a circunst\xe2ncia.","Regra do artigo: o fato praticado durante a vig\xeancia continua punido mesmo depois que a lei acaba. \xc9 a ultratividade da lei excepcional ou tempor\xe1ria.","Sem essa regra, bastaria esperar a lei caducar para escapar da puni\xe7\xe3o, e a lei perderia a for\xe7a justamente no per\xedodo em que mais precisava valer.","N\xe3o \xe9 exce\xe7\xe3o \xe0 proibi\xe7\xe3o de retroagir para prejudicar: aplica-se a lei do tempo do fato, que \xe9 exatamente a lei excepcional ou tempor\xe1ria vigente na \xe9poca.","Tamb\xe9m n\xe3o \xe9 abolitio criminis do artigo 2: o fim do prazo n\xe3o significa que o Estado deixou de considerar o fato crime, s\xf3 que o per\xedodo especial terminou.","Exemplo: lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Quem furtou no evento responde por ela mesmo se o julgamento acontecer depois do evento."],x.s)
D.ccs=w(["Achar que, revogada ou expirada a lei tempor\xe1ria, vale a abolitio criminis: n\xe3o vale, o artigo 3 manda aplicar a lei da \xe9poca do fato.","Confundir lei excepcional com lei especial: especial \xe9 a que trata de mat\xe9ria espec\xedfica, excepcional \xe9 a feita para situa\xe7\xe3o anormal.","Dizer que a ultratividade s\xf3 vale para lei tempor\xe1ria: vale para as duas, excepcional e tempor\xe1ria."],x.s)
D.aF1=new C.DH(3,"Lei excepcional ou tempor\xe1ria",y.w,D.cyg,D.cw4,D.ccs,"Lei feita para um per\xedodo ou para uma emerg\xeancia continua valendo para os fatos daquele per\xedodo, mesmo depois de acabar. Quem praticou o fato durante a vig\xeancia n\xe3o escapa esperando o prazo passar.",y.C,null)
D.cep=w(["Crime se conta pela a\xe7\xe3o ou pelo resultado?","E se a v\xedtima morre dias depois?","Para que serve saber o tempo do crime?","Qual teoria o C\xf3digo adotou?","E no crime permanente, muda?"],x.s)
D.cF2=w(["O C\xf3digo adotou a teoria da atividade: o crime se considera praticado no momento da a\xe7\xe3o ou da omiss\xe3o, n\xe3o no momento do resultado.","Exemplo: disparo feito em dezembro, v\xedtima morre em janeiro. O tempo do crime \xe9 dezembro, quando houve a a\xe7\xe3o.","Saber o tempo do crime define qual lei se aplica, se o agente j\xe1 era maior de idade, se havia lei anterior e a contagem de prazos como a prescri\xe7\xe3o em alguns casos.","Se entre a a\xe7\xe3o e o resultado entrar lei nova mais severa, vale a lei do tempo da a\xe7\xe3o, porque \xe9 esse o tempo do crime. Lei nova ben\xe9fica continua retroagindo pelo artigo 2.",y.D,"Crime permanente, como sequestro, se prolonga no tempo: enquanto durar a perman\xeancia, o crime est\xe1 sendo praticado, e lei nova pode alcan\xe7ar o per\xedodo de vig\xeancia dela."],x.s)
D.cd5=w(["Usar o momento do resultado, teoria do resultado: o C\xf3digo n\xe3o adotou essa teoria para o tempo do crime.","Confundir tempo do crime, artigo 4, com lugar do crime, artigo 6, que usa outra teoria, a da ubiquidade.","Achar que maioridade se conta na morte da v\xedtima: conta no momento da a\xe7\xe3o."],x.s)
D.aF_=new C.DH(4,"Tempo do crime",y.I,D.cep,D.cF2,D.cd5,"O rel\xf3gio do crime marca a a\xe7\xe3o ou a omiss\xe3o, n\xe3o o resultado. \xc9 esse momento que decide a lei aplic\xe1vel e a idade penal do agente.",y.L,null)
D.cd8=w(["Crime no Brasil, lei de quem?","Navio brasileiro em alto-mar \xe9 territ\xf3rio?","E navio estrangeiro em porto brasileiro?","Embaixada \xe9 territ\xf3rio do outro pa\xeds?","Tratado internacional pode afastar a lei brasileira?"],x.s)
D.caP=w(["Regra geral, territorialidade: crime cometido no territ\xf3rio nacional se julga pela lei brasileira, respeitados tratados e regras de direito internacional.","Territ\xf3rio nacional \xe9 solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo acima deles. Zona econ\xf4mica exclusiva, al\xe9m das 12 milhas, n\xe3o \xe9 territ\xf3rio para esse fim.","Par\xe1grafo 1\xba, extens\xe3o do territ\xf3rio: embarca\xe7\xe3o e aeronave brasileiras p\xfablicas ou a servi\xe7o do governo s\xe3o territ\xf3rio brasileiro onde quer que estejam.","Par\xe1grafo 1\xba, segunda parte: embarca\xe7\xe3o e aeronave brasileiras mercantes ou privadas tamb\xe9m s\xe3o extens\xe3o, mas s\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente. Em porto estrangeiro, vale em regra a lei daquele pa\xeds.","Par\xe1grafo 2\xba, o caminho inverso: crime a bordo de aeronave estrangeira privada em pouso ou voo no Brasil, ou de embarca\xe7\xe3o estrangeira privada em porto ou mar territorial brasileiro, tamb\xe9m cai na lei brasileira.","Embaixada n\xe3o \xe9 territ\xf3rio estrangeiro: \xe9 territ\xf3rio brasileiro com inviolabilidade. O que protege o diplomata \xe9 a imunidade da pessoa, n\xe3o o ch\xe3o da embaixada.","Exemplo: furto dentro de navio mercante brasileiro em alto-mar, lei brasileira. O mesmo furto com o navio atracado em porto estrangeiro, em regra lei do porto."],x.s)
D.cCQ=w(["Dizer que embaixada estrangeira \xe9 territ\xf3rio do pa\xeds dela: n\xe3o \xe9, \xe9 inviol\xe1vel, mas continua territ\xf3rio brasileiro.","Achar que navio privado brasileiro \xe9 territ\xf3rio em qualquer lugar: s\xf3 em alto-mar, diferente do navio p\xfablico, que \xe9 extens\xe3o onde estiver.","Confundir mar territorial, 12 milhas, com zona econ\xf4mica exclusiva, que n\xe3o entra como territ\xf3rio penal."],x.s)
D.aF3=new C.DH(5,"Territorialidade",y.O,D.cd8,D.caP,D.cCQ,"Crime em territ\xf3rio brasileiro, lei brasileira. Navios e aeronaves do governo levam o territ\xf3rio junto para qualquer lugar, os privados brasileiros s\xf3 em alto-mar ou espa\xe7o a\xe9reo correspondente, e os estrangeiros privados caem na lei brasileira quando est\xe3o aqui.",y.j,null)
D.aaB=w([D.aF0,D.aF2,D.aF1,D.aF_,D.aF3],x.i)
D.cnN=w(["segunda_coluna","coluna_b","segundo_lado","lado_b"],x.s)
D.c6g=w(["Trava comum: achar que basta existir lei. N\xe3o basta, a lei precisa ser anterior ao fato e j\xe1 trazer a pena prevista.","Trava comum: confundir crime com pena. S\xe3o duas exig\xeancias separadas, uma em cada frase do artigo.","Trava comum: pensar que decreto, portaria ou medida provis\xf3ria criam crime. N\xe3o criam, lei aqui \xe9 lei aprovada pelo Congresso.","Trava comum: analogia. Usar lei parecida para punir \xe9 proibido. Analogia s\xf3 vale para favorecer a pessoa."],x.s)
D.coL=w(["Explique, sem olhar, por que a lei precisa vir antes do fato.","Qual \xe9 a diferen\xe7a entre a primeira e a segunda frase do artigo?","Por que medida provis\xf3ria n\xe3o pode criar crime?","Quando a analogia \xe9 permitida no Direito Penal?"],x.s)
D.caW=w(["Dizer que a lei posterior nunca alcan\xe7a fato antigo: alcan\xe7a se favorecer, artigo 2.","Trocar crime por pena na segunda frase.","Achar que lei vaga e confusa serve: a lei precisa ser certa e clara."],x.s)
D.aF8=new C.DI(1,"Anterioridade da lei penal (legalidade)",y.U,"Ningu\xe9m pode ser punido por uma regra que ainda n\xe3o existia. Antes de a pessoa fazer qualquer coisa, j\xe1 precisa existir uma lei dizendo duas coisas: aquilo \xe9 crime e a pena \xe9 esta. Sem aviso anterior, n\xe3o h\xe1 puni\xe7\xe3o.","\xc9 como o jogo que s\xf3 pode punir a falta que j\xe1 estava na regra antes da partida come\xe7ar. O juiz n\xe3o pode inventar uma falta nova no meio do jogo e expulsar o jogador por ela.","Hoje uma conduta n\xe3o \xe9 crime. Amanh\xe3 o Congresso cria uma lei tornando essa conduta crime. Quem fez a conduta hoje n\xe3o responde por ela, porque quando fez n\xe3o havia lei. A lei nova s\xf3 vale para fatos de amanh\xe3 em diante, salvo se favorecer, que \xe9 o artigo 2.",D.c6g,D.coL,D.caW,y.l,null)
D.cr8=w(["Trava comum: confundir abolitio criminis com lei mais ben\xe9fica. Na abolitio, deixa de ser crime. Na lei ben\xe9fica, continua crime, s\xf3 melhora a situa\xe7\xe3o.","Trava comum: achar que tr\xe2nsito em julgado trava tudo. N\xe3o trava, o par\xe1grafo \xfanico manda aplicar a lei ben\xe9fica mesmo assim.","Trava comum: pensar que cessam todos os efeitos. Cessam os penais, a obriga\xe7\xe3o de indenizar a v\xedtima continua.",y.T],x.s)
D.cap=w(["Explique a diferen\xe7a entre abolitio criminis e lei mais ben\xe9fica.","Por que a lei severa nova n\xe3o volta no tempo?","O que acontece com a indeniza\xe7\xe3o \xe0 v\xedtima quando o crime \xe9 abolido?","Quem aplica o benef\xedcio depois do tr\xe2nsito em julgado?"],x.s)
D.c8m=w(["Dizer que senten\xe7a definitiva impede a lei ben\xe9fica: n\xe3o impede.","Achar que cessam os efeitos civis junto com os penais: s\xf3 os penais cessam.","Confundir lei ben\xe9fica com abolitio criminis."],x.s)
D.aF4=new C.DI(2,"Lei penal no tempo",y.i,"Se a lei nova ajuda a pessoa, ela volta no tempo e ajuda quem j\xe1 fez o fato, mesmo quem j\xe1 foi condenado de forma definitiva. Se a lei nova piora, ela s\xf3 vale para o futuro. E se a lei nova diz que aquilo nem crime \xe9 mais, a puni\xe7\xe3o acaba.","\xc9 como a promo\xe7\xe3o da loja que vale tamb\xe9m para quem comprou ontem, mas o aumento de pre\xe7o de hoje n\xe3o pode ser cobrado de quem comprou ontem. Benef\xedcio volta, preju\xedzo n\xe3o.","Uma pessoa foi condenada a 4 anos e a senten\xe7a j\xe1 transitou em julgado. Depois, uma lei nova reduz a pena desse crime para 2 anos. Ela recebe o benef\xedcio mesmo assim. Se a lei nova descriminalizar a conduta, a execu\xe7\xe3o da pena e os efeitos penais cessam.",D.cr8,D.cap,D.c8m,y.Q,null)
D.cjN=w(["Trava comum: lei tempor\xe1ria tem prazo marcado na pr\xf3pria lei. Lei excepcional dura enquanto durar a situa\xe7\xe3o anormal.","Trava comum: achar que o fim da lei \xe9 abolitio criminis. N\xe3o \xe9, o Estado n\xe3o deixou de considerar o fato crime, s\xf3 o per\xedodo especial terminou.","Trava comum: pensar que isso fere a proibi\xe7\xe3o de retroagir para prejudicar. N\xe3o fere, aplica-se a lei do tempo do fato.","O nome t\xe9cnico \xe9 ultratividade: a lei continua produzindo efeito depois de acabar, para os fatos do tempo dela."],x.s)
D.cqn=w(["Qual \xe9 a diferen\xe7a entre lei tempor\xe1ria e lei excepcional?","Por que o fim do prazo n\xe3o apaga a puni\xe7\xe3o?","Isso \xe9 exce\xe7\xe3o ao artigo 2? Explique.","D\xea um exemplo seu de lei tempor\xe1ria."],x.s)
D.cfX=w(["Aplicar abolitio criminis quando a lei tempor\xe1ria expira: o artigo 3 manda o contr\xe1rio.","Confundir lei excepcional com lei especial: especial trata de mat\xe9ria espec\xedfica, excepcional nasce de situa\xe7\xe3o anormal.","Dizer que a ultratividade s\xf3 vale para lei tempor\xe1ria: vale para as duas."],x.s)
D.aF5=new C.DI(3,"Lei excepcional ou tempor\xe1ria",y.w,"Lei feita para um per\xedodo curto ou para uma emerg\xeancia continua valendo para quem praticou o fato naquele per\xedodo, mesmo depois que ela acaba. Ningu\xe9m escapa s\xf3 esperando o prazo passar.","\xc9 como a regra especial do campeonato: quem fez a falta durante o torneio responde pela regra do torneio, mesmo se o julgamento acontecer depois que o campeonato terminou.","Uma lei tempor\xe1ria pune com mais rigor furtos durante um grande evento. Quem furtou no evento responde por essa lei, ainda que o processo s\xf3 termine meses depois do evento. O mesmo vale para lei excepcional de guerra, calamidade ou epidemia.",D.cjN,D.cqn,D.cfX,y.C,null)
D.cst=w(["Trava comum: usar o momento do resultado. O C\xf3digo adotou a teoria da atividade, a\xe7\xe3o ou omiss\xe3o.","Trava comum: confundir tempo do crime, artigo 4, com lugar do crime, artigo 6, que usa a teoria da ubiquidade.",y.D,y.G],x.s)
D.cDs=w(["Explique a teoria da atividade com um exemplo seu.","Se a v\xedtima morre dias depois, qual lei se aplica?","A idade penal se conta na a\xe7\xe3o ou no resultado?","O que muda no crime permanente?"],x.s)
D.ccU=w(["Usar a teoria do resultado para o tempo do crime: n\xe3o foi a adotada.","Confundir artigo 4, tempo, com artigo 6, lugar do crime.","Contar a maioridade na morte da v\xedtima: conta na a\xe7\xe3o."],x.s)
D.aF7=new C.DI(4,"Tempo do crime",y.I,"O rel\xf3gio do crime marca a hora em que a pessoa agiu, ou deixou de agir quando devia, e n\xe3o a hora em que o resultado aconteceu. \xc9 a a\xe7\xe3o que conta para saber quando o crime foi praticado.","\xc9 como a foto do momento em que a pedra \xe9 atirada. O vidro pode quebrar um segundo depois, mas o ato aconteceu no arremesso, e \xe9 esse instante que a lei olha.","Disparo feito em dezembro, v\xedtima morre em janeiro. O tempo do crime \xe9 dezembro. Se entre dezembro e janeiro entrar lei nova mais severa, vale a lei de dezembro. A maioridade do agente tamb\xe9m se conta em dezembro, na a\xe7\xe3o.",D.cst,D.cDs,D.ccU,y.L,null)
D.cM1=w(["Trava comum: embaixada estrangeira n\xe3o \xe9 territ\xf3rio do outro pa\xeds. \xc9 territ\xf3rio brasileiro inviol\xe1vel, e quem protege o diplomata \xe9 a imunidade da pessoa.","Trava comum: territ\xf3rio \xe9 solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo. Zona econ\xf4mica exclusiva n\xe3o \xe9 territ\xf3rio penal.","Trava comum: navio privado brasileiro n\xe3o \xe9 territ\xf3rio em qualquer lugar, s\xf3 em alto-mar. O p\xfablico \xe9 extens\xe3o onde estiver.","Tratados e regras de direito internacional podem afastar a lei brasileira em casos previstos."],x.s)
D.c6r=w(["Explique a diferen\xe7a entre o par\xe1grafo 1\xba e o par\xe1grafo 2\xba.","Por que embaixada n\xe3o \xe9 territ\xf3rio estrangeiro?","Navio privado brasileiro em porto estrangeiro, lei de quem?","O que entra no territ\xf3rio nacional para o Direito Penal?"],x.s)
D.c5u=w(["Dizer que embaixada \xe9 territ\xf3rio do pa\xeds dela: \xe9 inviol\xe1vel, mas continua brasileira.",y.o,"Confundir mar territorial, 12 milhas, com zona econ\xf4mica exclusiva."],x.s)
D.aF6=new C.DI(5,"Territorialidade",y.O,"Crime cometido no Brasil se julga pela lei brasileira. Navio e avi\xe3o do governo brasileiro carregam um peda\xe7o do Brasil junto, onde estiverem. Navio e avi\xe3o privados brasileiros s\xf3 s\xe3o peda\xe7o do Brasil em alto-mar ou no espa\xe7o a\xe9reo correspondente. E crime em navio ou avi\xe3o estrangeiro privado que est\xe1 aqui tamb\xe9m cai na lei brasileira.","Pense no territ\xf3rio como a casa. Quem comete crime dentro da casa responde pela regra da casa. O carro oficial da casa leva a regra junto para qualquer lugar. O carro particular s\xf3 leva a regra quando est\xe1 na estrada de ningu\xe9m, o alto-mar. E o carro do vizinho estacionado na sua garagem fica sujeito \xe0 regra da sua casa.","Furto dentro de navio mercante brasileiro em alto-mar: lei brasileira. O mesmo furto com o navio atracado em porto estrangeiro: em regra, lei do porto. Furto em navio estrangeiro privado em porto brasileiro: lei brasileira, par\xe1grafo 2\xba.",D.cM1,D.c6r,D.c5u,y.j,null)
D.ab9=w([D.aF8,D.aF4,D.aF5,D.aF7,D.aF6],x.n)
D.dEG=new A.X("materias","Mat\xe9rias")
D.dAO=new A.X("lei-seca","Lei Seca")
D.dBJ=new A.X("sumulas","S\xfamulas")
D.cqs=w([D.dEG,D.dAO,D.dBJ],x.L)
D.cv1=w(["analogia","analogias"],x.s)
D.cw6=w(["blocos","secoes","topicos"],x.s)
D.cxC=w(["complemento","explicacao"],x.s)
D.cxO=w(["conclusao","sintese","resumo"],x.s)
D.cAD=w([],x.x)
D.cAE=w([],x.C)
D.FW=w([],x.a)
D.add=w([],x.Q)
D.cAF=w([],x.T)
D.adc=w([],x.b)
D.adM=w(["exemplo","exemplo_texto","caso"],x.s)
D.vB=w(["texto_lei","texto_artigo","artigo_texto","texto_integral"],x.s)
D.cEl=w(["comodos","lugares","estacoes","paradas","rota"],x.s)
D.cFf=w(["sintese","resumo_geral","resumo","ideia_central"],x.s)
D.cFD=w(["ideia_central","ideia","conceito"],x.s)
D.cFU=w(["inicio","comeco","fato"],x.s)
D.cGr=w(["ensine_de_volta","ensinar_de_volta","perguntas"],x.s)
D.cIx=w(["explique_simples","explicacao_simples","explicacao","ideia_central","conceito"],x.s)
D.cIE=w(["lacunas"],x.s)
D.cIF=w(["lacunas","onde_trava"],x.s)
D.cIL=w(["leitura","read","ler","anotacoes"],x.s)
D.cIN=w(["linhas","tabela","comparacao"],x.s)
D.cNk=w(["passos","decisoes","fluxo","etapas"],x.s)
D.cNw=w(["pegadinhas","armadilhas"],x.s)
D.cNz=w(["percurso","revisao"],x.s)
D.cNA=w(["perguntas"],x.s)
D.cNB=w(["perguntas","perguntas_revisao"],x.s)
D.cNC=w(["perguntas","question","questoes"],x.s)
D.aMM=new A.bu(0,B.am,B.a_7,B.iw,18)
D.R0=w([D.aMM],A.G("o<bu>"))
D.cPC=w(["ramos","galhos","topicos","secoes"],x.s)
D.cPJ=w(["recitar","recite","recitacao"],x.s)
D.cPM=w(["revisar","review","revisao"],x.s)
D.cSV=w(["termos"],x.s)
D.c_5=new C.ck("cf","Constitui\xe7\xe3o Federal de 1988","CF/88")
D.c_B=new C.ck("cp","C\xf3digo Penal","CP")
D.bZF=new C.ck("cc","C\xf3digo Civil","CC")
D.c_g=new C.ck("cpc","C\xf3digo de Processo Civil","CPC")
D.c0r=new C.ck("cpp","C\xf3digo de Processo Penal","CPP")
D.c0a=new C.ck("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN")
D.c0l=new C.ck("cdc","C\xf3digo de Defesa do Consumidor","CDC")
D.c_Y=new C.ck("clt","Consolida\xe7\xe3o das Leis do Trabalho","CLT")
D.c_w=new C.ck("ctb","C\xf3digo de Tr\xe2nsito Brasileiro","CTB")
D.c_u=new C.ck("ce","C\xf3digo Eleitoral","CE")
D.bZR=new C.ck("cpm","C\xf3digo Penal Militar","CPM")
D.c0A=new C.ck("cppm","C\xf3digo de Processo Penal Militar","CPPM")
D.c00=new C.ck("cflorestal","C\xf3digo Florestal","CF/2012")
D.c_o=new C.ck("ccom","C\xf3digo Comercial","CCom")
D.c_i=new C.ck("cba","C\xf3digo Brasileiro de Aeron\xe1utica","CBA")
D.c_C=new C.ck("ca","C\xf3digo de \xc1guas","CAgua")
D.c0y=new C.ck("cdm","C\xf3digo de Minas","CMin")
D.c0m=new C.ck("cbt","C\xf3digo Brasileiro de Telecomunica\xe7\xf5es","CTel")
D.c_F=new C.ck("estatuto-eca","Estatuto da Crian\xe7a e do Adolescente","ECA")
D.c_A=new C.ck("estatuto-idoso","Estatuto do Idoso","EI")
D.c0p=new C.ck("estatuto-pessoa-deficiencia","Estatuto da Pessoa com Defici\xeancia","PCD")
D.c_M=new C.ck("estatuto-igualdade-racial","Estatuto da Igualdade Racial","EIR")
D.c_l=new C.ck("estatuto-cidade","Estatuto da Cidade","EC")
D.bZE=new C.ck("estatuto-desarmamento","Estatuto do Desarmamento","ED")
D.c0u=new C.ck("estatuto-oab","Estatuto da OAB","EOAB")
D.c_4=new C.ck("estatuto-torcedor","Estatuto do Torcedor","ET")
D.bZJ=new C.ck("estatuto-juventude","Estatuto da Juventude","EJ")
D.c_V=new C.ck("estatuto-militares","Estatuto dos Militares","EM")
D.c_W=new C.ck("estatuto-indio","Estatuto do \xcdndio","EInd")
D.bZT=new C.ck("estatuto-terra","Estatuto da Terra","ETerra")
D.c__=new C.ck("estatuto-migracao","Estatuto da Migra\xe7\xe3o","EMig")
D.c_z=new C.ck("estatuto-refugiado","Estatuto do Refugiado","ERef")
D.c0v=new C.ck("estatuto-metropole","Estatuto da Metr\xf3pole","EMet")
D.bZM=new C.ck("emus","Estatuto dos Museus","EMus")
D.c_I=new C.ck("lc-simples-nacional","Estatuto Nacional da Microempresa","EME")
D.c07=new C.ck("estatuto-cancer","Estatuto da Pessoa com C\xe2ncer","EPC")
D.c0g=new C.ck("lei-lep","Lei de Execu\xe7\xe3o Penal","LEP")
D.bZG=new C.ck("lei-maria-penha","Lei Maria da Penha","LMP")
D.c0b=new C.ck("lei-drogas","Lei de Drogas","LD")
D.c0j=new C.ck("lei-organizacoes-criminosas","Lei de Organiza\xe7\xe3o Criminosa","LOC")
D.c_P=new C.ck("lei-abuso-autoridade","Lei de Abuso de Autoridade","LAA")
D.c_G=new C.ck("lei-interceptacao-telefonica","Lei de Intercepta\xe7\xe3o Telef\xf4nica","LIT")
D.c_k=new C.ck("lei-servidor","Estatuto dos Servidores Federais","L8112")
D.c_d=new C.ck("lei-improbidade","Lei de Improbidade Administrativa","LIA")
D.bZI=new C.ck("lei-licitacoes","Nova Lei de Licita\xe7\xf5es","NLL")
D.c_U=new C.ck("lei-mandado-seguranca","Lei do Mandado de Seguran\xe7a","LMS")
D.c_q=new C.ck("lei-acao-civil-publica","Lei da A\xe7\xe3o Civil P\xfablica","LACP")
D.c05=new C.ck("lje","Lei dos Juizados Especiais","LJE")
D.c0x=new C.ck("lei-lgpd","Lei Geral de Prote\xe7\xe3o de Dados","LGPD")
D.c_8=new C.ck("lei-marco-civil","Marco Civil da Internet","MCI")
D.c06=new C.ck("lei-falencia","Lei de Fal\xeancias e Recupera\xe7\xe3o","LF")
D.c02=new C.ck("lei-arbitragem","Lei de Arbitragem","LA")
D.c_D=new C.ck("lei-inquilinato","Lei do Inquilinato","LI")
D.bZz=new C.ck("lei-registros-publicos","Lei de Registros P\xfablicos","LRP")
D.c_X=new C.ck("lc-loman","Lei Org\xe2nica da Magistratura","LOMAN")
D.c_r=new C.ck("lei-antiterrorismo","Lei Antiterrorismo","LAT")
D.c_K=new C.ck("lei-lindb","Lei de Introdu\xe7\xe3o \xe0s Normas do Direito Brasileiro","LINDB")
D.c03=new C.ck("lei-crimes-hediondos","Lei de Crimes Hediondos","LCH")
D.c_t=new C.ck("lei-tortura","Lei de Tortura","LTort")
D.c0_=new C.ck("lei-crimes-ambientais","Lei de Crimes Ambientais","LCA")
D.c0n=new C.ck("lrac","Lei de Racismo","LRac")
D.c_S=new C.ck("lei-lavagem-dinheiro","Lei de Lavagem de Dinheiro","LLav")
D.bZQ=new C.ck("lei-processo-administrativo","Lei de Processo Administrativo Federal","LPAF")
D.c_e=new C.ck("lei-lrf","Lei de Responsabilidade Fiscal","LRF")
D.bZU=new C.ck("lei-acesso-informacao","Lei de Acesso \xe0 Informa\xe7\xe3o","LAI")
D.c0C=new C.ck("lei-acao-popular","Lei da A\xe7\xe3o Popular","LAP")
D.c_y=new C.ck("lei-contravencoes","Lei de Contraven\xe7\xf5es Penais","LCP")
D.c_h=new C.ck("ldb","Lei de Diretrizes e Bases da Educa\xe7\xe3o","LDB")
D.c0o=new C.ck("lomp","Lei Org\xe2nica do Minist\xe9rio P\xfablico","LOMP")
D.c_c=new C.ck("lei-sa","Lei das Sociedades por A\xe7\xf5es","LSA")
D.c0w=new C.ck("cpi","Lei de Propriedade Industrial","LPI")
D.c_N=new C.ck("lda","Lei de Direitos Autorais","LDA")
D.c_m=new C.ck("lei-anticorrupcao","Lei Anticorrup\xe7\xe3o Empresarial","LACE")
D.bZW=new C.ck("lei-concessoes","Lei de Concess\xf5es","LCon")
D.c_s=new C.ck("lei-ppp","Lei de PPPs","LPPP")
D.bZX=new C.ck("lei-habeas-data","Lei do Habeas Data","LHD")
D.c0h=new C.ck("lmi","Lei do Mandado de Injun\xe7\xe3o","LMI")
D.c0f=new C.ck("lpp","Lei dos Partidos Pol\xedticos","LPP")
D.c_n=new C.ck("lele","Lei das Elei\xe7\xf5es","LEle")
D.c_7=new C.ck("lei-ficha-limpa","Lei da Ficha Limpa","LFL")
D.c_Q=new C.ck("lei-crimes-financeiro","Lei de Crimes contra o Sistema Financeiro","LCSF")
D.bZB=new C.ck("lpt","Lei de Prote\xe7\xe3o de Testemunhas","LPT")
D.c_0=new C.ck("lpsu","Lei de Parcelamento do Solo Urbano","LPSU")
D.c_v=new C.ck("lalp","Lei de Aliena\xe7\xe3o Parental","LAlP")
D.c_x=new C.ck("lalim","Lei de Alimentos","LAlim")
D.bZH=new C.ck("lcade","Lei do CADE / Antitruste","LCADE")
D.c_R=new C.ck("lsus","Lei do SUS","LSUS")
D.c_6=new C.ck("lbio","Lei de Biosseguran\xe7a","LBio")
D.c0t=new C.ck("lci","Lei de Crimes Inform\xe1ticos","LCI")
D.bZS=new C.ck("lc-inelegibilidades","Lei de Inelegibilidades","LIne")
D.bZK=new C.ck("lotcu","Lei Org\xe2nica do TCU","LOTCU")
D.c0e=new C.ck("lle","Lei de Liberdade Econ\xf4mica","LLE")
D.c_O=new C.ck("decreto-etica","C\xf3digo de \xc9tica do Servidor P\xfablico","CES")
D.c0s=new C.ck("lmls","Marco Legal das Startups","LMLS")
D.c_Z=new C.ck("lrt","Reforma Tribut\xe1ria","LRT")
D.c04=new C.ck("lei-desapropriacao","Lei de Desapropria\xe7\xe3o","LDES")
D.bZP=new C.ck("lei-identificacao-criminal","Lei de Identifica\xe7\xe3o Criminal","LIC")
D.c_H=new C.ck("lei-adpf","Lei da ADPF","ADPF")
D.bZZ=new C.ck("lei-adi-adc","Lei da ADI e ADC","ADI/ADC")
D.c0d=new C.ck("lei-juizados-fazenda","Juizados Especiais da Fazenda P\xfablica","JEFP")
D.bZO=new C.ck("lei-juizados-federais","Juizados Especiais Federais","JEF")
D.c_J=new C.ck("lei-crimes-responsabilidade","Crimes de Responsabilidade","LCR")
D.c0q=new C.ck("lei-crimes-tributario","Crimes contra a Ordem Tribut\xe1ria","LCOT")
D.bZN=new C.ck("lei-defensoria","Lei Org\xe2nica da Defensoria P\xfablica","LODP")
D.c_L=new C.ck("lei-governo-digital","Lei do Governo Digital","LGD")
D.c_b=new C.ck("lei-residuos-solidos","Pol\xedtica Nacional de Res\xedduos S\xf3lidos","PNRS")
D.c_3=new C.ck("lei-superendividamento","Lei do Superendividamento","LSUPER")
D.c_E=new C.ck("lei-greve","Lei de Greve","LGREV")
D.c_T=new C.ck("lei-prisao-temporaria","Lei de Pris\xe3o Tempor\xe1ria","LPTEMP")
D.bZL=new C.ck("lei-pacote-anticrime","Pacote Anticrime","PAC")
D.c0z=new C.ck("lei-meio-ambiente","Pol\xedtica Nacional do Meio Ambiente","PNMA")
D.c_2=new C.ck("lei-recursos-hidricos","Pol\xedtica Nacional de Recursos H\xeddricos","PNRH")
D.c_a=new C.ck("lei-mediacao","Lei de Media\xe7\xe3o","LMED")
D.c01=new C.ck("lei-execucao-fiscal","Lei de Execu\xe7\xe3o Fiscal","LEF")
D.c_p=new C.ck("lei-henry-borel","Lei Henry Borel","LHB")
D.c0k=new C.ck("lei-escuta-protegida","Lei da Escuta Protegida","LEPPROT")
D.bZA=new C.ck("lei-sinase","SINASE","SINASE")
D.c_f=new C.ck("lei-oscip","Lei das OSCIP","LOSCIP")
D.c0B=new C.ck("lei-beneficios","Lei de Benef\xedcios da Previd\xeancia","LBPS")
D.c08=new C.ck("lei-custeio","Lei do Custeio da Seguridade Social","LCSS")
D.bZC=new C.ck("complementar","Lei da Previd\xeancia Complementar","LPC")
D.bZV=new C.ck("loas","Lei Org\xe2nica da Assist\xeancia Social","LOAS")
D.c_1=new C.ck("codigo-etica-oab-2015","C\xf3digo de \xc9tica e Disciplina da OAB","CED/2015")
D.c0c=new C.ck("regulamento-geral-oab","Regulamento Geral da OAB","RG/OAB")
D.c_j=new C.ck("provimento-205-2021-oab","Marketing e Publicidade na Internet","PROV. 205/21")
D.c09=new C.ck("provimento-188-2018-oab","Investiga\xe7\xe3o Defensiva do Advogado","PROV. 188/18")
D.c_9=new C.ck("provimento-112-2006-oab","Sociedades de Advogados","PROV. 112/06")
D.bZY=new C.ck("provimento-144-2011-oab","Exame de Ordem Unificado","PROV. 144/11")
D.bZD=new C.ck("resolucao-02-2015-oab","Aprova\xe7\xe3o do C\xf3digo de \xc9tica","RES. 02/15")
D.c0i=new C.ck("resolucao-01-2011-oab","Regimento Interno do CFOAB","RES. 01/11")
D.agf=w([D.c_5,D.c_B,D.bZF,D.c_g,D.c0r,D.c0a,D.c0l,D.c_Y,D.c_w,D.c_u,D.bZR,D.c0A,D.c00,D.c_o,D.c_i,D.c_C,D.c0y,D.c0m,D.c_F,D.c_A,D.c0p,D.c_M,D.c_l,D.bZE,D.c0u,D.c_4,D.bZJ,D.c_V,D.c_W,D.bZT,D.c__,D.c_z,D.c0v,D.bZM,D.c_I,D.c07,D.c0g,D.bZG,D.c0b,D.c0j,D.c_P,D.c_G,D.c_k,D.c_d,D.bZI,D.c_U,D.c_q,D.c05,D.c0x,D.c_8,D.c06,D.c02,D.c_D,D.bZz,D.c_X,D.c_r,D.c_K,D.c03,D.c_t,D.c0_,D.c0n,D.c_S,D.bZQ,D.c_e,D.bZU,D.c0C,D.c_y,D.c_h,D.c0o,D.c_c,D.c0w,D.c_N,D.c_m,D.bZW,D.c_s,D.bZX,D.c0h,D.c0f,D.c_n,D.c_7,D.c_Q,D.bZB,D.c_0,D.c_v,D.c_x,D.bZH,D.c_R,D.c_6,D.c0t,D.bZS,D.bZK,D.c0e,D.c_O,D.c0s,D.c_Z,D.c04,D.bZP,D.c_H,D.bZZ,D.c0d,D.bZO,D.c_J,D.c0q,D.bZN,D.c_L,D.c_b,D.c_3,D.c_E,D.c_T,D.bZL,D.c0z,D.c_2,D.c_a,D.c01,D.c_p,D.c0k,D.bZA,D.c_f,D.c0B,D.c08,D.bZC,D.bZV,D.c_1,D.c0c,D.c_j,D.c09,D.c_9,D.bZY,D.bZD,D.c0i],x.C)
D.zo=w(["titulo","tema"],x.s)
D.cqw=w(["O que precisa existir antes do fato?","Crime e pena s\xe3o exig\xeancias separadas?","Decreto ou medida provis\xf3ria pode criar crime?","Juiz pode punir por analogia?"],x.s)
D.col=w(["Legalidade: s\xf3 lei em sentido estrito, aprovada pelo Congresso, define crime e comina pena. Decreto, portaria e medida provis\xf3ria n\xe3o criam crime.","Anterioridade: essa lei precisa existir antes do fato. Lei criada depois n\xe3o volta para punir fato antigo, salvo se favorecer, que \xe9 o artigo 2.","S\xe3o duas prote\xe7\xf5es: sem lei anterior definindo, n\xe3o h\xe1 crime. Sem pena previamente cominada, n\xe3o h\xe1 pena.","Analogia em preju\xedzo da pessoa \xe9 proibida. Analogia em favor dela \xe9 admitida. A lei tamb\xe9m precisa ser clara, tipo penal vago demais fere a legalidade.","A Constitui\xe7\xe3o repete a regra no art. 5\xba, XXXIX."],x.s)
D.coi=w(["Explique sem olhar por que crime e pena aparecem em frases separadas.","Diga um exemplo de conduta de hoje e lei criada amanh\xe3.","Responda de cabe\xe7a: medida provis\xf3ria cria crime? Por qu\xea?"],x.s)
D.cIk=w([y.l,"Anterior vale para o crime e pr\xe9via vale para a pena.","Analogia s\xf3 para favorecer, nunca para punir."],x.s)
D.cnK=w(["Achar que basta existir lei: ela precisa ser anterior e j\xe1 trazer a pena.","Confundir anterioridade com proibi\xe7\xe3o absoluta de retroagir: lei ben\xe9fica retroage pelo artigo 2.","Trocar crime por pena na segunda frase."],x.s)
D.aFl=new C.DJ(1,"Anterioridade da lei penal (legalidade)",y.U,"Olhe as duas frases antes de decorar: a primeira fala de crime, a segunda fala de pena. A palavra que manda nas duas \xe9 anterior, ou pr\xe9via. O artigo inteiro \xe9 uma trava contra puni\xe7\xe3o surpresa.",D.cqw,D.col,D.coi,D.cIk,D.cnK,y.l,null)
D.c7g=w(["O que acontece quando a lei nova deixa de considerar o fato crime?","Lei nova mais ben\xe9fica alcan\xe7a fato antigo?","Senten\xe7a definitiva impede o benef\xedcio?","Lei nova mais severa pode retroagir?"],x.s)
D.ctJ=w(["Caput, abolitio criminis: a lei posterior deixa de considerar o fato crime. Cessa a execu\xe7\xe3o da pena e os efeitos penais da condena\xe7\xe3o.","Os efeitos civis continuam: a obriga\xe7\xe3o de indenizar a v\xedtima n\xe3o some com a descriminaliza\xe7\xe3o.","Par\xe1grafo \xfanico, lei ben\xe9fica: qualquer favor da lei posterior se aplica aos fatos anteriores, mesmo com senten\xe7a transitada em julgado.","Quem aplica o benef\xedcio depois do tr\xe2nsito em julgado \xe9 o ju\xedzo da execu\xe7\xe3o, S\xfamula 611 do STF.","Lei posterior mais severa nunca retroage. Para ela vale a lei do tempo do fato."],x.s)
D.cMn=w(["Diferencie abolitio criminis de lei apenas mais ben\xe9fica.","Explique por que a senten\xe7a definitiva n\xe3o trava o benef\xedcio.","Diga o que cessa e o que continua na descriminaliza\xe7\xe3o."],x.s)
D.c7_=w(["Descriminalizou, efeitos penais cessam.","Favoreceu, retroage mesmo ap\xf3s o tr\xe2nsito em julgado.","Piorou, n\xe3o retroage nunca."],x.s)
D.cxU=w(["Dizer que o tr\xe2nsito em julgado impede a lei ben\xe9fica: o par\xe1grafo \xfanico diz o contr\xe1rio.",y.X,"Confundir abolitio com lei ben\xe9fica: numa deixa de ser crime, na outra continua crime e s\xf3 melhora."],x.s)
D.aFk=new C.DJ(2,"Lei penal no tempo",y.i,"Separe caput e par\xe1grafo \xfanico. O caput apaga o crime, o par\xe1grafo \xfanico melhora a situa\xe7\xe3o de quem j\xe1 praticou o fato. Nos dois casos a lei nova volta no tempo para ajudar.",D.c7g,D.ctJ,D.cMn,D.c7_,D.cxU,y.Q,null)
D.cOJ=w(["Lei tempor\xe1ria nasce com prazo marcado?","Lei excepcional dura enquanto durar o qu\xea?","Acabou a vig\xeancia, quem praticou o fato escapa?","O fim do prazo \xe9 abolitio criminis?"],x.s)
D.cin=w(["Lei tempor\xe1ria nasce com data para acabar escrita nela. Lei excepcional nasce para situa\xe7\xe3o anormal, como guerra, calamidade ou epidemia.","Ultratividade: o fato praticado durante a vig\xeancia continua punido mesmo depois que o per\xedodo acaba ou a circunst\xe2ncia cessa.","Sem isso, bastaria esperar a lei caducar para escapar, e ela perderia a for\xe7a justamente quando mais precisava valer.","N\xe3o fere a regra do artigo 2: aplica-se a lei do tempo do fato, e o fim do prazo n\xe3o significa que o Estado deixou de considerar o fato crime."],x.s)
D.cdK=w(["Explique a diferen\xe7a entre lei tempor\xe1ria e lei excepcional com um exemplo de cada.","Diga por que esperar o prazo passar n\xe3o apaga a puni\xe7\xe3o.","Responda de cabe\xe7a: fim da lei tempor\xe1ria \xe9 abolitio? Por qu\xea?"],x.s)
D.cA1=w(["Tempor\xe1ria, prazo na lei. Excepcional, circunst\xe2ncia anormal.","Fato durante a vig\xeancia continua punido depois do fim.","Ultratividade vale para as duas."],x.s)
D.c79=w(["Achar que expirada a lei tempor\xe1ria vale a abolitio criminis: o artigo 3 manda o contr\xe1rio.","Confundir lei excepcional, situa\xe7\xe3o anormal, com lei especial, mat\xe9ria espec\xedfica.","Dizer que a ultratividade s\xf3 vale para a tempor\xe1ria: vale para as duas."],x.s)
D.aFn=new C.DJ(3,"Lei excepcional ou tempor\xe1ria",y.w,"Repare no embora do texto: mesmo depois de acabar, a lei especial continua valendo para o fato do tempo dela. Tempor\xe1ria tem prazo, excepcional depende da circunst\xe2ncia anormal.",D.cOJ,D.cin,D.cdK,D.cA1,D.c79,y.C,null)
D.chy=w(["O crime se conta pela conduta ou pelo resultado?","E se a v\xedtima morre dias depois do disparo?","Para que serve saber o tempo do crime?","Crime permanente muda a resposta?"],x.s)
D.cqL=w(["Teoria da atividade: considera-se praticado o crime no momento da a\xe7\xe3o ou da omiss\xe3o, ainda que outro seja o momento do resultado.","Exemplo: disparo em dezembro e morte em janeiro. O tempo do crime \xe9 dezembro.","Esse momento decide a lei aplic\xe1vel e a maioridade penal. Lei nova mais severa entre a a\xe7\xe3o e o resultado n\xe3o alcan\xe7a a conduta.",y.D,y.G],x.s)
D.czH=w(["Explique o exemplo do disparo e da morte em meses diferentes.","Diga duas coisas que o tempo do crime decide.","Diferencie tempo do crime, artigo 4, de lugar do crime, artigo 6."],x.s)
D.cP7=w(["Conduta manda no rel\xf3gio, resultado n\xe3o.","Maioridade e lei aplic\xe1vel se contam na a\xe7\xe3o ou omiss\xe3o.","Permanente dura enquanto durar a perman\xeancia."],x.s)
D.cWE=w(["Usar o momento do resultado: essa teoria n\xe3o foi a adotada para o tempo do crime.","Confundir artigo 4, tempo e atividade, com artigo 6, lugar e ubiquidade.","Contar a maioridade na morte da v\xedtima: conta na conduta."],x.s)
D.aFj=new C.DJ(4,"Tempo do crime",y.I,"O artigo escolhe um rel\xf3gio s\xf3: o momento da a\xe7\xe3o ou da omiss\xe3o. O resultado pode vir depois e n\xe3o muda esse rel\xf3gio. Guarde o nome da teoria, atividade.",D.chy,D.cqL,D.czH,D.cP7,D.cWE,y.L,null)
D.cq3=w(["Crime no Brasil se julga pela lei de quem?","Navio brasileiro p\xfablico \xe9 territ\xf3rio onde estiver?","E o navio brasileiro privado em porto estrangeiro?","Navio estrangeiro privado em porto brasileiro cai em qual lei?"],x.s)
D.cDc=w(["Regra geral, territorialidade: crime no territ\xf3rio nacional, solo, subsolo, mar territorial de 12 milhas e espa\xe7o a\xe9reo, se julga pela lei brasileira, respeitados tratados internacionais.","Par\xe1grafo 1\xba: embarca\xe7\xe3o e aeronave brasileiras p\xfablicas ou a servi\xe7o do governo s\xe3o extens\xe3o do territ\xf3rio onde quer que estejam.","Par\xe1grafo 1\xba, segunda parte: as brasileiras mercantes ou privadas s\xf3 s\xe3o extens\xe3o em alto-mar ou no espa\xe7o a\xe9reo correspondente. Em porto estrangeiro vale, em regra, a lei daquele pa\xeds.","Par\xe1grafo 2\xba: crime a bordo de aeronave estrangeira privada em pouso ou voo no Brasil, ou de embarca\xe7\xe3o estrangeira privada em porto ou mar territorial brasileiro, tamb\xe9m cai na lei brasileira.","Embaixada n\xe3o \xe9 territ\xf3rio estrangeiro: \xe9 territ\xf3rio brasileiro inviol\xe1vel, e quem protege o diplomata \xe9 a imunidade da pessoa."],x.s)
D.cjg=w(["Explique os tr\xeas blocos do artigo sem olhar.","Compare navio p\xfablico brasileiro e navio privado brasileiro em alto-mar e em porto estrangeiro.","Diga por que embaixada n\xe3o \xe9 territ\xf3rio do outro pa\xeds."],x.s)
D.cSl=w(["Territ\xf3rio nacional, lei brasileira.","Bandeira p\xfablica acompanha sempre, privada s\xf3 em alto-mar.","Estrangeiro privado aqui dentro, lei brasileira."],x.s)
D.ccT=w(["Dizer que embaixada estrangeira \xe9 territ\xf3rio do pa\xeds dela: \xe9 brasileiro inviol\xe1vel.",y.o,"Confundir mar territorial de 12 milhas com zona econ\xf4mica exclusiva, que n\xe3o \xe9 territ\xf3rio penal."],x.s)
D.aFm=new C.DJ(5,"Territorialidade",y.O,"Leia em tr\xeas blocos: caput, crime no territ\xf3rio nacional. Par\xe1grafo 1\xba, navio e aeronave brasileiros como extens\xe3o. Par\xe1grafo 2\xba, estrangeiro privado que est\xe1 aqui dentro.",D.cq3,D.cDc,D.cjg,D.cSl,D.ccT,y.j,null)
D.R5=w([D.aFl,D.aFk,D.aFn,D.aFj,D.aFm],x.B)
D.bcT=new O.a9F(2)
D.d6o=new A.dy([0,A5.uS,1,D.bcT],A.G("dy<p,zb>"))
D.ddn=new C.YV(null,null)
D.dkx=new A.B(B.ju,D.y8,null)
D.eqf=new A.H("Sem conte\xfado neste t\xf3pico.",null,B.fb,null,null,null,null,null,null,null,null)
D.dkY=new A.B(Be.jv,D.eqf,null)
D.fhK=new A.z("resumos-lei-seca-lei-vazia",x.O)
D.eiM=new A.H("Nenhuma lei com esse nome no cat\xe1logo.",null,B.hZ,null,null,null,null,null,null,null,D.fhK)
D.dlf=new A.B(BB.N0,D.eiM,null)
D.eg5=new A.H("Modo revis\xe3o: responda de cabe\xe7a e toque no passo para conferir.",null,Q.be,null,null,null,null,null,null,null,null)
D.dlL=new A.B(B.cm,D.eg5,null)
D.enS=new A.H("Nenhum fluxograma encontrado.",null,Ae.lO,null,null,null,null,null,null,null,null)
D.dlM=new A.B(B.ih,D.enS,null)
D.eeP=new A.H("Modo revis\xe3o: responda de cabe\xe7a e toque para conferir.",null,Q.be,null,null,null,null,null,null,null,null)
D.dlN=new A.B(AF.mi,D.eeP,null)
D.erA=new A.H("Carregando os artigos publicados...",null,B.hZ,null,null,null,null,null,null,null,null)
D.cpE=w([AH.Lb,B.a7,D.erA],x.p)
D.b_t=new A.eb(B.C,B.d,B.e,B.i,null,B.j,null,0,D.cpE,null)
D.dm6=new A.B(AA.qY,D.b_t,null)
D.byY=new A.a7(AG.pg,26,B.ao,null,null,null)
D.dmi=new A.B(AE.kJ,D.byY,null)
D.Bm=new C.MM(0,"conceitos")
D.dDr=new A.X(D.Bm,"Conceitual")
D.tA=new C.MM(1,"cornell")
D.dDs=new A.X(D.tA,"Cornell")
D.tB=new C.MM(2,"feynman")
D.dDt=new A.X(D.tB,"Feynman")
D.aB_=new C.MM(3,"sq3r")
D.dDu=new A.X(D.aB_,"SQ3R")
D.aB0=new C.MM(4,"comparativas")
D.dDv=new A.X(D.aB0,"Comparativas")
D.aB1=new C.MM(5,"fluxograma")
D.dDw=new A.X(D.aB1,"Fluxograma")
D.dGX=new A.aJ(B.ns,AN.rs,"CIV")
D.dGZ=new A.aJ(B.mc,B.lk,"assets/images/praticar/resumos-hero.webp")
D.dH0=new A.aJ(B.dQ,Aj.yU,"DESP")
D.dH3=new A.aJ("M\xe9todo","Pal\xe1cio da Mem\xf3ria","Guarde cada regra num lugar do pal\xe1cio.")
D.dH5=new A.aJ(B.ea,B6.pn,"TRIB")
D.dH7=new A.aJ(B.qM,B.Ev,"PREV")
D.dHa=new A.aJ("M\xe9todo","Conceitual","Domine os conceitos. Fixe o essencial.")
D.dHe=new A.aJ(Am.xB,BQ.v3,"EMP")
D.bsP=new A.ai(984875,"MaterialIcons",!1)
D.dHk=new A.aJ(B.xU,D.bsP,"PT")
D.dHx=new A.aJ(B.dQ,Ar.a_e,"assets/images/fluxogramas-painel.webp")
D.dHD=new A.aJ(T.oY,AX.Pg,"DH")
D.dHE=new A.aJ(B.xx,G.P4,"FIN")
D.dHG=new A.aJ(B.d_,B.cn,"LPE")
D.dHN=new A.aJ(B.bk,A8.iN,"assets/images/cornell-painel.webp")
D.dHP=new A.aJ(B.fs,BR.v5,"AMB")
D.dHQ=new A.aJ(B.np,Bq.nd,"assets/images/praticar/resumos-hero.webp")
D.dHR=new A.aJ(B.bk,B.bW,"PC")
D.dI6=new A.aJ("Tabelas","Comparativas","Compare lado a lado sem confundir.")
D.dIa=new A.aJ(B.ao,V.qD,"assets/images/praticar/resumos-hero.webp")
D.dIe=new A.aJ(B.fr,B.co,"FORM")
D.dIh=new A.aJ(B.fr,B.oZ,"assets/images/sq3r-painel.webp")
D.dIt=new A.aJ(AO.jm,AM.lv,"PORT")
D.dIG=new A.aJ(B7.YW,B.v4,"POL")
D.dIO=new A.aJ("M\xe9todo","Mapas Mentais","O artigo inteiro em ramos, de uma vez.")
D.dIW=new A.aJ("M\xe9todo","Cornell","Perguntas, anota\xe7\xf5es e s\xedntese para revisar.")
D.dIZ=new A.aJ(B.qA,B.eg,"CF")
D.brf=new A.ai(61474,"MaterialIcons",!1)
D.dJ3=new A.aJ(B.kx,D.brf,"TRAB")
D.dJ6=new A.aJ(B.jq,B.es,"PEN")
D.dJb=new A.aJ(B.cA,B.eg,"PP")
D.dJm=new A.aJ("M\xe9todo","Feynman","Explique simples e descubra as lacunas.")
D.dJv=new A.aJ("M\xe9todo","Fluxogramas","Se acontecer isso, o caminho \xe9 este.")
D.dJC=new A.aJ(B.jY,B.pm,"INT")
D.dJD=new A.aJ(B.ar,Bm.li,"assets/images/feynman-painel.webp")
D.dJF=new A.aJ(B.kv,Aj.yQ,"URB")
D.dJP=new A.aJ("M\xe9todo","SQ3R","Explore, pergunte, leia, recite e revise.")
D.dJR=new A.aJ(B.mc,B.fW,"TEO")
D.dJS=new A.aJ(B.k3,Bw.nN,"ADM")
D.dJU=new A.aJ(T.oY,G.ub,"assets/images/comparativas-painel.webp")
D.dK6=new A.aJ(B.ao,B.aV,"RES")
D.dKa=new A.aJ(B.ns,B.P3,"CONC")
D.B3=new A.H("Abrir",null,B.h4,null,null,null,null,null,null,null,null)
D.cXD=w([D.a4W,B.N,D.B3,W.pt],x.p)
D.dO1=new A.dl(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.cXD,null)
D.dPr=new C.aHW(null)
D.dPs=new C.aHX(null)
D.dPH=new C.aHY(null)
D.dPI=new C.aHZ(null)
D.dPJ=new C.aI_(null)
D.dhB={texto_lei:0,lei:1,texto_artigo:2,pegadinhas:3,frase_guardar:4,frase_para_guardar:5,titulo:6,imagem_url:7,imagem:8}
D.dR0=new A.c0(D.dhB,9,A.G("c0<c>"))
D.dUA=new A.aa(44,44,G.a4n,null)
D.dXW=new O.RO(B.A,B.A,B.A,B.A,P.oy,P.oy,B.cL)
D.e1d=new A.t(!0,A1.eq,null,null,null,null,14,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1f=new A.t(!0,B.f,null,null,null,null,17,B.al,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1G=new A.t(!0,B.a5,null,null,null,null,15,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1N=new A.t(!0,B.f,null,null,null,null,13,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2_=new A.t(!0,B.M,null,null,null,null,26,B.ef,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.q4=new A.t(!0,B.a5,null,null,null,null,15,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2P=new A.t(!0,B.a5,null,null,null,null,15,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4c=new A.t(!0,B.eG,null,null,null,null,10.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4y=new A.t(!0,B.bg,null,null,null,null,15,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.UM=new A.t(!0,B.a5,null,null,null,null,15,null,B.bG,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5h=new A.t(!0,B.f,null,null,null,null,24,B.al,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5L=new A.t(!0,AB.ht,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.a_P=new A.E(1,0.9254901960784314,0.9882352941176471,0.796078431372549,B.p)
D.e6k=new A.t(!0,D.a_P,null,null,null,null,12,B.T,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ax6=new A.t(!0,A0.m9,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6Y=new A.t(!0,AJ.Cp,null,null,null,null,12,B.T,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6Z=new A.t(!0,B.a4,null,null,null,null,10,null,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axg=new A.t(!0,B.a6,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axk=new A.t(!0,D.ne,null,null,null,null,13,B.T,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axl=new A.t(!0,B.a5,null,null,null,null,14,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e82=new A.t(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,AR.abm,null,null,null)
D.e8h=new A.t(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e98=new A.t(!0,B.M,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eak=new A.t(!0,B.xF,null,null,null,null,12,B.T,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.B_=new A.t(!0,A1.eq,null,null,null,null,12,B.T,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebu=new A.t(!0,D.ne,null,null,null,null,16,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebJ=new A.t(!0,B.a5,null,null,null,null,14.5,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ay9=new A.t(!0,B.bg,null,null,null,null,13,B.T,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecC=new A.t(!0,B.a4,null,null,null,null,9.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ede=new A.t(!0,B.bg,null,null,null,null,16,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edA=new A.t(!0,A8.iN,null,null,null,null,15,B.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ee4=new A.t(!0,B.f,null,null,null,null,15,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeb=new A.t(!0,B.a4,null,null,null,null,14,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3D=new A.t(!0,D.a_P,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeL=new A.H("Fluxograma, responda SIM ou N\xc3O e siga o caminho",null,D.e3D,null,null,null,null,null,null,null,null)
D.qb=new A.H("Exportar PDF",null,null,null,null,null,null,null,null,null,null)
D.e6u=new A.t(!0,B.mb,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eg2=new A.H("M\xe9todo Feynman, explique simples e descubra as lacunas",null,D.e6u,null,null,null,null,null,null,null,null)
D.e8M=new A.t(!0,B.a4,null,null,null,null,12.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ego=new A.H("O acervo de resumos jur\xeddicos \xe9 atualizado constantemente com doutrina selecionada, jurisprud\xeancia recente e foco em aprova\xe7\xe3o.",null,D.e8M,null,null,null,null,null,null,null,null)
D.e9a=new A.t(!0,B.a6,null,null,null,null,11,B.T,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.egK=new A.H("TEXTO DA LEI",null,D.e9a,null,null,null,null,null,null,null,null)
D.ei_=new A.H("Nenhuma disciplina fundamental com esse nome.",null,Y.fa,null,null,null,null,null,null,null,null)
D.awC=new A.t(!0,B.bk,null,null,null,null,13,B.T,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ekt=new A.H("Anota\xe7\xf5es",null,D.awC,null,null,null,null,null,null,null,null)
D.elt=new A.H("Abrindo o resumo...",null,Ax.mX,null,null,null,null,null,null,null,null)
D.enI=new A.H("N\xe3o foi poss\xedvel abrir",null,Ay.bY,null,null,null,null,null,null,null,null)
D.eoo=new A.H("Disciplinas fundamentais para estudo di\xe1rio:",null,Y.fa,null,null,null,null,null,null,null,null)
D.eoH=new A.H("Perguntas",null,D.awC,null,null,null,null,null,null,null,null)
D.e_V=new A.t(!0,A0.m9,null,null,null,null,11,B.T,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eoQ=new A.H("PEGADINHAS",null,D.e_V,null,null,null,null,null,null,null,null)
D.eaA=new A.t(!0,D.ne,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eqJ=new A.H("Fechar",null,D.eaA,null,null,null,null,null,null,null,null)
D.esY=new A.H("Pesquisar fluxograma",null,B.bu,null,null,null,null,null,null,null,null)
D.aU2=new A.E(1,0.8588235294117647,0.9176470588235294,0.996078431372549,B.p)
D.e1C=new A.t(!0,D.aU2,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.et5=new A.H("M\xe9todo Cornell, perguntas, anota\xe7\xf5es e s\xedntese",null,D.e1C,null,null,null,null,null,null,null,null)
D.euZ=new A.H("Percorrer de novo",null,null,null,null,null,null,null,null,null,null)
D.fbv=new A.z("feynman-cp-exportar-pdf-todos",x.O)
D.fbx=new A.z("resumos-lei-seca-busca-artigo",x.O)
D.fbz=new A.z("resumos-areas-carrossel",x.O)
D.fbX=new A.z("resumos-capa-materia-codigo",x.O)
D.fc8=new A.z("resumos-temas-progresso-barra",x.O)
D.fcA=new A.z("resumos-busca",x.O)
D.fcR=new A.z("resumos-feynman-lei-seca",x.O)
D.fdn=new A.z("resumos-areas-todas",x.O)
D.fdF=new A.z("resumos-ouvir",x.O)
D.fdI=new A.z("resumos-lei-seca-contagem",x.O)
D.fdV=new A.z("resumos-temas-progresso",x.O)
D.fej=new A.z("resumos-lei-seca-secao",x.O)
D.feB=new A.z("fluxograma-cp-resultado",x.O)
D.aA6=new A.z("resumos-alerta-prova",x.O)
D.feV=new A.z("resumos-lei-seca-folha-tentar-de-novo",x.O)
D.ffg=new A.z("cornell-cp-modo-revisao",x.O)
D.ffs=new A.z("conceituais-cp-barra",x.O)
D.ffu=new A.z("resumos-lei-seca-busca-lei",x.O)
D.ffv=new A.z("cornell-cp-exportar-pdf-todos",x.O)
D.ffC=new A.z("fluxograma-cp-recomecar",x.O)
D.ffG=new A.z("fluxograma-cp-exportar-pdf-todos",x.O)
D.ffI=new A.z("fluxograma-codigo-penal-secao",x.O)
D.fg4=new A.z("fluxograma-cp-busca-campo",x.O)
D.fgb=new A.z("fluxograma-cp-sim",x.O)
D.fgt=new A.z("resumos-feynman-sumulas",x.O)
D.fgu=new A.z("resumos-continuar",x.O)
D.fh4=new A.z("fluxograma-cp-nao",x.O)
D.fhq=new A.z("cornell-codigo-penal-secao",x.O)
D.fhQ=new A.z("resumos-tentar-de-novo",x.O)
D.aAc=new A.z("resumos-atlas-vazio",x.O)
D.fih=new A.z("resumos-estatisticas-metodo",x.O)
D.fii=new A.z("conceituais-codigo-penal-secao",x.O)
D.fiF=new A.z("resumos-erro-topico",x.O)
D.fiX=new A.z("feynman-codigo-penal-secao",x.O)
D.fj4=new A.z("resumo-concluir",x.O)
D.fjm=new A.z("resumos-folha-risquinho",x.O)
D.fkf=new A.z("resumos-lei-seca-ver-todas",x.O)
D.fkU=new A.z("resumos-carregando-topico",x.O)
D.fly=new A.z("resumos-lei-seca-tentar-de-novo",x.O)
D.flX=new A.z("conceituais-cp-progresso",x.O)
D.flY=new A.z("feynman-cp-modo-revisao",x.O)
D.fm7=new A.z("resumos-areas-ver-todos",x.O)
D.fma=new A.z("resumos-em-alta-vazio",x.O)
D.fmC=new Au.T_(1,B.d0,null)
D.fmD=new Au.T_(32,B.a0,null)})();(function staticFields(){$.a4I=A.K(x.N,A.G("lO"))
$.eaC=A.K(x.N,A.G("a9<lO?>"))
$.el2=A.K(x.N,A.G("+(aL,N<ms>)"))
$.el1=A.K(x.N,A.G("+(aL,ms)"))})()};
(a=>{a["z8HZn8ccrdMtfPH2eGNFPI3gm0I="]=a.current})($__dart_deferred_initializers__);