((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,I,B={
cB(d){var w=d==null?null:C.b.p(J.a_(d))
return w==null?"":w},
vL(d){var w
if(x.j.b(d)){w=J.fs(d,x.f)
w=A.eO(w,new B.dRW(),w.$ti.i("M.E"),x.P)
w=A.I(w,A.N(w).i("M.E"))}else w=L.bc
return w},
eeA(d,e){var w,v=d.toLowerCase(),u=new B.e4o(v)
switch(e){case"conceituais":w=u.$1(A.a(["conceitu","faculdade","teoria","fundamento"],x.s))
break
case"concursos":w=u.$1(A.a(["concurso"],x.s))
break
case"policiais":w=u.$1(A.a(["policia","pol\xedcia","policial","carreira policial"],x.s))
break
case"oab":w=u.$1(A.a(["oab","exame de ordem","ordem dos advogados"],x.s))
break
default:w=C.b.k(v,e.toLowerCase())
break}return w},
ema(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){return new B.h7(o,l,d,n,k,f,v,q,e,g,r,t,w,p,m,j,h,u,i,s)},
eNU(d){return B.e96(d)},
e96(d3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4="resposta_correta",a5=null,a6="gabarito",a7="enunciado",a8="disciplina",a9="assunto",b0="tema_central",b1="tema",b2="nivel",b3="banca",b4="texto_associado",b5="imagem_url",b6="gabarito_comentado",b7="correct_comment",b8="comentario_ia",b9="comentario",c0="explicacao",c1="incorrect_comment",c2="comentario_incorretas",c3="base_legal",c4="baseLegal",c5="segmento",c6="cargo",c7=J.Q(d3),c8=x.f,c9=c8.b(c7.h(d3,"payload"))?A.bQ(c8.a(c7.h(d3,"payload")),x.N,x.z):C.bJ,d0=c8.b(c7.h(d3,a4))?A.bQ(c8.a(c7.h(d3,a4)),x.N,x.z):C.bJ,d1=x.N,d2=A.J(d1,d1)
for(w=0;w<5;++w){v=I.Q_[w]
d1=c7.h(d3,"alt_"+v)
if(d1==null)d1=c7.h(d3,"alternativa_"+v)
u=d1==null?a5:C.b.p(J.a_(d1))
if(u==null)u=""
if(u.length!==0)d2.n(0,v,u)}d1=c9.h(0,"opcoes")
if(d1==null)d1=c7.h(d3,"opcoes")
t=d1==null?c7.h(d3,"alternativas"):d1
if(t==null)t=c7.h(d3,"options")
if(x.j.b(t)){d1=J.Q(t)
s=0
for(;;){if(!(s<d1.gD(t)&&s<5))break
r=d1.h(t,s)
if(c8.b(r)){q=J.Q(r)
p=q.h(r,"id")
if(p==null)p=q.h(r,"letra")
p=p==null?a5:C.b.p(J.a_(p))
if(p==null)p=""
o=p.toLowerCase()
v=o.length===0?"abcde"[s]:o[0]
p=q.h(r,"texto")
if(p==null)p=q.h(r,"label")
q=p==null?q.h(r,"alternativa"):p
u=q==null?a5:C.b.p(J.a_(q))
if(u==null)u=""
if(u.length!==0)d2.n(0,v,u)}else{q=r==null
p=q?a5:C.b.p(J.a_(r))
if((p==null?"":p).length!==0){p="abcde"[s]
q=q?a5:C.b.p(J.a_(r))
d2.n(0,p,q==null?"":q)}}++s}}else if(c8.b(t))J.kz(t,new B.bFs(d2))
c8=c7.h(d3,"gabarito_oficial")
if(c8==null)c8=c7.h(d3,a6)
if(c8==null)c8=d0.h(0,"id_correto")
if(c8==null)c8=d0.h(0,a6)
c8=B.cB(c8==null?c9.h(0,a6):c8)
n=A.V("[a-e]",!0,!1,!1,!1).bq(c8.toLowerCase())
m=n==null?a5:n.b[0]
if(m==null)m=""
c8=B.cB(c7.h(d3,"id"))
d1=c7.h(d3,a7)
if(d1==null)d1=c7.h(d3,"text")
if(d1==null)d1=c9.h(0,a7)
d1=B.cB(d1==null?c9.h(0,"pergunta"):d1)
q=c7.h(d3,a8)
if(q==null)q=c9.h(0,a8)
if(B.cB(q==null?c9.h(0,"area"):q).length===0)q=a5
else{q=c7.h(d3,a8)
if(q==null)q=c9.h(0,a8)
q=B.cB(q==null?c9.h(0,"area"):q)}p=c7.h(d3,a9)
if(B.cB(p==null?c9.h(0,a9):p).length===0)p=a5
else{p=c7.h(d3,a9)
p=B.cB(p==null?c9.h(0,a9):p)}l=c7.h(d3,b0)
if(l==null)l=c7.h(d3,b1)
if(B.cB(l==null?c9.h(0,b1):l).length===0)l=a5
else{l=c7.h(d3,b0)
if(l==null)l=c7.h(d3,b1)
l=B.cB(l==null?c9.h(0,b1):l)}k=c7.h(d3,b2)
if(B.cB(k==null?c9.h(0,b2):k).length===0)k=a5
else{k=c7.h(d3,b2)
k=B.cB(k==null?c9.h(0,b2):k)}j=c7.h(d3,"ano")
if(j==null)j=c7.h(d3,"year")
if(j==null)j=c9.h(0,"ano")
j=typeof j=="number"?C.k.ab(j):A.ba(B.cB(j),a5)
i=c7.h(d3,b3)
if(B.cB(i==null?c9.h(0,b3):i).length===0)i=a5
else{i=c7.h(d3,b3)
i=B.cB(i==null?c9.h(0,b3):i)}h=B.cB(c7.h(d3,"orgao")).length===0?a5:B.cB(c7.h(d3,"orgao"))
g=B.cB(c7.h(d3,"prova")).length===0?a5:B.cB(c7.h(d3,"prova"))
f=c7.h(d3,b4)
if(B.cB(f==null?c9.h(0,b4):f).length===0)f=a5
else{f=c7.h(d3,b4)
f=B.cB(f==null?c9.h(0,b4):f)}e=c7.h(d3,b5)
if(B.cB(e==null?c9.h(0,b5):e).length===0)e=a5
else{e=c7.h(d3,b5)
e=B.cB(e==null?c9.h(0,b5):e)}d=c7.h(d3,b6)
if(d==null)d=c7.h(d3,b7)
if(d==null)d=c7.h(d3,b8)
if(d==null)d=c7.h(d3,b9)
if(d==null)d=d0.h(0,c0)
if(B.cB(d==null?c9.h(0,c0):d).length===0)d=a5
else{d=c7.h(d3,b6)
if(d==null)d=c7.h(d3,b7)
if(d==null)d=c7.h(d3,b8)
if(d==null)d=c7.h(d3,b9)
if(d==null)d=d0.h(0,c0)
d=B.cB(d==null?c9.h(0,c0):d)}a0=c7.h(d3,c1)
if(B.cB(a0==null?c7.h(d3,c2):a0).length===0)a0=a5
else{a0=c7.h(d3,c1)
a0=B.cB(a0==null?c7.h(d3,c2):a0)}a1=c7.h(d3,c3)
if(a1==null)a1=c9.h(0,c3)
if(B.cB(a1==null?c9.h(0,c4):a1).length===0)a1=a5
else{a1=c7.h(d3,c3)
if(a1==null)a1=c9.h(0,c3)
a1=B.cB(a1==null?c9.h(0,c4):a1)}a2=c7.h(d3,c5)
if(B.cB(a2==null?c9.h(0,c5):a2).length===0)a2=a5
else{a2=c7.h(d3,c5)
a2=B.cB(a2==null?c9.h(0,c5):a2)}a3=c7.h(d3,c6)
if(B.cB(a3==null?c9.h(0,c6):a3).length===0)c7=a5
else{c7=c7.h(d3,c6)
c7=B.cB(c7==null?c9.h(0,c6):c7)}return B.ema(d2,j,p,i,a1,c7,a0,q,d1,d,m,c8,e,k,h,c9.gae(c9)?"questoes":"aprender_blocos",g,a2,l,f)},
eJN(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new B.mp(i,m,o,d,r,q,h,f,g,n,e,k,j,l,s)},
eJO(d){return B.ejA(d)},
ejA(d){var w,v,u,t,s,r,q,p,o,n,m,l="pergunta",k="resposta",j=J.Q(d),i=x.f,h=i.b(j.h(d,"payload"))?A.bQ(i.a(j.h(d,"payload")),x.N,x.z):C.bJ
i=new B.bng(d,h)
w=B.cB(j.h(d,"id"))
v=j.h(d,l)
if(v==null)v=h.h(0,l)
v=B.cB(v==null?h.h(0,"frente"):v)
j=j.h(d,k)
if(j==null)j=h.h(0,k)
j=B.cB(j==null?h.h(0,"verso"):j)
u=i.$2("area","disciplina")
t=i.$2("tema","assunto")
s=i.$1("subtema")
r=i.$1("exemplo")
q=i.$1("base_legal")
p=i.$1("dica")
o=i.$2("reforco_conteudo","reforco")
n=i.$2("artigo_numero","artigo")
m=i.$1("lei_slug")
return B.eJN(u,n,q,p,r,w,i.$2("lei_nome","lei"),m,i.$2("parte_artigo","dispositivo"),v,o,j,i.$1("status"),s,t,i.$1("tipo"))},
a51(d){var w,v=A.V("[\xe1\xe0\xe2\xe3]",!0,!1,!1,!1)
v=A.a4(d.toLowerCase(),v,"a")
w=A.V("[\xe9\xea]",!0,!1,!1,!1)
v=A.a4(v,w,"e")
v=A.a4(v,"\xed","i")
w=A.V("[\xf3\xf4\xf5]",!0,!1,!1,!1)
v=A.a4(v,w,"o")
v=A.a4(v,"\xfa","u")
v=A.a4(v,"\xe7","c")
v=A.a4(v,"\xba","")
return A.a4(v,"\xb0","")},
euh(d,e){var w,v,u,t,s="[^a-z0-9]"
if(d==null)return!1
w=B.a51(d)
v=A.V(s,!0,!1,!1,!1)
u=A.a4(w,v,"")
w=B.a51(e)
v=A.V(s,!0,!1,!1,!1)
t=A.a4(w,v,"")
if(u===t)return!0
return D.amg.h(0,u)===t||D.amg.h(0,t)===u},
ecF(d,e,f){var w,v,u=B.a51(d)
if(f!=null&&C.b.p(f).length!==0)if(C.b.k(u,B.a51(f)))return!0
w=e.toLowerCase()
v=D.d2_.h(0,w)
if(v==null)v=C.t
if(C.c.aO(v,C.b.gdW(u)))return!0
v=A.V("(^|[^a-z0-9])"+A.Aj(w)+"([^a-z0-9]|$)",!0,!1,!1,!1)
return v.b.test(u)},
avC(d){var w,v=B.cB(d)
v=A.a4(v.toLowerCase(),"art.","")
v=A.a4(v,"artigo","")
v=A.a4(v,"\xba","")
v=A.a4(v,"\xb0","")
w=A.V("\\s+",!0,!1,!1,!1)
v=A.a4(v,w,"")
w=A.V("\\.$",!0,!1,!1,!1)
return A.a4(v,w,"")},
eyg(d,e){var w,v
if(e==null||C.b.p(e).length===0)return!0
w=B.avC(e)
v=B.avC(d)
if(v.length===0)return!1
return v===w},
euw(d,e){var w=B.a51(d),v=A.V("(?:art\\.?|artigo)\\s*"+e+"(?![0-9])",!0,!1,!1,!1)
return v.b.test(w)},
fad(d,e,f,g,h,i){var w,v,u,t,s=null
if(B.euh(s,h)){w=A.V("^\\d+",!0,!1,!1,!1).bq(B.cB(s))
w=w==null?s:w.b[0]
w=A.ba(w==null?"":w,s)===e&&B.eyg(s,f)}else w=!1
if(w)return!0
if(f!=null&&C.b.k(B.avC(f),"-"))return!1
v=new A.ab(A.a([d.ch,null,d.f,d.r],x.m),B.avH(),x.C).a5(0," ")
if(!B.euw(v,e))return!1
if(B.ecF(v,h,g))return!0
if(i==null||C.b.p(i).length===0)return!1
u=B.a51(B.cB(d.e))
t=B.a51(i)
return C.b.k(u,t)||C.b.k(t,u)},
f6j(d,e,f,g,h){var w,v
if(f!=null&&C.b.k(B.avC(f),"-")&&!B.eyg(d.z,f))return!1
w=A.V("^\\d+",!0,!1,!1,!1).bq(B.cB(d.z))
w=w==null?null:w.b[0]
if(A.ba(w==null?"":w,null)===e)w=B.euh(d.Q,h)||B.ecF(B.cB(d.as),h,g)
else w=!1
if(w)return!0
v=new A.ab(A.a([d.w,d.as,d.e,d.f],x.m),B.avH(),x.C).a5(0," ")
return B.euw(v,e)&&B.ecF(v,h,g)},
dRW:function dRW(){},
e4o:function e4o(d){this.a=d},
h7:function h7(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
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
_.Q=o
_.as=p
_.at=q
_.ax=r
_.ay=s
_.ch=t
_.db=u
_.dx=v
_.dy=w},
bFs:function bFs(d){this.a=d},
mp:function mp(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
_.Q=o
_.as=p
_.at=q
_.ay=r},
bng:function bng(d,e){this.a=d
this.b=e},
FB:function FB(){},
bTr:function bTr(){},
bTs:function bTs(){},
bTm:function bTm(d){this.a=d},
bTl:function bTl(d){this.a=d},
bSO:function bSO(){},
bSP:function bSP(d){this.a=d},
bSN:function bSN(d,e,f){this.a=d
this.b=e
this.c=f},
bSL:function bSL(d){this.a=d},
bSM:function bSM(d){this.a=d},
bSE:function bSE(){},
bSF:function bSF(){},
bSG:function bSG(){},
bSH:function bSH(d,e,f){this.a=d
this.b=e
this.c=f},
bSI:function bSI(d,e,f){this.a=d
this.b=e
this.c=f},
bTj:function bTj(){},
bTk:function bTk(d){this.a=d},
bTb:function bTb(d,e,f){this.a=d
this.b=e
this.c=f},
bTa:function bTa(d,e,f){this.a=d
this.b=e
this.c=f},
bTc:function bTc(d,e,f){this.a=d
this.b=e
this.c=f},
bT9:function bT9(d,e,f){this.a=d
this.b=e
this.c=f},
bTd:function bTd(d,e,f){this.a=d
this.b=e
this.c=f},
bT8:function bT8(d,e,f){this.a=d
this.b=e
this.c=f},
bTe:function bTe(d,e,f){this.a=d
this.b=e
this.c=f},
bT7:function bT7(d,e,f){this.a=d
this.b=e
this.c=f},
bTf:function bTf(d,e,f){this.a=d
this.b=e
this.c=f},
bT6:function bT6(d,e,f){this.a=d
this.b=e
this.c=f},
bTg:function bTg(d,e,f){this.a=d
this.b=e
this.c=f},
bTh:function bTh(){},
bTi:function bTi(d){this.a=d},
bT_:function bT_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bSZ:function bSZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bT0:function bT0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bSY:function bSY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bT1:function bT1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bSX:function bSX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bT2:function bT2(d,e,f){this.a=d
this.b=e
this.c=f},
bSW:function bSW(d,e,f){this.a=d
this.b=e
this.c=f},
bT3:function bT3(d,e,f){this.a=d
this.b=e
this.c=f},
bT4:function bT4(){},
bT5:function bT5(d){this.a=d},
bTE:function bTE(){},
bTD:function bTD(d,e,f){this.a=d
this.b=e
this.c=f},
bTF:function bTF(){},
bTG:function bTG(){},
bSJ:function bSJ(d){this.a=d},
bSK:function bSK(d){this.a=d},
bTn:function bTn(){},
bTo:function bTo(){},
bTp:function bTp(){},
bTq:function bTq(){},
bTK:function bTK(){},
bTL:function bTL(){},
bTI:function bTI(){},
bTJ:function bTJ(){},
bTt:function bTt(){},
bTy:function bTy(d){this.a=d},
bTz:function bTz(d){this.a=d},
bTA:function bTA(d){this.a=d},
bTB:function bTB(d){this.a=d},
bTu:function bTu(d){this.a=d},
bTC:function bTC(){},
bTv:function bTv(d){this.a=d},
bTw:function bTw(){},
bTx:function bTx(d){this.a=d},
bSQ:function bSQ(){},
bSR:function bSR(){},
bSS:function bSS(d,e,f){this.a=d
this.b=e
this.c=f},
bST:function bST(d){this.a=d},
bSU:function bSU(d){this.a=d},
bSV:function bSV(d){this.a=d},
bTH:function bTH(d,e){this.a=d
this.b=e},
ewR(d,e,f){var w,v,u,t,s,r=J.r(e,"_dedupe"),q=r==null?null:J.a_(r)
if(q==null)q=""
r=A.a([],x.t)
for(w=d.length,v=q.length!==0,u=0;u<d.length;d.length===w||(0,A.K)(d),++u){t=d[u]
if(v){s=J.r(t,"_dedupe")
s=(s==null?null:J.a_(s))!==q}else s=!0
if(s)r.push(t)}r.push(e)
w=r.length
if(w>f)C.c.AO(r,0,w-f)
return r},
ebJ(d){var w,v,u,t,s,r,q,p,o=A.a([],x.t)
for(u=d.length,t=x.f,s=x.N,r=x.z,q=0;q<d.length;d.length===u||(0,A.K)(d),++q){w=d[q]
try{v=C.R.bw(0,w,null)
if(t.b(v))J.b6(o,A.bQ(v,s,r))}catch(p){}}return o},
avn(d,e){var w=0,v=A.m(x.H),u,t,s,r,q,p,o,n
var $async$avn=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.bi(),$async$avn)
case 2:r=g
q=K.a5K()
w=3
return A.b(E.qO(r,d,q),$async$avn)
case 3:p=g
o=r.fj(p)
n=B.ebJ(o==null?C.t:o)
o=A.c8(e,x.N,x.z)
if(q!=null)o.n(0,"user_id",q)
u=B.ewR(n,o,500)
o=A.a([],x.s)
for(t=u.length,s=0;s<u.length;u.length===t||(0,A.K)(u),++s)o.push(C.R.bo(u[s],null))
w=4
return A.b(r.aN("StringList",p,o),$async$avn)
case 4:return A.k(null,v)}})
return A.l($async$avn,v)},
NA(d,e,f){return B.f5J(d,e,f)},
f5J(a3,a4,a5){var w=0,v=A.m(x.k),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$NA=A.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.bi(),$async$NA)
case 3:e=a7
w=4
return A.b(E.qO(e,a3,a5),$async$NA)
case 4:d=a7
a0=e.fj(d)
a1=B.ebJ(a0==null?C.t:a0)
if(a1.length===0){u=D.dEy
w=1
break}r=A.a([],x.t)
q=0
p=!1
a0=a1.length,l=x.N,k=x.z,j=0
case 5:if(!(j<a1.length)){w=7
break}o=a1[j]
i=J.r(o,"user_id")
h=i==null?null:J.a_(i)
if(!p)i=h!=null&&h!==a5
else i=!0
if(i){J.b6(r,o)
w=6
break}t=9
i=A.tt(null,null,l,k)
i.v(0,o)
n=i
g=n
J.ln(g,"_dedupe")
m=g
w=12
return A.b(a4.$1(m),$async$NA)
case 12:++q
t=2
w=11
break
case 9:t=8
a2=s.pop()
p=!0
J.b6(r,o)
w=11
break
case 8:w=2
break
case 11:case 6:a1.length===a0||(0,A.K)(a1),++j
w=5
break
case 7:w=J.am(r)===0?13:15
break
case 13:w=16
return A.b(e.H(0,d),$async$NA)
case 16:w=14
break
case 15:n=A.a([],x.s)
for(a0=r,l=a0.length,j=0;j<a0.length;a0.length===l||(0,A.K)(a0),++j)n.push(C.R.bo(a0[j],null))
w=17
return A.b(e.aN("StringList",d,n),$async$NA)
case 17:case 14:u=new A.ant(q,J.am(r))
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$NA,v)},
ee_(d,e,f){var w=A.ct(d,x.N)
w.v(0,e)
return w.c7(f)}},D,E,K,F,L,G,H
J=c[1]
A=c[0]
C=c[2]
I=c[684]
B=a.updateHolder(c[260],B)
D=c[994]
E=c[292]
K=c[295]
F=c[273]
L=c[322]
G=c[276]
H=c[286]
B.h7.prototype={
gqg(){var w=this
return w.a.length!==0&&w.b.length!==0&&w.c.a>=2&&w.d.length!==0}}
B.mp.prototype={
gXY(){return this.a.length!==0&&this.b.length!==0&&this.c.length!==0}}
B.FB.prototype={
gmz(){var w,v
try{w=$.b3().b
w===$&&A.e()
return w}catch(v){return null}},
qT(d,e){return this.bRk(d,e)},
bRj(d){return this.qT(d,null)},
bRk(d,e){var w=0,v=A.m(x.Q),u,t=this,s
var $async$qT=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:s=t.gmz()
if(s==null)throw A.y(A.aX(y.h))
u=s.h0(d,e,x.z).aB(0,C.ds)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$qT,v)},
Kq(){var w=0,v=A.m(x.a),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Kq=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:t=4
a4=B
w=7
return A.b(r.qT("questoes_areas",A.a7(["_nivel",null,"_cargo_id",null],x.N,x.z)),$async$Kq)
case 7:q=a4.vL(a6)
f=q
f=new A.ab(f,new B.bTr(),A.a3(f).i("ab<1,c>")).bI(0,new B.bTs())
f=A.ct(f,f.$ti.i("M.E"))
e=A.I(f,A.N(f).c)
C.c.em(e)
p=e
if(J.am(p)!==0){u=p
w=1
break}t=2
w=6
break
case 4:t=3
a2=s.pop()
o=A.a2(a2)
n=A.ak(a2)
w=6
break
case 3:w=2
break
case 6:m=r.gmz()
if(m==null){u=C.t
w=1
break}t=9
l=A.ar(x.N)
k=null
j=0
case 12:if(!(j<500)){w=14
break}i=m.a1("questoes").av(0,"disciplina").oN("disciplina","is",null)
if(k!=null){f=i
a0=f.ez(f.eB("disciplina","gt."+k))
i=new A.iA(a0.a,a0.b,A.fC("supabase.postgrest"),f.$ti)}a4=B
w=15
return A.b(J.VN(i,"disciplina",!0).c4(1),$async$Kq)
case 15:h=a4.vL(a6)
if(J.am(h)===0){w=14
break}f=J.r(J.ek(h),"disciplina")
a1=f==null?null:C.b.p(J.a_(f))
g=a1==null?"":a1
if(J.am(g)===0||J.E(g,k)){w=14
break}J.b6(l,g)
k=g
case 13:++j
w=12
break
case 14:f=l
f=A.I(f,A.N(f).c)
C.c.em(f)
u=f
w=1
break
t=2
w=11
break
case 9:t=8
a3=s.pop()
u=C.t
w=1
break
w=11
break
case 8:w=2
break
case 11:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Kq,v)},
bT0(d){var w=J.bN(d,new B.bTm(A.ar(x.N)))
w=A.I(w,w.$ti.i("M.E"))
return w},
bSy(d,e){var w
if(e.length===0)return!0
w=new A.ab(A.a([d.db,d.dx,d.w,d.z,d.Q],x.m),B.avH(),x.C).a5(0," ").toLowerCase()
if(C.b.p(w).length===0)return!0
return C.c.aO(e,new B.bTl(w))},
aDW(d,e,f){var w=this.bT0(d),v=A.a3(w).i("X<1>"),u=A.I(new A.X(w,new B.bSN(this,new B.bSO(),e),v),v.i("M.E"))
if(e.Q)C.c.lM(u,C.f_)
return f?A.bV(u,0,A.cv(e.y,"count",x.S),A.a3(u).c).bx(0):u},
buT(d,e){return this.aDW(d,e,!0)},
ya(d,e){return this.bhP(d,e)},
bhP(a8,a9){var w=0,v=A.m(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$ya=A.i(function(b0,b1){if(b0===1){s.push(b1)
w=t}for(;;)switch(w){case 0:a3=a9.x
a4=A.hq(a3,A.a3(a3).c)
a3=a9.a
if(a3==="revisar")a4.E(0,"errei")
if(a3==="novas"||a9.as)a4.E(0,"nao_resolvidas")
if(a3==="favoritas")a4.E(0,"favoritas")
if(a4.a===0){u=r.buT(a8,a9)
w=1
break}a6=J
w=3
return A.b(E.ng("questoes_favoritas_v1",null,null),$async$ya)
case 3:i=a6.uj(b1)
a3=x.N
q=A.J(a3,x.y)
p=r.gmz()
h=p
if(h==null)g=null
else{h=h.gaP().e.a
h=h==null?null:h.r
g=h==null?null:h.a}o=g
w=a4.aO(0,new B.bSE())&&p!=null&&o!=null?4:5
break
case 4:t=7
a3=J.bI(a8,new B.bSF(),a3).bI(0,new B.bSG())
a3=A.ct(a3,a3.$ti.i("M.E"))
f=A.I(a3,A.N(a3).c)
n=f
m=A.a([],x.t)
l=0
case 10:if(!(l<J.am(n))){w=12
break}k=J.b8x(n,l,Math.min(l+200,J.am(n)))
a6=J
a7=m
w=13
return A.b(A.h9(new B.bSH(p,o,k),null,1000),$async$ya)
case 13:a6.e0(a7,b1)
case 11:l+=200
w=10
break
case 12:for(a3=m,h=a3.length,e=0;e<a3.length;a3.length===h||(0,A.K)(a3),++e){j=a3[e]
d=J.r(j,"questao_id")
d=d==null?null:C.b.p(J.a_(d))
if(d==null)d=""
if(!J.E(J.r(j,"acertou"),!0)){a0=J.r(j,"acertou")
a0=a0==null?null:C.b.p(J.a_(a0))
if(a0==null)a0=""
a0=a0.toLowerCase()==="true"}else a0=!0
J.bn(q,d,a0)}t=2
w=9
break
case 7:t=6
a5=s.pop()
w=9
break
case 6:w=2
break
case 9:case 5:a3=r.aDW(a8,a9,!1)
h=A.a3(a3).i("X<1>")
a2=A.I(new A.X(a3,new B.bSI(a4,i,q),h),h.i("M.E"))
u=A.bV(a2,0,A.cv(a9.y,"count",x.S),A.a3(a2).c).bx(0)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$ya,v)},
Da(){var w=0,v=A.m(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$Da=A.i(function(a8,a9){if(a8===1){s.push(a9)
w=t}for(;;)switch(w){case 0:a4=B
w=3
return A.b(F.HH("questao"),$async$Da)
case 3:a5=a9
a6=J
w=4
return A.b(E.ng("questoes_favoritas_v1",null,null),$async$Da)
case 4:a6=a6.uj(a9)
a7=J
w=5
return A.b(E.ng("questoes_favoritas_excluidas_v1",null,null),$async$Da)
case 5:a0=a4.ee_(a5,a6,a7.uj(a9))
a1=A.I(a0,A.N(a0).c)
a2=r.gmz()
if(a1.length===0||a2==null){u=D.nY
w=1
break}q=A.J(x.N,x.X)
a0=A.a3(a1),j=a0.c,a0=a0.i("ic<1>"),i=0
case 6:if(!(i<a1.length)){w=8
break}h=new A.ic(a1,i,null,a0)
h.lP(a1,i,null,j)
p=h.iH(0,100).bx(0)
g=0
case 9:if(!(g<2)){w=11
break}o=D.afT[g]
t=13
h=a2.a1(o).iZ(0)
f=h.ez(h.eB("id","in.("+h.o9(p)+")"))
a4=B
w=16
return A.b(new A.iA(f.a,f.b,A.fC("supabase.postgrest"),h.$ti),$async$Da)
case 16:n=a4.vL(a9)
for(h=n,h=new A.ab(h,B.a5A(),A.a3(h).i("ab<1,h7>")).bI(0,new B.bTj()),f=J.af(h.a),h=new A.jx(f,h.b);h.t();){m=f.gC(f)
J.t1(q,m.a,new B.bTk(m))}t=2
w=15
break
case 13:t=12
a3=s.pop()
l=A.a2(a3)
k=A.ak(a3)
w=15
break
case 12:w=2
break
case 15:case 10:++g
w=9
break
case 11:case 7:i+=100
w=6
break
case 8:a0=A.a([],x.O)
for(j=a1.length,g=0;g<a1.length;a1.length===j||(0,A.K)(a1),++g){d=a1[g]
if(J.r(q,d)!=null){h=J.r(q,d)
h.toString
a0.push(h)}}u=a0
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Da,v)},
aQv(d){var w,v=d.toLowerCase()
switch(v){case"cf88":w=D.cxi
break
case"cf":w=D.cxj
break
default:w=A.a([v],x.s)
break}return w},
SF(d){return this.bO7(d)},
bO7(d){var w=0,v=A.m(x.b),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$SF=A.i(function(e,a0){if(e===1)return A.j(a0,v)
for(;;)switch(w){case 0:g={}
f=t.gmz()
if(f==null)throw A.y(A.aX(y.h))
g.a=null
g.b=!1
s=A.J(x.N,x.X)
r=d.ay
q=r!=null
p=d.ch
o=p!=null
n=x.l
m=0
l=!1
case 3:if(!(m<2)){r=l
w=4
break}k=D.a6Z[m]
l=A.a([],n)
if(k===C.c.gN(D.a6Z))C.c.v(l,A.a([new B.bTb(f,k,d),new B.bTc(f,k,d)],n))
j=A.a([new B.bTd(f,k,d)],n)
if(o&&p.length!==0)j.push(new B.bTe(f,k,d))
if(q&&r.length!==0)j.push(new B.bTf(f,k,d))
i=new B.bTg(g,d,s)
w=5
return A.b(i.$1(l),$async$SF)
case 5:w=s.a===0?6:7
break
case 6:w=8
return A.b(i.$1(j),$async$SF)
case 8:case 7:l=g.b
if(l){r=l
w=4
break}++m
w=3
break
case 4:if(!r&&g.a!=null){r=g.a
r.toString
throw A.y(r)}r=s.$ti.i("bp<2>")
h=A.I(new A.bp(s,r),r.i("M.E"))
if(d.Q)C.c.lM(h,C.f_)
u=d.z?h:A.bV(h,0,A.cv(d.y,"count",x.S),A.a3(h).c).bx(0)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$SF,v)},
Qt(d){return this.bvk(d)},
bvk(d){var w=0,v=A.m(x.w),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Qt=A.i(function(a0,a1){if(a0===1)return A.j(a1,v)
for(;;)switch(w){case 0:f={}
e=t.gmz()
if(e==null)throw A.y(A.aX(y.h))
f.a=null
f.b=!1
s=A.J(x.N,x.G)
r=x.l
q=d.at!=null
p=d.y
o=0
n=!1
case 3:if(!(o<3)){r=n
w=4
break}m=D.cP3[o]
n=A.a([],r)
p.toString
l=t.aQv(p)
k=l.length
j=0
for(;j<l.length;l.length===k||(0,A.K)(l),++j){i=l[j]
C.c.v(n,A.a([new B.bT_(e,m,i,d),new B.bT0(e,m,i,d)],r))}if(q)for(l=t.aQv(p),k=l.length,j=0;j<l.length;l.length===k||(0,A.K)(l),++j)n.push(new B.bT1(e,m,l[j],d))
h=A.a([new B.bT2(e,m,d)],r)
l=new B.bT3(f,d,s)
w=5
return A.b(l.$1(n),$async$Qt)
case 5:w=s.a===0?6:7
break
case 6:w=8
return A.b(l.$1(h),$async$Qt)
case 8:case 7:n=f.b
if(n){r=n
w=4
break}++o
w=3
break
case 4:if(!r&&f.a!=null){r=f.a
r.toString
throw A.y(r)}r=s.$ti.i("bp<2>")
g=A.I(new A.bp(s,r),r.i("M.E"))
if(d.w)C.c.lM(g,C.f_)
u=A.bV(g,0,A.cv(d.r,"count",x.S),A.a3(g).c).bx(0)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Qt,v)},
mi(d){return this.cfN(d)},
cfN(b2){var w=0,v=A.m(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$mi=A.i(function(b3,b4){if(b3===1){s.push(b4)
w=t}for(;;)switch(w){case 0:if(b2.gao9()){u=r.SF(b2)
w=1
break}q=null
p=!1
d=b2.a
w=d==="favoritas"||C.c.k(b2.x,"favoritas")?3:4
break
case 3:w=5
return A.b(r.Da(),$async$mi)
case 5:a0=b4
w=6
return A.b(r.ya(a0,b2),$async$mi)
case 6:a1=b4
if(J.c_(a1)){u=a1
w=1
break}if(J.c_(a0)){u=D.nY
w=1
break}case 4:t=8
w=d==="revisar"?11:13
break
case 11:w=14
return A.b(r.qT("questoes_para_revisar",A.a7(["_limit",b2.y],x.N,x.z)),$async$mi)
case 14:a2=b4
w=12
break
case 13:w=b2.gc0C()?15:17
break
case 15:d=b2.w
if(d.length===0)d=null
a3=b2.c
if(a3.length===0)a3=null
a4=b2.d
if(a4.length===0)a4=null
a5=b2.e
if(J.bB(a5))a5=null
a6=b2.f
if(a6.length===0)a6=null
a7=b2.r
w=18
return A.b(r.qT("questoes_filtrar",A.a7(["_segmentos",d,"_disciplinas",a3,"_materias",a4,"_assuntos",a5,"_anos",a6,"_bancas",a7.length===0?null:a7],x.N,x.z)),$async$mi)
case 18:d=b4
a2=d
w=16
break
case 17:d=b2.as||d==="novas"
w=19
return A.b(r.qT("questoes_sortear",A.a7(["_nivel",null,"_area",b2.b,"_cargo_id",null,"_limit",b2.y,"_excluir_respondidas",d],x.N,x.z)),$async$mi)
case 19:d=b4
a2=d
case 16:case 12:o=a2
d=B.vL(o)
d=new A.ab(d,B.a5A(),A.a3(d).i("ab<1,h7>")).bI(0,new B.bTE())
d=A.I(d,d.$ti.i("M.E"))
w=20
return A.b(r.ya(d,b2),$async$mi)
case 20:n=b4
if(J.c_(n)){u=n
w=1
break}t=2
w=10
break
case 8:t=7
a9=s.pop()
m=A.a2(a9)
q=m
w=10
break
case 7:w=2
break
case 10:l=r.gmz()
w=l!=null?21:22
break
case 21:t=24
d=b2.y
d=b2.x.length===0?Math.max(d*4,100):Math.max(d*20,1000)
k=Math.min(d,1000)
j=new B.bTD(l,b2,k)
w=27
return A.b(j.$0(),$async$mi)
case 27:i=b4
p=!0
d=J.bI(i,B.a5A(),x.X).bI(0,new B.bTF())
d=A.I(d,d.$ti.i("M.E"))
w=28
return A.b(r.ya(d,b2),$async$mi)
case 28:h=b4
if(J.c_(h)){u=h
w=1
break}t=2
w=26
break
case 24:t=23
b0=s.pop()
g=A.a2(b0)
q=g
w=26
break
case 23:w=2
break
case 26:t=30
d=A.a7(["tipo","pergunta"],x.N,x.K)
a3=b2.y
a3=b2.x.length===0?Math.max(a3*4,100):Math.max(a3*20,1000)
w=33
return A.b(G.Nu("aprender_blocos",!1,d,Math.min(a3,1000),null,"id,payload,resposta_correta"),$async$mi)
case 33:f=b4
a3=J.bI(f,B.a5A(),x.X).bI(0,new B.bTG())
d=A.I(a3,a3.$ti.i("M.E"))
w=34
return A.b(r.ya(d,b2),$async$mi)
case 34:e=b4
if(J.c_(e)){u=e
w=1
break}t=2
w=32
break
case 30:t=29
b1=s.pop()
w=32
break
case 29:w=2
break
case 32:case 22:if(p){u=D.nY
w=1
break}if(q!=null)throw A.y(q)
u=D.nY
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$mi,v)},
Dc(d,e,f){return this.buP(d,e,f)},
buP(d,e,f){var w=0,v=A.m(x.H),u
var $async$Dc=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:u=A.c8(e,x.N,x.z)
u.n(0,"_dedupe",f)
w=2
return A.b(B.avn(d,u),$async$Dc)
case 2:return A.k(null,v)}})
return A.l($async$Dc,v)},
I1(d,e){return this.bsy(d,e)},
bsy(d,e){var w=0,v=A.m(x.H)
var $async$I1=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=2
return A.b(B.NA("questoes_respostas_fila_v1",new B.bSJ(d),e),$async$I1)
case 2:w=3
return A.b(B.NA("flashcards_progresso_fila_v1",new B.bSK(d),e),$async$I1)
case 3:return A.k(null,v)}})
return A.l($async$I1,v)},
uR(d,e,f,g){return this.cgm(d,e,f,g)},
cgm(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$uR=A.i(function(h,a0){if(h===1){s.push(a0)
w=t}for(;;)switch(w){case 0:k=r.gmz()
j=k
if(j==null)o=null
else{j=j.gaP().e.a
o=j==null?null:j.r}q=o
j=A.J(x.N,x.K)
n=d.a
j.n(0,"questao_id",n)
j.n(0,"alternativa",e)
j.n(0,"acertou",f)
j.n(0,"tempo_ms",C.m.K(g,0,36e5))
j.n(0,"contexto","pratica")
if(q!=null)j.n(0,"user_id",q.a)
p=j
w=k==null||q==null||d.dy!=="questoes"?3:4
break
case 3:w=5
return A.b(r.Dc("questoes_respostas_fila_v1",p,"questao:"+n+":"+e+":"+g),$async$uR)
case 5:w=1
break
case 4:t=7
w=10
return A.b(r.I1(k,q.a),$async$uR)
case 10:w=11
return A.b(k.a1("questoes_respostas").eP(0,p),$async$uR)
case 11:j=f?1:0
m=d.e
w=12
return A.b(F.VC(n,j,"questoes",m==null?"":m,1),$async$uR)
case 12:w=13
return A.b(H.Ak("questoes",n,C.m.af(g,1000)),$async$uR)
case 13:t=2
w=9
break
case 7:t=6
i=s.pop()
w=14
return A.b(r.Dc("questoes_respostas_fila_v1",p,"questao:"+n+":"+e+":"+g),$async$uR)
case 14:w=9
break
case 6:w=2
break
case 9:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$uR,v)},
Uh(){var w=0,v=A.m(x.a),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Uh=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
f=B
w=7
return A.b(r.bRj("flashcards_resumo_areas"),$async$Uh)
case 7:q=f.vL(e)
k=q
k=new A.ab(k,new B.bTn(),A.a3(k).i("ab<1,c>")).bI(0,new B.bTo())
k=A.ct(k,k.$ti.i("M.E"))
j=A.I(k,A.N(k).c)
C.c.em(j)
p=j
if(J.am(p)!==0){u=p
w=1
break}t=2
w=6
break
case 4:t=3
h=s.pop()
o=A.a2(h)
n=A.ak(h)
w=6
break
case 3:w=2
break
case 6:m=r.gmz()
if(m==null){u=C.t
w=1
break}t=9
f=B
w=12
return A.b(m.a1("flashcards_areas").av(0,"area").c4(200),$async$Uh)
case 12:l=f.vL(e)
k=l
k=new A.ab(k,new B.bTp(),A.a3(k).i("ab<1,c>")).bI(0,new B.bTq())
k=A.ct(k,k.$ti.i("M.E"))
k=A.I(k,A.N(k).c)
C.c.em(k)
u=k
w=1
break
t=2
w=11
break
case 9:t=8
g=s.pop()
u=C.t
w=1
break
w=11
break
case 8:w=2
break
case 11:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Uh,v)},
Xz(d){return this.chK(d)},
chK(a5){var w=0,v=A.m(x.a),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Xz=A.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:t=4
a4=B
w=7
return A.b(r.qT("flashcards_temas",A.a7(["_area",a5],x.N,x.z)),$async$Xz)
case 7:q=a4.vL(a7)
f=q
f=new A.ab(f,new B.bTK(),A.a3(f).i("ab<1,c>")).bI(0,new B.bTL())
f=A.ct(f,f.$ti.i("M.E"))
e=A.I(f,A.N(f).c)
p=e
if(J.am(p)!==0){u=p
w=1
break}t=2
w=6
break
case 4:t=3
a2=s.pop()
o=A.a2(a2)
n=A.ak(a2)
w=6
break
case 3:w=2
break
case 6:m=r.gmz()
if(m==null){u=C.t
w=1
break}t=9
l=A.a([],x.s)
k=null
j=0
case 12:if(!(j<2000)){w=14
break}i=m.a1("flashcards_cards").av(0,"tema").a8("area",a5).oN("tema","is",null)
if(k!=null){f=i
a0=f.ez(f.eB("tema","gt."+k))
i=new A.iA(a0.a,a0.b,A.fC("supabase.postgrest"),f.$ti)}a4=B
w=15
return A.b(J.VN(i,"tema",!0).c4(1),$async$Xz)
case 15:h=a4.vL(a7)
if(J.am(h)===0){w=14
break}f=J.r(J.ek(h),"tema")
a1=f==null?null:C.b.p(J.a_(f))
g=a1==null?"":a1
if(J.am(g)===0||J.E(g,k)){w=14
break}J.b6(l,g)
k=g
case 13:++j
w=12
break
case 14:u=l
w=1
break
t=2
w=11
break
case 9:t=8
a3=s.pop()
u=C.t
w=1
break
w=11
break
case 8:w=2
break
case 11:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Xz,v)},
XA(d){return this.chL(d)},
chL(a5){var w=0,v=A.m(x.a),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$XA=A.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:t=4
a4=B
w=7
return A.b(r.qT("flashcards_temas_lei",A.a7(["_lei_slug",a5],x.N,x.z)),$async$XA)
case 7:q=a4.vL(a7)
f=q
f=new A.ab(f,new B.bTI(),A.a3(f).i("ab<1,c>")).bI(0,new B.bTJ())
f=A.ct(f,f.$ti.i("M.E"))
e=A.I(f,A.N(f).c)
p=e
if(J.am(p)!==0){u=p
w=1
break}t=2
w=6
break
case 4:t=3
a2=s.pop()
o=A.a2(a2)
n=A.ak(a2)
w=6
break
case 3:w=2
break
case 6:m=r.gmz()
if(m==null){u=C.t
w=1
break}t=9
l=A.a([],x.s)
k=null
j=0
case 12:if(!(j<2000)){w=14
break}f=m.a1("flashcards_cards").av(0,"tema").a8("lei_slug",a5)
a0=f.ez(f.eB("tipo","in.("+f.o9(D.af6)+")"))
i=new A.iA(a0.a,a0.b,A.fC("supabase.postgrest"),f.$ti).oN("tema","is",null)
if(k!=null){f=i
a0=f.ez(f.eB("tema","gt."+k))
i=new A.iA(a0.a,a0.b,A.fC("supabase.postgrest"),f.$ti)}a4=B
w=15
return A.b(J.VN(i,"tema",!0).c4(1),$async$XA)
case 15:h=a4.vL(a7)
if(J.am(h)===0){w=14
break}f=J.r(J.ek(h),"tema")
a1=f==null?null:C.b.p(J.a_(f))
g=a1==null?"":a1
if(J.am(g)===0||J.E(g,k)){w=14
break}J.b6(l,g)
k=g
case 13:++j
w=12
break
case 14:u=l
w=1
break
t=2
w=11
break
case 9:t=8
a3=s.pop()
u=C.t
w=1
break
w=11
break
case 8:w=2
break
case 11:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$XA,v)},
En(d,e,f){return this.c2p(d,e,f)},
c2n(){return this.En(null,null,null)},
c2o(d){return this.En(null,d,null)},
c2p(c3,c4,c5){var w=0,v=A.m(x.P),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2
var $async$En=A.i(function(c6,c7){if(c6===1){s.push(c7)
w=t}for(;;)switch(w){case 0:t=4
f=x.N
e=x.z
w=7
return A.b(r.qT("flashcards_filtro_counts",A.a7(["_segmento",c5,"_area",c3,"_materia",c4],f,e)),$async$En)
case 7:q=c7
d=x.f
if(d.b(q))a0=A.bQ(q,f,e)
else a0=x.j.b(q)&&J.c_(q)&&d.b(J.ek(q))?A.bQ(d.a(J.ek(q)),f,e):C.bJ
p=a0
if(J.c_(p)){u=p
w=1
break}t=2
w=6
break
case 4:t=3
c0=s.pop()
o=A.a2(c0)
n=A.ak(c0)
w=6
break
case 3:w=2
break
case 6:m=r.gmz()
if(m==null){u=C.bJ
w=1
break}if(c3==null){u=C.bJ
w=1
break}l=A.a([],x.t)
t=9
k=0
case 12:if(!(k<1e4)){w=14
break}j=m.a1("flashcards_cards").av(0,"area,tema,subtema,lei_slug,tipo")
j=j.a8("area",c3)
f=J.egK(j,"id").cO(k,k+999).aB(0,C.eK)
c2=B
w=15
return A.b(f,$async$En)
case 15:i=c2.vL(c7)
J.e0(l,i)
if(J.am(i)<1000){w=14
break}case 13:k+=1000
w=12
break
case 14:t=2
w=11
break
case 9:t=8
c1=s.pop()
h=A.a2(c1)
g=A.ak(c1)
u=C.bJ
w=1
break
w=11
break
case 8:w=2
break
case 11:a2=new B.bTt()
f=x.N
e=x.S
a3=A.a7(["materias",0,"lei_artigo",0],f,e)
a4=A.J(f,e)
a5=A.J(f,e)
a6=A.J(f,e)
for(e=l,d=e.length,a7=c4!=null,a8=0,a9=0;a9<e.length;e.length===d||(0,A.K)(e),++a9){b0=e[a9]
b1=J.Q(b0)
b2=b1.h(b0,"area")
b3=b2==null?null:C.b.p(J.a_(b2))
if(b3==null)b3=""
b2=b1.h(b0,"tema")
b4=b2==null?null:C.b.p(J.a_(b2))
if(b4==null)b4=""
b2=b1.h(b0,"subtema")
b5=b2==null?null:C.b.p(J.a_(b2))
if(b5==null)b5=""
b6=a2.$2(b0,c5)
b7=b3===c3
b8=!a7||b4===c4
if(b7&&b8){b1=b1.h(b0,"lei_slug")
b1=b1==null?null:C.b.p(J.a_(b1))
b9=(b1==null?"":b1).length!==0?"lei_artigo":"materias"
b1=a3.h(0,b9)
b1.toString
a3.n(0,b9,b1+1)}if(b6&&b8&&b3.length!==0){b1=a4.h(0,b3)
a4.n(0,b3,(b1==null?0:b1)+1)}if(b6&&b7&&b4.length!==0){b1=a5.h(0,b4)
a5.n(0,b4,(b1==null?0:b1)+1)}if(b6&&b7&&b8&&b5.length!==0){b1=a6.h(0,b5)
a6.n(0,b5,(b1==null?0:b1)+1)}if(b6&&b7&&b8)++a8}u=A.a7(["total",a8,"segmentos",a3,"areas",a4,"materias",a5,"assuntos",a6],f,x.z)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$En,v)},
Ae(d){return this.c7D(d)},
c7D(c1){var w=0,v=A.m(x.w),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
var $async$Ae=A.i(function(c2,c3){if(c2===1){s.push(c3)
w=t}for(;;)switch(w){case 0:if(c1.gao9()){u=r.Qt(c1)
w=1
break}q=null
p=!1
o=new B.bTy(c1)
t=4
if(c1.y!=null){a1=A.aX("sessao por lei direta")
throw A.y(a1)}a1=c1.c
a1=a1==null?null:A.a([a1],x.m)
a2=c1.guY().length===0?null:c1.guY()
a3=c1.r
a4=c1.x
if(a4.length===0)a4=null
w=7
return A.b(r.qT("flashcards_sessao",A.a7(["_areas",a1,"_temas",a2,"_modo",c1.a,"_deck_id",null,"_limit",a3,"_tipos",a4],x.N,x.z)),$async$Ae)
case 7:n=c3
a4=B.vL(n)
a4=new A.ab(a4,B.e3t(),A.a3(a4).i("ab<1,mp>")).bI(0,new B.bTu(o))
a5=A.I(a4,a4.$ti.i("M.E"))
m=a5
if(c1.w)J.b8w(m,C.f_)
if(J.am(m)!==0){a1=m
a1=A.bV(a1,0,A.cv(a3,"count",x.S),A.a3(a1).c).bx(0)
u=a1
w=1
break}t=2
w=6
break
case 4:t=3
b7=s.pop()
l=A.a2(b7)
q=l
w=6
break
case 3:w=2
break
case 6:k=r.gmz()
w=k!=null?8:9
break
case 8:j=new B.bTC()
a1=c1.w,a2=c1.a,a3=c1.r,a4=a3*10,a7=c1.b,a8=a7==="materias",a7=a7==="lei_artigo",a9=c1.f,b0=c1.c,b1=b0!=null,b2=c1.y,b3=b2!=null,b4=0
case 10:if(!(b4<3)){w=12
break}i=D.cKe[b4]
t=14
h=k.a1("flashcards_cards").av(0,i)
if(b3)h=h.a8("lei_slug",b2)
if(b1){b5=h
b6=b5.ez(b5.eB("area","ilike."+("%"+A.n(j.$1(b0))+"%")))
h=new A.iA(b6.a,b6.b,A.fC("supabase.postgrest"),b5.$ti)}if(c1.guY().length===1)h=h.a8("tema",C.c.gN(c1.guY()))
else if(c1.guY().length>1){b5=h
b6=b5.ez(b5.eB("tema","in.("+b5.o9(c1.guY())+")"))
h=new A.iA(b6.a,b6.b,A.fC("supabase.postgrest"),b5.$ti)}if(a9.length!==0){b5=h
b6=b5.ez(b5.eB("subtema","in.("+b5.o9(a9)+")"))
h=new A.iA(b6.a,b6.b,A.fC("supabase.postgrest"),b5.$ti)}if(a7)h=h.oN("lei_slug","is",null)
else if(a8){b5=h
b6=b5.ez(b5.eB("lei_slug","is.null"))
h=new A.iA(b6.a,b6.b,A.fC("supabase.postgrest"),b5.$ti)}b5=h.c4(Math.min(Math.max(a4,500),1000))
c0=B
w=17
return A.b(b5,$async$Ae)
case 17:g=c0.vL(c3)
p=!0
b5=g
b5=new A.ab(b5,B.e3t(),A.a3(b5).i("ab<1,mp>")).bI(0,new B.bTv(o))
m=A.I(b5,b5.$ti.i("M.E"))
f=m
w=18
return A.b(r.a1H(k,f,a2),$async$Ae)
case 18:f=c3
if(a1){b5=f
J.b8w(b5,C.f_)}if(J.c_(f)){b5=J.qR(f,a3).bx(0)
u=b5
w=1
break}w=12
break
t=2
w=16
break
case 14:t=13
b8=s.pop()
e=A.a2(b8)
q=e
w=16
break
case 13:w=2
break
case 16:case 11:++b4
w=10
break
case 12:t=20
w=23
return A.b(G.Nu("aprender_blocos",!1,A.a7(["tipo","flashcard"],x.N,x.K),Math.max(a3*3,100),null,"id,payload"),$async$Ae)
case 23:d=c3
a2=J.bI(d,B.e3t(),x.G).bI(0,new B.bTw())
m=A.I(a2,a2.$ti.i("M.E"))
a0=m
if(b1){a2=a0
a4=A.a3(a2).i("X<1>")
m=A.I(new A.X(a2,new B.bTx(c1),a4),a4.i("M.E"))
a0=m}a2=a0
a4=A.a3(a2).i("X<1>")
m=A.I(new A.X(a2,o,a4),a4.i("M.E"))
a0=m
if(a1){a1=a0
J.b8w(a1,C.f_)}if(J.am(a0)!==0){a1=a0
a1=A.bV(a1,0,A.cv(a3,"count",x.S),A.a3(a1).c).bx(0)
u=a1
w=1
break}t=2
w=22
break
case 20:t=19
b9=s.pop()
w=22
break
case 19:w=2
break
case 22:case 9:if(p){u=D.zi
w=1
break}if(q!=null)throw A.y(q)
u=D.zi
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Ae,v)},
a1H(d,e,f){return this.buU(d,e,f)},
buU(a7,a8,a9){var w=0,v=A.m(x.w),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$a1H=A.i(function(b0,b1){if(b0===1){s.push(b1)
w=t}for(;;)switch(w){case 0:if(a8.length===0||!D.dSj.k(0,a9)){u=a8
w=1
break}g=a7.gaP().e.a
r=g==null?null:g.r
if(r==null){u=a8
w=1
break}t=4
g=A.a3(a8)
f=new A.ab(a8,new B.bSQ(),g.i("ab<1,c>")).bI(0,new B.bSR())
f=A.ct(f,f.$ti.i("M.E"))
e=A.I(f,A.N(f).c)
q=e
p=A.a([],x.t)
o=0
case 7:if(!(o<J.am(q))){w=9
break}n=J.b8x(q,o,Math.min(o+200,J.am(q)))
a5=J
a6=p
w=10
return A.b(A.h9(new B.bSS(a7,r,n),null,1000),$async$a1H)
case 10:a5.e0(a6,b1)
case 8:o+=200
w=7
break
case 9:f=x.N
m=A.J(f,f)
for(f=p,d=f.length,a0=0;a0<f.length;f.length===d||(0,A.K)(f),++a0){l=f[a0]
a1=J.r(l,"card_id")
a1=a1==null?null:C.b.p(J.a_(a1))
if(a1==null)a1=""
a2=J.r(l,"status")
a2=a2==null?null:C.b.p(J.a_(a2))
if(a2==null)a2=""
J.bn(m,a1,a2)}k=m
j=null
m=g.i("X<1>")
g=m.i("M.E")
switch(a9){case"revisar":m=A.I(new A.X(a8,new B.bST(k),m),g)
j=m
break
case"compreendidos":m=A.I(new A.X(a8,new B.bSU(k),m),g)
j=m
break
default:m=A.I(new A.X(a8,new B.bSV(k),m),g)
j=m
break}m=j
u=m
w=1
break
t=2
w=6
break
case 4:t=3
a4=s.pop()
i=A.a2(a4)
h=A.ak(a4)
u=a8
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a1H,v)},
Oa(d,e){return this.bfX(d,e)},
bfX(d,e){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Oa=A.i(function(a0,a1){if(a0===1)return A.j(a1,v)
for(;;)switch(w){case 0:w=3
return A.b(A.bi(),$async$Oa)
case 3:j=a1
i=x.N
h=x.z
g=A.J(i,h)
try{t=A.bh(J.r(j.a,"flashcards_revisao_espacada_v1"))
if(t!=null)g=A.bQ(x.f.a(C.R.bw(0,t,null)),i,h)}catch(f){s=A.a2(f)
r=A.ak(f)}p=d.a
o=x.f
n=o.b(J.r(g,p))?A.bQ(o.a(J.r(g,p)),i,h):C.bJ
h=e==="compreendido"
if(h){o=n.h(0,"repeticoes")
o=typeof o=="number"?C.k.ab(o):A.ba(B.cB(o),null)
m=(o==null?0:o)+1}else m=0
l=h?D.cmQ[Math.min(m-1,5)]:1
k=A.a7(["intervalo_dias",l,"repeticoes",m,"proxima_revisao_em",new A.aD(Date.now(),0,!1).d5().eR(A.cM(l,0,0,0,0).a).ce()],i,x.K)
J.bn(g,p,k)
w=4
return A.b(j.aN("String","flashcards_revisao_espacada_v1",C.R.bo(g,null)),$async$Oa)
case 4:u=k
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Oa,v)},
qa(d,e){return this.cgl(d,e)},
cgl(d,a0){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$qa=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:h=r.gmz()
g=h
if(g==null)m=null
else{g=g.gaP().e.a
m=g==null?null:g.r}q=m
g=x.N
l=A.J(g,x.T)
k=d.a
l.n(0,"card_id",k)
j=d.d
l.n(0,"area",j)
l.n(0,"tema",d.e)
l.n(0,"status",a0)
l.n(0,"ultima_resposta_em",new A.aD(Date.now(),0,!1).d5().ce())
if(q!=null)l.n(0,"user_id",q.a)
p=l
w=h==null||q==null?3:4
break
case 3:w=5
return A.b(r.Dc("flashcards_progresso_fila_v1",p,"flashcard:"+k),$async$qa)
case 5:w=1
break
case 4:w=6
return A.b(r.Oa(d,a0),$async$qa)
case 6:o=a2
t=8
w=11
return A.b(r.I1(h,q.a),$async$qa)
case 11:t=13
l=h.a1("flashcards_progresso")
n=A.c8(p,g,x.z)
J.e0(n,o)
w=16
return A.b(l.hD(n,"user_id,card_id"),$async$qa)
case 16:t=8
w=15
break
case 13:t=12
f=s.pop()
w=17
return A.b(h.a1("flashcards_progresso").hD(p,"user_id,card_id"),$async$qa)
case 17:w=15
break
case 12:w=8
break
case 15:n=a0==="compreendido"?1:0
w=18
return A.b(F.VC(k,n,"flashcards",j==null?"":j,1),$async$qa)
case 18:w=19
return A.b(H.Ak("flashcards",k,0),$async$qa)
case 19:t=2
w=10
break
case 8:t=7
e=s.pop()
w=20
return A.b(r.Dc("flashcards_progresso_fila_v1",p,"flashcard:"+k),$async$qa)
case 20:w=10
break
case 7:w=2
break
case 10:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$qa,v)},
Bg(d,e,f,g){return this.b1C(d,e,f,g)},
b1B(d,e){return this.Bg(d,e,"#8B5CF6","Caderno personalizado")},
b1C(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$Bg=A.i(function(h,a0){if(h===1){s.push(a0)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.bi(),$async$Bg)
case 3:k=a0
j=k.fj("questoes_cadernos_locais_v1")
if(j==null)j=A.a([],x.s)
o=C.c.aO(j,new B.bTH(d,C.R.bo(e.aJ(),null)))
w=!o?4:5
break
case 4:C.c.E(j,C.R.bo(A.a7(["id","local-"+Date.now(),"nome",C.b.p(d),"descricao",g,"cor",f,"filtros",e.aJ(),"created_at",new A.aD(Date.now(),0,!1).d5().ce()],x.N,x.K),null))
w=6
return A.b(k.aN("StringList","questoes_cadernos_locais_v1",j),$async$Bg)
case 6:case 5:q=r.gmz()
n=q
if(n==null)m=null
else{n=n.gaP().e.a
m=n==null?null:n.r}p=m
if(q==null||p==null||o){w=1
break}t=8
w=11
return A.b(q.a1("questoes_cadernos").eP(0,A.a7(["user_id",p.a,"nome",C.b.p(d),"descricao",g,"cor",f,"icone","notebook","filtros",e.aJ(),"total_estimado",e.y],x.N,x.K)),$async$Bg)
case 11:t=2
w=10
break
case 8:t=7
i=s.pop()
w=10
break
case 7:w=2
break
case 10:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Bg,v)}}
var z=a.updateTypes(["C(mp)","C(h7)","a6<U<c,@>>({area:c?,materia:c?,segmento:c?})","c(h7)","h7()","c(mp)","c(S?)","h7(U<c,@>)","mp(U<c,@>)"])
B.dRW.prototype={
$1(d){return A.bQ(d,x.N,x.z)},
$S:45}
B.e4o.prototype={
$1(d){return C.c.aO(d,C.b.gdW(this.a))},
$S:156}
B.bFs.prototype={
$2(d,e){if(B.cB(e).length!==0)this.a.n(0,B.cB(d).toLowerCase()[0],B.cB(e))},
$S:193}
B.bng.prototype={
$2(d,e){var w,v=this.a,u=J.Q(v),t=u.h(v,d)
if(t==null)v=e==null?null:u.h(v,e)
else v=t
if(v==null)v=this.b.h(0,d)
if(v==null)v=e==null?null:this.b.h(0,e)
w=B.cB(v)
return w.length===0?null:w},
$1(d){return this.$2(d,null)},
$S:1664}
B.bTr.prototype={
$1(d){var w=J.Q(d),v=w.h(d,"area")
return B.cB(v==null?w.h(d,"disciplina"):v)},
$S:76}
B.bTs.prototype={
$1(d){return d.length!==0},
$S:1}
B.bTm.prototype={
$1(d){var w=d.a
return w.length===0||this.a.E(0,w)},
$S:z+1}
B.bTl.prototype={
$1(d){return B.eeA(this.a,d)},
$S:1}
B.bSO.prototype={
$2(d,e){return d.length===0||C.c.aO(d,new B.bSP(e))},
$S:1665}
B.bSP.prototype={
$1(d){return C.b.k(B.cB(this.a).toLowerCase(),d.toLowerCase())},
$S:1}
B.bSN.prototype={
$1(d){var w,v,u=this.b,t=this.c,s=d.e,r=!1
if(u.$2(t.c,s)){w=t.d
if(w.length===0||C.c.aO(w,new B.bSL(d))){w=t.e
v=J.Q(w)
if(v.gae(w)||v.aO(w,new B.bSM(d)))if(u.$2(t.r,d.y)){u=t.f
if(u.length===0||C.c.k(u,d.x))if(this.a.bSy(d,t.w)){u=t.b
u=u==null||C.b.k(B.cB(s).toLowerCase(),u.toLowerCase())}else u=r
else u=r}else u=r
else u=r}else u=r}else u=r
return u},
$S:z+1}
B.bSL.prototype={
$1(d){return B.cB(this.a.r).toLowerCase()===d.toLowerCase()},
$S:1}
B.bSM.prototype={
$1(d){return B.cB(this.a.f).toLowerCase()===d.toLowerCase()},
$S:1}
B.bSE.prototype={
$1(d){return D.dRS.k(0,d)},
$S:1}
B.bSF.prototype={
$1(d){return d.a},
$S:z+3}
B.bSG.prototype={
$1(d){return d.length!==0},
$S:1}
B.bSH.prototype={
$2(d,e){var w="questao_id"
return this.a.a1("questoes_respostas").av(0,"questao_id,acertou").a8("user_id",this.b).hy(w,this.c).bi(0,w,!0).cO(d,e)},
$S:28}
B.bSI.prototype={
$1(d){var w,v,u,t=this.a
if(t.k(0,"favoritas")&&!this.b.k(0,d.a))return!1
w=this.c
v=d.a
u=w.W(0,v)
if(t.k(0,"nao_resolvidas")&&u)return!1
if(t.k(0,"resolvidas")&&!u)return!1
if(t.k(0,"acertei")&&w.h(0,v)!==!0)return!1
if(t.k(0,"errei")&&w.h(0,v)!==!1)return!1
return!0},
$S:z+1}
B.bTj.prototype={
$1(d){return d.gqg()},
$S:z+1}
B.bTk.prototype={
$0(){return this.a},
$S:z+4}
B.bTb.prototype={
$0(){return A.h9(new B.bTa(this.a,this.b,this.c),null,1000)},
$S:57}
B.bTa.prototype={
$2(d,e){var w=this.a.a1("questoes").av(0,this.b),v=this.c,u=v.at
u.toString
u=w.a8("lei_slug",u)
v=v.ax
v.toString
return u.a8("artigo_numero",v).bi(0,"id",!0).cO(d,e)},
$S:28}
B.bTc.prototype={
$0(){return A.h9(new B.bT9(this.a,this.b,this.c),null,1000)},
$S:57}
B.bT9.prototype={
$2(d,e){var w=this.a.a1("questoes").av(0,this.b),v=this.c,u=v.at
u.toString
return w.a8("lei_slug",u).a8("artigo_numero",A.n(v.ax)).bi(0,"id",!0).cO(d,e)},
$S:28}
B.bTd.prototype={
$0(){return A.h9(new B.bT8(this.a,this.b,this.c),null,1000)},
$S:57}
B.bT8.prototype={
$2(d,e){var w=this.a.a1("questoes").av(0,this.b)
return A.jT(w.ez(w.eB("base_legal","ilike."+("%art%"+A.n(this.c.ax)+"%"))),w.$ti.c).bi(0,"id",!0).cO(d,e)},
$S:28}
B.bTe.prototype={
$0(){return A.h9(new B.bT7(this.a,this.b,this.c),null,1000)},
$S:57}
B.bT7.prototype={
$2(d,e){var w=this.a.a1("questoes").av(0,this.b),v=this.c
w=A.jT(w.ez(w.eB("disciplina","ilike."+("%"+A.n(v.ch)+"%"))),w.$ti.c)
return A.jT(w.ez(w.eB("base_legal","ilike."+("%art%"+A.n(v.ax)+"%"))),w.$ti.c).bi(0,"id",!0).cO(d,e)},
$S:28}
B.bTf.prototype={
$0(){return A.h9(new B.bT6(this.a,this.b,this.c),null,1000)},
$S:57}
B.bT6.prototype={
$2(d,e){var w="base_legal",v=this.a.a1("questoes").av(0,this.b),u=this.c
v=A.jT(v.ez(v.eB(w,"ilike."+("%"+A.n(u.ay)+"%"))),v.$ti.c)
return A.jT(v.ez(v.eB(w,"ilike."+("%art%"+A.n(u.ax)+"%"))),v.$ti.c).bi(0,"id",!0).cO(d,e)},
$S:28}
B.bTg.prototype={
b_N(d){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$1=A.i(function(a0,a1){if(a0===1){t.push(a1)
w=u}for(;;)switch(w){case 0:n=d.length,m=s.a,l=x.X,k=s.b,j=s.c,i=0
case 2:if(!(i<d.length)){w=4
break}r=d[i]
u=6
w=9
return A.b(r.$0(),$async$$1)
case 9:q=a1
m.b=!0
for(h=J.bI(q,B.a5A(),l).bI(0,new B.bTh()).gT(0),g=new A.jx(h,new B.bTi(k));g.t();){p=h.gC(0)
j.n(0,p.a,p)}u=1
w=8
break
case 6:u=5
e=t.pop()
o=A.a2(e)
m.a=o
w=8
break
case 5:w=1
break
case 8:case 3:d.length===n||(0,A.K)(d),++i
w=2
break
case 4:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$1,v)},
$1(d){return this.b_N(d)},
$S:666}
B.bTh.prototype={
$1(d){return d.gqg()},
$S:z+1}
B.bTi.prototype={
$1(d){var w,v=this.a,u=v.at
u.toString
w=v.ax
w.toString
return B.fad(d,w,v.CW,v.ay,u,v.ch)},
$S:z+1}
B.bT_.prototype={
$0(){var w=this
return A.h9(new B.bSZ(w.a,w.b,w.c,w.d),null,1000)},
$S:57}
B.bSZ.prototype={
$2(d,e){var w=this,v=w.a.a1("flashcards_cards").av(0,w.b).a8("lei_slug",w.c),u=w.d.z
u.toString
return v.a8("artigo_numero",u).bi(0,"id",!0).cO(d,e)},
$S:28}
B.bT0.prototype={
$0(){var w=this
return A.h9(new B.bSY(w.a,w.b,w.c,w.d),null,1000)},
$S:57}
B.bSY.prototype={
$2(d,e){var w=this
return w.a.a1("flashcards_cards").av(0,w.b).a8("lei_slug",w.c).a8("artigo_numero",A.n(w.d.z)).bi(0,"id",!0).cO(d,e)},
$S:28}
B.bT1.prototype={
$0(){var w=this
return A.h9(new B.bSX(w.a,w.b,w.c,w.d),null,1000)},
$S:57}
B.bSX.prototype={
$2(d,e){var w=this,v=w.a.a1("flashcards_cards").av(0,w.b).a8("lei_slug",w.c),u=w.d.at
u.toString
return v.hy("artigo_numero",[u,B.avC(u),B.avC(u).toUpperCase()]).bi(0,"id",!0).cO(d,e)},
$S:28}
B.bT2.prototype={
$0(){return A.h9(new B.bSW(this.a,this.b,this.c),null,1000)},
$S:57}
B.bSW.prototype={
$2(d,e){var w="base_legal",v=this.a.a1("flashcards_cards").av(0,this.b),u=this.c,t=A.jT(v.ez(v.eB(w,"ilike."+("%art%"+A.n(u.z)+"%"))),v.$ti.c)
v=u.Q
return(v!=null&&v.length!==0?A.jT(t.ez(t.eB(w,"ilike."+("%"+v+"%"))),t.$ti.c):t).bi(0,"id",!0).cO(d,e)},
$S:28}
B.bT3.prototype={
b_M(d){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$1=A.i(function(a0,a1){if(a0===1){t.push(a1)
w=u}for(;;)switch(w){case 0:n=d.length,m=s.a,l=x.G,k=s.b,j=s.c,i=0
case 2:if(!(i<d.length)){w=4
break}r=d[i]
u=6
w=9
return A.b(r.$0(),$async$$1)
case 9:q=a1
m.b=!0
for(h=J.bI(q,B.e3t(),l).bI(0,new B.bT4()).gT(0),g=new A.jx(h,new B.bT5(k));g.t();){p=h.gC(0)
j.n(0,p.a,p)}u=1
w=8
break
case 6:u=5
e=t.pop()
o=A.a2(e)
m.a=o
w=8
break
case 5:w=1
break
case 8:case 3:d.length===n||(0,A.K)(d),++i
w=2
break
case 4:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$1,v)},
$1(d){return this.b_M(d)},
$S:666}
B.bT4.prototype={
$1(d){return d.gXY()},
$S:z+0}
B.bT5.prototype={
$1(d){var w,v=this.a,u=v.y
u.toString
w=v.z
w.toString
return B.f6j(d,w,v.at,v.Q,u)},
$S:z+0}
B.bTE.prototype={
$1(d){return d.gqg()},
$S:z+1}
B.bTD.prototype={
$0(){var w=0,v=A.m(x.p),u,t=this,s,r,q,p,o
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=t.a.a1("questoes").av(0,y.d)
q=t.b
p=q.b
if(p!=null){s=r
r=A.jT(s.ez(s.eB("disciplina","ilike."+("%"+p+"%"))),s.$ti.c)}p=q.c
s=p.length
if(s===1){s=r
r=A.jT(s.ez(s.eB("disciplina","ilike."+("%"+C.c.gN(p)+"%"))),s.$ti.c)}else if(s>1)r=r.hy("disciplina",p)
p=q.d
if(p.length!==0)r=r.hy("tema_central",p)
p=q.e
if(J.c_(p))r=r.hy("assunto",p)
p=q.r
s=p.length
if(s===1){s=r
r=A.jT(s.ez(s.eB("banca","ilike."+("%"+C.c.gN(p)+"%"))),s.$ti.c)}else if(s>1)r=r.hy("banca",p)
q=q.f
if(q.length!==0)r=r.hy("ano",q)
q=r.c4(t.c)
o=B
w=3
return A.b(q,$async$$0)
case 3:u=o.vL(e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:57}
B.bTF.prototype={
$1(d){return d.gqg()},
$S:z+1}
B.bTG.prototype={
$1(d){return d.gqg()},
$S:z+1}
B.bSJ.prototype={
$1(d){return this.a.a1("questoes_respostas").eP(0,d)},
$S:669}
B.bSK.prototype={
$1(d){return this.a.a1("flashcards_progresso").hD(d,"user_id,card_id")},
$S:669}
B.bTn.prototype={
$1(d){return B.cB(J.r(d,"area"))},
$S:76}
B.bTo.prototype={
$1(d){return d.length!==0},
$S:1}
B.bTp.prototype={
$1(d){return B.cB(J.r(d,"area"))},
$S:76}
B.bTq.prototype={
$1(d){return d.length!==0},
$S:1}
B.bTK.prototype={
$1(d){return B.cB(J.r(d,"tema"))},
$S:76}
B.bTL.prototype={
$1(d){return d.length!==0},
$S:1}
B.bTI.prototype={
$1(d){return B.cB(J.r(d,"tema"))},
$S:76}
B.bTJ.prototype={
$1(d){return d.length!==0},
$S:1}
B.bTt.prototype={
$2(d,e){var w=B.cB(J.r(d,"lei_slug")).length===0,v=!w
switch(e){case"lei_artigo":w=v
break
case"materias":break
default:w=!0
break}return w},
$S:1668}
B.bTy.prototype={
$1(d){var w,v,u,t,s=B.cB(d.e),r=this.a,q=r.guY().length===0||C.c.aO(r.guY(),new B.bTz(s.toLowerCase()))
s=r.f
w=s.length===0||C.c.aO(s,new B.bTA(d))
switch(r.b){case"lei_artigo":s=B.cB(d.Q).length!==0
break
case"materias":s=B.cB(d.Q).length===0
break
default:s=!0
break}v=r.y
u=v==null||B.cB(d.Q)===v
v=B.cB(d.ay)
r=r.x
t=r.length===0||C.c.aO(r,new B.bTB(v.toLowerCase()))
return q&&w&&s&&t&&u},
$S:z+0}
B.bTz.prototype={
$1(d){var w=d.toLowerCase(),v=this.a
return C.b.k(v,w)||C.b.k(w,v)},
$S:1}
B.bTA.prototype={
$1(d){return B.cB(this.a.f).toLowerCase()===d.toLowerCase()},
$S:1}
B.bTB.prototype={
$1(d){return C.b.k(this.a,d.toLowerCase())},
$S:1}
B.bTu.prototype={
$1(d){return d.gXY()&&this.a.$1(d)},
$S:z+0}
B.bTC.prototype={
$1(d){var w=A.a4(d,"\\","\\\\")
w=A.a4(w,"%","\\%")
return A.a4(w,"_","\\_")},
$S:6}
B.bTv.prototype={
$1(d){return d.gXY()&&this.a.$1(d)},
$S:z+0}
B.bTw.prototype={
$1(d){return d.gXY()},
$S:z+0}
B.bTx.prototype={
$1(d){return C.b.k(B.cB(d.d).toLowerCase(),this.a.c.toLowerCase())},
$S:z+0}
B.bSQ.prototype={
$1(d){return d.a},
$S:z+5}
B.bSR.prototype={
$1(d){return d.length!==0},
$S:1}
B.bSS.prototype={
$2(d,e){return this.a.a1("flashcards_progresso").av(0,"card_id,status").a8("user_id",this.b.a).hy("card_id",this.c).bi(0,"card_id",!0).cO(d,e)},
$S:28}
B.bST.prototype={
$1(d){return this.a.h(0,d.a)==="revisar"},
$S:z+0}
B.bSU.prototype={
$1(d){return this.a.h(0,d.a)==="compreendido"},
$S:z+0}
B.bSV.prototype={
$1(d){return!this.a.W(0,d.a)},
$S:z+0}
B.bTH.prototype={
$1(d){var w,v,u
try{w=A.bQ(x.f.a(C.R.bw(0,d,null)),x.N,x.z)
v=B.cB(J.r(w,"nome")).toLowerCase()===C.b.p(this.a).toLowerCase()&&C.R.bo(J.r(w,"filtros"),null)===this.b
return v}catch(u){return!1}},
$S:1};(function installTearOffs(){var w=a._static_1,v=a.installInstanceTearOff
w(B,"avH","cB",6)
w(B,"a5A","eNU",7)
w(B,"e3t","eJO",8)
v(B.FB.prototype,"gc2m",0,0,null,["$3$area$materia$segmento","$0","$1$materia"],["En","c2n","c2o"],2,0,0)})();(function inheritance(){var w=a.inheritMany
w(A.bA,[B.dRW,B.e4o,B.bng,B.bTr,B.bTs,B.bTm,B.bTl,B.bSP,B.bSN,B.bSL,B.bSM,B.bSE,B.bSF,B.bSG,B.bSI,B.bTj,B.bTg,B.bTh,B.bTi,B.bT3,B.bT4,B.bT5,B.bTE,B.bTF,B.bTG,B.bSJ,B.bSK,B.bTn,B.bTo,B.bTp,B.bTq,B.bTK,B.bTL,B.bTI,B.bTJ,B.bTy,B.bTz,B.bTA,B.bTB,B.bTu,B.bTC,B.bTv,B.bTw,B.bTx,B.bSQ,B.bSR,B.bST,B.bSU,B.bSV,B.bTH])
w(A.S,[B.h7,B.mp,B.FB])
w(A.cj,[B.bFs,B.bSO,B.bSH,B.bTa,B.bT9,B.bT8,B.bT7,B.bT6,B.bSZ,B.bSY,B.bSX,B.bSW,B.bTt,B.bSS])
w(A.c3,[B.bTk,B.bTb,B.bTc,B.bTd,B.bTe,B.bTf,B.bT_,B.bT0,B.bT1,B.bT2,B.bTD])})()
var y={h:"Chave publica nao configurada nesta build.",d:"id,cargo,cargo_id,nivel,disciplina,assunto,tema_central,ano,banca,orgao,prova,texto_associado,imagem_url,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,gabarito_comentado,comentario_ia,correct_comment,incorrect_comment,base_legal"}
var x=(function rtii(){var w=A.D
return{M:w("c0<c>"),G:w("mp"),t:w("o<U<c,@>>"),O:w("o<h7>"),s:w("o<c>"),m:w("o<c?>"),l:w("o<a6<L<U<c,@>>>()>"),w:w("L<mp>"),p:w("L<U<c,@>>"),b:w("L<h7>"),a:w("L<c>"),j:w("L<@>"),P:w("U<c,@>"),f:w("U<@,@>"),C:w("ab<c?,c>"),K:w("S"),X:w("h7"),k:w("+enviados,restantes(p,p)"),N:w("c"),y:w("C"),z:w("@"),S:w("p"),Q:w("S?"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.a6Z=w(["id,cargo,cargo_id,nivel,disciplina,assunto,tema_central,ano,banca,orgao,prova,texto_associado,imagem_url,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,gabarito_comentado,comentario_ia,correct_comment,incorrect_comment,base_legal,lei_slug,artigo_numero,lei_nome",y.d],x.s)
D.cmQ=w([1,3,7,15,30,60],A.D("o<p>"))
D.cxi=w(["cf88","cf"],x.s)
D.cxj=w(["cf","cf88"],x.s)
D.zi=w([],A.D("o<mp>"))
D.nY=w([],x.O)
D.af6=w(["lei_seca","sumula"],A.D("o<@>"))
D.cKe=w(["id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug,tipo","id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug","id,area,tema,subtema,pergunta,resposta"],x.s)
D.cP3=w(["id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug,lei_nome,tipo","id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug,lei_nome","id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,artigo_numero"],x.s)
D.afT=w(["questoes","aprender_blocos"],x.s)
D.dg1={cf:0,cf88:1,constituicaofederal:2,codigopenal:3,codigocivil:4}
D.amg=new A.a5(D.dg1,["cf88","cf","cf88","cp","cc"],A.D("a5<c,c>"))
D.deE={cp:0,cf88:1,cf:2,cc:3,cpc:4,cpp:5,clt:6,cdc:7,eca:8,ctn:9}
D.cev=w(["codigo penal","decreto-lei 2.848","decreto lei 2848"],x.s)
D.a8U=w(["constituicao federal","constituicao de 1988","cf/88","cf 88"],x.s)
D.csI=w(["codigo civil","lei 10.406","lei 10406"],x.s)
D.cyy=w(["codigo de processo civil","lei 13.105","lei 13105"],x.s)
D.cjB=w(["codigo de processo penal","decreto-lei 3.689","decreto lei 3689"],x.s)
D.cjv=w(["consolidacao das leis do trabalho","decreto-lei 5.452"],x.s)
D.cHk=w(["codigo de defesa do consumidor","lei 8.078","lei 8078"],x.s)
D.cpE=w(["estatuto da crianca e do adolescente","lei 8.069","lei 8069"],x.s)
D.crI=w(["codigo tributario nacional","lei 5.172","lei 5172"],x.s)
D.d2_=new A.a5(D.deE,[D.cev,D.a8U,D.a8U,D.csI,D.cyy,D.cjB,D.cjv,D.cHk,D.cpE,D.crI],A.D("a5<c,L<c>>"))
D.dEy=new A.ant(0,0)
D.dhr={nao_resolvidas:0,resolvidas:1,acertei:2,errei:3}
D.dRS=new A.c0(D.dhr,4,x.M)
D.dft={revisar:0,compreendidos:1,novos:2,novo:3}
D.dSj=new A.c0(D.dft,4,x.M)})()};
(a=>{a["gFe81Pt0BpCHjPqL7tX7Cr2tZYk="]=a.current})($__dart_deferred_initializers__);