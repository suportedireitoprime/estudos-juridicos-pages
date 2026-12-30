((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,M,A0,A1,N,Ai,Aj,Ak,O,Al,A2,A3,Am,An,Ao,Ap,Aq,Ar,P,As,H,At,Au,Av,Aw,Ax,Ay,I,Q,Az,R,K,AA,AB,AC,AD,A4,AE,A5,AF,AG,AH,A6,AI,S,T,U,AJ,AK,AL,A7,AM,G,A8,AN,AO,C={
avk(d){if(d.length===0)return d
return A.h6(d,A.V("[A-Za-z]+",!0,!1,!1,!1),new C.e23(),null)},
eHU(d){var w,v,u,t,s=null
if(typeof d=="string"&&B.b.p(d).length!==0)return new C.yg(B.b.p(d),s)
if(x.f.b(d)){w=J.R(d)
v=w.h(d,"rotulo")
if(v==null)v=w.h(d,"title")
if(v==null)v=w.h(d,"label")
if(v==null)v=w.h(d,"name")
u=B.b.p(A.n(v==null?"":v))
v=w.h(d,"url")
w=v==null?w.h(d,"link"):v
t=B.b.p(A.n(w==null?"":w))
w=u.length===0
if(w&&t.length===0)return s
w=w?t:u
return new C.yg(w,t.length===0?s:t)}return s},
av1(d,e){return C.f3t(d,e)},
f3t(c3,c4){var w=0,v=A.m(x.bX),u,t=2,s=[],r=[],q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2
var $async$av1=A.i(function(c6,c7){if(c6===1){s.push(c7)
w=t}for(;;)switch(w){case 0:c2=$.b4().b
c2===$&&A.e()
q=c2.gaP().e.a
if(q==null)throw A.y(D.aSc)
c2=c3.length
a6=c2>12?B.c.ft(c3,c2-12):c3
c2=x.N
a7=x.z
a8=x.X
a9=A.a([A.a6(["role","system","content","Voc\xea \xe9 um assistente jur\xeddico especializado em Direito Brasileiro.\nAn\xe1lise em tempo real sempre ligada: use informa\xe7\xf5es jur\xeddicas atualizadas e jurisprud\xeancia recente quando forem pertinentes, sem inventar julgado, s\xfamula ou fonte.\nREGRAS DE ESTILO E FORMATO:\n- Escreva em portugu\xeas do Brasil com acentua\xe7\xe3o completa e correta em todas as palavras, por exemplo subtra\xe7\xe3o, viol\xeancia, amea\xe7a, c\xf3digo, n\xfamero, dispon\xedvel e \xe9. Nunca responda sem acentos, mesmo se a pergunta ou o hist\xf3rico vierem sem acentos.\n- Nunca use negrito, nem com ** nem com __. Corpo e t\xedtulos em peso normal.\n- Organize em blocos curtos com estes t\xedtulos, nesta ordem, omitindo bloco que n\xe3o se aplicar: ## Resposta direta, ## Fundamento legal, ## Tabela, ## Exemplo pr\xe1tico, ## Pegadinha, ## Resumo para guardar, ## Base legal e fontes.\n- Resposta direta com no m\xe1ximo 3 frases. Fundamento legal cita artigo e lei com exatid\xe3o. Tabela s\xf3 quando comparar ou listar requisitos, em Markdown GFM, cada linha em sua pr\xf3pria linha, c\xe9lulas curtas. Exemplo pr\xe1tico concreto e curto. Pegadinha s\xf3 confus\xe3o real comum. Resumo para guardar em 1 frase.\n- Em Base legal e fontes liste s\xf3 artigos, leis e refer\xeancias oficiais realmente usados, com link oficial quando souber o endere\xe7o exato. N\xe3o invente fonte consultada."],c2,a7)],a8)
for(b0=a6.length,b1=0;b1<a6.length;a6.length===b0||(0,A.J)(a6),++b1){b2=a6[b1]
b3=b2.r
b4=b2.b
if(b3!=null){b5=b2.c
b6=b3.c
a9.push(A.a6(["role",b4,"content",A.a([A.a6(["type","text","text",b5.length===0?"[Arquivo Anexado: "+b6+"]":b5+"\n\n[Arquivo Anexado: "+b6+"]"],c2,c2),C.evb(b3)],a8)],c2,a7))}else a9.push(A.a6(["role",b4,"content",b2.c],c2,a7))}p=a9
b7=A.avs()
o=b7==null?new A.AB(A.a([],x.b)):b7
t=3
b8=A.aHc("POST",A.di("https://api-estudos.direitoprime.com.br/functions/v1/assistente-juridica",0,null))
b8.r.v(0,A.a6(["Content-Type","application/json","apikey","eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6InN1cGFiYXNlIiwiaWF0IjoxNzk3NTUxMjk0LCJleHAiOjIxMTI5MTEyOTR9.b0n8MAeImj4L33wzi7E4eNGkjAhlVZg0PnIcRTIKcaI","Authorization","Bearer "+q.c],c2,c2))
n=A.ca(Aa.dXn(p,"chat"),c2,a7)
J.bp(n,"stream",!0)
b8.swo(0,B.R.bo(n,null))
m=b8
w=6
return A.b(J.ef4(o,m).aH(0,Ao.Dj),$async$av1)
case 6:l=c7
if(l.b===403)throw A.y(D.aSf)
if(l.b===429)throw A.y(D.aSe)
if(l.b>=400)throw A.y(D.aSd)
k=""
j=""
n=l.w
n=new A.vz(A.cv(B.on.pE(n),"stream",x.K))
t=7
c2=x.f,a7=x.j
case 10:w=12
return A.b(n.t(),$async$av1)
case 12:if(!c7){w=11
break}i=n.gC(0)
j=J.b86(j,i)
a8=j
a9=J.R(a8)
b0=a9.gD(a8)
if(0>b0)A.az(A.fL(0,0,a9.gD(a8),null,null))
if(!A.dm(a8,"data:",0)){w=10
break}h=J.NL(j,"\n")
j=J.ef3(h)
for(a8=h,a9=a8.length,b1=0;b1<a8.length;a8.length===a9||(0,A.J)(a8),++b1){g=a8[b1]
f=J.xK(g)
if(!J.xJ(f,"data:"))continue
e=B.b.p(J.a5I(f,5))
if(J.D(e,"[DONE]")||J.aq(e)===0)continue
try{d=B.R.bw(0,e,null)
if(c2.b(d)){a0=J.v(d,"choices")
if(a7.b(a0)&&J.c5(a0)&&c2.b(J.eH(a0))){b9=J.v(c2.a(J.eH(a0)),"delta")
a1=b9==null?J.v(c2.a(J.eH(a0)),"message"):b9
if(c2.b(a1)){b0=J.v(a1,"content")
a2=A.n(b0==null?"":b0)
if(J.aq(a2)!==0){k=J.b86(k,a2)
c4.$1(C.avk(k))}}}}}catch(c5){}}w=10
break
case 11:r.push(9)
w=8
break
case 7:r=[3]
case 8:t=3
w=13
return A.b(n.V(0),$async$av1)
case 13:w=r.pop()
break
case 9:if(J.xK(k).length===0&&J.xK(j).length!==0){try{a3=B.R.bw(0,j,null)
n=x.f
if(n.b(a3)){a4=J.v(a3,"choices")
if(x.j.b(a4)&&J.c5(a4)&&n.b(J.eH(a4))){a5=J.v(n.a(J.eH(a4)),"message")
if(n.b(a5)){n=J.v(a5,"content")
k=A.n(n==null?"":n)}}if(J.aq(k)===0){n=J.v(a3,"reply")
if(n==null)n=J.v(a3,"answer")
if(n==null)n=J.v(a3,"text")
k=A.n(n==null?"":n)}}}catch(c5){c1=j
k=c1}if(J.xK(k).length!==0)c4.$1(C.avk(J.xK(k)))}if(J.xK(k).length===0)throw A.y(D.aSb)
n=C.avk(J.xK(k))
u=new C.aHg(n,D.G2)
r=[1]
w=4
break
r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
J.a5G(o)
w=r.pop()
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$av1,v)},
euN(d){var w,v=B.c.gam(d.toLowerCase().split("."))
A:{if("jpg"===v||"jpeg"===v){w="image/jpeg"
break A}if("png"===v){w="image/png"
break A}if("webp"===v){w="image/webp"
break A}if("gif"===v){w="image/gif"
break A}if("pdf"===v){w="application/pdf"
break A}if("mp3"===v){w="audio/mpeg"
break A}if("m4a"===v){w="audio/mp4"
break A}if("wav"===v){w="audio/wav"
break A}if("ogg"===v||"opus"===v){w="audio/ogg"
break A}if("aac"===v){w="audio/aac"
break A}if("flac"===v){w="audio/flac"
break A}w="application/octet-stream"
break A}return w},
evb(d){var w,v=d.a
if(B.b.R(v,"image/")){w=x.N
return A.a6(["type","image_url","image_url",A.a6(["url","data:"+v+";base64,"+d.b],w,w)],w,x.z)}if(B.b.R(v,"audio/")){v=B.c.gam(v.split("/"))
w=x.N
return A.a6(["type","input_audio","input_audio",A.a6(["data",d.b,"format",A.a5(v,"mpeg","mp3")],w,w)],w,x.z)}w=x.N
return A.a6(["type","file","file",A.a6(["filename",d.c,"file_data","data:"+v+";base64,"+d.b],w,w)],w,x.z)},
f7K(d,e){var w,v,u=A.V("DESCRICAO:\\s*([\\s\\S]*?)(?:\\|\\||SUGESTOES:|$)",!1,!1,!1,!1).bs(d),t=A.V("SUGESTOES:\\s*([\\s\\S]*)$",!1,!1,!1,!1).bs(d),s=u==null?null:u.b[1],r=B.b.p(s==null?B.c.gN(d.split("\n")):s)
if(t==null)w=D.QW
else{s=new A.ab(A.a(t.b[1].split("|"),x.s),new C.e1O(),x.e).bI(0,new C.e1P())
s=A.ka(s,4,s.$ti.i("L.E"))
w=A.I(s,A.M(s).i("L.E"))}if(r.length===0)s=B.b.R(e.a,"image/")?y.n:'Documento "'+e.c+'" anexado e pronto para an\xe1lise.'
else s=C.avk(r)
if(w.length===0)v=D.QW
else{v=A.a3(w).i("ab<1,c>")
v=A.I(new A.ab(w,C.f25(),v),v.i("au.E"))}return new C.K7(!1,s,v)},
eJt(d){var w,v,u,t,s,r,q,p,o,n=null,m="user"
if(!x.f.b(d))return n
w=J.R(d)
v=w.h(d,"content")
u=A.n(v==null?"":v)
if(u.length===0)return n
t=A.a([],x.Y)
s=w.h(d,"sources")
if(x.j.b(s))for(v=J.ag(s);v.t();){r=C.eHU(v.gC(v))
if(r!=null)t.push(r)}v=J.D(w.h(d,"role"),m)
q=w.h(d,"id")
q=A.n(q==null?"":q)
p=J.D(w.h(d,"role"),m)?m:"assistant"
v=!v?C.avk(u):u
o=A.c6(w.h(d,"createdAt"))
o=o==null?n:B.k.aa(o)
if(o==null)o=0
w=w.h(d,"attachmentName")
return new C.uU(q,p,v,o,t,n,n,w==null?n:J.a_(w))},
eFe(d){var w,v,u,t,s,r
if(!x.f.b(d))return null
w=A.a([],x.T)
v=J.R(d)
u=v.h(d,"messages")
if(x.j.b(u))for(t=J.ag(u);t.t();){s=C.eJt(t.gC(t))
if(s!=null)w.push(s)}if(w.length===0)return null
t=v.h(d,"id")
t=A.n(t==null?"":t)
r=v.h(d,"title")
r=A.n(r==null?"Conversa":r)
v=A.c6(v.h(d,"updatedAt"))
v=v==null?null:B.k.aa(v)
return new C.t6(t,r,w,v==null?0:v)},
dTY(d){return C.f0u(d)},
f0u(a2){var w=0,v=A.m(x.bj),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$dTY=A.i(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:d=new C.dTZ(a2)
a0=$.b4().b
a0===$&&A.e()
r=a0
q=r.gaP().e.a
if(q==null){u=d.$0()
w=1
break}p=B.b.R(a2.a,"image/")?"Identifique em 1 frase curta o que aparece nesta foto/documento e liste exatamente 4 a\xe7\xf5es jur\xeddicas curtas que o usu\xe1rio pode pedir (separadas por |), no formato: DESCRICAO: ... || SUGESTOES: a\xe7\xe3o 1 | a\xe7\xe3o 2 | a\xe7\xe3o 3 | a\xe7\xe3o 4":"Analise brevemente este documento ("+a2.c+") em 1 frase curta e liste exatamente 4 a\xe7\xf5es jur\xeddicas curtas que o usu\xe1rio pode pedir (separadas por |), no formato: DESCRICAO: ... || SUGESTOES: Fazer resumo | An\xe1lise jur\xeddica | Pontos de aten\xe7\xe3o | Explicar em linguagem simples"
t=4
a0=r.ax
a0===$&&A.e()
h=x.N
g=A.a6(["Authorization","Bearer "+q.c],h,h)
f=x.X
w=7
return A.b(a0.kw("assistente-juridica",Aa.dXn(A.a([A.a6(["role","user","content",A.a([A.a6(["type","text","text",p],h,h),C.evb(a2)],f)],h,x.z)],f),"chat_anexo"),g).aH(0,B.nC),$async$dTY)
case 7:o=a5
n=o.a
if(typeof n=="string")try{n=B.R.bw(0,n,null)}catch(a3){m=A.a2(a3)
l=A.ak(a3)}k=""
a0=x.f
if(a0.b(n)){j=J.v(n,"choices")
if(x.j.b(j)&&J.c5(j)&&a0.b(J.eH(j))){i=J.v(a0.a(J.eH(j)),"message")
if(a0.b(i)){a0=J.v(i,"content")
k=B.b.p(A.n(a0==null?"":a0))}}if(J.aq(k)===0){a0=J.v(n,"reply")
if(a0==null)a0=J.v(n,"answer")
if(a0==null)a0=J.v(n,"text")
k=B.b.p(A.n(a0==null?"":a0))}}if(J.aq(k)===0){a0=d.$0()
u=a0
w=1
break}a0=C.f7K(k,a2)
u=a0
w=1
break
t=2
w=6
break
case 4:t=3
a1=s.pop()
a0=d.$0()
u=a0
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$dTY,v)},
NG(){var w=0,v=A.m(x.B),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$NG=A.i(function(d,a0){if(d===1){s.push(a0)
w=t}for(;;)switch(w){case 0:h=$.b4().b
h===$&&A.e()
r=h
h=r.gaP().e.a
q=h==null?null:h.r
if(q==null){u=D.aBP
w=1
break}if(A.u6(q.z)){u=D.Kf
w=1
break}t=4
h={}
p=null
t=8
w=11
return A.b(r.a1("profiles").aB(0,"is_premium, plano").ab("id",q.a).ew().aH(0,B.bh),$async$NG)
case 11:p=a0
t=4
w=10
break
case 8:t=7
g=s.pop()
k=r.a1("profiles").aB(0,"is_premium")
w=12
return A.b(k.ab("id",q.a).ew().aH(0,B.bh),$async$NG)
case 12:p=a0
w=10
break
case 7:w=4
break
case 10:k=q.z
j=p
j=A.e3L(j==null?null:J.v(j,"is_premium"))
i=p
if(i==null)i=null
else{i=J.v(i,"plano")
i=i==null?null:J.a_(i)}if(A.u6(k)||j||A.ecx(i)){u=D.Kf
w=1
break}o=new A.aL(Date.now(),0,!1).d5().cc()
k=h.a=!1
n=new C.e3M(h,r,q,o)
w=15
return A.b(n.$2("play_subscriptions",B.Fq),$async$NG)
case 15:e=a0
if(e)a0=e
else{w=13
break}w=14
break
case 13:w=18
return A.b(n.$2("apple_subscriptions",B.FJ),$async$NG)
case 18:e=a0
if(e)a0=e
else{w=16
break}w=17
break
case 16:w=19
return A.b(n.$2("assinaturas",D.cYA),$async$NG)
case 19:case 17:case 14:m=a0
if(m){u=D.Kf
w=1
break}h=h.a?null:k
u=new C.NP(!0,h)
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
u=D.aBQ
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$NG,v)},
eMs(d,e,f){var w=null,v=e?B.a_:B.nB,u=e?B.a_:D.b4Q,t=A.a([],x.m),s=$.bc,r=x.d4,q=x.h,p=A.nJ(B.hq),o=A.a([],x.J),n=$.aB(),m=$.bc
return new C.aHr(new C.bJN(d),new C.bJO(e),v,u,!0,w,!0,!0,!1,w,w,w,t,A.ar(x.g),new A.ch(w,x.C),new A.ch(w,x.Q),new A.rf(),w,0,new A.bL(new A.b0(s,r),q),p,o,w,f,new A.dP(w,n),new A.bL(new A.b0(m,r),q),new A.bL(new A.b0(m,r),q))},
f0b(d,e,f){return A.af(d,!0).al(C.eMs(new C.dTk(f,e),A.ae(d,B.ak,x.w).w.ax,D.dNQ))},
elU(d,e,f){return new C.Cq(f,e,d,null)},
e23:function e23(){},
yg:function yg(d,e){this.a=d
this.b=e},
NU:function NU(d,e,f){this.a=d
this.b=e
this.c=f},
K7:function K7(d,e,f){this.a=d
this.b=e
this.c=f},
e1O:function e1O(){},
e1P:function e1P(){},
uU:function uU(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bx3:function bx3(){},
t6:function t6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bgn:function bgn(){},
aHg:function aHg(d,e){this.a=d
this.b=e},
NP:function NP(d,e){this.a=d
this.b=e},
E3:function E3(d){this.a=d},
dTZ:function dTZ(d){this.a=d},
e3M:function e3M(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
abt:function abt(d,e){this.c=d
this.a=e},
aU_:function aU_(d){this.d=d
this.c=this.a=null},
cuA:function cuA(d,e){this.a=d
this.b=e},
cuB:function cuB(d,e){this.a=d
this.b=e},
cuz:function cuz(){},
cuC:function cuC(){},
cuD:function cuD(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aHr:function aHr(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6){var _=this
_.hy=d
_.lB=e
_.l2=f
_.mN=g
_.m8=h
_.f1=i
_.bO=j
_.bp=k
_.Y=l
_.k3=m
_.k4=n
_.ok=o
_.p1=null
_.p2=!1
_.p4=_.p3=null
_.R8=p
_.RG=q
_.rx=r
_.ry=s
_.to=t
_.x1=$
_.x2=null
_.xr=$
_.jL$=u
_.nG$=v
_.at=w
_.ax=null
_.ay=!1
_.CW=_.ch=null
_.cx=a0
_.cy=!0
_.dy=_.dx=_.db=null
_.r=a1
_.a=a2
_.b=null
_.c=a3
_.d=a4
_.e=a5
_.f=a6},
bJN:function bJN(d){this.a=d},
bJO:function bJO(d){this.a=d},
dTk:function dTk(d,e){this.a=d
this.b=e},
Cq:function Cq(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apy:function apy(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=$
_.Q=_.z=_.y=!1
_.ay=_.ax=_.at=_.as=null
_.ch=$
_.CW=!1
_.cx=""
_.c=_.a=null},
d6z:function d6z(d,e){this.a=d
this.b=e},
d6x:function d6x(){},
d6y:function d6y(d,e){this.a=d
this.b=e},
d7a:function d7a(d){this.a=d},
d7b:function d7b(){},
d6B:function d6B(d){this.a=d},
d75:function d75(d){this.a=d},
d64:function d64(d,e){this.a=d
this.b=e},
d6H:function d6H(d,e){this.a=d
this.b=e},
d6G:function d6G(d){this.a=d},
d6I:function d6I(){},
d6S:function d6S(d,e,f){this.a=d
this.b=e
this.c=f},
d6P:function d6P(d,e,f){this.a=d
this.b=e
this.c=f},
d6R:function d6R(d,e,f){this.a=d
this.b=e
this.c=f},
d6Q:function d6Q(d){this.a=d},
d6X:function d6X(d,e,f){this.a=d
this.b=e
this.c=f},
d6T:function d6T(){},
d6U:function d6U(d,e,f){this.a=d
this.b=e
this.c=f},
d6O:function d6O(d){this.a=d},
d6V:function d6V(d,e,f){this.a=d
this.b=e
this.c=f},
d6W:function d6W(d){this.a=d},
d6e:function d6e(d){this.a=d},
d6d:function d6d(d,e,f){this.a=d
this.b=e
this.c=f},
d6C:function d6C(d,e){this.a=d
this.b=e},
d6D:function d6D(d,e){this.a=d
this.b=e},
d6N:function d6N(d){this.a=d},
d6Z:function d6Z(d){this.a=d},
d7_:function d7_(d,e,f){this.a=d
this.b=e
this.c=f},
d72:function d72(d){this.a=d},
d71:function d71(d){this.a=d},
d70:function d70(d){this.a=d},
d6Y:function d6Y(d){this.a=d},
d73:function d73(d){this.a=d},
d74:function d74(d){this.a=d},
d78:function d78(d,e){this.a=d
this.b=e},
d79:function d79(d,e){this.a=d
this.b=e},
d77:function d77(d,e){this.a=d
this.b=e},
d76:function d76(d,e,f){this.a=d
this.b=e
this.c=f},
d6a:function d6a(){},
d69:function d69(d){this.a=d},
d68:function d68(d){this.a=d},
d6A:function d6A(){},
d7c:function d7c(d){this.a=d},
d6k:function d6k(d,e){this.a=d
this.b=e},
d6F:function d6F(d,e){this.a=d
this.b=e},
d6E:function d6E(d,e){this.a=d
this.b=e},
d6g:function d6g(d,e){this.a=d
this.b=e},
d6h:function d6h(d,e){this.a=d
this.b=e},
d6i:function d6i(d){this.a=d},
d6f:function d6f(d){this.a=d},
d6j:function d6j(d,e){this.a=d
this.b=e},
d6J:function d6J(){},
d6K:function d6K(){},
d6L:function d6L(){},
d6M:function d6M(d){this.a=d},
d6b:function d6b(d){this.a=d},
d6c:function d6c(d,e,f){this.a=d
this.b=e
this.c=f},
d67:function d67(d,e){this.a=d
this.b=e},
d65:function d65(d){this.a=d},
d66:function d66(d){this.a=d},
d6q:function d6q(d){this.a=d},
d6p:function d6p(d){this.a=d},
d6r:function d6r(d,e){this.a=d
this.b=e},
d6o:function d6o(d,e){this.a=d
this.b=e},
d6s:function d6s(d){this.a=d},
d6n:function d6n(d){this.a=d},
d6t:function d6t(d){this.a=d},
d6m:function d6m(d){this.a=d},
d6u:function d6u(){},
d6v:function d6v(d){this.a=d},
d6w:function d6w(d){this.a=d},
d6l:function d6l(d){this.a=d},
UN:function UN(d,e){this.c=d
this.a=e},
apw:function apw(){var _=this
_.d=null
_.e=!1
_.c=_.a=_.f=null},
d4I:function d4I(){},
d4J:function d4J(d){this.a=d},
d4K:function d4K(d,e){this.a=d
this.b=e},
d4L:function d4L(d){this.a=d},
d4M:function d4M(d){this.a=d},
d4N:function d4N(d){this.a=d},
d4O:function d4O(d){this.a=d},
d4P:function d4P(d){this.a=d},
aim:function aim(d){this.a=d},
ain:function ain(d,e){var _=this
_.d=$
_.e=!1
_.f=!0
_.r=!1
_.cr$=d
_.aA$=e
_.c=_.a=null},
c5z:function c5z(d,e){this.a=d
this.b=e},
c5x:function c5x(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
c5y:function c5y(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
al7:function al7(d){this.a=d},
aSJ:function aSJ(d,e){var _=this
_.d=$
_.e=null
_.f=0
_.cr$=d
_.aA$=e
_.c=_.a=null},
cr_:function cr_(d){this.a=d},
cqZ:function cqZ(d){this.a=d},
cqW:function cqW(d){this.a=d},
cqX:function cqX(d){this.a=d},
cqY:function cqY(d,e){this.a=d
this.b=e},
aLZ:function aLZ(d){this.a=d},
c2F:function c2F(){},
aPH:function aPH(d,e,f){this.b=d
this.c=e
this.a=f},
as2:function as2(){},
asI:function asI(){},
eiz(d){var w,v,u,t,s,r,q,p,o,n="flashcard"
if(!x.f.b(d))return null
w=J.R(d)
v=w.h(d,"pergunta")
u=B.b.p(A.n(v==null?"":v))
if(u.length===0)return null
v=w.h(d,"id")
v=A.n(v==null?"":v)
t=J.D(w.h(d,"tipo"),n)?n:"questao"
s=A.a([],x.s)
r=x.aL.a(w.h(d,"alternativas"))
r=J.ag(r==null?B.d8:r)
while(r.t()){q=r.gC(r)
if(B.b.p(A.n(q)).length!==0)s.push(B.b.p(A.n(q)))}r=A.c6(w.h(d,"gabarito"))
r=r==null?null:B.k.aa(r)
if(r==null)r=-1
p=w.h(d,"resposta")
p=A.n(p==null?"":p)
o=w.h(d,"explicacao")
o=A.n(o==null?"":o)
w=w.h(d,"tema")
return new C.q0(v,t,u,s,r,p,o,A.n(w==null?"":w))},
b5M(d){var w,v=A.V("[\xe1\xe0\xe2\xe3]",!0,!1,!1,!1)
v=A.a5(d.toLowerCase(),v,"a")
w=A.V("[\xe9\xea]",!0,!1,!1,!1)
v=A.a5(v,w,"e")
v=A.a5(v,"\xed","i")
w=A.V("[\xf3\xf4\xf5]",!0,!1,!1,!1)
v=A.a5(v,w,"o")
v=A.a5(v,"\xfa","u")
return A.a5(v,"\xe7","c")},
faT(d){var w,v,u,t,s=A.a([],x.s)
for(w=B.b.dv(C.b5M(d),A.V("[^a-z0-9]+",!0,!1,!1,!1)),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
if(t.length<2||D.dS8.k(0,t))continue
if(!B.c.k(s,t))s.push(t)}return A.bX(s,0,A.cv(5,"count",x.S),x.N).bA(0)},
dRP(d,e,f){var w,v,u,t,s=C.b5M(new A.ab(f,new C.dRQ(d),A.a3(f).i("ab<1,c>")).a5(0," "))
for(w=e.length,v=0,u=0;u<e.length;e.length===w||(0,A.J)(e),++u){t=e[u]
if(A.dm(s,t,0))++v}return v},
b7_(d,e,f,g,h){return C.f4E(d,e,f,g,h)},
f4E(c1,c2,c3,c4,c5){var w=0,v=A.m(x.o),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
var $async$b7_=A.i(function(c6,c7){if(c6===1){s.push(c7)
w=t}for(;;)switch(w){case 0:b8=C.faT(c5)
if(b8.length===0){u=D.adt
w=1
break}g=$.b4().b
g===$&&A.e()
r=g
f=A.a([],x.r)
e=c4&&c2?B.k.eu(c3/2):c3
w=c4?3:4
break
case 3:g=x.N
q=A.K(g,x.P)
d=b8.length,a0=x.z,a1=0
case 5:if(!(a1<b8.length)){w=7
break}p=b8[a1]
a2=0
case 8:if(!(a2<4)){w=10
break}o=D.QX[a2]
t=12
a3=r.a1("questoes").aB(0,"id,disciplina,assunto,tema_central,nivel,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,correct_comment,base_legal")
a4=A.a5(p,"\\","\\\\")
a4=A.a5(a4,"%","\\%")
a4=a3.eP(a3.eQ(o,"ilike."+("%"+A.a5(a4,"_","\\_")+"%")))
w=15
return A.b(new A.kq(a4.a,a4.b,A.h3("supabase.postgrest"),a3.$ti).co(60).aH(0,B.f1),$async$b7_)
case 15:n=c7
for(a3=J.ag(n);a3.t();){m=a3.gC(a3)
J.bp(q,A.n(J.v(m,"id")),A.bV(m,g,a0))}t=2
w=14
break
case 12:t=11
b9=s.pop()
w=14
break
case 11:w=2
break
case 14:case 9:++a2
w=8
break
case 10:case 6:b8.length===d||(0,A.J)(b8),++a1
w=5
break
case 7:g=q
d=A.M(g).i("bs<2>")
a6=A.I(new A.bs(g,d),d.i("L.E"))
B.c.bg(a6,new C.dYZ(c1,b8))
for(g=A.bX(a6,0,A.cv(e,"count",x.S),A.a3(a6).c),d=g.$ti,g=new A.ba(g,g.gD(0),d.i("ba<au.E>")),a0=x.U,a3=x.s,d=d.i("au.E");g.t();){a4=g.d
if(a4==null)a4=d.a(a4)
a7=A.a([],a3)
for(a8=J.R(a4),a1=0;a1<5;++a1){a9="alt_"+Ba.PZ[a1]
b0=a8.h(a4,a9)
if(B.b.p(A.n(b0==null?"":b0)).length!==0)a7.push(B.b.p(A.n(a8.h(a4,a9))))}a9=a8.h(a4,"gabarito_oficial")
b1=B.b.p(A.n(a9==null?"":a9)).toLowerCase()
b2=b1.length===0?-1:b1.charCodeAt(0)-97
a9=a7.length
if(a9<2||b2<0||b2>=a9)continue
a9=A.n(a8.h(a4,"id"))
b0=a8.h(a4,"enunciado")
b0=B.b.p(A.n(b0==null?"":b0))
b3=a8.h(a4,"correct_comment")
b3=A.a([B.b.p(A.n(b3==null?"":b3))],a3)
b4=a8.h(a4,"base_legal")
if(B.b.p(A.n(b4==null?"":b4)).length!==0)b3.push("Base legal: "+B.b.p(A.n(a8.h(a4,"base_legal"))))
b3=new A.W(b3,new C.dZ_(),a0).a5(0,"\n")
b4=a8.h(a4,"tema_central")
a4=b4==null?a8.h(a4,"assunto"):b4
f.push(new C.q0(a9,"questao",b0,a7,b2,"",b3,A.n(a4==null?c5:a4)))}case 4:w=c2?16:17
break
case 16:g=x.N
l=A.K(g,x.P)
d=b8.length,a0=x.z,a1=0
case 18:if(!(a1<b8.length)){w=20
break}k=b8[a1]
a2=0
case 21:if(!(a2<4)){w=23
break}j=D.R4[a2]
t=25
a3=r.a1("flashcards_cards").aB(0,"id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica")
a4=A.a5(k,"\\","\\\\")
a4=A.a5(a4,"%","\\%")
a4=a3.eP(a3.eQ(j,"ilike."+("%"+A.a5(a4,"_","\\_")+"%")))
w=28
return A.b(new A.kq(a4.a,a4.b,A.h3("supabase.postgrest"),a3.$ti).co(60).aH(0,B.f1),$async$b7_)
case 28:i=c7
for(a3=J.ag(i);a3.t();){h=a3.gC(a3)
J.bp(l,A.n(J.v(h,"id")),A.bV(h,g,a0))}t=2
w=27
break
case 25:t=24
c0=s.pop()
w=27
break
case 24:w=2
break
case 27:case 22:++a2
w=21
break
case 23:case 19:b8.length===d||(0,A.J)(b8),++a1
w=18
break
case 20:g=l
d=A.M(g).i("bs<2>")
b5=A.I(new A.bs(g,d),d.i("L.E"))
B.c.bg(b5,new C.dZ0(b8))
for(g=A.bX(b5,0,A.cv(e,"count",x.S),A.a3(b5).c),d=g.$ti,g=new A.ba(g,g.gD(0),d.i("ba<au.E>")),a0=x.s,d=d.i("au.E");g.t();){a3=g.d
if(a3==null)a3=d.a(a3)
a4=J.R(a3)
a7=a4.h(a3,"pergunta")
b6=B.b.p(A.n(a7==null?"":a7))
a7=a4.h(a3,"resposta")
b7=B.b.p(A.n(a7==null?"":a7))
if(b6.length===0||b7.length===0)continue
a7=A.n(a4.h(a3,"id"))
a8=A.a([],a0)
a9=a4.h(a3,"exemplo")
if(B.b.p(A.n(a9==null?"":a9)).length!==0)a8.push("Exemplo: "+B.b.p(A.n(a4.h(a3,"exemplo"))))
a9=a4.h(a3,"dica")
if(B.b.p(A.n(a9==null?"":a9)).length!==0)a8.push("Dica: "+B.b.p(A.n(a4.h(a3,"dica"))))
a9=a4.h(a3,"base_legal")
if(B.b.p(A.n(a9==null?"":a9)).length!==0)a8.push("Base legal: "+B.b.p(A.n(a4.h(a3,"base_legal"))))
a8=B.c.a5(a8,"\n")
a3=a4.h(a3,"tema")
f.push(new C.q0(a7,"flashcard",b6,B.t,-1,b7,a8,A.n(a3==null?c5:a3)))}case 17:u=A.bX(f,0,A.cv(c3,"count",x.S),x.c).bA(0)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$b7_,v)},
q0:function q0(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dRQ:function dRQ(d){this.a=d},
dYZ:function dYZ(d,e){this.a=d
this.b=e},
dZ1:function dZ1(d){this.a=d},
dZ_:function dZ_(){},
dZ0:function dZ0(d){this.a=d},
a78:function a78(d,e){this.c=d
this.a=e},
aN3:function aN3(d,e){var _=this
_.d=$
_.cr$=d
_.aA$=e
_.c=_.a=null},
c4U:function c4U(d){this.a=d},
Pj:function Pj(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
akC:function akC(d,e,f){var _=this
_.d=$
_.f=_.e=!0
_.r=10
_.w="m\xe9dia"
_.z=_.y=_.x=!1
_.Q=null
_.as=d
_.at=e
_.ax=f
_.c=_.a=null},
cn1:function cn1(d){this.a=d},
cn2:function cn2(d){this.a=d},
cn3:function cn3(){},
cn4:function cn4(d,e){this.a=d
this.b=e},
cn5:function cn5(d){this.a=d},
cna:function cna(d){this.a=d},
cnb:function cnb(){},
cnc:function cnc(){},
cnd:function cnd(){},
cne:function cne(){},
cnf:function cnf(d){this.a=d},
cng:function cng(d){this.a=d},
cn0:function cn0(d){this.a=d},
cnm:function cnm(d){this.a=d},
cnn:function cnn(d){this.a=d},
cnl:function cnl(d){this.a=d},
cno:function cno(d){this.a=d},
cnk:function cnk(d){this.a=d},
cnp:function cnp(d){this.a=d},
cnj:function cnj(d){this.a=d},
cnq:function cnq(d,e){this.a=d
this.b=e},
cni:function cni(d,e){this.a=d
this.b=e},
cnr:function cnr(d,e){this.a=d
this.b=e},
cnh:function cnh(d,e){this.a=d
this.b=e},
cn8:function cn8(d,e,f){this.a=d
this.b=e
this.c=f},
cn7:function cn7(d,e,f){this.a=d
this.b=e
this.c=f},
cn9:function cn9(d,e){this.a=d
this.b=e},
cn6:function cn6(d,e){this.a=d
this.b=e},
arX:function arX(){},
a9f:function a9f(d,e){this.a=d
this.b=e},
aAf:function aAf(d,e,f){this.a=d
this.b=e
this.c=f},
ble:function ble(d,e){this.a=d
this.b=e},
aAh:function aAh(d,e,f){this.c=d
this.d=e
this.a=f},
aKz:function aKz(d){this.a=d},
awW:function awW(d){this.a=d},
aAV:function aAV(d){this.a=d},
a08:function a08(d,e){this.a=d
this.b=e},
NS:function NS(d,e,f){this.a=d
this.b=e
this.c=f},
a5X:function a5X(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aLR:function aLR(d,e,f,g){var _=this
_.d=$
_.b3$=d
_.b1$=e
_.bS$=f
_.b5$=g
_.c=_.a=null},
c2w:function c2w(){},
c2u:function c2u(d,e,f){this.a=d
this.b=e
this.c=f},
c2t:function c2t(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c2s:function c2s(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c2v:function c2v(){},
aTp:function aTp(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
aTW:function aTW(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
arK:function arK(){},
a8w:function a8w(d,e){this.a=d
this.b=e},
a8x:function a8x(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aPm:function aPm(d,e,f,g){var _=this
_.d=$
_.b3$=d
_.b1$=e
_.bS$=f
_.b5$=g
_.c=_.a=null},
ca2:function ca2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ca1:function ca1(d,e,f){this.a=d
this.b=e
this.c=f},
b1V:function b1V(d,e,f,g,h,i,j,k,l){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.a=l},
dJt:function dJt(d){this.a=d},
dJu:function dJu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ask:function ask(){},
ah4:function ah4(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
b2B:function b2B(d,e,f,g){var _=this
_.e=_.d=$
_.b3$=d
_.b1$=e
_.bS$=f
_.b5$=g
_.c=_.a=null},
dKJ:function dKJ(d,e){this.a=d
this.b=e},
dKK:function dKK(d){this.a=d},
aPV:function aPV(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
aNh:function aNh(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
atY:function atY(){},
aeO(d,e){var w=null
return new O.a_C(w,d,e,w,w,w)}},D,V,A9,AP,AQ,W,X,Aa,AR,AS,Ab,AT,Y,AU,Z,Ac,AV,AW,AX,AY,AZ,F,B_,B0,B1,B2,B3,Ad,A_,E,Ae,Af,B4,B5,B6,B7,B8,B9,Ag,Ah,Ba,L,Bb,Bc,Bd,Be,Bf,Bg,Bh,Bi
J=c[1]
A=c[0]
B=c[2]
M=c[305]
A0=c[393]
A1=c[560]
N=c[291]
Ai=c[297]
Aj=c[655]
Ak=c[370]
O=c[288]
Al=c[281]
A2=c[299]
A3=c[302]
Am=c[640]
An=c[661]
Ao=c[676]
Ap=c[637]
Aq=c[597]
Ar=c[634]
P=c[312]
As=c[631]
H=c[433]
At=c[646]
Au=c[670]
Av=c[654]
Aw=c[675]
Ax=c[372]
Ay=c[632]
I=c[249]
Q=c[333]
Az=c[604]
R=c[659]
K=c[590]
AA=c[303]
AB=c[464]
AC=c[639]
AD=c[561]
A4=c[345]
AE=c[648]
A5=c[438]
AF=c[641]
AG=c[652]
AH=c[346]
A6=c[542]
AI=c[671]
S=c[311]
T=c[310]
U=c[309]
AJ=c[580]
AK=c[304]
AL=c[613]
A7=c[284]
AM=c[660]
G=c[229]
A8=c[524]
AN=c[633]
AO=c[389]
C=a.updateHolder(c[28],C)
D=c[630]
V=c[656]
A9=c[209]
AP=c[253]
AQ=c[642]
W=c[90]
X=c[636]
Aa=c[164]
AR=c[511]
AS=c[663]
Ab=c[664]
AT=c[442]
Y=c[376]
AU=c[653]
Z=c[657]
Ac=c[187]
AV=c[335]
AW=c[674]
AX=c[638]
AY=c[635]
AZ=c[665]
F=c[595]
B_=c[668]
B0=c[672]
B1=c[272]
B2=c[607]
B3=c[673]
Ad=c[645]
A_=c[242]
E=c[623]
Ae=c[344]
Af=c[387]
B4=c[522]
B5=c[504]
B6=c[603]
B7=c[395]
B8=c[643]
B9=c[662]
Ag=c[500]
Ah=c[644]
Ba=c[677]
L=c[650]
Bb=c[649]
Bc=c[669]
Bd=c[651]
Be=c[658]
Bf=c[647]
Bg=c[666]
Bh=c[667]
Bi=c[480]
C.yg.prototype={
aJ(){return A.a6(["rotulo",this.a,"url",this.b],x.N,x.z)}}
C.NU.prototype={}
C.K7.prototype={}
C.uU.prototype={
aJ(){var w,v,u,t=this,s=A.K(x.N,x.z)
s.n(0,"id",t.a)
s.n(0,"role",t.b)
s.n(0,"content",t.c)
s.n(0,"createdAt",t.d)
w=t.e
if(w.length!==0){v=A.a3(w).i("ab<1,U<c,@>>")
w=A.I(new A.ab(w,new C.bx3(),v),v.i("au.E"))
s.n(0,"sources",w)}w=t.w
v=w==null
if(v){u=t.r
u=u==null?null:u.c}else u=w
if(u!=null)s.n(0,"attachmentName",v?t.r.c:w)
return s}}
C.t6.prototype={
aJ(){var w=this,v=w.d,u=B.b.Z(new A.aL(A.ir(v,0),0,!1).cc(),0,10),t=w.c,s=A.a3(t).i("ab<1,U<c,@>>")
t=A.I(new A.ab(t,new C.bgn(),s),s.i("au.E"))
return A.a6(["id",w.a,"date",u,"title",w.b,"messages",t,"updatedAt",v],x.N,x.z)},
gaq(){return this.b}}
C.aHg.prototype={}
C.NP.prototype={}
C.E3.prototype={
q(d){return this.a},
$ibD:1}
C.abt.prototype={
J(){return new C.aU_(A.a([],x.k))}}
C.aU_.prototype={
m(){var w,v,u,t,s
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
s=t.db
if(s!=null){s.V(0)
t.db=null}t.o5()}this.a_()},
Pg(d){return this.bcH(d)},
bcH(d){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p
var $async$Pg=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:q=A.jV(d)
if(q==null){w=1
break}t=4
w=7
return A.b(A.jf(q,B.ei,null),$async$Pg)
case 7:t=2
w=6
break
case 4:t=3
p=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Pg,v)},
IA(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.a([],x.R)
for(w=this.d,v=e.r,u=d;u.length!==0;){t=$.ezx().bs(u)
if(t==null){m.push(new A.bn(u,n,n,B.a3,n,n,n,n,n,n,e))
break}s=t.b
r=s.index
if(r>0){q=B.b.Z(u,0,r)
m.push(new A.bn(q,n,n,B.a3,n,n,n,n,n,n,e))}if(s[1]!=null){q=s[2]
q.toString
p=A.Cl(A.pD(),n,-1,-1,n)
p.af=new C.cuA(this,q)
w.push(p)
q=s[1]
o=q
o.toString
q=B.b.p(o).length===0?"Abrir link":q
o=e.UL(A6.qL,B.l4)
m.push(new A.bn(q,n,p,B.j6,n,n,n,n,n,n,o))}else{q=s[3]
if(q!=null||s[4]!=null){q=q
if(q==null)q=s[4]
o=e.UH(B.q)
m.push(new A.bn(q,n,n,B.a3,n,n,n,n,n,n,o))}else{q=s[5]
if(q!=null){o=e.aSt(B.to)
m.push(new A.bn(q,n,n,B.a3,n,n,n,n,n,n,o))}else{q=s[6]
if(q!=null||s[7]!=null){q=q
if(q==null)q=s[7]
o=e.KI(B.bG)
m.push(new A.bn(q,n,n,B.a3,n,n,n,n,n,n,o))}else{q=s[8]
if(q!=null){o=e.c4g(F.eE,B.c_,"monospace",(v==null?16:v)-2,B.q)
m.push(new A.bn(q,n,n,B.a3,n,n,n,n,n,n,o))}else{q=s[9]
if(q!=null){q=q
q.toString
p=A.Cl(A.pD(),n,-1,-1,n)
p.af=new C.cuB(this,q)
w.push(p)
o=e.UL(A6.qL,B.l4)
m.push(new A.bn(q,n,p,B.j6,n,n,n,n,n,n,o))}}}}}}u=B.b.aw(u,r+s[0].length)}return m},
aA8(d){var w=B.b.p(d),v=x.e
w=A.I(new A.ab(A.a(B.b.Z(w,1,w.length-1).split("|"),x.s),new C.cuz(),v),v.i("au.E"))
return w},
A(b4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3="|"
b1.a.toString
w=D.ecS.cb(B.f)
v=w.r
if(v==null)v=16
u=A.bO(b4,B.bq)
u=u==null?b2:u.gbV()
t=(u==null?B.aM:u).b0(0,1)
s=B.k.K(24*t,24,40)
u=b1.a.c
r=A.h6(A.a5(u,"\r\n","\n"),A.V("\\|\\s*\\|\\s*(?=[^:\\s\\n-])",!0,!1,!1,!1),new C.cuC(),b2).split("\n")
u=x.p
q=A.a([],u)
for(p=v+1,o=v+3,n=v-2,m=x.s,l=x.E,k=0;j=r.length,k<j;){i=r[k]
h=B.b.p(i)
if(h.length===0){++k
continue}g=!1
if(B.b.R(h,b3))if(B.b.cT(h,b3)){g=i.length
if(1>g)A.az(A.fL(1,0,g,b2,b2))
g=A.dm(i,b3,1)}f=!1
if(g){g=k+1
if(g<j){g=r[g]
f=A.V("^\\|[\\s:\\-|]+\\|$",!0,!1,!1,!1)
g=B.b.p(g)
g=f.b.test(g)}else g=f}else g=f
if(g){e=b1.aA8(i)
k+=2
d=A.a([],l)
for(;;){g=!1
if(k<j){f=r[k]
a0=B.b.p(f)
if(B.b.R(a0,b3))if(B.b.cT(a0,b3)){g=f.length
if(1>g)A.az(A.fL(1,0,g,b2,b2))
g=A.dm(f,b3,1)}}if(!g)break
d.push(b1.aA8(r[k]));++k}a1=new A.at(B.a0,1,B.B,-1)
j=new A.ao(12,12)
g=new A.ao(12,12)
q.push(A.u(b2,new A.uo(new A.aC(g,g,g,g),B.a1,new A.q1(new C.cuD(b1,e,t,w,v,d),b2),b2),B.h,b2,b2,new A.r(b2,b2,new A.br(a1,a1,a1,a1),new A.aC(j,j,j,j),b2,b2,B.l),b2,b2,b2,Af.k6,b2,b2,b2,b2))
continue}if(B.b.R(h,"```")){a2=A.a([],m);++k
for(;;){if(!(k<j&&!B.b.R(B.b.p(r[k]),"```")))break
a2.push(r[k]);++k}++k
a1=new A.at(B.a0,1,B.B,-1)
j=new A.ao(12,12)
q.push(A.u(b2,O.jv(B.c.a5(a2,"\n"),b2,b2,w.c49(B.c_,"monospace",n,B.q),b2),B.h,b2,b2,new A.r(F.eE,b2,new A.br(a1,a1,a1,a1),new A.aC(j,j,j,j),b2,b2,B.l),b2,b2,b2,Af.k6,B.bc,b2,b2,1/0))
continue}a3=A.V("^(#{1,6})\\s+(.*)$",!0,!1,!1,!1).bs(h)
if(a3!=null){j=a3.b
a4=j[1].length
j=j[2]
j.toString
g=A.V("^[0-9]+[.)]\\s*",!0,!1,!1,!1)
a5=A.a5(j,g,"")
a6=a5.toLowerCase()
A:{j=!1
j=A.dm(a6,"resposta direta",0)
if(j){j=Ax.v2
break A}j=!1
if(!A.dm(a6,"fundamento",0))j=A.dm(a6,"base legal",0)
else j=!0
if(j){j=B.aV
break A}j=!1
j=A.dm(a6,"tabela",0)
if(j){j=B4.EF
break A}j=!1
j=A.dm(a6,"exemplo",0)
if(j){j=B5.lt
break A}j=!1
j=A.dm(a6,"pegadinha",0)
if(j){j=As.nS
break A}j=!1
j=A.dm(a6,"resumo",0)
if(j){j=B.d7
break A}j=B.fx
break A}j=A.am(j,B.o,b2,b2,b2,19)
g=w.UN(a4===1?o:p,B.d5)
f=b1.IA(a5,g)
q.push(new A.B(Ay.yd,A.F(A.a([j,B.N,new A.aN(1,B.P,C.aeO(new A.bn(b2,f,b2,B.a3,b2,b2,b2,b2,b2,b2,b2),g),b2)],u),B.i,b2,B.d,B.e,0,b2),b2));++k
continue}a7=A.V("^[-*\u2022]\\s+(.*)$",!0,!1,!1,!1).bs(h)
a8=A.V("^(\\d+)[.)]\\s+(.*)$",!0,!1,!1,!1).bs(h)
j=a7==null
if(!j||a8!=null){a9=!j?"\u2022":A.n(a8.b[1])+"."
b0=j?b2:a7.b[1]
if(b0==null){j=a8.b[2]
j.toString
b0=j}j=A.d(a9,b2,b2,b2,b2,b2,w.a7R(B.o,v,B.q),b2,b2,b2)
g=b1.IA(b0,w)
q.push(new A.B(D.b99,A.F(A.a([new A.aa(s,b2,j,b2),new A.aN(1,B.P,C.aeO(new A.bn(b2,g,b2,B.a3,b2,b2,b2,b2,b2,b2,b2),w),b2)],u),B.n,b2,B.d,B.e,0,b2),b2));++k
continue}if(B.b.R(h,"> ")){j=B.b.aw(h,2)
g=w.KI(B.bG)
j=b1.IA(j,g)
q.push(A.u(b2,C.aeO(new A.bn(b2,j,b2,B.a3,b2,b2,b2,b2,b2,b2,b2),g),B.h,b2,b2,D.aLl,b2,b2,b2,AN.kJ,B.pc,b2,b2,b2));++k
continue}if(h==="---"||h==="***"){q.push(D.b3Y);++k
continue}j=b1.IA(h,w)
q.push(new A.B(B6.N1,C.aeO(new A.bn(b2,j,b2,B.a3,b2,b2,b2,b2,b2,b2,b2),w),b2));++k}return new A7.jI(A.w(q,B.n,b2,B.d,B.e,0,B.j),b2)}}
C.aHr.prototype={}
C.Cq.prototype={
J(){var w=$.aB(),v=A.iA(0,!0,null,null),u=Date.now()
return new C.apy(new A.cq(B.b_,w),v,""+1000*u+"-"+B.eY.ky(1073741824),A.a([],x.T),A.a([],x.A))}}
C.apy.prototype={
gagW(){var w,v,u=this.ch
if(u===$){this.a.toString
w=$.b7V()
v=new A9.Xv(w)
u=this.ch=v}return u},
a2(){var w,v=this
v.a7()
w=A.I(D.cur,x.N)
B.c.b3D(w)
w=A.bX(w,0,A.cv(4,"count",x.S),A.a3(w).c).bA(0)
v.x!==$&&A.bQ()
v.x=w
v.d.sd8(0,v.a.c)
v.a01()
v.a0B()},
aI(d){var w,v
this.aS(d)
w=this.a.c
if(w!==d.c&&w.length!==0){v=this.d
v.sd8(0,w)
v.sva(A.tM(B.au,v.a.a.length))}},
m(){var w,v=this
v.gagW().i3()
w=v.d
w.a4$=$.aB()
w.Y$=0
v.e.m()
v.a_()},
a0B(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p
var $async$a0B=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
s.a.toString
w=6
return A.b(C.NG(),$async$a0B)
case 6:r=e
if(s.c!=null)s.l(new C.d6z(s,r))
u=1
w=5
break
case 3:u=2
p=t.pop()
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$a0B,v)},
a01(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$a01=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(A.bj(),$async$a01)
case 7:q=e
p=A.bh(J.v(q.a,"chat_juridico_hist_v2"))
if(p==null||p.length===0){w=1
break}o=B.R.bw(0,p,null)
if(!x.j.b(o)){w=1
break}n=A.a([],x.A)
for(k=J.ag(o);k.t();){m=k.gC(k)
l=C.eFe(m)
if(l!=null)J.be(n,l)}J.uc(n,new C.d6x())
if(r.c!=null)r.l(new C.d6y(r,n))
t=2
w=6
break
case 4:t=3
i=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a01,v)},
Jc(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Jc=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:l=r.r
if(l.length===0){w=1
break}p=B.c.gN(l).c
o=r.f
n=p.length>60?B.b.Z(p,0,60):p
l=A.I(l,x._)
l=A.a([new C.t6(o,n,l,Date.now())],x.A)
o=r.w
B.c.v(l,new A.W(o,new C.d7a(r),A.a3(o).i("W<1>")))
r.w=A.bX(l,0,A.cv(100,"count",x.S),x.G).bA(0)
t=4
w=7
return A.b(A.bj(),$async$Jc)
case 7:q=e
l=r.w
o=A.a3(l).i("ab<1,U<c,@>>")
l=A.I(new A.ab(l,new C.d7b(),o),o.i("au.E"))
w=8
return A.b(q.aW("String","chat_juridico_hist_v2",B.R.bo(l,null)),$async$Jc)
case 8:t=2
w=6
break
case 4:t=3
k=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Jc,v)},
a0U(){$.aO.p1$.push(new C.d6B(this))},
yj(d){var w=null,v=this.c.a0(x.q).f
v.a9v()
v.aQ(A.cX(w,w,w,B.y,B.wl,B.u,w,A.d(d,w,w,w,w,w,B.bu,w,w,w),w,B.ab,w,w,w,D.b6D,w,w,w,new A.bi(A.q(12),B.bo),w,w))},
amZ(){var w=this.a.e
if(w!=null)w.$0()},
ajZ(){this.l(new C.d75(this))},
bdj(d){this.l(new C.d64(this,d))
this.a0U()},
Qd(d){return this.bto(d)},
bto(d){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Qd=A.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.l(new C.d6H(s,d))
if(d.a===s.f)s.ajZ()
u=3
w=6
return A.b(A.bj(),$async$Qd)
case 6:r=f
o=s.w
n=A.a3(o).i("ab<1,U<c,@>>")
o=A.I(new A.ab(o,new C.d6I(),n),n.i("au.E"))
w=7
return A.b(r.aW("String","chat_juridico_hist_v2",B.R.bo(o,null)),$async$Qd)
case 7:u=1
w=5
break
case 3:u=2
l=t.pop()
q=A.a2(l)
p=A.ak(l)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$Qd,v)},
Ry(d){return this.bG8(d)},
aHF(){return this.Ry(null)},
bG8(a2){var w=0,v=A.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Ry=A.i(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:e={}
d=a2==null
a0=B.b.p(d?q.d.a.a:a2)
if(J.aq(a0)===0&&q.ax==null||q.Q){w=1
break}k=q.at
j=k!=null
if(j&&!k.a){q.yj(y.f)
w=1
break}if(j&&k.b===!1){q.amZ()
w=1
break}i=d?q.ax:null
q.l(new C.d6S(q,a0,i))
q.a0U()
q.Jc()
d=Date.now()
p=""+1000*d+"-"+B.eY.ky(1073741824)
q.as=p
e.a=""
e.b=null
e.c=new A.aL(A.ir(0,0),0,!1)
o=new C.d6X(e,q,new C.d6P(e,q,p))
t=4
h={}
d=q.r
k=A.a3(d).i("W<1>")
d=A.I(new A.W(d,new C.d6T(),k),k.i("L.E"))
d.$flags=1
n=d
h.a=null
q.a.toString
w=7
return A.b(C.av1(n,o),$async$Ry)
case 7:g=a4
h.a=g
if(q.c==null){r=[1]
w=5
break}q.l(new C.d6U(h,q,p))
r.push(6)
w=5
break
case 4:t=3
a1=s.pop()
m=A.a2(a1)
if(q.c==null){r=[1]
w=5
break}l=m instanceof C.E3?m.a:y.g
q.l(new C.d6V(q,l,a0))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
d=e.b
if(d!=null)d.V(0)
if(q.c!=null)q.l(new C.d6W(q))
q.Jc()
q.a0U()
w=r.pop()
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Ry,v)},
bgs(){var w=this,v=null,u=w.at,t=u!=null
if(t&&u.b===!1){w.amZ()
return}if(t&&!u.a){w.yj(y.f)
return}u=w.c
u.toString
A.dL(B.y,v,new C.d6e(w),v,u,!0,!0,!1,Q.pX,v,v,!1,!1,x.H)},
I3(d){return this.bsV(d)},
bsV(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$I3=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:m={}
m.a=null
t=4
r.a.toString
w=d==="camera"?7:9
break
case 7:w=10
return A.b(r.Il(),$async$I3)
case 10:w=8
break
case 9:w=11
return A.b(r.Tb(d),$async$I3)
case 11:case 8:q=f
p=m.a=q
t=2
w=6
break
case 4:t=3
l=s.pop()
if(r.c!=null)r.yj("N\xe3o consegui abrir o arquivo agora.")
w=1
break
w=6
break
case 3:w=2
break
case 6:if(p==null||r.c==null){w=1
break}if(p.b.length>11184810){r.yj("Arquivo maior que 8MB")
w=1
break}r.l(new C.d6C(m,r))
r.a.toString
w=12
return A.b(C.dTY(m.a),$async$I3)
case 12:n=f
if(r.c!=null&&r.ax===m.a)r.l(new C.d6D(r,n))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$I3,v)},
Tb(d){return this.bRY(d)},
bRY(d){var w=0,v=A.m(x.D),u,t=this,s,r,q,p
var $async$Tb=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:r=d==="pdf"
q=r?B.Oi:B.bce
w=3
return A.b(Ac.bmf(r?B.afA:null,q),$async$Tb)
case 3:p=f
if(p==null){u=null
w=1
break}w=4
return A.b(p.n_(),$async$Tb)
case 4:s=f
if(s.length>8388608){if(t.c!=null)t.yj("Arquivo maior que 8MB")
u=null
w=1
break}r=p.a
u=new C.NU(C.euN(r),B.lZ.gk8().bL(s),r)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Tb,v)},
Il(){return this.bvg()},
bvg(){var w=0,v=A.m(x.D),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Il=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m={}
m.a=null
t=4
k=m
w=7
return A.b(W.dUE(),$async$Il)
case 7:q=k.a=e
t=2
w=6
break
case 4:t=3
l=s.pop()
q=m.a=D.cB7
w=6
break
case 3:w=2
break
case 6:w=J.bE(q)?8:9
break
case 8:w=10
return A.b(Ac.bmf(null,B.a2I),$async$Il)
case 10:o=e
if(o==null){u=null
w=1
break}w=11
return A.b(o.n_(),$async$Il)
case 11:n=e
if(n.length>8388608){if(r.c!=null)r.yj("Arquivo maior que 8MB")
u=null
w=1
break}m=o.a
u=new C.NU(C.euN(m),B.lZ.gk8().bL(n),m)
w=1
break
case 9:q=r.c
if(q==null){u=null
w=1
break}m=A.bm(new C.d6N(m),null,x.l)
u=A.af(q,!1).al(m)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Il,v)},
a3t(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$a3t=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.CW)r.cx=B.b.p(r.d.a.a)
q=new C.d6Z(r)
t=4
w=7
return A.b(r.gagW().wf(new C.d70(r),new C.d71(q),new C.d72(q)),$async$a3t)
case 7:if(r.c!=null)r.l(new C.d73(r))
t=2
w=6
break
case 4:t=3
m=s.pop()
n=A.a2(m)
if(n instanceof A9.T2){p=n
if(r.c==null){w=1
break}r.l(new C.d74(r))
p.toString
r.yj("Permiss\xe3o de microfone negada ou indispon\xedvel")}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a3t,v)},
aJ0(d){var w,v,u=null,t=x.p,s=A.a([D.bbG],t)
if(d!=null)s.push(A.bd(u,u,u,u,Ar.Ps,u,u,d,u,u,A.ih(u,F.eE,u,u,u,u,u,u,u,u,u,u,u,u,B.wg,u,u,u,u,u),"Fechar",u))
s=A.u(u,A.F(s,B.i,u,B.d,B.e,0,u),B.h,u,u,AY.BM,u,u,u,u,Y.ed,u,u,u)
w=P.dd(D.bxk,D.fjF,X.ayD,new C.d78(this,d),A.c_(B.o,u,u,u,u,u,u,Ap.kh,u,u,new A.bi(A.q(12),B.A),u,u,u))
v=this.w.length
return A.u(u,A.cp(!0,A.w(A.a([s,new A.B(D.b6Q,w,u),D.aC0,A.a1(v===0?D.dlU:A.jR(!0,u,u,new C.d79(this,d),v,u,u,u,B.f4,u,u,B.C),1)],t),B.i,u,B.d,B.e,0,B.j),B.W,!0),B.h,u,u,AX.XJ,u,1/0,D.fhZ,u,u,u,u,300)},
bKI(){return this.aJ0(null)},
bdQ(){var w=this.c
w.toString
B1.HG(B.D.j(0.5),!0,"Fechar conversas",w,new C.d69(this),new C.d6a(),B.cR,x.H)},
bqe(d){var w=new A.aL(A.ir(d,0),0,!1),v=new C.d6A()
return A.n(v.$1(A.dk(w)))+"/"+A.n(v.$1(A.cK(w)))+"/"+A.cO(w)},
A(d){var w,v,u=this,t=null,s=A.ae(d,B.Y,x.w).w,r=x.p,q=A.a([u.bkM(d)],r),p=u.at
if(p!=null&&!p.a)q.push(u.btH(AC.a3h,"Entre na sua conta para usar o Chat Jur\xeddico. A conversa fica salva neste aparelho."))
p=u.at
if(p!=null&&p.b===!1)q.push(u.aDo(Am.yZ,"O Chat Jur\xeddico faz parte de Estudos Jur\xeddicos Premium.","Ver Premium",u.gbWi()))
p=u.r.length
if(p===0&&!u.Q)p=u.bt2()
else{w=u.Q&&!u.y?1:0
w=A.jR(!0,t,u.e,new C.d7c(u),p+w,t,t,B.HT,B.ad,t,t,B.C)
p=w}q.push(A.a1(p,1))
q.push(u.blg(d))
v=A.w(q,B.i,t,B.d,B.e,0,B.j)
return A.bC(t,B.M,s.a.a>=1024?A.F(A.a([u.bKI(),A.a1(v,1)],r),B.i,t,B.d,B.e,0,t):v,t,t,D.fj8)},
bkM(d){var w,v,u,t,s,r=this,q=null,p=x.w,o=A.ae(d,B.by,p).w.r.b
p=A.ae(d,B.Y,p).w
w=B.M.j(0.95)
v=B.a0.j(0.7)
u=B.o.j(0.15)
t=A.q(999)
s=x.p
t=A.a([new A.dV(new C.d6k(r,d),"Voltar",D.fbu),B.N,A.a1(A.aR(A.u(q,D.dOX,B.h,q,q,new A.r(u,q,A.ah(B.o,1),t,q,q,B.l),q,q,D.fkm,q,AF.N8,q,q,q),q,q,q),1)],s)
if(p.a.a<1024)B.c.v(t,A.a([B.N,r.az2("Conversas do Chat Jur\xeddico",B.yJ,r.gbdP()),B.N,r.az2("Nova conversa",D.bsR,r.gbHO())],s))
return A.u(q,A.F(t,B.i,q,B.d,B.e,0,q),B.h,q,new A.aE(0,1/0,64+o,1/0),new A.r(w,q,new A.br(B.A,B.A,new A.at(v,1,B.B,-1),B.A),q,q,q,B.l),q,q,q,q,new A.P(16,o+9.6,16,8),q,q,q)},
az2(d,e,f){var w=null,v=B.b4.j(0.8)
return A.pv(A.b3(!1,B.H,!0,w,A.aG(!1,w,!0,new A.aa(44,44,A.am(e,B.f,w,w,w,20),w),B.bb,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),B.h,v,0,w,w,B.bb,w,w,B.U),d)},
aDo(d,e,f,g){var w=null,v=B.o.j(0.12),u=A.a([A.am(d,B.o,w,w,w,18),B.N,A.a1(A.d(e,w,w,w,w,w,B.AS,w,w,w),1)],x.p)
if(f!=null)u.push(A.dr(A.d(f,w,w,w,w,w,w,w,w,w),w,w,w,g,w,w))
return A.u(w,A.F(u,B.i,w,B.d,B.e,0,w),B.h,v,w,w,w,w,w,w,AQ.jw,w,w,1/0)},
btH(d,e){return this.aDo(d,e,null,null)},
bt2(){var w,v,u,t,s,r,q=null,p=A.d("Fa\xe7a perguntas sobre leis, artigos, s\xfamulas ou envie um documento para an\xe1lise.",q,q,q,q,q,A.ad(q,q,B.a4,q,q,q,q,q,q,q,q,15.5,q,q,q,q,1.25,!0,q,q,q,q,q,q,q,q),B.I,q,q),o=x.p,n=A.a([],o),m=this.x
m===$&&A.e()
w=m.length
v=x.O
u=0
for(;u<m.length;m.length===w||(0,A.J)(m),++u){t=m[u]
s=A.d(t,q,q,q,q,q,q,q,q,q)
r=new A.ao(999,999)
n.push(A_.HX(q,F.eE.j(0.5),new A.z("chat-sugestao-"+t,v),s,B.AS,new C.d6F(this,t),B.pc,new A.bi(new A.aC(r,r,r,r),B.A),new A.at(B.a0.j(0.7),1,B.B,-1)))}return A.dn(A.w(A.a([D.foG,B.aa,B.L,D.eu6,B.L,new A.b6(new A.aE(0,340,0,1/0),p,q),B.ki,A.cE(B.n1,n,B.aX,q,8,8)],o),B.i,q,B.d,B.e,0,B.j),q,B.E,q,Ak.hz,q,q,!1,B.C)},
biP(d){var w,v,u,t,s,r,q,p,o=this,n=null
if(d.b==="user"){w=o.c
w.toString
w=A.ae(w,B.Y,x.w).w
v=B.o.j(0.15)
u=A.ah(B.o.j(0.4),1)
t=x.p
s=A.a([],t)
r=d.w
q=r==null
if(q){p=d.r
p=p==null?n:p.c}else p=r
if(p!=null){t=A.a([A.F(A.a([D.bvi,B.bC,new A.bR(1,B.ap,A.d(q?d.r.c:r,n,1,B.x,n,n,B.bx,n,n,n),n)],t),B.i,n,B.d,B.F,0,n)],t)
if(d.c.length!==0)t.push(B.ai)
B.c.v(s,t)}t=d.c
if(t.length!==0)s.push(new A7.jI(O.jv(t,n,n,D.e5Y,n),n))
s.push(D.aBW)
return new A.bM(B.aE,n,n,A.u(n,A.w(s,B.n,n,B.d,B.e,0,B.j),B.h,n,new A.aE(0,w.a.a*0.85,0,1/0),new A.r(v,n,u,D.aIc,n,n,B.l),n,n,n,B8.a0S,Y.ed,n,n,n),n)}w=A.ah(B.a0,1)
v=A.q(16)
u=x.p
t=A.a([new C.abt(d.c,n)],u)
s=d.f==null
if(s){r=d.a
q=A.hf(n,n,n,n,n,n,n,n,n,B.f,n,D.auG,n,n,new A.bi(A.q(999),B.A),B.bo,n,n,B.bj,n)
q=A.a([B.z,Ag.k4,B.L,A.F(A.a([A.a1(A.fA(D.buC,new A.z("chat-fontes-"+r,x.O),A.d("Fontes usadas ("+o.aE_(d).length+")",n,1,B.x,n,n,n,n,n,n),new C.d6g(o,d),q),1),B.ag,A.a1(new C.a78(new C.d6h(o,d),n),1)],u),B.i,n,B.d,B.e,0,n)],u)
if(o.y&&r===B.c.gam(o.r).a)q.push(new A.bM(B.a2,n,n,A.n5(D.btK,n,Ah.ayy,new C.d6i(o),n),n))
B.c.v(t,q)}if(!s){s=o.Q?n:new C.d6j(o,d)
B.c.v(t,A.a([B.z,Ag.k4,B.Z,A.cM(B.cN,n,s,A.c_(B.d_,n,n,n,n,n,n,n,n,n,new A.bi(A.q(999),B.A),n,n,n))],u))}return A.u(n,A.w(t,B.n,n,B.d,B.e,0,B.j),B.h,n,n,new A.r(B.y,n,w,v,n,n,B.l),n,n,n,D.a0H,Y.ed,n,n,1/0)},
aE_(d){var w,v,u,t,s,r=new C.d6J(),q=A.I(d.e,x.x),p=new A.ab(q,new C.d6M(r),A.a3(q).i("ab<1,c>")).di(0)
for(w=A.V("art\\.\\s*[0-9]+[\xbao\xb0]?(?:-[A-Z])?(?:\\s*,?\\s*\xa7\\s*[0-9]+[\xbao\xb0]?)?\\s+d[aoe]\\s+[^,.;\\n)]+",!1,!1,!1,!1).hf(0,d.c),w=new A.nW(w.a,w.b,w.c),v=x.F;w.t();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s=B.b.p(t)
if(p.E(0,r.$1(s)))q.push(new C.yg(s,null))}return q},
bn3(d){var w,v,u=null,t={},s=this.r,r=B.c.kv(s,new C.d6b(d))
t.a=""
for(w=r-1;w>=0;--w){v=s[w]
if(v.b==="user"){t.a=v.c
break}}s=this.c
s.toString
A.dL(B.y,u,new C.d6c(t,this,d),u,s,!0,!0,!0,Q.pX,u,u,!1,!1,x.H)},
bdI(d){var w=null,v=this.aE_(d),u=this.c
u.toString
A.dL(B.y,w,new C.d67(d,v),w,u,!0,!0,!0,Q.pX,w,w,!1,!1,x.H)},
blg(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.ae(d,B.by,x.w).w,k=x.p,j=A.a([],k)
if(n.ax!=null&&n.ay!=null){w=A.ah(B.f.j(0.1),1)
v=A.q(16)
u=n.ay
t=A.bB(m,m,m,m,m,m,m,m,m,Ad.wz,u.a?"Analisando: ":"Identificado: ")
u=u.b
u=A.a([A.F(A.a([A.a1(A.eO(A.bB(A.a([t,A.bB(m,m,m,m,m,m,m,m,m,A.ad(m,m,B.f.j(0.85),m,m,m,m,m,m,m,m,12,m,m,m,m,1.35,!0,m,m,m,m,m,m,m,m),u)],x.R),m,m,m,m,m,m,m,m,m,m),m,m,m,m,m),1),A.bd(m,m,m,m,Ah.a4H,m,m,new C.d6q(n),m,m,m,"Remover anexo",B.dN)],k),B.n,m,B.d,B.e,0,m)],k)
t=n.ay
if(!t.a&&t.c.length!==0){t=A.a([],k)
for(s=n.ay.c,r=s.length,q=0;q<s.length;s.length===r||(0,A.J)(s),++q){p=s[q]
o=A.d(p,m,m,m,m,m,D.edC,m,m,m)
t.push(A_.HX(m,B.o.j(0.15),m,o,m,new C.d6r(n,p),m,m,new A.at(B.o.j(0.35),1,B.B,-1)))}t.push(A_.HX(m,B.f.j(0.05),m,D.ero,m,new C.d6s(n),m,m,new A.at(B.f.j(0.15),1,B.B,-1)))
B.c.v(u,A.a([B.L,A.cE(B.aG,t,B.aX,m,6,6)],k))}w=A.u(m,A.w(u,B.n,m,B.d,B.e,0,B.j),B.h,m,m,new A.r(B.y,m,w,v,m,m,B.l),m,m,m,B.bl,B.bc,m,m,1/0)
v=A.ah(B.a0,1)
u=A.q(12)
B.c.v(j,A.a([w,new A.bM(B.a2,m,m,A.u(m,A.F(A.a([D.btU,B.aW,new A.b6(D.aJc,A.d(n.ax.c,m,1,B.x,m,m,At.mV,m,m,m),m),B.bC,A.aG(!1,m,!0,D.bA_,m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.d6t(n),m,m,m,m,m,m,m)],k),B.i,m,B.d,B.F,0,m),B.h,m,m,new A.r(F.eE,m,v,u,m,m,B.l),m,m,m,B.bM,B.fh,m,m,m),m)],k))}if(n.CW)j.push(D.dll)
w=F.eE.j(0.85)
v=A.ah(B.a0,1)
u=A.q(28)
t=A.bd(m,m,m,m,D.bu0,m,m,n.gbgr(),m,m,m,"Anexar arquivo",m)
s=n.d
j.push(A.u(m,A.F(A.a([t,A.a1(A.d3(m,B.t,!1,m,!0,B.u,m,A.d5(),s,m,m,m,m,m,2,A.em(m,B.jW,m,B.pf,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.bQ,n.CW?"Ouvindo\u2026 fale agora":"Pergunte sobre leis, artigos...",m,m,m,m,m,!0,m,m,m,m,!0,!0,!1,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),B.E,!0,m,m,!0,m,!1,m,B.aT,m,m,m,D.fgI,m,m,m,m,m,5,1,m,!1,"\u2022",m,new C.d6u(),m,new C.d6v(n),m,!1,m,m,!1,m,!0,m,B.an,m,m,m,m,m,m,m,m,m,m,m,D.e8P,!0,B.ah,m,B.b1,m,B.IH,m,m),1),B.bC,new A.f2(s,new C.d6w(n),m,m,x.d0)],k),B.dg,m,B.d,B.e,0,m),B.h,m,m,new A.r(w,m,v,u,m,m,B.l),m,m,m,m,B.dT,m,m,m))
return A.u(m,A.w(j,B.i,m,B.d,B.F,0,B.j),B.h,m,m,Bf.KP,m,m,m,m,new A.P(12,8,12,12+l.r.d),m,m,m)}}
C.UN.prototype={
J(){return new C.apw()}}
C.apw.prototype={
a2(){this.a7()
this.Pf()},
Pf(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Pf=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:o=W.eg0(J.avR(r.a.c,new C.d4I(),new C.d4J(r)),B.dMG,!1)
t=4
q=o
w=7
return A.b(q.CH(q.a.CW),$async$Pf)
case 7:w=r.c==null?8:9
break
case 8:w=10
return A.b(o.m(),$async$Pf)
case 10:w=1
break
case 9:r.l(new C.d4K(r,o))
t=2
w=6
break
case 4:t=3
n=s.pop()
if(r.c!=null)r.l(new C.d4L(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Pf,v)},
m(){var w=this.d
if(w!=null)w.m()
this.a_()},
Tv(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$Tv=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=r.d
if(k==null||r.e){w=1
break}r.l(new C.d4M(r))
t=4
w=7
return A.b(k.uT(),$async$Tv)
case 7:q=e
w=8
return A.b(q.n_(),$async$Tv)
case 8:p=e
o=r.c
if(o==null){w=1
break}if(J.aq(p)>8388608){o.a0(x.q).f.aQ(D.dWY)
r.l(new C.d4N(r))
w=1
break}n=B.lZ.gk8().bL(p)
m=q.b.length===0?"foto.jpg":q.b
A.af(o,!1).aK(new C.NU("image/jpeg",n,m))
t=2
w=6
break
case 4:t=3
j=s.pop()
if(r.c!=null){r.l(new C.d4O(r))
r.c.a0(x.q).f.aQ(D.dWi)}w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Tv,v)},
A(d){var w,v,u,t=this,s=null,r=t.d,q=A3.dK(d)?64:s
q=A.eT(s,B.D,s,s,s,s,s,A3.dK(d)?A.f6(s,new C.d4P(d)):s,q,s,D.epu,s)
w=t.f
if(w!=null)w=A.aR(new A.B(B.c5,A.d(w,s,s,s,s,s,B.bu,B.I,s,s),s),s,s,s)
else if(r==null||!r.a.a)w=AV.fN
else{w=A.cN(0,new W.a7n(r,s),s,0,0,0)
v=t.e
u=v?s:t.gbVq()
v=v?D.dVp:D.bxh
u=new A.aK(B.Q,s,B.X,B.u,A.a([w,A.b9(32,A.aR(I.yj(s,v,D.fhu,u,A.ih(s,B.o,s,s,s,s,s,s,s,s,s,s,s,s,D.dUo,s,s,s,s,s),"Tirar foto"),s,s,s),s,s,0,0,s,s)],x.p),s)
w=u}return A.bC(q,B.D,w,s,s,s)}}
C.aim.prototype={
J(){return new C.ain(null,null)}}
C.ain.prototype={
gHB(){var w,v=this,u=v.d
if(u===$){w=A.bJ(null,B.nC,null,1,null,v)
v.d!==$&&A.aW()
v.d=w
u=w}return u},
aAj(d){var w,v,u=this
if(d!=null)u.e=d
if(!u.e||u.r||!u.f){w=u.gHB()
w.aR(0)
v=w.x
v===$&&A.e()
if(v===0)w.sB(0,0.18)}else{w=u.gHB()
v=w.r
if(!(v!=null&&v.a!=null))w.hC(0)}},
aAi(){return this.aAj(null)},
ah(){var w,v=this
v.b4()
w=v.c
w.toString
v.f=A.nP(w).a
w=v.c
w.toString
v.r=A.ae(w,B.ak,x.w).w.ax
v.aAi()},
m(){this.gHB().m()
this.b8F()},
Ph(d,e){var w,v=this.gHB().x
v===$&&A.e()
w=v*60
if(w<d)return 0
return B.k.a3(w-d,e)/e},
A(d){var w=A.ae(d,B.Y,x.w).w.a.a,v=w>=640?340:Math.min(320,Math.max(264,w-48))
return A.Cf(this.gbn4(),new A.da(new A.aa(v,v*0.94,A.cU(this.gHB(),new C.c5z(this,v),null,null),D.fgh),null))}}
C.al7.prototype={
J(){return new C.aSJ(null,null)}}
C.aSJ.prototype={
gC0(){var w,v=this,u=v.d
if(u===$){w=A.bJ(null,A1.md,null,1,null,v)
v.d!==$&&A.aW()
v.d=w
u=w}return u},
ah(){var w,v,u=this
u.b4()
w=u.c
w.toString
if(A.ae(w,B.ak,x.w).w.ax){w=u.gC0()
w.aR(0)
w.sB(0,0)}else{w=u.gC0()
v=w.r
if(!(v!=null&&v.a!=null))w.hC(0)}},
a2(){this.a7()
this.e=A.nQ(AE.MN,new C.cr_(this))},
m(){var w=this.e
if(w!=null)w.V(0)
this.gC0().m()
this.b9s()},
A(d){var w,v,u,t,s,r=this,q=null,p=D.afP[r.f],o=B.o.j(0.1),n=A.ah(B.o.j(0.25),1),m=A.q(12),l=r.gC0(),k=x.p
m=A.a([A.F(A.a([A.u(q,A.cU(l,new C.cqW(r),B2.Pm,q),B.h,q,q,new A.r(o,q,n,m,q,q,B.l),q,28,q,q,q,q,q,28),B.ag,A.a1(A.w(A.a([A.d(p.a,q,1,B.x,q,q,AB.fl,q,q,q),B.aN,A.d(p.b,q,1,B.x,q,q,AJ.q8,q,q,q)],k),B.n,q,B.d,B.e,0,B.j),1),A.cU(l,new C.cqX(r),q,q)],k),B.i,q,B.d,B.e,0,q),B.z],k)
for(o=[D.dJk,D.dH1,D.dIE],n=o.length,w=0;w<n;++w){v={}
u=o[w]
v.a=v.b=null
v.b=u.b
v.a=u.c
t=new A.ao(999,999)
B.c.v(m,A.a([new A.wi(u.a,q,B.a2,A.u(q,new A.DB(new C.cqY(v,r),q,l,q),B.a1,q,q,new A.r(B.o.j(0.1),q,q,new A.aC(t,t,t,t),q,q,B.l),q,8,q,q,q,q,q,q),q),B.L],k))}o=A.a([],x.Z)
for(s=0;s<3;++s){n=D.afP[s]
l=r.f
if(s<l)l=D.b9Y
else l=s===l?D.b9X:D.b9W
o.push(new C.aAf(n.a,l,n.b))}m.push(new C.aAh(o,B.o,q))
m.push(B.L)
m.push(D.aBX)
return new A.bM(B.a2,q,q,A.u(q,A.w(m,B.n,q,B.d,B.e,0,B.j),B.h,q,D.aJm,q,q,q,q,D.a0H,D.b97,q,q,q),q)}}
C.aLZ.prototype={
aj(d,e){var w=new A.ac(0,0,0+e.a,0+e.b),v=new C.c2F()
d.dI(w,-2.35,1.57,!1,v.$1(0.4))
d.dI(w,0.79,1.57,!1,v.$1(0.4))
d.dI(w,2.36,1.57,!1,v.$1(0.15))
d.dI(w,-0.79,1.57,!1,v.$1(0.15))},
bl(d){return!1}}
C.aPH.prototype={
aj(b9,c0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=null,b4=c0.a,b5=b4/2,b6=c0.b,b7=b6/2,b8=new A.x(b5,b7)
for(w=this.b,v=0;v<34;++v){u=2.6+B.m.a3(v,4)*0.7
u=Math.cos(B.k.a3(w+B.m.a3(v,7)*0.41,u)/u*2*3.141592653589793)
t=B.m.a3(v,3)
$.as()
s=new A.cG(B.aH,B.ay,B.aP,B.aS,B.aK)
s.r=B.f.j(0.14+0.58*(0.5-0.5*u)).gB(0)
b9.aX(new A.x((v*53+11)%97/100*b4,(v*37+7)%93/100*b6),0.7+t*0.45,s)}r=A.en(b8,b6*1.02,b4*1.12)
b4=$.as()
b6=A.aD()
u=this.c
t=x.W
b6.sdP(new A.jr(B.v,0.5,B.O,b3,0,A.a([E.iO.j(0.2+0.08*u),B.o.j(0.24),E.a_M.j(0.15),B.K],t),D.cv0,b3).dU(0,r))
b9.j4(r,b6)
for(b6=0.1*u,s=0.16+b6,q=x.v,p=w/11*2*3.141592653589793,o=0;o<5;++o){n=A.a([],q)
m=new A.bo(b4.r,B.a8,b3,b3,n)
l=p+o*2*3.141592653589793/5
for(k=0;k<=42;++k){j=k/42
i=b5*(0.98-0.72*j)
h=l+2.5*j
b4=b5+Math.cos(h)*i
g=b7+Math.sin(h)*i*0.8
if(k===0){b4=new A.ci(b4,g)
n.push(b4)
g=m.f
if(g!=null)b4.bx(g)
m.bD()}else{b4=new A.b2(b4,g)
n.push(b4)
g=m.f
if(g!=null)b4.bx(g)
m.bD()}}b4=$.as()
n=new A.cG(B.aH,B.ay,B.aP,B.aS,B.aK)
n.b=B.aC
n.c=1.1
n.d=B.b7
n.r=((o&1)===0?E.iO:B.o).j(s).gB(0)
b9.b6(m,n)}for(b4=b5*0.98,v=0;v<42;++v){f=2.7+B.m.a3(v,6)*0.48
e=B.k.a3(w+B.k.a3(v*0.29,3.4),f)/f
d=B.ec.a8(0,e)
h=v*2.399963+2.9*d
i=b4*Math.pow(1-d,0.86)
q=Math.cos(h)
n=Math.sin(h)
if(e<0.16)a0=0.95*e/0.16
else a0=e>0.84?0.9*(1-e)/0.16:0.9
g=B.m.a3(v,3)
a1=Math.max(0.45,(1.5+g*0.65)*(1-0.82*d))
a2=new A.cG(B.aH,B.ay,B.aP,B.aS,B.aK)
g=g===0?E.iM:E.iO
a2.r=g.j(B.k.K(a0,0,1)).gB(0)
b9.aX(new A.x(b5+q*i,b7+n*i*0.8),a1,a2)}for(b4=[-1,1],q=b4.length,b6=0.2+b6,n=b5*0.1,g=b5-n,n=b5+n,a3=0;a3<q;++a3){a4=b4[a3]
a5=A.wQ(new A.x(g,b7),new A.x(n,b7+a4*b5*0.78))
a1=new A.cG(B.aH,B.ay,B.aP,B.aS,B.aK)
a2=a4<0
a6=a2?B.aY:B.aQ
a2=a2?B.aQ:B.aY
a1.sdP(new A.aY(a6,a2,B.O,A.a([E.iM.j(b6),B.o.j(0.1),B.K],t),b3,b3).dU(0,a5))
a1.y=B.yy
b9.j4(a5,a1)}b4=b9.c
J.bF(b4.save())
b4.translate(b5,b7)
b9.h8(0,-w/22*2*3.141592653589793)
b6=b5*1.28
a7=A.en(B.G,b6,b6)
for(b6=[D.dKr,D.dKt,D.dKY,D.dL3],t=b6.length,a3=0;a3<t;++a3){q=b6[a3].a
a8=q[0]
a9=q[1]
a0=q[2]
b0=q[3]
q=new A.cG(B.aH,B.ay,B.aP,B.aS,B.aK)
q.b=B.aC
q.c=b0
q.d=B.b7
q.r=E.iM.j(a0).gB(0)
b9.dI(a7,a8,a9,!1,q)}b4.restore()
for(b6=b5*0.035,t=b5+0,w=w/6*2*3.141592653589793,q=-b5,n=-b7,g=0.12566370614359174+p*0.035,p=3.392920065876977-p*0.025,b1=0;b1<7;++b1){b2=b1/6
b0=b5*(1.96-0.78*b2)
a5=A.en(new A.x(t,b7+b6*b2),b0*0.3,b0)
a1=A.aH(B.o,E.iM,b2)
a1.toString
J.bF(b4.save())
b4.translate(b5,b7)
b4.rotate((-0.055+0.018*Math.sin(w))*180/3.141592653589793,0,0)
b4.translate(q,n)
a2=new A.cG(B.aH,B.ay,B.aP,B.aS,B.aK)
a2.b=B.aC
a2.c=7.5-4.6*b2
a2.d=B.b7
a2.r=a1.j(0.16+0.48*b2).gB(0)
b9.dI(a5,g,2.8902652413026098,!1,a2)
a2=new A.cG(B.aH,B.ay,B.aP,B.aS,B.aK)
a2.b=B.aC
a2.c=5.8-3.4*b2
a2.d=B.b7
a2.r=a1.j(0.1+0.34*b2).gB(0)
b9.dI(a5,p,2.638937829015426,!1,a2)
b4.restore()}b4=A.aD()
b4.b=B.aC
b4.c=1.3
b4.r=E.iM.j(0.58+0.24*u).gB(0)
b9.aX(b8,b5*0.335,b4)
b4=A.aD()
b4.b=B.aC
b4.c=4
b4.r=E.iO.j(s).gB(0)
b4.y=B.a22
b9.aX(b8,b5*0.365,b4)},
bl(d){return d.b!==this.b||d.c!==this.c}}
C.as2.prototype={
m(){var w=this,v=w.aA$
if(v!=null)v.T(0,w.gcU())
w.aA$=null
w.a_()},
aT(){this.ba()
this.c1()
this.cV()}}
C.asI.prototype={
m(){var w=this,v=w.aA$
if(v!=null)v.T(0,w.gcU())
w.aA$=null
w.a_()},
aT(){this.ba()
this.c1()
this.cV()}}
C.q0.prototype={
aJ(){var w=this
return A.a6(["id",w.a,"tipo",w.b,"pergunta",w.c,"alternativas",w.d,"gabarito",w.e,"resposta",w.f,"explicacao",w.r,"tema",w.w],x.N,x.z)}}
C.a78.prototype={
J(){return new C.aN3(null,null)}}
C.aN3.prototype={
gPi(){var w,v=this,u=v.d
if(u===$){w=A.bJ(null,B.qW,null,1,null,v)
v.d!==$&&A.aW()
v.d=w
u=w}return u},
ah(){var w,v,u=this
u.b4()
w=u.c
w.toString
if(A.ae(w,B.ak,x.w).w.ax){w=u.gPi()
w.aR(0)
w.sB(0,0)}else{w=u.gPi()
v=w.r
if(!(v!=null&&v.a!=null))w.hC(0)}},
m(){this.gPi().m()
this.b8z()},
A(d){var w=null,v=A.ae(d,B.ak,x.w).w,u=A.q(999),t=A.a([P.dd(D.bzG,D.flq,D.emn,this.a.c,A.c_(B.o,w,w,w,w,B.f,w,D.auG,w,w,new A.bi(A.q(999),B.A),w,w,B.bj))],x.p)
if(!v.ax)t.push(A.cN(0,new A.dS(!0,A.cU(this.gPi(),new C.c4U(this),w,w),w),w,0,0,0))
return A.dR(u,new A.aK(B.Q,w,B.X,B.u,t,w),B.a1,w)}}
C.Pj.prototype={
J(){var w=x.S
return new C.akC(D.adt,A.K(w,w),A.ar(w))}}
C.akC.prototype={
gTs(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=new A.cq(new A.ej(w,B.dF,B.cv),$.aB())}return v},
m(){var w=this.gTs()
w.a4$=$.aB()
w.Y$=0
this.a_()},
gaAk(){var w=this
return C.b5M(B.b.p(w.gTs().a.a))+"|"+w.e+"|"+w.f+"|"+w.r+"|"+w.w},
In(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$In=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:e=B.b.p(r.gTs().a.a)
if(J.aq(e)!==0)k=!r.e&&!r.f
else k=!0
if(k){r.l(new C.cn1(r))
w=1
break}r.l(new C.cn2(r))
t=4
j={}
w=7
return A.b(A.bj(),$async$In)
case 7:q=a2
p=A.bh(J.v(q.a,"chat_pratica_cache_v1"))
k=x.N
i=x.z
o=p==null?A.K(k,i):A.bV(x.f.a(B.R.bw(0,p,null)),k,i)
n=J.v(o,r.gaAk())
j.a=null
w=x.j.b(n)&&J.c5(n)?8:10
break
case 8:m=A.a([],x.r)
for(k=J.ag(n);k.t();){l=k.gC(k)
if(C.eiz(l)!=null){i=C.eiz(l)
i.toString
J.be(m,i)}}h=m
j.a=h
r.z=J.c5(h)
w=9
break
case 10:m=r.a
k=r.e
i=r.f
g=r.r
g=B.m.K(g,1,m.d?20:5)
a0=j
w=11
return A.b(C.f26().$5$dificuldade$flashcards$quantidade$questoes$tema(r.w,i,g,k,e),$async$In)
case 11:h=a0.a=a2
w=J.c5(h)?12:13
break
case 12:m=r.gaAk()
k=J.bI(h,new C.cn3(),x.P)
k=A.I(k,k.$ti.i("au.E"))
J.bp(o,m,k)
w=14
return A.b(q.aW("String","chat_pratica_cache_v1",B.R.bo(o,null)),$async$In)
case 14:case 13:case 9:if(r.c==null){w=1
break}r.l(new C.cn4(j,r))
t=2
w=6
break
case 4:t=3
d=s.pop()
if(r.c==null){w=1
break}r.l(new C.cn5(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$In,v)},
C1(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$C1=A.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:if(J.bE(r.as)||r.y){w=1
break}r.l(new C.cna(r))
q=B.b.p(r.gTs().a.a)
p="Chat: "+A.n(q)
t=4
w=7
return A.b(A.bj(),$async$C1)
case 7:o=a7
g=J.bK(r.as,new C.cnb())
f=A.I(g,g.$ti.i("L.E"))
n=f
g=J.bK(r.as,new C.cnc())
e=A.I(g,g.$ti.i("L.E"))
m=e
w=J.aq(n)!==0?8:9
break
case 8:g=n
d=A.a3(g).i("ab<1,c>")
g=A.I(new A.ab(g,new C.cnd(),d),d.i("au.E"))
d=x.N
a0=x.K
l=A.a6(["origem","chat_juridico","tema",q,"questao_ids",g,"quantidade",J.aq(n)],d,a0)
a1=o.fj("questoes_cadernos_locais_v1")
k=a1==null?A.a([],x.s):a1
J.be(k,B.R.bo(A.a6(["id","local-"+Date.now(),"nome",p,"descricao","Pr\xe1tica criada a partir do Chat Jur\xeddico","cor","#E61942","filtros",l,"created_at",new A.aL(Date.now(),0,!1).d5().cc()],d,a0),null))
w=10
return A.b(o.aW("StringList","questoes_cadernos_locais_v1",k),$async$C1)
case 10:t=12
g=$.b4().b
g===$&&A.e()
j=g
g=j.gaP().e.a
i=g==null?null:g.r
w=i!=null?15:16
break
case 15:w=17
return A.b(j.a1("questoes_cadernos").eO(0,A.a6(["user_id",i.a,"nome",p,"descricao","Pr\xe1tica criada a partir do Chat Jur\xeddico","cor","#E61942","icone","notebook","filtros",l,"total_estimado",J.aq(n)],d,a0)),$async$C1)
case 17:case 16:t=4
w=14
break
case 12:t=11
a4=s.pop()
w=14
break
case 11:w=4
break
case 14:case 9:w=J.aq(m)!==0?18:19
break
case 18:a3=o.fj("flashcards_decks_locais_v1")
h=a3==null?A.a([],x.s):a3
g=Date.now()
d=m
a0=A.a3(d).i("ab<1,c>")
d=A.I(new A.ab(d,new C.cne(),a0),a0.i("au.E"))
J.be(h,B.R.bo(A.a6(["id","local-"+g,"nome",p,"tema",q,"card_ids",d,"created_at",new A.aL(Date.now(),0,!1).d5().cc()],x.N,x.K),null))
w=20
return A.b(o.aW("StringList","flashcards_decks_locais_v1",h),$async$C1)
case 20:case 19:if(r.c==null){w=1
break}r.l(new C.cnf(r))
t=2
w=6
break
case 4:t=3
a5=s.pop()
if(r.c==null){w=1
break}r.l(new C.cng(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$C1,v)},
Q9(d,e,f){var w=null,v=A.d(d,w,w,w,w,w,w,w,w,w)
return AK.km(B.y,w,v,w,A.ad(w,w,e?B.f:B.a4,w,w,w,w,w,w,w,w,w,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),new C.cn0(f),w,e,B.o,w,w,B.bo)},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=x.w,g=A.ae(d,B.Y,h).w
h=A.ae(d,B.fp,h).w
w=x.p
v=A.F(A.a([D.bxU,B.ag,D.bbq,A.bd(i,i,i,i,A5.et,i,i,new C.cnm(d),i,i,i,"Fechar",i)],w),B.i,i,B.d,B.e,0,i)
u=A.d3(i,B.t,!1,i,!0,B.u,i,A.d5(),j.gTs(),i,i,i,i,i,2,D.bCr,B.E,!0,i,i,!0,i,!1,i,B.aT,i,i,i,D.fgn,i,i,i,i,i,1,i,i,!1,"\u2022",i,i,i,i,i,!1,i,i,!1,i,!0,i,B.an,i,i,i,i,i,i,i,i,i,i,i,H.bY,!0,B.ah,i,B.b1,i,i,i,i)
t=j.e&&j.f
t=j.Q9("Quest\xf5es e flashcards",t,new C.cnn(j))
s=j.e&&!j.f
s=j.Q9("S\xf3 quest\xf5es",s,new C.cno(j))
r=!j.e&&j.f
r=A.cE(B.aG,A.a([t,s,j.Q9("S\xf3 flashcards",r,new C.cnp(j))],w),B.aX,i,8,8)
s=A.a([],w)
for(q=0;q<3;++q){p=D.c93[q]
s.push(j.Q9(""+p+" itens",j.r===p,new C.cnq(j,p)))}for(q=0;q<3;++q){o=D.c9a[q]
s.push(j.Q9(o,j.w===o,new C.cnr(j,o)))}t=A.cE(B.aG,s,B.aX,i,8,8)
s=A.d(j.a.d?"Pr\xe1tica com quest\xf5es e flashcards reais do banco, at\xe9 20 itens.":"Plano gratuito pratica at\xe9 5 itens. Premium libera at\xe9 20.",i,i,i,i,i,D.eb1,i,i,i)
n=j.x?i:j.gbvy()
m=A.c_(B.o,i,i,i,i,B.f,i,D.dUw,i,i,i,i,i,B.bj)
l=j.x
k=l?Bb.TL:D.byS
u=A.a([u,B.a7,r,B.a7,t,B.Z,s,B.a7,P.dd(k,D.flf,A.d(l?"Montando pr\xe1tica":"Gerar pr\xe1tica",i,i,i,i,i,i,i,i,i),n,m)],w)
t=j.Q
if(t!=null)B.c.v(u,A.a([B.z,A.d(t,i,i,i,i,i,AR.ayf,i,i,i)],w))
if(J.c5(j.as)){t=J.aq(j.as)
s=j.z?", do cache deste aparelho":""
s=A.a1(A.d(""+t+" itens"+s,i,i,i,i,i,L.B0,i,i,i),1)
t=A.a([B.J,A.F(A.a([s,A.n5(D.bxq,D.fku,Bd.Jp,j.y?i:j.gbn5(),i)],w),B.i,i,B.d,B.e,0,i)],w)
for(s=A.h2(j.as,0,x.c),r=J.ag(s.a),s=s.b,n=new A.fP(r,s);n.t();){m=n.c
m=m>=0?new A.X(s+m,r.gC(r)):A.az(A.df())
t.push(j.bDV(0,m.a,m.b))}B.c.v(u,t)}return A.cp(!0,new A.b6(new A.aE(0,1/0,0,g.a.b*0.88),new A.B(new A.P(0,0,0,h.f.d),A.w(A.a([new A.B(D.b83,v,i),new A.bR(1,B.ap,A.bv(!0,i,u,i,i,AG.Nu,i,i,B.C,!0),i)],w),B.i,i,B.d,B.F,0,B.j),i),i),B.W,!0)},
bDV(d,a0,a1){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.at.h(0,a0),j=m.ax.k(0,a0),i=A.ah(B.a0,1),h=A.q(14),g=a1.b==="questao",f=""+(a0+1),e=x.p
f=A.a([A.d(g?"Quest\xe3o "+f:"Flashcard "+f,l,l,l,l,l,B.q7,l,l,l),B.L,A.d(a1.c,l,l,l,l,l,D.axh,l,l,l)],e)
if(g){g=A.a([B.Z],e)
for(w=A.h2(a1.d,0,x.N),v=J.ag(w.a),w=w.b,u=new A.fP(v,w),t=a1.e,s=k==null;u.t();){r={}
q=u.c
q=q>=0?new A.X(w+q,v.gC(v)):A.az(A.df())
r.a=null
p=r.a=q.a
o=s?new C.cn8(r,m,a0):l
if(s)n=B.a0
else if(p===t)n=D.aXS
else n=p===k?B.o:B.a0
n=A.hf(B.a2,l,l,l,l,l,l,l,l,B.f,l,l,l,l,l,new A.at(n,1,B.B,-1),l,l,B.bj,l)
g.push(new A.B(B.bM,A.fv(A.d(A.ff(65+r.a)+". "+q.b,l,l,l,l,l,l,l,l,l),l,o,n),l))}if(!s){w=A.a([A.d(k===t?"Voc\xea acertou.":"Gabarito: alternativa "+A.ff(65+t)+".",l,l,l,l,l,H.bY,l,l,l)],e)
v=a1.r
if(v.length!==0)B.c.v(w,A.a([B.ai,A.d(v,l,l,l,l,l,D.Vo,l,l,l)],e))
B.c.v(g,w)}B.c.v(f,g)}else{g=A.a([B.Z],e)
if(!j)g.push(A.fv(D.ei9,l,new C.cn9(m,a0),A.hf(l,l,l,l,l,l,l,l,l,B.f,l,l,l,l,l,B.bo,l,l,B.bj,l)))
else{w=A.a([A.d(a1.f,l,l,l,l,l,D.axh,l,l,l)],e)
v=a1.r
if(v.length!==0)B.c.v(w,A.a([B.ai,A.d(v,l,l,l,l,l,D.Vo,l,l,l)],e))
B.c.v(g,w)}B.c.v(f,g)}return A.u(l,A.w(f,B.n,l,B.d,B.e,0,B.j),B.h,l,l,new A.r(B.M,l,i,h,l,l,B.l),l,l,l,AL.p9,B.b9,l,l,l)}}
C.arX.prototype={
m(){var w=this,v=w.aA$
if(v!=null)v.T(0,w.gcU())
w.aA$=null
w.a_()},
aT(){this.ba()
this.c1()
this.cV()}}
C.a9f.prototype={
P(){return"EstadoEtapaEstudos."+this.b}}
C.aAf.prototype={
gaq(){return this.a}}
C.ble.prototype={
P(){return"EstadoEntregaEstudos."+this.b}}
C.aAh.prototype={
A(d){var w,v,u,t,s,r=A.a([],x.a)
for(w=this.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
switch(t.b.a){case 0:s=D.TX
break
case 1:s=D.Iq
break
case 2:s=D.av8
break
case 3:s=D.Ir
break
default:s=null}r.push(new C.NS(t.a,s,t.c))}return new C.a5X(r,this.d,D.aUT,26,20,K.fR,null)},
gdz(){return K.fR}}
C.aKz.prototype={
A(d){switch(2){case 2:break}return new C.a8x(D.b3a,16,null,B.a4,B.o,D.aY_,B.Dh,B.qU,null)},
gdz(){return B.Dh}}
C.awW.prototype={
A(d){return new C.ah4(null,null,B.o,8,22,AU.a1s,B.p6,K.fR,B.hP,!1,"Professor digitando",null)},
gdz(){return K.fR}}
C.aAV.prototype={
aay(d,e){return this.a},
aat(d,e){return this.a},
q(d){return"FixedColumnWidth("+A.nZ(this.a)+")"}}
C.a08.prototype={
P(){return"StepStatus."+this.b}}
C.NS.prototype={}
C.a5X.prototype={
J(){return new C.aLR(A.ar(x.y),null,1,!1)}}
C.aLR.prototype={
ga5n(){var w,v=this,u=v.d
if(u===$){w=A.bJ(null,A1.md,null,1,null,v)
v.d!==$&&A.aW()
v.d=w
u=w}return u},
axz(){var w,v=this
if(B.c.aN(v.a.c,new C.c2w())){w=v.c
w.toString
N.q7(w,v.ga5n(),0.2)}else v.ga5n().aR(0)},
ah(){this.b8k()
this.axz()},
aI(d){this.aS(d)
this.axz()},
m(){this.ga5n().m()
this.b8l()},
A(d){var w,v,u,t,s=A.a([],x.p)
for(w=A.h2(this.a.c,0,x.u),v=J.ag(w.a),w=w.b,u=new A.fP(v,w);u.t();){t=u.c
t=t>=0?new A.X(w+t,v.gC(v)):A.az(A.df())
s.push(this.bQC(d,t.b,t.a===this.a.c.length-1))}return A.w(s,B.as,null,B.d,B.F,0,B.j)},
bQC(a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=A.aw(a2).ax,f=M.ij(a2,i.a.w),e=a3.b,d=e===D.Iq||e===D.Ir,a0=a3.a,a1=e.b
if(d)a1=a1+", "+a3.c
w=e===D.Iq||e===D.Ir
v=e===D.av8?1:0
u=x.t
t=B.k.a6(f.a*1.4)
s=a4?0:i.a.r
r=e.a>=2?1:0
q=x.i
r=A.fp(new C.c2t(i,e,f,g),h,B.ac,f,h,h,new A.aM(h,r,u),q)
p=e===D.TX?0.5:1
o=i.a.f
n=g.k3
m=A.d(a0,h,h,h,h,h,A.ad(h,h,n,h,h,h,h,h,h,h,h,16.5,h,h,B.T,h,1.3,!0,h,h,h,h,h,h,h,h),h,h,h)
l=d?1:0
k=g.rx
j=x.p
return A.b5(h,h,h,A.fp(new C.c2u(i,a4,g),new A.B(new A.P(0,0,0,s),A.F(A.a([r,B.cd,A.a1(A.qR(A.w(A.a([new A.b6(new A.aE(0,1/0,o,1/0),new A.bM(B.a2,h,1,m,h),h),A.fp(new C.c2v(),new A.B(AO.mi,A.d(a3.c,h,h,h,h,h,A.ad(h,h,k==null?n:k,h,h,h,h,h,h,h,h,14,h,h,h,h,1.35,!0,h,h,h,h,h,h,h,h),h,h,h),h),A0.dH,f,h,h,new A.aM(h,l,u),q)],j),B.n,h,B.d,B.e,0,B.j),B.ac,f,p),1)],j),B.n,h,B.d,B.e,0,h),h),B.ac,new A.aS(t),h,h,new A.aM(h,v,u),q),!1,h,h,h,h,!0,h,!1,h,h,h,h,h,h,h,h,h,h,h,h,a0,h,h,w,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.S,a1)}}
C.aTp.prototype={
aj(d,e){var w,v,u=this,t=u.c,s=t/2,r=t+4,q=e.b-4
if(q<=r)return
$.as()
w=A.aD()
w.c=2.5
w.d=B.b7
w.r=u.e.gB(0)
d.bR(new A.x(s,r),new A.x(s,q),w)
t=u.b
if(t>0){v=u.d
w.r=v.gB(v)
d.bR(new A.x(s,r),new A.x(s,r+(q-r)*t),w)}},
bl(d){return d.b!==this.b||!d.d.u(0,this.d)||!d.e.u(0,this.e)}}
C.aTW.prototype={
aj(a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a1.f_(B.G),f=a1.gdu()/2-1.5,e=$.as(),d=A.aD()
d.b=B.aC
d.c=2.6
d.d=B.b7
d.e=B.c8
d.r=i.r.gB(0)
a0.aX(g,f,d)
w=i.c
if(w>0&&i.d<1){v=i.b
u=v.x
u===$&&A.e()
t=(0.9+0.7*Math.sin(u*3.141592653589793*2)+0.5)*w
w=A.fw(g,f)
v=v.x
u=B.ec.a8(0,i.d)
s=i.f
d.r=s.gB(s)
a0.dI(w,v*3.141592653589793*4-1.5707963267948966,t+(6.283185307179586-t)*u,!1,d)}w=i.d
if(w<=0)return
r=Av.wm.a8(0,w)
v=A.aD()
u=i.f
v.r=u.gB(u)
a0.aX(g,(f+1.3)*r,v)
q=Aj.a5s.a8(0,w)
p=f*0.92
w=x.v
v=g.a
u=g.b
s=p*0.5
e=e.r
if(i.e){o=new A.bo(e,B.a8,h,h,A.a([],w))
o.I(new A.ci(v,u-s))
o.I(new A.b2(v,u+p*0.12))
o.I(new A.ci(v,u+p*0.52))
o.I(new A.b2(v,u+p*0.53))}else{o=new A.bo(e,B.a8,h,h,A.a([],w))
o.I(new A.ci(v-p*0.45,u+p*0.03))
o.I(new A.b2(v-p*0.1,u+p*0.38))
o.I(new A.b2(v+s,u-p*0.34))}for(e=A.og(o),v=A.a([],x.L),u=new A.oh(e,!1,v),s=e.a,n=i.w;u.t();){m=u.c
if(m===0||u.f)A.az(A.js('PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".'));--m
u.hh()
l=v[m].b
l===$&&A.e()
l=l.a.length()
k=e.b
j=A.a([],w)
d.r=n.gB(n)
a0.b6(new A.bo(s,k,h,new A.d9([new A.y9(u,m),0,l*q,!0]),j),d)}},
bl(d){return!0}}
C.arK.prototype={
aT(){var w=this
w.ba()
w.dR()
w.b3$.ar(0,w.gdS())},
ah(){var w,v,u,t,s=this
s.b4()
w=s.c
w.toString
s.bS$=S.fn(w)
w=s.c
w.toString
v=T.fu(w)
if(s.b5$&&!v)for(w=s.b3$,w=A.ce(w,w.r,A.M(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b5$=v},
m(){var w=this,v=w.b1$
if(v!=null)v.T(0,w.gdH())
w.b1$=null
w.a_()}}
C.a8w.prototype={
P(){return"DeliveryStatus."+this.b}}
C.a8x.prototype={
J(){return new C.aPm(A.ar(x.y),null,1,!1)}}
C.aPm.prototype={
ga0n(){var w,v=this,u=v.d
if(u===$){w=A.bJ(null,v.a.y,null,1,null,v)
v.d!==$&&A.aW()
v.d=w
u=w}return u},
aC4(){var w,v=this
if(v.a.c===D.b39){w=v.c
w.toString
N.q7(w,v.ga0n(),0.125)}else v.ga0n().aR(0)},
ah(){this.b8Y()
this.aC4()},
aI(d){this.aS(d)
if(d.c!==this.a.c)this.aC4()},
m(){this.ga0n().m()
this.b8Z()},
A(d){var w=null,v=A.aw(d),u=this.a,t=u.c,s=t===D.b3b,r=s?0:t.a,q=M.ij(d,u.x)
return A.b5(w,w,w,A.fp(new C.ca2(this,s,q,v.ax),w,B.ac,new A.aS(B.k.a6(q.a*Math.max(1,r))),w,w,new A.aM(w,r,x.t),x.i),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,t.b,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,B.S,w)}}
C.b1V.prototype={
aj(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=e.b,j=new C.dJt(l)
$.as()
w=A.aD()
w.b=B.aC
v=l.e
w.c=v
w.d=B.b7
w.e=B.c8
u=l.d
t=B.k.K(1-j.$1(0)*2,0,1)*(1-B.k.K(u,0,1))
if(t>0){s=new A.x(k*0.9,k*0.5)
r=k*0.33*t
q=l.b.x
q===$&&A.e()
p=q*3.141592653589793*2-1.5707963267948966
q=l.f
w.r=q.j(q.a*t).gB(0)
d.aX(s,r,w)
d.bR(s,s.ak(0,A2.BO(p,r*0.62)),w)
d.bR(s,s.ak(0,A2.BO(p/12,r*0.42)),w)}q=new C.dJu(l,k,d,w)
o=j.$1(1)
n=k*0.18
m=(l.c-2)*2
q.$3(n*(1-o),j.$1(0),B.k.K(m,0,1))
q.$3(k*0.38,o,B.k.K(m-1,0,1))
if(u>0){s=new A.x(k*0.9,k*0.5)
j=A.aD()
j.r=l.w.gB(0)
d.aX(s,k*0.4*u,j)
j=s.an(0,new A.x(0,k*0.17*u))
q=s.ak(0,new A.x(0,k*0.03*u))
m=l.x
w.r=m.gB(0)
d.bR(j,q,w)
n=s.ak(0,new A.x(0,n*u))
q=A.aD()
q.r=m.gB(0)
d.aX(n,v*0.62*u,q)}},
bl(d){return!0}}
C.ask.prototype={
aT(){var w=this
w.ba()
w.dR()
w.b3$.ar(0,w.gdS())},
ah(){var w,v,u,t,s=this
s.b4()
w=s.c
w.toString
s.bS$=S.fn(w)
w=s.c
w.toString
v=T.fu(w)
if(s.b5$&&!v)for(w=s.b3$,w=A.ce(w,w.r,A.M(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b5$=v},
m(){var w=this,v=w.b1$
if(v!=null)v.T(0,w.gdH())
w.b1$=null
w.a_()}}
C.ah4.prototype={
J(){return new C.b2B(A.ar(x.y),null,1,!1)}}
C.b2B.prototype={
ga6l(){var w,v=this,u=v.d
if(u===$){w=A.bJ(null,v.a.x,null,1,null,v)
v.d!==$&&A.aW()
v.d=w
u=w}return u},
ga60(){var w,v=this,u=v.e
if(u===$){w=A.bJ(null,B.nB,null,1,null,v)
v.e!==$&&A.aW()
v.e=w
u=w}return u},
bWB(){this.a.toString
var w=this.c
w.toString
N.q7(w,this.ga6l(),0)},
ah(){var w,v,u=this
u.bb6()
w=u.ga60()
if(w.gbt(0)===B.bA){v=u.c
v.toString
Ai.on(v,w)}u.bWB()},
aI(d){this.aS(d)
this.ga6l().e=this.a.x},
m(){this.ga6l().m()
this.ga60().m()
this.bb7()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.aw(d),k=M.ij(d,n.a.y)
n.a.toString
w=n.ga60()
v=n.a
u=v.r
t=v.z
s=v.w
r=v.as
v=v.f
q=n.ga6l()
p=n.a
o=p.e
v=A.b5(m,m,m,A.cF(m,m,m,new C.aPV(q,o,p.f,q),new A.al(v*5.2,v*2.4)),!1,m,m,m,m,!1,m,!1,m,m,m,m,m,m,m,m,m,m,m,D.fig,r,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.S,m)
return A.cU(w,new C.dKJ(n,B.ho),A.cF(new Al.JH(k,t,B.ho,B.u,new A.B(s,new A.fc(v,k,m,D.bCD,V.a5r,A.oI(),new C.dKK(B.ho),m),m),m),m,m,new C.aNh(l.ax.k2,u,!1,m),B.aA),m)}}
C.aPV.prototype={
aj(d,e){var w,v,u,t,s,r,q,p,o,n,m
for(w=this.d,v=w/2,u=e.a-w,t=e.b,s=t-v,w=t-w,t=this.c,r=t.a,q=this.b,p=0;p<3;++p){o=q.x
o===$&&A.e()
n=B.k.a3(o-p*0.13,1)
m=n<0.5?Math.sin(n*2*3.141592653589793):0
$.as()
o=new A.cG(B.aH,B.ay,B.aP,B.aS,B.aK)
o.r=t.j(r*(0.5+0.5*m)).gB(0)
d.aX(new A.x(v+p*u/2,s-m*w),v*(0.88+0.16*m),o)}},
bl(d){return!d.c.u(0,this.c)||d.d!==this.d}}
C.aNh.prototype={
aj(d,e){var w,v=e.a,u=e.b,t=Math.min(this.c,Math.min(v,u)/2),s=new A.ao(t,t),r=new A.bo($.as().r,B.a8,null,null,A.a([],x.v))
r.I(new A.ci(t,0))
w=v-t
r.I(new A.b2(w,0))
r.j1(new A.x(v,t),s)
r.I(new A.b2(v,u-t))
r.j1(new A.x(w,u),s)
r.I(new A.b2(t,u))
r.I(new A.eC(t*0.55,u,t*0.38,u-t*0.16))
r.I(new A.eC(t*0.05,u+1,-t*0.3,u))
r.I(new A.eC(0,u-t*0.28,0,u-t*0.72))
r.I(new A.b2(0,t))
r.j1(new A.x(t,0),s)
r.I(new A.du())
w=A.aD()
w.r=this.b.gB(0)
d.b6(r,w)},
bl(d){var w
if(d.b.u(0,this.b))w=d.c!==this.c
else w=!0
return w}}
C.atY.prototype={
aT(){var w=this
w.ba()
w.dR()
w.b3$.ar(0,w.gdS())},
ah(){var w,v,u,t,s=this
s.b4()
w=s.c
w.toString
s.bS$=S.fn(w)
w=s.c
w.toString
v=T.fu(w)
if(s.b5$&&!v)for(w=s.b3$,w=A.ce(w,w.r,A.M(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b5$=v},
m(){var w=this,v=w.b1$
if(v!=null)v.T(0,w.gdH())
w.b1$=null
w.a_()}}
var z=a.updateTypes(["~()","a9<~>()","C(uU)","C(t6)","U<c,@>(t6)","C(q0)","c(q0)","U<c,@>(yg)","U<c,@>(uU)","K7()","p(t6,t6)","UN(A)","c(yg)","Pj(A)","~([C?])","U<c,@>(q0)","C(NS)","c(c)","a9<N<q0>>({dificuldade!c,flashcards!C,quantidade!p,questoes!C,tema!c})"])
C.e23.prototype={
$1(d){var w,v=d.dB(0),u=D.d6r.h(0,v.toLowerCase())
if(u==null)return v
if(v===v.toUpperCase())return u.toUpperCase()
w=v[0]
if(w===w.toUpperCase())return u[0].toUpperCase()+B.b.aw(u,1)
return u},
$S:14}
C.e1O.prototype={
$1(d){return B.b.p(d)},
$S:6}
C.e1P.prototype={
$1(d){return d.length!==0},
$S:1}
C.bx3.prototype={
$1(d){return d.aJ()},
$S:z+7}
C.bgn.prototype={
$1(d){return d.aJ()},
$S:z+8}
C.dTZ.prototype={
$0(){var w=this.a
return new C.K7(!1,B.b.R(w.a,"image/")?y.n:'Documento "'+w.c+'" anexado e pronto para an\xe1lise.',D.QW)},
$S:z+9}
C.e3M.prototype={
b_W(d,e){var w=0,v=A.m(x.cB),u,t=2,s=[],r=this,q,p,o,n
var $async$$2=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
w=7
return A.b(r.b.a1(d).aB(0,"status, expires_at").ab("user_id",r.c.a).i0("status",e).jq("expires_at.is.null,expires_at.gt."+r.d).co(1).aH(0,B.bh),$async$$2)
case 7:q=g
p=J.c5(q)
u=p
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
r.a.a=!0
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$2,v)},
$2(d,e){return this.b_W(d,e)},
$S:608}
C.cuA.prototype={
$0(){return this.a.Pg(this.b)},
$S:0}
C.cuB.prototype={
$0(){return this.a.Pg(this.b)},
$S:0}
C.cuz.prototype={
$1(d){return B.b.p(d)},
$S:6}
C.cuC.prototype={
$1(d){return"|\n|"},
$S:14}
C.cuD.prototype={
$2(d,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.b,e=f.length
if(e===0)e=1
w=Math.max(a0.b/e,B.k.K(112*h.c,112,180))
v=A.K(x.S,x.bA)
for(u=0;u<e;++u)v.n(0,u,new C.aAV(w))
t=x.p
s=A.a([],t)
for(r=f.length,q=h.a,p=h.d,o=h.e-2,n=0;n<f.length;f.length===r||(0,A.J)(f),++n){u=f[n]
m=p.UN(o,B.q)
l=q.IA(u,m)
s.push(new A.B(B.dT,C.aeO(new A.bn(g,l,g,B.a3,g,g,g,g,g,g,g),m),g))}s=A.a([new G.ks(D.aK8,s)],x.d)
for(r=h.f,m=r.length,n=0;n<r.length;r.length===m||(0,A.J)(r),++n){k=r[n]
l=A.a([],t)
for(u=0;u<f.length;++u){j=u<k.length?k[u]:""
i=p.UN(o,B.q)
j=q.IA(j,i)
l.push(new A.B(B.dT,C.aeO(new A.bn(g,j,g,B.a3,g,g,g,g,g,g,g),i),g))}s.push(new G.ks(g,l))}return A.dn(new A.aa(w*e,g,G.a0m(D.dXV,s,v,A8.uS,A8.tl),g),g,B.E,g,g,g,g,!1,B.a9)},
$S:197}
C.bJN.prototype={
$3(d,e,f){return this.a.$1(d)},
$C:"$3",
$R:3,
$S:212}
C.bJO.prototype={
$4(d,e,f,g){var w,v,u=null
if(this.a||A.ae(d,B.ak,x.w).w.ax)return g
w=A.dq(B.qP,e,D.b21)
v=x.I
return A.hg(new A.da(new A.c9(D.aK5,B.aw,new A.pu(e.gbt(e)===B.bT&&f.gbt(f)===B.bA,g,u),u),u),new A.aZ(w,new A.aM(B.kZ,B.G,v),v.i("aZ<bq.T>")),u,!0)},
$C:"$4",
$R:4,
$S:193}
C.dTk.prototype={
$1(d){return C.elU(this.b,null,this.a)},
$S:1434}
C.d6z.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.d6x.prototype={
$2(d,e){return B.m.ac(e.d,d.d)},
$S:z+10}
C.d6y.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.d7a.prototype={
$1(d){return d.a!==this.a.f},
$S:z+3}
C.d7b.prototype={
$1(d){return d.aJ()},
$S:z+4}
C.d6B.prototype={
$1(d){var w=this.a.e,v=w.f
if(v.length!==0){v=B.c.gdm(v).Q
v.toString
w.fn(v,B.ce,B.eI)}},
$S:5}
C.d75.prototype={
$0(){var w=this.a,v=Date.now()
w.f=""+1000*v+"-"+B.eY.ky(1073741824)
B.c.a9(w.r)
w.d.cl(0,B.bO)
w.ay=w.ax=null},
$S:0}
C.d64.prototype={
$0(){var w=this.a,v=this.b
w.f=v.a
w=w.r
B.c.a9(w)
B.c.v(w,v.c)},
$S:0}
C.d6H.prototype={
$0(){var w=this.a,v=w.w,u=A.a3(v).i("W<1>")
v=A.I(new A.W(v,new C.d6G(this.b),u),u.i("L.E"))
return w.w=v},
$S:0}
C.d6G.prototype={
$1(d){return d.a!==this.a.a},
$S:z+3}
C.d6I.prototype={
$1(d){return d.aJ()},
$S:z+4}
C.d6S.prototype={
$0(){var w=this.a,v=Date.now(),u=B.eY.ky(1073741824),t=Date.now(),s=this.c,r=s==null?null:s.c
w.r.push(new C.uU(""+1000*v+"-"+u,"user",this.b,t,D.G2,null,s,r))
w.d.cl(0,B.bO)
w.ay=w.ax=null
w.Q=!0},
$S:0}
C.d6P.prototype={
$0(){var w,v,u,t,s=this.a
s.b=null
w=this.b
if(w.c==null||s.a.length===0)return
w.l(new C.d6R(w,this.c,s.a))
v=new A.aL(Date.now(),0,!1)
u=w.e.f
if(u.length!==0){t=B.c.gdm(u).at
t.toString
u=B.c.gdm(u).Q
u.toString
u=t>u-240&&B.m.ag(v.cL(s.c).a,1000)>=350}else u=!1
if(u){s.c=v
w.a0U()}},
$S:0}
C.d6R.prototype={
$0(){var w,v,u,t=this.a
t.y=!0
t=t.r
w=this.b
v=B.c.kv(t,new C.d6Q(w))
u=new C.uU(w,"assistant",this.c,Date.now(),D.G2,null,null,null)
if(v<0)t.push(u)
else t[v]=u},
$S:0}
C.d6Q.prototype={
$1(d){return d.a===this.a},
$S:z+2}
C.d6X.prototype={
$1(d){var w,v=this
if(v.b.c==null||d.length===0||d===v.a.a)return
w=v.a
w.a=d
if(w.b==null)w.b=A.cD(D.b54,v.c)},
$S:2}
C.d6T.prototype={
$1(d){return d.f==null},
$S:z+2}
C.d6U.prototype={
$0(){var w,v,u,t,s=this.b
s.z=s.y=!1
s=s.r
u=this.c
w=B.c.kv(s,new C.d6O(u))
t=this.a
v=new C.uU(u,"assistant",t.a.a,Date.now(),t.a.b,null,null,null)
if(w<0)s.push(v)
else s[w]=v},
$S:0}
C.d6O.prototype={
$1(d){return d.a===this.a},
$S:z+2}
C.d6V.prototype={
$0(){var w=Date.now()
this.a.r.push(new C.uU(""+1000*w+"-"+B.eY.ky(1073741824),"assistant",this.b,Date.now(),D.G2,this.c,null,null))},
$S:0}
C.d6W.prototype={
$0(){var w=this.a
w.y=w.Q=!1
w.as=null},
$S:0}
C.d6e.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=A.a([],x.p)
for(w=[D.dKK,D.dKu],v=w.length,u=x.O,t=this.a,s=0;s<v;++s){r={}
q=w[s]
r.a=null
q=q.a
p=q[0]
r.a=p
o=q[1]
n=q[2]
m=q[3]
q=B.o.j(0.2)
q=A.u(k,A.am(o,B.o,k,k,k,18),B.h,k,k,new A.r(q,k,k,k,k,k,B.af),k,36,k,k,k,k,k,36)
l=A.d(n,k,k,k,k,k,B.h4,k,k,k)
j.push(A.iv(!1,k,k,k,!0,k,k,k,!0,k,new A.z("chat-anexo-"+p,u),q,k,k,k,k,new C.d6d(r,t,d),!1,k,k,k,k,k,A.d(m,k,k,k,k,k,B.dG,k,k,k),k,l,k,k))}return A.cp(!0,new A.B(Z.a11,A.w(j,B.i,k,B.d,B.F,0,B.j),k),B.W,!0)},
$S:53}
C.d6d.prototype={
$0(){A.af(this.c,!1).aK(null)
this.b.I3(this.a.a)},
$S:0}
C.d6C.prototype={
$0(){var w=this.b,v=this.a.a
w.ax=v
w.ay=new C.K7(!0,B.b.R(v.a,"image/")?"Analisando imagem com a IA...":"Lendo e analisando documento...",B.t)},
$S:0}
C.d6D.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.d6N.prototype={
$1(d){return new C.UN(this.a.a,null)},
$S:z+11}
C.d6Z.prototype={
$2(d,e){var w,v=this.a
if(v.c==null)return
w=v.cx
v.l(new C.d7_(v,e,w.length===0?d:w+" "+d))},
$S:609}
C.d7_.prototype={
$0(){var w,v=this.a
v.CW=!this.b
v=v.d
w=this.c
v.sd8(0,w)
v.sva(A.tM(B.au,w.length))},
$S:0}
C.d72.prototype={
$1(d){return this.a.$2(d,!1)},
$S:2}
C.d71.prototype={
$1(d){return this.a.$2(d,!0)},
$S:2}
C.d70.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new C.d6Y(w))
w.yj(d)},
$S:2}
C.d6Y.prototype={
$0(){return this.a.CW=!1},
$S:0}
C.d73.prototype={
$0(){var w=this.a
return w.CW=w.gagW().b},
$S:0}
C.d74.prototype={
$0(){return this.a.CW=!1},
$S:0}
C.d78.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.ajZ()},
$S:0}
C.d79.prototype={
$2(d,e){var w=null,v=this.a,u=v.w[e],t=u.a===v.f,s=A.q(12),r=t?B.o.j(0.15):B.K,q=t?B.f:B.b8
q=A.d(u.b,w,1,B.x,w,w,A.ad(w,w,q,w,w,w,w,w,w,w,w,16,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)
return A.iv(!1,w,!0,w,!0,w,w,w,!0,w,w,w,w,w,w,w,new C.d76(v,this.b,u),!1,w,w,new A.bi(s,B.A),w,w,A.d(v.bqe(u.d),w,w,w,w,w,B.bx,w,w,w),r,q,A.bd(w,w,w,w,D.bvy,w,w,new C.d77(v,u),w,w,w,"Excluir conversa",w),w)},
$S:273}
C.d77.prototype={
$0(){return this.a.Qd(this.b)},
$S:0}
C.d76.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.bdj(this.c)},
$S:0}
C.d6a.prototype={
$4(d,e,f,g){var w=x.I
return A.hg(g,new A.aZ(A.dq(B.ax,e,null),new A.aM(B.zL,B.G,w),w.i("aZ<bq.T>")),null,!0)},
$S:106}
C.d69.prototype={
$3(d,e,f){var w=null
return new A.bM(B.a2,w,w,A.b3(!1,B.H,!0,w,this.a.aJ0(new C.d68(d)),B.h,B.K,0,w,w,w,w,w,B.U),w)},
$C:"$3",
$R:3,
$S:292}
C.d68.prototype={
$0(){return A.af(this.a,!1).cd()},
$S:0}
C.d6A.prototype={
$1(d){return B.b.aO(B.m.q(d),2,"0")},
$S:32}
C.d7c.prototype={
$2(d,e){var w,v=this.a,u=v.r
if(e===u.length){v=v.as
return new A.da(new C.al7(new A.z("chat-digitando-"+(v==null?"atual":v),x.O)),null)}w=u[e]
return new A.da(v.biP(w),new A.z("chat-msg-"+w.a,x.O))},
$S:248}
C.d6k.prototype={
$0(){return AA.oJ(this.b,this.a.a.d)},
$S:0}
C.d6F.prototype={
$0(){var w=this.a
w.l(new C.d6E(w,this.b))},
$S:0}
C.d6E.prototype={
$0(){var w=this.a.d,v=this.b
w.sd8(0,v)
w.sva(A.tM(B.au,v.length))},
$S:0}
C.d6g.prototype={
$0(){return this.a.bdI(this.b)},
$S:0}
C.d6h.prototype={
$0(){return this.a.bn3(this.b)},
$S:0}
C.d6i.prototype={
$0(){var w=this.a
return w.l(new C.d6f(w))},
$S:0}
C.d6f.prototype={
$0(){return this.a.z=!0},
$S:0}
C.d6j.prototype={
$0(){return this.a.Ry(this.b.f)},
$S:0}
C.d6J.prototype={
$1(d){var w,v,u=A.V("[a-z\xe0-\xff0-9]+",!0,!1,!1,!1).hf(0,d.toLowerCase())
u=A.eQ(u,new C.d6K(),A.M(u).i("L.E"),x.N)
w=A.M(u).i("W<L.E>")
v=A.I(new A.W(u,new C.d6L(),w),w.i("L.E"))
B.c.el(v)
return B.c.a5(v," ")},
$S:6}
C.d6K.prototype={
$1(d){var w=d.b[0]
w.toString
return w},
$S:327}
C.d6L.prototype={
$1(d){return!D.dRN.k(0,d)},
$S:1}
C.d6M.prototype={
$1(d){return this.a.$1(d.a)},
$S:z+12}
C.d6b.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
C.d6c.prototype={
$1(d){var w,v,u="Tema da resposta",t=B.b.p(this.a.a),s=A.V("\\s+",!0,!1,!1,!1),r=A.a5(t,s," ")
t=A.V("^(o que \xe9|o que e|explique|explica|como funciona|qual \xe9|qual e)\\s+",!1,!1,!1,!1)
r=A.a5(r,t,"")
t=A.V("[?.!]+$",!0,!1,!1,!1)
r=B.b.p(A.a5(r,t,""))
if(r.length===0){w=A.V("^#{1,3}\\s*(.+)$",!0,!1,!0,!1).bs(this.c.c)
t=w==null?null:w.b[1]
r=B.b.p(t==null?u:t)}if(r.length>90)r=B.b.p(B.b.Z(r,0,90))
t=r.length===0?u:r
s=this.b
v=s.at
v=v!=null&&v.b===!1
s.a.toString
return new C.Pj(t,!v,null,null)},
$S:z+13}
C.d67.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=A.ae(d,B.Y,x.w).w,m=x.p,l=A.F(A.a([D.bzE,B.ag,D.baA,A.bd(o,o,o,o,A5.et,o,o,new C.d65(d),o,o,o,"Fechar",o)],m),B.i,o,B.d,B.e,0,o),k=A.a([],m)
if(this.a.e.length===0)k.push(D.dkz)
w=this.b
if(w.length===0)k.push(D.eqS)
for(v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
s=A.d(t.a,o,o,o,o,o,H.bY,o,o,o)
r=t.b
q=r==null
r=q?o:A.d(r,o,o,o,o,o,L.B0,o,o,o)
p=q?o:D.byZ
k.push(A.iv(!1,B.W,o,o,!0,o,o,o,!0,o,o,D.bxB,o,o,o,o,q?o:new C.d66(t),!1,o,o,o,o,o,r,o,s,p,o))}return A.cp(!0,new A.b6(new A.aE(0,1/0,0,n.a.b*0.72),A.w(A.a([new A.B(Be.a1B,l,o),new A.bR(1,B.ap,A.bv(!0,o,k,o,o,AT.a1H,o,o,B.C,!1),o)],m),B.i,o,B.d,B.F,0,B.j),o),B.W,!0)},
$S:53}
C.d65.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.d66.prototype={
$0(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:p=s.a.b
p.toString
r=A.jV(p)
w=r!=null?2:3
break
case 2:u=5
w=8
return A.b(A.jf(r,B.ei,null),$async$$0)
case 8:u=1
w=7
break
case 5:u=4
o=t.pop()
w=7
break
case 4:w=1
break
case 7:case 3:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$0,v)},
$S:3}
C.d6q.prototype={
$0(){var w=this.a
return w.l(new C.d6p(w))},
$S:0}
C.d6p.prototype={
$0(){var w=this.a
w.ay=w.ax=null},
$S:0}
C.d6r.prototype={
$0(){var w=this.a
return w.l(new C.d6o(w,this.b))},
$S:0}
C.d6o.prototype={
$0(){var w=this.a.d,v=this.b
w.sd8(0,v)
w.sva(A.tM(B.au,v.length))},
$S:0}
C.d6s.prototype={
$0(){var w=this.a
return w.l(new C.d6n(w))},
$S:0}
C.d6n.prototype={
$0(){this.a.d.cl(0,B.bO)
return null},
$S:0}
C.d6t.prototype={
$0(){var w=this.a
return w.l(new C.d6m(w))},
$S:0}
C.d6m.prototype={
$0(){var w=this.a
w.ay=w.ax=null},
$S:0}
C.d6u.prototype={
$1(d){},
$S:2}
C.d6v.prototype={
$1(d){return this.a.aHF()},
$S:2}
C.d6w.prototype={
$3(d,e,f){var w=null,v=this.a,u=v.CW
if(!u&&B.b.p(e.a).length===0&&v.ax==null&&!v.Q)return I.yj(w,D.a4u,D.aA9,v.gaI1(),A.ih(w,B.o,w,w,w,w,w,w,w,w,w,w,w,w,R.wh,w,w,w,w,w),"Gravar \xe1udio para transcrever em texto")
if(u)return I.yj(w,D.a4u,D.aA9,v.gaI1(),A.ih(w,B.cx,w,w,w,w,w,w,w,w,w,w,w,w,R.wh,w,w,w,w,w),"Parar grava\xe7\xe3o")
v=v.Q?w:new C.d6l(v)
return I.yj(w,D.bwm,D.fkS,v,A.ih(w,B.o,w,w,w,w,w,w,w,w,w,w,w,w,R.wh,w,w,w,w,w),"Enviar mensagem")},
$S:1436}
C.d6l.prototype={
$0(){return this.a.aHF()},
$S:0}
C.d4I.prototype={
$1(d){return d.b===B.u4},
$S:528}
C.d4J.prototype={
$0(){return J.eH(this.a.a.c)},
$S:529}
C.d4K.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.d4L.prototype={
$0(){return this.a.f="N\xe3o consegui abrir a c\xe2mera. Confira a permiss\xe3o."},
$S:0}
C.d4M.prototype={
$0(){return this.a.e=!0},
$S:0}
C.d4N.prototype={
$0(){return this.a.e=!1},
$S:0}
C.d4O.prototype={
$0(){return this.a.e=!1},
$S:0}
C.d4P.prototype={
$0(){return A.dz(this.a)},
$S:0}
C.c5z.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=this.b,l=m/2,k=m*0.47,j=this.a,i=j.gHB(),h=i.x
h===$&&A.e()
w=0.5+0.5*Math.sin(h*60/3.2*2*3.141592653589793)
h=A.a([A.cN(0,A.cF(n,n,n,new C.aPH(i.x*60,w,n),B.aA),n,0,0,0),A.b9(32,new A.c9(new A.r(n,n,n,n,n,new A.jr(B.v,0.5,B.O,n,0,A.a([B.o.j(0.22+0.1*w),B.K],x.W),n,n),B.af),B.aw,n,n),n,n,32,32,32,n)],x.p)
for(v=[0,1.4,2.8],u=v.length,t=0;t<u;++t){s=v[t]
r=j.Ph(s,4.2)
q=B.dB.a8(0,j.Ph(s,4.2))
p=B.k.K(Math.sin(j.Ph(s,4.2)*3.141592653589793),0,1)
o=new A.at(B.o.j(0.35),1,B.B,-1)
q=A.eV(B.v,new A.mo(0.45*p,A.u(n,n,B.h,n,n,new A.r(n,n,new A.br(o,o,o,o),n,n,n,B.af),n,176,n,n,n,n,n,176),n),n,1.5-1.2*q,n,n)
h.push(new A.cZ(B.v,n,n,new A.nR(A.agY(r*140*3.141592653589793/180),n,B.v,!0,n,q,n),n))}h.push(A.aR(A.lF(B.v,i.x*60/24*2*3.141592653589793,D.b2i,n),n,n,n))
for(t=0;t<8;++t)h.push(new A.eg(new C.c5x(j,D.c6l[t],m,l,k),n))
for(t=0;t<8;++t)h.push(new A.eg(new C.c5y(j,D.ck8[t],m,l,k),n))
j=m*0.155
m*=0.31
h.push(A.b9(n,A.eV(B.v,A.u(n,n,B.h,n,n,new A.r(n,n,A.ah(E.iM.j(0.72+0.2*w),1.6),n,A.a([new A.bu(2,B.am,E.iO.j(0.38+0.22*w),B.G,26+16*w),new A.bu(5,B.am,B.o.j(0.42),B.G,48)],x.V),D.dzj,B.af),n,m,D.fc3,n,n,n,n,m),n,1+0.025*w,n,n),n,n,l-j,n,k-j,n))
return new A.aK(B.Q,n,B.X,B.h,h,n)},
$S:58}
C.c5x.prototype={
$1(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.b.a,m=p.a.Ph(n[2],n[3]),l=B.ec.a8(0,m),k=n[1],j=p.c*0.43*Math.pow(1-l,0.82),i=k*3.141592653589793/180+2.35*l
if(m<0.15)w=0.95*m/0.15
else w=m>0.8?0.8*(1-m)/0.2:0.9
k=Math.cos(i)
v=Math.sin(i)
u=B.k.K(w,0,1)
t=Math.sin(i)
s=A.ah(n[4].j(0.31),1)
r=A.q(999)
q=A.a([new A.bu(0,B.am,n[4].j(0.21),B.G,14)],x.V)
return A.b9(o,A.aBl(A.fo(A.lF(B.v,0.38*l*t,A.eV(B.v,A.u(o,A.d(n[0].toUpperCase(),o,o,o,o,o,A.ad(o,o,n[4],o,o,o,o,o,o,o,o,9.5,o,o,B.T,o,o,!0,o,0.7,o,o,o,o,o,o),o,o,o),B.h,o,o,new A.r(D.aXQ,o,s,r,q,o,B.l),o,o,o,o,AD.uB,o,o,o),o,0.98-0.9*l,o,o),o),o,u),!0,Z.S3),o,o,p.d+j*k,o,p.e+j*0.82*v,o)},
$S:195}
C.c5y.prototype={
$1(d){var w,v,u,t,s,r,q=this,p=null,o=q.b.a,n=q.a.Ph(o[2],o[3]),m=B.ec.a8(0,n),l=o[1],k=q.c*0.46*Math.pow(1-m,0.86),j=l*3.141592653589793/180+2.7*m
if(n<0.14)w=0.95*n/0.14
else w=n>0.82?0.9*(1-n)/0.18:0.92
l=Math.cos(j)
v=Math.sin(j)
u=B.k.K(w,0,1)
t=(B.k.ag(o[1],45)&1)===0?2.1:-2.1
s=A.ah(o[4].j(0.42),1)
r=A.a([new A.bu(0,B.am,o[4].j(0.28),B.G,16)],x.V)
return A.b9(p,A.aBl(A.fo(A.lF(B.v,t*m,A.eV(B.v,A.u(p,A.am(o[0],o[4],p,p,p,18),B.h,p,p,new A.r(D.aTp,p,s,p,r,p,B.af),p,34,p,p,p,p,p,34),p,1.05-0.96*m,p,p),p),p,u),!0,Z.S3),p,p,q.d+k*l,p,q.e+k*0.8*v,p)},
$S:195}
C.cr_.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.cqZ(w))},
$S:49}
C.cqZ.prototype={
$0(){var w=this.a
return w.f=(w.f+1)%3},
$S:0}
C.cqW.prototype={
$2(d,e){var w=this.a.gC0().x
w===$&&A.e()
return A.lF(B.v,w*2*3.141592653589793,e,null)},
$S:66}
C.cqX.prototype={
$2(d,e){var w,v,u,t,s=null,r=x.p,q=A.a([],r)
for(w=this.a,v=0;v<3;++v){u=A.a([],r)
if(v>0)u.push(B.bC)
t=w.gC0().x
t===$&&A.e()
t=Math.sin(t*2*3.141592653589793-v*1.05)
u.push(A.eV(B.v,A.u(s,s,B.h,s,s,B.i8,s,6,s,s,s,s,s,6),s,0.7+0.55*(0.5+0.5*t),s,s))
B.c.v(q,u)}return A.F(q,B.i,s,B.d,B.e,0,s)},
$S:184}
C.cqY.prototype={
$2(d,e){var w,v=null,u=this.b.gC0().x
u===$&&A.e()
w=this.a
return A.r0(new A.ep(-1+3.5*B.k.a3(u+w.a,1),0),new A.c9(new A.r(v,v,v,v,v,new A.aY(B.a2,B.aE,B.O,A.a([B.K,B.o.j(w.b),B.K],x.W),v,v),B.l),B.aw,v,v),v,0.5)},
$S:1437}
C.c2F.prototype={
$1(d){var w
$.as()
w=A.aD()
w.b=B.aC
w.c=1
w.r=B.o.j(d).gB(0)
return w},
$S:1438}
C.dRQ.prototype={
$1(d){var w=J.v(this.a,d)
return A.n(w==null?"":w)},
$S:6}
C.dYZ.prototype={
$2(d,e){var w=new C.dZ1(this.a),v=this.b,u=C.dRP(d,v,D.QX),t=w.$1(d)
return B.k.ac(C.dRP(e,v,D.QX)+w.$1(e),u+t)},
$S:104}
C.dZ1.prototype={
$1(d){var w=J.v(d,"nivel")
return B.b.k(C.b5M(A.n(w==null?"":w)),C.b5M(this.a))?2:0},
$S:610}
C.dZ_.prototype={
$1(d){return d.length!==0},
$S:1}
C.dZ0.prototype={
$2(d,e){var w=this.a
return B.m.ac(C.dRP(e,w,D.R4),C.dRP(d,w,D.R4))},
$S:104}
C.c4U.prototype={
$2(d,e){var w,v=null,u=this.a.gPi().x
u===$&&A.e()
w=-1.4+u*2.8
return new A.c9(new A.r(v,v,v,v,v,new A.aY(new A.ep(w-0.35,0),new A.ep(w+0.35,0),B.O,A.a([B.f.j(0),B.f.j(0.28),B.f.j(0)],x.W),v,v),B.l),B.aw,v,v)},
$S:341}
C.cn1.prototype={
$0(){return this.a.Q="Escreva o tema e escolha quest\xf5es, flashcards ou os dois."},
$S:0}
C.cn2.prototype={
$0(){var w=this.a
w.x=!0
w.Q=null
w.z=!1
w.at.a9(0)
w.ax.a9(0)},
$S:0}
C.cn3.prototype={
$1(d){return d.aJ()},
$S:z+15}
C.cn4.prototype={
$0(){var w=this.b,v=this.a.a
w.as=v
w.x=!1
w.Q=J.bE(v)?"Ainda n\xe3o h\xe1 quest\xf5es ou flashcards guardados para esse tema. Tente um tema mais curto, como o nome do instituto ou do artigo.":null},
$S:0}
C.cn5.prototype={
$0(){var w=this.a
w.x=!1
w.Q="N\xe3o consegui montar a pr\xe1tica agora. Confira a conex\xe3o e tente de novo."},
$S:0}
C.cna.prototype={
$0(){return this.a.y=!0},
$S:0}
C.cnb.prototype={
$1(d){return d.b==="questao"},
$S:z+5}
C.cnc.prototype={
$1(d){return d.b==="flashcard"},
$S:z+5}
C.cnd.prototype={
$1(d){return d.a},
$S:z+6}
C.cne.prototype={
$1(d){return d.a},
$S:z+6}
C.cnf.prototype={
$0(){var w=this.a
w.y=!1
w.Q="Salvo. Quest\xf5es no caderno e flashcards no deck deste aparelho."},
$S:0}
C.cng.prototype={
$0(){var w=this.a
w.y=!1
w.Q="N\xe3o consegui salvar agora. A pr\xe1tica continua aberta aqui."},
$S:0}
C.cn0.prototype={
$1(d){return this.a.$0()},
$S:7}
C.cnm.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.cnn.prototype={
$0(){var w=this.a
return w.l(new C.cnl(w))},
$S:0}
C.cnl.prototype={
$0(){var w=this.a
w.f=w.e=!0},
$S:0}
C.cno.prototype={
$0(){var w=this.a
return w.l(new C.cnk(w))},
$S:0}
C.cnk.prototype={
$0(){var w=this.a
w.e=!0
w.f=!1},
$S:0}
C.cnp.prototype={
$0(){var w=this.a
return w.l(new C.cnj(w))},
$S:0}
C.cnj.prototype={
$0(){var w=this.a
w.e=!1
w.f=!0},
$S:0}
C.cnq.prototype={
$0(){var w=this.a
return w.l(new C.cni(w,this.b))},
$S:0}
C.cni.prototype={
$0(){var w=this.a,v=w.a.d?20:5
return w.r=B.m.K(this.b,1,v)},
$S:0}
C.cnr.prototype={
$0(){var w=this.a
return w.l(new C.cnh(w,this.b))},
$S:0}
C.cnh.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cn8.prototype={
$0(){var w=this.b
return w.l(new C.cn7(this.a,w,this.c))},
$S:0}
C.cn7.prototype={
$0(){var w=this.a
this.b.at.n(0,this.c,w.a)
return w.a},
$S:0}
C.cn9.prototype={
$0(){var w=this.a
return w.l(new C.cn6(w,this.b))},
$S:0}
C.cn6.prototype={
$0(){return this.a.ax.E(0,this.b)},
$S:0}
C.c2w.prototype={
$1(d){return d.b===D.Iq},
$S:z+16}
C.c2u.prototype={
$3(d,e,f){var w,v,u,t=null
if(this.b)w=t
else{w=D.bDo.a8(0,e)
v=this.a.a
u=v.f
v=v.d
w=new C.aTp(w,u,v,this.c.k3.j(0.18),t)}return A.cF(f,t,t,w,B.aA)},
$S:81}
C.c2t.prototype={
$3(d,e,f){var w=this,v=null,u=w.b,t=u===D.TX?0:1
return A.fp(new C.c2s(w.a,e,u,w.d),v,B.ac,w.c,v,v,new A.aM(v,t,x.t),x.i)},
$S:356}
C.c2s.prototype={
$3(d,e,f){var w,v,u=this,t=u.a,s=t.a.f,r=t.ga5n(),q=u.c===D.Ir
t=t.a
if(q)t=t.e
else t=t.d
w=u.d
v=w.k3.j(0.26)
w=q?B.f:w.c
return A.cF(null,null,null,new C.aTW(r,e,u.b,q,t,v,w,r),new A.al(s,s))},
$S:81}
C.c2v.prototype={
$3(d,e,f){var w=null
return e<=0?AM.TM:A.kC(new A.bM(B.aI,w,e,A.fo(f,w,e),w),B.u,w)},
$S:1441}
C.ca2.prototype={
$3(d,e,f){var w=this,v=null,u=w.b,t=u?1:0
u=u?B7.Io:B.ce
return A.fp(new C.ca1(w.a,e,w.d),v,u,w.c,v,v,new A.aM(v,t,x.t),x.i)},
$S:356}
C.ca1.prototype={
$3(d,e,f){var w,v,u,t=this.a,s=t.a.d,r=t.ga0n()
t=t.a
w=t.d
v=t.f
u=t.r
return A.cF(null,null,null,new C.b1V(r,this.b,e,w*0.105,v,u,t.w,this.c.k2,r),new A.al(s*1.5,s))},
$S:81}
C.dJt.prototype={
$1(d){return A0.dH.a8(0,B.k.K(this.a.c-d,0,1))},
$S:4}
C.dJu.prototype={
$3(d,e,f){var w,v,u,t,s,r=this
if(e<=0)return
w=new A.bo($.as().r,B.a8,null,null,A.a([],x.v))
v=r.b
w.I(new A.ci(v*0.22+d,v*0.52))
w.I(new A.b2(v*0.44+d,v*0.74))
w.I(new A.b2(v*0.88+d,v*0.26))
u=new A.we(new A.oh(A.og(w),!1,A.a([],x.L))).gN(0)
v=u.a
v.hh()
t=v.e[u.b].b
t===$&&A.e()
t=A.OY(v.a,u,0,t.a.length()*e,!0)
v=r.d
s=r.a
v.r=A.aH(s.f,s.r,f).gB(0)
r.c.b6(t,v)},
$S:205}
C.dKJ.prototype={
$2(d,e){var w,v=null,u=this.a.ga60(),t=u.x
t===$&&A.e()
w=V.av5.a8(0,t)
u=Math.min(1,u.x*5)
return A.fo(A.eV(this.b,e,v,0.4+0.6*w,v,v),v,u)},
$S:102}
C.dKK.prototype={
$2(d,e){var w,v=null,u=A.a([],x.p)
for(w=J.ag(e);w.t();)u.push(new A.dA(0,v,v,0,v,v,w.gC(w),v))
if(d!=null)u.push(d)
return new A.aK(this.a,v,B.X,B.u,u,v)},
$S:129};(function aliases(){var w=C.as2.prototype
w.b8F=w.m
w=C.asI.prototype
w.b9s=w.m
w=C.arX.prototype
w.b8z=w.m
w=C.arK.prototype
w.b8k=w.ah
w.b8l=w.m
w=C.ask.prototype
w.b8Y=w.ah
w.b8Z=w.m
w=C.atY.prototype
w.bb6=w.ah
w.bb7=w.m})();(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a.installInstanceTearOff,t=a.installStaticTearOff
w(C,"f25","avk",17)
var s
v(s=C.apy.prototype,"gbWi","amZ",0)
v(s,"gbHO","ajZ",0)
v(s,"gbgr","bgs",0)
v(s,"gaI1","a3t",1)
v(s,"gbdP","bdQ",0)
v(C.apw.prototype,"gbVq","Tv",1)
u(C.ain.prototype,"gbn4",0,0,null,["$1","$0"],["aAj","aAi"],14,0,0)
t(C,"f26",0,null,["$5$dificuldade$flashcards$quantidade$questoes$tema"],["b7_"],18,0)
v(s=C.akC.prototype,"gbvy","In",1)
v(s,"gbn5","C1",1)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.bA,[C.e23,C.e1O,C.e1P,C.bx3,C.bgn,C.cuz,C.cuC,C.bJN,C.bJO,C.dTk,C.d7a,C.d7b,C.d6B,C.d6G,C.d6I,C.d6Q,C.d6X,C.d6T,C.d6O,C.d6e,C.d6N,C.d72,C.d71,C.d70,C.d6a,C.d69,C.d6A,C.d6J,C.d6K,C.d6L,C.d6M,C.d6b,C.d6c,C.d67,C.d6u,C.d6v,C.d6w,C.d4I,C.c5x,C.c5y,C.cr_,C.c2F,C.dRQ,C.dZ1,C.dZ_,C.cn3,C.cnb,C.cnc,C.cnd,C.cne,C.cn0,C.c2w,C.c2u,C.c2t,C.c2s,C.c2v,C.ca2,C.ca1,C.dJt,C.dJu])
v(A.T,[C.yg,C.NU,C.K7,C.uU,C.t6,C.aHg,C.NP,C.E3,C.q0,C.aAf,C.NS])
v(A.c7,[C.dTZ,C.cuA,C.cuB,C.d6z,C.d6y,C.d75,C.d64,C.d6H,C.d6S,C.d6P,C.d6R,C.d6U,C.d6V,C.d6W,C.d6d,C.d6C,C.d6D,C.d7_,C.d6Y,C.d73,C.d74,C.d78,C.d77,C.d76,C.d68,C.d6k,C.d6F,C.d6E,C.d6g,C.d6h,C.d6i,C.d6f,C.d6j,C.d65,C.d66,C.d6q,C.d6p,C.d6r,C.d6o,C.d6s,C.d6n,C.d6t,C.d6m,C.d6l,C.d4J,C.d4K,C.d4L,C.d4M,C.d4N,C.d4O,C.d4P,C.cqZ,C.cn1,C.cn2,C.cn4,C.cn5,C.cna,C.cnf,C.cng,C.cnm,C.cnn,C.cnl,C.cno,C.cnk,C.cnp,C.cnj,C.cnq,C.cni,C.cnr,C.cnh,C.cn8,C.cn7,C.cn9,C.cn6])
v(A.cn,[C.e3M,C.cuD,C.d6x,C.d6Z,C.d79,C.d7c,C.c5z,C.cqW,C.cqX,C.cqY,C.dYZ,C.dZ0,C.c4U,C.dKJ,C.dKK])
v(A.Q,[C.abt,C.Cq,C.UN,C.aim,C.al7,C.a78,C.Pj,C.a5X,C.a8x,C.ah4])
v(A.Z,[C.aU_,C.apy,C.apw,C.as2,C.asI,C.arX,C.akC,C.arK,C.ask,C.atY])
u(C.aHr,A.EP)
u(C.ain,C.as2)
u(C.aSJ,C.asI)
v(A.bx,[C.aLZ,C.aPH,C.aTp,C.aTW,C.b1V,C.aPV,C.aNh])
u(C.aN3,C.arX)
v(A.eR,[C.a9f,C.ble,C.a08,C.a8w])
v(A.S,[C.aAh,C.aKz,C.awW])
u(C.aAV,G.zb)
u(C.aLR,C.arK)
u(C.aPm,C.ask)
u(C.b2B,C.atY)
w(C.as2,A.et)
w(C.asI,A.et)
w(C.arX,A.et)
w(C.arK,U.f7)
w(C.ask,U.f7)
w(C.atY,U.f7)})()
A.bl(b.typeUniverse,JSON.parse('{"abt":{"Q":[],"h":[]},"UN":{"Q":[],"h":[]},"aim":{"Q":[],"h":[]},"al7":{"Q":[],"h":[]},"E3":{"bD":[]},"aU_":{"Z":["abt"]},"aHr":{"EP":["~"],"pc":["~"],"hq":["~"],"ku":["~"],"f8":["~"],"f8.T":"~","hq.T":"~"},"Cq":{"Q":[],"h":[]},"apy":{"Z":["Cq"]},"apw":{"Z":["UN"]},"ain":{"Z":["aim"]},"aSJ":{"Z":["al7"]},"aLZ":{"bx":[],"aP":[]},"aPH":{"bx":[],"aP":[]},"a78":{"Q":[],"h":[]},"Pj":{"Q":[],"h":[]},"aN3":{"Z":["a78"]},"akC":{"Z":["Pj"]},"aAh":{"S":[],"h":[]},"aKz":{"S":[],"h":[]},"awW":{"S":[],"h":[]},"aAV":{"zb":[]},"a5X":{"Q":[],"h":[]},"aLR":{"Z":["a5X"]},"aTp":{"bx":[],"aP":[]},"aTW":{"bx":[],"aP":[]},"a8x":{"Q":[],"h":[]},"aPm":{"Z":["a8x"]},"b1V":{"bx":[],"aP":[]},"ah4":{"Q":[],"h":[]},"b2B":{"Z":["ah4"]},"aPV":{"bx":[],"aP":[]},"aNh":{"bx":[],"aP":[]}}'))
var y={f:"Entre na sua conta para usar o Chat Jur\xeddico.",n:"Foto anexada e pronta para an\xe1lise jur\xeddica.",g:"N\xe3o consegui responder agora. Tente de novo em instantes."}
var x=(function rtii(){var w=A.G
return{B:w("NP"),u:w("NS"),l:w("NU"),M:w("c0<c>"),G:w("t6"),x:w("yg"),c:w("q0"),a:w("o<NS>"),L:w("o<vX>"),V:w("o<bu>"),W:w("o<E>"),A:w("o<t6>"),Z:w("o<aAf>"),Y:w("o<yg>"),R:w("o<fQ>"),r:w("o<q0>"),b:w("o<aV>"),E:w("o<N<c>>"),X:w("o<U<c,@>>"),T:w("o<uU>"),J:w("o<yA>"),v:w("o<dG>"),s:w("o<c>"),d:w("o<ks>"),k:w("o<mu>"),p:w("o<h>"),n:w("o<O>"),m:w("o<a9<C>()>"),Q:w("ch<Z<Q>>"),C:w("ch<qD<~>>"),o:w("N<q0>"),j:w("N<@>"),P:w("U<c,@>"),f:w("U<@,@>"),e:w("ab<c,c>"),w:w("dc"),_:w("uU"),K:w("T"),g:w("ad4<T?>"),bj:w("K7"),F:w("op"),bX:w("aHg"),N:w("c"),bA:w("zb"),I:w("aM<x>"),t:w("aM<O>"),O:w("z<c>"),d0:w("f2<ej>"),U:w("W<c>"),h:w("bL<~>"),d4:w("b0<~>"),q:w("fC"),y:w("hw"),cB:w("C"),i:w("O"),z:w("@"),S:w("p"),D:w("NU?"),aL:w("N<@>?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aBP=new C.NP(!1,null)
D.aBQ=new C.NP(!0,null)
D.Kf=new C.NP(!0,!0)
D.fvY=new C.ble(2,"entregue")
D.aY_=new A.E(1,0.8509803921568627,0.17647058823529413,0.22745098039215686,B.p)
D.ewa=new C.aKz(null)
D.aBW=new A.bM(B.aE,null,null,D.ewa,null)
D.aHb=new C.awW(null)
D.aBX=new A.bM(B.a2,null,null,D.aHb,null)
D.b6J=new A.P(16,10,16,6)
D.epK=new A.H("Conversas passadas",null,An.J6,null,null,null,null,null,null,null,null)
D.dlk=new A.B(D.b6J,D.epK,null)
D.aC0=new A.bM(B.a2,null,null,D.dlk,null)
D.aIc=new A.aC(B.eR,B.eR,B.eR,B9.HF)
D.aJc=new A.aE(0,240,0,1/0)
D.aJm=new A.aE(240,340,0,1/0)
D.djU=new A.x(-14,0)
D.aMg=new A.bu(0,B.am,Bi.ma,D.djU,36)
D.dk0=new A.x(-4,0)
D.aMu=new A.bu(0,B.am,V.M2,D.dk0,22)
D.cRv=w([D.aMg,D.aMu],x.V)
D.aK5=new A.r(B.M,null,null,null,D.cRv,null,B.l)
D.aK8=new A.r(F.eE,null,null,null,null,null,B.l)
D.aLl=new A.r(F.eE,null,AS.Xg,null,null,null,B.l)
D.aSb=new C.E3("N\xe3o consegui gerar uma resposta agora. Tente reformular.")
D.aSc=new C.E3(y.f)
D.aSd=new C.E3(y.g)
D.aSe=new C.E3("Voc\xea atingiu o limite de uso de hoje. Tente de novo amanh\xe3.")
D.aSf=new C.E3("O Chat Jur\xeddico \xe9 um recurso Premium.")
D.aTp=new A.E(0.8509803921568627,0.0392156862745098,0.0392156862745098,0.054901960784313725,B.p)
D.aUT=new A.E(1,1,0.4196078431372549,0.4196078431372549,B.p)
D.aXQ=new A.E(0.8823529411764706,0.0392156862745098,0.0392156862745098,0.054901960784313725,B.p)
D.aXS=new A.E(1,0.1803921568627451,0.6196078431372549,0.3568627450980392,B.p)
D.b21=new A.hA(0.55,0,0.85,0.36)
D.fnY=new C.aLZ(null)
D.dU3=new A.al(224,224)
D.b2i=new A.lS(D.fnY,null,D.dU3,null,null)
D.b39=new C.a8w(0,"sending")
D.b3a=new C.a8w(2,"delivered")
D.b3b=new C.a8w(4,"failed")
D.b3Y=new A.is(20,null,null,null,B.a0,null)
D.b4Q=new A.aS(36e4)
D.b54=new A.aS(9e4)
D.a0H=new A.P(0,10,0,6)
D.b6D=new A.P(16,0,16,96)
D.b6Q=new A.P(16,12,16,8)
D.b83=new A.P(20,16,12,4)
D.b97=new A.P(4,10,4,10)
D.b99=new A.P(4,2,0,2)
D.b9W=new C.a9f(0,"esperando")
D.b9X=new C.a9f(1,"rodando")
D.b9Y=new C.a9f(2,"feita")
D.etU=new A.H("Fontes usadas",null,Ab.Vm,null,null,null,null,null,null,null,null)
D.baA=new A.aN(1,B.P,D.etU,null)
D.etF=new A.H("Praticar este tema",null,Ab.Vm,null,null,null,null,null,null,null,null)
D.bbq=new A.aN(1,B.P,D.etF,null)
D.et7=new A.H("Chat Jur\xeddico",null,AZ.J8,null,null,null,null,null,null,null,null)
D.bbG=new A.aN(1,B.P,D.et7,null)
D.bsR=new A.ai(985182,"MaterialIcons",!1)
D.bs6=new A.ai(62441,"MaterialIcons",!1)
D.btK=new A.a7(D.bs6,18,null,null,null,null)
D.btU=new A.a7(X.Ei,14,B.o,null,null,null)
D.bu0=new A.a7(Bg.nK,26,B.a4,null,null,null)
D.buC=new A.a7(B.aV,18,null,null,null,null)
D.a4u=new A.a7(Bh.pj,null,null,null,null,null)
D.bvi=new A.a7(X.Ei,14,B.a4,null,null,null)
D.bvy=new A.a7(B.cQ,18,B.a4,null,null,null)
D.bwm=new A.a7(Az.yM,null,null,null,null,null)
D.bq8=new A.ai(57648,"MaterialIcons",!1)
D.bxh=new A.a7(D.bq8,28,null,null,null,null)
D.bxk=new A.a7(B_.OL,16,null,null,null,null)
D.bxq=new A.a7(Bc.a3B,18,null,null,null,null)
D.bxB=new A.a7(B.fx,null,B.o,null,null,null)
D.a3H=new A.ai(61562,"MaterialIcons",!1)
D.bxU=new A.a7(D.a3H,null,B.o,null,null,null)
D.brX=new A.ai(62126,"MaterialIcons",!1)
D.byS=new A.a7(D.brX,null,null,null,null,null)
D.byZ=new A.a7(Au.hA,18,B.a4,null,null,null)
D.bzE=new A.a7(B.aV,null,B.o,null,null,null)
D.bzG=new A.a7(D.a3H,18,null,null,null,null)
D.bA_=new A.a7(B.cQ,12,B.a4,null,null,null)
D.bCr=new A.he(null,null,null,"Tema",L.B0,null,null,null,null,null,null,"Ex.: boa-f\xe9 objetiva",null,L.B0,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,B.M,null,null,null,null,null,null,null,AI.zO,!0,null,null,null,null,null)
D.bCD=new A.cx(0.3,1,B.ce)
D.bDo=new A.cx(0.35,1,B.dB)
D.dLc=new A.e9(["STF",0,0,4.6,B.cq])
D.dLG=new A.e9(["Jurisprud\xeancia",45,0.7,5.2,B.h8])
D.dLP=new A.e9(["STJ",90,1.4,4.8,B.bZ])
D.dLw=new A.e9(["Leis",135,2.1,4.4,A4.bF])
D.dLE=new A.e9(["S\xfamulas",180,2.8,5,Ae.ib])
D.dLz=new A.e9(["Constitui\xe7\xe3o",225,3.5,5.4,B.dd])
D.dLT=new A.e9(["Doutrina",270,4.2,4.7,AH.jo])
D.dLx=new A.e9(["Precedentes",315,4.9,5.1,B.cO])
D.c6l=w([D.dLc,D.dLG,D.dLP,D.dLw,D.dLE,D.dLz,D.dLT,D.dLx],A.G("o<+(c,O,O,O,E)>"))
D.c93=w([5,10,20],A.G("o<p>"))
D.c9a=w(["f\xe1cil","m\xe9dia","dif\xedcil"],x.s)
D.dLD=new A.e9([B.di,22,0.35,4.1,E.iM])
D.dLF=new A.e9([B.eK,67,1.05,4.7,E.iO])
D.dLh=new A.e9([B.fw,112,1.75,5,B.cq])
D.dLO=new A.e9([B.bW,157,2.45,4.4,B.c_])
D.dLC=new A.e9([B.aV,202,3.15,4.9,A4.bF])
D.dLk=new A.e9([B.es,247,3.85,4.6,Ae.ib])
D.dLQ=new A.e9([B.nP,292,4.55,5.2,B.h8])
D.dLr=new A.e9([B.fx,337,5.25,4.8,B.cO])
D.ck8=w([D.dLD,D.dLF,D.dLh,D.dLO,D.dLC,D.dLk,D.dLQ,D.dLr],A.G("o<+(ai,O,O,O,E)>"))
D.cur=w(["O que \xe9 habeas corpus?","Explique o Art. 5\xba da CF","Diferen\xe7a entre dolo e culpa","O que \xe9 usucapi\xe3o?","Como funciona a leg\xedtima defesa?","Princ\xedpios do direito administrativo","O que \xe9 s\xfamula vinculante?","Prescri\xe7\xe3o no direito penal","Diferen\xe7a entre furto e roubo","Responsabilidade civil objetiva","Como funciona o mandado de seguran\xe7a?","O que s\xe3o cl\xe1usulas p\xe9treas?","Princ\xedpio da anterioridade tribut\xe1ria","O que \xe9 boa-f\xe9 objetiva?","Diferen\xe7a entre STF e STJ","O que \xe9 improbidade administrativa?","Explique o devido processo legal","O que \xe9 coisa julgada?"],x.s)
D.cv0=w([0,0.34,0.6,0.82],x.n)
D.cB7=w([],A.G("o<pM>"))
D.G2=w([],x.Y)
D.adt=w([],x.r)
D.QW=w(["Fazer resumo","An\xe1lise jur\xeddica","Pontos de aten\xe7\xe3o","Explicar em linguagem simples"],x.s)
D.QX=w(["tema_central","assunto","disciplina","enunciado"],x.s)
D.dD5=new A.X("Consultando e fundamentando resposta\u2026","Pesquisando legisla\xe7\xe3o e artigos aplic\xe1veis")
D.dCI=new A.X("Analisando normas e jurisprud\xeancia\u2026","Cruzando entendimentos dos tribunais")
D.dEC=new A.X("Sintetizando explica\xe7\xe3o jur\xeddica\u2026","Estruturando resposta clara e fundamentada")
D.afP=w([D.dD5,D.dCI,D.dEC],A.G("o<+(c,c)>"))
D.R4=w(["tema","subtema","area","pergunta"],x.s)
D.cYA=w(["ACTIVE","active","Active","CONFIRMED","confirmed","RECEIVED","received","PAID","paid","TRIALING","trialing"],x.s)
D.de0={acao:0,acoes:1,acordao:2,acusacao:3,administracao:4,aeronautico:5,agencia:6,agrario:7,alem:8,alimentacao:9,alvara:10,ameaca:11,analise:12,anulavel:13,apelacao:14,aplicacao:15,apos:16,associacao:17,ate:18,atencao:19,atraves:20,audiencia:21,autorizacao:22,basica:23,basico:24,beneficio:25,beneficios:26,brasil:27,camara:28,capitulo:29,caracteristica:30,certidao:31,cidadao:32,cidadaos:33,citacao:34,clausula:35,clausulas:36,codigo:37,codigos:38,competencia:39,conclusao:40,consorcio:41,constituicao:42,contemporaneo:43,conteudo:44,conteudos:45,contratacao:46,contribuicao:47,controversia:48,crianca:49,critica:50,culpavel:51,duvida:52,ha:53,decadencia:54,decisao:55,decisoes:56,definicao:57,denuncia:58,detencao:59,determinacao:60,devera:61,diferenca:62,disponiveis:63,disponivel:64,divorcio:65,educacao:66,eficacia:67,eleicao:68,eleicoes:69,eletronica:70,eletronico:71,escrivao:72,especie:73,especifica:74,especifico:75,estao:76,evidencia:77,evolucao:78,excecao:79,execucao:80,exercicio:81,exercicios:82,existencia:83,familia:84,federacao:85,ferias:86,fianca:87,fiscalizacao:88,funcao:89,funcionario:90,funcoes:91,fundacao:92,genero:93,heranca:94,heterogeneo:95,historia:96,homogeneo:97,ilicito:98,impossivel:99,imprescritivel:100,inafiancavel:101,indenizacao:102,independencia:103,inquerito:104,instancia:105,instrucao:106,interpretacao:107,intimacao:108,introducao:109,invalido:110,inventario:111,investigacao:112,ja:113,judiciario:114,juridica:115,juridicas:116,juridico:117,juridicos:118,jurisdicao:119,jurisprudencia:120,justica:121,legislacao:122,legitima:123,legitimo:124,lesao:125,lesoes:126,licenca:127,licitacao:128,licito:129,maritimo:130,materia:131,materias:132,maximo:133,mes:134,minerario:135,minimo:136,ministerio:137,municipio:138,municipios:139,nao:140,necessaria:141,necessario:142,notificacao:143,numero:144,numeros:145,obrigacao:146,obrigacoes:147,obrigatoria:148,obrigatorio:149,observacao:150,oficio:151,opiniao:152,orcamentario:153,orgao:154,orgaos:155,paragrafo:156,pericia:157,petrea:158,petreas:159,podera:160,polemica:161,politica:162,politico:163,portugues:164,possivel:165,pratica:166,pratico:167,precatoria:168,prescricao:169,previdencia:170,previdenciario:171,principio:172,principios:173,prisao:174,protecao:175,provisorio:176,proxima:177,proximo:178,publica:179,publico:180,punivel:181,questao:182,questoes:183,reclusao:184,regulamentacao:185,relacao:186,relatorio:187,republica:188,resolucao:189,reu:190,revogacao:191,rogatoria:192,salario:193,sao:194,saude:195,secao:196,seguranca:197,semelhanca:198,sentenca:199,sera:200,serao:201,servico:202,servicos:203,simultaneo:204,sintese:205,situacao:206,subtitulo:207,subtracao:208,sucessao:209,sumula:210,sumulas:211,tambem:212,temporario:213,tendencia:214,teorico:215,territorio:216,titulo:217,topico:218,topicos:219,transito:220,tres:221,tributaria:222,tributario:223,ultima:224,ultimo:225,uniao:226,unica:227,unico:228,urbanistico:229,urgencia:230,usucapiao:231,valida:232,valido:233,vigencia:234,violencia:235,vitima:236,vitimas:237}
D.d6r=new A.a4(D.de0,["a\xe7\xe3o","a\xe7\xf5es","ac\xf3rd\xe3o","acusa\xe7\xe3o","administra\xe7\xe3o","aeron\xe1utico","ag\xeancia","agr\xe1rio","al\xe9m","alimenta\xe7\xe3o","alvar\xe1","amea\xe7a","an\xe1lise","anul\xe1vel","apela\xe7\xe3o","aplica\xe7\xe3o","ap\xf3s","associa\xe7\xe3o","at\xe9","aten\xe7\xe3o","atrav\xe9s","audi\xeancia","autoriza\xe7\xe3o","b\xe1sica","b\xe1sico","benef\xedcio","benef\xedcios","Brasil","c\xe2mara","cap\xedtulo","caracter\xedstica","certid\xe3o","cidad\xe3o","cidad\xe3os","cita\xe7\xe3o","cl\xe1usula","cl\xe1usulas","c\xf3digo","c\xf3digos","compet\xeancia","conclus\xe3o","cons\xf3rcio","Constitui\xe7\xe3o","contempor\xe2neo","conte\xfado","conte\xfados","contrata\xe7\xe3o","contribui\xe7\xe3o","controv\xe9rsia","crian\xe7a","cr\xedtica","culp\xe1vel","d\xfavida","h\xe1","decad\xeancia","decis\xe3o","decis\xf5es","defini\xe7\xe3o","den\xfancia","deten\xe7\xe3o","determina\xe7\xe3o","dever\xe1","diferen\xe7a","dispon\xedveis","dispon\xedvel","div\xf3rcio","educa\xe7\xe3o","efic\xe1cia","elei\xe7\xe3o","elei\xe7\xf5es","eletr\xf4nica","eletr\xf4nico","escriv\xe3o","esp\xe9cie","espec\xedfica","espec\xedfico","est\xe3o","evid\xeancia","evolu\xe7\xe3o","exce\xe7\xe3o","execu\xe7\xe3o","exerc\xedcio","exerc\xedcios","exist\xeancia","fam\xedlia","federa\xe7\xe3o","f\xe9rias","fian\xe7a","fiscaliza\xe7\xe3o","fun\xe7\xe3o","funcion\xe1rio","fun\xe7\xf5es","funda\xe7\xe3o","g\xeanero","heran\xe7a","heterog\xeaneo","hist\xf3ria","homog\xeaneo","il\xedcito","imposs\xedvel","imprescrit\xedvel","inafian\xe7\xe1vel","indeniza\xe7\xe3o","independ\xeancia","inqu\xe9rito","inst\xe2ncia","instru\xe7\xe3o","interpreta\xe7\xe3o","intima\xe7\xe3o","introdu\xe7\xe3o","inv\xe1lido","invent\xe1rio","investiga\xe7\xe3o","j\xe1","judici\xe1rio","jur\xeddica","jur\xeddicas","jur\xeddico","jur\xeddicos","jurisdi\xe7\xe3o","jurisprud\xeancia","justi\xe7a","legisla\xe7\xe3o","leg\xedtima","leg\xedtimo","les\xe3o","les\xf5es","licen\xe7a","licita\xe7\xe3o","l\xedcito","mar\xedtimo","mat\xe9ria","mat\xe9rias","m\xe1ximo","m\xeas","miner\xe1rio","m\xednimo","minist\xe9rio","munic\xedpio","munic\xedpios","n\xe3o","necess\xe1ria","necess\xe1rio","notifica\xe7\xe3o","n\xfamero","n\xfameros","obriga\xe7\xe3o","obriga\xe7\xf5es","obrigat\xf3ria","obrigat\xf3rio","observa\xe7\xe3o","of\xedcio","opini\xe3o","or\xe7ament\xe1rio","\xf3rg\xe3o","\xf3rg\xe3os","par\xe1grafo","per\xedcia","p\xe9trea","p\xe9treas","poder\xe1","pol\xeamica","pol\xedtica","pol\xedtico","portugu\xeas","poss\xedvel","pr\xe1tica","pr\xe1tico","precat\xf3ria","prescri\xe7\xe3o","previd\xeancia","previdenci\xe1rio","princ\xedpio","princ\xedpios","pris\xe3o","prote\xe7\xe3o","provis\xf3rio","pr\xf3xima","pr\xf3ximo","p\xfablica","p\xfablico","pun\xedvel","quest\xe3o","quest\xf5es","reclus\xe3o","regulamenta\xe7\xe3o","rela\xe7\xe3o","relat\xf3rio","rep\xfablica","resolu\xe7\xe3o","r\xe9u","revoga\xe7\xe3o","rogat\xf3ria","sal\xe1rio","s\xe3o","sa\xfade","se\xe7\xe3o","seguran\xe7a","semelhan\xe7a","senten\xe7a","ser\xe1","ser\xe3o","servi\xe7o","servi\xe7os","simult\xe2neo","s\xedntese","situa\xe7\xe3o","subt\xedtulo","subtra\xe7\xe3o","sucess\xe3o","s\xfamula","s\xfamulas","tamb\xe9m","tempor\xe1rio","tend\xeancia","te\xf3rico","territ\xf3rio","t\xedtulo","t\xf3pico","t\xf3picos","tr\xe2nsito","tr\xeas","tribut\xe1ria","tribut\xe1rio","\xfaltima","\xfaltimo","uni\xe3o","\xfanica","\xfanico","urban\xedstico","urg\xeancia","usucapi\xe3o","v\xe1lida","v\xe1lido","vig\xeancia","viol\xeancia","v\xedtima","v\xedtimas"],A.G("a4<c,c>"))
D.Vo=new A.t(!0,B.a4,null,null,null,null,null,B.q,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.euN=new A.H("Esta resposta n\xe3o trouxe fonte externa consultada. Abaixo est\xe1 s\xf3 a base legal citada no texto.",null,D.Vo,null,null,null,null,null,null,null,null)
D.dkz=new A.B(B.cm,D.euN,null)
D.dd2=new AP.EG(B.cx,"Ouvindo no Chat Jur\xeddico",null)
D.dll=new A.B(Aq.kH,D.dd2,null)
D.egq=new A.H("Sem conversas ainda.",null,B.bQ,null,null,null,null,null,null,null,null)
D.dlU=new A.B(B0.Ni,D.egq,null)
D.aZW=new A.E(1,0.011764705882352941,0.00784313725490196,0.01568627450980392,B.p)
D.aWB=new A.E(1,0.09411764705882353,0.01568627450980392,0.0392156862745098,B.p)
D.ccj=w([B.D,D.aZW,D.aWB],x.W)
D.ct7=w([0,0.72,1],x.n)
D.dzj=new A.jr(B.v,0.5,B.O,null,0,D.ccj,D.ct7,null)
D.dH1=new A.aJ(0.82,0.35,0.1)
D.dIE=new A.aJ(0.55,0.25,0.2)
D.dJk=new A.aJ(1,0.45,0)
D.dKr=new A.d9([-2.55,1.45,0.52,2.2])
D.dKt=new A.d9([0.55,1.45,0.52,2.2])
D.dKu=new A.d9(["pdf",B.bW,"PDF","Anexar documento"])
D.br_=new A.ai(61214,"MaterialIcons",!1)
D.dKK=new A.d9(["camera",D.br_,"C\xe2mera","Tirar foto"])
D.dKY=new A.d9([-0.75,0.72,0.2,1.4])
D.dL3=new A.d9([2.35,0.72,0.2,1.4])
D.dNQ=new A.fB("/chat-juridico",null)
D.bAS=new A.a7(B3.OD,14,B.o,null,null,null)
D.eis=new A.H("An\xe1lise em tempo real",null,Ad.wz,null,null,null,B.x,null,1,null,null)
D.bd4=new A.bR(1,B.ap,D.eis,null)
D.cjp=w([D.bAS,B.N,D.bd4],x.p)
D.dOX=new A.dl(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.cjp,null)
D.dep={art:0,artigo:1,da:2,do:3,de:4,das:5,dos:6,e:7}
D.dRN=new A.c0(D.dep,8,x.M)
D.dfm={o:0,a:1,os:2,as:3,de:4,da:5,do:6,das:7,dos:8,e:9,em:10,no:11,na:12,nos:13,nas:14,que:15,qual:16,quais:17,como:18,por:19,para:20,com:21,sem:22,sobre:23,explique:24,explica:25,diferenca:26,entre:27,funciona:28,sao:29,"\xe9":30,um:31,uma:32,ao:33,aos:34,se:35,me:36}
D.dS8=new A.c0(D.dfm,37,x.M)
D.auG=new A.al(0,46)
D.dUo=new A.al(72,72)
D.dUw=new A.al(1/0,50)
D.dVp=new A.aa(20,20,AW.L9,null)
D.elV=new A.H("N\xe3o consegui tirar a foto agora.",null,null,null,null,null,null,null,null,null,null)
D.dWi=new A.eu(D.elV,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.ejK=new A.H("Arquivo maior que 8MB",null,null,null,null,null,null,null,null,null,null)
D.dWY=new A.eu(D.ejK,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.u,null)
D.TX=new C.a08(0,"waiting")
D.Iq=new C.a08(1,"running")
D.av8=new C.a08(2,"done")
D.Ir=new C.a08(3,"failed")
D.dXV=new G.RO(B.A,B.A,B.A,B.A,B.bo,B.A,B.cL)
D.e5Y=new A.t(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axh=new A.t(!0,B.f,null,null,null,null,null,B.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8P=new A.t(!0,B.f,null,null,null,null,15.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eb1=new A.t(!0,B.a4,null,null,null,null,null,B.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecS=new A.t(!0,null,null,null,null,null,16,B.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edC=new A.t(!0,B.o,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ei9=new A.H("Virar card",null,null,null,null,null,null,null,null,null,null)
D.emn=new A.H("Praticar",null,null,null,null,null,null,null,null,null,null)
D.epu=new A.H("C\xe2mera",null,null,null,null,null,null,null,null,null,null)
D.eqS=new A.H("Nenhuma base legal foi citada nesta resposta.",null,H.bY,null,null,null,null,null,null,null,null)
D.ero=new A.H("Personalizar...",null,Aw.qa,null,null,null,null,null,null,null,null)
D.e9H=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,23,B.al,null,-0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eu6=new A.H("Como posso ajudar hoje?",null,D.e9H,B.I,null,null,null,null,null,null,null)
D.fbu=new A.z("chat-juridico-voltar",x.O)
D.fc3=new A.z("chat-juridico-horizonte-eventos",x.O)
D.fgh=new A.z("chat-juridico-buraco-negro",x.O)
D.fgn=new A.z("chat-praticar-tema",x.O)
D.aA9=new A.z("chat-juridico-microfone",x.O)
D.fgI=new A.z("chat-juridico-campo",x.O)
D.fhu=new A.z("chat-anexo-disparar",x.O)
D.fhZ=new A.z("chat-menu-conversas",x.O)
D.fig=new A.z("dots",x.O)
D.fj8=new A.z("chat-juridico-tela-dedicada",x.O)
D.fjF=new A.z("chat-nova-conversa",x.O)
D.fkm=new A.z("chat-analise-tempo-real-selo",x.O)
D.fku=new A.z("chat-praticar-salvar",x.O)
D.fkS=new A.z("chat-juridico-enviar",x.O)
D.flf=new A.z("chat-praticar-gerar",x.O)
D.flq=new A.z("chat-praticar",x.O)
D.foG=new C.aim(null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"fhj","ezx",()=>A.V("\\[([^\\]]*)\\]\\((https?://[^)\\s]+)\\)|\\*\\*([^*]+)\\*\\*|__([^_]+)__|~~([^~\\n]+)~~|\\*([^*\\n]+)\\*|_([^_\\n]+)_|`([^`\\n]+)`|(https?://[^\\s)]+)",!0,!1,!1,!1))})()};
(a=>{a["ujbbx+GkEA1V+RZGI9UI+RC9moI="]=a.current})($__dart_deferred_initializers__);