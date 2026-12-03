var kh=0,Hl=1,Gh=2;var Rr=0,Ir=1,Vh=2,Hs=3,Oi=0,un=1,$n=2,as=0,Ws=1,Wl=2,Xl=3,ql=4,Qn=5;var fn=100,Hh=101,Wh=102,Xh=103,qh=104,jn=200,In=201,Yh=202,Zh=203,Bn=204,vi=205,Kh=206,$h=207,Qh=208,jh=209,Jh=210,eu=211,tu=212,nu=213,iu=214,wa=0,Aa=1,Ea=2,Fs=3,Ta=4,Ca=5,Ra=6,Ia=7,to=0,su=1,ru=2,Jn=0,Yl=1,Zl=2,Kl=3,$l=4,Ql=5,jl=6,Jl=7;var ec=300,os=301,Xs=302,no=303,io=304,Pa=1e3,En=1001,La=1002,ct=1003,au=1004;var Pr=1005;var It=1006,so=1007;var zn=1008;var Nt=1009,tc=1010,nc=1011,qs=1012,ro=1013,Mn=1014,Pn=1015,kn=1016,ao=1017,oo=1018,ls=1020,ic=35902,sc=35899,rc=1021,ac=1022,Sn=1023,fi=1026,Mi=1027,cs=1028,lo=1029,Bi=1030,co=1031;var ho=1033,Lr=33776,Dr=33777,Nr=33778,Ur=33779,uo=35840,fo=35841,po=35842,mo=35843,go=36196,xo=37492,_o=37496,yo=37488,vo=37489,Fr=37490,Mo=37491,So=37808,bo=37809,wo=37810,Ao=37811,Eo=37812,To=37813,Co=37814,Ro=37815,Io=37816,Po=37817,Lo=37818,Do=37819,No=37820,Uo=37821,Fo=36492,Oo=36494,Bo=36495,zo=36283,ko=36284,Or=36285,Go=36286;var dr=2300,Da=2301,Sa=2302,Nl=2303,Ul=2400,Fl=2401,Ol=2402;var ou=3200;var Vo=0,lu=1,Ht="",_n="srgb",di="srgb-linear",pr="linear",lt="srgb";var ba=7680;var cu=519,hu=512,uu=513,fu=514,oc=515,du=516,pu=517,lc=518,cc=519,mu=35044;var hc="300 es",Tn=2e3,Os=2001;function td(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function nd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gu(){let i=mr("canvas");return i.style.display="block",i}var dh={},Bs=null;function uc(...i){let e="THREE."+i.shift();Bs?Bs("log",e,...i):console.log(e,...i)}function xu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=xu(i);let e="THREE."+i.shift();if(Bs)Bs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=xu(i);let e="THREE."+i.shift();if(Bs)Bs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function fr(...i){let e=i.join(" ");e in dh||(dh[e]=!0,ke(...i))}function _u(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var yu={[wa]:wa,[Ea]:Ra,[Ta]:Ta,[Fs]:Ca,[Aa]:Aa,[Ra]:Ea,[Ia]:Ia,[Ca]:Fs},Yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fl=Math.PI/180,Na=180/Math.PI;function Br(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function id(i,e){return(i%e+e)%e}function dl(i,e,t){return(1-t)*i+t*e}function vu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sd(i,e){if(e.constructor===Float32Array)return i;let t=fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function rd(i,e){if(e.constructor===Float32Array)return i;let t=fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var xc=class xc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xc.prototype.isVector2=!0;var He=xc,wt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],x=r[a+1],y=r[a+2],S=r[a+3];if(h!==S||l!==d||c!==x||u!==y){let m=l*d+c*x+u*y+h*S;m<0&&(d=-d,x=-x,y=-y,S=-S,m=-m);let p=1-o;if(m<.9995){let M=Math.acos(m),b=Math.sin(M);p=Math.sin(p*M)/b,o=Math.sin(o*M)/b,l=l*p+d*o,c=c*p+x*o,u=u*p+y*o,h=h*p+S*o}else{l=l*p+d*o,c=c*p+x*o,u=u*p+y*o,h=h*p+S*o;let M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],x=r[a+2],y=r[a+3];return e[t]=o*y+u*h+l*x-c*d,e[t+1]=l*y+u*d+c*h-o*x,e[t+2]=c*y+u*x+o*d-l*h,e[t+3]=u*y-o*h-l*d-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),x=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*x*y,this._y=c*x*h-d*u*y,this._z=c*u*y+d*x*h,this._w=c*u*h-d*x*y;break;case"YXZ":this._x=d*u*h+c*x*y,this._y=c*x*h-d*u*y,this._z=c*u*y-d*x*h,this._w=c*u*h+d*x*y;break;case"ZXY":this._x=d*u*h-c*x*y,this._y=c*x*h+d*u*y,this._z=c*u*y+d*x*h,this._w=c*u*h-d*x*y;break;case"ZYX":this._x=d*u*h-c*x*y,this._y=c*x*h+d*u*y,this._z=c*u*y-d*x*h,this._w=c*u*h+d*x*y;break;case"YZX":this._x=d*u*h+c*x*y,this._y=c*x*h+d*u*y,this._z=c*u*y-d*x*h,this._w=c*u*h-d*x*y;break;case"XZY":this._x=d*u*h-c*x*y,this._y=c*x*h-d*u*y,this._z=c*u*y+d*x*h,this._w=c*u*h+d*x*y;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let x=.5/Math.sqrt(d+1);this._w=.25/x,this._x=(u-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(n>o&&n>h){let x=2*Math.sqrt(1+n-o-h);this._w=(u-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>h){let x=2*Math.sqrt(1+o-n-h);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+u)/x}else{let x=2*Math.sqrt(1+h-n-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+u)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_c=class _c{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ph.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pl.copy(this).projectOnVector(e),this.sub(pl)}reflect(e){return this.sub(pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_c.prototype.isVector3=!0;var W=_c,pl=new W,ph=new wt,yc=class yc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],x=n[5],y=n[8],S=s[0],m=s[3],p=s[6],M=s[1],b=s[4],v=s[7],w=s[2],g=s[5],f=s[8];return r[0]=a*S+o*M+l*w,r[3]=a*m+o*b+l*g,r[6]=a*p+o*v+l*f,r[1]=c*S+u*M+h*w,r[4]=c*m+u*b+h*g,r[7]=c*p+u*v+h*f,r[2]=d*S+x*M+y*w,r[5]=d*m+x*b+y*g,r[8]=d*p+x*v+y*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,x=c*r-a*l,y=t*h+n*d+s*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/y;return e[0]=h*S,e[1]=(s*c-u*n)*S,e[2]=(o*n-s*a)*S,e[3]=d*S,e[4]=(u*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=x*S,e[7]=(n*l-c*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ml.makeScale(e,t)),this}rotate(e){return fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ml.makeRotation(-e)),this}translate(e,t){return fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};yc.prototype.isMatrix3=!0;var We=yc,ml=new We,mh=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gh=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ad(){let i={enabled:!0,workingColorSpace:di,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===lt&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ht?pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[di]:{primaries:e,whitePoint:n,transfer:pr,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}var $e=ad();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ms,Ua=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ms===void 0&&(Ms=mr("canvas")),Ms.width=e.width,Ms.height=e.height;let s=Ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},od=0,zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Br(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(gl(s[a].image)):r.push(gl(s[a]))}else r=gl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function gl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var ld=0,xl=new W,ln=class i extends Yn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=En,s=En,r=It,a=zn,o=Sn,l=Nt,c=i.DEFAULT_ANISOTROPY,u=Ht){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Br(),this.name="",this.source=new zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xl).x}get height(){return this.source.getSize(xl).y}get depth(){return this.source.getSize(xl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ec)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pa:e.x=e.x-Math.floor(e.x);break;case En:e.x=e.x<0?0:1;break;case La:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pa:e.y=e.y-Math.floor(e.y);break;case En:e.y=e.y<0?0:1;break;case La:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=ec;ln.DEFAULT_ANISOTROPY=1;var vc=class vc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],x=l[5],y=l[9],S=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-S)<.01&&Math.abs(y-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+S)<.1&&Math.abs(y+m)<.1&&Math.abs(c+x+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(x+1)/2,w=(p+1)/2,g=(u+d)/4,f=(h+S)/4,_=(y+m)/4;return b>v&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=g/n,r=f/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=g/s,r=_/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=f/r,s=_/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-y)*(m-y)+(h-S)*(h-S)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(m-y)/M,this.y=(h-S)/M,this.z=(d-u)/M,this.w=Math.acos((c+x+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vc.prototype.isVector4=!0;var pt=vc,Fa=class extends Yn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:It,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:It,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends Fa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gr=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ct,this.minFilter=ct,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ct,this.minFilter=ct,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var eo=class eo{constructor(e,t,n,s,r,a,o,l,c,u,h,d,x,y,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,d,x,y,S,m)}set(e,t,n,s,r,a,o,l,c,u,h,d,x,y,S,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=x,p[7]=y,p[11]=S,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new eo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ss.setFromMatrixColumn(e,0).length(),r=1/Ss.setFromMatrixColumn(e,1).length(),a=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,x=a*h,y=o*u,S=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=x+y*c,t[5]=d-S*c,t[9]=-o*l,t[2]=S-d*c,t[6]=y+x*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,x=l*h,y=c*u,S=c*h;t[0]=d+S*o,t[4]=y*o-x,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=x*o-y,t[6]=S+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,x=l*h,y=c*u,S=c*h;t[0]=d-S*o,t[4]=-a*h,t[8]=y+x*o,t[1]=x+y*o,t[5]=a*u,t[9]=S-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,x=a*h,y=o*u,S=o*h;t[0]=l*u,t[4]=y*c-x,t[8]=d*c+S,t[1]=l*h,t[5]=S*c+d,t[9]=x*c-y,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,x=a*c,y=o*l,S=o*c;t[0]=l*u,t[4]=S-d*h,t[8]=y*h+x,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=x*h+y,t[10]=d-S*h}else if(e.order==="XZY"){let d=a*l,x=a*c,y=o*l,S=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+S,t[5]=a*u,t[9]=x*h-y,t[2]=y*h-x,t[6]=o*u,t[10]=S*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cd,e,hd)}lookAt(e,t,n){let s=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Ti.crossVectors(n,gn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Ti.crossVectors(n,gn)),Ti.normalize(),Jr.crossVectors(gn,Ti),s[0]=Ti.x,s[4]=Jr.x,s[8]=gn.x,s[1]=Ti.y,s[5]=Jr.y,s[9]=gn.y,s[2]=Ti.z,s[6]=Jr.z,s[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],x=n[13],y=n[2],S=n[6],m=n[10],p=n[14],M=n[3],b=n[7],v=n[11],w=n[15],g=s[0],f=s[4],_=s[8],A=s[12],E=s[1],C=s[5],P=s[9],k=s[13],I=s[2],F=s[6],L=s[10],O=s[14],X=s[3],U=s[7],Q=s[11],J=s[15];return r[0]=a*g+o*E+l*I+c*X,r[4]=a*f+o*C+l*F+c*U,r[8]=a*_+o*P+l*L+c*Q,r[12]=a*A+o*k+l*O+c*J,r[1]=u*g+h*E+d*I+x*X,r[5]=u*f+h*C+d*F+x*U,r[9]=u*_+h*P+d*L+x*Q,r[13]=u*A+h*k+d*O+x*J,r[2]=y*g+S*E+m*I+p*X,r[6]=y*f+S*C+m*F+p*U,r[10]=y*_+S*P+m*L+p*Q,r[14]=y*A+S*k+m*O+p*J,r[3]=M*g+b*E+v*I+w*X,r[7]=M*f+b*C+v*F+w*U,r[11]=M*_+b*P+v*L+w*Q,r[15]=M*A+b*k+v*O+w*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],x=e[14],y=e[3],S=e[7],m=e[11],p=e[15],M=l*x-c*d,b=o*x-c*h,v=o*d-l*h,w=a*x-c*u,g=a*d-l*u,f=a*h-o*u;return t*(S*M-m*b+p*v)-n*(y*M-m*w+p*g)+s*(y*b-S*w+p*f)-r*(y*v-S*g+m*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],x=e[11],y=e[12],S=e[13],m=e[14],p=e[15],M=t*o-n*a,b=t*l-s*a,v=t*c-r*a,w=n*l-s*o,g=n*c-r*o,f=s*c-r*l,_=u*S-h*y,A=u*m-d*y,E=u*p-x*y,C=h*m-d*S,P=h*p-x*S,k=d*p-x*m,I=M*k-b*P+v*C+w*E-g*A+f*_;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/I;return e[0]=(o*k-l*P+c*C)*F,e[1]=(s*P-n*k-r*C)*F,e[2]=(S*f-m*g+p*w)*F,e[3]=(d*g-h*f-x*w)*F,e[4]=(l*E-a*k-c*A)*F,e[5]=(t*k-s*E+r*A)*F,e[6]=(m*v-y*f-p*b)*F,e[7]=(u*f-d*v+x*b)*F,e[8]=(a*P-o*E+c*_)*F,e[9]=(n*E-t*P-r*_)*F,e[10]=(y*g-S*v+p*M)*F,e[11]=(h*v-u*g-x*M)*F,e[12]=(o*A-a*C-l*_)*F,e[13]=(t*C-n*A+s*_)*F,e[14]=(S*b-y*w-m*M)*F,e[15]=(u*w-h*b+d*M)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,x=r*u,y=r*h,S=a*u,m=a*h,p=o*h,M=l*c,b=l*u,v=l*h,w=n.x,g=n.y,f=n.z;return s[0]=(1-(S+p))*w,s[1]=(x+v)*w,s[2]=(y-b)*w,s[3]=0,s[4]=(x-v)*g,s[5]=(1-(d+p))*g,s[6]=(m+M)*g,s[7]=0,s[8]=(y+b)*f,s[9]=(m-M)*f,s[10]=(1-(d+S))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ss.set(s[0],s[1],s[2]).length(),o=Ss.set(s[4],s[5],s[6]).length(),l=Ss.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Dn.copy(this);let c=1/a,u=1/o,h=1/l;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=u,Dn.elements[5]*=u,Dn.elements[6]*=u,Dn.elements[8]*=h,Dn.elements[9]*=h,Dn.elements[10]*=h,t.setFromRotationMatrix(Dn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Tn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),x=(n+s)/(n-s),y,S;if(l)y=r/(a-r),S=a*r/(a-r);else if(o===Tn)y=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Os)y=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Tn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),x=-(n+s)/(n-s),y,S;if(l)y=1/(a-r),S=a/(a-r);else if(o===Tn)y=-2/(a-r),S=-(a+r)/(a-r);else if(o===Os)y=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=y,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};eo.prototype.isMatrix4=!0;var rt=eo,Ss=new W,Dn=new rt,cd=new W(0,0,0),hd=new W(1,1,1),Ti=new W,Jr=new W,gn=new W,xh=new rt,_h=new wt,hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,x),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _h.setFromEuler(this),this.setFromQuaternion(_h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ud=0,yh=new W,bs=new wt,ai=new rt,ea=new W,ar=new W,fd=new W,dd=new wt,vh=new W(1,0,0),Mh=new W(0,1,0),Sh=new W(0,0,1),bh={type:"added"},pd={type:"removed"},ws={type:"childadded",child:null},_l={type:"childremoved",child:null},mt=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new hn,n=new wt,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new We}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(vh,e)}rotateY(e){return this.rotateOnAxis(Mh,e)}rotateZ(e){return this.rotateOnAxis(Sh,e)}translateOnAxis(e,t){return yh.copy(e).applyQuaternion(this.quaternion),this.position.add(yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vh,e)}translateY(e){return this.translateOnAxis(Mh,e)}translateZ(e){return this.translateOnAxis(Sh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ea.copy(e):ea.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(ar,ea,this.up):ai.lookAt(ea,ar,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(ai),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bh),ws.child=e,this.dispatchEvent(ws),ws.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pd),_l.child=e,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bh),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,e,fd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,dd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),x=a(e.animations),y=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),x.length>0&&(n.animations=x),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mt.DEFAULT_UP=new W(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ze=class extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},md={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,n),p=this._getHandJoint(c,S);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),x=.02,y=.005;c.inputState.pinching&&d>x+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=x-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(md)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},ta={h:0,s:0,l:0};function yl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=$e.workingColorSpace){if(e=id(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=yl(a,r,e+1/3),this.g=yl(a,r,e),this.b=yl(a,r,e-1/3)}return $e.colorSpaceToWorking(this,s),this}setStyle(e,t=_n){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){let n=Mu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return $e.workingToColorSpace(nn.copy(this),e),Math.round(it(nn.r*255,0,255))*65536+Math.round(it(nn.g*255,0,255))*256+Math.round(it(nn.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(nn.copy(this),t);let n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=_n){$e.workingToColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,s=nn.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(ta);let n=dl(Ci.h,ta.h,t),s=dl(Ci.s,ta.s,t),r=dl(Ci.l,ta.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Ce;Ce.NAMES=Mu;var pi=class extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nn=new W,oi=new W,vl=new W,li=new W,As=new W,Es=new W,wh=new W,Ml=new W,Sl=new W,bl=new W,wl=new pt,Al=new pt,El=new pt,Li=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Nn.subVectors(e,t),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Nn.subVectors(s,t),oi.subVectors(n,t),vl.subVectors(e,t);let a=Nn.dot(Nn),o=Nn.dot(oi),l=Nn.dot(vl),c=oi.dot(oi),u=oi.dot(vl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,x=(c*l-o*u)*d,y=(a*u-o*l)*d;return r.set(1-x-y,y,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(a,li.y),l.addScaledVector(o,li.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return wl.setScalar(0),Al.setScalar(0),El.setScalar(0),wl.fromBufferAttribute(e,t),Al.fromBufferAttribute(e,n),El.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(wl,r.x),a.addScaledVector(Al,r.y),a.addScaledVector(El,r.z),a}static isFrontFacing(e,t,n,s){return Nn.subVectors(n,t),oi.subVectors(e,t),Nn.cross(oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Nn.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;As.subVectors(s,n),Es.subVectors(r,n),Ml.subVectors(e,n);let l=As.dot(Ml),c=Es.dot(Ml);if(l<=0&&c<=0)return t.copy(n);Sl.subVectors(e,s);let u=As.dot(Sl),h=Es.dot(Sl);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(As,a);bl.subVectors(e,r);let x=As.dot(bl),y=Es.dot(bl);if(y>=0&&x<=y)return t.copy(r);let S=x*c-l*y;if(S<=0&&c>=0&&y<=0)return o=c/(c-y),t.copy(n).addScaledVector(Es,o);let m=u*y-x*h;if(m<=0&&h-u>=0&&x-y>=0)return wh.subVectors(r,s),o=(h-u)/(h-u+(x-y)),t.copy(s).addScaledVector(wh,o);let p=1/(m+S+d);return a=S*p,o=d*p,t.copy(n).addScaledVector(As,a).addScaledVector(Es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zn=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(e.matrixWorld),this.union(na)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),ia.subVectors(this.max,or),Ts.subVectors(e.a,or),Cs.subVectors(e.b,or),Rs.subVectors(e.c,or),Ri.subVectors(Cs,Ts),Ii.subVectors(Rs,Cs),Yi.subVectors(Ts,Rs);let t=[0,-Ri.z,Ri.y,0,-Ii.z,Ii.y,0,-Yi.z,Yi.y,Ri.z,0,-Ri.x,Ii.z,0,-Ii.x,Yi.z,0,-Yi.x,-Ri.y,Ri.x,0,-Ii.y,Ii.x,0,-Yi.y,Yi.x,0];return!Tl(t,Ts,Cs,Rs,ia)||(t=[1,0,0,0,1,0,0,0,1],!Tl(t,Ts,Cs,Rs,ia))?!1:(sa.crossVectors(Ri,Ii),t=[sa.x,sa.y,sa.z],Tl(t,Ts,Cs,Rs,ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ci=[new W,new W,new W,new W,new W,new W,new W,new W],Un=new W,na=new Zn,Ts=new W,Cs=new W,Rs=new W,Ri=new W,Ii=new W,Yi=new W,or=new W,ia=new W,sa=new W,Zi=new W;function Tl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zi.fromArray(i,r);let o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=e.dot(Zi),c=t.dot(Zi),u=n.dot(Zi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Rt=new W,ra=new He,gd=0,Kt=class extends Yn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=mu,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=e!==void 0?fc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rd(e,this.array)}};var _r=class extends Kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Qi=class extends Kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Oe=class extends Kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},xd=new Zn,lr=new W,Cl=new W,mi=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lr.subVectors(e,this.center);let t=lr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(lr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lr.copy(e.center).add(Cl)),this.expandByPoint(lr.copy(e.center).sub(Cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_d=0,An=new rt,Rl=new mt,Is=new W,xn=new Zn,cr=new Zn,Vt=new W,ht=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(td(e)?Qi:_r)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return Rl.lookAt(e),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Oe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(xn.min,cr.min),xn.expandByPoint(Vt),Vt.addVectors(xn.max,cr.max),xn.expandByPoint(Vt)):(xn.expandByPoint(cr.min),xn.expandByPoint(cr.max))}xn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Vt.fromBufferAttribute(o,c),l&&(Is.fromBufferAttribute(e,c),Vt.add(Is)),s=Math.max(s,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new W,l[A]=new W;let u=new W,h=new W,d=new W,x=new He,y=new He,S=new He,m=new W,p=new W;function M(A,E,C){c[A]=c[E]=c[C]=1,u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,C),x.fromBufferAttribute(r,A),y.fromBufferAttribute(r,E),S.fromBufferAttribute(r,C),h.sub(u),d.sub(u),y.sub(x),S.sub(x);let P=1/(y.x*S.y-S.x*y.y);isFinite(P)&&(m.copy(h).multiplyScalar(S.y).addScaledVector(d,-y.y).multiplyScalar(P),p.copy(d).multiplyScalar(y.x).addScaledVector(h,-S.x).multiplyScalar(P),o[A].add(m),o[E].add(m),o[C].add(m),l[A].add(p),l[E].add(p),l[C].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let A=0,E=b.length;A<E;++A){let C=b[A],P=C.start,k=C.count;for(let I=P,F=P+k;I<F;I+=3)M(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let v=new W,w=new W,g=new W,f=new W;function _(A){g.fromBufferAttribute(s,A),f.copy(g);let E=o[A];v.copy(E),v.sub(g.multiplyScalar(g.dot(E))).normalize(),w.crossVectors(f,E);let P=w.dot(l[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,P)}for(let A=0,E=n.count;A<E;++A)c[A]&&_(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,x=n.count;d<x;d++)n.setXYZ(d,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,u=new W,h=new W;if(e)for(let d=0,x=e.count;d<x;d+=3){let y=e.getX(d+0),S=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,x=t.count;d<x;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),x=0,y=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?x=l[S]*o.data.stride+o.offset:x=l[S]*u;for(let p=0;p<u;p++)d[y++]=c[x++]}return new Kt(d,u,h)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],x=e(d,n);l.push(x)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let x=c[h];u.push(x.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,x=h.length;d<x;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Il=new W,yd=new W,vd=new We,Fn=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Il.subVectors(n,t).cross(yd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Il),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vd.getNormalMatrix(e),s=this.coplanarPoint(Il).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Md=0,gi=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=Ws,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bn,this.blendDst=vi,this.blendEquation=fn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ba,this.stencilZFail=ba,this.stencilZPass=ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new He().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var hi=new W,Pl=new W,aa=new W,oa=new W,yr=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Pl.copy(e).add(t).multiplyScalar(.5),aa.copy(t).sub(e).normalize(),oa.copy(this.origin).sub(Pl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(aa),o=oa.dot(this.direction),l=-oa.dot(aa),c=oa.lengthSq(),u=Math.abs(1-a*a),h,d,x,y;if(u>0)if(h=a*l-o,d=a*o-l,y=r*u,h>=0)if(d>=-y)if(d<=y){let S=1/u;h*=S,d*=S,x=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),x=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),x=-h*h+d*(d+2*l)+c;else d<=-y?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),x=-h*h+d*(d+2*l)+c):d<=y?(h=0,d=Math.min(Math.max(-r,-l),r),x=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),x=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),x=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Pl).addScaledVector(aa,d),x}intersectSphere(e,t){if(e.radius<0)return null;hi.subVectors(e.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,x=e.z-a.z,y=t.x-a.x,S=t.y-a.y,m=t.z-a.z,p=n.x-a.x,M=n.y-a.y,b=n.z-a.z,v=Math.abs(l),w=Math.abs(c),g=Math.abs(u),f,_,A,E,C,P,k,I,F,L,O,X;if(v>=w&&v>=g?(A=l,P=h,F=y,X=p,l>=0?(f=c,_=u,E=d,C=x,k=S,I=m,L=M,O=b):(f=u,_=c,E=x,C=d,k=m,I=S,L=b,O=M)):w>=g?(A=c,P=d,F=S,X=M,c>=0?(f=u,_=l,E=x,C=h,k=m,I=y,L=b,O=p):(f=l,_=u,E=h,C=x,k=y,I=m,L=p,O=b)):(A=u,P=x,F=m,X=b,u>=0?(f=l,_=c,E=h,C=d,k=y,I=S,L=p,O=M):(f=c,_=l,E=d,C=h,k=S,I=y,L=M,O=p)),A===0)return null;let U=f/A,Q=_/A,J=1/A,ue=E-U*P,z=C-Q*P,N=k-U*F,V=I-Q*F,q=L-U*X,K=O-Q*X,j=q*V-K*N,ce=ue*K-z*q,he=N*z-V*ue;if(s){if(j<0||ce<0||he<0)return null}else if((j<0||ce<0||he<0)&&(j>0||ce>0||he>0))return null;let le=j+ce+he;if(le===0)return null;let ae=J*(j*P+ce*F+he*X);return(le>0?ae<0:ae>0)?null:this.at(ae/le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class extends gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=to,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ah=new rt,Ki=new yr,la=new mi,Eh=new W,ca=new W,ha=new W,ua=new W,Ll=new W,fa=new W,Th=new W,da=new W,st=class extends mt{constructor(e=new ht,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){fa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Ll.fromBufferAttribute(h,e),a?fa.addScaledVector(Ll,u):fa.addScaledVector(Ll.sub(t),u))}t.add(fa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),Ki.copy(e.ray).recast(e.near),!(la.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(la,Eh)===null||Ki.origin.distanceToSquared(Eh)>(e.far-e.near)**2))&&(Ah.copy(r).invert(),Ki.copy(e.ray).applyMatrix4(Ah),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,S=d.length;y<S;y++){let m=d[y],p=a[m.materialIndex],M=Math.max(m.start,x.start),b=Math.min(o.count,Math.min(m.start+m.count,x.start+x.count));for(let v=M,w=b;v<w;v+=3){let g=o.getX(v),f=o.getX(v+1),_=o.getX(v+2);s=pa(this,p,e,n,c,u,h,g,f,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let y=Math.max(0,x.start),S=Math.min(o.count,x.start+x.count);for(let m=y,p=S;m<p;m+=3){let M=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);s=pa(this,a,e,n,c,u,h,M,b,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,S=d.length;y<S;y++){let m=d[y],p=a[m.materialIndex],M=Math.max(m.start,x.start),b=Math.min(l.count,Math.min(m.start+m.count,x.start+x.count));for(let v=M,w=b;v<w;v+=3){let g=v,f=v+1,_=v+2;s=pa(this,p,e,n,c,u,h,g,f,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let y=Math.max(0,x.start),S=Math.min(l.count,x.start+x.count);for(let m=y,p=S;m<p;m+=3){let M=m,b=m+1,v=m+2;s=pa(this,a,e,n,c,u,h,M,b,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Sd(i,e,t,n,s,r,a,o){let l;if(e.side===un?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Oi,o),l===null)return null;da.copy(o),da.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(da);return c<t.near||c>t.far?null:{distance:c,point:da.clone(),object:i}}function pa(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ca),i.getVertexPosition(l,ha),i.getVertexPosition(c,ua);let u=Sd(i,e,t,n,ca,ha,ua,Th);if(u){let h=new W;Li.getBarycoord(Th,ca,ha,ua,h),s&&(u.uv=Li.getInterpolatedAttribute(s,o,l,c,h,new He)),r&&(u.uv1=Li.getInterpolatedAttribute(r,o,l,c,h,new He)),a&&(u.normal=Li.getInterpolatedAttribute(a,o,l,c,h,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new W,materialIndex:0};Li.getNormal(ca,ha,ua,d.normal),u.face=d,u.barycoord=h}return u}var Kn=class extends ln{constructor(e=null,t=1,n=1,s,r,a,o,l,c=ct,u=ct,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vr=class extends Kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ps=new rt,Ch=new rt,ma=[],Rh=new Zn,bd=new rt,hr=new st,ur=new mi,Cn=class extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),Rh.copy(e.boundingBox).applyMatrix4(Ps),this.boundingBox.union(Rh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),ur.copy(e.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(n),e.ray.intersectsSphere(ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ps),Ch.multiplyMatrices(n,Ps),hr.matrixWorld=Ch,hr.raycast(e,ma);for(let a=0,o=ma.length;a<o;a++){let l=ma[a];l.instanceId=r,l.object=this,t.push(l)}ma.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kn(new Float32Array(s*this.count),s,this.count,cs,Pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$i=new mi,wd=new He(.5,.5),ga=new W,Di=class{constructor(e=new Fn,t=new Fn,n=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],x=r[7],y=r[8],S=r[9],m=r[10],p=r[11],M=r[12],b=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-a,x-u,p-y,w-M).normalize(),s[1].setComponents(c+a,x+u,p+y,w+M).normalize(),s[2].setComponents(c+o,x+h,p+S,w+b).normalize(),s[3].setComponents(c-o,x-h,p-S,w-b).normalize(),n)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,x-d,p-m,w-v).normalize();else if(s[4].setComponents(c-l,x-d,p-m,w-v).normalize(),t===Tn)s[5].setComponents(c+l,x+d,p+m,w+v).normalize();else if(t===Os)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){$i.center.set(0,0,0);let t=wd.distanceTo(e.center);return $i.radius=.7071067811865476+t,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ga.x=s.normal.x>0?e.max.x:e.min.x,ga.y=s.normal.y>0?e.max.y:e.min.y,ga.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ih=new rt,Ba=class i{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ih.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(Ih,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Di),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var za=class extends gi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ph=new rt,Bl=new yr,xa=new mi,_a=new W,ji=class extends mt{constructor(e=new ht,t=new za){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,e.ray.intersectsSphere(xa)===!1)return;Ph.copy(s).invert(),Bl.copy(e.ray).applyMatrix4(Ph);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),x=Math.min(c.count,a.start+a.count);for(let y=d,S=x;y<S;y++){let m=c.getX(y);_a.fromBufferAttribute(h,m),Lh(_a,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let y=d,S=x;y<S;y++)_a.fromBufferAttribute(h,y),Lh(_a,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lh(i,e,t,n,s,r,a){let o=Bl.distanceSqToPoint(i);if(o<t){let l=new W;Bl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Mr=class extends ln{constructor(e=[],t=os,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rn=class extends ln{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var On=class extends ln{constructor(e,t,n=Mn,s,r,a,o=ct,l=ct,c,u=fi,h=1){if(u!==fi&&u!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sr=class extends On{constructor(e,t=Mn,n=os,s,r,a=ct,o=ct,l,c=fi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},br=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xi=class i extends ht{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,x=0;y("z","y","x",-1,-1,n,t,e,a,r,0),y("z","y","x",1,-1,n,t,-e,a,r,1),y("x","z","y",1,1,e,n,t,s,a,2),y("x","z","y",1,-1,e,n,-t,s,a,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(h,2));function y(S,m,p,M,b,v,w,g,f,_,A){let E=v/f,C=w/_,P=v/2,k=w/2,I=g/2,F=f+1,L=_+1,O=0,X=0,U=new W;for(let Q=0;Q<L;Q++){let J=Q*C-k;for(let ue=0;ue<F;ue++){let z=ue*E-P;U[S]=z*M,U[m]=J*b,U[p]=I,c.push(U.x,U.y,U.z),U[S]=0,U[m]=0,U[p]=g>0?1:-1,u.push(U.x,U.y,U.z),h.push(ue/f),h.push(1-Q/_),O+=1}}for(let Q=0;Q<_;Q++)for(let J=0;J<f;J++){let ue=d+J+F*Q,z=d+J+F*(Q+1),N=d+(J+1)+F*(Q+1),V=d+(J+1)+F*Q;l.push(ue,z,V),l.push(z,N,V),X+=6}o.addGroup(x,X,A),x+=X,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _i=class i extends ht{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],x=[],y=0,S=[],m=n/2,p=0;M(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Oe(h,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(x,2));function M(){let v=new W,w=new W,g=0,f=(t-e)/n;for(let _=0;_<=r;_++){let A=[],E=_/r,C=E*(t-e)+e;for(let P=0;P<=s;P++){let k=P/s,I=k*l+o,F=Math.sin(I),L=Math.cos(I);w.x=C*F,w.y=-E*n+m,w.z=C*L,h.push(w.x,w.y,w.z),v.set(F,f,L).normalize(),d.push(v.x,v.y,v.z),x.push(k,1-E),A.push(y++)}S.push(A)}for(let _=0;_<s;_++)for(let A=0;A<r;A++){let E=S[A][_],C=S[A+1][_],P=S[A+1][_+1],k=S[A][_+1];(e>0||A!==0)&&(u.push(E,C,k),g+=3),(t>0||A!==r-1)&&(u.push(C,P,k),g+=3)}c.addGroup(p,g,0),p+=g}function b(v){let w=y,g=new He,f=new W,_=0,A=v===!0?e:t,E=v===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,m*E,0),d.push(0,E,0),x.push(.5,.5),y++;let C=y;for(let P=0;P<=s;P++){let I=P/s*l+o,F=Math.cos(I),L=Math.sin(I);f.x=A*L,f.y=m*E,f.z=A*F,h.push(f.x,f.y,f.z),d.push(0,E,0),g.x=F*.5+.5,g.y=L*.5*E+.5,x.push(g.x,g.y),y++}for(let P=0;P<s;P++){let k=w+P,I=C+P;v===!0?u.push(I,I+1,k):u.push(I+1,I,k),_+=3}c.addGroup(p,_,v===!0?1:2),p+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ji=class i extends _i{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wr=class i extends ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(r.slice(),3)),this.setAttribute("uv",new Oe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let b=new W,v=new W,w=new W;for(let g=0;g<t.length;g+=3)x(t[g+0],b),x(t[g+1],v),x(t[g+2],w),l(b,v,w,M)}function l(M,b,v,w){let g=w+1,f=[];for(let _=0;_<=g;_++){f[_]=[];let A=M.clone().lerp(v,_/g),E=b.clone().lerp(v,_/g),C=g-_;for(let P=0;P<=C;P++)P===0&&_===g?f[_][P]=A:f[_][P]=A.clone().lerp(E,P/C)}for(let _=0;_<g;_++)for(let A=0;A<2*(g-_)-1;A++){let E=Math.floor(A/2);A%2===0?(d(f[_][E+1]),d(f[_+1][E]),d(f[_][E])):(d(f[_][E+1]),d(f[_+1][E+1]),d(f[_+1][E]))}}function c(M){let b=new W;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(M),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function u(){let M=new W;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let v=m(M)/2/Math.PI+.5,w=p(M)/Math.PI+.5;a.push(v,1-w)}y(),h()}function h(){for(let M=0;M<a.length;M+=6){let b=a[M+0],v=a[M+2],w=a[M+4],g=Math.max(b,v,w),f=Math.min(b,v,w);g>.9&&f<.1&&(b<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function x(M,b){let v=M*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function y(){let M=new W,b=new W,v=new W,w=new W,g=new He,f=new He,_=new He;for(let A=0,E=0;A<r.length;A+=9,E+=6){M.set(r[A+0],r[A+1],r[A+2]),b.set(r[A+3],r[A+4],r[A+5]),v.set(r[A+6],r[A+7],r[A+8]),g.set(a[E+0],a[E+1]),f.set(a[E+2],a[E+3]),_.set(a[E+4],a[E+5]),w.copy(M).add(b).add(v).divideScalar(3);let C=m(w);S(g,E+0,M,C),S(f,E+2,b,C),S(_,E+4,v,C)}}function S(M,b,v,w){w<0&&M.x===1&&(a[b]=M.x-1),v.x===0&&v.z===0&&(a[b]=w/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var es=class i extends wr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ar=class i extends wr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},yn=class i extends ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,x=[],y=[],S=[],m=[];for(let p=0;p<u;p++){let M=p*d-a;for(let b=0;b<c;b++){let v=b*h-r;y.push(v,-M,0),S.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let b=M+c*p,v=M+c*(p+1),w=M+1+c*(p+1),g=M+1+c*p;x.push(b,v,g),x.push(v,w,g)}this.setIndex(x),this.setAttribute("position",new Oe(y,3)),this.setAttribute("normal",new Oe(S,3)),this.setAttribute("uv",new Oe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Er=class i extends ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new W,d=new W,x=[],y=[],S=[],m=[];for(let p=0;p<=n;p++){let M=[],b=p/n,v=a+b*o,w=e*Math.cos(v),g=Math.sqrt(e*e-w*w),f=0;p===0&&a===0?f=.5/t:p===n&&l===Math.PI&&(f=-.5/t);for(let _=0;_<=t;_++){let A=_/t,E=s+A*r;h.x=-g*Math.cos(E),h.y=w,h.z=g*Math.sin(E),y.push(h.x,h.y,h.z),d.copy(h).normalize(),S.push(d.x,d.y,d.z),m.push(A+f,1-b),M.push(c++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let b=u[p][M+1],v=u[p][M],w=u[p+1][M],g=u[p+1][M+1];(p!==0||a>0)&&x.push(b,v,g),(p!==n-1||l<Math.PI)&&x.push(v,w,g)}this.setIndex(x),this.setAttribute("position",new Oe(y,3)),this.setAttribute("normal",new Oe(S,3)),this.setAttribute("uv",new Oe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ts=class i extends ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new W,x=new W,y=new W;for(let S=0;S<=n;S++){let m=a+S/n*o;for(let p=0;p<=s;p++){let M=p/s*r;x.x=(e+t*Math.cos(m))*Math.cos(M),x.y=(e+t*Math.cos(m))*Math.sin(M),x.z=t*Math.sin(m),c.push(x.x,x.y,x.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),y.subVectors(x,d).normalize(),u.push(y.x,y.y,y.z),h.push(p/s),h.push(S/n)}}for(let S=1;S<=n;S++)for(let m=1;m<=s;m++){let p=(s+1)*S+m-1,M=(s+1)*(S-1)+m-1,b=(s+1)*(S-1)+m,v=(s+1)*S+m;l.push(p,M,v),l.push(M,b,v)}this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function hs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Dh(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Dh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function sn(i){let e={};for(let t=0;t<i.length;t++){let n=hs(i[t]);for(let s in n)e[s]=n[s]}return e}function Dh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ad(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function dc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var Su={clone:hs,merge:sn},Ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Et=class extends gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ed,this.fragmentShader=Td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hs(e.uniforms),this.uniformsGroups=Ad(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new He().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new We().fromArray(s.value);break;case"m4":this.uniforms[n].value=new rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ka=class extends Et{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Pt=class extends gi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=to,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ga=class extends gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Va=class extends gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ls(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ya(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ha=class extends Ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ul,endingEnd:Ul}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fl:r=e,o=2*t-n;break;case Ol:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fl:a=e,l=2*n-t;break;case Ol:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,x=this._weightNext,y=(n-t)/(s-t),S=y*y,m=S*y,p=-d*m+2*d*S-d*y,M=(1+d)*m+(-1.5-2*d)*S+(-.5+d)*y+1,b=(-1-x)*m+(1.5+x)*S+.5*y,v=x*m-x*S;for(let w=0;w!==o;++w)r[w]=p*a[u+w]+M*a[c+w]+b*a[l+w]+v*a[h+w];return r}},Wa=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},Xa=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qa=class extends Ni{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let y=(n-t)/(s-t),S=1-y;for(let m=0;m!==o;++m)r[m]=a[c+m]*S+a[l+m]*y;return r}let d=o*2,x=e-1;for(let y=0;y!==o;++y){let S=a[c+y],m=a[l+y],p=x*d+y*2,M=h[p],b=h[p+1],v=e*d+y*2,w=u[v],g=u[v+1],f=Rd(n,t,M,w,s);r[y]=bu(f,S,b,g,m)}return r}};function bu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Cd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Rd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=bu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Cd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ls(t,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ls(e.times,Array),values:Ls(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ya(e.settings)&&(n.settings={inTangents:Ls(e.settings.inTangents,Array),outTangents:Ls(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new qa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dr:t=this.InterpolantFactoryMethodDiscrete;break;case Da:t=this.InterpolantFactoryMethodLinear;break;case Sa:t=this.InterpolantFactoryMethodSmooth;break;case Nl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return Sa;case this.InterpolantFactoryMethodBezier:return Nl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ya(this.settings)&&(Nh(this.settings.inTangents,e),Nh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ya(this.settings)&&(Uh(this.settings.inTangents,e),Uh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&nd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,d=h-n,x=h+n;for(let y=0;y!==n;++y){let S=t[h+y];if(S!==t[d+y]||S!==t[x+y]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let x=0;x!==n;++x)t[d+x]=t[h+x]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ya(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Uh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Da;var Ui=class extends vn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=dr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};Ya.prototype.ValueTypeName="color";var Za=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};Za.prototype.ValueTypeName="number";var Ka=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)wt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Tr=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends vn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=dr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};$a.prototype.ValueTypeName="vector";var Qa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let x=c[h],y=c[h+1];if(x.global&&(x.lastIndex=0),x.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wu=new Qa,ja=class{constructor(e){this.manager=e!==void 0?e:wu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs=class extends mt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ns=class extends Gs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Dl=new rt,Fh=new W,Oh=new W,Cr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Nt,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Fh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fh),Oh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Oh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Dl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Dl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Os||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Dl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},va=new W,Ma=new wt,qn=new W,yi=class extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(va,Ma,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,Ma,qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(va,Ma,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,Ma,qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Pi=new W,Bh=new He,zh=new He,mn=class extends yi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,Bh,zh),t.subVectors(zh,Bh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var zl=class extends Cr{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},is=class extends Gs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ss=class extends yi{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kl=class extends Cr{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends Gs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new kl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ds=-90,Ns=1,Vs=class extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Ds,Ns,e,t);s.layers=this.layers,this.add(s);let r=new mn(Ds,Ns,e,t);r.layers=this.layers,this.add(r);let a=new mn(Ds,Ns,e,t);a.layers=this.layers,this.add(a);let o=new mn(Ds,Ns,e,t);o.layers=this.layers,this.add(o);let l=new mn(Ds,Ns,e,t);l.layers=this.layers,this.add(l);let c=new mn(Ds,Ns,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,x),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Ja=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var pc="\\[\\]\\.:\\/",Id=new RegExp("["+pc+"]","g"),mc="[^"+pc+"]",Pd="[^"+pc.replace("\\.","")+"]",Ld=/((?:WC+[\/:])*)/.source.replace("WC",mc),Dd=/(WCOD+)?/.source.replace("WCOD",Pd),Nd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc),Ud=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc),Fd=new RegExp("^"+Ld+Dd+Nd+Ud+"$"),Od=["material","materials","bones","map"],Gl=class{constructor(e,t,n){let s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Id,"")}static parseTrackName(e){let t=Fd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Od.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Gl;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e2=new Float32Array(1);var gt=class i{constructor(e){this.value=e}clone(){return new i(this.value.clone===void 0?this.value:this.value.clone())}};var Mc=class Mc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Mc.prototype.isMatrix2=!0;var Vl=Mc;function gc(i,e,t,n){let s=Bd(n);switch(t){case rc:return i*e;case cs:return i*e/s.components*s.byteLength;case lo:return i*e/s.components*s.byteLength;case Bi:return i*e*2/s.components*s.byteLength;case co:return i*e*2/s.components*s.byteLength;case ac:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case ho:return i*e*4/s.components*s.byteLength;case Lr:case Dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Nr:case Ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fo:case mo:return Math.max(i,16)*Math.max(e,8)/4;case uo:case po:return Math.max(i,8)*Math.max(e,8)/2;case go:case xo:case yo:case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _o:case Fr:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case wo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Co:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Do:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case No:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fo:case Oo:case Bo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zo:case ko:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Or:case Go:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bd(i){switch(i){case Nt:case tc:return{byteLength:1,components:1};case qs:case nc:case kn:return{byteLength:2,components:1};case ao:case oo:return{byteLength:2,components:4};case Mn:case ro:case Pn:return{byteLength:4,components:1};case ic:case sc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function qu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gd(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let x;if(c instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=i.SHORT;else if(c instanceof Uint32Array)x=i.UNSIGNED_INT;else if(c instanceof Int32Array)x=i.INT;else if(c instanceof Int8Array)x=i.BYTE;else if(c instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((x,y)=>x.start-y.start);let d=0;for(let x=1;x<h.length;x++){let y=h[d],S=h[x];S.start<=y.start+y.count+1?y.count=Math.max(y.count,S.start+S.count-y.start):(++d,h[d]=S)}h.length=d+1;for(let x=0,y=h.length;x<y;x++){let S=h[x];i.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Wd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$d=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ep=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,tp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,np=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,up=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,fp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",_p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Dp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Up=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,zp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,kp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Qp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,s0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,a0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,h0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,u0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,x0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,A0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,E0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,T0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,R0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,P0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,U0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,F0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,k0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Z0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,K0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,$0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,em=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,nm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,im=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,am=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,om=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,lm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,cm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,um=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,fm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,gm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_m=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ym=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qe={alphahash_fragment:Vd,alphahash_pars_fragment:Hd,alphamap_fragment:Wd,alphamap_pars_fragment:Xd,alphatest_fragment:qd,alphatest_pars_fragment:Yd,aomap_fragment:Zd,aomap_pars_fragment:Kd,batching_pars_vertex:$d,batching_vertex:Qd,begin_vertex:jd,beginnormal_vertex:Jd,bsdfs:ep,iridescence_fragment:tp,bumpmap_pars_fragment:np,clipping_planes_fragment:ip,clipping_planes_pars_fragment:sp,clipping_planes_pars_vertex:rp,clipping_planes_vertex:ap,color_fragment:op,color_pars_fragment:lp,color_pars_vertex:cp,color_vertex:hp,common:up,defaultnormal_vertex:fp,displacementmap_pars_vertex:dp,displacementmap_vertex:pp,emissivemap_fragment:mp,emissivemap_pars_fragment:gp,colorspace_fragment:xp,colorspace_pars_fragment:_p,envmap_fragment:yp,envmap_common_pars_fragment:vp,envmap_pars_fragment:Mp,envmap_pars_vertex:Sp,envmap_physical_pars_fragment:Dp,envmap_vertex:bp,fog_vertex:wp,fog_pars_vertex:Ap,fog_fragment:Ep,fog_pars_fragment:Tp,gradientmap_pars_fragment:Cp,lightmap_pars_fragment:Rp,lights_lambert_fragment:Ip,lights_lambert_pars_fragment:Pp,lights_pars_begin:Lp,lights_toon_fragment:Np,lights_toon_pars_fragment:Up,lights_phong_fragment:Fp,lights_phong_pars_fragment:Op,lights_physical_fragment:Bp,lights_physical_pars_fragment:zp,lights_fragment_begin:kp,lights_fragment_maps:Gp,lights_fragment_end:Vp,lightprobes_pars_fragment:Hp,logdepthbuf_fragment:Wp,logdepthbuf_pars_fragment:Xp,logdepthbuf_pars_vertex:qp,logdepthbuf_vertex:Yp,map_fragment:Zp,map_pars_fragment:Kp,map_particle_fragment:$p,map_particle_pars_fragment:Qp,metalnessmap_fragment:jp,metalnessmap_pars_fragment:Jp,morphinstance_vertex:e0,morphcolor_vertex:t0,morphnormal_vertex:n0,morphtarget_pars_vertex:i0,morphtarget_vertex:s0,normal_fragment_begin:r0,normal_fragment_maps:a0,normal_pars_fragment:o0,normal_pars_vertex:l0,normal_vertex:c0,normalmap_pars_fragment:h0,clearcoat_normal_fragment_begin:u0,clearcoat_normal_fragment_maps:f0,clearcoat_pars_fragment:d0,iridescence_pars_fragment:p0,opaque_fragment:m0,packing:g0,premultiplied_alpha_fragment:x0,project_vertex:_0,dithering_fragment:y0,dithering_pars_fragment:v0,roughnessmap_fragment:M0,roughnessmap_pars_fragment:S0,shadowmap_pars_fragment:b0,shadowmap_pars_vertex:w0,shadowmap_vertex:A0,shadowmask_pars_fragment:E0,skinbase_vertex:T0,skinning_pars_vertex:C0,skinning_vertex:R0,skinnormal_vertex:I0,specularmap_fragment:P0,specularmap_pars_fragment:L0,tonemapping_fragment:D0,tonemapping_pars_fragment:N0,transmission_fragment:U0,transmission_pars_fragment:F0,uv_pars_fragment:O0,uv_pars_vertex:B0,uv_vertex:z0,worldpos_vertex:k0,background_vert:G0,background_frag:V0,backgroundCube_vert:H0,backgroundCube_frag:W0,cube_vert:X0,cube_frag:q0,depth_vert:Y0,depth_frag:Z0,distance_vert:K0,distance_frag:$0,equirect_vert:Q0,equirect_frag:j0,linedashed_vert:J0,linedashed_frag:em,meshbasic_vert:tm,meshbasic_frag:nm,meshlambert_vert:im,meshlambert_frag:sm,meshmatcap_vert:rm,meshmatcap_frag:am,meshnormal_vert:om,meshnormal_frag:lm,meshphong_vert:cm,meshphong_frag:hm,meshphysical_vert:um,meshphysical_frag:fm,meshtoon_vert:dm,meshtoon_frag:pm,points_vert:mm,points_frag:gm,shadow_vert:xm,shadow_frag:_m,sprite_vert:ym,sprite_frag:vm},Ae={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},ti={basic:{uniforms:sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:sn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:sn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:sn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:sn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:sn([Ae.points,Ae.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:sn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:sn([Ae.common,Ae.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:sn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:sn([Ae.sprite,Ae.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:sn([Ae.common,Ae.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:sn([Ae.lights,Ae.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};ti.physical={uniforms:sn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var Ho={r:0,b:0,g:0},Mm=new rt,Yu=new We;Yu.set(-1,0,0,0,1,0,0,0,1);function Sm(i,e,t,n,s,r){let a=new Ce(0),o=s===!0?0:1,l,c,u=null,h=0,d=null;function x(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let v=M.backgroundBlurriness>0;b=e.get(b,v)}return b}function y(M){let b=!1,v=x(M);v===null?m(a,o):v&&v.isColor&&(m(v,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(M,b){let v=x(b);v&&v.isCubeTexture?(c===void 0&&(c=new st(new xi(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:hs(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,g,f){this.matrixWorld.copyPosition(f.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yu),c.material.toneMapped=$e.getTransfer(v.colorSpace)!==lt,(u!==v||h!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new st(new yn(2,2),new Et({name:"BackgroundMaterial",uniforms:hs(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=$e.getTransfer(v.colorSpace)!==lt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,b){M.getRGB(Ho,dc(i)),t.buffers.color.setClear(Ho.r,Ho.g,Ho.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:y,addToRenderList:S,dispose:p}}function bm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(C,P,k,I,F){let L=!1,O=h(C,I,k,P);r!==O&&(r=O,c(r.object)),L=x(C,I,k,F),L&&y(C,I,k,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,v(C,P,k,I),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function h(C,P,k,I){let F=I.wireframe===!0,L=n[P.id];L===void 0&&(L={},n[P.id]=L);let O=C.isInstancedMesh===!0?C.id:0,X=L[O];X===void 0&&(X={},L[O]=X);let U=X[k.id];U===void 0&&(U={},X[k.id]=U);let Q=U[F];return Q===void 0&&(Q=d(l()),U[F]=Q),Q}function d(C){let P=[],k=[],I=[];for(let F=0;F<t;F++)P[F]=0,k[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:I,object:C,attributes:{},index:null}}function x(C,P,k,I){let F=r.attributes,L=P.attributes,O=0,X=k.getAttributes();for(let U in X)if(X[U].location>=0){let J=F[U],ue=L[U];if(ue===void 0&&(U==="instanceMatrix"&&C.instanceMatrix&&(ue=C.instanceMatrix),U==="instanceColor"&&C.instanceColor&&(ue=C.instanceColor)),J===void 0||J.attribute!==ue||ue&&J.data!==ue.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function y(C,P,k,I){let F={},L=P.attributes,O=0,X=k.getAttributes();for(let U in X)if(X[U].location>=0){let J=L[U];J===void 0&&(U==="instanceMatrix"&&C.instanceMatrix&&(J=C.instanceMatrix),U==="instanceColor"&&C.instanceColor&&(J=C.instanceColor));let ue={};ue.attribute=J,J&&J.data&&(ue.data=J.data),F[U]=ue,O++}r.attributes=F,r.attributesNum=O,r.index=I}function S(){let C=r.newAttributes;for(let P=0,k=C.length;P<k;P++)C[P]=0}function m(C){p(C,0)}function p(C,P){let k=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;k[C]=1,I[C]===0&&(i.enableVertexAttribArray(C),I[C]=1),F[C]!==P&&(i.vertexAttribDivisor(C,P),F[C]=P)}function M(){let C=r.newAttributes,P=r.enabledAttributes;for(let k=0,I=P.length;k<I;k++)P[k]!==C[k]&&(i.disableVertexAttribArray(k),P[k]=0)}function b(C,P,k,I,F,L,O){O===!0?i.vertexAttribIPointer(C,P,k,F,L):i.vertexAttribPointer(C,P,k,I,F,L)}function v(C,P,k,I){S();let F=I.attributes,L=k.getAttributes(),O=P.defaultAttributeValues;for(let X in L){let U=L[X];if(U.location>=0){let Q=F[X];if(Q===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),Q!==void 0){let J=Q.normalized,ue=Q.itemSize,z=e.get(Q);if(z===void 0)continue;let N=z.buffer,V=z.type,q=z.bytesPerElement,K=V===i.INT||V===i.UNSIGNED_INT||Q.gpuType===ro;if(Q.isInterleavedBufferAttribute){let j=Q.data,ce=j.isInterleavedBuffer===!0?j.stride:j.itemSize,he=Q.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let le=0;le<U.locationSize;le++)p(U.location+le,j.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let le=0;le<U.locationSize;le++)m(U.location+le);i.bindBuffer(i.ARRAY_BUFFER,N);for(let le=0;le<U.locationSize;le++)b(U.location+le,ue/U.locationSize,V,J,ce*q,(he+ue/U.locationSize*le)*q,K)}else{if(Q.isInstancedBufferAttribute){for(let j=0;j<U.locationSize;j++)p(U.location+j,Q.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let j=0;j<U.locationSize;j++)m(U.location+j);i.bindBuffer(i.ARRAY_BUFFER,N);for(let j=0;j<U.locationSize;j++)b(U.location+j,ue/U.locationSize,V,J,ue*q,ue/U.locationSize*j*q,K)}}else if(O!==void 0){let J=O[X];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(U.location,J);break;case 3:i.vertexAttrib3fv(U.location,J);break;case 4:i.vertexAttrib4fv(U.location,J);break;default:i.vertexAttrib1fv(U.location,J)}}}}M()}function w(){A();for(let C in n){let P=n[C];for(let k in P){let I=P[k];for(let F in I){let L=I[F];for(let O in L)u(L[O].object),delete L[O];delete I[F]}}delete n[C]}}function g(C){if(n[C.id]===void 0)return;let P=n[C.id];for(let k in P){let I=P[k];for(let F in I){let L=I[F];for(let O in L)u(L[O].object),delete L[O];delete I[F]}}delete n[C.id]}function f(C){for(let P in n){let k=n[P];for(let I in k){let F=k[I];if(F[C.id]===void 0)continue;let L=F[C.id];for(let O in L)u(L[O].object),delete L[O];delete F[C.id]}}}function _(C){for(let P in n){let k=n[P],I=C.isInstancedMesh===!0?C.id:0,F=k[I];if(F!==void 0){for(let L in F){let O=F[L];for(let X in O)u(O[X].object),delete O[X];delete F[L]}delete k[I],Object.keys(k).length===0&&delete n[P]}}}function A(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:g,releaseStatesOfObject:_,releaseStatesOfProgram:f,initAttributes:S,enableAttribute:m,disableUnusedAttributes:M}}function wm(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let x=0;x<u;x++)d+=c[x];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Am(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Sn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let _=f===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==Nt&&f!==Pn&&!_&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),g=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:x,maxVertexTextures:y,maxTextureSize:S,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:v,maxSamples:w,samples:g}}function Em(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Fn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let x=h.length!==0||d||n!==0||s;return s=d,n=h.length,x},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,x){let y=h.clippingPlanes,S=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||y===null||y.length===0||r&&!m)r?u(null):c();else{let M=r?0:n,b=M*4,v=p.clippingState||null;l.value=v,v=u(y,d,b,x);for(let w=0;w!==b;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,x,y){let S=h!==null?h.length:0,m=null;if(S!==0){if(m=l.value,y!==!0||m===null){let p=x+S*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,v=x;b!==S;++b,v+=4)a.copy(h[b]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}var Gr=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Mr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new xi(5,5,5),r=new Et({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:as});r.uniforms.tEquirect.value=t;let a=new st(s,r),o=t.minFilter;return t.minFilter===zn&&(t.minFilter=It),new Vs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Au=256,Tm=3,Cm=20,Zu=256,Ku=16,Rm=3,Im=new W,Pm=new Ce,Xo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vs(1,10,null),this._boxMesh=new st(new xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Im}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,x=l.autoClearDepth,y=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(Pm));let m=new Vs(n,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=x,l.autoClearStencil=y,e.background=S,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Au,vu(e))}_fromTexture(e,t){e.mapping===os||e.mapping===Xs?this._setSize(e.image.length===0?Au:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Eu(e,!1,!1),n=Math.log2(e)-Tm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Eu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===os||e.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Lm(),this._integrationMaterial=Dm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ku);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Rm)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Zu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Nm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Eu(i,e,t){return new Gr(i,{minFilter:zn,generateMipmaps:e,type:kn,colorSpace:di,depthBuffer:t})}function Vr(i,e,t){return new Et({name:i,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:un,blending:as,depthTest:!1,depthWrite:!1})}function Lm(){return Vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Dm(){return Vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ku}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Nm(){return Vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Tu(){return Vr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Cu(){return Vr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Um(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,x=!1){return d==null?null:x?a(d):r(d)}function r(d){if(d&&d.isTexture){let x=d.mapping;if(x===no||x===io)if(e.has(d)){let y=e.get(d).texture;return o(y,d.mapping)}else{let y=d.image;if(y&&y.height>0){let S=new Gr(y.height);return S.fromEquirectangularTexture(i,d),e.set(d,S),d.addEventListener("dispose",c),o(S.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let x=d.mapping,y=x===no||x===io,S=x===os||x===Xs;if(y||S){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Xo(i)),m=y?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return y&&M&&M.height>0||S&&M&&l(M)?(n===null&&(n=new Xo(i)),m=y?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,x){return x===no?d.mapping=os:x===io&&(d.mapping=Xs),d}function l(d){let x=0,y=6;for(let S=0;S<y;S++)d[S]!==void 0&&x++;return x===y}function c(d){let x=d.target;x.removeEventListener("dispose",c);let y=e.get(x);y!==void 0&&(e.delete(x),y.dispose())}function u(d){let x=d.target;x.removeEventListener("dispose",u);let y=t.get(x);y!==void 0&&(t.delete(x),y.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Fm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&fr("WebGLRenderer: "+n+" extension not supported."),s}}}function Om(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&e.remove(y.index);for(let m in y.attributes)e.remove(y.attributes[m]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let S=r.get(y);S&&(e.remove(S),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function c(y,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function u(y){let S=y.attributes;for(let m in S)e.update(S[m],i.ARRAY_BUFFER)}function h(y){let S=y.index,m=y.attributes.position,p=0;if(m===void 0)return;let M=S!==null?S.array.length:m.array.length/3-1,b=m.count>=65535?Qi:_r,v=new b(Math.ceil(M/3)*6,1),w=v.array;if(S!==null){let f=S.array;p=S.version;for(let _=0,A=0;_<M;_+=3){let E=f[_+0],C=f[_+1],P=f[_+2];w[A++]=E,w[A++]=C,w[A++]=C,w[A++]=P,w[A++]=P,w[A++]=E}}else{p=m.version;for(let f=0,_=0;f<M;f+=3){let A=f+0,E=f+1,C=f+2;w[_++]=A,w[_++]=E,w[_++]=E,w[_++]=C,w[_++]=C,w[_++]=A}}v.version=p;let g=r.get(y);g&&e.remove(g),r.set(y,v)}function d(y){let S=r.get(y);if(S){let m=y.index;m!==null&&S.version<m.version&&h(y)}else h(y);return r.get(y)}function x(){for(let y in s){let S=s[y].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:d,dispose:x}}function Bm(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,h*a,x),t.update(d,n,x))}function u(h,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,x);let S=0;for(let m=0;m<x;m++)S+=d[m];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function zm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function km(i,e,t){let n=new WeakMap,s=new pt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let A=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let x=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;x===!0&&(b=1),y===!0&&(b=2),S===!0&&(b=3);let v=o.attributes.position.count*b,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let g=new Float32Array(v*w*4*h),f=new gr(g,v,w,h);f.type=Pn,f.needsUpdate=!0;let _=b*4;for(let E=0;E<h;E++){let C=m[E],P=p[E],k=M[E],I=v*w*4*E;for(let F=0;F<C.count;F++){let L=F*_;x===!0&&(s.fromBufferAttribute(C,F),g[I+L+0]=s.x,g[I+L+1]=s.y,g[I+L+2]=s.z,g[I+L+3]=0),y===!0&&(s.fromBufferAttribute(P,F),g[I+L+4]=s.x,g[I+L+5]=s.y,g[I+L+6]=s.z,g[I+L+7]=0),S===!0&&(s.fromBufferAttribute(k,F),g[I+L+8]=s.x,g[I+L+9]=s.y,g[I+L+10]=s.z,g[I+L+11]=k.itemSize===4?s.w:1)}}d={count:h,texture:f,size:new He(v,w)},n.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let S=0;S<c.length;S++)x+=c[S];let y=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Gm(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==u&&(x.update(),r.set(x,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Vm={[Yl]:"LINEAR_TONE_MAPPING",[Zl]:"REINHARD_TONE_MAPPING",[Kl]:"CINEON_TONE_MAPPING",[$l]:"ACES_FILMIC_TONE_MAPPING",[jl]:"AGX_TONE_MAPPING",[Jl]:"NEUTRAL_TONE_MAPPING",[Ql]:"CUSTOM_TONE_MAPPING"};function Hm(i,e,t,n,s,r){let a=new cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new ht;u.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Oe([0,2,0,0,2,0],2));let h=new ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new st(u,h),x=new ss(-1,1,1,-1,0,1),y=null,S=null,m=!1,p,M=null,b=[],v=!1;this.setSize=function(w,g){a.setSize(w,g),o!==null&&o.setSize(w,g),l!==null&&l.setSize(w,g);for(let f=0;f<b.length;f++){let _=b[f];_.setSize&&_.setSize(w,g)}},this.setEffects=function(w){b=w,v=b.length>0&&b[0].isRenderPass===!0;let g=a.width,f=a.height;b.length>0&&o===null&&(o=new cn(g,f,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new cn(g,f,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&b.some(A=>A.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&c===null&&(c=new On(g,f),r===!0&&(c.format=Mi,c.type=ls)),a.dispose(),a.depthTexture=_?c:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let A=0;A<b.length;A++){let E=b[A];E.setSize&&E.setSize(g,f),_&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(w,g){if(m||w.toneMapping===Jn&&b.length===0)return!1;if(M=g,g!==null){let f=g.width,_=g.height;(a.width!==f||a.height!==_)&&this.setSize(f,_)}return v===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=Jn,!0},this.hasRenderPass=function(){return v},this.end=function(w,g){w.toneMapping=p,m=!0;let f=a,_=o;for(let A=0;A<b.length;A++){let E=b[A];E.enabled!==!1&&(E.render(w,_,f,g),E.needsSwap!==!1&&(f=_,_=_===o?l:o))}if(y!==w.outputColorSpace||S!==w.toneMapping){y=w.outputColorSpace,S=w.toneMapping,h.defines={},$e.getTransfer(y)===lt&&(h.defines.SRGB_TRANSFER="");let A=Vm[S];A&&(h.defines[A]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=f.texture,w.setRenderTarget(M),w.render(d,x),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var $u=new ln,Qu=new On(1,1),ju=new Sr(1),Ju=new gr,ef=new Oa,tf=new Mr,Ru=[],Iu=[],Pu=new Float32Array(16),Lu=new Float32Array(9),Du=new Float32Array(4);function Ks(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ru[s];if(r===void 0&&(r=new Float32Array(s),Ru[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function qo(i,e){let t=Iu[e];t===void 0&&(t=new Int32Array(e),Iu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Wm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function Zm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Du.set(n),i.uniformMatrix2fv(this.addr,!1,Du),Ft(t,n)}}function Km(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Lu.set(n),i.uniformMatrix3fv(this.addr,!1,Lu),Ft(t,n)}}function $m(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,n))return;Pu.set(n),i.uniformMatrix4fv(this.addr,!1,Pu),Ft(t,n)}}function Qm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function Jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function e1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function t1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function n1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function i1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function s1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function Yo(i){return i.version===0&&(i.compareFunction=cc,i.needsUpdate=!0),i}function r1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yo(Qu):r=$u,t.setTexture2D(e||r,s)}function a1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ef,s)}function o1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yo(ju):r=tf,t.setTextureCube(e||r,s)}function l1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ju,s)}function c1(i){switch(i){case 5126:return Wm;case 35664:return Xm;case 35665:return qm;case 35666:return Ym;case 35674:return Zm;case 35675:return Km;case 35676:return $m;case 5124:case 35670:return Qm;case 35667:case 35671:return jm;case 35668:case 35672:return Jm;case 35669:case 35673:return e1;case 5125:return t1;case 36294:return n1;case 36295:return i1;case 36296:return s1;case 35678:case 36198:case 36298:case 36306:case 35682:return r1;case 35679:case 36299:case 36307:return a1;case 35680:case 36300:case 36308:case 36293:return o1;case 36289:case 36303:case 36311:case 36292:return l1}}function h1(i,e){i.uniform1fv(this.addr,e)}function u1(i,e){let t=Ks(e,this.size,2);i.uniform2fv(this.addr,t)}function f1(i,e){let t=Ks(e,this.size,3);i.uniform3fv(this.addr,t)}function d1(i,e){let t=Ks(e,this.size,4);i.uniform4fv(this.addr,t)}function p1(i,e){let t=Ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function m1(i,e){let t=Ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function g1(i,e){let t=Ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function x1(i,e){i.uniform1iv(this.addr,e)}function _1(i,e){i.uniform2iv(this.addr,e)}function y1(i,e){i.uniform3iv(this.addr,e)}function v1(i,e){i.uniform4iv(this.addr,e)}function M1(i,e){i.uniform1uiv(this.addr,e)}function S1(i,e){i.uniform2uiv(this.addr,e)}function b1(i,e){i.uniform3uiv(this.addr,e)}function w1(i,e){i.uniform4uiv(this.addr,e)}function A1(i,e,t){let n=this.cache,s=e.length,r=qo(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yo(Qu):a=$u;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function E1(i,e,t){let n=this.cache,s=e.length,r=qo(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ef,r[a])}function T1(i,e,t){let n=this.cache,s=e.length,r=qo(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yo(ju):a=tf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function C1(i,e,t){let n=this.cache,s=e.length,r=qo(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ju,r[a])}function R1(i){switch(i){case 5126:return h1;case 35664:return u1;case 35665:return f1;case 35666:return d1;case 35674:return p1;case 35675:return m1;case 35676:return g1;case 5124:case 35670:return x1;case 35667:case 35671:return _1;case 35668:case 35672:return y1;case 35669:case 35673:return v1;case 5125:return M1;case 36294:return S1;case 36295:return b1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return E1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return C1}}var wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=c1(t.type)}},Ac=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R1(t.type)}},Ec=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Sc=/(\w+)(\])?(\[|\.)?/g;function Nu(i,e){i.seq.push(e),i.map[e.id]=e}function I1(i,e,t){let n=i.name,s=n.length;for(Sc.lastIndex=0;;){let r=Sc.exec(n),a=Sc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Nu(t,c===void 0?new wc(o,i,e):new Ac(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Ec(o),Nu(t,h)),t=h}}}var Ys=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);I1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Uu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var P1=37297,L1=0;function D1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Fu=new We;function N1(i){$e._getMatrix(Fu,$e.workingColorSpace,i);let e=`mat3( ${Fu.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(i)){case pr:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ou(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+D1(i.getShaderSource(e),o)}else return r}function U1(i,e){let t=N1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var F1={[Yl]:"Linear",[Zl]:"Reinhard",[Kl]:"Cineon",[$l]:"ACESFilmic",[jl]:"AgX",[Jl]:"Neutral",[Ql]:"Custom"};function O1(i,e){let t=F1[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wo=new W;function B1(){$e.getLuminanceCoefficients(Wo);let i=Wo.x.toFixed(4),e=Wo.y.toFixed(4),t=Wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function k1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function G1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function kr(i){return i!==""}function Bu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var V1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tc(i){return i.replace(V1,H1)}function H1(i,e){let t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Tc(t)}var W1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ku(i){return i.replace(W1,X1)}function X1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var q1={[Ir]:"SHADOWMAP_TYPE_PCF",[Hs]:"SHADOWMAP_TYPE_VSM"};function Y1(i){return q1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Z1={[Xs]:"ENVMAP_MODE_REFRACTION"};function K1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Z1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $1={[to]:"ENVMAP_BLENDING_MULTIPLY",[su]:"ENVMAP_BLENDING_MIX",[ru]:"ENVMAP_BLENDING_ADD"};function Q1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$1[i.combine]||"ENVMAP_BLENDING_NONE"}function j1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Y1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=K1(t),h=Q1(t),d=z1(t),x=k1(r),y=s.createProgram(),S,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(kr).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(kr).join(`
`),m.length>0&&(m+=`
`)):(S=[Gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),m=[Gu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Jn?O1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,U1("linearToOutputTexel",t.outputColorSpace),B1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kr).join(`
`)),a=Tc(a),a=Bu(a,t),a=zu(a,t),o=Tc(o),o=Bu(o,t),o=zu(o,t),a=ku(a),o=ku(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=p+S+a,b=p+m+o,v=Uu(s,s.VERTEX_SHADER,M),w=Uu(s,s.FRAGMENT_SHADER,b);s.attachShader(y,v),s.attachShader(y,w),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function g(E){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(y)||"",P=s.getShaderInfoLog(v)||"",k=s.getShaderInfoLog(w)||"",I=C.trim(),F=P.trim(),L=k.trim(),O=!0,X=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,v,w);else{let U=Ou(s,v,"vertex"),Q=Ou(s,w,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+U+`
`+Q)}else I!==""?ke("WebGLProgram: Program Info Log:",I):(F===""||L==="")&&(X=!1);X&&(E.diagnostics={runnable:O,programLog:I,vertexShader:{log:F,prefix:S},fragmentShader:{log:L,prefix:m}})}s.deleteShader(v),s.deleteShader(w),f=new Ys(s,y),_=G1(s,y)}let f;this.getUniforms=function(){return f===void 0&&g(this),f};let _;this.getAttributes=function(){return _===void 0&&g(this),_};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(y,P1)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L1++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=v,this.fragmentShader=w,this}var J1=0,Cc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rc(e),t.set(e,n)),n}},Rc=class{constructor(e){this.id=J1++,this.code=e,this.usedTimes=0}};function eg(i){return i===Bi||i===Fr||i===Or}function tg(i,e,t,n,s,r){let a=new xr,o=new Cc,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(f){return l.add(f),f===0?"uv":`uv${f}`}function y(f,_,A,E,C,P){let k=E.fog,I=C.geometry,F=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?E.environment:null,L=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,O=e.get(f.envMap||F,L),X=d[f.type],U=n.precision;f.precision!==null&&(U=n.getMaxPrecision(f.precision),U!==f.precision&&ke("WebGLProgram.getParameters:",f.precision,"not supported, using",U,"instead."));let Q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,J=Q!==void 0?Q.length:0,ue=0;I.morphAttributes.position!==void 0&&(ue=1),I.morphAttributes.normal!==void 0&&(ue=2),I.morphAttributes.color!==void 0&&(ue=3);let z,N,V,q;if(X){let we=ti[X];z=we.vertexShader,N=we.fragmentShader}else{z=f.vertexShader,N=f.fragmentShader;let we=o.getVertexShaderStage(f),ut=o.getFragmentShaderStage(f);o.update(f,we,ut),V=we.id,q=ut.id}let K=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),ce=C.isInstancedMesh===!0,he=C.isBatchedMesh===!0,le=!!f.map,ae=!!f.matcap,Ee=!!O,me=Ee&&O.isPMREMTexture===!0,Be=!!f.aoMap,qe=!!f.lightMap,ze=!!f.bumpMap&&f.wireframe===!1,Je=!!f.normalMap,Qt=!!f.displacementMap,At=!!f.emissiveMap,Tt=!!f.metalnessMap,jt=!!f.roughnessMap,Lt=f.anisotropy>0,H=f.clearcoat>0,Yt=f.diffuseRoughness>0,Ge=f.dispersion>0,xt=f.retroreflectivity>0,ve=f.iridescence>0,vt=f.sheen>0,Le=f.transmission>0,Ue=Lt&&!!f.anisotropyMap,D=H&&!!f.clearcoatMap,T=H&&!!f.clearcoatNormalMap,Z=H&&!!f.clearcoatRoughnessMap,fe=Yt&&!!f.diffuseRoughnessMap,oe=ve&&!!f.iridescenceMap,ge=ve&&!!f.iridescenceThicknessMap,Se=vt&&!!f.sheenColorMap,ne=vt&&!!f.sheenRoughnessMap,se=!!f.specularMap,_e=!!f.specularColorMap,B=!!f.specularIntensityMap,re=Le&&!!f.transmissionMap,te=Le&&!!f.thicknessMap,ye=!!f.gradientMap,pe=!!f.alphaMap,xe=f.alphaTest>0,Ne=!!f.alphaHash,Ke=!!f.extensions,de=Jn;f.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(de=i.toneMapping);let Fe=me?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ye={shaderID:X,shaderType:f.type,shaderName:f.name,vertexShader:z,fragmentShader:N,defines:f.defines,customVertexShaderID:V,customFragmentShaderID:q,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:U,batching:he,batchingColor:he&&C._colorsTexture!==null,instancing:ce,instancingColor:ce&&C.instanceColor!==null,instancingMorph:ce&&C.morphTexture!==null,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:le,matcap:ae,envMap:Ee,envMapMode:Ee&&O.mapping,envMapPMREM:me,envMapMaxLod:me?Fe.length-1:null,envMapSize:me?Fe[0].width:null,aoMap:Be,lightMap:qe,bumpMap:ze,normalMap:Je,displacementMap:Qt,emissiveMap:At,normalMapObjectSpace:Je&&f.normalMapType===lu,normalMapTangentSpace:Je&&f.normalMapType===Vo,packedNormalMap:Je&&f.normalMapType===Vo&&eg(f.normalMap.format),metalnessMap:Tt,roughnessMap:jt,anisotropy:Lt,anisotropyMap:Ue,clearcoat:H,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:Yt,diffuseRoughnessMap:fe,dispersion:Ge,retroreflection:xt,iridescence:ve,iridescenceMap:oe,iridescenceThicknessMap:ge,sheen:vt,sheenColorMap:Se,sheenRoughnessMap:ne,specularMap:se,specularColorMap:_e,specularIntensityMap:B,transmission:Le,transmissionMap:re,thicknessMap:te,gradientMap:ye,opaque:f.transparent===!1&&f.blending===Ws&&f.alphaToCoverage===!1,alphaMap:pe,alphaTest:xe,alphaHash:Ne,combine:f.combine,mapUv:le&&x(f.map.channel),aoMapUv:Be&&x(f.aoMap.channel),lightMapUv:qe&&x(f.lightMap.channel),bumpMapUv:ze&&x(f.bumpMap.channel),normalMapUv:Je&&x(f.normalMap.channel),displacementMapUv:Qt&&x(f.displacementMap.channel),emissiveMapUv:At&&x(f.emissiveMap.channel),metalnessMapUv:Tt&&x(f.metalnessMap.channel),roughnessMapUv:jt&&x(f.roughnessMap.channel),anisotropyMapUv:Ue&&x(f.anisotropyMap.channel),clearcoatMapUv:D&&x(f.clearcoatMap.channel),clearcoatNormalMapUv:T&&x(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&x(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&x(f.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&x(f.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&x(f.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&x(f.sheenColorMap.channel),sheenRoughnessMapUv:ne&&x(f.sheenRoughnessMap.channel),specularMapUv:se&&x(f.specularMap.channel),specularColorMapUv:_e&&x(f.specularColorMap.channel),specularIntensityMapUv:B&&x(f.specularIntensityMap.channel),transmissionMapUv:re&&x(f.transmissionMap.channel),thicknessMapUv:te&&x(f.thicknessMap.channel),alphaMapUv:pe&&x(f.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Je||Lt),vertexNormals:!!I.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(le||pe),fog:!!k,useFog:f.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||I.attributes.normal===void 0&&Je===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:j,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ue,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:P.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:le&&f.map.isVideoTexture===!0&&$e.getTransfer(f.map.colorSpace)===lt,decodeVideoTextureEmissive:At&&f.emissiveMap.isVideoTexture===!0&&$e.getTransfer(f.emissiveMap.colorSpace)===lt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===$n,flipSided:f.side===un,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Ke&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&f.extensions.multiDraw===!0||he)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function S(f){let _=[];if(f.shaderID?_.push(f.shaderID):(_.push(f.customVertexShaderID),_.push(f.customFragmentShaderID)),f.defines!==void 0)for(let A in f.defines)_.push(A),_.push(f.defines[A]);return f.isRawShaderMaterial===!1&&(m(_,f),p(_,f),_.push(i.outputColorSpace)),_.push(f.customProgramCacheKey),_.join()}function m(f,_){f.push(_.precision),f.push(_.outputColorSpace),f.push(_.envMapMode),f.push(_.envMapPMREM),f.push(_.envMapMaxLod),f.push(_.envMapSize),f.push(_.mapUv),f.push(_.alphaMapUv),f.push(_.lightMapUv),f.push(_.aoMapUv),f.push(_.bumpMapUv),f.push(_.normalMapUv),f.push(_.displacementMapUv),f.push(_.emissiveMapUv),f.push(_.metalnessMapUv),f.push(_.roughnessMapUv),f.push(_.anisotropyMapUv),f.push(_.clearcoatMapUv),f.push(_.clearcoatNormalMapUv),f.push(_.clearcoatRoughnessMapUv),f.push(_.diffuseRoughnessMapUv),f.push(_.iridescenceMapUv),f.push(_.iridescenceThicknessMapUv),f.push(_.sheenColorMapUv),f.push(_.sheenRoughnessMapUv),f.push(_.specularMapUv),f.push(_.specularColorMapUv),f.push(_.specularIntensityMapUv),f.push(_.transmissionMapUv),f.push(_.thicknessMapUv),f.push(_.combine),f.push(_.fogExp2),f.push(_.sizeAttenuation),f.push(_.morphTargetsCount),f.push(_.numSunLights),f.push(_.numDirLights),f.push(_.numPointLights),f.push(_.numSpotLights),f.push(_.numSpotLightMaps),f.push(_.numHemiLights),f.push(_.numRectAreaLights),f.push(_.numSunLightShadows),f.push(_.numDirLightShadows),f.push(_.numPointLightShadows),f.push(_.numSpotLightShadows),f.push(_.numSpotLightShadowsWithMaps),f.push(_.numLightProbes),f.push(_.numLightProbeGrids),f.push(_.shadowMapType),f.push(_.toneMapping),f.push(_.numClippingPlanes),f.push(_.numClipIntersection),f.push(_.depthPacking)}function p(f,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function M(f){let _=d[f.type],A;if(_){let E=ti[_];A=Su.clone(E.uniforms)}else A=f.uniforms;return A}function b(f,_){let A=u.get(_);return A!==void 0?++A.usedTimes:(A=new j1(i,_,f,s),c.push(A),u.set(_,A)),A}function v(f){if(--f.usedTimes===0){let _=c.indexOf(f);c[_]=c[c.length-1],c.pop(),u.delete(f.cacheKey),f.destroy()}}function w(f){o.remove(f)}function g(){o.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:M,acquireProgram:b,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:g}}function ng(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ig(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Vu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let x=0;return d.isInstancedMesh&&(x+=2),d.isSkinnedMesh&&(x+=1),x}function o(d,x,y,S,m,p){let M=i[e];return M===void 0?(M={id:d.id,object:d,geometry:x,material:y,materialVariant:a(d),groupOrder:S,renderOrder:d.renderOrder,z:m,group:p},i[e]=M):(M.id=d.id,M.object=d,M.geometry=x,M.material=y,M.materialVariant=a(d),M.groupOrder=S,M.renderOrder=d.renderOrder,M.z=m,M.group=p),e++,M}function l(d,x,y,S,m,p,M){M.reversedDepth===!0&&(m=-m);let b=o(d,x,y,S,m,p);y.transmission>0?n.push(b):y.transparent===!0?s.push(b):t.push(b)}function c(d,x,y,S,m,p){let M=o(d,x,y,S,m,p);y.transmission>0?n.unshift(M):y.transparent===!0?s.unshift(M):t.unshift(M)}function u(d,x){t.length>1&&t.sort(d||ig),n.length>1&&n.sort(x||Vu),s.length>1&&s.sort(x||Vu)}function h(){for(let d=e,x=i.length;d<x;d++){let y=i[d];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function sg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Hu,i.set(n,[a])):s>=r.length?(a=new Hu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function rg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Ce};break;case"SpotLight":t={position:new W,direction:new W,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function ag(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var og=0;function lg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function cg(i){let e=new rg,t=ag(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let s=new W,r=new rt,a=new rt;function o(c){let u=0,h=0,d=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let x=0,y=0,S=0,m=0,p=0,M=0,b=0,v=0,w=0,g=0,f=0,_=0,A=0,E=0;c.sort(lg);for(let P=0,k=c.length;P<k;P++){let I=c[P],F=I.color,L=I.intensity,O=I.distance,X=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Bi?X=I.shadow.map.texture:X=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=F.r*L,h+=F.g*L,d+=F.b*L;else if(I.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(I.sh.coefficients[U],L);E++}else if(I.isSunLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,J=t.get(I);J.shadowIntensity=Q.intensity,J.shadowBias=Q.bias,J.shadowNormalBias=Q.normalBias,J.shadowRadius=Q.radius,J.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[y]=J,n.sunShadowMap[y]=X;let ue=Q.getViewportCount();for(let z=0;z<ue;z++)n.sunShadowMatrix[S+z]=Q.getMatrix(z),n.sunShadowCascade[S+z]=Q._cascadeData[z];S+=ue,y++}n.sun[x]=U,x++}else if(I.isDirectionalLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,J=t.get(I);J.shadowIntensity=Q.intensity,J.shadowBias=Q.bias,J.shadowNormalBias=Q.normalBias,J.shadowRadius=Q.radius,J.shadowMapSize=Q.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=I.shadow.matrix,w++}n.directional[m]=U,m++}else if(I.isSpotLight){let U=e.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(F).multiplyScalar(L),U.distance=O,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,n.spot[M]=U;let Q=I.shadow;if(I.map&&(n.spotLightMap[_]=I.map,_++,Q.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[M]=Q.matrix,I.castShadow){let J=t.get(I);J.shadowIntensity=Q.intensity,J.shadowBias=Q.bias,J.shadowNormalBias=Q.normalBias,J.shadowRadius=Q.radius,J.shadowMapSize=Q.mapSize,n.spotShadow[M]=J,n.spotShadowMap[M]=X,f++}M++}else if(I.isRectAreaLight){let U=e.get(I);U.color.copy(F).multiplyScalar(L),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=U,b++}else if(I.isPointLight){let U=e.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){let Q=I.shadow,J=t.get(I);J.shadowIntensity=Q.intensity,J.shadowBias=Q.bias,J.shadowNormalBias=Q.normalBias,J.shadowRadius=Q.radius,J.shadowMapSize=Q.mapSize,J.shadowCameraNear=Q.camera.near,J.shadowCameraFar=Q.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=X,n.pointShadowMatrix[p]=I.shadow.matrix,g++}n.point[p]=U,p++}else if(I.isHemisphereLight){let U=e.get(I);U.skyColor.copy(I.color).multiplyScalar(L),U.groundColor.copy(I.groundColor).multiplyScalar(L),n.hemi[v]=U,v++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let C=n.hash;(C.sunLength!==x||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==M||C.rectAreaLength!==b||C.hemiLength!==v||C.numSunShadows!==y||C.numDirectionalShadows!==w||C.numPointShadows!==g||C.numSpotShadows!==f||C.numSpotMaps!==_||C.numLightProbes!==E)&&(n.sun.length=x,n.directional.length=m,n.spot.length=M,n.rectArea.length=b,n.point.length=p,n.hemi.length=v,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=g,n.pointShadowMap.length=g,n.pointShadowMatrix.length=g,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+_-A,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,C.sunLength=x,C.directionalLength=m,C.pointLength=p,C.spotLength=M,C.rectAreaLength=b,C.hemiLength=v,C.numSunShadows=y,C.numDirectionalShadows=w,C.numPointShadows=g,C.numSpotShadows=f,C.numSpotMaps=_,C.numLightProbes=E,n.version=og++)}function l(c,u){let h=0,d=0,x=0,y=0,S=0,m=0,p=u.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let v=c[M];if(v.isSunLight){let w=n.sun[h];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),h++}else if(v.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(v.isSpotLight){let w=n.spot[y];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),y++}else if(v.isRectAreaLight){let w=n.rectArea[S];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),S++}else if(v.isPointLight){let w=n.point[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),x++}else if(v.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Wu(i){let e=new cg(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function hg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Wu(i),e.set(s,[o])):r>=a.length?(o=new Wu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ug=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,dg=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],pg=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Xu=new rt,zr=new W,bc=new W;function mg(i,e,t){let n=new Di,s=new He,r=new He,a=new pt,o=new Ga,l=new Va,c={},u=t.maxTextureSize,h={[Oi]:un,[un]:Oi,[$n]:$n},d=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:ug,fragmentShader:fg}),x=d.clone();x.defines.HORIZONTAL_PASS=1;let y=new ht;y.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new st(y,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ir;let p=this.type;this.render=function(g,f,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||g.length===0)return;this.type===Vh&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ir);let A=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(as),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let k=p!==this.type;k&&f.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(F=>F.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,F=g.length;I<F;I++){let L=g[I],O=L.shadow;if(O===void 0){ke("WebGLShadowMap:",L,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let X=O.getFrameExtents();s.multiply(X),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,O.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=U,O.map===null||k===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Hs){if(L.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new cn(s.x,s.y,{format:Bi,type:kn,minFilter:It,magFilter:It,generateMipmaps:!1}),O.map.texture.name=L.name+".shadowMap",O.map.depthTexture=new On(s.x,s.y,Pn),O.map.depthTexture.name=L.name+".shadowMapDepth",O.map.depthTexture.format=fi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ct,O.map.depthTexture.magFilter=ct}else L.isPointLight?(O.map=new Gr(s.x),O.map.depthTexture=new Sr(s.x,Mn)):(O.map=new cn(s.x,s.y),O.map.depthTexture=new On(s.x,s.y,Mn)),O.map.depthTexture.name=L.name+".shadowMap",O.map.depthTexture.format=fi,this.type===Ir?(O.map.depthTexture.compareFunction=U?lc:oc,O.map.depthTexture.minFilter=It,O.map.depthTexture.magFilter=It):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ct,O.map.depthTexture.magFilter=ct);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let Q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();L.isPointLight!==!0&&O.updateMatrices(L,_);let J=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:_.layers;for(let ue=0;ue<Q;ue++){let z=O.getCamera(ue);if(L.isPointLight){let N=O.camera,V=O.matrix,q=L.distance||N.far;q!==N.far&&(N.far=q,N.updateProjectionMatrix()),zr.setFromMatrixPosition(L.matrixWorld),N.position.copy(zr),bc.copy(N.position),bc.add(dg[ue]),N.up.copy(pg[ue]),N.lookAt(bc),N.updateMatrixWorld(),V.makeTranslation(-zr.x,-zr.y,-zr.z),Xu.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Xu,N.coordinateSystem,N.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,ue),i.clear();else{ue===0&&(i.setRenderTarget(O.map),i.clear());let N=O.getViewport(ue);a.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),P.viewport(a)}n=O.getFrustum(ue),v(f,_,z,L,J,this.type)}O.isPointLightShadow!==!0&&this.type===Hs&&M(O,_),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(A,E,C)};function M(g,f){let _=e.update(S);d.defines.VSM_SAMPLES!==g.blurSamples&&(d.defines.VSM_SAMPLES=g.blurSamples,x.defines.VSM_SAMPLES=g.blurSamples,d.needsUpdate=!0,x.needsUpdate=!0),g.mapPass===null?g.mapPass=new cn(s.x,s.y,{format:Bi,type:kn}):(g.mapPass.width!==g.map.width||g.mapPass.height!==g.map.height)&&g.mapPass.setSize(g.map.width,g.map.height),d.uniforms.shadow_pass.value=g.map.depthTexture,d.uniforms.resolution.value.set(g.map.width,g.map.height),d.uniforms.radius.value=g.radius,i.setRenderTarget(g.mapPass),i.clear(),i.renderBufferDirect(f,null,_,d,S,null),x.uniforms.shadow_pass.value=g.mapPass.texture,x.uniforms.resolution.value.set(g.map.width,g.map.height),x.uniforms.radius.value=g.radius,i.setRenderTarget(g.map),i.clear(),i.renderBufferDirect(f,null,_,x,S,null)}function b(g,f,_,A){let E=null,C=_.isPointLight===!0?g.customDistanceMaterial:g.customDepthMaterial;if(C!==void 0)E=C;else if(E=_.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let P=E.uuid,k=f.uuid,I=c[P];I===void 0&&(I={},c[P]=I);let F=I[k];F===void 0&&(F=E.clone(),I[k]=F,f.addEventListener("dispose",w)),E=F}if(E.visible=f.visible,E.wireframe=f.wireframe,A===Hs?E.side=f.shadowSide!==null?f.shadowSide:f.side:E.side=f.shadowSide!==null?f.shadowSide:h[f.side],E.alphaMap=f.alphaMap,E.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,E.map=f.map,E.clipShadows=f.clipShadows,E.clippingPlanes=f.clippingPlanes,E.clipIntersection=f.clipIntersection,E.displacementMap=f.displacementMap,E.displacementScale=f.displacementScale,E.displacementBias=f.displacementBias,E.wireframeLinewidth=f.wireframeLinewidth,E.linewidth=f.linewidth,_.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let P=i.properties.get(E);P.light=_}return E}function v(g,f,_,A,E,C){if(g.visible===!1)return;if(g.layers.test(E)&&(g.isMesh||g.isLine||g.isPoints)&&(g.castShadow||g.receiveShadow&&C===Hs)&&(!g.frustumCulled||g.intersectsFrustum(n))){g.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,g.matrixWorld);let I=e.update(g),F=g.material;if(Array.isArray(F)){let L=I.groups;for(let O=0,X=L.length;O<X;O++){let U=L[O],Q=F[U.materialIndex];if(Q&&Q.visible){let J=b(g,Q,A,C);g.onBeforeShadow(i,g,f,_,I,J,U),i.renderBufferDirect(_,null,I,J,g,U),g.onAfterShadow(i,g,f,_,I,J,U)}}}else if(F.visible){let L=b(g,F,A,C);g.onBeforeShadow(i,g,f,_,I,L,null),i.renderBufferDirect(_,null,I,L,g,null),g.onAfterShadow(i,g,f,_,I,L,null)}}let k=g.children;for(let I=0,F=k.length;I<F;I++)v(k[I],f,_,A,E,C)}function w(g){g.target.removeEventListener("dispose",w);for(let _ in c){let A=c[_],E=g.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function gg(i,e){function t(){let B=!1,re=new pt,te=null,ye=new pt(0,0,0,0);return{setMask:function(pe){te!==pe&&!B&&(i.colorMask(pe,pe,pe,pe),te=pe)},setLocked:function(pe){B=pe},setClear:function(pe,xe,Ne,Ke,de){de===!0&&(pe*=Ke,xe*=Ke,Ne*=Ke),re.set(pe,xe,Ne,Ke),ye.equals(re)===!1&&(i.clearColor(pe,xe,Ne,Ke),ye.copy(re))},reset:function(){B=!1,te=null,ye.set(-1,0,0,0)}}}function n(){let B=!1,re=!1,te=null,ye=null,pe=null;return{setReversed:function(xe){if(re!==xe){let Ne=e.get("EXT_clip_control");xe?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),re=xe;let Ke=pe;pe=null,this.setClear(Ke)}},getReversed:function(){return re},setTest:function(xe){xe?j(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(xe){te!==xe&&!B&&(i.depthMask(xe),te=xe)},setFunc:function(xe){if(re&&(xe=yu[xe]),ye!==xe){switch(xe){case wa:i.depthFunc(i.NEVER);break;case Aa:i.depthFunc(i.ALWAYS);break;case Ea:i.depthFunc(i.LESS);break;case Fs:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case Ca:i.depthFunc(i.GEQUAL);break;case Ra:i.depthFunc(i.GREATER);break;case Ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=xe}},setLocked:function(xe){B=xe},setClear:function(xe){pe!==xe&&(pe=xe,re&&(xe=1-xe),i.clearDepth(xe))},reset:function(){B=!1,te=null,ye=null,pe=null,re=!1}}}function s(){let B=!1,re=null,te=null,ye=null,pe=null,xe=null,Ne=null,Ke=null,de=null;return{setTest:function(Fe){B||(Fe?j(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(Fe){re!==Fe&&!B&&(i.stencilMask(Fe),re=Fe)},setFunc:function(Fe,Ye,we){(te!==Fe||ye!==Ye||pe!==we)&&(i.stencilFunc(Fe,Ye,we),te=Fe,ye=Ye,pe=we)},setOp:function(Fe,Ye,we){(xe!==Fe||Ne!==Ye||Ke!==we)&&(i.stencilOp(Fe,Ye,we),xe=Fe,Ne=Ye,Ke=we)},setLocked:function(Fe){B=Fe},setClear:function(Fe){de!==Fe&&(i.clearStencil(Fe),de=Fe)},reset:function(){B=!1,re=null,te=null,ye=null,pe=null,xe=null,Ne=null,Ke=null,de=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},h={},d={},x=new WeakMap,y=[],S=null,m=!1,p=null,M=null,b=null,v=null,w=null,g=null,f=null,_=new Ce(0,0,0),A=0,E=!1,C=null,P=null,k=null,I=null,F=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,X=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(U)[1]),O=X>=1):U.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),O=X>=2);let Q=null,J={},ue=i.getParameter(i.SCISSOR_BOX),z=i.getParameter(i.VIEWPORT),N=new pt().fromArray(ue),V=new pt().fromArray(z);function q(B,re,te,ye){let pe=new Uint8Array(4),xe=i.createTexture();i.bindTexture(B,xe),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<te;Ne++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(re+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return xe}let K={};K[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(Fs),ze(!1),Je(Hl),j(i.CULL_FACE),Be(as);function j(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function ce(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function he(B,re){return d[B]!==re?(i.bindFramebuffer(B,re),d[B]=re,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=re),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=re),!0):!1}function le(B,re){let te=y,ye=!1;if(B){te=x.get(re),te===void 0&&(te=[],x.set(re,te));let pe=B.textures;if(te.length!==pe.length||te[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Ne=pe.length;xe<Ne;xe++)te[xe]=i.COLOR_ATTACHMENT0+xe;te.length=pe.length,ye=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,ye=!0);ye&&i.drawBuffers(te)}function ae(B){return S!==B?(i.useProgram(B),S=B,!0):!1}let Ee={[fn]:i.FUNC_ADD,[Hh]:i.FUNC_SUBTRACT,[Wh]:i.FUNC_REVERSE_SUBTRACT};Ee[Xh]=i.MIN,Ee[qh]=i.MAX;let me={[jn]:i.ZERO,[In]:i.ONE,[Yh]:i.SRC_COLOR,[Bn]:i.SRC_ALPHA,[Jh]:i.SRC_ALPHA_SATURATE,[Qh]:i.DST_COLOR,[Kh]:i.DST_ALPHA,[Zh]:i.ONE_MINUS_SRC_COLOR,[vi]:i.ONE_MINUS_SRC_ALPHA,[jh]:i.ONE_MINUS_DST_COLOR,[$h]:i.ONE_MINUS_DST_ALPHA,[eu]:i.CONSTANT_COLOR,[tu]:i.ONE_MINUS_CONSTANT_COLOR,[nu]:i.CONSTANT_ALPHA,[iu]:i.ONE_MINUS_CONSTANT_ALPHA};function Be(B,re,te,ye,pe,xe,Ne,Ke,de,Fe){if(B===as){m===!0&&(ce(i.BLEND),m=!1);return}if(m===!1&&(j(i.BLEND),m=!0),B!==Qn){if(B!==p||Fe!==E){if((M!==fn||w!==fn)&&(i.blendEquation(i.FUNC_ADD),M=fn,w=fn),Fe)switch(B){case Ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFunc(i.ONE,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",B);break}else switch(B){case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xl:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ql:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",B);break}b=null,v=null,g=null,f=null,_.set(0,0,0),A=0,p=B,E=Fe}return}pe=pe||re,xe=xe||te,Ne=Ne||ye,(re!==M||pe!==w)&&(i.blendEquationSeparate(Ee[re],Ee[pe]),M=re,w=pe),(te!==b||ye!==v||xe!==g||Ne!==f)&&(i.blendFuncSeparate(me[te],me[ye],me[xe],me[Ne]),b=te,v=ye,g=xe,f=Ne),(Ke.equals(_)===!1||de!==A)&&(i.blendColor(Ke.r,Ke.g,Ke.b,de),_.copy(Ke),A=de),p=B,E=!1}function qe(B,re){B.side===$n?ce(i.CULL_FACE):j(i.CULL_FACE);let te=B.side===un;re&&(te=!te),ze(te),B.blending===Ws&&B.transparent===!1?Be(as):Be(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let ye=B.stencilWrite;o.setTest(ye),ye&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),At(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(B){C!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),C=B)}function Je(B){B!==kh?(j(i.CULL_FACE),B!==P&&(B===Hl?i.cullFace(i.BACK):B===Gh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),P=B}function Qt(B){B!==k&&(O&&i.lineWidth(B),k=B)}function At(B,re,te){B?(j(i.POLYGON_OFFSET_FILL),(I!==re||F!==te)&&(I=re,F=te,a.getReversed()&&(re=-re,te=-te),i.polygonOffset(re,te))):ce(i.POLYGON_OFFSET_FILL)}function Tt(B){B?j(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function jt(B){B===void 0&&(B=i.TEXTURE0+L-1),Q!==B&&(i.activeTexture(B),Q=B)}function Lt(B,re,te){te===void 0&&(Q===null?te=i.TEXTURE0+L-1:te=Q);let ye=J[te];ye===void 0&&(ye={type:void 0,texture:void 0},J[te]=ye),(ye.type!==B||ye.texture!==re)&&(Q!==te&&(i.activeTexture(te),Q=te),i.bindTexture(B,re||K[B]),ye.type=B,ye.texture=re)}function H(){let B=J[Q];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Yt(){try{i.compressedTexImage2D(...arguments)}catch(B){Ve("WebGLState:",B)}}function Ge(){try{i.compressedTexImage3D(...arguments)}catch(B){Ve("WebGLState:",B)}}function xt(){try{i.texSubImage2D(...arguments)}catch(B){Ve("WebGLState:",B)}}function ve(){try{i.texSubImage3D(...arguments)}catch(B){Ve("WebGLState:",B)}}function vt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Ve("WebGLState:",B)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Ve("WebGLState:",B)}}function Ue(){try{i.texStorage2D(...arguments)}catch(B){Ve("WebGLState:",B)}}function D(){try{i.texStorage3D(...arguments)}catch(B){Ve("WebGLState:",B)}}function T(){try{i.texImage2D(...arguments)}catch(B){Ve("WebGLState:",B)}}function Z(){try{i.texImage3D(...arguments)}catch(B){Ve("WebGLState:",B)}}function fe(B){return h[B]!==void 0?h[B]:i.getParameter(B)}function oe(B,re){h[B]!==re&&(i.pixelStorei(B,re),h[B]=re)}function ge(B){N.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),N.copy(B))}function Se(B){V.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),V.copy(B))}function ne(B,re){let te=c.get(re);te===void 0&&(te=new WeakMap,c.set(re,te));let ye=te.get(B);ye===void 0&&(ye=i.getUniformBlockIndex(re,B.name),i.uniformBlockBinding(re,ye,ye),te.set(B,ye))}function se(B,re,te){let pe=c.get(re).get(B);l[pe]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,te),l[pe]=te)}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Q=null,J={},d={},l={},x=new WeakMap,y=[],S=null,m=!1,p=null,M=null,b=null,v=null,w=null,g=null,f=null,_=new Ce(0,0,0),A=0,E=!1,C=null,P=null,k=null,I=null,F=null,N.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:ce,bindFramebuffer:he,drawBuffers:le,useProgram:ae,setBlending:Be,setMaterial:qe,setFlipSided:ze,setCullFace:Je,setLineWidth:Qt,setPolygonOffset:At,setScissorTest:Tt,activeTexture:jt,bindTexture:Lt,unbindTexture:H,compressedTexImage2D:Yt,compressedTexImage3D:Ge,texImage2D:T,texImage3D:Z,pixelStorei:oe,getParameter:fe,updateUBOMapping:ne,uniformBlockBinding:se,texStorage2D:Ue,texStorage3D:D,texSubImage2D:xt,texSubImage3D:ve,compressedTexSubImage2D:vt,compressedTexSubImage3D:Le,scissor:ge,viewport:Se,reset:_e}}function xg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,u=new WeakMap,h=new Set,d,x=new WeakMap,y=new Set,S=new FinalizationRegistry(D=>y.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,T){return m?new OffscreenCanvas(D,T):mr("canvas")}function M(D,T,Z){let fe=1,oe=Ue(D);if((oe.width>Z||oe.height>Z)&&(fe=Z/Math.max(oe.width,oe.height)),fe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ge=Math.floor(fe*oe.width),Se=Math.floor(fe*oe.height);d===void 0&&(d=p(ge,Se));let ne=T?p(ge,Se):d;return ne.width=ge,ne.height=Se,ne.getContext("2d").drawImage(D,0,0,ge,Se),ke("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ge+"x"+Se+")."),ne}else return"data"in D&&ke("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),D;return D}function b(D){return D.generateMipmaps}function v(D){i.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(D,T,Z,fe,oe,ge=!1){if(D!==null){if(i[D]!==void 0)return i[D];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Se;fe&&(Se=e.get("EXT_texture_norm16"),Se||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=T;if(T===i.RED&&(Z===i.FLOAT&&(ne=i.R32F),Z===i.HALF_FLOAT&&(ne=i.R16F),Z===i.UNSIGNED_BYTE&&(ne=i.R8),Z===i.UNSIGNED_SHORT&&Se&&(ne=Se.R16_EXT),Z===i.SHORT&&Se&&(ne=Se.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ne=i.R8UI),Z===i.UNSIGNED_SHORT&&(ne=i.R16UI),Z===i.UNSIGNED_INT&&(ne=i.R32UI),Z===i.BYTE&&(ne=i.R8I),Z===i.SHORT&&(ne=i.R16I),Z===i.INT&&(ne=i.R32I)),T===i.RG&&(Z===i.FLOAT&&(ne=i.RG32F),Z===i.HALF_FLOAT&&(ne=i.RG16F),Z===i.UNSIGNED_BYTE&&(ne=i.RG8),Z===i.UNSIGNED_SHORT&&Se&&(ne=Se.RG16_EXT),Z===i.SHORT&&Se&&(ne=Se.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ne=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ne=i.RG16UI),Z===i.UNSIGNED_INT&&(ne=i.RG32UI),Z===i.BYTE&&(ne=i.RG8I),Z===i.SHORT&&(ne=i.RG16I),Z===i.INT&&(ne=i.RG32I)),T===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),Z===i.UNSIGNED_INT&&(ne=i.RGB32UI),Z===i.BYTE&&(ne=i.RGB8I),Z===i.SHORT&&(ne=i.RGB16I),Z===i.INT&&(ne=i.RGB32I)),T===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ne=i.RGBA32UI),Z===i.BYTE&&(ne=i.RGBA8I),Z===i.SHORT&&(ne=i.RGBA16I),Z===i.INT&&(ne=i.RGBA32I)),T===i.RGB&&(Z===i.UNSIGNED_SHORT&&Se&&(ne=Se.RGB16_EXT),Z===i.SHORT&&Se&&(ne=Se.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),T===i.RGBA){let se=ge?pr:$e.getTransfer(oe);Z===i.FLOAT&&(ne=i.RGBA32F),Z===i.HALF_FLOAT&&(ne=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ne=se===lt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Se&&(ne=Se.RGBA16_EXT),Z===i.SHORT&&Se&&(ne=Se.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function f(D,T){let Z;return D?T===null||T===Mn||T===ls?Z=i.DEPTH24_STENCIL8:T===Pn?Z=i.DEPTH32F_STENCIL8:T===qs&&(Z=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Mn||T===ls?Z=i.DEPTH_COMPONENT24:T===Pn?Z=i.DEPTH_COMPONENT32F:T===qs&&(Z=i.DEPTH_COMPONENT16),Z}function _(D,T){return b(D)===!0||D.isFramebufferTexture&&D.minFilter!==ct&&D.minFilter!==It?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function A(D){let T=new WeakRef(D);n.get(D).__ref=T,y.add(T),S.register(D,T,T)}function E(D){let T=n.get(D).__ref;T!==void 0&&(y.delete(T),S.unregister(T))}function C(D){k(D.target)}function P(D){I(D.target)}function k(D){D.removeEventListener("dispose",C),E(D),L(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&h.delete(D)}function I(D){D.removeEventListener("dispose",P),E(D),X(D)}function F(){for(let D of y){let T=D.deref();T!==void 0&&(T.isRenderTarget===!0?I(T):k(T))}y.clear(),h.clear()}function L(D){let T=n.get(D);if(T.__webglInit===void 0)return;let Z=D.source,fe=x.get(Z);if(fe){let oe=fe[T.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&O(D),Object.keys(fe).length===0&&x.delete(Z)}n.remove(D)}function O(D){let T=n.get(D);i.deleteTexture(T.__webglTexture);let Z=D.source,fe=x.get(Z);delete fe[T.__cacheKey],a.memory.textures--}function X(D){let T=n.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Z=D.depthTexture;if(Z&&Z.renderTarget===D&&k(Z),D.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(T.__webglFramebuffer[oe]))for(let ge=0;ge<T.__webglFramebuffer[oe].length;ge++)i.deleteFramebuffer(T.__webglFramebuffer[oe][ge]);else i.deleteFramebuffer(T.__webglFramebuffer[oe]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[oe])}else{if(Array.isArray(T.__webglFramebuffer))for(let oe=0;oe<T.__webglFramebuffer.length;oe++)i.deleteFramebuffer(T.__webglFramebuffer[oe]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let oe=0;oe<T.__webglColorRenderbuffer.length;oe++)T.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[oe]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let fe=D.textures;for(let oe=0,ge=fe.length;oe<ge;oe++){let Se=n.get(fe[oe]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),a.memory.textures--),n.remove(fe[oe])}n.remove(D)}let U=0;function Q(){U=0}function J(){return U}function ue(D){U=D}function z(){let D=U;return D>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,D}function N(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function V(D,T){let Z=n.get(D);if(D.isVideoTexture&&vt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Z.__version!==D.version){let fe=D.image;if(fe===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{qe(Z,D,T);return}}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+T)}function q(D,T){let Z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){qe(Z,D,T);return}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+T)}function K(D,T){let Z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){qe(Z,D,T);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+T)}function j(D,T){let Z=n.get(D);if(D.version>0&&Z.__version!==D.version){ze(Z,D,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+T)}let ce={[Pa]:i.REPEAT,[En]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},he={[ct]:i.NEAREST,[au]:i.NEAREST_MIPMAP_NEAREST,[Pr]:i.NEAREST_MIPMAP_LINEAR,[It]:i.LINEAR,[so]:i.LINEAR_MIPMAP_NEAREST,[zn]:i.LINEAR_MIPMAP_LINEAR},le={[hu]:i.NEVER,[cc]:i.ALWAYS,[uu]:i.LESS,[oc]:i.LEQUAL,[fu]:i.EQUAL,[lc]:i.GEQUAL,[du]:i.GREATER,[pu]:i.NOTEQUAL};function ae(D,T){if(T.type===Pn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===It||T.magFilter===so||T.magFilter===Pr||T.magFilter===zn||T.minFilter===It||T.minFilter===so||T.minFilter===Pr||T.minFilter===zn)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,ce[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ce[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ce[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,he[T.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,he[T.minFilter]),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,le[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ct||T.minFilter!==Pr&&T.minFilter!==zn||T.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ee(D,T){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",C),A(T));let fe=T.source,oe=x.get(fe);oe===void 0&&(oe={},x.set(fe,oe));let ge=N(T);if(ge!==D.__cacheKey){oe[ge]===void 0&&(oe[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),oe[ge].usedTimes++;let Se=oe[D.__cacheKey];Se!==void 0&&(oe[D.__cacheKey].usedTimes--,Se.usedTimes===0&&O(T)),D.__cacheKey=ge,D.__webglTexture=oe[ge].texture}return Z}function me(D,T,Z){return Math.floor(Math.floor(D/Z)/T)}function Be(D,T,Z,fe){let ge=D.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Z,fe,T.data);else{ge.sort((B,re)=>B.start-re.start);let Se=0;for(let B=1;B<ge.length;B++){let re=ge[Se],te=ge[B],ye=re.start+re.count,pe=me(te.start,T.width,4),xe=me(re.start,T.width,4);te.start<=ye+1&&pe===xe&&me(te.start+te.count-1,T.width,4)===pe?re.count=Math.max(re.count,te.start+te.count-re.start):(++Se,ge[Se]=te)}ge.length=Se+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),_e=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let B=0,re=ge.length;B<re;B++){let te=ge[B],ye=Math.floor(te.start/4),pe=Math.ceil(te.count/4),xe=ye%T.width,Ne=Math.floor(ye/T.width),Ke=pe,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(i.TEXTURE_2D,0,xe,Ne,Ke,de,Z,fe,T.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function qe(D,T,Z){let fe=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(fe=i.TEXTURE_3D);let oe=Ee(D,T),ge=T.source;t.bindTexture(fe,D.__webglTexture,i.TEXTURE0+Z);let Se=n.get(ge);if(ge.version!==Se.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let de=$e.getPrimaries($e.workingColorSpace),Fe=T.colorSpace===Ht?null:$e.getPrimaries(T.colorSpace),Ye=T.colorSpace===Ht||de===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let se=M(T.image,!1,s.maxTextureSize);se=Le(T,se);let _e=r.convert(T.format,T.colorSpace),B=r.convert(T.type),re=g(T.internalFormat,_e,B,T.normalized,T.colorSpace,T.isVideoTexture);ae(fe,T);let te,ye=T.mipmaps,pe=T.isVideoTexture!==!0,xe=Se.__version===void 0||oe===!0,Ne=ge.dataReady,Ke=_(T,se);if(T.isDepthTexture)re=f(T.format===Mi,T.type),xe&&(pe?t.texStorage2D(i.TEXTURE_2D,1,re,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,re,se.width,se.height,0,_e,B,null));else if(T.isDataTexture)if(ye.length>0){pe&&xe&&t.texStorage2D(i.TEXTURE_2D,Ke,re,ye[0].width,ye[0].height);for(let de=0,Fe=ye.length;de<Fe;de++)te=ye[de],pe?Ne&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,te.width,te.height,_e,B,te.data):t.texImage2D(i.TEXTURE_2D,de,re,te.width,te.height,0,_e,B,te.data);T.generateMipmaps=!1}else pe?(xe&&t.texStorage2D(i.TEXTURE_2D,Ke,re,se.width,se.height),Ne&&Be(T,se,_e,B)):t.texImage2D(i.TEXTURE_2D,0,re,se.width,se.height,0,_e,B,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){pe&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,re,ye[0].width,ye[0].height,se.depth);for(let de=0,Fe=ye.length;de<Fe;de++)if(te=ye[de],T.format!==Sn)if(_e!==null)if(pe){if(Ne)if(T.layerUpdates.size>0){let Ye=gc(te.width,te.height,T.format,T.type);for(let we of T.layerUpdates){let ut=te.data.subarray(we*Ye/te.data.BYTES_PER_ELEMENT,(we+1)*Ye/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,we,te.width,te.height,1,_e,ut)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,te.width,te.height,se.depth,_e,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,re,te.width,te.height,se.depth,0,te.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,te.width,te.height,se.depth,_e,B,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,re,te.width,te.height,se.depth,0,_e,B,te.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{pe&&xe&&t.texStorage2D(i.TEXTURE_2D,Ke,re,ye[0].width,ye[0].height);for(let de=0,Fe=ye.length;de<Fe;de++)te=ye[de],T.format!==Sn?_e!==null?pe?Ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,te.width,te.height,_e,te.data):t.compressedTexImage2D(i.TEXTURE_2D,de,re,te.width,te.height,0,te.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Ne&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,te.width,te.height,_e,B,te.data):t.texImage2D(i.TEXTURE_2D,de,re,te.width,te.height,0,_e,B,te.data)}else if(T.isDataArrayTexture)if(pe){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,re,se.width,se.height,se.depth),Ne)if(T.layerUpdates.size>0){let de=gc(se.width,se.height,T.format,T.type);for(let Fe of T.layerUpdates){let Ye=se.data.subarray(Fe*de/se.data.BYTES_PER_ELEMENT,(Fe+1)*de/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Fe,se.width,se.height,1,_e,B,Ye)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,_e,B,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,se.width,se.height,se.depth,0,_e,B,se.data);else if(T.isData3DTexture)pe?(xe&&t.texStorage3D(i.TEXTURE_3D,Ke,re,se.width,se.height,se.depth),Ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,_e,B,se.data)):t.texImage3D(i.TEXTURE_3D,0,re,se.width,se.height,se.depth,0,_e,B,se.data);else if(T.isFramebufferTexture){if(xe)if(pe)t.texStorage2D(i.TEXTURE_2D,Ke,re,se.width,se.height);else{let de=se.width,Fe=se.height;for(let Ye=0;Ye<Ke;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,re,de,Fe,0,_e,B,null),de>>=1,Fe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let de=i.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),se.parentNode!==de){de.appendChild(se),h.add(T),de.onpaint=Fe=>{let Ye=Fe.changedElements;for(let we of h)Ye.includes(we.image)&&(we.needsUpdate=!0)},de.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{let Ye=i.RGBA,we=i.RGBA,ut=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ye,we,ut,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(pe&&xe){let de=Ue(ye[0]);t.texStorage2D(i.TEXTURE_2D,Ke,re,de.width,de.height)}for(let de=0,Fe=ye.length;de<Fe;de++)te=ye[de],pe?Ne&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,_e,B,te):t.texImage2D(i.TEXTURE_2D,de,re,_e,B,te);T.generateMipmaps=!1}else if(pe){if(xe){let de=Ue(se);t.texStorage2D(i.TEXTURE_2D,Ke,re,de.width,de.height)}Ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,B,se)}else t.texImage2D(i.TEXTURE_2D,0,re,_e,B,se);b(T)&&T.mipmapsAutoUpdate===!0&&v(fe),Se.__version=ge.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function ze(D,T,Z){if(T.image.length!==6)return;let fe=Ee(D,T),oe=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Z);let ge=n.get(oe);if(oe.version!==ge.__version||fe===!0){t.activeTexture(i.TEXTURE0+Z);let Se=$e.getPrimaries($e.workingColorSpace),ne=T.colorSpace===Ht?null:$e.getPrimaries(T.colorSpace),se=T.colorSpace===Ht||Se===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let _e=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,re=[];for(let we=0;we<6;we++)!_e&&!B?re[we]=M(T.image[we],!0,s.maxCubemapSize):re[we]=B?T.image[we].image:T.image[we],re[we]=Le(T,re[we]);let te=re[0],ye=r.convert(T.format,T.colorSpace),pe=r.convert(T.type),xe=g(T.internalFormat,ye,pe,T.normalized,T.colorSpace),Ne=T.isVideoTexture!==!0,Ke=ge.__version===void 0||fe===!0,de=oe.dataReady,Fe=_(T,te);ae(i.TEXTURE_CUBE_MAP,T);let Ye;if(T.isDepthTexture){if(xe=f(T.format===Mi,T.type),Ke)if(Ne)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,te.width,te.height);else for(let we=0;we<6;we++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,xe,te.width,te.height,0,ye,pe,null)}else if(_e){Ne&&Ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,xe,te.width,te.height);for(let we=0;we<6;we++){Ye=re[we].mipmaps;for(let ut=0;ut<Ye.length;ut++){let kt=Ye[ut];T.format!==Sn?ye!==null?Ne?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ut,0,0,kt.width,kt.height,ye,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ut,xe,kt.width,kt.height,0,kt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ut,0,0,kt.width,kt.height,ye,pe,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ut,xe,kt.width,kt.height,0,ye,pe,kt.data)}}}else{if(Ye=T.mipmaps,Ne&&Ke){Ye.length>0&&Fe++;let we=Ue(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,xe,we.width,we.height)}for(let we=0;we<6;we++)if(B){Ne?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,re[we].width,re[we].height,ye,pe,re[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,xe,re[we].width,re[we].height,0,ye,pe,re[we].data);for(let ut=0;ut<Ye.length;ut++){let Ai=Ye[ut].image[we].image;Ne?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ut+1,0,0,Ai.width,Ai.height,ye,pe,Ai.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ut+1,xe,Ai.width,Ai.height,0,ye,pe,Ai.data)}}else{Ne?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ye,pe,re[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,xe,ye,pe,re[we]);for(let ut=0;ut<Ye.length;ut++){let kt=Ye[ut];Ne?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ut+1,0,0,ye,pe,kt.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ut+1,xe,ye,pe,kt.image[we])}}}b(T)&&T.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ge.__version=oe.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Je(D,T,Z,fe,oe,ge){let Se=r.convert(Z.format,Z.colorSpace),ne=r.convert(Z.type),se=g(Z.internalFormat,Se,ne,Z.normalized,Z.colorSpace),_e=n.get(T),B=n.get(Z);if(B.__renderTarget=T,!_e.__hasExternalTextures){let re=Math.max(1,T.width>>ge),te=Math.max(1,T.height>>ge);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,ge,se,re,te,T.depth,0,Se,ne,null):t.texImage2D(oe,ge,se,re,te,0,Se,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),ve(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,oe,B.__webglTexture,0,xt(T)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,oe,B.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(D,T,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer){let fe=T.depthTexture,oe=fe&&fe.isDepthTexture?fe.type:null,ge=f(T.stencilBuffer,oe),Se=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(T),ge,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(T),ge,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ge,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,D)}else{let fe=T.textures;for(let oe=0;oe<fe.length;oe++){let ge=fe[oe],Se=r.convert(ge.format,ge.colorSpace),ne=r.convert(ge.type),se=g(ge.internalFormat,Se,ne,ge.normalized,ge.colorSpace);ve(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(T),se,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(T),se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,se,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(D,T,Z){let fe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(T.depthTexture);oe.__renderTarget=T;let ge=fe?T.depthTexture.image[0]:T.depthTexture.image;(!oe.__webglTexture||ge.width!==T.width||ge.height!==T.height)&&(ge.width=T.width,ge.height=T.height,T.depthTexture.needsUpdate=!0),fe?j(T.depthTexture,0):V(T.depthTexture,0);let Se=oe.__webglTexture,ne=xt(T),se=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,_e=T.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===fi)ve(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,se,Se,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,_e,se,Se,0);else if(T.depthTexture.format===Mi)ve(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,se,Se,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,_e,se,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tt(D){let T=n.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let fe=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),fe){let oe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,fe.removeEventListener("dispose",oe)};fe.addEventListener("dispose",oe),T.__depthDisposeCallback=oe}T.__boundDepthTexture=fe}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let fe=0;fe<6;fe++)At(T.__webglFramebuffer[fe],D,fe);else D.texture.mipmaps.length>0?At(T.__webglFramebuffer[0],D,0):At(T.__webglFramebuffer,D,0);else if(Z){T.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[fe]),T.__webglDepthbuffer[fe]===void 0)T.__webglDepthbuffer[fe]=i.createRenderbuffer(),Qt(T.__webglDepthbuffer[fe],D,!1);else{let oe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=T.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ge)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Qt(T.__webglDepthbuffer,D,!1);else{let oe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(D,T,Z){let fe=n.get(D);T!==void 0&&Je(fe.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Tt(D)}function Lt(D){let T=D.texture,Z=n.get(D),fe=n.get(T);D.addEventListener("dispose",P),A(D);let oe=D.textures,ge=D.isWebGLCubeRenderTarget===!0,Se=oe.length>1;if(Se||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=T.version,a.memory.textures++),ge){Z.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0){Z.__webglFramebuffer[ne]=[];for(let se=0;se<T.mipmaps.length;se++)Z.__webglFramebuffer[ne][se]=i.createFramebuffer()}else Z.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ne=0;ne<T.mipmaps.length;ne++)Z.__webglFramebuffer[ne]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Se)for(let ne=0,se=oe.length;ne<se;ne++){let _e=n.get(oe[ne]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&ve(D)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ne=0;ne<oe.length;ne++){let se=oe[ne];Z.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[ne]);let _e=r.convert(se.format,se.colorSpace),B=r.convert(se.type),re=g(se.internalFormat,_e,B,se.normalized,se.colorSpace,D.isXRRenderTarget===!0),te=xt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,re,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Qt(Z.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),ae(i.TEXTURE_CUBE_MAP,T);for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)Je(Z.__webglFramebuffer[ne][se],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,se);else Je(Z.__webglFramebuffer[ne],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);b(T)?v(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let ne=0,se=oe.length;ne<se;ne++){let _e=oe[ne],B=n.get(_e),re=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(re=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,B.__webglTexture),ae(re,_e),Je(Z.__webglFramebuffer,D,_e,i.COLOR_ATTACHMENT0+ne,re,0),b(_e)&&v(re)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ne=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,fe.__webglTexture),ae(ne,T),T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)Je(Z.__webglFramebuffer[se],D,T,i.COLOR_ATTACHMENT0,ne,se);else Je(Z.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,ne,0);b(T)?v(ne):T.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Tt(D)}function H(D){let T=D.textures;for(let Z=0,fe=T.length;Z<fe;Z++){let oe=T[Z];if(b(oe)&&oe.mipmapsAutoUpdate===!0){let ge=w(D),Se=n.get(oe).__webglTexture;t.bindTexture(ge,Se),v(ge),t.unbindTexture()}}}let Yt=[];function Ge(D){if(D.samples>0){if(ve(D)===!1){let T=D.textures,Z=D.width,fe=D.height,oe=i.COLOR_BUFFER_BIT,ge=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(D),ne=T.length>1;if(ne)for(let _e=0;_e<T.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let _e=0;_e<T.length;_e++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[_e]);let B=n.get(T[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,Z,fe,0,0,Z,fe,oe,i.NEAREST),l===!0&&(Yt.length=0,Yt.push(i.COLOR_ATTACHMENT0+_e),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Yt.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Yt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let _e=0;_e<T.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,Se.__webglColorRenderbuffer[_e]);let B=n.get(T[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,B,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let T=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function xt(D){return Math.min(s.maxSamples,D.samples)}function ve(D){let T=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function vt(D){let T=a.render.frame;u.get(D)!==T&&(u.set(D,T),D.update())}function Le(D,T){let Z=D.colorSpace,fe=D.format,oe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==di&&Z!==Ht&&($e.getTransfer(Z)===lt?(fe!==Sn||oe!==Nt)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",Z)),T}function Ue(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=Q,this.getTextureUnits=J,this.setTextureUnits=ue,this.setTexture2D=V,this.setTexture2DArray=q,this.setTexture3D=K,this.setTextureCube=j,this.rebindTextures=jt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=ve,this.dispose=F}function _g(i,e){function t(n,s=Ht){let r,a=$e.getTransfer(s);if(n===Nt)return i.UNSIGNED_BYTE;if(n===ao)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tc)return i.BYTE;if(n===nc)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===ro)return i.INT;if(n===Mn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===rc)return i.ALPHA;if(n===ac)return i.RGB;if(n===Sn)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===cs)return i.RED;if(n===lo)return i.RED_INTEGER;if(n===Bi)return i.RG;if(n===co)return i.RG_INTEGER;if(n===ho)return i.RGBA_INTEGER;if(n===Lr||n===Dr||n===Nr||n===Ur)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uo||n===fo||n===po||n===mo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===go||n===xo||n===_o||n===yo||n===vo||n===Fr||n===Mo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===go||n===xo)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_o)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yo)return r.COMPRESSED_R11_EAC;if(n===vo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fr)return r.COMPRESSED_RG11_EAC;if(n===Mo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===So||n===bo||n===wo||n===Ao||n===Eo||n===To||n===Co||n===Ro||n===Io||n===Po||n===Lo||n===Do||n===No||n===Uo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===So)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ao)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Eo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===To)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Co)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ro)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Io)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Po)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Do)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===No)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fo||n===Oo||n===Bo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fo)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zo||n===ko||n===Or||n===Go)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var yg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ic=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new br(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Et({vertexShader:yg,fragmentShader:vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pc=class extends Yn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,x=null,y=null,S=typeof XRWebGLBinding<"u",m=new Ic,p={},M=t.getContextAttributes(),b=null,v=null,w=[],g=[],f=new He,_=null,A=null,E=new mn;E.viewport=new pt;let C=new mn;C.viewport=new pt;let P=[E,C],k=new Ja,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let V=w[N];return V===void 0&&(V=new ks,w[N]=V),V.getTargetRaySpace()},this.getControllerGrip=function(N){let V=w[N];return V===void 0&&(V=new ks,w[N]=V),V.getGripSpace()},this.getHand=function(N){let V=w[N];return V===void 0&&(V=new ks,w[N]=V),V.getHandSpace()};function L(N){let V=g.indexOf(N.inputSource);if(V===-1)return;let q=w[V];q!==void 0&&(q.update(N.inputSource,N.frame,c||a),q.dispatchEvent({type:N.type,data:N.inputSource}))}function O(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",X);for(let N=0;N<w.length;N++){let V=g[N];V!==null&&(g[N]=null,w[N].disconnect(V))}I=null,F=null,m.reset();for(let N in p)delete p[N];if(e.setRenderTarget(b),x=null,d=null,h=null,s=null,v=null,z.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(f.width,f.height,!1),A!==null){let N=A.camera;N.fov=A.fov,N.zoom=A.zoom,N.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return d!==null?d:x},this.getBinding=function(){return h===null&&S&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",O),s.addEventListener("inputsourceschange",X),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(f),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,K=null,j=null;M.depth&&(j=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=M.stencil?Mi:fi,K=M.stencil?ls:Mn);let ce={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ce),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new cn(d.textureWidth,d.textureHeight,{format:Sn,type:Nt,depthTexture:new On(d.textureWidth,d.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let q={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,q),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),v=new cn(x.framebufferWidth,x.framebufferHeight,{format:Sn,type:Nt,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),z.setContext(s),z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(N){for(let V=0;V<N.removed.length;V++){let q=N.removed[V],K=g.indexOf(q);K>=0&&(g[K]=null,w[K].disconnect(q))}for(let V=0;V<N.added.length;V++){let q=N.added[V],K=g.indexOf(q);if(K===-1){for(let ce=0;ce<w.length;ce++)if(ce>=g.length){g.push(q),K=ce;break}else if(g[ce]===null){g[ce]=q,K=ce;break}if(K===-1)break}let j=w[K];j&&j.connect(q)}}function U(N,V){V===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(V.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let V=N.near,q=N.far;m.texture!==null&&(m.depthNear>0&&(V=m.depthNear),m.depthFar>0&&(q=m.depthFar)),k.near=C.near=E.near=V,k.far=C.far=E.far=q,(I!==k.near||F!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),I=k.near,F=k.far),k.layers.mask=N.layers.mask|6,E.layers.mask=k.layers.mask&-5,C.layers.mask=k.layers.mask&-3;let K=N.parent,j=k.cameras;U(k,K);for(let ce=0;ce<j.length;ce++)U(j[ce],K);k.projectionMatrix.copy(E.projectionMatrix),k.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&N.isPerspectiveCamera&&(A={camera:N,fov:N.fov,zoom:N.zoom}),Q(N,k,K)};function Q(N,V,q){q===null?N.matrix.copy(V.matrixWorld):(N.matrix.copy(q.matrixWorld),N.matrix.invert(),N.matrix.multiply(V.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(V.projectionMatrix),N.projectionMatrixInverse.copy(V.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Na*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&x===null))return l},this.setFoveation=function(N){l=N,d!==null&&(d.fixedFoveation=N),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=N)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(N){return p[N]};let J=null;function ue(N,V){if(u=V.getViewerPose(c||a),y=V,u!==null){let q=u.views;x!==null&&(e.setRenderTargetFramebuffer(v,x.framebuffer),e.setRenderTarget(v));let K=!1;q.length!==k.cameras.length&&(k.cameras.length=0,K=!0);for(let le=0;le<q.length;le++){let ae=q[le],Ee=null;if(x!==null)Ee=x.getViewport(ae);else{let Be=h.getViewSubImage(d,ae);Ee=Be.viewport,le===0&&(e.setRenderTargetTextures(v,Be.colorTexture,Be.depthStencilTexture),e.setRenderTarget(v))}let me=P[le];me===void 0&&(me=new mn,me.layers.enable(le),me.viewport=new pt,P[le]=me),me.matrix.fromArray(ae.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(ae.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),le===0&&(k.matrix.copy(me.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),K===!0&&k.cameras.push(me)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){h=n.getBinding();let le=h.getDepthInformation(q[0]);le&&le.isValid&&le.texture&&m.init(le,s.renderState)}if(j&&j.includes("camera-access")&&S){e.state.unbindTexture(),h=n.getBinding();for(let le=0;le<q.length;le++){let ae=q[le].camera;if(ae){let Ee=p[ae];Ee||(Ee=new br,p[ae]=Ee);let me=h.getCameraImage(ae);Ee.sourceTexture=me}}}}for(let q=0;q<w.length;q++){let K=g[q],j=w[q];K!==null&&j!==void 0&&j.update(K,V,c||a)}J&&J(N,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),y=null}let z=new qu;z.setAnimationLoop(ue),this.setAnimationLoop=function(N){J=N},this.dispose=function(){}}},Mg=new rt,nf=new We;nf.set(-1,0,0,0,1,0,0,0,1);function Sg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,dc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,b,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&x(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),y(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),S(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===un&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===un&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),b=M.envMap,v=M.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(nf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function x(m,p,M){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===un&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,p){p.matcap&&(m.matcap.value=p.matcap)}function S(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bg(i,e,t,n){let s={},r={};function a(M,b){let v=b.program;n.uniformBlockBinding(M,v,s[M.id])}function o(M,b){let v=s[M.id];v===void 0&&(y(M),v=l(M),s[M.id]=v,M.addEventListener("dispose",m));let w=b.program;n.updateUBOMapping(M,w);let g=e.render.frame;r[M.id]!==g&&(c(M),r[M.id]=g)}function l(M){let b=i.createBuffer(),v=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,v,w),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(M){let b=s[M.id],v=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let g=0,f=v.length;g<f;g++){let _=v[g];if(Array.isArray(_))for(let A=0,E=_.length;A<E;A++)u(_[A],g,A,w);else u(_,g,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,b,v,w){if(d(M,b,v,w)===!0){let g=M.__offset,f=M.value;if(Array.isArray(f)){let _=0;for(let A=0;A<f.length;A++){let E=f[A],C=S(E,!0);h(E,M.__data,_),_+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(f,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,g,M.__data)}}function h(M,b,v){typeof M=="number"||typeof M=="boolean"?b[v]=M:M.isMatrix3?(b[v]=M.elements[0],b[v+1]=M.elements[1],b[v+2]=M.elements[2],b[v+3]=0,b[v+4]=M.elements[3],b[v+5]=M.elements[4],b[v+6]=M.elements[5],b[v+7]=0,b[v+8]=M.elements[6],b[v+9]=M.elements[7],b[v+10]=M.elements[8],b[v+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-v),v):M.toArray(b,v)}function d(M,b,v,w){let g=M.value,f=b+"_"+v;if(Array.isArray(g)){w[f]===void 0&&(w[f]=[]);let _=w[f],A=!1;for(let E=0;E<g.length;E++)x(g[E],_,E)===!0&&(A=!0);return A}return x(g,w,f)}function x(M,b,v){if(b[v]===void 0)return typeof M=="number"||typeof M=="boolean"?b[v]=M:ArrayBuffer.isView(M)?b[v]=M.slice():b[v]=M.clone(),!0;{let w=b[v];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return b[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function y(M){let b=M.uniforms,v=0,w=16;for(let f=0,_=b.length;f<_;f++){let A=Array.isArray(b[f])?b[f]:[b[f]];for(let E=0,C=A.length;E<C;E++){let P=A[E],k=Array.isArray(P.value)?P.value:[P.value],I=Array.isArray(b[f])||Array.isArray(P.value),F=v;for(let O=0,X=k.length;O<X;O++){let U=k[O],Q=S(U,I),J=v%w,ue=J%Q.boundary,z=J+ue;v+=ue,z!==0&&w-z<Q.storage&&(v+=w-z),O===0&&(F=v),v+=Q.storage}let L=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new L((v-F)/Float32Array.BYTES_PER_ELEMENT),P.__offset=F}}let g=v%w;return g>0&&(v+=w-g),M.__size=v,M.__cache={},this}function S(M,b){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(M){let b=M.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:p}}var wg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ei=null;function Ag(){return ei===null&&(ei=new Kn(wg,16,16,Bi,kn),ei.name="DFG_LUT",ei.minFilter=It,ei.magFilter=It,ei.wrapS=En,ei.wrapT=En,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}var Zs=class{constructor(e={}){let{canvas:t=gu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:x=Nt}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let S=x,m=new Set([ho,co,lo]),p=new Set([Nt,Mn,qs,ls,ao,oo]),M=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},w=null,g=null,f=[],_=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,P=null,k=null,I=null,F=null;this._outputColorSpace=_n;let L=0,O=0,X=null,U=-1,Q=null,J=new pt,ue=new pt,z=null,N=new Ce(0),V=0,q=t.width,K=t.height,j=1,ce=null,he=null,le=new pt(0,0,q,K),ae=new pt(0,0,q,K),Ee=!1,me=new Di,Be=new Ba,qe=!1,ze=!1,Je=new rt,Qt=new W,At=new pt,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function Lt(){return X===null?j:1}let H=n;function Yt(R,G){return t.getContext(R,G)}let Ge,xt,ve,vt,Le,Ue,D,T,Z,fe,oe,ge,Se,ne,se,_e,B,re,te,ye,pe,xe,Ne;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",we,!1),H===null){let G="webgl2";if(H=Yt(G,R),H===null)throw Yt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(R){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Ve("WebGLRenderer: "+R.message),R}function Ke(){Ge=new Fm(H),Ge.init(),pe=new _g(H,Ge),xt=new Am(H,Ge,e,pe),ve=new gg(H,Ge),xt.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),k=H.createFramebuffer(),I=H.createFramebuffer(),F=H.createFramebuffer(),vt=new zm(H),Le=new ng,Ue=new xg(H,Ge,ve,Le,xt,pe,vt),D=new Um(E),T=new Gd(H),xe=new bm(H,T),Z=new Om(H,T,vt,xe),fe=new Gm(H,Z,T,xe,vt),re=new km(H,xt,Ue),se=new Em(Le),oe=new tg(E,D,Ge,xt,xe,se),ge=new Sg(E,Le),Se=new sg,ne=new hg(Ge),B=new Sm(E,D,ve,fe,y,l),_e=new mg(E,fe,xt),Ne=new bg(H,vt,xt,ve),te=new wm(H,Ge,vt),ye=new Bm(H,Ge,vt),vt.programs=oe.programs,E.capabilities=xt,E.extensions=Ge,E.properties=Le,E.renderLists=Se,E.shadowMap=_e,E.state=ve,E.info=vt}S!==Nt&&(A=new Hm(S,t.width,t.height,o,s,r));let de=new Pc(E,H);this.xr=de,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=Ge.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ge.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(R){R!==void 0&&(j=R,this.setSize(q,K,!1))},this.getSize=function(R){return R.set(q,K)},this.setSize=function(R,G,ee=!0){if(de.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}q=R,K=G,t.width=Math.floor(R*j),t.height=Math.floor(G*j),ee===!0&&(t.style.width=R+"px",t.style.height=G+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(q*j,K*j).floor()},this.setDrawingBufferSize=function(R,G,ee){q=R,K=G,j=ee,t.width=Math.floor(R*ee),t.height=Math.floor(G*ee),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(S===Nt){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(J)},this.getViewport=function(R){return R.copy(le)},this.setViewport=function(R,G,ee,Y){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,G,ee,Y),ve.viewport(J.copy(le).multiplyScalar(Lt()).round())},this.getScissor=function(R){return R.copy(ae)},this.setScissor=function(R,G,ee,Y){R.isVector4?ae.set(R.x,R.y,R.z,R.w):ae.set(R,G,ee,Y),ve.scissor(ue.copy(ae).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(R){ve.setScissorTest(Ee=R)},this.setOpaqueSort=function(R){ce=R},this.setTransparentSort=function(R){he=R},this.getClearColor=function(R){return R.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,ee=!0){let Y=0;if(R){let $=!1;if(X!==null){let be=X.texture.format;$=m.has(be)}if($){let be=X.texture.type,Re=p.has(be),Me=B.getClearColor(),Te=B.getClearAlpha(),De=Me.r,Xe=Me.g,tt=Me.b;Re?(M[0]=De,M[1]=Xe,M[2]=tt,M[3]=Te,H.clearBufferuiv(H.COLOR,0,M)):(b[0]=De,b[1]=Xe,b[2]=tt,b[3]=Te,H.clearBufferiv(H.COLOR,0,b))}else Y|=H.COLOR_BUFFER_BIT}G&&(Y|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&H.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),P=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",we,!1),B.dispose(),Se.dispose(),ne.dispose(),Ue.dispose(),Le.dispose(),D.dispose(),fe.dispose(),Z.dispose(),xe.dispose(),Ne.dispose(),oe.dispose(),de.dispose(),de.removeEventListener("sessionstart",ih),de.removeEventListener("sessionend",sh),Wi.stop()};function Fe(R){R.preventDefault(),uc("WebGLRenderer: Context Lost."),C=!0}function Ye(){uc("WebGLRenderer: Context Restored."),C=!1;let R=vt.autoReset,G=_e.enabled,ee=_e.autoUpdate,Y=_e.needsUpdate,$=_e.type;Ke(),vt.autoReset=R,_e.enabled=G,_e.autoUpdate=ee,_e.needsUpdate=Y,_e.type=$}function we(R){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ut(R){let G=R.target;G.removeEventListener("dispose",ut),kt(G)}function kt(R){Ai(R),Le.remove(R)}function Ai(R){let G=Le.get(R).programs;G!==void 0&&(G.forEach(function(ee){oe.releaseProgram(ee)}),R.isShaderMaterial&&oe.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,ee,Y,$,be){G===null&&(G=Tt);let Re=$.isMesh&&$.matrixWorld.determinantAffine()<0,Me=jf(R,G,ee,Y,$);ve.setMaterial(Y,Re);let Te=ee.index,De=1;if(Y.wireframe===!0){if(Te=Z.getWireframeAttribute(ee),Te===void 0)return;De=2}let Xe=ee.drawRange,tt=ee.attributes.position,Ie=Xe.start*De,nt=(Xe.start+Xe.count)*De;be!==null&&(Ie=Math.max(Ie,be.start*De),nt=Math.min(nt,(be.start+be.count)*De)),Te!==null?(Ie=Math.max(Ie,0),nt=Math.min(nt,Te.count)):tt!=null&&(Ie=Math.max(Ie,0),nt=Math.min(nt,tt.count));let Ct=nt-Ie;if(Ct<0||Ct===1/0)return;xe.setup($,Y,Me,ee,Te);let _t,dt=te;if(Te!==null&&(_t=T.get(Te),dt=ye,dt.setIndex(_t)),$.isMesh)Y.wireframe===!0?(ve.setLineWidth(Y.wireframeLinewidth*Lt()),dt.setMode(H.LINES)):dt.setMode(H.TRIANGLES);else if($.isLine){let Jt=Y.linewidth;Jt===void 0&&(Jt=1),ve.setLineWidth(Jt*Lt()),$.isLineSegments?dt.setMode(H.LINES):$.isLineLoop?dt.setMode(H.LINE_LOOP):dt.setMode(H.LINE_STRIP)}else $.isPoints?dt.setMode(H.POINTS):$.isSprite&&dt.setMode(H.TRIANGLES);if($.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))dt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Jt=$._multiDrawStarts,Pe=$._multiDrawCounts,on=$._multiDrawCount,ot=Te?T.get(Te).bytesPerElement:1,Xi=Le.get(Y).currentProgram.getUniforms();for(let en=0;en<on;en++)Xi.setValue(H,"_gl_DrawID",en),dt.render(Jt[en]/ot,Pe[en])}else if($.isInstancedMesh)dt.renderInstances(Ie,Ct,$.count);else if(ee.isInstancedBufferGeometry){let Jt=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Pe=Math.min(ee.instanceCount,Jt);dt.renderInstances(Ie,Ct,Pe)}else dt.render(Ie,Ct)};function nh(R,G,ee,Y){P!==null&&R.isNodeMaterial&&P.setObject(Y,R),qe===!0&&se.setState(R,ee,!1),R.transparent===!0&&R.side===$n&&R.forceSinglePass===!1?(R.side=un,R.needsUpdate=!0,rr(R,G,Y),R.side=Oi,R.needsUpdate=!0,rr(R,G,Y),R.side=$n):rr(R,G,Y)}this.compile=function(R,G,ee=null){ee===null&&(ee=R),P!==null&&P.renderStart(R,G,ee),g=ne.get(ee),g.init(G),_.push(g),ee.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),R!==ee&&R.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),g.setupLights(),P!==null&&P.updateLights(g.state.lightsArray),ze=this.localClippingEnabled,qe=se.init(this.clippingPlanes,ze),qe===!0&&se.setGlobalState(this.clippingPlanes,G),P!==null&&_e.render(g.state.shadowsArray,ee,G);let Y=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let be=$.material;if(be)if(Array.isArray(be))for(let Re=0;Re<be.length;Re++){let Me=be[Re];nh(Me,ee,G,$),Y.add(Me)}else nh(be,ee,G,$),Y.add(be)}),g=_.pop(),P!==null&&P.renderEnd(),Y},this.compileAsync=function(R,G,ee=null){let Y=this.compile(R,G,ee);return new Promise($=>{function be(){if(Y.forEach(function(Re){let Te=Le.get(Re).currentProgram;(Te===void 0||Te.isReady())&&Y.delete(Re)}),Y.size===0){$(R);return}setTimeout(be,10)}Ge.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let hl=null;function $f(R){hl&&hl(R)}function ih(){Wi.stop()}function sh(){Wi.start()}let Wi=new qu;Wi.setAnimationLoop($f),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(R){hl=R,de.setAnimationLoop(R),R===null?Wi.stop():Wi.start()},de.addEventListener("sessionstart",ih),de.addEventListener("sessionend",sh),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(R,G);let ee=de.enabled===!0&&de.isPresenting===!0,Y=A!==null&&(X===null||ee)&&A.begin(E,X);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(G),G=de.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,G,X),g=ne.get(R,_.length),g.init(G),g.state.textureUnits=Ue.getTextureUnits(),_.push(g),Je.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Be.setFromArrayCamera(G):me.setFromProjectionMatrix(Je,Tn,G.reversedDepth),ze=this.localClippingEnabled,qe=se.init(this.clippingPlanes,ze),w=Se.get(R,f.length),w.init(),f.push(w),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Re=E.xr.getDepthSensingMesh();Re!==null&&ul(Re,G,-1/0,E.sortObjects)}ul(R,G,0,E.sortObjects),w.finish(),P!==null&&P.updateLights(g.state.lightsArray),E.sortObjects===!0&&w.sort(ce,he),jt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,jt&&B.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),qe===!0&&se.beginShadows();let $=g.state.shadowsArray;if(_e.render($,R,G),qe===!0&&se.endShadows(),(Y&&A.hasRenderPass())===!1){let Re=w.opaque,Me=w.transmissive;if(g.setupLights(),G.isArrayCamera){let Te=G.cameras;if(Me.length>0)for(let De=0,Xe=Te.length;De<Xe;De++){let tt=Te[De];ah(Re,Me,R,tt)}jt&&B.render(R);for(let De=0,Xe=Te.length;De<Xe;De++){let tt=Te[De];rh(w,R,tt,tt.viewport)}}else Me.length>0&&ah(Re,Me,R,G),jt&&B.render(R),rh(w,R,G)}X!==null&&O===0&&(Ue.updateMultisampleRenderTarget(X),Ue.updateRenderTargetMipmap(X)),Y&&A.end(E),R.isScene===!0&&R.onAfterRender(E,R,G),xe.resetDefaultState(),U=-1,Q=null,_.pop(),_.length>0?(g=_[_.length-1],Ue.setTextureUnits(g.state.textureUnits),qe===!0&&se.setGlobalState(E.clippingPlanes,g.state.camera)):g=null,f.pop(),f.length>0?w=f[f.length-1]:w=null,P!==null&&P.renderEnd()};function ul(R,G,ee,Y){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)ee=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){let Re=G.isArrayCamera?Be:me;if(!R.frustumCulled||R.intersectsFrustum(Re)){Y&&At.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Je);let Me=fe.update(R),Te=R.material;Te.visible&&w.push(R,Me,Te,ee,At.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){let Re=G.isArrayCamera?Be:me;if(!R.frustumCulled||R.intersectsFrustum(Re)){let Me=fe.update(R),Te=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),At.copy(R.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),At.copy(Me.boundingSphere.center)),At.applyMatrix4(R.matrixWorld).applyMatrix4(Je)),Array.isArray(Te)){let De=Me.groups;for(let Xe=0,tt=De.length;Xe<tt;Xe++){let Ie=De[Xe],nt=Te[Ie.materialIndex];nt&&nt.visible&&w.push(R,Me,nt,ee,At.z,Ie,G)}}else Te.visible&&w.push(R,Me,Te,ee,At.z,null,G)}}}let be=R.children;for(let Re=0,Me=be.length;Re<Me;Re++)ul(be[Re],G,ee,Y)}function rh(R,G,ee,Y){let{opaque:$,transmissive:be,transparent:Re}=R;g.setupLightsView(ee),qe===!0&&se.setGlobalState(E.clippingPlanes,ee),Y&&ve.viewport(J.copy(Y)),$.length>0&&Qr($,G,ee),be.length>0&&Qr(be,G,ee),Re.length>0&&Qr(Re,G,ee),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function ah(R,G,ee,Y){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(g.state.transmissionRenderTarget[Y.id]===void 0){let Ie=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");g.state.transmissionRenderTarget[Y.id]=new cn(1,1,{generateMipmaps:!0,type:Ie?kn:Nt,minFilter:zn,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let be=g.state.transmissionRenderTarget[Y.id],Re=Y.viewport||J;be.setSize(Re.z*E.transmissionResolutionScale,Re.w*E.transmissionResolutionScale);let Me=E.getRenderTarget(),Te=E.getActiveCubeFace(),De=E.getActiveMipmapLevel();E.setRenderTarget(be),E.getClearColor(N),V=E.getClearAlpha(),V<1&&E.setClearColor(16777215,.5),E.clear(),jt&&B.render(ee);let Xe=E.toneMapping;E.toneMapping=Jn;let tt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),g.setupLightsView(Y),qe===!0&&se.setGlobalState(E.clippingPlanes,Y),Qr(R,ee,Y),Ue.updateMultisampleRenderTarget(be),Ue.updateRenderTargetMipmap(be),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let nt=0,Ct=G.length;nt<Ct;nt++){let _t=G[nt],{object:dt,geometry:Jt,material:Pe,group:on}=_t;if(Pe.side===$n&&dt.layers.test(Y.layers)){let ot=Pe.side;Pe.side=un,Pe.needsUpdate=!0,oh(dt,ee,Y,Jt,Pe,on),Pe.side=ot,Pe.needsUpdate=!0,Ie=!0}}Ie===!0&&(Ue.updateMultisampleRenderTarget(be),Ue.updateRenderTargetMipmap(be))}E.setRenderTarget(Me,Te,De),E.setClearColor(N,V),tt!==void 0&&(Y.viewport=tt),E.toneMapping=Xe}function Qr(R,G,ee){let Y=G.isScene===!0?G.overrideMaterial:null;for(let $=0,be=R.length;$<be;$++){let Re=R[$],{object:Me,geometry:Te,group:De}=Re,Xe=Re.material;Xe.allowOverride===!0&&Y!==null&&(Xe=Y),Me.layers.test(ee.layers)&&oh(Me,G,ee,Te,Xe,De)}}function oh(R,G,ee,Y,$,be){P!==null&&$.isNodeMaterial&&P.setObject(R,$),R.onBeforeRender(E,G,ee,Y,$,be),R.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(E,G,ee,Y,R,be),$.transparent===!0&&$.side===$n&&$.forceSinglePass===!1?($.side=un,$.needsUpdate=!0,E.renderBufferDirect(ee,G,Y,$,R,be),$.side=Oi,$.needsUpdate=!0,E.renderBufferDirect(ee,G,Y,$,R,be),$.side=$n):E.renderBufferDirect(ee,G,Y,$,R,be),R.onAfterRender(E,G,ee,Y,$,be)}function lh(R){let G=0;for(let ee of R)ee.texture!==null&&G++;return G}function rr(R,G,ee){G.isScene!==!0&&(G=Tt);let Y=Le.get(R),$=g.state.lights,be=g.state.shadowsArray,Re=$.state.version,Me=oe.getParameters(R,$.state,be,G,ee,g.state.lightProbeGridArray),Te=oe.getProgramCacheKey(Me),De=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,Y.fog=G.fog;let Xe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=D.get(R.envMap||Y.environment,Xe),Y.envMapRotation=Y.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,De===void 0&&(R.addEventListener("dispose",ut),De=new Map,Y.programs=De,Y.programVariants=new Map);let tt=De.get(Te);if(tt!==void 0){if(Y.currentProgram===tt&&Y.lightsStateVersion===Re)return hh(R,Me),tt}else Me.uniforms=oe.getUniforms(R),P!==null&&R.isNodeMaterial&&P.build(R,ee,Me),R.onBeforeCompile(Me,E),tt=oe.acquireProgram(Me,Te),De.set(Te,tt),Y.uniforms=Me.uniforms;let Ie=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ie.clippingPlanes=se.uniform),hh(R,Me),Y.needsLights=ed(R),Y.lightsStateVersion=Re,Y.needsLights&&(Ie.ambientLightColor.value=$.state.ambient,Ie.lightProbe.value=$.state.probe,Ie.sunLights.value=$.state.sun,Ie.sunLightShadows.value=$.state.sunShadow,Ie.directionalLights.value=$.state.directional,Ie.directionalLightShadows.value=$.state.directionalShadow,Ie.spotLights.value=$.state.spot,Ie.spotLightShadows.value=$.state.spotShadow,Ie.rectAreaLights.value=$.state.rectArea,Ie.ltc_1.value=$.state.rectAreaLTC1,Ie.ltc_2.value=$.state.rectAreaLTC2,Ie.pointLights.value=$.state.point,Ie.pointLightShadows.value=$.state.pointShadow,Ie.hemisphereLights.value=$.state.hemi,Ie.sunShadowMatrix.value=$.state.sunShadowMatrix,Ie.sunShadowCascade.value=$.state.sunShadowCascade,Ie.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ie.spotLightMatrix.value=$.state.spotLightMatrix,Ie.spotLightMap.value=$.state.spotLightMap,Ie.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.numLightProbeGrids=lh(g.state.lightProbeGridArray),Y.currentProgram=tt,Y.uniformsList=null,tt}function Qf(R,G,ee,Y,$){let be=Le.get(R),Re=be.currentProgram.id+","+Y+","+$,Me=be.programVariants.get(Re);return Me===void 0?(Me=rr(R,G,ee),be.programVariants.set(Re,Me)):(be.currentProgram=Me,be.uniformsList=null,be.outputColorSpace=Y,be.toneMapping=$),Me}function ch(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=Ys.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function hh(R,G){let ee=Le.get(R);ee.outputColorSpace=G.outputColorSpace,ee.batching=G.batching,ee.batchingColor=G.batchingColor,ee.instancing=G.instancing,ee.instancingColor=G.instancingColor,ee.instancingMorph=G.instancingMorph,ee.skinning=G.skinning,ee.morphTargets=G.morphTargets,ee.morphNormals=G.morphNormals,ee.morphColors=G.morphColors,ee.morphTargetsCount=G.morphTargetsCount,ee.numClippingPlanes=G.numClippingPlanes,ee.numIntersection=G.numClipIntersection,ee.vertexAlphas=G.vertexAlphas,ee.vertexTangents=G.vertexTangents,ee.toneMapping=G.toneMapping}function jf(R,G,ee,Y,$){G.isScene!==!0&&(G=Tt),Ue.resetTextureUnits();let be=G.fog,Re=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?G.environment:null,Me=X===null?E.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:$e.workingColorSpace,Te=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,De=D.get(Y.envMap||Re,Te),Xe=Y.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,tt=!!ee.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ie=!!ee.morphAttributes.position,nt=!!ee.morphAttributes.normal,Ct=!!ee.morphAttributes.color,_t=Jn;Y.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(_t=E.toneMapping);let dt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Jt=dt!==void 0?dt.length:0,Pe=Le.get(Y),on=g.state.lights;if(qe===!0&&(ze===!0||R!==Q)){let Mt=R===Q&&Y.id===U;se.setState(Y,R,Mt)}let ot=!1,Xi=!1;Y.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==on.state.version||$.isBatchedMesh&&Pe.batching===!1||!$.isBatchedMesh&&Pe.batching===!0||$.isBatchedMesh&&Pe.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Pe.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Pe.instancing===!1||!$.isInstancedMesh&&Pe.instancing===!0||$.isSkinnedMesh&&Pe.skinning===!1||!$.isSkinnedMesh&&Pe.skinning===!0||$.isInstancedMesh&&Pe.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Pe.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Pe.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Pe.instancingMorph===!1&&$.morphTexture!==null||Pe.envMap!==De||Y.fog===!0&&Pe.fog!==be||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==se.numPlanes||Pe.numIntersection!==se.numIntersection)||Pe.vertexAlphas!==Xe||Pe.vertexTangents!==tt||Pe.morphTargets!==Ie||Pe.morphNormals!==nt||Pe.morphColors!==Ct||Pe.morphTargetsCount!==Jt||Pe.numLightProbeGrids!==lh(g.state.lightProbeGridArray)?ot=!0:(Pe.outputColorSpace!==Me||Pe.toneMapping!==_t)&&(Xi=!0):(ot=!0,Pe.__version=Y.version);let en=Pe.currentProgram;(ot===!0||Xi===!0)&&(en=Xi===!0?Qf(Y,G,$,Me,_t):rr(Y,G,$),P&&Y.isNodeMaterial&&P.onUpdateProgram(Y,en,Pe));let jr=!1,Ei=!1,qi=!1,at=en.getUniforms(),Zt=Pe.uniforms;if(ve.useProgram(en.program)&&(jr=!0,Ei=!0,qi=!0),Y.id!==U&&(U=Y.id,Ei=!0),jr||Q!==R){ve.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),at.setValue(H,"projectionMatrix",R.projectionMatrix),at.setValue(H,"viewMatrix",R.matrixWorldInverse);let Gt=at.map.cameraPosition;Gt!==void 0&&Gt.setValue(H,Qt.setFromMatrixPosition(R.matrixWorld)),xt.logarithmicDepthBuffer&&at.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&at.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),Q!==R&&(Q=R,Ei=!0,qi=!0)}if(Pe.needsLights&&(on.state.sunShadowMap.length>0&&at.setValue(H,"sunShadowMap",on.state.sunShadowMap,Ue),on.state.directionalShadowMap.length>0&&at.setValue(H,"directionalShadowMap",on.state.directionalShadowMap,Ue),on.state.spotShadowMap.length>0&&at.setValue(H,"spotShadowMap",on.state.spotShadowMap,Ue),on.state.pointShadowMap.length>0&&at.setValue(H,"pointShadowMap",on.state.pointShadowMap,Ue)),$.isSkinnedMesh){at.setOptional(H,$,"bindMatrix"),at.setOptional(H,$,"bindMatrixInverse");let Mt=$.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),at.setValue(H,"boneTexture",Mt.boneTexture,Ue))}$.isBatchedMesh&&(at.setOptional(H,$,"batchingTexture"),at.setValue(H,"batchingTexture",$._matricesTexture,Ue),at.setOptional(H,$,"batchingIdTexture"),at.setValue(H,"batchingIdTexture",$._indirectTexture,Ue),at.setOptional(H,$,"batchingColorTexture"),$._colorsTexture!==null&&at.setValue(H,"batchingColorTexture",$._colorsTexture,Ue));let Ln=ee.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&re.update($,ee,en),(Ei||Pe.receiveShadow!==$.receiveShadow)&&(Pe.receiveShadow=$.receiveShadow,at.setValue(H,"receiveShadow",$.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&G.environment!==null&&(Zt.envMapIntensity.value=G.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=Ag()),Ei){if(at.setValue(H,"toneMappingExposure",E.toneMappingExposure),Pe.needsLights&&Jf(Zt,qi),be&&Y.fog===!0&&ge.refreshFogUniforms(Zt,be),ge.refreshMaterialUniforms(Zt,Y,j,K,g.state.transmissionRenderTarget[R.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let Mt=v,Gt=0;for(let ri of g.state.lightProbeGridArray)ri.texture!==null&&(Mt.textures[Gt]=ri.texture,Mt.min[Gt]=ri.boundingBox.min,Mt.max[Gt]=ri.boundingBox.max,Mt.resolution[Gt]=ri.resolution,Gt++);for(let ri in Mt)Mt[ri].length=Gt;Zt.probesSH.value=Mt.textures,Zt.probesMin.value=Mt.min,Zt.probesMax.value=Mt.max,Zt.probesResolution.value=Mt.resolution}Ys.upload(H,ch(Pe),Zt,Ue)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ys.upload(H,ch(Pe),Zt,Ue),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&at.setValue(H,"center",$.center),at.setValue(H,"modelViewMatrix",$.modelViewMatrix),at.setValue(H,"normalMatrix",$.normalMatrix),at.setValue(H,"modelMatrix",$.matrixWorld),Y.uniformsGroups!==void 0){let Mt=Y.uniformsGroups;for(let Gt=0,ri=Mt.length;Gt<ri;Gt++){let fh=Mt[Gt];Ne.update(fh,en),Ne.bind(fh,en)}}return en}function Jf(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function ed(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(R,G,ee){let Y=Le.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Le.get(R.texture).__webglTexture=G,Le.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:ee,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){let ee=Le.get(R);ee.__webglFramebuffer=G,ee.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,ee=0){X=R,L=G,O=ee;let Y=null,$=!1,be=!1;if(R){let Me=Le.get(R);if(Me.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(H.FRAMEBUFFER,Me.__webglFramebuffer),J.copy(R.viewport),ue.copy(R.scissor),z=R.scissorTest,ve.viewport(J),ve.scissor(ue),ve.setScissorTest(z),U=-1;return}else if(Me.__webglFramebuffer===void 0)Ue.setupRenderTarget(R);else if(Me.__hasExternalTextures)Ue.rebindTextures(R,Le.get(R.texture).__webglTexture,Le.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Xe=R.depthTexture;if(Me.__boundDepthTexture!==Xe){if(Xe!==null&&Le.has(Xe)&&(R.width!==Xe.image.width||R.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(R)}}let Te=R.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(be=!0);let De=Le.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(De[G])?Y=De[G][ee]:Y=De[G],$=!0):R.samples>0&&Ue.useMultisampledRTT(R)===!1?Y=Le.get(R).__webglMultisampledFramebuffer:Array.isArray(De)?Y=De[ee]:Y=De,J.copy(R.viewport),ue.copy(R.scissor),z=R.scissorTest}else J.copy(le).multiplyScalar(j).floor(),ue.copy(ae).multiplyScalar(j).floor(),z=Ee;if(ee!==0&&(Y=k),ve.bindFramebuffer(H.FRAMEBUFFER,Y)&&ve.drawBuffers(R,Y),ve.viewport(J),ve.scissor(ue),ve.setScissorTest(z),$){let Me=Le.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+G,Me.__webglTexture,ee)}else if(be){let Me=G;for(let Te=0;Te<R.textures.length;Te++){let De=Le.get(R.textures[Te]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Te,De.__webglTexture,ee,Me)}}else if(R!==null&&ee!==0){let Me=Le.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Me.__webglTexture,ee)}U=-1};function uh(R){let G=Le.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=xt.textureFormatReadable(R.format),G.__typeReadable=xt.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,ee,Y,$,be,Re,Me=0){if(!(R&&R.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Te=Te[Re],Array.isArray(Te)&&(Te=Te[0])),Te){ve.bindFramebuffer(H.FRAMEBUFFER,Te);try{let De=R.textures[Me],Xe=De.format,tt=De.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Me);let Ie=uh(De);if(Ie.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-Y&&ee>=0&&ee<=R.height-$&&H.readPixels(G,ee,Y,$,pe.convert(Xe),pe.convert(tt),be)}finally{let De=X!==null?Le.get(X).__webglFramebuffer:null;ve.bindFramebuffer(H.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(R,G,ee,Y,$,be,Re,Me=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Te=Te[Re],Array.isArray(Te)&&(Te=Te[0])),Te)if(G>=0&&G<=R.width-Y&&ee>=0&&ee<=R.height-$){ve.bindFramebuffer(H.FRAMEBUFFER,Te);let De=R.textures[Me],Xe=De.format,tt=De.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Me);let Ie=uh(De);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,nt),H.bufferData(H.PIXEL_PACK_BUFFER,be.byteLength,H.STREAM_READ),H.readPixels(G,ee,Y,$,pe.convert(Xe),pe.convert(tt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Ct=X!==null?Le.get(X).__webglFramebuffer:null;ve.bindFramebuffer(H.FRAMEBUFFER,Ct);let _t=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await _u(H,_t,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,nt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,be),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(nt),H.deleteSync(_t),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,ee=0){let Y=Math.pow(2,-ee),$=Math.floor(R.image.width*Y),be=Math.floor(R.image.height*Y),Re=G!==null?G.x:0,Me=G!==null?G.y:0;Ue.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,ee,0,0,Re,Me,$,be),ve.unbindTexture()},this.copyTextureToTexture=function(R,G,ee=null,Y=null,$=0,be=0){let Re,Me,Te,De,Xe,tt,Ie,nt,Ct,_t=R.isCompressedTexture?R.mipmaps[be]:R.image;if(ee!==null)Re=ee.max.x-ee.min.x,Me=ee.max.y-ee.min.y,Te=ee.isBox3?ee.max.z-ee.min.z:1,De=ee.min.x,Xe=ee.min.y,tt=ee.isBox3?ee.min.z:0;else{let at=Math.pow(2,-$);Re=Math.floor(_t.width*at),Me=Math.floor(_t.height*at),R.isDataArrayTexture?Te=_t.depth:R.isData3DTexture?Te=Math.floor(_t.depth*at):Te=1,De=0,Xe=0,tt=0}Y!==null?(Ie=Y.x,nt=Y.y,Ct=Y.z):(Ie=0,nt=0,Ct=0);let dt=pe.convert(G.format),Jt=pe.convert(G.type),Pe;G.isData3DTexture?(Ue.setTexture3D(G,0),Pe=H.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ue.setTexture2DArray(G,0),Pe=H.TEXTURE_2D_ARRAY):(Ue.setTexture2D(G,0),Pe=H.TEXTURE_2D),ve.activeTexture(H.TEXTURE0),ve.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,G.flipY),ve.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ve.pixelStorei(H.UNPACK_ALIGNMENT,G.unpackAlignment);let on=ve.getParameter(H.UNPACK_ROW_LENGTH),ot=ve.getParameter(H.UNPACK_IMAGE_HEIGHT),Xi=ve.getParameter(H.UNPACK_SKIP_PIXELS),en=ve.getParameter(H.UNPACK_SKIP_ROWS),jr=ve.getParameter(H.UNPACK_SKIP_IMAGES);ve.pixelStorei(H.UNPACK_ROW_LENGTH,_t.width),ve.pixelStorei(H.UNPACK_IMAGE_HEIGHT,_t.height),ve.pixelStorei(H.UNPACK_SKIP_PIXELS,De),ve.pixelStorei(H.UNPACK_SKIP_ROWS,Xe),ve.pixelStorei(H.UNPACK_SKIP_IMAGES,tt);let Ei=R.isDataArrayTexture||R.isData3DTexture,qi=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let at=Le.get(R),Zt=Le.get(G),Ln=Le.get(at.__renderTarget),Mt=Le.get(Zt.__renderTarget);ve.bindFramebuffer(H.READ_FRAMEBUFFER,Ln.__webglFramebuffer),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Gt=0;Gt<Te;Gt++)Ei&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Le.get(R).__webglTexture,$,tt+Gt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Le.get(G).__webglTexture,be,Ct+Gt)),H.blitFramebuffer(De,Xe,De+Re,Xe+Me,Ie,nt,Ie+Re,nt+Me,H.DEPTH_BUFFER_BIT,H.NEAREST);ve.bindFramebuffer(H.READ_FRAMEBUFFER,null),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||Le.has(R)){let at=Le.get(R),Zt=Le.get(G);ve.bindFramebuffer(H.READ_FRAMEBUFFER,I),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,F);for(let Ln=0;Ln<Te;Ln++)Ei?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,at.__webglTexture,$,tt+Ln):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,at.__webglTexture,$),qi?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Zt.__webglTexture,be,Ct+Ln):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Zt.__webglTexture,be),$!==0?H.blitFramebuffer(De,Xe,De+Re,Xe+Me,Ie,nt,Ie+Re,nt+Me,H.COLOR_BUFFER_BIT,H.NEAREST):qi?H.copyTexSubImage3D(Pe,be,Ie,nt,Ct+Ln,De,Xe,Re,Me):H.copyTexSubImage2D(Pe,be,Ie,nt,De,Xe,Re,Me);ve.bindFramebuffer(H.READ_FRAMEBUFFER,null),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else qi?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Pe,be,Ie,nt,Ct,Re,Me,Te,dt,Jt,_t.data):G.isCompressedArrayTexture?H.compressedTexSubImage3D(Pe,be,Ie,nt,Ct,Re,Me,Te,dt,_t.data):H.texSubImage3D(Pe,be,Ie,nt,Ct,Re,Me,Te,dt,Jt,_t):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,be,Ie,nt,Re,Me,dt,Jt,_t.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,be,Ie,nt,_t.width,_t.height,dt,_t.data):H.texSubImage2D(H.TEXTURE_2D,be,Ie,nt,Re,Me,dt,Jt,_t);ve.pixelStorei(H.UNPACK_ROW_LENGTH,on),ve.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ot),ve.pixelStorei(H.UNPACK_SKIP_PIXELS,Xi),ve.pixelStorei(H.UNPACK_SKIP_ROWS,en),ve.pixelStorei(H.UNPACK_SKIP_IMAGES,jr),be===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&H.generateMipmap(Pe),ve.unbindTexture()},this.initRenderTarget=function(R){Le.get(R).__webglFramebuffer===void 0&&Ue.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ue.setTextureCube(R,0):R.isData3DTexture?Ue.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ue.setTexture2DArray(R,0):Ue.setTexture2D(R,0),ve.unbindTexture()},this.resetState=function(){L=0,O=0,X=null,ve.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var Hr=["#0d0b14","#1a1626","#2a2438","#3b3350","#4e4a5a","#6a6574","#8a8678","#a89a7c","#c8c4b0","#e8e4d0","#f8f4e4","#1f3e2a","#2a5f38","#2f7a3f","#3f9048","#5a9a48","#4f8a3f","#a8d060","#3e6a48","#20504c","#2f6a60","#3a8a7a","#70c0a8","#1c2a4a","#2c4470","#3d7486","#4a879a","#6aa8c8","#a8dce4","#2c2448","#3a2f5a","#4c3a70","#6a4c9a","#9a7ad8","#c080ff","#443f54","#3a1418","#6e1219","#a8302a","#e8463f","#ff6a5f","#2a211a","#4a3524","#5c4c3c","#7a5a38","#8a6840","#a8682a","#c88a30","#f0a040","#8a7650","#9c8e70","#7a7038","#e8c95c","#f0e070","#fff6c0","#f2c9a0","#d9a07a","#b07a58","#7a4a34","#f08ab0","#ff70a0","#c25a66","#90e040","#70e0c0"],Zo=i=>[parseInt(i.slice(1,3),16),parseInt(i.slice(3,5),16),parseInt(i.slice(5,7),16)],Lc=i=>(i/=255,i<=.04045?i/12.92:Math.pow((i+.055)/1.055,2.4));function rf(i,e,t){let n=Lc(i),s=Lc(e),r=Lc(t),a=Math.cbrt(.4122214708*n+.5363325363*s+.0514459929*r),o=Math.cbrt(.2119034982*n+.6806995451*s+.1073969566*r),l=Math.cbrt(.0883024619*n+.2817188376*s+.6299787005*r);return[.2104542553*a+.793617785*o-.0040720468*l,1.9779984951*a-2.428592205*o+.4505937099*l,.0259040371*a+.7827717662*o-.808675766*l]}var sf=Hr.map(i=>rf(...Zo(i)));function Ko(i,e){let t=rf(i[0],i[1],i[2]),n=0,s=1e9;for(let r=0;r<sf.length;r++){let a=sf[r],o=((t[0]-a[0])**2+(t[1]-a[1])**2+(t[2]-a[2])**2)/(e&&e[r]||1);o<s&&(s=o,n=r)}return n}var us=32;function $o(i){let e=us,t=new Uint8Array(e*e*e*4),n=Hr.map(Zo);for(let s=0;s<e;s++)for(let r=0;r<e;r++)for(let a=0;a<e;a++){let o=n[Ko([a*255/(e-1),s*255/(e-1),r*255/(e-1)],i)],l=(s*e*e+r*e+a)*4;t[l]=o[0],t[l+1]=o[1],t[l+2]=o[2],t[l+3]=255}return t}function Eg(i,e){let t=us,n=r=>Math.round(r/255*(t-1)),s=(n(e[1])*t*t+n(e[2])*t+n(e[0]))*4;return[i[s],i[s+1],i[s+2]]}var Tg="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Cg=`precision highp float;
uniform sampler2D tScene,tDepth,tOver,tLut;uniform vec2 res;uniform vec3 ink,grade,lift;uniform vec4 tint;uniform float spread,edge,usePal,useInk,useDither,sat;
// voxel view: the hero outline, the darker night and the flashlight (lamp: hero on screen and aim, lampS: ground units across the screen)
uniform float charInk,dark,lampOn;uniform vec4 lamp;uniform vec2 lampS;
varying vec2 vUv;
// 4x4 Bayer threshold built from the 2x2 one: b2(0,0)=0, (1,0)=2, (0,1)=3, (1,1)=1
float b2(vec2 p){return mod(2.*p.x+3.*p.y,4.);}
float bayer(vec2 p){p=floor(p);return (4.*b2(mod(p,2.))+b2(mod(floor(p/2.),2.))+.5)/16.;}
vec3 lut(vec3 c){c=clamp(c,0.,1.);float n=${us}.;vec3 i=floor(c*(n-1.)+.5);
  vec2 uv=vec2((i.b*n+i.r+.5)/(n*n),(i.g+.5)/n);return texture2D(tLut,uv).rgb;}
float depthAt(vec2 uv){return texture2D(tDepth,uv).x;}
void main(){
  vec4 s=texture2D(tScene,vUv);vec4 o=texture2D(tOver,vUv);
  bool card=abs(s.a-.5)<.2;
  vec3 col=s.rgb;
  // the stage's colour grade (sprites keep their own colours)
  if(!card)col=mix(vec3(dot(col,vec3(.299,.587,.114))),col,sat)*grade+lift;
  // Ink: this pixel sits just outside something nearer (and not a sprite, which brings its own outline)
  if(useInk>.5&&!card){
    vec2 px=1./res;float d=depthAt(vUv),hit=0.;
    for(int k=0;k<4;k++){vec2 off=k==0?vec2(px.x,0.):k==1?vec2(-px.x,0.):k==2?vec2(0.,px.y):vec2(0.,-px.y);
      float dn=depthAt(vUv+off);vec4 sn=texture2D(tScene,vUv+off);if(d-dn>edge&&abs(sn.a-.5)>.2)hit=1.;}
    col=mix(col,ink,hit*.9);
  }
  col=mix(col,o.rgb,o.a);
  // voxel characters (marked .75 in alpha, enemies .88): a dark outline round them, a light rim on top and a little more contrast, so they read on any ground.
  // An enemy's outline is deep crimson and its rim red, so it is never taken for a hero, also at the widest camera
  #define WHO(a) (abs(a-.815)<.135)
  #define FOE(a) (a>.82)
  bool me=charInk>0.&&WHO(s.a);
  if(charInk>0.){vec2 px=charInk/res;
    if(me){float l=dot(col,vec3(.299,.587,.114));col=mix(vec3(l),col,1.16);col=(col-.5)*1.08+.515;float up=texture2D(tScene,vUv+vec2(0.,px.y)).a;if(!WHO(up))col=FOE(s.a)?mix(col*1.15,vec3(1.,.3,.22),.5):col*1.2+.05;}
    else if(s.a<.95||s.a>.982){float n=0.,f=0.;// not over sparks and strings (.965)
      for(int k=0;k<8;k++){vec2 d=k<4?(k==0?vec2(px.x,0.):k==1?vec2(-px.x,0.):k==2?vec2(0.,px.y):vec2(0.,-px.y)):.7*(k==4?px:k==5?-px:k==6?vec2(px.x,-px.y):vec2(-px.x,px.y));
      float a=texture2D(tScene,vUv+d).a;if(WHO(a)){n=1.;if(FOE(a))f=1.;}}
      col=mix(col,f>.5?vec3(.36,.02,.05):ink*.45,.86*n);}}
  vec3 base=col;
  col=mix(col,tint.rgb,tint.a);
  // night is darker; the flashlight gives the real colours back inside its cone, and everything outside it goes a little darker still
  if(dark>0.){bool who=me;col*=1.-(who?.08:.27)*dark;if(who)col=mix(col,base,.22*dark);
    if(lampOn>0.){vec2 d=(vUv-lamp.xy)*lampS;float L=length(d),ca=dot(d/max(L,1.),lamp.zw),
      cone=smoothstep(.8,.93,ca)*(1.-smoothstep(300.,560.,L)),pool=.6*(1.-smoothstep(30.,120.,L)),lit=max(cone,pool)*lampOn;
      col*=1.-.3*dark*lampOn*(1.-lit);col=mix(col,base*vec3(1.1,1.02,.84)+vec3(.035,.028,.01),lit*min(1.,dark*1.2));}}
  // Sprites keep their hand-picked colours; the world and the effects go through dither and palette
  if(usePal>.5&&!(card&&o.a<.5)){
    if(useDither>.5)col+=(bayer(vUv*res)-.5)*spread;
    col=lut(col);
  }
  gl_FragColor=vec4(col,1.);
}`;function af(i){let e=new cn(4,4,{minFilter:ct,magFilter:ct,depthBuffer:!0});e.depthTexture=new On(4,4),e.depthTexture.type=Mn,e.depthTexture.minFilter=ct,e.depthTexture.magFilter=ct;let t=new Kn($o(),us*us,us,Sn,Nt);t.minFilter=t.magFilter=ct,t.needsUpdate=!0;let n=document.createElement("canvas");n.width=n.height=4;let s=new Rn(n);s.minFilter=s.magFilter=ct,s.colorSpace=Ht,s.flipY=!0;let r=new Et({vertexShader:Tg,fragmentShader:Cg,depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:e.texture},tDepth:{value:e.depthTexture},tOver:{value:s},tLut:{value:t},res:{value:new He(4,4)},ink:{value:new W(.1,.08,.14)},tint:{value:new pt(0,0,0,0)},spread:{value:.045},edge:{value:.002},usePal:{value:1},useInk:{value:1},useDither:{value:1},grade:{value:new W(1,1,1)},lift:{value:new W(0,0,0)},sat:{value:1},charInk:{value:0},dark:{value:0},lampOn:{value:0},lamp:{value:new pt(0,0,1,0)},lampS:{value:new He(1,1)}}}),a=new st(new yn(2,2),r);a.frustumCulled=!1;let o=new pi;o.add(a);let l=new ss(-1,1,1,-1,0,1),c=0,u=0;return{rt:e,overCanvas:n,overCtx:n.getContext("2d"),uniforms:r.uniforms,size(h,d){h===c&&d===u||(c=h,u=d,e.setSize(h,d),n.width=h,n.height=d,r.uniforms.res.value.set(h,d),s.dispose())},setLut(h){t.image.data.set($o(h)),t.needsUpdate=!0},render(){s.needsUpdate=!0,i.setRenderTarget(null),i.render(o,l)},dispose(){e.dispose(),e.depthTexture.dispose(),t.dispose(),s.dispose(),r.dispose(),a.geometry.dispose()}}}var of=8;function lf(i,{shadowSize:e=1024}={}){let t=new ns(14674175,4866096,1.15);t.position.set(0,0,1),i.add(t);let n=new rs(16773328,1.6),s=new mt;i.add(s),n.target=s,n.castShadow=!0,n.shadow.mapSize.set(e,e),n.shadow.bias=-.0015,n.shadow.normalBias=1,Object.assign(n.shadow.camera,{near:1,far:4e3}),i.add(n);let r=[];for(let o=0;o<of;o++){let l=new is(16765072,0,160,2);i.add(l),r.push(l)}let a=new Ce;return{sun:n,hemi:t,points:r,update(o){let l=o.sun.dir,c=Math.hypot(l[0],l[1],l[2])||1;s.position.set(o.cx,o.cy,0),n.position.set(o.cx+l[0]/c*1500,o.cy+l[1]/c*1500,l[2]/c*1500);let u=Math.max(o.vw,o.vh)*.75,h=n.shadow.camera;h.right!==u&&(h.left=-u,h.right=u,h.top=u,h.bottom=-u,h.updateProjectionMatrix()),n.color.set(o.sun.col),n.intensity=o.sun.i,t.color.set(o.amb.sky),t.groundColor.set(o.amb.ground),t.intensity=o.amb.i;let d=(o.lights||[]).slice().sort((x,y)=>y.i/(1+Math.hypot(y.x-o.cx,y.y-o.cy)*.004)-x.i/(1+Math.hypot(x.x-o.cx,x.y-o.cy)*.004));for(let x=0;x<of;x++){let y=r[x],S=d[x];if(!S){y.intensity=0;continue}y.position.set(S.x,S.y,S.z||30),y.color.copy(a.set(S.col)),y.distance=S.r||160,y.intensity=S.i*90}},dispose(){n.dispose(),t.dispose(),r.forEach(o=>o.dispose())}}}var Rg=`uniform float footY,bias,camY,depthR;varying vec2 vUv;varying float vZ;
void main(){vUv=uv;vZ=position.z;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);
  // depth comes from the feet, not from each pixel's height
  p.z=(-(footY+bias-camY))/depthR;gl_Position=p;}`,Ig=`uniform sampler2D map;uniform vec3 light;uniform float alpha,sink;varying vec2 vUv;varying float vZ;
// sink: wading actors hide everything under the waterline
void main(){vec4 c=texture2D(map,vUv);if(c.a<.5||vZ<sink)discard;gl_FragColor=vec4(c.rgb*light,.5);}`;function cf(i){let e=[],t=new WeakMap,n=new W(1,1,1),s=0,r=0,a=4e3,o=null,l=(u,h)=>{let d=t.get(u);return d?h&&(d.needsUpdate=!0):(d=new Rn(u),d.minFilter=d.magFilter=ct,d.colorSpace=Ht,d.generateMipmaps=!1,t.set(u,d)),d};function c(){let u=new ht;u.setAttribute("position",new Oe(new Float32Array(12),3)),u.setAttribute("uv",new Oe([0,1,1,1,1,0,0,0],2)),u.setIndex([0,2,1,0,3,2]);let h=new Et({vertexShader:Rg,fragmentShader:Ig,side:2,uniforms:{map:new gt(null),footY:new gt(0),bias:new gt(8),camY:new gt(0),depthR:new gt(a),light:new gt(n),alpha:new gt(1),sink:new gt(0)}}),d=new st(u,h);return d.frustumCulled=!1,d.matrixAutoUpdate=!1,i.add(d),d}return{begin(u,h,d,x){s=0,r=u,a=h,o=x||null,d&&n.set(d[0],d[1],d[2])},add(u,h,d,x,y){let S=e[s]||(e[s]=c());s++,S.visible=!0;let m=S.geometry.attributes.position.array,p=0;if(o){p=(h[0]+h[2]+h[4]+h[6])/4;let b=o.R,v=o.V;for(let w=0;w<4;w++){let g=h[w*2]-p,f=d-h[w*2+1];m[w*3]=p+g*b[0]+f*v[0],m[w*3+1]=d+g*b[1]+f*v[1],m[w*3+2]=f*v[2]}}else for(let b=0;b<4;b++)m[b*3]=h[b*2],m[b*3+1]=d,m[b*3+2]=d-h[b*2+1];S.geometry.attributes.position.needsUpdate=!0;let M=S.material.uniforms;M.map.value=l(u,x),M.footY.value=o?-o.depth(p,d,o.cx,o.cy):d,M.sink.value=y||0,M.camY.value=o?0:r,M.depthR.value=a},end(){for(let u=s;u<e.length;u++)e[u].visible=!1},dispose(){e.forEach(u=>{u.geometry.dispose(),u.material.dispose()})}}}var dn={snow:{value:0},wet:{value:0},rain:{value:0},wind:{value:.3},time:{value:0}},fs={hero:{value:new He(-1e6,-1e6)},on:{value:1}},Dc=`float wxh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}
float wxn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wxh(i),wxh(i+vec2(1.,0.)),f.x),mix(wxh(i+vec2(0.,1.)),wxh(i+vec2(1.,1.)),f.x),f.y);}`,Qo=Math.SQRT1_2,hf=40*Math.PI/180,Pg=Math.sin(hf).toFixed(5),Lg=Math.cos(hf).toFixed(5),Dg=`vec2(${Qo},${-Qo})`,Ng=`vec2(${-Qo},${-Qo})`,Ug=`{vec2 d=vWx.xy-uHero;float u=dot(d,${Ng}),a=abs(dot(d,${Dg})),up=u*${Pg}+vWx.z*${Lg};
float f=uFadeOn*step(u,-6.)*smoothstep(7.,12.,vWx.z)*smoothstep(-6.,2.,up)*(1.-smoothstep(52.,70.,up))*(1.-smoothstep(24.,42.,a));
if(f>.01){vec2 q=floor(gl_FragCoord.xy),r=floor(q/2.);float b=(mod(mod(q.x,2.)*2.+mod(q.y,2.)*3.,4.)*4.+mod(mod(r.x,2.)*2.+mod(r.y,2.)*3.,4.)+.5)/16.;if(b<f*.78)discard;}}`;function Wr(i,{sway:e=!1,fade:t=!1,ground:n=!1,grain:s=n,lit:r=!0}={}){return i.onBeforeCompile=a=>{Object.assign(a.uniforms,{uSnow:dn.snow,uWet:dn.wet,uRain:dn.rain,uWind:dn.wind,uT:dn.time,uHero:fs.hero,uFadeOn:fs.on}),a.vertexShader=`varying vec3 vWx;uniform float uT,uWind;
`+(e?`attribute float sway;
`:"")+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(e?`#ifdef USE_INSTANCING
vec2 wp=instanceMatrix[3].xy;
#else
vec2 wp=vec2(0.);
#endif
{float wh=max(transformed.z,0.)/60.,g=sin(uT*(1.3+uWind*1.6)+wp.x*.031+wp.y*.023)*(1.4+uWind*2.6)+uWind*2.6*(.6+.4*sin(uT*.7+wp.x*.008-wp.y*.006));
float b=(wh*wh+wh*.12)*g*sway;transformed.x+=b;transformed.y+=b*.45;}`:"")).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 w=vec4(transformed,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
vWx=(modelMatrix*w).xyz;}`),a.fragmentShader=`varying vec3 vWx;uniform float uSnow,uWet,uRain,uT,uFadeOn;uniform vec2 uHero;
`+Dc+`
`+a.fragmentShader.replace("void main() {",`void main() {
`+(t?Ug:"")),r&&(a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{float up=normal.z,n=wxn(vWx.xy*.06)*.6+wxn(vWx.xy*.21)*.4;
${s?`vec2 gp=vWx.xy+vWx.z*vec2(.63,-.41);float gr=wxn(gp*.55)*.5+wxn(gp*1.3)*.5;diffuseColor.rgb*=${n?".87+.26*gr":".48+.62*gr+.42*smoothstep(.25,.75,wxn(gp*.19+wxn(gp*.42)*1.6))"};`:""}
diffuseColor.rgb*=1.-uWet*(${n?".24":".14"});
${n?`float pud=smoothstep(.62,.76,wxn(vWx.xy*.021+7.)*.75+n*.25)*smoothstep(.15,.8,uWet);
if(pud>0.){vec2 c=vWx.xy/15.,i=floor(c),f=fract(c)-.5-.28*(vec2(wxh(i),wxh(i+9.))-.5);float ph=fract(uT*1.15+wxh(i+3.)),rr=length(f);
float ring=smoothstep(.045,0.,abs(rr-ph*.42))*(1.-ph)*uRain;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.56,.66),pud*.55)+ring*pud*.5;}`:""}
float sn=uSnow*smoothstep(.28,.62,up${n?"":"*.9"}+(n-.5)*.5-(1.-uSnow)*.55);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,1.)*(.93+.1*n),sn*${n?s?"mix(.4,.84,smoothstep(.8,.96,diffuseColor.a))*(.86+.2*n)":"(.5+.2*n)":".94"});}`))},i.customProgramCacheKey=()=>"land"+(e?1:0)+(t?1:0)+(n?1:0)+(s?1:0)+(r?1:0),i}var Fg=new rt().set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),Xr=new Ce,ie=(i,e,t=0,n=0,s=0,r={})=>((r.sx||r.sy||r.sz)&&i.scale(r.sx||1,r.sy||1,r.sz||1),(r.rx||r.ry||r.rz)&&i.applyMatrix4(new rt().makeRotationFromEuler(new hn(r.rx||0,r.ry||0,r.rz||0))),i.translate(t,n,s),{geo:i,col:e,glow:!!r.glow,sway:r.sway!==void 0?r.sway:1,soft:!!i.userData.soft,lit:r.lit||0,round:r.round?1:0}),ft=(i,e,t,n=5)=>new _i(i,e,t,n,1),df=(i,e,t=6)=>new Ji(i,e,t,1);function uf(i){if(!i.length)return null;let e=[],t=[],n=[],s=[];for(let a of i){let o=a.geo.index?a.geo.toNonIndexed():a.geo;a.soft||o.computeVertexNormals(),o.applyMatrix4(Fg);let l=o.attributes.position.array,c=o.attributes.normal.array;Xr.set(a.col);for(let u=0;u<l.length;u+=3){e.push(l[u],l[u+1],l[u+2]),t.push(c[u],c[u+1],c[u+2]);let h=1+a.lit+(a.round?.17*c[u+2]-.04+.09*(je(Math.round(l[u]),Math.round(l[u+1]*3+l[u+2]))-.5):0);n.push(Math.min(1,Xr.r*h),Math.min(1,Xr.g*h),Math.min(1,Xr.b*h)),s.push(a.sway)}a.geo.dispose()}let r=new ht;return r.setAttribute("position",new Oe(e,3)),r.setAttribute("normal",new Oe(t,3)),r.setAttribute("color",new Oe(n,3)),r.setAttribute("sway",new Oe(s,1)),r}var ni=0,je=(i,e=0)=>{let t=Math.sin(i*127.1+e*311.7+7.3)*43758.5453;return t-Math.floor(t)};function et(i,e=0,t=.14,n=2){let s=new es(1,Math.max(0,n-ni)),r=s.attributes.position,a=s.attributes.normal,o=je(e)*6.28,l=je(e,2)*6.28;for(let c=0;c<r.count;c++){let u=r.getX(c),h=r.getY(c),d=r.getZ(c),x=1+t*(Math.sin(u*3.1+o)+Math.sin(h*3.7+l)+Math.sin(d*3.3+o+l))*.55+t*.45*Math.sin(u*7+d*6+l)*Math.cos(h*6+o);a.setXYZ(c,u,h,d),r.setXYZ(c,u*x*i,h*x*i,d*x*i)}return s.userData.soft=!0,s}function pn(i,e=0,t=.3,n=1){let s=et(i,e,t,n+ni),r=s.attributes.position;for(let a=0;a<r.count;a++)r.getY(a)<-i*.35&&r.setY(a,-i*.35);return s.userData.soft=!1,s}function Wt(i,e,t,{bend:n=0,seed:s=0,flare:r=.7,seg:a=8}={}){let o=new _i(e,i,t,Math.max(5,a-ni*2),4),l=o.attributes.position,c=je(s,5)*6.28;for(let u=0;u<l.count;u++){let h=l.getX(u),d=l.getZ(u),x=l.getY(u)+t/2,y=x/t,S=Math.atan2(d,h),m=1+r*Math.exp(-y*9)*(1+.35*Math.cos(S*3+c))+.05*Math.sin(S*5+y*7+c);h=h*m+Math.cos(c)*n*y*y,d=d*m+Math.sin(c)*n*y*y,l.setXYZ(u,h,x,d)}return o.computeVertexNormals(),o.userData.soft=!0,o}function ds(i,e,t,n,s=.75){let r=[],a=[],o=ni?2:3,l=Math.cos(n),c=Math.sin(n),u=(x,y)=>{let S=i*(1-x*x)*.5*y,m=t*x*x,p=e*x*(1-.18*x*Math.min(1,Math.abs(t)/e));return[m*l-S*c,p,m*c+S*l]},h=(x,y,S)=>{for(let m of[x,y,S,x,S,y])r.push(...m),a.push(l*(1-s),s,c*(1-s))};for(let x=0;x<o;x++){let y=x/o,S=(x+1)/o,m=u(y,-1),p=u(y,1),M=u(S,1),b=u(S,-1);h(m,p,M),x<o-1&&h(m,M,b)}let d=new ht;return d.setAttribute("position",new Oe(r,3)),d.setAttribute("normal",new Oe(a,3)),d.userData.soft=!0,d}function Og(i,e,t){let n=Math.max(7,13-ni*4),s=[],r=[];for(let o=0;o<n*2;o++){let l=o/(n*2)*6.283+je(t)*6,c=(o%2?.74:1)*(1+.12*(je(t,o)-.5));r.push([Math.cos(l)*i*c,(o%2?.16:0)*e+je(o,t)*e*.06,Math.sin(l)*i*c])}for(let o=0;o<n*2;o++){let l=r[o],c=r[(o+1)%(n*2)];s.push(0,e,0,...c,...l,0,e*.22,0,...l,...c)}let a=new ht;return a.setAttribute("position",new Oe(s,3)),a.computeVertexNormals(),a}function zi(i,e,t=0,n=.05){let s=new Er(1,Math.max(8,16-ni*6),Math.max(4,7-ni*2),0,Math.PI*2,0,Math.PI*.56),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a),l=r.getY(a),c=r.getZ(a),u=1+n*Math.sin(Math.atan2(c,o)*5+t);r.setXYZ(a,o*i*u,Math.max(-.12,l)*e,c*i*u)}return s.computeVertexNormals(),s.userData.soft=!0,s}var $s=(i,e,t,n,s,r,a,{flat:o=1,size:l=3.6,sway:c=1}={})=>ni?[]:Array.from({length:i},(u,h)=>{let d=je(a,h),x=h*2.39996,y=1-1.65*d,S=Math.sqrt(Math.max(0,1-y*y)),m=l*(.7+.7*je(h,a));return ie(new Ar(m,0),r[h%r.length],t+Math.cos(x)*S*e,n+y*e*o,s+Math.sin(x)*S*e,{sy:.55,rz:Math.cos(x)*.7*S,rx:-Math.sin(x)*.7*S,sway:c,lit:.12*y})}),jo=(i,e,t,n={})=>t.flatMap(([s,r,a,o],l)=>[ie(et(s,e*7+l,n.wob||.13),i.canopy[(e+l)%3],r,a,o,{sy:n.sy||.88,sway:n.sway,round:1}),...$s(n.n||Math.round(s*1.1),s*1.02,r,a,o,i.canopy,e*3+l,{flat:n.sy||.88,size:s*.21,sway:n.sway})]),Gn=(i,e,t,n,s,r,a,o,l=0,c={})=>ie(Wt(i,e,t,{flare:0,bend:c.bend||2,seed:c.seed||t,seg:6}),n,s,r,a,{rz:o,rx:l,sway:c.sway===void 0?.3:c.sway}),pf={oak:(i,e)=>[ie(Wt(5,3.2,32,{bend:3,seed:e}),i.trunk,0,0,0,{sway:0}),Gn(2,1,17,i.trunk,0,20,0,.8),Gn(1.8,.9,15,i.trunk,0,22,0,-.85,.3),...jo(i,e,[[18,0,44,0],[13,-14,38,5],[12.5,13,39,-4],[11,3,36,12],[10.5,-3,37,-12],[11,1,57,1]])],pine:(i,e)=>{let t=[ie(Wt(3.8,1.4,56,{bend:1.5,seed:e}),i.trunk,0,0,0,{sway:0})];for(let n=0;n<6;n++){let s=n/5;t.push(ie(Og(20-s*14.5,17-s*4,e*9+n),i.canopy[(e+n)%3],Math.sin(n*2+e)*.8,10+n*9.6,Math.cos(n*2+e)*.8,{sway:.35+s*.65,ry:n*.7,lit:-.05+s*.14}))}return t},willow:(i,e)=>{let t=[ie(Wt(6.4,4,30,{bend:6,seed:e+2}),i.trunk,0,0,0,{sway:0}),Gn(2.4,1.2,18,i.trunk,0,22,0,.9),Gn(2.2,1.1,18,i.trunk,0,22,0,-.9,.4),...jo(i,e,[[19,0,44,0],[13,-12,40,7],[13,12,41,-6]],{sy:.62})];for(let n=0;n<26;n++){let s=n*2.39996,r=13+9*je(n,e),a=20+14*je(e,n);t.push(ie(ds(4.2,a,4,s,.4),i.canopy[(e+n)%3],Math.cos(s)*r,43-r*.18,Math.sin(s)*r,{rx:Math.PI,sway:1.2,lit:-.04}))}return t},dead:(i,e)=>{let t=[ie(Wt(5,2,42,{bend:7,seed:e+1}),i.trunk,0,0,0,{sway:0})],n=je(e,3)*6;for(let s=0;s<6;s++){let r=n+s*1.9,a=18+s*4.4,o=20-s*1.6,l=Math.cos(r),c=Math.sin(r);t.push(Gn(1.9-s*.2,.6,o,i.canopy[(e+s)%3],0,a,0,-l*.95,c*.95,{bend:4,seed:s+e})),t.push(Gn(.9,.3,o*.55,i.trunk,l*o*.5,a+o*.42,c*o*.5,-l*.2+.5,c*.3,{bend:2,seed:s}))}return t},shroom:(i,e)=>{let t=[ie(Wt(7.5,5,36,{bend:4,seed:e,flare:.5,seg:10}),i.trunk,0,0,0,{sway:0}),ie(zi(26,19,e),i.canopy[e],2,32,1,{sway:.2,round:1}),ie(ft(22,15,2.5,14),"#e8dcc4",2,31,1,{sway:.2}),ie(zi(9,7,e+3),i.canopy[(e+1)%3],-13,13,8,{sway:.1}),ie(Wt(2.4,1.8,14,{bend:2,flare:.3}),i.trunk,-13,0,8,{sway:0})];for(let n=0;n<9;n++){let s=n*2.4+e,r=6+n*1.9,a=33+19*Math.sqrt(Math.max(0,1-(r/26)**2));t.push(ie(et(2.1+je(n,e)*1.6,n,0,1),i.glow,2+Math.cos(s)*r,a,1+Math.sin(s)*r,{sy:.4,glow:!0,sway:.2}))}return t},cypress:(i,e)=>[ie(Wt(3.4,2.4,14,{bend:0,seed:e}),i.trunk,0,0,0,{sway:0}),...[[10.5,0,20,0,1.25],[10,1,36,1,1.4],[8,-.5,52,0,1.5],[5,0,67,0,1.8]].flatMap(([t,n,s,r,a],o)=>[ie(et(t,e*5+o,.12),i.canopy[(e+o)%3],n,s,r,{sy:a,sway:.3+o*.15,round:1}),...$s(9,t,n,s,r,i.canopy,o+e,{flat:a,size:2.2,sway:.3+o*.15})])],maple:(i,e)=>[ie(Wt(4.4,2.6,32,{bend:4,seed:e+4}),i.trunk,0,0,0,{sway:0}),...[0,1,2,3].map(t=>ie(et(1.5,t,.2,1),"#2a211a",Math.cos(t*2.2)*3.5,6+t*6,Math.sin(t*2.2)*3.5,{sy:.55,sway:0})),Gn(1.8,.8,16,i.trunk,0,20,0,.8),Gn(1.6,.8,15,i.trunk,0,21,0,-.8,-.4),...jo(i,e,[[17,0,45,0],[13,-14,37,3],[12.5,13,39,-5],[11,4,37,11],[10,-2,58,2]],{wob:.17})],root:(i,e)=>{let t=[ie(Wt(9,5.5,24,{bend:4,seed:e,flare:.9,seg:10}),i.trunk,0,0,0,{sway:0}),...jo(i,e,[[18,0,33,0],[12,-13,29,6],[12,12,30,-6]],{sy:.6,sway:.3})];for(let n=0;n<6;n++){let s=n/6*6.283+je(e)*2;t.push(ie(new ts(9+n%2*3,1.9,5,Math.max(5,9-ni*3),Math.PI),i.trunk,Math.cos(s)*12,-1,Math.sin(s)*12,{ry:-s,sway:0}))}for(let n=0;n<4;n++)t.push(ie(et(2,n,0,1),i.glow,Math.cos(n*1.7+e)*11,41-n*1.2,Math.sin(n*1.7+e)*11,{glow:!0,sway:.3}));return t},thorn:(i,e)=>{let t=[ie(Wt(4.6,2.6,28,{bend:9,seed:e}),i.trunk,0,0,0,{sway:0})],n=je(e,5)*6.28,s=Math.cos(n)*9,r=Math.sin(n)*9;t.push(ie(Wt(2.6,1,30,{bend:-12,seed:e,flare:0}),i.trunk,s,27,r,{sway:.3}),Gn(1.9,.6,22,i.trunk,s*.6,20,r*.6,.9),Gn(1.7,.5,20,i.trunk,s*.5,18,r*.5,-.8,.6));for(let a=0;a<16;a++){let o=a*2.4,l=8+a*3,c=Math.min(1,l/28)**2;t.push(ie(df(1.3,8+4*je(a,e),5),i.canopy[(e+a)%3],s*c*(l>28?1-(l-28)/40:1)+Math.cos(o)*4,l,r*c*(l>28?1-(l-28)/40:1)+Math.sin(o)*4,{rz:-Math.cos(o)*1.25,rx:Math.sin(o)*1.25,sway:.2}))}return t},spire:(i,e)=>{let t=(n,s,r,a,o,l,c)=>{let u=new Ji(n,s,7,4),h=u.attributes.position;for(let d=0;d<h.count;d++){let x=h.getY(d),y=x/s+.5,S=1+.22*(je(Math.round(x),Math.round(Math.atan2(h.getZ(d),h.getX(d))*3)+c)-.5)*(1-y);h.setX(d,h.getX(d)*S+Math.sin(y*3+c)*n*.2),h.setZ(d,h.getZ(d)*S)}return ie(u,l,r,s/2,a,{rz:o,sway:0})};return[t(11,76,0,0,.03,i.canopy[e],e),t(7.5,44,11,4,-.16,i.canopy[(e+1)%3],e+3),t(6,30,-10,6,.2,i.canopy[(e+2)%3],e+5),ie(et(2,1,.3,1),i.glow,-3,24,8.4,{sy:5.5,sx:.5,sz:.5,glow:!0,sway:0,rz:.08}),ie(et(1.6,2,.3,1),i.glow,5,15,9,{sy:4,sx:.5,sz:.5,glow:!0,sway:0,rz:-.2})]}},Jo=(i,e,t,n,s,r,a=2.6)=>Array.from({length:i},(o,l)=>{let c=l/i*6.283;return ie(et(a*.62,l,0,1),t,n+Math.cos(c)*e,s,r+Math.sin(c)*e,{sy:.4,sx:1.25,ry:-c})}),ps=(i,e,t,n,s,r,a=0,o=0)=>Array.from({length:t},(l,c)=>{let u=c*2.39996+e,h=n*Math.sqrt((c+.4)/t),d=.65+.6*je(c,e+t);return ie(ds(r,s*d,s*.45*je(e+3,c),u),i.grass[(e+c)%3],a+Math.cos(u)*h,0,o+Math.sin(u)*h,{lit:.05*(c%3)})}),ff={shrub:(i,e)=>[...[[8.5,0,7,0],[7,-7,5.5,3],[6.6,7,6,-2],[5.6,1,5,7]].flatMap(([t,n,s,r],a)=>[ie(et(t,e*5+a,.15),i.shrub[(e+a)%3],n,s,r,{sy:.86,sway:.4,round:1}),...$s(8,t,n,s,r,i.shrub,e+a,{flat:.86,size:1.9,sway:.4})]),...e===1?[0,1,2,3,4].map(t=>ie(et(1.1,t,0,1),i.flower[t%3],Math.cos(t*2.4)*7,9+t%3*2,Math.sin(t*2.4)*6,{sway:.4})):[]],thicket:(i,e)=>{let t=[];for(let n=0;n<13;n++){let s=n*2.4+e,r=14*Math.sqrt((n+.5)/13),a=28+je(n,e)*16;t.push(ie(ds(4.4,a,5+7*je(e,n),s,.55),i.canopy[(n+e)%3],Math.cos(s)*r,0,Math.sin(s)*r*.7,{sway:1.1}))}return t.concat(ps(i,e,7,13,14,2.4))},grass:(i,e)=>ps(i,e,9,5,11,1.9),fern:(i,e)=>Array.from({length:8},(t,n)=>{let s=n/8*6.283+e*.4,r=9+3*je(n,e);return ie(ds(4.2,r,10+2*je(e,n),s),i.grass[(e+n)%2],0,0,0,{lit:.04*(n%3)})}),flower:(i,e)=>[0,1,2].flatMap(t=>{let n=t*2.1+e,s=Math.cos(n)*3.6,r=Math.sin(n)*3.6,a=7+t*1.6;return[ie(ft(.4,.5,a,4),i.grass[0],s,a/2,r),ie(ds(1.8,5,3.4,n),i.grass[1],s,0,r),...Jo(5,1.9,i.flower[(e+t)%3],s,a,r,2.3),ie(et(1.05,t,0,1),i.flower[(e+t+1)%3],s,a+.4,r,{sy:.7})]}),mush:(i,e)=>{let t=["#a8302a","#c88a30","#6a4c9a"][e];return[ie(Wt(1.7,1.1,5.5,{bend:.6,flare:.3}),"#e8e4d0",0,0,0,{sway:0}),ie(zi(5.2,4.2,e),t,0,5,0,{sway:0}),ie(Wt(1.1,.8,3.4,{bend:.4,flare:.3}),"#e8e4d0",5,0,2.5,{sway:0}),ie(zi(3.1,2.6,e+1),t,5,3,2.5,{sway:0}),...[0,1,2,3].map(n=>ie(et(.75,n,0,1),"#f8f4e4",Math.cos(n*1.7)*2.6,8.1-n*.3,Math.sin(n*1.7)*2.6,{sy:.5,sway:0}))]},rock:(i,e)=>{let t=["#7c7886","#928e80","#625e6e"][e];return[ie(pn(9,e+1,.2),t,0,2.6,0,{sy:.68,sz:.86,sway:0}),ie(pn(4.6,e+4,.2),t,8.5,1.2,4,{sy:.7,sway:0,lit:.06}),ie(pn(3,e+7,.2),t,-8,.8,5,{sy:.7,sway:0,lit:-.05}),ie(et(5,e,.2,1),i.grass[0],-2,7.6,-1,{sy:.22,sway:0})]},reed:(i,e)=>[...Array.from({length:6},(t,n)=>{let s=n*2.4+e;return ie(ds(2,20+8*je(n,e),5*je(e,n)+1,s,.5),i.grass[(e+n)%3],Math.cos(s)*3.4,0,Math.sin(s)*3.4)}),...[0,1].flatMap(t=>[ie(ft(.45,.55,23+t*4,4),i.grass[(e+1)%3],t*4-2,11.5+t*2,t*2-1),ie(et(1.5,t,0,1),"#6a4c34",t*4-2,24+t*4,t*2-1,{sy:2})])],lily:(i,e)=>[...[[6,0,0],[4.2,7.5,3],[3.4,-5,6]].map(([t,n,s],r)=>ie(new _i(t,t*.9,.7,12,1,!1,.35+r,5.8),i.grass[(e+r)%3],n,.6,s,{sway:0,lit:.05})),...Jo(6,1.9,i.flower[e],1,1.9,.5,2.4),...Jo(4,.9,i.flower[e],1,2.8,.5,1.9),ie(et(.9,1,0,1),"#f0e070",1,3.2,.5)],house:null},Nc="#a67c4e",Uc="#c69c66",mf="#7c5836",ki={stone:(i,e)=>[ie(pn(7.5,e+2,.16,2),["#7c7886","#8f8b7e","#625e6e"][e],0,11,0,{sy:2.1+e*.3,sz:.62,rz:(e-1)*.09,sway:0}),ie(et(4.6,e,.2,1),i.grass[0],2,1,4,{sy:.4,sway:0}),ie(pn(3.2,e+5,.2),"#6e6a78",8,1,2,{sy:.7,sway:0})],flowerbed:(i,e)=>[0,1,2,3,4,5,6].flatMap(t=>{let n=t*2.4,s=2.6*Math.sqrt(t)+1,r=Math.cos(n)*s*1.5,a=Math.sin(n)*s*1.3,o=5+3*je(t,e);return[ie(ft(.35,.45,o,3),i.grass[0],r,o/2,a),...Jo(5,1.6,i.flower[(e+t)%3],r,o,a,2),ie(et(.9,t,0,1),"#f0e070",r,o+.3,a,{sy:.7})]}).concat(ps(i,e,8,10,7,1.6)),stump:(i,e)=>[ie(Wt(7.6,6.2,9,{seed:e,flare:.45,seg:12}),i.trunk,0,0,0,{sway:0}),ie(ft(6.1,6.1,.5,14),"#d09a50",0,9.1,0,{sway:0}),ie(ft(3.9,3.9,.5,12),"#b8803c",0,9.3,0,{sway:0}),ie(ft(1.6,1.6,.5,9),"#d8a860",0,9.5,0,{sway:0}),...e?[ie(zi(3,1.6,e),"#e0a050",7,4,2,{sway:0})]:[]],log:(i,e)=>[ie(ft(4.6,5,34,12),i.trunk,0,4.2,0,{rz:Math.PI/2,sway:0}),ie(ft(4,4,.6,12),"#d09a50",17.2,4.2,0,{rz:Math.PI/2,sway:0}),ie(ft(4.3,4.3,.6,12),"#d09a50",-17.2,4.2,0,{rz:Math.PI/2,sway:0}),Gn(1.6,.9,7,i.trunk,4,7,0,-.5,.4,{sway:0}),ie(et(5,e,.2,1),i.grass[0],-6,8,0,{sy:.25,sx:1.4,sway:0})],fernbed:(i,e)=>[-8,0,8].flatMap((t,n)=>Array.from({length:6},(s,r)=>{let a=r/6*6.283+n;return ie(ds(3.6,8,9,a),i.grass[(e+r)%3],t,0,n*5-5)})),mound:(i,e)=>[ie(zi(27,10,e,.08),i.gnd,0,0,0,{sway:0,round:1}),ie(pn(4.4,e,.2),"#7c7886",4,13,0,{sy:1.7,sway:0}),...ps(i,e,8,20,9,1.8)],web:(i,e)=>[ie(Wt(1.5,.9,25,{bend:3,seed:e}),"#4a3524",-13,0,0,{sway:0}),ie(Wt(1.5,.9,25,{bend:3,seed:e+2}),"#4a3524",13,0,0,{sway:0}),...[0,1,2,3].map(t=>ie(ft(.3,.3,27,4),"#e8e4d0",0,15,0,{rz:Math.PI/2+t*Math.PI/4,sway:.2})),...[4,7.5,11].map(t=>ie(new ts(t,.28,4,10),"#e8e4d0",0,15,0,{sway:.2}))],bones:(i,e)=>[ie(et(3.6,e,.08,2),"#ece6d4",0,3,0,{sway:0}),ie(et(.9,1,0,1),"#2a2430",1.3,3.2,3,{sway:0}),ie(et(.9,1,0,1),"#2a2430",-1.3,3.2,3,{sway:0}),...[[6,2,.5+e,9],[-5,-2,-.4,7]].flatMap(([t,n,s,r])=>[ie(ft(.7,.7,r,6),"#d4cebc",t,1,n,{rz:Math.PI/2,ry:s,sway:0}),ie(et(1.2,1,0,1),"#d4cebc",t+Math.cos(s)*r/2,1,n-Math.sin(s)*r/2,{sway:0}),ie(et(1.2,1,0,1),"#d4cebc",t-Math.cos(s)*r/2,1,n+Math.sin(s)*r/2,{sway:0})])],glowshroom:(i,e)=>[[0,0,7.5,6],[6,3,4,3.6],[-5,4,5.5,4]].flatMap(([t,n,s,r],a)=>[ie(Wt(1.7*r/6+.4,1.1*r/6+.3,s,{bend:.8,seed:a+e,flare:.3}),"#e8e4d0",t,0,n,{sway:0}),ie(zi(r,r*.75,a+e),a===1?i.flower[e]:i.glow,t,s,n,{glow:!0,sway:0})]),column:(i,e)=>{let t=e===2?40:e===1?28:18,n=[ie(ft(8,8.6,4,14),"#b8b09c",0,2,0,{sway:0})];for(let s=0;s<Math.round(t/9);s++)n.push(ie(ft(5.9,6.1,8.4,12),s%2?"#b0a48a":"#a69a80",Math.sin(s*5+e)*.5,8+s*8.8,Math.cos(s*3+e)*.5,{ry:s*.4,sway:0}));return n.push(e===2?ie(ft(8.4,6.4,4,14),"#c8c0ac",0,t+6,0,{sway:0}):ie(pn(5.8,e,.22),"#b0a48a",0,t+3,0,{sy:.5,sway:0}),ie(ft(5,5.4,8,12),"#a69a80",13,4,7,{rz:Math.PI/2,ry:.7,sway:0}),ie(et(4.6,e,.2,1),i.shrub[e],-5,2,5,{sy:.6,sway:.1})),n},rubble:(i,e)=>[0,1,2,3,4].map(t=>ie(pn(5-t*.7,t+e*5,.24),["#928e80","#b0a48a","#7a7684"][(e+t)%3],Math.cos(t*2.4)*t*3.2,1,Math.sin(t*2.4)*t*2.6,{sy:.75,ry:t+e,sway:0})),ivy:(i,e)=>[[8,0,0],[6,7,3],[5,-6,4]].flatMap(([t,n,s],r)=>[ie(et(t,e+r,.18),i.shrub[(e+r)%3],n,2,s,{sy:.42,sway:.2,round:1}),...$s(7,t,n,2,s,i.shrub,r+e,{flat:.45,size:1.8,sway:.2})]),leafpile:(i,e)=>[ie(et(10,e,.14),i.canopy[e],0,.6,0,{sy:.32,sway:0,round:1}),ie(et(6,e+2,.14),i.canopy[(e+1)%3],8,.5,3,{sy:.34,sway:0}),...$s(16,10,0,.6,0,i.canopy,e,{flat:.34,size:1.8,sway:0})],gear:(i,e)=>[ie(new ts(7,1.9,6,16),"#b0743a",0,8.6,0,{sway:0}),...Array.from({length:8},(t,n)=>{let s=n/8*6.283;return ie(ft(1.3,1.6,3.4,5),"#a8682a",Math.cos(s)*9.4,8.6+Math.sin(s)*9.4,0,{rz:s-Math.PI/2,sway:0})}),ie(ft(2.6,2.6,3.6,10),"#7a5a38",0,8.6,0,{rx:Math.PI/2,sway:0}),...[0,1].map(t=>ie(ft(.8,.8,13,6),"#9a6632",0,8.6,0,{rz:t*Math.PI/2,sway:0})),ie(pn(5,e,.2),"#6a5848",4,1,5,{sy:.5,sway:0})],crystal:(i,e)=>[0,1,2,3,4].map(t=>{let n=t*2.5+e,s=[5,3.8,3.2,2.6,2][t];return ie(ft(0,s*.62,s*1.5,6),[i.glow,"#a8dce4",i.flower[e]][t%3],Math.cos(n)*t*2,s*3.1,Math.sin(n)*t*2,{rz:-Math.cos(n)*.09*t,rx:Math.sin(n)*.09*t,glow:!0,sway:0})}).concat([0,1,2,3,4].map(t=>{let n=t*2.5+e,s=[5,3.8,3.2,2.6,2][t];return ie(ft(s*.62,s*.5,s*2.4,6),[i.glow,"#a8dce4",i.flower[e]][t%3],Math.cos(n)*t*2,s*1.2,Math.sin(n)*t*2,{rz:-Math.cos(n)*.09*t,rx:Math.sin(n)*.09*t,glow:!0,sway:0,lit:-.14})}),[ie(pn(6.4,e,.22),"#3b3350",0,.6,0,{sy:.4,sway:0})]),burrow:(i,e)=>[ie(zi(21,11,e,.1),i.gnd,0,0,0,{sway:0,round:1}),ie(et(8,e,.06),"#0d0b14",0,3,15.5,{sz:.5,sy:.85,sway:0}),...[0,1,2,3,4].map(t=>ie(pn(3,t+e,.2),"#55505e",Math.cos(t*.8-.1)*11,1+Math.sin(t*.8-.1)*7,17,{sway:0})),...ps(i,e,6,14,8,1.8)],voidpool:(i,e)=>[ie(ft(16,17,.8,20),"#2a2438",0,.5,0,{sway:0}),ie(ft(13.5,13.5,.9,20),i.glow,0,.8,0,{glow:!0,sway:0}),ie(ft(8,8,.9,16),"#e0b8ff",1,1,1,{glow:!0,sway:0}),...Array.from({length:9},(t,n)=>{let s=n/9*6.283;return ie(pn(2.6+1.5*je(n,e),n,.25),"#3a2f5a",Math.cos(s)*16.4,1,Math.sin(s)*16.4,{sway:0})})],thornbush:(i,e)=>[ie(et(8,e,.18),i.shrub[e],0,6,0,{sway:.3,round:1}),ie(et(5.6,e+2,.18),i.shrub[(e+1)%3],7,4,3,{sway:.3}),...Array.from({length:12},(t,n)=>{let s=n*2.4;return ie(df(.95,8+3*je(n,e),5),i.canopy[(e+n)%3],Math.cos(s)*7,5+n%4*2.2,Math.sin(s)*7,{rz:-Math.cos(s)*1.15,rx:Math.sin(s)*1.15,sway:.3})})],lava:(i,e)=>[ie(et(11,e,.16),"#2a1c20",0,0,0,{sy:.1,sz:.8,sway:0}),...[0,1,2,3,4].map(t=>ie(et(5.2-t*.7,t+e,.22,1),t%2?"#f0a040":i.glow,Math.cos(t*2.1+e)*t*3,1,Math.sin(t*2.1+e)*t*2.2,{sy:.12,sx:1.7,ry:t*.9+e,glow:!0,sway:0}))],spike:(i,e)=>[[4,21,0,0],[2.7,13,6,2],[2.2,10,-5,3]].map(([t,n,s,r],a)=>{let o=new Ji(t,n,7,3);return ie(o,i.canopy[(e+a)%3],s,n/2,r,{sway:0,rz:(e-1)*.12-s*.02})}).concat([ie(pn(5.5,e,.25),i.canopy[(e+1)%3],0,.4,1,{sy:.4,sway:0})]),rail:(i,e)=>[...[-20,20].flatMap(t=>[ie(ft(2.3,2.7,16,9),Nc,t,8,0,{sway:0}),ie(et(2.9,1,0,1),Uc,t,16.4,0,{sy:.75,sway:0})]),ie(ft(1.5,1.5,40,7),Uc,0,13,0,{rz:Math.PI/2,sway:0}),ie(ft(1.2,1.2,40,7),Nc,0,7.4,0,{rz:Math.PI/2,sway:0}),ie(ft(.9,.9,12,6),mf,e*8-8,10,0,{rz:.5,sway:0})],shore:(i,e)=>{let t=i.tree==="spire",n=t?["#3b3350","#4a3a48","#2a2438"]:["#8d8a84","#a29d90","#77747c"];return Array.from({length:6},(r,a)=>{let o=3.9+1.7*je(a,e+2);return ie(pn(o,a+e*6,.15,1),n[(a+e)%3],-17+a*6.9+je(e,a),2.2,je(a+3,e)*2.4-1.2,{sy:.95,sx:1.05,ry:a,sway:0,lit:.08*(je(a,e)-.5)})}).concat(t?[ie(et(2,e,.2,1),i.glow,4,1.2,4.4,{sy:.5,sx:3,glow:!0,sway:0})]:[ie(et(3.4,e,.2,1),i.grass[e],-6+e*7,1.6,-4,{sy:.6,sway:.2}),...ps(i,e,4,4,8,1.7,10-e*9,-5)])}};ki.bush=(i,e)=>[[13,0,4,0],[9,-11,2,5],[9.5,10,2,-6],[7.5,6,2,11]].flatMap(([t,n,s,r],a)=>[ie(et(t,e*7+a,.17),i.canopy[(e+a)%3],n,s,r,{sy:.6,sway:.14,round:1}),...$s(a?7:12,t,n,s,r,i.canopy,e*3+a,{flat:.62,size:2.6,sway:.2})]);ki.crag=(i,e)=>{let t=i.crag||["#8a8678","#5c584e"];return[[12,0,5,0,1.15],[8.5,-11,3,6,.9],[9,10,2,-7,1],[5.5,6,2,12,.8],[4.5,-6,2,-12,.9]].slice(e===1?1:0).map(([n,s,r,a,o],l)=>ie(pn(n*(.86+.24*je(l,e)),e*9+l,.26),new Ce(t[0]).lerp(new Ce(t[1]),(l*.37+e*.2)%1),s,r,a,{sy:o,ry:je(e,l)*3,rz:(je(l+4,e)-.5)*.5,sway:0}))};ki.cobble=(i,e)=>{let t=[],n=new Ce(i.gnd).lerp(new Ce("#9a958a"),.62);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=je(r+e*5,s),o=je(s+3,r+e),l=-15+r*10+(s%2?1.6:-1.6)+(a-.5)*1.4,c=-15+s*10+(o-.5)*1.4;t.push(ie(et(5.1+a*.7,r*4+s+e*16,.07,1),n,l,.1,c,{sy:.24,sx:.96+.1*o,sway:0,lit:(a-.5)*.2}))}return t.concat(e===1?[]:ps(i,e,4,1.5,3.4,1.2,e?5:-5,e?-5:5))};ki.deck=(i,e)=>[-13,13].map(t=>ie(ft(2,2,40,7),mf,0,.4,t,{rz:Math.PI/2,sway:0})).concat([0,1,2,3,4].map(t=>{let n=new _i(3.7,3.7,40.6+je(t,e)*1.6,8,1);return n.scale(1,1,.36),ie(n,[Nc,Uc,"#b48a58","#9a7044"][(t+e*2)%4],-16+t*8,2.5+je(e,t)*.5,0,{rx:Math.PI/2,ry:0,sway:0})}));var Fc=["tree","shrub","thicket","grass","fern","flower","mush","rock","reed","lily"],Bg=[...Object.keys(ki),"reed","lily"],zg=Object.keys(pf),Si=(i,e,t)=>{let n=i*374761393+e*668265263+t*2246822519|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},Oc=i=>{ni=i?1:0},kg=(i,e,t)=>e==="tree"?()=>pf[i.tree](i,t):e==="ruin"?()=>ki.column(i,t):ff[e]?()=>ff[e](i,t):ki[e]?()=>ki[e](i,t):null;function gf(i,e,t,{small:n=new Set(["grass","flower","lily"]),tint:s=.1}={}){let r=new Ze,a=new Map,o=[],l=new rt,c=new wt,u=new W,h=new W,d=new W(0,0,1),x=0,y=0;for(let m of e){let p=((m.v|0)%3+3)%3,M=m.t+"|"+p,b=a.get(M);if(!b){let v=kg(i,m.t,p);if(!v)continue;b={kind:m.t,v:p,build:v,list:[]},a.set(M,b)}b.list.push(m)}for(let m of a.values()){let p=m.list.length,M=m.build(),b=[[uf(M.filter(v=>!v.glow)),t.solid],[uf(M.filter(v=>v.glow)),t.glow]].filter(v=>v[0]);m.mat=new Float32Array(p*16),m.xy=new Float32Array(p*2),m.col=new Float32Array(p*3),y+=p,m.list.forEach((v,w)=>{let g=Si(v.x|0,v.y|0,7),f=v.sc||.85+Si(v.x|0,v.y|0,3)*.3,_=v.rot===void 0?1+(Si(v.x|0,v.y|0,5)-.5)*2*s:1+(Si(v.x|0,v.y|0,5)-.5)*s;c.setFromAxisAngle(d,v.rot===void 0?g*Math.PI*2:v.rot),u.set(f,f,f),h.set(v.x,v.y,v.z||0),l.compose(h,c,u),m.mat.set(l.elements,w*16),m.xy[w*2]=v.x,m.xy[w*2+1]=v.y,m.col[w*3]=_*(1+(g-.5)*s*.6),m.col[w*3+1]=_,m.col[w*3+2]=_*(1-(g-.5)*s*.6),m.kind==="tree"&&(i.tree==="shroom"||i.tree==="root"||i.tree==="spire")?o.push({x:v.x,y:v.y,z:30+(v.z||0),col:i.glow}):(m.kind==="glowshroom"||m.kind==="crystal"||m.kind==="voidpool"||m.kind==="lava")&&w%2===0&&o.push({x:v.x,y:v.y,z:12,col:i.glow})}),m.list=null,m.ims=b.map(([v,w])=>{let g=new Cn(v,w,p);return g.castShadow=w===t.solid&&!n.has(m.kind),g.receiveShadow=w===t.solid,g.frustumCulled=!1,g.count=0,g.setColorAt(0,Xr.set("#fff")),x+=p*v.attributes.position.count/3,r.add(g),g})}let S=0;return r.userData.update=m=>{S=0;for(let p of a.values()){let M=p.xy.length/2,[b]=p.ims,v=0,w=b.instanceMatrix.array,g=b.instanceColor.array;for(let f=0;f<M;f++)m(p.xy[f*2],p.xy[f*2+1])&&(w.set(p.mat.subarray(f*16,f*16+16),v*16),g.set(p.col.subarray(f*3,f*3+3),v*3),v++);for(let f of p.ims)f!==b&&(f.instanceMatrix.array.set(w.subarray(0,v*16)),f.instanceColor.array.set(g.subarray(0,v*3))),f.count=v,f.visible=v>0,f.instanceMatrix.needsUpdate=!0,f.instanceColor.needsUpdate=!0;S+=v}},r.userData.glows=o,r.userData.count=y,r.userData.tris=x,r.userData.info=()=>({items:y,drawn:S}),r.userData.dispose=()=>{for(let m of a.values())for(let p of m.ims)p.geometry.dispose(),p.dispose()},r}function xf(i,{deck:e=!0}={}){let{map:t,ground:n,MW:s,MH:r,T:a}=i,o=[];if(!n)return o;let l=(h,d)=>h>=0&&d>=0&&h<s&&d<r&&!t[d*s+h],c=(h,d)=>l(h,d)&&n[d*s+h]===3,u=i.deckEW;for(let h=0;h<r;h++)for(let d=0;d<s;d++){if(!l(d,h)||n[h*s+d]===3)continue;let x=n[h*s+d]===4,y=(d+.5)*a,S=(h+.5)*a,m=Math.floor(Si(d,h,31)*3);x&&e&&o.push({t:"deck",x:y,y:S,v:m,sc:a/40,rot:!u||u[h*s+d]?0:Math.PI/2});for(let[p,M,b]of[[0,1,0],[-1,0,Math.PI/2],[0,-1,Math.PI],[1,0,-Math.PI/2]])if(c(d+p,h+M)){let v=x?a/2-1.5:a/2-2.5;o.push({t:x?"rail":"shore",x:y+p*v,y:S+M*v,v:(m+p+2*M+3)%3,sc:a/40,rot:b,dx:p,dy:M})}}return o}function Bc(i,e,t=[]){let n=[],{map:s,ground:r,MW:a,MH:o,T:l}=e,c=a*o,u=d=>r&&r[d]===3,h=(d,x)=>t.every(y=>Math.hypot(y.x-d,y.y-x)>y.r);return i.extras.forEach(([d,x],y)=>{let S=d==="reed"||d==="lily",m=0;for(let p=0;p<x*30&&m<x;p++){let M=Math.floor(Si(p,y,a)*c),b=M%a,v=M/a|0;if(s[M])continue;if(S){if(d==="lily"?!u(M):!(u(M)||[M-1,M+1,M-a,M+a].some(f=>f>=0&&f<c&&u(f))))continue}else if(u(M)||r&&(r[M]===2||r[M]===4||r[M]>=5))continue;let w=(b+.2+Si(b,v,y+11)*.6)*l,g=(v+.2+Si(b,v,y+13)*.6)*l;h(w,g)&&(n.push({t:d,x:w,y:g,v:Math.floor(Si(b,v,y)*3)}),m++)}}),n}var Xt=(i,e)=>{let t=Math.imul(i|0,374761393)+Math.imul(e|0,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},qr=new Float32Array(65536);for(let i=0;i<65536;i++)qr[i]=Xt(i&255,(i>>8)+911);function ii(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let a=t&255,o=t+1&255,l=(n&255)<<8,c=(n+1&255)<<8,u=qr[l+a],h=qr[c+a];return(u+(qr[l+o]-u)*s)*(1-r)+(h+(qr[c+o]-h)*s)*r}function _f(i,e,t){let n=i/t,s=e/t,r=Math.floor(n),a=Math.floor(s),o=9;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){let u=r+c,h=a+l,d=u+.15+.7*Xt(u,h)-n,x=h+.15+.7*Xt(u+77,h-31)-s,y=d*d+x*x;y<o&&(o=y)}return Math.sqrt(Math.max(0,1-o*.95))}var rn=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},Ot=i=>{let e=new Ce(i);return[e.r,e.g,e.b]},St=(i,e,t)=>[i[0]+(e[0]-i[0])*t,i[1]+(e[1]-i[1])*t,i[2]+(e[2]-i[2])*t],el={oak:{h:25,lump:24,up:11,rough:2,side:["#6b5238","#8a6a46"],leaf:1,dot:[["shrub",.22],["flower",.12]]},pine:{h:26,lump:20,up:12,rough:3,side:["#4c4a3e","#6a6854"],leaf:1,dot:[["shrub",.2],["fern",.2]]},willow:{h:23,lump:26,up:8,rough:2,side:["#3e3022","#5a4630"],leaf:1,dot:[["reed",.2],["shrub",.14]]},dead:{h:23,lump:30,up:7,rough:7,side:["#4a4654","#6e6a78"],top:["#7a7686","#5c5868"],moss:.25,dot:[["bones",.04],["rock",.14]]},shroom:{h:20,lump:28,up:8,rough:3,side:["#4a3a2a","#6a563c"],top:["#7a7038","#5f6a34"],moss:.5,dot:[["glowshroom",.2],["mush",.16]]},cypress:{h:21,lump:34,up:5,rough:8,side:["#7a7466","#a49c88"],top:["#aaa290","#8a8474"],moss:.45,dot:[["rubble",.16],["ivy",.2]]},maple:{h:25,lump:23,up:11,rough:3,side:["#5c3c26","#8a5a34"],leaf:1,dot:[["leafpile",.16],["shrub",.16]]},root:{h:24,lump:26,up:8,rough:6,side:["#221d30","#3b3350"],top:["#37304a","#274648"],moss:.3,dot:[["crystal",.1],["fern",.12]]},thorn:{h:22,lump:24,up:8,rough:8,side:["#241e34","#3a2f5a"],top:["#45386a","#2e264a"],moss:.2,dot:[["thornbush",.2]]},spire:{h:24,lump:22,up:9,rough:10,side:["#15111e","#2a2438"],top:["#2e273e","#1a1626"],moss:0,dot:[["spike",.16],["lava",.07]]}};function Gg(i,e,t=1){let{map:n,MW:s,MH:r,T:a}=i,o=el[e.tree]||el.oak,l=(h,d)=>h<0||d<0||h>=s||d>=r||n[d*s+h]?1:0,c=(h,d)=>{let x=h/a-.5,y=d/a-.5,S=Math.floor(x),m=Math.floor(y),p=x-S,M=y-m;return(l(S,m)*(1-p)+l(S+1,m)*p)*(1-M)+(l(S,m+1)*(1-p)+l(S+1,m+1)*p)*M};return{mass:c,height:(h,d,x=c(h,d))=>{if(x<.3)return-3;let y=ii(h*.06,d*.06),S=x+(y-.5)*.1,m=rn(.36,.56,S),p=rn(.44,.72,S);return-3+t*((o.h+3)*m+p*o.up*_f(h,d,o.lump)+(ii(h*.11+40,d*.11)-.5)*o.rough*m+(x>.9?ii(h*.02,d*.02)*5:0))},L:o,k3:t}}var Vg=16;function Hg(i,e,t,n){let{map:s,ground:r,MW:a,MH:o,T:l}=i,c=t?10:Vg,u=a*c,h=o*c,d=document.createElement("canvas");d.width=u,d.height=h;let x=d.getContext("2d"),y=x.createImageData(u,h),S=y.data,m=new Uint8Array(a*o);for(let U=0;U<m.length;U++)m[U]=i.bld&&i.bld[U]?7:s[U]?0:r?r[U]===4?3:r[U]:0;let p=i.chunks.map(U=>({c:U,w:U.canvas.width,h:U.canvas.height,d:U.canvas.getContext("2d").getImageData(0,0,U.canvas.width,U.canvas.height).data,s:U.canvas.width/((U.tx1-U.tx0)*l)})),M=(U,Q)=>{let J=U/l,ue=Q/l;for(let z of p)if(J>=z.c.tx0&&J<z.c.tx1&&ue>=z.c.ty0&&ue<z.c.ty1){let N=(Math.min(z.h-1,Math.floor((Q-z.c.ty0*l)*z.s))*z.w+Math.min(z.w-1,Math.floor((U-z.c.tx0*l)*z.s)))*4;return[z.d[N]/255,z.d[N+1]/255,z.d[N+2]/255]}return[.4,.45,.35]},b={};for(let U=0,Q=0;U<m.length;U+=7){if(s[U])continue;let J=m[U],ue=b[J]||(b[J]=[0,0,0,0]);if(!(ue[3]>900))for(let z=0;z<3;z++){let N=M((U%a+.2+.6*Xt(U,z))*l,((U/a|0)+.2+.6*Xt(z,U))*l);ue[0]+=N[0],ue[1]+=N[1],ue[2]+=N[2],ue[3]++}}let v=(U,Q)=>{let J=b[U];return J&&J[3]?[J[0]/J[3],J[1]/J[3],J[2]/J[3]]:Q},w=v(0,Ot(e.gnd)),g=v(1,St(Ot(e.gnd),Ot("#8a6a46"),.5)),f=v(2,Ot("#a89a7c")),_=St(w,Ot(e.grass[1]),.34),A=St(w,Ot(e.grass[2]),.24),E=St(w,Ot(e.grass[0]),.4).map(U=>U*.84),C=e.tree==="spire",P=C?Ot("#241a22"):St(Ot(e.gnd),Ot("#4e3c28"),.6),k=C?Ot("#3a2a30"):St(g,Ot("#c8b48a"),.45),I=g.map(U=>U*.8),F=St(g,Ot("#d8c8a0"),.28),L=Ot(e.water.deep).map(U=>U*.7),O=f.map(U=>U*.66),X=new Float32Array(8);for(let U=0;U<h;U++){let Q=(U+.5)/c-.5,J=Math.floor(Q),ue=Q-J,z=Math.max(0,J),N=Math.min(o-1,J+1),V=(U+.5)/c*l;for(let q=0;q<u;q++){let K=(q+.5)/c-.5,j=Math.floor(K),ce=K-j,he=Math.max(0,j),le=Math.min(a-1,j+1),ae=(q+.5)/c*l,Ee=z*a+he,me=z*a+le,Be=N*a+he,qe=N*a+le,ze=m[Ee],Je=m[me],Qt=m[Be],At=m[qe],Tt=ze,jt=1,Lt=ze===3?1:0,H=ii(ae*.045,V*.045),Yt=ii(ae*.13+31,V*.13+9);if(ze!==Je||ze!==Qt||ze!==At){X.fill(0),X[ze]+=(1-ce)*(1-ue),X[Je]+=ce*(1-ue),X[Qt]+=(1-ce)*ue,X[At]+=ce*ue,Lt=X[3];let Le=-9,Ue=-9;for(let D=0;D<8;D++){if(!X[D])continue;let T=X[D]+(D===3?0:(ii(ae*.07+D*37,V*.07)-.5)*.3);T>Le?(Ue=Le,Le=T,Tt=D):T>Ue&&(Ue=T)}jt=Le-Ue}let Ge;if(Tt===0){let Le=ii(ae*.011+5,V*.011);Ge=St(w,_,rn(.35,.8,H)),Ge=St(Ge,E,rn(.52,.85,Le)*.6),Ge=St(Ge,A,rn(.62,.9,Yt)*.7);let Ue=.95+.1*Yt;Ge=[Ge[0]*Ue,Ge[1]*Ue,Ge[2]*Ue]}else Tt===1?(Ge=St(g,I,rn(.4,.85,H)*.7),Ge=St(Ge,F,rn(.55,.9,Yt)*.7),jt<.3&&(Ge=St(Ge,I,(1-jt/.3)*.45))):Tt===3?Ge=Lt<.62?St(P,L,rn(.5,.62,Lt)):L:Tt===2?Ge=St(O,w,rn(.6,.85,H)*.35):Ge=M(ae,V);if(Tt!==3&&Lt>.1){let Le=rn(.14,.46,Lt+(Yt-.5)*.12);Ge=St(Ge,Lt>.34?P:k,Le*.85)}let xt=s[Ee]*(1-ce)*(1-ue)+s[me]*ce*(1-ue)+s[Be]*(1-ce)*ue+s[qe]*ce*ue,ve=1-.36*rn(.04,.45,xt),vt=(U*u+q)*4;S[vt]=Ge[0]*ve*255,S[vt+1]=Ge[1]*ve*255,S[vt+2]=Ge[2]*ve*255,S[vt+3]=Tt===0?255:196}}return x.putImageData(y,0,0),d}var Wg=640;function Xg(i,e,t,n,s){let{MW:r,MH:a,T:o}=i,{mass:l,height:c,L:u}=n,h=t?o/3:o/5,d=Math.round(r*o/h),x=Math.round(a*o/h),y=new Float32Array((d+1)*(x+1)),S=new Float32Array((d+1)*(x+1)),m=new Ze,p=0;for(let f=0;f<=x;f++)for(let _=0;_<=d;_++){let A=_*h,E=f*h,C=l(A,E),P=f*(d+1)+_;S[P]=C,y[P]=c(A,E,C)}let M=u.side.map(Ot),b=e.canopy.map(Ot),v=(u.top||u.side).map(Ot),w=St(Ot(e.grass[0]),Ot(e.shrub[0]),.5),g=Wg/h|0;for(let f=0;f<x;f+=g)for(let _=0;_<d;_+=g){let A=[],E=[],C=[],P=[],k=new Map,I=(O,X)=>{let U=X*(d+1)+O,Q=k.get(U);if(Q!==void 0)return Q;Q=A.length/3,k.set(U,Q);let J=O*h,ue=X*h,z=y[U],N=(y[Math.min(d,O+1)+X*(d+1)]-y[Math.max(0,O-1)+X*(d+1)])/(2*h),V=(y[O+Math.min(x,X+1)*(d+1)]-y[O+Math.max(0,X-1)*(d+1)])/(2*h),q=Math.hypot(N,V,1);A.push(J,ue,z),E.push(-N/q,-V/q,1/q);let K=Math.max(0,Math.min(1,z/n.k3/(u.h+u.up*.5))),j=1-1/q,ce=ii(J*.05+9,ue*.05),he=ii(J*.17,ue*.17+60),le=_f(J,ue,u.lump),ae,Ee=.5+.5*Math.sin(z/n.k3*.75+ce*5),me=St(M[0],M[1],Math.min(1,K*.75+Ee*.3));if(u.leaf){let qe=St(b[Xt(Math.floor(J/u.lump),Math.floor(ue/u.lump))*3|0],b[0],.45);ae=St(me,qe.map(ze=>ze*(.66+.42*le+.16*(he-.5))),rn(.34,.62,K+(he-.5)*.3))}else{let qe=St(v[0],v[1],rn(.3,.7,ce)).map(ze=>ze*(.76+.3*le+.2*(he-.5)));ae=St(me,qe,rn(.5,.85,K-j*.25+.12)),u.moss&&(ae=St(ae,w,u.moss*rn(.45,.8,he*.5+ce*.5+.1-j*.3)*(K>.3?1:.4)))}let Be=.7+.3*rn(0,.35,K);return C.push(ae[0]*Be,ae[1]*Be,ae[2]*Be),Q};for(let O=f;O<Math.min(x,f+g);O++)for(let X=_;X<Math.min(d,_+g);X++){let U=O*(d+1)+X;if(S[U]<.3&&S[U+1]<.3&&S[U+d+1]<.3&&S[U+d+2]<.3)continue;let Q=I(X,O),J=I(X+1,O),ue=I(X+1,O+1),z=I(X,O+1);P.push(Q,ue,J,Q,z,ue),p++}if(!P.length)continue;let F=new ht;F.setAttribute("position",new Oe(A,3)),F.setAttribute("normal",new Oe(E,3)),F.setAttribute("color",new Oe(C,3)),F.setIndex(new Qi(P,1)),F.computeBoundingSphere(),F.boundingSphere.radius+=60;let L=new st(F,s);L.castShadow=!0,L.receiveShadow=!0,m.add(L)}return m.userData.quads=p,m.userData.dispose=()=>m.children.forEach(f=>f.geometry.dispose()),m}function qg(i){let{map:e,ground:t,isle:n,MW:s,MH:r,T:a}=i;if(!n)return null;let o=document.createElement("canvas");o.width=s,o.height=r;let l=o.getContext("2d"),c=l.createImageData(s,r);for(let y=0;y<s*r;y++){let S=!n[y]&&t[y]!==2&&t[y]!==4&&t[y]!==3;c.data[y*4]=78,c.data[y*4+1]=142,c.data[y*4+2]=172,c.data[y*4+3]=S||e[y]?255:0}l.putImageData(c,0,0);let u=new Rn(o);u.magFilter=u.minFilter=It,u.generateMipmaps=!1,u.colorSpace=Ht;let h=new Pt({map:u,transparent:!0,opacity:0,depthWrite:!1}),d=new yn(s*a,r*a).scale(1,-1,1),x=new st(d,h);return x.position.set(s*a/2,r*a/2,1.4),x.visible=!1,x.receiveShadow=!0,x.userData.set=y=>{x.visible=y>.02,h.opacity=.62*y,x.position.z=.8+1.2*y},x.userData.dispose=()=>{u.dispose(),h.dispose(),d.dispose()},x}function Yg(i,e,t,n){let{map:s,MW:r,MH:a,T:o}=i,l=i.ground||[],c=[],u=(m,p)=>m>=0&&p>=0&&m<r&&p<a&&!s[p*r+m],h=(m,p)=>u(m,p)?l[p*r+m]||0:-1,d=i.avoid||[],x=(m,p)=>d.every(M=>Math.hypot(M.x-m,M.y-p)>M.r*.8),y=(m,p)=>{let M=n.height(m,p);return M>1?M-1.5:0},S=(m,p,M,b,v)=>c.push(Object.assign({t:m,x:p,y:M,v:b,z:y(p,M)},v));for(let m of i.props)m.t!=="lamp"&&S(m.t,m.x,m.y,m.v);for(let m of Bc(e,i,d))S(m.t,m.x,m.y,m.v);for(let m of xf(i))c.push(m);for(let m=0;m<a;m++)for(let p=0;p<r;p++){let M=Xt(p*7,m*13),b=Xt(m*5+3,p*11),v=p*o,w=m*o,g=b*3|0;if(s[m*r+p]){if(n.L.leaf&&M<(t?.12:.86)&&S("bush",v+o*(.3+.4*b),w+o*(.3+.4*Xt(p,m+9)),g,{sc:.8+.45*b}),!n.L.leaf&&M<(t?.1:.5)&&S("crag",v+o*(.3+.4*b),w+o*(.3+.4*Xt(p,m+9)),g,{sc:.7+.6*Xt(p+5,m)}),t&&M>.5||!(u(p+1,m)||u(p-1,m)||u(p,m+1)||u(p,m-1)))continue;let _=M;for(let[A,E]of n.L.dot){if(_<E){S(A,v+o*(.3+.4*b),w+o*(.3+.4*Xt(p,m)),g,{sc:.7+.4*b});break}_-=E}continue}let f=l[m*r+p]||0;if(f===0){if(t)continue;let _=1+(M*3|0);for(let A=0;A<_;A++){let E=Xt(p*31+A,m*17-A),C=Xt(m*29+A,p*19+A);ii((v+E*o)*.011+5,(w+C*o)*.011)<.34&&A||S("grass",v+E*o,w+C*o,(E*97|0)%3,{sc:.5+.45*C,z:0})}b>.965&&S("flower",v+o*.5,w+o*.4,g,{sc:.8,z:0}),M<.008&&x(v,w)&&S("log",v+o/2,w+o/2,g,{z:0})}else if(f===1){if(t)continue;M<.3&&S("rock",v+o*(.15+.7*b),w+o*(.15+.7*Xt(p+3,m)),g,{sc:.14+.16*b,z:0});for(let[_,A]of[[1,0],[-1,0],[0,1],[0,-1]])h(p+_,m+A)===0&&Xt(p*3+_,m*3+A)<.7&&S("grass",v+o*(.5+_*.47+(A?Xt(p,m+_)-.5:0)),w+o*(.5+A*.47+(_?Xt(m,p+A)-.5:0)),g,{sc:.55+.3*b,z:0})}else f===2&&S("cobble",v+o/2,w+o/2,g,{z:0,sc:o/40,rot:(M*4|0)*Math.PI/2})}return c}function yf(i,e,t=!1,n=!1){i.bld&&i.bld.some(g=>g)&&(i=Object.assign({},i,{map:i.map.map((g,f)=>g&&!i.bld[f]?1:0)}));let{MW:s,MH:r,T:a}=i,o=new Ze,l=Gg(i,e,n?.66:1);Oc(t);let c=new Rn(Hg(i,e,t,l));c.magFilter=It,c.minFilter=zn,c.anisotropy=4,c.colorSpace=Ht;let u=Wr(new Pt({map:c}),{ground:!0}),h=new yn(s*a,r*a).scale(1,-1,1),d=new st(h,u);d.position.set(s*a/2,r*a/2,0),d.receiveShadow=!0,o.add(d);let x=new Dt({color:new Ce((el[e.tree]||el.oak).side[0]).multiplyScalar(.34)}),y=new yn(s*a*3,r*a*3).scale(1,-1,1),S=new st(y,x);S.position.set(s*a/2,r*a/2,-4),o.add(S);let m=Wr(new Pt({vertexColors:!0}),{fade:!0,grain:!0}),p=Xg(i,e,t,l,m);o.add(p);let M=Wr(new Pt({vertexColors:!0}),{sway:!0,fade:!0}),b=Wr(new Dt({vertexColors:!0}),{sway:!0,fade:!0,lit:!1}),v=gf(Object.assign({},e,{crag:l.L.top||l.L.side}),Yg(i,e,t,l),{solid:M,glow:b},{small:new Set(["grass","flower","lily","cobble","deck"])});o.add(v),Oc(!1);let w=qg(i);return w&&o.add(w),o.userData.tide=g=>{w&&w.userData.set(g)},o.userData.pixel=!!n,o.userData.light=!!t,o.userData.blocks=v.userData.count+p.userData.quads,o.userData.glows=v.userData.glows,o.userData.info=v.userData.info,o.userData.update=v.userData.update,o.userData.dispose=()=>{p.userData.dispose(),v.userData.dispose(),w&&w.userData.dispose();for(let g of[h,u,c,y,x,m,M,b])g.dispose()},o}var Zg="varying vec2 vW;void main(){vW=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",Kg=`uniform vec3 deep,shallow,foam,hi;uniform float t,light,glow,px,wind,rain,snow;uniform vec2 size;uniform sampler2D field;varying vec2 vW;
${Dc}
void main(){
  vec2 w=px>0.?floor(vW/px)*px:vW;
  float n=wxn(w*.045)*.65+wxn(w*.13)*.35,f=texture2D(field,w/size).r,e=f+(n-.5)*.09-.5;
  if(e<0.)discard;
  float sp=1.+wind*1.3,d=smoothstep(.02,.4,e);
  // two layers of drifting noise make the light on the surface
  vec2 a=w*.034+vec2(t*.11,-t*.07)*sp,b=w*.05+vec2(-t*.08,t*.1)*sp;
  float m=wxn(a)+wxn(b+3.7),caus=1.-smoothstep(.0,.1+.04*wind,abs(m-1.)),swell=wxn(w*.018+t*.05*sp);
  vec3 c=mix(shallow*1.12,deep,d*.85+swell*.15);
  c=mix(c,hi,caus*(.16+.2*(1.-d))*(1.-rain*.5));
  c+=hi*step(.965,wxn(w*.21+vec2(t*.6*sp,t*.35)))*.28*(1.-rain*.6);
  // wind: long streaks running with it
  c=mix(c,hi,wind*.22*smoothstep(.72,.86,wxn(vec2(dot(w,vec2(.9,.4))*.02-t*.9,dot(w,vec2(-.4,.9))*.11))));
  // the shore: a foam edge that breathes, and two thin lines rolling in
  float lap=.035+.022*sin(t*1.5+n*9.)+wind*.012;
  c=mix(c,foam,(1.-smoothstep(lap*.6,lap,e))*.85);
  for(int k=0;k<2;k++){float q=fract(t*.13*sp+float(k)*.5+n*.25),r=.3*(1.-q);c=mix(c,foam,smoothstep(.016,.0,abs(e-r))*q*.5);}
  // rings where rain lands
  if(rain>.01){for(int k=0;k<2;k++){vec2 g=w/(17.+float(k)*9.)+float(k)*5.3,i=floor(g),q=fract(g)-.5-.4*(vec2(wxh(i),wxh(i+7.))-.5);float ph=fract(t*(1.1+.3*float(k))+wxh(i+3.)),rr=length(q);
    c+=foam*smoothstep(.05,.0,abs(rr-ph*.4))*(1.-ph)*rain*.5;}}
  // ice creeping in from the shore in snow
  c=mix(c,vec3(.8,.89,.95),snow*(1.-glow)*(1.-smoothstep(.05,.2+.1*n,e))*.7);
  gl_FragColor=vec4(c*mix(light,1.,glow),1.);
}`;function $g(i){let{map:e,ground:t,MW:n,MH:s}=i,r=new Uint8Array(n*s);for(let a=0;a<r.length;a++)r[a]=!e[a]&&t&&(t[a]===3||t[a]===4)?255:0;return r}function vf(i,e,t){let{map:n,ground:s,MW:r,MH:a,T:o}=i;if(!s)return null;let l=$g(i),c=[],u=.8,h=(M,b)=>M>=0&&b>=0&&M<r&&b<a&&l[b*r+M]>0;for(let M=0;M<a;M++)for(let b=0;b<r;b++){let v=!1;for(let A=-1;A<=1&&!v;A++)for(let E=-1;E<=1;E++)if(h(b+E,M+A)){v=!0;break}if(!v)continue;let w=b*o,g=w+o,f=M*o,_=f+o;c.push(w,f,u,g,_,u,g,f,u,w,f,u,w,_,u,g,_,u)}if(!c.length)return null;let d=new ht;d.setAttribute("position",new Oe(c,3));let x=new Kn(l,r,a,cs,Nt);x.minFilter=x.magFilter=It,x.wrapS=x.wrapT=En,x.unpackAlignment=1,x.needsUpdate=!0;let y=M=>new W(...new Ce(M).toArray()),S=e.tree==="spire",m=new Et({vertexShader:Zg,fragmentShader:Kg,uniforms:{deep:new gt(y(e.water.deep)),shallow:new gt(y(e.water.shallow)),foam:new gt(y(e.water.foam)),hi:new gt(y(e.water.hi)),t:new gt(0),light:new gt(1),glow:new gt(S?1:0),px:new gt(t||0),size:new gt(new He(r*o,a*o)),field:new gt(x),wind:dn.wind,rain:dn.rain,snow:dn.snow}}),p=new st(d,m);return p.frustumCulled=!1,p.receiveShadow=!1,p.renderOrder=0,p.userData.update=(M,b,v)=>{m.uniforms.t.value=M,m.uniforms.light.value=b,m.uniforms.px.value=v?0:t||0},p.userData.dispose=()=>{d.dispose(),m.dispose(),x.dispose()},p}var Qg=`attribute vec3 color;attribute float size,alpha;varying vec3 vC;varying float vA,vS;
void main(){vC=color;vA=alpha;vS=size;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=size;}`,jg=`varying vec3 vC;varying float vA,vS;
void main(){vec2 d=gl_PointCoord-.5;if(vA<.01||(vS>5.&&dot(d,d)>.25))discard;gl_FragColor=vec4(vC,vA);}`,Sf={butterflies:{n:26,cols:["#f0e070","#f08ab0","#e8e4d0","#6aa8c8"],size:[2,3],glow:!1,z:[8,40],move:"flutter"},pollen:{n:120,cols:["#fff6c0","#f0e070"],size:[1,2],glow:!0,z:[4,70],move:"drift",alpha:.55},fireflies:{n:70,cols:["#f0e070","#a8d060"],size:[2,3],glow:!0,z:[4,32],move:"blink",night:!0},dust:{n:90,cols:["#a89a7c","#c8c4b0"],size:[1,2],glow:!1,z:[2,50],move:"drift",alpha:.5},spores:{n:130,cols:["#90e040","#a8d060","#c080ff"],size:[1,3],glow:!0,z:[0,80],move:"rise",alpha:.7},leaves:{n:46,cols:["#2f7a3f","#4f8a3f","#5a9a48"],size:[2,3],glow:!1,z:[0,90],move:"fall"},autumn:{n:80,cols:["#c88a30","#a8682a","#e8463f","#f0a040"],size:[2,3],glow:!1,z:[0,90],move:"fall"},mist:{n:34,cols:["#a8dce4","#e8e4d0"],size:[14,22],glow:!1,z:[0,10],move:"drift",alpha:.13},ash:{n:150,cols:["#6a6574","#8a8678","#c080ff"],size:[1,2],glow:!1,z:[0,90],move:"fall",alpha:.75},embers:{n:150,cols:["#e8463f","#ff6a5f","#f0a040"],size:[1,3],glow:!0,z:[0,90],move:"rise"}},zc=900,bi=(i,e)=>i+Math.random()*(e-i);function Mf(i,e){let t=new ht;t.setAttribute("position",new Oe(new Float32Array(i*3),3)),t.setAttribute("color",new Oe(new Float32Array(i*3),3)),t.setAttribute("size",new Oe(new Float32Array(i),1)),t.setAttribute("alpha",new Oe(new Float32Array(i),1));let n=new Et({vertexShader:Qg,fragmentShader:jg,transparent:!0,depthWrite:!1,blending:Qn,blendEquation:fn,blendSrc:Bn,blendDst:e?In:vi,blendSrcAlpha:jn,blendDstAlpha:In}),s=new ji(t,n);return s.frustumCulled=!1,s.renderOrder=3,s}function bf(i){let e=Mf(zc+260,!1),t=Mf(zc+260,!0);i.add(e,t);let n=new Ce,s=null,r=[],a=[],o=(l,c,u,h,d,x,y,S)=>{let m=l.geometry.attributes;m.position.array.set([u,h,d],c*3),n.set(x),m.color.array.set([n.r,n.g,n.b],c*3),m.size.array[c]=y,m.alpha.array[c]=S};return{setWeather(l){s=Sf[l]||null,r=[]},burst(l,c,u,h,{n:d=14,power:x=1,dir:y,up:S=60,life:m=.45,size:p=2,glow:M=!0,grav:b=220}={}){for(let v=0;v<d*x&&a.length<zc;v++){let w=y===void 0?bi(0,Math.PI*2):y+bi(-.9,.9),g=bi(40,150)*x;a.push({x:l,y:c,z:u,vx:Math.cos(w)*g,vy:Math.sin(w)*g*.7,vz:bi(S*.4,S)*x,t:m*bi(.6,1.2),m,c:Array.isArray(h)?h[v%h.length]:h,s:Math.round(bi(p*.6,p+.5)),g:M,grav:b})}},update(l,c){let u=c.vw,h=c.vh,d=c.cx,x=c.cy,y=c.time,S=c.night||0,m=c.reduced,p=0,M=0;if(s){let b=s,v=Math.min(260,Math.round(b.n*(m?.35:1)*Math.min(1.6,u*h/(820*470))));for(;r.length<v;)r.push({ox:Math.random(),oy:Math.random(),z:bi(b.z[0],b.z[1]),ph:Math.random()*6.28,s:Math.round(bi(b.size[0],b.size[1])),c:b.cols[Math.random()*b.cols.length|0],sp:bi(.6,1.4)});for(let w=0;w<v;w++){let g=r[w],f=m?.25:1,_=0,A=0,E=0,C=b.alpha||1;b.move==="flutter"?(_=Math.sin(y*.7*g.sp+g.ph)*60,A=Math.cos(y*.5*g.sp+g.ph)*40,E=Math.sin(y*6+g.ph)*4):b.move==="drift"?(g.ox+=l*.006*g.sp*f,A=Math.sin(y*.3+g.ph)*12,E=Math.sin(y*.8+g.ph)*3):b.move==="blink"?(_=Math.sin(y*.4+g.ph)*30,A=Math.cos(y*.33+g.ph)*24,C=Math.max(0,Math.sin(y*2*g.sp+g.ph))*(b.night?.25+S:1)):b.move==="rise"?(g.z+=l*14*g.sp*f,g.z>b.z[1]&&(g.z=b.z[0],g.ox=Math.random(),g.oy=Math.random()),_=Math.sin(y+g.ph)*6,C*=Math.min(1,(b.z[1]-g.z)/20)):b.move==="fall"&&(g.z-=l*22*g.sp*f,g.ox+=l*.01*f,g.z<b.z[0]&&(g.z=b.z[1],g.ox=Math.random(),g.oy=Math.random()),_=Math.sin(y*1.5+g.ph)*10);let P=d-u/2+((g.ox*u+_)%u+u)%u,k=x-h/2+((g.oy*(h+120)+A)%(h+120)+h+120)%(h+120);b.glow?o(t,M++,P,k,g.z+E,g.c,g.s,C):o(e,p++,P,k,g.z+E,g.c,g.s,C)}}a=a.filter(b=>(b.t-=l)>0);for(let b of a){b.x+=b.vx*l,b.y+=b.vy*l,b.z+=b.vz*l,b.vz-=b.grav*l,b.z<0&&(b.z=0,b.vz*=-.3,b.vx*=.6,b.vy*=.6);let v=Math.min(1,b.t/b.m*1.5);b.g?o(t,M++,b.x,b.y,b.z,b.c,b.s,v):o(e,p++,b.x,b.y,b.z,b.c,b.s,v)}for(let[b,v]of[[e,p],[t,M]]){let w=b.geometry;w.setDrawRange(0,v);for(let g of["position","color","size","alpha"])w.attributes[g].needsUpdate=!0}},counts:()=>({weather:r.length,bursts:a.length}),dispose(){for(let l of[e,t])l.geometry.dispose(),l.material.dispose()}}}var wf={transparent:!0,depthWrite:!1,blending:Qn,blendEquation:fn,blendSrc:Bn,blendDst:In,blendSrcAlpha:jn,blendDstAlpha:In},Jg="attribute vec3 color;attribute float size;varying vec3 vC;void main(){vC=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=size;}",ex="varying vec3 vC;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float a=r<.3?.9:r<.6?.45:.18;gl_FragColor=vec4(mix(vec3(1.),vC,smoothstep(.0,.35,r)),a);}",tx="attribute vec2 st;varying vec2 vSt;void main(){vSt=st;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",nx=`uniform vec3 col;uniform float t,power;varying vec2 vSt;
void main(){float w=abs(vSt.y),flick=.85+.15*sin(vSt.x*40.-t*50.);
  float core=step(w,.18),mid=step(w,.5),edge=step(w,1.);
  vec3 c=mix(col,vec3(1.),core);float a=(core*.9+mid*.35+edge*.15)*flick*power*smoothstep(0.,.04,vSt.x)*(1.-smoothstep(.92,1.,vSt.x));
  if(a<.02)discard;gl_FragColor=vec4(c,a);}`,tl=160,ix=6;function Af(i,e){let t=new ht;t.setAttribute("position",new Oe(new Float32Array(tl*3),3)),t.setAttribute("color",new Oe(new Float32Array(tl*3),3)),t.setAttribute("size",new Oe(new Float32Array(tl),1));let n=new ji(t,new Et(Object.assign({vertexShader:Jg,fragmentShader:ex},wf)));n.frustumCulled=!1,n.renderOrder=4,i.add(n);let s=[];for(let l=0;l<ix;l++){let c=new ht;c.setAttribute("position",new Oe(new Float32Array(18),3)),c.setAttribute("st",new Oe([0,-1,1,1,1,-1,0,-1,0,1,1,1],2));let u=new st(c,new Et(Object.assign({vertexShader:tx,fragmentShader:nx,side:2,uniforms:{col:new gt(new W(1,1,1)),t:new gt(0),power:new gt(1)}},wf)));u.frustumCulled=!1,u.renderOrder=5,u.visible=!1,i.add(u),s.push(u)}let r=new Ce,a=[],o=l=>typeof l=="string"&&l[0]!=="#"&&l.indexOf(",")>0&&!l.startsWith("rgb")?"rgb("+l+")":l;return{update(l,c){let u=c.time||0,h=t.attributes,d=0;for(let S of c.shots||[]){if(d>=tl)break;r.set(o(S.col||"255,200,120")),h.position.array.set([S.x,S.y,S.z||18],d*3),h.color.array.set([r.r,r.g,r.b],d*3),h.size.array[d]=S.big?26:13,d++}t.setDrawRange(0,d),h.position.needsUpdate=h.color.needsUpdate=h.size.needsUpdate=!0;let x=c.beams||[];s.forEach((S,m)=>{let p=x[m];if(S.visible=!!p,!p)return;let M=p.z||24,b=Math.cos(p.a),v=Math.sin(p.a),w=p.full?16:11,g=-v*w,f=b*w,_=p.x+b*p.len,A=p.y+v*p.len;S.geometry.attributes.position.array.set([p.x+g,p.y+f,M,_-g,A-f,M,_+g,A+f,M,p.x+g,p.y+f,M,p.x-g,p.y-f,M,_-g,A-f,M]),S.geometry.attributes.st.array.set([0,1,1,-1,1,1,0,1,0,-1,1,-1]),S.geometry.attributes.st.needsUpdate=!0,S.geometry.attributes.position.needsUpdate=!0;let C=S.material.uniforms;r.set(o(p.col||"170,255,210")),C.col.value.set(r.r,r.g,r.b),C.t.value=u,C.power.value=p.full?1:.8,Math.random()<.5&&e&&e.burst(_,A,M,[o(p.col||"170,255,210"),"#fff6c0"],{n:2,power:.6,up:40,life:.3,size:2})});for(let S of c.hits||[]){let m=o(S.col||"255,220,150"),p=S.power||1;e&&e.burst(S.x,S.y,S.z||22,[m,"#fff6c0"],{n:S.k==="bossdie"?60:S.k==="gib"?20:10,power:Math.min(2,p),up:S.k==="bossdie"?160:70,life:S.k==="bossdie"?1:.4,size:S.k==="bossdie"?3:2}),a.push({x:S.x,y:S.y,z:30,col:m,r:S.k==="bossdie"?320:120,i:S.k==="bossdie"?2:.7,t:S.k==="bossdie"?.6:.14,m:S.k==="bossdie"?.6:.14})}a=a.filter(S=>(S.t-=l)>0);let y=a.map(S=>({x:S.x,y:S.y,z:S.z,col:S.col,r:S.r,i:S.i*S.t/S.m}));for(let S of x)y.push({x:S.x+Math.cos(S.a)*S.len*.5,y:S.y+Math.sin(S.a)*S.len*.5,z:30,col:o(S.col||"170,255,210"),r:Math.max(140,S.len*.6),i:S.full?1.4:.9});return y},dispose(){t.dispose(),n.material.dispose(),s.forEach(l=>{l.geometry.dispose(),l.material.dispose()})}}}var sx=["n","grade","sat","lift","ink","sun","sky","gnd","tree","canopy","trunk","shrub","grass","flower","extras","water","weather","glow"],Qs=[{n:"Sunrise Hollow",grade:[1.025,1,.96],sat:1.05,lift:[0,0,0],ink:"#1a1626",sun:"#fff6c0",sky:"#f8f4e4",gnd:"#c8c4b0",tree:"oak",canopy:["#3f9048","#5a9a48","#2f7a3f"],trunk:"#4a3524",shrub:["#2f7a3f","#4f8a3f","#3f9048"],grass:["#4f8a3f","#5a9a48","#a8d060"],flower:["#f0e070","#f08ab0","#e8e4d0"],extras:[["stone",14],["flowerbed",30]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#e8e4d0",hi:"#a8dce4"},weather:"butterflies",glow:"#fff6c0"},{n:"Noonshade Thicket",grade:[1,1.015,.97],sat:1.03,lift:[0,0,0],ink:"#1a1626",sun:"#f8f4e4",sky:"#f8f4e4",gnd:"#9c8e70",tree:"pine",canopy:["#2a5f38","#2f7a3f","#1f3e2a"],trunk:"#5c4c3c",shrub:["#2f7a3f","#2a5f38","#4f8a3f"],grass:["#3f9048","#4f8a3f","#a8d060"],flower:["#f0e070","#f0a040","#f8f4e4"],extras:[["stump",20],["fernbed",30]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#f8f4e4",hi:"#a8dce4"},weather:"pollen",glow:"#fff6c0"},{n:"Duskwater Fen",grade:[1.04,.965,.93],sat:.95,lift:[.02,0,0],ink:"#2a2438",sun:"#e8c95c",sky:"#70c0a8",gnd:"#3e6a48",tree:"willow",canopy:["#3e6a48","#2f6a60","#20504c"],trunk:"#4a3524",shrub:["#2f6a60","#3e6a48","#20504c"],grass:["#3e6a48","#2f6a60","#70c0a8"],flower:["#9a7ad8","#70c0a8","#f0e070"],extras:[["reed",90],["lily",60],["stump",10]],water:{deep:"#20504c",shallow:"#2f6a60",foam:"#70c0a8",hi:"#a8dce4"},weather:"fireflies",glow:"#f0e070"},{n:"Webbed Barrow",grade:[.95,.975,1.04],sat:.72,lift:[0,0,.02],ink:"#0d0b14",sun:"#a8dce4",sky:"#8a8678",gnd:"#4e4a5a",tree:"dead",canopy:["#5c4c3c","#4a3524","#6a6574"],trunk:"#4a3524",shrub:["#3e6a48","#443f54","#2a5f38"],grass:["#3e6a48","#6a6574","#8a8678"],flower:["#9a7ad8","#e8e4d0","#a8dce4"],extras:[["stone",40],["mound",18],["web",22],["bones",16]],water:{deep:"#1c2a4a",shallow:"#2c4470",foam:"#c8c4b0",hi:"#6aa8c8"},weather:"dust",glow:"#a8dce4"},{n:"Sporefall Marsh",grade:[1,1.03,.93],sat:1,lift:[0,.01,0],ink:"#1a1626",sun:"#a8d060",sky:"#c8c4b0",gnd:"#7a7038",tree:"shroom",canopy:["#9a7ad8","#c25a66","#f0a040"],trunk:"#e8e4d0",shrub:["#7a7038","#4f8a3f","#3e6a48"],grass:["#7a7038","#90e040","#4f8a3f"],flower:["#90e040","#c080ff","#f0a040"],extras:[["glowshroom",70],["reed",40]],water:{deep:"#5c4c3c",shallow:"#7a7038",foam:"#90e040",hi:"#a8d060"},weather:"spores",glow:"#90e040"},{n:"Ruined Vale",grade:[1.01,.995,.97],sat:.88,lift:[0,0,0],ink:"#1a1626",sun:"#fff6c0",sky:"#e8e4d0",gnd:"#8a8678",tree:"cypress",canopy:["#2a5f38","#3e6a48","#1f3e2a"],trunk:"#4a3524",shrub:["#3e6a48","#2f7a3f","#4f8a3f"],grass:["#4f8a3f","#3e6a48","#8a8678"],flower:["#e8e4d0","#f08ab0","#f0e070"],extras:[["column",34],["rubble",40],["ivy",20]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#e8e4d0",hi:"#a8dce4"},weather:"leaves",glow:"#fff6c0"},{n:"Rustleaf Woods",grade:[1.05,.99,.92],sat:1.02,lift:[.01,0,0],ink:"#2a211a",sun:"#f2c9a0",sky:"#f0e070",gnd:"#a8682a",tree:"maple",canopy:["#c88a30","#a8682a","#f0a040"],trunk:"#e8e4d0",shrub:["#a8682a","#c88a30","#7a5a38"],grass:["#8a6840","#c88a30","#7a7038"],flower:["#e8463f","#f0a040","#f0e070"],extras:[["leafpile",50],["gear",16],["stump",14]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#f0e070",hi:"#a8dce4"},weather:"autumn",glow:"#f0a040"},{n:"Midnight Warrens",grade:[.92,.96,1.08],sat:.85,lift:[0,0,.03],ink:"#0d0b14",sun:"#6aa8c8",sky:"#2c4470",gnd:"#2a2438",tree:"root",canopy:["#20504c","#1f3e2a","#2c4470"],trunk:"#2a211a",shrub:["#20504c","#2c4470","#1f3e2a"],grass:["#20504c","#3a8a7a","#2c4470"],flower:["#70c0a8","#6aa8c8","#9a7ad8"],extras:[["crystal",46],["burrow",16],["stone",18]],water:{deep:"#1c2a4a",shallow:"#2c4470",foam:"#a8dce4",hi:"#6aa8c8"},weather:"mist",glow:"#70c0a8"},{n:"Blightmoor",grade:[1,.94,1.05],sat:.9,lift:[.01,0,.02],ink:"#0d0b14",sun:"#9a7ad8",sky:"#6a4c9a",gnd:"#3a2f5a",tree:"thorn",canopy:["#4c3a70","#3a2f5a","#6a4c9a"],trunk:"#2a2438",shrub:["#3a2f5a","#4c3a70","#443f54"],grass:["#443f54","#4c3a70","#6a4c9a"],flower:["#c080ff","#ff70a0","#70e0c0"],extras:[["voidpool",22],["thornbush",40],["bones",14]],water:{deep:"#2c2448",shallow:"#3a2f5a",foam:"#c080ff",hi:"#9a7ad8"},weather:"ash",glow:"#c080ff"},{n:"The Last Night",grade:[1.03,.92,.92],sat:.78,lift:[.03,0,0],ink:"#0d0b14",sun:"#ff6a5f",sky:"#3a1418",gnd:"#1a1626",tree:"spire",canopy:["#1a1626","#2a2438","#3b3350"],trunk:"#0d0b14",shrub:["#2a2438","#3a1418","#1a1626"],grass:["#2a2438","#3a1418","#4e4a5a"],flower:["#e8463f","#ff6a5f","#f0a040"],extras:[["lava",34],["spike",30],["bones",16]],water:{deep:"#3a1418",shallow:"#a8302a",foam:"#f0a040",hi:"#ff6a5f"},weather:"embers",glow:"#e8463f"}];function kc(i,e,t){return e?Qs[[0,1,2,3,6,8][t]??0]:Qs[Math.max(0,Math.min(9,(i||1)-1))]}var _s=(i,e,t)=>new xi(i,e,t).scale(1,-1,1),Rf=.75,rx=.88,ax=.965,Ef=i=>(i.userData.nomark=1,i.userData.mark={value:ax},i.onBeforeCompile=e=>Js(i,e),i);function Js(i,e){e.uniforms.uMark=i.userData.mark||(i.userData.mark={value:Rf}),e.fragmentShader=`uniform float uMark;
`+e.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
#ifdef OPAQUE
	gl_FragColor.a=uMark;
#endif`)}function ox(i,e){let t=e?rx:Rf;i.root.traverse(n=>{if(!n.isMesh)return;let s=n.material.userData;s.nomark||(s.mark?s.mark.value=t:s.mark={value:t})})}var lx=.28,cx=.55,Yr=_s(1,1,1),Gc=Yr.attributes.position.array,js=Yr.attributes.normal.array,hx=Yr.index.array,Tf=[0,1,2,3,4,5].map(i=>{let e=[js[i*12],js[i*12+1],js[i*12+2]],t=e.findIndex(n=>Math.abs(n)>.5);return t*2+(e[t]<0?1:0)}),Cf=new Map,If=new hn,Vc=new wt,si=new W,xs=new Ce;function ux(i,e){let t=0;for(let h of i)for(let d=0;d<6;d++)(h.f===void 0||h.f>>Tf[d]&1)&&t++;let n=new Float32Array(t*12),s=new Int8Array(t*12),r=new Uint8Array(t*12),a=new Uint8Array(t*8),o=new Uint32Array(t*6),l=0,c=0;for(let h of i){let d=h.rx||h.ry||h.rz;d&&Vc.setFromEuler(If.set(h.rx,h.ry,h.rz)),xs.setHex(h.c);let x=e&&!h.g?e[h.lit===void 0?0:1]:1,y=xs.r*255*x,S=xs.g*255*x,m=xs.b*255*x,p=(h.lit===void 0?lx:h.lit)*255,M=h.g?255:0;for(let b=0;b<6;b++)if(!(h.f!==void 0&&!(h.f>>Tf[b]&1))){for(let v=0;v<4;v++){let w=(b*4+v)*3,g=(l+v)*3;si.set(Gc[w]*h.w,Gc[w+1]*h.d,Gc[w+2]*h.h),d&&si.applyQuaternion(Vc),n[g]=si.x+h.x,n[g+1]=si.y+h.y,n[g+2]=si.z+h.z,si.set(js[w],js[w+1],js[w+2]),d&&si.applyQuaternion(Vc),s[g]=si.x*127,s[g+1]=si.y*127,s[g+2]=si.z*127,r[g]=y,r[g+1]=S,r[g+2]=m,a[(l+v)*2]=p,a[(l+v)*2+1]=M}for(let v=0;v<6;v++)o[c++]=hx[b*6+v]-b*4+l;l+=4}}let u=new ht;return u.setAttribute("position",new Kt(n,3)),u.setAttribute("normal",new Kt(s,3,!0)),u.setAttribute("color",new Kt(r,3,!0)),u.setAttribute("lit",new Kt(a,2,!0)),u.setIndex(new Kt(o,1)),u}function fx(){let i=new Pt({color:16777215,vertexColors:!0}),e={value:0};return i.userData.flash=e,i.onBeforeCompile=t=>{Js(i,t),t.uniforms.uFlash=e,t.vertexShader=`attribute vec2 lit;varying vec2 vLit;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
	vLit=lit;`),t.fragmentShader=`uniform float uFlash;varying vec2 vLit;
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance+=diffuseColor.rgb*vLit.x+vec3(uFlash*.5);`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,diffuseColor.rgb,vLit.y);
#include <opaque_fragment>`)},i}function dx(i){let e=new Dt({color:16777215,vertexColors:!0,transparent:!0,opacity:i,depthWrite:!1,blending:Qn,blendEquation:fn,blendSrc:Bn,blendDst:vi,blendSrcAlpha:jn,blendDstAlpha:In});return e.userData.solid=!1,e.userData.nomark=1,e}var ms=(i,e,t)=>i+(e-i)*t,px=(i,e,t)=>Math.max(e,Math.min(t,i)),Hc=i=>i-Math.floor(i),gs=i=>Hc(Math.sin(i*127.1+311.7)*43758.5453),mx={idle:1,walk:.8,run:.5,jump:.25};function Pf(i,e){let t=new Map,n=new Map,s=[],r=[],a=[],o=[],l=i.inner,c=fx();s.push(c);let u=(z,N,V)=>{let q=z.get(N);return q||(q=[],z.set(N,q)),q.push(V),V},h=(z,N,V,q,K,j,ce,he,le,ae,Ee,me)=>u(t,z,{w:N,d:V,h:q,c:K,x:j,y:ce,z:he,g:le?1:0,rx:ae||0,ry:Ee||0,rz:me||0}),d=(z,N,V,q,K,j,ce,he,le,ae,Ee)=>u(n,z,{w:N,d:V,h:q,c:K,x:j,y:ce,z:he,g:1,rx:le||0,ry:ae||0,rz:Ee||0}),x=(z,N)=>{for(let V of N)h(z,...V)},y=(z,N,V,q,K,j,ce)=>{let he=new Ze;return he.position.set(N||0,V||0,q||0),he.rotation.set(K||0,j||0,ce||0),z.add(he),he};i.part=h,i.clear=(...z)=>z.forEach(N=>t.delete(N)),i.live=r,i.grips=a,i.own=o,i.flow=0,i.foe=void 0;let S=y(i.root,0,0,0);i.aura=S;let m=(z,N,V,q)=>{let K=q.k||1,j=q.d||1,ce=N.length,he=Math.max(...N.map(ae=>ae.length)),le=q.back?-1:1;N.forEach((ae,Ee)=>{for(let me=0;me<ae.length;){let Be=ae[me],qe=1;for(;ae[me+qe]===Be;)qe++;let ze=V[Be];if(ze!==void 0&&Be!==" "){let Je=Array.isArray(ze)?ze:[ze,0];(q.veil?d:h)(z,j,qe*K,K,Je[0],q.x||0,(q.y||0)+le*((he/2-me-qe/2)*K),(q.z||0)+(ce/2-Ee-.5)*K,q.veil?0:Je[1])}me+=qe}})},p=(z,N,V)=>{let q=(j,ce)=>Math.abs((j>>16)-(ce>>16))+Math.abs((j>>8&255)-(ce>>8&255))+Math.abs((j&255)-(ce&255))<70,K=N.seen.length;for(let j=0;j<K;j++){let ce=j*4,he=i.headCol?i.headCol(N.list[ce+3]):N.list[ce+3],le=(V||[]).some(ae=>q(he,ae))&&N.list[ce]>2;u(t,z,{w:N.size,d:N.size,h:N.size,c:he,x:N.list[ce],y:N.list[ce+1],z:N.list[ce+2],g:le?1:0,lit:cx,f:N.seen[j],rx:0,ry:0,rz:0})}},M=(z,N)=>{let V=N.n||5,q=N.len/V,K=[],j=y(z,N.x,N.y||0,N.z,N.rx||0,0,0);for(let ce=0;ce<V;ce++){let he=ms(N.w,N.w2||N.w,V>1?ce/(V-1):0),le=N.th||1.4;if(h(j,le,he,q+.5,ce%2&&N.c2?N.c2:N.c,0,0,-q/2),N.lin!==void 0&&h(j,.7,he-1,q+.5,N.lin,le/2+.3,0,-q/2),N.wrap)for(let ae of[1,-1])h(j,N.wrap,1.2,q+.5,N.c,N.wrap/2,ae*he/2,-q/2),N.lin!==void 0&&h(j,N.wrap-.4,.6,q+.5,N.lin,N.wrap/2,ae*(he/2-.8),-q/2);if(N.folds)for(let ae=-1;ae<=1;ae++)h(j,.5,1.1,q+.5,N.folds,-le/2-.15,ae*he*.3,-q/2);if(ce===V-1&&N.rag)for(let ae=0,Ee=Math.max(3,Math.round(he/3));ae<Ee;ae++){let me=1.4+gs(ae*3+he)*3.2;h(j,le,he/Ee-.5,me,N.c,0,-he/2+(ae+.5)*he/Ee,-q-me/2+.2)}K.push(j),ce<V-1&&(j=y(j,0,0,-q))}return r.push((ce,he)=>{let le=i.flow,ae=N.sway===void 0?1:N.sway;K.forEach((Ee,me)=>{Ee.rotation.y=me?le*.1*ae+Math.sin(he*(2+5*le)-me*.95)*(.035+.07*le)*ae+(N.curl||0):(N.rest||.06)+le*.5*ae+Math.sin(he*1.7)*.02,Ee.rotation.x=Math.sin(he*1.3-me*.7)*.02*ae+(me?0:N.rx||0)})}),K},b=z=>{let N=z.n||3,V=z.len/N,q=[],K=y(l,0,0,z.z);for(let j=0;j<N;j++){let ce=(j+.5)/N,he=ms(z.a[0],z.b[0],ce),le=ms(z.a[1],z.b[1],ce);h(K,he,le,V+.4,z.c,0,0,-V/2);let ae=Math.max(2,Math.round(le/4.6)),Ee=Math.max(2,Math.round(he/5));for(let me of[1,-1]){for(let Be=0;Be<ae;Be++)z.f!==void 0&&me>0&&Math.abs(-le/2+(Be+.5)*le/ae)<z.fw/2||h(K,.6,le/ae*.42,V+.4,Be%2?z.e:z.d,me*(he/2+.1),-le/2+(Be+.5)*le/ae,-V/2);for(let Be=0;Be<Ee;Be++)h(K,he/Ee*.42,.6,V+.4,Be%2?z.d:z.e,-he/2+(Be+.5)*he/Ee,me*(le/2+.1),-V/2)}if(z.f!==void 0&&(h(K,.8,z.fw,V+.4,z.f,he/2+.2,0,-V/2),z.fe!==void 0))for(let me of[1,-1])h(K,1,.9,V+.4,z.fe,he/2+.25,me*(z.fw/2+.3),-V/2,z.feg);if(j===N-1&&(z.hem!==void 0&&h(K,he+.8,le+.8,1.3,z.hem,0,0,-V+.5,z.hemg),z.rag))for(let me of[1,-1]){let Be=Math.round(le/2.6),qe=Math.round(he/2.8);for(let ze=0;ze<Be;ze++){let Je=.8+gs(ze*5+me*3+le)*z.rag;h(K,1.4,le/Be-.5,Je,ze%2?z.c:z.d,me*(he/2-.6),-le/2+(ze+.5)*le/Be,-V-Je/2+.2)}for(let ze=0;ze<qe;ze++){let Je=.8+gs(ze*7+me*5+he)*z.rag;h(K,he/qe-.5,1.4,Je,ze%2?z.d:z.c,-he/2+(ze+.5)*he/qe,me*(le/2-.6),-V-Je/2+.2)}}q.push(K),j<N-1&&(K=y(K,0,0,-V))}return r.push((j,ce)=>{let he=i.flow,le=Math.abs(i.legL.rotation.y);q.forEach((ae,Ee)=>{ae.rotation.y=he*.07+Math.sin(ce*(1.6+4*he)-Ee*.8)*(.012+.03*he),ae.rotation.x=Math.sin(ce*1.2-Ee*.6)*.012+i.legL.rotation.y*.04,ae.scale.x=1+(Ee+1)*le*.05})}),q},v=(z,N,V={})=>{let q=V.w||7.4;h(z,q*.82,q*.82,5,N,0,0,-7.6),h(z,q,q,3.6,N,0,0,-10.8),h(z,q+.3,q+.3,.9,V.e===void 0?N:V.e,0,0,-12.4,V.g),h(z,q-1.6,q-1.6,.6,V.in===void 0?789008:V.in,0,0,-12.7)},w=(z,N,V,q={})=>{i.clear(z),h(z,q.w||4.4,q.w||4.4,q.l||12,N,0,0,-(q.l||12)/2),h(z,4,4,3.2,V,0,0,-13.5),h(z,1.5,1.5,2.2,V,2.2,0,-12.8)},g=(z,N,V={})=>{let q=i.head;for(let K of[1,-1])h(q,13.5,1.3,16,z,1.6,K*10.9,7.4),h(q,2.2,2,15,N,8.8,K*10,6.2,V.g);h(q,2.2,18,2.2,N,9.8,0,14.4,V.g),h(q,17,19,3,z,-1.6,0,20.2),h(q,10,12,2.6,z,-4,0,22.6),V.flat||(h(q,6,7,3,z,-7.6,0,24),h(q,5,5,3.4,V.d===void 0?z:V.d,-11.4,0,22.6),h(q,3.6,3.6,3.4,V.d===void 0?z:V.d,-14,0,19.6))},f=(z,N,V,q,K=1,j=1381918,ce=0)=>{h(z,4.4*K,4.6*K,3.6*K,14999496,N,V,q),h(z,3.6*K,3.4*K,1.5*K,13420202,N+.3*K,V,q-2.4*K);for(let he of[-1,1])h(z,.6*K,1.3*K,1.4*K,j,N+2.1*K,V+he*1.1*K,q-.1*K,ce);h(z,.5*K,.7*K,.7*K,2762788,N+2.1*K,V,q-1.3*K);for(let he of[-1,0,1])h(z,.4*K,.35*K,1.1*K,4867642,N+2.05*K,V+he*.9*K,q-2.6*K)},_=(z,N,V,q={})=>{let K=Ef(new Dt({color:16777215}));s.push(K);let j=new Cn(Yr,K,N),ce=new mt,he={x:0,y:0,z:0,s:1,c:16777215};xs.setHex(16777215);for(let le=0;le<N;le++)j.setColorAt(le,xs);return j.frustumCulled=!1,z.add(j),(i.vmeshes||(i.vmeshes=[])).push(j),j.userData.motes=1,r.push((le,ae)=>{for(let Ee=0;Ee<N;Ee++)he.sx=he.sy=he.sz=0,V(Ee,ae,he,le),ce.position.set(he.x,he.y,he.z),ce.scale.set(he.sx||he.s||1e-4,he.sy||he.s||1e-4,he.sz||he.s||1e-4),ce.updateMatrix(),j.setMatrixAt(Ee,ce.matrix),j.setColorAt(Ee,xs.setHex(he.c));j.instanceMatrix.needsUpdate=!0,j.instanceColor.needsUpdate=!0}),j},A=(z,N,V,q,K={})=>{let j=K.n||12,ce=K.r||2,he=K.h||9,le=K.s||2.6,ae=K.cols||[16762968,16751152,16737308,12595224],Ee=K.sp||1.7;return _(z,j,(me,Be,qe)=>{let ze=Hc(Be*Ee+me/j+gs(me)*.2),Je=me*2.4+Be*2,Qt=ce*(1-ze)*(.5+gs(me+9)*.7);qe.x=N+Math.cos(Je)*Qt+(K.dx||0)*ze*he,qe.y=V+Math.sin(Je)*Qt+(K.dy||0)*ze*he,qe.z=q+ze*he,qe.s=le*(1-ze*.85)*(.6+gs(me+4)*.6),qe.c=ae[Math.min(ae.length-1,Math.floor(ze*ae.length))]})},E=(z,N,V)=>{let q=Ef(V?new Dt({color:N}):new Pt({color:N}));s.push(q);let K=new Cn(Yr,q,z),j=new mt,ce=new W,he=new W(0,0,1);K.frustumCulled=!1,i.root.add(K),(i.vmeshes||(i.vmeshes=[])).push(K);for(let le=0;le<z;le++)j.scale.setScalar(1e-4),j.updateMatrix(),K.setMatrixAt(le,j.matrix);return{m:K,set(le,ae,Ee,me){ce.subVectors(Ee,ae);let Be=ce.length()||1e-4;j.position.addVectors(ae,Ee).multiplyScalar(.5),j.quaternion.setFromUnitVectors(he,ce.divideScalar(Be)),j.scale.set(me,me,Be),j.updateMatrix(),K.setMatrixAt(le,j.matrix),K.instanceMatrix.needsUpdate=!0}}},C=(z,N,V,q,K=new W)=>{for(K.set(N,V,q);z&&z!==i.root;)z.updateMatrix(),K.applyMatrix4(z.matrix),z=z.parent;return K},P={along:new wt().setFromEuler(new hn(0,Math.PI,0)),blade:new wt,scythe:new wt(Math.SQRT1_2,Math.SQRT1_2,0,0),keep:null},k=(z,N={})=>{let V=y(z,N.x===void 0?1:N.x,N.y||0,N.z===void 0?-13.6:N.z),q=new wt().setFromEuler(new hn(...N.carry||[0,0,0]));return a.push({G:V,a:z,c:q,o:N,k:0,s:P[N.strike||"along"]}),V},I=(z,N)=>{i.stance={L:z,R:N}},F=new wt,L=new wt,O=new wt,X=new wt,U=new W,Q=new W,J=new W,ue=z=>{U.set(z.o.x===void 0?1:z.o.x,z.o.y||0,z.o.z===void 0?-13.6:z.o.z),C(z.a,U.x,U.y,U.z,Q),O.copy(z.a.quaternion);for(let K=z.a.parent;K&&K!==i.root;K=K.parent)O.premultiply(K.quaternion);U.set(0,0,z.o.strike==="blade"?-1:1).applyQuaternion(F).applyQuaternion(O);let N=(2.4-Q.z)/z.o.reach;if(U.z>=N||N>=.98)return;let V=Math.hypot(U.x,U.y),q=Math.sqrt(1-N*N);V<.05?J.set(q,0,N):J.set(U.x/V*q,U.y/V*q,N),X.setFromUnitVectors(U,J),F.premultiply(O),F.premultiply(X),F.premultiply(O.invert())};return i.tick=(z,N)=>{let V=i.lt===void 0,q=V?1:px(N-i.lt,0,.1);i.lt=N;let K=z.still?0:N,j=ae=>1-Math.exp(-q*ae),ce=!!(z.dead||z.dash>=0);(!!z.foe!==i.foe||i.foeW!==i.wpnG)&&(i.foe=!!z.foe,i.foeW=i.wpnG,ox(i,i.foe)),i.flow+=((z.moving&&!z.dead?z.anim==="run"||z.sprint?1:.55:z.dash>=0?.8:0)-i.flow)*j(5);let he=ce?0:mx[z.anim]||0;if(i.sw=V?he:(i.sw||0)+(he-(i.sw||0))*j(11),i.stance)for(let[ae,Ee]of[[i.armL,i.stance.L],[i.armR,i.stance.R]]){let me=ae.rotation;me.set(ms(me.x,Ee[0],i.sw),ms(me.y,Ee[1]+me.y*.3,i.sw),ms(0,Ee[2]||0,i.sw))}let le=!ce&&(z.anim==="attack"||z.anim==="charge"||z.anim==="beam"||z.atk&&!z.anim);for(let ae of a){let Ee=!!(ce||le&&!(ae.o.calm&&(z.mk==="cast"||!z.mk))&&!(ae.o.late&&(z.q||0)<ae.o.late));if(ae.k=V?+Ee:ae.k+((Ee?1:0)-ae.k)*j(16),F.copy(ae.c),ae.o.hang){let me=Math.sin(K*2.1)*.1+i.flow*Math.sin(K*9)*.14;F.multiply(L.setFromEuler(If.set(Math.sin(K*1.6)*.12,me,0)))}(ae.o.up||ae.o.hang)&&(L.copy(ae.a.quaternion).invert(),F.premultiply(L)),ae.s&&F.slerp(ae.s,ae.k),ae.o.reach&&ae.k>.01&&!ce&&ue(ae),ae.G.quaternion.copy(F)}S.visible=!z.dead;for(let ae of r)ae(z,K)},i.join=()=>{let z=0,N=(q,K,j)=>q.forEach((ce,he)=>{let le=e+"|"+K+z++,ae=Cf.get(le);ae||(ae=ux(ce,i.tone),Cf.set(le,ae));let Ee=new st(ae,j);Ee.castShadow=K==="s",he.add(Ee)});if(N(t,"s",c),n.size){let q=dx(i.veilO||.62);s.push(q),N(n,"v",q)}(i.vmats||(i.vmats=[])).push(c),i.boxes=0,t.forEach(q=>{i.boxes+=q.length}),t.clear(),n.clear();let V=i.dispose;i.dispose=()=>{V(),s.forEach(q=>q.dispose())}},{M:i,p:h,A:x,g:y,I:l,get H(){return i.head},get L(){return i.armL},get R(){return i.armR},aura:S,live:r,veil:d,pix:m,hull:p,cape:M,robe:b,sleeve:v,arm:w,hood:g,skull:f,motes:_,flame:A,ropes:E,at:C,grip:k,stance:I,own:(...z)=>o.push(...z),eyes:(...z)=>{i.eyeCols=z},lerp:ms,fr:Hc,rnd:gs,v3:(z,N,V)=>new W(z,N,V)}}var Vn=(i,e,t={})=>{let n=t.d||10,s=t.w||13.5;i.p(i.I,n,s,t.h||16,e,0,0,t.z||21)},ys=(i,e,t,n={})=>{let{p:s,I:r,rnd:a}=i,o=n.w||20,l=n.q||12.6;if(s(r,l,o,4.6,e,0,0,27.2),s(r,l+1.2,o+1.6,1.3,t,0,0,24.8),n.rag)for(let c of[1,-1]){for(let u=0,h=Math.round(o/2.5);u<h;u++){let d=1+a(u*3+c)*n.rag;s(r,1.4,o/h-.4,d,u%2?e:t,c*(l/2+.1),-o/2+(u+.5)*o/h,24.4-d/2)}for(let u=0;u<4;u++){let h=1+a(u*9+c)*n.rag;s(r,2.4,1.4,h,u%2?t:e,-l/2+2+u*2.9,c*(o/2+.3),24.4-h/2)}}},bn=(i,e,t=14.4,n={})=>{let{p:s,I:r}=i,a=n.w||14.4,o=n.d||10.9;s(r,o,a,2.2,e,0,0,t),n.buckle!==void 0&&(s(r,1,3.6,3,n.buckle,o/2+.3,0,t),s(r,1.1,1.8,1.4,e,o/2+.45,0,t))},Wc=(i,e,t,n={})=>{for(let s of[i.M.legL,i.M.legR])i.p(s,6.6,6,n.h||4.6,e,.2,0,-8.6),i.p(s,8.4,6.6,3,e,1.1,0,-11.6),i.p(s,8.8,7,.9,t,1.1,0,-12.8),i.p(s,7,6.4,1.1,t,.2,0,-6.6)},an=(i,e)=>{e(i.M.legL,1),e(i.M.legR,-1)},Bt=(i,e)=>{e(i.L,1),e(i.R,-1)},Xc=(i,e,t,n,s,r,a,o,l)=>{for(let[c,u]of[[1,.42],[.92,.7],[.72,.92],[.42,1]])i.p(e,n,t*2*c,t*2*u,s,r,a,o,l)},Gi=(i,e,t,n,s,r,a,o)=>{for(let[l,c,u]of[[1,.62,.62],[.62,1,.62],[.62,.62,1],[.85,.85,.5],[.85,.5,.85],[.5,.85,.85]])i.p(e,t*2*l,t*2*c,t*2*u,n,s,r,a,o)},nl=(i,e,t,n,s,r,a,o,l,c)=>{i.p(e,t,t,n*.55,s,a,o,l),i.p(e,t*.55,t*1.04,n*.5,r,a+t*.26,o,l,c),i.p(e,t*.62,t*.62,n*.28,r,a,o,l+n*.4,c),i.p(e,t*.3,t*.3,n*.2,16777215,a,o,l+n*.58,1),i.p(e,t*.62,t*.62,n*.22,s,a,o,l-n*.36),i.p(e,t*.3,t*.3,n*.16,r,a,o,l-n*.52,c)},Lf={Necromancer(i,e){i.tone=[.82,.8];let{p:t,A:n,g:s,I:r,L:a,R:o,aura:l,live:c}=e,u=2899253,h=1779746,d=4546642,x=3860624,y=12124120,S=5937784;e.eyes(x,y),Vn(e,u),n(r,[[1,3.4,14,h,5.2,0,20.5],[1,1.2,14,d,5.4,2.4,20.5],[1,1.2,14,d,5.4,-2.4,20.5]]),ys(e,3492159,d,{w:21,rag:2}),e.robe({c:u,d:h,e:d,z:15,len:13.4,a:[11.6,15],b:[16.6,22],n:3,rag:2.4,f:h,fw:4}),bn(e,h,15),e.skull(r,7.2,0,25.4,.95),e.skull(r,6.6,0,19.2,.95),e.hood(3029558,4874838,{d:h}),Bt(e,v=>{e.arm(v,u,S),e.sleeve(v,u,{w:8,e:d})}),e.stance([.75,-1],[-.35,-.75]);let m=e.grip(o,{up:1,calm:1,carry:[.06,.05,0]});n(m,[[1.7,1.7,30,8018486,0,0,3],[1.9,1.9,5,6046246,.5,.3,-9],[2.2,2.2,3,9070656,-.4,0,4],[2,2,6,9070656,.4,-.3,17],[3,3,2,6046246,0,0,20]]),e.skull(m,.4,0,25.4,1.7,x,1),n(m,[[3,5.6,1.2,6046246,-1,0,21.4]]),e.flame(m,-.6,0,28.6,{n:16,r:3.6,h:12,s:3.2,cols:[y,8060858,x,1743454]});let p=s(l,0,0,0);e.pix(p,["  GGG  "," GGGGG ","GGGGGGG","G  G  G","GG GGGG","GGG GGG","GGG GG "," GGGGG ","  GGG  ","   GG  ","    G  "],{G:[5959848,1]},{k:1,d:2.4,veil:1});let M=[[3,18,44,1],[-4,24,20,1.1],[5,-22,21,.8]].map(([v,w,g,f])=>{let _=s(l,v,w,g);return e.skull(_,0,0,0,f,x,1),{q:_,x:v,y:w,z:g}}),b=e.v3(0,0,0);c.push((v,w)=>{e.at(a,2,0,-20,b),p.position.set(b.x+1,b.y+1,b.z+13+Math.sin(w*2.3)*1.2),p.rotation.z=Math.sin(w*1.3)*.25,M.forEach((g,f)=>{g.q.position.set(g.x+Math.sin(w*.9+f*2)*2,g.y+Math.cos(w*.7+f*2)*2,g.z+Math.sin(w*1.7+f*2.1)*2),g.q.rotation.z=Math.sin(w*.8+f)*.5})})},"Blood Reaper"(i,e){i.tone=[.64,.6];let{p:t,A:n,g:s,I:r,L:a,R:o}=e,l=9080730,c=6054252,u=3356223,h=9314091,d=6231840;e.eyes(16724016);for(let[M,b]of[[a,10.4],[o,-10.4]])M.position.y=b;n(r,[[10,14.5,15,u,0,0,21],[2,12.6,7.4,l,5.4,0,24.6],[2.4,1,7.4,c,5.5,0,24.6],[2.2,5,1,11844292,5.6,3.2,27],[2.2,5,1,11844292,5.6,-3.2,27]]);for(let M=0;M<3;M++)n(r,[[1.8,10-M*1.2,1.9,M%2?c:l,5.2,0,19.8-M*2.1]]);n(r,[[1.6,13,9,c,-5.4,0,24],[1.8,1.2,9,l,-5.6,0,24]]),bn(e,4862494,14,{w:15.4,buckle:l}),ys(e,h,d,{w:18,q:13}),n(r,[[6,11,3,h,4.5,0,29.2]]);let x=s(r,6.4,0,13);n(x,[[1,7,5,h,0,0,-2.6],[1,6,5,h,0,0,-7],[1,2,3,d,0,2,-10],[1,2.4,2,h,0,-1.6,-9.8],[1.2,1.2,9,d,.1,0,-4.6]]);let y=s(r,-6.2,0,13);n(y,[[1,8,6,h,0,0,-3],[1,7,4,d,0,0,-7.6]]),e.live.push((M,b)=>{let v=i.legL.rotation.y;x.rotation.y=-Math.abs(v)*.7-.04,y.rotation.y=Math.abs(v)*.7+i.flow*.2+Math.sin(b*2)*.03}),an(e,M=>n(M,[[7,6.4,5,l,.2,0,-2.6],[7.4,6.8,1,c,.2,0,-5],[8,5,3.6,l,.6,0,-6.6],[6.8,6.2,4,c,.2,0,-9.2],[9,6.8,3,l,1.2,0,-11.6],[9.2,3,1.2,c,1.4,0,-10.4]])),Bt(e,(M,b)=>{e.arm(M,u,c,{w:5}),n(M,[[6.2,6.2,4.6,l,0,0,-8.6],[6.6,6.6,1,c,0,0,-6.6],[6.6,6.6,1,c,0,0,-10.8],[4.8,4.8,3.4,l,0,0,-13.4]])}),n(a,[[10,10,5,l,0,1.4,0],[10.6,10.6,1.4,c,0,1.4,-2.6],[7,7,2,11844292,0,1.6,3],[3,3,3,l,0,2.4,5],[1.8,1.8,3,13685980,0,2.8,7.6],[2,5,2,l,0,7,.6],[1.2,3,1.2,13685980,0,9.6,.8],[5,2,2,l,5.6,1.4,.6]]),n(o,[[8.6,8.6,4.6,l,0,-1,0],[9,9,1.2,c,0,-1,-2.4],[6,6,1.6,11844292,0,-1.2,2.6]]),e.hood(h,11020854,{d}),e.pix(i.head,["  MMM  "," MMMMM "," MBMBM ","  MMM  "],{M:6975612,B:u},{x:9.6,z:2.4,k:1.7,d:1.4}),e.stance([.1,-.72,0],[-.1,-1.05,0]);let S=e.grip(o,{up:1,strike:"scythe",late:.2,carry:[1.02,0,-.16],x:2});n(S,[[1.9,1.9,44,8018488,0,0,-5],[2.4,2.4,3,4862494,0,0,-26],[2.6,2.6,4,u,0,0,15.6],[3.4,3.4,2,l,0,0,18.4]]);let m=18,p=3;for(let M=0;M<=22;M++){let b=-1.62+M*.1190909090909091,v=1-Math.pow(Math.abs(b+.1)/1.75,1.7),w=1.2+4.8*Math.max(0,v),g=Math.sin(b)*m,f=p+Math.cos(b)*m,_=(w-1)/2;t(S,1.7,2.7,w,M%5?4869463:3948360,0,g*(1-_/m),p+(f-p)*(1-_/m),0,-b),t(S,1.9,2.7,1,13159894,0,g*(1+.5/m),p+(f-p)*(1+.5/m),0,-b),t(S,1.8,2.7,.8,16726600,0,g*(1-(w-.2)/m),p+(f-p)*(1-(w-.2)/m),1,-b)}},"Toxin Alchemist"(i,e){i.tone=[.85,.8];let{p:t,A:n,g:s,I:r,H:a,L:o,R:l,aura:c}=e,u=6054724,h=4475442,d=7370842,x=4911216,y=11599808;e.eyes(3852378,7331978),Vn(e,5919808),n(r,[[1,13.6,1.2,4670002,4.6,0,24],[1,1,12,4670002,5.1,0,21]]),bn(e,6965806,14.6,{buckle:12106948});for(let p=0;p<6;p++)t(r,1.2,2.8,3,6965806,5.5,-5+p*2,27-p*2.1,0,.8);n(r,[[1.4,2,3,x,6.2,-2.6,25,1],[1.4,2,1,14210240,6.2,-2.6,27],[1.4,2,3,11591744,6.2,.8,21.4,1],[1.4,2,1,14210240,6.2,.8,23.4],[3,4,4,6965806,4.6,5.4,12.6],[3.2,4.2,1.4,9069632,4.6,5.4,14.4],[3,3,4.4,x,5.2,-5,12.4,1],[3.2,3.2,1,4862494,5.2,-5,13],[2,2,1.4,14210240,5.2,-5,15.2]]),ys(e,u,h,{w:20,q:12.4,rag:1.6}),n(r,[[4,6,4,14209208,3.6,7,26.4],[5,16,3.6,d,2.6,0,29.4]]),e.cape(r,{x:-7.4,z:26,len:20,w:19,w2:23,c:u,c2:5659968,lin:h,folds:h,n:5,wrap:4,rag:1});for(let p of[1,-1])n(r,[[5,5,13,10135200,-11,p*3.6,24],[5.3,5.3,1.2,6976622,-11,p*3.6,27],[5.3,5.3,1.2,6976622,-11,p*3.6,20],[3.4,3.4,2,6976622,-11,p*3.6,31.4],[1.4,1.4,2,14263872,-11,p*3.6,33.2],[.8,2,6,x,-13.6,p*3.6,23.6,1]]);n(r,[[2,14,2,3817018,-9,0,30]]),an(e,p=>n(p,[[6,5.6,5,6182980,0,0,-3],[6.4,5.8,1.4,4867382,0,0,-6]])),Wc(e,6965806,4862494),Bt(e,p=>{e.arm(p,5919808,6965806),n(p,[[5.2,5.2,1.6,4862494,0,0,-9],[4.8,4.8,3,6965806,0,0,-11.2]])}),n(a,[[3,6,5,4146239,10.4,0,3.4],[2,4.4,4,6975594,12.2,0,3.2],[.8,2.8,.8,2764330,13.3,0,4.2],[.8,2.8,.8,2764330,13.3,0,2.6]]);for(let p of[1,-1])n(a,[[4.4,4.4,4,5659734,10.6,p*5.4,1.8],[1,3.4,3.2,9081482,13,p*5.4,1.8],[2,5.4,5.4,3422260,9.8,p*4.4,7.4],[1.4,3.8,3.8,x,10.9,p*4.4,7.4,1],[1,1,1.4,15794164,11.4,p*4.4+.9,8.6,1],[14,1.2,2,4862494,2,p*10.2,7.4]]);e.stance([.35,-.95],[-.4,-.75]);let S=e.grip(l,{up:1,x:2,z:-15.4,strike:"blade"});n(S,[[2.2,2.2,3.6,14217432,0,0,0],[3,3,1,13166792,0,0,1.6],[2,2,1.2,10123850,0,0,2.6],[6.6,6.6,6.2,3124812,0,0,-5,1],[7.8,5,4.2,x,0,0,-5.2,1],[5,7.8,4.2,x,0,0,-5.2,1],[5.2,5.2,1.2,y,0,0,-2,1],[1,1.8,2.2,15794164,3.8,1.2,-3.8,1]]),e.motes(S,7,(p,M,b)=>{let v=e.fr(M*.8+p/7);b.x=Math.sin(p*2.4+M)*1.2,b.y=Math.cos(p*2.4+M)*1.2,b.z=3+v*11,b.s=1.5*(1-v)+.3,b.c=p%2?x:y});let m=s(o,2,0,-17);Gi(e,m,3.2,3820080,0,0,0),n(m,[[1.6,1.6,1.4,9083504,0,0,3.4],[.8,.8,2,14207120,.4,0,4.8],[1,1,1,10137722,2.6,1,1.4]]),e.motes(m,5,(p,M,b)=>{let v=e.fr(M*3+p/5);b.x=.4+Math.sin(p*2.4)*3*v,b.y=Math.cos(p*2.4)*3*v,b.z=6+v*2.5,b.s=1.1*(1-v),b.c=p%2?16769152:10157936})},"Soul Stealer"(i,e){i.tone=[.75,.72];let{p:t,A:n,g:s,I:r,L:a,R:o,aura:l,live:c}=e,u=5784422,h=3812167,d=7691400,x=12615935,y=15784191,S=11045512;e.eyes(13664511,13138687),Vn(e,u),n(r,[[1,2.2,10,h,5.2,1.6,21],[1,2,8,d,5.2,-3,22]]),ys(e,6574202,h,{w:21,rag:4.6}),e.robe({c:u,d:h,e:d,z:14.4,len:9.6,a:[11.4,15],b:[14.6,19],n:2,rag:5}),bn(e,11047786,15),n(r,[[1.4,1.8,6.6,11047786,6.4,-2.4,11.4],[1.6,2.4,1.6,9074256,6.4,-2.4,8],[4.4,4.6,5,11045978,4.6,6.4,11.6],[4.8,5,1.4,13151352,4.6,6.4,13.6],[1,1.4,1.4,6968372,7,6.4,12]]),an(e,w=>n(w,[[6,5.4,6,h,0,0,-4],[5.2,4.8,3,S,0,0,-8.6],[8,6.2,3,6966336,1,0,-11.6]])),e.hood(u,d,{d:h}),Bt(e,(w,g)=>{e.arm(w,u,S,{l:9}),n(w,[[7,7,4,u,0,0,-6.6],[4,4,3,S,0,0,-10.6]]);for(let f=0;f<4;f++)n(w,[[1.8,1.2,2+e.rnd(f+g)*2.6,f%2?u:h,-2.6+f*1.8,g*3.2,-9.6],[1.2,1.8,2+e.rnd(f*3+g)*2.4,f%2?h:u,f%2?3.2:-3.2,-2.6+f*1.8,-9.6]])}),e.stance([.22,-.18],[-.5,-1.42]);let m=e.grip(o,{hang:1,strike:"blade",x:1,z:-14.6}),p=3947082,M=6052464;for(let w=0;w<4;w++)n(m,[[w%2?.8:2,w%2?2:.8,2,9078936,0,0,-1.4-w*1.8]]);n(m,[[3.4,3.4,1.4,M,0,0,-9],[6.4,6.4,1.6,p,0,0,-10.4],[8.2,8.2,1.4,M,0,0,-11.8],[8.2,8.2,1.4,M,0,0,-20.6],[6,6,1.4,p,0,0,-21.8],[2,2,1.4,M,0,0,-23],[4.6,4.6,7,x,0,0,-16.2,1],[3,3,5,y,0,0,-16.2,1]]);for(let[w,g]of[[1,1],[1,-1],[-1,1],[-1,-1]])t(m,1.1,1.1,8,p,w*3.4,g*3.4,-16.2);e.motes(m,8,(w,g,f)=>{let _=g*2.2+w*.8,A=e.fr(g*.5+w/8);f.x=Math.cos(_)*(4+A*3),f.y=Math.sin(_)*(4+A*3),f.z=-19+A*14,f.s=1.5*(1-A)+.3,f.c=w%2?x:y});let b=["  GGGG  "," GGGGGG ","GGDGGDGG","GGDGGDGG","GGGGGGGG","GGGDDGGG","GGGDDGGG"," GGGGGG "," GGGGGGG","  GGGGGG","   GGGGG","    GGG ","     GG ","      G "],v=[[2,24,36,1],[-9,-15,52,1],[4,-25,10,.72]].map(([w,g,f,_],A)=>{let E=s(l,w,g,f);return e.pix(E,b,{G:[A%2?11571440:10514656,1],D:[3807836,1]},{k:_,d:2.6*_,veil:1}),{q:E,x:w,y:g,z:f}});i.veilO=.78,c.push((w,g)=>v.forEach((f,_)=>{let A=g*.8+_*2.1;f.q.position.set(f.x+Math.sin(A)*3,f.y+Math.cos(A*.8)*3,f.z+Math.sin(A*1.6)*2.6),f.q.rotation.set(Math.sin(A)*.14,0,Math.sin(A*.7)*.45)}))},"Shadow Monarch"(i,e){i.headCol=p=>{let M=p>>16,b=p>>8&255,v=p&255,w=(M+b+v)/3;return Math.max(M,b,v)-Math.min(M,b,v)<26&&w>46&&w<182?w>150?7106170:w>120?3421503:2368814:p};let{p:t,A:n,g:s,I:r,H:a,L:o,R:l}=e,c=2105644,u=3027006,h=11542058,d=8262688,x=15251514;e.eyes(13639728,16732256),Vn(e,c),n(r,[[1.2,5.6,12.6,h,5.1,0,20.6],[1.3,.8,12.6,d,5.3,0,20.6],[1.5,4,3.6,15789284,5.4,0,28],[1.7,2.4,2.2,14209224,5.6,0,25.8],[1.4,2,13,u,5.3,3.8,21],[1.4,2,13,u,5.3,-3.8,21]]);for(let p=0;p<4;p++)t(r,.8,1,1,x,6.1,1.4,24-p*2.6);n(r,[[1.4,11,1.2,x,6,0,30],[1.8,2.6,2.6,x,6.6,0,29.6],[.6,1.4,1.4,13639728,7.6,0,29.6,1]]),an(e,p=>n(p,[[6,5.4,9,2500660,0,0,-5],[8.4,6.2,3,1052696,1.2,0,-11.6],[2,5,1,3816522,4.6,0,-10.4]]));for(let p of[1,-1]){let M=s(r,-1,p*10,29,p*-.42,0,p*-.22);n(M,[[12,1.5,9,c,0,0,3.4],[10.6,.8,8,h,.4,p*-1.1,3.6],[6,1.5,4,c,-2.6,0,9],[5,.8,3.4,h,-2.4,p*-1.1,8.8],[2,1.8,3,c,5.4,0,6.6]])}n(r,[[1.5,20,9,c,-10.2,0,33],[.8,18.6,8,h,-9.2,0,33]]),e.cape(r,{x:-8.4,z:30,len:27,w:22,w2:31,c,c2:1842471,lin:h,folds:1316125,n:6,wrap:6,rag:.8,rest:.05}),Bt(e,p=>{e.arm(p,c,15789284),n(p,[[5,5,1.4,15789284,0,0,-11.4],[4.8,4.8,1,u,0,0,-10],[.8,1,1,x,2.6,0,-10]])}),e.stance([.45,-1],[-.2,-.35]);let y=e.grip(l,{x:2,carry:[-1.12,-.36,0],strike:"blade",reach:33}),S=2892352,m=4864112;n(y,[[1.9,1.9,6,3811920,0,0,2],[2.6,2.6,1.8,m,0,0,5.6],[2.2,9,1.6,m,0,0,-1.6],[2,2,3,m,0,4.4,-3],[2,2,3,m,0,-4.4,-3],[1.5,4,25,S,0,0,-15],[1.7,1,24,11029232,0,.2,-14.6,1],[1.5,3,3.4,S,0,0,-29],[1.5,1.6,3,m,0,0,-32],[1.5,2,2,S,0,2.6,-9],[1.5,2,2,S,0,-2.6,-14],[1.5,2,2,S,0,2.6,-20],[1.3,.7,25,8022184,.1,-2,-15]]),e.motes(o,18,(p,M,b)=>{let v=e.fr(M*.7+p/18),w=p*2.4+M*1.6;b.x=3+Math.cos(w)*(1+v*3.4),b.y=Math.sin(w)*(1+v*3.4),b.z=-17.5-v*15,b.s=3.2*(1-v)+.5,b.c=v<.25?10115808:p%3?2759228:4861040})},Puppeteer(i,e){let{p:t,A:n,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=3419188,d=2367272,x=4997192,y=10506456,S=13668607,m=3815492;e.eyes(10506456,12615920),Vn(e,h),n(r,[[1.2,5.4,13,5913644,5.2,0,20],[1.4,3.6,3.4,9058976,5.8,0,27],[1.6,2,2.4,S,6,0,25.2]]);for(let _=0;_<4;_++)t(r,.8,1,1,15245376,6,0,23-_*2.2);for(let _ of[1,-1])n(r,[[1.8,2.6,13,x,5.4,_*4,21],[2,4,3.4,x,5.2,_*4.6,27.6]]);let p=[1,-1].map(_=>{let A=s(r,-1,_*4.4,14,0,0,0);return n(A,[[11,6.4,7,h,-.2,_*.9,-3.2],[9,6.2,5,d,-1.6,_*1,-8.6],[2.2,5,3,h,-5,_*1,-12],[.8,1.4,9,x,5.6,_*-2,-4.4]]),A});u.push((_,A)=>p.forEach((E,C)=>{let P=C?i.legR:i.legL;E.rotation.y=Math.max(-.12,P.rotation.y*.5)+i.flow*.14+Math.sin(A*2+C)*.02})),an(e,_=>n(_,[[5.9,5.3,9,3159624,0,0,-5],[8.2,6,2.8,1315868,1.2,0,-11.6]])),Bt(e,_=>{e.arm(_,h,15789284),n(_,[[5.4,5.4,2.4,x,0,0,-9.6],[4.6,4.6,1,15789284,0,0,-11.4]])});let M=s(a,-1.4,0,17,.05,-.06,0);n(M,[[26,27,1.8,m,0,0,0],[27,24,1.2,2894388,0,0,-.6],[17,17.6,13,m,0,0,7],[17.6,18.2,3.2,9058976,0,0,2.4],[18.2,18.8,1.2,m,0,0,13.4],[1,3,10,5657702,8.7,4,8]]),e.stance([1.28,-.42],[-1.28,-.42]);let b=8017464,v=[1,-1].map(_=>{let A=e.grip(_>0?o:l,{up:1,x:0,z:-15.4,strike:"keep",carry:[0,0,_*.3]});n(A,[[9,1.2,1.2,b,0,0,-1],[1.2,8,1.2,b,0,0,-1.2],[1.6,1.6,1.6,14263872,0,0,-1]]);let E=s(c,0,0,0),C=s(E,0,0,0),P=2499630;e.pix(C,[" KKKKK ","KKKKKKK","KWKKKWK","KWKKKWK","KKKKKKK","KWKWKWK"," KWWWK "],{K:P,W:[16047359,1]},{k:1.15,d:6.4,x:0,z:13.4}),n(C,[[4,5,6,3420220,0,0,6],[.6,1.4,4,y,2.2,0,6.6,1]]);let k=[[0,3.4,8.4],[0,-3.4,8.4],[0,1.5,3],[0,-1.5,3]].map(([I,F,L],O)=>{let X=s(C,I,F,L);return n(X,[[1.7,1.7,O<2?5.4:4.6,P,0,0,-2.2],[2.2,2.2,1.6,O<2?P:1315868,.3,0,O<2?-5.4:-4.8]]),X});return{s:_,bar:A,q:E,bo:C,li:k}}),w=e.ropes(8,12611839,1),g=e.v3(0,0,0),f=e.v3(0,0,0);u.push((_,A)=>v.forEach((E,C)=>{e.at(E.bar,0,0,-1.6,g);let P=Math.max(1,g.z-31),k=A*2.6+C*1.9;E.q.position.set(g.x+3,g.y+E.s*1.5,P+Math.abs(Math.sin(k))*2.4),E.q.rotation.z=Math.sin(k*.5)*.4,E.bo.rotation.x=Math.sin(k)*.12,E.li[0].rotation.x=1.5+Math.sin(k)*.7,E.li[1].rotation.x=-1.5+Math.sin(k+1)*.7,E.li[2].rotation.y=Math.sin(k)*.8,E.li[3].rotation.y=-Math.sin(k)*.8,E.q.visible=E.bar.visible,[[0,0,17,0,0],[0,0,9,4,0],[0,0,9,-4,1],[0,0,3,0,2]].forEach((I,F)=>{e.at(E.bar,F===0?4:F===3?-4:0,F===1?3.6:F===2?-3.6:0,-1.6,g),F===0?e.at(E.bo,0,0,17.4,f):F===3?e.at(E.li[2],0,0,-2,f):e.at(E.li[F-1],0,0,-5,f),E.bar.visible?w.set(C*4+F,g,f,.5):w.set(C*4+F,g,g,.01)})}))},"Void Empress"(i,e){let{p:t,A:n,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=3420234,d=2367802,x=5393522,y=10123984,S=1578e4;e.eyes(10506456,12615920),n(r,[[8.6,11.4,9,h,0,0,23.4],[7.6,9.4,5,d,0,0,17],[1.2,6,4,S,4,0,27.4],[1.4,9.4,1.2,y,4.2,0,25],[1.2,1,8,y,4.4,0,20.6],[1.2,1.2,6,x,4.2,3,20.6],[1.2,1.2,6,x,4.2,-3,20.6],[8.6,10.4,1.4,y,0,0,14.6]]),e.robe({c:h,d,e:x,z:14.4,len:13.8,a:[9.6,12],b:[20,25],n:4,f:4472418,fw:5,fe:y,hem:6970520});for(let v of[1,-1]){let w=s(r,0,v*7.6,27.6);for(let g=0;g<5;g++)t(w,2.2,1.6,7.4-g*.7,g%2?6977704:5002884,3.4-g*2.2,v*(1.4+g*.2),2.6,0,v*-(.62+g*.08),(g-2)*.16);for(let g=0;g<4;g++)t(w,2,1.4,5,g%2?5002884:8293564,2.6-g*2,v*3.6,1,0,v*-1.05)}Bt(e,v=>{e.arm(v,h,S),n(v,[[4.8,4.8,1,y,0,0,-11.4],[4.7,1.2,9,x,0,0,-6]])});let m=s(a,-.4,0,16.4),p=8027796,M=11054276;n(m,[[20.6,21,2.6,p,0,0,0],[21,21.4,.9,M,0,0,1.2],[1.4,3.4,3.6,13648064,10.6,0,.8,1],[1.6,1.4,1.6,16761076,10.9,0,1.4,1]]);for(let[v,w,g,f]of[[9.6,0,13,2.6],[9,4.8,9.6,2.2],[9,-4.8,9.6,2.2],[7,9,11,2.2],[7,-9,11,2.2],[0,10,8,2.2],[0,-10,8,2.2],[-8,8,9,2.2],[-8,-8,9,2.2],[-10,0,9,2.4]])n(m,[[f,f,g*.55,p,v,w,1.2+g*.27],[f*.66,f*.66,g*.36,M,v*1.02,w*1.02,1.2+g*.7],[f*.36,f*.36,g*.2,15001848,v*1.04,w*1.04,1.2+g*.95]]);e.stance([.62,-1.02],[-.62,-1.02]);let b=[[3,23,38,1],[3,-23,38,1],[6,19,13,.68],[6,-19,13,.68]].map(([v,w,g,f],_)=>{let A=s(c,v,w,g),E=s(A,0,0,0);Gi(e,A,4.4*f,459790,0,0,0);for(let C=0;C<16;C++){let P=C*Math.PI/8;t(E,1.4*f,2.6*f,1.6*f,C%4?10113264:14725375,0,Math.cos(P)*6.4*f,Math.sin(P)*6.4*f,1,P+Math.PI/2)}for(let C=0;C<9;C++){let P=C*.7+.3;t(E,1*f,2.2*f,1*f,6961344,0,Math.cos(P)*(8.2+C*.16)*f,Math.sin(P)*(8.2+C*.16)*f,1,P+Math.PI/2)}return e.motes(A,6,(C,P,k)=>{let I=e.fr(P*.6+C/6),F=C*2.1+P*3;k.x=Math.sin(C)*2,k.y=Math.cos(F)*11*f*(1-I),k.z=Math.sin(F)*11*f*(1-I),k.s=1.5*f*(1-I)+.3,k.c=C%2?13144319:9064672}),{q:A,r:E,x:v,y:w,z:g}});u.push((v,w)=>{let g=v.atk||v.anim==="cast"?1.25:1;b.forEach((f,_)=>{f.q.position.set(f.x,f.y*(.96+.04*g),f.z+Math.sin(w*1.4+_*1.6)*1.8),f.q.scale.setScalar(g+Math.sin(w*3+_)*.04),f.r.rotation.x=w*(_%2?2.2:-2.2)})})},"Plague Doctor"(i,e){i.tone=[.9,.9];let{p:t,A:n,g:s,I:r,H:a,L:o,R:l,live:c}=e,u=4604728,h=3157542,d=6183498,x=14997684,y=3486510,S=4911216;e.eyes(3852378,7399568),Vn(e,u),n(r,[[1,1.2,13,h,5.2,0,21]]);for(let b=0;b<3;b++)t(r,.8,1.2,1.2,11046992,5.8,1.8,22-b*3);ys(e,u,h,{w:21,q:13.4}),n(r,[[11,17,3,d,0,0,29.6],[14,22,1.2,d,0,0,23.8]]),bn(e,6965806,14.8,{buckle:12633292}),n(r,[[5,4,6,6965806,2,8.6,11.8],[5.4,4.4,1.6,9069632,2,8.6,14.2],[1,1.6,1.6,14263872,4.8,8.6,12.6],[3,3,3.4,9069632,4.8,5,12]]),e.robe({c:u,d:h,e:d,z:14,len:9,a:[11.4,14.8],b:[14.4,18.4],n:2,rag:3,f:h,fw:3.4}),an(e,b=>n(b,[[5.8,5.2,6,3420714,0,0,-3.4]])),Wc(e,6965806,4862494),Bt(e,b=>{e.arm(b,u,4862494),n(b,[[5.6,5.6,1.6,h,0,0,-8.4],[5,5,4.4,6965806,0,0,-11],[5.4,5.4,1,9069632,0,0,-9.4]])});for(let b=0;b<9;b++){let v=6.6-b*.62,w=6.2-b*.52,g=10.4+b*1.75,f=6-b*b*.085;if(n(a,[[2.1,v,w,b>6?11048298:b%3===2?13944476:x,g,0,f],[2.1,.7,w+.3,11838586,g,0,f]]),b&&b<8&&b%2)for(let _ of[1,-1])t(a,.8,.5,1,8023114,g,_*(v/2+.1),f-.6)}for(let b of[1,-1])n(a,[[2,6,6,2762786,9.2,b*5,9],[1.6,4,4,3124812,10,b*5,9,1],[1,1.8,1.8,13172692,10.6,b*5+.7,9.6,1],[15,1.2,1.8,4862494,1.6,b*10,8]]);let m=s(a,-.6,0,15.8,.03,-.04,0);n(m,[[27,28,1.8,y,0,0,0],[17.4,18,9.4,y,0,0,5],[18,18.6,2.6,6969922,0,0,2.2],[18,18.6,1,2499615,0,0,9.6],[1.2,3.6,3,14263872,9.2,0,2.4],[1.4,1.8,1.4,6969922,9.4,0,2.4]]),e.stance([.3,-.98],[-.35,-.95]);let p=e.grip(l,{up:1,x:2,z:-15,strike:"blade"});n(p,[[2,2,7,13692120,0,0,1],[2.8,2.8,1,15269872,0,0,4.6],[6.4,6.4,6,3124812,0,0,-5.2,1],[7.4,5,4,S,0,0,-5.4,1],[5,7.4,4,S,0,0,-5.4,1],[5,5,1,11599808,0,0,-2.2,1],[1,1.8,2,15794164,3.6,1.2,-4,1]]),e.motes(p,8,(b,v,w)=>{let g=e.fr(v*.6+b/8);w.x=Math.sin(g*7+b)*1.8,w.y=Math.cos(g*6+b)*2.4,w.z=6+g*12,w.s=2*(1-g)+.4,w.c=b%2?7401616:3124812});let M=s(o,2.4,0,-15.4,0,1.2,0);n(M,[[2.6,2.6,8,12643536,0,0,-2],[2.8,2.8,4.4,3852378,0,0,-3.6,1],[3.4,3.4,1,10134190,0,0,2.2],[1,1,4,10134190,0,0,4.4],[3.2,3.2,1,10134190,0,0,6.4],[1.6,1.6,1.4,10134190,0,0,-6.8],[.7,.7,6,14739184,0,0,-10]])},"Mad Scientist"(i,e){let{p:t,A:n,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=14999768,d=12367530,x=3420730,y=5941472,S=11593983,m=15777840,p=12088378,M=9344414;e.eyes(7329535,10151167),Vn(e,4867408),n(r,[[1.2,4,12,15261904,4.9,0,21.4],[1.4,1.8,9,3824266,5.4,0,21.6],[1.4,2.8,2,3824266,5.4,0,26.6]]);for(let I of[1,-1])n(r,[[11.4,4.4,16.4,h,0,I*5.6,21],[1.6,2.8,9,16052972,5.9,I*3.9,24.6],[1,3,3,d,6,I*5.4,17]]);n(r,[[1.4,14.4,16.4,h,-5.6,0,21]]);let b=[1,-1].map(I=>{let F=s(r,0,I*4.6,13.6);return n(F,[[11.8,5.6,9.4,h,0,I*1,-4.2],[11.9,5.8,1.2,d,0,I*1,-8.4],[1,1,9,d,5.9,I*-1.4,-4.2],[1,3,2.6,d,6,I*1.4,-2]]),F}),v=s(r,-5.4,0,13.6);n(v,[[1.6,9,9.4,h,0,0,-4.2],[1.8,1,9.4,d,-.1,0,-4.2]]),u.push((I,F)=>{b.forEach((L,O)=>{let X=O?i.legR:i.legL;L.rotation.y=X.rotation.y*.45+i.flow*.1,L.rotation.x=(O?-1:1)*(.06+i.flow*.08+Math.sin(F*2+O)*.015)}),v.rotation.y=i.flow*.35+Math.sin(F*1.8)*.03}),an(e,I=>n(I,[[5.9,5.3,9,x,0,0,-5],[8.2,6,2.8,2761760,1.2,0,-11.6]])),Bt(e,I=>{e.arm(I,h,6965806),n(I,[[5.2,5.2,1.4,d,0,0,-9.6],[4.8,4.8,3.4,6965806,0,0,-11.8]])});for(let[I,F,L,O,X,U,Q,J]of[[-2,0,17.4,20,20,4,0,0],[-8.6,0,9,5,21,15,0,0],[2,0,20,8,10,7,0,-.3],[-3,5,21,7,6,9,-.35,-.5],[-3,-5,21,7,6,9,.35,-.5],[-8,0,21,7,8,9,0,-.8],[-9,7,17,6,6,10,-.7,-.7],[-9,-7,17,6,6,10,.7,-.7],[-5,10.6,14,8,5,9,-.8,-.2],[-5,-10.6,14,8,5,9,.8,-.2],[-8,11,8,6,4,8,-1,-.3],[-8,-11,8,6,4,8,1,-.3],[6,5.6,18.6,5,5,5,-.4,.1],[6,-5.6,18.6,5,5,5,.4,.1],[-12,0,13,5,10,9,0,-1]])t(a,O,X,U,(Math.abs(F)+L|0)%3?M:11844290,I,F,L,0,Q,J);for(let I of[1,-1])n(a,[[2,5.8,5.8,4864552,9.4,I*4.4,7],[1.4,4,4,y,10.4,I*4.4,7,1],[1,1.4,1.6,15794175,10.9,I*4.4+.8,8,1]]);n(a,[[1.4,3,1.2,4864552,10,0,7]]),n(r,[[5,13,12,5591116,-9,0,22],[1,11,3,3814964,-11.6,0,19],[.8,2,1.6,16732224,-11.9,3,19.2,1],[.8,2,1.6,5308272,-11.9,-3,19.2,1]]);for(let I of[1,-1]){for(let F=0;F<4;F++)t(r,4.4,4.4,1.2,F%2?p:14193740,-9.4,I*4.6,29+F*1.7);n(r,[[2,2,9,3814964,-9.4,I*4.6,31]]),Gi(e,r,2.6,S,-9.4,I*4.6,38,1)}e.stance([-.52,-1.1,0],[-.16,-1.02,0]);let w=e.grip(l,{up:1,strike:"blade",x:2,z:-13,carry:[-.5,-1.42,0],reach:24});n(w,[[4.4,4,11,y,0,0,-4],[4.8,2.4,12,3828376,.2,0,-3],[2.6,2.8,5,6965806,-3.2,0,1],[3.4,3.4,4,3817032,0,0,4],[2.8,2.8,12,6975608,0,0,-14],[1.4,1.4,8,S,2.4,0,-5,1]]);for(let I=0;I<4;I++)t(w,5.4,5.4,1.5,m,0,0,-10.6-I*2.5);n(w,[[4,4,2,16773280,0,0,-20.6,1],[2.4,2.4,2,16777215,0,0,-22,1]]),e.motes(w,8,(I,F,L)=>{let O=e.fr(F*3.2+I/8),X=I*2.4;L.x=Math.cos(X)*O*4.4,L.y=Math.sin(X)*O*4.4,L.z=-22.6-O*3,L.s=1.5*(1-O),L.c=I%2?16769120:16775376});let g=e.ropes(22,9100543,1),f=e.ropes(7,2763828,0),_=e.v3(0,0,0),A=e.v3(0,0,0),E=e.v3(0,0,0),C=[e.v3(0,0,0),e.v3(0,0,0)],P=[[-9.4,4.6,38],[-9.4,-4.6,38]],k=(I,F,L,O,X,U,Q)=>{C[0].copy(L);for(let J=0;J<F;J++){let ue=(J+1)/F,z=Math.floor(X*14)+J*7+U*31,N=J===F-1?0:Q;C[1].copy(L).lerp(O,ue),C[1].x+=(e.rnd(z)-.5)*N,C[1].y+=(e.rnd(z+5)-.5)*N,C[1].z+=(e.rnd(z+9)-.5)*N,g.set(I+J,C[0],C[1],.8),C[0].copy(C[1])}};u.push((I,F)=>{let L=Math.floor(F*14),O=X=>e.rnd(L+X*17)>.25;e.at(r,...P[0],_),e.at(r,...P[1],A),k(0,6,_,A,F,0,5);for(let X=0;X<2;X++){e.at(r,...P[X],_);let U=Math.floor(F*5)+X*9;if(E.set(_.x+(e.rnd(U)-.3)*12,_.y+(X?-1:1)*(8+e.rnd(U+3)*9),_.z-6+e.rnd(U+6)*16),O(X))k(6+X*8,8,_,E,F,X+1,5);else for(let Q=0;Q<8;Q++)g.set(6+X*8+Q,_,_,.01)}if(e.at(r,-7,-6.6,18,_),e.at(w,0,0,5.4,A),w.visible){C[0].copy(_);for(let X=0;X<7;X++){let U=(X+1)/7;C[1].copy(_).lerp(A,U),C[1].z-=Math.sin(U*Math.PI)*6,C[1].y-=Math.sin(U*Math.PI)*7,f.set(X,C[0],C[1],1.3),C[0].copy(C[1])}}else for(let X=0;X<7;X++)f.set(X,_,_,.01)})},"Demon Knight"(i,e){let{p:t,A:n,g:s,I:r,H:a,L:o,R:l,live:c}=e,u=3947076,h=5591646,d=2499628,x=16742944,y=16760912,S=11035182;e.eyes(16747050,16760928);for(let[M,b]of[[o,10.6],[l,-10.6]])M.position.y=b;n(r,[[10.6,15,15,u,0,0,21],[2,13,7.6,h,5.2,0,24.4],[2.4,1,7.6,S,5.4,0,24.4],[1.6,10,1,S,5.8,0,20.6],[1.8,.8,4,x,6.4,3.6,25,1,.4],[1.8,.8,3,x,6.4,4.8,23,1,-.6],[1.8,.8,5,x,6.4,-4,24.4,1,-.35],[1.8,.8,3,y,6.5,-3,22.6,1,.7],[1.8,9,2.2,h,4.8,0,18.4],[1.8,8,2.2,d,4.8,0,16]]),n(r,[[1.8,13,10,h,-5.4,0,23.6],[2,1,7,x,-5.6,0,24,1,.2],[2,.8,4,x,-5.6,3,22,1,-.5]]),bn(e,d,13.8,{w:16,buckle:S}),n(r,[[1.2,2,1.6,x,6.6,0,13.8,1]]);for(let M of[1,-1]){let b=s(r,0,M*5,12.6);n(b,[[11.6,6,4.6,h,0,M*1,-2],[11.8,6.2,1,S,0,M*1,-4.4],[10.6,5.4,3,u,0,M*1,-5.8]]),c.push(()=>{b.rotation.y=(M>0?i.legL:i.legR).rotation.y*.55,b.rotation.x=M*.06})}let m=s(r,6.4,0,12.6);n(m,[[1.2,4.6,8,6036504,0,0,-4],[1.3,2,2.4,6036504,0,0,-8.6]]),c.push(()=>{m.rotation.y=-Math.abs(i.legL.rotation.y)*.6}),an(e,M=>n(M,[[7,6.4,5,u,.2,0,-3],[8,5.4,3.8,h,.8,0,-6.2],[8.4,2,2,S,1,0,-6.2],[7,6.4,4,u,.2,0,-9.2],[7.4,.8,3,x,.4,1.4,-9.2,1],[9.2,7,3,h,1.2,0,-11.6],[9.4,7.2,.8,S,1.2,0,-12.7]])),Bt(e,(M,b)=>{e.arm(M,d,h,{w:5}),n(M,[[6.4,6.4,5,u,0,0,-8.8],[6.8,6.8,1,S,0,0,-6.6],[6.8,6.8,1,S,0,0,-11],[.8,1,4,x,3.4,.8,-8.8,1],[11,10.4,4.6,h,0,b*1.6,0],[9.6,9,2.4,u,0,b*1.8,3],[6.4,6,1.6,h,0,b*2,4.8],[11.4,10.8,1.2,S,0,b*1.6,-2.4],[1,.9,4.4,x,5.4,b*1.6,1,1,b*.5],[1,.9,3,y,5.5,b*3.4,.4,1,b*-.5]]),e.flame(M,-.6,b*2.4,5,{n:16,r:4.2,h:13,s:3.6,dy:b*.12})});for(let M of[1,-1]){let b=s(a,-.6,M*10.2,12,M*-.95,0,0);for(let v=0;v<7;v++){let w=5.4-v*.66;t(b,w,w,3.8,v<2?6964784:v<5?10120262:14203020,0,0,1.6),v<6&&t(b,w+.4,w+.4,.6,5913126,0,0,3),b=s(b,0,0,3.2,M*(v<1?-.1:v<4?.42:.06),-.03,0)}}n(a,[[2,20.8,1.4,S,9.4,0,13.4],[2,1.4,9,S,10,0,15.6]]),e.stance([.2,-.25],[-.25,-.4]);let p=e.grip(l,{x:2,carry:[-1.1,-.4,0],strike:"blade",reach:31});n(p,[[2.2,2.2,7,4862494,0,0,2.4],[3.2,3.2,2,S,0,0,6.6],[2.6,11,2,h,0,0,-1.8],[2.8,2,3.4,S,0,5.4,-2.4],[2.8,2,3.4,S,0,-5.4,-2.4],[1.8,5,24,15751704,0,0,-14.6,1],[2,2.6,24,16756800,0,0,-14.2,1],[2.1,1,20,16773296,0,0,-13,1],[1.8,3.4,3,16747050,0,0,-27.6,1],[1.8,1.6,2.6,16765040,0,0,-30,1]]),e.motes(p,22,(M,b,v)=>{let w=e.fr(b*1.6+M/22+e.rnd(M)*.3),g=-4-e.rnd(M+3)*24;v.x=Math.sin(M*3+b*4)*1.2,v.y=2+w*7,v.z=g-w*2,v.s=3.2*(1-w)*(.5+e.rnd(M+8)*.6)+.3,v.c=w<.3?16769152:w<.65?16748592:14170648})},"Gravity Weaver"(i,e){i.tone=[.82,.8];let{p:t,A:n,g:s,I:r,L:a,R:o,aura:l,live:c}=e,u=4600418,h=3022918,d=6703758,x=10510576,y=14729471,S=14198920;e.eyes(11563263,13672703),i.clear(i.legL,i.legR),Vn(e,u),n(r,[[1,4.6,14,h,5.1,0,21],[1.2,.8,14,x,5.4,2.6,21,1],[1.2,.8,14,x,5.4,-2.6,21,1],[1.8,3,3,15259903,6.2,0,24.6,1],[1.6,4.4,1.2,14263872,6,0,27],[1.6,1.4,3,14263872,6.1,0,27.6]]),ys(e,5586296,d,{w:22,q:13.4}),bn(e,9075352,15.2),e.robe({c:u,d:h,e:d,z:15,len:17,a:[11.4,14.8],b:[17,23],n:4,f:h,fw:5,fe:x,feg:1,hem:d,rag:2.4}),e.hood(u,d,{d:h}),Bt(e,M=>{e.arm(M,u,S),e.sleeve(M,u,{w:9.4,e:x,g:1}),n(M,[[7,7,3,h,0,0,-9]])}),e.stance([.72,-1.02],[-.72,-1.02]);let m=[];for(let M=0;M<8;M++){let b=s(l,0,0,0),v=1.6+e.rnd(M+2)*2.8;n(b,[[v*1.3,v,v,8022648,0,0,0],[v,v*1.3,v*.7,6049374,0,0,-.2],[v*.8,v*.8,v*1.3,9338506,0,0,0]]),m.push({q:b,a:M*.785,r:21+e.rnd(M)*6,z:8+e.rnd(M+7)*42})}let p=[[4,25,38,14718010,16760928,10510576,-.5],[4,-25,38,5929688,10537215,14708896,.45]].map(([M,b,v,w,g,f,_])=>{let A=s(l,M,b,v,_,0,0),E=s(A,0,0,0,0,.42,0);Gi(e,A,3,w,0,0,0,1),n(A,[[1,2,2,g,2.8,.6,1,1]]);for(let C=0;C<22;C++){let P=C*Math.PI/11;t(E,1.2,2.7,1.2,C%5?f:16777215,Math.sin(P)*4.6,Math.cos(P)*8.6,0,1,0,0,Math.atan2(-Math.sin(P)*8.6,-Math.cos(P)*4.6)+Math.PI/2)}return{q:A,o:E,y:b,z:v,k:_}});c.push((M,b)=>{!M.dead&&!(M.dash>=0)&&(i.root.position.z+=(5+Math.sin(b*1.8)*1.4)*(M.size||1.55)),m.forEach((v,w)=>{let g=v.a+b*.35;v.q.position.set(Math.cos(g)*v.r*.7,Math.sin(g)*v.r,v.z+Math.sin(b*1.1+w)*2.4),v.q.rotation.set(b*.6+w,b*.4+w,0)}),p.forEach((v,w)=>{v.q.position.z=v.z+Math.sin(b*1.3+w*2)*1.8,v.q.rotation.x=v.k+Math.sin(b*.7+w)*.1,v.o.rotation.x=Math.sin(b*.9+w)*.18})}),e.motes(l,12,(M,b,v)=>{let w=e.fr(b*.4+M/12),g=M*2.4+b*.6;v.x=Math.cos(g)*(6+M%3*3),v.y=Math.sin(g)*(8+M%4*3),v.z=-4+w*16,v.s=1.6*(1-w)+.3,v.c=M%3?x:y})},"Mecha Tyrant"(i,e){i.tone=[.64,.62];let{p:t,A:n,g:s,I:r,H:a,L:o,R:l,live:c}=e,u=10131084,h=7105124,d=10115636,x=3948100,y=16725028,S=16752768;e.eyes(16719904,16732224),i.clear(o,l,i.legL,i.legR),o.position.set(0,14,28),l.position.set(0,-14,28),i.legL.position.y=5.2,i.legR.position.y=-5.2,n(r,[[13,20,10,u,0,0,25],[13.6,1,10.4,h,0,0,25],[2,8,7.6,u,6.6,5.2,25.6],[2,8,7.6,u,6.6,-5.2,25.6],[2.3,2.6,2.2,d,6.7,6,23.4],[2.3,1.6,3,d,6.7,-7,27],[2.3,1,1,x,6.8,2.4,28.4],[2.3,1,1,x,6.8,-2.4,28.4],[10,12,7,x,0,0,17.6],[12,15.6,4,u,0,0,13.2],[12.4,4,2.4,d,0,4.6,12.6],[14,11,3,h,0,0,30.6]]);for(let p=0;p<4;p++)t(r,1.2,8.6-p*1,1.1,p%2?S:y,5.2,0,20.8-p*1.8,1);Gi(e,r,2.6,y,6.4,0,24.4,1),n(r,[[1.8,6.6,1,x,7.4,0,27.4],[1.8,6.6,1,x,7.4,0,21.4],[1.8,1,6.6,x,7.4,3.2,24.4],[1.8,1,6.6,x,7.4,-3.2,24.4]]);for(let p of[1,-1])n(r,[[2,2,8,12104874,1,p*6.6,18],[2.8,2.8,3,x,1,p*6.6,20.4]]);n(r,[[4.6,4.6,12,h,-5.6,8,35],[5.4,5.4,2,x,-5.6,8,41],[5,5,1.2,d,-5.6,8,36],[9,14,9,h,-8.6,0,25],[1,10,1,y,-13.2,0,27,1],[1,10,1,y,-13.2,0,24.6,1]]),e.motes(r,10,(p,M,b)=>{let v=e.fr(M*.6+p/10);b.x=-5.6-v*8+Math.sin(p*2+M)*1.4,b.y=8+Math.cos(p*3)*2*v,b.z=42+v*15,b.s=2+v*3.4*(1-v*.6),v>.8&&(b.s*=(1-v)*5),b.c=p%2?6052440:7828590}),n(a,[[2,16,3,h,9.4,0,11.6],[3,14,4,8289398,8.8,0,1.6],[1.4,10,1,x,10.6,0,2.2],[3.4,5,5,x,8.2,-4.4,7.2],[1.6,3.4,3.4,y,10.2,-4.4,7.2,1],[4,2,6,h,0,10.8,7],[4,2,6,h,0,-10.8,7],[1.2,1.2,7,x,-4,9.6,20],[1.8,1.8,1.8,y,-4,9.6,24,1]]),n(o,[[14,12,10,u,0,2.4,1.4],[11,9,2.4,u,0,2.6,7.4],[14.6,12.6,1.6,h,0,2.4,-3],[14.4,5,3.4,d,0,4,4],[2,2,5,h,3,5,9.6],[2,2,4,h,-3,5,9],[14.4,1.2,10,h,0,-1,1.4],[6,6,5,x,0,1.4,-6],[2,2,6,12104874,3.4,1.4,-6],[11,11,9,u,.6,1.8,-13.4],[11.6,11.6,1.6,d,.6,1.8,-9.8],[10.6,10.8,7,h,1.2,1.8,-20.6],[1,9.6,1,x,6.7,1.8,-19]]);for(let p=0;p<4;p++)t(o,3,2.2,4.4,u,6,-2.2+p*2.7,-22);n(o,[[4,3,4,u,3,-4.4,-19.4]]),n(l,[[12,10.6,9,u,0,-1.8,1],[9,8,2,u,0,-2,6.4],[12.6,11.2,1.4,h,0,-1.8,-3],[12.4,4,2.6,d,0,-3,-1],[1.8,1.8,5,13157562,2,-3,9],[1.8,1.8,4,13157562,-2,-4,8.4],[5.4,5.4,6,x,0,-1.2,-6],[1.8,1.8,6,12104874,-3,-1.2,-6],[8.6,8.6,6.4,u,0,-1.2,-11.6],[9,9,1.2,d,0,-1.2,-9.4],[6.4,6.4,3,x,.4,-1.2,-15.6]]),Gi(e,l,2.8,y,2.2,-1.2,-17,1);let m=[1,-1].map(p=>{let M=s(l,1,-1.2+p*3.6,-16);return n(M,[[3.6,2.8,5,h,0,p*1.4,-2],[3.2,2.6,5,u,.4,p*2.6,-6.4],[2.8,2.4,4,u,.8,p*1.4,-10],[2.2,2,3,14210250,1,p*-.6,-12.4]]),M});m.push((p=>(n(p,[[3,3,5,h,1.6,0,-2],[2.6,2.8,4,u,2.6,0,-6],[2.2,2,3,14210250,1.6,0,-9]]),p))(s(l,3.6,-1.2,-16))),c.push((p,M)=>{let b=p.anim==="attack"?.5-Math.sin(Math.min(1,p.q||0)*Math.PI)*.75:Math.sin(M*1.6)*.12+.1;m[0].rotation.x=b,m[1].rotation.x=-b,m[2].rotation.y=-b}),an(e,(p,M)=>n(p,[[9,8,5.4,u,0,0,-2],[6,5.4,2.4,x,0,0,-5.6],[2,2,5,12104874,-3.6,0,-6],[10,8.4,5.6,u,0,0,-8.8],[10.4,3.4,2.4,d,0,M*2,-8],[10.2,1,5.6,h,0,0,-8.8],[12.4,9.6,3,h,1.4,0,-11.8],[3,9.8,1.6,u,6.6,0,-11.6]])),e.stance([.2,-.18],[-.22,-.4])},"Chrono Thief"(i,e){i.tone=[.85,.82];let{p:t,A:n,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=3290174,d=2237484,x=4737880,y=16765024,S=16051416;e.eyes(3852378,7401632),Vn(e,h),n(r,[[1,1.2,13,d,5.1,0,21],[2,15,3.4,d,3.4,0,29]]);for(let v=0;v<7;v++)t(r,1.4,2.6,2.8,6965806,5.4,-5.4+v*1.8,27.4-v*1.9,0,.78),v<4&&t(r,1.4,2.6,2.8,6965806,5.4,5.4-v*1.8,27.4-v*1.9,0,-.78);n(r,[[1.8,3.6,3.6,14263872,6.1,.2,21.4],[1.9,1.8,1.8,d,6.3,.2,21.4],[1.8,2.6,2.6,14263872,6,5,26.6]]),bn(e,6965806,14.4,{buckle:14263872}),n(r,[[3,3.6,4,6965806,5,-5,13],[3.2,3.8,1.2,9069632,5,-5,14.8],[3,3.6,4,6965806,-1,7.6,12.6],[2,2.6,2.6,14263872,6,5,12.4],[1.4,1.4,1.4,S,7.2,5,12.4]]),an(e,v=>n(v,[[6,5.4,6,2763830,0,0,-3.4],[6.2,5.6,1,4862494,0,0,-4]])),Wc(e,6965806,4862494,{h:5.6}),Bt(e,(v,w)=>{e.arm(v,h,6965806),n(v,[[5.6,5.6,2.6,x,0,0,-1.4]])}),n(o,[[6.6,6.6,6.4,14263872,0,0,-9.4],[7,7,1.2,11041320,0,0,-6.6],[7,7,1.2,11041320,0,0,-12],[1.2,3.4,3.4,7329535,3.6,0,-9.4,1],[1.4,1.2,1.2,15794175,3.8,.7,-8.6,1],[5.2,5.2,3.4,14263872,.2,0,-13.8],[3.4,1.6,3.4,15779944,0,3.8,-9.4],[2,2,2,11041320,-3.6,0,-9.4]]),n(l,[[5.4,5.4,4,4862494,0,0,-10],[5.7,5.7,1,14263872,0,0,-8.2]]);for(let v of[1,-1])n(a,[[2,5.8,5.8,9071156,9.6,v*4.4,7],[1.4,4,4,3124842,10.6,v*4.4,7,1],[1,1.6,1.6,13696992,11.1,v*4.4+.8,8,1],[14,1.2,2,4862494,2,v*10.2,7]]);n(a,[[1.4,20.4,6,2369070,9.7,0,1.6]]);let m=s(r,-9.4,11.4,33,0,0,0);Xc(e,m,8.6,3,11041320,0,0,0),Xc(e,m,7.6,3.6,14263872,0,0,0),Xc(e,m,6,4.2,S,0,0,0);for(let v=0;v<12;v++){let w=v*Math.PI/6;t(m,4.6,v%3?.7:1.1,v%3?.7:1.4,3812380,0,Math.sin(w)*4.9,Math.cos(w)*4.9)}n(m,[[2,3,2.4,14263872,0,0,9.8],[1.4,4.4,1.2,14263872,0,0,11.4],[6,3,3,4862494,3,-4,-6]]);let p=[[1.2,3.2],[.8,4.6]].map(([v,w],g)=>{let f=s(m,0,0,0);return n(f,[[4.9+g*.3,v,w,2102284,0,0,w/2]]),f});n(m,[[5.6,1.4,1.4,11041320,0,0,0]]),e.stance([.15,-.3],[-.35,-1.15]);let M=e.grip(l,{strike:"keep",up:1,x:2,z:-15}),b=s(M,0,0,0);n(b,[[8.6,8.6,1.6,14263872,0,0,-7.4],[7,7,1,11041320,0,0,-6.2],[8.6,8.6,1.6,14263872,0,0,7.4],[7,7,1,11041320,0,0,6.2],[5.6,5.6,2.2,14218495,0,0,4.6],[4,4,1.8,14218495,0,0,2.6],[2,2,1.6,y,0,0,0,1],[4,4,1.8,y,0,0,-2.6,1],[5.6,5.6,2.2,y,0,0,-4.6,1],[3,3,1.4,16774336,0,0,2,1]]);for(let[v,w]of[[1,1],[1,-1],[-1,1],[-1,-1]])t(b,1,1,13,13146680,v*3.5,w*3.5,0);e.motes(M,12,(v,w,g)=>{let f=w*1.5+v*.524,_=e.fr(w*.4+v/12);g.x=Math.cos(f)*7.4,g.y=Math.sin(f)*7.4,g.z=2+_*22,g.s=1.5*(1-_)+.3,g.c=v%3?y:16774336}),u.push((v,w)=>{p[0].rotation.x=-w*.35,p[1].rotation.x=-w*2.1;let g=e.fr(w/6),f=g>.86?(g-.86)/.14:0;b.position.set(1,0,12.6+Math.sin(w*2)*1),b.rotation.set(0,f*f*(3-2*f)*Math.PI,w*.5)})},"Swarm Queen"(i,e){i.tone=[.62,.6];let{p:t,A:n,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=9067572,d=5912604,x=15253546,y=13145660,S=4876836,m=11591744;e.eyes(7331936,9105520),i.clear(o,l,i.legL,i.legR),i.veilO=.72,n(r,[[9,11.4,9,h,0,0,23.6],[10.4,14,4.6,y,0,0,27.6],[11,12,2,14725216,0,0,29.8],[1.4,7,5,y,4.8,0,24],[1.2,4.4,1.2,x,5,0,20.6],[1.2,4,1.2,d,5,0,19.2],[5.6,6.4,5,d,0,0,17.4],[8.6,10,4,h,0,0,14]]);for(let _=0;_<6;_++)t(r,2,2,2.4,_%2?y:14725216,5.4,-6+_*2.4,25.6);let p=s(r,-3,2,14,0,.62,-.2);[[8,8.6,3.2,x],[10.4,11,3.2,S],[12,12.6,3.4,x],[12,12.4,3.4,S],[10.4,10.6,3.2,x],[7.6,7.6,3,S],[4.4,4.4,3,x],[1.6,1.6,4,2759696]].forEach(([_,A,E,C],P)=>{t(p,_,A,E+.3,C,-P*.5,0,-1.6-P*3.1),P>0&&P<6&&t(p,_+.4,A*.4,1,P%2?m:16773280,-P*.5,0,-1-P*3.1)}),u.push((_,A)=>{p.rotation.y=.62+Math.sin(A*2.2)*.07+i.flow*.2,p.rotation.z=-.2+Math.sin(A*1.3)*.08});let M=[];for(let _ of[1,-1]){let A=s(r,-5.4,_*3.4,28),E=s(r,-5.4,_*3.4,22);[[1,4],[4,5.6],[8,7.4],[12,8.6],[16,9],[20,8.4],[24,6.6],[27,4]].forEach(([P,k])=>e.veil(A,.8,4.2,k,14208188,0,_*P,k*.18)),n(A,[[1.2,28,1.1,9073760,0,_*14,4.8],[1.2,20,.8,11049088,0,_*11,1]]);for(let P=0;P<5;P++)t(A,1.2,.7,5,11049088,0,_*(5+P*4.6),1.6,0,_*.4);[[1,3],[4,4.6],[8,6],[12,6.4],[15.4,4.6]].forEach(([P,k])=>e.veil(E,.8,4.2,k,14734532,0,_*P,0)),n(E,[[1.2,17,1,9073760,0,_*8.6,2.6],[1.2,12,.7,11049088,0,_*7,-.4]]),M.push({w:A,u:E,s:_})}u.push((_,A)=>M.forEach(E=>{let C=Math.sin(A*34),P=.55+i.flow*.3;E.w.rotation.set(E.s*(.34+C*.24*P),0,E.s*(-.34+C*.3*P)),E.u.rotation.set(E.s*(-.24-C*.2*P),0,E.s*(-.3-C*.26*P))}));let b=(_,A,E)=>n(_,[[3.2,3.2,6,A,0,0,-2.6],[4,4,2,d,0,0,-6],[2.6,2.6,6.4,A,.5,0,-9.4],[3.4,2.8,2,d,.8,0,-12.8],[1,1,2.6,2759696,1.8,.9,-14.6],[1,1,2.6,2759696,1.8,-.9,-14.6]]);Bt(e,_=>b(_,h));let v=[1,-1].map(_=>{let A=s(r,1.4,_*6,21.4);return b(A,8015402),A.scale.setScalar(.86),{q:A,s:_}});u.push((_,A)=>v.forEach(E=>{let C=E.s>0?i.armL:i.armR;E.q.rotation.set(E.s*(.75+Math.sin(A*1.9)*.05),C.rotation.y*.55-.35,0)})),an(e,_=>n(_,[[4.4,4.2,5.4,h,0,0,-2],[5,4.6,1.6,x,0,0,-4.8],[3,3,5,d,-1,0,-7.6],[3.4,3.2,1.4,h,-1.2,0,-10],[6.4,3.4,2,d,.8,0,-12],[2,1,1,2759696,4.6,1,-12.4],[2,1,1,2759696,4.6,-1,-12.4]]));let w=s(a,-.6,0,17.4);n(w,[[12,12.6,2.4,x,0,0,0],[12.4,13,.8,16773280,0,0,-.8],[1.2,2,2,13641784,6.4,0,.4,1]]);for(let[_,A]of[[6,0],[5.4,5],[5.4,-5],[0,6],[0,-6],[-5.4,5],[-5.4,-5],[-6,0]])n(w,[[1.9,1.9,_===6?5:3.6,x,_,A,_===6?3.4:2.8],[1.2,1.2,1.2,16774320,_,A,_===6?6.4:5]]);let g=[1,-1].map(_=>{let A=s(a,6.4,_*4,16);for(let E=0;E<6;E++)t(A,1.6-E*.1,1.6-E*.1,3.4,d,0,0,1.5),A=s(A,0,0,2.9,_*(E<2?-.22:.34),E<3?.1:.3,0);return n(A,[[2.2,2.2,2.2,3810320,0,0,.6]]),A});for(let _ of[1,-1])n(a,[[2.4,6,8,2775588,9.4,_*5,8.2],[1.8,4.6,6.4,7331936,10.6,_*5,8.6,1],[1,1.8,2,15794160,11.6,_*5+1,10.6,1],[3.4,2.2,4,d,10.6,_*2.2,.4],[2,1.4,2.4,3810320,11.6,_*1.4,-2]]);let f=[];for(let _=0;_<7;_++){let A=s(c,0,0,0),E=s(A,0,0,1.6);n(A,[[4.4,2.8,2.8,x,0,0,0],[1.1,3,3,2761752,.4,0,0],[1.1,3,3,2761752,-1.4,0,0],[1.4,2.2,2.2,2761752,2.6,0,0],[1,.7,.7,2761752,-2.8,0,0]]),n(E,[[1.8,6.4,.5,15267071,0,0,.4]]),f.push({q:A,w:E,i:_})}u.push((_,A)=>f.forEach(E=>{let C=E.i*.9+A*(.7+E.i%3*.14),P=20+E.i%3*5;E.q.position.set(Math.cos(C)*P*.75,Math.sin(C)*P,12+E.i*6.4+Math.sin(A*3+E.i*2)*2.4),E.q.rotation.z=C+Math.PI/2,E.w.rotation.x=Math.sin(A*50+E.i)*.5})),e.stance([.5,-.55],[-.5,-.55])},"Ice Archmage"(i,e){i.tone=[.96,.92];let{p:t,A:n,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=10931690,d=7315402,x=13953786,y=4881588,S=3826842,m=16055039,p=9099519,M=14214384;e.eyes(5818623,11069695),Vn(e,h),n(r,[[1.2,6,14,y,5,0,20.6],[1.4,1,14,S,5.2,0,20.6],[1.6,1.8,14,m,5.4,3.6,21],[1.6,1.8,14,m,5.4,-3.6,21]]),ys(e,x,m,{w:21,q:13.2}),bn(e,8034488,15,{buckle:m}),e.robe({c:h,d,e:x,z:14.6,len:13.4,a:[11.6,15],b:[16.4,21.6],n:3,f:y,fw:6,fe:m,hem:m}),n(r,[[1.6,1,10,p,7.6,1.6,8.4],[1.6,1,10,p,7.6,-1.6,8.4]]),an(e,f=>n(f,[[8.4,6.2,3,S,1,0,-11.6]])),e.hood(h,m,{d});for(let f of[1,-1])n(a,[[2,5.4,1.6,m,9.8,f*4.6,10,0,f*.12]]);let b=s(a,9.6,0,3.4,0,.34,0);n(b,[[2.6,13,4,m,0,0,0],[2.8,11.4,4.4,15003898,.2,0,-3.6],[2.8,9.4,4.4,m,.2,0,-7.2]]);let v=s(b,.2,0,-9);n(v,[[2.6,7,4,15003898,0,0,-1.6],[2.4,4.6,4,m,0,0,-5],[2,2.4,3,15003898,0,0,-7.8]]),n(b,[[1,1.2,9,12901614,1.6,2.6,-4],[1,1.2,9,12901614,1.6,-2.6,-4],[1.6,6.4,1.8,m,1.6,3.4,2.4,0,-.3],[1.6,6.4,1.8,m,1.6,-3.4,2.4,0,.3]]),u.push((f,_)=>{b.rotation.y=.34+Math.sin(_*1.8)*.03+i.flow*.12,v.rotation.y=Math.sin(_*1.8-.8)*.07+i.flow*.16}),Bt(e,f=>{e.arm(f,h,M),e.sleeve(f,h,{w:8.6,e:m,in:S})}),e.stance([.55,-1],[-.35,-.72]);let w=e.grip(l,{up:1,calm:1,carry:[.05,.05,0]});n(w,[[1.8,1.8,34,13163754,0,0,2],[2.2,2.2,4,10139856,.5,0,-6],[2.2,2.2,4,15003898,-.4,.3,6],[2.6,2.6,3,10139856,0,0,17.6],[1.6,1.6,7,13163754,0,2.6,21,0,-.5],[1.6,1.6,7,13163754,0,-2.6,21,0,.5],[1.4,1.4,6,13163754,0,4,26,0,.1],[1.4,1.4,6,13163754,0,-4,26,0,-.1]]),nl(e,w,4.6,13,8045808,12119295,0,0,28,1),nl(e,w,2.6,7,8045808,12119295,0,4.6,31,1),nl(e,w,2.6,7,8045808,12119295,0,-4.6,31,1),e.motes(w,9,(f,_,A)=>{let E=e.fr(_*.5+f/9),C=f*2.4+_;A.x=Math.cos(C)*(3+E*5),A.y=Math.sin(C)*(3+E*5),A.z=34-E*16,A.s=1.3*(1-E)+.3,A.c=f%2?16777215:p});let g=[[2,23,44,1],[6,20,31,.8],[-4,28,30,1.05],[1,-24,42,.7],[5,25,16,.6],[-8,12,56,.7]].map(([f,_,A,E],C)=>{let P=s(c,f,_,A);return nl(e,P,4*E,12*E,7915764,12644607,0,0,0,1),{q:P,x:f,y:_,z:A,i:C}});u.push((f,_)=>g.forEach(A=>{A.q.position.z=A.z+Math.sin(_*1.5+A.i*1.3)*1.8,A.q.rotation.set(Math.sin(A.i)*.35,0,_*.7+A.i)})),e.motes(a,10,(f,_,A)=>{let E=e.fr(_*.45+f/10*.4),C=e.fr(_*.45)<.75;A.x=12+E*13,A.y=Math.sin(f*2.4)*(1+E*4),A.z=3.4-E*2+Math.cos(f*3)*(1+E*2),A.s=C?1.6*(1-E)+.2:0,A.c=f%2?15399167:12117247})},"Deep Siren"(i,e){i.tone=[.8,.78];let{p:t,A:n,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=4437146,d=8839360,x=2913416,y=3951744,S=6584496,m=13920432,p=10110088;e.eyes(7331968,10551216),i.clear(o,l,i.legL,i.legR),n(r,[[8,11,10,h,0,0,23],[7.2,9.4,4,h,0,0,17],[1.8,4.6,4,m,4.2,2.8,24.2],[1.8,4.6,4,m,4.2,-2.8,24.2],[1.6,11.2,1.2,p,4,0,25.6],[1.4,5,7,d,3.8,0,18.6]]);for(let A=0;A<3;A++)for(let E of[1,-1])t(r,1,2.4,.8,x,3.2,E*4.6,21-A*1.8);n(r,[[1.4,1.4,1.4,16773280,4.6,0,28.4,1],[1,8,.8,15255664,4.3,0,28.8]]);let M=[];[[0,0,13,10.6,13],[.8,.2,10,11,13.4],[1.4,1.2,7,11,13],[1.2,3.2,4.6,10.6,12],[.2,6.4,3.4,9.8,11],[-1.4,10,3,9,10],[-3.4,13.6,3,8,9],[-5.8,16.8,3.4,7,8],[-8,19.4,4.8,6,6.8],[-9.6,21.2,7.2,5,5.6],[-10.2,22.2,10.4,4,4.4],[-10.2,22.6,13.6,3.2,3.4]].forEach(([A,E,C,P,k],I)=>{let F=s(r,A,E,C),L=I<3?h:I<6?3710100:I<9?x:y;if(t(F,P,k,I<4?4.2:Math.max(4,P*.72),L,0,0,0),t(F,P*.8,k*.8,I<4?4.6:Math.max(4.4,P*.9),L,0,0,0),I<9)for(let O=0;O<4;O++)t(F,1,1.9,1.2,I%2?d:I<5?6605996:5810356,P/2+.15,-k*.38+O*k*.25+I%2*.8,I<4?.6:.4);if(I===0||I===1)for(let O of[1,-1])n(F,[[6,1.2,4,m,-1,O*(k/2+.6),-.4,0,O*-.5],[3.4,1,3,p,-4,O*(k/2+1.4),-1.6,0,O*-.6]]);(I===5||I===8)&&n(F,[[4,1.2,5,m,0,0,P*.5+1.6]]),M.push({q:F,x:A,y:E,z:C})});let v=s(M[11].q,0,0,1.6);for(let A of[1,-1])[[2,6,y],[4.8,8,S],[7.8,9,y],[10.6,7.4,S],[13,4.6,m]].forEach(([E,C,P],k)=>t(v,1.3,2.9,C,P,-k*.2,A*E,C*.36+k*1));n(v,[[1.6,2,5,S,0,0,1]]),u.push((A,E)=>{let C=1+i.flow*2.2,P=1.6+i.flow*5;M.forEach((k,I)=>{let F=Math.max(0,I-2)/9;k.q.position.set(k.x-i.flow*F*9+Math.sin(E*P-I*.5)*F*1.2*C,k.y*(1-i.flow*.45)+Math.sin(E*P*.9-I*.55)*F*2.2*C,k.z+Math.max(0,Math.sin(E*P-I*.6))*F*1.2)}),v.rotation.set(Math.sin(E*P-5)*.3,Math.sin(E*P*.8)*.2-.2,.3)}),Bt(e,(A,E)=>{n(A,[[4,4,12.4,h,0,0,-6],[3.8,3.8,3.4,d,0,0,-13.6],[1.4,1.4,2.2,d,2,0,-13],[6,1.1,7,m,-3.6,E*1,-8.6,0,0,.3],[3.4,1,5,p,-6,E*1,-7],[4.3,4.3,1.2,15255664,0,0,-3.4]])});for(let[A,E,C]of[[7,6,m],[3.6,10,p],[0,13,m],[-3.6,11,p],[-7,8,m],[-9.6,5,p]])t(a,3.4,1.8,E,C,A-E*.14,0,16+E/2,0,0,-.12);n(a,[[18,20.4,2.4,3843212,-.4,0,17]]);let w=[1,-1].map(A=>{let E=s(a,-1,A*10,8);[[0,9,m],[2.2,8,S],[4.4,7.4,m],[6.6,5,p]].forEach(([C,P,k],I)=>t(E,1.3,2.5,P,k,-I*.9,A*(1+C),I*1.1));for(let C=0;C<3;C++)t(E,1.6,8,.8,y,-.8,A*4.4,-3+C*3.4,0,A*(.1+C*.16));return{q:E,s:A}});u.push((A,E)=>w.forEach(C=>{C.q.rotation.z=C.s*(-.3+Math.sin(E*2.4)*.12)})),n(a,[[1.6,8,1.4,1854024,9.6,0,2.2],[1.8,1.1,1.8,16777215,9.9,2.4,1.6],[1.8,1.1,1.8,16777215,9.9,-2.4,1.6],[1.8,1.1,1.4,16777215,9.9,0,2.8]]),e.stance([.32,-.35],[-.36,-.78]);let g=e.grip(l,{up:1,late:.2,carry:[.07,.04,0],reach:38}),f=10137800,_=13952244;n(g,[[1.7,1.7,44,8163498,0,0,1],[2.1,2.1,2,f,0,0,-6],[2.1,2.1,2,f,0,0,8],[2.4,2.4,3,f,0,0,21],[2,13.4,1.9,f,0,0,23.4],[1.8,1.8,12,f,0,0,29],[1.8,1.8,9,f,0,5.8,28],[1.8,1.8,9,f,0,-5.8,28],[1.3,3.4,1.8,_,0,0,35],[1.2,1.6,2.6,_,0,0,37],[1.3,3,1.8,_,0,5.8,32.6],[1.2,1.4,2.4,_,0,5.8,34.6],[1.3,3,1.8,_,0,-5.8,32.6],[1.2,1.4,2.4,_,0,-5.8,34.6],[2.4,2.4,2,7332032,0,0,26,1]]),e.motes(c,12,(A,E,C)=>{let P=e.fr(E*.35+A/12),k=A*2.4+E*.9;C.x=Math.cos(k)*(14+A%3*4),C.y=Math.sin(k)*(16+A%4*3),C.z=4+P*40,C.s=1.7*(1-P*.6),C.c=A%3?10154216:14745594})},"Ash Shaman"(i,e){let{p:t,A:n,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=11035966,d=9063982,x=3947072,y=5657436,S=14998724,m=11545632,p=6048314;e.eyes(16724e3,14688288),n(r,[[9.6,13.4,15,h,0,0,21],[1.2,5.4,3.8,12088392,4.6,3.2,25],[1.2,5.4,3.8,12088392,4.6,-3.2,25],[1.2,11.6,.8,d,4.7,0,22.8],[1.3,.8,10,d,4.7,0,20],[1.2,10,.8,d,4.7,0,19.6],[1.5,1,5,m,4.8,4.6,21,0,.5],[1.5,1,5,m,4.8,-4.6,21,0,-.5]]);for(let f=-2;f<=2;f++)n(r,[[1.2,1.1,2.8-Math.abs(f)*.3,S,5.9,f*2,27.4+Math.abs(f)*.5]]);n(r,[[1.3,10.6,.9,4862494,5.6,0,28.9]]);for(let f=0;f<2;f++)for(let _=0;_<18;_++){let A=_*Math.PI/9+f*.17,E=4+e.rnd(_*3+f)*2.6;t(r,3.4,3.4,E,(_+f)%3?x:y,Math.cos(A)*(6.4+f*1.6),Math.sin(A)*(9.4+f*1.4),28.4-f*2.2,0,-Math.sin(A)*.3,Math.cos(A)*.3)}n(r,[[11,17,3,x,0,0,29]]),bn(e,4862494,14.6,{w:14.8,d:11}),e.skull(r,6.8,0,14.2,1.2);for(let f of[1,-1])for(let _=0;_<3;_++)t(r,1.2,1.2,3.4-_*.5,S,5.8-_*.4,f*(4+_*1.5),12.2);let M=s(r,6,0,13);n(M,[[1.1,5.4,5,m,0,0,-2.6],[1.1,1.6,4.6,m,0,1.8,-6.6],[1.1,1.4,6,9052184,0,0,-7],[1.1,1.6,3.4,m,0,-1.8,-6.4]]);let b=s(r,-6,0,13);n(b,[[1.2,9,6,p,0,0,-3],[1.2,2.6,4,m,0,2,-7],[1.2,3,5,p,0,-2,-7.4]]),u.push((f,_)=>{let A=Math.abs(i.legL.rotation.y);M.rotation.y=-A*.7+Math.sin(_*2)*.03,b.rotation.y=A*.6+i.flow*.2});for(let f of[1,-1]){let _=s(r,0,f*5.6,13);for(let A=0;A<4;A++)t(_,2.5,2.4,6+e.rnd(A+f)*3.4,A%2?p:7232070,-4+A*2.6,f*1,-3.6);u.push(()=>{_.rotation.y=(f>0?i.legL:i.legR).rotation.y*.4})}an(e,f=>n(f,[[6,5.4,5,p,0,0,-2.6],[5.4,5,4.4,h,0,0,-7.4],[5.8,5.4,1.2,4862494,0,0,-9.6],[8,6,2.8,d,1,0,-11.8],[2,1.2,1.4,h,5,1.8,-12.2],[2,1.2,1.4,h,5,-1.8,-12.2],[2,1.2,1.4,h,5.2,0,-12.2]])),Bt(e,(f,_)=>{e.arm(f,h,d),n(f,[[5.2,5.2,3.4,x,0,0,-9.4],[5,5,1,4862494,0,0,-4.4],[5,1.2,1,m,0,0,-6.4]])});for(let f=0;f<4;f++){for(let _ of[1,-1])for(let A=0;A<4;A++)t(a,3.8,2.4,5+e.rnd(A*7+f*3+_)*3,(A+f)%3?x:y,-8.6+A*3.7,_*(10.5+e.rnd(A+f)*.8),15.4-f*4.4,0,_*.16);for(let _=0;_<6;_++)t(a,2.4,3.9,5+e.rnd(_*5+f)*3,(_+f)%3?x:y,-10.2-e.rnd(_*2+f)*.8,-9.4+_*3.8,15.4-f*4.4,0,0,.16)}for(let f=0;f<5;f++)t(a,17,3.8,2,f%2?x:y,-1.6,-8+f*4,18.2+e.rnd(f)*.8);for(let f of[1,-1]){let _=s(a,-1,f*9.4,13.4,f*-1.15,0,0);for(let A=0;A<7;A++){let E=4.6-A*.54;t(_,E,E,3.6,A<3?3812906:A<5?6048834:9074794,0,0,1.5),A<5&&t(_,E+.4,E+.4,.6,2366490,0,0,2.8),_=s(_,0,0,3,f*(A<2?.16:.36),-.03,0)}}n(a,[[2,15,2.4,S,9.6,0,13.4],[2.4,4,4,S,10,0,3.4],[2.6,1.6,1.6,2761760,10.2,0,4.4]]);for(let f of[1,-1])n(a,[[1.2,4.4,4.2,1840146,10,f*4.6,7],[1.2,2,2,16724e3,10.4,f*4.4,7,1],[1.4,1.2,5,m,10.2,f*1.6,13]]);for(let f=-2;f<=2;f++)t(a,1.6,1.3,2.4,S,10.2,f*1.9,.2);e.stance([.25,-.12],[-.38,-.72]);let v=e.grip(l,{up:1,calm:1,carry:[.06,.04,0]}),w=6966324,g=4994596;n(v,[[1.9,1.9,30,w,0,0,0],[2.3,2.3,5,g,.5,0,-6],[2.3,2.3,4,8544318,-.4,.3,6],[2.8,2.8,3,g,0,0,15],[1.8,1.8,8,w,0,3,18.6,0,-.5],[1.8,1.8,8,w,0,-3,18.6,0,.5],[1.6,1.6,7,g,0,4.4,24.6,0,.35],[1.6,1.6,7,g,0,-4.4,24.6,0,-.35],[1.6,1.6,6,w,2.6,0,19,0,0,.5],[1.4,2.6,1,m,1.6,0,12.6],[1,1,4,S,1.6,1.4,10.6],[1,1,3.4,S,1.6,-1.4,10.8]]),Gi(e,v,2.6,16756800,0,0,23,1),e.flame(v,0,0,22,{n:20,r:4.2,h:16,s:4}),e.motes(c,18,(f,_,A)=>{let E=e.fr(_*.45+f/18+e.rnd(f)*.3),C=f*2.4+_*.3;A.x=Math.cos(C)*(8+f%4*4)+Math.sin(_+f)*2*E,A.y=Math.sin(C)*(10+f%5*3.6),A.z=2+E*56,A.s=f%4===3?3*(1-E)+.6:1.5*(1-E)+.3,A.c=f%4===3?4867144:E<.4?16760912:16738848})},"Soul Forger"(i,e){let{p:t,A:n,g:s,I:r,H:a,L:o,R:l,live:c}=e,u=4211276,h=5658980,d=2632242,x=16751146,y=16766072,S=11037236;e.eyes(16769162,16760928);for(let[M,b]of[[o,11],[l,-11]])M.position.y=b;n(r,[[11,15.6,15,u,0,0,21],[2,14,8,h,5.4,0,24.4]]),e.pix(r,["AAAAAAAAAA ","AAAAAAAAAAA"," AAAAAAA   ","   AAAA    ","   AAAA    ","  AAAAAA   "," AAAAAAAA  "],{A:[x,1]},{x:6.5,y:0,z:23.8,k:1,d:.9}),e.pix(r,[" YYYYYY "],{Y:[y,1]},{x:7,y:.4,z:26.8,k:1,d:.6}),n(r,[[1.8,10,2.2,h,5,0,18.6],[1.9,6,.8,x,5.3,0,18.6,1],[1.8,9,2.2,d,5,0,16.2],[1.8,14,10,h,-5.6,0,23.6]]),e.pix(r,["O   O","OO OO"," OOO ","  O  ","  O  "," OOO "],{O:[x,1]},{x:-6.8,z:24,k:1.3,d:.7}),bn(e,d,14,{w:16.4,d:11.6,buckle:S}),n(r,[[1.2,2,1.6,y,6.7,0,14,1]]);let m=s(r,6.6,0,13);n(m,[[1.4,9,6,4862494,0,0,-3],[1.4,8,3,4862494,0,0,-7],[1.5,9.2,1,S,0,0,-.6]]),e.pix(m,["O O O","OOOOO"],{O:[x,1]},{x:.9,z:-4.6,k:1,d:.5}),c.push(()=>{m.rotation.y=-Math.abs(i.legL.rotation.y)*.65}),an(e,M=>n(M,[[7.2,6.6,5,u,.2,0,-3],[8.4,5.6,3.8,h,.8,0,-6.2],[.8,2.4,2.4,x,5.2,0,-6.2,1],[7.2,6.6,4,u,.2,0,-9.2],[7.6,6.9,.7,x,.2,0,-8,1],[9.6,7.4,3,h,1.2,0,-11.6],[9.8,7.6,.8,d,1.2,0,-12.8]])),Bt(e,(M,b)=>{e.arm(M,d,h,{w:5.4}),n(M,[[12,11,5,h,0,b*1.8,.4],[10.4,9.6,2.6,u,0,b*2,3.8],[7,6.4,1.4,h,0,b*2.2,5.6],[12.4,11.4,1,x,0,b*1.8,-2.4,1],[7,7,6,u,0,0,-9.4],[7.4,7.4,.9,x,0,0,-6.8,1],[7.4,7.4,.9,S,0,0,-12],[5.6,5.6,3.6,h,0,0,-14]]),e.pix(M,["O O","OOO"," O ","O O"],{O:[y,1]},{x:6.2,y:b*1.8,z:1.4,k:1,d:.6}),e.pix(M,["OO","O ","OO"],{O:[x,1]},{x:3.7,y:0,z:-9.4,k:1,d:.5})}),n(a,[[2,1.6,8,14193210,10.2,0,15.4],[19,2.2,2.6,14193210,-.4,0,19.6]]),e.stance([.2,-.55],[-.28,-.8]);let p=e.grip(l,{up:1,carry:[.16,-.12,0],reach:34});n(p,[[2.3,2.3,36,5001050,0,0,2],[3,3,2.4,S,0,0,-16],[2.8,2.8,1.4,S,0,0,-4],[2.8,2.8,1.4,S,0,0,4],[3.4,3.4,3,d,0,0,18],[11.4,17,10.4,u,0,0,25],[11.8,2.4,10.8,h,0,6.4,25],[11.8,2.4,10.8,h,0,-6.4,25],[12,5,5,x,0,0,25,1],[12.3,2.4,2.4,y,0,0,25,1],[9.4,1,8.4,x,0,8.7,25,1],[9.4,1,8.4,x,0,-8.7,25,1],[7,1.2,6,y,0,8.8,25,1],[7,1.2,6,y,0,-8.8,25,1],[7,7,1.4,S,0,0,30.6]]),e.motes(p,14,(M,b,v)=>{let w=e.fr(b*1.1+M/14+e.rnd(M)*.2),g=M%2?1:-1;v.x=Math.sin(M*2.4)*4,v.y=g*(8.6+w*3),v.z=26+w*13,v.s=(M%3?1.3:2.2)*(1-w)+.2,v.c=w<.35?16773296:w<.7?x:14176284})},"Mirror Jester"(i,e){let{p:t,A:n,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=3421247,d=2368558,x=12595328,y=9314400,S=15777840,m=15789284;e.eyes(14688304,16732256);for(let g of[1,-1]){let f=g>0?h:x,_=g>0?d:y;n(r,[[10,6.75,16,f,0,g*3.4,21],[1.2,1.8,1.8,g>0?x:h,5.1,g*3.6,24.6,0,.78],[1.2,1.8,1.8,g>0?x:h,5.1,g*3.6,19.4,0,.78],[10.2,1,16,_,0,g*6.5,21]])}for(let g=0;g<3;g++)t(r,1.2,1.5,1.5,S,5.6,0,25-g*3.6);bn(e,d,14.4,{buckle:S});for(let g=0;g<14;g++){let f=g*Math.PI/7,_=Math.cos(f)*7.4,A=Math.sin(f)*10.4,E=g%2?x:h;t(r,3.6,4,3.6,E,_,A,27.6),t(r,2,2,2.2,E,_*1.12,A*1.1,25),g%2===0&&t(r,1.4,1.4,1.4,S,_*1.18,A*1.14,23.4)}n(r,[[10,14,2.6,y,0,0,29.6]]);let p=[];for(let g=0;g<10;g++){let f=g*Math.PI/5+.31,_=s(r,Math.cos(f)*4.6,Math.sin(f)*6.4,13.6),A=g%2?h:x;n(_,[[3.2,3.6,3,A,0,0,-1.4],[2,2.2,2.4,A,0,0,-4],[1.2,1.2,1.2,S,0,0,-5.6]]),p.push({q:_,a:f})}u.push((g,f)=>p.forEach((_,A)=>{let E=i.flow*.3+.16+Math.sin(f*3+A)*.04;_.q.rotation.set(Math.sin(_.a)*E,-Math.cos(_.a)*E,0)})),i.clear(i.legL,i.legR),an(e,(g,f)=>{let _=f>0?h:x;n(g,[[5.6,5.2,11,_,0,0,-5.5],[1,2,2,f>0?x:h,2.6,0,-4,0,.78],[8,5.8,2.8,f>0?x:h,1.2,0,-11.8],[3,3.6,2.6,f>0?x:h,5.6,0,-10.6],[2,2.4,2.4,f>0?x:h,7,0,-8.8],[1.8,1.8,1.8,S,7.4,0,-7]])}),Bt(e,(g,f)=>{let _=f>0?h:x;e.arm(g,_,m),n(g,[[6,6,2.6,f>0?x:h,0,0,-1],[5.4,5.4,1.6,f>0?x:h,0,0,-9.8],[4.8,4.8,1,S,0,0,-11.2]])}),n(a,[[21,10.8,4.6,h,-.2,5.3,16.6],[21,10.8,4.6,x,-.2,-5.3,16.6],[16,8.6,3,h,-.4,4.2,20],[16,8.6,3,x,-.4,-4.2,20],[1.6,20,1.6,S,10,0,14.2],[5,21.4,12,d,-8.6,0,8]]);for(let g of[1,-1])n(a,[[10,1.4,10,g>0?h:x,-3.6,g*10.2,9]]);let M=[1,-1].map(g=>{let f=g>0?h:x,_=g>0?4868696:14702752,A=[],E=s(a,-.6,g*5.4,20.4,g*-.5,0,0);for(let C=0;C<7;C++){let P=9.4-C*1.05;t(E,P,P,4,C%2?_:f,0,0,1.4),A.push({q:E,r:g*(C?-.28-C*.035:-.5)}),E=s(E,0,0,3.2)}return Gi(e,E,2.3,S,0,0,1.4),n(E,[[4.8,1,.8,9071128,0,0,.8]]),{s:g,ch:A}});n(a,[[3,3,3,S,10.6,0,17.4]]),u.push((g,f)=>M.forEach(_=>_.ch.forEach((A,E)=>{A.q.rotation.x=A.r+Math.sin(f*(2.2+i.flow*7)-E*.55+_.s)*(.03+i.flow*.09),A.q.rotation.y=-i.flow*.07*E+Math.sin(f*1.7-E*.4)*.02})));let b=(g,f)=>{let _=[" W     ","WWW    ","WLWW   ","WLLWW  ","WWLLWW "," WWLLWW"," WWWLLW","  WWWWW","   WWW ","    W  "];e.pix(g,_,{W:11061468,L:[16055551,1]},{k:f,d:.9})},v=[[4,26,40,1.25],[2,-26,41,1.3],[7,23,12,.9],[7,-23,12,.8],[-6,14,55,.7],[-2,-30,24,.6]].map(([g,f,_,A],E)=>{let C=s(c,g,f,_);return b(C,A),{q:C,x:g,y:f,z:_,i:E}});u.push((g,f)=>v.forEach(_=>{_.q.position.z=_.z+Math.sin(f*1.4+_.i*1.7)*2,_.q.rotation.set(Math.sin(f*.8+_.i)*.4+_.i*.7,0,Math.sin(f*.9+_.i*1.3)*.8)})),e.stance([.62,-.98],[-.5,-.95]);let w=e.grip(l,{up:1,x:2.4,strike:"along",carry:[.2,.25,0],reach:18});n(w,[[1.9,1.9,5,y,0,0,-.4],[2.2,2.2,1.4,S,0,0,-3],[1.8,5,1.2,S,0,0,2.4],[1.1,2.8,9,13950184,0,0,7.4],[1.2,1.2,9,16777215,0,-.9,7.4],[1,1.8,2.6,13950184,0,-.5,13],[.9,.9,1.6,16777215,0,-.9,14.8]])},"Cyber Priest"(i,e){i.tone=[.85,.85];let{p:t,A:n,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=2895418,d=1842727,x=4079954,y=14176496,S=5959904,m=14221306;e.eyes(7332056,14745596,10506456,9105638),Vn(e,h),n(r,[[1.2,5.4,14,d,5,0,20.6],[1.5,1,14,y,5.4,3.2,20.6,1],[1.5,1,14,y,5.4,-3.2,20.6,1],[1,1,6,S,5.3,0,18,1],[10.3,.8,9,y,0,6.9,21,0],[10.3,.8,9,y,0,-6.9,21,0]]),e.pix(r,[" CCC ","C   C","C W C","C   C"," CCC "],{C:[S,1],W:[m,1]},{x:6,z:25,k:1.1,d:.9}),n(r,[[11,17,3,h,0,0,29],[11.4,17.6,.9,y,0,0,27.4,1]]),bn(e,d,14.2),n(r,[[1,4,1.4,S,5.8,0,14.2,1]]);let p=[1,-1].map(_=>{let A=s(r,0,_*4.4,13.6);return n(A,[[12,6.6,5,h,0,_*1.2,-2.2],[13,7.2,5,h,0,_*1.7,-6.6],[13.4,7.6,1,y,0,_*1.7,-9.2,1],[1.2,1,9.6,y,6.4,_*-2,-4.6,1],[.8,1,5,S,6.8,_*2.6,-5,1],[5,.8,1,S,-1,_*5.5,-5.4,1],[1,.8,3.4,S,1.6,_*5.5,-4,1]]),A});u.push((_,A)=>p.forEach((E,C)=>{let P=C?i.legR:i.legL;E.rotation.y=P.rotation.y*.45+i.flow*.12,E.rotation.x=(C?-1:1)*(.07+i.flow*.1+Math.sin(A*1.8+C)*.015)})),n(r,[[1.2,13,3,h,-5.8,0,22]]),e.pix(r,["N  N  N","N  N  N","NN N NN"," N N N "," NNNNN ","   N   ","   N   "],{N:[S,1]},{x:-6.4,z:20.6,k:1.5,d:.7,back:1}),an(e,_=>n(_,[[5.8,5.2,9,d,0,0,-5],[8.6,6.2,3,x,1.2,0,-11.4],[8.8,6.4,.9,S,1.2,0,-12.6,1],[1,6.4,.9,y,5.4,0,-10.8,1],[.8,1,5,S,3,0,-5.6,1]])),Bt(e,_=>{e.arm(_,h,2767428),e.sleeve(_,h,{w:8,e:y,g:1}),n(_,[[.8,1,6,S,2.4,0,-4,1],[4.2,4.2,.8,S,0,0,-14,1]])}),e.hood(h,y,{d,g:1}),n(a,[[1.2,1.2,5,S,9.7,2.4,9,1],[1.2,1.2,5,S,9.7,-2.4,9,1],[1.2,5.4,1.2,S,9.7,0,11.6,1],[1.2,1.2,3,S,9.7,0,3.4,1],[1.2,1.2,3,S,9.6,5,4.6,1],[1.2,1.2,3,S,9.6,-5,4.6,1]]),e.stance([.4,-.85],[-.5,-1.15]);let M=(_,A,E)=>{let C=A[0].length+4,P=A.length+4;e.veil(_,.4,C*E,P*E,1862248,-.3,0,0),n(_,[[.8,C*E,E,S,0,0,P*E/2,1],[.8,C*E,E,S,0,0,-P*E/2,1],[.8,E,P*E,S,0,C*E/2,0,1],[.8,E,P*E,S,0,-C*E/2,0,1]]),e.pix(_,A,{C:[S,1],W:[m,1]},{k:E,d:.8})};i.veilO=.5;let b=[[4,25,34,.95,["CC CCCC","       ","CCCC CC","       ","CC CC  ","       ","CCCCCC "]],[4,-25,40,1,["CWC  CC","CCC C  ","     CC","CC CCC ","C C    ","CCC CCC","  C  C "]]].map(([_,A,E,C,P],k)=>{let I=s(c,_,A,E,0,0,k?.35:-.35);return M(I,P,C),{q:I,z:E,i:k}}),v=[[6,23,52,["CCC","C C","C C","C C","CCC"]],[6,18,54,[" C ","CC "," C "," C ","CCC"]],[6,-20,56,[" C ","CC "," C "," C ","CCC"]],[6,24,14,["CCC","C C","C C","C C","CCC"]],[6,-24,18,[" C ","CC "," C "," C ","CCC"]]].map(([_,A,E,C],P)=>{let k=s(c,_,A,E);return e.pix(k,C,{C:[3850424,1]},{k:.9,d:.7}),{q:k,z:E,i:P}}),w=e.grip(l,{up:1,strike:"keep",x:2,z:-15}),g=s(w,0,0,10);n(g,[[2,3.4,10,m,0,0,0,1],[2,10,3.4,m,0,0,0,1],[1.4,4.6,11.2,S,0,0,0,1],[1.4,11.2,4.6,S,0,0,0,1]]);let f=s(g,0,0,0);for(let _=0;_<12;_++){let A=_*Math.PI/6;t(f,1,2.2,.9,_%3?S:y,0,Math.cos(A)*8.6,Math.sin(A)*8.6,1,A+Math.PI/2)}u.push((_,A)=>{g.position.z=10+Math.sin(A*2)*1,g.rotation.z=Math.sin(A*.9)*.5,f.rotation.x=A*1.2,b.forEach(E=>{E.q.position.z=E.z+Math.sin(A*1.3+E.i*2)*1.6}),v.forEach(E=>{E.q.position.z=E.z+e.fr(A*.25+E.i*.3)*9,E.q.visible=e.fr(A*1.7+E.i*.37)>.16})})}};var Kc=40*Math.PI/180,Xn=Math.sin(Kc),Vi=Math.cos(Kc),$r=Math.SQRT1_2,wn=[$r,-$r],$t=[-$r,-$r],gx=-Math.PI/4,xx=i=>i/Math.sqrt(Xn);function kf(i,e,t,n,s,r=4e3){let a=2*s/t,o=2*s/n,l=wn[0]*i+wn[1]*e,c=$t[0]*i+$t[1]*e;return[a*wn[0],a*wn[1],0,-a*l,o*$t[0]*Xn,o*$t[1]*Xn,o*Vi,-o*Xn*c,$t[0]*Vi/r,$t[1]*Vi/r,-Xn/r,-Vi*c/r,0,0,0,1]}function _x(i,e,t,n,s,r,a,o){let l=i-n,c=e-s;return{x:r/2+o*(l*wn[0]+c*wn[1]),y:a/2-o*((l*$t[0]+c*$t[1])*Xn+t*Vi)}}function yx(i,e,t,n,s,r,a,o=0){let l=(i-s/2)/a,c=(r/2-e)/a,u=(c-o*Vi)/Xn;return{x:t+l*wn[0]+u*$t[0],y:n+l*wn[1]+u*$t[1]}}function $c(i,e,t,n){return((i-t)*$t[0]+(e-n)*$t[1])*Vi}function vx(i,e,t){return(i/(2*t)+e/(2*t)/Xn)*$r}function Qc(i,e,t,n,s,r,a,o=60){let l=i-t,c=e-n,u=l*wn[0]+c*wn[1],h=(l*$t[0]+c*$t[1])*Xn;return Math.abs(u)<s/(2*a)+o&&h>-r/(2*a)-o-120&&h<r/(2*a)+o}var Gf=[$t[0]*Xn,$t[1]*Xn,Vi];var zt={skin:1578e4,hair:3811872,hat:7034176,band:3812384,coat:13808774,coatD:12098156,shirt:3752014,tie:9054762,legs:4866616,shoe:2106156,eye:1844272,gun:2763828},Mx=.28;function Sx(i,e=1){let{w:t,h:n,front:s,side:r,back:a,cx:o,sx:l,top:c,k:u}=i,h=(w,g,f)=>g>=0&&f>=0&&g<t&&f<n&&w[(f*t+g)*4+3]>100,d=(w,g,f)=>{let _=(f*t+g)*4;return w[_]<<16|w[_+1]<<8|w[_+2]},x=Math.ceil(t/e),y=Math.ceil(n/e),S=new Uint8Array(x*x*y),m=(w,g,f)=>S[(f*x+g)*x+w],p=w=>w*e+(e>>1);for(let w=0;w<y;w++)for(let g=0;g<x;g++)if(h(s,p(g),p(w)))for(let f=0;f<x;f++)h(r,p(f),p(w))&&(S[(w*x+f)*x+g]=1);let M=[],b=[],v=e*u;for(let w=0;w<y;w++)for(let g=0;g<x;g++)for(let f=0;f<x;f++){if(!m(f,g,w))continue;let _=g+1>=x||!m(f,g+1,w),A=g===0||!m(f,g-1,w),E=f===0||f+1>=x||!m(f-1,g,w)||!m(f+1,g,w),C=w===0||!m(f,g,w-1),P=w+1>=y||!m(f,g,w+1);if(!_&&!A&&!E&&!C&&!P)continue;let k=p(f),I=p(w),F=p(g),L=Math.round(2*o-k-1),O;_?O=d(s,k,I):A?O=h(a,L,I)?d(a,L,I):d(s,k,I):E&&!C&&F>=l-(i.face||0)?O=d(s,k,I):O=d(r,F,I),M.push((F-l)*u,(k-o)*u,(c-I)*u,O),b.push((_?1:0)|(A?2:0)|(f+1>=x||!m(f+1,g,w)?4:0)|(f===0||!m(f-1,g,w)?8:0)|(C?16:0)|(P?32:0))}return{list:M,size:v,seen:b}}function jc(i){let{w:e,h:t,front:n,ax:s,ay:r,k:a,z0:o}=i,l=[];for(let c=0;c<t;c++)for(let u=0;u<e;u++){let h=(c*e+u)*4;if(n[h+3]<=100)continue;let d=n[h]<<16|n[h+1]<<8|n[h+2];for(let x=-1;x<=1;x++)l.push((u-s)*a,x*a,o-(c-r)*a,d)}return{list:l,size:a}}var bx=.55,Vf=-.3,Hf=i=>{let e=new Dt({color:i});return e.onBeforeCompile=t=>Js(e,t),e};function wx(){let i=new Pt({color:16777215}),e={value:0};return i.userData.flash=e,i.onBeforeCompile=t=>{Js(i,t),t.uniforms.uFlash=e,t.fragmentShader=`uniform float uFlash;
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance+=diffuseColor.rgb*`+bx.toFixed(2)+"+vec3(uFlash);")},i}var Jc=_s(1,1,1);function ir(i,e){let t=e.list.length/4,n=wx(),s=new Cn(Jc,n,Math.max(1,t)),r=new mt,a=new Ce;for(let o=0;o<t;o++){let l=o*4;r.position.set(e.list[l],e.list[l+1],e.list[l+2]),r.scale.setScalar(e.size),r.updateMatrix(),s.setMatrixAt(o,r.matrix),a.setHex(e.list[l+3]),s.setColorAt(o,a)}return s.count=t,s.castShadow=!0,s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),i&&((i.vmats||(i.vmats=[])).push(n),(i.vmeshes||(i.vmeshes=[])).push(s)),s}var Hi=new WeakMap,ol=(i,e)=>{let t=Hi.get(i);return t||(t=Sx(i,e),Hi.set(i,t)),t};function Wf(i){let e=new Pt({color:i});return e.emissive.setHex(i).multiplyScalar(Mx),e.userData.base=e.emissive.clone(),e.onBeforeCompile=t=>Js(e,t),e}function sr(){let i=new Map,e=[],t=new Map,n=h=>(i.has(h)||i.set(h,Wf(h)),i.get(h)),s=h=>(t.has(h)||t.set(h,Hf(h)),t.get(h)),r=(h,d,x,y,S,m,p,M,b)=>{let v=_s(d,x,y);e.push(v);let w=new st(v,b?s(S):n(S));return w.position.set(m,p,M),w.castShadow=!b,h.add(w),w},a=new Ze,o=new Ze,l=new Ze;a.add(o),o.position.z=24,o.add(l),l.position.z=-24;let u={root:a,body:o,inner:l,part:r,limb:(h,d,x)=>{let y=new Ze;return y.position.set(h,d,x),l.add(y),y},mats:i,lean:0,wpn:null,wpnG:null,dispose(){e.forEach(h=>h.dispose()),i.forEach(h=>h.dispose()),t.forEach(h=>h.dispose()),(u.vmeshes||[]).forEach(h=>{h.material.dispose(),h.dispose()})}};return u}var wi=6965802,Zr=4861984,Hn=11055288,er=2763828,Df=14262826,Ax={knife:[[1.4,1,8,Hn,1,0,-19.5],[2,2,3,Zr,1,0,-15.5]],cane:[[1.6,1.6,16,2105900,1,0,-22],[3,3,2,Df,1,0,-14.5]],baton:[[2,2,12,2105900,1,0,-20]],pin:[[3,3,11,13148272,1,0,-20.5],[1.4,1.4,3,wi,1,0,-14],[1.4,1.4,3,wi,1,0,-27.5]],wrench:[[2,1.4,12,Hn,1,0,-20],[2,5,3,Hn,1,0,-27]],hook:[[1.6,1.6,14,5593696,1,0,-21],[1.6,4,1.6,5593696,1,1.6,-28]],torch:[[3,3,8,er,1,0,-18],[3.4,3.4,1.2,16774848,1,0,-22.6,1]],money:[[6,6,6,9075264,1,0,-19],[2,2,2,5917224,1,0,-15.4]],gavel:[[1.6,1.6,10,wi,1,0,-19],[3,7,3,Zr,1,0,-25]],bat:[[2.4,2.4,12,13146720,1,0,-20],[3.4,3.4,7,13146720,1,0,-28.5]],shovel:[[1.6,1.6,16,wi,1,0,-22],[1,6,7,Hn,1,0,-32.5]],cleaver:[[1.8,1.8,5,Zr,1,0,-16],[1.2,8,10,Hn,1,2.5,-23]],axe:[[2,2,16,11542560,1,0,-22],[1.2,8,6,Hn,1,3,-28]],pistol:[[3,2.4,9,er,1.2,0,-19],[4,2.4,2.6,er,3.4,0,-15.2]],wind:[[5.4,5.4,4.4,"wc",0,0,-14.4,1]],camera:[[5,4,4,er,1.5,0,-17],[1.5,2.5,2.5,7329535,4.2,0,-17,1]],tommy:[[3,2.4,13,er,1.2,0,-21],[4,4,4,er,1.2,0,-19],[2,2,3,wi,1.2,0,-14.5]],blaster:[[3.4,3,10,6975608,1.2,0,-19.5],[3,3,2,"wc",1.2,0,-25.5,1]],candle:[[2.4,2.4,6,15261904,1,0,-17],[1.6,1.6,2.4,"wc",1,0,-21.4,1]],book:[[6,2,8,"wc",2,0,-16],[6.2,1,7.4,15261904,2,1.2,-16]],flask:[[4,4,5,"wc",1.5,0,-17.5,1],[1.6,1.6,2.4,14210248,1.5,0,-14.6]],orb:[[5,5,5,"wc",1.5,0,-17.5,1]],sword:[[2.4,1.2,18,"wc",1,0,-23],[2,6,1.4,Zr,1,0,-14.6]],scythe:[[1.6,1.6,20,Zr,1,0,-24],[1,10,2,Hn,1,4,-34]],hammer:[[1.8,1.8,14,wi,1,0,-20],[6,9,6,8026752,1,0,-27]],trident:[[1.6,1.6,20,4885152,1,0,-24],[1,1,5,Hn,1,0,-36],[1,1,4,Hn,1,2.5,-35],[1,1,4,Hn,1,-2.5,-35]],staff:[[2,2,22,wi,1,0,-25],[3.4,3.4,3.4,"wc",1,0,-37.5,1]],bow:[[1.2,1.6,22,wi,2.5,0,-15],[1,1,22,15261904,1,0,-15]],spear:[[1.6,1.6,24,wi,1,0,-26],[2,2,4,Hn,1,0,-40]],censer:[[1,1,6,9079434,1,0,-17],[4,4,4,Df,1,0,-22]],herb:[[2,2,8,4160058,1,0,-18],[4,4,3,7323466,1,0,-23]],cards:[[3,1,4,15657696,2,0,-16],[3,1,4,10491928,2.4,1,-16.4]],medkit:[[6,3,5,15657696,1,0,-17],[1,1.2,3,13117480,2.6,0,-17]],shield:[[2,12,14,"wc",2.6,0,-10]]},Ex={wind:7334143,blaster:3852378,candle:10506456,book:5913210,flask:3852378,orb:10506456,sword:5913226,staff:7332e3,shield:6976648};function Tx(i,e){if(i.offA===e||(i.offA=e,i.alpha=void 0,i.offG&&(i.offG.parent.remove(i.offG),i.offG.traverse(s=>{s.isInstancedMesh&&(s.material.dispose(),s.dispose())}),i.offG=null),!e||!i.armL))return;let t=new Ze;(i.wpn==="shield"?i.armR:i.armL).add(t),i.offG=t;let n=Hi.get(e);n||(n=jc(e),Hi.set(e,n)),t.add(ir(null,n))}function ll(i,e,t,n){if(i.wpn===e&&i.wpnC===t&&i.wpnA===n)return;if(i.wpn=e,i.wpnC=t,i.wpnA=n,i.alpha=void 0,i.wpnG&&(i.wpnG.parent.remove(i.wpnG),i.wpnG.traverse(o=>{o.isMesh&&o.geometry!==Jc&&o.geometry.dispose(),o.isInstancedMesh&&(o.material.dispose(),o.dispose())})),i.wpnG=null,n){let o=new Ze;(e==="shield"?i.armL:i.armR).add(o),i.wpnG=o,e==="shield"&&(o.rotation.z=Math.PI/2,o.position.set(3,2,4));let l=Hi.get(n);l||(l=jc(n),Hi.set(n,l));let c=ir(null,l);o.add(c),i.wpnMat=c.material;return}let s=Ax[e];if(!s)return;let r=new Ze;(e==="shield"?i.armL:i.armR).add(r),i.wpnG=r;let a=t||Ex[e]||11055288;for(let o of s){let l=_s(o[0],o[1],o[2]),c=o[3]==="wc"?a:o[3],u=new st(l,o[7]?Hf(c):Wf(c));u.position.set(o[4],o[5],o[6]),u.castShadow=!o[7],o[7]||i.mats.set("w"+i.mats.size,u.material),r.add(u)}}function Cx(i){let e=sr(),{part:t,limb:n,inner:s}=e;e.legL=n(0,3.6,14),e.legR=n(0,-3.6,14);for(let o of[e.legL,e.legR])t(o,5.5,5,12,zt.legs,0,0,-6),t(o,8,6,3,zt.shoe,1.2,0,-12.5);t(s,10,14,7,zt.coatD,0,0,11.5),t(s,10,14,15,zt.coat,0,0,22.5),t(s,1,5,11,zt.shirt,5.2,0,23),t(s,1.2,1.8,8,zt.tie,5.6,0,22.5),t(s,10.6,14.6,1.6,zt.band,0,0,16),e.armL=n(0,9,29),e.armR=n(0,-9,29);for(let o of[e.armL,e.armR])t(o,4.6,4.6,13,zt.coat,0,0,-6.5),t(o,4,4,3,zt.skin,0,0,-14.3);let r=e.head=n(0,0,30.5);if(i&&i.head)return r.position.z=29.5,e.headTilt=Vf,r.add(ir(e,ol(i.head))),ll(e,"pistol"),e;t(r,14,14,13,zt.skin,0,0,6.5),t(r,6,14.4,6,zt.hair,-4.4,0,8),t(r,14.4,14.4,2,zt.hair,-.2,0,12.4),t(r,1,2.4,2.8,zt.eye,7.1,3.2,6.8),t(r,1,2.4,2.8,zt.eye,7.1,-3.2,6.8),t(r,1,3.2,.8,zt.hair,7.1,3.2,8.9),t(r,1,3.2,.8,zt.hair,7.1,-3.2,8.9),t(r,1,7,2.2,13146232,7.1,0,2.2),t(r,1,3,1,9062970,7.2,0,3.4);let a=new Ze;return a.position.set(-1.5,0,14),a.rotation.y=-.18,r.add(a),t(a,17,17,1.6,zt.hat,0,0,0),t(a,11.6,11.6,6,zt.hat,0,0,3.6),t(a,12,12,1.6,zt.band,0,0,1.4),t(a,11.6,4,1.4,5916210,0,0,6.6),ll(e,"pistol"),e}function Rx(){let i=new Ze,e={root:i,form:1,frames:new Map,vmats:[],vmeshes:[],dispose(){e.vmeshes.forEach(t=>{t.material.dispose(),t.dispose()})}};return e}function Ix(i,e){let t=i.frames.get(e);return t||(t=ir(i,ol(e,e.step||2)),i.root.add(t),i.frames.set(e,t)),t}var bt={navy:2502730,navyD:1581114,navyL:3424350,fur:4861984,furL:9071178,furD:2759184,boot:3810324,claw:15788760,eye:16764992,gold:15255900,nose:1052688};function Px(){let i=sr(),{part:e,limb:t,inner:n}=i;i.lean=.22,i.legL=t(0,4.2,15),i.legR=t(0,-4.2,15);for(let o of[i.legL,i.legR])e(o,6.5,6,8,bt.navyD,0,0,-4),e(o,5.5,5.5,6,bt.navy,-1.5,0,-10),e(o,9,6.5,3,bt.boot,1.8,0,-13.6);e(n,12,16,8,bt.navy,0,0,13),e(n,12,17,16,bt.navy,0,0,25),e(n,1,7,13,bt.furL,6.3,0,25),e(n,1.3,2,9,9054762,6.9,0,25),e(n,12.6,17.4,1.8,bt.navyD,0,0,18.5),e(n,4,12,5,bt.fur,-6,0,33);let s=new Ze;s.position.set(-6.5,0,15),s.rotation.y=.9,n.add(s),e(s,5,5,14,bt.fur,0,0,-6),e(s,4,4,5,bt.furL,0,0,-14),i.armL=t(0,11,32),i.armR=t(0,-11,32);for(let o of[i.armL,i.armR]){e(o,5.5,5.5,14,bt.navy,0,0,-7),e(o,5.5,5.5,4,bt.fur,0,0,-15.5);for(let l=-1;l<=1;l++)e(o,1,1.2,3.5,bt.claw,2.6,l*1.8,-19)}let r=i.head=t(1,0,33.5);e(r,13,13,12,bt.fur,0,0,6),e(r,8,8,6,bt.furL,9,0,3.5),e(r,2,3,2,bt.nose,13.2,0,5.6),e(r,6,7,1.6,bt.claw,9.5,0,1.2),e(r,1,2.2,2.2,bt.eye,6.6,3.2,8),e(r,1,2.2,2.2,bt.eye,6.6,-3.2,8),e(r,3,3,6,bt.fur,-2,4.6,14),e(r,3,3,6,bt.fur,-2,-4.6,14);let a=new Ze;return a.position.set(0,0,12.4),a.rotation.y=-.12,r.add(a),e(a,13.6,13.6,4,bt.navy,-1,0,1.6),e(a,6,12,1.2,1052696,6,0,0),e(a,1,3,3,bt.gold,5.9,0,2.4),i}var Wn=i=>i?parseInt(String(i).replace("#","").slice(0,6),16):0;function Lx(i,e,t){let n=sr(),s=Lf[e],r=s&&Pf(n,e+(t&&t.head?"":"-")),{part:a,limb:o,inner:l}=n,c=Wn(i.s)||1578e4,u=Wn(i.h)||3811872,h=Wn(i.t)||5592422,d=Wn(i.t2)||14540253,x=Wn(i.b)||3752014,y=Wn(i.f)||2106156,S=Wn(i.hc)||3355443,m=Wn(i.mc),p=Wn(i.wc),M=i.o||"shirt",b=M==="robe"||M==="dress",v=M==="coat";n.legL=o(0,3.6,13),n.legR=o(0,-3.6,13);for(let f of[n.legL,n.legR])a(f,5.5,5,11,b?h:x,0,0,-5.5),a(f,7.5,6,2.6,y,1,0,-11.7);if(!s){if(b?a(l,10,14,9,h,0,0,8.5):v&&a(l,10,14,6,h,0,0,11),a(l,10,13.5,16,h,0,0,21),M==="ribs")for(let f=0;f<4;f++)a(l,1,10,1.4,d,5.3,0,16+f*3.2);else M==="hivis"?(a(l,10.4,13.9,2,d,0,0,19),a(l,10.4,13.9,2,d,0,0,24),a(l,10.4,2,10,d,0,4,22),a(l,10.4,2,10,d,0,-4,22)):M==="falcon"?(a(l,1,9,7,d,5.3,0,23),a(l,1,3,3,15788248,5.6,0,25)):M==="suit"?(a(l,1,4,12,15657696,5.3,0,22),a(l,1.2,1.6,8,d,5.7,0,22.5)):M==="hoodie"?(a(l,1,8,4,d,5.3,0,17),a(l,6,15,4,h,-3,0,29.5)):M==="stripe2"?(a(l,10.4,13.9,2,d,0,0,20),a(l,10.4,13.9,2,d,0,0,24)):M==="vest"||M==="open"||v||b||M==="belt"||M==="sash"?a(l,1,4.5,13,d,5.3,0,21.5):a(l,1,8,4,d,5.3,0,25);a(l,10.6,14.1,1.6,M==="belt"||M==="sash"?d:2761760,0,0,14.5),i.cp&&a(l,1.6,13,17,Wn(i.cp),-5.8,0,20)}n.armL=o(0,8.8,28),n.armR=o(0,-8.8,28);let w=i.w==="fist"&&p;for(let f of[n.armL,n.armR])a(f,4.4,4.4,12,h,0,0,-6),a(f,4,4,3,w?p:c,0,0,-13.4);let g=n.head=o(0,0,29.5);if(t&&t.head)n.chibi=1,n.headTilt=Vf,s||g.add(ir(n,ol(t.head)));else{let f=i.hs==="bald",_=i.m==="void";a(g,13.5,13.5,12.5,_?c||1381918:c,0,0,6.2);let A=i.hat==="hood"||i.hat==="helm"||i.hat==="riot"||i.hat==="falcon"||i.hat==="fire";!f&&!A&&(a(g,13.9,13.9,2.2,u,-.2,0,12),a(g,5,13.9,7,u,-4.4,0,7.5),(i.hs==="long"||i.hs==="pony"||i.hs==="bun"||i.hs==="bob")&&a(g,4,i.hs==="bob"?14:9,i.hs==="long"?11:8,u,-7.6,0,i.hs==="long"?2:3.5));let E=P=>{a(g,1,2.2,2.6,P,6.85,3,7),a(g,1,2.2,2.6,P,6.85,-3,7)};if(i.m==="skull"){a(g,1,3.2,3.2,1381918,6.85,3,6.8),a(g,1,3.2,3.2,1381918,6.85,-3,6.8),a(g,1,1.6,1.6,1381918,6.85,0,3.6);for(let P=-1;P<=1;P++)a(g,1,1.4,1.6,2763314,6.85,P*2.6,1.2)}else if(i.m==="void"){let P=m||d||10506456;a(g,1,2.6,1.8,P,6.85,3,7,1),a(g,1,2.6,1.8,P,6.85,-3,7,1)}else i.m==="goggles"?(a(g,1.6,13.8,3.2,2763314,6.4,0,7.4),a(g,1.2,3.4,2.4,m||7329535,7.2,3,7.4,1),a(g,1.2,3.4,2.4,m||7329535,7.2,-3,7.4,1)):i.m==="glasses"?(E(1844272),a(g,1.2,11,1,2763314,7.1,0,8.4),a(g,1.2,3.2,3,10146024,7.2,3,7,1),a(g,1.2,3.2,3,10146024,7.2,-3,7,1)):i.m==="shade"?a(g,1.4,12,2.6,1052692,7,0,7.2):i.m==="falcon"?(a(g,1.4,12,3,1381918,7,0,7.4),a(g,1.2,2.2,2.6,m||7334143,7.6,2.6,7.4,1),a(g,1.2,2.2,2.6,m||7334143,7.6,-2.6,7.4,1),a(g,1.2,2,2,m||7334143,7.6,0,6,1)):i.m==="domino"?(a(g,1.2,11,2.6,m||2105900,7,0,7.2),E(15657696)):E(1844272);i.m==="bandana"&&a(g,1.2,13.8,4,m||2105900,6.6,0,2.6);let C=i.hat;if(C==="hood")a(g,15,15.5,4,S,-1,0,13.6),a(g,6,15.5,13,S,-5.4,0,6.4),a(g,9,2,11,S,1.8,7.3,6.2),a(g,9,2,11,S,1.8,-7.3,6.2);else if(C==="helm"||C==="riot")a(g,14.8,14.8,8,S,-.4,0,10.4),a(g,2,14.8,2,S,7,0,7),C==="riot"&&a(g,1,12,5,6976648,7.6,0,5.4);else if(C==="fire")a(g,15,15,5,S,-.4,0,14.6),a(g,4,16.4,1.6,S,-8,0,12.4),a(g,17,17,1.4,S,-.4,0,12.2),a(g,1,5,4,15251498,7.6,0,15);else if(C==="falcon")a(g,14.8,14.8,9,S,-.4,0,10.6),a(g,6,2,9,15657696,-3,7.8,15),a(g,6,2,9,15657696,-3,-7.8,15),a(g,4,2,5,15657696,-6.5,8.4,20),a(g,4,2,5,15657696,-6.5,-8.4,20);else if(C==="horn")a(g,3,3,6,S,0,5.6,15),a(g,3,3,6,S,0,-5.6,15),a(g,2.2,2.2,4,S,1.5,6.5,19.5),a(g,2.2,2.2,4,S,1.5,-6.5,19.5);else if(C==="antler")for(let P of[1,-1])a(g,2,2,7,S,-1,P*5,16),a(g,2,4,2,S,-1,P*7,19),a(g,2,2,5,S,-1,P*8.5,21.5),a(g,2,2,4,S,1.6,P*4.8,20);else C==="band"?a(g,14.2,14.2,2,S,0,0,10.6):C==="fedora"||C==="bowler"||C==="top"?(a(g,17,17,1.6,S,-1,0,13.2),a(g,11.6,11.6,C==="top"?10:6,S,-1,0,C==="top"?18.8:16.8),i.hb&&a(g,12,12,1.6,Wn(i.hb),-1,0,14.8)):C&&(a(g,14.6,14.6,4,S,-.5,0,14),(C==="cap"||C==="police"||C==="flat")&&a(g,6,12,1.2,S,6,0,12.4))}return s?(r.own(i.w,i.wv||i.w,i.w==="fist"?"fists":i.w),s(n,r),t&&t.head&&r.hull(g,ol(t.head),n.eyeCols),n.join(),n):(Nf[e]&&Nf[e](n,(f,..._)=>f===n.head&&n.chibi?null:a(f,..._),{S:c,T1:h,T2:d,HC:S,MC:m,WC:p}),ll(n,i.w,p),n)}var Nf={Patriot:(i,e,t)=>{e(i.inner,4,15,3,12066346,1,0,29.6),e(i.inner,1.4,6,3,14166570,5.4,0,27)},Cyborg:(i,e)=>{e(i.armR,5,5,6,10134702,0,0,-3),e(i.armL,5,5,6,10134702,0,0,-3),e(i.inner,1,4,4,7329535,5.4,0,24,1),e(i.head,1,2.6,2.6,16728128,7.1,-3,7.4,1)},Guardian:(i,e,t)=>{e(i.head,2,2,5,t.T2,-1,0,18.5),e(i.inner,4,16,3,t.T2,0,0,29.6)},Ranger:(i,e)=>{e(i.inner,3,4,13,6965802,-6.4,-3,24);for(let t=0;t<3;t++)e(i.inner,1,1,3,15261904,-6.4,-4.4+t*1.4,32)},Inventor:(i,e)=>{e(i.inner,4,10,10,6965802,-7,0,23),e(i.inner,2,2,6,10134702,-8,3,31)},Firefighter:(i,e)=>{e(i.inner,3,8,11,12103840,-6.6,0,23)},Exorcist:(i,e)=>{e(i.inner,1,1.6,8,15255900,5.5,0,23),e(i.inner,1,5,1.6,15255900,5.5,0,25)},Beastmaster:(i,e)=>{e(i.inner,6,15.5,3,9071178,0,0,29.5)},Sage:(i,e)=>{e(i.head,1.6,9,5,12105904,7,0,2)},Chronomancer:(i,e)=>{e(i.inner,1,4.4,4.4,15255900,5.5,0,25),e(i.inner,1.2,.6,1.8,2105900,5.8,0,25.6)},"Gravity Mage":(i,e)=>{e(i.inner,3,3,3,10506456,0,10,36,1),e(i.inner,3,3,3,10506456,0,-10,34,1)},Pyromancer:(i,e)=>{e(i.armL,3,3,3,16747050,0,0,-16.4,1),e(i.armR,3,3,3,16747050,0,0,-16.4,1)},Phantom:(i,e)=>{e(i.inner,1,6,6,7332e3,5.4,0,23,1)},Voidwalker:(i,e)=>{e(i.inner,1,6,6,6965976,5.4,0,23,1)},Illusionist:(i,e)=>{e(i.inner,1,1.6,3,10491928,5.7,0,27)},Gunslinger:(i,e)=>{for(let t of[-1,1])for(let n=0;n<5;n++)e(i.inner,1.2,2.2,2.2,3810840,5.2,t*(3.6-n*1.8),25.5-n*2.4),e(i.inner,1.3,1,1,13145642,5.8,t*(3.6-n*1.8),25.5-n*2.4);e(i.head,1.4,3,6,8010416,-6.4,1.5,8)}},il=2760986,Dx={sheep:[[4,3,6,il,-7,4,0,"walk"],[4,3,6,il,-7,-4,0,"walk2"],[4,3,6,il,7,4,0,"walk2"],[4,3,6,il,7,-4,0,"walk"],[22,13,11,15789280,0,0,6],[16,11,3,14867660,-2,0,17],[9,9,8,15789280,12,0,11],[1,2,2,1709606,16.6,2.4,15],[1,2,2,1709606,16.6,-2.4,15],[3,2,4,14209216,10,5.5,15],[3,2,4,14209216,10,-5.5,15]],hound:[[3,3,7,5913120,-7,3,0,"walk"],[3,3,7,5913120,-7,-3,0,"walk2"],[3,3,7,5913120,7,3,0,"walk2"],[3,3,7,5913120,7,-3,0,"walk"],[22,9,9,9070656,0,0,6],[9,8,8,9070656,12,0,11],[5,5,4,6965800,17.5,0,11],[1.6,2,2,1709606,20.2,0,13],[1,1.6,1.6,1709606,15.6,2.4,16],[1,1.6,1.6,1709606,15.6,-2.4,16],[3,2,5,5913120,10,4,17],[3,2,5,5913120,10,-4,17],[9,2.5,2.5,9070656,-15,0,13]],parcel:[[18,14,14,9070656,0,0,0],[18.4,2,14.4,13142576,0,0,-.2],[2,14.4,14.4,13142576,0,0,-.2],[18.6,14.6,1,4863268,0,0,14]],flag:[[3,3,40,4863268,0,0,0],[16,1.6,10,11022378,9.5,0,30,"glow"]],item:[[10,10,10,15778364,0,0,6,"bob"],[3.4,10.4,3.4,16774848,0,0,9,"bob",1]],totem:[[18,18,5,3814980,0,0,0],[14,14,34,5130842,0,0,0],[5,14.4,34,6972788,-4.6,0,0],[1,6,6,"rune",7.3,0,24,"bob",1],[1,6,6,"rune",-7.3,0,24,"bob",1]],shrine:[[32,22,14,6972788,0,0,0],[24,16,16,9078392,0,0,14],[12,12,3,3813424,0,0,30],[7,7,10,16747056,0,0,33,"flame",1],[3,3,7,16769152,0,0,35,"flame",1]],boat:[[44,18,9,12092991,0,0,1],[48,22,3,8016944,0,0,9],[3,3,16,4863268,0,0,11],[6,6,6,"lamp",0,0,25,"glow",1]],brazier:[[6,6,24,3814960,0,0,0],[16,16,5,5591114,0,0,24],[12,12,2,2761760,0,0,29],[9,9,8,16747056,0,0,30,"flame",1],[4,4,8,16769152,0,0,31,"flame",1]],canister:[[12,12,16,9426687,0,0,0],[12.4,12.4,3,2837091,0,0,5],[4,4,3,14217983,0,0,16]],purifier:[[14,14,19,12119154,0,0,0],[14.4,14.4,3,3164972,0,0,6],[4,4,3,15335384,0,0,19,0,1]],generator:[[44,30,30,"gen",0,0,0],[1,14,8,"genlight",22.2,0,12,"glow",1],[46,32,2,3423288,0,0,30]],egg:[[2,2,22,10924195,-19,0,0],[2,2,22,10924195,19,0,0],[40,1.4,1.4,10924195,0,0,20],[40,1.4,1.4,10924195,0,1,6],[9,9,14,15132360,-9,0,0,"glow"],[10,10,18,15658708,0,-1,2,"glow"],[9,9,14,15132360,9,0,0,"glow"],[4,4,4,13685944,0,0,20]],pillar:[[18,18,4,3108748,0,0,0],[15,15,22,5941448,0,0,4],[12,12,20,9426687,0,0,26],[7,7,14,13167871,0,0,46],[3,3,6,15268095,0,0,60,0,1]],pillarCracked:[[18,18,4,3108748,0,0,0],[15,15,22,5941448,0,0,4],[12,12,20,9426687,0,0,26],[7,7,14,13167871,0,0,46],[3,3,6,15268095,0,0,60,0,1],[1,2,20,16769658,7.6,0,18,0,1]],pillarDone:[[18,18,4,3099226,0,0,0],[10,12,5,5929612,-2,1,4],[4,5,3,9426687,5,-4,0]],lantern:[[4,4,6,3813408,0,0,0],[12,12,3,3813408,0,0,6],[10,10,14,6971472,0,0,9],[12,12,4,3813408,0,0,23],[4,4,3,3813408,0,0,27]],lanternLit:[[4,4,6,3813408,0,0,0],[12,12,3,3813408,0,0,6],[10,10,14,16769184,0,0,9,"flame",1],[12,12,4,3813408,0,0,23],[4,4,3,3813408,0,0,27]],sporeVent:[[24,16,10,6001265,0,0,0],[3,12,2,1522727,-8,0,10],[3,12,2,1522727,0,0,10],[3,12,2,1522727,8,0,10]],vent:[[28,18,13,"vent",0,0,0],[3,14,2,2505512,-9,0,13],[3,14,2,2505512,-3,0,13],[3,14,2,2505512,3,0,13],[3,14,2,2505512,9,0,13]],coil:[[28,20,14,"coil",0,0,0],[8,8,14,"coil",0,0,14],[12,12,2,5917240,0,0,28]],coilReady:[[28,20,14,13957375,0,0,0],[8,8,14,13957375,0,0,14],[12,12,4,10808063,0,0,28,"glow",1]],scrap:[[20,14,14,10191460,0,0,0],[21,1,1.6,16764800,0,-7.2,4],[21,1,1.6,16764800,0,-7.2,10],[3,3,3,6969928,-6,0,14],[4,2,2,16764800,4,2,14]],spring:[[36,20,3,3828346,0,0,0],[30,15,1,9431295,0,0,3,"glow",1],[6,6,4,5929600,-17,-8,0],[5,5,3,5929600,16,7,0]],lootGold:[[8,8,2,13146666,0,0,0,"bob"],[8,8,2,15255900,1,1,2,"bob"],[8,8,2,16178296,-1,0,4,"bob",1],[3,3,1,16774848,0,0,6,"bob",1]],lootPotion:[[7,7,8,14170682,0,0,2,"bob",1],[8,8,2,11020842,0,0,1,"bob"],[3,3,4,15261904,0,0,10,"bob"],[3.6,3.6,1.6,9071168,0,0,14,"bob"]],lootFast:[[9,4,4,4885216,0,0,4,"bob",1],[4.6,4.4,4.4,15266047,2.4,0,3.8,"bob"]],lootMagic:[[9,4,4,10115800,0,0,4,"bob",1],[4.6,4.4,4.4,15788287,2.4,0,3.8,"bob"]],lootStamina:[[7,7,8,8110666,0,0,2,"bob",1],[3,3,4,15261904,0,0,10,"bob"],[3.6,3.6,1.6,9071168,0,0,14,"bob"]],lootGem:[[6,6,6,"gem",0,0,6,"bob",1],[8,8,3,"gem",0,0,7.5,"bob",1],[4,4,3,"gem",0,0,12,"bob",1],[3,3,3,"gem",0,0,3,"bob",1]],plate:[[48,24,2,"plate",0,0,0],[50,1.4,2.4,14602922,0,-12,0],[50,1.4,2.4,14602922,0,12,0],[1.4,24,2.4,14602922,-24.5,0,0],[1.4,24,2.4,14602922,24.5,0,0]]};function Nx(){let i=sr(),{part:e,inner:t}=i;i.prop=1,i.sheep=1,i.inner.position.z=0,i.body.position.z=0,i.face=null,i.ph=0,i.last=null,i.lastT=null;let n=15789280,s=16315626,r=14735558,a=3812904,o=1314832;i.legs=[];for(let[c,u,h]of[[6,4,0],[6,-4,Math.PI],[-6,4,Math.PI],[-6,-4,0]]){let d=new Ze;d.position.set(c,u,8),t.add(d),e(d,3,3,7,a,0,0,-3.5),e(d,3.4,3.4,1.6,o,0,0,-7.2),i.legs.push({g:d,ph:h})}let l=new Ze;t.add(l),i.wool=l,e(l,22,14,10,n,0,0,13),e(l,18,15,3,s,0,0,19),e(l,20,12,2,r,0,0,8.4);for(let[c,u,h,d]of[[-7,-5,18,5],[0,5,19,5],[7,-4,18.5,5],[-3,0,20.5,6],[5,3,20,4],[-9,4,15,5],[9,5,15,4],[-9,-6,13,4],[8,-7,13,4],[0,-7.5,14,5],[0,7.5,13,5]])e(l,d,d,d*.8,(c+u)%2?s:n,c,u,h);i.tail=new Ze,i.tail.position.set(-11.5,0,15),l.add(i.tail),e(i.tail,4,4,4,s,-1.5,0,0),i.head=new Ze,i.head.position.set(11,0,15),t.add(i.head),e(i.head,8,8,8,a,4,0,1),e(i.head,8,9,3.4,n,2.6,0,5.6),e(i.head,4,6,2,s,1,0,7.6),i.ears=[];for(let c of[1,-1]){let u=new Ze;u.position.set(2,c*4.6,3.5),i.head.add(u),e(u,2,4,1.6,a,0,c*1.8,0),e(u,1.2,2.4,.6,12094074,.4,c*1.8,.6),i.ears.push({e:u,sy:c})}for(let c of[1,-1])e(i.head,1,1.8,1.8,1052688,8.2,c*2.2,2.6),e(i.head,.6,.8,.8,16777215,8.6,c*2.6,3.2,1);return e(i.head,1,3.4,1.6,6965824,8.3,0,-1.4),i}function Ux(i,e,t){let n=i.lastT===null?0:Math.min(.1,Math.max(0,t-i.lastT));i.lastT=t;let s=i.last?Math.hypot(e.x-i.last.x,e.y-i.last.y)/Math.max(n,.001):0;i.last={x:e.x,y:e.y};let r=e.moving&&s>2,a=e.face||0;i.face===null&&(i.face=a);let o=a-i.face;o=Math.atan2(Math.sin(o),Math.cos(o)),i.face+=o*Math.min(1,n*8),i.root.position.set(e.x,e.y,e.z||0),i.root.rotation.z=i.face,i.root.scale.setScalar(e.size||1),i.ph+=n*(r?Math.min(16,4+s*.12):0);let l=i.ph,c=r?Math.sin(l):0;for(let x of i.legs)x.g.rotation.y=r?Math.sin(l+x.ph)*.75:0;i.wool.position.z=r?Math.abs(Math.sin(l))*1.4:Math.sin(t*2.2)*.25,i.wool.rotation.x=r?Math.sin(l)*.04:0;let u=!r&&Math.sin(t*.55+e.x*.01)>.35,h=u?Math.sin(t*9)*.06:0,d=r?Math.sin(l*2)*.08:u?.75+h:Math.sin(t*1.3)*.05;i.head.rotation.y+=(d-i.head.rotation.y)*Math.min(1,n*6),i.head.position.z=15+(u?-2:0),i.head.rotation.z=r?0:Math.sin(t*.8+e.y*.01)*.25,i.tail.rotation.z=Math.sin(t*(r?14:5))*(r?.6:.3);for(let{e:x,sy:y}of i.ears)x.rotation.x=y*(.25+Math.max(0,Math.sin(t*3.1+y))*.25)}function Fx(i){let e=new Ze,t={root:e,lootWpn:1,vmeshes:[],vmats:[],dispose(){t.vmeshes.forEach(n=>{n.material.dispose(),n.dispose()})}};if(i){let n=Hi.get(i);n||(n=jc(i),Hi.set(i,n));let s=new Ze;s.rotation.x=Math.PI/2,s.position.z=12;let r=ir(t,n);s.add(r),e.add(s),t.spin=s}return t}function Ox(i,e){if(i==="sheep")return Nx();let t=sr(),n=[];t.prop=1,t.inner.position.z=0,t.body.position.z=0;for(let s of Dx[i]||[]){let r=typeof s[3]=="string"?e&&e[s[3]]||8947848:s[3],a=t.part(t.inner,s[0],s[1],s[2],r,s[4],s[5],s[6]+s[2]/2,s[8]);s[7]&&n.push([a,s[7],a.position.z,a.rotation.z])}return t.anims=n,t}function Bx(i,e,t){if(i.sheep){Ux(i,e,t);return}i.root.position.set(e.x,e.y,e.z||0),i.root.rotation.z=e.face||0,i.root.scale.setScalar(e.size||1);for(let[n,s,r]of i.anims)if(s==="bob")n.position.z=r+Math.sin(t*3+e.x)*2.5,n.rotation.z=t*1.6;else if(s==="flame")n.scale.set(1,1,.8+.35*Math.abs(Math.sin(t*14+e.x)));else if(s==="glow"){let a=.85+.15*Math.sin(t*4);n.scale.set(a,a,a)}else(s==="walk"||s==="walk2")&&(n.rotation.y=e.moving?Math.sin(t*12)*(s==="walk"?.6:-.6):0)}var vs={w:210,d:170,wall:54,course:6,doorW:56,doorH:42,stations:[{k:"shop",x:62,y:-22,label:"Shop",col:14700602},{k:"weapons",x:-62,y:26,label:"Weapons",col:13160664},{k:"gym",x:70,y:56,label:"Training",col:7327855},{k:"save",x:22,y:-56,label:"Save progress",col:4885216}],spawn:{x:60,y:30},bed:{x:-78,y:-50},hearth:-34},zx={shop:[[7,7,8,14170682,0,0,0,1],[8,8,2,11020842,0,0,-4],[3,3,4,15261904,0,0,6],[3.6,3.6,1.6,9071168,0,0,8.6],[2,7.4,2,16751242,0,0,1,1]],weapons:[[2.4,1.4,16,13160664,0,0,3,1],[1,1.6,13,16777215,0,0,4,1],[9,2.4,1.8,14262826,0,0,-5.6],[2,2,5,6965802,0,0,-9],[2.8,2.8,2,14262826,0,0,-12.4]],gym:[[14,1.8,1.8,11055288,0,0,0],[3,6,6,3816004,-6,0,0],[3,6,6,3816004,6,0,0],[1.6,7,7,5592414,-8.4,0,0],[1.6,7,7,5592414,8.4,0,0]],save:[[12,2,12,2775712,0,0,0],[6,2.2,4,13160664,0,0,3.6],[2,2.4,3,2775712,1.4,0,3.6],[8,2.2,4.4,15789280,0,0,-3.2],[6,2.4,.8,6982320,0,0,-2.6],[1.6,2.2,1.6,1718896,-5,0,5]]};function kx(){let i=sr(),{part:e,inner:t}=i;i.house=1,i.inner.position.z=0,i.body.position.z=0,i.doorA=0,i.roofK=0,i.lastT=null;let{w:n,d:s,wall:r,course:a,doorW:o,doorH:l}=vs,c=n/2,u=s/2,h=[8016944,6965802,8543286],d=4861984,x=new Ze,y=new Ze,S=new Ze,m=new Ze;t.add(x,y,S),i.front=y,i.roof=S,i.door=m;for(let g=0;g<8;g++)e(t,n-4,(s-4)/8,1,g%2?10122312:9071168,0,-u+2+(g+.5)*(s-4)/8,.5);e(t,64,44,.6,9056304,0,8,1.3),e(t,54,34,.7,13148240,0,8,1.6),e(t,44,24,.8,9056304,0,8,1.9);for(let g=0;g<r/a;g++){let f=g*a+a/2,_=h[g%3];if(e(x,n,4,a-.4,_,0,-u+2,f),e(x,4,s,a-.4,_,-c+2,0,f),e(y,4,s,a-.4,_,c-2,0,f),f>l)e(y,n,4,a-.4,_,0,u-2,f);else{let A=(n-o)/2;e(y,A,4,a-.4,_,-c+A/2,u-2,f),e(y,A,4,a-.4,_,c-A/2,u-2,f)}}for(let[g,f,_]of[[-c,-u,x],[c,-u,x],[-c,u,x],[c,u,y]])e(_,7,7,r+2,d,g+(g<0?3.5:-3.5),f+(f<0?3.5:-3.5),(r+2)/2);e(y,4,6,l+2,d,-o/2-2,u-2,(l+2)/2),e(y,4,6,l+2,d,o/2+2,u-2,(l+2)/2),e(y,o+8,6,3,d,0,u-2,l+1.5);for(let[g,f,_,A,E]of[[-56,-u,18,1.2,x],[64,-u,18,1.2,x],[-c,-6,1.2,16,x],[c,-50,1.2,16,y],[c,14,1.2,16,y]])E&&(e(E,_,A,12,16769184,g+(A>_?g<0?.2:-.2:0),f+(_>A?.2:0),26,1),e(E,_?_+4:2,A?A+4:2,2,4861984,g,f,19));m.position.set(-o/2,u-2,0),y.add(m),e(m,o,2.4,l,5913118,o/2,0,l/2);for(let g=0;g<Math.floor(o/7)-1;g++)e(m,1,2.8,l-2,4861462,6+g*7,0,l/2);e(m,o-2,2.8,1.6,3810322,o/2,0,l*.3),e(m,o-2,2.8,1.6,3810322,o/2,0,l*.75),e(m,2,3.6,2.4,14262826,o-4,0,l/2),e(y,o+16,1.6,9,6045218,0,u+.4,l+8),e(y,o+18,1.8,1.4,8016948,0,u+.5,l+13),e(y,4,4,5,16765056,o/2+8,u+2,l-2,1),e(y,4,4,5,16765056,-o/2-8,u+2,l-2,1);let p=vs.hearth;e(t,26,10,20,6974064,p,-u+9,10),e(t,14,4,6,16747056,p,-u+12,3.5,1),e(t,30,12,3,5592412,p,-u+9,21.5),e(x,12,9,r+18,6974064,p,-u+4.5,20+(r+18)/2-20),e(x,14,11,3,5592412,p,-u+4.5,r+19.5);let M=vs.bed;e(t,22,36,7,6965802,M.x,M.y,3.5),e(t,22,26,3.5,11024954,M.x,M.y+4,8.5),e(t,18,8,4.5,15657696,M.x,M.y-12,9),e(t,24,2,12,5914148,M.x,M.y-18,6),e(t,7,7,8,8016944,M.x+16,M.y-14,4),e(t,3,3,4,16765056,M.x+16,M.y-14,10,1);let b={};for(let g of vs.stations)b[g.k]=g;{let g=b.shop;e(t,12,34,14,8016944,g.x+12,g.y,7),e(t,13,35,2,10122312,g.x+12,g.y,15),e(t,4,4,5,14170682,g.x+12,g.y-9,18.5,1),e(t,4,4,5,3852378,g.x+12,g.y,18.5,1),e(t,4,4,5,4885216,g.x+12,g.y+9,18.5,1),e(t,9,9,12,6965802,g.x+14,g.y+24,6)}{let g=b.weapons;e(t,4,30,22,5914148,g.x-16,g.y,11);for(let f=0;f<3;f++)e(t,1.6,1.6,20,[13160664,11542560,11055288][f],g.x-13,g.y-9+f*9,13);e(t,10,6,4,3816004,g.x-2,g.y-14,10),e(t,6,4,8,3816004,g.x-2,g.y-14,4)}{let g=b.gym;e(t,3,3,22,6965802,g.x+14,g.y+4,11),e(t,9,9,12,13148272,g.x+14,g.y+4,17),e(t,6,6,6,13148272,g.x+14,g.y+4,26),e(t,14,2,2,6965802,g.x+14,g.y+4,19);for(let[f,_]of[[0,-14],[-6,-14]])e(t,5,5,4,3816004,g.x+f,g.y+_,2)}{let g=b.save;e(t,12,12,4,9078392,g.x,g.y,2),e(t,8,8,14,10131082,g.x,g.y,11),e(t,12,12,3,9078392,g.x,g.y,19.5)}for(let g of vs.stations)e(t,18,18,.5,g.col,g.x,g.y,2.3,1);i.icons=[];for(let g of vs.stations){let f=new Ze;f.position.set(g.x,g.y,40),t.add(f);for(let _ of zx[g.k])e(f,_[0],_[1],_[2],_[3],_[4],_[5],_[6],_[7]);i.icons.push({g:f,s:g})}e(x,40,6,2,8016948,66,-u+5,32);for(let g=0;g<4;g++)e(x,5,4,6,[14170682,15255900,3852378,10123992][g],52+g*9,-u+5,36);e(t,10,10,14,6965802,c-12,u-12,7),e(t,10.4,10.4,1.4,3811866,c-12,u-12,11),e(t,10,10,14,6965802,-c+12,u-12,7);let v=[9058858,8007716],w=Math.ceil((s+16)/16);for(let g=0;g<w;g++)e(S,n+16,s+16-g*16,5,v[g%2],0,0,r+2.5+g*5);return e(S,n+16.4,4,3,5909022,0,0,r+2.5+w*5),S.traverse(g=>{g.isMesh&&(g.material=g.material.clone(),g.material.transparent=!0,i.mats.set("roof"+i.mats.size,g.material))}),i}function Gx(i,e,t){i.root.position.set(e.x,e.y,0),i.root.rotation.z=0,i.root.scale.setScalar(1),i.root.visible=!0;let n=i.lastT===null?1:Math.min(.1,Math.max(0,t-i.lastT));i.lastT=t;let s=a=>Math.min(1,n*a);i.doorA+=((e.door||0)-i.doorA)*s(5),i.door.rotation.z=-i.doorA*1.7,i.roofK+=((e.inside?1:0)-i.roofK)*s(7);let r=i.roofK;i.roof.position.z=r*20,i.roof.visible=r<.98,i.roof.traverse(a=>{a.isMesh&&(a.material.opacity=1-r,a.material.depthWrite=r<.05,a.castShadow=r<.5)}),i.front.scale.z=1-.75*r;for(let{g:a,s:o}of i.icons){let l=e.station===o.k,c=l?1.9:1.4;a.visible=r>.3,a.position.z=40+Math.sin(t*2.2+o.x)*2.5,a.rotation.z=t*(l?2.4:1.1),a.scale.setScalar(a.scale.x+(c-a.scale.x)*s(8))}}var rl=Math.PI/2,qt=i=>i-rl,Uf={punch:{f:[2.8,2.6,-.05,.25,.9],b:[1.2,1.4,2.4,2.2,1.9],lean:1},shoot:{f:[.7,.5,-.05,.08,.4],b:[2.07,2.07,2.07,2.07,2.07],lean:.4},swing:{f:[-2.6,-2.3,-.5,.75,1.1],b:[2.07,2.07,2.3,2.2,2.07],lean:1},heavy:{f:[-3,-2.95,-.6,.95,1.25],b:[-2.8,-2.75,-.4,.9,1.6],lean:1.5},thrust:{f:[2.3,2.5,-.02,.02,.8],b:[1.9,2,2.4,2.3,2.07],lean:1.3,reach:5},throw:{f:[-2.2,-2.6,-.4,.6,1],b:[.4,.3,2.2,2.1,2.07],lean:1.1},cast:{f:[.6,-.4,-1.1,-1,.2],b:[.9,-.2,-1,-.9,.6],lean:.3},bow:{f:[-.05,-.05,-.05,0,.3],b:[-.05,.5,1,.6,.9],lean:.2},bash:{f:[2.07,2.07,2.07,2.07,2.07],b:[1.2,1.4,-.1,0,.8],lean:1.2},guardsword:{f:[-2.75,-2.5,-.55,.8,1.15],b:[.2,.1,.35,.3,.7],lean:1.25}},Vx=[-3,-2,4,4,1],Hx=[3,5,6,5,3],sl=(i,e)=>{let t=Math.max(0,Math.min(4,e*5-.5)),n=Math.min(3,Math.floor(t)),s=t-n,r=s*s*(3-2*s);return i[n]+(i[n+1]-i[n])*r};function Xf(i,e){if(i.alpha===e)return;i.alpha=e;let t=e<.99;i.root.traverse(n=>{if(!n.isMesh)return;let s=n.material;s.userData.solid===void 0&&(s.userData.solid=!s.transparent),s.userData.solid&&(s.transparent=t,s.opacity=e,s.depthWrite=!t,s.needsUpdate=!0)})}var qf=i=>{let e=Math.max(0,Math.min(1,i)),t=1-Math.pow(1-e,2.1);return{tilt:Math.PI*2*t,lift:Math.sin(Math.min(1,e*1.15)*Math.PI)*9,tuck:Math.min(1,Math.sin(e*Math.PI)*1.5)}},Wx=24,Zc=i=>i.jump>=0?Math.sin(Math.min(1,i.jump)*Math.PI)*Wx:0;function Xx(i,e,t){let n=e.anim,s=e.size||Yf,r=e.ph!==void 0?e.ph:(e.walk||0)/4*Math.PI*2,a=n==="run",o=0,l=-24,c=0,u=0,h=0,d=0,x=i.headTilt||0,y=24,S=0,m=0,p=0,M=0,b=0,v=0,w=0,g=1;if(n==="walk"||a){let f=Math.cos(r),_=Math.sin(r),A=Math.abs(_),E=a?1+.07*((e.tier||1)-1):1,C=(a?1.08:.72)*E,P=(a?1.15:.6)*E;h=f*C,d=-f*C,b=Math.max(0,_)*(a?4.4:2.2),v=Math.max(0,-_)*(a?4.4:2.2),u=-f*P,c=f*P,w=a?.16:.06,p=f*(a?.2:.1),M=_*(a?.045:.035),l+=A*(a?3:1.3)-(a?1:0),o=a?.2+.05*((e.tier||1)-1)+.03*A:.045,x-=a?.1:0,g=1-(1-A)*(a?.05:.025)}else if(n==="idle"){let f=Math.sin(t*2.4+(i.phase||0));l+=f*.5,u=f*.04,c=-f*.04}else if(n==="attack"){let f=Uf[e.mk]||Uf.swing,_=Math.max(0,Math.min(1,e.q||0));c=qt(sl(f.f,_)),u=qt(sl(f.b,_)),o=sl(Vx,_)*.035*f.lean;let A=sl(Hx,_)*.05;h=-A,d=A,f.reach&&(S=f.reach*Math.sin(Math.min(1,_*1.6)*Math.PI))}else if(n==="jump"){let f=Math.max(0,Math.min(1,e.jump||0)),_=Math.sin(f*Math.PI),A=f<.5?1:1-(f-.5)*1.6;h=-1.25*_*A,d=.55*_-.9*Math.max(0,f-.5),b=3.4*_,v=2.2*_,u=-1.7*_,c=-1.35*_,w=.55*_,o=.22*(1-f*1.5),g=1-.07*Math.cos(f*Math.PI*2)*-1,x-=.08*_}else if(n==="charge")c=qt(2.3),u=qt(2.45),o=-.07,l-=1,h=-.15,d=.15,m=(e.chg||0)*.04;else if(n==="beam")c=qt(-.05),u=qt(.08),o=.07,h=-.2,d=.2,m=.02;else if(n==="cast")c=qt(-1.25),u=qt(-1.9),l+=e.f?1:0,o=-.05;else if(n==="guard")c=qt(-.15),u=qt(-.25),l-=1,h=-.2,d=.2;else if(n==="hit"){let f=Math.min(1,(e.hit||.2)*5);o=-.45*f,c=qt(-.6)*f,u=qt(-2.5)*f,x-=.3*f,h=-.1,d=.1}else n==="pickup"&&((e.f||0)<2?(l-=6,o=.35,c=qt(1.2),u=qt(1.9),h=-.5,d=.4):(c=qt(-1.45),u=qt(rl)));if(e.moving&&(n==="attack"||n==="charge"||n==="guard"||n==="cast")){let f=Math.cos(r),_=Math.sin(r);h=f*.6,d=-f*.6,b=Math.max(0,_)*2,v=Math.max(0,-_)*2,l+=Math.abs(_)}if(m){let f=Math.sin(t*47)*m;o+=f,c+=f,u-=f}if(e.dash>=0){let f=qf(e.dash);o=f.tilt,y+=f.lift,h=d=-1.5*f.tuck,b=v=3*f.tuck,u=c=-1.9*f.tuck,x+=.5*f.tuck,g=1-.1*f.tuck}if(e.dead&&(o=-rl,y=7,c=qt(.4),u=qt(2.7),h=-.2,d=.2),e.getup>0&&e.getup<1){let f=e.getup;o=-rl*(1-f)*(1-f),y=7+17*f}e.offArt&&e.weapon!=="shield"&&!e.dead&&e.atk&&(u=c),i.inner.position.z=l,i.inner.rotation.set(M,0,p),i.body.position.z=y,i.body.rotation.y=o,i.body.scale.set(1+(1-g)*.6,1+(1-g)*.6,g),i.legZ===void 0&&(i.legZ=i.legL.position.z),i.legL.position.z=i.legZ+b,i.legR.position.z=i.legZ+v,i.legL.rotation.y=h,i.legR.rotation.y=d,i.armL.rotation.set(w,u,0),i.armR.rotation.set(-w,c,0),i.armR.position.x=S,i.head.rotation.set(0,x,-p),e.seated&&(i.legL.rotation.y=-1.4,i.legR.rotation.y=-1.4),i.root.position.z=(e.z||0)+Zc(e)+(e.sink?-12:0)-(e.rise!==void 0&&e.rise<1?(1-e.rise)*60:0),i.root.visible=!0,Xf(i,e.ghost||(e.blink?.5:1)*(e.stealth?.3:1))}var Yf=1.55,qx=new Ce(1,1,1),Ff=new es(1,1);function Yx(i,e,t){if(i.house){Gx(i,e,t);return}if(i.lootWpn){i.root.visible=!0,i.root.position.set(e.x,e.y,(e.z||0)+Math.sin(t*3+e.x)*2),i.root.rotation.z=t*1.6,i.root.scale.setScalar(e.size||1.6);return}if(i.prop){Bx(i,e,t);return}if(i.form){i.root.visible=!e.blink,i.root.position.set(e.x,e.y,(e.z||0)+Zc(e)+(e.sink?-6:0)),i.root.rotation.z=e.face,i.root.scale.setScalar(e.size||1);let a=e.art&&Ix(i,e.art);i.frames.forEach(l=>{l.visible=l===a});let o=e.hit>0?Math.min(.9,e.hit*4):0;i.vmats.forEach(l=>{l.userData.flash.value=o});return}if(i.root.visible=!0,i.root.position.set(e.x,e.y,(e.z||0)+Zc(e)+(e.sink?-6:0)-(e.rise!==void 0&&e.rise<1?(1-e.rise)*60:0)),e.weapon!==void 0&&i.armR){let a=i.own&&(!e.weapon||i.own.includes(e.weapon));i.own&&i.grips.forEach(o=>{o.G.visible=a}),ll(i,a?null:e.weapon,a?void 0:e.wc,a?void 0:e.wart)}if(i.armL&&Tx(i,e.offArt||null),i.root.rotation.z=e.face,i.root.scale.setScalar(e.size||Yf),Xf(i,e.ghost||(e.blink?.5:1)*(e.stealth?.3:1)),e.anim&&i.armR){Xx(i,e,t),i.tick&&i.tick(e,t),Of(i,e,t);return}let n=t*(e.sprint||i.lean?16:11)+(i.phase||0),s=e.moving?Math.sin(n):0;i.inner.position.z=-24+(e.moving?Math.abs(Math.sin(n))*1.6:Math.sin(t*2.4*Math.PI+(i.phase||0))*.5),i.legL.rotation.y=s*.7,i.legR.rotation.y=-s*.7,i.armL.rotation.set(0,-s*.6,0),i.armR.rotation.set(0,s*.6,0),i.head.rotation.set(0,i.headTilt||0,0);let r=(e.sprint&&e.moving?.16:0)+(i.lean||0);if(i.armR.position.x=0,i.armL.position.x=0,e.atk)if(i.lean){let a=Math.sin(t*18);i.armR.rotation.set(0,-1.2-a*.6,0),i.armL.rotation.set(0,-1.2+a*.6,0),r+=.1}else{let a=Math.max(0,Math.min(1,e.q===void 0?.5:e.q)),o=1-(1-a)*(1-a),l=Math.sin(a*Math.PI),c=e.mk||"swing";if(c==="shoot"||c==="bow")i.armR.rotation.set(0,-Math.PI/2-.55*Math.max(0,1-a*3),0),i.armL.rotation.set(0,c==="bow"?-1.45:-.6,0),r-=.06*Math.max(0,1-a*3);else if(c==="thrust"||c==="punch")i.armR.rotation.set(0,-Math.PI/2,0),i.armR.position.x=l*7,i.armL.rotation.set(0,c==="punch"?.5-l*.6:-.4,0),r+=.14*l;else if(c==="cast")i.armR.rotation.set(0,-Math.PI/2-.45*l,0),i.armL.rotation.set(0,-Math.PI/2-.45*l,0),i.armR.position.x=i.armL.position.x=l*3;else if(c==="bash")i.armL.rotation.set(0,-Math.PI/2,0),i.armL.position.x=l*7,i.armR.rotation.set(0,.4,0),r+=.12*l;else{let u=-2.8+3.7*o;i.armR.rotation.set(0,u,0),i.armL.rotation.set(0,c==="heavy"?u:-.5,0),r+=(c==="heavy"?.24:.16)*l}}if(e.guard&&(i.armL.rotation.set(0,-1.3,0),i.armR.rotation.set(0,-1.3,0)),e.hit>0){let a=Math.min(1,e.hit*5);r=-.45*a,i.armL.rotation.set(.9*a,-.6*a,0),i.armR.rotation.set(-.9*a,-.6*a,0),i.head.rotation.y=(i.headTilt||0)-.3*a}if(i.body.position.z=24,e.dash>=0){let a=qf(e.dash);r=a.tilt,i.body.position.z+=a.lift}e.dead&&(r=-Math.PI/2,i.body.position.z=7),i.body.rotation.y=r,e.seated&&(i.legL.rotation.y=-1.4,i.legR.rotation.y=-1.4),i.tick&&i.tick(e,t),Of(i,e,t)}function Of(i,e,t){if(e.dome){i.dome||(i.dome=new st(Ff,new Dt({color:e.dome.col,transparent:!0,opacity:.2,depthWrite:!1,side:2})),i.dome.add(new st(Ff,new Dt({color:e.dome.col,wireframe:!0,transparent:!0,opacity:.55,depthWrite:!1}))),i.root.add(i.dome)),i.dome.visible=!0,i.dome.material.color.setHex(e.dome.col),i.dome.children[0].material.color.setHex(e.dome.col);let s=e.dome.r/(e.size||1);i.dome.scale.set(s,s,s*.75),i.dome.material.opacity=.1+.05*Math.sin(t*4),i.dome.children[0].material.opacity=.45+.2*Math.sin(t*4)}else i.dome&&(i.dome.visible=!1);let n=e.hit>0?Math.min(.9,e.hit*4):0;n!==i.flash&&(i.flash=n,i.mats.forEach(s=>{let r=s.userData.base;r?s.emissive.copy(r).lerp(qx,n):s.emissive.setRGB(n,n,n)}),(i.vmats||[]).forEach(s=>{s.userData.flash.value=n}),i.wpnMat&&(i.wpnMat.userData.flash.value=n))}var qc=3e3;function eh(i){let e=a=>{let o=a?new Dt({color:16777215}):new Pt({color:16777215}),l=new Cn(Jc,o,qc),c=new Ce(1,1,1);for(let u=0;u<qc;u++)l.setColorAt(u,c);return l.count=0,l.frustumCulled=!1,l.castShadow=!1,i.add(l),l},t=e(!1),n=e(!0),s=new mt,r=new Ce;return{update(a){let o=0,l=0;for(let c=0;c+5<a.length;c+=6){let u=a[c+5],h=u?n:t,d=u?l:o;if(d>=qc)continue;let x=a[c+3];s.position.set(a[c],a[c+1],a[c+2]+x/2),s.scale.setScalar(x),s.updateMatrix(),h.setMatrixAt(d,s.matrix),r.setHex(a[c+4]),h.setColorAt(d,r),u?l++:o++}t.count=o,n.count=l;for(let c of[t,n])c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0)},dispose(){for(let a of[t,n])i.remove(a),a.material.dispose(),a.dispose()}}}var Zf=17*Math.PI/180,Bf=Math.sin(Zf),Yc=Math.cos(Zf),tr=15,al=-78,nr=92,Kr=96;function Zx(i,e,t,n,s=2e3){let r=2*n/e,a=2*n/t;return[r,0,0,0,0,-a*Bf,a*Yc,-a*Yc*i,0,-Yc/s,-Bf/s,0,0,0,0,1]}var Kx=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)};function zf(i,e){let t=_s(1,1,1),n=e?new Dt({color:16777215}):new Pt({color:16777215}),s=i.length/7,r=new Cn(t,n,Math.max(1,s)),a=new mt,o=new Ce;for(let l=0;l<s;l++){let c=l*7;a.position.set(i[c],i[c+1],i[c+2]),a.scale.set(i[c+3],i[c+4],i[c+5]),a.updateMatrix(),r.setMatrixAt(l,a.matrix),o.setHex(i[c+6]),r.setColorAt(l,o)}return r.count=s,r.castShadow=!e,r.receiveShadow=!e,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.userData.dispose=()=>{t.dispose(),n.dispose(),r.dispose()},r}function $x(){let i=[],e=[],t=(l,c,u,h,d,x,y,S)=>(S?e:i).push(l,c,u,h,d,x,y),n=(l,c)=>l[Math.floor(Kx(c)*l.length)],s=al;t(0,10,-5,420,300,2,1840400);let r=[7232070,6640193,7823948,6179900,6968900];for(let l=s;l<150;l+=22)for(let c=-210;c<210;c+=22){let u=((l-s)/22&1)*11;t(c+u+11,l+11,-2,20.6,20.6,4,n(r,c*7+l*13))}for(let l=34;l<160;l+=8)t(0,l,.6,30,8,1.2,8003106),t(-16,l,.7,3,8,1.4,13146682),t(16,l,.7,3,8,1.4,13146682);let a=[8024164,7366491,8747628,6840404,7760732,8286818];for(let l=0;l<20;l++){let c=l*10+5,u=(l&1)*13;for(let h=-208;h<=208;h+=26)t(h+u,s-7,c,25,14,9.4,n(a,l*31+h))}for(let l=-208;l<=208;l+=26)t(l,s+3,4,26,6,8,4077618);for(let l of[-nr,nr]){t(l,s+8,4,28,22,8,4866875);for(let c=0;c<17;c++)t(l,s+8,13+c*10,20,16,9.4,n([9668728,9010798,10260608],l+c*17));t(l,s+8,184,28,22,8,4866875)}for(let l of[-nr,nr])t(l,s+19,Kr-12,4,6,4,2760728),t(l,s+22,Kr-6,5,5,14,6965802),t(l,s+22,Kr+2,7,7,3,3811866);t(-150,s+30,12,22,22,24,8016948),t(-150,s+30,6,23,23,2,3816e3),t(-150,s+30,19,23,23,2,3816e3),t(150,s+30,11,24,22,22,9071168),t(150,s+30,22.5,25,23,2,5914660);let o=(l,c,u,h,d)=>{for(let x=-l;x<=l;x+=d)for(let y=-l;y<=l;y+=d)Math.hypot(y,x)<=l&&t(y,x,c+u/2,d,d,u,n(h,y*3+x*5))};o(48,0,7,[5129790,5655876,4603704],6),o(40,7,6,[9076850,9734780,8287334],6);for(let l=0;l<40;l++){let c=l*Math.PI*2/40;t(Math.cos(c)*38,Math.sin(c)*38,tr-.6,5,5,1.4,l%2?15253600:13146682)}return o(26,tr-1.4,1.6,[7103062,7629148],6),{lit:zf(i,!1),glow:e.length?zf(e,!0):null}}function Qx(){$e.enabled=!1;let i=document.createElement("canvas");i.width=i.height=8;let e=new Zs({canvas:i,antialias:!1,alpha:!1,preserveDrawingBuffer:!0,stencil:!1,powerPreference:"low-power"});e.outputColorSpace=di,e.setPixelRatio(1),e.shadowMap.enabled=!0,e.shadowMap.type=Rr;let t=new pi,n=new yi;n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1;let s=new ns(16771276,4864040,Math.PI*.6);s.position.set(0,0,1),t.add(s);let r=new rs(16773336,Math.PI*.62),a=new mt;t.add(a),r.target=a,r.position.set(-90,220,300),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.bias=-.002,r.shadow.normalBias=.6,Object.assign(r.shadow.camera,{left:-170,right:170,top:170,bottom:-170,near:1,far:900}),t.add(r);let o=[-nr,nr].map(g=>{let f=new is(16751176,0,260,1.2);return f.position.set(g,al+40,Kr+10),t.add(f),f}),l=$x();t.add(l.lit),l.glow&&t.add(l.glow);let c=new Pt({color:8006186}),u=new Pt({color:3806228}),h=new Pt({color:14727248}),d=new Pt({color:5913122}),x=[],y=(g,f,_,A,E,C,P)=>{let k=_s(g,f,_);x.push(k);let I=new st(k,A);return I.position.set(E,C,P),I.castShadow=!0,I.receiveShadow=!0,t.add(I),I},S=al+2,m=72;for(let g of[-50,50])y(42,3,3,d,g,S,m+48),y(4,4,4,h,g-22,S,m+48),y(4,4,4,h,g+22,S,m+48),y(32,2,76,u,g,S-1,m+8),y(27,2.4,70,c,g,S-1.4,m+10),y(11,2.4,10,c,g-8,S-1.4,m-30),y(11,2.4,10,c,g+8,S-1.4,m-30),y(9,2,9,h,g,S-3,m+20),y(3.6,2,18,h,g,S-3.2,m+20),y(18,2,3.6,h,g,S-3.2,m+20);let p=new Ze;t.add(p);let M=th(p),b=eh(t),v=new Ce,w=-1;return{canvas:i,render(g,f){let _=Math.max(16,f.W|0),A=Math.max(16,f.H|0),E=f.t||0;(i.width!==_||i.height!==A)&&e.setSize(_,A,!1);let C=Math.min(A/(_>A*1.1?150:132),_/(_>420?170:150));n.projectionMatrix.fromArray(Zx(62,_,A,C)).transpose(),n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),f.banner!==void 0&&f.banner!==w&&(w=f.banner,c.color.setHex(w),u.color.copy(v.setHex(w).multiplyScalar(.45)));let P=Array.isArray(g)?g:g?[g]:[];M.update(P.map(F=>Object.assign({},F,{x:F.x||0,y:F.y||0,z:tr+(F.z||0)})),E);let k=[];o.forEach((F,L)=>{let O=.8+.2*Math.sin(E*11+L*2.1)*Math.sin(E*7.3+L);F.intensity=Math.PI*2.2*O;let X=F.position.x;for(let U=0;U<7;U++){let Q=(E*1.6+U/7+L*.37)%1;k.push(X+Math.sin(U*2.3+E*5)*2.5*(1-Q),al+22,Kr+4+Q*16,4.5*(1-Q)+1,Q<.35?16773280:Q<.7?16752704:13647904,1)}});for(let F=0;F<14;F++){let L=(E*.12+F/14)%1,O=Math.sin(F*12.9898)*110,X=-30+Math.cos(F*4.1)*40;k.push(O+Math.sin(E+F)*6,X,10+L*170,1.6*(1-L)+.4,F%3?16756832:16769184,1)}let I=f.fx;if(I&&I.k>0){let F=I.col||16765040,L=Math.min(1,I.k);for(let O=0;O<32;O++){let X=O*Math.PI*2/32+E*(1.5+2*L),U=44+(I.burst||0)*40;k.push(Math.cos(X)*U,Math.sin(X)*U,tr+2+Math.max(0,Math.sin(X*3+E*7))*10*L,(2+2*L)*(1-.6*(I.burst||0)),O%3?F:16777215,1)}for(let O=0;O<16;O++){let X=(E*1.4+O/16)%1,U=O*2.4+E*2;k.push(Math.cos(U)*(20+X*14),Math.sin(U)*(20+X*14),tr+X*110*L,3*(1-X)+.6,O%2?F:16777215,1)}if(I.core&&P[0]){let O=P[0].face||0,X=Math.cos(O)*22,U=Math.sin(O)*22,Q=tr+38,J=3+9*I.core.k+Math.sin(E*18)*1.2,ue=I.core.col;k.push(X,U,Q-J*.3,J*.6,16777215,1),k.push(X,U,Q-J*.5,J,ue,1);for(let z=0;z<8;z++){let N=(E*3+z/8)%1,V=z*2.1+E,q=34*(1-N)+5;k.push(X+Math.cos(V)*q,U+Math.sin(V)*q,Q+(1-N)*8*Math.sin(z),1.4+N,ue,1)}}}return b.update(k),e.setRenderTarget(null),e.setClearColor(1182728,1),e.clear(),e.render(t,n),i},dispose(){M.dispose(),b.dispose(),l.lit.userData.dispose(),l.glow&&l.glow.userData.dispose(),x.forEach(g=>g.dispose()),[c,u,h,d].forEach(g=>g.dispose()),e.dispose()}}}function th(i){let e=new Map,t=0,n=s=>{let r=s.kind==="wpn"?Fx(s.wart):s.kind==="house"?kx():s.kind==="prop"?Ox(s.prop,s.cols):s.kind==="form"?Rx():s.kind==="wolf"?Px():s.kind==="rig"?Lx(s.spec||{},s.name,s.art):Cx(s.art);return r.phase=t++*1.7,i.add(r.root),r};return{update(s,r){let a=new Map;for(let o of s){let l=o.key||o.kind||"det",c=e.get(l)||(e.set(l,[]),e.get(l)),u=a.get(l)||0;a.set(l,u+1);let h=c[u]||(c[u]=n(o));h.root.visible=!0,Yx(h,o,r)}e.forEach((o,l)=>{for(let c=a.get(l)||0;c<o.length;c++)o[c].root.visible=!1})},dispose(){e.forEach(s=>s.forEach(r=>{i.remove(r.root),r.dispose()}))}}}function jx(i){let e=new Array(Hr.length).fill(1),t=n=>{e[Ko(Zo(n))]=1.15};return[...i.canopy,...i.shrub,...i.grass,...i.flower,i.trunk,i.gnd,i.glow,i.water.deep,i.water.shallow].forEach(t),e}var cl=4e3,Kf=1;function Jx(i,e,t,n,s=Kf,r=cl){return[2/t,0,0,-2*i/t,0,-2/n,2*s/n,2*e/n,0,-1/r,-.01/r,e/r,0,0,0,1]}function AM(i,e,t,n,s,r,a,o){return{x:r/2+(i-n)*o,y:a/2+(e-t*Kf-s)*o}}function EM(i){$e.enabled=!1;let e=new Zs({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});e.outputColorSpace=di,e.setPixelRatio(1),e.shadowMap.enabled=!0,e.shadowMap.type=Rr;let t=new pi,n=new yi;n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1;let s=af(e),r=lf(t),a=cf(t),o=bf(t),l=Af(t,o),c=null,u=document.createElement("canvas");u.width=u.height=4;let h=new Rn(u);h.minFilter=h.magFilter=ct,h.colorSpace=Ht,h.flipY=!1,h.generateMipmaps=!1;let d=new yn(1,1);{let L=d.index.array;for(let O=0;O<L.length;O+=3){let X=L[O+1];L[O+1]=L[O+2],L[O+2]=X}}let x=new Dt({map:h,transparent:!0,depthWrite:!1,blending:Qn,blendEquation:fn,blendSrc:Bn,blendDst:vi,blendSrcAlpha:jn,blendDstAlpha:In}),y=[0,0],S=new st(d,x);S.frustumCulled=!1,S.renderOrder=1,t.add(S);let m=null,p=null,M=Qs[0],b=null,v=null,w=!1,g=!1,f=new Ze;t.add(f);let _=th(f),A=eh(f),E=()=>{v&&(!!v.userData.light!==g||v.userData.pixel===w)&&(t.remove(v),v.userData.dispose(),v=null),!v&&b&&(v=yf(b,M,g,!w),m=null,t.add(v)),f.visible=w},C=new rt,P=new Ce,k=new Ce,I=new Ce,F=(L,O,X)=>"#"+k.set(L).lerp(I.set(O),X).getHexString();return{underCanvas:u,underCtx:u.getContext("2d"),overCanvas:s.overCanvas,overCtx:s.overCtx,post:s,vegKinds:Fc,setStage(L){for(let X of[p,v])X&&(t.remove(X),X.userData.dispose());v=null,b=L,M=L.story?Qs[[0,2,5][L.ci||0]||0]:kc(L.stage),P.set(L.edge),p=vf(L,M,1.2),p?t.add(p):p=null,o.setWeather(M.weather);let O=s.uniforms;return O.grade.value.set(...M.grade),O.lift.value.set(...M.lift),O.sat.value=M.sat,O.ink.value.set(...k.set(M.ink).toArray()),s.setLut(jx(M)),E(),M},theme:()=>M,setVoxel(L,O){return w=!!L,O!==void 0&&(g=!!O),E(),w},voxInfo:()=>({on:w,light:g,blocks:v?v.userData.blocks:0,...v?v.userData.info():{}}),debug:()=>({scene:t,vox:v,light:r,heroRoot:f,renderer:e}),frame(L){let O=Math.round(L.W*L.dpr),X=Math.round(L.H*L.dpr);(i.width!==O||i.height!==X)&&e.setSize(O,X,!1);let U=!!(L.iso&&w&&v);s.size(U?L.rw:L.iw,U?L.rh:L.ih),(u.width!==L.iw||u.height!==L.ih)&&(u.width=L.iw,u.height=L.ih),(u.width!==y[0]||u.height!==y[1])&&(y[0]=u.width,y[1]=u.height,h.dispose()),C.set(...U?kf(L.cx,L.cy,L.W,L.H,L.s,cl):Jx(L.cx,L.cy,L.vw,L.vh)),n.projectionMatrix.copy(C),n.projectionMatrixInverse.copy(C).invert();let Q=c===null?0:Math.min(.1,Math.max(0,(L.time||0)-c));c=L.time||0;let J=l.update(Q,L);o.update(Q,L);let ue=(v&&v.userData.glows||[]).filter(V=>Math.abs(V.x-L.cx)<L.vw*.7&&Math.abs(V.y-L.cy)<L.vh*.7).map(V=>({x:V.x,y:V.y,z:V.z,col:V.col,r:120,i:.25+.5*(L.night||0)}));r.update({cx:L.cx,cy:L.cy,vw:L.vw,vh:L.vh,sun:{dir:L.sun.dir,col:F(L.sun.col,M.sun,.35),i:L.sun.i},amb:{sky:F(L.amb.sky,M.sky,.25),ground:F(L.amb.ground,M.gnd,.5),i:L.amb.i},lights:L.lights.concat(ue,J)});let z=L.wx||{};dn.time.value=L.time||0,dn.snow.value=z.snow||0,dn.wet.value=z.wet||0,dn.rain.value=z.rain||0,dn.wind.value=L.reduced?.1:z.wind===void 0?.3:z.wind,p&&p.userData.update(L.time||0,(L.dayLight===void 0?1:L.dayLight)*(1-.22*(z.gloom||0)),U);{let V=v,q=(U?"v":"p")+Math.round(L.vw/40);V&&V.userData.update&&(!m||m.S!==V||m.key!==q||Math.hypot(m.x-L.cx,m.y-L.cy)>90)&&(m={S:V,key:q,x:L.cx,y:L.cy},V.userData.update(U?(K,j)=>Qc(K,j,L.cx,L.cy,L.W,L.H,L.s,160*L.s):(K,j)=>Math.abs(K-L.cx)<L.vw/2+170&&j>L.cy-L.vh/2-130&&j<L.cy+L.vh/2+210))}S.position.set(L.cx,L.cy,2),S.scale.set(L.vw,L.vh,1),S.updateMatrix(),h.needsUpdate=!0,v&&v.userData.tide(L.tide||0),U||(fs.on.value=0),U&&(_.update(L.heroes||[],L.time||0),A.update(L.blocks||[]),fs.on.value=L.fade===!1?0:1,L.hero?fs.hero.value.set(L.hero.x,L.hero.y):fs.hero.value.set(-1e6,-1e6)),a.begin(L.cy,cl,L.cardLight,U?{cx:L.cx,cy:L.cy,R:wn,V:Gf,depth:$c}:null);for(let V of L.cards)a.add(V.canvas,V.q,V.footY,V.dynamic,V.sink);a.end();let N=s.uniforms;N.tint.value.set(L.tint[0],L.tint[1],L.tint[2],L.tint[3]),N.edge.value=14*.5/cl,L.opts&&(N.usePal.value=L.opts.pal?1:0,N.useInk.value=L.opts.ink?1:0,N.useDither.value=L.opts.dither?1:0),N.charInk.value=U&&L.outline!==!1?Math.max(1,Math.round(L.rw/L.W*1.2)):0,N.dark.value=U&&L.dark||0;{let V=U&&L.lamp;N.lampOn.value=V?V.on:0,V&&(N.lamp.value.set(V.u,V.v,V.ax,V.ay),N.lampS.value.set(V.sx,V.sy))}e.setRenderTarget(s.rt),e.setClearColor(P,1),e.clear(),e.render(t,n),s.render()},stats:()=>o.counts(),dispose(){for(let L of[p,v])L&&L.userData.dispose();_.dispose(),A.dispose(),o.dispose(),l.dispose(),s.dispose(),r.dispose(),a.dispose(),d.dispose(),x.dispose(),h.dispose(),e.dispose()}}}export{Hr as DAYRIM64,cl as DEPTH_R,Bg as EXTRA_KINDS,vs as HOUSE,Kc as ISO_ELEV,wn as ISO_R,gx as ISO_TURN,$t as ISO_U,Kf as SHEAR,Qs as STAGE_THEMES,sx as THEME_KEYS,zg as TREE_KINDS,Fc as VEG_KINDS,Sf as WEATHER,$o as buildLut,Qx as createPreview,EM as createWorld,$c as isoDepth,Qc as isoInView,_x as isoProject,xx as isoScale,vx as isoSpan,yx as isoUnproject,Eg as lutLookup,Ko as nearest,Jx as obliqueMatrix,AM as project,Bc as scatterExtras,kc as themeFor,jx as themeWeights};
