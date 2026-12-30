((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,S,G,N,H,T,A4,A5,A6,U,O,A7,V,P,W,I,A8,C={
kf(d){var x=d==null?null:B.b.p(J.a_(d))
return x==null?"":x},
b5q(d){var x
if(typeof d=="number")x=B.k.aa(d)
else{x=A.b8(C.kf(d),null)
if(x==null)x=0}return x},
eIJ(d){var x,w,v,u,t=C.kf(d.h(0,"id")),s=C.kf(d.h(0,"titulo")),r=C.kf(d.h(0,"numero_processo")),q=C.kf(d.h(0,"conteudo")),p=A.a([],y.s),o=y.g.a(d.h(0,"teses"))
o=J.ag(o==null?B.d8:o)
while(o.t()){x=o.gC(o)
w=x==null?null:B.b.p(J.a_(x))
p.push(w==null?"":w)}o=y.U
p=A.I(new A.W(p,new C.bsT(),o),o.i("L.E"))
o=C.kf(d.h(0,"tese"))
w=C.kf(d.h(0,"ementa"))
v=C.kf(d.h(0,"descricao"))
u=C.kf(d.h(0,"situacao"))
C.kf(d.h(0,"data_publicacao"))
return new C.Jq(t,s,r,q,p,o,w,v,u,C.kf(d.h(0,"url_origem")))},
eII(d){var x,w,v,u,t=C.kf(d.h(0,"codigo")),s=C.kf(d.h(0,"label")),r=C.kf(d.h(0,"tribunal")),q=A.a([],y.G),p=y.g.a(d.h(0,"itens"))
p=J.ag(p==null?B.d8:p)
x=y.f
w=y.N
v=y.z
while(p.t()){u=p.gC(p)
if(x.b(u))q.push(C.eIJ(J.cL(u,w,v)))}return new C.wo(t,s,r,q)},
eL1(d){return C.ek4(d)},
ek4(d){var x,w,v,u,t,s=J.R(d),r=C.kf(s.h(d,"id"))
C.kf(s.h(d,"tribunal"))
x=C.kf(s.h(d,"ramo"))
w=C.kf(s.h(d,"assunto"))
v=C.kf(s.h(d,"titulo"))
u=C.kf(s.h(d,"slug"))
t=C.kf(s.h(d,"query_url"))
C.b5q(s.h(d,"ordem"))
return new C.v2(r,x,w,v,u,t)},
ePH(d){var x,w,v,u=J.R(d)
C.kf(u.h(d,"id"))
C.kf(u.h(d,"tribunal"))
x=C.b5q(u.h(d,"edicao"))
w=C.kf(u.h(d,"titulo"))
v=C.kf(u.h(d,"ramo"))
C.kf(u.h(d,"data_publicacao"))
return new C.Gr(x,w,v,C.b5q(u.h(d,"total_teses")))},
ePI(d){var x=J.R(d)
C.kf(x.h(d,"id"))
C.b5q(x.h(d,"edicao"))
return new C.Gs(C.b5q(x.h(d,"numero")),C.kf(x.h(d,"tese")),C.kf(x.h(d,"julgados")))},
euX(d){var x,w,v,u,t,s,r,q
if(d.length===0)return""
if(!B.b.k(d,"_")){x=A.V("[a-z\xe0\xe1\xe2\xe3\xe9\xea\xed\xf3\xf4\xf5\xfa\xe7]",!0,!1,!1,!1)
x=x.b.test(d)}else x=!1
if(x)return d
x=y.s
w=y.U
v=A.I(new A.W(A.a(d.split("_"),x),new C.e0C(),w),w.i("L.E"))
if(v.length===0)return d
u=new C.e0D()
t=new C.e0E()
s=A.a([],x)
for(r=0;r<v.length;++r){q=v[r]
if(u.$1(q)&&r===0)s.push(q)
else if(D.dRR.k(0,q.toLowerCase()))s.push(q.toLowerCase())
else s.push(t.$1(q))}if(u.$1(B.c.gN(s))&&s.length>1)return B.c.gN(s)+", "+A.bX(s,1,null,y.N).a5(0," ")
return B.c.a5(s," ")},
b6e(d,e,f){var x=A.hV(1,B.b.p('"art. '+f+'" '+e),B.aZ,!0)
switch(d){case"stf":return"https://jurisprudencia.stf.jus.br/pages/search?base=acordaos&sinonimo=true&plural=true&page=1&pageSize=10&queryString="+x+"&sort=_score&sortBy=desc"
case"stj":return"https://scon.stj.jus.br/SCON/pesquisar.jsp?b=ACOR&livre="+x
default:return"https://www.jusbrasil.com.br/jurisprudencia/busca?q="+x}},
f0p(d){var x,w,v,u,t,s,r,q=A.K(y.N,y.Q)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.J)(d),++w){v=d[w]
J.be(q.bv(0,v.c,new C.dTQ()),v)}x=q.$ti.i("bz<1>")
u=A.I(new A.bz(q,x),x.i("L.E"))
B.c.el(u)
x=A.a([],y.D)
for(t=u.length,w=0;w<u.length;u.length===t||(0,A.J)(u),++w){s=u[w]
r=q.h(0,s)
r.toString
x.push(new A.X(s,r))}return x},
ewl(d){return B.b.p(A.h6(d,A.V("\\*\\*([^*]+)\\*\\*",!0,!1,!1,!1),new C.e2T(),null))},
ewe(d){var x,w,v,u,t,s,r,q=d.Q
q=q.length!==0?q:d.w
x=B.b.p(q)
q=y.N
w=A.a6(["ementa","","tema","","tese",""],q,q)
if(x.length===0)return w
for(q=A.V("\\*\\*(Ementa|Tema|Tese)\\*\\*\\s*([\\s\\S]*?)(?=\\n\\s*\\*\\*(?:Ementa|Tema|Tese)\\*\\*|$)",!1,!1,!1,!1).hf(0,x),q=new A.nW(q.a,q.b,q.c),v=y.F,u=!1;q.t();u=!0){t=q.d
s=(t==null?v.a(t):t).b
r=s[1].toLowerCase()
s=s[2]
s.toString
w.n(0,r,C.ewl(s))}if(!u)w.n(0,"ementa",C.ewl(x))
return w},
fb0(d){var x,w,v,u,t=null,s=B.b.dv(d,A.V("(\\*\\*[^*]+\\*\\*)",!0,!1,!1,!1)),r=A.a([],y.n)
for(x=s.length,w=0;w<s.length;s.length===x||(0,A.J)(s),++w){v=s[w]
if(B.b.R(v,"**")&&B.b.cT(v,"**")&&v.length>4){u=B.b.Z(v,2,v.length-2)
r.push(new A.bn(u,t,t,B.a3,t,t,t,t,t,t,D.ecI))}else if(v.length!==0)r.push(new A.bn(v,t,t,B.a3,t,t,t,t,t,t,t))}return A.eO(A.bB(r,t,t,t,t,t,t,t,t,t,t),t,t,t,A.ad(t,t,B.f.j(0.9),t,t,t,t,t,t,t,t,12.5,t,t,t,t,1.6,!0,t,t,t,t,t,t,t,t),t)},
f7g(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=new C.e1g(),k=new C.e1h(),j=A.a([new A.X(e,16),D.dAb],y.m)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.J)(d),++w){v=d[w]
u=B.b.p(v.b)
if(u.length===0)continue
j.push(new A.X(v.a.toUpperCase(),11))
for(v=k.$2(u,92),u=v.length,t=0;t<v.length;v.length===u||(0,A.J)(v),++t)j.push(new A.X(v[t],11))
j.push(D.dBz)}s=A.a([],y.E)
for(r=0;x=j.length,r<x;r=q){q=r+46
s.push(B.c.dZ(j,r,q>x?x:q))}if(s.length===0)s.push(D.cB6)
x=y.s
p=A.a([],x)
p.push("<< /Type /Catalog /Pages 2 0 R >>")
x=A.a([],x)
for(r=0;r<s.length;++r)x.push(""+(4+r*2)+" 0 R")
p.push("<< /Type /Pages /Kids ["+B.c.a5(x," ")+"] /Count "+s.length+" >>")
p.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
for(r=0;r<s.length;++r){p.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents "+(5+r*2)+" 0 R >>")
for(x=s[r],v=x.length,w=0,u="BT /F1 11 Tf 48 794 Td 15 TL\n";w<x.length;x.length===v||(0,A.J)(x),++w,u=o){o=x[w]
o=u+("/F1 "+o.b+" Tf ("+A.n(l.$1(o.a))+") Tj T*\n")}x=u+"ET"
n=x.charCodeAt(0)==0?x:x
p.push("<< /Length "+B.fy.bL(n).length+" >>\nstream\n"+n+"\nendstream")}m=A.a([],y._)
for(r=0,x="%PDF-1.4\n";r<p.length;r=q){m.push(B.fy.bL(x.charCodeAt(0)==0?x:x).length)
q=r+1
x+=""+q+" 0 obj\n"+p[r]+"\nendobj\n"}v=B.fy.bL(x.charCodeAt(0)==0?x:x)
u=""+(p.length+1)
x+="xref\n0 "+u+"\n0000000000 65535 f \n"
for(o=m.length,w=0;w<o;++w)x+=B.b.aO(B.m.q(m[w]),10,"0")+" 00000 n \n"
x+="trailer\n<< /Size "+u+" /Root 1 0 R >>\nstartxref\n"+v.length+"\n%%EOF"
return new Uint8Array(A.jc(B.fy.bL(x.charCodeAt(0)==0?x:x)))},
Jq:function Jq(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.z=m},
bsT:function bsT(){},
wo:function wo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aaR:function aaR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
v2:function v2(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i},
a5V:function a5V(d,e,f,g,h,i,j,k,l,m){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m},
Gr:function Gr(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.r=g},
Gs:function Gs(d,e,f){this.c=d
this.d=e
this.e=f},
e0C:function e0C(){},
e0D:function e0D(){},
e0E:function e0E(){},
e0F:function e0F(){},
dTQ:function dTQ(){},
e2T:function e2T(){},
e1g:function e1g(){},
e1h:function e1h(){},
vJ(d){var x=d==null?null:B.b.p(J.a_(d))
return x==null?"":x},
eao(d){var x
if(typeof d=="number")x=B.k.aa(d)
else{x=A.b8(C.vJ(d),null)
if(x==null)x=0}return x},
Nj(d){var x=0,w=A.m(y.H),v,u
var $async$Nj=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=A.jV(d)
if(u==null){x=1
break}x=3
return A.b(A.jf(u,B.ei,null),$async$Nj)
case 3:case 1:return A.k(v,w)}})
return A.l($async$Nj,w)},
aui(d,e){var x=0,w=A.m(y.H)
var $async$aui=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=2
return A.b(A.oc(new A.mS(e)),$async$aui)
case 2:if(d.e!=null)d.a0(y.q).f.aQ(A.cX(null,null,null,null,null,B.u,null,A.d("Copiado",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
return A.k(null,w)}})
return A.l($async$aui,w)},
Hr(d){var x=0,w=A.m(y.I),v,u,t,s,r,q,p,o
var $async$Hr=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:x=3
return A.b(d.aH(0,B.Dd),$async$Hr)
case 3:p=f
o=A.a([],y.Y)
for(u=J.ag(y.j.a(p)),t=y.f,s=y.N,r=y.z;u.t();){q=u.gC(u)
if(t.b(q))o.push(J.cL(q,s,r))}v=o
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$Hr,w)},
dRk(d){var x,w,v,u,t=y.f
if(t.b(d))return J.cL(d,y.N,y.z)
if(typeof d=="string"&&d.length!==0)try{x=B.R.bw(0,d,null)
if(t.b(x)){t=J.cL(x,y.N,y.z)
return t}}catch(u){w=A.a2(u)
v=A.ak(u)}return B.bN},
Vl(d,e,f,g,h,i,j){return C.f1Q(d,e,f,g,h,i,j)},
f1Q(b3,b4,b5,b6,b7,b8,b9){var x=0,w=A.m(y.Z),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2
var $async$Vl=A.i(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:a8=A.kX(b7,0,b7.length,B.aZ,!1)
a9=B.b.p(A.a5(a8,"Art.",""))
a8=y.N
d=A.dZ([b9,b9.toLowerCase()],a8)
a0=b5.length!==0
if(a0)d.E(0,b5)
if(b8.length!==0)d.E(0,b8)
if(a0)d.E(0,"estatuto-"+b5)
if(a0)d.E(0,"lei-"+b5)
if(a0)d.E(0,"codigo-"+b5)
a1=A.I(d,d.$ti.c)
d=$.b4().b
d===$&&A.e()
b2=J
x=3
return A.b(C.Hr(d.a1("jurisprudencia_leis_map").aB(0,"corpus_lei_id, nome_exibicao, ativo").i0("slug_local",a1)),$async$Vl)
case 3:d=b2.ag(c1)
for(;;){if(!d.t()){a2=null
break}a2=d.gC(d)
if(J.D(J.v(a2,"ativo"),!0))break}s=b6.length!==0?b6:b9
r=null
x=a2==null?4:6
break
case 4:r=-1
u=8
q=null
d=$.b4()
a0=d.b
a0===$&&A.e()
x=11
return A.b(C.Hr(a0.a1("vade_mecum_leis").aB(0,"slug, nome, numero_lei, ano_lei").jq("slug.eq."+b9+",tabela_nome.eq."+b9).co(1)),$async$Vl)
case 11:p=c1
if(J.c5(p))q=J.eH(p)
a0=q
if(C.vJ(a0==null?null:J.v(a0,"nome")).length!==0){a0=q
a3=C.vJ(a0==null?null:J.v(a0,"nome"))}else a3=s
o=a3
a0=q
if(C.vJ(a0==null?null:J.v(a0,"numero_lei")).length!==0){a0=q
a4=C.vJ(a0==null?null:J.v(a0,"numero_lei"))}else{a0=A.V("\\d[\\d.]*",!0,!1,!1,!1).bs(b3)
a4=a0==null?null:a0.b[0]}n=a4
d=d.b.ax
d===$&&A.e()
a0=q
a0=a0==null?null:J.v(a0,"ano_lei")
x=12
return A.b(d.ro("corpus927-descobrir",A.a6(["slug_local",b9,"nome",o,"numero_lei",n,"ano_lei",a0,"apply",!0],a8,y.z)).aH(0,B.lm),$async$Vl)
case 12:m=c1
l=C.dRk(m.a)
k=J.v(l,"matched")
if(J.D(J.v(l,"confident"),!0)&&y.f.b(k)){r=C.eao(J.v(k,"corpus_lei_id"))
s=J.aq(o)!==0?o:C.vJ(J.v(k,"nome"))}else s=o
u=2
x=10
break
case 8:u=7
b0=t.pop()
r=-1
x=10
break
case 7:x=2
break
case 10:x=5
break
case 6:d=J.R(a2)
r=C.eao(d.h(a2,"corpus_lei_id"))
if(C.vJ(d.h(a2,"nome_exibicao")).length!==0)s=C.vJ(d.h(a2,"nome_exibicao"))
case 5:j=A.ar(a8)
u=14
d=$.b4().b
d===$&&A.e()
x=17
return A.b(C.Hr(d.a1("jurisprudencia_favoritos").aB(0,"corpus_item_id").ab("slug_local",b9).ab("numero_artigo",a9)),$async$Vl)
case 17:i=c1
h=A.ar(a8)
for(d=J.ag(i);d.t();){g=d.gC(d)
a0=J.v(g,"corpus_item_id")
a0=a0==null?null:B.b.p(J.a_(a0))
if(a0==null)a0=""
J.be(h,a0)}j=h
u=2
x=16
break
case 14:u=13
b1=t.pop()
f=A.a2(b1)
e=A.ak(b1)
x=16
break
case 13:x=2
break
case 16:if(J.D(r,-1)){v=new C.aaR(s,D.QJ,0,!0,j)
x=1
break}h=$.b4().b
h===$&&A.e()
h=h.ax
h===$&&A.e()
b2=C
x=18
return A.b(h.ro("corpus927-fetch",A.a6(["corpus_lei_id",r,"numero_artigo",a9,"force",b4],a8,y.K)).aH(0,Av.a0r),$async$Vl)
case 18:l=b2.dRk(c1.a)
if(C.vJ(l.h(0,"error")).length!==0)throw A.y(A.aX(C.vJ(l.h(0,"error"))))
h=A.a([],y.a)
d=y.g.a(l.h(0,"categorias"))
d=J.ag(d==null?B.d8:d)
a0=y.f
a6=y.z
while(d.t()){a7=d.gC(d)
if(a0.b(a7))h.push(C.eII(J.cL(a7,a8,a6)))}v=new C.aaR(s,h,C.eao(l.h(0,"total_itens")),!1,j)
x=1
break
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Vl,w)},
eaV(d){var x=null,w=d==="STF"?B.bk:B.ao,v=w.j(0.18),u=A.q(6),t=A.ah(w.j(0.45),1)
return A.u(x,A.d(d,x,x,x,x,x,A.ad(x,x,w,x,x,x,x,x,x,x,x,10,x,x,B.T,x,x,!0,x,1,x,x,x,x,x,x),x,x,x),B.h,x,x,new A.r(v,x,t,u,x,x,B.l),x,x,x,x,B.hc,x,x,x)},
eOQ(d,e,f,g,h,i){return new C.Lu(i,g,f,h,e,d,null)},
erI(d,e,f,g,h,i,j,k,l){var x,w,v,u=null,t=A.ae(e,B.by,y.w).w,s=y.p,r=A.a([new A.dV(new C.dRJ(e),"Voltar",u),A.a1(A.w(A.a([A.d(f.toUpperCase(),u,u,u,u,u,A.ad(u,u,B.f.j(0.7),u,u,u,u,u,u,u,u,10,u,u,u,u,u,!0,u,2.4,u,u,u,u,u,u),u,u,u),A.d(l.toUpperCase(),u,u,u,u,u,D.axM,u,u,u)],s),B.i,u,B.d,B.e,0,B.j),1)],s)
if(h!=null){x=i?u:h
w=B.D.j(0.25)
v=i?D.dl1:D.bzR
r.push(A.cb(u,A.u(u,v,B.h,u,u,new A.r(w,u,u,u,u,u,B.af),u,44,u,u,u,u,u,44),B.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,x,u,u,u,u,u,u,u,u,u,u,u,!1,B.at))}else r.push(D.dUI)
r=A.F(r,B.i,u,B.d,B.e,0,u)
x=B.f.j(0.15)
w=A.q(16)
v=A.ah(B.f.j(0.25),1)
w=A.a([A.u(u,A.am(g,B.f,u,u,u,28),B.h,u,u,new A.r(x,u,v,w,u,u,B.l),u,56,u,u,u,u,u,56),B.z,A.d(k,u,u,u,u,u,A7.fF,B.I,u,u)],s)
if(j.length!==0)B.c.v(w,A.a([B.aa,A.d(j,u,u,u,u,u,A.ad(u,u,B.f.j(0.85),u,u,u,u,u,u,u,u,14,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),B.I,u,u)],s))
if(d!=null)B.c.v(w,A.a([B.aR,new A.b6(A1.tW,d,u)],s))
return A.u(u,A.w(A.a([new A.B(new A.P(16,t.r.b+12,16,8),r,u),new A.B(D.a1N,A.w(w,B.i,u,B.d,B.e,0,B.j),u)],s),B.i,u,B.d,B.e,0,B.j),B.h,u,u,D.aJW,u,u,u,u,u,u,u,u)},
ePf(d){return new C.LR(d,null)},
ePA(d){return new C.M5(d,null)},
Lu:function Lu(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
b0T:function b0T(d){var _=this
_.e=_.d=null
_.f=!0
_.r=!1
_.w="todos"
_.x=""
_.y=d
_.c=_.a=null},
deW:function deW(d,e){this.a=d
this.b=e},
deX:function deX(d,e){this.a=d
this.b=e},
deY:function deY(d,e){this.a=d
this.b=e},
dfi:function dfi(d){this.a=d},
dfj:function dfj(){},
deS:function deS(d,e){this.a=d
this.b=e},
deT:function deT(d,e){this.a=d
this.b=e},
deV:function deV(d){this.a=d},
deU:function deU(d){this.a=d},
df9:function df9(d){this.a=d},
df8:function df8(d,e){this.a=d
this.b=e},
dfa:function dfa(d){this.a=d},
dfb:function dfb(){},
dfc:function dfc(d){this.a=d},
dfd:function dfd(){},
dfe:function dfe(){},
dff:function dff(){},
dfh:function dfh(d,e){this.a=d
this.b=e},
dfg:function dfg(d,e){this.a=d
this.b=e},
deZ:function deZ(){},
df_:function df_(){},
df0:function df0(d,e){this.a=d
this.b=e},
df2:function df2(d){this.a=d},
df1:function df1(d){this.a=d},
deQ:function deQ(d,e){this.a=d
this.b=e},
deP:function deP(d,e){this.a=d
this.b=e},
deN:function deN(d){this.a=d},
deO:function deO(d){this.a=d},
deM:function deM(){},
df4:function df4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
df5:function df5(d,e,f){this.a=d
this.b=e
this.c=f},
df6:function df6(d,e,f){this.a=d
this.b=e
this.c=f},
df7:function df7(d,e){this.a=d
this.b=e},
df3:function df3(){},
deR:function deR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Tr:function Tr(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajo:function ajo(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cb6:function cb6(){},
cb3:function cb3(d){this.a=d},
cb4:function cb4(d,e){this.a=d
this.b=e},
cb5:function cb5(d){this.a=d},
cb8:function cb8(d){this.a=d},
cb9:function cb9(d){this.a=d},
cba:function cba(d,e,f){this.a=d
this.b=e
this.c=f},
cb7:function cb7(){},
dRJ:function dRJ(d){this.a=d},
LR:function LR(d,e){this.c=d
this.a=e},
b18:function b18(d){var _=this
_.d=null
_.e=""
_.f=d
_.c=_.a=null},
duC:function duC(d,e){this.a=d
this.b=e},
duD:function duD(d){this.a=d},
duJ:function duJ(d){this.a=d},
duK:function duK(d){this.a=d},
duI:function duI(d,e){this.a=d
this.b=e},
duG:function duG(d,e){this.a=d
this.b=e},
duF:function duF(d,e){this.a=d
this.b=e},
duH:function duH(d,e,f){this.a=d
this.b=e
this.c=f},
duE:function duE(d,e,f){this.a=d
this.b=e
this.c=f},
Si:function Si(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
b17:function b17(){var _=this
_.d=null
_.e=!0
_.f=null
_.r=!1
_.c=_.a=_.w=null},
duv:function duv(d,e){this.a=d
this.b=e},
duw:function duw(d){this.a=d},
dus:function dus(d){this.a=d},
dut:function dut(d,e){this.a=d
this.b=e},
duu:function duu(d){this.a=d},
duB:function duB(d){this.a=d},
dux:function dux(d){this.a=d},
duy:function duy(d){this.a=d},
duz:function duz(d,e,f){this.a=d
this.b=e
this.c=f},
duA:function duA(d){this.a=d},
dur:function dur(d){this.a=d},
Tp:function Tp(d,e){this.c=d
this.a=e},
ajl:function ajl(){this.d=$
this.c=this.a=null},
cap:function cap(d){this.a=d},
caq:function caq(d){this.a=d},
cao:function cao(d,e,f){this.a=d
this.b=e
this.c=f},
can:function can(d,e,f){this.a=d
this.b=e
this.c=f},
cad:function cad(){},
cae:function cae(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
caf:function caf(){},
cag:function cag(d,e,f){this.a=d
this.b=e
this.c=f},
cac:function cac(d,e){this.a=d
this.b=e},
cah:function cah(d,e,f){this.a=d
this.b=e
this.c=f},
cab:function cab(d,e,f){this.a=d
this.b=e
this.c=f},
cai:function cai(){},
caj:function caj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cak:function cak(){},
cal:function cal(){},
cam:function cam(){},
car:function car(d){this.a=d},
cas:function cas(d){this.a=d},
M5:function M5(d,e){this.c=d
this.a=e},
b1p:function b1p(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
dGa:function dGa(d,e){this.a=d
this.b=e},
dGb:function dGb(d){this.a=d},
dGe:function dGe(d){this.a=d},
dGf:function dGf(d){this.a=d},
dGg:function dGg(d){this.a=d},
dGd:function dGd(d,e){this.a=d
this.b=e},
dGc:function dGc(d,e){this.a=d
this.b=e},
dG9:function dG9(d,e){this.a=d
this.b=e},
TN:function TN(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aRG:function aRG(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
ckp:function ckp(d,e){this.a=d
this.b=e},
ckq:function ckq(d){this.a=d},
cks:function cks(d){this.a=d},
ckt:function ckt(d){this.a=d},
cku:function cku(d){this.a=d},
ckr:function ckr(d,e){this.a=d
this.b=e},
aiI:function aiI(d,e,f){this.c=d
this.d=e
this.a=f},
aNQ:function aNQ(){var _=this
_.e=_.d=!1
_.c=_.a=null},
c7q:function c7q(d,e){this.a=d
this.b=e},
c7o:function c7o(d){this.a=d},
c7p:function c7p(d){this.a=d},
c7m:function c7m(d){this.a=d},
c7r:function c7r(d){this.a=d},
c7n:function c7n(d){this.a=d}},D,X,Y,K,Z,F,E,Q,A9,Aa,Ab,L,Ac,Ad,Ae,Af,M,Ag,Ah,A_,R,Ai,Aj,Ak,Al,Am,A0,An,Ao,A1,Ap,A2,Aq,Ar,As,A3,At,Au,Av
J=c[1]
A=c[0]
B=c[2]
S=c[705]
G=c[422]
N=c[433]
H=c[670]
T=c[675]
A4=c[286]
A5=c[778]
A6=c[390]
U=c[608]
O=c[680]
A7=c[441]
V=c[345]
P=c[438]
W=c[851]
I=c[853]
A8=c[616]
C=a.updateHolder(c[9],C)
D=c[842]
X=c[834]
Y=c[843]
K=c[578]
Z=c[854]
F=c[848]
E=c[558]
Q=c[855]
A9=c[849]
Aa=c[107]
Ab=c[812]
L=c[490]
Ac=c[580]
Ad=c[856]
Ae=c[528]
Af=c[857]
M=c[679]
Ag=c[444]
Ah=c[445]
A_=c[803]
R=c[845]
Ai=c[485]
Aj=c[858]
Ak=c[499]
Al=c[859]
Am=c[568]
A0=c[413]
An=c[219]
Ao=c[852]
A1=c[763]
Ap=c[376]
A2=c[268]
Aq=c[844]
Ar=c[847]
As=c[846]
A3=c[434]
At=c[850]
Au=c[424]
Av=c[860]
C.Jq.prototype={
grL(){var x=this.f
if(!(x.length!==0)){x=this.e
x=x.length===0?"":B.c.gN(x)}return x},
gwD(){var x=this.w
if(!(x.length!==0)){x=this.e
x=x.length>1?x[1]:""}return x},
gaq(){return this.b}}
C.wo.prototype={}
C.aaR.prototype={}
C.v2.prototype={
gaq(){return this.e}}
C.a5V.prototype={
gaq(){return this.c}}
C.Gr.prototype={
gaq(){return this.d}}
C.Gs.prototype={}
C.Lu.prototype={
J(){return new C.b0T(A.ar(y.N))}}
C.b0T.prototype={
gvM(){var x,w=this.d
w=w==null?null:w.a
if(w==null){w=this.a
x=w.e
w=x.length!==0?x:w.c}return w},
a2(){this.a7()
this.IH(!1)},
IH(d){return this.blU(d)},
blU(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$IH=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:s.l(new C.deW(s,d))
u=4
p=s.a
o=p.c
n=p.d
m=p.e
l=p.f
k=p.r
x=7
return A.b(C.Vl(p.w,d,k,m,n,l,o),$async$IH)
case 7:j=f
r=j
if(s.c==null){x=1
break}s.l(new C.deX(s,r))
u=2
x=6
break
case 4:u=3
h=t.pop()
q=A.a2(h)
if(s.c==null){x=1
break}s.l(new C.deY(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$IH,w)},
bur(d){var x,w,v=B.b.p(this.x).toLowerCase()
if(v.length===0)return!0
x=!0
if(!B.b.k(d.b.toLowerCase(),v))if(!B.b.k(d.c.toLowerCase(),v)){w=d.d
if(!B.b.k(w.toLowerCase(),v))if(!B.b.k(d.grL().toLowerCase(),v)){x=d.r
x=x.length!==0?x:w
x=B.b.k(x.toLowerCase(),v)}}return x},
gbYu(){var x,w,v,u,t,s=this.d,r=s==null?null:s.b
if(r==null)r=D.QJ
s=A.a([],y.a)
for(x=r.length,w=0;w<r.length;r.length===x||(0,A.J)(r),++w){v=r[w]
u=this.w
if(u==="todos"||u==="favoritos"||v.c===u){u=v.d
t=A.a3(u).i("W<1>")
u=A.I(new A.W(u,new C.dfi(this),t),t.i("L.E"))
s.push(new C.wo(v.a,v.b,v.c,u))}}x=y.M
s=A.I(new A.W(s,new C.dfj(),x),x.i("L.E"))
return s},
gbWo(){var x,w,v,u,t,s=A.K(y.N,y.r),r=this.d
r=r==null?null:r.b
if(r==null)r=D.QJ
x=r.length
w=0
for(;w<r.length;r.length===x||(0,A.J)(r),++w){v=r[w]
u=v.c
t=s.h(0,u)
if(t==null)t=0
s.n(0,u,t+v.d.length)}return s},
Of(d,e){return this.bg7(d,e)},
bg7(d,e){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Of=A.i(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:n=$.b4()
m=n.b
m===$&&A.e()
p=m.gaP().e.a
p=(p==null?null:p.r)==null
if(p){s.c.a0(y.q).f.aQ(A.cX(null,null,null,null,null,B.u,null,A.d("Fa\xe7a login para favoritar",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=1
break}m=m.gaP().e.a
r=(m==null?null:m.r).a
m=e.a
q=A.b8(m,null)
u=4
p=s.y.k(0,m)
n=n.b
x=p?7:9
break
case 7:n=n.a1("jurisprudencia_favoritos").hw(0).ab("user_id",r)
p=q
x=10
return A.b(n.ab("corpus_item_id",p==null?m:p),$async$Of)
case 10:s.l(new C.deS(s,e))
x=8
break
case 9:n=n.a1("jurisprudencia_favoritos")
m=s.a
p=m.c
m=m.d
m=A.kX(m,0,m.length,B.aZ,!1)
x=11
return A.b(n.eO(0,A.a6(["user_id",r,"corpus_item_id",q,"categoria",d.b,"titulo",e.b,"conteudo",e.d,"url_origem",e.z,"slug_local",p,"numero_artigo",B.b.p(A.a5(m,"Art.",""))],y.N,y.X)),$async$Of)
case 11:s.l(new C.deT(s,e))
n=s.c
if(n!=null)n.a0(y.q).f.aQ(A.cX(null,null,null,null,null,B.u,null,A.d("Adicionado aos favoritos",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
case 8:u=2
x=6
break
case 4:u=3
l=t.pop()
n=s.c
if(n!=null)n.a0(y.q).f.aQ(A.cX(null,null,null,null,null,B.u,null,A.d("N\xe3o foi poss\xedvel favoritar agora",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Of,w)},
A(d){var x=null,w=A.ae(d,B.Y,y.w).w.a.a>=1024?56:16,v=this.bkO()
return A.bC(x,B.M,A.w(A.a([v,A.a1(this.f?D.aRC:A.bv(!0,x,A.a([A.aR(new A.b6(Y.oB,this.bE9(),x),x,x,x)],y.p),x,x,new A.P(w,16,w,96),x,x,B.C,!1),1)],y.p),B.i,x,B.d,B.e,0,B.j),x,x,x)},
bkO(){var x,w,v,u,t=this,s=null,r=t.c
r.toString
r=A.ae(r,B.by,y.w).w
x=C.euX(t.gvM())
w=t.a.d
w=A.kX(w,0,w.length,B.aZ,!1)
v=y.p
w=A.a1(A.w(A.a([D.epq,A.d(x+", Art. "+B.b.p(A.a5(w,"Art.","")),s,1,B.x,s,s,B.bx,s,s,s)],v),B.i,s,B.aq,B.e,0,B.j),1)
x=t.r
u=x?s:new C.deU(t)
return A.u(s,new A.b6(B.i6,A.F(A.a([B.ez,new A.dV(new C.deV(t),"Voltar",s),w,A.bd(s,s,s,s,x?D.dUX:D.bx5,s,s,u,s,s,s,"Atualizar cache",s),B.N],v),B.i,s,B.d,B.e,0,s),s),B.h,s,s,D.aKF,s,s,s,s,new A.P(0,r.r.b,0,0),s,s,s)},
bE9(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="Art.",g="Buscar ac\xf3rd\xe3os sobre este artigo"
if(j.e!=null)return j.bmr()
x=j.d
if(x==null)return B.ba
if(x.d){w=A.q(16)
v=A.ah(E.k2,1)
u=j.gvM()
t=j.a.d
t=A.kX(t,0,t.length,B.aZ,!1)
s=y.p
t=A.F(A.a([D.bv0,B.N,A.a1(A.d(u+", Art. "+B.b.p(A.a5(t,h,"")),i,i,i,i,i,N.bY,i,i,i),1)],s),B.i,i,B.d,B.e,0,i)
u=j.gvM()
r=j.a.d
r=A.kX(r,0,r.length,B.aZ,!1)
u=j.P9("STF",g,C.b6e("stf",u,B.b.p(A.a5(r,h,""))),B.bk)
r=j.gvM()
q=j.a.d
q=A.kX(q,0,q.length,B.aZ,!1)
return A.u(i,A.w(A.a([t,B.z,D.etl,B.a7,u,B.Z,j.P9("STJ",g,C.b6e("stj",r,B.b.p(A.a5(q,h,""))),B.ao)],s),B.n,i,B.d,B.e,0,B.j),B.h,i,i,new A.r(B.y,i,v,w,i,i,B.l),i,i,i,i,B.an,i,i,i)}p=j.gbYu()
o=j.gbWo()
w=x.c
v=""+w
u=A.bB(i,i,i,i,i,i,i,i,i,N.bY,v+" ")
t=y.p
u=A.a([A.F(A.a([D.bwO,B.aW,A.eO(A.bB(A.a([u,A.bB(i,i,i,i,i,i,i,i,i,B.bQ,w===1?"resultado":"resultados")],y.R),i,i,i,i,i,i,i,i,i,i),i,i,i,i,i),B.bJ,D.byk,B.bC,A.d(""+j.y.a,i,i,i,i,i,B.bx,i,i,i)],t),B.i,i,B.d,B.e,0,i),B.z],t)
if(o.a!==0||j.y.a!==0){w=A.q(999)
s=A.ah(D.oX,1)
v=A.a([j.aM3("todos","Todos \xb7 "+v)],t)
for(r=new A.bw(o,A.M(o).i("bw<1,2>")).gU(0);r.t();){n=r.d
q=n.a
v.push(j.aM4(q,q+" \xb7 "+n.b,q))}v.push(j.aM3("favoritos","\u2665 "+j.y.a))
B.c.v(u,A.a([A.dn(A.u(i,A.F(v,B.i,i,B.d,B.e,0,i),B.h,i,i,new A.r(B.y,i,s,w,i,i,B.l),i,i,i,i,B.f3,i,i,i),i,B.E,i,i,i,i,!1,B.a9),B.z],t))}w=A.ad(i,i,B.f.j(0.45),i,i,i,i,i,i,i,i,i,i,i,i,i,i,!0,i,i,i,i,i,i,i,i)
u.push(A.d3(i,B.t,!1,i,!0,B.u,i,A.d5(),i,i,i,i,i,i,2,A.em(i,new A.cc(4,A.q(999),D.BF),i,B.pa,i,i,i,i,!0,new A.cc(4,A.q(999),D.BF),i,i,i,i,i,B.y,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,w,"Buscar por ementa, processo\u2026",i,i,i,i,i,i,i,i,i,i,!0,!0,!1,i,D.a4E,i,i,i,i,i,i,i,i,i,i,i,i,i),B.E,!0,i,i,!0,i,!1,i,B.aT,i,i,i,i,i,i,i,i,i,1,i,i,!1,"\u2022",i,new C.df9(j),i,i,i,!1,i,i,!1,i,!0,i,B.an,i,i,i,i,i,i,i,i,i,i,i,B.l6,!0,B.ah,i,B.b1,i,i,i,i))
u.push(B.aR)
if(p.length===0){w=A.am(B.cb,B.a4.j(0.45),i,i,i,40)
u.push(new A.B(Aq.a0Q,A.w(A.a([w,B.z,A.d(j.w==="favoritos"?"Nenhum favorito ainda.":"Nenhuma jurisprud\xeancia encontrada para este artigo.",i,i,i,i,i,R.wA,B.I,i,i)],t),B.i,i,B.d,B.e,0,B.j),i))}else for(w=j.bKi(p),v=w.length,s=A.a3(p).i("W<1>"),m=0;m<w.length;w.length===v||(0,A.J)(w),++m){l=w[m]
r=A.a([A.F(A.a([C.eaV(l),B.ag,D.a2k,B.ag,A.d(""+new A.W(p,new C.dfa(l),s).bZ(0,0,new C.dfb())+" itens",i,i,i,i,i,B.dG,i,i,i)],t),B.i,i,B.d,B.e,0,i),B.Z],t)
for(q=B.c.gU(p),k=new A.jx(q,new C.dfc(l));k.t();)B.c.v(r,A.a([j.bmp(q.gC(0)),B.L],t))
r.push(B.a7)
B.c.v(u,r)}return A.w(u,B.n,i,B.d,B.e,0,B.j)},
bKi(d){var x=new A.ab(d,new C.dfd(),A.a3(d).i("ab<1,c>")).di(0),w=A.I(x,A.M(x).c)
B.c.bg(w,new C.dfe())
return w},
aM4(d,e,f){var x,w,v,u=null,t=this.w===d,s=f!=null
if(s)x=f==="STF"?B.bk:B.ao
else x=B.bZ
w=t?x:B.K
v=A.q(999)
if(t)s=s?B.f:B.D
else s=B.a4
return A.cb(u,A.u(B.v,A.d(e,u,u,u,u,u,A.ad(u,u,s,u,u,u,u,u,u,u,u,13,u,u,B.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.h,u,u,new A.r(w,u,u,v,u,u,B.l),u,36,u,u,B.nG,u,u,u),B.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.dfh(this,d),u,u,u,u,u,u,u,u,u,u,u,!1,B.at)},
aM3(d,e){return this.aM4(d,e,null)},
bmp(d){var x,w,v,u,t=null,s=d.d,r=new A.ab(s,new C.deZ(),A.a3(s).i("ab<1,c>")).bI(0,new C.df_()),q=A.ka(r,4,r.$ti.i("L.E")).a5(0," \xb7 ")
r=A.q(16)
x=A.ah(E.k2,1)
w=y.p
v=A.a([A.d(d.b,t,1,B.x,t,t,L.e9,t,t,t)],w)
if(q.length!==0)B.c.v(v,A.a([B.aN,A.d(q,t,1,B.x,t,t,B.bx,t,t,t)],w))
v=A.a1(A.w(v,B.n,t,B.d,B.e,0,B.j),1)
u=A.q(999)
return A.cb(t,A.u(t,A.F(A.a([v,B.ag,A.u(B.v,A.d(""+s.length,t,t,t,t,t,As.awM,t,t,t),B.h,t,Ar.Xu,new A.r(B.bZ,t,t,u,t,t,B.l),t,24,t,t,F.a1V,t,t,t),B.bC,F.EQ],w),B.i,t,B.d,B.e,0,t),B.h,t,t,new A.r(B.y,t,x,r,t,t,B.l),t,t,t,t,B.b9,t,t,t),B.E,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.df0(this,d),t,t,t,t,t,t,t,t,t,t,t,!1,B.at)},
P9(d,e,f,g){var x=null,w=g.j(0.16),v=A.q(12),u=A.ah(g.j(0.45),1),t=y.p
return A.cb(x,A.u(x,A.F(A.a([A.a1(A.w(A.a([A.d(d,x,x,x,x,x,A.ad(x,x,g,x,x,x,x,x,x,x,x,16,x,x,B.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),A.d(e,x,x,x,x,x,A.ad(x,x,g.j(0.85),x,x,x,x,x,x,x,x,12,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],t),B.n,x,B.d,B.e,0,B.j),1),A.am(H.hA,g,x,x,x,18)],t),B.i,x,B.d,B.e,0,x),B.h,x,x,new A.r(w,x,u,v,x,x,B.l),x,x,x,x,B.ad,x,x,x),B.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new C.df2(f),x,x,x,x,x,x,x,x,x,x,x,!1,B.at)},
bmr(){var x,w,v,u,t=this,s=null,r="Art.",q=B.mb.j(0.45),p=A.q(16),o=A.ah(B.ar.j(0.35),1),n=t.gvM(),m=t.a.d
m=A.kX(m,0,m.length,B.aZ,!1)
x=y.p
m=A.F(A.a([D.bzK,B.N,A.a1(A.d(n+", Art. "+B.b.p(A.a5(m,r,"")),s,s,s,s,s,N.bY,s,s,s),1),A.fA(D.btp,s,A9.ayz,new C.df1(t),s)],x),B.i,s,B.d,B.e,0,s)
n=t.gvM()
w=t.a.d
w=A.kX(w,0,w.length,B.aZ,!1)
n=t.P9("STF","Pesquisar ac\xf3rd\xe3os no STF",C.b6e("stf",n,B.b.p(A.a5(w,r,""))),B.bk)
w=t.gvM()
v=t.a.d
v=A.kX(v,0,v.length,B.aZ,!1)
w=t.P9("STJ","Pesquisar ac\xf3rd\xe3os no STJ",C.b6e("stj",w,B.b.p(A.a5(v,r,""))),B.ao)
v=t.gvM()
u=t.a.d
u=A.kX(u,0,u.length,B.aZ,!1)
return A.u(s,A.w(A.a([m,B.z,D.els,B.a7,n,B.Z,w,B.Z,t.P9("Jusbrasil","Pesquisa unificada em todos os tribunais",C.b6e("jusbrasil",v,B.b.p(A.a5(u,r,""))),B.a4)],x),B.n,s,B.d,B.e,0,B.j),B.h,s,s,new A.r(q,s,o,p,s,s,B.l),s,s,s,s,B.an,s,s,s)},
bda(d){var x=null,w=this.c
w.toString
A.dL(B.M,x,new C.deQ(this,d),x,w,!0,!0,!0,G.dK,x,x,!1,!1,y.H)},
bmv(d,e,f){var x,w,v,u=this,t=null,s=u.y.k(0,e.a),r=A.q(16),q=A.ah(E.k2,1),p=y.p,o=A.a([],p),n=e.b
if(n.length!==0)o.push(A.d(n,t,t,t,t,t,At.UW,t,t,t))
n=e.x
if(n.length!==0){x=B.ao.j(0.15)
w=A.q(999)
v=A.ah(B.ao.j(0.35),1)
o.push(A.u(t,A.d(n.toUpperCase(),t,t,t,t,t,D.e28,t,t,t),B.h,t,t,new A.r(x,t,v,w,t,t,B.l),t,t,t,t,B.N3,t,t,t))}o=A.a([A.cE(B.aG,o,B.aX,t,6,8)],p)
n=e.c
if(n.length!==0)B.c.v(o,A.a([B.aa,A.d(n,t,t,t,t,t,K.fa,t,t,t)],p))
o=A.a1(A.w(o,B.n,t,B.d,B.e,0,B.j),1)
n=s?"Remover favorito":"Favoritar"
x=s?B.dt:B.cj
o=A.a([A.F(A.a([o,A.bd(t,t,t,t,A.am(x,s?B.cx:B.a4,t,t,t,t),t,t,new C.df4(u,d,e,f),t,t,t,n,t)],p),B.n,t,B.d,B.e,0,t)],p)
if(e.gwD().length!==0)B.c.v(o,A.a([B.ai,A.d(e.gwD(),t,t,t,t,t,A.ad(t,t,B.f.j(0.85),t,t,t,t,t,t,t,t,14,t,t,t,t,1.55,!0,t,t,t,t,t,t,t,t),t,t,t)],p))
o.push(B.z)
p=A.a([],p)
if(e.grL().length!==0)p.push(A.a1(u.az7("Ver tese",B.cb,B.bZ,B.D,new C.df5(u,d,e)),1))
if(e.grL().length!==0){n=e.r
n=(n.length!==0?n:e.d).length!==0}else n=!1
if(n)p.push(B.N)
n=e.r
if((n.length!==0?n:e.d).length!==0)p.push(A.a1(u.az7("Ver ementa",B.bW,D.oX,B.f,new C.df6(u,d,e)),1))
p.push(B.N)
p.push(A.a1(u.az8("Copiar",M.mo,B.K,B.f,new C.df7(u,e),!0),1))
o.push(A.F(p,B.i,t,B.d,B.e,0,t))
return A.u(t,A.w(o,B.n,t,B.d,B.e,0,B.j),B.h,t,t,new A.r(B.y,t,q,r,t,t,B.l),t,t,t,t,B.ad,t,t,t)},
az8(d,e,f,g,h,i){var x=null,w=A.q(999),v=i?A.ah(D.xC,1):x
return A.cb(x,A.u(B.v,A.F(A.a([A.am(e,g,x,x,x,16),B.aW,new A.bR(1,B.ap,A.d(d,x,1,B.x,x,x,A.ad(x,x,g,x,x,x,x,x,x,x,x,13,x,x,B.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),x)],y.p),B.i,x,B.d,B.F,0,x),B.h,x,x,new A.r(f,x,v,w,x,x,B.l),x,44,x,x,x,x,x,x),B.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,h,x,x,x,x,x,x,x,x,x,x,x,!1,B.at)},
az7(d,e,f,g,h){return this.az8(d,e,f,g,h,!1)},
aGS(d,e,f){var x=null,w=this.c
w.toString
A.dL(B.M,x,new C.deR(this,d,e,f),x,w,!0,!0,!0,G.dK,x,x,!1,!1,y.H)}}
C.Tr.prototype={
J(){return new C.ajo()}}
C.ajo.prototype={
gRL(){var x=this.a,w=x.e
return(w==="tese"||w==="ambos")&&x.d.grL().length!==0},
gRK(){var x,w=this.a,v=w.e
if(!(v==="ementa"||v==="ambos"))return!1
w=w.d
x=w.r
x=x.length!==0?x:w.d
if(x.length===0)return!1
w=new C.cb6()
return!J.D(w.$1(x),w.$1(this.a.d.grL()))},
ga2S(){var x=this.a.e
if(x==="tese")x="Tese"
else x=x==="ementa"?"Ementa":"Inteiro teor"
return x},
a1p(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a1p=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.cb3(s))
u=4
o=$.b4().b
o===$&&A.e()
o=o.ax
o===$&&A.e()
n=y.N
r=A.K(n,n)
J.bp(r,"titulo",s.a.d.b)
J.bp(r,"categoria",s.a.c.b)
J.bp(r,"tribunal",s.a.c.c)
J.bp(r,"numero_processo",s.a.d.c)
J.bp(r,"situacao",s.a.d.x)
if(s.gRL())J.bp(r,"tese",s.a.d.grL())
if(s.gRK()){n=s.a.d
m=n.r
n=m.length!==0?m:n.d
J.bp(r,"ementa",n)}J.bp(r,"descricao",s.a.d.gwD())
J.bp(r,"lei",s.a.f)
J.bp(r,"artigo","Art. "+s.a.r)
x=7
return A.b(o.ro("jurisprudencia-explicar",r).aH(0,B.nC),$async$a1p)
case 7:q=e
p=C.dRk(q.a)
if(C.vJ(J.v(p,"error")).length!==0){r=A.aX(C.vJ(J.v(p,"error")))
throw A.y(r)}if(s.c==null){x=1
break}s.l(new C.cb4(s,p))
u=2
x=6
break
case 4:u=3
k=t.pop()
if(s.c==null){x=1
break}s.l(new C.cb5(s))
s.c.a0(y.q).f.aQ(A.cX(null,null,null,null,null,B.u,null,A.d("Falha ao gerar explica\xe7\xe3o",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$a1p,w)},
a_s(){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l
var $async$a_s=A.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
p=t.a
o=p.d.b
o=o.length===0?t.ga2S():o+", "+t.ga2S()
s=A.a([new A.X("Lei",p.f+", Art. "+p.r)],y.L)
p=t.a.d.c
if(p.length!==0)J.be(s,new A.X("Processo",p))
if(t.a.d.gwD().length!==0)J.be(s,new A.X("Descri\xe7\xe3o",t.a.d.gwD()))
if(t.gRL())J.be(s,new A.X("Tese",t.a.d.grL()))
if(t.gRK()){p=t.a.d
n=p.r
p=n.length!==0?n:p.d
J.be(s,new A.X("Ementa",p))}p=t.a.d.z
if(p.length!==0)J.be(s,new A.X("Fonte",p))
r=C.f7g(s,o)
s=t.a
p=s.f
s=s.r
o=A.V('[\\\\/:*?"<>|]',!0,!1,!1,!1)
s=A.a5("Jurisprud\xeancia - "+p+" - Art. "+s+".pdf",o," ")
p=A.V("\\s+",!0,!1,!1,!1)
q=A.a5(s,p," ")
s=$.rU()
p=A.a([An.T5(r,"application/pdf",q)],y.S)
o=A.a([q],y.s)
n=t.a
x=6
return A.b(s.hF(0,A4.tG(o,p,null,"Jurisprud\xeancia, "+n.f+", Art. "+n.r)),$async$a_s)
case 6:v=1
x=5
break
case 3:v=2
l=u.pop()
s=t.c
if(s!=null)s.a0(y.q).f.aQ(A.cX(null,null,null,null,null,B.u,null,A.d("Falha ao gerar PDF",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$a_s,w)},
A(d){var x,w,v,u,t,s=this,r=null,q=s.a.d,p=A.ae(d,B.Y,y.w).w,o=C.eaV(s.a.c.c),n=A.q(6),m=y.p
n=A.a([o,A.u(r,A.d(s.a.c.b,r,r,r,r,r,T.qa,r,r,r),B.h,r,r,new A.r(B.y,r,r,n,r,r,B.l),r,r,r,r,B.hc,r,r,r)],m)
o=q.x
if(o.length!==0){x=B.ao.j(0.15)
w=A.q(999)
v=A.ah(B.ao.j(0.35),1)
n.push(A.u(r,A.d(o.toUpperCase(),r,r,r,r,r,D.eco,r,r,r),B.h,r,r,new A.r(x,r,v,w,r,r,B.l),r,r,r,r,B.N3,r,r,r))}o=A.cE(B.aG,n,B.aX,r,6,6)
n=q.b
o=A.a([o,B.Z,A.d(n.length===0?s.ga2S():n+", "+s.ga2S(),r,r,r,r,r,A3.Jb,r,r,r)],m)
if(q.gwD().length!==0)B.c.v(o,A.a([B.ai,A.d(q.gwD(),r,r,r,r,r,A.ad(r,r,B.f.j(0.8),r,r,r,r,r,r,r,r,14,r,r,r,r,1.5,!0,r,r,r,r,r,r,r,r),r,r,r)],m))
n=q.c
if(n.length!==0)B.c.v(o,A.a([B.ai,A.d(n,r,r,r,r,r,K.fa,r,r,r)],m))
o=A.F(A.a([A.a1(A.w(o,B.n,r,B.d,B.e,0,B.j),1),A.bd(r,r,r,r,P.et,r,r,new C.cb8(d),r,r,r,"Fechar",r)],m),B.n,r,B.d,B.e,0,r)
n=A.a([],m)
if(s.gRL()){x=s.aLv("Tese")
w=A.q(12)
v=A.ah(E.k2,1)
B.c.v(n,A.a([x,A.u(r,A.d(q.grL(),r,r,r,r,r,A.ad(r,r,B.f.j(0.9),r,r,r,r,r,r,r,r,15,r,r,r,r,1.65,!0,r,r,r,r,r,r,r,r),r,r,r),B.h,r,r,new A.r(B.y,r,v,w,r,r,B.l),r,r,r,r,B.ad,r,r,r),B.cS],m))}if(s.gRK()){x=s.aLv("Ementa")
w=q.r
w=w.length!==0?w:q.d
B.c.v(n,A.a([x,A.d(w,r,r,r,r,r,A.ad(r,r,B.f.j(0.9),r,r,r,r,r,r,r,r,15,r,r,r,r,1.65,!0,r,r,r,r,r,r,r,r),r,r,r),B.cS],m))}if(!s.gRL()&&!s.gRK())n.push(D.dmg)
if(s.e||s.d!=null){x=A.F(A.a([D.bue,B.aW,D.erq,B.ag,A.a1(A.Eb(B.ar.j(0.35),r,r),1)],m),B.i,r,B.d,B.e,0,r)
w=B.ar.j(0.06)
v=A.q(12)
u=A.ah(B.ar.j(0.35),1)
if(s.e&&s.d==null)t=D.dOj
else{t=s.d
if(t==null)t=""
t=A.d(t,r,r,r,r,r,A.ad(r,r,B.f.j(0.9),r,r,r,r,r,r,r,r,14,r,r,r,r,1.6,!0,r,r,r,r,r,r,r,r),r,r,r)}B.c.v(n,A.a([x,B.Z,A.u(r,t,B.h,r,r,new A.r(w,r,u,v,r,r,B.l),r,r,r,r,B.ad,r,r,r)],m))}n=A.a1(A.bv(!0,r,n,r,r,D.b8a,r,r,B.C,!1),1)
x=A.a([],m)
if(q.z.length!==0)x.push(s.aeC("Abrir no site",H.hA,new C.cb9(q)))
x.push(s.aeC("Baixar PDF",Au.rj,s.gbiM()))
x.push(s.ax7("Explicar",B.fW,s.e?r:s.gbtB(),B.mb,B.bg))
x.push(s.aeC("Copiar tudo",M.mo,new C.cba(s,q,d)))
return new A.aa(r,p.a.b*0.9,A.w(A.a([new A.B(D.a1A,o,r),E.p5,n,A.u(r,A.cE(B.aG,x,B.aX,r,8,8),B.h,r,r,D.XI,r,r,r,r,B.bc,r,r,r)],m),B.i,r,B.d,B.e,0,B.j),r)},
aLv(d){var x=null
return new A.B(B.bl,A.F(A.a([A.d(d.toUpperCase(),x,x,x,x,x,D.e6s,x,x,x),B.ag,D.a2k],y.p),B.i,x,B.d,B.e,0,x),x)},
ax7(d,e,f,g,h){var x=null,w=h==null,v=w?B.K:h,u=A.q(10)
w=w?A.ah(D.xC,1):x
return A.cb(x,A.u(B.v,A.F(A.a([A.am(e,g,x,x,x,16),B.aW,A.d(d,x,x,x,x,x,A.ad(x,x,g,x,x,x,x,x,x,x,x,13.5,x,x,B.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),B.i,x,B.d,B.F,0,x),B.h,x,D.aJp,new A.r(v,x,w,u,x,x,B.l),x,44,x,x,B.nG,x,x,x),B.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x,x,x,x,x,!1,B.at)},
aeC(d,e,f){return this.ax7(d,e,f,B.f,null)}}
C.LR.prototype={
J(){return new C.b18(A.ar(y.N))}}
C.b18.prototype={
a2(){this.a7()
this.nt()},
nt(){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$nt=A.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.b4().b
r===$&&A.e()
n=J
x=6
return A.b(C.Hr(r.a1("jurisprudencia_prontas").aB(0,"*").ab("tribunal",t.a.c.toUpperCase()).bi(0,"ramo",!0).bi(0,"assunto",!0).bi(0,"ordem",!0).bi(0,"titulo",!0)),$async$nt)
case 6:r=n.bI(e,C.f5O(),y.k)
r=A.I(r,r.$ti.i("au.E"))
q=r
s=q
if(t.c!=null)t.l(new C.duC(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.duD(t))
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$nt,w)},
A(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=A.ae(d,B.Y,y.w).w.a.a>=1024?56:16,m=p.a.c.toUpperCase()==="STF"?D.dG2:D.dGq,l=B.b.p(p.e).toLowerCase(),k=p.d
if(k==null)k=D.cBk
k=J.bK(k,new C.duJ(l))
x=A.I(k,k.$ti.i("L.E"))
w=C.f0p(x)
k=p.a.c
v=B.f.j(0.95)
u=A.q(999)
t=y.p
k=C.erI(A.u(o,A.F(A.a([A.am(B.cW,B.nl.j(0.7),o,o,o,18),A.a1(A.d3(o,B.t,!1,o,!0,B.u,o,A.d5(),o,o,o,o,o,o,2,A.em(o,B.jW,o,D.a0V,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.ad(o,o,B.nl.j(0.5),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Buscar tema ou ramo",o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.E,!0,o,o,!0,o,!1,o,B.aT,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.duK(p),o,o,o,!1,o,o,!1,o,!0,o,B.an,o,o,o,o,o,o,o,o,o,o,o,D.e42,!0,B.ah,o,B.b1,o,o,o,o),1)],t),B.i,o,B.d,B.e,0,o),B.h,o,o,new A.r(v,o,o,u,o,o,B.l),o,o,o,o,B.cg,o,o,o),d,"Cole\xe7\xf5es",B.dW,o,!1,m.b,m.a.toUpperCase(),k.toUpperCase())
if(p.d==null)v=D.dlI
else if(w.length===0){v=A.q(16)
u=A.ah(D.xC,1)
v=A.u(o,A.w(A.a([D.epl,B.ai,A.d("A cole\xe7\xe3o de "+p.a.c.toUpperCase()+" ainda n\xe3o foi importada. Pe\xe7a ao administrador para rodar a importa\xe7\xe3o.",o,o,o,o,o,K.fa,B.I,o,o)],t),B.i,o,B.d,B.e,0,B.j),B.h,o,o,new A.r(o,o,u,v,o,o,B.l),o,o,o,o,B.c5,o,o,o)}else{v=A.a([],t)
for(u=w.length,s=l.length!==0,r=0;r<w.length;w.length===u||(0,A.J)(w),++r){q=w[r]
B.c.v(v,A.a([p.bwP(q.a,q.b,s),B.z],t))}v=A.w(v,B.i,o,B.d,B.e,0,B.j)}return A.bC(o,B.M,A.bv(!0,o,A.a([k,new A.B(new A.P(n,24,n,0),A.aR(new A.b6(Y.oB,v,o),o,o,o),o)],t),o,o,D.MZ,o,o,B.C,!1),o,o,o)},
bwP(d,e,f){var x,w,v,u=null,t=f||this.f.k(0,d),s=A.q(16),r=A.ah(E.k2,1),q=A.d(d,u,u,u,u,u,B.h4,u,u,u),p=J.R(e),o=p.gD(e),n=p.gD(e)===1?"":"s",m=y.p
n=A.a1(A.w(A.a([q,B.aN,A.d(""+o+" tema"+n,u,u,u,u,u,W.mY,u,u,u)],m),B.n,u,B.d,B.e,0,B.j),1)
q=A.a([A.cb(u,new A.B(B.fT,A.F(A.a([n,A.am(t?Ag.Ek:Ah.pi,B.a4,u,u,u,18)],m),B.i,u,B.d,B.e,0,u),u),B.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.duG(this,d),u,u,u,u,u,u,u,u,u,u,u,!1,B.at)],m)
if(t){o=A.a([E.p5],m)
for(x=0;x<p.gD(e);++x){n=A.a([],m)
if(p.h(e,x).d.length!==0){w=p.h(e,x)
v=B.ao.j(0.85)
n.push(A.d(w.d.toUpperCase(),u,u,u,u,u,new A.t(!0,v,u,u,u,u,10.5,B.T,u,0.8,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),u,u,u))}n.push(A.d(p.h(e,x).e,u,u,u,u,u,B.J_,u,u,u))
n=A.a([A.cb(u,new A.B(Ap.ed,A.F(A.a([new A.aN(1,B.P,A.w(n,B.n,u,B.d,B.e,0,B.j),u),F.EQ],m),B.i,u,B.d,B.e,0,u),u),B.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.duH(this,e,x),u,u,u,u,u,u,u,u,u,u,u,!1,B.at)],m)
if(x<p.gD(e)-1)n.push(D.b40)
B.c.v(o,n)}B.c.v(q,o)}return A.u(u,A.w(q,B.i,u,B.d,B.e,0,B.j),B.h,u,u,new A.r(B.y,u,r,s,u,u,B.l),u,u,u,u,u,u,u,u)}}
C.Si.prototype={
J(){return new C.b17()}}
C.b17.prototype={
a2(){var x=this
x.a7()
x.d=x.a.e
x.a0b()},
a0b(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a0b=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.d!=null){s.e=!1
s.BW(!1)
x=1
break}u=4
q={}
q.a=null
s.a.toString
p=$.b4().b
p===$&&A.e()
p=p.a1("jurisprudencia_prontas").aB(0,"*")
o=s.a.d
x=7
return A.b(C.Hr(p.ab("slug",A.kX(o,0,o.length,B.aZ,!1)).co(1)),$async$a0b)
case 7:n=e
r=n
if(J.c5(r))q.a=C.ek4(J.eH(r))
if(s.c==null){x=1
break}s.l(new C.duv(q,s))
if(q.a!=null)s.BW(!1)
u=2
x=6
break
case 4:u=3
l=t.pop()
if(s.c!=null)s.l(new C.duw(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$a0b,w)},
BW(d){return this.bm3(d)},
bm3(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$BW=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=s.d
if(p==null){x=1
break}s.l(new C.dus(s))
u=4
s.a.toString
x=7
return A.b(s.ZQ(p,d),$async$BW)
case 7:r=f
if(s.c==null){x=1
break}s.l(new C.dut(s,r))
u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c==null){x=1
break}s.l(new C.duu(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$BW,w)},
ZQ(d,e){return this.beP(d,e)},
beP(a0,a1){var x=0,w=A.m(y.T),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$ZQ=A.i(function(a2,a3){if(a2===1)return A.j(a3,w)
for(;;)switch(x){case 0:e=$.b4().b
e===$&&A.e()
e=e.ax
e===$&&A.e()
u=y.N
d=C
x=3
return A.b(e.ro("jurisprudencia-prontas-scrape",A.a6(["pesquisa_id",a0.a,"force",a1],u,y.K)).aH(0,B.nC),$async$ZQ)
case 3:t=d.dRk(a3.a)
e=A.a([],y.C)
s=y.g.a(t.h(0,"acordaos"))
s=J.ag(s==null?B.d8:s)
r=y.f
q=y.z
while(s.t()){p=s.gC(s)
if(r.b(p)){o=J.cL(p,u,q)
n=o.h(0,"id")
if(n!=null)B.b.p(J.a_(n))
n=o.h(0,"ordem")
if(typeof n=="number")B.k.aa(n)
else{n=n==null?null:B.b.p(J.a_(n))
A.b8(n==null?"":n,null)}n=o.h(0,"titulo")
n=n==null?null:B.b.p(J.a_(n))
if(n==null)n=""
m=o.h(0,"orgao")
m=m==null?null:B.b.p(J.a_(m))
if(m==null)m=""
l=o.h(0,"relator")
l=l==null?null:B.b.p(J.a_(l))
if(l==null)l=""
k=o.h(0,"data_julgamento")
k=k==null?null:B.b.p(J.a_(k))
if(k==null)k=""
j=o.h(0,"data_publicacao")
if(j!=null)B.b.p(J.a_(j))
j=o.h(0,"ementa")
j=j==null?null:B.b.p(J.a_(j))
if(j==null)j=""
i=o.h(0,"url_inteiro_teor")
i=i==null?null:B.b.p(J.a_(i))
if(i==null)i=""
h=o.h(0,"observacao")
h=h==null?null:B.b.p(J.a_(h))
if(h==null)h=""
g=o.h(0,"url_pdf")
g=g==null?null:B.b.p(J.a_(g))
if(g==null)g=""
f=o.h(0,"ementa_refinada")
f=f==null?null:B.b.p(J.a_(f))
if(f==null)f=""
o=o.h(0,"observacao_refinada")
o=o==null?null:B.b.p(J.a_(o))
e.push(new C.a5V(n,m,l,k,j,i,h,g,f,o==null?"":o))}}v=e
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$ZQ,w)},
A(d){var x,w,v=this,u=null,t=A.ae(d,B.Y,y.w).w.a.a>=1024?56:16,s=v.d,r=v.a.c,q=s==null,p=q?u:s.e
if(p==null)p=""
if(q)x=""
else{x=s.c
w=s.d
x=(x+(w.length!==0?" \xb7 "+w:"")).toUpperCase()}q=q?u:new C.duB(v)
return A.bC(u,B.M,A.bv(!0,u,A.a([C.erI(u,d,"Pesquisa Pronta",B.dW,q,v.r,x,p,r.toUpperCase()),new A.B(new A.P(t,24,t,0),A.aR(new A.b6(Ao.Xz,v.bEa(s),u),u,u,u),u)],y.p),u,u,D.MZ,u,u,B.C,!1),u,u,u)},
bEa(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null
if(m.e)return D.dlt
if(d==null){x=A.q(16)
return A.u(l,D.b_u,B.h,l,l,new A.r(l,l,A.ah(D.xC,1),x,l,l,B.l),l,l,l,l,B.c5,l,l,l)}w=m.f
x=d.c
v=d.d
u=y.p
v=A.a([D.buS,B.aW,A.a1(A.d(x+(v.length!==0?" \xb7 "+v:""),l,l,l,l,l,W.mY,l,l,l),1)],u)
x=w!=null
if(x){t=J.R(w)
s=t.gD(w)
t=t.gD(w)===1?"":"S"
v.push(A.d(""+s+" AC\xd3RD\xc3O"+t,l,l,l,l,l,D.UF,l,l,l))}v=A.a([A.F(v,B.i,l,B.d,B.e,0,l),B.a7],u)
if(x)x=m.r&&J.bE(w)
else x=!0
if(x)v.push(new A.B(U.qY,A.F(A.a([D.TP,B.ag,A.d("Buscando ac\xf3rd\xe3os no "+m.a.c.toUpperCase()+"\u2026",l,l,l,l,l,S.mX,l,l,l)],u),B.i,l,B.aq,B.e,0,l),l))
else if(m.w!=null){x=B.cx.j(0.1)
t=A.q(16)
s=A.ah(B.cx.j(0.4),1)
r=m.w
r.toString
v.push(A.u(l,A.w(A.a([D.ejP,B.aa,A.d(r,l,l,l,l,l,B.bx,l,l,l),B.z,m.azg("Tentar novamente",I.hd,new C.dux(m))],u),B.n,l,B.d,B.e,0,B.j),B.h,l,l,new A.r(x,l,s,t,l,l,B.l),l,l,l,l,B.ad,l,l,l))}else{x=J.R(w)
if(x.gae(w)){x=A.q(16)
t=A.ah(D.xC,1)
v.push(A.u(l,A.w(A.a([D.ehm,B.ai,D.etX,B.a7,m.azg("Abrir no "+m.a.c.toUpperCase(),H.hA,new C.duy(d))],u),B.i,l,B.d,B.e,0,B.j),B.h,l,l,new A.r(l,l,t,x,l,l,B.l),l,l,l,l,B.c5,l,l,l))}else{t=A.q(16)
s=A.ah(D.oX,1)
r=A.a([],u)
for(q=0;q<x.gD(w);++q){p=A.a([A.d(x.h(w,q).c,l,1,B.x,l,l,B.iE,l,l,l)],u)
if(x.h(w,q).e.length!==0||x.h(w,q).f.length!==0){o=A.a([],u)
if(x.h(w,q).e.length!==0){n=x.h(w,q)
o.push(A.F(A.a([A.am(B.k8,B.a4,l,l,l,11),B.bC,A.d(n.e,l,l,l,l,l,F.AU,l,l,l)],u),B.i,l,B.d,B.F,0,l))}if(x.h(w,q).f.length!==0){n=x.h(w,q)
o.push(A.F(A.a([A.am(Z.ri,B.a4,l,l,l,11),B.bC,A.d(n.f,l,l,l,l,l,F.AU,l,l,l)],u),B.i,l,B.d,B.F,0,l))}B.c.v(p,A.a([B.aa,new A.nV(B.aG,10,0,B.aX,o,l)],u))}p=A.a([A.cb(l,new A.B(B.hy,A.F(A.a([new A.aN(1,B.P,A.w(p,B.n,l,B.d,B.e,0,B.j),l),F.EQ],u),B.n,l,B.d,B.e,0,l),l),B.E,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.duz(m,w,q),l,l,l,l,l,l,l,l,l,l,l,!1,B.at)],u)
if(q<x.gD(w)-1)p.push(E.p5)
B.c.v(r,p)}x=A.u(l,A.w(r,B.i,l,B.d,B.e,0,B.j),B.h,l,l,new A.r(B.y,l,s,t,l,l,B.l),l,l,l,l,l,l,l,l)
t=A.q(16)
s=A.ah(D.oX,1)
B.c.v(v,A.a([x,B.z,A.cb(l,A.u(B.v,A.F(A.a([D.bvK,B.N,new A.bR(1,B.ap,A.d("VER TUDO NO PORTAL OFICIAL DO "+m.a.c.toUpperCase(),l,1,B.x,l,l,Q.UL,l,l,l),l)],u),B.i,l,B.d,B.F,0,l),B.h,l,l,new A.r(l,l,s,t,l,l,B.l),l,l,l,l,B.fT,l,l,l),B.E,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.duA(d),l,l,l,l,l,l,l,l,l,l,l,!1,B.at)],u))}}return A.w(v,B.n,l,B.d,B.e,0,B.j)},
azg(d,e,f){var x=null,w=A.q(999)
return A.cb(x,A.u(x,A.F(A.a([A.am(e,B.f,x,x,x,13),B.aW,A.d(d.toUpperCase(),x,x,x,x,x,B.axw,x,x,x)],y.p),B.i,x,B.d,B.F,0,x),B.h,x,x,new A.r(B.jr,x,x,w,x,x,B.l),x,x,x,x,B.r_,x,x,x),B.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x,x,x,x,x,!1,B.at)},
bcN(d){var x=null,w=this.c
w.toString
A.dL(B.M,x,new C.dur(d),x,w,!0,!0,!0,G.dK,x,x,!1,!1,y.H)}}
C.Tp.prototype={
J(){return new C.ajl()}}
C.ajl.prototype={
gaeF(){var x=this.d
return x===$?this.d=this.a.c:x},
PI(d){return this.bpv(d)},
bpv(d){var x=0,w=A.m(y.H),v,u=this,t,s,r
var $async$PI=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:t=C.ewe(u.gaeF())
s=A.a3(d)
r=new A.eU(new A.W(d,new C.cap(t),s.i("W<1>")),new C.caq(t),s.i("eU<1,c>")).a5(0,"\n\n---\n\n")
if(r.length===0){u.c.a0(y.q).f.aQ(A.cX(null,null,null,null,null,B.u,null,A.d("Nada dispon\xedvel para copiar",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=1
break}s=u.c
s.toString
x=3
return A.b(C.aui(s,r),$async$PI)
case 3:case 1:return A.k(v,w)}})
return A.l($async$PI,w)},
bdn(){var x,w,v,u,t,s,r=null,q=C.ewe(this.gaeF()),p=y.N,o=y.v,n=A.K(p,o)
for(x=["ementa","tema","tese"],w=x.length,v=0;v<w;++v){u=x[v]
t=q.h(0,u)
n.n(0,u,(t==null?"":t).length!==0)}s=A.a6(["ementa",!1,"tema",!1,"tese",!1],p,o)
p=this.c
p.toString
A.dL(B.M,r,new C.cao(this,n,s),r,p,!0,!0,!0,G.dK,r,r,!1,!1,y.H)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.gaeF(),n=o.Q,m=n.length!==0
n=m?n:o.w
x=o.as
x=x.length!==0?x:o.y
w=A.ae(d,B.Y,y.w).w
v=A.d(o.c,p,p,p,p,p,L.e9,p,p,p)
u=y.p
t=A.a([],u)
s=o.d
if(s.length!==0)t.push(q.aj4(Ae.nN,s))
s=o.e
if(s.length!==0)t.push(q.aj4(B.k8,s))
s=o.f
if(s.length!==0)t.push(q.aj4(Z.ri,s))
v=A.w(A.a([v,B.L,A.cE(B.aG,t,B.aX,p,4,12)],u),B.n,p,B.d,B.e,0,B.j)
t=A.a([],u)
if(n.length!==0)t.push(q.ayU("Ementa",n,m?"Refinado por IA":p))
if(x.length!==0)B.c.v(t,A.a([B.a7,q.bj3("Observa\xe7\xe3o",x)],u))
m=A.a1(A.bv(!0,p,t,p,p,D.b86,p,p,B.C,!1),1)
t=o.x
s=A.a1(q.aeB("Inteiro teor",B.bW,B.jr,B.f,t.length===0?p:new C.car(o)),1)
r=o.z
return new A.aa(p,w.a.b*0.85,A.w(A.a([new A.B(Ad.Ns,v,p),E.p5,m,A.u(p,A.F(A.a([s,B.N,A.a1(q.aeB("Baixar PDF",Af.OV,B.cx,B.f,(r.length!==0?r:t).length===0?p:new C.cas(o)),1),B.N,A.a1(q.aeB("Copiar",M.mo,B.ar,B.D,q.gbdm()),1)],u),B.i,p,B.d,B.e,0,p),B.h,p,p,D.XI,p,p,p,p,B.mj,p,p,p)],u),B.i,p,B.d,B.e,0,B.j),p)},
aj4(d,e){var x=null
return A.F(A.a([A.am(d,B.a4,x,x,x,12),B.bC,A.d(e,x,x,x,x,x,B.dG,x,x,x)],y.p),B.i,x,B.d,B.F,0,x)},
ayU(d,e,f){var x,w,v=null,u=A.q(16),t=A.ah(E.k2,1),s=y.p,r=A.a([A.d(d.toUpperCase(),v,v,v,v,v,D.UF,v,v,v),B.bJ],s)
if(f!=null){x=B.ao.j(0.15)
w=A.q(999)
r.push(A.u(v,A.F(A.a([D.byA,B.bC,A.d(f.toUpperCase(),v,v,v,v,v,D.e1B,v,v,v)],s),B.i,v,B.d,B.F,0,v),B.h,v,v,new A.r(x,v,v,w,v,v,B.l),v,v,v,v,B.hc,v,v,v))}return A.u(v,A.w(A.a([A.F(r,B.i,v,B.d,B.e,0,v),B.L,C.fb0(e)],s),B.n,v,B.d,B.e,0,B.j),B.h,v,v,new A.r(B.y,v,t,u,v,v,B.l),v,v,v,v,B.ad,v,v,v)},
bj3(d,e){return this.ayU(d,e,null)},
aeB(d,e,f,g,h){var x=null,w=h==null,v=w?D.a_h:f,u=A.q(16),t=A.am(e,w?B.a4:g,x,x,x,16)
return A.cb(x,A.u(x,A.w(A.a([t,B.aa,A.d(d.toUpperCase(),x,x,x,x,x,A.ad(x,x,w?B.a4:g,x,x,x,x,x,x,x,x,10,x,x,B.T,x,x,!0,x,0.8,x,x,x,x,x,x),x,x,x)],y.p),B.i,x,B.d,B.F,0,B.j),B.h,x,x,new A.r(v,x,x,u,x,x,B.l),x,x,x,x,B.mh,x,x,x),B.E,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,h,x,x,x,x,x,x,x,x,x,x,x,!1,B.at)}}
C.M5.prototype={
J(){return new C.b1p()}}
C.b1p.prototype={
a2(){this.a7()
this.nt()},
nt(){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$nt=A.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.b4().b
r===$&&A.e()
n=J
x=6
return A.b(C.Hr(r.a1("jurisprudencia_teses_edicoes").aB(0,"id, tribunal, edicao, titulo, ramo, data_publicacao, total_teses").ab("tribunal",t.a.c.toUpperCase()).bi(0,"edicao",!1)),$async$nt)
case 6:r=n.bI(e,C.f5P(),y.y)
r=A.I(r,r.$ti.i("au.E"))
q=r
s=q
if(t.c!=null)t.l(new C.dGa(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.dGb(t))
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$nt,w)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=y.w,n=A.ae(d,B.Y,o).w.a.a>=1024,m=n?56:16,l=B.b.p(q.e),k=q.d
if(k==null)k=D.cBi
l=J.bK(k,new C.dGe(l.toLowerCase()))
x=A.I(l,l.$ti.i("L.E"))
l=q.a.c.toUpperCase()==="STJ"?D.a7b:D.aai
o=A.ae(d,B.by,o).w
k=y.p
w=A.F(A.a([new A.dV(new C.dGf(d),"Voltar",p),A.a1(A.w(A.a([A.d("JURISPRUD\xcaNCIA",p,p,p,p,p,A.ad(p,p,B.f.j(0.7),p,p,p,p,p,p,p,p,10,p,p,p,p,p,!0,p,2.4,p,p,p,p,p,p),p,p,p),A.d("TESES DO "+q.a.c.toUpperCase(),p,p,p,p,p,D.axM,p,p,p)],k),B.i,p,B.d,B.e,0,B.j),1),A6.ob],k),B.i,p,B.d,B.e,0,p)
v=B.f.j(0.15)
u=A.q(16)
t=A.ah(B.f.j(0.25),1)
s=q.a.c
v=A.u(p,A.am(s.toUpperCase()==="STJ"?B.cb:B.eg,B.f,p,p,p,32),B.h,p,p,new A.r(v,p,t,u,p,p,B.l),p,64,p,p,p,p,p,64)
u=s.toUpperCase()==="STJ"?"Superior Tribunal de Justi\xe7a, teses consolidadas por edi\xe7\xe3o":"Supremo Tribunal Federal, teses consolidadas por edi\xe7\xe3o"
u=A.d(u,p,p,p,p,p,A.ad(p,p,B.f.j(0.85),p,p,p,p,p,p,p,p,14,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),B.I,p,p)
t=B.f.j(0.95)
s=A.q(999)
l=A.u(p,A.w(A.a([new A.B(new A.P(16,o.r.b+12,16,8),w,p),new A.B(D.a1N,A.w(A.a([v,B.J,D.el_,B.aa,u,B.aR,new A.b6(A1.tW,A.u(p,A.F(A.a([A.am(B.cW,B.D.j(0.6),p,p,p,18),A.a1(A.d3(p,B.t,!1,p,!0,B.u,p,A.d5(),p,p,p,p,p,p,2,A.em(p,B.jW,p,D.a0V,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,A.ad(p,p,B.D.j(0.5),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),"Buscar edi\xe7\xe3o ou ramo do direito",p,p,p,p,p,p,p,p,p,p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),B.E,!0,p,p,!0,p,!1,p,B.aT,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.dGg(q),p,p,p,!1,p,p,!1,p,!0,p,B.an,p,p,p,p,p,p,p,p,p,p,p,D.e_X,!0,B.ah,p,B.b1,p,p,p,p),1)],k),B.i,p,B.d,B.e,0,p),B.h,p,p,new A.r(t,p,p,s,p,p,B.l),p,p,p,p,B.cg,p,p,p),p)],k),B.i,p,B.d,B.e,0,B.j),p)],k),B.i,p,B.d,B.e,0,B.j),B.h,p,p,new A.r(p,p,p,D.aI7,p,new A.aY(B.aI,B.b2,B.O,l,B.dY,p),B.l),p,p,p,p,p,p,p,p)
if(q.d==null)o=D.dkL
else if(x.length===0)o=D.dlD
else if(n){o=A.a([],k)
for(w=x.length,r=0;r<x.length;x.length===w||(0,A.J)(x),++r)o.push(q.aA4(x[r]))
o=A2.uI(4.6,o,2,14,p,p,14,B.d6,!0)}else{o=A.a([],k)
for(w=x.length,r=0;r<x.length;x.length===w||(0,A.J)(x),++r)B.c.v(o,A.a([q.aA4(x[r]),B.z],k))
o=A.w(o,B.i,p,B.d,B.e,0,B.j)}return A.bC(p,B.M,A.bv(!0,p,A.a([l,new A.B(new A.P(m,24,m,0),A.aR(new A.b6(A5.BL,o,p),p,p,p),p)],k),p,p,D.MZ,p,p,B.C,!1),p,p,p)},
aA4(d){var x,w,v=null,u=A.q(16),t=A.ah(E.k2,1),s=this.a.c.toUpperCase()==="STJ"?D.a7b:D.aai,r=B.D.j(0.6),q=A.q(4),p=y.p
s=A.u(v,new A.aK(B.Q,v,B.X,B.u,A.a([D.aS4,A.b9(6,A.u(v,A.d("n. "+d.c,v,v,v,v,v,B.awf,v,v,v),B.h,v,v,new A.r(r,v,v,q,v,v,B.l),v,v,v,v,B.r4,v,v,v),v,v,6,v,v,v)],p),v),B.h,v,v,new A.r(v,v,v,Ai.x9,v,new A.aY(B.aI,B.b2,B.O,s,v,v),B.l),v,86,v,v,v,v,v,82)
q=A.d(d.d,v,2,B.x,v,v,D.e1x,v,v,v)
r=d.e
r=r.length!==0?r+" \xb7 ":""
x=d.r
w=x===1?"":"s"
return A.cb(v,A.u(v,A.F(A.a([s,A.a1(new A.B(Aj.N7,A.w(A.a([q,B.aa,A.d(r+x+" tese"+w,v,1,B.x,v,v,B.bx,v,v,v)],p),B.n,v,B.aq,B.e,0,B.j),v),1),A.u(v,D.bAe,B.h,v,v,new A.r(B.y,v,A.ah(D.oX,1),v,v,v,B.af),v,36,v,B.uz,v,v,v,36)],p),B.i,v,B.d,B.e,0,v),B.h,v,v,new A.r(B.y,v,t,u,v,v,B.l),v,v,v,v,v,v,v,v),B.E,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,new C.dGc(this,d),v,v,v,v,v,v,v,v,v,v,v,!1,B.at)},
bdt(d){var x=null,w=this.c
w.toString
A.dL(B.M,x,new C.dG9(this,d),x,w,!0,!0,!0,G.dK,x,x,!1,!1,y.H)}}
C.TN.prototype={
J(){return new C.aRG()}}
C.aRG.prototype={
a2(){this.a7()
this.nt()},
nt(){var x=0,w=A.m(y.H),v=1,u=[],t=this,s,r,q,p,o,n
var $async$nt=A.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
t.a.toString
r=$.b4().b
r===$&&A.e()
n=J
x=6
return A.b(C.Hr(r.a1("jurisprudencia_teses_itens").aB(0,"id, edicao_id, edicao, numero, tese, julgados").ab("tribunal",t.a.c).ab("edicao",t.a.d.c).bi(0,"numero",!0)),$async$nt)
case 6:r=n.bI(e,C.f5Q(),y.W)
r=A.I(r,r.$ti.i("au.E"))
q=r
s=q
if(t.c!=null)t.l(new C.ckp(t,s))
v=1
x=5
break
case 3:v=2
o=u.pop()
if(t.c!=null)t.l(new C.ckq(t))
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$nt,w)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.a.d,n=B.b.p(q.e),m=q.d
if(m==null)m=D.cBj
n=J.bK(m,new C.cks(n.toLowerCase()))
x=A.I(n,n.$ti.i("L.E"))
n=A.ae(d,B.Y,y.w).w
m=A.bd(p,p,p,p,P.et,p,p,new C.ckt(d),p,p,p,"Fechar",p)
w=o.e
w=w.length!==0?" \xb7 "+w.toUpperCase():""
v=y.p
w=A.a1(A.w(A.a([A.d("EDI\xc7\xc3O N. "+o.c+w,p,1,B.x,p,p,Am.UI,p,p,p),A.d(o.d,p,1,B.x,p,p,L.e9,p,p,p)],v),B.n,p,B.d,B.e,0,B.j),1)
u=q.a.e.j(0.15)
t=A.q(999)
s=A.ah(q.a.e.j(0.4),1)
t=A.F(A.a([m,w,A.u(p,A.d(""+o.r+" teses",p,p,p,p,p,A.ad(p,p,q.a.e,p,p,p,p,p,p,p,p,11,p,p,B.q,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),B.h,p,p,new A.r(u,p,s,t,p,p,B.l),p,p,p,p,B.fu,p,p,p)],v),B.i,p,B.d,B.e,0,p)
s=A.ad(p,p,B.f.j(0.45),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p)
s=A.w(A.a([t,B.z,A.d3(p,B.t,!1,p,!0,B.u,p,A.d5(),p,p,p,p,p,p,2,A.em(p,new A.cc(4,A.q(999),D.BF),p,B.mh,p,p,p,p,!0,new A.cc(4,A.q(999),D.BF),p,p,p,p,p,B.y,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,s,"Buscar nesta edi\xe7\xe3o\u2026",p,p,p,p,p,p,p,p,p,p,!0,!0,!1,p,D.a4E,p,p,p,p,p,p,p,p,p,p,p,p,p),B.E,!0,p,p,!0,p,!1,p,B.aT,p,p,p,p,p,p,p,p,p,1,p,p,!1,"\u2022",p,new C.cku(q),p,p,p,!1,p,p,!1,p,!0,p,B.an,p,p,p,p,p,p,p,p,p,p,p,B.l6,!0,B.ah,p,B.b1,p,p,p,p)],v),B.i,p,B.d,B.e,0,B.j)
if(q.d==null)m=D.YI
else if(x.length===0)m=D.aRl
else{m=A.a([],v)
for(w=x.length,r=0;r<x.length;x.length===w||(0,A.J)(x),++r)B.c.v(m,A.a([new C.aiI(x[r],q.a.e,p),B.L],v))
m=A.bv(!0,p,m,p,p,D.b62,p,p,B.C,!1)}return new A.aa(p,n.a.b*0.92,A.w(A.a([new A.B(Al.a1h,s,p),E.p5,A.a1(m,1)],v),B.i,p,B.d,B.e,0,B.j),p)}}
C.aiI.prototype={
J(){return new C.aNQ()}}
C.aNQ.prototype={
A(d){var x,w,v,u,t=this,s=null,r=t.a,q=r.c,p=A.q(12),o=A.ah(E.k2,1)
r=A.d(B.b.aO(B.m.q(q.c),2,"0"),s,s,s,s,s,A.ad(s,s,r.d,s,s,s,s,s,s,s,s,11,s,s,B.q,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)
x=A.a1(A.d(q.d,s,s,s,s,s,D.e_W,s,s,s),1)
w=t.e
v=w?B.dI:M.mo
u=y.p
v=A.a([A.F(A.a([new A.B(Ak.iR,r,s),B.ag,x,B.aW,A.cb(s,A.u(s,A.am(v,w?B.ao:B.f,s,s,s,14),B.h,s,s,B.XL,s,32,s,s,s,s,s,32),B.E,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.c7q(t,q),s,s,s,s,s,s,s,s,s,s,s,!1,B.at)],u),B.n,s,B.d,B.e,0,s)],u)
r=q.e
if(r.length!==0){x=t.d?"Ocultar julgados":"Ver julgados"
x=A.a([B.L,A.cb(s,A.d(x.toUpperCase(),s,s,s,s,s,Q.q5,s,s,s),B.E,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.c7r(t),s,s,s,s,s,s,s,s,s,s,s,!1,B.at)],u)
if(t.d)B.c.v(x,A.a([B.L,E.p5,B.L,A.d(r,s,s,s,s,s,Ab.axY,s,s,s)],u))
B.c.v(v,x)}return A.u(s,A.w(v,B.n,s,B.d,B.e,0,B.j),B.h,s,s,new A.r(B.y,s,o,p,s,s,B.l),s,s,s,s,B.bc,s,s,s)}}
var z=a.updateTypes(["C(wo)","a9<~>()","N<v2>()","C(Jq)","p(p,wo)","c(wo)","c(Jq)","Tr(A)","C(v2)","Si(A)","Tp(A)","~()","C(Gr)","TN(A)","C(Gs)","v2(U<c,@>)","Gr(U<c,@>)","Gs(U<c,@>)"])
C.bsT.prototype={
$1(d){return d.length!==0},
$S:1}
C.e0C.prototype={
$1(d){return d.length!==0},
$S:1}
C.e0D.prototype={
$1(d){var x=A.V("^[A-Z0-9]{2,6}$",!0,!1,!1,!1)
return x.b.test(d)},
$S:1}
C.e0E.prototype={
$1(d){return A.h6(d.toLowerCase(),A.V("(^|\\s|-)([a-z\xe0-\xff])",!0,!1,!1,!1),new C.e0F(),null)},
$S:6}
C.e0F.prototype={
$1(d){return A.n(d.dB(1))+d.dB(2).toUpperCase()},
$S:14}
C.dTQ.prototype={
$0(){return A.a([],y.B)},
$S:z+2}
C.e2T.prototype={
$1(d){var x=d.dB(1)
x.toString
return x},
$S:14}
C.e1g.prototype={
$1(d){var x=A.a5(d,"\\","\\\\")
x=A.a5(x,"(","\\(")
return A.a5(x,")","\\)")},
$S:6}
C.e1h.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=A.a([],y.s)
for(x=d.split("\n"),w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){for(u=B.b.dv(x[v],A.V("\\s+",!0,!1,!1,!1)),t=u.length,s="",r=0;r<u.length;u.length===t||(0,A.J)(u),++r){q=u[r]
if(q.length===0)continue
if(s.length===0)s=q
else{p=s+" "+q
if(p.length<=e)s=p
else{o.push(s)
s=q}}}o.push(s)}return o},
$S:533}
C.deW.prototype={
$0(){var x=this.a
if(this.b)x.r=!0
else x.f=!0
x.e=null},
$S:0}
C.deX.prototype={
$0(){var x,w=this.a,v=this.b
w.d=v
x=A.cs(v.e,y.N)
w.y=x
w.r=w.f=!1},
$S:0}
C.deY.prototype={
$0(){var x=this.a
x.e=this.b
x.r=x.f=!1},
$S:0}
C.dfi.prototype={
$1(d){var x=this.a
if(x.bur(d))x=x.w!=="favoritos"||x.y.k(0,d.a)
else x=!1
return x},
$S:z+3}
C.dfj.prototype={
$1(d){return d.d.length!==0},
$S:z+0}
C.deS.prototype={
$0(){return this.a.y.H(0,this.b.a)},
$S:0}
C.deT.prototype={
$0(){return this.a.y.E(0,this.b.a)},
$S:0}
C.deV.prototype={
$0(){var x=this.a.c
x.toString
return A.dz(x)},
$S:0}
C.deU.prototype={
$0(){return this.a.IH(!0)},
$S:0}
C.df9.prototype={
$1(d){var x=this.a
return x.l(new C.df8(x,d))},
$S:2}
C.df8.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.dfa.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.dfb.prototype={
$2(d,e){return d+e.d.length},
$S:z+4}
C.dfc.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.dfd.prototype={
$1(d){return d.c},
$S:z+5}
C.dfe.prototype={
$2(d,e){var x=new C.dff()
return J.qM(x.$1(d),x.$1(e))},
$S:60}
C.dff.prototype={
$1(d){var x
if(d==="STF")x=0
else x=d==="STJ"?1:2
return x},
$S:93}
C.dfh.prototype={
$0(){var x=this.a
return x.l(new C.dfg(x,this.b))},
$S:0}
C.dfg.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.deZ.prototype={
$1(d){return B.b.p(d.b)},
$S:z+6}
C.df_.prototype={
$1(d){return d.length!==0},
$S:1}
C.df0.prototype={
$0(){return this.a.bda(this.b)},
$S:0}
C.df2.prototype={
$0(){return C.Nj(this.a)},
$S:0}
C.df1.prototype={
$0(){return this.a.IH(!0)},
$S:0}
C.deQ.prototype={
$1(d){return new A.lD(new C.deP(this.a,this.b),null)},
$S:83}
C.deP.prototype={
$2(d,e){var x,w=null,v=A.ae(d,B.Y,y.w).w,u=this.b,t=C.eaV(u.c),s=A.q(6),r=u.d,q=r.length,p=q===1?"item":"itens",o=y.p
s=A.F(A.a([A.a1(A.w(A.a([A.F(A.a([t,B.aW,A.u(w,A.d(""+q+" "+p,w,w,w,w,w,T.qa,w,w,w),B.h,w,w,new A.r(B.y,w,w,s,w,w,B.l),w,w,w,w,B.hc,w,w,w)],o),B.i,w,B.d,B.e,0,w),B.Z,A.d(u.b,w,w,w,w,w,A3.Jb,w,w,w)],o),B.n,w,B.d,B.e,0,B.j),1),A.bd(w,w,w,w,P.et,w,w,new C.deN(d),w,w,w,"Fechar",w)],o),B.n,w,B.d,B.e,0,w)
p=A.a([],o)
for(t=r.length,q=this.a,x=0;x<r.length;r.length===t||(0,A.J)(r),++x)B.c.v(p,A.a([q.bmv(u,r[x],new C.deO(e)),B.z],o))
return new A.aa(w,v.a.b*0.9,A.w(A.a([new A.B(D.a1A,s,w),E.p5,A.a1(A.bv(!0,w,p,w,w,D.b6W,w,w,B.C,!1),1)],o),B.i,w,B.d,B.e,0,B.j),w)},
$S:629}
C.deN.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.deO.prototype={
$0(){return this.a.$1(new C.deM())},
$S:0}
C.deM.prototype={
$0(){},
$S:0}
C.df4.prototype={
$0(){var x=0,w=A.m(y.H),v=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:x=2
return A.b(v.a.Of(v.b,v.c),$async$$0)
case 2:v.d.$0()
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:3}
C.df5.prototype={
$0(){return this.a.aGS(this.b,this.c,"tese")},
$S:0}
C.df6.prototype={
$0(){return this.a.aGS(this.b,this.c,"ementa")},
$S:0}
C.df7.prototype={
$0(){var x,w,v,u=this.b,t=A.a([u.b,u.x,u.c,u.gwD()],y.s)
if(u.grL().length!==0)t.push("TESE:\n"+u.grL())
x=u.r
w=x.length!==0
if((w?x:u.d).length!==0)t.push("EMENTA:\n"+(w?x:u.d))
v=new A.W(t,new C.df3(),y.U).a5(0,"\n\n")
u=this.a.c
u.toString
C.aui(u,v)},
$S:0}
C.df3.prototype={
$1(d){return d.length!==0},
$S:1}
C.deR.prototype={
$1(d){var x=this,w=x.a,v=C.euX(w.gvM())
w=w.a.d
w=A.kX(w,0,w.length,B.aZ,!1)
return new C.Tr(x.b,x.c,x.d,v,B.b.p(A.a5(w,"Art.","")),null)},
$S:z+7}
C.cb6.prototype={
$1(d){var x=A.V("\\s+",!0,!1,!1,!1)
return B.b.p(A.a5(d,x," ")).toLowerCase()},
$S:6}
C.cb3.prototype={
$0(){var x=this.a
x.e=!0
x.d=null},
$S:0}
C.cb4.prototype={
$0(){var x="explicacao",w=this.a,v=this.b
w.d=C.vJ(v.h(0,x)).length===0?"Sem explica\xe7\xe3o dispon\xedvel.":C.vJ(v.h(0,x))
w.e=!1},
$S:0}
C.cb5.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cb8.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.cb9.prototype={
$0(){return C.Nj(this.a.z)},
$S:0}
C.cba.prototype={
$0(){var x=this.b,w=A.a([x.b,x.x,x.c,x.gwD()],y.s),v=this.a
if(v.gRL())w.push("TESE:\n"+x.grL())
if(v.gRK()){v=x.r
w.push("EMENTA:\n"+(v.length!==0?v:x.d))}C.aui(this.c,new A.W(w,new C.cb7(),y.U).a5(0,"\n\n"))},
$S:0}
C.cb7.prototype={
$1(d){return d.length!==0},
$S:1}
C.dRJ.prototype={
$0(){return A.dz(this.a)},
$S:0}
C.duC.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.duD.prototype={
$0(){return this.a.d=A.a([],y.B)},
$S:0}
C.duJ.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.e.toLowerCase(),x)||B.b.k(d.c.toLowerCase(),x)||B.b.k(d.d.toLowerCase(),x)},
$S:z+8}
C.duK.prototype={
$1(d){var x=this.a
return x.l(new C.duI(x,d))},
$S:2}
C.duI.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.duG.prototype={
$0(){var x=this.a
return x.l(new C.duF(x,this.b))},
$S:0}
C.duF.prototype={
$0(){var x=this.a.f,w=this.b
if(x.k(0,w))x.H(0,w)
else x.E(0,w)},
$S:0}
C.duH.prototype={
$0(){var x=this.a,w=x.c
w.toString
x=A.bm(new C.duE(x,this.b,this.c),null,y.z)
return A.af(w,!1).al(x)},
$S:0}
C.duE.prototype={
$1(d){var x=this.a,w=x.a.c,v=this.b,u=this.c,t=J.R(v),s=t.h(v,u)
u=t.h(v,u)
x.a.toString
return new C.Si(w.toUpperCase(),s.f,u,null,null,null)},
$S:z+9}
C.duv.prototype={
$0(){var x=this.b
x.d=this.a.a
x.e=!1},
$S:0}
C.duw.prototype={
$0(){return this.a.e=!1},
$S:0}
C.dus.prototype={
$0(){var x=this.a
x.r=!0
x.w=null},
$S:0}
C.dut.prototype={
$0(){var x=this.a
x.f=this.b
x.r=!1},
$S:0}
C.duu.prototype={
$0(){var x=this.a
x.w="Falha ao carregar ac\xf3rd\xe3os"
x.f=A.a([],y.C)
x.r=!1},
$S:0}
C.duB.prototype={
$0(){return this.a.BW(!0)},
$S:0}
C.dux.prototype={
$0(){return this.a.BW(!0)},
$S:0}
C.duy.prototype={
$0(){return C.Nj(this.a.r)},
$S:0}
C.duz.prototype={
$0(){return this.a.bcN(J.v(this.b,this.c))},
$S:0}
C.duA.prototype={
$0(){return C.Nj(this.a.r)},
$S:0}
C.dur.prototype={
$1(d){return new C.Tp(this.a,null)},
$S:z+10}
C.cap.prototype={
$1(d){var x=this.a.h(0,d)
return(x==null?"":x).length!==0},
$S:1}
C.caq.prototype={
$1(d){return A.n(D.d4K.h(0,d))+"\n\n"+A.n(this.a.h(0,d))},
$S:6}
C.cao.prototype={
$1(d){return new A.lD(new C.can(this.a,this.b,this.c),null)},
$S:83}
C.can.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=y.p,i=A.a([],j)
for(x=this.b,w=A.M(x).i("bs<2>"),v=this.a,u=0;u<4;++u){t={}
s=D.crN[u]
t.a=null
r=t.a=s.a
q=r==="all"
if(q)p=new A.bs(x,w).aN(0,new C.cad())
else{p=x.h(0,r)
p.toString}t=p?new C.cae(t,v,d,x):k
p=new A.ao(16,16)
o=new A.at(D.oX,1,B.B,-1)
if(q)q=new A.bs(x,w).aN(0,new C.caf())
else{q=x.h(0,r)
q.toString}q=q?B.f:B.a4.j(0.45)
i.push(A.cb(k,A.u(B.v,A.d(s.b,k,k,k,k,k,new A.t(!0,q,k,k,k,k,10.5,B.T,k,0.6,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),B.I,k,k),B.h,k,k,new A.r(B.y,k,new A.br(o,o,o,o),new A.aC(p,p,p,p),k,k,B.l),k,k,k,k,B.f4,k,k,k),B.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,t,k,k,k,k,k,k,k,k,k,k,k,!1,B.at))}i=A.a([D.aBS,B.aa,D.aBZ,B.J,A2.uI(3.4,i,2,8,k,k,8,B.d6,!0),B.J,D.aBV,B.L],j)
for(w=["ementa","tema","tese"],t=w.length,s=this.c,u=0;u<t;++u){n=w[u]
q=x.h(0,n)
q.toString
q=q?new C.cag(e,s,n):k
p=new A.ao(16,16)
o=new A.at(D.oX,1,B.B,-1)
m=s.h(0,n)
l=x.h(0,n)
l.toString
m=Aa.e5l(B.ao,k,k,l?new C.cah(e,s,n):k,k,!1,m,k)
l=x.h(0,n)
l.toString
l=l?B.f:B.a4.j(0.45)
m=A.a([m,A.d(n.toUpperCase(),k,k,k,k,k,new A.t(!0,l,k,k,k,k,11,B.T,k,0.8,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k)],j)
l=x.h(0,n)
l.toString
if(!l)B.c.v(m,A.a([B.bJ,D.eso],j))
B.c.v(i,A.a([A.cb(k,A.u(k,A.F(m,B.i,k,B.d,B.e,0,k),B.h,k,k,new A.r(B.y,k,new A.br(o,o,o,o),new A.aC(p,p,p,p),k,k,B.l),k,k,k,k,A8.nH,k,k,k),B.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,q,k,k,k,k,k,k,k,k,k,k,k,!1,B.at),B.ai],j))}i.push(B.L)
w=A.M(s).i("bs<2>")
x=new A.bs(s,w).aN(0,new C.cai())?new C.caj(v,d,s,x):k
v=new A.bs(s,w).aN(0,new C.cak())?B.jr:D.a_h
t=A.q(16)
q=A.am(B.dI,new A.bs(s,w).aN(0,new C.cal())?B.f:B.a4,k,k,k,16)
i.push(A.cb(k,A.u(B.v,A.F(A.a([q,B.N,A.d("COPIAR SELE\xc7\xc3O",k,k,k,k,k,A.ad(k,k,new A.bs(s,w).aN(0,new C.cam())?B.f:B.a4,k,k,k,k,k,k,k,k,12,k,k,B.T,k,k,!0,k,0.8,k,k,k,k,k,k),k,k,k)],j),B.i,k,B.d,B.F,0,k),B.h,k,k,new A.r(v,k,k,t,k,k,B.l),k,48,k,k,k,k,k,k),B.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,x,k,k,k,k,k,k,k,k,k,k,k,!1,B.at))
return new A.B(D.b8b,A.w(i,B.i,k,B.d,B.F,0,B.j),k)},
$S:539}
C.cad.prototype={
$1(d){return d},
$S:63}
C.cae.prototype={
$0(){var x,w,v,u,t,s,r,q=this
A.af(q.c,!1).aK(null)
x=q.a.a
w=y.s
if(x==="all"){x=A.a([],w)
for(w=["ementa","tema","tese"],v=w.length,u=q.d,t=0;t<v;++t){s=w[t]
r=u.h(0,s)
r.toString
if(r)x.push(s)}}else x=A.a([x],w)
q.b.PI(x)},
$S:0}
C.caf.prototype={
$1(d){return d},
$S:63}
C.cag.prototype={
$0(){return this.a.$1(new C.cac(this.b,this.c))},
$S:0}
C.cac.prototype={
$0(){var x=this.a,w=this.b,v=x.h(0,w)
v.toString
v=!v
x.n(0,w,v)
return v},
$S:0}
C.cah.prototype={
$1(d){return this.a.$1(new C.cab(d,this.b,this.c))},
$S:507}
C.cab.prototype={
$0(){var x=this.a===!0
this.b.n(0,this.c,x)
return x},
$S:0}
C.cai.prototype={
$1(d){return d},
$S:63}
C.caj.prototype={
$0(){var x,w,v,u,t,s,r,q,p=this
A.af(p.b,!1).aK(null)
x=A.a([],y.s)
for(w=["ementa","tema","tese"],v=w.length,u=p.c,t=p.d,s=0;s<v;++s){r=w[s]
q=u.h(0,r)
q.toString
if(q){q=t.h(0,r)
q.toString}else q=!1
if(q)x.push(r)}p.a.PI(x)},
$S:0}
C.cak.prototype={
$1(d){return d},
$S:63}
C.cal.prototype={
$1(d){return d},
$S:63}
C.cam.prototype={
$1(d){return d},
$S:63}
C.car.prototype={
$0(){return C.Nj(this.a.x)},
$S:0}
C.cas.prototype={
$0(){var x=this.a,w=x.z
return C.Nj(w.length!==0?w:x.x)},
$S:0}
C.dGa.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dGb.prototype={
$0(){return this.a.d=A.a([],y.t)},
$S:0}
C.dGe.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.d.toLowerCase(),x)||B.b.k(d.e.toLowerCase(),x)||B.b.k(""+d.c,x)},
$S:z+12}
C.dGf.prototype={
$0(){return A.dz(this.a)},
$S:0}
C.dGg.prototype={
$1(d){var x=this.a
return x.l(new C.dGd(x,d))},
$S:2}
C.dGd.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dGc.prototype={
$0(){return this.a.bdt(this.b)},
$S:0}
C.dG9.prototype={
$1(d){var x=this.a.a.c,w=x.toUpperCase()==="STJ"?B.cA:B.k1
return new C.TN(x.toUpperCase(),this.b,w,null,null)},
$S:z+13}
C.ckp.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.ckq.prototype={
$0(){return this.a.d=A.a([],y.h)},
$S:0}
C.cks.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.d.toLowerCase(),x)||B.b.k(d.e.toLowerCase(),x)},
$S:z+14}
C.ckt.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.cku.prototype={
$1(d){var x=this.a
return x.l(new C.ckr(x,d))},
$S:2}
C.ckr.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.c7q.prototype={
$0(){var x=0,w=A.m(y.H),v,u=this,t
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:t=u.b
x=3
return A.b(A.oc(new A.mS(""+t.c+". "+t.d)),$async$$0)
case 3:t=u.a
if(t.c==null){x=1
break}t.l(new C.c7o(t))
A.fO(B.me,new C.c7p(t),y.H)
case 1:return A.k(v,w)}})
return A.l($async$$0,w)},
$S:3}
C.c7o.prototype={
$0(){return this.a.e=!0},
$S:0}
C.c7p.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new C.c7m(x))},
$S:12}
C.c7m.prototype={
$0(){return this.a.e=!1},
$S:0}
C.c7r.prototype={
$0(){var x=this.a
return x.l(new C.c7n(x))},
$S:0}
C.c7n.prototype={
$0(){var x=this.a
return x.d=!x.d},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"f5O","eL1",15)
x(C,"f5P","ePH",16)
x(C,"f5Q","ePI",17)
var v
w(v=C.ajo.prototype,"gbtB","a1p",1)
w(v,"gbiM","a_s",1)
w(C.ajl.prototype,"gbdm","bdn",11)})();(function inheritance(){var x=a.inheritMany
x(A.T,[C.Jq,C.wo,C.aaR,C.v2,C.a5V,C.Gr,C.Gs])
x(A.bA,[C.bsT,C.e0C,C.e0D,C.e0E,C.e0F,C.e2T,C.e1g,C.dfi,C.dfj,C.df9,C.dfa,C.dfc,C.dfd,C.dff,C.deZ,C.df_,C.deQ,C.df3,C.deR,C.cb6,C.cb7,C.duJ,C.duK,C.duE,C.dur,C.cap,C.caq,C.cao,C.cad,C.caf,C.cah,C.cai,C.cak,C.cal,C.cam,C.dGe,C.dGg,C.dG9,C.cks,C.cku])
x(A.c7,[C.dTQ,C.deW,C.deX,C.deY,C.deS,C.deT,C.deV,C.deU,C.df8,C.dfh,C.dfg,C.df0,C.df2,C.df1,C.deN,C.deO,C.deM,C.df4,C.df5,C.df6,C.df7,C.cb3,C.cb4,C.cb5,C.cb8,C.cb9,C.cba,C.dRJ,C.duC,C.duD,C.duI,C.duG,C.duF,C.duH,C.duv,C.duw,C.dus,C.dut,C.duu,C.duB,C.dux,C.duy,C.duz,C.duA,C.cae,C.cag,C.cac,C.cab,C.caj,C.car,C.cas,C.dGa,C.dGb,C.dGf,C.dGd,C.dGc,C.ckp,C.ckq,C.ckt,C.ckr,C.c7q,C.c7o,C.c7p,C.c7m,C.c7r,C.c7n])
x(A.cn,[C.e1h,C.dfb,C.dfe,C.deP,C.can])
x(A.Q,[C.Lu,C.Tr,C.LR,C.Si,C.Tp,C.M5,C.TN,C.aiI])
x(A.Z,[C.b0T,C.ajo,C.b18,C.b17,C.ajl,C.b1p,C.aRG,C.aNQ])})()
A.bl(b.typeUniverse,JSON.parse('{"Tr":{"Q":[],"h":[]},"Si":{"Q":[],"h":[]},"Tp":{"Q":[],"h":[]},"TN":{"Q":[],"h":[]},"aiI":{"Q":[],"h":[]},"Lu":{"Q":[],"h":[]},"b0T":{"Z":["Lu"]},"ajo":{"Z":["Tr"]},"LR":{"Q":[],"h":[]},"b18":{"Z":["LR"]},"b17":{"Z":["Si"]},"ajl":{"Z":["Tp"]},"M5":{"Q":[],"h":[]},"b1p":{"Z":["M5"]},"aRG":{"Z":["TN"]},"aNQ":{"Z":["aiI"]}}'))
var y=(function rtii(){var x=A.G
return{C:x("o<a5V>"),O:x("o<E>"),R:x("o<fQ>"),a:x("o<wo>"),G:x("o<Jq>"),E:x("o<N<+(c,p)>>"),Y:x("o<U<c,@>>"),B:x("o<v2>"),D:x("o<+(c,N<v2>)>"),L:x("o<+(c,c)>"),m:x("o<+(c,p)>"),s:x("o<c>"),t:x("o<Gr>"),h:x("o<Gs>"),n:x("o<bn>"),p:x("o<h>"),S:x("o<qw>"),_:x("o<p>"),Z:x("aaR"),T:x("N<a5V>"),I:x("N<U<c,@>>"),Q:x("N<v2>"),j:x("N<@>"),f:x("U<@,@>"),w:x("dc"),K:x("T"),k:x("v2"),F:x("op"),N:x("c"),y:x("Gr"),W:x("Gs"),M:x("W<wo>"),U:x("W<c>"),q:x("fC"),v:x("C"),z:x("@"),r:x("p"),g:x("N<@>?"),X:x("T?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ekA=new A.H("Copiar ac\xf3rd\xe3o",null,L.e9,null,null,null,null,null,null,null,null)
D.aBS=new A.bM(B.a2,null,null,D.ekA,null)
D.UF=new A.t(!0,B.ao,null,null,null,null,10,B.T,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.enF=new A.H("OU SELECIONE O QUE QUISER",null,D.UF,null,null,null,null,null,null,null,null)
D.aBV=new A.bM(B.a2,null,null,D.enF,null)
D.eg1=new A.H("Escolha uma op\xe7\xe3o r\xe1pida ou marque as partes que deseja copiar.",null,B.bx,null,null,null,null,null,null,null,null)
D.aBZ=new A.bM(B.a2,null,null,D.eg1,null)
D.aI7=new A.aC(B.aD,B.aD,A_.SE,A_.SE)
D.oX=new A.E(1,0.16470588235294117,0.16470588235294117,0.1803921568627451,B.p)
D.BF=new A.at(D.oX,1,B.B,-1)
D.aJp=new A.aE(120,1/0,0,1/0)
D.aUe=new A.E(1,0.054901960784313725,0.47843137254901963,0.3333333333333333,B.p)
D.aVg=new A.E(1,0.043137254901960784,0.3607843137254902,0.25098039215686274,B.p)
D.c6k=x([D.aUe,D.aVg,X.ZL],y.O)
D.c4p=new A.aY(B.aI,B.b2,B.O,D.c6k,B.dY,null)
D.aJW=new A.r(null,null,null,B.fd,null,D.c4p,B.l)
D.X9=new A.at(E.k2,1,B.B,-1)
D.aIO=new A.br(D.X9,B.A,B.A,B.A)
D.XI=new A.r(null,null,D.aIO,null,null,null,B.l)
D.aIM=new A.br(B.A,B.A,D.X9,B.A)
D.aKF=new A.r(B.M,null,D.aIM,null,null,null,B.l)
D.YS=new A.i4(2.2,null,null,null,null,B.ao,null,null,null,null)
D.YI=new A.cZ(B.v,null,null,D.YS,null)
D.eoe=new A.H("Nenhuma tese encontrada.",null,R.wA,null,null,null,null,null,null,null,null)
D.aRl=new A.cZ(B.v,null,null,D.eoe,null)
D.aSz=new A.i4(2.4,null,null,null,null,B.ao,null,null,null,null)
D.dVI=new A.aa(22,22,D.aSz,null)
D.euC=new A.H("Consultando Corpus927\u2026",null,B.bQ,null,null,null,null,null,null,null,null)
D.cwD=x([D.dVI,B.ag,D.euC],y.p)
D.dP0=new A.dl(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.cwD,null)
D.aRC=new A.cZ(B.v,null,null,D.dP0,null)
D.bxY=new A.a7(X.OQ,32,B.f,null,null,null)
D.aS4=new A.cZ(B.v,null,null,D.bxY,null)
D.xC=new A.E(1,0.2,0.2,0.2196078431372549,B.p)
D.a_h=new A.E(1,0.10196078431372549,0.10196078431372549,0.10980392156862745,B.p)
D.ekF=new A.H("Tema n\xe3o encontrado",null,B.h4,null,null,null,null,null,null,null,null)
D.ehD=new A.H("Talvez o link esteja quebrado ou a colet\xe2nea tenha sido reimportada.",null,K.fa,B.I,null,null,null,null,null,null,null)
D.cIz=x([D.ekF,B.ai,D.ehD],y.p)
D.b_u=new A.eb(B.C,B.d,B.e,B.i,null,B.j,null,0,D.cIz,null)
D.aYR=new A.E(1,0.13333333333333333,0.13333333333333333,0.14901960784313725,B.p)
D.b40=new A.is(1,null,null,null,D.aYR,null)
D.MZ=new A.P(0,0,0,96)
D.a0V=new A.P(10,14,10,14)
D.b62=new A.P(12,12,12,40)
D.b6W=new A.P(16,14,16,40)
D.a1A=new A.P(20,16,12,14)
D.b86=new A.P(20,16,20,20)
D.b8a=new A.P(20,20,20,24)
D.b8b=new A.P(20,20,20,32)
D.a1N=new A.P(24,8,24,32)
D.b4_=new A.is(null,null,null,null,E.k2,null)
D.a2k=new A.aN(1,B.P,D.b4_,null)
D.btp=new A.a7(I.hd,14,null,null,null,null)
D.bue=new A.a7(B.fW,16,B.ar,null,null,null)
D.buS=new A.a7(B.cb,14,B.ao,null,null,null)
D.bv0=new A.a7(B.cb,20,B.ao,null,null,null)
D.bvK=new A.a7(H.hA,14,B.a4,null,null,null)
D.a4E=new A.a7(B.cW,18,B.a4,null,null,null)
D.bwO=new A.a7(B.cb,16,B.ao,null,null,null)
D.bx5=new A.a7(I.hd,null,B.f,null,null,null)
D.byk=new A.a7(B.cj,14,B.a4,null,null,null)
D.bqS=new A.ai(61099,"MaterialIcons",!1)
D.byA=new A.a7(D.bqS,10,V.bF,null,null,null)
D.bzK=new A.a7(B.cb,20,B.ar,null,null,null)
D.bzR=new A.a7(I.hd,18,B.f,null,null,null)
D.bAe=new A.a7(B.c2,18,B.f,null,null,null)
D.aTh=new A.E(1,0.1803921568627451,0.06274509803921569,0.396078431372549,B.p)
D.a7b=x([B.cA,B.LI,D.aTh],y.O)
D.aW2=new A.E(1,0.027450980392156862,0.34901960784313724,0.5215686274509804,B.p)
D.aai=x([B.k1,D.aW2,B.ZS],y.O)
D.dFu=new A.X("ementa","S\xd3 A EMENTA")
D.dAU=new A.X("tema","S\xd3 O TEMA")
D.dCp=new A.X("tese","S\xd3 A TESE")
D.dFZ=new A.X("all","OS TR\xcaS (EMENTA + TEMA + TESE)")
D.crN=x([D.dFu,D.dAU,D.dCp,D.dFZ],y.L)
D.QJ=x([],y.a)
D.cBk=x([],y.B)
D.cBi=x([],y.t)
D.cBj=x([],y.h)
D.cB6=x([],y.m)
D.dgk={ementa:0,tema:1,tese:2}
D.d4K=new A.a4(D.dgk,["EMENTA","TEMA","TESE"],A.G("a4<c,c>"))
D.dkL=new A.B(O.qZ,D.YI,null)
D.dl1=new A.B(B.bc,B.oI,null)
D.TP=new A.aa(20,20,D.YS,null)
D.etw=new A.H("Carregando tema\u2026",null,B.bQ,null,null,null,null,null,null,null,null)
D.c5W=x([D.TP,B.ag,D.etw],y.p)
D.dOo=new A.dl(B.a9,B.aq,B.e,B.i,null,B.j,null,0,D.c5W,null)
D.dlt=new A.B(O.qZ,D.dOo,null)
D.egY=new A.H("Nenhuma edi\xe7\xe3o publicada ainda.",null,R.wA,B.I,null,null,null,null,null,null,null)
D.dlD=new A.B(Q.a0N,D.egY,null)
D.et0=new A.H("Carregando colet\xe2neas\u2026",null,B.bQ,null,null,null,null,null,null,null,null)
D.cF_=x([D.TP,B.ag,D.et0],y.p)
D.dOu=new A.dl(B.a9,B.aq,B.e,B.i,null,B.j,null,0,D.cF_,null)
D.dlI=new A.B(O.qZ,D.dOu,null)
D.efg=new A.H("Sem conte\xfado detalhado dispon\xedvel.",null,B.bQ,B.I,null,null,null,null,null,null,null)
D.dmg=new A.B(U.qY,D.efg,null)
D.dAb=new A.X("",12)
D.dBz=new A.X("",11)
D.dG2=new A.X("Pesquisas Prontas, STF","Temas organizados pelo Supremo Tribunal Federal")
D.dGq=new A.X("Pesquisas Prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a")
D.aSp=new A.i4(2,null,null,null,null,B.ar,null,null,null,null)
D.dUU=new A.aa(16,16,D.aSp,null)
D.egJ=new A.H("A IA est\xe1 preparando a explica\xe7\xe3o\u2026",null,S.mX,null,null,null,null,null,null,null,null)
D.cfR=x([D.dUU,B.ag,D.egJ],y.p)
D.dOj=new A.dl(B.a9,B.d,B.e,B.i,null,B.j,null,0,D.cfR,null)
D.deJ={de:0,da:1,do:2,das:3,dos:4,e:5}
D.dRR=new A.c0(D.deJ,6,A.G("c0<c>"))
D.dUI=new A.aa(44,null,null,null)
D.aSC=new A.i4(2.2,null,null,null,null,B.f,null,null,null,null)
D.dUX=new A.aa(20,20,D.aSC,null)
D.e_W=new A.t(!0,B.f,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_X=new A.t(!0,B.D,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1x=new A.t(!0,B.f,null,null,null,null,14,B.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1B=new A.t(!0,V.bF,null,null,null,null,9,B.T,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e28=new A.t(!0,A0.fP,null,null,null,null,10.5,B.T,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXc=new A.E(1,0.00784313725490196,0.17254901960784313,0.13333333333333333,B.p)
D.e42=new A.t(!0,D.aXc,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6s=new A.t(!0,B.a4,null,null,null,null,11,B.T,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axM=new A.t(!0,B.f,null,null,null,null,18,B.al,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eco=new A.t(!0,A0.fP,null,null,null,null,10.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecI=new A.t(!0,B.cx,null,null,null,null,null,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehm=new A.H("Nenhum ac\xf3rd\xe3o extra\xeddo",null,B.iE,null,null,null,null,null,null,null,null)
D.ebM=new A.t(!0,B.cY,null,null,null,null,13,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ejP=new A.H("Erro ao carregar ac\xf3rd\xe3os",null,D.ebM,null,null,null,null,null,null,null,null)
D.e5o=new A.t(!0,B.f,null,null,null,null,24,B.d5,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.el_=new A.H("JURISPRUD\xcaNCIA EM TESES",null,D.e5o,B.I,null,null,null,null,null,null,null)
D.els=new A.H("O portal oficial do Corpus927 (ENFAM/STJ) est\xe1 temporariamente inst\xe1vel ou fora do ar. Consulte as decis\xf5es e ac\xf3rd\xe3os para este artigo diretamente nos tribunais:",null,F.UV,null,null,null,null,null,null,null,null)
D.epl=new A.H("Nenhum tema dispon\xedvel ainda",null,B.h4,null,null,null,null,null,null,null,null)
D.epq=new A.H("Jurisprud\xeancia",null,B.iG,null,null,null,null,null,null,null,null)
D.e3v=new A.t(!0,B.bg,null,null,null,null,11,B.T,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.erq=new A.H("EXPLICA\xc7\xc3O DA IA",null,D.e3v,null,null,null,null,null,null,null,null)
D.eso=new A.H("indispon\xedvel",null,Ac.q8,null,null,null,null,null,null,null,null)
D.etl=new A.H("A jurisprud\xeancia da Constitui\xe7\xe3o Federal (e de algumas leis) n\xe3o \xe9 indexada pelo Corpus927. Consulte diretamente os portais oficiais do STF e STJ para este artigo:",null,F.UV,null,null,null,null,null,null,null,null)
D.etX=new A.H("Voc\xea ainda pode consultar diretamente no portal oficial.",null,B.bx,B.I,null,null,null,null,null,null,null)})()};
(a=>{a["RtJKJHwwQdxFg2/EK2WNeU232nQ="]=a.current})($__dart_deferred_initializers__);