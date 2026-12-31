((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,I,B={
cy(d){var w=d==null?null:C.b.p(J.a0(d))
return w==null?"":w},
vQ(d){var w
if(x.j.b(d)){w=J.fs(d,x.f)
w=A.eN(w,new B.dSL(),w.$ti.i("N.E"),x.c)
w=A.I(w,A.M(w).i("N.E"))}else w=L.bd
return w},
efp(d,e){var w,v=d.toLowerCase(),u=new B.e5f(v)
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
en0(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){return new B.fB(o,l,d,n,k,f,v,q,e,g,r,t,w,p,m,j,h,u,i,s)},
eOT(d){return B.e9Y(d)},
e9Y(d3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4="resposta_correta",a5=null,a6="gabarito",a7="enunciado",a8="disciplina",a9="assunto",b0="tema_central",b1="tema",b2="nivel",b3="banca",b4="texto_associado",b5="imagem_url",b6="gabarito_comentado",b7="correct_comment",b8="comentario_ia",b9="comentario",c0="explicacao",c1="incorrect_comment",c2="comentario_incorretas",c3="base_legal",c4="baseLegal",c5="segmento",c6="cargo",c7=J.Q(d3),c8=x.f,c9=c8.b(c7.h(d3,"payload"))?A.bP(c8.a(c7.h(d3,"payload")),x.N,x.z):C.bK,d0=c8.b(c7.h(d3,a4))?A.bP(c8.a(c7.h(d3,a4)),x.N,x.z):C.bK,d1=x.N,d2=A.J(d1,d1)
for(w=0;w<5;++w){v=I.Q4[w]
d1=c7.h(d3,"alt_"+v)
if(d1==null)d1=c7.h(d3,"alternativa_"+v)
u=d1==null?a5:C.b.p(J.a0(d1))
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
p=p==null?a5:C.b.p(J.a0(p))
if(p==null)p=""
o=p.toLowerCase()
v=o.length===0?"abcde"[s]:o[0]
p=q.h(r,"texto")
if(p==null)p=q.h(r,"label")
q=p==null?q.h(r,"alternativa"):p
u=q==null?a5:C.b.p(J.a0(q))
if(u==null)u=""
if(u.length!==0)d2.n(0,v,u)}else{q=r==null
p=q?a5:C.b.p(J.a0(r))
if((p==null?"":p).length!==0){p="abcde"[s]
q=q?a5:C.b.p(J.a0(r))
d2.n(0,p,q==null?"":q)}}++s}}else if(c8.b(t))J.kA(t,new B.bFt(d2))
c8=c7.h(d3,"gabarito_oficial")
if(c8==null)c8=c7.h(d3,a6)
if(c8==null)c8=d0.h(0,"id_correto")
if(c8==null)c8=d0.h(0,a6)
c8=B.cy(c8==null?c9.h(0,a6):c8)
n=A.V("[a-e]",!0,!1,!1,!1).bq(c8.toLowerCase())
m=n==null?a5:n.b[0]
if(m==null)m=""
c8=B.cy(c7.h(d3,"id"))
d1=c7.h(d3,a7)
if(d1==null)d1=c7.h(d3,"text")
if(d1==null)d1=c9.h(0,a7)
d1=B.cy(d1==null?c9.h(0,"pergunta"):d1)
q=c7.h(d3,a8)
if(q==null)q=c9.h(0,a8)
if(B.cy(q==null?c9.h(0,"area"):q).length===0)q=a5
else{q=c7.h(d3,a8)
if(q==null)q=c9.h(0,a8)
q=B.cy(q==null?c9.h(0,"area"):q)}p=c7.h(d3,a9)
if(B.cy(p==null?c9.h(0,a9):p).length===0)p=a5
else{p=c7.h(d3,a9)
p=B.cy(p==null?c9.h(0,a9):p)}l=c7.h(d3,b0)
if(l==null)l=c7.h(d3,b1)
if(B.cy(l==null?c9.h(0,b1):l).length===0)l=a5
else{l=c7.h(d3,b0)
if(l==null)l=c7.h(d3,b1)
l=B.cy(l==null?c9.h(0,b1):l)}k=c7.h(d3,b2)
if(B.cy(k==null?c9.h(0,b2):k).length===0)k=a5
else{k=c7.h(d3,b2)
k=B.cy(k==null?c9.h(0,b2):k)}j=c7.h(d3,"ano")
if(j==null)j=c7.h(d3,"year")
if(j==null)j=c9.h(0,"ano")
j=typeof j=="number"?C.k.ab(j):A.be(B.cy(j),a5)
i=c7.h(d3,b3)
if(B.cy(i==null?c9.h(0,b3):i).length===0)i=a5
else{i=c7.h(d3,b3)
i=B.cy(i==null?c9.h(0,b3):i)}h=B.cy(c7.h(d3,"orgao")).length===0?a5:B.cy(c7.h(d3,"orgao"))
g=B.cy(c7.h(d3,"prova")).length===0?a5:B.cy(c7.h(d3,"prova"))
f=c7.h(d3,b4)
if(B.cy(f==null?c9.h(0,b4):f).length===0)f=a5
else{f=c7.h(d3,b4)
f=B.cy(f==null?c9.h(0,b4):f)}e=c7.h(d3,b5)
if(B.cy(e==null?c9.h(0,b5):e).length===0)e=a5
else{e=c7.h(d3,b5)
e=B.cy(e==null?c9.h(0,b5):e)}d=c7.h(d3,b6)
if(d==null)d=c7.h(d3,b7)
if(d==null)d=c7.h(d3,b8)
if(d==null)d=c7.h(d3,b9)
if(d==null)d=d0.h(0,c0)
if(B.cy(d==null?c9.h(0,c0):d).length===0)d=a5
else{d=c7.h(d3,b6)
if(d==null)d=c7.h(d3,b7)
if(d==null)d=c7.h(d3,b8)
if(d==null)d=c7.h(d3,b9)
if(d==null)d=d0.h(0,c0)
d=B.cy(d==null?c9.h(0,c0):d)}a0=c7.h(d3,c1)
if(B.cy(a0==null?c7.h(d3,c2):a0).length===0)a0=a5
else{a0=c7.h(d3,c1)
a0=B.cy(a0==null?c7.h(d3,c2):a0)}a1=c7.h(d3,c3)
if(a1==null)a1=c9.h(0,c3)
if(B.cy(a1==null?c9.h(0,c4):a1).length===0)a1=a5
else{a1=c7.h(d3,c3)
if(a1==null)a1=c9.h(0,c3)
a1=B.cy(a1==null?c9.h(0,c4):a1)}a2=c7.h(d3,c5)
if(B.cy(a2==null?c9.h(0,c5):a2).length===0)a2=a5
else{a2=c7.h(d3,c5)
a2=B.cy(a2==null?c9.h(0,c5):a2)}a3=c7.h(d3,c6)
if(B.cy(a3==null?c9.h(0,c6):a3).length===0)c7=a5
else{c7=c7.h(d3,c6)
c7=B.cy(c7==null?c9.h(0,c6):c7)}return B.en0(d2,j,p,i,a1,c7,a0,q,d1,d,m,c8,e,k,h,c9.gae(c9)?"questoes":"aprender_blocos",g,a2,l,f)},
eKM(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new B.mr(i,m,o,d,r,q,h,f,g,n,e,k,j,l,s)},
eKN(d){return B.ekq(d)},
ekq(d){var w,v,u,t,s,r,q,p,o,n,m,l="pergunta",k="resposta",j=J.Q(d),i=x.f,h=i.b(j.h(d,"payload"))?A.bP(i.a(j.h(d,"payload")),x.N,x.z):C.bK
i=new B.bnl(d,h)
w=B.cy(j.h(d,"id"))
v=j.h(d,l)
if(v==null)v=h.h(0,l)
v=B.cy(v==null?h.h(0,"frente"):v)
j=j.h(d,k)
if(j==null)j=h.h(0,k)
j=B.cy(j==null?h.h(0,"verso"):j)
u=i.$2("area","disciplina")
t=i.$2("tema","assunto")
s=i.$1("subtema")
r=i.$1("exemplo")
q=i.$1("base_legal")
p=i.$1("dica")
o=i.$2("reforco_conteudo","reforco")
n=i.$2("artigo_numero","artigo")
m=i.$1("lei_slug")
return B.eKM(u,n,q,p,r,w,i.$2("lei_nome","lei"),m,i.$2("parte_artigo","dispositivo"),v,o,j,i.$1("status"),s,t,i.$1("tipo"))},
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
evc(d,e){var w,v,u,t,s="[^a-z0-9]"
if(d==null)return!1
w=B.a51(d)
v=A.V(s,!0,!1,!1,!1)
u=A.a4(w,v,"")
w=B.a51(e)
v=A.V(s,!0,!1,!1,!1)
t=A.a4(w,v,"")
if(u===t)return!0
return D.amk.h(0,u)===t||D.amk.h(0,t)===u},
edw(d,e,f){var w,v,u=B.a51(d)
if(f!=null&&C.b.p(f).length!==0)if(C.b.k(u,B.a51(f)))return!0
w=e.toLowerCase()
v=D.d26.h(0,w)
if(v==null)v=C.t
if(C.c.aO(v,C.b.gdW(u)))return!0
v=A.V("(^|[^a-z0-9])"+A.Aj(w)+"([^a-z0-9]|$)",!0,!1,!1,!1)
return v.b.test(u)},
avC(d){var w,v=B.cy(d)
v=A.a4(v.toLowerCase(),"art.","")
v=A.a4(v,"artigo","")
v=A.a4(v,"\xba","")
v=A.a4(v,"\xb0","")
w=A.V("\\s+",!0,!1,!1,!1)
v=A.a4(v,w,"")
w=A.V("\\.$",!0,!1,!1,!1)
return A.a4(v,w,"")},
eze(d,e){var w,v
if(e==null||C.b.p(e).length===0)return!0
w=B.avC(e)
v=B.avC(d)
if(v.length===0)return!1
return v===w},
evr(d,e){var w=B.a51(d),v=A.V("(?:art\\.?|artigo)\\s*"+e+"(?![0-9])",!0,!1,!1,!1)
return v.b.test(w)},
fbf(d,e,f,g,h,i){var w,v,u,t,s=null
if(B.evc(s,h)){w=A.V("^\\d+",!0,!1,!1,!1).bq(B.cy(s))
w=w==null?s:w.b[0]
w=A.be(w==null?"":w,s)===e&&B.eze(s,f)}else w=!1
if(w)return!0
if(f!=null&&C.b.k(B.avC(f),"-"))return!1
v=new A.ab(A.a([d.ch,null,d.f,d.r],x.m),B.avH(),x.C).a5(0," ")
if(!B.evr(v,e))return!1
if(B.edw(v,h,g))return!0
if(i==null||C.b.p(i).length===0)return!1
u=B.a51(B.cy(d.e))
t=B.a51(i)
return C.b.k(u,t)||C.b.k(t,u)},
f7l(d,e,f,g,h){var w,v
if(f!=null&&C.b.k(B.avC(f),"-")&&!B.eze(d.z,f))return!1
w=A.V("^\\d+",!0,!1,!1,!1).bq(B.cy(d.z))
w=w==null?null:w.b[0]
if(A.be(w==null?"":w,null)===e)w=B.evc(d.Q,h)||B.edw(B.cy(d.as),h,g)
else w=!1
if(w)return!0
v=new A.ab(A.a([d.w,d.as,d.e,d.f],x.m),B.avH(),x.C).a5(0," ")
return B.evr(v,e)&&B.edw(v,h,g)},
dSL:function dSL(){},
e5f:function e5f(d){this.a=d},
fB:function fB(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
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
bFt:function bFt(d){this.a=d},
mr:function mr(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
bnl:function bnl(d,e){this.a=d
this.b=e},
FC:function FC(){},
bTx:function bTx(){},
bTy:function bTy(){},
bTs:function bTs(d){this.a=d},
bTr:function bTr(d){this.a=d},
bSS:function bSS(){},
bST:function bST(d){this.a=d},
bSR:function bSR(d,e,f){this.a=d
this.b=e
this.c=f},
bSP:function bSP(d){this.a=d},
bSQ:function bSQ(d){this.a=d},
bSI:function bSI(){},
bSJ:function bSJ(){},
bSK:function bSK(){},
bSL:function bSL(d,e,f){this.a=d
this.b=e
this.c=f},
bSM:function bSM(d,e,f){this.a=d
this.b=e
this.c=f},
bTq:function bTq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bTo:function bTo(){},
bTp:function bTp(d){this.a=d},
bTg:function bTg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bTf:function bTf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bTh:function bTh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bTe:function bTe(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bTi:function bTi(d,e,f){this.a=d
this.b=e
this.c=f},
bTd:function bTd(d,e,f){this.a=d
this.b=e
this.c=f},
bTj:function bTj(d,e,f){this.a=d
this.b=e
this.c=f},
bTc:function bTc(d,e,f){this.a=d
this.b=e
this.c=f},
bTk:function bTk(d,e,f){this.a=d
this.b=e
this.c=f},
bTb:function bTb(d,e,f){this.a=d
this.b=e
this.c=f},
bTl:function bTl(d,e,f){this.a=d
this.b=e
this.c=f},
bTm:function bTm(){},
bTn:function bTn(d){this.a=d},
bT3:function bT3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bT2:function bT2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bT4:function bT4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bT1:function bT1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bT5:function bT5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bT0:function bT0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bT6:function bT6(d,e,f){this.a=d
this.b=e
this.c=f},
bT_:function bT_(d,e,f){this.a=d
this.b=e
this.c=f},
bT7:function bT7(d,e,f){this.a=d
this.b=e
this.c=f},
bTa:function bTa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bT8:function bT8(){},
bT9:function bT9(d){this.a=d},
bTK:function bTK(){},
bTJ:function bTJ(d,e,f){this.a=d
this.b=e
this.c=f},
bTL:function bTL(){},
bTM:function bTM(){},
bSN:function bSN(d){this.a=d},
bSO:function bSO(d){this.a=d},
bTt:function bTt(){},
bTu:function bTu(){},
bTv:function bTv(){},
bTw:function bTw(){},
bTQ:function bTQ(){},
bTR:function bTR(){},
bTO:function bTO(){},
bTP:function bTP(){},
bTz:function bTz(){},
bTE:function bTE(d){this.a=d},
bTF:function bTF(d){this.a=d},
bTG:function bTG(d){this.a=d},
bTH:function bTH(d){this.a=d},
bTA:function bTA(d){this.a=d},
bTI:function bTI(){},
bTB:function bTB(d){this.a=d},
bTC:function bTC(){},
bTD:function bTD(d){this.a=d},
bSU:function bSU(){},
bSV:function bSV(){},
bSW:function bSW(d,e,f){this.a=d
this.b=e
this.c=f},
bSX:function bSX(d){this.a=d},
bSY:function bSY(d){this.a=d},
bSZ:function bSZ(d){this.a=d},
bTN:function bTN(d,e){this.a=d
this.b=e},
exQ(d,e,f){var w,v,u,t,s,r=J.t(e,"_dedupe"),q=r==null?null:J.a0(r)
if(q==null)q=""
r=A.a([],x.t)
for(w=d.length,v=q.length!==0,u=0;u<d.length;d.length===w||(0,A.L)(d),++u){t=d[u]
if(v){s=J.t(t,"_dedupe")
s=(s==null?null:J.a0(s))!==q}else s=!0
if(s)r.push(t)}r.push(e)
w=r.length
if(w>f)C.c.AK(r,0,w-f)
return r},
ecA(d){var w,v,u,t,s,r,q,p,o=A.a([],x.t)
for(u=d.length,t=x.f,s=x.N,r=x.z,q=0;q<d.length;d.length===u||(0,A.L)(d),++q){w=d[q]
try{v=C.R.bx(0,w,null)
if(t.b(v))J.b9(o,A.bP(v,s,r))}catch(p){}}return o},
avn(d,e){var w=0,v=A.m(x.H),u,t,s,r,q,p,o,n
var $async$avn=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.bi(),$async$avn)
case 2:r=g
q=K.a5K()
w=3
return A.b(E.qS(r,d,q),$async$avn)
case 3:p=g
o=r.fi(p)
n=B.ecA(o==null?C.t:o)
o=A.c9(e,x.N,x.z)
if(q!=null)o.n(0,"user_id",q)
u=B.exQ(n,o,500)
o=A.a([],x.s)
for(t=u.length,s=0;s<u.length;u.length===t||(0,A.L)(u),++s)o.push(C.R.bn(u[s],null))
w=4
return A.b(r.aN("StringList",p,o),$async$avn)
case 4:return A.k(null,v)}})
return A.l($async$avn,v)},
NC(d,e,f){return B.f6L(d,e,f)},
f6L(a3,a4,a5){var w=0,v=A.m(x.k),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$NC=A.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.bi(),$async$NC)
case 3:e=a7
w=4
return A.b(E.qS(e,a3,a5),$async$NC)
case 4:d=a7
a0=e.fi(d)
a1=B.ecA(a0==null?C.t:a0)
if(a1.length===0){u=D.dGf
w=1
break}r=A.a([],x.t)
q=0
p=!1
a0=a1.length,l=x.N,k=x.z,j=0
case 5:if(!(j<a1.length)){w=7
break}o=a1[j]
i=J.t(o,"user_id")
h=i==null?null:J.a0(i)
if(!p)i=h!=null&&h!==a5
else i=!0
if(i){J.b9(r,o)
w=6
break}t=9
i=A.tv(null,null,l,k)
i.v(0,o)
n=i
g=n
J.ln(g,"_dedupe")
m=g
w=12
return A.b(a4.$1(m),$async$NC)
case 12:++q
t=2
w=11
break
case 9:t=8
a2=s.pop()
p=!0
J.b9(r,o)
w=11
break
case 8:w=2
break
case 11:case 6:a1.length===a0||(0,A.L)(a1),++j
w=5
break
case 7:w=J.al(r)===0?13:15
break
case 13:w=16
return A.b(e.H(0,d),$async$NC)
case 16:w=14
break
case 15:n=A.a([],x.s)
for(a0=r,l=a0.length,j=0;j<a0.length;a0.length===l||(0,A.L)(a0),++j)n.push(C.R.bn(a0[j],null))
w=17
return A.b(e.aN("StringList",d,n),$async$NC)
case 17:case 14:u=new A.anu(q,J.al(r))
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$NC,v)},
eeP(d,e,f){var w=A.cs(d,x.N)
w.v(0,e)
return w.c6(f)}},D,E,K,F,G,H,L
J=c[1]
A=c[0]
C=c[2]
I=c[679]
B=a.updateHolder(c[257],B)
D=c[983]
E=c[289]
K=c[292]
F=c[271]
G=c[274]
H=c[284]
L=c[320]
B.fB.prototype={
goV(){var w=this
return w.a.length!==0&&w.b.length!==0&&w.c.a>=2&&w.d.length!==0}}
B.mr.prototype={
gXW(){return this.a.length!==0&&this.b.length!==0&&this.c.length!==0}}
B.FC.prototype={
glT(){var w,v
try{w=$.b3().b
w===$&&A.e()
return w}catch(v){return null}},
tD(d,e){return this.bRE(d,e)},
bRD(d){return this.tD(d,null)},
bRE(d,e){var w=0,v=A.m(x.Q),u,t=this,s
var $async$tD=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:s=t.glT()
if(s==null)throw A.y(A.aW(y.h))
u=s.fW(d,e,x.z).aw(0,C.dh)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$tD,v)},
Kq(){var w=0,v=A.m(x.a),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Kq=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:t=4
a4=B
w=7
return A.b(r.tD("questoes_areas",A.a7(["_nivel",null,"_cargo_id",null],x.N,x.z)),$async$Kq)
case 7:q=a4.vQ(a6)
f=q
f=new A.ab(f,new B.bTx(),A.a5(f).i("ab<1,c>")).bI(0,new B.bTy())
f=A.cs(f,f.$ti.i("N.E"))
e=A.I(f,A.M(f).c)
C.c.er(e)
p=e
if(J.al(p)!==0){u=p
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
case 6:m=r.glT()
if(m==null){u=C.t
w=1
break}t=9
l=A.ar(x.N)
k=null
j=0
case 12:if(!(j<500)){w=14
break}i=m.a1("questoes").ar(0,"disciplina").oL("disciplina","is",null)
if(k!=null){f=i
a0=f.eD(f.eE("disciplina","gt."+k))
i=new A.j1(a0.a,a0.b,A.fN("supabase.postgrest"),f.$ti)}a4=B
w=15
return A.b(J.VQ(i,"disciplina",!0).c0(1),$async$Kq)
case 15:h=a4.vQ(a6)
if(J.al(h)===0){w=14
break}f=J.t(J.eE(h),"disciplina")
a1=f==null?null:C.b.p(J.a0(f))
g=a1==null?"":a1
if(J.al(g)===0||J.E(g,k)){w=14
break}J.b9(l,g)
k=g
case 13:++j
w=12
break
case 14:f=l
f=A.I(f,A.M(f).c)
C.c.er(f)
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
bTk(d){var w=J.c_(d,new B.bTs(A.ar(x.N)))
w=A.I(w,w.$ti.i("N.E"))
return w},
bSS(d,e){var w
if(e.length===0)return!0
w=new A.ab(A.a([d.db,d.dx,d.w,d.z,d.Q],x.m),B.avH(),x.C).a5(0," ").toLowerCase()
if(C.b.p(w).length===0)return!0
return C.c.aO(e,new B.bTr(w))},
aE6(d,e,f){var w=this.bTk(d),v=A.a5(w).i("X<1>"),u=A.I(new A.X(w,new B.bSR(this,new B.bSS(),e),v),v.i("N.E"))
if(e.Q)C.c.lN(u,C.eY)
return f?A.bQ(u,0,A.cu(e.y,"count",x.S),A.a5(u).c).by(0):u},
bv9(d,e){return this.aE6(d,e,!0)},
y3(d,e){return this.bi_(d,e)},
bi_(a8,a9){var w=0,v=A.m(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$y3=A.i(function(b0,b1){if(b0===1){s.push(b1)
w=t}for(;;)switch(w){case 0:a3=a9.x
a4=A.hs(a3,A.a5(a3).c)
a3=a9.a
if(a3==="revisar")a4.E(0,"errei")
if(a3==="novas"||a9.as)a4.E(0,"nao_resolvidas")
if(a3==="favoritas")a4.E(0,"favoritas")
if(a4.a===0){u=r.bv9(a8,a9)
w=1
break}a6=J
w=3
return A.b(E.nm("questoes_favoritas_v1",null,null),$async$y3)
case 3:i=a6.uo(b1)
a3=x.N
q=A.J(a3,x.y)
p=r.glT()
h=p
if(h==null)g=null
else{h=h.gaP().e.a
h=h==null?null:h.r
g=h==null?null:h.a}o=g
w=a4.aO(0,new B.bSI())&&p!=null&&o!=null?4:5
break
case 4:t=7
a3=J.bI(a8,new B.bSJ(),a3).bI(0,new B.bSK())
a3=A.cs(a3,a3.$ti.i("N.E"))
f=A.I(a3,A.M(a3).c)
n=f
m=A.a([],x.t)
l=0
case 10:if(!(l<J.al(n))){w=12
break}k=J.b8z(n,l,Math.min(l+200,J.al(n)))
a6=J
a7=m
w=13
return A.b(A.ha(new B.bSL(p,o,k),null,1000),$async$y3)
case 13:a6.ea(a7,b1)
case 11:l+=200
w=10
break
case 12:for(a3=m,h=a3.length,e=0;e<a3.length;a3.length===h||(0,A.L)(a3),++e){j=a3[e]
d=J.t(j,"questao_id")
d=d==null?null:C.b.p(J.a0(d))
if(d==null)d=""
if(!J.E(J.t(j,"acertou"),!0)){a0=J.t(j,"acertou")
a0=a0==null?null:C.b.p(J.a0(a0))
if(a0==null)a0=""
a0=a0.toLowerCase()==="true"}else a0=!0
J.bC(q,d,a0)}t=2
w=9
break
case 7:t=6
a5=s.pop()
w=9
break
case 6:w=2
break
case 9:case 5:a3=r.aE6(a8,a9,!1)
h=A.a5(a3).i("X<1>")
a2=A.I(new A.X(a3,new B.bSM(a4,i,q),h),h.i("N.E"))
u=A.bQ(a2,0,A.cu(a9.y,"count",x.S),A.a5(a2).c).by(0)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$y3,v)},
D7(){var w=0,v=A.m(x.b),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$D7=A.i(function(a0,a1){if(a0===1)return A.j(a1,v)
for(;;)switch(w){case 0:g=B
w=3
return A.b(F.HF("questao"),$async$D7)
case 3:f=a1
e=J
w=4
return A.b(E.nm("questoes_favoritas_v1",null,null),$async$D7)
case 4:e=e.uo(a1)
d=J
w=5
return A.b(E.nm("questoes_favoritas_excluidas_v1",null,null),$async$D7)
case 5:j=g.eeP(f,e,d.uo(a1))
i=A.I(j,A.M(j).c)
h=t.glT()
if(i.length===0||h==null){u=D.nZ
w=1
break}s=A.J(x.N,x.X)
j=x.P,r=A.a5(i),q=r.c,r=r.i("id<1>"),p=x.T,o=0
case 6:if(!(o<i.length)){w=8
break}n=new A.id(i,o,null,r)
n.lQ(i,o,null,q)
m=n.iJ(0,100).by(0)
n=A.a([],p)
for(l=0;l<2;++l)n.push(new B.bTq(h,D.afX[l],m,s).$0())
w=9
return A.b(A.dQ(n,!1,j),$async$D7)
case 9:case 7:o+=100
w=6
break
case 8:j=A.a([],x.O)
for(r=i.length,l=0;l<i.length;i.length===r||(0,A.L)(i),++l){k=i[l]
if(s.h(0,k)!=null){q=s.h(0,k)
q.toString
j.push(q)}}u=j
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$D7,v)},
anU(d){var w,v=d.toLowerCase()
switch(v){case"cf88":w=D.cxn
break
case"cf":w=D.cxo
break
default:w=A.a([v],x.s)
break}return w},
SD(d){return this.bOq(d)},
bOq(a1){var w=0,v=A.m(x.b),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$SD=A.i(function(a2,a3){if(a2===1)return A.j(a3,v)
for(;;)switch(w){case 0:d={}
a0=t.glT()
if(a0==null)throw A.y(A.aW(y.h))
d.a=null
d.b=!1
s=A.J(x.N,x.X)
r=a1.ay
q=r!=null
p=a1.ch
o=p!=null
n=x.l
m=a1.at
l=0
k=!1
case 3:if(!(l<2)){r=k
w=4
break}j=D.a73[l]
k=A.a([],n)
if(j===C.c.gM(D.a73)){m.toString
i=t.anU(m)
h=i.length
g=0
for(;g<i.length;i.length===h||(0,A.L)(i),++g){f=i[g]
C.c.v(k,A.a([new B.bTg(a0,j,f,a1),new B.bTh(a0,j,f,a1)],n))}}i=A.a([new B.bTi(a0,j,a1)],n)
if(o&&p.length!==0)i.push(new B.bTj(a0,j,a1))
if(q&&r.length!==0)i.push(new B.bTk(a0,j,a1))
h=new B.bTl(d,a1,s)
w=5
return A.b(h.$2$pararAoAchar(k,!0),$async$SD)
case 5:w=s.a===0?6:7
break
case 6:w=8
return A.b(h.$2$pararAoResponder(i,!0),$async$SD)
case 8:case 7:k=d.b
if(k){r=k
w=4
break}++l
w=3
break
case 4:if(!r&&d.a!=null){r=d.a
r.toString
throw A.y(r)}r=s.$ti.i("bp<2>")
e=A.I(new A.bp(s,r),r.i("N.E"))
if(a1.Q)C.c.lN(e,C.eY)
u=a1.z?e:A.bQ(e,0,A.cu(a1.y,"count",x.S),A.a5(e).c).by(0)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$SD,v)},
Qq(d){return this.bvB(d)},
bvB(d){var w=0,v=A.m(x.w),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Qq=A.i(function(a0,a1){if(a0===1)return A.j(a1,v)
for(;;)switch(w){case 0:f={}
e=t.glT()
if(e==null)throw A.y(A.aW(y.h))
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
break}m=D.cP9[o]
n=A.a([],r)
p.toString
l=t.anU(p)
k=l.length
j=0
for(;j<l.length;l.length===k||(0,A.L)(l),++j){i=l[j]
C.c.v(n,A.a([new B.bT3(e,m,i,d),new B.bT4(e,m,i,d)],r))}if(q)for(l=t.anU(p),k=l.length,j=0;j<l.length;l.length===k||(0,A.L)(l),++j)n.push(new B.bT5(e,m,l[j],d))
h=A.a([new B.bT6(e,m,d)],r)
l=new B.bT7(f,d,s)
w=5
return A.b(l.$1(n),$async$Qq)
case 5:w=s.a===0?6:7
break
case 6:w=8
return A.b(l.$1(h),$async$Qq)
case 8:case 7:n=f.b
if(n){r=n
w=4
break}++o
w=3
break
case 4:if(!r&&f.a!=null){r=f.a
r.toString
throw A.y(r)}r=s.$ti.i("bp<2>")
g=A.I(new A.bp(s,r),r.i("N.E"))
if(d.w)C.c.lN(g,C.eY)
u=A.bQ(g,0,A.cu(d.r,"count",x.S),A.a5(g).c).by(0)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Qq,v)},
al7(d){return this.bOt(d)},
bOt(d){var w=0,v=A.m(x.Q),u,t=this,s,r,q,p,o,n,m,l,k
var $async$al7=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:k=t.glT()
if(k==null)throw A.y(A.aW(y.h))
s=d.z||d.x.length!==0?1000:Math.min(Math.max(d.y*4,100),1000)
r=d.w
if(r.length===0)r=null
q=d.c
if(q.length===0)q=null
p=d.d
if(p.length===0)p=null
o=d.e
if(J.bA(o))o=null
n=d.f
if(n.length===0)n=null
m=d.r
if(m.length===0)m=null
l=x.z
u=k.fW("questoes_filtrar",A.a7(["_segmentos",r,"_disciplinas",q,"_materias",p,"_assuntos",o,"_anos",n,"_bancas",m],x.N,l),l).ar(0,y.d).c0(s).aw(0,C.dh)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$al7,v)},
mk(d){return this.cg8(d)},
cg8(a8){var w=0,v=A.m(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$mk=A.i(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:if(a8.gaok()){u=r.SD(a8)
w=1
break}q=null
p=!1
d=a8.a
w=d==="favoritas"||C.c.k(a8.x,"favoritas")?3:4
break
case 3:w=5
return A.b(r.D7(),$async$mk)
case 5:a0=b0
w=6
return A.b(r.y3(a0,a8),$async$mk)
case 6:a1=b0
if(J.bT(a1)){u=a1
w=1
break}if(J.bT(a0)){u=D.nZ
w=1
break}case 4:t=8
w=d==="revisar"?11:13
break
case 11:w=14
return A.b(r.tD("questoes_para_revisar",A.a7(["_limit",a8.y],x.N,x.z)),$async$mk)
case 14:a2=b0
w=12
break
case 13:w=a8.gc0W()?15:17
break
case 15:w=18
return A.b(r.al7(a8),$async$mk)
case 18:d=b0
a2=d
w=16
break
case 17:d=a8.as||d==="novas"
w=19
return A.b(r.tD("questoes_sortear",A.a7(["_nivel",null,"_area",a8.b,"_cargo_id",null,"_limit",a8.y,"_excluir_respondidas",d],x.N,x.z)),$async$mk)
case 19:d=b0
a2=d
case 16:case 12:o=a2
d=B.vQ(o)
d=new A.ab(d,B.a5z(),A.a5(d).i("ab<1,fB>")).bI(0,new B.bTK())
d=A.I(d,d.$ti.i("N.E"))
w=20
return A.b(r.y3(d,a8),$async$mk)
case 20:n=b0
if(J.bT(n)){u=n
w=1
break}t=2
w=10
break
case 8:t=7
a5=s.pop()
m=A.a2(a5)
q=m
w=10
break
case 7:w=2
break
case 10:l=r.glT()
w=l!=null?21:22
break
case 21:t=24
d=a8.y
d=a8.x.length===0?Math.max(d*4,100):Math.max(d*20,1000)
k=Math.min(d,1000)
j=new B.bTJ(l,a8,k)
w=27
return A.b(j.$0(),$async$mk)
case 27:i=b0
p=!0
d=J.bI(i,B.a5z(),x.X).bI(0,new B.bTL())
d=A.I(d,d.$ti.i("N.E"))
w=28
return A.b(r.y3(d,a8),$async$mk)
case 28:h=b0
if(J.bT(h)){u=h
w=1
break}t=2
w=26
break
case 24:t=23
a6=s.pop()
g=A.a2(a6)
q=g
w=26
break
case 23:w=2
break
case 26:t=30
d=A.a7(["tipo","pergunta"],x.N,x.K)
a4=a8.y
a4=a8.x.length===0?Math.max(a4*4,100):Math.max(a4*20,1000)
w=33
return A.b(G.Nw("aprender_blocos",!1,d,Math.min(a4,1000),null,"id,payload,resposta_correta"),$async$mk)
case 33:f=b0
a4=J.bI(f,B.a5z(),x.X).bI(0,new B.bTM())
d=A.I(a4,a4.$ti.i("N.E"))
w=34
return A.b(r.y3(d,a8),$async$mk)
case 34:e=b0
if(J.bT(e)){u=e
w=1
break}t=2
w=32
break
case 30:t=29
a7=s.pop()
w=32
break
case 29:w=2
break
case 32:case 22:if(p){u=D.nZ
w=1
break}if(q!=null)throw A.y(q)
u=D.nZ
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$mk,v)},
D9(d,e,f){return this.bv5(d,e,f)},
bv5(d,e,f){var w=0,v=A.m(x.H),u
var $async$D9=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:u=A.c9(e,x.N,x.z)
u.n(0,"_dedupe",f)
w=2
return A.b(B.avn(d,u),$async$D9)
case 2:return A.k(null,v)}})
return A.l($async$D9,v)},
HZ(d,e){return this.bsN(d,e)},
bsN(d,e){var w=0,v=A.m(x.H)
var $async$HZ=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=2
return A.b(B.NC("questoes_respostas_fila_v1",new B.bSN(d),e),$async$HZ)
case 2:w=3
return A.b(B.NC("flashcards_progresso_fila_v1",new B.bSO(d),e),$async$HZ)
case 3:return A.k(null,v)}})
return A.l($async$HZ,v)},
uN(d,e,f,g){return this.cgI(d,e,f,g)},
cgI(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$uN=A.i(function(h,a0){if(h===1){s.push(a0)
w=t}for(;;)switch(w){case 0:k=r.glT()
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
return A.b(r.D9("questoes_respostas_fila_v1",p,"questao:"+n+":"+e+":"+g),$async$uN)
case 5:w=1
break
case 4:t=7
w=10
return A.b(r.HZ(k,q.a),$async$uN)
case 10:w=11
return A.b(k.a1("questoes_respostas").eP(0,p),$async$uN)
case 11:j=f?1:0
m=d.e
w=12
return A.b(F.VF(n,j,"questoes",m==null?"":m,1),$async$uN)
case 12:w=13
return A.b(H.Ak("questoes",n,C.m.ag(g,1000)),$async$uN)
case 13:t=2
w=9
break
case 7:t=6
i=s.pop()
w=14
return A.b(r.D9("questoes_respostas_fila_v1",p,"questao:"+n+":"+e+":"+g),$async$uN)
case 14:w=9
break
case 6:w=2
break
case 9:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$uN,v)},
Uf(){var w=0,v=A.m(x.a),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Uf=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
f=B
w=7
return A.b(r.bRD("flashcards_resumo_areas"),$async$Uf)
case 7:q=f.vQ(e)
k=q
k=new A.ab(k,new B.bTt(),A.a5(k).i("ab<1,c>")).bI(0,new B.bTu())
k=A.cs(k,k.$ti.i("N.E"))
j=A.I(k,A.M(k).c)
C.c.er(j)
p=j
if(J.al(p)!==0){u=p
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
case 6:m=r.glT()
if(m==null){u=C.t
w=1
break}t=9
f=B
w=12
return A.b(m.a1("flashcards_areas").ar(0,"area").c0(200),$async$Uf)
case 12:l=f.vQ(e)
k=l
k=new A.ab(k,new B.bTv(),A.a5(k).i("ab<1,c>")).bI(0,new B.bTw())
k=A.cs(k,k.$ti.i("N.E"))
k=A.I(k,A.M(k).c)
C.c.er(k)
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
return A.l($async$Uf,v)},
Xx(d){return this.ci5(d)},
ci5(a5){var w=0,v=A.m(x.a),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Xx=A.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:t=4
a4=B
w=7
return A.b(r.tD("flashcards_temas",A.a7(["_area",a5],x.N,x.z)),$async$Xx)
case 7:q=a4.vQ(a7)
f=q
f=new A.ab(f,new B.bTQ(),A.a5(f).i("ab<1,c>")).bI(0,new B.bTR())
f=A.cs(f,f.$ti.i("N.E"))
e=A.I(f,A.M(f).c)
p=e
if(J.al(p)!==0){u=p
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
case 6:m=r.glT()
if(m==null){u=C.t
w=1
break}t=9
l=A.a([],x.s)
k=null
j=0
case 12:if(!(j<2000)){w=14
break}i=m.a1("flashcards_cards").ar(0,"tema").a8("area",a5).oL("tema","is",null)
if(k!=null){f=i
a0=f.eD(f.eE("tema","gt."+k))
i=new A.j1(a0.a,a0.b,A.fN("supabase.postgrest"),f.$ti)}a4=B
w=15
return A.b(J.VQ(i,"tema",!0).c0(1),$async$Xx)
case 15:h=a4.vQ(a7)
if(J.al(h)===0){w=14
break}f=J.t(J.eE(h),"tema")
a1=f==null?null:C.b.p(J.a0(f))
g=a1==null?"":a1
if(J.al(g)===0||J.E(g,k)){w=14
break}J.b9(l,g)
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
return A.l($async$Xx,v)},
Xy(d){return this.ci6(d)},
ci6(a5){var w=0,v=A.m(x.a),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Xy=A.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:t=4
a4=B
w=7
return A.b(r.tD("flashcards_temas_lei",A.a7(["_lei_slug",a5],x.N,x.z)),$async$Xy)
case 7:q=a4.vQ(a7)
f=q
f=new A.ab(f,new B.bTO(),A.a5(f).i("ab<1,c>")).bI(0,new B.bTP())
f=A.cs(f,f.$ti.i("N.E"))
e=A.I(f,A.M(f).c)
p=e
if(J.al(p)!==0){u=p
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
case 6:m=r.glT()
if(m==null){u=C.t
w=1
break}t=9
l=A.a([],x.s)
k=null
j=0
case 12:if(!(j<2000)){w=14
break}f=m.a1("flashcards_cards").ar(0,"tema").a8("lei_slug",a5)
a0=f.eD(f.eE("tipo","in.("+f.qx(D.afa)+")"))
i=new A.j1(a0.a,a0.b,A.fN("supabase.postgrest"),f.$ti).oL("tema","is",null)
if(k!=null){f=i
a0=f.eD(f.eE("tema","gt."+k))
i=new A.j1(a0.a,a0.b,A.fN("supabase.postgrest"),f.$ti)}a4=B
w=15
return A.b(J.VQ(i,"tema",!0).c0(1),$async$Xy)
case 15:h=a4.vQ(a7)
if(J.al(h)===0){w=14
break}f=J.t(J.eE(h),"tema")
a1=f==null?null:C.b.p(J.a0(f))
g=a1==null?"":a1
if(J.al(g)===0||J.E(g,k)){w=14
break}J.b9(l,g)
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
return A.l($async$Xy,v)},
Ej(d,e,f){return this.c2L(d,e,f)},
c2J(){return this.Ej(null,null,null)},
c2K(d){return this.Ej(null,d,null)},
c2L(c3,c4,c5){var w=0,v=A.m(x.c),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2
var $async$Ej=A.i(function(c6,c7){if(c6===1){s.push(c7)
w=t}for(;;)switch(w){case 0:t=4
f=x.N
e=x.z
w=7
return A.b(r.tD("flashcards_filtro_counts",A.a7(["_segmento",c5,"_area",c3,"_materia",c4],f,e)),$async$Ej)
case 7:q=c7
d=x.f
if(d.b(q))a0=A.bP(q,f,e)
else a0=x.j.b(q)&&J.bT(q)&&d.b(J.eE(q))?A.bP(d.a(J.eE(q)),f,e):C.bK
p=a0
if(J.bT(p)){u=p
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
case 6:m=r.glT()
if(m==null){u=C.bK
w=1
break}if(c3==null){u=C.bK
w=1
break}l=A.a([],x.t)
t=9
k=0
case 12:if(!(k<1e4)){w=14
break}j=m.a1("flashcards_cards").ar(0,"area,tema,subtema,lei_slug,tipo")
j=j.a8("area",c3)
f=J.ehB(j,"id").cP(k,k+999).aw(0,C.ee)
c2=B
w=15
return A.b(f,$async$Ej)
case 15:i=c2.vQ(c7)
J.ea(l,i)
if(J.al(i)<1000){w=14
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
u=C.bK
w=1
break
w=11
break
case 8:w=2
break
case 11:a2=new B.bTz()
f=x.N
e=x.S
a3=A.a7(["materias",0,"lei_artigo",0],f,e)
a4=A.J(f,e)
a5=A.J(f,e)
a6=A.J(f,e)
for(e=l,d=e.length,a7=c4!=null,a8=0,a9=0;a9<e.length;e.length===d||(0,A.L)(e),++a9){b0=e[a9]
b1=J.Q(b0)
b2=b1.h(b0,"area")
b3=b2==null?null:C.b.p(J.a0(b2))
if(b3==null)b3=""
b2=b1.h(b0,"tema")
b4=b2==null?null:C.b.p(J.a0(b2))
if(b4==null)b4=""
b2=b1.h(b0,"subtema")
b5=b2==null?null:C.b.p(J.a0(b2))
if(b5==null)b5=""
b6=a2.$2(b0,c5)
b7=b3===c3
b8=!a7||b4===c4
if(b7&&b8){b1=b1.h(b0,"lei_slug")
b1=b1==null?null:C.b.p(J.a0(b1))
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
return A.l($async$Ej,v)},
Aa(d){return this.c7Z(d)},
c7Z(c5){var w=0,v=A.m(x.w),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4
var $async$Aa=A.i(function(c6,c7){if(c6===1){s.push(c7)
w=t}for(;;)switch(w){case 0:if(c5.gaok()){u=r.Qq(c5)
w=1
break}q=null
p=!1
o=new B.bTE(c5)
t=4
if(c5.y!=null){a3=A.aW("sessao por lei direta")
throw A.y(a3)}a3=c5.c
a3=a3==null?null:A.a([a3],x.m)
a4=c5.guV().length===0?null:c5.guV()
a5=c5.r
a6=c5.x
if(a6.length===0)a6=null
w=7
return A.b(r.tD("flashcards_sessao",A.a7(["_areas",a3,"_temas",a4,"_modo",c5.a,"_deck_id",null,"_limit",a5,"_tipos",a6],x.N,x.z)),$async$Aa)
case 7:n=c7
a6=B.vQ(n)
a6=new A.ab(a6,B.e4j(),A.a5(a6).i("ab<1,mr>")).bI(0,new B.bTA(o))
a7=A.I(a6,a6.$ti.i("N.E"))
m=a7
if(c5.w)J.b8y(m,C.eY)
if(J.al(m)!==0){a3=m
a3=A.bQ(a3,0,A.cu(a5,"count",x.S),A.a5(a3).c).by(0)
u=a3
w=1
break}t=2
w=6
break
case 4:t=3
c1=s.pop()
l=A.a2(c1)
q=l
w=6
break
case 3:w=2
break
case 6:k=r.glT()
w=k!=null?8:9
break
case 8:j=new B.bTI()
a3=c5.w,a4=c5.a,a5=c5.r,a6=a5*3,a9=c5.x.length===0,b0=c5.b,b1=b0==="materias",b0=b0==="lei_artigo",b2=c5.f,b3=c5.c,b4=b3!=null,b5=c5.y,b6=b5!=null,b7=a5*10,b8=0
case 10:if(!(b8<3)){w=12
break}i=D.cKj[b8]
t=14
h=k.a1("flashcards_cards").ar(0,i)
if(b6)h=h.a8("lei_slug",b5)
if(b4){b9=h
c0=b9.eD(b9.eE("area","ilike."+("%"+A.n(j.$1(b3))+"%")))
h=new A.j1(c0.a,c0.b,A.fN("supabase.postgrest"),b9.$ti)}if(c5.guV().length===1)h=h.a8("tema",C.c.gM(c5.guV()))
else if(c5.guV().length>1){b9=h
c0=b9.eD(b9.eE("tema","in.("+b9.qx(c5.guV())+")"))
h=new A.j1(c0.a,c0.b,A.fN("supabase.postgrest"),b9.$ti)}if(b2.length!==0){b9=h
c0=b9.eD(b9.eE("subtema","in.("+b9.qx(b2)+")"))
h=new A.j1(c0.a,c0.b,A.fN("supabase.postgrest"),b9.$ti)}if(b0)h=h.oL("lei_slug","is",null)
else if(b1){b9=h
c0=b9.eD(b9.eE("lei_slug","is.null"))
h=new A.j1(c0.a,c0.b,A.fN("supabase.postgrest"),b9.$ti)}g=!a9||D.auu.k(0,a4)
f=g?Math.min(Math.max(b7,500),1000):Math.min(Math.max(a6,a5),1000)
b9=h.c0(f)
c4=B
w=17
return A.b(b9,$async$Aa)
case 17:e=c4.vQ(c7)
p=!0
b9=e
b9=new A.ab(b9,B.e4j(),A.a5(b9).i("ab<1,mr>")).bI(0,new B.bTB(o))
m=A.I(b9,b9.$ti.i("N.E"))
d=m
w=18
return A.b(r.a1J(k,d,a4),$async$Aa)
case 18:d=c7
if(a3){b9=d
J.b8y(b9,C.eY)}if(J.bT(d)){b9=J.qV(d,a5).by(0)
u=b9
w=1
break}w=12
break
t=2
w=16
break
case 14:t=13
c2=s.pop()
a0=A.a2(c2)
q=a0
w=16
break
case 13:w=2
break
case 16:case 11:++b8
w=10
break
case 12:t=20
w=23
return A.b(G.Nw("aprender_blocos",!1,A.a7(["tipo","flashcard"],x.N,x.K),Math.max(a6,100),null,"id,payload"),$async$Aa)
case 23:a1=c7
a4=J.bI(a1,B.e4j(),x.G).bI(0,new B.bTC())
m=A.I(a4,a4.$ti.i("N.E"))
a2=m
if(b4){a4=a2
a6=A.a5(a4).i("X<1>")
m=A.I(new A.X(a4,new B.bTD(c5),a6),a6.i("N.E"))
a2=m}a4=a2
a6=A.a5(a4).i("X<1>")
m=A.I(new A.X(a4,o,a6),a6.i("N.E"))
a2=m
if(a3){a3=a2
J.b8y(a3,C.eY)}if(J.al(a2)!==0){a3=a2
a3=A.bQ(a3,0,A.cu(a5,"count",x.S),A.a5(a3).c).by(0)
u=a3
w=1
break}t=2
w=22
break
case 20:t=19
c3=s.pop()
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
return A.l($async$Aa,v)},
a1J(d,e,f){return this.bva(d,e,f)},
bva(a7,a8,a9){var w=0,v=A.m(x.w),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$a1J=A.i(function(b0,b1){if(b0===1){s.push(b1)
w=t}for(;;)switch(w){case 0:if(a8.length===0||!D.auu.k(0,a9)){u=a8
w=1
break}g=a7.gaP().e.a
r=g==null?null:g.r
if(r==null){u=a8
w=1
break}t=4
g=A.a5(a8)
f=new A.ab(a8,new B.bSU(),g.i("ab<1,c>")).bI(0,new B.bSV())
f=A.cs(f,f.$ti.i("N.E"))
e=A.I(f,A.M(f).c)
q=e
p=A.a([],x.t)
o=0
case 7:if(!(o<J.al(q))){w=9
break}n=J.b8z(q,o,Math.min(o+200,J.al(q)))
a5=J
a6=p
w=10
return A.b(A.ha(new B.bSW(a7,r,n),null,1000),$async$a1J)
case 10:a5.ea(a6,b1)
case 8:o+=200
w=7
break
case 9:f=x.N
m=A.J(f,f)
for(f=p,d=f.length,a0=0;a0<f.length;f.length===d||(0,A.L)(f),++a0){l=f[a0]
a1=J.t(l,"card_id")
a1=a1==null?null:C.b.p(J.a0(a1))
if(a1==null)a1=""
a2=J.t(l,"status")
a2=a2==null?null:C.b.p(J.a0(a2))
if(a2==null)a2=""
J.bC(m,a1,a2)}k=m
j=null
m=g.i("X<1>")
g=m.i("N.E")
switch(a9){case"revisar":m=A.I(new A.X(a8,new B.bSX(k),m),g)
j=m
break
case"compreendidos":m=A.I(new A.X(a8,new B.bSY(k),m),g)
j=m
break
default:m=A.I(new A.X(a8,new B.bSZ(k),m),g)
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
return A.l($async$a1J,v)},
Oa(d,e){return this.bg7(d,e)},
bg7(d,e){var w=0,v=A.m(x.c),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Oa=A.i(function(a0,a1){if(a0===1)return A.j(a1,v)
for(;;)switch(w){case 0:w=3
return A.b(A.bi(),$async$Oa)
case 3:j=a1
i=x.N
h=x.z
g=A.J(i,h)
try{t=A.bh(J.t(j.a,"flashcards_revisao_espacada_v1"))
if(t!=null)g=A.bP(x.f.a(C.R.bx(0,t,null)),i,h)}catch(f){s=A.a2(f)
r=A.ak(f)}p=d.a
o=x.f
n=o.b(J.t(g,p))?A.bP(o.a(J.t(g,p)),i,h):C.bK
h=e==="compreendido"
if(h){o=n.h(0,"repeticoes")
o=typeof o=="number"?C.k.ab(o):A.be(B.cy(o),null)
m=(o==null?0:o)+1}else m=0
l=h?D.cmW[Math.min(m-1,5)]:1
k=A.a7(["intervalo_dias",l,"repeticoes",m,"proxima_revisao_em",new A.aF(Date.now(),0,!1).de().fu(A.cL(l,0,0,0,0).a).ck()],i,x.K)
J.bC(g,p,k)
w=4
return A.b(j.aN("String","flashcards_revisao_espacada_v1",C.R.bn(g,null)),$async$Oa)
case 4:u=k
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Oa,v)},
rJ(d,e){return this.cgH(d,e)},
cgH(d,a0){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$rJ=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:h=r.glT()
g=h
if(g==null)m=null
else{g=g.gaP().e.a
m=g==null?null:g.r}q=m
g=x.N
l=A.J(g,x.u)
k=d.a
l.n(0,"card_id",k)
j=d.d
l.n(0,"area",j)
l.n(0,"tema",d.e)
l.n(0,"status",a0)
l.n(0,"ultima_resposta_em",new A.aF(Date.now(),0,!1).de().ck())
if(q!=null)l.n(0,"user_id",q.a)
p=l
w=h==null||q==null?3:4
break
case 3:w=5
return A.b(r.D9("flashcards_progresso_fila_v1",p,"flashcard:"+k),$async$rJ)
case 5:w=1
break
case 4:w=6
return A.b(r.Oa(d,a0),$async$rJ)
case 6:o=a2
t=8
w=11
return A.b(r.HZ(h,q.a),$async$rJ)
case 11:t=13
l=h.a1("flashcards_progresso")
n=A.c9(p,g,x.z)
J.ea(n,o)
w=16
return A.b(l.hU(n,"user_id,card_id"),$async$rJ)
case 16:t=8
w=15
break
case 13:t=12
f=s.pop()
w=17
return A.b(h.a1("flashcards_progresso").hU(p,"user_id,card_id"),$async$rJ)
case 17:w=15
break
case 12:w=8
break
case 15:n=a0==="compreendido"?1:0
w=18
return A.b(A.dQ(A.a([F.VF(k,n,"flashcards",j==null?"":j,1),H.Ak("flashcards",k,0)],x.R),!1,x.H),$async$rJ)
case 18:t=2
w=10
break
case 8:t=7
e=s.pop()
w=19
return A.b(r.D9("flashcards_progresso_fila_v1",p,"flashcard:"+k),$async$rJ)
case 19:w=10
break
case 7:w=2
break
case 10:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$rJ,v)},
Bc(d,e,f,g){return this.b1Q(d,e,f,g)},
b1P(d,e){return this.Bc(d,e,"#8B5CF6","Caderno personalizado")},
b1Q(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$Bc=A.i(function(h,a0){if(h===1){s.push(a0)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.bi(),$async$Bc)
case 3:k=a0
j=k.fi("questoes_cadernos_locais_v1")
if(j==null)j=A.a([],x.s)
o=C.c.aO(j,new B.bTN(d,C.R.bn(e.aJ(),null)))
w=!o?4:5
break
case 4:C.c.E(j,C.R.bn(A.a7(["id","local-"+Date.now(),"nome",C.b.p(d),"descricao",g,"cor",f,"filtros",e.aJ(),"created_at",new A.aF(Date.now(),0,!1).de().ck()],x.N,x.K),null))
w=6
return A.b(k.aN("StringList","questoes_cadernos_locais_v1",j),$async$Bc)
case 6:case 5:q=r.glT()
n=q
if(n==null)m=null
else{n=n.gaP().e.a
m=n==null?null:n.r}p=m
if(q==null||p==null||o){w=1
break}t=8
w=11
return A.b(q.a1("questoes_cadernos").eP(0,A.a7(["user_id",p.a,"nome",C.b.p(d),"descricao",g,"cor",f,"icone","notebook","filtros",e.aJ(),"total_estimado",e.y],x.N,x.K)),$async$Bc)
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
return A.l($async$Bc,v)}}
var z=a.updateTypes(["C(mr)","C(fB)","a3<S<c,@>>({area:c?,materia:c?,segmento:c?})","c(fB)","fB()","c(mr)","c(T?)","fB(S<c,@>)","mr(S<c,@>)"])
B.dSL.prototype={
$1(d){return A.bP(d,x.N,x.z)},
$S:46}
B.e5f.prototype={
$1(d){return C.c.aO(d,C.b.gdW(this.a))},
$S:176}
B.bFt.prototype={
$2(d,e){if(B.cy(e).length!==0)this.a.n(0,B.cy(d).toLowerCase()[0],B.cy(e))},
$S:198}
B.bnl.prototype={
$2(d,e){var w,v=this.a,u=J.Q(v),t=u.h(v,d)
if(t==null)v=e==null?null:u.h(v,e)
else v=t
if(v==null)v=this.b.h(0,d)
if(v==null)v=e==null?null:this.b.h(0,e)
w=B.cy(v)
return w.length===0?null:w},
$1(d){return this.$2(d,null)},
$S:1682}
B.bTx.prototype={
$1(d){var w=J.Q(d),v=w.h(d,"area")
return B.cy(v==null?w.h(d,"disciplina"):v)},
$S:82}
B.bTy.prototype={
$1(d){return d.length!==0},
$S:1}
B.bTs.prototype={
$1(d){var w=d.a
return w.length===0||this.a.E(0,w)},
$S:z+1}
B.bTr.prototype={
$1(d){return B.efp(this.a,d)},
$S:1}
B.bSS.prototype={
$2(d,e){return d.length===0||C.c.aO(d,new B.bST(e))},
$S:1683}
B.bST.prototype={
$1(d){return C.b.k(B.cy(this.a).toLowerCase(),d.toLowerCase())},
$S:1}
B.bSR.prototype={
$1(d){var w,v,u=this.b,t=this.c,s=d.e,r=!1
if(u.$2(t.c,s)){w=t.d
if(w.length===0||C.c.aO(w,new B.bSP(d))){w=t.e
v=J.Q(w)
if(v.gae(w)||v.aO(w,new B.bSQ(d)))if(u.$2(t.r,d.y)){u=t.f
if(u.length===0||C.c.k(u,d.x))if(this.a.bSS(d,t.w)){u=t.b
u=u==null||C.b.k(B.cy(s).toLowerCase(),u.toLowerCase())}else u=r
else u=r}else u=r
else u=r}else u=r}else u=r
return u},
$S:z+1}
B.bSP.prototype={
$1(d){return B.cy(this.a.r).toLowerCase()===d.toLowerCase()},
$S:1}
B.bSQ.prototype={
$1(d){return B.cy(this.a.f).toLowerCase()===d.toLowerCase()},
$S:1}
B.bSI.prototype={
$1(d){return D.dTS.k(0,d)},
$S:1}
B.bSJ.prototype={
$1(d){return d.a},
$S:z+3}
B.bSK.prototype={
$1(d){return d.length!==0},
$S:1}
B.bSL.prototype={
$2(d,e){var w="questao_id"
return this.a.a1("questoes_respostas").ar(0,"questao_id,acertou").a8("user_id",this.b).h9(w,this.c).bh(0,w,!0).cP(d,e)},
$S:29}
B.bSM.prototype={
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
B.bTq.prototype={
$0(){var w=0,v=A.m(x.P),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
n=s.b
m=s.a.a1(n)
i=B
w=6
return A.b(m.ar(0,n==="questoes"?y.d:"id,payload,resposta_correta").h9("id",s.c),$async$$0)
case 6:r=i.vQ(e)
for(n=r,n=new A.ab(n,B.a5z(),A.a5(n).i("ab<1,fB>")).bI(0,new B.bTo()),m=J.af(n.a),n=new A.jx(m,n.b),l=s.d;n.t();){q=m.gC(m)
l.bj(0,q.a,new B.bTp(q))}u=1
w=5
break
case 3:u=2
j=t.pop()
p=A.a2(j)
o=A.ak(j)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$0,v)},
$S:25}
B.bTo.prototype={
$1(d){return d.goV()},
$S:z+1}
B.bTp.prototype={
$0(){return this.a},
$S:z+4}
B.bTg.prototype={
$0(){var w=this
return A.ha(new B.bTf(w.a,w.b,w.c,w.d),null,1000)},
$S:63}
B.bTf.prototype={
$2(d,e){var w=this,v=w.a.a1("questoes").ar(0,w.b).a8("lei_slug",w.c),u=w.d.ax
u.toString
return v.a8("artigo_numero",u).bh(0,"id",!0).cP(d,e)},
$S:29}
B.bTh.prototype={
$0(){var w=this
return A.ha(new B.bTe(w.a,w.b,w.c,w.d),null,1000)},
$S:63}
B.bTe.prototype={
$2(d,e){var w=this
return w.a.a1("questoes").ar(0,w.b).a8("lei_slug",w.c).a8("artigo_numero",A.n(w.d.ax)).bh(0,"id",!0).cP(d,e)},
$S:29}
B.bTi.prototype={
$0(){return A.ha(new B.bTd(this.a,this.b,this.c),null,1000)},
$S:63}
B.bTd.prototype={
$2(d,e){var w=this.a.a1("questoes").ar(0,this.b)
return A.jK(w.eD(w.eE("base_legal","ilike."+("%art%"+A.n(this.c.ax)+"%"))),w.$ti.c).bh(0,"id",!0).cP(d,e)},
$S:29}
B.bTj.prototype={
$0(){return A.ha(new B.bTc(this.a,this.b,this.c),null,1000)},
$S:63}
B.bTc.prototype={
$2(d,e){var w=this.a.a1("questoes").ar(0,this.b),v=this.c
w=A.jK(w.eD(w.eE("disciplina","ilike."+("%"+A.n(v.ch)+"%"))),w.$ti.c)
return A.jK(w.eD(w.eE("base_legal","ilike."+("%art%"+A.n(v.ax)+"%"))),w.$ti.c).bh(0,"id",!0).cP(d,e)},
$S:29}
B.bTk.prototype={
$0(){return A.ha(new B.bTb(this.a,this.b,this.c),null,1000)},
$S:63}
B.bTb.prototype={
$2(d,e){var w="base_legal",v=this.a.a1("questoes").ar(0,this.b),u=this.c
v=A.jK(v.eD(v.eE(w,"ilike."+("%"+A.n(u.ay)+"%"))),v.$ti.c)
return A.jK(v.eD(v.eE(w,"ilike."+("%art%"+A.n(u.ax)+"%"))),v.$ti.c).bh(0,"id",!0).cP(d,e)},
$S:29}
B.bTl.prototype={
b00(a1,a2,a3){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$3$pararAoAchar$pararAoResponder=A.i(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:l=a1.length,k=r.a,j=x.X,i=r.b,h=r.c,g=0
case 3:if(!(g<a1.length)){w=5
break}q=a1[g]
p=!1
t=7
w=10
return A.b(q.$0(),$async$$3$pararAoAchar$pararAoResponder)
case 10:o=a5
k.b=!0
p=!0
for(f=J.bI(o,B.a5z(),j).bI(0,new B.bTm()).gT(0),e=new A.jx(f,new B.bTn(i));e.t();){n=f.gC(0)
h.n(0,n.a,n)}t=2
w=9
break
case 7:t=6
a0=s.pop()
m=A.a2(a0)
k.a=m
w=9
break
case 6:w=2
break
case 9:if(a2&&h.a!==0){w=1
break}if(a3&&p){w=1
break}case 4:a1.length===l||(0,A.L)(a1),++g
w=3
break
case 5:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$$3$pararAoAchar$pararAoResponder,v)},
$3$pararAoAchar$pararAoResponder(d,e,f){return this.b00(d,e,f)},
$1(d){return this.$3$pararAoAchar$pararAoResponder(d,!1,!1)},
$2$pararAoAchar(d,e){return this.$3$pararAoAchar$pararAoResponder(d,e,!1)},
$2$pararAoResponder(d,e){return this.$3$pararAoAchar$pararAoResponder(d,!1,e)},
$S:1684}
B.bTm.prototype={
$1(d){return d.goV()},
$S:z+1}
B.bTn.prototype={
$1(d){var w,v=this.a,u=v.at
u.toString
w=v.ax
w.toString
return B.fbf(d,w,v.CW,v.ay,u,v.ch)},
$S:z+1}
B.bT3.prototype={
$0(){var w=this
return A.ha(new B.bT2(w.a,w.b,w.c,w.d),null,1000)},
$S:63}
B.bT2.prototype={
$2(d,e){var w=this,v=w.a.a1("flashcards_cards").ar(0,w.b).a8("lei_slug",w.c),u=w.d.z
u.toString
return v.a8("artigo_numero",u).bh(0,"id",!0).cP(d,e)},
$S:29}
B.bT4.prototype={
$0(){var w=this
return A.ha(new B.bT1(w.a,w.b,w.c,w.d),null,1000)},
$S:63}
B.bT1.prototype={
$2(d,e){var w=this
return w.a.a1("flashcards_cards").ar(0,w.b).a8("lei_slug",w.c).a8("artigo_numero",A.n(w.d.z)).bh(0,"id",!0).cP(d,e)},
$S:29}
B.bT5.prototype={
$0(){var w=this
return A.ha(new B.bT0(w.a,w.b,w.c,w.d),null,1000)},
$S:63}
B.bT0.prototype={
$2(d,e){var w=this,v=w.a.a1("flashcards_cards").ar(0,w.b).a8("lei_slug",w.c),u=w.d.at
u.toString
return v.h9("artigo_numero",[u,B.avC(u),B.avC(u).toUpperCase()]).bh(0,"id",!0).cP(d,e)},
$S:29}
B.bT6.prototype={
$0(){return A.ha(new B.bT_(this.a,this.b,this.c),null,1000)},
$S:63}
B.bT_.prototype={
$2(d,e){var w="base_legal",v=this.a.a1("flashcards_cards").ar(0,this.b),u=this.c,t=A.jK(v.eD(v.eE(w,"ilike."+("%art%"+A.n(u.z)+"%"))),v.$ti.c)
v=u.Q
return(v!=null&&v.length!==0?A.jK(t.eD(t.eE(w,"ilike."+("%"+v+"%"))),t.$ti.c):t).bh(0,"id",!0).cP(d,e)},
$S:29}
B.bT7.prototype={
b0_(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:o=A.a([],x.T)
for(t=d.length,s=u.a,r=u.b,q=u.c,p=0;p<d.length;d.length===t||(0,A.L)(d),++p)o.push(new B.bTa(s,d[p],r,q).$0())
w=2
return A.b(A.dQ(o,!1,x.P),$async$$1)
case 2:return A.k(null,v)}})
return A.l($async$$1,v)},
$1(d){return this.b0_(d)},
$S:1685}
B.bTa.prototype={
$0(){var w=0,v=A.m(x.P),u=1,t=[],s=this,r,q,p,o,n,m,l,k
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(s.b.$0(),$async$$0)
case 6:r=e
s.a.b=!0
for(o=J.bI(r,B.e4j(),x.G).bI(0,new B.bT8()).gT(0),n=new A.jx(o,new B.bT9(s.c)),m=s.d;n.t();){q=o.gC(0)
m.n(0,q.a,q)}u=1
w=5
break
case 3:u=2
k=t.pop()
p=A.a2(k)
s.a.a=p
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$0,v)},
$S:25}
B.bT8.prototype={
$1(d){return d.gXW()},
$S:z+0}
B.bT9.prototype={
$1(d){var w,v=this.a,u=v.y
u.toString
w=v.z
w.toString
return B.f7l(d,w,v.at,v.Q,u)},
$S:z+0}
B.bTK.prototype={
$1(d){return d.goV()},
$S:z+1}
B.bTJ.prototype={
$0(){var w=0,v=A.m(x.p),u,t=this,s,r,q,p,o
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=t.a.a1("questoes").ar(0,y.d)
q=t.b
p=q.b
if(p!=null){s=r
r=A.jK(s.eD(s.eE("disciplina","ilike."+("%"+p+"%"))),s.$ti.c)}p=q.c
s=p.length
if(s===1){s=r
r=A.jK(s.eD(s.eE("disciplina","ilike."+("%"+C.c.gM(p)+"%"))),s.$ti.c)}else if(s>1)r=r.h9("disciplina",p)
p=q.d
if(p.length!==0)r=r.h9("tema_central",p)
p=q.e
if(J.bT(p))r=r.h9("assunto",p)
p=q.r
s=p.length
if(s===1){s=r
r=A.jK(s.eD(s.eE("banca","ilike."+("%"+C.c.gM(p)+"%"))),s.$ti.c)}else if(s>1)r=r.h9("banca",p)
q=q.f
if(q.length!==0)r=r.h9("ano",q)
q=r.c0(t.c)
o=B
w=3
return A.b(q,$async$$0)
case 3:u=o.vQ(e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:63}
B.bTL.prototype={
$1(d){return d.goV()},
$S:z+1}
B.bTM.prototype={
$1(d){return d.goV()},
$S:z+1}
B.bSN.prototype={
$1(d){return this.a.a1("questoes_respostas").eP(0,d)},
$S:657}
B.bSO.prototype={
$1(d){return this.a.a1("flashcards_progresso").hU(d,"user_id,card_id")},
$S:657}
B.bTt.prototype={
$1(d){return B.cy(J.t(d,"area"))},
$S:82}
B.bTu.prototype={
$1(d){return d.length!==0},
$S:1}
B.bTv.prototype={
$1(d){return B.cy(J.t(d,"area"))},
$S:82}
B.bTw.prototype={
$1(d){return d.length!==0},
$S:1}
B.bTQ.prototype={
$1(d){return B.cy(J.t(d,"tema"))},
$S:82}
B.bTR.prototype={
$1(d){return d.length!==0},
$S:1}
B.bTO.prototype={
$1(d){return B.cy(J.t(d,"tema"))},
$S:82}
B.bTP.prototype={
$1(d){return d.length!==0},
$S:1}
B.bTz.prototype={
$2(d,e){var w=B.cy(J.t(d,"lei_slug")).length===0,v=!w
switch(e){case"lei_artigo":w=v
break
case"materias":break
default:w=!0
break}return w},
$S:1687}
B.bTE.prototype={
$1(d){var w,v,u,t,s=B.cy(d.e),r=this.a,q=r.guV().length===0||C.c.aO(r.guV(),new B.bTF(s.toLowerCase()))
s=r.f
w=s.length===0||C.c.aO(s,new B.bTG(d))
switch(r.b){case"lei_artigo":s=B.cy(d.Q).length!==0
break
case"materias":s=B.cy(d.Q).length===0
break
default:s=!0
break}v=r.y
u=v==null||B.cy(d.Q)===v
v=B.cy(d.ay)
r=r.x
t=r.length===0||C.c.aO(r,new B.bTH(v.toLowerCase()))
return q&&w&&s&&t&&u},
$S:z+0}
B.bTF.prototype={
$1(d){var w=d.toLowerCase(),v=this.a
return C.b.k(v,w)||C.b.k(w,v)},
$S:1}
B.bTG.prototype={
$1(d){return B.cy(this.a.f).toLowerCase()===d.toLowerCase()},
$S:1}
B.bTH.prototype={
$1(d){return C.b.k(this.a,d.toLowerCase())},
$S:1}
B.bTA.prototype={
$1(d){return d.gXW()&&this.a.$1(d)},
$S:z+0}
B.bTI.prototype={
$1(d){var w=A.a4(d,"\\","\\\\")
w=A.a4(w,"%","\\%")
return A.a4(w,"_","\\_")},
$S:6}
B.bTB.prototype={
$1(d){return d.gXW()&&this.a.$1(d)},
$S:z+0}
B.bTC.prototype={
$1(d){return d.gXW()},
$S:z+0}
B.bTD.prototype={
$1(d){return C.b.k(B.cy(d.d).toLowerCase(),this.a.c.toLowerCase())},
$S:z+0}
B.bSU.prototype={
$1(d){return d.a},
$S:z+5}
B.bSV.prototype={
$1(d){return d.length!==0},
$S:1}
B.bSW.prototype={
$2(d,e){return this.a.a1("flashcards_progresso").ar(0,"card_id,status").a8("user_id",this.b.a).h9("card_id",this.c).bh(0,"card_id",!0).cP(d,e)},
$S:29}
B.bSX.prototype={
$1(d){return this.a.h(0,d.a)==="revisar"},
$S:z+0}
B.bSY.prototype={
$1(d){return this.a.h(0,d.a)==="compreendido"},
$S:z+0}
B.bSZ.prototype={
$1(d){return!this.a.W(0,d.a)},
$S:z+0}
B.bTN.prototype={
$1(d){var w,v,u
try{w=A.bP(x.f.a(C.R.bx(0,d,null)),x.N,x.z)
v=B.cy(J.t(w,"nome")).toLowerCase()===C.b.p(this.a).toLowerCase()&&C.R.bn(J.t(w,"filtros"),null)===this.b
return v}catch(u){return!1}},
$S:1};(function installTearOffs(){var w=a._static_1,v=a.installInstanceTearOff
w(B,"avH","cy",6)
w(B,"a5z","eOT",7)
w(B,"e4j","eKN",8)
v(B.FC.prototype,"gc2I",0,0,null,["$3$area$materia$segmento","$0","$1$materia"],["Ej","c2J","c2K"],2,0,0)})();(function inheritance(){var w=a.inheritMany
w(A.bD,[B.dSL,B.e5f,B.bnl,B.bTx,B.bTy,B.bTs,B.bTr,B.bST,B.bSR,B.bSP,B.bSQ,B.bSI,B.bSJ,B.bSK,B.bSM,B.bTo,B.bTl,B.bTm,B.bTn,B.bT7,B.bT8,B.bT9,B.bTK,B.bTL,B.bTM,B.bSN,B.bSO,B.bTt,B.bTu,B.bTv,B.bTw,B.bTQ,B.bTR,B.bTO,B.bTP,B.bTE,B.bTF,B.bTG,B.bTH,B.bTA,B.bTI,B.bTB,B.bTC,B.bTD,B.bSU,B.bSV,B.bSX,B.bSY,B.bSZ,B.bTN])
w(A.T,[B.fB,B.mr,B.FC])
w(A.cn,[B.bFt,B.bSS,B.bSL,B.bTf,B.bTe,B.bTd,B.bTc,B.bTb,B.bT2,B.bT1,B.bT0,B.bT_,B.bTz,B.bSW])
w(A.c3,[B.bTq,B.bTp,B.bTg,B.bTh,B.bTi,B.bTj,B.bTk,B.bT3,B.bT4,B.bT5,B.bT6,B.bTa,B.bTJ])})()
var y={h:"Chave publica nao configurada nesta build.",d:"id,cargo,cargo_id,nivel,disciplina,assunto,tema_central,ano,banca,orgao,prova,texto_associado,imagem_url,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,gabarito_comentado,comentario_ia,correct_comment,incorrect_comment,base_legal"}
var x=(function rtii(){var w=A.D
return{M:w("c1<c>"),G:w("mr"),T:w("o<a3<bv>>"),R:w("o<a3<~>>"),t:w("o<S<c,@>>"),O:w("o<fB>"),s:w("o<c>"),m:w("o<c?>"),l:w("o<a3<K<S<c,@>>>()>"),w:w("K<mr>"),p:w("K<S<c,@>>"),b:w("K<fB>"),a:w("K<c>"),j:w("K<@>"),c:w("S<c,@>"),f:w("S<@,@>"),C:w("ab<c?,c>"),P:w("bv"),K:w("T"),X:w("fB"),k:w("+enviados,restantes(p,p)"),N:w("c"),y:w("C"),z:w("@"),S:w("p"),Q:w("T?"),u:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.a73=w(["id,cargo,cargo_id,nivel,disciplina,assunto,tema_central,ano,banca,orgao,prova,texto_associado,imagem_url,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,gabarito_comentado,comentario_ia,correct_comment,incorrect_comment,base_legal,lei_slug,artigo_numero,lei_nome",y.d],x.s)
D.cmW=w([1,3,7,15,30,60],A.D("o<p>"))
D.cxn=w(["cf88","cf"],x.s)
D.cxo=w(["cf","cf88"],x.s)
D.zi=w([],A.D("o<mr>"))
D.nZ=w([],x.O)
D.afa=w(["lei_seca","sumula"],A.D("o<@>"))
D.cKj=w(["id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug,tipo","id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug","id,area,tema,subtema,pergunta,resposta"],x.s)
D.cP9=w(["id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug,lei_nome,tipo","id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug,lei_nome","id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,artigo_numero"],x.s)
D.afX=w(["questoes","aprender_blocos"],x.s)
D.dg9={cf:0,cf88:1,constituicaofederal:2,codigopenal:3,codigocivil:4}
D.amk=new A.a6(D.dg9,["cf88","cf","cf88","cp","cc"],A.D("a6<c,c>"))
D.deM={cp:0,cf88:1,cf:2,cc:3,cpc:4,cpp:5,clt:6,cdc:7,eca:8,ctn:9}
D.ceC=w(["codigo penal","decreto-lei 2.848","decreto lei 2848"],x.s)
D.a8Z=w(["constituicao federal","constituicao de 1988","cf/88","cf 88"],x.s)
D.csO=w(["codigo civil","lei 10.406","lei 10406"],x.s)
D.cyD=w(["codigo de processo civil","lei 13.105","lei 13105"],x.s)
D.cjG=w(["codigo de processo penal","decreto-lei 3.689","decreto lei 3689"],x.s)
D.cjA=w(["consolidacao das leis do trabalho","decreto-lei 5.452"],x.s)
D.cHp=w(["codigo de defesa do consumidor","lei 8.078","lei 8078"],x.s)
D.cpK=w(["estatuto da crianca e do adolescente","lei 8.069","lei 8069"],x.s)
D.crO=w(["codigo tributario nacional","lei 5.172","lei 5172"],x.s)
D.d26=new A.a6(D.deM,[D.ceC,D.a8Z,D.a8Z,D.csO,D.cyD,D.cjG,D.cjA,D.cHp,D.cpK,D.crO],A.D("a6<c,K<c>>"))
D.dGf=new A.anu(0,0)
D.dhz={nao_resolvidas:0,resolvidas:1,acertei:2,errei:3}
D.dTS=new A.c1(D.dhz,4,x.M)
D.dfB={revisar:0,compreendidos:1,novos:2,novo:3}
D.auu=new A.c1(D.dfB,4,x.M)})()};
(a=>{a["taZg8mWn0xEh2yjUaGLg5Erwwjc="]=a.current})($__dart_deferred_initializers__);