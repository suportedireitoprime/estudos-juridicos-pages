((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
btL(d){var x,w=d.d,v=$.YC.H(0,w)
if(v!=null){$.YC.n(0,w,v)
if(new A.aD(Date.now(),0,!1).c7(v.a).a>=18e8)new B.btM(d).$0()
return v.b}x=new B.btN(d).$0()
$.YC.n(0,w,new A.W(new A.aD(Date.now(),0,!1),x))
return x},
YD(d){var x=0,w=A.m(y.p),v,u,t,s,r,q
var $async$YD=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:t=d.d
s=d.r
x=3
return A.b(G.AN("vade_mecum_artigos_v2/"+E.avO(t,s)),$async$YD)
case 3:r=f
if(y.i.b(r)&&J.c_(r)){D.HA(d.a,t,s)
t=J.fs(r,y.B)
t=A.eO(t,new B.btJ(),t.$ti.i("M.E"),y.y)
t=A.I(t,A.N(t).i("M.E"))
v=B.e8u(t)
x=1
break}x=4
return A.b(B.btI(d),$async$YD)
case 4:u=f
if(J.c_(u)){D.HA(d.a,t,s)
v=u
x=1
break}q=B
x=5
return A.b(D.HA(d.a,t,s),$async$YD)
case 5:v=q.e8u(f)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$YD,w)},
btI(d){return B.eL7(d)},
eL7(d){var x=0,w=A.m(y.p),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$btI=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b($.oP().uA("assets/leis/"+d.d+".json"),$async$btI)
case 7:s=f
r=C.R.bw(0,s,null)
if(!y.B.b(r)){v=C.aj
x=1
break}q=J.r(r,"artigos")
n=y.i
if(!n.b(q)){v=C.aj
x=1
break}p=A.a([],y.k)
for(m=J.af(q),l=y.w,k=y.b;m.t();){o=m.gC(m)
if(n.b(o)&&J.am(o)>=3)J.b6(p,A.a7(["numero",A.n(J.r(o,0)),"epigrafe",A.n(J.r(o,1)),"texto",A.n(J.r(o,2))],l,k))}p=B.e8u(p)
v=p
x=1
break
u=2
x=6
break
case 4:u=3
i=t.pop()
v=C.aj
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$btI,w)},
e8u(d){var x,w,v,u,t,s,r,q,p,o,n,m=A.a([],y.q)
for(x=J.af(d),w=y.x,v="";x.t();){u=x.gC(x)
t=J.Q(u)
s=t.h(u,"epigrafe")
r=C.b.p(A.n(s==null?"":s))
s=t.h(u,"texto")
q=C.b.p(A.n(s==null?"":s))
s=t.h(u,"numero")
p=F.ex5(A.n(s==null?"":s),q)
if(p.length===0||q.length===0)continue
s=A.V("^\\d",!0,!1,!1,!1)
o=s.b.test(p)
u=t.h(u,"capitulo")
n=C.b.p(A.n(u==null?"":u))
if(n.length!==0)v=n
if(!o)v=C.c.a5(A.a(q.split("\n"),w)," \xb7 ")
u=o?"Art. "+p:p
m.push(new A.f_(u,r,q,o?v:""))}return m},
btM:function btM(d){this.a=d},
btN:function btN(d){this.a=d},
btJ:function btJ(){}},E,D,F,G
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[244],B)
E=c[278]
D=c[271]
F=c[254]
G=c[290]
var z=a.updateTypes([])
B.btM.prototype={
$0(){var x=0,w=A.m(y.F),v=this,u,t
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.YD(u),$async$$0)
case 2:t=e
if(J.c_(t))$.YC.n(0,u.d,new A.W(new A.aD(Date.now(),0,!1),A.dl(t,y.p)))
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:29}
B.btN.prototype={
$0(){var x=0,w=A.m(y.p),v,u=this,t,s
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.b(B.YD(t),$async$$0)
case 3:s=e
if(J.bB(s))$.YC.H(0,t.d)
v=s
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$0,w)},
$S:1553}
B.btJ.prototype={
$1(d){return A.bQ(d,y.w,y.b)},
$S:45};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.c3,[B.btM,B.btN])
w(B.btJ,A.bA)})()
var y=(function rtii(){var x=A.D
return{q:x("o<f_>"),k:x("o<U<c,@>>"),x:x("o<c>"),p:x("L<f_>"),i:x("L<@>"),y:x("U<c,@>"),B:x("U<@,@>"),F:x("bC"),w:x("c"),b:x("@")}})();(function staticFields(){$.YC=A.J(y.w,A.D("+(aD,a6<L<f_>>)"))})()};
(a=>{a["cDwm8i3mq1cPa+3MGbuxzm+BRP8="]=a.current})($__dart_deferred_initializers__);