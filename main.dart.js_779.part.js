((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,I,K,L,M,N,O,P,Q,R,S,T,B={
enQ(d,e,f,g,h,i,j){return new B.ait(i,j,d,g,h,f,e,null)},
ebV(d){var w,v,u,t,s,r,q,p=A.V("(^|[\\s;:])([1-9]\\d?)[.)]\\s+(?=[A-Z\xc1\xc0\xc2\xc3\xc9\xca\xcd\xd3\xd4\xd5\xda\xc7])",!0,!1,!1,!1).hf(0,d),o=A.I(p,A.M(p).i("L.E"))
if(o.length<2)return d
w=A.a([],x.B)
for(p=o.length,v=1,u=0;u<o.length;o.length===p||(0,A.J)(o),++u){t=o[u]
s=t.b[2]
s.toString
if(A.eP(s,null,null)===v){w.push(t);++v}}if(w.length<2||C.c.gN(w).b[2]!=="1")return d
for(p=w.length,r=0,u=0,s="";u<w.length;w.length===p||(0,A.J)(w),++u,r=q){t=w[u]
q=t.gdQ(0)+t.dB(1).length
s+=C.b.G4(C.b.Z(d,r,q))
if(s.length!==0)s+="\n\n"}p=s+C.b.aw(d,r)
return p.charCodeAt(0)==0?p:p},
cC(d){var w=d==null?null:C.b.p(J.a_(d))
return w==null?"":w},
vF(d){var w
if(x.j.b(d)){w=J.fr(d,x.f)
w=A.eQ(w,new B.dQE(),w.$ti.i("L.E"),x.P)
w=A.I(w,A.M(w).i("L.E"))}else w=V.bd
return w},
ecV(d,e){var w,v=d.toLowerCase(),u=new B.e2O(v)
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
ekq(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){return new B.hl(o,l,d,n,k,f,v,q,e,g,r,t,w,p,m,j,h,u,i,s)},
eLK(d){return B.e7v(d)},
e7v(d3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4="resposta_correta",a5=null,a6="gabarito",a7="enunciado",a8="disciplina",a9="assunto",b0="tema_central",b1="tema",b2="nivel",b3="banca",b4="texto_associado",b5="imagem_url",b6="gabarito_comentado",b7="correct_comment",b8="comentario_ia",b9="comentario",c0="explicacao",c1="incorrect_comment",c2="comentario_incorretas",c3="base_legal",c4="baseLegal",c5="segmento",c6="cargo",c7=J.R(d3),c8=x.f,c9=c8.b(c7.h(d3,"payload"))?A.bV(c8.a(c7.h(d3,"payload")),x.N,x.z):C.bN,d0=c8.b(c7.h(d3,a4))?A.bV(c8.a(c7.h(d3,a4)),x.N,x.z):C.bN,d1=x.N,d2=A.K(d1,d1)
for(w=0;w<5;++w){v=T.PZ[w]
d1=c7.h(d3,"alt_"+v)
if(d1==null)d1=c7.h(d3,"alternativa_"+v)
u=d1==null?a5:C.b.p(J.a_(d1))
if(u==null)u=""
if(u.length!==0)d2.n(0,v,u)}d1=c9.h(0,"opcoes")
if(d1==null)d1=c7.h(d3,"opcoes")
t=d1==null?c7.h(d3,"alternativas"):d1
if(t==null)t=c7.h(d3,"options")
if(x.j.b(t)){d1=J.R(t)
s=0
for(;;){if(!(s<d1.gD(t)&&s<5))break
r=d1.h(t,s)
if(c8.b(r)){q=J.R(r)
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
d2.n(0,p,q==null?"":q)}}++s}}else if(c8.b(t))J.kz(t,new B.bF8(d2))
c8=c7.h(d3,"gabarito_oficial")
if(c8==null)c8=c7.h(d3,a6)
if(c8==null)c8=d0.h(0,"id_correto")
if(c8==null)c8=d0.h(0,a6)
c8=B.cC(c8==null?c9.h(0,a6):c8)
n=A.V("[a-e]",!0,!1,!1,!1).bs(c8.toLowerCase())
m=n==null?a5:n.b[0]
if(m==null)m=""
c8=B.cC(c7.h(d3,"id"))
d1=c7.h(d3,a7)
if(d1==null)d1=c7.h(d3,"text")
if(d1==null)d1=c9.h(0,a7)
d1=B.cC(d1==null?c9.h(0,"pergunta"):d1)
q=c7.h(d3,a8)
if(q==null)q=c9.h(0,a8)
if(B.cC(q==null?c9.h(0,"area"):q).length===0)q=a5
else{q=c7.h(d3,a8)
if(q==null)q=c9.h(0,a8)
q=B.cC(q==null?c9.h(0,"area"):q)}p=c7.h(d3,a9)
if(B.cC(p==null?c9.h(0,a9):p).length===0)p=a5
else{p=c7.h(d3,a9)
p=B.cC(p==null?c9.h(0,a9):p)}l=c7.h(d3,b0)
if(l==null)l=c7.h(d3,b1)
if(B.cC(l==null?c9.h(0,b1):l).length===0)l=a5
else{l=c7.h(d3,b0)
if(l==null)l=c7.h(d3,b1)
l=B.cC(l==null?c9.h(0,b1):l)}k=c7.h(d3,b2)
if(B.cC(k==null?c9.h(0,b2):k).length===0)k=a5
else{k=c7.h(d3,b2)
k=B.cC(k==null?c9.h(0,b2):k)}j=c7.h(d3,"ano")
if(j==null)j=c7.h(d3,"year")
if(j==null)j=c9.h(0,"ano")
j=typeof j=="number"?C.k.aa(j):A.b8(B.cC(j),a5)
i=c7.h(d3,b3)
if(B.cC(i==null?c9.h(0,b3):i).length===0)i=a5
else{i=c7.h(d3,b3)
i=B.cC(i==null?c9.h(0,b3):i)}h=B.cC(c7.h(d3,"orgao")).length===0?a5:B.cC(c7.h(d3,"orgao"))
g=B.cC(c7.h(d3,"prova")).length===0?a5:B.cC(c7.h(d3,"prova"))
f=c7.h(d3,b4)
if(B.cC(f==null?c9.h(0,b4):f).length===0)f=a5
else{f=c7.h(d3,b4)
f=B.cC(f==null?c9.h(0,b4):f)}e=c7.h(d3,b5)
if(B.cC(e==null?c9.h(0,b5):e).length===0)e=a5
else{e=c7.h(d3,b5)
e=B.cC(e==null?c9.h(0,b5):e)}d=c7.h(d3,b6)
if(d==null)d=c7.h(d3,b7)
if(d==null)d=c7.h(d3,b8)
if(d==null)d=c7.h(d3,b9)
if(d==null)d=d0.h(0,c0)
if(B.cC(d==null?c9.h(0,c0):d).length===0)d=a5
else{d=c7.h(d3,b6)
if(d==null)d=c7.h(d3,b7)
if(d==null)d=c7.h(d3,b8)
if(d==null)d=c7.h(d3,b9)
if(d==null)d=d0.h(0,c0)
d=B.cC(d==null?c9.h(0,c0):d)}a0=c7.h(d3,c1)
if(B.cC(a0==null?c7.h(d3,c2):a0).length===0)a0=a5
else{a0=c7.h(d3,c1)
a0=B.cC(a0==null?c7.h(d3,c2):a0)}a1=c7.h(d3,c3)
if(a1==null)a1=c9.h(0,c3)
if(B.cC(a1==null?c9.h(0,c4):a1).length===0)a1=a5
else{a1=c7.h(d3,c3)
if(a1==null)a1=c9.h(0,c3)
a1=B.cC(a1==null?c9.h(0,c4):a1)}a2=c7.h(d3,c5)
if(B.cC(a2==null?c9.h(0,c5):a2).length===0)a2=a5
else{a2=c7.h(d3,c5)
a2=B.cC(a2==null?c9.h(0,c5):a2)}a3=c7.h(d3,c6)
if(B.cC(a3==null?c9.h(0,c6):a3).length===0)c7=a5
else{c7=c7.h(d3,c6)
c7=B.cC(c7==null?c9.h(0,c6):c7)}return B.ekq(d2,j,p,i,a1,c7,a0,q,d1,d,m,c8,e,k,h,c9.gae(c9)?"questoes":"aprender_blocos",g,a2,l,f)},
eHC(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new B.nt(i,m,o,d,r,q,h,f,g,n,e,k,j,l,s)},
eHD(d){return B.ehQ(d)},
ehQ(d){var w,v,u,t,s,r,q,p,o,n,m,l="pergunta",k="resposta",j=J.R(d),i=x.f,h=i.b(j.h(d,"payload"))?A.bV(i.a(j.h(d,"payload")),x.N,x.z):C.bN
i=new B.bmY(d,h)
w=B.cC(j.h(d,"id"))
v=j.h(d,l)
if(v==null)v=h.h(0,l)
v=B.cC(v==null?h.h(0,"frente"):v)
j=j.h(d,k)
if(j==null)j=h.h(0,k)
j=B.cC(j==null?h.h(0,"verso"):j)
u=i.$2("area","disciplina")
t=i.$2("tema","assunto")
s=i.$1("subtema")
r=i.$1("exemplo")
q=i.$1("base_legal")
p=i.$1("dica")
o=i.$2("reforco_conteudo","reforco")
n=i.$2("artigo_numero","artigo")
m=i.$1("lei_slug")
return B.eHC(u,n,q,p,r,w,i.$2("lei_nome","lei"),m,i.$2("parte_artigo","dispositivo"),v,o,j,i.$1("status"),s,t,i.$1("tipo"))},
a4Q(d){var w,v=A.V("[\xe1\xe0\xe2\xe3]",!0,!1,!1,!1)
v=A.a5(d.toLowerCase(),v,"a")
w=A.V("[\xe9\xea]",!0,!1,!1,!1)
v=A.a5(v,w,"e")
v=A.a5(v,"\xed","i")
w=A.V("[\xf3\xf4\xf5]",!0,!1,!1,!1)
v=A.a5(v,w,"o")
v=A.a5(v,"\xfa","u")
v=A.a5(v,"\xe7","c")
v=A.a5(v,"\xba","")
return A.a5(v,"\xb0","")},
esc(d,e){var w,v,u,t,s="[^a-z0-9]"
if(d==null)return!1
w=B.a4Q(d)
v=A.V(s,!0,!1,!1,!1)
u=A.a5(w,v,"")
w=B.a4Q(e)
v=A.V(s,!0,!1,!1,!1)
t=A.a5(w,v,"")
if(u===t)return!0
return D.amc.h(0,u)===t||D.amc.h(0,t)===u},
eaZ(d,e,f){var w,v,u=B.a4Q(d)
if(f!=null&&C.b.p(f).length!==0)if(C.b.k(u,B.a4Q(f)))return!0
w=e.toLowerCase()
v=D.d1Q.h(0,w)
if(v==null)v=C.t
if(C.c.aN(v,C.b.ge_(u)))return!0
v=A.V("(^|[^a-z0-9])"+A.Aa(w)+"([^a-z0-9]|$)",!0,!1,!1,!1)
return v.b.test(u)},
esr(d,e){var w=B.a4Q(d),v=A.V("(?:art\\.?|artigo)\\s*"+e+"(?![0-9])",!0,!1,!1,!1)
return v.b.test(w)},
f7Q(d,e,f,g,h){var w,v,u,t,s=null
if(B.esc(s,g)){w=A.V("^\\d+",!0,!1,!1,!1).bs(B.cC(s))
w=w==null?s:w.b[0]
w=A.b8(w==null?"":w,s)===e}else w=!1
if(w)return!0
v=new A.ab(A.a([d.ch,null,d.f,d.r],x.m),B.avh(),x.C).a5(0," ")
if(!B.esr(v,e))return!1
if(B.eaZ(v,g,f))return!0
if(h==null||C.b.p(h).length===0)return!1
u=B.a4Q(B.cC(d.e))
t=B.a4Q(h)
return C.b.k(u,t)||C.b.k(t,u)},
f3Y(d,e,f,g){var w,v=A.V("^\\d+",!0,!1,!1,!1).bs(B.cC(d.z))
v=v==null?null:v.b[0]
if(A.b8(v==null?"":v,null)===e)v=B.esc(d.Q,g)||B.eaZ(B.cC(d.as),g,f)
else v=!1
if(v)return!0
w=new A.ab(A.a([d.w,d.as,d.e,d.f],x.m),B.avh(),x.C).a5(0," ")
return B.esr(w,e)&&B.eaZ(w,g,f)},
dP4(d,e){var w=null,v=x.p,u=A.a([A.d(d,w,w,w,w,w,C.j9,C.I,w,w)],v)
C.c.v(u,A.a([C.a7,A.cM(L.ayz,w,e,w)],v))
return A.aR(A.w(u,C.i,w,C.d,C.F,0,C.j),w,w,w)},
ecv(d){var w,v,u,t,s,r=A.a([],x.s),q=A.ar(x.N)
for(w=C.b.dv(B.cC(d),A.V("[;\\n|]+",!0,!1,!1,!1)),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=C.b.p(w[u])
s=A.V("\\s*\\([^)]*\\)\\s*$",!0,!1,!1,!1)
t=C.b.p(A.a5(t,s,""))
s=A.V("\\s*\\[[^\\]]*\\]\\s*$",!0,!1,!1,!1)
t=C.b.p(A.a5(t,s,""))
s=A.V("[\\s,.\\-]+$",!0,!1,!1,!1)
t=C.b.p(A.a5(t,s,""))
if(t.length===0)continue
if(!q.E(0,t.toLowerCase()))continue
r.push(t)}return r},
ait:function ait(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aNo:function aNo(){this.d=!1
this.c=this.a=null},
c6b:function c6b(d){this.a=d},
c6d:function c6d(d){this.a=d},
c6c:function c6c(d){this.a=d},
c6a:function c6a(d){this.a=d},
dQE:function dQE(){},
e2O:function e2O(d){this.a=d},
hl:function hl(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w){var _=this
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
bF8:function bF8(d){this.a=d},
nt:function nt(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
bmY:function bmY(d,e){this.a=d
this.b=e},
KT:function KT(){},
bSW:function bSW(){},
bSX:function bSX(){},
bSR:function bSR(d){this.a=d},
bSQ:function bSQ(d){this.a=d},
bSm:function bSm(){},
bSn:function bSn(d){this.a=d},
bSl:function bSl(d,e,f){this.a=d
this.b=e
this.c=f},
bSj:function bSj(d){this.a=d},
bSk:function bSk(d){this.a=d},
bSc:function bSc(){},
bSd:function bSd(){},
bSe:function bSe(){},
bSf:function bSf(d,e,f){this.a=d
this.b=e
this.c=f},
bSg:function bSg(d,e,f){this.a=d
this.b=e
this.c=f},
bSO:function bSO(){},
bSP:function bSP(d){this.a=d},
bSH:function bSH(d,e,f){this.a=d
this.b=e
this.c=f},
bSG:function bSG(d,e,f){this.a=d
this.b=e
this.c=f},
bSI:function bSI(d,e,f){this.a=d
this.b=e
this.c=f},
bSF:function bSF(d,e,f){this.a=d
this.b=e
this.c=f},
bSJ:function bSJ(d,e,f){this.a=d
this.b=e
this.c=f},
bSE:function bSE(d,e,f){this.a=d
this.b=e
this.c=f},
bSK:function bSK(d,e,f){this.a=d
this.b=e
this.c=f},
bSD:function bSD(d,e,f){this.a=d
this.b=e
this.c=f},
bSL:function bSL(d,e,f){this.a=d
this.b=e
this.c=f},
bSC:function bSC(d,e,f){this.a=d
this.b=e
this.c=f},
bSM:function bSM(){},
bSN:function bSN(d){this.a=d},
bSx:function bSx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bSw:function bSw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bSy:function bSy(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bSv:function bSv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bSz:function bSz(d,e,f){this.a=d
this.b=e
this.c=f},
bSu:function bSu(d,e,f){this.a=d
this.b=e
this.c=f},
bSA:function bSA(){},
bSB:function bSB(d){this.a=d},
bT8:function bT8(){},
bT7:function bT7(d,e,f){this.a=d
this.b=e
this.c=f},
bT9:function bT9(){},
bTa:function bTa(){},
bSh:function bSh(d){this.a=d},
bSi:function bSi(d){this.a=d},
bSS:function bSS(){},
bST:function bST(){},
bSU:function bSU(){},
bSV:function bSV(){},
bTe:function bTe(){},
bTf:function bTf(){},
bTc:function bTc(){},
bTd:function bTd(){},
bSY:function bSY(){},
bT2:function bT2(d){this.a=d},
bT3:function bT3(d){this.a=d},
bT4:function bT4(d){this.a=d},
bT5:function bT5(d){this.a=d},
bSZ:function bSZ(d){this.a=d},
bT6:function bT6(){},
bT_:function bT_(d){this.a=d},
bT0:function bT0(){},
bT1:function bT1(d){this.a=d},
bSo:function bSo(){},
bSp:function bSp(){},
bSq:function bSq(d,e,f){this.a=d
this.b=e
this.c=f},
bSr:function bSr(d){this.a=d},
bSs:function bSs(d){this.a=d},
bSt:function bSt(d){this.a=d},
bTb:function bTb(d,e){this.a=d
this.b=e},
euM(d,e,f){var w,v,u,t,s,r=J.v(e,"_dedupe"),q=r==null?null:J.a_(r)
if(q==null)q=""
r=A.a([],x.t)
for(w=d.length,v=q.length!==0,u=0;u<d.length;d.length===w||(0,A.J)(d),++u){t=d[u]
if(v){s=J.v(t,"_dedupe")
s=(s==null?null:J.a_(s))!==q}else s=!0
if(s)r.push(t)}r.push(e)
w=r.length
if(w>f)C.c.xm(r,0,w-f)
return r},
ea3(d){var w,v,u,t,s,r,q,p,o=A.a([],x.t)
for(u=d.length,t=x.f,s=x.N,r=x.z,q=0;q<d.length;d.length===u||(0,A.J)(d),++q){w=d[q]
try{v=C.R.bw(0,w,null)
if(t.b(v))J.be(o,A.bV(v,s,r))}catch(p){}}return o},
av0(d,e){var w=0,v=A.m(x.H),u,t,s,r,q,p,o,n
var $async$av0=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.bj(),$async$av0)
case 2:r=g
q=U.a5w()
w=3
return A.b(E.qK(r,d,q),$async$av0)
case 3:p=g
o=r.fj(p)
n=B.ea3(o==null?C.t:o)
o=A.ca(e,x.N,x.z)
if(q!=null)o.n(0,"user_id",q)
u=B.euM(n,o,500)
o=A.a([],x.s)
for(t=u.length,s=0;s<u.length;u.length===t||(0,A.J)(u),++s)o.push(C.R.bo(u[s],null))
w=4
return A.b(r.aW("StringList",p,o),$async$av0)
case 4:return A.k(null,v)}})
return A.l($async$av0,v)},
Nx(d,e,f){return B.f3n(d,e,f)},
f3n(a3,a4,a5){var w=0,v=A.m(x.k),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$Nx=A.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.bj(),$async$Nx)
case 3:e=a7
w=4
return A.b(E.qK(e,a3,a5),$async$Nx)
case 4:d=a7
a0=e.fj(d)
a1=B.ea3(a0==null?C.t:a0)
if(a1.length===0){u=D.dEs
w=1
break}r=A.a([],x.t)
q=0
p=!1
a0=a1.length,l=x.N,k=x.z,j=0
case 5:if(!(j<a1.length)){w=7
break}o=a1[j]
i=J.v(o,"user_id")
h=i==null?null:J.a_(i)
if(!p)i=h!=null&&h!==a5
else i=!0
if(i){J.be(r,o)
w=6
break}t=9
i=A.uS(null,null,l,k)
i.v(0,o)
n=i
g=n
J.ll(g,"_dedupe")
m=g
w=12
return A.b(a4.$1(m),$async$Nx)
case 12:++q
t=2
w=11
break
case 9:t=8
a2=s.pop()
p=!0
J.be(r,o)
w=11
break
case 8:w=2
break
case 11:case 6:a1.length===a0||(0,A.J)(a1),++j
w=5
break
case 7:w=J.aq(r)===0?13:15
break
case 13:w=16
return A.b(e.H(0,d),$async$Nx)
case 16:w=14
break
case 15:n=A.a([],x.s)
for(a0=r,l=a0.length,j=0;j<a0.length;a0.length===l||(0,A.J)(a0),++j)n.push(C.R.bo(a0[j],null))
w=17
return A.b(e.aW("StringList",d,n),$async$Nx)
case 17:case 14:u=new A.anc(q,J.aq(r))
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Nx,v)},
ecl(d,e,f){var w=A.cs(d,x.N)
w.v(0,e)
return w.cL(f)}},D,E,U,F,G,H,V,W,X
J=c[1]
A=c[0]
C=c[2]
I=c[470]
K=c[597]
L=c[849]
M=c[490]
N=c[445]
O=c[275]
P=c[284]
Q=c[660]
R=c[910]
S=c[633]
T=c[677]
B=a.updateHolder(c[241],B)
D=c[1083]
E=c[280]
U=c[285]
F=c[261]
G=c[263]
H=c[274]
V=c[313]
W=c[622]
X=c[1032]
B.ait.prototype={
J(){return new B.aNo()}}
B.aNo.prototype={
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=B.ecv(i.a.c),f=B.ecv(i.a.d),e=g.length===0?"":C.c.gN(g),d=f.length===0?"":C.c.gN(f),a0=d.length!==0&&d.toLowerCase()!==e.toLowerCase(),a1=e.length===0
if(a1&&!a0&&i.a.w==null)return C.ba
w=x.N
v=A.dZ([e.toLowerCase()],w)
if(a0)v.E(0,d.toLowerCase())
u=A.a([],x.s)
w=A.I(A.bX(g,1,h,A.a3(g).c),w)
C.c.v(w,A.bX(f,1,h,A.a3(f).c))
t=w.length
s=0
for(;s<w.length;w.length===t||(0,A.J)(w),++s){r=w[s]
if(v.k(0,r.toLowerCase()))continue
if(C.c.aN(u,new B.c6b(r)))continue
u.push(r)}q=new B.c6d(i)
w=i.a
v=w.e
t=x.W
w=A.aH(w.x,C.D,0.82)
w.toString
p=A.q(16)
o=A.ah(i.a.x.j(0.55),1)
n=x.p
m=A.a([],n)
if(!a1)m.push(q.$2(i.a.f,e))
if(a0)m.push(q.$2(i.a.r,d))
a1=i.a.w
if(a1!=null)m.push(q.$2(a1.a,a1.b))
a1=u.length
if(a1!==0){l=i.a
k=l.e
j=A.q(8)
a1=i.d?"Mostrar menos":"Ver todos os temas e t\xf3picos (+"+a1+")"
l=A.d(a1,h,h,h,h,h,A.ad(h,h,l.x,h,h,h,h,h,h,h,h,13,h,h,C.q,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)
a1=A.aG(!1,j,!0,new A.B(S.kJ,A.F(A.a([l,C.bC,O.W3(D.bwd,C.ax,I.dS,i.d?0.5:0)],n),C.i,h,C.d,C.F,0,h),h),h,!0,h,h,h,h,new A.z(k+"-expandir",t),h,h,h,h,h,h,new B.c6c(i),h,h,h,h,h,h,h)
if(i.d){l=A.a([],n)
for(k=u.length,s=0;s<u.length;u.length===k||(0,A.J)(u),++s)l.push(new A.B(W.Dz,A.d("\u2022  "+u[s],h,h,h,h,h,X.V0,h,h,h),h))
l=new A.B(K.kH,A.w(l,C.n,h,C.d,C.e,0,C.j),h)}else l=Q.TM
C.c.v(m,A.a([a1,A.DC(C.aQ,l,C.u,C.ax,C.f2,h)],n))}return A.u(h,A.w(m,C.n,h,C.d,C.e,0,C.j),C.h,h,h,new A.r(w,h,o,p,h,h,C.l),h,h,new A.z(v,t),h,D.b6k,h,h,1/0)}}
B.hl.prototype={
gn8(){var w=this
return w.a.length!==0&&w.b.length!==0&&w.c.a>=2&&w.d.length!==0}}
B.nt.prototype={
gXU(){return this.a.length!==0&&this.b.length!==0&&this.c.length!==0}}
B.KT.prototype={
gmz(){var w,v
try{w=$.b4().b
w===$&&A.e()
return w}catch(v){return null}},
qP(d,e){return this.bQE(d,e)},
bQD(d){return this.qP(d,null)},
bQE(d,e){var w=0,v=A.m(x.Q),u,t=this,s
var $async$qP=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:s=t.gmz()
if(s==null)throw A.y(A.aX(y.h))
u=s.h9(d,e,x.z).aH(0,C.ds)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$qP,v)},
Kp(){var w=0,v=A.m(x.a),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Kp=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:t=4
a4=B
w=7
return A.b(r.qP("questoes_areas",A.a6(["_nivel",null,"_cargo_id",null],x.N,x.z)),$async$Kp)
case 7:q=a4.vF(a6)
f=q
f=new A.ab(f,new B.bSW(),A.a3(f).i("ab<1,c>")).bI(0,new B.bSX())
f=A.cs(f,f.$ti.i("L.E"))
e=A.I(f,A.M(f).c)
C.c.el(e)
p=e
if(J.aq(p)!==0){u=p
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
break}i=m.a1("questoes").aB(0,"disciplina").ru("disciplina","is",null)
if(k!=null){f=i
a0=f.eP(f.eQ("disciplina","gt."+k))
i=new A.kq(a0.a,a0.b,A.h3("supabase.postgrest"),f.$ti)}a4=B
w=15
return A.b(J.b8b(i,"disciplina",!0).co(1),$async$Kp)
case 15:h=a4.vF(a6)
if(J.aq(h)===0){w=14
break}f=J.v(J.eH(h),"disciplina")
a1=f==null?null:C.b.p(J.a_(f))
g=a1==null?"":a1
if(J.aq(g)===0||J.D(g,k)){w=14
break}J.be(l,g)
k=g
case 13:++j
w=12
break
case 14:f=l
f=A.I(f,A.M(f).c)
C.c.el(f)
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
return A.l($async$Kp,v)},
bSk(d){var w=J.bK(d,new B.bSR(A.ar(x.N)))
w=A.I(w,w.$ti.i("L.E"))
return w},
bRR(d,e){var w
if(e.length===0)return!0
w=new A.ab(A.a([d.db,d.dx,d.w,d.z,d.Q],x.m),B.avh(),x.C).a5(0," ").toLowerCase()
if(C.b.p(w).length===0)return!0
return C.c.aN(e,new B.bSQ(w))},
aDD(d,e,f){var w=this.bSk(d),v=A.a3(w).i("W<1>"),u=A.I(new A.W(w,new B.bSl(this,new B.bSm(),e),v),v.i("L.E"))
if(e.Q)C.c.lM(u,C.eY)
return f?A.bX(u,0,A.cv(e.y,"count",x.S),A.a3(u).c).bA(0):u},
bup(d,e){return this.aDD(d,e,!0)},
y9(d,e){return this.bhp(d,e)},
bhp(a8,a9){var w=0,v=A.m(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$y9=A.i(function(b0,b1){if(b0===1){s.push(b1)
w=t}for(;;)switch(w){case 0:a3=a9.x
a4=A.hp(a3,A.a3(a3).c)
a3=a9.a
if(a3==="revisar")a4.E(0,"errei")
if(a3==="novas"||a9.as)a4.E(0,"nao_resolvidas")
if(a3==="favoritas")a4.E(0,"favoritas")
if(a4.a===0){u=r.bup(a8,a9)
w=1
break}a6=J
w=3
return A.b(E.nd("questoes_favoritas_v1",null,null),$async$y9)
case 3:i=a6.rW(b1)
a3=x.N
q=A.K(a3,x.y)
p=r.gmz()
h=p
if(h==null)g=null
else{h=h.gaP().e.a
h=h==null?null:h.r
g=h==null?null:h.a}o=g
w=a4.aN(0,new B.bSc())&&p!=null&&o!=null?4:5
break
case 4:t=7
a3=J.bI(a8,new B.bSd(),a3).bI(0,new B.bSe())
a3=A.cs(a3,a3.$ti.i("L.E"))
f=A.I(a3,A.M(a3).c)
n=f
m=A.a([],x.t)
l=0
case 10:if(!(l<J.aq(n))){w=12
break}k=J.b8e(n,l,Math.min(l+200,J.aq(n)))
a6=J
a7=m
w=13
return A.b(A.fW(new B.bSf(p,o,k),null,1000),$async$y9)
case 13:a6.ef(a7,b1)
case 11:l+=200
w=10
break
case 12:for(a3=m,h=a3.length,e=0;e<a3.length;a3.length===h||(0,A.J)(a3),++e){j=a3[e]
d=J.v(j,"questao_id")
d=d==null?null:C.b.p(J.a_(d))
if(d==null)d=""
if(!J.D(J.v(j,"acertou"),!0)){a0=J.v(j,"acertou")
a0=a0==null?null:C.b.p(J.a_(a0))
if(a0==null)a0=""
a0=a0.toLowerCase()==="true"}else a0=!0
J.bp(q,d,a0)}t=2
w=9
break
case 7:t=6
a5=s.pop()
w=9
break
case 6:w=2
break
case 9:case 5:a3=r.aDD(a8,a9,!1)
h=A.a3(a3).i("W<1>")
a2=A.I(new A.W(a3,new B.bSg(a4,i,q),h),h.i("L.E"))
u=A.bX(a2,0,A.cv(a9.y,"count",x.S),A.a3(a2).c).bA(0)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$y9,v)},
Da(){var w=0,v=A.m(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$Da=A.i(function(a8,a9){if(a8===1){s.push(a9)
w=t}for(;;)switch(w){case 0:a4=B
w=3
return A.b(F.HB("questao"),$async$Da)
case 3:a5=a9
a6=J
w=4
return A.b(E.nd("questoes_favoritas_v1",null,null),$async$Da)
case 4:a6=a6.rW(a9)
a7=J
w=5
return A.b(E.nd("questoes_favoritas_excluidas_v1",null,null),$async$Da)
case 5:a0=a4.ecl(a5,a6,a7.rW(a9))
a1=A.I(a0,A.M(a0).c)
a2=r.gmz()
if(a1.length===0||a2==null){u=D.pG
w=1
break}q=A.K(x.N,x.X)
a0=A.a3(a1),j=a0.c,a0=a0.i("iZ<1>"),i=0
case 6:if(!(i<a1.length)){w=8
break}h=new A.iZ(a1,i,null,a0)
h.nh(a1,i,null,j)
p=h.jr(0,100).bA(0)
g=0
case 9:if(!(g<2)){w=11
break}o=D.afN[g]
t=13
h=a2.a1(o).iX(0)
f=h.eP(h.eQ("id","in.("+h.o9(p)+")"))
a4=B
w=16
return A.b(new A.kq(f.a,f.b,A.h3("supabase.postgrest"),h.$ti),$async$Da)
case 16:n=a4.vF(a9)
for(h=n,h=new A.ab(h,B.a5m(),A.a3(h).i("ab<1,hl>")).bI(0,new B.bSO()),f=J.ag(h.a),h=new A.jx(f,h.b);h.t();){m=f.gC(f)
J.rV(q,m.a,new B.bSP(m))}t=2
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
for(j=a1.length,g=0;g<a1.length;a1.length===j||(0,A.J)(a1),++g){d=a1[g]
if(J.v(q,d)!=null){h=J.v(q,d)
h.toString
a0.push(h)}}u=a0
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Da,v)},
bY7(d){var w,v=d.toLowerCase()
switch(v){case"cf88":w=D.cx7
break
case"cf":w=D.cx8
break
default:w=A.a([v],x.s)
break}return w},
a4k(d){return this.bNs(d)},
bNs(b0){var w=0,v=A.m(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$a4k=A.i(function(b1,b2){if(b1===1){s.push(b2)
w=t}for(;;)switch(w){case 0:a8=r.gmz()
if(a8==null)throw A.y(A.aX(y.h))
q=null
p=!1
j=x.X
o=A.K(x.N,j)
i=b0.ay,h=i!=null,g=b0.ch,f=g!=null,e=x.l,d=0
case 3:if(!(d<2)){w=5
break}a0=D.a6W[d]
a1=A.a([],e)
if(a0===C.c.gN(D.a6W))C.c.v(a1,A.a([new B.bSH(a8,a0,b0),new B.bSI(a8,a0,b0)],e))
a1.push(new B.bSJ(a8,a0,b0))
if(f&&g.length!==0)a1.push(new B.bSK(a8,a0,b0))
if(h&&i.length!==0)a1.push(new B.bSL(a8,a0,b0))
a2=a1.length,a3=0
case 6:if(!(a3<a1.length)){w=8
break}n=a1[a3]
t=10
w=13
return A.b(n.$0(),$async$a4k)
case 13:m=b2
p=!0
for(a4=J.bI(m,B.a5m(),j).bI(0,new B.bSM()).gU(0),a5=new A.jx(a4,new B.bSN(b0));a5.t();){l=a4.gC(0)
J.bp(o,l.a,l)}t=2
w=12
break
case 10:t=9
a9=s.pop()
k=A.a2(a9)
q=k
w=12
break
case 9:w=2
break
case 12:case 7:a1.length===a2||(0,A.J)(a1),++a3
w=6
break
case 8:if(p){w=5
break}case 4:++d
w=3
break
case 5:if(!p&&q!=null)throw A.y(q)
j=o
i=A.M(j).i("bs<2>")
a7=A.I(new A.bs(j,i),i.i("L.E"))
if(b0.Q)C.c.lM(a7,C.eY)
u=b0.z?a7:A.bX(a7,0,A.cv(b0.y,"count",x.S),A.a3(a7).c).bA(0)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a4k,v)},
a1F(d){return this.buS(d)},
buS(a8){var w=0,v=A.m(x.w),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$a1F=A.i(function(a9,b0){if(a9===1){s.push(b0)
w=t}for(;;)switch(w){case 0:a6=r.gmz()
if(a6==null)throw A.y(A.aX(y.h))
q=null
p=!1
j=x.G
o=A.K(x.N,j)
i=a8.y,h=x.l,g=0
case 3:if(!(g<3)){w=5
break}f=D.cOV[g]
e=A.a([],h)
i.toString
d=r.bY7(i)
a0=d.length
a1=0
for(;a1<d.length;d.length===a0||(0,A.J)(d),++a1){a2=d[a1]
C.c.v(e,A.a([new B.bSx(a6,f,a2,a8),new B.bSy(a6,f,a2,a8)],h))}e.push(new B.bSz(a6,f,a8))
d=e.length,a1=0
case 6:if(!(a1<e.length)){w=8
break}n=e[a1]
t=10
w=13
return A.b(n.$0(),$async$a1F)
case 13:m=b0
p=!0
for(a0=J.bI(m,B.e1T(),j).bI(0,new B.bSA()).gU(0),a3=new A.jx(a0,new B.bSB(a8));a3.t();){l=a0.gC(0)
J.bp(o,l.a,l)}t=2
w=12
break
case 10:t=9
a7=s.pop()
k=A.a2(a7)
q=k
w=12
break
case 9:w=2
break
case 12:case 7:e.length===d||(0,A.J)(e),++a1
w=6
break
case 8:if(p){w=5
break}case 4:++g
w=3
break
case 5:if(!p&&q!=null)throw A.y(q)
j=o
i=A.M(j).i("bs<2>")
a5=A.I(new A.bs(j,i),i.i("L.E"))
if(a8.w)C.c.lM(a5,C.eY)
u=A.bX(a5,0,A.cv(a8.r,"count",x.S),A.a3(a5).c).bA(0)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a1F,v)},
mZ(d){return this.cf3(d)},
cf3(b2){var w=0,v=A.m(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$mZ=A.i(function(b3,b4){if(b3===1){s.push(b4)
w=t}for(;;)switch(w){case 0:if(b2.ganX()){u=r.a4k(b2)
w=1
break}q=null
p=!1
d=b2.a
w=d==="favoritas"||C.c.k(b2.x,"favoritas")?3:4
break
case 3:w=5
return A.b(r.Da(),$async$mZ)
case 5:a0=b4
w=6
return A.b(r.y9(a0,b2),$async$mZ)
case 6:a1=b4
if(J.c5(a1)){u=a1
w=1
break}if(J.c5(a0)){u=D.pG
w=1
break}case 4:t=8
w=d==="revisar"?11:13
break
case 11:w=14
return A.b(r.qP("questoes_para_revisar",A.a6(["_limit",b2.y],x.N,x.z)),$async$mZ)
case 14:a2=b4
w=12
break
case 13:w=b2.gc_V()?15:17
break
case 15:d=b2.w
if(d.length===0)d=null
a3=b2.c
if(a3.length===0)a3=null
a4=b2.d
if(a4.length===0)a4=null
a5=b2.e
if(J.bE(a5))a5=null
a6=b2.f
if(a6.length===0)a6=null
a7=b2.r
w=18
return A.b(r.qP("questoes_filtrar",A.a6(["_segmentos",d,"_disciplinas",a3,"_materias",a4,"_assuntos",a5,"_anos",a6,"_bancas",a7.length===0?null:a7],x.N,x.z)),$async$mZ)
case 18:d=b4
a2=d
w=16
break
case 17:d=b2.as||d==="novas"
w=19
return A.b(r.qP("questoes_sortear",A.a6(["_nivel",null,"_area",b2.b,"_cargo_id",null,"_limit",b2.y,"_excluir_respondidas",d],x.N,x.z)),$async$mZ)
case 19:d=b4
a2=d
case 16:case 12:o=a2
d=B.vF(o)
d=new A.ab(d,B.a5m(),A.a3(d).i("ab<1,hl>")).bI(0,new B.bT8())
d=A.I(d,d.$ti.i("L.E"))
w=20
return A.b(r.y9(d,b2),$async$mZ)
case 20:n=b4
if(J.c5(n)){u=n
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
k=b2.x.length===0?Math.max(d*4,100):Math.max(d*20,1000)
j=new B.bT7(l,b2,k)
w=27
return A.b(j.$0(),$async$mZ)
case 27:i=b4
p=!0
d=J.bI(i,B.a5m(),x.X).bI(0,new B.bT9())
d=A.I(d,d.$ti.i("L.E"))
w=28
return A.b(r.y9(d,b2),$async$mZ)
case 28:h=b4
if(J.c5(h)){u=h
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
d=A.a6(["tipo","pergunta"],x.N,x.K)
a3=b2.y
w=33
return A.b(G.Nr("aprender_blocos",!1,d,b2.x.length===0?Math.max(a3*4,100):Math.max(a3*20,1000),null,"id,payload,resposta_correta"),$async$mZ)
case 33:f=b4
d=J.bI(f,B.a5m(),x.X).bI(0,new B.bTa())
d=A.I(d,d.$ti.i("L.E"))
w=34
return A.b(r.y9(d,b2),$async$mZ)
case 34:e=b4
if(J.c5(e)){u=e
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
case 32:case 22:if(p){u=D.pG
w=1
break}if(q!=null)throw A.y(q)
u=D.pG
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$mZ,v)},
Dc(d,e,f){return this.buk(d,e,f)},
buk(d,e,f){var w=0,v=A.m(x.H),u
var $async$Dc=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:u=A.ca(e,x.N,x.z)
u.n(0,"_dedupe",f)
w=2
return A.b(B.av0(d,u),$async$Dc)
case 2:return A.k(null,v)}})
return A.l($async$Dc,v)},
I_(d,e){return this.bs4(d,e)},
bs4(d,e){var w=0,v=A.m(x.H)
var $async$I_=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=2
return A.b(B.Nx("questoes_respostas_fila_v1",new B.bSh(d),e),$async$I_)
case 2:w=3
return A.b(B.Nx("flashcards_progresso_fila_v1",new B.bSi(d),e),$async$I_)
case 3:return A.k(null,v)}})
return A.l($async$I_,v)},
xj(d,e,f,g){return this.cfD(d,e,f,g)},
cfD(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$xj=A.i(function(h,a0){if(h===1){s.push(a0)
w=t}for(;;)switch(w){case 0:k=r.gmz()
j=k
if(j==null)o=null
else{j=j.gaP().e.a
o=j==null?null:j.r}q=o
j=A.K(x.N,x.K)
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
return A.b(r.Dc("questoes_respostas_fila_v1",p,"questao:"+n+":"+e+":"+g),$async$xj)
case 5:w=1
break
case 4:t=7
w=10
return A.b(r.I_(k,q.a),$async$xj)
case 10:w=11
return A.b(k.a1("questoes_respostas").eO(0,p),$async$xj)
case 11:j=f?1:0
m=d.e
w=12
return A.b(F.Vz(n,j,"questoes",m==null?"":m,1),$async$xj)
case 12:w=13
return A.b(H.Ab("questoes",n,C.m.ag(g,1000)),$async$xj)
case 13:t=2
w=9
break
case 7:t=6
i=s.pop()
w=14
return A.b(r.Dc("questoes_respostas_fila_v1",p,"questao:"+n+":"+e+":"+g),$async$xj)
case 14:w=9
break
case 6:w=2
break
case 9:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$xj,v)},
Ub(){var w=0,v=A.m(x.a),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Ub=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
f=B
w=7
return A.b(r.bQD("flashcards_resumo_areas"),$async$Ub)
case 7:q=f.vF(e)
k=q
k=new A.ab(k,new B.bSS(),A.a3(k).i("ab<1,c>")).bI(0,new B.bST())
k=A.cs(k,k.$ti.i("L.E"))
j=A.I(k,A.M(k).c)
C.c.el(j)
p=j
if(J.aq(p)!==0){u=p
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
return A.b(m.a1("flashcards_areas").aB(0,"area").co(200),$async$Ub)
case 12:l=f.vF(e)
k=l
k=new A.ab(k,new B.bSU(),A.a3(k).i("ab<1,c>")).bI(0,new B.bSV())
k=A.cs(k,k.$ti.i("L.E"))
k=A.I(k,A.M(k).c)
C.c.el(k)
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
return A.l($async$Ub,v)},
Xv(d){return this.ch0(d)},
ch0(a6){var w=0,v=A.m(x.a),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Xv=A.i(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:t=4
a5=B
w=7
return A.b(r.qP("flashcards_temas",A.a6(["_area",a6],x.N,x.z)),$async$Xv)
case 7:q=a5.vF(a8)
g=q
g=new A.ab(g,new B.bTe(),A.a3(g).i("ab<1,c>")).bI(0,new B.bTf())
g=A.cs(g,g.$ti.i("L.E"))
f=A.I(g,A.M(g).c)
p=f
if(J.aq(p)!==0){u=p
w=1
break}t=2
w=6
break
case 4:t=3
a3=s.pop()
o=A.a2(a3)
n=A.ak(a3)
w=6
break
case 3:w=2
break
case 6:m=r.gmz()
if(m==null){u=C.t
w=1
break}t=9
l=A.ar(x.N)
k=0
case 12:a5=B
w=15
return A.b(m.a1("flashcards_cards").aB(0,"tema").ab("area",a6).uH(0,"id").cO(k,k+999),$async$Xv)
case 15:j=a5.vF(a8)
for(g=j,d=g.length,a0=0;a0<g.length;g.length===d||(0,A.J)(g),++a0){i=g[a0]
a1=J.v(i,"tema")
a2=a1==null?null:C.b.p(J.a_(a1))
h=a2==null?"":a2
if(J.aq(h)!==0)J.be(l,h)}if(J.aq(j)<1000){w=14
break}case 13:k+=1000
w=12
break
case 14:g=l
g=A.I(g,A.M(g).c)
u=g
w=1
break
t=2
w=11
break
case 9:t=8
a4=s.pop()
u=C.t
w=1
break
w=11
break
case 8:w=2
break
case 11:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Xv,v)},
Xw(d){return this.ch1(d)},
ch1(a6){var w=0,v=A.m(x.a),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Xw=A.i(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:t=4
a5=B
w=7
return A.b(r.qP("flashcards_temas_lei",A.a6(["_lei_slug",a6],x.N,x.z)),$async$Xw)
case 7:q=a5.vF(a8)
g=q
g=new A.ab(g,new B.bTc(),A.a3(g).i("ab<1,c>")).bI(0,new B.bTd())
g=A.cs(g,g.$ti.i("L.E"))
f=A.I(g,A.M(g).c)
p=f
if(J.aq(p)!==0){u=p
w=1
break}t=2
w=6
break
case 4:t=3
a3=s.pop()
o=A.a2(a3)
n=A.ak(a3)
w=6
break
case 3:w=2
break
case 6:m=r.gmz()
if(m==null){u=C.t
w=1
break}t=9
l=A.ar(x.N)
k=0
case 12:g=m.a1("flashcards_cards").aB(0,"tema").ab("lei_slug",a6)
d=g.eP(g.eQ("tipo","in.("+g.o9(D.af0)+")"))
a5=B
w=15
return A.b(new A.kq(d.a,d.b,A.h3("supabase.postgrest"),g.$ti).uH(0,"id").cO(k,k+999),$async$Xw)
case 15:j=a5.vF(a8)
for(g=j,d=g.length,a0=0;a0<g.length;g.length===d||(0,A.J)(g),++a0){i=g[a0]
a1=J.v(i,"tema")
a2=a1==null?null:C.b.p(J.a_(a1))
h=a2==null?"":a2
if(J.aq(h)!==0)J.be(l,h)}if(J.aq(j)<1000){w=14
break}case 13:k+=1000
w=12
break
case 14:g=l
g=A.I(g,A.M(g).c)
u=g
w=1
break
t=2
w=11
break
case 9:t=8
a4=s.pop()
u=C.t
w=1
break
w=11
break
case 8:w=2
break
case 11:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Xw,v)},
Ek(d,e,f){return this.c1I(d,e,f)},
c1G(){return this.Ek(null,null,null)},
c1H(d){return this.Ek(null,d,null)},
c1I(c4,c5,c6){var w=0,v=A.m(x.P),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3
var $async$Ek=A.i(function(c7,c8){if(c7===1){s.push(c8)
w=t}for(;;)switch(w){case 0:t=4
f=x.N
e=x.z
w=7
return A.b(r.qP("flashcards_filtro_counts",A.a6(["_segmento",c6,"_area",c4,"_materia",c5],f,e)),$async$Ek)
case 7:q=c8
d=x.f
if(d.b(q))a0=A.bV(q,f,e)
else a0=x.j.b(q)&&J.c5(q)&&d.b(J.eH(q))?A.bV(d.a(J.eH(q)),f,e):C.bN
p=a0
if(J.c5(p)){u=p
w=1
break}t=2
w=6
break
case 4:t=3
c1=s.pop()
o=A.a2(c1)
n=A.ak(c1)
w=6
break
case 3:w=2
break
case 6:m=r.gmz()
if(m==null){u=C.bN
w=1
break}l=A.a([],x.t)
t=9
k=0,f=c4!=null
case 12:if(!(k<1e4)){w=14
break}j=m.a1("flashcards_cards").aB(0,"area,tema,subtema,lei_slug,tipo")
if(f)j=j.ab("area",c4)
e=J.ef2(j,"id").cO(k,k+999).aH(0,C.fg)
c3=B
w=15
return A.b(e,$async$Ek)
case 15:i=c3.vF(c8)
J.ef(l,i)
if(J.aq(i)<1000){w=14
break}case 13:k+=1000
w=12
break
case 14:t=2
w=11
break
case 9:t=8
c2=s.pop()
h=A.a2(c2)
g=A.ak(c2)
u=C.bN
w=1
break
w=11
break
case 8:w=2
break
case 11:a2=new B.bSY()
f=x.N
e=x.S
a3=A.a6(["materias",0,"lei_artigo",0],f,e)
a4=A.K(f,e)
a5=A.K(f,e)
a6=A.K(f,e)
for(e=l,d=e.length,a7=c5!=null,a8=c4!=null,a9=0,b0=0;b0<e.length;e.length===d||(0,A.J)(e),++b0){b1=e[b0]
b2=J.R(b1)
b3=b2.h(b1,"area")
b4=b3==null?null:C.b.p(J.a_(b3))
if(b4==null)b4=""
b3=b2.h(b1,"tema")
b5=b3==null?null:C.b.p(J.a_(b3))
if(b5==null)b5=""
b3=b2.h(b1,"subtema")
b6=b3==null?null:C.b.p(J.a_(b3))
if(b6==null)b6=""
b7=a2.$2(b1,c6)
b8=!a8||b4===c4
b9=!a7||b5===c5
if(b8&&b9){b2=b2.h(b1,"lei_slug")
b2=b2==null?null:C.b.p(J.a_(b2))
c0=(b2==null?"":b2).length!==0?"lei_artigo":"materias"
b2=a3.h(0,c0)
b2.toString
a3.n(0,c0,b2+1)}if(b7&&b9&&b4.length!==0){b2=a4.h(0,b4)
a4.n(0,b4,(b2==null?0:b2)+1)}if(b7&&b8&&b5.length!==0){b2=a5.h(0,b5)
a5.n(0,b5,(b2==null?0:b2)+1)}if(b7&&b8&&b9&&b6.length!==0){b2=a6.h(0,b6)
a6.n(0,b6,(b2==null?0:b2)+1)}if(b7&&b8&&b9)++a9}u=A.a6(["total",a9,"segmentos",a3,"areas",a4,"materias",a5,"assuntos",a6],f,x.z)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Ek,v)},
F1(d){return this.c6W(d)},
c6W(c1){var w=0,v=A.m(x.w),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
var $async$F1=A.i(function(c2,c3){if(c2===1){s.push(c3)
w=t}for(;;)switch(w){case 0:if(c1.ganX()){u=r.a1F(c1)
w=1
break}q=null
p=!1
o=new B.bT2(c1)
t=4
if(c1.y!=null){a1=A.aX("sessao por lei direta")
throw A.y(a1)}a1=c1.c
a1=a1==null?null:A.a([a1],x.m)
a2=c1.guV().length===0?null:c1.guV()
a3=c1.r
a4=c1.x
if(a4.length===0)a4=null
w=7
return A.b(r.qP("flashcards_sessao",A.a6(["_areas",a1,"_temas",a2,"_modo",c1.a,"_deck_id",null,"_limit",a3,"_tipos",a4],x.N,x.z)),$async$F1)
case 7:n=c3
a4=B.vF(n)
a4=new A.ab(a4,B.e1T(),A.a3(a4).i("ab<1,nt>")).bI(0,new B.bSZ(o))
a5=A.I(a4,a4.$ti.i("L.E"))
m=a5
if(c1.w)J.b8d(m,C.eY)
if(J.aq(m)!==0){a1=m
a1=A.bX(a1,0,A.cv(a3,"count",x.S),A.a3(a1).c).bA(0)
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
case 8:j=new B.bT6()
a1=c1.w,a2=c1.a,a3=c1.r,a4=a3*10,a7=c1.b,a8=a7==="materias",a7=a7==="lei_artigo",a9=c1.f,b0=c1.c,b1=b0!=null,b2=c1.y,b3=b2!=null,b4=0
case 10:if(!(b4<3)){w=12
break}i=D.cK5[b4]
t=14
h=k.a1("flashcards_cards").aB(0,i)
if(b3)h=h.ab("lei_slug",b2)
if(b1){b5=h
b6=b5.eP(b5.eQ("area","ilike."+("%"+A.n(j.$1(b0))+"%")))
h=new A.kq(b6.a,b6.b,A.h3("supabase.postgrest"),b5.$ti)}if(c1.guV().length===1)h=h.ab("tema",C.c.gN(c1.guV()))
else if(c1.guV().length>1){b5=h
b6=b5.eP(b5.eQ("tema","in.("+b5.o9(c1.guV())+")"))
h=new A.kq(b6.a,b6.b,A.h3("supabase.postgrest"),b5.$ti)}if(a9.length!==0){b5=h
b6=b5.eP(b5.eQ("subtema","in.("+b5.o9(a9)+")"))
h=new A.kq(b6.a,b6.b,A.h3("supabase.postgrest"),b5.$ti)}if(a7)h=h.ru("lei_slug","is",null)
else if(a8){b5=h
b6=b5.eP(b5.eQ("lei_slug","is.null"))
h=new A.kq(b6.a,b6.b,A.h3("supabase.postgrest"),b5.$ti)}b5=h.co(Math.max(a4,500))
c0=B
w=17
return A.b(b5,$async$F1)
case 17:g=c0.vF(c3)
p=!0
b5=g
b5=new A.ab(b5,B.e1T(),A.a3(b5).i("ab<1,nt>")).bI(0,new B.bT_(o))
m=A.I(b5,b5.$ti.i("L.E"))
f=m
w=18
return A.b(r.a1z(k,f,a2),$async$F1)
case 18:f=c3
if(a1){b5=f
J.b8d(b5,C.eY)}if(J.c5(f)){b5=J.qN(f,a3).bA(0)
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
return A.b(G.Nr("aprender_blocos",!1,A.a6(["tipo","flashcard"],x.N,x.K),Math.max(a3*3,100),null,"id,payload"),$async$F1)
case 23:d=c3
a2=J.bI(d,B.e1T(),x.G).bI(0,new B.bT0())
m=A.I(a2,a2.$ti.i("L.E"))
a0=m
if(b1){a2=a0
a4=A.a3(a2).i("W<1>")
m=A.I(new A.W(a2,new B.bT1(c1),a4),a4.i("L.E"))
a0=m}a2=a0
a4=A.a3(a2).i("W<1>")
m=A.I(new A.W(a2,o,a4),a4.i("L.E"))
a0=m
if(a1){a1=a0
J.b8d(a1,C.eY)}if(J.aq(a0)!==0){a1=a0
a1=A.bX(a1,0,A.cv(a3,"count",x.S),A.a3(a1).c).bA(0)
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
case 22:case 9:if(p){u=D.G0
w=1
break}if(q!=null)throw A.y(q)
u=D.G0
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$F1,v)},
a1z(d,e,f){return this.buq(d,e,f)},
buq(a7,a8,a9){var w=0,v=A.m(x.w),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$a1z=A.i(function(b0,b1){if(b0===1){s.push(b1)
w=t}for(;;)switch(w){case 0:if(a8.length===0||!D.dSf.k(0,a9)){u=a8
w=1
break}g=a7.gaP().e.a
r=g==null?null:g.r
if(r==null){u=a8
w=1
break}t=4
g=A.a3(a8)
f=new A.ab(a8,new B.bSo(),g.i("ab<1,c>")).bI(0,new B.bSp())
f=A.cs(f,f.$ti.i("L.E"))
e=A.I(f,A.M(f).c)
q=e
p=A.a([],x.t)
o=0
case 7:if(!(o<J.aq(q))){w=9
break}n=J.b8e(q,o,Math.min(o+200,J.aq(q)))
a5=J
a6=p
w=10
return A.b(A.fW(new B.bSq(a7,r,n),null,1000),$async$a1z)
case 10:a5.ef(a6,b1)
case 8:o+=200
w=7
break
case 9:f=x.N
m=A.K(f,f)
for(f=p,d=f.length,a0=0;a0<f.length;f.length===d||(0,A.J)(f),++a0){l=f[a0]
a1=J.v(l,"card_id")
a1=a1==null?null:C.b.p(J.a_(a1))
if(a1==null)a1=""
a2=J.v(l,"status")
a2=a2==null?null:C.b.p(J.a_(a2))
if(a2==null)a2=""
J.bp(m,a1,a2)}k=m
j=null
m=g.i("W<1>")
g=m.i("L.E")
switch(a9){case"revisar":m=A.I(new A.W(a8,new B.bSr(k),m),g)
j=m
break
case"compreendidos":m=A.I(new A.W(a8,new B.bSs(k),m),g)
j=m
break
default:m=A.I(new A.W(a8,new B.bSt(k),m),g)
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
return A.l($async$a1z,v)},
Ob(d,e){return this.bfx(d,e)},
bfx(d,e){var w=0,v=A.m(x.P),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Ob=A.i(function(a0,a1){if(a0===1)return A.j(a1,v)
for(;;)switch(w){case 0:w=3
return A.b(A.bj(),$async$Ob)
case 3:j=a1
i=x.N
h=x.z
g=A.K(i,h)
try{t=A.bh(J.v(j.a,"flashcards_revisao_espacada_v1"))
if(t!=null)g=A.bV(x.f.a(C.R.bw(0,t,null)),i,h)}catch(f){s=A.a2(f)
r=A.ak(f)}p=d.a
o=x.f
n=o.b(J.v(g,p))?A.bV(o.a(J.v(g,p)),i,h):C.bN
h=e==="compreendido"
if(h){o=n.h(0,"repeticoes")
o=typeof o=="number"?C.k.aa(o):A.b8(B.cC(o),null)
m=(o==null?0:o)+1}else m=0
l=h?D.cmF[Math.min(m-1,5)]:1
k=A.a6(["intervalo_dias",l,"repeticoes",m,"proxima_revisao_em",new A.aL(Date.now(),0,!1).d5().eK(A.cH(l,0,0,0,0).a).cc()],i,x.K)
J.bp(g,p,k)
w=4
return A.b(j.aW("String","flashcards_revisao_espacada_v1",C.R.bo(g,null)),$async$Ob)
case 4:u=k
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Ob,v)},
rG(d,e){return this.cfC(d,e)},
cfC(d,a0){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$rG=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:h=r.gmz()
g=h
if(g==null)m=null
else{g=g.gaP().e.a
m=g==null?null:g.r}q=m
g=x.N
l=A.K(g,x.T)
k=d.a
l.n(0,"card_id",k)
j=d.d
l.n(0,"area",j)
l.n(0,"tema",d.e)
l.n(0,"status",a0)
l.n(0,"ultima_resposta_em",new A.aL(Date.now(),0,!1).d5().cc())
if(q!=null)l.n(0,"user_id",q.a)
p=l
w=h==null||q==null?3:4
break
case 3:w=5
return A.b(r.Dc("flashcards_progresso_fila_v1",p,"flashcard:"+k),$async$rG)
case 5:w=1
break
case 4:w=6
return A.b(r.Ob(d,a0),$async$rG)
case 6:o=a2
t=8
w=11
return A.b(r.I_(h,q.a),$async$rG)
case 11:t=13
l=h.a1("flashcards_progresso")
n=A.ca(p,g,x.z)
J.ef(n,o)
w=16
return A.b(l.hD(n,"user_id,card_id"),$async$rG)
case 16:t=8
w=15
break
case 13:t=12
f=s.pop()
w=17
return A.b(h.a1("flashcards_progresso").hD(p,"user_id,card_id"),$async$rG)
case 17:w=15
break
case 12:w=8
break
case 15:n=a0==="compreendido"?1:0
w=18
return A.b(F.Vz(k,n,"flashcards",j==null?"":j,1),$async$rG)
case 18:w=19
return A.b(H.Ab("flashcards",k,0),$async$rG)
case 19:t=2
w=10
break
case 8:t=7
e=s.pop()
w=20
return A.b(r.Dc("flashcards_progresso_fila_v1",p,"flashcard:"+k),$async$rG)
case 20:w=10
break
case 7:w=2
break
case 10:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$rG,v)},
B9(d,e,f,g){return this.b1d(d,e,f,g)},
b1c(d,e){return this.B9(d,e,"#8B5CF6","Caderno personalizado")},
b1d(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$B9=A.i(function(h,a0){if(h===1){s.push(a0)
w=t}for(;;)switch(w){case 0:w=3
return A.b(A.bj(),$async$B9)
case 3:k=a0
j=k.fj("questoes_cadernos_locais_v1")
if(j==null)j=A.a([],x.s)
o=C.c.aN(j,new B.bTb(d,C.R.bo(e.aJ(),null)))
w=!o?4:5
break
case 4:C.c.E(j,C.R.bo(A.a6(["id","local-"+Date.now(),"nome",C.b.p(d),"descricao",g,"cor",f,"filtros",e.aJ(),"created_at",new A.aL(Date.now(),0,!1).d5().cc()],x.N,x.K),null))
w=6
return A.b(k.aW("StringList","questoes_cadernos_locais_v1",j),$async$B9)
case 6:case 5:q=r.gmz()
n=q
if(n==null)m=null
else{n=n.gaP().e.a
m=n==null?null:n.r}p=m
if(q==null||p==null||o){w=1
break}t=8
w=11
return A.b(q.a1("questoes_cadernos").eO(0,A.a6(["user_id",p.a,"nome",C.b.p(d),"descricao",g,"cor",f,"icone","notebook","filtros",e.aJ(),"total_estimado",e.y],x.N,x.K)),$async$B9)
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
return A.l($async$B9,v)}}
var z=a.updateTypes(["C(nt)","C(hl)","a9<U<c,@>>({area:c?,materia:c?,segmento:c?})","c(hl)","hl()","c(nt)","c(T?)","hl(U<c,@>)","nt(U<c,@>)"])
B.c6b.prototype={
$1(d){return d.toLowerCase()===this.a.toLowerCase()},
$S:1}
B.c6d.prototype={
$2(d,e){var w=null
return new A.B(R.MX,new P.jI(A.yZ(C.c6,w,w,w,C.en,w,w,!0,w,A.bB(A.a([A.bB(w,w,w,w,w,w,w,w,w,A.ad(w,w,this.a.a.x,w,w,w,w,w,w,w,w,11,w,w,C.q,w,w,!0,w,1.2,w,w,w,w,w,w),d+"  "),A.bB(w,w,w,w,w,w,w,w,w,M.e9,e)],x.R),w,w,w,w,w,w,w,w,D.e8n,w),C.ah,w,w,C.aM,C.bE),w),w)},
$S:1643}
B.c6c.prototype={
$0(){var w=this.a
return w.l(new B.c6a(w))},
$S:0}
B.c6a.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0}
B.dQE.prototype={
$1(d){return A.bV(d,x.N,x.z)},
$S:45}
B.e2O.prototype={
$1(d){return C.c.aN(d,C.b.ge_(this.a))},
$S:153}
B.bF8.prototype={
$2(d,e){if(B.cC(e).length!==0)this.a.n(0,B.cC(d).toLowerCase()[0],B.cC(e))},
$S:206}
B.bmY.prototype={
$2(d,e){var w,v=this.a,u=J.R(v),t=u.h(v,d)
if(t==null)v=e==null?null:u.h(v,e)
else v=t
if(v==null)v=this.b.h(0,d)
if(v==null)v=e==null?null:this.b.h(0,e)
w=B.cC(v)
return w.length===0?null:w},
$1(d){return this.$2(d,null)},
$S:1644}
B.bSW.prototype={
$1(d){var w=J.R(d),v=w.h(d,"area")
return B.cC(v==null?w.h(d,"disciplina"):v)},
$S:77}
B.bSX.prototype={
$1(d){return d.length!==0},
$S:1}
B.bSR.prototype={
$1(d){var w=d.a
return w.length===0||this.a.E(0,w)},
$S:z+1}
B.bSQ.prototype={
$1(d){return B.ecV(this.a,d)},
$S:1}
B.bSm.prototype={
$2(d,e){return d.length===0||C.c.aN(d,new B.bSn(e))},
$S:1645}
B.bSn.prototype={
$1(d){return C.b.k(B.cC(this.a).toLowerCase(),d.toLowerCase())},
$S:1}
B.bSl.prototype={
$1(d){var w,v,u=this.b,t=this.c,s=d.e,r=!1
if(u.$2(t.c,s)){w=t.d
if(w.length===0||C.c.aN(w,new B.bSj(d))){w=t.e
v=J.R(w)
if(v.gae(w)||v.aN(w,new B.bSk(d)))if(u.$2(t.r,d.y)){u=t.f
if(u.length===0||C.c.k(u,d.x))if(this.a.bRR(d,t.w)){u=t.b
u=u==null||C.b.k(B.cC(s).toLowerCase(),u.toLowerCase())}else u=r
else u=r}else u=r
else u=r}else u=r}else u=r
return u},
$S:z+1}
B.bSj.prototype={
$1(d){return B.cC(this.a.r).toLowerCase()===d.toLowerCase()},
$S:1}
B.bSk.prototype={
$1(d){return B.cC(this.a.f).toLowerCase()===d.toLowerCase()},
$S:1}
B.bSc.prototype={
$1(d){return D.dRO.k(0,d)},
$S:1}
B.bSd.prototype={
$1(d){return d.a},
$S:z+3}
B.bSe.prototype={
$1(d){return d.length!==0},
$S:1}
B.bSf.prototype={
$2(d,e){var w="questao_id"
return this.a.a1("questoes_respostas").aB(0,"questao_id,acertou").ab("user_id",this.b).i0(w,this.c).bi(0,w,!0).cO(d,e)},
$S:28}
B.bSg.prototype={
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
B.bSO.prototype={
$1(d){return d.gn8()},
$S:z+1}
B.bSP.prototype={
$0(){return this.a},
$S:z+4}
B.bSH.prototype={
$0(){return A.fW(new B.bSG(this.a,this.b,this.c),null,1000)},
$S:61}
B.bSG.prototype={
$2(d,e){var w=this.a.a1("questoes").aB(0,this.b),v=this.c,u=v.at
u.toString
u=w.ab("lei_slug",u)
v=v.ax
v.toString
return u.ab("artigo_numero",v).bi(0,"id",!0).cO(d,e)},
$S:28}
B.bSI.prototype={
$0(){return A.fW(new B.bSF(this.a,this.b,this.c),null,1000)},
$S:61}
B.bSF.prototype={
$2(d,e){var w=this.a.a1("questoes").aB(0,this.b),v=this.c,u=v.at
u.toString
return w.ab("lei_slug",u).ab("artigo_numero",A.n(v.ax)).bi(0,"id",!0).cO(d,e)},
$S:28}
B.bSJ.prototype={
$0(){return A.fW(new B.bSE(this.a,this.b,this.c),null,1000)},
$S:61}
B.bSE.prototype={
$2(d,e){var w=this.a.a1("questoes").aB(0,this.b)
return A.jK(w.eP(w.eQ("base_legal","ilike."+("%art%"+A.n(this.c.ax)+"%"))),w.$ti.c).bi(0,"id",!0).cO(d,e)},
$S:28}
B.bSK.prototype={
$0(){return A.fW(new B.bSD(this.a,this.b,this.c),null,1000)},
$S:61}
B.bSD.prototype={
$2(d,e){var w=this.a.a1("questoes").aB(0,this.b),v=this.c
w=A.jK(w.eP(w.eQ("disciplina","ilike."+("%"+A.n(v.ch)+"%"))),w.$ti.c)
return A.jK(w.eP(w.eQ("base_legal","ilike."+("%art%"+A.n(v.ax)+"%"))),w.$ti.c).bi(0,"id",!0).cO(d,e)},
$S:28}
B.bSL.prototype={
$0(){return A.fW(new B.bSC(this.a,this.b,this.c),null,1000)},
$S:61}
B.bSC.prototype={
$2(d,e){var w="base_legal",v=this.a.a1("questoes").aB(0,this.b),u=this.c
v=A.jK(v.eP(v.eQ(w,"ilike."+("%"+A.n(u.ay)+"%"))),v.$ti.c)
return A.jK(v.eP(v.eQ(w,"ilike."+("%art%"+A.n(u.ax)+"%"))),v.$ti.c).bi(0,"id",!0).cO(d,e)},
$S:28}
B.bSM.prototype={
$1(d){return d.gn8()},
$S:z+1}
B.bSN.prototype={
$1(d){var w,v=this.a,u=v.at
u.toString
w=v.ax
w.toString
return B.f7Q(d,w,v.ay,u,v.ch)},
$S:z+1}
B.bSx.prototype={
$0(){var w=this
return A.fW(new B.bSw(w.a,w.b,w.c,w.d),null,1000)},
$S:61}
B.bSw.prototype={
$2(d,e){var w=this,v=w.a.a1("flashcards_cards").aB(0,w.b).ab("lei_slug",w.c),u=w.d.z
u.toString
return v.ab("artigo_numero",u).bi(0,"id",!0).cO(d,e)},
$S:28}
B.bSy.prototype={
$0(){var w=this
return A.fW(new B.bSv(w.a,w.b,w.c,w.d),null,1000)},
$S:61}
B.bSv.prototype={
$2(d,e){var w=this
return w.a.a1("flashcards_cards").aB(0,w.b).ab("lei_slug",w.c).ab("artigo_numero",A.n(w.d.z)).bi(0,"id",!0).cO(d,e)},
$S:28}
B.bSz.prototype={
$0(){return A.fW(new B.bSu(this.a,this.b,this.c),null,1000)},
$S:61}
B.bSu.prototype={
$2(d,e){var w="base_legal",v=this.a.a1("flashcards_cards").aB(0,this.b),u=this.c,t=A.jK(v.eP(v.eQ(w,"ilike."+("%art%"+A.n(u.z)+"%"))),v.$ti.c)
v=u.Q
return(v!=null&&v.length!==0?A.jK(t.eP(t.eQ(w,"ilike."+("%"+v+"%"))),t.$ti.c):t).bi(0,"id",!0).cO(d,e)},
$S:28}
B.bSA.prototype={
$1(d){return d.gXU()},
$S:z+0}
B.bSB.prototype={
$1(d){var w,v=this.a,u=v.y
u.toString
w=v.z
w.toString
return B.f3Y(d,w,v.Q,u)},
$S:z+0}
B.bT8.prototype={
$1(d){return d.gn8()},
$S:z+1}
B.bT7.prototype={
$0(){var w=0,v=A.m(x.D),u,t=this,s,r,q,p,o
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=t.a.a1("questoes").aB(0,y.d)
q=t.b
p=q.b
if(p!=null){s=r
r=A.jK(s.eP(s.eQ("disciplina","ilike."+("%"+p+"%"))),s.$ti.c)}p=q.c
s=p.length
if(s===1){s=r
r=A.jK(s.eP(s.eQ("disciplina","ilike."+("%"+C.c.gN(p)+"%"))),s.$ti.c)}else if(s>1)r=r.i0("disciplina",p)
p=q.d
if(p.length!==0)r=r.i0("tema_central",p)
p=q.e
if(J.c5(p))r=r.i0("assunto",p)
p=q.r
s=p.length
if(s===1){s=r
r=A.jK(s.eP(s.eQ("banca","ilike."+("%"+C.c.gN(p)+"%"))),s.$ti.c)}else if(s>1)r=r.i0("banca",p)
q=q.f
if(q.length!==0)r=r.i0("ano",q)
q=r.co(t.c)
o=B
w=3
return A.b(q,$async$$0)
case 3:u=o.vF(e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:61}
B.bT9.prototype={
$1(d){return d.gn8()},
$S:z+1}
B.bTa.prototype={
$1(d){return d.gn8()},
$S:z+1}
B.bSh.prototype={
$1(d){return this.a.a1("questoes_respostas").eO(0,d)},
$S:654}
B.bSi.prototype={
$1(d){return this.a.a1("flashcards_progresso").hD(d,"user_id,card_id")},
$S:654}
B.bSS.prototype={
$1(d){return B.cC(J.v(d,"area"))},
$S:77}
B.bST.prototype={
$1(d){return d.length!==0},
$S:1}
B.bSU.prototype={
$1(d){return B.cC(J.v(d,"area"))},
$S:77}
B.bSV.prototype={
$1(d){return d.length!==0},
$S:1}
B.bTe.prototype={
$1(d){return B.cC(J.v(d,"tema"))},
$S:77}
B.bTf.prototype={
$1(d){return d.length!==0},
$S:1}
B.bTc.prototype={
$1(d){return B.cC(J.v(d,"tema"))},
$S:77}
B.bTd.prototype={
$1(d){return d.length!==0},
$S:1}
B.bSY.prototype={
$2(d,e){var w=B.cC(J.v(d,"lei_slug")).length===0,v=!w
switch(e){case"lei_artigo":w=v
break
case"materias":break
default:w=!0
break}return w},
$S:1647}
B.bT2.prototype={
$1(d){var w,v,u,t,s=B.cC(d.e),r=this.a,q=r.guV().length===0||C.c.aN(r.guV(),new B.bT3(s.toLowerCase()))
s=r.f
w=s.length===0||C.c.aN(s,new B.bT4(d))
switch(r.b){case"lei_artigo":s=B.cC(d.Q).length!==0
break
case"materias":s=B.cC(d.Q).length===0
break
default:s=!0
break}v=r.y
u=v==null||B.cC(d.Q)===v
v=B.cC(d.ay)
r=r.x
t=r.length===0||C.c.aN(r,new B.bT5(v.toLowerCase()))
return q&&w&&s&&t&&u},
$S:z+0}
B.bT3.prototype={
$1(d){var w=d.toLowerCase(),v=this.a
return C.b.k(v,w)||C.b.k(w,v)},
$S:1}
B.bT4.prototype={
$1(d){return B.cC(this.a.f).toLowerCase()===d.toLowerCase()},
$S:1}
B.bT5.prototype={
$1(d){return C.b.k(this.a,d.toLowerCase())},
$S:1}
B.bSZ.prototype={
$1(d){return d.gXU()&&this.a.$1(d)},
$S:z+0}
B.bT6.prototype={
$1(d){var w=A.a5(d,"\\","\\\\")
w=A.a5(w,"%","\\%")
return A.a5(w,"_","\\_")},
$S:6}
B.bT_.prototype={
$1(d){return d.gXU()&&this.a.$1(d)},
$S:z+0}
B.bT0.prototype={
$1(d){return d.gXU()},
$S:z+0}
B.bT1.prototype={
$1(d){return C.b.k(B.cC(d.d).toLowerCase(),this.a.c.toLowerCase())},
$S:z+0}
B.bSo.prototype={
$1(d){return d.a},
$S:z+5}
B.bSp.prototype={
$1(d){return d.length!==0},
$S:1}
B.bSq.prototype={
$2(d,e){return this.a.a1("flashcards_progresso").aB(0,"card_id,status").ab("user_id",this.b.a).i0("card_id",this.c).bi(0,"card_id",!0).cO(d,e)},
$S:28}
B.bSr.prototype={
$1(d){return this.a.h(0,d.a)==="revisar"},
$S:z+0}
B.bSs.prototype={
$1(d){return this.a.h(0,d.a)==="compreendido"},
$S:z+0}
B.bSt.prototype={
$1(d){return!this.a.W(0,d.a)},
$S:z+0}
B.bTb.prototype={
$1(d){var w,v,u
try{w=A.bV(x.f.a(C.R.bw(0,d,null)),x.N,x.z)
v=B.cC(J.v(w,"nome")).toLowerCase()===C.b.p(this.a).toLowerCase()&&C.R.bo(J.v(w,"filtros"),null)===this.b
return v}catch(u){return!1}},
$S:1};(function installTearOffs(){var w=a._static_1,v=a.installInstanceTearOff
w(B,"avh","cC",6)
w(B,"a5m","eLK",7)
w(B,"e1T","eHD",8)
v(B.KT.prototype,"gc1F",0,0,null,["$3$area$materia$segmento","$0","$1$materia"],["Ek","c1G","c1H"],2,0,0)})();(function inheritance(){var w=a.inherit,v=a.inheritMany
w(B.ait,A.Q)
w(B.aNo,A.Z)
v(A.bA,[B.c6b,B.dQE,B.e2O,B.bmY,B.bSW,B.bSX,B.bSR,B.bSQ,B.bSn,B.bSl,B.bSj,B.bSk,B.bSc,B.bSd,B.bSe,B.bSg,B.bSO,B.bSM,B.bSN,B.bSA,B.bSB,B.bT8,B.bT9,B.bTa,B.bSh,B.bSi,B.bSS,B.bST,B.bSU,B.bSV,B.bTe,B.bTf,B.bTc,B.bTd,B.bT2,B.bT3,B.bT4,B.bT5,B.bSZ,B.bT6,B.bT_,B.bT0,B.bT1,B.bSo,B.bSp,B.bSr,B.bSs,B.bSt,B.bTb])
v(A.cn,[B.c6d,B.bF8,B.bSm,B.bSf,B.bSG,B.bSF,B.bSE,B.bSD,B.bSC,B.bSw,B.bSv,B.bSu,B.bSY,B.bSq])
v(A.c7,[B.c6c,B.c6a,B.bSP,B.bSH,B.bSI,B.bSJ,B.bSK,B.bSL,B.bSx,B.bSy,B.bSz,B.bT7])
v(A.T,[B.hl,B.nt,B.KT])})()
A.bl(b.typeUniverse,JSON.parse('{"ait":{"Q":[],"h":[]},"aNo":{"Z":["ait"]}}'))
var y={h:"Chave publica nao configurada nesta build.",d:"id,cargo,cargo_id,nivel,disciplina,assunto,tema_central,ano,banca,orgao,prova,texto_associado,imagem_url,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,gabarito_comentado,comentario_ia,correct_comment,incorrect_comment,base_legal"}
var x=(function rtii(){var w=A.G
return{M:w("c0<c>"),G:w("nt"),R:w("o<fQ>"),t:w("o<U<c,@>>"),B:w("o<JB>"),O:w("o<hl>"),s:w("o<c>"),p:w("o<h>"),m:w("o<c?>"),l:w("o<a9<N<U<c,@>>>()>"),w:w("N<nt>"),D:w("N<U<c,@>>"),b:w("N<hl>"),a:w("N<c>"),j:w("N<@>"),P:w("U<c,@>"),f:w("U<@,@>"),C:w("ab<c?,c>"),K:w("T"),X:w("hl"),k:w("+enviados,restantes(p,p)"),N:w("c"),W:w("z<c>"),y:w("C"),z:w("@"),S:w("p"),Q:w("T?"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.Cr=new A.E(1,0.7803921568627451,0.7019607843137254,1,C.p)
D.b6k=new A.P(14,11,14,6)
D.bwd=new A.a7(N.pi,18,D.Cr,null,null,null)
D.a6W=w(["id,cargo,cargo_id,nivel,disciplina,assunto,tema_central,ano,banca,orgao,prova,texto_associado,imagem_url,enunciado,alt_a,alt_b,alt_c,alt_d,alt_e,gabarito_oficial,gabarito_comentado,comentario_ia,correct_comment,incorrect_comment,base_legal,lei_slug,artigo_numero,lei_nome",y.d],x.s)
D.cmF=w([1,3,7,15,30,60],A.G("o<p>"))
D.cx7=w(["cf88","cf"],x.s)
D.cx8=w(["cf","cf88"],x.s)
D.G0=w([],A.G("o<nt>"))
D.pG=w([],x.O)
D.af0=w(["lei_seca","sumula"],A.G("o<@>"))
D.cK5=w(["id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug,tipo","id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug","id,area,tema,subtema,pergunta,resposta"],x.s)
D.cOV=w(["id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug,lei_nome,tipo","id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,dica,reforco_conteudo,artigo_numero,lei_slug,lei_nome","id,area,tema,subtema,pergunta,resposta,exemplo,base_legal,artigo_numero"],x.s)
D.afN=w(["questoes","aprender_blocos"],x.s)
D.dfT={cf:0,cf88:1,constituicaofederal:2,codigopenal:3,codigocivil:4}
D.amc=new A.a4(D.dfT,["cf88","cf","cf88","cp","cc"],A.G("a4<c,c>"))
D.dev={cp:0,cf88:1,cf:2,cc:3,cpc:4,cpp:5,clt:6,cdc:7,eca:8,ctn:9}
D.cel=w(["codigo penal","decreto-lei 2.848","decreto lei 2848"],x.s)
D.a8Q=w(["constituicao federal","constituicao de 1988","cf/88","cf 88"],x.s)
D.csx=w(["codigo civil","lei 10.406","lei 10406"],x.s)
D.cyn=w(["codigo de processo civil","lei 13.105","lei 13105"],x.s)
D.cjr=w(["codigo de processo penal","decreto-lei 3.689","decreto lei 3689"],x.s)
D.cjl=w(["consolidacao das leis do trabalho","decreto-lei 5.452"],x.s)
D.cHb=w(["codigo de defesa do consumidor","lei 8.078","lei 8078"],x.s)
D.cps=w(["estatuto da crianca e do adolescente","lei 8.069","lei 8069"],x.s)
D.crx=w(["codigo tributario nacional","lei 5.172","lei 5172"],x.s)
D.d1Q=new A.a4(D.dev,[D.cel,D.a8Q,D.a8Q,D.csx,D.cyn,D.cjr,D.cjl,D.cHb,D.cps,D.crx],A.G("a4<c,N<c>>"))
D.dEs=new A.anc(0,0)
D.dhi={nao_resolvidas:0,resolvidas:1,acertei:2,errei:3}
D.dRO=new A.c0(D.dhi,4,x.M)
D.dfk={revisar:0,compreendidos:1,novos:2,novo:3}
D.dSf=new A.c0(D.dfk,4,x.M)
D.awt=new A.t(!0,null,null,null,null,null,26,C.d5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8n=new A.t(!0,null,null,null,null,null,null,C.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aym=new A.H("Filtro avan\xe7ado",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["IIvevgBhmcKzjXVAlwU5mXqR8QY="]=a.current})($__dart_deferred_initializers__);