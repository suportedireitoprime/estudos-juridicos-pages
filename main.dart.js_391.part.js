((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,S,G,N,H,T,A4,A5,A6,U,O,A7,V,P,W,I,A8,C={
kg(d){var w=d==null?null:B.b.p(J.a_(d))
return w==null?"":w},
b5X(d){var w
if(typeof d=="number")w=B.k.ab(d)
else{w=A.ba(C.kg(d),null)
if(w==null)w=0}return w},
eKU(d){var w,v,u,t,s=C.kg(d.h(0,"id")),r=C.kg(d.h(0,"titulo")),q=C.kg(d.h(0,"numero_processo")),p=C.kg(d.h(0,"conteudo")),o=A.a([],x.s),n=x.g.a(d.h(0,"teses"))
n=J.af(n==null?B.d8:n)
while(n.t()){w=n.gC(n)
v=w==null?null:B.b.p(J.a_(w))
o.push(v==null?"":v)}n=x.U
o=A.I(new A.X(o,new C.bta(),n),n.i("M.E"))
n=C.kg(d.h(0,"tese"))
v=C.kg(d.h(0,"ementa"))
u=C.kg(d.h(0,"descricao"))
t=C.kg(d.h(0,"situacao"))
C.kg(d.h(0,"data_publicacao"))
return new C.Jw(s,r,q,p,o,n,v,u,t,C.kg(d.h(0,"url_origem")))},
eKT(d){var w,v,u,t,s=C.kg(d.h(0,"codigo")),r=C.kg(d.h(0,"label")),q=C.kg(d.h(0,"tribunal")),p=A.a([],x.G),o=x.g.a(d.h(0,"itens"))
o=J.af(o==null?B.d8:o)
w=x.f
v=x.N
u=x.z
while(o.t()){t=o.gC(o)
if(w.b(t))p.push(C.eKU(J.cL(t,v,u)))}return new C.ws(s,r,q,p)},
eNb(d){return C.elP(d)},
elP(d){var w,v,u,t,s,r=J.Q(d),q=C.kg(r.h(d,"id"))
C.kg(r.h(d,"tribunal"))
w=C.kg(r.h(d,"ramo"))
v=C.kg(r.h(d,"assunto"))
u=C.kg(r.h(d,"titulo"))
t=C.kg(r.h(d,"slug"))
s=C.kg(r.h(d,"query_url"))
C.b5X(r.h(d,"ordem"))
return new C.v8(q,w,v,u,t,s)},
eRS(d){var w,v,u,t=J.Q(d)
C.kg(t.h(d,"id"))
C.kg(t.h(d,"tribunal"))
w=C.b5X(t.h(d,"edicao"))
v=C.kg(t.h(d,"titulo"))
u=C.kg(t.h(d,"ramo"))
C.kg(t.h(d,"data_publicacao"))
return new C.Gx(w,v,u,C.b5X(t.h(d,"total_teses")))},
eRT(d){var w=J.Q(d)
C.kg(w.h(d,"id"))
C.b5X(w.h(d,"edicao"))
return new C.Gy(C.b5X(w.h(d,"numero")),C.kg(w.h(d,"tese")),C.kg(w.h(d,"julgados")))},
ex1(d){var w,v,u,t,s,r,q,p
if(d.length===0)return""
if(!B.b.k(d,"_")){w=A.V("[a-z\xe0\xe1\xe2\xe3\xe9\xea\xed\xf3\xf4\xf5\xfa\xe7]",!0,!1,!1,!1)
w=w.b.test(d)}else w=!1
if(w)return d
w=x.s
v=x.U
u=A.I(new A.X(A.a(d.split("_"),w),new C.e2a(),v),v.i("M.E"))
if(u.length===0)return d
t=new C.e2b()
s=new C.e2c()
r=A.a([],w)
for(q=0;q<u.length;++q){p=u[q]
if(t.$1(p)&&q===0)r.push(p)
else if(D.dRV.k(0,p.toLowerCase()))r.push(p.toLowerCase())
else r.push(s.$1(p))}if(t.$1(B.c.gN(r))&&r.length>1)return B.c.gN(r)+", "+A.bV(r,1,null,x.N).a5(0," ")
return B.c.a5(r," ")},
b6H(d,e,f){var w=A.hV(1,B.b.p('"art. '+f+'" '+e),B.aZ,!0)
switch(d){case"stf":return"https://jurisprudencia.stf.jus.br/pages/search?base=acordaos&sinonimo=true&plural=true&page=1&pageSize=10&queryString="+w+"&sort=_score&sortBy=desc"
case"stj":return"https://scon.stj.jus.br/SCON/pesquisar.jsp?b=ACOR&livre="+w
default:return"https://www.jusbrasil.com.br/jurisprudencia/busca?q="+w}},
f2F(d){var w,v,u,t,s,r,q,p=A.J(x.N,x.Q)
for(w=d.length,v=0;v<d.length;d.length===w||(0,A.K)(d),++v){u=d[v]
J.b6(p.bl(0,u.c,new C.dV9()),u)}w=p.$ti.i("bo<1>")
t=A.I(new A.bo(p,w),w.i("M.E"))
B.c.em(t)
w=A.a([],x.D)
for(s=t.length,v=0;v<t.length;t.length===s||(0,A.K)(t),++v){r=t[v]
q=p.h(0,r)
q.toString
w.push(new A.W(r,q))}return w},
eyr(d){return B.b.p(A.ha(d,A.V("\\*\\*([^*]+)\\*\\*",!0,!1,!1,!1),new C.e4t(),null))},
eyk(d){var w,v,u,t,s,r,q,p=d.Q
p=p.length!==0?p:d.w
w=B.b.p(p)
p=x.N
v=A.a7(["ementa","","tema","","tese",""],p,p)
if(w.length===0)return v
for(p=A.V("\\*\\*(Ementa|Tema|Tese)\\*\\*\\s*([\\s\\S]*?)(?=\\n\\s*\\*\\*(?:Ementa|Tema|Tese)\\*\\*|$)",!1,!1,!1,!1).hf(0,w),p=new A.nZ(p.a,p.b,p.c),u=x.F,t=!1;p.t();t=!0){s=p.d
r=(s==null?u.a(s):s).b
q=r[1].toLowerCase()
r=r[2]
r.toString
v.n(0,q,C.eyr(r))}if(!t)v.n(0,"ementa",C.eyr(w))
return v},
fdp(d){var w,v,u,t,s=null,r=B.b.dv(d,A.V("(\\*\\*[^*]+\\*\\*)",!0,!1,!1,!1)),q=A.a([],x.n)
for(w=r.length,v=0;v<r.length;r.length===w||(0,A.K)(r),++v){u=r[v]
if(B.b.R(u,"**")&&B.b.cU(u,"**")&&u.length>4){t=B.b.Z(u,2,u.length-2)
q.push(new A.bq(t,s,s,B.a4,s,s,s,s,s,s,D.ecV))}else if(u.length!==0)q.push(new A.bq(u,s,s,B.a4,s,s,s,s,s,s,s))}return A.eQ(A.bD(q,s,s,s,s,s,s,s,s,s,s),s,s,s,A.ae(s,s,B.f.j(0.9),s,s,s,s,s,s,s,s,12.5,s,s,s,s,1.6,!0,s,s,s,s,s,s,s,s),s)},
f9E(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=new C.e2Q(),j=new C.e2R(),i=A.a([new A.W(e,16),D.dAh],x.m)
for(w=d.length,v=0;v<d.length;d.length===w||(0,A.K)(d),++v){u=d[v]
t=B.b.p(u.b)
if(t.length===0)continue
i.push(new A.W(u.a.toUpperCase(),11))
for(u=j.$2(t,92),t=u.length,s=0;s<u.length;u.length===t||(0,A.K)(u),++s)i.push(new A.W(u[s],11))
i.push(D.dBF)}r=A.a([],x.E)
for(q=0;w=i.length,q<w;q=p){p=q+46
r.push(B.c.e0(i,q,p>w?w:p))}if(r.length===0)r.push(D.cBe)
w=x.s
o=A.a([],w)
o.push("<< /Type /Catalog /Pages 2 0 R >>")
w=A.a([],w)
for(q=0;q<r.length;++q)w.push(""+(4+q*2)+" 0 R")
o.push("<< /Type /Pages /Kids ["+B.c.a5(w," ")+"] /Count "+r.length+" >>")
o.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
for(q=0;q<r.length;++q){o.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents "+(5+q*2)+" 0 R >>")
for(w=r[q],u=w.length,v=0,t="BT /F1 11 Tf 48 794 Td 15 TL\n";v<w.length;w.length===u||(0,A.K)(w),++v,t=n){n=w[v]
n=t+("/F1 "+n.b+" Tf ("+A.n(k.$1(n.a))+") Tj T*\n")}w=t+"ET"
m=w.charCodeAt(0)==0?w:w
o.push("<< /Length "+B.fy.bL(m).length+" >>\nstream\n"+m+"\nendstream")}l=A.a([],x._)
for(q=0,w="%PDF-1.4\n";q<o.length;q=p){l.push(B.fy.bL(w.charCodeAt(0)==0?w:w).length)
p=q+1
w+=""+p+" 0 obj\n"+o[q]+"\nendobj\n"}u=B.fy.bL(w.charCodeAt(0)==0?w:w)
t=""+(o.length+1)
w+="xref\n0 "+t+"\n0000000000 65535 f \n"
for(n=l.length,v=0;v<n;++v)w+=B.b.aQ(B.m.q(l[v]),10,"0")+" 00000 n \n"
w+="trailer\n<< /Size "+t+" /Root 1 0 R >>\nstartxref\n"+u.length+"\n%%EOF"
return new Uint8Array(A.jf(B.fy.bL(w.charCodeAt(0)==0?w:w)))},
Jw:function Jw(d,e,f,g,h,i,j,k,l,m){var _=this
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
bta:function bta(){},
ws:function ws(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ab7:function ab7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
v8:function v8(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i},
a6a:function a6a(d,e,f,g,h,i,j,k,l,m){var _=this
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
Gx:function Gx(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.r=g},
Gy:function Gy(d,e,f){this.c=d
this.d=e
this.e=f},
e2a:function e2a(){},
e2b:function e2b(){},
e2c:function e2c(){},
e2d:function e2d(){},
dV9:function dV9(){},
e4t:function e4t(){},
e2Q:function e2Q(){},
e2R:function e2R(){},
vP(d){var w=d==null?null:B.b.p(J.a_(d))
return w==null?"":w},
ec4(d){var w
if(typeof d=="number")w=B.k.ab(d)
else{w=A.ba(C.vP(d),null)
if(w==null)w=0}return w},
Nn(d){var w=0,v=A.m(x.H),u,t
var $async$Nn=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=A.jW(d)
if(t==null){w=1
break}w=3
return A.b(A.ji(t,B.ei,null),$async$Nn)
case 3:case 1:return A.k(u,v)}})
return A.l($async$Nn,v)},
auB(d,e){var w=0,v=A.m(x.H)
var $async$auB=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:w=2
return A.b(A.of(new A.mV(e)),$async$auB)
case 2:if(d.e!=null)d.a0(x.q).f.aR(A.cX(null,null,null,null,null,B.u,null,A.d("Copiado",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
return A.k(null,v)}})
return A.l($async$auB,v)},
Hw(d){var w=0,v=A.m(x.I),u,t,s,r,q,p,o,n
var $async$Hw=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=3
return A.b(d.aB(0,B.uy),$async$Hw)
case 3:o=f
n=A.a([],x.Y)
for(t=J.af(x.j.a(o)),s=x.f,r=x.N,q=x.z;t.t();){p=t.gC(t)
if(s.b(p))n.push(J.cL(p,r,q))}u=n
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Hw,v)},
dSC(d){var w,v,u,t,s=x.f
if(s.b(d))return J.cL(d,x.N,x.z)
if(typeof d=="string"&&d.length!==0)try{w=B.R.bw(0,d,null)
if(s.b(w)){s=J.cL(w,x.N,x.z)
return s}}catch(t){v=A.a2(t)
u=A.ak(t)}return B.bJ},
Vo(d,e,f,g,h,i,j){return C.f4b(d,e,f,g,h,i,j)},
f4b(b4,b5,b6,b7,b8,b9,c0){var w=0,v=A.m(x.Z),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3
var $async$Vo=A.i(function(c1,c2){if(c1===1){s.push(c2)
w=t}for(;;)switch(w){case 0:a9=A.kY(b8,0,b8.length,B.aZ,!1)
b0=B.b.p(A.a4(a9,"Art.",""))
a9=x.N
a0=A.dX([c0,c0.toLowerCase()],a9)
a1=b6.length!==0
if(a1)a0.E(0,b6)
if(b9.length!==0)a0.E(0,b9)
if(a1)a0.E(0,"estatuto-"+b6)
if(a1)a0.E(0,"lei-"+b6)
if(a1)a0.E(0,"codigo-"+b6)
a2=A.I(a0,a0.$ti.c)
a0=$.b3().b
a0===$&&A.e()
b3=J
w=3
return A.b(C.Hw(a0.a1("jurisprudencia_leis_map").av(0,"corpus_lei_id, nome_exibicao, ativo").hy("slug_local",a2)),$async$Vo)
case 3:a0=b3.af(c2)
for(;;){if(!a0.t()){a3=null
break}a3=a0.gC(a0)
if(J.E(J.r(a3,"ativo"),!0))break}r=b7.length!==0?b7:c0
q=null
w=a3==null?4:6
break
case 4:q=-1
t=8
p=null
a0=$.b3()
a1=a0.b
a1===$&&A.e()
w=11
return A.b(C.Hw(a1.a1("vade_mecum_leis").av(0,"slug, nome, numero_lei, ano_lei").jb("slug.eq."+c0+",tabela_nome.eq."+c0).c4(1)),$async$Vo)
case 11:o=c2
if(J.c_(o))p=J.ek(o)
a1=p
if(C.vP(a1==null?null:J.r(a1,"nome")).length!==0){a1=p
a4=C.vP(a1==null?null:J.r(a1,"nome"))}else a4=r
n=a4
a1=p
if(C.vP(a1==null?null:J.r(a1,"numero_lei")).length!==0){a1=p
a5=C.vP(a1==null?null:J.r(a1,"numero_lei"))}else{a1=A.V("\\d[\\d.]*",!0,!1,!1,!1).bq(b4)
a5=a1==null?null:a1.b[0]}m=a5
a0=a0.b.ax
a0===$&&A.e()
a1=p
a1=a1==null?null:J.r(a1,"ano_lei")
w=12
return A.b(a0.ru("corpus927-descobrir",A.a7(["slug_local",c0,"nome",n,"numero_lei",m,"ano_lei",a1,"apply",!0],a9,x.z)).aB(0,B.ln),$async$Vo)
case 12:l=c2
k=C.dSC(l.a)
j=J.r(k,"matched")
if(J.E(J.r(k,"confident"),!0)&&x.f.b(j)){q=C.ec4(J.r(j,"corpus_lei_id"))
r=J.am(n)!==0?n:C.vP(J.r(j,"nome"))}else r=n
t=2
w=10
break
case 8:t=7
b1=s.pop()
q=-1
w=10
break
case 7:w=2
break
case 10:w=5
break
case 6:a0=J.Q(a3)
q=C.ec4(a0.h(a3,"corpus_lei_id"))
if(C.vP(a0.h(a3,"nome_exibicao")).length!==0)r=C.vP(a0.h(a3,"nome_exibicao"))
case 5:i=A.ar(a9)
t=14
a0=$.b3().b
a0===$&&A.e()
w=17
return A.b(C.Hw(a0.a1("jurisprudencia_favoritos").av(0,"corpus_item_id").a8("slug_local",c0).a8("numero_artigo",b0)),$async$Vo)
case 17:h=c2
g=A.ar(a9)
for(a0=J.af(h);a0.t();){f=a0.gC(a0)
a1=J.r(f,"corpus_item_id")
a1=a1==null?null:B.b.p(J.a_(a1))
if(a1==null)a1=""
J.b6(g,a1)}i=g
t=2
w=16
break
case 14:t=13
b2=s.pop()
e=A.a2(b2)
d=A.ak(b2)
w=16
break
case 13:w=2
break
case 16:if(J.E(q,-1)){u=new C.ab7(r,D.QJ,0,!0,i)
w=1
break}g=$.b3().b
g===$&&A.e()
g=g.ax
g===$&&A.e()
b3=C
w=18
return A.b(g.ru("corpus927-fetch",A.a7(["corpus_lei_id",q,"numero_artigo",b0,"force",b5],a9,x.K)).aB(0,Av.a0u),$async$Vo)
case 18:k=b3.dSC(c2.a)
if(C.vP(k.h(0,"error")).length!==0)throw A.y(A.aX(C.vP(k.h(0,"error"))))
g=A.a([],x.a)
a0=x.g.a(k.h(0,"categorias"))
a0=J.af(a0==null?B.d8:a0)
a1=x.f
a7=x.z
while(a0.t()){a8=a0.gC(a0)
if(a1.b(a8))g.push(C.eKT(J.cL(a8,a9,a7)))}u=new C.ab7(r,g,C.ec4(k.h(0,"total_itens")),!1,i)
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Vo,v)},
ecB(d){var w=null,v=d==="STF"?B.bl:B.ao,u=v.j(0.18),t=A.q(6),s=A.ai(v.j(0.45),1)
return A.v(w,A.d(d,w,w,w,w,w,A.ae(w,w,v,w,w,w,w,w,w,w,w,10,w,w,B.V,w,w,!0,w,1,w,w,w,w,w,w),w,w,w),B.h,w,w,new A.t(u,w,s,t,w,w,B.l),w,w,w,w,B.hd,w,w,w)},
eR_(d,e,f,g,h,i){return new C.Lx(i,g,f,h,e,d,null)},
etK(d,e,f,g,h,i,j,k,l){var w,v,u,t=null,s=A.ad(e,B.bz,x.w).w,r=x.p,q=A.a([new A.dQ(new C.dT0(e),"Voltar",t),A.a1(A.w(A.a([A.d(f.toUpperCase(),t,t,t,t,t,A.ae(t,t,B.f.j(0.7),t,t,t,t,t,t,t,t,10,t,t,t,t,t,!0,t,2.4,t,t,t,t,t,t),t,t,t),A.d(l.toUpperCase(),t,t,t,t,t,D.axR,t,t,t)],r),B.i,t,B.d,B.e,0,B.j),1)],r)
if(h!=null){w=i?t:h
v=B.D.j(0.25)
u=i?D.dl9:D.bzZ
q.push(A.cd(t,A.v(t,u,B.h,t,t,new A.t(v,t,t,t,t,t,B.ag),t,44,t,t,t,t,t,44),B.E,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,w,t,t,t,t,t,t,t,t,t,t,t,!1,B.at))}else q.push(D.dUM)
q=A.G(q,B.i,t,B.d,B.e,0,t)
w=B.f.j(0.15)
v=A.q(16)
u=A.ai(B.f.j(0.25),1)
v=A.a([A.v(t,A.an(g,B.f,t,t,t,28),B.h,t,t,new A.t(w,t,u,v,t,t,B.l),t,56,t,t,t,t,t,56),B.z,A.d(k,t,t,t,t,t,A7.fF,B.I,t,t)],r)
if(j.length!==0)B.c.v(v,A.a([B.aa,A.d(j,t,t,t,t,t,A.ae(t,t,B.f.j(0.85),t,t,t,t,t,t,t,t,14,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),B.I,t,t)],r))
if(d!=null)B.c.v(v,A.a([B.aR,new A.b8(A1.tW,d,t)],r))
return A.v(t,A.w(A.a([new A.B(new A.P(16,s.r.b+12,16,8),q,t),new A.B(D.a1P,A.w(v,B.i,t,B.d,B.e,0,B.j),t)],r),B.i,t,B.d,B.e,0,B.j),B.h,t,t,D.aK2,t,t,t,t,t,t,t,t)},
eRp(d){return new C.LU(d,null)},
eRL(d){return new C.M9(d,null)},
Lx:function Lx(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
b1l:function b1l(d){var _=this
_.e=_.d=null
_.f=!0
_.r=!1
_.w="todos"
_.x=""
_.y=d
_.c=_.a=null},
dfw:function dfw(d,e){this.a=d
this.b=e},
dfx:function dfx(d,e){this.a=d
this.b=e},
dfy:function dfy(d,e){this.a=d
this.b=e},
dfT:function dfT(d){this.a=d},
dfU:function dfU(){},
dfs:function dfs(d,e){this.a=d
this.b=e},
dft:function dft(d,e){this.a=d
this.b=e},
dfv:function dfv(d){this.a=d},
dfu:function dfu(d){this.a=d},
dfK:function dfK(d){this.a=d},
dfJ:function dfJ(d,e){this.a=d
this.b=e},
dfL:function dfL(d){this.a=d},
dfM:function dfM(){},
dfN:function dfN(d){this.a=d},
dfO:function dfO(){},
dfP:function dfP(){},
dfQ:function dfQ(){},
dfS:function dfS(d,e){this.a=d
this.b=e},
dfR:function dfR(d,e){this.a=d
this.b=e},
dfz:function dfz(){},
dfA:function dfA(){},
dfB:function dfB(d,e){this.a=d
this.b=e},
dfD:function dfD(d){this.a=d},
dfC:function dfC(d){this.a=d},
dfq:function dfq(d,e){this.a=d
this.b=e},
dfp:function dfp(d,e){this.a=d
this.b=e},
dfn:function dfn(d){this.a=d},
dfo:function dfo(d){this.a=d},
dfm:function dfm(){},
dfF:function dfF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dfG:function dfG(d,e,f){this.a=d
this.b=e
this.c=f},
dfH:function dfH(d,e,f){this.a=d
this.b=e
this.c=f},
dfI:function dfI(d,e){this.a=d
this.b=e},
dfE:function dfE(){},
dfr:function dfr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Tt:function Tt(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajF:function ajF(){var _=this
_.d=null
_.e=!1
_.c=_.a=null},
cbE:function cbE(){},
cbB:function cbB(d){this.a=d},
cbC:function cbC(d,e){this.a=d
this.b=e},
cbD:function cbD(d){this.a=d},
cbG:function cbG(d){this.a=d},
cbH:function cbH(d){this.a=d},
cbI:function cbI(d,e,f){this.a=d
this.b=e
this.c=f},
cbF:function cbF(){},
dT0:function dT0(d){this.a=d},
LU:function LU(d,e){this.c=d
this.a=e},
b1B:function b1B(d){var _=this
_.d=null
_.e=""
_.f=d
_.c=_.a=null},
dvi:function dvi(d,e){this.a=d
this.b=e},
dvj:function dvj(d){this.a=d},
dvp:function dvp(d){this.a=d},
dvq:function dvq(d){this.a=d},
dvo:function dvo(d,e){this.a=d
this.b=e},
dvm:function dvm(d,e){this.a=d
this.b=e},
dvl:function dvl(d,e){this.a=d
this.b=e},
dvn:function dvn(d,e,f){this.a=d
this.b=e
this.c=f},
dvk:function dvk(d,e,f){this.a=d
this.b=e
this.c=f},
Sj:function Sj(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
b1A:function b1A(){var _=this
_.d=null
_.e=!0
_.f=null
_.r=!1
_.c=_.a=_.w=null},
dvb:function dvb(d,e){this.a=d
this.b=e},
dvc:function dvc(d){this.a=d},
dv8:function dv8(d){this.a=d},
dv9:function dv9(d,e){this.a=d
this.b=e},
dva:function dva(d){this.a=d},
dvh:function dvh(d){this.a=d},
dvd:function dvd(d){this.a=d},
dve:function dve(d){this.a=d},
dvf:function dvf(d,e,f){this.a=d
this.b=e
this.c=f},
dvg:function dvg(d){this.a=d},
dv7:function dv7(d){this.a=d},
Tr:function Tr(d,e){this.c=d
this.a=e},
ajB:function ajB(){this.d=$
this.c=this.a=null},
caW:function caW(d){this.a=d},
caX:function caX(d){this.a=d},
caV:function caV(d,e,f){this.a=d
this.b=e
this.c=f},
caU:function caU(d,e,f){this.a=d
this.b=e
this.c=f},
caK:function caK(){},
caL:function caL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
caM:function caM(){},
caN:function caN(d,e,f){this.a=d
this.b=e
this.c=f},
caJ:function caJ(d,e){this.a=d
this.b=e},
caO:function caO(d,e,f){this.a=d
this.b=e
this.c=f},
caI:function caI(d,e,f){this.a=d
this.b=e
this.c=f},
caP:function caP(){},
caQ:function caQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
caR:function caR(){},
caS:function caS(){},
caT:function caT(){},
caY:function caY(d){this.a=d},
caZ:function caZ(d){this.a=d},
M9:function M9(d,e){this.c=d
this.a=e},
b1S:function b1S(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
dHc:function dHc(d,e){this.a=d
this.b=e},
dHd:function dHd(d){this.a=d},
dHg:function dHg(d){this.a=d},
dHh:function dHh(d){this.a=d},
dHi:function dHi(d){this.a=d},
dHf:function dHf(d,e){this.a=d
this.b=e},
dHe:function dHe(d,e){this.a=d
this.b=e},
dHb:function dHb(d,e){this.a=d
this.b=e},
TP:function TP(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aS6:function aS6(){var _=this
_.d=null
_.e=""
_.c=_.a=null},
ckY:function ckY(d,e){this.a=d
this.b=e},
ckZ:function ckZ(d){this.a=d},
cl0:function cl0(d){this.a=d},
cl1:function cl1(d){this.a=d},
cl2:function cl2(d){this.a=d},
cl_:function cl_(d,e){this.a=d
this.b=e},
aiY:function aiY(d,e,f){this.c=d
this.d=e
this.a=f},
aOg:function aOg(){var _=this
_.e=_.d=!1
_.c=_.a=null},
c7X:function c7X(d,e){this.a=d
this.b=e},
c7V:function c7V(d){this.a=d},
c7W:function c7W(d){this.a=d},
c7T:function c7T(d){this.a=d},
c7Y:function c7Y(d){this.a=d},
c7U:function c7U(d){this.a=d}},D,X,Y,K,Z,F,E,Q,A9,Aa,Ab,L,Ac,Ad,Ae,Af,M,Ag,Ah,A_,R,Ai,Aj,Ak,Al,Am,A0,An,Ao,A1,Ap,A2,Aq,Ar,As,A3,At,Au,Av
J=c[1]
A=c[0]
B=c[2]
S=c[712]
G=c[431]
N=c[442]
H=c[678]
T=c[683]
A4=c[293]
A5=c[787]
A6=c[399]
U=c[617]
O=c[687]
A7=c[450]
V=c[354]
P=c[447]
W=c[860]
I=c[862]
A8=c[625]
C=a.updateHolder(c[9],C)
D=c[851]
X=c[843]
Y=c[852]
K=c[587]
Z=c[863]
F=c[857]
E=c[567]
Q=c[864]
A9=c[858]
Aa=c[110]
Ab=c[820]
L=c[499]
Ac=c[589]
Ad=c[865]
Ae=c[537]
Af=c[866]
M=c[686]
Ag=c[453]
Ah=c[454]
A_=c[812]
R=c[854]
Ai=c[494]
Aj=c[867]
Ak=c[508]
Al=c[868]
Am=c[577]
A0=c[422]
An=c[861]
Ao=c[224]
A1=c[772]
Ap=c[385]
A2=c[277]
Aq=c[853]
Ar=c[856]
As=c[855]
A3=c[443]
At=c[859]
Au=c[433]
Av=c[869]
C.Jw.prototype={
grP(){var w=this.f
if(!(w.length!==0)){w=this.e
w=w.length===0?"":B.c.gN(w)}return w},
gwH(){var w=this.w
if(!(w.length!==0)){w=this.e
w=w.length>1?w[1]:""}return w},
gaq(){return this.b}}
C.ws.prototype={}
C.ab7.prototype={}
C.v8.prototype={
gaq(){return this.e}}
C.a6a.prototype={
gaq(){return this.c}}
C.Gx.prototype={
gaq(){return this.d}}
C.Gy.prototype={}
C.Lx.prototype={
J(){return new C.b1l(A.ar(x.N))}}
C.b1l.prototype={
gvS(){var w,v=this.d
v=v==null?null:v.a
if(v==null){v=this.a
w=v.e
v=w.length!==0?w:v.c}return v},
a2(){this.a7()
this.IL(!1)},
IL(d){return this.bmm(d)},
bmm(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$IL=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:r.l(new C.dfw(r,d))
t=4
o=r.a
n=o.c
m=o.d
l=o.e
k=o.f
j=o.r
w=7
return A.b(C.Vo(o.w,d,j,l,m,k,n),$async$IL)
case 7:i=f
q=i
if(r.c==null){w=1
break}r.l(new C.dfx(r,q))
t=2
w=6
break
case 4:t=3
g=s.pop()
p=A.a2(g)
if(r.c==null){w=1
break}r.l(new C.dfy(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$IL,v)},
buV(d){var w,v,u=B.b.p(this.x).toLowerCase()
if(u.length===0)return!0
w=!0
if(!B.b.k(d.b.toLowerCase(),u))if(!B.b.k(d.c.toLowerCase(),u)){v=d.d
if(!B.b.k(v.toLowerCase(),u))if(!B.b.k(d.grP().toLowerCase(),u)){w=d.r
w=w.length!==0?w:v
w=B.b.k(w.toLowerCase(),u)}}return w},
gbZc(){var w,v,u,t,s,r=this.d,q=r==null?null:r.b
if(q==null)q=D.QJ
r=A.a([],x.a)
for(w=q.length,v=0;v<q.length;q.length===w||(0,A.K)(q),++v){u=q[v]
t=this.w
if(t==="todos"||t==="favoritos"||u.c===t){t=u.d
s=A.a3(t).i("X<1>")
t=A.I(new A.X(t,new C.dfT(this),s),s.i("M.E"))
r.push(new C.ws(u.a,u.b,u.c,t))}}w=x.M
r=A.I(new A.X(r,new C.dfU(),w),w.i("M.E"))
return r},
gbX6(){var w,v,u,t,s,r=A.J(x.N,x.r),q=this.d
q=q==null?null:q.b
if(q==null)q=D.QJ
w=q.length
v=0
for(;v<q.length;q.length===w||(0,A.K)(q),++v){u=q[v]
t=u.c
s=r.h(0,t)
if(s==null)s=0
r.n(0,t,s+u.d.length)}return r},
Oe(d,e){return this.bgx(d,e)},
bgx(d,e){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Oe=A.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:m=$.b3()
l=m.b
l===$&&A.e()
o=l.gaP().e.a
o=(o==null?null:o.r)==null
if(o){r.c.a0(x.q).f.aR(A.cX(null,null,null,null,null,B.u,null,A.d("Fa\xe7a login para favoritar",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
w=1
break}l=l.gaP().e.a
q=(l==null?null:l.r).a
l=e.a
p=A.ba(l,null)
t=4
o=r.y.k(0,l)
m=m.b
w=o?7:9
break
case 7:m=m.a1("jurisprudencia_favoritos").hv(0).a8("user_id",q)
o=p
w=10
return A.b(m.a8("corpus_item_id",o==null?l:o),$async$Oe)
case 10:r.l(new C.dfs(r,e))
w=8
break
case 9:m=m.a1("jurisprudencia_favoritos")
l=r.a
o=l.c
l=l.d
l=A.kY(l,0,l.length,B.aZ,!1)
w=11
return A.b(m.eP(0,A.a7(["user_id",q,"corpus_item_id",p,"categoria",d.b,"titulo",e.b,"conteudo",e.d,"url_origem",e.z,"slug_local",o,"numero_artigo",B.b.p(A.a4(l,"Art.",""))],x.N,x.X)),$async$Oe)
case 11:r.l(new C.dft(r,e))
m=r.c
if(m!=null)m.a0(x.q).f.aR(A.cX(null,null,null,null,null,B.u,null,A.d("Adicionado aos favoritos",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
case 8:t=2
w=6
break
case 4:t=3
k=s.pop()
m=r.c
if(m!=null)m.a0(x.q).f.aR(A.cX(null,null,null,null,null,B.u,null,A.d("N\xe3o foi poss\xedvel favoritar agora",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Oe,v)},
A(d){var w=null,v=A.ad(d,B.Y,x.w).w.a.a>=1024?56:16,u=this.ble()
return A.bE(w,B.L,A.w(A.a([u,A.a1(this.f?D.aRK:A.bw(!0,w,A.a([A.aQ(new A.b8(Y.oE,this.bEL(),w),w,w,w)],x.p),w,w,new A.P(v,16,v,96),w,w,B.C,!1),1)],x.p),B.i,w,B.d,B.e,0,B.j),w,w,w)},
ble(){var w,v,u,t,s=this,r=null,q=s.c
q.toString
q=A.ad(q,B.bz,x.w).w
w=C.ex1(s.gvS())
v=s.a.d
v=A.kY(v,0,v.length,B.aZ,!1)
u=x.p
v=A.a1(A.w(A.a([D.epF,A.d(w+", Art. "+B.b.p(A.a4(v,"Art.","")),r,1,B.x,r,r,B.by,r,r,r)],u),B.i,r,B.ap,B.e,0,B.j),1)
w=s.r
t=w?r:new C.dfu(s)
return A.v(r,new A.b8(B.i6,A.G(A.a([B.eA,new A.dQ(new C.dfv(s),"Voltar",r),v,A.be(r,r,r,r,w?D.dV0:D.bxe,r,r,t,r,r,r,"Atualizar cache",r),B.N],u),B.i,r,B.d,B.e,0,r),r),B.h,r,r,D.aKM,r,r,r,r,new A.P(0,q.r.b,0,0),r,r,r)},
bEL(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="Art.",f="Buscar ac\xf3rd\xe3os sobre este artigo"
if(i.e!=null)return i.bmT()
w=i.d
if(w==null)return B.ba
if(w.d){v=A.q(16)
u=A.ai(E.k3,1)
t=i.gvS()
s=i.a.d
s=A.kY(s,0,s.length,B.aZ,!1)
r=x.p
s=A.G(A.a([D.bv9,B.N,A.a1(A.d(t+", Art. "+B.b.p(A.a4(s,g,"")),h,h,h,h,h,N.bY,h,h,h),1)],r),B.i,h,B.d,B.e,0,h)
t=i.gvS()
q=i.a.d
q=A.kY(q,0,q.length,B.aZ,!1)
t=i.P8("STF",f,C.b6H("stf",t,B.b.p(A.a4(q,g,""))),B.bl)
q=i.gvS()
p=i.a.d
p=A.kY(p,0,p.length,B.aZ,!1)
return A.v(h,A.w(A.a([s,B.z,D.ety,B.a8,t,B.Z,i.P8("STJ",f,C.b6H("stj",q,B.b.p(A.a4(p,g,""))),B.ao)],r),B.n,h,B.d,B.e,0,B.j),B.h,h,h,new A.t(B.y,h,u,v,h,h,B.l),h,h,h,h,B.an,h,h,h)}o=i.gbZc()
n=i.gbX6()
v=w.c
u=""+v
t=A.bD(h,h,h,h,h,h,h,h,h,N.bY,u+" ")
s=x.p
t=A.a([A.G(A.a([D.bwX,B.aW,A.eQ(A.bD(A.a([t,A.bD(h,h,h,h,h,h,h,h,h,B.bQ,v===1?"resultado":"resultados")],x.R),h,h,h,h,h,h,h,h,h,h),h,h,h,h,h),B.bK,D.bys,B.bC,A.d(""+i.y.a,h,h,h,h,h,B.by,h,h,h)],s),B.i,h,B.d,B.e,0,h),B.z],s)
if(n.a!==0||i.y.a!==0){v=A.q(999)
r=A.ai(D.p_,1)
u=A.a([i.aMq("todos","Todos \xb7 "+u)],s)
for(q=new A.bx(n,A.N(n).i("bx<1,2>")).gT(0);q.t();){m=q.d
p=m.a
u.push(i.aMr(p,p+" \xb7 "+m.b,p))}u.push(i.aMq("favoritos","\u2665 "+i.y.a))
B.c.v(t,A.a([A.dp(A.v(h,A.G(u,B.i,h,B.d,B.e,0,h),B.h,h,h,new A.t(B.y,h,r,v,h,h,B.l),h,h,h,h,B.f4,h,h,h),h,B.E,h,h,h,h,!1,B.a9),B.z],s))}v=A.ae(h,h,B.f.j(0.45),h,h,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h)
t.push(A.d3(h,B.t,!1,h,!0,B.u,h,A.d5(),h,h,h,h,h,h,2,A.eq(h,new A.ce(4,A.q(999),D.BK),h,B.pd,h,h,h,h,!0,new A.ce(4,A.q(999),D.BK),h,h,h,h,h,B.y,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,v,"Buscar por ementa, processo\u2026",h,h,h,h,h,h,h,h,h,h,!0,!0,!1,h,D.a4G,h,h,h,h,h,h,h,h,h,h,h,h,h),B.E,!0,h,h,!0,h,!1,h,B.aT,h,h,h,h,h,h,h,h,h,1,h,h,!1,"\u2022",h,new C.dfK(i),h,h,h,!1,h,h,!1,h,!0,h,B.an,h,h,h,h,h,h,h,h,h,h,h,B.l7,!0,B.ah,h,B.b1,h,h,h,h))
t.push(B.aR)
if(o.length===0){v=A.an(B.cb,B.a6.j(0.45),h,h,h,40)
t.push(new A.B(Aq.a0S,A.w(A.a([v,B.z,A.d(i.w==="favoritos"?"Nenhum favorito ainda.":"Nenhuma jurisprud\xeancia encontrada para este artigo.",h,h,h,h,h,R.wy,B.I,h,h)],s),B.i,h,B.d,B.e,0,B.j),h))}else for(v=i.bKU(o),u=v.length,r=A.a3(o).i("X<1>"),l=0;l<v.length;v.length===u||(0,A.K)(v),++l){k=v[l]
q=A.a([A.G(A.a([C.ecB(k),B.ae,D.a2m,B.ae,A.d(""+new A.X(o,new C.dfL(k),r).bZ(0,0,new C.dfM())+" itens",h,h,h,h,h,B.dz,h,h,h)],s),B.i,h,B.d,B.e,0,h),B.Z],s)
for(p=B.c.gT(o),j=new A.jx(p,new C.dfN(k));j.t();)B.c.v(q,A.a([i.bmR(p.gC(0)),B.M],s))
q.push(B.a8)
B.c.v(t,q)}return A.w(t,B.n,h,B.d,B.e,0,B.j)},
bKU(d){var w=new A.ab(d,new C.dfO(),A.a3(d).i("ab<1,c>")).dj(0),v=A.I(w,A.N(w).c)
B.c.bg(v,new C.dfP())
return v},
aMr(d,e,f){var w,v,u,t=null,s=this.w===d,r=f!=null
if(r)w=f==="STF"?B.bl:B.ao
else w=B.c0
v=s?w:B.K
u=A.q(999)
if(s)r=r?B.f:B.D
else r=B.a6
return A.cd(t,A.v(B.v,A.d(e,t,t,t,t,t,A.ae(t,t,r,t,t,t,t,t,t,t,t,13,t,t,B.q,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),B.h,t,t,new A.t(v,t,t,u,t,t,B.l),t,36,t,t,B.nF,t,t,t),B.E,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.dfS(this,d),t,t,t,t,t,t,t,t,t,t,t,!1,B.at)},
aMq(d,e){return this.aMr(d,e,null)},
bmR(d){var w,v,u,t,s=null,r=d.d,q=new A.ab(r,new C.dfz(),A.a3(r).i("ab<1,c>")).bI(0,new C.dfA()),p=A.kb(q,4,q.$ti.i("M.E")).a5(0," \xb7 ")
q=A.q(16)
w=A.ai(E.k3,1)
v=x.p
u=A.a([A.d(d.b,s,1,B.x,s,s,L.e9,s,s,s)],v)
if(p.length!==0)B.c.v(u,A.a([B.aN,A.d(p,s,1,B.x,s,s,B.by,s,s,s)],v))
u=A.a1(A.w(u,B.n,s,B.d,B.e,0,B.j),1)
t=A.q(999)
return A.cd(s,A.v(s,A.G(A.a([u,B.ae,A.v(B.v,A.d(""+r.length,s,s,s,s,s,As.awR,s,s,s),B.h,s,Ar.Xx,new A.t(B.c0,s,s,t,s,s,B.l),s,24,s,s,F.a1X,s,s,s),B.bC,F.ET],v),B.i,s,B.d,B.e,0,s),B.h,s,s,new A.t(B.y,s,w,q,s,s,B.l),s,s,s,s,B.b7,s,s,s),B.E,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new C.dfB(this,d),s,s,s,s,s,s,s,s,s,s,s,!1,B.at)},
P8(d,e,f,g){var w=null,v=g.j(0.16),u=A.q(12),t=A.ai(g.j(0.45),1),s=x.p
return A.cd(w,A.v(w,A.G(A.a([A.a1(A.w(A.a([A.d(d,w,w,w,w,w,A.ae(w,w,g,w,w,w,w,w,w,w,w,16,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),A.d(e,w,w,w,w,w,A.ae(w,w,g.j(0.85),w,w,w,w,w,w,w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],s),B.n,w,B.d,B.e,0,B.j),1),A.an(H.hA,g,w,w,w,18)],s),B.i,w,B.d,B.e,0,w),B.h,w,w,new A.t(v,w,t,u,w,w,B.l),w,w,w,w,B.ac,w,w,w),B.E,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,new C.dfD(f),w,w,w,w,w,w,w,w,w,w,w,!1,B.at)},
bmT(){var w,v,u,t,s=this,r=null,q="Art.",p=B.m8.j(0.45),o=A.q(16),n=A.ai(B.ar.j(0.35),1),m=s.gvS(),l=s.a.d
l=A.kY(l,0,l.length,B.aZ,!1)
w=x.p
l=A.G(A.a([D.bzS,B.N,A.a1(A.d(m+", Art. "+B.b.p(A.a4(l,q,"")),r,r,r,r,r,N.bY,r,r,r),1),A.fw(D.btw,r,A9.ayG,new C.dfC(s),r)],w),B.i,r,B.d,B.e,0,r)
m=s.gvS()
v=s.a.d
v=A.kY(v,0,v.length,B.aZ,!1)
m=s.P8("STF","Pesquisar ac\xf3rd\xe3os no STF",C.b6H("stf",m,B.b.p(A.a4(v,q,""))),B.bl)
v=s.gvS()
u=s.a.d
u=A.kY(u,0,u.length,B.aZ,!1)
v=s.P8("STJ","Pesquisar ac\xf3rd\xe3os no STJ",C.b6H("stj",v,B.b.p(A.a4(u,q,""))),B.ao)
u=s.gvS()
t=s.a.d
t=A.kY(t,0,t.length,B.aZ,!1)
return A.v(r,A.w(A.a([l,B.z,D.elH,B.a8,m,B.Z,v,B.Z,s.P8("Jusbrasil","Pesquisa unificada em todos os tribunais",C.b6H("jusbrasil",u,B.b.p(A.a4(t,q,""))),B.a6)],w),B.n,r,B.d,B.e,0,B.j),B.h,r,r,new A.t(p,r,n,o,r,r,B.l),r,r,r,r,B.an,r,r,r)},
bdA(d){var w=null,v=this.c
v.toString
A.dL(B.L,w,new C.dfq(this,d),w,v,!0,!0,!0,G.dK,w,w,!1,!1,x.H)},
bmX(d,e,f){var w,v,u,t=this,s=null,r=t.y.k(0,e.a),q=A.q(16),p=A.ai(E.k3,1),o=x.p,n=A.a([],o),m=e.b
if(m.length!==0)n.push(A.d(m,s,s,s,s,s,At.UY,s,s,s))
m=e.x
if(m.length!==0){w=B.ao.j(0.15)
v=A.q(999)
u=A.ai(B.ao.j(0.35),1)
n.push(A.v(s,A.d(m.toUpperCase(),s,s,s,s,s,D.e2d,s,s,s),B.h,s,s,new A.t(w,s,u,v,s,s,B.l),s,s,s,s,B.N4,s,s,s))}n=A.a([A.cF(B.aG,n,B.aX,s,6,8)],o)
m=e.c
if(m.length!==0)B.c.v(n,A.a([B.aa,A.d(m,s,s,s,s,s,K.fa,s,s,s)],o))
n=A.a1(A.w(n,B.n,s,B.d,B.e,0,B.j),1)
m=r?"Remover favorito":"Favoritar"
w=r?B.dt:B.cj
n=A.a([A.G(A.a([n,A.be(s,s,s,s,A.an(w,r?B.cx:B.a6,s,s,s,s),s,s,new C.dfF(t,d,e,f),s,s,s,m,s)],o),B.n,s,B.d,B.e,0,s)],o)
if(e.gwH().length!==0)B.c.v(n,A.a([B.ai,A.d(e.gwH(),s,s,s,s,s,A.ae(s,s,B.f.j(0.85),s,s,s,s,s,s,s,s,14,s,s,s,s,1.55,!0,s,s,s,s,s,s,s,s),s,s,s)],o))
n.push(B.z)
o=A.a([],o)
if(e.grP().length!==0)o.push(A.a1(t.azr("Ver tese",B.cb,B.c0,B.D,new C.dfG(t,d,e)),1))
if(e.grP().length!==0){m=e.r
m=(m.length!==0?m:e.d).length!==0}else m=!1
if(m)o.push(B.N)
m=e.r
if((m.length!==0?m:e.d).length!==0)o.push(A.a1(t.azr("Ver ementa",B.bW,D.p_,B.f,new C.dfH(t,d,e)),1))
o.push(B.N)
o.push(A.a1(t.azs("Copiar",M.mm,B.K,B.f,new C.dfI(t,e),!0),1))
n.push(A.G(o,B.i,s,B.d,B.e,0,s))
return A.v(s,A.w(n,B.n,s,B.d,B.e,0,B.j),B.h,s,s,new A.t(B.y,s,p,q,s,s,B.l),s,s,s,s,B.ac,s,s,s)},
azs(d,e,f,g,h,i){var w=null,v=A.q(999),u=i?A.ai(D.xA,1):w
return A.cd(w,A.v(B.v,A.G(A.a([A.an(e,g,w,w,w,16),B.aW,new A.bS(1,B.aq,A.d(d,w,1,B.x,w,w,A.ae(w,w,g,w,w,w,w,w,w,w,w,13,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),B.i,w,B.d,B.F,0,w),B.h,w,w,new A.t(f,w,u,v,w,w,B.l),w,44,w,w,w,w,w,w),B.E,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,h,w,w,w,w,w,w,w,w,w,w,w,!1,B.at)},
azr(d,e,f,g,h){return this.azs(d,e,f,g,h,!1)},
aHe(d,e,f){var w=null,v=this.c
v.toString
A.dL(B.L,w,new C.dfr(this,d,e,f),w,v,!0,!0,!0,G.dK,w,w,!1,!1,x.H)}}
C.Tt.prototype={
J(){return new C.ajF()}}
C.ajF.prototype={
gRP(){var w=this.a,v=w.e
return(v==="tese"||v==="ambos")&&w.d.grP().length!==0},
gRO(){var w,v=this.a,u=v.e
if(!(u==="ementa"||u==="ambos"))return!1
v=v.d
w=v.r
w=w.length!==0?w:v.d
if(w.length===0)return!1
v=new C.cbE()
return!J.E(v.$1(w),v.$1(this.a.d.grP()))},
ga2Z(){var w=this.a.e
if(w==="tese")w="Tese"
else w=w==="ementa"?"Ementa":"Inteiro teor"
return w},
a1x(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$a1x=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:r.l(new C.cbB(r))
t=4
n=$.b3().b
n===$&&A.e()
n=n.ax
n===$&&A.e()
m=x.N
q=A.J(m,m)
J.bn(q,"titulo",r.a.d.b)
J.bn(q,"categoria",r.a.c.b)
J.bn(q,"tribunal",r.a.c.c)
J.bn(q,"numero_processo",r.a.d.c)
J.bn(q,"situacao",r.a.d.x)
if(r.gRP())J.bn(q,"tese",r.a.d.grP())
if(r.gRO()){m=r.a.d
l=m.r
m=l.length!==0?l:m.d
J.bn(q,"ementa",m)}J.bn(q,"descricao",r.a.d.gwH())
J.bn(q,"lei",r.a.f)
J.bn(q,"artigo","Art. "+r.a.r)
w=7
return A.b(n.ru("jurisprudencia-explicar",q).aB(0,B.nB),$async$a1x)
case 7:p=e
o=C.dSC(p.a)
if(C.vP(J.r(o,"error")).length!==0){q=A.aX(C.vP(J.r(o,"error")))
throw A.y(q)}if(r.c==null){w=1
break}r.l(new C.cbC(r,o))
t=2
w=6
break
case 4:t=3
j=s.pop()
if(r.c==null){w=1
break}r.l(new C.cbD(r))
r.c.a0(x.q).f.aR(A.cX(null,null,null,null,null,B.u,null,A.d("Falha ao gerar explica\xe7\xe3o",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a1x,v)},
a_x(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a_x=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
o=s.a
n=o.d.b
n=n.length===0?s.ga2Z():n+", "+s.ga2Z()
r=A.a([new A.W("Lei",o.f+", Art. "+o.r)],x.L)
o=s.a.d.c
if(o.length!==0)J.b6(r,new A.W("Processo",o))
if(s.a.d.gwH().length!==0)J.b6(r,new A.W("Descri\xe7\xe3o",s.a.d.gwH()))
if(s.gRP())J.b6(r,new A.W("Tese",s.a.d.grP()))
if(s.gRO()){o=s.a.d
m=o.r
o=m.length!==0?m:o.d
J.b6(r,new A.W("Ementa",o))}o=s.a.d.z
if(o.length!==0)J.b6(r,new A.W("Fonte",o))
q=C.f9E(r,n)
r=s.a
o=r.f
r=r.r
n=A.V('[\\\\/:*?"<>|]',!0,!1,!1,!1)
r=A.a4("Jurisprud\xeancia - "+o+" - Art. "+r+".pdf",n," ")
o=A.V("\\s+",!0,!1,!1,!1)
p=A.a4(r,o," ")
r=$.t0()
o=A.a([Ao.T7(q,"application/pdf",p)],x.S)
n=A.a([p],x.s)
m=s.a
w=6
return A.b(r.hF(0,A4.tN(n,o,null,"Jurisprud\xeancia, "+m.f+", Art. "+m.r)),$async$a_x)
case 6:u=1
w=5
break
case 3:u=2
k=t.pop()
r=s.c
if(r!=null)r.a0(x.q).f.aR(A.cX(null,null,null,null,null,B.u,null,A.d("Falha ao gerar PDF",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$a_x,v)},
A(d){var w,v,u,t,s,r=this,q=null,p=r.a.d,o=A.ad(d,B.Y,x.w).w,n=C.ecB(r.a.c.c),m=A.q(6),l=x.p
m=A.a([n,A.v(q,A.d(r.a.c.b,q,q,q,q,q,T.q9,q,q,q),B.h,q,q,new A.t(B.y,q,q,m,q,q,B.l),q,q,q,q,B.hd,q,q,q)],l)
n=p.x
if(n.length!==0){w=B.ao.j(0.15)
v=A.q(999)
u=A.ai(B.ao.j(0.35),1)
m.push(A.v(q,A.d(n.toUpperCase(),q,q,q,q,q,D.ecB,q,q,q),B.h,q,q,new A.t(w,q,u,v,q,q,B.l),q,q,q,q,B.N4,q,q,q))}n=A.cF(B.aG,m,B.aX,q,6,6)
m=p.b
n=A.a([n,B.Z,A.d(m.length===0?r.ga2Z():m+", "+r.ga2Z(),q,q,q,q,q,A3.Jd,q,q,q)],l)
if(p.gwH().length!==0)B.c.v(n,A.a([B.ai,A.d(p.gwH(),q,q,q,q,q,A.ae(q,q,B.f.j(0.8),q,q,q,q,q,q,q,q,14,q,q,q,q,1.5,!0,q,q,q,q,q,q,q,q),q,q,q)],l))
m=p.c
if(m.length!==0)B.c.v(n,A.a([B.ai,A.d(m,q,q,q,q,q,K.fa,q,q,q)],l))
n=A.G(A.a([A.a1(A.w(n,B.n,q,B.d,B.e,0,B.j),1),A.be(q,q,q,q,P.ew,q,q,new C.cbG(d),q,q,q,"Fechar",q)],l),B.n,q,B.d,B.e,0,q)
m=A.a([],l)
if(r.gRP()){w=r.aLS("Tese")
v=A.q(12)
u=A.ai(E.k3,1)
B.c.v(m,A.a([w,A.v(q,A.d(p.grP(),q,q,q,q,q,A.ae(q,q,B.f.j(0.9),q,q,q,q,q,q,q,q,15,q,q,q,q,1.65,!0,q,q,q,q,q,q,q,q),q,q,q),B.h,q,q,new A.t(B.y,q,u,v,q,q,B.l),q,q,q,q,B.ac,q,q,q),B.cS],l))}if(r.gRO()){w=r.aLS("Ementa")
v=p.r
v=v.length!==0?v:p.d
B.c.v(m,A.a([w,A.d(v,q,q,q,q,q,A.ae(q,q,B.f.j(0.9),q,q,q,q,q,q,q,q,15,q,q,q,q,1.65,!0,q,q,q,q,q,q,q,q),q,q,q),B.cS],l))}if(!r.gRP()&&!r.gRO())m.push(D.dmn)
if(r.e||r.d!=null){w=A.G(A.a([D.bum,B.aW,D.erG,B.ae,A.a1(A.Ee(B.ar.j(0.35),q,q),1)],l),B.i,q,B.d,B.e,0,q)
v=B.ar.j(0.06)
u=A.q(12)
t=A.ai(B.ar.j(0.35),1)
if(r.e&&r.d==null)s=D.dOp
else{s=r.d
if(s==null)s=""
s=A.d(s,q,q,q,q,q,A.ae(q,q,B.f.j(0.9),q,q,q,q,q,q,q,q,14,q,q,q,q,1.6,!0,q,q,q,q,q,q,q,q),q,q,q)}B.c.v(m,A.a([w,B.Z,A.v(q,s,B.h,q,q,new A.t(v,q,t,u,q,q,B.l),q,q,q,q,B.ac,q,q,q)],l))}m=A.a1(A.bw(!0,q,m,q,q,D.b8g,q,q,B.C,!1),1)
w=A.a([],l)
if(p.z.length!==0)w.push(r.aeI("Abrir no site",H.hA,new C.cbH(p)))
w.push(r.aeI("Baixar PDF",Au.rh,r.gbjc()))
w.push(r.axn("Explicar",B.fW,r.e?q:r.gbu5(),B.m8,B.bh))
w.push(r.aeI("Copiar tudo",M.mm,new C.cbI(r,p,d)))
return new A.aa(q,o.a.b*0.9,A.w(A.a([new A.B(D.a1C,n,q),E.p8,m,A.v(q,A.cF(B.aG,w,B.aX,q,8,8),B.h,q,q,D.XL,q,q,q,q,B.be,q,q,q)],l),B.i,q,B.d,B.e,0,B.j),q)},
aLS(d){var w=null
return new A.B(B.bk,A.G(A.a([A.d(d.toUpperCase(),w,w,w,w,w,D.e6B,w,w,w),B.ae,D.a2m],x.p),B.i,w,B.d,B.e,0,w),w)},
axn(d,e,f,g,h){var w=null,v=h==null,u=v?B.K:h,t=A.q(10)
v=v?A.ai(D.xA,1):w
return A.cd(w,A.v(B.v,A.G(A.a([A.an(e,g,w,w,w,16),B.aW,A.d(d,w,w,w,w,w,A.ae(w,w,g,w,w,w,w,w,w,w,w,13.5,w,w,B.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),B.i,w,B.d,B.F,0,w),B.h,w,D.aJv,new A.t(u,w,v,t,w,w,B.l),w,44,w,w,B.nF,w,w,w),B.E,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,w,w,w,!1,B.at)},
aeI(d,e,f){return this.axn(d,e,f,B.f,null)}}
C.LU.prototype={
J(){return new C.b1B(A.ar(x.N))}}
C.b1B.prototype={
a2(){this.a7()
this.nt()},
nt(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$nt=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
s.a.toString
q=$.b3().b
q===$&&A.e()
m=J
w=6
return A.b(C.Hw(q.a1("jurisprudencia_prontas").av(0,y.d).a8("tribunal",s.a.c.toUpperCase()).bi(0,"ramo",!0).bi(0,"assunto",!0).bi(0,"ordem",!0).bi(0,"titulo",!0)),$async$nt)
case 6:q=m.bI(e,C.f8b(),x.k)
q=A.I(q,q.$ti.i("at.E"))
p=q
r=p
if(s.c!=null)s.l(new C.dvi(s,r))
u=1
w=5
break
case 3:u=2
n=t.pop()
if(s.c!=null)s.l(new C.dvj(s))
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$nt,v)},
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.ad(d,B.Y,x.w).w.a.a>=1024?56:16,l=o.a.c.toUpperCase()==="STF"?D.dG8:D.dGw,k=B.b.p(o.e).toLowerCase(),j=o.d
if(j==null)j=D.cBs
j=J.bN(j,new C.dvp(k))
w=A.I(j,j.$ti.i("M.E"))
v=C.f2F(w)
j=o.a.c
u=B.f.j(0.95)
t=A.q(999)
s=x.p
j=C.etK(A.v(n,A.G(A.a([A.an(B.cW,B.nj.j(0.7),n,n,n,18),A.a1(A.d3(n,B.t,!1,n,!0,B.u,n,A.d5(),n,n,n,n,n,n,2,A.eq(n,B.jX,n,D.a0X,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.ae(n,n,B.nj.j(0.5),n,n,n,n,n,n,n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),"Buscar tema ou ramo",n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),B.E,!0,n,n,!0,n,!1,n,B.aT,n,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,new C.dvq(o),n,n,n,!1,n,n,!1,n,!0,n,B.an,n,n,n,n,n,n,n,n,n,n,n,D.e49,!0,B.ah,n,B.b1,n,n,n,n),1)],s),B.i,n,B.d,B.e,0,n),B.h,n,n,new A.t(u,n,n,t,n,n,B.l),n,n,n,n,B.ch,n,n,n),d,"Cole\xe7\xf5es",B.dW,n,!1,l.b,l.a.toUpperCase(),j.toUpperCase())
if(o.d==null)u=D.dlQ
else if(v.length===0){u=A.q(16)
t=A.ai(D.xA,1)
u=A.v(n,A.w(A.a([D.epA,B.ai,A.d("A cole\xe7\xe3o de "+o.a.c.toUpperCase()+" ainda n\xe3o foi importada. Pe\xe7a ao administrador para rodar a importa\xe7\xe3o.",n,n,n,n,n,K.fa,B.I,n,n)],s),B.i,n,B.d,B.e,0,B.j),B.h,n,n,new A.t(n,n,t,u,n,n,B.l),n,n,n,n,B.c1,n,n,n)}else{u=A.a([],s)
for(t=v.length,r=k.length!==0,q=0;q<v.length;v.length===t||(0,A.K)(v),++q){p=v[q]
B.c.v(u,A.a([o.bxq(p.a,p.b,r),B.z],s))}u=A.w(u,B.i,n,B.d,B.e,0,B.j)}return A.bE(n,B.L,A.bw(!0,n,A.a([j,new A.B(new A.P(m,24,m,0),A.aQ(new A.b8(Y.oE,u,n),n,n,n),n)],s),n,n,D.N_,n,n,B.C,!1),n,n,n)},
bxq(d,e,f){var w,v,u,t=null,s=f||this.f.k(0,d),r=A.q(16),q=A.ai(E.k3,1),p=A.d(d,t,t,t,t,t,B.h4,t,t,t),o=J.Q(e),n=o.gD(e),m=o.gD(e)===1?"":"s",l=x.p
m=A.a1(A.w(A.a([p,B.aN,A.d(""+n+" tema"+m,t,t,t,t,t,W.mW,t,t,t)],l),B.n,t,B.d,B.e,0,B.j),1)
p=A.a([A.cd(t,new A.B(B.fS,A.G(A.a([m,A.an(s?Ag.En:Ah.pl,B.a6,t,t,t,18)],l),B.i,t,B.d,B.e,0,t),t),B.E,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.dvm(this,d),t,t,t,t,t,t,t,t,t,t,t,!1,B.at)],l)
if(s){n=A.a([E.p8],l)
for(w=0;w<o.gD(e);++w){m=A.a([],l)
if(o.h(e,w).d.length!==0){v=o.h(e,w)
u=B.ao.j(0.85)
m.push(A.d(v.d.toUpperCase(),t,t,t,t,t,new A.u(!0,u,t,t,t,t,10.5,B.V,t,0.8,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t),t,t,t))}m.push(A.d(o.h(e,w).e,t,t,t,t,t,B.J1,t,t,t))
m=A.a([A.cd(t,new A.B(Ap.ed,A.G(A.a([new A.aN(1,B.O,A.w(m,B.n,t,B.d,B.e,0,B.j),t),F.ET],l),B.i,t,B.d,B.e,0,t),t),B.E,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.dvn(this,e,w),t,t,t,t,t,t,t,t,t,t,t,!1,B.at)],l)
if(w<o.gD(e)-1)m.push(D.b47)
B.c.v(n,m)}B.c.v(p,n)}return A.v(t,A.w(p,B.i,t,B.d,B.e,0,B.j),B.h,t,t,new A.t(B.y,t,q,r,t,t,B.l),t,t,t,t,t,t,t,t)}}
C.Sj.prototype={
J(){return new C.b1A()}}
C.b1A.prototype={
a2(){var w=this
w.a7()
w.d=w.a.e
w.a0h()},
a0h(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$a0h=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.d!=null){r.e=!1
r.C3(!1)
w=1
break}t=4
p={}
p.a=null
r.a.toString
o=$.b3().b
o===$&&A.e()
o=o.a1("jurisprudencia_prontas").av(0,y.d)
n=r.a.d
w=7
return A.b(C.Hw(o.a8("slug",A.kY(n,0,n.length,B.aZ,!1)).c4(1)),$async$a0h)
case 7:m=e
q=m
if(J.c_(q))p.a=C.elP(J.ek(q))
if(r.c==null){w=1
break}r.l(new C.dvb(p,r))
if(p.a!=null)r.C3(!1)
t=2
w=6
break
case 4:t=3
k=s.pop()
if(r.c!=null)r.l(new C.dvc(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a0h,v)},
C3(d){return this.bmw(d)},
bmw(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$C3=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.d
if(o==null){w=1
break}r.l(new C.dv8(r))
t=4
r.a.toString
w=7
return A.b(r.ZU(o,d),$async$C3)
case 7:q=f
if(r.c==null){w=1
break}r.l(new C.dv9(r,q))
t=2
w=6
break
case 4:t=3
n=s.pop()
if(r.c==null){w=1
break}r.l(new C.dva(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$C3,v)},
ZU(d,e){return this.bfe(d,e)},
bfe(a1,a2){var w=0,v=A.m(x.T),u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$ZU=A.i(function(a3,a4){if(a3===1)return A.j(a4,v)
for(;;)switch(w){case 0:d=$.b3().b
d===$&&A.e()
d=d.ax
d===$&&A.e()
t=x.N
a0=C
w=3
return A.b(d.ru("jurisprudencia-prontas-scrape",A.a7(["pesquisa_id",a1.a,"force",a2],t,x.K)).aB(0,B.nB),$async$ZU)
case 3:s=a0.dSC(a4.a)
d=A.a([],x.C)
r=x.g.a(s.h(0,"acordaos"))
r=J.af(r==null?B.d8:r)
q=x.f
p=x.z
while(r.t()){o=r.gC(r)
if(q.b(o)){n=J.cL(o,t,p)
m=n.h(0,"id")
if(m!=null)B.b.p(J.a_(m))
m=n.h(0,"ordem")
if(typeof m=="number")B.k.ab(m)
else{m=m==null?null:B.b.p(J.a_(m))
A.ba(m==null?"":m,null)}m=n.h(0,"titulo")
m=m==null?null:B.b.p(J.a_(m))
if(m==null)m=""
l=n.h(0,"orgao")
l=l==null?null:B.b.p(J.a_(l))
if(l==null)l=""
k=n.h(0,"relator")
k=k==null?null:B.b.p(J.a_(k))
if(k==null)k=""
j=n.h(0,"data_julgamento")
j=j==null?null:B.b.p(J.a_(j))
if(j==null)j=""
i=n.h(0,"data_publicacao")
if(i!=null)B.b.p(J.a_(i))
i=n.h(0,"ementa")
i=i==null?null:B.b.p(J.a_(i))
if(i==null)i=""
h=n.h(0,"url_inteiro_teor")
h=h==null?null:B.b.p(J.a_(h))
if(h==null)h=""
g=n.h(0,"observacao")
g=g==null?null:B.b.p(J.a_(g))
if(g==null)g=""
f=n.h(0,"url_pdf")
f=f==null?null:B.b.p(J.a_(f))
if(f==null)f=""
e=n.h(0,"ementa_refinada")
e=e==null?null:B.b.p(J.a_(e))
if(e==null)e=""
n=n.h(0,"observacao_refinada")
n=n==null?null:B.b.p(J.a_(n))
d.push(new C.a6a(m,l,k,j,i,h,g,f,e,n==null?"":n))}}u=d
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$ZU,v)},
A(d){var w,v,u=this,t=null,s=A.ad(d,B.Y,x.w).w.a.a>=1024?56:16,r=u.d,q=u.a.c,p=r==null,o=p?t:r.e
if(o==null)o=""
if(p)w=""
else{w=r.c
v=r.d
w=(w+(v.length!==0?" \xb7 "+v:"")).toUpperCase()}p=p?t:new C.dvh(u)
return A.bE(t,B.L,A.bw(!0,t,A.a([C.etK(t,d,"Pesquisa Pronta",B.dW,p,u.r,w,o,q.toUpperCase()),new A.B(new A.P(s,24,s,0),A.aQ(new A.b8(An.XC,u.bEM(r),t),t,t,t),t)],x.p),t,t,D.N_,t,t,B.C,!1),t,t,t)},
bEM(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(l.e)return D.dlB
if(d==null){w=A.q(16)
return A.v(k,D.b_D,B.h,k,k,new A.t(k,k,A.ai(D.xA,1),w,k,k,B.l),k,k,k,k,B.c1,k,k,k)}v=l.f
w=d.c
u=d.d
t=x.p
u=A.a([D.bv0,B.aW,A.a1(A.d(w+(u.length!==0?" \xb7 "+u:""),k,k,k,k,k,W.mW,k,k,k),1)],t)
w=v!=null
if(w){s=J.Q(v)
r=s.gD(v)
s=s.gD(v)===1?"":"S"
u.push(A.d(""+r+" AC\xd3RD\xc3O"+s,k,k,k,k,k,D.UH,k,k,k))}u=A.a([A.G(u,B.i,k,B.d,B.e,0,k),B.a8],t)
if(w)w=l.r&&J.bB(v)
else w=!0
if(w)u.push(new A.B(U.uC,A.G(A.a([D.TQ,B.ae,A.d("Buscando ac\xf3rd\xe3os no "+l.a.c.toUpperCase()+"\u2026",k,k,k,k,k,S.mV,k,k,k)],t),B.i,k,B.ap,B.e,0,k),k))
else if(l.w!=null){w=B.cx.j(0.1)
s=A.q(16)
r=A.ai(B.cx.j(0.4),1)
q=l.w
q.toString
u.push(A.v(k,A.w(A.a([D.ek3,B.aa,A.d(q,k,k,k,k,k,B.by,k,k,k),B.z,l.azA("Tentar novamente",I.he,new C.dvd(l))],t),B.n,k,B.d,B.e,0,B.j),B.h,k,k,new A.t(w,k,r,s,k,k,B.l),k,k,k,k,B.ac,k,k,k))}else{w=J.Q(v)
if(w.gae(v)){w=A.q(16)
s=A.ai(D.xA,1)
u.push(A.v(k,A.w(A.a([D.ehB,B.ai,D.eu9,B.a8,l.azA("Abrir no "+l.a.c.toUpperCase(),H.hA,new C.dve(d))],t),B.i,k,B.d,B.e,0,B.j),B.h,k,k,new A.t(k,k,s,w,k,k,B.l),k,k,k,k,B.c1,k,k,k))}else{s=A.q(16)
r=A.ai(D.p_,1)
q=A.a([],t)
for(p=0;p<w.gD(v);++p){o=A.a([A.d(w.h(v,p).c,k,1,B.x,k,k,B.iE,k,k,k)],t)
if(w.h(v,p).e.length!==0||w.h(v,p).f.length!==0){n=A.a([],t)
if(w.h(v,p).e.length!==0){m=w.h(v,p)
n.push(A.G(A.a([A.an(B.ka,B.a6,k,k,k,11),B.bC,A.d(m.e,k,k,k,k,k,F.AZ,k,k,k)],t),B.i,k,B.d,B.F,0,k))}if(w.h(v,p).f.length!==0){m=w.h(v,p)
n.push(A.G(A.a([A.an(Z.rg,B.a6,k,k,k,11),B.bC,A.d(m.f,k,k,k,k,k,F.AZ,k,k,k)],t),B.i,k,B.d,B.F,0,k))}B.c.v(o,A.a([B.aa,new A.nY(B.aG,10,0,B.aX,n,k)],t))}o=A.a([A.cd(k,new A.B(B.hz,A.G(A.a([new A.aN(1,B.O,A.w(o,B.n,k,B.d,B.e,0,B.j),k),F.ET],t),B.n,k,B.d,B.e,0,k),k),B.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.dvf(l,v,p),k,k,k,k,k,k,k,k,k,k,k,!1,B.at)],t)
if(p<w.gD(v)-1)o.push(E.p8)
B.c.v(q,o)}w=A.v(k,A.w(q,B.i,k,B.d,B.e,0,B.j),B.h,k,k,new A.t(B.y,k,r,s,k,k,B.l),k,k,k,k,k,k,k,k)
s=A.q(16)
r=A.ai(D.p_,1)
B.c.v(u,A.a([w,B.z,A.cd(k,A.v(B.v,A.G(A.a([D.bvT,B.N,new A.bS(1,B.aq,A.d("VER TUDO NO PORTAL OFICIAL DO "+l.a.c.toUpperCase(),k,1,B.x,k,k,Q.UN,k,k,k),k)],t),B.i,k,B.d,B.F,0,k),B.h,k,k,new A.t(k,k,r,s,k,k,B.l),k,k,k,k,B.fS,k,k,k),B.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.dvg(d),k,k,k,k,k,k,k,k,k,k,k,!1,B.at)],t))}}return A.w(u,B.n,k,B.d,B.e,0,B.j)},
azA(d,e,f){var w=null,v=A.q(999)
return A.cd(w,A.v(w,A.G(A.a([A.an(e,B.f,w,w,w,13),B.aW,A.d(d.toUpperCase(),w,w,w,w,w,B.axB,w,w,w)],x.p),B.i,w,B.d,B.F,0,w),B.h,w,w,new A.t(B.jr,w,w,v,w,w,B.l),w,w,w,w,B.qY,w,w,w),B.E,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,w,w,w,!1,B.at)},
bdc(d){var w=null,v=this.c
v.toString
A.dL(B.L,w,new C.dv7(d),w,v,!0,!0,!0,G.dK,w,w,!1,!1,x.H)}}
C.Tr.prototype={
J(){return new C.ajB()}}
C.ajB.prototype={
gaeL(){var w=this.d
return w===$?this.d=this.a.c:w},
PH(d){return this.bpZ(d)},
bpZ(d){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$PH=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=C.eyk(t.gaeL())
r=A.a3(d)
q=new A.eV(new A.X(d,new C.caW(s),r.i("X<1>")),new C.caX(s),r.i("eV<1,c>")).a5(0,"\n\n---\n\n")
if(q.length===0){t.c.a0(x.q).f.aR(A.cX(null,null,null,null,null,B.u,null,A.d("Nada dispon\xedvel para copiar",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
w=1
break}r=t.c
r.toString
w=3
return A.b(C.auB(r,q),$async$PH)
case 3:case 1:return A.k(u,v)}})
return A.l($async$PH,v)},
bdN(){var w,v,u,t,s,r,q=null,p=C.eyk(this.gaeL()),o=x.N,n=x.v,m=A.J(o,n)
for(w=["ementa","tema","tese"],v=w.length,u=0;u<v;++u){t=w[u]
s=p.h(0,t)
m.n(0,t,(s==null?"":s).length!==0)}r=A.a7(["ementa",!1,"tema",!1,"tese",!1],o,n)
o=this.c
o.toString
A.dL(B.L,q,new C.caV(this,m,r),q,o,!0,!0,!0,G.dK,q,q,!1,!1,x.H)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.gaeL(),m=n.Q,l=m.length!==0
m=l?m:n.w
w=n.as
w=w.length!==0?w:n.y
v=A.ad(d,B.Y,x.w).w
u=A.d(n.c,o,o,o,o,o,L.e9,o,o,o)
t=x.p
s=A.a([],t)
r=n.d
if(r.length!==0)s.push(p.ajj(Ae.nN,r))
r=n.e
if(r.length!==0)s.push(p.ajj(B.ka,r))
r=n.f
if(r.length!==0)s.push(p.ajj(Z.rg,r))
u=A.w(A.a([u,B.M,A.cF(B.aG,s,B.aX,o,4,12)],t),B.n,o,B.d,B.e,0,B.j)
s=A.a([],t)
if(m.length!==0)s.push(p.azd("Ementa",m,l?"Refinado por IA":o))
if(w.length!==0)B.c.v(s,A.a([B.a8,p.bju("Observa\xe7\xe3o",w)],t))
l=A.a1(A.bw(!0,o,s,o,o,D.b8c,o,o,B.C,!1),1)
s=n.x
r=A.a1(p.aeH("Inteiro teor",B.bW,B.jr,B.f,s.length===0?o:new C.caY(n)),1)
q=n.z
return new A.aa(o,v.a.b*0.85,A.w(A.a([new A.B(Ad.Nu,u,o),E.p8,l,A.v(o,A.G(A.a([r,B.N,A.a1(p.aeH("Baixar PDF",Af.OW,B.cx,B.f,(q.length!==0?q:s).length===0?o:new C.caZ(n)),1),B.N,A.a1(p.aeH("Copiar",M.mm,B.ar,B.D,p.gbdM()),1)],t),B.i,o,B.d,B.e,0,o),B.h,o,o,D.XL,o,o,o,o,B.mf,o,o,o)],t),B.i,o,B.d,B.e,0,B.j),o)},
ajj(d,e){var w=null
return A.G(A.a([A.an(d,B.a6,w,w,w,12),B.bC,A.d(e,w,w,w,w,w,B.dz,w,w,w)],x.p),B.i,w,B.d,B.F,0,w)},
azd(d,e,f){var w,v,u=null,t=A.q(16),s=A.ai(E.k3,1),r=x.p,q=A.a([A.d(d.toUpperCase(),u,u,u,u,u,D.UH,u,u,u),B.bK],r)
if(f!=null){w=B.ao.j(0.15)
v=A.q(999)
q.push(A.v(u,A.G(A.a([D.byI,B.bC,A.d(f.toUpperCase(),u,u,u,u,u,D.e1G,u,u,u)],r),B.i,u,B.d,B.F,0,u),B.h,u,u,new A.t(w,u,u,v,u,u,B.l),u,u,u,u,B.hd,u,u,u))}return A.v(u,A.w(A.a([A.G(q,B.i,u,B.d,B.e,0,u),B.M,C.fdp(e)],r),B.n,u,B.d,B.e,0,B.j),B.h,u,u,new A.t(B.y,u,s,t,u,u,B.l),u,u,u,u,B.ac,u,u,u)},
bju(d,e){return this.azd(d,e,null)},
aeH(d,e,f,g,h){var w=null,v=h==null,u=v?D.a_k:f,t=A.q(16),s=A.an(e,v?B.a6:g,w,w,w,16)
return A.cd(w,A.v(w,A.w(A.a([s,B.aa,A.d(d.toUpperCase(),w,w,w,w,w,A.ae(w,w,v?B.a6:g,w,w,w,w,w,w,w,w,10,w,w,B.V,w,w,!0,w,0.8,w,w,w,w,w,w),w,w,w)],x.p),B.i,w,B.d,B.F,0,B.j),B.h,w,w,new A.t(u,w,w,t,w,w,B.l),w,w,w,w,B.md,w,w,w),B.E,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,h,w,w,w,w,w,w,w,w,w,w,w,!1,B.at)}}
C.M9.prototype={
J(){return new C.b1S()}}
C.b1S.prototype={
a2(){this.a7()
this.nt()},
nt(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$nt=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
s.a.toString
q=$.b3().b
q===$&&A.e()
m=J
w=6
return A.b(C.Hw(q.a1("jurisprudencia_teses_edicoes").av(0,"id, tribunal, edicao, titulo, ramo, data_publicacao, total_teses").a8("tribunal",s.a.c.toUpperCase()).bi(0,"edicao",!1)),$async$nt)
case 6:q=m.bI(e,C.f8c(),x.y)
q=A.I(q,q.$ti.i("at.E"))
p=q
r=p
if(s.c!=null)s.l(new C.dHc(s,r))
u=1
w=5
break
case 3:u=2
n=t.pop()
if(s.c!=null)s.l(new C.dHd(s))
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$nt,v)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.w,m=A.ad(d,B.Y,n).w.a.a>=1024,l=m?56:16,k=B.b.p(p.e),j=p.d
if(j==null)j=D.cBq
k=J.bN(j,new C.dHg(k.toLowerCase()))
w=A.I(k,k.$ti.i("M.E"))
k=p.a.c.toUpperCase()==="STJ"?D.a7e:D.aam
n=A.ad(d,B.bz,n).w
j=x.p
v=A.G(A.a([new A.dQ(new C.dHh(d),"Voltar",o),A.a1(A.w(A.a([A.d("JURISPRUD\xcaNCIA",o,o,o,o,o,A.ae(o,o,B.f.j(0.7),o,o,o,o,o,o,o,o,10,o,o,o,o,o,!0,o,2.4,o,o,o,o,o,o),o,o,o),A.d("TESES DO "+p.a.c.toUpperCase(),o,o,o,o,o,D.axR,o,o,o)],j),B.i,o,B.d,B.e,0,B.j),1),A6.od],j),B.i,o,B.d,B.e,0,o)
u=B.f.j(0.15)
t=A.q(16)
s=A.ai(B.f.j(0.25),1)
r=p.a.c
u=A.v(o,A.an(r.toUpperCase()==="STJ"?B.cb:B.eg,B.f,o,o,o,32),B.h,o,o,new A.t(u,o,s,t,o,o,B.l),o,64,o,o,o,o,o,64)
t=r.toUpperCase()==="STJ"?"Superior Tribunal de Justi\xe7a, teses consolidadas por edi\xe7\xe3o":"Supremo Tribunal Federal, teses consolidadas por edi\xe7\xe3o"
t=A.d(t,o,o,o,o,o,A.ae(o,o,B.f.j(0.85),o,o,o,o,o,o,o,o,14,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),B.I,o,o)
s=B.f.j(0.95)
r=A.q(999)
k=A.v(o,A.w(A.a([new A.B(new A.P(16,n.r.b+12,16,8),v,o),new A.B(D.a1P,A.w(A.a([u,B.J,D.ele,B.aa,t,B.aR,new A.b8(A1.tW,A.v(o,A.G(A.a([A.an(B.cW,B.D.j(0.6),o,o,o,18),A.a1(A.d3(o,B.t,!1,o,!0,B.u,o,A.d5(),o,o,o,o,o,o,2,A.eq(o,B.jX,o,D.a0X,o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.ae(o,o,B.D.j(0.5),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),"Buscar edi\xe7\xe3o ou ramo do direito",o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.E,!0,o,o,!0,o,!1,o,B.aT,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.dHi(p),o,o,o,!1,o,o,!1,o,!0,o,B.an,o,o,o,o,o,o,o,o,o,o,o,D.e01,!0,B.ah,o,B.b1,o,o,o,o),1)],j),B.i,o,B.d,B.e,0,o),B.h,o,o,new A.t(s,o,o,r,o,o,B.l),o,o,o,o,B.ch,o,o,o),o)],j),B.i,o,B.d,B.e,0,B.j),o)],j),B.i,o,B.d,B.e,0,B.j),B.h,o,o,new A.t(o,o,o,D.aId,o,new A.aZ(B.aJ,B.b2,B.P,k,B.dY,o),B.l),o,o,o,o,o,o,o,o)
if(p.d==null)n=D.dkS
else if(w.length===0)n=D.dlL
else if(m){n=A.a([],j)
for(v=w.length,q=0;q<w.length;w.length===v||(0,A.K)(w),++q)n.push(p.aAr(w[q]))
n=A2.uR(4.6,n,2,14,o,o,14,B.d6,!0)}else{n=A.a([],j)
for(v=w.length,q=0;q<w.length;w.length===v||(0,A.K)(w),++q)B.c.v(n,A.a([p.aAr(w[q]),B.z],j))
n=A.w(n,B.i,o,B.d,B.e,0,B.j)}return A.bE(o,B.L,A.bw(!0,o,A.a([k,new A.B(new A.P(l,24,l,0),A.aQ(new A.b8(A5.BQ,n,o),o,o,o),o)],j),o,o,D.N_,o,o,B.C,!1),o,o,o)},
aAr(d){var w,v,u=null,t=A.q(16),s=A.ai(E.k3,1),r=this.a.c.toUpperCase()==="STJ"?D.a7e:D.aam,q=B.D.j(0.6),p=A.q(4),o=x.p
r=A.v(u,new A.aL(B.Q,u,B.X,B.u,A.a([D.aSc,A.bb(6,A.v(u,A.d("n. "+d.c,u,u,u,u,u,B.awl,u,u,u),B.h,u,u,new A.t(q,u,u,p,u,u,B.l),u,u,u,u,B.r1,u,u,u),u,u,6,u,u,u)],o),u),B.h,u,u,new A.t(u,u,u,Ai.x7,u,new A.aZ(B.aJ,B.b2,B.P,r,u,u),B.l),u,86,u,u,u,u,u,82)
p=A.d(d.d,u,2,B.x,u,u,D.e1C,u,u,u)
q=d.e
q=q.length!==0?q+" \xb7 ":""
w=d.r
v=w===1?"":"s"
return A.cd(u,A.v(u,A.G(A.a([r,A.a1(new A.B(Aj.N8,A.w(A.a([p,B.aa,A.d(q+w+" tese"+v,u,1,B.x,u,u,B.by,u,u,u)],o),B.n,u,B.ap,B.e,0,B.j),u),1),A.v(u,D.bAm,B.h,u,u,new A.t(B.y,u,A.ai(D.p_,1),u,u,u,B.ag),u,36,u,B.uA,u,u,u,36)],o),B.i,u,B.d,B.e,0,u),B.h,u,u,new A.t(B.y,u,s,t,u,u,B.l),u,u,u,u,u,u,u,u),B.E,!1,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,new C.dHe(this,d),u,u,u,u,u,u,u,u,u,u,u,!1,B.at)},
bdT(d){var w=null,v=this.c
v.toString
A.dL(B.L,w,new C.dHb(this,d),w,v,!0,!0,!0,G.dK,w,w,!1,!1,x.H)}}
C.TP.prototype={
J(){return new C.aS6()}}
C.aS6.prototype={
a2(){this.a7()
this.nt()},
nt(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$nt=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
s.a.toString
q=$.b3().b
q===$&&A.e()
m=J
w=6
return A.b(C.Hw(q.a1("jurisprudencia_teses_itens").av(0,"id, edicao_id, edicao, numero, tese, julgados").a8("tribunal",s.a.c).a8("edicao",s.a.d.c).bi(0,"numero",!0)),$async$nt)
case 6:q=m.bI(e,C.f8d(),x.W)
q=A.I(q,q.$ti.i("at.E"))
p=q
r=p
if(s.c!=null)s.l(new C.ckY(s,r))
u=1
w=5
break
case 3:u=2
n=t.pop()
if(s.c!=null)s.l(new C.ckZ(s))
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$nt,v)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.a.d,m=B.b.p(p.e),l=p.d
if(l==null)l=D.cBr
m=J.bN(l,new C.cl0(m.toLowerCase()))
w=A.I(m,m.$ti.i("M.E"))
m=A.ad(d,B.Y,x.w).w
l=A.be(o,o,o,o,P.ew,o,o,new C.cl1(d),o,o,o,"Fechar",o)
v=n.e
v=v.length!==0?" \xb7 "+v.toUpperCase():""
u=x.p
v=A.a1(A.w(A.a([A.d("EDI\xc7\xc3O N. "+n.c+v,o,1,B.x,o,o,Am.UK,o,o,o),A.d(n.d,o,1,B.x,o,o,L.e9,o,o,o)],u),B.n,o,B.d,B.e,0,B.j),1)
t=p.a.e.j(0.15)
s=A.q(999)
r=A.ai(p.a.e.j(0.4),1)
s=A.G(A.a([l,v,A.v(o,A.d(""+n.r+" teses",o,o,o,o,o,A.ae(o,o,p.a.e,o,o,o,o,o,o,o,o,11,o,o,B.q,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),B.h,o,o,new A.t(t,o,r,s,o,o,B.l),o,o,o,o,B.fu,o,o,o)],u),B.i,o,B.d,B.e,0,o)
r=A.ae(o,o,B.f.j(0.45),o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o)
r=A.w(A.a([s,B.z,A.d3(o,B.t,!1,o,!0,B.u,o,A.d5(),o,o,o,o,o,o,2,A.eq(o,new A.ce(4,A.q(999),D.BK),o,B.md,o,o,o,o,!0,new A.ce(4,A.q(999),D.BK),o,o,o,o,o,B.y,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,r,"Buscar nesta edi\xe7\xe3o\u2026",o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,D.a4G,o,o,o,o,o,o,o,o,o,o,o,o,o),B.E,!0,o,o,!0,o,!1,o,B.aT,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,new C.cl2(p),o,o,o,!1,o,o,!1,o,!0,o,B.an,o,o,o,o,o,o,o,o,o,o,o,B.l7,!0,B.ah,o,B.b1,o,o,o,o)],u),B.i,o,B.d,B.e,0,B.j)
if(p.d==null)l=D.YL
else if(w.length===0)l=D.aRt
else{l=A.a([],u)
for(v=w.length,q=0;q<w.length;w.length===v||(0,A.K)(w),++q)B.c.v(l,A.a([new C.aiY(w[q],p.a.e,o),B.M],u))
l=A.bw(!0,o,l,o,o,D.b6a,o,o,B.C,!1)}return new A.aa(o,m.a.b*0.92,A.w(A.a([new A.B(Al.a1j,r,o),E.p8,A.a1(l,1)],u),B.i,o,B.d,B.e,0,B.j),o)}}
C.aiY.prototype={
J(){return new C.aOg()}}
C.aOg.prototype={
A(d){var w,v,u,t,s=this,r=null,q=s.a,p=q.c,o=A.q(12),n=A.ai(E.k3,1)
q=A.d(B.b.aQ(B.m.q(p.c),2,"0"),r,r,r,r,r,A.ae(r,r,q.d,r,r,r,r,r,r,r,r,11,r,r,B.q,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)
w=A.a1(A.d(p.d,r,r,r,r,r,D.e00,r,r,r),1)
v=s.e
u=v?B.dI:M.mm
t=x.p
u=A.a([A.G(A.a([new A.B(Ak.iR,q,r),B.ae,w,B.aW,A.cd(r,A.v(r,A.an(u,v?B.ao:B.f,r,r,r,14),B.h,r,r,B.XO,r,32,r,r,r,r,r,32),B.E,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.c7X(s,p),r,r,r,r,r,r,r,r,r,r,r,!1,B.at)],t),B.n,r,B.d,B.e,0,r)],t)
q=p.e
if(q.length!==0){w=s.d?"Ocultar julgados":"Ver julgados"
w=A.a([B.M,A.cd(r,A.d(w.toUpperCase(),r,r,r,r,r,Q.q5,r,r,r),B.E,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new C.c7Y(s),r,r,r,r,r,r,r,r,r,r,r,!1,B.at)],t)
if(s.d)B.c.v(w,A.a([B.M,E.p8,B.M,A.d(q,r,r,r,r,r,Ab.ay3,r,r,r)],t))
B.c.v(u,w)}return A.v(r,A.w(u,B.n,r,B.d,B.e,0,B.j),B.h,r,r,new A.t(B.y,r,n,o,r,r,B.l),r,r,r,r,B.be,r,r,r)}}
var z=a.updateTypes(["C(ws)","a6<~>()","L<v8>()","C(Jw)","p(p,ws)","c(ws)","c(Jw)","Tt(A)","C(v8)","Sj(A)","Tr(A)","~()","C(Gx)","TP(A)","C(Gy)","v8(U<c,@>)","Gx(U<c,@>)","Gy(U<c,@>)"])
C.bta.prototype={
$1(d){return d.length!==0},
$S:1}
C.e2a.prototype={
$1(d){return d.length!==0},
$S:1}
C.e2b.prototype={
$1(d){var w=A.V("^[A-Z0-9]{2,6}$",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
C.e2c.prototype={
$1(d){return A.ha(d.toLowerCase(),A.V("(^|\\s|-)([a-z\xe0-\xff])",!0,!1,!1,!1),new C.e2d(),null)},
$S:6}
C.e2d.prototype={
$1(d){return A.n(d.dB(1))+d.dB(2).toUpperCase()},
$S:14}
C.dV9.prototype={
$0(){return A.a([],x.B)},
$S:z+2}
C.e4t.prototype={
$1(d){var w=d.dB(1)
w.toString
return w},
$S:14}
C.e2Q.prototype={
$1(d){var w=A.a4(d,"\\","\\\\")
w=A.a4(w,"(","\\(")
return A.a4(w,")","\\)")},
$S:6}
C.e2R.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=A.a([],x.s)
for(w=d.split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,A.K)(w),++u){for(t=B.b.dv(w[u],A.V("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,A.K)(t),++q){p=t[q]
if(p.length===0)continue
if(r.length===0)r=p
else{o=r+" "+p
if(o.length<=e)r=o
else{n.push(r)
r=p}}}n.push(r)}return n},
$S:458}
C.dfw.prototype={
$0(){var w=this.a
if(this.b)w.r=!0
else w.f=!0
w.e=null},
$S:0}
C.dfx.prototype={
$0(){var w,v=this.a,u=this.b
v.d=u
w=A.ct(u.e,x.N)
v.y=w
v.r=v.f=!1},
$S:0}
C.dfy.prototype={
$0(){var w=this.a
w.e=this.b
w.r=w.f=!1},
$S:0}
C.dfT.prototype={
$1(d){var w=this.a
if(w.buV(d))w=w.w!=="favoritos"||w.y.k(0,d.a)
else w=!1
return w},
$S:z+3}
C.dfU.prototype={
$1(d){return d.d.length!==0},
$S:z+0}
C.dfs.prototype={
$0(){return this.a.y.H(0,this.b.a)},
$S:0}
C.dft.prototype={
$0(){return this.a.y.E(0,this.b.a)},
$S:0}
C.dfv.prototype={
$0(){var w=this.a.c
w.toString
return A.dt(w)},
$S:0}
C.dfu.prototype={
$0(){return this.a.IL(!0)},
$S:0}
C.dfK.prototype={
$1(d){var w=this.a
return w.l(new C.dfJ(w,d))},
$S:3}
C.dfJ.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.dfL.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.dfM.prototype={
$2(d,e){return d+e.d.length},
$S:z+4}
C.dfN.prototype={
$1(d){return d.c===this.a},
$S:z+0}
C.dfO.prototype={
$1(d){return d.c},
$S:z+5}
C.dfP.prototype={
$2(d,e){var w=new C.dfQ()
return J.qQ(w.$1(d),w.$1(e))},
$S:58}
C.dfQ.prototype={
$1(d){var w
if(d==="STF")w=0
else w=d==="STJ"?1:2
return w},
$S:94}
C.dfS.prototype={
$0(){var w=this.a
return w.l(new C.dfR(w,this.b))},
$S:0}
C.dfR.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.dfz.prototype={
$1(d){return B.b.p(d.b)},
$S:z+6}
C.dfA.prototype={
$1(d){return d.length!==0},
$S:1}
C.dfB.prototype={
$0(){return this.a.bdA(this.b)},
$S:0}
C.dfD.prototype={
$0(){return C.Nn(this.a)},
$S:0}
C.dfC.prototype={
$0(){return this.a.IL(!0)},
$S:0}
C.dfq.prototype={
$1(d){return new A.lC(new C.dfp(this.a,this.b),null)},
$S:80}
C.dfp.prototype={
$2(d,e){var w,v=null,u=A.ad(d,B.Y,x.w).w,t=this.b,s=C.ecB(t.c),r=A.q(6),q=t.d,p=q.length,o=p===1?"item":"itens",n=x.p
r=A.G(A.a([A.a1(A.w(A.a([A.G(A.a([s,B.aW,A.v(v,A.d(""+p+" "+o,v,v,v,v,v,T.q9,v,v,v),B.h,v,v,new A.t(B.y,v,v,r,v,v,B.l),v,v,v,v,B.hd,v,v,v)],n),B.i,v,B.d,B.e,0,v),B.Z,A.d(t.b,v,v,v,v,v,A3.Jd,v,v,v)],n),B.n,v,B.d,B.e,0,B.j),1),A.be(v,v,v,v,P.ew,v,v,new C.dfn(d),v,v,v,"Fechar",v)],n),B.n,v,B.d,B.e,0,v)
o=A.a([],n)
for(s=q.length,p=this.a,w=0;w<q.length;q.length===s||(0,A.K)(q),++w)B.c.v(o,A.a([p.bmX(t,q[w],new C.dfo(e)),B.z],n))
return new A.aa(v,u.a.b*0.9,A.w(A.a([new A.B(D.a1C,r,v),E.p8,A.a1(A.bw(!0,v,o,v,v,D.b73,v,v,B.C,!1),1)],n),B.i,v,B.d,B.e,0,B.j),v)},
$S:670}
C.dfn.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
C.dfo.prototype={
$0(){return this.a.$1(new C.dfm())},
$S:0}
C.dfm.prototype={
$0(){},
$S:0}
C.dfF.prototype={
$0(){var w=0,v=A.m(x.H),u=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.a.Oe(u.b,u.c),$async$$0)
case 2:u.d.$0()
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:2}
C.dfG.prototype={
$0(){return this.a.aHe(this.b,this.c,"tese")},
$S:0}
C.dfH.prototype={
$0(){return this.a.aHe(this.b,this.c,"ementa")},
$S:0}
C.dfI.prototype={
$0(){var w,v,u,t=this.b,s=A.a([t.b,t.x,t.c,t.gwH()],x.s)
if(t.grP().length!==0)s.push("TESE:\n"+t.grP())
w=t.r
v=w.length!==0
if((v?w:t.d).length!==0)s.push("EMENTA:\n"+(v?w:t.d))
u=new A.X(s,new C.dfE(),x.U).a5(0,"\n\n")
t=this.a.c
t.toString
C.auB(t,u)},
$S:0}
C.dfE.prototype={
$1(d){return d.length!==0},
$S:1}
C.dfr.prototype={
$1(d){var w=this,v=w.a,u=C.ex1(v.gvS())
v=v.a.d
v=A.kY(v,0,v.length,B.aZ,!1)
return new C.Tt(w.b,w.c,w.d,u,B.b.p(A.a4(v,"Art.","")),null)},
$S:z+7}
C.cbE.prototype={
$1(d){var w=A.V("\\s+",!0,!1,!1,!1)
return B.b.p(A.a4(d,w," ")).toLowerCase()},
$S:6}
C.cbB.prototype={
$0(){var w=this.a
w.e=!0
w.d=null},
$S:0}
C.cbC.prototype={
$0(){var w="explicacao",v=this.a,u=this.b
v.d=C.vP(u.h(0,w)).length===0?"Sem explica\xe7\xe3o dispon\xedvel.":C.vP(u.h(0,w))
v.e=!1},
$S:0}
C.cbD.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cbG.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
C.cbH.prototype={
$0(){return C.Nn(this.a.z)},
$S:0}
C.cbI.prototype={
$0(){var w=this.b,v=A.a([w.b,w.x,w.c,w.gwH()],x.s),u=this.a
if(u.gRP())v.push("TESE:\n"+w.grP())
if(u.gRO()){u=w.r
v.push("EMENTA:\n"+(u.length!==0?u:w.d))}C.auB(this.c,new A.X(v,new C.cbF(),x.U).a5(0,"\n\n"))},
$S:0}
C.cbF.prototype={
$1(d){return d.length!==0},
$S:1}
C.dT0.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.dvi.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dvj.prototype={
$0(){return this.a.d=A.a([],x.B)},
$S:0}
C.dvp.prototype={
$1(d){var w=this.a
return w.length===0||B.b.k(d.e.toLowerCase(),w)||B.b.k(d.c.toLowerCase(),w)||B.b.k(d.d.toLowerCase(),w)},
$S:z+8}
C.dvq.prototype={
$1(d){var w=this.a
return w.l(new C.dvo(w,d))},
$S:3}
C.dvo.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dvm.prototype={
$0(){var w=this.a
return w.l(new C.dvl(w,this.b))},
$S:0}
C.dvl.prototype={
$0(){var w=this.a.f,v=this.b
if(w.k(0,v))w.H(0,v)
else w.E(0,v)},
$S:0}
C.dvn.prototype={
$0(){var w=this.a,v=w.c
v.toString
w=A.bm(new C.dvk(w,this.b,this.c),null,x.z)
return A.ag(v,!1).al(w)},
$S:0}
C.dvk.prototype={
$1(d){var w=this.a,v=w.a.c,u=this.b,t=this.c,s=J.Q(u),r=s.h(u,t)
t=s.h(u,t)
w.a.toString
return new C.Sj(v.toUpperCase(),r.f,t,null,null,null)},
$S:z+9}
C.dvb.prototype={
$0(){var w=this.b
w.d=this.a.a
w.e=!1},
$S:0}
C.dvc.prototype={
$0(){return this.a.e=!1},
$S:0}
C.dv8.prototype={
$0(){var w=this.a
w.r=!0
w.w=null},
$S:0}
C.dv9.prototype={
$0(){var w=this.a
w.f=this.b
w.r=!1},
$S:0}
C.dva.prototype={
$0(){var w=this.a
w.w="Falha ao carregar ac\xf3rd\xe3os"
w.f=A.a([],x.C)
w.r=!1},
$S:0}
C.dvh.prototype={
$0(){return this.a.C3(!0)},
$S:0}
C.dvd.prototype={
$0(){return this.a.C3(!0)},
$S:0}
C.dve.prototype={
$0(){return C.Nn(this.a.r)},
$S:0}
C.dvf.prototype={
$0(){return this.a.bdc(J.r(this.b,this.c))},
$S:0}
C.dvg.prototype={
$0(){return C.Nn(this.a.r)},
$S:0}
C.dv7.prototype={
$1(d){return new C.Tr(this.a,null)},
$S:z+10}
C.caW.prototype={
$1(d){var w=this.a.h(0,d)
return(w==null?"":w).length!==0},
$S:1}
C.caX.prototype={
$1(d){return A.n(D.d4U.h(0,d))+"\n\n"+A.n(this.a.h(0,d))},
$S:6}
C.caV.prototype={
$1(d){return new A.lC(new C.caU(this.a,this.b,this.c),null)},
$S:80}
C.caU.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=x.p,h=A.a([],i)
for(w=this.b,v=A.N(w).i("bp<2>"),u=this.a,t=0;t<4;++t){s={}
r=D.crY[t]
s.a=null
q=s.a=r.a
p=q==="all"
if(p)o=new A.bp(w,v).aO(0,new C.caK())
else{o=w.h(0,q)
o.toString}s=o?new C.caL(s,u,d,w):j
o=new A.ao(16,16)
n=new A.av(D.p_,1,B.B,-1)
if(p)p=new A.bp(w,v).aO(0,new C.caM())
else{p=w.h(0,q)
p.toString}p=p?B.f:B.a6.j(0.45)
h.push(A.cd(j,A.v(B.v,A.d(r.b,j,j,j,j,j,new A.u(!0,p,j,j,j,j,10.5,B.V,j,0.6,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j),B.I,j,j),B.h,j,j,new A.t(B.y,j,new A.br(n,n,n,n),new A.aB(o,o,o,o),j,j,B.l),j,j,j,j,B.f5,j,j,j),B.E,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,s,j,j,j,j,j,j,j,j,j,j,j,!1,B.at))}h=A.a([D.aBY,B.aa,D.aC4,B.J,A2.uR(3.4,h,2,8,j,j,8,B.d6,!0),B.J,D.aC0,B.M],i)
for(v=["ementa","tema","tese"],s=v.length,r=this.c,t=0;t<s;++t){m=v[t]
p=w.h(0,m)
p.toString
p=p?new C.caN(e,r,m):j
o=new A.ao(16,16)
n=new A.av(D.p_,1,B.B,-1)
l=r.h(0,m)
k=w.h(0,m)
k.toString
l=Aa.e6Y(B.ao,j,j,k?new C.caO(e,r,m):j,j,!1,l,j)
k=w.h(0,m)
k.toString
k=k?B.f:B.a6.j(0.45)
l=A.a([l,A.d(m.toUpperCase(),j,j,j,j,j,new A.u(!0,k,j,j,j,j,11,B.V,j,0.8,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j)],i)
k=w.h(0,m)
k.toString
if(!k)B.c.v(l,A.a([B.bK,D.esB],i))
B.c.v(h,A.a([A.cd(j,A.v(j,A.G(l,B.i,j,B.d,B.e,0,j),B.h,j,j,new A.t(B.y,j,new A.br(n,n,n,n),new A.aB(o,o,o,o),j,j,B.l),j,j,j,j,A8.nG,j,j,j),B.E,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,p,j,j,j,j,j,j,j,j,j,j,j,!1,B.at),B.ai],i))}h.push(B.M)
v=A.N(r).i("bp<2>")
w=new A.bp(r,v).aO(0,new C.caP())?new C.caQ(u,d,r,w):j
u=new A.bp(r,v).aO(0,new C.caR())?B.jr:D.a_k
s=A.q(16)
p=A.an(B.dI,new A.bp(r,v).aO(0,new C.caS())?B.f:B.a6,j,j,j,16)
h.push(A.cd(j,A.v(B.v,A.G(A.a([p,B.N,A.d("COPIAR SELE\xc7\xc3O",j,j,j,j,j,A.ae(j,j,new A.bp(r,v).aO(0,new C.caT())?B.f:B.a6,j,j,j,j,j,j,j,j,12,j,j,B.V,j,j,!0,j,0.8,j,j,j,j,j,j),j,j,j)],i),B.i,j,B.d,B.F,0,j),B.h,j,j,new A.t(u,j,j,s,j,j,B.l),j,48,j,j,j,j,j,j),B.E,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,w,j,j,j,j,j,j,j,j,j,j,j,!1,B.at))
return new A.B(D.b8h,A.w(h,B.i,j,B.d,B.F,0,B.j),j)},
$S:477}
C.caK.prototype={
$1(d){return d},
$S:53}
C.caL.prototype={
$0(){var w,v,u,t,s,r,q,p=this
A.ag(p.c,!1).aK(null)
w=p.a.a
v=x.s
if(w==="all"){w=A.a([],v)
for(v=["ementa","tema","tese"],u=v.length,t=p.d,s=0;s<u;++s){r=v[s]
q=t.h(0,r)
q.toString
if(q)w.push(r)}}else w=A.a([w],v)
p.b.PH(w)},
$S:0}
C.caM.prototype={
$1(d){return d},
$S:53}
C.caN.prototype={
$0(){return this.a.$1(new C.caJ(this.b,this.c))},
$S:0}
C.caJ.prototype={
$0(){var w=this.a,v=this.b,u=w.h(0,v)
u.toString
u=!u
w.n(0,v,u)
return u},
$S:0}
C.caO.prototype={
$1(d){return this.a.$1(new C.caI(d,this.b,this.c))},
$S:505}
C.caI.prototype={
$0(){var w=this.a===!0
this.b.n(0,this.c,w)
return w},
$S:0}
C.caP.prototype={
$1(d){return d},
$S:53}
C.caQ.prototype={
$0(){var w,v,u,t,s,r,q,p,o=this
A.ag(o.b,!1).aK(null)
w=A.a([],x.s)
for(v=["ementa","tema","tese"],u=v.length,t=o.c,s=o.d,r=0;r<u;++r){q=v[r]
p=t.h(0,q)
p.toString
if(p){p=s.h(0,q)
p.toString}else p=!1
if(p)w.push(q)}o.a.PH(w)},
$S:0}
C.caR.prototype={
$1(d){return d},
$S:53}
C.caS.prototype={
$1(d){return d},
$S:53}
C.caT.prototype={
$1(d){return d},
$S:53}
C.caY.prototype={
$0(){return C.Nn(this.a.x)},
$S:0}
C.caZ.prototype={
$0(){var w=this.a,v=w.z
return C.Nn(v.length!==0?v:w.x)},
$S:0}
C.dHc.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dHd.prototype={
$0(){return this.a.d=A.a([],x.t)},
$S:0}
C.dHg.prototype={
$1(d){var w=this.a
return w.length===0||B.b.k(d.d.toLowerCase(),w)||B.b.k(d.e.toLowerCase(),w)||B.b.k(""+d.c,w)},
$S:z+12}
C.dHh.prototype={
$0(){return A.dt(this.a)},
$S:0}
C.dHi.prototype={
$1(d){var w=this.a
return w.l(new C.dHf(w,d))},
$S:3}
C.dHf.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dHe.prototype={
$0(){return this.a.bdT(this.b)},
$S:0}
C.dHb.prototype={
$1(d){var w=this.a.a.c,v=w.toUpperCase()==="STJ"?B.cA:B.k2
return new C.TP(w.toUpperCase(),this.b,v,null,null)},
$S:z+13}
C.ckY.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.ckZ.prototype={
$0(){return this.a.d=A.a([],x.h)},
$S:0}
C.cl0.prototype={
$1(d){var w=this.a
return w.length===0||B.b.k(d.d.toLowerCase(),w)||B.b.k(d.e.toLowerCase(),w)},
$S:z+14}
C.cl1.prototype={
$0(){A.ag(this.a,!1).aK(null)
return null},
$S:0}
C.cl2.prototype={
$1(d){var w=this.a
return w.l(new C.cl_(w,d))},
$S:3}
C.cl_.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.c7X.prototype={
$0(){var w=0,v=A.m(x.H),u,t=this,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.b
w=3
return A.b(A.of(new A.mV(""+s.c+". "+s.d)),$async$$0)
case 3:s=t.a
if(s.c==null){w=1
break}s.l(new C.c7V(s))
A.hh(B.mb,new C.c7W(s),x.H)
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:2}
C.c7V.prototype={
$0(){return this.a.e=!0},
$S:0}
C.c7W.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.c7T(w))},
$S:12}
C.c7T.prototype={
$0(){return this.a.e=!1},
$S:0}
C.c7Y.prototype={
$0(){var w=this.a
return w.l(new C.c7U(w))},
$S:0}
C.c7U.prototype={
$0(){var w=this.a
return w.d=!w.d},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u
w(C,"f8b","eNb",15)
w(C,"f8c","eRS",16)
w(C,"f8d","eRT",17)
var u
v(u=C.ajF.prototype,"gbu5","a1x",1)
v(u,"gbjc","a_x",1)
v(C.ajB.prototype,"gbdM","bdN",11)})();(function inheritance(){var w=a.inheritMany
w(A.S,[C.Jw,C.ws,C.ab7,C.v8,C.a6a,C.Gx,C.Gy])
w(A.bA,[C.bta,C.e2a,C.e2b,C.e2c,C.e2d,C.e4t,C.e2Q,C.dfT,C.dfU,C.dfK,C.dfL,C.dfN,C.dfO,C.dfQ,C.dfz,C.dfA,C.dfq,C.dfE,C.dfr,C.cbE,C.cbF,C.dvp,C.dvq,C.dvk,C.dv7,C.caW,C.caX,C.caV,C.caK,C.caM,C.caO,C.caP,C.caR,C.caS,C.caT,C.dHg,C.dHi,C.dHb,C.cl0,C.cl2])
w(A.c3,[C.dV9,C.dfw,C.dfx,C.dfy,C.dfs,C.dft,C.dfv,C.dfu,C.dfJ,C.dfS,C.dfR,C.dfB,C.dfD,C.dfC,C.dfn,C.dfo,C.dfm,C.dfF,C.dfG,C.dfH,C.dfI,C.cbB,C.cbC,C.cbD,C.cbG,C.cbH,C.cbI,C.dT0,C.dvi,C.dvj,C.dvo,C.dvm,C.dvl,C.dvn,C.dvb,C.dvc,C.dv8,C.dv9,C.dva,C.dvh,C.dvd,C.dve,C.dvf,C.dvg,C.caL,C.caN,C.caJ,C.caI,C.caQ,C.caY,C.caZ,C.dHc,C.dHd,C.dHh,C.dHf,C.dHe,C.ckY,C.ckZ,C.cl1,C.cl_,C.c7X,C.c7V,C.c7W,C.c7T,C.c7Y,C.c7U])
w(A.cj,[C.e2R,C.dfM,C.dfP,C.dfp,C.caU])
w(A.R,[C.Lx,C.Tt,C.LU,C.Sj,C.Tr,C.M9,C.TP,C.aiY])
w(A.Z,[C.b1l,C.ajF,C.b1B,C.b1A,C.ajB,C.b1S,C.aS6,C.aOg])})()
A.bk(b.typeUniverse,JSON.parse('{"Tt":{"R":[],"h":[]},"Sj":{"R":[],"h":[]},"Tr":{"R":[],"h":[]},"TP":{"R":[],"h":[]},"aiY":{"R":[],"h":[]},"Lx":{"R":[],"h":[]},"b1l":{"Z":["Lx"]},"ajF":{"Z":["Tt"]},"LU":{"R":[],"h":[]},"b1B":{"Z":["LU"]},"b1A":{"Z":["Sj"]},"ajB":{"Z":["Tr"]},"M9":{"R":[],"h":[]},"b1S":{"Z":["M9"]},"aS6":{"Z":["TP"]},"aOg":{"Z":["aiY"]}}'))
var y={d:"id, tribunal, ramo, assunto, titulo, slug, query_url, ordem"}
var x=(function rtii(){var w=A.D
return{C:w("o<a6a>"),O:w("o<F>"),R:w("o<fS>"),a:w("o<ws>"),G:w("o<Jw>"),E:w("o<L<+(c,p)>>"),Y:w("o<U<c,@>>"),B:w("o<v8>"),D:w("o<+(c,L<v8>)>"),L:w("o<+(c,c)>"),m:w("o<+(c,p)>"),s:w("o<c>"),t:w("o<Gx>"),h:w("o<Gy>"),n:w("o<bq>"),p:w("o<h>"),S:w("o<qA>"),_:w("o<p>"),Z:w("ab7"),T:w("L<a6a>"),I:w("L<U<c,@>>"),Q:w("L<v8>"),j:w("L<@>"),f:w("U<@,@>"),w:w("dd"),K:w("S"),k:w("v8"),F:w("ou"),N:w("c"),y:w("Gx"),W:w("Gy"),M:w("X<ws>"),U:w("X<c>"),q:w("fE"),v:w("C"),z:w("@"),r:w("p"),g:w("L<@>?"),X:w("S?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.ekP=new A.H("Copiar ac\xf3rd\xe3o",null,L.e9,null,null,null,null,null,null,null,null)
D.aBY=new A.bL(B.a2,null,null,D.ekP,null)
D.UH=new A.u(!0,B.ao,null,null,null,null,10,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.enV=new A.H("OU SELECIONE O QUE QUISER",null,D.UH,null,null,null,null,null,null,null,null)
D.aC0=new A.bL(B.a2,null,null,D.enV,null)
D.egf=new A.H("Escolha uma op\xe7\xe3o r\xe1pida ou marque as partes que deseja copiar.",null,B.by,null,null,null,null,null,null,null,null)
D.aC4=new A.bL(B.a2,null,null,D.egf,null)
D.aId=new A.aB(B.aD,B.aD,A_.SF,A_.SF)
D.p_=new A.F(1,0.16470588235294117,0.16470588235294117,0.1803921568627451,B.p)
D.BK=new A.av(D.p_,1,B.B,-1)
D.aJv=new A.aF(120,1/0,0,1/0)
D.aUo=new A.F(1,0.054901960784313725,0.47843137254901963,0.3333333333333333,B.p)
D.aVq=new A.F(1,0.043137254901960784,0.3607843137254902,0.25098039215686274,B.p)
D.c6t=w([D.aUo,D.aVq,X.ZO],x.O)
D.c4y=new A.aZ(B.aJ,B.b2,B.P,D.c6t,B.dY,null)
D.aK2=new A.t(null,null,null,B.fr,null,D.c4y,B.l)
D.Xc=new A.av(E.k3,1,B.B,-1)
D.aIU=new A.br(D.Xc,B.A,B.A,B.A)
D.XL=new A.t(null,null,D.aIU,null,null,null,B.l)
D.aIS=new A.br(B.A,B.A,D.Xc,B.A)
D.aKM=new A.t(B.L,null,D.aIS,null,null,null,B.l)
D.YU=new A.ii(2.2,null,null,null,null,B.ao,null,null,null,null)
D.YL=new A.d1(B.v,null,null,D.YU,null)
D.eot=new A.H("Nenhuma tese encontrada.",null,R.wy,null,null,null,null,null,null,null,null)
D.aRt=new A.d1(B.v,null,null,D.eot,null)
D.aSI=new A.ii(2.4,null,null,null,null,B.ao,null,null,null,null)
D.dVM=new A.aa(22,22,D.aSI,null)
D.euP=new A.H("Consultando Corpus927\u2026",null,B.bQ,null,null,null,null,null,null,null,null)
D.cwO=w([D.dVM,B.ae,D.euP],x.p)
D.dP6=new A.dn(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.cwO,null)
D.aRK=new A.d1(B.v,null,null,D.dP6,null)
D.by5=new A.a8(X.OR,32,B.f,null,null,null)
D.aSc=new A.d1(B.v,null,null,D.by5,null)
D.xA=new A.F(1,0.2,0.2,0.2196078431372549,B.p)
D.a_k=new A.F(1,0.10196078431372549,0.10196078431372549,0.10980392156862745,B.p)
D.ekU=new A.H("Tema n\xe3o encontrado",null,B.h4,null,null,null,null,null,null,null,null)
D.ehS=new A.H("Talvez o link esteja quebrado ou a colet\xe2nea tenha sido reimportada.",null,K.fa,B.I,null,null,null,null,null,null,null)
D.cII=w([D.ekU,B.ai,D.ehS],x.p)
D.b_D=new A.ei(B.C,B.d,B.e,B.i,null,B.j,null,0,D.cII,null)
D.aZ0=new A.F(1,0.13333333333333333,0.13333333333333333,0.14901960784313725,B.p)
D.b47=new A.it(1,null,null,null,D.aZ0,null)
D.N_=new A.P(0,0,0,96)
D.a0X=new A.P(10,14,10,14)
D.b6a=new A.P(12,12,12,40)
D.b73=new A.P(16,14,16,40)
D.a1C=new A.P(20,16,12,14)
D.b8c=new A.P(20,16,20,20)
D.b8g=new A.P(20,20,20,24)
D.b8h=new A.P(20,20,20,32)
D.a1P=new A.P(24,8,24,32)
D.b46=new A.it(null,null,null,null,E.k3,null)
D.a2m=new A.aN(1,B.O,D.b46,null)
D.btw=new A.a8(I.he,14,null,null,null,null)
D.bum=new A.a8(B.fW,16,B.ar,null,null,null)
D.bv0=new A.a8(B.cb,14,B.ao,null,null,null)
D.bv9=new A.a8(B.cb,20,B.ao,null,null,null)
D.bvT=new A.a8(H.hA,14,B.a6,null,null,null)
D.a4G=new A.a8(B.cW,18,B.a6,null,null,null)
D.bwX=new A.a8(B.cb,16,B.ao,null,null,null)
D.bxe=new A.a8(I.he,null,B.f,null,null,null)
D.bys=new A.a8(B.cj,14,B.a6,null,null,null)
D.bqY=new A.ah(61099,"MaterialIcons",!1)
D.byI=new A.a8(D.bqY,10,V.bF,null,null,null)
D.bzS=new A.a8(B.cb,20,B.ar,null,null,null)
D.bzZ=new A.a8(I.he,18,B.f,null,null,null)
D.bAm=new A.a8(B.c3,18,B.f,null,null,null)
D.aTr=new A.F(1,0.1803921568627451,0.06274509803921569,0.396078431372549,B.p)
D.a7e=w([B.cA,B.LI,D.aTr],x.O)
D.aWc=new A.F(1,0.027450980392156862,0.34901960784313724,0.5215686274509804,B.p)
D.aam=w([B.k2,D.aWc,B.ZV],x.O)
D.dFz=new A.W("ementa","S\xd3 A EMENTA")
D.dB_=new A.W("tema","S\xd3 O TEMA")
D.dCw=new A.W("tese","S\xd3 A TESE")
D.dG4=new A.W("all","OS TR\xcaS (EMENTA + TEMA + TESE)")
D.crY=w([D.dFz,D.dB_,D.dCw,D.dG4],x.L)
D.QJ=w([],x.a)
D.cBs=w([],x.B)
D.cBq=w([],x.t)
D.cBr=w([],x.h)
D.cBe=w([],x.m)
D.dgt={ementa:0,tema:1,tese:2}
D.d4U=new A.a5(D.dgt,["EMENTA","TEMA","TESE"],A.D("a5<c,c>"))
D.dkS=new A.B(O.qX,D.YL,null)
D.dl9=new A.B(B.be,B.oL,null)
D.TQ=new A.aa(20,20,D.YU,null)
D.etJ=new A.H("Carregando tema\u2026",null,B.bQ,null,null,null,null,null,null,null,null)
D.c64=w([D.TQ,B.ae,D.etJ],x.p)
D.dOu=new A.dn(B.a9,B.ap,B.e,B.i,null,B.j,null,0,D.c64,null)
D.dlB=new A.B(O.qX,D.dOu,null)
D.ehc=new A.H("Nenhuma edi\xe7\xe3o publicada ainda.",null,R.wy,B.I,null,null,null,null,null,null,null)
D.dlL=new A.B(Q.a0P,D.ehc,null)
D.etd=new A.H("Carregando colet\xe2neas\u2026",null,B.bQ,null,null,null,null,null,null,null,null)
D.cF7=w([D.TQ,B.ae,D.etd],x.p)
D.dOA=new A.dn(B.a9,B.ap,B.e,B.i,null,B.j,null,0,D.cF7,null)
D.dlQ=new A.B(O.qX,D.dOA,null)
D.efu=new A.H("Sem conte\xfado detalhado dispon\xedvel.",null,B.bQ,B.I,null,null,null,null,null,null,null)
D.dmn=new A.B(U.uC,D.efu,null)
D.dAh=new A.W("",12)
D.dBF=new A.W("",11)
D.dG8=new A.W("Pesquisas Prontas, STF","Temas organizados pelo Supremo Tribunal Federal")
D.dGw=new A.W("Pesquisas Prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a")
D.aSz=new A.ii(2,null,null,null,null,B.ar,null,null,null,null)
D.dUY=new A.aa(16,16,D.aSz,null)
D.egY=new A.H("A IA est\xe1 preparando a explica\xe7\xe3o\u2026",null,S.mV,null,null,null,null,null,null,null,null)
D.cg0=w([D.dUY,B.ae,D.egY],x.p)
D.dOp=new A.dn(B.a9,B.d,B.e,B.i,null,B.j,null,0,D.cg0,null)
D.deS={de:0,da:1,do:2,das:3,dos:4,e:5}
D.dRV=new A.c0(D.deS,6,A.D("c0<c>"))
D.dUM=new A.aa(44,null,null,null)
D.aSL=new A.ii(2.2,null,null,null,null,B.f,null,null,null,null)
D.dV0=new A.aa(20,20,D.aSL,null)
D.e00=new A.u(!0,B.f,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e01=new A.u(!0,B.D,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1C=new A.u(!0,B.f,null,null,null,null,14,B.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1G=new A.u(!0,V.bF,null,null,null,null,9,B.V,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2d=new A.u(!0,A0.fO,null,null,null,null,10.5,B.V,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXm=new A.F(1,0.00784313725490196,0.17254901960784313,0.13333333333333333,B.p)
D.e49=new A.u(!0,D.aXm,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6B=new A.u(!0,B.a6,null,null,null,null,11,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axR=new A.u(!0,B.f,null,null,null,null,18,B.al,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecB=new A.u(!0,A0.fO,null,null,null,null,10.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecV=new A.u(!0,B.cx,null,null,null,null,null,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehB=new A.H("Nenhum ac\xf3rd\xe3o extra\xeddo",null,B.iE,null,null,null,null,null,null,null,null)
D.ebZ=new A.u(!0,B.cZ,null,null,null,null,13,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ek3=new A.H("Erro ao carregar ac\xf3rd\xe3os",null,D.ebZ,null,null,null,null,null,null,null,null)
D.e5x=new A.u(!0,B.f,null,null,null,null,24,B.d2,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ele=new A.H("JURISPRUD\xcaNCIA EM TESES",null,D.e5x,B.I,null,null,null,null,null,null,null)
D.elH=new A.H("O portal oficial do Corpus927 (ENFAM/STJ) est\xe1 temporariamente inst\xe1vel ou fora do ar. Consulte as decis\xf5es e ac\xf3rd\xe3os para este artigo diretamente nos tribunais:",null,F.UX,null,null,null,null,null,null,null,null)
D.epA=new A.H("Nenhum tema dispon\xedvel ainda",null,B.h4,null,null,null,null,null,null,null,null)
D.epF=new A.H("Jurisprud\xeancia",null,B.iG,null,null,null,null,null,null,null,null)
D.e3B=new A.u(!0,B.bh,null,null,null,null,11,B.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.erG=new A.H("EXPLICA\xc7\xc3O DA IA",null,D.e3B,null,null,null,null,null,null,null,null)
D.esB=new A.H("indispon\xedvel",null,Ac.q8,null,null,null,null,null,null,null,null)
D.ety=new A.H("A jurisprud\xeancia da Constitui\xe7\xe3o Federal (e de algumas leis) n\xe3o \xe9 indexada pelo Corpus927. Consulte diretamente os portais oficiais do STF e STJ para este artigo:",null,F.UX,null,null,null,null,null,null,null,null)
D.eu9=new A.H("Voc\xea ainda pode consultar diretamente no portal oficial.",null,B.by,B.I,null,null,null,null,null,null,null)})()};
(a=>{a["QDTp4gPPo6XC4tXOdaEIBTGZQmM="]=a.current})($__dart_deferred_initializers__);