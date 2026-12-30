((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,S,T,F,E,Ag,Ah,M,Ai,Aj,U,Ak,Al,Am,An,Ao,Ap,Aq,Ar,As,At,A_,O,Au,Av,Aw,K,L,A0,Ax,A1,P,V,Q,G,N,A2,A={
eTp(d,e){var w,v,u=$.vX(),t=d.length,s=4-t%4
if(s===4)s=0
for(w=0,v=0;v<t;++v){w=w*10+d.charCodeAt(v)-48;++s
if(s===4){u=u.aY(0,$.efF()).ak(0,A.a2_(w))
w=0
s=0}}if(e)return u.nd(0)
return u},
ept(d){if(48<=d&&d<=57)return d-48
return(d|32)-97+10},
eTq(d,e,f){var w,v,u,t,s,r,q,p=d.length,o=p-e,n=D.k.eu(o/4),m=new Uint16Array(n),l=n-1,k=o-l*4
for(w=e,v=0,u=0;u<k;++u,w=t){t=w+1
s=A.ept(d.charCodeAt(w))
if(s>=16)return null
v=v*16+s}r=l-1
m[l]=v
for(;w<p;r=q){for(v=0,u=0;u<4;++u,w=t){t=w+1
s=A.ept(d.charCodeAt(w))
if(s>=16)return null
v=v*16+s}q=r-1
m[r]=v}if(n===1&&m[0]===0)return $.vX()
p=A.tZ(n,m)
return new A.nb(p===0?!1:f,m,p)},
eTs(d,e){var w,v,u,t,s
if(d==="")return null
w=$.eBr().bq(d)
if(w==null)return null
v=w.b
u=v[1]==="-"
t=v[4]
s=v[3]
if(t!=null)return A.eTp(t,u)
if(s!=null)return A.eTq(s,2,u)
return null},
tZ(d,e){for(;;){if(!(d>0&&e[d-1]===0))break;--d}return d},
eag(d,e,f,g){var w,v=new Uint16Array(g),u=f-e
for(w=0;w<u;++w)v[w]=d[e+w]
return v},
eps(d){var w
if(d===0)return $.vX()
if(d===1)return $.VF()
if(d===2)return $.eBs()
if(Math.abs(d)<4294967296)return A.a2_(D.m.ab(d))
w=A.eTm(d)
return w},
a2_(d){var w,v,u,t,s=d<0
if(s){if(d===-9223372036854776e3){w=new Uint16Array(4)
w[3]=32768
v=A.tZ(4,w)
return new A.nb(v!==0,w,v)}d=-d}if(d<65536){w=new Uint16Array(1)
w[0]=d
v=A.tZ(1,w)
return new A.nb(v===0?!1:s,w,v)}if(d<=4294967295){w=new Uint16Array(2)
w[0]=d&65535
w[1]=D.m.ie(d,16)
v=A.tZ(2,w)
return new A.nb(v===0?!1:s,w,v)}v=D.m.af(D.m.gEc(d)-1,16)+1
w=new Uint16Array(v)
for(u=0;d!==0;u=t){t=u+1
w[u]=d&65535
d=D.m.af(d,65536)}v=A.tZ(v,w)
return new A.nb(v===0?!1:s,w,v)},
eTm(d){var w,v,u,t,s,r,q,p
if(isNaN(d)||d==1/0||d==-1/0)throw C.y(C.d4("Value must be finite: "+d,null))
d=Math.floor(d)
if(d===0)return $.vX()
w=$.eBq()
for(v=w.$flags|0,u=0;u<8;++u){v&2&&C.bu(w)
w[u]=0}v=J.o5(D.bn.gcT(w))
v.$flags&2&&C.bu(v,13)
v.setFloat64(0,d,!0)
v=w[7]
t=w[6]
s=(v<<4>>>0)+(t>>>4)-1075
r=new Uint16Array(4)
r[0]=(w[1]<<8>>>0)+w[0]
r[1]=(w[3]<<8>>>0)+w[2]
r[2]=(w[5]<<8>>>0)+w[4]
r[3]=t&15|16
q=new A.nb(!1,r,4)
if(s<0)p=q.Zb(0,-s)
else p=s>0?q.p7(0,s):q
return p},
eah(d,e,f,g){var w,v,u
if(e===0)return 0
if(f===0&&g===d)return e
for(w=e-1,v=g.$flags|0;w>=0;--w){u=d[w]
v&2&&C.bu(g)
g[w+f]=u}for(w=f-1;w>=0;--w){v&2&&C.bu(g)
g[w]=0}return e+f},
epz(d,e,f,g){var w,v,u,t,s,r=D.m.af(f,16),q=D.m.a3(f,16),p=16-q,o=D.m.p7(1,p)-1
for(w=e-1,v=g.$flags|0,u=0;w>=0;--w){t=d[w]
s=D.m.a5o(t,p)
v&2&&C.bu(g)
g[w+r+1]=(s|u)>>>0
u=D.m.p7(t&o,q)}v&2&&C.bu(g)
g[r]=u},
epu(d,e,f,g){var w,v,u,t,s=D.m.af(f,16)
if(D.m.a3(f,16)===0)return A.eah(d,e,s,g)
w=e+s+1
A.epz(d,e,f,g)
for(v=g.$flags|0,u=s;--u,u>=0;){v&2&&C.bu(g)
g[u]=0}t=w-1
return g[t]===0?t:w},
eTr(d,e,f,g){var w,v,u,t,s=D.m.af(f,16),r=D.m.a3(f,16),q=16-r,p=D.m.p7(1,r)-1,o=D.m.a5o(d[s],r),n=e-s-1
for(w=g.$flags|0,v=0;v<n;++v){u=d[v+s+1]
t=D.m.p7(u&p,q)
w&2&&C.bu(g)
g[v]=(t|o)>>>0
o=D.m.a5o(u,r)}w&2&&C.bu(g)
g[n]=o},
c4S(d,e,f,g){var w,v=e-g
if(v===0)for(w=e-1;w>=0;--w){v=d[w]-f[w]
if(v!==0)return v}return v},
eTn(d,e,f,g,h){var w,v,u
for(w=h.$flags|0,v=0,u=0;u<g;++u){v+=d[u]+f[u]
w&2&&C.bu(h)
h[u]=v&65535
v=v>>>16}for(u=g;u<e;++u){v+=d[u]
w&2&&C.bu(h)
h[u]=v&65535
v=v>>>16}w&2&&C.bu(h)
h[e]=v},
aNg(d,e,f,g,h){var w,v,u
for(w=h.$flags|0,v=0,u=0;u<g;++u){v+=d[u]-f[u]
w&2&&C.bu(h)
h[u]=v&65535
v=0-(D.m.ie(v,16)&1)}for(u=g;u<e;++u){v+=d[u]
w&2&&C.bu(h)
h[u]=v&65535
v=0-(D.m.ie(v,16)&1)}},
epA(d,e,f,g,h,i){var w,v,u,t,s,r
if(d===0)return
for(w=g.$flags|0,v=0;--i,i>=0;h=s,f=u){u=f+1
t=d*e[f]+g[h]+v
s=h+1
w&2&&C.bu(g)
g[h]=t&65535
v=D.m.af(t,65536)}for(;v!==0;h=s){r=g[h]+v
s=h+1
w&2&&C.bu(g)
g[h]=r&65535
v=D.m.af(r,65536)}},
eTo(d,e,f){var w,v=e[f]
if(v===d)return 65535
w=D.m.hH((v<<16|e[f-1])>>>0,d)
if(w>65535)return 65535
return w},
eJ1(d,e){var w,v,u=C.J(x.N,e)
for(w=0;w<6;++w){v=d[w]
u.n(0,v.b,v)}return u},
f9f(d){var w=D.b.p(d),v=C.ba(w,null)
if(v==null)v=C.vb(w)
if(v!=null)return v
throw C.y(C.eN(d,null,null))},
nb:function nb(d,e,f){this.a=d
this.b=e
this.c=f},
c4T:function c4T(){},
c4U:function c4U(){},
c4V:function c4V(d,e){this.a=d
this.b=e},
c4W:function c4W(d){this.a=d},
eJb(d,e){var w=C.pt()
return d.ast(null).a9m(new A.blF(e,w))},
blF:function blF(d,e){this.a=d
this.b=e},
bsy:function bsy(){},
bsx:function bsx(){},
euK(d,e){var w=A.ed8(e)
if(w.length!==0)d.push(new A.GB(w))},
fdL(d,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=D.b.Z(a0,a1,a2),e=$.awf()
if(!e.b.test(f))return g
e=$.egb().hf(0,f)
w=C.I(e,C.N(e).i("M.E"))
for(v=0;v<w.length;v+=2){u=w[v]
e=u.gcZ(u)
t=new A.Wo(e,e).qn(f).a
if(t==null)continue
s=D.b.Z(f,u.gcZ(u),t)
e=$.eCg()
r=C.h0(s,e,"",0)
e=$.egb()
if(e.b.test(r))continue
e=D.b.p(r)
q=$.e5U()
e=C.h0(e,q,"",0)
p=$.e6_()
o=D.b.p(C.h0(e,p,"",0))
e=$.e66().b
n=e.test(o)?"":o
m=$.awc()
l=D.b.p(C.a4(n,m,""))
if(l.length===0)continue
n=D.b.p(D.b.Z(f,0,u.gdS(u)))
q=C.h0(n,q,"",0)
o=D.b.p(C.h0(q,p,"",0))
if(e.test(o))o=""
if(o.length!==0)d.push(new A.GB(o))
d.push(new A.Kg(l,!0))
e=$.awf()
if(t<0||t>f.length)C.ay(C.fO(t,0,f.length,g,g))
e=e.a1u(f,t).b
return a1+(e.index+e[0].length)}for(k=0,j=0;e=j+1,e<w.length;k=i){e=w[e]
i=e.gcZ(e)
if(new A.Wo(i,i).qn(f).a==null)break
j+=2}h=C.eU($.eCK().E4(0,f,k))
if(h==null)return g
e=h.b.index
t=new A.Wo(e,e).qn(f).a
if(t==null)return g
q=A.ed8(D.b.Z(f,e,t))
p=$.awc()
l=D.b.p(C.a4(q,p,""))
if(l.length===0)return g
A.euK(d,D.b.Z(f,0,e))
d.push(new A.Kg(l,!0))
return a1+$.awf().x8(0,f,t).gcZ(0)},
ed8(d){var w=D.b.p(D.b.cF(D.b.cF(D.b.p(d),$.e5U(),""),$.e6_(),"")),v=$.e66()
return v.b.test(w)?"":w},
a7c:function a7c(d){this.a=d},
Wo:function Wo(d,e){this.a=d
this.b=e
this.c=!1},
biA:function biA(){},
biz:function biz(d,e,f){this.a=d
this.b=e
this.c=f},
fas(d){var w,v,u
try{v=A.eqI(d,null).aTZ(0)
return v}catch(u){if(x.lW.b(C.a2(u))){v=C.a4(d,"\u201c",'"')
v=C.a4(v,"\u201d",'"')
v=C.a4(v,"\u2018","'")
w=C.a4(v,"\u2019","'")
if(J.E(w,d))throw u
return A.eqI(w,null).aTZ(0)}else throw u}},
eqI(d,e){return new A.cJY(d,e,d.length)},
f_s(d){return D.b.ac(d,"0")>=0&&D.b.ac(d,"9")<=0},
dLQ:function dLQ(){},
cJY:function cJY(d,e,f){var _=this
_.a=d
_.b=e
_.e=0
_.f=f
_.w=_.r=!1},
cK_:function cK_(d,e){this.a=d
this.b=e},
cJZ:function cJZ(d,e,f){this.a=d
this.b=e
this.c=f},
cK0:function cK0(d,e,f){this.a=d
this.b=e
this.c=f},
bxT:function bxT(d){this.a=d},
biB:function biB(d){this.a=d
this.d=$},
f1v(d){var w=C.a(["---BEGIN A2UI JSON SCHEMA---"],x.s)
D.c.v(w,d)
w.push("---END A2UI JSON SCHEMA---")
return D.c.a5(w,"\n\n")},
eZg(d){var w,v,u,t,s,r,q="createSurface",p=d.aJ()
if(d instanceof A.pX&&!d.e){w=p.h(0,q)
if(x.f.b(w)){v=x.N
u=x.X
t=C.c8(p,v,u)
s=C.J(v,u)
for(v=J.cL(w,v,u),v=v.gc3(v),v=v.gT(v);v.t();){u=v.gC(v)
r=u.a
if(r!=="sendDataModel")s.n(0,r,u.b)}t.n(0,q,s)
return t}}return p},
dPB(d){var w,v,u,t=C.ar(x.N)
if(x.f.b(d))for(w=J.dr(d),w=w.gT(w);w.t();){v=w.gC(w)
u=J.E(v.a,"$ref")&&typeof v.b=="string"
v=v.b
if(u){v.toString
t.E(0,C.bl(v))}else t.v(0,A.dPB(v))}else if(x.j.b(d))for(w=J.af(d);w.t();)t.v(0,A.dPB(w.gC(w)))
return t},
f17(d,e){var w,v,u,t,s,r=x.N,q=C.ar(r),p=C.wy(null,r)
p.v(0,e)
for(w=J.Q(d);!p.gae(0);){v=p.uS()
if(w.W(d,v)&&q.E(0,v))for(u=A.dPB(w.h(d,v)),t=C.N(u),s=new C.qG(u,u.r,t.i("qG<1>")),s.c=u.e,t=t.c;s.t();){u=s.d
if(u==null)u=t.a(u)
if(D.b.R(u,"#/$defs/"))p.j1(0,D.b.aw(u,8))}}r=C.J(r,x.X)
for(w=w.gc3(d),w=w.gT(w);w.t();){u=w.gC(w)
t=u.a
if(q.k(0,t))r.n(0,t,u.b)}return r},
f0X(d,e){var w,v,u,t,s,r,q,p="#/$defs/",o=J.r(d,"$defs")
if(!x.f.b(o))return d
w=x.N
v=C.ar(w)
for(u=e.length,t=0;t<e.length;e.length===u||(0,C.K)(e),++t)for(s=A.dPB(e[t]),r=C.N(s),q=new C.qG(s,s.r,r.i("qG<1>")),q.c=s.e,r=r.c;q.t();){s=q.d
if(s==null)s=r.a(s)
if(C.dg(s,"common_types.json#/$defs/",0)||D.b.R(s,p))v.E(0,D.c.gam(s.split(p)))}u=x.X
s=C.c8(d,w,u)
s.n(0,"$defs",A.f17(J.cL(o,w,u),v))
return s},
biC:function biC(d,e,f){this.a=d
this.b=e
this.c=f},
blU:function blU(){},
bBM:function bBM(){},
bBO:function bBO(d,e,f){this.a=d
this.b=e
this.c=f},
bBN:function bBN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bRe:function bRe(){},
Fg:function Fg(){},
R5:function R5(){},
GB:function GB(d){this.a=d},
Kg:function Kg(d,e){this.a=d
this.b=e},
a60:function a60(d){this.a=d},
It:function It(d){this.a=d},
beQ:function beQ(){},
b8y:function b8y(d,e){this.a=d
this.c=e},
b8z:function b8z(){},
b8A:function b8A(d){this.a=d},
b8B:function b8B(d,e){this.a=d
this.b=e},
b8H:function b8H(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=f
_.e=g
_.f=null
_.r=$},
euX(d){var w,v,u,t=d.gu3(),s=A.f1q(t,t),r=C.a([d.atS()],x.s),q=C.ar(x.N)
if(s){r.push(d.atT())
q.E(0,d.atU())}else for(w=t.length,v=0;v<w;++v){u=t[v]
r.push(d.Y6(u))
q.E(0,d.Y7(u))}q.H(0,"")
if(q.a!==0)r.push("### Examples:\n\n"+q.a5(0,"\n\n"))
return new C.X(r,new A.dVP(),x.cF).a5(0,"\n\n")},
f1q(d,e){var w,v=d.length
if(v!==e.length)return!1
for(w=0;w<v;++w)if(d[w]!==e[w])return!1
return!0},
bFk:function bFk(){},
dVP:function dVP(){},
faL(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l=A.eXX(d),k=x.s,j=C.a([],k)
for(w=new C.bx(l,C.N(l).i("bx<1,2>")).gT(0);w.t();){v=w.d
u=v.a
t=v.b
s=u
r=e.c7K(s)
if(r==null)continue
q=A.eXo(t,r,!1,s)
if(q.length!==0)return q
v=s.c
p=C.n(r.a)
o=C.a([],k)
for(n=J.af(t);n.t();)o.push(n.gC(n).a.a)
j.push(v+": renderer "+p+", agent "+C.n(o))}if(j.length===0){k=l.gcb(0).e3(0,new A.e3F(),x.N).a5(0," or ")
w=l.a===1?"version":"versions"
throw C.y(A.cT("Renderer capabilities declare nothing for "+k+", the "+w+" of the registered catalogs.",m,"VALIDATION_FAILED",B.aO,m,m,m))}throw C.y(A.l2("The renderer supports none of the catalogs registered with this agent. "+D.c.a5(j,"; ")+".",m,m,"CATALOG_ERROR",m,m))},
eXX(d){var w,v,u,t,s,r,q,p,o=new A.dP5(),n=new A.dP4(),m=C.a([],x.mu),l=new C.ab(d,o,C.a3(d).i("ab<1,km>")).dj(0)
l=C.I(l,C.N(l).c)
D.c.em(l)
w=l.length
v=0
for(;v<l.length;l.length===w||(0,C.K)(l),++v){u=l[v]
if(!D.c.aO(m,new A.dP3(n,u)))m.push(u)}l=C.J(x.e,x.ew)
for(w=x.av,t=new C.dZ(m,w),t=new C.b9(t,t.gD(0),w.i("b9<at.E>")),s=x.fO,w=w.i("at.E");t.t();){r=t.d
if(r==null)r=w.a(r)
q=C.a([],s)
for(v=0;v<1;++v){p=d[v]
if(n.$2(o.$1(p),r))q.push(p)}l.n(0,r,q)}return l},
eXo(d,e,f,g){var w,v,u,t,s,r,q,p
for(w=e.b,v=x.G,u=0;!1;++u){t=w[u]
s=A.pT(t.gCh())
s.toString
v.a(s)
A.fdV(s,t.a,t.f)}w=x.a4
v=C.J(x.N,w)
for(s=J.af(d);s.t();){r=s.gC(s)
v.n(0,r.a.a,r)}s=C.a([],x.Q)
w=C.ar(w)
for(r=e.a,q=r.length,u=0;u<r.length;r.length===q||(0,C.K)(r),++u){p=v.h(0,r[u])
if(p!=null)w.E(0,p)}w=C.cc(w,w.r,w.$ti.c)
v=w.$ti.c
while(w.t()){r=w.d
s.push((r==null?v.a(r):r).gcig())}return s},
e3F:function e3F(){},
dP5:function dP5(){},
dP4:function dP4(){},
dP3:function dP3(d,e){this.a=d
this.b=e},
avg(d){var w,v,u,t,s,r=null,q="CATALOG_ERROR",p=d.length
if(p===0)throw C.y(A.l2("No catalog states a protocol version.",r,r,q,r,r))
w=C.ar(x.e)
for(v=0;v<d.length;d.length===p||(0,C.K)(d),++v){u=d[v]
w.E(0,u.f)}t=C.I(w,w.$ti.c)
D.c.em(t)
s=D.c.gN(t)
if(!D.c.cH(t,new A.dYj(s)))throw C.y(A.l2("The catalogs target different protocol versions: "+C.n(D.c.e3(t,new A.dYk(),x.N).bx(0))+".",r,r,q,r,r))
return s},
f4v(d){var w,v,u,t=C.ar(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.K)(d),++v){u=d[v].a
if(!t.E(0,u))throw C.y(A.l2("Catalog '"+u+"' is bound twice, so its id cannot say which of the two it names.",u,null,"CATALOG_ERROR",null,null))}},
eZs(d,e){var w,v,u,t,s,r,q,p
for(w=e.length,v=x.j,u=x.f,t=d,s=0;s<e.length;e.length===w||(0,C.K)(e),++s){r=e[s]
if(u.b(t)&&J.eT(t,r))t=J.r(t,r)
else{if(v.b(t)){q=$.eC4()
q=q.b.test(r)}else q=!1
if(q){p=C.ba(r,null)
if(p==null||p<0||p>=J.am(t))return null
t=J.r(t,p)}else return null}}return t},
f_G(d,e,f){var w,v,u,t,s,r
if(e==="#")return!0
if(!D.b.R(e,"#/"))return!1
w=x.s
v=C.a(D.b.aw(e,2).split("/"),w)
if(D.c.aO(v,$.eCF().gc91()))return!1
w=C.a([],w)
for(u=v.length,t=0;t<v.length;v.length===u||(0,C.K)(v),++t){s=v[t]
r=C.a4(s,"~1","/")
w.push(C.a4(r,"~0","~"))}if(x.f.b(A.eZs(d,w)))return!0
return w.length===2&&w[0]==="$defs"&&f.k(0,w[1])},
f_t(d){var w,v=J.Q(d)
if(typeof v.h(d,"$ref")=="string")return!1
w=v.h(d,"type")
if(typeof w=="string"||x.j.b(w))return!1
if(x.f.b(v.h(d,"properties")))return!1
return!D.c.aO(B.cv7,v.gjE(d))},
f_H(d,e,f,g){if(!x.f.b(g)||typeof f!="string")return!1
if(B.dRW.k(0,f))return!0
return d===e&&f==="theme"&&A.f_t(g)},
eZ7(d,e,f,g){var w,v,u,t,s
if(f){for(w=J.kA(J.hJ(d)),v=C.a3(w).i("dZ<1>"),w=new C.dZ(w,v),w=new C.b9(w,w.gD(0),v.i("b9<at.E>")),v=v.i("at.E");w.t();){u=w.d
g.push(new C.W(u==null?v.a(u):u,!1))}return}for(w=J.dr(d),w=w.bx(w),v=C.a3(w).i("dZ<1>"),w=new C.dZ(w,v),w=new C.b9(w,w.gD(0),v.i("b9<at.E>")),v=v.i("at.E");w.t();){t=w.d
if(t==null)t=v.a(t)
s=t.a
if(typeof s!="string"||!B.dS1.k(0,s)){t=t.b
g.push(new C.W(t,A.f_H(d,e,s,t)))}}},
fdV(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=f.ac(0,B.bS),l=m>=0?B.dS6:B.dQX,k=C.a([new C.W(d,!1)],x.oh)
for(m=x.f,w=x.j;k.length!==0;){v=k.pop()
u=v.a
t=n
s=v.b
t=s
if(w.b(u)){for(r=J.b8s(u),q=r.$ti,r=new C.b9(r,r.gD(0),q.i("b9<at.E>")),q=q.i("at.E");r.t();){p=r.d
k.push(new C.W(p==null?q.a(p):p,!1))}continue}if(!m.b(u))continue
if(!t){o=J.r(u,"$ref")
if(typeof o=="string"&&D.b.R(o,"#")&&!A.f_G(d,o,l))throw C.y(A.l2("Inline catalog '"+e+"' contains an unresolvable local $ref '"+o+"'.",e,n,"CATALOG_ERROR",n,n))}A.eZ7(u,d,t,k)}},
dYj:function dYj(d){this.a=d},
dYk:function dYk(){},
emu(d,e){var w,v=null,u=C.a([],x.fo),t=x.N,s=C.a([],x.u),r=C.fM(d,x.e_),q=C.ko(D.cz,t,t)
if(d.length===0)C.ay(A.l2("A renderer state requires at least one catalog.",v,v,"CATALOG_ERROR",v,v))
w=A.avg(d)
s=new A.aeq(r,w,e,q,!1,u,C.ar(t),C.ar(t),C.J(t,x.C),C.J(t,x.gd),s,new C.vC(x.b0))
u=A.eLM(r,w,B.azK,x.mc)
s.e=u
return s},
eOw(d,e){var w,v,u="@catalogId",t="catalogId",s=J.Q(d),r=s.h(d,"component"),q=r==null
if(!q&&!J.E(r,e.b))return!0
if(!s.W(d,u)&&s.W(d,t)&&e.c!=null)return!0
w=s.h(d,u)
v=w==null?s.h(d,t):w
if(v==null)v=q?e.c:null
return!J.E(v,e.c)},
ebi(d){var w,v,u
try{v=d.$0()
return v}catch(u){v=C.a2(u)
if(v instanceof A.mf)throw u
else if(v instanceof A.ig){w=v
throw C.y(A.cT(w.a,w,"VALIDATION_FAILED",B.aO,null,null,null))}else throw u}},
euD(d){var w
try{d.$0()}catch(w){}},
dTT(d){var w,v,u,t
A:{w=d instanceof A.pX
v=null
if(w){v=d.b
u=v
u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}if(d instanceof A.CR){if(w)u=v
else{v=d.b
u=v
w=!0}u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}if(d instanceof A.Mo){if(w)u=v
else{v=d.b
u=v
w=!0}u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}if(d instanceof A.B8){if(w)u=v
else{v=d.b
u=v
w=!0}u=typeof u=="string"}else u=!1
if(u){t=w?v:d.b
u=t
break A}u=null
break A}return u},
esa(d){var w,v,u,t
A:{w=d instanceof A.CR
if(w)v=d.c
else v=null
if(w){u=v
t=u
break A}w=d instanceof A.pX
if(w)v=d.f
if(w){t=v==null?B.FS:v
break A}t=B.FS
break A}return t},
es7(d){var w,v,u,t,s=C.ar(x.N)
for(w=A.esa(d),v=w.length,u=0;u<w.length;w.length===v||(0,C.K)(w),++u){t=J.r(w[u],"id")
if(typeof t=="string")s.E(0,t)}return s},
f1T(d,e,f){var w,v,u,t,s=C.a([],x.k)
for(w=C.bV(e,f,null,C.a3(e).c),v=w.$ti,w=new C.b9(w,w.gD(0),v.i("b9<at.E>")),v=v.i("at.E");w.t();){u=w.d
if(u==null)u=v.a(u)
if(A.dTT(u)!==d)continue
if(s.length!==0)t=u instanceof A.pX||u instanceof A.B8
else t=!1
if(t)break
s.push(u)}return s},
eYu(d){var w,v,u,t,s,r,q,p,o=C.ar(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.K)(d),++v)for(u=A.esa(d[v]),t=u.length,s=0;s<u.length;u.length===t||(0,C.K)(u),++s){r=u[s]
q=J.df(r)
if(!q.W(r,"@catalogId")&&!q.W(r,"catalogId")){p=q.h(r,"component")
if(typeof p=="string")o.E(0,p)}}return o},
f0Q(d){var w,v,u,t,s,r=C.a([],x.s)
for(w=d.split("/"),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length!==0){s=C.a4(t,"~1","/")
r.push(C.a4(s,"~0","~"))}}return r},
euA(d){return d.length===0?"/":"/"+new C.ab(d,new A.dU1(),C.a3(d).i("ab<1,c>")).a5(0,"/")},
eYi(d,e){var w,v
if(x.j.b(d)){w=$.eCB()
if(!w.b.test(e))return D.HK
v=C.ba(e,null)
if(v==null||v>=J.am(d))return D.HK
return new C.W(!0,J.r(d,v))}if(x.G.b(d)&&J.eT(d,e))return new C.W(!0,J.r(d,e))
return D.HK},
f0l(d,e,f){var w,v,u,t,s,r=C.a([],x.s)
for(w=J.df(d),v=J.DA(w.gcb(d),f),v=v.gT(v);v.t();){u=v.gC(v)
if(u!==e)r.push(u)}for(v=r.length,t=0;t<r.length;r.length===v||(0,C.K)(r),++t){s=r[t]
w.n(d,s,w.H(d,s))}},
a4L(d){var w,v,u,t,s
A:{w=x.f.b(d)
if(w){v=J.Au(J.ie(d),new A.dQ6())
u=d}else{u=null
v=!1}if(v){w=C.J(x.N,x.z)
for(v=J.dr(u),v=v.gT(v);v.t();){t=v.gC(v)
s=t.a
s.toString
w.n(0,C.bl(s),A.a4L(t.b))}break A}if(w){w=x.X
w=C.J(w,w)
for(v=J.dr(d),v=v.gT(v);v.t();){t=v.gC(v)
w.n(0,t.a,A.a4L(t.b))}break A}if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.a4L(v.gC(v)))
break A}w=d
break A}return w},
eta(d){var w
if(x.f.b(d)){w=J.Q(d)
w=typeof w.h(d,"componentId")=="string"&&typeof w.h(d,"path")=="string"}else w=!1
return w},
eun(d,e){return new C.jz(A.f1O(d,e),x.E)},
f1O(d,e){return function(){var w=d,v=e
var u=0,t=1,s=[],r,q,p,o
return function $async$eun(f,g,h){if(g===1){s.push(h)
u=t}for(;;)switch(u){case 0:r=J.dr(w),r=r.gT(r)
case 2:if(!r.t()){u=3
break}q=r.gC(r)
p=q.a
u=typeof p=="string"?4:5
break
case 4:o=v.h(0,p)
u=o instanceof A.ve?6:7
break
case 6:u=8
return f.we(A.eup(q.b,o))
case 8:case 7:case 5:u=2
break
case 3:return 0
case 1:return f.c=s.at(-1),3}}}},
eum(d){return new C.jz(A.f1N(d),x.E)},
f1N(d){return function(){var w=d
var v=0,u=2,t=[],s,r,q,p
return function $async$eum(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:if(typeof w=="string"){s=w.length!==0
r=w}else{r=null
s=!1}v=s?3:4
break
case 3:v=5
return e.b=r,1
case 5:v=1
break
case 4:if(A.eta(w)||!x.j.b(w)){v=1
break}s=J.af(w)
case 6:if(!s.t()){v=7
break}q=s.gC(s)
if(typeof q=="string"){p=q.length!==0
r=q}else{r=null
p=!1}v=p?8:9
break
case 8:v=10
return e.b=r,1
case 10:case 9:v=6
break
case 7:case 1:return 0
case 2:return e.c=t.at(-1),3}}}},
euo(d,e,f){return new C.jz(A.f1P(d,e,f),x.E)},
f1P(d,e,f){return function(){var w=d,v=e,u=f
var t=0,s=2,r=[],q,p,o,n,m
return function $async$euo(g,h,i){if(h===1){r.push(i)
t=s}for(;;)switch(t){case 0:if(A.eta(w)||!x.j.b(w)){t=1
break}q=J.af(w),p=x.f
case 3:if(!q.t()){t=4
break}o=q.gC(q)
t=u&&typeof o=="string"&&o.length!==0?5:7
break
case 5:t=8
return g.b=o,1
case 8:t=6
break
case 7:n=p.b(o)
if(n){m=J.Q(o)
m=typeof m.h(o,"componentId")=="string"&&typeof m.h(o,"path")=="string"}else m=!1
t=!m&&n?9:10
break
case 9:t=11
return g.we(A.eun(o,v))
case 11:case 10:case 6:t=3
break
case 4:case 1:return 0
case 2:return g.c=r.at(-1),3}}}},
eup(d,e){var w,v,u,t,s,r,q,p=null
A:{if(e instanceof A.x_){w=typeof d=="string"&&d.length!==0?C.a([d],x.s):D.t
break A}v=e instanceof A.wz
u=p
if(v){u=e.a
w=u
w=!0===w}else w=!1
if(w){w=D.t
break A}if(v)w=!1===u
else w=!1
if(w){w=A.eum(d)
break A}t=e instanceof A.EO
s=p
r=p
if(t){q=e.a
s=e.b
r=q}if(t){w=A.euo(d,r,s)
break A}w=p}return w},
eul(d,e){return new C.jz(A.f1M(d,e),x.E)},
f1M(d,e){return function(){var w=d,v=e
var u=0,t=2,s=[],r,q,p,o,n,m,l
return function $async$eul(f,g,h){if(g===1){s.push(h)
u=t}for(;;)switch(u){case 0:l=null
try{l=w.rM(v.c)}catch(k){if(C.a2(k) instanceof A.ig){u=1
break}else throw k}q=l.gasz().aUH(v.b)
p=J.Q(q)
if(p.gae(q)){u=1
break}o=v.e,o=new C.bx(o,C.N(o).i("bx<1,2>")).gT(0)
case 3:if(!o.t()){u=4
break}n=o.d
m=p.h(q,n.a)
u=m instanceof A.ve?5:6
break
case 5:u=7
return f.we(A.eup(n.b,m))
case 7:case 6:u=3
break
case 4:case 1:return 0
case 2:return f.c=s.at(-1),3}}}},
esc(d){var w,v,u
A:{w=!1
if(x.j.b(d)){w=J.iS(d,A.exH())
break A}v=x.f.b(d)
if(v)u=J.eT(d,"@path")
else u=!1
if(u)break A
if(v)u=J.E(J.r(d,"@call"),"@index")
else u=!1
if(u){w=!0
break A}if(v){w=J.iS(J.hJ(d),A.exH())
break A}break A}return w},
eYg(d,e,f){var w,v,u,t,s,r,q,p,o=null,n=A.e6h(d.x)
if((n==null?e:n).ac(0,B.bS)<0)return
w=C.ar(x.N)
v=C.a([f],x.s)
for(u=d.Q.a;v.length!==0;){t=v.pop()
if(!w.E(0,t))continue
s=u.h(0,t)
if(s==null)continue
if(A.esc(s.e))throw C.y(A.cT("Component '"+t+"' calls '@index' outside a list template.",o,"VALIDATION_FAILED",B.aO,o,o,o))
r=A.eul(d,s)
q=C.I(r,r.$ti.i("M.E"))
for(p=q.length-1;p>=0;--p)v.push(q[p])}},
aeq:function aeq(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=$
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m
_.Q=n
_.as=o
_.at=0},
bJt:function bJt(d,e,f){this.a=d
this.b=e
this.c=f},
bJu:function bJu(d,e){this.a=d
this.b=e},
bJv:function bJv(d){this.a=d},
bJ7:function bJ7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bJ8:function bJ8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bJo:function bJo(d,e){this.a=d
this.b=e},
bJp:function bJp(d,e){this.a=d
this.b=e},
bJq:function bJq(d,e){this.a=d
this.b=e},
bJr:function bJr(d,e){this.a=d
this.b=e},
bJj:function bJj(d,e){this.a=d
this.b=e},
bJk:function bJk(d,e){this.a=d
this.b=e},
bJl:function bJl(d,e){this.a=d
this.b=e},
bJm:function bJm(d,e){this.a=d
this.b=e},
bJh:function bJh(d,e,f){this.a=d
this.b=e
this.c=f},
bJi:function bJi(d,e,f){this.a=d
this.b=e
this.c=f},
bJn:function bJn(d,e){this.a=d
this.b=e},
bJs:function bJs(d,e){this.a=d
this.b=e},
bJd:function bJd(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bJc:function bJc(){},
bJe:function bJe(d,e,f){this.a=d
this.b=e
this.c=f},
bJf:function bJf(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bJg:function bJg(d,e,f){this.a=d
this.b=e
this.c=f},
bJ9:function bJ9(d){this.a=d},
bJa:function bJa(){},
bJ6:function bJ6(d){this.a=d},
bJb:function bJb(){},
aOG:function aOG(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dU1:function dU1(){},
dQ6:function dQ6(){},
e0o(d){var w
A:{if(d==null||!1===d||""===d){w=!1
break A}if(typeof d=="number"){w=d!==0&&!isNaN(d)
break A}w=!0
break A}return w},
f86(d){return A.eda(d)},
NI(d){var w
A:{if(typeof d=="number"){w=d
break A}if(C.hH(d)){w=d?1:0
break A}if(typeof d=="string"){w=A.f0C(d)
break A}w=0/0
break A}return w},
f0C(d){var w=D.b.p(d),v=$.eCo()
if(!v.b.test(w))return 0/0
v=C.vb(w)
return v==null?0/0:v},
xJ(d){if(d==null)return""
if(typeof d=="string")return d
if(typeof d=="number")return A.f0u(d)
if(x.f.b(d)||x.j.b(d))return D.R.bo(A.ecl(d),new A.dYt())
return J.a_(d)},
f0u(d){var w,v=!1
if(isFinite(d))v=d===(d<0?Math.ceil(d):Math.floor(d))&&d>=-9223372036854776e3&&d<9223372036854776e3
if(v)return D.m.q(D.k.ab(d))
w=D.k.q(d)
return D.b.cU(w,".0")?D.b.Z(w,0,w.length-2):w},
ecl(d){var w,v,u,t
A:{w=!1
if(typeof d=="number"){if(isFinite(d))w=d===(d<0?Math.ceil(d):Math.floor(d))&&d>=-9223372036854776e3&&d<9223372036854776e3
v=d}else v=null
if(w){w=J.bG(v)
break A}if(x.f.b(d)){w=C.J(x.N,x.X)
for(u=J.dr(d),u=u.gT(u);u.t();){t=u.gC(u)
w.n(0,J.a_(t.a),A.ecl(t.b))}break A}if(x.j.b(d)){w=[]
for(u=J.af(d);u.t();)w.push(A.ecl(u.gC(u)))
break A}w=d
break A}return w},
fdZ(d,e){var w=null,v="Value does not match required pattern.",u=A.f4I(A.xJ(e)),t=A.xJ(d)
if(new C.tG(t).gD(0)>4096)return new A.iG(!1,v,w,w)
return u.b.test(t)?B.wJ:new A.iG(!1,v,w,w)},
fdW(d,e,f){var w,v,u,t=null
A:{if(typeof d=="string"){w=d.length
break A}if(x.j.b(d)){w=J.am(d)
break A}w=0
break A}v=A.NI(e)
u=A.NI(f)
if(e!=null&&!isNaN(v)&&w<v)return new A.iG(!1,"Minimum length is "+A.xJ(v)+".",t,t)
if(f!=null&&!isNaN(u)&&w>u)return new A.iG(!1,"Maximum length is "+A.xJ(u)+".",t,t)
return B.wJ},
fdX(d,e,f){var w,v,u=null,t=A.NI(d)
if(!isFinite(t))return new A.iG(!1,"Value must be a valid number.",u,u)
w=A.NI(e)
v=A.NI(f)
if(e!=null&&!isNaN(w)&&t<w)return new A.iG(!1,"Minimum value is "+A.xJ(w)+".",u,u)
if(f!=null&&!isNaN(v)&&t>v)return new A.iG(!1,"Maximum value is "+A.xJ(v)+".",u,u)
return B.wJ},
etq(d,e){var w=null
if(x.j.b(e)&&J.am(e)>=2)return e
throw C.y(A.jk(d+" requires at least 2 values",w,"EXPRESSION_ERROR",w,d,w,w))},
f6u(d,e){var w,v,u,t,s,r,q,p=new A.blV().as0(0,A.xJ(d))
if(!D.c.aO(p,new A.e_0()))return new C.ab(p,A.f6J(),C.a3(p).i("ab<1,c>")).hz(0)
w=x.N
v=A.a8D(e.a,e.b,e.x,new A.ai4(256,null,C.J(w,x.dI)),null,e.as,e.at,e.Q,e.c,e.ch,e.ay,e.d,e.e,e.z,e.CW,e.y,e.f)
u=[]
for(t=p.length,s=x.f,r=0;r<p.length;p.length===t||(0,C.K)(p),++r){q=p[r]
if(s.b(q))u.push(v.a4Q(v.U4(q),0))
else u.push(q)}return A.Ac(new A.e_1(u),w)},
f9n(d,e){var w,v,u,t=null,s="openUrl",r="EXPRESSION_ERROR"
if(typeof d!="string"||D.b.p(d).length===0)return t
w=C.jW(D.b.p(d))
if(w==null)throw C.y(A.jk("Invalid URL specified: "+d,t,r,t,s,t,t))
v=w.gex().toLowerCase()
if(!B.dQY.k(0,v))throw C.y(A.jk(D.b.gae(v)?"URL must be absolute: "+d:"Unsupported URL scheme: "+v+":",t,r,t,s,t,t))
u=A.jk("openUrl has no handler; pass an OpenUrlCallback when building the basic catalog.",t,r,t,s,t,t)
throw C.y(u)},
f3d(d,e,f,g,h,i,j){var w=new A.dWg(j),v=new A.dWe()
return C.a7(["required",w.$1(new A.dW4()),"regex",w.$1(new A.dW5()),"length",w.$1(new A.dW6()),"numeric",w.$1(new A.dW7()),"email",w.$1(new A.dW8()),"formatString",new A.dW9(),"formatNumber",v.$1(f),"formatCurrency",v.$1(d),"formatDate",v.$1(e),"pluralize",v.$1(h),"openUrl",new A.dWa(g),"and",new A.dWb(i),"or",new A.dWc(i),"not",new A.dWd(i)],x.N,x.jZ)},
axy:function axy(d,e,f,g,h,i,j,k){var _=this
_.ax=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i
_.f=j
_.r=k},
dYt:function dYt(){},
e_0:function e_0(){},
e_1:function e_1(d){this.a=d},
e__:function e__(){},
dWg:function dWg(d){this.a=d},
dWh:function dWh(d,e){this.a=d
this.b=e},
dWe:function dWe(){},
dWf:function dWf(d){this.a=d},
dW4:function dW4(){},
dW5:function dW5(){},
dW6:function dW6(){},
dW7:function dW7(){},
dW8:function dW8(){},
dW9:function dW9(){},
dWa:function dWa(d){this.a=d},
dWb:function dWb(d){this.a=d},
dWc:function dWc(d){this.a=d},
dWd:function dWd(d){this.a=d},
faM(d){var w,v,u="en_US"
if(d.length===0)return u
try{w=A.eeY(A.ed2(d),A.ex4(),new A.e3G())
if(w==null)w=u
return w}catch(v){return u}},
esx(d){var w
if(d==null)return null
w=A.NI(d)
if(isNaN(w)||w==1/0||w==-1/0)return null
return D.m.K(D.k.ab(w),0,20)},
f6t(d,e,f,g){var w,v,u=A.NI(d)
if(!isFinite(u))return""
w=A.eMu(g)
v=A.esx(e)
if(v!=null){w.db=!1
w.ax=!0
w.ay=v
w.at=Math.max(w.at,v)
w.as=!0
w.at=v
w.ay=Math.min(v,v)}if(f!=null&&!A.e0o(f))w.f=w.e=0
return w.F4(u)},
f6r(d,e,f,g,h){var w,v,u,t=A.NI(d)
if(!isFinite(t))return""
w=A.xJ(e)
v=A.esx(f)
if(v==null)v=2
u=A.eMv(v,h,w.toUpperCase())
if(g!=null&&!A.e0o(g))u.f=u.e=0
return u.F4(t)},
f0L(d){var w=A.f0H(d)
if(w==null||!A.eZr(d,w.b))return null
return w},
eZr(d,e){var w,v,u,t=$.eE7().bq(d)
if(t==null)return!1
w=new A.dQn(t)
v=!1
if(J.E(w.$1(1),C.cP(e)))if(J.E(w.$1(2),C.cK(e)))if(J.E(w.$1(3),C.dm(e))){u=w.$1(4)
if(u==null)u=C.jr(e)
if(J.E(u,C.jr(e))){u=w.$1(5)
if(u==null)u=C.kT(e)
if(J.E(u,C.kT(e))){w=w.$1(6)
if(w==null)w=C.C8(e)
w=J.E(w,C.C8(e))}else w=v}else w=v}else w=v
else w=v
else w=v
return w},
f0H(d){var w,v,u,t,s,r,q,p,o,n,m=null,l=C.em(d)
if(l==null)return m
w=$.eDX().bq(d)
if(w!=null){v=w.b
u=v[1]!=null||v[2]!=null}else u=!1
if(!u){t=C.bi4(C.cP(l),C.cK(l),C.dm(l),C.jr(l),C.kT(l),C.C8(l),C.aGn(l),l.b)
return new C.anw(t,t)}s=l.d5()
v=w.b
r=v[2]
if(r!=null){q=r==="-"?-1:1
r=v[3]
r.toString
p=C.eS(r,m,m)
v=v[4]
if(v==null)o=0
else{v=v
v.toString
o=C.eS(v,m,m)}n=q*(p*60+o)}else n=0
return new C.anw(s,s.eR(C.cM(0,0,0,n,0).a))},
f21(d){var w=new A.dU0()
return C.n(w.$2(C.cP(d),4))+"-"+C.n(w.$1(C.cK(d)))+"-"+C.n(w.$1(C.dm(d)))+"T"+C.n(w.$1(C.jr(d)))+":"+C.n(w.$1(C.kT(d)))+":"+C.n(w.$1(C.C8(d)))+"."+C.n(w.$2(C.aGn(d),3))+"Z"},
f6s(d,e,f){var w,v,u,t,s,r,q,p,o=null
if(!A.e0o(d))return""
w=A.f0L(A.xJ(d))
if(w==null)return""
v=A.e0o(f)?A.xJ(f):""
if(v==="ISO")return A.f21(w.a)
u=w.b
t=$.esl
if(t==null)t=$.esl=C.a7(["en_ISO",A.cy(B.dj,B.cpj,B.chf,B.jJ,B.fz,0,3,D.ej,"en_ISO",B.bt,D.dl,B.kW,D.mv,B.dk,B.eP,D.ej,B.bt,D.dl,D.mv,B.eP,B.eO,B.cCr,B.eO,B.b0,o),"af",A.cy(B.cm7,B.cyB,B.cp,B.caV,B.cny,6,5,B.afR,"af",B.bt,B.aaa,B.cnn,B.a7l,B.lx,B.afg,B.afR,B.bt,B.aaa,B.a7l,B.afg,B.abm,B.c7,B.abm,B.b0,o),"am",A.cy(B.cnP,B.FJ,B.cp,B.c6s,B.cDD,6,5,B.ae0,"am",B.ael,B.a6L,B.cbk,B.a8Y,B.cki,B.aep,B.ae0,B.ael,B.a6L,B.a8Y,B.aep,B.a6z,B.jI,B.a6z,B.b0,o),"ar",A.cy(B.Qc,B.Qv,B.Q9,B.Q6,B.Qn,5,4,B.pJ,"ar",B.Gd,B.vk,B.vh,B.pJ,B.vh,B.kU,B.pJ,B.Gd,B.vk,B.pJ,B.kU,B.kU,B.jI,B.kU,B.z5,o),"ar_DZ",A.cy(B.Qc,B.Qv,B.Q9,B.Q6,B.Qn,5,4,B.Gf,"ar_DZ",B.acF,B.vk,B.vh,B.Gf,B.vh,B.kU,B.Gf,B.acF,B.vk,B.Gf,B.kU,B.kU,B.jI,B.kU,B.z5,o),"ar_EG",A.cy(B.Qc,B.Qv,B.Q9,B.Q6,B.Qn,5,4,B.pJ,"ar_EG",B.Gd,B.vk,B.vh,B.pJ,B.vh,B.kU,B.pJ,B.Gd,B.vk,B.pJ,B.kU,B.kU,B.jI,B.kU,B.z5,"\u0660"),"as",A.cy(B.cGB,B.cEE,B.cp,B.cwn,B.cFv,6,5,B.a86,"as",B.a6h,B.abJ,B.cYV,B.acM,B.cT0,B.aaT,B.a86,B.a6h,B.abJ,B.acM,B.aaT,B.acl,B.c8i,B.acl,B.lw,"\u09e6"),"az",A.cy(B.mB,B.cIJ,B.cp,B.cSG,B.cWM,0,6,B.a9L,"az",B.eQ,B.aei,B.ctc,B.aeE,B.cmd,B.cde,B.a9L,B.eQ,B.aei,B.aeE,B.cXd,B.aem,B.c7,B.aem,B.b0,o),"be",A.cy(B.jH,B.cJH,B.ci,B.cid,B.cjA,0,6,B.cWH,"be",B.ag9,B.a7k,B.cmH,B.crw,B.cIY,B.a8g,B.csS,B.ag9,B.a7k,B.can,B.a8g,B.abW,B.ckW,B.abW,B.b0,o),"bg",A.cy(B.jH,B.cal,B.ci,B.cRs,B.cvL,0,3,B.a8J,"bg",B.aee,B.Gj,B.cJo,B.acr,B.ck3,B.Gv,B.a8J,B.aee,B.Gj,B.acr,B.Gv,B.ack,B.ctG,B.ack,B.b0,o),"bm",A.cy(B.dj,B.cf8,B.cp,B.cd4,B.ckD,0,6,B.afO,"bm",B.a8V,B.agJ,B.cQx,B.a9P,B.cjk,B.ae6,B.afO,B.a8V,B.agJ,B.a9P,B.ae6,B.aa1,B.c7,B.aa1,B.b0,o),"bn",A.cy(B.dj,B.zm,B.cp,B.cEz,B.c7y,6,5,B.aey,"bn",B.aeg,B.a8H,B.agy,B.cPm,B.agy,B.a8u,B.aey,B.aeg,B.a8H,B.c9M,B.a8u,B.aef,B.jI,B.aef,B.b0,"\u09e6"),"br",A.cy(B.ccm,B.FJ,B.vr,B.crN,B.cFq,0,6,B.aae,"br",B.a8o,B.a8f,B.cay,B.a9u,B.csa,B.a9Y,B.aae,B.a8o,B.a8f,B.a9u,B.a9Y,B.afJ,B.c7,B.afJ,B.b0,o),"bs",A.cy(B.z7,B.cys,B.aeH,B.cbO,B.a83,0,6,B.agS,"bs",B.cum,B.a6f,B.cY7,B.aev,B.cjn,B.F7,B.agS,B.rw,B.Fs,B.aev,B.F7,B.Fu,B.c7,B.Fu,B.b0,o),"ca",A.cy(B.z7,B.cdW,B.vr,B.cIL,B.cuu,0,3,B.cai,"ca",B.acf,B.Fp,B.cGr,B.c5j,B.cDg,B.Fp,B.cHv,B.acf,B.Fp,B.ceg,B.Fp,B.adU,B.QU,B.adU,B.b0,o),"chr",A.cy(B.cSK,B.rL,B.ci,B.c5N,B.fz,0,6,B.a7u,"chr",B.abZ,B.a6p,B.ctf,B.aax,B.dk,B.ahg,B.a7u,B.abZ,B.a6p,B.aax,B.ahg,B.adZ,B.jI,B.adZ,B.b0,o),"cs",A.cy(B.cDM,B.cn8,B.cp,B.ci7,B.cID,0,3,B.cOW,"cs",B.eQ,B.af8,B.cgP,B.afW,B.dk,B.a6n,B.cbY,B.eQ,B.af8,B.afW,B.a6n,B.ad1,B.c9A,B.ad1,B.b0,o),"cy",A.cy(B.cw1,B.abg,B.aeH,B.cHr,B.cdZ,0,3,B.aa0,"cy",B.aed,B.aeN,B.cEa,B.c8Z,B.cee,B.csZ,B.aa0,B.aed,B.aeN,B.cgK,B.cz6,B.a74,B.c7,B.a74,B.b0,o),"da",A.cy(B.mB,B.ceA,B.cp,B.cc5,B.vi,0,3,B.a7j,"da",B.bt,B.mx,B.vn,B.abh,B.ctL,B.a9n,B.a7j,B.bt,B.mx,B.abh,B.a9n,B.py,B.Ge,B.py,B.b0,o),"de",A.cy(B.dj,B.FE,B.ci,B.pE,B.pE,0,3,B.Fc,"de",B.bt,B.pC,B.Gs,B.aeA,B.dk,B.PP,B.Fc,B.bt,B.pC,B.Fk,B.QV,B.vD,B.c7,B.vD,B.b0,o),"de_AT",A.cy(B.dj,B.FE,B.ci,B.pE,B.pE,0,3,B.agQ,"de_AT",B.bt,B.pC,B.Gs,B.cnJ,B.dk,B.PP,B.agQ,B.bt,B.pC,B.cac,B.QV,B.vD,B.c7,B.vD,B.b0,o),"de_CH",A.cy(B.dj,B.FE,B.ci,B.pE,B.pE,0,3,B.Fc,"de_CH",B.bt,B.pC,B.Gs,B.aeA,B.dk,B.PP,B.Fc,B.bt,B.pC,B.Fk,B.QV,B.vD,B.c7,B.vD,B.b0,o),"el",A.cy(B.cuq,B.Qa,B.cCi,B.cO6,B.cri,0,3,B.ctS,"el",B.ah1,B.acY,B.cEi,B.c6V,B.cUP,B.a7E,B.cM7,B.ah1,B.acY,B.crV,B.a7E,B.a6P,B.iq,B.a6P,B.b0,o),"en",A.cy(B.dj,B.rL,B.ci,B.jJ,B.fz,6,5,D.ej,"en",B.bt,D.dl,B.kW,D.mv,B.dk,B.eP,D.ej,B.bt,D.dl,D.mv,B.eP,B.eO,B.iq,B.eO,B.b0,o),"en_AU",A.cy(B.jH,B.zw,B.ci,B.jJ,B.fz,0,6,D.ej,"en_AU",B.bt,B.csR,B.kW,B.ckq,B.dk,B.eP,D.ej,B.bt,D.dl,B.iZ,B.eP,B.eO,B.iq,B.eO,B.b0,o),"en_CA",A.cy(B.kT,B.cnu,B.ci,B.jJ,B.fz,6,5,D.ej,"en_CA",B.bt,D.dl,B.kW,D.mv,B.dk,B.eP,D.ej,B.bt,D.dl,D.mv,B.eP,B.eO,B.iq,B.eO,B.b0,o),"en_GB",A.cy(B.jH,B.zb,B.ci,B.jJ,B.fz,0,3,D.ej,"en_GB",B.bt,D.dl,B.kW,B.iZ,B.dk,B.eP,D.ej,B.bt,D.dl,B.iZ,B.eP,B.eO,B.c7,B.eO,B.b0,o),"en_IE",A.cy(B.kT,B.FJ,B.ci,B.jJ,B.fz,0,3,D.ej,"en_IE",B.bt,D.dl,B.kW,B.iZ,B.dk,B.eP,D.ej,B.bt,D.dl,B.iZ,B.eP,B.eO,B.c7,B.eO,B.b0,o),"en_IN",A.cy(B.jH,B.abg,B.ci,B.jJ,B.fz,6,5,D.ej,"en_IN",B.bt,D.dl,B.kW,B.iZ,B.dk,B.eP,D.ej,B.bt,D.dl,B.iZ,B.eP,B.eO,B.iq,B.eO,B.lw,o),"en_MY",A.cy(B.jH,B.zb,B.ci,B.jJ,B.fz,0,6,D.ej,"en_MY",B.bt,D.dl,B.kW,B.iZ,B.dk,B.eP,D.ej,B.bt,D.dl,B.iZ,B.eP,B.eO,B.iq,B.eO,B.b0,o),"en_NZ",A.cy(B.jH,B.zb,B.ci,B.jJ,B.fz,0,6,D.ej,"en_NZ",B.bt,D.dl,B.kW,B.iZ,B.dk,B.eP,D.ej,B.bt,D.dl,B.iZ,B.eP,B.eO,B.iq,B.eO,B.b0,o),"en_SG",A.cy(B.jH,B.zw,B.ci,B.jJ,B.fz,6,5,D.ej,"en_SG",B.bt,D.dl,B.kW,B.iZ,B.dk,B.eP,D.ej,B.bt,D.dl,B.iZ,B.eP,B.eO,B.iq,B.eO,B.b0,o),"en_US",A.cy(B.dj,B.rL,B.ci,B.jJ,B.fz,6,5,D.ej,"en_US",B.bt,D.dl,B.kW,D.mv,B.dk,B.eP,D.ej,B.bt,D.dl,D.mv,B.eP,B.eO,B.iq,B.eO,B.b0,o),"en_ZA",A.cy(B.jH,B.cgV,B.ci,B.jJ,B.fz,6,5,D.ej,"en_ZA",B.bt,D.dl,B.kW,B.iZ,B.dk,B.eP,D.ej,B.bt,D.dl,B.iZ,B.eP,B.eO,B.c7,B.eO,B.b0,o),"es",A.cy(B.z7,B.Qj,B.ci,B.zt,B.aca,0,3,B.mG,"es",B.mz,B.Gm,B.a97,B.pG,B.ip,B.mC,B.mG,B.mz,B.Gm,B.pG,B.mC,B.mE,B.QU,B.mE,B.b0,o),"es_419",A.cy(B.kT,B.Qj,B.ci,B.zt,B.nW,0,3,B.mG,"es_419",B.mz,B.io,B.Fn,B.pG,B.ip,B.mC,B.mG,B.mz,B.io,B.pG,B.mC,B.mE,B.iq,B.mE,B.b0,o),"es_ES",A.cy(B.z7,B.Qj,B.ci,B.zt,B.aca,0,3,B.mG,"es_ES",B.mz,B.Gm,B.a97,B.pG,B.ip,B.mC,B.mG,B.mz,B.Gm,B.pG,B.mC,B.mE,B.QU,B.mE,B.b0,o),"es_MX",A.cy(B.z7,B.cft,B.ci,B.zt,B.nW,6,5,B.mG,"es_MX",B.mz,B.io,B.Fn,B.a9O,B.ip,B.mC,B.mG,B.mz,B.io,B.a9O,B.mC,B.mE,B.iq,B.mE,B.b0,o),"es_US",A.cy(B.kT,B.cA5,B.ci,B.zt,B.nW,6,5,B.mG,"es_US",B.mz,B.io,B.cOE,B.pG,B.ip,B.mC,B.mG,B.mz,B.io,B.pG,B.mC,B.mE,B.iq,B.mE,B.b0,o),"et",A.cy(B.dj,B.cAp,B.cp,B.cwL,B.cA3,0,3,B.a8k,"et",B.aaY,B.GF,B.vn,B.ah6,B.lx,B.GF,B.a8k,B.aaY,B.GF,B.ah6,B.GF,B.a6j,B.c7,B.a6j,B.b0,o),"eu",A.cy(B.cDm,B.c6c,B.cb9,B.cTP,B.cit,0,3,B.a8c,"eu",B.aaE,B.agX,B.ceT,B.a8N,B.cjx,B.a9l,B.a8c,B.aaE,B.agX,B.a8N,B.a9l,B.abu,B.abb,B.abu,B.b0,o),"fa",A.cy(B.cCP,B.cNk,B.ci1,B.cbm,B.crl,5,4,B.cmK,"fa",B.acd,B.a6c,B.cFi,B.Q0,B.cV0,B.FP,B.Q0,B.acd,B.a6c,B.Q0,B.FP,B.FP,B.afm,B.FP,B.c8t,"\u06f0"),"fi",A.cy(B.ceF,B.cSW,B.cp,B.cXR,B.cwV,0,3,B.cih,"fi",B.a6w,B.afe,B.cnq,B.a6R,B.cru,B.a6O,B.cdO,B.a6w,B.afe,B.a6R,B.a6O,B.cA9,B.ch0,B.cL7,B.b0,o),"fil",A.cy(B.jH,B.rL,B.ci,B.jJ,B.fz,6,5,B.GG,"fil",B.vq,B.pD,B.a8W,B.vq,B.dk,B.pD,B.GG,B.agb,B.pD,B.vq,B.pD,B.Fz,B.iq,B.Fz,B.b0,o),"fr",A.cy(B.dj,B.FJ,B.vr,B.QT,B.Q8,0,3,B.vo,"fr",B.bt,B.io,B.R_,B.Fm,B.ip,B.vA,B.vo,B.bt,B.io,B.Fm,B.vA,B.vs,B.c7,B.vs,B.b0,o),"fr_CA",A.cy(B.kT,B.ae2,B.vr,B.QT,B.Q8,6,5,B.vo,"fr_CA",B.bt,B.io,B.R_,B.a8j,B.ip,B.vA,B.vo,B.bt,B.io,B.a8j,B.vA,B.vs,B.c8s,B.vs,B.b0,o),"fr_CH",A.cy(B.dj,B.a7z,B.vr,B.QT,B.Q8,0,3,B.vo,"fr_CH",B.bt,B.io,B.R_,B.Fm,B.ip,B.vA,B.vo,B.bt,B.io,B.Fm,B.vA,B.vs,B.chy,B.vs,B.b0,o),"fur",A.cy(B.cdA,B.chA,B.cp,B.afF,B.afF,0,6,B.a9H,"fur",B.a7Y,B.io,B.c7A,B.aaX,B.ip,B.abN,B.a9H,B.a7Y,B.io,B.aaX,B.abN,B.afY,B.c7,B.afY,B.b0,o),"ga",A.cy(B.cmJ,B.Qa,B.cp,B.cN5,B.coi,0,3,B.a96,"ga",B.ah4,B.agR,B.c8f,B.a7V,B.coa,B.ah8,B.a96,B.ah4,B.agR,B.a7V,B.ah8,B.af7,B.c7,B.af7,B.b0,o),"gl",A.cy(B.kT,B.ca2,B.ci,B.cmk,B.nW,0,3,B.a6X,"gl",B.csL,B.cTV,B.Fn,B.aa5,B.ip,B.abS,B.a6X,B.ci8,B.cmW,B.aa5,B.abS,B.afK,B.c7,B.afK,B.b0,o),"gsw",A.cy(B.caM,B.FE,B.cp,B.pE,B.pE,0,3,B.adY,"gsw",B.bt,B.pC,B.Gs,B.Fk,B.dk,B.a7n,B.adY,B.bt,B.pC,B.Fk,B.a7n,B.aeB,B.c7,B.aeB,B.b0,o),"gu",A.cy(B.dj,B.zm,B.cp,B.cpL,B.ctr,6,5,B.a8X,"gu",B.a9p,B.afi,B.civ,B.aeY,B.dk,B.aek,B.a8X,B.a9p,B.afi,B.aeY,B.aek,B.a8b,B.acm,B.a8b,B.lw,o),"haw",A.cy(B.dj,B.zw,B.cp,B.a8e,B.a8e,6,5,B.a8n,"haw",B.eQ,D.dl,B.dk,B.ad6,B.dk,B.abx,B.a8n,B.eQ,D.dl,B.ad6,B.abx,B.age,B.iq,B.age,B.b0,o),"he",A.cy(B.dj,B.aeS,B.ci,B.a8S,B.aau,6,5,B.FO,"he",B.eQ,B.Fi,B.a7q,B.Fx,B.dk,B.Gi,B.FO,B.eQ,B.Fi,B.Fx,B.Gi,B.FK,B.GB,B.FK,B.z5,o),"hi",A.cy(B.jH,B.zw,B.ci,B.cNn,B.c9n,6,5,B.a77,"hi",B.aaO,B.FL,B.cHH,B.a9h,B.cGN,B.a8q,B.a77,B.aaO,B.FL,B.a9h,B.a8q,B.a9m,B.jI,B.a9m,B.lw,o),"hr",A.cy(B.dj,B.cdk,B.cp,B.c8A,B.csY,0,6,B.cL2,"hr",B.a7r,B.a6f,B.vn,B.afB,B.cU2,B.F7,B.cGR,B.a7r,B.Fs,B.afB,B.F7,B.Fu,B.cw6,B.Fu,B.b0,o),"hu",A.cy(B.ciJ,B.coN,B.cp,B.cMY,B.ciN,0,3,B.a6o,"hu",B.aci,B.a6t,B.c7P,B.a9K,B.c8U,B.ab0,B.a6o,B.aci,B.a6t,B.a9K,B.ab0,B.agC,B.GB,B.agC,B.b0,o),"hy",A.cy(B.cbw,B.cH7,B.ci,B.cmE,B.clR,0,6,B.ce7,"hy",B.aaz,B.a8C,B.car,B.abf,B.cmZ,B.abI,B.cEH,B.aaz,B.a8C,B.abf,B.abI,B.a8G,B.c7,B.a8G,B.b0,o),"id",A.cy(B.dj,B.afw,B.cp,B.agO,B.ab8,6,5,B.Gl,"id",B.bt,B.Fo,B.abV,B.Fe,B.lx,B.Gz,B.Gl,B.bt,B.Fo,B.Fe,B.Gz,B.FG,B.Ge,B.FG,B.b0,o),"in",A.cy(B.dj,B.afw,B.cp,B.agO,B.ab8,6,5,B.Gl,"in",B.bt,B.Fo,B.abV,B.Fe,B.lx,B.Gz,B.Gl,B.bt,B.Fo,B.Fe,B.Gz,B.FG,B.Ge,B.FG,B.b0,o),"is",A.cy(B.chN,B.cHW,B.ci,B.cnB,B.vi,0,3,B.aeI,"is",B.aba,B.ad7,B.cXZ,B.ahh,B.cfK,B.ae1,B.aeI,B.aba,B.ad7,B.ahh,B.ae1,B.a9s,B.c7,B.a9s,B.b0,o),"it",A.cy(B.a9B,B.clQ,B.rF,B.a8t,B.nW,0,3,B.GD,"it",B.Fr,B.Gp,B.GC,B.Fh,B.ip,B.Fb,B.GD,B.Fr,B.Gp,B.Fh,B.Fb,B.FH,B.c7,B.FH,B.b0,o),"it_CH",A.cy(B.a9B,B.a7z,B.rF,B.a8t,B.nW,0,3,B.GD,"it_CH",B.Fr,B.Gp,B.GC,B.Fh,B.ip,B.Fb,B.GD,B.Fr,B.Gp,B.Fh,B.Fb,B.FH,B.c7,B.FH,B.b0,o),"iw",A.cy(B.dj,B.aeS,B.ci,B.a8S,B.aau,6,5,B.FO,"iw",B.eQ,B.Fi,B.a7q,B.Fx,B.dk,B.Gi,B.FO,B.eQ,B.Fi,B.Fx,B.Gi,B.FK,B.GB,B.FK,B.z5,o),"ja",A.cy(B.c62,B.cED,B.cp,B.a9o,B.a9o,6,5,B.ir,"ja",B.eQ,B.FQ,B.crX,B.ir,B.dk,B.FQ,B.ir,B.eQ,B.FQ,B.ir,B.FQ,B.a99,B.cwa,B.a99,B.b0,o),"ka",A.cy(B.mB,B.cor,B.ci,B.cKS,B.cEw,0,6,B.a7W,"ka",B.acB,B.a6Q,B.cbK,B.aaK,B.cgy,B.aeX,B.a7W,B.acB,B.a6Q,B.aaK,B.aeX,B.agV,B.c7,B.agV,B.b0,o),"kk",A.cy(B.dj,B.c7n,B.ci,B.cd0,B.c7L,0,6,B.ckp,"kk",B.afj,B.a67,B.cJf,B.a6r,B.cBU,B.a8E,B.c6o,B.afj,B.a67,B.a6r,B.a8E,B.a9e,B.c7,B.a9e,B.b0,o),"km",A.cy(B.mB,B.Qa,B.ci,B.cck,B.crC,6,5,B.Fl,"km",B.ah5,B.a8A,B.a6I,B.Fl,B.a6I,B.a9D,B.Fl,B.ah5,B.a8A,B.Fl,B.a9D,B.chY,B.jI,B.cG9,B.b0,o),"kn",A.cy(B.mB,B.cL6,B.cp,B.cTi,B.cio,6,5,B.ac1,"kn",B.a7y,B.a7O,B.cgE,B.adW,B.ci3,B.aej,B.ac1,B.a7y,B.a7O,B.adW,B.aej,B.aa8,B.acm,B.aa8,B.lw,o),"ko",A.cy(B.cbT,B.cSQ,B.cp,B.cH4,B.fz,6,5,B.vw,"ko",B.vw,B.Gx,B.c9r,B.vw,B.cV7,B.Gx,B.vw,B.vw,B.Gx,B.vw,B.Gx,B.aaw,B.csH,B.aaw,B.b0,o),"ky",A.cy(B.cnU,B.cE2,B.cp,B.cGy,B.cl9,0,6,B.a9a,"ky",B.FB,B.a7A,B.cHb,B.cfr,B.cr1,B.agH,B.cMc,B.FB,B.a7A,B.cjW,B.agH,B.ab6,B.c7,B.ab6,B.b0,o),"ln",A.cy(B.c60,B.cBZ,B.cp,B.ciB,B.cqq,0,6,B.a9g,"ln",B.agT,B.abA,B.cIu,B.ae_,B.cpd,B.a7M,B.a9g,B.agT,B.abA,B.ae_,B.a7M,B.a7H,B.c7,B.a7H,B.b0,o),"lo",A.cy(B.ckl,B.cup,B.ci,B.cEv,B.cfi,6,5,B.a75,"lo",B.eQ,B.a88,B.cVv,B.a6i,B.coG,B.a9f,B.a75,B.eQ,B.a88,B.a6i,B.a9f,B.a79,B.cGm,B.a79,B.b0,o),"lt",A.cy(B.ciq,B.c6Q,B.cp,B.cdB,B.a7K,0,3,B.cOO,"lt",B.afQ,B.a7a,B.cfQ,B.aeG,B.cEn,B.ahd,B.cmT,B.afQ,B.a7a,B.aeG,B.ahd,B.ae3,B.c7,B.ae3,B.b0,o),"lv",A.cy(B.coo,B.cl_,B.cp,B.cC3,B.cL5,0,6,B.a7_,"lv",B.bt,B.aaV,B.cdR,B.af4,B.cVC,B.cl7,B.a7_,B.bt,B.aaV,B.af4,B.cgf,B.cGU,B.c7,B.cd9,B.b0,o),"mg",A.cy(B.dj,B.c97,B.cp,B.cnE,B.fz,0,6,B.a8T,"mg",B.bt,B.aeP,B.clY,B.ab9,B.ip,B.afk,B.a8T,B.bt,B.aeP,B.ab9,B.afk,B.afS,B.c7,B.afS,B.b0,o),"mk",A.cy(B.cGF,B.cew,B.ci,B.ccU,B.cYB,0,6,B.aby,"mk",B.FF,B.Gj,B.c7H,B.a66,B.c6x,B.a9d,B.aby,B.FF,B.Gj,B.a66,B.a9d,B.ab7,B.c7,B.ab7,B.b0,o),"ml",A.cy(B.dj,B.cVf,B.ci,B.cwx,B.cmq,6,5,B.afM,"ml",B.acI,B.ckh,B.aeK,B.aaB,B.aeK,B.a9X,B.afM,B.acI,B.cf9,B.aaB,B.a9X,B.cv_,B.cEG,B.cYq,B.lw,o),"mn",A.cy(B.cLd,B.cpP,B.cp,B.cuH,B.cat,0,6,B.ch3,"mn",B.a7J,B.Fy,B.ch5,B.a8O,B.cdr,B.Fy,B.cJZ,B.a7J,B.Fy,B.a8O,B.Fy,B.cYa,B.abb,B.cNW,B.b0,o),"mr",A.cy(B.mB,B.zm,B.ci,B.cUM,B.cgw,6,5,B.agx,"mr",B.ab2,B.FL,B.cEo,B.aex,B.c6M,B.adX,B.agx,B.ab2,B.FL,B.aex,B.adX,B.abj,B.jI,B.abj,B.lw,"\u0966"),"ms",A.cy(B.cmS,B.ctk,B.rF,B.agK,B.agK,0,6,B.ac0,"ms",B.a87,B.agB,B.cgO,B.a8v,B.coV,B.ad0,B.ac0,B.a87,B.agB,B.a8v,B.ad0,B.a9r,B.iq,B.a9r,B.b0,o),"mt",A.cy(B.jH,B.cbF,B.cp,B.c91,B.cnN,6,5,B.afE,"mt",B.cr4,B.ciV,B.cpy,B.afH,B.lx,B.ags,B.afE,B.csU,B.cKz,B.afH,B.ags,B.a94,B.c7,B.a94,B.b0,o),"my",A.cy(B.cqp,B.cFg,B.cp,B.caK,B.cKl,6,5,B.a9v,"my",B.abF,B.aaL,B.co8,B.a7F,B.dk,B.Gq,B.a9v,B.abF,B.aaL,B.a7F,B.Gq,B.Gq,B.c8I,B.Gq,B.b0,"\u1040"),"nb",A.cy(B.kT,B.PN,B.ci,B.Qe,B.vi,0,3,B.vu,"nb",B.bt,B.mx,B.vn,B.QS,B.lx,B.vt,B.vu,B.bt,B.mx,B.PQ,B.vt,B.py,B.c7,B.py,B.b0,o),"ne",A.cy(B.cZ5,B.c8o,B.rF,B.acz,B.acz,6,5,B.GE,"ne",B.cs3,B.agN,B.ac7,B.GE,B.ac7,B.a6g,B.GE,B.c9x,B.agN,B.GE,B.a6g,B.a6M,B.c7,B.a6M,B.b0,"\u0966"),"nl",A.cy(B.kT,B.cni,B.ci,B.cLc,B.ccg,0,3,B.agi,"nl",B.bt,B.acg,B.ciG,B.abe,B.lx,B.a8D,B.agi,B.bt,B.acg,B.abe,B.a8D,B.abT,B.c7,B.abT,B.b0,o),"no",A.cy(B.kT,B.PN,B.ci,B.Qe,B.vi,0,3,B.vu,"no",B.bt,B.mx,B.vn,B.QS,B.lx,B.vt,B.vu,B.bt,B.mx,B.PQ,B.vt,B.py,B.c7,B.py,B.b0,o),"no_NO",A.cy(B.kT,B.PN,B.ci,B.Qe,B.vi,0,3,B.vu,"no_NO",B.bt,B.mx,B.vn,B.QS,B.lx,B.vt,B.vu,B.bt,B.mx,B.PQ,B.vt,B.py,B.c7,B.py,B.b0,o),"nyn",A.cy(B.dj,B.zb,B.cp,B.ciS,B.fz,0,6,B.ag2,"nyn",B.bt,B.afI,B.cxF,B.aav,B.lx,B.afn,B.ag2,B.bt,B.afI,B.aav,B.afn,B.acj,B.c7,B.acj,B.b0,o),"or",A.cy(B.dj,B.rL,B.ci,B.czo,B.fz,6,5,B.Gc,"or",B.a92,B.a7w,B.ckt,B.Gc,B.dk,B.acN,B.Gc,B.a92,B.a7w,B.Gc,B.acN,B.afo,B.jI,B.afo,B.lw,o),"pa",A.cy(B.dj,B.zw,B.rF,B.cbh,B.cvI,6,5,B.abL,"pa",B.aes,B.aac,B.clX,B.abR,B.cU9,B.a7U,B.abL,B.aes,B.aac,B.abR,B.a7U,B.acU,B.jI,B.acU,B.lw,o),"pl",A.cy(B.mB,B.cyu,B.rF,B.cBS,B.cEr,0,3,B.cbZ,"pl",B.cH1,B.cUY,B.cGv,B.aaS,B.crU,B.af2,B.csA,B.ce1,B.cmY,B.aaS,B.af2,B.a8i,B.c7,B.a8i,B.b0,o),"ps",A.cy(B.cNr,B.cmF,B.cp,B.ctj,B.crQ,5,4,B.a7b,"ps",B.cbX,D.dl,B.acs,B.a7b,B.acs,B.F6,B.coR,B.c9Q,D.dl,B.cbn,B.F6,B.F6,B.afm,B.F6,B.c7w,"\u06f0"),"pt",A.cy(B.dj,B.a7c,B.cp,B.R1,B.nW,6,5,D.jG,"pt",B.bt,P.pF,B.GC,N.rH,B.ip,M.zp,D.jG,B.bt,P.pF,N.rH,M.zp,O.rJ,B.c7,O.rJ,B.b0,o),"pt_BR",A.cy(B.dj,B.a7c,B.cp,B.R1,B.nW,6,5,D.jG,"pt_BR",B.bt,P.pF,B.GC,N.rH,B.ip,M.zp,D.jG,B.bt,P.pF,N.rH,M.zp,O.rJ,B.c7,O.rJ,B.b0,o),"pt_PT",A.cy(B.kT,B.cWQ,B.ci,B.R1,B.nW,6,2,D.jG,"pt_PT",B.bt,P.pF,B.Fn,N.rH,B.ip,B.ac8,D.jG,B.bt,P.pF,N.rH,B.ac8,O.rJ,B.c7,O.rJ,B.b0,o),"ro",A.cy(B.kT,B.cqV,B.ci,B.cjC,B.ccF,0,6,B.aeC,"ro",B.aak,B.io,B.cIZ,B.a7P,B.cPH,B.aaH,B.aeC,B.aak,B.io,B.a7P,B.aaH,B.acp,B.c7,B.acp,B.b0,o),"ru",A.cy(B.dj,B.cpY,B.ci,B.cW4,B.c5t,0,3,B.cY_,"ru",B.FB,B.acG,B.aa4,B.cU7,B.agp,B.abY,B.a9a,B.FB,B.acG,B.cWW,B.abY,B.afh,B.c7,B.afh,B.b0,o),"si",A.cy(B.cSB,B.cPs,B.cp,B.c5C,B.cNg,0,6,B.Gk,"si",B.aaQ,B.agc,B.cJC,B.Gk,B.cr6,B.a8I,B.Gk,B.aaQ,B.agc,B.Gk,B.a8I,B.abt,B.Ge,B.abt,B.b0,o),"sk",A.cy(B.dj,B.cug,B.vr,B.cfe,B.cdH,0,3,B.cNM,"sk",B.rw,B.a8_,B.cTW,B.agZ,B.dk,B.afp,B.cdd,B.rw,B.a8_,B.agZ,B.afp,B.ad_,B.GB,B.ad_,B.b0,o),"sl",A.cy(B.crt,B.c9K,B.rF,B.cFE,B.a7K,0,6,B.ahe,"sl",B.rw,B.afd,B.cfL,B.a9_,B.clu,B.aeZ,B.ahe,B.rw,B.afd,B.a9_,B.aeZ,B.ac5,B.c7,B.ac5,B.b0,o),"sq",A.cy(B.cia,B.cFz,B.ci,B.cmR,B.clH,0,6,B.agw,"sq",B.aeo,B.a6F,B.clT,B.agf,B.csO,B.adV,B.agw,B.aeo,B.a6F,B.agf,B.adV,B.a8L,B.cCS,B.a8L,B.b0,o),"sr",A.cy(B.dj,B.aah,B.cp,B.cYA,B.cC5,0,6,B.ae5,"sr",B.FF,B.afA,B.ceO,B.afq,B.cba,B.agq,B.ae5,B.FF,B.afA,B.afq,B.agq,B.aeb,B.c7,B.aeb,B.b0,o),"sr_Latn",A.cy(B.dj,B.aah,B.cp,B.cld,B.a83,0,6,B.a8B,"sr_Latn",B.rw,B.Fs,B.cGs,B.a7L,B.cqU,B.a7p,B.a8B,B.rw,B.Fs,B.a7L,B.a7p,B.abv,B.c7,B.abv,B.b0,o),"sv",A.cy(B.cCA,B.ae2,B.cp,B.cNU,B.vi,0,3,B.acC,"sv",B.bt,B.mx,B.cfS,B.af1,B.lx,B.a9J,B.acC,B.bt,B.mx,B.af1,B.a9J,B.ah_,B.c7,B.ah_,B.b0,o),"sw",A.cy(B.jH,B.zb,B.cp,B.cSz,B.cjg,0,6,B.aa_,"sw",B.bt,D.dl,B.aaq,B.aag,B.aaq,B.F8,B.aa_,B.bt,D.dl,B.aag,B.F8,B.F8,B.c7,B.F8,B.b0,o),"ta",A.cy(B.dj,B.zm,B.ci,B.c6j,B.cci,6,5,B.a9E,"ta",B.abs,B.a7x,B.cYo,B.a8r,B.c7z,B.aeF,B.a9E,B.abs,B.a7x,B.a8r,B.aeF,B.aap,B.jI,B.aap,B.lw,o),"te",A.cy(B.dj,B.c6b,B.cp,B.ccL,B.c6f,6,5,B.aen,"te",B.abc,B.afx,B.cks,B.ag4,B.cmc,B.aaA,B.aen,B.abc,B.afx,B.ag4,B.aaA,B.ab_,B.jI,B.ab_,B.lw,o),"th",A.cy(B.mB,B.cip,B.cp,B.cht,B.cSN,6,5,B.a8R,"th",B.Gr,B.aaC,B.a89,B.Gr,B.a89,B.a8a,B.a8R,B.Gr,B.aaC,B.Gr,B.a8a,B.a8m,B.cBD,B.a8m,B.b0,o),"tl",A.cy(B.jH,B.rL,B.ci,B.jJ,B.fz,6,5,B.GG,"tl",B.vq,B.pD,B.a8W,B.vq,B.dk,B.pD,B.GG,B.agb,B.pD,B.vq,B.pD,B.Fz,B.iq,B.Fz,B.b0,o),"tr",A.cy(B.cin,B.cn6,B.cp,B.c6S,B.crG,0,6,B.ag3,"tr",B.acq,B.aaR,B.c9h,B.a8Q,B.cea,B.a76,B.ag3,B.acq,B.aaR,B.a8Q,B.a76,B.acE,B.c7,B.acE,B.b0,o),"uk",A.cy(B.cvU,B.cUW,B.ci,B.cKk,B.cdS,0,6,B.cge,"uk",B.ct5,B.aeT,B.aa4,B.a9I,B.agp,B.Gv,B.c9f,B.clF,B.aeT,B.a9I,B.Gv,B.aer,B.c7,B.aer,B.b0,o),"ur",A.cy(B.mB,B.ccf,B.cp,B.aaW,B.aaW,6,5,B.F9,"ur",B.bt,D.dl,B.ac2,B.F9,B.ac2,B.Fv,B.F9,B.bt,D.dl,B.F9,B.Fv,B.Fv,B.jI,B.Fv,B.b0,o),"uz",A.cy(B.cpS,B.cs8,B.ci,B.cOT,B.cjV,0,6,B.cF5,"uz",B.aas,B.acT,B.chq,B.cWP,B.cWV,B.aa6,B.cPJ,B.aas,B.acT,B.csx,B.aa6,B.agA,B.czY,B.agA,B.b0,o),"vi",A.cy(B.cp1,B.zm,B.c5p,B.cEh,B.cpH,0,6,B.cmn,"vi",B.eQ,B.aaG,B.cY3,B.clc,B.dk,B.a9w,B.ah3,B.eQ,B.aaG,B.ah3,B.a9w,B.a7G,B.c7,B.a7G,B.b0,o),"zh",A.cy(B.GA,B.a6b,B.cp,B.vB,B.vB,0,6,B.Gt,"zh",B.eQ,B.pI,B.acW,B.ir,B.a6A,B.FC,B.Gt,B.eQ,B.pI,B.ir,B.FC,B.pA,B.aa3,B.pA,B.b0,o),"zh_CN",A.cy(B.GA,B.a6b,B.cp,B.vB,B.vB,0,6,B.Gt,"zh_CN",B.eQ,B.pI,B.acW,B.ir,B.a6A,B.FC,B.Gt,B.eQ,B.pI,B.ir,B.FC,B.pA,B.aa3,B.pA,B.b0,o),"zh_HK",A.cy(B.GA,B.cmh,B.a9Z,B.vB,B.vB,6,5,B.ir,"zh_HK",B.eQ,B.pI,B.Q4,B.ir,B.dk,B.Fq,B.ir,B.eQ,B.pI,B.ir,B.Fq,B.pA,B.cY0,B.pA,B.b0,o),"zh_TW",A.cy(B.GA,B.cNo,B.a9Z,B.ab3,B.ab3,6,5,B.ir,"zh_TW",B.eQ,B.pI,B.Q4,B.ir,B.Q4,B.Fq,B.ir,B.eQ,B.pI,B.ir,B.Fq,B.pA,B.csF,B.pA,B.b0,o),"zu",A.cy(B.mB,B.rL,B.cp,B.fz,B.fz,6,5,B.a73,"zu",B.cmD,B.agn,B.cic,B.a6K,B.dk,B.aet,B.a73,B.bt,B.agn,B.a6K,B.aet,B.abD,B.c7,B.abD,B.b0,o)],x.N,x.fY)
s=t.h(0,e)
if(s==null)s=t.h(0,D.c.gN(e.split("_")))
r=s==null?t.h(0,"en_US"):s
if(r==null){s=t.h(0,"en")
s.toString
r=s}q=D.m.a3(C.n2(u),7)
p=D.m.a3(C.jr(u),12)===0?12:D.m.a3(C.jr(u),12)
s=v.length===0?"yyyy-MM-dd":v
return C.ha(s,$.eCn(),new A.dZY(u,new A.dZZ(),r,q,p),o)},
e3G:function e3G(){},
dQn:function dQn(d){this.a=d},
dU0:function dU0(){},
dZZ:function dZZ(){},
dZY:function dZY(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
f3e(d,e){var w=A.faM(d)
return A.f3d(new A.dW_(w),new A.dW0(w),new A.dW1(w),e,new A.dW2(w),A.f6K(),new A.dW3())},
dW3:function dW3(){},
dW1:function dW1(d){this.a=d},
dW_:function dW_(d){this.a=d},
dW0:function dW0(d){this.a=d},
dW2:function dW2(d){this.a=d},
oX(d,e,f,g){return new A.lq(f,g,e,d)},
eF8(d){var w,v
if(d==="void")return B.oy
for(w=0;w<8;++w){v=B.cnh[w]
if(v.b===d)return v}return B.Wx},
uP(d,e,f,g,h,i,j){return new A.lW(h,j,e,g,d,i,f)},
ehQ(d,e,f,g,h,i,j,k,l,m,n){var w,v=j.gYL(),u=A.eGC(h,j,null),t=A.ehU(h,d,m),s=A.ehV(h,g,j,e,n),r=A.auF(e)
r.toString
w=x.G
w.a(r)
u=A.auF(u)
u.toString
return new A.is(h,y.l,k,l,f,j,v,i,t,s,null,r,w.a(u),B.aPc,new C.re(x.kz),m.i("@<0>").cA(n).i("is<1,2>"))},
eGC(d,e,f){return B.mJ},
eGt(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0){var w,v,u=A.ehU(i,d,r),t=A.ehV(i,h,m,f,a0),s=A.auF(f)
s.toString
w=x.G
w.a(s)
v=A.auF(l)
v.toString
return new A.is(i,n,o,q,g,m,e,j,u,t,p,s,w.a(v),k,new C.re(x.kz),r.i("@<0>").cA(a0).i("is<1,2>"))},
ehU(d,e,f){var w,v,u,t,s,r,q=null,p="CATALOG_ERROR",o=x.N,n=C.J(o,f)
for(w=e.length,v="Catalog '"+d,u=v+"' declares more than one component named '",t=0;t<e.length;e.length===w||(0,C.K)(e),++t){s=e[t]
r=s.a
if(r==="Surface")throw C.y(A.l2(v+"' declares a component named 'Surface', which is reserved.",d,q,p,q,q))
if(n.W(0,r))C.ay(A.l2(u+r+"'.",d,q,p,q,q))
n.n(0,r,s)}return C.ko(n,o,f)},
ehV(d,e,f,g,h){var w,v,u,t,s,r,q=null,p="CATALOG_ERROR",o=f.ac(0,B.bS),n=x.N,m=C.J(n,h)
for(v=e.length,o=o<0,u="Catalog '"+d,t=u+"' declares more than one function named '",s=0;s<e.length;e.length===v||(0,C.K)(e),++s){w=e[s]
if(D.b.R(w.a,"@"))throw C.y(A.l2(u+"' declares a function named '"+w.a+"'; names starting with '@' are reserved.",d,q,p,q,q))
if(o&&w.b===B.ql){o=w.a
n=f.gYL()
throw C.y(A.l2("Function '"+o+"' declares returnType 'validationResult', which protocol "+n+" does not define; declare protocolVersion 1.0 or later.",d,q,p,q,q))}r=w.a
if(m.W(0,r))C.ay(A.l2(t+r+"'.",d,q,p,q,q))
m.n(0,r,w)}return C.ko(m,n,h)},
eGE(d,e){var w={},v=x.N,u=C.ar(v)
w.a=!1
new A.bf0(w,C.ar(v),e,u).$1(d)
return new C.aXE(u,w.a)},
eGG(d,e,f){var w,v,u,t,s
if(D.b.R(d,"@"))return!0
w=x.f
if(!w.b(e))return!1
v=J.Q(e)
u=v.h(e,"commonTypesRef")
if(u==null)u=v.h(e,"$ref")
if(d==="catalogId")return f&&J.E(v.h(e,"type"),"string")
if(d==="accessibility")return typeof u=="string"&&D.b.cU(u,"/AccessibilityAttributes")
if(d==="metadata"){if(typeof u=="string"&&D.b.cU(u,"/ComponentCommonMetadata"))return!0
t=v.h(e,"properties")
s=!1
if(f)if(J.E(v.h(e,"type"),"object"))if(w.b(t)){w=J.Q(t)
w=w.gD(t)===1&&w.W(t,"extensions")}else w=s
else w=s
else w=s
return w}if(d==="checks")return A.eGF(e,u)
return!1},
eGF(d,e){var w,v,u,t,s="/CheckRule"
if(typeof e=="string")w=D.b.cU(e,"/Checkable/properties/checks")||D.b.cU(e,s)
else w=!1
if(w)return!0
v=J.r(d,"items")
if(!x.f.b(v))return!1
w=J.Q(v)
u=w.h(v,"commonTypesRef")
if(u==null)u=w.h(v,"$ref")
if(typeof u=="string"&&D.b.cU(u,s))return!0
t=w.h(v,"properties")
if(x.F.b(t)){w=J.df(t)
return w.W(t,"condition")&&w.W(t,"message")}return!1},
bf1(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k="$defs",j=e.h(0,k),i=x.f,h=i.b(j)
if(h){w=C.ar(x.N)
for(v=J.af(J.ie(j));v.t();){u=v.gC(v)
if(typeof u=="string"&&!B.auh.k(0,u)&&!B.I1.k(0,u))w.E(0,u)}t=w}else t=D.r
s=i.b(d)?J.r(d,k):null
i=i.b(s)
r=i?J.fs(J.ie(s),x.N).dj(0):D.r
if(i){w=x.N
v=x.X
q=C.c8(e,w,v)
p=C.J(w,v)
if(h)p.v(0,J.cL(j,w,v))
p.v(0,J.cL(s,w,v))
q.n(0,k,p)
o=q}else o=e
n=new A.bf2(r,t,o).$2(d,D.r)
if(i&&x.G.b(n)){i=x.N
m=C.c8(n,i,x.X)
m.H(0,k)
l=C.ar(i)
A.a7O(m,l)
if(!r.aO(0,l.gdW(l))){i=$.Ar()
C.h2(n)
h=i.a.get(n)
if(h==null?!1:h)i.n(0,m,!0)
return m}}return n},
beU(a9,b0,b1,b2,b3,b4,b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1="properties",a2="description",a3=null,a4="common_types.json#/$defs/ComponentId",a5=y.w,a6="common_types.json#/$defs/CheckRule",a7=J.df(a9),a8=a7.W(a9,a1)||a7.W(a9,a2)
if(a8&&b4)b1.push(a9)
w=a7.h(a9,"allOf")
if(x.j.b(w)){a7=x.d
v=C.a([],a7)
u=C.a([],a7)
t=C.a([],a7)
for(a7=J.af(w),s=x.N,r=x.X,q=x.G,p=x.f,o=x.K,n=x.lK,m=x.s,l=b5==null;a7.t();){k=a7.gC(a7)
if(!p.b(k))continue
if(q.b(k))j=k
else{i=J.df(k)
if(J.iS(i.gcb(k),new A.beV()))throw C.y(A.l2("Subschema keys in 'allOf' must be strings.",a3,a3,"CATALOG_ERROR",a3,a3))
j=i.mN(k,s,r)}h=J.r(j,"$ref")
if(typeof h=="string"){if(D.b.cU(h,"/ComponentCommon")){i=C.J(s,q)
i.n(0,"id",C.a7(["$ref",a4,"commonTypesRef",a4],s,s))
g=b3?"@accessibility":"accessibility"
i.n(0,g,C.a7(["$ref",a5,"commonTypesRef",a5],s,s))
if(b3)i.n(0,"@metadata",A.eGA())
t.push(C.a7(["properties",i,"required",C.a(["id"],m)],s,r))}else if(D.b.cU(h,"/Checkable")){i=b3?"@checks":"checks"
if(b3){g=J.r($.ef4(),"Checkable")
g.toString
g=J.r(p.a(g),a1)
g.toString
p.a(g)
f=J.Q(g)
e=f.h(g,"@checks")
g=e==null?f.h(g,"checks"):e
g.toString
g=J.r(p.a(g),a2)
g.toString
C.bl(g)}else g="A list of checks to perform. These are function calls that must return a boolean indicating validity."
t.push(C.a7(["properties",C.a7([i,C.a7(["type","array","description",g,"items",C.a7(["$ref",a6,"commonTypesRef",a6],s,s)],s,o)],s,n)],s,r))}else if(D.b.R(h,"#/")){d=A.ehW(b0,h)
if(p.b(d)){if(b2.E(0,h)){a0=J.cL(d,s,r)
A.beU(a0,b0,b4?v:u,b2,b3,b4,b5)
A.e6T(a0,b5)}}else{if(!l)b5.push(j)
continue}}else{if(!l)b5.push(j)
continue}A.e6T(j,b5)
continue}A.beU(j,b0,v,b2,b3,b4,b5)
A.e6T(j,b5)}if(b4){D.c.v(b1,v)
D.c.v(b1,t)}else{D.c.v(b1,t)
D.c.v(b1,u)
D.c.v(b1,v)}}if(a8&&!b4)b1.push(a9)},
e6T(d,e){var w,v,u,t
if(e==null)return
w=C.J(x.N,x.X)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
t=u.a
if(B.dRv.k(0,t))w.n(0,t,u.b)}if(w.a!==0)e.push(w)},
eGA(){var w,v,u=J.r($.ef4(),"ComponentCommon")
u.toString
w=x.f
u=J.r(w.a(u),"properties")
u.toString
w.a(u)
w=J.Q(u)
v=w.h(u,"@metadata")
if(v==null)v=w.h(u,"metadata")
u=new A.beW().$1(v)
u.toString
return x.G.a(u)},
ehW(d,e){var w,v,u,t,s,r
if(!D.b.R(e,"#/"))return null
w=x.gQ
v=new C.ab(C.a(D.b.aw(e,2).split("/"),x.s),new A.bf5(),w)
for(u=new C.b9(v,v.gD(0),w.i("b9<at.E>")),t=x.f,w=w.i("at.E"),s=d;u.t();){r=u.d
if(r==null)r=w.a(r)
if(t.b(s)&&J.eT(s,r))s=J.r(s,r)
else return null}return s},
e6U(d,e,f){var w,v,u,t,s,r,q="catalogDefRef"
if(!e)return d
if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.e6U(v.gC(v),!0,!1))
return w}if(!x.f.b(d))return d
w=!f
u=!1
if(w)if(typeof J.r(d,q)=="string"){v=$.Ar()
C.h2(d)
v=v.a.get(d)
if(v==null)v=!1
u=v}v=C.J(x.N,x.X)
for(t=J.dr(d),t=t.gT(t);t.t();){s=t.gC(t)
if(!(u&&J.E(s.a,q))){r=s.a
r.toString
C.bl(r)
s=s.b
v.n(0,r,A.e6U(s,!0,w&&r==="properties"))}}return v},
ayk(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="catalogDefRef"
if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.ayk(v.gC(v),e,!1,g,h))
return w}if(!x.f.b(d))return d
w=!f
u=!1
if(w)if(typeof J.r(d,i)=="string"){if(g){v=$.Ar()
C.h2(d)
v=v.a.get(d)
if(v==null)v=!1}else v=!0
u=v}v=x.G.b(d)?d:J.cL(d,x.N,x.X)
t=x.N
s=x.X
r=C.bQ(v,t,s)
if(u){v=r.h(0,i)
v.toString
q=A.ayj(C.bl(v),e,null)
if(q!=null){v=C.J(t,s)
for(p=q.gc3(q),p=p.gT(p);p.t();){o=p.gC(p)
n=o.a
if(n!=="$ref")v.n(0,n,A.pT(o.b))}v.v(0,r)
r=v}if(h)r.H(0,i)}if(w){m=A.e6S(r.h(0,"$ref"))
if(m!=null){l="common_types.json#/$defs/"+m
r.n(0,"commonTypesRef",l)
r.n(0,"$ref",l)}}k=C.J(t,s)
for(v=new C.bx(r,C.N(r).i("bx<1,2>")).gT(0);v.t();){j=v.d
t=j.a
s=j.b
k.n(0,t,A.ayk(s,e,w&&t==="properties",g,h))}w=!1
if(u)if(!h){w=$.Ar()
C.h2(d)
w=w.a.get(d)
if(w==null)w=!1}if(w)$.Ar().n(0,k,!0)
return k},
ayj(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l="#/$defs/",k=null
if(!D.b.R(d,l))return k
w=D.b.aw(d,8)
if(D.b.k(w,"/"))return k
v=C.a4(w,"~1","/")
u=C.a4(v,"~0","~")
t=f==null?C.ar(x.N):f
if(!t.E(0,u))return k
s=J.r(e,u)
if(!x.f.b(s))return k
v=x.N
r=x.X
q=J.cL(s,v,r)
p=q.h(0,"$ref")
if(typeof p=="string"&&D.b.R(p,l)){o=A.ayj(p,e,t)
if(o!=null){v=C.J(v,r)
for(r=o.gc3(o),r=r.gT(r);r.t();){n=r.gC(r)
m=n.a
if(m!=="$ref")v.n(0,m,n.b)}for(r=q.gc3(q),r=r.gT(r);r.t();){n=r.gC(r)
m=n.a
if(m!=="$ref")v.n(0,m,n.b)}return v}}return q},
e6S(d){var w,v=null,u="#/$defs/"
if(typeof d!="string")return v
if(D.b.k(d,"common_types.json#/$defs/"))w=D.b.aw(d,D.b.cc(d,u)+8)
else if(D.b.R(d,u))w=D.b.aw(d,8)
else return v
if(w.length===0)return v
return B.I1.k(0,D.c.gN(w.split("/")))?w:v},
eGB(d){var w,v,u,t=J.Q(d)
if(t.gae(d)){t=x.N
w=x.X
w=C.a7(["not",C.J(t,w)],t,w)
t=w}else{w=C.a([],x.hq)
for(t=t.gT(d),v=x.N;t.t();){u=t.gC(t)
u=C.a4(u,"~","~0")
w.push(C.a7(["$ref","#/components/"+C.a4(u,"/","~1")],v,v))}t=C.a7(["oneOf",w,"discriminator",C.a7(["propertyName","component"],v,v)],v,x.X)}return t},
eGD(d){var w,v,u,t=J.Q(d)
if(t.gae(d)){t=x.N
w=x.X
w=C.a7(["not",C.J(t,w)],t,w)
t=w}else{w=C.a([],x.hq)
for(t=t.gT(d),v=x.N;t.t();){u=t.gC(t)
u=C.a4(u,"~","~0")
w.push(C.a7(["$ref","#/functions/"+C.a4(u,"/","~1")],v,v))}t=C.a7(["oneOf",w],v,x.X)}return t},
e6R(d){var w=C.J(x.N,x.X),v=d.f
if(C.hH(v))w.n(0,"requiresUserActivation",v)
return w},
a7O(d,e){var w,v,u
if(x.j.b(d))for(w=J.af(d);w.t();)A.a7O(w.gC(w),e)
else if(x.f.b(d)){w=J.Q(d)
v=w.h(d,"$ref")
if(typeof v=="string"&&D.b.R(v,"#/$defs/")){u=D.c.gN(D.b.aw(v,8).split("/"))
u=C.a4(u,"~1","/")
e.E(0,C.a4(u,"~0","~"))}for(w=J.af(w.geL(d));w.t();)A.a7O(w.gC(w),e)}},
eGH(d){var w={}
w.a=!1
new A.bf3(w).$1(d)
return w.a},
ehT(d,e){var w=x.N,v=x.X,u=C.c8(e,w,v),t=J.Q(d),s=t.h(d,"$defs")
if(s==null)t=t.W(d,"$defs")
else t=!0
if(t)t=x.f.b(s)
else t=!1
if(t)u.v(0,J.cL(s,w,v))
return new A.bf_(C.ar(w),u).$1(d)},
pT(d){var w,v,u,t
if(x.f.b(d)){w=C.J(x.N,x.X)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
t=u.a
t.toString
w.n(0,C.bl(t),A.pT(u.b))}v=$.Ar()
C.h2(d)
u=v.a.get(d)
if(u==null?!1:u)v.n(0,w,!0)
return w}if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.pT(v.gC(v)))
return w}return d},
ayi(d,e){var w,v,u,t,s=x.f
if(s.b(d)&&s.b(e)){s=J.Q(d)
w=J.Q(e)
if(s.gD(d)!==w.gD(e))return!1
for(s=s.gc3(d),s=s.gT(s);s.t();){v=s.gC(s)
u=v.a
if(!w.W(e,u)||!A.ayi(v.b,w.h(e,u)))return!1}return!0}s=x.j
if(s.b(d)&&s.b(e)){s=J.Q(d)
w=J.Q(e)
if(s.gD(d)!==w.gD(e))return!1
for(t=0;t<s.gD(d);++t)if(!A.ayi(s.h(d,t),w.h(e,t)))return!1
return!0}return J.E(d,e)},
auF(d){var w,v,u,t,s
if(x.f.b(d)){w=x.z
w=C.J(w,w)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
t=u.a
t.toString
w.n(0,C.bl(t),A.auF(u.b))}s=C.ko(w,x.N,x.X)
w=$.Ar()
C.h2(d)
v=w.a.get(d)
if(v==null?!1:v)w.n(0,s,!0)
return s}if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.auF(v.gC(v)))
return C.fM(w,x.X)}return d},
lq:function lq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
xU:function xU(d,e){this.a=d
this.b=e},
awC:function awC(d,e,f){this.c=d
this.a=e
this.b=f},
lW:function lW(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
jo:function jo(){},
is:function is(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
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
_.at=o
_.ax=p
_.ay=q
_.CW=_.ch=$
_.cx=r
_.cy=null
_.db=$
_.$ti=s},
beY:function beY(){},
beZ:function beZ(d){this.a=d},
bf0:function bf0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bf2:function bf2(d,e,f){this.a=d
this.b=e
this.c=f},
beV:function beV(){},
beW:function beW(){},
bf5:function bf5(){},
bf4:function bf4(){},
bf3:function bf3(d){this.a=d},
bf6:function bf6(){},
bf7:function bf7(d){this.a=d},
beX:function beX(d){this.a=d},
bf_:function bf_(d,e){this.a=d
this.b=e},
aRG:function aRG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cdf:function cdf(){},
e7a(d){var w,v,u=null,t="VALIDATION_FAILED",s=J.df(d),r=s.W(d,"@path"),q=s.W(d,"path")
if(!r&&!q)throw C.y(A.cT('DataBinding is missing a "path" or "@path" field.',u,t,B.aO,u,u,u))
w=r?"@path":"path"
v=s.h(d,w)
if(typeof v!="string")throw C.y(A.cT('DataBinding "'+w+'" must be a String, got '+J.bc(v).q(0)+".",u,t,B.aO,u,u,u))
return new A.bhf(v,r)},
Y6(d){var w,v,u,t,s,r,q,p=null,o="VALIDATION_FAILED",n=J.df(d),m=n.W(d,"@call"),l=n.W(d,"call")
if(!m&&!l)throw C.y(A.cT('FunctionCall is missing a "call" or "@call" field.',p,o,B.aO,p,p,p))
w=m?"@call":"call"
v=n.h(d,w)
if(typeof v!="string")throw C.y(A.cT('FunctionCall "'+w+'" must be a String, got '+J.bc(v).q(0)+".",p,o,B.aO,p,p,p))
if(n.W(d,"args")){u=n.h(d,"args")
if(!x.f.b(u)||J.iS(J.ie(u),new A.boS()))throw C.y(A.cT('FunctionCall "args" must be a string-keyed Map, got '+J.bc(u).q(0)+".",p,o,B.aO,p,p,p))
t=C.bQ(u,x.N,x.z)}else t=C.J(x.N,x.z)
s=n.h(d,"returnType")
r=s==null
if(!r&&typeof s!="string")throw C.y(A.cT('FunctionCall "returnType" must be a String, got '+J.bc(s).q(0)+".",p,o,B.aO,p,p,p))
q=n.h(d,"catalogId")
if(q!=null&&typeof q!="string")throw C.y(A.cT('FunctionCall "catalogId" must be a String, got '+J.bc(q).q(0)+".",p,o,B.aO,p,p,p))
C.bh(s)
n=A.eF8(r?"any":s)
return new A.Pw(v,t,n,m?C.bh(q):p,m)},
bhf:function bhf(d,e){this.a=d
this.b=e},
Pw:function Pw(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
boS:function boS(){},
bfo:function bfo(d,e){this.a=d
this.b=e},
eHc(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=x.N,a0=C.J(d,x.bF),a1=x.S,a2=C.J(d,a1)
a1=C.J(d,a1)
w=new A.ayS(a0,C.J(d,x.C),C.J(d,x.dV),a2,a1,C.J(d,x.mw))
for(d=new C.bx(a3,C.N(a3).i("bx<1,2>")).gT(0);d.t();){v=d.d
u=v.a
t=e
s=e
r=!1
q=v.b
p=q.a
v=p
v=typeof v=="string"
if(v){s=q.b
t=p}o=u
if(!v)throw C.y(C.aX("Pattern matching error"))
w.aMR(o,t,s,a4)}for(d=new C.iw(a3,a3.r,a3.e),v=x.nY;d.t();){r=d.d
if(a2.W(0,r))continue
n=C.a([new C.a3K([0,1,0,r])],v)
while(n.length!==0){r=D.c.gam(n).a
m=a0.h(0,r[3])
if(m==null)m=D.t
l=r[0]
k=r[2]
j=r[1]
for(;;){if(!(l<m.length)){i=!0
break}A:{h=m[l];++l
if(!a3.W(0,h)){if(j>=9007199254740991)w.w=!0
else ++j
break A}g=a2.h(0,h)
if(g==null){n[n.length-1]=new C.a3K([l-1,j,k,r[3]])
n.push(new C.a3K([0,1,0,h]))
i=!1
break}if(g>=k)k=g+1
f=a1.h(0,h)
if(f==null)f=1
if(f>9007199254740991-j){w.w=!0
j=9007199254740991}else j+=f}}if(!i)continue
a2.n(0,r[3],k)
if(k>w.e)w.e=k
a1.n(0,r[3],j)
if(j>w.r)w.r=j
n.pop()}}return w},
ayS:function ayS(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=0
_.f=h
_.r=0
_.w=!1
_.x=i},
bg1:function bg1(d,e){this.a=d
this.b=e},
bg_:function bg_(d){this.a=d},
bg0:function bg0(d){this.a=d},
eig(d,e,f,g,h){var w=C.a([],x.mD),v=C.a([],x.dz)
v=new A.pW(d,e,g,C.bQ(f,x.N,x.z),new A.lU(w,x.iT),new A.lU(v,x.oO))
A.VD(h)
v.d=A.rz(A.b77(h),null,x.b)
return v},
pW:function pW(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.e=g
_.f=h
_.r=i},
bKt:function bKt(d){this.a=d},
aKb:function aKb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=0
_.e=null
_.f=-1
_.w=_.r=null
_.x=g
_.y=null},
bTZ:function bTZ(d){this.a=d},
bU_:function bU_(d,e){this.a=d
this.b=e},
eiy(){var w=x.N,v=A.azt(null)
if(v==null)v=C.J(w,x.X)
return new A.bhV(v,C.J(w,x.cG),C.J(x.d6,x.he),C.ar(x.aV))},
azt(d){var w,v,u
if(x.f.b(d)){if(x.G.b(d)||J.Au(J.ie(d),new A.bhX())){w=C.J(x.N,x.X)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
w.n(0,C.bl(u.a),A.azt(u.b))}return w}w=x.X
w=C.J(w,w)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.azt(u.b))}return w}if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.azt(v.gC(v)))
return w}return d},
bhY(d){var w,v,u,t=null,s="DATA_ERROR",r=$.ezp()
if(r.b.test(d))throw C.y(A.VP("Invalid escape sequence in path '"+d+"': '~' must be followed by '0' or '1'.",t,s,t,d,t))
if(d.length===0||d==="/")return D.t
r=x.ca
r=C.I(new C.eV(new C.X(C.a(d.split("/"),x.s),new A.bhZ(),x.cF),new A.bi_(),r),r.i("M.E"))
r.$flags=1
w=r
for(r=w.length,v=0;v<w.length;w.length===r||(0,C.K)(w),++v){u=w[v]
if(B.dSb.k(0,u))throw C.y(A.VP("Forbidden path segment '"+u+"' in path '"+d+"'.",t,s,t,d,t))}return w},
eiz(d){if(d.length===0)return"/"
return"/"+new C.ab(d,new A.bhW(),C.a3(d).i("ab<1,c>")).a5(0,"/")},
eiA(d,e){var w=null,v="DATA_ERROR",u=$.a5L(),t=u.b.test(d)?C.ba(d,w):w
if(t==null)throw C.y(A.VP("Cannot use non-numeric segment '"+d+"' on a list.",w,v,w,e,w))
if(t<0||t>1e4)throw C.y(A.VP("List index out of bounds: "+C.n(t)+" (max 10000)",w,v,w,e,w))
return t},
eHJ(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="Cannot set path '",j="DATA_ERROR"
if(!x.f.b(d)&&!x.j.b(d))throw C.y(A.VP(k+f+"': the data model root is a primitive value.",l,j,l,f,l))
for(w=x.j,v=x.G,u=d,t=0;t<e.length-1;){s=e[t];++t
r=e[t]
q=$.a5L()
p=(q.b.test(r)?C.ba(r,l):l)!=null
if(v.b(u)){u=J.r(u,s)
if(u==null)u=p?D.kV:B.mJ}else if(w.b(u)){o=A.eiA(s,f)
q=J.Q(u)
n=o<q.gD(u)?q.h(u,o):l
if(n==null)u=p?D.kV:B.mJ
else u=n}else throw C.y(A.VP(k+f+"': intermediate segment '"+s+"' is a primitive.",l,j,l,f,l))}m=D.c.gam(e)
if(v.b(u))return
if(w.b(u)){A.eiA(m,f)
return}throw C.y(A.VP(k+f+"': '"+m+"' is a property of a primitive value.",l,j,l,f,l))},
bhV:function bhV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bhX:function bhX(){},
bhZ:function bhZ(){},
bi_:function bi_(){},
bhW:function bhW(){},
bi2:function bi2(d,e,f){this.a=d
this.b=e
this.c=f},
bi3:function bi3(d,e){this.a=d
this.b=e},
bi0:function bi0(){},
bi1:function bi1(){},
eFf(d,e){var w,v,u,t,s,r,q=null,p=C.a([],x.k)
for(w=J.af(d),v=x.N,u=x.z,t=e.c;w.t();){s=w.gC(w)
r=A.a61(J.r(s,"version")).c
if(!A.HG(r,t))C.ay(A.cT("Payload declares version '"+r+"' but this parser accepts only versions compatible with '"+t+"'.",q,"VALIDATION_FAILED",B.aO,q,q,q))
p.push(A.egV(C.bQ(s,v,u)))}return new A.a6d(C.fM(p,x.i))},
egV(d){var w,v,u,t,s,r,q,p=null,o="surfaceId",n="catalogId",m="dataModel",l="value",k="VALIDATION_FAILED",j=A.f19(d,B.dRU,B.dS2),i=j.c,h=i.c,g=i.ac(0,B.bS)>=0,f=j.a,e=j.b
switch(e){case"createSurface":A.V6(f,g?B.dRi:B.dSt,e)
i=x.N
w=A.Di(f,o,e,i)
i=g?A.dT_(f,n,e,i):A.Di(f,n,e,i)
v=f.h(0,"theme")==null?p:A.a4X(f,"theme",e)
u=A.dT_(f,"sendDataModel",e,x.y)
if(u==null)u=!1
t=f.h(0,"components")==null?p:A.es9(f,e)
s=f.h(0,m)==null?p:A.a4X(f,m,e)
return new A.pX(w,i,v,u,t,s,A.f0h(f,e),h)
case"updateComponents":A.V6(f,B.dRm,e)
return new A.CR(A.Di(f,o,e,x.N),A.es9(f,e),h)
case"updateDataModel":A.V6(f,B.dRj,e)
if(g&&!f.W(0,l))throw C.y(A.cT("Message '"+e+"' is missing required field 'value'; from v1.0 a deletion sets it to null explicitly.",p,k,B.aO,p,p,p))
i=x.N
w=A.Di(f,o,e,i)
i=A.dT_(f,"path",e,i)
v=f.h(0,l)
u=f.W(0,l)
if(!u&&v!=null)C.ay(A.cT("UpdateDataModelMessage cannot have a non-null 'value' when 'hasValue' is false.",p,k,B.aO,p,p,p))
return new A.Mo(w,i,v,u,h)
case"deleteSurface":A.V6(f,B.dSa,e)
return new A.B8(A.Di(f,o,e,x.N),h)
case"callRendererFunction":A.V6(f,B.dRr,e)
i=x.N
w=A.dT_(f,o,e,i)
v=A.Di(f,"functionCallId",e,i)
r=e+".callFunction"
q=A.a4X(f,"callFunction",e)
A.Di(q,"@call",r,i)
A.Di(q,n,r,i)
if(q.h(0,"args")!=null)A.a4X(q,"args",r)
return new A.AP(w,v,q,h)
default:return new A.NS(A.eZz(f,e),h)}},
eFg(d){var w
switch(d.a){case 0:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9/server_to_client.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the client to create a new surface and begin rendering it. It is an error to send \'createSurface\' for a surfaceId that already exists without first deleting it. When this message is sent, the client will expect \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId that define the component tree.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies this catalog. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. mycompany.com:somecatalog\'."\n            },\n            "theme": {\n              "$ref": "catalog.json#/$defs/theme",\n              "description": "Theme parameters for the surface (e.g., {\'primaryColor\': \'#FF0000\'}). These must validate against the \'theme\' schema defined in the catalog."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the client will send the full data model of this surface in the metadata of every A2A message sent to the server that created the surface. Defaults to false."\n            }\n          },\n          "required": ["surfaceId", "catalogId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n\n            "components": {\n              "type": "array",\n              "description": "A list containing all UI components for the surface.",\n              "minItems": 1,\n              "items": {\n                "$ref": "catalog.json#/$defs/anyComponent"\n              }\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. If present, the value at \'path\' is replaced (or created). If omitted, the key at \'path\' is removed.",\n              "additionalProperties": true\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "v0.9"\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the client to delete the surface identified by \'surfaceId\'. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
case 1:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9_1/server_to_client.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the client to create a new surface and begin rendering it. It is an error to send \'createSurface\' for a surfaceId that already exists without first deleting it. When this message is sent, the client will expect \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId that define the component tree.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies this catalog. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. mycompany.com:somecatalog\'."\n            },\n            "theme": {\n              "$ref": "catalog.json#/$defs/theme",\n              "description": "Theme parameters for the surface (e.g., {\'primaryColor\': \'#FF0000\'}). These must validate against the \'theme\' schema defined in the catalog."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the client will send the full data model of this surface in the metadata of every A2A message sent to the server that created the surface. Defaults to false."\n            }\n          },\n          "required": ["surfaceId", "catalogId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n\n            "components": {\n              "type": "array",\n              "description": "A list containing all UI components for the surface.",\n              "minItems": 1,\n              "items": {\n                "$ref": "catalog.json#/$defs/anyComponent"\n              }\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. If present, the value at \'path\' is replaced (or created). If omitted, the key at \'path\' is removed.",\n              "additionalProperties": true\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "enum": ["v0.9", "v0.9.1"]\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the client to delete the surface identified by \'surfaceId\'. A createSurface message MUST have been previously sent for the \'surfaceId\' in this message; the surface\'s catalog is the one specified by that createSurface.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
case 2:w='{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v1_0/agent_to_renderer.json",\n  "title": "A2UI Message Schema",\n  "description": "Describes a JSON payload for an A2UI message, which is used to dynamically construct and update user interfaces.",\n  "type": "object",\n  "oneOf": [\n    {"$ref": "#/$defs/CreateSurfaceMessage"},\n    {"$ref": "#/$defs/UpdateComponentsMessage"},\n    {"$ref": "#/$defs/UpdateDataModelMessage"},\n    {"$ref": "#/$defs/DeleteSurfaceMessage"},\n    {"$ref": "#/$defs/CallRendererFunctionMessage"},\n    {"$ref": "#/$defs/AgentFunctionResponseMessage"}\n  ],\n  "$defs": {\n    "CreateSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "createSurface": {\n          "type": "object",\n          "description": "Signals the renderer to create a new surface and begin rendering it. Creating a surface implicitly instantiates the canonical \'Surface\' container component (\'common_types.json#/$defs/Surface\') with \'child\': \'root\'. It is an error to create a surface with a surfaceId that is currently active without first deleting it; a surfaceId may be reused after deleteSurface. The component tree and initial data model may be provided inline via \'components\' and \'dataModel\', or sent later in \'updateComponents\' and/or \'updateDataModel\' messages for the same surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be rendered. It must be unique among active surfaces on the renderer."\n            },\n            "catalogId": {\n              "type": "string",\n              "description": "A string that uniquely identifies the default catalog for this surface. It is recommended to prefix this with an internet domain that you own, to avoid conflicts e.g. \'mycompany.com:somecatalog\'. Components that do not explicitly specify @catalogId and function calls that do not explicitly specify catalogId will use this surface-level default catalogId."\n            },\n            "sendDataModel": {\n              "type": "boolean",\n              "description": "If true, the renderer will send the full data model of this surface in the metadata of every A2A message sent to the agent that created the surface. Defaults to false."\n            },\n            "components": {\n              "$ref": "#/$defs/ComponentsList"\n            },\n            "dataModel": {\n              "type": "object",\n              "description": "The initial root data model object for the surface.",\n              "additionalProperties": true\n            },\n            "metadata": {\n              "type": "object",\n              "description": "Optional surface-level metadata.",\n              "properties": {\n                "extensions": {\n                  "$ref": "common_types.json#/$defs/Extensions"\n                }\n              },\n              "additionalProperties": false\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["createSurface", "version"],\n      "additionalProperties": false\n    },\n    "Component": {\n      "description": "A UI component for the surface, combining baseline envelope properties with a component definition validated against its resolved catalog (via @catalogId or the surface default catalogId).",\n      "allOf": [\n        {\n          "$ref": "common_types.json#/$defs/ComponentCommon"\n        },\n        {\n          "type": "object",\n          "properties": {\n            "component": {\n              "type": "string",\n              "not": {\n                "const": "Surface"\n              }\n            }\n          },\n          "required": ["component"]\n        }\n      ]\n    },\n    "ComponentsList": {\n      "type": "array",\n      "description": "A list containing UI components for the surface.",\n      "minItems": 1,\n      "items": {\n        "$ref": "#/$defs/Component"\n      }\n    },\n    "UpdateComponentsMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "updateComponents": {\n          "type": "object",\n          "description": "Updates a surface with a new set of components. This message can be sent multiple times to update the component tree of an existing surface. One of the components in one of the components lists MUST have an \'id\' of \'root\' to serve as the root of the component tree. The createSurface message MUST have been previously sent for this surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be updated."\n            },\n            "components": {\n              "$ref": "#/$defs/ComponentsList"\n            }\n          },\n          "required": ["surfaceId", "components"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateComponents", "version"],\n      "additionalProperties": false\n    },\n    "UpdateDataModelMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "updateDataModel": {\n          "type": "object",\n          "description": "Updates the data model for an existing surface. This message can be sent multiple times to update the data model. The createSurface message MUST have been previously sent for this surfaceId.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface this data model update applies to."\n            },\n            "path": {\n              "type": "string",\n              "description": "An optional path to a location within the data model (e.g., \'/user/name\'). If omitted, or set to \'/\', refers to the entire data model."\n            },\n            "value": {\n              "description": "The data to be updated in the data model. To delete the key/value at \'path\', set \'value\' explicitly to null."\n            }\n          },\n          "required": ["surfaceId", "value"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["updateDataModel", "version"],\n      "additionalProperties": false\n    },\n    "DeleteSurfaceMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "deleteSurface": {\n          "type": "object",\n          "description": "Signals the renderer to delete the surface identified by \'surfaceId\'. Deleting an unknown or already-deleted surfaceId is a no-op.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "The unique identifier for the UI surface to be deleted."\n            }\n          },\n          "required": ["surfaceId"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["deleteSurface", "version"],\n      "additionalProperties": false\n    },\n    "CallRendererFunctionMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "callRendererFunction": {\n          "type": "object",\n          "description": "Signals the renderer to execute a function locally on behalf of the agent.",\n          "properties": {\n            "surfaceId": {\n              "type": "string",\n              "description": "Optional ID of the surface whose data model provides the evaluation context for this call. If omitted, the function executes in a surface-independent root context with an empty data model."\n            },\n            "functionCallId": {\n              "$ref": "common_types.json#/$defs/CallId",\n              "description": "Unique ID for this instance of the function call. The renderer MUST copy this ID into the return response."\n            },\n            "callFunction": {\n              "allOf": [\n                {\n                  "$ref": "common_types.json#/$defs/FunctionCall"\n                },\n                {\n                  "required": ["catalogId"]\n                }\n              ]\n            }\n          },\n          "required": ["functionCallId", "callFunction"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["callRendererFunction", "version"],\n      "additionalProperties": false\n    },\n    "AgentFunctionResponseMessage": {\n      "type": "object",\n      "properties": {\n        "version": {\n          "const": "1.0"\n        },\n        "agentFunctionResponse": {\n          "$ref": "common_types.json#/$defs/FunctionResponse"\n        }\n      },\n      "required": ["agentFunctionResponse", "version"],\n      "additionalProperties": false\n    }\n  }\n}\n'
break
default:w=null}return x.G.a(D.R.bw(0,w,null))},
f19(d,e,f){var w,v,u,t,s=null,r="VALIDATION_FAILED",q=", ",p=A.a61(d.h(0,"version")),o=p.ac(0,B.bS),n=x.N,m=C.ct(e,n)
if(o>=0)m.v(0,f)
w=C.a([],x.s)
for(o=new C.iw(d,d.r,d.e);o.t();){v=o.d
if(v==="version")continue
if(m.k(0,v))w.push(v)
else if(f.k(0,v))throw C.y(A.cT("Message type '"+v+"' requires protocol version '1.0'; this message declares '"+p.c+"'.",s,r,B.aO,s,s,s))
else if(v==="beginRendering")throw C.y(A.cT("Unknown A2UI message type: action 'beginRendering' is not supported in protocol version "+p.c+".",s,r,B.aO,s,s,s))
else throw C.y(A.cT("Unknown A2UI message type or envelope key '"+v+"'. Expected 'version' and one of: "+m.a5(0,q)+".",s,r,B.aO,s,"/"+D.b.aZ3(D.b.aZ3(v,"~","~0"),"/","~1"),s))}o=w.length
if(o===0)throw C.y(A.cT("Unknown A2UI message type. Expected one of: "+m.a5(0,q)+".",s,r,B.aO,s,s,s))
if(o>1)throw C.y(A.cT("Message contains multiple conflicting update actions: A2UI message must contain exactly one of "+m.a5(0,q)+"; got "+D.c.a5(w,q)+".",s,r,B.aO,s,s,s))
u=D.c.gde(w)
t=d.h(0,u)
if(!x.f.b(t))C.ay(A.cT("Message body '"+u+"' must be an object.",s,r,B.aO,s,s,s))
return new C.aY4(J.cL(t,n,x.z),u,p)},
V6(d,e,f){var w,v,u=null
for(w=J.af(d.gcb(d));w.t();){v=w.gC(w)
if(!e.k(0,v))throw C.y(A.cT("Unknown field '"+f+"."+v+"'. Expected only: "+e.a5(0,", ")+".",u,"VALIDATION_FAILED",B.aO,u,u,u))}},
Di(d,e,f,g){var w,v=null,u="VALIDATION_FAILED",t=d.h(0,e)
if(t==null)throw C.y(A.cT("Message '"+f+"' is missing required field '"+e+"'.",v,u,B.aO,v,v,v))
if(!g.b(t)){w=C.eI(g)===D.VO?" ("+e+" must be a string)":""
throw C.y(A.cT("Field '"+f+"."+e+"' must be a "+C.eI(g).q(0)+", got "+J.bc(t).q(0)+w+".",v,u,B.aO,v,v,v))}return t},
dT_(d,e,f,g){var w,v=null,u=d.h(0,e)
if(u==null)return v
if(!g.b(u)){w=C.eI(g)===D.VO?" ("+e+" must be a string)":""
throw C.y(A.cT("Field '"+f+"."+e+"' must be a "+C.eI(g).q(0)+", got "+J.bc(u).q(0)+w+".",v,"VALIDATION_FAILED",B.aO,v,v,v))}return u},
a4X(d,e,f){var w,v=null,u="VALIDATION_FAILED",t=d.h(0,e)
if(!x.f.b(t))throw C.y(A.cT("Field '"+f+"."+e+"' must be an object, got "+J.bc(t).q(0)+".",v,u,B.aO,v,v,v))
w=J.df(t)
if(J.iS(w.gcb(t),new A.dSZ()))throw C.y(A.cT("Field '"+f+"."+e+"' must have string keys.",v,u,B.aO,v,v,v))
return w.mN(t,x.N,x.z)},
f0h(d,e){var w,v,u,t="metadata",s=null,r="extensions",q=d.h(0,t)==null?s:A.a4X(d,t,e)
if(q==null)return s
w=e+".metadata"
A.V6(q,B.dRF,w)
v=q.h(0,r)==null?s:A.a4X(q,r,w)
if(v!=null)for(w=J.af(v.gcb(v));w.t();){u=w.gC(w)
if(!A.xL(u,!1))throw C.y(A.cT("Extension key '"+u+"' in '"+e+".metadata.extensions' is not a valid UAX #31 identifier.",s,"VALIDATION_FAILED",B.aO,s,s,s))}return q},
es9(d,e){var w,v,u,t,s,r,q,p=null,o="VALIDATION_FAILED",n=d.h(0,"components")
if(!x.j.b(n))throw C.y(A.cT("Field '"+e+".components' must be a list.",p,o,B.aO,p,p,p))
w=J.Q(n)
if(w.gae(n))throw C.y(A.cT("Field '"+e+".components' must hold at least one component.",p,o,B.aO,p,p,p))
v=C.a([],x.bV)
for(w=w.gT(n),u="Field '"+e+".components' must hold objects with string keys, got ",t=x.f,s=x.N,r=x.z;w.t();){q=w.gC(w)
if(t.b(q)&&J.Au(J.ie(q),new A.dPK()))v.push(J.cL(q,s,r))
else v.push(C.ay(A.cT(u+J.bc(q).q(0)+".",p,o,B.aO,p,p,p)))}return v},
eZz(d,e){var w,v,u,t,s,r=null
A.V6(d,B.dRc,e)
w=x.N
v=A.Di(d,"functionCallId",e,w)
u=d.W(0,"value")
if(u===d.W(0,"error"))throw C.y(A.cT("Message '"+e+"' must carry exactly one of 'value' and 'error'.",r,"VALIDATION_FAILED",B.aO,r,r,r))
if(u)return new A.I0(v,d.h(0,"value"),r)
t=e+".error"
s=A.a4X(d,"error",e)
A.V6(s,B.dRt,t)
return new A.I0(v,r,new A.VQ(A.Di(s,"code",t,w),A.Di(s,"message",t,w)))},
DC(d,e,f,g,h,i){var w=new A.a64(d,i,g,h,f,e,C.ko(B.mJ,x.N,x.X))
w.bbT(null,d,e,f,g,h,i)
return w},
mL:function mL(){},
dSZ:function dSZ(){},
dPK:function dPK(){},
pX:function pX(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
CR:function CR(d,e,f){this.b=d
this.c=e
this.a=f},
Mo:function Mo(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
B8:function B8(d,e){this.b=d
this.a=e},
AP:function AP(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
NS:function NS(d,e){this.b=d
this.a=e},
I0:function I0(d,e,f){this.a=d
this.b=e
this.c=f},
VQ:function VQ(d,e){this.a=d
this.b=e},
a6d:function a6d(d){this.a=d},
a63:function a63(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
a64:function a64(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bJw:function bJw(){},
XO:function XO(d,e){this.b=d
this.a=e},
aHz:function aHz(d,e){this.b=d
this.a=e},
VD(d){var w,v,u,t,s,r=null,q="VALIDATION_FAILED",p="extensions"
if(d==null)return
w=x.f
if(!w.b(d))throw C.y(A.cT("Invalid metadata: expected a JSON object.",r,q,B.aO,r,r,r))
for(v=J.df(d),u=J.af(v.gcb(d));u.t();){t=u.gC(u)
if(typeof t!="string")throw C.y(A.cT("Invalid metadata: expected string keys, got "+J.bc(t).q(0)+".",r,q,B.aO,r,r,r))
if(t!=="extensions")throw C.y(A.cT("Unexpected property '"+t+"' in metadata; only 'extensions' is allowed.",r,q,B.aO,r,r,r))}if(!v.W(d,p))return
s=v.h(d,p)
if(!w.b(s))throw C.y(A.cT("Invalid metadata.extensions: expected a JSON object.",r,q,B.aO,r,r,r))
for(w=J.af(J.ie(s));w.t();){t=w.gC(w)
if(typeof t!="string"||!A.xL(t,!1))throw C.y(A.cT("Invalid metadata extension key '"+C.n(t)+"': must be a valid UAX #31 identifier.",r,q,B.aO,r,r,r))}},
b77(d){var w,v,u,t,s=null,r="extensions"
if(d==null)return s
w=x.f
if(w.b(d)){v=J.Q(d)
if(v.gae(d))return s
if(v.gD(d)===1&&v.W(d,r)){u=v.h(d,r)
if(u!=null)w=w.b(u)&&J.bB(u)
else w=!0
if(w)return s}}t=A.dQC(d)
return x.G.b(t)?t:s},
f8U(d,e){var w
A.VD(d)
A.VD(e)
if(d==null)return null
w=A.b77(d)
return w},
dQC(d){var w,v,u
if(x.f.b(d)){w=J.df(d)
if(J.Au(w.gcb(d),new A.dQD())){v=x.z
v=C.J(v,v)
for(w=w.gc3(d),w=w.gT(w);w.t();){u=w.gC(w)
v.n(0,C.bl(u.a),A.dQC(u.b))}return C.ko(v,x.N,x.X)}v=x.z
v=C.J(v,v)
for(w=w.gc3(d),w=w.gT(w);w.t();){u=w.gC(w)
v.n(0,u.a,A.dQC(u.b))}w=x.X
return C.ko(v,w,w)}if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.dQC(v.gC(v)))
return C.fM(w,x.X)}return d},
dQD:function dQD(){},
awn:function awn(d,e){this.a=d
this.b=e},
b8G:function b8G(d){this.a=d},
aKc:function aKc(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.$ti=k},
eQ_(d,e,f,g){var w,v,u=C.J(x.N,g.i("is<0,jo>"))
for(w=f.length,v=0;v<f.length;f.length===w||(0,C.K)(f),++v)A.eQ0(u,d,e,f[v])
return u},
eQ0(d,e,f,g){var w,v,u=null,t="CATALOG_ERROR",s=g.a,r=d.h(0,s)
if(r!=null){if(r===g)return
throw C.y(A.l2("Surface '"+e+"' was given two catalogs with id '"+s+"'.",s,u,t,u,u))}w=g.f.c
v=A.HG(w,f)
if(!v)throw C.y(A.l2("Protocol version mismatch: cannot mix "+("catalog '"+s+"' ("+w+")")+" with surface version "+f+".",s,u,t,u,u))
d.n(0,s,g)},
b5R(d){var w,v,u
A:{w=x.f.b(d)
if(w&&J.Au(J.ie(d),new A.dQb())){w=C.J(x.N,x.z)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
w.n(0,C.bl(u.a),A.b5R(u.b))}break A}if(w){w=x.X
w=C.J(w,w)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.b5R(u.b))}break A}if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.b5R(v.gC(v)))
break A}w=d
break A}return w},
VT:function VT(d,e,f){this.a=d
this.b=e
this.c=f},
tQ:function tQ(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
_.a=d
_.b=e
_.c=f
_.e=$
_.f=g
_.x=h
_.y=i
_.z=j
_.Q=k
_.as=l
_.at=m
_.ax=n
_.ay=o
_.ch=p
_.CW=!1
_.$ti=q},
bU0:function bU0(d,e){this.a=d
this.b=e},
bU1:function bU1(d,e){this.a=d
this.b=e},
bU2:function bU2(d,e){this.a=d
this.b=e},
bU3:function bU3(d){this.a=d},
dQb:function dQb(){},
aLA(d){var w,v,u,t,s,r=null
A:{w=d instanceof A.iG
v=r
if(w){v=d.a
u=v
u=C.hH(u)}else u=!1
if(u){t=w?v:d.a
u=t
break A}if(x.f.b(d)){u=J.eT(d,"valid")
s=d}else{s=r
u=!1}if(u){u=J.E(J.r(s,"valid"),!0)
break A}u=r
break A}return u},
eSH(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=null,k="error",j=e!=null&&e.length!==0
if(d instanceof A.iG){w=A.aLA(d)
w.toString
v=d.b
u=v!=null&&v.length!==0
if(w)t=u?v:l
else if(j)t=e
else{v=u?v:f
t=v}v=d.d
if(v==="warning"||v==="info"){v.toString
s=v}else s=w?l:k
return new A.iG(w,t,d.c,s)}if(x.f.b(d)&&J.eT(d,"valid")){w=A.aLA(d)
w.toString
v=J.Q(d)
r=v.h(d,"message")
q=r==null?l:J.a_(r)
u=q!=null&&q.length!==0
if(w)t=u?q:l
else if(j)t=e
else{p=u?q:f
t=p}o=typeof v.h(d,"code")=="string"?C.bl(v.h(d,"code")):l
n=v.h(d,"severity")
v=J.fV(n)
if(v.u(n,"warning")||v.u(n,"info")){n.toString
C.bl(n)
s=n}else s=w?l:k
return new A.iG(w,t,o,s)}m=J.E(d,!0)
if(m)w=l
else w=j?e:f
return new A.iG(m,w,l,m?l:k)},
eda(d){var w,v,u,t,s
A:{if(C.hH(d)){w=d
break A}v=d instanceof A.iG
u=null
if(v){u=d.a
w=u
w=C.hH(w)}else w=!1
if(w){t=v?u:d.a
w=t
break A}if(x.f.b(d)){w=C.hH(J.r(d,"valid"))
s=d}else{s=null
w=!1}if(w){w=J.r(s,"valid")
w.toString
C.kL(w)
break A}if(typeof d=="string"){w=d.toLowerCase()==="true"
break A}if(typeof d=="number"){w=d!==0&&!isNaN(d)
break A}w=!1
break A}return w},
iG:function iG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ec9(d){var w
if(new C.tG(d).gD(0)!==1)return!1
w=$.eE8()
return w.b.test(d)},
blV:function blV(){},
blW:function blW(){},
aZK:function aZK(d){this.a=d
this.b=0},
NO(d,e,f,g){return new A.lo(f,d,e,g)},
cT(d,e,f,g,h,i,j){return new A.mf(i,C.fM(g,x.v),d,f,e,j,h)},
VP(d,e,f,g,h,i){return new A.VO(h,d,f,e,i,g)},
jk(d,e,f,g,h,i,j){return new A.mK(h,g,d,f,e,j,i)},
b8I(d,e,f,g,h){return new A.VS(d,f,e,h,g)},
egQ(d,e,f,g,h,i){return new A.a6_(h,d,f,e,i,g)},
l2(d,e,f,g,h,i){return new A.Av(e,d,g,f,i,h)},
awk(d,e,f,g,h,i,j){return new A.I_(i,e,d,g,f,j,h)},
eOF(d){var w,v
for(w=0;w<10;++w){v=B.cQg[w]
if(v.c===d)return v}return null},
pL(d,e,f,g,h,i,j){return new A.pK(e,h,d,g==null?e.c:g,f,j,i)},
DB(d,e,f,g,h,i,j,k){return new A.VR(C.fM(g,x.N),j,C.fM(h,x.v),d,f,e,k,i)},
awm(d,e,f,g,h,i,j,k){return new A.a62(C.fM(g,x.N),j,C.fM(h,x.v),d,f,e,k,i)},
lo:function lo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ig:function ig(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
mf:function mf(d,e,f,g,h,i,j){var _=this
_.f=d
_.r=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
b8J:function b8J(d){this.a=d},
VO:function VO(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
mK:function mK(d,e,f,g,h,i,j){var _=this
_.f=d
_.r=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
VS:function VS(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6_:function a6_(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
Av:function Av(d,e,f,g,h,i){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i},
I_:function I_(d,e,f,g,h,i,j){var _=this
_.Q=d
_.f=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
vi:function vi(d,e,f){this.c=d
this.a=e
this.b=f},
pK:function pK(d,e,f,g,h,i,j){var _=this
_.f=d
_.r=e
_.a=f
_.b=g
_.c=h
_.d=i
_.e=j},
VR:function VR(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.f=e
_.r=f
_.a=g
_.b=h
_.c=i
_.d=j
_.e=k},
b8C:function b8C(d){this.a=d},
a62:function a62(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.f=e
_.r=f
_.a=g
_.b=h
_.c=i
_.d=j
_.e=k},
b8F:function b8F(d){this.a=d},
rO:function rO(d,e,f){this.a=d
this.b=e
this.$ti=f},
lU:function lU(d,e){this.a=d
this.b=!1
this.$ti=e},
a61(d){var w=null,v="VALIDATION_FAILED"
if(d==null)throw C.y(A.cT("Missing required version field: A2UI payloads must declare a 'version' field; this SDK supports only "+A.egR()+".",w,v,B.aO,w,w,w))
if(typeof d!="string")throw C.y(A.cT("A2UI payloads must have a string 'version' field (got "+J.bc(d).q(0)+").",w,v,B.aO,w,w,w))
return A.eF7(d)},
eF7(d){var w=null,v=A.e6h(d)
if(v!=null)return v
throw C.y(A.cT("Unsupported A2UI protocol version (Unsupported protocol version '"+d+"'); this SDK supports only "+A.egR()+".",w,"VALIDATION_FAILED",B.aO,w,w,w))},
e6h(d){var w,v
for(w=0;w<3;++w){v=B.PR[w]
if(v.c===d)return v}return null},
b8E(d){var w,v,u,t,s,r,q,p,o=null,n=A.faH(d)
if(n==null)return o
w=n.a
v=o
u=o
t=n.b
s=n.c
u=s
v=t
r=w
for(q=0;q<3;++q){p=B.PR[q]
if(p.d===r&&p.e===v&&p.f===u)return p}return o},
egR(){return new C.ab(B.PR,new A.b8D(),x.hV).a5(0,", ")},
km:function km(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.b=i},
b8D:function b8D(){},
eHj(d,e,f){var w,v,u,t,s=x.z
s=C.J(s,s)
for(w=new C.bx(d,C.N(d).i("bx<1,2>")).gT(0);w.t();){v=w.d
u=v.a
t=v.b
s.n(0,u,new A.aGR(t,f,e).c7v())}return new A.bg2(C.ko(s,x.N,x.pk))},
eOh(d,e,f){return new A.aGR(d,f,e)},
qN(d,e){var w,v,u,t,s,r
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.K)(d),++v){u=d[v]
t=J.Q(u)
s=t.h(u,"commonTypesRef")
if(s==null)s=t.h(u,"$ref")
if(typeof s=="string"&&D.b.cU(s,e))return!0
r=t.h(u,"description")
if(typeof r=="string"&&D.b.R(r,"REF:"))if(D.b.cU(D.c.gN(D.b.aw(r,4).split("|")),e))return!0}return!1},
eYr(d){var w,v,u=D.b.cc(d,"#")
if(u<=0)return null
w=D.b.Z(d,0,u)
v=D.b.aw(d,u)
if(!D.b.cU(w,"common_types.json"))return null
if(v!=="#"&&!D.b.R(v,"#/"))return null
return v},
f_p(d){var w,v=J.r(d,"properties")
if(x.f.b(v)){w=J.Q(v)
w=w.h(v,"condition")!=null&&w.h(v,"message")!=null}else w=!1
return w},
f_q(d){var w,v=J.r(d,"properties")
if(x.f.b(v)){w=J.Q(v)
w=w.h(v,"componentId")!=null&&w.h(v,"path")!=null}else w=!1
return w},
dQs(d,e){var w,v,u,t,s,r,q,p,o,n,m=null
if(e==="#")return d
if(!D.b.R(e,"#/"))return m
for(w=D.b.aw(e,2).split("/"),v=w.length,u=x.j,t=x.f,s=d,r=0;r<v;++r){q=w[r]
p=C.a4(q,"~1","/")
o=C.a4(p,"~0","~")
if(t.b(s)){p=J.df(s)
if(!p.W(s,o))return m
s=p.h(s,o)}else if(u.b(s)){n=C.ba(o,m)
if(n==null||n<0||n>=J.am(s)||D.m.q(n)!==o)return m
s=J.r(s,n)}else return m}return s},
ve:function ve(){},
x_:function x_(){},
wz:function wz(d){this.a=d},
EO:function EO(d,e){this.a=d
this.b=e},
bg2:function bg2(d){this.a=d},
aGR:function aGR(d,e,f){this.a=d
this.b=e
this.c=f},
bHt:function bHt(d,e,f){this.a=d
this.b=e
this.c=f},
hT(d,e){return new A.adU(d,e)},
ebQ(d){var w,v=Math.max(0,d.a),u=Math.min(1114111,d.b)
if(v>u)return B.mD
if(u<55296||v>57343)return C.a([new A.h1(v,u)],x.I)
w=C.a([],x.I)
if(v<55296)w.push(new A.h1(v,55295))
if(u>57343)w.push(new A.h1(57344,u))
return w},
a4W(d){var w,v,u,t,s,r,q=x.I,p=C.a([],q)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.K)(d),++v)D.c.v(p,A.ebQ(d[v]))
if(p.length===0)return B.mD
D.c.bg(p,new A.dSY())
u=C.a([D.c.gN(p)],q)
for(t=1;t<p.length;++t){s=p[t]
r=D.c.gam(u)
q=r.b
if(s.a<=q+1){w=s.b
if(w>q)u[u.length-1]=new A.h1(r.a,w)}else u.push(s)}return u},
dPI(d){var w,v,u,t,s,r,q=C.I(d,x.T)
q.push(B.aT2)
w=A.a4W(q)
v=C.a([],x.I)
for(q=w.length,u=0,t=0;t<w.length;w.length===q||(0,C.K)(w),++t){s=w[t]
r=s.a
if(r>u)D.c.v(v,A.ebQ(new A.h1(u,r-1)))
u=s.b+1
if(u>1114111)break}if(u<=1114111)D.c.v(v,A.ebQ(new A.h1(u,1114111)))
return v},
dU9(d,e){var w
if(J.bB(d))return e
if(J.bB(e))return d
w=C.I(d,x.T)
D.c.v(w,e)
return A.a4W(w)},
etW(d,e){var w,v,u,t=J.Q(d),s=J.Q(e),r=0,q=0
for(;;){if(!(r<t.gD(d)&&q<s.gD(e)))break
w=t.h(d,r)
v=s.h(e,q)
u=v.b
if(w.a<=u&&v.a<=w.b)return!0
if(w.b<u)++r
else ++q}return!1},
et6(d){var w=d.charCodeAt(0),v=!0
if(!(w>=48&&w<=57))if(!(w>=65&&w<=70))v=w>=97&&w<=102
return v},
f_n(d){var w=d.charCodeAt(0)
return w>=48&&w<=57},
eU7(d){var w,v,u=C.a([],x.s)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.K)(d),++v)u.push(C.fi(d[v]))
return new A.cC4(u)},
b7t(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.yj||d instanceof A.qU||d instanceof A.wC){w=!0
break A}if(d instanceof A.r_){w=!1
break A}v=d instanceof A.uS
u=m
if(v){u=d.b
w=u
w=w instanceof A.ju}else w=!1
if(w){w=A.b7t(v?u:d.b)
break A}t=d instanceof A.yb
s=m
if(t){s=d.a
w=s
w=x.j.b(w)}else w=!1
if(w){w=D.c.cH(t?s:d.a,A.exF())
break A}r=d instanceof A.w0
q=m
if(r){q=d.a
w=q
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(r?q:d.a,A.exF())
break A}p=m
w=!1
if(d instanceof A.vf){o=d.b
if(v)w=u
else{u=d.a
w=u
v=!0}w=w instanceof A.ju
p=o}if(w){n=v?u:d.a
w=p===0||A.b7t(n)
break A}w=m}return w},
b7k(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
A:{if(d instanceof A.yj||d instanceof A.qU||d instanceof A.wC){w=B.mD
break A}v=d instanceof A.r_
u=i
if(v){u=d.a
w=u
w=x.j.b(w)}else w=!1
if(w){t=v?u:d.a
w=t
break A}s=d instanceof A.uS
r=i
if(s){r=d.b
w=r
w=w instanceof A.ju}else w=!1
if(w){w=A.b7k(s?r:d.b)
break A}q=d instanceof A.w0
p=i
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){o=q?p:d.a
w=D.c.bZ(o,B.mD,new A.dZW())
break A}w=!1
if(d instanceof A.vf){n=d.c
if(s)w=r
else{r=d.a
w=r
s=!0}w=w instanceof A.ju
m=n}else m=i
if(w){l=s?r:d.a
w=m===0?B.mD:A.b7k(l)
break A}k=d instanceof A.yb
j=i
if(k){j=d.a
w=j
w=x.j.b(w)}else w=!1
if(w){w=A.eYC(k?j:d.a)
break A}w=i}return w},
eYC(d){var w,v,u,t
for(w=d.length,v=B.mD,u=0;u<w;++u){t=d[u]
v=A.dU9(v,A.b7k(t))
if(!A.b7t(t))break}return v},
avh(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
A:{if(d instanceof A.yj||d instanceof A.qU||d instanceof A.wC){w=B.mD
break A}v=d instanceof A.r_
u=h
if(v){u=d.a
w=u
w=x.j.b(w)}else w=!1
if(w){t=v?u:d.a
w=t
break A}s=d instanceof A.uS
r=h
if(s){r=d.b
w=r
w=w instanceof A.ju}else w=!1
if(w){w=A.avh(s?r:d.b)
break A}q=d instanceof A.yb
p=h
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){o=q?p:d.a
w=D.c.bZ(o,B.mD,new A.dYl())
break A}n=d instanceof A.w0
m=h
if(n){m=d.a
w=m
w=x.j.b(w)}else w=!1
if(w){l=n?m:d.a
w=D.c.bZ(l,B.mD,new A.dYm())
break A}w=!1
if(d instanceof A.vf){k=d.c
if(s)w=r
else{r=d.a
w=r
s=!0}w=w instanceof A.ju
j=k}else j=h
if(w){i=s?r:d.a
w=j===0?B.mD:A.avh(i)
break A}w=h}return w},
dRq(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.yj||d instanceof A.r_||d instanceof A.qU){w=!1
break A}v=d instanceof A.uS
u=m
if(v){t=d.b
u=t}else t=m
if(!v){v=d instanceof A.wC
if(v){t=d.b
w=t
w=w instanceof A.ju
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dRq(u)
break A}s=d instanceof A.yb
r=m
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(s?r:d.a,A.exE())
break A}q=d instanceof A.w0
p=m
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(q?p:d.a,A.exE())
break A}w=!1
if(d instanceof A.vf){o=d.c
if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.ju
n=o}else n=m
if(w){u=v?t:d.a
w=n==null||A.dRq(u)
break A}w=m}return w},
dRn(d){var w,v,u,t,s,r,q,p,o=null
A:{if(d instanceof A.yj||d instanceof A.r_||d instanceof A.qU){w=!1
break A}v=d instanceof A.uS
u=o
if(v){t=d.b
u=t}else t=o
if(!v){v=d instanceof A.wC
if(v){t=d.b
w=t
w=w instanceof A.ju
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dRn(u)
break A}s=d instanceof A.yb
r=o
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(s?r:d.a,A.exC())
break A}q=d instanceof A.w0
p=o
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(q?p:d.a,A.exC())
break A}if(d instanceof A.vf){if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.ju}else w=!1
if(w){u=v?t:d.a
w=d.c
w=(w==null||w>1)&&A.dRq(u)||A.dRn(u)
break A}w=o}return w},
dUa(d){var w
for(w=d;w instanceof A.uS;)w=w.b
return w},
eXL(d){var w,v,u,t,s,r=C.a([],x.dX)
for(w=d.length,v=0;v<w;++v)r.push(A.b7k(A.dUa(d[v])))
for(u=0;u<r.length;u=t)for(t=u+1,s=t;s<r.length;++s)if(A.etW(r[u],r[s]))return!0
return!1},
dRo(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.yj||d instanceof A.r_||d instanceof A.qU){w=!1
break A}v=d instanceof A.uS
u=m
if(v){t=d.b
u=t}else t=m
if(!v){v=d instanceof A.wC
if(v){t=d.b
w=t
w=w instanceof A.ju
if(w)u=t}else w=!1}else w=!0
if(w){w=A.dRo(u)
break A}s=d instanceof A.yb
r=m
if(s){r=d.a
w=r
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(s?r:d.a,A.exD())
break A}q=d instanceof A.w0
p=m
if(q){p=d.a
w=p
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(q?p:d.a,A.exD())
break A}w={}
o=w.a=w.b=null
n=!1
if(d instanceof A.vf){w.b=d.c
if(v)n=t
else{t=d.a
n=t
v=!0}n=n instanceof A.ju}if(n){w.a=v?t:d.a
w=new A.dRp(w).$0()
break A}w=o}return w},
eYD(d){var w,v,u,t,s,r
for(w=d.length,v=0;v<w;++v){u=A.dUa(d[v])
if(!(u instanceof A.vf)||u.c!=null)continue
t=A.avh(u.a)
for(s=v+1;s<w;++s){r=A.dUa(d[s])
if(r instanceof A.vf&&r.c==null)if(A.etW(t,A.avh(r.a)))return!0
if(!A.b7t(d[s]))break}}return!1},
ec_(d){var w,v,u,t,s,r,q,p,o,n,m=null
A:{if(d instanceof A.yj||d instanceof A.r_||d instanceof A.qU){w=!1
break A}v=d instanceof A.uS
u=m
if(v){t=d.b
u=t}else t=m
w=!0
if(!v){v=d instanceof A.wC
if(v){t=d.b
s=t
s=s instanceof A.ju
if(s)u=t}else s=!1
if(!s)if(d instanceof A.vf){if(v)w=t
else{t=d.a
w=t
v=!0}w=w instanceof A.ju
if(w)u=v?t:d.a}else w=!1}if(w){w=A.ec_(u)
break A}r=d instanceof A.w0
q=m
if(r){q=d.a
w=q
w=x.j.b(w)}else w=!1
if(w){w=D.c.aO(r?q:d.a,A.exB())
break A}p=d instanceof A.yb
o=m
if(p){o=d.a
w=o
w=x.j.b(w)}else w=!1
if(w){n=p?o:d.a
w=A.eYD(n)||D.c.aO(n,A.exB())
break A}w=m}return w},
f4y(d,e){if(new C.tG(d).gD(0)>256)return B.ata
if(A.dRn(e))return B.dMw
if(A.dRo(e))return B.dMt
if(A.ec_(e))return B.dMv
return null},
f2L(d){var w,v,u,t,s,r,q
if(new C.tG(d).gD(0)>256)return new A.a_g(!1,B.ata,"Pattern length ("+new C.tG(d).gD(0)+" code points) exceeds maximum of 256")
w=null
try{u=C.I(new C.tG(d),x.mO.i("M.E"))
t=A.eU7(u)
s=t.a3T()
if(t.b<t.a.length)C.ay(A.hT("Unexpected token '"+C.n(t.cw())+"'",t.b))
w=s}catch(r){u=C.a2(r)
if(u instanceof A.adU){v=u
return new A.a_g(!1,B.dMu,v.a)}else throw r}q=A.f4y(d,w)
if(q!=null)return new A.a_g(!1,q,null)
return new A.a_g(!0,null,null)},
f4I(d){var w,v,u,t,s,r,q,p=null,o="EXPRESSION_ERROR",n=$.eCk(),m=n.H(0,d)
if(m!=null){n.n(0,d,m)
return m}u=A.f2L(d)
if(!u.a){t=u.c.c
n=u.d
s=n==null
r=!s?": "+n:""
if(s)n=t
throw C.y(A.jk("Invalid or unsafe regex pattern ["+t+"]"+r,p,o,n,"regex",p,p))}w=null
try{w=C.V(d,!0,!1,!1,!0)}catch(q){n=C.a2(q)
if(x.lW.b(n)){v=n
throw C.y(A.jk("Invalid or unsafe regex pattern [UNSUPPORTED_SYNTAX]: "+J.VL(v),p,o,J.VL(v),"regex",p,p))}else throw q}if(n.a>=256)n.H(0,new C.bo(n,C.N(n).i("bo<1>")).gN(0))
n.n(0,d,w)
return w},
h1:function h1(d,e){this.a=d
this.b=e},
W1:function W1(d,e){this.a=d
this.b=e},
ju:function ju(){},
yj:function yj(){},
r_:function r_(d){this.a=d},
uS:function uS(d){this.b=d},
wC:function wC(d){this.b=d},
qU:function qU(){},
yb:function yb(d){this.a=d},
w0:function w0(d){this.a=d},
vf:function vf(d,e,f){this.a=d
this.b=e
this.c=f},
R8:function R8(d,e,f){this.c=d
this.a=e
this.b=f},
a_g:function a_g(d,e,f){this.a=d
this.c=e
this.d=f},
adU:function adU(d,e){this.a=d
this.b=e},
dSY:function dSY(){},
cC4:function cC4(d){this.a=d
this.b=0},
dZW:function dZW(){},
dYl:function dYl(){},
dYm:function dYm(){},
dRp:function dRp(d){this.a=d},
eck(d){var w=D.b.cF(D.b.p(d),C.V("^[vV]",!0,!1,!1,!1),""),v=D.b.cc(w,C.V("[-+]",!0,!1,!1,!1)),u=v===-1?w.length:v,t=D.b.Z(w,0,u)
return C.a4(t,"_",".")+D.b.aw(w,u)},
a4Y(d){var w,v,u,t,s,r=null,q=$.eDC().bq(A.eck(d))
if(q==null)return r
w=q.b
v=w[1]
v.toString
v=C.eS(v,r,r)
u=w[2]
u.toString
u=C.eS(u,r,r)
t=w[3]
if(t==null)t=0
else{t=t
t.toString
t=C.eS(t,r,r)}s=w[4]
s=s==null?r:C.a(s.split("."),x.s)
if(s==null)s=D.t
w=w[5]
w=w==null?r:C.a(w.split("."),x.s)
return new A.cNE(v,u,t,s,w==null?D.t:w)},
erT(d){var w,v,u,t,s=A.a4Y(d)
if(s==null)return null
w=s.c
if(w===0&&s.d.length===0&&s.e.length===0)return""+s.a+"."+s.b
v=s.d
u=v.length===0?"":"-"+D.c.a5(v,".")
v=s.e
t=v.length===0?"":"+"+D.c.a5(v,".")
return""+s.a+"."+s.b+"."+w+u+t},
HG(d,e){var w,v,u,t,s,r
if(e.length===0)return!1
if(d==null){w=A.a4Y(e)
return w!=null&&w.a<1}if(d.length===0)return!1
v=A.erT(d)
u=A.erT(e)
if(v!=null&&u!=null){if(v===u)return!0
t=B.d0P.h(0,u)
t=t==null?null:t.k(0,v)
if(t===!0)return!0
t=A.a4Y(d)
t.toString
s=A.a4Y(e)
s.toString
t=t.a
return t>=1&&t===s.a}r=A.eck(d)
return r.length!==0&&r===A.eck(e)},
ede(d,e){var w,v,u=A.a4Y(d),t=A.a4Y(e)
if(u==null)return t==null?0:-1
if(t==null)return 1
w=u.a
v=t.a
if(w!==v)return w-v
w=u.b
v=t.b
if(w!==v)return w-v
w=u.c
v=t.c
if(w!==v)return w-v
return A.eYs(u.d,t.d)},
faH(d){var w=A.a4Y(d)
if(w==null)return null
return new C.aK(w.a,w.b,w.c)},
eYs(d,e){var w,v,u,t=d.length,s=t===0
if(s||e.length===0){s=s?1:0
return s-(e.length===0?1:0)}w=e.length
t=t<w?t:w
for(v=0;v<t;++v){u=A.eYt(d[v],e[v])
if(u!==0)return u}return d.length-e.length},
eYt(d,e){var w,v=$.eDo().b,u=v.test(d),t=v.test(e)
if(u&&t){v=d.length
w=e.length
if(v!==w)return v-w
return D.b.ac(d,e)}if(u)return-1
if(t)return 1
return D.b.ac(d,e)},
cNE:function cNE(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aLu:function aLu(){},
aLv:function aLv(){},
eSI(d){var w,v,u,t,s=C.J(x.e,x.op)
for(w=0;w<2;++w){v=d[w]
for(u=v.gatt(),u=u.gT(u);u.t();){t=u.gC(u)
if(s.W(0,t))throw C.y(C.hK(v,"adapters","More than one adapter serves "+t.c+"."))
s.n(0,t,v)}}return s},
T0:function T0(){},
c1x:function c1x(d){this.a=d},
c1y:function c1y(){},
yx:function yx(){},
Xl:function Xl(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},
a1u:function a1u(d,e,f){this.b=d
this.c=e
this.a=f},
a1v:function a1v(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
Xv:function Xv(d,e){this.b=d
this.a=e},
WE:function WE(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a6b:function a6b(d,e){this.b=d
this.a=e},
el2(d,e,f,g,h,i,j,k){var w=x.N,v=C.I(e,k.i("is<0,jo>")),u=A.eSI(B.crh),t=x.it,s=C.a([],k.i("o<rO<tQ<0>>>")),r=C.a([],x.eE),q=C.a([],x.ow),p=C.a([],x.ec)
return new A.aEg(new A.aKc(C.J(w,k.i("tQ<0>")),C.J(w,t),C.J(w,t),new A.lU(s,k.i("lU<tQ<0>>")),new A.lU(r,x.cj),new A.lU(q,x.aK),new A.lU(p,x.bo),k.i("aKc<0>")),v,f,new A.c1x(u),j,C.J(x.gA,k.i("Zv<0,jo>")),C.J(w,x.au),C.J(w,x.co),h,!1,k.i("aEg<0>"))},
eLM(d,e,f,g){var w,v,u,t,s,r,q,p=C.a([],g.i("o<is<0,jo>>"))
for(w=d.length,v=x.h,u=0;u<w;++u){t=d[u]
s=t.y
r=J.bI(s.geL(s),A.faa(),v).bx(0)
s=t.x
q=t.z
p.push(A.eGt(J.kA(s.geL(s)),t.r,t.brf(s.geL(s),r,q),t.e,r,t.a,t.w,t.ay,t.ax,t.f,t.b,t.c,q,t.d,t.$ti.c,v))}p=A.el2(null,p,e,null,null,!1,f,g)
p.cx=!0
return p},
el3(d,e,f){var w,v,u,t,s=A.bxE(e,"surfaceId"),r=A.bxE(e,"functionCallId")
if(!(d instanceof A.mf))return d.kj(r,s)
w=null
v=null
if(d.r.length===0){u=A.eLQ(d,e,f,s)
if(u!=null){w=C.a([u.a],x.w)
v=u.b}}t=d.f
return d.qj(w,r,t==null?v:t,s)},
eLQ(d,e,f,g){var w,v,u,t,s,r,q,p,o="invalid_value",n="missing_field",m=d.f,l=x.f.b(e)
if(l&&m!=null&&D.b.R(m,"/")&&!D.b.k(D.b.aw(m,1),"/")){w=D.b.aw(m,1)
w=C.a4(w,"~1","/")
v=C.a4(w,"~0","~")
if(J.eT(e,v))return new C.W(new A.lo("messages."+f+"."+v,o,d.a,g),m)}if(l&&D.b.k(d.a,"version")){l=J.eT(e,"version")?o:n
return new C.W(new A.lo("messages."+f+".version",l,d.a,g),"/version")}l=d.a
u=$.eAs().bq(l)
if(u!=null){w=u.b
t=w[2]
t.toString
w=w[1]
return new C.W(new A.lo("messages."+f+"."+C.n(w)+"."+t,n,l,g),"/"+C.a4(t,".","/"))}s=$.eAr().bq(l)
if(s!=null){r=s.b[1]
q=C.a(r.split("."),x.s)
p=q.length>1?"/"+C.bV(q,1,null,x.N).a5(0,"/"):"/"+r
return new C.W(new A.lo("messages."+f+"."+r,"type_mismatch",l,g),p)}return null},
bxE(d,e){var w,v,u,t=x.f
if(!t.b(d))return null
for(w=J.af(J.hJ(d));w.t();){v=w.gC(w)
if(t.b(v)){u=J.r(v,e)
if(typeof u=="string"&&u.length!==0)return u}}return null},
el5(d){var w,v=null
A:{if(d instanceof A.a6d){w=d.a
break A}if(x.j.b(d)){w=d
break A}w=C.ay(A.cT("Invalid JSON: Payload must be an envelope, a list of envelopes, or a {messages: [...]} wrapper; got "+J.bc(d).q(0)+".",v,"VALIDATION_FAILED",B.aO,v,v,v))}return w},
el6(d,e,f){var w,v,u,t=A.eLO(d),s="/components/"+e,r=d.r,q=r.length
if(q!==0){w=C.a([],x.w)
for(v=0;v<q;++v)w.push(r[v].ad2(f))
u=w}else{r=t.length===0?s:t
u=C.a([new A.lo(r,"invalid_value",d.a,f)],x.w)}return d.atK(u,s+t,f)},
eLO(d){var w,v,u,t,s,r=C.ar(x.N)
for(w=d.r,v=w.length,u=0;u<v;++u){t=w[u].a
if(t!=="/"&&D.b.R(t,"/"))r.E(0,t)}if(r.a===1)return r.gde(0)
s=d.f
if(s!=null&&s!=="/"&&D.b.R(s,"/"))return s
return""},
eLP(d,e,f){var w,v="metadata",u="@metadata",t=!e.k(0,v)
if(t){w=J.df(d)
w=w.W(d,u)&&w.W(d,v)}else w=!1
if(w)throw C.y(A.cT("Component '"+f+"' cannot specify both '@metadata' and legacy 'metadata'.",null,"VALIDATION_FAILED",B.aO,null,"/@metadata",null))
w=J.df(d)
if(w.W(d,u))return new C.W(u,w.h(d,u))
if(t&&w.W(d,v))return new C.W(v,w.h(d,v))
return D.asT},
eLR(d,e,f,g,h,i){var w,v,u,t,s,r,q="@accessibility",p="accessibility",o="@checks",n="checks",m="catalogId",l="metadata",k=J.df(d)
if(k.W(d,q))w=k.h(d,q)
else w=!e.k(0,p)?k.h(d,p):null
if(k.W(d,o))v=k.h(d,o)
else v=!e.k(0,n)&&h?k.h(d,n):null
u=x.N
t=C.dX(["@catalogId","@metadata","@accessibility","@checks"],u)
if(!e.k(0,m))t.E(0,m)
if(!e.k(0,l))t.E(0,l)
if(!e.k(0,p))t.E(0,p)
if(!e.k(0,n)&&h)t.E(0,n)
u=C.J(u,x.X)
for(k=k.gc3(d),k=k.gT(k);k.t();){s=k.gC(k)
r=s.a
if(!t.k(0,r))u.n(0,r,s.b)}u.n(0,"component",i)
if(f!=null)u.n(0,"@catalogId",f)
if(g!=null)u.n(0,"@metadata",g)
if(w!=null)u.n(0,q,w)
if(v!=null)u.n(0,o,v)
return u},
eLN(d,e,f){var w,v="The data binding ",u=null,t="VALIDATION_FAILED",s=J.Q(d)
if(typeof s.h(d,"@path")!="string")throw C.y(A.cT(v+e+" has a non-string '@path'.",u,t,B.aO,u,f+"/@path",u))
for(s=J.af(s.gcb(d));s.t();){w=s.gC(s)
if(J.E(w,"@path"))continue
s=C.n(w)
throw C.y(A.cT(v+e+" has a field '"+s+"', and a data binding holds only '@path'.",u,t,B.aO,u,f+"/"+C.n(typeof w=="string"?A.el4(w):w),u))}},
el4(d){var w=C.a4(d,"~","~0")
return C.a4(w,"/","~1")},
eLS(d,e,f,g,h){var w,v,u=null,t="VALIDATION_FAILED"
if(d!=="@index")throw C.y(A.cT(g+y.u,u,t,B.aO,u,h,u))
if(J.eT(f,"catalogId"))throw C.y(A.cT(g+y.N,u,t,B.aO,u,h+"/catalogId",u))
for(w=J.af(e.gcb(e));w.t();){v=w.gC(w)
if(v!=="offset"){w=A.el4(v)
throw C.y(A.cT(g+" has unknown argument '"+v+"'; '@index' takes only 'offset'.",u,t,B.aO,u,h+"/args/"+w,u))}}},
eTK(d){return new A.a2S(d.a,d.b,d.c,d.d,d.e,d.f,d.r)},
aEg:function aEg(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=$
_.c=e
_.d=f
_.e=g
_.f=h
_.r=null
_.x=i
_.y=j
_.z=k
_.Q=$
_.as=l
_.ax=!1
_.ch=m
_.cx=!1
_.$ti=n},
bxS:function bxS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bxP:function bxP(d){this.a=d},
bxR:function bxR(d,e,f){this.a=d
this.b=e
this.c=f},
bxQ:function bxQ(d,e,f){this.a=d
this.b=e
this.c=f},
bxF:function bxF(d){this.a=d},
bxD:function bxD(){},
bxL:function bxL(){},
bxO:function bxO(){},
bxw:function bxw(d,e){this.a=d
this.b=e},
bxy:function bxy(d,e){this.a=d
this.b=e},
bxz:function bxz(d,e,f){this.a=d
this.b=e
this.c=f},
bxx:function bxx(d){this.a=d},
bxH:function bxH(d){this.a=d},
bxI:function bxI(d){this.a=d},
bxG:function bxG(d){this.a=d},
bxC:function bxC(d){this.a=d},
bxB:function bxB(d){this.a=d},
bxM:function bxM(d){this.a=d},
bxt:function bxt(d,e){this.a=d
this.b=e},
bxu:function bxu(d,e){this.a=d
this.b=e},
bxv:function bxv(d){this.a=d},
bxs:function bxs(d,e,f){this.a=d
this.b=e
this.c=f},
bxr:function bxr(d,e,f){this.a=d
this.b=e
this.c=f},
bxJ:function bxJ(){},
bxK:function bxK(d,e){this.a=d
this.b=e},
bxN:function bxN(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
bxA:function bxA(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.at=q},
a2S:function a2S(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
eHb(d){return new A.bfX(d)},
eif(d,e){var w,v,u=null,t=e.c,s=e.b
if(t instanceof A.pK){w=t.e
v=w==null?d.a:u
v=A.DC(s,e.r,w,e.a,u,v)
s=v}else s=A.DC(s,e.r,u,e.a,u,d.a)
return s},
bfW:function bfW(d,e,f){this.a=d
this.b=e
this.c=f},
bfX:function bfX(d){this.a=d},
elh(d,e,f,g,h,i,j,k,l){var w=C.a([],x.lL),v=C.a([],x.u),u=A.rz(h,null,x.G),t=k==null?A.rz(null,null,x.b):k
return new A.jp(d,e,f,g,i,j,u,t,new A.caH(w),v,l.i("jp<0>"))},
e41(d,e){if(d==null?e==null:d===e)return!0
if(typeof d=="string"&&typeof e=="string")return!1
if(typeof d=="number"&&typeof e=="number")return!1
if(C.hH(d)&&C.hH(e))return!1
if(d instanceof A.m0&&e instanceof A.m0)return d.u(0,e)
if(d instanceof A.oe&&e instanceof A.oe)return d.u(0,e)
return!1},
dTB(d){var w,v,u
if(d instanceof A.jp)return d.aJ()
if(d instanceof A.oe)return d.aJ()
if(d instanceof A.m0)return A.dTB(d.a)
if(x.gY.b(d))return"<Action>"
if(x.j.b(d)){w=J.bI(d,A.f4K(),x.X)
w=C.I(w,w.$ti.i("at.E"))
return w}if(x.f.b(d)){w=C.J(x.N,x.X)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
w.n(0,C.bl(u.a),A.dTB(u.b))}return w}return d},
f1D(d,e){var w,v,u,t,s
if(d===e)return!0
w=J.Q(d)
v=e.a
u=J.Q(v)
if(w.gD(d)!==u.gD(v))return!1
for(w=w.gc3(d),w=w.gT(w);w.t();){t=w.gC(w)
s=t.a
if(!u.W(v,s)||!A.e41(t.b,u.h(v,s)))return!1}return!0},
Zf:function Zf(d,e,f){this.c=d
this.a=e
this.b=f},
jp:function jp(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=null
_.z=m
_.Q=!1
_.$ti=n},
caH:function caH(d){this.a=d},
eiu(d,e,f,g,h,i,j){var w=null,v=x.N
return new A.ls(d,e,g,i,w,C.ar(v),w,new A.ai4(256,w,C.J(v,x.dI)),f,j,w,w,w,w,!1,!1,w)},
a8D(d,e,f,g,h,i,j,k,l,m,n,o,p,q,a0,a1,a2){var w,v,u,t,s,r=null
if(a0==null)w=q==null?r:q.CW
else w=a0
v=i==="\x00inherit"
if(v)u=q==null?r:q.as
else u=i
if(v)if(j==null)v=q==null?r:q.at
else v=j
else v=j
if(p==null)t=q==null?r:q.e
else t=p
if(a2==null)s=q==null?r:q.f
else s=a2
return new A.ls(d,e,l,o,t,s==null?C.ar(x.N):s,h,g,f,a1,q,k,u,v,n,m,w)},
te(d){var w,v,u,t,s=null
if(x.P.b(d))return d
w=C.J(x.N,x.z)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
t=u.a
if(typeof t!="string")throw C.y(A.cT("Dynamic map keys must be Strings, got "+J.bc(t).q(0)+".",s,"VALIDATION_FAILED",B.aO,s,s,s))
w.n(0,t,u.b)}return w},
eiv(d,e){var w=d.d,v=w.m0()
if(v!=null)v.r=w.x
w.w===$&&C.e()
if(d.e)return e?B.ot:null
if(d.f)return e?B.fo:null
w=d.c
v=w.m0()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.e()
return w},
eix(d,e,f){var w=d.b,v=w.m0()
if(v!=null)v.r=w.x
w.w===$&&C.e()
if(d.c)return f?B.ot:null
if(d.d)return e?B.fo:null
w=d.a
v=w.m0()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.e()
if(x.a.b(w))return w.gB(w)
return w},
e7c(d,e){var w,v,u,t,s
if(d==null?e==null:d===e)return!0
if(typeof d=="number"&&typeof e=="number"&&isNaN(d)&&isNaN(e))return!0
w=x.j
if(w.b(d)&&w.b(e)){w=J.Q(d)
v=J.Q(e)
if(w.gD(d)!==v.gD(e))return!1
for(u=0;u<w.gD(d);++u)if(!A.e7c(w.h(d,u),v.h(e,u)))return!1
return!0}w=x.f
if(w.b(d)&&w.b(e)){w=J.Q(d)
v=J.Q(e)
if(w.gD(d)!==v.gD(e))return!1
for(w=w.gc3(d),w=w.gT(w);w.t();){t=w.gC(w)
s=t.a
if(!v.W(e,s)||!A.e7c(t.b,v.h(e,s)))return!1}return!0}return J.E(d,e)},
e7d(d){var w,v,u,t,s,r
if(x.f.b(d)){w=J.df(d)
v=x.N
u=J.bI(w.gcb(d),new A.bhl(),v).bx(0)
D.c.em(u)
v=C.J(v,x.X)
for(t=u.length,s=0;s<u.length;u.length===t||(0,C.K)(u),++s){r=u[s]
v.n(0,r,A.e7d(w.h(d,r)))}return v}if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.e7d(v.gC(v)))
return w}return d},
e7b(d,e,f){return D.R.bo(C.a7(["name",d,"catalogId",e,"args",A.e7d(f)],x.N,x.X),null)},
eiw(d,e){var w=null
if(A.e7e(e))return
throw C.y(A.jk("Arguments to '"+d+"' are not valid JSON, so the call cannot be sent to the agent.",w,"EXPRESSION_ERROR",w,d,w,w))},
e7e(d){var w
try{D.R.bo(d,null)
return!0}catch(w){if(C.a2(w) instanceof C.Yw)return!1
else throw w}},
azs(d){var w,v
A:{if(x.j.b(d)){w=C.fM(J.bI(d,A.f5n(),x.z),x.X)
break A}if(x.G.b(d)){w=x.z
w=C.ko(J.mJ(d,new A.bhp(),w,w),x.N,x.X)
break A}if(x.f.b(d)){w=x.z
v=x.X
v=C.ko(J.mJ(d,new A.bhq(),w,w),v,v)
w=v
break A}w=d
break A}return w},
eYE(d){return A.A4(d,B.fo)},
A4(d,e){if(d===e)return!0
if(x.j.b(d))return J.iS(d,new A.dPS(e))
if(x.f.b(d))return J.iS(J.hJ(d),new A.dPT(e))
return!1},
dUm(d){var w,v,u
if(d===B.fo||d===B.ot)return null
if(!A.A4(d,B.fo)&&!A.A4(d,B.ot))return d
if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.dUm(v.gC(v)))
return w}if(x.G.b(d)){w=C.J(x.N,x.X)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.dUm(u.b))}return w}if(x.f.b(d)){w=x.X
w=C.J(w,w)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.dUm(u.b))}return w}return d},
eTB(d,e){return new A.a2E(d,e)},
eeV(d){var w=d
for(;;){if(!(w instanceof A.RC))break
w=w.a}return w},
e0n(d){var w=A.eeV(d)
return w instanceof A.mK&&w.r===B.Rw},
f5h(d,e,f,g,h,i,j){var w,v=null,u=A.b8E(d.x),t=j==null?v:j.ch,s=d.gc1a(),r=$.egk()
C.h2(d)
w=r.a.get(d)
if(w==null){w=d.b
w=w==null?v:w.a
w=new A.ai4(d.at,w,C.J(x.N,x.dI))
r.n(0,d,w)
r=w}else r=w
return A.a8D(d.z,new A.dZ1(d),e,r,s,"\x00inherit",v,g,new A.dZ2(d),t===!0,!1,h,i,j,v,u,v)},
euY(d,e,f){var w,v=null,u="EXPRESSION_ERROR"
if(!D.b.R(e,"@"))if(f.ch){w=A.jk("Function '"+e+y.Y,v,u,B.Rw,e,v,v)
throw C.y(w)}if(d.f===!0&&!f.ay){w=f.ch?B.Rw:v
throw C.y(A.jk("Function '"+e+"' requires user activation context to execute.",v,u,w,e,v,v))}},
WQ(d){return new A.beS(d)},
e6Q(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=null,m=d.y.h(0,e)
if(m==null)throw C.y(A.awk("Function not found: "+e,d.a,n,"CATALOG_ERROR",n,e,n))
A.euY(m,e,g)
s=A.edb(m.c,f)
w=x.G.b(s)&&s!==f?C.bQ(s,x.N,x.z):f
r=A.ehR(d,m,w)
q=J.Q(r)
if(q.gbA(r))throw C.y(A.jk("Validation failed for function '"+e+"' in catalog '"+d.a+"': "+q.e3(r,new A.beT(),x.N).a5(0,"; "),n,"EXPRESSION_ERROR",w,e,n,n))
p=g.ax
g.ax=!1
q=g.y
v=q!=null&&q.ac(0,B.bS)>=0&&!D.b.R(e,"@")?g.TZ(d.a,A.WQ(d)):g
if(!p)return m.a8U(w,v)
try{q=m.a8U(w,v)
return q}catch(o){u=C.a2(o)
t=C.ak(o)
q=A.eTB(u,t)
throw C.y(q)}},
eGy(d,e){var w,v,u=$.eDx()
C.h2(d)
w=u.a.get(d)
if(w==null){w=new C.re(x.gq)
u.n(0,d,w)}u=J.Q(w)
v=u.h(w,e)
if(v==null){v=A.eGx(d,e)
u.n(w,e,v)
u=v}else u=v
return u},
eGv(d,e){var w,v,u=$.eC3()
C.h2(d)
w=u.a.get(d)
if(w==null){w=new C.re(x.gq)
u.n(0,d,w)}u=J.Q(w)
v=u.h(w,e)
if(v==null){v=A.e3J(e.c,d.gacY(),d.gKF(),null)
u.n(w,e,v)
u=v}else u=v
return u},
eGx(d,e){var w,v=A.eGv(d,e),u=$.egj()
C.h2(e)
w=u.a.get(e)
if(w!=null&&w.gbA(w))v=A.eGz(v,w)
u=d.f.ac(0,B.bS)
if(u<0)return v
return x.G.a(A.e6P(v))},
eGz(d,e){var w,v,u,t,s,r,q,p,o="properties",n=J.r(d,o)
if(!x.G.b(n))return d
w=x.N
v=x.X
u=C.c8(d,w,v)
t=C.J(w,v)
for(s=J.dr(n),s=s.gT(s);s.t();){r=s.gC(s)
q=r.a
p=e.k(0,q)
r=r.b
t.n(0,q,p?C.a7(["anyOf",[r,B.Rt]],w,v):r)}u.n(0,o,t)
return u},
ehR(d,e,f){var w,v,u=C.J(x.N,x.X)
for(w=J.dr(f),w=w.gT(w);w.t();){v=w.gC(w)
u.n(0,v.a,A.e6O(v.b))}return A.eGw(d,e,u)},
eGw(d,e,f){var w,v,u,t,s,r,q,p,o,n="required",m=x.N,l=C.ar(m)
for(w=C.N(f).i("bx<1,2>"),v=new C.bx(f,w).gT(0);v.t();){u=v.d
if(u.b==null)l.E(0,u.a)}t=A.eGy(d,e)
if(l.a===0)return A.aI0(t,f,!1)
s=J.r(t,n)
v=x.X
r=C.c8(t,m,v)
if(x.j.b(s)){q=[]
for(p=J.af(s);p.t();){o=p.gC(p)
if(!l.k(0,o))q.push(o)}r.n(0,n,q)}m=C.J(m,v)
for(l=new C.bx(f,w).gT(0);l.t();){u=l.d
w=u.b
if(w!=null)m.n(0,u.a,w)}return A.aI0(r,m,!1)},
e6O(d){var w,v,u
A:{if(d instanceof A.iG){w=d.aJ()
break A}if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.e6O(v.gC(v)))
break A}if(x.G.b(d)){w=C.J(x.N,x.X)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.e6O(u.b))}break A}w=d
break A}return w},
e6P(d){var w,v,u,t,s,r,q
A:{w=!1
if(x.f.b(d)){v=J.Q(d)
u=v.h(d,"type")
if(u==null)v=v.W(d,"type")
else v=!0
if(v)w="boolean"===u}if(w){w=C.a7(["anyOf",C.a([d,B.d1J],x.hd)],x.N,x.j7)
break A}if(x.G.b(d)){w=C.J(x.N,x.X)
for(v=J.dr(d),v=v.gT(v),t=x.j;v.t();){s=v.gC(v)
r=s.a
if(r==="oneOf"){q=s.b
q=t.b(q)&&A.eGu(q)}else q=!1
s=s.b
w.n(0,r,q?s:A.e6P(s))}break A}if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.e6P(v.gC(v)))
break A}w=d
break A}return w},
eGu(d){return J.iS(d,new A.beR())},
ls:function ls(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var _=this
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
_.ax=!1
_.ay=r
_.ch=s
_.CW=t},
bhR:function bhR(){},
bhS:function bhS(){},
bhm:function bhm(d,e){this.a=d
this.b=e},
bhn:function bhn(){},
bho:function bho(d,e){this.a=d
this.b=e},
bhJ:function bhJ(d,e,f){this.a=d
this.b=e
this.c=f},
bhK:function bhK(d){this.a=d},
bhL:function bhL(d){this.a=d},
bhM:function bhM(d){this.a=d},
bhI:function bhI(d){this.a=d},
bhH:function bhH(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bhF:function bhF(d){this.a=d},
bhG:function bhG(d){this.a=d},
bhP:function bhP(d){this.a=d},
bhO:function bhO(d,e){this.a=d
this.b=e},
bhQ:function bhQ(d,e,f){this.a=d
this.b=e
this.c=f},
bhN:function bhN(d){this.a=d},
bhk:function bhk(d,e,f){this.a=d
this.b=e
this.c=f},
bhi:function bhi(d,e,f){this.a=d
this.b=e
this.c=f},
bhh:function bhh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bhj:function bhj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bhg:function bhg(d,e){this.a=d
this.b=e},
bhl:function bhl(){},
bhp:function bhp(){},
bhq:function bhq(){},
bhU:function bhU(d){this.a=d},
bhr:function bhr(){},
bht:function bht(d,e){this.a=d
this.b=e},
bhE:function bhE(d,e,f){this.a=d
this.b=e
this.c=f},
bhA:function bhA(d,e){this.a=d
this.b=e},
bhB:function bhB(d,e){this.a=d
this.b=e},
bhC:function bhC(d){this.a=d},
bhD:function bhD(d){this.a=d},
bhu:function bhu(d,e){this.a=d
this.b=e},
bhw:function bhw(d,e,f){this.a=d
this.b=e
this.c=f},
bhx:function bhx(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bhy:function bhy(){},
bhz:function bhz(d,e){this.a=d
this.b=e},
bhv:function bhv(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bhT:function bhT(d){this.a=d},
bhs:function bhs(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aUr:function aUr(d){this.a=d},
dPS:function dPS(d){this.a=d},
dPT:function dPT(d){this.a=d},
a2E:function a2E(d,e){this.a=d
this.b=e},
c2U:function c2U(d){this.a=d
this.b=!1},
cus:function cus(d,e){var _=this
_.a=d
_.b=e
_.c=!0
_.e=_.d=!1},
a1Q:function a1Q(d,e,f){var _=this
_.a=d
_.c=e
_.d=f
_.e=!0
_.r=_.f=!1},
ai4:function ai4(d,e,f){var _=this
_.a=d
_.b=!1
_.c=e
_.d=f},
dZ1:function dZ1(d){this.a=d},
dZ2:function dZ2(d){this.a=d},
aZL:function aZL(){},
beS:function beS(d){this.a=d},
beT:function beT(){},
beR:function beR(){},
eYn(d){var w,v,u
if(C.hH(d))return d?"true":"false"
if(typeof d=="number"){if(d===0)return"0"
w=D.k.q(d)
return D.b.cU(w,".0")?D.b.Z(w,0,w.length-2):w}if(typeof d=="number")return D.k.q(d)
if(x.f.b(d)||x.j.b(d))try{v=D.R.bo(d,null)
return v}catch(u){return d}return d},
eKb(d,e){var w,v,u,t,s,r=null,q="checks",p="accessibility",o=d.b
if(d.a!==B.BG||o==null)return d
w=x.N
v=x.o
u=new A.kM(B.BG,C.a7(["label",new A.kM(B.lX,r,r,!1,!0),"description",new A.kM(B.lX,r,r,!1,!0),"hidden",new A.kM(B.lX,r,r,!0,!1)],w,v),r,!1,!1)
t=!0
if(!e){s=o.h(0,q)
if((s==null?r:s.a)!==B.tO){s=o.h(0,"@checks")
s=(s==null?r:s.a)===B.tO
t=s}}w=C.c8(o,w,v)
w.n(0,"@accessibility",u)
if(!o.W(0,p))w.n(0,p,u)
if(t)w.n(0,"@checks",new A.kM(B.tO,r,r,!1,!1))
if(t&&!o.W(0,q))w.n(0,q,new A.kM(B.tO,r,r,!1,!1))
return new A.kM(B.BG,w,r,!1,!1)},
dTG(d){if(x.j.b(d))return C.fM(J.bI(d,A.f6S(),x.z),x.X)
if(x.G.b(d))return new C.my(J.mJ(d,new A.dTH(),x.N,x.X),x.bj)
if(x.f.b(d))return new C.my(J.mJ(d,new A.dTI(),x.z,x.X),x.cq)
return d},
f_B(d){var w=J.r(d,"type")
return typeof w=="string"&&w!=="boolean"&&w!=="null"},
f_K(d){var w=J.r(d,"type"),v=J.fV(w)
if(!v.u(w,"string"))v=x.j.b(w)&&v.k(w,"string")
else v=!0
return v},
f_C(d){var w=J.r(d,"type")
if(typeof w=="string")return w!=="string"&&w!=="null"
if(x.j.b(w))return J.iS(w,new A.dRG())
return!1},
f_w(d){var w,v=J.r(d,"properties"),u=!1
if(x.f.b(v)){w=J.Q(v)
if(w.gD(v)===1)u=w.W(v,"event")||w.W(v,"functionCall")}return u},
DV:function DV(d,e){this.a=d
this.b=e},
kM:function kM(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
oe:function oe(d,e,f){this.a=d
this.b=e
this.c=f},
aBW:function aBW(d,e,f,g){var _=this
_.a=d
_.b=e
_.e=_.d=_.c=$
_.f=f
_.r=null
_.x=_.w=!1
_.y=g},
bpd:function bpd(d){this.a=d},
bpH:function bpH(d,e,f){this.a=d
this.b=e
this.c=f},
bpv:function bpv(d,e,f){this.a=d
this.b=e
this.c=f},
bpg:function bpg(d,e,f){this.a=d
this.b=e
this.c=f},
bph:function bph(d,e){this.a=d
this.b=e},
bpp:function bpp(d){this.a=d},
bpi:function bpi(){},
bpq:function bpq(d,e){this.a=d
this.b=e},
bpj:function bpj(d,e,f){this.a=d
this.b=e
this.c=f},
bpk:function bpk(d){this.a=d},
bpe:function bpe(d){this.a=d},
bpf:function bpf(){},
bps:function bps(d,e,f){this.a=d
this.b=e
this.c=f},
bpu:function bpu(d,e,f){this.a=d
this.b=e
this.c=f},
bpt:function bpt(d,e){this.a=d
this.b=e},
bpl:function bpl(){},
bpr:function bpr(d,e){this.a=d
this.b=e},
bpm:function bpm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bpn:function bpn(d){this.a=d},
bpo:function bpo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bpx:function bpx(d){this.a=d},
bpy:function bpy(d,e){this.a=d
this.b=e},
bpz:function bpz(d,e){this.a=d
this.b=e},
bpA:function bpA(d,e){this.a=d
this.b=e},
bpB:function bpB(d,e){this.a=d
this.b=e},
bpC:function bpC(d,e){this.a=d
this.b=e},
bpw:function bpw(){},
bpD:function bpD(d,e){this.a=d
this.b=e},
bpE:function bpE(d,e){this.a=d
this.b=e},
bpF:function bpF(d,e){this.a=d
this.b=e},
bpG:function bpG(){},
bpc:function bpc(d,e,f){this.a=d
this.b=e
this.c=f},
bpb:function bpb(d,e,f){this.a=d
this.b=e
this.c=f},
dTH:function dTH(){},
dTI:function dTI(){},
dRG:function dRG(){},
eMo(d,e){var w=null,v=A.rz(w,w,e.i("ns<0>?")),u=e.i("jp<0>"),t=x.N,s=e.i("cu<jp<0>>")
v=new A.aco(d,1e4,v,C.J(u,e.i("amp<0>")),C.J(x.U,u),C.J(t,s),C.ar(u),C.J(t,s),C.ar(u),C.J(x.ot,x.C),C.ar(t),C.ar(t),e.i("aco<0>"))
v.bcl(d,w,w,e)
return v},
ebO(d){return C.ha(d,C.V("[~#\\[\\]>@]",!0,!1,!1,!1),new A.dQf(),null)},
et0(d,e,f){var w,v=C.V("/+$",!0,!1,!1,!1),u=C.a4(e,v,"")
if(u.length===0)u="/"
w=e==="/"?A.ebO(d):A.ebO(d)+"-["+A.ebO(u)+"]"
return f>1?w+"#"+f:w},
ecC(d,e){var w,v,u,t,s,r,q,p,o,n
if(A.e41(d,e))return d
w=x.j
if(w.b(e)){v={}
u=w.b(d)?d:null
v.a=u!=null&&J.am(u)===J.am(e)
t=C.abw(J.am(e),new A.dTL(v,u,e),!0,x.X)
return v.a?d:new I.m4(t,x.fk)}w=x.f
if(w.b(e)){u=w.b(d)?d:null
w=u==null
v=!w
s=v&&J.am(u)===J.am(e)
t=C.J(x.N,x.X)
for(r=J.dr(e),r=r.gT(r);r.t();){q=r.gC(r)
p=C.bl(q.a)
o=w?null:J.r(u,p)
n=A.ecC(o,q.b)
t.n(0,p,n)
if(!v||!J.eT(u,p)||!A.e41(n,o))s=!1}return s?d:new C.my(t,x.bj)}return e},
amp:function amp(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.y=_.x=null
_.z=l
_.Q=m
_.$ti=n},
aco:function aco(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.z=_.y=$
_.Q=null
_.ay=_.ax=_.at=_.as=!1
_.CW=_.ch=0
_.cx=m
_.cy=n
_.db=o
_.$ti=p},
bA9:function bA9(d){this.a=d},
bzT:function bzT(d,e){this.a=d
this.b=e},
bAa:function bAa(d){this.a=d},
bzS:function bzS(d,e){this.a=d
this.b=e},
bAb:function bAb(d){this.a=d},
bA7:function bA7(){},
bA8:function bA8(d){this.a=d},
bAc:function bAc(d){this.a=d},
bA5:function bA5(d){this.a=d},
bzW:function bzW(d){this.a=d},
bzX:function bzX(d){this.a=d},
bzY:function bzY(d){this.a=d},
bzZ:function bzZ(d){this.a=d},
bA_:function bA_(d,e){this.a=d
this.b=e},
bzV:function bzV(d,e){this.a=d
this.b=e},
bA6:function bA6(d){this.a=d},
bzP:function bzP(d){this.a=d},
bzQ:function bzQ(d){this.a=d},
bzR:function bzR(d){this.a=d},
bzU:function bzU(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bA2:function bA2(d,e,f){this.a=d
this.b=e
this.c=f},
bA4:function bA4(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bA3:function bA3(d,e){this.a=d
this.b=e},
bA1:function bA1(d){this.a=d},
bA0:function bA0(d,e){this.a=d
this.b=e},
dQf:function dQf(){},
dTL:function dTL(d,e,f){this.a=d
this.b=e
this.c=f},
ecN(d,e){var w,v,u,t,s
if(d==null?e==null:d===e)return!0
w=x.j
if(w.b(d)&&w.b(e)){w=J.Q(d)
v=J.Q(e)
if(w.gD(d)!==v.gD(e))return!1
for(u=0;u<w.gD(d);++u)if(!A.ecN(w.h(d,u),v.h(e,u)))return!1
return!0}w=x.f
if(w.b(d)&&w.b(e)){w=J.Q(d)
v=J.Q(e)
if(w.gD(d)!==v.gD(e))return!1
for(w=w.gc3(d),w=w.gT(w);w.t();){t=w.gC(w)
s=t.a
if(!v.W(e,s)||!A.ecN(t.b,v.h(e,s)))return!1}return!0}return J.E(d,e)},
ecO(d){var w
if(x.j.b(d))return C.e7(J.bI(d,A.faN(),x.X))
if(x.f.b(d)){w=J.dr(d)
return C.elr(w.e3(w,new A.dUd(),x.X))}return J.aS(d)},
m0:function m0(d){this.a=d},
a1O:function a1O(d,e){this.c=d
this.a=e},
dUd:function dUd(){},
blJ:function blJ(d){this.a=d},
bKf:function bKf(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=0
_.r=!1},
bKj:function bKj(d){this.a=d},
bKo:function bKo(d,e){this.a=d
this.b=e},
bKl:function bKl(d){this.a=d},
bKk:function bKk(d){this.a=d},
bKm:function bKm(){},
bKn:function bKn(d){this.a=d},
bKg:function bKg(d){this.a=d},
bKh:function bKh(d,e){this.a=d
this.b=e},
bKi:function bKi(d){this.a=d},
f63(d){var w
for(w=d.x,w=w.gc3(w),w=w.gT(w);w.t();)w.gC(w)
return C.J(x.N,x.dx)},
fav(d){var w,v,u,t,s,r=C.a([],x.s)
for(w=C.ha(d,C.V("\\[(\\d+)\\]",!0,!1,!1,!1),new A.e3y(),null).split("."),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length!==0){s=C.a4(t,"~","~0")
r.push("/"+C.a4(s,"/","~1"))}}return D.c.hz(r)},
f4u(d,e,f,g,h,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i
if(f.a===0)return
w=x.N
v=C.J(w,w)
for(u=C.e80(d,g,C.a3(d).c),u=new C.Y1(J.af(u.a),u.b);u.t();){t=u.a
t=t.gC(t)
s=J.Q(t)
r=s.h(t,"id")
q=s.h(t,"component")
p=typeof r=="string"
t=!1
if(p){t=typeof q=="string"
o=r
n=q}else{n=null
o=null}if(t)v.n(0,o,C.bl(p?n:q))}w=C.J(w,w)
for(m=0;m<d.length;++m){l=J.r(d[m],"id")
if(typeof l=="string")w.n(0,l,"/components/"+m)}k=new A.dYo(e,f,v,h,w,a0)
for(j=0;j<d.length;++j)k.$2(d[j],"/components/"+j)
for(w=g.length,i=0;i<g.length;g.length===w||(0,C.K)(g),++i)k.$2(g[i],null)},
f4M(d,e,f,g,h,i){var w,v,u,t,s,r,q,p,o,n,m=null
if(J.bB(f))return!0
w=C.ar(x.N)
for(v=d.length,u=0;t=d.length,u<t;d.length===v||(0,C.K)(d),++u){s=J.r(d[u],"id")
if(typeof s=="string")w.E(0,s)}for(u=0;u<d.length;d.length===t||(0,C.K)(d),++u)if(A.es8(d[u],e,f,i,m,m,h,m)!=null)return!1
for(v=C.cc(w,w.r,w.$ti.c),t=v.$ti.c;v.t();){r=v.d
if(r==null)r=t.a(r)
q=i.$1(r)
if(q==null)continue
for(p=J.af(g.$1(r));p.t();){o=p.gC(p)
if(w.k(0,o))continue
n=i.$1(o)
if(n==null)continue
if(A.esA(o,n,r,q,f,m,m,m)!=null)return!1}}return!0},
ecK(d){return"["+J.bI(d,new A.dU7(),x.N).a5(0,", ")+"]"},
es8(d,e,f,g,h,i,a0,a1){var w,v,u,t,s,r,q,p,o,n=null,m="UNALLOWED_PARENT",l=J.Q(d),k=l.h(d,"id"),j=l.h(d,"component")
if(typeof k!="string"||typeof j!="string")return n
l=J.r(f,j)
w=l==null?n:l.b
if(k===a0&&w!=null&&!J.lN(w,"Surface")){v="Component '"+k+"' ("+j+") cannot be placed under parent 'Surface' (Surface). Allowed parents: "+A.ecK(w)+"."
l=C.a([],x.w)
if(i!=null)l.push(new A.lo(i,m,v,a1))
return new A.mf(i,C.fM(l,x.v),v,m,n,a1,n)}for(l=J.af(A.f1c(d,e)),u=h==null,t=i==null;l.t();){s=l.gC(l)
r=s.a
q=g.$1(r)
if(q==null)continue
p=t?n:i+A.fav(s.b)
o=A.esA(k,j,r,q,f,u?n:h.$1(r),p,a1)
if(o instanceof A.mf)return o}return n},
esA(d,e,f,g,h,i,j,k){var w,v,u,t=null,s="UNALLOWED_CHILD",r="UNALLOWED_PARENT",q=J.Q(h),p=q.h(h,e),o=p==null?t:p.a
if(o!=null&&!J.lN(o,g)){w="Container '"+d+"' ("+e+") cannot contain child '"+f+"' ("+g+"). Allowed children: "+A.ecK(o)+"."
q=C.a([],x.w)
if(j!=null)q.push(new A.lo(j,s,w,k))
return new A.mf(j,C.fM(q,x.v),w,s,t,k,t)}q=q.h(h,g)
v=q==null?t:q.b
if(v!=null&&!J.lN(v,e)){u=i==null?j:i
w="Component '"+f+"' ("+g+") cannot be placed under parent '"+d+"' ("+e+"). Allowed parents: "+A.ecK(v)+"."
q=C.a([],x.w)
if(u!=null)q.push(new A.lo(u,r,w,k))
return new A.mf(u,C.fM(q,x.v),w,r,t,k,t)}return t},
f4w(d){var w,v,u,t=null,s=C.ar(x.N)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.K)(d),++v){u=J.r(d[v],"id")
if(typeof u!="string")continue
if(D.r.k(0,u)||!s.E(0,u))throw C.y(A.DB("Duplicate component ID: "+u,t,"INTEGRITY_ERROR",C.a([u],x.s),B.aO,t,t,t))}},
evK(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=null
for(w=C.N(d),v=C.cc(d,d.r,w.c),u=v.$ti.c;v.t();){t=v.d
if(t==null)t=u.a(t)
for(s=J.af(e.$1(t));s.t();){r=s.gC(s)
if(r.a===t)throw C.y(A.DB("Self-reference detected: Component '"+t+"' references itself in field '"+r.b+"'",k,"INTEGRITY_ERROR",C.a([t],x.s),B.aO,k,k,k))}}v=x.N
q=C.ar(v)
p=new A.dZf(50,C.ar(v),q,e,d)
o=C.I(d,w.c)
D.c.em(o)
if(f){for(w=o.length,n=0;n<o.length;o.length===w||(0,C.K)(o),++n){m=o[n]
if(!q.k(0,m))p.$2(m,0)}return q}if(d.k(0,h))p.$2(h,0)
l=C.ct(q,v)
for(w=o.length,n=0;n<o.length;o.length===w||(0,C.K)(o),++n){m=o[n]
if(!q.k(0,m))p.$2(m,0)}return l},
evk(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="INTEGRITY_ERROR"
if(d.a===0)return
w=f.r
if(w==null)w=g
v=f.c
u=!v
if(u&&!d.k(0,w))throw C.y(A.DB("Missing root component: No component has id='"+w+"'",k,j,D.t,B.aO,k,k,k))
if(!f.b){t=C.I(d,C.N(d).c)
D.c.em(t)
s=t.length
r=0
for(;r<t.length;t.length===s||(0,C.K)(t),++r){q=t[r]
for(p=J.af(e.$1(q));p.t();){o=p.gC(p)
n=o.a
if(!d.k(0,n))throw C.y(A.DB("Component '"+q+"' references non-existent component '"+n+"' in field '"+o.b+"'",k,j,C.a([q,n],x.s),B.aO,k,k,k))}}}m=A.evK(d,e,v,k,w)
if(!f.a&&u){u=d.c7(m)
l=C.I(u,C.N(u).c)
D.c.em(l)
if(l.length!==0)throw C.y(A.DB("Component '"+D.c.gN(l)+"' is not reachable from '"+w+"'",k,j,l,B.aO,k,k,k))}A.eYf(d,e,v,1e4,w)},
eYf(d,e,f,g,h){var w,v,u,t=new A.dPv(C.J(x.N,x.S),e,d,g)
if(f)for(w=C.cc(d,d.r,C.N(d).c),v=w.$ti.c;w.t();){u=w.d
t.$1(u==null?v.a(u):u)}else if(d.k(0,h))t.$1(h)},
evl(d){var w=A.f_e(d)
new A.dYr(w).$4$inDataValue(d,null,0,!1)},
f_e(d){var w
A:{w=J.r(d,"version")
break A}if(typeof w!="string")return!1
w=A.b8E(w)
w=w==null?null:w.ac(0,B.bS)>=0
return w===!0},
f1c(d,e){var w=J.r(d,"component")
if(typeof w!="string")return B.ad9
return A.avi(d,e.h(0,w))},
e3y:function e3y(){},
dYo:function dYo(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dYp:function dYp(d){this.a=d},
dYq:function dYq(d){this.a=d},
dU7:function dU7(){},
dZf:function dZf(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dPv:function dPv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dYr:function dYr(d){this.a=d},
edv(d){var w,v=d.gasz(),u=$.eE4()
C.h2(v)
w=u.a.get(v)
if(w==null){w=A.f2g(v)
u.n(0,v,w)
u=w}else u=w
return u},
f2g(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=x.N,g=x.ht,f=C.J(h,g)
for(w=d.a,w=w.gc3(w),w=w.gT(w),v=x.C,u=x.lH;w.t();){t=w.gC(w)
s=C.J(h,u)
for(r=J.dr(t.b),r=r.gT(r);r.t();){q=r.gC(r)
p=q.b
if(A.ebz(p))s.n(0,q.a,p)}if(s.a===0)continue
t=t.a
r=C.ar(h)
for(q=s.$ti.i("q8<1,2>"),p=new C.q8(s,s.r,s.e,q);p.t();){o=p.d
if(o.b instanceof A.x_)r.E(0,o.a)}p=C.ar(h)
for(n=new C.q8(s,s.r,s.e,q);n.t();){o=n.d
if(!(o.b instanceof A.x_))p.E(0,o.a)}n=C.J(h,v)
for(s=new C.q8(s,s.r,s.e,q);s.t();){o=s.d
m=o.b
if(m instanceof A.EO){l=m.a
q=o.a
k=C.ar(h)
for(j=l.gc3(l),j=j.gT(j);j.t();){i=j.gC(j)
if(A.ebz(i.b))k.E(0,i.a)}n.n(0,q,k)}}f.n(0,t,new A.uy(r,p,n))}return C.ko(f,h,g)},
ebz(d){var w,v,u,t,s,r,q=null
A:{w=d instanceof A.wz
v=q
if(w){v=d.a
u=v
u=C.hH(u)}else u=!1
if(u){u=!(w?v:d.a)
break A}t=d instanceof A.EO
s=q
if(t){s=d.a
u=s
u=x.f.b(u)}else u=!1
if(u){r=t?s:d.a
u=J.iS(r.geL(r),A.f4L())
break A}if(d instanceof A.x_){u=!0
break A}u=q}return u},
avi(d,e){return new C.jz(A.f4J(d,e),x.gN)},
f4J(d,e){return function(){var w=d,v=e
var u=0,t=2,s=[],r,q,p,o,n
return function $async$avi(f,g,h){if(g===1){s.push(h)
u=t}for(;;)switch(u){case 0:if(v==null){u=1
break}r=J.dr(w),r=r.gT(r),q=v.a,p=v.b
case 3:if(!r.t()){u=4
break}o=r.gC(r)
n=o.a
if(!q.k(0,n)&&!p.k(0,n)){u=3
break}u=5
return f.we(A.dT5(o.b,n,v))
case 5:u=3
break
case 4:case 1:return 0
case 2:return f.c=s.at(-1),3}}}},
dT5(d,e,f){return new C.jz(A.f0R(d,e,f),x.gN)},
f0R(d,e,f){return function(){var w=d,v=e,u=f
var t=0,s=2,r=[],q,p,o,n,m,l,k,j,i
return function $async$dT5(g,h,a0){if(h===1){r.push(a0)
t=s}for(;;)switch(t){case 0:t=typeof w=="string"?3:4
break
case 3:t=5
return g.b=new A.E8(w,v),1
case 5:t=1
break
case 4:t=x.j.b(w)?6:7
break
case 6:q=J.Q(w),p=v+"[",o=0
case 8:if(!(o<q.gD(w))){t=10
break}t=11
return g.we(A.dT5(q.h(w,o),p+o+"]",u))
case 11:case 9:++o
t=8
break
case 10:t=1
break
case 7:t=x.f.b(w)?12:13
break
case 12:n=J.cL(w,x.N,x.X)
m=n.h(0,"componentId")
if(typeof m=="string"){q=typeof n.h(0,"path")=="string"
l=m}else{l=null
q=!1}t=q?14:15
break
case 14:t=16
return g.b=new A.E8(l,v+".componentId"),1
case 16:t=1
break
case 15:k=u.c.h(0,D.c.gN(D.c.gN(v.split("[")).split(".")))
t=k!=null&&!D.b.k(v,".")?17:18
break
case 17:q=n.gc3(n),q=q.gT(q),p=v+"."
case 19:if(!q.t()){t=20
break}j=q.gC(q)
i=j.a
t=k.k(0,i)?21:22
break
case 21:t=23
return g.we(A.dT5(j.b,p+i,u))
case 23:case 22:t=19
break
case 20:case 18:case 13:case 1:return 0
case 2:return g.c=r.at(-1),3}}}},
uy:function uy(d,e,f){this.a=d
this.b=e
this.c=f},
E8:function E8(d,e){this.a=d
this.b=e},
e3J(d,e,f,g){var w,v,u,t,s,r,q,p="$defs",o=J.r(d,p),n=x.f
if(n.b(o)){w=x.N
v=x.X
u=C.c8(e,w,v)
t=C.J(w,v)
s=J.r(e,p)
if(n.b(s))t.v(0,J.cL(s,w,v))
t.v(0,J.cL(o,w,v))
u.n(0,p,t)
r=u}else r=e
n=x.N
w=x.X
v=C.J(n,w)
q=x.G.a(new A.cKe(r,f,g,v,C.J(n,n)).a6o(d,new A.Tw(r,"catalog")))
if(v.a===0)return q
u=C.c8(q,n,w)
w=C.J(n,w)
n=x.b.a(J.r(q,p))
if(n!=null)w.v(0,n)
w.v(0,v)
u.n(0,p,w)
return u},
b7r(d,e,f){var w,v,u,t,s,r,q,p,o,n=null,m=f==null?C.ar(x.N):f
if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.b7r(v.gC(v),e,m))
return w}w=x.f
if(!w.b(d))return d
v=x.N
u=x.X
t=J.cL(d,v,u)
s=t.h(0,"$ref")
if(typeof s=="string"&&D.b.R(s,"#/")){r=D.b.R(s,"#/$defs/")
if(r&&B.I1.k(0,D.c.gN(D.b.aw(s,8).split("/"))))return t
if(m.k(0,s))return t
q=A.a5k(e,D.b.aw(s,1))
if(!w.b(q)){if(r)return t
throw C.y(A.l2("Unresolvable schema reference: '"+s+"'",n,n,"CATALOG_ERROR",n,n))}r=J.cL(q,v,u)
p=C.ct(m,v)
p.E(0,s)
o=A.b7r(r,e,p)
if(!w.b(o))return t
w=C.c8(J.cL(o,v,u),v,u)
for(v=t.gc3(t),v=v.gT(v);v.t();){u=v.gC(v)
r=u.a
if(r!=="$ref")w.n(0,r,A.b7r(u.b,e,m))}return w}w=C.J(v,u)
for(v=t.gc3(t),v=v.gT(v);v.t();){u=v.gC(v)
w.n(0,u.a,A.b7r(u.b,e,m))}return w},
a5k(d,e){var w,v,u,t,s,r,q,p,o=null
if(e.length===0)return d
if(!D.b.R(e,"/"))return o
for(w=C.bV(C.a(e.split("/"),x.s),1,o,x.N),v=w.$ti,w=new C.b9(w,w.gD(0),v.i("b9<at.E>")),u=x.j,t=x.f,v=v.i("at.E"),s=d;w.t();){r=w.d
if(r==null)r=v.a(r)
r=C.a4(r,"~1","/")
q=C.a4(r,"~0","~")
if(t.b(s)){r=J.df(s)
if(!r.W(s,q))return o
s=r.h(s,q)}else if(u.b(s)){p=C.ba(q,o)
if(p==null||p<0||p>=J.am(s))return o
s=J.r(s,p)}else return o}return s},
Tw:function Tw(d,e){this.a=d
this.b=e},
cKe:function cKe(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
epa(d,e,f){return new A.a1x(d,!1,!1,e,f)},
a1x:function a1x(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=h},
eMK(d,e,f,g,h,i){var w=g==null,v=(w?d.f:g).ac(0,B.bS),u=(w?d.f:g).ac(0,B.bS),t=A.b7a(u>=0?B.tE:B.bS)
u=t
t=A.b7a(w?d.f:g)
w=t
return new A.Zv(d,w,f,v>=0,u,h.i("@<0>").cA(i).i("Zv<1,2>"))},
eMP(d,e,f){var w,v,u,t,s,r,q
for(w=J.df(d),v=0;v<4;++v){u=B.cmG[v]
t=u.a
s=null
r=u.b
s=r
q=t
if(!e.k(0,s)&&w.W(d,q)&&w.W(d,s)){u=C.n(q)
A.BZ("/"+u,"invalid_value","Component '"+C.n(f)+"' cannot specify both '"+u+"' and legacy '"+C.n(s)+"'.")}}},
eMM(d,e,f){var w,v,u,t
for(w=J.dr(d),w=w.gT(w);w.t();){v=w.gC(w)
u=v.a
if(u!=="@metadata")t=u==="metadata"&&!e.k(0,"metadata")
else t=!0
if(t)continue
v=v.b
u=C.a4(u,"~","~0")
A.e8U(v,f,"/"+C.a4(u,"/","~1"))}},
eMU(d,e,f){var w,v,u,t=null,s="extensions",r=x.f,q=r.b(d),p=!1
if(q){w=J.Q(d)
v=w.h(d,s)
if(v==null)w=w.W(d,s)
else w=!0
if(w)r=r.b(v)
else r=p}else{r=p
v=t}if(r){r=q?v:J.r(d,s)
for(r=J.af(J.ie(x.F.a(r)));r.t();){u=r.gC(r)
if(typeof u!="string"||!A.xL(u,!1))throw C.y(A.cT("Component '"+C.n(f)+"' has a metadata extension key '"+C.n(u)+"' that is not a valid UAX #31 identifier",t,"VALIDATION_FAILED",B.aO,t,"/"+e+"/extensions/"+A.aFy(C.n(u)),t))}}},
BZ(d,e,f){var w=null
return C.ay(A.cT(f,w,"VALIDATION_FAILED",C.a([A.NO(e,f,d,w)],x.w),w,d,w))},
e8U(d,e,f){var w,v,u,t,s,r,q
if(x.j.b(d)){for(w=J.Q(d),v=f+"/",u=0;u<w.gD(d);++u)A.e8U(w.h(d,u),e,v+u)
return}if(!x.f.b(d))return
w=J.Q(d)
t=w.h(d,"@call")
if(typeof t=="string")A.eMN(d,t,e,f)
for(w=w.gc3(d),w=w.gT(w),v=f+"/";w.t();){s=w.gC(w)
r=s.a
if(typeof r=="string"){r=C.a4(r,"~","~0")
q=v+C.a4(r,"/","~1")}else q=f
A.e8U(s.b,e,q)}},
eMN(d,e,f,g){var w,v,u=null,t="VALIDATION_FAILED",s="Function call '"+e,r=f==null?s+"'":s+"' in component '"+C.n(f)+"'"
s=J.Q(d)
w=s.h(d,"args")
if(w!=null&&!x.f.b(w))throw C.y(A.cT(r+" has non-object 'args'.",u,t,B.aO,u,A.Zw(g,"/args"),u))
if(D.b.R(e,"@")){A.eMO(d,e,w,r,g)
return}if(!A.xL(e,!1))throw C.y(A.cT(r+" does not name a valid UAX #31 identifier.",u,t,B.aO,u,A.Zw(g,""),u))
v=s.h(d,"catalogId")
if(v!=null&&typeof v!="string")throw C.y(A.cT(r+" has a non-string 'catalogId'.",u,t,B.aO,u,A.Zw(g,"/catalogId"),u))
if(x.f.b(w))A.eML(w,r,g)},
eML(d,e,f){var w,v
for(w=J.af(J.ie(d));w.t();){v=w.gC(w)
if(typeof v!="string"||!A.xL(v,!1))throw C.y(A.cT(e+" has argument '"+C.n(v)+"', which is not a valid UAX #31 identifier.",null,"VALIDATION_FAILED",B.aO,null,A.Zw(f,"/args/"+A.aFy(C.n(v))),null))}},
eMO(d,e,f,g,h){var w,v,u=null,t="VALIDATION_FAILED"
if(e!=="@index")throw C.y(A.cT(g+y.u,u,t,B.aO,u,A.Zw(h,""),u))
if(J.eT(d,"catalogId"))throw C.y(A.cT(g+y.N,u,t,B.aO,u,A.Zw(h,"/catalogId"),u))
if(!x.f.b(f))return
for(w=J.af(J.ie(f));w.t();){v=w.gC(w)
if(!J.E(v,"offset"))throw C.y(A.cT(g+" has unknown argument '"+C.n(v)+"'; '@index' takes only 'offset'.",u,t,B.aO,u,A.Zw(h,"/args/"+A.aFy(C.n(v))),u))}},
Zw(d,e){return d.length===0?null:d+e},
eMS(d,e){var w,v,u=A.epb(d),t=e+new C.ab(u,new A.bBX(),C.N(u).i("ab<b7.E,c>")).hz(0)
if(A.aLy(d)===B.JE){u=$.eAz()
w=C.bh(J.r(d,"details"))
v=u.bq(w==null?"":w)
if(v!=null){u=v.b[1]
u.toString
u=C.a4(u,"~","~0")
return t+"/"+C.a4(u,"/","~1")}}return t.length===0?"/":t},
elH(d,e){var w,v,u,t,s,r,q=C.a([],x.d)
for(w=J.d0(d),v=w.gT(d);v.t();){u=v.gC(v)
t=A.aLy(u)
if(!(t===B.JG||t===B.JF||t===B.VU))q.push(u)}for(w=w.gT(d);w.t();){v=w.gC(w)
u=A.aLy(v)
if(u===B.JG||u===B.JF||u===B.VU)q.push(v)}w=C.a([],x.w)
for(v=q.length,s=0;s<q.length;q.length===v||(0,C.K)(q),++s){r=q[s]
u=A.eMS(r,e)
t=A.aLy(r)===B.JE?"missing_field":"invalid_value"
w.push(new A.lo(u,t,A.aLz(r),null))}return w},
elI(d,e,f){var w,v,u,t,s,r,q,p=J.Q(d)
if(p.gae(d))return
w=A.elH(d,f)
v=x.N
u=C.ar(v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,C.K)(w),++s){r=w[s].a
if(r!=="/"&&r!==f)u.E(0,r)}if(u.a===1)q=u.gde(0)
else q=f.length===0?"/":f
throw C.y(A.cT(e+": "+p.e3(d,new A.bC_(),v).a5(0,"; "),null,"VALIDATION_FAILED",w,null,q,null))},
aFy(d){var w=C.a4(d,"~","~0")
return C.a4(w,"/","~1")},
eMR(d){var w=x.N,v=C.ar(w),u=J.r(d,"$defs")
A:{if(x.f.b(u)){w=J.cL(u,w,x.X)
break A}w=B.mJ
break A}new A.bBW(C.ar(x.X),v,w).$1(d)
return v},
eMX(d,e,f){var w,v,u,t,s=x.N,r=C.ar(s)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.K)(e),++v){u=e[v]
if(!f.W(0,u))r.E(0,u)}t=J.r(d,"$defs")
A:{if(x.f.b(t)){w=x.X
w=C.c8(J.cL(t,s,w),s,w)
break A}w=C.J(s,x.X)
break A}r=new A.bC0(C.ar(s),w,r).$1(d)
r.toString
x.G.a(r)
if(w.a===0)return r
s=C.c8(r,s,x.X)
s.n(0,"$defs",w)
return s},
eMQ(d){var w,v,u,t="unevaluatedProperties"
if(!J.E(J.r(d,"type"),"object"))return d
w=C.c8(d,x.N,x.X)
v=w.H(0,"additionalProperties")
u=w.h(0,t)
if(u==null)u=v
w.n(0,t,u==null?!1:u)
return w},
eMW(d,e){var w,v,u,t,s,r
if(!x.f.b(d))return null
w=J.Q(d)
v=w.h(d,"oneOf")
if(!x.j.b(v))return null
u=x.N
t=x.X
t=C.c8(w.mN(d,u,t),u,t)
u=[]
for(w=J.af(v);w.t();){s=w.gC(w)
r=A.eMT(s,e)
r=A.eMV(r==null?s:r)
u.push(r==null?s:r)}t.n(0,"oneOf",u)
return t},
eMV(d){var w,v,u,t="properties",s=x.f
if(!s.b(d))return null
w=J.Q(d)
v=w.h(d,t)
if(!s.b(v)||!s.b(J.r(v,"args")))return null
s=x.N
u=x.X
w=C.c8(w.mN(d,s,u),s,u)
u=C.c8(J.cL(v,s,u),s,u)
u.n(0,"args",C.a7(["type","object"],s,s))
w.n(0,t,u)
return w},
eMT(d,e){var w
if(!x.f.b(d)||J.am(d)!==1)return null
w=J.r(d,"$ref")
if(typeof w!="string"||!D.b.R(w,"#/"))return null
return A.a5k(e,D.b.aw(w,1))},
aFx(d){var w,v,u,t,s,r="pattern"
A:{if(x.f.b(d)){w=C.J(x.N,x.X)
for(v=J.df(d),u=v.gc3(d),u=u.gT(u);u.t();){t=u.gC(u)
s=t.a
if(!(J.E(s,r)&&J.E(t.b,"^[\\p{XID_Start}_][\\p{XID_Continue}]*$")))w.n(0,C.n(s),A.aFx(t.b))}if(J.E(v.h(d,"format"),"uri")&&!v.W(d,r))w.n(0,r,"^[A-Za-z][A-Za-z0-9+.-]*:\\S*$")
break A}if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.aFx(v.gC(v)))
break A}w=d
break A}return w},
bBY(d){var w,v,u
A:{if(x.f.b(d)){w=C.J(x.N,x.X)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
w.n(0,C.n(u.a),A.bBY(u.b))}break A}if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(A.bBY(v.gC(v)))
break A}w=d
break A}return w},
Zv:function Zv(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.x=_.w=_.r=null
_.y=$
_.$ti=i},
bBV:function bBV(){},
bBX:function bBX(){},
bC_:function bC_(){},
bBW:function bBW(d,e,f){this.a=d
this.b=e
this.c=f},
bC0:function bC0(d,e,f){this.a=d
this.b=e
this.c=f},
bBZ:function bBZ(d){this.a=d},
a65:function a65(d,e){this.c=d
this.a=e},
aM3:function aM3(){var _=this
_.e=_.d=$
_.c=_.a=null},
c2I:function c2I(d){this.a=d},
aZx:function aZx(d,e){this.c=d
this.a=e},
b3P:function b3P(){},
f2I(d){var w
switch(d){case"start":w=D.n
break
case"center":w=D.i
break
case"end":w=D.dg
break
default:w=D.as
break}return w},
ew2(d,e){var w=J.Q(e),v=A.OD(w.h(e,"justify"))
v=A.eJ1(B.cgb,x.b7).h(0,v)
if(v==null)v=D.d
return new A.aks(d,v,A.f2I(A.OD(w.h(e,"align"))),A.eHh(e,"children"),null)},
f0w(d,e){var w
A:{if("Icon"===d||"Button"===d||"CheckBox"===d){w=!0
break A}if("Image"===d){w=B.dQU.k(0,A.OD(J.r(e,"variant")))
break A}w=!1
break A}return w},
f1I(d){var w,v,u
if(d.f!==B.o2)return B.dAc
w=d.r.cw()
v=A.eHg(J.r(w,"weight"))
if(v==null)v=0
u=v>0?Math.max(1,D.k.a6(Math.min(v,1e4)*100)):0
return new C.W(u,A.f0w(d.c,w))},
aks:function aks(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aRH:function aRH(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.c=_.a=null},
cih:function cih(d){this.a=d},
cij:function cij(){},
cii:function cii(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cik:function cik(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
b44:function b44(){},
fcS(d,e,f){var w,v,u,t,s,r,q=A.f0e(C.ha(A.eZd(d),$.eD5(),new A.e4G(),null),e)
for(w=$.eCD(),v=0;v<6;++v){u={}
t=w[v]
u.a=null
s=t.a
u.a=t.b
r=s
q=C.ha(q,r,new A.e4H(u),null)}return A.f1J(q,f)},
f0e(d,e){var w,v,u,t,s,r,q,p,o=C.a(d.split("\n"),x.s)
for(w=0;w<o.length;++w){v=o[w]
u=$.eDs()
t=C.h0(v,u,"",0)
s=$.eCx().bq(t)
if(s instanceof C.U9){v=s.b
r=A.f2n(D.b.aw(t,v.index+v[0].length))
q=v[1].length
t=e?C.fi(57360+q)+r+C.fi(57360):r}else if(e){v=$.eD4()
t=C.e4R(t,v,new A.dSI(),0)}o[w]=t}if(!e)return D.c.a5(o,"\n")
p=D.c.kc(o,new A.dSJ())
if(p<0)return""
return D.c.a5(D.c.e0(o,p,D.c.aWR(o,new A.dSK())+1),"\n")},
f2n(d){var w,v=D.b.G6(d),u=v.length,t=u
for(;;){if(!(t>0&&v.charCodeAt(t-1)===35))break;--t}if(t===u)return D.b.p(v)
if(t===0)return""
w=v.charCodeAt(t-1)
return w===32||w===9?D.b.p(D.b.Z(v,0,t)):D.b.p(v)},
f1J(d,e){var w,v,u,t,s,r,q,p,o,n,m=null,l={},k=C.a([],x.mH),j=new C.eB("")
l.a=l.b=l.c=0
l.d=!1
l.e=0
w=new A.dTJ(j,k,new A.dTK(l,e))
for(v=d.length,u=0;u<v;++u){t=d.charCodeAt(u)
if(t===57344&&u+1<v){++u
s=C.fi(d.charCodeAt(u)-256)
j.a+=s}else if(t>=57377&&t<=57470){s=C.fi(t-57344)
j.a+=s}else if(t>=57360&&t<=57366){w.$0()
l.e=t-57360}else if(t===57352){w.$0()
k.push(B.dZP)}else{s=t===57346
if(s||t===57347){w.$0()
r=l.c
l.c=r+(s?1:-1)}else{s=t===57348
if(s||t===57349){w.$0()
r=l.b
l.b=r+(s?1:-1)}else{s=t===57350
if(s||t===57351){w.$0()
r=l.a
l.a=r+(s?1:-1)}else if(t===57345){w.$0()
l.d=!l.d}else{s=C.fi(t)
j.a+=s}}}}}w.$0()
v=k.length
q=v===1
p=m
o=!1
s=!1
if(q){n=k[0]
if(n.a==null){o=n.w==null
if(o){p=n.b
s=p
s=typeof s=="string"}}}else n=m
if(s){if(o)d=p
else{p=(q?n:k[0]).b
d=p}return C.bD(m,m,m,m,m,m,m,m,m,m,d==null?C.bl(d):d)}return v===0?B.dZS:C.bD(k,m,m,m,m,m,m,m,m,m,m)},
b6q(d,e){return new C.W(C.fi(d),C.fi(e))},
f_2(d){return C.ha(d,$.eDr(),new A.dRr(),null)},
eZd(d){return C.ha(d,$.eDc(),new A.dQg(),null)},
e4G:function e4G(){},
e4H:function e4H(d){this.a=d},
dSI:function dSI(){},
dSJ:function dSJ(){},
dSK:function dSK(){},
dTK:function dTK(d,e){this.a=d
this.b=e},
dTJ:function dTJ(d,e,f){this.a=d
this.b=e
this.c=f},
dRr:function dRr(){},
dQg:function dQg(){},
f3v(d,e,f,g){var w,v,u,t,s=null,r=J.Q(f),q=A.OD(r.h(f,"text"))
if(q==null)q=""
w=new A.dWt(C.aw(d).ok)
v=new A.dWs()
u=w.$1(A.OD(r.h(f,"variant")))
r=u==null
if(r)d.a0(x.bI)
t=A.fcS(q,r,new A.dWr(v,w))
if(t.c==null){r=t.b
r.toString
v=C.d(r,s,s,s,s,s,v.$1(u),s,s,s)
r=v}else r=C.eQ(t,s,s,s,v.$1(u),s)
return r},
dWt:function dWt(d){this.a=d},
dWs:function dWs(){},
dWr:function dWr(d,e){this.a=d
this.b=e},
WX:function WX(d,e,f){this.f=d
this.b=e
this.a=f},
acm:function acm(d){this.a=d},
k5:function k5(d,e,f,g,h){var _=this
_.f=d
_.a=e
_.b=f
_.c=g
_.d=h},
awl:function awl(d,e){this.a=d
this.b=e},
ejm(d){var w=d.a0(x.oP)
return w==null?null:w.f},
a9J:function a9J(d,e,f){this.f=d
this.b=e
this.a=f},
e8M(d,e,f){return new A.Qs(d,f,e,new A.acm(d.a))},
ev5(d,e,f){A.ejm(d)
return null},
eXN(d,e,f){if(e.f===B.o2)return A.e8M(e,null,f)
A.ev5(d,e,f)
return null},
fcv(d,e,f){return null},
eXP(d,e){var w,v,u,t=null,s=e.r.cw(),r=d.a0(x.lY),q=A.etY(e,s,r==null?t:r.f),p=A.ecv(e,q,"label"),o=A.ecv(e,q,"description"),n=A.ecv(e,q,"live")
A:{if("polite"===n||"assertive"===n){r=!0
break A}r=t
break A}w=A.f18(e,q,"hidden")
v=p!=null||o!=null||r!=null||w
u=w?!0:t
return new C.eM(w,C.b5(t,t,t,new C.hR(new A.WX(new A.dOR(e),new A.aj9(e,s,t),t),new A.JR(e.e)),v,t,t,t,t,!1,t,!1,t,t,t,u,o,t,t,t,t,t,t,t,p,t,t,r,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,D.S,t),t)},
f_o(d,e){var w,v,u
if(e==null){w=d.y
v=w==null?null:w.a}else v=e
if(v!=null){u=v.x
w=A.ede(u,"1.0")
return w>=0}return!1},
etY(d,e,f){var w=J.Q(e),v=w.h(e,"@accessibility")
if(v instanceof A.m0)v=v.a
if(v!=null)return v
if(A.f_o(d,f))return null
w=w.h(e,"accessibility")
return w instanceof A.m0?w.a:w},
eu1(d,e){var w=e instanceof A.m0?e.a:e,v=d.y
if(x.f.b(w)&&v!=null)return v.c.SX(w,0)
return w},
ecv(d,e,f){var w
if(!x.f.b(e))return null
w=A.OD(A.eu1(d,J.r(e,f)))
return w==null||w.length===0?null:w},
f18(d,e,f){var w
if(!x.f.b(e))return!1
w=A.eHf(A.eu1(d,J.r(e,f)))
return w===!0},
Qs:function Qs(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aV3:function aV3(d){var _=this
_.d=$
_.e=d
_.c=_.a=null},
cwn:function cwn(d){this.a=d},
cwm:function cwm(d){this.a=d},
dOR:function dOR(d){this.a=d},
aj9:function aj9(d,e,f){this.c=d
this.d=e
this.a=f},
aOF:function aOF(){this.c=this.a=this.d=null},
c8W:function c8W(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
c8V:function c8V(d){this.a=d},
b3W:function b3W(){},
b4i:function b4i(){},
e13(d,e,f){var w,v={}
v.a=!1
w=d.ln(0,new A.e14(v,e,f))
v.a=!0
return w},
e14:function e14(d,e,f){this.a=d
this.b=e
this.c=f},
RD:function RD(){},
bQa:function bQa(d){this.a=d},
bQ9:function bQ9(){},
bQb:function bQb(){},
agc:function agc(d,e,f){this.f=d
this.b=e
this.a=f},
eHR(d,e){return new A.pY(d,e)},
eiE(d){var w,v,u,t,s,r,q=null,p=$.ezr().bq(d)
if(p==null)throw C.y(C.eN(d+" is not a valid format",q,q))
w=p.b
v=w[1]
u=w[2]
if(u==null)u=""
t=w[3]
w=C.n(v)+u
s=A.eTs(w,q)
if(s==null)C.ay(C.eN("Could not parse BigInt",w,q))
r=t==null?0:-C.eS(t,q,q)
return new A.pY(s,r+u.length)},
e7g(d,e){var w,v=d.b,u=e.b
A:{if(v>u){w=new C.W(d,new A.pY(e.a.aY(0,$.e5R().aYd(v-u)),v))
break A}if(v<u){w=new C.W(new A.pY(d.a.aY(0,$.e5R().aYd(u-v)),u),e)
break A}w=new C.W(d,e)
break A}return w},
pY:function pY(d,e){var _=this
_.a=d
_.b=e
_.d=_.c=$},
bic:function bic(d){this.a=d},
ej7(d){return d.charCodeAt(0)>=48&&d.charCodeAt(0)<=57},
e7y(d){var w
if(!(d.charCodeAt(0)>=65&&d.charCodeAt(0)<=90))w=d.charCodeAt(0)>=97&&d.charCodeAt(0)<=122
else w=!0
return w},
eIN(d,e){if(d.charCodeAt(0)<128){if(A.e7y(d)||d==="-"){$.OY=B.Iw
return!0}if(A.ej7(d)){$.OY=B.TZ
return!0}return!1}$.OY=B.Iw
return!0},
eIO(d,e){if(d.charCodeAt(0)<128){if(A.e7y(d)){$.OY=B.Iw
return!0}if(A.ej7(d)){$.OY=B.TZ
return!0}$.OY=B.avj
return!1}$.OY=B.Iw
return!0},
ej8(d,e){var w,v,u=$.ij,t=d.length,s=u
for(;;){if(s<t){s=d[s]
w=!0
if(s.charCodeAt(0)<128){if(!A.e7y(s))v=s.charCodeAt(0)>=48&&s.charCodeAt(0)<=57
else v=!0
if(!v)s=C.dg("!#$%&'*+-/=?^_`{|}~",s,0)
else s=w}else s=w}else s=!1
if(!s)break
s=$.ij+1
$.ij=s}return $.ij>u},
eja(d,e){var w,v,u=$.ij
if(!A.eIO(d[u],!0))return!1
w=$.ij=$.ij+1
v=d.length
for(;;){if(!(w<v&&A.eIN(d[w],!0)))break
w=$.ij+1
$.ij=w}w=$.ij
if(w===v&&w-u===1)return!1
return w-u<64&&d[w-1]!=="-"},
eIP(d,e,f){var w,v
if(!A.eja(d,!0))return!1
w=$.ij
v=d.length
if(w<v&&d[w]==="."){do{++w
$.ij=w
if(w===v)return!1
if(!A.eja(d,!0))return!1
w=$.ij}while(w<v&&d[w]===".")}else return!1
if($.OY===B.TZ)return!1
return!0},
eIR(d,e){var w,v,u,t=$.ij=$.ij+1
for(w=d.length,v=!1;t<w;){u=d[t]
if(u==="\\")v=!v
else if(!v){if(u==='"')break}else v=!1;++t
$.ij=t}if(t>=w||d[t]!=='"')return!1
$.ij=t+1
return!0},
ej9(d){var w,v,u,t,s,r=d.length,q=0
for(;;){w=$.ij
if(!(w<r&&q<4))break
v=w
u=0
for(;;){t=v<r
if(t){s=d[v]
s=s.charCodeAt(0)>=48&&s.charCodeAt(0)<=57}else s=!1
if(!s)break
u=u*10+(d[v].charCodeAt(0)-48);++v
$.ij=v}if(v===w||v-w>3||u>255)return!1;++q
if(q<4&&t&&d[v]===".")$.ij=v+1}return q===4},
eIQ(d){var w,v,u,t,s,r,q,p
for(w=d.length,v=!1,u=0;t=$.ij,t<w;){s=t
for(;;){if(s<w){r=d[s].charCodeAt(0)
q=!0
if(!(r>=65&&r<=70))if(!(r>=97&&r<=102))q=r>=48&&r<=57}else q=!1
if(!q)break;++s
$.ij=s}if(s>=w)break
if(s>t&&u>2&&d[s]==="."){$.ij=t
if(!A.ej9(d))return!1
return v?u<6:u===6}if(s-t>4)return!1
if(d[s]!==":")break
t=s
for(;;){if(!(t<w&&d[t]===":"))break;++t
$.ij=t}p=t-s
if(p>2)return!1
if(p===2){if(v)return!1
u+=2
v=!0}else ++u}if(u<2)return!1
return v?u<7:u===7},
e7z(d,e,f){var w,v,u,t
$.ij=0
w=d.length
if(w===0||w>=255)return!1
if(d[0]==='"'){if(!A.eIR(d,!0)||$.ij>=w)return!1}else{if(!A.ej8(d,!0)||$.ij>=w)return!1
while(v=$.ij,d[v]==="."){++v
$.ij=v
if(v>=w)return!1
if(!A.ej8(d,!0))return!1
if($.ij>=w)return!1}}v=$.ij
u=v+1
t=!0
if(u<w)if(v<=64){$.ij=u
v=d[v]!=="@"}else{u=v
v=t}else{u=v
v=t}if(v)return!1
if(d[u]!=="["){if(!A.eIP(d,!1,!0))return!1
return $.ij===w}v=$.ij=u+1
if(v+8>=w)return!1
if(D.b.k(D.b.aw(d,v-1).toLowerCase(),"ipv6:")){$.ij=v+5
if(!A.eIQ(d))return!1}else if(!A.ej9(d))return!1
v=$.ij
if(v<w){u=$.ij=v+1
v=d[v]!=="]"}else{u=v
v=!0}if(v)return!1
return u===w},
ag7:function ag7(d,e){this.a=d
this.b=e},
P1:function P1(d,e){this.a=d
this.b=e},
aKO:function aKO(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aEX:function aEX(d,e,f){this.c=d
this.e=e
this.a=f},
eHq(d){var w,v,u,t,s,r,q,p,o=null,n=x.f
if(!n.b(d))return o
w=C.a([],x.oW)
v=J.Q(d)
u=v.h(d,"falas")
if(x.j.b(u))for(t=J.af(u);t.t();){s=t.gC(t)
if(n.b(s)){r=J.r(s,"texto")
r=D.b.p(C.n(r==null?"":r)).length!==0}else r=!1
if(r){r=J.Q(s)
q=r.h(s,"quem")
q=C.n(q==null?"professor":q)
p=C.n(r.h(s,"texto"))
r=C.c7(r.h(s,"em"))
r=r==null?o:D.k.ab(r)
w.push(new F.l7(q,p,r==null?0:r))}}if(w.length===0)return o
n=v.h(d,"id")
n=C.n(n==null?"":n)
t=v.h(d,"titulo")
t=C.n(t==null?"Conversa com o Professor":t)
v=C.c7(v.h(d,"atualizadaEm"))
v=v==null?o:D.k.ab(v)
return new A.tc(n,t,w,v==null?0:v)},
f8R(d,e){var w=e.length===0?"":", "+e
if(d===404)return"A fun\xe7\xe3o do Professor ao vivo ainda n\xe3o est\xe1 publicada no servidor. Tente de novo mais tarde."
if(d===403)return"O Professor ao vivo \xe9 um recurso Premium."
if(d===429)return"Voc\xea atingiu o limite de conversas de hoje. Tente de novo amanh\xe3."
if(d===401)return"Sua sess\xe3o n\xe3o foi autorizada para o Professor ao vivo. Saia e entre de novo na sua conta."
if(d===503)return"A cota do Professor ainda n\xe3o est\xe1 ativa no servidor. Tente de novo mais tarde. (503"+w+")"
if(d===502)return"O servi\xe7o de voz recusou a sess\xe3o agora. Tente de novo em instantes. (502"+w+")"
if(d===500)return"O servidor do Professor est\xe1 sem configura\xe7\xe3o completa. Tente de novo mais tarde. (500"+w+")"
return"N\xe3o foi poss\xedvel autorizar a sess\xe3o ao vivo agora. Tente de novo em instantes. ("+d+")"},
e2u(){var w=0,v=C.m(x.in),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$e2u=C.i(function(d,a0){if(d===1){s.push(a0)
w=t}for(;;)switch(w){case 0:f=$.b3().b
f===$&&C.e()
r=f
q=r.gaP().e.a
if(q==null)throw C.y(B.dze)
t=4
f=r.ax
f===$&&C.e()
j=x.N
i=C.a7(["Authorization","Bearer "+q.c],j,j)
w=7
return C.b(f.kx("me-explique-token",C.a7(["acao","token"],j,j),i).aB(0,D.ln),$async$e2u)
case 7:p=a0
o=F.eoQ(p.a)
if(!A.fcN(o.c))throw C.y(B.dzf)
u=o
w=1
break
t=2
w=6
break
case 4:t=3
e=s.pop()
f=C.a2(e)
if(f instanceof C.wo){n=f
m=C.ak(e)
l=n.b
if(x.f.b(l)){f=J.r(l,"codigo")
g=C.n(f==null?"":f)}else g=""
k=g
throw C.y(F.bFf(A.f8R(n.a,k)))}else throw e
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$e2u,v)},
eRw(d,e,f,g){return new A.M_(g,f,e,d,null)},
tc:function tc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
M_:function M_(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.y=g
_.a=h},
aqC:function aqC(d,e,f,g,h,i,j,k){var _=this
_.d=$
_.e=d
_.r=_.f=null
_.w=!0
_.z=_.y=_.x=!1
_.at=_.as=_.Q=null
_.ax=e
_.ay=f
_.ch=g
_.CW=h
_.cx=i
_.cy=null
_.db=j
_.dx=null
_.dy=!1
_.fr=k
_.fx="5\xba"
_.fy="Todos s\xe3o iguais perante a lei, sem distin\xe7\xe3o de qualquer natureza, garantindo-se aos brasileiros e aos estrangeiros residentes no Pa\xeds a inviolabilidade do direito \xe0 vida, \xe0 liberdade, \xe0 igualdade, \xe0 seguran\xe7a e \xe0 propriedade..."
_.go=null
_.k2=_.k1=_.id=!1
_.ok=_.k4=_.k3=1
_.p2=_.p1=null
_.p3=!1
_.c=_.a=null},
dBC:function dBC(d){this.a=d},
dBh:function dBh(d,e,f){this.a=d
this.b=e
this.c=f},
dAF:function dAF(){},
dAG:function dAG(d,e){this.a=d
this.b=e},
dBc:function dBc(){},
dBd:function dBd(d){this.a=d},
dBe:function dBe(){},
dBf:function dBf(){},
dBb:function dBb(d){this.a=d},
dA4:function dA4(d,e){this.a=d
this.b=e},
dAO:function dAO(d,e){this.a=d
this.b=e},
dAN:function dAN(d){this.a=d},
dAP:function dAP(){},
dB9:function dB9(d,e){this.a=d
this.b=e},
dBa:function dBa(d,e){this.a=d
this.b=e},
dB8:function dB8(d,e){this.a=d
this.b=e},
dB7:function dB7(d,e,f){this.a=d
this.b=e
this.c=f},
dAa:function dAa(){},
dA9:function dA9(d){this.a=d},
dA8:function dA8(d){this.a=d},
dAW:function dAW(d){this.a=d},
dAJ:function dAJ(d){this.a=d},
dAj:function dAj(d,e){this.a=d
this.b=e},
dAL:function dAL(d,e){this.a=d
this.b=e},
dAM:function dAM(d){this.a=d},
dAb:function dAb(){},
dAc:function dAc(d){this.a=d},
dAd:function dAd(d){this.a=d},
dAe:function dAe(d,e){this.a=d
this.b=e},
dAf:function dAf(d,e){this.a=d
this.b=e},
dBx:function dBx(d,e){this.a=d
this.b=e},
dBy:function dBy(d){this.a=d},
dAK:function dAK(d){this.a=d},
dBg:function dBg(d){this.a=d},
dAZ:function dAZ(d,e){this.a=d
this.b=e},
dB_:function dB_(d,e){this.a=d
this.b=e},
dB0:function dB0(d){this.a=d},
dB2:function dB2(d){this.a=d},
dAX:function dAX(d,e){this.a=d
this.b=e},
dB3:function dB3(d){this.a=d},
dB1:function dB1(d){this.a=d},
dAY:function dAY(d,e){this.a=d
this.b=e},
dB4:function dB4(d){this.a=d},
dB5:function dB5(d,e,f){this.a=d
this.b=e
this.c=f},
dB6:function dB6(d){this.a=d},
dAV:function dAV(d){this.a=d},
dAg:function dAg(d){this.a=d},
dAh:function dAh(d,e){this.a=d
this.b=e},
dA7:function dA7(d){this.a=d},
dA5:function dA5(d,e){this.a=d
this.b=e},
dA6:function dA6(d){this.a=d},
dAi:function dAi(d){this.a=d},
dBB:function dBB(d){this.a=d},
dBA:function dBA(d){this.a=d},
dBz:function dBz(d){this.a=d},
dBm:function dBm(){},
dBn:function dBn(d,e){this.a=d
this.b=e},
dBo:function dBo(d){this.a=d},
dBq:function dBq(){},
dBp:function dBp(d){this.a=d},
dBr:function dBr(d){this.a=d},
dAT:function dAT(d,e){this.a=d
this.b=e},
dAR:function dAR(d){this.a=d},
dAS:function dAS(d,e){this.a=d
this.b=e},
dAQ:function dAQ(){},
dAU:function dAU(){},
dBt:function dBt(d,e){this.a=d
this.b=e},
dBu:function dBu(){},
dBv:function dBv(){},
dBw:function dBw(d){this.a=d},
dBs:function dBs(d){this.a=d},
dAx:function dAx(d){this.a=d},
dAy:function dAy(d){this.a=d},
dAz:function dAz(d,e){this.a=d
this.b=e},
dAA:function dAA(d){this.a=d},
dAw:function dAw(d){this.a=d},
dAB:function dAB(d){this.a=d},
dAC:function dAC(d){this.a=d},
dAu:function dAu(d){this.a=d},
dAv:function dAv(d){this.a=d},
dAD:function dAD(d){this.a=d},
dAE:function dAE(){},
dAI:function dAI(d){this.a=d},
dAH:function dAH(d){this.a=d},
dAn:function dAn(d){this.a=d},
dAo:function dAo(d){this.a=d},
dAm:function dAm(d){this.a=d},
dAp:function dAp(d){this.a=d},
dAq:function dAq(d){this.a=d},
dAr:function dAr(d){this.a=d},
dAl:function dAl(d){this.a=d},
dAt:function dAt(){},
dAs:function dAs(d,e){this.a=d
this.b=e},
dAk:function dAk(d,e,f){this.a=d
this.b=e
this.c=f},
dBj:function dBj(d){this.a=d},
dBi:function dBi(d,e){this.a=d
this.b=e},
dBk:function dBk(d){this.a=d},
dBl:function dBl(d){this.a=d},
aim:function aim(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a3x:function a3x(d,e){this.c=d
this.a=e},
aWQ:function aWQ(d,e){var _=this
_.d=$
_.cs$=d
_.aC$=e
_.c=_.a=null},
a3k:function a3k(d,e){this.c=d
this.a=e},
aVg:function aVg(d,e){var _=this
_.d=$
_.cs$=d
_.aC$=e
_.c=_.a=null},
cwF:function cwF(d,e){this.a=d
this.b=e},
Uv:function Uv(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b_c:function b_c(d){var _=this
_.e=_.d=$
_.f=d
_.r=""
_.w=!1
_.x=0
_.c=_.a=null},
cNq:function cNq(d){this.a=d},
cNr:function cNr(d,e){this.a=d
this.b=e},
cNt:function cNt(d){this.a=d},
cNs:function cNs(d){this.a=d},
cNy:function cNy(d){this.a=d},
cNz:function cNz(d){this.a=d},
cNx:function cNx(){},
cNA:function cNA(d,e){this.a=d
this.b=e},
cNw:function cNw(d,e){this.a=d
this.b=e},
cNB:function cNB(d){this.a=d},
cNv:function cNv(){},
cNC:function cNC(d,e){this.a=d
this.b=e},
cNu:function cNu(d,e){this.a=d
this.b=e},
cND:function cND(d,e){this.a=d
this.b=e},
a2N:function a2N(d,e){this.c=d
this.a=e},
coh:function coh(){},
coi:function coi(d){this.a=d},
cok:function cok(){},
coj:function coj(d){this.a=d},
col:function col(d,e){this.a=d
this.b=e},
com:function com(d,e){this.a=d
this.b=e},
con:function con(d,e){this.a=d
this.b=e},
atl:function atl(){},
atu:function atu(){},
b53:function b53(){},
ece(d,e){var w=C.V("\\s+",!0,!1,!1,!1),v=D.b.p(C.a4(d,w," "))
if(v.length<=e)return v
return D.b.p(D.b.Z(v,0,e-1))+"\u2026"},
f8T(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j="_acao",i="professor-genui-local",h=A.ece(D.b.p(a2).length===0?"Tema do Professor":a2,90),g=A.ece(a1,420),f=g.length===0?"Comece separando a regra, a excecao e a consequencia de "+h+".":g,e=new A.e1x(),d=[e.$3("cardIdeia","Ideia central",f),e.$5$acao$rotuloAcao("cardExemplo","Exemplo pratico","Troque os nomes por pessoas comuns e pergunte: quem fez, o que fez, qual regra entra e o que acontece depois.","exemplo","Ver caminho do exemplo"),e.$3("cardPegadinha","Pegadinha","Nao confunda a regra geral com a excecao. Em prova, uma palavra como sempre, nunca ou somente pode mudar a resposta."),e.$5$acao$rotuloAcao("cardQuestao","Questao rapida","Explique "+h+" em uma frase, depois diga uma excecao e uma consequencia.","questao_rapida","Responder mentalmente"),e.$5$acao$rotuloAcao("cardPasso","Proximo passo","Volte ao texto da lei, marque os verbos principais e compare com uma questao comentada.","proximo_passo","Marcar caminho")],a0=[]
for(w=0;w<5;++w)a0.push(d[w].h(0,"id"))
v=x.N
u=x.X
t=x.d
s=C.a([C.a7(["id","root","component","Column","children",a0],v,u)],t)
for(a0=d.length,r=x.s,q=x.G,w=0;w<a0;++w){p=d[w]
o=p.h(0,"id")
o.toString
C.bl(o)
n=o+"Titulo"
m=o+"Texto"
l=C.a([n,m],r)
if(p.h(0,j)!=null)l.push(o+"Botao")
k=o+"Coluna"
m=C.a([C.a7(["id",o,"component","Card","child",k],v,u),C.a7(["id",k,"component","Column","children",l],v,u),C.a7(["id",n,"component","Text","text","## "+C.n(p.h(0,"_titulo")),"variant","body"],v,u),C.a7(["id",m,"component","Text","text",p.h(0,"_texto")],v,u)],t)
if(p.h(0,j)!=null){n=o+"BotaoTexto"
D.c.v(m,C.a([C.a7(["id",o+"Botao","component","Button","child",n,"action",C.a7(["event",C.a7(["name",p.h(0,j)],v,u)],v,q)],v,u),C.a7(["id",n,"component","Text","text",p.h(0,"_rotuloAcao")],v,u)],t))}D.c.v(s,m)}return C.a([C.a7(["version","1.0","createSurface",C.a7(["surfaceId",i,"catalogId",y.a],v,v)],v,u),C.a7(["version","1.0","updateComponents",C.a7(["surfaceId",i,"components",s],v,x.K)],v,u)],t)},
f3m(d,e,f,g,h){if(!f)return"Firebase AI desligado no Remote Config. Padrao seguro: desligado para nao gastar quota."
return"Firebase ainda nao configurado nesta build. Falta google-services.json no Android ou GoogleService-Info.plist no iOS."},
b76(d){var w=0,v=C.m(x.S),u,t,s,r,q
var $async$b76=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:w=3
return C.b(C.bi(),$async$b76)
case 3:s=f
r=Date.now()
q=A.esw(new C.aD(r,0,!1))
r=s.a
t=J.Q(r)
if(C.bh(t.h(r,"firebase_ai_professor_chamadas_dia_dia"))!==q){u=0
w=1
break}r=C.ej(t.h(r,"firebase_ai_professor_chamadas_dia"))
u=r==null?0:r
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$b76,v)},
a5B(){var w=0,v=C.m(x.H),u,t,s,r
var $async$a5B=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:w=2
return C.b(C.bi(),$async$a5B)
case 2:u=e
t=Date.now()
s=A.esw(new C.aD(t,0,!1))
w=3
return C.b(A.b76(null),$async$a5B)
case 3:r=e
w=4
return C.b(u.aN("String","firebase_ai_professor_chamadas_dia_dia",s),$async$a5B)
case 4:w=5
return C.b(u.aN("Int","firebase_ai_professor_chamadas_dia",r+1),$async$a5B)
case 5:return C.k(null,v)}})
return C.l($async$a5B,v)},
esw(d){return""+C.cP(d)+"-"+D.b.aQ(D.m.q(C.cK(d)),2,"0")+"-"+D.b.aQ(D.m.q(C.dm(d)),2,"0")},
f2v(d,e,f){var w=null
return C.dL(D.L,w,new A.dUS(f,e),w,d,!0,!0,!0,w,w,w,!1,!1,x.H)},
e1x:function e1x(){},
acH:function acH(d,e,f){this.c=d
this.d=e
this.a=f},
amK:function amK(d){var _=this
_.f=_.e=_.d=$
_.r=d
_.w=$
_.x="Cards locais prontos. Nenhuma quota foi gasta para montar esta tela."
_.y=!1
_.z=0
_.c=_.a=null},
cBU:function cBU(d){this.a=d},
cBT:function cBT(d,e){this.a=d
this.b=e},
cBR:function cBR(d){this.a=d},
cBV:function cBV(d){this.a=d},
cBS:function cBS(d,e){this.a=d
this.b=e},
cBQ:function cBQ(d){this.a=d},
cBG:function cBG(d,e){this.a=d
this.b=e},
cBF:function cBF(d,e){this.a=d
this.b=e},
cBJ:function cBJ(d,e){this.a=d
this.b=e},
cBK:function cBK(d,e,f){this.a=d
this.b=e
this.c=f},
cBH:function cBH(d){this.a=d},
cBI:function cBI(d){this.a=d},
cBL:function cBL(d){this.a=d},
cBM:function cBM(d,e,f){this.a=d
this.b=e
this.c=f},
cBN:function cBN(d,e){this.a=d
this.b=e},
cBO:function cBO(d){this.a=d},
cBP:function cBP(d){this.a=d},
dUS:function dUS(d,e){this.a=d
this.b=e},
dX0(d,e){return A.f3O(d,e)},
f3O(d,e){var w=0,v=C.m(x.N),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$dX0=C.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)A:switch(w){case 0:k=d.e
if(k.length===0){u=""
w=1
break}t=4
m=$.b3().b
m===$&&C.e()
w=7
return C.b(m.a1(k).av(0,"*").c4(400).aB(0,D.ds),$async$dX0)
case 7:r=g
k=C.V("[^0-9]",!0,!1,!1,!1)
q=C.a4(e,k,"")
for(k=J.af(r);k.t();){p=k.gC(k)
m=J.r(p,"numero")
if(m==null)m=J.r(p,"artigo")
if(m==null)m=J.r(p,"numero_artigo")
o=C.n(m==null?"":m)
m=C.V("[^0-9]",!0,!1,!1,!1)
if(C.a4(o,m,"")!==q)continue
m=J.r(p,"caput")
if(m==null)m=J.r(p,"texto")
if(m==null)m=J.r(p,"conteudo")
n=D.b.p(C.n(m==null?"":m))
if(J.am(n)!==0&&!J.E(n,"null")){u=n
w=1
break A}}t=2
w=6
break
case 4:t=3
j=s.pop()
u=""
w=1
break
w=6
break
case 3:w=2
break
case 6:u=""
w=1
break
case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$dX0,v)},
ewV(d){var w=new C.ab(d,new A.e2_(new A.e20()),C.a3(d).i("ab<1,c>")).a5(0,"\n\n")
return"ME EXPLIQUE \xb7 Direito Prime\nExplica\xe7\xe3o registrada em "+new C.aD(Date.now(),0,!1).hT().q(0)+"\n\n"+w+"\n"},
f9F(a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2={},a3=new C.aD(Date.now(),0,!1),a4=new A.e2S(),a5=new A.e2V(a4),a6=new A.e2Z(),a7=x.s,a8=C.a([C.a([],a7)],x.l0)
a2.a=48
w=new A.e2X(a2,a8)
v=new A.e2W(a2,a8,new A.e2T())
v.$4$cinza$negrito$tamanho("Me Explique",0,!0,18)
a2.a+=20
v.$3$cinza$tamanho("Direito Prime, registrado em "+C.n(a4.$1(C.dm(a3)))+"/"+C.n(a4.$1(C.cK(a3)))+"/"+C.cP(a3)+", "+C.n(a4.$1(C.jr(a3)))+":"+C.n(a4.$1(C.kT(a3))),120,10)
u=a2.a+=26
for(t=a9.length,s=0;s<a9.length;a9.length===t||(0,C.K)(a9),++s){r=a9[s]
q=r.a==="professor"
if(u>754)w.$0()
u=q?"PROFESSOR":"VOC\xca"
p=C.n(a5.$1(r.c))
o=q?130:40
v.$4$cinza$negrito$tamanho(u+" - "+p,o,!0,10)
a2.a+=14
for(u=a6.$2(r.b,88),p=u.length,n=0;n<u.length;u.length===p||(0,C.K)(u),++n){m=u[n]
if(a2.a>794)w.$0()
v.$1(m)
a2.a+=16}u=a2.a+=12}l=C.a([],x.fC)
k=new A.e2Y(l)
j=a8.length
a7=C.a([],a7)
for(i=0;i<j;++i)a7.push(""+(5+i*2)+" 0 R")
h=D.c.a5(a7," ")
k.$1("<< /Type /Catalog /Pages 2 0 R >>")
k.$1("<< /Type /Pages /Kids ["+h+"] /Count "+j+" >>")
k.$1("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>")
k.$1("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>")
for(i=0;i<j;++i){g=D.c.a5(a8[i],"\n")
k.$1("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents "+(6+i*2)+" 0 R >>")
k.$1("<< /Length "+D.fy.bL(g).length+" >>\nstream\n"+g+"\nendstream")}f=new C.D0($.xQ())
e=new A.e2U(f)
e.$1("%PDF-1.4\n")
d=C.a([],x.t)
for(i=0;i<l.length;i=a0){d.push(f.gD(0))
a0=i+1
e.$1(""+a0+" 0 obj\n")
f.E(0,l[i])
e.$1("\nendobj\n")}a1=f.gD(0)
e.$1("xref\n0 "+(l.length+1)+"\n")
e.$1("0000000000 65535 f \n")
for(a7=d.length,s=0;s<d.length;d.length===a7||(0,C.K)(d),++s)e.$1(D.b.aQ(D.m.q(d[s]),10,"0")+" 00000 n \n")
e.$1("trailer\n<< /Size "+(l.length+1)+" /Root 1 0 R >>\nstartxref\n"+a1+"\n%%EOF\n")
return f.aZt()},
aIt:function aIt(d,e,f){this.a=d
this.b=e
this.c=f},
e20:function e20(){},
e2_:function e2_(d){this.a=d},
e2S:function e2S(){},
e2V:function e2V(d){this.a=d},
e2T:function e2T(){},
e2Z:function e2Z(){},
e2X:function e2X(d,e){this.a=d
this.b=e},
e2W:function e2W(d,e,f){this.a=d
this.b=e
this.c=f},
e2Y:function e2Y(d){this.a=d},
e2U:function e2U(d){this.a=d},
eSD(d){var w
switch(d){case"URL_RETRIEVAL_STATUS_UNSPECIFIED":w=B.azJ
break
case"URL_RETRIEVAL_STATUS_SUCCESS":w=B.fbo
break
case"URL_RETRIEVAL_STATUS_ERROR":w=B.fbr
break
case"URL_RETRIEVAL_STATUS_PAYWALL":w=B.fbp
break
case"URL_RETRIEVAL_STATUS_UNSAFE":w=B.fbq
break
default:w=B.azJ
break}return w},
eFW(d){var w
switch(d){case"BLOCK_REASON_UNSPECIFIED":w=B.Xa
break
case"SAFETY":w=B.aHt
break
case"BLOCKLIST":w=B.aHq
break
case"PROHIBITED_CONTENT":w=B.aHu
break
case"IMAGE_SAFETY":w=B.aHr
break
case"OTHER":w=B.aHs
break
default:w=B.Xa
break}return w},
eJv(d){var w
switch(d){case"UNSPECIFIED":w=B.On
break
case"STOP":w=B.bcE
break
case"MAX_TOKENS":w=B.bcA
break
case"SAFETY":w=B.a2M
break
case"RECITATION":w=B.a2L
break
case"OTHER":w=B.bcC
break
case"MALFORMED_FUNCTION_CALL":w=B.bcF
break
case"BLOCKLIST":w=B.bcu
break
case"PROHIBITED_CONTENT":w=B.bcK
break
case"SPII":w=B.bcD
break
case"IMAGE_SAFETY":w=B.bcx
break
case"IMAGE_PROHIBITED_CONTENT":w=B.bcG
break
case"IMAGE_OTHER":w=B.bcw
break
case"NO_IMAGE":w=B.bcB
break
case"IMAGE_RECITATION":w=B.bcI
break
case"LANGUAGE":w=B.bcz
break
case"UNEXPECTED_TOOL_CALL":w=B.bcy
break
case"TOO_MANY_TOOL_CALLS":w=B.bcv
break
case"MISSING_THOUGHT_SIGNATURE":w=B.bcJ
break
case"MALFORMED_RESPONSE":w=B.bcH
break
case"UNKNOWN":w=B.On
break
default:w=B.On
break}return w},
eHm(d){var w
switch(d){case"MODALITY_UNSPECIFIED":w=B.a01
break
case"TEXT":w=B.b1y
break
case"IMAGE":w=B.b1x
break
case"VIDEO":w=B.b1z
break
case"AUDIO":w=B.b1v
break
case"DOCUMENT":w=B.b1w
break
default:w=B.a01
break}return w},
eLD(d){var w
switch(d){case"MEDIA_RESOLUTION_LOW":w=B.dd6
break
case"MEDIA_RESOLUTION_MEDIUM":w=B.dd7
break
case"MEDIA_RESOLUTION_HIGH":w=B.dd5
break
case"MEDIA_RESOLUTION_ULTRA_HIGH":w=B.dd8
break
default:w=B.dd4
break}return w},
f9C(a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h="promptTokenCount",g="candidatesTokenCount",f="responseTokenCount",e="totalTokenCount",d="thoughtsTokenCount",a0="toolUsePromptTokenCount",a1="promptTokensDetails",a2="candidatesTokensDetails",a3="responseTokensDetails",a4="toolUsePromptTokensDetails",a5="cachedContentTokenCount",a6="cacheTokensDetails"
if(!x.G.b(a7))throw C.y(A.lm("UsageMetadata",a7))
A:{w=J.Q(a7)
v=w.h(a7,h)
if(v==null)w.W(a7,h)
break A}B:{u=w.h(a7,g)
if(u==null)t=w.W(a7,g)
else t=!0
if(t)t=C.jL(u)
else t=!1
if(!t){s=w.h(a7,f)
if(s==null)w.W(a7,f)}break B}C:{r=w.h(a7,e)
if(r==null)w.W(a7,e)
break C}D:{q=w.h(a7,d)
if(q==null)w.W(a7,d)
break D}E:{p=w.h(a7,a0)
if(p==null)w.W(a7,a0)
break E}F:{o=w.h(a7,a1)
if(o==null)t=w.W(a7,a1)
else t=!0
if(t)t=x.j.b(o)
else t=!1
if(t){t=J.bI(o,A.dVm(),x.D)
C.I(t,t.$ti.i("at.E"))
break F}break F}G:{n=w.h(a7,a2)
if(n==null)t=w.W(a7,a2)
else t=!0
m=null
if(t){t=x.j.b(n)
if(t)m=n}else t=!1
if(!t){l=w.h(a7,a3)
if(l==null)t=w.W(a7,a3)
else t=!0
if(t){t=x.j.b(l)
if(t)m=l}else t=!1}else t=!0
if(t){t=J.bI(m,A.dVm(),x.D)
C.I(t,t.$ti.i("at.E"))
break G}break G}H:{k=w.h(a7,a4)
if(k==null)t=w.W(a7,a4)
else t=!0
if(t)t=x.j.b(k)
else t=!1
if(t){t=J.bI(k,A.dVm(),x.D)
C.I(t,t.$ti.i("at.E"))
break H}break H}I:{j=w.h(a7,a5)
if(j==null)w.W(a7,a5)
break I}J:{i=w.h(a7,a6)
if(i==null)w=w.W(a7,a6)
else w=!0
if(w)w=x.j.b(i)
else w=!1
if(w){w=J.bI(i,A.dVm(),x.D)
C.I(w,w.$ti.i("at.E"))
break J}break J}return new A.c1e()},
f0I(d){var w,v="tokenCount"
if(!x.f.b(d))throw C.y(A.lm("ModalityTokenCount",d))
w=J.Q(d)
A.eHm(w.h(d,"modality"))
if(w.W(d,v)){C.ef(w.h(d,v))
return new A.Qm()}else return new A.Qm()},
f9w(d){var w,v,u,t,s,r="citationSources",q="citations"
A:{w=x.f.b(d)
v=!1
if(w){u=J.Q(d)
t=u.h(d,r)
if(t==null)u=u.W(d,r)
else u=!0
if(u)v=x.j.b(t)}else t=null
if(v){v=w?t:J.r(d,r)
v=J.bI(x.W.a(v),A.euO(),x.hm)
C.I(v,v.$ti.i("at.E"))
v=new A.ayr()
break A}v=!1
if(w){u=J.Q(d)
s=u.h(d,q)
if(s==null)u=u.W(d,q)
else u=!0
if(u)v=x.j.b(s)}else s=null
if(v){v=w?s:J.r(d,q)
v=J.bI(x.W.a(v),A.euO(),x.hm)
C.I(v,v.$ti.i("at.E"))
v=new A.ayr()
break A}v=C.ay(A.lm("CitationMetadata",d))}return v},
f0B(d){var w,v
if(!x.f.b(d))throw C.y(A.lm("CitationSource",d))
w=J.Q(d)
v=C.bh(w.h(d,"uri"))
C.ej(w.h(d,"startIndex"))
C.ej(w.h(d,"endIndex"))
if(v!=null)C.di(v,0,null)
C.bh(w.h(d,"license"))
return new A.X_()},
f9z(d){var w,v,u,t,s,r,q="searchEntryPoint",p="SearchEntryPoint",o="groundingChunks",n="groundingSupports",m="webSearchQueries",l=x.f
if(!l.b(d))throw C.y(A.lm("GroundingMetadata",d))
A:{w=J.Q(d)
v=w.h(d,q)
if(v==null)u=w.W(d,q)
else u=!0
if(u){if(!l.b(v))C.ay(A.lm(p,v))
if(C.bh(J.r(v,"renderedContent"))==null)C.ay(A.lm(p,v))
break A}break A}B:{t=w.h(d,o)
if(t==null)l=w.W(d,o)
else l=!0
if(l)l=x.W.b(t)
else l=!1
if(l){l=J.bI(t,A.f2O(),x.kh)
C.I(l,l.$ti.i("at.E"))
break B}break B}C:{s=w.h(d,n)
if(s==null)l=w.W(d,n)
else l=!0
if(l)l=x.W.b(s)
else l=!1
if(l){l=x.mB
C.I(new C.ed(J.bI(s,A.f2P(),x.dN),l),l.i("M.E"))
break C}break C}D:{r=w.h(d,m)
if(r==null)l=w.W(d,m)
else l=!0
if(l)l=x.W.b(r)
else l=!1
if(l){l=J.fs(r,x.N)
C.I(l,l.$ti.i("M.E"))
break D}break D}return new A.bqO()},
f0D(d){var w,v,u,t=x.f
if(!t.b(d))throw C.y(A.lm("GroundingChunk",d))
w=J.Q(d)
if(w.h(d,"web")!=null){v=w.h(d,"web")
if(!t.b(v))C.ay(A.lm("WebGroundingChunk",v))
u=J.Q(v)
C.bh(u.h(v,"uri"))
C.bh(u.h(v,"title"))
C.bh(u.h(v,"domain"))}if(w.h(d,"maps")!=null){w=w.h(d,"maps")
if(!t.b(w))C.ay(A.lm("GoogleMapsGroundingChunk",w))
t=J.Q(w)
C.bh(t.h(w,"uri"))
C.bh(t.h(w,"title"))
C.bh(t.h(w,"placeId"))}return new A.Yb()},
f0E(d){var w,v,u,t=x.f
if(!t.b(d))throw C.y(A.lm("GroundingSupport",d))
A:{w=J.Q(d)
v=w.h(d,"segment")
if(v==null)u=w.W(d,"segment")
else u=!0
if(u){if(!t.b(v))C.ay(A.lm("Segment",v))
t=J.Q(v)
C.ej(t.h(v,"partIndex"))
C.ej(t.h(v,"startIndex"))
C.ej(t.h(v,"endIndex"))
C.bh(t.h(v,"text"))
t=new A.bMs()
break A}t=null
break A}if(t==null)return null
t=x.g.a(w.h(d,"groundingChunkIndices"))
if(t!=null)J.dA(t,x.S)
return new A.PE()},
f0M(d){var w,v
if(!x.f.b(d))throw C.y(A.lm("UrlMetadata",d))
w=J.Q(d)
v=C.bh(w.h(d,"retrievedUrl"))
if(v!=null)C.di(v,0,null)
A.eSD(w.h(d,"urlRetrievalStatus"))
return new A.a1w()},
f9B(d){var w
if(!x.f.b(d))throw C.y(A.lm("UrlContextMetadata",d))
w=x.A.a(J.r(d,"urlMetadata"))
if(w==null)w=[]
w=J.bI(w,A.f2Q(),x.j2)
C.I(w,w.$ti.i("at.E"))
return new A.c19()},
eH2(d){var w
switch(d){case"LANGUAGE_UNSPECIFIED":w=B.YW
break
case"PYTHON":w=B.aSW
break
default:w=B.YW
break}return w},
eMC(d){var w
switch(d){case"OUTCOME_UNSPECIFIED":w=B.ao_
break
case"OUTCOME_OK":w=B.dky
break
case"OUTCOME_FAILED":w=B.dkx
break
case"OUTCOME_DEADLINE_EXCEEDED":w=B.dkw
break
default:w=B.ao_
break}return w},
Y7:function Y7(d,e){this.a=d
this.b=e},
bp7:function bp7(){},
bp8:function bp8(){},
bp9:function bp9(){},
adu:function adu(d,e){this.a=d
this.b=e},
c1e:function c1e(){},
Oo:function Oo(d,e,f){this.a=d
this.d=e
this.e=f},
bMs:function bMs(){},
Yb:function Yb(){},
PE:function PE(){},
bqO:function bqO(){},
SZ:function SZ(d,e,f){this.c=d
this.a=e
this.b=f},
a1w:function a1w(){},
c19:function c19(){},
Rl:function Rl(){},
Ii:function Ii(d,e,f){this.c=d
this.a=e
this.b=f},
ys:function ys(d,e,f){this.c=d
this.a=e
this.b=f},
PF:function PF(d,e,f){this.c=d
this.a=e
this.b=f},
ayr:function ayr(){},
X_:function X_(){},
lV:function lV(d,e,f){this.c=d
this.a=e
this.b=f},
Qm:function Qm(){},
IB:function IB(d,e,f){this.c=d
this.a=e
this.b=f},
Qh:function Qh(d,e,f){this.c=d
this.a=e
this.b=f},
axv:function axv(){},
bpa:function bpa(d,e,f,g,h,i,j,k,l,m){var _=this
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
ayN:function ayN(d,e,f){this.c=d
this.a=e
this.b=f},
Zj:function Zj(d,e,f){this.c=d
this.a=e
this.b=f},
eTM(d){var w,v
if(!D.b.k(d,"/"))return new C.anz(d,"models")
w=C.a(d.split("/"),x.s)
v=D.c.gN(w)
return new C.anz(C.bV(w,1,null,x.N).a5(0,"/"),v)},
eFQ(d,e,f,g){return new A.bcj(d,f,e,g)},
bUG:function bUG(d,e){this.a=d
this.b=e},
eaa:function eaa(d,e){this.a=d
this.b=e},
cpW:function cpW(d,e){this.a=d
this.b=e},
bci:function bci(){},
bcj:function bcj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bcg:function bcg(){},
e88:function e88(d,e,f,g,h,i,j,k){var _=this
_.f=d
_.r=e
_.w=f
_.x=g
_.y=h
_.c=i
_.a=j
_.b=k},
brQ:function brQ(d,e,f){this.a=d
this.b=e
this.c=f},
f9x(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="role",h="parts"
A:{w=x.f.b(d)
v=j
u=j
t=!1
s=j
r=!1
q=j
p=!1
if(w){o=J.Q(d)
n=o.h(d,i)
m=n==null
if(m){v=o.W(d,i)
l=v}else l=!0
if(l){t=typeof n=="string"
if(t){u=o.h(d,h)
r=u==null
if(r){s=o.W(d,h)
o=s}else o=!0
if(o)p=x.j.b(u)
q=n}}}else{n=j
m=!1}if(p){p=t?u:J.r(d,h)
p=J.bI(x.W.a(p),A.evq(),x.j9)
p=C.I(p,p.$ti.i("at.E"))
p=new A.yc(q,p)
break A}p=!1
if(w){if(n==null)o=m?v:J.eT(d,i)
else o=!0
if(o)p=typeof n=="string"}if(p){p=new A.yc(C.bl(w?n:J.r(d,i)),C.a([],x.ce))
break A}p=!1
if(w){k=!0
if(t)o=u
else{u=J.r(d,h)
o=u
t=k}if(o==null)o=r?s:J.eT(d,h)
else o=!0
if(o){if(t)p=u
else{u=J.r(d,h)
p=u
t=k}p=x.j.b(p)}}if(p){p=t?u:J.r(d,h)
p=J.bI(x.W.a(p),A.evq(),x.j9)
p=C.I(p,p.$ti.i("at.E"))
p=new A.yc(j,p)
break A}p=C.ay(A.lm("Content",d))}return p},
f9A(b9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=null,a6="thoughtSignature",a7="level",a8="functionCall",a9="executableCode",b0="language",b1="codeExecutionResult",b2="inlineData",b3="mimeType",b4="fileData",b5="file_data",b6="file_uri",b7="mime_type",b8=x.G
if(!b8.b(b9)){C.n(b9)
return new A.SW(C.a7(["unhandled",b9],x.N,x.X),!1,a5)}w=J.df(b9)
if(w.W(b9,"thought")){v=w.h(b9,"thought")
v.toString
C.kL(v)
u=v}else u=!1
if(w.W(b9,a6)){v=w.h(b9,a6)
v.toString
C.bl(v)
t=v}else t=a5
s=w.h(b9,"mediaResolution")
A:{v=x.f
r=v.b(s)
q=!1
if(r){p=J.Q(s)
o=p.h(s,a7)
if(o==null)p=p.W(s,a7)
else p=!0
if(p)q=typeof o=="string"}else o=a5
if(q){q=A.eLD(C.bl(r?o:J.r(s,a7)))
break A}q=a5
break A}if(w.W(b9,a8)){n=w.h(b9,a8)
if(v.b(n)&&J.eT(n,"name")){w=J.Q(n)
v=C.bl(w.h(n,"name"))
b8=w.W(n,"args")?b8.a(w.h(n,"args")):C.J(x.N,x.X)
return new A.aBR(v,b8,C.bh(w.h(n,"id")),u,t)}else throw C.y(A.lm(a8,n))}if(w.W(b9,a9)){m=w.h(b9,a9)
if(v.b(m)){b8=J.df(m)
b8=b8.W(m,b0)&&b8.W(m,"code")}else b8=!1
if(b8){b8=J.Q(m)
return new A.aAK(A.eH2(C.bl(b8.h(m,b0))),C.bl(b8.h(m,"code")),u,t)}else throw C.y(A.lm(a9,m))}if(w.W(b9,b1)){l=w.h(b9,b1)
if(v.b(l)){b8=J.Q(l)
k=b8.h(l,"outcome")
j=b8.h(l,"output")
if(typeof k=="string"&&x.x.b(j)){b8=A.eMC(k)
return new A.ayM(b8,j==null?"":j,u,t)}}throw C.y(A.lm(b1,l))}if(w.W(b9,b2)){i=w.h(b9,b2)
if(v.b(i)){b8=J.df(i)
b8=b8.W(i,b3)&&b8.W(i,"data")}else b8=!1
if(b8){b8=J.Q(i)
return new A.aD0(C.bl(b8.h(i,b3)),D.n7.bL(C.bl(b8.h(i,"data"))),C.je(b8.h(i,"willContinue")),q,u,t)}else throw C.y(A.lm(b2,i))}B:{h=w.h(b9,"text")
if(h==null)b8=w.W(b9,"text")
else b8=!0
if(b8)b8=typeof h=="string"
else b8=!1
if(b8){g=w.h(b9,"speechMetadata")
C:{if(v.b(g)){b8=J.Q(g)
b8=new A.bQN(C.bh(b8.h(g,"speaker")),C.bh(b8.h(g,"style")))
break C}b8=a5
break C}b8=new A.vr(h,b8,u,t)
break B}f=w.h(b9,b4)
if(f==null)b8=w.W(b9,b4)
else b8=!0
e=a5
d=a5
p=!1
if(b8)if(v.b(f)){a0=J.r(f,"fileUri")
b8=a0
if(b8==null)b8=J.eT(f,"fileUri")
else b8=!0
if(b8)if(typeof a0=="string"){a1=J.r(f,b3)
b8=a1
if(b8==null)b8=J.eT(f,b3)
else b8=!0
if(b8){b8=typeof a1=="string"
if(b8)d=a1}else b8=p
e=a0}else b8=p
else b8=p}else b8=p
else b8=p
if(!b8){a2=w.h(b9,b5)
b8=!1
if(a2==null)w=w.W(b9,b5)
else w=!0
if(w)if(v.b(a2)){a3=J.r(a2,b6)
w=a3
if(w==null)w=J.eT(a2,b6)
else w=!0
if(w)if(typeof a3=="string"){a4=J.r(a2,b7)
w=a4
if(w==null)w=J.eT(a2,b7)
else w=!0
if(w){b8=typeof a4=="string"
if(b8)d=a4}e=a3}}}else b8=!0
if(b8){b8=new A.aAY(d,e,q,u,t)
break B}b8=new A.e2L(b9).$0()
break B}return b8},
eoH(d){return new A.vr(d,null,null,null)},
yc:function yc(d,e){this.a=d
this.b=e},
bgv:function bgv(){},
e2L:function e2L(d){this.a=d},
nI:function nI(){},
SW:function SW(d,e,f){this.c=d
this.a=e
this.b=f},
vr:function vr(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
aD0:function aD0(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.b=i},
aBR:function aBR(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
aAY:function aAY(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.a=g
_.b=h},
aAK:function aAK(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
ayM:function ayM(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
f0A(d){var w,v,u,t,s,r,q,p,o,n,m,l="safetyRatings",k="citationMetadata",j="finishReason",i="finishMessage",h="groundingMetadata",g="urlContextMetadata"
if(!x.f.b(d))throw C.y(A.lm("Candidate",d))
w=J.df(d)
if(w.W(d,"content")){v=w.h(d,"content")
v=A.f9x(v==null?C.V2(v):v)}else v=new A.yc(null,C.a([],x.ce))
A:{u=w.h(d,l)
if(u==null)t=w.W(d,l)
else t=!0
if(t)t=x.W.b(u)
else t=!1
if(t){t=J.bI(u,A.euP(),x.ev)
C.I(t,t.$ti.i("at.E"))
break A}break A}B:{s=w.h(d,k)
if(s==null)t=w.W(d,k)
else t=!0
if(t)t=s!=null
else t=!1
if(t){A.f9w(s)
break B}break B}C:{r=w.h(d,j)
if(r==null)t=w.W(d,j)
else t=!0
if(t)t=r!=null
else t=!1
if(t){t=A.eJv(r)
break C}t=null
break C}D:{q=w.h(d,i)
if(q==null)p=w.W(d,i)
else p=!0
if(p)p=typeof q=="string"
else p=!1
if(p){p=q
break D}p=null
break D}E:{o=w.h(d,h)
if(o==null)n=w.W(d,h)
else n=!0
if(n)n=o!=null
else n=!1
if(n){A.f9z(o)
break E}break E}F:{m=w.h(d,g)
if(m==null)w=w.W(d,g)
else w=!0
if(w)w=m!=null
else w=!1
if(w){A.f9B(m)
break F}break F}return new A.Oo(v,t,p)},
f0J(d){var w,v,u,t,s,r="PromptFeedback",q=null,p="blockReason",o="blockReasonMessage"
if(!x.f.b(d))throw C.y(A.lm(r,d))
w=J.Q(d)
if(w.gae(d))return new A.adu(q,q)
v=w.h(d,"safetyRatings")
if(v!=null&&!x.W.b(v))throw C.y(A.lm(r,d))
if(x.W.b(v)){u=J.bI(v,A.euP(),x.ev)
C.I(u,u.$ti.i("at.E"))}A:{t=w.h(d,p)
if(t==null)u=w.W(d,p)
else u=!0
if(u)u=typeof t=="string"
else u=!1
if(u){u=A.eFW(t)
break A}u=q
break A}B:{s=w.h(d,o)
if(s==null)w=w.W(d,o)
else w=!0
if(w)w=typeof s=="string"
else w=!1
if(w){w=s
break B}w=q
break B}return new A.adu(u,w)},
f0K(d){var w,v,u,t,s="SafetyRating"
if(!x.f.b(d))throw C.y(A.lm(s,d))
w=J.Q(d)
if(w.gae(d))return new A.Rl()
v=w.h(d,"blocked")
if(v!=null&&!C.hH(v))throw C.y(A.lm(s,d))
u=w.h(d,"category")
t=w.h(d,"probability")
if(u!=null)A.f0F(u)
if(t!=null)A.f0G(t)
C.je(v)
return new A.Rl()},
f0G(d){var w
A:{if("UNSPECIFIED"===d||"HARM_PROBABILITY_UNSPECIFIED"===d){w=B.a34
break A}if("NEGLIGIBLE"===d){w=B.bpV
break A}if("LOW"===d){w=B.bpT
break A}if("MEDIUM"===d){w=B.bpU
break A}if("HIGH"===d){w=B.bpS
break A}w=B.a34
break A}return w},
f0F(d){var w
switch(d){case"HARM_CATEGORY_UNSPECIFIED":w=B.a33
break
case"HARM_CATEGORY_HARASSMENT":w=B.bpN
break
case"HARM_CATEGORY_HATE_SPEECH":w=B.bpL
break
case"HARM_CATEGORY_SEXUALLY_EXPLICIT":w=B.bpQ
break
case"HARM_CATEGORY_DANGEROUS_CONTENT":w=B.bpP
break
case"HARM_CATEGORY_IMAGE_HATE":w=B.bpM
break
case"HARM_CATEGORY_IMAGE_DANGEROUS_CONTENT":w=B.bpO
break
case"HARM_CATEGORY_IMAGE_HARASSMENT":w=B.bpK
break
case"HARM_CATEGORY_IMAGE_SEXUALLY_EXPLICIT":w=B.bpR
break
default:w=B.a33
break}return w},
azP:function azP(){},
biv:function biv(){},
e7N(d){return new A.aB6(d)},
f9y(b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0=null,b1="message",b2="details",b3="metadata",b4="consumer"
A:{w=x.f
v=w.b(b5)
u=b0
t=b0
s=!1
r=b0
q=!1
p=b0
o=!1
n=b0
m=!1
l=b0
k=!1
if(v){j=J.Q(b5)
i=j.h(b5,b1)
h=i==null
if(h){u=j.W(b5,b1)
g=u}else g=!0
if(g){s=typeof i=="string"
if(s){t=j.h(b5,b2)
q=t==null
if(q){r=j.W(b5,b2)
j=r}else j=!0
if(j){o=x.j.b(t)
if(o){n=J.am(t)
j=n
p=j>=1
j=p
if(j){f=J.r(t,0)
j=f
if(w.b(j)){x.F.a(f)
e=J.r(f,"reason")
j=e
if(j==null)j=J.eT(x.F.a(f),"reason")
else j=!0
if(j)k="API_KEY_INVALID"===e}}}m=o}l=i}}}else{i=b0
h=!1}if(k){w=new A.aD9(l)
break A}k=!1
if(v){if(i==null)if(h)j=u
else{u=J.eT(b5,b1)
j=u
h=!0}else j=!0
if(j)k="User location is not supported for the API use."===i}if(k){w=new A.aLg()
break A}l=b0
k=!1
if(v){if(i==null)if(h)j=u
else{u=J.eT(b5,b1)
j=u
h=!0}else j=!0
if(j)if(typeof i=="string"){C.bl(i)
k=D.b.k(i.toLowerCase(),"quota")
l=i}}if(k){w=new A.aGy(l)
break A}d=b0
a0=!1
a1=b0
a2=!1
a3=b0
a4=!1
k=!1
if(v){a5=!0
a6=!0
if(i==null)if(h)j=u
else{u=J.eT(b5,b1)
j=u
h=!0}else j=!0
if(j)if(typeof i=="string"){j=J.Q(b5)
a7=j.h(b5,"status")
if(a7==null)g=j.W(b5,"status")
else g=!0
if(g)if("PERMISSION_DENIED"===a7){if(s)g=t
else{t=j.h(b5,b2)
g=t
s=a5}if(g==null)g=q?r:j.W(b5,b2)
else g=!0
if(g){if(s)g=t
else{t=j.h(b5,b2)
g=t
s=a5}if(x.j.b(g)){if(o)g=p
else{if(m)g=n
else{if(s)g=t
else{t=j.h(b5,b2)
g=t
s=a5}n=J.am(x.W.a(g))
g=n
m=a6}p=g>=1
g=p}if(g){if(s)g=t
else{t=j.h(b5,b2)
g=t
s=a5}a8=x.W
a8.a(g)
if(m)j=n
else{if(s)j=t
else{t=j.h(b5,b2)
j=t
s=a5}n=J.am(a8.a(j))
j=n
m=a6}d=J.r(g,j-1)
j=d
a2=w.b(j)
if(a2){x.F.a(d)
a1=J.r(d,b3)
j=a1
if(j==null){x.F.a(d)
j=J.eT(d,b3)}else j=!0
if(j)if(w.b(a1)){a9=J.r(a1,"service")
w=a9
if(w==null)w=J.eT(a1,"service")
else w=!0
if(w){a4="firebasevertexai.googleapis.com"===a9
if(a4){a3=J.r(a1,b4)
w=a3
if(w==null)w=J.eT(a1,b4)
else w=!0
if(w)w=typeof a3=="string"
else w=k}else w=k}else w=k}else w=k
else w=k}else w=k
a0=!0}else w=k}else w=k}else w=k}else w=k
else w=k}else w=k
else w=k}else w=k
if(w){if(a4)w=a3
else{if(a2)w=a1
else{if(a0)w=d
else{if(s)w=t
else{t=J.r(b5,b2)
w=t
s=!0}k=x.W
k.a(w)
if(m)k=n
else{n=J.am(k.a(s?t:J.r(b5,b2)))
k=n}d=J.r(w,k-1)
w=d}a1=J.r(x.F.a(w),b3)
w=a1}a3=J.r(x.F.a(w),b4)
w=a3}w=new A.aIT(C.bl(w))
break A}w=!1
if(v){if(i==null)k=h?u:J.eT(b5,b1)
else k=!0
if(k)w=typeof i=="string"}if(w){w=new A.aIS(C.bl(v?i:J.r(b5,b1)))
break A}w=C.ay(A.lm("server error",b5))}return w},
lm(d,e){return new A.aB7("Unhandled format for "+d+": "+C.n(e))},
aB6:function aB6(d){this.a=d},
aD9:function aD9(d){this.a=d},
aLg:function aLg(){},
aIT:function aIT(d){this.a=d},
aGy:function aGy(d){this.a=d},
aIS:function aIS(d){this.a=d},
aB7:function aB7(d){this.a=d},
eJw(d){var w,v,u=$.p3,t=(u==null?$.p3=$.HQ():u).tX("[DEFAULT]"),s=new C.uJ(t)
C.j0(t,$.HP(),!0)
t=s
u=t.a.a
w=u+"::googleai::true"
if($.e7O.W(0,w)){u=$.e7O.h(0,w)
u.toString
return u}v=new A.aB5(t,t.Yp(x.r),t.Yp(x.kL),"global",!0,!1,u,"plugins.flutter.io/firebase_vertexai")
A.faz("flutter-fire-ai","5.3.0")
$.e7O.n(0,w,v)
return v},
aB5:function aB5(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j
_.b=k},
bQN:function bQN(d,e){this.a=d
this.b=e},
ejx(d){return $.ejw.bl(0,d.a.a,new A.bmV(d))},
IY:function IY(d,e,f){var _=this
_.c=d
_.d=null
_.a=e
_.b=f},
bmV:function bmV(d){this.a=d},
bmU:function bmU(){},
b9h:function b9h(){},
b9m:function b9m(){},
b9L:function b9L(){},
b9M:function b9M(){},
eLU(d){var w=$.b82(),v=new A.Qj(new A.aB9(""),d)
$.me().n(0,v,w)
v.bch(d)
return v},
eZO(d,e,f){var w=null
switch(C.cr().a){case 0:return w
case 2:case 4:return w
case 5:return w
case 1:case 3:return w}},
eZV(d,e){switch(C.cr().a){case 0:return null
case 2:case 4:return null
case 5:case 1:case 3:return null}},
a4F:function a4F(d){this.a=d},
Qj:function Qj(d,e){var _=this
_.b=d
_.c=$
_.d=null
_.e=!1
_.a=e},
by8:function by8(d){this.a=d},
by7:function by7(d,e){this.a=d
this.b=e},
by9:function by9(d){this.a=d},
dQj(d,e,f){var w,v,u,t=null
if(d==null)throw C.y(C.k9("channel-error",t,'Unable to establish connection on channel: "'+e+'".',t))
else{w=J.Q(d)
if(w.gD(d)>1){v=w.h(d,0)
v.toString
C.bl(v)
u=C.bh(w.h(d,1))
throw C.y(C.k9(v,w.h(d,2),u,t))}else if(!f&&w.gbA(d)&&w.h(d,0)==null)throw C.y(C.k9("null-error",t,"Host platform returned null value for non-null return value.",t))}return C.eU(d)},
ef_(d,e){if(d==null)return[e]
return[d.a,d.b,d.c]},
dQ7(d,e){if(d==null?e==null:d===e)return!0
if(typeof d=="number"&&typeof e=="number"){if(isNaN(d)&&isNaN(e))return!0
return!1}return J.E(d,e)},
b5Q(d){var w,v,u
if(x.j.b(d))return C.e7(J.bI(d,A.f8Y(),x.X))
if(x.f.b(d)){for(w=J.dr(d),w=w.gT(w),v=0;w.t();){u=w.gC(w)
v+=(A.b5Q(u.a)*31^A.b5Q(u.b))>>>0}return v}w=typeof d=="number"
if(w&&isNaN(d))return D.m.gG(9221120237041091e3)
if(w&&d===0)return D.m.gG(0)
return J.aS(d)},
eju(d,e){var w=new C.mi("dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckFlutterApi.getCustomToken"+(e.length!==0?"."+e:""),B.xi,null,x.q)
if(d==null)w.Gy(null)
else w.Gy(new A.bmM(d))},
ab_:function ab_(d,e){this.a=d
this.b=e},
Xr:function Xr(d,e){this.a=d
this.b=e},
cF0:function cF0(){},
aB9:function aB9(d){this.b=d},
bmL:function bmL(){},
bmM:function bmM(d){this.a=d},
c2g:function c2g(){},
c2h:function c2h(){},
JR:function JR(d){this.a=d},
er0(d){var w,v,u,t,s=C.a([],x.s)
for(w=C.V("\\s*\\S+|\\s+$",!0,!1,!1,!1).hf(0,d),w=new C.nZ(w.a,w.b,w.c),v=x.lu;w.t();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s.push(t)}return s},
ag3:function ag3(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aph:function aph(d,e,f,g,h,i,j){var _=this
_.d=$
_.e=d
_.f=e
_.r=0
_.w=1
_.x=f
_.y=!1
_.b3$=g
_.b1$=h
_.bS$=i
_.b5$=j
_.c=_.a=null},
cQQ:function cQQ(d){this.a=d},
cQR:function cQR(d,e){this.a=d
this.b=e},
atV:function atV(){},
JU:function JU(d,e){this.a=d
this.b=e},
ahF:function ahF(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
arI:function arI(d,e,f,g,h,i){var _=this
_.d=$
_.e=d
_.r=_.f=0
_.w=$
_.x=e
_.b3$=f
_.b1$=g
_.bS$=h
_.b5$=i
_.c=_.a=null},
aVj:function aVj(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
cwH:function cwH(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cwI:function cwI(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aui:function aui(){},
cy(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4){return new A.azx(l,s,v,a0,w)},
azx:function azx(d,e,f,g,h){var _=this
_.a=d
_.r=e
_.x=f
_.z=g
_.as=h},
eKN(d,e,f,g,h,i,j,k,l){var w
C.xZ(i,"other")
C.xZ(d,"howMany")
w=D.k.ab(d)
if(w===d)d=w
switch(A.eKM(f,d,null).$0().a){case 0:return l
case 1:return h
case 2:return j
case 3:return e
case 4:return g
case 5:return i}},
eKM(d,e,f){var w,v,u,t,s
$.jY=e
w=$.f0T=f
$.kw=D.k.a6(e)
v=C.n(e)
u=D.b.cc(v,".")
w=u===-1?0:v.length-u-1
w=Math.min(w,3)
$.lj=w
t=C.ef(Math.pow(10,w))
w=D.m.a3(D.k.dr(e*t),t)
$.Hu=w
A.f2d($.lj,w)
s=A.eeY(d,A.fa_(),new A.bsV())
if($.ekh==s){w=$.eki
w.toString
return w}else{w=$.egw().h(0,s)
$.eki=w
$.ekh=s
w.toString
return w}},
bsV:function bsV(){},
cC(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){return new A.Zg(l,f,i,n,s,q,k,h,p,j,m,e,d,g)},
Zg:function Zg(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.ax=p
_.ay=q},
eMu(d){return A.elo(d,new A.bAk(),null,!1,!1,null)},
eMv(d,e,f){return A.elo(e,new A.bAl(),d,!0,!0,f)},
elo(a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=A.eeY(a2,A.ex4(),null)
a1.toString
w=$.egv().h(0,a1)
v=w.e
u=$.egp()
if(a7==null)a7=w.ay
t=a6?$.eEm().h(0,a7):null
if(t==null)t=a7
s=a3.$1(w)
r=w.r
if(s==null)r=new A.aEG(r,a4)
else{r=new A.aEG(r,a4)
new A.bAj(w,new A.bRQ(s),a5,t,a7,r).bLR()}q=r.b
p=r.a
o=r.d
n=r.c
m=r.e
l=D.k.a6(Math.log(m)/$.eD6())
k=r.ax
j=r.f
i=r.r
h=r.w
g=r.x
f=r.y
e=r.z
d=r.Q
a0=r.at
return new A.bAi(p,q,n,o,e,d,r.as,a0,k,a5,i,h,g,f,j,m,l,s,a1,w,r.ay,new C.eB(""),v.charCodeAt(0)-u)},
eMw(d){return $.egv().W(0,d)},
elp(d){var w
d.toString
w=Math.abs(d)
if(w<10)return 1
if(w<100)return 2
if(w<1000)return 3
if(w<1e4)return 4
if(w<1e5)return 5
if(w<1e6)return 6
if(w<1e7)return 7
if(w<1e8)return 8
if(w<1e9)return 9
if(w<1e10)return 10
if(w<1e11)return 11
if(w<1e12)return 12
if(w<1e13)return 13
if(w<1e14)return 14
if(w<1e15)return 15
if(w<1e16)return 16
if(w<1e17)return 17
if(w<1e18)return 18
return 19},
bAi:function bAi(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2){var _=this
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
_.as=!1
_.at=p
_.ax=!1
_.ay=q
_.ch=r
_.db=!1
_.dx=s
_.dy=t
_.fr=u
_.fx=v
_.fy=w
_.k1=a0
_.k2=a1
_.k4=a2},
bAk:function bAk(){},
bAl:function bAl(){},
bAm:function bAm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aEG:function aEG(d,e){var _=this
_.a=d
_.d=_.c=_.b=""
_.e=1
_.f=0
_.r=40
_.w=1
_.x=3
_.y=0
_.Q=_.z=3
_.ax=_.at=_.as=!1
_.ay=e},
bAj:function bAj(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.w=_.r=!1
_.x=-1
_.Q=_.z=_.y=0
_.as=-1},
bRQ:function bRQ(d){this.a=d
this.b=0},
ecb(d){var w,v=d.length
if(v<3)return-1
w=d[2]
if(w==="-"||w==="_")return 2
if(v<4)return-1
v=d[3]
if(v==="-"||v==="_")return 3
return-1},
f1w(d){var w
if(d.length<5)return-1
w=d[4]
if(w==="-"||w==="_")return 4
return-1},
ed2(d){var w,v,u,t
if(d==null){if(A.evI()==null)$.ess="en_US"
w=A.evI()
w.toString
return w}if(d==="C")return"en_ISO"
if(d.length<5)return d
v=A.ecb(d)
if(v===-1)return d
u=D.b.Z(d,0,v)
t=D.b.aw(d,v+1)
if(t.length<=3)t=t.toUpperCase()
return u+"_"+t},
eeY(d,e,f){var w,v,u
if(e.$1(d))return d
w=[A.f7U(),A.f7X(),A.f7W(),A.f7V(),new A.e5p(),new A.e5q(),new A.e5r()]
for(v=0;v<7;++v){u=w[v].$1(d)
if(e.$1(u))return u}return(f==null?A.f7T():f).$1(d)},
f2_(d){throw C.y(C.d4('Invalid locale "'+d+'"',null))},
edo(d){switch(d){case"iw":return"he"
case"he":return"iw"
case"fil":return"tl"
case"tl":return"fil"
case"id":return"in"
case"in":return"id"
case"no":return"nb"
case"nb":return"no"}return d},
ewF(d){var w,v
if(d==="invalid")return"in"
w=d.length
if(w<2)return d
v=A.ecb(d)
if(v===-1)if(w<4)return d.toLowerCase()
else return d
return D.b.Z(d,0,v).toLowerCase()},
f8e(d){var w,v,u,t
if(d.length<10)return d
w=A.ecb(d)
if(w===-1)return d
v=D.b.Z(d,0,w)
u=D.b.aw(d,w+1)
t=D.b.aw(u,A.f1w(u)+1)
if(t.length<=3)t=t.toUpperCase()
return v+"_"+t},
e5p:function e5p(){},
e5q:function e5q(){},
e5r:function e5r(){},
eYY(){return B.dE},
f2d(d,e){if(e===0){$.dTR=0
return}while(D.m.a3(e,10)===0){e=D.k.dr(e/10);--d}$.dTR=e},
eXy(){if($.kw===1&&$.lj===0)return B.dJ
return B.dE},
eXq(){if($.jY===1)return B.dJ
return B.dE},
eXt(){if($.kw===0||$.jY===1)return B.dJ
return B.dE},
eXu(){var w,v,u=$.jY
if(u===0)return B.Ss
if(u===1)return B.dJ
if(u===2)return B.t4
if(D.c.k(C.a([3,4,5,6,7,8,9,10],x.t),D.k.a3($.jY,100)))return B.ke
w=J.iv(89,x.S)
for(v=0;v<89;++v)w[v]=v+11
if(D.c.k(w,D.k.a3($.jY,100)))return B.jO
return B.dE},
eXE(){var w,v=$.jY,u=D.k.a3(v,10)
if(u===1&&D.k.a3(v,100)!==11)return B.dJ
if(u===2||u===3||u===4){w=D.k.a3(v,100)
w=!(w===12||w===13||w===14)}else w=!1
if(w)return B.ke
w=!0
if(u!==0)if(u!==5)if(u!==6)if(u!==7)if(u!==8)if(u!==9){v=D.k.a3(v,100)
v=v===11||v===12||v===13||v===14}else v=w
else v=w
else v=w
else v=w
else v=w
else v=w
if(v)return B.jO
return B.dE},
eXK(){var w,v=$.jY,u=D.k.a3(v,10)
if(u===1){w=D.k.a3(v,100)
w=!(w===11||w===71||w===91)}else w=!1
if(w)return B.dJ
if(u===2){v=D.k.a3(v,100)
v=!(v===12||v===72||v===92)}else v=!1
if(v)return B.t4
if(u===3||u===4||u===9){v=x.t
v=!(D.c.k(C.a([10,11,12,13,14,15,16,17,18,19],v),D.k.a3($.jY,100))||D.c.k(C.a([70,71,72,73,74,75,76,77,78,79],v),D.k.a3($.jY,100))||D.c.k(C.a([90,91,92,93,94,95,96,97,98,99],v),D.k.a3($.jY,100)))}else v=!1
if(v)return B.ke
v=$.jY
if(v!==0&&D.k.a3(v,1e6)===0)return B.jO
return B.dE},
eXM(){var w,v,u=$.lj===0
if(u){w=$.kw
w=D.m.a3(w,10)===1&&D.m.a3(w,100)!==11}else w=!1
if(!w){w=$.Hu
w=D.m.a3(w,10)===1&&D.m.a3(w,100)!==11}else w=!0
if(w)return B.dJ
w=!1
if(u){u=$.kw
v=D.m.a3(u,10)
if(v===2||v===3||v===4){u=D.m.a3(u,100)
u=!(u===12||u===13||u===14)}else u=w}else u=w
if(!u){u=$.Hu
w=D.m.a3(u,10)
if(w===2||w===3||w===4){u=D.m.a3(u,100)
u=!(u===12||u===13||u===14)}else u=!1}else u=!0
if(u)return B.ke
return B.dE},
eXY(){var w=$.kw
if(w===1&&$.lj===0)return B.dJ
if(w!==0&&D.m.a3(w,1e6)===0&&$.lj===0)return B.jO
return B.dE},
eYK(){var w=$.kw
if(w===1&&$.lj===0)return B.dJ
if((w===2||w===3||w===4)&&$.lj===0)return B.ke
if($.lj!==0)return B.jO
return B.dE},
eYL(){var w=$.jY
if(w===0)return B.Ss
if(w===1)return B.dJ
if(w===2)return B.t4
if(w===3)return B.ke
if(w===6)return B.jO
return B.dE},
eYM(){if($.jY!==1)if($.dTR!==0){var w=$.kw
w=w===0||w===1}else w=!1
else w=!0
if(w)return B.dJ
return B.dE},
eZb(){if($.jY===1)return B.dJ
var w=$.kw
if(w!==0&&D.m.a3(w,1e6)===0&&$.lj===0)return B.jO
return B.dE},
eYc(){var w,v,u=$.lj===0
if(u){w=$.kw
w=w===1||w===2||w===3}else w=!1
v=!0
if(!w){if(u){w=D.m.a3($.kw,10)
w=!(w===4||w===6||w===9)}else w=!1
if(!w)if(!u){u=D.m.a3($.Hu,10)
u=!(u===4||u===6||u===9)}else u=!1
else u=v}else u=v
if(u)return B.dJ
return B.dE},
eZx(){var w=$.kw,v=w!==0
if(!v||w===1)return B.dJ
if(v&&D.m.a3(w,1e6)===0&&$.lj===0)return B.jO
return B.dE},
eZA(){var w=$.jY
if(w===1)return B.dJ
if(w===2)return B.t4
if(w===3||w===4||w===5||w===6)return B.ke
if(w===7||w===8||w===9||w===10)return B.jO
return B.dE},
f_1(){var w,v=$.kw
if(!(v===1&&$.lj===0))w=v===0&&$.lj!==0
else w=!0
if(w)return B.dJ
if(v===2&&$.lj===0)return B.t4
return B.dE},
eZq(){var w=$.kw
if(w===0||w===1)return B.dJ
return B.dE},
f_P(){var w,v=$.dTR
if(v===0){w=$.kw
w=D.m.a3(w,10)===1&&D.m.a3(w,100)!==11}else w=!1
if(!w)v=D.m.a3(v,10)===1&&D.m.a3(v,100)!==11
else v=!0
if(v)return B.dJ
return B.dE},
eXr(){var w=$.jY
if(w===0||w===1)return B.dJ
return B.dE},
f08(){if(D.k.a3($.jY,10)===1&&!D.c.k(C.a([11,12,13,14,15,16,17,18,19],x.t),D.k.a3($.jY,100)))return B.dJ
var w=x.t
if(D.c.k(C.a([2,3,4,5,6,7,8,9],w),D.k.a3($.jY,10))&&!D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.k.a3($.jY,100)))return B.ke
if($.Hu!==0)return B.jO
return B.dE},
f09(){var w,v,u=!0
if(D.k.a3($.jY,10)!==0){w=x.t
if(!D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.k.a3($.jY,100)))u=$.lj===2&&D.c.k(C.a([11,12,13,14,15,16,17,18,19],w),D.m.a3($.Hu,100))}if(u)return B.Ss
u=$.jY
w=!0
if(!(D.k.a3(u,10)===1&&D.k.a3(u,100)!==11)){u=$.lj===2
if(u){v=$.Hu
v=D.m.a3(v,10)===1&&D.m.a3(v,100)!==11}else v=!1
if(!v)u=!u&&D.m.a3($.Hu,10)===1
else u=w}else u=w
if(u)return B.dJ
return B.dE},
f0j(){if($.lj===0){var w=$.kw
w=D.m.a3(w,10)===1&&D.m.a3(w,100)!==11}else w=!1
if(!w){w=$.Hu
w=D.m.a3(w,10)===1&&D.m.a3(w,100)!==11}else w=!0
if(w)return B.dJ
return B.dE},
f0n(){var w=$.jY
if(w===1)return B.dJ
if(w===2)return B.t4
if(w===0||D.c.k(C.a([3,4,5,6,7,8,9,10],x.t),D.k.a3($.jY,100)))return B.ke
if(D.c.k(C.a([11,12,13,14,15,16,17,18,19],x.t),D.k.a3($.jY,100)))return B.jO
return B.dE},
f0O(){var w,v,u,t=$.kw,s=t===1
if(s&&$.lj===0)return B.dJ
w=$.lj===0
v=!1
if(w){u=D.m.a3(t,10)
if(u===2||u===3||u===4){v=D.m.a3(t,100)
v=!(v===12||v===13||v===14)}}if(v)return B.ke
v=!1
if(w)if(!s){s=D.m.a3(t,10)
s=s===0||s===1}else s=v
else s=v
v=!0
if(!s){if(w){s=D.m.a3(t,10)
s=s===5||s===6||s===7||s===8||s===9}else s=!1
if(!s)if(w){t=D.m.a3(t,100)
t=t===12||t===13||t===14}else t=!1
else t=v}else t=v
if(t)return B.jO
return B.dE},
f0Y(){var w=$.kw,v=w!==0
if(!v||w===1)return B.dJ
if(v&&D.m.a3(w,1e6)===0&&$.lj===0)return B.jO
return B.dE},
f0k(){var w,v,u,t,s
if($.kw===1&&$.lj===0)return B.dJ
w=!0
if($.lj===0){v=$.jY
if(v!==0)if(v!==1){u=J.iv(19,x.S)
for(t=0;t<19;t=s){s=t+1
u[t]=s}w=D.c.k(u,D.k.a3($.jY,100))}else w=!1}if(w)return B.ke
return B.dE},
f1m(){var w,v,u,t=$.lj===0
if(t){w=$.kw
w=D.m.a3(w,10)===1&&D.m.a3(w,100)!==11}else w=!1
if(w)return B.dJ
w=!1
if(t){v=$.kw
u=D.m.a3(v,10)
if(u===2||u===3||u===4){w=D.m.a3(v,100)
w=!(w===12||w===13||w===14)}}if(w)return B.ke
w=!0
if(!(t&&D.m.a3($.kw,10)===0)){if(t){v=D.m.a3($.kw,10)
v=v===5||v===6||v===7||v===8||v===9}else v=!1
if(!v)if(t){t=D.m.a3($.kw,100)
t=t===11||t===12||t===13||t===14}else t=!1
else t=w}else t=w
if(t)return B.jO
return B.dE},
f1F(){var w=$.jY,v=!0
if(w!==0)if(w!==1)w=$.kw===0&&$.Hu===1
else w=v
else w=v
if(w)return B.dJ
return B.dE},
f1H(){var w,v=$.lj===0
if(v&&D.m.a3($.kw,100)===1)return B.dJ
if(v&&D.m.a3($.kw,100)===2)return B.t4
if(v){w=D.m.a3($.kw,100)
w=w===3||w===4}else w=!1
if(w||!v)return B.ke
return B.dE},
f8w(d){return $.egw().W(0,d)},
yT:function yT(d,e){this.a=d
this.b=e},
aI_:function aI_(d){this.a=d},
f_M(d){return C.em("0000-01-01T"+d)!=null},
f_r(d){return C.em(d+"T00:00:00Z")!=null},
e_3:function e_3(){},
e_4:function e_4(){},
e_2:function e_2(){},
e_5:function e_5(){},
pb:function pb(d,e,f){this.c=d
this.a=e
this.b=f},
ekI(d){var w,v=x.g.a(J.r(d,"prefixItems"))
if(v==null)return null
w=J.bI(v,new A.btZ(),x.X)
w=C.I(w,w.$ti.i("at.E"))
return w},
e8w(d){var w=C.c7(J.r(d,"minContains"))
return w==null?null:D.k.ab(w)},
btZ:function btZ(){},
eMx(d){var w=J.r(d,"dependentRequired")
if(x.f.b(w))return J.mJ(w,new A.bAp(),x.N,x.bF)
return null},
bAp:function bAp(){},
jv(d){return d},
bL8(d,e){var w,v,u,t=J.r(d,e)
if(t==null)return null
if(C.hH(t)){w=x.N
v=x.X
if(t)d=C.J(w,v)
else{u=x.z
d=C.a7(["not",C.J(u,u)],w,v)}return d}return x.G.a(t)},
e9g(d,e){var w=J.r(d,e)
if(x.f.b(w))return J.mJ(w,new A.bL7(),x.N,x.G)
return null},
bL7:function bL7(){},
bKX:function bKX(d,e){this.c=d
this.e=e},
bKY:function bKY(){},
euG(d,e,f){var w,v,u,t,s,r,q,p,o,n,m={},l=J.Q(d),k=C.bh(l.h(d,"$id"))
m.a=e
if(k!=null)if(!(D.b.cU(k,"/")&&D.b.cU(e.gf0(e),"/"+k))){w=e.ao(k)
m.a=w
v=w}else v=e
else v=e
f.$2(d,v)
u=new A.dUl(m,f)
t=new A.dUk(u)
for(v=x.G,s=0;s<4;++s){r=l.h(d,B.cwd[s])
if(r!=null&&v.b(r))for(q=J.af(J.hJ(r));q.t();){p=q.gC(q)
if(v.b(p))u.$1(p)}}for(s=0;s<10;++s){o=l.h(d,B.c67[s])
if(v.b(o))u.$1(o)}for(v=x.j,s=0;s<4;++s){n=l.h(d,B.cv8[s])
if(v.b(n))t.$1(n)}},
bKZ:function bKZ(d,e){this.a=d
this.b=e},
bL0:function bL0(d){this.a=d},
bL_:function bL_(d,e,f){this.a=d
this.b=e
this.c=f},
dUl:function dUl(d,e){this.a=d
this.b=e},
dUk:function dUk(d){this.a=d},
xD(d,e,f,g,h){if(C.hH(d)){if(!d)return new A.tW(!1,new I.m4(C.a([A.kc(B.azL,"Schema is false",f)],x.d),x.Y),new A.mP(C.ar(x.N),C.ar(x.S)))
return new A.tW(!0,B.FS,new A.mP(C.ar(x.N),C.ar(x.S)))}if(x.f.b(d))return A.Fm(J.cL(d,x.N,x.X),e,f,g,h,null)
return new A.tW(!0,B.FS,new A.mP(C.ar(x.N),C.ar(x.S)))},
aI0(d,e,f){var w,v,u,t,s,r=null,q=null,p=null,o=q
if(o==null){u=x.G
o=new A.bKZ(new A.bKX(C.J(x.N,u),new A.bKY()),C.J(x.jJ,u))}w=o
try{u=w
t=p
if(t==null)t=C.di("local://schema",0,null)
s=t.FQ()
u.b.n(0,s,d)
u.bPb(d,s)
v=new A.ahu(d,f,t,u,B.amr,r,C.J(x.jJ,x.l7))
u=A.Fm(d,e,C.a([],x.s),v,C.a([d],x.d),null)
return u.b}finally{if(q==null)w.toString}},
Fm(c6,c7,c8,c9,d0,d1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1=null,c2="$id",c3="$dynamicRef",c4=c9,c5=J.Q(c6)
if(C.bh(c5.h(c6,c2))!=null){s=C.bh(c5.h(c6,c2))
s.toString
if(D.b.cU(s,"/")){s=c9.c
s=D.b.cU(s.gf0(s),"/"+C.n(C.bh(c5.h(c6,c2))))}else s=!1
if(!s){s=C.bh(c5.h(c6,c2))
s.toString
c4=c9.anS(c9.c.ao(s))}}s=x.G
r=C.I(d0,s)
r.push(c6)
q=x.d
w=C.a([],q)
p=d1==null?new A.mP(C.ar(x.N),C.ar(x.S)):d1
if(C.bh(c5.h(c6,"$schema"))!=null)try{o=C.bh(c5.h(c6,"$schema"))
o.toString
v=C.di(o,0,c1)
u=c4.aLs(v)
if(u!=null){t=J.r(u,"$vocabulary")
if(x.f.b(t))c4=c4.aQS(J.cL(t,x.N,x.y))
else c4=c4.aQS(B.amr)}}catch(n){throw n}m=C.bh(c5.h(c6,c3))
if(m!=null){l=A.eOM(c6,m,r,c4)
c5=x.N
if(l!=null){k=l.a
j=l.b
i=A.Fm(k,c7,c8,c4.anS(j),r,c1)
J.e0(w,i.b)
p=p.c2(i.c)
c5=C.c8(c6,c5,x.X)
c5.H(0,c3)
if(c5.a!==0){h=A.Fm(c5,c7,c8,c4,r,p)
J.e0(w,h.b)
p=p.c2(h.c)}c5=w
return new A.tW(J.am(c5)===0,new I.m4(c5,x.Y),p)}else return new A.tW(!1,new I.m4(C.a([A.kc(B.VT,"Failed to resolve dynamic reference: "+m,c8)],q),x.Y),new A.mP(C.ar(c5),C.ar(x.S)))}g=C.bh(c5.h(c6,"$ref"))
if(g!=null){l=A.emA(c6,g,c4.a,c4)
if(l!=null){k=l.a
j=l.b
i=A.Fm(k,c7,c8,c4.anS(j),r,c1)
J.e0(w,i.b)
p=p.c2(i.c)
c5=C.c8(c6,x.N,x.X)
c5.H(0,"$ref")
if(c5.a!==0){h=A.Fm(c5,c7,c8,c4,r,p)
J.e0(w,h.b)
p=p.c2(h.c)}c5=w
return new A.tW(J.am(c5)===0,new I.m4(c5,x.Y),p)}else return new A.tW(!1,new I.m4(C.a([A.kc(B.VT,"Failed to resolve reference: "+g,c8)],q),x.Y),new A.mP(C.ar(x.N),C.ar(x.S)))}f=c5.h(c6,"if")
if(f!=null){e=A.xD(f,c7,c8,c4,r)
if(e.a){p=p.c2(e.c)
d=c5.h(c6,"then")
if(d!=null){a0=A.xD(d,c7,c8,c4,r)
J.e0(w,a0.b)
if(a0.a)p=p.c2(a0.c)}}else{a1=c5.h(c6,"else")
if(a1!=null){a2=A.xD(a1,c7,c8,c4,r)
J.e0(w,a2.b)
if(a2.a)p=p.c2(a2.c)}}}o=x.g
a3=o.a(c5.h(c6,"allOf"))
a3=a3==null?c1:J.dA(a3,x.X)
a4=x.j
if(a4.b(a3)){a5=C.a([],x.kb)
for(a6=C.N(a3),a3=new C.b9(a3,a3.gD(a3),a6.i("b9<b7.E>")),a6=a6.i("b7.E");a3.t();){a7=a3.d
if(a7==null)a7=a6.a(a7)
a8=A.xD(a7,c7,c8,c4,r)
J.e0(w,a8.b)
if(a8.a)a5.push(a8.c)}p=p.aXg(a5)}a3=o.a(c5.h(c6,"anyOf"))
a3=a3==null?c1:J.dA(a3,x.X)
if(a4.b(a3)){a9=C.a([],x.kb)
b0=C.a([],q)
for(q=C.N(a3),a3=new C.b9(a3,a3.gD(a3),q.i("b9<b7.E>")),q=q.i("b7.E"),b1=0;a3.t();){a7=a3.d
if(a7==null)a7=q.a(a7)
a8=A.xD(a7,c7,c8,c4,r)
if(a8.a){++b1
a9.push(a8.c)}else D.c.v(b0,a8.b)}if(b1===0)J.b6(w,A.kc(B.JF,c1,c8))
p=p.aXg(a9)}q=o.a(c5.h(c6,"oneOf"))
q=q==null?c1:J.dA(q,x.X)
if(a4.b(q)){for(a3=C.N(q),q=new C.b9(q,q.gD(q),a3.i("b9<b7.E>")),a3=a3.i("b7.E"),b2=c1,b1=0;q.t();){a7=q.d
if(a7==null)a7=a3.a(a7)
a8=A.xD(a7,c7,c8,c4,r)
if(a8.a){++b1
b2=a8.c}}if(b1!==1)J.b6(w,A.kc(B.JG,"Expected to match exactly one schema, but matched "+b1,c8))
else if(b2!=null)p=p.c2(b2)}b3=c5.h(c6,"not")
if(b3!=null)if(A.xD(b3,c7,c8,c4,r).a)J.b6(w,A.kc(B.aA7,c1,c8))
if(c5.W(c6,"const")){b4=c5.h(c6,"const")
if(!$.b8o().$2(c7,b4))J.b6(w,A.kc(B.azS,"Value does not match const value "+C.n(b4),c8))}q=o.a(c5.h(c6,"enum"))
q=q==null?c1:J.dA(q,x.X)
if(q!=null)if(!q.aO(q,new A.bL2(c7)))J.b6(w,A.kc(B.aA_,"Value is not one of the allowed enum values",c8))
b5=A.eOP(c6,c7,c8,c4,r)
J.e0(w,b5.b)
p=p.c2(b5.c)
if(s.b(c7)){b6=c5.h(c6,"unevaluatedProperties")
if(b6!=null){c5=x.N
b7=C.ar(c5)
for(s=J.df(c7),q=J.af(s.gcb(c7));q.t();){o=q.gC(q)
a3=p.a
if(!a3.k(0,o)){a4=C.I(c8,c5)
a4.push(o)
a8=A.xD(b6,s.h(c7,o),a4,c4,r)
J.e0(w,a8.b)
if(a8.a){a4=a8.c
a3=a3.lf(a4.a)
a4=p.b.lf(a4.b)
p=new A.mP(a3,a4)}b7.E(0,o)}}p.a.v(0,b7)}}else if(a4.b(c7)){b8=c5.h(c6,"unevaluatedItems")
if(b8!=null){b9=C.ar(x.S)
for(c5=J.Q(c7),s=x.N,c0=0;c0<c5.gD(c7);++c0){q=p.b
if(!q.k(0,c0)){o=C.I(c8,s)
o.push(D.m.q(c0))
a8=A.xD(b8,c5.h(c7,c0),o,c4,r)
J.e0(w,a8.b)
if(a8.a){o=a8.c
a3=p.a.lf(o.a)
o=q.lf(o.b)
p=new A.mP(a3,o)}b9.E(0,c0)}}p.b.v(0,b9)}}c5=w
return new A.tW(J.am(c5)===0,new I.m4(c5,x.Y),p)},
eOP(a8,a9,b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=y.H,a3=" is less than minimum of ",a4=A.eOQ(a8,a9),a5=C.a([],x.d),a6=J.Q(a8),a7=a6.h(a8,"type")
if(a7!=null){A:{if(typeof a7=="string"){w=C.a([D.c.hQ(B.agL,new A.bL4(a7))],x.jf)
break A}if(x.j.b(a7)){w=J.bI(a7,new A.bL5(),x.h1).bx(0)
break A}w=C.a([],x.jf)
break A}if(w.length!==0)if(!(D.c.k(w,B.PG)&&a4===B.F1))if(!D.c.k(w,a4)){a6=new C.ab(w,new A.bL6(),C.a3(w).i("ab<1,c>")).a5(0," or ")
a5.push(A.kc(B.azM,"Value `"+C.n(a9)+"` is not of type `"+a6+"`",b0))
return new A.tW(!1,new I.m4(a5,x.Y),new A.mP(C.ar(x.N),C.ar(x.S)))}}switch(a4.a){case 0:return A.eOO(a8,x.G.a(a9),b0,b1,b2)
case 1:return A.eON(a8,x.W.a(a9),b0,b1,b2)
case 2:if(b1.e.h(0,a2)===!0){w=C.c7(a6.h(a8,"maxLength"))
v=w==null?a1:D.k.ab(w)
w=!1
if(v!=null){C.bl(a9)
w=(a9.length===0?D.hj:new C.jV(a9)).gD(0)>v
u=v}else u=a1
if(w)a5.push(A.kc(B.azZ,"String length "+(a9.length===0?D.hj:new C.jV(a9)).gD(0)+" exceeds maximum length of "+C.n(u),b0))
w=C.c7(a6.h(a8,"minLength"))
t=w==null?a1:D.k.ab(w)
w=!1
if(t!=null){C.bl(a9)
w=(a9.length===0?D.hj:new C.jV(a9)).gD(0)<t
s=t}else s=a1
if(w)a5.push(A.kc(B.azY,"String length "+(a9.length===0?D.hj:new C.jV(a9)).gD(0)+a3+C.n(s),b0))
r=C.bh(a6.h(a8,"pattern"))
if(r!=null){w=C.V(r,!0,!1,!1,!1)
C.bl(a9)
if(!w.b.test(a9))a5.push(A.kc(B.aA0,'String does not match pattern "'+r+'"',b0))}}q=C.bh(a6.h(a8,"format"))
if(q!=null){a6=b1.b
p=q}else{p=a1
a6=!1}if(a6){o=$.eEd().h(0,p)
if(o!=null&&!o.$1(C.bl(a9)))a5.push(A.kc(B.aA6,'String does not match format "'+C.n(p)+'"',b0))}break
case 3:case 4:if(b1.e.h(0,a2)===!0){C.i3(a9)
n=C.c7(a6.h(a8,"multipleOf"))
w=!1
if(n!=null){m=A.e7g(A.eiE(D.k.q(a9)),A.eiE(D.k.q(n)))
l=m.a
k=l.a.a3(0,m.b.a)
j=$.ef6()
w=new A.pY(k,l.b).ac(0,j)
w=w!==0
i=n}else i=a1
if(w)a5.push(A.kc(B.aA5,C.n(a9)+" is not a multiple of "+C.n(i),b0))
h=C.c7(a6.h(a8,"maximum"))
if(h!=null){w=a9>h
u=h}else{u=a1
w=!1}if(w)a5.push(A.kc(B.aA2,C.n(a9)+" exceeds maximum of "+C.n(u),b0))
g=C.c7(a6.h(a8,"exclusiveMaximum"))
if(g!=null){w=a9>=g
f=g}else{f=a1
w=!1}if(w)a5.push(A.kc(B.aA4,C.n(a9)+" exceeds exclusive maximum of "+C.n(f),b0))
e=C.c7(a6.h(a8,"minimum"))
if(e!=null){w=a9<e
s=e}else{s=a1
w=!1}if(w)a5.push(A.kc(B.aA1,C.n(a9)+a3+C.n(s),b0))
d=C.c7(a6.h(a8,"exclusiveMinimum"))
if(d!=null){a6=a9<=d
a0=d}else{a0=a1
a6=!1}if(a6)a5.push(A.kc(B.aA3,C.n(a9)+" is less than exclusive minimum of "+C.n(a0),b0))}break
case 5:case 6:break}return new A.tW(a5.length===0,new I.m4(a5,x.Y),new A.mP(C.ar(x.N),C.ar(x.S)))},
eOO(a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=C.a([],x.d),a3=x.N,a4=new A.mP(C.ar(a3),C.ar(x.S))
if(a8.e.h(0,y.H)===!0){w=J.Q(a5)
v=C.c7(w.h(a5,"minProperties"))
u=v==null?a1:D.k.ab(v)
if(u!=null){v=J.am(J.ie(a6))<u
t=u}else{t=a1
v=!1}if(v)a2.push(A.kc(B.azP,"There should be at least "+C.n(t)+" properties. Only "+J.am(J.ie(a6))+" were found",a7))
v=C.c7(w.h(a5,"maxProperties"))
s=v==null?a1:D.k.ab(v)
if(s!=null){v=J.am(J.ie(a6))>s
r=s}else{r=a1
v=!1}if(v)a2.push(A.kc(B.azQ,"Exceeded maxProperties limit of "+C.n(r)+" ("+J.am(J.ie(a6))+")",a7))
w=x.g.a(w.h(a5,"required"))
w=w==null?a1:J.dA(w,a3)
w=J.af(w==null?D.t:w)
v=J.df(a6)
while(w.t()){q=w.gC(w)
if(!v.W(a6,q))a2.push(A.kc(B.JE,'Required property "'+q+'" is missing',a7))}p=A.eMx(a5)
if(p!=null)for(w=new C.bx(p,C.N(p).i("bx<1,2>")).gT(0);w.t();){o=w.d
q=o.a
if(v.W(a6,q))for(n=J.af(o.b);n.t();){m=n.gC(n)
if(!v.W(a6,m))a2.push(A.kc(B.azN,'Property "'+m+'" is required because property "'+q+'" is present.',a7))}}}l=A.e9g(a5,"dependentSchemas")
if(l!=null)for(w=new C.bx(l,C.N(l).i("bx<1,2>")).gT(0),v=J.df(a6);w.t();){o=w.d
if(v.W(a6,o.a)){k=A.xD(o.b,a6,a7,a8,a9)
D.c.v(a2,k.b)
q=k.c
n=a4.a.lf(q.a)
q=a4.b.lf(q.b)
a4=new A.mP(n,q)}}j=C.ar(a3)
i=A.e9g(a5,"properties")
if(i!=null)for(w=new C.bx(i,C.N(i).i("bx<1,2>")).gT(0),v=J.df(a6);w.t();){o=w.d
q=o.a
if(v.W(a6,q)){n=C.I(a7,a3)
n.push(q)
j.E(0,q)
k=A.Fm(o.b,v.h(a6,q),n,a8,a9,a1)
D.c.v(a2,k.b)
q=k.c
n=a4.a.lf(q.a)
q=a4.b.lf(q.b)
a4=new A.mP(n,q)}}h=A.e9g(a5,"patternProperties")
if(h!=null)for(w=new C.bx(h,C.N(h).i("bx<1,2>")).gT(0),v=J.df(a6);w.t();){o=w.d
g=C.V(o.a,!0,!1,!1,!1)
for(q=J.af(v.gcb(a6)),n=g.b,m=o.b;q.t();){f=q.gC(q)
if(n.test(f)){e=C.I(a7,a3)
e.push(f)
j.E(0,f)
k=A.Fm(m,v.h(a6,f),e,a8,a9,a1)
D.c.v(a2,k.b)
f=k.c
e=a4.a.lf(f.a)
f=a4.b.lf(f.b)
a4=new A.mP(e,f)}}}d=A.bL8(a5,"propertyNames")
if(d!=null)for(w=J.af(J.ie(a6));w.t();){k=A.Fm(d,w.gC(w),a7,a8,a9,a1)
D.c.v(a2,k.b)
v=k.c
q=a4.a.lf(v.a)
v=a4.b.lf(v.b)
a4=new A.mP(q,v)}for(w=J.df(a6),v=J.af(w.gcb(a6));v.t();){q=v.gC(v)
if(j.k(0,q))continue
a0=A.bL8(a5,"additionalProperties")
if(a0!=null){n=C.I(a7,a3)
n.push(q)
k=A.Fm(a0,w.h(a6,q),n,a8,a9,a1)
if(!k.a)a2.push(A.kc(B.azO,'Additional property "'+q+'" is not allowed.',n))
D.c.v(a2,k.b)
n=k.c
m=a4.a.lf(n.a)
n=a4.b.lf(n.b)
a4=new A.mP(m,n)
j.E(0,q)}}a4.a.v(0,j)
return new A.tW(a2.length===0,new I.m4(a2,x.Y),a4)},
eON(a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=y.H,e=null,d=" valid items, but found ",a0=C.a([],x.d),a1=C.ar(x.S),a2=a6.e
if(a2.h(0,f)===!0){w=J.Q(a3)
v=C.c7(w.h(a3,"minItems"))
u=v==null?e:D.k.ab(v)
if(u!=null){v=J.am(a4)<u
t=u}else{t=e
v=!1}if(v)a0.push(A.kc(B.azR,"List has "+J.am(a4)+" items, but must have at least "+C.n(t),a5))
v=C.c7(w.h(a3,"maxItems"))
s=v==null?e:D.k.ab(v)
if(s!=null){v=J.am(a4)>s
r=s}else{r=e
v=!1}if(v)a0.push(A.kc(B.azT,"List has "+J.am(a4)+" items, but must have less than "+C.n(r),a5))
if(C.je(w.h(a3,"uniqueItems"))===!0){q=C.jG($.b8o(),$.eEb(),x.X)
for(w=J.af(a4);w.t();)if(!q.E(0,w.gC(w))){a0.push(A.kc(B.azU,"List contains duplicate items",a5))
break}}}p=A.bL8(a3,"contains")
if(p!=null){o=C.a([],x.t)
for(w=J.Q(a4),n=0;n<w.gD(a4);++n)if(A.xD(p,w.h(a4,n),a5,a6,a7).a)o.push(n)
for(w=o.length,m=0;m<o.length;o.length===w||(0,C.K)(o),++m)a1.E(0,o[m])
if(a2.h(0,f)===!0){l=o.length
if(l===0)if(A.e8w(a3)!=null){a2=A.e8w(a3)
a2.toString
a2=a2>0}else a2=!0
else a2=!1
if(a2)a0.push(A.kc(B.azV,"Array does not contain a valid item",a5))
k=A.e8w(a3)
if(k!=null){a2=l<k
t=k}else{t=e
a2=!1}if(a2)a0.push(A.kc(B.azW,"Array must contain at least "+C.n(t)+d+l,a5))
a2=C.c7(J.r(a3,"maxContains"))
j=a2==null?e:D.k.ab(a2)
if(j!=null){a2=l>j
r=j}else{r=e
a2=!1}if(a2)a0.push(A.kc(B.azX,"Array must contain at most "+C.n(r)+d+l,a5))}}i=A.ekI(a3)
if(i!=null){a2=J.Q(a4)
w=x.N
n=0
for(;;){if(!(n<i.length&&n<a2.gD(a4)))break
a1.E(0,n)
v=C.I(a5,w)
v.push(D.m.q(n))
D.c.v(a0,A.xD(i[n],a2.h(a4,n),v,a6,a7).b);++n}}h=A.bL8(a3,"items")
if(h!=null){a2=A.ekI(a3)
g=a2==null?e:a2.length
if(g==null)g=0
for(a2=J.Q(a4),w=x.N,n=g;n<a2.gD(a4);++n){a1.E(0,n)
v=C.I(a5,w)
v.push(D.m.q(n))
D.c.v(a0,A.xD(h,a2.h(a4,n),v,a6,a7).b)}}a2=A.e6q(a1,e)
return new A.tW(a0.length===0,new I.m4(a0,x.Y),a2)},
eOQ(d,e){if(x.f.b(e))return B.a5O
if(x.j.b(e))return B.a5L
if(typeof e=="string")return B.a5P
if(C.jL(e))return B.F1
if(typeof e=="number"){if(e%1===0)return B.F1
return B.PG}if(C.hH(e))return B.a5M
if(e==null)return B.a5N
throw C.y(C.aX("Unknown JSON type for value: "+C.n(e)))},
emA(d,e,f,g){var w,v,u=g.c.ao(e)
try{w=g.aLs(u)
if(w==null)return null
return new C.W(w,u)}catch(v){throw v}},
eOM(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=A.emA(d,e,D.c.gam(f),g)
if(l==null)return null
w=l.a
v=x.G.b(w)
u=null
if(v){t=l.b
u=t
s=w}else s=null
if(!v)throw C.y(C.aX("Pattern matching error"))
r=u.glD()
if(r.length===0||D.b.R(r,"/"))return l
if(C.bh(J.r(s,"$dynamicAnchor"))!==r)return l
for(v=f.length,q=g.d,p=0;p<f.length;f.length===v||(0,C.K)(f),++p){o=f[p]
if(C.bh(J.r(o,"$id"))!=null){n=A.eOL(d,r,o)
if(n!=null){m=q.b1r(o)
if(m!=null)return new C.W(n,m.aZ0(0,r))}}}return l},
eOL(d,e,f){var w={}
w.a=null
new A.bL1(w,C.ar(x.G),e).$2$isRootOfResource(f,!0)
return w.a},
ahu:function ahu(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bL2:function bL2(d){this.a=d},
bL4:function bL4(d){this.a=d},
bL5:function bL5(){},
bL3:function bL3(d){this.a=d},
bL6:function bL6(){},
bL1:function bL1(d,e,f){this.a=d
this.b=e
this.c=f},
kc(d,e,f){var w,v=C.J(x.N,x.X)
v.n(0,"error",d.b)
w=C.a(f.slice(0),C.a3(f))
v.n(0,"path",w)
if(e!=null)v.n(0,"details",e)
return v},
aLy(d){return D.c.hQ(B.c9X,new A.c1t(d))},
epb(d){return J.dA(x.j.a(J.r(d,"path")),x.N)},
aLz(d){var w,v=J.Q(d)
v=C.bh(v.h(d,"details"))!=null?C.n(C.bh(v.h(d,"details"))):A.aLy(d).b
w=A.epb(d)
return v+" at path #root"+new C.ab(w,new A.c1u(),C.N(w).i("ab<b7.E,c>")).a5(0,"")},
hv:function hv(d,e){this.a=d
this.b=e},
c1t:function c1t(d){this.a=d},
c1u:function c1u(){},
e6q(d,e){var w=e==null?C.ar(x.N):e
return new A.mP(w,d)},
mP:function mP(d,e){this.a=d
this.b=e},
tW:function tW(d,e,f){this.a=d
this.b=e
this.c=f},
fau(d){var w,v
if($.xH===0||$.b6F!==0)return
w=d.r
v=$.evD
if(w!==v){d.r=v
w=d.w
w===$&&C.e()
$.dWi=new A.bcw(d,w,d.x,$.dWi)}},
fat(){var w,v,u=$.dWi
$.dWi=null
while(u!=null){w=u.a
v=w.w
v===$&&C.e()
if(J.E(v,u.b))w.x=u.c
u=u.d}},
dZr(){var w,v,u,t,s,r,q,p=$.xH
if(p>1){$.xH=p-1
return}w=null
v=!1
A.fat()
while(p=$.dWj,p!=null){u=p
$.dWj=null
$.b6F=$.b6F+1
while(u!=null){r=u.d
u.d=null
u.e&=4294967293
if((u.e&8)===0&&u.aXp())try{u.aop()}catch(q){t=C.a2(q)
s=C.ak(q)
if(!v){w=new A.RC(t,s)
v=!0}}u=r}}$.b6F=0
$.xH=$.xH-1
if(v){p=w
p.toString
A.eeM(p)}},
Dk(d){var w=$.xH
if(w>0)return d.$0()
$.evD=$.ev2=$.ev2+1
$.xH=w+1
try{w=d.$0()
return w}finally{A.dZr()}},
RC:function RC(d,e){this.a=d
this.b=e},
Ac(d,e){var w=null,v=$.e_K
$.avu=$.avu+1
return new A.a8g(d,w,w,w,v-1,w,w,B.avo,w,e.i("a8g<0>"))},
a8g:function a8g(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=4
_.w=null
_.x=!1
_.y=$
_.z=0
_.Lh$=i
_.um$=j
_.c7u$=k
_.nH$=l
_.$ti=m},
aOI:function aOI(){},
ajd:function ajd(){},
ej5(d,e){$.avu=$.avu+1
return new A.aAd(d,null,null)},
aAd:function aAd(d,e,f){var _=this
_.a=d
_.d=_.c=null
_.e=32
_.f=e
_.nH$=f},
bkx:function bkx(d,e){this.a=d
this.b=e},
aQJ:function aQJ(){},
aJ4:function aJ4(){},
aJ5:function aJ5(){},
e5a(){throw C.y(C.i6("Cycle detected"))},
fdr(){throw C.y(C.i6("Out-of-order effect"))},
eeM(d){throw C.y(d)},
bcw:function bcw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aDM:function aDM(){},
bzO:function bzO(){var _=this
_.a=$
_.c=_.b=null
_.d=$
_.f=_.e=null
_.r=$
_.w=null},
rv:function rv(){},
bFX:function bFX(d){this.a=d},
bFY:function bFY(d,e){this.a=d
this.b=e},
bFZ:function bFZ(d){this.a=d},
rz(d,e,f){var w=null
$.avu=$.avu+1
return new A.Ft(w,w,w,B.aOM,d,w,w,B.avo,f.i("Ft<0>"))},
Ft:function Ft(d,e,f,g,h,i,j,k,l){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=!0
_.r=0
_.w=h
_.x=0
_.Lh$=i
_.um$=j
_.c7u$=k
_.$ti=l},
aoW:function aoW(){},
fdY(d,e){var w=A.emu(d,!0)
try{w.aSj(w.by(e))}finally{w.m()}},
eFR(d,e,f){var w,v,u,t,s,r,q,p=C.ar(x.N)
for(w=0;w<14;++w)p.E(0,e[w].a)
v=C.N(f).i("bo<1>")
u=v.i("M.E")
t=p.c7(C.ct(new C.bo(f,v),u))
s=C.ct(new C.bo(f,v),u).c7(p)
if(t.gbA(t)||s.gbA(s))throw C.y(C.aX("Basic catalog "+d+": functions without an implementation "+t.q(0)+", implementations the document does not declare "+s.q(0)+"."))
p=C.a([],x.hL)
for(w=0;w<14;++w){r=e[w]
v=r.a
u=f.h(0,v)
u.toString
q=new A.axy(u,v,r.b,r.c,r.d,r.e,r.f,null)
if(B.dSu.k(0,v)){v=$.egj()
v.a.set(q,B.dS_)}p.push(q)}return p},
b7a(d){var w=d.ac(0,B.bS)
return x.G.a(D.R.bw(0,w>=0?'{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v1_0/common_types.json",\n  "title": "A2UI Common Types",\n  "description": "Common type definitions used across A2UI schemas.",\n  "$defs": {\n    "ComponentId": {\n      "type": "string",\n      "description": "The unique identifier for a component, used for both definitions and references within the same surface.",\n      "pattern": "^[\\\\p{XID_Start}_][\\\\p{XID_Continue}]*$"\n    },\n    "CallId": {\n      "type": "string",\n      "description": "The unique identifier for a function call."\n    },\n    "AccessibilityAttributes": {\n      "type": "object",\n      "description": "Attributes to enhance accessibility when using assistive technologies like screen readers or model understanding.",\n      "properties": {\n        "label": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "A short string, typically 1 to 3 words, used by assistive technologies to convey the purpose or intent of an element. For example, an input field might have an accessible label of \'User ID\' or a button might be labeled \'Submit\'."\n        },\n        "description": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "Additional information provided by assistive technologies about an element such as instructions, format requirements, or result of an action. For example, a mute button might have a label of \'Mute\' and a description of \'Silences notifications about this conversation\'."\n        },\n        "live": {\n          "type": "string",\n          "description": "Controls screen reader announcements for dynamic updates (WAI-ARIA aria-live). \'polite\' waits for user pause; \'assertive\' interrupts immediately for alerts.",\n          "enum": ["off", "polite", "assertive"],\n          "default": "off"\n        },\n        "hidden": {\n          "$ref": "#/$defs/DynamicBoolean",\n          "description": "Hides the element and its children from assistive technologies when true. Default is false."\n        }\n      },\n      "additionalProperties": false\n    },\n    "Extensions": {\n      "type": "object",\n      "description": "Optional extension metadata. Keys MUST be Unicode identifiers (UAX #31). Keys starting with \'a2ui_\' are reserved for official extensions.",\n      "patternProperties": {\n        "^[\\\\p{XID_Start}_][\\\\p{XID_Continue}]*$": {}\n      },\n      "additionalProperties": false\n    },\n    "ComponentCommon": {\n      "type": "object",\n      "properties": {\n        "id": {\n          "$ref": "#/$defs/ComponentId"\n        },\n        "@catalogId": {\n          "type": "string",\n          "description": "The catalog ID for this component, overriding any surface-level default catalogId."\n        },\n        "@accessibility": {\n          "$ref": "#/$defs/AccessibilityAttributes"\n        },\n        "@metadata": {\n          "type": "object",\n          "description": "Optional component-level metadata for vendor extensions.",\n          "properties": {\n            "extensions": {\n              "$ref": "#/$defs/Extensions"\n            }\n          },\n          "additionalProperties": false\n        }\n      },\n      "required": ["id"]\n    },\n    "Child": {\n      "$ref": "#/$defs/ComponentId",\n      "description": "A reference to a single child component ID."\n    },\n    "ChildList": {\n      "oneOf": [\n        {\n          "type": "array",\n          "description": "A static list of child component IDs.",\n          "items": {\n            "$ref": "#/$defs/ComponentId"\n          }\n        },\n        {\n          "type": "object",\n          "description": "A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.",\n          "properties": {\n            "componentId": {\n              "$ref": "#/$defs/ComponentId"\n            },\n            "path": {\n              "type": "string",\n              "description": "The path to the list of component property objects in the data model."\n            }\n          },\n          "required": ["componentId", "path"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "DataBinding": {\n      "type": "object",\n      "properties": {\n        "@path": {\n          "type": "string",\n          "description": "A JSON Pointer path to a value in the data model."\n        }\n      },\n      "required": ["@path"],\n      "additionalProperties": false\n    },\n    "DynamicValue": {\n      "description": "A value that can be a literal, a path, or a function call returning any type.",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "type": "number"\n        },\n        {\n          "type": "boolean"\n        },\n        {\n          "type": "array"\n        },\n        {\n          "type": "object",\n          "propertyNames": {\n            "not": {\n              "pattern": "^@([^@]|$)"\n            }\n          },\n          "not": {\n            "anyOf": [\n              {\n                "required": ["@path"]\n              },\n              {\n                "required": ["@call"]\n              }\n            ]\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicString": {\n      "description": "Represents a string",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicNumber": {\n      "description": "Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number.",\n      "oneOf": [\n        {\n          "type": "number"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicBoolean": {\n      "description": "A boolean value that can be a literal, a path, or a function call returning a boolean or a validation result object (coerced to its \'valid\' boolean).",\n      "oneOf": [\n        {\n          "type": "boolean"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicStringList": {\n      "description": "Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array.",\n      "oneOf": [\n        {\n          "type": "array",\n          "items": {\n            "type": "string"\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "FunctionCommon": {\n      "type": "object",\n      "description": "Baseline envelope properties common to all function calls. Function-specific argument schemas (\'args\') are defined individually by each function in the active catalog.",\n      "properties": {\n        "@call": {\n          "type": "string",\n          "description": "The name of the function to call."\n        },\n        "catalogId": {\n          "type": "string",\n          "description": "The catalog ID for this function, overriding any surface-level default catalogId."\n        }\n      },\n      "required": ["@call"]\n    },\n    "IndexSystemFunction": {\n      "type": "object",\n      "description": "Returns the 0-based index of the current item when rendering a dynamic list from a template. This function MUST ONLY be available when evaluating template items within a list context.",\n      "properties": {\n        "@call": {\n          "const": "@index"\n        },\n        "args": {\n          "type": "object",\n          "properties": {\n            "offset": {\n              "$ref": "#/$defs/DynamicNumber",\n              "description": "Optional. An offset to add to the 0-based index (e.g., 1 for 1-based indexing). Defaults to 0.",\n              "default": 0\n            }\n          },\n          "unevaluatedProperties": false\n        }\n      },\n      "required": ["@call"],\n      "unevaluatedProperties": false,\n      "returnType": "number"\n    },\n    "FunctionCall": {\n      "type": "object",\n      "description": "Invokes a named function, either a reserved system function (such as @index) or a catalog/agent function validated against its resolved catalog.",\n      "allOf": [\n        {\n          "$ref": "#/$defs/FunctionCommon"\n        },\n        {\n          "oneOf": [\n            {\n              "$ref": "#/$defs/IndexSystemFunction"\n            },\n            {\n              "type": "object",\n              "properties": {\n                "@call": {\n                  "type": "string",\n                  "pattern": "^[^@]"\n                },\n                "catalogId": {\n                  "type": "string"\n                },\n                "args": {\n                  "type": "object",\n                  "description": "Arguments passed to the function, validated against the resolved catalog\'s function schema when declared.",\n                  "additionalProperties": true\n                }\n              },\n              "required": ["@call"],\n              "additionalProperties": false\n            }\n          ]\n        }\n      ]\n    },\n    "CheckRule": {\n      "type": "object",\n      "description": "A single validation check rule applied to an input component. The condition function or path evaluates to a structured validation result object or a boolean (which is coerced to a validation result object).",\n      "properties": {\n        "condition": {\n          "description": "Path or function call evaluating to a structured validation result object or a boolean.",\n          "oneOf": [{"$ref": "#/$defs/DataBinding"}, {"$ref": "#/$defs/FunctionCall"}]\n        },\n        "message": {\n          "type": "string",\n          "description": "Optional error message. Overrides the default message returned by a condition function call; used as a fallback when a @path-bound ValidationResult omits message."\n        }\n      },\n      "required": ["condition"],\n      "additionalProperties": false\n    },\n    "Checkable": {\n      "type": "object",\n      "description": "Properties for components that support renderer-side checks.",\n      "properties": {\n        "@checks": {\n          "type": "array",\n          "description": "A list of validation check rules to perform on the component.",\n          "items": {\n            "$ref": "#/$defs/CheckRule"\n          }\n        }\n      }\n    },\n    "Action": {\n      "description": "Defines an interaction handler that can either trigger an agent-side event or execute a local renderer-side function.",\n      "oneOf": [\n        {\n          "type": "object",\n          "description": "Triggers an agent-side event.",\n          "properties": {\n            "event": {\n              "type": "object",\n              "description": "The event to dispatch to the agent.",\n              "properties": {\n                "name": {\n                  "type": "string",\n                  "description": "The name of the action to be dispatched to the agent."\n                },\n                "userMessage": {\n                  "$ref": "#/$defs/DynamicString",\n                  "description": "An optional human-readable message describing the action performed by the user, resolved by the renderer and included in the outbound action message."\n                },\n                "context": {\n                  "type": "object",\n                  "description": "A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.",\n                  "additionalProperties": {\n                    "$ref": "#/$defs/DynamicValue"\n                  }\n                }\n              },\n              "required": ["name"],\n              "additionalProperties": false\n            }\n          },\n          "required": ["event"],\n          "additionalProperties": false\n        },\n        {\n          "type": "object",\n          "description": "Executes a renderer or agent-side function.",\n          "properties": {\n            "functionCall": {\n              "$ref": "#/$defs/FunctionCall"\n            }\n          },\n          "required": ["functionCall"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "Surface": {\n      "title": "Surface Container Component",\n      "description": "The reserved canonical container component representing an A2UI surface. The Surface component is immutable and always has \'child\': \'root\'.",\n      "type": "object",\n      "allowedParents": [],\n      "properties": {\n        "component": {\n          "const": "Surface"\n        },\n        "child": {\n          "const": "root"\n        }\n      },\n      "additionalProperties": false\n    },\n    "FunctionResponse": {\n      "type": "object",\n      "description": "The return response matching a callAgentFunction or callRendererFunction invocation.",\n      "properties": {\n        "functionCallId": {\n          "$ref": "#/$defs/CallId",\n          "description": "The unique ID matching the initiating function call."\n        },\n        "value": {\n          "description": "The return value of the function. For functions with returnType \'void\', set value to null."\n        },\n        "error": {\n          "type": "object",\n          "description": "An error object indicating failure of the function execution.",\n          "properties": {\n            "code": {"type": "string"},\n            "message": {"type": "string"}\n          },\n          "required": ["code", "message"],\n          "additionalProperties": false\n        }\n      },\n      "required": ["functionCallId"],\n      "oneOf": [{"required": ["value"]}, {"required": ["error"]}],\n      "additionalProperties": false\n    }\n  }\n}\n':'{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "$id": "https://a2ui.org/specification/v0_9/common_types.json",\n  "title": "A2UI Common Types",\n  "description": "Common type definitions used across A2UI schemas.",\n  "$defs": {\n    "ComponentId": {\n      "type": "string",\n      "description": "The unique identifier for a component, used for both definitions and references within the same surface."\n    },\n    "AccessibilityAttributes": {\n      "type": "object",\n      "description": "Attributes to enhance accessibility when using assistive technologies like screen readers.",\n      "properties": {\n        "label": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "A short string, typically 1 to 3 words, used by assistive technologies to convey the purpose or intent of an element. For example, an input field might have an accessible label of \'User ID\' or a button might be labeled \'Submit\'."\n        },\n        "description": {\n          "$ref": "#/$defs/DynamicString",\n          "description": "Additional information provided by assistive technologies about an element such as instructions, format requirements, or result of an action. For example, a mute button might have a label of \'Mute\' and a description of \'Silences notifications about this conversation\'."\n        }\n      }\n    },\n    "ComponentCommon": {\n      "type": "object",\n      "properties": {\n        "id": {\n          "$ref": "#/$defs/ComponentId"\n        },\n        "accessibility": {\n          "$ref": "#/$defs/AccessibilityAttributes"\n        }\n      },\n      "required": ["id"]\n    },\n    "ChildList": {\n      "oneOf": [\n        {\n          "type": "array",\n          "description": "A static list of child component IDs.",\n          "items": {\n            "$ref": "#/$defs/ComponentId"\n          }\n        },\n        {\n          "type": "object",\n          "description": "A template for generating a dynamic list of children from a data model list. The `componentId` is the component to use as a template.",\n          "properties": {\n            "componentId": {\n              "$ref": "#/$defs/ComponentId"\n            },\n            "path": {\n              "type": "string",\n              "description": "The path to the list of component property objects in the data model."\n            }\n          },\n          "required": ["componentId", "path"],\n          "additionalProperties": false\n        }\n      ]\n    },\n    "DataBinding": {\n      "type": "object",\n      "properties": {\n        "path": {\n          "type": "string",\n          "description": "A JSON Pointer path to a value in the data model."\n        }\n      },\n      "required": ["path"],\n      "additionalProperties": false\n    },\n    "DynamicValue": {\n      "description": "A value that can be a literal, a path, or a function call returning any type.",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "type": "number"\n        },\n        {\n          "type": "boolean"\n        },\n        {\n          "type": "array"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "$ref": "#/$defs/FunctionCall"\n        }\n      ]\n    },\n    "DynamicString": {\n      "description": "Represents a string",\n      "oneOf": [\n        {\n          "type": "string"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "string"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicNumber": {\n      "description": "Represents a value that can be either a literal number, a path to a number in the data model, or a function call returning a number.",\n      "oneOf": [\n        {\n          "type": "number"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "number"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicBoolean": {\n      "description": "A boolean value that can be a literal, a path, or a function call returning a boolean.",\n      "oneOf": [\n        {\n          "type": "boolean"\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "boolean"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "DynamicStringList": {\n      "description": "Represents a value that can be either a literal array of strings, a path to a string array in the data model, or a function call returning a string array.",\n      "oneOf": [\n        {\n          "type": "array",\n          "items": {\n            "type": "string"\n          }\n        },\n        {\n          "$ref": "#/$defs/DataBinding"\n        },\n        {\n          "allOf": [\n            {\n              "$ref": "#/$defs/FunctionCall"\n            },\n            {\n              "properties": {\n                "returnType": {\n                  "const": "array"\n                }\n              }\n            }\n          ]\n        }\n      ]\n    },\n    "FunctionCall": {\n      "type": "object",\n      "description": "Invokes a named function on the client.",\n      "properties": {\n        "call": {\n          "type": "string",\n          "description": "The name of the function to call."\n        },\n        "args": {\n          "type": "object",\n          "description": "Arguments passed to the function.",\n          "additionalProperties": {\n            "anyOf": [\n              {\n                "$ref": "#/$defs/DynamicValue"\n              },\n              {\n                "type": "object",\n                "description": "A literal object argument (e.g. configuration)."\n              }\n            ]\n          }\n        },\n        "returnType": {\n          "type": "string",\n          "description": "The expected return type of the function call.",\n          "enum": ["string", "number", "boolean", "array", "object", "any", "void"],\n          "default": "boolean"\n        }\n      },\n      "required": ["call"],\n      "oneOf": [{"$ref": "catalog.json#/$defs/anyFunction"}]\n    },\n    "CheckRule": {\n      "type": "object",\n      "description": "A single validation rule applied to an input component.",\n      "properties": {\n        "condition": {\n          "$ref": "#/$defs/DynamicBoolean"\n        },\n        "message": {\n          "type": "string",\n          "description": "The error message to display if the check fails."\n        }\n      },\n      "required": ["condition", "message"],\n      "additionalProperties": false\n    },\n    "Checkable": {\n      "type": "object",\n      "description": "Properties for components that support client-side checks.",\n      "properties": {\n        "checks": {\n          "type": "array",\n          "description": "A list of checks to perform. These are function calls that must return a boolean indicating validity.",\n          "items": {\n            "$ref": "#/$defs/CheckRule"\n          }\n        }\n      }\n    },\n    "Action": {\n      "description": "Defines an interaction handler that can either trigger a server-side event or execute a local client-side function.",\n      "oneOf": [\n        {\n          "type": "object",\n          "description": "Triggers a server-side event.",\n          "properties": {\n            "event": {\n              "type": "object",\n              "description": "The event to dispatch to the server.",\n              "properties": {\n                "name": {\n                  "type": "string",\n                  "description": "The name of the action to be dispatched to the server."\n                },\n                "context": {\n                  "type": "object",\n                  "description": "A JSON object containing the key-value pairs for the action context. Values can be literals or paths. Use literal values unless the value must be dynamically bound to the data model. Do NOT use paths for static IDs.",\n                  "additionalProperties": {\n                    "$ref": "#/$defs/DynamicValue"\n                  }\n                }\n              },\n              "required": ["name"],\n              "additionalProperties": false\n            }\n          },\n          "required": ["event"],\n          "additionalProperties": false\n        },\n        {\n          "type": "object",\n          "description": "Executes a local client-side function.",\n          "properties": {\n            "functionCall": {\n              "$ref": "#/$defs/FunctionCall"\n            }\n          },\n          "required": ["functionCall"],\n          "additionalProperties": false\n        }\n      ]\n    }\n  }\n}\n',null))},
xL(d,e){var w,v
if(d.length===0)return!1
w=e&&D.b.R(d,"@")?D.b.aw(d,1):d
if(w.length===0)return!1
v=$.eE1()
return v.b.test(w)},
eLL(d,e){var w
if(x.f.b(d)){w=J.r(d,"version")
if(typeof w=="string"){if(w==="1.0"||w==="v1.0")return"1.0"
if(B.dRz.k(0,w))return w}}return e==="1.0"||e==="v1.0"?"1.0":e},
el1(d,e){var w,v,u,t,s=x.f
if(!s.b(d))return null
for(w=J.Q(d),v=0;v<6;++v){u=w.h(d,B.cju[v])
if(s.b(u)){t=J.r(u,e)
if(typeof t=="string"&&t.length!==0)return t}}return null},
eLI(d,e,f){var w
if(f)return d instanceof A.pK?d.b:"INVALID_FUNCTION_CALL"
if(d instanceof A.Av)return"CATALOG_NOT_FOUND"
if(!(d instanceof A.a62))if(d instanceof A.VR){w=d.a
w=D.b.k(w,"Circular reference")||D.b.k(w,"Self-reference")}else w=!1
else w=!0
if(w)return"RECURSION_LIMIT_EXCEEDED"
if(d instanceof A.VR)return"INTEGRITY_ERROR"
if(d instanceof A.VS)return"STATE_ERROR"
if(d instanceof A.mK)return"EXECUTION_ERROR"
if(d instanceof A.mf)return A.eLJ(d,e)
return d.b},
eLJ(d,e){var w,v="VALIDATION_FAILED",u=d.b
if(u==="UNALLOWED_PARENT"||u==="UNALLOWED_CHILD"){w=!0
if(e!=="1.0")if(e!=="v1.0")w=A.ede(e,"1.0")>=0
return w?u:v}u=d.f
return(u!=null&&u.length!==0?u:null)!=null?v:"SCHEMA_VALIDATION_FAILED"},
eLK(d,e){var w
if(!B.dRg.k(0,e))return null
if(d instanceof A.mf){w=d.f
w=w!=null&&w.length!==0?w:null
return w==null?"/":w}if(d instanceof A.VO){w=d.f
w=w.length!==0?w:null
return w==null?"/":w}return"/"},
f80(d){var w=J.r(d,"$ref")
return typeof w=="string"&&D.b.cU(w,"/$defs/DynamicBoolean")},
edb(d,e){var w,v,u,t,s,r,q,p,o,n,m=x.f
if(!m.b(d))return e
if(A.f80(d))return A.eda(e)
if(e==null)return e
w=J.Q(d)
v=w.h(d,"items")
if(m.b(v)&&x.j.b(e)){u=[]
for(m=J.af(e),t=!1;m.t();){s=m.gC(m)
r=A.edb(v,s)
if(r==null?s!=null:r!==s)t=!0
u.push(r)}return t?u:e}q=w.h(d,"properties")
if(m.b(q)&&m.b(e)){u=C.J(x.N,x.X)
for(m=J.dr(e),m=m.gT(m),w=J.Q(q),t=!1;m.t();){p=m.gC(m)
o=p.a
n=w.h(q,o)
p=p.b
r=A.edb(n,p)
if(r==null?p!=null:r!==p)t=!0
u.n(0,J.a_(o),r)}return t?u:e}return e},
ewY(d,e,f){if(d==null)return f
return J.E(d,e)},
a7a(d,e){var w=$.ef2().x.h(0,d)
return new A.k5(e,d,w.b,w.c,w.d)},
f3q(d,e,f,g){var w,v,u=null,t=A.eih(f,"child"),s=t==null?D.ba:g.$1(t),r=J.Q(f),q=!J.E(r.h(f,"isValid"),!1)?A.eHe(f,"action"):u
switch(A.OD(r.h(f,"variant"))){case"primary":w=C.cE(s,u,q,u)
break
case"borderless":w=C.du(s,u,u,u,q,u,u)
break
default:w=C.f7(s,u,q,u)
break}v=!J.E(r.h(f,"isValid"),!1)?u:C.eU(A.eHi(f))
return v==null?w:C.pA(w,v)},
f3r(d,e,f,g){var w=null,v=A.eih(f,"child")
return C.uu(new C.B(D.dT,v==null?w:g.$1(v),w),w,w,w,w)},
f3s(d,e,f,g){return A.ew2(D.C,f)},
f3t(d,e,f,g){return A.OD(J.r(f,"axis"))==="vertical"?B.c37:N.MJ},
f3u(d,e,f,g){return A.ew2(D.a9,f)},
OD(d){var w,v=d instanceof A.m0?d.a:d
A:{if(typeof v=="string"){w=v
break A}if(typeof v=="number"){w=A.eHd(v)
break A}if(C.hH(v)){w=C.n(v)
break A}w=null
break A}return w},
eHg(d){var w,v=d instanceof A.m0?d.a:d
A:{if(typeof v=="number"){w=v
break A}w=null
break A}return w},
eHf(d){var w,v=d instanceof A.m0?d.a:d
A:{if(C.hH(v)){w=v
break A}w=A.aLA(v)
break A}return w},
eHd(d){var w
if(C.jL(d))return C.n(d)
if(d===0)return"0"
w=D.k.q(d)
return D.b.cU(w,".0")?D.b.Z(w,0,w.length-2):w},
eHe(d,e){var w,v=J.r(d,e)
A:{if(x.hC.b(v)){w=v
break A}w=null
break A}return w},
eih(d,e){var w,v=J.r(d,e)
A:{if(x.jn.b(v)){w=v
break A}w=null
break A}return w},
eHh(d,e){var w,v=J.r(d,e)
A:{if(x.j.b(v)){w=J.fs(v,x.jn)
w=C.I(w,w.$ti.i("M.E"))
w.$flags=1
w=w
break A}w=B.ada
break A}return w},
eHi(d){var w,v=J.r(d,"validationErrors")
A:{if(x.j.b(v)){w=J.fs(v,x.N)
w=C.I(w,w.$ti.i("M.E"))
w.$flags=1
w=w
break A}w=D.t
break A}return w},
fdP(d,e){var w,v,u=C.jW(e),t=u==null,s=t?null:u.gf0(u)
if(s==null)s=D.c.gN(e.split("?"))
if(!B.dSh.k(0,s))return null
w=d.ao(s)
v=C.J(x.N,x.z)
t=t?null:u.gjd()
if(t!=null)v.v(0,t)
v.n(0,"janela","1")
return w.uV(0,v)},
ecQ(d){var w=0,v=C.m(x.y),u,t
var $async$ecQ=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:t=A.fdP(C.GK(),d)
if(t==null){u=!1
w=1
break}u=C.ji(t,D.ei,null)
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$ecQ,v)},
fcN(d){var w,v,u,t,s,r,q,p,o,n,m,l,k="responseModalities"
if(d==null)return!1
w=d.h(0,"generationConfig")
if(!J.E(d.h(0,"model"),"models/gemini-live-1")||!x.f.b(w))return!1
v=J.Q(w)
u=v.h(w,"speechConfig")
t=x.f
s=t.b(u)
r=s?J.r(u,"voiceConfig"):null
q=t.b(r)?J.r(r,"prebuiltVoiceConfig"):null
p=v.h(w,"thinkingConfig")
o=d.h(0,"realtimeInputConfig")
n=d.h(0,"contextWindowCompression")
m=d.h(0,"systemInstruction")
l=x.j
return l.b(v.h(w,k))&&J.lN(l.a(v.h(w,k)),"AUDIO")&&s&&J.E(J.r(u,"languageCode"),"pt-BR")&&t.b(q)&&J.E(J.r(q,"voiceName"),"Charon")&&t.b(p)&&J.E(J.r(p,"thinkingLevel"),"MINIMAL")&&t.b(o)&&J.E(J.r(o,"turnCoverage"),"TURN_INCLUDES_ONLY_ACTIVITY")&&t.b(n)&&t.b(m)&&t.b(d.h(0,"inputAudioTranscription"))&&t.b(d.h(0,"outputAudioTranscription"))},
b7Y(){var w=0,v=C.m(x.oo),u,t=2,s=[],r,q,p,o,n
var $async$b7Y=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(D.bH.ic(D.bH,C.eeo(),x.B),$async$b7Y)
case 7:C.cw("chat_juridico")
w=8
return C.b(AU.eyQ(),$async$b7Y)
case 8:r=e
q=r.a
p=r.b
u=new C.any(q,p)
w=1
break
t=2
w=6
break
case 4:t=3
n=s.pop()
u=B.dFg
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$b7Y,v)},
edE(){var w=0,v=C.m(x.R),u
var $async$edE=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:u=D.cz
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$edE,v)},
faz(d,e){var w,v,u,t,s
if($.eu_)return
try{t=b.G
w=C.b5v(t.firebase_core)
if(w!=null&&"registerVersion" in w){v=C.b5v(t.sessionStorage)
u="flutterfire-"+d+"-"+e
t=v
if((t==null?null:C.aDd(t,"getItem",u,null,x.X))==null){t=v
if(t!=null)C.aDd(t,"setItem",u,e,x.X)
C.aDd(w,"registerVersion",d,e,x.X)}$.eu_=!0}}catch(s){}},
dYQ(d,e){C.edi(d,e,"firebase_app_check")},
evI(){var w=C.bh($.bd.h(0,B.dXF))
return w==null?$.ess:w},
eyK(d){var w,v=$.o2
$.o2=null
try{w=d.$0()
return w}finally{$.o2=v}}},B,Ay,Az,AA,W,AB,AC,A3,AD,A4,AE,A5,AF,A6,AG,A7,AH,AI,AJ,A8,I,AK,H,A9,AL,AM,Aa,AN,Ab,AO,AP,AQ,Ac,X,AR,AS,AT,AU,AV,Y,Z,Ad,AW,AX,R,AY,AZ,Ae,B_,Af,B0,B1,B2,B3,B4,B5,B6,B7
J=c[1]
C=c[0]
D=c[2]
S=c[799]
T=c[874]
F=c[141]
E=c[1001]
Ag=c[966]
Ah=c[759]
M=c[900]
Ai=c[437]
Aj=c[448]
U=c[803]
Ak=c[439]
Al=c[598]
Am=c[307]
An=c[909]
Ao=c[1009]
Ap=c[177]
Aq=c[474]
Ar=c[572]
As=c[303]
At=c[175]
A_=c[1007]
O=c[773]
Au=c[712]
Av=c[646]
Aw=c[219]
K=c[429]
L=c[1004]
A0=c[405]
Ax=c[972]
A1=c[1002]
P=c[756]
V=c[967]
Q=c[321]
G=c[722]
N=c[975]
A2=c[1008]
A=a.updateHolder(c[33],A)
B=c[1000]
Ay=c[346]
Az=c[655]
AA=c[678]
W=c[1005]
AB=c[555]
AC=c[596]
A3=c[317]
AD=c[683]
A4=c[470]
AE=c[293]
A5=c[831]
AF=c[599]
A6=c[835]
AG=c[455]
A7=c[354]
AH=c[500]
AI=c[447]
AJ=c[952]
A8=c[862]
I=c[119]
AK=c[1006]
H=c[259]
A9=c[320]
AL=c[804]
AM=c[679]
Aa=c[319]
AN=c[506]
Ab=c[318]
AO=c[296]
AP=c[499]
AQ=c[686]
Ac=c[809]
X=c[294]
AR=c[946]
AS=c[224]
AT=c[651]
AU=c[28]
AV=c[261]
Y=c[93]
Z=c[645]
Ad=c[385]
AW=c[193]
AX=c[682]
R=c[604]
AY=c[676]
AZ=c[281]
Ae=c[654]
B_=c[396]
Af=c[469]
B0=c[433]
B1=c[869]
B2=c[902]
B3=c[532]
B4=c[230]
B5=c[246]
B6=c[1003]
B7=c[1010]
A.nb.prototype={
nd(d){var w,v,u=this,t=u.c
if(t===0)return u
w=!u.a
v=u.b
t=A.tZ(t,v)
return new A.nb(t===0?!1:w,v,t)},
bsh(d){var w,v,u,t,s,r,q=this.c
if(q===0)return $.vX()
w=q+d
v=this.b
u=new Uint16Array(w)
for(t=q-1;t>=0;--t)u[t+d]=v[t]
s=this.a
r=A.tZ(w,u)
return new A.nb(r===0?!1:s,u,r)},
bsv(d){var w,v,u,t,s,r,q,p=this,o=p.c
if(o===0)return $.vX()
w=o-d
if(w<=0)return p.a?$.efG():$.vX()
v=p.b
u=new Uint16Array(w)
for(t=d;t<o;++t)u[t-d]=v[t]
s=p.a
r=A.tZ(w,u)
q=new A.nb(r===0?!1:s,u,r)
if(s)for(t=0;t<d;++t)if(v[t]!==0)return q.an(0,$.VF())
return q},
p7(d,e){var w,v,u,t,s,r=this
if(e<0)throw C.y(C.d4("shift-amount must be posititve "+e,null))
w=r.c
if(w===0)return r
v=D.m.af(e,16)
if(D.m.a3(e,16)===0)return r.bsh(v)
u=w+v+1
t=new Uint16Array(u)
A.epz(r.b,w,e,t)
w=r.a
s=A.tZ(u,t)
return new A.nb(s===0?!1:w,t,s)},
Zb(d,e){var w,v,u,t,s,r,q,p,o,n=this
if(e<0)throw C.y(C.d4("shift-amount must be posititve "+e,null))
w=n.c
if(w===0)return n
v=D.m.af(e,16)
u=D.m.a3(e,16)
if(u===0)return n.bsv(v)
t=w-v
if(t<=0)return n.a?$.efG():$.vX()
s=n.b
r=new Uint16Array(t)
A.eTr(s,w,e,r)
w=n.a
q=A.tZ(t,r)
p=new A.nb(q===0?!1:w,r,q)
if(w){if((s[v]&D.m.p7(1,u)-1)!==0)return p.an(0,$.VF())
for(o=0;o<v;++o)if(s[o]!==0)return p.an(0,$.VF())}return p},
ac(d,e){var w,v=this.a
if(v===e.a){w=A.c4S(this.b,this.c,e.b,e.c)
return v?0-w:w}return v?-1:1},
aeG(d,e){var w,v,u,t=this,s=t.c,r=d.c
if(s<r)return d.aeG(t,e)
if(s===0)return $.vX()
if(r===0)return t.a===e?t:t.nd(0)
w=s+1
v=new Uint16Array(w)
A.eTn(t.b,s,d.b,r,v)
u=A.tZ(w,v)
return new A.nb(u===0?!1:e,v,u)},
ZQ(d,e){var w,v,u,t=this,s=t.c
if(s===0)return $.vX()
w=d.c
if(w===0)return t.a===e?t:t.nd(0)
v=new Uint16Array(s)
A.aNg(t.b,s,d.b,w,v)
u=A.tZ(s,v)
return new A.nb(u===0?!1:e,v,u)},
ak(d,e){var w,v,u=this,t=u.c
if(t===0)return e
w=e.c
if(w===0)return u
v=u.a
if(v===e.a)return u.aeG(e,v)
if(A.c4S(u.b,t,e.b,w)>=0)return u.ZQ(e,v)
return e.ZQ(u,!v)},
an(d,e){var w,v,u=this,t=u.c
if(t===0)return e.nd(0)
w=e.c
if(w===0)return u
v=u.a
if(v!==e.a)return u.aeG(e,v)
if(A.c4S(u.b,t,e.b,w)>=0)return u.ZQ(e,v)
return e.ZQ(u,!v)},
aY(d,e){var w,v,u,t,s,r,q,p=this.c,o=e.c
if(p===0||o===0)return $.vX()
w=p+o
v=this.b
u=e.b
t=new Uint16Array(w)
for(s=0;s<o;){A.epA(u[s],v,0,t,s,p);++s}r=this.a!==e.a
q=A.tZ(w,t)
return new A.nb(q===0?!1:r,t,q)},
aCV(d){var w,v,u,t
if(this.c<d.c)return $.vX()
this.aCW(d)
w=$.eae.c0()-$.aig.c0()
v=A.eag($.ead.c0(),$.aig.c0(),$.eae.c0(),w)
u=A.tZ(w,v)
t=new A.nb(!1,v,u)
return this.a!==d.a&&u>0?t.nd(0):t},
aKY(d){var w,v,u,t=this
if(t.c<d.c)return t
t.aCW(d)
w=A.eag($.ead.c0(),0,$.aig.c0(),$.aig.c0())
v=A.tZ($.aig.c0(),w)
u=new A.nb(!1,w,v)
if($.eaf.c0()>0)u=u.Zb(0,$.eaf.c0())
return t.a&&u.c>0?u.nd(0):u},
aCW(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.c
if(f===$.epw&&d.c===$.epy&&g.b===$.epv&&d.b===$.epx)return
w=d.b
v=d.c
u=16-D.m.gEc(w[v-1])
if(u>0){t=new Uint16Array(v+5)
s=A.epu(w,v,u,t)
r=new Uint16Array(f+5)
q=A.epu(g.b,f,u,r)}else{r=A.eag(g.b,0,f,f+2)
s=v
t=w
q=f}p=t[s-1]
o=q-s
n=new Uint16Array(q)
m=A.eah(t,s,o,n)
l=q+1
k=r.$flags|0
if(A.c4S(r,q,n,m)>=0){k&2&&C.bu(r)
r[q]=1
A.aNg(r,l,n,m,r)}else{k&2&&C.bu(r)
r[q]=0}j=new Uint16Array(s+2)
j[s]=1
A.aNg(j,s+1,t,s,j)
i=q-1
while(o>0){h=A.eTo(p,r,i);--o
A.epA(h,j,0,r,o,s)
if(r[i]<h){m=A.eah(j,s,o,n)
A.aNg(r,l,n,m,r)
while(--h,r[i]<h)A.aNg(r,l,n,m,r)}--i}$.epv=g.b
$.epw=f
$.epx=w
$.epy=v
$.ead.b=r
$.eae.b=l
$.aig.b=s
$.eaf.b=u},
gG(d){var w,v,u,t=new A.c4T(),s=this.c
if(s===0)return 6707
w=this.a?83585:429689
for(v=this.b,u=0;u<s;++u)w=t.$2(w,v[u])
return new A.c4U().$1(w)},
u(d,e){if(e==null)return!1
return e instanceof A.nb&&this.ac(0,e)===0},
gEc(d){var w,v,u,t,s,r=this.c
if(r===0)return 0
w=this.b
v=r-1
u=w[v]
t=16*v+D.m.gEc(u)
if(!this.a)return t
if((u&u-1)!==0)return t
for(s=r-2;s>=0;--s)if(w[s]!==0)return t
return t-1},
a3(d,e){var w
if(e.c===0)throw C.y(B.KV)
w=this.aKY(e)
if(w.a)w=e.a?w.an(0,e):w.ak(0,e)
return w},
aYd(d){var w,v
if(d<0)throw C.y(C.d4("Exponent must not be negative: "+d,null))
if(d===0)return $.VF()
w=$.VF()
for(v=this;d!==0;){if((d&1)===1)w=w.aY(0,v)
d=D.m.ie(d,1)
if(d!==0)v=v.aY(0,v)}return w},
gcaD(){var w,v
if(this.c<=3)return!0
w=this.ab(0)
if(!isFinite(w))return!1
v=this.ac(0,A.a2_(w))
return v===0},
ab(d){var w,v,u
for(w=this.c-1,v=this.b,u=0;w>=0;--w)u=u*65536+v[w]
return this.a?-u:u},
G_(d){var w,v,u,t,s,r,q,p=this,o={},n=p.c
if(n===0)return 0
w=new Uint8Array(8);--n
v=p.b
u=16*n+D.m.gEc(v[n])
if(u>1024)return p.a?-1/0:1/0
if(p.a)w[7]=128
t=u-53+1075
w[6]=(t&15)<<4
w[7]=(w[7]|D.m.ie(t,4))>>>0
o.a=o.b=0
o.c=n
s=new A.c4V(o,p)
n=s.$1(5)
w[6]=w[6]|n&15
for(r=5;r>=0;--r)w[r]=s.$1(8)
q=new A.c4W(w)
if(J.E(s.$1(1),1))if((w[0]&1)===1)q.$0()
else if(o.b!==0)q.$0()
else for(r=o.c;r>=0;--r)if(v[r]!==0){q.$0()
break}return J.o5(D.bn.gcT(w)).getFloat64(0,!0)},
q(d){var w,v,u,t,s,r=this,q=r.c
if(q===0)return"0"
if(q===1){if(r.a)return D.m.q(-r.b[0])
return D.m.q(r.b[0])}w=C.a([],x.s)
q=r.a
v=q?r.nd(0):r
while(v.c>1){u=$.efF()
if(u.c===0)C.ay(B.KV)
t=v.aKY(u).q(0)
w.push(t)
s=t.length
if(s===1)w.push("000")
if(s===2)w.push("00")
if(s===3)w.push("0")
v=v.aCV(u)}w.push(D.m.q(v.b[0]))
if(q)w.push("-")
return new C.dZ(w,x.hF).hz(0)},
$ifn:1}
A.bsy.prototype={}
A.bsx.prototype={}
A.a7c.prototype={}
A.Wo.prototype={
qn(d){var w,v,u,t,s,r=this,q=null
for(w=d.length;v=r.b,v<w;){u=d[v]
if(r.c){if(u==="\\"){r.b=v+2
continue}if(u==='"')r.c=!1}else if(u==='"')r.c=!0
else if(u==="<"){t=$.awf()
if(v<0||v>w)C.ay(C.fO(v,0,w,q,q))
if(t.a1u(d,v)!=null)return new A.a7c(r.b)
s=D.b.aw(d,r.b).toLowerCase()
if(!D.b.R("</a2ui-json>",s)){v=$.eCf()
v=v.b.test(s)}else v=!0
if(v)return new A.a7c(q)}++r.b}return new A.a7c(q)}}
A.biA.prototype={}
A.biz.prototype={}
A.dLQ.prototype={}
A.cJY.prototype={
aTZ(d){var w,v=this
v.zu()
w=v.bEI(!1)
v.zu()
if(v.e<v.f)v.qN("unexpected text after the JSON value")
return w},
a2V(d,e){var w,v,u,t,s,r,q,p,o=this,n=o.f
if(o.e>=n)o.IK()
w=o.a
v=o.e
u=w[v]
if(u==="{")return o.bIz()
if(u==="[")return o.bi9()
if(u==='"')return o.aO0(!1,e)
if(u==="-"||A.f_s(u))return o.bIx()
for(t=0;t<3;++t){s=B.crq[t]
r=s.a
q=null
p=s.b
q=p
s=v+r.length
if(s<=n&&D.b.ef(w,r,v)){o.e=s
return q}}o.qN("unexpected character '"+u+"'")},
bEI(d){return this.a2V(d,!1)},
aIK(d){return this.aBn(new A.cK_(this,d),x.G)},
bIz(){return this.aIK(null)},
aBn(d,e){var w=d.$0()
return w},
bOz(d){var w,v,u,t,s,r,q,p,o,n,m=this;++m.e
w=C.J(x.N,x.X)
for(t=m.a,s=m.f,r=d==="updateDataModel",q=d==="createSurface";;){m.zu()
p=m.e
if(p>=s){m.IK()
m.r=!0
return w}o=t[p]
if(o==="}"){m.e=p+1
return w}if(o!=='"')m.qN("expected a key")
v=m.aO0(!1,!m.w)
m.zu()
if(m.e>=s)m.IK()
if(t[m.e]!==":")m.qN("expected ':' after key '"+C.n(v)+"'");++m.e
m.zu()
if(!m.w)if(!(r&&J.E(v,"value"))){p=q&&J.E(v,"dataModel")
n=p}else n=!0
else n=!1
u=n
if(u)m.w=!0
try{p=m.e
o=p<s
if(o&&t[p]==="[")p=m.ayC(J.E(v,"children")&&!m.w,!1)
else if(o&&t[p]==="{")p=m.aIK(v)
else p=m.a2V(!1,B.dRR.k(0,v)&&!m.w)
J.bn(w,v,p)}finally{if(u)m.w=!1}m.zu()
p=m.e
if(p>=s){m.IK()
m.r=!0
return w}o=t[p]
if(o===",")m.e=p+1
else if(o!=="}")m.qN("expected ',' or '}'")}},
ayC(d,e){return this.aBn(new A.cJZ(this,e,d),x.W)},
bi9(){return this.ayC(!1,!1)},
bOy(d,e){var w,v,u,t,s,r,q,p,o=this,n={},m=o.e,l=m+1
o.e=l
n.a=[]
n.b=0
n.c=l
w=new A.cK0(n,o,m)
for(l=o.a,u=o.f,t=!1;;t=!0){if(t){o.zu()
s=o.e
if(s>=u)return w.$0()
r=l[s]
if(r===",")o.e=s+1
else if(r!=="]")o.qN("expected ',' or ']'")}o.zu()
s=o.e
if(s>=u)return w.$0()
if(l[s]==="]"){o.e=s+1
return n.a}q=o.r
o.r=!1
v=null
if(e){try{v=o.a2V(!1,d)}catch(p){if(C.a2(p) instanceof A.dLQ)return w.$0()
else throw p}if(o.r)return w.$0()}else v=o.a2V(!1,d)
n.a.push(v)
if(o.r)continue
o.r=q
n.b=n.a.length
n.c=o.e}},
bCy(d){this.IK()
this.r=!0
return d},
bCx(d){return this.bCy(d,x.z)},
aO0(d,e){var w,v,u,t,s,r,q=this,p=++q.e,o=new C.eB("")
for(w=q.f,v=q.a;p<w;){u=v[p]
if(u==='"'){q.e=p+1
p=o.a
return p.charCodeAt(0)==0?p:p}if(u!=="\\"){if(e)t=u==="\r"||u==="\n"
else t=!1
if(t){++p
q.e=p
continue}o.a+=u;++p
q.e=p
continue}t=p+1
if(t>=w){q.e=w
break}s=v[t]
A:{if('"'===s||"\\"===s||"/"===s){o.a+=s
break A}if("b"===s){o.a+="\b"
break A}if("f"===s){o.a+="\f"
break A}if("n"===s){o.a+="\n"
break A}if("r"===s){o.a+="\r"
break A}if("t"===s){o.a+="\t"
break A}if("u"===s){t=p+6
if(t>w){q.e=w
p=w
continue}r=C.ba(D.b.Z(v,p+2,t),16)
if(r==null)q.qN("invalid unicode escape")
p=!1
if(r>=55296)if(r<=56319){p=$.eBG()
t=D.b.Z(v,q.e+6,w)
p=p.b.test(t)}if(p){q.e=w
p=w
continue}p=C.fi(r)
o.a+=p
q.e+=4
break A}q.qN("invalid escape '\\"+s+"'")}p=q.e+=2}q.IK()},
bIx(){var w,v,u,t,s,r=this,q=r.e,p=r.a
if(p[q]==="-"){w=q+1
r.e=w}else w=q
v=r.f
for(;;){if(w<v){w=p[w]
if(w==="0")u=0
else u=w<"0"?-1:1
if(u>=0){if(w==="9")u=0
else u=w<"9"?-1:1
u=u<=0}else u=!1
if(!u)w=C.dg("+-.eE",w,0)
else w=!0}else w=!1
if(!w)break
w=++r.e}t=D.b.Z(p,q,r.e)
s=C.ba(t,null)
if(s==null)s=C.vb(t)
if(s!=null){p=$.eDl()
p=!p.b.test(t)}else p=!0
if(p)r.qN("invalid number '"+t+"'")
if(!isFinite(s))r.qN("number '"+t+"' is out of range")
return s},
zu(){var w,v=this,u=v.f,t=v.a
for(;;){w=v.e
if(w<u){w=t[w]
w=C.dg(" \t\n\r",w,0)}else w=!1
if(!w)break;++v.e}},
IK(){this.qN("unexpected end of the JSON text")},
qN(d){return C.ay(C.eN("Invalid JSON: "+d,this.a,this.e))}}
A.bxT.prototype={}
A.biB.prototype={
cio(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=C.a([],x.ei)
for(w=d.length,v=0,u=!1;v<w;){t=C.eU($.eEi().E4(0,d,v))
s=t==null
r=s?null:t.b.index
if(r==null)r=w
if(!u&&r>v){q=A.fdL(i,d,v,r)
if(q!=null){v=q
u=!0
continue}}if(s)break
s=t.b
p=s.index
o=D.b.Z(d,v,p)
if(D.b.cU(o,"`")){n=C.V("`+$",!0,!1,!1,!1)
o=C.a4(o,n,"")}n=D.b.p(o)
m=$.e5U()
n=C.h0(n,m,"",0)
l=$.e6_()
k=D.b.p(C.h0(n,l,"",0))
n=$.e66().b
if(n.test(k))k=""
if(k.length!==0)i.push(new A.GB(k))
s=p+s[0].length
j=new A.Wo(s,s).qn(d).a
if(j==null){s=D.b.p(D.b.aw(d,s))
s=C.h0(s,m,"",0)
k=D.b.p(C.h0(s,l,"",0))
s=n.test(k)?"":k
p=$.awc()
i.push(new A.Kg(D.b.p(C.a4(s,p,"")),!1))
return i}s=D.b.p(D.b.Z(d,s,j))
s=C.h0(s,m,"",0)
k=D.b.p(C.h0(s,l,"",0))
s=n.test(k)?"":k
p=$.awc()
i.push(new A.Kg(D.b.p(C.a4(s,p,"")),!0))
s=$.awf()
if(j<0||j>w)C.ay(C.fO(j,0,w,null,null))
s=s.a1u(d,j).b
v=s.index+s[0].length
for(;;){if(!(v<w&&d[v]==="`"))break;++v}}A.euK(i,D.b.aw(d,v))
return i},
c27(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="PARSE_ERROR",l=A.ed8(d),k=$.awc(),j=D.b.p(C.a4(l,k,""))
if(J.am(j)===0)throw C.y(A.egQ("The direct JSON block is empty.",n,m,n,d,n))
w=null
try{w=A.fas(j)}catch(u){l=C.a2(u)
if(x.lW.b(l)){v=l
throw C.y(A.egQ("The direct JSON block is not JSON: "+J.VL(v)+" at offset "+C.n(J.egE(v))+".",n,m,n,d,n))}else throw u}l=o.a
if(l.length===0)C.ay(A.l2("Compiling direct JSON needs at least one catalog.",n,n,"CATALOG_ERROR",n,n))
t=o.d
if(t===$){l=A.avg(l)
o.d!==$&&C.aW()
t=o.d=new A.bxT(l)}l=C.a([],x.k)
k=J.af(x.j.b(w)?w:[w])
s=x.d
r=t.a
q=x.G
while(k.t()){p=k.gC(k)
if(!q.b(p))C.ay(A.cT("A direct JSON payload must be a list of message objects, got "+J.bc(p).q(0)+".",n,"VALIDATION_FAILED",B.aO,n,n,n))
l.push(D.c.gde(A.eFf(C.a([p],s),r).a))}return l},
gu3(){return this.a}}
A.biC.prototype={
atS(){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=this.a,j=k.length
if(j===0)throw C.y(A.l2("A direct JSON prompt needs at least one catalog.",l,l,"CATALOG_ERROR",l,l))
w=A.avg(k)
v=A.eFg(w)
u=A.b7a(w)
t=C.a([],x.d)
for(s=x.G,r=0;r<j;++r){q=A.pT(k[r].gCh())
q.toString
t.push(s.a(q))}t.push(v)
p=A.f0X(u,t)
o=C.a(["### Agent to Renderer Schema:\n"+D.R.bo(v,l)],x.s)
n=J.r(p,"$defs")
if(x.f.b(n)&&J.c_(n))o.push("### Common Types Schema:\n"+D.R.bo(p,l))
m=w.ac(0,B.bS)>=0?"\nThe generated response MUST follow these rules:\n- The response can contain one or more A2UI JSON blocks.\n- Each A2UI JSON block MUST be wrapped in literal `<a2ui-json>` and `</a2ui-json>` tags (always include both the opening and closing tags; do NOT wrap the tags in backticks or replace the opening tag with a markdown code fence such as ```json).\n- Between or around these blocks, you can provide conversational text.\n- The JSON part MUST be a JSON array of A2UI messages, each following the provided A2UI JSON SCHEMA.\n- Top-Down Component Ordering: Within the `components` list of a message:\n    - The 'root' component MUST be the FIRST element.\n    - Parent components MUST appear before their child components.\n    This specific ordering allows the streaming parser to yield and render the UI incrementally as it arrives.\n- Component IDs MUST be identifiers made of letters, digits and underscores, not starting with a digit (UAX #31): `price_label` or `priceLabel` are valid, `price-label` and `1st_item` are NOT.\n":"\nThe generated response MUST follow these rules:\n- The response can contain one or more A2UI JSON blocks.\n- Each A2UI JSON block MUST be wrapped in literal `<a2ui-json>` and `</a2ui-json>` tags (always include both the opening and closing tags; do NOT wrap the tags in backticks or replace the opening tag with a markdown code fence such as ```json).\n- Between or around these blocks, you can provide conversational text.\n- The JSON part MUST be a JSON array of A2UI messages, each following the provided A2UI JSON SCHEMA.\n- Top-Down Component Ordering: Within the `components` list of a message:\n    - The 'root' component MUST be the FIRST element.\n    - Parent components MUST appear before their child components.\n    This specific ordering allows the streaming parser to yield and render the UI incrementally as it arrives.\n"
return m+"\n\n"+A.f1v(o)},
Y6(d){var w,v,u=x.s,t=C.a([],u),s=d==null?this.a:C.a([d],x.Q),r=s.length,q=x.G,p=0
for(;p<s.length;s.length===r||(0,C.K)(s),++p){w=A.pT(s[p].gCh())
w.toString
w=C.a(["### Catalog Schema:\n"+D.R.bo(q.a(w),null)],u)
v=C.a(["---BEGIN A2UI JSON SCHEMA---"],u)
D.c.v(v,w)
v.push("---END A2UI JSON SCHEMA---")
t.push(D.c.a5(v,"\n\n"))}return D.c.a5(t,"\n\n")},
atT(){return this.Y6(null)},
Y7(d){var w,v,u,t,s,r,q,p=C.a([],x.s)
for(w=this.b,v=w.length,u=x.G,t=0;t<v;++t){s=J.bI(w[t],A.fac(),u)
s=C.I(s,s.$ti.i("at.E"))
r=new C.eB("")
q=new C.aTy("  ",0,r,[],C.b7b())
q.xB(s)
s=r.a
p.push("<a2ui-json>\n"+(s.charCodeAt(0)==0?s:s)+"\n</a2ui-json>")}return D.c.a5(p,"\n\n")},
atU(){return this.Y7(null)},
gu3(){return this.a}}
A.blU.prototype={}
A.bBM.prototype={
ceq(d,e,f){var w,v,u={}
u.a=null
w=new A.bBN(this,!0,d,new A.bBO(u,this,e))
try{v=w.$0()
return v}finally{u=u.a
if(u!=null)u.m()}}}
A.bRe.prototype={}
A.Fg.prototype={}
A.R5.prototype={}
A.GB.prototype={$iR5:1}
A.Kg.prototype={}
A.a60.prototype={}
A.It.prototype={
gcig(){var w,v=this,u=$.eE_()
C.h2(v)
w=u.a.get(v)
if(w==null){w=D.c.bZ(B.cAG,v.a,new A.beQ())
u.n(0,v,w)
u=w}else u=w
return u}}
A.b8y.prototype={
btN(d){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=new A.b8z(),j=C.ar(x.e)
for(w=this.a,v=x.Q,u=0;u<1;++u)j.E(0,A.avg(C.a([w[u].a],v)))
t=C.a([],x.iK)
for(w=C.h4(B.cAF,0,x.lj),v=J.af(w.a),w=w.b,s=new C.fR(v,w);s.t();){r={}
q=s.c
q=q>=0?new C.W(w+q,v.gC(v)):C.ay(C.d7())
r.a=null
p=q.a
o=l
n=q.b
r.a=n
q=n
m=p
if(k.$2(d,q))t.push(q)
else if(!j.aO(0,new A.b8B(r,k))){j=C.ar(x.N)
for(w=J.af(r.a);w.t();)j.E(0,w.gC(w).a)
throw C.y(A.cT(j.a===1?"Example turn "+(m+1)+" is written in "+j.gde(0)+", which no registered catalog targets.":"Example turn "+(m+1)+" mixes "+j.a5(0," and ")+", which no catalog accepts together.",l,"VALIDATION_FAILED",B.aO,l,l,l))}}return t}}
A.b8H.prototype={
bbU(d,e,f,g){var w,v,u,t,s,r=this
r.bNJ(r.d)
for(w=r.b,v=w.length,u=r.a,t=0;s=w.length,t<s;w.length===v||(0,C.K)(w),++t)A.fdY(u,w[t])
if(s!==0)r.f=A.euX(r.e.c)},
bQ9(d){return this.d},
bNJ(d){return}}
A.bFk.prototype={
atS(){return""},
Y6(d){return""},
atT(){return this.Y6(null)},
Y7(d){return""},
atU(){return this.Y7(null)}}
A.aeq.prototype={
by(d){var w,v,u,t,s,r,q,p,o,n=J.kA(d)
if(n.length===0)return C.a([],x.s)
for(w=C.h4(n,0,x.i),v=J.af(w.a),w=w.b,u=new C.fR(v,w);u.t();){t=u.c
t=t>=0?new C.W(w+t,v.gC(v)):C.ay(C.d7())
s=t.a
r=null
q=t.b
r=q
p=s
this.bnR(r,p)}o=C.ar(x.N)
this.bvT(new A.bJt(this,n,o))
w=C.I(o,o.$ti.c)
return w},
aSj(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=C.ct(d,x.N),f=C.I(g,C.N(g).c)
for(g=f.length,w=i.b,v=i.y,u=x.s,t=i.w,s=0;s<f.length;f.length===g||(0,C.K)(f),++s){r=f[s]
if(t.k(0,r))continue
q=i.e
q===$&&C.e()
p=q.a.a.h(0,r)
if(p==null)continue
o=p.Q
q=o.a
if(q.a===0)continue
n=p.y
m=A.ebi(new A.bJu(o,n))
l=C.a([],u)
k=v.h(0,r)
if(k==null)k=D.r
k=k.gT(k)
while(k.t()){j=k.gC(k)
if(q.W(0,j)&&!m.k(0,j))l.push(j)}D.c.em(l)
if(l.length!==0)throw C.y(A.DB("Component '"+D.c.gN(l)+"' is not reachable from '"+n+"'",h,"INTEGRITY_ERROR",l,B.aO,h,h,h))
A.eYg(p,w,n)}i.aXb(new C.X(f,new A.bJv(i),C.a3(f).i("X<1>")))},
aXb(d){var w,v,u
for(w=C.ct(d,x.N),w=C.cc(w,w.r,C.N(w).c),v=w.$ti.c;w.t();){u=w.d
this.aEp(u==null?v.a(u):u)}},
m(){if(!this.f){var w=this.e
w===$&&C.e()
w.a.m()}this.aCS()},
bvU(d){var w,v,u=this,t=u.Q,s=t.length;++u.at
w=null
try{w=d.$0()}catch(v){u.bQO(s)
throw v}finally{if(--u.at===0){D.c.a9(t)
u.aCS()}}if(u.at===0)u.bRn()
return w},
bvT(d){return this.bvU(d,x.z)},
bRn(){var w,v=this.r
if(v.length===0)return
w=C.I(v,x.m4)
D.c.a9(v)
v=this.e
v===$&&C.e()
v.cfq(w)},
aAM(d,e){var w,v,u,t,s=this,r=null,q=d.b,p=!1
if(q!=null)if(!e){p=s.e
p===$&&C.e()
p=p.a.a.h(0,q)==null}if(p)throw C.y(A.cT("Function call '"+d.c+"' names surface '"+q+"', which does not exist.",r,"VALIDATION_FAILED",B.aO,r,r,r))
v=e||s.w.k(0,q)
u=q!=null&&v?s.aFh(q):r
w=new A.bJ7(s,d,v,u)
if(u!=null){p=q
p.toString
t=s.e
t===$&&C.e()
p=t.a.a.h(0,p)!=null}else p=!0
if(p)return w.$0()
s.a4k(C.a([new A.pX(q,u.a,r,!1,r,r,r,d.a)],x.k))
try{w.$0()}finally{p=s.e
p===$&&C.e()
p.a.a8i(q)}},
bnB(d){return this.aAM(d,!1)},
biq(d,e,f){var w,v=d.b
A:{if(typeof v=="string"){if(!this.w.k(0,v)){w=this.e
w===$&&C.e()
w=w.a.a.h(0,v)==null&&this.ayI(v,e,f)}else w=!0
break A}if(v==null){w=!1
break A}w=null}return w},
bQO(d){var w
for(w=this.Q;w.length>d;)A.euD(w.pop())},
oj(d){if(this.at>0)this.Q.push(d)},
aMQ(d,e){var w=this,v=w.w
if(v.k(0,d)===e)return
if(e){v.E(0,d)
w.oj(new A.bJo(w,d))}else{v.H(0,d)
w.oj(new A.bJp(w,d))}},
aMT(d,e){var w,v=this
if(!v.c||v.x.k(0,d)===e)return
w=v.x
if(e){w.E(0,d)
v.oj(new A.bJq(v,d))}else{w.H(0,d)
v.oj(new A.bJr(v,d))}},
bIc(a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=C.I(a5,C.N(a5).c)
if(a3.length===0)return
w=a1.z
v=w.h(0,a4)
if(v==null){v=C.J(x.N,x.c1)
w.n(0,a4,v)
a1.oj(new A.bJj(a1,a4))}w=C.a([],x.s)
for(u=a3.length,t=J.d0(v),s=0;s<a3.length;a3.length===u||(0,C.K)(a3),++s){r=a3[s]
if(!t.W(v,r))w.push(r)}if(w.length===0)return
if(a1.w.k(0,a4))q=a2
else{u=a1.e
u===$&&C.e()
q=u.a.a.h(0,a4)}p=q==null?a2:q.Q
u=x.N
o=C.J(u,x.S)
n=p==null
if(!n){m=C.ar(u)
for(l=w.length,k=p.a,s=0;s<w.length;w.length===l||(0,C.K)(w),++s){r=w[s]
if(k.W(0,r))m.E(0,r)}if(m.a!==0)for(u=C.h4(new C.bo(k,C.N(k).i("bo<1>")),0,u),l=J.af(u.a),u=u.b,k=new C.fR(l,u);k.t();){j=k.c
j=j>=0?new C.W(u+j,l.gC(l)):C.ay(C.d7())
i=j.a
r=a2
h=j.b
r=h
g=i
if(!m.k(0,r))continue
o.n(0,r,g)
if(o.a===m.a)break}}for(u=w.length,m=x.P,l=x.b,s=0;s<w.length;w.length===u||(0,C.K)(w),++s){r=w[s]
f=n?a2:p.a.h(0,r)
if(f==null)t.n(v,r,a2)
else{k=o.h(0,r)
if(k==null)k=p.a.a
j=f.b
e=A.a4L(f.e)
e.toString
m.a(e)
d=f.c
a0=f.d
a0===$&&C.e()
t.n(v,r,new C.aYv([d,l.a(A.a4L(a0.cw())),k,e,j]))}}a1.oj(new A.bJk(w,v))},
bId(d,e){var w,v,u,t=this,s=t.y,r=s.h(0,d)
if(r==null){r=C.ar(x.N)
s.n(0,d,r)
t.oj(new A.bJl(t,d))}s=C.a([],x.s)
for(w=C.cc(e,e.r,C.N(e).c),v=w.$ti.c;w.t();){u=w.d
if(u==null)u=v.a(u)
if(r.E(0,u))s.push(u)}if(s.length!==0)t.oj(new A.bJm(r,s))},
aEp(d){var w,v=this,u=v.y.H(0,d)
if(u!=null)v.oj(new A.bJh(v,d,u))
w=v.z.H(0,d)
if(w!=null)v.oj(new A.bJi(v,d,w))},
SU(d){var w,v=this,u=v.at>0?v.bXl(d):null
try{v.a4k(C.a([d],x.k))}catch(w){if(u!=null)A.euD(u)
throw w}if(u!=null)v.oj(u)},
a4k(d){return A.ebi(new A.bJn(this,d))},
bXl(d){var w,v,u,t,s=this.e
s===$&&C.e()
w=s.a
s={}
s.a=null
v=d instanceof A.pX
u=null
if(v){t=d.b
s.a=t
u=t}if(v){if(w.a.h(0,u)!=null)return null
return new A.bJs(s,w)}if(d instanceof A.CR)return this.boT(d)
if(d instanceof A.Mo)return this.bqL(d)
return null},
boT(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=a4.b,a3=this.e
a3===$&&C.e()
w=a3.a.a.h(0,a2)
if(w==null)return a1
v=w.Q
u=C.a([],x.l4)
a3=x.N
t=C.ar(a3)
for(s=a4.c,r=s.length,q=x.b,p=x.P,o=v.a,n=0;n<s.length;s.length===r||(0,C.K)(s),++n){m=s[n]
l=J.r(m,"id")
if(typeof l=="string"){k=o.h(0,l)
j=k==null
if(!j&&A.eOw(m,k))t.E(0,l)
i=j?a1:k.e
if(j)h=D.bJ
else{h=A.a4L(k.e)
h.toString
p.a(h)}if(j)j=a1
else{j=k.d
j===$&&C.e()
j=j.cw()}u.push(new A.aOG(l,k,i,h,q.a(A.a4L(j))))}}if(u.length===0)return a1
s=v.y
g=C.J(a3,x.S)
if(t.a!==0)for(a3=C.h4(new C.bo(o,C.N(o).i("bo<1>")),0,a3),r=J.af(a3.a),a3=a3.b,q=new C.fR(r,a3);q.t();){p=q.c
p=p>=0?new C.W(a3+p,r.gC(r)):C.ay(C.d7())
f=p.a
e=a1
d=p.b
e=d
a0=f
if(!t.k(0,e))continue
g.n(0,e,a0)
if(g.a===t.a)break}return new A.bJd(this,a2,u,g,new A.bKt(s))},
bqL(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1="Pattern matching error",a2=a4.b,a3=this.e
a3===$&&C.e()
w=a3.a.a.h(0,a2)
if(w==null)return a0
a3=a4.c
v=A.f0Q(a3==null?"/":a3)
u=w.z.h1(0,"/")
if(v.length===0)return new A.bJe(this,a2,u)
for(a3=x.G,t=x.j,s=u,r=0;r<v.length;++r,s=j){q={}
p=a3.b(s)
if(!p&&!t.b(s))return a0
o=v[r]
q.a=q.b=null
s.toString
n=A.eYi(s,o)
m=a0
l=q.b=n.a
k=n.b
q.a=k
m=k
j=m
m=l
l=!1
if(m)if(r<v.length-1)l=a3.b(j)||t.b(j)
if(l)continue
i=D.c.e0(v,0,r)
h=t.b(s)?J.am(s):0
q.c=null
if(m&&a4.d==null&&p)for(a3=C.h4(J.ie(s),0,x.N),t=J.af(a3.a),a3=a3.b,p=new C.fR(t,a3);p.t();){m=p.c
m=m>=0?new C.W(a3+m,t.gC(t)):C.ay(C.d7())
g=m.a
f=a0
e=m.b
f=e
d=g
if(f===o){q.c=d
break}}return new A.bJf(q,this,a2,i,o,h)}return a0},
brh(d){var w,v,u,t,s,r=this,q=r.e
q===$&&C.e()
w=q.a
if(r.at>0){q=w
u=d.b
t=J.eEw(q,u)
if(t!=null)q.e.m5(u)}else t=null
v=t
try{r.a4k(C.a([d],x.k))}catch(s){if(v!=null)w.ao2(v)
throw s}if(v==null)return
r.as.E(0,v)
r.oj(new A.bJg(r,w,v))},
aCS(){var w,v,u,t
for(w=this.as,v=C.cc(w,w.r,w.$ti.c),u=v.$ti.c;v.t();){t=v.d;(t==null?u.a(t):t).m()}w.a9(0)},
bhZ(d,e){var w,v=this,u=d[e],t=A.dTT(u)
if(t==null){w=u instanceof A.AP
if(w&&v.f){v.bnB(u)
w=v.r
w.push(u)
v.oj(D.c.gcgE(w))}else if(w&&v.biq(u,d,e))v.aAM(u,!0)
else v.SU(u)
return null}w=u instanceof A.B8
if(!w)v.bIc(t,A.es7(u))
A:{if(u instanceof A.pX){v.bnD(u)
v.SU(u)
v.aMT(t,!1)
break A}if(w){v.brh(u)
v.aMQ(t,!1)
v.aMT(t,!0)
v.aEp(t)
return t}w=v.e
w===$&&C.e()
w=w.a.a.h(0,t)==null&&v.ayI(t,d,e)
if(w){v.bip(t,d,e)
break A}v.SU(u)}v.bId(t,A.es7(u))
return t},
bnD(d){var w=null,v=d.c
if(v==null||D.c.aO(this.a,new A.bJ9(v)))return
throw C.y(A.cT("Surface '"+d.b+"' names catalog '"+v+"', which is not active. Active catalogs: "+D.c.e3(this.a,new A.bJa(),x.N).a5(0,", ")+".",w,"VALIDATION_FAILED",B.aO,w,w,w))},
ayI(d,e,f){var w,v,u
if(!this.c||this.x.k(0,d))return!1
w=C.a3(e).c
if(C.bV(e,0,C.cv(f,"count",x.S),w).aO(0,new A.bJ6(d)))return!1
for(w=C.bV(e,f+1,null,w),v=w.$ti,w=new C.b9(w,w.gD(0),v.i("b9<at.E>")),v=v.i("at.E");w.t();){u=w.d
if(u==null)u=v.a(u)
if(A.dTT(u)!==d)continue
if(u instanceof A.pX)return!1
if(u instanceof A.B8)break}return!0},
bip(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=a1[a2],g=A.f1T(a0,a1,a2),f=A.eYu(g),e=j.aFh(a0),d=x.Q
if(e!=null)s=C.a([e],d)
else{r=C.a([],d)
for(q=j.a,p=q.length,o=0;o<p;++o){n=q[o]
m=n.x
if(f.cH(0,m.gjE(m)))r.push(n)}s=r}w=C.a([],x.mz)
d=s.length===0?C.a([D.c.gN(j.a)],d):s
r=d.length
q=x.k
p=h.a
o=0
for(;o<d.length;d.length===r||(0,C.K)(d),++o){v=new A.pX(a0,d[o].a,i,!1,i,i,i,p)
try{u=C.a([v],q)
J.e0(u,g)
j.a4k(u)}catch(l){m=C.a2(l)
if(m instanceof A.mf){t=m
J.b6(w,t)
continue}else throw l}finally{u=j.e
u===$&&C.e()
u=u.a
k=u.a5H(0,a0)
if(k!=null){k.m()
u.e.m5(a0)}}j.SU(v)
j.SU(h)
j.aMQ(a0,!0)
return}throw C.y(J.ek(w))},
aFh(d){var w,v,u,t,s=null,r=this.d.h(0,d)
if(r==null)return s
for(w=this.a,v=w.length,u=0;u<v;++u){t=w[u]
if(t.a===r)return t}throw C.y(A.cT("Surface '"+d+"' uses catalog '"+r+"', which isn't one of the active catalogs.",s,"VALIDATION_FAILED",B.aO,s,s,s))},
bnR(d,e){var w=null,v="VALIDATION_FAILED",u=this.b,t=B.d0H.h(0,u),s=d.a
if(!t.k(0,s))throw C.y(A.cT("Message "+e+" states version '"+s+"', but the catalogs target "+u.c+", whose messages state "+t.e3(0,new A.bJb(),x.N).a5(0," or ")+".",w,v,B.aO,w,w,w))
if(d instanceof A.pX){u=d.f
u=u!=null&&u.length===0}else u=!1
if(u)throw C.y(A.cT("Message "+e+" (createSurface) has an empty 'components' list.",w,v,B.aO,w,w,w))
if(d instanceof A.CR&&d.c.length===0)throw C.y(A.cT("Message "+e+" (updateComponents) has an empty 'components' list.",w,v,B.aO,w,w,w))}}
A.aOG.prototype={}
A.axy.prototype={
a8U(d,e){return this.ax.$2(d,e)}}
A.lq.prototype={
gbJ(d){return this.a}}
A.xU.prototype={
P(){return"A2uiReturnType."+this.b}}
A.awC.prototype={
P(){return"AllowedCallers."+this.b}}
A.lW.prototype={
gbJ(d){return this.a}}
A.jo.prototype={}
A.is.prototype={
gKF(){var w,v=this,u=v.ch
if(u===$){w=A.b7a(v.f)
v.ch!==$&&C.aW()
v.ch=w
u=w}return u},
gasz(){var w,v,u,t,s=this,r=s.CW
if(r===$){w=C.J(x.N,x.G)
for(v=s.x,v=v.gc3(v),v=v.gT(v);v.t();){u=v.gC(v)
w.n(0,u.a,s.Im(u.b).a)}v=s.gacY()
t=A.eHj(w,s.gKF(),v)
s.CW!==$&&C.aW()
s.CW=t
r=t}return r},
gchh(){var w,v,u=x.z
u=C.J(u,u)
for(w=this.x,w=w.gc3(w),w=w.gT(w);w.t();){v=w.gC(w)
u.n(0,v.a,this.Im(v.b).a)}return C.ko(u,x.N,x.G)},
chg(d){var w,v=this.x.h(0,d)
A:{w=null
if(this.$ti.c.b(v)){w=this.Im(v).a
break A}if(v==null)break A}return w},
a8b(d){var w,v=this.x.h(0,d)
A:{if(this.$ti.c.b(v)){w=this.Im(v).c
break A}if(v==null){w=D.r
break A}w=null}return w},
ar_(d){var w,v=this.x.h(0,d)
A:{if(this.$ti.c.b(v)){w=this.Im(v).d
break A}if(v==null){w=!1
break A}w=null}return w},
Im(d){var w=this.cx,v=w.h(0,d)
if(v==null){v=this.bvt(d.a,d.b)
w.n(0,d,v)
w=v}else w=v
return w},
bvt(c3,c4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="description",b2="' description must be a string.",b3="CATALOG_ERROR",b4="properties",b5="required",b6="catalogId",b7=a9.gCh(),b8=a9.gts(),b9=A.eGE(c4,b7),c0=b9.a,c1=b0,c2=b9.b
c1=c2
w=c0
v=x.d
u=C.a([],v)
t=C.a([],v)
s=x.N
A.beU(c4,b7,u,C.ar(s),b8,!1,t)
r=x.X
q=C.J(s,r)
p=C.ar(s)
o=J.Q(c4)
n=o.h(c4,b1)
m=n==null
if(!m&&typeof n!="string")throw C.y(A.l2("Component '"+c3+b2,a9.a,b0,b3,b0,b0))
for(l=u.length,k=x.j,j=x.f,i=x.G,h=b0,g=0;g<u.length;u.length===l||(0,C.K)(u),++g){f=u[g]
e=J.Q(f)
d=e.h(f,b1)
a0=d!=null
if(a0&&typeof d!="string")throw C.y(A.l2("Component '"+c3+b2,a9.a,b0,b3,b0,b0))
if(a0&&e.h(f,"commonTypesRef")==null)h=C.bl(d)
a1=e.h(f,b4)
if(i.b(a1))q.v(0,a1)
else if(j.b(a1)){a0=J.df(a1)
if(J.iS(a0.gcb(a1),new A.beY()))throw C.y(A.l2("Component '"+c3+"' property keys must be strings.",a9.a,b0,b3,b0,b0))
q.v(0,a0.mN(a1,s,r))}a2=e.h(f,b5)
if(k.b(a2))for(e=J.af(a2);e.t();){a3=e.gC(e)
if(typeof a3=="string")p.E(0,a3)}}a4=C.a([],v)
A.beU(c4,b7,a4,C.ar(s),b8,!0,b0)
v=C.J(s,r)
for(l=a4.length,g=0;g<a4.length;a4.length===l||(0,C.K)(a4),++g){a5=J.r(a4[g],b4)
if(j.b(a5))for(k=J.fs(J.ie(a5),s),k=k.gT(k);k.t();){i=k.gC(k)
if(q.W(0,i))v.n(0,i,q.h(0,i))}}C.bh(n)
a6=m?h:n
m=C.dX(["id","component","@catalogId"],s)
if(!w.k(0,b6))m.E(0,b6)
v.cR(v,new A.beZ(m))
p.kh(m)
m=$.b8_()
C.h2(c4)
a7=m.a.get(c4)
if(a7==null)a7=!1
m=C.J(s,r)
for(o=o.gc3(c4),o=o.gT(o);o.t();){l=o.gC(o)
k=l.a
if(!B.dRx.k(0,k))m.n(0,k,l.b)}if(a6!=null)m.n(0,b1,a6)
o=C.J(s,r)
for(l=v.$ti.i("bx<1,2>"),k=new C.bx(v,l).gT(0),j=a9.at;k.t();){a8=k.d
o.n(0,a8.a,A.ayk(A.b7r(A.ayk(A.e6U(a8.b,a7,!1),j,!1,a7,!0),b7,b0),j,!1,a7,!0))}m.n(0,b4,o)
if(p.a!==0){o=C.I(p,p.$ti.c)
D.c.em(o)
m.n(0,b5,o)}if(t.length!==0)m.n(0,"allOf",t)
r=C.J(s,r)
for(v=new C.bx(v,l).gT(0);v.t();){a8=v.d
r.n(0,a8.a,A.ayk(A.bf1(a8.b,b7),j,!1,a7,!1))}return new A.aRG(m,r,C.aJ_(w,s),c1)},
gacY(){var w=this.cy
return w==null?this.cy=this.bkG():w},
gts(){var w=this.f.ac(0,B.bS)
return w>=0},
gCh(){var w,v=this,u=v.db
if(u===$){w=v.bk7()
v.db!==$&&C.aW()
v.db=w
u=w}return u},
aJ(){var w=A.pT(this.gCh())
w.toString
return x.G.a(w)},
bk7(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k="anyFunction"
l.gts()
w=x.N
v=x.X
u=C.J(w,v)
for(t=l.at,s=J.df(t),r=s.gc3(t),r=r.gT(r),q=l.f;r.t();){p=r.gC(r)
o=p.a
if(o!=="anyFunction"){n=q.ac(0,B.bS)
m=!(n>=0&&o==="theme")
n=m}else n=!1
if(n)u.n(0,o,A.pT(p.b))}r=l.x
u.n(0,"anyComponent",A.eGB(r.gcb(r)))
if(s.W(t,k))u.n(0,k,A.pT(s.h(t,k)))
t=l.y
t=t.gbA(t)||l.gts()
if(t){t=l.y
u.n(0,k,A.eGD(t.gcb(t)))}t=C.J(w,v)
t.n(0,"$schema",l.b)
t.n(0,"$id",l.c)
s=l.r
if(s!=null)t.n(0,"protocolVersion",s)
t.n(0,"title",l.d)
t.n(0,"description",l.e)
t.n(0,"catalogId",l.a)
t.n(0,"instructions",l.w)
s=C.J(w,v)
for(r=r.gc3(r),r=r.gT(r),p=x.G;r.t();){o=r.gC(r)
n=o.a
o=l.afj(o.b.b)
o.toString
p.a(o)
m=C.tt(null,null,w,v)
m.v(0,o)
s.n(0,n,m)}t.n(0,"components",s)
s=l.y
r=s.gbA(s)
if(r){w=C.J(w,v)
for(v=s.gc3(s),v=v.gT(v);v.t();){s=v.gC(v)
r=s.a
w.n(0,r,l.bvX(r,s.b))}t.n(0,"functions",w)}w=u.a
if(w!==0)t.n(0,"$defs",u)
for(w=J.dr(l.ax),w=w.gT(w);w.t();){v=w.gC(w)
u=q.ac(0,B.bS)
if(!(u>=0&&B.dSk.k(0,v.a)))t.n(0,v.a,A.pT(v.b))}return t},
bvX(d,e){var w,v,u,t,s,r,q,p,o=this,n="properties",m="description",l="required",k=o.gts()?"@call":"call"
o.gts()
w=e.c
v=$.b8_()
C.h2(w)
v=v.a.get(w)
u=!(v==null?!1:v)&&J.eT(w,"$defs")?o.afj(A.bf1(w,C.a7(["$defs",o.at],x.N,x.X))):o.afj(w)
v=C.a([k],x.s)
if(A.ehT(w,o.at))v.push("args")
if(o.gts()){t=x.N
s=x.X
r=C.J(t,s)
r.n(0,"type","object")
r.n(0,m,e.d)
q=e.b
r.n(0,"returnType",q===B.oy?"void":q.b)
r.v(0,A.e6R(e))
r.n(0,n,C.a7([k,C.a7(["const",d],t,s),"args",u],t,s))
r.n(0,l,v)
return r}t=x.N
s=x.X
r=C.J(t,s)
r.n(0,"type","object")
r.n(0,m,e.d)
r.v(0,A.e6R(e))
q=C.a7(["const",d],t,s)
p=e.b
r.n(0,n,C.a7([k,q,"args",u,"returnType",C.a7(["const",p===B.oy?"void":p.b],t,s)],t,s))
r.n(0,l,v)
r.n(0,"unevaluatedProperties",!1)
return r},
afj(d){var w
if(x.f.b(d)){w=$.b8_()
C.h2(d)
w=w.a.get(d)
if(w==null)w=!1}else w=!1
return w?this.anh(d):this.aPg(d)},
anh(d){var w,v,u,t,s,r,q,p="catalogDefRef"
if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(this.anh(v.gC(v)))
return w}if(!x.f.b(d))return d
w=$.Ar()
C.h2(d)
w=w.a.get(d)
if((w==null?!1:w)&&typeof J.r(d,p)=="string"){w=J.Q(d)
v=w.h(d,p)
v.toString
C.bl(v)
u=A.ayj(v,this.at,null)
t=C.J(x.N,x.X)
t.n(0,"$ref",v)
for(w=w.gc3(d),w=w.gT(w),v=u!=null;w.t();){s=w.gC(w)
r=s.a
if(B.Ac.k(0,r))q=!v||!A.ayi(s.b,u.h(0,r))
else q=!1
if(q){r.toString
t.n(0,C.bl(r),A.pT(s.b))}}return t}w=C.J(x.N,x.X)
for(v=J.dr(d),v=v.gT(v);v.t();){t=v.gC(v)
s=t.a
s.toString
w.n(0,C.bl(s),this.anh(t.b))}return w},
aPh(d,e){var w,v,u,t,s,r,q,p,o,n
if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(this.aPg(v.gC(v)))
return w}if(!x.f.b(d))return d
w=!e
if(w){v=J.Q(d)
u=v.h(d,"commonTypesRef")
if(typeof u=="string"){w=C.J(x.N,x.X)
t=D.b.cc(u,"#")
w.n(0,"$ref",t===-1?u:"common_types.json"+D.b.aw(u,t))
for(v=v.gc3(d),v=v.gT(v);v.t();){s=v.gC(v)
r=s.a
if(B.Ac.k(0,r)){r.toString
w.n(0,C.bl(r),A.pT(s.b))}}return w}q=v.h(d,"catalogDefRef")
if(typeof q=="string"){p=A.ayj(q,this.at,null)
w=C.J(x.N,x.X)
w.n(0,"$ref",q)
for(v=v.gc3(d),v=v.gT(v),s=p!=null;v.t();){r=v.gC(v)
o=r.a
if(B.Ac.k(0,o))n=!s||!A.ayi(r.b,p.h(0,o))
else n=!1
if(n){o.toString
w.n(0,C.bl(o),A.pT(r.b))}}return w}}v=C.J(x.N,x.X)
for(s=J.dr(d),s=s.gT(s);s.t();){r=s.gC(s)
o=r.a
o.toString
C.bl(o)
r=r.b
v.n(0,o,this.aPh(r,w&&o==="properties"))}return v},
aPg(d){return this.aPh(d,!1)},
bkG(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i="anyFunction",h=x.N,g=x.X,f=C.J(h,g)
for(w=j.x,v=w.gc3(w),v=v.gT(v);v.t();){u=v.gC(v)
t=u.a
f.n(0,t,j.bT9(t,u.b))}v=C.J(h,g)
for(u=j.y,t=u.gc3(u),t=t.gT(t);t.t();){s=t.gC(t)
r=s.a
v.n(0,r,j.bTb(r,s.b))}t=C.J(h,g)
j.gts()
s=x.hq
r=C.a([],s)
for(w=J.af(w.gcb(w));w.t();)r.push(C.a7(["$ref","#/components/"+w.gC(w)],h,h))
t.n(0,"anyComponent",C.a7(["oneOf",r,"discriminator",C.a7(["propertyName","component"],h,h)],h,x.K))
if(u.gbA(u)){w=C.a([],s)
for(u=J.af(u.gcb(u));u.t();)w.push(C.a7(["$ref","#/functions/"+u.gC(u)],h,h))
t.n(0,i,C.a7(["oneOf",w],h,x.l_))}w=J.r(j.gKF(),"$defs")
w.toString
x.G.a(w)
if(j.r==null)q=null
else q=j.f.gYL()
p=j.at
u=J.df(p)
s=J.df(w)
do{o=t.a
n=C.ar(h)
A.a7O(f,n)
A.a7O(v,n)
A.a7O(t,n)
for(r=C.cc(n,n.r,n.$ti.c),m=r.$ti.c;r.t();){l=r.d
if(l==null)l=m.a(l)
if(t.W(0,l))continue
if(s.W(w,l))t.n(0,l,A.pT(s.h(w,l)))
else if(u.W(p,l)&&!B.auh.k(0,l)){k=A.pT(A.bf1(u.h(p,l),j.gCh()))
j.aLw(k)
t.n(0,l,k)}}}while(t.a>o)
if(A.eGH(t)&&!t.W(0,i))t.n(0,i,C.a7(["not",C.J(h,g)],h,g))
h=C.J(h,g)
h.n(0,"$schema",y.l)
if(q!=null)h.n(0,"protocolVersion",q)
h.n(0,"catalogId",j.a)
h.n(0,"instructions",j.w)
h.n(0,"components",f)
if(v.a!==0)h.n(0,"functions",v)
h.n(0,"$defs",t)
return h},
bTb(d,e){var w,v,u,t,s,r,q=this,p="type",o="object",n="unevaluatedProperties",m="description",l="properties",k="required",j=q.gts()?"@call":"call",i=e.c,h=A.pT(A.bf1(i,q.gCh()))
q.aLw(h)
if(x.G.b(h)&&J.E(J.r(h,p),o)){w=J.d0(h)
v=w.H(h,"additionalProperties")
u=w.h(h,n)
if(u==null)u=v
w.n(h,n,u==null?!1:u)}w=[j]
if(A.ehT(i,q.at))w.push("args")
if(q.gts()){i=x.N
u=x.X
t=C.J(i,u)
t.n(0,p,o)
t.n(0,m,e.d)
s=e.b
t.n(0,"returnType",s===B.oy?"void":s.b)
t.v(0,A.e6R(e))
t.n(0,l,C.a7([j,C.a7(["const",d],i,u),"args",h],i,u))
t.n(0,k,w)
return t}i=x.N
u=x.X
t=C.J(i,u)
t.n(0,p,o)
t.n(0,m,e.d)
s=C.a7(["const",d],i,u)
r=e.b
t.n(0,l,C.a7([j,s,"args",h,"returnType",C.a7(["const",r===B.oy?"void":r.b],i,u)],i,u))
t.n(0,k,w)
t.n(0,n,!1)
return t},
bT9(d,e){var w,v,u,t,s,r,q,p,o=this,n="component",m="unevaluatedProperties",l="required",k="description",j=o.Im(e),i=j.a,h=$.b8_(),g=e.b
C.h2(g)
w=h.a.get(g)
if(w==null)w=!1
h=A.pT(j.b)
h.toString
x.G.a(h)
o.a4T(h,!0,w)
g=J.d0(h)
g.H(h,"id")
g.H(h,n)
g=x.N
v=x.X
u=C.J(g,v)
o.ajD(u,"ComponentId")
t=J.Q(i)
s=t.h(i,m)
if(s==null)s=t.h(i,"additionalProperties")
r=C.J(g,v)
r.n(0,"id",u)
r.n(0,n,C.a7(["const",d],g,v))
r.v(0,h)
h=C.a(["id"],x.s)
q=x.g.a(t.h(i,l))
q=J.af(q==null?D.kV:q)
while(q.t()){p=q.gC(q)
if(typeof p=="string"&&p!=="id"&&p!=="component")h.push(p)}h.push(n)
g=C.J(g,v)
g.n(0,"type","object")
if(t.W(i,k))g.n(0,k,t.h(i,k))
g.n(0,"properties",r)
g.n(0,l,h)
h=s==null
if(!h||!o.gts())g.n(0,m,h?!1:s)
return g},
a4T(d,e,f){var w,v,u,t,s,r,q=this,p="commonTypesRef",o="catalogDefRef"
if(x.j.b(d))for(w=J.af(d);w.t();)q.bQp(w.gC(w),f)
else if(x.f.b(d)){w=!e
if(w){v=J.Q(d)
if(typeof v.h(d,p)=="string"){u=C.bl(v.h(d,p))
v.cR(d,new A.bf6())
w=A.e6S(u)
q.ajD(d,w==null?D.c.gam(u.split("/")):w)
return}if(typeof v.h(d,o)=="string")if(f){t=$.Ar()
C.h2(d)
t=t.a.get(d)
if(t==null)t=!1}else t=!0
else t=!1
if(t){u=C.bl(v.h(d,o))
v.cR(d,new A.bf7(A.ayj(u,q.at,null)))
v.n(d,"$ref",u)
return}s=A.e6S(v.h(d,"$ref"))
if(s!=null){v=J.r(q.gKF(),"$defs")
v.toString
v=J.eT(x.G.a(v),D.c.gN(s.split("/")))}else v=!1
if(v)q.ajD(d,s)}for(v=J.dr(d),v=v.gT(v);v.t();){t=v.gC(v)
r=t.b
q.a4T(r,w&&J.E(t.a,"properties"),f)}}},
aLw(d){return this.a4T(d,!1,!1)},
bQp(d,e){return this.a4T(d,!1,e)},
ajD(d,e){var w,v,u="description",t=J.d0(d)
t.n(d,"$ref","#/$defs/"+e)
if(t.W(d,u)||D.b.k(e,"/"))return
w=J.r(this.gKF(),"$defs")
w.toString
v=J.r(x.G.a(w),e)
if(x.f.b(v)&&typeof J.r(v,u)=="string")t.n(d,u,J.r(v,u))},
brf(d,e,f){var w,v,u,t,s,r=this,q=r.at,p=J.Q(q)
if(p.gae(q))return q
w=new A.beX(r)
v=r.x
u=r.y
t=w.$3(v.geL(v),u.geL(u),r.z)
s=w.$3(d,e,f)
u=C.J(x.N,x.X)
for(q=p.gc3(q),q=q.gT(q);q.t();){p=q.gC(q)
v=p.a
if(!t.k(0,v)||s.k(0,v))u.n(0,v,p.b)}return u},
bP2(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this.c,j=C.ar(x.N),i=C.I(d,x.X)
for(w=x.f,v=x.j,u=k+"#/",t=k.length,s=this.at,r=J.Q(s);i.length!==0;){q=i.pop()
if(v.b(q))D.c.v(i,q)
else if(w.b(q)){p=J.Q(q)
o=p.h(q,"$ref")
if(o==null)o=p.h(q,"catalogDefRef")
if(typeof o=="string"){if(D.b.R(o,"#/"))n=o
else{m=D.b.R(o,u)
n=m?D.b.aw(o,t):null}if(n!=null&&D.b.R(n,"#/$defs/")){m=D.c.gN(D.b.aw(n,8).split("/"))
m=C.a4(m,"~1","/")
l=C.a4(m,"~0","~")
if(j.E(0,l)&&r.W(s,l))i.push(r.h(s,l))}}D.c.v(i,p.geL(q))}}return j}}
A.aRG.prototype={}
A.cdf.prototype={}
A.bhf.prototype={
aJ(){var w=this.b?"@path":"path"
return C.a7([w,this.a],x.N,x.z)}}
A.Pw.prototype={
chY(d){var w=this,v=d==null?w.e:d,u=C.J(x.N,x.z),t=v?"@call":"call"
u.n(0,t,w.a)
u.n(0,"args",w.b)
if(!v){t=w.c
u.n(0,"returnType",t===B.oy?"void":t.b)}if(v&&w.d!=null)u.n(0,"catalogId",w.d)
return u},
aJ(){return this.chY(null)},
$0(){return this.a.$0()},
$1(d){return this.a.$1(d)},
$2(d,e){return this.a.$2(d,e)},
$3$4(d,e,f,g,h,i,j){return this.a.$3$4(d,e,f,g,h,i,j)},
$1$2$onError(d,e,f){return this.a.$1$2$onError(d,e,f)},
$4(d,e,f,g){return this.a.$4(d,e,f,g)},
$3(d,e,f){return this.a.$3(d,e,f)},
$1$4(d,e,f,g,h){return this.a.$1$4(d,e,f,g,h)},
$5(d,e,f,g,h){return this.a.$5(d,e,f,g,h)},
$2$5(d,e,f,g,h,i,j){return this.a.$2$5(d,e,f,g,h,i,j)},
$3$6(d,e,f,g,h,i,j,k,l){return this.a.$3$6(d,e,f,g,h,i,j,k,l)},
$2$4(d,e,f,g,h,i){return this.a.$2$4(d,e,f,g,h,i)},
$4$cancelOnError$onDone$onError(d,e,f,g){return this.a.$4$cancelOnError$onDone$onError(d,e,f,g)},
$1$growable(d){return this.a.$1$growable(d)},
$1$highContrast(d){return this.a.$1$highContrast(d)},
$1$accessibilityFeatures(d){return this.a.$1$accessibilityFeatures(d)},
$2$disableAnimations$reduceMotion(d,e){return this.a.$2$disableAnimations$reduceMotion(d,e)},
$1$platformBrightness(d){return this.a.$1$platformBrightness(d)},
$1$1(d,e){return this.a.$1$1(d,e)},
$1$locales(d){return this.a.$1$locales(d)},
$1$paragraphSpacingOverride(d){return this.a.$1$paragraphSpacingOverride(d)},
$1$wordSpacingOverride(d){return this.a.$1$wordSpacingOverride(d)},
$1$letterSpacingOverride(d){return this.a.$1$letterSpacingOverride(d)},
$1$lineHeightScaleFactorOverride(d){return this.a.$1$lineHeightScaleFactorOverride(d)},
$1$textScaleFactor(d){return this.a.$1$textScaleFactor(d)},
$13$buttons$change$device$kind$physicalX$physicalY$pressure$pressureMax$scale$signalKind$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p){return this.a.$13$buttons$change$device$kind$physicalX$physicalY$pressure$pressureMax$scale$signalKind$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p)},
$15$buttons$change$device$kind$onRespond$physicalX$physicalY$pressure$pressureMax$scrollDeltaX$scrollDeltaY$signalKind$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){return this.a.$15$buttons$change$device$kind$onRespond$physicalX$physicalY$pressure$pressureMax$scrollDeltaX$scrollDeltaY$signalKind$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r)},
$26$buttons$change$device$distance$distanceMax$kind$obscured$orientation$physicalX$physicalY$platformData$pressure$pressureMax$pressureMin$radiusMajor$radiusMax$radiusMin$radiusMinor$scale$scrollDeltaX$scrollDeltaY$signalKind$size$tilt$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5){return this.a.$26$buttons$change$device$distance$distanceMax$kind$obscured$orientation$physicalX$physicalY$platformData$pressure$pressureMax$pressureMin$radiusMajor$radiusMax$radiusMin$radiusMinor$scale$scrollDeltaX$scrollDeltaY$signalKind$size$tilt$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5)},
$1$accessibleNavigation(d){return this.a.$1$accessibleNavigation(d)},
$1$semanticsEnabled(d){return this.a.$1$semanticsEnabled(d)},
$6$device$pressureMax$signalKind$timeStamp$viewId(d,e,f,g,h,i){return this.a.$6$device$pressureMax$signalKind$timeStamp$viewId(d,e,f,g,h,i)},
$3$data$details$event(d,e,f){return this.a.$3$data$details$event(d,e,f)},
$13$buttons$change$device$kind$physicalX$physicalY$pressure$pressureMax$signalKind$tilt$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p){return this.a.$13$buttons$change$device$kind$physicalX$physicalY$pressure$pressureMax$signalKind$tilt$timeStamp$viewId(d,e,f,g,h,i,j,k,l,m,n,o,p)},
$1$style(d){return this.a.$1$style(d)},
$2$priority$scheduler(d,e){return this.a.$2$priority$scheduler(d,e)},
$1$allowPlatformDefault(d){return this.a.$1$allowPlatformDefault(d)},
$2$position(d,e){return this.a.$2$position(d,e)},
$1$debugBuildRoot(d){return this.a.$1$debugBuildRoot(d)},
$2$aspect(d,e){return this.a.$2$aspect(d,e)},
$2$arguments(d,e){return this.a.$2$arguments(d,e)},
$3$imperativeRemoval$isReplaced(d,e,f){return this.a.$3$imperativeRemoval$isReplaced(d,e,f)},
$3$forgottenChildren(d,e,f){return this.a.$3$forgottenChildren(d,e,f)},
$2$after(d,e){return this.a.$2$after(d,e)},
$2$bottom$top(d,e){return this.a.$2$bottom$top(d,e)},
$2$left$right(d,e){return this.a.$2$left$right(d,e)},
$1$padding(d){return this.a.$1$padding(d)},
$2$hitTest$paintTransform(d,e){return this.a.$2$hitTest$paintTransform(d,e)},
$3$crossAxisPosition$mainAxisPosition(d,e,f){return this.a.$3$crossAxisPosition$mainAxisPosition(d,e,f)},
$2$hitTest$paintOffset(d,e){return this.a.$2$hitTest$paintOffset(d,e)},
$2$primaryTextTheme$textTheme(d,e){return this.a.$2$primaryTextTheme$textTheme(d,e)},
$1$brightness(d){return this.a.$1$brightness(d)},
$25$background$backgroundColor$color$debugLabel$decoration$decorationColor$decorationStyle$decorationThickness$fontFamily$fontFamilyFallback$fontFeatures$fontSize$fontStyle$fontVariations$fontWeight$foreground$height$leadingDistribution$letterSpacing$locale$overflow$package$shadows$textBaseline$wordSpacing(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4){return this.a.$25$background$backgroundColor$color$debugLabel$decoration$decorationColor$decorationStyle$decorationThickness$fontFamily$fontFamilyFallback$fontFeatures$fontSize$fontStyle$fontVariations$fontWeight$foreground$height$leadingDistribution$letterSpacing$locale$overflow$package$shadows$textBaseline$wordSpacing(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4)},
$1$isLiveRegion(d){return this.a.$1$isLiveRegion(d)},
$1$namesRoute(d){return this.a.$1$namesRoute(d)},
$1$scopesRoute(d){return this.a.$1$scopesRoute(d)},
$1$isImage(d){return this.a.$1$isImage(d)},
$1$isHidden(d){return this.a.$1$isHidden(d)},
$1$isInMutuallyExclusiveGroup(d){return this.a.$1$isInMutuallyExclusiveGroup(d)},
$1$isAccessibilityFocusBlocked(d){return this.a.$1$isAccessibilityFocusBlocked(d)},
$1$isFocused(d){return this.a.$1$isFocused(d)},
$1$isReadOnly(d){return this.a.$1$isReadOnly(d)},
$1$isHeader(d){return this.a.$1$isHeader(d)},
$1$isSlider(d){return this.a.$1$isSlider(d)},
$1$isLink(d){return this.a.$1$isLink(d)},
$1$isExpanded(d){return this.a.$1$isExpanded(d)},
$1$isButton(d){return this.a.$1$isButton(d)},
$1$isSelected(d){return this.a.$1$isSelected(d)},
$1$isToggled(d){return this.a.$1$isToggled(d)},
$1$isChecked(d){return this.a.$1$isChecked(d)},
$1$isEnabled(d){return this.a.$1$isEnabled(d)},
$1$range(d){return this.a.$1$range(d)},
$4$boxHeightStyle$boxWidthStyle(d,e,f,g){return this.a.$4$boxHeightStyle$boxWidthStyle(d,e,f,g)},
$1$scheme(d){return this.a.$1$scheme(d)},
$1$0(d){return this.a.$1$0(d)},
$3$dimensions$textScaler(d,e,f){return this.a.$3$dimensions$textScaler(d,e,f)},
$1$defaultBlurTileMode(d){return this.a.$1$defaultBlurTileMode(d)},
$3$boxHeightStyle(d,e,f){return this.a.$3$boxHeightStyle(d,e,f)},
$3$includePlaceholders$includeSemanticsLabels(d,e,f){return this.a.$3$includePlaceholders$includeSemanticsLabels(d,e,f)},
$9$applyTextScaling$color$fill$grade$opacity$opticalSize$shadows$size$weight(d,e,f,g,h,i,j,k,l){return this.a.$9$applyTextScaling$color$fill$grade$opacity$opticalSize$shadows$size$weight(d,e,f,g,h,i,j,k,l)},
$3$bodyColor$decorationColor$displayColor(d,e,f){return this.a.$3$bodyColor$decorationColor$displayColor(d,e,f)},
$1$fontFamily(d){return this.a.$1$fontFamily(d)},
$1$fontFamilyFallback(d){return this.a.$1$fontFamilyFallback(d)},
$2$maxScaleFactor$minScaleFactor(d,e){return this.a.$2$maxScaleFactor$minScaleFactor(d,e)},
$4$boldText$padding$textScaler$viewPadding(d,e,f,g){return this.a.$4$boldText$padding$textScaler$viewPadding(d,e,f,g)},
$1$alpha(d){return this.a.$1$alpha(d)},
$13$blRadiusX$blRadiusY$bottom$brRadiusX$brRadiusY$left$right$tlRadiusX$tlRadiusY$top$trRadiusX$trRadiusY$uniformRadii(d,e,f,g,h,i,j,k,l,m,n,o,p){return this.a.$13$blRadiusX$blRadiusY$bottom$brRadiusX$brRadiusY$left$right$tlRadiusX$tlRadiusY$top$trRadiusX$trRadiusY$uniformRadii(d,e,f,g,h,i,j,k,l,m,n,o,p)},
$1$minimum(d){return this.a.$1$minimum(d)},
$3$textDirection(d,e,f){return this.a.$3$textDirection(d,e,f)},
$1$playing(d){return this.a.$1$playing(d)},
$2$updatePosition$updateTime(d,e){return this.a.$2$updatePosition$updateTime(d,e)},
$2$playCompleter(d,e){return this.a.$2$playCompleter(d,e)},
$2$0(d,e){return this.a.$2$0(d,e)},
$1$2(d,e,f){return this.a.$1$2(d,e,f)},
$3$code$details$message(d,e,f){return this.a.$3$code$details$message(d,e,f)},
$2$code$message(d,e){return this.a.$2$code$message(d,e)},
$3$onDone$onError(d,e,f){return this.a.$3$onDone$onError(d,e,f)},
$1$playbackEvent(d){return this.a.$1$playbackEvent(d)},
$2$sequence$shuffleIndices(d,e){return this.a.$2$sequence$shuffleIndices(d,e)},
$1$initialIndex(d){return this.a.$1$initialIndex(d)},
$3$replace$state(d,e,f){return this.a.$3$replace$state(d,e,f)},
$2$params(d,e){return this.a.$2$params(d,e)},
$3$onAction$onChange(d,e,f){return this.a.$3$onAction$onChange(d,e,f)},
$2$composingBaseOffset$composingExtentOffset(d,e){return this.a.$2$composingBaseOffset$composingExtentOffset(d,e)},
$2$baseOffset$extentOffset(d,e){return this.a.$2$baseOffset$extentOffset(d,e)},
$1$end(d){return this.a.$1$end(d)},
$1$text(d){return this.a.$1$text(d)},
$1$line(d){return this.a.$1$line(d)},
$2$color(d,e){return this.a.$2$color(d,e)},
$2$withDrive(d,e){return this.a.$2$withDrive(d,e)},
$2$1(d,e,f){return this.a.$2$1(d,e,f)},
$1$pathSegments(d){return this.a.$1$pathSegments(d)},
$2$processingState$updatePosition(d,e){return this.a.$2$processingState$updatePosition(d,e)},
$2$onDone(d,e){return this.a.$2$onDone(d,e)},
$2$onError(d,e){return this.a.$2$onError(d,e)},
$3$cancelOnError$onDone(d,e,f){return this.a.$3$cancelOnError$onDone(d,e,f)},
$1$loopMode(d){return this.a.$1$loopMode(d)},
$1$shuffleModeEnabled(d){return this.a.$1$shuffleModeEnabled(d)},
$2$force(d,e){return this.a.$2$force(d,e)},
$1$currentIndex(d){return this.a.$1$currentIndex(d)},
$2$padding$viewPadding(d,e){return this.a.$2$padding$viewPadding(d,e)},
$2$cabecalho(d,e){return this.a.$2$cabecalho(d,e)},
$5$pesoBase$tamanho(d,e,f,g,h){return this.a.$5$pesoBase$tamanho(d,e,f,g,h)},
$4$italico(d,e,f,g){return this.a.$4$italico(d,e,f,g)},
$4$destaque(d,e,f,g){return this.a.$4$destaque(d,e,f,g)},
$3$cancel$down$reason(d,e,f){return this.a.$3$cancel$down$reason(d,e,f)},
$1$move(d){return this.a.$1$move(d)},
$2$down$up(d,e){return this.a.$2$down$up(d,e)},
$1$down(d){return this.a.$1$down(d)},
$6$alignment$alignmentPolicy$curve$duration$targetRenderObject(d,e,f,g,h,i){return this.a.$6$alignment$alignmentPolicy$curve$duration$targetRenderObject(d,e,f,g,h,i)},
$3$debugReport(d,e,f){return this.a.$3$debugReport(d,e,f)},
$1$color(d){return this.a.$1$color(d)},
$2$tamanho(d,e){return this.a.$2$tamanho(d,e)},
$2$reversed(d,e){return this.a.$2$reversed(d,e)},
$2$reverse(d,e){return this.a.$2$reverse(d,e)},
$2$textDirection(d,e){return this.a.$2$textDirection(d,e)},
$1$iconColor(d){return this.a.$1$iconColor(d)},
$2$maxWidth$minWidth(d,e){return this.a.$2$maxWidth$minWidth(d,e)},
$2$maxHeight$minHeight(d,e){return this.a.$2$maxHeight$minHeight(d,e)},
$1$iconTheme(d){return this.a.$1$iconTheme(d)},
$1$side(d){return this.a.$1$side(d)},
$4$borderRadius$circularity$eccentricity$side(d,e,f,g){return this.a.$4$borderRadius$circularity$eccentricity$side(d,e,f,g)},
$1$colorSpace(d){return this.a.$1$colorSpace(d)},
$5$alpha$blue$colorSpace$green$red(d,e,f,g,h){return this.a.$5$alpha$blue$colorSpace$green$red(d,e,f,g,h)},
$1$textTheme(d){return this.a.$1$textTheme(d)},
$2$minHeight$minWidth(d,e){return this.a.$2$minHeight$minWidth(d,e)},
$2$color$size(d,e){return this.a.$2$color$size(d,e)},
$1$findFirstFocus(d){return this.a.$1$findFirstFocus(d)},
$1$task(d){return this.a.$1$task(d)},
$1$oldWidget(d){return this.a.$1$oldWidget(d)},
$1$selection(d){return this.a.$1$selection(d)},
$1$rect(d){return this.a.$1$rect(d)},
$4$curve$descendant$duration$rect(d,e,f,g){return this.a.$4$curve$descendant$duration$rect(d,e,f,g)},
$3$rect(d,e,f){return this.a.$3$rect(d,e,f)},
$2$cause$from(d,e){return this.a.$2$cause$from(d,e)},
$1$composing(d){return this.a.$1$composing(d)},
$2$ignoreCurrentFocus(d,e){return this.a.$2$ignoreCurrentFocus(d,e)},
$3$alignmentPolicy$forward(d,e,f){return this.a.$3$alignmentPolicy$forward(d,e,f)},
$5$alignment$alignmentPolicy$curve$duration(d,e,f,g,h){return this.a.$5$alignment$alignmentPolicy$curve$duration(d,e,f,g,h)},
$1$affinity(d){return this.a.$1$affinity(d)},
$3$context$style$withComposing(d,e,f){return this.a.$3$context$style$withComposing(d,e,f)},
$5$baseline$baselineOffset(d,e,f,g,h){return this.a.$5$baseline$baselineOffset(d,e,f,g,h)},
$2$above(d,e){return this.a.$2$above(d,e)},
$2$below(d,e){return this.a.$2$below(d,e)},
$1$bottom(d){return this.a.$1$bottom(d)},
$3$curve$duration$rect(d,e,f){return this.a.$3$curve$duration$rect(d,e,f)},
$2$affinity$extentOffset(d,e){return this.a.$2$affinity$extentOffset(d,e)},
$2$overscroll$scrollbars(d,e){return this.a.$2$overscroll$scrollbars(d,e)},
$1$isTextField(d){return this.a.$1$isTextField(d)},
$1$isMultiline(d){return this.a.$1$isMultiline(d)},
$1$isObscured(d){return this.a.$1$isObscured(d)},
$1$spellCheckService(d){return this.a.$1$spellCheckService(d)},
$2$composing$selection(d,e){return this.a.$2$composing$selection(d,e)},
$1$extentOffset(d){return this.a.$1$extentOffset(d)},
$1$boldText(d){return this.a.$1$boldText(d)},
$1$fontWeight(d){return this.a.$1$fontWeight(d)},
$2$grande(d,e){return this.a.$2$grande(d,e)},
$2$ordem(d,e){return this.a.$2$ordem(d,e)},
$4$activeTrackColor$inactiveTrackColor$overlayColor$thumbColor(d,e,f,g){return this.a.$4$activeTrackColor$inactiveTrackColor$overlayColor$thumbColor(d,e,f,g)},
$3$icone$onPressed$tooltip(d,e,f){return this.a.$3$icone$onPressed$tooltip(d,e,f)},
$1$maxScaleFactor(d){return this.a.$1$maxScaleFactor(d)},
$3$padding$viewInsets$viewPadding(d,e,f){return this.a.$3$padding$viewInsets$viewPadding(d,e,f)},
$3$isDiscrete$parentBox$sliderTheme(d,e,f){return this.a.$3$isDiscrete$parentBox$sliderTheme(d,e,f)},
$1$maxWidth(d){return this.a.$1$maxWidth(d)},
$2$onTimeout(d,e){return this.a.$2$onTimeout(d,e)},
$3$3$body$method$url(d,e,f,g,h,i){return this.a.$3$3$body$method$url(d,e,f,g,h,i)},
$9$body$count$headers$httpClient$isolate$maybeSingle$method$schema$url(d,e,f,g,h,i,j,k,l){return this.a.$9$body$count$headers$httpClient$isolate$maybeSingle$method$schema$url(d,e,f,g,h,i,j,k,l)},
$8$enableDomStorage$enableJavaScript$headers$universalLinksOnly$useSafariVC$useWebView$webOnlyWindowName(d,e,f,g,h,i,j,k){return this.a.$8$enableDomStorage$enableJavaScript$headers$universalLinksOnly$useSafariVC$useWebView$webOnlyWindowName(d,e,f,g,h,i,j,k)},
$1$app(d){return this.a.$1$app(d)},
$1$remoteConfigValues(d){return this.a.$1$remoteConfigValues(d)},
$3$boldText$disableAnimations$textScaler(d,e,f){return this.a.$3$boldText$disableAnimations$textScaler(d,e,f)},
$1$baseUrl(d){return this.a.$1$baseUrl(d)},
$2$test(d,e){return this.a.$2$test(d,e)},
$3$context$exception$stack(d,e,f){return this.a.$3$context$exception$stack(d,e,f)},
$2$defaultColor(d,e){return this.a.$2$defaultColor(d,e)},
$2$child$context(d,e){return this.a.$2$child$context(d,e)},
$1$queryParameters(d){return this.a.$1$queryParameters(d)},
$1$url(d){return this.a.$1$url(d)},
$2$headers$method(d,e){return this.a.$2$headers$method(d,e)},
$1$height(d){return this.a.$1$height(d)},
$1$borderSide(d){return this.a.$1$borderSide(d)},
$36$alignLabelWithHint$border$constraints$contentPadding$counterStyle$disabledBorder$enabledBorder$errorBorder$errorMaxLines$errorStyle$fillColor$filled$floatingLabelAlignment$floatingLabelBehavior$floatingLabelStyle$focusColor$focusedBorder$focusedErrorBorder$helperMaxLines$helperStyle$hintFadeDuration$hintMaxLines$hintStyle$hoverColor$iconColor$isCollapsed$isDense$labelStyle$prefixIconColor$prefixIconConstraints$prefixStyle$suffixIconColor$suffixIconConstraints$suffixStyle$supportingTextPadding$visualDensity(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5){return this.a.$36$alignLabelWithHint$border$constraints$contentPadding$counterStyle$disabledBorder$enabledBorder$errorBorder$errorMaxLines$errorStyle$fillColor$filled$floatingLabelAlignment$floatingLabelBehavior$floatingLabelStyle$focusColor$focusedBorder$focusedErrorBorder$helperMaxLines$helperStyle$hintFadeDuration$hintMaxLines$hintStyle$hoverColor$iconColor$isCollapsed$isDense$labelStyle$prefixIconColor$prefixIconConstraints$prefixStyle$suffixIconColor$suffixIconConstraints$suffixStyle$supportingTextPadding$visualDensity(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5)},
$2$enabled$hintMaxLines(d,e){return this.a.$2$enabled$hintMaxLines(d,e)},
$4$counterStyle$counterText$errorText$semanticCounterText(d,e,f,g){return this.a.$4$counterStyle$counterText$errorText$semanticCounterText(d,e,f,g)},
$2$counterText$semanticCounterText(d,e){return this.a.$2$counterText$semanticCounterText(d,e)},
$3$1$headers(d,e,f,g){return this.a.$3$1$headers(d,e,f,g)},
$3$2$headers$url(d,e,f,g,h){return this.a.$3$2$headers$url(d,e,f,g,h)},
$4$initialIndex$initialPosition$preload(d,e,f,g){return this.a.$4$initialIndex$initialPosition$preload(d,e,f,g)},
$2$getTargetSize(d,e){return this.a.$2$getTargetSize(d,e)},
$4$allowUpscaling$cacheHeight$cacheWidth(d,e,f,g){return this.a.$4$allowUpscaling$cacheHeight$cacheWidth(d,e,f,g)},
$2$exception$stack(d,e){return this.a.$2$exception$stack(d,e)},
$2$ascending(d,e){return this.a.$2$ascending(d,e)},
$3$2$count$method(d,e,f,g,h){return this.a.$3$2$count$method(d,e,f,g,h)},
$3$2$headers$maybeSingle(d,e,f,g,h){return this.a.$3$2$headers$maybeSingle(d,e,f,g,h)},
$3$2$method$url(d,e,f,g,h){return this.a.$3$2$method$url(d,e,f,g,h)},
$1$textScaler(d){return this.a.$1$textScaler(d)},
$1$scrollbars(d){return this.a.$1$scrollbars(d)},
$2$value(d,e){return this.a.$2$value(d,e)},
$1$details(d){return this.a.$1$details(d)},
$11$borderRadius$color$containedInkWell$controller$customBorder$onRemoved$position$radius$rectCallback$referenceBox$textDirection(d,e,f,g,h,i,j,k,l,m,n){return this.a.$11$borderRadius$color$containedInkWell$controller$customBorder$onRemoved$position$radius$rectCallback$referenceBox$textDirection(d,e,f,g,h,i,j,k,l,m,n)},
$1$context(d){return this.a.$1$context(d)},
$2$color$fontSize(d,e){return this.a.$2$color$fontSize(d,e)},
$1$withDelay(d){return this.a.$1$withDelay(d)},
$1$selectable(d){return this.a.$1$selectable(d)},
$1$inherit(d){return this.a.$1$inherit(d)},
$2$initialRestore(d,e){return this.a.$2$initialRestore(d,e)},
$1$hasImplicitScrolling(d){return this.a.$1$hasImplicitScrolling(d)},
$4$axis$rect(d,e,f,g){return this.a.$4$axis$rect(d,e,f,g)},
$8$removeBottomInset$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j,k){return this.a.$8$removeBottomInset$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j,k)},
$7$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j){return this.a.$7$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j)},
$8$maintainBottomViewPadding$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j,k){return this.a.$8$maintainBottomViewPadding$removeBottomPadding$removeLeftPadding$removeRightPadding$removeTopPadding(d,e,f,g,h,i,j,k)},
$1$floatingActionButtonScale(d){return this.a.$1$floatingActionButtonScale(d)},
$1$removeBottom(d){return this.a.$1$removeBottom(d)},
$3$foregroundColor$iconSize$overlayColor(d,e,f){return this.a.$3$foregroundColor$iconSize$overlayColor(d,e,f)},
$2$body(d,e){return this.a.$2$body(d,e)},
$8$aoEnviar$autofill$certo$controller$erro$hint$icone$teclado(d,e,f,g,h,i,j,k){return this.a.$8$aoEnviar$autofill$certo$controller$erro$hint$icone$teclado(d,e,f,g,h,i,j,k)},
$10$aoEnviar$autofill$certo$controller$erro$hint$icone$maxLength$somenteNumeros$teclado(d,e,f,g,h,i,j,k,l,m){return this.a.$10$aoEnviar$autofill$certo$controller$erro$hint$icone$maxLength$somenteNumeros$teclado(d,e,f,g,h,i,j,k,l,m)},
$8$autofill$certo$controller$erro$hint$icone$obscure$sufixo(d,e,f,g,h,i,j,k){return this.a.$8$autofill$certo$controller$erro$hint$icone$obscure$sufixo(d,e,f,g,h,i,j,k)},
$8$aoEnviar$autofill$certo$controller$erro$hint$icone$obscure(d,e,f,g,h,i,j,k){return this.a.$8$aoEnviar$autofill$certo$controller$erro$hint$icone$obscure(d,e,f,g,h,i,j,k)},
$7$autofill$certo$controller$erro$hint$icone$teclado(d,e,f,g,h,i,j){return this.a.$7$autofill$certo$controller$erro$hint$icone$teclado(d,e,f,g,h,i,j)},
$9$aoEnviar$autofill$certo$controller$erro$hint$icone$obscure$sufixo(d,e,f,g,h,i,j,k,l){return this.a.$9$aoEnviar$autofill$certo$controller$erro$hint$icone$obscure$sufixo(d,e,f,g,h,i,j,k,l)},
$2$headers(d,e){return this.a.$2$headers(d,e)},
$3$body$headers(d,e,f){return this.a.$3$body$headers(d,e,f)},
$2$signOutReason(d,e){return this.a.$2$signOutReason(d,e)},
$1$compacto(d){return this.a.$1$compacto(d)},
$1$foregroundColor(d){return this.a.$1$foregroundColor(d)},
$4$backgroundColor$color$fontSize$fontStyle(d,e,f,g){return this.a.$4$backgroundColor$color$fontSize$fontStyle(d,e,f,g)},
$2$localeId$options(d,e){return this.a.$2$localeId$options(d,e)},
$2$debugLogging$options(d,e){return this.a.$2$debugLogging$options(d,e)},
$3$color$defaultColor$disabledColor(d,e,f){return this.a.$3$color$defaultColor$disabledColor(d,e,f)},
$3$backgroundColor$color$defaultColor(d,e,f){return this.a.$3$backgroundColor$color$defaultColor(d,e,f)},
$3$color$defaultColor$selectedColor(d,e,f){return this.a.$3$color$defaultColor$selectedColor(d,e,f)},
$10$borderRadius$color$controller$customBorder$onRemoved$position$radius$rectCallback$referenceBox$textDirection(d,e,f,g,h,i,j,k,l,m){return this.a.$10$borderRadius$color$controller$customBorder$onRemoved$position$radius$rectCallback$referenceBox$textDirection(d,e,f,g,h,i,j,k,l,m)},
$2$onConflict(d,e){return this.a.$2$onConflict(d,e)},
$2$anotacao$tags(d,e){return this.a.$2$anotacao$tags(d,e)},
$2$newRoute$oldRoute(d,e){return this.a.$2$newRoute$oldRoute(d,e)},
$1$5(d,e,f,g,h,i){return this.a.$1$5(d,e,f,g,h,i)},
$4$displayFeatures$padding$viewInsets$viewPadding(d,e,f,g){return this.a.$4$displayFeatures$padding$viewInsets$viewPadding(d,e,f,g)},
$2$isClosing(d,e){return this.a.$2$isClosing(d,e)},
$1$reversed(d){return this.a.$1$reversed(d)},
$2$imperativeRemoval(d,e){return this.a.$2$imperativeRemoval(d,e)},
$2$viewInsets$viewPadding(d,e){return this.a.$2$viewInsets$viewPadding(d,e)},
$6$ativo$certo$chave$onTap$par$texto(d,e,f,g,h,i){return this.a.$6$ativo$certo$chave$onTap$par$texto(d,e,f,g,h,i)},
$2$orElse(d,e){return this.a.$2$orElse(d,e)},
$3$error$errorText$hintText(d,e,f){return this.a.$3$error$errorText$hintText(d,e,f)},
$3$enabled$suffixIcon$suffixIconConstraints(d,e,f){return this.a.$3$enabled$suffixIcon$suffixIconConstraints(d,e,f)},
$1$fillColor(d){return this.a.$1$fillColor(d)},
$4$overscroll$physics$platform$scrollbars(d,e,f,g){return this.a.$4$overscroll$physics$platform$scrollbars(d,e,f,g)},
$1$acertou(d){return this.a.$1$acertou(d)},
$11$allowedExtensions$androidOptions$compressionQuality$darwinOptions$dialogTitle$initialDirectory$linuxOptions$onFileLoading$type$webOptions$windowsOptions(d,e,f,g,h,i,j,k,l,m,n){return this.a.$11$allowedExtensions$androidOptions$compressionQuality$darwinOptions$dialogTitle$initialDirectory$linuxOptions$onFileLoading$type$webOptions$windowsOptions(d,e,f,g,h,i,j,k,l,m,n)},
$1$isTakingPicture(d){return this.a.$1$isTakingPicture(d)},
$2$imageFormatGroup(d,e){return this.a.$2$imageFormatGroup(d,e)},
$7$description$exposureMode$exposurePointSupported$focusMode$focusPointSupported$isInitialized$previewSize(d,e,f,g,h,i,j){return this.a.$7$description$exposureMode$exposurePointSupported$focusMode$focusPointSupported$isInitialized$previewSize(d,e,f,g,h,i,j)},
$1$errorDescription(d){return this.a.$1$errorDescription(d)},
$1$deviceOrientation(d){return this.a.$1$deviceOrientation(d)},
$3$composing$selection$text(d,e,f){return this.a.$3$composing$selection$text(d,e,f)},
$4$color$fontFamily$fontSize$fontWeight(d,e,f,g){return this.a.$4$color$fontFamily$fontSize$fontWeight(d,e,f,g)},
$2$fontSize$fontWeight(d,e){return this.a.$2$fontSize$fontWeight(d,e)},
$3$color$fontSize$fontWeight(d,e,f){return this.a.$3$color$fontSize$fontWeight(d,e,f)},
$1$fontStyle(d){return this.a.$1$fontStyle(d)},
$2$color$decoration(d,e){return this.a.$2$color$decoration(d,e)},
$1$decoration(d){return this.a.$1$decoration(d)},
$5$backgroundColor$color$fontFamily$fontSize$fontWeight(d,e,f,g,h){return this.a.$5$backgroundColor$color$fontFamily$fontSize$fontWeight(d,e,f,g,h)},
$5$dificuldade$flashcards$quantidade$questoes$tema(d,e,f,g,h){return this.a.$5$dificuldade$flashcards$quantidade$questoes$tema(d,e,f,g,h)},
$2$fontFeatures$fontWeight(d,e){return this.a.$2$fontFeatures$fontWeight(d,e)},
$2$fontFeatures$height(d,e){return this.a.$2$fontFeatures$height(d,e)},
$1$fontFeatures(d){return this.a.$1$fontFeatures(d)},
$3$1$count(d,e,f,g){return this.a.$3$1$count(d,e,f,g)},
$4$metodo$ocorridoEm$plano(d,e,f,g){return this.a.$4$metodo$ocorridoEm$plano(d,e,f,g)},
$1$2$params(d,e,f){return this.a.$1$2$params(d,e,f)},
$6$controller$mascara$placeholder$rotulo$teclado$validador(d,e,f,g,h,i){return this.a.$6$controller$mascara$placeholder$rotulo$teclado$validador(d,e,f,g,h,i)},
$7$autofill$controller$mascara$placeholder$rotulo$teclado$validador(d,e,f,g,h,i,j){return this.a.$7$autofill$controller$mascara$placeholder$rotulo$teclado$validador(d,e,f,g,h,i,j)},
$6$autofill$controller$maiusculas$placeholder$rotulo$validador(d,e,f,g,h,i){return this.a.$6$autofill$controller$maiusculas$placeholder$rotulo$validador(d,e,f,g,h,i)},
$8$autofill$controller$mascara$maxLength$placeholder$rotulo$teclado$validador(d,e,f,g,h,i,j,k){return this.a.$8$autofill$controller$mascara$maxLength$placeholder$rotulo$teclado$validador(d,e,f,g,h,i,j,k)},
$4$controller$placeholder$rotulo$validador(d,e,f,g){return this.a.$4$controller$placeholder$rotulo$validador(d,e,f,g)},
$3$colunas$construir$total(d,e,f){return this.a.$3$colunas$construir$total(d,e,f)},
$6(d,e,f,g,h,i){return this.a.$6(d,e,f,g,h,i)},
$5$rotulo(d,e,f,g,h){return this.a.$5$rotulo(d,e,f,g,h)},
$5$maoDireitaX$maoDireitaY(d,e,f,g,h){return this.a.$5$maoDireitaX$maoDireitaY(d,e,f,g,h)},
$6$maoDireitaX$maoDireitaY$triste(d,e,f,g,h,i){return this.a.$6$maoDireitaX$maoDireitaY$triste(d,e,f,g,h,i)},
$4$partido(d,e,f,g){return this.a.$4$partido(d,e,f,g)},
$6$maoDireitaX$maoDireitaY$mascara(d,e,f,g,h,i){return this.a.$6$maoDireitaX$maoDireitaY$mascara(d,e,f,g,h,i)},
$5$borda(d,e,f,g,h){return this.a.$5$borda(d,e,f,g,h)},
$6$cor$sentada$triste(d,e,f,g,h,i){return this.a.$6$cor$sentada$triste(d,e,f,g,h,i)},
$9$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$sentada$triste(d,e,f,g,h,i,j,k,l){return this.a.$9$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$sentada$triste(d,e,f,g,h,i,j,k,l)},
$8$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY(d,e,f,g,h,i,j,k){return this.a.$8$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY(d,e,f,g,h,i,j,k)},
$6$cor$largura(d,e,f,g,h,i){return this.a.$6$cor$largura(d,e,f,g,h,i)},
$1$loadError(d){return this.a.$1$loadError(d)},
$1$videoId(d){return this.a.$1$videoId(d)},
$1$isFullScreen(d){return this.a.$1$isFullScreen(d)},
$1$isReady(d){return this.a.$1$isReady(d)},
$3$author$title$videoId(d,e,f){return this.a.$3$author$title$videoId(d,e,f)},
$1$duration(d){return this.a.$1$duration(d)},
$5$error$isAutoplayBlocked$metaData$playbackRate$playerState(d,e,f,g,h){return this.a.$5$error$isAutoplayBlocked$metaData$playbackRate$playerState(d,e,f,g,h)},
$1$playbackRate(d){return this.a.$1$playbackRate(d)},
$1$playbackQuality(d){return this.a.$1$playbackQuality(d)},
$1$error(d){return this.a.$1$error(d)},
$1$isAutoplayBlocked(d){return this.a.$1$isAutoplayBlocked(d)},
$3$isMuted$metaData$volume(d,e,f){return this.a.$3$isMuted$metaData$volume(d,e,f)},
$3$callOptions$name$parameters(d,e,f){return this.a.$3$callOptions$name$parameters(d,e,f)},
$2$app$webOptions(d,e){return this.a.$2$app$webOptions(d,e)},
$2$backgroundColor$foregroundColor(d,e){return this.a.$2$backgroundColor$foregroundColor(d,e)},
$4$color$fontSize$height$letterSpacing(d,e,f,g){return this.a.$4$color$fontSize$height$letterSpacing(d,e,f,g)},
$5$color$fontSize$fontWeight$height$letterSpacing(d,e,f,g,h){return this.a.$5$color$fontSize$fontWeight$height$letterSpacing(d,e,f,g,h)},
$1$admin(d){return this.a.$1$admin(d)},
$4$callback$event$schema$table(d,e,f,g){return this.a.$4$callback$event$schema$table(d,e,f,g)},
$5$cor$fundo$onTap$rotulo(d,e,f,g,h){return this.a.$5$cor$fundo$onTap$rotulo(d,e,f,g,h)},
$3$onTap$rotulo(d,e,f){return this.a.$3$onTap$rotulo(d,e,f)},
$5$color$fontFamily$fontSize$fontWeight$height(d,e,f,g,h){return this.a.$5$color$fontFamily$fontSize$fontWeight$height(d,e,f,g,h)},
$2$color$fontWeight(d,e){return this.a.$2$color$fontWeight(d,e)},
$3$isVisible(d,e,f){return this.a.$3$isVisible(d,e,f)},
$1$offset(d){return this.a.$1$offset(d)},
$2$offset$textGranularity(d,e){return this.a.$2$offset$textGranularity(d,e)},
$2$continuous$offset(d,e){return this.a.$2$continuous$offset(d,e)},
$3$color$decoration$fontWeight(d,e,f){return this.a.$3$color$decoration$fontWeight(d,e,f)},
$2$color$fontFeatures(d,e){return this.a.$2$color$fontFeatures(d,e)},
$5$corIcone$estrela(d,e,f,g,h){return this.a.$5$corIcone$estrela(d,e,f,g,h)},
$5$corIcone$subtitulo(d,e,f,g,h){return this.a.$5$corIcone$subtitulo(d,e,f,g,h)},
$4$perigo(d,e,f,g){return this.a.$4$perigo(d,e,f,g)},
$2$result(d,e){return this.a.$2$result(d,e)},
$6$compacto$cor$icone$tipo$titulo$valor(d,e,f,g,h,i){return this.a.$6$compacto$cor$icone$tipo$titulo$valor(d,e,f,g,h,i)},
$3$cards$chave$titulo(d,e,f){return this.a.$3$cards$chave$titulo(d,e,f)},
$5$abrir(d,e,f,g,h){return this.a.$5$abrir(d,e,f,g,h)},
$6$abrir$oculta(d,e,f,g,h,i){return this.a.$6$abrir$oculta(d,e,f,g,h,i)},
$6$dinamica$oculta(d,e,f,g,h,i){return this.a.$6$dinamica$oculta(d,e,f,g,h,i)},
$7$dinamica$oculta$seguro(d,e,f,g,h,i,j){return this.a.$7$dinamica$oculta$seguro(d,e,f,g,h,i,j)},
$6$abrir$seguro(d,e,f,g,h,i){return this.a.$6$abrir$seguro(d,e,f,g,h,i)},
$7$obs$oculta$seguro(d,e,f,g,h,i,j){return this.a.$7$obs$oculta$seguro(d,e,f,g,h,i,j)},
$7$abrir$oculta$seguro(d,e,f,g,h,i,j){return this.a.$7$abrir$oculta$seguro(d,e,f,g,h,i,j)},
$5$dinamica(d,e,f,g,h){return this.a.$5$dinamica(d,e,f,g,h)},
$6$dinamica$seguro(d,e,f,g,h,i){return this.a.$6$dinamica$seguro(d,e,f,g,h,i)},
$8$abrir$obs$oculta$seguro(d,e,f,g,h,i,j,k){return this.a.$8$abrir$obs$oculta$seguro(d,e,f,g,h,i,j,k)},
$6$obs$oculta(d,e,f,g,h,i){return this.a.$6$obs$oculta(d,e,f,g,h,i)},
$1$disableAnimations(d){return this.a.$1$disableAnimations(d)},
$2$cancelOnError(d,e){return this.a.$2$cancelOnError(d,e)},
$4$filtros$limite$select(d,e,f,g){return this.a.$4$filtros$limite$select(d,e,f,g)},
$4$ordem$paginar$select(d,e,f,g){return this.a.$4$ordem$paginar$select(d,e,f,g)},
$2$overscroll$physics(d,e){return this.a.$2$overscroll$physics(d,e)},
$5$filtros$limite$ordem$select(d,e,f,g,h){return this.a.$5$filtros$limite$ordem$select(d,e,f,g,h)},
$5$filtros$ordem$paginar$select(d,e,f,g,h){return this.a.$5$filtros$ordem$paginar$select(d,e,f,g,h)},
$1$timezone(d){return this.a.$1$timezone(d)},
$1$failureAlerts(d){return this.a.$1$failureAlerts(d)},
$1$horusEnabled(d){return this.a.$1$horusEnabled(d)},
$1$pushEnabled(d){return this.a.$1$pushEnabled(d)},
$1$defaultTime(d){return this.a.$1$defaultTime(d)},
$1$borderRadius(d){return this.a.$1$borderRadius(d)},
$1$hour(d){return this.a.$1$hour(d)},
$2$color$height(d,e){return this.a.$2$color$height(d,e)},
$2$fillColor$hintText(d,e){return this.a.$2$fillColor$hintText(d,e)},
$1$errorText(d){return this.a.$1$errorText(d)},
$1$minute(d){return this.a.$1$minute(d)},
$6$animation$controller$max$min$target$tween(d,e,f,g,h,i){return this.a.$6$animation$controller$max$min$target$tween(d,e,f,g,h,i)},
$1$ativo(d){return this.a.$1$ativo(d)},
$1$id(d){return this.a.$1$id(d)},
$3$body$headers$method(d,e,f){return this.a.$3$body$headers$method(d,e,f)},
$1$mensagemTipo(d){return this.a.$1$mensagemTipo(d)},
$1$dias(d){return this.a.$1$dias(d)},
$1$horario(d){return this.a.$1$horario(d)},
$1$minhaNota(d){return this.a.$1$minhaNota(d)},
$1$progresso(d){return this.a.$1$progresso(d)},
$1$episodio(d){return this.a.$1$episodio(d)},
$1$temporada(d){return this.a.$1$temporada(d)},
$2$progresso$status(d,e){return this.a.$2$progresso$status(d,e)},
$5$autofocus$focusNode$mouseCursor$painter$size(d,e,f,g,h){return this.a.$5$autofocus$focusNode$mouseCursor$painter$size(d,e,f,g,h)},
$5$campoEq$ordem$valorEq(d,e,f,g,h){return this.a.$5$campoEq$ordem$valorEq(d,e,f,g,h)},
$4$ascendente$ordem(d,e,f,g){return this.a.$4$ascendente$ordem(d,e,f,g)},
$6$ascendente$campoEq$ordem$valorEq(d,e,f,g,h,i){return this.a.$6$ascendente$campoEq$ordem$valorEq(d,e,f,g,h,i)},
$8$margin$marginOnBottom$marginOnTop(d,e,f,g,h,i,j,k){return this.a.$8$margin$marginOnBottom$marginOnTop(d,e,f,g,h,i,j,k)},
$7(d,e,f,g,h,i,j){return this.a.$7(d,e,f,g,h,i,j)},
$1$2$timeout(d,e,f){return this.a.$1$2$timeout(d,e,f)},
$3$newLineEnd(d,e,f){return this.a.$3$newLineEnd(d,e,f)},
$5$isNewLine(d,e,f,g,h){return this.a.$5$isNewLine(d,e,f,g,h)},
$5$isSpace(d,e,f,g,h){return this.a.$5$isSpace(d,e,f,g,h)},
$1$isNeeded(d){return this.a.$1$isNeeded(d)},
$12$annotationRenderingMode$backgroundColor$cancellationToken$flags$fullHeight$fullWidth$height$priority$rotationOverride$width$x$y(d,e,f,g,h,i,j,k,l,m,n,o){return this.a.$12$annotationRenderingMode$backgroundColor$cancellationToken$flags$fullHeight$fullWidth$height$priority$rotationOverride$width$x$y(d,e,f,g,h,i,j,k,l,m,n,o)},
$2$allowOverBudget(d,e){return this.a.$2$allowOverBudget(d,e)},
$3$margin(d,e,f){return this.a.$3$margin(d,e,f)},
$2$viewSize(d,e){return this.a.$2$viewSize(d,e)},
$9$firstAttemptByEmptyPassword$headers$passwordProvider$preferRangeAccess$progressCallback$timeout$useProgressiveLoading$withCredentials(d,e,f,g,h,i,j,k,l){return this.a.$9$firstAttemptByEmptyPassword$headers$passwordProvider$preferRangeAccess$progressCallback$timeout$useProgressiveLoading$withCredentials(d,e,f,g,h,i,j,k,l)},
$4$firstAttemptByEmptyPassword$passwordProvider$useProgressiveLoading(d,e,f,g){return this.a.$4$firstAttemptByEmptyPassword$passwordProvider$useProgressiveLoading(d,e,f,g)},
$3$data$onPageLoadProgress$startPageNumber(d,e,f){return this.a.$3$data$onPageLoadProgress$startPageNumber(d,e,f)},
$1$notify(d){return this.a.$1$notify(d)},
$1$keepPending(d){return this.a.$1$keepPending(d)},
$2$startPageNumber(d,e){return this.a.$2$startPageNumber(d,e)},
$4$fade$lift(d,e,f,g){return this.a.$4$fade$lift(d,e,f,g)},
$4$alignment$curve$duration(d,e,f,g){return this.a.$4$alignment$curve$duration(d,e,f,g)},
$4$artigos(d,e,f,g){return this.a.$4$artigos(d,e,f,g)},
$3$rotulo(d,e,f){return this.a.$3$rotulo(d,e,f)},
$1$fontSize(d){return this.a.$1$fontSize(d)},
$1$border(d){return this.a.$1$border(d)},
$1$enabled(d){return this.a.$1$enabled(d)},
$4$daysOfWeek$preset$timeOfDay$title(d,e,f,g){return this.a.$4$daysOfWeek$preset$timeOfDay$title(d,e,f,g)},
$2$contentPadding$counterText(d,e){return this.a.$2$contentPadding$counterText(d,e)},
$1$counterText(d){return this.a.$1$counterText(d)},
$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token(d,e,f,g,h,i){return this.a.$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token(d,e,f,g,h,i)},
$2$request(d,e){return this.a.$2$request(d,e)},
$2$preload(d,e){return this.a.$2$preload(d,e)},
$4$body$id$notificationDetails$title(d,e,f,g){return this.a.$4$body$id$notificationDetails$title(d,e,f,g)},
$1$2$retryIf(d,e,f){return this.a.$1$2$retryIf(d,e,f)},
$1$textoCompleto(d){return this.a.$1$textoCompleto(d)},
$4$ativa$icone$secundaria(d,e,f,g){return this.a.$4$ativa$icone$secundaria(d,e,f,g)},
$4$ativo$email$id$preferencias(d,e,f,g){return this.a.$4$ativo$email$id$preferencias(d,e,f,g)},
$1$leisMonitoradas(d){return this.a.$1$leisMonitoradas(d)},
$1$radarLegislativo(d){return this.a.$1$radarLegislativo(d)},
$1$leisDoDia(d){return this.a.$1$leisDoDia(d)},
$1$noticias(d){return this.a.$1$noticias(d)},
$2$fontSize$height(d,e){return this.a.$2$fontSize$height(d,e)},
$7$color$decoration$fontFamily$fontSize$fontWeight$height$letterSpacing(d,e,f,g,h,i,j){return this.a.$7$color$decoration$fontFamily$fontSize$fontWeight$height$letterSpacing(d,e,f,g,h,i,j)},
$3$color$fontSize$fontStyle(d,e,f){return this.a.$3$color$fontSize$fontStyle(d,e,f)},
$3$backgroundColor$color$shadows(d,e,f){return this.a.$3$backgroundColor$color$shadows(d,e,f)},
$3$backgroundColor$fontFamily$fontSize(d,e,f){return this.a.$3$backgroundColor$fontFamily$fontSize(d,e,f)},
$3$fontSize$fontWeight$height(d,e,f){return this.a.$3$fontSize$fontWeight$height(d,e,f)},
$1$serverClientId(d){return this.a.$1$serverClientId(d)},
$1$scopeHint(d){return this.a.$1$scopeHint(d)},
$1$locationSettings(d){return this.a.$1$locationSettings(d)},
$1$modo(d){return this.a.$1$modo(d)},
$7$aoTocar$borda$corIcone$fundo$icone$rotulo$tamanho(d,e,f,g,h,i,j){return this.a.$7$aoTocar$borda$corIcone$fundo$icone$rotulo$tamanho(d,e,f,g,h,i,j)},
$2$modo$perguntaInicial(d,e){return this.a.$2$modo$perguntaInicial(d,e)},
$2$modo$selecao(d,e){return this.a.$2$modo$selecao(d,e)},
$2$dica$icone(d,e){return this.a.$2$dica$icone(d,e)},
$3$altura$dica$prefixo(d,e,f){return this.a.$3$altura$dica$prefixo(d,e,f)},
$4$cinza$negrito$tamanho(d,e,f,g){return this.a.$4$cinza$negrito$tamanho(d,e,f,g)},
$3$cinza$tamanho(d,e,f){return this.a.$3$cinza$tamanho(d,e,f)},
$5$aoTocar$icone$iconeTamanho$rotulo$tamanho(d,e,f,g,h){return this.a.$5$aoTocar$icone$iconeTamanho$rotulo$tamanho(d,e,f,g,h)},
$3$aoTocar$icone$rotulo(d,e,f){return this.a.$3$aoTocar$icone$rotulo(d,e,f)},
$3$aoTocar$icone$texto(d,e,f){return this.a.$3$aoTocar$icone$texto(d,e,f)},
$7$aoTocar$corIcone$fundo$icone$iconeTamanho$rotulo$tamanho(d,e,f,g,h,i,j){return this.a.$7$aoTocar$corIcone$fundo$icone$iconeTamanho$rotulo$tamanho(d,e,f,g,h,i,j)},
$1$flashMode(d){return this.a.$1$flashMode(d)},
$2$bodyColor$displayColor(d,e){return this.a.$2$bodyColor$displayColor(d,e)},
$3$brightness$cardTheme$textTheme(d,e,f){return this.a.$3$brightness$cardTheme$textTheme(d,e,f)},
$4$occurrence(d,e,f,g){return this.a.$4$occurrence(d,e,f,g)},
$5$edgeKey$occurrence$parent$refFields(d,e,f,g,h){return this.a.$5$edgeKey$occurrence$parent$refFields(d,e,f,g,h)},
$6$componentModel$edgeKey$occurrence$parent$refFields(d,e,f,g,h,i){return this.a.$6$componentModel$edgeKey$occurrence$parent$refFields(d,e,f,g,h,i)},
$4$index(d,e,f,g){return this.a.$4$index(d,e,f,g)},
$3$keepFailed(d,e,f){return this.a.$3$keepFailed(d,e,f)},
$3$keepPending(d,e,f){return this.a.$3$keepPending(d,e,f)},
$4$keepFailed$unescapeKeys(d,e,f,g){return this.a.$4$keepFailed$unescapeKeys(d,e,f,g)},
$3$reportTopLevelAgentError(d,e,f){return this.a.$3$reportTopLevelAgentError(d,e,f)},
$2$isReadSchema(d,e){return this.a.$2$isReadSchema(d,e)},
$2$isRootOfResource(d,e){return this.a.$2$isRootOfResource(d,e)},
$1$fragment(d){return this.a.$1$fragment(d)},
$2$instrucaoSistema$pedido(d,e){return this.a.$2$instrucaoSistema$pedido(d,e)},
$4$providerAndroid$providerApple$providerWeb$providerWindows(d,e,f,g){return this.a.$4$providerAndroid$providerApple$providerWeb$providerWindows(d,e,f,g)},
$1$healable(d){return this.a.$1$healable(d)},
$2$functionCallId$surfaceId(d,e){return this.a.$2$functionCallId$surfaceId(d,e)},
$2$error(d,e){return this.a.$2$error(d,e)},
$1$surfaceId(d){return this.a.$1$surfaceId(d)},
$7$componentId$home$homeIsDefault$resolve$version$where(d,e,f,g,h,i,j){return this.a.$7$componentId$home$homeIsDefault$resolve$version$where(d,e,f,g,h,i,j)},
$3$errors$path$surfaceId(d,e,f){return this.a.$3$errors$path$surfaceId(d,e,f)},
$4$inDataValue(d,e,f,g){return this.a.$4$inDataValue(d,e,f,g)},
$4$errors$functionCallId$path$surfaceId(d,e,f,g){return this.a.$4$errors$functionCallId$path$surfaceId(d,e,f,g)},
$1$catalog(d){return this.a.$1$catalog(d)},
$5$acao$rotuloAcao(d,e,f,g,h){return this.a.$5$acao$rotuloAcao(d,e,f,g,h)},
$5$aoTocar$borda$fundo$icone$rotulo(d,e,f,g,h){return this.a.$5$aoTocar$borda$fundo$icone$rotulo(d,e,f,g,h)},
$2$indice(d,e){return this.a.$2$indice(d,e)},
$6$chave$cor$descricao$icone$itens$titulo(d,e,f,g,h,i){return this.a.$6$chave$cor$descricao$icone$itens$titulo(d,e,f,g,h,i)},
$6$chave$cor$descricao$icone$textoVazio$titulo(d,e,f,g,h,i){return this.a.$6$chave$cor$descricao$icone$textoVazio$titulo(d,e,f,g,h,i)},
$3$ascending$nullsFirst(d,e,f){return this.a.$3$ascending$nullsFirst(d,e,f)},
$2$subtitulo(d,e){return this.a.$2$subtitulo(d,e)},
$5$id$onProgresso$tipo$titulo$url(d,e,f,g,h){return this.a.$5$id$onProgresso$tipo$titulo$url(d,e,f,g,h)},
$2$icone(d,e){return this.a.$2$icone(d,e)},
$3$icone$subtitulo(d,e,f){return this.a.$3$icone$subtitulo(d,e,f)},
$3$acao$subtitulo(d,e,f){return this.a.$3$acao$subtitulo(d,e,f)},
$2$acao(d,e){return this.a.$2$acao(d,e)},
$4$chave$icone$onTap$rotulo(d,e,f,g){return this.a.$4$chave$icone$onTap$rotulo(d,e,f,g)},
$2$atualizarTela(d,e){return this.a.$2$atualizarTela(d,e)},
$4$contextoExtra$item$kind$sub(d,e,f,g){return this.a.$4$contextoExtra$item$kind$sub(d,e,f,g)},
$5$categoria$contexto$itemKey$itemLabel$tipo(d,e,f,g,h){return this.a.$5$categoria$contexto$itemKey$itemLabel$tipo(d,e,f,g,h)},
$5$artigo$item$label$subtema(d,e,f,g,h){return this.a.$5$artigo$item$label$subtema(d,e,f,g,h)},
$4$item$kind$sub$temaPai(d,e,f,g){return this.a.$4$item$kind$sub$temaPai(d,e,f,g)},
$5$item$label$subtema$tema(d,e,f,g,h){return this.a.$5$item$label$subtema$tema(d,e,f,g,h)},
$4$item$label$tema(d,e,f,g){return this.a.$4$item$label$tema(d,e,f,g)},
$3$item$label(d,e,f){return this.a.$3$item$label(d,e,f)},
$2$color$fontFamily(d,e){return this.a.$2$color$fontFamily(d,e)},
$2$color$fontStyle(d,e){return this.a.$2$color$fontStyle(d,e)},
$4$area$id$subtema$tema(d,e,f,g){return this.a.$4$area$id$subtema$tema(d,e,f,g)},
$4$cabecalho$corTexto$fundo(d,e,f,g){return this.a.$4$cabecalho$corTexto$fundo(d,e,f,g)},
$3$cabecalho$fundo(d,e,f){return this.a.$3$cabecalho$fundo(d,e,f)},
$2$fundo(d,e){return this.a.$2$fundo(d,e)},
$4$numerado(d,e,f,g){return this.a.$4$numerado(d,e,f,g)},
$2$aceso(d,e){return this.a.$2$aceso(d,e)},
$2$decisao(d,e){return this.a.$2$decisao(d,e)},
$6$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i){return this.a.$6$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i)},
$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i,j){return this.a.$7$borda$chave$corIcone$fundo$icone$onTap$rotulo(d,e,f,g,h,i,j)},
$2$chave(d,e){return this.a.$2$chave(d,e)},
$2$etapasFeitas$favorito(d,e){return this.a.$2$etapasFeitas$favorito(d,e)},
$2$aberturas$ultimoAcesso(d,e){return this.a.$2$aberturas$ultimoAcesso(d,e)},
$2$etapasFeitas$ultimoAcesso(d,e){return this.a.$2$etapasFeitas$ultimoAcesso(d,e)},
$2$silencioso(d,e){return this.a.$2$silencioso(d,e)},
$1$prova(d){return this.a.$1$prova(d)},
$7$ativo$dica$feito$numero$onTap$rotulo$selo(d,e,f,g,h,i,j){return this.a.$7$ativo$dica$feito$numero$onTap$rotulo$selo(d,e,f,g,h,i,j)},
$4$opcoes$selecionados$titulo$unica(d,e,f,g){return this.a.$4$opcoes$selecionados$titulo$unica(d,e,f,g)},
$6$buscavel$carregando$opcoes$selecionados$titulo$vazio(d,e,f,g,h,i){return this.a.$6$buscavel$carregando$opcoes$selecionados$titulo$vazio(d,e,f,g,h,i)},
$3$area$materia$segmento(d,e,f){return this.a.$3$area$materia$segmento(d,e,f)},
$1$materia(d){return this.a.$1$materia(d)},
$6$carregando$opcoes$selecionados$titulo$unica$vazio(d,e,f,g,h,i){return this.a.$6$carregando$opcoes$selecionados$titulo$unica$vazio(d,e,f,g,h,i)},
$1$aoAtualizar(d){return this.a.$1$aoAtualizar(d)},
$2$rotulo(d,e){return this.a.$2$rotulo(d,e)},
$7$ativo$dica$feito$numero$onTap$passo$rotulo(d,e,f,g,h,i,j){return this.a.$7$ativo$dica$feito$numero$onTap$passo$rotulo(d,e,f,g,h,i,j)},
$8$ativo$dica$feito$numero$onTap$passo$rotulo$travado(d,e,f,g,h,i,j,k){return this.a.$8$ativo$dica$feito$numero$onTap$passo$rotulo$travado(d,e,f,g,h,i,j,k)},
$3$backgroundColor$foregroundColor$overlayColor(d,e,f){return this.a.$3$backgroundColor$foregroundColor$overlayColor(d,e,f)},
$5$compacto$onTapCard$sufixoChave$tituloLei(d,e,f,g,h){return this.a.$5$compacto$onTapCard$sufixoChave$tituloLei(d,e,f,g,h)},
$4$acessarTitulos$onTapCard$sufixoChave(d,e,f,g){return this.a.$4$acessarTitulos$onTapCard$sufixoChave(d,e,f,g)},
$4$cor(d,e,f,g){return this.a.$4$cor(d,e,f,g)},
$3$bloco$fim$inicio(d,e,f){return this.a.$3$bloco$fim$inicio(d,e,f)},
$1$texto(d){return this.a.$1$texto(d)},
$4$limparEpigrafe$numero$ordem$texto(d,e,f,g){return this.a.$4$limparEpigrafe$numero$ordem$texto(d,e,f,g)},
$2$feitas$leiAtual(d,e){return this.a.$2$feitas$leiAtual(d,e)},
$1$erros(d){return this.a.$1$erros(d)},
$2$progressoLei$totalLei(d,e){return this.a.$2$progressoLei$totalLei(d,e)},
$2$artigoAtual$progressoLei(d,e){return this.a.$2$artigoAtual$progressoLei(d,e)},
$1$existentes(d){return this.a.$1$existentes(d)},
$1$modoAtual(d){return this.a.$1$modoAtual(d)},
$1$gerados(d){return this.a.$1$gerados(d)},
$2$feitas$rodando(d,e){return this.a.$2$feitas$rodando(d,e)},
$1$logs(d){return this.a.$1$logs(d)},
$1$rodando(d){return this.a.$1$rodando(d)},
$4$descricao$onTap$selecionada$titulo(d,e,f,g){return this.a.$4$descricao$onTap$selecionada$titulo(d,e,f,g)},
$5$codigo$detalhe$periodo$preco$titulo(d,e,f,g,h){return this.a.$5$codigo$detalhe$periodo$preco$titulo(d,e,f,g,h)},
$1$letterSpacing(d){return this.a.$1$letterSpacing(d)},
$3$decoration$decorationColor$decorationThickness(d,e,f){return this.a.$3$decoration$decorationColor$decorationThickness(d,e,f)},
$1$backgroundColor(d){return this.a.$1$backgroundColor(d)},
$2$color$shadows(d,e){return this.a.$2$color$shadows(d,e)},
$3$quantidade(d,e,f){return this.a.$3$quantidade(d,e,f)},
$6$cor$icone$motivo$onTap$subtitulo$titulo(d,e,f,g,h,i){return this.a.$6$cor$icone$motivo$onTap$subtitulo$titulo(d,e,f,g,h,i)},
$7$chave$cor$icone$motivo$onTap$subtitulo$titulo(d,e,f,g,h,i,j){return this.a.$7$chave$cor$icone$motivo$onTap$subtitulo$titulo(d,e,f,g,h,i,j)},
$1$gestureSettings(d){return this.a.$1$gestureSettings(d)},
$5$chave$cor$icone$onTap$titulo(d,e,f,g,h){return this.a.$5$chave$cor$icone$onTap$titulo(d,e,f,g,h)},
$7$activeTrackColor$inactiveTrackColor$overlayColor$overlayShape$thumbColor$thumbShape$trackHeight(d,e,f,g,h,i,j){return this.a.$7$activeTrackColor$inactiveTrackColor$overlayColor$overlayShape$thumbColor$thumbShape$trackHeight(d,e,f,g,h,i,j)},
$2$posicaoInicial(d,e){return this.a.$2$posicaoInicial(d,e)},
$1$animado(d){return this.a.$1$animado(d)},
$6$activeTrackColor$inactiveTrackColor$overlayShape$thumbColor$thumbShape$trackHeight(d,e,f,g,h,i){return this.a.$6$activeTrackColor$inactiveTrackColor$overlayShape$thumbColor$thumbShape$trackHeight(d,e,f,g,h,i)},
$4$heroTagCapa(d,e,f,g){return this.a.$4$heroTagCapa(d,e,f,g)},
$4$disableAnimations$padding$size$viewPadding(d,e,f,g){return this.a.$4$disableAnimations$padding$size$viewPadding(d,e,f,g)},
$7$animarAudio$cor$heroTag$livro$meta$onTap$titulo(d,e,f,g,h,i,j){return this.a.$7$animarAudio$cor$heroTag$livro$meta$onTap$titulo(d,e,f,g,h,i,j)},
$2$heroTagCapa(d,e){return this.a.$2$heroTagCapa(d,e)},
$2$mostrarDisciplina(d,e){return this.a.$2$mostrarDisciplina(d,e)},
$1$includeChildren(d){return this.a.$1$includeChildren(d)},
$1$pkceAsyncStorage(d){return this.a.$1$pkceAsyncStorage(d)},
$1$localStorage(d){return this.a.$1$localStorage(d)},
$3$broadcast$session(d,e,f){return this.a.$3$broadcast$session(d,e,f)},
$3$eTag$relativePath$validTill(d,e,f){return this.a.$3$eTag$relativePath$validTill(d,e,f)},
$1$length(d){return this.a.$1$length(d)},
$1$tailVisitor(d){return this.a.$1$tailVisitor(d)},
$2$createChild$followTailLink(d,e){return this.a.$2$createChild$followTailLink(d,e)},
$1$recursive(d){return this.a.$1$recursive(d)},
$1$extras(d){return this.a.$1$extras(d)},
$1$processingState(d){return this.a.$1$processingState(d)},
$1$disposing(d){return this.a.$1$disposing(d)},
$1$onlyDirtyChildren(d){return this.a.$1$onlyDirtyChildren(d)},
$1$usedSemanticsIds(d){return this.a.$1$usedSemanticsIds(d)},
$1$config(d){return this.a.$1$config(d)},
$2$descendant$rect(d,e){return this.a.$2$descendant$rect(d,e)},
$1$isRequired(d){return this.a.$1$isRequired(d)},
$1$isKeyboardKey(d){return this.a.$1$isKeyboardKey(d)},
$1$3$onlyFirst(d,e,f,g){return this.a.$1$3$onlyFirst(d,e,f,g)},
$1$oldLayer(d){return this.a.$1$oldLayer(d)},
$1$strokeAlign(d){return this.a.$1$strokeAlign(d)},
$5$borderRadius$shape$textDirection(d,e,f,g,h){return this.a.$5$borderRadius$shape$textDirection(d,e,f,g,h)},
$6$blend$blendMode(d,e,f,g,h,i){return this.a.$6$blend$blendMode(d,e,f,g,h,i)},
$4$textDirection(d,e,f,g){return this.a.$4$textDirection(d,e,f,g)},
$1$maximum(d){return this.a.$1$maximum(d)},
$4$isDiscrete$offset$parentBox$sliderTheme(d,e,f,g){return this.a.$4$isDiscrete$offset$parentBox$sliderTheme(d,e,f,g)},
$1$trackGap(d){return this.a.$1$trackGap(d)},
$10$enableAnimation$isDiscrete$isEnabled$parentBox$secondaryOffset$sliderTheme$textDirection$thumbCenter(d,e,f,g,h,i,j,k,l,m){return this.a.$10$enableAnimation$isDiscrete$isEnabled$parentBox$secondaryOffset$sliderTheme$textDirection$thumbCenter(d,e,f,g,h,i,j,k,l,m)},
$1$thumbSize(d){return this.a.$1$thumbSize(d)},
$12$activationAnimation$enableAnimation$isDiscrete$labelPainter$parentBox$sizeWithOverflow$sliderTheme$textDirection$textScaleFactor$value(d,e,f,g,h,i,j,k,l,m,n,o){return this.a.$12$activationAnimation$enableAnimation$isDiscrete$labelPainter$parentBox$sizeWithOverflow$sliderTheme$textDirection$textScaleFactor$value(d,e,f,g,h,i,j,k,l,m,n,o)},
$6$oldLayer(d,e,f,g,h,i){return this.a.$6$oldLayer(d,e,f,g,h,i)},
$5$olhosFechados(d,e,f,g,h){return this.a.$5$olhosFechados(d,e,f,g,h)},
$5$barba(d,e,f,g,h){return this.a.$5$barba(d,e,f,g,h)},
$6$escalaX$frente$verso(d,e,f,g,h,i){return this.a.$6$escalaX$frente$verso(d,e,f,g,h,i)},
$2$blend(d,e){return this.a.$2$blend(d,e)},
$2$radius(d,e){return this.a.$2$radius(d,e)},
$2$fechar(d,e){return this.a.$2$fechar(d,e)},
$3$color$fontSize$letterSpacing(d,e,f){return this.a.$3$color$fontSize$letterSpacing(d,e,f)},
$6$gapExtent$gapPercentage$gapStart$textDirection(d,e,f,g,h,i){return this.a.$6$gapExtent$gapPercentage$gapStart$textDirection(d,e,f,g,h,i)},
$3$color$endFraction$startFraction(d,e,f){return this.a.$3$color$endFraction$startFraction(d,e,f)},
$2$parentUsesSize(d,e){return this.a.$2$parentUsesSize(d,e)},
$1$width(d){return this.a.$1$width(d)},
$1$maxHeight(d){return this.a.$1$maxHeight(d)},
$6$cacheOrigin$overlap$precedingScrollExtent$remainingCacheExtent$remainingPaintExtent$scrollOffset(d,e,f,g,h,i){return this.a.$6$cacheOrigin$overlap$precedingScrollExtent$remainingCacheExtent$remainingPaintExtent$scrollOffset(d,e,f,g,h,i)},
$2$maxExtent$minExtent(d,e){return this.a.$2$maxExtent$minExtent(d,e)},
$2$bottomNavigationBarTop$floatingActionButtonArea(d,e){return this.a.$2$bottomNavigationBarTop$floatingActionButtonArea(d,e)},
$2$scheduleNewFrame(d,e){return this.a.$2$scheduleNewFrame(d,e)},
$4$isScrolling$newPosition$oldPosition$velocity(d,e,f,g){return this.a.$4$isScrolling$newPosition$oldPosition$velocity(d,e,f,g)},
$2$from$to(d,e){return this.a.$2$from$to(d,e)},
$5$autoGain$echoCancel$noiseSuppress$numChannels$sampleRate(d,e,f,g,h){return this.a.$5$autoGain$echoCancel$noiseSuppress$numChannels$sampleRate(d,e,f,g,h)},
$1$device(d){return this.a.$1$device(d)},
$1$query(d){return this.a.$1$query(d)},
$1$path(d){return this.a.$1$path(d)},
$2$pathSegments$query(d,e){return this.a.$2$pathSegments$query(d,e)},
$1$file(d){return this.a.$1$file(d)},
$2$bytes$file(d,e){return this.a.$2$bytes$file(d,e)},
$1$providerWeb(d){return this.a.$1$providerWeb(d)},
$1$relayout(d){return this.a.$1$relayout(d)},
$6$isNewLine$isSpace(d,e,f,g,h,i){return this.a.$6$isNewLine$isSpace(d,e,f,g,h,i)},
$9$abrir$dinamica$obs$oculta$seguro(d,e,f,g,h,i,j,k,l){return this.a.$9$abrir$dinamica$obs$oculta$seguro(d,e,f,g,h,i,j,k,l)},
$7$corIcone$estrela$perigo$subtitulo(d,e,f,g,h,i,j){return this.a.$7$corIcone$estrela$perigo$subtitulo(d,e,f,g,h,i,j)},
$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,g,h,i,j,k,l,m,n,o){return this.a.$12$cor$gestante$maoDireitaX$maoDireitaY$maoEsquerdaX$maoEsquerdaY$mascara$sentada$triste(d,e,f,g,h,i,j,k,l,m,n,o)}}
A.bfo.prototype={
aJ(){return C.a7(["componentId",this.a,"path",this.b],x.N,x.z)}}
A.ayS.prototype={
cei(d){var w=this.b.h(0,d)
return w==null?D.r:w},
aMR(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=this,m=n.a,l=m.h(0,d)
if(l==null)l=D.t
w=l.length
v=n.c
u=n.b
t=0
for(;t<l.length;l.length===w||(0,C.K)(l),++t){s=l[t]
r=u.h(0,s)
if(r!=null)r.H(0,d)
r=v.h(0,s)
if(r!=null)r.H(0,d)}q=C.a([],x.s)
for(l=new C.oJ(A.avi(f,g.h(0,e)).a()),w=x.N,r=x.S;l.t();){s=l.b.a
q.push(s)
p=u.h(0,s)
if(p==null){p=C.ar(w)
u.n(0,s,p)}p.E(0,d)
o=v.h(0,s)
if(o==null){o=C.J(w,r)
v.n(0,s,o)}p=o.h(0,d)
o.n(0,d,(p==null?0:p)+1)}m.n(0,d,q)
n.x.n(0,e,g.h(0,e))},
c_G(a4,a5,a6,a7,a8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="Pattern matching error"
if(a1.e>a6)return!1
for(w=a1.x,w=new C.bx(w,C.N(w).i("bx<1,2>")).gT(0);w.t();){v=w.d
u=v.a
t=a2
s=v.b
t=s
r=u
if(a5.h(0,r)!=t)return!1}q=new A.bg1(a4,a7)
for(w=new C.bx(a4,C.N(a4).i("bx<1,2>")).gT(0),v=a1.a;w.t();){p=w.d
o=p.a
r=a2
n=a2
m=!1
l=p.b
k=l.a
p=k
p=typeof p=="string"
if(p){n=l.b
r=k}j=o
if(!p)throw C.y(C.aX(a3))
a1.aMR(j,r,n,a5)
p=v.h(0,j)
if(D.c.k(p==null?D.t:p,j))return!1}i=C.wy(a2,x.N)
for(w=new C.iw(a4,a4.r,a4.e),p=a1.d;w.t();){m=w.d
h=v.h(0,m)
if(h==null)h=D.t
g=h.length
f=0
e=0
for(;e<h.length;h.length===g||(0,C.K)(h),++e){d=h[e]
a0=p.h(0,d)
if(a0==null)a0=0
if(q.$1(d)&&a0>=f)f=a0+1}p.n(0,m,f)
i.j1(0,m)}for(w=a1.b;!i.gae(0);){j=i.uS()
f=p.h(0,j)
if(f==null)f=0
if(f>a6)return!1
if(f>a1.e)a1.e=f
v=w.h(0,j)
if(v==null)v=D.r
v=v.gT(v)
m=f+1
while(v.t()){h=v.gC(v)
g=p.h(0,h)
if((g==null?0:g)<=f){p.n(0,h,m)
i.j1(0,h)}}}return a1.bfV(a4,q,a8)},
axv(d,e,f,g,h){var w,v
if(f>D.m.hH(h,g))return!1
w=f*g
v=d.h(0,e)
if(v==null)v=0
if(w>h-v)return!1
d.n(0,e,v+w)
return!0},
bfV(b4,b5,b6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1=this,b2=null,b3="Pattern matching error"
if(b6<1)return!1
if(b1.w||b1.r>b6)return!1
w=C.N(b4).i("bo<1>")
v=C.I(new C.bo(b4,w),w.i("M.E"))
D.c.bg(v,new A.bg_(b1))
w=x.N
u=C.J(w,x.S)
for(t=v.length,s=b1.f,r=b1.a,q=b1.c,p=0;p<v.length;v.length===t||(0,C.K)(v),++p){o=v[p]
n=s.h(0,o)
if(n==null)n=1
m=r.h(0,o)
if(m==null)m=D.t
l=m.length
k=1
j=0
for(;j<m.length;m.length===l||(0,C.K)(m),++j){i=m[j]
if(b5.$1(i)){h=s.h(0,i)
g=h==null?1:h}else g=1
if(g>b6-k)return!1
k+=g}s.n(0,o,k)
if(k>b1.r)b1.r=k
f=k-n
if(f>0){e=q.h(0,o)
if(e!=null)for(m=new C.q8(e,e.r,e.e,C.N(e).i("q8<1,2>"));m.t();){l=m.d
d=l.a
a0=b2
a1=l.b
a0=a1
a2=d
if(!b4.W(0,a2)&&!b1.axv(u,a2,f,a0,b6))return!1}}}if(u.a===0)return!0
t=u.$ti.i("bo<1>")
a3=C.ct(new C.bo(u,t),w)
a4=C.I(new C.bo(u,t),w)
for(w=b1.b,a5=0;a5<a4.length;++a5){t=w.h(0,a4[a5])
if(t==null)t=D.r
t=t.gT(t)
while(t.t()){r=t.gC(t)
if(a3.E(0,r))a4.push(r)}}a6=C.I(a3,C.N(a3).c)
D.c.bg(a6,new A.bg0(b1))
for(w=a6.length,p=0;p<a6.length;a6.length===w||(0,C.K)(a6),++p){o=a6[p]
f=u.h(0,o)
if(f==null)f=0
if(f<=0)continue
a7=s.h(0,o)
if(a7==null)a7=1
if(f>b6-a7)return!1
a8=a7+f
s.n(0,o,a8)
if(a8>b1.r)b1.r=a8
e=q.h(0,o)
if(e!=null)for(t=new C.q8(e,e.r,e.e,C.N(e).i("q8<1,2>"));t.t();){r=t.d
a9=r.a
a0=b2
b0=r.b
a0=b0
a2=a9
if(!b1.axv(u,a2,f,a0,b6))return!1}}return!0}}
A.pW.prototype={
scbY(d,e){var w,v
A.VD(e)
w=A.b77(e)
v=this.d
v===$&&C.e()
if(D.kE.jH(v.cw(),w))return
v.ms(0,w)
this.r.m5(w)},
aJ(){var w,v=this,u=C.c8(v.e,x.N,x.z)
u.n(0,"id",v.a)
u.n(0,"component",v.b)
w=v.c
if(w!=null)u.n(0,"@catalogId",w)
w=v.d
w===$&&C.e()
if(w.cw()!=null)u.n(0,"@metadata",w.cw())
return u}}
A.bKt.prototype={}
A.aKb.prototype={
chk(d){var w=d.a,v=this.y
if(w==null?v==null:w===v)return
this.y=w;++this.d},
c8Y(d,e){return this.a.W(0,e)},
gc1u(){var w,v=this.w
if(v==null){v=C.ar(x.x)
for(w=this.a,w=new C.fh(w,w.r,w.e);w.t();)v.E(0,w.d.c)
v=C.I(v,v.$ti.c)
this.w=v}return v},
aR6(d){var w,v,u,t=this
t.bnU(d)
t.a.n(0,d.a,d)
w=t.w
if(x.j.b(w)){v=!D.c.k(w,d.c)
u=w}else{u=null
v=!1}if(v)(u&&D.c).E(u,d.c)
t.axz(d)},
c9W(b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=null,a7="Pattern matching error",a8="Component with id '",a9="STATE_ERROR",b0=C.a(b1.slice(0),C.a3(b1))
if(b0.length===0)return
w=C.ar(x.N)
for(v=C.h4(b0,0,x.eq),u=J.af(v.a),v=v.b,t=new C.fR(u,v),s=this.a,r=-1;t.t();r=o){q=t.c
q=q>=0?new C.W(v+q,u.gC(u)):C.ay(C.d7())
p=q.a
o=a6
n=a6
m=!1
l=q.b
k=l.a
q=k
if(C.jL(q)){j=l.b
q=j
q=q instanceof A.pW
if(q)n=j
o=k}else q=m
i=p
if(!q)throw C.y(C.aX(a7))
q=n.a
if(s.W(0,q))C.ay(A.b8I(a8+q+"' already exists.",a6,a9,a6,a6))
if(!w.E(0,q))throw C.y(A.b8I(a8+q+"' is added twice.",a6,a9,a6,a6))
q=r+1
m=s.a+i
if(o<q||o>m)C.ay(C.fO(o,q,m,"index",a6))}h=D.c.gN(b0).a
v=C.N(s).i("bx<1,2>")
v=C.e9v(new C.bx(s,v),h,v.i("M.E"))
g=C.I(v,C.N(v).i("M.E"))
for(v=g.length,f=0;f<g.length;g.length===v||(0,C.K)(g),++f)s.H(0,g[f].a)
for(v=b0.length,e=h,d=0,f=0;f<b0.length;b0.length===v||(0,C.K)(b0),++f){u=b0[f]
a0=u.a
n=a6
a1=u.b
n=a1
o=a0
for(;e<o;d=a2){a2=d+1
a3=g[d]
s.n(0,a3.a,a3.b);++e}s.n(0,n.a,n);++e}s.U5(s,C.bV(g,d,a6,C.a3(g).c))
n=this.w=null
for(v=b0.length,f=0;f<b0.length;b0.length===v||(0,C.K)(b0),++f){a4=b0[f].b
a5=a4
this.axz(a5)}},
bnU(d){var w=d.a
if(this.a.W(0,w))throw C.y(A.b8I("Component with id '"+w+"' already exists.",null,"STATE_ERROR",null,null))},
axz(d){++this.d
d.f.ln(0,new A.bTZ(this))
this.b.m5(d)},
acf(d){var w=this,v=w.a.H(0,d)
if(v!=null){++w.d
w.w=null
v.f.m()
v.r.m()
w.c.m5(d)}},
bP4(d){var w,v,u=this,t=u.a.h(0,d)
if(t==null)return B.ad9
w=t.e
v=u.y
if(v==null){v=u.x
if(v==null)v=B.d6G
else v=A.edv(v)
v=u.y=v}return A.avi(w,J.r(v,t.b))},
c1A(a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="VALIDATION_FAILED"
A.f4w(a0)
w=x.N
v=x.hN
u=C.J(w,v)
for(t=a0.length,s=f.a,r=0;r<a0.length;a0.length===t||(0,C.K)(a0),++r){q=a0[r]
p=J.Q(q)
o=p.h(q,"id")
if(typeof o!="string")throw C.y(A.cT("Component missing an 'id'.",e,d,B.aO,e,e,e))
n=p.h(q,"component")
m=s.h(0,o)
if(typeof n=="string")u.n(0,o,new C.W(n,q))
else if(m!=null)u.n(0,o,new C.W(m.b,q))
else throw C.y(A.cT("Cannot create component "+o+" without a 'component' type.",e,d,B.aO,e,e,e))}if(a1.b)l=a1.a||a1.c
else l=!1
k=f.e
j=k!=null&&f.f===f.d
f.e=null
f.f=-1
t=!1
if(l)if(j){p=!0
if(!a1.c){i=a1.r
h=i==null
if(!u.W(0,h?a3:i))p=s.W(0,h?a3:i)}if(p)t=k.c_G(u,a2,50,f.gc8X(f),1e4)}if(t){f.e=k
f.r=a0
return k}w=C.J(w,v)
for(v=new C.bx(s,C.N(s).i("bx<1,2>")).gT(0);v.t();){g=v.d
t=g.a
s=g.b
w.n(0,t,new C.W(s.b,s.e))}w.v(0,u)
v=w.$ti.i("bo<1>")
A.evk(C.ct(new C.bo(w,v),v.i("M.E")),new A.bU_(w,a2),a1,a3)
if(l){f.e=A.eHc(w,a2)
f.r=a0}return e},
m(){var w,v=this,u=v.a,t=C.N(u).i("bo<1>")
u=C.I(new C.bo(u,t),t.i("M.E"))
t=u.length
w=0
for(;w<u.length;u.length===t||(0,C.K)(u),++w)v.acf(u[w])
v.e=null
v.b.m()
v.c.m()}}
A.bhV.prototype={
h1(d,e){var w,v,u,t,s,r,q,p=null,o=A.bhY(e),n=o.length
if(n===0)return this.a
w=this.a
for(v=x.j,u=x.G,t=0;t<o.length;o.length===n||(0,C.K)(o),++t){s=o[t]
if(w==null)return p
if(u.b(w))w=J.r(w,s)
else if(v.b(w)){r=$.a5L()
q=r.b.test(s)?C.ba(s,p):p
if(q==null||q<0||q>=J.am(w))return p
w=J.r(w,q)}else return p}return w},
aGf(d){var w,v,u,t,s,r,q,p=d.length
if(p===0)return!0
w=this.a
for(v=x.j,u=x.G,t=0;t<d.length;d.length===p||(0,C.K)(d),++t){s=d[t]
if(u.b(w)){r=J.df(w)
if(!r.W(w,s))return!1
w=r.h(w,s)}else if(v.b(w)){r=$.a5L()
q=r.b.test(s)?C.ba(s,null):null
if(q==null||q<0||q>=J.am(w))return!1
w=J.r(w,q)}else return!1}return!0},
Bo(d,e,f){var w=A.bhY(e)
if(w.length!==0&&f==null&&!this.aGf(w))return
if(w.length!==0)A.eHJ(this.a,w,e)
A.Dk(new A.bi2(this,w,f==null?null:A.azt(f)))},
ciV(d,e){var w,v,u,t,s,r,q,p,o=this,n={},m=A.eiz(A.bhY(d))
n.a=null
w=o.b
v=w.h(0,m)
if(v!=null){u=v.a.deref()
n.a=u
t=u}else t=null
if(t==null){u=n.a=A.rz(o.h1(0,m),null,x.X)
w.n(0,m,new C.oK(new ($.HT())(u),x.oZ))
o.bO_()
w=u}else w=t
if(C.eI(e)===D.azw||C.eI(e)===B.faV||e.i("L<0>").b([]))return e.i("rv<0?>").a(w)
s=new C.W(m,C.eI(e))
w=o.c
r=w.h(0,s)
if(r!=null){q=r.a.deref()
if(q!=null)return e.i("rv<0?>").a(q)}p=A.Ac(new A.bi3(n,e),e.i("0?"))
w.n(0,s,new C.oK(new ($.HT())(p),x.nR))
return p},
bIl(d){var w,v,u,t=A.eiz(d),s=t==="/"?"/":t+"/",r=this.b,q=C.N(r).i("bo<1>")
r=C.I(new C.bo(r,q),q.i("M.E"))
q=r.length
w=0
for(;w<r.length;r.length===q||(0,C.K)(r),++w){v=r[w]
u=!0
if(t!==v)if(!D.b.R(v,s))u=D.b.R(t,v==="/"?"/":v+"/")
if(u)this.bwj(v)}},
bwj(d){var w,v,u=this.b,t=u.h(0,d)
if(t==null)return
w=t.a.deref()
if(w==null){u.H(0,d)
return}v=this.h1(0,d)
A:{if(x.G.b(v)){u=C.c8(v,x.N,x.X)
break A}if(x.f.b(v)){u=x.X
u=C.c8(v,u,u)
break A}if(x.j.b(v)){u=C.I(v,x.X)
break A}u=v
break A}w.ms(0,u)},
bO_(){var w=this.b
w.cR(w,new A.bi0())
w=this.c
w.cR(w,new A.bi1())},
m(){var w=this.d,v=C.I(w,x.aV),u=v.length,t=0
for(;t<v.length;v.length===u||(0,C.K)(v),++t)v[t].v2(0)
w.a9(0)
this.b.a9(0)
this.c.a9(0)}}
A.mL.prototype={}
A.pX.prototype={
aJ(){var w,v=this,u=x.N,t=C.J(u,x.X)
t.n(0,"surfaceId",v.b)
w=v.c
if(w!=null)t.n(0,"catalogId",w)
w=v.d
if(w!=null)t.n(0,"theme",w)
t.n(0,"sendDataModel",v.e)
w=v.f
if(w!=null)t.n(0,"components",w)
w=v.r
if(w!=null)t.n(0,"dataModel",w)
w=v.w
if(w!=null)t.n(0,"metadata",w)
return C.a7(["version",v.a,"createSurface",t],u,x.z)}}
A.CR.prototype={
aJ(){var w=x.N
return C.a7(["version",this.a,"updateComponents",C.a7(["surfaceId",this.b,"components",this.c],w,x.K)],w,x.z)}}
A.Mo.prototype={
aJ(){var w,v=this,u=v.a,t=x.N,s=C.J(t,x.X)
s.n(0,"surfaceId",v.b)
w=v.c
if(w!=null)s.n(0,"path",w)
if(v.e||A.ede(u,"v1.0")>=0)s.n(0,"value",v.d)
return C.a7(["version",u,"updateDataModel",s],t,x.z)}}
A.B8.prototype={
aJ(){var w=x.N
return C.a7(["version",this.a,"deleteSurface",C.a7(["surfaceId",this.b],w,w)],w,x.z)}}
A.AP.prototype={
aJ(){var w=this,v=x.N,u=C.J(v,x.X),t=w.b
if(t!=null)u.n(0,"surfaceId",t)
u.n(0,"functionCallId",w.c)
u.n(0,"callFunction",w.d)
return C.a7(["version",w.a,"callRendererFunction",u],v,x.z)}}
A.NS.prototype={
aJ(){return C.a7(["version",this.a,"agentFunctionResponse",this.b.aJ()],x.N,x.z)}}
A.I0.prototype={
aJ(){var w,v=C.J(x.N,x.X)
v.n(0,"functionCallId",this.a)
w=this.c
if(w instanceof A.VQ)v.n(0,"error",w.aJ())
else v.n(0,"value",this.b)
return v}}
A.VQ.prototype={
aJ(){return C.a7(["code",this.a,"message",this.b],x.N,x.X)}}
A.a6d.prototype={
aJ(){return C.a7(["messages",this.ci_()],x.N,x.X)},
ci_(){var w,v,u,t=C.a([],x.bV)
for(w=this.a,v=w.length,u=0;u<v;++u)t.push(w[u].aJ())
return t}}
A.a63.prototype={
aJ(){var w,v=this,u=C.J(x.N,x.z)
u.n(0,"name",v.a)
u.n(0,"surfaceId",v.b)
u.n(0,"sourceComponentId",v.c)
u.n(0,"timestamp",v.d.d5().ce())
u.n(0,"context",v.e)
w=v.f
if(w!=null&&w.length!==0)u.n(0,"userMessage",w)
w=v.r
if(w!=null)u.n(0,"catalogId",w)
w=v.w
if(w!=null)u.n(0,"metadata",w)
return u},
gbJ(d){return this.a}}
A.a64.prototype={
bbT(d,e,f,g,h,i,j){var w,v=this,u="VALIDATION_FAILED",t=null
if(v.a!==u)return
i=v.d
if(i==null||i.length===0)throw C.y(A.cT("Field 'error.path' is required of a 'VALIDATION_FAILED' error.",t,u,B.aO,t,t,t))
w=!0
if(v.b!=null)if(v.f==null){w=v.r
w=w.gbA(w)}if(w)throw C.y(A.cT("A 'VALIDATION_FAILED' error must name the 'surfaceId' and 'path' that failed, and carry no other fields.",t,u,B.aO,t,t,t))},
aJ(){var w,v=this,u=C.c8(v.r,x.N,x.z)
u.n(0,"code",v.a)
w=v.b
if(w!=null)u.n(0,"surfaceId",w)
w=v.e
if(w!=null)u.n(0,"functionCallId",w)
u.n(0,"message",v.c)
w=v.d
if(w!=null)u.n(0,"path",w)
w=v.f
if(w!=null)u.n(0,"details",w)
return u}}
A.bJw.prototype={}
A.XO.prototype={
aJ(){return C.a7(["version",this.a,"error",this.b.aJ()],x.N,x.z)}}
A.aHz.prototype={
aJ(){return C.a7(["version",this.a,"rendererFunctionResponse",this.b.aJ()],x.N,x.z)}}
A.awn.prototype={
chZ(d){var w=C.J(x.N,x.X)
w.n(0,"supportedCatalogIds",this.a)
return w}}
A.b8G.prototype={
c7K(d){var w,v,u=this.a,t=u.h(0,d)
if(t!=null)return t
for(u=new C.bx(u,C.N(u).i("bx<1,2>")).gT(0),w=d.c;u.t();){v=u.d
if(A.HG(v.a.c,w))return v.b}return null},
aJ(){var w,v,u,t=C.J(x.N,x.X)
for(w=this.a,w=new C.bx(w,C.N(w).i("bx<1,2>")).gT(0);w.t();){v=w.d
u=v.a
t.n(0,u.c,v.b.chZ(u))}return t}}
A.aKc.prototype={
ao2(d){var w=this,v=w.a,u=d.a
if(v.W(0,u))throw C.y(A.b8I("Surface '"+u+"' already exists in this group.",null,"STATE_ERROR",null,u))
v.n(0,u,d)
w.b.n(0,u,d.ax.ln(0,w.f.gaUb()))
w.c.n(0,u,d.ay.ln(0,w.r.gaUb()))
w.d.m5(d)},
a8i(d){var w=this.a5H(0,d)
if(w!=null){w.m()
this.e.m5(d)}},
a5H(d,e){var w,v=this.a.H(0,e)
if(v!=null){w=this.b.H(0,e)
if(w!=null)w.v2(0)
w=this.c.H(0,e)
if(w!=null)w.v2(0)}return v},
m(){var w,v,u,t,s,r,q=this
for(w=q.a,w=C.iy(new C.bo(w,C.N(w).i("bo<1>")),!0,x.N),v=w.length,u=q.e,t=0;t<v;++t){s=w[t]
r=q.a5H(0,s)
if(r!=null){r.m()
u.m5(s)}}q.d.m()
u.m()
q.f.m()
q.r.m()}}
A.VT.prototype={
q(d){return"A2uiWarning("+this.a+": "+this.b+")"}}
A.tQ.prototype={
gc0B(){return new C.my(this.c,x.mr.cA(this.$ti.i("is<1,jo>")).i("my<1,2>"))},
gc1a(){var w=this.as
if(w==null)return null
return new A.bU0(this,w)},
Mn(d,e){var w,v=this,u=null,t="CATALOG_ERROR"
if(d!=null){w=v.c.h(0,d)
return w==null?C.ay(A.awk("Catalog not found: "+d+". "+e+" names a catalog surface '"+v.a+"' does not have. Available: "+J.NM(v.gc0B().gcb(0),", ")+".",d,u,t,u,u,u)):w}w=v.b
return w==null?C.ay(A.awk(e+" names no catalogId and surface '"+v.a+"' has no default catalogId.",u,u,t,u,u,u)):w},
rM(d){return this.Mn(d,"Item")},
Vr(d,e,f,g){return this.c69(d,e,f,g)},
c69(d,e,f,g){var w=0,v=C.m(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$Vr=C.i(function(h,a0){if(h===1)return C.j(a0,v)
for(;;)switch(w){case 0:A.VD(f)
w=d.W(0,"event")&&x.f.b(d.h(0,"event"))?3:5
break
case 3:s=C.bQ(x.f.a(d.h(0,"event")),x.N,x.z)
w=4
break
case 5:w=!d.W(0,"name")?6:7
break
case 6:w=8
return C.b(t.pU(A.DC("INVALID_ACTION",d,null,"Invalid action payload in component '"+e+"': missing event or action name.",null,t.a)),$async$Vr)
case 8:w=1
break
case 7:s=d
case 4:r=A.f8U(s.W(0,"metadata")?s.h(0,"metadata"):d.h(0,"metadata"),f)
q=s.h(0,"name")
w=typeof q!="string"||q.length===0?9:10
break
case 9:w=11
return C.b(t.pU(A.DC("INVALID_ACTION",d,null,"Invalid action payload in component '"+e+"': action name must be a non-empty string.",null,t.a)),$async$Vr)
case 11:w=1
break
case 10:p=s.h(0,"context")
if(x.f.b(p)){o=A.b5R(p)
if(x.P.b(o))n=o
else{m=C.J(x.N,x.z)
for(l=J.dr(p),l=l.gT(l);l.t();){k=l.gC(l)
m.n(0,J.a_(k.a),A.b5R(k.b))}n=m}}else n=D.bJ
if(g==null){m=t.Q.a.h(0,e)
j=m==null?null:m.c}else j=g
m=!1
if(j!=null)if(j.length!==0){m=t.b
m=j!==(m==null?null:m.a)}i=m?j:null
m=new C.aD(Date.now(),0,!1).d5()
l=typeof s.h(0,"userMessage")=="string"?C.bl(s.h(0,"userMessage")):null
t.ax.m5(new A.a63(q,t.a,e,m,n,l,i,r))
case 1:return C.k(u,v)}})
return C.l($async$Vr,v)},
pU(d){return this.c6a(d)},
c6a(d){var w=0,v=C.m(x.H),u,t=this
var $async$pU=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:if(t.CW){w=1
break}C.k0(new A.bU1(t,d))
case 1:return C.k(u,v)}})
return C.l($async$pU,v)},
apI(d){return this.c6f(d)},
c6f(d){var w=0,v=C.m(x.H),u,t=this
var $async$apI=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:if(t.CW){w=1
break}C.k0(new A.bU2(t,new A.VT(d.a,d.b,d.c)))
case 1:return C.k(u,v)}})
return C.l($async$apI,v)},
m(){var w,v,u=this
u.CW=!0
w=$.egk()
C.h2(u)
v=w.a.get(u)
if(v!=null){v.b=!0
v.d.a9(0)}w.n(0,u,null)
u.z.m()
u.Q.m()
u.f.m()
u.ax.m()
C.k0(new A.bU3(u))}}
A.iG.prototype={
aJ(){var w,v=this,u=C.J(x.N,x.X)
u.n(0,"valid",v.a)
w=v.b
if(w!=null)u.n(0,"message",w)
w=v.c
if(w!=null)u.n(0,"code",w)
w=v.d
if(w!=null)u.n(0,"severity",w)
return u},
u(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof A.iG&&e.a===v.a&&e.b==v.b&&e.c==v.c&&e.d==v.d
else w=!0
return w},
gG(d){var w=this
return C.aU(w.a,w.b,w.c,w.d,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){var w=this
return"ValidationResult(valid: "+w.a+", message: "+C.n(w.b)+", code: "+C.n(w.c)+", severity: "+C.n(w.d)+")"}}
A.blV.prototype={
as0(d,e){var w,v,u,t,s,r,q,p=null,o="EXPRESSION_ERROR",n=e.length
if(n>1e4)throw C.y(A.jk("Expression template length ("+n+") exceeds maximum limit (10000)",p,o,p,p,p,p))
if(!D.b.k(e,"${"))return[e]
w=[]
v=new A.aZK(e)
while(u=v.b,u<n){if(w.length>=1000)throw C.y(A.jk("Expression parts count exceeds maximum limit (1000)",p,o,p,p,p,p))
if(D.b.ef(e,"${",u)){v.or(0,2)
t=this.aY0(this.aDD(v),1)
if(t!=null)w.push(t)}else if(D.b.ef(e,"\\${",u)){v.or(0,1)
s=v.b
v.or(0,2)
r=D.b.Z(e,s,v.b)
if(w.length!==0&&typeof D.c.gam(w)=="string")w[w.length-1]=C.bl(D.c.gam(w))+r
else w.push(r)}else{while(q=v.b,q<n){if(D.b.ef(e,"${",q)||D.b.ef(e,"\\${",q))break
v.k8(0)}r=D.b.Z(e,u,q)
if(w.length!==0&&typeof D.c.gam(w)=="string")w[w.length-1]=C.bl(D.c.gam(w))+r
else w.push(r)}}n=C.a3(w).i("X<1>")
n=C.I(new C.X(w,new A.blW(),n),n.i("M.E"))
return n},
aDD(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.b,p=d.a,o=p.length,n=1
for(;;){w=d.b
if(!(w<o&&n>0))break
v=d.k8(0)
if(v==="{")++n
else if(v==="}")--n
else if(v==="'"||v==='"'){for(;;){if(!(d.b<o)){u=!1
break}t=d.k8(0)
if(t==="\\"){if(d.b>=o)throw C.y(A.jk("Unclosed string literal in unclosed interpolation: trailing backslash before end of input",s,r,s,s,s,s))
d.k8(0)}else if(t===v){u=!0
break}}if(!u)throw C.y(A.jk("Unclosed string literal in unclosed interpolation: missing "+v,s,r,s,s,s,s))}}if(n>0)throw C.y(A.jk("Unclosed interpolation: missing '}'",s,r,s,s,s,s))
return D.b.Z(p,q,w-1)},
aY0(d,e){var w,v,u,t=null,s=D.b.p(d),r=s.length
if(r===0)return""
w=new A.aZK(s)
v=this.aJD(w,e)
w.xU()
u=w.b
if(u<r)throw C.y(A.jk("Unexpected characters at end of expression: '"+D.b.aw(s,u)+"'",t,"EXPRESSION_ERROR",t,t,t,t))
return v},
aJD(d,e){var w,v,u,t=this,s=null,r="EXPRESSION_ERROR"
if(e>100)throw C.y(A.jk("Max recursion depth reached in parse",s,r,s,s,s,s))
d.xU()
w=d.b
v=d.a
if(w>=v.length)return""
if(D.b.ef(v,"${",w)){d.or(0,2)
return t.aY0(t.aDD(d),e+1)}if(d.cw()==="'"||d.cw()==='"')return t.bM0(d)
if(t.bEk(d))return t.bLX(d)
if(d.arq("true"))return!0
if(d.arq("false"))return!1
if(d.arq("null"))return s
u=t.bRU(d)
d.xU()
if(d.cw()==="(")return t.bLV(u,d,e)
else{if(D.b.R(u,"@"))throw C.y(A.jk("Expected '(' after function name '"+u+"'",s,r,s,s,s,s))
if(u.length===0)return""
w=x.N
return C.a7(["path",u],w,w)}},
bRU(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.b
if(d.cw()==="@"){w=d.lH(1)
if(!this.bE7(w)&&w!=="_")throw C.y(A.jk("Invalid identifier starting with '@' in expression",s,r,s,s,s,s))
d.k8(0)
for(v=d.a,u=v.length;d.b<u;){t=d.cw()
if(this.bE6(t)||t==="_")d.k8(0)
else break}return D.b.Z(v,q,d.b)}for(v=d.a,u=v.length;d.b<u;){t=d.cw()
if(A.ec9(t)||t==="/"||t==="."||t==="-")d.k8(0)
else if(t==="~"){w=d.lH(1)
if(w!=="0"&&w!=="1")throw C.y(A.jk("Invalid escape sequence '~"+(D.b.gae(w)?"":w)+"' in path: expected '~0' or '~1'",s,r,s,s,s,s))
d.or(0,2)}else break}return D.b.Z(v,q,d.b)},
bLV(d,e,f){var w,v,u,t,s,r=null,q="EXPRESSION_ERROR"
if(d.length!==0&&!D.b.R(d,"@")&&!A.xL(d,!1))throw C.y(A.jk("Invalid function name '"+d+"'",r,q,r,r,r,r))
e.aro(0,"(")
e.xU()
w=x.N
v=C.J(w,x.z)
u=f+1
t=e.a.length
for(;;){if(!(e.b<t&&e.cw()!==")"))break
s=this.bRT(e)
e.xU()
if(!e.aro(0,":"))throw C.y(A.jk("Expected ':' after argument name '"+s+"' in function '"+d+"'",r,q,r,r,r,r))
if(s.length===0)throw C.y(A.jk("Expected argument name before ':' in function '"+d+"'",r,q,r,r,r,r))
e.xU()
v.n(0,s,this.aJD(e,u))
e.xU()
if(e.cw()===","){e.k8(0)
e.xU()}}if(!e.aro(0,")"))throw C.y(A.jk("Expected ')' after function arguments for '"+d+"'",r,q,r,r,r,r))
return C.a7(["call",d,"args",v,"returnType","any"],w,x.K)},
bRT(d){var w,v=d.a,u=v.length
if(d.b>=u||!A.xL(d.cw(),!1))return""
w=d.b
d.k8(0)
for(;;){if(!(d.b<u&&A.ec9(d.cw())))break
d.k8(0)}return D.b.Z(v,w,d.b)},
bM0(d){var w,v,u,t,s=null,r="EXPRESSION_ERROR",q=d.k8(0)
for(w=d.a.length,v="";d.b<w;){u=d.k8(0)
if(u==="\\"){if(d.b>=w)throw C.y(A.jk("Unclosed string literal: trailing backslash before end of input",s,r,s,s,s,s))
t=d.k8(0)
if(t==="n")v+="\n"
else if(t==="t")v+="\t"
else v=t==="r"?v+"\r":v+t}else if(u===q)return v.charCodeAt(0)==0?v:v
else v+=u}throw C.y(A.jk("Unclosed string literal: missing "+q,s,r,s,s,s,s))},
bEk(d){var w=d.cw(),v=w==="-"||w==="+"?1:0
if(this.a2O(d.lH(v)))return!0
return d.lH(v)==="."&&this.a2O(d.lH(v+1))},
bLX(d){var w,v,u,t=null,s="EXPRESSION_ERROR",r=d.b
if(d.cw()==="-"||d.cw()==="+")d.k8(0)
for(;;){if(!(this.a2O(d.cw())||d.cw()==="."))break
d.k8(0)}this.bTO(d)
w=D.b.Z(d.a,r,d.b)
v=$.eDk()
if(!v.b.test(w))throw C.y(A.jk("Invalid number literal: '"+w+"'",t,s,t,t,t,t))
u=A.f9f(w)
if(!isFinite(u))throw C.y(A.jk("Number literal is out of range: '"+w+"'",t,s,t,t,t,t))
return u},
bTO(d){if(d.cw()!=="e"&&d.cw()!=="E")return
d.k8(0)
if(d.cw()==="+"||d.cw()==="-")d.k8(0)
while(this.a2O(d.cw()))d.k8(0)},
bE7(d){var w,v
if(d.length===0)return!1
w=d.charCodeAt(0)
if(!(w>=65&&w<=90))v=w>=97&&w<=122
else v=!0
return v},
bE6(d){var w,v
if(d.length===0)return!1
w=d.charCodeAt(0)
v=!0
if(!(w>=48&&w<=57))if(!(w>=65&&w<=90))v=w>=97&&w<=122
return v},
a2O(d){var w
if(d.length===0)return!1
w=d.charCodeAt(0)
return w>=48&&w<=57}}
A.aZK.prototype={
lH(d){var w,v=this.b+d,u=this.a,t=u.length
if(v>=t)return""
w=v+2
return C.fi(new C.tG(D.b.Z(u,v,w<=t?w:t)).gN(0))},
cw(){return this.lH(0)},
or(d,e){var w,v,u,t,s,r,q=this
if(e==null)w=q.cw().length===0?1:q.cw().length
else w=e
v=q.b
u=q.a
t=u.length
s=Math.min(v,t)
r=Math.min(v+w,t)
q.b=r
return D.b.Z(u,s,r)},
k8(d){return this.or(0,null)},
aro(d,e){if(this.cw()===e){this.k8(0)
return!0}return!1},
arq(d){var w,v,u=this
if(D.b.ef(u.a,d,u.b)){w=d.length
v=u.lH(w)
if(v.length===0||!A.ec9(v)){u.or(0,w)
return!0}}return!1},
xU(){var w,v=this,u=v.a.length
for(;;){if(v.b<u){w=v.cw().charCodeAt(0)
w=w===32||w===9||w===10||w===13}else w=!1
if(!w)break
v.k8(0)}}}
A.lo.prototype={
ad2(d){var w=this
if(w.d!=null||d==null)return w
return new A.lo(w.a,w.b,w.c,d)},
aJ(){var w,v=this,u=C.J(x.N,x.X)
u.n(0,"path",v.a)
u.n(0,"code",v.b)
u.n(0,"message",v.c)
w=v.d
if(w!=null)u.n(0,"surfaceId",w)
return u},
u(d,e){var w,v=this
if(e==null)return!1
if(v!==e)w=e instanceof A.lo&&e.a===v.a&&e.b===v.b&&e.c===v.c&&e.d==v.d
else w=!0
return w},
gG(d){var w=this
return C.aU(w.a,w.b,w.c,w.d,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){return"A2uiErrorDetail("+this.a+" ["+this.b+"]: "+this.c+")"}}
A.ig.prototype={
kj(d,e){var w=this,v=w.d,u=v==null?e:v,t=w.e,s=t==null?d:t
if(u==v&&s==t)return w
return new A.ig(w.a,w.b,w.c,u,s)},
rT(d){return this.kj(null,d)},
q(d){var w=this,v=w.c,u=v!=null?" (cause: "+C.n(v)+")":""
return C.aC(w).q(0)+" ["+w.b+"]: "+w.a+u},
$ibF:1}
A.mf.prototype={
qj(d,e,f,g){var w,v,u,t,s,r=this,q=r.d
if(q==null)q=g
w=r.e
if(w==null)w=e
v=f==null?r.f:f
u=d==null?r.r:d
t=C.a3(u).i("ab<1,lo>")
s=C.I(new C.ab(u,new A.b8J(q),t),t.i("at.E"))
return new A.mf(v,C.fM(s,x.v),r.a,r.b,r.c,q,w)},
kj(d,e){return this.qj(null,d,null,e)},
rT(d){return this.qj(null,null,null,d)},
atK(d,e,f){return this.qj(d,null,e,f)},
q(d){var w,v=this,u=v.f,t=u!=null&&u.length!==0?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.aC(v).q(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.VO.prototype={
kj(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.VO(v.f,v.a,v.b,v.c,u,w)},
rT(d){return this.kj(null,d)},
q(d){var w,v=this,u=v.f,t=u.length!==0?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.aC(v).q(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.mK.prototype={
kj(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.mK(v.f,v.r,v.a,v.b,v.c,u,w)},
rT(d){return this.kj(null,d)}}
A.VS.prototype={
kj(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.VS(v.a,v.b,v.c,u,w)},
rT(d){return this.kj(null,d)}}
A.a6_.prototype={
kj(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.a6_(v.f,v.a,v.b,v.c,u,w)},
rT(d){return this.kj(null,d)}}
A.Av.prototype={
kj(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return new A.Av(v.f,v.a,v.b,v.c,u,w)},
rT(d){return this.kj(null,d)}}
A.I_.prototype={
kj(d,e){var w,v=this,u=v.d
if(u==null)u=e
w=v.e
if(w==null)w=d
return A.awk(v.a,v.f,v.c,v.b,w,v.Q,u)},
rT(d){return this.kj(null,d)}}
A.vi.prototype={
P(){return"RpcErrorCode."+this.b}}
A.pK.prototype={
kj(d,e){var w,v=this,u=v.e
if(u==null)u=d
w=v.d
if(w==null)w=e
return A.pL(v.a,v.f,v.c,v.b,v.r,u,w)},
rT(d){return this.kj(null,d)},
q(d){var w,v=this,u=v.e,t=u!=null?" ("+u+")":""
u=v.c
w=u!=null?" (cause: "+C.n(u)+")":""
return C.aC(v).q(0)+" ["+v.b+"]"+t+": "+v.a+w}}
A.VR.prototype={
qj(d,e,f,g){var w,v,u,t,s=this,r=s.d
if(r==null)r=g
w=s.e
if(w==null)w=e
v=f==null?s.f:f
u=d==null?s.r:d
t=C.a3(u).i("ab<1,lo>")
u=C.I(new C.ab(u,new A.b8C(r),t),t.i("at.E"))
return A.DB(s.a,s.c,s.b,s.as,u,w,v,r)},
kj(d,e){return this.qj(null,d,null,e)},
rT(d){return this.qj(null,null,null,d)},
atK(d,e,f){return this.qj(d,null,e,f)}}
A.a62.prototype={
qj(d,e,f,g){var w,v,u,t,s=this,r=s.d
if(r==null)r=g
w=s.e
if(w==null)w=e
v=f==null?s.f:f
u=d==null?s.r:d
t=C.a3(u).i("ab<1,lo>")
u=C.I(new C.ab(u,new A.b8F(r),t),t.i("at.E"))
return A.awm(s.a,s.c,s.b,s.as,u,w,v,r)},
kj(d,e){return this.qj(null,d,null,e)},
rT(d){return this.qj(null,null,null,d)},
atK(d,e,f){return this.qj(d,null,e,f)}}
A.rO.prototype={
v2(d){var w=this
if(w.b==null)return
w.b=null
D.c.H(w.a.a,w)},
$ibRU:1}
A.lU.prototype={
m5(d){var w,v,u,t,s,r,q,p,o=this.a
if(o.length===0)return
o=C.I(o,this.$ti.i("rO<1>"))
s=o.length
r=0
for(;r<o.length;o.length===s||(0,C.K)(o),++r){w=o[r]
try{v=w.b
if(v!=null)v.$1(d)}catch(q){u=C.a2(q)
t=C.ak(q)
p=$.eD9()
p.cz(D.PJ,"Error in EventNotifier listener",u,t)}}},
ln(d,e){var w,v=this
if(v.b)return new A.rO(v,null,v.$ti.i("rO<1>"))
w=new A.rO(v,e,v.$ti.i("rO<1>"))
v.a.push(w)
return w},
m(){var w,v,u
this.b=!0
for(w=this.a,v=w.length,u=0;u<v;++u)w[u].b=null
D.c.a9(w)}}
A.km.prototype={
P(){return"A2uiProtocolVersion."+this.b},
gYL(){var w=this.c
return D.b.R(w,"v")?D.b.aw(w,1):w},
ac(d,e){var w=this.d,v=e.d
if(w!==v)return w-v
w=this.e
v=e.e
if(w!==v)return w-v
return this.f-e.f},
$ifn:1}
A.ve.prototype={}
A.x_.prototype={}
A.wz.prototype={}
A.EO.prototype={
gcb(d){var w,v,u=C.ar(x.N)
for(w=this.a,w=w.gc3(w),w=w.gT(w);w.t();){v=w.gC(w)
if(v.b instanceof A.x_)u.E(0,v.a)}return u}}
A.bg2.prototype={
aUH(d){var w=this.a.h(0,d)
return w==null?B.zJ:w}}
A.aGR.prototype={
lj(d){var w=C.a([],x.d)
new A.bHt(this,new C.xj(x.bX),w).$1(d)
return w},
M8(d){var w,v,u,t,s,r,q,p,o=x.N,n=x.X,m=C.J(o,n)
for(w=d.length,v=x.f,u=0;u<d.length;d.length===w||(0,C.K)(d),++u){t=J.r(d[u],"properties")
if(!v.b(t))continue
for(s=J.dr(t),s=s.gT(s);s.t();){r=s.gC(s)
q=r.a
q.toString
C.bl(q)
p=m.W(0,q)
r=r.b
m.n(0,q,p?C.a7(["allOf",[m.h(0,q),r]],o,n):r)}}return m},
aa7(d,e){var w,v,u,t,s,r=[]
for(w=e.length,v=x.f,u=0;u<e.length;e.length===w||(0,C.K)(e),++u){t=e[u]
s=J.Q(t)
if(v.b(s.h(t,"items")))r.push(s.h(t,"items"))}switch(r.length){case 0:r=null
break
case 1:r=D.c.gde(r)
break
default:r=C.a7(["allOf",r],x.N,x.X)
break}return r},
cao(d){var w,v,u=this,t="/$defs/CheckRule"
if(A.qN(d,t))return!0
if(A.qN(d,"/$defs/Checkable")&&!u.M8(d).W(0,"@checks")&&!u.M8(d).W(0,"checks"))return!0
w=u.aa7(0,d)
if(w==null)return!1
v=u.lj(w)
return A.qN(v,t)||D.c.aO(v,A.faw())},
ac6(d){var w,v,u="/$defs/ComponentId",t="/$defs/Child"
if(A.qN(d,"/$defs/ChildList"))return B.a60
w=D.c.aO(d,A.fax())
if(w){v=this.lj(this.aa7(0,d))
return new A.wz(!A.qN(v,u)&&!A.qN(v,t))}if(A.qN(d,u)||A.qN(d,t))return B.Yi
return null},
c7v(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=x.N,j=x.lH,i=C.J(k,j)
for(w=l.M8(l.lj(l.a)),w=new C.bx(w,C.N(w).i("bx<1,2>")).gT(0);w.t();){v=w.d
u=v.a
if(u==="id"||u==="component")continue
t=l.lj(v.b)
s=l.ac6(t)
if(s!=null){i.n(0,u,s)
continue}r=l.lj(l.aa7(0,t))
q=l.ac6(r)
p=C.J(k,j)
for(o=l.M8(r),o=new C.q8(o,o.r,o.e,C.N(o).i("q8<1,2>"));o.t();){n=o.d
m=l.ac6(l.lj(n.b))
if(m!=null)p.n(0,n.a,m)}if(p.a!==0)i.n(0,u,new A.EO(C.ko(p,k,j),q instanceof A.x_))
else if(q!=null)i.n(0,u,new A.wz(q instanceof A.wz&&q.a))}l.bfy(i)
return C.ko(i,k,j)},
bfy(d){var w,v,u,t,s,r,q,p,o,n=this,m="child",l=null,k="type",j="children"
for(w=n.lj(n.a),v=w.length,u=x.f,t=0;t<w.length;w.length===v||(0,C.K)(w),++t){s=J.r(w[t],"properties")
if(!u.b(s))continue
r=J.Q(s)
q=n.amR(r.h(s,m))
if(!d.W(0,m))p=J.E(q==null?l:q.h(0,k),"string")
else p=!1
if(p)d.n(0,m,B.Yi)
o=n.amR(r.h(s,j))
r=!1
if(!d.W(0,j)){p=o==null
if(J.E(p?l:o.h(0,k),"array")){r=n.amR(p?l:o.h(0,"items"))
r=J.E(r==null?l:r.h(0,k),"string")}}if(r)d.n(0,j,B.a60)}},
amR(d){var w,v,u,t=new C.xj(x.bX),s=x.N,r=x.f,q=d
for(;;){if(!(r.b(q)&&t.E(0,q)))break
w=J.Q(q)
v=w.h(q,"$ref")
if(typeof v!="string")return w.mN(q,s,x.X)
u=this.lj(C.a7(["$ref",v],s,s))
if(u.length<2)return w.mN(q,s,x.X)
q=u[1]}return null}}
A.h1.prototype={
u(d,e){var w
if(e==null)return!1
if(this!==e)w=e instanceof A.h1&&e.a===this.a&&e.b===this.b
else w=!0
return w},
gG(d){return C.aU(this.a,this.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){return"CodePointRange("+this.a+", "+this.b+")"}}
A.W1.prototype={
P(){return"AnchorKind."+this.b}}
A.ju.prototype={}
A.yj.prototype={}
A.r_.prototype={}
A.uS.prototype={}
A.wC.prototype={}
A.qU.prototype={}
A.yb.prototype={}
A.w0.prototype={}
A.vf.prototype={}
A.R8.prototype={
P(){return"RegexRejection."+this.b}}
A.a_g.prototype={}
A.adU.prototype={
q(d){return"RegexSyntaxError at "+this.b+": "+this.a},
$ibF:1}
A.cC4.prototype={
lH(d){var w=this.b+d,v=this.a,u=v.length
return w<u?v[w]:null},
cw(){return this.lH(0)},
hA(d){var w=this.b,v=this.a
if(w>=v.length)throw C.y(A.hT("Unexpected end of pattern",w))
this.b=w+1
return v[w]},
a3T(){var w=this,v=C.a([w.aJA()],x.n6)
while(w.cw()==="|"){w.hA(0)
v.push(w.aJA())}return v.length===1?D.c.gN(v):new A.w0(C.fM(v,x.iW))},
aJA(){var w,v,u=this,t=C.a([],x.n6)
for(w=u.a;u.b<w.length;){v=u.cw()
if(v==="|"||v===")")break
t.push(u.bLY())}w=t.length
if(w===0)return B.aNX
if(w===1)return D.c.gN(t)
return new A.yb(C.fM(t,x.iW))},
bLY(){var w,v,u,t,s,r,q=this,p=q.bLS(),o=q.cw()
if(o==="*"||o==="+"||o==="?"||o==="{"){if(p instanceof A.qU||p instanceof A.wC)throw C.y(A.hT("Zero-width assertion cannot be quantified",q.b))
w=q.bLZ()
v=w.b
u=null
t=w.a
u=t
s=v
if(q.cw()==="?")q.hA(0)
r=q.cw()
if(r==="*"||r==="+"||r==="?"||r==="{")throw C.y(A.hT("Possessive or chained quantifiers are not supported",q.b))
return new A.vf(p,s,u)}return p},
bLZ(){var w,v,u,t,s=this,r=s.hA(0)
if(r==="*")return new C.Ul(null,0)
if(r==="+")return new C.Ul(null,1)
if(r==="?")return new C.Ul(1,0)
w=s.b-1
v=s.aKt()
if(v==null)throw C.y(A.hT("Malformed quantifier: expected digits after '{'",w))
if(s.cw()===","){s.hA(0)
if(s.cw()==="}")u=null
else{t=s.aKt()
if(t==null)throw C.y(A.hT("Malformed quantifier: expected digits or '}' after ','",w))
u=t}}else u=v
if(s.cw()!=="}")throw C.y(A.hT("Unclosed or malformed '{m,n}' quantifier",w))
s.hA(0)
if(v>65535)throw C.y(A.hT("Quantifier lower bound "+C.n(v)+" exceeds 65535",w))
if(u!=null){if(u>65535)throw C.y(A.hT("Quantifier upper bound "+C.n(u)+" exceeds 65535",w))
if(u<v)throw C.y(A.hT("Quantifier range {"+C.n(v)+","+C.n(u)+"} is out of order",w))}return new C.Ul(u,v)},
aKt(){var w,v,u=this,t=u.b,s=u.a,r=0
for(;;){if(u.b<s.length){w=u.cw()
w.toString
v=w.charCodeAt(0)
w=v>=48&&v<=57}else w=!1
if(!w)break
r=r*10+(u.hA(0).charCodeAt(0)-48)
if(r>2147483647)throw C.y(A.hT("Quantifier bound overflow",t))}return u.b===t?null:r},
bLS(){var w,v=this,u=v.cw()
if(u==null)throw C.y(A.hT("Unexpected end of pattern",v.b))
switch(u){case"^":v.hA(0)
return B.aNx
case"$":v.hA(0)
return B.aNy
case".":v.hA(0)
return new A.r_(C.fM($.eCq(),x.T))
case"(":return v.bLW()
case"[":return v.bLU()
case"\\":return v.bLT()
case"*":case"+":case"?":case"{":throw C.y(A.hT("Unexpected quantifier '"+u+"' without preceding atom",v.b))
case"}":throw C.y(A.hT("Unescaped '}' outside quantifier; escape as '\\}'",v.b))
case"]":throw C.y(A.hT("Unescaped ']' outside character class; escape as '\\]'",v.b))
case")":throw C.y(A.hT("Unmatched ')'",v.b))
default:v.hA(0)
w=new C.tG(u).gN(0)
return new A.r_(C.fM(C.a([new A.h1(w,w)],x.I),x.T))}},
bLW(){var w,v,u=this,t="Unclosed group '('",s=u.b
u.hA(0)
if(u.cw()==="?"){u.hA(0)
w=u.cw()
if(w===":"){u.hA(0)
v=u.a3T()
if(u.cw()!==")")throw C.y(A.hT(t,s))
u.hA(0)
return new A.uS(v)}if(w==="="||w==="!"){u.hA(0)
v=u.a3T()
if(u.cw()!==")")throw C.y(A.hT("Unclosed lookahead '('",s))
u.hA(0)
return new A.wC(v)}throw C.y(A.hT("Unsupported group construct '(?"+(w==null?"":w)+"'",s))}v=u.a3T()
if(u.cw()!==")")throw C.y(A.hT(t,s))
u.hA(0)
return new A.uS(v)},
bLT(){var w,v,u,t=this,s=t.b
t.hA(0)
if(t.b>=t.a.length)throw C.y(A.hT("Trailing '\\' at end of pattern",s))
w=t.hA(0)
if(w==="b")return B.aNz
if(w==="B")return B.aNA
v=$.efS().h(0,w)
if(v!=null)return new A.r_(C.fM(v,x.T))
u=t.aJI(w,s)
if(u!=null)return new A.r_(C.fM(C.a([new A.h1(u,u)],x.I),x.T))
throw C.y(A.hT("Unsupported escape sequence '\\"+w+"'",s))},
aJI(d,e){var w,v,u,t,s=this,r="Unicode escape out of scalar range: 0x",q=B.d8Q.h(0,d)
if(q!=null)return q
if(d==="0"){if(s.cw()!=null){w=s.cw()
w.toString
w=A.f_n(w)}else w=!1
if(w)throw C.y(A.hT("Octal escape sequences are not supported",e))
return 0}if(B.dSn.k(0,d))return new C.tG(d).gN(0)
if(d==="x")return s.aKu(2,e,"\\xHH")
if(d==="u"){if(s.cw()==="{"){s.hA(0)
w=s.a
v=0
u=0
for(;;){if(!(s.b<w.length&&s.cw()!=="}"))break
t=s.hA(0)
if(!A.et6(t))throw C.y(A.hT("Invalid hex digit in '\\u{...}' escape",e));++v
u=(u<<4|C.eS(t,null,16))>>>0
if(u>1114111)throw C.y(A.hT(r+D.m.n7(u,16),e))}if(s.cw()!=="}"||v===0)throw C.y(A.hT("Malformed '\\u{...}' Unicode escape",e))
s.hA(0)
if(u>=55296&&u<=57343)throw C.y(A.hT(r+D.m.n7(u,16),e))
return u}u=s.aKu(4,e,"\\uHHHH")
if(u>=55296&&u<=57343)throw C.y(A.hT("Lone surrogate code point in \\uHHHH escape is not supported",e))
return u}return null},
aKu(d,e,f){var w,v,u
for(w="",v=0;v<d;++v){u=this.cw()
if(u==null||!A.et6(u))throw C.y(A.hT("Malformed '"+f+"' escape",e))
w+=this.hA(0)}return C.eS(w,null,16)},
bLU(){var w,v,u,t,s,r,q,p,o,n=this,m="Unclosed character class '['",l=n.b
n.hA(0)
w=n.cw()==="^"
if(w)n.hA(0)
if(n.cw()==="]")throw C.y(A.hT("Empty character class is not allowed",l))
v=C.a([],x.I)
u=n.a
for(;;){if(!(n.b<u.length&&n.cw()!=="]"))break
if(n.cw()==="[")t=n.lH(1)===":"||n.lH(1)==="."||n.lH(1)==="="
else t=!1
if(t)throw C.y(A.hT("POSIX character classes are not supported",n.b))
s=n.aJz()
if(n.cw()==="-"&&n.lH(1)!=="]"){r=n.b
n.hA(0)
if(n.cw()==="-")throw C.y(A.hT("Character class subtraction is not supported",r))
if(n.b>=u.length)throw C.y(A.hT(m,l))
q=n.aJz()
t=s.a
if(t[1]||q.a[1])throw C.y(A.hT("Character class range endpoint cannot be a multi-character shorthand",r))
t=t[0]
t.toString
p=q.a[0]
p.toString
if(t>p)throw C.y(A.hT("Character class range out of order ("+t+" > "+p+")",r))
v.push(new A.h1(t,p))}else{t=s.a
if(t[1]){t=t[3]
t.toString
D.c.v(v,t)}else{t=t[0]
t.toString
v.push(new A.h1(t,t))}}}if(n.cw()!=="]")throw C.y(A.hT(m,l))
n.hA(0)
o=w?A.dPI(v):A.a4W(v)
return new A.r_(C.fM(o,x.T))},
aJz(){var w,v,u,t=this,s=t.b,r=t.hA(0)
if(r==="[")throw C.y(A.hT("Unescaped '[' inside character class is not supported",s))
if(r==="&"&&t.cw()==="&")throw C.y(A.hT("Character class intersection is not supported",s))
if(r==="\\"){if(t.b>=t.a.length)throw C.y(A.hT("Trailing '\\' inside character class",s))
w=t.hA(0)
if(w==="b")return new C.MZ([8,!1,s,null])
if(w==="-")return new C.MZ([45,!1,s,null])
v=$.efS().h(0,w)
if(v!=null)return new C.MZ([null,!0,s,v])
u=t.aJI(w,s)
if(u!=null)return new C.MZ([u,!1,s,null])
throw C.y(A.hT("Unsupported escape '\\"+w+"' inside character class",s))}return new C.MZ([new C.tG(r).gN(0),!1,s,null])}}
A.cNE.prototype={}
A.aLu.prototype={
gxz(d){return B.tE},
gatt(){return B.dRw},
arU(d){var w,v,u,t,s,r,q=this,p=null,o=q.auN(d)
A:{if(d instanceof A.pX){w=C.a([new A.Xl(d.b,d.c,d.d,d.e,p,p,p,o)],x.L)
break A}if(d instanceof A.CR){w=C.a([],x.d)
for(v=d.c,u=v.length,t=x.N,s=x.X,r=0;r<v.length;v.length===u||(0,C.K)(v),++r)w.push(J.cL(v[r],t,s))
w=C.a([new A.a1u(d.b,w,o)],x.L)
break A}if(d instanceof A.Mo){w=C.a([new A.a1v(d.b,d.c,d.d,o)],x.L)
break A}if(d instanceof A.B8){w=C.a([new A.Xv(d.b,o)],x.L)
break A}if(d instanceof A.AP)q.acb("callRendererFunction")
if(d instanceof A.NS)q.acb("agentFunctionResponse")
w=q.acb(C.rW(C.aC(d).a,p))}return w}}
A.aLv.prototype={
gxz(d){return B.bS},
arU(d){var w,v,u,t,s,r,q=this.auN(d)
A:{if(d instanceof A.pX){w=C.a([new A.Xl(d.b,d.c,null,d.e,d.f,d.r,d.w,q)],x.L)
break A}if(d instanceof A.CR){w=C.a([],x.d)
for(v=d.c,u=v.length,t=x.N,s=x.X,r=0;r<v.length;v.length===u||(0,C.K)(v),++r)w.push(J.cL(v[r],t,s))
w=C.a([new A.a1u(d.b,w,q)],x.L)
break A}if(d instanceof A.Mo){w=C.a([new A.a1v(d.b,d.c,d.d,q)],x.L)
break A}if(d instanceof A.B8){w=C.a([new A.Xv(d.b,q)],x.L)
break A}if(d instanceof A.AP){w=C.a([new A.WE(d.b,d.c,d.d,q)],x.L)
break A}if(d instanceof A.NS){w=C.a([new A.a6b(d.b,q)],x.L)
break A}w=this.acb(C.rW(C.aC(d).a,null))}return w}}
A.T0.prototype={
gatt(){return C.dX([this.gxz(this)],x.e)},
aSi(d){var w=null
if(this.gatt().k(0,d))return
throw C.y(A.cT("Invalid "+this.gxz(this).c+" message: it declares version '"+d.c+"', which this adapter does not serve.",w,"VALIDATION_FAILED",B.aO,w,w,w))},
auN(d){var w=A.a61(d.a)
this.aSi(w)
return w},
acb(d){var w=null
return C.ay(A.cT("Invalid "+this.gxz(this).c+" message: '"+d+"' is not defined in this version.",w,"VALIDATION_FAILED",B.aO,w,w,w))}}
A.c1x.prototype={
aR5(d){var w=null,v=this.a,u=v.h(0,d)
return u==null?C.ay(A.cT("Unsupported protocol version '"+d.c+"'. Supported versions: "+v.gcb(0).e3(0,new A.c1y(),x.N).a5(0,", ")+".",w,"VALIDATION_FAILED",B.aO,w,w,w)):u}}
A.yx.prototype={}
A.Xl.prototype={}
A.a1u.prototype={}
A.a1v.prototype={}
A.Xv.prototype={}
A.WE.prototype={}
A.a6b.prototype={}
A.aEg.prototype={
gu3(){var w=this,v=w.b
return v===$?w.b=new I.m4(w.c,w.$ti.i("m4<is<1,jo>>")):v},
gact(){var w,v=this,u=v.Q
if(u===$){w=v.gu3()
v.Q!==$&&C.aW()
u=v.Q=new A.bKf(w,D.ln,v.as,C.J(x.N,x.eu),D.f_)}return u},
XX(d,e){var w=this,v=w.r,u=(v==null?w.f:v).d
return w.x.bl(0,new C.aK(d.a,e,u),new A.bxS(w,d,e,u))},
ciN(d){return this.XX(d,B.tE)},
c1t(d){var w,v,u,t
for(w=this.gu3(),v=w.$ti,u=new C.b9(w,w.gD(0),v.i("b9<b7.E>")),v=v.i("b7.E");u.t();){t=u.d
if(t==null)t=v.a(t)
if(t.a===d)return t}throw C.y(A.l2("Catalog '"+d+"' is not supported by this processor. Supported: "+w.e3(w,new A.bxP(this),x.N).a5(0,", ")+".",d,null,"CATALOG_ERROR",null,null))},
aYk(d,e){this.aQR(e,new A.bxR(this,d,!1))},
aYj(d){return this.aYk(d,null)},
cfr(d,e,f){return this.aQR(f,new A.bxQ(this,d,!1))},
cfq(d){return this.cfr(d,!1,null)},
bZM(d,e){var w,v
if(d==null)return e.$0()
w=this.r
this.r=d
try{v=e.$0()
return v}finally{this.r=w}},
aQR(d,e){return this.bZM(d,e,x.z)},
bXx(d){var w,v,u
try{v=A.el5(d)
return v}catch(u){v=C.a2(u)
if(v instanceof A.ig){w=v
this.Q2(w,d)
throw u}else throw u}},
bRg(d,e){var w,v,u,t
try{u=this.alQ(d)
return u}catch(t){u=C.a2(t)
if(u instanceof A.ig){w=u
v=A.el3(w,d,e)
this.Q2(v,d)
throw C.y(v)}else throw t}},
bi0(d,e){var w,v,u,t,s
try{u=this.ayw(d,!1)
return u}catch(t){u=C.a2(t)
if(u instanceof A.ig){w=u
u=d.a
s=A.bxE(u,"surfaceId")
v=w.kj(A.bxE(u,"functionCallId"),s)
this.Q2(v,u)
throw C.y(v)}else throw t}},
buh(){var w,v=this.d.c
if(v!=null)return v
w=this.gu3()
return!w.gae(w)&&w.cH(w,new A.bxF(this))?"1.0":"v0.9"},
Q2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=A.eLL(e,k.buh()),h=x.f.b(e)&&J.eT(e,"callRendererFunction"),g=d.d
g=g!=null&&g.length!==0?g:j
if(g==null)t=j
else t=g
if(t==null)t=A.el1(e,"surfaceId")
g=d.e
g=g!=null&&g.length!==0?g:j
if(g==null)s=j
else s=g
if(s==null)s=A.el1(e,"functionCallId")
r=A.eLI(d,i,h)
q=A.eLK(d,r)
p=h&&s!=null
if(p)g=j
else g=t==null?"":t
o=p?s:j
w=new A.XO(A.DC(r,j,o,d.a,q,g),i)
n=w.b.b
m=n!=null&&n.length!==0?k.a.a.h(0,n):j
if(m!=null)m.pU(w.b)
else k.a.r.m5(w.b)
v=k.as
if(!k.ax&&v!=null)try{u=v.$1(w)
if(x._.b(u))u.bT(new A.bxD())}catch(l){}return w},
alQ(d){var w,v,u,t=null,s=d instanceof A.mL,r=s?d:t
if(s)return new C.anx(r.aJ(),this.e.aR5(A.a61(r.a)).arU(r))
if(x.f.b(d)){s=J.Au(J.ie(d),new A.bxL())
w=d}else{w=t
s=!1}if(s){s=x.N
v=this.bZN(J.cL(w,s,x.X))
u=this.e.aR5(A.a61(v.h(0,"version")))
u.aSi(A.a61(v.h(0,"version")))
return new C.anx(v,u.arU(A.egV(C.bQ(v,s,x.z))))}throw C.y(A.cT("Invalid JSON: Each message must be a JSON object with string keys; got "+J.bc(d).q(0)+".",t,"VALIDATION_FAILED",B.aO,t,t,t))},
bZN(d){var w,v,u,t,s,r="createSurface",q=this.r
if(q==null)q=this.f
if(!q.d)return d
w=d.h(0,r)
if(x.f.b(w)){q=J.df(w)
q=!q.W(w,"theme")||!J.Au(q.gcb(w),new A.bxO())}else q=!0
if(q)return d
v=d.h(0,"version")
u=typeof v=="string"?A.e6h(v):null
if(u==null||u.ac(0,B.bS)<0)return d
q=x.N
t=x.X
s=C.c8(d,q,t)
t=C.bQ(w,q,t)
t.H(0,"theme")
s.n(0,r,t)
return s},
ayw(d,e){var w,v
A.evl(d.a)
w=C.a([],x.o0)
for(v=J.af(d.b);v.t();)w.push(this.bNI(v.gC(v),!1))
return w},
bNI(d,e){var w,v,u,t,s,r=this,q=null
A:{if(d instanceof A.Xl){r.bqy(d)
break A}if(d instanceof A.a1u){w=r.aO9(d.b)
r.ayx(w,r.aAO(w,d.c,d.a))
break A}if(d instanceof A.a1v){v=d.b
w=r.aO9(v)
u=d.c
if(u!=null&&u.length!==0&&!D.b.R(u,"/")){t="Invalid path syntax: '"+u+"'"
throw C.y(A.cT(t,q,"VALIDATION_FAILED",C.a([A.NO("invalid_value",t,"/path",v)],x.w),q,"/path",v))}v=u==null?"/":u
w.z.Bo(0,v,d.d)
break A}if(d instanceof A.Xv){v=d.b
r.a.a8i(v)
r.gact().c1h(v)
break A}if(d instanceof A.WE){if(r.cx){r.aB_(d,!1)
return q}r.aB_(d,!1)
v=d.b
s=v!=null?r.a.a.h(0,v):q
return r.gact().VS(new A.AP(v,d.c,d.d,d.a.c),new A.blJ(!1),s)}if(d instanceof A.a6b)r.gact().c7Q(new A.NS(d.b,d.a.c))}return q},
c1B(d,e){var w,v,u,t,s,r,q=d.b
A:{if(typeof q=="string"){w=!e
v=q}else{v=null
w=!1}if(w){w=this.a.a.h(0,v)
break A}w=null
break A}for(u=this.alQ(d).b,t=u.length,s=0;s<u.length;u.length===t||(0,C.K)(u),++s){r=u[s]
if(r instanceof A.WE)this.aAW(r,!1,w)}},
aB_(d,e){var w,v=null,u=d.b
if(typeof u=="string"){w=this.a.a.h(0,u)
if(w==null)w=C.ay(A.cT("Function call '"+d.c+"' names surface '"+u+"', which does not exist.",v,"VALIDATION_FAILED",B.aO,v,v,v))}else w=v
this.aAW(d,!1,w)},
aAW(d,e,f){var w,v=null,u="VALIDATION_FAILED",t="Function call '"+d.c+"'",s=A.Y6(d.d),r=s.a,q=s.d
if(q==null)q=C.ay(A.cT(t+" names no catalogId, which a callRendererFunction requires.",v,u,B.aO,v,v,v))
if(new A.bxw(this,d).$2(q,t).y.h(0,r)==null)C.ay(A.cT(t+" names '"+r+"', which catalog '"+q+"' does not declare.",v,u,B.aO,v,v,v))
w=A.cT(t+" names '"+r+"', which only the renderer may call (allowedCallers is rendererOnly).",v,u,B.aO,v,v,v)
throw C.y(w)},
bqy(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.bV0(a6),a5=a4!=null
if(a5)a2.bnE(a4,a6)
o=a2.a
n=a6.b
if(o.a.h(0,n)!=null)throw C.y(A.DB("Surface "+n+" already exists.",a3,"INTEGRITY_ERROR",D.t,B.aO,a3,a3,a3))
if(a5&&a6.a.ac(0,B.bS)<0)a2.ciN(a4).ciL(a6.d)
w=C.ep()
m=a2.$ti
l=m.i("o<is<1,jo>>")
k=C.a([],l)
for(j=a2.gu3(),i=j.$ti,j=new C.b9(j,j.gD(0),i.i("b9<b7.E>")),h=a6.a,g=h.c,i=i.i("b7.E");j.t();){f=j.d
if(f==null)f=i.a(f)
e=f.f
if(A.HG(e.c,g))k.push(f)}j=a2.r
j=(j==null?a2.f:j).r
if(j==null)j="root"
i=a6.w
f=C.a([],x.dz)
e=C.a([],x.ow)
d=C.a([],x.ec)
a0=C.a([],x.il)
l=C.a([],l)
if(a5)l.push(a4)
D.c.v(l,k)
a5=x.N
m=new A.tQ(n,a4,A.eQ_(n,g,l,m.c),new A.lU(f,x.oO),g,j,A.eiy(),new A.aKb(C.J(a5,x.fQ),new A.lU(C.a([],x.mD),x.iT),new A.lU(C.a([],x.eE),x.cj),a4),a3,256,new A.lU(e,x.aK),new A.lU(d,x.bo),new A.lU(a0,x.du),m.i("tQ<1>"))
A.VD(i)
m.e=A.rz(A.b77(i),a3,x.b)
w.sfe(m)
v=null
u=a6.f
if(u!=null&&J.am(u)!==0)try{v=a2.aAO(w.bs(),u,h)}catch(a1){w.bs().m()
throw a1}o.ao2(w.bs())
try{t=a6.r
s=null
if(x.f.b(t)){s=t
for(m=J.dr(s),m=m.gT(m),l=x.X,k=x.eO;m.t();){r=m.gC(m)
if(r.a.length===0){j=w
i=j.b
if(i==null?j==null:i===j)C.ay(C.yC(j.a))
j=k.a(i.z.h1(0,"/"))
j=j==null?a3:J.cL(j,a5,l)
q=C.bQ(j==null?D.zI:j,a5,l)
if(r.b==null)J.ln(q,"")
else J.bn(q,"",r.b)
j=w
i=j.b
if(i==null?j==null:i===j)C.ay(C.yC(j.a))
i.z.Bo(0,"/",q)}else{j=r.a
j=C.a4(j,"~","~0")
p=C.a4(j,"/","~1")
j=w
i=j.b
if(i==null?j==null:i===j)C.ay(C.yC(j.a))
i.z.Bo(0,"/"+C.n(p),r.b)}}}if(v!=null)a2.ayx(w.bs(),v)}catch(a1){o.a8i(n)
throw a1}},
bV0(d){var w=null,v=d.c
if(typeof v=="string")return this.c1t(v)
if(d.a.ac(0,B.bS)<0)throw C.y(A.cT("Message 'createSurface' for surface '"+d.b+"' names no catalogId.",w,"VALIDATION_FAILED",B.aO,w,w,w))
return w},
bnE(d,e){var w,v,u=e.a.c,t=d.f.c
if(A.HG(t,u))return
w="targets protocol version '"+t+"',"
v=d.a
throw C.y(A.l2("Catalog '"+v+"' "+w+" which is incompatible with the '"+u+"' message creating surface '"+e.b+"'.",v,null,"CATALOG_ERROR",null,null))},
bP_(d,e){var w,v,u,t,s,r=x.N,q=C.ar(r),p=d.b
if(p!=null)q.E(0,p.a)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.K)(e),++v){u=e[v]
if(u!=null)q.E(0,u)}w=q.$ti.i("@<1>").cA(this.$ti.i("is<1,jo>")).i("kQ<1,2>")
t=C.J(r,x.ht)
for(r=new C.BL(q.gT(0),d.gaZb(),w.i("BL<1,2>")),q=this.y,w=w.y[1];r.t();){s=r.a
if(s==null)s=w.a(s)
J.kz(q.bl(0,s.a,new A.bxH(s)),new A.bxI(t))}return t},
boX(d,e){var w,v,u,t,s=x.N,r=C.ar(s),q=d.b
if(q!=null)r.E(0,q.a)
for(w=e.length,v=0;v<e.length;e.length===w||(0,C.K)(e),++v){u=J.r(e[v],"@catalogId")
if(typeof u=="string")r.E(0,u)}w=r.$ti.i("@<1>").cA(this.$ti.i("is<1,jo>")).i("kQ<1,2>")
t=C.J(s,x.dx)
for(s=new C.BL(r.gT(0),d.gaZb(),w.i("BL<1,2>")),w=w.y[1];s.t();){r=s.a
J.kz(this.alT(r==null?w.a(r):r),new A.bxC(t))}return t},
alT(d){return this.z.bl(0,d.a,new A.bxM(d))},
aO9(d){var w=this.a.a.h(0,d)
if(w==null)throw C.y(A.DB("Surface not found for message: "+d,null,"INTEGRITY_ERROR",D.t,B.aO,null,null,d))
return w},
aAO(a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=null,a5="@catalogId",a6=a7.Q
if(a9.ac(0,B.bS)>=0)for(w=0;w<a8.length;++w){v=J.r(a8[w],"id")
if(typeof v=="string"&&!A.xL(v,!1)){u="Component id '"+v+"' must be a valid UAX #31 identifier"
throw C.y(A.el6(A.cT(u,a4,"VALIDATION_FAILED",C.a([A.NO("invalid_value",u,"/id",a4)],x.w),a4,"/id",a4),w,a7.a))}}t=x.d
s=C.a([],t)
for(w=0;w<a8.length;++w)s.push(a3.bQ1(a8[w],w,a7,a9))
r=C.I(a6.gc1u(),x.x)
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.K)(s),++p)r.push(C.bh(J.r(s[p],a5)))
o=a3.bP_(a7,r)
n=a3.r
if(n==null)n=a3.f
q=a7.y
m=a6.c1A(s,n,o,q)
l=a7.b
k=x.N
j=C.ar(k)
i=l!=null
if(i)j.E(0,l.a)
for(h=r.length,p=0;p<r.length;r.length===h||(0,C.K)(r),++p){v=r[p]
if(v!=null)j.E(0,v)}r=j.$ti.i("X<1>")
g=C.ct(new C.X(j,new A.bxt(a3,a7),r),r.i("M.E"))
r=g.a
if(r===0)return new C.a3J(o,s,a9)
if(m!=null&&i&&r===1&&g.gde(0)===l.a){r=C.J(k,k)
for(j=s.length,p=0;p<s.length;s.length===j||(0,C.K)(s),++p){f=s[p]
i=J.Q(f)
e=i.h(f,"id")
d=i.h(f,"component")
a0=typeof e=="string"
i=!1
if(a0){i=typeof d=="string"
v=e
a1=d}else{v=a4
a1=v}if(i)r.n(0,v,C.bl(a0?a1:d))}if(A.f4M(s,o,a3.alT(l),m.gceh(),q,new A.bxu(r,a6)))return new C.a3J(o,s,a9)}t=C.a([],t)
for(r=a6.a,r=new C.fh(r,r.r,r.e),j=x.X;r.t();){i=r.d
if(!D.c.aO(s,new A.bxv(i))){h=i.aJ()
a2=C.tt(a4,a4,k,j)
a2.v(0,h)
i=i.c
if(i!=null)a2.n(0,a5,i)
t.push(a2)}}r=C.I(s,x.G)
D.c.v(r,t)
A.f4u(s,o,a3.boX(a7,r),t,q,a7.a)
return new C.a3J(o,s,a9)},
ayx(d,e){var w
A.Dk(new A.bxs(this,d,e))
w=d.Q
if(w.e!=null&&e.b===w.r)w.f=w.d
w.r=null},
bhW(a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a3.Q
a2.y=a4.a
w=a4.c.ac(0,B.bS)>=0
v=w?B.dR0:B.dR7
for(u=a4.b,t=u.length,s=a2.a,r=x.N,q=x.z,p=x.f,o=x.X,n=0;n<u.length;u.length===t||(0,C.K)(u),++n){m=u[n]
l=J.Q(m)
k=l.h(m,"id")
k.toString
C.bl(k)
j=l.h(m,"component")
j.toString
C.bl(j)
i=w?C.bh(l.h(m,"@catalogId")):null
h=null
if(w){g=l.h(m,"@metadata")
A:{if(p.b(g)){f=C.bQ(g,r,o)
break A}f=h
break A}h=f}f=C.J(r,q)
for(l=l.gc3(m),l=l.gT(l);l.t();){e=l.gC(l)
d=e.a
if(!v.k(0,d))f.n(0,d,e.b)}a0=a3.Mn(i,"Component '"+k+"'")
a1=s.h(0,k)
l=a1!=null
if(l&&a1.b===j&&a3.rM(a1.c)===a0){A.Dk(new A.bxr(a1,f,h))
continue}if(l)a2.acf(k)
a2.aR6(A.eig(k,j,f,i,h))}},
bQ1(d,e,f,g){var w,v,u,t
try{u=this.bQ0(d,f,g)
return u}catch(t){u=C.a2(t)
if(u instanceof A.mf){w=u
throw C.y(A.el6(w,e,f.a))}else if(u instanceof A.ig){v=u
throw C.y(v.rT(f.a))}else throw t}},
bQ0(d,e,f){var w,v,u,t,s=null,r="VALIDATION_FAILED",q="component",p="/component",o=J.Q(d),n=o.h(d,"id")
if(typeof n!="string")throw C.y(A.cT("Component missing an 'id'.",s,r,B.aO,s,"/id",s))
w=o.h(d,q)
v=f.ac(0,B.bS)>=0
o=w==null
if(!o&&typeof w!="string")throw C.y(A.cT("Component '"+n+"' has a 'component' type that is not a string.",s,r,B.aO,s,p,s))
u=e.Q.a.h(0,n)
C.bh(w)
if(o)t=u==null?s:u.b
else t=w
if(t==null)throw C.y(A.cT("Cannot create component "+n+" without a 'component' type.",s,r,B.aO,s,p,s))
if(v&&o)throw C.y(A.cT("Component "+n+" names no 'component' type. From v1.0 every component in updateComponents must name its type.",s,r,B.aO,s,p,s))
if(!v){o=C.c8(d,x.N,x.X)
o.n(0,q,t)
this.XX(e.Mn(s,"Component '"+n+"'"),f).b_5(o)
return o}return this.bQa(d,n,t,e,f)},
bQa(d,e,f,g,a0){var w,v,u,t,s,r,q,p,o=this,n=null,m="catalogId",l="metadata",k=o.bu9(d,e,f,g),j="Component '"+e,i=g.Mn(k,j+"'"),h=i.a8b(f)
if(k!=null&&!J.eT(d,"@catalogId")&&h.k(0,m)){w=C.ct(h,x.N)
w.H(0,m)
h=w}v=i.ar_(f)
u=A.eLP(d,h,e)
t=n
s=u.b
t=s
if(t!=null){if(!x.f.b(t)||J.iS(J.ie(t),new A.bxJ())){w=C.n(u.a)
throw C.y(A.cT(j+"' has '"+w+"' that is not an object with string keys.",n,"VALIDATION_FAILED",B.aO,n,"/"+w,n))}A.VD(t)}o.XX(i,a0).b_5(o.boS(d,i,g,h))
j=x.N
w=C.dX(["id","component","@catalogId","@metadata"],j)
if(!h.k(0,m))w.E(0,m)
if(!h.k(0,l))w.E(0,l)
j=C.J(j,x.X)
for(r=J.dr(d),r=r.gT(r);r.t();){q=r.gC(r)
p=q.a
if(!w.k(0,p))j.n(0,p,q.b)}o.bYO(j,e,i,i===g.b,new A.bxK(o,g),a0,"in component '"+e+"'")
return A.eLR(d,h,k,t,v,f)},
bu9(d,e,f,g){var w,v,u="@catalogId",t=null,s="VALIDATION_FAILED",r="catalogId",q=J.df(d)
if(q.W(d,u)){w=q.h(d,u)
if(typeof w!="string"||w.length===0)throw C.y(A.cT("Component '"+e+"' has an invalid '@catalogId'.",t,s,B.aO,t,"/@catalogId",t))
return w}v=g.b
v=v==null?t:v.a8b(f).k(0,r)
if(v!==!0&&q.W(d,r)){w=q.h(d,r)
if(typeof w!="string")throw C.y(A.cT("Component '"+e+"' has a non-string 'catalogId'.",t,s,B.aO,t,"/catalogId",t))
return w}return t},
boS(d,e,f,g){var w,v,u,t,s,r,q,p,o="catalogId",n="@catalogId"
if(!g.k(0,o)){w=J.df(d)
v=w.W(d,n)&&w.W(d,o)}else v=!1
u=g.k(0,o)||v
w=C.J(x.N,x.X)
for(t=J.df(d),s=t.gc3(d),s=s.gT(s);s.t();){r=s.gC(s)
q=r.a
if(q!=="@catalogId")p=q!=="catalogId"||u
else p=!1
if(p)w.n(0,q,r.b)}if(v)w.n(0,n,t.h(d,n))
else if(e!==f.b)w.n(0,n,e.a)
return w},
aQs(d,e,f,g,h,i,j,k,l,m,n,o,p){var w,v,u,t,s,r,q=new A.bxN(this,j,k,m,e,o,p,h,g,f,i,n)
if(x.j.b(d)){for(w=J.Q(d),v=l+"/",u=0;u<w.gD(d);++u)q.$2(w.h(d,u),v+u)
return}if(!x.f.b(d))return
if(n&&l.length!==0&&J.eT(d,"@path"))A.eLN(d,p+" at "+l,l)
t=l.length===0?null:J.r(d,"@call")
if(typeof t=="string")this.bnT(d,t,e,f,g,h,i,j,k,l,m,n,o,p)
for(w=J.dr(d),w=w.gT(w),v=l+"/";w.t();){s=w.gC(w)
r=s.b
s=s.a
if(typeof s=="string"){s=C.a4(s,"~","~0")
s=v+C.a4(s,"/","~1")}else s=l
q.$2(r,s)}},
bYO(d,e,f,g,h,i,j){return this.aQs(d,B.cB0,!1,!1,e,!1,f,g,"",h,!1,i,j)},
bI0(d,e,f,g){var w,v,u
A:{w=d instanceof A.jo
if(w){v=f
u=B.WL}else{u=null
v=!1}if(v){v="Function '"+e+y.Y
break A}if(w)v=B.WK===u&&!f
else v=!1
if(v){v="Function '"+e+y.P
break A}if(w){v=d.f
v=v===!0&&g}else v=!1
if(v){v="Function '"+e+"' requires a user activation, and a call from the agent has none."
break A}v=null
break A}return v},
bnT(d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j="catalogId",i=null,h="VALIDATION_FAILED",g="Function call '"+a0+"' "+b2,f=J.Q(d),e=f.h(d,j)
if(f.W(d,j)&&typeof e!="string"){f=e==null?g+" has a null 'catalogId', and 'catalogId' must be a string.":g+" has a non-string 'catalogId'."
throw C.y(A.cT(f,i,h,B.aO,i,a8+"/catalogId",i))}s=f.h(d,"args")
A:{r=s==null
if(r&&!f.W(d,"args")){f=B.mJ
break A}if(x.f.b(s)){f=J.cL(s,x.N,x.X)
break A}if(r)C.ay(A.cT(g+" has null 'args', and 'args' must be an object.",i,h,B.aO,i,a8+"/args",i))
f=C.ay(A.cT(g+" has non-object 'args'.",i,h,B.aO,i,a8+"/args",i))}if(a0==="@index"&&b0)throw C.y(A.cT(g+" calls '@index', which has no list item here: the arguments of a callRendererFunction are resolved at the root, outside any list template.",i,h,B.aO,i,a8,i))
if(D.b.R(a0,"@")){A.eLS(a0,f,d,g,a8)
if(a3)this.XX(a6,b1).b_6(d)
return}w=new A.bxA(this,a0,a2,a5,g,a8,b1,a3,d,e,a6,a7,f,a4)
q=a9.$2(C.bh(e),g)
if(q!=null){w.$1(q)
return}f=C.a([],this.$ti.i("o<is<1,jo>>"))
for(p=a1.length,o=0;o<a1.length;a1.length===p||(0,C.K)(a1),++o){n=a1[o]
if(n.y.W(0,a0))f.push(n)}p=f.length
if(p===0){m="Unrecognized function '"+a0+"': "+g+" names no catalogId, and no catalog this processor holds declares it."
throw C.y(A.cT(m,i,h,C.a([A.NO("unrecognized_function",m,a8,i)],x.w),i,a8,i))}v=null
for(o=0;o<f.length;f.length===p||(0,C.K)(f),++o){u=f[o]
try{w.$1(u)
return}catch(l){k=C.a2(l)
if(k instanceof A.mf){t=k
if(v==null)v=t}else throw l}}f=v
f.toString
throw C.y(f)}}
A.a2S.prototype={
a8U(d,e){return C.ay(C.bW("Function '"+this.a+"' is a signature only and cannot be invoked."))}}
A.bfW.prototype={}
A.Zf.prototype={
P(){return"NodeState."+this.b}}
A.jp.prototype={
b38(d){var w
if(this.Q)return
w=this.r
if(!A.f1D(w.cw(),d))w.ms(0,d)},
m(){var w,v,u=this
if(u.Q)return
u.Q=!0
w=u.z
w.toString
for(v=0;!1;++v)u.bRo(w[v])
u.z=null
u.x.xd(u.a)},
bRo(d){var w,v,u,t
try{d.$0()}catch(u){w=C.a2(u)
v=C.ak(u)
t=$.eg8()
t.cz(D.PJ,"ComponentNode cleanup error ("+this.a+")",w,v)}},
aJ(){var w,v,u,t=this,s=t.f
if(s!==B.o2)return C.a7(["id",t.b,"type",t.c,"state",s.c],x.N,x.X)
w=C.a7(["id",t.b,"type",t.c],x.N,x.X)
v=t.w.cw()
if(v!=null)w.n(0,"metadata",v)
for(s=J.dr(t.r.cw()),s=s.gT(s);s.t();){u=s.gC(s)
w.n(0,u.a,A.dTB(u.b))}return w},
$ins:1}
A.caH.prototype={
xd(d){var w,v,u,t,s,r,q,p,o=this.a,n=C.I(o,x.kH)
D.c.a9(o)
for(o=n.length,t="ComponentNode destruction listener error ("+d+")",s=0;s<n.length;n.length===o||(0,C.K)(n),++s){r=n[s]
w=r.b
if(w!=null){r.b=null
try{w.$1(null)}catch(q){v=C.a2(q)
u=C.ak(q)
p=$.eg8()
p.cz(D.PJ,t,v,u)}}}}}
A.ls.prototype={
axp(d){return this.as===d?this.at:null},
gwX(d){var w,v,u,t,s,r
for(w=x.s,v=this;v!=null;v=v.z){u=v.Q
if(u!=null)return u
t=D.c.LG(C.a(v.x.split("/"),w),new A.bhR(),new A.bhS())
s=$.ezo()
r=s.b.test(t)?C.ba(t,null):null
if(r!=null)return r}return null},
aRU(d){var w,v,u=this.y
u=u!=null&&u.ac(0,B.bS)>=0
w=x.N
v=x.X
return u?C.a7(["@path",d],w,v):C.a7(["path",d],w,v)},
Wl(d){var w
if(!x.f.b(d))return!1
w=this.y
if(w!=null&&w.ac(0,B.bS)>=0)w=typeof J.r(d,"@path")=="string"
else{w=J.Q(d)
w=typeof w.h(d,"path")=="string"&&!w.W(d,"componentId")}return w},
Wm(d){var w,v
if(!x.f.b(d))return!1
w=this.y
w=w!=null&&w.ac(0,B.bS)>=0
v=J.Q(d)
return w?typeof v.h(d,"@call")=="string":typeof v.h(d,"call")=="string"},
U4(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k="args",j="catalogId",i=l.y
if(!(i!=null&&i.ac(0,B.bS)>=0))return d
if(x.j.b(d)){i=[]
for(w=J.af(d);w.t();)i.push(l.U4(w.gC(w)))
return i}i=x.f
if(!i.b(d))return d
w=J.Q(d)
if(typeof w.h(d,"path")=="string"&&!w.W(d,"componentId")&&!w.W(d,"@path"))return l.aRU(C.bl(w.h(d,"path")))
v=w.h(d,"call")
if(typeof w.h(d,"@call")=="string"){u=w.h(d,k)
v=x.N
t=x.X
s=C.J(v,t)
for(w=w.gc3(d),w=w.gT(w);w.t();){r=w.gC(w)
q=r.a
p=J.fV(q)
if(!p.u(q,k))s.n(0,p.q(q),r.b)}w=C.J(v,t)
if(i.b(u))for(i=J.dr(u),i=i.gT(i);i.t();){v=i.gC(i)
w.n(0,J.a_(v.a),l.U4(v.b))}s.n(0,k,w)
return s}if(typeof v=="string"){o=C.bl(w.h(d,"call"))
u=w.h(d,k)
n=w.h(d,j)
m=!D.b.R(o,"@")?l.as:null
w=x.N
v=x.X
t=C.J(w,v)
t.n(0,"@call",o)
if(n!=null)t.n(0,j,n)
else if(m!=null)t.n(0,j,m)
w=C.J(w,v)
if(i.b(u))for(i=J.dr(u),i=i.gT(i);i.t();){v=i.gC(i)
w.n(0,J.a_(v.a),l.U4(v.b))}t.n(0,k,w)
return t}i=C.J(x.N,x.X)
for(w=w.gc3(d),w=w.gT(w);w.t();){v=w.gC(w)
i.n(0,J.a_(v.a),l.U4(v.b))}return i},
anJ(d){var w,v,u,t=null
for(w=J.af(d);w.t();){v=w.gC(w)
if(typeof v=="string")u=D.b.R(v,"@")&&!D.b.R(v,"@@")&&!B.I2.k(0,v)
else u=!1
if(u)throw C.y(A.cT(y.J+v+y.R+B.I2.a5(0,", ")+y.C+v+"').",t,"VALIDATION_FAILED",B.aO,t,t,t))}},
AQ(d){var w,v,u
if(D.b.R(d,"/"))return d
w=this.x
v=w.length
if(v>1&&D.b.cU(w,"/"))u=D.b.Z(w,0,v-1)
else u=v===0?"/":w
if(d.length===0||d===".")return u
return(u==="/"?"":u)+"/"+d},
a4P(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
if(e>1000){l.a4K()
return f?B.fo:k}w=l.y
if(w!=null&&w.ac(0,B.bS)>=0){w=x.f.b(d)
if(w&&J.eT(d,"@path")){w=l.AQ(A.e7a(A.te(d)).a)
l.Pi(w)
return l.a.h1(0,w)}if(w&&J.eT(d,"@call")){v=l.amP(d)
if(v instanceof A.mK){l.alo(v)
return f?B.fo:k}u=A.Y6(A.te(d))
if(l.ch&&!D.b.R(u.a,"@")){w=l.CW
if(w!=null){t=u.d
if(t==null)t=l.as
w.$3(u.a,t,l)}}s=C.J(x.N,x.z)
for(w=u.b,w=new C.bx(w,C.N(w).i("bx<1,2>")).gT(0),t=e+1;w.t();){r=w.d
s.n(0,r.a,l.a4P(r.b,t,!0))}if(A.A4(s,B.fo))return f?B.fo:k
if(A.A4(s,B.ot))return f?B.ot:k
q=l.btL(u,s,f)
if(x.a.b(q))return q.gB(q)
return q}if(w){p=A.te(d)
w=J.df(p)
l.anJ(w.gcb(p))
if(!l.qB(d,e))return d
q=C.J(x.N,x.z)
for(w=w.gc3(p),w=w.gT(w),t=e+1;w.t();){o=w.gC(w)
n=o.a
m=D.b.R(n,"@@")?D.b.aw(n,1):n
q.n(0,m,l.a4P(o.b,t,f))}return q}}else{if(l.Wl(d)){w=l.AQ(C.bl(J.r(x.f.a(d),"path")))
l.Pi(w)
return l.a.h1(0,w)}if(l.Wm(d)){u=A.Y6(A.te(x.f.a(d)))
s=C.J(x.N,x.z)
for(w=u.b,w=new C.bx(w,C.N(w).i("bx<1,2>")).gT(0),t=e+1;w.t();){r=w.d
s.n(0,r.a,l.SX(r.b,t))}q=l.aDz(u,s)
if(x.a.b(q))return q.gB(q)
return q}if(x.f.b(d)){p=A.te(d)
if(!l.qB(d,e))return d
q=C.J(x.N,x.z)
for(w=J.dr(p),w=w.gT(w),t=e+1;w.t();){o=w.gC(w)
q.n(0,o.a,l.SX(o.b,t))}return q}}if(x.j.b(d)){if(!l.qB(d,e))return d
w=[]
for(t=J.af(d),o=e+1;t.t();)w.push(l.a4P(t.gC(t),o,f))
return w}return d},
SX(d,e){return this.a4P(d,e,!1)},
qB(d,e){var w,v=this
if(e>1000)return!0
if(x.j.b(d))return J.iS(d,new A.bhm(v,e))
if(x.f.b(d)){if(v.Wl(d)||v.Wm(d))return!0
w=v.y
if(w!=null&&w.ac(0,B.bS)>=0&&J.iS(J.ie(d),new A.bhn()))return!0
return J.iS(J.hJ(d),new A.bho(v,e))}return!1},
JD(d,e,f,g){var w,v,u,t,s,r,q,p=this,o=null,n=g||f
if(e>1000){p.a4K()
w=f?B.fo:o
return A.rz(w,o,x.X)}w=p.y
if(w!=null&&w.ac(0,B.bS)>=0){w=x.f.b(d)
if(w&&J.eT(d,"@path"))return p.aQM(p.AQ(A.e7a(A.te(d)).a))
if(w&&J.eT(d,"@call")){v=p.amP(d)
w={}
w.a=null
if(v instanceof A.mK){w.a=v
return A.Ac(new A.bhJ(w,p,f),x.X)}return p.aLo(A.Y6(A.te(d)),e,f,n)}if(w){u=A.te(d)
w=J.df(u)
p.anJ(w.gcb(u))
if(!p.qB(d,e))return A.rz(d,o,x.X)
t=C.J(x.N,x.kr)
for(w=w.gc3(u),w=w.gT(w),s=e+1;w.t();){r=w.gC(w)
q=r.a
if(D.b.R(q,"@@"))q=D.b.aw(q,1)
t.n(0,q,p.JD(r.b,s,f,n))}return A.Ac(new A.bhK(t),x.X)}}else{if(p.Wl(d))return p.aQM(p.AQ(C.bl(J.r(x.f.a(d),"path"))))
if(p.Wm(d))return p.aLo(A.Y6(A.te(x.f.a(d))),e,f,n)
if(x.f.b(d)){u=A.te(d)
if(!p.qB(d,e))return A.rz(d,o,x.X)
w=C.J(x.N,x.kr)
for(t=J.dr(u),t=t.gT(t),s=e+1;t.t();){r=t.gC(t)
w.n(0,r.a,p.bQ8(r.b,s,n))}return A.Ac(new A.bhL(w),x.X)}}if(x.j.b(d)){if(!p.qB(d,e))return A.rz(d,o,x.X)
w=C.a([],x.j4)
for(t=J.af(d),s=e+1;t.t();)w.push(p.JD(t.gC(t),s,f,n))
return A.Ac(new A.bhM(w),x.X)}return A.rz(d,o,x.X)},
a4Q(d,e){return this.JD(d,e,!1,!1)},
bQ7(d,e,f){return this.JD(d,e,f,!1)},
bQ8(d,e,f){return this.JD(d,e,!1,f)},
aLo(d,e,f,g){var w,v,u,t,s,r,q,p={},o=C.J(x.N,x.kr)
for(w=d.b,w=new C.bx(w,C.N(w).i("bx<1,2>")).gT(0),v=this.y,u=v!=null,t=e+1;w.t();){s=w.d
r=s.a
q=s.b
o.n(0,r,this.JD(q,t,u&&v.ac(0,B.bS)>=0,!0))}p.a=p.b=p.c=p.d=null
w=x.X
return A.Ac(new A.bhG(A.Ac(new A.bhH(p,this,d,o,new A.bhI(p),f,g),w)),w)},
amP(d){var w=null,v=J.Q(d),u=v.h(d,"@call"),t=this.y
if(!(t!=null&&t.ac(0,B.bS)>=0)||typeof u!="string"||!D.b.R(u,"@")||!v.W(d,"catalogId"))return w
return new A.mK(u,w,"System function '"+u+"' belongs to no catalog and must not name a catalogId.","EXPRESSION_ERROR",w,w,w)},
alo(d){this.d.$1(d)
return null},
ahv(d,e,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=d.a,f=g
try{o=i.y
n=o!=null
if(n&&o.ac(0,B.bS)>=0&&J.xS(f,"@")&&!J.E(f,"@index")){o=A.jk("System function '"+C.n(f)+"' is not supported by this renderer.",h,"EXPRESSION_ERROR",h,f,h,h)
throw C.y(o)}try{m=i.aGX(d,e)
return m}catch(l){m=C.a2(l)
if(m instanceof A.I_){w=m
v=i.aLT(w,f)
if(v==null)throw l
if(a0)k=n&&o.ac(0,B.bS)>=0?i.r:h
else k=h
u=k
if(!A.e7e(e)){if(u==null)throw l
A.eiw(g,e)}t=A.e7b(g,v,e)
o=t
s=(a3==null?o==null:a3===o)&&a2!=null&&!a2.r?a2:h
j=s
r=j==null?i.w.aX6(d,v,e):j
if(r!=null){if(a4!=null)a4.$2(t,r)
o=A.eiv(r,a1)
return o}if(u==null)throw l
o=w
o=o instanceof A.aZL?o.cx:e
q=i.bg1(d,v,e,u,o)
if(a4!=null)a4.$2(t,q)
o=A.eiv(q,a1)
return o}else throw l}}catch(l){p=C.a2(l)
if(i.ch&&A.e0n(p))throw l
i.JA(p,g)
o=a1?B.fo:h
return o}},
aDz(d,e){return this.ahv(d,e,!1,!1,null,null,null)},
btL(d,e,f){return this.ahv(d,e,!1,f,null,null,null)},
bUv(d,e){var w=new A.cus(A.rz(null,null,x.X),A.rz(0,null,x.S))
d.cS(new A.bhP(w),new A.bhQ(this,w,e),x.H)
return w},
a4K(){var w=null,v=new A.mK(w,w,y.o,"EXPRESSION_ERROR",w,w,w)
this.d.$1(v)},
aQM(d){this.Pi(d)
return this.a.ciV(d,x.K)},
Pi(d){var w=this.e
if(w==null||this.a.aGf(A.bhY(d))||!this.f.E(0,d))return
w.$1(d)},
aGX(d,e){var w,v,u,t,s,r,q=this,p=null,o="EXPRESSION_ERROR",n=d.a,m=q.y,l=m!=null
if(l&&m.ac(0,B.bS)>=0&&n==="@index"){w=e.h(0,"offset")
m=w==null
if(!m)l=typeof w!="number"||!isFinite(w)
else l=!1
if(l)C.ay(A.jk("Argument 'offset' of '@index' must be a finite number, got "+C.n(w)+".",p,o,p,"@index",p,p))
v=q.gwX(0)
if(v==null)C.ay(A.cT("@index function can only be evaluated inside a collection template iteration scope.",p,"VALIDATION_FAILED",B.aO,p,p,p))
return m?v:v+C.i3(w)}if(e.a>1000)throw C.y(A.jk("Function call '"+n+y.W,p,o,p,n,p,p))
u=l&&m.ac(0,B.bS)>=0?d.d:p
if(u==null){if(l&&m.ac(0,B.bS)>=0&&q.as!=null){t=q.bZL(p)
t.ax=q.ax}else t=q
if(t!==q)q.ax=!1
return q.b.$3(n,e,t)}s=q.axp(u)
if(s!=null){t=q.TZ(u,s)
t.ax=q.ax
q.ax=!1
return s.$3(n,e,t)}r=q.c.$1(u)
t=q.TZ(u,r)
t.ax=q.ax
q.ax=!1
m=r.$3(n,e,t)
return m},
aLT(d,e){var w=this.y
if(!(w!=null&&w.ac(0,B.bS)>=0)||D.b.R(e,"@"))return null
if(d.Q!==e)return null
return d.f},
JA(d,e){var w,v,u,t,s=null,r="EXPRESSION_ERROR"
A:{w=d instanceof A.a2E
v=s
if(w){v=d.a
u=v
u=u!=null}else u=!1
if(u){t=w?v:d.a
u=new A.mK(e,s,"Function '"+e+"' failed: "+C.n(t instanceof A.ig?t.a:t),"EXECUTION_ERROR",t,s,s)
break A}if(d instanceof A.mK){u=d
break A}if(d instanceof A.Av){u=d instanceof A.I_&&d.Q!=null?r:"CATALOG_ERROR"
u=new A.mK(e,s,d.a,u,d,s,s)
break A}if(d instanceof A.ig){u=new A.mK(e,s,d.a,r,d,s,s)
break A}u=new A.mK(e,s,J.a_(d),r,d,s,s)
break A}this.d.$1(u)},
bg1(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=this,m=n.w,l=m.aX6(d,e,f)
if(l!=null)return l
if(d.d==null)if(m.c==null)m.c=e
s=d.a
r=A.e7b(s,e,f)
q=new A.a1Q(s,A.rz(null,null,x.X),A.rz(0,null,x.S))
m.d.n(0,r,q)
w=new A.Pw(s,h,d.c,e,!0)
v=null
try{v=g.$1(w)}catch(p){u=C.a2(p)
t=C.ak(p)
m=C.A7(u,t)
o=new C.b0($.bd,x.ny)
o.nm(m)
v=o}v.cS(new A.bhi(n,q,r),new A.bhj(n,new A.bhk(n,r,q),q,d),x.H)
return q},
che(d){return A.Ac(new A.bhU(this.bQ7(d,0,!0)),x.i2)},
Cp(d,e,f,g){return this.btJ(d,e,f,g)},
btI(d,e,f){return this.Cp(d,e,null,f)},
btJ(b6,b7,b8,b9){var w=0,v=C.m(x.X),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5
var $async$Cp=C.i(function(c1,c2){if(c1===1){s.push(c2)
w=t}for(;;)switch(w){case 0:b3=b9?B.fo:null
if(b7>1000){q.a4K()
u=b3
w=1
break}a4=q.amP(b6)
if(a4 instanceof A.mK){q.alo(a4)
u=b3
w=1
break}p=A.Y6(A.te(b6))
a5=p.b
a6=C.N(a5).i("bx<1,2>")
a7=C.I(new C.bx(a5,a6),a6.i("M.E"))
o=a7
n=null
t=4
m=[]
for(a5=o,a6=a5.length,a8=0;a8<a5.length;a5.length===a6||(0,C.K)(a5),++a8){l=a5[a8]
J.b6(m,l.b)}a5=q.y
a5=a5!=null&&a5.ac(0,B.bS)>=0
k=q.alx(m,b7+1,b8,a5)
w=x.e7.b(k)?7:9
break
case 7:w=10
return C.b(k,$async$Cp)
case 10:w=8
break
case 9:c2=k
case 8:n=c2
t=2
w=6
break
case 4:t=3
b4=s.pop()
j=C.a2(b4)
q.JA(j,p.a)
u=b3
w=1
break
w=6
break
case 3:w=2
break
case 6:m=q.y
a5=m!=null
if(a5&&m.ac(0,B.bS)>=0)if(!J.iS(n,A.evE())){a6=b8==null?null:b8.ga6B()
a6=a6===!0}else a6=!0
else a6=!1
if(a6){u=b3
w=1
break}a6=C.J(x.N,x.z)
for(b0=0;b0<J.am(o);++b0)a6.n(0,J.r(o,b0).a,J.r(n,b0))
i=a6
h=null
g=null
f=null
e=i
try{if(a5&&m.ac(0,B.bS)>=0&&D.b.R(p.a,"@")&&p.a!=="@index"){m=A.jk("System function '"+p.a+"' is not supported by this renderer.",null,"EXPRESSION_ERROR",null,p.a,null,null)
throw C.y(m)}try{q.ax=!0
h=q.aGX(p,i)}catch(c0){a6=C.a2(c0)
if(a6 instanceof A.I_){d=a6
f=q.aLT(d,p.a)
if(f==null)b1=null
else b1=a5&&m.ac(0,B.bS)>=0?q.r:null
g=b1
if(g==null)throw c0
A.eiw(p.a,i)
m=d
b2=i
e=m instanceof A.aZL?m.cx:b2}else throw c0}finally{q.ax=!1}}catch(c0){a0=C.a2(c0)
a1=C.ak(c0)
q.JA(a0,p.a)
u=b3
w=1
break}t=12
w=g!=null?15:17
break
case 15:w=18
return C.b(g.$1(new A.Pw(p.a,e,p.c,f,!0)),$async$Cp)
case 18:h=c2
w=16
break
case 17:w=x._.b(h)?19:20
break
case 19:w=21
return C.b(h,$async$Cp)
case 21:h=c2
case 20:case 16:t=2
w=14
break
case 12:t=11
b5=s.pop()
a2=C.a2(b5)
a3=C.ak(b5)
if(!b9)throw b5
m=a2
if(!(m instanceof A.pK&&m.f===B.t8)){m=b8==null?null:b8.ga6B()
m=m===!0}else m=!0
if(m){u=B.fo
w=1
break}m=g!=null?a2:new A.a2E(a2,a3)
q.JA(m,p.a)
u=B.fo
w=1
break
w=14
break
case 11:w=2
break
case 14:if(x.a.b(h)){m=h
h=m.gB(m)}u=h
w=1
break
case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$Cp,v)},
aLi(d,e,f,g){var w,v,u=this
if(e>1000){u.a4K()
return g?B.fo:null}w=u.y
if(w!=null&&w.ac(0,B.bS)>=0){w=x.f.b(d)
if(w&&J.eT(d,"@path")){w=u.AQ(A.e7a(A.te(d)).a)
u.Pi(w)
return u.a.h1(0,w)}if(w&&J.eT(d,"@call"))return u.aLf(d,e,f,g)
if(w){v=A.te(d)
u.anJ(J.ie(v))
if(!u.qB(d,e))return d
return u.aLh(v,e,f,g,!0)}}else{if(u.Wl(d)){w=u.AQ(C.bl(J.r(x.f.a(d),"path")))
u.Pi(w)
return u.a.h1(0,w)}if(u.Wm(d))return u.bPU(x.f.a(d),e,!1)
if(x.f.b(d)){v=A.te(d)
if(!u.qB(d,e))return d
return u.bPV(v,e,!1,!1)}}if(x.j.b(d)){if(!u.qB(d,e))return d
return u.alx(d,e+1,f,g)}return d},
bPW(d,e,f){return this.aLi(d,e,null,f)},
aLf(d,e,f,g){var w=this.Cp(A.te(d),e,f,!0)
if(g)return w
return w.b6(new A.bhr(),x.X)},
bPU(d,e,f){return this.aLf(d,e,null,f)},
aLh(d,e,f,g,h){var w=J.df(d),v=new A.bht(h,J.kA(w.gcb(d))),u=this.alx(J.kA(w.geL(d)),e+1,f,g)
return x.e7.b(u)?u.b6(v,x.P):v.$1(u)},
bPV(d,e,f,g){return this.aLh(d,e,null,f,g)},
alx(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=new A.c2U(f),m=J.Q(d),l=C.db(m.gD(d),null,!1,x.X),k=C.a([],x.iw),j=new A.bhE(l,g,n)
for(w=0,s=x._,r=x.H;w<m.gD(d);++w){if(g){q=n
if(!q.b){q=q.a
q=q==null?null:q.ga6B()
q=q===!0}else q=!0}else q=!1
if(q)break
v=null
try{v=this.aLi(m.h(d,w),e,n,g)}catch(p){u=C.a2(p)
t=C.ak(p)
n.b=!0
if(J.am(k)===0)throw p
return C.e_(k,!1,r).b6(new A.bhA(u,t),x.W)}if(s.b(v)){o=w
J.b6(k,v.cS(new A.bhB(j,o),new A.bhC(n),r))}else j.$2(w,v)}if(J.am(k)===0)return l
return C.e_(k,!1,r).b6(new A.bhD(l),x.W)},
bPX(d,e,f,g){var w,v,u,t=[],s=new A.bhu(t,f),r=new A.bhx(this,d,e,f,new A.bhw(this,g,f))
for(w=x._,v=0;v<d.length;++v){u=r.$1(v)
if(w.b(u))return new A.bhv(s,u,t,v,d,r).$0()
if(s.$1(u))break}return t},
b_d(){var w=this
return A.a8D(w.a,w.b,w.x,w.w,w.r,w.as,w.at,w.Q,w.c,w.ch,!0,w.d,w.e,w.z,w.CW,w.y,w.f)},
TZ(d,e){var w,v=this
if(d==null)w=null
else if(e==null)w=d===v.as?v.axp(d):null
else w=e
return A.a8D(v.a,v.b,v.x,v.w,v.r,d,w,v.Q,v.c,v.ch,v.ay,v.d,v.e,v.z,v.CW,v.y,v.f)},
bZL(d){return this.TZ(d,null)},
aZa(d,e){var w,v,u,t,s,r,q,p=null,o="name"
if(d==null)return p
if(typeof d=="string"){if(d.length===0)return p
w=x.N
return C.a7(["event",C.a7(["name",d,"context",C.J(w,x.X)],w,x.K)],w,x.z)}w=x.f
if(!w.b(d))return p
v=x.N
u=x.z
t=C.bQ(d,v,u)
s=t.h(0,"event")
if(w.b(s)){r=J.r(s,o)
if(typeof r!="string"||r.length===0)return p
q=this.aLg(C.bQ(s,v,u),e)
if(x.c4.b(q))return q.b6(new A.bhT(t),x.dZ)
if(q==null)return p
w=C.c8(t,v,u)
w.n(0,"event",q)
return w}if(t.W(0,o)){r=t.h(0,o)
if(typeof r!="string"||r.length===0)return p
return this.aLg(t,e)}return p},
aLg(d,e){var w,v,u,t,s,r,q,p,o="userMessage",n=C.bQ(d,x.N,x.z),m=n.h(0,"context"),l=x.f.b(m)
if(l){w=C.a([],x.s)
for(v=J.af(J.ie(m));v.t();)w.push(J.a_(v.gC(v)))
u=w}else u=D.t
t=n.W(0,o)
s=new A.bhs(this,e,n,u,t)
w=[]
if(l)D.c.v(w,J.hJ(m))
if(t)w.push(n.h(0,o))
l=this.y
l=l!=null&&l.ac(0,B.bS)>=0
v=C.a([],x.s)
for(r=u.length,q=0;q<u.length;u.length===r||(0,C.K)(u),++q)v.push("Action event context entry '"+u[q]+"'")
if(t)v.push("Action event userMessage")
p=this.bPX(w,0,l,v)
return x.e7.b(p)?p.b6(s,x.dZ):s.$1(p)}}
A.aUr.prototype={
q(d){return"<"+this.a+">"},
gbJ(d){return this.a}}
A.a2E.prototype={$ibF:1}
A.c2U.prototype={
ga6B(){if(!this.b){var w=this.a
w=w==null?null:w.ga6B()
w=w===!0}else w=!0
return w}}
A.cus.prototype={}
A.a1Q.prototype={}
A.ai4.prototype={
aX6(d,e,f){var w
if(!A.e7e(f))return null
w=e==null?d.d:e
if(w==null)w=this.c
return this.d.h(0,A.e7b(d.a,w,f))},
b3G(d,e){var w,v,u,t,s,r,q,p=this
if(p.b){w=p.d
if(w.h(0,d)===e)w.H(0,d)
return}w=p.d
if(w.h(0,d)!==e)return
w.H(0,d)
w.n(0,d,e)
for(v=new C.fh(w,w.r,w.e),u=0;v.t();)if(!v.d.e)++u
v=C.N(w).i("bo<1>")
v=C.I(new C.bo(w,v),v.i("M.E"))
t=v.length
s=p.a
r=0
for(;r<v.length;v.length===t||(0,C.K)(v),++r){q=v[r]
if(u<=s)break
if(!w.h(0,q).e){w.H(0,q);--u}}}}
A.aZL.prototype={}
A.DV.prototype={
P(){return"Behavior."+this.b}}
A.kM.prototype={}
A.oe.prototype={
u(d,e){if(e==null)return!1
return e instanceof A.oe&&this.a===e.a&&this.b===e.b&&this.c==e.c},
gG(d){return C.aU(this.a,this.b,this.c,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
aJ(){return C.a7(["id",this.a,"basePath",this.b],x.N,x.z)}}
A.aBW.prototype={
wA(){var w=this
if(w.w||w.x)return
w.w=!0
w.r=w.a.b.f.ln(0,w.gbIP())
w.aKy()},
bIQ(d){return this.aKy()},
aKy(){if(this.x)return
A.Dk(new A.bpd(this))},
aCU(){var w,v=this.f,u=C.I(v,x.lD)
D.c.a9(v)
for(v=u.length,w=0;w<u.length;u.length===v||(0,C.K)(u),++w)u[w].$0()},
ai0(d,e){var w,v=this,u={}
if(v.x)return null
u.a=null
u.b=!0
w=d.ln(0,new A.bpH(u,v,e))
if(v.x){w.$0()
return null}v.f.push(w)
return u.a},
aLk(c6,c7,c8,c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9=this,c0=null,c1="@path",c2="path",c3="componentId",c4="VALIDATION_FAILED",c5="condition"
if(b9.x)return c0
if(c6==null)w=!(c7.a===B.lX&&c7.d)
else w=!1
if(w)return c7.a===B.lX?B.ate:c0
switch(c7.a.a){case 0:w=b9.a.c
v=w.y
u=v!=null&&v.ac(0,B.bS)>=0
t=w.a4Q(c6,0)
if(x.f.b(c6))if(u)w=J.eT(c6,c1)
else{w=J.df(c6)
w=w.W(c6,c2)&&!w.W(c6,c3)}else w=!1
if(w)s=C.bl(J.r(c6,u?c1:c2))
else s=c0
w=new A.bpv(b9,c7,s)
r=b9.ai0(t,new A.bpg(b9,c8,w))
return b9.x?c0:w.$1(r)
case 1:q=D.c.a5(c8,"/")
w=b9.y
p=w.h(0,q)
if(p!=null&&D.kE.jH(p.b,c6))return p.a
v=new A.bph(b9,c6)
w.n(0,q,new C.aXB(v,c6))
return v
case 2:if(x.f.b(c6)){w=J.Q(c6)
w=typeof w.h(c6,c2)=="string"&&typeof w.h(c6,c3)=="string"&&J.Au(w.gcb(c6),new A.bpi())}else w=!1
if(w){w=C.bQ(c6,x.N,x.z)
o=w.h(0,c3)
if(typeof o!="string")C.ay(A.cT('ChildListTemplate "componentId" must be a String, got '+J.bc(o).q(0)+".",c0,c4,B.aO,c0,c0,c0))
n=w.h(0,c2)
if(typeof n!="string")C.ay(A.cT('ChildListTemplate "path" must be a String, got '+J.bc(n).q(0)+".",c0,c4,B.aO,c0,c0,c0))
w=b9.a.c
v=new A.bpq(b9,new A.bfo(o,n))
r=b9.ai0(w.a4Q(w.aRU(n),0),new A.bpj(b9,c8,v))
return b9.x?c0:v.$1(r)}if(x.j.b(c6)){w=J.qR(c6,1e4)
v=w.$ti.i("ab<at.E,oe>")
w=C.I(new C.ab(w,new A.bpk(b9),v),v.i("at.E"))
return w}return c6
case 3:m=x.j.b(c6)?J.dA(c6,x.X):D.kV
l=C.a([],x.kc)
k=new A.bpe(l)
j=new A.bps(b9,c8,k)
for(w=J.Q(m),v=x.i2,i=b9.a,h=i.c,g=x.f,f=i.b.a,i=i.a,e=i.a,d=x.N,a0=0;a0<w.gD(m);++a0){if(b9.x)return c0
a1=w.h(m,a0)
if(!g.b(a1)||J.iS(J.ie(a1),new A.bpl())){a2=C.I(c8,d)
a2.push(D.m.q(a0))
a2=D.c.a5(a2,"/")
i.pU(A.DC(c4,c0,c0,"Check rule at index "+a0+" in component '"+f+"' must be an object, got "+J.bc(a1).q(0)+".","/"+a2,e))
continue}a2=J.df(a1)
a3=a2.W(a1,c5)?a2.h(a1,c5):a1
if(g.b(a3)){a4=J.df(a3)
if(!(a4.W(a3,c1)&&!a4.W(a3,"@call"))){a4=a4.W(a3,c2)&&!a4.W(a3,"call")
a5=a4}else a5=!0}else a5=!1
a6=a2.h(a1,"message")
a7=a6!=null&&J.a_(a6).length!==0?J.a_(a6):c0
a8=a7==null?"Validation failed":a7
a9=a5?c0:a7
b0=l.length
l.push(B.wJ)
a2=new A.bpr(a9,a8)
b1=b9.ai0(h.che(a3),new A.bpm(l,b0,a2,j))
if(b9.x)return c0
b1.toString
l[b0]=a2.$1(v.a(b1))}if(!b9.x&&d0!=null)k.$1(new A.bpn(d0))
return c6
case 5:if(!x.f.b(c6))return c6
w=x.N
b2=C.J(w,x.z)
b3=c7.b
if(b3==null)b3=C.J(w,x.o)
for(v=J.dr(c6),v=v.gT(v);v.t();){i=v.gC(v)
b4=i.a
if(typeof b4!="string")continue
b5=b3.h(0,b4)
if(b5==null)b5=new A.kM(B.x4,c0,c0,!1,!1)
i=i.b
h=C.I(c8,w)
h.push(b4)
b6=b9.aLk(i,b5,h,!1,b2)
if(b5.a!==B.tO)b2.n(0,b4,b6)}for(w=new C.bx(b3,C.N(b3).i("bx<1,2>")).gT(0);w.t();){b7=w.d
if(b7.b.a===B.lX&&!b2.W(0,b7.a))b2.n(0,b7.a,B.ate)}return b2
case 6:if(!x.j.b(c6))return c6
b8=c7.c
if(b8==null)b8=new A.kM(B.x4,c0,c0,!1,!1)
w=J.eEA(c6)
return w.gc3(w).e3(0,new A.bpo(b9,b8,c8,!1),x.X).bx(0)
case 4:return c6}},
aLj(d,e,f,g){return this.aLk(d,e,f,g,null)},
ann(d,e){var w,v,u
if(this.x)return
w=this.e
w===$&&C.e()
v=w.m0()
if(v!=null)v.r=w.x
u=w.w
u===$&&C.e()
w.ms(0,this.bor(u,d,e))},
bor(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null
if(e.length===0)return x.P.a(f)
w=x.N
v=x.z
u=C.bQ(d,w,v)
for(t=x.j,s=x.f,r=x.fg,q=x.X,p=u,o=0;o<e.length-1;++o){n=e[o]
if(s.b(p)){m=J.Q(p)
if(s.b(m.h(p,n)))l=C.bQ(s.a(m.h(p,n)),w,v)
else l=t.b(m.h(p,n))?C.iy(r.a(m.h(p,n)),!0,q):C.J(w,v)
m.n(p,n,l)
p=m.h(p,n)}else if(t.b(p)){k=C.eS(n,i,i)
m=J.Q(p)
if(s.b(m.h(p,k)))l=C.bQ(s.a(m.h(p,k)),w,v)
else l=t.b(m.h(p,k))?C.iy(r.a(m.h(p,k)),!0,q):C.J(w,v)
m.n(p,k,l)
p=m.h(p,k)}}j=D.c.gam(e)
if(s.b(p))J.bn(p,j,f)
else if(t.b(p))J.bn(p,C.eS(j,i,i),f)
return u},
a57(d,e,f){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=new C.vC(x.gF),g=f==null
h.v(0,g?C.ar(x.K):f)
if(d==null||!h.E(0,d))return new A.kM(B.x4,i,i,!1,!1)
w=j.d
w===$&&C.e()
v=w.lj(d)
if(w.ac6(v) instanceof A.wz)return new A.kM(B.aHm,i,i,!1,!1)
if(D.c.aO(v,new A.bpx(f)))return new A.kM(B.x4,i,i,!1,!1)
h.v(0,v)
if(w.cao(v))return new A.kM(B.tO,i,i,!1,!1)
if(A.qN(v,"/$defs/Action"))return new A.kM(B.X6,i,i,!1,!1)
u=j.a.c.y
t=u!=null&&u.ac(0,B.bS)>=0
s=j.boz(d)
if(A.qN(v,"/$defs/DynamicBoolean"))return new A.kM(B.lX,i,i,!0,!1)
if(A.qN(v,"/$defs/DynamicString")&&!D.c.aO(B.a7v,new A.bpy(j,v))&&!D.c.aO(s,new A.bpz(j,t)))return new A.kM(B.lX,i,i,!1,!0)
if(D.c.aO(B.a7v,new A.bpA(j,v)))return new A.kM(B.lX,i,i,!1,j.bE5(d,e,f))
if(!g&&D.c.aO(v,A.f6P()))return new A.kM(B.X6,i,i,!1,!1)
if(D.c.aO(s,new A.bpB(j,t))){r=D.c.aO(s,new A.bpC(j,t))
q=D.c.aO(s,new A.bpD(j,t))
p=D.c.aO(s,new A.bpE(j,t))
o=D.c.aO(s,new A.bpF(j,t))
g=r&&!q
return new A.kM(B.lX,i,i,g,!r&&p&&!o)}n=w.M8(v)
if(D.c.aO(v,new A.bpG())||n.a!==0){m=C.J(x.N,x.o)
for(g=new C.bx(n,C.N(n).i("bx<1,2>")).gT(0);g.t();){l=g.d
w=l.a
m.n(0,w,j.a57(l.b,w,h))}return new A.kM(B.BG,m,i,!1,!1)}k=w.aa7(0,v)
if(k!=null)return new A.kM(B.aHn,i,j.a57(k,i,h),!1,!1)
return new A.kM(B.x4,i,i,!1,!1)},
bS6(d){return this.a57(d,null,null)},
bE5(d,e,f){var w,v,u,t,s,r,q,p,o=new C.vC(x.gF)
o.v(0,f==null?B.dRP:f)
w=x.N
v=x.j
u=x.f
t=d
for(;;){if(!(u.b(t)&&o.E(0,t)))break
s=J.Q(t)
r=s.h(t,"allOf")
if(v.b(r)&&J.iS(r,new A.bpc(this,e,o)))return!0
q=s.h(t,"$ref")
if(typeof q!="string")return!1
s=this.d
s===$&&C.e()
p=s.lj(C.a7(["$ref",q],w,w))
if(p.length<=1)return!1
t=p[1]}return!1},
II(d,e){var w,v,u,t,s=this.d
s===$&&C.e()
w=s.lj(d)
if(A.qN(w,"/$defs/DataBinding")||A.qN(w,"/$defs/FunctionCall"))return!0
v=s.M8(w)
if(v.a===0)return!1
if(v.h(0,"componentId")==null)u=e?v.h(0,"@path")!=null:v.h(0,"path")!=null
else u=!1
t=e?v.h(0,"@call")!=null:v.h(0,"call")!=null
return u||t},
boz(d){var w=C.a([],x.d)
new A.bpb(this,new C.vC(x.gF),w).$1(d)
return w},
bXq(d){var w,v,u=J.Q(d),t=u.h(d,"oneOf"),s=u.h(d,"anyOf")
u=x.j
w=u.b(t)
if(!w&&!u.b(s))return null
v=[]
if(w)D.c.v(v,t)
if(u.b(s))D.c.v(v,s)
return v},
bQg(d){var w,v,u,t,s=J.r(d,"$ref")
if(typeof s!="string")return null
w=this.d
w===$&&C.e()
v=x.N
u=w.lj(C.a7(["$ref",s],v,v))
if(u.length<=1)return null
t=u[1]
w=J.Q(t)
v=x.j
if(v.b(w.h(t,"oneOf"))||v.b(w.h(t,"anyOf"))||typeof w.h(t,"$ref")=="string")return t
return null},
T6(d){return this.bRq(d)},
bRq(d){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$T6=C.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.a.c.b_d().btI(d,0,!1),$async$T6)
case 7:t=2
w=6
break
case 4:t=3
h=s.pop()
q=C.a2(h)
if(q instanceof A.pK&&q.f===B.t8){w=1
break}m=d.h(0,"@call")
p=m==null?d.h(0,"call"):m
o=q instanceof A.pK?q.e:null
l=r.a
k=l.a
j=q instanceof A.pK?"EXPRESSION_ERROR":"EXECUTION_ERROR"
i=o==null?k.a:null
w=8
return C.b(k.pU(A.DC(j,null,o,"Function '"+C.n(p)+"' failed in component '"+l.b.a+"': "+C.n(q),null,i)),$async$T6)
case 8:w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$T6,v)},
bQ2(d,e,f){var w=d.aZa(e,f)
if(x.c4.b(w))return w
if(w!=null)return w
if(d.Wl(e))return d.aZa(d.SX(e,0),f)
return null},
m(){var w,v=this
if(v.x)return
v.x=!0
w=v.r
if(w!=null)w.v2(0)
v.r=null
v.aCU()}}
A.amp.prototype={}
A.aco.prototype={
bcl(d,e,f,g){var w,v=this,u=v.b
if(u<1)throw C.y(C.a_a(u,"maxNodes","must be a positive integer"))
u=v.a.Q
w=u.b.ln(0,new A.bA9(v))
v.y!==$&&C.bR()
v.y=w
u=u.c.ln(0,new A.bAa(v))
v.z!==$&&C.bR()
v.z=u
v.a54(new A.bAb(v))},
a54(d){var w=this
if(w.as)return;++w.CW
try{A.Dk(d)}finally{if(--w.CW===0&&w.at)w.m()}},
aln(d,e,f,g){var w
if(!this.cx.bl(0,new C.W(e,f),new A.bA7()).E(0,d))return
w=this.a
w.pU(A.DC(d,null,null,g,null,w.a))},
bPG(d){var w
if(this.as)return
w=this.a
w.pU(A.eif(w,d))},
bPI(d){if(this.as||!this.db.E(0,d))return
this.a.apI(new A.VT("MISSING_DATA_BINDING","Data binding path '"+d+"' does not exist in the data model; it resolves to null.",d))},
bPJ(){var w,v=this
if(v.ax)return
v.ax=!0
w=v.a
w.pU(A.DC("MAX_NODES_EXCEEDED",null,null,"NodeResolver exceeded maximum active node count of "+v.b+".",null,w.a))},
ahK(){var w=this
if(w.ch!==0||w.ay||w.as||w.at)return
w.bOU()
w.bVd()},
bOU(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.x
if(h.a===0||i.ay||i.as)return
i.ay=!0
try{q=i.d
p=i.b
o=i.$ti.i("jp<1>")
for(;;){if(!(h.a!==0&&q.a<p&&!i.as&&!i.at))break
w=q.a
n=C.I(h,o)
v=n
u=!1
for(m=v,l=m.length,k=0;k<m.length;m.length===l||(0,C.K)(m),++k){t=m[k]
if(i.as||i.at)break
s=q.h(0,t)
if(s==null||t.Q){h.H(0,t)
u=!0
continue}j=q.a
if(j>=p)break
r=j
i.a3r(s)
if(!h.k(0,t)||q.a!==r)u=!0}if(!u&&q.a===w)break}}finally{i.ay=!1}},
bVd(){var w,v=this
if(v.ch!==0||v.ay||v.as||v.at)return
w=v.x
w.Ii(new A.bA8(v),!0)
if(w.a===0)v.ax=!1
else if(!v.ax)v.bPJ()},
a0w(d){var w,v,u,t=this.$ti.i("o<jp<1>>"),s=C.a([],t),r=C.a([d],t)
for(t=this.d;r.length!==0;){w=r.pop()
v=t.h(0,w)
if(v==null)continue
s.push(w)
u=v.z
D.c.v(r,new C.bp(u,C.N(u).i("bp<2>")))}return s},
m(){var w=this
if(w.as)return
if(w.CW!==0){w.at=!0
return}w.as=!0
w.at=!1
A.Dk(new A.bAc(w))},
afJ(){var w,v=this
if(v.Q!=null||v.as||v.at)return
w=v.bI8(v.a.y,"/",B.dKP,null)
if(w.Q||!v.d.W(0,w))return
v.Q=v.d.h(0,w)
v.c.ms(0,w)},
bIN(d){var w,v,u,t,s,r=this
if(r.as)return
t=r.a
s=d.a
if(t.Q.a.h(0,s)==null)return;++r.ch
try{if(s===t.y)r.afJ()
w=r.w.H(0,s)
if(w!=null)for(t=w,t=t.gT(t),s=r.d;t.t();){v=t.gC(t)
u=s.h(0,v)
if(u!=null&&!v.Q)r.a3r(u)}}finally{--r.ch
r.ahK()}},
bIO(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
if(j.as)return
q=j.cx
q.cR(q,new A.bA5(d))
p=j.f.h(0,d)
if(p==null)return
q=j.$ti.i("jp<1>")
w=C.ar(q)
v=!1
q=C.I(p,q)
o=q.length
n=j.d
m=0
for(;m<q.length;q.length===o||(0,C.K)(q),++m){l=n.h(0,q[m])
if(l==null)continue
k=l.d
if(k!=null)J.b6(w,k)
else v=!0}++j.ch
try{if(v&&j.Q!=null){q=j.a
o=q.Q.a
u=o.h(0,d)
if(u==null||j.Q.f!==u){t=j.Q.a
j.Q=null
j.c.ms(0,null)
j.PW(t)
if(o.h(0,q.y)!=null)j.afJ()}}for(q=w,q=C.cc(q,q.r,C.N(q).c),o=q.$ti.c;q.t();){k=q.d
s=k==null?o.a(k):k
r=n.h(0,s)
if(r!=null&&!s.Q)j.a3r(r)}}finally{--j.ch
j.ahK()}},
aIu(d,e,f,g,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.a,h=i.Q.a.h(0,d)
if(h==null){s=j.aKP(j.aJW(d,e,B.RV,a1),f,a1,g,B.zJ)
if(g!=null){j.w.bl(0,d,new A.bzW(j)).E(0,g)
i=j.d.h(0,g)
if(i!=null)i.Q.E(0,d)}return s.a}w=null
try{w=i.rM(h.c)}catch(p){i=C.a2(p)
if(i instanceof A.Av){v=i
j.aln("UNKNOWN_CATALOG",d,e,v.a)
i=h.b
return j.aKQ(j.akK(d,e,B.RW,A.Ac(new A.bzX(h),x.b),a1,i),h,f,a1,g,B.zJ).a}else throw p}o=w.x.h(0,h.b)
if(o==null){j.aln("UNKNOWN_COMPONENT_TYPE",d,e,"Component '"+d+"' has type '"+h.b+"', which is not in catalog '"+w.a+"'.")
i=h.b
return j.aKQ(j.akK(d,e,B.RW,A.Ac(new A.bzY(h),x.b),a1,i),h,f,a1,g,B.zJ).a}j.cx.H(0,new C.W(d,e))
n=w.chg(h.b)
n.toString
u=n
if(g==null)n=null
else{n=g.y
n=n==null?null:n.c}t=new A.bfW(i,h,A.f5h(i,e,A.eHb(i),a0,j.gbPF(),j.gbPH(),n))
n=A.elh(A.et0(d,e,a1),d,h.b,e,B.mJ,o,B.o2,A.Ac(new A.bzZ(h),x.b),j.$ti.c)
n.y=t
s=j.alb(n,h,f,a0,a1,g,w.gasz().aUH(h.b))
r=null
try{i=t
n=u
m=x.N
l=new A.aBW(i,n,C.a([],x.u),C.J(m,x.lQ))
k=i.a
i=i.b
w=k.rM(i.c)
k=w.gacY()
l.d=A.eOh(n,w.gKF(),k)
i=A.eKb(l.bS6(n),w.ar_(i.b))
l.c!==$&&C.bR()
l.c=i
m=A.rz(C.J(m,x.z),null,x.P)
l.e!==$&&C.bR()
l.e=m
l.wA()
r=l}catch(p){j.PW(s.a)
throw p}if(!j.as){i=j.d.h(0,s.a)
n=s
n=i==null?n!=null:i!==n
i=n}else i=!0
if(i){r.m()
return s.a}s.x=r
q=null
try{i=r.e
i===$&&C.e()
q=i.adU(new A.bA_(j,s))}catch(p){r.m()
j.PW(s.a)
throw p}if(!j.as){i=j.d.h(0,s.a)
n=s
n=i==null?n!=null:i!==n
i=n}else i=!0
if(i){q.$0()
r.m()}else s.y=q
return s.a},
bI8(d,e,f,g){return this.aIu(d,e,f,g,null,1)},
boR(d){var w,v
try{w=this.a.rM(d.c).x.h(0,d.b)
return w}catch(v){if(C.a2(v) instanceof A.Av)return null
else throw v}},
akK(d,e,f,g,h,i){return A.elh(A.et0(d,e,h),d,i,e,B.mJ,null,f,g,this.$ti.c)},
aJW(d,e,f,g){return this.akK(d,e,f,null,g,"Placeholder")},
alb(d,e,f,g,h,i,j){var w=this,v=d.f===B.Hc?w.cx.h(0,new C.W(d.b,d.d)):null,u=w.$ti,t=new A.amp(d,f,h,i,j,e,g,v,C.J(x.U,u.i("jp<1>")),C.ar(x.N),u.i("amp<1>"))
w.d.n(0,d,t)
w.e.n(0,f,d)
w.f.bl(0,d.b,new A.bA6(w)).E(0,d)
return t},
aKP(d,e,f,g,h){return this.alb(d,null,e,null,f,g,h)},
aKQ(d,e,f,g,h,i){return this.alb(d,e,f,null,g,h,i)},
bo0(d,a0,a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.e.h(0,a1)
if(g.bE9(d,a0,a2)){u=e!=null
t=!1
if(u)if(!e.Q)if(!g.r.k(0,e))if(e.f!==B.o2){t=g.d.h(0,e)
t=(t==null?f:t.c)===a3}if(t)return e
s=u&&!e.Q?g.a0w(e):B.ad8
r=new C.X(s,new A.bzP(g),C.a3(s).i("X<1>")).gD(0)
u=g.r
if(g.d.a-u.a-r>=g.b)return f
t=C.a([],g.$ti.i("o<jp<1>>"))
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.K)(s),++p){o=s[p]
if(u.E(0,o))t.push(o)}w=t
try{g.aln("CYCLIC_REFERENCE",d,a0,"Component '"+d+"' at '"+a0+"' is referenced by one of its own descendants; rendering a placeholder instead.")
t=g.aKP(g.aJW(d,a0,B.Hc,a3),a1,a3,a2,B.zJ)
return t.a}catch(n){u.kh(w)
throw n}}u=e!=null
if(u&&!e.Q&&!g.r.k(0,e)){m=g.a.Q.a.h(0,d)
t=m==null
l=t?f:g.boR(m)
k=!1
if(e.b===d)if(e.d===a0){q=g.d
j=q.h(0,e)
if((j==null?f:j.c)===a3){j=e.f
i=j===B.o2
if(i){h=q.h(0,e)
h=(h==null?f:h.r)==a4}else h=!0
if(h)if(!i)if(!(t&&j===B.RV))if(!t)if(l==null)if(j===B.RW){t=q.h(0,e)
t=(t==null?f:t.f)===m}else t=k
else t=k
else t=k
else t=!0
else if(!t)if(e.c===m.b){t=q.h(0,e)
t=(t==null?f:t.f)===m}else t=k
else t=k
else t=k}else t=k
k=t}if(k){if(e.f===B.RV){g.w.bl(0,d,new A.bzQ(g)).E(0,a2)
u=g.d.h(0,a2)
if(u!=null)u.Q.E(0,d)}return e}}s=u&&!e.Q?g.a0w(e):B.ad8
r=new C.X(s,new A.bzR(g),C.a3(s).i("X<1>")).gD(0)
u=g.r
if(g.d.a-u.a-r>=g.b)return f
t=C.a([],g.$ti.i("o<jp<1>>"))
for(q=s.length,p=0;p<s.length;s.length===q||(0,C.K)(s),++p){o=s[p]
if(u.E(0,o))t.push(o)}v=t
try{t=g.aIu(d,a0,a1,a2,a4,a3)
return t}catch(n){u.kh(v)
throw n}},
bE9(d,e,f){var w,v=this.d,u=f
while(u!=null){if(u.b===d&&u.d===e)return!0
w=v.h(0,u)
u=w==null?null:w.d}return!1},
boy(a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=a5.z,a3=a2.a,a4=C.ar(x.U)
if(a3===0)return a4
w=new A.bzU(C.J(x.ot,x.S),a5,a2,a4,a3)
for(v=J.dr(a5.e),v=v.gT(v),u=a5.a.d,t=x.f,s=x.j;v.t();){r=v.gC(v)
q=r.a
p=a6.h(0,q)
o=r.b
if(o instanceof A.x_){if(typeof p=="string"&&p.length!==0)if(w.$3(new C.aK(q,a1,a1),p,u))return a4
continue}if(o instanceof A.wz){if(!s.b(p))continue
r=J.Q(p)
n=r.gD(p)>1e4?1e4:r.gD(p)
for(m=0;m<n;++m){l=r.h(p,m)
if(l instanceof A.oe){if(w.$3(new C.aK(q,l.c,a1),l.a,l.b))return a4}else if(typeof l=="string"&&l.length!==0)if(w.$3(new C.aK(q,a1,a1),l,u))return a4}continue}r=o instanceof A.EO
k=a1
j=a1
if(r){i=o.gcb(0)
h=o.b
j=h
k=i}if(r){if(!s.b(p))continue
r=J.Q(p)
n=r.gD(p)>1e4?1e4:r.gD(p)
for(m=0;m<n;++m){l=r.h(p,m)
if(j&&typeof l=="string"&&l.length!==0){if(w.$3(new C.aK(q,m,a1),l,u))return a4
continue}if(!t.b(l))continue
for(g=C.N(k),f=new C.qG(k,k.r,g.i("qG<1>")),f.c=k.e,e=J.Q(l),g=g.c;f.t();){d=f.d
if(d==null)d=g.a(d)
a0=e.h(l,d)
if(typeof a0=="string"&&a0.length!==0)if(w.$3(new C.aK(q,m,d),a0,u))return a4}}}}return a4},
a3r(d){var w=this,v=d.a
if(v.Q||w.d.h(0,v)!==d)return;++w.ch
try{w.bH6(d)}finally{--w.ch
w.ahK()}},
bH6(c8){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=this,c5=null,c6={},c7=c8.x
if(c7==null)w=c5
else{c7=c7.e
c7===$&&C.e()
c7=c7.cw()
w=c7}if(w==null)w=B.mJ
c7=x.N
v=x.X
u=C.bQ(w,c7,v)
t=C.ar(c7)
s=c4.$ti
r=s.i("o<jp<1>>")
q=C.a([],r)
c6.a=null
if(c8.z.a!==0&&c4.d.a>=c4.b){p=c4.boy(c8,u)
o=C.J(c7,x.S)
for(n=c8.z,n=new C.bx(n,C.N(n).i("bx<1,2>")).gT(0),m=c4.r;n.t();){l=n.d
k=l.a
if(p.k(0,k)){j=k.a[1].a
k=o.h(0,j)
o.n(0,j,(k==null?0:k)+1)}else for(k=c4.a0w(l.b),i=k.length,h=0;h<k.length;k.length===i||(0,C.K)(k),++h){g=k[h]
if(m.E(0,g))q.push(g)}}c6.a=o}f=C.J(x.U,s.i("jp<1>"))
s=x.S
e=C.J(c7,s)
c6.b=!1
d=new A.bA2(c6,c8,e)
a0=new A.bA4(c6,c4,C.J(x.ot,s),c8,f,q,e)
for(s=J.dr(c8.e),s=s.gT(s),n=c8.a,m=n.d,k=x.f,i=x.j;s.t();){a1=s.gC(s)
a2=a1.a
a3=u.h(0,a2)
a4=a1.b
if(a4 instanceof A.x_){if(typeof a3=="string"&&a3.length!==0){a5=a0.$3(new C.aK(a2,c5,c5),a3,m)
if(a5!=null)u.n(0,a2,a5)
else u.H(0,a2)}continue}if(a4 instanceof A.wz){if(!i.b(a3))continue
a1=J.Q(a3)
a6=a1.gD(a3)>1e4?1e4:a1.gD(a3)
a7=[]
for(a8=0;a8<a6;++a8){a9=a1.h(a3,a8)
if(a9 instanceof A.oe){b0=a9.c
a5=a0.$4$index(new C.aK(a2,b0,c5),a9.a,a9.b,b0)
if(a5==null){if(d.$1(a2))break
continue}a7.push(a5)}else if(typeof a9=="string"&&a9.length!==0){a5=a0.$3(new C.aK(a2,c5,c5),a9,m)
if(a5==null){if(d.$1(a2))break
continue}a7.push(a5)}else a7.push(a9)}u.n(0,a2,a7)
continue}a1=a4 instanceof A.EO
b1=c5
if(a1){b2=a4.gcb(0)
b3=a4.b
b1=b3
b4=b2}else b4=c5
if(a1){if(!i.b(a3))continue
a1=J.Q(a3)
a6=a1.gD(a3)>1e4?1e4:a1.gD(a3)
b5=[]
for(a8=0;a8<a6;++a8){a9=a1.h(a3,a8)
if(b1&&typeof a9=="string"&&a9.length!==0){a5=a0.$3(new C.aK(a2,a8,c5),a9,m)
if(a5==null){if(d.$1(a2))break
continue}b5.push(a5)
continue}if(!k.b(a9)){b5.push(a9)
continue}for(b0=C.N(b4),b6=new C.qG(b4,b4.r,b0.i("qG<1>")),b6.c=b4.e,b7=J.Q(a9),b0=b0.c,a7=c5;b6.t();){b8=b6.d
if(b8==null)b8=b0.a(b8)
b9=b7.h(a9,b8)
if(typeof b9=="string"&&b9.length!==0){if(a7==null)a7=C.bQ(a9,c7,v)
a5=a0.$3(new C.aK(a2,a8,b8),b9,m)
if(a5!=null)a7.n(0,b8,a5)
else a7.H(0,b8)}}b5.push(a7==null?a9:a7)}u.n(0,a2,b5)}}if(c4.d.h(0,n)!==c8){c4.r.kh(q)
return}v=c4.x
if(c6.b)v.E(0,n)
else v.H(0,n)
c0=C.a([],r)
for(v=c8.z,v=new C.bx(v,C.N(v).i("bx<1,2>")).gT(0);v.t();){c1=v.d
s=f.h(0,c1.a)
r=c1.b
if(s===r)continue
c0.push(r)
if(r.f!==B.o2)t.E(0,r.b)}for(v=C.cc(t,t.r,t.$ti.c),s=f.$ti.i("bp<2>"),r=v.$ti.c,m=c8.Q,k=c4.w;v.t();){i=v.d
if(i==null)i=r.a(i)
if(!new C.bp(f,s).aO(0,new A.bA3(c4,i))){c2=k.h(0,i)
if(c2!=null){c2.H(0,n)
if(c2.gae(c2))k.H(0,i)}m.H(0,i)}}c8.z=f
c3=n.r.cw()
c7=C.I(new C.bo(u,C.N(u).i("bo<1>")),c7)
v=c7.length
s=J.Q(c3)
h=0
for(;h<c7.length;c7.length===v||(0,C.K)(c7),++h){a2=c7[h]
u.n(0,a2,A.ecC(s.h(c3,a2),u.h(0,a2)))}n.b38(new C.my(u,x.bj))
if(!n.Q)c4.bGz(u)
for(c7=c0.length,h=0;h<c0.length;c0.length===c7||(0,C.K)(c0),++h)c4.PW(c0[h])},
bGz(d){new A.bA1(this).$2(d,"")},
ah3(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this
if(d.Q)return
w=l.d.H(0,d)
l.r.H(0,d)
l.x.H(0,d)
if(w==null)return
v=w.z
u=C.I(new C.bp(v,C.N(v).i("bp<2>")),l.$ti.i("jp<1>"))
w.z.a9(0)
v=w.y
if(v!=null)v.$0()
w.y=null
v=w.x
if(v!=null)v.m()
v=l.e
t=w.b
if(v.h(0,t)===d)v.H(0,t)
v=l.f
t=d.b
s=v.h(0,t)
r=s!=null
if(r){s.H(0,d)
if(s.gae(s))v.H(0,t)}for(v=w.Q,v=C.cc(v,v.r,C.N(v).c),q=l.w,p=v.$ti.c;v.t();){o=v.d
if(o==null)o=p.a(o)
n=q.h(0,o)
if(n!=null){n.H(0,d)
if(n.gae(n))q.H(0,o)}}if(e&&d.f===B.Hc)if(!(r&&s.aO(0,new A.bA0(l,d)))&&l.cx.h(0,new C.W(t,d.d))==w.w)l.cx.H(0,new C.W(t,d.d))
for(v=u.length,m=0;m<u.length;u.length===v||(0,C.K)(u),++m)l.ah3(u[m],e)
d.m()},
PW(d){return this.ah3(d,!0)}}
A.m0.prototype={
ga1m(){return B.faA},
u(d,e){if(e==null)return!1
if(!(e instanceof A.m0))return!1
if(this.ga1m()!==e.ga1m())return!1
return A.ecN(this.a,e.a)},
gG(d){return C.aU(this.ga1m(),A.ecO(this.a),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){return"ResolvedBinding("+C.n(this.a)+")"}}
A.a1O.prototype={
ga1m(){return B.faO},
u(d,e){if(e==null)return!1
if(!(e instanceof A.a1O))return!1
if(this.c!==e.c)return!1
return this.b6s(0,e)},
gG(d){return C.aU(A.m0.prototype.gG.call(this,0),this.c,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){return"WritableBinding("+C.n(this.a)+", path: "+this.c+")"}}
A.blJ.prototype={}
A.bKf.prototype={
c7Q(d){var w,v,u,t=d.b,s=t.a
if(!this.d.W(0,s))return
w=t.c
if(w!=null){v=w.b
u=A.eOF(w.a)
if(u==null)u=B.atp
this.alS(s,A.pL(v,u,null,null,w.aJ(),s,null))
return}this.bRl(s,t.b)},
VS(d,e,f){return this.c7T(d,e,f)},
c7T(d,e,f){var w=0,v=C.m(x.j5),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$VS=C.i(function(g,a0){if(g===1){s.push(a0)
w=t}for(;;)switch(w){case 0:k=e
j=d.c
i=null
t=4
w=7
return C.b(r.alR(d,f,k),$async$VS)
case 7:i=a0
t=2
w=6
break
case 4:t=3
h=s.pop()
m=C.a2(h)
if(m instanceof A.pK){q=m
i=new A.I0(j,null,new A.VQ(q.f.c,q.a))}else{p=m
o=p instanceof A.ig?p.a:J.a_(p)
m=J.am(o)===0?y.X:o
i=new A.I0(j,null,new A.VQ("EXECUTION_ERROR",m))}w=6
break
case 3:w=2
break
case 6:l=new A.aHz(i,d.a)
w=8
return C.b(r.a1g(l),$async$VS)
case 8:u=l
w=1
break
case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$VS,v)},
alR(d,e,f){return this.btX(d,e,f)},
btX(d,e,f){var w=0,v=C.m(x.p6),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h
var $async$alR=C.i(function(a0,a1){if(a0===1)return C.j(a1,v)
for(;;)switch(w){case 0:h={}
if(t.r)throw C.y(A.pL("RpcHandler is disposed.",B.ato,null,null,null,null,null))
q=d.b
if(q!=null)p=e==null||e.a!==q
else p=!1
if(p)throw C.y(A.pL("Surface not found: "+q,B.kf,null,null,null,null,null))
s=null
try{s=A.Y6(d.d)}catch(g){h=C.a2(g)
if(h instanceof A.ig){r=h
throw C.y(A.pL(r.a,B.kf,null,null,null,null,null))}else throw g}n=s.a
m=t.bQ_(s.d,n,e)
q=m.f.c
p=d.a
if(!A.HG(q,p)){h=q
throw C.y(A.pL("Catalog '"+m.a+"' protocol version '"+h+"' does not match message protocol version '"+p+"'.",B.kf,null,null,null,null,null))}l=m.y.h(0,n)
if(l==null)throw C.y(A.pL("Function not found: "+n,B.kf,null,null,null,null,null))
t.aAU(l,n,f)
t.bnS(s.b,e,m,f)
h.a=h.b=null
q=t.bqH(e,m,p,f,new A.bKj(h))
k=A.a8D(q.a,q.b,q.x,q.w,q.r,q.as,q.at,q.Q,q.c,!0,q.ay,q.d,q.e,q.z,new A.bKo(m,e),q.y,q.f).TZ(m.a,A.WQ(m))
j=t.bPZ(s.b,k,new A.bKk(h),new A.bKl(h))
i=A.ehR(m,l,j)
q=J.Q(i)
if(q.gbA(i))throw C.y(A.pL("Invalid function arguments for '"+n+"': "+q.e3(i,new A.bKm(),x.N).a5(0,"; "),B.kf,null,null,null,null,null))
h.a=h.b=null
u=t.a2L(d.c,l,j,k,new A.bKn(h))
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$alR,v)},
aAU(d,e,f){var w=null,v=A.pL("Function '"+e+y.Y,B.kf,w,w,w,w,w)
throw C.y(v)},
bnS(d,e,f,g){var w,v,u,t,s,r,q=null,p=C.a([],x.iR),o=C.N(d).i("bp<2>")
o=C.I(new C.bp(d,o),o.i("M.E"))
w=C.a3(o).i("dZ<1>")
o=new C.dZ(o,w)
o=new C.b9(o,o.gD(0),w.i("b9<at.E>"))
w=w.i("at.E")
while(o.t()){v=o.d
p.push(new C.anq(0,v==null?w.a(v):v))}for(u=!1;p.length!==0;){t=p.pop()
o=t.a
if(o>1000){u=!0
continue}s=this.bDF(t.b,e,f,g)
for(w=J.Q(s),r=w.gD(s)-1,++o;r>=0;--r)p.push(new C.anq(o,w.h(s,r)))}if(u)throw C.y(A.pL(y.o,B.A1,q,q,q,q,q))},
bDF(d,e,f,g){var w,v,u,t,s,r
if(x.j.b(d))return d
w=x.f
if(!w.b(d))return D.kV
v=J.Q(d)
u=v.h(d,"@call")
if(typeof u=="string"){if(!D.b.R(u,"@")){t=this.bQ6(d,e,f)
s=t==null?null:t.y.h(0,u)
if(s!=null)this.aAU(s,u,g)}r=v.h(d,"args")
if(w.b(r))return J.kA(J.hJ(r))
return r!=null?[r]:D.kV}return J.kA(v.geL(d))},
bQ6(d,e,f){var w,v="catalogId",u=null,t=J.Q(d),s=t.h(d,v)
if(t.W(d,v)&&s!=null&&typeof s!="string")return u
if(typeof s=="string"){if(f.a===s)return f
t=e==null
w=t?u:e.c.h(0,s)
if(w==null){if(t)w=u
else{w=e.b
w=w==null?u:w.a}if(w===s)t=t?u:e.b
else t=u}else t=w
return t}return e!=null?e.b:f},
bPZ(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="An argument of the function call could not be resolved."
try{w=C.J(x.N,x.z)
for(p=new C.bx(d,C.N(d).i("bx<1,2>")).gT(0);p.t();){o=p.d
o.toString
v=o
J.bn(w,v.a,e.SX(v.b,0))
if(g.$0()!=null)break}n=g.$0()
u=n==null?f.$0():n
if(u!=null){t=u.a
p=J.bB(t)?j:t
o=g.$0()!=null?B.kf:B.A1
o=A.pL(p,o,u,k,k,k,k)
throw C.y(o)}return w}catch(m){p=C.a2(m)
if(p instanceof A.pK)throw m
else{s=p
l=g.$0()
r=l==null?A.eeV(s):l
q=r instanceof A.ig?r.a:J.a_(r)
p=J.bB(q)?j:q
o=A.e0n(r)?B.kf:B.A1
throw C.y(A.pL(p,o,r,k,k,k,k))}}},
a2L(d,e,f,g,h){return this.bDZ(d,e,f,g,h)},
bDZ(d,e,f,g,a0){var w=0,v=C.m(x.p6),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$a2L=C.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
r=e.a8U(f,g)
w=x._.b(r)?7:8
break
case 7:w=9
return C.b(r,$async$a2L)
case 9:r=a2
case 8:if(x.a.b(r)){l=r
r=l.gB(l)}q=a0.$0()
if(q!=null){p=q.a
l=J.bB(p)?y.X:p
l=A.pL(l,B.kf,q,null,null,null,null)
throw C.y(l)}l=r
u=new A.I0(d,l,null)
w=1
break
t=2
w=6
break
case 4:t=3
h=s.pop()
l=C.a2(h)
if(l instanceof A.pK)throw h
else{o=l
j=a0.$0()
n=j==null?A.eeV(o):j
m=n instanceof A.ig?n.a:J.a_(n)
l=J.bB(m)?y.X:m
i=A.e0n(n)?B.kf:B.A1
throw C.y(A.pL(l,i,n,null,null,null,null))}w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$a2L,v)},
bQ_(d,e,f){var w,v,u,t,s,r,q=null
if(d!=null){w=f==null?q:f.c.h(0,d)
v=w==null
u=v?q:w.y.h(0,e)
if(u!=null){w.toString
return w}for(t=this.a,s=t.$ti,t=new C.b9(t,t.gD(0),s.i("b9<b7.E>")),s=s.i("b7.E");t.t();){r=t.d
if(r==null)r=s.a(r)
if(r.a===d)return r}if(!v)return w
throw C.y(A.pL("Catalog not found: "+d,B.kf,q,q,q,q,q))}throw C.y(A.pL("No catalog available for function resolution.",B.kf,q,q,q,q,q))},
bqH(d,e,f,g,h){var w,v,u
if(d!=null){w=d.z
v=A.b8E(d.x)
return A.eiu(w,new A.bKg(d),"/",new A.bKh(e,d),!1,h,v)}w=A.eiy()
v=A.WQ(e)
u=A.b8E(f)
if(u==null)u=B.bS
return A.eiu(w,v,"/",new A.bKi(e),!1,h,u)},
a1g(d){return this.bsV(d)},
bsV(d){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$a1g=C.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=r.c
if(o==null){w=1
break}t=4
q=o.$1(d)
w=7
return C.b(x.B.b(q)?q:C.dq(q,x.H),$async$a1g)
case 7:t=2
w=6
break
case 4:t=3
n=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$a1g,v)},
c1h(d){var w,v,u=null,t=this.d,s=C.I(new C.bo(t,C.N(t).i("bo<1>")),x.N),r=s.length,q="Pending calls for surface '"+d+"' were cancelled.",p=0
for(;p<s.length;s.length===r||(0,C.K)(s),++p){w=s[p]
v=t.h(0,w)
if((v==null?u:v.b)===d)this.alS(w,new A.pK(B.t8,u,q,"CANCELLED",u,u,w))}},
fG(d){var w,v,u,t,s=this
if(s.r)return
s.r=!0
w=s.d
w=C.I(new C.bo(w,C.N(w).i("bo<1>")),x.N)
v=w.length
u=0
for(;u<w.length;w.length===v||(0,C.K)(w),++u){t=w[u]
s.alS(t,new A.pK(B.t8,null,"Call '"+t+"' was cancelled because the RpcHandler was disposed.","CANCELLED",null,null,t))}s.c=null},
m(){return this.fG(null)},
aLX(d,e,f,g){var w,v=this.d.H(0,d)
if(v==null)return
w=v.d
if(w!=null)w.V(0)
w=v.e
if(w!=null)w.$0()
w=v.c
if(e!=null)w.j4(e,f)
else w.cX(0,g)},
alS(d,e){return this.aLX(d,e,null,null)},
bRl(d,e){return this.aLX(d,null,null,e)}}
A.uy.prototype={}
A.E8.prototype={}
A.Tw.prototype={
gbJ(d){return this.b}}
A.cKe.prototype={
a6o(d,e){var w,v,u,t,s,r,q,p,o
if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(this.a6o(v.gC(v),e))
return w}if(!x.f.b(d))return d
w=x.N
v=x.X
u=J.cL(d,w,v)
t=C.J(w,v)
for(s=u.gc3(u),s=s.gT(s);s.t();){r=s.gC(s)
q=r.a
if(q!=="$ref")t.n(0,q,this.a6o(r.b,e))}p=u.h(0,"$ref")
if(typeof p!="string")return t
o=this.bCK(p,e)
if(o==null)return t
w=C.J(w,v)
w.n(0,"$ref","#/$defs/"+o)
w.v(0,t)
return w},
bCK(d,a0){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k="Unresolvable schema reference: '",j="CATALOG_ERROR",i=D.b.cc(d,"#"),h=i<0,g=h?d:D.b.Z(d,0,i),f=h?"":D.b.aw(d,i+1),e=m.bso(g,a0)
if(e==null)return l
if(f.length===0||f==="/")throw C.y(A.l2(k+d+"'",l,l,j,l,l))
h=e.b
w=h+f
v=m.e
u=v.h(0,w)
if(u!=null)return u
t=A.a5k(e.a,f)
s=x.f
if(!s.b(t)&&g.length===0&&h==="catalog"&&D.b.R(f,"/$defs/")){r=m.b
h=J.bB(r)
if(h)return l
q=new A.Tw(r,"commonTypes")
t=A.a5k(r,f)}else q=e
h=!s.b(t)
if(h&&B.dSr.k(0,f))return l
p=m.c
if(h&&q.b==="commonTypes"&&p!=null){q=new A.Tw(p,"fallbackCommonTypes")
t=A.a5k(p,f)}if(!s.b(t))throw C.y(A.l2(k+d+"'",l,l,j,l,l))
o=m.br5(w)
v.n(0,w,o)
h=m.d
h.n(0,o,l)
v=x.N
s=x.X
n=C.c8(J.cL(t,v,s),v,s)
n.H(0,"$id")
n.H(0,"$schema")
h.n(0,o,m.a6o(n,q))
return o},
bso(d,e){var w,v
if(d.length===0)return e
if(D.b.cU(d,"common_types.json")){w=this.b
v=J.bB(w)
return v?null:new A.Tw(w,"commonTypes")}if(D.b.cU(d,"catalog.json"))return new A.Tw(this.a,"catalog")
return null},
br5(d){var w,v,u=C.V("[^A-Za-z0-9]+",!0,!1,!1,!1),t=C.a4(d,u,"_")
u=this.d
if(!u.W(0,t))return t
for(w=2;;++w){v=t+w
if(!u.W(0,v))return v}}}
A.a1x.prototype={
q(d){var w=this
return"ValidationConfig(allowOrphanComponents: "+w.a+", allowDanglingReferences: "+w.b+", allowMissingRoot: "+w.c+", allowUnknownElements: "+w.d+", targetVersion: null, allowedMessages: null, rootId: "+C.n(w.r)+", maxDepth: null, maxExpandedNodes: null)"}}
A.Zv.prototype={
b_5(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e="invalid_value",d="' must be a valid UAX #31 identifier",a0="/component",a1="@catalogId",a2="catalogId",a3="metadata",a4="accessibility",a5=A.bBY(a6)
a5.toString
x.G.a(a5)
w=J.Q(a5)
v=w.h(a5,"id")
u=f.e
if(u&&typeof v=="string"&&!A.xL(v,!1))A.BZ("/id",e,"Component id '"+v+d)
t=w.h(a5,"component")
if(typeof t!="string")A.BZ(a0,"missing_field","Component '"+C.n(v)+"' does not name a component type.")
if(u&&!A.xL(t,!1))A.BZ(a0,e,"Component type '"+t+d)
if(u){if(w.W(a5,a1)){s=w.h(a5,a1)
if(typeof s!="string"||s.length===0)A.BZ("/@catalogId",e,"Component '"+C.n(v)+"' has an invalid '@catalogId'.")}if(!f.a.a8b(t).k(0,a2)&&w.W(a5,a2)&&typeof w.h(a5,a2)!="string")A.BZ("/catalogId",e,"Component '"+C.n(v)+"' has a non-string 'catalogId'.")}r=u?f.a.a8b(t):D.r
q=u&&f.a.ar_(t)
if(u){A.eMP(a5,r,v)
A.eMM(a5,r,v)}p=f.gbQd().h(0,t)
o=p==null
if(o&&!f.d.d)A.BZ(a0,e,"Catalog '"+f.a.a+"' declares no component named '"+t+"'.")
if(u&&!o&&!q&&w.W(a5,"@checks"))A.BZ("/@checks","extra_forbidden","Component '"+C.n(v)+"' ("+t+") does not support '@checks' in catalog '"+f.a.a+"'.")
n=o?D.r:A.eMR(p)
m=o||q
if(u){l=C.a(["id","component","@catalogId"],x.s)
if(!r.k(0,a2))l.push(a2)
l.push("@metadata")
if(!r.k(0,a3))l.push(a3)
l.push("@accessibility")
if(!r.k(0,a4))l.push(a4)
if(m)l.push("@checks")
if(m&&!r.k(0,"checks"))l.push("checks")
k=l}else k=B.cFK
l=C.J(x.N,x.X)
for(j=w.gc3(a5),j=j.gT(j);j.t();){i=j.gC(j)
h=i.a
if(!D.c.k(k,h))l.n(0,h,i.b)}if(u){j=w.h(a5,a1)
if(j==null){w=r.k(0,a2)?null:w.h(a5,a2)
g=w}else g=j}else g=null
f.TP(l,"",g,v,!0)
if(o){if(u)f.aQt(a5,r,v,!0,g)
return}w=f.a
A.elI(A.aI0(A.eMX(p,k,l),l,!0),"Component '"+C.n(v)+"' does not match the '"+t+"' schema in catalog '"+w.a+"'","")
f.bnX(l,n,p,v,t)
if(u){for(w=new C.oJ(A.avi(a5,J.r(A.edv(w),t)).a());w.t();){u=w.b
o=u.a
if(!A.xL(o,!1)){u=u.b
l=C.a4(u,"~","~0")
A.BZ("/"+C.a4(l,"/","~1"),e,"Component '"+C.n(v)+"' references invalid component id '"+o+"' at '"+u+"': component ids must be valid UAX #31 identifiers")}}f.aQt(a5,r,v,q,g)}},
bnX(d,e,f,g,h){var w,v,u,t,s=this,r="extra_forbidden",q=") has unknown property '"
if(!s.e)for(w=new C.iw(d,d.r,d.e),v=s.a.a;w.t();){u=w.d
if(B.dSg.k(0,u)&&!e.k(0,u)){t=C.a4(u,"~","~0")
A.BZ("/"+C.a4(t,"/","~1"),r,"Component '"+C.n(g)+"' ("+h+q+u+"' in catalog '"+v+"'.")}}if(s.d.d||e.gae(e)||J.E(J.r(f,"additionalProperties"),!0))return
for(w=new C.iw(d,d.r,d.e),v=s.a.a;w.t();){u=w.d
if(!e.k(0,u)){t=C.a4(u,"~","~0")
A.BZ("/"+C.a4(t,"/","~1"),r,"Component '"+C.n(g)+"' ("+h+q+u+"' in catalog '"+v+"'.")}}},
aQt(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m=C.a([B.asL],x.m_)
if(!e.k(0,"accessibility"))m.push(B.dDL)
m.push(B.asN)
if(!e.k(0,"metadata"))m.push(B.dFo)
if(g)m.push(B.asM)
if(g&&!e.k(0,"checks"))m.push(B.dE9)
for(w=m.length,v=J.df(d),u=0;u<m.length;m.length===w||(0,C.K)(m),++u){t=m[u]
s=t.a
r=null
q=t.b
r=q
p=s
if(!v.W(d,p))continue
o=v.h(d,p)
if(r==="accessibility"||r==="checks")this.TP(o,"/"+C.n(p),h,f,!0)
t=this.gbQe().h(0,r)
t.toString
n=C.n(p)
A.elI(A.aI0(t,o,!0),"Component '"+C.n(f)+"' has an invalid '"+n+"'","/"+n)
if(r==="metadata")A.eMU(o,p,f)}},
ciK(d,e,f,g){var w=A.bBY(e)
w.toString
return this.ag9(d,x.G.a(w),f,g,f!=null)},
b_6(d){var w,v,u=null,t="VALIDATION_FAILED",s=J.Q(d),r=s.h(d,"@call")
if(typeof r!="string")throw C.y(A.cT("A function call has no string '@call'.",u,t,B.aO,u,u,u))
this.a.y.h(0,r)
for(s=J.af(s.gcb(d));s.t();){w=s.gC(s)
v=B.aub.k(0,w)
if(v)continue
throw C.y(A.cT("Function call '"+r+"' has no field '"+C.n(w)+"'. Its fields are: "+B.aub.a5(0,", ")+".",u,t,B.aO,u,u,u))}},
ag9(d,e,f,g,h){var w,v,u,t,s=this,r=null,q="VALIDATION_FAILED",p=f==null?"":"In component '"+C.n(f)+"': ",o=s.gbQf().h(0,d)
if(o==null){if(s.d.d)return
w=p+"Unrecognized function '"+d+"': Catalog '"+s.a.a+"' declares no function named '"+d+"'."
v=C.a([],x.w)
if(g!=null&&D.b.gbA(g))v.push(A.NO("unrecognized_function",w,g,r))
throw C.y(A.cT(w,r,q,v,r,g,r))}v=!1
if(s.e)if(h){if(s.a.y.h(0,d)==null)v=r
else v=B.WL
v=v===B.WK}if(v){w=p+("Function '"+d+y.P)
v=C.a([],x.w)
if(g!=null&&D.b.gbA(g))v.push(A.NO("invalid_function_call",w,g,r))
throw C.y(A.cT(w,r,q,v,r,g,r))}u=A.aI0(o,e,!0)
v=J.Q(u)
if(v.gbA(u)){t=A.elH(u,g!=null&&g.length!==0?g+"/args":"/args")
throw C.y(A.cT(p+"Call to '"+d+"' does not match the argument schema in catalog '"+s.a.a+"': "+v.e3(u,new A.bBV(),x.N).a5(0,"; "),r,q,t,r,g,r))}},
ciL(d){return},
bnC(d,e,f){var w,v=null,u="VALIDATION_FAILED",t="' must be a valid UAX #31 identifier",s=J.Q(e)
if(s.gD(e)>1000)throw C.y(A.cT("Function call '"+d+y.W,v,u,B.aO,v,f,v))
if(!this.e)return
if(!A.xL(d,!0))throw C.y(A.cT("Function name '"+d+t,v,u,B.aO,v,f,v))
for(s=J.af(s.gcb(e));s.t();){w=s.gC(s)
if(!A.xL(w,!0))throw C.y(A.cT("Function argument '"+w+"' in function '"+d+t,v,u,B.aO,v,f+"/args/"+A.aFy(w),v))}},
TP(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null
if(x.j.b(d)){for(w=J.Q(d),v=e+"/",u=0;u<w.gD(d);++u)j.TP(w.h(d,u),v+u,f,g,h)
return}w=x.f
if(!w.b(d))return
v=x.N
t=x.X
s=J.cL(d,v,t)
r=j.e
if(r)for(q=J.af(s.gcb(s));q.t();){p=q.gC(q)
o=$.eDw()
if(o.b.test(p)&&!B.I2.k(0,p))throw C.y(A.cT(y.J+p+y.R+B.I2.a5(0,", ")+y.C+p+"').",i,"INVALID_RESERVED_KEY",B.aO,i,e+"/"+A.aFy(p),i))}if(e.length===0)n=i
else n=s.h(0,r?"@call":"call")
if(typeof n=="string"&&n.length!==0){m=s.h(0,"args")
A:{if(m==null){w=B.mJ
break A}if(w.b(m)){w=J.cL(m,v,t)
break A}w=C.ay(A.cT("Call to '"+n+"' passes 'args' that is not an object (got "+J.bc(m).q(0)+").",i,"VALIDATION_FAILED",B.aO,i,e+"/args",i))}l=s.h(0,"catalogId")
k=!r||A.ewY(l,j.a.a,f==null)
j.bnC(n,w,e)
for(v=w.gc3(w),v=v.gT(v),t=e+"/args/";v.t();){q=v.gC(v)
p=q.b
q=q.a
q=C.a4(q,"~","~0")
j.TP(p,t+C.a4(q,"/","~1"),f,g,h)}if(r){if(k&&!D.b.R(n,"@"))j.ag9(n,w,g,e,h)}else j.ag9(n,w,g,e,h)
return}for(w=s.gc3(s),w=w.gT(w),v=e+"/";w.t();){t=w.gC(w)
r=t.b
t=t.a
t=C.a4(t,"~","~0")
j.TP(r,v+C.a4(t,"/","~1"),f,g,h)}},
gbQd(){var w,v,u,t,s,r,q=this,p=q.r
if(p==null){p=x.G
w=C.J(x.N,p)
for(v=q.a.gchh(),v=v.gc3(v),v=v.gT(v),u=q.c,t=q.f;v.t();){s=v.gC(v)
r=s.a
s=A.aFx(A.e3J(s.b,q.galv(),u,t))
s.toString
w.n(0,r,p.a(s))}q.r=w
p=w}return p},
gbQf(){var w,v,u,t,s,r,q,p=this,o=p.w
if(o==null){o=x.G
w=C.J(x.N,o)
for(v=p.a.y,v=v.gc3(v),v=v.gT(v),u=p.c,t=p.f,s=p.e;v.t();){r=v.gC(v)
q=r.a
r=r.b.c
r=s?r:A.eMQ(r)
r=A.aFx(A.e3J(r,p.galv(),u,t))
r.toString
w.n(0,q,o.a(r))}p.w=w
o=w}return o},
gbQe(){var w,v,u,t,s,r,q=this,p=q.x
if(p==null){p=x.G
w=C.J(x.N,p)
for(v=B.amj.gc3(B.amj),v=v.gT(v),u=q.c,t=q.f;v.t();){s=v.gC(v)
r=s.a
s=A.aFx(A.e3J(s.b,q.galv(),u,t))
s.toString
w.n(0,r,p.a(s))}q.x=w
p=w}return p},
galv(){var w,v=this,u=v.y
if(u===$){w=new A.bBZ(v).$0()
v.y!==$&&C.aW()
v.y=w
u=w}return u}}
A.a65.prototype={
J(){return new A.aM3()}}
A.aM3.prototype={
gbcW(){var w=this.e
w===$&&C.e()
return w},
awP(){var w=this,v=A.eMo(w.a.c,x.bL)
w.d=v
w.e=A.e13(v.c,new A.c2I(w),x.a7)},
a2(){this.a7()
this.awP()},
aI(d){var w,v=this
v.aT(d)
if(d.c!==v.a.c){v.awQ()
w=v.d
w===$&&C.e()
w.m()
v.awP()}},
m(){this.awQ()
var w=this.d
w===$&&C.e()
w.m()
this.a_()},
A(d){var w,v,u=null,t=this.d
t===$&&C.e()
w=t.c.cw()
t=this.a.c
v=w==null?new A.aZx(t,u):A.e8M(w,u,u)
return new A.agc(t,new A.a9J(u,new C.hR(v,new A.JR(t)),u),u)},
awQ(){return this.gbcW().$0()}}
A.aZx.prototype={
A(d){A.ejm(d)
A.fcv(d,null,new A.awl(this.c.y,null))
return D.ba}}
A.b3P.prototype={}
A.aks.prototype={
J(){return new A.aRH(B.cAH,B.ada,B.cAJ)}}
A.aRH.prototype={
aHj(){var w,v,u,t,s=C.a([],x.u)
for(w=this.a.f,v=w.length,u=x.G,t=0;t<w.length;w.length===v||(0,C.K)(w),++t)s.push(A.e13(w[t].r,new A.cih(this),u))
this.d=s},
aHk(){var w,v,u
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,C.K)(w),++u)w[u].$0()},
a2(){this.a7()
this.aHj()},
aI(d){var w=this
w.aT(d)
if(!C.fF(d.f,w.a.f)){w.aHk()
w.aHj()}},
m(){this.aHk()
this.a_()},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=n.a.c,l=C.a([],x.jO),k=C.a([],x.p)
for(w=n.a.f,v=w.length,u=x.mi,t=x.nB,s=0;s<w.length;w.length===v||(0,C.K)(w),++s){r=w[s]
q=d.y
if(q==null)q=null
else{p=C.eI(t)
q=q.a
q=q==null?null:q.nb(0,0,p,p.gG(0))}if(q==null)q=null
else{q=q.e
q.toString}u.a(q)
if(q==null)C.ay(C.p4("buildChildOrNull was called outside a component builder.\nCall it with the context a ComponentWidgetBuilder receives, or a context below it in the widgets the builder returns."))
q=q.f.$2(d,r)
if(q instanceof C.h){l.push(r)
k.push(q)}}n.e=l
w=x.bl
o=C.I(new C.ab(l,A.ewG(),w),w.i("at.E"))
n.f=o
return C.d9(new A.cii(n,m===D.a9,l,o,D.c.aO(o,new A.cij()),k))}}
A.b44.prototype={}
A.WX.prototype={
dP(d){return!1}}
A.acm.prototype={}
A.k5.prototype={}
A.awl.prototype={
u(d,e){if(e==null)return!1
return e instanceof A.awl&&e.a===this.a&&e.b==this.b},
gG(d){return C.aU(this.a,this.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){return"A2uiPendingInfo(componentId: "+this.a+", parentComponentType: "+C.n(this.b)+")"}}
A.a9J.prototype={
dP(d){return!1}}
A.Qs.prototype={
J(){return new A.aV3(C.a([],x.u))}}
A.aV3.prototype={
gbXw(){var w=this.d
w===$&&C.e()
return w},
aIv(){var w=this
w.d=A.e13(w.a.c.r,new A.cwn(w),x.G)
w.aO3()},
aO3(){var w,v,u,t,s,r,q,p,o,n,m=this
m.ank()
w=m.a.c
v=w.y
if(v==null)return
u=w.r.cw()
t=A.etY(m.a.c,u,null)
w=x.f
if(!w.b(t))return
for(s=J.af(J.hJ(t)),r=m.e,q=v.c,p=x.X;s.t();){o=s.gC(s)
n=o instanceof A.m0?o.a:o
if(w.b(n))r.push(A.e13(q.a4Q(n,0),new A.cwm(m),p))}},
ank(){var w,v,u
for(w=this.e,v=w.length,u=0;u<w.length;w.length===v||(0,C.K)(w),++u)w[u].$0()
D.c.a9(w)},
a2(){this.a7()
this.aIv()},
aI(d){var w=this
w.aT(d)
if(d.c!==w.a.c){w.ank()
w.aPm()
w.aIv()}},
m(){this.ank()
this.aPm()
this.a_()},
A(d){var w=this.a,v=w.c
if(v.f!==B.o2){A.ev5(d,v,w.d)
return D.ba}return A.eXP(d,v)},
aPm(){return this.gbXw().$0()}}
A.aj9.prototype={
J(){return new A.aOF()}}
A.aOF.prototype={
m(){var w=this.d
if(w!=null)w.$0()
this.a_()},
A(d){var w,v,u=this,t={},s=u.d
if(s!=null)s.$0()
w=u.a.c
v=C.ep()
t.a=!0
u.d=A.ej5(new A.c8W(t,u,v,w,d),null).$0()
return v.bs()}}
A.b3W.prototype={}
A.b4i.prototype={}
A.RD.prototype={
Nr(){if(this.c==null)return
var w=$.eG
if(w.p4$===D.lF)w.p1$.push(new A.bQa(this))
else this.l(new A.bQb())}}
A.agc.prototype={
dP(d){return this.f!==d.f}}
A.pY.prototype={
u(d,e){if(e==null)return!1
return e instanceof A.pY&&this.ac(0,e)===0},
gG(d){var w=this.gaLb()
return C.aU(w.a,w.b,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){var w=this.gaLb(),v=w.a,u=(v.a?v.nd(0):v).q(0),t=w.b
if(t<=0)u+=D.b.aY("0",-t)
else{v=u.length
if(v<=t)u="0."+D.b.aY("0",t-v)+u
else{v-=t
u=D.b.Z(u,0,v)+"."+D.b.aw(u,v)}}return this.a.a?"-"+u:u},
aJ(){return this.q(0)},
ac(d,e){var w=A.e7g(this,e)
return w.a.a.ac(0,w.b.a)},
ak(d,e){var w=A.e7g(this,e),v=w.a
return new A.pY(v.a.ak(0,w.b.a),v.b)},
an(d,e){return this.ak(0,new A.pY(e.a.nd(0),e.b))},
aY(d,e){return new A.pY(this.a.aY(0,e.gcje()),D.m.ak(this.b,e.gcjk()))},
G_(d){var w,v=this.a
if(v.gEc(0)<=53){w=this.b
if(w>=0&&w<=22)return v.G_(0)/B.a78[w]
if(w<0&&w>=-22)return v.G_(0)*B.a78[-w]}return C.dZl((v.gcaD()?D.m.q(v.ab(0)):v.q(0))+"e"+-this.b)},
gaLb(){var w,v=this,u=v.d
if(u===$){w=new A.bic(v).$0()
v.d!==$&&C.aW()
v.d=w
u=w}return u},
$ifn:1}
A.ag7.prototype={
P(){return"SubdomainType."+this.b}}
A.P1.prototype={
P(){return"EstadoOrbeVozEstudos."+this.b}}
A.aKO.prototype={
A(d){return new A.ag3(this.c,this.d,this.e,16,AF.fQ,null,null,null)}}
A.aEX.prototype={
A(d){var w,v,u,t,s,r=null
switch(this.c.a){case 0:w=B.Sc
break
case 1:w=B.Hn
break
case 2:w=B.Sd
break
case 3:w=B.Ho
break
default:w=r}v=C.J(x.jc,x.N)
for(u=B.amI.gc3(B.amI),u=u.gT(u);u.t();){t=u.gC(u)
switch(t.a.a){case 0:s=B.Sc
break
case 1:s=B.Hn
break
case 2:s=B.Sd
break
case 3:s=B.Ho
break
default:s=r}v.n(0,s,t.b)}return new A.ahF(w,r,this.e,B.cI0,1,v,r)}}
A.tc.prototype={
aJ(){var w,v,u,t,s,r,q=this,p=C.a([],x.ic)
for(w=q.c,v=w.length,u=x.N,t=x.K,s=0;s<w.length;w.length===v||(0,C.K)(w),++s){r=w[s]
p.push(C.a7(["quem",r.a,"texto",r.b,"em",r.c],u,t))}return C.a7(["id",q.a,"titulo",q.b,"atualizadaEm",q.d,"falas",p],u,x.z)},
gaq(){return this.b}}
A.M_.prototype={
J(){var w,v,u=$.aA(),t=x.oW,s=C.a([],t)
t=C.a([],t)
w=C.a([],x.kC)
v=Date.now()
return new A.aqC(E.Av,new C.dz(300,u),s,t,w,""+v,new C.cq(D.b_,u),D.c.gN(B.a8s))},
ciP(){return A.fci().$0()},
ccp(){return A.fab().$0()},
apj(d,e,f,g,h,i){return F.exw().$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token(d,e,f,g,h,i)},
aoo(d,e){return A.exx().$2(d,e)}}
A.aqC.prototype={
gib(){var w=this.d
if(w===$){w=this.a.e
w=this.d=w===B.H4?D.fY:w}return w},
gHg(){var w=this.e
return w===E.l4||w===E.j5||w===E.oe},
a2(){var w=this
w.a7()
$.aO.dM$.push(w)
w.a04()
$.aO.p1$.push(new A.dBC(w))},
pR(d){var w=this
if(d===D.BC||d===D.x1||d===D.oz){w.yy()
w.a1B()}else if(d===D.fH&&w.gib()===B.j_)w.tC()},
m(){var w,v,u=this
u.dy=!0
$.aO.kF(u)
w=u.p2
if(w!=null)w.V(0)
w=u.at
if(w!=null)w.V(0)
w=u.cy
if(w!=null)w.V(0)
w=u.dx
if(w!=null)w.lz()
w=u.go
if(w!=null)w.m()
w=u.db
v=$.aA()
w.a4$=v
w.X$=0
w=u.ax
w.a4$=v
w.X$=0
u.a_()},
a4m(d){var w,v=this
v.l(new A.dBh(v,d,Date.now()))
w=v.cy
if(w!=null)w.V(0)
v.cy=C.cD(B.b5b,v.gbMK())},
a04(){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$a04=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(C.bi(),$async$a04)
case 7:q=e
p=C.bh(J.r(q.a,"professor_conversas_v1"))
if(p==null||p.length===0){w=1
break}o=D.R.bw(0,p,null)
if(!x.j.b(o)){w=1
break}n=C.a([],x.kC)
for(i=J.af(o);i.t();){m=i.gC(i)
l=A.eHq(m)
if(l!=null)J.b6(n,l)}J.vY(n,new A.dAF())
if(r.c!=null)r.l(new A.dAG(r,n))
t=2
w=6
break
case 4:t=3
g=s.pop()
k=C.a2(g)
j=C.ak(g)
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$a04,v)},
Sc(){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Sc=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:i=r.ch
if(i.length===0){w=1
break}n=C.eU(new C.X(i,new A.dBc(),C.a3(i).i("X<1>")))
m=D.b.p((n==null?D.c.gN(i):n).b)
l=r.cx
k=m.length>60?D.b.Z(m,0,60):m
i=C.I(i,x.at)
i=C.a([new A.tc(l,k,i,Date.now())],x.kC)
l=r.CW
D.c.v(i,new C.X(l,new A.dBd(r),C.a3(l).i("X<1>")))
r.CW=C.bV(i,0,C.cv(100,"count",x.S),x.dB).bx(0)
if(r.c!=null)r.l(new A.dBe())
t=4
w=7
return C.b(C.bi(),$async$Sc)
case 7:q=e
i=r.CW
l=C.a3(i).i("ab<1,U<c,@>>")
i=C.I(new C.ab(i,new A.dBf(),l),l.i("at.E"))
w=8
return C.b(q.aN("String","professor_conversas_v1",D.R.bo(i,null)),$async$Sc)
case 8:t=2
w=6
break
case 4:t=3
h=s.pop()
p=C.a2(h)
o=C.ak(h)
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$Sc,v)},
bIp(){this.yy()
this.l(new A.dBb(this))},
bdL(d){this.yy()
this.l(new A.dA4(this,d))},
Qc(d){return this.btU(d)},
btU(d){var w=0,v=C.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Qc=C.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.l(new A.dAO(s,d))
u=3
w=6
return C.b(C.bi(),$async$Qc)
case 6:r=f
o=s.CW
n=C.a3(o).i("ab<1,U<c,@>>")
o=C.I(new C.ab(o,new A.dAP(),n),n.i("at.E"))
w=7
return C.b(r.aN("String","professor_conversas_v1",D.R.bo(o,null)),$async$Qc)
case 7:u=1
w=5
break
case 3:u=2
l=t.pop()
q=C.a2(l)
p=C.ak(l)
w=5
break
case 2:w=1
break
case 5:return C.k(null,v)
case 1:return C.j(t.at(-1),v)}})
return C.l($async$Qc,v)},
aIh(d){var w,v,u=null,t=x.p,s=C.a([B.bbv],t)
if(d!=null)s.push(C.be(u,u,u,u,B.bvv,u,u,d,u,u,u,"Fechar conversas",u))
s=C.G(s,D.i,u,D.d,D.e,0,u)
w=Q.de(B.bw2,B.fcA,Z.ayK,new A.dB9(this,d),C.c1(D.o,u,u,u,u,u,u,Av.kh,u,u,new C.bj(C.q(12),D.A),u,u,u))
v=this.CW.length
return C.v(u,C.cp(!0,C.w(C.a([new C.B(Ay.a1l,s,u),new C.B(D.e5,w,u),B.dkR,C.a1(v===0?B.dlA:C.jR(!0,u,u,new A.dBa(this,d),v,u,u,u,D.f5,u,u,D.C),1)],t),D.as,u,D.d,D.e,0,D.j),D.W,!0),D.h,u,u,B.aL6,u,u,B.fks,u,u,u,u,288)},
bHn(){return this.aIh(null)},
bew(){var w=this.c
w.toString
AZ.HM(D.D.j(0.5),!0,"Fechar conversas",w,new A.dA9(this),new A.dAa(),D.cR,x.H)},
gbI9(){var w,v,u,t,s,r,q,p,o,n
try{q=$.b3().b
q===$&&C.e()
q=q.gaP().e.a
w=q==null?null:q.r
q=w
p=q==null?null:q.c
v=p==null?D.bJ:p
q=J.r(v,"full_name")
if(q==null)q=J.r(v,"name")
u=D.b.p(C.n(q==null?"":q))
if(J.am(u)!==0){q=D.c.gN(J.NN(u," "))
return q}q=w
o=q==null?null:q.z
t=o==null?"":o
if(J.lN(t,"@")){q=D.c.gN(J.NN(t,"@"))
return q}}catch(n){s=C.a2(n)
r=C.ak(n)}return"aluno"},
bDd(d){var w=this,v=w.at
if(v!=null)v.V(0)
w.ax.sB(0,D.m.K(d,30,300))
w.at=C.nT(D.ff,new A.dAW(w))},
a11(d){return this.bry(d)},
aCv(){return this.a11(!1)},
bry(d){var w=0,v=C.m(x.H),u,t=this
var $async$a11=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:if(t.z){w=1
break}t.z=!0
t.yy()
t.l(new A.dAJ(t))
t.a.c.$0()
case 1:return C.k(u,v)}})
return C.l($async$a11,v)},
bgK(){var w,v=this,u=v.dx
if(u==null)return
H.q2()
w=!v.y
v.l(new A.dAj(v,w))
u.Vf(w)},
Cm(){var w=0,v=C.m(x.H),u,t=this,s,r,q,p,o,n,m
var $async$Cm=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:w=3
return C.b(AW.bmy(C.a(["jpg","jpeg","png","webp","pdf"],x.s),D.Ok),$async$Cm)
case 3:n=e
if(n==null||t.c==null){w=1
break}t.l(new A.dAL(t,n))
w=4
return C.b(C.hh(Af.dh,null,x.H),$async$Cm)
case 4:if(t.c==null){w=1
break}t.l(new A.dAM(t))
s=n.gaUu()
r=(s==null?null:s.toLowerCase())==="pdf"
s=n.a
q=r?'Selecionei o PDF "'+s+'", mas o conte\xfado dele n\xe3o foi enviado nesta conversa. Pergunte qual tema ou p\xe1gina eu quero estudar.':'Enviei a imagem "'+s+'". Diga o que viu e explique o conte\xfado jur\xeddico dela.'
w=!t.gHg()?5:7
break
case 5:t.a4m(new F.l7("aluno","\ud83d\udcce "+s,0))
w=8
return C.b(t.aKi(D.fY,q),$async$Cm)
case 8:w=6
break
case 7:w=!r?9:10
break
case 9:p=n.gaUu()
switch(p==null?null:p.toLowerCase()){case"png":p="image/png"
break
case"webp":p="image/webp"
break
default:p="image/jpeg"
break}o=t.dx
w=o!=null?11:12
break
case 11:m=o
w=13
return C.b(n.n1(),$async$Cm)
case 13:m.aUj(e,p)
case 12:case 10:t.a4m(new F.l7("aluno","\ud83d\udcce "+s,0))
s=t.dx
if(s!=null)s.aUk(q)
case 6:case 1:return C.k(u,v)}})
return C.l($async$Cm,v)},
tC(){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$tC=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.gib()!==B.j_||r.id){w=1
break}t=4
w=7
return C.b(Y.dVZ(),$async$tC)
case 7:q=e
if(J.bB(q))throw C.y(B.dzh)
p=J.a5W(q,new A.dAb(),new A.dAc(q))
o=Y.ehK(p,D.dML,!1)
r.go=o
l=o
w=8
return C.b(l.CI(l.a.CW),$async$tC)
case 8:t=10
w=13
return C.b(o.b1_(),$async$tC)
case 13:r.k4=e
t=4
w=12
break
case 10:t=9
j=s.pop()
r.k4=1
w=12
break
case 9:w=4
break
case 12:r.k2=!0
if(r.c==null){w=1
break}r.l(new A.dAd(r))
t=2
w=6
break
case 4:t=3
i=s.pop()
l=C.a2(i)
if(l instanceof C.WG){n=l
if(r.c==null){w=1
break}r.l(new A.dAe(r,n))}else{m=l
if(r.c==null){w=1
break}r.l(new A.dAf(r,m))}w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$tC,v)},
a1B(){var w,v=this,u=v.p2
if(u!=null)u.V(0)
v.p2=null
w=v.go
v.go=null
v.k1=v.id=!1
if(w!=null)w.m()},
a4n(d){var w=this,v=d===B.H4?D.fY:d
w.yy()
w.l(new A.dBx(w,v))
if(v===B.j_)w.tC()
else{w.a1B()
w.l(new A.dBy(w))
if(v===D.fY)w.Jp(D.fY)}},
yy(){var w,v,u=this,t=u.at
if(t!=null)t.V(0)
t=u.y=!1
w=u.p2
if(w!=null)w.V(0)
u.p2=null
v=u.dx
u.dx=null
if(v!=null)v.lz()
if(u.c!=null?!u.dy:t)u.l(new A.dAK(u))},
a49(){var w=0,v=C.m(x.y),u,t=this,s
var $async$a49=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:w=3
return C.b(t.a.ciP(),$async$a49)
case 3:s=e
if(t.c==null){u=!1
w=1
break}if(!s.a){t.l(new A.dBg(t))
u=!1
w=1
break}if(s.b===!1){t.bea()
u=!1
w=1
break}u=!0
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$a49,v)},
tE(d,e,f){return this.bD7(d,e,f)},
Jp(d){return this.tE(d,null,null)},
aKi(d,e){return this.tE(d,e,null)},
bNP(d,e){return this.tE(d,null,e)},
bD7(a2,a3,a4){var w=0,v=C.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$tE=C.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a0={}
if(q.dx!=null||q.x){w=1
break}w=3
return C.b(q.a49(),$async$tE)
case 3:if(!a6){w=1
break}if(q.c==null){w=1
break}a0.a=q.fr
a0.b=q.fx
a0.c=q.fy
if(a4!=null){a0.a=a4.a
a0.b=a4.b
a0.c=a4.c
q.l(new A.dAZ(a0,q))}if(a2===B.rX){i=a0.c
i=i==null||i.length===0}else i=!1
w=i?4:5
break
case 4:w=6
return C.b(q.a.aoo(a0.a,a0.b),$async$tE)
case 6:h=a6
a0.c=h
if(q.c==null){w=1
break}if(h.length!==0)q.l(new A.dB_(a0,q))
case 5:q.l(new A.dB0(q))
C.wp()
t=8
i=a2===B.j_
w=i&&!q.id?11:12
break
case 11:w=13
return C.b(q.tC(),$async$tE)
case 13:if(!q.id){o=q.r
o=F.bFf(o==null?"C\xe2mera indispon\xedvel.":o)
throw C.y(o)}case 12:w=14
return C.b(q.a.ccp(),$async$tE)
case 14:p=a6
o=null
switch(a2.a){case 1:o=null
break
case 2:o=a3!=null?'Pergunta do aluno: "'+a3+'". Responda direto, com exemplo curto e impacto em prova ou pr\xe1tica.':"Comece agora falando: 'Ol\xe1, "+q.gbI9()+"! Estou ouvindo voc\xea. O que voc\xea quer estudar agora?'"
break
case 3:g=a0.b
f=a0.a
e=a0.c
if(e==null||e.length===0)e="Artigo selecionado pelo aluno"
o="Explique o Artigo "+g+" da "+f.b+" ("+f.c+'). Texto: "'+e+'". Comece pelo sentido simples, d\xea um exemplo e diga como cai em prova.'
break
case 0:o=null
break}n=o
m=q.a.apj(n,new A.dB1(q),new A.dB2(q),new A.dB3(q),!i,p)
q.dx=m
w=15
return C.b(m.Am(),$async$tE)
case 15:if(q.c==null||q.dx==null){r=[1]
w=9
break}q.bDd(p.e)
q.l(new A.dB4(q))
if(i)q.bDc()
r.push(10)
w=9
break
case 8:t=7
a1=s.pop()
l=C.a2(a1)
if(q.c==null){r=[1]
w=9
break}k=l instanceof F.tC?l.a:"Falha ao iniciar."
q.l(new A.dB5(q,k,a2))
j=q.dx
q.dx=null
o=j
if(o!=null)o.lz()
r.push(10)
w=9
break
case 7:r=[2]
case 9:t=2
if(q.c!=null)q.l(new A.dB6(q))
w=r.pop()
break
case 10:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$tE,v)},
bDc(){var w=this,v=w.p2
if(v!=null)v.V(0)
C.cD(D.Dm,w.gbth())
w.p2=C.nT(D.y8,new A.dAV(w))},
Cn(){var w=0,v=C.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$Cn=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=q.go
l=q.dx
k=!0
if(m!=null)if(l!=null)if(!q.y){k=q.e
k=!(k===E.l4||k===E.j5)||!q.id||q.p3||m.a.b}if(k){w=1
break}q.p3=!0
t=4
w=7
return C.b(m.uW(),$async$Cn)
case 7:p=e
w=8
return C.b(p.n1(),$async$Cn)
case 8:o=e
l.c6X(o)
r.push(6)
w=5
break
case 4:t=3
j=s.pop()
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
q.p3=!1
w=r.pop()
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$Cn,v)},
akV(d){var w,v=this,u=D.b.p(d)
if(u.length===0)return
if(!v.gHg()){v.db.cn(0,D.bO)
if(v.gib()===B.rX)v.Jp(B.rX)
else if(v.gib()===B.j_)v.Jp(B.j_)
else v.aKi(D.fY,u)
return}w=v.dx
if(w!=null)w.aUk(u)
H.q2()
v.a4m(new F.l7("aluno",u,0))
v.db.cn(0,D.bO)},
GX(){var w=0,v=C.m(x.H),u,t=this,s,r
var $async$GX=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return C.b(C.dL(D.K,null,new A.dAg(t),null,r,!0,!0,!0,null,null,null,!1,!1,x.lP),$async$GX)
case 3:s=e
if(s==null||t.c==null){w=1
break}t.yy()
t.a1B()
t.l(new A.dAh(t,s))
t.bNP(B.rX,s)
case 1:return C.k(u,v)}})
return C.l($async$GX,v)},
bea(){var w=null,v=this.c
v.toString
C.dL(D.K,w,new A.dA7(this),w,v,!0,!0,!1,w,w,w,!1,!1,x.H)},
axk(){var w=null,v=this.c
v.toString
C.dL(D.K,w,new A.dAi(this),w,v,!0,!0,!0,w,w,w,!1,!1,x.H)},
A(d){var w=this,v=null,u=w.gib()===B.H4?Ac.xJ:D.D
return C.qa(D.ii,C.bE(v,u,w.gib()===B.H4?w.bVs(d):w.bVu(d),v,v,v),v,v,new A.dBB(w),v,v,v,v,v)},
bVs(d){var w,v,u=this,t=null,s=x.l,r=C.ad(d,D.bz,s).w,q=C.ad(d,D.bz,s).w,p=C.cO(0,C.e1(y.G,D.v,t,1080,D.f.j(0.75),D.Kw,new A.dBm(),!1,D.b5,D.b3,!1,t,t,A1.WO,t,t),t,0,0,0),o=x.V,n=C.bb(t,C.aQ(C.v(t,t,D.h,t,t,new C.t(t,t,t,t,C.a([new C.bv(40,D.am,D.o.j(0.15),D.G,90)],o),t,D.ag),t,320,t,t,t,t,t,320),t,t,t),t,t,0,0,40,t),m=D.D.j(0.5),l=x.p
m=C.aQ(new C.b8(T.n6,C.G(C.a([u.bNL(new A.dBn(u,d),D.f.j(0.15),m,D.cQ,"Voltar para a p\xe1gina anterior"),C.a1(C.w(C.a([C.G(C.a([B.eo4,D.aW,C.v(t,t,D.h,t,t,D.i8,t,6,t,t,t,t,t,6)],l),D.i,t,D.ap,D.e,0,t),D.aN,C.d("Escolha como deseja aprender",t,t,t,t,t,C.ae(t,t,D.f.j(0.7),t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],l),D.i,t,D.d,D.e,0,D.j),1),B.dUK],l),D.i,t,D.d,D.e,0,t),t),t,t,t)
s=Math.max(0,C.ad(d,D.Y,s).w.a.b*0.08)
w=D.o.j(0.15)
v=C.q(12)
v=u.aAj(new A.dBo(u),"Toque na tela para focar. Depois toque no bot\xe3o abaixo para o professor explicar ao vivo.",B.ED,"Usar C\xe2mera ao Vivo","Aponte para o livro, slide ou caderno",C.v(t,B.bzn,D.h,t,t,new C.t(w,t,C.ai(D.o.j(0.3),1),v,t,t,D.l),t,44,t,t,t,t,t,44),!0)
w=C.ai(D.o.j(0.8),2)
o=C.a([new C.bv(0,D.am,D.o.j(0.2),D.G,12)],o)
return new C.aL(D.Q,t,D.X,D.u,C.a([p,B.dyI,n,C.cp(!1,C.w(C.a([new C.B(new C.P(16,r.r.b+14,16,8),m,t),C.a1(C.dp(C.aQ(new C.b8(D.oF,C.w(C.a([new C.aa(t,s,t,t),v,D.z,u.aAj(new A.dBp(u),"Converse livremente com o professor por voz ou texto sobre qualquer tema jur\xeddico.",D.fU,"Conversar com Professor","Modo Livre (Dialogar)",C.v(t,C.a85(C.e1("assets/images/professor/lady-justice-avatar.webp",D.v,t,240,t,t,new A.dBq(),!1,D.b5,D.b3,!1,t,t,t,t,t),t),D.h,t,t,new C.t(D.D,t,w,t,o,t,D.ag),t,48,t,t,B6.a1Q,t,t,48),!1),new C.B(new C.P(0,8,0,q.r.d+20),C.n8(B.bvV,t,B.enK,new A.dBr(u),C.hE(t,t,t,t,t,t,t,t,t,t,t,D.f.j(0.6),t,t,t,t,t,t,t,t,t,t,t,t,t,t)),t)],l),D.i,t,D.ap,D.e,0,D.j),t),t,t,t),t,D.E,t,D.ac,t,t,!1,D.C),1)],l),D.i,t,D.d,D.e,0,D.j),D.W,!1)],l),t)},
aAj(d,e,f,g,h,i,j){var w=null,v=C.d(h,w,w,w,w,w,B.e8U,D.I,w,w),u=C.d(e,w,w,w,w,w,C.ae(w,w,D.f.j(0.75),w,w,w,w,w,w,w,w,11.5,w,w,w,w,1.35,!0,w,w,w,w,w,w,w,w),D.I,w,w),t=D.o.j(0.2),s=C.q(999),r=C.ai(D.o.j(0.4),1),q=x.p,p=new C.B(D.ac,C.w(C.a([i,D.Z,v,D.aa,new C.b8(B.aJA,u,w),D.z,C.v(w,C.G(C.a([C.an(f,D.o,w,w,w,12),D.aW,C.d(g,w,w,w,w,w,A6.B_,w,w,w),D.bC,B.buo],q),D.i,w,D.d,D.F,0,w),D.h,w,w,new C.t(t,w,r,s,w,w,D.l),w,w,w,w,B.b6B,w,w,w)],q),D.i,w,D.d,D.e,0,D.j),w)
q=D.D.j(0.6)
s=C.q(16)
r=C.q(16)
if(j)v=C.cH(p,w,w,new A.aim(D.f.j(0.35),16,2,w),D.aA)
else{v=C.q(16)
v=C.v(w,p,D.h,w,w,new C.t(w,w,C.ai(D.f.j(0.2),1),v,w,w,D.l),w,w,w,w,w,w,w,w)}return C.b4(!1,D.H,!0,s,C.aG(!1,r,!0,v,w,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,q,0,w,w,w,w,w,D.T)},
Sx(d,e,f,g,h,i,j,k){var w=null,v=g==null?D.f.j(0.15):g,u=e==null?D.K:e
return C.b5(w,!0,w,C.b4(!1,D.H,!0,w,C.aG(!1,w,!0,new C.aa(k,k,C.an(h,f,w,w,w,i),w),D.bb,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,v,0,w,w,new C.hA(0,new C.av(u,1,D.B,-1)),w,w,D.T),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,j,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.S,w)},
bNM(d,e,f,g,h,i,j){return this.Sx(d,e,f,g,h,20,i,j)},
a4l(d,e,f,g,h){return this.Sx(d,null,D.f,null,e,f,g,h)},
bNK(d,e,f){return this.Sx(d,null,D.f,null,e,20,f,40)},
bNN(d,e,f,g,h,i,j){return this.Sx(d,null,e,f,g,h,i,j)},
bNL(d,e,f,g,h){return this.Sx(d,e,D.f,f,g,20,h,40)},
bVu(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.l,m=C.ad(d,D.Y,n).w.a.a
switch(p.gib().a){case 3:w=B.cHx
break
case 2:w=B.cgp
break
default:w=B.cwz
break}v=C.cO(0,p.bw0(d),o,0,0,0)
u=p.blh(d,m)
t=C.a1(p.bnp(d),1)
w=p.bi2(d,w)
n=C.ad(d,D.bz,n).w
s=p.gHg()?p.bQW():p.bQX(d)
r=x.p
s=C.a([v,B.dyB,C.cp(!1,C.w(C.a([u,t,w,C.aQ(new C.b8(D.oG,new C.B(new C.P(16,12,16,n.r.d+16),s,o),o),o,o,o)],r),D.i,o,D.d,D.e,0,D.j),D.W,!1)],r)
if(p.Q!=null)s.push(C.cO(0,new C.ft(D.D.j(0.55),!0,C.aQ(C.w(C.a([D.u9,D.a8,C.d("Analisando "+C.n(p.Q)+"\u2026",o,o,o,o,o,D.h4,o,o,o)],r),D.i,o,D.d,D.F,0,D.j),o,o,o),o),o,0,0,0))
if(p.e===E.oe)s.push(B.dyz)
q=new C.aL(D.Q,o,D.X,D.u,s,o)
if(m>=1024)return C.G(C.a([p.bHn(),C.a1(q,1)],r),D.i,o,D.d,D.e,0,o)
return q},
bw0(d){var w,v,u,t,s,r=this,q=null
if(r.gib()===B.j_){w=r.go
if(r.id&&w!=null&&w.a.a){v=r.e
v=v===E.l4||v===E.j5?D.cT:D.b3
u=w.a.x
t=u==null
s=t?q:u.b
if(s==null)s=720
u=t?q:u.a
if(u==null)u=1280
u=C.a([new C.cN(v,D.v,D.u,new C.aa(s,u,new Y.a7D(w,q),q),q)],x.p)
v=r.p1
if(v!=null){t=v.a
v=v.b
u.push(C.bb(q,C.v(q,q,D.h,q,q,new C.t(q,q,C.ai(D.f.j(0.9),2),q,q,q,D.ag),q,80,q,q,q,q,q,80),q,q,t-40,q,v-40,q))}return C.cd(q,new C.aL(D.Q,q,D.bL,D.u,u,q),D.E,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.dAR(r),new A.dAS(r,w),q,q,q,q,q,q,q,new A.dAT(r,d),q,q,q,q,q,q,q,q,!1,D.at)}return Aq.Mj}if(r.gib()===D.fY)return new C.aL(D.Q,q,D.bL,D.u,C.a([B.b_o,C.e1(y.G,D.v,q,1080,D.f.j(0.25),D.Kw,new A.dAU(),!1,D.b5,D.b3,!1,q,q,B.aCL,q,q),B.b2Y,r.azI(D.o.j(0.1),384)],x.p),q)
return new C.aL(D.Q,q,D.bL,D.u,C.a([B.b2F,r.azI(D.o.j(0.1),384)],x.p),q)},
azI(d,e){var w=null
return C.bb(w,C.aQ(C.v(w,w,D.h,w,w,new C.t(w,w,w,w,C.a([new C.bv(30,D.am,d,D.G,90)],x.V),w,D.ag),w,e,w,w,w,w,w,e),w,w,w),w,w,0,0,-128,w)},
bWq(d,e){var w,v,u,t=this,s=t.go
if(!t.id||s==null)return
w=C.ad(e,D.Y,x.l).w.a
t.l(new A.dBt(t,d))
H.q2()
v=d.a
u=v.a/w.a
v=v.b/w.b
s.YX(new C.x(u,v)).bT(new A.dBu())
s.YU(new C.x(u,v)).bT(new A.dBv())
C.cD(D.ig,new A.dBw(t))},
blh(d,e){var w,v,u,t,s,r,q,p,o=this,n=null,m=C.ad(d,D.bz,x.l).w
if(o.gib()===B.rX)w=o.fr.c+" \u2022 Art. "+o.fx
else if(o.gib()===D.fY&&o.e===E.Av)w="Di\xe1logo aberto com o professor"
else{v=B.d6W.h(0,o.e)
v.toString
w=v}v=x.p
u=C.a([],v)
if(e<1024)D.c.v(u,C.a([o.bNK(o.gbev(),D.yK,"Conversas do Professor"),D.N],v))
u.push(new C.dQ(new A.dAx(o),"Voltar",n))
u.push(D.ae)
t=D.f.j(0.15)
s=C.q(999)
if(o.gib()===B.j_)r="C\xc2MERA"
else r=o.gib()===D.fY?"CONVERSA":"LEIS"
u.push(C.a1(C.w(C.a([C.G(C.a([B.bdh,D.N,new C.bS(1,D.aq,C.v(n,C.d(r,n,1,D.x,n,n,C.ae(n,n,D.f.j(0.9),n,n,n,n,n,n,n,n,10,n,n,D.V,n,n,!0,n,0.6,n,n,n,n,n,n),n,n,n),D.h,n,n,new C.t(t,n,n,s,n,n,D.l),n,n,n,n,AB.f6,n,n,n),n)],v),D.i,n,D.d,D.e,0,n),C.d(w,n,1,D.x,n,n,C.ae(n,n,D.f.j(0.7),n,n,n,n,n,n,n,n,12,n,n,n,n,1.2,!0,n,n,n,n,n,n,n,n),n,n,n)],v),D.n,n,D.d,D.e,0,D.j),1))
u.push(D.N)
u.push(o.a4l(new A.dAy(o),D.cQ,16,"Fechar Professor",36))
u=C.G(u,D.i,n,D.d,D.e,0,n)
s=C.a([o.akI(new A.dAz(o,d),!0,D.dW,"Cards IA")],v)
if(e>=1024)s.push(o.bMV(new A.dAA(o),AA.hA,"Nova janela"))
if(o.gib()===B.rX)D.c.v(s,C.a([o.akI(new A.dAB(o),!0,D.cb,"Trocar")],v))
if(o.gib()===B.j_&&o.k2){t=o.k1
r=t?B.bql:B.brp
q=t?"Desligar lanterna":"Ligar lanterna"
p=t?D.f:n
t=t?D.D:D.f
D.c.v(s,C.a([o.bNN(new A.dAC(o),t,p,r,16,q,36)],v))}t=o.ch
if(t.length!==0)D.c.v(s,C.a([new C.aL(D.Q,n,D.X,D.h,C.a([o.a4l(new A.dAD(o),D.bW,16,"Ver explica\xe7\xe3o gravada",36),C.bb(n,C.v(D.v,C.d(""+t.length,n,n,n,n,n,A1.ax_,n,n,n),D.h,n,B.aJj,D.i8,n,16,n,n,D.cP,n,n,n),n,n,n,-4,-4,n)],v),n)],v))
if(o.gHg()){t=o.y
r=t?D.du:D.nM
t=t?"Retomar conversa":"Pausar conversa"
D.c.v(s,C.a([o.a4l(o.gbgJ(),r,16,t,36),C.v(n,new C.es(o.ax,new A.dAE(),n,n,x.g3),D.h,n,n,new C.t(D.f.j(0.15),n,n,C.q(999),n,n,D.l),n,n,n,n,D.nJ,n,n,n)],v))}t=o.e
if(t===E.l4||t===E.j5)D.c.v(s,C.a([C.v(n,B.dOP,D.h,n,n,new C.t(D.ft,n,n,C.q(999),n,n,D.l),n,n,n,n,D.fu,n,n,n)],v))
return new C.B(new C.P(16,m.r.b+14,16,8),C.w(C.a([u,D.M,C.cF(D.aAv,s,D.aX,n,6,8)],v),D.as,n,D.d,D.e,0,D.j),n)},
akI(d,e,f,g){var w=null,v=e?D.o.j(0.2):D.f.j(0.15),u=e?D.o.j(0.4):D.f.j(0.1),t=x.p,s=C.a([C.an(f,D.o,w,w,w,14)],t)
D.c.v(s,C.a([D.aW,C.d(g,w,w,w,w,w,C.ae(w,w,e?D.o:D.f,w,w,w,w,w,w,w,w,12,w,w,D.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],t))
return C.b4(!1,D.H,!0,w,C.aG(!1,w,!0,C.v(w,C.G(s,D.i,w,D.d,D.F,0,w),D.h,w,w,w,w,36,w,w,D.e5,w,w,w),D.bg,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,v,0,w,w,new C.lB(new C.av(u,1,D.B,-1)),w,w,D.T)},
bMV(d,e,f){return this.akI(d,!1,e,f)},
bnp(d){return C.d9(new A.dAI(this))},
bnn(d){var w,v,u,t,s,r=null
if(this.gHg())return D.ba
w=Math.min(384,C.ad(d,D.Y,x.l).w.a.a*0.82)
v=D.f.j(0.4)
u=D.D.j(0.2)
t=C.q(24)
s=this.k4>1?" e use dois dedos para zoom":""
return new C.dS(!0,new C.b8(new C.aF(0,w,0,1/0),C.cH(C.v(r,C.w(C.a([B.bxH,D.z,B.egy,D.aa,C.d("Toque na tela para focar"+s+". Depois toque no bot\xe3o abaixo para o professor explicar ao vivo.",r,r,r,r,r,C.ae(r,r,D.f.j(0.7),r,r,r,r,r,r,r,r,12,r,r,r,r,1.35,!0,r,r,r,r,r,r,r,r),D.I,r,r)],x.p),D.i,r,D.d,D.F,0,D.j),D.h,r,r,new C.t(u,r,r,t,r,r,D.l),r,r,r,r,D.c1,r,r,r),r,r,new A.aim(v,24,2,r),D.aA),r),r)},
a1U(d,e,f,g){var w=null
return new C.B(D.bk,C.b5(w,!0,w,C.b4(!1,D.H,!0,w,C.aG(!1,C.q(16),!0,C.w(C.a([this.a4l(g,e,19,f,44),D.cu,new C.aa(56,w,C.d(f,w,2,w,w,w,C.ae(w,w,D.f.j(0.75),w,w,w,w,w,w,w,w,9,w,w,w,w,1.1,!0,w,w,w,w,w,w,w,w),D.I,w,w),w)],x.p),D.i,w,D.d,D.F,0,D.j),w,!0,w,w,w,w,new C.z(d,x.Z),w,w,w,w,w,w,g,w,w,w,w,w,w,w),D.h,D.K,0,w,w,w,w,w,D.T),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.S,w),w)},
bno(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=C.ad(d,D.Y,x.l).w.a.a
if(h>=640)w=350
else{v=D.k.K(h*0.8,260,320)
u=isFinite(e)?Math.max(170,(e-295)/1.14):320
w=Math.min(v,u)}t=j.ay
v=t.length
if(v>2)t=D.c.ft(t,v-2)
v=x.p
u=C.a([],v)
if(t.length===0){s=G.ha.j(0.94)
r=C.q(14)
q=C.ai(K.jp,1)
u.push(C.v(i,C.d(j.gHg()?"Estou ouvindo voc\xea\u2026":"Toque em Falar agora e fale comigo.",i,i,i,i,i,B.e5Z,D.I,i,i),D.h,i,i,new C.t(s,i,q,r,i,i,D.l),i,i,i,i,D.be,i,i,i))}for(s=t.length,p=0;p<t.length;t.length===s||(0,C.K)(t),++p){o=t[p]
r=o.a==="professor"
q=r?G.ha.j(0.95):D.o.j(0.92)
n=new C.ao(14,14)
if(r){m=new C.av(K.jp,1,D.B,-1)
l=new C.br(m,m,m,m)}else l=i
k=o.b
if(r)r=new A.aKO(k,j.e===E.j5&&!j.y,B.awS,i)
else r=C.d(k,i,4,D.x,i,i,B.awS,D.I,i,i)
u.push(C.v(i,new X.jI(r,i),D.h,i,i,new C.t(q,i,l,new C.aB(n,n,n,n),i,i,D.l),i,i,i,D.bN,B3.yg,i,i,i))}u=C.w(u,D.as,i,D.d,D.F,0,D.j)
s=j.z
r=s?B.djC:D.G
s=s?0:1
q=j.e
n=q===E.j5&&!j.y
s=AO.NX(C.qV(new C.ZF(n,q===E.l4&&!j.y,w,!0,B.fhi),D.ad,D.p9,s),D.fe,D.p9,r)
r=j.y?B.eru:j.bUD()
r=C.a([new C.b8(AN.tU,u,i),D.aa,s,B.epZ,D.aa,r],v)
u=j.e
s=u===E.l4
if((s||u===E.j5)&&!j.y){if(u===E.j5)u=B.a2f
else if(s)u=B.a2d
else u=u===E.oe?B.a2e:B.a2c
D.c.v(r,C.a([D.M,C.G(C.a([new A.aEX(u,64,i),D.U,B.ftG],v),D.i,i,D.ap,D.e,0,i)],v))}u=j.as
if(u!=null)D.c.v(r,C.a([D.M,B4.bfp(B.buy,G.ha,C.d(u,i,i,i,i,i,AD.q9,i,i,i),L.n5,i)],v))
r.push(D.a8)
r.push(C.cF(D.n_,C.a([j.a1U("professor-funcao-camera",B.ED,"C\xe2mera",new A.dAH(j)),j.a1U("professor-funcao-arquivo",Z.Ek,"Imagem ou PDF",j.gbte()),j.a1U("professor-funcao-leis",D.cb,"Leis",j.gaxh()),j.a1U("professor-funcao-transcricao",D.bW,"Transcri\xe7\xe3o",j.gbf7())],v),D.aX,i,4,10))
return C.aQ(new C.b8(D.BP,C.w(r,D.i,i,D.d,D.F,0,D.j),i),i,i,i)},
bUD(){var w,v=null
switch(this.e.a){case 3:w=C.G(C.a([V.Po,D.aW,new C.bS(1,D.aq,C.d("Explicando em voz alta\u2026",v,1,D.x,v,v,D.lM.pM(D.o,D.q),v,v,v),v)],x.p),D.i,v,D.ap,D.F,0,v)
break
case 2:w=C.G(C.a([B.dde,D.N,new C.bS(1,D.aq,C.d("Ouvindo sua d\xfavida\u2026",v,1,D.x,v,v,D.lM.pM(A7.bF,D.q),v,v,v),v)],x.p),D.i,v,D.ap,D.F,0,v)
break
case 1:w=C.G(C.a([Ar.Il,D.aW,new C.bS(1,D.aq,C.d("Conectando com o professor\u2026",v,1,D.x,v,v,D.lM.cd(D.o),v,v,v),v)],x.p),D.i,v,D.ap,D.F,0,v)
break
default:w=C.d("Converse por voz ou envie sua d\xfavida sobre qualquer tema",v,v,v,v,v,D.lM.cd(D.ca),D.I,v,v)
break}return w},
bi2(d,e){var w,v,u,t,s,r,q,p,o=this,n=null,m="Permitir microfone",l=o.gib()===D.fY||o.ay.length===0?n:D.c.gam(o.ay),k=o.f
if(k==null)k=o.gib()===B.j_?o.r:n
w=x.p
v=C.a([],w)
if(l!=null){u=l.a==="professor"
t=u?G.ha.j(0.95):D.o.j(0.9)
s=C.q(16)
r=u?C.ai(K.jp,1):n
q=u?"PROFESSOR":"VOC\xca"
q=C.d(q,n,n,n,n,n,C.ae(n,n,D.f.j(0.7),n,n,n,n,n,n,n,n,10,n,n,D.V,n,n,!0,n,0.8,n,n,n,n,n,n),n,n,n)
p=l.b
D.c.v(v,C.a([C.v(n,C.dp(C.w(C.a([q,D.aN,new X.jI(C.d(p,n,n,n,n,n,C.ae(n,n,u?D.CX:D.f,n,n,n,n,n,n,n,n,13,n,n,D.q,n,1.5,!0,n,n,n,n,n,n,n,n),n,n,n),n)],w),D.n,n,D.d,D.e,0,D.j),n,D.E,n,n,n,n,!1,D.C),D.h,n,B.aJd,new C.t(t,n,r,s,n,n,D.l),n,n,n,n,AT.jx,n,n,1/0),D.M],w))}if(k!=null){u=D.o.j(0.9)
t=C.q(16)
s=C.ai(D.f.j(0.2),1)
r=C.a([C.d(k,n,n,n,n,n,D.J1,n,n,n)],w)
q=o.f
p=!1
if(q!=null)if(o.dx==null)q=D.b.k(q,m)||D.b.k(q,"permiss\xe3o do microfone")||D.b.k(q,"c\xe2mera e microfone")
else q=p
else q=p
if(q)D.c.v(r,C.a([D.M,o.a_K(new A.dAn(o),D.f,D.f.j(0.2),W.v7,m)],w))
if(o.f===y.V&&o.dx!=null)D.c.v(r,C.a([D.M,o.a_K(new A.dAo(o),D.f,D.f.j(0.2),Ag.vb,"Ouvir a voz")],w))
if(o.r!=null&&o.f==null&&o.gib()===B.j_)D.c.v(r,C.a([D.M,C.cF(D.aG,C.a([o.a_K(new A.dAp(o),D.f,D.f.j(0.2),A8.he,"Tentar de novo"),o.a_K(new A.dAq(o),D.f,D.o,D.fU,"Conversar sem c\xe2mera")],w),D.aX,n,8,8)],w))
D.c.v(v,C.a([C.v(n,C.w(r,D.n,n,D.d,D.e,0,D.j),D.h,n,n,new C.t(u,n,s,t,n,n,D.l),n,n,n,n,Ad.ed,n,n,1/0),D.M],w))}if(o.gib()===D.fY){u=G.ha.j(0.9)
t=C.q(999)
s=C.ai(K.jp,1)
r=o.db
D.c.v(v,C.a([C.v(n,C.G(C.a([C.a1(C.d3(n,D.t,!1,n,!0,D.u,n,C.d5(),r,n,n,n,n,n,2,B.bCi,D.E,!0,n,n,!0,n,!1,n,D.aT,n,n,n,n,n,n,n,n,n,1,n,n,!1,"\u2022",n,n,n,o.gbNQ(),n,!1,n,n,!1,n,!0,n,D.an,n,n,n,n,n,n,n,n,n,n,n,D.AX,!0,D.ah,n,D.b1,n,D.IJ,n,n),1),new C.es(r,new A.dAr(o),n,n,x.iO)],w),D.i,n,D.d,D.e,0,n),D.h,n,n,new C.t(u,n,s,t,n,n,D.l),n,n,n,n,B.b6C,n,n,n),D.M],w))}v.push(new C.aa(n,34,A3.fZ(!0,n,n,new A.dAs(o,e),4,n,n,n,n,D.a9,new A.dAt(),!1),n))
v.push(D.aa)
return C.aQ(new C.b8(T.n6,new C.B(D.ch,C.w(v,D.i,n,D.d,D.F,0,D.j),n),n),n,n,n)},
a_K(d,e,f,g,h){var w=null
return C.b4(!1,D.H,!0,w,C.aG(!1,w,!0,C.v(w,C.G(C.a([C.an(g,e,w,w,w,14),D.aW,new C.bS(1,D.aq,C.d(h,w,1,D.x,w,w,C.ae(w,w,e,w,w,w,w,w,w,w,w,12,w,w,D.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),D.i,w,D.d,D.F,0,w),D.h,w,w,w,w,36,w,w,D.e5,w,w,w),D.bg,!0,w,w,w,w,w,w,w,w,w,w,w,d,w,w,w,w,w,w,w),D.h,f,0,w,w,D.bg,w,w,D.T)},
bQW(){var w,v,u=this,t=null,s=u.w,r=s?W.v7:B.brN,q=s?"Desligar microfone":"Ligar microfone"
s=s?G.ha.j(0.9):D.f
w=u.w
v=w?D.xY:D.f
w=w?D.f:D.d0
q=u.bNM(new A.dBj(u),v,w,s,r,q,48)
r=C.c1(D.ft,t,t,t,t,D.f,t,t,t,t,new C.bj(C.q(999),D.A),t,t,M.Jb)
s=u.e===E.oe?B.atn:B.dO1
return C.G(C.a([q,D.U,C.a1(new C.aa(t,48,C.cE(s,t,new A.dBk(u),r),t),1)],x.p),D.i,t,D.d,D.e,0,t)},
bQX(d){var w,v,u=this,t=null,s=C.ad(d,D.Y,x.l).w,r=u.e,q=r===E.wn||r===E.ti
r=u.x?t:new A.dBl(u)
s=s.a.a>=640
w=s?32:24
v=C.q(999)
w=C.c1(D.o,t,t,t,t,D.f,t,t,new C.P(w,0,w,0),t,new C.bj(v,D.A),t,t,C.ae(t,t,t,t,t,t,t,t,t,t,t,s?16:15,t,t,D.q,t,t,!0,t,t,t,t,t,t,t,t))
if(u.x)s=B.atn
else{if(q)s=A8.he
else s=u.gib()===D.fY?W.v7:D.dW
s=C.an(s,t,t,t,t,16)
if(q)v="Tentar de novo"
else v=u.gib()===D.fY?"Falar agora":"Me explique"
v=C.G(C.a([s,D.N,new C.bS(1,D.aq,C.d(v,t,1,D.x,t,t,t,t,t,t),t)],x.p),D.i,t,D.d,D.F,0,t)
s=v}return C.G(C.a([new C.bS(1,D.aq,new C.b8(B.aJu,new C.aa(1/0,48,C.cE(s,t,r,w),t),t),t)],x.p),D.i,t,D.ap,D.e,0,t)}}
A.aim.prototype={
aj(d,e){var w,v,u,t,s,r,q,p,o,n,m=$.as(),l=C.aE()
l.r=this.b.gB(0)
l.b=D.aC
w=l.c=this.d
v=x.eh
u=new C.bs(m.r,D.a7,null,null,C.a([],v))
m=w/2
t=this.c
u.I(new C.iT(C.d6(new C.ac(m,m,m+(e.a-w),m+(e.b-w)),new C.ao(t,t))))
for(m=C.oj(u),w=C.a([],x.ds),t=new C.ok(m,!1,w),s=m.a;t.t();){r=t.c
if(r===0||t.f)C.ay(C.jt('PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".'));--r
q=new C.yk(t,r)
p=0
for(;;){t.hh()
o=w[r].b
o===$&&C.e()
if(!(p<o.a.length()))break
t.hh()
o=w[r].b
o===$&&C.e()
n=Math.min(p+7,o.a.length())
d.b7(new C.bs(s,m.b,null,new C.da([q,p,n,!0]),C.a([],v)),l)
p=n+5}}},
bm(d){return!this.b.u(0,d.b)||this.c!==d.c||this.d!==d.d}}
A.a3x.prototype={
J(){return new A.aWQ(null,null)}}
A.aWQ.prototype={
gtD(){var w,v=this,u=v.d
if(u===$){w=C.bJ(null,D.ff,null,1,null,v)
v.d!==$&&C.aW()
v.d=w
u=w}return u},
ah(){var w,v,u=this
u.b4()
w=u.c
w.toString
if(C.ad(w,D.ak,x.l).w.ax){w=u.gtD()
w.aS(0)
w.sB(0,1)}else{w=u.gtD()
v=w.r
if(!(v!=null&&v.a!=null))w.uU(0,!0)}},
m(){this.gtD().m()
this.ban()},
A(d){var w=null,v=x.bA,u=this.gtD(),t=this.a.c
return new C.dK(new C.aY(u,new C.aM(0.45,1,v),v.i("aY<bt.T>")),!1,C.v(w,w,D.h,w,w,AJ.BS,w,t,w,w,w,w,w,t),w)}}
A.a3k.prototype={
J(){return new A.aVg(null,null)}}
A.aVg.prototype={
gtD(){var w,v=this,u=v.d
if(u===$){w=C.bJ(null,Af.dh,null,1,null,v)
v.d!==$&&C.aW()
v.d=w
u=w}return u},
ah(){var w,v,u=this
u.b4()
w=u.c
w.toString
if(C.ad(w,D.ak,x.l).w.ax){w=u.gtD()
w.aS(0)
w.sB(0,0.5)}else{w=u.gtD()
v=w.r
if(!(v!=null&&v.a!=null))w.uU(0,!0)}},
m(){this.gtD().m()
this.bag()},
A(d){var w=this.a.c?B.c5X:B.cLe
return C.cU(this.gtD(),new A.cwF(this,w),null,null)}}
A.Uv.prototype={
J(){return new A.b_c(new C.cq(D.b_,$.aA()))},
aoo(d,e){return this.e.$2(d,e)}}
A.b_c.prototype={
gCM(){var w=this.d
return w===$?this.d=this.a.c:w},
gSw(){var w,v=this.e
if(v===$){w=this.a.d
v=this.e=new C.cq(new C.en(w,D.dG,D.cv),$.aA())}return v},
a2(){this.a7()
this.D9()},
m(){var w=this.gSw(),v=$.aA()
w.a4$=v
w.X$=0
w=this.f
w.a4$=v
w.X$=0
this.a_()},
D9(){var w=0,v=C.m(x.H),u,t=this,s,r,q
var $async$D9=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:q=++t.x
t.l(new A.cNq(t))
s=t.a
s.toString
w=3
return C.b(s.aoo(t.gCM(),D.b.p(t.gSw().a.a)),$async$D9)
case 3:r=e
if(t.c==null||q!==t.x){w=1
break}t.l(new A.cNr(t,r))
case 1:return C.k(u,v)}})
return C.l($async$D9,v)},
gbNO(){var w,v,u=D.b.p(this.f.a.a).toLowerCase()
if(u.length===0)return B.a8s
w=this.a.f
v=C.a3(w).i("X<1>")
v=C.kb(new C.X(w,new A.cNt(u),v),15,v.i("M.E"))
w=C.I(v,C.N(v).i("M.E"))
return w},
A(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null,a7=x.l,a8=C.ad(b0,D.Y,a7).w,a9=B.d0E.h(0,a5.gCM().a)
if(a9==null)a9=B.czQ
w=C.ad(b0,D.Y,a7).w
a8=a8.a.a>=640
v=a8?16:0
u=a8?16:0
t=a8?24:0
t=Aw.ehr(new C.ao(t,t),D.w2)
s=C.ai(K.jp,1)
r=a8?24:20
a8=a8?24:20
a7=C.ad(b0,D.bz,a7).w
q=D.o.j(0.2)
p=C.q(12)
o=x.p
p=C.G(C.a([C.v(a6,B.bwx,D.h,a6,a6,new C.t(q,a6,C.ai(D.o.j(0.3),1),p,a6,a6,D.l),a6,32,a6,a6,a6,a6,a6,32),D.ae,B.bb3,C.b4(!1,D.H,!0,a6,C.aG(!1,a6,!0,B.dVj,D.bb,!0,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,new A.cNy(b0),a6,a6,a6,a6,a6,a6,a6),D.h,G.ha,0,a6,a6,B.aSy,a6,a6,D.T)],o),D.i,a6,D.d,D.e,0,a6)
q=C.G(C.a([B.bax,new C.bS(1,D.aq,C.d(a5.gCM().c+" \xb7 "+a5.gCM().b,a6,1,D.x,a6,a6,Ae.wx,D.tm,a6,a6),a6)],o),D.i,a6,D.d,D.e,0,a6)
n=C.d3(a6,D.t,!1,a6,!0,D.u,a6,C.d5(),a5.f,a6,a6,a6,a6,a6,2,a5.br3("Pesquise por nome, sigla ou tema (ex: C\xf3digo Penal, CLT...)",D.cW),D.E,!0,a6,a6,!0,a6,!1,a6,D.aT,a6,a6,a6,B.ffP,a6,a6,a6,a6,a6,1,a6,a6,!1,"\u2022",a6,new A.cNz(a5),a6,a6,a6,!1,a6,a6,!1,a6,!0,a6,D.an,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,D.l7,!0,D.ah,a6,D.b1,a6,a6,a6,a6)
m=C.a([],o)
for(l=a5.gbNO(),k=l.length,j=0;j<l.length;l.length===k||(0,C.K)(l),++j){i=l[j]
h=i.a
g=a5.d
if(g===$){g=a5.d=a5.a.c
f=g}else f=g
e=h===g.a?D.o:G.ha
d=h===f.a?D.o:K.jp
a0=C.a([],o)
g=a5.d
if(h===(g===$?a5.d=a5.a.c:g).a)D.c.v(a0,C.a([B.bub,D.aW],o))
g=a5.d
if(g===$)g=a5.d=a5.a.c
h=h===g.a?D.f:D.jk
a0.push(C.d(i.c,a6,a6,a6,a6,a6,new C.u(!0,h,a6,a6,a6,a6,12,D.q,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6))
m.push(new C.fN(C.aG(!1,a6,!0,new C.B(D.fg,C.G(a0,D.i,a6,D.d,D.F,0,a6),a6),D.bg,!0,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,new A.cNA(a5,i),a6,a6,a6,a6,a6,a6,a6),D.T,!1,0,e,a6,a6,a6,new C.lB(new C.av(d,1,D.B,-1)),!0,D.h,D.H,a6,a6))}m=C.cF(D.aG,m,D.aX,a6,6,6)
l=a5.gSw()
k=C.d3(a6,D.t,!1,a6,!0,D.u,a6,C.d5(),l,a6,a6,a6,a6,a6,2,a5.br4(44,"Ex: 5\xba, 121, 157, 186...","Art."),D.E,!0,a6,a6,!0,a6,!1,a6,D.aT,a6,a6,a6,B.fk1,a6,a6,a6,a6,a6,1,a6,a6,!1,"\u2022",a6,new A.cNB(a5),a6,a6,a6,!1,a6,a6,!1,a6,!0,a6,D.an,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,AH.dM,!0,D.ah,a6,D.b1,a6,a6,a6,a6)
h=C.a([],o)
for(e=a9.length,j=0;j<e;++j){a1=a9[j]
d=l.a.a===a1?D.o.j(0.2):G.ha
a0=new C.ao(8,8)
a2=l.a.a===a1?D.o.j(0.4):K.jp
a3=new C.ao(8,8)
a4=l.a
a4=a4.a===a1?D.o:D.ca
h.push(new C.fN(C.aG(!1,new C.aB(a3,a3,a3,a3),!0,new C.B(D.fu,C.d("Art. "+a1,a6,a6,a6,a6,a6,new C.u(!0,a4,a6,a6,a6,a6,12,D.q,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6),a6),a6,!0,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,new A.cNC(a5,a1),a6,a6,a6,a6,a6,a6,a6),D.T,!1,0,d,a6,a6,a6,new C.bj(new C.aB(a0,a0,a0,a0),new C.av(a2,1,D.B,-1)),!0,D.h,D.H,a6,a6))}q=C.a([q,D.M,n,D.M,m,B.b4_,B.emu,D.M,k,D.M,B.ej2,D.aa,C.cF(D.aG,h,D.aX,a6,6,6)],o)
if(a5.r.length!==0||a5.w){n=G.ha.j(0.7)
m=C.q(16)
k=C.ai(K.jp,1)
h=C.a([C.G(C.a([B.bB3,D.aW,new C.bS(1,D.aq,C.d(a5.gCM().c+" \xb7 Artigo "+l.a.a,a6,1,D.x,a6,a6,B.eeb,a6,a6,a6),a6)],o),D.i,a6,D.d,D.e,0,a6),D.ai],o)
if(a5.w)h.push(B.dOb)
else h.push(C.d('"'+a5.r+'"',a6,3,D.x,a6,a6,B.eb_,a6,a6,a6))
D.c.v(q,C.a([D.J,C.v(a6,C.w(h,D.n,a6,D.d,D.e,0,D.j),D.h,a6,a6,new C.t(n,a6,k,m,a6,a6,D.l),a6,a6,a6,a6,D.b7,a6,a6,1/0)],o))}q=C.dp(C.w(q,D.n,a6,D.d,D.e,0,D.j),a6,D.E,a6,a6,a6,a6,!1,D.C)
n=D.b.p(l.a.a).length===0?a6:new A.cND(a5,b0)
m=C.c1(D.o,a6,a6,a6,a6,D.f,a6,a6,a6,a6,new C.bj(C.q(16),D.A),a6,a6,M.Jb)
l=D.b.p(l.a.a)
if(l.length===0)l="..."
return C.aQ(new C.b8(new C.aF(0,576,0,w.a.b*0.9),C.v(a6,C.w(C.a([p,B.a0j,new C.bS(1,D.aq,q,a6),B.a0j,new C.aa(1/0,48,C.cE(C.G(C.a([V.a57,D.N,new C.bS(1,D.aq,C.d("Explicar Art. "+l+" da "+a5.gCM().c,a6,1,D.x,a6,a6,a6,a6,a6,a6),a6)],o),D.i,a6,D.d,D.F,0,a6),a6,n,m),a6)],o),D.i,a6,D.d,D.F,0,D.j),D.h,a6,a6,new C.t(S.qA,a6,s,t,a6,a6,D.l),a6,a6,a6,new C.P(v,16,u,0),new C.P(r,20,a8,20+a7.r.d),a6,a6,a6),a6),a6,a6,a6)},
aCk(d,e,f,g){var w=null,v=f==null?w:C.an(f,B.oU,w,w,w,16),u=g==null?w:g+"  ",t=(d-20)/2
return C.eq(w,new C.ce(4,C.q(12),L.n5),w,new C.P(12,t,12,t),w,w,w,w,!0,new C.ce(4,C.q(12),L.n5),w,w,w,w,w,G.ha,!0,w,w,w,w,new C.ce(4,C.q(12),new C.av(D.o.j(0.6),1,D.B,-1)),w,w,w,w,w,w,w,w,B.e6c,e,w,w,w,w,w,!0,w,w,w,w,!0,!0,!1,w,v,w,w,B.e2T,u,w,w,w,w,w,w,w,w,w)},
br3(d,e){return this.aCk(40,d,e,null)},
br4(d,e,f){return this.aCk(d,e,null,f)}}
A.a2N.prototype={
gaIw(){var w=new C.aD(Date.now(),0,!1),v=new A.coh()
return"me-explique-"+C.cP(w)+"-"+C.n(v.$1(C.cK(w)))+"-"+C.n(v.$1(C.dm(w)))},
Ps(d,e,f,g){return this.boJ(d,e,f,g)},
boJ(d,e,f,g){var w=0,v=C.m(x.H),u=1,t=[],s,r,q,p
var $async$Ps=C.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
H.q2()
s=$.t0()
r=C.a([AS.T7(e,g,f)],x.gr)
w=6
return C.b(s.hF(0,AE.tN(C.a([f],x.s),r,"Transcri\xe7\xe3o do Me Explique",null)),$async$Ps)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
if(d.e!=null)d.a0(x.aU).f.aR(B.dWI)
w=5
break
case 2:w=1
break
case 5:return C.k(null,v)
case 1:return C.j(t.at(-1),v)}})
return C.l($async$Ps,v)},
A(d){var w,v,u=this,t=null,s=C.aw(d),r=x.l,q=C.ad(d,D.Y,r).w,p=u.c,o=p.length,n=o===1?"fala registrada":"falas registradas",m=x.p
n=C.G(C.a([C.a1(C.w(C.a([B.emc,C.d(""+o+" "+n,t,t,t,t,t,Au.mV,t,t,t)],m),D.n,t,D.d,D.e,0,D.j),1),C.b4(!1,D.H,!0,t,C.aG(!1,t,!0,B.dUX,D.bb,!0,t,t,t,t,t,t,t,t,t,t,t,new A.coi(d),t,t,t,t,t,t,t),D.h,R.eF,0,t,t,D.bb,t,t,D.T)],m),D.i,t,D.d,D.e,0,t)
o=p.length
o=o===0?B.dm5:A3.fZ(!0,t,t,new A.coj(u),o,t,D.ac,t,t,D.C,new A.cok(),!0)
r=C.ad(d,D.bz,r).w
w=p.length===0?t:new A.col(u,d)
w=C.a1(Q.de(B.bAh,t,B.es9,w,C.c1(D.o,D.o.j(0.6),t,t,t,D.f,t,D.j2,t,t,new C.bj(C.q(999),D.A),t,t,M.Jb)),1)
v=p.length===0?t:new A.com(u,d)
v=Q.de(B.bAO,t,B.ekw,v,C.c1(R.eF,t,t,t,t,D.a5,t,D.hY,An.Ns,t,new C.bj(C.q(999),D.A),t,t,B2.iF))
return C.v(t,C.w(C.a([new C.B(D.fS,n,t),B.a0h,new C.bS(1,D.aq,o,t),B.a0h,new C.B(new C.P(16,12,16,12+r.r.d),C.G(C.a([w,D.N,v,D.N,C.b4(!1,D.H,!0,t,C.aG(!1,t,!0,B.dVD,D.bb,!0,t,t,t,t,t,t,t,t,t,t,t,p.length===0?t:new A.con(u,d),t,t,t,t,t,t,t),D.h,R.eF,0,t,t,D.bb,t,t,D.T)],m),D.i,t,D.d,D.e,0,t),t)],m),D.i,t,D.d,D.F,0,D.j),D.h,t,new C.aF(0,1/0,0,q.a.b*0.85),new C.t(s.fx,t,t,A0.i5,t,t,D.l),t,t,t,t,t,t,t,t)}}
A.atl.prototype={
m(){var w=this,v=w.aC$
if(v!=null)v.U(0,w.gcV())
w.aC$=null
w.a_()},
aU(){this.ba()
this.c1()
this.cW()}}
A.atu.prototype={
m(){var w=this,v=w.aC$
if(v!=null)v.U(0,w.gcV())
w.aC$=null
w.a_()},
aU(){this.ba()
this.c1()
this.cW()}}
A.b53.prototype={}
A.acH.prototype={
J(){return new A.amK(C.a([],x.gJ))}}
A.amK.prototype={
a2(){var w,v,u,t,s,r,q,p=this,o=null,n=y.a
p.a7()
w=p.a.c
v=$.aA()
p.w!==$&&C.bR()
p.w=new C.cq(new C.en(w,D.dG,D.cv),v)
u=$.ef2()
v=x.bL
w=A.ehQ(C.a([$.ez8(),$.eza(),$.ez7(),$.ezb(),$.ez9(),$.ez6()],x.f9),u.at,"Cards de estudo do Professor: ideia central, exemplo, pegadinha, questao rapida e proximo passo.",AK.rD,n,"Use somente Column, Row, Card, Text, Divider e Button.\nMonte no maximo 5 cards curtos em portugues simples: Ideia central,\nExemplo pratico, Pegadinha, Questao rapida e Proximo passo.\nBotoes so podem usar as acoes questao_rapida, exemplo e proximo_passo.\nNunca invente artigo, sumula, banca, precedente ou numero de lei.\nSe nao tiver certeza, escreva que precisa conferir na lei.\n",B.bS,u.c,"Professor GenUI Estudos Juridicos",v,x.h)
p.d!==$&&C.bR()
p.d=w
v=A.el2(o,C.a([w],x.k1),B.bS,o,o,!1,B.fbw,v)
p.e!==$&&C.bR()
p.e=v
w=C.a([new A.It(w)],x.fO)
t=A.faL(w,new A.b8G(C.a7([B.bS,new A.awn(C.a([n],x.s),B.cAE)],x.e,x.aj)))
w=new A.b8y(w,B.Y1).btN(A.avg(t))
s=C.fM(t,x.e_)
r=C.fM(w,x.lj)
q=C.aJ_(B.dSv,x.N)
A.f4v(t)
r=new A.b8H(t,w,o,new A.biz(q,!1,new A.biC(s,r,o)))
r.bbU(t,w,B.Y1,o)
p.f!==$&&C.bR()
p.f=r
v.a.d.ln(0,new A.cBU(p))
v.a.e.ln(0,new A.cBV(p))
v.a.f.ln(0,p.gbgZ())
r=p.a
w=r.c
v.aYj(A.f8T(r.d,w))
p.P1()},
m(){var w=this.w
w===$&&C.e()
w.a4$=$.aA()
w.X$=0
w=this.e
w===$&&C.e()
w.ax=!0
w.a.m()
w.gact().m()
this.a_()},
P1(){var w=0,v=C.m(x.H),u=this,t
var $async$P1=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:w=2
return C.b(A.b76(null),$async$P1)
case 2:t=e
if(u.c!=null)u.l(new A.cBG(u,t))
return C.k(null,v)}})
return C.l($async$P1,v)},
bh_(d){var w=J.eEK(d),v=w==null?null:w
if(v==null)v=""
switch(v){case"questao_rapida":w="Responda em voz alta: regra, excecao e consequencia. Se travar em uma parte, volte ao card Ideia central."
break
case"exemplo":w="Monte assim: pessoa, conduta, regra aplicavel, excecao possivel e consequencia."
break
case"proximo_passo":w="Proximo passo marcado: reler a lei, sublinhar verbos e fazer uma questao comentada."
break
default:w="Acao recebida dos cards: "+v+"."
break}if(this.c!=null)this.l(new A.cBF(this,w))},
gazi(){var w,v,u,t,s
this.a.toString
w=$.HS()
v=w.a
v=v.VR("firebase_ai_professor")
this.a.toString
u=$.e9o
w=w.a
t=w.r
s=this.z
return A.f3m(s,u,v,w.w,t)},
Cz(){var w=0,v=C.m(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3
var $async$Cz=C.i(function(c4,c5){if(c4===1){s.push(c5)
w=t}for(;;)switch(w){case 0:if(q.y){w=1
break}a3=q.gazi()
if(a3.length!==0){q.l(new A.cBJ(q,a3))
w=1
break}q.a.toString
a4=$.HS().a
a5=J.xT(a4.r)
a6=a4.w
a4=q.c
a4.toString
w=3
return C.b(C.ll(null,null,!0,null,new A.cBK(q,a5,a6),a4,null,!0,x.y),$async$Cz)
case 3:if(c5!==!0||q.c==null){w=1
break}q.l(new A.cBL(q))
t=5
a7={}
a4=q.f
a4===$&&C.e()
a8=a4.f
p="Voc\xea \xe9 o Professor Jur\xeddico do Estudos Jur\xeddicos. Responda em portugu\xeas simples, com acentua\xe7\xe3o completa e correta em todas as palavras, nunca sem acentos.\n"+(a8==null?a4.f=A.euX(a4.e.c):a8)+"\nCrie uma superficie A2UI nova com surfaceId professor-genui-ia e catalogId https://direitoprime.com.br/catalogos/professor-genui-v1.json.\nUse no m\xe1ximo 5 cards curtos. N\xe3o invente artigo, s\xfamula, banca, precedente ou n\xfamero de lei.\n"
a8=q.w
a8===$&&C.e()
o="Tema: "+D.b.p(a8.a.a)+"\nContexto da conversa: "+A.ece(q.a.d,900)
q.a.toString
n=q.gbwc()
w=8
return C.b(n.$2$instrucaoSistema$pedido(p,o),$async$Cz)
case 8:m=c5
q.a.toString
w=9
return C.b(A.a5B(),$async$Cz)
case 9:w=10
return C.b(q.P1(),$async$Cz)
case 10:a9=a4.r
if(a9===$){a8=a4.e
b0=C.fM(a8.c.a,x.e_)
C.aJ_(a8.a,x.N)
a4.r!==$&&C.aW()
a9=a4.r=new A.biB(b0)}l=a9.ceq(m,a4.bQ9(null),!0)
a7.a=0
k=C.a([],x.s)
for(a4=l,a8=a4.length,b0=x.j,b1=x.i,b2=0;b2<a4.length;a4.length===a8||(0,C.K)(a4),++b2){j=a4[b2]
i=j
h=null
g=!1
f=null
e=!1
d=null
if(i instanceof A.GB){if(g)b3=h
else{g=!0
b4=i.a
h=b4
b3=b4}b3=typeof b3=="string"
if(b3){if(g)b5=h
else{g=!0
b4=i.a
h=b4
b5=b4}d=b5}}else b3=!1
if(b3){if(J.xT(d).length!==0)J.b6(k,J.xT(d))
continue}a0=null
if(i instanceof A.a60){if(e)b3=f
else{e=!0
b6=i.a
f=b6
b3=b6}b3=b0.b(b3)
if(b3){if(e)b7=f
else{e=!0
b6=i.a
f=b6
b7=b6}a0=b7}}else b3=!1
if(b3)for(b3=a0,b8=b3.length,b9=0;b9<b3.length;b3.length===b8||(0,C.K)(b3),++b9){a1=b3[b9]
c0=q.e
c0===$&&C.e()
c1=C.iy([a1],!1,b1)
c1.$flags=3
c0.aYj(new A.a6d(c1));++a7.a}}if(q.c==null){r=[1]
w=6
break}q.l(new A.cBM(a7,q,k))
r.push(7)
w=6
break
case 5:t=4
c3=s.pop()
a2=C.a2(c3)
if(q.c==null){r=[1]
w=6
break}q.l(new A.cBN(q,a2))
r.push(7)
w=6
break
case 4:r=[2]
case 6:t=2
if(q.c!=null)q.l(new A.cBO(q))
w=r.pop()
break
case 7:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$Cz,v)},
Ir(d,e){return this.bwd(d,e)},
bwd(d,e){var w=0,v=C.m(x.N),u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$Ir=C.i(function(f,g){if(f===1)return C.j(g,v)
for(;;)switch(w){case 0:j=D.b.p($.HS().a.r)
i=$.p3
h=(i==null?$.p3=$.HQ():i).tX("[DEFAULT]")
i=$.HP()
C.j0(h,i,!0)
w=3
return C.b(A.ejx(new C.uJ(h)).gahL().zI(B.aND,B.aNF,null,B.aP4),$async$Ir)
case 3:t=$.p3
h=(t==null?$.p3=$.HQ():t).tX("[DEFAULT]")
C.j0(h,i,!0)
w=4
return C.b(A.ejx(new C.uJ(h)).Yr(),$async$Ir)
case 4:s=g
if(s==null||s.length===0)throw C.y(C.aX("App Check nao entregou token. Configure Play Integrity, DeviceCheck ou reCAPTCHA web e registre o aplicativo no Firebase."))
i=A.eJw(!0)
t=x.ce
r=C.a([A.eoH(d)],t)
q=i.c
p=C.a([],x.mG)
o=new A.azP()
n=A.eTM(j)
m=q.a.b
l=Ap.dM_("https","firebasevertexai.googleapis.com","v1beta/projects/"+m.d,null)
i=A.eFQ(i.d,i.e,q,i.r)
q=C.avU()
if(q==null)q=new C.AI(C.a([],x.kG))
t=C.a([new A.yc("user",C.a([A.eoH(e)],t))],x.od)
t=o.b0n(t,n,p,new A.bpa(null,1400,0.35,null,null,null,null,null,null,null),null,null,new A.yc("system",r))
w=5
return C.b(new A.brQ(m.a,q,i).WA(new A.cpW(l,n).chI(B.dY6),t).b6(o.gcel(),x.io).aB(0,B1.a0u),$async$Ir)
case 5:o=g.gd8(0)
k=o==null?null:D.b.p(o)
if(k==null)k=""
if(k.length===0)throw C.y(C.aX("Firebase AI respondeu vazio para o modelo "+j+"."))
u=k
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$Ir,v)},
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.gazi(),k=x.p,j=C.G(C.a([B.bwD,D.N,B.bb6,C.be(m,m,m,m,AI.ew,m,m,new A.cBP(d),m,m,m,"Fechar cards",m)],k),D.i,m,D.d,D.e,0,m),i=n.w
i===$&&C.e()
i=C.d3(m,D.t,!1,m,!0,D.u,m,C.d5(),i,m,m,m,m,m,2,B.bCt,D.E,!0,m,m,!0,m,!1,m,D.aT,m,m,m,m,m,m,m,m,m,1,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,D.an,m,m,m,m,m,m,m,m,m,m,m,D.bu,!0,D.ah,m,D.b1,m,m,m,m)
w=n.y
v=w?m:n.gbwa()
u=w?B.dV1:B.bAr
v=Q.de(u,m,C.d(w?"Gerando cards":"Gerar com Firebase AI, com aviso de quota",m,m,m,m,m,m,m,m,m),v,m)
w=C.d(l.length===0?"Firebase AI liberado pelo Remote Config. A chamada ainda pede confirmacao.":l,m,m,m,m,m,B.eaR,m,m,m)
u=C.d(n.x,m,m,m,m,m,B.e6U,m,m,m)
t=C.aw(d).c4D(D.dq,B.aQa,C.aw(d).ok.c0i(D.f,D.f))
s=C.a([],k)
for(r=n.r,q=r.length,p=0;p<r.length;r.length===q||(0,C.K)(r),++p){o=r[p]
s.push(new A.a65(o,new A.JR(o)))}return C.b4(!1,D.H,!0,m,C.cp(!0,C.dp(C.w(C.a([j,D.ai,B.eog,D.z,i,D.Z,v,D.M,w,D.M,u,D.a8,new C.GC(t,C.w(s,D.as,m,D.d,D.e,0,D.j),m)],k),D.as,m,D.d,D.e,0,D.j),m,D.E,m,B.b72,m,m,!1,D.C),D.W,!1),D.h,D.L,0,m,m,m,m,m,D.T)}}
A.aIt.prototype={}
A.Y7.prototype={
gd8(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=this.a
A:{w=a2.length
v=a1
if(w<=0){u=this.b
B:{if(u instanceof A.adu){t=u.a
s=u.b
r=t!=null?" due to "+t.q(0):""
q=s!=null?": "+s:""
C.ay(A.e7N("Response was blocked"+r+q))}break B}break A}p=w>=1
r=p
o=a1
n=a1
if(r){n=a2[0]
o=n.d
r=o
if(B.a2L!==r)r=B.a2M===o
else r=!0
m=!0
l=!0}else{m=!1
l=!1
r=!1}if(r){k=!0
if(m)j=o
else{if(l)r=n
else{n=a2[0]
r=n
l=k}o=r.d
j=o}if(l)r=n
else{n=a2[0]
r=n
l=k}i=r.e
r=C.n(j)
q=i!=null&&D.b.gbA(i)?": "+i:""
q=C.ay(A.e7N("Candidate was blocked due to "+r+q))
r=q}else r=v
h=a1
q=!1
if(p){if(l)g=n
else{n=a2[0]
g=n
l=!0}h=g.a.b
g=h
if(g.length===1){f=h[0]
g=f
if(g instanceof A.vr){x.ff.a(f)
e=f.c
q=f.a!==!0}else e=v}else e=v
d=!0}else{e=v
d=!1}if(q){v=e
break A}if(p){if(d)a0=h
else{h=(l?n:a2[0]).a.b
a0=h}q=D.c.aO(a0,new A.bp7())}else{a0=a1
q=!1}if(q){v=x.jB
v=new C.eV(new C.X(new C.ed(a0,v),new A.bp8(),v.i("X<M.E>")),new A.bp9(),v.i("eV<M.E,c>")).hz(0)
break A}if(p)break A
v=r}return v}}
A.adu.prototype={}
A.c1e.prototype={}
A.Oo.prototype={}
A.bMs.prototype={}
A.Yb.prototype={}
A.PE.prototype={}
A.bqO.prototype={}
A.SZ.prototype={
P(){return"UrlRetrievalStatus."+this.b},
aJ(){return this.c}}
A.a1w.prototype={}
A.c19.prototype={}
A.Rl.prototype={}
A.Ii.prototype={
P(){return"BlockReason."+this.b},
aJ(){return this.c},
q(d){return this.b}}
A.ys.prototype={
P(){return"HarmCategory."+this.b},
q(d){return this.b},
aJ(){return this.c}}
A.PF.prototype={
P(){return"HarmProbability."+this.b},
aJ(){return this.c},
q(d){return this.b}}
A.ayr.prototype={}
A.X_.prototype={}
A.lV.prototype={
P(){return"FinishReason."+this.b},
aJ(){return this.c},
q(d){return this.b}}
A.Qm.prototype={}
A.IB.prototype={
P(){return"ContentModality."+this.b},
q(d){return this.b},
aJ(){return this.c}}
A.Qh.prototype={
P(){return"MediaResolution."+this.b},
aJ(){return this.c}}
A.axv.prototype={
aJ(){var w=C.J(x.N,x.X)
w.n(0,"maxOutputTokens",this.b)
w.n(0,"temperature",this.c)
return w}}
A.bpa.prototype={
aJ(){var w=C.c8(this.b4Q(),x.N,x.X)
return w}}
A.ayN.prototype={
P(){return"CodeLanguage."+this.b},
aJ(){return this.c}}
A.Zj.prototype={
P(){return"Outcome."+this.b},
aJ(){return this.c}}
A.bUG.prototype={
P(){return"Task."+this.b}}
A.eaa.prototype={}
A.cpW.prototype={
chI(d){var w=this.a,v=w.gnU(),u=this.b
return w.asH(0,C.e80(v,C.a([u.b,u.a+":"+d.b],x.s),C.a3(v).c))}}
A.bci.prototype={}
A.bcg.prototype={}
A.e88.prototype={}
A.brQ.prototype={
a2w(){var w=0,v=C.m(x.R),u,t=this,s,r,q
var $async$a2w=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:r=x.N
r=C.J(r,r)
r.n(0,"x-goog-api-key",t.a)
r.n(0,"x-goog-api-client","vertexai-dart/5.3.0")
r.n(0,"Content-Type","application/json")
s=t.c.$0()
q=r
w=3
return C.b(x.dj.b(s)?s:C.dq(s,x.R),$async$a2w)
case 3:q.v(0,e)
u=r
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$a2w,v)},
WA(d,e){return this.cbC(d,e)},
cbC(d,e){var w=0,v=C.m(x.G),u,t=this,s,r,q,p
var $async$WA=C.i(function(f,g){if(f===1)return C.j(g,v)
for(;;)switch(w){case 0:w=3
return C.b(t.a2w(),$async$WA)
case 3:s=g
r=$.eE2()
w=4
return C.b(t.b.qW("POST",d,s,r.gk9().bL(e),null),$async$WA)
case 4:q=g
p=q.b
if(p>=500)throw C.y(A.e7N("Server Error ["+p+"]: "+q.gws(0)))
p=q.w
p=r.gox().bL(p)
p.toString
u=x.G.a(p)
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$WA,v)}}
A.yc.prototype={
aJ(){var w,v,u=C.J(x.N,x.X),t=this.a
if(t!=null)u.n(0,"role",t==="function"?"user":t)
w=this.b
v=C.a3(w).i("ab<1,S>")
w=C.I(new C.ab(w,new A.bgv(),v),v.i("at.E"))
u.n(0,"parts",w)
return u}}
A.nI.prototype={
aJ(){var w,v=C.J(x.N,x.K),u=this.a
if(u!=null)v.n(0,"thought",u)
w=this.b
if(w!=null)v.n(0,"thoughtSignature",w)
return v}}
A.SW.prototype={
aJ(){var w=C.c8(x.G.a(this.BI()),x.N,x.X)
w.v(0,this.c)
return w}}
A.vr.prototype={
aJ(){var w,v=C.c8(x.G.a(this.BI()),x.N,x.X)
v.n(0,"text",this.c)
w=this.d
if(w!=null)v.n(0,"speechMetadata",w.aJ())
return v}}
A.aD0.prototype={
aJ(){var w,v=this,u=x.N,t=x.X,s=C.c8(x.G.a(v.BI()),u,t)
t=C.J(u,t)
t.n(0,"data",D.lW.gk9().bL(v.d))
t.n(0,"mimeType",v.c)
w=v.e
if(w!=null)t.n(0,"willContinue",w)
s.n(0,"inlineData",t)
t=v.f
if(t!=null)s.n(0,"mediaResolution",C.a7(["level",t.c],u,u))
return s}}
A.aBR.prototype={
aJ(){var w=this,v=x.N,u=x.X,t=C.c8(x.G.a(w.BI()),v,u)
u=C.J(v,u)
u.n(0,"name",w.c)
u.n(0,"args",w.d)
v=w.e
if(v!=null)u.n(0,"id",v)
t.n(0,"functionCall",u)
return t},
gbJ(d){return this.c}}
A.aAY.prototype={
aJ(){var w,v=this,u=x.N,t=C.c8(x.G.a(v.BI()),u,x.X)
t.n(0,"file_data",C.a7(["file_uri",v.d,"mime_type",v.c],u,u))
w=v.e
if(w!=null)t.n(0,"mediaResolution",C.a7(["level",w.c],u,u))
return t}}
A.aAK.prototype={
aJ(){var w=x.N,v=C.c8(x.G.a(this.BI()),w,x.X)
v.n(0,"executableCode",C.a7(["language",this.c.c,"code",this.d],w,w))
return v}}
A.ayM.prototype={
aJ(){var w=x.N,v=C.c8(x.G.a(this.BI()),w,x.X)
v.n(0,"codeExecutionResult",C.a7(["outcome",this.c.c,"output",this.d],w,w))
return v}}
A.azP.prototype={
cem(d){var w,v,u,t,s,r,q,p,o,n,m=null,l="error",k="candidates",j="promptFeedback",i="usageMetadata",h=x.f.b(d),g=!1
if(h){w=J.Q(d)
v=w.h(d,l)
if(v==null)w=w.W(d,l)
else w=!0
if(w)g=v!=null}else v=m
if(g){u=h?v:J.r(d,l)
throw C.y(A.f9y(u==null?C.V2(u):u))}A:{g=!1
if(h){w=J.Q(d)
t=w.h(d,k)
if(t==null)w=w.W(d,k)
else w=!0
if(w)g=x.j.b(t)}else t=m
if(g){g=h?t:J.r(d,k)
g=J.bI(x.W.a(g),A.f2R(),x.ho)
g=C.I(g,g.$ti.i("at.E"))
break A}g=C.a([],x.ko)
break A}B:{w=!1
if(h){s=J.Q(d)
r=s.h(d,j)
if(r==null)s=s.W(d,j)
else s=!0
if(s)w=r!=null}else r=m
if(w){q=h?r:J.r(d,j)
w=A.f0J(q==null?C.V2(q):q)
break B}w=m
break B}C:{s=!1
if(h){p=J.Q(d)
o=p.h(d,i)
if(o==null)p=p.W(d,i)
else p=!0
if(p)s=o!=null}else o=m
if(s){n=h?o:J.r(d,i)
A.f9C(n==null?C.V2(n):n)
break C}break C}return new A.Y7(g,w)},
b0n(d,e,f,g,h,i,j){var w,v=C.J(x.N,x.X)
v.n(0,"model",e.b+"/"+e.a)
w=C.a3(d).i("ab<1,U<c,S?>>")
w=C.I(new C.ab(d,new A.biv(),w),w.i("at.E"))
v.n(0,"contents",w)
v.n(0,"generationConfig",g.aJ())
v.n(0,"systemInstruction",j.aJ())
return v}}
A.aB6.prototype={
q(d){return"FirebaseAIException: "+this.a},
$ibF:1}
A.aD9.prototype={
q(d){return this.a},
$ibF:1}
A.aLg.prototype={$ibF:1}
A.aIT.prototype={
q(d){return"Enable Firebase AI Logic in your Firebase project by visiting the Firebase Console at https://console.firebase.google.com/project/"+C.a4(this.a,"projects/","")+'/ailogic and clicking "Get started". If you enabled this API recently, wait a few minutes for the action to propagate to our systems and then retry.'},
$ibF:1}
A.aGy.prototype={
q(d){return this.a},
$ibF:1}
A.aIS.prototype={
q(d){return this.a},
$ibF:1}
A.aB7.prototype={
q(d){return this.a+"\nThis indicates a problem with the Firebase AI Logic SDK. Try updating to the latest version (https://pub.dev/packages/firebase_ai/versions), or file an issue at https://github.com/firebase/flutterfire/issues."},
$ibF:1}
A.aB5.prototype={}
A.bQN.prototype={
aJ(){var w,v=C.J(x.N,x.X),u=this.a
if(u!=null)v.n(0,"speaker",u)
w=this.b
if(w!=null)v.n(0,"style",w)
return v}}
A.IY.prototype={
gahL(){var w,v=this.d
if(v==null){v=$.e7Q
if(v==null){v=$.b82()
w=new A.Qj(new A.aB9(""),null)
$.me().n(0,w,v)
$.e7Q=w
v=w}v=this.d=v.Vj(this.c).auZ()}return v},
a1L(){var w=0,v=C.m(x.H),u=this,t,s
var $async$a1L=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:$.ejw.H(0,u.c.a.a)
t=u.d
u.d=null
s=t==null?null:t.m()
w=2
return C.b(x.B.b(s)?s:C.dq(s,x.H),$async$a1L)
case 2:return C.k(null,v)}})
return C.l($async$a1L,v)},
Yr(){var w=0,v=C.m(x.x),u,t=this,s
var $async$Yr=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:s=t.gahL()
u=s.xL(!1)
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$Yr,v)}}
A.b9h.prototype={}
A.b9m.prototype={}
A.b9L.prototype={}
A.b9M.prototype={}
A.a4F.prototype={
ada(){var w=0,v=C.m(x.j6),u=this,t
var $async$ada=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:t=u.a
$.e8E.h(0,t)
t=C.aX("No WindowsCustomProvider has been activated for app "+t+".")
throw C.y(t)
return C.k(null,v)}})
return C.l($async$ada,v)}}
A.Qj.prototype={
bch(d){var w=d.a.a
A.eju($.el8.bl(0,w,new A.by8(d)),w)
$.e8D.n(0,w,new C.fb(null,null,x.og))
w=this.a4B(d)
this.c!==$&&C.bR()
this.c=w},
a4B(d){return this.bPc(d)},
bPc(d){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$a4B=C.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.ac7(d.a.a),$async$a4B)
case 7:q=f
if(r.e){w=1
break}p=new C.IQ(q)
r.d=A.eJb(p,A.f5X()).d0(new A.by7(r,d))
t=2
w=6
break
case 4:t=3
n=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$a4B,v)},
Vj(d){return $.el7.bl(0,d.a.a,new A.by9(d))},
m(){var w=0,v=C.m(x.H),u=this,t
var $async$m=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:u.e=!0
t=u.c
t===$&&C.e()
w=2
return C.b(t,$async$m)
case 2:t=u.d
t=t==null?null:t.V(0)
w=3
return C.b(x.B.b(t)?t:C.dq(t,x.H),$async$m)
case 3:u.d=null
t=$.e8D.H(0,u.ghg().a.a)
t=t==null?null:t.aM(0)
w=4
return C.b(x._.b(t)?t:C.dq(t,x.z),$async$m)
case 4:$.e8E.H(0,u.ghg().a.a)
if($.el8.H(0,u.ghg().a.a)!=null)A.eju(null,u.ghg().a.a)
$.el7.H(0,u.ghg().a.a)
return C.k(null,v)}})
return C.l($async$m,v)},
auZ(){return this},
zI(d,e,f,g){return this.c_d(d,e,f,g)},
c_d(d,e,f,g){var w=0,v=C.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$zI=C.i(function(h,i){if(h===1){t.push(i)
w=u}for(;;)switch(w){case 0:u=3
$.e8E.H(0,s.ghg().a.a)
p=s.ghg()
o=C.cr()
if(o===D.cJ){o=d==null?null:"playIntegrity"
if(o==null)o="playIntegrity"}else o=null
if(C.cr()!==D.bX)n=C.cr()===D.e8
else n=!0
if(n){n=e==null?null:"deviceCheck"
if(n==null)n="deviceCheck"}else n=null
w=6
return C.b(s.b.a6F(p.a.a,o,n,A.eZO(d,e,g),A.eZV(d,e),null),$async$zI)
case 6:u=1
w=5
break
case 3:u=2
l=t.pop()
p=C.a2(l)
if(p instanceof C.i2){r=p
q=C.ak(l)
A.dYQ(r,q)}else throw l
w=5
break
case 2:w=1
break
case 5:return C.k(null,v)
case 1:return C.j(t.at(-1),v)}})
return C.l($async$zI,v)},
xL(d){return this.b1p(!1)},
b1p(d){var w=0,v=C.m(x.x),u,t=2,s=[],r=this,q,p,o,n,m
var $async$xL=C.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.Ys(r.ghg().a.a,!1),$async$xL)
case 7:o=f
u=o
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
o=C.a2(m)
if(o instanceof C.i2){q=o
p=C.ak(m)
A.dYQ(q,p)}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$xL,v)},
B8(){var w=0,v=C.m(x.N),u,t=2,s=[],r=this,q,p,o,n,m
var $async$B8=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.b.Yk(r.ghg().a.a),$async$B8)
case 7:o=e
u=o
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
o=C.a2(m)
if(o instanceof C.i2){q=o
p=C.ak(m)
A.dYQ(q,p)}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$B8,v)}}
A.ab_.prototype={
u(d,e){var w=this
if(e==null)return!1
if(!(e instanceof A.ab_)||C.aC(e)!==C.aC(w))return!1
if(w===e)return!0
return A.dQ7(w.a,e.a)&&A.dQ7(w.b,e.b)},
gG(d){var w=[C.aC(this)]
D.c.v(w,[this.a,this.b])
return A.b5Q(w)},
q(d){return"InternalAppCheckTokenResult(token: "+this.a+", expirationTimestamp: "+C.n(this.b)+")"}}
A.Xr.prototype={
u(d,e){var w=this
if(e==null)return!1
if(!(e instanceof A.Xr)||C.aC(e)!==C.aC(w))return!1
if(w===e)return!0
return A.dQ7(w.a,e.a)&&A.dQ7(w.b,e.b)},
gG(d){var w=[C.aC(this)]
D.c.v(w,[this.a,this.b])
return A.b5Q(w)},
q(d){return"CustomAppCheckToken(token: "+this.a+", expireTimeMillis: "+this.b+")"}}
A.cF0.prototype={
i8(d,e,f){if(C.jL(f)){e.iN(0,4)
e.abN(f)}else if(f instanceof A.ab_){e.iN(0,129)
this.i8(0,e,[f.a,f.b])}else if(f instanceof A.Xr){e.iN(0,130)
this.i8(0,e,[f.a,f.b])}else this.aep(0,e,f)},
oS(d,e){var w,v,u
switch(d){case 129:w=this.mj(0,e)
w.toString
x.W.a(w)
v=J.Q(w)
u=v.h(w,0)
u.toString
return new A.ab_(C.bl(u),C.ej(v.h(w,1)))
case 130:w=this.mj(0,e)
w.toString
x.W.a(w)
v=J.Q(w)
u=v.h(w,0)
u.toString
C.bl(u)
w=v.h(w,1)
w.toString
return new A.Xr(u,C.ef(w))
default:return this.aeo(d,e)}}}
A.aB9.prototype={
a6F(d,e,f,g,h,i){return this.c_a(d,e,f,g,h,i)},
c_a(d,e,f,g,h,i){var w=0,v=C.m(x.H),u=this,t,s,r
var $async$a6F=C.i(function(j,k){if(j===1)return C.j(k,v)
for(;;)switch(w){case 0:t="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.activate"+u.b
s=A
r=x.A
w=2
return C.b(new C.mi(t,B.xi,null,x.q).fk(0,[d,e,f,g,h,i]),$async$a6F)
case 2:s.dQj(r.a(k),t,!0)
return C.k(null,v)}})
return C.l($async$a6F,v)},
Ys(d,e){return this.b1n(d,!1)},
b1n(d,e){var w=0,v=C.m(x.x),u,t=this,s,r,q,p
var $async$Ys=C.i(function(f,g){if(f===1)return C.j(g,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.getToken"+t.b
r=C
q=A
p=x.A
w=3
return C.b(new C.mi(s,B.xi,null,x.q).fk(0,[d,!1]),$async$Ys)
case 3:u=r.bh(q.dQj(p.a(g),s,!0))
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$Ys,v)},
ac7(d){return this.cge(d)},
cge(d){var w=0,v=C.m(x.N),u,t=this,s,r,q,p
var $async$ac7=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.registerTokenListener"+t.b
q=A
p=x.A
w=3
return C.b(new C.mi(s,B.xi,null,x.q).fk(0,[d]),$async$ac7)
case 3:r=q.dQj(p.a(f),s,!1)
r.toString
u=C.bl(r)
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$ac7,v)},
Yk(d){return this.b0V(d)},
b0V(d){var w=0,v=C.m(x.N),u,t=this,s,r,q,p
var $async$Yk=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:s="dev.flutter.pigeon.firebase_app_check_platform_interface.FirebaseAppCheckHostApi.getLimitedUseAppCheckToken"+t.b
q=A
p=x.A
w=3
return C.b(new C.mi(s,B.xi,null,x.q).fk(0,[d]),$async$Yk)
case 3:r=q.dQj(p.a(f),s,!1)
r.toString
u=C.bl(r)
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$Yk,v)}}
A.bmL.prototype={}
A.c2g.prototype={}
A.c2h.prototype={}
A.JR.prototype={
u(d,e){if(e==null)return!1
if(J.bc(e)!==C.aC(this))return!1
return e instanceof A.JR&&e.a==this.a},
gG(d){return C.aU(C.aC(this),C.vW(this.a),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
q(d){var w="<optimized out>#"
if(C.aC(this)===B.fal)return"["+(w+C.dG(this.a))+"]"
return"[ObjectKey "+(w+C.dG(this.a))+"]"}}
A.ag3.prototype={
J(){return new A.aph(C.a([],x.s),C.a([],x.n),D.a_,C.ar(x.jx),null,1,!1)}}
A.aph.prototype={
a2(){var w,v=this
v.a7()
v.e=A.er0(v.a.c)
w=v.mO(v.gbUK())
v.d!==$&&C.bR()
v.d=w},
ah(){this.bb3()
this.aNZ()},
aI(d){var w,v,u,t=this
t.aT(d)
w=d.c
if(!D.b.R(t.a.c,w)){D.c.a9(t.f)
t.w=1}v=t.a
u=v.c
if(w!==u||d.d!==v.d){w=A.er0(u)
t.e=w
v=t.f
u=v.length
w=w.length
if(u>w)D.c.sD(v,w)
t.y=!1}t.aNZ()},
gbua(){return Math.max(0.001,this.a.r.a/1e6)},
gaA1(){var w,v,u=this,t=!0
if(!u.a.d){w=u.f
v=w.length
if(v>=u.e.length)t=v!==0&&u.r-D.c.gam(w)<u.gbua()}return t},
aNZ(){var w=this,v=w.c
v.toString
v=C.bO(v,D.ak)
v=v==null?null:v.ax
if(v===!0){v=w.d
v===$&&C.e()
v.aS(0)
for(v=w.f;v.length<w.e.length;)v.push(w.r-Math.max(0.001,w.a.r.a/1e6))
w.aOq()}else{if(w.gaA1()){v=w.d
v===$&&C.e()
v=v.a==null}else v=!1
if(v){w.x=D.a_
v=w.d
v===$&&C.e()
v.fK(0)}}},
aOq(){var w=this
if(w.y||w.a.d)return
w.y=!0
$.aO.p1$.push(new A.cQQ(w))},
bUL(d){var w,v=this,u=D.k.K((d.a-v.x.a)/1e6,0,0.05)
v.x=d
v.l(new A.cQR(v,u))
if(!v.gaA1()){w=v.d
w===$&&C.e()
w.aS(0)
v.aOq()}},
m(){var w=this.d
w===$&&C.e()
w.m()
this.bb4()},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=C.aw(d).ax,h=d.a0(x.mp)
if(h==null)h=D.hU
w=h.w.c2(k.a.e)
v=w.b
if(v==null)v=i.k3
h=k.f
u=h.length
t=k.r
s=k.a
r=0
for(;;){if(!(r<u&&t-h[r]>=Math.max(0.001,s.r.a/1e6)))break;++r}if(s.d){u=C.bO(d,D.ak)
u=u==null?j:u.ax
q=u!==!0}else q=!1
u=Math.sin(k.r*6)
t=w.r
p=(t==null?14:t)*0.62
t=k.a
s=t.c
t=t.d
o=k.e
o=C.a([C.bD(j,j,j,j,j,j,j,j,j,j,C.bV(o,0,C.cv(r,"count",x.S),C.a3(o).c).hz(0))],x.fq)
for(n=r;n<h.length;++n){m=k.e[n]
l=v.j(v.gr7(v)*D.ce.aa(0,D.k.K((k.r-h[n])/Math.max(0.001,k.a.r.a/1e6),0,1)))
o.push(new C.bq(m,j,j,D.a4,j,j,j,j,j,j,new C.u(!0,l,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j)))}if(q){k.a.toString
o.push(new C.tY(new C.B(AR.a1W,C.eW(D.v,C.v(j,j,D.h,j,j,new C.t(i.b,j,j,j,j,j,D.ag),j,p,j,j,j,j,j,p),j,0.72+0.28*(0.5+0.5*u),j,j),j),D.Hy,j,j))}return C.b5(j,j,j,C.eQ(C.bD(o,j,j,j,j,j,j,j,j,w,j),j,j,j,j,j),!1,j,j,j,j,!0,j,!1,j,j,j,j,j,j,j,j,j,j,j,j,s,j,j,!t,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,D.S,j)}}
A.atV.prototype={
aU(){var w=this
w.ba()
w.dT()
w.b3$.ar(0,w.gdU())},
ah(){var w,v,u,t,s=this
s.b4()
w=s.c
w.toString
s.bS$=A9.fo(w)
w=s.c
w.toString
v=Aa.fv(w)
if(s.b5$&&!v)for(w=s.b3$,w=C.cc(w,w.r,C.N(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b5$=v},
m(){var w=this,v=w.b1$
if(v!=null)v.U(0,w.gdH())
w.b1$=null
w.a_()}}
A.JU.prototype={
P(){return"OrbState."+this.b}}
A.ahF.prototype={
J(){return new A.arI(new C.dz(0,$.aA()),D.a_,C.ar(x.jx),null,1,!1)}}
A.arI.prototype={
ga3A(){var w,v,u=this,t=u.w
if(t===$){w=C.a([],x.n)
for(v=0;v<4;++v)w.push(B.Q3[v]===u.a.c?1:0)
u.w!==$&&C.aW()
u.w=w
t=w}return t},
a2(){var w,v=this
v.a7()
w=v.mO(v.gbZp())
v.d!==$&&C.bR()
v.d=w},
ah(){this.bbC()
this.aQK()},
aI(d){this.aT(d)
this.aQK()},
aQK(){var w,v,u,t=this,s=t.c
s.toString
s=C.bO(s,D.ak)
s=s==null?null:s.ax
if(s===!0){s=t.d
s===$&&C.e()
s.aS(0)
t.f=0
for(w=0;w<4;++w){v=B.Q3[w]
s=t.ga3A()
u=v===t.a.c?1:0
s[v.a]=u}}else{s=t.d
s===$&&C.e()
if(s.a==null){t.x=D.a_
s.fK(0)}}},
bZq(d){var w,v,u,t,s,r,q,p,o,n=this,m=D.k.K((d.a-n.x.a)/1e6,0,0.05)
n.x=d
for(w=-m,v=w*5.5,u=0;u<4;++u){t=B.Q3[u]
s=t===n.a.c?1:0
r=n.ga3A()
q=t.a
p=r[q]
r[q]=p+(s-p)*(1-Math.exp(v))}v=n.a.c
if(!(v===B.Hn||v===B.Ho))o=0
else{v=n.e
o=0.45+0.35*Math.sin(v.a*5.2)*Math.sin(v.a*1.9)}s=D.k.K(o*n.a.r,0,1)
v=n.f
n.f=v+(s-v)*(1-Math.exp(w*(s>v?22:9)))
n.r=n.r+m*(0.5+2.4*n.ga3A()[2]+1.1*n.f)
w=n.e
w.sB(0,w.a+m)},
m(){var w=this.d
w===$&&C.e()
w.m()
w=this.e
w.a4$=$.aA()
w.X$=0
this.bbD()},
A(d){var w,v,u,t=this,s=null,r=t.a
r=r.w.h(0,r.c)
w=t.a
v=w.e
u=t.e
return C.b5(s,s,s,new C.dc(C.cH(s,s,s,new A.aVj(u,t,w.f,u),new C.al(v,v)),s),!1,s,s,s,s,!1,s,!1,s,s,s,s,s,s,s,s,s,s,s,s,r,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,D.S,s)}}
A.aVj.prototype={
bZo(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=C.a([],x.dP)
for(w=0;w<10;++w)k.push(new A.cwH(w,g,h,d,e,f).$0())
v=$.as()
u=C.a([],x.eh)
t=new C.bs(v.r,D.a7,null,null,u)
for(w=0;w<10;w=q){s=k[D.m.a3(w-1+10,10)]
r=k[w]
q=w+1
p=k[q%10]
o=k[(w+2)%10]
if(w===0){v=new C.ci(r.a,r.b)
u.push(v)
n=t.f
if(n!=null)v.by(n)
t.bE()}v=p.a
n=p.b
m=r.a
l=r.b
n=new C.hf(m+(v-s.a)/6,l+(n-s.b)/6,v-(o.a-m)/6,n-(o.b-l)/6,v,n)
u.push(n)
v=t.f
if(v!=null)n.by(v)
t.bE()}t.I(new C.dw())
return t},
aj(b2,b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=e.b.a,a1=b3.f1(D.G),a2=e.c,a3=a2.ga3A(),a4=a3[0],a5=a3[1],a6=a3[2],a7=a3[3],a8=a2.f,a9=a2.r,b0=b3.gdu()/2,b1=b0*(0.6+0.012*Math.sin(a0*1.6)*(a4+a6)-0.07*a6+0.11*a8*a7+0.035*a8*a5)
for(a2=a0*0.55,a3=0.35+0.65*a8,w=a5*a3,a3=a7*a3,v=0;v<3;++v){u=D.k.a3(a2+v/3,1)
t=new A.cwI(e,b2,a1,b1,b0,a8,u)
t.$2(1-u,w)
t.$2(u,a3)}a2=0.12*a8
a3=b1*(1.24+a2)
$.as()
w=C.aE()
t=e.d
s=x.O
w.sdR(new C.js(D.v,0.5,D.P,d,0,C.a([t[0].j(0.34),t[0].j(0)],s),B.cjE,d).dX(0,C.fx(a1,a3)))
b2.aX(a1,a3,w)
r=e.bZo(a1,b1,0.028*a4+0.05*a6+0.13*a8*(a5+a7)+0.03,a9,0)
w=b2.c
J.bG(w.save())
b2.zU(0,r)
a3=C.aE()
a3.r=t[2].gB(0)
b2.b7(r,a3)
for(a3=0.34+0.16*a6,q=a0*0.7,p=1-a6,o=a1.a,n=a1.b,m=0.12*a6,v=0;v<3;){l=a9*(0.9+0.25*v)+v*2.1
k=b1*(a3+0.1*Math.sin(q+v))
j=new C.x(o+Math.cos(l)*k,n+Math.sin(l*(1-0.18*v*p))*k)
i=b1*(1-0.13*v-m+a2)
h=new C.cI(D.aH,D.ay,D.aP,D.aS,D.aK);++v
g=v%2
h.sdR(new C.js(D.v,0.5,D.P,d,0,C.a([t[g].j(0.95),t[g].j(0)],s),d,d).dX(0,C.fx(j,i)))
b2.aX(j,i,h)}f=C.fx(a1.an(0,new C.x(b1*0.32,b1*0.42)),b1*0.72)
a2=f.gbt()
a3=C.aE()
a3.sdR(new C.js(D.v,0.5,D.P,d,0,C.a([D.f.j(0.5),D.f.j(0)],s),d,d).dX(0,f))
b2.aX(a2,(f.c-f.a)/2,a3)
w.restore()},
bm(d){return d.d!==this.d}}
A.aui.prototype={
aU(){var w=this
w.ba()
w.dT()
w.b3$.ar(0,w.gdU())},
ah(){var w,v,u,t,s=this
s.b4()
w=s.c
w.toString
s.bS$=A9.fo(w)
w=s.c
w.toString
v=Aa.fv(w)
if(s.b5$&&!v)for(w=s.b3$,w=C.cc(w,w.r,C.N(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b5$=v},
m(){var w=this,v=w.b1$
if(v!=null)v.U(0,w.gdH())
w.b1$=null
w.a_()}}
A.azx.prototype={
q(d){return this.a}}
A.Zg.prototype={
q(d){return this.a}}
A.bAi.prototype={
F4(d){var w,v,u=this
if(isNaN(d))return u.fy.z
w=d==1/0||d==-1/0
if(w){w=D.k.guw(d)?u.a:u.b
return w+u.fy.y}w=D.k.guw(d)?u.a:u.b
v=u.k2
v.a+=w
w=Math.abs(d)
if(u.x)u.bvP(w)
else u.ahZ(w)
w=D.k.guw(d)?u.c:u.d
w=v.a+=w
v.a=""
return w.charCodeAt(0)==0?w:w},
bvP(d){var w,v,u,t=this
if(d===0){t.ahZ(d)
t.aEr(0)
return}w=D.k.dr(Math.log(d)/$.eg7())
v=d/Math.pow(10,w)
u=t.z
if(u>1&&u>t.Q)while(D.m.a3(w,u)!==0){v*=10;--w}else{u=t.Q
if(u<1){++w
v/=10}else{--u
w-=u
v*=Math.pow(10,u)}}t.ahZ(v)
t.aEr(w)},
aEr(d){var w,v=this,u=v.fy,t=v.k2,s=t.a+=u.w
if(d<0){d=-d
u=t.a=s+u.r}else if(v.w){u=s+u.f
t.a=u}else u=s
s=v.ch
w=D.m.q(d)
if(v.k4===0)t.a=u+D.b.aQ(w,s,"0")
else v.bU7(s,w)},
aEc(d){var w
if(D.k.guw(d)&&!D.k.guw(Math.abs(d)))throw C.y(C.d4("Internal error: expected positive number, got "+C.n(d),null))
w=D.k.dr(d)
return w},
bR7(d){if(d==1/0||d==-1/0)return $.e5E()
else return D.k.a6(d)},
ahZ(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0={}
a0.a=null
a0.b=d.at
a0.c=d.ay
w=a1==1/0||a1==-1/0
if(w){a0.a=D.k.ab(a1)
v=0
u=0
t=0}else{w={}
s=d.aEc(a1)
a0.a=s
r=a1-s
w.a=r
if(D.k.ab(r)!==0){a0.a=a1
w.a=0}new A.bAm(a0,w,d,a1).$0()
t=C.ef(Math.pow(10,a0.b))
q=t*d.dx
p=D.k.ab(d.bR7(w.a*q))
if(p>=q){a0.a=a0.a+1
p-=q}else if(A.elp(p)>A.elp(D.m.ab(d.aEc(w.a*q))))w.a=p/q
u=D.m.hH(p,t)
v=D.m.a3(p,t)}s=a0.a
if(typeof s=="number"&&s>$.e5E()){o=D.k.eu(Math.log(s)/$.eg7())-$.eAv()
n=D.k.a6(Math.pow(10,o))
if(n===0)n=Math.pow(10,o)
m=D.b.aY("0",D.m.ab(o))
s=D.k.ab(s/n)}else m=""
l=u===0?"":D.m.q(u)
k=d.bGH(s)
j=k+(k.length===0?l:D.b.aQ(l,d.dy,"0"))+m
i=j.length
if(a0.b>0)h=a0.c>0||v>0
else h=!1
if(i!==0||d.Q>0){j=D.b.aY("0",d.Q-i)+j
i=j.length
for(w=d.k2,g=d.k4,f=0;f<i;++f){e=C.fi(j.charCodeAt(f)+g)
w.a+=e
d.bxn(i,f)}}else if(!h)d.k2.a+=d.fy.e
if(d.r||h)d.k2.a+=d.fy.b
if(h)d.bvQ(D.m.q(v+t),a0.c)},
bGH(d){var w
if(d===0)return""
w=J.a_(d)
return D.b.R(w,"-")?D.b.aw(w,1):w},
bvQ(d,e){var w,v,u,t,s=d.length,r=e+1
for(;;){w=s-1
if(!(d.charCodeAt(w)===$.egp()&&s>r))break
s=w}for(r=this.k2,v=this.k4,u=1;u<s;++u){t=C.fi(d.charCodeAt(u)+v)
r.a+=t}},
bU7(d,e){var w,v,u,t,s
for(w=e.length,v=d-w,u=this.fy.e,t=this.k2,s=0;s<v;++s)t.a+=u
for(v=this.k4,s=0;s<w;++s){u=C.fi(e.charCodeAt(s)+v)
t.a+=u}},
bxn(d,e){var w,v=this,u=d-e
if(u<=1||v.e<=0)return
w=v.f
if(u===w+1)v.k2.a+=v.fy.c
else if(u>w&&D.m.a3(u-w,v.e)===1)v.k2.a+=v.fy.c},
q(d){return"NumberFormat("+this.fx+", "+C.n(this.fr)+")"}}
A.aEG.prototype={}
A.bAj.prototype={
bLR(){var w,v,u,t,s,r,q,p,o,n=this,m=n.f
m.b=n.a3S()
w=n.bM1()
m.d=n.a3S()
v=n.b
if(v.cw()===";"){++v.b
m.a=n.a3S()
for(u=w.length,t=v.a,s=t.length,r=0;r<u;r=q){q=r+1
p=D.b.Z(w,r,Math.min(q,u))
r=v.b
o=r+1
if(D.b.Z(t,r,Math.min(o,s))!==p&&r<s)throw C.y(C.eN("Positive and negative trunks must be the same",w,null))
v.b=o}m.c=n.a3S()}else{m.a=m.a+m.b
m.c=m.d+m.c}if(n.c)if(m.ay==null){v=$.eE9()
u=v.h(0,n.e.toUpperCase())
if(u==null){v=v.h(0,"DEFAULT")
v.toString}else v=u
m.ay=v}v=m.ay
if(v!=null)m.x=m.y=v},
a3S(){var w,v,u,t=new C.eB(""),s=this.w=!1,r=this.b,q=r.a,p=q.length
for(;;){if(this.cej(t)){w=r.b
v=w+1
u=D.b.Z(q,w,Math.min(v,p))
r.b=v
v=u.length!==0
w=v}else w=s
if(!w)break}s=t.a
return s.charCodeAt(0)==0?s:s},
cej(d){var w,v,u,t=this,s=t.b
if(s.b>=s.a.length)return!1
w=s.cw()
if(w==="'"){v=s.lH(2)
if(v.length===2&&v[1]==="'"){++s.b
d.a+="'"}else t.w=!t.w
return!0}if(t.w)d.a+=w
else switch(w){case"#":case"0":case",":case".":case";":return!1
case"\xa4":d.a+=t.d
break
case"%":s=t.f
u=s.e
if(u!==1&&u!==100)throw C.y(B.a2U)
s.e=100
d.a+=t.a.d
break
case"\u2030":s=t.f
u=s.e
if(u!==1&&u!==1000)throw C.y(B.a2U)
s.e=1000
d.a+=t.a.x
break
default:d.a+=w}return!0},
bM1(){var w,v,u,t,s,r=this,q=new C.eB(""),p=r.b,o=p.a,n=o.length,m=!0
for(;;){w=p.b
if(!(D.b.Z(o,w,Math.min(w+1,n)).length!==0&&m))break
m=r.cer(q)}p=r.z
if(p===0&&r.y>0&&r.x>=0){v=r.x
if(v===0)v=1
r.Q=r.y-v
r.y=v-1
p=r.z=1}u=r.x
if(!(u<0&&r.Q>0)){if(u>=0){n=r.y
n=u<n||u>n+p}else n=!1
n=n||r.as===0}else n=!0
if(n)throw C.y(C.eN('Malformed pattern "'+o+'"',null,null))
o=r.y
p=o+p
t=p+r.Q
n=r.f
w=u>=0
s=w?t-u:0
n.x=s
if(w){p-=u
n.y=p
if(p<0)n.y=0}p=n.w=(w?u:t)-o
if(n.ax){n.r=o+p
if(s===0&&p===0)n.w=1}p=Math.max(0,r.as)
n.Q=p
if(!r.r)n.z=p
n.as=u===0||u===t
p=q.a
return p.charCodeAt(0)==0?p:p},
cer(d){var w,v,u,t,s,r=this,q=null,p=r.b,o=p.cw()
switch(o){case"#":if(r.z>0)++r.Q
else ++r.y
w=r.as
if(w>=0&&r.x<0)r.as=w+1
break
case"0":if(r.Q>0)throw C.y(C.eN('Unexpected "0" in pattern "'+p.a,q,q));++r.z
w=r.as
if(w>=0&&r.x<0)r.as=w+1
break
case",":w=r.as
if(w>0){r.r=!0
r.f.z=w}r.as=0
break
case".":if(r.x>=0)throw C.y(C.eN('Multiple decimal separators in pattern "'+p.q(0)+'"',q,q))
r.x=r.y+r.z+r.Q
break
case"E":d.a+=o
w=r.f
if(w.ax)throw C.y(C.eN('Multiple exponential symbols in pattern "'+p.q(0)+'"',q,q))
w.ax=!0
w.f=0;++p.b
if(p.cw()==="+"){v=p.cg_(0)
d.a+=v
w.at=!0}for(v=p.a,u=v.length;t=p.b,s=t+1,t=D.b.Z(v,t,Math.min(s,u)),t==="0";){p.b=s
d.a+=t;++w.f}if(r.y+r.z<1||w.f<1)throw C.y(C.eN('Malformed exponential pattern "'+p.q(0)+'"',q,q))
return!1
default:return!1}d.a+=o;++p.b
return!0}}
A.bRQ.prototype={
cg_(d){var w=this.lH(1);++this.b
return w},
lH(d){var w=this.a,v=this.b
return D.b.Z(w,v,Math.min(v+d,w.length))},
cw(){return this.lH(1)},
q(d){return this.a+" at "+this.b}}
A.yT.prototype={
P(){return"PluralCase."+this.b}}
A.aI_.prototype={
q(d){return"Synchronous validation requires the schema at "+this.a.q(0)+", which is not registered. Add it to the SchemaRegistry, or use the asynchronous Schema.validate to fetch it."},
$ibF:1}
A.pb.prototype={
P(){return"JsonType."+this.b}}
A.bKX.prototype={}
A.bKY.prototype={}
A.bKZ.prototype={
b1r(d){var w,v
for(w=this.b,w=new C.bx(w,C.N(w).i("bx<1,2>")).gT(0);w.t();){v=w.d
v.toString
if($.b8o().$2(v.b,d))return v.a}return null},
bPb(d,e){A.euG(d,e,new A.bL0(this))},
bx0(d,e){var w
if(!d.gVY()||d.glD().length===0)return e
w=d.glD()
if(D.b.R(w,"/"))return this.bQ4(e,w)
else return this.bv7(w,e)},
bQ4(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=D.b.aw(e,1).split("/")
for(w=k.length,v=x.j,u=x.f,t=x.G,s=d,r=0;r<w;++r){q=k[r]
p=C.kY(q,0,q.length,D.aZ,!1)
p=C.a4(p,"~1","/")
o=C.a4(p,"~0","~")
if(t.b(s)){p=J.df(s)
if(!p.W(s,o))return l
s=p.h(s,o)}else if(u.b(s)&&J.eT(s,o))s=J.r(s,o)
else if(v.b(s)&&C.ba(o,l)!=null){n=C.eS(o,l,l)
p=J.Q(s)
if(n<p.gD(s))s=p.h(s,n)
else return l}else return l}if(t.b(s))return s
else if(u.b(s))return t.a(s)
else if(C.hH(s)){w=x.N
v=x.X
if(s)m=C.J(w,v)
else{u=x.z
m=C.a7(["not",C.J(u,u)],w,v)}return m}return l},
bv7(d,e){var w={}
w.a=null
new A.bL_(w,C.ar(x.G),d).$2$isRootOfResource(e,!0)
return w.a}}
A.ahu.prototype={
aLs(d){var w,v=d.FQ(),u=this.r
if(u.W(0,v)){u.h(0,v)
return null}u=this.d
v=d.FQ()
w=u.b.h(0,v)
if(w==null)C.ay(new A.aI_(v))
return u.bx0(d,w)},
anS(d){var w=this
return new A.ahu(w.a,w.b,d,w.d,w.e,w.f,w.r)},
aQS(d){var w=this
return new A.ahu(w.a,w.b,w.c,w.d,d,w.f,w.r)}}
A.hv.prototype={
P(){return"ValidationErrorType."+this.b}}
A.mP.prototype={
c2(d){var w=this.a.lf(d.a)
return A.e6q(this.b.lf(d.b),w)},
aXg(d){var w,v,u,t=C.hq(this.a,x.N),s=C.hq(this.b,x.S)
for(w=d.length,v=0;v<d.length;d.length===w||(0,C.K)(d),++v){u=d[v]
t.v(0,u.a)
s.v(0,u.b)}return A.e6q(s,t)},
q(d){var w=this.a,v=this.b
return"Annotations(keys: "+w.gD(w)+", items: "+v.gD(v)+")"}}
A.tW.prototype={}
A.RC.prototype={$ibF:1}
A.a8g.prototype={
Wh(){var w,v,u,t,s,r,q,p=this,o=p.r&=4294967293
if((o&1)!==0)return!1
if((o&36)===32)return!0
o&=4294967291
p.r=o
t=p.f
s=$.e_K
if(t===s)return!0
p.f=s
p.r=o|1
if(p.z>0&&!p.aXp()){p.r&=4294967294
return!0}r=$.o2
try{p.aYe()
$.o2=p
w=p.a.$0()
o=!0
if(p.x)if((p.r&16)===0){o=p.y
o===$&&C.e()
o=!J.E(o,w)||p.z===0}if(o){p.y=w
p.x=!0
p.r&=4294967279;++p.z}}catch(q){v=C.a2(q)
u=C.ak(q)
p.w=new A.RC(v,u)
p.r|=16;++p.z}$.o2=r
p.aSo()
p.r&=4294967294
return!0},
Zh(d){var w,v,u=this
if(u.um$==null){u.r|=36
for(w=u.nH$;w!=null;w=w.c){v=w.a
v===$&&C.e()
v.Zh(w)}}u.aWi(d)},
XO(d){var w,v=this
if(v.um$!=null){v.avg(d)
if(v.um$==null){v.r&=4294967263
for(d=v.nH$;d!=null;d=d.c){w=d.a
w===$&&C.e()
w.XO(d)}}}},
arB(){var w,v=this.r
if((v&2)===0){this.r=v|6
for(w=this.um$;w!=null;w=w.f){v=w.d
v===$&&C.e()
v.arB()}}},
gB(d){var w,v,u=this
if((u.r&1)!==0)A.e5a()
w=u.m0()
u.Wh()
if(w!=null)w.r=u.z
if((u.r&16)!==0){v=u.w
v.toString
A.eeM(v)}v=u.y
v===$&&C.e()
return v},
ln(d,e){return this.adU(e)},
gbJ(d){return this.c},
gatH(){return this.d},
gatf(){return this.e},
gaUR(){return this.r},
gxz(d){return this.z}}
A.aOI.prototype={}
A.ajd.prototype={}
A.aAd.prototype={
aop(){var w,v,u=this,t=u.fK(0)
try{if((u.e&8)!==0)return
v=u.a
if(v==null)return
w=v.$0()
if(x.gY.b(w))u.c=w}finally{t.$0()}},
fK(d){var w,v=this,u=v.e
if((u&1)!==0)A.e5a()
u|=1
v.e=u
v.e=u&4294967287
v.aSn()
v.aYe()
$.xH=$.xH+1
w=$.o2
$.o2=v
return new A.bkx(v,w)},
arB(){var w=this,v=w.e
if((v&2)===0){w.e=v|2
w.d=$.dWj
$.dWj=w}},
m(){if(((this.e|=8)&1)===0)this.apK()},
$0(){var w
try{this.aop()}catch(w){this.m()
throw w}return this.gev()},
aSn(){var w,v,u=this,t=u.c
u.c=null
if(t!=null){$.xH=$.xH+1
w=$.o2
$.o2=null
try{t.$0()}catch(v){u.e=u.e&4294967294
u.e=u.e|8
u.apK()
throw v}finally{$.o2=w
A.dZr()}}},
apK(){var w,v,u=this
for(w=u.nH$;w!=null;w=w.c){v=w.a
v===$&&C.e()
v.XO(w)}u.nH$=u.a=null
u.aSn()},
gaUR(){return this.e},
gbJ(d){return this.f}}
A.aQJ.prototype={}
A.aJ4.prototype={}
A.aJ5.prototype={}
A.bcw.prototype={}
A.aDM.prototype={
aXp(){var w,v,u,t
for(w=this.nH$;w!=null;w=w.c){v=w.a
v===$&&C.e()
v=v.gxz(v)
u=w.r
u===$&&C.e()
t=!0
if(v===u)if(w.a.Wh()){v=w.a
v=v.gxz(v)!==w.r}else v=t
else v=t
if(v)return!0}return!1},
aYe(){var w,v,u,t
for(w=this.nH$;w!=null;w=t){v=w.a
v===$&&C.e()
u=v.Lh$
if(u!=null)w.w=u
v.Lh$=w
w.r=-1
t=w.c
if(t==null){this.nH$=w
break}}},
aSo(){var w,v,u,t,s=this.nH$
for(w=null;s!=null;s=v){v=s.b
u=s.r
u===$&&C.e()
if(u===-1){u=s.a
u===$&&C.e()
u.XO(s)
if(v!=null)v.c=s.c
u=s.c
if(u!=null)u.b=v}else w=s
u=s.a
u===$&&C.e()
t=s.w
u.Lh$=t
if(t!=null)s.w=null}this.nH$=w}}
A.bzO.prototype={}
A.rv.prototype={
gB(d){return C.ay(C.f9(null))},
gbJ(d){return null},
gatH(){return null},
gatf(){return null},
q(d){return J.a_(this.gB(this))},
aJ(){return this.gB(this)},
$0(){return this.gB(this)},
cw(){var w,v=$.o2
$.o2=null
try{w=this.gB(this)
return w}finally{$.o2=v}},
ln(d,e){return C.ay(C.f9(null))},
Zh(d){return C.ay(C.f9(null))},
XO(d){return C.ay(C.f9(null))},
aWi(d){var w=this.um$
if(w!==d&&d.e==null){d.f=w
if(w!=null)w.e=d
else A.eyK(new A.bFX(this))
this.um$=d}},
gxz(d){return C.ay(C.f9(null))},
Wh(){return C.ay(C.f9(null))},
m0(){var w,v,u,t,s=this,r=$.o2
if(r==null)return null
w=s.Lh$
if(w!=null){v=w.d
v===$&&C.e()
v=v!==r}else v=!0
if(v){u=new A.bzO()
u.r=0
u.a=s
v=u.b=r.nH$
u.d=r
u.w=w
if(v!=null)v.c=u
s.Lh$=r.nH$=u
if((r.gaUR()&32)!==0)s.Zh(u)
return u}else{v=w.r
v===$&&C.e()
if(v===-1){w.r=0
v=w.c
if(v!=null){v.b=w.b
t=w.b
if(t!=null)t.c=v
v=r.nH$
w.b=v
w.c=null
r.nH$=v.c=w}return w}}return null},
adU(d){return A.ej5(new A.bFY(this,d),null).$0()},
avg(d){var w,v,u,t=this.um$
if(t!=null){w=d.e
v=d.f
if(w!=null){w.f=v
d.e=null}u=v==null
if(!u){v.e=w
d.f=null}if(d===t){this.um$=v
if(u)A.eyK(new A.bFZ(this))}}}}
A.Ft.prototype={
Wh(){return!0},
Zh(d){this.aWi(d)},
XO(d){this.avg(d)},
ln(d,e){return this.adU(e)},
gB(d){var w,v=this.m0()
if(v!=null)v.r=this.x
w=this.w
w===$&&C.e()
return w},
ms(d,e){var w=this.w
w===$&&C.e()
w=!J.E(e,w)
if(w){this.ca7(e)
return!0}return!1},
ca7(d){var w,v,u=this
if($.b6F>100)A.e5a()
A.fau(u)
u.w=d
u.f=!0;++u.x
$.e_K=$.e_K+1
$.xH=$.xH+1
try{for(w=u.um$;w!=null;w=w.f){v=w.d
v===$&&C.e()
v.arB()}}finally{A.dZr()}},
gbJ(d){return this.b},
gatH(){return this.c},
gatf(){return this.d},
gxz(d){return this.x}}
A.aoW.prototype={}
var z=a.updateTypes(["yT()","C(U<c,S?>)","h(A,ns<k5>,U<c,S?>,h(ns<k5>))","iG(U<c,@>)","a6<~>()","C(ju)","c(km)","C(c)","~()","c(c)","C(km)","C(U<c,@>,ls)","S?(c,U<c,@>,ls)","~(pW)","lo(lo)","L<h1>(L<h1>,ju)","S?(c,U<c,@>,ls)(c)","ig?()","C(S?)","S?(S?)","C(mL)","S?(U<c,@>,ls)","M<E8>(c)","~(mK)","~(c)","C(tc)","U<c,@>(tc)","C(tQ<k5>)","~(aP)","c(Zg)","C(pb)","p(S?)","iG(iG)","U<c,uy>()","~(c,uy)","uy()","L<Fg>()","~(c,a1Q)","aeq()","S?(U<c,@>,ls)(c(S?,U<c,@>))","m0<S?>(S?)","a6<~>([e6i?])","L<oe>(S?)","oe(@)","C(iG?)","iG?(+pending,value(C,S?))","c(U<c,@>,ls)","~(ig)","~(c,c?,ls)","is<lq,lW>(is<lq,lW>,ehS)","~(ns<k5>?)","h?(A,ns<k5>)","Qs(ns<k5>)","pY()","a6<~>?(U<c,@>,ls)","C(km,L<mL>)","p(tc,tc)","C(l7)","km(It)","cu<c>(M<lq>,M<lW>,U<c,S?>?)","~(rF)","~(l7)","Uv(A)","a2N(A)","~(@)","a6<c>({instrucaoSistema!c,pedido!c})","~(tQ<k5>)","M<c>(c)","ih(A)","c(l7)","C(nI)","C(vr)","c(vr)","S(nI)","SW()","Y7(S)","0&(S,dy)","IY()","a6<~>(IY)","a4F()","Qj()","C(km,km)","p(+(p,pW),+(p,pW))","C(is<lq,lW>)","pb(@)","c(pb)","C(hv)","U<c,S?>(mL)","C(c,CU<Ft<S?>>)","c(S?)","C(+(c,ld),CU<rv<S?>>)","a6<S?>(Pw)","a2S(lW)","c(is<lq,lW>)","~(S?)","C(ve)","+(p,C)(ns<k5>)","p(h1,h1)","C(c[C,C])","a6<zN>()","a6<c>(lX,c)","Qm(S?)","X_(S?)","Yb(S?)","PE?(S?)","a1w(S?)","nI(S?)","Oo(S?)","Rl(S?)","C(c?)","c(c?)","S?(U<c,@>,ls)(iG(U<c,@>))","L<XO>()","a6<+logado,premium(C,C?)>()","U<c,S?>(yc)"])
A.c4T.prototype={
$2(d,e){d=d+e&536870911
d=d+((d&524287)<<10)&536870911
return d^d>>>6},
$S:44}
A.c4U.prototype={
$1(d){d=d+((d&67108863)<<3)&536870911
d^=d>>>11
return d+((d&16383)<<15)&536870911},
$S:67}
A.c4V.prototype={
$1(d){var w,v,u,t,s,r,q
for(w=this.a,v=this.b,u=v.c-1,v=v.b;t=w.a,t<d;){t=w.c
if(t<0){w.c=t-1
s=0
r=16}else{s=v[t]
r=t===u?D.m.gEc(s):16;--w.c}w.b=D.m.p7(w.b,r)+s
w.a+=r}v=w.b
t-=d
q=D.m.Zb(v,t)
w.b=v-D.m.p7(q,t)
w.a=t
return q},
$S:67}
A.c4W.prototype={
$0(){var w,v,u,t,s
for(w=this.a,v=w.$flags|0,u=1,t=0;t<8;++t){if(u===0)break
s=w[t]+u
v&2&&C.bu(w)
w[t]=s&255
u=s>>>8}},
$S:0}
A.blF.prototype={
$1(d){return this.a.$2(d,this.b)},
$S:1110}
A.cK_.prototype={
$0(){return this.a.bOz(this.b)},
$S:233}
A.cJZ.prototype={
$0(){return this.a.bOy(this.c,this.b)},
$S:295}
A.cK0.prototype={
$0(){return this.b.bCx(this.a.a)},
$S:295}
A.bBO.prototype={
$0(){var w,v=this.c,u=this.a,t=u.a
if(t==null){w=A.emu(this.b.gu3(),!1)
u.a=w
v=w}else v=t
return v},
$S:z+38}
A.bBN.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=C.a([],x.fF),a8=x.N,a9=C.ar(a8),b0=C.ar(a8)
a8=a6.a
i=a8.cio(a6.c)
w=i
try{for(h=w,g=h.length,f=a6.d,e=0;e<h.length;h.length===g||(0,C.K)(h),++e){v=h[e]
u=v
t=null
s=!1
r=null
q=!1
if(u instanceof A.GB){J.b6(a7,v)
continue}p=null
o=null
d=!1
if(u instanceof A.Kg){if(s)a0=t
else{s=!0
a1=u.a
t=a1
a0=a1}if(typeof a0=="string"){if(s)a2=t
else{s=!0
a1=u.a
t=a1
a2=a1}p=a2
if(q)d=r
else{q=!0
a3=u.b
r=a3
d=a3}d=C.hH(d)
if(d){if(q)a4=r
else{q=!0
a3=u.b
r=a3
a4=a3}o=a4}}}if(d){n=a8.c27(p)
m=f.$0().by(n)
J.e0(a9,m)
if(!o)J.e0(b0,m)
J.b6(a7,new A.a60(n))}}}catch(a5){l=C.a2(a5)
a8=l
if(a8 instanceof A.ig)$.egd().n(0,a8,C.fM(a7,x.dR))
throw a5}k=a9.c7(b0)
try{if(J.c_(k))a6.d.$0().aSj(k)}catch(a5){j=C.a2(a5)
a8=j
h=x.bm
h=C.I(new C.ed(a7,h),h.i("M.E"))
if(a8 instanceof A.ig)$.egd().n(0,a8,C.fM(h,x.dR))
throw a5}if(b0.a!==0)a6.d.$0().aXb(b0)
return a7},
$S:z+36}
A.beQ.prototype={
$2(d,e){return e.aa(0,d)},
$S:z+49}
A.b8z.prototype={
$2(d,e){return J.Au(e,new A.b8A(d))},
$S:z+55}
A.b8A.prototype={
$1(d){return A.HG(this.a.c,d.a)},
$S:z+20}
A.b8B.prototype={
$1(d){return this.b.$2(d,this.a.a)},
$S:z+10}
A.dVP.prototype={
$1(d){return d.length!==0},
$S:1}
A.e3F.prototype={
$1(d){return d.c},
$S:z+6}
A.dP5.prototype={
$1(d){return A.avg(C.a([d.a],x.Q))},
$S:z+58}
A.dP4.prototype={
$2(d,e){return A.HG(d.c,e.c)},
$S:z+81}
A.dP3.prototype={
$1(d){return this.a.$2(this.b,d)},
$S:z+10}
A.dYj.prototype={
$1(d){return A.HG(d.c,this.a.c)},
$S:z+10}
A.dYk.prototype={
$1(d){return d.gYL()},
$S:z+6}
A.bJt.prototype={
$0(){var w,v,u,t,s
for(w=this.b,v=this.a,u=this.c,t=0;t<w.length;++t){s=v.bhZ(w,t)
if(s!=null)u.E(0,s)}},
$S:12}
A.bJu.prototype={
$0(){var w=this.a,v=this.b,u=A.epa(!0,!1,v),t=w.a,s=C.N(t).i("bo<1>"),r=s.i("M.E")
w=w.gbP3()
A.evk(C.ct(new C.bo(t,s),r),w,u,"root")
return A.evK(C.ct(new C.bo(t,s),r),w,!1,null,v)},
$S:480}
A.bJv.prototype={
$1(d){return!this.a.w.k(0,d)},
$S:1}
A.bJ7.prototype={
$0(){var w=this
return A.ebi(new A.bJ8(w.a,w.b,w.c,w.d))},
$S:0}
A.bJ8.prototype={
$0(){var w,v=this,u=v.a.e
u===$&&C.e()
w=v.b
u.c1B(w,v.c&&v.d==null)
A.evl(w.aJ())},
$S:0}
A.bJo.prototype={
$0(){return this.a.w.H(0,this.b)},
$S:0}
A.bJp.prototype={
$0(){return this.a.w.E(0,this.b)},
$S:0}
A.bJq.prototype={
$0(){return this.a.x.H(0,this.b)},
$S:0}
A.bJr.prototype={
$0(){return this.a.x.E(0,this.b)},
$S:0}
A.bJj.prototype={
$0(){return this.a.z.H(0,this.b)},
$S:0}
A.bJk.prototype={
$0(){var w,v,u,t,s
for(w=this.a,v=w.length,u=this.b,t=J.d0(u),s=0;s<w.length;w.length===v||(0,C.K)(w),++s)t.H(u,w[s])},
$S:0}
A.bJl.prototype={
$0(){return this.a.y.H(0,this.b)},
$S:0}
A.bJm.prototype={
$0(){return this.a.kh(this.b)},
$S:0}
A.bJh.prototype={
$0(){var w=this.c
this.a.y.n(0,this.b,w)
return w},
$S:0}
A.bJi.prototype={
$0(){var w=this.c
this.a.z.n(0,this.b,w)
return w},
$S:0}
A.bJn.prototype={
$0(){var w=this.a.e
w===$&&C.e()
return w.aYk(this.b,B.azK)},
$S:0}
A.bJs.prototype={
$0(){return this.b.a8i(this.a.a)},
$S:0}
A.bJd.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f="Pattern matching error",e=g.a.e
e===$&&C.e()
e=e.a.a.h(0,g.b)
w=e==null?null:e.Q
if(w==null)return
v=C.a([],x.is)
for(e=g.c,u=C.a3(e).i("dZ<1>"),e=new C.dZ(e,u),e=new C.b9(e,e.gD(0),u.i("b9<at.E>")),t=g.d,s=w.a,u=u.i("at.E"),r=x.N,q=x.z;e.t();){p=e.d
if(p==null)p=u.a(p)
o=p.b
n=p.a
m=s.h(0,n)
if(o==null)w.acf(n)
else if(m!=null&&m.b===o.b&&m.c==o.c){if(m===o&&m.e===p.c)continue
m.scbY(0,p.e)
m.e=C.bQ(p.d,r,q)
m.f.m5(m)}else{w.acf(n)
v.push(new C.W(t.h(0,n),A.eig(n,o.b,p.d,o.c,p.e)))}}e=C.a([],x.c7)
for(u=v.length,l=0;l<v.length;v.length===u||(0,C.K)(v),++l){t=v[l]
k=t.a
j=null
i=t.b
j=i
if(k!=null)e.push(new C.W(k,j))}D.c.bg(e,new A.bJc())
w.c9W(e)
for(e=v.length,l=0;l<v.length;v.length===e||(0,C.K)(v),++l){u=v[l]
j=null
h=u.b
j=h
if(u.a==null)w.aR6(j)}w.chk(g.e)},
$S:0}
A.bJc.prototype={
$2(d,e){return D.m.ac(d.a,e.a)},
$S:z+82}
A.bJe.prototype={
$0(){var w=this.a.e
w===$&&C.e()
w=w.a.a.h(0,this.b)
return w==null?null:w.z.Bo(0,"/",this.c)},
$S:0}
A.bJf.prototype={
$0(){var w,v,u,t,s,r=this,q=r.b.e
q===$&&C.e()
q=q.a.a.h(0,r.c)
w=q==null?null:q.z
if(w==null)return
q=r.d
v=C.I(q,x.N)
u=r.e
v.push(u)
t=A.euA(v)
s=w.h1(0,A.euA(q))
if(x.j.b(s)){q=r.a
if(q.b)w.Bo(0,t,q.a)
else{q=J.Q(s)
v=r.f
if(q.gD(s)>v){w.Bo(0,t,null)
q.sD(s,v)}}}else if(x.G.b(s)){q=r.a
w.Bo(0,t,q.a)
if(q.b&&q.a==null)J.bn(s,u,null)
q=q.c
if(q!=null)A.f0l(s,u,q)}},
$S:0}
A.bJg.prototype={
$0(){var w=this.c
this.b.ao2(w)
this.a.as.H(0,w)},
$S:0}
A.bJ9.prototype={
$1(d){return d.a===this.a},
$S:z+83}
A.bJa.prototype={
$1(d){return d.a},
$S:z+93}
A.bJ6.prototype={
$1(d){return A.dTT(d)===this.a},
$S:z+20}
A.bJb.prototype={
$1(d){return"'"+d+"'"},
$S:6}
A.dU1.prototype={
$1(d){var w=C.a4(d,"~","~0")
return C.a4(w,"/","~1")},
$S:6}
A.dQ6.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.dYt.prototype={
$1(d){return d instanceof A.iG?d.aJ():J.a_(d)},
$S:1114}
A.e_0.prototype={
$1(d){return x.f.b(d)},
$S:19}
A.e_1.prototype={
$0(){var w=this.a
return new C.ab(w,new A.e__(),C.a3(w).i("ab<1,c>")).hz(0)},
$S:42}
A.e__.prototype={
$1(d){return A.xJ(x.a.b(d)?d.gB(d):d)},
$S:103}
A.dWg.prototype={
$1(d){return new A.dWh(this.a,d)},
$S:z+111}
A.dWh.prototype={
$2(d,e){return this.a.$1(this.b.$1(d))},
$S:z+21}
A.dWe.prototype={
$1(d){return new A.dWf(d)},
$S:z+39}
A.dWf.prototype={
$2(d,e){return this.a.$2(J.r(d,"value"),d)},
$S:z+46}
A.dW4.prototype={
$1(d){var w,v=J.r(d,"value"),u=!0
if(v!=null){w=J.fV(v)
if(!w.u(v,"")){v=x.j.b(v)&&w.gae(v)
u=v}}return u?new A.iG(!1,"This field is required.",null,null):B.wJ},
$S:z+3}
A.dW5.prototype={
$1(d){var w=J.Q(d)
return A.fdZ(w.h(d,"value"),w.h(d,"pattern"))},
$S:z+3}
A.dW6.prototype={
$1(d){var w=J.Q(d)
return A.fdW(w.h(d,"value"),w.h(d,"min"),w.h(d,"max"))},
$S:z+3}
A.dW7.prototype={
$1(d){var w=J.Q(d)
return A.fdX(w.h(d,"value"),w.h(d,"min"),w.h(d,"max"))},
$S:z+3}
A.dW8.prototype={
$1(d){var w,v=J.r(d,"value")
if(typeof v=="string"){w=$.eCr()
v=w.b.test(v)}else v=!1
return v?B.wJ:B.fbE},
$S:z+3}
A.dW9.prototype={
$2(d,e){return A.f6u(J.r(d,"value"),e)},
$S:z+21}
A.dWa.prototype={
$2(d,e){return A.f9n(J.r(d,"url"),this.a)},
$S:z+54}
A.dWb.prototype={
$2(d,e){return J.Au(A.etq("and",J.r(d,"values")),this.a)},
$S:z+11}
A.dWc.prototype={
$2(d,e){return J.iS(A.etq("or",J.r(d,"values")),this.a)},
$S:z+11}
A.dWd.prototype={
$2(d,e){return!this.a.$1(J.r(d,"value"))},
$S:z+11}
A.e3G.prototype={
$1(d){return"en_US"},
$S:6}
A.dQn.prototype={
$1(d){var w=this.a.b[d]
if(w==null)w=null
else{w=w
w.toString
w=C.eS(w,null,null)}return w},
$S:1115}
A.dU0.prototype={
$2(d,e){return D.b.aQ(D.m.q(d),e,"0")},
$1(d){return this.$2(d,2)},
$S:1116}
A.dZZ.prototype={
$1(d){return D.b.aQ(D.m.q(d),2,"0")},
$S:34}
A.dZY.prototype={
$1(d){var w,v=this,u=d.h(0,0)
A:{if("yyyy"===u){w=""+C.cP(v.a)
break A}if("yy"===u){w=v.b.$1(D.m.a3(C.cP(v.a),100))
break A}if("MMMM"===u){w=v.c.r[C.cK(v.a)-1]
break A}if("MMM"===u){w=v.c.x[C.cK(v.a)-1]
break A}if("MM"===u){w=v.b.$1(C.cK(v.a))
break A}if("M"===u){w=""+C.cK(v.a)
break A}if("EEEE"===u){w=v.c.z[v.d]
break A}if("E"===u){w=v.c.as[v.d]
break A}if("dd"===u){w=v.b.$1(C.dm(v.a))
break A}if("d"===u){w=""+C.dm(v.a)
break A}if("HH"===u){w=v.b.$1(C.jr(v.a))
break A}if("H"===u){w=""+C.jr(v.a)
break A}if("hh"===u){w=v.b.$1(v.e)
break A}if("h"===u){w=""+v.e
break A}if("mm"===u){w=v.b.$1(C.kT(v.a))
break A}if("ss"===u){w=v.b.$1(C.C8(v.a))
break A}if("a"===u){w=C.jr(v.a)<12?"AM":"PM"
break A}w=u==null?"":u
break A}return w},
$S:14}
A.dW3.prototype={
$1(d){return d},
$S:z+32}
A.dW1.prototype={
$2(d,e){var w="grouping",v=J.Q(e),u=v.h(e,"decimals"),t=A.aLA(v.h(e,w))
v=t==null?v.h(e,w):t
return A.f6t(d,u,v,this.a)},
$S:234}
A.dW_.prototype={
$2(d,e){var w="grouping",v=J.Q(e),u=v.h(e,"currency"),t=v.h(e,"decimals"),s=A.aLA(v.h(e,w))
v=s==null?v.h(e,w):s
return A.f6r(d,u,t,v,this.a)},
$S:234}
A.dW0.prototype={
$2(d,e){return A.f6s(d,this.a,J.r(e,"format"))},
$S:234}
A.dW2.prototype={
$2(d,e){var w,v,u,t="zero",s="other",r=A.NI(d)
if(r===0&&J.eT(e,t))w=t
else if(r===1&&J.eT(e,"one"))w="one"
else if(r===2&&J.eT(e,"two"))w="two"
else w=isNaN(r)||r==1/0||r==-1/0?s:A.eKN(r,"few",this.a,"many","one",s,"two",!1,t)
v=J.Q(e)
u=v.h(e,w)
return A.xJ(u==null?v.h(e,s):u)},
$S:234}
A.beY.prototype={
$1(d){return typeof d!="string"},
$S:38}
A.beZ.prototype={
$2(d,e){return this.a.k(0,d)},
$S:1118}
A.bf0.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l=this
if(!x.f.b(d))return
w=J.Q(d)
v=w.h(d,"$ref")
if(v==null)v=w.h(d,"commonTypesRef")
if(typeof v=="string"){if(D.b.cU(v,"/ComponentCommon"))return
if(D.b.cU(v,"/Checkable")){l.a.a=!0
return}if(D.b.R(v,"#/")&&l.b.E(0,v))l.$1(A.ehW(l.c,v))
return}u=w.h(d,"properties")
if(x.F.b(u)){t=J.df(u)
s=t.W(u,"id")
for(t=t.gc3(u),t=t.gT(t),r=l.d,q=l.a;t.t();){p=t.gC(t)
o=p.a
if(typeof o!="string"||o==="id"||o==="component")continue
if(A.eGG(o,p.b,s)){if(o==="checks"||o==="@checks")q.a=!0
continue}r.E(0,o)}}for(t=x.W,n=0;n<3;++n){m=w.h(d,B.Qq[n])
if(t.b(m))J.kz(m,l)}},
$S:20}
A.bf2.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(n.$2(v.gC(v),e))
return w}w=x.f
if(!w.b(d))return d
v=J.Q(d)
u=v.h(d,"$ref")
if(typeof u=="string"&&D.b.R(u,"#/")){t=D.b.R(u,"#/$defs/")
if(t){s=D.c.gN(D.b.aw(u,8).split("/"))
s=C.a4(s,"~1","/")
r=C.a4(s,"~0","~")}else r=""
q=!1
if(t)if(!n.a.k(0,r)){s=n.b.k(0,r)||B.I1.k(0,r)
q=s}if(!q){if(e.k(0,u))return d
p=A.a5k(n.c,D.b.aw(u,1))
if(!w.b(p)){if(t)return d
throw C.y(A.l2("Unresolvable schema reference: '"+u+"'",m,m,"CATALOG_ERROR",m,m))}t=x.N
s=C.ct(e,t)
s.E(0,u)
o=n.$2(p,s)
if(!w.b(o))return d
w=x.X
w=C.c8(J.cL(o,t,w),t,w)
for(v=v.gc3(d),v=v.gT(v);v.t();){t=v.gC(v)
s=t.a
if(!J.E(s,"$ref")){s.toString
w.n(0,C.bl(s),n.$2(t.b,e))}}v=$.Ar()
C.h2(o)
t=v.a
s=t.get(o)
if(!(s==null?!1:s)){C.h2(d)
t=t.get(d)
if(t==null)t=!1}else t=!0
if(t)v.n(0,w,!0)
return w}}w=C.J(x.N,x.X)
for(v=v.gc3(d),v=v.gT(v);v.t();){t=v.gC(v)
s=t.a
s.toString
w.n(0,C.bl(s),n.$2(t.b,e))}v=$.Ar()
C.h2(d)
t=v.a.get(d)
if(t==null?!1:t)v.n(0,w,!0)
return w},
$S:1119}
A.beV.prototype={
$1(d){return typeof d!="string"},
$S:38}
A.beW.prototype={
$1(d){var w,v,u,t,s,r
if(x.j.b(d)){w=[]
for(v=J.af(d);v.t();)w.push(this.$1(v.gC(v)))
return w}if(!x.f.b(d))return d
w=C.J(x.N,x.X)
for(v=J.dr(d),v=v.gT(v);v.t();){u=v.gC(v)
t=u.a
t.toString
w.n(0,C.bl(t),this.$1(u.b))}s=w.h(0,"$ref")
if(typeof s=="string"&&D.b.R(s,"#/$defs/")){r="common_types.json"+s
w.n(0,"$ref",r)
w.n(0,"commonTypesRef",r)}return w},
$S:146}
A.bf5.prototype={
$1(d){return C.ha(d,C.V("~([01])",!0,!1,!1,!1),new A.bf4(),null)},
$S:6}
A.bf4.prototype={
$1(d){return d.h(0,1)==="1"?"/":"~"},
$S:14}
A.bf3.prototype={
$1(d){var w,v,u,t
if(x.j.b(d))J.kz(d,this)
else if(x.f.b(d)){w=J.Q(d)
v=w.h(d,"$ref")
if(typeof v=="string"&&!D.b.R(v,"#")){u=D.b.cc(v,"#/$defs/")
if(u>0){t=D.b.aw(v,u)
w.n(d,"$ref",t)
if(t==="#/$defs/anyFunction")this.a.a=!0}}J.kz(w.geL(d),this)}},
$S:20}
A.bf6.prototype={
$2(d,e){return!B.Ac.k(0,d)},
$S:382}
A.bf7.prototype={
$2(d,e){var w
if(B.Ac.k(0,d)){w=this.a
w=w!=null&&A.ayi(e,w.h(0,d))}else w=!0
return w},
$S:382}
A.beX.prototype={
$3(d,e,f){var w,v,u=[]
for(w=J.af(d);w.t();)u.push(w.gC(w).b)
for(w=J.af(e);w.t();){v=w.gC(w).c
u.push(v)}u.push(null)
return this.a.bP2(u)},
$S:z+59}
A.bf_.prototype={
$1(d){var w,v,u,t,s,r=this
if(!x.f.b(d))return!1
w=J.Q(d)
v=w.h(d,"required")
if(x.j.b(v)&&J.c_(v))return!0
u=w.h(d,"allOf")
if(x.W.b(u))if(J.iS(u,r))return!0
t=w.h(d,"$ref")
if(typeof t=="string"){w=D.b.R(t,"#/$defs/")&&r.a.E(0,t)
s=t}else{s=null
w=!1}if(w)if(r.$1(A.a5k(r.b,"/"+J.a5Y(s,8))))return!0
return!1},
$S:19}
A.boS.prototype={
$1(d){return typeof d!="string"},
$S:38}
A.bg1.prototype={
$1(d){return this.a.W(0,d)||this.b.$1(d)},
$S:1}
A.bg_.prototype={
$2(d,e){var w=this.a.d,v=w.h(0,d)
if(v==null)v=0
w=w.h(0,e)
return D.m.ac(v,w==null?0:w)},
$S:58}
A.bg0.prototype={
$2(d,e){var w=this.a.d,v=w.h(0,d)
if(v==null)v=0
w=w.h(0,e)
return D.m.ac(v,w==null?0:w)},
$S:58}
A.bTZ.prototype={
$1(d){return this.a.d++},
$S:z+13}
A.bU_.prototype={
$1(d){var w,v=this.a.h(0,d),u=v.a,t=null,s=v.b
t=s
w=u
return A.avi(t,this.b.h(0,w))},
$S:z+22}
A.bhX.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.bhZ.prototype={
$1(d){return d.length!==0},
$S:1}
A.bi_.prototype={
$1(d){var w=C.a4(d,"~1","/")
return C.a4(w,"~0","~")},
$S:6}
A.bhW.prototype={
$1(d){var w=C.a4(d,"~","~0")
return C.a4(w,"/","~1")},
$S:6}
A.bi2.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.b
if(i.length===0){w=k.c
if(w==null)w=C.J(x.N,x.X)
k.a.a=w}else{v=k.a.a
for(w=x.W,u=x.G,t=x.N,s=x.X,r=0;r<i.length-1;){q=i[r];++r
p=i[r]
o=$.a5L().b
n=(o.test(p)?C.ba(p,j):j)!=null
if(u.b(v)){o=J.df(v)
if(!o.W(v,q)||o.h(v,q)==null)o.n(v,q,n?[]:C.J(t,s))
v=o.h(v,q)}else{v.toString
w.a(v)
o=o.test(q)?C.ba(q,j):j
o.toString
for(m=J.Q(v);m.gD(v)<=o;)m.E(v,j)
if(m.h(v,o)==null)m.n(v,o,n?[]:C.J(t,s))
v=m.h(v,o)}}l=D.c.gam(i)
if(u.b(v)){w=k.c
u=J.d0(v)
if(w==null)u.H(v,l)
else u.n(v,l,w)}else{v.toString
w.a(v)
w=$.a5L()
w=w.b.test(l)?C.ba(l,j):j
w.toString
u=k.c
if(u!=null){for(t=J.Q(v);t.gD(v)<=w;)t.E(v,j)
t.n(v,w,u)}else{u=J.Q(v)
if(w<u.gD(v))u.n(v,w,j)}}}k.a.bIl(i)},
$S:12}
A.bi3.prototype={
$0(){var w=this.a.a,v=w.m0()
if(v!=null)v.r=w.x
w=w.w
w===$&&C.e()
return this.b.i("0?").a(w)},
$S(){return this.b.i("0?()")}}
A.bi0.prototype={
$2(d,e){return e.a.deref()==null},
$S:z+88}
A.bi1.prototype={
$2(d,e){return e.a.deref()==null},
$S:z+90}
A.dSZ.prototype={
$1(d){return typeof d!="string"},
$S:38}
A.dPK.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.dQD.prototype={
$1(d){return typeof d=="string"},
$S:38}
A.bU0.prototype={
$1(d){var w,v=null,u=this.a
if(u.CW){u=C.A7(A.pL("Surface '"+u.a+"' has been disposed.",B.t8,v,v,v,v,v),v)
w=new C.b0($.bd,x.ny)
w.nm(u)
u=w}else u=this.b.$1(d)
return u},
$S:z+91}
A.bU1.prototype={
$0(){return this.a.ay.m5(this.b)},
$S:0}
A.bU2.prototype={
$0(){return this.a.ch.m5(this.b)},
$S:0}
A.bU3.prototype={
$0(){var w=this.a
w.ay.m()
w.ch.m()},
$S:0}
A.dQb.prototype={
$1(d){return typeof d=="string"},
$S:38}
A.blW.prototype={
$1(d){return d!=null&&!J.E(d,"")},
$S:19}
A.b8J.prototype={
$1(d){return d.ad2(this.a)},
$S:z+14}
A.b8C.prototype={
$1(d){return d.ad2(this.a)},
$S:z+14}
A.b8F.prototype={
$1(d){return d.ad2(this.a)},
$S:z+14}
A.b8D.prototype={
$1(d){return"'"+d.c+"'"},
$S:z+6}
A.bHt.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=this
if(!x.f.b(d)||!o.b.E(0,d))return
w=x.G.b(d)?d:J.cL(d,x.N,x.X)
o.c.push(w)
v=J.Q(w)
u=v.h(w,"$ref")
if(typeof u=="string")if(u==="#"||D.b.R(u,"#/")){t=o.a
s=A.dQs(t.a,u)
if(s==null)s=A.dQs(t.b,u)
o.$1(s==null?A.dQs(t.c,u):s)}else{r=A.eYr(u)
if(typeof r=="string")o.$1(A.dQs(o.a.c,r))}for(t=x.j,q=0;q<3;++q){p=v.h(w,B.Qq[q])
if(t.b(p))for(s=J.af(p);s.t();)o.$1(s.gC(s))}},
$S:20}
A.dSY.prototype={
$2(d,e){var w=d.a,v=e.a
return w!==v?D.m.ac(w,v):D.m.ac(d.b,e.b)},
$S:z+97}
A.dZW.prototype={
$2(d,e){return A.dU9(d,A.b7k(e))},
$S:z+15}
A.dYl.prototype={
$2(d,e){return A.dU9(d,A.avh(e))},
$S:z+15}
A.dYm.prototype={
$2(d,e){return A.dU9(d,A.avh(e))},
$S:z+15}
A.dRp.prototype={
$0(){var w=this.a,v=A.dUa(w.a)
if(w.b==null&&v instanceof A.w0&&A.eXL(v.a))return!0
return A.dRo(w.a)},
$S:41}
A.c1y.prototype={
$1(d){return d.c},
$S:z+6}
A.bxS.prototype={
$0(){var w=this
return A.eMK(w.b,null,A.epa(!1,w.d,null),w.c,w.a.$ti.c,x.h)},
$S(){return this.a.$ti.i("Zv<1,jo>()")}}
A.bxP.prototype={
$1(d){return d.a},
$S(){return this.a.$ti.i("c(is<1,jo>)")}}
A.bxR.prototype={
$0(){var w,v,u,t,s,r,q=this.a,p=q.bXx(this.b),o=C.a([],x.oc)
for(w=0;w<p.length;++w)o.push(q.bRg(p[w],w))
for(v=o.length,u=this.c,t=0;t<o.length;o.length===v||(0,C.K)(o),++t)for(s=q.bi0(o[t],u).length,r=0;r<s;++r);},
$S:12}
A.bxQ.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=C.a([],x.l2),e=null
try{e=A.el5(g.b)}catch(n){m=C.a2(n)
if(m instanceof A.ig){w=m
J.b6(f,g.a.Q2(w,g.b))
return f}else throw n}for(v=0,m=g.a,l=g.c;v<J.am(e);++v){u=J.r(e,v)
t=null
try{s=m.alQ(u)
t=s.a
for(k=m.ayw(s,l),j=k.length,i=0;i<j;++i)r=k[i]}catch(n){k=C.a2(n)
if(k instanceof A.ig){q=k
h=t
p=h==null?u:h
o=A.el3(q,p,v)
J.b6(f,m.Q2(o,p))}else throw n}}return f},
$S:z+112}
A.bxF.prototype={
$1(d){var w=d.f.ac(0,B.bS)
return w>=0},
$S(){return this.a.$ti.i("C(is<1,jo>)")}}
A.bxD.prototype={
$1(d){},
$S:37}
A.bxL.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.bxO.prototype={
$1(d){return typeof d=="string"},
$S:19}
A.bxw.prototype={
$2(d,e){var w=null,v=this.a,u=v.gu3(),t=u.eW(u,new A.bxy(v,d),new A.bxz(v,e,d)),s=this.b.a.c
if(!A.HG(t.f.c,s))throw C.y(A.cT(e+" names catalog '"+d+"', whose protocol version is not the message's '"+s+"'.",w,"VALIDATION_FAILED",B.aO,w,w,w))
return t},
$S(){return this.a.$ti.i("is<1,jo>(c,c)")}}
A.bxy.prototype={
$1(d){return d.a===this.b},
$S(){return this.a.$ti.i("C(is<1,jo>)")}}
A.bxz.prototype={
$0(){var w=null,v=this.a,u=v.gu3()
return C.ay(A.cT(this.b+" names catalog '"+this.c+"', which this processor does not hold. Held: "+u.e3(u,new A.bxx(v),x.N).a5(0,", ")+".",w,"VALIDATION_FAILED",B.aO,w,w,w))},
$S:170}
A.bxx.prototype={
$1(d){return d.a},
$S(){return this.a.$ti.i("c(is<1,jo>)")}}
A.bxH.prototype={
$0(){return A.edv(this.a)},
$S:z+33}
A.bxI.prototype={
$2(d,e){return this.a.bl(0,d,new A.bxG(e))},
$S:z+34}
A.bxG.prototype={
$0(){return this.a},
$S:z+35}
A.bxC.prototype={
$2(d,e){return this.a.bl(0,d,new A.bxB(e))},
$S:1121}
A.bxB.prototype={
$0(){return this.a},
$S:1122}
A.bxM.prototype={
$0(){return A.f63(this.a)},
$S:1123}
A.bxt.prototype={
$1(d){return J.c_(this.a.alT(this.b.rM(d)))},
$S:1}
A.bxu.prototype={
$1(d){var w=this.a.h(0,d)
if(w==null){w=this.b.a.h(0,d)
w=w==null?null:w.b}return w},
$S:74}
A.bxv.prototype={
$1(d){return J.E(J.r(d,"id"),this.a.a)},
$S:99}
A.bxs.prototype={
$0(){return this.a.bhW(this.b,this.c)},
$S:0}
A.bxr.prototype={
$0(){var w,v,u,t=this.a,s=this.b,r=this.c
A.VD(r)
w=A.b77(r)
v=!D.kE.jH(t.e,s)
r=t.d
r===$&&C.e()
u=!D.kE.jH(r.cw(),w)
if(v)t.e=C.bQ(s,x.N,x.z)
if(u)r.ms(0,w)
if(v)t.f.m5(t)
if(u)t.r.m5(w)},
$S:12}
A.bxJ.prototype={
$1(d){return typeof d!="string"},
$S:38}
A.bxK.prototype={
$2(d,e){return this.b.Mn(d,e)},
$S(){return this.a.$ti.i("is<1,jo>(c?,c)")}}
A.bxN.prototype={
$2(d,e){var w=this
return w.a.aQs(d,w.e,w.y,w.x,w.w,w.z,w.b,w.c,e,w.d,w.Q,w.f,w.r)},
$S:298}
A.bxA.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.a,q=t.b,p=t.c,o=r.bI0(d.y.h(0,q),q,p,t.d)
if(o!=null){w=p?"agent":"renderer"
v=t.e+" is a call the "+w+" can't make: "+o
r=t.f
throw C.y(A.cT(v,s,"VALIDATION_FAILED",C.a([A.NO("invalid_function_call",v,r,s)],x.w),s,r,s))}u=r.XX(d,t.r)
if(t.w)u.b_6(t.x)
if(!A.ewY(t.y,t.z.a,t.Q))u.ciK(q,t.as,t.at,t.f)},
$S(){return this.a.$ti.i("~(is<1,jo>)")}}
A.bfX.prototype={
$1(d){var w=this.a
return w.pU(A.eif(w,d))},
$S:z+23}
A.bhR.prototype={
$1(d){return d.length!==0},
$S:1}
A.bhS.prototype={
$0(){return""},
$S:42}
A.bhm.prototype={
$1(d){return this.a.qB(d,this.b+1)},
$S:38}
A.bhn.prototype={
$1(d){return typeof d=="string"&&D.b.R(d,"@")},
$S:38}
A.bho.prototype={
$1(d){return this.a.qB(d,this.b+1)},
$S:38}
A.bhJ.prototype={
$0(){this.b.alo(this.a.a)
return this.c?B.fo:null},
$S:476}
A.bhK.prototype={
$0(){var w,v,u,t,s=C.J(x.N,x.X)
for(w=this.a,w=new C.bx(w,C.N(w).i("bx<1,2>")).gT(0);w.t();){v=w.d
u=v.a
t=v.b
s.n(0,u,t.gB(t))}return s},
$S:233}
A.bhL.prototype={
$0(){var w,v,u,t,s=C.J(x.N,x.X)
for(w=this.a,w=new C.bx(w,C.N(w).i("bx<1,2>")).gT(0);w.t();){v=w.d
u=v.a
t=v.b
s.n(0,u,t.gB(t))}return s},
$S:233}
A.bhM.prototype={
$0(){var w,v,u,t,s=[]
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,C.K)(w),++u){t=w[u]
s.push(t.gB(t))}return s},
$S:295}
A.bhI.prototype={
$0(){var w=this.a,v=w.a
if(v!=null)v.e=!0
w.b=w.a=null},
$S:0}
A.bhH.prototype={
$0(){var w,v,u,t,s,r,q,p=this,o=p.b
if(o.ch&&!D.b.R(p.c.a,"@")){w=o.CW
if(w!=null){v=p.c
u=v.d
if(u==null)u=o.as
w.$3(v.a,u,o)}}w=C.J(x.N,x.z)
for(v=p.d,v=new C.bx(v,C.N(v).i("bx<1,2>")).gT(0);v.t();){t=v.d
u=t.a
s=t.b
w.n(0,u,s.gB(s))}v=o.y
u=v!=null
if(u&&v.ac(0,B.bS)>=0&&A.A4(w,B.fo)){p.e.$0()
return p.f?B.fo:null}if(A.A4(w,B.ot)){p.e.$0()
return p.r?B.ot:null}s=p.a
if(s.a!=null&&A.e7c(s.b,w)){o=s.a
o.toString
return A.eix(o,p.f,p.r)}p.e.$0()
r=A.azs(w)
v=u&&v.ac(0,B.bS)>=0
u=p.c
if(v){v=s.d
q=o.ahv(u,w,!0,p.f,s.c,v,new A.bhF(s))}else q=o.aDz(u,w)
if(x._.b(q)){t=o.bUv(q,u.a)
s.a=t
s.b=r
return A.eix(t,p.f,p.r)}return q},
$S:476}
A.bhF.prototype={
$2(d,e){var w=this.a
w.d=d
w.c=e},
$S:z+37}
A.bhG.prototype={
$0(){var w,v,u,t,s,r=null
try{v=this.a
if((v.r&1)!==0)A.e5a()
u=v.m0()
v.Wh()
if(u!=null)u.r=v.z
if((v.r&16)!==0){t=v.w
t.toString
A.eeM(t)}v=v.y
v===$&&C.e()
r=v}catch(s){v=C.a2(s)
if(v instanceof A.RC){w=v
v=w.a
t=w.b
C.mo(v,t==null?C.pt():t)}else throw s}if(x.a.b(r)){v=r
v=v.gB(v)}else v=r
return v},
$S:340}
A.bhP.prototype={
$1(d){var w=this.a
if(w.e)return
A.Dk(new A.bhO(w,d))},
$S:255}
A.bhO.prototype={
$0(){var w,v,u=this.a
u.c=!1
u.a.ms(0,this.b)
u=u.b
w=u.m0()
if(w!=null)w.r=u.x
v=u.w
v===$&&C.e()
u.ms(0,v+1)},
$S:12}
A.bhQ.prototype={
$1(d){var w=this.b
if(w.e)return
A.Dk(new A.bhN(w))
this.a.JA(d,this.c)},
$S:37}
A.bhN.prototype={
$0(){var w,v,u=this.a
u.c=!1
u.d=!0
u=u.b
w=u.m0()
if(w!=null)w.r=u.x
v=u.w
v===$&&C.e()
u.ms(0,v+1)},
$S:12}
A.bhk.prototype={
$0(){var w=this.a.w.d,v=this.b
if(w.h(0,v)===this.c)w.H(0,v)},
$S:0}
A.bhi.prototype={
$1(d){A.Dk(new A.bhh(this.a,this.b,this.c,d))},
$S:255}
A.bhh.prototype={
$0(){var w,v,u=this,t=u.b
t.e=!1
u.a.w.b3G(u.c,t)
t.c.ms(0,A.azs(u.d))
t=t.d
w=t.m0()
if(w!=null)w.r=t.x
v=t.w
v===$&&C.e()
t.ms(0,v+1)},
$S:12}
A.bhj.prototype={
$1(d){var w,v=this
if(d instanceof A.pK&&d.f===B.t8){v.b.$0()
w=v.c
w.e=!1
w.r=!0
return}A.Dk(new A.bhg(v.b,v.c))
v.a.JA(d,v.d.a)},
$S:37}
A.bhg.prototype={
$0(){var w,v,u
this.a.$0()
w=this.b
w.e=!1
w.f=!0
w=w.d
v=w.m0()
if(v!=null)v.r=w.x
u=w.w
u===$&&C.e()
w.ms(0,u+1)},
$S:12}
A.bhl.prototype={
$1(d){return J.a_(d)},
$S:25}
A.bhp.prototype={
$2(d,e){return new C.b1(d,A.azs(e),x.d7)},
$S:1127}
A.bhq.prototype={
$2(d,e){return new C.b1(d,A.azs(e),x.d7)},
$S:1128}
A.bhU.prototype={
$0(){var w=this.a,v=w.gB(w),u=A.A4(v,B.ot)
return new C.aXW(u,u?null:A.dUm(v))},
$S:1129}
A.bhr.prototype={
$1(d){return d===B.fo?null:d},
$S:146}
A.bht.prototype={
$1(d){var w,v,u,t,s,r=C.J(x.N,x.z)
for(w=J.Q(d),v=this.b,u=this.a,t=0;t<w.gD(d);++t){s=u&&D.b.R(v[t],"@@")?D.b.aw(v[t],1):v[t]
r.n(0,s,w.h(d,t))}return r},
$S:1130}
A.bhE.prototype={
$2(d,e){this.a[d]=e
if(this.b&&A.A4(e,B.fo))this.c.b=!0},
$S:1131}
A.bhA.prototype={
$1(d){return C.mo(this.a,this.b)},
$S:1132}
A.bhB.prototype={
$1(d){return this.a.$2(this.b,d)},
$S:20}
A.bhC.prototype={
$2(d,e){this.a.b=!0
C.mo(d,e)},
$S:191}
A.bhD.prototype={
$1(d){return this.a},
$S:1133}
A.bhu.prototype={
$1(d){this.a.push(d)
return this.b&&A.A4(d,B.fo)},
$S:19}
A.bhw.prototype={
$3(d,e,f){var w=null,v=this.b[d]
this.a.d.$1(new A.mK(w,w,v+" is invalid: "+C.n(e instanceof A.ig?e.a:e),"EXPRESSION_ERROR",e,w,w))
return this.c?B.fo:w},
$S:1134}
A.bhx.prototype={
$1(d){var w,v,u,t,s=this,r=null
try{r=s.a.bPW(s.b[d],s.c,s.d)}catch(u){w=C.a2(u)
v=C.ak(u)
t=s.e.$3(d,w,v)
return t}if(!x._.b(r))return r
return r.cS(new A.bhy(),new A.bhz(s.e,d),x.X)},
$S:475}
A.bhy.prototype={
$1(d){return d},
$S:146}
A.bhz.prototype={
$2(d,e){return this.a.$3(this.b,d,e)},
$S:1136}
A.bhv.prototype={
$0(){var w=0,v=C.m(x.W),u,t=this,s,r,q,p,o,n,m
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:n=t.a
m=n
w=3
return C.b(t.b,$async$$0)
case 3:if(m.$1(e)){u=t.c
w=1
break}s=t.d+1,r=t.e,q=x._,p=t.f
case 4:if(!(s<r.length)){w=6
break}o=p.$1(s)
m=n
w=q.b(o)?7:9
break
case 7:w=10
return C.b(o,$async$$0)
case 10:w=8
break
case 9:e=o
case 8:if(m.$1(e)){w=6
break}case 5:++s
w=4
break
case 6:u=t.c
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$$0,v)},
$S:1137}
A.bhT.prototype={
$1(d){var w
if(d==null)return null
w=C.c8(this.a,x.N,x.z)
w.n(0,"event",d)
return w},
$S:1138}
A.bhs.prototype={
$1(d){var w,v,u,t,s,r=this,q=r.a.y
if(q!=null&&q.ac(0,B.bS)>=0&&J.iS(d,A.evE())){r.b.$0()
return null}q=r.c
w=C.J(x.N,x.X)
for(v=r.d,u=J.Q(d),t=0;t<v.length;++t)w.n(0,v[t],u.h(d,t))
q.n(0,"context",w)
if(r.e){s=u.gam(d)
if(s!=null&&typeof s!="string")return null
q.n(0,"userMessage",s)}return q},
$S:1139}
A.dPS.prototype={
$1(d){return A.A4(d,this.a)},
$S:38}
A.dPT.prototype={
$1(d){return A.A4(d,this.a)},
$S:38}
A.dZ1.prototype={
$3(d,e,f){return A.e6Q(this.a.rM(null),d,e,f)},
$C:"$3",
$R:3,
$S:z+12}
A.dZ2.prototype={
$1(d){return A.WQ(this.a.rM(d))},
$S:z+16}
A.beS.prototype={
$3(d,e,f){return A.e6Q(this.a,d,e,f)},
$C:"$3",
$R:3,
$S:z+12}
A.beT.prototype={
$1(d){return A.aLz(d)},
$S:235}
A.beR.prototype={
$1(d){var w
if(x.f.b(d)){w=J.Q(d)
w=J.E(w.h(d,"type"),"object")&&!w.W(d,"properties")&&!w.W(d,"required")}else w=!1
return w},
$S:19}
A.bpd.prototype={
$0(){var w,v,u,t=this.a
t.aCU()
w=t.a.b.e
v=t.c
v===$&&C.e()
u=t.aLj(w,v,C.a([],x.s),!1)
if(!t.x){t=t.e
t===$&&C.e()
t.ms(0,x.P.a(u))}},
$S:12}
A.bpH.prototype={
$1(d){var w=this.a
if(w.b){w.b=!1
w.a=d
return}if(!this.b.x)this.c.$1(d)},
$S:20}
A.bpv.prototype={
$1(d){var w,v,u=this.b
if(u.d)w=A.eda(d)
else w=u.e?A.eYn(d):d
v=A.dTG(w)
u=this.c
return u==null?new A.m0(v):new A.a1O(u,v)},
$S:z+40}
A.bpg.prototype={
$1(d){this.a.ann(this.b,this.c.$1(d))},
$S:20}
A.bph.prototype={
b_z(d){var w=0,v=C.m(x.H),u,t=this,s,r,q,p,o,n,m,l
var $async$$1=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:n={}
m=t.b
l=x.f
w=l.b(m)?3:4
break
case 3:s=J.Q(m)
r=l.b(s.h(m,"functionCall"))?s.h(m,"functionCall"):m
s=t.a
w=s.a.c.Wm(r)?5:6
break
case 5:w=7
return C.b(s.T6(C.bQ(l.a(r),x.N,x.z)),$async$$1)
case 7:w=1
break
case 6:case 4:n.a=!1
s=t.a
q=s.a
p=s.bQ2(q.c.b_d(),m,new A.bpp(n))
w=x._.b(p)?8:10
break
case 8:w=11
return C.b(p,$async$$1)
case 11:w=9
break
case 10:f=p
case 9:o=f
w=l.b(o)?12:14
break
case 12:n=C.bQ(o,x.N,x.z)
l=q.b
w=15
return C.b(q.a.Vr(n,l.a,null,l.c),$async$$1)
case 15:w=13
break
case 14:w=!n.a?16:17
break
case 16:n=q.a
w=18
return C.b(n.pU(A.DC("INVALID_ACTION",m,null,"Invalid action payload in component '"+q.b.a+"': "+C.n(m),null,n.a)),$async$$1)
case 18:case 17:case 13:case 1:return C.k(u,v)}})
return C.l($async$$1,v)},
$1(d){return this.b_z(d)},
$0(){return this.$1(null)},
$C:"$1",
$R:0,
$D(){return[null]},
$S:z+41}
A.bpp.prototype={
$0(){return this.a.a=!0},
$S:0}
A.bpi.prototype={
$1(d){return typeof d=="string"},
$S:38}
A.bpq.prototype={
$1(d){var w,v,u,t=null,s=x.j.b(d)?J.dA(d,x.X):[],r=this.a.a.c,q=this.b,p=A.a8D(r.a,r.b,r.AQ(q.b),r.w,r.r,"\x00inherit",t,t,r.c,r.ch,r.ay,r.d,t,r,t,r.y,t)
r=J.Q(s)
w=r.gD(s)>1e4?1e4:r.gD(s)
v=J.iv(w,x.gx)
for(r=q.a,u=0;u<w;++u)v[u]=new A.oe(r,p.AQ(D.m.q(u)),u)
return v},
$S:z+42}
A.bpj.prototype={
$1(d){this.a.ann(this.b,this.c.$1(d))},
$S:20}
A.bpk.prototype={
$1(d){return new A.oe(J.a_(d),this.a.a.c.x,null)},
$S:z+43}
A.bpe.prototype={
$1(d){var w,v,u,t,s,r,q=C.a([],x.j1)
for(w=this.a,v=w.length,u=0;u<w.length;w.length===v||(0,C.K)(w),++u){t=w[u]
if(t!=null&&!t.a)q.push(t)}v=C.a([],x.s)
for(s=q.length,u=0;u<q.length;q.length===s||(0,C.K)(q),++u){t=q[u]
r=t.d
if((r==null?"error":r)==="error"){r=t.b
v.push(r==null?"Validation failed":r)}}d.$2("isValid",v.length===0)
d.$2("validationErrors",v)
d.$2("validationResults",q)
d.$2("validationPending",D.c.aO(w,new A.bpf()))},
$S:1141}
A.bpf.prototype={
$1(d){return d==null},
$S:z+44}
A.bps.prototype={
$0(){var w=this.b,v=w.length,u=v===0?D.t:D.c.e0(w,0,v-1)
A.Dk(new A.bpu(this.a,this.c,u))},
$S:0}
A.bpu.prototype={
$0(){this.b.$1(new A.bpt(this.a,this.c))},
$S:12}
A.bpt.prototype={
$2(d,e){var w=C.I(this.b,x.N)
w.push(d)
return this.a.ann(w,e)},
$S:151}
A.bpl.prototype={
$1(d){return typeof d!="string"},
$S:38}
A.bpr.prototype={
$1(d){return d.a?null:A.eSH(d.b,this.a,this.b)},
$S:z+45}
A.bpm.prototype={
$1(d){var w=this
d.toString
w.a[w.b]=w.c.$1(x.i2.a(d))
w.d.$0()},
$S:20}
A.bpn.prototype={
$2(d,e){this.a.n(0,d,e)
return e},
$S:151}
A.bpo.prototype={
$1(d){var w=this,v=C.I(w.c,x.N)
v.push(D.m.q(d.a))
return w.a.aLj(d.b,w.b,v,w.d)},
$S:1142}
A.bpx.prototype={
$1(d){var w=this.a
w=w==null?null:w.k(0,d)
return w===!0},
$S:99}
A.bpy.prototype={
$1(d){this.a.d===$&&C.e()
return A.qN(this.b,"/$defs/"+d)},
$S:1}
A.bpz.prototype={
$1(d){var w=this.a
if(!w.II(d,this.b)){w=w.d
w===$&&C.e()
w=D.c.aO(w.lj(d),A.ewd())}else w=!1
return w},
$S:99}
A.bpA.prototype={
$1(d){this.a.d===$&&C.e()
return A.qN(this.b,"/$defs/"+d)},
$S:1}
A.bpB.prototype={
$1(d){return this.a.II(d,this.b)},
$S:99}
A.bpC.prototype={
$1(d){var w=this.a
if(!w.II(d,this.b)){w=w.d
w===$&&C.e()
w=D.c.aO(w.lj(d),new A.bpw())}else w=!1
return w},
$S:99}
A.bpw.prototype={
$1(d){return J.E(J.r(d,"type"),"boolean")},
$S:99}
A.bpD.prototype={
$1(d){var w=this.a
if(!w.II(d,this.b)){w=w.d
w===$&&C.e()
w=D.c.aO(w.lj(d),A.f6Q())}else w=!1
return w},
$S:99}
A.bpE.prototype={
$1(d){var w=this.a
if(!w.II(d,this.b)){w=w.d
w===$&&C.e()
w=D.c.aO(w.lj(d),A.f6R())}else w=!1
return w},
$S:99}
A.bpF.prototype={
$1(d){var w=this.a
if(!w.II(d,this.b)){w=w.d
w===$&&C.e()
w=D.c.aO(w.lj(d),A.ewd())}else w=!1
return w},
$S:99}
A.bpG.prototype={
$1(d){return J.E(J.r(d,"type"),"object")},
$S:99}
A.bpc.prototype={
$1(d){return this.a.a57(d,this.b,this.c).e},
$S:19}
A.bpb.prototype={
$1(d){var w,v,u,t,s,r=this
if(!x.f.b(d)||!r.b.E(0,d))return
w=x.G.b(d)?d:J.cL(d,x.N,x.X)
v=r.a
v.d===$&&C.e()
u=x.d
if(A.qN(C.a([w],u),"/$defs/DataBinding")||A.qN(C.a([w],u),"/$defs/FunctionCall")){r.c.push(w)
return}t=v.bXq(w)
if(t!=null){D.c.ar(t,r)
return}s=v.bQg(w)
if(s!=null){r.$1(s)
return}r.c.push(w)},
$S:20}
A.dTH.prototype={
$2(d,e){return new C.b1(d,A.dTG(e),x.eB)},
$S:1143}
A.dTI.prototype={
$2(d,e){return new C.b1(d,A.dTG(e),x.kF)},
$S:1144}
A.dRG.prototype={
$1(d){var w=J.fV(d)
return!w.u(d,"string")&&!w.u(d,"null")},
$S:38}
A.bA9.prototype={
$1(d){var w=this.a
w.a54(new A.bzT(w,d))},
$S:z+13}
A.bzT.prototype={
$0(){return this.a.bIN(this.b)},
$S:0}
A.bAa.prototype={
$1(d){var w=this.a
w.a54(new A.bzS(w,d))},
$S:3}
A.bzS.prototype={
$0(){return this.a.bIO(this.b)},
$S:0}
A.bAb.prototype={
$0(){var w=this.a,v=w.a
if(v.Q.a.h(0,v.y)!=null)w.afJ()},
$S:0}
A.bA7.prototype={
$0(){return C.ar(x.N)},
$S:480}
A.bA8.prototype={
$1(d){return d.Q||!this.a.d.W(0,d)},
$S(){return this.a.$ti.i("C(jp<1>)")}}
A.bAc.prototype={
$0(){var w,v,u=this.a,t=u.y
t===$&&C.e()
t.v2(0)
t=u.z
t===$&&C.e()
t.v2(0)
u.Q=null
u.c.ms(0,null)
t=u.d
t=C.I(new C.bo(t,C.N(t).i("bo<1>")),u.$ti.i("jp<1>"))
w=t.length
v=0
for(;v<t.length;t.length===w||(0,C.K)(t),++v)u.PW(t[v])
u.w.a9(0)
u.x.a9(0)
u.r.a9(0)
u.cx.a9(0)
u.cy.a9(0)
u.db.a9(0)
u.ax=!1},
$S:12}
A.bA5.prototype={
$2(d,e){return d.a===this.a},
$S:1145}
A.bzW.prototype={
$0(){return C.ar(this.a.$ti.i("jp<1>"))},
$S(){return this.a.$ti.i("cu<jp<1>>()")}}
A.bzX.prototype={
$0(){var w,v=this.a.d
v===$&&C.e()
w=v.m0()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.e()
return v},
$S:300}
A.bzY.prototype={
$0(){var w,v=this.a.d
v===$&&C.e()
w=v.m0()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.e()
return v},
$S:300}
A.bzZ.prototype={
$0(){var w,v=this.a.d
v===$&&C.e()
w=v.m0()
if(w!=null)w.r=v.x
v=v.w
v===$&&C.e()
return v},
$S:300}
A.bA_.prototype={
$1(d){var w=this.a
w.a54(new A.bzV(w,this.b))},
$S:230}
A.bzV.prototype={
$0(){return this.a.a3r(this.b)},
$S:0}
A.bA6.prototype={
$0(){return C.ar(this.a.$ti.i("jp<1>"))},
$S(){return this.a.$ti.i("cu<jp<1>>()")}}
A.bzP.prototype={
$1(d){return!this.a.r.k(0,d)},
$S(){return this.a.$ti.i("C(jp<1>)")}}
A.bzQ.prototype={
$0(){return C.ar(this.a.$ti.i("jp<1>"))},
$S(){return this.a.$ti.i("cu<jp<1>>()")}}
A.bzR.prototype={
$1(d){return!this.a.r.k(0,d)},
$S(){return this.a.$ti.i("C(jp<1>)")}}
A.bzU.prototype={
$3(d,e,f){var w,v=this,u=new C.W(e,f),t=v.a,s=t.h(0,u),r=(s==null?0:s)+1
t.n(0,u,r)
t=d.b
if(t==null)t=r
w=new C.da([v.b.a,new C.aK(d.a,t,d.c),e,f])
if(v.c.W(0,w)){t=v.d
t.E(0,w)
if(t.a>=v.e)return!0}return!1},
$S:1147}
A.bA2.prototype={
$1(d){var w,v,u,t=this.b.z
if(t.a===0)return!0
w=this.a.a
if(w!=null){v=w.h(0,d)
if(v==null)v=0}else{for(t=new C.iw(t,t.r,t.e),u=0;t.t();)if(t.d.a[1].a===d)++u
v=u}t=this.c.h(0,d)
return(t==null?0:t)>=v},
$S:1}
A.bA4.prototype={
$4$index(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=new C.W(e,f),j=l.c,i=j.h(0,k),h=(i==null?0:i)+1
j.n(0,k,h)
j=l.d
i=j.a
r=d.b
if(r==null)r=h
w=new C.da([i,new C.aK(d.a,r,d.c),e,f])
v=null
try{v=l.b.bo0(e,f,w,i,h,g)}catch(q){for(i=l.e,r=C.N(i),p=new C.bx(i,r.i("bx<1,2>")).gT(0),o=l.b;p.t();){n=p.d
n.toString
u=n
if(j.z.h(0,u.a)!==u.b)o.ah3(u.b,!1)}for(i=new C.bo(i,r.i("bo<1>")).aUZ(0,C.a([w],x.mg)),i=new C.Y1(J.af(i.a),i.b),r=o.e,p=o.r;i.t();){n=i.a
t=n.gC(n)
s=j.z.h(0,t)
if(s!=null&&!s.Q){r.n(0,t,s)
p.kh(o.a0w(s))}}p.kh(l.f)
throw q}if(v!=null){if(j.z.W(0,w)){m=w.a[1].a
j=l.r
i=j.h(0,m)
j.n(0,m,(i==null?0:i)+1)}l.e.n(0,w,v)}else l.a.b=!0
return v},
$3(d,e,f){return this.$4$index(d,e,f,null)},
$S(){return this.b.$ti.i("jp<1>?(+(c,p?,c?),c,c{index:p?})")}}
A.bA3.prototype={
$1(d){return d.f!==B.o2&&d.b===this.b},
$S(){return this.a.$ti.i("C(jp<1>)")}}
A.bA1.prototype={
$2(d,e){var w,v,u,t,s,r,q
if(d instanceof A.oe){if(this.a.cy.E(0,e))$.eD7().cz(D.iY,"Unresolved child reference at "+e+": this nested ChildList retains scoped descriptors and is not mounted as nodes.",null,null)}else if(x.j.b(d))for(w=J.af(d),v=e+"[]";w.t();){u=w.gC(w)
this.$2(u,u instanceof A.oe?e:v)}else if(x.f.b(d))for(w=J.dr(d),w=w.gT(w),v=e.length===0;w.t();){t=w.gC(w)
s=C.bl(t.a)
r=$.eDF()
if(r.b.test(s))q=(v?"":".")+s
else q="["+D.R.bo(s,null)+"]"
this.$2(t.b,e+q)}},
$S:298}
A.bA0.prototype={
$1(d){return d.f===B.Hc&&d.d===this.b.d},
$S(){return this.a.$ti.i("C(jp<1>)")}}
A.dQf.prototype={
$1(d){var w=B.d1v.h(0,d.h(0,0))
w.toString
return w},
$S:14}
A.dTL.prototype={
$1(d){var w=this.b,v=w!=null&&d<J.am(w),u=v?J.r(w,d):null,t=A.ecC(u,J.r(this.c,d))
if(!v||!A.e41(t,u))this.a.a=!1
return t},
$S:475}
A.dUd.prototype={
$1(d){return C.aU(d.a,A.ecO(d.b),D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a,D.a)},
$S:1148}
A.bKj.prototype={
$1(d){var w=this.a
if(w.b==null)w.b=d
if(A.e0n(d))if(w.a==null)w.a=d},
$S:z+47}
A.bKo.prototype={
$3(d,e,f){var w,v,u,t,s,r=this,q=null
if(e!=null){w=r.a
if(w.a===e)v=w
else{w=r.b
u=w==null
t=u?q:w.c.h(0,e)
if(t==null){if(u)t=q
else{t=w.b
t=t==null?q:t.a}if(t===e)w=u?q:w.b
else w=q}else w=t
v=w}}else{w=r.b
v=w!=null?w.b:r.a}s=v==null?q:v.y.h(0,d)
if(s!=null)A.euY(s,d,f)},
$S:z+48}
A.bKl.prototype={
$0(){return this.a.a},
$S:z+17}
A.bKk.prototype={
$0(){return this.a.b},
$S:z+17}
A.bKm.prototype={
$1(d){return A.aLz(d)},
$S:235}
A.bKn.prototype={
$0(){return this.a.a},
$S:z+17}
A.bKg.prototype={
$3(d,e,f){return A.e6Q(this.a.rM(null),d,e,f)},
$C:"$3",
$R:3,
$S:z+12}
A.bKh.prototype={
$1(d){var w=this.a
if(d===w.a)return A.WQ(w)
return A.WQ(this.b.rM(d))},
$S:z+16}
A.bKi.prototype={
$1(d){var w=null,v=this.a
if(d===v.a)return A.WQ(v)
throw C.y(A.awk("Catalog not found: "+d,d,w,"CATALOG_ERROR",w,w,w))},
$S:z+16}
A.e3y.prototype={
$1(d){return"."+C.n(d.h(0,1))},
$S:14}
A.dYo.prototype={
$2(d,e){var w=this,v=A.es8(d,w.a,w.b,new A.dYp(w.c),new A.dYq(w.e),e,w.d,w.f)
if(v instanceof A.mf)throw C.y(v)},
$S:1149}
A.dYp.prototype={
$1(d){return this.a.h(0,d)},
$S:74}
A.dYq.prototype={
$1(d){return this.a.h(0,d)},
$S:74}
A.dU7.prototype={
$1(d){return"'"+d+"'"},
$S:6}
A.dZf.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=null,p=r.a
if(e>p)throw C.y(A.awm("Global recursion limit exceeded: logical depth > "+p,q,"RECURSION_ERROR",r.b.bx(0),B.aO,q,q,q))
p=r.c
p.E(0,d)
w=r.b
w.E(0,d)
for(v=J.af(r.d.$1(d)),u=r.e,t=e+1;v.t();){s=v.gC(v).a
if(!u.k(0,s))continue
if(w.k(0,s)){p=C.eLi(w,!0,x.N)
p.push(s)
throw C.y(A.DB("Circular reference detected involving component '"+s+"'",q,"INTEGRITY_ERROR",p,B.aO,q,q,q))}if(!p.k(0,s))r.$2(s,t)}w.H(0,d)},
$S:472}
A.dPv.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="Expanded component tree limit exceeded: node count > ",g="RECURSION_ERROR",f=j.a
if(f.W(0,d))return
w=j.b
v=C.a([new C.a3L([d,0,J.kA(w.$1(d)),1])],x.eF)
for(u=j.d,t=j.c;v.length!==0;){s=D.c.gam(v).a
r=s[2]
q=s[1]
p=s[3]
for(;;){if(!(q<r.length)){o=!1
break}n=r[q].a;++q
if(t.k(0,n)){m=f.h(0,n)
if(m==null){l=v.length
if(l>=u)throw C.y(A.awm(h+u,i,g,D.t,B.aO,i,i,i))
v[l-1]=new C.a3L([s[0],q-1,r,p])
v.push(new C.a3L([n,0,J.kA(w.$1(n)),1]))
o=!0
break}k=m}else k=1
if(k>u-p)throw C.y(A.awm(h+u,i,g,D.t,B.aO,i,i,i))
p+=k}if(!o){f.n(0,s[0],p)
v.pop()}}},
$S:3}
A.dYr.prototype={
$4$inDataValue(d,e,f,g){var w,v,u,t,s,r,q,p,o,n=this,m=null,l="path",k="Invalid path syntax: '",j="VALIDATION_FAILED",i="componentId"
if(f>50)throw C.y(A.awm("Global recursion limit exceeded: Depth > 50",m,"RECURSION_ERROR",D.t,B.aO,m,m,m))
if(x.j.b(d)){for(w=J.Q(d),v=f+1,u=0;u<w.gD(d);++u){t=w.h(d,u)
n.$4$inDataValue(t,m,v,g)}return}w=x.f
if(!w.b(d))return
if(g){for(w=J.dr(d),w=w.gT(w),v=f+1;w.t();){t=w.gC(w).b
n.$4$inDataValue(t,m,v,!0)}return}v=J.Q(d)
s=v.h(d,"updateDataModel")
if(w.b(s))w=v.gD(d)===1||v.W(d,"version")
else w=!1
if(w){w=J.Q(s)
r=w.h(s,l)
if(typeof r=="string"){v=$.ege()
v=!v.b.test(r)}else v=!1
if(v){q=k+r+"'"
throw C.y(A.cT(q,m,j,C.a([A.NO("invalid_value",q,"/path",m)],x.w),m,"/path",m))}for(w=w.gc3(s),w=w.gT(w),v=f+2;w.t();){t=w.gC(w)
p=t.b
n.$4$inDataValue(p,m,v,J.E(t.a,"value"))}return}w=n.a
if(w)t=typeof v.h(d,"@path")=="string"
else t=typeof v.h(d,l)=="string"&&!v.W(d,i)
if(t)o=v.h(d,w?"@path":l)
else o=typeof v.h(d,l)=="string"&&typeof v.h(d,i)=="string"?v.h(d,l):m
if(typeof o=="string"){w=$.ege()
w=!w.b.test(o)}else w=!1
if(w)throw C.y(A.cT(k+o+"'",m,j,B.aO,m,m,m))
for(w=v.gc3(d),w=w.gT(w),v=f+1;w.t();){t=w.gC(w).b
n.$4$inDataValue(t,m,v,!1)}},
$S:1151}
A.bBV.prototype={
$1(d){return A.aLz(d)},
$S:235}
A.bBX.prototype={
$1(d){var w=C.a4(d,"~","~0")
return"/"+C.a4(w,"/","~1")},
$S:6}
A.bC_.prototype={
$1(d){return A.aLz(d)},
$S:235}
A.bBW.prototype={
$1(d){var w,v,u,t,s,r,q,p=this
if(!x.f.b(d)||!p.a.E(0,d))return
w=J.Q(d)
v=w.h(d,"properties")
if(x.F.b(v))p.b.v(0,J.fs(J.ie(v),x.N))
for(u=x.W,t=0;t<3;++t){s=w.h(d,B.Qq[t])
if(u.b(s))J.kz(s,p)}r=w.h(d,"$ref")
if(typeof r=="string"){w=D.b.R(r,"#/$defs/")
q=r}else{q=null
w=!1}if(w)p.$1(p.c.h(0,J.a5Y(q,8)))},
$S:20}
A.bC0.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=x.f
if(!g.b(d))return d
w=x.N
v=x.X
u=J.cL(d,w,v)
t=u.h(0,"$ref")
if(typeof t=="string"&&D.b.R(t,"#/$defs/")){s=D.b.aw(t,8)
if(h.a.E(0,s)&&h.b.W(0,s)){r=h.b
r.n(0,s,h.$1(r.h(0,s)))}}r=C.J(w,v)
for(q=u.gc3(u),q=q.gT(q),p=x.j,o=h.c;q.t();){n=q.gC(q)
m=n.a
A:{if("required"===m&&p.b(n.b)){l=[]
n=n.b
n.toString
n=J.af(p.a(n))
while(n.t()){k=n.gC(n)
if(!o.k(0,k))l.push(k)}n=l
break A}if("properties"===m&&g.b(n.b)){l=C.J(w,v)
n=n.b
n.toString
n=J.dr(g.a(n))
n=n.gT(n)
while(n.t()){j=n.gC(n)
i=j.a
if(!o.k(0,i)){i.toString
l.n(0,C.bl(i),j.b)}}n=l
break A}if(("allOf"===m||"anyOf"===m||"oneOf"===m)&&p.b(n.b)){l=[]
n=n.b
n.toString
n=J.af(p.a(n))
while(n.t())l.push(h.$1(n.gC(n)))
n=l
break A}n=n.b
break A}r.n(0,m,n)}return r},
$S:146}
A.bBZ.prototype={
$0(){var w,v,u="anyFunction",t=this.a,s=t.a.gacY(),r=x.eO.a(s.h(0,"$defs")),q=r==null?null:J.cL(r,x.N,x.X)
if(t.e)w=B.d1K
else w=A.eMW(q==null?null:q.h(0,u),s)
if(w==null)return s
t=x.N
r=x.X
v=C.c8(s,t,r)
r=C.J(t,r)
if(q!=null)r.v(0,q)
r.n(0,u,w)
v.n(0,"$defs",r)
return v},
$S:233}
A.c2I.prototype={
$1(d){return this.a.Nr()},
$S:z+50}
A.cih.prototype={
$1(d){var w=this.a,v=w.e,u=C.a3(v).i("ab<1,+(p,C)>")
v=C.I(new C.ab(v,A.ewG(),u),u.i("at.E"))
if(!C.fF(v,w.f))w.Nr()},
$S:301}
A.cij.prototype={
$1(d){return d.a>0},
$S:1153}
A.cii.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g={}
g.a=null
w=i.b
v=e.b
u=v<1/0
t=e.d<1/0
s=w?new C.W(u,t):new C.W(t,u)
r=s.a
q=h
g.a=r
p=s.b
q=p
u=i.c
t=u.length
o=Math.max(0,v-8*(t-1))
n=w&&r?o/t:1/0
m=new A.cik(g,i.d,w,i.e,u,n,i.f)
w=i.a.a
v=w.c
t=r&&w.d!==D.d?D.e:D.F
l=w.d
w=w.e
if(w===D.as&&!q)w=D.n
k=C.a([],x.p)
for(j=0;j<u.length;++j)k.push(m.$1(j))
return C.eJP(k,w,v,h,l,t,8,h,h,D.j)},
$S:139}
A.cik.prototype={
$1(d){var w,v,u,t,s,r=this,q=null,p=r.b[d],o=p.a,n=q,m=p.b
n=m
w=o
if(!r.a.a)v=0
else if(r.c&&!r.d){u=n?0:1
v=u}else v=w
u=r.e[d]
t=w>0?D.O:D.aq
s=r.c&&v===0?r.f:1/0
return new C.hR(new C.bS(v,t,new C.b8(new C.aF(0,s,0,1/0),r.r[d],q),q),new A.acm(u.a))},
$S:1155}
A.e4G.prototype={
$1(d){var w,v=d.h(0,1)
if(v==null){v=d.h(0,2)
v.toString}w=A.f_2(v)
if(d.h(0,1)==null)v=w
else{v=$.eCh()
v=v+w+v}return v},
$S:14}
A.e4H.prototype={
$1(d){var w,v=this.a,u=v.a
if(u==null){v=d.h(0,1)
v.toString}else{u=u.a
w=d.h(0,1)
w.toString
v=u+w+v.a.b}return v},
$S:14}
A.dSI.prototype={
$1(d){return C.n(d.b[1])+$.eCb()},
$S:14}
A.dSJ.prototype={
$1(d){return D.b.p(d).length!==0},
$S:1}
A.dSK.prototype={
$1(d){return D.b.p(d).length!==0},
$S:1}
A.dTK.prototype={
$0(){var w,v,u,t,s,r,q=null,p=this.a
if(p.c===0&&p.b===0&&p.a===0&&!p.d&&p.e===0)return q
w=p.e
v=w===0?q:this.b.$1(w)
w=v==null
u=w?q:v.r
if(p.c>0)w=D.al
else w=w?q:v.w
t=p.b>0?D.bG:q
s=p.a>0?D.tn:q
p=p.d
r=p?"monospace":q
return C.ae(q,q,q,q,s,q,q,q,r,p?B.cem:q,q,u,t,q,w,q,q,!0,q,q,q,q,q,q,q,q)},
$S:1156}
A.dTJ.prototype={
$0(){var w=null,v=this.a,u=v.a
if(u.length===0)return
this.b.push(C.bD(w,w,w,w,w,w,w,w,w,this.c.$0(),u.charCodeAt(0)==0?u:u))
v.a=""},
$S:0}
A.dRr.prototype={
$1(d){var w=d.h(0,0)
w.toString
return C.fi(w.charCodeAt(0)+57344)},
$S:14}
A.dQg.prototype={
$1(d){var w=d.h(0,0)
w.toString
return C.pu(C.a([57344,w.charCodeAt(0)+256],x.t),0,null)},
$S:14}
A.dWt.prototype={
$1(d){var w,v=this
switch(d){case"h1":w=v.a.d
break
case"h2":w=v.a.e
break
case"h3":w=v.a.f
break
case"h4":w=v.a.r
break
case"h5":w=v.a.w
break
case"caption":w=v.a.Q
break
default:w=null
break}return w},
$S:1157}
A.dWs.prototype={
$1(d){var w=null
return d==null?w:C.ae(w,w,w,w,w,w,w,w,w,w,w,d.r,w,w,d.w,w,w,!0,w,w,w,w,w,w,w,w)},
$S:1158}
A.dWr.prototype={
$1(d){return this.a.$1(this.b.$1("h"+C.n(Math.min(d,5))))},
$S:1159}
A.cwn.prototype={
$1(d){var w=this.a
w.aO3()
w.Nr()},
$S:301}
A.cwm.prototype={
$1(d){return this.a.Nr()},
$S:20}
A.dOR.prototype={
$2(d,e){return A.eXN(d,e,this.a.c)},
$S:z+51}
A.c8W.prototype={
$0(){var w,v,u=this,t=u.a,s=u.b
if(t.a){w=u.d
v=w.e
v.toString
u.c.sfe(v.f.$4(u.e,w,s.a.d,new A.c8V(w)))
t.a=!1}else s.Nr()},
$S:12}
A.c8V.prototype={
$1(d){return A.e8M(d,null,this.a.c)},
$S:z+52}
A.e14.prototype={
$1(d){if(this.a.a)this.b.$1(d)},
$S(){return this.c.i("~(0)")}}
A.bQa.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new A.bQ9())},
$S:5}
A.bQ9.prototype={
$0(){},
$S:0}
A.bQb.prototype={
$0(){},
$S:0}
A.bic.prototype={
$0(){var w,v=this.a,u=$.ef6(),t=v.ac(0,u)
if(t===0)return u
for(;;){u=v.a
t=$.e5R()
w=u.a3(0,t).ac(0,$.eCz())
if(w===0){if(t.c===0)C.ay(B.KV)
v=new A.pY(u.aCV(t),v.b-1)}else break}return v},
$S:z+53}
A.dBC.prototype={
$1(d){var w=this.a
if(w.c==null)return
if(w.gib()===B.j_)w.tC()
else if(w.gib()===D.fY)w.Jp(D.fY)},
$S:5}
A.dBh.prototype={
$0(){var w,v,u,t,s=this,r=s.a,q=r.ay,p=s.b
q.push(p)
if(q.length>21)D.c.iE(q,0)
r=r.ch
w=r.length===0?null:D.c.gam(r)
q=w!=null&&w.a===p.a&&s.c-w.c<12e3
v=p.b
if(q){q=r.length
p=w.a
u=w.b
t=C.V("\\s+",!0,!1,!1,!1)
r[q-1]=new F.l7(p,D.b.p(C.a4(u+" "+v,t," ")),w.c)}else r.push(new F.l7(p.a,v,s.c))},
$S:0}
A.dAF.prototype={
$2(d,e){return D.m.ac(e.d,d.d)},
$S:z+56}
A.dAG.prototype={
$0(){return this.a.CW=this.b},
$S:0}
A.dBc.prototype={
$1(d){return d.a!=="professor"},
$S:z+57}
A.dBd.prototype={
$1(d){return d.a!==this.a.cx},
$S:z+25}
A.dBe.prototype={
$0(){},
$S:0}
A.dBf.prototype={
$1(d){return d.aJ()},
$S:z+26}
A.dBb.prototype={
$0(){var w=this.a
w.cx=""+Date.now()
D.c.a9(w.ay)
D.c.a9(w.ch)
w.f=null
w.d=D.fY},
$S:0}
A.dA4.prototype={
$0(){var w,v,u=this.a,t=this.b
u.cx=t.a
w=u.ch
D.c.a9(w)
t=t.c
D.c.v(w,t)
w=u.ay
D.c.a9(w)
v=t.length
D.c.v(w,v>4?D.c.ft(t,v-4):t)
u.f=null
u.d=D.fY},
$S:0}
A.dAO.prototype={
$0(){var w=this.a,v=w.CW,u=C.a3(v).i("X<1>")
v=C.I(new C.X(v,new A.dAN(this.b),u),u.i("M.E"))
return w.CW=v},
$S:0}
A.dAN.prototype={
$1(d){return d.a!==this.a.a},
$S:z+25}
A.dAP.prototype={
$1(d){return d.aJ()},
$S:z+26}
A.dB9.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.bIp()},
$S:0}
A.dBa.prototype={
$2(d,e){var w,v=null,u=this.a,t=u.CW[e],s=u.cx,r=new C.aD(C.i_(t.d,0),0,!1),q=C.q(12)
s=t.a===s?D.o.j(0.16):D.K
w=C.d(t.b,v,1,D.x,v,v,C.ae(v,v,D.f,v,v,v,v,v,v,v,v,v,v,v,D.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
return C.ix(!1,v,!0,v,!0,v,v,v,!0,v,v,v,v,v,v,v,new A.dB7(u,this.b,t),!1,v,v,new C.bj(q,D.A),v,v,C.d(D.b.aQ(D.m.q(C.dm(r)),2,"0")+"/"+D.b.aQ(D.m.q(C.cK(r)),2,"0")+"/"+C.cP(r),v,v,v,v,v,B.axc,v,v,v),s,w,C.be(v,v,v,v,B.bzY,v,v,new A.dB8(u,t),v,v,v,"Excluir conversa",v),v)},
$S:236}
A.dB8.prototype={
$0(){return this.a.Qc(this.b)},
$S:0}
A.dB7.prototype={
$0(){var w=this.b
if(w!=null)w.$0()
this.a.bdL(this.c)},
$S:0}
A.dAa.prototype={
$4(d,e,f,g){var w=x.eR
return C.hj(g,new C.aY(C.ds(D.ax,e,null),new C.aM(D.zQ,D.G,w),w.i("aY<bt.T>")),null,!0)},
$S:108}
A.dA9.prototype={
$3(d,e,f){var w=null
return new C.bL(D.a2,w,w,C.b4(!1,D.H,!0,w,this.a.aIh(new A.dA8(d)),D.h,D.K,0,w,w,w,w,w,D.T),w)},
$C:"$3",
$R:3,
$S:304}
A.dA8.prototype={
$0(){return C.ag(this.a,!1).cf()},
$S:0}
A.dAW.prototype={
$1(d){var w,v=this.a
if(v.c==null||v.dx==null)return
w=v.ax
w.sB(0,w.a-1)
if(w.a<=0)v.a11(!0)},
$S:48}
A.dAJ.prototype={
$0(){return this.a.z=!1},
$S:0}
A.dAj.prototype={
$0(){return this.a.y=this.b},
$S:0}
A.dAL.prototype={
$0(){var w=this.a
w.as=w.Q=this.b.a},
$S:0}
A.dAM.prototype={
$0(){return this.a.Q=null},
$S:0}
A.dAb.prototype={
$1(d){return d.b===D.u4},
$S:467}
A.dAc.prototype={
$0(){return J.ek(this.a)},
$S:466}
A.dAd.prototype={
$0(){var w=this.a
w.id=!0
w.r=null},
$S:0}
A.dAe.prototype={
$0(){var w,v=this.a
v.id=!1
w=this.b.a
v.r=w==="CameraAccessDenied"||w==="CameraAccessDeniedWithoutPrompt"||w==="CameraAccessRestricted"?F.edZ(!0):"N\xe3o consegui abrir a c\xe2mera. Tente novamente."},
$S:0}
A.dAf.prototype={
$0(){var w,v=this.a
v.id=!1
w=this.b
v.r=w instanceof F.tC?w.a:"N\xe3o consegui abrir a c\xe2mera."},
$S:0}
A.dBx.prototype={
$0(){var w=this.a
w.d=this.b
w.f=null
D.c.a9(w.ay)},
$S:0}
A.dBy.prototype={
$0(){return this.a.r=null},
$S:0}
A.dAK.prototype={
$0(){return this.a.e=E.Av},
$S:0}
A.dBg.prototype={
$0(){var w=this.a
w.f=y.K
w.e=E.wn},
$S:0}
A.dAZ.prototype={
$0(){var w=this.b,v=this.a
w.fr=v.a
w.fx=v.b
w.fy=v.c},
$S:0}
A.dB_.prototype={
$0(){return this.b.fy=this.a.c},
$S:0}
A.dB0.prototype={
$0(){var w=this.a
w.f=null
D.c.a9(w.ay)
w.x=!0
w.e=E.oe},
$S:0}
A.dB2.prototype={
$1(d){var w,v=this.a
if(v.c==null||v.dy)return
v.l(new A.dAX(v,d))
if(d===E.ti){w=v.at
if(w!=null)w.V(0)
w=v.p2
if(w!=null)w.V(0)
v.dx=v.p2=null
v.y=!1}},
$S:z+60}
A.dAX.prototype={
$0(){return this.a.e=this.b},
$S:0}
A.dB3.prototype={
$1(d){var w=this.a
if(w.c!=null&&!w.dy)w.a4m(d)},
$S:z+61}
A.dB1.prototype={
$1(d){var w=this.a
if(w.c!=null&&!w.dy)w.l(new A.dAY(w,d))},
$S:3}
A.dAY.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.dB4.prototype={
$0(){return this.a.w=!0},
$S:0}
A.dB5.prototype={
$0(){var w=this.a,v=C.V("permission|notallowed|denied",!1,!1,!1,!1),u=this.b
w.f=v.b.test(u)?F.edZ(this.c===B.j_):u
w.e=E.wn},
$S:0}
A.dB6.prototype={
$0(){return this.a.x=!1},
$S:0}
A.dAV.prototype={
$1(d){return this.a.Cn()},
$S:48}
A.dAg.prototype={
$1(d){var w=this.a
return new A.Uv(w.fr,w.fx,A.exx(),w.a.y,null)},
$S:z+62}
A.dAh.prototype={
$0(){var w,v=this.a
v.d=B.rX
w=this.b
v.fr=w.a
v.fx=w.b
v.fy=w.c
v.r=v.f=null},
$S:0}
A.dA7.prototype={
$1(d){var w=null,v=C.ad(d,D.bz,x.l).w
return C.v(w,C.w(C.a([C.v(w,B.bwC,D.h,w,w,new C.t(D.o.j(0.15),w,C.ai(D.o.j(0.3),1),w,w,w,D.ag),w,48,w,w,w,w,w,48),D.a8,B.eiW,D.ai,B.es7,D.bx,new C.aa(1/0,48,C.cE(B.ehM,w,new A.dA5(this.a,d),C.c1(D.o,w,w,w,w,D.f,w,w,w,w,new C.bj(C.q(999),D.A),w,w,Ax.IO)),w),C.du(B.eir,w,w,w,new A.dA6(d),w,w)],x.p),D.i,w,D.d,D.F,0,D.j),D.h,w,w,B.aJZ,w,w,w,w,new C.P(20,20,20,20+v.r.d),w,w,w)},
$S:305}
A.dA5.prototype={
$0(){C.ag(this.b,!1).aK(null)
this.a.a.d.$0()},
$S:0}
A.dA6.prototype={
$0(){C.ag(this.a,!1).aK(null)
return null},
$S:0}
A.dAi.prototype={
$1(d){return new A.a2N(this.a.ch,null)},
$S:z+63}
A.dBB.prototype={
$1(d){var w=this.a,v=w.dx
if(v==null)F.ext()
else if(w.f===y.V)v.gwd().FW().b6(new A.dBA(w),x.iV)},
$S:73}
A.dBA.prototype={
$1(d){var w
if(d&&this.a.c!=null){w=this.a
w.l(new A.dBz(w))}},
$S:140}
A.dBz.prototype={
$0(){return this.a.f=null},
$S:0}
A.dBm.prototype={
$3(d,e,f){return B.b_k},
$S:71}
A.dBn.prototype={
$0(){var w=this.a
w.yy()
w.a.c.$0()},
$S:0}
A.dBo.prototype={
$0(){C.wp()
this.a.a4n(B.j_)},
$S:0}
A.dBq.prototype={
$3(d,e,f){return B.bzf},
$S:133}
A.dBp.prototype={
$0(){C.wp()
this.a.a4n(D.fY)},
$S:0}
A.dBr.prototype={
$0(){H.q2()
this.a.GX()},
$S:0}
A.dAT.prototype={
$1(d){return this.a.bWq(d,this.b)},
$S:63}
A.dAR.prototype={
$1(d){var w=this.a
return w.ok=w.k3},
$S:464}
A.dAS.prototype={
$1(d){var w,v=this.a,u=v.k4
if(u<=1)return
w=D.k.K(v.ok*d.d,1,u)
v.k3=w
this.b.b3D(w).bT(new A.dAQ())},
$S:463}
A.dAQ.prototype={
$1(d){},
$S:13}
A.dAU.prototype={
$3(d,e,f){return D.ba},
$S:70}
A.dBt.prototype={
$0(){return this.a.p1=this.b.a},
$S:0}
A.dBu.prototype={
$1(d){},
$S:13}
A.dBv.prototype={
$1(d){},
$S:13}
A.dBw.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new A.dBs(w))
w.Cn()},
$S:0}
A.dBs.prototype={
$0(){return this.a.p1=null},
$S:0}
A.dAx.prototype={
$0(){return this.a.aCv()},
$S:0}
A.dAy.prototype={
$0(){return this.a.aCv()},
$S:0}
A.dAz.prototype={
$0(){var w,v,u
H.q2()
w=this.a
v=w.ch
if(v.length!==0)u=D.c.gam(v).b
else{v=w.fy
u=v==null?"":v}A.f2v(this.b,u,w.fr.b+" Art. "+w.fx)},
$S:0}
A.dAA.prototype={
$0(){var w=0,v=C.m(x.H),u=this,t
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:H.q2()
w=2
return C.b(A.ecQ("/me-explique"),$async$$0)
case 2:if(!e&&u.a.c!=null){t=u.a
t.l(new A.dAw(t))}return C.k(null,v)}})
return C.l($async$$0,v)},
$S:2}
A.dAw.prototype={
$0(){return this.a.f="O navegador bloqueou a nova janela do Professor. Libere pop-up para este site e tente de novo."},
$S:0}
A.dAB.prototype={
$0(){H.q2()
this.a.GX()},
$S:0}
A.dAC.prototype={
$0(){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$$0=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:H.q2()
p=r.a
q=p.go
if(q==null){w=1
break}t=4
o=p.k1?D.bcX:D.a2O
w=7
return C.b(q.YV(o),$async$$0)
case 7:if(p.c!=null)p.l(new A.dAu(p))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(p.c!=null)p.l(new A.dAv(p))
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$$0,v)},
$S:2}
A.dAu.prototype={
$0(){var w=this.a
return w.k1=!w.k1},
$S:0}
A.dAv.prototype={
$0(){return this.a.r="A lanterna n\xe3o est\xe1 dispon\xedvel neste aparelho."},
$S:0}
A.dAD.prototype={
$0(){H.q2()
this.a.axk()},
$S:0}
A.dAE.prototype={
$3(d,e,f){var w=null
return C.d(""+D.m.af(e,60)+":"+D.b.aQ(D.m.q(D.m.a3(e,60)),2,"0"),w,w,w,w,w,A4.lL,w,w,w)},
$S:239}
A.dAI.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=e.d,n=isFinite(o)?o:Math.max(0,C.ad(d,D.Y,x.l).w.a.b-430),m=this.a
switch(m.gib().a){case 1:o=m.bnn(d)
break
case 2:o=m.bno(d,o)
break
case 3:o=C.ad(d,D.Y,x.l).w.a.a>=640
w=o?20:16
v=G.ha.j(0.9)
u=C.q(24)
t=C.ai(K.jp,1)
s=D.o.j(0.2)
r=C.q(8)
r=C.v(p,B.bvz,D.h,p,p,new C.t(s,p,C.ai(D.o.j(0.3),1),r,p,p,D.l),p,28,p,p,p,p,p,28)
s=m.fr
q=x.p
s=C.G(C.a([r,D.N,C.a1(C.w(C.a([C.d(s.b+" ("+s.c+")",p,1,D.x,p,p,B.e4o,p,p,p),C.d("Artigo "+m.fx,p,p,p,p,p,A6.B_,p,p,p)],q),D.n,p,D.d,D.e,0,D.j),1),C.du(B.ehX,p,p,p,m.gaxh(),p,C.hE(p,p,K.jp.j(0.8),p,p,p,p,p,p,p,p,D.ca,p,p,p,D.hY,p,D.fu,p,new C.bj(C.q(8),new C.av(D.xY.j(0.6),1,D.B,-1)),p,p,p,D.ey,p,p))],q),D.i,p,D.d,D.e,0,p)
r=m.fy
if(r==null||r.length===0)r="Carregando o texto da norma\u2026"
s=C.a([s,B.a0i,new C.b8(B.aJG,C.dp(C.d(r,p,p,p,p,p,C.ae(p,p,D.f2,p,p,p,p,p,p,p,p,o?13:12,p,p,p,p,1.6,!0,p,p,p,p,p,p,p,p),p,p,p),p,D.E,p,p,p,p,!1,D.C),p)],q)
o=m.e
if(o===E.l4||o===E.j5)D.c.v(s,C.a([B.a0i,C.G(C.a([V.Po,D.N,C.a1(C.d(o===E.j5?"Professor explicando em voz alta\u2026":"Ouvindo sua d\xfavida\u2026",p,p,p,p,p,Ae.wx,p,p,p),1),B.ftH],q),D.i,p,D.d,D.e,0,p)],q))
o=new C.b8(T.n6,C.v(p,C.w(s,D.n,p,D.d,D.F,0,D.j),D.h,p,p,new C.t(v,p,t,u,B.cnG,p,D.l),p,p,p,p,new C.P(w,w,w,w),p,p,p),p)
break
case 0:o=D.ba
break
default:o=p}return C.dp(new C.b8(new C.aF(0,1/0,n,1/0),C.aQ(o,p,p,p),p),p,D.E,p,D.ch,p,p,!1,D.C)},
$S:185}
A.dAH.prototype={
$0(){return this.a.a4n(B.j_)},
$S:0}
A.dAn.prototype={
$0(){var w=this.a
return w.Jp(w.gib())},
$S:0}
A.dAo.prototype={
$0(){var w=0,v=C.m(x.H),u,t=this,s,r
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:s=t.a
r=s.dx
if(r==null){w=1
break}w=3
return C.b(r.gwd().FW(),$async$$0)
case 3:if(e&&s.c!=null)s.l(new A.dAm(s))
case 1:return C.k(u,v)}})
return C.l($async$$0,v)},
$S:2}
A.dAm.prototype={
$0(){return this.a.f=null},
$S:0}
A.dAp.prototype={
$0(){var w=this.a
w.a1B()
w.tC()},
$S:0}
A.dAq.prototype={
$0(){return this.a.a4n(D.fY)},
$S:0}
A.dAr.prototype={
$3(d,e,f){var w=null,v=D.b.p(e.a).length===0,u=D.o.j(v?0.4:1)
return C.b4(!1,D.H,!0,w,C.aG(!1,w,!0,B.dVc,D.bb,!0,w,w,w,w,w,w,w,w,w,w,w,v?w:new A.dAl(this.a),w,w,w,w,w,w,w),D.h,u,0,w,w,D.bb,w,w,D.T)},
$S:1169}
A.dAl.prototype={
$0(){var w=this.a
return w.akV(w.db.a.a)},
$S:0}
A.dAt.prototype={
$2(d,e){return D.N},
$S:11}
A.dAs.prototype={
$2(d,e){var w=null,v=G.ha.j(0.9),u=this.b
return C.b4(!1,D.H,!0,w,C.aG(!1,w,!0,new C.B(D.fg,C.G(C.a([B.bw4,D.aW,C.d(u[e],w,w,w,w,w,U.ok,w,w,w)],x.p),D.i,w,D.d,D.F,0,w),w),D.bg,!0,w,w,w,w,w,w,w,w,w,w,w,new A.dAk(this.a,u,e),w,w,w,w,w,w,w),D.h,v,0,w,w,new C.lB(L.n5),w,w,D.T)},
$S:72}
A.dAk.prototype={
$0(){return this.a.akV(this.b[this.c])},
$S:0}
A.dBj.prototype={
$0(){var w=this.a,v=w.dx
if(v==null)return
H.q2()
w.l(new A.dBi(w,v))},
$S:0}
A.dBi.prototype={
$0(){return this.a.w=this.b.aRj()},
$S:0}
A.dBk.prototype={
$0(){C.wp()
this.a.yy()},
$S:0}
A.dBl.prototype={
$0(){H.q2()
var w=this.a
w.Jp(w.gib())},
$S:0}
A.cwF.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=x.p,l=C.a([],m)
for(w=this.b,v=w.length,u=this.a,t=0;t<v;++t){s=C.a([],m)
if(t>0)s.push(D.aW)
r=u.a.c?4:6
q=w[t]
p=u.gtD().x
p===$&&C.e()
o=new C.ao(999,999)
s.push(C.v(n,n,D.h,n,n,new C.t(D.o,n,n,new C.aB(o,o,o,o),n,n,D.l),n,q*(0.55+0.45*Math.sin((p+t*0.18)*3.141592653589793)),n,n,n,n,n,r))
D.c.v(l,s)}return C.G(l,D.i,n,D.d,D.F,0,n)},
$S:179}
A.cNq.prototype={
$0(){return this.a.w=!0},
$S:0}
A.cNr.prototype={
$0(){var w=this.a
w.r=this.b
w.w=!1},
$S:0}
A.cNt.prototype={
$1(d){var w=this.a
return D.b.k(d.b.toLowerCase(),w)||D.b.k(d.c.toLowerCase(),w)||D.b.k(d.d.toLowerCase(),w)||D.c.aO(d.f,new A.cNs(w))},
$S:1172}
A.cNs.prototype={
$1(d){return D.b.k(d.toLowerCase(),this.a)},
$S:1}
A.cNy.prototype={
$0(){C.ag(this.a,!1).aK(null)
return null},
$S:0}
A.cNz.prototype={
$1(d){return this.a.l(new A.cNx())},
$S:3}
A.cNx.prototype={
$0(){},
$S:0}
A.cNA.prototype={
$0(){C.uT()
var w=this.a
w.l(new A.cNw(w,this.b))
w.D9()},
$S:0}
A.cNw.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.cNB.prototype={
$1(d){var w=this.a
w.l(new A.cNv())
w.D9()},
$S:3}
A.cNv.prototype={
$0(){},
$S:0}
A.cNC.prototype={
$0(){C.uT()
var w=this.a
w.l(new A.cNu(w,this.b))
w.D9()},
$S:0}
A.cNu.prototype={
$0(){var w=this.b
this.a.gSw().sd8(0,w)
return w},
$S:0}
A.cND.prototype={
$0(){var w,v,u
C.wp()
w=this.a
v=w.gCM()
u=D.b.p(w.gSw().a.a)
w=w.r
if(w.length===0)w=null
C.ag(this.b,!1).aK(new A.aIt(v,u,w))},
$S:0}
A.coh.prototype={
$1(d){return D.b.aQ(D.m.q(d),2,"0")},
$S:34}
A.coi.prototype={
$0(){C.ag(this.a,!1).aK(null)
return null},
$S:0}
A.cok.prototype={
$2(d,e){return D.z},
$S:11}
A.coj.prototype={
$2(d,e){var w=null,v=this.a.c[e],u=v.a==="professor",t=u?R.eF:D.o.j(0.1),s=C.q(16),r=u?"Professor":"Voc\xea",q=new C.aD(C.i_(v.c,0),0,!1)
return C.v(w,C.w(C.a([C.d((r+" \xb7 "+(D.b.aQ(D.m.q(C.jr(q)),2,"0")+":"+D.b.aQ(D.m.q(C.kT(q)),2,"0"))).toUpperCase(),w,w,w,w,w,B.e_Z,w,w,w),D.aa,new X.jI(C.d(v.b,w,w,w,w,w,B.eaD,w,w,w),w)],x.p),D.n,w,D.d,D.e,0,D.j),D.h,w,w,new C.t(t,w,w,s,w,w,D.l),w,w,w,w,Ad.ed,w,w,w)},
$S:112}
A.col.prototype={
$0(){var w=this.a
return w.Ps(this.b,A.f9F(w.c),w.gaIw()+".pdf","application/pdf")},
$S:0}
A.com.prototype={
$0(){var w=this.a
return w.Ps(this.b,new Uint8Array(C.jf(D.cU.bL(A.ewV(w.c)))),w.gaIw()+".txt","text/plain")},
$S:0}
A.con.prototype={
$0(){var w=0,v=C.m(x.H),u=this,t
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:H.q2()
w=2
return C.b(C.of(new C.mV(A.ewV(u.a.c))),$async$$0)
case 2:t=u.b
if(t.e!=null)t.a0(x.aU).f.aR(B.dWZ)
return C.k(null,v)}})
return C.l($async$$0,v)},
$S:2}
A.e1x.prototype={
$5$acao$rotuloAcao(d,e,f,g,h){var w=C.J(x.N,x.X)
w.n(0,"id",d)
w.n(0,"component","Card")
w.n(0,"child",d+"Coluna")
w.n(0,"_titulo",e)
w.n(0,"_texto",f)
if(g!=null)w.n(0,"_acao",g)
if(h!=null)w.n(0,"_rotuloAcao",h)
return w},
$3(d,e,f){return this.$5$acao$rotuloAcao(d,e,f,null,null)},
$S:1173}
A.cBU.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new A.cBT(w,d))},
$S:z+66}
A.cBT.prototype={
$0(){var w=this.a.r,v=this.b
D.c.cR(w,new A.cBR(v))
w.push(v)},
$S:0}
A.cBR.prototype={
$1(d){return d.a===this.a.a},
$S:z+27}
A.cBV.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new A.cBS(w,d))},
$S:3}
A.cBS.prototype={
$0(){return D.c.cR(this.a.r,new A.cBQ(this.b))},
$S:0}
A.cBQ.prototype={
$1(d){return d.a===this.a},
$S:z+27}
A.cBG.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.cBF.prototype={
$0(){return this.a.x=this.b},
$S:0}
A.cBJ.prototype={
$0(){return this.a.x=this.b},
$S:0}
A.cBK.prototype={
$1(d){var w=null,v=C.d("Isso chama o modelo "+this.b+" pelo Firebase AI Logic e pode gastar quota ou custo do projeto Google. Limite local: "+this.a.z+" de "+this.c+" chamadas hoje neste aparelho. Os cards locais continuam disponiveis sem gastar quota.",w,w,w,w,w,w,w,w,w)
return As.mM(C.a([C.du(AL.om,w,w,w,new A.cBH(d),w,w),C.cE(B.esC,w,new A.cBI(d),w)],x.p),w,v,w,w,B.esK)},
$S:z+68}
A.cBH.prototype={
$0(){C.ag(this.a,!1).aK(!1)
return null},
$S:0}
A.cBI.prototype={
$0(){C.ag(this.a,!1).aK(!0)
return null},
$S:0}
A.cBL.prototype={
$0(){var w=this.a
w.y=!0
w.x="Chamando Firebase AI com confirmacao. Aguarde os cards."},
$S:0}
A.cBM.prototype={
$0(){var w=this.a.a===0?"O modelo respondeu sem cards A2UI validos. Mantive os cards locais. "+D.c.a5(this.c," "):"Cards gerados pelo Firebase AI e renderizados pelo A2UI. Confira o conteudo na lei antes de confiar."
this.b.x=w},
$S:0}
A.cBN.prototype={
$0(){this.a.x="Erro detalhado no Firebase AI: "+C.n(this.b)+". Nenhum card local foi apagado. Confira Firebase, App Check, modelo no Remote Config e quota do projeto."},
$S:0}
A.cBO.prototype={
$0(){return this.a.y=!1},
$S:0}
A.cBP.prototype={
$0(){return C.dt(this.a)},
$S:0}
A.dUS.prototype={
$1(d){return C.r7(D.v,new A.acH(this.a,this.b,null),0.92,null)},
$S:242}
A.e20.prototype={
$1(d){var w=new C.aD(C.i_(d,0),0,!1)
return D.b.aQ(D.m.q(C.jr(w)),2,"0")+":"+D.b.aQ(D.m.q(C.kT(w)),2,"0")},
$S:34}
A.e2_.prototype={
$1(d){var w=C.n(this.a.$1(d.c)),v=d.a==="professor"?"Professor":"Voc\xea"
return"["+w+"] "+v+": "+d.b},
$S:z+69}
A.e2S.prototype={
$1(d){return D.b.aQ(D.m.q(d),2,"0")},
$S:34}
A.e2V.prototype={
$1(d){var w=new C.aD(C.i_(d,0),0,!1),v=this.a
return C.n(v.$1(C.jr(w)))+":"+C.n(v.$1(C.kT(w)))},
$S:34}
A.e2T.prototype={
$1(d){var w=C.a4(d,"\\","\\\\")
w=C.a4(w,"(","\\(")
w=C.a4(w,")","\\)")
w=C.a4(w,"\xb7","-")
w=C.a4(w,"\u2014","-")
w=C.a4(w,"\u2013","-")
w=C.a4(w,"\u2026","...")
w=C.a4(w,"\u201c",'"')
w=C.a4(w,"\u201d",'"')
w=C.a4(w,"\u2018","'")
return C.a4(w,"\u2019","'")},
$S:6}
A.e2Z.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m=C.a([],x.s)
for(w=d.split("\n"),v=w.length,u=0;u<w.length;w.length===v||(0,C.K)(w),++u){for(t=D.b.dv(w[u],C.V("\\s+",!0,!1,!1,!1)),s=t.length,r="",q=0;q<t.length;t.length===s||(0,C.K)(t),++q){p=t[q]
o=p.length
if(o===0)continue
n=r.length
if(n===0)r=p
else if(n+1+o<=e)r=r+" "+p
else{m.push(r)
r=p}while(r.length>e){m.push(D.b.Z(r,0,e))
r=D.b.aw(r,e)}}m.push(r)}return m},
$S:458}
A.e2X.prototype={
$0(){this.b.push(C.a([],x.s))
this.a.a=48},
$S:0}
A.e2W.prototype={
$4$cinza$negrito$tamanho(d,e,f,g){var w=D.c.gam(this.b),v=f?"F2":"F1"
w.push("BT /"+v+" "+C.n(g)+" Tf "+C.n(e/255)+" g 48 "+(842-this.a.a)+" Td ("+C.n(this.c.$1(d))+") Tj ET")},
$1(d){return this.$4$cinza$negrito$tamanho(d,25,!1,11.5)},
$2$tamanho(d,e){return this.$4$cinza$negrito$tamanho(d,25,!1,e)},
$3$cinza$tamanho(d,e,f){return this.$4$cinza$negrito$tamanho(d,e,!1,f)},
$S:1176}
A.e2Y.prototype={
$1(d){return this.a.push(D.fy.bL(d))},
$S:3}
A.e2U.prototype={
$1(d){return this.a.E(0,D.fy.bL(d))},
$S:3}
A.bp7.prototype={
$1(d){return d instanceof A.vr&&d.a!==!0},
$S:z+70}
A.bp8.prototype={
$1(d){return d.a!==!0},
$S:z+71}
A.bp9.prototype={
$1(d){return d.c},
$S:z+72}
A.bcj.prototype={
$0(){var w=0,v=C.m(x.R),u,t=this,s,r,q,p,o,n
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:q=x.N
p=C.J(q,q)
o=t.a
if(o==null)o=t.b.Yp(x.r)
q=t.b
q.Yp(x.kL)
p.n(0,"x-goog-api-client","gl-dart/5.3.0 fire/5.3.0")
w=o!=null?3:4
break
case 3:w=t.d?5:7
break
case 5:w=8
return C.b(o.gahL().B8(),$async$$0)
case 8:w=6
break
case 7:w=9
return C.b(o.Yr(),$async$$0)
case 9:case 6:s=e
if(s!=null)p.n(0,"X-Firebase-AppCheck",s)
case 4:q=q.a
r=q.gaWn()
if(r)p.n(0,"X-Firebase-AppId",q.b.b)
n=p
w=10
return C.b(A.edE(),$async$$0)
case 10:n.v(0,e)
u=p
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$$0,v)},
$S:540}
A.bgv.prototype={
$1(d){return d.aJ()},
$S:z+73}
A.e2L.prototype={
$0(){var w=this.a
C.n(w)
return new A.SW(w,!1,null)},
$S:z+74}
A.biv.prototype={
$1(d){return d.aJ()},
$S:z+114}
A.bmV.prototype={
$0(){var w=this.a,v=new A.IY(w,w.a.a,"plugins.flutter.io/firebase_app_check")
w.cgd(v,new A.bmU(),x.r)
return v},
$S:z+77}
A.bmU.prototype={
$1(d){return d.a1L()},
$S:z+78}
A.by8.prototype={
$0(){return new A.a4F(this.a.a.a)},
$S:z+79}
A.by7.prototype={
$1(d){var w,v=$.e8D.h(0,this.b.a.a)
if(!this.a.e&&v!=null){w=d
v.E(0,C.bh(J.r(w,"token")))}},
$S:49}
A.by9.prototype={
$0(){return A.eLU(this.a)},
$S:z+80}
A.bmM.prototype={
$1(d){var w=0,v=C.m(x.W),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$$1=C.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=7
return C.b(r.a.ada(),$async$$1)
case 7:q=f
n=A.ef_(null,q)
u=n
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
n=C.a2(l)
if(n instanceof C.i2){p=n
u=A.ef_(p,null)
w=1
break}else{o=n
n=A.ef_(new C.i2("error",J.a_(o),null,null),null)
u=n
w=1
break}w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$$1,v)},
$S:1177}
A.cQQ.prototype={
$1(d){var w=this.a
if(w.c!=null)w.a.toString},
$S:5}
A.cQR.prototype={
$0(){var w,v,u,t,s,r=this.a,q=this.b
r.r=r.r+q
w=r.f
v=r.e.length-w.length
u=r.w
t=r.a
if(v>0){s=Math.min(3,v/14)
s=r.w=u+q*t.f*(1+s)
q=s
for(;;){if(!(q>=1&&w.length<r.e.length))break
w.push(r.r)
q=--r.w}}else r.w=Math.min(1,u+q*t.f)},
$S:0}
A.cwH.prototype={
$0(){var w=this,v=w.a/10*3.141592653589793*2,u=w.b,t=w.c
return w.d.ak(0,Am.BV(v,w.e*(1+w.f*(Math.sin(v*2+u*1.3+t)*0.5+Math.sin(v*3-u*1.7+t*2.3)*0.5))))},
$S:457}
A.cwI.prototype={
$2(d,e){var w,v,u=this
if(e<0.02)return
w=u.d
$.as()
v=C.aE()
v.b=D.aC
v.c=2+3*u.f*(1-d)
v.r=u.a.d[1].j(e*0.5*Math.sin(u.r*3.141592653589793)).gB(0)
u.b.aX(u.c,w+(u.e*0.96-w)*d,v)},
$S:313}
A.bsV.prototype={
$1(d){return"default"},
$S:6}
A.bAk.prototype={
$1(d){return d.Q},
$S:z+29}
A.bAl.prototype={
$1(d){return d.ax},
$S:z+29}
A.bAm.prototype={
$0(){},
$S:0}
A.e5p.prototype={
$1(d){return A.edo(A.ewF(d))},
$S:25}
A.e5q.prototype={
$1(d){return A.edo(A.ed2(d))},
$S:25}
A.e5r.prototype={
$1(d){return"fallback"},
$S:25}
A.e_3.prototype={
$1(d){return C.em(d)!=null&&C.em(d+"T00:00:00Z")==null&&C.em("0000-01-01T"+d)==null},
$S:1}
A.e_4.prototype={
$1(d){var w=C.a(d.split("."),x.s)
if(w.length!==4)return!1
return D.c.cH(w,new A.e_2())},
$S:1}
A.e_2.prototype={
$1(d){var w=C.ba(d,null)
return w!=null&&w>=0&&w<=255},
$S:1}
A.e_5.prototype={
$1(d){var w
try{C.e9Y(d,0,null)
return!0}catch(w){return!1}},
$S:1}
A.btZ.prototype={
$1(d){if(C.hH(d))return d
return x.G.a(d)},
$S:1180}
A.bAp.prototype={
$2(d,e){return new C.b1(C.bl(d),J.dA(x.j.a(e),x.N),x.cW)},
$S:1181}
A.bL7.prototype={
$2(d,e){var w,v,u,t
if(C.hH(e)){C.bl(d)
w=x.N
v=x.X
if(e)u=C.J(w,v)
else{t=x.z
u=C.a7(["not",C.J(t,t)],w,v)}return new C.b1(d,u,x.fE)}return new C.b1(C.bl(d),x.G.a(e),x.fE)},
$S:1182}
A.bL0.prototype={
$2(d,e){if(C.bh(J.r(d,"$id"))!=null)this.a.b.n(0,e.FQ(),d)},
$S:1183}
A.bL_.prototype={
$2$isRootOfResource(d,e){var w,v,u=this,t=u.a
if(t.a!=null)return
if(x.G.b(d)){w=u.b
if(w.k(0,d))return
w.E(0,d)
if(!e&&C.bh(J.r(d,"$id"))!=null)return
w=J.Q(d)
v=u.c
if(C.bh(w.h(d,"$anchor"))===v||C.bh(w.h(d,"$dynamicAnchor"))===v){t.a=d
return}for(t=J.af(w.geL(d));t.t();)u.$2$isRootOfResource(t.gC(t),!1)}else if(x.j.b(d))for(t=J.af(d);t.t();)u.$2$isRootOfResource(t.gC(t),!1)},
$S:455}
A.dUl.prototype={
$1(d){A.euG(d,this.a.a,this.b)},
$S:301}
A.dUk.prototype={
$1(d){var w,v,u,t
for(w=J.af(d),v=x.G,u=this.a;w.t();){t=w.gC(w)
if(v.b(t))u.$1(t)}},
$S:469}
A.bL2.prototype={
$1(d){return $.b8o().$2(this.a,d)},
$S:19}
A.bL4.prototype={
$1(d){return d.c===this.a},
$S:z+30}
A.bL5.prototype={
$1(d){return D.c.hQ(B.agL,new A.bL3(d))},
$S:z+84}
A.bL3.prototype={
$1(d){return d.c===this.a},
$S:z+30}
A.bL6.prototype={
$1(d){return d.c},
$S:z+85}
A.bL1.prototype={
$2$isRootOfResource(d,e){var w,v=this,u=v.a
if(u.a!=null)return
if(x.G.b(d)){w=v.b
if(w.k(0,d))return
w.E(0,d)
if(!e&&C.bh(J.r(d,"$id"))!=null)return
w=J.Q(d)
if(C.bh(w.h(d,"$dynamicAnchor"))===v.c){u.a=d
return}for(u=J.af(w.geL(d));u.t();)v.$2$isRootOfResource(u.gC(u),!1)}else if(x.j.b(d))for(u=J.af(d);u.t();)v.$2$isRootOfResource(u.gC(u),!1)},
$S:455}
A.c1t.prototype={
$1(d){return d.b===J.r(this.a,"error")},
$S:z+86}
A.c1u.prototype={
$1(d){return'["'+d+'"]'},
$S:6}
A.bkx.prototype={
$0(){var w=this.a
if($.o2!==w)A.fdr()
w.aSo()
$.o2=this.b
if(((w.e&=4294967294)&8)!==0)w.apK()
A.dZr()
return null},
$S:0}
A.bFX.prototype={
$0(){this.a.gatH()},
$S:12}
A.bFY.prototype={
$0(){var w=this.a,v=w.gB(w),u=$.o2
$.o2=null
try{this.b.$1(v)}finally{$.o2=u}},
$S:12}
A.bFZ.prototype={
$0(){this.a.gatf()},
$S:12};(function aliases(){var w=A.m0.prototype
w.b6s=w.u
w=A.atl.prototype
w.bag=w.m
w=A.atu.prototype
w.ban=w.m
w=A.axv.prototype
w.b4Q=w.aJ
w=A.nI.prototype
w.BI=w.aJ
w=A.atV.prototype
w.bb3=w.ah
w.bb4=w.m
w=A.aui.prototype
w.bbC=w.ah
w.bbD=w.m})();(function installTearOffs(){var w=a._static_1,v=a._instance_1u,u=a._instance_1i,t=a.installInstanceTearOff,s=a.installStaticTearOff,r=a._static_0,q=a._instance_0u,p=a._static_2
w(A,"fac","eZg",87)
w(A,"exH","esc",18)
w(A,"f6K","f86",18)
w(A,"f6J","xJ",89)
v(A.ayS.prototype,"gceh","cei",67)
var o
u(o=A.aKb.prototype,"gc8X","c8Y",7)
v(o,"gbP3","bP4",22)
t(A.tQ.prototype,"gaZb",0,1,function(){return{subject:"Item"}},["$2$subject","$1"],["Mn","rM"],"is<1,jo>(c?{subject:c})",0,0)
v(A.lU.prototype,"gaUb","m5",94)
w(A,"faw","f_p",1)
w(A,"fax","f_q",1)
w(A,"exF","b7t",5)
w(A,"exE","dRq",5)
w(A,"exC","dRn",5)
w(A,"exD","dRo",5)
w(A,"exB","ec_",5)
w(A,"faa","eTK",92)
w(A,"f4K","dTB",19)
w(A,"f5n","azs",19)
w(A,"evE","eYE",18)
w(A,"f6S","dTG",19)
w(A,"f6Q","f_B",1)
w(A,"f6R","f_K",1)
w(A,"ewd","f_C",1)
w(A,"f6P","f_w",1)
v(A.aBW.prototype,"gbIP","bIQ",13)
v(o=A.aco.prototype,"gbPF","bPG",23)
v(o,"gbPH","bPI",24)
w(A,"faN","ecO",31)
w(A,"f4L","ebz",95)
w(A,"ewG","f1I",96)
s(A,"fdi",4,null,["$4"],["f3v"],2,0)
s(A,"f5M",1,null,["$3","$1","$2"],["e7z",function(d){return A.e7z(d,!1,!0)},function(d,e){return A.e7z(d,e,!0)}],98,0)
r(A,"fab","e2u",99)
q(o=A.aqC.prototype,"gbMK","Sc",4)
q(o,"gbev","bew",8)
q(o,"gbgJ","bgK",8)
q(o,"gbte","Cm",4)
q(o,"gbth","Cn",4)
v(o,"gbNQ","akV",24)
q(o,"gaxh","GX",4)
q(o,"gbf7","axk",8)
v(o=A.amK.prototype,"gbgZ","bh_",64)
q(o,"gbwa","Cz",4)
t(o,"gbwc",0,0,null,["$2$instrucaoSistema$pedido"],["Ir"],65,0,0)
p(A,"exx","dX0",100)
w(A,"dVm","f0I",101)
w(A,"euO","f0B",102)
w(A,"f2O","f0D",103)
w(A,"f2P","f0E",104)
w(A,"f2Q","f0M",105)
w(A,"evq","f9A",106)
w(A,"f2R","f0A",107)
w(A,"euP","f0K",108)
v(A.azP.prototype,"gcel","cem",75)
w(A,"f8Y","b5Q",31)
v(A.aph.prototype,"gbUK","bUL",28)
v(A.arI.prototype,"gbZp","bZq",28)
w(A,"ex4","eMw",109)
w(A,"f7U","ed2",110)
w(A,"f7T","f2_",9)
w(A,"f7V","edo",9)
w(A,"f7W","ewF",9)
w(A,"f7X","f8e",9)
r(A,"rZ","eYY",0)
r(A,"mI","eXy",0)
r(A,"ky","eXq",0)
r(A,"Vz","eXt",0)
r(A,"eed","eXu",0)
r(A,"f9L","eXE",0)
r(A,"f9M","eXK",0)
r(A,"e3a","eXM",0)
r(A,"e3b","eXY",0)
r(A,"exn","eYK",0)
r(A,"f9N","eYL",0)
r(A,"f9O","eYM",0)
r(A,"b7F","eZb",0)
r(A,"exm","eYc",0)
r(A,"eee","eZx",0)
r(A,"f9Q","eZA",0)
r(A,"exo","f_1",0)
r(A,"f9P","eZq",0)
r(A,"f9R","f_P",0)
r(A,"eec","eXr",0)
r(A,"f9S","f08",0)
r(A,"f9T","f09",0)
r(A,"f9U","f0j",0)
r(A,"f9W","f0n",0)
r(A,"f9X","f0O",0)
r(A,"exp","f0Y",0)
r(A,"f9V","f0k",0)
r(A,"exq","f1m",0)
r(A,"f9Y","f1F",0)
r(A,"f9Z","f1H",0)
w(A,"fa_","f8w",7)
w(A,"f6x","f_M",7)
w(A,"f6w","f_r",7)
q(A.aAd.prototype,"gev","m",8)
s(A,"f3U",4,null,["$4"],["f3q"],2,0)
s(A,"f43",4,null,["$4"],["f3r"],2,0)
s(A,"f4G",4,null,["$4"],["f3s"],2,0)
s(A,"f5I",4,null,["$4"],["f3t"],2,0)
s(A,"fcu",4,null,["$4"],["f3u"],2,0)
r(A,"fci","b7Y",113)
p(A,"f5X","dYQ",76)})();(function inheritance(){var w=a.mixin,v=a.mixinHard,u=a.inheritMany,t=a.inherit
u(C.S,[A.nb,A.bsy,A.bsx,A.a7c,A.Wo,A.dLQ,A.cJY,A.bxT,A.bBM,A.bFk,A.bRe,A.R5,A.It,A.b8y,A.b8H,A.aeq,A.aOG,A.lW,A.lq,A.is,A.aRG,A.cdf,A.bhf,A.Pw,A.bfo,A.ayS,A.pW,A.bKt,A.aKb,A.bhV,A.mL,A.I0,A.VQ,A.a6d,A.a63,A.a64,A.bJw,A.awn,A.b8G,A.aKc,A.VT,A.tQ,A.iG,A.blV,A.aZK,A.lo,A.ig,A.rO,A.lU,A.ve,A.bg2,A.aGR,A.h1,A.ju,A.a_g,A.adU,A.cC4,A.cNE,A.T0,A.c1x,A.yx,A.aEg,A.bfW,A.jp,A.caH,A.ls,A.aUr,A.a2E,A.c2U,A.cus,A.a1Q,A.ai4,A.kM,A.oe,A.aBW,A.amp,A.aco,A.m0,A.blJ,A.bKf,A.uy,A.E8,A.Tw,A.cKe,A.a1x,A.Zv,A.awl,A.RD,A.pY,A.tc,A.aIt,A.Y7,A.adu,A.c1e,A.Oo,A.bMs,A.Yb,A.PE,A.bqO,A.a1w,A.c19,A.Rl,A.ayr,A.X_,A.Qm,A.axv,A.eaa,A.cpW,A.bci,A.brQ,A.yc,A.nI,A.azP,A.aB6,A.aD9,A.aLg,A.aIT,A.aGy,A.aIS,A.aB7,A.bQN,A.b9h,A.b9L,A.bmL,A.ab_,A.Xr,A.aB9,A.c2g,A.azx,A.Zg,A.bAi,A.aEG,A.bAj,A.bRQ,A.aI_,A.bKX,A.bKY,A.bKZ,A.ahu,A.mP,A.tW,A.RC,A.aOI,A.aQJ,A.aJ4,A.bcw,A.aDM,A.bzO,A.rv,A.aoW])
u(C.cj,[A.c4T,A.beQ,A.b8z,A.dP4,A.bJc,A.dWh,A.dWf,A.dW9,A.dWa,A.dWb,A.dWc,A.dWd,A.dW1,A.dW_,A.dW0,A.dW2,A.beZ,A.bf2,A.bf6,A.bf7,A.bg_,A.bg0,A.bi0,A.bi1,A.dSY,A.dZW,A.dYl,A.dYm,A.bxw,A.bxI,A.bxC,A.bxK,A.bxN,A.bhF,A.bhp,A.bhq,A.bhE,A.bhC,A.bhz,A.bpt,A.bpn,A.dTH,A.dTI,A.bA5,A.bA1,A.dYo,A.dZf,A.cii,A.dOR,A.dAF,A.dBa,A.dAI,A.dAt,A.dAs,A.cwF,A.cok,A.coj,A.e2Z,A.cwI,A.bAp,A.bL7,A.bL0])
u(C.bA,[A.c4U,A.c4V,A.blF,A.b8A,A.b8B,A.dVP,A.e3F,A.dP5,A.dP3,A.dYj,A.dYk,A.bJv,A.bJ9,A.bJa,A.bJ6,A.bJb,A.dU1,A.dQ6,A.dYt,A.e_0,A.e__,A.dWg,A.dWe,A.dW4,A.dW5,A.dW6,A.dW7,A.dW8,A.e3G,A.dQn,A.dU0,A.dZZ,A.dZY,A.dW3,A.beY,A.bf0,A.beV,A.beW,A.bf5,A.bf4,A.bf3,A.beX,A.bf_,A.boS,A.bg1,A.bTZ,A.bU_,A.bhX,A.bhZ,A.bi_,A.bhW,A.dSZ,A.dPK,A.dQD,A.bU0,A.dQb,A.blW,A.b8J,A.b8C,A.b8F,A.b8D,A.bHt,A.c1y,A.bxP,A.bxF,A.bxD,A.bxL,A.bxO,A.bxy,A.bxx,A.bxt,A.bxu,A.bxv,A.bxJ,A.bxA,A.bfX,A.bhR,A.bhm,A.bhn,A.bho,A.bhP,A.bhQ,A.bhi,A.bhj,A.bhl,A.bhr,A.bht,A.bhA,A.bhB,A.bhD,A.bhu,A.bhw,A.bhx,A.bhy,A.bhT,A.bhs,A.dPS,A.dPT,A.dZ1,A.dZ2,A.beS,A.beT,A.beR,A.bpH,A.bpv,A.bpg,A.bph,A.bpi,A.bpq,A.bpj,A.bpk,A.bpe,A.bpf,A.bpl,A.bpr,A.bpm,A.bpo,A.bpx,A.bpy,A.bpz,A.bpA,A.bpB,A.bpC,A.bpw,A.bpD,A.bpE,A.bpF,A.bpG,A.bpc,A.bpb,A.dRG,A.bA9,A.bAa,A.bA8,A.bA_,A.bzP,A.bzR,A.bzU,A.bA2,A.bA4,A.bA3,A.bA0,A.dQf,A.dTL,A.dUd,A.bKj,A.bKo,A.bKm,A.bKg,A.bKh,A.bKi,A.e3y,A.dYp,A.dYq,A.dU7,A.dPv,A.dYr,A.bBV,A.bBX,A.bC_,A.bBW,A.bC0,A.c2I,A.cih,A.cij,A.cik,A.e4G,A.e4H,A.dSI,A.dSJ,A.dSK,A.dRr,A.dQg,A.dWt,A.dWs,A.dWr,A.cwn,A.cwm,A.c8V,A.e14,A.bQa,A.dBC,A.dBc,A.dBd,A.dBf,A.dAN,A.dAP,A.dAa,A.dA9,A.dAW,A.dAb,A.dB2,A.dB3,A.dB1,A.dAV,A.dAg,A.dA7,A.dAi,A.dBB,A.dBA,A.dBm,A.dBq,A.dAT,A.dAR,A.dAS,A.dAQ,A.dAU,A.dBu,A.dBv,A.dAE,A.dAr,A.cNt,A.cNs,A.cNz,A.cNB,A.coh,A.e1x,A.cBU,A.cBR,A.cBV,A.cBQ,A.cBK,A.dUS,A.e20,A.e2_,A.e2S,A.e2V,A.e2T,A.e2W,A.e2Y,A.e2U,A.bp7,A.bp8,A.bp9,A.bgv,A.biv,A.bmU,A.by7,A.bmM,A.cQQ,A.bsV,A.bAk,A.bAl,A.e5p,A.e5q,A.e5r,A.e_3,A.e_4,A.e_2,A.e_5,A.btZ,A.bL_,A.dUl,A.dUk,A.bL2,A.bL4,A.bL5,A.bL3,A.bL6,A.bL1,A.c1t,A.c1u])
u(C.c3,[A.c4W,A.cK_,A.cJZ,A.cK0,A.bBO,A.bBN,A.bJt,A.bJu,A.bJ7,A.bJ8,A.bJo,A.bJp,A.bJq,A.bJr,A.bJj,A.bJk,A.bJl,A.bJm,A.bJh,A.bJi,A.bJn,A.bJs,A.bJd,A.bJe,A.bJf,A.bJg,A.e_1,A.bi2,A.bi3,A.bU1,A.bU2,A.bU3,A.dRp,A.bxS,A.bxR,A.bxQ,A.bxz,A.bxH,A.bxG,A.bxB,A.bxM,A.bxs,A.bxr,A.bhS,A.bhJ,A.bhK,A.bhL,A.bhM,A.bhI,A.bhH,A.bhG,A.bhO,A.bhN,A.bhk,A.bhh,A.bhg,A.bhU,A.bhv,A.bpd,A.bpp,A.bps,A.bpu,A.bzT,A.bzS,A.bAb,A.bA7,A.bAc,A.bzW,A.bzX,A.bzY,A.bzZ,A.bzV,A.bA6,A.bzQ,A.bKl,A.bKk,A.bKn,A.bBZ,A.dTK,A.dTJ,A.c8W,A.bQ9,A.bQb,A.bic,A.dBh,A.dAG,A.dBe,A.dBb,A.dA4,A.dAO,A.dB9,A.dB8,A.dB7,A.dA8,A.dAJ,A.dAj,A.dAL,A.dAM,A.dAc,A.dAd,A.dAe,A.dAf,A.dBx,A.dBy,A.dAK,A.dBg,A.dAZ,A.dB_,A.dB0,A.dAX,A.dAY,A.dB4,A.dB5,A.dB6,A.dAh,A.dA5,A.dA6,A.dBz,A.dBn,A.dBo,A.dBp,A.dBr,A.dBt,A.dBw,A.dBs,A.dAx,A.dAy,A.dAz,A.dAA,A.dAw,A.dAB,A.dAC,A.dAu,A.dAv,A.dAD,A.dAH,A.dAn,A.dAo,A.dAm,A.dAp,A.dAq,A.dAl,A.dAk,A.dBj,A.dBi,A.dBk,A.dBl,A.cNq,A.cNr,A.cNy,A.cNx,A.cNA,A.cNw,A.cNv,A.cNC,A.cNu,A.cND,A.coi,A.col,A.com,A.con,A.cBT,A.cBS,A.cBG,A.cBF,A.cBJ,A.cBH,A.cBI,A.cBL,A.cBM,A.cBN,A.cBO,A.cBP,A.e2X,A.bcj,A.e2L,A.bmV,A.by8,A.by9,A.cQR,A.cwH,A.bAm,A.bkx,A.bFX,A.bFY,A.bFZ])
u(A.bsy,[A.biA,A.blU])
t(A.biz,A.bsx)
t(A.biB,A.bBM)
t(A.biC,A.bFk)
t(A.Fg,A.bRe)
u(A.Fg,[A.GB,A.a60])
t(A.Kg,A.R5)
t(A.jo,A.lW)
u(A.jo,[A.axy,A.a2S])
u(C.eR,[A.xU,A.awC,A.vi,A.km,A.W1,A.R8,A.Zf,A.DV,A.ag7,A.P1,A.SZ,A.Ii,A.ys,A.PF,A.lV,A.IB,A.Qh,A.ayN,A.Zj,A.bUG,A.JU,A.yT,A.pb,A.hv])
u(A.mL,[A.pX,A.CR,A.Mo,A.B8,A.AP,A.NS])
u(A.bJw,[A.XO,A.aHz])
u(A.ig,[A.mf,A.VO,A.mK,A.VS,A.a6_,A.Av,A.pK])
t(A.I_,A.Av)
u(A.mf,[A.VR,A.a62])
u(A.ve,[A.x_,A.wz,A.EO])
u(A.ju,[A.yj,A.r_,A.uS,A.wC,A.qU,A.yb,A.w0,A.vf])
u(A.T0,[A.aLu,A.aLv])
u(A.yx,[A.Xl,A.a1u,A.a1v,A.Xv,A.WE,A.a6b])
t(A.aZL,A.I_)
t(A.a1O,A.m0)
u(C.R,[A.a65,A.aks,A.Qs,A.aj9,A.M_,A.a3x,A.a3k,A.Uv,A.acH,A.ag3,A.ahF])
u(C.Z,[A.b3P,A.b44,A.b4i,A.b3W,A.b53,A.atu,A.atl,A.b_c,A.amK,A.atV,A.aui])
t(A.aM3,A.b3P)
u(C.T,[A.aZx,A.aKO,A.aEX,A.a2N])
t(A.aRH,A.b44)
u(C.cV,[A.WX,A.a9J,A.agc])
t(A.acm,C.z)
t(A.k5,A.lq)
t(A.aV3,A.b4i)
t(A.aOF,A.b3W)
t(A.aqC,A.b53)
u(C.by,[A.aim,A.aVj])
t(A.aWQ,A.atu)
t(A.aVg,A.atl)
t(A.bpa,A.axv)
t(A.bcg,A.bci)
t(A.e88,A.bcg)
u(A.nI,[A.SW,A.vr,A.aD0,A.aBR,A.aAY,A.aAK,A.ayM])
u(C.aBg,[A.aB5,A.IY])
t(A.b9m,A.b9h)
t(A.b9M,A.b9L)
t(A.a4F,A.bmL)
t(A.Qj,C.aBa)
t(A.cF0,C.a0d)
t(A.c2h,A.c2g)
t(A.JR,C.wB)
t(A.aph,A.atV)
t(A.arI,A.aui)
t(A.ajd,A.aOI)
t(A.a8g,A.ajd)
t(A.aAd,A.aQJ)
t(A.aJ5,A.aJ4)
t(A.Ft,A.aoW)
w(A.b3P,A.RD)
w(A.b44,A.RD)
w(A.b3W,A.RD)
w(A.b4i,A.RD)
v(A.atl,C.ez)
v(A.atu,C.ez)
w(A.b53,C.hG)
v(A.atV,Ab.f6)
v(A.aui,Ab.f6)
w(A.aOI,A.aDM)
w(A.ajd,A.rv)
w(A.aQJ,A.aDM)
w(A.aoW,A.rv)})()
C.bk(b.typeUniverse,JSON.parse('{"ehp":{"fn":["ehp"]},"nb":{"fn":["ehp"]},"GB":{"Fg":[],"R5":[]},"Kg":{"R5":[]},"a60":{"Fg":[]},"axy":{"jo":[],"lW":[]},"jo":{"lW":[]},"eiB":{"bRU":[]},"AP":{"mL":[]},"pX":{"mL":[]},"CR":{"mL":[]},"Mo":{"mL":[]},"B8":{"mL":[]},"NS":{"mL":[]},"ig":{"bF":[]},"mf":{"ig":[],"bF":[]},"mK":{"ig":[],"bF":[]},"VO":{"ig":[],"bF":[]},"VS":{"ig":[],"bF":[]},"a6_":{"ig":[],"bF":[]},"Av":{"ig":[],"bF":[]},"I_":{"ig":[],"bF":[]},"pK":{"ig":[],"bF":[]},"VR":{"mf":[],"ig":[],"bF":[]},"a62":{"mf":[],"ig":[],"bF":[]},"rO":{"bRU":[]},"km":{"fn":["km"]},"x_":{"ve":[]},"wz":{"ve":[]},"EO":{"ve":[]},"yj":{"ju":[]},"r_":{"ju":[]},"uS":{"ju":[]},"wC":{"ju":[]},"qU":{"ju":[]},"yb":{"ju":[]},"w0":{"ju":[]},"vf":{"ju":[]},"adU":{"bF":[]},"aLu":{"T0":[]},"aLv":{"T0":[]},"Xl":{"yx":[]},"a1u":{"yx":[]},"a1v":{"yx":[]},"Xv":{"yx":[]},"WE":{"yx":[]},"a6b":{"yx":[]},"a2S":{"jo":[],"lW":[]},"jp":{"ns":["1"]},"epK":{"bRU":[]},"a2E":{"bF":[]},"a65":{"R":[],"h":[]},"aM3":{"Z":["a65"]},"aZx":{"T":[],"h":[]},"aks":{"R":[],"h":[]},"aRH":{"Z":["aks"]},"WX":{"cV":[],"cZ":[],"h":[]},"k5":{"lq":[]},"acm":{"z":["c"],"wB":[],"c4":[],"z.T":"c"},"a9J":{"cV":[],"cZ":[],"h":[]},"Qs":{"R":[],"h":[]},"aj9":{"R":[],"h":[]},"aV3":{"Z":["Qs"]},"aOF":{"Z":["aj9"]},"agc":{"cV":[],"cZ":[],"h":[]},"pY":{"fn":["pY"]},"aKO":{"T":[],"h":[]},"aEX":{"T":[],"h":[]},"a3x":{"R":[],"h":[]},"a3k":{"R":[],"h":[]},"Uv":{"R":[],"h":[]},"a2N":{"T":[],"h":[]},"M_":{"R":[],"h":[]},"aqC":{"Z":["M_"],"hG":[]},"aim":{"by":[],"aR":[]},"aWQ":{"Z":["a3x"]},"aVg":{"Z":["a3k"]},"b_c":{"Z":["Uv"]},"acH":{"R":[],"h":[]},"amK":{"Z":["acH"]},"SW":{"nI":[]},"vr":{"nI":[]},"aD0":{"nI":[]},"aBR":{"nI":[]},"aAY":{"nI":[]},"aAK":{"nI":[]},"ayM":{"nI":[]},"aB6":{"bF":[]},"aD9":{"bF":[]},"aLg":{"bF":[]},"aIT":{"bF":[]},"aGy":{"bF":[]},"aIS":{"bF":[]},"aB7":{"bF":[]},"JR":{"wB":[],"c4":[]},"ag3":{"R":[],"h":[]},"aph":{"Z":["ag3"]},"ahF":{"R":[],"h":[]},"arI":{"Z":["ahF"]},"aVj":{"by":[],"aR":[]},"eOK":{"bF":[]},"aI_":{"bF":[]},"RC":{"bF":[]},"a8g":{"rv":["1"]},"Ft":{"rv":["1"]},"eF6":{"cV":[],"cZ":[],"h":[]}}'))
C.a4y(b.typeUniverse,JSON.parse('{"eiB":1,"m0":1,"a1O":1,"RD":1,"ajd":1,"aJ4":1,"aJ5":1,"aoW":1}'))
var y={N:" names a catalogId, but '@index' is a system function and belongs to no catalog.",u:" names an unknown system function. The '@' namespace is reserved; only '@index' is defined.",Y:"' cannot be called by agent (allowedCallers is rendererOnly).",P:"' cannot be called by renderer (allowedCallers is agentOnly).",W:"' exceeds maximum allowed arguments count (1000)",R:"' in v1.0 dynamic object. Reserved keys must be in ",C:", or escaped with prefix doubling (e.g. '@",V:"A voz do Professor chegou, mas o aparelho ou navegador bloqueou a reprodu\xe7\xe3o. Toque em Ouvir a voz para liberar o som.",X:"An error occurred during function execution.",K:"Entre na sua conta para conversar com o Professor.",o:"Maximum dynamic value nesting depth exceeded (1000).",v:"The relative weight of this component within a Row or Column. This is similar to the CSS 'flex-grow' property. Note: this may ONLY be set when the component is a direct descendant of a Row or Column.",J:"Unrecognized reserved protocol directive '",F:"^[+-]?(?:[0-9]+\\.?[0-9]*|\\.[0-9]+)(?:[eE][+-]?[0-9]+)?$",G:"assets/images/professor/hero-justice.webp",w:"common_types.json#/$defs/AccessibilityAttributes",a:"https://direitoprime.com.br/catalogos/professor-genui-v1.json",l:"https://json-schema.org/draft/2020-12/schema",H:"https://json-schema.org/draft/2020-12/vocab/validation"}
var x=(function rtii(){var w=C.D
return{mr:w("@<c>"),v:w("lo"),p6:w("I0"),bI:w("eF6"),e:w("km"),aj:w("awn"),i:w("mL"),q:w("mi<S?>"),o:w("kM"),m4:w("AP"),ho:w("Oo"),a4:w("It"),e_:w("is<lq,lW>"),gx:w("oe"),nB:w("WX"),hm:w("X_"),T:w("h1"),mc:w("lq"),bL:w("k5"),fQ:w("pW"),jn:w("ns<k5>"),ht:w("uy"),m:w("a5<c,c>"),jk:w("a5<c,C>"),g8:w("a5<c,U<c,c>>"),J:w("a5<c,S?>"),M:w("c0<c>"),dB:w("tc"),j6:w("Xr"),aV:w("eiB<S?>"),fY:w("azx"),mp:w("mk"),aK:w("lU<a63>"),bo:w("lU<a64>"),du:w("lU<VT>"),iT:w("lU<pW>"),cj:w("lU<c>"),oO:w("lU<U<c,S?>?>"),at:w("l7"),oP:w("a9J"),r:w("IY"),kL:w("ffS"),lW:w("kE"),gY:w("tl"),h:w("jo"),e7:w("a6<L<S?>>"),dj:w("a6<U<c,c>>"),_:w("a6<@>"),c4:w("a6<U<c,@>?>"),B:w("a6<~>"),hC:w("a6<~>([e6i?])"),io:w("Y7"),kh:w("Yb"),fg:w("M<@>"),w:w("o<lo>"),mu:w("o<km>"),mz:w("o<mf>"),k:w("o<mL>"),kb:w("o<mP>"),ds:w("o<w1>"),V:w("o<bv>"),fo:w("o<AP>"),ko:w("o<Oo>"),fO:w("o<It>"),Q:w("o<is<lq,lW>>"),k1:w("o<is<k5,jo>>"),I:w("o<h1>"),O:w("o<F>"),f9:w("o<k5>"),jO:w("o<ns<k5>>"),od:w("o<yc>"),kC:w("o<tc>"),l2:w("o<XO>"),oW:w("o<l7>"),hL:w("o<jo>"),iw:w("o<a6<~>>"),fq:w("o<fS>"),L:w("o<yx>"),kG:w("o<aV>"),jf:w("o<pb>"),iK:w("o<L<mL>>"),dX:w("o<L<h1>>"),l0:w("o<L<c>>"),fC:w("o<L<p>>"),ic:w("o<U<c,S>>"),hq:w("o<U<c,c>>"),bV:w("o<U<c,@>>"),d:w("o<U<c,S?>>"),hd:w("o<U<S?,S?>>"),dP:w("o<x>"),ce:w("o<nI>"),eh:w("o<dI>"),ei:w("o<R5>"),j4:w("o<rv<S?>>"),oc:w("o<+json,operations(U<c,S?>,L<yx>)>"),m_:w("o<+(c,c)>"),c7:w("o<+(p,pW)>"),iR:w("o<+depth,value(p,S?)>"),oh:w("o<+(S?,C)>"),is:w("o<+(p?,pW)>"),eF:w("o<+id,index,refs,total(c,p,L<E8>,p)>"),nY:w("o<+childIndex,expandedSize,height,id(p,p,p,c)>"),mg:w("o<+(ns<lq>?,+(c,p?,c?),c,c)>"),n6:w("o<ju>"),fF:w("o<Fg>"),mG:w("o<fia>"),s:w("o<c>"),gJ:w("o<tQ<k5>>"),mH:w("o<bq>"),j1:w("o<iG>"),p:w("o<h>"),gr:w("o<qA>"),ow:w("o<rO<a63>>"),ec:w("o<rO<a64>>"),il:w("o<rO<VT>>"),mD:w("o<rO<pW>>"),eE:w("o<rO<c>>"),dz:w("o<rO<U<c,S?>?>>"),l4:w("o<aOG>"),lL:w("o<epK>"),n:w("o<O>"),t:w("o<p>"),o0:w("o<a6<~>?>"),c:w("o<S?>"),kc:w("o<iG?>"),u:w("o<~()>"),kz:w("re<lq,aRG>"),gq:w("re<jo,U<c,S?>>"),h1:w("pb"),lj:w("L<mL>"),ew:w("L<It>"),l_:w("L<U<c,c>>"),j7:w("L<U<S?,S?>>"),bF:w("L<c>"),j:w("L<@>"),W:w("L<S?>"),b7:w("BJ"),d7:w("b1<@,@>"),cW:w("b1<c,L<c>>"),fE:w("b1<c,U<c,S?>>"),eB:w("b1<c,S?>"),kF:w("b1<@,S?>"),au:w("U<c,uy>"),lK:w("U<c,S>"),pk:w("U<c,ve>"),R:w("U<c,c>"),P:w("U<c,@>"),dV:w("U<c,p>"),f:w("U<@,@>"),co:w("U<c,+allowedChildren,allowedParents(L<c>?,L<c>?)>"),G:w("U<c,S?>"),gd:w("U<c,+catalog,metadata,position,properties,type(c?,U<c,S?>?,p,U<c,@>,c)?>"),F:w("U<S?,S?>"),ca:w("eV<c,c>"),hV:w("ab<km,c>"),gQ:w("ab<c,c>"),bl:w("ab<ns<k5>,+(p,C)>"),l:w("dd"),D:w("Qm"),iV:w("bC"),K:w("S"),jc:w("JU"),j9:w("nI"),a:w("rv<@>"),kr:w("rv<S?>"),lQ:w("+closure,raw(a6<~>([e6i?]),S?)"),hN:w("+(c,U<c,S?>)"),ot:w("+(c,c)"),d6:w("+(c,ld)"),oo:w("+logado,premium(C,C?)"),i2:w("+pending,value(C,S?)"),eq:w("+(p,pW)"),dx:w("+allowedChildren,allowedParents(L<c>?,L<c>?)"),gA:w("+(c,km,C)"),U:w("+(ns<lq>?,+(c,p?,c?),c,c)"),lH:w("ve"),lu:w("ou"),iW:w("ju"),j5:w("aHz"),dR:w("Fg"),av:w("dZ<km>"),hF:w("dZ<c>"),mO:w("tG"),ev:w("Rl"),lP:w("aIt"),C:w("cu<c>"),N:w("c"),it:w("bRU"),lY:w("agc"),ff:w("vr"),in:w("zN"),eR:w("aM<x>"),bA:w("aM<O>"),Y:w("m4<U<c,S?>>"),fk:w("m4<S?>"),bj:w("my<c,S?>"),cq:w("my<@,S?>"),jJ:w("tV"),j2:w("a1w"),Z:w("z<c>"),iO:w("es<en>"),g3:w("es<p>"),op:w("T0"),he:w("CU<rv<S?>>"),cG:w("CU<Ft<S?>>"),cF:w("X<c>"),mB:w("ed<PE>"),jB:w("ed<vr>"),bm:w("ed<GB>"),dI:w("a1Q"),og:w("fb<c?>"),kH:w("epK"),ny:w("b0<S?>"),bX:w("xj<S>"),gF:w("vC<S>"),b0:w("vC<tQ<lq>>"),eu:w("fjK"),aU:w("fE"),jx:w("hx"),gN:w("jz<E8>"),E:w("jz<c>"),nR:w("oK<rv<S?>>"),oZ:w("oK<Ft<S?>>"),y:w("C"),z:w("@"),S:w("p"),mi:w("WX?"),a7:w("ns<k5>?"),mw:w("uy?"),dN:w("PE?"),g:w("L<@>?"),A:w("L<S?>?"),dZ:w("U<c,@>?"),eO:w("U<@,@>?"),b:w("U<c,S?>?"),X:w("S?"),jZ:w("S?(U<c,@>,ls)"),c1:w("+catalog,metadata,position,properties,type(c?,U<c,S?>?,p,U<c,@>,c)?"),l7:w("eOK?"),x:w("c?"),H:w("~"),lD:w("~()")}})();(function constants(){var w=a.makeConstList
B.tE=new A.km("v0.9",0,9,0,0,"v0_9")
B.bS=new A.km("1.0",1,0,0,2,"v1_0")
B.tF=new A.xU(0,"string")
B.Bx=new A.xU(2,"boolean")
B.ql=new A.xU(5,"validationResult")
B.Wx=new A.xU(6,"any")
B.oy=new A.xU(7,"void_")
B.WK=new A.awC("agentOnly",1,"agentOnly")
B.WL=new A.awC("rendererOnly",0,"rendererOnly")
B.aCL=new C.fl(0.15,C.D("fl<O>"))
B.lX=new A.DV(0,"dynamic")
B.X6=new A.DV(1,"action")
B.aHm=new A.DV(2,"structural")
B.tO=new A.DV(3,"checkable")
B.x4=new A.DV(4,"static")
B.BG=new A.DV(5,"object")
B.aHn=new A.DV(6,"array")
B.aHq=new A.Ii("BLOCKLIST",2,"blocklist")
B.aHr=new A.Ii("IMAGE_SAFETY",4,"imageSafety")
B.aHs=new A.Ii("OTHER",5,"other")
B.aHt=new A.Ii("SAFETY",1,"safety")
B.Xa=new A.Ii("UNKNOWN",0,"unknown")
B.aHu=new A.Ii("PROHIBITED_CONTENT",3,"prohibitedContent")
B.aJd=new C.aF(0,1/0,0,128)
B.aJj=new C.aF(16,1/0,0,1/0)
B.aJu=new C.aF(150,320,0,1/0)
B.aJA=new C.aF(0,270,0,1/0)
B.aJG=new C.aF(0,1/0,0,144)
B.aIH=new C.br(L.n5,D.A,D.A,D.A)
B.aJZ=new C.t(S.qA,null,B.aIH,A0.i5,null,null,D.l)
B.aIN=new C.br(D.A,L.n5,D.A,D.A)
B.aL6=new C.t(Al.a_e,null,B.aIN,null,null,null,D.l)
B.fvO=new A.W1(0,"caret")
B.aNx=new A.qU()
B.fvP=new A.W1(1,"dollar")
B.aNy=new A.qU()
B.fvR=new A.W1(3,"nonWordBoundary")
B.aNA=new A.qU()
B.fvQ=new A.W1(2,"wordBoundary")
B.aNz=new A.qU()
B.aND=new A.b9m()
B.aNF=new A.b9M()
B.dhg={text:0,label:1}
B.dSv=new C.c0(B.dhg,2,x.M)
B.Y1=new A.biA()
B.aNX=new A.yj()
B.fwP=new C.c0(E.ano,1,x.M)
B.fvV=new A.blU()
B.KV=new C.aaY()
B.aOM=new A.aJ5()
B.Yi=new A.x_()
B.aP4=new A.c2h()
B.aPc=new A.cdf()
B.xi=new A.cF0()
B.aQa=new C.Ir(null,D.y,null,null,null,D.bk,null)
B.aSy=new C.hA(0,L.n5)
B.aSW=new A.ayN("PYTHON",1,"python")
B.YW=new A.ayN("LANGUAGE_UNSPECIFIED",0,"unspecified")
B.aT2=new A.h1(55296,57343)
B.oU=new C.F(1,0.44313725490196076,0.44313725490196076,0.47843137254901963,D.p)
B.b_k=new C.ft(Ac.xJ,!0,null,null)
B.aZA=new C.F(1,0.03137254901960784,0.03137254901960784,0.03137254901960784,D.p)
B.b_o=new C.ft(B.aZA,!0,null,null)
B.b1v=new A.IB("AUDIO",4,"audio")
B.b1w=new A.IB("DOCUMENT",5,"document")
B.b1x=new A.IB("IMAGE",2,"image")
B.a01=new A.IB("MODALITY_UNSPECIFIED",0,"unspecified")
B.b1y=new A.IB("TEXT",1,"text")
B.b1z=new A.IB("VIDEO",3,"video")
B.coZ=w([S.qA,G.ha,D.D],x.O)
B.c3M=new C.aZ(D.aQ,D.aY,D.P,B.coZ,null,null)
B.aKD=new C.t(null,null,null,null,null,B.c3M,D.l)
B.b2F=new C.cb(B.aKD,D.aw,null,null)
B.cdw=w([A_.CE,D.xW,D.qv],x.O)
B.c45=new C.aZ(D.aQ,D.aY,D.P,B.cdw,null,null)
B.aL2=new C.t(null,null,null,null,null,B.c45,D.l)
B.b2Y=new C.cb(B.aL2,D.aw,null,null)
B.a0h=new C.it(1,null,null,null,D.ku,null)
B.b4_=new C.it(25,null,null,null,G.ha,null)
B.Za=new C.F(0.8,0.15294117647058825,0.15294117647058825,0.16470588235294117,D.p)
B.a0i=new C.it(21,null,null,null,B.Za,null)
B.a0j=new C.it(25,null,null,null,B.Za,null)
B.b5b=new C.aP(8e5)
B.b6B=new C.P(14,4,14,4)
B.b6C=new C.P(14,6,6,6)
B.b72=new C.P(16,14,16,24)
B.a2c=new A.P1(0,"pronta")
B.a2d=new A.P1(1,"ouvindo")
B.a2e=new A.P1(2,"pensando")
B.a2f=new A.P1(3,"falando")
B.awN=new C.u(!0,D.ca,null,null,null,null,12,D.V,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.esf=new C.H("1. ESCOLHA A LEI",null,B.awN,null,null,null,null,null,null,null,null)
B.bax=new C.aN(1,D.O,B.esf,null)
B.eiB=new C.H("Me Explique de Leis",null,A5.Jj,null,null,null,D.x,null,1,null,null)
B.epf=new C.H("Selecione a lei e o artigo para ouvir o professor explicar",null,Ai.oh,null,null,null,D.x,null,2,null,null)
B.cEk=w([B.eiB,B.epf],x.p)
B.b0d=new C.ei(D.C,D.d,D.e,D.n,null,D.j,null,0,B.cEk,null)
B.bb3=new C.aN(1,D.O,B.b0d,null)
B.ekG=new C.H("Cards do Professor",null,AG.cK,null,null,null,null,null,null,null,null)
B.bb6=new C.aN(1,D.O,B.ekG,null)
B.erH=new C.H("Professor",null,A5.Jj,null,null,null,null,null,null,null,null)
B.bbv=new C.aN(1,D.O,B.erH,null)
B.bcu=new A.lV("BLOCKLIST",6,"blocklist")
B.bcv=new A.lV("TOO_MANY_TOOL_CALLS",16,"tooManyToolCalls")
B.bcw=new A.lV("IMAGE_OTHER",11,"imageOther")
B.bcx=new A.lV("IMAGE_SAFETY",9,"imageSafety")
B.bcy=new A.lV("UNEXPECTED_TOOL_CALL",15,"unexpectedToolCall")
B.bcz=new A.lV("LANGUAGE",14,"language")
B.bcA=new A.lV("MAX_TOKENS",2,"maxTokens")
B.bcB=new A.lV("NO_IMAGE",12,"noImage")
B.bcC=new A.lV("OTHER",19,"other")
B.a2L=new A.lV("RECITATION",4,"recitation")
B.a2M=new A.lV("SAFETY",3,"safety")
B.bcD=new A.lV("SPII",8,"spii")
B.bcE=new A.lV("STOP",1,"stop")
B.bcF=new A.lV("MALFORMED_FUNCTION_CALL",5,"malformedFunctionCall")
B.On=new A.lV("UNKNOWN",0,"unknown")
B.bcG=new A.lV("IMAGE_PROHIBITED_CONTENT",10,"imageProhibitedContent")
B.bcH=new A.lV("MALFORMED_RESPONSE",18,"malformedResponse")
B.bcI=new A.lV("IMAGE_RECITATION",13,"imageRecitation")
B.bcJ=new A.lV("MISSING_THOUGHT_SIGNATURE",17,"missingThoughtSignature")
B.bcK=new A.lV("PROHIBITED_CONTENT",7,"prohibitedContent")
B.e6H=new C.u(!0,D.f,null,"PlusJakartaSans",null,null,16,D.q,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.elf=new C.H("Professor",null,B.e6H,null,null,null,D.x,null,1,null,null)
B.bdh=new C.bS(1,D.aq,B.elf,null)
B.a2U=new C.kE("Too many percent/permill",null,null)
B.bpK=new A.ys("HARM_CATEGORY_IMAGE_HARASSMENT",7,"imageHarassment")
B.a33=new A.ys("UNKNOWN",0,"unknown")
B.bpL=new A.ys("HARM_CATEGORY_HATE_SPEECH",2,"hateSpeech")
B.bpM=new A.ys("HARM_CATEGORY_IMAGE_HATE",5,"imageHate")
B.bpN=new A.ys("HARM_CATEGORY_HARASSMENT",1,"harassment")
B.bpO=new A.ys("HARM_CATEGORY_IMAGE_DANGEROUS_CONTENT",6,"imageDangerousContent")
B.bpP=new A.ys("HARM_CATEGORY_DANGEROUS_CONTENT",4,"dangerousContent")
B.bpQ=new A.ys("HARM_CATEGORY_SEXUALLY_EXPLICIT",3,"sexuallyExplicit")
B.bpR=new A.ys("HARM_CATEGORY_IMAGE_SEXUALLY_EXPLICIT",8,"imageSexuallyExplicit")
B.bpS=new A.PF("HIGH",4,"high")
B.bpT=new A.PF("LOW",2,"low")
B.bpU=new A.PF("MEDIUM",3,"medium")
B.bpV=new A.PF("NEGLIGIBLE",1,"negligible")
B.a34=new A.PF("UNKNOWN",0,"unknown")
B.bql=new C.ah(58005,"MaterialIcons",!1)
B.brp=new C.ah(61569,"MaterialIcons",!1)
B.brN=new C.ah(61898,"MaterialIcons",!1)
B.ED=new C.ah(62107,"MaterialIcons",!1)
B.bub=new C.a8(D.dI,12,D.f,null,null,null)
B.buo=new C.a8(D.kN,12,D.o,null,null,null)
B.buy=new C.a8(Z.Ek,14,D.f,null,null,null)
B.bvv=new C.a8(D.cQ,null,D.ca,null,null,null)
B.bvz=new C.a8(D.aV,16,D.o,null,null,null)
B.bvV=new C.a8(D.cb,12,null,null,null,null)
B.bw2=new C.a8(AY.OM,18,null,null,null,null)
B.bw4=new C.a8(D.fU,12,D.o,null,null,null)
B.bwx=new C.a8(D.cb,16,D.o,null,null,null)
B.bwC=new C.a8(D.hf,24,D.o,null,null,null)
B.bwD=new C.a8(D.dW,null,D.o,null,null,null)
B.bxH=new C.a8(B.ED,32,D.bh,null,null,null)
B.bzf=new C.a8(D.co,null,D.o,null,null,null)
B.bzn=new C.a8(B.ED,24,D.o,null,null,null)
B.bzY=new C.a8(D.cQ,18,B.oU,null,null,null)
B.bAh=new C.a8(D.bW,20,null,null,null,null)
B.bAr=new C.a8(D.fW,null,null,null,null,null)
B.bAO=new C.a8(B0.rh,20,null,null,null,null)
B.bB3=new C.a8(D.aV,14,D.o,null,null,null)
B.e0u=new C.u(!0,B.oU,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bCi=new C.hi(null,null,null,null,null,null,null,null,null,null,null,"Digite uma d\xfavida para o professor\u2026",null,B.e0u,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,B_.k7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!1,null,null,null,null,D.jX,null,null,D.jX,D.jX,!0,null,null,null,null,null)
B.bCt=new C.hi(null,null,null,"Tema dos cards",Aj.ja,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,D.y,null,null,null,null,null,null,null,AM.zT,!0,null,null,null,null,null)
B.a5L=new A.pb("array",1,"list")
B.a5M=new A.pb("boolean",5,"boolean")
B.F1=new A.pb("integer",4,"int")
B.a5N=new A.pb("null",6,"nil")
B.PG=new A.pb("number",3,"num")
B.a5O=new A.pb("object",0,"object")
B.a5P=new A.pb("string",2,"string")
B.fmW=new At.T1(null,null,null)
B.c37=new C.abr(1/0,24,B.fmW,null)
B.a60=new A.wz(!1)
B.c5j=w(["de gen.","de febr.","de mar\xe7","d\u2019abr.","de maig","de juny","de jul.","d\u2019ag.","de set.","d\u2019oct.","de nov.","de des."],x.s)
B.a66=w(["\u0458\u0430\u043d.","\u0444\u0435\u0432.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u0458","\u0458\u0443\u043d.","\u0458\u0443\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043f.","\u043e\u043a\u0442.","\u043d\u043e\u0435.","\u0434\u0435\u043a."],x.s)
B.c5p=w(["{0} {1}","{0} {1}","{0} {1}","{0} {1}"],x.s)
B.a67=w(["\u0416","\u0414","\u0421","\u0421","\u0411","\u0416","\u0421"],x.s)
B.c5t=w(["\u0434\u043e \u043d. \u044d.","\u043d. \u044d."],x.s)
B.c5C=w(["\u0d9a\u0dca\u200d\u0dbb\u0dd2\u0dc3\u0dca\u0dad\u0dd4 \u0db4\u0dd6\u0dbb\u0dca\u0dc0","\u0d9a\u0dca\u200d\u0dbb\u0dd2\u0dc3\u0dca\u0dad\u0dd4 \u0dc0\u0dbb\u0dca\u0dc2"],x.s)
B.c5N=w(["\u13e7\u13d3\u13b7\u13b8 \u13a4\u13b7\u13af\u13cd\u13d7 \u13a6\u13b6\u13c1\u13db","\u13a0\u13c3 \u13d9\u13bb\u13c2"],x.s)
B.a6b=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","y/M/d"],x.s)
B.c5X=w([10,16,12,8],x.n)
B.a6c=w(["\u06cc","\u062f","\u0633","\u0686","\u067e","\u062c","\u0634"],x.s)
B.F6=w(["\u064a\u0648\u0646\u06cd","\u062f\u0648\u0646\u06cd","\u062f\u0631\u06d0\u0646\u06cd","\u0685\u0644\u0631\u0646\u06cd","\u067e\u064a\u0646\u0681\u0646\u06cd","\u062c\u0645\u0639\u0647","\u0627\u0648\u0646\u06cd"],x.s)
B.c60=w(["nt\u0254\u0301ng\u0254\u0301","mp\xf3kwa"],x.s)
B.c62=w(["\u5348\u524d","\u5348\u5f8c"],x.s)
B.a6f=w(["N","P","U","S","\u010c","P","S"],x.s)
B.c67=w(["additionalProperties","unevaluatedProperties","items","unevaluatedItems","contains","propertyNames","not","if","then","else"],x.s)
B.c6b=w(["d, MMMM y, EEEE","d MMMM, y","d MMM, y","dd-MM-yy"],x.s)
B.c6c=w(["y('e')'ko' MMMM'ren' d('a'), EEEE","y('e')'ko' MMMM'ren' d('a')","y('e')'ko' MMM d('a')","yy/M/d"],x.s)
B.c6f=w(["\u0c15\u0c4d\u0c30\u0c40\u0c2a\u0c42","\u0c15\u0c4d\u0c30\u0c40\u0c36"],x.s)
B.a6g=w(["\u0906\u0907\u0924","\u0938\u094b\u092e","\u092e\u0919\u094d\u0917\u0932","\u092c\u0941\u0927","\u092c\u093f\u0939\u093f","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.a6h=w(["\u099c","\u09ab","\u09ae","\u098f","\u09ae","\u099c","\u099c","\u0986","\u099b","\u0985","\u09a8","\u09a1"],x.s)
B.a6i=w(["\u0ea1.\u0e81.","\u0e81.\u0e9e.","\u0ea1.\u0e99.","\u0ea1.\u0eaa.","\u0e9e.\u0e9e.","\u0ea1\u0eb4.\u0e96.","\u0e81.\u0ea5.","\u0eaa.\u0eab.","\u0e81.\u0e8d.","\u0e95.\u0ea5.","\u0e9e.\u0e88.","\u0e97.\u0ea7."],x.s)
B.a6j=w(["p\xfchap\xe4ev","esmasp\xe4ev","teisip\xe4ev","kolmap\xe4ev","neljap\xe4ev","reede","laup\xe4ev"],x.s)
B.c6j=w(["\u0b95\u0bbf\u0bb1\u0bbf\u0bb8\u0bcd\u0ba4\u0bc1\u0bb5\u0bc1\u0b95\u0bcd\u0b95\u0bc1 \u0bae\u0bc1\u0ba9\u0bcd","\u0b85\u0ba9\u0bcd\u0ba9\u0bcb \u0b9f\u0bcb\u0bae\u0bbf\u0ba9\u0bbf"],x.s)
B.vh=w(["\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u0623\u0648\u0644","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u062b\u0627\u0646\u064a","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u062b\u0627\u0644\u062b","\u0627\u0644\u0631\u0628\u0639 \u0627\u0644\u0631\u0627\u0628\u0639"],x.s)
B.c6o=w(["\u049a\u0430\u04a3\u0442\u0430\u0440","\u0410\u049b\u043f\u0430\u043d","\u041d\u0430\u0443\u0440\u044b\u0437","\u0421\u04d9\u0443\u0456\u0440","\u041c\u0430\u043c\u044b\u0440","\u041c\u0430\u0443\u0441\u044b\u043c","\u0428\u0456\u043b\u0434\u0435","\u0422\u0430\u043c\u044b\u0437","\u049a\u044b\u0440\u043a\u04af\u0439\u0435\u043a","\u049a\u0430\u0437\u0430\u043d","\u049a\u0430\u0440\u0430\u0448\u0430","\u0416\u0435\u043b\u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.PN=w(["EEEE d. MMMM y","d. MMMM y","d. MMM y","dd.MM.y"],x.s)
B.c6s=w(["\u12d3\u1218\u1270 \u12d3\u1208\u121d","\u12d3\u1218\u1270 \u121d\u1215\u1228\u1275"],x.s)
B.a6n=w(["ne","po","\xfat","st","\u010dt","p\xe1","so"],x.s)
B.c6x=w(["\u0458\u0430\u043d. \u2013 \u043c\u0430\u0440.","\u0430\u043f\u0440. \u2013 \u0458\u0443\u043d.","\u0458\u0443\u043b. \u2013 \u0441\u0435\u043f.","\u043e\u043a\u0442. \u2013 \u0434\u0435\u043a."],x.s)
B.a6o=w(["janu\xe1r","febru\xe1r","m\xe1rcius","\xe1prilis","m\xe1jus","j\xfanius","j\xfalius","augusztus","szeptember","okt\xf3ber","november","december"],x.s)
B.a6p=w(["\u13c6","\u13c9","\u13d4","\u13e6","\u13c5","\u13e7","\u13a4"],x.s)
B.a6r=w(["\u049b\u0430\u04a3.","\u0430\u049b\u043f.","\u043d\u0430\u0443.","\u0441\u04d9\u0443.","\u043c\u0430\u043c.","\u043c\u0430\u0443.","\u0448\u0456\u043b.","\u0442\u0430\u043c.","\u049b\u044b\u0440.","\u049b\u0430\u0437.","\u049b\u0430\u0440.","\u0436\u0435\u043b."],x.s)
B.PP=w(["So.","Mo.","Di.","Mi.","Do.","Fr.","Sa."],x.s)
B.c6M=w(["\u0924\u093f\u0967","\u0924\u093f\u0968","\u0924\u093f\u0969","\u0924\u093f\u096a"],x.s)
B.a6t=w(["V","H","K","Sz","Cs","P","Sz"],x.s)
B.c6Q=w(["y 'm'. MMMM d 'd'., EEEE","y 'm'. MMMM d 'd'.","y-MM-dd","y-MM-dd"],x.s)
B.c6S=w(["Milattan \xd6nce","Milattan Sonra"],x.s)
B.c6V=w(["\u0399\u03b1\u03bd","\u03a6\u03b5\u03b2","\u039c\u03b1\u03c1","\u0391\u03c0\u03c1","\u039c\u03b1\u0390","\u0399\u03bf\u03c5\u03bd","\u0399\u03bf\u03c5\u03bb","\u0391\u03c5\u03b3","\u03a3\u03b5\u03c0","\u039f\u03ba\u03c4","\u039d\u03bf\u03b5","\u0394\u03b5\u03ba"],x.s)
B.a6w=w(["T","H","M","H","T","K","H","E","S","L","M","J"],x.s)
B.F7=w(["ned","pon","uto","sri","\u010det","pet","sub"],x.s)
B.a6z=w(["\u12a5\u1211\u12f5","\u1230\u129e","\u121b\u12ad\u1230\u129e","\u1228\u1261\u12d5","\u1210\u1219\u1235","\u12d3\u122d\u1265","\u1245\u12f3\u121c"],x.s)
B.a6A=w(["1\u5b63\u5ea6","2\u5b63\u5ea6","3\u5b63\u5ea6","4\u5b63\u5ea6"],x.s)
B.F8=w(["Jumapili","Jumatatu","Jumanne","Jumatano","Alhamisi","Ijumaa","Jumamosi"],x.s)
B.a6F=w(["d","h","m","m","e","p","sh"],x.s)
B.a6I=w(["\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 1","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 2","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 3","\u178f\u17d2\u179a\u17b8\u1798\u17b6\u179f\u1791\u17b8 4"],x.s)
B.c7n=w(["y\u202f'\u0436'. d MMMM, EEEE","y\u202f'\u0436'. d MMMM","y\u202f'\u0436'. dd MMM","dd.MM.yy"],x.s)
B.a6K=w(["Jan","Feb","Mas","Eph","Mey","Jun","Jul","Aga","Sep","Okt","Nov","Dis"],x.s)
B.a6L=w(["\u12a5","\u1230","\u121b","\u1228","\u1210","\u12d3","\u1245"],x.s)
B.a6M=w(["\u0906\u0907\u0924\u092c\u093e\u0930","\u0938\u094b\u092e\u092c\u093e\u0930","\u092e\u0919\u094d\u0917\u0932\u092c\u093e\u0930","\u092c\u0941\u0927\u092c\u093e\u0930","\u092c\u093f\u0939\u093f\u092c\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u092c\u093e\u0930","\u0936\u0928\u093f\u092c\u093e\u0930"],x.s)
B.c7w=w([3,4],x.t)
B.c7y=w(["\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09aa\u09c2\u09b0\u09cd\u09ac","\u0996\u09c3\u09b7\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.c7z=w(["\u0b95\u0bbe.1","\u0b95\u0bbe.2","\u0b95\u0bbe.3","\u0b95\u0bbe.4"],x.s)
B.c7A=w(["Prin trimestri","Secont trimestri","Tier\xe7 trimestri","Cuart trimestri"],x.s)
B.F9=w(["\u062c\u0646\u0648\u0631\u06cc","\u0641\u0631\u0648\u0631\u06cc","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u0626\u06cc","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u0626\u06cc","\u0627\u06af\u0633\u062a","\u0633\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a6O=w(["su","ma","ti","ke","to","pe","la"],x.s)
B.a6P=w(["\u039a\u03c5\u03c1\u03b9\u03b1\u03ba\u03ae","\u0394\u03b5\u03c5\u03c4\u03ad\u03c1\u03b1","\u03a4\u03c1\u03af\u03c4\u03b7","\u03a4\u03b5\u03c4\u03ac\u03c1\u03c4\u03b7","\u03a0\u03ad\u03bc\u03c0\u03c4\u03b7","\u03a0\u03b1\u03c1\u03b1\u03c3\u03ba\u03b5\u03c5\u03ae","\u03a3\u03ac\u03b2\u03b2\u03b1\u03c4\u03bf"],x.s)
B.c7H=w(["\u043f\u0440\u0432\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0432\u0442\u043e\u0440\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0442\u0440\u0435\u0442\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435","\u0447\u0435\u0442\u0432\u0440\u0442\u043e \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0458\u0435"],x.s)
B.a6Q=w(["\u10d9","\u10dd","\u10e1","\u10dd","\u10ee","\u10de","\u10e8"],x.s)
B.c7L=w(["\u0431.\u0437.\u0434.","\u0431.\u0437."],x.s)
B.a6R=w(["tammi","helmi","maalis","huhti","touko","kes\xe4","hein\xe4","elo","syys","loka","marras","joulu"],x.s)
B.c7P=w(["I. negyed\xe9v","II. negyed\xe9v","III. negyed\xe9v","IV. negyed\xe9v"],x.s)
B.c8f=w(["1\xfa r\xe1ithe","2\xfa r\xe1ithe","3\xfa r\xe1ithe","4\xfa r\xe1ithe"],x.s)
B.c8i=w(["a h.mm.ss zzzz","a h.mm.ss z","a h.mm.ss","a h.mm"],x.s)
B.a6X=w(["xaneiro","febreiro","marzo","abril","maio","xu\xf1o","xullo","agosto","setembro","outubro","novembro","decembro"],x.s)
B.c8o=w(["y MMMM d, EEEE","y MMMM d","y MMM d","yy/M/d"],x.s)
B.c8s=w(["HH 'h' mm 'min' ss 's' zzzz","HH 'h' mm 'min' ss 's' z","HH 'h' mm 'min' ss 's'","HH 'h' mm"],x.s)
B.a7_=w(["janv\u0101ris","febru\u0101ris","marts","apr\u012blis","maijs","j\u016bnijs","j\u016blijs","augusts","septembris","oktobris","novembris","decembris"],x.s)
B.c8t=w([4,4],x.t)
B.z5=w([4,5],x.t)
B.vi=w(["f.Kr.","e.Kr."],x.s)
B.a73=w(["Januwari","Februwari","Mashi","Ephreli","Meyi","Juni","Julayi","Agasti","Septhemba","Okthoba","Novemba","Disemba"],x.s)
B.ci=w(["{1}, {0}","{1}, {0}","{1}, {0}","{1}, {0}"],x.s)
B.a74=w(["Dydd Sul","Dydd Llun","Dydd Mawrth","Dydd Mercher","Dydd Iau","Dydd Gwener","Dydd Sadwrn"],x.s)
B.a75=w(["\u0ea1\u0eb1\u0e87\u0e81\u0ead\u0e99","\u0e81\u0eb8\u0ea1\u0e9e\u0eb2","\u0ea1\u0eb5\u0e99\u0eb2","\u0ec0\u0ea1\u0eaa\u0eb2","\u0e9e\u0eb6\u0e94\u0eaa\u0eb0\u0e9e\u0eb2","\u0ea1\u0eb4\u0e96\u0eb8\u0e99\u0eb2","\u0e81\u0ecd\u0ea5\u0eb0\u0e81\u0ebb\u0e94","\u0eaa\u0eb4\u0e87\u0eab\u0eb2","\u0e81\u0eb1\u0e99\u0e8d\u0eb2","\u0e95\u0eb8\u0ea5\u0eb2","\u0e9e\u0eb0\u0e88\u0eb4\u0e81","\u0e97\u0eb1\u0e99\u0ea7\u0eb2"],x.s)
B.c8A=w(["prije Krista","poslije Krista"],x.s)
B.a76=w(["Paz","Pzt","Sal","\xc7ar","Per","Cum","Cmt"],x.s)
B.a77=w(["\u091c\u0928\u0935\u0930\u0940","\u092b\u093c\u0930\u0935\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u0948\u0932","\u092e\u0908","\u091c\u0942\u0928","\u091c\u0941\u0932\u093e\u0908","\u0905\u0917\u0938\u094d\u0924","\u0938\u093f\u0924\u0902\u092c\u0930","\u0905\u0915\u094d\u091f\u0942\u092c\u0930","\u0928\u0935\u0902\u092c\u0930","\u0926\u093f\u0938\u0902\u092c\u0930"],x.s)
B.a78=w([1,10,100,1000,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12,1e13,1e14,1e15,1e16,1e17,1e18,1e19,1e20,1e21,1e22],x.n)
B.c8I=w(["zzzz HH:mm:ss","z HH:mm:ss","H:mm:ss","H:mm"],x.s)
B.PQ=w(["jan","feb","mar","apr","mai","jun","jul","aug","sep","okt","nov","des"],x.s)
B.a79=w(["\u0ea7\u0eb1\u0e99\u0ead\u0eb2\u0e97\u0eb4\u0e94","\u0ea7\u0eb1\u0e99\u0e88\u0eb1\u0e99","\u0ea7\u0eb1\u0e99\u0ead\u0eb1\u0e87\u0e84\u0eb2\u0e99","\u0ea7\u0eb1\u0e99\u0e9e\u0eb8\u0e94","\u0ea7\u0eb1\u0e99\u0e9e\u0eb0\u0eab\u0eb1\u0e94","\u0ea7\u0eb1\u0e99\u0eaa\u0eb8\u0e81","\u0ea7\u0eb1\u0e99\u0ec0\u0eaa\u0ebb\u0eb2"],x.s)
B.c8U=w(["I. n.\xe9v","II. n.\xe9v","III. n.\xe9v","IV. n.\xe9v"],x.s)
B.a7a=w(["S","P","A","T","K","P","\u0160"],x.s)
B.a7b=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u06d0\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a7c=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d 'de' MMM 'de' y","dd/MM/y"],x.s)
B.c8Z=w(["Ion","Chwef","Maw","Ebr","Mai","Meh","Gorff","Awst","Medi","Hyd","Tach","Rhag"],x.s)
B.c91=w(["Qabel Kristu","Wara Kristu"],x.s)
B.c97=w(["EEEE d MMMM y","d MMMM y","y MMM d","y-MM-dd"],x.s)
B.b0=w([5,6],x.t)
B.c9f=w(["\u0441\u0456\u0447\u0435\u043d\u044c","\u043b\u044e\u0442\u0438\u0439","\u0431\u0435\u0440\u0435\u0437\u0435\u043d\u044c","\u043a\u0432\u0456\u0442\u0435\u043d\u044c","\u0442\u0440\u0430\u0432\u0435\u043d\u044c","\u0447\u0435\u0440\u0432\u0435\u043d\u044c","\u043b\u0438\u043f\u0435\u043d\u044c","\u0441\u0435\u0440\u043f\u0435\u043d\u044c","\u0432\u0435\u0440\u0435\u0441\u0435\u043d\u044c","\u0436\u043e\u0432\u0442\u0435\u043d\u044c","\u043b\u0438\u0441\u0442\u043e\u043f\u0430\u0434","\u0433\u0440\u0443\u0434\u0435\u043d\u044c"],x.s)
B.c9h=w(["1. \xe7eyrek","2. \xe7eyrek","3. \xe7eyrek","4. \xe7eyrek"],x.s)
B.a7j=w(["januar","februar","marts","april","maj","juni","juli","august","september","oktober","november","december"],x.s)
B.a7k=w(["\u043d","\u043f","\u0430","\u0441","\u0447","\u043f","\u0441"],x.s)
B.c9n=w(["\u0908\u0938\u093e-\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u094d\u0935\u0940"],x.s)
B.a7l=w(["Jan.","Feb.","Mrt.","Apr.","Mei","Jun.","Jul.","Aug.","Sep.","Okt.","Nov.","Des."],x.s)
B.c9r=w(["\uc81c 1/4\ubd84\uae30","\uc81c 2/4\ubd84\uae30","\uc81c 3/4\ubd84\uae30","\uc81c 4/4\ubd84\uae30"],x.s)
B.a7n=w(["Su.","M\xe4.","Zi.","Mi.","Du.","Fr.","Sa."],x.s)
B.c9x=w(["\u091c\u0928","\u092b\u0947\u0947\u092c","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932","\u0905\u0917","\u0938\u0947\u092a","\u0905\u0915\u094d\u091f\u094b","\u0928\u094b\u092d\u0947","\u0921\u093f\u0938\u0947"],x.s)
B.c9A=w(["H:mm:ss, zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.c9K=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","d. M. y"],x.s)
B.c9M=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b8\u09cd\u099f","\u09b8\u09c7\u09aa\u09cd\u099f","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","\u09a1\u09bf\u09b8\u09c7"],x.s)
B.a7p=w(["ned","pon","uto","sre","\u010det","pet","sub"],x.s)
B.c9Q=w(["\u062c","\u0641","3","4","5","6","7","8","9","10","11","12"],x.s)
B.Fb=w(["dom","lun","mar","mer","gio","ven","sab"],x.s)
B.azL=new A.hv(0,"custom")
B.azM=new A.hv(1,"typeMismatch")
B.azS=new A.hv(2,"constMismatch")
B.aA_=new A.hv(3,"enumValueNotAllowed")
B.aA6=new A.hv(4,"formatInvalid")
B.VT=new A.hv(5,"refResolutionError")
B.VU=new A.hv(6,"allOfNotMet")
B.JF=new A.hv(7,"anyOfNotMet")
B.JG=new A.hv(8,"oneOfNotMet")
B.aA7=new A.hv(9,"notConditionViolated")
B.fbx=new A.hv(10,"ifThenElseInvalid")
B.JE=new A.hv(11,"requiredPropertyMissing")
B.azN=new A.hv(12,"dependentRequiredMissing")
B.azO=new A.hv(13,"additionalPropertyNotAllowed")
B.azP=new A.hv(14,"minPropertiesNotMet")
B.azQ=new A.hv(15,"maxPropertiesExceeded")
B.fby=new A.hv(16,"propertyNamesInvalid")
B.fbz=new A.hv(17,"patternPropertyValueInvalid")
B.fbA=new A.hv(18,"unevaluatedPropertyNotAllowed")
B.azR=new A.hv(19,"minItemsNotMet")
B.azT=new A.hv(20,"maxItemsExceeded")
B.azU=new A.hv(21,"uniqueItemsViolated")
B.azV=new A.hv(22,"containsInvalid")
B.azW=new A.hv(23,"minContainsNotMet")
B.azX=new A.hv(24,"maxContainsExceeded")
B.fbB=new A.hv(25,"itemInvalid")
B.fbC=new A.hv(26,"prefixItemInvalid")
B.fbD=new A.hv(27,"unevaluatedItemNotAllowed")
B.azY=new A.hv(28,"minLengthNotMet")
B.azZ=new A.hv(29,"maxLengthExceeded")
B.aA0=new A.hv(30,"patternMismatch")
B.aA1=new A.hv(31,"minimumNotMet")
B.aA2=new A.hv(32,"maximumExceeded")
B.aA3=new A.hv(33,"exclusiveMinimumNotMet")
B.aA4=new A.hv(34,"exclusiveMaximumExceeded")
B.aA5=new A.hv(35,"multipleOfInvalid")
B.c9X=w([B.azL,B.azM,B.azS,B.aA_,B.aA6,B.VT,B.VU,B.JF,B.JG,B.aA7,B.fbx,B.JE,B.azN,B.azO,B.azP,B.azQ,B.fby,B.fbz,B.fbA,B.azR,B.azT,B.azU,B.azV,B.azW,B.azX,B.fbB,B.fbC,B.fbD,B.azY,B.azZ,B.aA0,B.aA1,B.aA2,B.aA3,B.aA4,B.aA5],C.D("o<hv>"))
B.a7q=w(["\u05e8\u05d1\u05e2\u05d5\u05df 1","\u05e8\u05d1\u05e2\u05d5\u05df 2","\u05e8\u05d1\u05e2\u05d5\u05df 3","\u05e8\u05d1\u05e2\u05d5\u05df 4"],x.s)
B.Ke=new A.km("v0.9.1",0,9,1,1,"v0_9_1")
B.PR=w([B.tE,B.Ke,B.bS],x.mu)
B.a7r=w(["1.","2.","3.","4.","5.","6.","7.","8.","9.","10.","11.","12."],x.s)
B.lw=w([6,6],x.t)
B.ca2=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d 'de' MMM 'de' y","dd/MM/yy"],x.s)
B.Fc=w(["Januar","Februar","M\xe4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],x.s)
B.a7u=w(["\u13a4\u13c3\u13b8\u13d4\u13c5","\u13a7\u13a6\u13b5","\u13a0\u13c5\u13f1","\u13a7\u13ec\u13c2","\u13a0\u13c2\u13cd\u13ac\u13d8","\u13d5\u13ad\u13b7\u13f1","\u13ab\u13f0\u13c9\u13c2","\u13a6\u13b6\u13c2","\u13da\u13b5\u13cd\u13d7","\u13da\u13c2\u13c5\u13d7","\u13c5\u13d3\u13d5\u13c6","\u13a5\u13cd\u13a9\u13f1"],x.s)
B.a7v=w(["DynamicValue","DynamicNumber","DynamicStringList"],x.s)
B.a7w=w(["\u0b30","\u0b38\u0b4b","\u0b2e","\u0b2c\u0b41","\u0b17\u0b41","\u0b36\u0b41","\u0b36"],x.s)
B.a7x=w(["\u0b9e\u0bbe","\u0ba4\u0bbf","\u0b9a\u0bc6","\u0baa\u0bc1","\u0bb5\u0bbf","\u0bb5\u0bc6","\u0b9a"],x.s)
B.a7y=w(["\u0c9c","\u0cab\u0cc6","\u0cae\u0cbe","\u0c8f","\u0cae\u0cc7","\u0c9c\u0cc2","\u0c9c\u0cc1","\u0c86","\u0cb8\u0cc6","\u0c85","\u0ca8","\u0ca1\u0cbf"],x.s)
B.cac=w(["J\xe4n","Feb","M\xe4r","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],x.s)
B.a7z=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd.MM.yy"],x.s)
B.vk=w(["\u062d","\u0646","\u062b","\u0631","\u062e","\u062c","\u0633"],x.s)
B.a7A=w(["\u0416","\u0414","\u0428","\u0428","\u0411","\u0416","\u0418"],x.s)
B.cai=w(["de gener","de febrer","de mar\xe7","d\u2019abril","de maig","de juny","de juliol","d\u2019agost","de setembre","d\u2019octubre","de novembre","de desembre"],x.s)
B.cal=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d.MM.y\u202f'\u0433'.","d.MM.yy\u202f'\u0433'."],x.s)
B.can=w(["\u0441\u0442\u0443","\u043b\u044e\u0442","\u0441\u0430\u043a","\u043a\u0440\u0430","\u043c\u0430\u0439","\u0447\u044d\u0440","\u043b\u0456\u043f","\u0436\u043d\u0456","\u0432\u0435\u0440","\u043a\u0430\u0441","\u043b\u0456\u0441","\u0441\u043d\u0435"],x.s)
B.rw=w(["j","f","m","a","m","j","j","a","s","o","n","d"],x.s)
B.car=w(["1-\u056b\u0576 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","2-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","3-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f","4-\u0580\u0564 \u0565\u057c\u0561\u0574\u057d\u0575\u0561\u056f"],x.s)
B.Fe=w(["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"],x.s)
B.a7E=w(["\u039a\u03c5\u03c1","\u0394\u03b5\u03c5","\u03a4\u03c1\u03af","\u03a4\u03b5\u03c4","\u03a0\u03ad\u03bc","\u03a0\u03b1\u03c1","\u03a3\u03ac\u03b2"],x.s)
B.cat=w(["\u041c\u042d\u04e8","\u041c\u042d"],x.s)
B.a7F=w(["\u1007\u1014\u103a","\u1016\u1031","\u1019\u1010\u103a","\u1027","\u1019\u1031","\u1007\u103d\u1014\u103a","\u1007\u1030","\u1029","\u1005\u1000\u103a","\u1021\u1031\u102c\u1000\u103a","\u1014\u102d\u102f","\u1012\u102e"],x.s)
B.a7G=w(["Ch\u1ee7 Nh\u1eadt","Th\u1ee9 Hai","Th\u1ee9 Ba","Th\u1ee9 T\u01b0","Th\u1ee9 N\u0103m","Th\u1ee9 S\xe1u","Th\u1ee9 B\u1ea3y"],x.s)
B.cay=w(["1a\xf1 trimiziad","2l trimiziad","3e trimiziad","4e trimiziad"],x.s)
B.a7H=w(["eyenga","mok\u0254l\u0254 mwa yambo","mok\u0254l\u0254 mwa m\xedbal\xe9","mok\u0254l\u0254 mwa m\xeds\xe1to","mok\u0254l\u0254 ya m\xedn\xe9i","mok\u0254l\u0254 ya m\xedt\xe1no","mp\u0254\u0301s\u0254"],x.s)
B.a7J=w(["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"],x.s)
B.a7K=w(["pr. Kr.","po Kr."],x.s)
B.caK=w(["\u1001\u101b\u1005\u103a\u1010\u1031\u102c\u103a \u1019\u1015\u1031\u102b\u103a\u1019\u102e\u1014\u103e\u1005\u103a","\u1001\u101b\u1005\u103a\u1014\u103e\u1005\u103a"],x.s)
B.a7L=w(["jan","feb","mar","apr","maj","jun","jul","avg","sep","okt","nov","dec"],x.s)
B.a7M=w(["eye","ybo","mbl","mst","min","mtn","mps"],x.s)
B.caM=w(["vorm.","nam."],x.s)
B.a7O=w(["\u0cad\u0cbe","\u0cb8\u0ccb","\u0cae\u0c82","\u0cac\u0cc1","\u0c97\u0cc1","\u0cb6\u0cc1","\u0cb6"],x.s)
B.a7P=w(["ian.","feb.","mar.","apr.","mai","iun.","iul.","aug.","sept.","oct.","nov.","dec."],x.s)
B.caV=w(["voor Christus","n\xe1 Christus"],x.s)
B.a7U=w(["\u0a10\u0a24","\u0a38\u0a4b\u0a2e","\u0a2e\u0a70\u0a17\u0a32","\u0a2c\u0a41\u0a71\u0a27","\u0a35\u0a40\u0a30","\u0a38\u0a3c\u0a41\u0a71\u0a15\u0a30","\u0a38\u0a3c\u0a28\u0a40"],x.s)
B.cb9=w(["{1} ({0})","{1} ({0})","{1} ({0})","{1} ({0})"],x.s)
B.a7V=w(["Ean","Feabh","M\xe1rta","Aib","Beal","Meith","I\xfail","L\xfan","MF\xf3mh","DF\xf3mh","Samh","Noll"],x.s)
B.cba=w(["1. \u043a\u0432.","2. \u043a\u0432.","3. \u043a\u0432.","4. \u043a\u0432."],x.s)
B.a7W=w(["\u10d8\u10d0\u10dc\u10d5\u10d0\u10e0\u10d8","\u10d7\u10d4\u10d1\u10d4\u10e0\u10d5\u10d0\u10da\u10d8","\u10db\u10d0\u10e0\u10e2\u10d8","\u10d0\u10de\u10e0\u10d8\u10da\u10d8","\u10db\u10d0\u10d8\u10e1\u10d8","\u10d8\u10d5\u10dc\u10d8\u10e1\u10d8","\u10d8\u10d5\u10da\u10d8\u10e1\u10d8","\u10d0\u10d2\u10d5\u10d8\u10e1\u10e2\u10dd","\u10e1\u10d4\u10e5\u10e2\u10d4\u10db\u10d1\u10d4\u10e0\u10d8","\u10dd\u10e5\u10e2\u10dd\u10db\u10d1\u10d4\u10e0\u10d8","\u10dc\u10dd\u10d4\u10db\u10d1\u10d4\u10e0\u10d8","\u10d3\u10d4\u10d9\u10d4\u10db\u10d1\u10d4\u10e0\u10d8"],x.s)
B.cbh=w(["\u0a08\u0a38\u0a35\u0a40 \u0a2a\u0a42\u0a30\u0a35","\u0a08\u0a38\u0a35\u0a40 \u0a38\u0a70\u0a28"],x.s)
B.cbk=w(["1\u129b\u12cd \u1229\u1265","2\u129b\u12cd \u1229\u1265","3\u129b\u12cd \u1229\u1265","4\u129b\u12cd \u1229\u1265"],x.s)
B.cbm=w(["\u0642\u0628\u0644 \u0627\u0632 \u0645\u06cc\u0644\u0627\u062f","\u0645\u06cc\u0644\u0627\u062f\u06cc"],x.s)
B.cbn=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.a7Y=w(["Z","F","M","A","M","J","L","A","S","O","N","D"],x.s)
B.cbw=w(["\u0561","\u0570"],x.s)
B.cbF=w(["EEEE, d 'ta'\u2019 MMMM y","d 'ta'\u2019 MMMM y","dd MMM y","dd/MM/y"],x.s)
B.cp=w(["{1} {0}","{1} {0}","{1} {0}","{1} {0}"],x.s)
B.a8_=w(["n","p","u","s","\u0161","p","s"],x.s)
B.cbK=w(["I \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","II \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","III \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8","IV \u10d9\u10d5\u10d0\u10e0\u10e2\u10d0\u10da\u10d8"],x.s)
B.cbO=w(["prije nove ere","nove ere"],x.s)
B.cbT=w(["\uc624\uc804","\uc624\ud6c4"],x.s)
B.cbX=w(["\u062c","\u0641","\u0645","\u0627","\u0645","\u062c","\u062c","\u0627","\u0633","\u0627","\u0646","\u062f"],x.s)
B.cbY=w(["leden","\xfanor","b\u0159ezen","duben","kv\u011bten","\u010derven","\u010dervenec","srpen","z\xe1\u0159\xed","\u0159\xedjen","listopad","prosinec"],x.s)
B.cbZ=w(["stycznia","lutego","marca","kwietnia","maja","czerwca","lipca","sierpnia","wrze\u015bnia","pa\u017adziernika","listopada","grudnia"],x.s)
B.a83=w(["p. n. e.","n. e."],x.s)
B.cc5=w(["f\xf8r Kristus","efter Kristus"],x.s)
B.Fh=w(["gen","feb","mar","apr","mag","giu","lug","ago","set","ott","nov","dic"],x.s)
B.vn=w(["1. kvartal","2. kvartal","3. kvartal","4. kvartal"],x.s)
B.ccf=w(["EEEE\u060c d MMMM\u060c y","d MMMM\u060c y","d MMM\u060c y","d/M/yy"],x.s)
B.ccg=w(["v.Chr.","n.Chr."],x.s)
B.cci=w(["\u0b95\u0bbf.\u0bae\u0bc1.","\u0b95\u0bbf.\u0baa\u0bbf."],x.s)
B.cck=w(["\u1798\u17bb\u1793\u200b\u1782\u17d2\u179a\u17b7\u179f\u17d2\u178f\u179f\u1780\u179a\u17b6\u1787","\u1782\u17d2\u179a\u17b7\u179f\u17d2\u178f\u179f\u1780\u179a\u17b6\u1787"],x.s)
B.a86=w(["\u099c\u09be\u09a8\u09c1\u09f1\u09be\u09f0\u09c0","\u09ab\u09c7\u09ac\u09cd\u09f0\u09c1\u09f1\u09be\u09f0\u09c0","\u09ae\u09be\u09f0\u09cd\u099a","\u098f\u09aa\u09cd\u09f0\u09bf\u09b2","\u09ae\u09c7\u2019","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b7\u09cd\u099f","\u099b\u09c7\u09aa\u09cd\u09a4\u09c7\u09ae\u09cd\u09ac\u09f0","\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09f0","\u09a8\u09f1\u09c7\u09ae\u09cd\u09ac\u09f0","\u09a1\u09bf\u099a\u09c7\u09ae\u09cd\u09ac\u09f0"],x.s)
B.ccm=w(["A.M.","G.M."],x.s)
B.a87=w(["J","F","M","A","M","J","J","O","S","O","N","D"],x.s)
B.Fi=w(["\u05d0\u05f3","\u05d1\u05f3","\u05d2\u05f3","\u05d3\u05f3","\u05d4\u05f3","\u05d5\u05f3","\u05e9\u05f3"],x.s)
B.a88=w(["\u0ead\u0eb2","\u0e88","\u0ead","\u0e9e","\u0e9e\u0eab","\u0eaa\u0eb8","\u0eaa"],x.s)
B.dj=w(["AM","PM"],x.s)
B.ccF=w(["\xee.Hr.","d.Hr."],x.s)
B.eO=w(["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],x.s)
B.a89=w(["\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 1","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 2","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 3","\u0e44\u0e15\u0e23\u0e21\u0e32\u0e2a 4"],x.s)
B.ccL=w(["\u0c15\u0c4d\u0c30\u0c40\u0c38\u0c4d\u0c24\u0c41 \u0c2a\u0c42\u0c30\u0c4d\u0c35\u0c02","\u0c15\u0c4d\u0c30\u0c40\u0c38\u0c4d\u0c24\u0c41 \u0c36\u0c15\u0c02"],x.s)
B.a8a=w(["\u0e2d\u0e32\u0e17\u0e34\u0e15\u0e22\u0e4c","\u0e08\u0e31\u0e19\u0e17\u0e23\u0e4c","\u0e2d\u0e31\u0e07\u0e04\u0e32\u0e23","\u0e1e\u0e38\u0e18","\u0e1e\u0e24\u0e2b\u0e31\u0e2a","\u0e28\u0e38\u0e01\u0e23\u0e4c","\u0e40\u0e2a\u0e32\u0e23\u0e4c"],x.s)
B.ccU=w(["\u043f\u0440\u0435\u0434 \u043d\u0430\u0448\u0430\u0442\u0430 \u0435\u0440\u0430","\u043e\u0434 \u043d\u0430\u0448\u0430\u0442\u0430 \u0435\u0440\u0430"],x.s)
B.cd0=w(["\u0411\u0456\u0437\u0434\u0456\u04a3 \u0437\u0430\u043c\u0430\u043d\u044b\u043c\u044b\u0437\u0493\u0430 \u0434\u0435\u0439\u0456\u043d","\u0431\u0456\u0437\u0434\u0456\u04a3 \u0437\u0430\u043c\u0430\u043d\u044b\u043c\u044b\u0437"],x.s)
B.a8b=w(["\u0ab0\u0ab5\u0abf\u0ab5\u0abe\u0ab0","\u0ab8\u0acb\u0aae\u0ab5\u0abe\u0ab0","\u0aae\u0a82\u0a97\u0ab3\u0ab5\u0abe\u0ab0","\u0aac\u0ac1\u0aa7\u0ab5\u0abe\u0ab0","\u0a97\u0ac1\u0ab0\u0ac1\u0ab5\u0abe\u0ab0","\u0ab6\u0ac1\u0a95\u0acd\u0ab0\u0ab5\u0abe\u0ab0","\u0ab6\u0aa8\u0abf\u0ab5\u0abe\u0ab0"],x.s)
B.cd4=w(["jezu krisiti \u0272\u025b","jezu krisiti mink\u025b"],x.s)
B.vo=w(["janvier","f\xe9vrier","mars","avril","mai","juin","juillet","ao\xfbt","septembre","octobre","novembre","d\xe9cembre"],x.s)
B.a8c=w(["urtarrila","otsaila","martxoa","apirila","maiatza","ekaina","uztaila","abuztua","iraila","urria","azaroa","abendua"],x.s)
B.cd9=w(["sv\u0113tdiena","pirmdiena","otrdiena","tre\u0161diena","ceturtdiena","piektdiena","sestdiena"],x.s)
B.cdd=w(["janu\xe1r","febru\xe1r","marec","apr\xedl","m\xe1j","j\xfan","j\xfal","august","september","okt\xf3ber","november","december"],x.s)
B.a8e=w(["BCE","CE"],x.s)
B.fz=w(["BC","AD"],x.s)
B.cde=w(["B.","B.e.","\xc7.a.","\xc7.","C.a.","C.","\u015e."],x.s)
B.a8f=w(["Su","L","Mz","Mc","Y","G","Sa"],x.s)
B.cdk=w(["EEEE, d. MMMM y.","d. MMMM y.","d. MMM y.","dd. MM. y."],x.s)
B.a8g=w(["\u043d\u0434","\u043f\u043d","\u0430\u045e","\u0441\u0440","\u0447\u0446","\u043f\u0442","\u0441\u0431"],x.s)
B.py=w(["s\xf8ndag","mandag","tirsdag","onsdag","torsdag","fredag","l\xf8rdag"],x.s)
B.cdr=w(["I \u0443\u043b\u0438\u0440\u0430\u043b","II \u0443\u043b\u0438\u0440\u0430\u043b","III \u0443\u043b\u0438\u0440\u0430\u043b","IV \u0443\u043b\u0438\u0440\u0430\u043b"],x.s)
B.a8i=w(["niedziela","poniedzia\u0142ek","wtorek","\u015broda","czwartek","pi\u0105tek","sobota"],x.s)
B.cdA=w(["a.","p."],x.s)
B.a8j=w(["janv.","f\xe9vr.","mars","avr.","mai","juin","juill.","ao\xfbt","sept.","oct.","nov.","d\xe9c."],x.s)
B.cdB=w(["prie\u0161 Krist\u0173","po Kristaus"],x.s)
B.z7=w(["a.\u202fm.","p.\u202fm."],x.s)
B.a8k=w(["jaanuar","veebruar","m\xe4rts","aprill","mai","juuni","juuli","august","september","oktoober","november","detsember"],x.s)
B.cdH=w(["pred Kr.","po Kr."],x.s)
B.cdO=w(["tammikuu","helmikuu","maaliskuu","huhtikuu","toukokuu","kes\xe4kuu","hein\xe4kuu","elokuu","syyskuu","lokakuu","marraskuu","joulukuu"],x.s)
B.cdR=w(["1. ceturksnis","2. ceturksnis","3. ceturksnis","4. ceturksnis"],x.s)
B.cdS=w(["\u0434\u043e \u043d. \u0435.","\u043d. \u0435."],x.s)
B.cdW=w(["EEEE, d MMMM 'del' y","d MMMM 'del' y","d MMM y","d/M/yy"],x.s)
B.a8m=w(["\u0e27\u0e31\u0e19\u0e2d\u0e32\u0e17\u0e34\u0e15\u0e22\u0e4c","\u0e27\u0e31\u0e19\u0e08\u0e31\u0e19\u0e17\u0e23\u0e4c","\u0e27\u0e31\u0e19\u0e2d\u0e31\u0e07\u0e04\u0e32\u0e23","\u0e27\u0e31\u0e19\u0e1e\u0e38\u0e18","\u0e27\u0e31\u0e19\u0e1e\u0e24\u0e2b\u0e31\u0e2a\u0e1a\u0e14\u0e35","\u0e27\u0e31\u0e19\u0e28\u0e38\u0e01\u0e23\u0e4c","\u0e27\u0e31\u0e19\u0e40\u0e2a\u0e32\u0e23\u0e4c"],x.s)
B.a8n=w(["Ianuali","Pepeluali","Malaki","\u02bbApelila","Mei","Iune","Iulai","\u02bbAukake","Kepakemapa","\u02bbOkakopa","Nowemapa","Kekemapa"],x.s)
B.cdZ=w(["CC","OC"],x.s)
B.a8o=w(["01","02","03","04","05","06","07","08","09","10","11","12"],x.s)
B.ce1=w(["S","L","M","K","M","C","L","S","W","P","L","G"],x.s)
B.mx=w(["S","M","T","O","T","F","L"],x.s)
B.ce7=w(["\u0570\u0578\u0582\u0576\u057e\u0561\u0580\u056b","\u0583\u0565\u057f\u0580\u057e\u0561\u0580\u056b","\u0574\u0561\u0580\u057f\u056b","\u0561\u057a\u0580\u056b\u056c\u056b","\u0574\u0561\u0575\u056b\u057d\u056b","\u0570\u0578\u0582\u0576\u056b\u057d\u056b","\u0570\u0578\u0582\u056c\u056b\u057d\u056b","\u0585\u0563\u0578\u057d\u057f\u0578\u057d\u056b","\u057d\u0565\u057a\u057f\u0565\u0574\u0562\u0565\u0580\u056b","\u0570\u0578\u056f\u057f\u0565\u0574\u0562\u0565\u0580\u056b","\u0576\u0578\u0575\u0565\u0574\u0562\u0565\u0580\u056b","\u0564\u0565\u056f\u057f\u0565\u0574\u0562\u0565\u0580\u056b"],x.s)
B.cea=w(["\xc71","\xc72","\xc73","\xc74"],x.s)
B.cee=w(["Ch1","Ch2","Ch3","Ch4"],x.s)
B.ceg=w(["gen.","febr.","mar\xe7","abr.","maig","juny","jul.","ag.","set.","oct.","nov.","des."],x.s)
B.a8q=w(["\u0930\u0935\u093f","\u0938\u094b\u092e","\u092e\u0902\u0917\u0932","\u092c\u0941\u0927","\u0917\u0941\u0930\u0941","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.YX=new A.h1(48,57)
B.cej=w([B.YX],x.I)
B.cem=w(["Courier"],x.s)
B.io=w(["D","L","M","M","J","V","S"],x.s)
B.a8r=w(["\u0b9c\u0ba9.","\u0baa\u0bbf\u0baa\u0bcd.","\u0bae\u0bbe\u0bb0\u0bcd.","\u0b8f\u0baa\u0bcd.","\u0bae\u0bc7","\u0b9c\u0bc2\u0ba9\u0bcd","\u0b9c\u0bc2\u0bb2\u0bc8","\u0b86\u0b95.","\u0b9a\u0bc6\u0baa\u0bcd.","\u0b85\u0b95\u0bcd.","\u0ba8\u0bb5.","\u0b9f\u0bbf\u0b9a."],x.s)
B.bZF=new C.lX("cf88","Constitui\xe7\xe3o Federal de 1988","CF/88","Constitui\xe7\xe3o Cidad\xe3 de 1988","cf",D.t)
B.bZz=new C.lX("cp","C\xf3digo Penal","CP","Decreto-Lei n\xba 2.848/1940","CP_CODIGO_PENAL",D.t)
B.bZG=new C.lX("cc","C\xf3digo Civil","CC","Lei n\xba 10.406/2002","CC_CODIGO_CIVIL",D.t)
B.bZH=new C.lX("clt","Consolida\xe7\xe3o das Leis do Trabalho","CLT","Decreto-Lei n\xba 5.452/1943","CLT_CONSOLIDACAO_LEIS_TRABALHO",D.t)
B.bZy=new C.lX("cpc","C\xf3digo de Processo Civil","CPC","Lei n\xba 13.105/2015","CPC_CODIGO_PROCESSO_CIVIL",D.t)
B.bZA=new C.lX("cpp","C\xf3digo de Processo Penal","CPP","Decreto-Lei n\xba 3.689/1941","CPP_CODIGO_PROCESSO_PENAL",D.t)
B.bZE=new C.lX("cdc","C\xf3digo de Defesa do Consumidor","CDC","Lei n\xba 8.078/1990","CDC_CODIGO_DEFESA_CONSUMIDOR",D.t)
B.bZD=new C.lX("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN","Lei n\xba 5.172/1966","CTN_CODIGO_TRIBUTARIO_NACIONAL",D.t)
B.bZB=new C.lX("eca","Estatuto da Crian\xe7a e do Adolescente","ECA","Lei n\xba 8.069/1990","ECA_ESTATUTO_CRIANCA_ADOLESCENTE",D.t)
B.bZC=new C.lX("eoab","Estatuto da OAB","EOAB","Estatuto da Advocacia e da OAB \xb7 Lei 8.906/94","EOAB_ESTATUTO_OAB",D.t)
B.a8s=w([B.bZF,B.bZz,B.bZG,B.bZH,B.bZy,B.bZA,B.bZE,B.bZD,B.bZB,B.bZC],C.D("o<lX>"))
B.a8t=w(["avanti Cristo","dopo Cristo"],x.s)
B.a8u=w(["\u09b0\u09ac\u09bf","\u09b8\u09cb\u09ae","\u09ae\u0999\u09cd\u0997\u09b2","\u09ac\u09c1\u09a7","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf","\u09b6\u09c1\u0995\u09cd\u09b0","\u09b6\u09a8\u09bf"],x.s)
B.cew=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","d.M.y\u202f'\u0433'."],x.s)
B.a8v=w(["Jan","Feb","Mac","Apr","Mei","Jun","Jul","Ogo","Sep","Okt","Nov","Dis"],x.s)
B.ceA=w(["EEEE 'den' d. MMMM y","d. MMMM y","d. MMM y","dd.MM.y"],x.s)
B.ceF=w(["ap.","ip."],x.s)
B.vq=w(["Ene","Peb","Mar","Abr","May","Hun","Hul","Ago","Set","Okt","Nob","Dis"],x.s)
B.Fk=w(["Jan","Feb","M\xe4r","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"],x.s)
B.ceO=w(["\u043f\u0440\u0432\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0434\u0440\u0443\u0433\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0442\u0440\u0435\u045b\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","\u0447\u0435\u0442\u0432\u0440\u0442\u0438 \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.ceT=w(["1. hiruhilekoa","2. hiruhilekoa","3. hiruhilekoa","4. hiruhilekoa"],x.s)
B.vr=w(["{1}, {0}","{1}, {0}","{1}, {0}","{1} {0}"],x.s)
B.a8A=w(["\u17a2","\u1785","\u17a2","\u1796","\u1796","\u179f","\u179f"],x.s)
B.a8B=w(["januar","februar","mart","april","maj","jun","jul","avgust","septembar","oktobar","novembar","decembar"],x.s)
B.eP=w(["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],x.s)
B.a8C=w(["\u053f","\u0535","\u0535","\u0549","\u0540","\u0548","\u0547"],x.s)
B.pA=w(["\u661f\u671f\u65e5","\u661f\u671f\u4e00","\u661f\u671f\u4e8c","\u661f\u671f\u4e09","\u661f\u671f\u56db","\u661f\u671f\u4e94","\u661f\u671f\u516d"],x.s)
B.cf8=w(["EEEE d MMMM y","d MMMM y","d MMM, y","d/M/y"],x.s)
B.cf9=w(["\u0d1e\u0d3e","\u0d24\u0d3f","\u0d1a\u0d4a","\u0d2c\u0d41","\u0d35\u0d4d\u0d2f\u0d3e","\u0d35\u0d46","\u0d36"],x.s)
B.Fl=w(["\u1798\u1780\u179a\u17b6","\u1780\u17bb\u1798\u17d2\u1797\u17c8","\u1798\u17b8\u1793\u17b6","\u1798\u17c1\u179f\u17b6","\u17a7\u179f\u1797\u17b6","\u1798\u17b7\u1790\u17bb\u1793\u17b6","\u1780\u1780\u17d2\u1780\u178a\u17b6","\u179f\u17b8\u17a0\u17b6","\u1780\u1789\u17d2\u1789\u17b6","\u178f\u17bb\u179b\u17b6","\u179c\u17b7\u1785\u17d2\u1786\u17b7\u1780\u17b6","\u1792\u17d2\u1793\u17bc"],x.s)
B.cfe=w(["pred Kristom","po Kristovi"],x.s)
B.cfi=w(["\u0e81\u0ec8\u0ead\u0e99 \u0e84.\u0eaa.","\u0e84.\u0eaa."],x.s)
B.a8D=w(["zo","ma","di","wo","do","vr","za"],x.s)
B.cfr=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u0439","\u0438\u044e\u043d.","\u0438\u044e\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043d.","\u043e\u043a\u0442.","\u043d\u043e\u044f.","\u0434\u0435\u043a."],x.s)
B.cft=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","dd/MM/yy"],x.s)
B.a8E=w(["\u0436\u0441","\u0434\u0441","\u0441\u0441","\u0441\u0440","\u0431\u0441","\u0436\u043c","\u0441\u0431"],x.s)
B.a8G=w(["\u056f\u056b\u0580\u0561\u056f\u056b","\u0565\u0580\u056f\u0578\u0582\u0577\u0561\u0562\u0569\u056b","\u0565\u0580\u0565\u0584\u0577\u0561\u0562\u0569\u056b","\u0579\u0578\u0580\u0565\u0584\u0577\u0561\u0562\u0569\u056b","\u0570\u056b\u0576\u0563\u0577\u0561\u0562\u0569\u056b","\u0578\u0582\u0580\u0562\u0561\u0569","\u0577\u0561\u0562\u0561\u0569"],x.s)
B.a8H=w(["\u09b0","\u09b8\u09cb","\u09ae","\u09ac\u09c1","\u09ac\u09c3","\u09b6\u09c1","\u09b6"],x.s)
B.a8I=w(["\u0d89\u0dbb\u0dd2\u0daf\u0dcf","\u0dc3\u0db3\u0dd4\u0daf\u0dcf","\u0d85\u0d9f\u0dc4","\u0db6\u0daf\u0dcf\u0daf\u0dcf","\u0db6\u0dca\u200d\u0dbb\u0dc4\u0dc3\u0dca","\u0dc3\u0dd2\u0d9a\u0dd4","\u0dc3\u0dd9\u0db1"],x.s)
B.cfK=w(["F1","F2","F3","F4"],x.s)
B.cfL=w(["1. \u010detrtletje","2. \u010detrtletje","3. \u010detrtletje","4. \u010detrtletje"],x.s)
B.cfQ=w(["I ketvirtis","II ketvirtis","III ketvirtis","IV ketvirtis"],x.s)
B.cfS=w(["1:a kvartalet","2:a kvartalet","3:e kvartalet","4:e kvartalet"],x.s)
B.a8J=w(["\u044f\u043d\u0443\u0430\u0440\u0438","\u0444\u0435\u0432\u0440\u0443\u0430\u0440\u0438","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0439","\u044e\u043d\u0438","\u044e\u043b\u0438","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0432\u0440\u0438","\u043e\u043a\u0442\u043e\u043c\u0432\u0440\u0438","\u043d\u043e\u0435\u043c\u0432\u0440\u0438","\u0434\u0435\u043a\u0435\u043c\u0432\u0440\u0438"],x.s)
B.Q0=w(["\u0698\u0627\u0646\u0648\u06cc\u0647","\u0641\u0648\u0631\u06cc\u0647","\u0645\u0627\u0631\u0633","\u0622\u0648\u0631\u06cc\u0644","\u0645\u0647","\u0698\u0648\u0626\u0646","\u0698\u0648\u0626\u06cc\u0647","\u0627\u0648\u062a","\u0633\u067e\u062a\u0627\u0645\u0628\u0631","\u0627\u06a9\u062a\u0628\u0631","\u0646\u0648\u0627\u0645\u0628\u0631","\u062f\u0633\u0627\u0645\u0628\u0631"],x.s)
B.a8L=w(["e diel","e h\xebn\xeb","e mart\xeb","e m\xebrkur\xeb","e enjte","e premte","e shtun\xeb"],x.s)
B.aT5=new A.h1(65,90)
B.aTb=new A.h1(95,95)
B.aTc=new A.h1(97,122)
B.cg4=w([B.YX,B.aT5,B.aTb,B.aTc],x.I)
B.cgb=w([D.d,D.kc,D.ap,D.ex,D.GS,D.zH],C.D("o<BJ>"))
B.cge=w(["\u0441\u0456\u0447\u043d\u044f","\u043b\u044e\u0442\u043e\u0433\u043e","\u0431\u0435\u0440\u0435\u0437\u043d\u044f","\u043a\u0432\u0456\u0442\u043d\u044f","\u0442\u0440\u0430\u0432\u043d\u044f","\u0447\u0435\u0440\u0432\u043d\u044f","\u043b\u0438\u043f\u043d\u044f","\u0441\u0435\u0440\u043f\u043d\u044f","\u0432\u0435\u0440\u0435\u0441\u043d\u044f","\u0436\u043e\u0432\u0442\u043d\u044f","\u043b\u0438\u0441\u0442\u043e\u043f\u0430\u0434\u0430","\u0433\u0440\u0443\u0434\u043d\u044f"],x.s)
B.cgf=w(["Sv\u0113td.","Pirmd.","Otrd.","Tre\u0161d.","Ceturtd.","Piektd.","Sestd."],x.s)
B.a8N=w(["urt.","ots.","mar.","api.","mai.","eka.","uzt.","abu.","ira.","urr.","aza.","abe."],x.s)
B.a8O=w(["1-\u0440 \u0441\u0430\u0440","2-\u0440 \u0441\u0430\u0440","3-\u0440 \u0441\u0430\u0440","4-\u0440 \u0441\u0430\u0440","5-\u0440 \u0441\u0430\u0440","6-\u0440 \u0441\u0430\u0440","7-\u0440 \u0441\u0430\u0440","8-\u0440 \u0441\u0430\u0440","9-\u0440 \u0441\u0430\u0440","10-\u0440 \u0441\u0430\u0440","11-\u0440 \u0441\u0430\u0440","12-\u0440 \u0441\u0430\u0440"],x.s)
B.cgp=w(["Diferen\xe7a entre dolo eventual e culpa consciente","Como funciona a audi\xeancia de cust\xf3dia?","Explique a tutela de urg\xeancia e evid\xeancia","O que \xe9 controle difuso de constitucionalidade?"],x.s)
B.a8Q=w(["Oca","\u015eub","Mar","Nis","May","Haz","Tem","A\u011fu","Eyl","Eki","Kas","Ara"],x.s)
B.a8R=w(["\u0e21\u0e01\u0e23\u0e32\u0e04\u0e21","\u0e01\u0e38\u0e21\u0e20\u0e32\u0e1e\u0e31\u0e19\u0e18\u0e4c","\u0e21\u0e35\u0e19\u0e32\u0e04\u0e21","\u0e40\u0e21\u0e29\u0e32\u0e22\u0e19","\u0e1e\u0e24\u0e29\u0e20\u0e32\u0e04\u0e21","\u0e21\u0e34\u0e16\u0e38\u0e19\u0e32\u0e22\u0e19","\u0e01\u0e23\u0e01\u0e0e\u0e32\u0e04\u0e21","\u0e2a\u0e34\u0e07\u0e2b\u0e32\u0e04\u0e21","\u0e01\u0e31\u0e19\u0e22\u0e32\u0e22\u0e19","\u0e15\u0e38\u0e25\u0e32\u0e04\u0e21","\u0e1e\u0e24\u0e28\u0e08\u0e34\u0e01\u0e32\u0e22\u0e19","\u0e18\u0e31\u0e19\u0e27\u0e32\u0e04\u0e21"],x.s)
B.cgw=w(["\u0908. \u0938. \u092a\u0942.","\u0907. \u0938."],x.s)
B.a8S=w(["\u05dc\u05e4\u05e0\u05d9 \u05d4\u05e1\u05e4\u05d9\u05e8\u05d4","\u05dc\u05e1\u05e4\u05d9\u05e8\u05d4"],x.s)
B.cgy=w(["I \u10d9\u10d5.","II \u10d9\u10d5.","III \u10d9\u10d5.","IV \u10d9\u10d5."],x.s)
B.a8T=w(["Janoary","Febroary","Martsa","Aprily","Mey","Jona","Jolay","Aogositra","Septambra","Oktobra","Novambra","Desambra"],x.s)
B.Fm=w(["janv.","f\xe9vr.","mars","avr.","mai","juin","juil.","ao\xfbt","sept.","oct.","nov.","d\xe9c."],x.s)
B.cgE=w(["1\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","2\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","3\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95","4\u0ca8\u0cc7 \u0ca4\u0ccd\u0cb0\u0cc8\u0cae\u0cbe\u0cb8\u0cbf\u0c95"],x.s)
B.a8V=w(["Z","F","M","A","M","Z","Z","U","S","\u0186","N","D"],x.s)
B.cgK=w(["Ion","Chw","Maw","Ebr","Mai","Meh","Gor","Awst","Medi","Hyd","Tach","Rhag"],x.s)
B.a8W=w(["ika-1 quarter","ika-2 quarter","ika-3 quarter","ika-4 na quarter"],x.s)
B.cgO=w(["Suku pertama","Suku Ke-2","Suku Ke-3","Suku Ke-4"],x.s)
B.cgP=w(["1. \u010dtvrtlet\xed","2. \u010dtvrtlet\xed","3. \u010dtvrtlet\xed","4. \u010dtvrtlet\xed"],x.s)
B.a8X=w(["\u0a9c\u0abe\u0aa8\u0acd\u0aaf\u0ac1\u0a86\u0ab0\u0ac0","\u0aab\u0ac7\u0aac\u0acd\u0ab0\u0ac1\u0a86\u0ab0\u0ac0","\u0aae\u0abe\u0ab0\u0acd\u0a9a","\u0a8f\u0aaa\u0acd\u0ab0\u0abf\u0ab2","\u0aae\u0ac7","\u0a9c\u0ac2\u0aa8","\u0a9c\u0ac1\u0ab2\u0abe\u0a88","\u0a91\u0a97\u0ab8\u0acd\u0a9f","\u0ab8\u0aaa\u0acd\u0a9f\u0ac7\u0aae\u0acd\u0aac\u0ab0","\u0a91\u0a95\u0acd\u0a9f\u0acb\u0aac\u0ab0","\u0aa8\u0ab5\u0ac7\u0aae\u0acd\u0aac\u0ab0","\u0aa1\u0abf\u0ab8\u0ac7\u0aae\u0acd\u0aac\u0ab0"],x.s)
B.cgV=w(["EEEE, dd MMMM y","dd MMMM y","dd MMM y","y/MM/dd"],x.s)
B.a8Y=w(["\u1303\u1295","\u134c\u1265","\u121b\u122d\u127d","\u12a4\u1355\u122a","\u121c\u12ed","\u1301\u1295","\u1301\u120b\u12ed","\u12a6\u1308\u1235","\u1234\u1355\u1274","\u12a6\u12ad\u1276","\u1296\u126c\u121d","\u12f2\u1234\u121d"],x.s)
B.a9_=w(["jan.","feb.","mar.","apr.","maj","jun.","jul.","avg.","sep.","okt.","nov.","dec."],x.s)
B.vs=w(["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"],x.s)
B.Fn=w(["1.\xba trimestre","2.\xba trimestre","3.\xba trimestre","4.\xba trimestre"],x.s)
B.ch0=w(["H.mm.ss zzzz","H.mm.ss z","H.mm.ss","H.mm"],x.s)
B.ch3=w(["\u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0433\u0443\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0434\u04e9\u0440\u04e9\u0432\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0442\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0437\u0443\u0440\u0433\u0430\u0430\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0434\u043e\u043b\u043e\u043e\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u043d\u0430\u0439\u043c\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0435\u0441\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0430\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0430\u0440\u0432\u0430\u043d \u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0430\u0440\u0432\u0430\u043d \u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440"],x.s)
B.Sc=new A.JU(0,"idle")
B.Hn=new A.JU(1,"listening")
B.Sd=new A.JU(2,"thinking")
B.Ho=new A.JU(3,"speaking")
B.Q3=w([B.Sc,B.Hn,B.Sd,B.Ho],C.D("o<JU>"))
B.ch5=w(["1-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","2-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","3-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b","4-\u0440 \u0443\u043b\u0438\u0440\u0430\u043b"],x.s)
B.Q4=w(["\u7b2c1\u5b63","\u7b2c2\u5b63","\u7b2c3\u5b63","\u7b2c4\u5b63"],x.s)
B.a92=w(["\u0b1c\u0b3e","\u0b2b\u0b47","\u0b2e\u0b3e","\u0b05","\u0b2e\u0b07","\u0b1c\u0b41","\u0b1c\u0b41","\u0b05","\u0b38\u0b47","\u0b05","\u0b28","\u0b21\u0b3f"],x.s)
B.chf=w(["{1} 'at' {0}","{1} 'at' {0}","{1}, {0}","{1}, {0}"],x.s)
B.a94=w(["Il-\u0126add","It-Tnejn","It-Tlieta","L-Erbg\u0127a","Il-\u0126amis","Il-\u0120img\u0127a","Is-Sibt"],x.s)
B.mz=w(["E","F","M","A","M","J","J","A","S","O","N","D"],x.s)
B.a96=w(["Ean\xe1ir","Feabhra","M\xe1rta","Aibre\xe1n","Bealtaine","Meitheamh","I\xfail","L\xfanasa","Me\xe1n F\xf3mhair","Deireadh F\xf3mhair","Samhain","Nollaig"],x.s)
B.a97=w(["1.er trimestre","2.\xba trimestre","3.er trimestre","4.\xba trimestre"],x.s)
B.chq=w(["1-chorak","2-chorak","3-chorak","4-chorak"],x.s)
B.cht=w(["\u0e1b\u0e35\u0e01\u0e48\u0e2d\u0e19\u0e04\u0e23\u0e34\u0e2a\u0e15\u0e01\u0e32\u0e25","\u0e04\u0e23\u0e34\u0e2a\u0e15\u0e4c\u0e28\u0e31\u0e01\u0e23\u0e32\u0e0a"],x.s)
B.chy=w(["HH.mm:ss 'h' zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.a99=w(["\u65e5\u66dc\u65e5","\u6708\u66dc\u65e5","\u706b\u66dc\u65e5","\u6c34\u66dc\u65e5","\u6728\u66dc\u65e5","\u91d1\u66dc\u65e5","\u571f\u66dc\u65e5"],x.s)
B.chA=w(["EEEE d 'di' MMMM 'dal' y","d 'di' MMMM 'dal' y","dd/MM/y","dd/MM/yy"],x.s)
B.a9a=w(["\u044f\u043d\u0432\u0430\u0440\u044c","\u0444\u0435\u0432\u0440\u0430\u043b\u044c","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0435\u043b\u044c","\u043c\u0430\u0439","\u0438\u044e\u043d\u044c","\u0438\u044e\u043b\u044c","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043d\u0442\u044f\u0431\u0440\u044c","\u043e\u043a\u0442\u044f\u0431\u0440\u044c","\u043d\u043e\u044f\u0431\u0440\u044c","\u0434\u0435\u043a\u0430\u0431\u0440\u044c"],x.s)
B.Fo=w(["M","S","S","R","K","J","S"],x.s)
B.a9d=w(["\u043d\u0435\u0434.","\u043f\u043e\u043d.","\u0432\u0442\u043e.","\u0441\u0440\u0435.","\u0447\u0435\u0442.","\u043f\u0435\u0442.","\u0441\u0430\u0431."],x.s)
B.Fp=w(["dg.","dl.","dt.","dc.","dj.","dv.","ds."],x.s)
B.chN=w(["f.h.","e.h."],x.s)
B.a9e=w(["\u0436\u0435\u043a\u0441\u0435\u043d\u0431\u0456","\u0434\u04af\u0439\u0441\u0435\u043d\u0431\u0456","\u0441\u0435\u0439\u0441\u0435\u043d\u0431\u0456","\u0441\u04d9\u0440\u0441\u0435\u043d\u0431\u0456","\u0431\u0435\u0439\u0441\u0435\u043d\u0431\u0456","\u0436\u04b1\u043c\u0430","\u0441\u0435\u043d\u0431\u0456"],x.s)
B.a9f=w(["\u0ead\u0eb2\u0e97\u0eb4\u0e94","\u0e88\u0eb1\u0e99","\u0ead\u0eb1\u0e87\u0e84\u0eb2\u0e99","\u0e9e\u0eb8\u0e94","\u0e9e\u0eb0\u0eab\u0eb1\u0e94","\u0eaa\u0eb8\u0e81","\u0ec0\u0eaa\u0ebb\u0eb2"],x.s)
B.a9g=w(["s\xe1nz\xe1 ya yambo","s\xe1nz\xe1 ya m\xedbal\xe9","s\xe1nz\xe1 ya m\xeds\xe1to","s\xe1nz\xe1 ya m\xednei","s\xe1nz\xe1 ya m\xedt\xe1no","s\xe1nz\xe1 ya mot\xf3b\xe1","s\xe1nz\xe1 ya nsambo","s\xe1nz\xe1 ya mwambe","s\xe1nz\xe1 ya libwa","s\xe1nz\xe1 ya z\xf3mi","s\xe1nz\xe1 ya z\xf3mi na m\u0254\u030ck\u0254\u0301","s\xe1nz\xe1 ya z\xf3mi na m\xedbal\xe9"],x.s)
B.a9h=w(["\u091c\u0928\u0970","\u092b\u093c\u0930\u0970","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u0948\u0932","\u092e\u0908","\u091c\u0942\u0928","\u091c\u0941\u0932\u0970","\u0905\u0917\u0970","\u0938\u093f\u0924\u0970","\u0905\u0915\u094d\u091f\u0942\u0970","\u0928\u0935\u0970","\u0926\u093f\u0938\u0970"],x.s)
B.chY=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0\u179f\u17d2\u1794\u178f\u17b7\u17cd","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.ci1=w(["{1}\u060c \u0633\u0627\u0639\u062a {0}","{1}\u060c \u0633\u0627\u0639\u062a {0}","{1}\u060c\u200f {0}","{1}\u060c\u200f {0}"],x.s)
B.ci3=w(["\u0ca4\u0ccd\u0cb0\u0cc8 1","\u0ca4\u0ccd\u0cb0\u0cc8 2","\u0ca4\u0ccd\u0cb0\u0cc8 3","\u0ca4\u0ccd\u0cb0\u0cc8 4"],x.s)
B.ci7=w(["p\u0159ed na\u0161\xedm letopo\u010dtem","na\u0161eho letopo\u010dtu"],x.s)
B.ci8=w(["X","F","M","A","M","X","X","A","S","O","N","D"],x.s)
B.cia=w(["p.d.","m.d."],x.s)
B.cic=w(["ikota yesi-1","ikota yesi-2","ikota yesi-3","ikota yesi-4"],x.s)
B.cid=w(["\u0434\u0430 \u043d\u0430\u0440\u0430\u0434\u0436\u044d\u043d\u043d\u044f \u0425\u0440\u044b\u0441\u0442\u043e\u0432\u0430","\u0430\u0434 \u043d\u0430\u0440\u0430\u0434\u0436\u044d\u043d\u043d\u044f \u0425\u0440\u044b\u0441\u0442\u043e\u0432\u0430"],x.s)
B.cih=w(["tammikuuta","helmikuuta","maaliskuuta","huhtikuuta","toukokuuta","kes\xe4kuuta","hein\xe4kuuta","elokuuta","syyskuuta","lokakuuta","marraskuuta","joulukuuta"],x.s)
B.a9l=w(["ig.","al.","ar.","az.","og.","or.","lr."],x.s)
B.aTd=new A.h1(9,13)
B.aT1=new A.h1(32,32)
B.aT0=new A.h1(160,160)
B.aT3=new A.h1(5760,5760)
B.aT6=new A.h1(8192,8202)
B.aT7=new A.h1(8232,8233)
B.aT9=new A.h1(8239,8239)
B.aTa=new A.h1(8287,8287)
B.aSZ=new A.h1(12288,12288)
B.aT4=new A.h1(65279,65279)
B.cil=w([B.aTd,B.aT1,B.aT0,B.aT3,B.aT6,B.aT7,B.aT9,B.aTa,B.aSZ,B.aT4],x.I)
B.a9m=w(["\u0930\u0935\u093f\u0935\u093e\u0930","\u0938\u094b\u092e\u0935\u093e\u0930","\u092e\u0902\u0917\u0932\u0935\u093e\u0930","\u092c\u0941\u0927\u0935\u093e\u0930","\u0917\u0941\u0930\u0941\u0935\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u0935\u093e\u0930","\u0936\u0928\u093f\u0935\u093e\u0930"],x.s)
B.cin=w(["\xd6\xd6","\xd6S"],x.s)
B.cio=w(["\u0c95\u0ccd\u0cb0\u0cbf.\u0caa\u0cc2","\u0c95\u0ccd\u0cb0\u0cbf.\u0cb6"],x.s)
B.cip=w(["EEEE\u0e17\u0e35\u0e48 d MMMM G y","d MMMM G y","d MMM y","d/M/yy"],x.s)
B.ciq=w(["prie\u0161piet","popiet"],x.s)
B.cit=w(["K.a.","K.o."],x.s)
B.civ=w(["1\u0ab2\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","2\u0a9c\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","3\u0a9c\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8","4\u0aa5\u0acb \u0aa4\u0acd\u0ab0\u0abf\u0aae\u0abe\u0ab8"],x.s)
B.a9n=w(["s\xf8n.","man.","tirs.","ons.","tors.","fre.","l\xf8r."],x.s)
B.ciB=w(["Yambo ya Y\xe9zu Kr\xeds","Nsima ya Y\xe9zu Kr\xeds"],x.s)
B.a9o=w(["\u7d00\u5143\u524d","\u897f\u66a6"],x.s)
B.a9p=w(["\u0a9c\u0abe","\u0aab\u0ac7","\u0aae\u0abe","\u0a8f","\u0aae\u0ac7","\u0a9c\u0ac2","\u0a9c\u0ac1","\u0a91","\u0ab8","\u0a91","\u0aa8","\u0aa1\u0abf"],x.s)
B.ciG=w(["1e kwartaal","2e kwartaal","3e kwartaal","4e kwartaal"],x.s)
B.ciJ=w(["de.","du."],x.s)
B.ciN=w(["i. e.","i. sz."],x.s)
B.a9r=w(["Ahad","Isnin","Selasa","Rabu","Khamis","Jumaat","Sabtu"],x.s)
B.a9s=w(["sunnudagur","m\xe1nudagur","\xferi\xf0judagur","mi\xf0vikudagur","fimmtudagur","f\xf6studagur","laugardagur"],x.s)
B.ciS=w(["Kurisito Atakaijire","Kurisito Yaijire"],x.s)
B.ciV=w(["\u0126d","T","Tl","Er","\u0126m","\u0120m","Sb"],x.s)
B.a9u=w(["Gen.","C\u02bchwe.","Meur.","Ebr.","Mae","Mezh.","Goue.","Eost","Gwen.","Here","Du","Kzu."],x.s)
B.a9v=w(["\u1007\u1014\u103a\u1014\u101d\u102b\u101b\u102e","\u1016\u1031\u1016\u1031\u102c\u103a\u101d\u102b\u101b\u102e","\u1019\u1010\u103a","\u1027\u1015\u103c\u102e","\u1019\u1031","\u1007\u103d\u1014\u103a","\u1007\u1030\u101c\u102d\u102f\u1004\u103a","\u1029\u1002\u102f\u1010\u103a","\u1005\u1000\u103a\u1010\u1004\u103a\u1018\u102c","\u1021\u1031\u102c\u1000\u103a\u1010\u102d\u102f\u1018\u102c","\u1014\u102d\u102f\u101d\u1004\u103a\u1018\u102c","\u1012\u102e\u1007\u1004\u103a\u1018\u102c"],x.s)
B.Fq=w(["\u9031\u65e5","\u9031\u4e00","\u9031\u4e8c","\u9031\u4e09","\u9031\u56db","\u9031\u4e94","\u9031\u516d"],x.s)
B.a9w=w(["CN","Th\u1ee9 2","Th\u1ee9 3","Th\u1ee9 4","Th\u1ee9 5","Th\u1ee9 6","Th\u1ee9 7"],x.s)
B.Fr=w(["G","F","M","A","M","G","L","A","S","O","N","D"],x.s)
B.lx=w(["K1","K2","K3","K4"],x.s)
B.cjg=w(["KK","BK"],x.s)
B.cjk=w(["KS1","KS2","KS3","KS4"],x.s)
B.vt=w(["s\xf8n.","man.","tir.","ons.","tor.","fre.","l\xf8r."],x.s)
B.a9B=w(["m.","p."],x.s)
B.cjn=w(["KV1","KV2","KV3","KV4"],x.s)
B.cju=w(["createSurface","updateComponents","updateDataModel","deleteSurface","callRendererFunction","agentFunctionResponse"],x.s)
B.Fs=w(["n","p","u","s","\u010d","p","s"],x.s)
B.cjx=w(["1Hh","2Hh","3Hh","4Hh"],x.s)
B.a9D=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.a9E=w(["\u0b9c\u0ba9\u0bb5\u0bb0\u0bbf","\u0baa\u0bbf\u0baa\u0bcd\u0bb0\u0bb5\u0bb0\u0bbf","\u0bae\u0bbe\u0bb0\u0bcd\u0b9a\u0bcd","\u0b8f\u0baa\u0bcd\u0bb0\u0bb2\u0bcd","\u0bae\u0bc7","\u0b9c\u0bc2\u0ba9\u0bcd","\u0b9c\u0bc2\u0bb2\u0bc8","\u0b86\u0b95\u0bb8\u0bcd\u0b9f\u0bcd","\u0b9a\u0bc6\u0baa\u0bcd\u0b9f\u0bae\u0bcd\u0baa\u0bb0\u0bcd","\u0b85\u0b95\u0bcd\u0b9f\u0bcb\u0baa\u0bb0\u0bcd","\u0ba8\u0bb5\u0bae\u0bcd\u0baa\u0bb0\u0bcd","\u0b9f\u0bbf\u0b9a\u0bae\u0bcd\u0baa\u0bb0\u0bcd"],x.s)
B.cjA=w(["\u0434\u0430 \u043d.\u044d.","\u043d.\u044d."],x.s)
B.cjC=w(["\xeenainte de Hristos","dup\u0103 Hristos"],x.s)
B.cjE=w([0.62,1],x.n)
B.Fu=w(["nedjelja","ponedjeljak","utorak","srijeda","\u010detvrtak","petak","subota"],x.s)
B.Fv=w(["\u0627\u062a\u0648\u0627\u0631","\u067e\u06cc\u0631","\u0645\u0646\u06af\u0644","\u0628\u062f\u06be","\u062c\u0645\u0639\u0631\u0627\u062a","\u062c\u0645\u0639\u06c1","\u06c1\u0641\u062a\u06c1"],x.s)
B.a9H=w(["Zen\xe2r","Fevr\xe2r","Mar\xe7","Avr\xeel","Mai","Jugn","Lui","Avost","Setembar","Otubar","Novembar","Dicembar"],x.s)
B.a9I=w(["\u0441\u0456\u0447.","\u043b\u044e\u0442.","\u0431\u0435\u0440.","\u043a\u0432\u0456\u0442.","\u0442\u0440\u0430\u0432.","\u0447\u0435\u0440\u0432.","\u043b\u0438\u043f.","\u0441\u0435\u0440\u043f.","\u0432\u0435\u0440.","\u0436\u043e\u0432\u0442.","\u043b\u0438\u0441\u0442.","\u0433\u0440\u0443\u0434."],x.s)
B.cjV=w(["m.a.","milodiy"],x.s)
B.cjW=w(["\u042f\u043d\u0432","\u0424\u0435\u0432","\u041c\u0430\u0440","\u0410\u043f\u0440","\u041c\u0430\u0439","\u0418\u044e\u043d","\u0418\u044e\u043b","\u0410\u0432\u0433","\u0421\u0435\u043d","\u041e\u043a\u0442","\u041d\u043e\u044f","\u0414\u0435\u043a"],x.s)
B.ck3=w(["1. \u0442\u0440\u0438\u043c.","2. \u0442\u0440\u0438\u043c.","3. \u0442\u0440\u0438\u043c.","4. \u0442\u0440\u0438\u043c."],x.s)
B.a9J=w(["s\xf6n","m\xe5n","tis","ons","tors","fre","l\xf6r"],x.s)
B.nW=w(["a.C.","d.C."],x.s)
B.ckh=w(["\u0d1e","\u0d24\u0d3f","\u0d1a\u0d4a","\u0d2c\u0d41","\u0d35\u0d4d\u0d2f\u0d3e","\u0d35\u0d46","\u0d36"],x.s)
B.kT=w(["a.m.","p.m."],x.s)
B.cki=w(["\u1229\u12651","\u1229\u12652","\u1229\u12653","\u1229\u12654"],x.s)
B.ckl=w(["\u0e81\u0ec8\u0ead\u0e99\u0e97\u0ec8\u0ebd\u0e87","\u0eab\u0ebc\u0eb1\u0e87\u0e97\u0ec8\u0ebd\u0e87"],x.s)
B.a9K=w(["jan.","febr.","m\xe1rc.","\xe1pr.","m\xe1j.","j\xfan.","j\xfal.","aug.","szept.","okt.","nov.","dec."],x.s)
B.a9L=w(["yanvar","fevral","mart","aprel","may","iyun","iyul","avqust","sentyabr","oktyabr","noyabr","dekabr"],x.s)
B.ckp=w(["\u049b\u0430\u04a3\u0442\u0430\u0440","\u0430\u049b\u043f\u0430\u043d","\u043d\u0430\u0443\u0440\u044b\u0437","\u0441\u04d9\u0443\u0456\u0440","\u043c\u0430\u043c\u044b\u0440","\u043c\u0430\u0443\u0441\u044b\u043c","\u0448\u0456\u043b\u0434\u0435","\u0442\u0430\u043c\u044b\u0437","\u049b\u044b\u0440\u043a\u04af\u0439\u0435\u043a","\u049b\u0430\u0437\u0430\u043d","\u049b\u0430\u0440\u0430\u0448\u0430","\u0436\u0435\u043b\u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.Fx=w(["\u05d9\u05e0\u05d5\u05f3","\u05e4\u05d1\u05e8\u05f3","\u05de\u05e8\u05e5","\u05d0\u05e4\u05e8\u05f3","\u05de\u05d0\u05d9","\u05d9\u05d5\u05e0\u05d9","\u05d9\u05d5\u05dc\u05d9","\u05d0\u05d5\u05d2\u05f3","\u05e1\u05e4\u05d8\u05f3","\u05d0\u05d5\u05e7\u05f3","\u05e0\u05d5\u05d1\u05f3","\u05d3\u05e6\u05de\u05f3"],x.s)
B.ckq=w(["Jan","Feb","Mar","Apr","May","June","July","Aug","Sept","Oct","Nov","Dec"],x.s)
B.cks=w(["1\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","2\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","3\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02","4\u0c35 \u0c24\u0c4d\u0c30\u0c48\u0c2e\u0c3e\u0c38\u0c3f\u0c15\u0c02"],x.s)
B.ckt=w(["1\u0b2e \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","2\u0b5f \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","3\u0b5f \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38","4\u0b30\u0b4d\u0b25 \u0b24\u0b4d\u0b30\u0b5f\u0b2e\u0b3e\u0b38"],x.s)
B.Q6=w(["\u0642\u0628\u0644 \u0627\u0644\u0645\u064a\u0644\u0627\u062f","\u0645\u064a\u0644\u0627\u062f\u064a"],x.s)
B.ckD=w(["J.-C. \u0272\u025b","ni J.-C."],x.s)
B.a9O=w(["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],x.s)
B.a9P=w(["zan","feb","mar","awi","m\u025b","zuw","zul","uti","s\u025bt","\u0254ku","now","des"],x.s)
B.ckW=w(["HH:mm:ss, zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.Fy=w(["\u041d\u044f","\u0414\u0430","\u041c\u044f","\u041b\u0445","\u041f\u04af","\u0411\u0430","\u0411\u044f"],x.s)
B.cl_=w(["EEEE, y. 'gada' d. MMMM","y. 'gada' d. MMMM","y. 'gada' d. MMM","dd.MM.yy"],x.s)
B.a9X=w(["\u0d1e\u0d3e\u0d2f\u0d7c","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d7e","\u0d1a\u0d4a\u0d35\u0d4d\u0d35","\u0d2c\u0d41\u0d27\u0d7b","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d02","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f","\u0d36\u0d28\u0d3f"],x.s)
B.cl7=w(["sv\u0113td.","pirmd.","otrd.","tre\u0161d.","ceturtd.","piektd.","sestd."],x.s)
B.cl9=w(["\u0431.\u0437.\u0447.","\u0431.\u0437."],x.s)
B.a9Y=w(["Sul","Lun","Meu.","Mer.","Yaou","Gwe.","Sad."],x.s)
B.clc=w(["thg 1","thg 2","thg 3","thg 4","thg 5","thg 6","thg 7","thg 8","thg 9","thg 10","thg 11","thg 12"],x.s)
B.cld=w(["pre nove ere","nove ere"],x.s)
B.a9Z=w(["{1}{0}","{1}{0}","{1}{0}","{1}{0}"],x.s)
B.aa_=w(["Januari","Februari","Machi","Aprili","Mei","Juni","Julai","Agosti","Septemba","Oktoba","Novemba","Desemba"],x.s)
B.Fz=w(["Linggo","Lunes","Martes","Miyerkules","Huwebes","Biyernes","Sabado"],x.s)
B.aa0=w(["Ionawr","Chwefror","Mawrth","Ebrill","Mai","Mehefin","Gorffennaf","Awst","Medi","Hydref","Tachwedd","Rhagfyr"],x.s)
B.aa1=w(["kari","nt\u025bn\u025b","tarata","araba","alamisa","juma","sibiri"],x.s)
B.clu=w(["1. \u010det.","2. \u010det.","3. \u010det.","4. \u010det."],x.s)
B.Q8=w(["av. J.-C.","ap. J.-C."],x.s)
B.aa3=w(["zzzz HH:mm:ss","z HH:mm:ss","HH:mm:ss","HH:mm"],x.s)
B.Q9=w(["{1}\u060c {0}","{1}\u060c {0}","{1}\u060c {0}","{1}\u060c {0}"],x.s)
B.clF=w(["\u0421","\u041b","\u0411","\u041a","\u0422","\u0427","\u041b","\u0421","\u0412","\u0416","\u041b","\u0413"],x.s)
B.aa4=w(["1-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","2-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","3-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","4-\u0439 \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.aa5=w(["xan.","feb.","mar.","abr.","maio","xu\xf1o","xul.","ago.","set.","out.","nov.","dec."],x.s)
B.clH=w(["p.K.","mb.K."],x.s)
B.aa6=w(["Yak","Dush","Sesh","Chor","Pay","Jum","Shan"],x.s)
B.clQ=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.clR=w(["\u0574.\u0569.\u0561.","\u0574.\u0569."],x.s)
B.clT=w(["tremujori i par\xeb","tremujori i dyt\xeb","tremujori i tret\xeb","tremujori i kat\xebrt"],x.s)
B.clX=w(["\u0a2a\u0a39\u0a3f\u0a32\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a26\u0a42\u0a1c\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a24\u0a40\u0a1c\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40","\u0a1a\u0a4c\u0a25\u0a40 \u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a40"],x.s)
B.clY=w(["Telovolana voalohany","Telovolana faharoa","Telovolana fahatelo","Telovolana fahefatra"],x.s)
B.aa8=w(["\u0cad\u0cbe\u0ca8\u0cc1\u0cb5\u0cbe\u0cb0","\u0cb8\u0ccb\u0cae\u0cb5\u0cbe\u0cb0","\u0cae\u0c82\u0c97\u0cb3\u0cb5\u0cbe\u0cb0","\u0cac\u0cc1\u0ca7\u0cb5\u0cbe\u0cb0","\u0c97\u0cc1\u0cb0\u0cc1\u0cb5\u0cbe\u0cb0","\u0cb6\u0cc1\u0c95\u0ccd\u0cb0\u0cb5\u0cbe\u0cb0","\u0cb6\u0ca8\u0cbf\u0cb5\u0cbe\u0cb0"],x.s)
B.aaa=w(["S","M","D","W","D","V","S"],x.s)
B.cm7=w(["vm.","nm."],x.s)
B.aac=w(["\u0a10","\u0a38\u0a4b","\u0a2e\u0a70","\u0a2c\u0a41\u0a71","\u0a35\u0a40","\u0a38\u0a3c\u0a41\u0a71","\u0a38\u0a3c"],x.s)
B.cmc=w(["\u0c24\u0c4d\u0c30\u0c481","\u0c24\u0c4d\u0c30\u0c482","\u0c24\u0c4d\u0c30\u0c483","\u0c24\u0c4d\u0c30\u0c484"],x.s)
B.cmd=w(["1-ci kv.","2-ci kv.","3-c\xfc kv.","4-c\xfc kv."],x.s)
B.cmh=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","d/M/y"],x.s)
B.aae=w(["Genver","C\u02bchwevrer","Meurzh","Ebrel","Mae","Mezheven","Gouere","Eost","Gwengolo","Here","Du","Kerzu"],x.s)
B.kU=w(["\u0627\u0644\u0623\u062d\u062f","\u0627\u0644\u0627\u062b\u0646\u064a\u0646","\u0627\u0644\u062b\u0644\u0627\u062b\u0627\u0621","\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621","\u0627\u0644\u062e\u0645\u064a\u0633","\u0627\u0644\u062c\u0645\u0639\u0629","\u0627\u0644\u0633\u0628\u062a"],x.s)
B.cmk=w(["antes de Cristo","despois de Cristo"],x.s)
B.Qa=w(["EEEE d MMMM y","d MMMM y","d MMM y","d/M/yy"],x.s)
B.cmn=w(["th\xe1ng 1","th\xe1ng 2","th\xe1ng 3","th\xe1ng 4","th\xe1ng 5","th\xe1ng 6","th\xe1ng 7","th\xe1ng 8","th\xe1ng 9","th\xe1ng 10","th\xe1ng 11","th\xe1ng 12"],x.s)
B.cmq=w(["\u0d2c\u0d3f\u0d38\u0d3f","\u0d0e\u0d21\u0d3f"],x.s)
B.aag=w(["Jan","Feb","Mac","Apr","Mei","Jun","Jul","Ago","Sep","Okt","Nov","Des"],x.s)
B.aah=w(["EEEE, d. MMMM y.","d. MMMM y.","d. M. y.","d. M. y."],x.s)
B.cmD=w(["J","F","M","E","M","J","J","A","S","O","N","D"],x.s)
B.cmE=w(["\u0554\u0580\u056b\u057d\u057f\u0578\u057d\u056b\u0581 \u0561\u057c\u0561\u057b","\u0554\u0580\u056b\u057d\u057f\u0578\u057d\u056b\u0581 \u0570\u0565\u057f\u0578"],x.s)
B.cmF=w(["EEEE \u062f y \u062f MMMM d","y MMMM d","y MMM d","y/M/d"],x.s)
B.dGc=new C.W("@catalogId","catalogId")
B.asN=new C.W("@metadata","metadata")
B.asL=new C.W("@accessibility","accessibility")
B.asM=new C.W("@checks","checks")
B.cmG=w([B.dGc,B.asN,B.asL,B.asM],x.m_)
B.cmH=w(["1-\u0448\u044b \u043a\u0432\u0430\u0440\u0442\u0430\u043b","2-\u0433\u0456 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","3-\u0446\u0456 \u043a\u0432\u0430\u0440\u0442\u0430\u043b","4-\u0442\u044b \u043a\u0432\u0430\u0440\u0442\u0430\u043b"],x.s)
B.aSX=new A.h1(0,9)
B.aSY=new A.h1(11,12)
B.aT_=new A.h1(14,8231)
B.aT8=new A.h1(8234,1114111)
B.cmI=w([B.aSX,B.aSY,B.aT_,B.aT8],x.I)
B.cmJ=w(["r.n.","i.n."],x.s)
B.aak=w(["I","F","M","A","M","I","I","A","S","O","N","D"],x.s)
B.cmK=w(["\u0698\u0627\u0646\u0648\u06cc\u0647\u0654","\u0641\u0648\u0631\u06cc\u0647\u0654","\u0645\u0627\u0631\u0633","\u0622\u0648\u0631\u06cc\u0644","\u0645\u0647\u0654","\u0698\u0648\u0626\u0646","\u0698\u0648\u0626\u06cc\u0647\u0654","\u0627\u0648\u062a","\u0633\u067e\u062a\u0627\u0645\u0628\u0631","\u0627\u06a9\u062a\u0628\u0631","\u0646\u0648\u0627\u0645\u0628\u0631","\u062f\u0633\u0627\u0645\u0628\u0631"],x.s)
B.Qc=w(["\u0635","\u0645"],x.s)
B.cmR=w(["para Krishtit","mbas Krishtit"],x.s)
B.cmS=w(["PG","PTG"],x.s)
B.cmT=w(["sausis","vasaris","kovas","balandis","gegu\u017e\u0117","bir\u017eelis","liepa","rugpj\u016btis","rugs\u0117jis","spalis","lapkritis","gruodis"],x.s)
B.cmW=w(["D","L","M","M","X","V","S"],x.s)
B.cmY=w(["N","P","W","\u015a","C","P","S"],x.s)
B.aap=w(["\u0b9e\u0bbe\u0baf\u0bbf\u0bb1\u0bc1","\u0ba4\u0bbf\u0b99\u0bcd\u0b95\u0bb3\u0bcd","\u0b9a\u0bc6\u0bb5\u0bcd\u0bb5\u0bbe\u0baf\u0bcd","\u0baa\u0bc1\u0ba4\u0ba9\u0bcd","\u0bb5\u0bbf\u0baf\u0bbe\u0bb4\u0ba9\u0bcd","\u0bb5\u0bc6\u0bb3\u0bcd\u0bb3\u0bbf","\u0b9a\u0ba9\u0bbf"],x.s)
B.cmZ=w(["1-\u056b\u0576 \u0565\u057c\u0574\u057d.","2-\u0580\u0564 \u0565\u057c\u0574\u057d.","3-\u0580\u0564 \u0565\u057c\u0574\u057d.","4-\u0580\u0564 \u0565\u057c\u0574\u057d."],x.s)
B.aaq=w(["Robo ya 1","Robo ya 2","Robo ya 3","Robo ya 4"],x.s)
B.cn6=w(["d MMMM y EEEE","d MMMM y","d MMM y","d.MM.y"],x.s)
B.cn8=w(["EEEE d. MMMM y","d. MMMM y","d. M. y","dd.MM.yy"],x.s)
B.aas=w(["Y","F","M","A","M","I","I","A","S","O","N","D"],x.s)
B.aau=w(["\u05dc\u05e4\u05e0\u05d4\u05f4\u05e1","\u05dc\u05e1\u05e4\u05d9\u05e8\u05d4"],x.s)
B.aav=w(["KBZ","KBR","KST","KKN","KTN","KMK","KMS","KMN","KMW","KKM","KNK","KNB"],x.s)
B.aaw=w(["\uc77c\uc694\uc77c","\uc6d4\uc694\uc77c","\ud654\uc694\uc77c","\uc218\uc694\uc77c","\ubaa9\uc694\uc77c","\uae08\uc694\uc77c","\ud1a0\uc694\uc77c"],x.s)
B.aBy=new A.xU(1,"number")
B.aBz=new A.xU(3,"array")
B.aBA=new A.xU(4,"object")
B.cnh=w([B.tF,B.aBy,B.Bx,B.aBz,B.aBA,B.ql,B.Wx,B.oy],C.D("o<xU>"))
B.Qe=w(["f\xf8r Kristus","etter Kristus"],x.s)
B.cni=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd-MM-y"],x.s)
B.aax=w(["\u13a4\u13c3","\u13a7\u13a6","\u13a0\u13c5","\u13a7\u13ec","\u13a0\u13c2","\u13d5\u13ad","\u13ab\u13f0","\u13a6\u13b6","\u13da\u13b5","\u13da\u13c2","\u13c5\u13d3","\u13a5\u13cd"],x.s)
B.aaz=w(["\u0540","\u0553","\u0544","\u0531","\u0544","\u0540","\u0540","\u0555","\u054d","\u0540","\u0546","\u0534"],x.s)
B.aaA=w(["\u0c06\u0c26\u0c3f","\u0c38\u0c4b\u0c2e","\u0c2e\u0c02\u0c17\u0c33","\u0c2c\u0c41\u0c27","\u0c17\u0c41\u0c30\u0c41","\u0c36\u0c41\u0c15\u0c4d\u0c30","\u0c36\u0c28\u0c3f"],x.s)
B.cnn=w(["1ste kwartaal","2de kwartaal","3de kwartaal","4de kwartaal"],x.s)
B.cnq=w(["1. nelj\xe4nnes","2. nelj\xe4nnes","3. nelj\xe4nnes","4. nelj\xe4nnes"],x.s)
B.cnu=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","y-MM-dd"],x.s)
B.dk=w(["Q1","Q2","Q3","Q4"],x.s)
B.aaB=w(["\u0d1c\u0d28\u0d41","\u0d2b\u0d46\u0d2c\u0d4d\u0d30\u0d41","\u0d2e\u0d3e\u0d7c","\u0d0f\u0d2a\u0d4d\u0d30\u0d3f","\u0d2e\u0d47\u0d2f\u0d4d","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42\u0d32\u0d48","\u0d13\u0d17","\u0d38\u0d46\u0d2a\u0d4d\u0d31\u0d4d\u0d31\u0d02","\u0d12\u0d15\u0d4d\u0d1f\u0d4b","\u0d28\u0d35\u0d02","\u0d21\u0d3f\u0d38\u0d02"],x.s)
B.aaC=w(["\u0e2d\u0e32","\u0e08","\u0e2d","\u0e1e","\u0e1e\u0e24","\u0e28","\u0e2a"],x.s)
B.cny=w(["v.C.","n.C."],x.s)
B.cnB=w(["fyrir Krist","eftir Krist"],x.s)
B.cnE=w(["Alohan\u2019i JK","Aorian\u2019i JK"],x.s)
B.aM3=new C.bv(0,D.am,D.xR,D.Hk,32)
B.cnG=w([B.aM3],x.V)
B.aaE=w(["U","O","M","A","M","E","U","A","I","U","A","A"],x.s)
B.cnJ=w(["J\xe4n.","Feb.","M\xe4rz","Apr.","Mai","Juni","Juli","Aug.","Sep.","Okt.","Nov.","Dez."],x.s)
B.cnN=w(["QK","WK"],x.s)
B.aaG=w(["CN","T2","T3","T4","T5","T6","T7"],x.s)
B.aaH=w(["dum.","lun.","mar.","mie.","joi","vin.","s\xe2m."],x.s)
B.cnP=w(["\u1325\u12cb\u1275","\u12a8\u1230\u12d3\u1275"],x.s)
B.cnU=w(["\u0442\u04a3","\u0442\u043a"],x.s)
B.pC=w(["S","M","D","M","D","F","S"],x.s)
B.co8=w(["\u1015\u1011\u1019 \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1012\u102f\u1010\u102d\u101a \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1010\u1010\u102d\u101a \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a","\u1005\u1010\u102f\u1010\u1039\u1011 \u101e\u102f\u1036\u1038\u101c\u1015\u1010\u103a"],x.s)
B.aaK=w(["\u10d8\u10d0\u10dc","\u10d7\u10d4\u10d1","\u10db\u10d0\u10e0","\u10d0\u10de\u10e0","\u10db\u10d0\u10d8","\u10d8\u10d5\u10dc","\u10d8\u10d5\u10da","\u10d0\u10d2\u10d5","\u10e1\u10d4\u10e5","\u10dd\u10e5\u10e2","\u10dc\u10dd\u10d4","\u10d3\u10d4\u10d9"],x.s)
B.vu=w(["januar","februar","mars","april","mai","juni","juli","august","september","oktober","november","desember"],x.s)
B.aaL=w(["\u1010","\u1010","\u1021","\u1017","\u1000","\u101e","\u1005"],x.s)
B.zb=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd/MM/y"],x.s)
B.coa=w(["R1","R2","R3","R4"],x.s)
B.aaO=w(["\u091c","\u092b\u093c","\u092e\u093e","\u0905","\u092e","\u091c\u0942","\u091c\u0941","\u0905","\u0938\u093f","\u0905","\u0928","\u0926\u093f"],x.s)
B.aaQ=w(["\u0daf\u0dd4","\u0db1","\u0db8\u0dd0","\u0db6","\u0dc0\u0dd9","\u0db4\u0ddc","\u0d87","\u0db1\u0dd2","\u0db6\u0dd2","\u0dc0","\u0d89","\u0d8b"],x.s)
B.coi=w(["RC","AD"],x.s)
B.aaR=w(["P","P","S","\xc7","P","C","C"],x.s)
B.coo=w(["priek\u0161p.","p\u0113cp."],x.s)
B.cor=w(["EEEE, dd MMMM, y","d MMMM, y","d MMM. y","dd.MM.yy"],x.s)
B.aaS=w(["sty","lut","mar","kwi","maj","cze","lip","sie","wrz","pa\u017a","lis","gru"],x.s)
B.aaT=w(["\u09a6\u09c7\u0993","\u09b8\u09cb\u09ae","\u09ae\u0999\u09cd\u0997\u09b2","\u09ac\u09c1\u09a7","\u09ac\u09c3\u09b9","\u09b6\u09c1\u0995\u09cd\u09f0","\u09b6\u09a8\u09bf"],x.s)
B.aaV=w(["S","P","O","T","C","P","S"],x.s)
B.aaW=w(["\u0642\u0628\u0644 \u0645\u0633\u06cc\u062d","\u0639\u06cc\u0633\u0648\u06cc"],x.s)
B.aaX=w(["Zen","Fev","Mar","Avr","Mai","Jug","Lui","Avo","Set","Otu","Nov","Dic"],x.s)
B.aaY=w(["J","V","M","A","M","J","J","A","S","O","N","D"],x.s)
B.coG=w(["\u0e95\u0ea11","\u0e95\u0ea12","\u0e95\u0ea13","\u0e95\u0ea14"],x.s)
B.coN=w(["y. MMMM d., EEEE","y. MMMM d.","y. MMM d.","y. MM. dd."],x.s)
B.coR=w(["\u062c\u0646\u0648\u0631\u064a","\u0641\u06d0\u0628\u0631\u0648\u0631\u064a","\u0645\u0627\u0631\u0686","\u0627\u067e\u0631\u06cc\u0644","\u0645\u06cd","\u062c\u0648\u0646","\u062c\u0648\u0644\u0627\u06cc","\u0627\u06ab\u0633\u062a","\u0633\u067e\u062a\u0645\u0628\u0631","\u0627\u06a9\u062a\u0648\u0628\u0631","\u0646\u0648\u0645\u0628\u0631","\u062f\u0633\u0645\u0628\u0631"],x.s)
B.ab_=w(["\u0c06\u0c26\u0c3f\u0c35\u0c3e\u0c30\u0c02","\u0c38\u0c4b\u0c2e\u0c35\u0c3e\u0c30\u0c02","\u0c2e\u0c02\u0c17\u0c33\u0c35\u0c3e\u0c30\u0c02","\u0c2c\u0c41\u0c27\u0c35\u0c3e\u0c30\u0c02","\u0c17\u0c41\u0c30\u0c41\u0c35\u0c3e\u0c30\u0c02","\u0c36\u0c41\u0c15\u0c4d\u0c30\u0c35\u0c3e\u0c30\u0c02","\u0c36\u0c28\u0c3f\u0c35\u0c3e\u0c30\u0c02"],x.s)
B.FB=w(["\u042f","\u0424","\u041c","\u0410","\u041c","\u0418","\u0418","\u0410","\u0421","\u041e","\u041d","\u0414"],x.s)
B.ab0=w(["V","H","K","Sze","Cs","P","Szo"],x.s)
B.coV=w(["S1","S2","S3","S4"],x.s)
B.ab2=w(["\u091c\u093e","\u092b\u0947","\u092e\u093e","\u090f","\u092e\u0947","\u091c\u0942","\u091c\u0941","\u0911","\u0938","\u0911","\u0928\u094b","\u0921\u093f"],x.s)
B.ab3=w(["\u897f\u5143\u524d","\u897f\u5143"],x.s)
B.cp1=w(["SA","CH"],x.s)
B.ab6=w(["\u0436\u0435\u043a\u0448\u0435\u043c\u0431\u0438","\u0434\u04af\u0439\u0448\u04e9\u043c\u0431\u04af","\u0448\u0435\u0439\u0448\u0435\u043c\u0431\u0438","\u0448\u0430\u0440\u0448\u0435\u043c\u0431\u0438","\u0431\u0435\u0439\u0448\u0435\u043c\u0431\u0438","\u0436\u0443\u043c\u0430","\u0438\u0448\u0435\u043c\u0431\u0438"],x.s)
B.ab7=w(["\u043d\u0435\u0434\u0435\u043b\u0430","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0440\u0442\u043e\u043a","\u043f\u0435\u0442\u043e\u043a","\u0441\u0430\u0431\u043e\u0442\u0430"],x.s)
B.cpd=w(["SM1","SM2","SM3","SM4"],x.s)
B.ab8=w(["SM","M"],x.s)
B.ab9=w(["Jan","Feb","Mar","Apr","Mey","Jon","Jol","Aog","Sep","Okt","Nov","Des"],x.s)
B.aba=w(["J","F","M","A","M","J","J","\xc1","S","O","N","D"],x.s)
B.cpj=w(["EEEE, y MMMM dd","y MMMM d","y MMM d","yyyy-MM-dd"],x.s)
B.eQ=w(["1","2","3","4","5","6","7","8","9","10","11","12"],x.s)
B.abb=w(["HH:mm:ss (zzzz)","HH:mm:ss (z)","HH:mm:ss","HH:mm"],x.s)
B.abc=w(["\u0c1c","\u0c2b\u0c3f","\u0c2e\u0c3e","\u0c0f","\u0c2e\u0c47","\u0c1c\u0c42","\u0c1c\u0c41","\u0c06","\u0c38\u0c46","\u0c05","\u0c28","\u0c21\u0c3f"],x.s)
B.FC=w(["\u5468\u65e5","\u5468\u4e00","\u5468\u4e8c","\u5468\u4e09","\u5468\u56db","\u5468\u4e94","\u5468\u516d"],x.s)
B.abe=w(["jan","feb","mrt","apr","mei","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.abf=w(["\u0570\u0576\u057e","\u0583\u057f\u057e","\u0574\u0580\u057f","\u0561\u057a\u0580","\u0574\u0575\u057d","\u0570\u0576\u057d","\u0570\u056c\u057d","\u0585\u0563\u057d","\u057d\u0565\u057a","\u0570\u0578\u056f","\u0576\u0578\u0575","\u0564\u0565\u056f"],x.s)
B.cpy=w(["1el kwart","2ni kwart","3et kwart","4ba\u2019 kwart"],x.s)
B.ip=w(["T1","T2","T3","T4"],x.s)
B.abg=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.abh=w(["jan.","feb.","mar.","apr.","maj","jun.","jul.","aug.","sep.","okt.","nov.","dec."],x.s)
B.cpH=w(["TCN","SCN"],x.s)
B.abj=w(["\u0930\u0935\u093f\u0935\u093e\u0930","\u0938\u094b\u092e\u0935\u093e\u0930","\u092e\u0902\u0917\u0933\u0935\u093e\u0930","\u092c\u0941\u0927\u0935\u093e\u0930","\u0917\u0941\u0930\u0941\u0935\u093e\u0930","\u0936\u0941\u0915\u094d\u0930\u0935\u093e\u0930","\u0936\u0928\u093f\u0935\u093e\u0930"],x.s)
B.cpL=w(["\u0a88\u0ab8\u0ab5\u0ac0\u0ab8\u0aa8 \u0aaa\u0ac2\u0ab0\u0acd\u0ab5\u0ac7","\u0a87\u0ab8\u0ab5\u0ac0\u0ab8\u0aa8"],x.s)
B.cpP=w(["y\u202f'\u043e\u043d\u044b' MMMM'\u044b\u043d' d, EEEE '\u0433\u0430\u0440\u0430\u0433'","y\u202f'\u043e\u043d\u044b' MMMM'\u044b\u043d' d","y\u202f'\u043e\u043d\u044b' MMM'\u044b\u043d' d","y.MM.dd"],x.s)
B.cpS=w(["TO","TK"],x.s)
B.cpY=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","dd.MM.y"],x.s)
B.abm=w(["Sondag","Maandag","Dinsdag","Woensdag","Donderdag","Vrydag","Saterdag"],x.s)
B.cqp=w(["\u1014\u1036\u1014\u1000\u103a","\u100a\u1014\u1031"],x.s)
B.cqq=w(["lib\xf3so ya","nsima ya Y"],x.s)
B.iq=w(["h:mm:ss\u202fa zzzz","h:mm:ss\u202fa z","h:mm:ss\u202fa","h:mm\u202fa"],x.s)
B.abs=w(["\u0b9c","\u0baa\u0bbf","\u0bae\u0bbe","\u0b8f","\u0bae\u0bc7","\u0b9c\u0bc2","\u0b9c\u0bc2","\u0b86","\u0b9a\u0bc6","\u0b85","\u0ba8","\u0b9f\u0bbf"],x.s)
B.abt=w(["\u0d89\u0dbb\u0dd2\u0daf\u0dcf","\u0dc3\u0db3\u0dd4\u0daf\u0dcf","\u0d85\u0d9f\u0dc4\u0dbb\u0dd4\u0dc0\u0dcf\u0daf\u0dcf","\u0db6\u0daf\u0dcf\u0daf\u0dcf","\u0db6\u0dca\u200d\u0dbb\u0dc4\u0dc3\u0dca\u0db4\u0dad\u0dd2\u0db1\u0dca\u0daf\u0dcf","\u0dc3\u0dd2\u0d9a\u0dd4\u0dbb\u0dcf\u0daf\u0dcf","\u0dc3\u0dd9\u0db1\u0dc3\u0dd4\u0dbb\u0dcf\u0daf\u0dcf"],x.s)
B.abu=w(["igandea","astelehena","asteartea","asteazkena","osteguna","ostirala","larunbata"],x.s)
B.abv=w(["nedelja","ponedeljak","utorak","sreda","\u010detvrtak","petak","subota"],x.s)
B.FE=w(["EEEE, d. MMMM y","d. MMMM y","dd.MM.y","dd.MM.yy"],x.s)
B.abx=w(["LP","P1","P2","P3","P4","P5","P6"],x.s)
B.aby=w(["\u0458\u0430\u043d\u0443\u0430\u0440\u0438","\u0444\u0435\u0432\u0440\u0443\u0430\u0440\u0438","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0458","\u0458\u0443\u043d\u0438","\u0458\u0443\u043b\u0438","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0432\u0440\u0438","\u043e\u043a\u0442\u043e\u043c\u0432\u0440\u0438","\u043d\u043e\u0435\u043c\u0432\u0440\u0438","\u0434\u0435\u043a\u0435\u043c\u0432\u0440\u0438"],x.s)
B.abA=w(["e","y","m","m","m","m","p"],x.s)
B.cqU=w(["1. kv.","2. kv.","3. kv.","4. kv."],x.s)
B.cqV=w(["EEEE, d MMMM y","d MMMM y","d MMM y","dd.MM.y"],x.s)
B.cr1=w(["1-\u0447\u0435\u0439.","2-\u0447\u0435\u0439.","3-\u0447\u0435\u0439.","4-\u0447\u0435\u0439."],x.s)
B.cr4=w(["J","F","M","A","M","\u0120","L","A","S","O","N","D"],x.s)
B.cr6=w(["\u0d9a\u0dcf\u0dbb\u0dca:1","\u0d9a\u0dcf\u0dbb\u0dca:2","\u0d9a\u0dcf\u0dbb\u0dca:3","\u0d9a\u0dcf\u0dbb\u0dca:4"],x.s)
B.abD=w(["ISonto","UMsombuluko","ULwesibili","ULwesithathu","ULwesine","ULwesihlanu","UMgqibelo"],x.s)
B.aP_=new A.aLu()
B.aP0=new A.aLv()
B.crh=w([B.aP_,B.aP0],C.D("o<T0>"))
B.cri=w(["\u03c0.\u03a7.","\u03bc.\u03a7."],x.s)
B.crl=w(["\u0642.\u0645.","\u0645."],x.s)
B.abF=w(["\u1007","\u1016","\u1019","\u1027","\u1019","\u1007","\u1007","\u1029","\u1005","\u1021","\u1014","\u1012"],x.s)
B.Qj=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","d/M/yy"],x.s)
B.dGq=new C.W("true",!0)
B.dED=new C.W("false",!1)
B.dFu=new C.W("null",null)
B.crq=w([B.dGq,B.dED,B.dFu],C.D("o<+(c,S?)>"))
B.crt=w(["dop.","pop."],x.s)
B.cru=w(["1. nelj.","2. nelj.","3. nelj.","4. nelj."],x.s)
B.crw=w(["\u0441\u0442\u0443","\u043b\u044e\u0442","\u0441\u0430\u043a","\u043a\u0440\u0430","\u043c\u0430\u044f","\u0447\u044d\u0440","\u043b\u0456\u043f","\u0436\u043d\u0456","\u0432\u0435\u0440","\u043a\u0430\u0441","\u043b\u0456\u0441","\u0441\u043d\u0435"],x.s)
B.abI=w(["\u056f\u056b\u0580","\u0565\u0580\u056f","\u0565\u0580\u0584","\u0579\u0580\u0584","\u0570\u0576\u0563","\u0578\u0582\u0580","\u0577\u0562\u0569"],x.s)
B.abJ=w(["\u09a6","\u09b8","\u09ae","\u09ac","\u09ac","\u09b6","\u09b6"],x.s)
B.crC=w(["\u1798\u17bb\u1793 \u1782.\u179f.","\u1782.\u179f."],x.s)
B.FF=w(["\u0458","\u0444","\u043c","\u0430","\u043c","\u0458","\u0458","\u0430","\u0441","\u043e","\u043d","\u0434"],x.s)
B.pD=w(["Lin","Lun","Mar","Miy","Huw","Biy","Sab"],x.s)
B.crG=w(["M\xd6","MS"],x.s)
B.abL=w(["\u0a1c\u0a28\u0a35\u0a30\u0a40","\u0a2b\u0a3c\u0a30\u0a35\u0a30\u0a40","\u0a2e\u0a3e\u0a30\u0a1a","\u0a05\u0a2a\u0a4d\u0a30\u0a48\u0a32","\u0a2e\u0a08","\u0a1c\u0a42\u0a28","\u0a1c\u0a41\u0a32\u0a3e\u0a08","\u0a05\u0a17\u0a38\u0a24","\u0a38\u0a24\u0a70\u0a2c\u0a30","\u0a05\u0a15\u0a24\u0a42\u0a2c\u0a30","\u0a28\u0a35\u0a70\u0a2c\u0a30","\u0a26\u0a38\u0a70\u0a2c\u0a30"],x.s)
B.c7=w(["HH:mm:ss zzzz","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.abN=w(["dom","lun","mar","mie","joi","vin","sab"],x.s)
B.crN=w(["a-raok Jezuz-Krist","goude Jezuz-Krist"],x.s)
B.crQ=w(["\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0648\u0693\u0627\u0646\u062f\u06d0","\u0645."],x.s)
B.crU=w(["I kw.","II kw.","III kw.","IV kw."],x.s)
B.crV=w(["\u0399\u03b1\u03bd","\u03a6\u03b5\u03b2","\u039c\u03ac\u03c1","\u0391\u03c0\u03c1","\u039c\u03ac\u03b9","\u0399\u03bf\u03cd\u03bd","\u0399\u03bf\u03cd\u03bb","\u0391\u03cd\u03b3","\u03a3\u03b5\u03c0","\u039f\u03ba\u03c4","\u039d\u03bf\u03ad","\u0394\u03b5\u03ba"],x.s)
B.crX=w(["\u7b2c1\u56db\u534a\u671f","\u7b2c2\u56db\u534a\u671f","\u7b2c3\u56db\u534a\u671f","\u7b2c4\u56db\u534a\u671f"],x.s)
B.FG=w(["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"],x.s)
B.cs3=w(["\u091c\u0928","\u092b\u0947\u092c","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932","\u0905\u0917","\u0938\u0947\u092a","\u0905\u0915\u094d\u091f\u094b","\u0928\u094b\u092d\u0947","\u0921\u093f\u0938\u0947"],x.s)
B.abR=w(["\u0a1c\u0a28","\u0a2b\u0a3c\u0a30","\u0a2e\u0a3e\u0a30\u0a1a","\u0a05\u0a2a\u0a4d\u0a30\u0a48","\u0a2e\u0a08","\u0a1c\u0a42\u0a28","\u0a1c\u0a41\u0a32\u0a3e","\u0a05\u0a17","\u0a38\u0a24\u0a70","\u0a05\u0a15\u0a24\u0a42","\u0a28\u0a35\u0a70","\u0a26\u0a38\u0a70"],x.s)
B.cs8=w(["EEEE, d-MMMM, y","d-MMMM, y","d-MMM, y","dd/MM/yy"],x.s)
B.csa=w(["1a\xf1 trim.","2l trim.","3e trim.","4e trim."],x.s)
B.pE=w(["v. Chr.","n. Chr."],x.s)
B.abS=w(["dom.","luns","mar.","m\xe9r.","xov.","ven.","s\xe1b."],x.s)
B.abT=w(["zondag","maandag","dinsdag","woensdag","donderdag","vrijdag","zaterdag"],x.s)
B.abV=w(["Kuartal ke-1","Kuartal ke-2","Kuartal ke-3","Kuartal ke-4"],x.s)
B.abW=w(["\u043d\u044f\u0434\u0437\u0435\u043b\u044f","\u043f\u0430\u043d\u044f\u0434\u0437\u0435\u043b\u0430\u043a","\u0430\u045e\u0442\u043e\u0440\u0430\u043a","\u0441\u0435\u0440\u0430\u0434\u0430","\u0447\u0430\u0446\u0432\u0435\u0440","\u043f\u044f\u0442\u043d\u0456\u0446\u0430","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.csx=w(["Yan","Fev","Mar","Apr","May","Iyn","Iyl","Avg","Sen","Okt","Noy","Dek"],x.s)
B.abY=w(["\u0432\u0441","\u043f\u043d","\u0432\u0442","\u0441\u0440","\u0447\u0442","\u043f\u0442","\u0441\u0431"],x.s)
B.abZ=w(["\u13a4","\u13a7","\u13a0","\u13a7","\u13a0","\u13d5","\u13ab","\u13a6","\u13da","\u13da","\u13c5","\u13a5"],x.s)
B.csA=w(["stycze\u0144","luty","marzec","kwiecie\u0144","maj","czerwiec","lipiec","sierpie\u0144","wrzesie\u0144","pa\u017adziernik","listopad","grudzie\u0144"],x.s)
B.FH=w(["domenica","luned\xec","marted\xec","mercoled\xec","gioved\xec","venerd\xec","sabato"],x.s)
B.csF=w(["Bh:mm:ss [zzzz]","Bh:mm:ss [z]","Bh:mm:ss","Bh:mm"],x.s)
B.ac0=w(["Januari","Februari","Mac","April","Mei","Jun","Julai","Ogos","September","Oktober","November","Disember"],x.s)
B.csH=w(["a h\uc2dc m\ubd84 s\ucd08 zzzz","a h\uc2dc m\ubd84 s\ucd08 z","a h:mm:ss","a h:mm"],x.s)
B.ac1=w(["\u0c9c\u0ca8\u0cb5\u0cb0\u0cbf","\u0cab\u0cc6\u0cac\u0ccd\u0cb0\u0cb5\u0cb0\u0cbf","\u0cae\u0cbe\u0cb0\u0ccd\u0c9a\u0ccd","\u0c8f\u0caa\u0ccd\u0cb0\u0cbf\u0cb2\u0ccd","\u0cae\u0cc7","\u0c9c\u0cc2\u0ca8\u0ccd","\u0c9c\u0cc1\u0cb2\u0cc8","\u0c86\u0c97\u0cb8\u0ccd\u0c9f\u0ccd","\u0cb8\u0cc6\u0caa\u0ccd\u0c9f\u0cc6\u0c82\u0cac\u0cb0\u0ccd","\u0c85\u0c95\u0ccd\u0c9f\u0ccb\u0cac\u0cb0\u0ccd","\u0ca8\u0cb5\u0cc6\u0c82\u0cac\u0cb0\u0ccd","\u0ca1\u0cbf\u0cb8\u0cc6\u0c82\u0cac\u0cb0\u0ccd"],x.s)
B.ac2=w(["\u067e\u06c1\u0644\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u062f\u0648\u0633\u0631\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u062a\u06cc\u0633\u0631\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc","\u0686\u0648\u062a\u0647\u06cc \u0633\u06c1 \u0645\u0627\u06c1\u06cc"],x.s)
B.Qn=w(["\u0642.\u0645","\u0645"],x.s)
B.csL=w(["x.","f.","m.","a.","m.","x.","x.","a.","s.","o.","n.","d."],x.s)
B.csO=w(["tremujori I","tremujori II","tremujori III","tremujori IV"],x.s)
B.csR=w(["Su.","M.","Tu.","W.","Th.","F.","Sa."],x.s)
B.csS=w(["\u0441\u0442\u0443\u0434\u0437\u0435\u043d\u044c","\u043b\u044e\u0442\u044b","\u0441\u0430\u043a\u0430\u0432\u0456\u043a","\u043a\u0440\u0430\u0441\u0430\u0432\u0456\u043a","\u043c\u0430\u0439","\u0447\u044d\u0440\u0432\u0435\u043d\u044c","\u043b\u0456\u043f\u0435\u043d\u044c","\u0436\u043d\u0456\u0432\u0435\u043d\u044c","\u0432\u0435\u0440\u0430\u0441\u0435\u043d\u044c","\u043a\u0430\u0441\u0442\u0440\u044b\u0447\u043d\u0456\u043a","\u043b\u0456\u0441\u0442\u0430\u043f\u0430\u0434","\u0441\u043d\u0435\u0436\u0430\u043d\u044c"],x.s)
B.ac5=w(["nedelja","ponedeljek","torek","sreda","\u010detrtek","petek","sobota"],x.s)
B.csU=w(["Jn","Fr","Mz","Ap","Mj","\u0120n","Lj","Aw","St","Ob","Nv","D\u010b"],x.s)
B.ac7=w(["\u092a\u0939\u093f\u0932\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u0926\u094b\u0938\u094d\u0930\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u0924\u0947\u0938\u094d\u0930\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915","\u091a\u094c\u0925\u094b \u0924\u094d\u0930\u0948\u092e\u093e\u0938\u093f\u0915"],x.s)
B.ac8=w(["domingo","segunda","ter\xe7a","quarta","quinta","sexta","s\xe1bado"],x.s)
B.csY=w(["pr. Kr.","po. Kr."],x.s)
B.csZ=w(["Sul","Llun","Maw","Mer","Iau","Gwen","Sad"],x.s)
B.vw=w(["1\uc6d4","2\uc6d4","3\uc6d4","4\uc6d4","5\uc6d4","6\uc6d4","7\uc6d4","8\uc6d4","9\uc6d4","10\uc6d4","11\uc6d4","12\uc6d4"],x.s)
B.ct5=w(["\u0441","\u043b","\u0431","\u043a","\u0442","\u0447","\u043b","\u0441","\u0432","\u0436","\u043b","\u0433"],x.s)
B.aca=w(["a. C.","d. C."],x.s)
B.ctc=w(["1-ci kvartal","2-ci kvartal","3-c\xfc kvartal","4-c\xfc kvartal"],x.s)
B.ctf=w(["1st \u13a9\u13c4\u13d9\u13d7","2nd \u13a9\u13c4\u13d9\u13d7","3rd \u13a9\u13c4\u13d9\u13d7","4th \u13a9\u13c4\u13d9\u13d7"],x.s)
B.ctj=w(["\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0685\u062e\u0647 \u0648\u0693\u0627\u0646\u062f\u06d0","\u0644\u0647 \u0645\u06cc\u0644\u0627\u062f \u0685\u062e\u0647 \u0648\u0631\u0648\u0633\u062a\u0647"],x.s)
B.ctk=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/MM/yy"],x.s)
B.ctr=w(["\u0a88.\u0ab8.\u0aaa\u0ac2\u0ab0\u0acd\u0ab5\u0ac7","\u0a88.\u0ab8."],x.s)
B.acd=w(["\u0698","\u0641","\u0645","\u0622","\u0645","\u0698","\u0698","\u0627","\u0633","\u0627","\u0646","\u062f"],x.s)
B.acf=w(["GN","FB","M\xc7","AB","MG","JN","JL","AG","ST","OC","NV","DS"],x.s)
B.ctG=w(["H:mm:ss '\u0447'. zzzz","H:mm:ss '\u0447'. z","H:mm:ss","H:mm"],x.s)
B.acg=w(["Z","M","D","W","D","V","Z"],x.s)
B.ctL=w(["1. kvt.","2. kvt.","3. kvt.","4. kvt."],x.s)
B.ctS=w(["\u0399\u03b1\u03bd\u03bf\u03c5\u03b1\u03c1\u03af\u03bf\u03c5","\u03a6\u03b5\u03b2\u03c1\u03bf\u03c5\u03b1\u03c1\u03af\u03bf\u03c5","\u039c\u03b1\u03c1\u03c4\u03af\u03bf\u03c5","\u0391\u03c0\u03c1\u03b9\u03bb\u03af\u03bf\u03c5","\u039c\u03b1\u0390\u03bf\u03c5","\u0399\u03bf\u03c5\u03bd\u03af\u03bf\u03c5","\u0399\u03bf\u03c5\u03bb\u03af\u03bf\u03c5","\u0391\u03c5\u03b3\u03bf\u03cd\u03c3\u03c4\u03bf\u03c5","\u03a3\u03b5\u03c0\u03c4\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5","\u039f\u03ba\u03c4\u03c9\u03b2\u03c1\u03af\u03bf\u03c5","\u039d\u03bf\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5","\u0394\u03b5\u03ba\u03b5\u03bc\u03b2\u03c1\u03af\u03bf\u03c5"],x.s)
B.FJ=w(["EEEE d MMMM y","d MMMM y","d MMM y","dd/MM/y"],x.s)
B.aci=w(["J","F","M","\xc1","M","J","J","A","Sz","O","N","D"],x.s)
B.acj=w(["Sande","Orwokubanza","Orwakabiri","Orwakashatu","Orwakana","Orwakataano","Orwamukaaga"],x.s)
B.ack=w(["\u043d\u0435\u0434\u0435\u043b\u044f","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u044f\u0434\u0430","\u0447\u0435\u0442\u0432\u044a\u0440\u0442\u044a\u043a","\u043f\u0435\u0442\u044a\u043a","\u0441\u044a\u0431\u043e\u0442\u0430"],x.s)
B.acl=w(["\u09a6\u09c7\u0993\u09ac\u09be\u09f0","\u09b8\u09cb\u09ae\u09ac\u09be\u09f0","\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09f0","\u09ac\u09c1\u09a7\u09ac\u09be\u09f0","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09f0","\u09b6\u09c1\u0995\u09cd\u09f0\u09ac\u09be\u09f0","\u09b6\u09a8\u09bf\u09ac\u09be\u09f0"],x.s)
B.acm=w(["hh:mm:ss a zzzz","hh:mm:ss a z","hh:mm:ss a","hh:mm a"],x.s)
B.cug=w(["EEEE d. MMMM y","d. MMMM y","d. M. y","d. M. y"],x.s)
B.acp=w(["duminic\u0103","luni","mar\u021bi","miercuri","joi","vineri","s\xe2mb\u0103t\u0103"],x.s)
B.acq=w(["O","\u015e","M","N","M","H","T","A","E","E","K","A"],x.s)
B.cum=w(["jan","feb","mar","apr","may","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.acr=w(["\u044f\u043d\u0443","\u0444\u0435\u0432","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440","\u043c\u0430\u0439","\u044e\u043d\u0438","\u044e\u043b\u0438","\u0430\u0432\u0433","\u0441\u0435\u043f","\u043e\u043a\u0442","\u043d\u043e\u0435","\u0434\u0435\u043a"],x.s)
B.cup=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/M/y"],x.s)
B.cuq=w(["\u03c0.\u03bc.","\u03bc.\u03bc."],x.s)
B.cuu=w(["aC","dC"],x.s)
B.acs=w(["\u0644\u0648\u0645\u0693\u06cd \u0631\u0628\u0639\u0647","\u06f2\u0645\u0647 \u0631\u0628\u0639\u0647","\u06f3\u0645\u0647 \u0631\u0628\u0639\u0647","\u06f4\u0645\u0647 \u0631\u0628\u0639\u0647"],x.s)
B.cuH=w(["\u043c\u0430\u043d\u0430\u0439 \u044d\u0440\u0438\u043d\u0438\u0439 \u04e9\u043c\u043d\u04e9\u0445","\u043c\u0430\u043d\u0430\u0439 \u044d\u0440\u0438\u043d\u0438\u0439"],x.s)
B.FK=w(["\u05d9\u05d5\u05dd \u05e8\u05d0\u05e9\u05d5\u05df","\u05d9\u05d5\u05dd \u05e9\u05e0\u05d9","\u05d9\u05d5\u05dd \u05e9\u05dc\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e8\u05d1\u05d9\u05e2\u05d9","\u05d9\u05d5\u05dd \u05d7\u05de\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e9\u05d9\u05e9\u05d9","\u05d9\u05d5\u05dd \u05e9\u05d1\u05ea"],x.s)
B.mB=w(["a","p"],x.s)
B.FL=w(["\u0930","\u0938\u094b","\u092e\u0902","\u092c\u0941","\u0917\u0941","\u0936\u0941","\u0936"],x.s)
B.cv_=w(["\u0d1e\u0d3e\u0d2f\u0d31\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d33\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d1a\u0d4a\u0d35\u0d4d\u0d35\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d2c\u0d41\u0d27\u0d28\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d36\u0d28\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a"],x.s)
B.Qq=w(["allOf","anyOf","oneOf"],x.s)
B.cv7=w(["allOf","anyOf","oneOf","not"],x.s)
B.cv8=w(["allOf","anyOf","oneOf","prefixItems"],x.s)
B.jH=w(["am","pm"],x.s)
B.pG=w(["ene","feb","mar","abr","may","jun","jul","ago","sept","oct","nov","dic"],x.s)
B.cvI=w(["\u0a08. \u0a2a\u0a42.","\u0a38\u0a70\u0a28"],x.s)
B.acz=w(["\u0908\u0938\u093e \u092a\u0942\u0930\u094d\u0935","\u0938\u0928\u094d"],x.s)
B.cvL=w(["\u043f\u0440.\u0425\u0440.","\u0441\u043b.\u0425\u0440."],x.s)
B.acC=w(["januari","februari","mars","april","maj","juni","juli","augusti","september","oktober","november","december"],x.s)
B.acB=w(["\u10d8","\u10d7","\u10db","\u10d0","\u10db","\u10d8","\u10d8","\u10d0","\u10e1","\u10dd","\u10dc","\u10d3"],x.s)
B.cvU=w(["\u0434\u043f","\u043f\u043f"],x.s)
B.acE=w(["Pazar","Pazartesi","Sal\u0131","\xc7ar\u015famba","Per\u015fembe","Cuma","Cumartesi"],x.s)
B.cw1=w(["b","h"],x.s)
B.cw6=w(["HH:mm:ss (zzzz)","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.cwa=w(["H\u6642mm\u5206ss\u79d2 zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.cwd=w(["properties","patternProperties","dependentSchemas","$defs"],x.s)
B.acF=w(["\u062c","\u0641","\u0645","\u0623","\u0645","\u062c","\u062c","\u0623","\u0633","\u0623","\u0646","\u062f"],x.s)
B.cwn=w(["\u0996\u09cd\u09f0\u09c0\u09b7\u09cd\u099f\u09aa\u09c2\u09f0\u09cd\u09ac","\u0996\u09cd\u09f0\u09c0\u09b7\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.acG=w(["\u0412","\u041f","\u0412","\u0421","\u0427","\u041f","\u0421"],x.s)
B.cwx=w(["\u0d15\u0d4d\u0d30\u0d3f\u0d38\u0d4d\u200c\u0d24\u0d41\u0d35\u0d3f\u0d28\u0d4d \u0d2e\u0d41\u0d2e\u0d4d\u0d2a\u0d4d","\u0d06\u0d28\u0d4d\u0d28\u0d4b \u0d21\u0d4a\u0d2e\u0d3f\u0d28\u0d3f"],x.s)
B.cwz=w(["Explique isso de forma simples","Isso cai na OAB? Como cobram?","Me d\xea um exemplo pr\xe1tico","Qual a diferen\xe7a entre esses institutos?"],x.s)
B.acI=w(["\u0d1c","\u0d2b\u0d46","\u0d2e\u0d3e","\u0d0f","\u0d2e\u0d46","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42","\u0d13","\u0d38\u0d46","\u0d12","\u0d28","\u0d21\u0d3f"],x.s)
B.cwL=w(["enne Kristust","p\xe4rast Kristust"],x.s)
B.acM=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac\u09cd\u09f0\u09c1","\u09ae\u09be\u09f0\u09cd\u099a","\u098f\u09aa\u09cd\u09f0\u09bf\u09b2","\u09ae\u09c7\u2019","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997","\u099b\u09c7\u09aa\u09cd\u09a4\u09c7","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09f1\u09c7","\u09a1\u09bf\u099a\u09c7"],x.s)
B.acN=w(["\u0b30\u0b2c\u0b3f","\u0b38\u0b4b\u0b2e","\u0b2e\u0b19\u0b4d\u0b17\u0b33","\u0b2c\u0b41\u0b27","\u0b17\u0b41\u0b30\u0b41","\u0b36\u0b41\u0b15\u0b4d\u0b30","\u0b36\u0b28\u0b3f"],x.s)
B.cwV=w(["eKr.","jKr."],x.s)
B.jI=w(["h:mm:ss a zzzz","h:mm:ss a z","h:mm:ss a","h:mm a"],x.s)
B.cxF=w(["KWOTA 1","KWOTA 2","KWOTA 3","KWOTA 4"],x.s)
B.Qv=w(["EEEE\u060c d MMMM y","d MMMM y","dd\u200f/MM\u200f/y","d\u200f/M\u200f/y"],x.s)
B.mC=w(["dom","lun","mar","mi\xe9","jue","vie","s\xe1b"],x.s)
B.cys=w(["EEEE, d. MMMM y.","d. MMMM y.","d. MMM y.","d. M. y."],x.s)
B.cyu=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d.MM.y"],x.s)
B.cyB=w(["EEEE dd MMMM y","dd MMMM y","dd MMM y","y-MM-dd"],x.s)
B.acT=w(["Y","D","S","C","P","J","S"],x.s)
B.acU=w(["\u0a10\u0a24\u0a35\u0a3e\u0a30","\u0a38\u0a4b\u0a2e\u0a35\u0a3e\u0a30","\u0a2e\u0a70\u0a17\u0a32\u0a35\u0a3e\u0a30","\u0a2c\u0a41\u0a71\u0a27\u0a35\u0a3e\u0a30","\u0a35\u0a40\u0a30\u0a35\u0a3e\u0a30","\u0a38\u0a3c\u0a41\u0a71\u0a15\u0a30\u0a35\u0a3e\u0a30","\u0a38\u0a3c\u0a28\u0a40\u0a35\u0a3e\u0a30"],x.s)
B.FO=w(["\u05d9\u05e0\u05d5\u05d0\u05e8","\u05e4\u05d1\u05e8\u05d5\u05d0\u05e8","\u05de\u05e8\u05e5","\u05d0\u05e4\u05e8\u05d9\u05dc","\u05de\u05d0\u05d9","\u05d9\u05d5\u05e0\u05d9","\u05d9\u05d5\u05dc\u05d9","\u05d0\u05d5\u05d2\u05d5\u05e1\u05d8","\u05e1\u05e4\u05d8\u05de\u05d1\u05e8","\u05d0\u05d5\u05e7\u05d8\u05d5\u05d1\u05e8","\u05e0\u05d5\u05d1\u05de\u05d1\u05e8","\u05d3\u05e6\u05de\u05d1\u05e8"],x.s)
B.acW=w(["\u7b2c\u4e00\u5b63\u5ea6","\u7b2c\u4e8c\u5b63\u5ea6","\u7b2c\u4e09\u5b63\u5ea6","\u7b2c\u56db\u5b63\u5ea6"],x.s)
B.cz6=w(["Sul","Llun","Maw","Mer","Iau","Gwe","Sad"],x.s)
B.FP=w(["\u06cc\u06a9\u0634\u0646\u0628\u0647","\u062f\u0648\u0634\u0646\u0628\u0647","\u0633\u0647\u200c\u0634\u0646\u0628\u0647","\u0686\u0647\u0627\u0631\u0634\u0646\u0628\u0647","\u067e\u0646\u062c\u0634\u0646\u0628\u0647","\u062c\u0645\u0639\u0647","\u0634\u0646\u0628\u0647"],x.s)
B.czo=w(["\u0b16\u0b4d\u0b30\u0b40\u0b37\u0b4d\u0b1f\u0b2a\u0b42\u0b30\u0b4d\u0b2c","\u0b16\u0b4d\u0b30\u0b40\u0b37\u0b4d\u0b1f\u0b3e\u0b2c\u0b4d\u0b26"],x.s)
B.acY=w(["\u039a","\u0394","\u03a4","\u03a4","\u03a0","\u03a0","\u03a3"],x.s)
B.czQ=w(["1\xba","2\xba","3\xba","4\xba","5\xba"],x.s)
B.ad_=w(["nede\u013ea","pondelok","utorok","streda","\u0161tvrtok","piatok","sobota"],x.s)
B.ad0=w(["Ahd","Isn","Sel","Rab","Kha","Jum","Sab"],x.s)
B.ad1=w(["ned\u011ble","pond\u011bl\xed","\xfater\xfd","st\u0159eda","\u010dtvrtek","p\xe1tek","sobota"],x.s)
B.czY=w(["H:mm:ss (zzzz)","H:mm:ss (z)","HH:mm:ss","HH:mm"],x.s)
B.cA3=w(["eKr","pKr"],x.s)
B.cA5=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","d MMM y","d/M/y"],x.s)
B.cA9=w(["sunnuntai","maanantai","tiistai","keskiviikko","torstai","perjantai","lauantai"],x.s)
B.FQ=w(["\u65e5","\u6708","\u706b","\u6c34","\u6728","\u91d1","\u571f"],x.s)
B.ad6=w(["Ian.","Pep.","Mal.","\u02bbAp.","Mei","Iun.","Iul.","\u02bbAu.","Kep.","\u02bbOk.","Now.","Kek."],x.s)
B.cAp=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","dd.MM.yy"],x.s)
B.ad7=w(["S","M","\xde","M","F","F","L"],x.s)
B.cAH=w([],x.u)
B.aO=w([],x.w)
B.cAE=w([],x.Q)
B.cB0=w([],C.D("o<is<0&,jo>>"))
B.cAG=w([],C.D("o<ehS>"))
B.mD=w([],x.I)
B.ada=w([],x.jO)
B.ad9=w([],C.D("o<E8>"))
B.cAF=w([],x.iK)
B.FS=w([],x.d)
B.ad8=w([],C.D("o<jp<0&>>"))
B.cAJ=w([],C.D("o<+(p,C)>"))
B.cBD=w(["H \u0e19\u0e32\u0e2c\u0e34\u0e01\u0e32 mm \u0e19\u0e32\u0e17\u0e35 ss \u0e27\u0e34\u0e19\u0e32\u0e17\u0e35 zzzz","H \u0e19\u0e32\u0e2c\u0e34\u0e01\u0e32 mm \u0e19\u0e32\u0e17\u0e35 ss \u0e27\u0e34\u0e19\u0e32\u0e17\u0e35 z","HH:mm:ss","HH:mm"],x.s)
B.zm=w(["EEEE, d MMMM, y","d MMMM, y","d MMM, y","d/M/yy"],x.s)
B.Gc=w(["\u0b1c\u0b3e\u0b28\u0b41\u0b06\u0b30\u0b40","\u0b2b\u0b47\u0b2c\u0b43\u0b06\u0b30\u0b40","\u0b2e\u0b3e\u0b30\u0b4d\u0b1a\u0b4d\u0b1a","\u0b05\u0b2a\u0b4d\u0b30\u0b47\u0b32","\u0b2e\u0b07","\u0b1c\u0b41\u0b28","\u0b1c\u0b41\u0b32\u0b3e\u0b07","\u0b05\u0b17\u0b37\u0b4d\u0b1f","\u0b38\u0b47\u0b2a\u0b4d\u0b1f\u0b47\u0b2e\u0b4d\u0b2c\u0b30","\u0b05\u0b15\u0b4d\u0b1f\u0b4b\u0b2c\u0b30","\u0b28\u0b2d\u0b47\u0b2e\u0b4d\u0b2c\u0b30","\u0b21\u0b3f\u0b38\u0b47\u0b2e\u0b4d\u0b2c\u0b30"],x.s)
B.adU=w(["diumenge","dilluns","dimarts","dimecres","dijous","divendres","dissabte"],x.s)
B.adV=w(["die","h\xebn","mar","m\xebr","enj","pre","sht"],x.s)
B.cBS=w(["przed nasz\u0105 er\u0105","naszej ery"],x.s)
B.cBU=w(["\u0406 \u0442\u049b\u0441.","\u0406\u0406 \u0442\u049b\u0441.","\u0406\u0406\u0406 \u0442\u049b\u0441.","IV \u0442\u049b\u0441."],x.s)
B.adW=w(["\u0c9c\u0ca8","\u0cab\u0cc6\u0cac\u0ccd\u0cb0","\u0cae\u0cbe\u0cb0\u0ccd\u0c9a\u0ccd","\u0c8f\u0caa\u0ccd\u0cb0\u0cbf","\u0cae\u0cc7","\u0c9c\u0cc2\u0ca8\u0ccd","\u0c9c\u0cc1\u0cb2\u0cc8","\u0c86\u0c97","\u0cb8\u0cc6\u0caa\u0ccd\u0c9f\u0cc6\u0c82","\u0c85\u0c95\u0ccd\u0c9f\u0ccb","\u0ca8\u0cb5\u0cc6\u0c82","\u0ca1\u0cbf\u0cb8\u0cc6\u0c82"],x.s)
B.Gd=w(["\u064a","\u0641","\u0645","\u0623","\u0648","\u0646","\u0644","\u063a","\u0633","\u0643","\u0628","\u062f"],x.s)
B.QS=w(["jan.","feb.","mars","apr.","mai","juni","juli","aug.","sep.","okt.","nov.","des."],x.s)
B.adX=w(["\u0930\u0935\u093f","\u0938\u094b\u092e","\u092e\u0902\u0917\u0933","\u092c\u0941\u0927","\u0917\u0941\u0930\u0941","\u0936\u0941\u0915\u094d\u0930","\u0936\u0928\u093f"],x.s)
B.QT=w(["avant J\xe9sus-Christ","apr\xe8s J\xe9sus-Christ"],x.s)
B.cBZ=w(["EEEE d MMMM y","d MMMM y","d MMM y","d/M/y"],x.s)
B.adY=w(["Januar","Februar","M\xe4rz","April","Mai","Juni","Juli","Auguscht","Sept\xe4mber","Oktoober","Nov\xe4mber","Dez\xe4mber"],x.s)
B.adZ=w(["\u13a4\u13be\u13d9\u13d3\u13c6\u13cd\u13ac","\u13a4\u13be\u13d9\u13d3\u13c9\u13c5\u13af","\u13d4\u13b5\u13c1\u13a2\u13a6","\u13e6\u13a2\u13c1\u13a2\u13a6","\u13c5\u13a9\u13c1\u13a2\u13a6","\u13e7\u13be\u13a9\u13b6\u13cd\u13d7","\u13a4\u13be\u13d9\u13d3\u13c8\u13d5\u13be"],x.s)
B.Ge=w(["HH.mm.ss zzzz","HH.mm.ss z","HH.mm.ss","HH.mm"],x.s)
B.cC3=w(["pirms m\u016bsu \u0113ras","m\u016bsu \u0113r\u0101"],x.s)
B.ae_=w(["yan","fbl","msi","apl","mai","yun","yul","agt","stb","\u0254tb","nvb","dsb"],x.s)
B.QU=w(["H:mm:ss (zzzz)","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.cC5=w(["\u043f. \u043d. \u0435.","\u043d. \u0435."],x.s)
B.QV=w(["So","Mo","Di","Mi","Do","Fr","Sa"],x.s)
B.ae0=w(["\u1303\u1295\u12cb\u122a","\u134c\u1265\u1229\u12cb\u122a","\u121b\u122d\u127d","\u12a4\u1355\u122a\u120d","\u121c\u12ed","\u1301\u1295","\u1301\u120b\u12ed","\u12a6\u1308\u1235\u1275","\u1234\u1355\u1274\u121d\u1260\u122d","\u12a6\u12ad\u1276\u1260\u122d","\u1296\u126c\u121d\u1260\u122d","\u12f2\u1234\u121d\u1260\u122d"],x.s)
B.ae1=w(["sun.","m\xe1n.","\xferi.","mi\xf0.","fim.","f\xf6s.","lau."],x.s)
B.cCi=w(["{1} - {0}","{1} - {0}","{1}, {0}","{1}, {0}"],x.s)
B.ae2=w(["EEEE d MMMM y","d MMMM y","d MMM y","y-MM-dd"],x.s)
B.ae3=w(["sekmadienis","pirmadienis","antradienis","tre\u010diadienis","ketvirtadienis","penktadienis","\u0161e\u0161tadienis"],x.s)
B.cCr=w(["HH:mm:ss v","HH:mm:ss z","HH:mm:ss","HH:mm"],x.s)
B.cCA=w(["fm","em"],x.s)
B.ae5=w(["\u0458\u0430\u043d\u0443\u0430\u0440","\u0444\u0435\u0431\u0440\u0443\u0430\u0440","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440\u0438\u043b","\u043c\u0430\u0458","\u0458\u0443\u043d","\u0458\u0443\u043b","\u0430\u0432\u0433\u0443\u0441\u0442","\u0441\u0435\u043f\u0442\u0435\u043c\u0431\u0430\u0440","\u043e\u043a\u0442\u043e\u0431\u0430\u0440","\u043d\u043e\u0432\u0435\u043c\u0431\u0430\u0440","\u0434\u0435\u0446\u0435\u043c\u0431\u0430\u0440"],x.s)
B.ae6=w(["kar","nt\u025b","tar","ara","ala","jum","sib"],x.s)
B.cCP=w(["\u0642.\u0638.","\u0628.\u0638."],x.s)
B.cCS=w(["h:mm:ss\u202fa, zzzz","h:mm:ss\u202fa, z","h:mm:ss\u202fa","h:mm\u202fa"],x.s)
B.vA=w(["dim.","lun.","mar.","mer.","jeu.","ven.","sam."],x.s)
B.Gf=w(["\u062c\u0627\u0646\u0641\u064a","\u0641\u064a\u0641\u0631\u064a","\u0645\u0627\u0631\u0633","\u0623\u0641\u0631\u064a\u0644","\u0645\u0627\u064a","\u062c\u0648\u0627\u0646","\u062c\u0648\u064a\u0644\u064a\u0629","\u0623\u0648\u062a","\u0633\u0628\u062a\u0645\u0628\u0631","\u0623\u0643\u062a\u0648\u0628\u0631","\u0646\u0648\u0641\u0645\u0628\u0631","\u062f\u064a\u0633\u0645\u0628\u0631"],x.s)
B.vB=w(["\u516c\u5143\u524d","\u516c\u5143"],x.s)
B.cDg=w(["1T","2T","3T","4T"],x.s)
B.aeb=w(["\u043d\u0435\u0434\u0435\u0459\u0430","\u043f\u043e\u043d\u0435\u0434\u0435\u0459\u0430\u043a","\u0443\u0442\u043e\u0440\u0430\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0440\u0442\u0430\u043a","\u043f\u0435\u0442\u0430\u043a","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.cDm=w(["g","a"],x.s)
B.cDD=w(["\u12d3/\u12d3","\u12d3/\u121d"],x.s)
B.cDM=w(["dop.","odp."],x.s)
B.cE2=w(["y-'\u0436'., d-MMMM, EEEE","y-'\u0436'., d-MMMM","y-'\u0436'., d-MMM","d/M/yy"],x.s)
B.aed=w(["I","Ch","M","E","M","M","G","A","M","H","T","Rh"],x.s)
B.aee=w(["\u044f","\u0444","\u043c","\u0430","\u043c","\u044e","\u044e","\u0430","\u0441","\u043e","\u043d","\u0434"],x.s)
B.cEa=w(["chwarter 1af","2il chwarter","3ydd chwarter","4ydd chwarter"],x.s)
B.aef=w(["\u09b0\u09ac\u09bf\u09ac\u09be\u09b0","\u09b8\u09cb\u09ae\u09ac\u09be\u09b0","\u09ae\u0999\u09cd\u0997\u09b2\u09ac\u09be\u09b0","\u09ac\u09c1\u09a7\u09ac\u09be\u09b0","\u09ac\u09c3\u09b9\u09b8\u09cd\u09aa\u09a4\u09bf\u09ac\u09be\u09b0","\u09b6\u09c1\u0995\u09cd\u09b0\u09ac\u09be\u09b0","\u09b6\u09a8\u09bf\u09ac\u09be\u09b0"],x.s)
B.aeg=w(["\u099c\u09be","\u09ab\u09c7","\u09ae\u09be","\u098f","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1","\u0986","\u09b8\u09c7","\u0985","\u09a8","\u09a1\u09bf"],x.s)
B.cEh=w(["Tr\u01b0\u1edbc Ch\xfaa Gi\xe1ng Sinh","Sau C\xf4ng Nguy\xean"],x.s)
B.cEi=w(["1\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","2\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","3\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf","4\u03bf \u03c4\u03c1\u03af\u03bc\u03b7\u03bd\u03bf"],x.s)
B.bt=w(["J","F","M","A","M","J","J","A","S","O","N","D"],x.s)
B.cEn=w(["I k.","II k.","III k.","IV k."],x.s)
B.cEo=w(["\u092a\u094d\u0930\u0925\u092e \u0924\u093f\u092e\u093e\u0939\u0940","\u0926\u094d\u0935\u093f\u0924\u0940\u092f \u0924\u093f\u092e\u093e\u0939\u0940","\u0924\u0943\u0924\u0940\u092f \u0924\u093f\u092e\u093e\u0939\u0940","\u091a\u0924\u0941\u0930\u094d\u0925 \u0924\u093f\u092e\u093e\u0939\u0940"],x.s)
B.aei=w(["7","1","2","3","4","5","6"],x.s)
B.cEr=w(["p.n.e.","n.e."],x.s)
B.cEv=w(["\u0e81\u0ec8\u0ead\u0e99\u0e84\u0ea3\u0eb4\u0e94\u0eaa\u0eb1\u0e81\u0e81\u0eb0\u0ea5\u0eb2\u0e94","\u0e84\u0ea3\u0eb4\u0e94\u0eaa\u0eb1\u0e81\u0e81\u0eb0\u0ea5\u0eb2\u0e94"],x.s)
B.aej=w(["\u0cad\u0cbe\u0ca8\u0cc1","\u0cb8\u0ccb\u0cae","\u0cae\u0c82\u0c97\u0cb3","\u0cac\u0cc1\u0ca7","\u0c97\u0cc1\u0cb0\u0cc1","\u0cb6\u0cc1\u0c95\u0ccd\u0cb0","\u0cb6\u0ca8\u0cbf"],x.s)
B.cEw=w(["\u10eb\u10d5. \u10ec.","\u10d0\u10ee. \u10ec."],x.s)
B.cEz=w(["\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09aa\u09c2\u09b0\u09cd\u09ac","\u0996\u09cd\u09b0\u09bf\u09b8\u09cd\u099f\u09be\u09ac\u09cd\u09a6"],x.s)
B.aek=w(["\u0ab0\u0ab5\u0abf","\u0ab8\u0acb\u0aae","\u0aae\u0a82\u0a97\u0ab3","\u0aac\u0ac1\u0aa7","\u0a97\u0ac1\u0ab0\u0ac1","\u0ab6\u0ac1\u0a95\u0acd\u0ab0","\u0ab6\u0aa8\u0abf"],x.s)
B.cED=w(["y\u5e74M\u6708d\u65e5EEEE","y\u5e74M\u6708d\u65e5","y/MM/dd","y/MM/dd"],x.s)
B.ael=w(["\u1303","\u134c","\u121b","\u12a4","\u121c","\u1301","\u1301","\u12a6","\u1234","\u12a6","\u1296","\u12f2"],x.s)
B.cEE=w(["EEEE, d MMMM, y","d MMMM, y","dd-MM-y","d-M-y"],x.s)
B.cEG=w(["zzzz h:mm:ss a","z h:mm:ss a","h:mm:ss a","h:mm a"],x.s)
B.cEH=w(["\u0570\u0578\u0582\u0576\u057e\u0561\u0580","\u0583\u0565\u057f\u0580\u057e\u0561\u0580","\u0574\u0561\u0580\u057f","\u0561\u057a\u0580\u056b\u056c","\u0574\u0561\u0575\u056b\u057d","\u0570\u0578\u0582\u0576\u056b\u057d","\u0570\u0578\u0582\u056c\u056b\u057d","\u0585\u0563\u0578\u057d\u057f\u0578\u057d","\u057d\u0565\u057a\u057f\u0565\u0574\u0562\u0565\u0580","\u0570\u0578\u056f\u057f\u0565\u0574\u0562\u0565\u0580","\u0576\u0578\u0575\u0565\u0574\u0562\u0565\u0580","\u0564\u0565\u056f\u057f\u0565\u0574\u0562\u0565\u0580"],x.s)
B.aem=w(["bazar","bazar ert\u0259si","\xe7\u0259r\u015f\u0259nb\u0259 ax\u015fam\u0131","\xe7\u0259r\u015f\u0259nb\u0259","c\xfcm\u0259 ax\u015fam\u0131","c\xfcm\u0259","\u015f\u0259nb\u0259"],x.s)
B.cF5=w(["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentabr","oktabr","noyabr","dekabr"],x.s)
B.aen=w(["\u0c1c\u0c28\u0c35\u0c30\u0c3f","\u0c2b\u0c3f\u0c2c\u0c4d\u0c30\u0c35\u0c30\u0c3f","\u0c2e\u0c3e\u0c30\u0c4d\u0c1a\u0c3f","\u0c0f\u0c2a\u0c4d\u0c30\u0c3f\u0c32\u0c4d","\u0c2e\u0c47","\u0c1c\u0c42\u0c28\u0c4d","\u0c1c\u0c41\u0c32\u0c48","\u0c06\u0c17\u0c38\u0c4d\u0c1f\u0c41","\u0c38\u0c46\u0c2a\u0c4d\u0c1f\u0c46\u0c02\u0c2c\u0c30\u0c4d","\u0c05\u0c15\u0c4d\u0c1f\u0c4b\u0c2c\u0c30\u0c4d","\u0c28\u0c35\u0c02\u0c2c\u0c30\u0c4d","\u0c21\u0c3f\u0c38\u0c46\u0c02\u0c2c\u0c30\u0c4d"],x.s)
B.cFg=w(["y MMMM d EEEE","y MMMM d","y MMM d","d/M/yy"],x.s)
B.aeo=w(["j","sh","m","p","m","q","k","g","sh","t","n","dh"],x.s)
B.cFi=w(["\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0627\u0648\u0644","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u062f\u0648\u0645","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0633\u0648\u0645","\u0633\u0647\u200c\u0645\u0627\u0647\u0647\u0654 \u0686\u0647\u0627\u0631\u0645"],x.s)
B.aep=w(["\u12a5\u1211\u12f5","\u1230\u129e","\u121b\u12ad\u1230","\u1228\u1261\u12d5","\u1210\u1219\u1235","\u12d3\u122d\u1265","\u1245\u12f3\u121c"],x.s)
B.aer=w(["\u043d\u0435\u0434\u0456\u043b\u044f","\u043f\u043e\u043d\u0435\u0434\u0456\u043b\u043e\u043a","\u0432\u0456\u0432\u0442\u043e\u0440\u043e\u043a","\u0441\u0435\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0435\u0440","\u043f\u02bc\u044f\u0442\u043d\u0438\u0446\u044f","\u0441\u0443\u0431\u043e\u0442\u0430"],x.s)
B.cFq=w(["a-raok J.K.","goude J.K."],x.s)
B.aes=w(["\u0a1c","\u0a2b\u0a3c","\u0a2e\u0a3e","\u0a05","\u0a2e","\u0a1c\u0a42","\u0a1c\u0a41","\u0a05","\u0a38","\u0a05","\u0a28","\u0a26"],x.s)
B.aet=w(["Son","Mso","Bil","Tha","Sin","Hla","Mgq"],x.s)
B.aev=w(["jan","feb","mar","apr","maj","jun","jul","aug","sep","okt","nov","dec"],x.s)
B.aex=w(["\u091c\u093e\u0928\u0947","\u092b\u0947\u092c\u094d\u0930\u0941","\u092e\u093e\u0930\u094d\u091a","\u090f\u092a\u094d\u0930\u093f","\u092e\u0947","\u091c\u0942\u0928","\u091c\u0941\u0932\u0948","\u0911\u0917","\u0938\u092a\u094d\u091f\u0947\u0902","\u0911\u0915\u094d\u091f\u094b","\u0928\u094b\u0935\u094d\u0939\u0947\u0902","\u0921\u093f\u0938\u0947\u0902"],x.s)
B.aey=w(["\u099c\u09be\u09a8\u09c1\u09af\u09bc\u09be\u09b0\u09bf","\u09ab\u09c7\u09ac\u09cd\u09b0\u09c1\u09af\u09bc\u09be\u09b0\u09bf","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf\u09b2","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2\u09be\u0987","\u0986\u0997\u09b8\u09cd\u099f","\u09b8\u09c7\u09aa\u09cd\u099f\u09c7\u09ae\u09cd\u09ac\u09b0","\u0985\u0995\u09cd\u099f\u09cb\u09ac\u09b0","\u09a8\u09ad\u09c7\u09ae\u09cd\u09ac\u09b0","\u09a1\u09bf\u09b8\u09c7\u09ae\u09cd\u09ac\u09b0"],x.s)
B.cFv=w(["\u0996\u09cd\u09f0\u09c0\u0983 \u09aa\u09c2\u0983","\u0996\u09cd\u09f0\u09c0\u0983"],x.s)
B.Gi=w(["\u05d9\u05d5\u05dd \u05d0\u05f3","\u05d9\u05d5\u05dd \u05d1\u05f3","\u05d9\u05d5\u05dd \u05d2\u05f3","\u05d9\u05d5\u05dd \u05d3\u05f3","\u05d9\u05d5\u05dd \u05d4\u05f3","\u05d9\u05d5\u05dd \u05d5\u05f3","\u05e9\u05d1\u05ea"],x.s)
B.cFz=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d.M.yy"],x.s)
B.aeA=w(["Jan.","Feb.","M\xe4rz","Apr.","Mai","Juni","Juli","Aug.","Sept.","Okt.","Nov.","Dez."],x.s)
B.aeB=w(["Sunntig","M\xe4\xe4ntig","Ziischtig","Mittwuch","Dunschtig","Friitig","Samschtig"],x.s)
B.cFE=w(["pred Kristusom","po Kristusu"],x.s)
B.cFK=w(["id","component"],x.s)
B.aeC=w(["ianuarie","februarie","martie","aprilie","mai","iunie","iulie","august","septembrie","octombrie","noiembrie","decembrie"],x.s)
B.Gj=w(["\u043d","\u043f","\u0432","\u0441","\u0447","\u043f","\u0441"],x.s)
B.cG9=w(["\u17a2\u17b6\u1791\u17b7\u178f\u17d2\u1799","\u1785\u17d0\u1793\u17d2\u1791","\u17a2\u1784\u17d2\u1782\u17b6\u179a","\u1796\u17bb\u1792","\u1796\u17d2\u179a\u17a0\u179f\u17d2\u1794\u178f\u17b7\u17cd","\u179f\u17bb\u1780\u17d2\u179a","\u179f\u17c5\u179a\u17cd"],x.s)
B.aeE=w(["yan","fev","mar","apr","may","iyn","iyl","avq","sen","okt","noy","dek"],x.s)
B.Gk=w(["\u0daf\u0dd4\u0dbb\u0dd4\u0dad\u0dd4","\u0db1\u0dc0\u0db8\u0dca","\u0db8\u0dd0\u0daf\u0dd2\u0db1\u0dca","\u0db6\u0d9a\u0dca","\u0dc0\u0dd9\u0dc3\u0d9a\u0dca","\u0db4\u0ddc\u0dc3\u0ddc\u0db1\u0dca","\u0d87\u0dc3\u0dc5","\u0db1\u0dd2\u0d9a\u0dd2\u0dab\u0dd2","\u0db6\u0dd2\u0db1\u0dbb","\u0dc0\u0db4\u0dca","\u0d89\u0dbd\u0dca","\u0d8b\u0db3\u0dd4\u0dc0\u0db4\u0dca"],x.s)
B.cGm=w(["H \u0ec2\u0ea1\u0e87 m \u0e99\u0eb2\u0e97\u0eb5 ss \u0ea7\u0eb4\u0e99\u0eb2\u0e97\u0eb5 zzzz","H \u0ec2\u0ea1\u0e87 m \u0e99\u0eb2\u0e97\u0eb5 ss \u0ea7\u0eb4\u0e99\u0eb2\u0e97\u0eb5 z","H:mm:ss","H:mm"],x.s)
B.aeF=w(["\u0b9e\u0bbe\u0baf\u0bbf.","\u0ba4\u0bbf\u0b99\u0bcd.","\u0b9a\u0bc6\u0bb5\u0bcd.","\u0baa\u0bc1\u0ba4.","\u0bb5\u0bbf\u0baf\u0bbe.","\u0bb5\u0bc6\u0bb3\u0bcd.","\u0b9a\u0ba9\u0bbf"],x.s)
B.cGr=w(["1r trimestre","2n trimestre","3r trimestre","4t trimestre"],x.s)
B.Gl=w(["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"],x.s)
B.cGs=w(["prvi kvartal","drugi kvartal","tre\u0107i kvartal","\u010detvrti kvartal"],x.s)
B.aeG=w(["saus.","vas.","kov.","bal.","geg.","bir\u017e.","liep.","rugp.","rugs.","spal.","lapkr.","gruod."],x.s)
B.aeH=w(["{1}, {0}","{1}, {0}","{1} {0}","{1} {0}"],x.s)
B.cGv=w(["I kwarta\u0142","II kwarta\u0142","III kwarta\u0142","IV kwarta\u0142"],x.s)
B.cGy=w(["\u0431\u0438\u0437\u0434\u0438\u043d \u0437\u0430\u043c\u0430\u043d\u0433\u0430 \u0447\u0435\u0439\u0438\u043d","\u0431\u0438\u0437\u0434\u0438\u043d \u0437\u0430\u043c\u0430\u043d"],x.s)
B.cGB=w(["\u09aa\u09c2\u09f0\u09cd\u09ac\u09be\u09b9\u09cd\u09a8","\u0985\u09aa\u09f0\u09be\u09b9\u09cd\u09a8"],x.s)
B.cGF=w(["\u043f\u0440\u0435\u0442\u043f\u043b.","\u043f\u043e\u043f\u043b."],x.s)
B.cGN=w(["\u0924\u093f1","\u0924\u093f2","\u0924\u093f3","\u0924\u093f4"],x.s)
B.cGR=w(["sije\u010danj","velja\u010da","o\u017eujak","travanj","svibanj","lipanj","srpanj","kolovoz","rujan","listopad","studeni","prosinac"],x.s)
B.cGU=w(["Sv\u0113tdiena","Pirmdiena","Otrdiena","Tre\u0161diena","Ceturtdiena","Piektdiena","Sestdiena"],x.s)
B.cH1=w(["s","l","m","k","m","c","l","s","w","p","l","g"],x.s)
B.aeI=w(["jan\xfaar","febr\xfaar","mars","apr\xedl","ma\xed","j\xfan\xed","j\xfal\xed","\xe1g\xfast","september","okt\xf3ber","n\xf3vember","desember"],x.s)
B.cH4=w(["\uae30\uc6d0\uc804","\uc11c\uae30"],x.s)
B.cH7=w(["y \u0569. MMMM d, EEEE","dd MMMM, y \u0569.","dd MMM, y \u0569.","dd.MM.yy"],x.s)
B.aeK=w(["\u0d12\u0d28\u0d4d\u0d28\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d30\u0d23\u0d4d\u0d1f\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d2e\u0d42\u0d28\u0d4d\u0d28\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02","\u0d28\u0d3e\u0d32\u0d3e\u0d02 \u0d2a\u0d3e\u0d26\u0d02"],x.s)
B.cHb=w(["1-\u0447\u0435\u0439\u0440\u0435\u043a","2-\u0447\u0435\u0439\u0440\u0435\u043a","3-\u0447\u0435\u0439\u0440\u0435\u043a","4-\u0447\u0435\u0439\u0440\u0435\u043a"],x.s)
B.aeN=w(["S","Ll","M","M","I","G","S"],x.s)
B.cHr=w(["Cyn Crist","Oed Crist"],x.s)
B.cHv=w(["gener","febrer","mar\xe7","abril","maig","juny","juliol","agost","setembre","octubre","novembre","desembre"],x.s)
B.cHx=w(["Explique o artigo de forma simples","Como esse artigo cai na OAB?","Me d\xea um exemplo pr\xe1tico do cotidiano","Quais as principais exce\xe7\xf5es dessa norma?"],x.s)
B.aeP=w(["A","A","T","A","A","Z","A"],x.s)
B.cHH=w(["\u092a\u0939\u0932\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u0926\u0942\u0938\u0930\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u0924\u0940\u0938\u0930\u0940 \u0924\u093f\u092e\u093e\u0939\u0940","\u091a\u094c\u0925\u0940 \u0924\u093f\u092e\u093e\u0939\u0940"],x.s)
B.Gm=w(["D","L","M","X","J","V","S"],x.s)
B.aeS=w(["EEEE, d \u05d1MMMM y","d \u05d1MMMM y","d \u05d1MMM y","d.M.y"],x.s)
B.aeT=w(["\u041d","\u041f","\u0412","\u0421","\u0427","\u041f","\u0421"],x.s)
B.cHW=w(["EEEE, d. MMMM y","d. MMMM y","d. MMM y","d.M.y"],x.s)
B.rF=w(["{1} {0}","{1} {0}","{1}, {0}","{1}, {0}"],x.s)
B.aZs=new C.F(1,0.48627450980392156,0.3607843137254902,1,D.p)
B.cI0=w([A2.M6,A2.a_g,B.aZs],x.O)
B.pI=w(["\u65e5","\u4e00","\u4e8c","\u4e09","\u56db","\u4e94","\u516d"],x.s)
B.aeX=w(["\u10d9\u10d5\u10d8","\u10dd\u10e0\u10e8","\u10e1\u10d0\u10db","\u10dd\u10d7\u10ee","\u10ee\u10e3\u10d7","\u10de\u10d0\u10e0","\u10e8\u10d0\u10d1"],x.s)
B.aeY=w(["\u0a9c\u0abe\u0aa8\u0acd\u0aaf\u0ac1","\u0aab\u0ac7\u0aac\u0acd\u0ab0\u0ac1","\u0aae\u0abe\u0ab0\u0acd\u0a9a","\u0a8f\u0aaa\u0acd\u0ab0\u0abf\u0ab2","\u0aae\u0ac7","\u0a9c\u0ac2\u0aa8","\u0a9c\u0ac1\u0ab2\u0abe\u0a88","\u0a91\u0a97\u0ab8\u0acd\u0a9f","\u0ab8\u0aaa\u0acd\u0a9f\u0ac7","\u0a91\u0a95\u0acd\u0a9f\u0acb","\u0aa8\u0ab5\u0ac7","\u0aa1\u0abf\u0ab8\u0ac7"],x.s)
B.aeZ=w(["ned.","pon.","tor.","sre.","\u010det.","pet.","sob."],x.s)
B.cIu=w(["s\xe1nz\xe1 m\xeds\xe1to ya yambo","s\xe1nz\xe1 m\xeds\xe1to ya m\xedbal\xe9","s\xe1nz\xe1 m\xeds\xe1to ya m\xeds\xe1to","s\xe1nz\xe1 m\xeds\xe1to ya m\xednei"],x.s)
B.af1=w(["jan.","feb.","mars","apr.","maj","juni","juli","aug.","sep.","okt.","nov.","dec."],x.s)
B.cID=w(["p\u0159. n. l.","n. l."],x.s)
B.af2=w(["niedz.","pon.","wt.","\u015br.","czw.","pt.","sob."],x.s)
B.cIJ=w(["d MMMM y, EEEE","d MMMM y","d MMM y","dd.MM.yy"],x.s)
B.cIL=w(["abans de Crist","despr\xe9s de Crist"],x.s)
B.af4=w(["janv.","febr.","marts","apr.","maijs","j\u016bn.","j\u016bl.","aug.","sept.","okt.","nov.","dec."],x.s)
B.iZ=w(["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sept","Oct","Nov","Dec"],x.s)
B.af7=w(["D\xe9 Domhnaigh","D\xe9 Luain","D\xe9 M\xe1irt","D\xe9 C\xe9adaoin","D\xe9ardaoin","D\xe9 hAoine","D\xe9 Sathairn"],x.s)
B.cIY=w(["1-\u0448\u044b \u043a\u0432.","2-\u0433\u0456 \u043a\u0432.","3-\u0446\u0456 \u043a\u0432.","4-\u0442\u044b \u043a\u0432."],x.s)
B.cIZ=w(["trimestrul I","trimestrul al II-lea","trimestrul al III-lea","trimestrul al IV-lea"],x.s)
B.Gp=w(["D","L","M","M","G","V","S"],x.s)
B.cJf=w(["\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","\u0406\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","\u0406\u0406\u0406 \u0442\u043e\u049b\u0441\u0430\u043d","IV \u0442\u043e\u049b\u0441\u0430\u043d"],x.s)
B.Gq=w(["\u1010\u1014\u1004\u103a\u1039\u1002\u1014\u103d\u1031","\u1010\u1014\u1004\u103a\u1039\u101c\u102c","\u1021\u1004\u103a\u1039\u1002\u102b","\u1017\u102f\u1012\u1039\u1013\u101f\u1030\u1038","\u1000\u103c\u102c\u101e\u1015\u1010\u1031\u1038","\u101e\u1031\u102c\u1000\u103c\u102c","\u1005\u1014\u1031"],x.s)
B.cJo=w(["1. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","2. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","3. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435","4. \u0442\u0440\u0438\u043c\u0435\u0441\u0435\u0447\u0438\u0435"],x.s)
B.af8=w(["N","P","\xda","S","\u010c","P","S"],x.s)
B.cJC=w(["1 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","2 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","3 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0","4 \u0dc0\u0db1 \u0d9a\u0dcf\u0dbb\u0dca\u0dad\u0dd4\u0dc0"],x.s)
B.cJH=w(["EEEE, d MMMM y\u202f'\u0433'.","d MMMM y\u202f'\u0433'.","d MMM y\u202f'\u0433'.","d.MM.yy"],x.s)
B.Gr=w(["\u0e21.\u0e04.","\u0e01.\u0e1e.","\u0e21\u0e35.\u0e04.","\u0e40\u0e21.\u0e22.","\u0e1e.\u0e04.","\u0e21\u0e34.\u0e22.","\u0e01.\u0e04.","\u0e2a.\u0e04.","\u0e01.\u0e22.","\u0e15.\u0e04.","\u0e1e.\u0e22.","\u0e18.\u0e04."],x.s)
B.cJZ=w(["\u041d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0425\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0413\u0443\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0414\u04e9\u0440\u04e9\u0432\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0422\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0417\u0443\u0440\u0433\u0430\u0430\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0414\u043e\u043b\u043e\u043e\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u041d\u0430\u0439\u043c\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0415\u0441\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0410\u0440\u0430\u0432\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440","\u0410\u0440\u0432\u0430\u043d \u043d\u044d\u0433\u0434\u04af\u0433\u044d\u044d\u0440 \u0441\u0430\u0440","\u0410\u0440\u0432\u0430\u043d \u0445\u043e\u0451\u0440\u0434\u0443\u0433\u0430\u0430\u0440 \u0441\u0430\u0440"],x.s)
B.afd=w(["n","p","t","s","\u010d","p","s"],x.s)
B.cKk=w(["\u0434\u043e \u043d\u0430\u0448\u043e\u0457 \u0435\u0440\u0438","\u043d\u0430\u0448\u043e\u0457 \u0435\u0440\u0438"],x.s)
B.cKl=w(["\u1018\u102e\u1005\u102e","\u1021\u1012\u1031\u102e"],x.s)
B.cKz=w(["\u0126d","Tn","Tl","Er","\u0126m","\u0120m","Sb"],x.s)
B.afe=w(["S","M","T","K","T","P","L"],x.s)
B.afg=w(["So.","Ma.","Di.","Wo.","Do.","Vr.","Sa."],x.s)
B.cKS=w(["\u10eb\u10d5\u10d4\u10da\u10d8 \u10ec\u10d4\u10da\u10d7\u10d0\u10e6\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8\u10d7","\u10d0\u10ee\u10d0\u10da\u10d8 \u10ec\u10d4\u10da\u10d7\u10d0\u10e6\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8\u10d7"],x.s)
B.afh=w(["\u0432\u043e\u0441\u043a\u0440\u0435\u0441\u0435\u043d\u044c\u0435","\u043f\u043e\u043d\u0435\u0434\u0435\u043b\u044c\u043d\u0438\u043a","\u0432\u0442\u043e\u0440\u043d\u0438\u043a","\u0441\u0440\u0435\u0434\u0430","\u0447\u0435\u0442\u0432\u0435\u0440\u0433","\u043f\u044f\u0442\u043d\u0438\u0446\u0430","\u0441\u0443\u0431\u0431\u043e\u0442\u0430"],x.s)
B.cL2=w(["sije\u010dnja","velja\u010de","o\u017eujka","travnja","svibnja","lipnja","srpnja","kolovoza","rujna","listopada","studenoga","prosinca"],x.s)
B.afi=w(["\u0ab0","\u0ab8\u0acb","\u0aae\u0a82","\u0aac\u0ac1","\u0a97\u0ac1","\u0ab6\u0ac1","\u0ab6"],x.s)
B.afj=w(["\u049a","\u0410","\u041d","\u0421","\u041c","\u041c","\u0428","\u0422","\u049a","\u049a","\u049a","\u0416"],x.s)
B.cL5=w(["p.m.\u0113.","m.\u0113."],x.s)
B.cL6=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","d/M/yy"],x.s)
B.cL7=w(["sunnuntaina","maanantaina","tiistaina","keskiviikkona","torstaina","perjantaina","lauantaina"],x.s)
B.cLc=w(["voor Christus","na Christus"],x.s)
B.afk=w(["Alah","Alats","Tal","Alar","Alak","Zom","Asab"],x.s)
B.cLd=w(["\u04af.\u04e9.","\u04af.\u0445."],x.s)
B.cLe=w([12,24,32,20,12],x.n)
B.afm=w(["H:mm:ss (zzzz)","H:mm:ss (z)","H:mm:ss","H:mm"],x.s)
B.afn=w(["SAN","ORK","OKB","OKS","OKN","OKT","OMK"],x.s)
B.afo=w(["\u0b30\u0b2c\u0b3f\u0b2c\u0b3e\u0b30","\u0b38\u0b4b\u0b2e\u0b2c\u0b3e\u0b30","\u0b2e\u0b19\u0b4d\u0b17\u0b33\u0b2c\u0b3e\u0b30","\u0b2c\u0b41\u0b27\u0b2c\u0b3e\u0b30","\u0b17\u0b41\u0b30\u0b41\u0b2c\u0b3e\u0b30","\u0b36\u0b41\u0b15\u0b4d\u0b30\u0b2c\u0b3e\u0b30","\u0b36\u0b28\u0b3f\u0b2c\u0b3e\u0b30"],x.s)
B.R_=w(["1er trimestre","2e trimestre","3e trimestre","4e trimestre"],x.s)
B.afp=w(["ne","po","ut","st","\u0161t","pi","so"],x.s)
B.Gs=w(["1. Quartal","2. Quartal","3. Quartal","4. Quartal"],x.s)
B.afq=w(["\u0458\u0430\u043d","\u0444\u0435\u0431","\u043c\u0430\u0440","\u0430\u043f\u0440","\u043c\u0430\u0458","\u0458\u0443\u043d","\u0458\u0443\u043b","\u0430\u0432\u0433","\u0441\u0435\u043f","\u043e\u043a\u0442","\u043d\u043e\u0432","\u0434\u0435\u0446"],x.s)
B.mE=w(["domingo","lunes","martes","mi\xe9rcoles","jueves","viernes","s\xe1bado"],x.s)
B.cM7=w(["\u0399\u03b1\u03bd\u03bf\u03c5\u03ac\u03c1\u03b9\u03bf\u03c2","\u03a6\u03b5\u03b2\u03c1\u03bf\u03c5\u03ac\u03c1\u03b9\u03bf\u03c2","\u039c\u03ac\u03c1\u03c4\u03b9\u03bf\u03c2","\u0391\u03c0\u03c1\u03af\u03bb\u03b9\u03bf\u03c2","\u039c\u03ac\u03b9\u03bf\u03c2","\u0399\u03bf\u03cd\u03bd\u03b9\u03bf\u03c2","\u0399\u03bf\u03cd\u03bb\u03b9\u03bf\u03c2","\u0391\u03cd\u03b3\u03bf\u03c5\u03c3\u03c4\u03bf\u03c2","\u03a3\u03b5\u03c0\u03c4\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2","\u039f\u03ba\u03c4\u03ce\u03b2\u03c1\u03b9\u03bf\u03c2","\u039d\u03bf\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2","\u0394\u03b5\u03ba\u03ad\u03bc\u03b2\u03c1\u03b9\u03bf\u03c2"],x.s)
B.cMc=w(["\u042f\u043d\u0432\u0430\u0440\u044c","\u0424\u0435\u0432\u0440\u0430\u043b\u044c","\u041c\u0430\u0440\u0442","\u0410\u043f\u0440\u0435\u043b\u044c","\u041c\u0430\u0439","\u0418\u044e\u043d\u044c","\u0418\u044e\u043b\u044c","\u0410\u0432\u0433\u0443\u0441\u0442","\u0421\u0435\u043d\u0442\u044f\u0431\u0440\u044c","\u041e\u043a\u0442\u044f\u0431\u0440\u044c","\u041d\u043e\u044f\u0431\u0440\u044c","\u0414\u0435\u043a\u0430\u0431\u0440\u044c"],x.s)
B.cMY=w(["Krisztus el\u0151tt","id\u0151sz\xe1m\xedt\xe1sunk szerint"],x.s)
B.vD=w(["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"],x.s)
B.cN5=w(["Roimh Chr\xedost","Anno Domini"],x.s)
B.Gt=w(["\u4e00\u6708","\u4e8c\u6708","\u4e09\u6708","\u56db\u6708","\u4e94\u6708","\u516d\u6708","\u4e03\u6708","\u516b\u6708","\u4e5d\u6708","\u5341\u6708","\u5341\u4e00\u6708","\u5341\u4e8c\u6708"],x.s)
B.afw=w(["EEEE, dd MMMM y","d MMMM y","d MMM y","dd/MM/yy"],x.s)
B.afx=w(["\u0c06","\u0c38\u0c4b","\u0c2e","\u0c2c\u0c41","\u0c17\u0c41","\u0c36\u0c41","\u0c36"],x.s)
B.afA=w(["\u043d","\u043f","\u0443","\u0441","\u0447","\u043f","\u0441"],x.s)
B.cNg=w(["\u0d9a\u0dca\u200d\u0dbb\u0dd2.\u0db4\u0dd6.","\u0d9a\u0dca\u200d\u0dbb\u0dd2.\u0dc0."],x.s)
B.cNk=w(["EEEE d MMMM y","d MMMM y","d MMM y","y/M/d"],x.s)
B.afB=w(["sij","velj","o\u017eu","tra","svi","lip","srp","kol","ruj","lis","stu","pro"],x.s)
B.cNn=w(["\u0908\u0938\u093e-\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u0935\u0940 \u0938\u0928"],x.s)
B.cNo=w(["y\u5e74M\u6708d\u65e5 EEEE","y\u5e74M\u6708d\u65e5","y\u5e74M\u6708d\u65e5","y/M/d"],x.s)
B.cNr=w(["\u063a.\u0645.","\u063a.\u0648."],x.s)
B.afE=w(["Jannar","Frar","Marzu","April","Mejju","\u0120unju","Lulju","Awwissu","Settembru","Ottubru","Novembru","Di\u010bembru"],x.s)
B.afF=w(["pdC","ddC"],x.s)
B.cNM=w(["janu\xe1ra","febru\xe1ra","marca","apr\xedla","m\xe1ja","j\xfana","j\xfala","augusta","septembra","okt\xf3bra","novembra","decembra"],x.s)
B.afH=w(["Jan","Fra","Mar","Apr","Mej","\u0120un","Lul","Aww","Set","Ott","Nov","Di\u010b"],x.s)
B.cNU=w(["f\xf6re Kristus","efter Kristus"],x.s)
B.cNW=w(["\u043d\u044f\u043c","\u0434\u0430\u0432\u0430\u0430","\u043c\u044f\u0433\u043c\u0430\u0440","\u043b\u0445\u0430\u0433\u0432\u0430","\u043f\u04af\u0440\u044d\u0432","\u0431\u0430\u0430\u0441\u0430\u043d","\u0431\u044f\u043c\u0431\u0430"],x.s)
B.afI=w(["S","K","R","S","N","T","M"],x.s)
B.cO6=w(["\u03c0\u03c1\u03bf \u03a7\u03c1\u03b9\u03c3\u03c4\u03bf\u03cd","\u03bc\u03b5\u03c4\u03ac \u03a7\u03c1\u03b9\u03c3\u03c4\u03cc\u03bd"],x.s)
B.afJ=w(["Sul","Lun","Meurzh","Merc\u02bcher","Yaou","Gwener","Sadorn"],x.s)
B.afK=w(["domingo","luns","martes","m\xe9rcores","xoves","venres","s\xe1bado"],x.s)
B.cOE=w(["1er trimestre","2.\xba trimestre","3er trimestre","4.\xba trimestre"],x.s)
B.afM=w(["\u0d1c\u0d28\u0d41\u0d35\u0d30\u0d3f","\u0d2b\u0d46\u0d2c\u0d4d\u0d30\u0d41\u0d35\u0d30\u0d3f","\u0d2e\u0d3e\u0d7c\u0d1a\u0d4d\u0d1a\u0d4d","\u0d0f\u0d2a\u0d4d\u0d30\u0d3f\u0d7d","\u0d2e\u0d47\u0d2f\u0d4d","\u0d1c\u0d42\u0d7a","\u0d1c\u0d42\u0d32\u0d48","\u0d13\u0d17\u0d38\u0d4d\u0d31\u0d4d\u0d31\u0d4d","\u0d38\u0d46\u0d2a\u0d4d\u0d31\u0d4d\u0d31\u0d02\u0d2c\u0d7c","\u0d12\u0d15\u0d4d\u200c\u0d1f\u0d4b\u0d2c\u0d7c","\u0d28\u0d35\u0d02\u0d2c\u0d7c","\u0d21\u0d3f\u0d38\u0d02\u0d2c\u0d7c"],x.s)
B.cOO=w(["sausio","vasario","kovo","baland\u017eio","gegu\u017e\u0117s","bir\u017eelio","liepos","rugpj\u016b\u010dio","rugs\u0117jo","spalio","lapkri\u010dio","gruod\u017eio"],x.s)
B.cOT=w(["miloddan avvalgi","milodiy"],x.s)
B.afO=w(["zanwuye","feburuye","marisi","awirili","m\u025b","zuw\u025bn","zuluye","uti","s\u025btanburu","\u0254kut\u0254buru","nowanburu","desanburu"],x.s)
B.cOW=w(["ledna","\xfanora","b\u0159ezna","dubna","kv\u011btna","\u010dervna","\u010dervence","srpna","z\xe1\u0159\xed","\u0159\xedjna","listopadu","prosince"],x.s)
B.Gv=w(["\u043d\u0434","\u043f\u043d","\u0432\u0442","\u0441\u0440","\u0447\u0442","\u043f\u0442","\u0441\u0431"],x.s)
B.afQ=w(["S","V","K","B","G","B","L","R","R","S","L","G"],x.s)
B.afR=w(["Januarie","Februarie","Maart","April","Mei","Junie","Julie","Augustus","September","Oktober","November","Desember"],x.s)
B.afS=w(["Alahady","Alatsinainy","Talata","Alarobia","Alakamisy","Zoma","Asabotsy"],x.s)
B.cPm=w(["\u099c\u09be\u09a8\u09c1","\u09ab\u09c7\u09ac","\u09ae\u09be\u09b0\u09cd\u099a","\u098f\u09aa\u09cd\u09b0\u09bf","\u09ae\u09c7","\u099c\u09c1\u09a8","\u099c\u09c1\u09b2","\u0986\u0997","\u09b8\u09c7\u09aa","\u0985\u0995\u09cd\u099f\u09cb","\u09a8\u09ad\u09c7","\u09a1\u09bf\u09b8\u09c7"],x.s)
B.cPs=w(["y MMMM d, EEEE","y MMMM d","y MMM d","y-MM-dd"],x.s)
B.afW=w(["led","\xfano","b\u0159e","dub","kv\u011b","\u010dvn","\u010dvc","srp","z\xe1\u0159","\u0159\xedj","lis","pro"],x.s)
B.R1=w(["antes de Cristo","depois de Cristo"],x.s)
B.afY=w(["domenie","lunis","martars","miercus","joibe","vinars","sabide"],x.s)
B.cPH=w(["trim. I","trim. II","trim. III","trim. IV"],x.s)
B.cPJ=w(["Yanvar","Fevral","Mart","Aprel","May","Iyun","Iyul","Avgust","Sentabr","Oktabr","Noyabr","Dekabr"],x.s)
B.kf=new A.vi("INVALID_FUNCTION_CALL",0,"invalidFunctionCall")
B.A1=new A.vi("EXECUTION_ERROR",1,"executionError")
B.dPd=new A.vi("UNKNOWN_FUNCTION",2,"unknownFunction")
B.atp=new A.vi("UNKNOWN_ERROR",3,"unknownError")
B.dPe=new A.vi("TIMEOUT",4,"timeout")
B.t8=new A.vi("CANCELLED",5,"cancelled")
B.ato=new A.vi("DISPOSED",6,"disposed")
B.dPb=new A.vi("DUPLICATE",7,"duplicate")
B.dPf=new A.vi("TOO_MANY_PENDING",8,"tooManyPending")
B.dPc=new A.vi("NO_LISTENER",9,"noListener")
B.cQg=w([B.kf,B.A1,B.dPd,B.atp,B.dPe,B.t8,B.ato,B.dPb,B.dPf,B.dPc],C.D("o<vi>"))
B.ag2=w(["Okwokubanza","Okwakabiri","Okwakashatu","Okwakana","Okwakataana","Okwamukaaga","Okwamushanju","Okwamunaana","Okwamwenda","Okwaikumi","Okwaikumi na kumwe","Okwaikumi na ibiri"],x.s)
B.ag3=w(["Ocak","\u015eubat","Mart","Nisan","May\u0131s","Haziran","Temmuz","A\u011fustos","Eyl\xfcl","Ekim","Kas\u0131m","Aral\u0131k"],x.s)
B.ag4=w(["\u0c1c\u0c28","\u0c2b\u0c3f\u0c2c\u0c4d\u0c30","\u0c2e\u0c3e\u0c30\u0c4d\u0c1a\u0c3f","\u0c0f\u0c2a\u0c4d\u0c30\u0c3f","\u0c2e\u0c47","\u0c1c\u0c42\u0c28\u0c4d","\u0c1c\u0c41\u0c32\u0c48","\u0c06\u0c17","\u0c38\u0c46\u0c2a\u0c4d\u0c1f\u0c46\u0c02","\u0c05\u0c15\u0c4d\u0c1f\u0c4b","\u0c28\u0c35\u0c02","\u0c21\u0c3f\u0c38\u0c46\u0c02"],x.s)
B.cQx=w(["kalo saba f\u0254l\u0254","kalo saba filanan","kalo saba sabanan","kalo saba naaninan"],x.s)
B.cRs=w(["\u043f\u0440\u0435\u0434\u0438 \u0425\u0440\u0438\u0441\u0442\u0430","\u0441\u043b\u0435\u0434 \u0425\u0440\u0438\u0441\u0442\u0430"],x.s)
B.ag9=w(["\u0441","\u043b","\u0441","\u043a","\u043c","\u0447","\u043b","\u0436","\u0432","\u043a","\u043b","\u0441"],x.s)
B.agb=w(["E","P","M","A","M","Hun","Hul","Ago","Set","Okt","Nob","Dis"],x.s)
B.cSz=w(["Kabla ya Kristo","Baada ya Kristo"],x.s)
B.cSB=w(["\u0db4\u0dd9.\u0dc0.","\u0db4.\u0dc0."],x.s)
B.agc=w(["\u0d89","\u0dc3","\u0d85","\u0db6","\u0db6\u0dca\u200d\u0dbb","\u0dc3\u0dd2","\u0dc3\u0dd9"],x.s)
B.cSG=w(["eram\u0131zdan \u0259vv\u0259l","yeni era"],x.s)
B.cSK=w(["\u13cc\u13be\u13b4","\u13d2\u13af\u13f1\u13a2"],x.s)
B.kW=w(["1st quarter","2nd quarter","3rd quarter","4th quarter"],x.s)
B.cSN=w(["\u0e01\u0e48\u0e2d\u0e19 \u0e04.\u0e28.","\u0e04.\u0e28."],x.s)
B.age=w(["L\u0101pule","Po\u02bbakahi","Po\u02bbalua","Po\u02bbakolu","Po\u02bbah\u0101","Po\u02bbalima","Po\u02bbaono"],x.s)
B.cSQ=w(["y\ub144 MMMM d\uc77c EEEE","y\ub144 MMMM d\uc77c","y. M. d.","yy. M. d."],x.s)
B.agf=w(["jan","shk","mar","pri","maj","qer","korr","gush","sht","tet","n\xebn","dhj"],x.s)
B.agi=w(["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"],x.s)
B.cSW=w(["cccc d. MMMM y","d. MMMM y","d.M.y","d.M.y"],x.s)
B.cT0=w(["\u09e7\u09ae\u0983 \u09a4\u09bf\u0983","\u09e8\u09af\u09bc\u0983 \u09a4\u09bf\u0983","\u09e9\u09af\u09bc\u0983 \u09a4\u09bf\u0983","\u09ea\u09f0\u09cd\u09a5\u0983 \u09a4\u09bf\u0983"],x.s)
B.agn=w(["S","M","B","T","S","H","M"],x.s)
B.cTi=w(["\u0c95\u0ccd\u0cb0\u0cbf\u0cb8\u0ccd\u0ca4 \u0caa\u0cc2\u0cb0\u0ccd\u0cb5","\u0c95\u0ccd\u0cb0\u0cbf\u0cb8\u0ccd\u0ca4 \u0cb6\u0c95"],x.s)
B.zt=w(["antes de Cristo","despu\xe9s de Cristo"],x.s)
B.Gx=w(["\uc77c","\uc6d4","\ud654","\uc218","\ubaa9","\uae08","\ud1a0"],x.s)
B.agp=w(["1-\u0439 \u043a\u0432.","2-\u0439 \u043a\u0432.","3-\u0439 \u043a\u0432.","4-\u0439 \u043a\u0432."],x.s)
B.ir=w(["1\u6708","2\u6708","3\u6708","4\u6708","5\u6708","6\u6708","7\u6708","8\u6708","9\u6708","10\u6708","11\u6708","12\u6708"],x.s)
B.cTP=w(["Kristo aurretik","Kristo ondoren"],x.s)
B.agq=w(["\u043d\u0435\u0434","\u043f\u043e\u043d","\u0443\u0442\u043e","\u0441\u0440\u0435","\u0447\u0435\u0442","\u043f\u0435\u0442","\u0441\u0443\u0431"],x.s)
B.ags=w(["\u0126ad","Tne","Tli","Erb","\u0126am","\u0120im","Sib"],x.s)
B.cTV=w(["d.","l.","m.","m.","x.","v.","s."],x.s)
B.cTW=w(["1. \u0161tvr\u0165rok","2. \u0161tvr\u0165rok","3. \u0161tvr\u0165rok","4. \u0161tvr\u0165rok"],x.s)
B.cU2=w(["1kv","2kv","3kv","4kv"],x.s)
B.cU7=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432\u0440.","\u043c\u0430\u0440.","\u0430\u043f\u0440.","\u043c\u0430\u044f","\u0438\u044e\u043d.","\u0438\u044e\u043b.","\u0430\u0432\u0433.","\u0441\u0435\u043d\u0442.","\u043e\u043a\u0442.","\u043d\u043e\u044f\u0431.","\u0434\u0435\u043a."],x.s)
B.cU9=w(["\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a401","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a402","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a403","\u0a24\u0a3f\u0a2e\u0a3e\u0a39\u0a404"],x.s)
B.agw=w(["janar","shkurt","mars","prill","maj","qershor","korrik","gusht","shtator","tetor","n\xebntor","dhjetor"],x.s)
B.Gz=w(["Min","Sen","Sel","Rab","Kam","Jum","Sab"],x.s)
B.agx=w(["\u091c\u093e\u0928\u0947\u0935\u093e\u0930\u0940","\u092b\u0947\u092c\u094d\u0930\u0941\u0935\u093e\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u090f\u092a\u094d\u0930\u093f\u0932","\u092e\u0947","\u091c\u0942\u0928","\u091c\u0941\u0932\u0948","\u0911\u0917\u0938\u094d\u091f","\u0938\u092a\u094d\u091f\u0947\u0902\u092c\u0930","\u0911\u0915\u094d\u091f\u094b\u092c\u0930","\u0928\u094b\u0935\u094d\u0939\u0947\u0902\u092c\u0930","\u0921\u093f\u0938\u0947\u0902\u092c\u0930"],x.s)
B.GA=w(["\u4e0a\u5348","\u4e0b\u5348"],x.s)
B.agy=w(["\u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u09a6\u09cd\u09ac\u09bf\u09a4\u09c0\u09af\u09bc \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u09a4\u09c3\u09a4\u09c0\u09af\u09bc \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995","\u099a\u09a4\u09c1\u09b0\u09cd\u09a5 \u09a4\u09cd\u09b0\u09c8\u09ae\u09be\u09b8\u09bf\u0995"],x.s)
B.cUM=w(["\u0908\u0938\u0935\u0940\u0938\u0928\u092a\u0942\u0930\u094d\u0935","\u0908\u0938\u0935\u0940\u0938\u0928"],x.s)
B.cUP=w(["\u03a41","\u03a42","\u03a43","\u03a44"],x.s)
B.cUW=w(["EEEE, d MMMM y\u202f'\u0440'.","d MMMM y\u202f'\u0440'.","d MMM y\u202f'\u0440'.","dd.MM.yy"],x.s)
B.agA=w(["yakshanba","dushanba","seshanba","chorshanba","payshanba","juma","shanba"],x.s)
B.GB=w(["H:mm:ss zzzz","H:mm:ss z","H:mm:ss","H:mm"],x.s)
B.cUY=w(["n","p","w","\u015b","c","p","s"],x.s)
B.GC=w(["1\xba trimestre","2\xba trimestre","3\xba trimestre","4\xba trimestre"],x.s)
B.agB=w(["A","I","S","R","K","J","S"],x.s)
B.agC=w(["vas\xe1rnap","h\xe9tf\u0151","kedd","szerda","cs\xfct\xf6rt\xf6k","p\xe9ntek","szombat"],x.s)
B.GD=w(["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"],x.s)
B.rL=w(["EEEE, MMMM d, y","MMMM d, y","MMM d, y","M/d/yy"],x.s)
B.cV0=w(["\u0633\u200c\u0645\u06f1","\u0633\u200c\u0645\u06f2","\u0633\u200c\u0645\u06f3","\u0633\u200c\u0645\u06f4"],x.s)
B.pJ=w(["\u064a\u0646\u0627\u064a\u0631","\u0641\u0628\u0631\u0627\u064a\u0631","\u0645\u0627\u0631\u0633","\u0623\u0628\u0631\u064a\u0644","\u0645\u0627\u064a\u0648","\u064a\u0648\u0646\u064a\u0648","\u064a\u0648\u0644\u064a\u0648","\u0623\u063a\u0633\u0637\u0633","\u0633\u0628\u062a\u0645\u0628\u0631","\u0623\u0643\u062a\u0648\u0628\u0631","\u0646\u0648\u0641\u0645\u0628\u0631","\u062f\u064a\u0633\u0645\u0628\u0631"],x.s)
B.cV7=w(["1\ubd84\uae30","2\ubd84\uae30","3\ubd84\uae30","4\ubd84\uae30"],x.s)
B.mG=w(["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],x.s)
B.cVf=w(["y MMMM d, EEEE","y MMMM d","y MMM d","d/M/yy"],x.s)
B.cVv=w(["\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 1","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 2","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 3","\u0ec4\u0e95\u0ea3\u0ea1\u0eb2\u0e94 4"],x.s)
B.agH=w(["\u0436\u0435\u043a.","\u0434\u04af\u0439.","\u0448\u0435\u0439\u0448.","\u0448\u0430\u0440\u0448.","\u0431\u0435\u0439\u0448.","\u0436\u0443\u043c\u0430","\u0438\u0448\u043c."],x.s)
B.cVC=w(["1.\xa0cet.","2.\xa0cet.","3.\xa0cet.","4.\xa0cet."],x.s)
B.agJ=w(["K","N","T","A","A","J","S"],x.s)
B.agK=w(["S.M.","TM"],x.s)
B.agL=w([B.a5O,B.a5L,B.a5P,B.PG,B.F1,B.a5M,B.a5N],x.jf)
B.cW4=w(["\u0434\u043e \u0420\u043e\u0436\u0434\u0435\u0441\u0442\u0432\u0430 \u0425\u0440\u0438\u0441\u0442\u043e\u0432\u0430","\u043e\u0442 \u0420\u043e\u0436\u0434\u0435\u0441\u0442\u0432\u0430 \u0425\u0440\u0438\u0441\u0442\u043e\u0432\u0430"],x.s)
B.agN=w(["\u0906","\u0938\u094b","\u092e","\u092c\u0941","\u092c\u093f","\u0936\u0941","\u0936"],x.s)
B.agO=w(["Sebelum Masehi","Masehi"],x.s)
B.GE=w(["\u091c\u0928\u0935\u0930\u0940","\u092b\u0947\u092c\u094d\u0930\u0941\u0905\u0930\u0940","\u092e\u093e\u0930\u094d\u091a","\u0905\u092a\u094d\u0930\u093f\u0932","\u092e\u0947","\u091c\u0941\u0928","\u091c\u0941\u0932\u093e\u0908","\u0905\u0917\u0938\u094d\u091f","\u0938\u0947\u092a\u094d\u091f\u0947\u092e\u094d\u092c\u0930","\u0905\u0915\u094d\u091f\u094b\u092c\u0930","\u0928\u094b\u092d\u0947\u092e\u094d\u092c\u0930","\u0921\u093f\u0938\u0947\u092e\u094d\u092c\u0930"],x.s)
B.cWH=w(["\u0441\u0442\u0443\u0434\u0437\u0435\u043d\u044f","\u043b\u044e\u0442\u0430\u0433\u0430","\u0441\u0430\u043a\u0430\u0432\u0456\u043a\u0430","\u043a\u0440\u0430\u0441\u0430\u0432\u0456\u043a\u0430","\u043c\u0430\u044f","\u0447\u044d\u0440\u0432\u0435\u043d\u044f","\u043b\u0456\u043f\u0435\u043d\u044f","\u0436\u043d\u0456\u045e\u043d\u044f","\u0432\u0435\u0440\u0430\u0441\u043d\u044f","\u043a\u0430\u0441\u0442\u0440\u044b\u0447\u043d\u0456\u043a\u0430","\u043b\u0456\u0441\u0442\u0430\u043f\u0430\u0434\u0430","\u0441\u043d\u0435\u0436\u043d\u044f"],x.s)
B.cWM=w(["e.\u0259.","y.e."],x.s)
B.GF=w(["P","E","T","K","N","R","L"],x.s)
B.agQ=w(["J\xe4nner","Februar","M\xe4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],x.s)
B.cWP=w(["yan","fev","mar","apr","may","iyn","iyl","avg","sen","okt","noy","dek"],x.s)
B.cWQ=w(["EEEE, d 'de' MMMM 'de' y","d 'de' MMMM 'de' y","dd/MM/y","dd/MM/yy"],x.s)
B.agR=w(["D","L","M","C","D","A","S"],x.s)
B.agS=w(["januar","februar","mart","april","maj","juni","juli","august","septembar","oktobar","novembar","decembar"],x.s)
B.agT=w(["y","f","m","a","m","y","y","a","s","\u0254","n","d"],x.s)
B.cWV=w(["1-ch","2-ch","3-ch","4-ch"],x.s)
B.cWW=w(["\u044f\u043d\u0432.","\u0444\u0435\u0432\u0440.","\u043c\u0430\u0440\u0442","\u0430\u043f\u0440.","\u043c\u0430\u0439","\u0438\u044e\u043d\u044c","\u0438\u044e\u043b\u044c","\u0430\u0432\u0433.","\u0441\u0435\u043d\u0442.","\u043e\u043a\u0442.","\u043d\u043e\u044f\u0431.","\u0434\u0435\u043a."],x.s)
B.GG=w(["Enero","Pebrero","Marso","Abril","Mayo","Hunyo","Hulyo","Agosto","Setyembre","Oktubre","Nobyembre","Disyembre"],x.s)
B.jJ=w(["Before Christ","Anno Domini"],x.s)
B.cXd=w(["B.","B.E.","\xc7.A.","\xc7.","C.A.","C.","\u015e."],x.s)
B.agV=w(["\u10d9\u10d5\u10d8\u10e0\u10d0","\u10dd\u10e0\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10e1\u10d0\u10db\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10dd\u10d7\u10ee\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10ee\u10e3\u10d7\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8","\u10de\u10d0\u10e0\u10d0\u10e1\u10d9\u10d4\u10d5\u10d8","\u10e8\u10d0\u10d1\u10d0\u10d7\u10d8"],x.s)
B.agX=w(["I","A","A","A","O","O","L"],x.s)
B.cXR=w(["ennen Kristuksen syntym\xe4\xe4","j\xe4lkeen Kristuksen syntym\xe4n"],x.s)
B.cXZ=w(["1. fj\xf3r\xf0ungur","2. fj\xf3r\xf0ungur","3. fj\xf3r\xf0ungur","4. fj\xf3r\xf0ungur"],x.s)
B.cY_=w(["\u044f\u043d\u0432\u0430\u0440\u044f","\u0444\u0435\u0432\u0440\u0430\u043b\u044f","\u043c\u0430\u0440\u0442\u0430","\u0430\u043f\u0440\u0435\u043b\u044f","\u043c\u0430\u044f","\u0438\u044e\u043d\u044f","\u0438\u044e\u043b\u044f","\u0430\u0432\u0433\u0443\u0441\u0442\u0430","\u0441\u0435\u043d\u0442\u044f\u0431\u0440\u044f","\u043e\u043a\u0442\u044f\u0431\u0440\u044f","\u043d\u043e\u044f\u0431\u0440\u044f","\u0434\u0435\u043a\u0430\u0431\u0440\u044f"],x.s)
B.agZ=w(["jan","feb","mar","apr","m\xe1j","j\xfan","j\xfal","aug","sep","okt","nov","dec"],x.s)
B.ah_=w(["s\xf6ndag","m\xe5ndag","tisdag","onsdag","torsdag","fredag","l\xf6rdag"],x.s)
B.cY0=w(["ah:mm:ss [zzzz]","ah:mm:ss [z]","ah:mm:ss","ah:mm"],x.s)
B.cY3=w(["Qu\xfd 1","Qu\xfd 2","Qu\xfd 3","Qu\xfd 4"],x.s)
B.cY7=w(["Prvi kvartal","Drugi kvartal","Tre\u0107i kvartal","\u010cetvrti kvartal"],x.s)
B.cYa=w(["\u041d\u044f\u043c","\u0414\u0430\u0432\u0430\u0430","\u041c\u044f\u0433\u043c\u0430\u0440","\u041b\u0445\u0430\u0433\u0432\u0430","\u041f\u04af\u0440\u044d\u0432","\u0411\u0430\u0430\u0441\u0430\u043d","\u0411\u044f\u043c\u0431\u0430"],x.s)
B.ah1=w(["\u0399","\u03a6","\u039c","\u0391","\u039c","\u0399","\u0399","\u0391","\u03a3","\u039f","\u039d","\u0394"],x.s)
B.zw=w(["EEEE, d MMMM y","d MMMM y","d MMM y","d/M/yy"],x.s)
B.ah3=w(["Th\xe1ng 1","Th\xe1ng 2","Th\xe1ng 3","Th\xe1ng 4","Th\xe1ng 5","Th\xe1ng 6","Th\xe1ng 7","Th\xe1ng 8","Th\xe1ng 9","Th\xe1ng 10","Th\xe1ng 11","Th\xe1ng 12"],x.s)
B.ah4=w(["E","F","M","A","B","M","I","L","M","D","S","N"],x.s)
B.cYo=w(["\u0bae\u0bc1\u0ba4\u0bb2\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0b87\u0bb0\u0ba3\u0bcd\u0b9f\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0bae\u0bc2\u0ba9\u0bcd\u0bb1\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1","\u0ba8\u0bbe\u0ba9\u0bcd\u0b95\u0bbe\u0bae\u0bcd \u0b95\u0bbe\u0bb2\u0bbe\u0ba3\u0bcd\u0b9f\u0bc1"],x.s)
B.cYq=w(["\u0d1e\u0d3e\u0d2f\u0d31\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d24\u0d3f\u0d19\u0d4d\u0d15\u0d33\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d1a\u0d4a\u0d35\u0d4d\u0d35\u0d3e\u0d34\u0d4d\u0d1a","\u0d2c\u0d41\u0d27\u0d28\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d4d\u0d2f\u0d3e\u0d34\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d35\u0d46\u0d33\u0d4d\u0d33\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a","\u0d36\u0d28\u0d3f\u0d2f\u0d3e\u0d34\u0d4d\u200c\u0d1a"],x.s)
B.ah5=w(["\u1798","\u1780","\u1798","\u1798","\u17a7","\u1798","\u1780","\u179f","\u1780","\u178f","\u179c","\u1792"],x.s)
B.ah6=w(["jaan","veebr","m\xe4rts","apr","mai","juuni","juuli","aug","sept","okt","nov","dets"],x.s)
B.cYA=w(["\u043f\u0440\u0435 \u043d\u043e\u0432\u0435 \u0435\u0440\u0435","\u043d\u043e\u0432\u0435 \u0435\u0440\u0435"],x.s)
B.cYB=w(["\u043f\u0440. \u043d. \u0435.","\u043d. \u0435."],x.s)
B.ah8=w(["Domh","Luan","M\xe1irt","C\xe9ad","D\xe9ar","Aoine","Sath"],x.s)
B.cYV=w(["\u09aa\u09cd\u09f0\u09a5\u09ae \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u09a6\u09cd\u09ac\u09bf\u09a4\u09c0\u09af\u09bc \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u09a4\u09c3\u09a4\u09c0\u09af\u09bc \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9","\u099a\u09a4\u09c1\u09f0\u09cd\u09a5 \u09a4\u09bf\u09a8\u09bf\u09ae\u09be\u09b9"],x.s)
B.ahd=w(["sk","pr","an","tr","kt","pn","\u0161t"],x.s)
B.ahe=w(["januar","februar","marec","april","maj","junij","julij","avgust","september","oktober","november","december"],x.s)
B.ahg=w(["\u13c6\u13cd\u13ac","\u13c9\u13c5\u13af","\u13d4\u13b5\u13c1","\u13e6\u13a2\u13c1","\u13c5\u13a9\u13c1","\u13e7\u13be\u13a9","\u13c8\u13d5\u13be"],x.s)
B.cZ5=w(["\u092a\u0942\u0930\u094d\u0935\u093e\u0939\u094d\u0928","\u0905\u092a\u0930\u093e\u0939\u094d\u0928"],x.s)
B.ahh=w(["jan.","feb.","mar.","apr.","ma\xed","j\xfan.","j\xfal.","\xe1g\xfa.","sep.","okt.","n\xf3v.","des."],x.s)
B.dfG={cf88:0,cp:1,cc:2,clt:3,cpc:4,cpp:5,cdc:6,ctn:7,eca:8,eoab:9}
B.cQY=w(["1\xba","5\xba","6\xba","37","60","133","144"],x.s)
B.cfO=w(["1\xba","14","20","23","25","121","155","157","171"],x.s)
B.cgg=w(["1\xba","186","421","927","1228","1511"],x.s)
B.cp2=w(["2\xba","3\xba","7\xba","442","468","477","482"],x.s)
B.c65=w(["1\xba","485","489","994","1015"],x.s)
B.cqz=w(["5\xba","158","310","312","386"],x.s)
B.cVM=w(["2\xba","3\xba","6\xba","12","14","18","26","39"],x.s)
B.cmX=w(["3\xba","97","106","142","150"],x.s)
B.cUo=w(["1\xba","4\xba","18","103","112"],x.s)
B.cA0=w(["1\xba","7\xba","22","34"],x.s)
B.d0E=new C.a5(B.dfG,[B.cQY,B.cfO,B.cgg,B.cp2,B.c65,B.cqz,B.cVM,B.cmX,B.cUo,B.cA0],C.D("a5<c,L<c>>"))
B.dfa={"v0.9":0,"v0.9.1":1}
B.au6=new C.c0(B.dfa,2,x.M)
B.dh1={"1.0":0}
B.aud=new C.c0(B.dh1,1,x.M)
B.d0H=new C.dB([B.tE,B.au6,B.Ke,B.au6,B.bS,B.aud],C.D("dB<km,cu<c>>"))
B.df0={"0.8":0,"0.9":1,"0.9.1":2,"1.0":3}
B.dh4={"0.8":0}
B.dR3=new C.c0(B.dh4,1,x.M)
B.dfR={"0.9":0,"0.9.1":1}
B.dRE=new C.c0(B.dfR,2,x.M)
B.dgG={"0.9.1":0,"0.9":1}
B.dRk=new C.c0(B.dgG,2,x.M)
B.d0P=new C.a5(B.df0,[B.dR3,B.dRE,B.dRk,B.aud],C.D("a5<c,cu<c>>"))
B.dhe={accessibility:0,metadata:1,checks:2}
B.o3={$ref:0}
B.d2B=new C.a5(B.o3,[y.w],x.J)
B.des={type:0,properties:1,additionalProperties:2}
B.ank={extensions:0}
B.amy=new C.a5(D.zO,["object"],x.m)
B.d6x=new C.a5(B.ank,[B.amy],x.g8)
B.d0O=new C.a5(B.des,["object",B.d6x,!1],x.J)
B.dhn={type:0,items:1}
B.d2A=new C.a5(B.o3,["common_types.json#/$defs/CheckRule"],x.m)
B.d83=new C.a5(B.dhn,["array",B.d2A],x.J)
B.amj=new C.a5(B.dhe,[B.d2B,B.d0O,B.d83],C.D("a5<c,U<c,S?>>"))
B.dez={"~":0,"#":1,"[":2,"]":3,">":4,"@":5}
B.d1v=new C.a5(B.dez,["~0","~1","~2","~3","~4","~5"],x.m)
B.hJ={type:0,properties:1,required:2}
B.deO={component:0,url:1,description:2,weight:3}
B.hh={const:0}
B.d2X=new C.a5(B.hh,["AudioPlayer"],x.J)
B.He={$ref:0,description:1,"x-a2ui-url-context":2}
B.d8L=new C.a5(B.He,["common_types.json#/$defs/DynamicString","The URL of the audio to be played.","media"],x.J)
B.zN={description:0,$ref:1}
B.d7A=new C.a5(B.zN,["A description of the audio, such as a title or summary.","common_types.json#/$defs/DynamicString"],x.J)
B.dfo={type:0,description:1,catalogDefRef:2}
B.hG=new C.a5(B.dfo,["number",y.v,"#/$defs/Weight"],x.J)
B.d20=new C.a5(B.deO,[B.d2X,B.d8L,B.d7A,B.hG],x.J)
B.Qu=w(["component","url"],x.c)
B.d1A=new C.a5(B.hJ,["object",B.d20,B.Qu],x.J)
B.dfT={component:0,url:1,description:2,fit:3,variant:4,weight:5}
B.d31=new C.a5(B.hh,["Image"],x.J)
B.d8K=new C.a5(B.He,["common_types.json#/$defs/DynamicString","The URL of the image to display.","media"],x.J)
B.dm={$ref:0,description:1}
B.d76=new C.a5(B.dm,["common_types.json#/$defs/DynamicString","Accessibility text for the image."],x.J)
B.jN={type:0,description:1,enum:2,default:3}
B.c7l=w(["contain","cover","fill","none","scaleDown"],x.c)
B.d3u=new C.a5(B.jN,["string","Specifies how the image should be resized to fit its container. This corresponds to the CSS 'object-fit' property.",B.c7l,"fill"],x.J)
B.cXL=w(["icon","avatar","smallFeature","mediumFeature","largeFeature","header"],x.c)
B.d3r=new C.a5(B.jN,["string","A hint for the image size and style.",B.cXL,"mediumFeature"],x.J)
B.d4T=new C.a5(B.dfT,[B.d31,B.d8K,B.d76,B.d3u,B.d3r,B.hG],x.J)
B.d1E=new C.a5(B.hJ,["object",B.d4T,B.Qu],x.J)
B.dgr={component:0,name:1,weight:2}
B.d3_=new C.a5(B.hh,["Icon"],x.J)
B.S_={description:0,oneOf:1}
B.dhl={type:0,enum:1}
B.cPc=w(["accountCircle","add","arrowBack","arrowForward","attachFile","calendarToday","call","camera","check","close","delete","download","edit","event","error","fastForward","favorite","favoriteOff","folder","help","home","info","locationOn","lock","lockOpen","mail","menu","moreVert","moreHoriz","notificationsOff","notifications","pause","payment","person","phone","photo","play","print","refresh","rewind","search","send","settings","share","shoppingCart","skipNext","skipPrevious","star","starHalf","starOff","stop","upload","visibility","visibilityOff","volumeDown","volumeMute","volumeOff","volumeUp","warning"],x.c)
B.d0t=new C.a5(B.dhl,["string",B.cPc],x.J)
B.RZ={type:0,properties:1,required:2,additionalProperties:3}
B.dhb={svgPath:0}
B.GX=new C.a5(B.o3,["common_types.json#/$defs/DynamicString"],x.J)
B.d8T=new C.a5(B.dhb,[B.GX],x.J)
B.cSd=w(["svgPath"],x.c)
B.d1r=new C.a5(B.RZ,["object",B.d8T,B.cSd,!1],x.J)
B.Rp=new C.a5(B.o3,["common_types.json#/$defs/DataBinding"],x.J)
B.chS=w([B.d0t,B.d1r,B.Rp],x.c)
B.d0L=new C.a5(B.S_,["The name of the icon to display.",B.chS],x.J)
B.d37=new C.a5(B.dgr,[B.d3_,B.d0L,B.hG],x.J)
B.cxR=w(["component","name"],x.c)
B.d1F=new C.a5(B.hJ,["object",B.d37,B.cxR],x.J)
B.dg5={component:0,tabs:1,weight:2}
B.d2V=new C.a5(B.hh,["Tabs"],x.J)
B.de8={type:0,description:1,minItems:2,items:3}
B.dhi={title:0,child:1}
B.d7B=new C.a5(B.zN,["The tab title.","common_types.json#/$defs/DynamicString"],x.J)
B.d7d=new C.a5(B.dm,["common_types.json#/$defs/Child","The ID of the child component."],x.J)
B.d8C=new C.a5(B.dhi,[B.d7B,B.d7d],x.J)
B.cTg=w(["title","child"],x.c)
B.d1s=new C.a5(B.RZ,["object",B.d8C,B.cTg,!1],x.J)
B.d2s=new C.a5(B.de8,["array","An array of objects, where each object defines a tab with a title and a child component.",1,B.d1s],x.J)
B.d39=new C.a5(B.dg5,[B.d2V,B.d2s,B.hG],x.J)
B.cxT=w(["component","tabs"],x.c)
B.d1G=new C.a5(B.hJ,["object",B.d39,B.cxT],x.J)
B.dhy={component:0,children:1,direction:2,align:3,weight:4}
B.d2P=new C.a5(B.hh,["List"],x.J)
B.d7C=new C.a5(B.zN,["Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list.","common_types.json#/$defs/ChildList"],x.J)
B.cVh=w(["vertical","horizontal"],x.c)
B.d3t=new C.a5(B.jN,["string","The direction in which the list items are laid out.",B.cVh,"vertical"],x.J)
B.ag7=w(["start","center","end","stretch"],x.c)
B.d3m=new C.a5(B.jN,["string","Defines the alignment of children along the cross axis.",B.ag7,"stretch"],x.J)
B.d1m=new C.a5(B.dhy,[B.d2P,B.d7C,B.d3t,B.d3m,B.hG],x.J)
B.Qt=w(["component","children"],x.c)
B.d1H=new C.a5(B.hJ,["object",B.d1m,B.Qt],x.J)
B.dhB={component:0,text:1,variant:2,weight:3}
B.d2T=new C.a5(B.hh,["Text"],x.J)
B.d7c=new C.a5(B.dm,["common_types.json#/$defs/DynamicString","The text content to display. While simple Markdown formatting is supported (i.e. without HTML, images, or links), utilizing dedicated UI components is generally preferred for a richer and more structured presentation."],x.J)
B.cx0=w(["caption","body"],x.c)
B.d3p=new C.a5(B.jN,["string","A hint for the base text style.",B.cx0,"body"],x.J)
B.d2G=new C.a5(B.dhB,[B.d2T,B.d7c,B.d3p,B.hG],x.J)
B.cxU=w(["component","text"],x.c)
B.d1I=new C.a5(B.hJ,["object",B.d2G,B.cxU],x.J)
B.dhu={valid:0}
B.d6F=new C.a5(D.zO,["boolean"],x.m)
B.d7U=new C.a5(B.dhu,[B.d6F],x.g8)
B.cV2=w(["valid"],x.s)
B.d1J=new C.a5(B.hJ,["object",B.d7U,B.cV2],x.J)
B.df8={"@call":0,args:1}
B.dho={type:0,not:1}
B.d2Y=new C.a5(B.hh,["@index"],x.m)
B.d4t=new C.a5(B.dho,["string",B.d2Y],C.D("a5<c,S>"))
B.d4S=new C.a5(B.df8,[B.d4t,B.amy],C.D("a5<c,U<c,S>>"))
B.cuS=w(["@call"],x.s)
B.d1K=new C.a5(B.hJ,["object",B.d4S,B.cuS],x.J)
B.dgC={component:0,trigger:1,content:2,weight:3}
B.d2Z=new C.a5(B.hh,["Modal"],x.J)
B.d6Z=new C.a5(B.dm,["common_types.json#/$defs/Child","The ID of the component that opens the modal when interacted with (e.g., a button)."],x.J)
B.d75=new C.a5(B.dm,["common_types.json#/$defs/Child","The ID of the component to be displayed inside the modal."],x.J)
B.d8W=new C.a5(B.dgC,[B.d2Z,B.d6Z,B.d75,B.hG],x.J)
B.cxV=w(["component","trigger","content"],x.c)
B.d1L=new C.a5(B.hJ,["object",B.d8W,B.cxV],x.J)
B.dhO={component:0,url:1,posterUrl:2,weight:3}
B.d32=new C.a5(B.hh,["Video"],x.J)
B.d8I=new C.a5(B.He,["common_types.json#/$defs/DynamicString","The URL of the video to display.","media"],x.J)
B.d8J=new C.a5(B.He,["common_types.json#/$defs/DynamicString","The URL of the poster image to display before the video plays.","media"],x.J)
B.d1S=new C.a5(B.dhO,[B.d32,B.d8I,B.d8J,B.hG],x.J)
B.d1O=new C.a5(B.hJ,["object",B.d1S,B.Qu],x.J)
B.dev={component:0,axis:1,weight:2}
B.d2M=new C.a5(B.hh,["Divider"],x.J)
B.cF0=w(["horizontal","vertical"],x.c)
B.d3n=new C.a5(B.jN,["string","The orientation of the divider.",B.cF0,"horizontal"],x.J)
B.d50=new C.a5(B.dev,[B.d2M,B.d3n,B.hG],x.J)
B.cxO=w(["component"],x.c)
B.d1Q=new C.a5(B.hJ,["object",B.d50,B.cxO],x.J)
B.dej={component:0,child:1,weight:2}
B.d2R=new C.a5(B.hh,["Card"],x.J)
B.d71=new C.a5(B.dm,["common_types.json#/$defs/Child","The ID of the single child component to be rendered inside the card. To display multiple elements, you MUST wrap them in a layout component (like Column or Row) and pass that container's ID here. Do NOT pass multiple IDs or a non-existent ID."],x.J)
B.d6C=new C.a5(B.dej,[B.d2R,B.d71,B.hG],x.J)
B.cxP=w(["component","child"],x.c)
B.d1R=new C.a5(B.hJ,["object",B.d6C,B.cxP],x.J)
B.deC={"https://json-schema.org/draft/2020-12/vocab/core":0,"https://json-schema.org/draft/2020-12/vocab/applicator":1,"https://json-schema.org/draft/2020-12/vocab/unevaluated":2,[y.H]:3,"https://json-schema.org/draft/2020-12/vocab/meta-data":4,"https://json-schema.org/draft/2020-12/vocab/format-annotation":5,"https://json-schema.org/draft/2020-12/vocab/content":6}
B.amr=new C.a5(B.deC,[!0,!0,!0,!0,!0,!0,!0],x.jk)
B.zP={type:0,allOf:1}
B.vI=new C.a5(B.o3,["common_types.json#/$defs/Checkable"],x.J)
B.deJ={component:0,value:1,enableDate:2,enableTime:3,min:4,max:5,label:6,weight:7}
B.d2N=new C.a5(B.hh,["DateTimeInput"],x.J)
B.d7a=new C.a5(B.dm,["common_types.json#/$defs/DynamicString","The selected date and/or time value in ISO 8601 format. If not yet set, initialize with an empty string."],x.J)
B.Hd={type:0,description:1,default:2}
B.d0o=new C.a5(B.Hd,["boolean","If true, allows the user to select a date.",!1],x.J)
B.d0q=new C.a5(B.Hd,["boolean","If true, allows the user to select a time.",!1],x.J)
B.anj={allOf:0,description:1}
B.dgl={if:0,then:1}
B.Rt=new C.a5(D.zO,["string"],x.J)
B.dgR={oneOf:0}
B.S0={format:0}
B.d0X=new C.a5(B.S0,["date"],x.J)
B.d0Y=new C.a5(B.S0,["time"],x.J)
B.d0W=new C.a5(B.S0,["date-time"],x.J)
B.chK=w([B.d0X,B.d0Y,B.d0W],x.c)
B.d1T=new C.a5(B.dgR,[B.chK],x.J)
B.d1j=new C.a5(B.dgl,[B.Rt,B.d1T],x.J)
B.a9V=w([B.GX,B.d1j],x.c)
B.d7I=new C.a5(B.anj,[B.a9V,"The minimum allowed date/time in ISO 8601 format."],x.J)
B.d7H=new C.a5(B.anj,[B.a9V,"The maximum allowed date/time in ISO 8601 format."],x.J)
B.amH=new C.a5(B.dm,["common_types.json#/$defs/DynamicString","The text label for the input field."],x.J)
B.d8w=new C.a5(B.deJ,[B.d2N,B.d7a,B.d0o,B.d0q,B.d7I,B.d7H,B.amH,B.hG],x.J)
B.cxW=w(["component","value"],x.c)
B.d1C=new C.a5(B.hJ,["object",B.d8w,B.cxW],x.J)
B.ckQ=w([B.vI,B.d1C],x.c)
B.d53=new C.a5(B.zP,["object",B.ckQ],x.J)
B.deB={component:0,label:1,min:2,max:3,value:4,steps:5,weight:6}
B.d2L=new C.a5(B.hh,["Slider"],x.J)
B.d7h=new C.a5(B.dm,["common_types.json#/$defs/DynamicString","The label for the slider."],x.J)
B.d0n=new C.a5(B.Hd,["number","The minimum value of the slider.",0],x.J)
B.vQ={type:0,description:1}
B.d3f=new C.a5(B.vQ,["number","The maximum value of the slider."],x.J)
B.d7e=new C.a5(B.dm,["common_types.json#/$defs/DynamicNumber","The current value of the slider."],x.J)
B.RY={type:0,minimum:1,description:2}
B.d5_=new C.a5(B.RY,["integer",1,"The number of discrete divisions in the slider range. If specified, the slider will snap to discrete values."],x.J)
B.d8M=new C.a5(B.deB,[B.d2L,B.d7h,B.d0n,B.d3f,B.d7e,B.d5_,B.hG],x.J)
B.cxX=w(["component","value","max"],x.c)
B.d1M=new C.a5(B.hJ,["object",B.d8M,B.cxX],x.J)
B.ckS=w([B.vI,B.d1M],x.c)
B.d54=new C.a5(B.zP,["object",B.ckS],x.J)
B.deR={component:0,child:1,variant:2,action:3,weight:4}
B.d2Q=new C.a5(B.hh,["Button"],x.J)
B.d7b=new C.a5(B.dm,["common_types.json#/$defs/Child","The ID of the child component. Use a 'Text' component for a labeled button. Only use an 'Icon' if the requirements explicitly ask for an icon-only button."],x.J)
B.cz8=w(["default","primary","borderless"],x.c)
B.d3o=new C.a5(B.jN,["string","A hint for the button style. If omitted, a default button style is used. 'primary' indicates this is the main call-to-action button. 'borderless' means the button has no visual border or background, making its child content appear like a clickable link.",B.cz8,"default"],x.J)
B.d2C=new C.a5(B.o3,["common_types.json#/$defs/Action"],x.J)
B.d2t=new C.a5(B.deR,[B.d2Q,B.d7b,B.d3o,B.d2C,B.hG],x.J)
B.cxQ=w(["component","child","action"],x.c)
B.d1B=new C.a5(B.hJ,["object",B.d2t,B.cxQ],x.J)
B.ckP=w([B.vI,B.d1B],x.c)
B.d55=new C.a5(B.zP,["object",B.ckP],x.J)
B.dfl={component:0,label:1,value:2,weight:3}
B.d2W=new C.a5(B.hh,["CheckBox"],x.J)
B.d7f=new C.a5(B.dm,["common_types.json#/$defs/DynamicString","The text to display next to the checkbox."],x.J)
B.d77=new C.a5(B.dm,["common_types.json#/$defs/DynamicBoolean","The current state of the checkbox (true for checked, false for unchecked)."],x.J)
B.d1o=new C.a5(B.dfl,[B.d2W,B.d7f,B.d77,B.hG],x.J)
B.acQ=w(["component","label","value"],x.c)
B.d1D=new C.a5(B.hJ,["object",B.d1o,B.acQ],x.J)
B.ckR=w([B.vI,B.d1D],x.c)
B.d56=new C.a5(B.zP,["object",B.ckR],x.J)
B.dhk={component:0,label:1,value:2,placeholder:3,variant:4,weight:5}
B.d2S=new C.a5(B.hh,["TextField"],x.J)
B.d7g=new C.a5(B.dm,["common_types.json#/$defs/DynamicString","The value of the text field."],x.J)
B.d7o=new C.a5(B.dm,["common_types.json#/$defs/DynamicString","The placeholder text for the input field."],x.J)
B.cJ2=w(["longText","number","shortText","obscured"],x.c)
B.d3j=new C.a5(B.jN,["string","The type of input field to display.",B.cJ2,"shortText"],x.J)
B.d6s=new C.a5(B.dhk,[B.d2S,B.amH,B.d7g,B.d7o,B.d3j,B.hG],x.J)
B.d1N=new C.a5(B.hJ,["object",B.d6s,B.acQ],x.J)
B.ckT=w([B.vI,B.d1N],x.c)
B.d57=new C.a5(B.zP,["object",B.ckT],x.J)
B.ann={type:0,properties:1,required:2,anyOf:3,unevaluatedProperties:4}
B.anl={value:0,min:1,max:2}
B.d6D=new C.a5(D.zO,["array"],x.J)
B.aml=new C.a5(B.o3,["common_types.json#/$defs/FunctionCall"],x.J)
B.cex=w([B.Rt,B.d6D,B.Rp,B.aml],x.c)
B.d0J=new C.a5(B.S_,["The string or array whose length to check.",B.cex],x.J)
B.d4Y=new C.a5(B.RY,["integer",0,"The minimum allowed length."],x.J)
B.d4Z=new C.a5(B.RY,["integer",0,"The maximum allowed length."],x.J)
B.d7S=new C.a5(B.anl,[B.d0J,B.d4Y,B.d4Z],x.J)
B.vE=w(["value"],x.c)
B.anm={required:0}
B.cK5=w(["min"],x.c)
B.d7L=new C.a5(B.anm,[B.cK5],x.J)
B.cJG=w(["max"],x.c)
B.d7M=new C.a5(B.anm,[B.cJG],x.J)
B.a9W=w([B.d7L,B.d7M],x.c)
B.d65=new C.a5(B.ann,["object",B.d7S,B.vE,B.a9W,!1],x.J)
B.d2D=new C.a5(B.o3,["common_types.json#/$defs/DynamicNumber"],x.J)
B.d3b=new C.a5(B.vQ,["number","The minimum allowed value."],x.J)
B.d3c=new C.a5(B.vQ,["number","The maximum allowed value."],x.J)
B.d7R=new C.a5(B.anl,[B.d2D,B.d3b,B.d3c],x.J)
B.d66=new C.a5(B.ann,["object",B.d7R,B.vE,B.a9W,!1],x.J)
B.d6G=new C.a5(D.cI,[],C.D("a5<c,uy>"))
B.zJ=new C.a5(D.cI,[],C.D("a5<c,ve>"))
B.mJ=new C.a5(D.cI,[],x.J)
B.d6W=new C.dB([E.Av,"Toque para iniciar",E.oe,"Conectando com o professor\u2026",E.l4,"Ouvindo voc\xea\u2026",E.j5,"Professor explicando\u2026",E.wn,"Ocorreu um erro",E.ti,"Sess\xe3o encerrada"],C.D("dB<rF,c>"))
B.dgn={invalidFunctionCall:0}
B.Rw=new C.a5(B.dgn,[!0],x.jk)
B.amI=new C.dB([B.a2c,"Pronto",B.a2d,"Ouvindo",B.a2e,"Pensando",B.a2f,"Falando"],C.D("dB<P1,c>"))
B.mM={type:0,properties:1,required:2,unevaluatedProperties:3}
B.dep={value:0,currency:1,decimals:2,grouping:3}
B.d6Y=new C.a5(B.dm,["common_types.json#/$defs/DynamicNumber","The monetary amount."],x.J)
B.d79=new C.a5(B.dm,["common_types.json#/$defs/DynamicString","The ISO 4217 currency code (e.g., 'USD', 'EUR')."],x.J)
B.amG=new C.a5(B.dm,["common_types.json#/$defs/DynamicNumber","Optional. The number of decimal places to show. Defaults to 0 or 2 depending on locale."],x.J)
B.amF=new C.a5(B.dm,["common_types.json#/$defs/DynamicBoolean","Optional. If true, uses locale-specific grouping separators (e.g. '1,000'). If false, returns raw digits (e.g. '1000'). Defaults to true."],x.J)
B.d1x=new C.a5(B.dep,[B.d6Y,B.d79,B.amG,B.amF],x.J)
B.cyn=w(["currency","value"],x.c)
B.d7s=new C.a5(B.mM,["object",B.d1x,B.cyn,!1],x.J)
B.Hi={value:0}
B.dg2={description:0}
B.d0F=new C.a5(B.dg2,["The value to check."],x.J)
B.d0x=new C.a5(B.Hi,[B.d0F],x.J)
B.d7t=new C.a5(B.mM,["object",B.d0x,B.vE,!1],x.J)
B.d0w=new C.a5(B.Hi,[B.GX],x.J)
B.amN=new C.a5(B.mM,["object",B.d0w,B.vE,!1],x.J)
B.dhx={values:0}
B.df9={type:0,description:1,items:2,minItems:3}
B.d2E=new C.a5(B.o3,["common_types.json#/$defs/DynamicBoolean"],x.J)
B.d8B=new C.a5(B.df9,["array","The list of boolean values to evaluate.",B.d2E,2],x.J)
B.d2F=new C.a5(B.dhx,[B.d8B],x.J)
B.cV5=w(["values"],x.c)
B.amO=new C.a5(B.mM,["object",B.d2F,B.cV5,!1],x.J)
B.dhs={url:0}
B.dhm={type:0,format:1}
B.d64=new C.a5(B.dhm,["string","uri"],x.J)
B.cD0=w([B.d64,B.Rp,B.aml],x.c)
B.d0K=new C.a5(B.S_,["The URL to open.",B.cD0],x.J)
B.d8G=new C.a5(B.dhs,[B.d0K],x.J)
B.cUj=w(["url"],x.c)
B.d7u=new C.a5(B.mM,["object",B.d8G,B.cUj,!1],x.J)
B.dhw={value:0,pattern:1}
B.d3g=new C.a5(B.vQ,["string","The regular expression to search for in the value. Uses the A2UI regex dialect: a portable subset of ECMAScript pattern syntax in Unicode mode with no flags. Matching is case-sensitive, '.' excludes line terminators, and '^' and '$' match only at the ends of the value. Backreferences, lookbehind, named groups and '\\p{...}' are not allowed. Patterns longer than 256 code points or that could backtrack catastrophically are rejected."],x.J)
B.d0G=new C.a5(B.dhw,[B.GX,B.d3g],x.J)
B.cV4=w(["value","pattern"],x.c)
B.d7v=new C.a5(B.mM,["object",B.d0G,B.cV4,!1],x.J)
B.d7n=new C.a5(B.dm,["common_types.json#/$defs/DynamicBoolean","The boolean value to negate."],x.J)
B.d0u=new C.a5(B.Hi,[B.d7n],x.J)
B.d7w=new C.a5(B.mM,["object",B.d0u,B.vE,!1],x.J)
B.dfd={value:0,zero:1,one:2,two:3,few:4,many:5,other:6}
B.d7i=new C.a5(B.dm,["common_types.json#/$defs/DynamicNumber","The numeric value used to determine the plural category."],x.J)
B.d74=new C.a5(B.dm,["common_types.json#/$defs/DynamicString","String for the 'zero' category (e.g., 0 items)."],x.J)
B.d7k=new C.a5(B.dm,["common_types.json#/$defs/DynamicString","String for the 'one' category (e.g., 1 item)."],x.J)
B.d78=new C.a5(B.dm,["common_types.json#/$defs/DynamicString","String for the 'two' category (used in Arabic, Welsh, etc.)."],x.J)
B.d7l=new C.a5(B.dm,["common_types.json#/$defs/DynamicString","String for the 'few' category (e.g., small groups in Slavic languages)."],x.J)
B.d73=new C.a5(B.dm,["common_types.json#/$defs/DynamicString","String for the 'many' category (e.g., large groups in various languages)."],x.J)
B.d7m=new C.a5(B.dm,["common_types.json#/$defs/DynamicString","The default/fallback string (used for general plural cases)."],x.J)
B.d0y=new C.a5(B.dfd,[B.d7i,B.d74,B.d7k,B.d78,B.d7l,B.d73,B.d7m],x.J)
B.cV3=w(["value","other"],x.c)
B.d7x=new C.a5(B.mM,["object",B.d0y,B.cV3,!1],x.J)
B.dhv={value:0,format:1}
B.d70=new C.a5(B.dm,["common_types.json#/$defs/DynamicValue","The date to format."],x.J)
B.d7_=new C.a5(B.dm,["common_types.json#/$defs/DynamicString","A Unicode TR35 date pattern string.\n\nToken Reference:\n- Year: 'yy' (26), 'yyyy' (2026)\n- Month: 'M' (1), 'MM' (01), 'MMM' (Jan), 'MMMM' (January)\n- Day: 'd' (1), 'dd' (01), 'E' (Tue), 'EEEE' (Tuesday)\n- Hour (12h): 'h' (1-12), 'hh' (01-12) - requires 'a' for AM/PM\n- Hour (24h): 'H' (0-23), 'HH' (00-23) - Military Time\n- Minute: 'mm' (00-59)\n- Second: 'ss' (00-59)\n- Period: 'a' (AM/PM)\n\nExamples:\n- 'MMM dd, yyyy' -> 'Jan 16, 2026'\n- 'HH:mm' -> '14:30' (Military)\n- 'h:mm a' -> '2:30 PM'\n- 'EEEE, d MMMM' -> 'Friday, 16 January'"],x.J)
B.d6V=new C.a5(B.dhv,[B.d70,B.d7_],x.J)
B.cCC=w(["format","value"],x.c)
B.d7y=new C.a5(B.mM,["object",B.d6V,B.cCC,!1],x.J)
B.de5={value:0,decimals:1,grouping:2}
B.d72=new C.a5(B.dm,["common_types.json#/$defs/DynamicNumber","The number to format."],x.J)
B.d8R=new C.a5(B.de5,[B.d72,B.amG,B.amF],x.J)
B.d7z=new C.a5(B.mM,["object",B.d8R,B.vE,!1],x.J)
B.and={type:0,description:1,properties:2,required:3}
B.ani={component:0,children:1,justify:2,align:3,weight:4}
B.d2U=new C.a5(B.hh,["Column"],x.J)
B.amP=new C.a5(B.zN,["Defines the children. Use an array of strings for a fixed set of children, or a template object to generate children from a data list. Children cannot be defined inline, they must be referred to by ID.","common_types.json#/$defs/ChildList"],x.J)
B.cjb=w(["start","center","end","spaceBetween","spaceAround","spaceEvenly","stretch"],x.c)
B.d3i=new C.a5(B.jN,["string","Defines the arrangement of children along the main axis (vertically). Use 'spaceBetween' to push items to the edges (e.g. header at top, footer at bottom), or 'start'/'end'/'center' to pack them together.",B.cjb,"start"],x.J)
B.cxg=w(["center","end","start","stretch"],x.c)
B.d3l=new C.a5(B.jN,["string","Defines the alignment of children along the cross axis (horizontally). This is similar to the CSS 'align-items' property.",B.cxg,"stretch"],x.J)
B.d4W=new C.a5(B.ani,[B.d2U,B.amP,B.d3i,B.d3l,B.hG],x.J)
B.d7J=new C.a5(B.and,["object","A layout component that arranges its children vertically. To create a grid layout, nest Rows within this Column.",B.d4W,B.Qt],x.J)
B.d30=new C.a5(B.hh,["Row"],x.J)
B.crJ=w(["center","end","spaceAround","spaceBetween","spaceEvenly","start","stretch"],x.c)
B.d3q=new C.a5(B.jN,["string","Defines the arrangement of children along the main axis (horizontally). Use 'spaceBetween' to push items to the edges, or 'start'/'end'/'center' to pack them together.",B.crJ,"start"],x.J)
B.d3k=new C.a5(B.jN,["string","Defines the alignment of children along the cross axis (vertically). This is similar to the CSS 'align-items' property, but uses camelCase values (e.g., 'start').",B.ag7,"stretch"],x.J)
B.d4X=new C.a5(B.ani,[B.d30,B.amP,B.d3q,B.d3k,B.hG],x.J)
B.d7K=new C.a5(B.and,["object","A layout component that arranges its children horizontally. To create a grid layout, nest Columns within this Row.",B.d4X,B.Qt],x.J)
B.dfI={Weight:0}
B.d3d=new C.a5(B.vQ,["number",y.v],x.J)
B.d82=new C.a5(B.dfI,[B.d3d],x.J)
B.dht={type:0,description:1,allOf:2}
B.dgQ={component:0,label:1,variant:2,options:3,value:4,displayStyle:5,filterable:6,weight:7}
B.d2O=new C.a5(B.hh,["ChoicePicker"],x.J)
B.d7j=new C.a5(B.dm,["common_types.json#/$defs/DynamicString","The label for the group of options."],x.J)
B.cQJ=w(["multipleSelection","mutuallyExclusive"],x.c)
B.d3h=new C.a5(B.jN,["string","A hint for how the choice picker should be displayed and behave.",B.cQJ,"mutuallyExclusive"],x.J)
B.deo={type:0,description:1,items:2}
B.dgy={label:0,value:1}
B.d7D=new C.a5(B.zN,["The text to display for this option.","common_types.json#/$defs/DynamicString"],x.J)
B.d3e=new C.a5(B.vQ,["string","The stable value associated with this option."],x.J)
B.d8A=new C.a5(B.dgy,[B.d7D,B.d3e],x.J)
B.cIM=w(["label","value"],x.c)
B.d1t=new C.a5(B.RZ,["object",B.d8A,B.cIM,!1],x.J)
B.d2z=new C.a5(B.deo,["array","The list of available options to choose from.",B.d1t],x.J)
B.d6X=new C.a5(B.dm,["common_types.json#/$defs/DynamicStringList","The list of currently selected values. This should be bound to a string array in the data model."],x.J)
B.cxo=w(["checkbox","chips"],x.c)
B.d3s=new C.a5(B.jN,["string","The display style of the component.",B.cxo,"checkbox"],x.J)
B.d0p=new C.a5(B.Hd,["boolean","If true, displays a search input to filter the options.",!1],x.J)
B.d7p=new C.a5(B.dgQ,[B.d2O,B.d7j,B.d3h,B.d2z,B.d6X,B.d3s,B.d0p,B.hG],x.J)
B.cxS=w(["component","options","value"],x.c)
B.d1P=new C.a5(B.hJ,["object",B.d7p,B.cxS],x.J)
B.ckU=w([B.vI,B.d1P],x.c)
B.d8H=new C.a5(B.dht,["object","A component that allows selecting one or more options from a list.",B.ckU],x.J)
B.dhG={t:0,n:1,r:2,f:3,v:4}
B.d8Q=new C.a5(B.dhG,[9,10,13,12,11],C.D("a5<c,p>"))
B.dd4=new A.Qh("MEDIA_RESOLUTION_UNSPECIFIED",0,"unspecified")
B.dd5=new A.Qh("MEDIA_RESOLUTION_HIGH",3,"high")
B.dd6=new A.Qh("MEDIA_RESOLUTION_LOW",1,"low")
B.dd7=new A.Qh("MEDIA_RESOLUTION_MEDIUM",2,"medium")
B.dd8=new A.Qh("MEDIA_RESOLUTION_ULTRA_HIGH",4,"ultraHigh")
B.dde=new AV.EK(A7.bF,"Ouvindo voc\xea no Professor",null)
B.H4=new C.Z3(0,"escolha")
B.j_=new C.Z3(1,"camera")
B.rX=new C.Z3(3,"leis")
B.Hc=new A.Zf("cyclic",3,"cyclic")
B.RV=new A.Zf("pending",1,"pending")
B.o2=new A.Zf("resolved",0,"resolved")
B.RW=new A.Zf("unknown-type",2,"unknownType")
B.djC=new C.x(0.35,-0.12)
B.dkw=new A.Zj("OUTCOME_DEADLINE_EXCEEDED",3,"deadlineExceeded")
B.dkx=new A.Zj("OUTCOME_FAILED",2,"failed")
B.dky=new A.Zj("OUTCOME_OK",1,"ok")
B.ao_=new A.Zj("OUTCOME_UNSPECIFIED",0,"unspecified")
B.b7c=new C.P(16,18,16,6)
B.e2A=new C.u(!0,D.ca,null,null,null,null,12,D.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eky=new C.H("Conversas passadas",null,B.e2A,null,null,null,null,null,null,null,null)
B.dkR=new C.B(B.b7c,B.eky,null)
B.en9=new C.H("Nenhuma conversa salva ainda. A conversa atual aparece aqui.",null,Ak.AV,null,null,null,null,null,null,null,null)
B.dlA=new C.B(D.ac,B.en9,null)
B.b7j=new C.P(16,32,16,32)
B.eus=new C.H("Nada gravado ainda. Inicie o \u201cMe explique\u201d e a conversa aparece aqui.",null,D.fb,D.I,null,null,null,null,null,null,null)
B.dm5=new C.B(B.b7j,B.eus,null)
B.Ss=new A.yT(0,"ZERO")
B.dJ=new A.yT(1,"ONE")
B.t4=new A.yT(2,"TWO")
B.ke=new A.yT(3,"FEW")
B.jO=new A.yT(4,"MANY")
B.dE=new A.yT(5,"OTHER")
B.dUU=new C.aa(14,14,D.oL,null)
B.emk=new C.H("Conectando\u2026",null,Az.mT,null,null,null,null,null,null,null,null)
B.aSu=new B5.WY(B.dUU,B.emk,null,L.n5,G.ha,null,null)
B.aRd=new C.d1(D.v,null,null,B.aSu,null)
B.dyz=new C.dC(0,110,0,null,null,null,B.aRd,null)
B.cpA=w([D.xW,D.K,D.qE],x.O)
B.c3J=new C.aZ(D.aQ,D.aY,D.P,B.cpA,D.zd,null)
B.aLx=new C.t(null,null,null,null,null,B.c3J,D.l)
B.b2O=new C.cb(B.aLx,D.aw,null,null)
B.bBt=new C.dS(!0,B.b2O,null)
B.dyB=new C.dC(0,0,0,0,null,null,B.bBt,null)
B.csT=w([A_.CE,D.ul,D.xW],x.O)
B.c3i=new C.aZ(D.aY,D.aQ,D.P,B.csT,AC.rz,null)
B.aKt=new C.t(null,null,null,null,null,B.c3i,D.l)
B.b38=new C.cb(B.aKt,D.aw,null,null)
B.dyI=new C.dC(0,0,0,0,null,null,B.b38,null)
B.dze=new F.tC(y.K)
B.dzf=new F.tC("O servidor do Professor ainda n\xe3o est\xe1 no modelo econ\xf4mico novo. Tente de novo em instantes.")
B.dzh=new F.tC("N\xe3o encontrei uma c\xe2mera dispon\xedvel neste aparelho.")
B.dAc=new C.W(0,!1)
B.dDL=new C.W("accessibility","accessibility")
B.dE9=new C.W("checks","checks")
B.dFg=new C.any(!0,null)
B.dFo=new C.W("metadata","metadata")
B.dJZ=new C.aK("root",null,null)
B.dKP=new C.da([null,B.dJZ,"root","/"])
B.dMt=new A.R8("OVERLAPPING_ALTERNATION",3,"overlappingAlternation")
B.dMu=new A.R8("UNSUPPORTED_SYNTAX",1,"unsupportedSyntax")
B.dMv=new A.R8("ADJACENT_OVERLAP",4,"adjacentOverlap")
B.dMw=new A.R8("NESTED_QUANTIFIER",2,"nestedQuantifier")
B.ata=new A.R8("PATTERN_TOO_LONG",0,"patternTooLong")
B.ate=new A.m0(null)
B.fu7=new A.a3x(10,null)
B.eiS=new C.H("Ao vivo \xb7 encerrar",null,null,null,null,null,D.x,null,1,null,null)
B.bdg=new C.bS(1,D.aq,B.eiS,null)
B.ckZ=w([B.fu7,D.N,B.bdg],x.p)
B.dO1=new C.dn(D.a9,D.d,D.F,D.i,null,D.j,null,0,B.ckZ,null)
B.aSE=new C.ii(2,null,null,null,null,B.oU,null,null,null,null)
B.dV4=new C.aa(14,14,B.aSE,null)
B.edW=new C.u(!0,B.oU,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eq1=new C.H("Carregando reda\xe7\xe3o do artigo\u2026",null,B.edW,null,null,null,D.x,null,1,null,null)
B.bdi=new C.bS(1,D.aq,B.eq1,null)
B.crW=w([B.dV4,D.N,B.bdi],x.p)
B.dOb=new C.dn(D.a9,D.d,D.e,D.i,null,D.j,null,0,B.crW,null)
B.enQ=new C.H("Conectando\u2026",null,null,null,null,null,D.x,null,1,null,null)
B.bd2=new C.bS(1,D.aq,B.enQ,null)
B.cq2=w([D.tg,D.N,B.bd2],x.p)
B.atn=new C.dn(D.a9,D.d,D.F,D.i,null,D.j,null,0,B.cq2,null)
B.fu8=new A.a3x(8,null)
B.eoJ=new C.H("AO VIVO",null,A4.lL,null,null,null,null,null,null,null,null)
B.c7C=w([B.fu8,D.aW,B.eoJ],x.p)
B.dOP=new C.dn(D.a9,D.d,D.F,D.i,null,D.j,null,0,B.c7C,null)
B.dgj={icon:0,avatar:1}
B.dQU=new C.c0(B.dgj,2,x.M)
B.dfu={AccessibilityAttributes:0,Action:1,CheckRule:2,Checkable:3,ChildList:4,ComponentCommon:5,ComponentId:6,DataBinding:7,DynamicBoolean:8,DynamicNumber:9,DynamicString:10,DynamicStringList:11,DynamicValue:12,FunctionCall:13}
B.dQX=new C.c0(B.dfu,14,x.M)
B.dhA={http:0,https:1,mailto:2,tel:3}
B.dQY=new C.c0(B.dhA,4,x.M)
B.dg4={description:0,title:1,default:2,deprecated:3,readOnly:4,writeOnly:5,examples:6,"x-a2ui-url-context":7}
B.Ac=new C.c0(B.dg4,8,x.M)
B.ded={id:0,component:1,"@catalogId":2,"@metadata":3}
B.dR0=new C.c0(B.ded,4,x.M)
B.dgk={id:0,component:1}
B.dR7=new C.c0(B.dgk,2,x.M)
B.dgi={functionCallId:0,value:1,error:2}
B.dRc=new C.c0(B.dgi,3,x.M)
B.de4={VALIDATION_FAILED:0,UNALLOWED_PARENT:1,UNALLOWED_CHILD:2}
B.dRg=new C.c0(B.de4,3,x.M)
B.dhC={surfaceId:0,catalogId:1,sendDataModel:2,components:3,dataModel:4,metadata:5}
B.dRi=new C.c0(B.dhC,6,x.M)
B.dfr={surfaceId:0,path:1,value:2}
B.dRj=new C.c0(B.dfr,3,x.M)
B.dha={surfaceId:0,components:1}
B.dRm=new C.c0(B.dha,2,x.M)
B.dek={ComponentId:0,DynamicString:1,DynamicNumber:2,DynamicBoolean:3,DynamicStringList:4,DynamicValue:5,DataBinding:6,FunctionCall:7,ChildList:8,Action:9,CheckRule:10,AccessibilityAttributes:11,Child:12,FunctionCommon:13,IndexSystemFunction:14,Surface:15,CallId:16,FunctionResponse:17,Extensions:18}
B.I1=new C.c0(B.dek,19,x.M)
B.dfN={surfaceId:0,functionCallId:1,callFunction:2}
B.dRr=new C.c0(B.dfN,3,x.M)
B.dfZ={code:0,message:1}
B.dRt=new C.c0(B.dfZ,2,x.M)
B.dgI={oneOf:0,anyOf:1,not:2,if:3,then:4,else:5,dependentRequired:6,dependentSchemas:7,patternProperties:8,propertyNames:9,minProperties:10,maxProperties:11,const:12,enum:13}
B.dRv=new C.c0(B.dgI,14,x.M)
B.dRw=new C.i8([B.tE,B.Ke],C.D("i8<km>"))
B.dgv={allOf:0,properties:1,required:2,description:3}
B.dRx=new C.c0(B.dgv,4,x.M)
B.deX={"@call":0,catalogId:1,args:2}
B.aub=new C.c0(B.deX,3,x.M)
B.dg9={"v0.8":0,"v0.9":1,"v0.9.1":2,"v1.0":3,"1.0":4}
B.dRz=new C.c0(B.dg9,5,x.M)
B.def={"@path":0,"@call":1}
B.I2=new C.c0(B.def,2,x.M)
B.dRF=new C.c0(B.ank,1,x.M)
B.dRP=new C.c0(D.cI,0,C.D("c0<S>"))
B.deA={id:0,component:1,child:2,surfaceId:3,catalogId:4,"@catalogId":5,componentId:6}
B.dRR=new C.c0(B.deA,7,x.M)
B.dfQ={createSurface:0,updateComponents:1,updateDataModel:2,deleteSurface:3}
B.dRU=new C.c0(B.dfQ,4,x.M)
B.dfz={$defs:0,components:1,definitions:2,dependencies:3,dependentSchemas:4,functions:5,patternProperties:6,properties:7,styles:8}
B.dRW=new C.c0(B.dfz,9,x.M)
B.dS_=new C.c0(B.Hi,1,x.M)
B.dh6={const:0,default:1,enum:2,examples:3}
B.dS1=new C.c0(B.dh6,4,x.M)
B.dfb={callRendererFunction:0,agentFunctionResponse:1}
B.dS2=new C.c0(B.dfb,2,x.M)
B.dei={AccessibilityAttributes:0,Action:1,CheckRule:2,Checkable:3,ChildList:4,ComponentCommon:5,ComponentId:6,DataBinding:7,DynamicBoolean:8,DynamicNumber:9,DynamicString:10,DynamicStringList:11,DynamicValue:12,FunctionCall:13,CallId:14,Child:15,Extensions:16,FunctionCommon:17,FunctionResponse:18,IndexSystemFunction:19,Surface:20}
B.dS6=new C.c0(B.dei,21,x.M)
B.dh9={surfaceId:0}
B.dSa=new C.c0(B.dh9,1,x.M)
B.dSb=new C.i8(["__proto__","constructor","prototype"],C.D("i8<c>"))
B.dfL={theme:0,anyComponent:1,anyFunction:2}
B.auh=new C.c0(B.dfL,3,x.M)
B.dgO={"@catalogId":0,"@metadata":1,"@accessibility":2,"@checks":3}
B.dSg=new C.c0(B.dgO,4,x.M)
B.dgf={"/me-explique":0,"/estudos/questoes":1,"/estudos/flashcards":2,"/vade-mecum":3,"/biblioteca":4,"/videoaulas":5,"/resumos-juridicos":6,"/mapas-mentais":7,"/chat-juridico":8}
B.dSh=new C.c0(B.dgf,9,x.M)
B.deD={theme:0,styles:1,themeSchema:2}
B.dSk=new C.c0(B.deD,3,x.M)
B.del={"^":0,$:1,"\\":2,".":3,"*":4,"+":5,"?":6,"(":7,")":8,"[":9,"]":10,"{":11,"}":12,"|":13,"/":14}
B.dSn=new C.c0(B.del,15,x.M)
B.dfh={"/$defs/anyFunction":0,"/$defs/anyComponent":1}
B.dSr=new C.c0(B.dfh,2,x.M)
B.dgc={surfaceId:0,catalogId:1,theme:2,sendDataModel:3}
B.dSt=new C.c0(B.dgc,4,x.M)
B.de9={numeric:0,formatNumber:1,formatCurrency:2,pluralize:3}
B.dSu=new C.c0(B.de9,4,x.M)
B.dUK=new C.aa(40,null,null,null)
B.bzG=new C.a8(D.cQ,20,D.a5,null,null,null)
B.dUX=new C.aa(44,44,B.bzG,null)
B.dV1=new C.aa(16,16,AX.Lb,null)
B.dVc=new C.aa(32,32,Ao.a4Q,null)
B.bzk=new C.a8(D.cQ,16,D.ca,null,null,null)
B.dVj=new C.aa(32,32,B.bzk,null)
B.bwz=new C.a8(AQ.mm,20,D.a5,null,null,null)
B.dVD=new C.aa(48,48,B.bwz,null)
B.eoP=new C.H("N\xe3o consegui gerar o arquivo.",null,null,null,null,null,null,null,null,null,null)
B.dWI=new C.ew(B.eoP,null,null,null,null,null,null,null,null,null,null,null,null,D.ab,!1,null,null,null,D.u,null)
B.ekq=new C.H("Transcri\xe7\xe3o copiada.",null,null,null,null,null,null,null,null,null,null)
B.dWZ=new C.ew(B.ekq,null,null,null,null,null,null,null,null,null,null,null,null,D.ab,!1,null,null,null,D.u,null)
B.avj=new A.ag7(0,"None")
B.Iw=new A.ag7(1,"Alphabetic")
B.TZ=new A.ag7(2,"Numeric")
B.avo=new C.mw("preact-signals")
B.dXF=new C.mw("Intl.locale")
B.dY6=new A.bUG(0,"generateContent")
B.dZP=new C.bq("\u2022 ",null,null,D.a4,null,null,"",null,null,null,null)
B.dZS=new C.bq("",null,null,D.a4,null,null,null,null,null,null,null)
B.e_Z=new C.u(!0,D.a6,null,null,null,null,11,D.V,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e2T=new C.u(!0,B.oU,null,null,null,null,12,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.awS=new C.u(!0,D.f,null,null,null,null,12,D.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e4o=new C.u(!0,D.f,null,"PlusJakartaSans",null,null,14,D.q,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e5Z=new C.u(!0,D.f2,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e6c=new C.u(!0,B.oU,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.axc=new C.u(!0,B.oU,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e6U=new C.u(!0,D.f2,null,null,null,null,12.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e8U=new C.u(!0,D.f,null,"PlusJakartaSans",null,null,15,D.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eaD=new C.u(!0,D.a5,null,null,null,null,15,D.q,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eaR=new C.u(!0,D.bh,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eb_=new C.u(!0,D.ca,null,null,null,null,12,null,D.bG,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eeb=new C.u(!0,D.jk,null,null,null,null,12,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.egy=new C.H("Aponte para o livro, slide ou caderno",null,AP.e9,D.I,null,null,null,null,null,null,null)
B.ehM=new C.H("Ver Premium",null,null,null,null,null,null,null,null,null,null)
B.ehX=new C.H("Alterar Artigo",null,D.q3,null,null,null,null,null,null,null,null)
B.eir=new C.H("Agora n\xe3o",null,U.V0,null,null,null,null,null,null,null,null)
B.eiW=new C.H("Professor ao vivo por IA",null,B7.IP,D.I,null,null,null,null,null,null,null)
B.ej2=new C.H("Artigos mais estudados:",null,B.axc,null,null,null,null,null,null,null,null)
B.ekw=new C.H("TXT",null,null,null,null,null,null,null,null,null,null)
B.eaM=new C.u(!0,D.a5,null,"PlusJakartaSans",null,null,16,D.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.emc=new C.H("Explica\xe7\xe3o salva",null,B.eaM,null,null,null,null,null,null,null,null)
B.emu=new C.H("2. QUAL ARTIGO DESEJA ENTENDER?",null,B.awN,null,null,null,null,null,null,null,null)
B.e4O=new C.u(!0,null,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.enK=new C.H("Ou escolha um artigo de lei espec\xedfico do Vade Mecum",null,B.e4O,null,null,null,null,null,null,null,null)
B.ecN=new C.u(!0,D.f,null,"PlusJakartaSans",null,null,16,D.V,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,D.Qg,null,null,null)
B.eo4=new C.H("PROFESSOR",null,B.ecN,null,null,null,null,null,null,null,null)
B.e31=new C.u(!0,D.ca,null,null,null,null,null,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.eog=new C.H("GenUI com A2UI: a interface vem em cards seguros do aplicativo. Firebase AI e opcional, desligado por padrao e so chama com confirmacao de quota.",null,B.e31,null,null,null,null,null,null,null,null)
B.epZ=new C.H("Professor Jur\xeddico IA",null,Ah.Jf,D.I,null,null,null,null,null,null,null)
B.eru=new C.H("Conversa pausada",null,U.V0,D.I,null,null,null,null,null,null,null)
B.e5D=new C.u(!0,D.ca,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.es7=new C.H("Explica\xe7\xf5es faladas e interativas tanto pela c\xe2mera quanto no di\xe1logo livre com seu professor.",null,B.e5D,D.I,null,null,null,null,null,null,null)
B.es9=new C.H("Baixar PDF",null,null,null,null,null,null,null,null,null,null)
B.esC=new C.H("Gerar e gastar quota",null,null,null,null,null,null,null,null,null,null)
B.esK=new C.H("Gerar cards com Firebase AI?",null,null,null,null,null,null,null,null,null,null)
B.fal=C.cY("JR")
B.faA=C.cY("m0<@>")
B.faO=C.cY("a1O<@>")
B.faV=C.cY("@")
B.fbo=new A.SZ("URL_RETRIEVAL_STATUS_SUCCESS",1,"success")
B.azJ=new A.SZ("URL_RETRIEVAL_STATUS_UNSPECIFIED",0,"unspecified")
B.fbp=new A.SZ("URL_RETRIEVAL_STATUS_PAYWALL",3,"paywall")
B.fbq=new A.SZ("URL_RETRIEVAL_STATUS_UNSAFE",4,"unsafe")
B.fbr=new A.SZ("URL_RETRIEVAL_STATUS_ERROR",2,"error")
B.azK=new A.a1x(!0,!0,!0,!1,null)
B.fwV=new A.a1x(!1,!1,!1,!1,null)
B.fbw=new A.a1x(!0,!0,!0,!0,null)
B.fbE=new A.iG(!1,"Please enter a valid email address (e.g. user@example.com).","INVALID_EMAIL","error")
B.wJ=new A.iG(!0,null,null,null)
B.fcA=new C.z("professor-nova-conversa",x.Z)
B.ffP=new C.z("professor-leis-busca",x.Z)
B.fhi=new C.z("professor-personagem-central",x.Z)
B.fk1=new C.z("professor-leis-artigo",x.Z)
B.fks=new C.z("professor-menu-conversas",x.Z)
B.fo=new A.aUr("failed")
B.ot=new A.aUr("pending")
B.ftG=new A.a3k(!1,null)
B.ftH=new A.a3k(!0,null)})();(function staticFields(){$.epv=null
$.epw=null
$.epx=null
$.epy=null
$.ead=C.vz("_lastQuoRemDigits")
$.eae=C.vz("_lastQuoRemUsed")
$.aig=C.vz("_lastRemUsed")
$.eaf=C.vz("_lastRem_nsh")
$.esl=null
$.ij=0
$.OY=B.avj
$.e7O=C.J(x.N,C.D("aB5"))
$.eu_=!1
$.ejw=C.J(x.N,x.r)
$.e8D=C.J(x.N,C.D("qq<c?>"))
$.el7=C.J(x.N,C.D("Qj"))
$.el8=C.J(x.N,C.D("a4F"))
$.e8E=C.J(x.N,C.D("fj8"))
$.eki=null
$.ekh=null
$.ess=null
$.jY=0
$.kw=0
$.f0T=null
$.lj=0
$.Hu=0
$.dTR=0
$.dWj=null
$.xH=0
$.b6F=0
$.o2=null
$.e_K=0
$.avu=0
$.ev2=0
$.evD=0
$.dWi=null})();(function lazyInitializers(){var w=a.lazyFinal,v=a.lazy
w($,"fjn","vX",()=>A.a2_(0))
w($,"fjl","VF",()=>A.a2_(1))
w($,"fjm","eBs",()=>A.a2_(2))
w($,"fjj","efG",()=>$.VF().nd(0))
w($,"fjh","efF",()=>A.a2_(1e4))
v($,"fjk","eBr",()=>C.V("^\\s*([+-]?)((0x[a-f0-9]+)|(\\d+)|([a-z0-9]+))\\s*$",!1,!1,!1,!1))
w($,"fji","eBq",()=>C.aEw(8))
w($,"fo6","eEi",()=>C.V("<a2ui-json(?:\\s[^>]*)?>",!1,!1,!1,!1))
w($,"fnA","awf",()=>C.V("</a2ui-json\\s*>",!1,!1,!1,!1))
w($,"fkx","eCf",()=>C.V("^</a2ui-json\\s*$",!0,!1,!1,!1))
w($,"flK","e5U",()=>C.V("^```[a-zA-Z0-9_-]*\\s*",!1,!1,!1,!1))
w($,"fne","e6_",()=>C.V("\\s*```[a-zA-Z0-9_-]*$",!1,!1,!1,!1))
w($,"fmf","egb",()=>C.V("^[ \\t]*```[a-zA-Z0-9_-]*[ \\t]*\\r?\\n?",!0,!1,!0,!1))
w($,"fky","eCg",()=>C.V("\\r?\\n?[ \\t]*```[ \\t]*\\r?\\n?$",!0,!1,!1,!1))
w($,"flh","eCK",()=>C.V('^[ \\t]*(?:\\[\\s*(?:\\{|\\]|$)|\\{\\s*(?:"|\\}|$))',!0,!1,!0,!1))
w($,"fo5","e66",()=>C.V("^`*$",!0,!1,!1,!1))
w($,"fkP","awc",()=>C.V("^`+|`+$",!0,!1,!1,!1))
w($,"fjN","eBG",()=>C.V("^(\\\\(u[0-9a-fA-F]{0,3})?)?$",!0,!1,!1,!1))
w($,"fmb","eDl",()=>C.V("^-?(0|[1-9][0-9]*)(\\.[0-9]+)?([eE][+-]?[0-9]+)?$",!0,!1,!1,!1))
w($,"fmj","egd",()=>C.kR("partialResults"))
w($,"fnf","eE_",()=>C.kR("CatalogConfig.transformedCatalog"))
w($,"fkj","eC4",()=>C.V("^(?:0|[1-9][0-9]*)$",!0,!1,!1,!1))
w($,"flb","eCF",()=>C.V("~(?![01])",!0,!1,!1,!1))
w($,"fl6","eCB",()=>C.V("^(?:0|[1-9]\\d*)$",!0,!1,!1,!1))
w($,"fkJ","eCo",()=>C.V(y.F,!0,!1,!1,!1))
w($,"fkQ","eCr",()=>C.V("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",!0,!1,!1,!1))
w($,"fkG","eCn",()=>C.V("yyyy|yy|MMMM|MMM|MM|M|EEEE|E|dd|d|HH|H|hh|h|mm|ss|a",!0,!1,!1,!1))
w($,"fnb","eDX",()=>C.V("[T ]\\d{2}(?::?\\d{2}(?::?\\d{2}(?:[.,]\\d+)?)?)?(?:([zZ])|([+-])(\\d{2})(?::?(\\d{2}))?)$",!0,!1,!1,!1))
w($,"fnp","eE7",()=>C.V("^([+-]?\\d{4,6})-?(\\d{2})-?(\\d{2})(?:[T ](\\d{2})(?::?(\\d{2})(?::?(\\d{2}))?)?)?",!0,!1,!1,!1))
w($,"feO","ef4",()=>{var u=J.r(A.b7a(B.bS),"$defs")
u.toString
return x.G.a(u)})
w($,"feN","b8_",()=>C.kR("read schemas"))
w($,"feM","Ar",()=>C.kR("inlined catalogDefRef nodes"))
w($,"ffb","a5L",()=>C.V("^(?:0|[1-9]\\d*)$",!0,!1,!1,!1))
w($,"ffa","ezp",()=>C.V("~(?![01])",!0,!1,!1,!1))
w($,"fma","eDk",()=>C.V(y.F,!0,!1,!1,!1))
w($,"fnq","eE8",()=>C.V("^\\p{XID_Continue}$",!0,!1,!1,!0))
w($,"flX","eD9",()=>C.fC("a2ui.EventNotifier"))
w($,"fkM","efW",()=>A.a4W(B.cej))
w($,"fm5","eDg",()=>A.dPI($.efW()))
w($,"fno","ego",()=>A.a4W(B.cg4))
w($,"fm7","eDi",()=>A.dPI($.ego()))
w($,"fn3","egi",()=>A.a4W(B.cil))
w($,"fm6","eDh",()=>A.dPI($.egi()))
w($,"fkO","eCq",()=>A.a4W(B.cmI))
w($,"fkt","efS",()=>C.a7(["d",$.efW(),"D",$.eDg(),"w",$.ego(),"W",$.eDi(),"s",$.egi(),"S",$.eDh()],x.N,C.D("L<h1>")))
w($,"fkC","eCk",()=>C.tt(null,null,x.N,C.D("adT")))
w($,"fmC","eDC",()=>C.V("^[vV]?(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:\\.(0|[1-9]\\d*))?(?:-((?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\\.(?:0|[1-9]\\d*|\\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\\+([0-9a-zA-Z-]+(?:\\.[0-9a-zA-Z-]+)*))?$",!0,!1,!1,!1))
w($,"fme","eDo",()=>C.V("^\\d+$",!0,!1,!1,!1))
w($,"fnh","eE1",()=>C.V("^[\\p{XID_Start}_]\\p{XID_Continue}*$",!0,!1,!1,!0))
w($,"fhe","eAs",()=>C.V("Message '(\\w+)' is missing required field '([\\w.@]+)'",!0,!1,!1,!1))
w($,"fhd","eAr",()=>C.V("Field '([\\w.@]+)' must be",!0,!1,!1,!1))
w($,"flV","eg8",()=>C.fC("a2ui_core.resolution"))
w($,"ff9","ezo",()=>C.V("^\\d+$",!0,!1,!1,!1))
w($,"fn5","egk",()=>C.kR(null))
w($,"fmx","eDx",()=>C.kR(null))
w($,"fki","eC3",()=>C.kR(null))
w($,"fn4","egj",()=>C.kR("a2ui.stringNumericArgs"))
w($,"flW","eD7",()=>C.fC("a2ui_core.resolution"))
w($,"fmI","eDF",()=>C.V("^[a-zA-Z_][a-zA-Z_0-9]*$",!0,!1,!1,!1))
w($,"fmk","ege",()=>C.V("^(?:(?:\\/(?:[^~\\/]|~[01])*)*|(?:[^~\\/]|~[01])+(?:\\/(?:[^~\\/]|~[01])*)*)$",!0,!1,!1,!1))
w($,"fnl","eE4",()=>C.kR(null))
w($,"fmw","eDw",()=>C.V("^@([^@]|$)",!0,!1,!1,!1))
w($,"fhx","eAz",()=>C.V('Required property "([^"]+)"',!0,!1,!1,!1))
w($,"fex","ef2",()=>{var u=null,t="https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",s=A.eFR(t,C.a([A.uP(u,A.jv(B.d7t),u,"Checks that the value is not null, undefined, or empty.","required",u,B.ql),A.uP(u,A.jv(B.d7v),u,"Checks that the value matches a regular expression string.","regex",u,B.ql),A.uP(u,A.jv(B.d65),u,"Checks string or array length constraints.","length",u,B.ql),A.uP(u,A.jv(B.d66),u,"Checks numeric range constraints.","numeric",u,B.ql),A.uP(u,A.jv(B.amN),u,"Checks that the value is a valid email address.","email",u,B.ql),A.uP(u,A.jv(B.amN),u,"Performs string interpolation of data model values and other functions in the catalog functions list and returns the resulting string. The value string can contain interpolated expressions in the `${expression}` format. Supported expression types include: JSON Pointer paths to the data model (e.g., `${/absolute/path}` or `${relative/path}`), and renderer-side function calls (e.g., `${now()}`). Function arguments must be named (e.g., `${formatDate(value:${/currentDate}, format:'MM-dd')}`). To include a literal `${` sequence, escape it as `\\${`.","formatString",u,B.tF),A.uP(u,A.jv(B.d7z),u,"Formats a number with the specified grouping and decimal precision.","formatNumber",u,B.tF),A.uP(u,A.jv(B.d7s),u,"Formats a number as a currency string.","formatCurrency",u,B.tF),A.uP(u,A.jv(B.d7y),u,"Formats a timestamp into a string using a pattern.","formatDate",u,B.tF),A.uP(u,A.jv(B.d7x),u,"Returns a localized string based on the count. Explicit 'zero' (when value is 0), 'one' (when value is 1), and 'two' (when value is 2) arguments take precedence when provided; otherwise resolves the Common Locale Data Repository (CLDR) plural category (zero, one, two, few, many, other). Requires an 'other' fallback. For English, just use 'one' and 'other'.","pluralize",u,B.tF),A.uP(u,A.jv(B.d7u),u,"Opens the specified URL in a browser or handler (requires user activation). This function has no return value.","openUrl",!0,B.oy),A.uP(u,A.jv(B.amO),u,"Performs a logical AND operation on a list of boolean values.","and",u,B.Bx),A.uP(u,A.jv(B.amO),u,"Performs a logical OR operation on a list of boolean values.","or",u,B.Bx),A.uP(u,A.jv(B.d7w),u,"Performs a logical NOT operation on a boolean value.","not",u,B.Bx)],C.D("o<lW>")),A.f3e("en-US",u))
return A.ehQ(C.a([A.oX(u,u,"Text",A.jv(B.d1I)),A.oX(u,u,"Image",A.jv(B.d1E)),A.oX(u,u,"Icon",A.jv(B.d1F)),A.oX(u,u,"Video",A.jv(B.d1O)),A.oX(u,u,"AudioPlayer",A.jv(B.d1A)),A.oX(u,u,"Row",A.jv(B.d7K)),A.oX(u,u,"Column",A.jv(B.d7J)),A.oX(u,u,"List",A.jv(B.d1H)),A.oX(u,u,"Card",A.jv(B.d1R)),A.oX(u,u,"Tabs",A.jv(B.d1G)),A.oX(u,u,"Modal",A.jv(B.d1L)),A.oX(u,u,"Divider",A.jv(B.d1Q)),A.oX(u,u,"Button",A.jv(B.d55)),A.oX(u,u,"TextField",A.jv(B.d57)),A.oX(u,u,"CheckBox",A.jv(B.d56)),A.oX(u,u,"ChoicePicker",A.jv(B.d8H)),A.oX(u,u,"Slider",A.jv(B.d54)),A.oX(u,u,"DateTimeInput",A.jv(B.d53))],C.D("o<lq>")),B.d82,"Unified catalog of basic A2UI components and functions.",s,t,'For layout, use the Row and Column components to organize other components.\n\n## Catalog Guidelines\n\n1. String Concatenation & Formatting: A2UI does not support binary operators like \'+\' or formatting symbols. To concatenate strings or dynamically inject data bindings into text, you must use the catalog function `formatString(value)` where the value string contains placeholders formatted as `${expression}`:\n   formatString("Hello ${/user/name}")\n\n2. Strict Hierarchy: You must strictly adhere to the requested component nesting and hierarchy. If the prompt specifies that a component is \'inside\' or \'contained in\' another component, you MUST place it as a child of that specific component, not as a sibling or in a different container.\n\n3. Validation Checks: When components support validation checks, specify any custom error messages directly as the \'message\' inside the check. Do NOT create separate text-display components to display validation errors.\n\n## Examples\n\nExample 1: Dynamic text form\n```json\n[\n  {\n    "version": "1.0",\n    "createSurface": {\n      "surfaceId": "main",\n      "catalogId": "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",\n      "components": [\n        {\n          "id": "root",\n          "component": "Column",\n          "children": ["repField", "valueField"]\n        },\n        {\n          "id": "repField",\n          "component": "TextField",\n          "label": "Representative",\n          "value": {"@path": "/form/rep"},\n          "placeholder": "Enter name"\n        },\n        {\n          "id": "valueField",\n          "component": "TextField",\n          "label": "Deal Value",\n          "value": {"@path": "/form/value"},\n          "placeholder": "0.00",\n          "variant": "number",\n          "@checks": [\n            {\n              "condition": {\n                "@call": "required",\n                "args": {"value": {"@path": "/form/value"}}\n              },\n              "message": "Deal value is required."\n            }\n          ]\n        }\n      ],\n      "dataModel": {\n        "form": {\n          "rep": "John Doe",\n          "value": 1500.00\n        }\n      }\n    }\n  }\n]\n```\n\nExample 2: Dynamic list with templates\n```json\n[\n  {\n    "version": "1.0",\n    "createSurface": {\n      "surfaceId": "main",\n      "catalogId": "https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json",\n      "components": [\n        {\n          "id": "root",\n          "component": "Card",\n          "child": "breedList"\n        },\n        {\n          "id": "breedList",\n          "component": "List",\n          "children": {\n            "path": "/breeds",\n            "componentId": "breedTemplate"\n          },\n          "direction": "horizontal"\n        },\n        {\n          "id": "breedTemplate",\n          "component": "Image",\n          "url": {"@path": "url"}\n        }\n      ],\n      "dataModel": {\n        "breeds": [\n          {\n            "url": "https://example.com/poodle.jpg"\n          },\n          {\n            "url": "https://example.com/lab.jpg"\n          }\n        ]\n      }\n    }\n  }\n]\n```',B.bS,t,"A2UI Basic Catalog",x.mc,x.h)})
w($,"fey","ez6",()=>A.a7a("Button",A.f3U()))
w($,"fez","ez7",()=>A.a7a("Card",A.f43()))
w($,"feA","ez8",()=>A.a7a("Column",A.f4G()))
w($,"feB","ez9",()=>A.a7a("Divider",A.f5I()))
w($,"feC","eza",()=>A.a7a("Row",A.fcu()))
w($,"feD","ezb",()=>A.a7a("Text",A.fdi()))
w($,"fkz","eCh",()=>C.aK0(57345))
w($,"fks","eCb",()=>C.aK0(57352))
w($,"fkZ","eCx",()=>C.V("^ {0,3}(#{1,6})(?:[ \\t]|$)",!0,!1,!1,!1))
w($,"fmq","eDs",()=>C.V("^ {0,3}>[ \\t]?",!0,!1,!1,!1))
w($,"flN","eD4",()=>C.V("^( *)[-*+][ \\t]+",!0,!1,!1,!1))
w($,"fl9","eCD",()=>C.a([new C.W(C.V("!?\\[([^\\[\\]\\n]*)\\]\\([^()\\[\\]\\n]*\\)",!0,!1,!1,!1),null),new C.W(C.V("\\*\\*(.+?)\\*\\*",!0,!1,!1,!1),A.b6q(57346,57347)),new C.W(C.V("__(.+?)__",!0,!1,!1,!1),A.b6q(57346,57347)),new C.W(C.V("~~(.+?)~~",!0,!1,!1,!1),A.b6q(57350,57351)),new C.W(C.V("(?<![\\w*])\\*(?![\\s*])([^*\\n]+?)(?<![\\s*])\\*(?![\\w*])",!0,!1,!1,!1),A.b6q(57348,57349)),new C.W(C.V("(?<!\\w)_(?![\\s_])([^_\\n]+?)(?<![\\s_])_(?!\\w)",!0,!1,!1,!1),A.b6q(57348,57349))],C.D("o<+(adT,+(c,c)?)>")))
w($,"flO","eD5",()=>C.V("`([^`\\n]+)`|\\\\([!-/:-@\\[-`{-~])",!0,!1,!1,!1))
w($,"fmp","eDr",()=>C.V("[!-/:-@\\[-`{-~]",!0,!1,!1,!1))
w($,"fm_","eDc",()=>C.V("[\ue000-\ue0ff]",!0,!1,!1,!1))
w($,"fl1","eCz",()=>$.vX())
w($,"fl2","e5R",()=>A.eps(10))
w($,"ffd","ezr",()=>C.V("^([+-]?\\d*)(?:\\.(\\d*))?(?:[eE]([+-]?\\d+))?$",!0,!1,!1,!1))
w($,"ffe","ef6",()=>A.eHR(A.eps(0),0))
w($,"fnj","eE2",()=>D.R.ur(D.aZ,C.D("L<p>")))
v($,"fo4","egv",()=>{var u=",",t="\xa0",s="%",r="0",q="+",p="-",o="E",n="\u2030",m="\u221e",l="NaN",k="#,##0.###",j="#E0",i="#,##0%",h="\xa4#,##0.00",g=".",f="\u200e+",e="\u200e-",d="\u0644\u064a\u0633\xa0\u0631\u0642\u0645\u064b\u0627",a0="\u200f#,##0.00\xa0\xa4;\u200f-#,##0.00\xa0\xa4",a1="#,##,##0.###",a2="#,##,##0%",a3="\xa4\xa0#,##,##0.00",a4="INR",a5="#,##0.00\xa0\xa4",a6="#,##0\xa0%",a7="EUR",a8="USD",a9="\xa4\xa0#,##0.00",b0="\xa4\xa0#,##0.00;\xa4-#,##0.00",b1="CHF",b2="\xa4#,##,##0.00",b3="\u2212",b4="\xd710^",b5="[#E0]",b6="\u200f#,##0.00\xa0\u200f\xa4;\u200f-#,##0.00\xa0\u200f\xa4",b7="#,##0.00\xa0\xa4;-#,##0.00\xa0\xa4"
return C.a7(["af",A.cC(h,k,u,"ZAR",o,t,m,p,"af",l,s,i,n,q,j,r),"am",A.cC(h,k,g,"ETB",o,u,m,p,"am","\u1260\u1241\u1325\u122d\xa0\u120a\u1308\u1208\u133d\xa0\u12e8\u121b\u12ed\u127d\u120d",s,i,n,q,j,r),"ar",A.cC(a0,k,g,"EGP",o,u,m,e,"ar",d,"\u200e%\u200e",i,n,f,j,r),"ar_DZ",A.cC(a0,k,u,"DZD",o,g,m,e,"ar_DZ",d,"\u200e%\u200e",i,n,f,j,r),"ar_EG",A.cC("\u200f#,##0.00\xa0\xa4",k,"\u066b","EGP","\u0623\u0633","\u066c",m,"\u061c-","ar_EG",d,"\u066a\u061c",i,"\u0609","\u061c+",j,"\u0660"),"as",A.cC(a3,a1,g,a4,o,u,m,p,"as",l,s,a2,n,q,j,"\u09e6"),"az",A.cC(a5,k,u,"AZN",o,g,m,p,"az",l,s,i,n,q,j,r),"be",A.cC(a5,k,u,"BYN",o,t,m,p,"be",l,s,a6,n,q,j,r),"bg",A.cC(a5,k,u,a7,o,t,m,p,"bg",l,s,i,n,q,j,r),"bm",A.cC(h,k,g,"XOF",o,u,m,p,"bm",l,s,i,n,q,j,r),"bn",A.cC("#,##,##0.00\xa4",a1,g,"BDT",o,u,m,p,"bn",l,s,i,n,q,j,"\u09e6"),"br",A.cC(a5,k,u,a7,o,t,m,p,"br",l,s,a6,n,q,j,r),"bs",A.cC(a5,k,u,"BAM",o,g,m,p,"bs",l,s,i,n,q,j,r),"ca",A.cC(a5,k,u,a7,o,g,m,p,"ca",l,s,a6,n,q,j,r),"chr",A.cC(h,k,g,a8,o,u,m,p,"chr",l,s,i,n,q,j,r),"cs",A.cC(a5,k,u,"CZK",o,t,m,p,"cs",l,s,a6,n,q,j,r),"cy",A.cC(h,k,g,"GBP",o,u,m,p,"cy",l,s,i,n,q,j,r),"da",A.cC(a5,k,u,"DKK",o,g,m,p,"da",l,s,a6,n,q,j,r),"de",A.cC(a5,k,u,a7,o,g,m,p,"de",l,s,a6,n,q,j,r),"de_AT",A.cC(a9,k,u,a7,o,t,m,p,"de_AT",l,s,a6,n,q,j,r),"de_CH",A.cC(b0,k,g,b1,o,"'",m,p,"de_CH",l,s,i,n,q,j,r),"el",A.cC(a5,k,u,a7,"e",g,m,p,"el",l,s,i,n,q,j,r),"en",A.cC(h,k,g,a8,o,u,m,p,"en",l,s,i,n,q,j,r),"en_AU",A.cC(h,k,g,"AUD","e",u,m,p,"en_AU",l,s,i,n,q,j,r),"en_CA",A.cC(h,k,g,"CAD",o,u,m,p,"en_CA",l,s,i,n,q,j,r),"en_GB",A.cC(h,k,g,"GBP",o,u,m,p,"en_GB",l,s,i,n,q,j,r),"en_IE",A.cC(h,k,g,a7,o,u,m,p,"en_IE",l,s,i,n,q,j,r),"en_IN",A.cC(b2,a1,g,a4,o,u,m,p,"en_IN",l,s,a2,n,q,j,r),"en_MY",A.cC(h,k,g,"MYR",o,u,m,p,"en_MY",l,s,i,n,q,j,r),"en_NZ",A.cC(h,k,g,"NZD",o,u,m,p,"en_NZ",l,s,i,n,q,j,r),"en_SG",A.cC(h,k,g,"SGD",o,u,m,p,"en_SG",l,s,i,n,q,j,r),"en_US",A.cC(h,k,g,a8,o,u,m,p,"en_US",l,s,i,n,q,j,r),"en_ZA",A.cC(h,k,u,"ZAR",o,t,m,p,"en_ZA",l,s,i,n,q,j,r),"es",A.cC(a5,k,u,a7,o,g,m,p,"es",l,s,a6,n,q,j,r),"es_419",A.cC(h,k,g,"MXN",o,u,m,p,"es_419",l,s,i,n,q,j,r),"es_ES",A.cC(a5,k,u,a7,o,g,m,p,"es_ES",l,s,a6,n,q,j,r),"es_MX",A.cC(h,k,g,"MXN",o,u,m,p,"es_MX",l,s,i,n,q,j,r),"es_US",A.cC(h,k,g,a8,o,u,m,p,"es_US",l,s,i,n,q,j,r),"et",A.cC(a5,k,u,a7,b4,t,m,b3,"et",l,s,i,n,q,j,r),"eu",A.cC(a5,k,u,a7,o,g,m,b3,"eu",l,s,"%\xa0#,##0",n,q,j,r),"fa",A.cC("\u200e\xa4#,##0.00",k,"\u066b","IRR","\xd7\u06f1\u06f0^","\u066c",m,"\u200e\u2212","fa","\u0646\u0627\u0639\u062f\u062f","\u066a",i,"\u0609",f,j,"\u06f0"),"fi",A.cC(a5,k,u,a7,o,t,m,b3,"fi","ep\xe4luku",s,a6,n,q,j,r),"fil",A.cC(h,k,g,"PHP",o,u,m,p,"fil",l,s,i,n,q,j,r),"fr",A.cC(a5,k,u,a7,o,"\u202f",m,p,"fr",l,s,a6,n,q,j,r),"fr_CA",A.cC(a5,k,u,"CAD",o,t,m,p,"fr_CA",l,s,a6,n,q,j,r),"fr_CH",A.cC(a5,k,u,b1,o,"\u202f",m,p,"fr_CH",l,s,i,n,q,j,r),"fur",A.cC(a9,k,u,a7,o,g,m,p,"fur",l,s,i,n,q,j,r),"ga",A.cC(h,k,g,a7,o,u,m,p,"ga","Nuimh",s,i,n,q,j,r),"gl",A.cC(a5,k,u,a7,o,g,m,p,"gl",l,s,a6,n,q,j,r),"gsw",A.cC(a5,k,g,b1,o,"'",m,b3,"gsw",l,s,a6,n,q,j,r),"gu",A.cC(b2,a1,g,a4,o,u,m,p,"gu",l,s,a2,n,q,b5,r),"haw",A.cC(h,k,g,a8,o,u,m,p,"haw",l,s,i,n,q,j,r),"he",A.cC(b6,k,g,"ILS",o,u,m,e,"he",l,s,i,n,f,j,r),"hi",A.cC(b2,a1,g,a4,o,u,m,p,"hi",l,s,a2,n,q,b5,r),"hr",A.cC(a5,k,u,a7,o,g,m,b3,"hr",l,s,a6,n,q,j,r),"hu",A.cC(a5,k,u,"HUF",o,t,m,p,"hu",l,s,i,n,q,j,r),"hy",A.cC(a5,k,u,"AMD",o,t,m,p,"hy","\u0548\u0579\u0539",s,i,n,q,j,r),"id",A.cC(h,k,u,"IDR",o,g,m,p,"id",l,s,i,n,q,j,r),"in",A.cC(h,k,u,"IDR",o,g,m,p,"in",l,s,i,n,q,j,r),"is",A.cC(a5,k,u,"ISK",o,g,m,p,"is",l,s,i,n,q,j,r),"it",A.cC(a5,k,u,a7,o,g,m,p,"it",l,s,i,n,q,j,r),"it_CH",A.cC(b0,k,g,b1,o,"'",m,p,"it_CH",l,s,i,n,q,j,r),"iw",A.cC(b6,k,g,"ILS",o,u,m,e,"iw",l,s,i,n,f,j,r),"ja",A.cC(h,k,g,"JPY",o,u,m,p,"ja",l,s,i,n,q,j,r),"ka",A.cC(a5,k,u,"GEL",o,t,m,p,"ka","\u10d0\u10e0\xa0\u10d0\u10e0\u10d8\u10e1\xa0\u10e0\u10d8\u10ea\u10ee\u10d5\u10d8",s,i,n,q,j,r),"kk",A.cC(a5,k,u,"KZT",o,t,m,p,"kk","\u0441\u0430\u043d\xa0\u0435\u043c\u0435\u0441",s,i,n,q,j,r),"km",A.cC("#,##0.00\xa4",k,g,"KHR",o,u,m,p,"km",l,s,i,n,q,j,r),"kn",A.cC(h,k,g,a4,o,u,m,p,"kn",l,s,i,n,q,j,r),"ko",A.cC(h,k,g,"KRW",o,u,m,p,"ko",l,s,i,n,q,j,r),"ky",A.cC(a5,k,u,"KGS",o,t,m,p,"ky","\u0441\u0430\u043d\xa0\u044d\u043c\u0435\u0441",s,i,n,q,j,r),"ln",A.cC(a5,k,u,"CDF",o,g,m,p,"ln",l,s,i,n,q,j,r),"lo",A.cC("\xa4#,##0.00;\xa4-#,##0.00",k,u,"LAK",o,g,m,p,"lo","\u0e9a\u0ecd\u0ec8\u200b\u0ec1\u0ea1\u0ec8\u0e99\u200b\u0ec2\u0e95\u200b\u0ec0\u0ea5\u0e81",s,i,n,q,"#",r),"lt",A.cC(a5,k,u,a7,b4,t,m,b3,"lt",l,s,a6,n,q,j,r),"lv",A.cC(a5,k,u,a7,o,t,m,p,"lv","NS",s,i,n,q,j,r),"mg",A.cC(h,k,g,"MGA",o,u,m,p,"mg",l,s,i,n,q,j,r),"mk",A.cC(a5,k,u,"MKD",o,g,m,p,"mk",l,s,a6,n,q,j,r),"ml",A.cC(h,a1,g,a4,o,u,m,p,"ml",l,s,i,n,q,j,r),"mn",A.cC(a9,k,g,"MNT",o,u,m,p,"mn",l,s,i,n,q,j,r),"mr",A.cC(h,a1,g,a4,o,u,m,p,"mr",l,s,i,n,q,b5,"\u0966"),"ms",A.cC(h,k,g,"MYR",o,u,m,p,"ms",l,s,i,n,q,j,r),"mt",A.cC(h,k,g,a7,o,u,m,p,"mt",l,s,i,n,q,j,r),"my",A.cC(a5,k,g,"MMK",o,u,m,p,"my","\u1002\u100f\u1014\u103a\u1038\u1019\u101f\u102f\u1010\u103a\u101e\u1031\u102c",s,i,n,q,j,"\u1040"),"nb",A.cC(b7,k,u,"NOK",o,t,m,b3,"nb",l,s,a6,n,q,j,r),"ne",A.cC(a3,a1,g,"NPR",o,u,m,p,"ne",l,s,a2,n,q,j,"\u0966"),"nl",A.cC("\xa4\xa0#,##0.00;\xa4\xa0-#,##0.00",k,u,a7,o,g,m,p,"nl",l,s,i,n,q,j,r),"no",A.cC(b7,k,u,"NOK",o,t,m,b3,"no",l,s,a6,n,q,j,r),"no_NO",A.cC(b7,k,u,"NOK",o,t,m,b3,"no_NO",l,s,a6,n,q,j,r),"nyn",A.cC(h,k,g,"UGX",o,u,m,p,"nyn",l,s,i,n,q,j,r),"or",A.cC(h,a1,g,a4,o,u,m,p,"or",l,s,i,n,q,j,r),"pa",A.cC(b2,a1,g,a4,o,u,m,p,"pa",l,s,a2,n,q,b5,r),"pl",A.cC(a5,k,u,"PLN",o,t,m,p,"pl",l,s,i,n,q,j,r),"ps",A.cC("\xa4#,##0.00;(\xa4#,##0.00)",k,"\u066b","AFN","\xd7\u06f1\u06f0^","\u066c",m,"\u200e-\u200e","ps",l,"\u066a",i,"\u0609","\u200e+\u200e",j,"\u06f0"),"pt",A.cC(a9,k,u,"BRL",o,g,m,p,"pt",l,s,i,n,q,j,r),"pt_BR",A.cC(a9,k,u,"BRL",o,g,m,p,"pt_BR",l,s,i,n,q,j,r),"pt_PT",A.cC(a5,k,u,a7,o,t,m,p,"pt_PT",l,s,i,n,q,j,r),"ro",A.cC(a5,k,u,"RON",o,g,m,p,"ro",l,s,a6,n,q,j,r),"ru",A.cC(a5,k,u,"RUB",o,t,m,p,"ru","\u043d\u0435\xa0\u0447\u0438\u0441\u043b\u043e",s,a6,n,q,j,r),"si",A.cC(h,k,g,"LKR",o,u,m,p,"si",l,s,i,n,q,"#",r),"sk",A.cC(a5,k,u,a7,"e",t,m,p,"sk",l,s,a6,n,q,j,r),"sl",A.cC(a5,k,u,a7,"e",g,m,b3,"sl",l,s,a6,n,q,j,r),"sq",A.cC(a5,k,u,"ALL",o,t,m,p,"sq",l,s,i,n,q,j,r),"sr",A.cC(a5,k,u,"RSD",o,g,m,p,"sr",l,s,i,n,q,j,r),"sr_Latn",A.cC(a5,k,u,"RSD",o,g,m,p,"sr_Latn",l,s,i,n,q,j,r),"sv",A.cC(a5,k,u,"SEK",b4,t,m,b3,"sv",l,s,a6,n,q,j,r),"sw",A.cC(a9,k,g,"TZS",o,u,m,p,"sw",l,s,i,n,q,j,r),"ta",A.cC(b2,a1,g,a4,o,u,m,p,"ta",l,s,a2,n,q,j,r),"te",A.cC(b2,a1,g,a4,o,u,m,p,"te",l,s,i,n,q,j,r),"th",A.cC(h,k,g,"THB",o,u,m,p,"th",l,s,i,n,q,j,r),"tl",A.cC(h,k,g,"PHP",o,u,m,p,"tl",l,s,i,n,q,j,r),"tr",A.cC(h,k,u,"TRY",o,g,m,p,"tr",l,s,"%#,##0",n,q,j,r),"uk",A.cC(a5,k,u,"UAH","\u0415",t,m,p,"uk",l,s,i,n,q,j,r),"ur",A.cC(h,k,g,"PKR",o,u,m,e,"ur",l,s,i,n,f,j,r),"uz",A.cC(a5,k,u,"UZS",o,t,m,p,"uz","son\xa0emas",s,i,n,q,j,r),"vi",A.cC(a5,k,u,"VND",o,g,m,p,"vi",l,s,i,n,q,j,r),"zh",A.cC(h,k,g,"CNY",o,u,m,p,"zh",l,s,i,n,q,j,r),"zh_CN",A.cC(h,k,g,"CNY",o,u,m,p,"zh_CN",l,s,i,n,q,j,r),"zh_HK",A.cC(h,k,g,"HKD",o,u,m,p,"zh_HK","\u975e\u6578\u503c",s,i,n,q,j,r),"zh_TW",A.cC(h,k,g,"TWD",o,u,m,p,"zh_TW","\u975e\u6578\u503c",s,i,n,q,j,r),"zu",A.cC(h,k,g,"ZAR",o,u,m,p,"zu",l,s,i,n,q,j,r)],x.N,C.D("Zg"))})
w($,"fnG","eE9",()=>C.a7(["ADP",0,"AFN",0,"ALL",0,"AMD",2,"BHD",3,"BIF",0,"BYN",2,"BYR",0,"CAD",2,"CHF",2,"CLF",4,"CLP",0,"COP",0,"CRC",2,"CZK",2,"DEFAULT",2,"DJF",0,"DKK",2,"ESP",0,"GNF",0,"GYD",2,"HUF",0,"IDR",0,"IQD",0,"IRR",0,"ISK",0,"ITL",0,"JOD",3,"JPY",0,"KMF",0,"KPW",0,"KRW",0,"KWD",3,"LAK",0,"LBP",0,"LUF",0,"LYD",3,"MGA",0,"MGF",0,"MMK",0,"MNT",2,"MRO",0,"MUR",2,"NOK",2,"OMR",3,"PKR",0,"PYG",0,"RSD",0,"RWF",0,"SEK",2,"SLE",2,"SLL",0,"SOS",0,"STD",0,"SYP",0,"TMM",0,"TND",3,"TRL",0,"TWD",2,"TZS",2,"UGX",0,"UYI",0,"UYW",4,"UZS",2,"VEF",2,"VND",0,"VUV",0,"XAD",2,"XAF",0,"XAU",2,"XOF",0,"XPF",0,"YER",0,"ZMK",0,"ZWD",0],x.N,x.S))
w($,"fnr","egp",()=>48)
w($,"fof","eEm",()=>{var u=x.N
return C.a7(["AFN","Af.","TOP","T$","MGA","Ar","THB","\u0e3f","PAB","B/.","ETB","Birr","VEF","Bs","BOB","Bs","GHS","GH\u20b5","CRC","\u20a1","NIO","C$","GMD","GMD","MKD","din","BHD","din","DZD","din","IQD","din","JOD","din","KWD","din","LYD","din","RSD","din","TND","din","AED","dh","MAD","dh","STD","Db","BSD","$","FJD","$","GYD","$","KYD","$","LRD","$","SBD","$","SRD","$","AUD","$","BBD","$","BMD","$","BND","$","BZD","$","CAD","$","HKD","$","JMD","$","NAD","$","NZD","$","SGD","$","TTD","$","TWD","NT$","USD","$","XCD","$","VND","\u20ab","AMD","Dram","CVE","$","EUR","\u20ac","AWG","Afl.","HUF","Ft","BIF","FBu","CDF","FrCD","CHF","CHF","DJF","Fdj","GNF","FG","RWF","RF","XOF","CFA","XPF","FCFP","KMF","CF","XAF","FCFA","HTG","HTG","PYG","Gs","UAH","\u20b4","PGK","PGK","LAK","\u20ad","CZK","K\u010d","SEK","kr","ISK","kr","DKK","kr","NOK","kr","HRK","kn","MWK","MWK","ZMK","ZWK","AOA","Kz","MMK","K","GEL","GEL","LVL","Ls","ALL","Lek","HNL","L","SLL","SLL","MDL","MDL","RON","RON","BGN","lev","SZL","SZL","TRY","\u20ba","LTL","Lt","LSL","LSL","AZN","man.","BAM","KM","MZN","MTn","NGN","\u20a6","ERN","Nfk","BTN","Nu.","MRO","MRO","MOP","MOP","CUP","$","CUC","$","ARS","$","CLF","UF","CLP","$","COP","$","DOP","$","MXN","$","PHP","\u20b1","UYU","$","FKP","\xa3","GIP","\xa3","SHP","\xa3","EGP","E\xa3","LBP","L\xa3","SDG","SDG","SSP","SSP","GBP","\xa3","SYP","\xa3","BWP","P","GTQ","Q","ZAR","R","BRL","R$","OMR","Rial","QAR","Riyal","YER","Rial","IRR","Rial","KHR","Riel","MYR","RM","SAR","Riyal","BYR","BYR","RUB","\u20bd","MUR","Rs","SCR","SCR","LKR","Rs","NPR","Rs","INR","\u20b9","PKR","Rs","IDR","Rp","ILS","\u20aa","KES","Ksh","SOS","SOS","TZS","TSh","UGX","UGX","PEN","S/","KGS","KGS","UZS","so\u02bcm","TJS","Som","BDT","\u09f3","WST","WST","KZT","\u20b8","MNT","\u20ae","VUV","VUV","KPW","\u20a9","KRW","\u20a9","JPY","\xa5","CNY","\xa5","PLN","z\u0142","MVR","Rf","NLG","NAf","ZMW","ZK","ANG","\u0192","TMT","TMT"],u,u)})
w($,"fhs","e5E",()=>C.a5y(2,52))
w($,"fhr","eAv",()=>D.k.eu(C.a5t($.e5E())/C.a5t(10)))
w($,"flP","eg7",()=>C.a5t(10))
w($,"flQ","eD6",()=>C.a5t(10))
w($,"fo8","egw",()=>C.a7(["en_ISO",A.mI(),"af",A.ky(),"am",A.Vz(),"ar",A.eed(),"ar_DZ",A.eed(),"ar_EG",A.eed(),"as",A.Vz(),"az",A.ky(),"be",A.f9L(),"bg",A.ky(),"bm",A.rZ(),"bn",A.Vz(),"br",A.f9M(),"bs",A.e3a(),"ca",A.e3b(),"chr",A.ky(),"cs",A.exn(),"cy",A.f9N(),"da",A.f9O(),"de",A.mI(),"de_AT",A.mI(),"de_CH",A.mI(),"el",A.ky(),"en",A.mI(),"en_AU",A.mI(),"en_CA",A.mI(),"en_GB",A.mI(),"en_IE",A.mI(),"en_IN",A.mI(),"en_MY",A.mI(),"en_NZ",A.mI(),"en_SG",A.mI(),"en_US",A.mI(),"en_ZA",A.mI(),"es",A.b7F(),"es_419",A.b7F(),"es_ES",A.b7F(),"es_MX",A.b7F(),"es_US",A.b7F(),"et",A.mI(),"eu",A.ky(),"fa",A.Vz(),"fi",A.mI(),"fil",A.exm(),"fr",A.eee(),"fr_CA",A.eee(),"fr_CH",A.eee(),"fur",A.ky(),"ga",A.f9Q(),"gl",A.mI(),"gsw",A.ky(),"gu",A.Vz(),"haw",A.ky(),"he",A.exo(),"hi",A.Vz(),"hr",A.e3a(),"hu",A.ky(),"hy",A.f9P(),"id",A.rZ(),"in",A.rZ(),"is",A.f9R(),"it",A.e3b(),"it_CH",A.e3b(),"iw",A.exo(),"ja",A.rZ(),"ka",A.ky(),"kk",A.ky(),"km",A.rZ(),"kn",A.Vz(),"ko",A.rZ(),"ky",A.ky(),"ln",A.eec(),"lo",A.rZ(),"lt",A.f9S(),"lv",A.f9T(),"mg",A.eec(),"mk",A.f9U(),"ml",A.ky(),"mn",A.ky(),"mr",A.ky(),"ms",A.rZ(),"mt",A.f9W(),"my",A.rZ(),"nb",A.ky(),"ne",A.ky(),"nl",A.mI(),"no",A.ky(),"no_NO",A.ky(),"nyn",A.ky(),"or",A.ky(),"pa",A.eec(),"pl",A.f9X(),"ps",A.ky(),"pt",A.exp(),"pt_BR",A.exp(),"pt_PT",A.e3b(),"ro",A.f9V(),"ru",A.exq(),"si",A.f9Y(),"sk",A.exn(),"sl",A.f9Z(),"sq",A.ky(),"sr",A.e3a(),"sr_Latn",A.e3a(),"sv",A.mI(),"sw",A.mI(),"ta",A.ky(),"te",A.ky(),"th",A.rZ(),"tl",A.exm(),"tr",A.ky(),"uk",A.exq(),"ur",A.mI(),"uz",A.ky(),"vi",A.rZ(),"zh",A.rZ(),"zh_CN",A.rZ(),"zh_HK",A.rZ(),"zh_TW",A.rZ(),"zu",A.Vz(),"default",A.rZ()],x.N,C.D("yT()")))
w($,"fnP","eEd",()=>C.a7(["date-time",new A.e_3(),"date",A.f6w(),"time",A.f6x(),"email",A.f5M(),"ipv4",new A.e_4(),"ipv6",new A.e_5()],x.N,C.D("C(c)")))
w($,"fnI","b8o",()=>D.kE.gKY())
w($,"fnJ","eEb",()=>D.kE.gaVJ(D.kE))})()};
(a=>{a["dIR3auaEuJihv612x0FKJ8CCD3s="]=a.current})($__dart_deferred_initializers__);