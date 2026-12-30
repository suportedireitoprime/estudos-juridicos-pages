((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={b95:function b95(d,e){this.a=d
this.b=e},bhN:function bhN(d,e){this.a=d
this.b=e},
eNY(d,e,f,g,h,i){var y,x,w,v=1000,u=B.bhM(e,f,g,h,i,0,0,0),t=u.a,s=C.m.ag(d.LO(t).a.a.a,v),r=t-s,q=C.m.ag(d.LO(r).a.a.a,v),p=t-q
if(s!==q)if(s-q<0&&q!==C.m.ag(d.LO(p).a.a.a,v))p=r
y=B.cH(0,u.b,p,0,0).a
u=C.m.a3(y,v)
x=C.m.ag(y-u,v)
if(x<-864e13||x>864e13)B.az(B.fL(x,-864e13,864e13,"millisecondsSinceEpoch",null))
if(x===864e13&&u!==0)B.az(B.hK(u,"microsecond","Time including microseconds is outside valid range"))
u=new B.aL(x,u,!0)
x=u.d5()
w=d===$.a5D()
u=w?C.B5:d.LO(u.gdX()).a
return new A.vf(w?x:x.E(0,u.a),x,d,u)},
eNZ(d){var y=new B.aL(Date.now(),0,!1),x=y.d5(),w=d===$.a5D()
y=w?C.B5:d.LO(y.gdX()).a
return new A.vf(w?x:x.E(0,y.a),x,d,y)},
bTP(d,e){var y=(d instanceof A.vf?d.b:d).d5(),x=e===$.a5D(),w=x?C.B5:e.LO(d.gdX()).a
return new A.vf(x?y:y.E(0,w.a),y,e,w)},
eO_(d){var y=Math.abs(d),x=d<0?"-":""
if(y>=1000)return""+d
if(y>=100)return x+"0"+y
if(y>=10)return x+"00"+y
return x+"000"+y},
elz(d){if(d>=100)return""+d
if(d>=10)return"0"+d
return"00"+d},
a0i(d){if(d>=10)return""+d
return"0"+d},
vf:function vf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
B=c[0]
C=c[2]
A=a.updateHolder(c[92],A)
D=c[690]
A.b95.prototype={
P(){return"AndroidScheduleMode."+this.b}}
A.bhN.prototype={
P(){return"DateTimeComponents."+this.b}}
A.vf.prototype={
gdX(){return this.b.gdX()},
gaWo(){return this.c===$.a5D()},
d5(){var y=$.a5D()
return this.c===y?this:A.bTP(this.b,y)},
hT(){return this.c===$.dNh.c0()?this:A.bTP(this.b,$.dNh.c0())},
q(d){return this.bqp(!1)},
bqp(d){var y,x,w=this.d.a,v=this.a,u=A.eO_(v.ge9()),t=A.a0i(v.gej()),s=A.a0i(v.geE()),r=d?"T":" ",q=A.a0i(v.gW3()),p=A.a0i(v.gWB()),o=A.a0i(v.gadu()),n=A.elz(v.gare()),m=v.giR()===0?"":A.elz(v.giR())
if(this.c===$.a5D())return u+"-"+t+"-"+s+r+q+":"+p+":"+o+"."+n+m+"Z"
else{v=w.a
y=v<0?"-":"+"
x=C.m.ag((v>=0?w:new B.aS(0-v)).a,1e6)
return u+"-"+t+"-"+s+r+q+":"+p+":"+o+"."+n+m+y+A.a0i(C.m.ag(x,3600))+A.a0i(C.m.ag(C.m.a3(x,3600),60))}},
E(d,e){return A.bTP(this.b.E(0,e),this.c)},
cL(d){var y=d instanceof A.vf?d.b:d
return this.b.cL(y)},
u(d,e){var y
if(e==null)return!1
if(this!==e)y=e instanceof A.vf&&this.b.aqI(e.b)&&this.c.u(0,e.c)
else y=!0
return y},
oI(d){var y=d instanceof A.vf?d.b:d
return this.b.oI(y)},
hR(d){var y=d instanceof A.vf?d.b:d
return this.b.hR(y)},
aqI(d){var y=d instanceof A.vf?d.b:d
return this.b.aqI(y)},
ac(d,e){var y=e instanceof A.vf?e.b:e
return this.b.ac(0,y)},
gG(d){var y=this.b
return y.gG(y)},
ge9(){return this.a.ge9()},
gej(){return this.a.gej()},
geE(){return this.a.geE()},
gW3(){return this.a.gW3()},
gWB(){return this.a.gWB()},
gadu(){return this.a.gadu()},
gare(){return this.a.gare()},
giR(){return this.a.giR()},
gacW(){return this.a.gacW()},
$ifm:1,
$iaL:1}
var z=a.updateTypes([]);(function inheritance(){var y=a.inheritMany,x=a.inherit
y(B.eR,[A.b95,A.bhN])
x(A.vf,B.T)})()
B.bl(b.typeUniverse,JSON.parse('{"vf":{"aL":[],"fm":["aL"]}}'));(function constants(){D.aD5=new A.b95(4,"inexactAllowWhileIdle")
D.aNu=new B.b91()
D.aNF=new B.bgV()
D.an6=new B.bzX(D.aNu,D.aNF)})()};
(a=>{a["vrFuLbfTssv0mh5zv4MJ5iklWtc="]=a.current})($__dart_deferred_initializers__);