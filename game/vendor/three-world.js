var Xu=0,Dc=1,qu=2;var aa=0,oa=1,Yu=2,mr=3,as=0,Mn=1,pi=2,Cs=0,gr=1,Nc=2,Uc=3,Fc=4,Wn=5;var ln=100,Zu=101,Ku=102,$u=103,ju=104,Xn=200,An=201,Qu=202,Ju=203,Pn=204,ni=205,ef=206,tf=207,nf=208,sf=209,rf=210,af=211,of=212,lf=213,cf=214,ro=0,ao=1,oo=2,or=3,lo=4,co=5,lr=6,ho=7,Fo=0,hf=1,uf=2,mi=0,Oc=1,zc=2,Bc=3,kc=4,Gc=5,Vc=6,Hc=7;var Wc=300,Is=301,xr=302,Oo=303,zo=304,uo=1e3,On=1001,fo=1002,wt=1003,ff=1004;var la=1005;var Ht=1006,Bo=1007;var ii=1008;var Zt=1009,Xc=1010,qc=1011,_r=1012,ko=1013,Dn=1014,qn=1015,si=1016,Go=1017,Vo=1018,Ls=1020,Yc=35902,Zc=35899,Kc=1021,$c=1022,Nn=1023,Ii=1026,Oi=1027,Ps=1028,Ho=1029,os=1030,Wo=1031;var Xo=1033,ca=33776,ha=33777,ua=33778,fa=33779,qo=35840,Yo=35841,Zo=35842,Ko=35843,$o=36196,jo=37492,Qo=37496,Jo=37488,el=37489,da=37490,tl=37491,nl=37808,il=37809,sl=37810,rl=37811,al=37812,ol=37813,ll=37814,cl=37815,hl=37816,ul=37817,fl=37818,dl=37819,pl=37820,ml=37821,gl=36492,xl=36494,_l=36495,yl=36283,vl=36284,pa=36285,Ml=36286;var Wr=2300,po=2301,io=2302,Sc=2303,Ac=2400,Ec=2401,Tc=2402;var df=3200;var bl=0,pf=1,sn="",In="srgb",Li="srgb-linear",Xr="linear",bt="srgb";var so=7680;var mf=519,gf=512,xf=513,_f=514,jc=515,yf=516,vf=517,Qc=518,Jc=519,Mf=35044;var eh="300 es",zn=2e3,cr=2001;function E0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function T0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function qr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bf(){let n=qr("canvas");return n.style.display="block",n}var _u={},hr=null;function th(...n){let e="THREE."+n.shift();hr?hr("log",e,...n):console.log(e,...n)}function wf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=wf(n);let e="THREE."+n.shift();if(hr)hr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=wf(n);let e="THREE."+n.shift();if(hr)hr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Hr(...n){let e=n.join(" ");e in _u||(_u[e]=!0,je(...n))}function Sf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Af={[ro]:ro,[oo]:lr,[lo]:lo,[or]:co,[ao]:ao,[lr]:oo,[ho]:ho,[co]:or},fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nc=Math.PI/180,mo=180/Math.PI;function ma(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function mt(n,e,t){return Math.max(e,Math.min(t,n))}function R0(n,e){return(n%e+e)%e}function ic(n,e,t){return(1-t)*n+t*e}function Ef(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function nh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function C0(n,e){if(e.constructor===Float32Array)return n;let t=nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function I0(n,e){if(e.constructor===Float32Array)return n;let t=nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var oh=class oh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};oh.prototype.isVector2=!0;var Je=oh,Rt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],p=r[a+1],_=r[a+2],b=r[a+3];if(h!==b||l!==f||c!==p||u!==_){let g=l*f+c*p+u*_+h*b;g<0&&(f=-f,p=-p,_=-_,b=-b,g=-g);let x=1-o;if(g<.9995){let y=Math.acos(g),w=Math.sin(y);x=Math.sin(x*y)/w,o=Math.sin(o*y)/w,l=l*x+f*o,c=c*x+p*o,u=u*x+_*o,h=h*x+b*o}else{l=l*x+f*o,c=c*x+p*o,u=u*x+_*o,h=h*x+b*o;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],f=r[a+1],p=r[a+2],_=r[a+3];return e[t]=o*_+u*h+l*p-c*f,e[t+1]=l*_+u*f+c*h-o*p,e[t+2]=c*_+u*p+o*f-l*h,e[t+3]=u*_-o*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),f=l(i/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*p*_,this._y=c*p*h-f*u*_,this._z=c*u*_+f*p*h,this._w=c*u*h-f*p*_;break;case"YXZ":this._x=f*u*h+c*p*_,this._y=c*p*h-f*u*_,this._z=c*u*_-f*p*h,this._w=c*u*h+f*p*_;break;case"ZXY":this._x=f*u*h-c*p*_,this._y=c*p*h+f*u*_,this._z=c*u*_+f*p*h,this._w=c*u*h-f*p*_;break;case"ZYX":this._x=f*u*h-c*p*_,this._y=c*p*h+f*u*_,this._z=c*u*_-f*p*h,this._w=c*u*h+f*p*_;break;case"YZX":this._x=f*u*h+c*p*_,this._y=c*p*h+f*u*_,this._z=c*u*_-f*p*h,this._w=c*u*h-f*p*_;break;case"XZY":this._x=f*u*h-c*p*_,this._y=c*p*h-f*u*_,this._z=c*u*_+f*p*h,this._w=c*u*h+f*p*_;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lh=class lh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sc.copy(this).projectOnVector(e),this.sub(sc)}reflect(e){return this.sub(sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lh.prototype.isVector3=!0;var W=lh,sc=new W,yu=new Rt,ch=class ch{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],_=i[8],b=s[0],g=s[3],x=s[6],y=s[1],w=s[4],M=s[7],S=s[2],m=s[5],d=s[8];return r[0]=a*b+o*y+l*S,r[3]=a*g+o*w+l*m,r[6]=a*x+o*M+l*d,r[1]=c*b+u*y+h*S,r[4]=c*g+u*w+h*m,r[7]=c*x+u*M+h*d,r[2]=f*b+p*y+_*S,r[5]=f*g+p*w+_*m,r[8]=f*x+p*M+_*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,p=c*r-a*l,_=t*h+i*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return e[0]=h*b,e[1]=(s*c-u*i)*b,e[2]=(o*i-s*a)*b,e[3]=f*b,e[4]=(u*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=p*b,e[7]=(i*l-c*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Hr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rc.makeScale(e,t)),this}rotate(e){return Hr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rc.makeRotation(-e)),this}translate(e,t){return Hr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ch.prototype.isMatrix3=!0;var et=ch,rc=new et,vu=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mu=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function L0(){let n={enabled:!0,workingColorSpace:Li,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===sn?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Li]:{primaries:e,whitePoint:i,transfer:Xr,toXYZ:vu,fromXYZ:Mu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:vu,fromXYZ:Mu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),n}var ot=L0();function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var qs,go=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{qs===void 0&&(qs=qr("canvas")),qs.width=e.width,qs.height=e.height;let s=qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=qs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ci(t[i]/255)*255):t[i]=Ci(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},P0=0,ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=ma(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ac(s[a].image)):r.push(ac(s[a]))}else r=ac(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ac(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?go.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var D0=0,oc=new W,_n=class n extends fi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=On,s=On,r=Ht,a=ii,o=Nn,l=Zt,c=n.DEFAULT_ANISOTROPY,u=sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=ma(),this.name="",this.source=new ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(oc).x}get height(){return this.source.getSize(oc).y}get depth(){return this.source.getSize(oc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case uo:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case uo:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Wc;_n.DEFAULT_ANISOTROPY=1;var hh=class hh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],_=l[9],b=l[2],g=l[6],x=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-b)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+b)<.1&&Math.abs(_+g)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,M=(p+1)/2,S=(x+1)/2,m=(u+f)/4,d=(h+b)/4,v=(_+g)/4;return w>M&&w>S?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=m/i,r=d/i):M>S?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=m/s,r=v/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=d/r,s=v/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-_)*(g-_)+(h-b)*(h-b)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(g-_)/y,this.y=(h-b)/y,this.z=(f-u)/y,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hh.prototype.isVector4=!0;var pt=hh,xo=class extends fi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ur(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends xo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Yr=class extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _o=class extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Uo=class Uo{constructor(e,t,i,s,r,a,o,l,c,u,h,f,p,_,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,f,p,_,b,g)}set(e,t,i,s,r,a,o,l,c,u,h,f,p,_,b,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=u,x[10]=h,x[14]=f,x[3]=p,x[7]=_,x[11]=b,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Uo().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ys.setFromMatrixColumn(e,0).length(),r=1/Ys.setFromMatrixColumn(e,1).length(),a=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,p=a*h,_=o*u,b=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+_*c,t[5]=f-b*c,t[9]=-o*l,t[2]=b-f*c,t[6]=_+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,p=l*h,_=c*u,b=c*h;t[0]=f+b*o,t[4]=_*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-_,t[6]=b+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,p=l*h,_=c*u,b=c*h;t[0]=f-b*o,t[4]=-a*h,t[8]=_+p*o,t[1]=p+_*o,t[5]=a*u,t[9]=b-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,p=a*h,_=o*u,b=o*h;t[0]=l*u,t[4]=_*c-p,t[8]=f*c+b,t[1]=l*h,t[5]=b*c+f,t[9]=p*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,_=o*l,b=o*c;t[0]=l*u,t[4]=b-f*h,t[8]=_*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+_,t[10]=f-b*h}else if(e.order==="XZY"){let f=a*l,p=a*c,_=o*l,b=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+b,t[5]=a*u,t[9]=p*h-_,t[2]=_*h-p,t[6]=o*u,t[10]=b*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(N0,e,U0)}lookAt(e,t,i){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Zi.crossVectors(i,Rn),Zi.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Zi.crossVectors(i,Rn)),Zi.normalize(),Na.crossVectors(Rn,Zi),s[0]=Zi.x,s[4]=Na.x,s[8]=Rn.x,s[1]=Zi.y,s[5]=Na.y,s[9]=Rn.y,s[2]=Zi.z,s[6]=Na.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],_=i[2],b=i[6],g=i[10],x=i[14],y=i[3],w=i[7],M=i[11],S=i[15],m=s[0],d=s[4],v=s[8],A=s[12],E=s[1],T=s[5],L=s[9],F=s[13],P=s[2],U=s[6],V=s[10],z=s[14],X=s[3],N=s[7],H=s[11],J=s[15];return r[0]=a*m+o*E+l*P+c*X,r[4]=a*d+o*T+l*U+c*N,r[8]=a*v+o*L+l*V+c*H,r[12]=a*A+o*F+l*z+c*J,r[1]=u*m+h*E+f*P+p*X,r[5]=u*d+h*T+f*U+p*N,r[9]=u*v+h*L+f*V+p*H,r[13]=u*A+h*F+f*z+p*J,r[2]=_*m+b*E+g*P+x*X,r[6]=_*d+b*T+g*U+x*N,r[10]=_*v+b*L+g*V+x*H,r[14]=_*A+b*F+g*z+x*J,r[3]=y*m+w*E+M*P+S*X,r[7]=y*d+w*T+M*U+S*N,r[11]=y*v+w*L+M*V+S*H,r[15]=y*A+w*F+M*z+S*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],_=e[3],b=e[7],g=e[11],x=e[15],y=l*p-c*f,w=o*p-c*h,M=o*f-l*h,S=a*p-c*u,m=a*f-l*u,d=a*h-o*u;return t*(b*y-g*w+x*M)-i*(_*y-g*S+x*m)+s*(_*w-b*S+x*d)-r*(_*M-b*m+g*d)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],_=e[12],b=e[13],g=e[14],x=e[15],y=t*o-i*a,w=t*l-s*a,M=t*c-r*a,S=i*l-s*o,m=i*c-r*o,d=s*c-r*l,v=u*b-h*_,A=u*g-f*_,E=u*x-p*_,T=h*g-f*b,L=h*x-p*b,F=f*x-p*g,P=y*F-w*L+M*T+S*E-m*A+d*v;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/P;return e[0]=(o*F-l*L+c*T)*U,e[1]=(s*L-i*F-r*T)*U,e[2]=(b*d-g*m+x*S)*U,e[3]=(f*m-h*d-p*S)*U,e[4]=(l*E-a*F-c*A)*U,e[5]=(t*F-s*E+r*A)*U,e[6]=(g*M-_*d-x*w)*U,e[7]=(u*d-f*M+p*w)*U,e[8]=(a*L-o*E+c*v)*U,e[9]=(i*E-t*L-r*v)*U,e[10]=(_*m-b*M+x*y)*U,e[11]=(h*M-u*m-p*y)*U,e[12]=(o*A-a*T-l*v)*U,e[13]=(t*T-i*A+s*v)*U,e[14]=(b*w-_*S-g*y)*U,e[15]=(u*S-h*w+f*y)*U,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,p=r*u,_=r*h,b=a*u,g=a*h,x=o*h,y=l*c,w=l*u,M=l*h,S=i.x,m=i.y,d=i.z;return s[0]=(1-(b+x))*S,s[1]=(p+M)*S,s[2]=(_-w)*S,s[3]=0,s[4]=(p-M)*m,s[5]=(1-(f+x))*m,s[6]=(g+y)*m,s[7]=0,s[8]=(_+w)*d,s[9]=(g-y)*d,s[10]=(1-(f+b))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ys.set(s[0],s[1],s[2]).length(),o=Ys.set(s[4],s[5],s[6]).length(),l=Ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),jn.copy(this);let c=1/a,u=1/o,h=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=h,jn.elements[9]*=h,jn.elements[10]*=h,t.setFromRotationMatrix(jn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=zn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s),_,b;if(l)_=r/(a-r),b=a*r/(a-r);else if(o===zn)_=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===cr)_=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=zn,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s),_,b;if(l)_=1/(a-r),b=a/(a-r);else if(o===zn)_=-2/(a-r),b=-(a+r)/(a-r);else if(o===cr)_=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Uo.prototype.isMatrix4=!0;var gt=Uo,Ys=new W,jn=new gt,N0=new W(0,0,0),U0=new W(1,1,1),Zi=new W,Na=new W,Rn=new W,bu=new gt,wu=new Rt,vn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return bu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wu.setFromEuler(this),this.setFromQuaternion(wu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},F0=0,Su=new W,Zs=new Rt,Si=new gt,Ua=new W,Or=new W,O0=new W,z0=new Rt,Au=new W(1,0,0),Eu=new W(0,1,0),Tu=new W(0,0,1),Ru={type:"added"},B0={type:"removed"},Ks={type:"childadded",child:null},lc={type:"childremoved",child:null},Ct=class n extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=ma(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new W,t=new vn,i=new Rt,s=new W(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new et}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(Au,e)}rotateY(e){return this.rotateOnAxis(Eu,e)}rotateZ(e){return this.rotateOnAxis(Tu,e)}translateOnAxis(e,t){return Su.copy(e).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Au,e)}translateY(e){return this.translateOnAxis(Eu,e)}translateZ(e){return this.translateOnAxis(Tu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ua.copy(e):Ua.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Or,Ua,this.up):Si.lookAt(Ua,Or,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(Si),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ru),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(B0),lc.child=e,this.dispatchEvent(lc),lc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ru),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,O0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,z0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ct.DEFAULT_UP=new W(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ke=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},k0={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,i),x=this._getHandJoint(c,b);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,_=.005;c.inputState.pinching&&f>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(k0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ke;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Fa={h:0,s:0,l:0};function cc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=In){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ot.workingColorSpace){if(e=R0(e,1),t=mt(t,0,1),i=mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=cc(a,r,e+1/3),this.g=cc(a,r,e),this.b=cc(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=In){function i(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=In){let i=Tf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=In){return ot.workingToColorSpace(dn.copy(this),e),Math.round(mt(dn.r*255,0,255))*65536+Math.round(mt(dn.g*255,0,255))*256+Math.round(mt(dn.b*255,0,255))}getHexString(e=In){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(dn.copy(this),t);let i=dn.r,s=dn.g,r=dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=In){ot.workingToColorSpace(dn.copy(this),e);let t=dn.r,i=dn.g,s=dn.b;return e!==In?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(Fa);let i=ic(Ki.h,Fa.h,t),s=ic(Ki.s,Fa.s,t),r=ic(Ki.l,Fa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Oe;Oe.NAMES=Tf;var Pi=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qn=new W,Ai=new W,hc=new W,Ei=new W,$s=new W,js=new W,Cu=new W,uc=new W,fc=new W,dc=new W,pc=new pt,mc=new pt,gc=new pt,Ji=class n{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Qn.subVectors(s,t),Ai.subVectors(i,t),hc.subVectors(e,t);let a=Qn.dot(Qn),o=Qn.dot(Ai),l=Qn.dot(hc),c=Ai.dot(Ai),u=Ai.dot(hc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-o*u)*f,_=(a*u-o*l)*f;return r.set(1-p-_,_,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(e,t),mc.fromBufferAttribute(e,i),gc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(pc,r.x),a.addScaledVector(mc,r.y),a.addScaledVector(gc,r.z),a}static isFrontFacing(e,t,i,s){return Qn.subVectors(i,t),Ai.subVectors(e,t),Qn.cross(Ai).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Qn.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;$s.subVectors(s,i),js.subVectors(r,i),uc.subVectors(e,i);let l=$s.dot(uc),c=js.dot(uc);if(l<=0&&c<=0)return t.copy(i);fc.subVectors(e,s);let u=$s.dot(fc),h=js.dot(fc);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector($s,a);dc.subVectors(e,r);let p=$s.dot(dc),_=js.dot(dc);if(_>=0&&p<=_)return t.copy(r);let b=p*c-l*_;if(b<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(js,o);let g=u*_-p*h;if(g<=0&&h-u>=0&&p-_>=0)return Cu.subVectors(r,s),o=(h-u)/(h-u+(p-_)),t.copy(s).addScaledVector(Cu,o);let x=1/(g+b+f);return a=b*x,o=f*x,t.copy(i).addScaledVector($s,a).addScaledVector(js,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bn=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oa.copy(i.boundingBox)),Oa.applyMatrix4(e.matrixWorld),this.union(Oa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zr),za.subVectors(this.max,zr),Qs.subVectors(e.a,zr),Js.subVectors(e.b,zr),er.subVectors(e.c,zr),$i.subVectors(Js,Qs),ji.subVectors(er,Js),_s.subVectors(Qs,er);let t=[0,-$i.z,$i.y,0,-ji.z,ji.y,0,-_s.z,_s.y,$i.z,0,-$i.x,ji.z,0,-ji.x,_s.z,0,-_s.x,-$i.y,$i.x,0,-ji.y,ji.x,0,-_s.y,_s.x,0];return!xc(t,Qs,Js,er,za)||(t=[1,0,0,0,1,0,0,0,1],!xc(t,Qs,Js,er,za))?!1:(Ba.crossVectors($i,ji),t=[Ba.x,Ba.y,Ba.z],xc(t,Qs,Js,er,za))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new W,new W,new W,new W,new W,new W,new W,new W],Jn=new W,Oa=new Bn,Qs=new W,Js=new W,er=new W,$i=new W,ji=new W,_s=new W,zr=new W,za=new W,Ba=new W,ys=new W;function xc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ys.fromArray(n,r);let o=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),l=e.dot(ys),c=t.dot(ys),u=i.dot(ys);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Vt=new W,ka=new Je,G0=0,on=class extends fi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:G0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Mf,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=e!==void 0?nh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ka.fromBufferAttribute(this,t),ka.applyMatrix3(e),this.setXY(t,ka.x,ka.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):C0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):I0(e,this.array)}};var Kr=class extends on{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var es=class extends on{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ye=class extends on{constructor(e,t,i){super(new Float32Array(e),t,i)}},V0=new Bn,Br=new W,_c=new W,Di=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):V0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Br.subVectors(e,this.center);let t=Br.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Br,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Br.copy(e.center).add(_c)),this.expandByPoint(Br.copy(e.center).sub(_c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},H0=0,Fn=new gt,yc=new Ct,tr=new W,Cn=new Bn,kr=new Bn,nn=new W,yt=class n extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=ma(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(E0(e)?es:Kr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,i){return Fn.makeTranslation(e,t,i),this.applyMatrix4(Fn),this}scale(e,t,i){return Fn.makeScale(e,t,i),this.applyMatrix4(Fn),this}lookAt(e){return yc.lookAt(e),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ye(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];kr.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Cn.min,kr.min),Cn.expandByPoint(nn),nn.addVectors(Cn.max,kr.max),Cn.expandByPoint(nn)):(Cn.expandByPoint(kr.min),Cn.expandByPoint(kr.max))}Cn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(nn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)nn.fromBufferAttribute(o,c),l&&(tr.fromBufferAttribute(e,c),nn.add(tr)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new on(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new W,l[A]=new W;let u=new W,h=new W,f=new W,p=new Je,_=new Je,b=new Je,g=new W,x=new W;function y(A,E,T){c[A]=c[E]=c[T]=1,u.fromBufferAttribute(i,A),h.fromBufferAttribute(i,E),f.fromBufferAttribute(i,T),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,E),b.fromBufferAttribute(r,T),h.sub(u),f.sub(u),_.sub(p),b.sub(p);let L=1/(_.x*b.y-b.x*_.y);isFinite(L)&&(g.copy(h).multiplyScalar(b.y).addScaledVector(f,-_.y).multiplyScalar(L),x.copy(f).multiplyScalar(_.x).addScaledVector(h,-b.x).multiplyScalar(L),o[A].add(g),o[E].add(g),o[T].add(g),l[A].add(x),l[E].add(x),l[T].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let A=0,E=w.length;A<E;++A){let T=w[A],L=T.start,F=T.count;for(let P=L,U=L+F;P<U;P+=3)y(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new W,S=new W,m=new W,d=new W;function v(A){m.fromBufferAttribute(s,A),d.copy(m);let E=o[A];M.copy(E),M.sub(m.multiplyScalar(m.dot(E))).normalize(),S.crossVectors(d,E);let L=S.dot(l[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,L)}for(let A=0,E=i.count;A<E;++A)c[A]&&v(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,u=new W,h=new W;if(e)for(let f=0,p=e.count;f<p;f+=3){let _=e.getX(f+0),b=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),p=0,_=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?p=l[b]*o.data.stride+o.offset:p=l[b]*u;for(let x=0;x<u;x++)f[_++]=c[p++]}return new on(f,u,h)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vc=new W,W0=new W,X0=new et,ei=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=vc.subVectors(i,t).cross(W0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(vc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||X0.getNormalMatrix(e),s=this.coplanarPoint(vc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},q0=0,Ni=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=ma(),this.name="",this.type="Material",this.blending=gr,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pn,this.blendDst=ni,this.blendEquation=ln,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=so,this.stencilZFail=so,this.stencilZPass=so,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ei().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ri=new W,Mc=new W,Ga=new W,Va=new W,$r=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Mc.copy(e).add(t).multiplyScalar(.5),Ga.copy(t).sub(e).normalize(),Va.copy(this.origin).sub(Mc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ga),o=Va.dot(this.direction),l=-Va.dot(Ga),c=Va.lengthSq(),u=Math.abs(1-a*a),h,f,p,_;if(u>0)if(h=a*l-o,f=a*o-l,_=r*u,h>=0)if(f>=-_)if(f<=_){let b=1/u;h*=b,f*=b,p=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f<=-_?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=_?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Mc).addScaledVector(Ga,f),p}intersectSphere(e,t){if(e.radius<0)return null;Ri.subVectors(e.center,this.origin);let i=Ri.dot(this.direction),s=Ri.dot(Ri)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,p=e.z-a.z,_=t.x-a.x,b=t.y-a.y,g=t.z-a.z,x=i.x-a.x,y=i.y-a.y,w=i.z-a.z,M=Math.abs(l),S=Math.abs(c),m=Math.abs(u),d,v,A,E,T,L,F,P,U,V,z,X;if(M>=S&&M>=m?(A=l,L=h,U=_,X=x,l>=0?(d=c,v=u,E=f,T=p,F=b,P=g,V=y,z=w):(d=u,v=c,E=p,T=f,F=g,P=b,V=w,z=y)):S>=m?(A=c,L=f,U=b,X=y,c>=0?(d=u,v=l,E=p,T=h,F=g,P=_,V=w,z=x):(d=l,v=u,E=h,T=p,F=_,P=g,V=x,z=w)):(A=u,L=p,U=g,X=w,u>=0?(d=l,v=c,E=h,T=f,F=_,P=b,V=x,z=y):(d=c,v=l,E=f,T=h,F=b,P=_,V=y,z=x)),A===0)return null;let N=d/A,H=v/A,J=1/A,de=E-N*L,fe=T-H*L,q=F-N*U,ae=P-H*U,ve=V-N*X,Pe=z-H*X,Me=ve*ae-Pe*q,Be=de*Pe-fe*ve,ut=q*fe-ae*de;if(s){if(Me<0||Be<0||ut<0)return null}else if((Me<0||Be<0||ut<0)&&(Me>0||Be>0||ut>0))return null;let C=Me+Be+ut;if(C===0)return null;let k=J*(Me*L+Be*U+ut*X);return(C>0?k<0:k>0)?null:this.at(k/C,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class extends Ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Iu=new gt,vs=new $r,Ha=new Di,Lu=new W,Wa=new W,Xa=new W,qa=new W,bc=new W,Ya=new W,Pu=new W,Za=new W,lt=class extends Ct{constructor(e=new yt,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ya.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(bc.fromBufferAttribute(h,e),a?Ya.addScaledVector(bc,u):Ya.addScaledVector(bc.sub(t),u))}t.add(Ya)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ha.copy(i.boundingSphere),Ha.applyMatrix4(r),vs.copy(e.ray).recast(e.near),!(Ha.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Ha,Lu)===null||vs.origin.distanceToSquared(Lu)>(e.far-e.near)**2))&&(Iu.copy(r).invert(),vs.copy(e.ray).applyMatrix4(Iu),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,b=f.length;_<b;_++){let g=f[_],x=a[g.materialIndex],y=Math.max(g.start,p.start),w=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=y,S=w;M<S;M+=3){let m=o.getX(M),d=o.getX(M+1),v=o.getX(M+2);s=Ka(this,x,e,i,c,u,h,m,d,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let g=_,x=b;g<x;g+=3){let y=o.getX(g),w=o.getX(g+1),M=o.getX(g+2);s=Ka(this,a,e,i,c,u,h,y,w,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,b=f.length;_<b;_++){let g=f[_],x=a[g.materialIndex],y=Math.max(g.start,p.start),w=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=y,S=w;M<S;M+=3){let m=M,d=M+1,v=M+2;s=Ka(this,x,e,i,c,u,h,m,d,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let g=_,x=b;g<x;g+=3){let y=g,w=g+1,M=g+2;s=Ka(this,a,e,i,c,u,h,y,w,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Y0(n,e,t,i,s,r,a,o){let l;if(e.side===Mn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===as,o),l===null)return null;Za.copy(o),Za.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Za);return c<t.near||c>t.far?null:{distance:c,point:Za.clone(),object:n}}function Ka(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Wa),n.getVertexPosition(l,Xa),n.getVertexPosition(c,qa);let u=Y0(n,e,t,i,Wa,Xa,qa,Pu);if(u){let h=new W;Ji.getBarycoord(Pu,Wa,Xa,qa,h),s&&(u.uv=Ji.getInterpolatedAttribute(s,o,l,c,h,new Je)),r&&(u.uv1=Ji.getInterpolatedAttribute(r,o,l,c,h,new Je)),a&&(u.normal=Ji.getInterpolatedAttribute(a,o,l,c,h,new W),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new W,materialIndex:0};Ji.getNormal(Wa,Xa,qa,f.normal),u.face=f,u.barycoord=h}return u}var di=class extends _n{constructor(e=null,t=1,i=1,s,r,a,o,l,c=wt,u=wt,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jr=class extends on{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nr=new gt,Du=new gt,$a=[],Nu=new Bn,Z0=new gt,Gr=new lt,Vr=new Di,kn=class extends lt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Z0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,nr),Nu.copy(e.boundingBox).applyMatrix4(nr),this.boundingBox.union(Nu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,nr),Vr.copy(e.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(i),e.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),Du.multiplyMatrices(i,nr),Gr.matrixWorld=Du,Gr.raycast(e,$a);for(let a=0,o=$a.length;a<o;a++){let l=$a[a];l.instanceId=r,l.object=this,t.push(l)}$a.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new di(new Float32Array(s*this.count),s,this.count,Ps,qn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ms=new Di,K0=new Je(.5,.5),ja=new W,ts=class{constructor(e=new ei,t=new ei,i=new ei,s=new ei,r=new ei,a=new ei){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],_=r[8],b=r[9],g=r[10],x=r[11],y=r[12],w=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-a,p-u,x-_,S-y).normalize(),s[1].setComponents(c+a,p+u,x+_,S+y).normalize(),s[2].setComponents(c+o,p+h,x+b,S+w).normalize(),s[3].setComponents(c-o,p-h,x-b,S-w).normalize(),i)s[4].setComponents(l,f,g,M).normalize(),s[5].setComponents(c-l,p-f,x-g,S-M).normalize();else if(s[4].setComponents(c-l,p-f,x-g,S-M).normalize(),t===zn)s[5].setComponents(c+l,p+f,x+g,S+M).normalize();else if(t===cr)s[5].setComponents(l,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);let t=K0.distanceTo(e.center);return Ms.radius=.7071067811865476+t,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ja.x=s.normal.x>0?e.max.x:e.min.x,ja.y=s.normal.y>0?e.max.y:e.min.y,ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uu=new gt,yo=class n{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Uu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ts),i[s].setFromProjectionMatrix(Uu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ts),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var vo=class extends Ni{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fu=new gt,Rc=new $r,Qa=new Di,Ja=new W,bs=class extends Ct{constructor(e=new yt,t=new vo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qa.copy(i.boundingSphere),Qa.applyMatrix4(s),Qa.radius+=r,e.ray.intersectsSphere(Qa)===!1)return;Fu.copy(s).invert(),Rc.copy(e.ray).applyMatrix4(Fu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=f,b=p;_<b;_++){let g=c.getX(_);Ja.fromBufferAttribute(h,g),Ou(Ja,g,l,s,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,b=p;_<b;_++)Ja.fromBufferAttribute(h,_),Ou(Ja,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ou(n,e,t,i,s,r,a){let o=Rc.distanceSqToPoint(n);if(o<t){let l=new W;Rc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Qr=class extends _n{constructor(e=[],t=Is,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gn=class extends _n{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ti=class extends _n{constructor(e,t,i=Dn,s,r,a,o=wt,l=wt,c,u=Ii,h=1){if(u!==Ii&&u!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Jr=class extends ti{constructor(e,t=Dn,i=Is,s,r,a=wt,o=wt,l,c=Ii){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ea=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vn=class n extends yt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,p=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(h,2));function _(b,g,x,y,w,M,S,m,d,v,A){let E=M/d,T=S/v,L=M/2,F=S/2,P=m/2,U=d+1,V=v+1,z=0,X=0,N=new W;for(let H=0;H<V;H++){let J=H*T-F;for(let de=0;de<U;de++){let fe=de*E-L;N[b]=fe*y,N[g]=J*w,N[x]=P,c.push(N.x,N.y,N.z),N[b]=0,N[g]=0,N[x]=m>0?1:-1,u.push(N.x,N.y,N.z),h.push(de/d),h.push(1-H/v),z+=1}}for(let H=0;H<v;H++)for(let J=0;J<d;J++){let de=f+J+U*H,fe=f+J+U*(H+1),q=f+(J+1)+U*(H+1),ae=f+(J+1)+U*H;l.push(de,fe,ae),l.push(fe,q,ae),X+=6}o.addGroup(p,X,A),p+=X,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ui=class n extends yt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],_=0,b=[],g=i/2,x=0;y(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Ye(h,3)),this.setAttribute("normal",new Ye(f,3)),this.setAttribute("uv",new Ye(p,2));function y(){let M=new W,S=new W,m=0,d=(t-e)/i;for(let v=0;v<=r;v++){let A=[],E=v/r,T=E*(t-e)+e;for(let L=0;L<=s;L++){let F=L/s,P=F*l+o,U=Math.sin(P),V=Math.cos(P);S.x=T*U,S.y=-E*i+g,S.z=T*V,h.push(S.x,S.y,S.z),M.set(U,d,V).normalize(),f.push(M.x,M.y,M.z),p.push(F,1-E),A.push(_++)}b.push(A)}for(let v=0;v<s;v++)for(let A=0;A<r;A++){let E=b[A][v],T=b[A+1][v],L=b[A+1][v+1],F=b[A][v+1];(e>0||A!==0)&&(u.push(E,T,F),m+=3),(t>0||A!==r-1)&&(u.push(T,L,F),m+=3)}c.addGroup(x,m,0),x+=m}function w(M){let S=_,m=new Je,d=new W,v=0,A=M===!0?e:t,E=M===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,g*E,0),f.push(0,E,0),p.push(.5,.5),_++;let T=_;for(let L=0;L<=s;L++){let P=L/s*l+o,U=Math.cos(P),V=Math.sin(P);d.x=A*V,d.y=g*E,d.z=A*U,h.push(d.x,d.y,d.z),f.push(0,E,0),m.x=U*.5+.5,m.y=V*.5*E+.5,p.push(m.x,m.y),_++}for(let L=0;L<s;L++){let F=S+L,P=T+L;M===!0?u.push(P,P+1,F):u.push(P+1,P,F),v+=3}c.addGroup(x,v,M===!0?1:2),x+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ws=class n extends Ui{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ta=class n extends yt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let w=new W,M=new W,S=new W;for(let m=0;m<t.length;m+=3)p(t[m+0],w),p(t[m+1],M),p(t[m+2],S),l(w,M,S,y)}function l(y,w,M,S){let m=S+1,d=[];for(let v=0;v<=m;v++){d[v]=[];let A=y.clone().lerp(M,v/m),E=w.clone().lerp(M,v/m),T=m-v;for(let L=0;L<=T;L++)L===0&&v===m?d[v][L]=A:d[v][L]=A.clone().lerp(E,L/T)}for(let v=0;v<m;v++)for(let A=0;A<2*(m-v)-1;A++){let E=Math.floor(A/2);A%2===0?(f(d[v][E+1]),f(d[v+1][E]),f(d[v][E])):(f(d[v][E+1]),f(d[v+1][E+1]),f(d[v+1][E]))}}function c(y){let w=new W;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(y),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function u(){let y=new W;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let M=g(y)/2/Math.PI+.5,S=x(y)/Math.PI+.5;a.push(M,1-S)}_(),h()}function h(){for(let y=0;y<a.length;y+=6){let w=a[y+0],M=a[y+2],S=a[y+4],m=Math.max(w,M,S),d=Math.min(w,M,S);m>.9&&d<.1&&(w<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,w){let M=y*3;w.x=e[M+0],w.y=e[M+1],w.z=e[M+2]}function _(){let y=new W,w=new W,M=new W,S=new W,m=new Je,d=new Je,v=new Je;for(let A=0,E=0;A<r.length;A+=9,E+=6){y.set(r[A+0],r[A+1],r[A+2]),w.set(r[A+3],r[A+4],r[A+5]),M.set(r[A+6],r[A+7],r[A+8]),m.set(a[E+0],a[E+1]),d.set(a[E+2],a[E+3]),v.set(a[E+4],a[E+5]),S.copy(y).add(w).add(M).divideScalar(3);let T=g(S);b(m,E+0,y,T),b(d,E+2,w,T),b(v,E+4,M,T)}}function b(y,w,M,S){S<0&&y.x===1&&(a[w]=y.x-1),M.x===0&&M.z===0&&(a[w]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Ss=class n extends ta{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var na=class n extends ta{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Hn=class n extends yt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,p=[],_=[],b=[],g=[];for(let x=0;x<u;x++){let y=x*f-a;for(let w=0;w<c;w++){let M=w*h-r;_.push(M,-y,0),b.push(0,0,1),g.push(w/o),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<o;y++){let w=y+c*x,M=y+c*(x+1),S=y+1+c*(x+1),m=y+1+c*x;p.push(w,M,m),p.push(M,S,m)}this.setIndex(p),this.setAttribute("position",new Ye(_,3)),this.setAttribute("normal",new Ye(b,3)),this.setAttribute("uv",new Ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ia=class n extends yt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new W,f=new W,p=[],_=[],b=[],g=[];for(let x=0;x<=i;x++){let y=[],w=x/i,M=a+w*o,S=e*Math.cos(M),m=Math.sqrt(e*e-S*S),d=0;x===0&&a===0?d=.5/t:x===i&&l===Math.PI&&(d=-.5/t);for(let v=0;v<=t;v++){let A=v/t,E=s+A*r;h.x=-m*Math.cos(E),h.y=S,h.z=m*Math.sin(E),_.push(h.x,h.y,h.z),f.copy(h).normalize(),b.push(f.x,f.y,f.z),g.push(A+d,1-w),y.push(c++)}u.push(y)}for(let x=0;x<i;x++)for(let y=0;y<t;y++){let w=u[x][y+1],M=u[x][y],S=u[x+1][y],m=u[x+1][y+1];(x!==0||a>0)&&p.push(w,M,m),(x!==i-1||l<Math.PI)&&p.push(M,S,m)}this.setIndex(p),this.setAttribute("position",new Ye(_,3)),this.setAttribute("normal",new Ye(b,3)),this.setAttribute("uv",new Ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ns=class n extends yt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new W,p=new W,_=new W;for(let b=0;b<=i;b++){let g=a+b/i*o;for(let x=0;x<=s;x++){let y=x/s*r;p.x=(e+t*Math.cos(g))*Math.cos(y),p.y=(e+t*Math.cos(g))*Math.sin(y),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),_.subVectors(p,f).normalize(),u.push(_.x,_.y,_.z),h.push(x/s),h.push(b/i)}}for(let b=1;b<=i;b++)for(let g=1;g<=s;g++){let x=(s+1)*b+g-1,y=(s+1)*(b-1)+g-1,w=(s+1)*(b-1)+g,M=(s+1)*b+g;l.push(x,y,M),l.push(y,w,M)}this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ds(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(zu(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(zu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function pn(n){let e={};for(let t=0;t<n.length;t++){let i=Ds(n[t]);for(let s in i)e[s]=i[s]}return e}function zu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function $0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ih(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Rf={clone:Ds,merge:pn},j0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bt=class extends Ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=j0,this.fragmentShader=Q0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=$0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Je().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new et().fromArray(s.value);break;case"m4":this.uniforms[i].value=new gt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Mo=class extends Bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var It=class extends Ni{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Fo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bo=class extends Ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wo=class extends Ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ir(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function eo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var is=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},So=class extends is{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ac,endingEnd:Ac}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ec:r=e,o=2*t-i;break;case Tc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ec:a=e,l=2*i-t;break;case Tc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(i-t)/(s-t),b=_*_,g=b*_,x=-f*g+2*f*b-f*_,y=(1+f)*g+(-1.5-2*f)*b+(-.5+f)*_+1,w=(-1-p)*g+(1.5+p)*b+.5*_,M=p*g-p*b;for(let S=0;S!==o;++S)r[S]=x*a[u+S]+y*a[c+S]+w*a[l+S]+M*a[h+S];return r}},Ao=class extends is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Eo=class extends is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},To=class extends is{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let _=(i-t)/(s-t),b=1-_;for(let g=0;g!==o;++g)r[g]=a[c+g]*b+a[l+g]*_;return r}let f=o*2,p=e-1;for(let _=0;_!==o;++_){let b=a[c+_],g=a[l+_],x=p*f+_*2,y=h[x],w=h[x+1],M=e*f+_*2,S=u[M],m=u[M+1],d=ep(i,t,y,S,s);r[_]=Cf(d,b,w,m,g)}return r}};function Cf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function J0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function ep(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Cf(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=J0(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ln=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ir(t,this.TimeBufferType),this.values=ir(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ir(e.times,Array),values:ir(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),eo(e.settings)&&(i.settings={inTangents:ir(e.settings.inTangents,Array),outTangents:ir(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new To(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Wr:t=this.InterpolantFactoryMethodDiscrete;break;case po:t=this.InterpolantFactoryMethodLinear;break;case io:t=this.InterpolantFactoryMethodSmooth;break;case Sc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return po;case this.InterpolantFactoryMethodSmooth:return io;case this.InterpolantFactoryMethodBezier:return Sc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;eo(this.settings)&&(Bu(this.settings.inTangents,e),Bu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;eo(this.settings)&&(ku(this.settings.inTangents,e),ku(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&T0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===io,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,f=h-i,p=h+i;for(let _=0;_!==i;++_){let b=t[h+_];if(b!==t[f+_]||b!==t[p+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let p=0;p!==i;++p)t[f+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ku(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=po;var ss=class extends Ln{constructor(e,t,i){super(e,t,i)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Wr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};Ro.prototype.ValueTypeName="color";var Co=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};Co.prototype.ValueTypeName="number";var Io=class extends is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Rt.slerpFlat(r,0,a,c-o,a,c,l);return r}},sa=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Io(this.times,this.values,this.getValueSize(),e)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Ln{constructor(e,t,i){super(e,t,i)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Wr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};Lo.prototype.ValueTypeName="vector";var Po=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],_=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},If=new Po,Do=class{constructor(e){this.manager=e!==void 0?e:If,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Do.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=class extends Ct{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},As=class extends dr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},wc=new gt,Gu=new W,Vu=new W,ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=Zt,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gu),Vu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){wc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(wc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===cr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},to=new W,no=new Rt,ui=new W,Fi=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(to,no,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,no,ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(to,no,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,no,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qi=new W,Hu=new Je,Wu=new Je,Sn=class extends Fi{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,Hu,Wu),t.subVectors(Wu,Hu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Cc=class extends ra{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0}},Es=class extends dr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Cc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ts=class extends Fi{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ic=class extends ra{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rs=class extends dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new Ic}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var sr=-90,rr=1,pr=class extends Ct{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(sr,rr,e,t);s.layers=this.layers,this.add(s);let r=new Sn(sr,rr,e,t);r.layers=this.layers,this.add(r);let a=new Sn(sr,rr,e,t);a.layers=this.layers,this.add(a);let o=new Sn(sr,rr,e,t);o.layers=this.layers,this.add(o);let l=new Sn(sr,rr,e,t);l.layers=this.layers,this.add(l);let c=new Sn(sr,rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===cr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},No=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var sh="\\[\\]\\.:\\/",tp=new RegExp("["+sh+"]","g"),rh="[^"+sh+"]",np="[^"+sh.replace("\\.","")+"]",ip=/((?:WC+[\/:])*)/.source.replace("WC",rh),sp=/(WCOD+)?/.source.replace("WCOD",np),rp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),op=new RegExp("^"+ip+sp+rp+ap+"$"),lp=["material","materials","bones","map"],Lc=class{constructor(e,t,i){let s=i||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tp,"")}static parseTrackName(e){let t=op.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);lp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Lc;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var X_=new Float32Array(1);var At=class n{constructor(e){this.value=e}clone(){return new n(this.value.clone===void 0?this.value:this.value.clone())}};var uh=class uh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};uh.prototype.isMatrix2=!0;var Pc=uh;function ah(n,e,t,i){let s=cp(i);switch(t){case Kc:return n*e;case Ps:return n*e/s.components*s.byteLength;case Ho:return n*e/s.components*s.byteLength;case os:return n*e*2/s.components*s.byteLength;case Wo:return n*e*2/s.components*s.byteLength;case $c:return n*e*3/s.components*s.byteLength;case Nn:return n*e*4/s.components*s.byteLength;case Xo:return n*e*4/s.components*s.byteLength;case ca:case ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ua:case fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yo:case Ko:return Math.max(n,16)*Math.max(e,8)/4;case qo:case Zo:return Math.max(n,8)*Math.max(e,8)/2;case $o:case jo:case Jo:case el:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qo:case da:case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case sl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case al:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ol:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ll:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case cl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case hl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ul:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case dl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case pl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ml:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case gl:case xl:case _l:return Math.ceil(n/4)*Math.ceil(e/4)*16;case yl:case vl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case pa:case Ml:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cp(n){switch(n){case Zt:case Xc:return{byteLength:1,components:1};case _r:case qc:case si:return{byteLength:2,components:1};case Go:case Vo:return{byteLength:2,components:4};case Dn:case ko:case qn:return{byteLength:4,components:1};case Yc:case Zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Qf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function fp(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<h.length;p++){let _=h[f],b=h[p];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++f,h[f]=b)}h.length=f+1;for(let p=0,_=h.length;p<_;p++){let b=h[p];n.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pp=`#ifdef USE_ALPHAHASH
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
#endif`,mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yp=`#ifdef USE_AOMAP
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
#endif`,vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mp=`#ifdef USE_BATCHING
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
#endif`,bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ep=`#ifdef USE_IRIDESCENCE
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
#endif`,Tp=`#ifdef USE_BUMPMAP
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fp=`#define PI 3.141592653589793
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
} // validated`,Op=`vec3 transformedNormal = objectNormal;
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
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jp=`#ifdef USE_GRADIENTMAP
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
}`,e1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s1=`#ifdef USE_ENVMAP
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
#endif`,r1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c1=`PhysicalMaterial material;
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
#endif`,h1=`uniform sampler2D dfgLUT;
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
}`,u1=`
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
#endif`,f1=`#if defined( RE_IndirectDiffuse )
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,m1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b1=`#if defined( USE_POINTS_UV )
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
#endif`,w1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E1=`#if defined( USE_MORPHCOLORS )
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
#endif`,T1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R1=`#ifdef USE_MORPHTARGETS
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
#endif`,C1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U1=`#ifdef USE_NORMALMAP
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
#endif`,F1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j1=`float getShadowMask() {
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
}`,Q1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J1=`#ifdef USE_SKINNING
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
#endif`,em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,am=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dm=`uniform sampler2D t2D;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform float backgroundBlurriness;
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`#include <common>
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
}`,ym=`#if DEPTH_PACKING == 3200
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
}`,vm=`#define DISTANCE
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
}`,Mm=`#define DISTANCE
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Rm=`#define LAMBERT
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
}`,Cm=`#define LAMBERT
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
}`,Im=`#define MATCAP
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
}`,Lm=`#define MATCAP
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
}`,Pm=`#define NORMAL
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
}`,Dm=`#define NORMAL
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
}`,Nm=`#define PHONG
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
}`,Um=`#define PHONG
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
}`,Fm=`#define STANDARD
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
}`,Om=`#define STANDARD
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
}`,zm=`#define TOON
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
}`,Bm=`#define TOON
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
}`,km=`uniform float size;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Hm=`uniform vec3 color;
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
}`,Wm=`uniform float rotation;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:dp,alphahash_pars_fragment:pp,alphamap_fragment:mp,alphamap_pars_fragment:gp,alphatest_fragment:xp,alphatest_pars_fragment:_p,aomap_fragment:yp,aomap_pars_fragment:vp,batching_pars_vertex:Mp,batching_vertex:bp,begin_vertex:wp,beginnormal_vertex:Sp,bsdfs:Ap,iridescence_fragment:Ep,bumpmap_pars_fragment:Tp,clipping_planes_fragment:Rp,clipping_planes_pars_fragment:Cp,clipping_planes_pars_vertex:Ip,clipping_planes_vertex:Lp,color_fragment:Pp,color_pars_fragment:Dp,color_pars_vertex:Np,color_vertex:Up,common:Fp,defaultnormal_vertex:Op,displacementmap_pars_vertex:zp,displacementmap_vertex:Bp,emissivemap_fragment:kp,emissivemap_pars_fragment:Gp,colorspace_fragment:Vp,colorspace_pars_fragment:Hp,envmap_fragment:Wp,envmap_common_pars_fragment:Xp,envmap_pars_fragment:qp,envmap_pars_vertex:Yp,envmap_physical_pars_fragment:s1,envmap_vertex:Zp,fog_vertex:Kp,fog_pars_vertex:$p,fog_fragment:jp,fog_pars_fragment:Qp,gradientmap_pars_fragment:Jp,lightmap_pars_fragment:e1,lights_lambert_fragment:t1,lights_lambert_pars_fragment:n1,lights_pars_begin:i1,lights_toon_fragment:r1,lights_toon_pars_fragment:a1,lights_phong_fragment:o1,lights_phong_pars_fragment:l1,lights_physical_fragment:c1,lights_physical_pars_fragment:h1,lights_fragment_begin:u1,lights_fragment_maps:f1,lights_fragment_end:d1,lightprobes_pars_fragment:p1,logdepthbuf_fragment:m1,logdepthbuf_pars_fragment:g1,logdepthbuf_pars_vertex:x1,logdepthbuf_vertex:_1,map_fragment:y1,map_pars_fragment:v1,map_particle_fragment:M1,map_particle_pars_fragment:b1,metalnessmap_fragment:w1,metalnessmap_pars_fragment:S1,morphinstance_vertex:A1,morphcolor_vertex:E1,morphnormal_vertex:T1,morphtarget_pars_vertex:R1,morphtarget_vertex:C1,normal_fragment_begin:I1,normal_fragment_maps:L1,normal_pars_fragment:P1,normal_pars_vertex:D1,normal_vertex:N1,normalmap_pars_fragment:U1,clearcoat_normal_fragment_begin:F1,clearcoat_normal_fragment_maps:O1,clearcoat_pars_fragment:z1,iridescence_pars_fragment:B1,opaque_fragment:k1,packing:G1,premultiplied_alpha_fragment:V1,project_vertex:H1,dithering_fragment:W1,dithering_pars_fragment:X1,roughnessmap_fragment:q1,roughnessmap_pars_fragment:Y1,shadowmap_pars_fragment:Z1,shadowmap_pars_vertex:K1,shadowmap_vertex:$1,shadowmask_pars_fragment:j1,skinbase_vertex:Q1,skinning_pars_vertex:J1,skinning_vertex:em,skinnormal_vertex:tm,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:am,transmission_pars_fragment:om,uv_pars_fragment:lm,uv_pars_vertex:cm,uv_vertex:hm,worldpos_vertex:um,background_vert:fm,background_frag:dm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:xm,depth_vert:_m,depth_frag:ym,distance_vert:vm,distance_frag:Mm,equirect_vert:bm,equirect_frag:wm,linedashed_vert:Sm,linedashed_frag:Am,meshbasic_vert:Em,meshbasic_frag:Tm,meshlambert_vert:Rm,meshlambert_frag:Cm,meshmatcap_vert:Im,meshmatcap_frag:Lm,meshnormal_vert:Pm,meshnormal_frag:Dm,meshphong_vert:Nm,meshphong_frag:Um,meshphysical_vert:Fm,meshphysical_frag:Om,meshtoon_vert:zm,meshtoon_frag:Bm,points_vert:km,points_frag:Gm,shadow_vert:Vm,shadow_frag:Hm,sprite_vert:Wm,sprite_frag:Xm},Ue={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},xi={basic:{uniforms:pn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:pn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:pn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:pn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:pn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:pn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:pn([Ue.points,Ue.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:pn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:pn([Ue.common,Ue.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:pn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:pn([Ue.sprite,Ue.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:pn([Ue.common,Ue.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:pn([Ue.lights,Ue.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};xi.physical={uniforms:pn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var wl={r:0,b:0,g:0},qm=new gt,Jf=new et;Jf.set(-1,0,0,0,1,0,0,0,1);function Ym(n,e,t,i,s,r){let a=new Oe(0),o=s===!0?0:1,l,c,u=null,h=0,f=null;function p(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let M=y.backgroundBlurriness>0;w=e.get(w,M)}return w}function _(y){let w=!1,M=p(y);M===null?g(a,o):M&&M.isColor&&(g(M,1),w=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(y,w){let M=p(w);M&&M.isCubeTexture?(c===void 0&&(c=new lt(new Vn(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:Ds(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,m,d){this.matrixWorld.copyPosition(d.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qm.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jf),c.material.toneMapped=ot.getTransfer(M.colorSpace)!==bt,(u!==M||h!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new lt(new Hn(2,2),new Bt({name:"BackgroundMaterial",uniforms:Ds(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ot.getTransfer(M.colorSpace)!==bt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,w){y.getRGB(wl,ih(n)),t.buffers.color.setClear(wl.r,wl.g,wl.b,w,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,w=1){a.set(y),o=w,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:_,addToRenderList:b,dispose:x}}function Zm(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(T,L,F,P,U){let V=!1,z=h(T,P,F,L);r!==z&&(r=z,c(r.object)),V=p(T,P,F,U),V&&_(T,P,F,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(T,L,F,P),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function u(T){return n.deleteVertexArray(T)}function h(T,L,F,P){let U=P.wireframe===!0,V=i[L.id];V===void 0&&(V={},i[L.id]=V);let z=T.isInstancedMesh===!0?T.id:0,X=V[z];X===void 0&&(X={},V[z]=X);let N=X[F.id];N===void 0&&(N={},X[F.id]=N);let H=N[U];return H===void 0&&(H=f(l()),N[U]=H),H}function f(T){let L=[],F=[],P=[];for(let U=0;U<t;U++)L[U]=0,F[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:P,object:T,attributes:{},index:null}}function p(T,L,F,P){let U=r.attributes,V=L.attributes,z=0,X=F.getAttributes();for(let N in X)if(X[N].location>=0){let J=U[N],de=V[N];if(de===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(de=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(de=T.instanceColor)),J===void 0||J.attribute!==de||de&&J.data!==de.data)return!0;z++}return r.attributesNum!==z||r.index!==P}function _(T,L,F,P){let U={},V=L.attributes,z=0,X=F.getAttributes();for(let N in X)if(X[N].location>=0){let J=V[N];J===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(J=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(J=T.instanceColor));let de={};de.attribute=J,J&&J.data&&(de.data=J.data),U[N]=de,z++}r.attributes=U,r.attributesNum=z,r.index=P}function b(){let T=r.newAttributes;for(let L=0,F=T.length;L<F;L++)T[L]=0}function g(T){x(T,0)}function x(T,L){let F=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;F[T]=1,P[T]===0&&(n.enableVertexAttribArray(T),P[T]=1),U[T]!==L&&(n.vertexAttribDivisor(T,L),U[T]=L)}function y(){let T=r.newAttributes,L=r.enabledAttributes;for(let F=0,P=L.length;F<P;F++)L[F]!==T[F]&&(n.disableVertexAttribArray(F),L[F]=0)}function w(T,L,F,P,U,V,z){z===!0?n.vertexAttribIPointer(T,L,F,U,V):n.vertexAttribPointer(T,L,F,P,U,V)}function M(T,L,F,P){b();let U=P.attributes,V=F.getAttributes(),z=L.defaultAttributeValues;for(let X in V){let N=V[X];if(N.location>=0){let H=U[X];if(H===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(H=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(H=T.instanceColor)),H!==void 0){let J=H.normalized,de=H.itemSize,fe=e.get(H);if(fe===void 0)continue;let q=fe.buffer,ae=fe.type,ve=fe.bytesPerElement,Pe=ae===n.INT||ae===n.UNSIGNED_INT||H.gpuType===ko;if(H.isInterleavedBufferAttribute){let Me=H.data,Be=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,ut=H.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let C=0;C<N.locationSize;C++)x(N.location+C,Me.meshPerAttribute);T.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let C=0;C<N.locationSize;C++)g(N.location+C);n.bindBuffer(n.ARRAY_BUFFER,q);for(let C=0;C<N.locationSize;C++)w(N.location+C,de/N.locationSize,ae,J,Be*ve,(ut+de/N.locationSize*C)*ve,Pe)}else{if(H.isInstancedBufferAttribute){for(let Me=0;Me<N.locationSize;Me++)x(N.location+Me,H.meshPerAttribute);T.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Me=0;Me<N.locationSize;Me++)g(N.location+Me);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Me=0;Me<N.locationSize;Me++)w(N.location+Me,de/N.locationSize,ae,J,de*ve,de/N.locationSize*Me*ve,Pe)}}else if(z!==void 0){let J=z[X];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(N.location,J);break;case 3:n.vertexAttrib3fv(N.location,J);break;case 4:n.vertexAttrib4fv(N.location,J);break;default:n.vertexAttrib1fv(N.location,J)}}}}y()}function S(){A();for(let T in i){let L=i[T];for(let F in L){let P=L[F];for(let U in P){let V=P[U];for(let z in V)u(V[z].object),delete V[z];delete P[U]}}delete i[T]}}function m(T){if(i[T.id]===void 0)return;let L=i[T.id];for(let F in L){let P=L[F];for(let U in P){let V=P[U];for(let z in V)u(V[z].object),delete V[z];delete P[U]}}delete i[T.id]}function d(T){for(let L in i){let F=i[L];for(let P in F){let U=F[P];if(U[T.id]===void 0)continue;let V=U[T.id];for(let z in V)u(V[z].object),delete V[z];delete U[T.id]}}}function v(T){for(let L in i){let F=i[L],P=T.isInstancedMesh===!0?T.id:0,U=F[P];if(U!==void 0){for(let V in U){let z=U[V];for(let X in z)u(z[X].object),delete z[X];delete U[V]}delete F[P],Object.keys(F).length===0&&delete i[L]}}}function A(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:m,releaseStatesOfObject:v,releaseStatesOfProgram:d,initAttributes:b,enableAttribute:g,disableUnusedAttributes:y}}function Km(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $m(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==Nn&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let v=d===si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Zt&&d!==qn&&!v&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),m=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:M,maxSamples:S,samples:m}}function jm(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ei,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let _=h.clippingPlanes,b=h.clipIntersection,g=h.clipShadows,x=n.get(h);if(!s||_===null||_.length===0||r&&!g)r?u(null):c();else{let y=r?0:i,w=y*4,M=x.clippingState||null;l.value=M,M=u(_,f,w,p);for(let S=0;S!==w;++S)M[S]=t[S];x.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,_){let b=h!==null?h.length:0,g=null;if(b!==0){if(g=l.value,_!==!0||g===null){let x=p+b*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<x)&&(g=new Float32Array(x));for(let w=0,M=p;w!==b;++w,M+=4)a.copy(h[w]).applyMatrix4(y,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var _a=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vn(5,5,5),r=new Bt({name:"CubemapFromEquirect",uniforms:Ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:Cs});r.uniforms.tEquirect.value=t;let a=new lt(s,r),o=t.minFilter;return t.minFilter===ii&&(t.minFilter=Ht),new pr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Lf=256,Qm=3,Jm=20,ed=256,td=16,e2=3,t2=new W,n2=new Oe,Al=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pr(1,10,null),this._boxMesh=new lt(new Vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=t2}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,_=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(n2));let g=new pr(i,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=_,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lf,Ef(e))}_fromTexture(e,t){e.mapping===Is||e.mapping===xr?this._setSize(e.image.length===0?Lf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Pf(e,!1,!1),i=Math.log2(e)-Qm;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Pf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Is||e.mapping===xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Df()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=i2(),this._integrationMaterial=s2());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/td);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-e2)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ed*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=r2());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Pf(n,e,t){return new _a(n,{minFilter:ii,generateMipmaps:e,type:si,colorSpace:Li,depthBuffer:t})}function ya(n,e,t){return new Bt({name:n,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:Mn,blending:Cs,depthTest:!1,depthWrite:!1})}function i2(){return ya("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ed}u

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
	`)}function s2(){return ya("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:td}},`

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
	`)}function r2(){return ya("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jm}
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
	`)}function Df(){return ya("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nf(){return ya("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function a2(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Oo||p===zo)if(e.has(f)){let _=e.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let b=new _a(_.height);return b.fromEquirectangularTexture(n,f),e.set(f,b),f.addEventListener("dispose",c),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,_=p===Oo||p===zo,b=p===Is||p===xr;if(_||b){let g=t.get(f),x=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new Al(n)),g=_?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return _&&y&&y.height>0||b&&y&&l(y)?(i===null&&(i=new Al(n)),g=_?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,p){return p===Oo?f.mapping=Is:p===zo&&(f.mapping=xr),f}function l(f){let p=0,_=6;for(let b=0;b<_;b++)f[b]!==void 0&&p++;return p===_}function c(f){let p=f.target;p.removeEventListener("dispose",c);let _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function o2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Hr("WebGLRenderer: "+i+" extension not supported."),s}}}function l2(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let g in _.attributes)e.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let b=r.get(_);b&&(e.remove(b),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(_){let b=_.attributes;for(let g in b)e.update(b[g],n.ARRAY_BUFFER)}function h(_){let b=_.index,g=_.attributes.position,x=0;if(g===void 0)return;let y=b!==null?b.array.length:g.array.length/3-1,w=g.count>=65535?es:Kr,M=new w(Math.ceil(y/3)*6,1),S=M.array;if(b!==null){let d=b.array;x=b.version;for(let v=0,A=0;v<y;v+=3){let E=d[v+0],T=d[v+1],L=d[v+2];S[A++]=E,S[A++]=T,S[A++]=T,S[A++]=L,S[A++]=L,S[A++]=E}}else{x=g.version;for(let d=0,v=0;d<y;d+=3){let A=d+0,E=d+1,T=d+2;S[v++]=A,S[v++]=E,S[v++]=E,S[v++]=T,S[v++]=T,S[v++]=A}}M.version=x;let m=r.get(_);m&&e.remove(m),r.set(_,M)}function f(_){let b=r.get(_);if(b){let g=_.index;g!==null&&b.version<g.version&&h(_)}else h(_);return r.get(_)}function p(){for(let _ in s){let b=s[_].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function c2(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*a),t.update(f,i,1)}function c(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,h*a,p),t.update(f,i,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,p);let b=0;for(let g=0;g<p;g++)b+=f[g];t.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function h2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function u2(n,e,t){let i=new WeakMap,s=new pt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let A=function(){d.dispose(),i.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;p===!0&&(w=1),_===!0&&(w=2),b===!0&&(w=3);let M=o.attributes.position.count*w,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let m=new Float32Array(M*S*4*h),d=new Yr(m,M,S,h);d.type=qn,d.needsUpdate=!0;let v=w*4;for(let E=0;E<h;E++){let T=g[E],L=x[E],F=y[E],P=M*S*4*E;for(let U=0;U<T.count;U++){let V=U*v;p===!0&&(s.fromBufferAttribute(T,U),m[P+V+0]=s.x,m[P+V+1]=s.y,m[P+V+2]=s.z,m[P+V+3]=0),_===!0&&(s.fromBufferAttribute(L,U),m[P+V+4]=s.x,m[P+V+5]=s.y,m[P+V+6]=s.z,m[P+V+7]=0),b===!0&&(s.fromBufferAttribute(F,U),m[P+V+8]=s.x,m[P+V+9]=s.y,m[P+V+10]=s.z,m[P+V+11]=F.itemSize===4?s.w:1)}}f={count:h,texture:d,size:new Je(M,S)},i.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function f2(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var d2={[Oc]:"LINEAR_TONE_MAPPING",[zc]:"REINHARD_TONE_MAPPING",[Bc]:"CINEON_TONE_MAPPING",[kc]:"ACES_FILMIC_TONE_MAPPING",[Vc]:"AGX_TONE_MAPPING",[Hc]:"NEUTRAL_TONE_MAPPING",[Gc]:"CUSTOM_TONE_MAPPING"};function p2(n,e,t,i,s,r){let a=new yn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new yt;u.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let h=new Mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new lt(u,h),p=new Ts(-1,1,1,-1,0,1),_=null,b=null,g=!1,x,y=null,w=[],M=!1;this.setSize=function(S,m){a.setSize(S,m),o!==null&&o.setSize(S,m),l!==null&&l.setSize(S,m);for(let d=0;d<w.length;d++){let v=w[d];v.setSize&&v.setSize(S,m)}},this.setEffects=function(S){w=S,M=w.length>0&&w[0].isRenderPass===!0;let m=a.width,d=a.height;w.length>0&&o===null&&(o=new yn(m,d,{type:si,depthBuffer:!1,stencilBuffer:!1}),l=new yn(m,d,{type:si,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&w.some(A=>A.needsDepthTexture===!0);v!==(a.depthTexture!==null)&&(v===!0&&c===null&&(c=new ti(m,d),r===!0&&(c.format=Oi,c.type=Ls)),a.dispose(),a.depthTexture=v?c:null,a.resolveDepthBuffer=v,a.storeMultisampledDepthBuffer=v);for(let A=0;A<w.length;A++){let E=w[A];E.setSize&&E.setSize(m,d),v&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(S,m){if(g||S.toneMapping===mi&&w.length===0)return!1;if(y=m,m!==null){let d=m.width,v=m.height;(a.width!==d||a.height!==v)&&this.setSize(d,v)}return M===!1&&S.setRenderTarget(a),x=S.toneMapping,S.toneMapping=mi,!0},this.hasRenderPass=function(){return M},this.end=function(S,m){S.toneMapping=x,g=!0;let d=a,v=o;for(let A=0;A<w.length;A++){let E=w[A];E.enabled!==!1&&(E.render(S,v,d,m),E.needsSwap!==!1&&(d=v,v=v===o?l:o))}if(_!==S.outputColorSpace||b!==S.toneMapping){_=S.outputColorSpace,b=S.toneMapping,h.defines={},ot.getTransfer(_)===bt&&(h.defines.SRGB_TRANSFER="");let A=d2[b];A&&(h.defines[A]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=d.texture,S.setRenderTarget(y),S.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var nd=new _n,id=new ti(1,1),sd=new Jr(1),rd=new Yr,ad=new _o,od=new Qr,Uf=[],Ff=[],Of=new Float32Array(16),zf=new Float32Array(9),Bf=new Float32Array(4);function Mr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Uf[s];if(r===void 0&&(r=new Float32Array(s),Uf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function El(n,e){let t=Ff[e];t===void 0&&(t=new Int32Array(e),Ff[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function m2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function g2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function x2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function _2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),$t(t,e)}}function y2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Kt(t,i))return;Bf.set(i),n.uniformMatrix2fv(this.addr,!1,Bf),$t(t,i)}}function v2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Kt(t,i))return;zf.set(i),n.uniformMatrix3fv(this.addr,!1,zf),$t(t,i)}}function M2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Kt(t,i))return;Of.set(i),n.uniformMatrix4fv(this.addr,!1,Of),$t(t,i)}}function b2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function w2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function S2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),$t(t,e)}}function A2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function E2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function T2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function R2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function C2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function Tl(n){return n.version===0&&(n.compareFunction=Jc,n.needsUpdate=!0),n}function I2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Tl(id):r=nd,t.setTexture2D(e||r,s)}function L2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ad,s)}function P2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Tl(sd):r=od,t.setTextureCube(e||r,s)}function D2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||rd,s)}function N2(n){switch(n){case 5126:return m2;case 35664:return g2;case 35665:return x2;case 35666:return _2;case 35674:return y2;case 35675:return v2;case 35676:return M2;case 5124:case 35670:return b2;case 35667:case 35671:return w2;case 35668:case 35672:return S2;case 35669:case 35673:return A2;case 5125:return E2;case 36294:return T2;case 36295:return R2;case 36296:return C2;case 35678:case 36198:case 36298:case 36306:case 35682:return I2;case 35679:case 36299:case 36307:return L2;case 35680:case 36300:case 36308:case 36293:return P2;case 36289:case 36303:case 36311:case 36292:return D2}}function U2(n,e){n.uniform1fv(this.addr,e)}function F2(n,e){let t=Mr(e,this.size,2);n.uniform2fv(this.addr,t)}function O2(n,e){let t=Mr(e,this.size,3);n.uniform3fv(this.addr,t)}function z2(n,e){let t=Mr(e,this.size,4);n.uniform4fv(this.addr,t)}function B2(n,e){let t=Mr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function k2(n,e){let t=Mr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function G2(n,e){let t=Mr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function V2(n,e){n.uniform1iv(this.addr,e)}function H2(n,e){n.uniform2iv(this.addr,e)}function W2(n,e){n.uniform3iv(this.addr,e)}function X2(n,e){n.uniform4iv(this.addr,e)}function q2(n,e){n.uniform1uiv(this.addr,e)}function Y2(n,e){n.uniform2uiv(this.addr,e)}function Z2(n,e){n.uniform3uiv(this.addr,e)}function K2(n,e){n.uniform4uiv(this.addr,e)}function $2(n,e,t){let i=this.cache,s=e.length,r=El(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Tl(id):a=nd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function j2(n,e,t){let i=this.cache,s=e.length,r=El(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ad,r[a])}function Q2(n,e,t){let i=this.cache,s=e.length,r=El(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Tl(sd):a=od;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function J2(n,e,t){let i=this.cache,s=e.length,r=El(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||rd,r[a])}function eg(n){switch(n){case 5126:return U2;case 35664:return F2;case 35665:return O2;case 35666:return z2;case 35674:return B2;case 35675:return k2;case 35676:return G2;case 5124:case 35670:return V2;case 35667:case 35671:return H2;case 35668:case 35672:return W2;case 35669:case 35673:return X2;case 5125:return q2;case 36294:return Y2;case 36295:return Z2;case 36296:return K2;case 35678:case 36198:case 36298:case 36306:case 35682:return $2;case 35679:case 36299:case 36307:return j2;case 35680:case 36300:case 36308:case 36293:return Q2;case 36289:case 36303:case 36311:case 36292:return J2}}var ph=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=N2(t.type)}},mh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=eg(t.type)}},gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},fh=/(\w+)(\])?(\[|\.)?/g;function kf(n,e){n.seq.push(e),n.map[e.id]=e}function tg(n,e,t){let i=n.name,s=i.length;for(fh.lastIndex=0;;){let r=fh.exec(i),a=fh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){kf(t,c===void 0?new ph(o,n,e):new mh(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new gh(o),kf(t,h)),t=h}}}var yr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);tg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Gf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ng=37297,ig=0;function sg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Vf=new et;function rg(n){ot._getMatrix(Vf,ot.workingColorSpace,n);let e=`mat3( ${Vf.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case Xr:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Hf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+sg(n.getShaderSource(e),o)}else return r}function ag(n,e){let t=rg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var og={[Oc]:"Linear",[zc]:"Reinhard",[Bc]:"Cineon",[kc]:"ACESFilmic",[Vc]:"AgX",[Hc]:"Neutral",[Gc]:"Custom"};function lg(n,e){let t=og[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sl=new W;function cg(){ot.getLuminanceCoefficients(Sl);let n=Sl.x.toFixed(4),e=Sl.y.toFixed(4),t=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function ug(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function fg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function xa(n){return n!==""}function Wf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(n){return n.replace(dg,pg)}function pg(n,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return xh(t)}var mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qf(n){return n.replace(mg,gg)}function gg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var xg={[oa]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function _g(n){return xg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yg={[xr]:"ENVMAP_MODE_REFRACTION"};function vg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":yg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mg={[Fo]:"ENVMAP_BLENDING_MULTIPLY",[hf]:"ENVMAP_BLENDING_MIX",[uf]:"ENVMAP_BLENDING_ADD"};function bg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Mg[n.combine]||"ENVMAP_BLENDING_NONE"}function wg(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=_g(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=vg(t),h=bg(t),f=hg(t),p=ug(r),_=s.createProgram(),b,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xa).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xa).join(`
`),g.length>0&&(g+=`
`)):(b=[Yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),g=[Yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?ct.tonemapping_pars_fragment:"",t.toneMapping!==mi?lg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,ag("linearToOutputTexel",t.outputColorSpace),cg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),a=xh(a),a=Wf(a,t),a=Xf(a,t),o=xh(o),o=Wf(o,t),o=Xf(o,t),a=qf(a),o=qf(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=x+b+a,w=x+g+o,M=Gf(s,s.VERTEX_SHADER,y),S=Gf(s,s.FRAGMENT_SHADER,w);s.attachShader(_,M),s.attachShader(_,S),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function m(E){if(n.debug.checkShaderErrors){let T=s.getProgramInfoLog(_)||"",L=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(S)||"",P=T.trim(),U=L.trim(),V=F.trim(),z=!0,X=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,M,S);else{let N=Hf(s,M,"vertex"),H=Hf(s,S,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+N+`
`+H)}else P!==""?je("WebGLProgram: Program Info Log:",P):(U===""||V==="")&&(X=!1);X&&(E.diagnostics={runnable:z,programLog:P,vertexShader:{log:U,prefix:b},fragmentShader:{log:V,prefix:g}})}s.deleteShader(M),s.deleteShader(S),d=new yr(s,_),v=fg(s,_)}let d;this.getUniforms=function(){return d===void 0&&m(this),d};let v;this.getAttributes=function(){return v===void 0&&m(this),v};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(_,ng)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ig++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=S,this}var Sg=0,_h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new yh(e),t.set(e,i)),i}},yh=class{constructor(e){this.id=Sg++,this.code=e,this.usedTimes=0}};function Ag(n){return n===os||n===da||n===pa}function Eg(n,e,t,i,s,r){let a=new Zr,o=new _h,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}function _(d,v,A,E,T,L){let F=E.fog,P=T.geometry,U=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?E.environment:null,V=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,z=e.get(d.envMap||U,V),X=f[d.type],N=i.precision;d.precision!==null&&(N=i.getMaxPrecision(d.precision),N!==d.precision&&je("WebGLProgram.getParameters:",d.precision,"not supported, using",N,"instead."));let H=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,J=H!==void 0?H.length:0,de=0;P.morphAttributes.position!==void 0&&(de=1),P.morphAttributes.normal!==void 0&&(de=2),P.morphAttributes.color!==void 0&&(de=3);let fe,q,ae,ve;if(X){let Ne=xi[X];fe=Ne.vertexShader,q=Ne.fragmentShader}else{fe=d.vertexShader,q=d.fragmentShader;let Ne=o.getVertexShaderStage(d),St=o.getFragmentShaderStage(d);o.update(d,Ne,St),ae=Ne.id,ve=St.id}let Pe=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),Be=T.isInstancedMesh===!0,ut=T.isBatchedMesh===!0,C=!!d.map,k=!!d.matcap,Q=!!z,Y=Q&&z.isPMREMTexture===!0,K=!!d.aoMap,oe=!!d.lightMap,me=!!d.bumpMap&&d.wireframe===!1,ne=!!d.normalMap,ge=!!d.displacementMap,pe=!!d.emissiveMap,ue=!!d.metalnessMap,ie=!!d.roughnessMap,Se=d.anisotropy>0,O=d.clearcoat>0,ze=d.diffuseRoughness>0,ye=d.dispersion>0,Xe=d.retroreflectivity>0,xe=d.iridescence>0,ht=d.sheen>0,De=d.transmission>0,Ge=Se&&!!d.anisotropyMap,D=O&&!!d.clearcoatMap,R=O&&!!d.clearcoatNormalMap,Z=O&&!!d.clearcoatRoughnessMap,_e=ze&&!!d.diffuseRoughnessMap,he=xe&&!!d.iridescenceMap,Ae=xe&&!!d.iridescenceThicknessMap,Ie=ht&&!!d.sheenColorMap,re=ht&&!!d.sheenRoughnessMap,le=!!d.specularMap,Te=!!d.specularColorMap,B=!!d.specularIntensityMap,ce=De&&!!d.transmissionMap,se=De&&!!d.thicknessMap,Re=!!d.gradientMap,we=!!d.alphaMap,Ee=d.alphaTest>0,qe=!!d.alphaHash,at=!!d.extensions,be=mi;d.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(be=n.toneMapping);let Ze=Y?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,it={shaderID:X,shaderType:d.type,shaderName:d.name,vertexShader:fe,fragmentShader:q,defines:d.defines,customVertexShaderID:ae,customFragmentShaderID:ve,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:N,batching:ut,batchingColor:ut&&T._colorsTexture!==null,instancing:Be,instancingColor:Be&&T.instanceColor!==null,instancingMorph:Be&&T.morphTexture!==null,outputColorSpace:Pe===null?n.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:C,matcap:k,envMap:Q,envMapMode:Q&&z.mapping,envMapPMREM:Y,envMapMaxLod:Y?Ze.length-1:null,envMapSize:Y?Ze[0].width:null,aoMap:K,lightMap:oe,bumpMap:me,normalMap:ne,displacementMap:ge,emissiveMap:pe,normalMapObjectSpace:ne&&d.normalMapType===pf,normalMapTangentSpace:ne&&d.normalMapType===bl,packedNormalMap:ne&&d.normalMapType===bl&&Ag(d.normalMap.format),metalnessMap:ue,roughnessMap:ie,anisotropy:Se,anisotropyMap:Ge,clearcoat:O,clearcoatMap:D,clearcoatNormalMap:R,clearcoatRoughnessMap:Z,diffuseRoughness:ze,diffuseRoughnessMap:_e,dispersion:ye,retroreflection:Xe,iridescence:xe,iridescenceMap:he,iridescenceThicknessMap:Ae,sheen:ht,sheenColorMap:Ie,sheenRoughnessMap:re,specularMap:le,specularColorMap:Te,specularIntensityMap:B,transmission:De,transmissionMap:ce,thicknessMap:se,gradientMap:Re,opaque:d.transparent===!1&&d.blending===gr&&d.alphaToCoverage===!1,alphaMap:we,alphaTest:Ee,alphaHash:qe,combine:d.combine,mapUv:C&&p(d.map.channel),aoMapUv:K&&p(d.aoMap.channel),lightMapUv:oe&&p(d.lightMap.channel),bumpMapUv:me&&p(d.bumpMap.channel),normalMapUv:ne&&p(d.normalMap.channel),displacementMapUv:ge&&p(d.displacementMap.channel),emissiveMapUv:pe&&p(d.emissiveMap.channel),metalnessMapUv:ue&&p(d.metalnessMap.channel),roughnessMapUv:ie&&p(d.roughnessMap.channel),anisotropyMapUv:Ge&&p(d.anisotropyMap.channel),clearcoatMapUv:D&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:R&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:he&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:re&&p(d.sheenRoughnessMap.channel),specularMapUv:le&&p(d.specularMap.channel),specularColorMapUv:Te&&p(d.specularColorMap.channel),specularIntensityMapUv:B&&p(d.specularIntensityMap.channel),transmissionMapUv:ce&&p(d.transmissionMap.channel),thicknessMapUv:se&&p(d.thicknessMap.channel),alphaMapUv:we&&p(d.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ne||Se),vertexNormals:!!P.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!P.attributes.uv&&(C||we),fog:!!F,useFog:d.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||P.attributes.normal===void 0&&ne===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Me,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:de,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:L.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:be,decodeVideoTexture:C&&d.map.isVideoTexture===!0&&ot.getTransfer(d.map.colorSpace)===bt,decodeVideoTextureEmissive:pe&&d.emissiveMap.isVideoTexture===!0&&ot.getTransfer(d.emissiveMap.colorSpace)===bt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===pi,flipSided:d.side===Mn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:at&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&d.extensions.multiDraw===!0||ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function b(d){let v=[];if(d.shaderID?v.push(d.shaderID):(v.push(d.customVertexShaderID),v.push(d.customFragmentShaderID)),d.defines!==void 0)for(let A in d.defines)v.push(A),v.push(d.defines[A]);return d.isRawShaderMaterial===!1&&(g(v,d),x(v,d),v.push(n.outputColorSpace)),v.push(d.customProgramCacheKey),v.join()}function g(d,v){d.push(v.precision),d.push(v.outputColorSpace),d.push(v.envMapMode),d.push(v.envMapPMREM),d.push(v.envMapMaxLod),d.push(v.envMapSize),d.push(v.mapUv),d.push(v.alphaMapUv),d.push(v.lightMapUv),d.push(v.aoMapUv),d.push(v.bumpMapUv),d.push(v.normalMapUv),d.push(v.displacementMapUv),d.push(v.emissiveMapUv),d.push(v.metalnessMapUv),d.push(v.roughnessMapUv),d.push(v.anisotropyMapUv),d.push(v.clearcoatMapUv),d.push(v.clearcoatNormalMapUv),d.push(v.clearcoatRoughnessMapUv),d.push(v.diffuseRoughnessMapUv),d.push(v.iridescenceMapUv),d.push(v.iridescenceThicknessMapUv),d.push(v.sheenColorMapUv),d.push(v.sheenRoughnessMapUv),d.push(v.specularMapUv),d.push(v.specularColorMapUv),d.push(v.specularIntensityMapUv),d.push(v.transmissionMapUv),d.push(v.thicknessMapUv),d.push(v.combine),d.push(v.fogExp2),d.push(v.sizeAttenuation),d.push(v.morphTargetsCount),d.push(v.numSunLights),d.push(v.numDirLights),d.push(v.numPointLights),d.push(v.numSpotLights),d.push(v.numSpotLightMaps),d.push(v.numHemiLights),d.push(v.numRectAreaLights),d.push(v.numSunLightShadows),d.push(v.numDirLightShadows),d.push(v.numPointLightShadows),d.push(v.numSpotLightShadows),d.push(v.numSpotLightShadowsWithMaps),d.push(v.numLightProbes),d.push(v.numLightProbeGrids),d.push(v.shadowMapType),d.push(v.toneMapping),d.push(v.numClippingPlanes),d.push(v.numClipIntersection),d.push(v.depthPacking)}function x(d,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function y(d){let v=f[d.type],A;if(v){let E=xi[v];A=Rf.clone(E.uniforms)}else A=d.uniforms;return A}function w(d,v){let A=u.get(v);return A!==void 0?++A.usedTimes:(A=new wg(n,v,d,s),c.push(A),u.set(v,A)),A}function M(d){if(--d.usedTimes===0){let v=c.indexOf(d);c[v]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}}function S(d){o.remove(d)}function m(){o.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:y,acquireProgram:w,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:m}}function Tg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Rg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Zf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Kf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,_,b,g,x){let y=n[e];return y===void 0?(y={id:f.id,object:f,geometry:p,material:_,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:g,group:x},n[e]=y):(y.id=f.id,y.object=f,y.geometry=p,y.material=_,y.materialVariant=a(f),y.groupOrder=b,y.renderOrder=f.renderOrder,y.z=g,y.group=x),e++,y}function l(f,p,_,b,g,x,y){y.reversedDepth===!0&&(g=-g);let w=o(f,p,_,b,g,x);_.transmission>0?i.push(w):_.transparent===!0?s.push(w):t.push(w)}function c(f,p,_,b,g,x){let y=o(f,p,_,b,g,x);_.transmission>0?i.unshift(y):_.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,p){t.length>1&&t.sort(f||Rg),i.length>1&&i.sort(p||Zf),s.length>1&&s.sort(p||Zf)}function h(){for(let f=e,p=n.length;f<p;f++){let _=n[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Cg(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Kf,n.set(i,[a])):s>=r.length?(a=new Kf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ig(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Oe};break;case"SpotLight":t={position:new W,direction:new W,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function Lg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Pg=0;function Dg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ng(n){let e=new Ig,t=Lg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new W);let s=new W,r=new gt,a=new gt;function o(c){let u=0,h=0,f=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let p=0,_=0,b=0,g=0,x=0,y=0,w=0,M=0,S=0,m=0,d=0,v=0,A=0,E=0;c.sort(Dg);for(let L=0,F=c.length;L<F;L++){let P=c[L],U=P.color,V=P.intensity,z=P.distance,X=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===os?X=P.shadow.map.texture:X=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=U.r*V,h+=U.g*V,f+=U.b*V;else if(P.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(P.sh.coefficients[N],V);E++}else if(P.isSunLight){let N=e.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,J=t.get(P);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[_]=J,i.sunShadowMap[_]=X;let de=H.getViewportCount();for(let fe=0;fe<de;fe++)i.sunShadowMatrix[b+fe]=H.getMatrix(fe),i.sunShadowCascade[b+fe]=H._cascadeData[fe];b+=de,_++}i.sun[p]=N,p++}else if(P.isDirectionalLight){let N=e.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,J=t.get(P);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,i.directionalShadow[g]=J,i.directionalShadowMap[g]=X,i.directionalShadowMatrix[g]=P.shadow.matrix,S++}i.directional[g]=N,g++}else if(P.isSpotLight){let N=e.get(P);N.position.setFromMatrixPosition(P.matrixWorld),N.color.copy(U).multiplyScalar(V),N.distance=z,N.coneCos=Math.cos(P.angle),N.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),N.decay=P.decay,i.spot[y]=N;let H=P.shadow;if(P.map&&(i.spotLightMap[v]=P.map,v++,H.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[y]=H.matrix,P.castShadow){let J=t.get(P);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,i.spotShadow[y]=J,i.spotShadowMap[y]=X,d++}y++}else if(P.isRectAreaLight){let N=e.get(P);N.color.copy(U).multiplyScalar(V),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),i.rectArea[w]=N,w++}else if(P.isPointLight){let N=e.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),N.distance=P.distance,N.decay=P.decay,P.castShadow){let H=P.shadow,J=t.get(P);J.shadowIntensity=H.intensity,J.shadowBias=H.bias,J.shadowNormalBias=H.normalBias,J.shadowRadius=H.radius,J.shadowMapSize=H.mapSize,J.shadowCameraNear=H.camera.near,J.shadowCameraFar=H.camera.far,i.pointShadow[x]=J,i.pointShadowMap[x]=X,i.pointShadowMatrix[x]=P.shadow.matrix,m++}i.point[x]=N,x++}else if(P.isHemisphereLight){let N=e.get(P);N.skyColor.copy(P.color).multiplyScalar(V),N.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[M]=N,M++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let T=i.hash;(T.sunLength!==p||T.directionalLength!==g||T.pointLength!==x||T.spotLength!==y||T.rectAreaLength!==w||T.hemiLength!==M||T.numSunShadows!==_||T.numDirectionalShadows!==S||T.numPointShadows!==m||T.numSpotShadows!==d||T.numSpotMaps!==v||T.numLightProbes!==E)&&(i.sun.length=p,i.directional.length=g,i.spot.length=y,i.rectArea.length=w,i.point.length=x,i.hemi.length=M,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=m,i.pointShadowMap.length=m,i.pointShadowMatrix.length=m,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+v-A,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=E,T.sunLength=p,T.directionalLength=g,T.pointLength=x,T.spotLength=y,T.rectAreaLength=w,T.hemiLength=M,T.numSunShadows=_,T.numDirectionalShadows=S,T.numPointShadows=m,T.numSpotShadows=d,T.numSpotMaps=v,T.numLightProbes=E,i.version=Pg++)}function l(c,u){let h=0,f=0,p=0,_=0,b=0,g=0,x=u.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let M=c[y];if(M.isSunLight){let S=i.sun[h];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(x),h++}else if(M.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),f++}else if(M.isSpotLight){let S=i.spot[_];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),_++}else if(M.isRectAreaLight){let S=i.rectArea[b];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(x),a.identity(),r.copy(M.matrixWorld),r.premultiply(x),a.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),b++}else if(M.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(x),p++}else if(M.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:i}}function $f(n){let e=new Ng(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ug(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new $f(n),e.set(s,[o])):r>=a.length?(o=new $f(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Og=`uniform sampler2D shadow_pass;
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
}`,zg=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Bg=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],jf=new gt,ga=new W,dh=new W;function kg(n,e,t){let i=new ts,s=new Je,r=new Je,a=new pt,o=new bo,l=new wo,c={},u=t.maxTextureSize,h={[as]:Mn,[Mn]:as,[pi]:pi},f=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:Fg,fragmentShader:Og}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let _=new yt;_.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new lt(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oa;let x=this.type;this.render=function(m,d,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||m.length===0)return;this.type===Yu&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oa);let A=n.getRenderTarget(),E=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Cs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=x!==this.type;F&&d.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(U=>U.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,U=m.length;P<U;P++){let V=m[P],z=V.shadow;if(z===void 0){je("WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let X=z.getFrameExtents();s.multiply(X),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,z.mapSize.y=r.y));let N=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=N,z.map===null||F===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===mr){if(V.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new yn(s.x,s.y,{format:os,type:si,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),z.map.texture.name=V.name+".shadowMap",z.map.depthTexture=new ti(s.x,s.y,qn),z.map.depthTexture.name=V.name+".shadowMapDepth",z.map.depthTexture.format=Ii,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=wt,z.map.depthTexture.magFilter=wt}else V.isPointLight?(z.map=new _a(s.x),z.map.depthTexture=new Jr(s.x,Dn)):(z.map=new yn(s.x,s.y),z.map.depthTexture=new ti(s.x,s.y,Dn)),z.map.depthTexture.name=V.name+".shadowMap",z.map.depthTexture.format=Ii,this.type===oa?(z.map.depthTexture.compareFunction=N?Qc:jc,z.map.depthTexture.minFilter=Ht,z.map.depthTexture.magFilter=Ht):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=wt,z.map.depthTexture.magFilter=wt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let H=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();V.isPointLight!==!0&&z.updateMatrices(V,v);let J=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:v.layers;for(let de=0;de<H;de++){let fe=z.getCamera(de);if(V.isPointLight){let q=z.camera,ae=z.matrix,ve=V.distance||q.far;ve!==q.far&&(q.far=ve,q.updateProjectionMatrix()),ga.setFromMatrixPosition(V.matrixWorld),q.position.copy(ga),dh.copy(q.position),dh.add(zg[de]),q.up.copy(Bg[de]),q.lookAt(dh),q.updateMatrixWorld(),ae.makeTranslation(-ga.x,-ga.y,-ga.z),jf.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(jf,q.coordinateSystem,q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,de),n.clear();else{de===0&&(n.setRenderTarget(z.map),n.clear());let q=z.getViewport(de);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),L.viewport(a)}i=z.getFrustum(de),M(d,v,fe,V,J,this.type)}z.isPointLightShadow!==!0&&this.type===mr&&y(z,v),z.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(A,E,T)};function y(m,d){let v=e.update(b);f.defines.VSM_SAMPLES!==m.blurSamples&&(f.defines.VSM_SAMPLES=m.blurSamples,p.defines.VSM_SAMPLES=m.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),m.mapPass===null?m.mapPass=new yn(s.x,s.y,{format:os,type:si}):(m.mapPass.width!==m.map.width||m.mapPass.height!==m.map.height)&&m.mapPass.setSize(m.map.width,m.map.height),f.uniforms.shadow_pass.value=m.map.depthTexture,f.uniforms.resolution.value.set(m.map.width,m.map.height),f.uniforms.radius.value=m.radius,n.setRenderTarget(m.mapPass),n.clear(),n.renderBufferDirect(d,null,v,f,b,null),p.uniforms.shadow_pass.value=m.mapPass.texture,p.uniforms.resolution.value.set(m.map.width,m.map.height),p.uniforms.radius.value=m.radius,n.setRenderTarget(m.map),n.clear(),n.renderBufferDirect(d,null,v,p,b,null)}function w(m,d,v,A){let E=null,T=v.isPointLight===!0?m.customDistanceMaterial:m.customDepthMaterial;if(T!==void 0)E=T;else if(E=v.isPointLight===!0?l:o,n.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let L=E.uuid,F=d.uuid,P=c[L];P===void 0&&(P={},c[L]=P);let U=P[F];U===void 0&&(U=E.clone(),P[F]=U,d.addEventListener("dispose",S)),E=U}if(E.visible=d.visible,E.wireframe=d.wireframe,A===mr?E.side=d.shadowSide!==null?d.shadowSide:d.side:E.side=d.shadowSide!==null?d.shadowSide:h[d.side],E.alphaMap=d.alphaMap,E.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,E.map=d.map,E.clipShadows=d.clipShadows,E.clippingPlanes=d.clippingPlanes,E.clipIntersection=d.clipIntersection,E.displacementMap=d.displacementMap,E.displacementScale=d.displacementScale,E.displacementBias=d.displacementBias,E.wireframeLinewidth=d.wireframeLinewidth,E.linewidth=d.linewidth,v.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=n.properties.get(E);L.light=v}return E}function M(m,d,v,A,E,T){if(m.visible===!1)return;if(m.layers.test(E)&&(m.isMesh||m.isLine||m.isPoints)&&(m.castShadow||m.receiveShadow&&T===mr)&&(!m.frustumCulled||m.intersectsFrustum(i))){m.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,m.matrixWorld);let P=e.update(m),U=m.material;if(Array.isArray(U)){let V=P.groups;for(let z=0,X=V.length;z<X;z++){let N=V[z],H=U[N.materialIndex];if(H&&H.visible){let J=w(m,H,A,T);m.onBeforeShadow(n,m,d,v,P,J,N),n.renderBufferDirect(v,null,P,J,m,N),m.onAfterShadow(n,m,d,v,P,J,N)}}}else if(U.visible){let V=w(m,U,A,T);m.onBeforeShadow(n,m,d,v,P,V,null),n.renderBufferDirect(v,null,P,V,m,null),m.onAfterShadow(n,m,d,v,P,V,null)}}let F=m.children;for(let P=0,U=F.length;P<U;P++)M(F[P],d,v,A,E,T)}function S(m){m.target.removeEventListener("dispose",S);for(let v in c){let A=c[v],E=m.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function Gg(n,e){function t(){let B=!1,ce=new pt,se=null,Re=new pt(0,0,0,0);return{setMask:function(we){se!==we&&!B&&(n.colorMask(we,we,we,we),se=we)},setLocked:function(we){B=we},setClear:function(we,Ee,qe,at,be){be===!0&&(we*=at,Ee*=at,qe*=at),ce.set(we,Ee,qe,at),Re.equals(ce)===!1&&(n.clearColor(we,Ee,qe,at),Re.copy(ce))},reset:function(){B=!1,se=null,Re.set(-1,0,0,0)}}}function i(){let B=!1,ce=!1,se=null,Re=null,we=null;return{setReversed:function(Ee){if(ce!==Ee){let qe=e.get("EXT_clip_control");Ee?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),ce=Ee;let at=we;we=null,this.setClear(at)}},getReversed:function(){return ce},setTest:function(Ee){Ee?Me(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(Ee){se!==Ee&&!B&&(n.depthMask(Ee),se=Ee)},setFunc:function(Ee){if(ce&&(Ee=Af[Ee]),Re!==Ee){switch(Ee){case ro:n.depthFunc(n.NEVER);break;case ao:n.depthFunc(n.ALWAYS);break;case oo:n.depthFunc(n.LESS);break;case or:n.depthFunc(n.LEQUAL);break;case lo:n.depthFunc(n.EQUAL);break;case co:n.depthFunc(n.GEQUAL);break;case lr:n.depthFunc(n.GREATER);break;case ho:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Re=Ee}},setLocked:function(Ee){B=Ee},setClear:function(Ee){we!==Ee&&(we=Ee,ce&&(Ee=1-Ee),n.clearDepth(Ee))},reset:function(){B=!1,se=null,Re=null,we=null,ce=!1}}}function s(){let B=!1,ce=null,se=null,Re=null,we=null,Ee=null,qe=null,at=null,be=null;return{setTest:function(Ze){B||(Ze?Me(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(Ze){ce!==Ze&&!B&&(n.stencilMask(Ze),ce=Ze)},setFunc:function(Ze,it,Ne){(se!==Ze||Re!==it||we!==Ne)&&(n.stencilFunc(Ze,it,Ne),se=Ze,Re=it,we=Ne)},setOp:function(Ze,it,Ne){(Ee!==Ze||qe!==it||at!==Ne)&&(n.stencilOp(Ze,it,Ne),Ee=Ze,qe=it,at=Ne)},setLocked:function(Ze){B=Ze},setClear:function(Ze){be!==Ze&&(n.clearStencil(Ze),be=Ze)},reset:function(){B=!1,ce=null,se=null,Re=null,we=null,Ee=null,qe=null,at=null,be=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},h={},f={},p=new WeakMap,_=[],b=null,g=!1,x=null,y=null,w=null,M=null,S=null,m=null,d=null,v=new Oe(0,0,0),A=0,E=!1,T=null,L=null,F=null,P=null,U=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,X=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(N)[1]),z=X>=1):N.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),z=X>=2);let H=null,J={},de=n.getParameter(n.SCISSOR_BOX),fe=n.getParameter(n.VIEWPORT),q=new pt().fromArray(de),ae=new pt().fromArray(fe);function ve(B,ce,se,Re){let we=new Uint8Array(4),Ee=n.createTexture();n.bindTexture(B,Ee),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qe=0;qe<se;qe++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,Re,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(ce+qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return Ee}let Pe={};Pe[n.TEXTURE_2D]=ve(n.TEXTURE_2D,n.TEXTURE_2D,1),Pe[n.TEXTURE_CUBE_MAP]=ve(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[n.TEXTURE_2D_ARRAY]=ve(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pe[n.TEXTURE_3D]=ve(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(n.DEPTH_TEST),a.setFunc(or),me(!1),ne(Dc),Me(n.CULL_FACE),K(Cs);function Me(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function Be(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function ut(B,ce){return f[B]!==ce?(n.bindFramebuffer(B,ce),f[B]=ce,B===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ce),B===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function C(B,ce){let se=_,Re=!1;if(B){se=p.get(ce),se===void 0&&(se=[],p.set(ce,se));let we=B.textures;if(se.length!==we.length||se[0]!==n.COLOR_ATTACHMENT0){for(let Ee=0,qe=we.length;Ee<qe;Ee++)se[Ee]=n.COLOR_ATTACHMENT0+Ee;se.length=we.length,Re=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,Re=!0);Re&&n.drawBuffers(se)}function k(B){return b!==B?(n.useProgram(B),b=B,!0):!1}let Q={[ln]:n.FUNC_ADD,[Zu]:n.FUNC_SUBTRACT,[Ku]:n.FUNC_REVERSE_SUBTRACT};Q[$u]=n.MIN,Q[ju]=n.MAX;let Y={[Xn]:n.ZERO,[An]:n.ONE,[Qu]:n.SRC_COLOR,[Pn]:n.SRC_ALPHA,[rf]:n.SRC_ALPHA_SATURATE,[nf]:n.DST_COLOR,[ef]:n.DST_ALPHA,[Ju]:n.ONE_MINUS_SRC_COLOR,[ni]:n.ONE_MINUS_SRC_ALPHA,[sf]:n.ONE_MINUS_DST_COLOR,[tf]:n.ONE_MINUS_DST_ALPHA,[af]:n.CONSTANT_COLOR,[of]:n.ONE_MINUS_CONSTANT_COLOR,[lf]:n.CONSTANT_ALPHA,[cf]:n.ONE_MINUS_CONSTANT_ALPHA};function K(B,ce,se,Re,we,Ee,qe,at,be,Ze){if(B===Cs){g===!0&&(Be(n.BLEND),g=!1);return}if(g===!1&&(Me(n.BLEND),g=!0),B!==Wn){if(B!==x||Ze!==E){if((y!==ln||S!==ln)&&(n.blendEquation(n.FUNC_ADD),y=ln,S=ln),Ze)switch(B){case gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nc:n.blendFunc(n.ONE,n.ONE);break;case Uc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",B);break}else switch(B){case gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Uc:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fc:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",B);break}w=null,M=null,m=null,d=null,v.set(0,0,0),A=0,x=B,E=Ze}return}we=we||ce,Ee=Ee||se,qe=qe||Re,(ce!==y||we!==S)&&(n.blendEquationSeparate(Q[ce],Q[we]),y=ce,S=we),(se!==w||Re!==M||Ee!==m||qe!==d)&&(n.blendFuncSeparate(Y[se],Y[Re],Y[Ee],Y[qe]),w=se,M=Re,m=Ee,d=qe),(at.equals(v)===!1||be!==A)&&(n.blendColor(at.r,at.g,at.b,be),v.copy(at),A=be),x=B,E=!1}function oe(B,ce){B.side===pi?Be(n.CULL_FACE):Me(n.CULL_FACE);let se=B.side===Mn;ce&&(se=!se),me(se),B.blending===gr&&B.transparent===!1?K(Cs):K(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Re=B.stencilWrite;o.setTest(Re),Re&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),pe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function me(B){T!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),T=B)}function ne(B){B!==Xu?(Me(n.CULL_FACE),B!==L&&(B===Dc?n.cullFace(n.BACK):B===qu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),L=B}function ge(B){B!==F&&(z&&n.lineWidth(B),F=B)}function pe(B,ce,se){B?(Me(n.POLYGON_OFFSET_FILL),(P!==ce||U!==se)&&(P=ce,U=se,a.getReversed()&&(ce=-ce,se=-se),n.polygonOffset(ce,se))):Be(n.POLYGON_OFFSET_FILL)}function ue(B){B?Me(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function ie(B){B===void 0&&(B=n.TEXTURE0+V-1),H!==B&&(n.activeTexture(B),H=B)}function Se(B,ce,se){se===void 0&&(H===null?se=n.TEXTURE0+V-1:se=H);let Re=J[se];Re===void 0&&(Re={type:void 0,texture:void 0},J[se]=Re),(Re.type!==B||Re.texture!==ce)&&(H!==se&&(n.activeTexture(se),H=se),n.bindTexture(B,ce||Pe[B]),Re.type=B,Re.texture=ce)}function O(){let B=J[H];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ze(){try{n.compressedTexImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function ye(){try{n.compressedTexImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function Xe(){try{n.texSubImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function xe(){try{n.texSubImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function ht(){try{n.compressedTexSubImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function Ge(){try{n.texStorage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function D(){try{n.texStorage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function R(){try{n.texImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function Z(){try{n.texImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function _e(B){return h[B]!==void 0?h[B]:n.getParameter(B)}function he(B,ce){h[B]!==ce&&(n.pixelStorei(B,ce),h[B]=ce)}function Ae(B){q.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),q.copy(B))}function Ie(B){ae.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),ae.copy(B))}function re(B,ce){let se=c.get(ce);se===void 0&&(se=new WeakMap,c.set(ce,se));let Re=se.get(B);Re===void 0&&(Re=n.getUniformBlockIndex(ce,B.name),n.uniformBlockBinding(ce,Re,Re),se.set(B,Re))}function le(B,ce,se){let we=c.get(ce).get(B);l[we]!==se&&(n.bindBufferBase(n.UNIFORM_BUFFER,we,se),l[we]=se)}function Te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},H=null,J={},f={},l={},p=new WeakMap,_=[],b=null,g=!1,x=null,y=null,w=null,M=null,S=null,m=null,d=null,v=new Oe(0,0,0),A=0,E=!1,T=null,L=null,F=null,P=null,U=null,q.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:Be,bindFramebuffer:ut,drawBuffers:C,useProgram:k,setBlending:K,setMaterial:oe,setFlipSided:me,setCullFace:ne,setLineWidth:ge,setPolygonOffset:pe,setScissorTest:ue,activeTexture:ie,bindTexture:Se,unbindTexture:O,compressedTexImage2D:ze,compressedTexImage3D:ye,texImage2D:R,texImage3D:Z,pixelStorei:he,getParameter:_e,updateUBOMapping:re,uniformBlockBinding:le,texStorage2D:Ge,texStorage3D:D,texSubImage2D:Xe,texSubImage3D:xe,compressedTexSubImage2D:ht,compressedTexSubImage3D:De,scissor:Ae,viewport:Ie,reset:Te}}function Vg(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,u=new WeakMap,h=new Set,f,p=new WeakMap,_=new Set,b=new FinalizationRegistry(D=>_.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,R){return g?new OffscreenCanvas(D,R):qr("canvas")}function y(D,R,Z){let _e=1,he=Ge(D);if((he.width>Z||he.height>Z)&&(_e=Z/Math.max(he.width,he.height)),_e<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Ae=Math.floor(_e*he.width),Ie=Math.floor(_e*he.height);f===void 0&&(f=x(Ae,Ie));let re=R?x(Ae,Ie):f;return re.width=Ae,re.height=Ie,re.getContext("2d").drawImage(D,0,0,Ae,Ie),je("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Ae+"x"+Ie+")."),re}else return"data"in D&&je("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),D;return D}function w(D){return D.generateMipmaps}function M(D){n.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function m(D,R,Z,_e,he,Ae=!1){if(D!==null){if(n[D]!==void 0)return n[D];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ie;_e&&(Ie=e.get("EXT_texture_norm16"),Ie||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=R;if(R===n.RED&&(Z===n.FLOAT&&(re=n.R32F),Z===n.HALF_FLOAT&&(re=n.R16F),Z===n.UNSIGNED_BYTE&&(re=n.R8),Z===n.UNSIGNED_SHORT&&Ie&&(re=Ie.R16_EXT),Z===n.SHORT&&Ie&&(re=Ie.R16_SNORM_EXT)),R===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(re=n.R8UI),Z===n.UNSIGNED_SHORT&&(re=n.R16UI),Z===n.UNSIGNED_INT&&(re=n.R32UI),Z===n.BYTE&&(re=n.R8I),Z===n.SHORT&&(re=n.R16I),Z===n.INT&&(re=n.R32I)),R===n.RG&&(Z===n.FLOAT&&(re=n.RG32F),Z===n.HALF_FLOAT&&(re=n.RG16F),Z===n.UNSIGNED_BYTE&&(re=n.RG8),Z===n.UNSIGNED_SHORT&&Ie&&(re=Ie.RG16_EXT),Z===n.SHORT&&Ie&&(re=Ie.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(re=n.RG8UI),Z===n.UNSIGNED_SHORT&&(re=n.RG16UI),Z===n.UNSIGNED_INT&&(re=n.RG32UI),Z===n.BYTE&&(re=n.RG8I),Z===n.SHORT&&(re=n.RG16I),Z===n.INT&&(re=n.RG32I)),R===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(re=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(re=n.RGB16UI),Z===n.UNSIGNED_INT&&(re=n.RGB32UI),Z===n.BYTE&&(re=n.RGB8I),Z===n.SHORT&&(re=n.RGB16I),Z===n.INT&&(re=n.RGB32I)),R===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),Z===n.UNSIGNED_INT&&(re=n.RGBA32UI),Z===n.BYTE&&(re=n.RGBA8I),Z===n.SHORT&&(re=n.RGBA16I),Z===n.INT&&(re=n.RGBA32I)),R===n.RGB&&(Z===n.UNSIGNED_SHORT&&Ie&&(re=Ie.RGB16_EXT),Z===n.SHORT&&Ie&&(re=Ie.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),R===n.RGBA){let le=Ae?Xr:ot.getTransfer(he);Z===n.FLOAT&&(re=n.RGBA32F),Z===n.HALF_FLOAT&&(re=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(re=le===bt?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&Ie&&(re=Ie.RGBA16_EXT),Z===n.SHORT&&Ie&&(re=Ie.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function d(D,R){let Z;return D?R===null||R===Dn||R===Ls?Z=n.DEPTH24_STENCIL8:R===qn?Z=n.DEPTH32F_STENCIL8:R===_r&&(Z=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Dn||R===Ls?Z=n.DEPTH_COMPONENT24:R===qn?Z=n.DEPTH_COMPONENT32F:R===_r&&(Z=n.DEPTH_COMPONENT16),Z}function v(D,R){return w(D)===!0||D.isFramebufferTexture&&D.minFilter!==wt&&D.minFilter!==Ht?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function A(D){let R=new WeakRef(D);i.get(D).__ref=R,_.add(R),b.register(D,R,R)}function E(D){let R=i.get(D).__ref;R!==void 0&&(_.delete(R),b.unregister(R))}function T(D){F(D.target)}function L(D){P(D.target)}function F(D){D.removeEventListener("dispose",T),E(D),V(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&h.delete(D)}function P(D){D.removeEventListener("dispose",L),E(D),X(D)}function U(){for(let D of _){let R=D.deref();R!==void 0&&(R.isRenderTarget===!0?P(R):F(R))}_.clear(),h.clear()}function V(D){let R=i.get(D);if(R.__webglInit===void 0)return;let Z=D.source,_e=p.get(Z);if(_e){let he=_e[R.__cacheKey];he.usedTimes--,he.usedTimes===0&&z(D),Object.keys(_e).length===0&&p.delete(Z)}i.remove(D)}function z(D){let R=i.get(D);n.deleteTexture(R.__webglTexture);let Z=D.source,_e=p.get(Z);delete _e[R.__cacheKey],a.memory.textures--}function X(D){let R=i.get(D);R.__depthDisposeCallback&&R.__depthDisposeCallback();let Z=D.depthTexture;if(Z&&Z.renderTarget===D&&F(Z),D.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(R.__webglFramebuffer[he]))for(let Ae=0;Ae<R.__webglFramebuffer[he].length;Ae++)n.deleteFramebuffer(R.__webglFramebuffer[he][Ae]);else n.deleteFramebuffer(R.__webglFramebuffer[he]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[he])}else{if(Array.isArray(R.__webglFramebuffer))for(let he=0;he<R.__webglFramebuffer.length;he++)n.deleteFramebuffer(R.__webglFramebuffer[he]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let he=0;he<R.__webglColorRenderbuffer.length;he++)R.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[he]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let _e=D.textures;for(let he=0,Ae=_e.length;he<Ae;he++){let Ie=i.get(_e[he]);Ie.__webglTexture&&(n.deleteTexture(Ie.__webglTexture),a.memory.textures--),i.remove(_e[he])}i.remove(D)}let N=0;function H(){N=0}function J(){return N}function de(D){N=D}function fe(){let D=N;return D>=s.maxTextures&&je("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,D}function q(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.mipmapsAutoUpdate),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function ae(D,R){let Z=i.get(D);if(D.isVideoTexture&&ht(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Z.__version!==D.version){let _e=D.image;if(_e===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(Z,D,R);return}}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+R)}function ve(D,R){let Z=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){oe(Z,D,R);return}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+R)}function Pe(D,R){let Z=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){oe(Z,D,R);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+R)}function Me(D,R){let Z=i.get(D);if(D.version>0&&Z.__version!==D.version){me(Z,D,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+R)}let Be={[uo]:n.REPEAT,[On]:n.CLAMP_TO_EDGE,[fo]:n.MIRRORED_REPEAT},ut={[wt]:n.NEAREST,[ff]:n.NEAREST_MIPMAP_NEAREST,[la]:n.NEAREST_MIPMAP_LINEAR,[Ht]:n.LINEAR,[Bo]:n.LINEAR_MIPMAP_NEAREST,[ii]:n.LINEAR_MIPMAP_LINEAR},C={[gf]:n.NEVER,[Jc]:n.ALWAYS,[xf]:n.LESS,[jc]:n.LEQUAL,[_f]:n.EQUAL,[Qc]:n.GEQUAL,[yf]:n.GREATER,[vf]:n.NOTEQUAL};function k(D,R){if(R.type===qn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Ht||R.magFilter===Bo||R.magFilter===la||R.magFilter===ii||R.minFilter===Ht||R.minFilter===Bo||R.minFilter===la||R.minFilter===ii)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Be[R.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Be[R.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Be[R.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,ut[R.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,ut[R.minFilter]),R.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,C[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===wt||R.minFilter!==la&&R.minFilter!==ii||R.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Q(D,R){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",T),A(R));let _e=R.source,he=p.get(_e);he===void 0&&(he={},p.set(_e,he));let Ae=q(R);if(Ae!==D.__cacheKey){he[Ae]===void 0&&(he[Ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),he[Ae].usedTimes++;let Ie=he[D.__cacheKey];Ie!==void 0&&(he[D.__cacheKey].usedTimes--,Ie.usedTimes===0&&z(R)),D.__cacheKey=Ae,D.__webglTexture=he[Ae].texture}return Z}function Y(D,R,Z){return Math.floor(Math.floor(D/Z)/R)}function K(D,R,Z,_e){let Ae=D.updateRanges;if(Ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,Z,_e,R.data);else{Ae.sort((B,ce)=>B.start-ce.start);let Ie=0;for(let B=1;B<Ae.length;B++){let ce=Ae[Ie],se=Ae[B],Re=ce.start+ce.count,we=Y(se.start,R.width,4),Ee=Y(ce.start,R.width,4);se.start<=Re+1&&we===Ee&&Y(se.start+se.count-1,R.width,4)===we?ce.count=Math.max(ce.count,se.start+se.count-ce.start):(++Ie,Ae[Ie]=se)}Ae.length=Ie+1;let re=t.getParameter(n.UNPACK_ROW_LENGTH),le=t.getParameter(n.UNPACK_SKIP_PIXELS),Te=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let B=0,ce=Ae.length;B<ce;B++){let se=Ae[B],Re=Math.floor(se.start/4),we=Math.ceil(se.count/4),Ee=Re%R.width,qe=Math.floor(Re/R.width),at=we,be=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,qe),t.texSubImage2D(n.TEXTURE_2D,0,Ee,qe,at,be,Z,_e,R.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,re),t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te)}}function oe(D,R,Z){let _e=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(_e=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(_e=n.TEXTURE_3D);let he=Q(D,R),Ae=R.source;t.bindTexture(_e,D.__webglTexture,n.TEXTURE0+Z);let Ie=i.get(Ae);if(Ae.version!==Ie.__version||he===!0){if(t.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let be=ot.getPrimaries(ot.workingColorSpace),Ze=R.colorSpace===sn?null:ot.getPrimaries(R.colorSpace),it=R.colorSpace===sn||be===Ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let le=y(R.image,!1,s.maxTextureSize);le=De(R,le);let Te=r.convert(R.format,R.colorSpace),B=r.convert(R.type),ce=m(R.internalFormat,Te,B,R.normalized,R.colorSpace,R.isVideoTexture);k(_e,R);let se,Re=R.mipmaps,we=R.isVideoTexture!==!0,Ee=Ie.__version===void 0||he===!0,qe=Ae.dataReady,at=v(R,le);if(R.isDepthTexture)ce=d(R.format===Oi,R.type),Ee&&(we?t.texStorage2D(n.TEXTURE_2D,1,ce,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,ce,le.width,le.height,0,Te,B,null));else if(R.isDataTexture)if(Re.length>0){we&&Ee&&t.texStorage2D(n.TEXTURE_2D,at,ce,Re[0].width,Re[0].height);for(let be=0,Ze=Re.length;be<Ze;be++)se=Re[be],we?qe&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,se.width,se.height,Te,B,se.data):t.texImage2D(n.TEXTURE_2D,be,ce,se.width,se.height,0,Te,B,se.data);R.generateMipmaps=!1}else we?(Ee&&t.texStorage2D(n.TEXTURE_2D,at,ce,le.width,le.height),qe&&K(R,le,Te,B)):t.texImage2D(n.TEXTURE_2D,0,ce,le.width,le.height,0,Te,B,le.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){we&&Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,ce,Re[0].width,Re[0].height,le.depth);for(let be=0,Ze=Re.length;be<Ze;be++)if(se=Re[be],R.format!==Nn)if(Te!==null)if(we){if(qe)if(R.layerUpdates.size>0){let it=ah(se.width,se.height,R.format,R.type);for(let Ne of R.layerUpdates){let St=se.data.subarray(Ne*it/se.data.BYTES_PER_ELEMENT,(Ne+1)*it/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,Ne,se.width,se.height,1,Te,St)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,se.width,se.height,le.depth,Te,se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,be,ce,se.width,se.height,le.depth,0,se.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?qe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,se.width,se.height,le.depth,Te,B,se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,be,ce,se.width,se.height,le.depth,0,Te,B,se.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{we&&Ee&&t.texStorage2D(n.TEXTURE_2D,at,ce,Re[0].width,Re[0].height);for(let be=0,Ze=Re.length;be<Ze;be++)se=Re[be],R.format!==Nn?Te!==null?we?qe&&t.compressedTexSubImage2D(n.TEXTURE_2D,be,0,0,se.width,se.height,Te,se.data):t.compressedTexImage2D(n.TEXTURE_2D,be,ce,se.width,se.height,0,se.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?qe&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,se.width,se.height,Te,B,se.data):t.texImage2D(n.TEXTURE_2D,be,ce,se.width,se.height,0,Te,B,se.data)}else if(R.isDataArrayTexture)if(we){if(Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,at,ce,le.width,le.height,le.depth),qe)if(R.layerUpdates.size>0){let be=ah(le.width,le.height,R.format,R.type);for(let Ze of R.layerUpdates){let it=le.data.subarray(Ze*be/le.data.BYTES_PER_ELEMENT,(Ze+1)*be/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ze,le.width,le.height,1,Te,B,it)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Te,B,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ce,le.width,le.height,le.depth,0,Te,B,le.data);else if(R.isData3DTexture)we?(Ee&&t.texStorage3D(n.TEXTURE_3D,at,ce,le.width,le.height,le.depth),qe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Te,B,le.data)):t.texImage3D(n.TEXTURE_3D,0,ce,le.width,le.height,le.depth,0,Te,B,le.data);else if(R.isFramebufferTexture){if(Ee)if(we)t.texStorage2D(n.TEXTURE_2D,at,ce,le.width,le.height);else{let be=le.width,Ze=le.height;for(let it=0;it<at;it++)t.texImage2D(n.TEXTURE_2D,it,ce,be,Ze,0,Te,B,null),be>>=1,Ze>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let be=n.canvas;if(be.hasAttribute("layoutsubtree")||be.setAttribute("layoutsubtree","true"),le.parentNode!==be){be.appendChild(le),h.add(R),be.onpaint=Ze=>{let it=Ze.changedElements;for(let Ne of h)it.includes(Ne.image)&&(Ne.needsUpdate=!0)},be.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,le);else{let it=n.RGBA,Ne=n.RGBA,St=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,it,Ne,St,le)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Re.length>0){if(we&&Ee){let be=Ge(Re[0]);t.texStorage2D(n.TEXTURE_2D,at,ce,be.width,be.height)}for(let be=0,Ze=Re.length;be<Ze;be++)se=Re[be],we?qe&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,Te,B,se):t.texImage2D(n.TEXTURE_2D,be,ce,Te,B,se);R.generateMipmaps=!1}else if(we){if(Ee){let be=Ge(le);t.texStorage2D(n.TEXTURE_2D,at,ce,be.width,be.height)}qe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,B,le)}else t.texImage2D(n.TEXTURE_2D,0,ce,Te,B,le);w(R)&&R.mipmapsAutoUpdate===!0&&M(_e),Ie.__version=Ae.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function me(D,R,Z){if(R.image.length!==6)return;let _e=Q(D,R),he=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+Z);let Ae=i.get(he);if(he.version!==Ae.__version||_e===!0){t.activeTexture(n.TEXTURE0+Z);let Ie=ot.getPrimaries(ot.workingColorSpace),re=R.colorSpace===sn?null:ot.getPrimaries(R.colorSpace),le=R.colorSpace===sn||Ie===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Te=R.isCompressedTexture||R.image[0].isCompressedTexture,B=R.image[0]&&R.image[0].isDataTexture,ce=[];for(let Ne=0;Ne<6;Ne++)!Te&&!B?ce[Ne]=y(R.image[Ne],!0,s.maxCubemapSize):ce[Ne]=B?R.image[Ne].image:R.image[Ne],ce[Ne]=De(R,ce[Ne]);let se=ce[0],Re=r.convert(R.format,R.colorSpace),we=r.convert(R.type),Ee=m(R.internalFormat,Re,we,R.normalized,R.colorSpace),qe=R.isVideoTexture!==!0,at=Ae.__version===void 0||_e===!0,be=he.dataReady,Ze=v(R,se);k(n.TEXTURE_CUBE_MAP,R);let it;if(R.isDepthTexture){if(Ee=d(R.format===Oi,R.type),at)if(qe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ee,se.width,se.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ee,se.width,se.height,0,Re,we,null)}else if(Te){qe&&at&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,Ee,se.width,se.height);for(let Ne=0;Ne<6;Ne++){it=ce[Ne].mipmaps;for(let St=0;St<it.length;St++){let en=it[St];R.format!==Nn?Re!==null?qe?be&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,St,0,0,en.width,en.height,Re,en.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,St,Ee,en.width,en.height,0,en.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,St,0,0,en.width,en.height,Re,we,en.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,St,Ee,en.width,en.height,0,Re,we,en.data)}}}else{if(it=R.mipmaps,qe&&at){it.length>0&&Ze++;let Ne=Ge(ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,Ee,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(B){qe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,ce[Ne].width,ce[Ne].height,Re,we,ce[Ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ee,ce[Ne].width,ce[Ne].height,0,Re,we,ce[Ne].data);for(let St=0;St<it.length;St++){let qi=it[St].image[Ne].image;qe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,St+1,0,0,qi.width,qi.height,Re,we,qi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,St+1,Ee,qi.width,qi.height,0,Re,we,qi.data)}}else{qe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Re,we,ce[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ee,Re,we,ce[Ne]);for(let St=0;St<it.length;St++){let en=it[St];qe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,St+1,0,0,Re,we,en.image[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,St+1,Ee,Re,we,en.image[Ne])}}}w(R)&&R.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Ae.__version=he.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function ne(D,R,Z,_e,he,Ae){let Ie=r.convert(Z.format,Z.colorSpace),re=r.convert(Z.type),le=m(Z.internalFormat,Ie,re,Z.normalized,Z.colorSpace),Te=i.get(R),B=i.get(Z);if(B.__renderTarget=R,!Te.__hasExternalTextures){let ce=Math.max(1,R.width>>Ae),se=Math.max(1,R.height>>Ae);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,Ae,le,ce,se,R.depth,0,Ie,re,null):t.texImage2D(he,Ae,le,ce,se,0,Ie,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),xe(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,he,B.__webglTexture,0,Xe(R)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_e,he,B.__webglTexture,Ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(D,R,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,D),R.depthBuffer){let _e=R.depthTexture,he=_e&&_e.isDepthTexture?_e.type:null,Ae=d(R.stencilBuffer,he),Ie=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xe(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(R),Ae,R.width,R.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(R),Ae,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,D)}else{let _e=R.textures;for(let he=0;he<_e.length;he++){let Ae=_e[he],Ie=r.convert(Ae.format,Ae.colorSpace),re=r.convert(Ae.type),le=m(Ae.internalFormat,Ie,re,Ae.normalized,Ae.colorSpace);xe(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(R),le,R.width,R.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(R),le,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,le,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pe(D,R,Z){let _e=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=i.get(R.depthTexture);he.__renderTarget=R;let Ae=_e?R.depthTexture.image[0]:R.depthTexture.image;(!he.__webglTexture||Ae.width!==R.width||Ae.height!==R.height)&&(Ae.width=R.width,Ae.height=R.height,R.depthTexture.needsUpdate=!0),_e?Me(R.depthTexture,0):ae(R.depthTexture,0);let Ie=he.__webglTexture,re=Xe(R),le=_e?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,Te=R.depthTexture.format===Oi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===Ii)xe(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,le,Ie,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,Te,le,Ie,0);else if(R.depthTexture.format===Oi)xe(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,le,Ie,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,Te,le,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(D){let R=i.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let _e=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),_e){let he=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,_e.removeEventListener("dispose",he)};_e.addEventListener("dispose",he),R.__depthDisposeCallback=he}R.__boundDepthTexture=_e}if(D.depthTexture&&!R.__autoAllocateDepthBuffer)if(Z)for(let _e=0;_e<6;_e++)pe(R.__webglFramebuffer[_e],D,_e);else D.texture.mipmaps.length>0?pe(R.__webglFramebuffer[0],D,0):pe(R.__webglFramebuffer,D,0);else if(Z){R.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[_e]),R.__webglDepthbuffer[_e]===void 0)R.__webglDepthbuffer[_e]=n.createRenderbuffer(),ge(R.__webglDepthbuffer[_e],D,!1);else{let he=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=R.__webglDepthbuffer[_e];n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Ae)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),ge(R.__webglDepthbuffer,D,!1);else{let he=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,Ae)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(D,R,Z){let _e=i.get(D);R!==void 0&&ne(_e.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&ue(D)}function Se(D){let R=D.texture,Z=i.get(D),_e=i.get(R);D.addEventListener("dispose",L),A(D);let he=D.textures,Ae=D.isWebGLCubeRenderTarget===!0,Ie=he.length>1;if(Ie||(_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture()),_e.__version=R.version,a.memory.textures++),Ae){Z.__webglFramebuffer=[];for(let re=0;re<6;re++)if(R.mipmaps.length>0){Z.__webglFramebuffer[re]=[];for(let le=0;le<R.mipmaps.length;le++)Z.__webglFramebuffer[re][le]=n.createFramebuffer()}else Z.__webglFramebuffer[re]=n.createFramebuffer()}else{if(R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let re=0;re<R.mipmaps.length;re++)Z.__webglFramebuffer[re]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let re=0,le=he.length;re<le;re++){let Te=i.get(he[re]);Te.__webglTexture===void 0&&(Te.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&xe(D)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let re=0;re<he.length;re++){let le=he[re];Z.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[re]);let Te=r.convert(le.format,le.colorSpace),B=r.convert(le.type),ce=m(le.internalFormat,Te,B,le.normalized,le.colorSpace,D.isXRRenderTarget===!0),se=Xe(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,se,ce,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,Z.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(Z.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(n.TEXTURE_CUBE_MAP,_e.__webglTexture),k(n.TEXTURE_CUBE_MAP,R);for(let re=0;re<6;re++)if(R.mipmaps.length>0)for(let le=0;le<R.mipmaps.length;le++)ne(Z.__webglFramebuffer[re][le],D,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,le);else ne(Z.__webglFramebuffer[re],D,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);w(R)?M(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let re=0,le=he.length;re<le;re++){let Te=he[re],B=i.get(Te),ce=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ce=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,B.__webglTexture),k(ce,Te),ne(Z.__webglFramebuffer,D,Te,n.COLOR_ATTACHMENT0+re,ce,0),w(Te)&&M(ce)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(re=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,_e.__webglTexture),k(re,R),R.mipmaps.length>0)for(let le=0;le<R.mipmaps.length;le++)ne(Z.__webglFramebuffer[le],D,R,n.COLOR_ATTACHMENT0,re,le);else ne(Z.__webglFramebuffer,D,R,n.COLOR_ATTACHMENT0,re,0);w(R)?M(re):R.mipmaps.length>0&&n.texParameteri(re,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&ue(D)}function O(D){let R=D.textures;for(let Z=0,_e=R.length;Z<_e;Z++){let he=R[Z];if(w(he)&&he.mipmapsAutoUpdate===!0){let Ae=S(D),Ie=i.get(he).__webglTexture;t.bindTexture(Ae,Ie),M(Ae),t.unbindTexture()}}}let ze=[];function ye(D){if(D.samples>0){if(xe(D)===!1){let R=D.textures,Z=D.width,_e=D.height,he=n.COLOR_BUFFER_BIT,Ae=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(D),re=R.length>1;if(re)for(let Te=0;Te<R.length;Te++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Te=0;Te<R.length;Te++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Te]);let B=i.get(R[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,B,0)}n.blitFramebuffer(0,0,Z,_e,0,0,Z,_e,he,n.NEAREST),l===!0&&(ze.length=0,ze.push(n.COLOR_ATTACHMENT0+Te),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&ze.push(Ae),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let Te=0;Te<R.length;Te++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Te]);let B=i.get(R[Te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,B,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let R=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Xe(D){return Math.min(s.maxSamples,D.samples)}function xe(D){let R=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ht(D){let R=a.render.frame;u.get(D)!==R&&(u.set(D,R),D.update())}function De(D,R){let Z=D.colorSpace,_e=D.format,he=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==Li&&Z!==sn&&(ot.getTransfer(Z)===bt?(_e!==Nn||he!==Zt)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",Z)),R}function Ge(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=fe,this.resetTextureUnits=H,this.getTextureUnits=J,this.setTextureUnits=de,this.setTexture2D=ae,this.setTexture2DArray=ve,this.setTexture3D=Pe,this.setTextureCube=Me,this.rebindTextures=ie,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=xe,this.dispose=U}function Hg(n,e){function t(i,s=sn){let r,a=ot.getTransfer(s);if(i===Zt)return n.UNSIGNED_BYTE;if(i===Go)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xc)return n.BYTE;if(i===qc)return n.SHORT;if(i===_r)return n.UNSIGNED_SHORT;if(i===ko)return n.INT;if(i===Dn)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===si)return n.HALF_FLOAT;if(i===Kc)return n.ALPHA;if(i===$c)return n.RGB;if(i===Nn)return n.RGBA;if(i===Ii)return n.DEPTH_COMPONENT;if(i===Oi)return n.DEPTH_STENCIL;if(i===Ps)return n.RED;if(i===Ho)return n.RED_INTEGER;if(i===os)return n.RG;if(i===Wo)return n.RG_INTEGER;if(i===Xo)return n.RGBA_INTEGER;if(i===ca||i===ha||i===ua||i===fa)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qo||i===Yo||i===Zo||i===Ko)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$o||i===jo||i===Qo||i===Jo||i===el||i===da||i===tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$o||i===jo)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qo)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Jo)return r.COMPRESSED_R11_EAC;if(i===el)return r.COMPRESSED_SIGNED_R11_EAC;if(i===da)return r.COMPRESSED_RG11_EAC;if(i===tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===il)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===al)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ol)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ll)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ul)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ml)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gl||i===xl||i===_l)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===gl)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yl||i===vl||i===pa||i===Ml)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ls?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Wg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xg=`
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

}`,vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Bt({vertexShader:Wg,fragmentShader:Xg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mh=class extends fi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,_=null,b=typeof XRWebGLBinding<"u",g=new vh,x={},y=t.getContextAttributes(),w=null,M=null,S=[],m=[],d=new Je,v=null,A=null,E=new Sn;E.viewport=new pt;let T=new Sn;T.viewport=new pt;let L=[E,T],F=new No,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ae=S[q];return ae===void 0&&(ae=new fr,S[q]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(q){let ae=S[q];return ae===void 0&&(ae=new fr,S[q]=ae),ae.getGripSpace()},this.getHand=function(q){let ae=S[q];return ae===void 0&&(ae=new fr,S[q]=ae),ae.getHandSpace()};function V(q){let ae=m.indexOf(q.inputSource);if(ae===-1)return;let ve=S[ae];ve!==void 0&&(ve.update(q.inputSource,q.frame,c||a),ve.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",X);for(let q=0;q<S.length;q++){let ae=m[q];ae!==null&&(m[q]=null,S[q].disconnect(ae))}P=null,U=null,g.reset();for(let q in x)delete x[q];if(e.setRenderTarget(w),p=null,f=null,h=null,s=null,M=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(d.width,d.height,!1),A!==null){let q=A.camera;q.fov=A.fov,q.zoom=A.zoom,q.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",z),s.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(d),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Pe=null,Me=null;y.depth&&(Me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=y.stencil?Oi:Ii,Pe=y.stencil?Ls:Dn);let Be={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Be),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new yn(f.textureWidth,f.textureHeight,{format:Nn,type:Zt,depthTexture:new ti(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ve={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new yn(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:Zt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),fe.setContext(s),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(q){for(let ae=0;ae<q.removed.length;ae++){let ve=q.removed[ae],Pe=m.indexOf(ve);Pe>=0&&(m[Pe]=null,S[Pe].disconnect(ve))}for(let ae=0;ae<q.added.length;ae++){let ve=q.added[ae],Pe=m.indexOf(ve);if(Pe===-1){for(let Be=0;Be<S.length;Be++)if(Be>=m.length){m.push(ve),Pe=Be;break}else if(m[Be]===null){m[Be]=ve,Pe=Be;break}if(Pe===-1)break}let Me=S[Pe];Me&&Me.connect(ve)}}function N(q,ae){ae===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ae.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ae=q.near,ve=q.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),F.near=T.near=E.near=ae,F.far=T.far=E.far=ve,(P!==F.near||U!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),P=F.near,U=F.far),F.layers.mask=q.layers.mask|6,E.layers.mask=F.layers.mask&-5,T.layers.mask=F.layers.mask&-3;let Pe=q.parent,Me=F.cameras;N(F,Pe);for(let Be=0;Be<Me.length;Be++)N(Me[Be],Pe);F.projectionMatrix.copy(E.projectionMatrix),F.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&q.isPerspectiveCamera&&(A={camera:q,fov:q.fov,zoom:q.zoom}),H(q,F,Pe)};function H(q,ae,ve){ve===null?q.matrix.copy(ae.matrixWorld):(q.matrix.copy(ve.matrixWorld),q.matrix.invert(),q.matrix.multiply(ae.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ae.projectionMatrix),q.projectionMatrixInverse.copy(ae.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=mo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(q){return x[q]};let J=null;function de(q,ae){if(u=ae.getViewerPose(c||a),_=ae,u!==null){let ve=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Pe=!1;ve.length!==F.cameras.length&&(F.cameras.length=0,Pe=!0);for(let C=0;C<ve.length;C++){let k=ve[C],Q=null;if(p!==null)Q=p.getViewport(k);else{let K=h.getViewSubImage(f,k);Q=K.viewport,C===0&&(e.setRenderTargetTextures(M,K.colorTexture,K.depthStencilTexture),e.setRenderTarget(M))}let Y=L[C];Y===void 0&&(Y=new Sn,Y.layers.enable(C),Y.viewport=new pt,L[C]=Y),Y.matrix.fromArray(k.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(k.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(Q.x,Q.y,Q.width,Q.height),C===0&&(F.matrix.copy(Y.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Pe===!0&&F.cameras.push(Y)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){h=i.getBinding();let C=h.getDepthInformation(ve[0]);C&&C.isValid&&C.texture&&g.init(C,s.renderState)}if(Me&&Me.includes("camera-access")&&b){e.state.unbindTexture(),h=i.getBinding();for(let C=0;C<ve.length;C++){let k=ve[C].camera;if(k){let Q=x[k];Q||(Q=new ea,x[k]=Q);let Y=h.getCameraImage(k);Q.sourceTexture=Y}}}}for(let ve=0;ve<S.length;ve++){let Pe=m[ve],Me=S[ve];Pe!==null&&Me!==void 0&&Me.update(Pe,ae,c||a)}J&&J(q,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),_=null}let fe=new Qf;fe.setAnimationLoop(de),this.setAnimationLoop=function(q){J=q},this.dispose=function(){}}},qg=new gt,ld=new et;ld.set(-1,0,0,0,1,0,0,0,1);function Yg(n,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,ih(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,y,w,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),h(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),f(g,x),x.isMeshPhysicalMaterial&&p(g,x,M)):x.isMeshMatcapMaterial?(r(g,x),_(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),b(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?l(g,x,y,w):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Mn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Mn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let y=e.get(x),w=y.envMap,M=y.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(qg.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ld),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,y,w){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*y,g.scale.value=w*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function h(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function f(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function p(g,x,y){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Mn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,x){x.matcap&&(g.matcap.value=x.matcap)}function b(g,x){let y=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Zg(n,e,t,i){let s={},r={};function a(y,w){let M=w.program;i.uniformBlockBinding(y,M,s[y.id])}function o(y,w){let M=s[y.id];M===void 0&&(_(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",g));let S=w.program;i.updateUBOMapping(y,S);let m=e.render.frame;r[y.id]!==m&&(c(y),r[y.id]=m)}function l(y){let w=n.createBuffer(),M=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],M=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let m=0,d=M.length;m<d;m++){let v=M[m];if(Array.isArray(v))for(let A=0,E=v.length;A<E;A++)u(v[A],m,A,S);else u(v,m,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,w,M,S){if(f(y,w,M,S)===!0){let m=y.__offset,d=y.value;if(Array.isArray(d)){let v=0;for(let A=0;A<d.length;A++){let E=d[A],T=b(E,!0);h(E,y.__data,v),v+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else h(d,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,m,y.__data)}}function h(y,w,M){typeof y=="number"||typeof y=="boolean"?w[M]=y:y.isMatrix3?(w[M]=y.elements[0],w[M+1]=y.elements[1],w[M+2]=y.elements[2],w[M+3]=0,w[M+4]=y.elements[3],w[M+5]=y.elements[4],w[M+6]=y.elements[5],w[M+7]=0,w[M+8]=y.elements[6],w[M+9]=y.elements[7],w[M+10]=y.elements[8],w[M+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-M),M):y.toArray(w,M)}function f(y,w,M,S){let m=y.value,d=w+"_"+M;if(Array.isArray(m)){S[d]===void 0&&(S[d]=[]);let v=S[d],A=!1;for(let E=0;E<m.length;E++)p(m[E],v,E)===!0&&(A=!0);return A}return p(m,S,d)}function p(y,w,M){if(w[M]===void 0)return typeof y=="number"||typeof y=="boolean"?w[M]=y:ArrayBuffer.isView(y)?w[M]=y.slice():w[M]=y.clone(),!0;{let S=w[M];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return w[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function _(y){let w=y.uniforms,M=0,S=16;for(let d=0,v=w.length;d<v;d++){let A=Array.isArray(w[d])?w[d]:[w[d]];for(let E=0,T=A.length;E<T;E++){let L=A[E],F=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(w[d])||Array.isArray(L.value),U=M;for(let z=0,X=F.length;z<X;z++){let N=F[z],H=b(N,P),J=M%S,de=J%H.boundary,fe=J+de;M+=de,fe!==0&&S-fe<H.storage&&(M+=S-fe),z===0&&(U=M),M+=H.storage}let V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((M-U)/Float32Array.BYTES_PER_ELEMENT),L.__offset=U}}let m=M%S;return m>0&&(M+=S-m),y.__size=M,y.__cache={},this}function b(y,w){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):je("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let w=y.target;w.removeEventListener("dispose",g),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:x}}var Kg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function $g(){return gi===null&&(gi=new di(Kg,16,16,os,si),gi.name="DFG_LUT",gi.minFilter=Ht,gi.magFilter=Ht,gi.wrapS=On,gi.wrapT=On,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var vr=class{constructor(e={}){let{canvas:t=bf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Zt}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let b=p,g=new Set([Xo,Wo,Ho]),x=new Set([Zt,Dn,_r,Ls,Go,Vo]),y=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},S=null,m=null,d=[],v=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,T=!1,L=null,F=null,P=null,U=null;this._outputColorSpace=In;let V=0,z=0,X=null,N=-1,H=null,J=new pt,de=new pt,fe=null,q=new Oe(0),ae=0,ve=t.width,Pe=t.height,Me=1,Be=null,ut=null,C=new pt(0,0,ve,Pe),k=new pt(0,0,ve,Pe),Q=!1,Y=new ts,K=new yo,oe=!1,me=!1,ne=new gt,ge=new W,pe=new pt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function Se(){return X===null?Me:1}let O=i;function ze(I,G){return t.getContext(I,G)}let ye,Xe,xe,ht,De,Ge,D,R,Z,_e,he,Ae,Ie,re,le,Te,B,ce,se,Re,we,Ee,qe;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),O===null){let G="webgl2";if(O=ze(G,I),O===null)throw ze(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(I){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Qe("WebGLRenderer: "+I.message),I}function at(){ye=new o2(O),ye.init(),we=new Hg(O,ye),Xe=new $m(O,ye,e,we),xe=new Gg(O,ye),Xe.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),F=O.createFramebuffer(),P=O.createFramebuffer(),U=O.createFramebuffer(),ht=new h2(O),De=new Tg,Ge=new Vg(O,ye,xe,De,Xe,we,ht),D=new a2(E),R=new fp(O),Ee=new Zm(O,R),Z=new l2(O,R,ht,Ee),_e=new f2(O,Z,R,Ee,ht),ce=new u2(O,Xe,Ge),le=new jm(De),he=new Eg(E,D,ye,Xe,Ee,le),Ae=new Yg(E,De),Ie=new Cg,re=new Ug(ye),B=new Ym(E,D,xe,_e,_,l),Te=new kg(E,_e,Xe),qe=new Zg(O,ht,Xe,xe),se=new Km(O,ye,ht),Re=new c2(O,ye,ht),ht.programs=he.programs,E.capabilities=Xe,E.extensions=ye,E.properties=De,E.renderLists=Ie,E.shadowMap=Te,E.state=xe,E.info=ht}b!==Zt&&(A=new p2(b,t.width,t.height,o,s,r));let be=new Mh(E,O);this.xr=be,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let I=ye.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ye.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(I){I!==void 0&&(Me=I,this.setSize(ve,Pe,!1))},this.getSize=function(I){return I.set(ve,Pe)},this.setSize=function(I,G,te=!0){if(be.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=I,Pe=G,t.width=Math.floor(I*Me),t.height=Math.floor(G*Me),te===!0&&(t.style.width=I+"px",t.style.height=G+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,I,G)},this.getDrawingBufferSize=function(I){return I.set(ve*Me,Pe*Me).floor()},this.setDrawingBufferSize=function(I,G,te){ve=I,Pe=G,Me=te,t.width=Math.floor(I*te),t.height=Math.floor(G*te),this.setViewport(0,0,I,G)},this.setEffects=function(I){if(b===Zt){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let G=0;G<I.length;G++)if(I[G].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(J)},this.getViewport=function(I){return I.copy(C)},this.setViewport=function(I,G,te,$){I.isVector4?C.set(I.x,I.y,I.z,I.w):C.set(I,G,te,$),xe.viewport(J.copy(C).multiplyScalar(Se()).round())},this.getScissor=function(I){return I.copy(k)},this.setScissor=function(I,G,te,$){I.isVector4?k.set(I.x,I.y,I.z,I.w):k.set(I,G,te,$),xe.scissor(de.copy(k).multiplyScalar(Se()).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(I){xe.setScissorTest(Q=I)},this.setOpaqueSort=function(I){Be=I},this.setTransparentSort=function(I){ut=I},this.getClearColor=function(I){return I.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(I=!0,G=!0,te=!0){let $=0;if(I){let j=!1;if(X!==null){let Le=X.texture.format;j=g.has(Le)}if(j){let Le=X.texture.type,ke=x.has(Le),Ce=B.getClearColor(),Fe=B.getClearAlpha(),We=Ce.r,nt=Ce.g,ft=Ce.b;ke?(y[0]=We,y[1]=nt,y[2]=ft,y[3]=Fe,O.clearBufferuiv(O.COLOR,0,y)):(w[0]=We,w[1]=nt,w[2]=ft,w[3]=Fe,O.clearBufferiv(O.COLOR,0,w))}else $|=O.COLOR_BUFFER_BIT}G&&($|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&($|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&O.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),L=I},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),B.dispose(),Ie.dispose(),re.dispose(),Ge.dispose(),De.dispose(),D.dispose(),_e.dispose(),Z.dispose(),Ee.dispose(),qe.dispose(),he.dispose(),be.dispose(),be.removeEventListener("sessionstart",lu),be.removeEventListener("sessionend",cu),ms.stop()};function Ze(I){I.preventDefault(),th("WebGLRenderer: Context Lost."),T=!0}function it(){th("WebGLRenderer: Context Restored."),T=!1;let I=ht.autoReset,G=Te.enabled,te=Te.autoUpdate,$=Te.needsUpdate,j=Te.type;at(),ht.autoReset=I,Te.enabled=G,Te.autoUpdate=te,Te.needsUpdate=$,Te.type=j}function Ne(I){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function St(I){let G=I.target;G.removeEventListener("dispose",St),en(G)}function en(I){qi(I),De.remove(I)}function qi(I){let G=De.get(I).programs;G!==void 0&&(G.forEach(function(te){he.releaseProgram(te)}),I.isShaderMaterial&&he.releaseShaderCache(I))}this.renderBufferDirect=function(I,G,te,$,j,Le){G===null&&(G=ue);let ke=j.isMesh&&j.matrixWorld.determinantAffine()<0,Ce=w0(I,G,te,$,j);xe.setMaterial($,ke);let Fe=te.index,We=1;if($.wireframe===!0){if(Fe=Z.getWireframeAttribute(te),Fe===void 0)return;We=2}let nt=te.drawRange,ft=te.attributes.position,Ve=nt.start*We,dt=(nt.start+nt.count)*We;Le!==null&&(Ve=Math.max(Ve,Le.start*We),dt=Math.min(dt,(Le.start+Le.count)*We)),Fe!==null?(Ve=Math.max(Ve,0),dt=Math.min(dt,Fe.count)):ft!=null&&(Ve=Math.max(Ve,0),dt=Math.min(dt,ft.count));let Gt=dt-Ve;if(Gt<0||Gt===1/0)return;Ee.setup(j,$,Ce,te,Fe);let Lt,Tt=se;if(Fe!==null&&(Lt=R.get(Fe),Tt=Re,Tt.setIndex(Lt)),j.isMesh)$.wireframe===!0?(xe.setLineWidth($.wireframeLinewidth*Se()),Tt.setMode(O.LINES)):Tt.setMode(O.TRIANGLES);else if(j.isLine){let hn=$.linewidth;hn===void 0&&(hn=1),xe.setLineWidth(hn*Se()),j.isLineSegments?Tt.setMode(O.LINES):j.isLineLoop?Tt.setMode(O.LINE_LOOP):Tt.setMode(O.LINE_STRIP)}else j.isPoints?Tt.setMode(O.POINTS):j.isSprite&&Tt.setMode(O.TRIANGLES);if(j.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Tt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let hn=j._multiDrawStarts,He=j._multiDrawCounts,xn=j._multiDrawCount,_t=Fe?R.get(Fe).bytesPerElement:1,gs=De.get($).currentProgram.getUniforms();for(let un=0;un<xn;un++)gs.setValue(O,"_gl_DrawID",un),Tt.render(hn[un]/_t,He[un])}else if(j.isInstancedMesh)Tt.renderInstances(Ve,Gt,j.count);else if(te.isInstancedBufferGeometry){let hn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,He=Math.min(te.instanceCount,hn);Tt.renderInstances(Ve,Gt,He)}else Tt.render(Ve,Gt)};function ou(I,G,te,$){L!==null&&I.isNodeMaterial&&L.setObject($,I),oe===!0&&le.setState(I,te,!1),I.transparent===!0&&I.side===pi&&I.forceSinglePass===!1?(I.side=Mn,I.needsUpdate=!0,Fr(I,G,$),I.side=as,I.needsUpdate=!0,Fr(I,G,$),I.side=pi):Fr(I,G,$)}this.compile=function(I,G,te=null){te===null&&(te=I),L!==null&&L.renderStart(I,G,te),m=re.get(te),m.init(G),v.push(m),te.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),I!==te&&I.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),m.setupLights(),L!==null&&L.updateLights(m.state.lightsArray),me=this.localClippingEnabled,oe=le.init(this.clippingPlanes,me),oe===!0&&le.setGlobalState(this.clippingPlanes,G),L!==null&&Te.render(m.state.shadowsArray,te,G);let $=new Set;return I.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Le=j.material;if(Le)if(Array.isArray(Le))for(let ke=0;ke<Le.length;ke++){let Ce=Le[ke];ou(Ce,te,G,j),$.add(Ce)}else ou(Le,te,G,j),$.add(Le)}),m=v.pop(),L!==null&&L.renderEnd(),$},this.compileAsync=function(I,G,te=null){let $=this.compile(I,G,te);return new Promise(j=>{function Le(){if($.forEach(function(ke){let Fe=De.get(ke).currentProgram;(Fe===void 0||Fe.isReady())&&$.delete(ke)}),$.size===0){j(I);return}setTimeout(Le,10)}ye.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let ec=null;function M0(I){ec&&ec(I)}function lu(){ms.stop()}function cu(){ms.start()}let ms=new Qf;ms.setAnimationLoop(M0),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(I){ec=I,be.setAnimationLoop(I),I===null?ms.stop():ms.start()},be.addEventListener("sessionstart",lu),be.addEventListener("sessionend",cu),this.render=function(I,G){if(G!==void 0&&G.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;L!==null&&L.renderStart(I,G);let te=be.enabled===!0&&be.isPresenting===!0,$=A!==null&&(X===null||te)&&A.begin(E,X);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(G),G=be.getCamera()),I.isScene===!0&&I.onBeforeRender(E,I,G,X),m=re.get(I,v.length),m.init(G),m.state.textureUnits=Ge.getTextureUnits(),v.push(m),ne.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?K.setFromArrayCamera(G):Y.setFromProjectionMatrix(ne,zn,G.reversedDepth),me=this.localClippingEnabled,oe=le.init(this.clippingPlanes,me),S=Ie.get(I,d.length),S.init(),d.push(S),this.info.render.frame++,be.enabled===!0&&be.isPresenting===!0){let ke=E.xr.getDepthSensingMesh();ke!==null&&tc(ke,G,-1/0,E.sortObjects)}tc(I,G,0,E.sortObjects),S.finish(),L!==null&&L.updateLights(m.state.lightsArray),E.sortObjects===!0&&S.sort(Be,ut),ie=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,ie&&B.addToRenderList(S,I),this.info.autoReset===!0&&this.info.reset(),oe===!0&&le.beginShadows();let j=m.state.shadowsArray;if(Te.render(j,I,G),oe===!0&&le.endShadows(),($&&A.hasRenderPass())===!1){let ke=S.opaque,Ce=S.transmissive;if(m.setupLights(),G.isArrayCamera){let Fe=G.cameras;if(Ce.length>0)for(let We=0,nt=Fe.length;We<nt;We++){let ft=Fe[We];uu(ke,Ce,I,ft)}ie&&B.render(I);for(let We=0,nt=Fe.length;We<nt;We++){let ft=Fe[We];hu(S,I,ft,ft.viewport)}}else Ce.length>0&&uu(ke,Ce,I,G),ie&&B.render(I),hu(S,I,G)}X!==null&&z===0&&(Ge.updateMultisampleRenderTarget(X),Ge.updateRenderTargetMipmap(X)),$&&A.end(E),I.isScene===!0&&I.onAfterRender(E,I,G),Ee.resetDefaultState(),N=-1,H=null,v.pop(),v.length>0?(m=v[v.length-1],Ge.setTextureUnits(m.state.textureUnits),oe===!0&&le.setGlobalState(E.clippingPlanes,m.state.camera)):m=null,d.pop(),d.length>0?S=d[d.length-1]:S=null,L!==null&&L.renderEnd()};function tc(I,G,te,$){if(I.visible===!1)return;if(I.layers.test(G.layers)){if(I.isGroup)te=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(G);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){let ke=G.isArrayCamera?K:Y;if(!I.frustumCulled||I.intersectsFrustum(ke)){$&&pe.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ne);let Ce=_e.update(I),Fe=I.material;Fe.visible&&S.push(I,Ce,Fe,te,pe.z,null,G)}}else if(I.isMesh||I.isLine||I.isPoints){let ke=G.isArrayCamera?K:Y;if(!I.frustumCulled||I.intersectsFrustum(ke)){let Ce=_e.update(I),Fe=I.material;if($&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),pe.copy(I.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),pe.copy(Ce.boundingSphere.center)),pe.applyMatrix4(I.matrixWorld).applyMatrix4(ne)),Array.isArray(Fe)){let We=Ce.groups;for(let nt=0,ft=We.length;nt<ft;nt++){let Ve=We[nt],dt=Fe[Ve.materialIndex];dt&&dt.visible&&S.push(I,Ce,dt,te,pe.z,Ve,G)}}else Fe.visible&&S.push(I,Ce,Fe,te,pe.z,null,G)}}}let Le=I.children;for(let ke=0,Ce=Le.length;ke<Ce;ke++)tc(Le[ke],G,te,$)}function hu(I,G,te,$){let{opaque:j,transmissive:Le,transparent:ke}=I;m.setupLightsView(te),oe===!0&&le.setGlobalState(E.clippingPlanes,te),$&&xe.viewport(J.copy($)),j.length>0&&Pa(j,G,te),Le.length>0&&Pa(Le,G,te),ke.length>0&&Pa(ke,G,te),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function uu(I,G,te,$){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(m.state.transmissionRenderTarget[$.id]===void 0){let Ve=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");m.state.transmissionRenderTarget[$.id]=new yn(1,1,{generateMipmaps:!0,type:Ve?si:Zt,minFilter:ii,samples:Math.max(4,Xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let Le=m.state.transmissionRenderTarget[$.id],ke=$.viewport||J;Le.setSize(ke.z*E.transmissionResolutionScale,ke.w*E.transmissionResolutionScale);let Ce=E.getRenderTarget(),Fe=E.getActiveCubeFace(),We=E.getActiveMipmapLevel();E.setRenderTarget(Le),E.getClearColor(q),ae=E.getClearAlpha(),ae<1&&E.setClearColor(16777215,.5),E.clear(),ie&&B.render(te);let nt=E.toneMapping;E.toneMapping=mi;let ft=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),oe===!0&&le.setGlobalState(E.clippingPlanes,$),Pa(I,te,$),Ge.updateMultisampleRenderTarget(Le),Ge.updateRenderTargetMipmap(Le),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let dt=0,Gt=G.length;dt<Gt;dt++){let Lt=G[dt],{object:Tt,geometry:hn,material:He,group:xn}=Lt;if(He.side===pi&&Tt.layers.test($.layers)){let _t=He.side;He.side=Mn,He.needsUpdate=!0,fu(Tt,te,$,hn,He,xn),He.side=_t,He.needsUpdate=!0,Ve=!0}}Ve===!0&&(Ge.updateMultisampleRenderTarget(Le),Ge.updateRenderTargetMipmap(Le))}E.setRenderTarget(Ce,Fe,We),E.setClearColor(q,ae),ft!==void 0&&($.viewport=ft),E.toneMapping=nt}function Pa(I,G,te){let $=G.isScene===!0?G.overrideMaterial:null;for(let j=0,Le=I.length;j<Le;j++){let ke=I[j],{object:Ce,geometry:Fe,group:We}=ke,nt=ke.material;nt.allowOverride===!0&&$!==null&&(nt=$),Ce.layers.test(te.layers)&&fu(Ce,G,te,Fe,nt,We)}}function fu(I,G,te,$,j,Le){L!==null&&j.isNodeMaterial&&L.setObject(I,j),I.onBeforeRender(E,G,te,$,j,Le),I.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),j.onBeforeRender(E,G,te,$,I,Le),j.transparent===!0&&j.side===pi&&j.forceSinglePass===!1?(j.side=Mn,j.needsUpdate=!0,E.renderBufferDirect(te,G,$,j,I,Le),j.side=as,j.needsUpdate=!0,E.renderBufferDirect(te,G,$,j,I,Le),j.side=pi):E.renderBufferDirect(te,G,$,j,I,Le),I.onAfterRender(E,G,te,$,j,Le)}function du(I){let G=0;for(let te of I)te.texture!==null&&G++;return G}function Fr(I,G,te){G.isScene!==!0&&(G=ue);let $=De.get(I),j=m.state.lights,Le=m.state.shadowsArray,ke=j.state.version,Ce=he.getParameters(I,j.state,Le,G,te,m.state.lightProbeGridArray),Fe=he.getProgramCacheKey(Ce),We=$.programs;$.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?G.environment:null,$.fog=G.fog;let nt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;$.envMap=D.get(I.envMap||$.environment,nt),$.envMapRotation=$.environment!==null&&I.envMap===null?G.environmentRotation:I.envMapRotation,We===void 0&&(I.addEventListener("dispose",St),We=new Map,$.programs=We,$.programVariants=new Map);let ft=We.get(Fe);if(ft!==void 0){if($.currentProgram===ft&&$.lightsStateVersion===ke)return mu(I,Ce),ft}else Ce.uniforms=he.getUniforms(I),L!==null&&I.isNodeMaterial&&L.build(I,te,Ce),I.onBeforeCompile(Ce,E),ft=he.acquireProgram(Ce,Fe),We.set(Fe,ft),$.uniforms=Ce.uniforms;let Ve=$.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ve.clippingPlanes=le.uniform),mu(I,Ce),$.needsLights=A0(I),$.lightsStateVersion=ke,$.needsLights&&(Ve.ambientLightColor.value=j.state.ambient,Ve.lightProbe.value=j.state.probe,Ve.sunLights.value=j.state.sun,Ve.sunLightShadows.value=j.state.sunShadow,Ve.directionalLights.value=j.state.directional,Ve.directionalLightShadows.value=j.state.directionalShadow,Ve.spotLights.value=j.state.spot,Ve.spotLightShadows.value=j.state.spotShadow,Ve.rectAreaLights.value=j.state.rectArea,Ve.ltc_1.value=j.state.rectAreaLTC1,Ve.ltc_2.value=j.state.rectAreaLTC2,Ve.pointLights.value=j.state.point,Ve.pointLightShadows.value=j.state.pointShadow,Ve.hemisphereLights.value=j.state.hemi,Ve.sunShadowMatrix.value=j.state.sunShadowMatrix,Ve.sunShadowCascade.value=j.state.sunShadowCascade,Ve.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ve.spotLightMatrix.value=j.state.spotLightMatrix,Ve.spotLightMap.value=j.state.spotLightMap,Ve.pointShadowMatrix.value=j.state.pointShadowMatrix),$.numLightProbeGrids=du(m.state.lightProbeGridArray),$.currentProgram=ft,$.uniformsList=null,ft}function b0(I,G,te,$,j){let Le=De.get(I),ke=Le.currentProgram.id+","+$+","+j,Ce=Le.programVariants.get(ke);return Ce===void 0?(Ce=Fr(I,G,te),Le.programVariants.set(ke,Ce)):(Le.currentProgram=Ce,Le.uniformsList=null,Le.outputColorSpace=$,Le.toneMapping=j),Ce}function pu(I){if(I.uniformsList===null){let G=I.currentProgram.getUniforms();I.uniformsList=yr.seqWithValue(G.seq,I.uniforms)}return I.uniformsList}function mu(I,G){let te=De.get(I);te.outputColorSpace=G.outputColorSpace,te.batching=G.batching,te.batchingColor=G.batchingColor,te.instancing=G.instancing,te.instancingColor=G.instancingColor,te.instancingMorph=G.instancingMorph,te.skinning=G.skinning,te.morphTargets=G.morphTargets,te.morphNormals=G.morphNormals,te.morphColors=G.morphColors,te.morphTargetsCount=G.morphTargetsCount,te.numClippingPlanes=G.numClippingPlanes,te.numIntersection=G.numClipIntersection,te.vertexAlphas=G.vertexAlphas,te.vertexTangents=G.vertexTangents,te.toneMapping=G.toneMapping}function w0(I,G,te,$,j){G.isScene!==!0&&(G=ue),Ge.resetTextureUnits();let Le=G.fog,ke=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?G.environment:null,Ce=X===null?E.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ot.workingColorSpace,Fe=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,We=D.get($.envMap||ke,Fe),nt=$.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ft=!!te.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ve=!!te.morphAttributes.position,dt=!!te.morphAttributes.normal,Gt=!!te.morphAttributes.color,Lt=mi;$.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Lt=E.toneMapping);let Tt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,hn=Tt!==void 0?Tt.length:0,He=De.get($),xn=m.state.lights;if(oe===!0&&(me===!0||I!==H)){let Ft=I===H&&$.id===N;le.setState($,I,Ft)}let _t=!1,gs=!1;$.version===He.__version?He.needsLights&&He.lightsStateVersion!==xn.state.version||j.isBatchedMesh&&He.batching===!1||!j.isBatchedMesh&&He.batching===!0||j.isBatchedMesh&&He.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&He.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&He.instancing===!1||!j.isInstancedMesh&&He.instancing===!0||j.isSkinnedMesh&&He.skinning===!1||!j.isSkinnedMesh&&He.skinning===!0||j.isInstancedMesh&&He.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&He.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&He.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&He.instancingMorph===!1&&j.morphTexture!==null||He.envMap!==We||$.fog===!0&&He.fog!==Le||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==le.numPlanes||He.numIntersection!==le.numIntersection)||He.vertexAlphas!==nt||He.vertexTangents!==ft||He.morphTargets!==Ve||He.morphNormals!==dt||He.morphColors!==Gt||He.morphTargetsCount!==hn||He.numLightProbeGrids!==du(m.state.lightProbeGridArray)?_t=!0:(He.outputColorSpace!==Ce||He.toneMapping!==Lt)&&(gs=!0):(_t=!0,He.__version=$.version);let un=He.currentProgram;(_t===!0||gs===!0)&&(un=gs===!0?b0($,G,j,Ce,Lt):Fr($,G,j),L&&$.isNodeMaterial&&L.onUpdateProgram($,un,He));let Da=!1,Yi=!1,xs=!1,xt=un.getUniforms(),an=He.uniforms;if(xe.useProgram(un.program)&&(Da=!0,Yi=!0,xs=!0),$.id!==N&&(N=$.id,Yi=!0),Da||H!==I){xe.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),xt.setValue(O,"projectionMatrix",I.projectionMatrix),xt.setValue(O,"viewMatrix",I.matrixWorldInverse);let tn=xt.map.cameraPosition;tn!==void 0&&tn.setValue(O,ge.setFromMatrixPosition(I.matrixWorld)),Xe.logarithmicDepthBuffer&&xt.setValue(O,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&xt.setValue(O,"isOrthographic",I.isOrthographicCamera===!0),H!==I&&(H=I,Yi=!0,xs=!0)}if(He.needsLights&&(xn.state.sunShadowMap.length>0&&xt.setValue(O,"sunShadowMap",xn.state.sunShadowMap,Ge),xn.state.directionalShadowMap.length>0&&xt.setValue(O,"directionalShadowMap",xn.state.directionalShadowMap,Ge),xn.state.spotShadowMap.length>0&&xt.setValue(O,"spotShadowMap",xn.state.spotShadowMap,Ge),xn.state.pointShadowMap.length>0&&xt.setValue(O,"pointShadowMap",xn.state.pointShadowMap,Ge)),j.isSkinnedMesh){xt.setOptional(O,j,"bindMatrix"),xt.setOptional(O,j,"bindMatrixInverse");let Ft=j.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),xt.setValue(O,"boneTexture",Ft.boneTexture,Ge))}j.isBatchedMesh&&(xt.setOptional(O,j,"batchingTexture"),xt.setValue(O,"batchingTexture",j._matricesTexture,Ge),xt.setOptional(O,j,"batchingIdTexture"),xt.setValue(O,"batchingIdTexture",j._indirectTexture,Ge),xt.setOptional(O,j,"batchingColorTexture"),j._colorsTexture!==null&&xt.setValue(O,"batchingColorTexture",j._colorsTexture,Ge));let $n=te.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&ce.update(j,te,un),(Yi||He.receiveShadow!==j.receiveShadow)&&(He.receiveShadow=j.receiveShadow,xt.setValue(O,"receiveShadow",j.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&G.environment!==null&&(an.envMapIntensity.value=G.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=$g()),Yi){if(xt.setValue(O,"toneMappingExposure",E.toneMappingExposure),He.needsLights&&S0(an,xs),Le&&$.fog===!0&&Ae.refreshFogUniforms(an,Le),Ae.refreshMaterialUniforms(an,$,Me,Pe,m.state.transmissionRenderTarget[I.id]),He.needsLights&&He.numLightProbeGrids>0){let Ft=M,tn=0;for(let wi of m.state.lightProbeGridArray)wi.texture!==null&&(Ft.textures[tn]=wi.texture,Ft.min[tn]=wi.boundingBox.min,Ft.max[tn]=wi.boundingBox.max,Ft.resolution[tn]=wi.resolution,tn++);for(let wi in Ft)Ft[wi].length=tn;an.probesSH.value=Ft.textures,an.probesMin.value=Ft.min,an.probesMax.value=Ft.max,an.probesResolution.value=Ft.resolution}yr.upload(O,pu(He),an,Ge)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(yr.upload(O,pu(He),an,Ge),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&xt.setValue(O,"center",j.center),xt.setValue(O,"modelViewMatrix",j.modelViewMatrix),xt.setValue(O,"normalMatrix",j.normalMatrix),xt.setValue(O,"modelMatrix",j.matrixWorld),$.uniformsGroups!==void 0){let Ft=$.uniformsGroups;for(let tn=0,wi=Ft.length;tn<wi;tn++){let xu=Ft[tn];qe.update(xu,un),qe.bind(xu,un)}}return un}function S0(I,G){I.ambientLightColor.needsUpdate=G,I.lightProbe.needsUpdate=G,I.sunLights.needsUpdate=G,I.sunLightShadows.needsUpdate=G,I.directionalLights.needsUpdate=G,I.directionalLightShadows.needsUpdate=G,I.pointLights.needsUpdate=G,I.pointLightShadows.needsUpdate=G,I.spotLights.needsUpdate=G,I.spotLightShadows.needsUpdate=G,I.rectAreaLights.needsUpdate=G,I.hemisphereLights.needsUpdate=G}function A0(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(I,G,te){let $=De.get(I);$.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),De.get(I.texture).__webglTexture=G,De.get(I.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:te,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,G){let te=De.get(I);te.__webglFramebuffer=G,te.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(I,G=0,te=0){X=I,V=G,z=te;let $=null,j=!1,Le=!1;if(I){let Ce=De.get(I);if(Ce.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(O.FRAMEBUFFER,Ce.__webglFramebuffer),J.copy(I.viewport),de.copy(I.scissor),fe=I.scissorTest,xe.viewport(J),xe.scissor(de),xe.setScissorTest(fe),N=-1;return}else if(Ce.__webglFramebuffer===void 0)Ge.setupRenderTarget(I);else if(Ce.__hasExternalTextures)Ge.rebindTextures(I,De.get(I.texture).__webglTexture,De.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let nt=I.depthTexture;if(Ce.__boundDepthTexture!==nt){if(nt!==null&&De.has(nt)&&(I.width!==nt.image.width||I.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(I)}}let Fe=I.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Le=!0);let We=De.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(We[G])?$=We[G][te]:$=We[G],j=!0):I.samples>0&&Ge.useMultisampledRTT(I)===!1?$=De.get(I).__webglMultisampledFramebuffer:Array.isArray(We)?$=We[te]:$=We,J.copy(I.viewport),de.copy(I.scissor),fe=I.scissorTest}else J.copy(C).multiplyScalar(Me).floor(),de.copy(k).multiplyScalar(Me).floor(),fe=Q;if(te!==0&&($=F),xe.bindFramebuffer(O.FRAMEBUFFER,$)&&xe.drawBuffers(I,$),xe.viewport(J),xe.scissor(de),xe.setScissorTest(fe),j){let Ce=De.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ce.__webglTexture,te)}else if(Le){let Ce=G;for(let Fe=0;Fe<I.textures.length;Fe++){let We=De.get(I.textures[Fe]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Fe,We.__webglTexture,te,Ce)}}else if(I!==null&&te!==0){let Ce=De.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ce.__webglTexture,te)}N=-1};function gu(I){let G=De.get(I);return(G.__readFormat!==I.format||G.__readType!==I.type)&&(G.__readFormat=I.format,G.__readType=I.type,G.__formatReadable=Xe.textureFormatReadable(I.format),G.__typeReadable=Xe.textureTypeReadable(I.type)),G}this.readRenderTargetPixels=function(I,G,te,$,j,Le,ke,Ce=0){if(!(I&&I.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=De.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ke!==void 0&&(Fe=Fe[ke],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){xe.bindFramebuffer(O.FRAMEBUFFER,Fe);try{let We=I.textures[Ce],nt=We.format,ft=We.type;I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ce);let Ve=gu(We);if(Ve.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=I.width-$&&te>=0&&te<=I.height-j&&O.readPixels(G,te,$,j,we.convert(nt),we.convert(ft),Le)}finally{let We=X!==null?De.get(X).__webglFramebuffer:null;xe.bindFramebuffer(O.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(I,G,te,$,j,Le,ke,Ce=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=De.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ke!==void 0&&(Fe=Fe[ke],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(G>=0&&G<=I.width-$&&te>=0&&te<=I.height-j){xe.bindFramebuffer(O.FRAMEBUFFER,Fe);let We=I.textures[Ce],nt=We.format,ft=We.type;I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ce);let Ve=gu(We);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,dt),O.bufferData(O.PIXEL_PACK_BUFFER,Le.byteLength,O.STREAM_READ),O.readPixels(G,te,$,j,we.convert(nt),we.convert(ft),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Gt=X!==null?De.get(X).__webglFramebuffer:null;xe.bindFramebuffer(O.FRAMEBUFFER,Gt);let Lt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Sf(O,Lt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,dt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Le),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(dt),O.deleteSync(Lt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,G=null,te=0){let $=Math.pow(2,-te),j=Math.floor(I.image.width*$),Le=Math.floor(I.image.height*$),ke=G!==null?G.x:0,Ce=G!==null?G.y:0;Ge.setTexture2D(I,0),O.copyTexSubImage2D(O.TEXTURE_2D,te,0,0,ke,Ce,j,Le),xe.unbindTexture()},this.copyTextureToTexture=function(I,G,te=null,$=null,j=0,Le=0){let ke,Ce,Fe,We,nt,ft,Ve,dt,Gt,Lt=I.isCompressedTexture?I.mipmaps[Le]:I.image;if(te!==null)ke=te.max.x-te.min.x,Ce=te.max.y-te.min.y,Fe=te.isBox3?te.max.z-te.min.z:1,We=te.min.x,nt=te.min.y,ft=te.isBox3?te.min.z:0;else{let xt=Math.pow(2,-j);ke=Math.floor(Lt.width*xt),Ce=Math.floor(Lt.height*xt),I.isDataArrayTexture?Fe=Lt.depth:I.isData3DTexture?Fe=Math.floor(Lt.depth*xt):Fe=1,We=0,nt=0,ft=0}$!==null?(Ve=$.x,dt=$.y,Gt=$.z):(Ve=0,dt=0,Gt=0);let Tt=we.convert(G.format),hn=we.convert(G.type),He;G.isData3DTexture?(Ge.setTexture3D(G,0),He=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ge.setTexture2DArray(G,0),He=O.TEXTURE_2D_ARRAY):(Ge.setTexture2D(G,0),He=O.TEXTURE_2D),xe.activeTexture(O.TEXTURE0),xe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),xe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),xe.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);let xn=xe.getParameter(O.UNPACK_ROW_LENGTH),_t=xe.getParameter(O.UNPACK_IMAGE_HEIGHT),gs=xe.getParameter(O.UNPACK_SKIP_PIXELS),un=xe.getParameter(O.UNPACK_SKIP_ROWS),Da=xe.getParameter(O.UNPACK_SKIP_IMAGES);xe.pixelStorei(O.UNPACK_ROW_LENGTH,Lt.width),xe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Lt.height),xe.pixelStorei(O.UNPACK_SKIP_PIXELS,We),xe.pixelStorei(O.UNPACK_SKIP_ROWS,nt),xe.pixelStorei(O.UNPACK_SKIP_IMAGES,ft);let Yi=I.isDataArrayTexture||I.isData3DTexture,xs=G.isDataArrayTexture||G.isData3DTexture;if(I.isDepthTexture){let xt=De.get(I),an=De.get(G),$n=De.get(xt.__renderTarget),Ft=De.get(an.__renderTarget);xe.bindFramebuffer(O.READ_FRAMEBUFFER,$n.__webglFramebuffer),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let tn=0;tn<Fe;tn++)Yi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,De.get(I).__webglTexture,j,ft+tn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,De.get(G).__webglTexture,Le,Gt+tn)),O.blitFramebuffer(We,nt,We+ke,nt+Ce,Ve,dt,Ve+ke,dt+Ce,O.DEPTH_BUFFER_BIT,O.NEAREST);xe.bindFramebuffer(O.READ_FRAMEBUFFER,null),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(j!==0||I.isRenderTargetTexture||De.has(I)){let xt=De.get(I),an=De.get(G);xe.bindFramebuffer(O.READ_FRAMEBUFFER,P),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,U);for(let $n=0;$n<Fe;$n++)Yi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xt.__webglTexture,j,ft+$n):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xt.__webglTexture,j),xs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,an.__webglTexture,Le,Gt+$n):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,an.__webglTexture,Le),j!==0?O.blitFramebuffer(We,nt,We+ke,nt+Ce,Ve,dt,Ve+ke,dt+Ce,O.COLOR_BUFFER_BIT,O.NEAREST):xs?O.copyTexSubImage3D(He,Le,Ve,dt,Gt+$n,We,nt,ke,Ce):O.copyTexSubImage2D(He,Le,Ve,dt,We,nt,ke,Ce);xe.bindFramebuffer(O.READ_FRAMEBUFFER,null),xe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else xs?I.isDataTexture||I.isData3DTexture?O.texSubImage3D(He,Le,Ve,dt,Gt,ke,Ce,Fe,Tt,hn,Lt.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(He,Le,Ve,dt,Gt,ke,Ce,Fe,Tt,Lt.data):O.texSubImage3D(He,Le,Ve,dt,Gt,ke,Ce,Fe,Tt,hn,Lt):I.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Le,Ve,dt,ke,Ce,Tt,hn,Lt.data):I.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Le,Ve,dt,Lt.width,Lt.height,Tt,Lt.data):O.texSubImage2D(O.TEXTURE_2D,Le,Ve,dt,ke,Ce,Tt,hn,Lt);xe.pixelStorei(O.UNPACK_ROW_LENGTH,xn),xe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_t),xe.pixelStorei(O.UNPACK_SKIP_PIXELS,gs),xe.pixelStorei(O.UNPACK_SKIP_ROWS,un),xe.pixelStorei(O.UNPACK_SKIP_IMAGES,Da),Le===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&O.generateMipmap(He),xe.unbindTexture()},this.initRenderTarget=function(I){De.get(I).__webglFramebuffer===void 0&&Ge.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ge.setTextureCube(I,0):I.isData3DTexture?Ge.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ge.setTexture2DArray(I,0):Ge.setTexture2D(I,0),xe.unbindTexture()},this.resetState=function(){V=0,z=0,X=null,xe.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var va=["#0d0b14","#1a1626","#2a2438","#3b3350","#4e4a5a","#6a6574","#8a8678","#a89a7c","#c8c4b0","#e8e4d0","#f8f4e4","#1f3e2a","#2a5f38","#2f7a3f","#3f9048","#5a9a48","#4f8a3f","#a8d060","#3e6a48","#20504c","#2f6a60","#3a8a7a","#70c0a8","#1c2a4a","#2c4470","#3d7486","#4a879a","#6aa8c8","#a8dce4","#2c2448","#3a2f5a","#4c3a70","#6a4c9a","#9a7ad8","#c080ff","#443f54","#3a1418","#6e1219","#a8302a","#e8463f","#ff6a5f","#2a211a","#4a3524","#5c4c3c","#7a5a38","#8a6840","#a8682a","#c88a30","#f0a040","#8a7650","#9c8e70","#7a7038","#e8c95c","#f0e070","#fff6c0","#f2c9a0","#d9a07a","#b07a58","#7a4a34","#f08ab0","#ff70a0","#c25a66","#90e040","#70e0c0"],Rl=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],bh=n=>(n/=255,n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4));function hd(n,e,t){let i=bh(n),s=bh(e),r=bh(t),a=Math.cbrt(.4122214708*i+.5363325363*s+.0514459929*r),o=Math.cbrt(.2119034982*i+.6806995451*s+.1073969566*r),l=Math.cbrt(.0883024619*i+.2817188376*s+.6299787005*r);return[.2104542553*a+.793617785*o-.0040720468*l,1.9779984951*a-2.428592205*o+.4505937099*l,.0259040371*a+.7827717662*o-.808675766*l]}var cd=va.map(n=>hd(...Rl(n)));function Cl(n,e){let t=hd(n[0],n[1],n[2]),i=0,s=1e9;for(let r=0;r<cd.length;r++){let a=cd[r],o=((t[0]-a[0])**2+(t[1]-a[1])**2+(t[2]-a[2])**2)/(e&&e[r]||1);o<s&&(s=o,i=r)}return i}var Ns=32;function Il(n){let e=Ns,t=new Uint8Array(e*e*e*4),i=va.map(Rl);for(let s=0;s<e;s++)for(let r=0;r<e;r++)for(let a=0;a<e;a++){let o=i[Cl([a*255/(e-1),s*255/(e-1),r*255/(e-1)],n)],l=(s*e*e+r*e+a)*4;t[l]=o[0],t[l+1]=o[1],t[l+2]=o[2],t[l+3]=255}return t}function jg(n,e){let t=Ns,i=r=>Math.round(r/255*(t-1)),s=(i(e[1])*t*t+i(e[2])*t+i(e[0]))*4;return[n[s],n[s+1],n[s+2]]}var Qg="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Jg=`precision highp float;
uniform sampler2D tScene,tDepth,tOver,tLut;uniform vec2 res;uniform vec3 ink,grade,lift;uniform vec4 tint;uniform float spread,edge,usePal,useInk,useDither,sat;
// voxel view: the hero outline, the darker night and the flashlight (lamp: hero on screen and aim, lampS: ground units across the screen)
uniform float charInk,dark,lampOn;uniform vec4 lamp;uniform vec2 lampS;
// voxel light and air (VOXEL_CAMERA_PLAN.md A4): the camera's depth (cam: perspective on, near, far, distance; depthR the
// isometric range), fog (fogCol, fog: amount, start, end beyond the hero), depth of field (dof: amount, sharp half-width, ramp,
// radius in pixels), light shafts (shaft: amount, screen direction, time), a grade for weather and hour, and a small glow
uniform vec4 cam,fog,dof,shaft;uniform vec3 fogCol,grade2,lift2,shaftCol,raySun;uniform float depthR,bloom,ray;
varying vec2 vUv;
// 4x4 Bayer threshold built from the 2x2 one: b2(0,0)=0, (1,0)=2, (0,1)=3, (1,1)=1
float b2(vec2 p){return mod(2.*p.x+3.*p.y,4.);}
float bayer(vec2 p){p=floor(p);return (4.*b2(mod(p,2.))+b2(mod(floor(p/2.),2.))+.5)/16.;}
vec3 lut(vec3 c){c=clamp(c,0.,1.);float n=${Ns}.;vec3 i=floor(c*(n-1.)+.5);
  vec2 uv=vec2((i.b*n+i.r+.5)/(n*n),(i.g+.5)/n);return texture2D(tLut,uv).rgb;}
float depthAt(vec2 uv){return texture2D(tDepth,uv).x;}
// depth beyond the point the view centres on, in world units (negative is nearer the camera)
float relDepth(vec2 uv){float z=texture2D(tDepth,uv).x*2.-1.;if(cam.x>.5){float n=cam.y,f=cam.z;return 2.*f*n/((f+n)-z*(f-n))-cam.w;}return z*depthR;}
float h1(float x){return fract(sin(x*127.1)*43758.5453);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
// the ray loops read at an explicit level (these targets have no mipmaps, so it is the same texel) so drivers can keep their branches real
float rayZ(vec2 uv){float z=textureLod(tDepth,uv,0.).x*2.-1.;if(cam.x>.5){float n=cam.y,f=cam.z;return 2.*f*n/((f+n)-z*(f-n))-cam.w;}return z*depthR;}
float rayAo(vec2 uv,float z){
  vec2 px=1./res;float hit=0.;
  for(int i=0;i<8;i++){float a=float(i)*.7854,step=i<4?2.5:5.;vec2 d=vec2(cos(a),sin(a))*px*step;float dd=z-rayZ(uv+d);
    hit+=smoothstep(3.,14.,dd)*(1.-smoothstep(70.,170.,dd));}
  return hit/8.;
}
float rayShadow(vec2 uv,float z){
  vec2 dir=normalize(raySun.xy),px=1./res;float hit=0.;
  for(int i=0;i<8;i++){float k=float(i+1),step=k*k*.55;float dd=z-rayZ(uv+dir*px*step);
    hit+=smoothstep(5.,18.,dd)*(1.-smoothstep(120.,360.,dd))*(1.-hit);}
  return hit;
}
// the first sample nearer than the water and not water itself is the reflection; the colour is read only for samples that pass the depth test
vec3 rayReflect(vec2 uv,float z,vec3 base){
  vec2 px=1./res;
  for(int i=0;i<18;i++){float k=float(i+1),side=sin(uv.y*70.+k*.7)*.45*k;vec2 q=uv+vec2(side*px.x,k*2.5*px.y);
    if(rayZ(q)<z-8.){vec4 s=textureLod(tScene,q,0.);if(abs(s.a-.34)>.03)return mix(base,s.rgb,.2);}}
  return base;
}
void main(){
  vec4 s=texture2D(tScene,vUv);vec4 o=texture2D(tOver,vUv);
  bool water=abs(s.a-.34)<.03,card=abs(s.a-.5)<.2&&!water;
  vec3 col=s.rgb;
  float rd=(fog.x>0.||dof.x>0.||ray>0.)?relDepth(vUv):0.;
  // depth of field: sharp round the hero's depth, softer far up the view and near the bottom
  if(dof.x>0.){float b=dof.x*smoothstep(dof.y,dof.y+dof.z,abs(rd));if(b>.03){vec2 px=b*dof.w/res;vec3 acc=col;
    for(int k=0;k<8;k++){float a=float(k)*.7854+.39;acc+=texture2D(tScene,vUv+vec2(cos(a),sin(a))*px*(k<4?1.:.55)).rgb;}col=acc/9.;}}
  // a small glow round bright effects and lamps only
  if(bloom>0.){vec2 px=3./res;vec3 g=vec3(0.);for(int k=0;k<4;k++){float a=float(k)*1.5708+.785;vec3 c=texture2D(tScene,vUv+vec2(cos(a),sin(a))*px).rgb;g+=c*max(0.,dot(c,vec3(.299,.587,.114))-.8);}col+=g*bloom;}
  // the stage's colour grade (sprites keep their own colours)
  if(!card)col=(mix(vec3(dot(col,vec3(.299,.587,.114))),col,sat)*grade+lift)*grade2+lift2;
  // fog beyond the hero: thicker in rain and mist, its colour set by the stage, the weather and the hour
  if(fog.x>0.)col=mix(col,fogCol,fog.x*smoothstep(fog.y,fog.z,rd));
  // light shafts: soft slanting beams by day on forest and ruin stages, drifting slowly
  if(shaft.x>0.){vec2 p=vUv*vec2(res.x/res.y,1.);float a=dot(p,vec2(-shaft.z,shaft.y)),beam=smoothstep(.55,1.,n1(a*7.+shaft.w*.06))*smoothstep(.35,1.,n1(a*2.3-shaft.w*.03+5.));
    col+=shaftCol*beam*shaft.x*(.35+.65*vUv.y)*(1.-smoothstep(200.,900.,rd));}
  // Hybrid ray pass: depth-buffer rays darken the contact pockets and surfaces turned away from the sun. Water
  // gets short screen-space reflection rays; the rest of the scene keeps the same camera and geometry.
  // (the uniform test stands alone so Voxel without rays skips the whole block)
  if(ray>0.){if(!card){if(water)col=rayReflect(vUv,rd,col);else{float ao=rayAo(vUv,rd),sh=rayShadow(vUv,rd)*raySun.z;col*=1.-ao*.18-sh*.22;}}}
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
}`;function ud(n){let e=new yn(4,4,{minFilter:wt,magFilter:wt,depthBuffer:!0});e.depthTexture=new ti(4,4),e.depthTexture.type=Dn,e.depthTexture.minFilter=wt,e.depthTexture.magFilter=wt;let t=new di(Il(),Ns*Ns,Ns,Nn,Zt);t.minFilter=t.magFilter=wt,t.needsUpdate=!0;let i=document.createElement("canvas");i.width=i.height=4;let s=new Gn(i);s.minFilter=s.magFilter=wt,s.colorSpace=sn,s.flipY=!0;let r=new Bt({vertexShader:Qg,fragmentShader:Jg,depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:e.texture},tDepth:{value:e.depthTexture},tOver:{value:s},tLut:{value:t},res:{value:new Je(4,4)},ink:{value:new W(.1,.08,.14)},tint:{value:new pt(0,0,0,0)},spread:{value:.045},edge:{value:.002},usePal:{value:1},useInk:{value:1},useDither:{value:1},grade:{value:new W(1,1,1)},lift:{value:new W(0,0,0)},sat:{value:1},charInk:{value:0},dark:{value:0},lampOn:{value:0},lamp:{value:new pt(0,0,1,0)},lampS:{value:new Je(1,1)},cam:{value:new pt(0,10,4e3,0)},fog:{value:new pt(0,300,1200,0)},dof:{value:new pt(0,160,260,3)},shaft:{value:new pt(0,.6,.8,0)},fogCol:{value:new W(.7,.75,.8)},grade2:{value:new W(1,1,1)},lift2:{value:new W(0,0,0)},shaftCol:{value:new W(1,.92,.7)},depthR:{value:4e3},bloom:{value:0},ray:{value:0},raySun:{value:new W(0,1,0)}}}),a=new lt(new Hn(2,2),r);a.frustumCulled=!1;let o=new Pi;o.add(a);let l=new Ts(-1,1,1,-1,0,1),c=0,u=0;return{rt:e,overCanvas:i,overCtx:i.getContext("2d"),uniforms:r.uniforms,size(h,f){h===c&&f===u||(c=h,u=f,e.setSize(h,f),i.width=h,i.height=f,r.uniforms.res.value.set(h,f),s.dispose())},setLut(h){t.image.data.set(Il(h)),t.needsUpdate=!0},render(){s.needsUpdate=!0,n.setRenderTarget(null),n.render(o,l)},dispose(){e.dispose(),e.depthTexture.dispose(),t.dispose(),s.dispose(),r.dispose(),a.geometry.dispose()}}}var fd=8;function dd(n,{shadowSize:e=1024}={}){let t=new As(14674175,4866096,1.15);t.position.set(0,0,1),n.add(t);let i=new Rs(16773328,1.6),s=new Ct;n.add(s),i.target=s,i.castShadow=!0,i.shadow.mapSize.set(e,e),i.shadow.bias=-.0015,i.shadow.normalBias=1,Object.assign(i.shadow.camera,{near:1,far:4e3}),n.add(i);let r=[];for(let o=0;o<fd;o++){let l=new Es(16765072,0,160,2);n.add(l),r.push(l)}let a=new Oe;return{sun:i,hemi:t,points:r,update(o){let l=o.sun.dir,c=Math.hypot(l[0],l[1],l[2])||1;s.position.set(o.cx,o.cy,0),i.position.set(o.cx+l[0]/c*1500,o.cy+l[1]/c*1500,l[2]/c*1500);let u=Math.max(o.vw,o.vh)*.75,h=i.shadow.camera;h.right!==u&&(h.left=-u,h.right=u,h.top=u,h.bottom=-u,h.updateProjectionMatrix()),i.color.set(o.sun.col),i.intensity=o.sun.i,t.color.set(o.amb.sky),t.groundColor.set(o.amb.ground),t.intensity=o.amb.i;let f=(o.lights||[]).slice().sort((p,_)=>_.i/(1+Math.hypot(_.x-o.cx,_.y-o.cy)*.004)-p.i/(1+Math.hypot(p.x-o.cx,p.y-o.cy)*.004));for(let p=0;p<fd;p++){let _=r[p],b=f[p];if(!b){_.intensity=0;continue}_.position.set(b.x,b.y,b.z||30),_.color.copy(a.set(b.col)),_.distance=b.r||160,_.intensity=b.i*90}},dispose(){i.dispose(),t.dispose(),r.forEach(o=>o.dispose())}}}var ex=`uniform float footY,bias,camY,depthR;uniform vec4 pz;varying vec2 vUv;varying float vZ;
void main(){vUv=uv;vZ=position.z;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);
  // depth comes from the feet, not from each pixel's height
  // the follow camera (pz.x on): the same depth through its perspective; pz.y, pz.z turn distance into depth, pz.w is its distance
  if(pz.x>.5){float zv=max(pz.w-footY-bias,1.);p.z=(pz.y+pz.z/zv)*p.w;}else p.z=(-(footY+bias-camY))/depthR;gl_Position=p;}`,tx=`uniform sampler2D map;uniform vec3 light;uniform float alpha,sink;varying vec2 vUv;varying float vZ;
// sink: wading actors hide everything under the waterline
void main(){vec4 c=texture2D(map,vUv);if(c.a<.5||vZ<sink)discard;gl_FragColor=vec4(c.rgb*light,.5);}`;function pd(n){let e=[],t=new WeakMap,i=new W(1,1,1),s=0,r=0,a=4e3,o=null,l=(u,h)=>{let f=t.get(u);return f?h&&(f.needsUpdate=!0):(f=new Gn(u),f.minFilter=f.magFilter=wt,f.colorSpace=sn,f.generateMipmaps=!1,t.set(u,f)),f};function c(){let u=new yt;u.setAttribute("position",new Ye(new Float32Array(12),3)),u.setAttribute("uv",new Ye([0,1,1,1,1,0,0,0],2)),u.setIndex([0,2,1,0,3,2]);let h=new Bt({vertexShader:ex,fragmentShader:tx,side:2,uniforms:{map:new At(null),footY:new At(0),bias:new At(8),camY:new At(0),depthR:new At(a),pz:new At(new pt(0,0,0,0)),light:new At(i),alpha:new At(1),sink:new At(0)}}),f=new lt(u,h);return f.frustumCulled=!1,f.matrixAutoUpdate=!1,n.add(f),f}return{begin(u,h,f,p){s=0,r=u,a=h,o=p||null,f&&i.set(f[0],f[1],f[2])},add(u,h,f,p,_){let b=e[s]||(e[s]=c());s++,b.visible=!0;let g=b.geometry.attributes.position.array,x=0;if(o){x=(h[0]+h[2]+h[4]+h[6])/4;let M=o.R,S=o.V;for(let m=0;m<4;m++){let d=h[m*2]-x,v=f-h[m*2+1];g[m*3]=x+d*M[0]+v*S[0],g[m*3+1]=f+d*M[1]+v*S[1],g[m*3+2]=v*S[2]}}else for(let M=0;M<4;M++)g[M*3]=h[M*2],g[M*3+1]=f,g[M*3+2]=f-h[M*2+1];b.geometry.attributes.position.needsUpdate=!0;let y=b.material.uniforms;y.map.value=l(u,p),y.footY.value=o?-o.depth(x,f,o.cx,o.cy):f,y.sink.value=_||0,y.camY.value=o?0:r,y.depthR.value=a;let w=o&&o.pz;w?y.pz.value.set(w[0],w[1],w[2],w[3]):y.pz.value.x=0},end(){for(let u=s;u<e.length;u++)e[u].visible=!1},dispose(){e.forEach(u=>{u.geometry.dispose(),u.material.dispose()})}}}var Nt={snow:{value:0},wet:{value:0},rain:{value:0},wind:{value:.3},time:{value:0},wdir:{value:new Je(-Math.SQRT1_2,Math.SQRT1_2)},push:{value:Array.from({length:8},()=>new pt(0,0,0,0))},wade:{value:Array.from({length:8},()=>new pt(0,0,0,0))}},jt={z:()=>0,stand:()=>0,water:0,wet:()=>!1},ri={hero:{value:new Je(-1e6,-1e6)},on:{value:1},se:{value:Math.sin(40*Math.PI/180)},ce:{value:Math.cos(40*Math.PI/180)}},wh=`float wxh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}
float wxn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wxh(i),wxh(i+vec2(1.,0.)),f.x),mix(wxh(i+vec2(0.,1.)),wxh(i+vec2(1.,1.)),f.x),f.y);}`,Ll=Math.SQRT1_2,nx=`vec2(${Ll},${-Ll})`,ix=`vec2(${-Ll},${-Ll})`,sx=`{vec2 d=vWx.xy-uHero;float u=dot(d,${ix}),a=abs(dot(d,${nx})),up=u*uFSe+vWx.z*uFCe;
float f=uFadeOn*step(u,-6.)*smoothstep(7.,12.,vWx.z)*smoothstep(-6.,2.,up)*(1.-smoothstep(52.,70.,up))*(1.-smoothstep(24.,42.,a));
if(f>.01){vec2 q=floor(gl_FragCoord.xy),r=floor(q/2.);float b=(mod(mod(q.x,2.)*2.+mod(q.y,2.)*3.,4.)*4.+mod(mod(r.x,2.)*2.+mod(r.y,2.)*3.,4.)+.5)/16.;if(b<f*.78)discard;}}`;function Us(n,{sway:e=!1,fade:t=!1,ground:i=!1,grain:s=i,lit:r=!0}={}){return n.onBeforeCompile=a=>{Object.assign(a.uniforms,{uSnow:Nt.snow,uWet:Nt.wet,uRain:Nt.rain,uWind:Nt.wind,uWDir:Nt.wdir,uT:Nt.time,uPush:Nt.push,uHero:ri.hero,uFadeOn:ri.on,uFSe:ri.se,uFCe:ri.ce}),a.vertexShader=`varying vec3 vWx;uniform float uT,uWind;
`+(e?`attribute float sway;uniform vec4 uPush[8];uniform vec2 uWDir;
`:"")+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(e?`#ifdef USE_INSTANCING
vec2 wp=instanceMatrix[3].xy;
#else
vec2 wp=vec2(0.);
#endif
#ifdef USE_INSTANCING
mat3 wxIm=mat3(instanceMatrix);mat3 toL=transpose(wxIm)/max(dot(wxIm[0],wxIm[0]),1e-4);
#else
mat3 toL=mat3(1.);
#endif
/* Wind (2026-12-08). Every plant bends the same way, downwind (uWDir), never each its own way. Gusts roll across the land
   downwind, so a row of trees bends one after another; each plant also rocks back and forth, and its leaves flutter more as
   the wind rises. Calm weather is a gentle rock. sway above 3 marks a short plant (grass, ferns, flowers, reeds): it bends
   from 14 units up rather than 60, so it moves as much as a tree does. */
{float sw=sway,H=60.,HP=60.;if(sw>3.){sw-=4.;H=14.;HP=30.;}
float z=max(transformed.z,0.),wh=min(z/H,H<20.?1.5:9.),prof=(wh*wh+wh*.12)*sw;
vec2 wd=uWDir;float wl=length(wd);vec2 wn=wl>.001?wd/wl:vec2(.7071,-.7071),pp=vec2(-wd.y,wd.x);
float ph=dot(wp,wn)*.011,gu=.5+.5*sin(uT*(1.1+uWind*.9)-ph),g2=.5+.5*sin(uT*(2.3+uWind*1.4)-ph*2.3+wp.x*.004);gu*=gu;
float os=sin(uT*(1.5+uWind*1.8)+wp.x*.031+wp.y*.023)*(.9+uWind*1.3),lean=uWind*(1.+4.*gu+1.*g2)+smoothstep(.4,1.3,uWind)*(3.+6.*gu);
vec2 bw=wd*(lean+os*.55)+pp*os*.25+(1.-wl)*vec2(.7071,-.7071)*os*.6;
vec3 lb=toL*vec3(bw*prof,0.);transformed.xy+=lb.xy;transformed.z-=min(dot(lb.xy,lb.xy)/(2.*max(z,4.)),z*.3);
float fl=sw*smoothstep(.12,.45,wh)*(uWind*uWind*.9+uWind*.35);
if(fl>0.){vec3 q=transformed*.37+vec3(wp*.05,0.);
transformed+=vec3(sin(uT*(5.+uWind*6.)+q.x+q.y*1.3),sin(uT*(5.7+uWind*6.)+q.y+q.z*1.7),.6*sin(uT*(6.3+uWind*5.)+q.z+q.x*1.1))*fl;}
vec2 pw=vec2(0.);for(int i=0;i<8;i++){vec4 q=uPush[i];if(q.w<=0.)continue;vec2 d=wp-q.xy;float l=length(d);if(l<q.z&&l>.001)pw+=d/l*(1.-l/q.z)*q.w;}
if(dot(pw,pw)>0.){vec3 lp=toL*vec3(pw,0.);float hp=z/HP,k=(hp*hp*1.6+hp*.3)*sw*18.;transformed.xy+=lp.xy*k;transformed.z-=length(lp.xy)*k*.25;}}`:"")).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 w=vec4(transformed,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
vWx=(modelMatrix*w).xyz;}`),a.fragmentShader=`varying vec3 vWx;uniform float uSnow,uWet,uRain,uT,uFadeOn,uFSe,uFCe;uniform vec2 uHero;
`+wh+`
`+a.fragmentShader.replace("void main() {",`void main() {
`+(t?sx:"")),r&&(a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{float up=normal.z,n=wxn(vWx.xy*.06)*.6+wxn(vWx.xy*.21)*.4;
${s?`vec2 gp=vWx.xy+vWx.z*vec2(.63,-.41);float gr=wxn(gp*.55)*.5+wxn(gp*1.3)*.5;diffuseColor.rgb*=${i?".87+.26*gr":".48+.62*gr+.42*smoothstep(.25,.75,wxn(gp*.19+wxn(gp*.42)*1.6))"};`:""}
${i?"{float hz=clamp(vWx.z/5.,-1.,1.);diffuseColor.rgb*=hz>0.?mix(vec3(1.),vec3(1.12,1.09,.94),hz):mix(vec3(1.),vec3(.84,.9,.94),-hz);}":""}
diffuseColor.rgb*=1.-uWet*(${i?".24":".14"});
${i?`float pud=smoothstep(.62,.76,wxn(vWx.xy*.021+7.)*.75+n*.25+smoothstep(-1.,-3.5,vWx.z)*.32)*smoothstep(.15,.8,uWet);
if(pud>0.){vec2 c=vWx.xy/15.,i=floor(c),f=fract(c)-.5-.28*(vec2(wxh(i),wxh(i+9.))-.5);float ph=fract(uT*1.15+wxh(i+3.)),rr=length(f);
float ring=smoothstep(.045,0.,abs(rr-ph*.42))*(1.-ph)*uRain;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.56,.66),pud*.55)+ring*pud*.5;}`:""}
float sn=uSnow*smoothstep(.28,.62,up${i?"":"*.9"}+(n-.5)*.5-(1.-uSnow)*.55);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,1.)*(.93+.1*n),sn*${i?s?"mix(.4,.84,smoothstep(.8,.96,diffuseColor.a))*(.86+.2*n)":"(.5+.2*n)":".94"});}`))},n.customProgramCacheKey=()=>"land"+(e?1:0)+(t?1:0)+(i?1:0)+(s?1:0)+(r?1:0),n}var rx=new gt().set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),ba=new Oe,ax=new Oe,ox=new Oe,Ma=(n,e,t)=>"#"+ax.set(n).lerp(ox.set(e),t).getHexString(),ee=(n,e,t=0,i=0,s=0,r={})=>((r.sx||r.sy||r.sz)&&n.scale(r.sx||1,r.sy||1,r.sz||1),(r.rx||r.ry||r.rz)&&n.applyMatrix4(new gt().makeRotationFromEuler(new vn(r.rx||0,r.ry||0,r.rz||0))),n.translate(t,i,s),{geo:n,col:e,glow:!!r.glow,sway:(r.sway!==void 0?r.sway:1)+(r.short?4:0),soft:!!n.userData.soft,lit:r.lit||0,round:r.round?1:0}),vt=(n,e,t,i=5)=>new Ui(n,e,t,i,1),Sh=(n,e,t=6)=>new ws(n,e,t,1);var md=(n,e,t)=>new Vn(n,e,t);function gd(n){if(!n.length)return null;let e=[],t=[],i=[],s=[];for(let a of n){let o=a.geo.index?a.geo.toNonIndexed():a.geo;a.soft||o.computeVertexNormals(),o.applyMatrix4(rx);let l=o.attributes.position.array,c=o.attributes.normal.array;ba.set(a.col);for(let u=0;u<l.length;u+=3){e.push(l[u],l[u+1],l[u+2]),t.push(c[u],c[u+1],c[u+2]);let h=1+a.lit+(a.round?.17*c[u+2]-.04+.09*(tt(Math.round(l[u]),Math.round(l[u+1]*3+l[u+2]))-.5):0);i.push(Math.min(1,ba.r*h),Math.min(1,ba.g*h),Math.min(1,ba.b*h)),s.push(a.sway)}a.geo.dispose()}let r=new yt;return r.setAttribute("position",new Ye(e,3)),r.setAttribute("normal",new Ye(t,3)),r.setAttribute("color",new Ye(i,3)),r.setAttribute("sway",new Ye(s,1)),r}var ai=0,tt=(n,e=0)=>{let t=Math.sin(n*127.1+e*311.7+7.3)*43758.5453;return t-Math.floor(t)};function st(n,e=0,t=.14,i=2){let s=new Ss(1,Math.max(0,i-ai)),r=s.attributes.position,a=s.attributes.normal,o=tt(e)*6.28,l=tt(e,2)*6.28;for(let c=0;c<r.count;c++){let u=r.getX(c),h=r.getY(c),f=r.getZ(c),p=1+t*(Math.sin(u*3.1+o)+Math.sin(h*3.7+l)+Math.sin(f*3.3+o+l))*.55+t*.45*Math.sin(u*7+f*6+l)*Math.cos(h*6+o);a.setXYZ(c,u,h,f),r.setXYZ(c,u*p*n,h*p*n,f*p*n)}return s.userData.soft=!0,s}function bn(n,e=0,t=.3,i=1){let s=st(n,e,t,i+ai),r=s.attributes.position;for(let a=0;a<r.count;a++)r.getY(a)<-n*.35&&r.setY(a,-n*.35);return s.userData.soft=!1,s}function Et(n,e,t,{bend:i=0,seed:s=0,flare:r=.7,seg:a=8}={}){let o=new Ui(e,n,t,Math.max(5,a-ai*2),4),l=o.attributes.position,c=tt(s,5)*6.28;for(let u=0;u<l.count;u++){let h=l.getX(u),f=l.getZ(u),p=l.getY(u)+t/2,_=p/t,b=Math.atan2(f,h),g=1+r*Math.exp(-_*9)*(1+.35*Math.cos(b*3+c))+.05*Math.sin(b*5+_*7+c);h=h*g+Math.cos(c)*i*_*_,f=f*g+Math.sin(c)*i*_*_,l.setXYZ(u,h,p,f)}return o.computeVertexNormals(),o.userData.soft=!0,o}function Fs(n,e,t,i,s=.75){let r=[],a=[],o=ai?2:3,l=Math.cos(i),c=Math.sin(i),u=(p,_)=>{let b=n*(1-p*p)*.5*_,g=t*p*p,x=e*p*(1-.18*p*Math.min(1,Math.abs(t)/e));return[g*l-b*c,x,g*c+b*l]},h=(p,_,b)=>{for(let g of[p,_,b,p,b,_])r.push(...g),a.push(l*(1-s),s,c*(1-s))};for(let p=0;p<o;p++){let _=p/o,b=(p+1)/o,g=u(_,-1),x=u(_,1),y=u(b,1),w=u(b,-1);h(g,x,y),p<o-1&&h(g,y,w)}let f=new yt;return f.setAttribute("position",new Ye(r,3)),f.setAttribute("normal",new Ye(a,3)),f.userData.soft=!0,f}function xd(n,e,t){let i=Math.max(7,13-ai*4),s=[],r=[];for(let o=0;o<i*2;o++){let l=o/(i*2)*6.283+tt(t)*6,c=(o%2?.74:1)*(1+.12*(tt(t,o)-.5));r.push([Math.cos(l)*n*c,(o%2?.16:0)*e+tt(o,t)*e*.06,Math.sin(l)*n*c])}for(let o=0;o<i*2;o++){let l=r[o],c=r[(o+1)%(i*2)];s.push(0,e,0,...c,...l,0,e*.22,0,...l,...c)}let a=new yt;return a.setAttribute("position",new Ye(s,3)),a.computeVertexNormals(),a}function Bi(n,e,t=0,i=.05){let s=new ia(1,Math.max(8,16-ai*6),Math.max(4,7-ai*2),0,Math.PI*2,0,Math.PI*.56),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a),l=r.getY(a),c=r.getZ(a),u=1+i*Math.sin(Math.atan2(c,o)*5+t);r.setXYZ(a,o*n*u,Math.max(-.12,l)*e,c*n*u)}return s.computeVertexNormals(),s.userData.soft=!0,s}var zs=(n,e,t,i,s,r,a,{flat:o=1,size:l=3.6,sway:c=1}={})=>ai?[]:Array.from({length:n},(u,h)=>{let f=tt(a,h),p=h*2.39996,_=1-1.65*f,b=Math.sqrt(Math.max(0,1-_*_)),g=l*(.7+.7*tt(h,a));return ee(new na(g,0),r[h%r.length],t+Math.cos(p)*b*e,i+_*e*o,s+Math.sin(p)*b*e,{sy:.55,rz:Math.cos(p)*.7*b,rx:-Math.sin(p)*.7*b,sway:c,lit:.12*_})}),zi=(n,e,t,i={})=>t.flatMap(([s,r,a,o],l)=>[ee(st(s,e*7+l,i.wob||.13),n.canopy[(e+l)%3],r,a,o,{sy:i.sy||.88,sway:i.sway,round:1}),...zs(i.n||Math.round(s*1.1),s*1.02,r,a,o,n.canopy,e*3+l,{flat:i.sy||.88,size:s*.21,sway:i.sway})]),Ot=(n,e,t,i,s,r,a,o,l=0,c={})=>ee(Et(n,e,t,{flare:0,bend:c.bend||2,seed:c.seed||t,seg:6}),i,s,r,a,{rz:o,rx:l,sway:c.sway===void 0?.3:c.sway}),Dl={oak:(n,e)=>[ee(Et(5,3.2,32,{bend:3,seed:e}),n.trunk,0,0,0,{sway:0}),Ot(2,1,17,n.trunk,0,20,0,.8),Ot(1.8,.9,15,n.trunk,0,22,0,-.85,.3),...zi(n,e,[[18,0,44,0],[13,-14,38,5],[12.5,13,39,-4],[11,3,36,12],[10.5,-3,37,-12],[11,1,57,1]])],pine:(n,e)=>{let t=[ee(Et(3.8,1.4,56,{bend:1.5,seed:e}),n.trunk,0,0,0,{sway:0})];for(let i=0;i<6;i++){let s=i/5;t.push(ee(xd(20-s*14.5,17-s*4,e*9+i),n.canopy[(e+i)%3],Math.sin(i*2+e)*.8,10+i*9.6,Math.cos(i*2+e)*.8,{sway:.35+s*.65,ry:i*.7,lit:-.05+s*.14}))}return t},willow:(n,e)=>{let t=[ee(Et(6.4,4,30,{bend:6,seed:e+2}),n.trunk,0,0,0,{sway:0}),Ot(2.4,1.2,18,n.trunk,0,22,0,.9),Ot(2.2,1.1,18,n.trunk,0,22,0,-.9,.4),...zi(n,e,[[19,0,44,0],[13,-12,40,7],[13,12,41,-6]],{sy:.62})];for(let i=0;i<26;i++){let s=i*2.39996,r=13+9*tt(i,e),a=20+14*tt(e,i);t.push(ee(Fs(4.2,a,4,s,.4),n.canopy[(e+i)%3],Math.cos(s)*r,43-r*.18,Math.sin(s)*r,{rx:Math.PI,sway:1.2,lit:-.04}))}return t},dead:(n,e)=>{let t=[ee(Et(5,2,42,{bend:7,seed:e+1}),n.trunk,0,0,0,{sway:0})],i=tt(e,3)*6;for(let s=0;s<6;s++){let r=i+s*1.9,a=18+s*4.4,o=20-s*1.6,l=Math.cos(r),c=Math.sin(r);t.push(Ot(1.9-s*.2,.6,o,n.canopy[(e+s)%3],0,a,0,-l*.95,c*.95,{bend:4,seed:s+e})),t.push(Ot(.9,.3,o*.55,n.trunk,l*o*.5,a+o*.42,c*o*.5,-l*.2+.5,c*.3,{bend:2,seed:s}))}return t},shroom:(n,e)=>{let t=[ee(Et(7.5,5,36,{bend:4,seed:e,flare:.5,seg:10}),n.trunk,0,0,0,{sway:0}),ee(Bi(26,19,e),n.canopy[e],2,32,1,{sway:.2,round:1}),ee(vt(22,15,2.5,14),"#e8dcc4",2,31,1,{sway:.2}),ee(Bi(9,7,e+3),n.canopy[(e+1)%3],-13,13,8,{sway:.1}),ee(Et(2.4,1.8,14,{bend:2,flare:.3}),n.trunk,-13,0,8,{sway:0})];for(let i=0;i<9;i++){let s=i*2.4+e,r=6+i*1.9,a=33+19*Math.sqrt(Math.max(0,1-(r/26)**2));t.push(ee(st(2.1+tt(i,e)*1.6,i,0,1),n.glow,2+Math.cos(s)*r,a,1+Math.sin(s)*r,{sy:.4,glow:!0,sway:.2}))}return t},cypress:(n,e)=>[ee(Et(3.4,2.4,14,{bend:0,seed:e}),n.trunk,0,0,0,{sway:0}),...[[10.5,0,20,0,1.25],[10,1,36,1,1.4],[8,-.5,52,0,1.5],[5,0,67,0,1.8]].flatMap(([t,i,s,r,a],o)=>[ee(st(t,e*5+o,.12),n.canopy[(e+o)%3],i,s,r,{sy:a,sway:.3+o*.15,round:1}),...zs(9,t,i,s,r,n.canopy,o+e,{flat:a,size:2.2,sway:.3+o*.15})])],maple:(n,e)=>[ee(Et(4.4,2.6,32,{bend:4,seed:e+4}),n.trunk,0,0,0,{sway:0}),...[0,1,2,3].map(t=>ee(st(1.5,t,.2,1),"#2a211a",Math.cos(t*2.2)*3.5,6+t*6,Math.sin(t*2.2)*3.5,{sy:.55,sway:0})),Ot(1.8,.8,16,n.trunk,0,20,0,.8),Ot(1.6,.8,15,n.trunk,0,21,0,-.8,-.4),...zi(n,e,[[17,0,45,0],[13,-14,37,3],[12.5,13,39,-5],[11,4,37,11],[10,-2,58,2]],{wob:.17})],root:(n,e)=>{let t=[ee(Et(9,5.5,24,{bend:4,seed:e,flare:.9,seg:10}),n.trunk,0,0,0,{sway:0}),...zi(n,e,[[18,0,33,0],[12,-13,29,6],[12,12,30,-6]],{sy:.6,sway:.3})];for(let i=0;i<6;i++){let s=i/6*6.283+tt(e)*2;t.push(ee(new ns(9+i%2*3,1.9,5,Math.max(5,9-ai*3),Math.PI),n.trunk,Math.cos(s)*12,-1,Math.sin(s)*12,{ry:-s,sway:0}))}for(let i=0;i<4;i++)t.push(ee(st(2,i,0,1),n.glow,Math.cos(i*1.7+e)*11,41-i*1.2,Math.sin(i*1.7+e)*11,{glow:!0,sway:.3}));return t},thorn:(n,e)=>{let t=[ee(Et(4.6,2.6,28,{bend:9,seed:e}),n.trunk,0,0,0,{sway:0})],i=tt(e,5)*6.28,s=Math.cos(i)*9,r=Math.sin(i)*9;t.push(ee(Et(2.6,1,30,{bend:-12,seed:e,flare:0}),n.trunk,s,27,r,{sway:.3}),Ot(1.9,.6,22,n.trunk,s*.6,20,r*.6,.9),Ot(1.7,.5,20,n.trunk,s*.5,18,r*.5,-.8,.6));for(let a=0;a<16;a++){let o=a*2.4,l=8+a*3,c=Math.min(1,l/28)**2;t.push(ee(Sh(1.3,8+4*tt(a,e),5),n.canopy[(e+a)%3],s*c*(l>28?1-(l-28)/40:1)+Math.cos(o)*4,l,r*c*(l>28?1-(l-28)/40:1)+Math.sin(o)*4,{rz:-Math.cos(o)*1.25,rx:Math.sin(o)*1.25,sway:.2}))}return t},birch:(n,e)=>{let t="#e8e4d0",i=[Ma(n.canopy[2],n.grass[0],.45),Ma(n.canopy[1],n.grass[0],.3),n.canopy[2]],s=[ee(Et(2.6,1.3,50,{bend:2.5,seed:e+7,flare:.4}),t,0,0,0,{sway:0})];for(let r=0;r<8;r++){let a=4+r*5.6,o=2.6-1.3*a/50+.15,l=r*2.1+e;s.push(ee(md(1.9,.6,.5),"#2a2438",Math.cos(l)*o,a,Math.sin(l)*o,{ry:-l+Math.PI/2,sway:0}))}return s.push(Ot(1,.5,14,t,0,30,0,.7,.2,{seed:e}),Ot(.9,.4,12,t,0,34,0,-.8,-.3,{seed:e+1})),s.concat(zi(Object.assign({},n,{canopy:i}),e,[[9,1,52,0],[7,-8,44,4],[7,8,46,-3],[6,2,40,-8],[6.5,-3,59,2]],{sy:.95,n:10,wob:.2,sway:1.1}))},bloom:(n,e)=>{let t=[n.flower[1],"#f8f4e4",n.flower[0]],i=[t[e%3],Ma(t[e%3],"#f8f4e4",.45),t[(e+1)%3]],s="#4a3524";return[ee(Et(4,2.4,26,{bend:5,seed:e+3}),s,0,0,0,{sway:0}),Ot(1.8,.8,15,s,0,17,0,.9),Ot(1.6,.7,14,s,0,19,0,-.9,.5),...zi(Object.assign({},n,{canopy:i}),e,[[14,0,36,0],[10,-11,31,4],[10,10,32,-4],[9,2,29,10],[8.5,0,46,0]],{wob:.18,n:18}),...Array.from({length:6},(r,a)=>ee(st(1.3,a,0,1),i[a%3],Math.cos(a*2.3+e)*(11+a),.6,Math.sin(a*2.3+e)*(9+a),{sy:.22,sway:0}))]},poplar:(n,e)=>{let t=[ee(Et(3,1.6,22,{bend:1,seed:e+5}),n.trunk,0,0,0,{sway:0})];for(let i=0;i<5;i++){let s=20+i*10.5,r=7.6-Math.abs(i-1.6)*1.25,a=.25+i*.18;t.push(ee(st(r,e*4+i,.16),n.canopy[(e+i)%3],Math.sin(i+e)*.8,s,Math.cos(i*1.3+e)*.8,{sy:1.5,sway:a,round:1}),...zs(8,r,0,s,0,n.canopy,e+i*3,{flat:1.5,size:2,sway:a}))}return t},sapling:(n,e)=>{let t=[Ma(n.canopy[1],n.grass[0],.5),n.canopy[2],Ma(n.canopy[0],n.grass[1],.4)];return[ee(Et(1.6,.8,22,{bend:3,seed:e+9,flare:.3}),n.trunk,0,0,0,{sway:.15}),Ot(.6,.3,8,n.trunk,0,14,0,.8,0,{sway:.4}),...zi(Object.assign({},n,{canopy:t}),e,[[7,0,26,0],[5,-5,22,3],[5,5,23,-2]],{sway:1.2,n:8})]},fir:(n,e)=>{let t=[ee(Et(3,1,66,{bend:.8,seed:e+2}),n.trunk,0,0,0,{sway:0})];for(let i=0;i<8;i++){let s=i/7;t.push(ee(xd(13-s*10,12-s*3,e*7+i),n.canopy[(e+i)%3],0,8+i*7.6,0,{sway:.3+s*.6,ry:i*1.1,lit:-.1+s*.16}))}return t.push(ee(Sh(1.6,9,5),n.canopy[e],0,71,0,{sway:1})),t},twist:(n,e)=>{let t=tt(e+11,5)*6.28,i=Math.cos(t),s=Math.sin(t);return[ee(Et(4.4,2,30,{bend:14,seed:e+11}),n.trunk,0,0,0,{sway:0}),Ot(2,.9,20,n.trunk,i*8,22,s*8,-i*1.1,s*1.1,{bend:5,seed:e}),Ot(1.6,.7,14,n.trunk,i*4,18,s*4,i*1.2,-s*1.2,{bend:3,seed:e+2}),...zi(n,e,[[12,i*20,33,s*20],[9,i*6,40,s*6],[8,-i*10,29,-s*10],[7,i*30,29,s*30]],{sy:.42,wob:.2,n:12})]},mangrove:(n,e)=>{let t=[ee(Et(3.4,2.2,26,{bend:2,seed:e,flare:0}),n.trunk,0,8,0,{sway:0})];for(let i=0;i<7;i++){let s=i/7*6.283+tt(e)*2,r=8+3*tt(i,e);t.push(ee(new ns(r,1.1,4,Math.max(4,7-ai*3),Math.PI/2),n.trunk,0,0,0,{rz:Math.PI/2,ry:s,sway:0}))}return t.concat(zi(n,e,[[15,0,40,0],[10,-11,35,5],[10,11,36,-5],[9,2,46,-6]],{sy:.7,wob:.16}))},stalk:(n,e)=>{let t=tt(e+4,5)*6.28,i=[ee(Et(2.6,1.8,48,{bend:6,seed:e+4,flare:.6}),n.trunk,0,0,0,{sway:.1})];for(let s=0;s<3;s++){let r=22+s*12,a=6*(r/48)**2,o=12-s*3.2,l=.2+s*.15;i.push(ee(Bi(o,o*.55,e+s),n.canopy[(e+s)%3],Math.cos(t)*a,r,Math.sin(t)*a,{sway:l,round:1}),ee(vt(o*.85,o*.6,1.2,10),n.glow,Math.cos(t)*a,r-.4,Math.sin(t)*a,{glow:!0,sway:l}))}return i},crystal:(n,e)=>{let t=[ee(Et(4,1.8,34,{bend:5,seed:e+6}),n.trunk,0,0,0,{sway:0}),Ot(1.6,.6,16,n.trunk,0,22,0,.9,.3,{seed:e}),Ot(1.5,.6,15,n.trunk,0,25,0,-.85,-.4,{seed:e+1})];for(let i=0;i<9;i++){let s=i*2.4+e,r=4+7*tt(i,e),a=26+12*tt(e,i),o=2+2.5*tt(i+3,e);t.push(ee(vt(0,o*.6,o*2.6,5),i%3?n.glow:"#a8dce4",Math.cos(s)*r,a,Math.sin(s)*r,{rz:-Math.cos(s)*.5,rx:Math.sin(s)*.5,glow:!0,sway:.15}))}return t},ashen:(n,e)=>{let t=[ee(Et(5,2.2,36,{bend:4,seed:e+8}),"#1a1626",0,0,0,{sway:0}),Ot(1.8,.5,18,"#2a2438",0,20,0,.9,0,{seed:e}),Ot(1.6,.5,15,"#2a2438",0,26,0,-1,.5,{seed:e+3}),Ot(1.2,.4,10,"#1a1626",0,31,0,.3,-.9,{seed:e+5})];for(let i=0;i<6;i++){let s=i*2.1+e,r=4+i*5,a=4.6-i*.4;t.push(ee(md(.9,2.6,.6),i%2?"#ff6a5f":"#f0a040",Math.cos(s)*a,r,Math.sin(s)*a,{ry:-s,glow:!0,sway:0}))}for(let i=0;i<3;i++)t.push(ee(st(1.2,i,.3,1),"#ff6a5f",Math.cos(i*2+e)*12,1,Math.sin(i*2+e)*10,{sy:.4,glow:!0,sway:0}));return t},spire:(n,e)=>{let t=(i,s,r,a,o,l,c)=>{let u=new ws(i,s,7,4),h=u.attributes.position;for(let f=0;f<h.count;f++){let p=h.getY(f),_=p/s+.5,b=1+.22*(tt(Math.round(p),Math.round(Math.atan2(h.getZ(f),h.getX(f))*3)+c)-.5)*(1-_);h.setX(f,h.getX(f)*b+Math.sin(_*3+c)*i*.2),h.setZ(f,h.getZ(f)*b)}return ee(u,l,r,s/2,a,{rz:o,sway:0})};return[t(11,76,0,0,.03,n.canopy[e],e),t(7.5,44,11,4,-.16,n.canopy[(e+1)%3],e+3),t(6,30,-10,6,.2,n.canopy[(e+2)%3],e+5),ee(st(2,1,.3,1),n.glow,-3,24,8.4,{sy:5.5,sx:.5,sz:.5,glow:!0,sway:0,rz:.08}),ee(st(1.6,2,.3,1),n.glow,5,15,9,{sy:4,sx:.5,sz:.5,glow:!0,sway:0,rz:-.2})]}},Pl=(n,e,t,i,s,r,a=2.6,o=0)=>Array.from({length:n},(l,c)=>{let u=c/n*6.283;return ee(st(a*.62,c,0,1),t,i+Math.cos(u)*e,s,r+Math.sin(u)*e,{sy:.4,sx:1.25,ry:-u,short:o})}),Os=(n,e,t,i,s,r,a=0,o=0)=>Array.from({length:t},(l,c)=>{let u=c*2.39996+e,h=i*Math.sqrt((c+.4)/t),f=.65+.6*tt(c,e+t);return ee(Fs(r,s*f,s*.45*tt(e+3,c),u),n.grass[(e+c)%3],a+Math.cos(u)*h,0,o+Math.sin(u)*h,{lit:.05*(c%3),short:1})}),_d={shrub:(n,e)=>[...[[8.5,0,7,0],[7,-7,5.5,3],[6.6,7,6,-2],[5.6,1,5,7]].flatMap(([t,i,s,r],a)=>[ee(st(t,e*5+a,.15),n.shrub[(e+a)%3],i,s,r,{sy:.86,sway:.4,round:1}),...zs(8,t,i,s,r,n.shrub,e+a,{flat:.86,size:1.9,sway:.4})]),...e===1?[0,1,2,3,4].map(t=>ee(st(1.1,t,0,1),n.flower[t%3],Math.cos(t*2.4)*7,9+t%3*2,Math.sin(t*2.4)*6,{sway:.4})):[]],thicket:(n,e)=>{let t=[];for(let i=0;i<13;i++){let s=i*2.4+e,r=14*Math.sqrt((i+.5)/13),a=28+tt(i,e)*16;t.push(ee(Fs(4.4,a,5+7*tt(e,i),s,.55),n.canopy[(i+e)%3],Math.cos(s)*r,0,Math.sin(s)*r*.7,{sway:1.1}))}return t.concat(Os(n,e,7,13,14,2.4))},grass:(n,e)=>Os(n,e,9,5,11,1.9),fern:(n,e)=>Array.from({length:8},(t,i)=>{let s=i/8*6.283+e*.4,r=9+3*tt(i,e);return ee(Fs(4.2,r,10+2*tt(e,i),s),n.grass[(e+i)%2],0,0,0,{lit:.04*(i%3),short:1})}),flower:(n,e)=>[0,1,2].flatMap(t=>{let i=t*2.1+e,s=Math.cos(i)*3.6,r=Math.sin(i)*3.6,a=7+t*1.6;return[ee(vt(.4,.5,a,4),n.grass[0],s,a/2,r,{short:1}),ee(Fs(1.8,5,3.4,i),n.grass[1],s,0,r,{short:1}),...Pl(5,1.9,n.flower[(e+t)%3],s,a,r,2.3,1),ee(st(1.05,t,0,1),n.flower[(e+t+1)%3],s,a+.4,r,{sy:.7,short:1})]}),mush:(n,e)=>{let t=["#a8302a","#c88a30","#6a4c9a"][e];return[ee(Et(1.7,1.1,5.5,{bend:.6,flare:.3}),"#e8e4d0",0,0,0,{sway:0}),ee(Bi(5.2,4.2,e),t,0,5,0,{sway:0}),ee(Et(1.1,.8,3.4,{bend:.4,flare:.3}),"#e8e4d0",5,0,2.5,{sway:0}),ee(Bi(3.1,2.6,e+1),t,5,3,2.5,{sway:0}),...[0,1,2,3].map(i=>ee(st(.75,i,0,1),"#f8f4e4",Math.cos(i*1.7)*2.6,8.1-i*.3,Math.sin(i*1.7)*2.6,{sy:.5,sway:0}))]},rock:(n,e)=>{let t=["#7c7886","#928e80","#625e6e"][e];return[ee(bn(9,e+1,.2),t,0,2.6,0,{sy:.68,sz:.86,sway:0}),ee(bn(4.6,e+4,.2),t,8.5,1.2,4,{sy:.7,sway:0,lit:.06}),ee(bn(3,e+7,.2),t,-8,.8,5,{sy:.7,sway:0,lit:-.05}),ee(st(5,e,.2,1),n.grass[0],-2,7.6,-1,{sy:.22,sway:0})]},reed:(n,e)=>[...Array.from({length:6},(t,i)=>{let s=i*2.4+e;return ee(Fs(2,20+8*tt(i,e),5*tt(e,i)+1,s,.5),n.grass[(e+i)%3],Math.cos(s)*3.4,0,Math.sin(s)*3.4,{short:1})}),...[0,1].flatMap(t=>[ee(vt(.45,.55,23+t*4,4),n.grass[(e+1)%3],t*4-2,11.5+t*2,t*2-1),ee(st(1.5,t,0,1),"#6a4c34",t*4-2,24+t*4,t*2-1,{sy:2})])],lily:(n,e)=>[...[[6,0,0],[4.2,7.5,3],[3.4,-5,6]].map(([t,i,s],r)=>ee(new Ui(t,t*.9,.7,12,1,!1,.35+r,5.8),n.grass[(e+r)%3],i,.6,s,{sway:0,lit:.05})),...Pl(6,1.9,n.flower[e],1,1.9,.5,2.4),...Pl(4,.9,n.flower[e],1,2.8,.5,1.9),ee(st(.9,1,0,1),"#f0e070",1,3.2,.5)],house:null},Ah="#a67c4e",Eh="#c69c66",yd="#7c5836",ls={stone:(n,e)=>[ee(bn(7.5,e+2,.16,2),["#7c7886","#8f8b7e","#625e6e"][e],0,11,0,{sy:2.1+e*.3,sz:.62,rz:(e-1)*.09,sway:0}),ee(st(4.6,e,.2,1),n.grass[0],2,1,4,{sy:.4,sway:0}),ee(bn(3.2,e+5,.2),"#6e6a78",8,1,2,{sy:.7,sway:0})],flowerbed:(n,e)=>[0,1,2,3,4,5,6].flatMap(t=>{let i=t*2.4,s=2.6*Math.sqrt(t)+1,r=Math.cos(i)*s*1.5,a=Math.sin(i)*s*1.3,o=5+3*tt(t,e);return[ee(vt(.35,.45,o,3),n.grass[0],r,o/2,a,{short:1}),...Pl(5,1.6,n.flower[(e+t)%3],r,o,a,2,1),ee(st(.9,t,0,1),"#f0e070",r,o+.3,a,{sy:.7,short:1})]}).concat(Os(n,e,8,10,7,1.6)),stump:(n,e)=>[ee(Et(7.6,6.2,9,{seed:e,flare:.45,seg:12}),n.trunk,0,0,0,{sway:0}),ee(vt(6.1,6.1,.5,14),"#d09a50",0,9.1,0,{sway:0}),ee(vt(3.9,3.9,.5,12),"#b8803c",0,9.3,0,{sway:0}),ee(vt(1.6,1.6,.5,9),"#d8a860",0,9.5,0,{sway:0}),...e?[ee(Bi(3,1.6,e),"#e0a050",7,4,2,{sway:0})]:[]],log:(n,e)=>[ee(vt(4.6,5,34,12),n.trunk,0,4.2,0,{rz:Math.PI/2,sway:0}),ee(vt(4,4,.6,12),"#d09a50",17.2,4.2,0,{rz:Math.PI/2,sway:0}),ee(vt(4.3,4.3,.6,12),"#d09a50",-17.2,4.2,0,{rz:Math.PI/2,sway:0}),Ot(1.6,.9,7,n.trunk,4,7,0,-.5,.4,{sway:0}),ee(st(5,e,.2,1),n.grass[0],-6,8,0,{sy:.25,sx:1.4,sway:0})],fernbed:(n,e)=>[-8,0,8].flatMap((t,i)=>Array.from({length:6},(s,r)=>{let a=r/6*6.283+i;return ee(Fs(3.6,8,9,a),n.grass[(e+r)%3],t,0,i*5-5,{short:1})})),mound:(n,e)=>[ee(Bi(27,10,e,.08),n.gnd,0,0,0,{sway:0,round:1}),ee(bn(4.4,e,.2),"#7c7886",4,13,0,{sy:1.7,sway:0}),...Os(n,e,8,20,9,1.8)],web:(n,e)=>[ee(Et(1.5,.9,25,{bend:3,seed:e}),"#4a3524",-13,0,0,{sway:0}),ee(Et(1.5,.9,25,{bend:3,seed:e+2}),"#4a3524",13,0,0,{sway:0}),...[0,1,2,3].map(t=>ee(vt(.3,.3,27,4),"#e8e4d0",0,15,0,{rz:Math.PI/2+t*Math.PI/4,sway:.2})),...[4,7.5,11].map(t=>ee(new ns(t,.28,4,10),"#e8e4d0",0,15,0,{sway:.2}))],bones:(n,e)=>[ee(st(3.6,e,.08,2),"#ece6d4",0,3,0,{sway:0}),ee(st(.9,1,0,1),"#2a2430",1.3,3.2,3,{sway:0}),ee(st(.9,1,0,1),"#2a2430",-1.3,3.2,3,{sway:0}),...[[6,2,.5+e,9],[-5,-2,-.4,7]].flatMap(([t,i,s,r])=>[ee(vt(.7,.7,r,6),"#d4cebc",t,1,i,{rz:Math.PI/2,ry:s,sway:0}),ee(st(1.2,1,0,1),"#d4cebc",t+Math.cos(s)*r/2,1,i-Math.sin(s)*r/2,{sway:0}),ee(st(1.2,1,0,1),"#d4cebc",t-Math.cos(s)*r/2,1,i+Math.sin(s)*r/2,{sway:0})])],glowshroom:(n,e)=>[[0,0,7.5,6],[6,3,4,3.6],[-5,4,5.5,4]].flatMap(([t,i,s,r],a)=>[ee(Et(1.7*r/6+.4,1.1*r/6+.3,s,{bend:.8,seed:a+e,flare:.3}),"#e8e4d0",t,0,i,{sway:0}),ee(Bi(r,r*.75,a+e),a===1?n.flower[e]:n.glow,t,s,i,{glow:!0,sway:0})]),column:(n,e)=>{let t=e===2?40:e===1?28:18,i=[ee(vt(8,8.6,4,14),"#b8b09c",0,2,0,{sway:0})];for(let s=0;s<Math.round(t/9);s++)i.push(ee(vt(5.9,6.1,8.4,12),s%2?"#b0a48a":"#a69a80",Math.sin(s*5+e)*.5,8+s*8.8,Math.cos(s*3+e)*.5,{ry:s*.4,sway:0}));return i.push(e===2?ee(vt(8.4,6.4,4,14),"#c8c0ac",0,t+6,0,{sway:0}):ee(bn(5.8,e,.22),"#b0a48a",0,t+3,0,{sy:.5,sway:0}),ee(vt(5,5.4,8,12),"#a69a80",13,4,7,{rz:Math.PI/2,ry:.7,sway:0}),ee(st(4.6,e,.2,1),n.shrub[e],-5,2,5,{sy:.6,sway:.1})),i},rubble:(n,e)=>[0,1,2,3,4].map(t=>ee(bn(5-t*.7,t+e*5,.24),["#928e80","#b0a48a","#7a7684"][(e+t)%3],Math.cos(t*2.4)*t*3.2,1,Math.sin(t*2.4)*t*2.6,{sy:.75,ry:t+e,sway:0})),ivy:(n,e)=>[[8,0,0],[6,7,3],[5,-6,4]].flatMap(([t,i,s],r)=>[ee(st(t,e+r,.18),n.shrub[(e+r)%3],i,2,s,{sy:.42,sway:.2,round:1}),...zs(7,t,i,2,s,n.shrub,r+e,{flat:.45,size:1.8,sway:.2})]),leafpile:(n,e)=>[ee(st(10,e,.14),n.canopy[e],0,.6,0,{sy:.32,sway:0,round:1}),ee(st(6,e+2,.14),n.canopy[(e+1)%3],8,.5,3,{sy:.34,sway:0}),...zs(16,10,0,.6,0,n.canopy,e,{flat:.34,size:1.8,sway:0})],gear:(n,e)=>[ee(new ns(7,1.9,6,16),"#b0743a",0,8.6,0,{sway:0}),...Array.from({length:8},(t,i)=>{let s=i/8*6.283;return ee(vt(1.3,1.6,3.4,5),"#a8682a",Math.cos(s)*9.4,8.6+Math.sin(s)*9.4,0,{rz:s-Math.PI/2,sway:0})}),ee(vt(2.6,2.6,3.6,10),"#7a5a38",0,8.6,0,{rx:Math.PI/2,sway:0}),...[0,1].map(t=>ee(vt(.8,.8,13,6),"#9a6632",0,8.6,0,{rz:t*Math.PI/2,sway:0})),ee(bn(5,e,.2),"#6a5848",4,1,5,{sy:.5,sway:0})],crystal:(n,e)=>[0,1,2,3,4].map(t=>{let i=t*2.5+e,s=[5,3.8,3.2,2.6,2][t];return ee(vt(0,s*.62,s*1.5,6),[n.glow,"#a8dce4",n.flower[e]][t%3],Math.cos(i)*t*2,s*3.1,Math.sin(i)*t*2,{rz:-Math.cos(i)*.09*t,rx:Math.sin(i)*.09*t,glow:!0,sway:0})}).concat([0,1,2,3,4].map(t=>{let i=t*2.5+e,s=[5,3.8,3.2,2.6,2][t];return ee(vt(s*.62,s*.5,s*2.4,6),[n.glow,"#a8dce4",n.flower[e]][t%3],Math.cos(i)*t*2,s*1.2,Math.sin(i)*t*2,{rz:-Math.cos(i)*.09*t,rx:Math.sin(i)*.09*t,glow:!0,sway:0,lit:-.14})}),[ee(bn(6.4,e,.22),"#3b3350",0,.6,0,{sy:.4,sway:0})]),burrow:(n,e)=>[ee(Bi(21,11,e,.1),n.gnd,0,0,0,{sway:0,round:1}),ee(st(8,e,.06),"#0d0b14",0,3,15.5,{sz:.5,sy:.85,sway:0}),...[0,1,2,3,4].map(t=>ee(bn(3,t+e,.2),"#55505e",Math.cos(t*.8-.1)*11,1+Math.sin(t*.8-.1)*7,17,{sway:0})),...Os(n,e,6,14,8,1.8)],voidpool:(n,e)=>[ee(vt(16,17,.8,20),"#2a2438",0,.5,0,{sway:0}),ee(vt(13.5,13.5,.9,20),n.glow,0,.8,0,{glow:!0,sway:0}),ee(vt(8,8,.9,16),"#e0b8ff",1,1,1,{glow:!0,sway:0}),...Array.from({length:9},(t,i)=>{let s=i/9*6.283;return ee(bn(2.6+1.5*tt(i,e),i,.25),"#3a2f5a",Math.cos(s)*16.4,1,Math.sin(s)*16.4,{sway:0})})],thornbush:(n,e)=>[ee(st(8,e,.18),n.shrub[e],0,6,0,{sway:.3,round:1}),ee(st(5.6,e+2,.18),n.shrub[(e+1)%3],7,4,3,{sway:.3}),...Array.from({length:12},(t,i)=>{let s=i*2.4;return ee(Sh(.95,8+3*tt(i,e),5),n.canopy[(e+i)%3],Math.cos(s)*7,5+i%4*2.2,Math.sin(s)*7,{rz:-Math.cos(s)*1.15,rx:Math.sin(s)*1.15,sway:.3})})],lava:(n,e)=>[ee(st(11,e,.16),"#2a1c20",0,0,0,{sy:.1,sz:.8,sway:0}),...[0,1,2,3,4].map(t=>ee(st(5.2-t*.7,t+e,.22,1),t%2?"#f0a040":n.glow,Math.cos(t*2.1+e)*t*3,1,Math.sin(t*2.1+e)*t*2.2,{sy:.12,sx:1.7,ry:t*.9+e,glow:!0,sway:0}))],spike:(n,e)=>[[4,21,0,0],[2.7,13,6,2],[2.2,10,-5,3]].map(([t,i,s,r],a)=>{let o=new ws(t,i,7,3);return ee(o,n.canopy[(e+a)%3],s,i/2,r,{sway:0,rz:(e-1)*.12-s*.02})}).concat([ee(bn(5.5,e,.25),n.canopy[(e+1)%3],0,.4,1,{sy:.4,sway:0})]),rail:(n,e)=>[...[-20,20].flatMap(t=>[ee(vt(2.3,2.7,16,9),Ah,t,8,0,{sway:0}),ee(st(2.9,1,0,1),Eh,t,16.4,0,{sy:.75,sway:0})]),ee(vt(1.5,1.5,40,7),Eh,0,13,0,{rz:Math.PI/2,sway:0}),ee(vt(1.2,1.2,40,7),Ah,0,7.4,0,{rz:Math.PI/2,sway:0}),ee(vt(.9,.9,12,6),yd,e*8-8,10,0,{rz:.5,sway:0})],shore:(n,e)=>{let t=n.tree==="spire",i=t?["#3b3350","#4a3a48","#2a2438"]:["#8d8a84","#a29d90","#77747c"];return Array.from({length:6},(r,a)=>{let o=3.9+1.7*tt(a,e+2);return ee(bn(o,a+e*6,.15,1),i[(a+e)%3],-17+a*6.9+tt(e,a),2.2,tt(a+3,e)*2.4-1.2,{sy:.95,sx:1.05,ry:a,sway:0,lit:.08*(tt(a,e)-.5)})}).concat(t?[ee(st(2,e,.2,1),n.glow,4,1.2,4.4,{sy:.5,sx:3,glow:!0,sway:0})]:[ee(st(3.4,e,.2,1),n.grass[e],-6+e*7,1.6,-4,{sy:.6,sway:.2}),...Os(n,e,4,4,8,1.7,10-e*9,-5)])}};ls.bush=(n,e)=>[[13,0,4,0],[9,-11,2,5],[9.5,10,2,-6],[7.5,6,2,11]].flatMap(([t,i,s,r],a)=>[ee(st(t,e*7+a,.17),n.canopy[(e+a)%3],i,s,r,{sy:.6,sway:.14,round:1}),...zs(a?7:12,t,i,s,r,n.canopy,e*3+a,{flat:.62,size:2.6,sway:.2})]);ls.crag=(n,e)=>{let t=n.crag||["#8a8678","#5c584e"];return[[12,0,5,0,1.15],[8.5,-11,3,6,.9],[9,10,2,-7,1],[5.5,6,2,12,.8],[4.5,-6,2,-12,.9]].slice(e===1?1:0).map(([i,s,r,a,o],l)=>ee(bn(i*(.86+.24*tt(l,e)),e*9+l,.26),new Oe(t[0]).lerp(new Oe(t[1]),(l*.37+e*.2)%1),s,r,a,{sy:o,ry:tt(e,l)*3,rz:(tt(l+4,e)-.5)*.5,sway:0}))};ls.cobble=(n,e)=>{let t=[],i=new Oe(n.gnd).lerp(new Oe("#9a958a"),.62);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=tt(r+e*5,s),o=tt(s+3,r+e),l=-15+r*10+(s%2?1.6:-1.6)+(a-.5)*1.4,c=-15+s*10+(o-.5)*1.4;t.push(ee(st(5.1+a*.7,r*4+s+e*16,.07,1),i,l,.1,c,{sy:.24,sx:.96+.1*o,sway:0,lit:(a-.5)*.2}))}return t.concat(e===1?[]:Os(n,e,4,1.5,3.4,1.2,e?5:-5,e?-5:5))};ls.deck=(n,e)=>[-13,13].map(t=>ee(vt(2,2,40,7),yd,0,.4,t,{rz:Math.PI/2,sway:0})).concat([0,1,2,3,4].map(t=>{let i=new Ui(3.7,3.7,40.6+tt(t,e)*1.6,8,1);return i.scale(1,1,.36),ee(i,[Ah,Eh,"#b48a58","#9a7044"][(t+e*2)%4],-16+t*8,2.5+tt(e,t)*.5,0,{rx:Math.PI/2,ry:0,sway:0})}));var Th=["tree","shrub","thicket","grass","fern","flower","mush","rock","reed","lily"],lx=[...Object.keys(ls),"reed","lily"],cx=Object.keys(Dl),hx=new Set(["shroom","root","spire","stalk","crystal","ashen"]),ux=new Set(["tree","bush","thicket","crag","shrub","column","mound","stone","thornbush","web"]),ki=(n,e,t)=>{let i=n*374761393+e*668265263+t*2246822519|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},Rh=n=>{ai=n?1:0},fx=(n,e,t,i)=>e==="tree"?()=>Dl[Dl[i]?i:n.tree](n,t):e==="ruin"?()=>ls.column(n,t):_d[e]?()=>_d[e](n,t):ls[e]?()=>ls[e](n,t):null;function vd(n,e,t,{small:i=new Set(["grass","flower","lily"]),tint:s=.1}={}){let r=new Ke,a=new Map,o=[],l=new gt,c=new Rt,u=new W,h=new W,f=new W(0,0,1),p=0,_=0;for(let g of e){let x=((g.v|0)%3+3)%3,y=g.t==="tree"?Dl[g.k]?g.k:n.tree:"",w=g.t+"|"+x+"|"+y,M=a.get(w);if(!M){let S=fx(n,g.t,x,y);if(!S)continue;M={kind:g.t,tk:y,v:x,build:S,list:[]},a.set(w,M)}M.list.push(g)}for(let g of a.values()){let x=g.list.length,y=g.build(),w=[[gd(y.filter(M=>!M.glow)),t.solid],[gd(y.filter(M=>M.glow)),t.glow]].filter(M=>M[0]);g.mat=new Float32Array(x*16),g.xy=new Float32Array(x*2),g.col=new Float32Array(x*3),_+=x,g.list.forEach((M,S)=>{let m=ki(M.x|0,M.y|0,7),d=M.sc||.85+ki(M.x|0,M.y|0,3)*.3,v=M.rot===void 0?1+(ki(M.x|0,M.y|0,5)-.5)*2*s:1+(ki(M.x|0,M.y|0,5)-.5)*s;c.setFromAxisAngle(f,M.rot===void 0?m*Math.PI*2:M.rot),u.set(d,d,d),h.set(M.x,M.y,M.z||0),l.compose(h,c,u),g.mat.set(l.elements,S*16),g.xy[S*2]=M.x,g.xy[S*2+1]=M.y,g.col[S*3]=v*(1+(m-.5)*s*.6),g.col[S*3+1]=v,g.col[S*3+2]=v*(1-(m-.5)*s*.6),g.kind==="tree"&&hx.has(g.tk)?o.push({x:M.x,y:M.y,z:30+(M.z||0),col:g.tk==="ashen"?"#ff6a5f":n.glow}):(g.kind==="glowshroom"||g.kind==="crystal"||g.kind==="voidpool"||g.kind==="lava")&&S%2===0&&o.push({x:M.x,y:M.y,z:12,col:n.glow})}),g.list=null,g.ims=w.map(([M,S])=>{let m=new kn(M,S,x);return m.castShadow=S===t.solid&&!i.has(g.kind),m.receiveShadow=S===t.solid,ux.has(g.kind)||(m.renderOrder=6),m.frustumCulled=!1,m.count=0,m.setColorAt(0,ba.set("#fff")),p+=x*M.attributes.position.count/3,r.add(m),m})}let b=0;return r.userData.update=g=>{b=0;for(let x of a.values()){let y=x.xy.length/2,[w]=x.ims,M=0,S=w.instanceMatrix.array,m=w.instanceColor.array;for(let d=0;d<y;d++)g(x.xy[d*2],x.xy[d*2+1])&&(S.set(x.mat.subarray(d*16,d*16+16),M*16),m.set(x.col.subarray(d*3,d*3+3),M*3),M++);for(let d of x.ims)d!==w&&(d.instanceMatrix.array.set(S.subarray(0,M*16)),d.instanceColor.array.set(m.subarray(0,M*3))),d.count=M,d.visible=M>0,d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0;b+=M}},r.userData.glows=o,r.userData.count=_,r.userData.tris=p,r.userData.info=()=>({items:_,drawn:b}),r.userData.dispose=()=>{for(let g of a.values())for(let x of g.ims)x.geometry.dispose(),x.dispose()},r}function Md(n,{deck:e=!0}={}){let{map:t,ground:i,MW:s,MH:r,T:a}=n,o=[];if(!i)return o;let l=(h,f)=>h>=0&&f>=0&&h<s&&f<r&&!t[f*s+h],c=(h,f)=>l(h,f)&&i[f*s+h]===3,u=n.deckEW;for(let h=0;h<r;h++)for(let f=0;f<s;f++){if(!l(f,h)||i[h*s+f]===3)continue;let p=i[h*s+f]===4,_=(f+.5)*a,b=(h+.5)*a,g=Math.floor(ki(f,h,31)*3);p&&e&&o.push({t:"deck",x:_,y:b,v:g,sc:a/40,rot:!u||u[h*s+f]?0:Math.PI/2});for(let[x,y,w]of[[0,1,0],[-1,0,Math.PI/2],[0,-1,Math.PI],[1,0,-Math.PI/2]])if(c(f+x,h+y)){let M=p?a/2-1.5:a/2-2.5;o.push({t:p?"rail":"shore",x:_+x*M,y:b+y*M,v:(g+x+2*y+3)%3,sc:a/40,rot:w,dx:x,dy:y})}}return o}function Ch(n,e,t=[]){let i=[],{map:s,ground:r,MW:a,MH:o,T:l}=e,c=a*o,u=f=>r&&r[f]===3,h=(f,p)=>t.every(_=>Math.hypot(_.x-f,_.y-p)>_.r);return n.extras.forEach(([f,p],_)=>{let b=f==="reed"||f==="lily",g=0;for(let x=0;x<p*30&&g<p;x++){let y=Math.floor(ki(x,_,a)*c),w=y%a,M=y/a|0;if(s[y])continue;if(b){if(f==="lily"?!u(y):!(u(y)||[y-1,y+1,y-a,y+a].some(d=>d>=0&&d<c&&u(d))))continue}else if(u(y)||r&&(r[y]===2||r[y]===4||r[y]>=5))continue;let S=(w+.2+ki(w,M,_+11)*.6)*l,m=(M+.2+ki(w,M,_+13)*.6)*l;h(S,m)&&(i.push({t:f,x:S,y:m,v:Math.floor(ki(w,M,_)*3)}),g++)}}),i}var Xt=(n,e)=>{let t=Math.imul(n|0,374761393)+Math.imul(e|0,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},Sa=new Float32Array(65536);for(let n=0;n<65536;n++)Sa[n]=Xt(n&255,(n>>8)+911);function En(n,e){let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i;s=s*s*(3-2*s),r=r*r*(3-2*r);let a=t&255,o=t+1&255,l=(i&255)<<8,c=(i+1&255)<<8,u=Sa[l+a],h=Sa[c+a];return(u+(Sa[l+o]-u)*s)*(1-r)+(h+(Sa[c+o]-h)*s)*r}function Sd(n,e,t){let i=n/t,s=e/t,r=Math.floor(i),a=Math.floor(s),o=9;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){let u=r+c,h=a+l,f=u+.15+.7*Xt(u,h)-i,p=h+.15+.7*Xt(u+77,h-31)-s,_=f*f+p*p;_<o&&(o=_)}return Math.sqrt(Math.max(0,1-o*.95))}var Ut=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},mn=n=>{let e=new Oe(n);return[e.r,e.g,e.b]},kt=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t],Nl={oak:{h:25,lump:24,up:11,rough:2,side:["#6b5238","#8a6a46"],leaf:1,dot:[["shrub",.22],["flower",.12]]},pine:{h:26,lump:20,up:12,rough:3,side:["#4c4a3e","#6a6854"],leaf:1,dot:[["shrub",.2],["fern",.2]]},willow:{h:23,lump:26,up:8,rough:2,side:["#3e3022","#5a4630"],leaf:1,dot:[["reed",.2],["shrub",.14]]},dead:{h:23,lump:30,up:7,rough:7,side:["#4a4654","#6e6a78"],top:["#7a7686","#5c5868"],moss:.25,dot:[["bones",.04],["rock",.14]]},shroom:{h:20,lump:28,up:8,rough:3,side:["#4a3a2a","#6a563c"],top:["#7a7038","#5f6a34"],moss:.5,dot:[["glowshroom",.2],["mush",.16]]},cypress:{h:21,lump:34,up:5,rough:8,side:["#7a7466","#a49c88"],top:["#aaa290","#8a8474"],moss:.45,dot:[["rubble",.16],["ivy",.2]]},maple:{h:25,lump:23,up:11,rough:3,side:["#5c3c26","#8a5a34"],leaf:1,dot:[["leafpile",.16],["shrub",.16]]},root:{h:24,lump:26,up:8,rough:6,side:["#221d30","#3b3350"],top:["#37304a","#274648"],moss:.3,dot:[["crystal",.1],["fern",.12]]},thorn:{h:22,lump:24,up:8,rough:8,side:["#241e34","#3a2f5a"],top:["#45386a","#2e264a"],moss:.2,dot:[["thornbush",.2]]},spire:{h:24,lump:22,up:9,rough:10,side:["#15111e","#2a2438"],top:["#2e273e","#1a1626"],moss:0,dot:[["spike",.16],["lava",.07]]}};function dx(n,e,t=1){let{map:i,MW:s,MH:r,T:a}=n,o=Nl[e.tree]||Nl.oak,l=(h,f)=>h<0||f<0||h>=s||f>=r||i[f*s+h]?1:0,c=(h,f)=>{let p=h/a-.5,_=f/a-.5,b=Math.floor(p),g=Math.floor(_),x=p-b,y=_-g;return(l(b,g)*(1-x)+l(b+1,g)*x)*(1-y)+(l(b,g+1)*(1-x)+l(b+1,g+1)*x)*y};return{mass:c,height:(h,f,p=c(h,f))=>{if(p<.3)return-3;let _=En(h*.06,f*.06),b=p+(_-.5)*.1,g=Ut(.36,.56,b),x=Ut(.44,.72,b);return-3+t*((o.h+3)*g+x*o.up*Sd(h,f,o.lump)+(En(h*.11+40,f*.11)-.5)*o.rough*g+(p>.9?En(h*.02,f*.02)*5:0))},L:o,k3:t}}var px=16;function mx(n,e,t,i){let{map:s,ground:r,MW:a,MH:o,T:l}=n,c=t?10:px,u=a*c,h=o*c,f=document.createElement("canvas");f.width=u,f.height=h;let p=f.getContext("2d"),_=p.createImageData(u,h),b=_.data,g=new Uint8Array(a*o);for(let N=0;N<g.length;N++)g[N]=n.bld&&n.bld[N]?7:s[N]?0:r?r[N]===4?3:r[N]:0;let x=n.chunks.map(N=>({c:N,w:N.canvas.width,h:N.canvas.height,d:N.canvas.getContext("2d").getImageData(0,0,N.canvas.width,N.canvas.height).data,s:N.canvas.width/((N.tx1-N.tx0)*l)})),y=(N,H)=>{let J=N/l,de=H/l;for(let fe of x)if(J>=fe.c.tx0&&J<fe.c.tx1&&de>=fe.c.ty0&&de<fe.c.ty1){let q=(Math.min(fe.h-1,Math.floor((H-fe.c.ty0*l)*fe.s))*fe.w+Math.min(fe.w-1,Math.floor((N-fe.c.tx0*l)*fe.s)))*4;return[fe.d[q]/255,fe.d[q+1]/255,fe.d[q+2]/255]}return[.4,.45,.35]},w={};for(let N=0,H=0;N<g.length;N+=7){if(s[N])continue;let J=g[N],de=w[J]||(w[J]=[0,0,0,0]);if(!(de[3]>900))for(let fe=0;fe<3;fe++){let q=y((N%a+.2+.6*Xt(N,fe))*l,((N/a|0)+.2+.6*Xt(fe,N))*l);de[0]+=q[0],de[1]+=q[1],de[2]+=q[2],de[3]++}}let M=(N,H)=>{let J=w[N];return J&&J[3]?[J[0]/J[3],J[1]/J[3],J[2]/J[3]]:H},S=M(0,mn(e.gnd)),m=M(1,kt(mn(e.gnd),mn("#8a6a46"),.5)),d=M(2,mn("#a89a7c")),v=S.map(N=>Math.min(1,N*1.08)),A=kt(S,m,.28),E=S.map(N=>N*.84),T=e.tree==="spire",L=T?mn("#241a22"):kt(mn(e.gnd),mn("#4e3c28"),.6),F=T?mn("#3a2a30"):kt(m,mn("#c8b48a"),.45),P=m.map(N=>N*.8),U=kt(m,mn("#d8c8a0"),.28),V=mn(e.water.deep).map(N=>N*.7),z=d.map(N=>N*.66),X=new Float32Array(8);for(let N=0;N<h;N++){let H=(N+.5)/c-.5,J=Math.floor(H),de=H-J,fe=Math.max(0,J),q=Math.min(o-1,J+1),ae=(N+.5)/c*l;for(let ve=0;ve<u;ve++){let Pe=(ve+.5)/c-.5,Me=Math.floor(Pe),Be=Pe-Me,ut=Math.max(0,Me),C=Math.min(a-1,Me+1),k=(ve+.5)/c*l,Q=fe*a+ut,Y=fe*a+C,K=q*a+ut,oe=q*a+C,me=g[Q],ne=g[Y],ge=g[K],pe=g[oe],ue=me,ie=1,Se=me===3?1:0,O=En(k*.045,ae*.045),ze=En(k*.13+31,ae*.13+9);if(me!==ne||me!==ge||me!==pe){X.fill(0),X[me]+=(1-Be)*(1-de),X[ne]+=Be*(1-de),X[ge]+=(1-Be)*de,X[pe]+=Be*de,Se=X[3];let De=-9,Ge=-9;for(let D=0;D<8;D++){if(!X[D])continue;let R=X[D]+(D===3?0:(En(k*.07+D*37,ae*.07)-.5)*.3);R>De?(Ge=De,De=R,ue=D):R>Ge&&(Ge=R)}ie=De-Ge}let ye;if(ue===0){let De=En(k*.011+5,ae*.011);ye=kt(S,v,Ut(.35,.8,O)),ye=kt(ye,E,Ut(.52,.85,De)*.6),ye=kt(ye,A,Ut(.62,.9,ze)*.7);let Ge=.95+.1*ze;ye=[ye[0]*Ge,ye[1]*Ge,ye[2]*Ge]}else ue===1?(ye=kt(m,P,Ut(.4,.85,O)*.7),ye=kt(ye,U,Ut(.55,.9,ze)*.7),ie<.3&&(ye=kt(ye,P,(1-ie/.3)*.45))):ue===3?ye=Se<.62?kt(L,V,Ut(.5,.62,Se)):V:ue===2?ye=kt(z,S,Ut(.6,.85,O)*.35):ye=y(k,ae);if(ue!==3&&Se>.1){let De=Ut(.14,.46,Se+(ze-.5)*.12);ye=kt(ye,Se>.34?L:F,De*.85)}let Xe=s[Q]*(1-Be)*(1-de)+s[Y]*Be*(1-de)+s[K]*(1-Be)*de+s[oe]*Be*de,xe=1-.36*Ut(.04,.45,Xe),ht=(N*u+ve)*4;b[ht]=ye[0]*xe*255,b[ht+1]=ye[1]*xe*255,b[ht+2]=ye[2]*xe*255,b[ht+3]=ue===0?255:196}}return p.putImageData(_,0,0),f}var gx=640,br={hill:.2,hollow:.2,water:.2,share:.2,scale:420};function xx(n,e,t,i){let{map:s,ground:r,MW:a,MH:o,T:l}=n,c=n.bld,u=t.k3,h=t.L.h,f=Math.ceil(a*(i?1.5:3)),p=Math.ceil(o*(i?1.5:3)),_=a*l/f,b=o*l/p,g=-br.water*h*u,x=br.hill*h*u,y=br.hollow*h*u,w=g-4*u,M=a*o,S=new Uint8Array(M),m=new Uint8Array(M),d=new Uint8Array(M);for(let N=0;N<M;N++){if(s[N])continue;let H=r?r[N]:0;S[N]=H===3||H===4?1:0,m[N]=H===4?1:0,d[N]=H===2||c&&c[N]?1:0}let v=(N,H,J)=>{let de=H/l-.5,fe=J/l-.5,q=Math.floor(de),ae=Math.floor(fe),ve=de-q,Pe=fe-ae,Me=(Be,ut)=>Be<0||ut<0||Be>=a||ut>=o?0:N[ut*a+Be];return(Me(q,ae)*(1-ve)+Me(q+1,ae)*ve)*(1-Pe)+(Me(q,ae+1)*(1-ve)+Me(q+1,ae+1)*ve)*Pe},A=(N,H,J)=>{let de=H/l|0,fe=J/l|0;return de>=0&&fe>=0&&de<a&&fe<o&&N[fe*a+de]===1},E=br.scale,T=(N,H)=>En(N/E+13.7,H/E+5.1)*.62+En(N/(E*.45)+3.3,H/(E*.45)+71.9)*.38,L=[];for(let N=0;N<4e3;N++){let H=Math.floor(Xt(N,77)*M);!s[H]&&!S[H]&&L.push(T((H%a+.5)*l,((H/a|0)+.5)*l))}L.sort((N,H)=>N-H);let F=L.length?L[Math.floor(L.length*br.share)]:.4,P=L.length?L[Math.floor(L.length*(1-br.share))]:.6,U=(N,H)=>{let J=t.mass(N,H),de=v(S,N,H),fe=v(d,N,H),q=T(N,H),ae=x*Ut(P-.012,P+.045,q)-y*Ut(F+.012,F-.045,q)+(En(N/95+8,H/95+2)-.5)*1.8*u;ae*=(1-Ut(.04,.3,J))*(1-Ut(0,.3,de))*(1-Ut(.1,.45,fe));let ve=0;if(de>.12&&(ve=de<.42?(g+.4)*Ut(.12,.42,de):de<.58?g+.4-.8*(de-.42)/.16:g-.4+(w-g+.4)*Ut(.58,.85,de),!A(S,N,H))){let Pe=v(m,N,H);Pe>.04&&(ve*=1-Ut(.04,.3,Pe))}return ae+ve},V=new Float32Array((f+1)*(p+1));for(let N=0;N<=p;N++)for(let H=0;H<=f;H++)V[N*(f+1)+H]=U(H*_,N*b);let z=(N,H)=>{let J=Math.max(0,Math.min(f-1e-6,N/_)),de=Math.max(0,Math.min(p-1e-6,H/b)),fe=Math.floor(J),q=Math.floor(de),ae=J-fe,ve=de-q,Pe=q*(f+1)+fe;return(V[Pe]*(1-ae)+V[Pe+1]*ae)*(1-ve)+(V[Pe+f+1]*(1-ae)+V[Pe+f+2]*ae)*ve},X=(N,H)=>A(S,N,H)&&!A(m,N,H);return{z,wet:X,stand:(N,H)=>A(m,N,H)?0:X(N,H)?g:z(N,H),water:g,H:V,nx:f,ny:p,sx:_,sy:b,lo:F,hi:P}}function _x(n,e,t,i){let{MW:s,MH:r,T:a}=n,{H:o,nx:l,ny:c,sx:u,sy:h}=e,f=new Float32Array((l+1)*(c+1)*3),p=new Float32Array(f.length),_=new Float32Array((l+1)*(c+1)*2),b=[];for(let w=0;w<=c;w++)for(let M=0;M<=l;M++){let S=w*(l+1)+M,m=o[S],d=(o[w*(l+1)+Math.min(l,M+1)]-o[w*(l+1)+Math.max(0,M-1)])/(2*u),v=(o[Math.min(c,w+1)*(l+1)+M]-o[Math.max(0,w-1)*(l+1)+M])/(2*h),A=3.2,E=Math.hypot(d*A,v*A,1);f.set([M*u,w*h,m],S*3),p.set([-d*A/E,-v*A/E,1/E],S*3),_.set([M/l,1-w/c],S*2)}let g=(w,M)=>t.mass(w*u,M*h)>.92;for(let w=0;w<c;w++)for(let M=0;M<l;M++){if(g(M,w)&&g(M+1,w)&&g(M,w+1)&&g(M+1,w+1))continue;let S=w*(l+1)+M,m=S+l+1,d=m+1,v=S+1;b.push(S,m,v,m,d,v)}let x=new yt;x.setAttribute("position",new Ye(f,3)),x.setAttribute("normal",new Ye(p,3)),x.setAttribute("uv",new Ye(_,2)),x.setIndex(new es(b,1)),x.computeBoundingSphere();let y=new lt(x,i);return y.receiveShadow=!0,y.renderOrder=6,y}function yx(n,e,t,i,s){let{MW:r,MH:a,T:o}=n,{mass:l,height:c,L:u}=i,h=t?o/3:o/5,f=Math.round(r*o/h),p=Math.round(a*o/h),_=new Float32Array((f+1)*(p+1)),b=new Float32Array((f+1)*(p+1)),g=new Ke,x=0;for(let d=0;d<=p;d++)for(let v=0;v<=f;v++){let A=v*h,E=d*h,T=l(A,E),L=d*(f+1)+v;b[L]=T,_[L]=c(A,E,T)}let y=u.side.map(mn),w=e.canopy.map(mn),M=(u.top||u.side).map(mn),S=kt(mn(e.grass[0]),mn(e.shrub[0]),.5),m=gx/h|0;for(let d=0;d<p;d+=m)for(let v=0;v<f;v+=m){let A=[],E=[],T=[],L=[],F=new Map,P=(z,X)=>{let N=X*(f+1)+z,H=F.get(N);if(H!==void 0)return H;H=A.length/3,F.set(N,H);let J=z*h,de=X*h,fe=_[N],q=(_[Math.min(f,z+1)+X*(f+1)]-_[Math.max(0,z-1)+X*(f+1)])/(2*h),ae=(_[z+Math.min(p,X+1)*(f+1)]-_[z+Math.max(0,X-1)*(f+1)])/(2*h),ve=Math.hypot(q,ae,1);A.push(J,de,fe),E.push(-q/ve,-ae/ve,1/ve);let Pe=Math.max(0,Math.min(1,fe/i.k3/(u.h+u.up*.5))),Me=1-1/ve,Be=En(J*.05+9,de*.05),ut=En(J*.17,de*.17+60),C=Sd(J,de,u.lump),k,Q=.5+.5*Math.sin(fe/i.k3*.75+Be*5),Y=kt(y[0],y[1],Math.min(1,Pe*.75+Q*.3));if(u.leaf){let ge=kt(w[Xt(Math.floor(J/u.lump),Math.floor(de/u.lump))*3|0],w[0],.45);k=kt(Y,ge.map(pe=>pe*(.66+.42*C+.16*(ut-.5))),Ut(.34,.62,Pe+(ut-.5)*.3))}else{let ge=kt(M[0],M[1],Ut(.3,.7,Be)).map(pe=>pe*(.76+.3*C+.2*(ut-.5)));k=kt(Y,ge,Ut(.5,.85,Pe-Me*.25+.12)),u.moss&&(k=kt(k,S,u.moss*Ut(.45,.8,ut*.5+Be*.5+.1-Me*.3)*(Pe>.3?1:.4)))}let K=(ge,pe)=>_[Math.max(0,Math.min(p,X+pe))*(f+1)+Math.max(0,Math.min(f,z+ge))],oe=(K(-2,0)+K(2,0)+K(0,-2)+K(0,2)+K(-2,-2)+K(2,2)+K(-2,2)+K(2,-2))/8,me=Math.max(-1,Math.min(1,(oe-fe)/(5*i.k3))),ne=(.7+.3*Ut(0,.35,Pe))*(me>0?1-.32*me:1-.08*me);return T.push(k[0]*ne,k[1]*ne,k[2]*ne),H};for(let z=d;z<Math.min(p,d+m);z++)for(let X=v;X<Math.min(f,v+m);X++){let N=z*(f+1)+X;if(b[N]<.3&&b[N+1]<.3&&b[N+f+1]<.3&&b[N+f+2]<.3)continue;let H=P(X,z),J=P(X+1,z),de=P(X+1,z+1),fe=P(X,z+1);L.push(H,de,J,H,fe,de),x++}if(!L.length)continue;let U=new yt;U.setAttribute("position",new Ye(A,3)),U.setAttribute("normal",new Ye(E,3)),U.setAttribute("color",new Ye(T,3)),U.setIndex(new es(L,1)),U.computeBoundingSphere(),U.boundingSphere.radius+=60;let V=new lt(U,s);V.castShadow=!0,V.receiveShadow=!0,g.add(V)}return g.userData.quads=x,g.userData.dispose=()=>g.children.forEach(d=>d.geometry.dispose()),g}function vx(n){let{map:e,ground:t,isle:i,MW:s,MH:r,T:a}=n;if(!i)return null;let o=document.createElement("canvas");o.width=s,o.height=r;let l=o.getContext("2d"),c=l.createImageData(s,r);for(let _=0;_<s*r;_++){let b=!i[_]&&t[_]!==2&&t[_]!==4&&t[_]!==3;c.data[_*4]=78,c.data[_*4+1]=142,c.data[_*4+2]=172,c.data[_*4+3]=b||e[_]?255:0}l.putImageData(c,0,0);let u=new Gn(o);u.magFilter=u.minFilter=Ht,u.generateMipmaps=!1,u.colorSpace=sn;let h=new It({map:u,transparent:!0,opacity:0,depthWrite:!1}),f=new Hn(s*a,r*a).scale(1,-1,1),p=new lt(f,h);return p.position.set(s*a/2,r*a/2,1.4),p.visible=!1,p.receiveShadow=!0,p.userData.set=_=>{p.visible=_>.02,h.opacity=.62*_,p.position.z=.8+1.2*_},p.userData.dispose=()=>{u.dispose(),h.dispose(),f.dispose()},p}function Mx(n,e,t,i){let{map:s,MW:r,MH:a,T:o}=n,l=n.ground||[],c=[],u=(m,d)=>m>=0&&d>=0&&m<r&&d<a&&!s[d*r+m],h=(m,d)=>u(m,d)?l[d*r+m]||0:-1,f=n.avoid||[],p=(m,d)=>f.every(v=>Math.hypot(v.x-m,v.y-d)>v.r*.8),_=i.field,b=_?_.water:0,g=_?_.z:()=>0,x=(m,d)=>{let v=i.height(m,d);return v>1?v-1.5:g(m,d)},y=(m,d,v,A,E)=>c.push(Object.assign({t:m,x:d,y:v,v:A,z:m==="lily"?b+.3:m==="reed"?Math.max(g(d,v),b-2.5):x(d,v)},E)),w=e.trees||[[e.tree,1]],M=w.reduce((m,d)=>m+d[1],0),S=(m,d)=>{let v=(En(m/260+31,d/260+7)*.7+Xt(m|0,d|0)*.3)*M*.999;for(let[A,E]of w)if((v-=E)<0)return A;return w[0][0]};for(let m of n.props)m.t!=="lamp"&&y(m.t,m.x,m.y,m.v,m.t==="tree"?{k:S(m.x,m.y)}:void 0);for(let m of Ch(e,n,f))y(m.t,m.x,m.y,m.v);for(let m of Md(n))m.t==="shore"&&(m.z=Math.max(b-.4,g(m.x,m.y))),c.push(m);for(let m=0;m<a;m++)for(let d=0;d<r;d++){let v=Xt(d*7,m*13),A=Xt(m*5+3,d*11),E=d*o,T=m*o,L=A*3|0;if(s[m*r+d]){if(i.L.leaf&&v<(t?.12:.86)&&y("bush",E+o*(.3+.4*A),T+o*(.3+.4*Xt(d,m+9)),L,{sc:.8+.45*A}),!i.L.leaf&&v<(t?.1:.5)&&y("crag",E+o*(.3+.4*A),T+o*(.3+.4*Xt(d,m+9)),L,{sc:.7+.6*Xt(d+5,m)}),t&&v>.5||!(u(d+1,m)||u(d-1,m)||u(d,m+1)||u(d,m-1)))continue;let P=v;for(let[U,V]of i.L.dot){if(P<V){y(U,E+o*(.3+.4*A),T+o*(.3+.4*Xt(d,m)),L,{sc:.7+.4*A});break}P-=V}continue}let F=l[m*r+d]||0;if(F===0){if(t)continue;let P=1+(v*3|0);for(let U=0;U<P;U++){let V=Xt(d*31+U,m*17-U),z=Xt(m*29+U,d*19+U);En((E+V*o)*.011+5,(T+z*o)*.011)<.34&&U||y("grass",E+V*o,T+z*o,(V*97|0)%3,{sc:.5+.45*z})}A>.965&&y("flower",E+o*.5,T+o*.4,L,{sc:.8}),v<.008&&p(E,T)&&y("log",E+o/2,T+o/2,L)}else if(F===1){if(t)continue;v<.3&&y("rock",E+o*(.15+.7*A),T+o*(.15+.7*Xt(d+3,m)),L,{sc:.14+.16*A});for(let[P,U]of[[1,0],[-1,0],[0,1],[0,-1]])h(d+P,m+U)===0&&Xt(d*3+P,m*3+U)<.7&&y("grass",E+o*(.5+P*.47+(U?Xt(d,m+P)-.5:0)),T+o*(.5+U*.47+(P?Xt(m,d+U)-.5:0)),L,{sc:.55+.3*A})}else F===2&&y("cobble",E+o/2,T+o/2,L,{sc:o/40,rot:(v*4|0)*Math.PI/2})}return Sx(c,e)}var bd={oak:22,pine:18,willow:24,dead:17,shroom:24,cypress:12,maple:22,root:22,thorn:16,spire:15,birch:14,bloom:20,poplar:11,sapling:10,fir:14,twist:20,mangrove:21,stalk:13,crystal:15,ashen:15},bx={shrub:11,bush:12,thicket:15,crag:12,rock:7,thornbush:10,stone:8,stump:8,mound:12,flowerbed:9,fernbed:12,leafpile:10,column:9,rubble:9,ivy:8,glowshroom:6,crystal:7,burrow:10,voidpool:13,lava:13,spike:7,bones:7,web:9,gear:7,mush:5,fern:6,flower:5,grass:4,ruin:12},wd=new Set(["deck","rail","shore","cobble","log","reed","lily"]),wx=new Set(["grass","fern","flower","mush"]),wa={tree:.8,bush:.85,small:.9,under:.6};function Sx(n,e){let i=new Map,s=[],r=c=>c.t==="tree"?(bd[c.k]||bd[e.tree]||20)*(c.sc||1):(bx[c.t]||7)*(c.sc&&c.t!=="grass"?Math.max(.6,c.sc):1),a=c=>c.t==="tree"?0:wx.has(c.t)?2:1,o=n.filter(c=>!wd.has(c.t)).map(c=>({p:c,r:r(c),k:a(c)})).sort((c,u)=>c.k-u.k||u.r-c.r),l=(c,u,h)=>{let f=Math.floor((c-90)/48),p=Math.floor((c+90)/48),_=Math.floor((u-90)/48),b=Math.floor((u+90)/48);for(let g=f;g<=p;g++)for(let x=_;x<=b;x++){let y=i.get(g+","+x);if(y){for(let w of y)if(h(w))return!0}}return!1};for(let c of o){let{p:u,r:h,k:f}=c,p=u.x,_=u.y;if(l(p,_,y=>{let w=Math.hypot(y.p.x-p,y.p.y-_);return f===0?y.k===0&&w<(h+y.r)*wa.tree:f===1?w<(y.k===0?y.r*wa.under+h*.5:(h+y.r)*wa.bush):w<(y.k===0?y.r*wa.under:y.k===1?(h+y.r)*wa.small:(h+y.r)*.5)}))continue;c.x=p;let g=Math.floor(p/48)+","+Math.floor(_/48),x=i.get(g);x||i.set(g,x=[]),x.push(c),s.push(u)}for(let c of n)wd.has(c.t)&&s.push(c);return s}function Ad(n,e,t=!1,i=!1){n.bld&&n.bld.some(m=>m)&&(n=Object.assign({},n,{map:n.map.map((m,d)=>m&&!n.bld[d]?1:0)}));let{MW:s,MH:r,T:a}=n,o=new Ke,l=dx(n,e,i?.66:1);Rh(t),l.field=xx(n,e,l,t),Object.assign(jt,{z:l.field.z,stand:l.field.stand,water:l.field.water,wet:l.field.wet});let c=new Gn(mx(n,e,t,l));c.magFilter=Ht,c.minFilter=ii,c.anisotropy=4,c.colorSpace=sn;let u=Us(new It({map:c}),{ground:!0}),h=_x(n,l.field,l,u),f=h.geometry;o.add(h);let p=new Wt({color:new Oe((Nl[e.tree]||Nl.oak).side[0]).multiplyScalar(.34)}),_=new Hn(s*a*3,r*a*3).scale(1,-1,1);new lt(_,p).position.set(s*a/2,r*a/2,l.field.water*2-8);let g=Us(new It({vertexColors:!0}),{fade:!0,grain:!0}),x=yx(n,e,t,l,g);o.add(x);let y=Us(new It({vertexColors:!0}),{sway:!0,fade:!0}),w=Us(new Wt({vertexColors:!0}),{sway:!0,fade:!0,lit:!1}),M=vd(Object.assign({},e,{crag:l.L.top||l.L.side}),Mx(n,e,t,l),{solid:y,glow:w},{small:new Set(["grass","flower","lily","cobble","deck"])});o.add(M),Rh(!1);let S=vx(n);return S&&o.add(S),o.userData.tide=m=>{S&&S.userData.set(m)},o.userData.pixel=!!i,o.userData.light=!!t,o.userData.blocks=M.userData.count+x.userData.quads,o.userData.glows=M.userData.glows,o.userData.info=M.userData.info,o.userData.update=M.userData.update,o.userData.ground=l.field,o.userData.dispose=()=>{jt.z===l.field.z&&Object.assign(jt,{z:()=>0,stand:()=>0,water:0,wet:()=>!1}),x.userData.dispose(),M.userData.dispose(),S&&S.userData.dispose();for(let m of[f,u,c,_,p,g,y,w])m.dispose()},o}var Ax="varying vec2 vW;void main(){vW=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",Ex=`uniform vec3 deep,shallow,foam,hi;uniform float t,light,glow,px,wind,rain,snow;uniform vec2 size;uniform sampler2D field;uniform vec4 wade[8];varying vec2 vW;
${wh}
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
  // anyone wading: a collar of foam round the body and rings spreading from it, bigger while it moves and just after it lands
  for(int k=0;k<8;k++){vec4 q=wade[k];if(q.z<=0.)continue;float dd=length(vW-q.xy);if(dd>60.)continue;
    c=mix(c,foam,smoothstep(2.2,0.,abs(dd-8.5-sin(t*5.+q.x)*.8))*.55*min(1.,q.z));
    for(int j=0;j<2;j++){float ph=fract(t*(.9+.4*q.z)+float(j)*.5+q.x*.013),r=9.+ph*(22.+18.*q.w);c=mix(c,foam,smoothstep(1.8,0.,abs(dd-r))*(1.-ph)*.5*min(1.,q.z+q.w));}}
  // ice creeping in from the shore in snow
  c=mix(c,vec3(.8,.89,.95),snow*(1.-glow)*(1.-smoothstep(.05,.2+.1*n,e))*.7);
  gl_FragColor=vec4(c*mix(light,1.,glow),.34);
}`;function Tx(n){let{map:e,ground:t,MW:i,MH:s}=n,r=new Uint8Array(i*s);for(let a=0;a<r.length;a++)r[a]=!e[a]&&t&&(t[a]===3||t[a]===4)?255:0;return r}function Ed(n,e,t){let{map:i,ground:s,MW:r,MH:a,T:o}=n;if(!s)return null;let l=Tx(n),c=[],u=.8,h=(y,w)=>y>=0&&w>=0&&y<r&&w<a&&l[w*r+y]>0;for(let y=0;y<a;y++)for(let w=0;w<r;w++){let M=!1;for(let A=-1;A<=1&&!M;A++)for(let E=-1;E<=1;E++)if(h(w+E,y+A)){M=!0;break}if(!M)continue;let S=w*o,m=S+o,d=y*o,v=d+o;c.push(S,d,u,m,v,u,m,d,u,S,d,u,S,v,u,m,v,u)}if(!c.length)return null;let f=new yt;f.setAttribute("position",new Ye(c,3));let p=new di(l,r,a,Ps,Zt);p.minFilter=p.magFilter=Ht,p.wrapS=p.wrapT=On,p.unpackAlignment=1,p.needsUpdate=!0;let _=y=>new W(...new Oe(y).toArray()),b=e.tree==="spire",g=new Bt({vertexShader:Ax,fragmentShader:Ex,uniforms:{deep:new At(_(e.water.deep)),shallow:new At(_(e.water.shallow)),foam:new At(_(e.water.foam)),hi:new At(_(e.water.hi)),t:new At(0),light:new At(1),glow:new At(b?1:0),wade:Nt.wade,px:new At(t||0),size:new At(new Je(r*o,a*o)),field:new At(p),wind:Nt.wind,rain:Nt.rain,snow:Nt.snow}}),x=new lt(f,g);return x.frustumCulled=!1,x.receiveShadow=!1,x.renderOrder=6,x.userData.update=(y,w,M)=>{x.position.z=jt.water<0?jt.water-.8:0,g.uniforms.t.value=y,g.uniforms.light.value=w,g.uniforms.px.value=M?0:t||0},x.userData.dispose=()=>{f.dispose(),g.dispose(),p.dispose()},x}var Rx=`attribute vec3 color;attribute float size,alpha;varying vec3 vC;varying float vA,vS;
void main(){vC=color;vA=alpha;vS=size;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=size;}`,Cx=`varying vec3 vC;varying float vA,vS;
void main(){vec2 d=gl_PointCoord-.5;if(vA<.01||(vS>5.&&dot(d,d)>.25))discard;gl_FragColor=vec4(vC,vA);}`,Rd={butterflies:{n:26,cols:["#f0e070","#f08ab0","#e8e4d0","#6aa8c8"],size:[2,3],glow:!1,z:[8,40],move:"flutter"},pollen:{n:120,cols:["#fff6c0","#f0e070"],size:[1,2],glow:!0,z:[4,70],move:"drift",alpha:.55},fireflies:{n:70,cols:["#f0e070","#a8d060"],size:[2,3],glow:!0,z:[4,32],move:"blink",night:!0},dust:{n:90,cols:["#a89a7c","#c8c4b0"],size:[1,2],glow:!1,z:[2,50],move:"drift",alpha:.5},spores:{n:130,cols:["#90e040","#a8d060","#c080ff"],size:[1,3],glow:!0,z:[0,80],move:"rise",alpha:.7},leaves:{n:46,cols:["#2f7a3f","#4f8a3f","#5a9a48"],size:[2,3],glow:!1,z:[0,90],move:"fall"},autumn:{n:80,cols:["#c88a30","#a8682a","#e8463f","#f0a040"],size:[2,3],glow:!1,z:[0,90],move:"fall"},mist:{n:34,cols:["#a8dce4","#e8e4d0"],size:[14,22],glow:!1,z:[0,10],move:"drift",alpha:.13},ash:{n:150,cols:["#6a6574","#8a8678","#c080ff"],size:[1,2],glow:!1,z:[0,90],move:"fall",alpha:.75},embers:{n:150,cols:["#e8463f","#ff6a5f","#f0a040"],size:[1,3],glow:!0,z:[0,90],move:"rise"}},Ih=900,Gi=(n,e)=>n+Math.random()*(e-n);function Td(n,e){let t=new yt;t.setAttribute("position",new Ye(new Float32Array(n*3),3)),t.setAttribute("color",new Ye(new Float32Array(n*3),3)),t.setAttribute("size",new Ye(new Float32Array(n),1)),t.setAttribute("alpha",new Ye(new Float32Array(n),1));let i=new Bt({vertexShader:Rx,fragmentShader:Cx,transparent:!0,depthWrite:!1,blending:Wn,blendEquation:ln,blendSrc:Pn,blendDst:e?An:ni,blendSrcAlpha:Xn,blendDstAlpha:An}),s=new bs(t,i);return s.frustumCulled=!1,s.renderOrder=3,s}function Cd(n){let e=Td(Ih+260,!1),t=Td(Ih+260,!0);n.add(e,t);let i=new Oe,s=null,r=[],a=[],o=(l,c,u,h,f,p,_,b)=>{let g=l.geometry.attributes;g.position.array.set([u,h,f],c*3),i.set(p),g.color.array.set([i.r,i.g,i.b],c*3),g.size.array[c]=_,g.alpha.array[c]=b};return{setWeather(l){s=Rd[l]||null,r=[]},burst(l,c,u,h,{n:f=14,power:p=1,dir:_,up:b=60,life:g=.45,size:x=2,glow:y=!0,grav:w=220}={}){for(let M=0;M<f*p&&a.length<Ih;M++){let S=_===void 0?Gi(0,Math.PI*2):_+Gi(-.9,.9),m=Gi(40,150)*p;a.push({x:l,y:c,z:u,fl:Math.min(u,jt.wet(l,c)?jt.water:jt.stand(l,c)),vx:Math.cos(S)*m,vy:Math.sin(S)*m*.7,vz:Gi(b*.4,b)*p,t:g*Gi(.6,1.2),m:g,c:Array.isArray(h)?h[M%h.length]:h,s:Math.round(Gi(x*.6,x+.5)),g:y,grav:w})}},update(l,c){let u=c.vw,h=c.vh,f=c.cx,p=c.cy,_=c.time,b=c.night||0,g=c.reduced,x=0,y=0;if(s){let w=s,M=Math.min(260,Math.round(w.n*(g?.35:1)*Math.min(1.6,u*h/(820*470))));for(;r.length<M;)r.push({ox:Math.random(),oy:Math.random(),z:Gi(w.z[0],w.z[1]),ph:Math.random()*6.28,s:Math.round(Gi(w.size[0],w.size[1])),c:w.cols[Math.random()*w.cols.length|0],sp:Gi(.6,1.4)});for(let S=0;S<M;S++){let m=r[S],d=g?.25:1,v=0,A=0,E=0,T=w.alpha||1;w.move==="flutter"?(v=Math.sin(_*.7*m.sp+m.ph)*60,A=Math.cos(_*.5*m.sp+m.ph)*40,E=Math.sin(_*6+m.ph)*4):w.move==="drift"?(m.ox+=l*.006*m.sp*d,A=Math.sin(_*.3+m.ph)*12,E=Math.sin(_*.8+m.ph)*3):w.move==="blink"?(v=Math.sin(_*.4+m.ph)*30,A=Math.cos(_*.33+m.ph)*24,T=Math.max(0,Math.sin(_*2*m.sp+m.ph))*(w.night?.25+b:1)):w.move==="rise"?(m.z+=l*14*m.sp*d,m.z>w.z[1]&&(m.z=w.z[0],m.ox=Math.random(),m.oy=Math.random()),v=Math.sin(_+m.ph)*6,T*=Math.min(1,(w.z[1]-m.z)/20)):w.move==="fall"&&(m.z-=l*22*m.sp*d,m.ox+=l*.01*d,m.z<w.z[0]&&(m.z=w.z[1],m.ox=Math.random(),m.oy=Math.random()),v=Math.sin(_*1.5+m.ph)*10);let L=f-u/2+((m.ox*u+v)%u+u)%u,F=p-h/2+((m.oy*(h+120)+A)%(h+120)+h+120)%(h+120);w.glow?o(t,y++,L,F,m.z+E,m.c,m.s,T):o(e,x++,L,F,m.z+E,m.c,m.s,T)}}a=a.filter(w=>(w.t-=l)>0);for(let w of a){w.x+=w.vx*l,w.y+=w.vy*l,w.z+=w.vz*l,w.vz-=w.grav*l,w.z<(w.fl||0)&&(w.z=w.fl||0,w.vz*=-.3,w.vx*=.6,w.vy*=.6);let M=Math.min(1,w.t/w.m*1.5);w.g?o(t,y++,w.x,w.y,w.z,w.c,w.s,M):o(e,x++,w.x,w.y,w.z,w.c,w.s,M)}for(let[w,M]of[[e,x],[t,y]]){let S=w.geometry;S.setDrawRange(0,M);for(let m of["position","color","size","alpha"])S.attributes[m].needsUpdate=!0}},counts:()=>({weather:r.length,bursts:a.length}),dispose(){for(let l of[e,t])l.geometry.dispose(),l.material.dispose()}}}var Id={transparent:!0,depthWrite:!1,blending:Wn,blendEquation:ln,blendSrc:Pn,blendDst:An,blendSrcAlpha:Xn,blendDstAlpha:An},Ix="attribute vec3 color;attribute float size;varying vec3 vC;void main(){vC=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=size;}",Lx="varying vec3 vC;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float a=r<.3?.9:r<.6?.45:.18;gl_FragColor=vec4(mix(vec3(1.),vC,smoothstep(.0,.35,r)),a);}",Px="attribute vec2 st;varying vec2 vSt;void main(){vSt=st;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",Dx=`uniform vec3 col;uniform float t,power;varying vec2 vSt;
void main(){float w=abs(vSt.y),flick=.85+.15*sin(vSt.x*40.-t*50.);
  float core=step(w,.18),mid=step(w,.5),edge=step(w,1.);
  vec3 c=mix(col,vec3(1.),core);float a=(core*.9+mid*.35+edge*.15)*flick*power*smoothstep(0.,.04,vSt.x)*(1.-smoothstep(.92,1.,vSt.x));
  if(a<.02)discard;gl_FragColor=vec4(c,a);}`,Ul=160,Nx=6;function Ld(n,e){let t=new yt;t.setAttribute("position",new Ye(new Float32Array(Ul*3),3)),t.setAttribute("color",new Ye(new Float32Array(Ul*3),3)),t.setAttribute("size",new Ye(new Float32Array(Ul),1));let i=new bs(t,new Bt(Object.assign({vertexShader:Ix,fragmentShader:Lx},Id)));i.frustumCulled=!1,i.renderOrder=4,n.add(i);let s=[];for(let l=0;l<Nx;l++){let c=new yt;c.setAttribute("position",new Ye(new Float32Array(18),3)),c.setAttribute("st",new Ye([0,-1,1,1,1,-1,0,-1,0,1,1,1],2));let u=new lt(c,new Bt(Object.assign({vertexShader:Px,fragmentShader:Dx,side:2,uniforms:{col:new At(new W(1,1,1)),t:new At(0),power:new At(1)}},Id)));u.frustumCulled=!1,u.renderOrder=5,u.visible=!1,n.add(u),s.push(u)}let r=new Oe,a=[],o=l=>typeof l=="string"&&l[0]!=="#"&&l.indexOf(",")>0&&!l.startsWith("rgb")?"rgb("+l+")":l;return{update(l,c){let u=c.time||0,h=t.attributes,f=0;for(let b of c.shots||[]){if(f>=Ul)break;r.set(o(b.col||"255,200,120")),h.position.array.set([b.x,b.y,b.z||18],f*3),h.color.array.set([r.r,r.g,r.b],f*3),h.size.array[f]=b.big?26:13,f++}t.setDrawRange(0,f),h.position.needsUpdate=h.color.needsUpdate=h.size.needsUpdate=!0;let p=c.beams||[];s.forEach((b,g)=>{let x=p[g];if(b.visible=!!x,!x)return;let y=x.z||24,w=Math.cos(x.a),M=Math.sin(x.a),S=x.full?16:11,m=-M*S,d=w*S,v=x.x+w*x.len,A=x.y+M*x.len;b.geometry.attributes.position.array.set([x.x+m,x.y+d,y,v-m,A-d,y,v+m,A+d,y,x.x+m,x.y+d,y,x.x-m,x.y-d,y,v-m,A-d,y]),b.geometry.attributes.st.array.set([0,1,1,-1,1,1,0,1,0,-1,1,-1]),b.geometry.attributes.st.needsUpdate=!0,b.geometry.attributes.position.needsUpdate=!0;let T=b.material.uniforms;r.set(o(x.col||"170,255,210")),T.col.value.set(r.r,r.g,r.b),T.t.value=u,T.power.value=x.full?1:.8,Math.random()<.5&&e&&e.burst(v,A,y,[o(x.col||"170,255,210"),"#fff6c0"],{n:2,power:.6,up:40,life:.3,size:2})});for(let b of c.hits||[]){let g=o(b.col||"255,220,150"),x=b.power||1;e&&e.burst(b.x,b.y,b.z||22,[g,"#fff6c0"],{n:b.k==="bossdie"?60:b.k==="gib"?20:10,power:Math.min(2,x),up:b.k==="bossdie"?160:70,life:b.k==="bossdie"?1:.4,size:b.k==="bossdie"?3:2}),a.push({x:b.x,y:b.y,z:30,col:g,r:b.k==="bossdie"?320:120,i:b.k==="bossdie"?2:.7,t:b.k==="bossdie"?.6:.14,m:b.k==="bossdie"?.6:.14})}a=a.filter(b=>(b.t-=l)>0);let _=a.map(b=>({x:b.x,y:b.y,z:b.z,col:b.col,r:b.r,i:b.i*b.t/b.m}));for(let b of p)_.push({x:b.x+Math.cos(b.a)*b.len*.5,y:b.y+Math.sin(b.a)*b.len*.5,z:30,col:o(b.col||"170,255,210"),r:Math.max(140,b.len*.6),i:b.full?1.4:.9});return _},dispose(){t.dispose(),i.material.dispose(),s.forEach(l=>{l.geometry.dispose(),l.material.dispose()})}}}var Ux=["n","grade","sat","lift","ink","sun","sky","gnd","tree","trees","canopy","trunk","shrub","grass","flower","extras","water","weather","glow"],wr=[{n:"Sunrise Hollow",grade:[1.025,1,.96],sat:1.05,lift:[0,0,0],ink:"#1a1626",sun:"#fff6c0",sky:"#f8f4e4",gnd:"#c8c4b0",tree:"oak",trees:[["oak",4],["birch",2],["bloom",2],["poplar",2],["maple",2],["sapling",1]],canopy:["#1f3e2a","#2a5f38","#2f7a3f"],trunk:"#4a3524",shrub:["#3e6a48","#2f6a60","#20504c"],grass:["#a8d060","#90e040","#e8c95c"],flower:["#f0e070","#f08ab0","#e8e4d0"],extras:[["stone",14],["flowerbed",30]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#e8e4d0",hi:"#a8dce4"},weather:"butterflies",glow:"#fff6c0"},{n:"Noonshade Thicket",grade:[1,1.015,.97],sat:1.03,lift:[0,0,0],ink:"#1a1626",sun:"#f8f4e4",sky:"#f8f4e4",gnd:"#9c8e70",tree:"pine",trees:[["pine",4],["fir",3],["oak",2],["birch",2],["twist",1],["sapling",1]],canopy:["#1f3e2a","#20504c","#2a5f38"],trunk:"#5c4c3c",shrub:["#3e6a48","#2f6a60","#7a7038"],grass:["#a8d060","#e8c95c","#90e040"],flower:["#f0e070","#f0a040","#f8f4e4"],extras:[["stump",20],["fernbed",30]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#f8f4e4",hi:"#a8dce4"},weather:"pollen",glow:"#fff6c0"},{n:"Duskwater Fen",grade:[1.04,.965,.93],sat:.95,lift:[.02,0,0],ink:"#2a2438",sun:"#e8c95c",sky:"#70c0a8",gnd:"#3e6a48",tree:"willow",trees:[["willow",4],["mangrove",3],["cypress",2],["dead",1],["poplar",2]],canopy:["#5a9a48","#4f8a3f","#7a7038"],trunk:"#4a3524",shrub:["#20504c","#1f3e2a","#2c4470"],grass:["#a8d060","#70c0a8","#e8c95c"],flower:["#9a7ad8","#70c0a8","#f0e070"],extras:[["reed",90],["lily",60],["stump",10]],water:{deep:"#20504c",shallow:"#2f6a60",foam:"#70c0a8",hi:"#a8dce4"},weather:"fireflies",glow:"#f0e070"},{n:"Webbed Barrow",grade:[.95,.975,1.04],sat:.72,lift:[0,0,.02],ink:"#0d0b14",sun:"#a8dce4",sky:"#8a8678",gnd:"#4e4a5a",tree:"dead",trees:[["dead",4],["twist",3],["thorn",2],["root",1],["birch",1]],canopy:["#5c4c3c","#4a3524","#6a6574"],trunk:"#4a3524",shrub:["#6a6574","#5c4c3c","#4e4a5a"],grass:["#9c8e70","#a89a7c","#8a8678"],flower:["#9a7ad8","#e8e4d0","#a8dce4"],extras:[["stone",40],["mound",18],["web",22],["bones",16]],water:{deep:"#1c2a4a",shallow:"#2c4470",foam:"#c8c4b0",hi:"#6aa8c8"},weather:"dust",glow:"#a8dce4"},{n:"Sporefall Marsh",grade:[1,1.03,.93],sat:1,lift:[0,.01,0],ink:"#1a1626",sun:"#a8d060",sky:"#c8c4b0",gnd:"#7a7038",tree:"shroom",trees:[["shroom",4],["stalk",3],["willow",2],["mangrove",2],["dead",1]],canopy:["#9a7ad8","#c25a66","#f0a040"],trunk:"#e8e4d0",shrub:["#7a7038","#6a4c9a","#8a7650"],grass:["#90e040","#a8d060","#70e0c0"],flower:["#90e040","#c080ff","#f0a040"],extras:[["glowshroom",70],["reed",40]],water:{deep:"#5c4c3c",shallow:"#7a7038",foam:"#90e040",hi:"#a8d060"},weather:"spores",glow:"#90e040"},{n:"Ruined Vale",grade:[1.01,.995,.97],sat:.88,lift:[0,0,0],ink:"#1a1626",sun:"#fff6c0",sky:"#e8e4d0",gnd:"#8a8678",tree:"cypress",trees:[["cypress",4],["poplar",2],["oak",2],["pine",2],["twist",2],["bloom",1]],canopy:["#1f3e2a","#2a5f38","#20504c"],trunk:"#4a3524",shrub:["#3e6a48","#2f6a60","#7a7038"],grass:["#a8d060","#e8c95c","#c8c4b0"],flower:["#e8e4d0","#f08ab0","#f0e070"],extras:[["column",34],["rubble",40],["ivy",20]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#e8e4d0",hi:"#a8dce4"},weather:"leaves",glow:"#fff6c0"},{n:"Rustleaf Woods",grade:[1.05,.99,.92],sat:1.02,lift:[.01,0,0],ink:"#2a211a",sun:"#f2c9a0",sky:"#f0e070",gnd:"#a8682a",tree:"maple",trees:[["maple",4],["oak",2],["birch",2],["poplar",2],["bloom",1],["sapling",1]],canopy:["#a8302a","#c88a30","#f0a040"],trunk:"#e8e4d0",shrub:["#7a4a34","#a8682a","#5c4c3c"],grass:["#e8c95c","#a8d060","#9c8e70"],flower:["#e8463f","#f0a040","#f0e070"],extras:[["leafpile",50],["gear",16],["stump",14]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#f0e070",hi:"#a8dce4"},weather:"autumn",glow:"#f0a040"},{n:"Midnight Warrens",grade:[.92,.96,1.08],sat:.85,lift:[0,0,.03],ink:"#0d0b14",sun:"#6aa8c8",sky:"#2c4470",gnd:"#2a2438",tree:"root",trees:[["root",4],["crystal",3],["stalk",2],["dead",1],["twist",1]],canopy:["#2c4470","#3d7486","#20504c"],trunk:"#2a211a",shrub:["#1c2a4a","#20504c","#2c2448"],grass:["#3a8a7a","#70c0a8","#4a879a"],flower:["#70c0a8","#6aa8c8","#9a7ad8"],extras:[["crystal",46],["burrow",16],["stone",18]],water:{deep:"#1c2a4a",shallow:"#2c4470",foam:"#a8dce4",hi:"#6aa8c8"},weather:"mist",glow:"#70c0a8"},{n:"Blightmoor",grade:[1,.94,1.05],sat:.9,lift:[.01,0,.02],ink:"#0d0b14",sun:"#9a7ad8",sky:"#6a4c9a",gnd:"#3a2f5a",tree:"thorn",trees:[["thorn",4],["dead",2],["twist",2],["ashen",2],["root",1]],canopy:["#6a4c9a","#9a7ad8","#4c3a70"],trunk:"#2a2438",shrub:["#2c2448","#3a1418","#2a2438"],grass:["#8a8678","#9a7ad8","#6a6574"],flower:["#c080ff","#ff70a0","#70e0c0"],extras:[["voidpool",22],["thornbush",40],["bones",14]],water:{deep:"#2c2448",shallow:"#3a2f5a",foam:"#c080ff",hi:"#9a7ad8"},weather:"ash",glow:"#c080ff"},{n:"The Last Night",grade:[1.03,.92,.92],sat:.78,lift:[.03,0,0],ink:"#0d0b14",sun:"#ff6a5f",sky:"#3a1418",gnd:"#1a1626",tree:"spire",trees:[["spire",4],["ashen",3],["thorn",2],["dead",1],["crystal",1]],canopy:["#1a1626","#2a2438","#3b3350"],trunk:"#0d0b14",shrub:["#3a1418","#6e1219","#2a2438"],grass:["#6a6574","#8a8678","#a8302a"],flower:["#e8463f","#ff6a5f","#f0a040"],extras:[["lava",34],["spike",30],["bones",16]],water:{deep:"#3a1418",shallow:"#a8302a",foam:"#f0a040",hi:"#ff6a5f"},weather:"embers",glow:"#e8463f"}];function Lh(n,e,t){return e?wr[[0,1,2,3,6,8][t]??0]:wr[Math.max(0,Math.min(9,(n||1)-1))]}var Mt=Math.PI/2,Fx=new W(0,1,0),Pd=new W(0,0,1),Dd=new Rt,Sr=(n,e,t,i)=>n.setFromAxisAngle(Pd,e).multiply(Dd.setFromAxisAngle(Fx,-(Mt+t))).multiply(Dd.setFromAxisAngle(Pd,i)),Ox=["tw","ln","dz","fx","rx","lx","hy","sp"],ks=n=>[...n.R||[-.2,-1.2,0],...n.L||[.2,-1.2,0],...n.W||n.R||[0,0,0],...Ox.map(e=>n[e]||0)].map(e=>e||0),rt=(n,e,t,i,s={})=>({gait:n,wind:ks(e),hit:ks(t),end:ks(i),cast:ks(s.cast||{R:[-.45,1.05,0],L:[.45,1.05,0],ln:-.1,dz:1}),hold:s.hold?ks(s.hold):null,two:[e.two,t.two,i.two],twoCast:(s.cast||{}).two,twoHold:s.hold?s.hold.two:e.two,aim:!!(e.W||t.W),spin:s.spin||0,swap:!!s.swap,throws:!!s.throws}),Ph={R:[-.2,1.15,0],W:[0,Mt,0],L:[.55,1.05,0],ln:-.1,dz:1},Od={Necromancer:rt("glide",{R:[-.55,.6,0],W:[-.1,1.95,0],L:[.75,.2,0],ln:-.1},{R:[.1,.15,0],W:[.05,.6,0],L:[.15,.3,0],lx:3,ln:.18,fx:2},{R:[.05,-.05,0],W:[0,.95,0],L:[.35,.1,0],ln:.08},{cast:Ph}),"Blood Reaper":rt("prowl",{R:[-1.05,-.1,0],W:[-1.3,.1,-Mt],two:-9,tw:-.4,ln:.04,dz:-1.4,sp:.3},{R:[-.05,-.2,0],W:[.25,-.04,-Mt],two:-9,tw:.35,ln:.14,fx:4,dz:-1.4,sp:.35},{R:[.75,-.2,0],W:[1.6,.04,-Mt],two:-9,tw:.75,ln:.1,fx:3,dz:-1,sp:.3}),"Toxin Alchemist":rt("walk",{R:[-1.15,1.05,0],L:[.35,.25,0],tw:-.25,ln:-.12},{R:[.1,.35,0],L:[.8,-.7,0],tw:.3,ln:.2,fx:2},{R:[.35,-.75,0],L:[.9,-.9,0],tw:.35,ln:.2},{throws:1}),"Soul Stealer":rt("prowl",{R:[-.5,-.75,0],L:[.5,.15,0],tw:-.3,ln:-.08},{R:[0,.5,0],L:[.4,.35,0],rx:3,tw:.2,ln:.14,fx:2},{R:[0,.3,0],L:[.55,.1,0],rx:1,ln:.06}),"Shadow Monarch":rt("stride",{R:[-1.1,.75,0],W:[-1.35,1.1,.8],L:[.7,-.35,0],tw:-.3,ln:-.1,sp:.2},{R:[.1,.05,0],W:[.45,-.12,.8],L:[1,-.6,0],tw:.4,ln:.18,fx:5,sp:.35},{R:[.85,-.55,0],W:[1.45,-.35,.8],L:[1.1,-.8,0],tw:.6,ln:.14,fx:4,sp:.3}),Puppeteer:rt("walk",{R:[-.55,.95,0],L:[.55,.95,0],ln:-.14},{R:[-.1,-.15,0],L:[.1,-.15,0],rx:2,lx:2,ln:.22,fx:2},{R:[-.45,-.1,0],L:[.45,-.1,0],ln:.1}),"Void Empress":rt("glide",{R:[-1.25,.5,0],L:[1.25,.5,0],ln:-.14,dz:1},{R:[-.06,.2,0],L:[.06,.2,0],ln:.14,fx:1},{R:[-.45,.1,0],L:[.45,.1,0],ln:.04}),"Plague Doctor":rt("walk",{R:[-.35,-.5,0],L:[1.1,-.05,0],lx:-3,tw:.55,ln:-.04,sp:-.2},{R:[-.6,-.6,0],L:[-.12,-.02,0],lx:6,tw:-.35,ln:.22,fx:5,sp:-.35},{R:[-.5,-.7,0],L:[-.05,-.25,0],lx:3,tw:-.2,ln:.12,fx:3,sp:-.2},{cast:{R:[-.1,1.15,0],L:[.6,.5,0],ln:-.1}}),"Mad Scientist":rt("walk",{R:[-.3,-.3,0],W:[.14,.02,0],two:11,rx:3,tw:-.14,ln:.2,dz:-2,sp:.4},{R:[-.35,.12,0],W:[.1,.62,0],two:11,rx:-4,ln:-.28,fx:-4,sp:.5},{R:[-.2,-.35,0],W:[.06,.2,0],two:11,rx:-1,ln:-.06,fx:-2,sp:.35}),"Demon Knight":rt("stomp",{R:[-.75,.95,Mt],W:[-1.1,1.3,Mt],two:-4,tw:-.15,ln:-.14,dz:1,sp:.2},{R:[0,-.05,Mt],W:[0,-.18,Mt],two:-4,ln:.32,fx:5,dz:-2,sp:.4},{R:[0,-.4,Mt],W:[.05,-.36,Mt],two:-4,ln:.3,fx:5,dz:-2,sp:.4}),"Gravity Weaver":rt("hover",{R:[-.6,1.1,0],L:[.6,1.1,0],ln:-.12,dz:3},{R:[-.08,.1,0],L:[.08,.1,0],rx:2,lx:2,ln:.2,fx:2},{R:[-.4,-.05,0],L:[.4,-.05,0],ln:.08}),"Mecha Tyrant":rt("stomp",{R:[-.6,-.1,0],L:[.35,.1,0],rx:-7,tw:-.5,ln:-.02,sp:.25},{R:[.2,.02,0],L:[1,-.5,0],rx:9,tw:.45,ln:.22,fx:7,sp:.45},{R:[.15,-.15,0],L:[.8,-.5,0],rx:5,tw:.3,ln:.16,fx:5,sp:.35},{swap:1}),"Chrono Thief":rt("prowl",{R:[-.1,.35,0],L:[.9,-.5,0],ln:-.06,tw:-.15},{R:[.02,.15,0],L:[.1,.3,0],rx:3,lx:2,ln:.14,fx:3,tw:.1},{R:[0,0,0],L:[.5,-.1,0],rx:1,ln:.06}),"Swarm Queen":rt("fly",{R:[-.9,1,0],L:[.9,1,0],ln:-.16,dz:2},{R:[-.1,.02,0],L:[.1,.02,0],ln:.28,fx:3},{R:[-.5,-.2,0],L:[.5,-.2,0],ln:.12}),"Ice Archmage":rt("glide",{R:[-.6,.65,0],W:[-.15,1.95,0],L:[.7,.35,0],ln:-.12},{R:[.08,.2,0],W:[.05,.45,0],L:[.2,.3,0],lx:2,ln:.18,fx:2},{R:[.05,0,0],W:[0,.85,0],L:[.4,.1,0],ln:.08},{cast:Ph}),"Deep Siren":rt("swim",{R:[-1.1,-.85,0],W:[.45,.03,0],two:15,rx:-6,tw:-.45,ln:-.06},{R:[-.12,-.35,0],W:[-.25,-.02,0],two:9,rx:8,tw:.25,ln:.18,fx:7},{R:[-.2,-.5,0],W:[-.1,-.04,0],two:10,rx:4,tw:.1,ln:.12,fx:5}),"Ash Shaman":rt("walk",{R:[-.35,1.2,0],W:[-.15,2,0],two:-9,ln:-.14},{R:[0,.02,0],W:[0,.04,0],two:-9,ln:.26,fx:4,sp:.3},{R:[0,-.25,0],W:[0,-.12,0],two:-9,ln:.22,fx:4,sp:.3},{cast:Ph}),"Soul Forger":rt("stomp",{R:[-.8,.75,Mt],W:[-1.25,1.2,Mt],two:-11,tw:-.25,ln:-.1,dz:1,sp:.25},{R:[0,-.3,Mt],W:[0,-.48,Mt],two:-11,ln:.36,fx:5,dz:-3,sp:.45},{R:[0,-.3,Mt],W:[0,-.4,Mt],two:-11,ln:.32,fx:5,dz:-3,sp:.45}),"Mirror Jester":rt("skip",{R:[-1.5,.05,0],L:[1.1,.5,0],tw:-.6,ln:.1,dz:-3,sp:.35},{R:[-.35,.02,0],L:[1.3,.3,0],rx:3,ln:.12,fx:5},{R:[.5,-.1,0],L:[1.3,.4,0],tw:.3,ln:.06,fx:4},{spin:1}),"Cyber Priest":rt("glide",{R:[-.35,.75,0],L:[.6,.3,0],ln:-.1},{R:[.02,.1,0],L:[.35,.25,0],rx:4,ln:.18,fx:3},{R:[-.05,-.05,0],L:[.5,0,0],rx:1,ln:.08},{cast:{R:[-.95,.5,0],L:[.95,.5,0],ln:-.12,dz:1}})},zd={"Wolf Form":rt("prowl",{R:[-.9,1.1,0],L:[.5,-.2,0],tw:-.45,ln:-.08,sp:.3},{R:[.35,-.5,0],L:[.6,-.6,0],tw:.5,ln:.28,fx:7,sp:.4},{R:[.5,-.8,0],L:[.7,-.8,0],tw:.35,ln:.2,fx:5,sp:.35},{hold:{R:[-.35,-.2,0],L:[.35,-.2,0],ln:.38,dz:-4,sp:.5},cast:{R:[-.7,.9,0],L:[.7,.9,0],ln:-.32,hy:-.6,dz:1}})},Bd={Detective:rt("stride",{R:[0,.06,0],L:[.55,-.5,0],tw:-.22,ln:-.02},{R:[0,.62,0],L:[.55,-.62,0],tw:-.3,ln:-.14,fx:-2},{R:[0,.14,0],L:[.5,-.6,0],tw:-.16},{hold:{R:[-.02,.05,0],L:[-.3,.02,0],lx:4,tw:-.1,ln:.08,sp:.25},cast:{R:[-.3,-.6,0],L:[.25,.85,0],ln:-.1,hy:-.1}}),Vigilante:rt("prowl",{R:[-1.2,.45,0],L:[.6,-.2,0],tw:-.45,ln:.06,dz:-1.4,sp:.3},{R:[.55,-.02,0],L:[.9,-.4,0],tw:.45,ln:.18,fx:4,dz:-1.4,sp:.35},{R:[1,-.3,0],L:[.9,-.6,0],tw:.5,ln:.12,fx:3,dz:-1},{hold:{R:[-.4,1.25,0],L:[.5,.1,0],tw:-.2,ln:-.04,dz:-1},cast:{R:[-.2,1.35,0],L:[.6,.2,0],ln:-.08}}),Guardian:rt("stomp",{R:[-.75,1.15,0],W:[-1,1.75,0],L:[.3,.12,0],tw:-.3,ln:-.1,dz:1,sp:.2},{R:[.12,-.05,0],W:[.4,-.2,0],L:[.3,.1,0],tw:.3,ln:.22,fx:5,dz:-1,sp:.4},{R:[.6,-.4,0],W:[.95,-.45,0],L:[.3,.08,0],tw:.35,ln:.16,fx:4,sp:.35},{hold:{R:[-1.25,.25,0],W:[-1.6,.35,0],L:[.15,.2,0],tw:-.35,ln:.06,dz:-1.5,sp:.4},cast:{R:[-.35,1.25,0],W:[-.2,1.9,0],L:[.15,.95,0],ln:-.12,dz:1}}),Ranger:rt("prowl",{R:[.05,.08,0],L:[-.25,.1,0],lx:-2,tw:.55,ln:-.02,sp:.25},{R:[.05,.32,0],L:[-.8,-.12,0],lx:-6,tw:.62,ln:-.08,sp:.25},{R:[.1,0,0],L:[-.3,-.35,0],tw:.35,sp:.2},{hold:{R:[.04,.1,0],L:[-.35,.12,0],lx:-7,tw:.6,ln:-.04,dz:-1,sp:.3},cast:{R:[-.45,-.75,0],L:[.45,-.75,0],ln:.2,dz:-3,hy:.3,sp:.3}}),Inventor:rt("walk",{R:[0,.1,0],L:[.45,-.25,0],tw:-.25,ln:-.02},{R:[0,.66,0],L:[.5,-.4,0],tw:-.3,ln:-.14,fx:-2},{R:[0,.18,0],L:[.45,-.45,0],tw:-.18},{hold:{R:[-.02,.08,0],L:[-.25,.05,0],lx:4,tw:-.12,ln:.06,sp:.25},cast:{R:[-.25,.3,0],L:[.4,.55,0],ln:.08,fx:2}}),Firefighter:rt("stomp",{R:[-.6,1.15,Mt],W:[-.95,1.6,Mt],two:-6,tw:-.2,ln:-.12,dz:1,sp:.2},{R:[0,-.08,Mt],W:[0,-.25,Mt],two:-6,ln:.3,fx:5,dz:-2,sp:.4},{R:[0,-.4,Mt],W:[.05,-.4,Mt],two:-6,ln:.28,fx:5,dz:-2,sp:.4},{hold:{R:[-1,.9,Mt],W:[-1.5,1.05,Mt],two:-6,tw:-.4,ln:-.05,sp:.35},cast:{R:[-.3,.4,Mt],W:[-.1,1.4,Mt],two:-6,ln:-.08}}),Gunslinger:rt("stride",{R:[-.3,-.12,0],W:[.02,.02,0],two:9,rx:2,tw:-.3,ln:.06,sp:.3},{R:[-.32,.12,0],W:[.02,.5,0],two:9,rx:-3,tw:-.3,ln:-.16,fx:-3,sp:.35},{R:[-.3,-.08,0],W:[.02,.15,0],two:9,tw:-.25,sp:.3},{hold:{R:[-.2,.02,0],W:[0,.06,0],two:9,rx:4,tw:-.2,ln:.1,dz:-1,sp:.35},cast:{R:[-.35,.2,0],L:[.35,.2,0],ln:.06}}),Prodigy:rt("stride",{R:[-1.3,.55,0],W:[-1.75,.95,-Mt],two:-4,tw:-.6,dz:-1,sp:.35},{R:[-.1,.05,0],W:[.4,0,-Mt],two:-4,tw:.5,ln:.12,fx:3,sp:.4},{R:[.95,.3,0],W:[1.45,.55,-Mt],two:-4,tw:.85,ln:.06,sp:.35},{hold:{R:[-1.4,.7,0],W:[-1.9,1.1,-Mt],two:-4,tw:-.75,dz:-2,sp:.45},cast:{R:[-.4,1.3,0],W:[-.2,1.95,0],two:-4,ln:-.12}}),Sage:rt("walk",{R:[-.15,.25,0],L:[.5,.3,0],ln:-.06},{R:[-.02,.12,0],L:[.2,.2,0],rx:4,lx:2,ln:.14,fx:2},{R:[-.08,.05,0],L:[.4,-.1,0],rx:1,ln:.06},{hold:{R:[-.08,.3,0],L:[.2,.35,0],rx:2,lx:2,ln:-.04},cast:{R:[-.3,1.05,0],L:[.6,1.2,0],ln:-.14,dz:1}}),Patriot:rt("stride",{R:[-.5,-.05,0],L:[.35,.15,0],rx:-6,tw:-.5,sp:.3},{R:[.15,.05,0],L:[.9,-.3,0],rx:9,tw:.45,ln:.22,fx:6,sp:.45},{R:[.1,-.1,0],L:[.8,-.4,0],rx:5,tw:.3,ln:.16,fx:4,sp:.35},{swap:1,hold:{R:[-.6,-.1,0],L:[.3,.2,0],rx:-7,tw:-.6,dz:-1.5,sp:.4},cast:{R:[-.2,1.4,0],L:[.2,1.4,0],ln:-.18,dz:3}}),Phantom:rt("drift",{R:[-.45,.8,0],L:[.45,.6,0],ln:-.1,dz:1},{R:[-.05,.2,0],L:[.1,.15,0],rx:3,lx:3,ln:.22,fx:4},{R:[-.3,0,0],L:[.35,0,0],ln:.08},{hold:{R:[-.1,.3,0],L:[.1,.3,0],rx:2,lx:2,ln:.06},cast:{R:[-.6,-.6,0],L:[.6,-.6,0],ln:.35,fx:3}}),Pyromancer:rt("walk",{R:[-1.05,.95,0],L:[.6,.3,0],tw:-.3,ln:-.1},{R:[.1,.2,0],L:[.7,-.3,0],tw:.3,ln:.2,fx:3},{R:[.25,-.2,0],L:[.7,-.4,0],tw:.3,ln:.14},{hold:{R:[-.12,.25,0],L:[.12,.25,0],rx:2,lx:2,ln:.05},cast:{R:[-.5,1.35,0],L:[.5,1.35,0],ln:-.16,dz:1}}),Chronomancer:rt("walk",{R:[-.2,.6,0],L:[.5,.3,0],ln:-.06},{R:[0,.2,0],L:[.45,.15,0],rx:4,ln:.15,fx:2},{R:[0,.05,0],L:[.5,-.1,0],rx:1,ln:.06},{hold:{R:[-.05,.45,0],L:[.35,.45,0],ln:-.04},cast:{R:[-.1,1.3,0],L:[.75,.6,0],ln:-.12,dz:1}}),Beastmaster:rt("prowl",{R:[-1.1,-.8,0],W:[.45,.04,0],two:14,rx:-6,tw:-.45,ln:-.04},{R:[-.12,-.35,0],W:[-.2,-.02,0],two:9,rx:8,tw:.25,ln:.2,fx:7},{R:[-.2,-.5,0],W:[-.1,-.04,0],two:10,rx:4,tw:.1,ln:.12,fx:5},{hold:{R:[-1.2,-.7,0],W:[.4,.08,0],two:14,rx:-8,tw:-.55,dz:-2.4,sp:.4},cast:{R:[-.3,-.5,0],W:[0,.3,0],two:12,ln:.32,dz:-4,sp:.4}}),Voidwalker:rt("drift",{R:[-.35,.75,0],L:[.5,.2,0],ln:-.1,dz:1},{R:[-.02,.2,0],L:[.55,0,0],rx:4,ln:.2,fx:3},{R:[-.2,0,0],L:[.5,-.2,0],rx:1,ln:.08},{hold:{R:[-.1,.55,0],L:[.25,.4,0],ln:-.06,dz:1},cast:{R:[-.6,1.2,0],L:[.6,1.2,0],ln:-.16,dz:2}}),Exorcist:rt("walk",{R:[-.65,-.35,0],L:[.35,.25,0],tw:-.3},{R:[.1,.4,0],L:[.35,.25,0],tw:.25,ln:.12,fx:2},{R:[.2,.15,0],L:[.35,.15,0],tw:.2,ln:.06},{hold:{R:[-.15,.7,0],L:[.35,.3,0],ln:-.04},cast:{R:[-.4,.4,0],L:[.15,1.2,0],ln:-.12,dz:1}}),"Gravity Mage":rt("drift",{R:[-.6,1.05,0],L:[.6,1.05,0],ln:-.12,dz:2},{R:[-.08,.12,0],L:[.08,.12,0],rx:3,lx:3,ln:.2,fx:2},{R:[-.4,-.05,0],L:[.4,-.05,0],ln:.08},{hold:{R:[-.5,.6,0],L:[.5,.6,0],ln:-.06,dz:2},cast:{R:[-.3,1.4,0],L:[.3,1.4,0],ln:-.2,dz:3}}),Druid:rt("walk",{R:[-.7,.5,0],L:[.7,.5,0],ln:-.08},{R:[-.1,.12,0],L:[.1,.12,0],rx:3,lx:3,ln:.18,fx:2},{R:[-.35,-.05,0],L:[.35,-.05,0],ln:.08},{hold:{R:[-.25,.35,0],L:[.25,.35,0],ln:-.02},cast:{R:[-.55,-.35,0],L:[.55,-.35,0],ln:.25,dz:-2,hy:.2}}),Cyborg:rt("stomp",{R:[-.6,-.1,0],L:[.35,.1,0],rx:-7,tw:-.5,ln:-.02,sp:.25},{R:[.2,.02,0],L:[1,-.5,0],rx:9,tw:.45,ln:.22,fx:7,sp:.45},{R:[.15,-.15,0],L:[.8,-.5,0],rx:5,tw:.3,ln:.16,fx:5,sp:.35},{swap:1,hold:{R:[-.7,-.05,0],L:[.4,.5,0],rx:-8,tw:-.6,dz:-2,sp:.4},cast:{R:[-.9,.6,0],L:[.9,.6,0],ln:-.1,dz:1,sp:.3}}),Illusionist:rt("stride",{R:[-1.1,.5,0],L:[.5,.4,0],tw:-.35},{R:[.2,.15,0],L:[.5,.3,0],tw:.3,ln:.12,fx:2},{R:[.3,0,0],L:[.5,.1,0],tw:.25,ln:.06},{hold:{R:[-.2,.5,0],L:[.4,.5,0],ln:-.04},cast:{R:[-1.1,.6,0],L:[1.1,.6,0],ln:-.1,dz:1}})},Nd=ks({R:[-.25,-1.35,0],L:[.25,-1.35,0],ln:.1,hy:.4,dz:-1}),Ud=ks({R:[-.45,1.25,0],L:[.45,1.25,0],ln:-.16,hy:.2,dz:-4,sp:.2}),Bs=(n,e,t,i)=>{for(let s=0;s<n.length;s++)n[s]=e[s]+(t[s]-e[s])*i},Fl=n=>n<0?0:n>1?1:n,Fd=n=>n*n*(3-2*n),_i={land:.14,end:.42,rest:.62};function Dh(n,e,t,i,s){if(e==="wind"){let r=Fl((t-.5)*2);return Bs(s,n.wind,n.wind,0),s[10]-=.05*r,s[9]+=Math.sin(i*41)*.025*r,1}if(e==="hit")return t<_i.land?Bs(s,n.wind,n.hit,Fd(Fl(t/_i.land))):Bs(s,n.hit,n.end,Fd(Fl((t-_i.land)/(_i.end-_i.land)))),t<_i.rest?1:0;if(e==="cast")return Bs(s,n.cast,n.cast,0),s[11]+=Math.sin(i*5)*.6,1;if(e==="hold"){if(!n.hold)return Dh(n,"wind",t,i,s);Bs(s,n.hold,n.hold,0);let r=Fl(t);return s[9]+=Math.sin(i*43)*.03*r,s[11]-=r*.6,1}return e==="stun"?(Bs(s,Nd,Nd,0),s[9]=Math.sin(i*2.6)*.22,s[10]+=Math.cos(i*2.1)*.07,1):e==="scared"?(Bs(s,Ud,Ud,0),s[9]=Math.sin(i*34)*.05,1):0}var kd={walk(){},stride(n,e){n.body.rotation.y-=.03*e,n.inner.rotation.x*=1.5},prowl(n,e){n.inner.position.z-=1.6*e,n.body.rotation.y+=.13*e,n.head.rotation.y-=.1*e},glide(n,e,t,i){let s=.72*e;n.legL.rotation.y*=1-s,n.legR.rotation.y*=1-s,n.inner.position.z+=(-Math.abs(Math.sin(t))*1.3+Math.sin(i*2.2)*.7)*e,n.inner.rotation.x*=1-.8*e,n.inner.rotation.z*=1-.7*e,n.body.rotation.y+=.1*e},stomp(n,e,t){let i=Math.sin(t),s=Math.abs(i),r=Math.pow(1-s,5);n.legL.position.z+=Math.max(0,i)*2.6*e,n.legR.position.z+=Math.max(0,-i)*2.6*e,n.inner.position.z+=(s*1.5-r*1.8)*e,n.inner.rotation.x+=i*.075*e,n.body.rotation.y+=(.05+r*.06)*e},skip(n,e,t){let i=Math.sin(t),s=Math.abs(i);n.inner.position.z+=s*5*e,n.legL.rotation.y-=Math.max(0,i)*.75*e,n.legR.rotation.y-=Math.max(0,-i)*.75*e,n.inner.rotation.x+=Math.cos(t)*.1*e,n.armL.rotation.x+=.45*e*s,n.armR.rotation.x-=.45*e*s},swim(n,e,t,i){let s=Math.sin(t*.8);n.inner.rotation.z+=s*.2*e,n.inner.rotation.x+=Math.cos(t*.8)*.09*e,n.inner.position.z+=(2.2+Math.sin(i*3)*1.2)*(.4+.6*e),n.body.rotation.y+=.2*e,n.head.rotation.z-=s*.16*e,n.head.rotation.y-=.14*e},fly(n,e,t,i){n.inner.position.z+=4.5+Math.sin(i*5.2)*1.3,n.legL.rotation.y=.28+.4*e+Math.sin(i*2.3)*.06,n.legR.rotation.y=.4+.4*e-Math.sin(i*2.1)*.06,n.body.rotation.y+=.2*e,n.head.rotation.y-=.14*e,n.inner.rotation.x*=1-e,n.inner.rotation.z*=1-.6*e},drift(n,e,t,i){let s=1-.9*e;n.legL.rotation.y*=s*.3,n.legR.rotation.y*=s*.3,n.legL.position.z=n.legR.position.z=n.legZ||n.legL.position.z,n.body.position.z+=4+Math.sin(i*2.6)*1.2,n.inner.rotation.x*=1-e,n.inner.rotation.z*=1-.7*e,n.body.rotation.y+=.14*e,n.head.rotation.y-=.08*e},hover(n,e,t,i){n.legL.rotation.y*=1-.8*e,n.legR.rotation.y*=1-.8*e,n.inner.position.z-=Math.abs(Math.sin(t))*1.3*e,n.inner.rotation.x*=1-e,n.inner.rotation.z*=1-.8*e,n.body.rotation.y+=.16*e,n.head.rotation.y-=.1*e}},Aa=17;var cs=(n,e,t)=>new Vn(n,e,t).scale(1,-1,1),Wd=.75,zx=.88,Bx=.965,Gd=n=>(n.userData.nomark=1,n.userData.mark={value:Bx},n.onBeforeCompile=e=>Er(n,e),n);function Er(n,e){e.uniforms.uMark=n.userData.mark||(n.userData.mark={value:Wd}),e.fragmentShader=`uniform float uMark;
`+e.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
#ifdef OPAQUE
	gl_FragColor.a=uMark;
#endif`)}function Oh(n,e){let t=e?zx:Wd;n.root.traverse(i=>{if(!i.isMesh)return;let s=i.material.userData;s.nomark||(s.mark?s.mark.value=t:s.mark={value:t})})}var kx=.28,Gx=.55,Ea=cs(1,1,1),Nh=Ea.attributes.position.array,Ar=Ea.attributes.normal.array,Vx=Ea.index.array,Vd=[0,1,2,3,4,5].map(n=>{let e=[Ar[n*12],Ar[n*12+1],Ar[n*12+2]],t=e.findIndex(i=>Math.abs(i)>.5);return t*2+(e[t]<0?1:0)}),Hd=new Map,Xd=new vn,Uh=new Rt,yi=new W,Vs=new Oe;function Hx(n,e){let t=0;for(let h of n)for(let f=0;f<6;f++)(h.f===void 0||h.f>>Vd[f]&1)&&t++;let i=new Float32Array(t*12),s=new Int8Array(t*12),r=new Uint8Array(t*12),a=new Uint8Array(t*8),o=new Uint32Array(t*6),l=0,c=0;for(let h of n){let f=h.rx||h.ry||h.rz;f&&Uh.setFromEuler(Xd.set(h.rx,h.ry,h.rz)),Vs.setHex(h.c);let p=e&&!h.g?e[h.lit===void 0?0:1]:1,_=Vs.r*255*p,b=Vs.g*255*p,g=Vs.b*255*p,x=(h.lit===void 0?kx:h.lit)*255,y=h.g?255:0;for(let w=0;w<6;w++)if(!(h.f!==void 0&&!(h.f>>Vd[w]&1))){for(let M=0;M<4;M++){let S=(w*4+M)*3,m=(l+M)*3;yi.set(Nh[S]*h.w,Nh[S+1]*h.d,Nh[S+2]*h.h),f&&yi.applyQuaternion(Uh),i[m]=yi.x+h.x,i[m+1]=yi.y+h.y,i[m+2]=yi.z+h.z,yi.set(Ar[S],Ar[S+1],Ar[S+2]),f&&yi.applyQuaternion(Uh),s[m]=yi.x*127,s[m+1]=yi.y*127,s[m+2]=yi.z*127,r[m]=_,r[m+1]=b,r[m+2]=g,a[(l+M)*2]=x,a[(l+M)*2+1]=y}for(let M=0;M<6;M++)o[c++]=Vx[w*6+M]-w*4+l;l+=4}}let u=new yt;return u.setAttribute("position",new on(i,3)),u.setAttribute("normal",new on(s,3,!0)),u.setAttribute("color",new on(r,3,!0)),u.setAttribute("lit",new on(a,2,!0)),u.setIndex(new on(o,1)),u}function Wx(){let n=new It({color:16777215,vertexColors:!0}),e={value:0};return n.userData.flash=e,n.onBeforeCompile=t=>{Er(n,t),t.uniforms.uFlash=e,t.vertexShader=`attribute vec2 lit;varying vec2 vLit;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
	vLit=lit;`),t.fragmentShader=`uniform float uFlash;varying vec2 vLit;
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance+=diffuseColor.rgb*vLit.x+vec3(uFlash*.5);`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,diffuseColor.rgb,vLit.y);
#include <opaque_fragment>`)},n}function Xx(n){let e=new Wt({color:16777215,vertexColors:!0,transparent:!0,opacity:n,depthWrite:!1,blending:Wn,blendEquation:ln,blendSrc:Pn,blendDst:ni,blendSrcAlpha:Xn,blendDstAlpha:An});return e.userData.solid=!1,e.userData.nomark=1,e}var Vi=(n,e,t)=>n+(e-n)*t,Ol=(n,e,t)=>Math.max(e,Math.min(t,n)),Fh=n=>n-Math.floor(n),Gs=n=>Fh(Math.sin(n*127.1+311.7)*43758.5453),qx={idle:1,walk:.8,run:.5,jump:.25};function qd(n,e){let t=new Map,i=new Map,s=[],r=[],a=[],o=[],l=n.inner,c=Wx();s.push(c);let u=(C,k,Q)=>{let Y=C.get(k);return Y||(Y=[],C.set(k,Y)),Y.push(Q),Q},h=(C,k,Q,Y,K,oe,me,ne,ge,pe,ue,ie)=>u(t,C,{w:k,d:Q,h:Y,c:K,x:oe,y:me,z:ne,g:ge?1:0,rx:pe||0,ry:ue||0,rz:ie||0}),f=(C,k,Q,Y,K,oe,me,ne,ge,pe,ue)=>u(i,C,{w:k,d:Q,h:Y,c:K,x:oe,y:me,z:ne,g:1,rx:ge||0,ry:pe||0,rz:ue||0}),p=(C,k)=>{for(let Q of k)h(C,...Q)},_=(C,k,Q,Y,K,oe,me)=>{let ne=new Ke;return ne.position.set(k||0,Q||0,Y||0),ne.rotation.set(K||0,oe||0,me||0),C.add(ne),ne};n.part=h,n.clear=(...C)=>C.forEach(k=>t.delete(k)),n.live=r,n.grips=a,n.own=o,n.flow=0,n.foe=void 0;let b=_(n.root,0,0,0);n.aura=b;let g=(C,k,Q,Y)=>{let K=Y.k||1,oe=Y.d||1,me=k.length,ne=Math.max(...k.map(pe=>pe.length)),ge=Y.back?-1:1;k.forEach((pe,ue)=>{for(let ie=0;ie<pe.length;){let Se=pe[ie],O=1;for(;pe[ie+O]===Se;)O++;let ze=Q[Se];if(ze!==void 0&&Se!==" "){let ye=Array.isArray(ze)?ze:[ze,0];(Y.veil?f:h)(C,oe,O*K,K,ye[0],Y.x||0,(Y.y||0)+ge*((ne/2-ie-O/2)*K),(Y.z||0)+(me/2-ue-.5)*K,Y.veil?0:ye[1])}ie+=O}})},x=(C,k,Q)=>{let Y=(oe,me)=>Math.abs((oe>>16)-(me>>16))+Math.abs((oe>>8&255)-(me>>8&255))+Math.abs((oe&255)-(me&255))<70,K=k.seen.length;for(let oe=0;oe<K;oe++){let me=oe*4,ne=n.headCol?n.headCol(k.list[me+3]):k.list[me+3],ge=(Q||[]).some(pe=>Y(ne,pe))&&k.list[me]>2;u(t,C,{w:k.size,d:k.size,h:k.size,c:ne,x:k.list[me],y:k.list[me+1],z:k.list[me+2],g:ge?1:0,lit:Gx,f:k.seen[oe],rx:0,ry:0,rz:0})}},y=(C,k)=>{let Q=k.n||5,Y=k.len/Q,K=[],oe=_(C,k.x,k.y||0,k.z,k.rx||0,0,0);for(let me=0;me<Q;me++){let ne=Vi(k.w,k.w2||k.w,Q>1?me/(Q-1):0),ge=k.th||1.4;if(h(oe,ge,ne,Y+.5,me%2&&k.c2?k.c2:k.c,0,0,-Y/2),k.lin!==void 0&&h(oe,.7,ne-1,Y+.5,k.lin,ge/2+.3,0,-Y/2),k.wrap)for(let pe of[1,-1])h(oe,k.wrap,1.2,Y+.5,k.c,k.wrap/2,pe*ne/2,-Y/2),k.lin!==void 0&&h(oe,k.wrap-.4,.6,Y+.5,k.lin,k.wrap/2,pe*(ne/2-.8),-Y/2);if(k.folds)for(let pe=-1;pe<=1;pe++)h(oe,.5,1.1,Y+.5,k.folds,-ge/2-.15,pe*ne*.3,-Y/2);if(me===Q-1&&k.rag)for(let pe=0,ue=Math.max(3,Math.round(ne/3));pe<ue;pe++){let ie=1.4+Gs(pe*3+ne)*3.2;h(oe,ge,ne/ue-.5,ie,k.c,0,-ne/2+(pe+.5)*ne/ue,-Y-ie/2+.2)}K.push(oe),me<Q-1&&(oe=_(oe,0,0,-Y))}return r.push((me,ne)=>{let ge=n.flow,pe=k.sway===void 0?1:k.sway;K.forEach((ue,ie)=>{ue.rotation.y=ie?ge*.1*pe+Math.sin(ne*(2+5*ge)-ie*.95)*(.035+.07*ge)*pe+(k.curl||0):(k.rest||.06)+ge*.5*pe+Math.sin(ne*1.7)*.02,ue.rotation.x=Math.sin(ne*1.3-ie*.7)*.02*pe+(ie?0:k.rx||0)-(n.swS||0)*(ie?.1:.38)*pe})}),K},w=C=>{let k=C.n||3,Q=C.len/k,Y=[],K=_(l,0,0,C.z);for(let oe=0;oe<k;oe++){let me=(oe+.5)/k,ne=Vi(C.a[0],C.b[0],me),ge=Vi(C.a[1],C.b[1],me);h(K,ne,ge,Q+.4,C.c,0,0,-Q/2);let pe=Math.max(2,Math.round(ge/4.6)),ue=Math.max(2,Math.round(ne/5));for(let ie of[1,-1]){for(let Se=0;Se<pe;Se++)C.f!==void 0&&ie>0&&Math.abs(-ge/2+(Se+.5)*ge/pe)<C.fw/2||h(K,.6,ge/pe*.42,Q+.4,Se%2?C.e:C.d,ie*(ne/2+.1),-ge/2+(Se+.5)*ge/pe,-Q/2);for(let Se=0;Se<ue;Se++)h(K,ne/ue*.42,.6,Q+.4,Se%2?C.d:C.e,-ne/2+(Se+.5)*ne/ue,ie*(ge/2+.1),-Q/2)}if(C.f!==void 0&&(h(K,.8,C.fw,Q+.4,C.f,ne/2+.2,0,-Q/2),C.fe!==void 0))for(let ie of[1,-1])h(K,1,.9,Q+.4,C.fe,ne/2+.25,ie*(C.fw/2+.3),-Q/2,C.feg);if(oe===k-1&&(C.hem!==void 0&&h(K,ne+.8,ge+.8,1.3,C.hem,0,0,-Q+.5,C.hemg),C.rag))for(let ie of[1,-1]){let Se=Math.round(ge/2.6),O=Math.round(ne/2.8);for(let ze=0;ze<Se;ze++){let ye=.8+Gs(ze*5+ie*3+ge)*C.rag;h(K,1.4,ge/Se-.5,ye,ze%2?C.c:C.d,ie*(ne/2-.6),-ge/2+(ze+.5)*ge/Se,-Q-ye/2+.2)}for(let ze=0;ze<O;ze++){let ye=.8+Gs(ze*7+ie*5+ne)*C.rag;h(K,ne/O-.5,1.4,ye,ze%2?C.d:C.c,-ne/2+(ze+.5)*ne/O,ie*(ge/2-.6),-Q-ye/2+.2)}}Y.push(K),oe<k-1&&(K=_(K,0,0,-Q))}return r.push((oe,me)=>{let ne=n.flow,ge=Math.abs(n.legL.rotation.y);Y.forEach((pe,ue)=>{pe.rotation.y=ne*.07+Math.sin(me*(1.6+4*ne)-ue*.8)*(.012+.03*ne),pe.rotation.x=Math.sin(me*1.2-ue*.6)*.012+n.legL.rotation.y*.04-(n.swS||0)*.06*(ue+1),pe.scale.x=1+(ue+1)*ge*.05})}),Y},M=(C,k,Q={})=>{let Y=Q.w||7.4;h(C,Y*.82,Y*.82,5,k,0,0,-7.6),h(C,Y,Y,3.6,k,0,0,-10.8),h(C,Y+.3,Y+.3,.9,Q.e===void 0?k:Q.e,0,0,-12.4,Q.g),h(C,Y-1.6,Y-1.6,.6,Q.in===void 0?789008:Q.in,0,0,-12.7)},S=(C,k,Q,Y={})=>{n.clear(C),h(C,Y.w||4.4,Y.w||4.4,Y.l||12,k,0,0,-(Y.l||12)/2),h(C,4,4,3.2,Q,0,0,-13.5),h(C,1.5,1.5,2.2,Q,2.2,0,-12.8)},m=(C,k,Q={})=>{let Y=n.head;for(let K of[1,-1])h(Y,13.5,1.3,16,C,1.6,K*10.9,7.4),h(Y,2.2,2,15,k,8.8,K*10,6.2,Q.g);h(Y,2.2,18,2.2,k,9.8,0,14.4,Q.g),h(Y,17,19,3,C,-1.6,0,20.2),h(Y,10,12,2.6,C,-4,0,22.6),Q.flat||(h(Y,6,7,3,C,-7.6,0,24),h(Y,5,5,3.4,Q.d===void 0?C:Q.d,-11.4,0,22.6),h(Y,3.6,3.6,3.4,Q.d===void 0?C:Q.d,-14,0,19.6))},d=(C,k,Q,Y,K=1,oe=1381918,me=0)=>{h(C,4.4*K,4.6*K,3.6*K,14999496,k,Q,Y),h(C,3.6*K,3.4*K,1.5*K,13420202,k+.3*K,Q,Y-2.4*K);for(let ne of[-1,1])h(C,.6*K,1.3*K,1.4*K,oe,k+2.1*K,Q+ne*1.1*K,Y-.1*K,me);h(C,.5*K,.7*K,.7*K,2762788,k+2.1*K,Q,Y-1.3*K);for(let ne of[-1,0,1])h(C,.4*K,.35*K,1.1*K,4867642,k+2.05*K,Q+ne*.9*K,Y-2.6*K)},v=(C,k,Q,Y={})=>{let K=Gd(new Wt({color:16777215}));s.push(K);let oe=new kn(Ea,K,k),me=new Ct,ne={x:0,y:0,z:0,s:1,c:16777215};Vs.setHex(16777215);for(let ge=0;ge<k;ge++)oe.setColorAt(ge,Vs);return oe.frustumCulled=!1,C.add(oe),(n.vmeshes||(n.vmeshes=[])).push(oe),oe.userData.motes=1,r.push((ge,pe)=>{for(let ue=0;ue<k;ue++)ne.sx=ne.sy=ne.sz=0,Q(ue,pe,ne,ge),me.position.set(ne.x,ne.y,ne.z),me.scale.set(ne.sx||ne.s||1e-4,ne.sy||ne.s||1e-4,ne.sz||ne.s||1e-4),me.updateMatrix(),oe.setMatrixAt(ue,me.matrix),oe.setColorAt(ue,Vs.setHex(ne.c));oe.instanceMatrix.needsUpdate=!0,oe.instanceColor.needsUpdate=!0}),oe},A=(C,k,Q,Y,K={})=>{let oe=K.n||12,me=K.r||2,ne=K.h||9,ge=K.s||2.6,pe=K.cols||[16762968,16751152,16737308,12595224],ue=K.sp||1.7;return v(C,oe,(ie,Se,O)=>{let ze=Fh(Se*ue+ie/oe+Gs(ie)*.2),ye=ie*2.4+Se*2,Xe=me*(1-ze)*(.5+Gs(ie+9)*.7);O.x=k+Math.cos(ye)*Xe+(K.dx||0)*ze*ne,O.y=Q+Math.sin(ye)*Xe+(K.dy||0)*ze*ne,O.z=Y+ze*ne,O.s=ge*(1-ze*.85)*(.6+Gs(ie+4)*.6),O.c=pe[Math.min(pe.length-1,Math.floor(ze*pe.length))]})},E=(C,k,Q)=>{let Y=Gd(Q?new Wt({color:k}):new It({color:k}));s.push(Y);let K=new kn(Ea,Y,C),oe=new Ct,me=new W,ne=new W(0,0,1);K.frustumCulled=!1,n.root.add(K),(n.vmeshes||(n.vmeshes=[])).push(K);for(let ge=0;ge<C;ge++)oe.scale.setScalar(1e-4),oe.updateMatrix(),K.setMatrixAt(ge,oe.matrix);return{m:K,set(ge,pe,ue,ie){me.subVectors(ue,pe);let Se=me.length()||1e-4;oe.position.addVectors(pe,ue).multiplyScalar(.5),oe.quaternion.setFromUnitVectors(ne,me.divideScalar(Se)),oe.scale.set(ie,ie,Se),oe.updateMatrix(),K.setMatrixAt(ge,oe.matrix),K.instanceMatrix.needsUpdate=!0}}},T=(C,k,Q,Y,K=new W)=>{for(K.set(k,Q,Y);C&&C!==n.root;)C.updateMatrix(),K.applyMatrix4(C.matrix),C=C.parent;return K},L={along:new Rt().setFromEuler(new vn(0,Math.PI,0)),blade:new Rt,scythe:new Rt(Math.SQRT1_2,Math.SQRT1_2,0,0),keep:null},F=(C,k={})=>{let Q=_(C,k.x===void 0?1:k.x,k.y||0,k.z===void 0?-13.6:k.z),Y=new Rt().setFromEuler(new vn(...k.carry||[0,0,0]));return a.push({G:Q,a:C,c:Y,o:k,k:0,s:L[k.strike||"along"]}),Q},P=(C,k)=>{n.stance={L:C,R:k}},U=new Rt,V=new Rt,z=new Rt,X=new Rt,N=new W,H=new W,J=new W,de=C=>{N.set(C.o.x===void 0?1:C.o.x,C.o.y||0,C.o.z===void 0?-13.6:C.o.z),T(C.a,N.x,N.y,N.z,H),z.copy(C.a.quaternion);for(let K=C.a.parent;K&&K!==n.root;K=K.parent)z.premultiply(K.quaternion);N.set(0,0,C.o.strike==="blade"?-1:1).applyQuaternion(U).applyQuaternion(z);let k=(2.4-H.z)/C.o.reach;if(N.z>=k||k>=.98)return;let Q=Math.hypot(N.x,N.y),Y=Math.sqrt(1-k*k);Q<.05?J.set(Y,0,k):J.set(N.x/Q*Y,N.y/Q*Y,k),X.setFromUnitVectors(N,J),U.premultiply(z),U.premultiply(X),U.premultiply(z.invert())},fe=Od[e.replace(/-$/,"")]||Bd[e.replace(/-$/,"")]||zd[e.replace(/-$/,"")],q=new Array(Aa).fill(0),ae=new Array(Aa).fill(0),ve=new Rt,Pe=new Rt,Me=new Rt;n.mv=0,n.wk=0,n.gather=0,n.burst=0;let Be=(C,k)=>{C.quaternion.slerp(k,n.mv)},ut=(C,k,Q,Y,K)=>{let oe=C.act,me=C.u||0;oe===void 0&&(C.anim==="attack"?(oe=(C.q||0)<.2?"wind":"hit",me=oe==="wind"?1:((C.q||0)-.2)/.8):C.anim==="cast"?oe="cast":C.anim==="charge"&&(oe="hold",me=C.chg||0)),(K||!fe)&&(oe=null);let ne=oe==="hit",ge=oe?Dh(fe,oe,me,k,ae):0;if(fe&&fe.swap&&(C.n||0)%2===1&&(oe==="wind"||oe==="hit")){for(let Xe=0;Xe<3;Xe++){let xe=ae[Xe],ht=ae[3+Xe];ae[Xe]=Xe===1?ht:-ht,ae[3+Xe]=Xe===1?xe:-xe}ae[9]*=-1;let ye=ae[13];ae[13]=ae[14],ae[14]=ye,ae[16]*=-1}if(ge)if(Y||n.mv<.03)for(let ye=0;ye<Aa;ye++)q[ye]=ae[ye];else{let ye=Q(ne?48:15);for(let Xe=0;Xe<Aa;Xe++)q[Xe]+=(ae[Xe]-q[Xe])*ye}n.mv=Y?ge:n.mv+(ge-n.mv)*Q(ge?ne?40:15:8),n.mv<.004&&(n.mv=0);let ue=oe==="wind"||oe==="hold";n.gather=Y?ue?me:0:n.gather+((ue?Math.min(1,me*1.4):0)-n.gather)*Q(ue?12:30),n.burst=oe==="hit"&&!K?Math.sin(Math.min(1,me/_i.rest)*Math.PI):0;let ie=n.mv;if(n.inner.position.x=q[12]*ie,n.armL.position.x=q[14]*ie,n.legL.rotation.z=n.legR.rotation.z=0,!ie)return null;n.inner.rotation.z=Vi(n.inner.rotation.z,q[9],ie),n.body.rotation.y+=q[10]*ie,n.inner.position.z+=q[11]*ie,n.armR.position.x+=q[13]*ie,n.head.rotation.y+=q[15]*ie,n.head.rotation.z=Vi(n.head.rotation.z,-q[9]*.8,ie);let Se=-q[9]*.7*ie,O=q[16]*ie*(C.moving?.3:1);if(n.legL.rotation.z=n.legR.rotation.z=Se,n.legL.rotation.y-=O,n.legR.rotation.y+=O,fe.spin&&oe==="hit"&&!C.still){let ye=Ol(me/.5,0,1),Xe=(1-(1-ye)*(1-ye))*Math.PI*2;n.inner.rotation.z+=Xe,n.head.rotation.z*=1-Math.sin(ye*Math.PI)}Sr(Me,q[0],q[1],q[2]),Be(n.armR,Me),Sr(ve,q[6],q[7],q[8]);let ze=oe==="hold"?fe.twoHold:oe==="wind"?fe.two[0]:oe==="hit"?fe.two[me<_i.land?0:1]:oe==="cast"?fe.twoCast:n.lastTwo;if(n.lastTwo=ze,ze!==void 0&&oe!=="stun"&&oe!=="scared"){let ye=a.find(xe=>xe.a===n.armR);N.set(ye&&ye.o.x!==void 0?ye.o.x:1,0,ye&&ye.o.z!==void 0?ye.o.z:-13.6).applyQuaternion(n.armR.quaternion).add(n.armR.position),H.set(0,0,-ze).applyQuaternion(ve).add(N).sub(n.armL.position);let Xe=Math.hypot(H.x,H.y);n.armL.position.x+=Ol(H.length()-13.6,-3,5)*ie*H.x/(H.length()||1),Sr(Me,Math.atan2(H.y,H.x),Math.atan2(H.z,Xe),0)}else Sr(Me,q[3],q[4],q[5]);return Be(n.armL,Me),Sr(Pe,q[3],q[4],q[5]),oe};return n.tick=(C,k)=>{let Q=n.lt===void 0,Y=Q?1:Ol(k-n.lt,0,.1);n.lt=k;let K=C.still?0:k,oe=ie=>1-Math.exp(-Y*ie),me=!!(C.dead||C.dash>=0);(!!C.foe!==n.foe||n.foeW!==n.wpnG)&&(n.foe=!!C.foe,n.foeW=n.wpnG,Oh(n,n.foe));{let ie=(C.moving&&!C.dead?C.anim==="run"||C.sprint?1:.55:C.dash>=0?.8:0)+(n.swF||0)*.35;Q?(n.flow=ie,n.flowV=0):(n.flowV=(n.flowV||0)+(49*(ie-n.flow)-7*(n.flowV||0))*Y,n.flow=Ol(n.flow+n.flowV*Y,-.35,1.4))}let ne=C.moving&&!me&&!(C.jump>=0)&&C.anim!=="hit"?1:0;n.wk=Q?ne:n.wk+(ne-n.wk)*oe(9);let ge=me?0:qx[C.anim]||0;if(n.sw=Q?ge:(n.sw||0)+(ge-(n.sw||0))*oe(11),n.stance)for(let[ie,Se]of[[n.armL,n.stance.L],[n.armR,n.stance.R]]){let O=ie.rotation;O.set(Vi(O.x,Se[0],n.sw),Vi(O.y,Se[1]+O.y*.3,n.sw),Vi(0,Se[2]||0,n.sw))}fe&&!me&&kd[fe.gait](n,n.wk,C.ph!==void 0?C.ph:(C.walk||0)/4*Math.PI*2,K),C.foe&&C.hit>0&&!me&&(n.body.rotation.y-=Math.min(.2,C.hit)*1.1),ut(C,K,oe,Q,me);let pe=!fe&&!me&&(C.anim==="attack"||C.anim==="charge"||C.anim==="beam"||C.atk&&!C.anim),ue=(C.anim==="charge"||C.anim==="beam")&&!C.act;for(let ie of a){let Se=fe&&!me&&!ue,O=!!(me||(fe?ue:pe)&&!(ie.o.calm&&(C.mk==="cast"||!C.mk))&&!(ie.o.late&&(C.q||0)<ie.o.late));if(ie.k=Q?+O:ie.k+((O?1:0)-ie.k)*oe(16),U.copy(ie.c),ie.o.hang){let ze=Math.sin(K*2.1)*.1+n.flow*Math.sin(K*9)*.14-n.burst*.5;U.multiply(V.setFromEuler(Xd.set(Math.sin(K*1.6)*.12,ze,0)))}(ie.o.up||ie.o.hang)&&(V.copy(ie.a.quaternion).invert(),U.premultiply(V)),ie.s&&U.slerp(ie.s,ie.k),Se&&n.mv&&ie.s&&!ie.o.hang&&!(C.act==="stun"||C.act==="scared")&&(V.copy(ie.a.quaternion).invert().multiply(ie.a===n.armR?ve:Pe),V.multiply(ie.s),U.slerp(V,n.mv)),ie.o.reach&&(ie.k>.01||n.mv>.01)&&!me&&de(ie),ie.G.quaternion.copy(U),Se&&fe.throws&&ie.a===n.armR&&C.act==="hit"&&ie.G.visible&&(ie.G.visible=(C.u||0)<_i.land||(C.u||0)>.85)}b.visible=!C.dead;for(let ie of r)ie(C,K)},n.join=()=>{let C=0,k=(Y,K,oe)=>Y.forEach((me,ne)=>{let ge=e+"|"+K+C++,pe=Hd.get(ge);pe||(pe=Hx(me,n.tone),Hd.set(ge,pe));let ue=new lt(pe,oe);ue.castShadow=K==="s",ne.add(ue)});if(k(t,"s",c),i.size){let Y=Xx(n.veilO||.62);s.push(Y),k(i,"v",Y)}(n.vmats||(n.vmats=[])).push(c),n.boxes=0,t.forEach(Y=>{n.boxes+=Y.length}),t.clear(),i.clear();let Q=n.dispose;n.dispose=()=>{Q(),s.forEach(Y=>Y.dispose())}},{M:n,p:h,A:p,g:_,I:l,get H(){return n.head},get L(){return n.armL},get R(){return n.armR},aura:b,live:r,veil:f,pix:g,hull:x,cape:y,robe:w,sleeve:M,arm:S,hood:m,skull:d,motes:v,flame:A,ropes:E,at:T,grip:F,stance:P,own:(...C)=>o.push(...C),eyes:(...C)=>{n.eyeCols=C},lerp:Vi,fr:Fh,rnd:Gs,v3:(C,k,Q)=>new W(C,k,Q)}}var Yn=(n,e,t={})=>{let i=t.d||10,s=t.w||13.5;n.p(n.I,i,s,t.h||16,e,0,0,t.z||21)},hs=(n,e,t,i={})=>{let{p:s,I:r,rnd:a}=n,o=i.w||20,l=i.q||12.6;if(s(r,l,o,4.6,e,0,0,27.2),s(r,l+1.2,o+1.6,1.3,t,0,0,24.8),i.rag)for(let c of[1,-1]){for(let u=0,h=Math.round(o/2.5);u<h;u++){let f=1+a(u*3+c)*i.rag;s(r,1.4,o/h-.4,f,u%2?e:t,c*(l/2+.1),-o/2+(u+.5)*o/h,24.4-f/2)}for(let u=0;u<4;u++){let h=1+a(u*9+c)*i.rag;s(r,2.4,1.4,h,u%2?t:e,-l/2+2+u*2.9,c*(o/2+.3),24.4-h/2)}}},Tn=(n,e,t=14.4,i={})=>{let{p:s,I:r}=n,a=i.w||14.4,o=i.d||10.9;s(r,o,a,2.2,e,0,0,t),i.buckle!==void 0&&(s(r,1,3.6,3,i.buckle,o/2+.3,0,t),s(r,1.1,1.8,1.4,e,o/2+.45,0,t))},zl=(n,e,t,i={})=>{for(let s of[n.M.legL,n.M.legR])n.p(s,6.6,6,i.h||4.6,e,.2,0,-8.6),n.p(s,8.4,6.6,3,e,1.1,0,-11.6),n.p(s,8.8,7,.9,t,1.1,0,-12.8),n.p(s,7,6.4,1.1,t,.2,0,-6.6)},cn=(n,e)=>{e(n.M.legL,1),e(n.M.legR,-1)},qt=(n,e)=>{e(n.L,1),e(n.R,-1)},Bl=(n,e,t,i,s,r,a,o,l)=>{for(let[c,u]of[[1,.42],[.92,.7],[.72,.92],[.42,1]])n.p(e,i,t*2*c,t*2*u,s,r,a,o,l)},vi=(n,e,t,i,s,r,a,o)=>{for(let[l,c,u]of[[1,.62,.62],[.62,1,.62],[.62,.62,1],[.85,.85,.5],[.85,.5,.85],[.5,.85,.85]])n.p(e,t*2*l,t*2*c,t*2*u,i,s,r,a,o)},Ta=(n,e,t,i,s,r,a,o,l,c)=>{n.p(e,t,t,i*.55,s,a,o,l),n.p(e,t*.55,t*1.04,i*.5,r,a+t*.26,o,l,c),n.p(e,t*.62,t*.62,i*.28,r,a,o,l+i*.4,c),n.p(e,t*.3,t*.3,i*.2,16777215,a,o,l+i*.58,1),n.p(e,t*.62,t*.62,i*.22,s,a,o,l-i*.36),n.p(e,t*.3,t*.3,i*.16,r,a,o,l-i*.52,c)},Yd={Necromancer(n,e){n.tone=[.82,.8];let{p:t,A:i,g:s,I:r,L:a,R:o,aura:l,live:c}=e,u=2899253,h=1779746,f=4546642,p=3860624,_=12124120,b=5937784;e.eyes(p,_),Yn(e,u),i(r,[[1,3.4,14,h,5.2,0,20.5],[1,1.2,14,f,5.4,2.4,20.5],[1,1.2,14,f,5.4,-2.4,20.5]]),hs(e,3492159,f,{w:21,rag:2}),e.robe({c:u,d:h,e:f,z:15,len:13.4,a:[11.6,15],b:[16.6,22],n:3,rag:2.4,f:h,fw:4}),Tn(e,h,15),e.skull(r,7.2,0,25.4,.95),e.skull(r,6.6,0,19.2,.95),e.hood(3029558,4874838,{d:h}),qt(e,M=>{e.arm(M,u,b),e.sleeve(M,u,{w:8,e:f})}),e.stance([.75,-1],[-.35,-.75]);let g=e.grip(o,{up:1,calm:1,carry:[.06,.05,0]});i(g,[[1.7,1.7,30,8018486,0,0,3],[1.9,1.9,5,6046246,.5,.3,-9],[2.2,2.2,3,9070656,-.4,0,4],[2,2,6,9070656,.4,-.3,17],[3,3,2,6046246,0,0,20]]),e.skull(g,.4,0,25.4,1.7,p,1),i(g,[[3,5.6,1.2,6046246,-1,0,21.4]]),e.flame(g,-.6,0,28.6,{n:16,r:3.6,h:12,s:3.2,cols:[_,8060858,p,1743454]});let x=s(l,0,0,0);e.pix(x,["  GGG  "," GGGGG ","GGGGGGG","G  G  G","GG GGGG","GGG GGG","GGG GG "," GGGGG ","  GGG  ","   GG  ","    G  "],{G:[5959848,1]},{k:1,d:2.4,veil:1});let y=[[3,18,44,1],[-4,24,20,1.1],[5,-22,21,.8]].map(([M,S,m,d])=>{let v=s(l,M,S,m);return e.skull(v,0,0,0,d,p,1),{q:v,x:M,y:S,z:m}}),w=e.v3(0,0,0);c.push((M,S)=>{e.at(a,2,0,-20,w),x.position.set(w.x+1+n.burst*16,w.y+1,w.z+13+Math.sin(S*2.3)*1.2-n.burst*6),x.rotation.z=Math.sin(S*1.3)*.25,x.scale.setScalar(1+n.gather*.25+n.burst*.4),y.forEach((m,d)=>{m.q.position.set(m.x+Math.sin(S*.9+d*2)*2+n.burst*(18+d*6),(m.y+Math.cos(S*.7+d*2)*2)*(1-n.burst*.45),m.z+Math.sin(S*1.7+d*2.1)*2+(34-m.z)*n.burst*.5),m.q.rotation.z=Math.sin(S*.8+d)*.5})})},"Blood Reaper"(n,e){n.tone=[.64,.6];let{p:t,A:i,g:s,I:r,L:a,R:o}=e,l=9080730,c=6054252,u=3356223,h=9314091,f=6231840;e.eyes(16724016);for(let[y,w]of[[a,10.4],[o,-10.4]])y.position.y=w;i(r,[[10,14.5,15,u,0,0,21],[2,12.6,7.4,l,5.4,0,24.6],[2.4,1,7.4,c,5.5,0,24.6],[2.2,5,1,11844292,5.6,3.2,27],[2.2,5,1,11844292,5.6,-3.2,27]]);for(let y=0;y<3;y++)i(r,[[1.8,10-y*1.2,1.9,y%2?c:l,5.2,0,19.8-y*2.1]]);i(r,[[1.6,13,9,c,-5.4,0,24],[1.8,1.2,9,l,-5.6,0,24]]),Tn(e,4862494,14,{w:15.4,buckle:l}),hs(e,h,f,{w:18,q:13}),i(r,[[6,11,3,h,4.5,0,29.2]]);let p=s(r,6.4,0,13);i(p,[[1,7,5,h,0,0,-2.6],[1,6,5,h,0,0,-7],[1,2,3,f,0,2,-10],[1,2.4,2,h,0,-1.6,-9.8],[1.2,1.2,9,f,.1,0,-4.6]]);let _=s(r,-6.2,0,13);i(_,[[1,8,6,h,0,0,-3],[1,7,4,f,0,0,-7.6]]),e.live.push((y,w)=>{let M=n.legL.rotation.y;p.rotation.y=-Math.abs(M)*.7-.04,_.rotation.y=Math.abs(M)*.7+n.flow*.2+Math.sin(w*2)*.03}),cn(e,y=>i(y,[[7,6.4,5,l,.2,0,-2.6],[7.4,6.8,1,c,.2,0,-5],[8,5,3.6,l,.6,0,-6.6],[6.8,6.2,4,c,.2,0,-9.2],[9,6.8,3,l,1.2,0,-11.6],[9.2,3,1.2,c,1.4,0,-10.4]])),qt(e,(y,w)=>{e.arm(y,u,c,{w:5}),i(y,[[6.2,6.2,4.6,l,0,0,-8.6],[6.6,6.6,1,c,0,0,-6.6],[6.6,6.6,1,c,0,0,-10.8],[4.8,4.8,3.4,l,0,0,-13.4]])}),i(a,[[10,10,5,l,0,1.4,0],[10.6,10.6,1.4,c,0,1.4,-2.6],[7,7,2,11844292,0,1.6,3],[3,3,3,l,0,2.4,5],[1.8,1.8,3,13685980,0,2.8,7.6],[2,5,2,l,0,7,.6],[1.2,3,1.2,13685980,0,9.6,.8],[5,2,2,l,5.6,1.4,.6]]),i(o,[[8.6,8.6,4.6,l,0,-1,0],[9,9,1.2,c,0,-1,-2.4],[6,6,1.6,11844292,0,-1.2,2.6]]),e.hood(h,11020854,{d:f}),e.pix(n.head,["  MMM  "," MMMMM "," MBMBM ","  MMM  "],{M:6975612,B:u},{x:9.6,z:2.4,k:1.7,d:1.4}),e.stance([.1,-.72,0],[-.1,-1.05,0]);let b=e.grip(o,{up:1,strike:"scythe",late:.2,carry:[1.02,0,-.16],x:2});i(b,[[1.9,1.9,44,8018488,0,0,-5],[2.4,2.4,3,4862494,0,0,-26],[2.6,2.6,4,u,0,0,15.6],[3.4,3.4,2,l,0,0,18.4]]);let g=18,x=3;for(let y=0;y<=22;y++){let w=-1.62+y*.1190909090909091,M=1-Math.pow(Math.abs(w+.1)/1.75,1.7),S=1.2+4.8*Math.max(0,M),m=Math.sin(w)*g,d=x+Math.cos(w)*g,v=(S-1)/2;t(b,1.7,2.7,S,y%5?4869463:3948360,0,m*(1-v/g),x+(d-x)*(1-v/g),0,-w),t(b,1.9,2.7,1,13159894,0,m*(1+.5/g),x+(d-x)*(1+.5/g),0,-w),t(b,1.8,2.7,.8,16726600,0,m*(1-(S-.2)/g),x+(d-x)*(1-(S-.2)/g),1,-w)}},"Toxin Alchemist"(n,e){n.tone=[.85,.8];let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,aura:c}=e,u=6054724,h=4475442,f=7370842,p=4911216,_=11599808;e.eyes(3852378,7331978),Yn(e,5919808),i(r,[[1,13.6,1.2,4670002,4.6,0,24],[1,1,12,4670002,5.1,0,21]]),Tn(e,6965806,14.6,{buckle:12106948});for(let x=0;x<6;x++)t(r,1.2,2.8,3,6965806,5.5,-5+x*2,27-x*2.1,0,.8);i(r,[[1.4,2,3,p,6.2,-2.6,25,1],[1.4,2,1,14210240,6.2,-2.6,27],[1.4,2,3,11591744,6.2,.8,21.4,1],[1.4,2,1,14210240,6.2,.8,23.4],[3,4,4,6965806,4.6,5.4,12.6],[3.2,4.2,1.4,9069632,4.6,5.4,14.4],[3,3,4.4,p,5.2,-5,12.4,1],[3.2,3.2,1,4862494,5.2,-5,13],[2,2,1.4,14210240,5.2,-5,15.2]]),hs(e,u,h,{w:20,q:12.4,rag:1.6}),i(r,[[4,6,4,14209208,3.6,7,26.4],[5,16,3.6,f,2.6,0,29.4]]),e.cape(r,{x:-7.4,z:26,len:20,w:19,w2:23,c:u,c2:5659968,lin:h,folds:h,n:5,wrap:4,rag:1});for(let x of[1,-1])i(r,[[5,5,13,10135200,-11,x*3.6,24],[5.3,5.3,1.2,6976622,-11,x*3.6,27],[5.3,5.3,1.2,6976622,-11,x*3.6,20],[3.4,3.4,2,6976622,-11,x*3.6,31.4],[1.4,1.4,2,14263872,-11,x*3.6,33.2],[.8,2,6,p,-13.6,x*3.6,23.6,1]]);i(r,[[2,14,2,3817018,-9,0,30]]),cn(e,x=>i(x,[[6,5.6,5,6182980,0,0,-3],[6.4,5.8,1.4,4867382,0,0,-6]])),zl(e,6965806,4862494),qt(e,x=>{e.arm(x,5919808,6965806),i(x,[[5.2,5.2,1.6,4862494,0,0,-9],[4.8,4.8,3,6965806,0,0,-11.2]])}),i(a,[[3,6,5,4146239,10.4,0,3.4],[2,4.4,4,6975594,12.2,0,3.2],[.8,2.8,.8,2764330,13.3,0,4.2],[.8,2.8,.8,2764330,13.3,0,2.6]]);for(let x of[1,-1])i(a,[[4.4,4.4,4,5659734,10.6,x*5.4,1.8],[1,3.4,3.2,9081482,13,x*5.4,1.8],[2,5.4,5.4,3422260,9.8,x*4.4,7.4],[1.4,3.8,3.8,p,10.9,x*4.4,7.4,1],[1,1,1.4,15794164,11.4,x*4.4+.9,8.6,1],[14,1.2,2,4862494,2,x*10.2,7.4]]);e.stance([.35,-.95],[-.4,-.75]);let b=e.grip(l,{up:1,x:2,z:-15.4,strike:"blade"});i(b,[[2.2,2.2,3.6,14217432,0,0,0],[3,3,1,13166792,0,0,1.6],[2,2,1.2,10123850,0,0,2.6],[6.6,6.6,6.2,3124812,0,0,-5,1],[7.8,5,4.2,p,0,0,-5.2,1],[5,7.8,4.2,p,0,0,-5.2,1],[5.2,5.2,1.2,_,0,0,-2,1],[1,1.8,2.2,15794164,3.8,1.2,-3.8,1]]),e.motes(b,7,(x,y,w)=>{let M=e.fr(y*.8+x/7);w.x=Math.sin(x*2.4+y)*1.2,w.y=Math.cos(x*2.4+y)*1.2,w.z=3+M*11,w.s=1.5*(1-M)+.3,w.c=x%2?p:_});let g=s(o,2,0,-17);vi(e,g,3.2,3820080,0,0,0),i(g,[[1.6,1.6,1.4,9083504,0,0,3.4],[.8,.8,2,14207120,.4,0,4.8],[1,1,1,10137722,2.6,1,1.4]]),e.motes(g,5,(x,y,w)=>{let M=e.fr(y*3+x/5);w.x=.4+Math.sin(x*2.4)*3*M,w.y=Math.cos(x*2.4)*3*M,w.z=6+M*2.5,w.s=1.1*(1-M),w.c=x%2?16769152:10157936})},"Soul Stealer"(n,e){n.tone=[.75,.72];let{p:t,A:i,g:s,I:r,L:a,R:o,aura:l,live:c}=e,u=5784422,h=3812167,f=7691400,p=12615935,_=15784191,b=11045512;e.eyes(13664511,13138687),Yn(e,u),i(r,[[1,2.2,10,h,5.2,1.6,21],[1,2,8,f,5.2,-3,22]]),hs(e,6574202,h,{w:21,rag:4.6}),e.robe({c:u,d:h,e:f,z:14.4,len:9.6,a:[11.4,15],b:[14.6,19],n:2,rag:5}),Tn(e,11047786,15),i(r,[[1.4,1.8,6.6,11047786,6.4,-2.4,11.4],[1.6,2.4,1.6,9074256,6.4,-2.4,8],[4.4,4.6,5,11045978,4.6,6.4,11.6],[4.8,5,1.4,13151352,4.6,6.4,13.6],[1,1.4,1.4,6968372,7,6.4,12]]),cn(e,m=>i(m,[[6,5.4,6,h,0,0,-4],[5.2,4.8,3,b,0,0,-8.6],[8,6.2,3,6966336,1,0,-11.6]])),e.hood(u,f,{d:h}),qt(e,(m,d)=>{e.arm(m,u,b,{l:9}),i(m,[[7,7,4,u,0,0,-6.6],[4,4,3,b,0,0,-10.6]]);for(let v=0;v<4;v++)i(m,[[1.8,1.2,2+e.rnd(v+d)*2.6,v%2?u:h,-2.6+v*1.8,d*3.2,-9.6],[1.2,1.8,2+e.rnd(v*3+d)*2.4,v%2?h:u,v%2?3.2:-3.2,-2.6+v*1.8,-9.6]])}),e.stance([.22,-.18],[-.5,-1.42]);let g=e.grip(o,{hang:1,strike:"blade",x:1,z:-14.6}),x=3947082,y=6052464;for(let m=0;m<4;m++)i(g,[[m%2?.8:2,m%2?2:.8,2,9078936,0,0,-1.4-m*1.8]]);i(g,[[3.4,3.4,1.4,y,0,0,-9],[6.4,6.4,1.6,x,0,0,-10.4],[8.2,8.2,1.4,y,0,0,-11.8],[8.2,8.2,1.4,y,0,0,-20.6],[6,6,1.4,x,0,0,-21.8],[2,2,1.4,y,0,0,-23],[4.6,4.6,7,p,0,0,-16.2,1],[3,3,5,_,0,0,-16.2,1]]);for(let[m,d]of[[1,1],[1,-1],[-1,1],[-1,-1]])t(g,1.1,1.1,8,x,m*3.4,d*3.4,-16.2);e.motes(g,8,(m,d,v)=>{let A=d*2.2+m*.8,E=e.fr(d*.5+m/8);v.x=Math.cos(A)*(4+E*3),v.y=Math.sin(A)*(4+E*3),v.z=-19+E*14,v.s=1.5*(1-E)+.3,v.c=m%2?p:_});let w=["  GGGG  "," GGGGGG ","GGDGGDGG","GGDGGDGG","GGGGGGGG","GGGDDGGG","GGGDDGGG"," GGGGGG "," GGGGGGG","  GGGGGG","   GGGGG","    GGG ","     GG ","      G "],M=[[2,24,36,1],[-9,-15,52,1],[4,-25,10,.72]].map(([m,d,v,A],E)=>{let T=s(l,m,d,v);return e.pix(T,w,{G:[E%2?11571440:10514656,1],D:[3807836,1]},{k:A,d:2.6*A,veil:1}),{q:T,x:m,y:d,z:v}});n.veilO=.78;let S=e.v3(0,0,0);c.push((m,d)=>M.forEach((v,A)=>{let E=d*.8+A*2.1,T=n.gather*.55,L=n.burst;A||e.at(o,1,0,-26,S),v.q.position.set(e.lerp(v.x+Math.sin(E)*3,S.x,T)+L*(26+A*7),e.lerp(v.y+Math.cos(E*.8)*3,S.y,T)*(1-L*.5),e.lerp(v.z+Math.sin(E*1.6)*2.6,S.z,T)+(30-v.z)*L*.5),v.q.rotation.set(Math.sin(E)*.14,0,Math.sin(E*.7)*.45)}))},"Shadow Monarch"(n,e){n.headCol=y=>{let w=y>>16,M=y>>8&255,S=y&255,m=(w+M+S)/3;return Math.max(w,M,S)-Math.min(w,M,S)<26&&m>46&&m<182?m>150?7106170:m>120?3421503:2368814:y};let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,live:c}=e,u=2105644,h=3027006,f=11542058,p=8262688,_=15251514;e.eyes(13639728,16732256),Yn(e,u),i(r,[[1.2,5.6,12.6,f,5.1,0,20.6],[1.3,.8,12.6,p,5.3,0,20.6],[1.5,4,3.6,15789284,5.4,0,28],[1.7,2.4,2.2,14209224,5.6,0,25.8],[1.4,2,13,h,5.3,3.8,21],[1.4,2,13,h,5.3,-3.8,21]]);for(let y=0;y<4;y++)t(r,.8,1,1,_,6.1,1.4,24-y*2.6);i(r,[[1.4,11,1.2,_,6,0,30],[1.8,2.6,2.6,_,6.6,0,29.6],[.6,1.4,1.4,13639728,7.6,0,29.6,1]]),cn(e,y=>i(y,[[6,5.4,9,2500660,0,0,-5],[8.4,6.2,3,1052696,1.2,0,-11.6],[2,5,1,3816522,4.6,0,-10.4]]));for(let y of[1,-1]){let w=s(r,-1,y*10,29,y*-.42,0,y*-.22);i(w,[[12,1.5,9,u,0,0,3.4],[10.6,.8,8,f,.4,y*-1.1,3.6],[6,1.5,4,u,-2.6,0,9],[5,.8,3.4,f,-2.4,y*-1.1,8.8],[2,1.8,3,u,5.4,0,6.6]])}i(r,[[1.5,20,9,u,-10.2,0,33],[.8,18.6,8,f,-9.2,0,33]]),e.cape(r,{x:-8.4,z:30,len:27,w:22,w2:31,c:u,c2:1842471,lin:f,folds:1316125,n:6,wrap:6,rag:.8,rest:.05}),qt(e,y=>{e.arm(y,u,15789284),i(y,[[5,5,1.4,15789284,0,0,-11.4],[4.8,4.8,1,h,0,0,-10],[.8,1,1,_,2.6,0,-10]])}),e.stance([.45,-1],[-.2,-.35]);let b=e.grip(l,{x:2,carry:[-1.12,-.36,0],strike:"blade",reach:33}),g=2892352,x=4864112;i(b,[[1.9,1.9,6,3811920,0,0,2],[2.6,2.6,1.8,x,0,0,5.6],[2.2,9,1.6,x,0,0,-1.6],[2,2,3,x,0,4.4,-3],[2,2,3,x,0,-4.4,-3],[1.5,4,25,g,0,0,-15],[1.7,1,24,11029232,0,.2,-14.6,1],[1.5,3,3.4,g,0,0,-29],[1.5,1.6,3,x,0,0,-32],[1.5,2,2,g,0,2.6,-9],[1.5,2,2,g,0,-2.6,-14],[1.5,2,2,g,0,2.6,-20],[1.3,.7,25,8022184,.1,-2,-15]]);{let y=[[0,0],[16,24],[44,37],[64,13],[54,-8],[46,-2],[38,-16],[28,-8],[18,-20],[10,-10]],w=.72,M=1.9,S=22,m=(A,E)=>{let T=!1;for(let L=0,F=9;L<10;F=L++){let[P,U]=y[L],[V,z]=y[F];U>E!=z>E&&A<(V-P)*(E-U)/(z-U)+P&&(T=!T)}return T},d=(A,E)=>[[44,37],[64,13],[38,-16],[18,-20]].some(([T,L])=>{let F=Math.max(0,Math.min(1,(A*T+E*L)/(T*T+L*L)));return Math.hypot(A-T*F,E-L*F)<2.4}),v=[1,-1].map(A=>{let E=s(r,-9.4,A*3,28),T=s(E,0,A*S,0);for(let L=-15;L<28;L+=M){let F=null,P=()=>{if(!F)return;let U=F.n*M,V=F.y>=S;t(V?T:E,F.c===1?1.7:1,U+.1,M+.1,F.c===1?10099248:L<-2?4657182:3082259,0,A*(F.y+U/2-(V?S:0)),L),F=null};for(let U=1;U<48;U+=M){let V=(U+M/2)/w,z=L/w,X=m(V,z),N=X&&d(V,z)?1:0;F&&(!X||N!==F.c||F.y<S&&U>=S)&&P(),X&&(F?F.n++:F={y:U,n:1,c:N})}P()}return E.visible=!1,{a:E,b:T,s:A}});c.push((A,E)=>v.forEach(T=>{if(T.a.visible=!!A.bat,!A.bat)return;let L=A.still?.2:Math.sin(E*9),F=A.still?0:Math.sin(E*9-.9);T.a.rotation.set(T.s*(.12+L*.42),0,T.s*(.34-L*.12)),T.b.rotation.set(T.s*(-.1+F*.5),0,T.s*.22)}))}e.motes(o,18,(y,w,M)=>{let S=e.fr(w*.7+y/18),m=y*2.4+w*1.6;M.x=3+Math.cos(m)*(1+S*3.4),M.y=Math.sin(m)*(1+S*3.4),M.z=-17.5-S*15,M.s=3.2*(1-S)+.5,M.c=S<.25?10115808:y%3?2759228:4861040})},Puppeteer(n,e){let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=3419188,f=2367272,p=4997192,_=10506456,b=13668607,g=3815492;e.eyes(10506456,12615920),Yn(e,h),i(r,[[1.2,5.4,13,5913644,5.2,0,20],[1.4,3.6,3.4,9058976,5.8,0,27],[1.6,2,2.4,b,6,0,25.2]]);for(let v=0;v<4;v++)t(r,.8,1,1,15245376,6,0,23-v*2.2);for(let v of[1,-1])i(r,[[1.8,2.6,13,p,5.4,v*4,21],[2,4,3.4,p,5.2,v*4.6,27.6]]);let x=[1,-1].map(v=>{let A=s(r,-1,v*4.4,14,0,0,0);return i(A,[[11,6.4,7,h,-.2,v*.9,-3.2],[9,6.2,5,f,-1.6,v*1,-8.6],[2.2,5,3,h,-5,v*1,-12],[.8,1.4,9,p,5.6,v*-2,-4.4]]),A});u.push((v,A)=>x.forEach((E,T)=>{let L=T?n.legR:n.legL;E.rotation.y=Math.max(-.12,L.rotation.y*.5)+n.flow*.14+Math.sin(A*2+T)*.02,E.rotation.x=-(n.swS||0)*.3})),cn(e,v=>i(v,[[5.9,5.3,9,3159624,0,0,-5],[8.2,6,2.8,1315868,1.2,0,-11.6]])),qt(e,v=>{e.arm(v,h,15789284),i(v,[[5.4,5.4,2.4,p,0,0,-9.6],[4.6,4.6,1,15789284,0,0,-11.4]])});let y=s(a,-1.4,0,17,.05,-.06,0);i(y,[[26,27,1.8,g,0,0,0],[27,24,1.2,2894388,0,0,-.6],[17,17.6,13,g,0,0,7],[17.6,18.2,3.2,9058976,0,0,2.4],[18.2,18.8,1.2,g,0,0,13.4],[1,3,10,5657702,8.7,4,8]]),e.stance([1.28,-.42],[-1.28,-.42]);let w=8017464,M=[1,-1].map(v=>{let A=e.grip(v>0?o:l,{up:1,x:0,z:-15.4,strike:"keep",carry:[0,0,v*.3]});i(A,[[9,1.2,1.2,w,0,0,-1],[1.2,8,1.2,w,0,0,-1.2],[1.6,1.6,1.6,14263872,0,0,-1]]);let E=s(c,0,0,0),T=s(E,0,0,0),L=2499630;e.pix(T,[" KKKKK ","KKKKKKK","KWKKKWK","KWKKKWK","KKKKKKK","KWKWKWK"," KWWWK "],{K:L,W:[16047359,1]},{k:1.15,d:6.4,x:0,z:13.4}),i(T,[[4,5,6,3420220,0,0,6],[.6,1.4,4,_,2.2,0,6.6,1]]);let F=[[0,3.4,8.4],[0,-3.4,8.4],[0,1.5,3],[0,-1.5,3]].map(([P,U,V],z)=>{let X=s(T,P,U,V);return i(X,[[1.7,1.7,z<2?5.4:4.6,L,0,0,-2.2],[2.2,2.2,1.6,z<2?L:1315868,.3,0,z<2?-5.4:-4.8]]),X});return{s:v,bar:A,q:E,bo:T,li:F}}),S=e.ropes(8,12611839,1),m=e.v3(0,0,0),d=e.v3(0,0,0);u.push((v,A)=>M.forEach((E,T)=>{e.at(E.bar,0,0,-1.6,m);let L=Math.max(1,m.z-31),F=A*2.6+T*1.9;E.q.position.set(m.x+3+n.burst*17,m.y+E.s*1.5*(1-n.burst),L+Math.abs(Math.sin(F))*2.4+n.burst*9),E.q.rotation.z=Math.sin(F*.5)*.4,E.bo.rotation.x=Math.sin(F)*.12,E.li[0].rotation.x=1.5+Math.sin(F)*.7,E.li[1].rotation.x=-1.5+Math.sin(F+1)*.7,E.li[2].rotation.y=Math.sin(F)*.8,E.li[3].rotation.y=-Math.sin(F)*.8,E.q.visible=E.bar.visible,[[0,0,17,0,0],[0,0,9,4,0],[0,0,9,-4,1],[0,0,3,0,2]].forEach((P,U)=>{e.at(E.bar,U===0?4:U===3?-4:0,U===1?3.6:U===2?-3.6:0,-1.6,m),U===0?e.at(E.bo,0,0,17.4,d):U===3?e.at(E.li[2],0,0,-2,d):e.at(E.li[U-1],0,0,-5,d),E.bar.visible?S.set(T*4+U,m,d,.5):S.set(T*4+U,m,m,.01)})}))},"Void Empress"(n,e){let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=3420234,f=2367802,p=5393522,_=10123984,b=1578e4;e.eyes(10506456,12615920),i(r,[[8.6,11.4,9,h,0,0,23.4],[7.6,9.4,5,f,0,0,17],[1.2,6,4,b,4,0,27.4],[1.4,9.4,1.2,_,4.2,0,25],[1.2,1,8,_,4.4,0,20.6],[1.2,1.2,6,p,4.2,3,20.6],[1.2,1.2,6,p,4.2,-3,20.6],[8.6,10.4,1.4,_,0,0,14.6]]),e.robe({c:h,d:f,e:p,z:14.4,len:13.8,a:[9.6,12],b:[20,25],n:4,f:4472418,fw:5,fe:_,hem:6970520});for(let M of[1,-1]){let S=s(r,0,M*7.6,27.6);for(let m=0;m<5;m++)t(S,2.2,1.6,7.4-m*.7,m%2?6977704:5002884,3.4-m*2.2,M*(1.4+m*.2),2.6,0,M*-(.62+m*.08),(m-2)*.16);for(let m=0;m<4;m++)t(S,2,1.4,5,m%2?5002884:8293564,2.6-m*2,M*3.6,1,0,M*-1.05)}qt(e,M=>{e.arm(M,h,b),i(M,[[4.8,4.8,1,_,0,0,-11.4],[4.7,1.2,9,p,0,0,-6]])});let g=s(a,-.4,0,16.4),x=8027796,y=11054276;i(g,[[20.6,21,2.6,x,0,0,0],[21,21.4,.9,y,0,0,1.2],[1.4,3.4,3.6,13648064,10.6,0,.8,1],[1.6,1.4,1.6,16761076,10.9,0,1.4,1]]);for(let[M,S,m,d]of[[9.6,0,13,2.6],[9,4.8,9.6,2.2],[9,-4.8,9.6,2.2],[7,9,11,2.2],[7,-9,11,2.2],[0,10,8,2.2],[0,-10,8,2.2],[-8,8,9,2.2],[-8,-8,9,2.2],[-10,0,9,2.4]])i(g,[[d,d,m*.55,x,M,S,1.2+m*.27],[d*.66,d*.66,m*.36,y,M*1.02,S*1.02,1.2+m*.7],[d*.36,d*.36,m*.2,15001848,M*1.04,S*1.04,1.2+m*.95]]);e.stance([.62,-1.02],[-.62,-1.02]);let w=[[3,23,38,1],[3,-23,38,1],[6,19,13,.68],[6,-19,13,.68]].map(([M,S,m,d],v)=>{let A=s(c,M,S,m),E=s(A,0,0,0);return vi(e,E,2.4*d,8005856,0,0,0,1),vi(e,E,1.2*d,14723327,0,0,.2*d,1),e.flame(A,0,0,-2.2*d,{n:22,r:3.8*d,h:22*d,s:2.6*d,sp:1.5+v*.13,cols:[14192895,11821311,9451760,7085776,4853920,2754664]}),e.flame(A,0,0,-1.2*d,{n:9,r:1.6*d,h:11*d,s:1.9*d,sp:2.3,cols:[16047359,13668607,11030776]}),e.motes(A,8,(T,L,F)=>{let P=e.fr(L*(.45+T*.04)+T/8+v*.3),U=T*2.4+v;F.x=Math.cos(U)*(2+P*6)*d,F.y=Math.sin(U)*(2+P*6)*d+Math.sin(L*5+T)*1.6*d,F.z=(8+P*26)*d,F.s=(1.3-P*1)*d+.2,F.c=P<.3?15251711:T%2?10504440:7348440}),{q:A,r:E,x:M,y:S,z:m}});u.push((M,S)=>{let m=M.atk||M.anim==="cast"?1.25:1;w.forEach((d,v)=>{let A=Math.max(n.gather*.8,n.burst*.9);d.q.position.set(e.lerp(d.x,20,A)+n.burst*16,e.lerp(d.y*(.96+.04*m),d.y*.62,A),e.lerp(d.z+Math.sin(S*1.4+v*1.6)*1.8,v<2?30:17,A)),d.q.scale.setScalar(m+Math.sin(S*3+v)*.04+n.burst*.25),d.r.scale.setScalar(1+Math.sin(S*9+v*1.7)*.12)})})},"Plague Doctor"(n,e){n.tone=[.9,.9];let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,live:c}=e,u=4604728,h=3157542,f=6183498,p=14997684,_=3486510,b=4911216;e.eyes(3852378,7399568),Yn(e,u),i(r,[[1,1.2,13,h,5.2,0,21]]);for(let w=0;w<3;w++)t(r,.8,1.2,1.2,11046992,5.8,1.8,22-w*3);hs(e,u,h,{w:21,q:13.4}),i(r,[[11,17,3,f,0,0,29.6],[14,22,1.2,f,0,0,23.8]]),Tn(e,6965806,14.8,{buckle:12633292}),i(r,[[5,4,6,6965806,2,8.6,11.8],[5.4,4.4,1.6,9069632,2,8.6,14.2],[1,1.6,1.6,14263872,4.8,8.6,12.6],[3,3,3.4,9069632,4.8,5,12]]),e.robe({c:u,d:h,e:f,z:14,len:9,a:[11.4,14.8],b:[14.4,18.4],n:2,rag:3,f:h,fw:3.4}),cn(e,w=>i(w,[[5.8,5.2,6,3420714,0,0,-3.4]])),zl(e,6965806,4862494),qt(e,w=>{e.arm(w,u,4862494),i(w,[[5.6,5.6,1.6,h,0,0,-8.4],[5,5,4.4,6965806,0,0,-11],[5.4,5.4,1,9069632,0,0,-9.4]])});for(let w=0;w<9;w++){let M=6.6-w*.62,S=6.2-w*.52,m=10.4+w*1.75,d=6-w*w*.085;if(i(a,[[2.1,M,S,w>6?11048298:w%3===2?13944476:p,m,0,d],[2.1,.7,S+.3,11838586,m,0,d]]),w&&w<8&&w%2)for(let v of[1,-1])t(a,.8,.5,1,8023114,m,v*(M/2+.1),d-.6)}for(let w of[1,-1])i(a,[[2,6,6,2762786,9.2,w*5,9],[1.6,4,4,3124812,10,w*5,9,1],[1,1.8,1.8,13172692,10.6,w*5+.7,9.6,1],[15,1.2,1.8,4862494,1.6,w*10,8]]);let g=s(a,-.6,0,15.8,.03,-.04,0);i(g,[[27,28,1.8,_,0,0,0],[17.4,18,9.4,_,0,0,5],[18,18.6,2.6,6969922,0,0,2.2],[18,18.6,1,2499615,0,0,9.6],[1.2,3.6,3,14263872,9.2,0,2.4],[1.4,1.8,1.4,6969922,9.4,0,2.4]]),e.stance([.3,-.98],[-.35,-.95]);let x=e.grip(l,{up:1,x:2,z:-15,strike:"blade"});i(x,[[2,2,7,13692120,0,0,1],[2.8,2.8,1,15269872,0,0,4.6],[6.4,6.4,6,3124812,0,0,-5.2,1],[7.4,5,4,b,0,0,-5.4,1],[5,7.4,4,b,0,0,-5.4,1],[5,5,1,11599808,0,0,-2.2,1],[1,1.8,2,15794164,3.6,1.2,-4,1]]),e.motes(x,8,(w,M,S)=>{let m=e.fr(M*.6+w/8);S.x=Math.sin(m*7+w)*1.8,S.y=Math.cos(m*6+w)*2.4,S.z=6+m*12,S.s=2*(1-m)+.4,S.c=w%2?7401616:3124812});let y=e.grip(o,{x:2.4,z:-15.4,carry:[0,1.2,0],strike:"blade"});i(y,[[2.6,2.6,8,12643536,0,0,-2],[2.8,2.8,4.4,3852378,0,0,-3.6,1],[3.4,3.4,1,10134190,0,0,2.2],[1,1,4,10134190,0,0,4.4],[3.2,3.2,1,10134190,0,0,6.4],[1.6,1.6,1.4,10134190,0,0,-6.8],[.7,.7,6,14739184,0,0,-10]])},"Mad Scientist"(n,e){let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=14999768,f=12367530,p=3420730,_=5941472,b=11593983,g=15777840,x=12088378,y=9344414;e.eyes(7329535,10151167),Yn(e,4867408),i(r,[[1.2,4,12,15261904,4.9,0,21.4],[1.4,1.8,9,3824266,5.4,0,21.6],[1.4,2.8,2,3824266,5.4,0,26.6]]);for(let P of[1,-1])i(r,[[11.4,4.4,16.4,h,0,P*5.6,21],[1.6,2.8,9,16052972,5.9,P*3.9,24.6],[1,3,3,f,6,P*5.4,17]]);i(r,[[1.4,14.4,16.4,h,-5.6,0,21]]);let w=[1,-1].map(P=>{let U=s(r,0,P*4.6,13.6);return i(U,[[11.8,5.6,9.4,h,0,P*1,-4.2],[11.9,5.8,1.2,f,0,P*1,-8.4],[1,1,9,f,5.9,P*-1.4,-4.2],[1,3,2.6,f,6,P*1.4,-2]]),U}),M=s(r,-5.4,0,13.6);i(M,[[1.6,9,9.4,h,0,0,-4.2],[1.8,1,9.4,f,-.1,0,-4.2]]),u.push((P,U)=>{w.forEach((V,z)=>{let X=z?n.legR:n.legL;V.rotation.y=X.rotation.y*.45+n.flow*.1,V.rotation.x=(z?-1:1)*(.06+n.flow*.08+Math.sin(U*2+z)*.015)-(n.swS||0)*.25}),M.rotation.y=n.flow*.35+Math.sin(U*1.8)*.03,M.rotation.x=-(n.swS||0)*.3}),cn(e,P=>i(P,[[5.9,5.3,9,p,0,0,-5],[8.2,6,2.8,2761760,1.2,0,-11.6]])),qt(e,P=>{e.arm(P,h,6965806),i(P,[[5.2,5.2,1.4,f,0,0,-9.6],[4.8,4.8,3.4,6965806,0,0,-11.8]])});for(let[P,U,V,z,X,N,H,J]of[[-2,0,17.4,20,20,4,0,0],[-8.6,0,9,5,21,15,0,0],[2,0,20,8,10,7,0,-.3],[-3,5,21,7,6,9,-.35,-.5],[-3,-5,21,7,6,9,.35,-.5],[-8,0,21,7,8,9,0,-.8],[-9,7,17,6,6,10,-.7,-.7],[-9,-7,17,6,6,10,.7,-.7],[-5,10.6,14,8,5,9,-.8,-.2],[-5,-10.6,14,8,5,9,.8,-.2],[-8,11,8,6,4,8,-1,-.3],[-8,-11,8,6,4,8,1,-.3],[6,5.6,18.6,5,5,5,-.4,.1],[6,-5.6,18.6,5,5,5,.4,.1],[-12,0,13,5,10,9,0,-1]])t(a,z,X,N,(Math.abs(U)+V|0)%3?y:11844290,P,U,V,0,H,J);for(let P of[1,-1])i(a,[[2,5.8,5.8,4864552,9.4,P*4.4,7],[1.4,4,4,_,10.4,P*4.4,7,1],[1,1.4,1.6,15794175,10.9,P*4.4+.8,8,1]]);i(a,[[1.4,3,1.2,4864552,10,0,7]]),i(r,[[5,13,12,5591116,-9,0,22],[1,11,3,3814964,-11.6,0,19],[.8,2,1.6,16732224,-11.9,3,19.2,1],[.8,2,1.6,5308272,-11.9,-3,19.2,1]]);for(let P of[1,-1]){for(let U=0;U<4;U++)t(r,4.4,4.4,1.2,U%2?x:14193740,-9.4,P*4.6,29+U*1.7);i(r,[[2,2,9,3814964,-9.4,P*4.6,31]]),vi(e,r,2.6,b,-9.4,P*4.6,38,1)}e.stance([-.52,-1.1,0],[-.16,-1.02,0]);let S=e.grip(l,{up:1,strike:"blade",x:2,z:-13,carry:[-.5,-1.42,0],reach:24});i(S,[[4.4,4,11,_,0,0,-4],[4.8,2.4,12,3828376,.2,0,-3],[2.6,2.8,5,6965806,-3.2,0,1],[3.4,3.4,4,3817032,0,0,4],[2.8,2.8,12,6975608,0,0,-14],[1.4,1.4,8,b,2.4,0,-5,1]]);for(let P=0;P<4;P++)t(S,5.4,5.4,1.5,g,0,0,-10.6-P*2.5);i(S,[[4,4,2,16773280,0,0,-20.6,1],[2.4,2.4,2,16777215,0,0,-22,1]]),e.motes(S,8,(P,U,V)=>{let z=1+n.gather*.8+n.burst*3.4,X=e.fr(U*(3.2+n.gather*3)+P/8),N=P*2.4;V.x=Math.cos(N)*X*4.4*z,V.y=Math.sin(N)*X*4.4*z,V.z=-22.6-X*3*z,V.s=1.5*(1-X)*z,V.c=P%2?16769120:16775376});let m=e.ropes(22,9100543,1),d=e.ropes(7,2763828,0),v=e.v3(0,0,0),A=e.v3(0,0,0),E=e.v3(0,0,0),T=[e.v3(0,0,0),e.v3(0,0,0)],L=[[-9.4,4.6,38],[-9.4,-4.6,38]],F=(P,U,V,z,X,N,H)=>{T[0].copy(V);for(let J=0;J<U;J++){let de=(J+1)/U,fe=Math.floor(X*14)+J*7+N*31,q=J===U-1?0:H;T[1].copy(V).lerp(z,de),T[1].x+=(e.rnd(fe)-.5)*q,T[1].y+=(e.rnd(fe+5)-.5)*q,T[1].z+=(e.rnd(fe+9)-.5)*q,m.set(P+J,T[0],T[1],.8),T[0].copy(T[1])}};u.push((P,U)=>{let V=Math.floor(U*14),z=X=>e.rnd(V+X*17)>.25;e.at(r,...L[0],v),e.at(r,...L[1],A),F(0,6,v,A,U,0,5);for(let X=0;X<2;X++){e.at(r,...L[X],v);let N=Math.floor(U*5)+X*9;if(E.set(v.x+(e.rnd(N)-.3)*12,v.y+(X?-1:1)*(8+e.rnd(N+3)*9),v.z-6+e.rnd(N+6)*16),z(X))F(6+X*8,8,v,E,U,X+1,5);else for(let H=0;H<8;H++)m.set(6+X*8+H,v,v,.01)}if(e.at(r,-7,-6.6,18,v),e.at(S,0,0,5.4,A),S.visible){T[0].copy(v);for(let X=0;X<7;X++){let N=(X+1)/7;T[1].copy(v).lerp(A,N),T[1].z-=Math.sin(N*Math.PI)*6,T[1].y-=Math.sin(N*Math.PI)*7,d.set(X,T[0],T[1],1.3),T[0].copy(T[1])}}else for(let X=0;X<7;X++)d.set(X,v,v,.01)})},"Demon Knight"(n,e){let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,live:c}=e,u=3947076,h=5591646,f=2499628,p=16742944,_=16760912,b=11035182;e.eyes(16747050,16760928);for(let[y,w]of[[o,10.6],[l,-10.6]])y.position.y=w;i(r,[[10.6,15,15,u,0,0,21],[2,13,7.6,h,5.2,0,24.4],[2.4,1,7.6,b,5.4,0,24.4],[1.6,10,1,b,5.8,0,20.6],[1.8,.8,4,p,6.4,3.6,25,1,.4],[1.8,.8,3,p,6.4,4.8,23,1,-.6],[1.8,.8,5,p,6.4,-4,24.4,1,-.35],[1.8,.8,3,_,6.5,-3,22.6,1,.7],[1.8,9,2.2,h,4.8,0,18.4],[1.8,8,2.2,f,4.8,0,16]]),i(r,[[1.8,13,10,h,-5.4,0,23.6],[2,1,7,p,-5.6,0,24,1,.2],[2,.8,4,p,-5.6,3,22,1,-.5]]),Tn(e,f,13.8,{w:16,buckle:b}),i(r,[[1.2,2,1.6,p,6.6,0,13.8,1]]);for(let y of[1,-1]){let w=s(r,0,y*5,12.6);i(w,[[11.6,6,4.6,h,0,y*1,-2],[11.8,6.2,1,b,0,y*1,-4.4],[10.6,5.4,3,u,0,y*1,-5.8]]),c.push(()=>{w.rotation.y=(y>0?n.legL:n.legR).rotation.y*.55,w.rotation.x=y*.06})}let g=s(r,6.4,0,12.6);i(g,[[1.2,4.6,8,6036504,0,0,-4],[1.3,2,2.4,6036504,0,0,-8.6]]),c.push(()=>{g.rotation.y=-Math.abs(n.legL.rotation.y)*.6}),cn(e,y=>i(y,[[7,6.4,5,u,.2,0,-3],[8,5.4,3.8,h,.8,0,-6.2],[8.4,2,2,b,1,0,-6.2],[7,6.4,4,u,.2,0,-9.2],[7.4,.8,3,p,.4,1.4,-9.2,1],[9.2,7,3,h,1.2,0,-11.6],[9.4,7.2,.8,b,1.2,0,-12.7]])),qt(e,(y,w)=>{e.arm(y,f,h,{w:5}),i(y,[[6.4,6.4,5,u,0,0,-8.8],[6.8,6.8,1,b,0,0,-6.6],[6.8,6.8,1,b,0,0,-11],[.8,1,4,p,3.4,.8,-8.8,1],[11,10.4,4.6,h,0,w*1.6,0],[9.6,9,2.4,u,0,w*1.8,3],[6.4,6,1.6,h,0,w*2,4.8],[11.4,10.8,1.2,b,0,w*1.6,-2.4],[1,.9,4.4,p,5.4,w*1.6,1,1,w*.5],[1,.9,3,_,5.5,w*3.4,.4,1,w*-.5]]),e.flame(y,-.6,w*2.4,5,{n:16,r:4.2,h:13,s:3.6,dy:w*.12})});for(let y of[1,-1]){let w=s(a,-.6,y*10.2,12,y*-.95,0,0);for(let M=0;M<7;M++){let S=5.4-M*.66;t(w,S,S,3.8,M<2?6964784:M<5?10120262:14203020,0,0,1.6),M<6&&t(w,S+.4,S+.4,.6,5913126,0,0,3),w=s(w,0,0,3.2,y*(M<1?-.1:M<4?.42:.06),-.03,0)}}i(a,[[2,20.8,1.4,b,9.4,0,13.4],[2,1.4,9,b,10,0,15.6]]),e.stance([.2,-.25],[-.25,-.4]);let x=e.grip(l,{x:2,carry:[-1.1,-.4,0],strike:"blade",reach:31});i(x,[[2.2,2.2,7,4862494,0,0,2.4],[3.2,3.2,2,b,0,0,6.6],[2.6,11,2,h,0,0,-1.8],[2.8,2,3.4,b,0,5.4,-2.4],[2.8,2,3.4,b,0,-5.4,-2.4],[1.8,5,24,15751704,0,0,-14.6,1],[2,2.6,24,16756800,0,0,-14.2,1],[2.1,1,20,16773296,0,0,-13,1],[1.8,3.4,3,16747050,0,0,-27.6,1],[1.8,1.6,2.6,16765040,0,0,-30,1]]),e.motes(x,22,(y,w,M)=>{let S=e.fr(w*1.6+y/22+e.rnd(y)*.3),m=-4-e.rnd(y+3)*24;M.x=Math.sin(y*3+w*4)*1.2,M.y=2+S*7,M.z=m-S*2,M.s=3.2*(1-S)*(.5+e.rnd(y+8)*.6)+.3,M.c=S<.3?16769152:S<.65?16748592:14170648})},"Gravity Weaver"(n,e){n.tone=[.82,.8];let{p:t,A:i,g:s,I:r,L:a,R:o,aura:l,live:c}=e,u=4600418,h=3022918,f=6703758,p=10510576,_=14729471,b=14198920;e.eyes(11563263,13672703),n.clear(n.legL,n.legR),Yn(e,u),i(r,[[1,4.6,14,h,5.1,0,21],[1.2,.8,14,p,5.4,2.6,21,1],[1.2,.8,14,p,5.4,-2.6,21,1],[1.8,3,3,15259903,6.2,0,24.6,1],[1.6,4.4,1.2,14263872,6,0,27],[1.6,1.4,3,14263872,6.1,0,27.6]]),hs(e,5586296,f,{w:22,q:13.4}),Tn(e,9075352,15.2),e.robe({c:u,d:h,e:f,z:15,len:17,a:[11.4,14.8],b:[17,23],n:4,f:h,fw:5,fe:p,feg:1,hem:f,rag:2.4}),e.hood(u,f,{d:h}),qt(e,y=>{e.arm(y,u,b),e.sleeve(y,u,{w:9.4,e:p,g:1}),i(y,[[7,7,3,h,0,0,-9]])}),e.stance([.72,-1.02],[-.72,-1.02]);let g=[];for(let y=0;y<8;y++){let w=s(l,0,0,0),M=1.6+e.rnd(y+2)*2.8;i(w,[[M*1.3,M,M,8022648,0,0,0],[M,M*1.3,M*.7,6049374,0,0,-.2],[M*.8,M*.8,M*1.3,9338506,0,0,0]]),g.push({q:w,a:y*.785,r:21+e.rnd(y)*6,z:8+e.rnd(y+7)*42})}let x=[[4,25,38,14718010,16760928,10510576,-.5],[4,-25,38,5929688,10537215,14708896,.45]].map(([y,w,M,S,m,d,v])=>{let A=s(l,y,w,M,v,0,0),E=s(A,0,0,0,0,.42,0);vi(e,A,3,S,0,0,0,1),i(A,[[1,2,2,m,2.8,.6,1,1]]);for(let T=0;T<22;T++){let L=T*Math.PI/11;t(E,1.2,2.7,1.2,T%5?d:16777215,Math.sin(L)*4.6,Math.cos(L)*8.6,0,1,0,0,Math.atan2(-Math.sin(L)*8.6,-Math.cos(L)*4.6)+Math.PI/2)}return{q:A,o:E,y:w,z:M,k:v}});c.push((y,w)=>{!y.dead&&!(y.dash>=0)&&(n.root.position.z+=(5+Math.sin(w*1.8)*1.4)*(y.size||1.55)),g.forEach((M,S)=>{let m=M.a+w*.35+n.gather*1.2,d=n.burst,v=n.gather*(1-d);M.q.position.set(Math.cos(m)*M.r*(.7-.3*v)*(1-d*.5)+d*34+v*10,Math.sin(m)*M.r*(1-.5*Math.max(v,d)),e.lerp(e.lerp(M.z+Math.sin(w*1.1+S)*2.4,60+S%3*4,v),30+S%4*3,d)),M.q.rotation.set(w*.6+S,w*.4+S,0)}),x.forEach((M,S)=>{M.q.position.z=M.z+Math.sin(w*1.3+S*2)*1.8,M.q.rotation.x=M.k+Math.sin(w*.7+S)*.1,M.o.rotation.x=Math.sin(w*.9+S)*.18})}),e.motes(l,12,(y,w,M)=>{let S=e.fr(w*.4+y/12),m=y*2.4+w*.6;M.x=Math.cos(m)*(6+y%3*3),M.y=Math.sin(m)*(8+y%4*3),M.z=-4+S*16,M.s=1.6*(1-S)+.3,M.c=y%3?p:_})},"Mecha Tyrant"(n,e){n.tone=[.64,.62];let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,live:c}=e,u=10131084,h=7105124,f=10115636,p=3948100,_=16725028,b=16752768;e.eyes(16719904,16732224),n.clear(o,l,n.legL,n.legR),o.position.set(0,14,28),l.position.set(0,-14,28),n.legL.position.y=5.2,n.legR.position.y=-5.2,i(r,[[13,20,10,u,0,0,25],[13.6,1,10.4,h,0,0,25],[2,8,7.6,u,6.6,5.2,25.6],[2,8,7.6,u,6.6,-5.2,25.6],[2.3,2.6,2.2,f,6.7,6,23.4],[2.3,1.6,3,f,6.7,-7,27],[2.3,1,1,p,6.8,2.4,28.4],[2.3,1,1,p,6.8,-2.4,28.4],[10,12,7,p,0,0,17.6],[12,15.6,4,u,0,0,13.2],[12.4,4,2.4,f,0,4.6,12.6],[14,11,3,h,0,0,30.6]]);for(let x=0;x<4;x++)t(r,1.2,8.6-x*1,1.1,x%2?b:_,5.2,0,20.8-x*1.8,1);vi(e,r,2.6,_,6.4,0,24.4,1),i(r,[[1.8,6.6,1,p,7.4,0,27.4],[1.8,6.6,1,p,7.4,0,21.4],[1.8,1,6.6,p,7.4,3.2,24.4],[1.8,1,6.6,p,7.4,-3.2,24.4]]);for(let x of[1,-1])i(r,[[2,2,8,12104874,1,x*6.6,18],[2.8,2.8,3,p,1,x*6.6,20.4]]);i(r,[[4.6,4.6,12,h,-5.6,8,35],[5.4,5.4,2,p,-5.6,8,41],[5,5,1.2,f,-5.6,8,36],[9,14,9,h,-8.6,0,25],[1,10,1,_,-13.2,0,27,1],[1,10,1,_,-13.2,0,24.6,1]]),e.motes(r,10,(x,y,w)=>{let M=e.fr(y*.6+x/10);w.x=-5.6-M*8+Math.sin(x*2+y)*1.4,w.y=8+Math.cos(x*3)*2*M,w.z=42+M*15,w.s=2+M*3.4*(1-M*.6),M>.8&&(w.s*=(1-M)*5),w.c=x%2?6052440:7828590}),i(a,[[2,16,3,h,9.4,0,11.6],[3,14,4,8289398,8.8,0,1.6],[1.4,10,1,p,10.6,0,2.2],[3.4,5,5,p,8.2,-4.4,7.2],[1.6,3.4,3.4,_,10.2,-4.4,7.2,1],[4,2,6,h,0,10.8,7],[4,2,6,h,0,-10.8,7],[1.2,1.2,7,p,-4,9.6,20],[1.8,1.8,1.8,_,-4,9.6,24,1]]),i(o,[[14,12,10,u,0,2.4,1.4],[11,9,2.4,u,0,2.6,7.4],[14.6,12.6,1.6,h,0,2.4,-3],[14.4,5,3.4,f,0,4,4],[2,2,5,h,3,5,9.6],[2,2,4,h,-3,5,9],[14.4,1.2,10,h,0,-1,1.4],[6,6,5,p,0,1.4,-6],[2,2,6,12104874,3.4,1.4,-6],[11,11,9,u,.6,1.8,-13.4],[11.6,11.6,1.6,f,.6,1.8,-9.8],[10.6,10.8,7,h,1.2,1.8,-20.6],[1,9.6,1,p,6.7,1.8,-19]]);for(let x=0;x<4;x++)t(o,3,2.2,4.4,u,6,-2.2+x*2.7,-22);i(o,[[4,3,4,u,3,-4.4,-19.4]]),i(l,[[12,10.6,9,u,0,-1.8,1],[9,8,2,u,0,-2,6.4],[12.6,11.2,1.4,h,0,-1.8,-3],[12.4,4,2.6,f,0,-3,-1],[1.8,1.8,5,13157562,2,-3,9],[1.8,1.8,4,13157562,-2,-4,8.4],[5.4,5.4,6,p,0,-1.2,-6],[1.8,1.8,6,12104874,-3,-1.2,-6],[8.6,8.6,6.4,u,0,-1.2,-11.6],[9,9,1.2,f,0,-1.2,-9.4],[6.4,6.4,3,p,.4,-1.2,-15.6]]),vi(e,l,2.8,_,2.2,-1.2,-17,1);let g=[1,-1].map(x=>{let y=s(l,1,-1.2+x*3.6,-16);return i(y,[[3.6,2.8,5,h,0,x*1.4,-2],[3.2,2.6,5,u,.4,x*2.6,-6.4],[2.8,2.4,4,u,.8,x*1.4,-10],[2.2,2,3,14210250,1,x*-.6,-12.4]]),y});g.push((x=>(i(x,[[3,3,5,h,1.6,0,-2],[2.6,2.8,4,u,2.6,0,-6],[2.2,2,3,14210250,1.6,0,-9]]),x))(s(l,3.6,-1.2,-16))),c.push((x,y)=>{let w=x.anim==="attack"?.5-Math.sin(Math.min(1,x.q||0)*Math.PI)*.75:Math.sin(y*1.6)*.12+.1;g[0].rotation.x=w,g[1].rotation.x=-w,g[2].rotation.y=-w}),cn(e,(x,y)=>i(x,[[9,8,5.4,u,0,0,-2],[6,5.4,2.4,p,0,0,-5.6],[2,2,5,12104874,-3.6,0,-6],[10,8.4,5.6,u,0,0,-8.8],[10.4,3.4,2.4,f,0,y*2,-8],[10.2,1,5.6,h,0,0,-8.8],[12.4,9.6,3,h,1.4,0,-11.8],[3,9.8,1.6,u,6.6,0,-11.6]])),e.stance([.2,-.18],[-.22,-.4])},"Chrono Thief"(n,e){n.tone=[.85,.82];let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=3290174,f=2237484,p=4737880,_=16765024,b=16051416;e.eyes(3852378,7401632),Yn(e,h),i(r,[[1,1.2,13,f,5.1,0,21],[2,15,3.4,f,3.4,0,29]]);for(let M=0;M<7;M++)t(r,1.4,2.6,2.8,6965806,5.4,-5.4+M*1.8,27.4-M*1.9,0,.78),M<4&&t(r,1.4,2.6,2.8,6965806,5.4,5.4-M*1.8,27.4-M*1.9,0,-.78);i(r,[[1.8,3.6,3.6,14263872,6.1,.2,21.4],[1.9,1.8,1.8,f,6.3,.2,21.4],[1.8,2.6,2.6,14263872,6,5,26.6]]),Tn(e,6965806,14.4,{buckle:14263872}),i(r,[[3,3.6,4,6965806,5,-5,13],[3.2,3.8,1.2,9069632,5,-5,14.8],[3,3.6,4,6965806,-1,7.6,12.6],[2,2.6,2.6,14263872,6,5,12.4],[1.4,1.4,1.4,b,7.2,5,12.4]]),cn(e,M=>i(M,[[6,5.4,6,2763830,0,0,-3.4],[6.2,5.6,1,4862494,0,0,-4]])),zl(e,6965806,4862494,{h:5.6}),qt(e,(M,S)=>{e.arm(M,h,6965806),i(M,[[5.6,5.6,2.6,p,0,0,-1.4]])}),i(o,[[6.6,6.6,6.4,14263872,0,0,-9.4],[7,7,1.2,11041320,0,0,-6.6],[7,7,1.2,11041320,0,0,-12],[1.2,3.4,3.4,7329535,3.6,0,-9.4,1],[1.4,1.2,1.2,15794175,3.8,.7,-8.6,1],[5.2,5.2,3.4,14263872,.2,0,-13.8],[3.4,1.6,3.4,15779944,0,3.8,-9.4],[2,2,2,11041320,-3.6,0,-9.4]]),i(l,[[5.4,5.4,4,4862494,0,0,-10],[5.7,5.7,1,14263872,0,0,-8.2]]);for(let M of[1,-1])i(a,[[2,5.8,5.8,9071156,9.6,M*4.4,7],[1.4,4,4,3124842,10.6,M*4.4,7,1],[1,1.6,1.6,13696992,11.1,M*4.4+.8,8,1],[14,1.2,2,4862494,2,M*10.2,7]]);i(a,[[1.4,20.4,6,2369070,9.7,0,1.6]]);let g=s(r,-9.4,11.4,33,0,0,0);Bl(e,g,8.6,3,11041320,0,0,0),Bl(e,g,7.6,3.6,14263872,0,0,0),Bl(e,g,6,4.2,b,0,0,0);for(let M=0;M<12;M++){let S=M*Math.PI/6;t(g,4.6,M%3?.7:1.1,M%3?.7:1.4,3812380,0,Math.sin(S)*4.9,Math.cos(S)*4.9)}i(g,[[2,3,2.4,14263872,0,0,9.8],[1.4,4.4,1.2,14263872,0,0,11.4],[6,3,3,4862494,3,-4,-6]]);let x=[[1.2,3.2],[.8,4.6]].map(([M,S],m)=>{let d=s(g,0,0,0);return i(d,[[4.9+m*.3,M,S,2102284,0,0,S/2]]),d});i(g,[[5.6,1.4,1.4,11041320,0,0,0]]),e.stance([.15,-.3],[-.35,-1.15]);let y=e.grip(l,{strike:"keep",up:1,x:2,z:-15}),w=s(y,0,0,0);i(w,[[8.6,8.6,1.6,14263872,0,0,-7.4],[7,7,1,11041320,0,0,-6.2],[8.6,8.6,1.6,14263872,0,0,7.4],[7,7,1,11041320,0,0,6.2],[5.6,5.6,2.2,14218495,0,0,4.6],[4,4,1.8,14218495,0,0,2.6],[2,2,1.6,_,0,0,0,1],[4,4,1.8,_,0,0,-2.6,1],[5.6,5.6,2.2,_,0,0,-4.6,1],[3,3,1.4,16774336,0,0,2,1]]);for(let[M,S]of[[1,1],[1,-1],[-1,1],[-1,-1]])t(w,1,1,13,13146680,M*3.5,S*3.5,0);e.motes(y,12,(M,S,m)=>{let d=S*1.5+M*.524,v=e.fr(S*.4+M/12);m.x=Math.cos(d)*7.4,m.y=Math.sin(d)*7.4,m.z=2+v*22,m.s=1.5*(1-v)+.3,m.c=M%3?_:16774336}),u.push((M,S)=>{x[0].rotation.x=-S*.35,x[1].rotation.x=-S*2.1;let m=e.fr(S/6),d=m>.86?(m-.86)/.14:0;w.position.set(1+n.burst*9,0,12.6+Math.sin(S*2)*1+n.gather*3),w.scale.setScalar(1+n.gather*.2+n.burst*.3);let v=M.act==="hit"?Math.min(1,(M.u||0)/.6):d;w.rotation.set(0,v*v*(3-2*v)*Math.PI,S*.5+n.gather*2)})},"Swarm Queen"(n,e){n.tone=[.62,.6];let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=9067572,f=5912604,p=15253546,_=13145660,b=4876836,g=11591744;e.eyes(7331936,9105520),n.clear(o,l,n.legL,n.legR),n.veilO=.72,i(r,[[9,11.4,9,h,0,0,23.6],[10.4,14,4.6,_,0,0,27.6],[11,12,2,14725216,0,0,29.8],[1.4,7,5,_,4.8,0,24],[1.2,4.4,1.2,p,5,0,20.6],[1.2,4,1.2,f,5,0,19.2],[5.6,6.4,5,f,0,0,17.4],[8.6,10,4,h,0,0,14]]);for(let v=0;v<6;v++)t(r,2,2,2.4,v%2?_:14725216,5.4,-6+v*2.4,25.6);let x=s(r,-3,2,14,0,.62,-.2);[[8,8.6,3.2,p],[10.4,11,3.2,b],[12,12.6,3.4,p],[12,12.4,3.4,b],[10.4,10.6,3.2,p],[7.6,7.6,3,b],[4.4,4.4,3,p],[1.6,1.6,4,2759696]].forEach(([v,A,E,T],L)=>{t(x,v,A,E+.3,T,-L*.5,0,-1.6-L*3.1),L>0&&L<6&&t(x,v+.4,A*.4,1,L%2?g:16773280,-L*.5,0,-1-L*3.1)}),u.push((v,A)=>{x.rotation.y=.62+Math.sin(A*2.2)*.07+n.flow*.2,x.rotation.z=-.2+Math.sin(A*1.3)*.08});let y=[];for(let v of[1,-1]){let A=s(r,-5.4,v*3.4,28),E=s(r,-5.4,v*3.4,22);[[1,4],[4,5.6],[8,7.4],[12,8.6],[16,9],[20,8.4],[24,6.6],[27,4]].forEach(([L,F])=>e.veil(A,.8,4.2,F,14208188,0,v*L,F*.18)),i(A,[[1.2,28,1.1,9073760,0,v*14,4.8],[1.2,20,.8,11049088,0,v*11,1]]);for(let L=0;L<5;L++)t(A,1.2,.7,5,11049088,0,v*(5+L*4.6),1.6,0,v*.4);[[1,3],[4,4.6],[8,6],[12,6.4],[15.4,4.6]].forEach(([L,F])=>e.veil(E,.8,4.2,F,14734532,0,v*L,0)),i(E,[[1.2,17,1,9073760,0,v*8.6,2.6],[1.2,12,.7,11049088,0,v*7,-.4]]),y.push({w:A,u:E,s:v})}u.push((v,A)=>y.forEach(E=>{let T=Math.sin(A*34),L=.55+n.flow*.3;E.w.rotation.set(E.s*(.34+T*.24*L),0,E.s*(-.34+T*.3*L)),E.u.rotation.set(E.s*(-.24-T*.2*L),0,E.s*(-.3-T*.26*L))}));let w=(v,A,E)=>i(v,[[3.2,3.2,6,A,0,0,-2.6],[4,4,2,f,0,0,-6],[2.6,2.6,6.4,A,.5,0,-9.4],[3.4,2.8,2,f,.8,0,-12.8],[1,1,2.6,2759696,1.8,.9,-14.6],[1,1,2.6,2759696,1.8,-.9,-14.6]]);qt(e,v=>w(v,h));let M=[1,-1].map(v=>{let A=s(r,1.4,v*6,21.4);return w(A,8015402),A.scale.setScalar(.86),{q:A,s:v}});u.push((v,A)=>M.forEach(E=>{let T=E.s>0?n.armL:n.armR;E.q.rotation.set(E.s*(.75+Math.sin(A*1.9)*.05),T.rotation.y*.55-.35,0)})),cn(e,v=>i(v,[[4.4,4.2,5.4,h,0,0,-2],[5,4.6,1.6,p,0,0,-4.8],[3,3,5,f,-1,0,-7.6],[3.4,3.2,1.4,h,-1.2,0,-10],[6.4,3.4,2,f,.8,0,-12],[2,1,1,2759696,4.6,1,-12.4],[2,1,1,2759696,4.6,-1,-12.4]]));let S=s(a,-.6,0,17.4);i(S,[[12,12.6,2.4,p,0,0,0],[12.4,13,.8,16773280,0,0,-.8],[1.2,2,2,13641784,6.4,0,.4,1]]);for(let[v,A]of[[6,0],[5.4,5],[5.4,-5],[0,6],[0,-6],[-5.4,5],[-5.4,-5],[-6,0]])i(S,[[1.9,1.9,v===6?5:3.6,p,v,A,v===6?3.4:2.8],[1.2,1.2,1.2,16774320,v,A,v===6?6.4:5]]);let m=[1,-1].map(v=>{let A=s(a,6.4,v*4,16);for(let E=0;E<6;E++)t(A,1.6-E*.1,1.6-E*.1,3.4,f,0,0,1.5),A=s(A,0,0,2.9,v*(E<2?-.22:.34),E<3?.1:.3,0);return i(A,[[2.2,2.2,2.2,3810320,0,0,.6]]),A});for(let v of[1,-1])i(a,[[2.4,6,8,2775588,9.4,v*5,8.2],[1.8,4.6,6.4,7331936,10.6,v*5,8.6,1],[1,1.8,2,15794160,11.6,v*5+1,10.6,1],[3.4,2.2,4,f,10.6,v*2.2,.4],[2,1.4,2.4,3810320,11.6,v*1.4,-2]]);let d=[];for(let v=0;v<7;v++){let A=s(c,0,0,0),E=s(A,0,0,1.6);i(A,[[4.4,2.8,2.8,p,0,0,0],[1.1,3,3,2761752,.4,0,0],[1.1,3,3,2761752,-1.4,0,0],[1.4,2.2,2.2,2761752,2.6,0,0],[1,.7,.7,2761752,-2.8,0,0]]),i(E,[[1.8,6.4,.5,15267071,0,0,.4]]),d.push({q:A,w:E,i:v})}u.push((v,A)=>d.forEach(E=>{let T=E.i*.9+A*(.7+E.i%3*.14),L=20+E.i%3*5,F=n.burst,P=1-n.gather*.35*(1-F)-F*.6;E.q.position.set(Math.cos(T)*L*.75*P+F*(26+E.i*5),Math.sin(T)*L*P,12+E.i*6.4+Math.sin(A*3+E.i*2)*2.4+(24-E.i*5)*.6*F),E.q.rotation.z=(T+Math.PI/2)*(1-F),E.w.rotation.x=Math.sin(A*50+E.i)*.5})),e.stance([.5,-.55],[-.5,-.55])},"Ice Archmage"(n,e){n.tone=[.96,.92];let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=10931690,f=7315402,p=13953786,_=4881588,b=3826842,g=16055039,x=9099519,y=14214384;e.eyes(5818623,11069695),Yn(e,h),i(r,[[1.2,6,14,_,5,0,20.6],[1.4,1,14,b,5.2,0,20.6],[1.6,1.8,14,g,5.4,3.6,21],[1.6,1.8,14,g,5.4,-3.6,21]]),hs(e,p,g,{w:21,q:13.2}),Tn(e,8034488,15,{buckle:g}),e.robe({c:h,d:f,e:p,z:14.6,len:13.4,a:[11.6,15],b:[16.4,21.6],n:3,f:_,fw:6,fe:g,hem:g}),i(r,[[1.6,1,10,x,7.6,1.6,8.4],[1.6,1,10,x,7.6,-1.6,8.4]]),cn(e,d=>i(d,[[8.4,6.2,3,b,1,0,-11.6]])),e.hood(h,g,{d:f});for(let d of[1,-1])i(a,[[2,5.4,1.6,g,9.8,d*4.6,10,0,d*.12]]);let w=s(a,9.6,0,3.4,0,.34,0);i(w,[[2.6,13,4,g,0,0,0],[2.8,11.4,4.4,15003898,.2,0,-3.6],[2.8,9.4,4.4,g,.2,0,-7.2]]);let M=s(w,.2,0,-9);i(M,[[2.6,7,4,15003898,0,0,-1.6],[2.4,4.6,4,g,0,0,-5],[2,2.4,3,15003898,0,0,-7.8]]),i(w,[[1,1.2,9,12901614,1.6,2.6,-4],[1,1.2,9,12901614,1.6,-2.6,-4],[1.6,6.4,1.8,g,1.6,3.4,2.4,0,-.3],[1.6,6.4,1.8,g,1.6,-3.4,2.4,0,.3]]),u.push((d,v)=>{w.rotation.y=.34+Math.sin(v*1.8)*.03+n.flow*.12,M.rotation.y=Math.sin(v*1.8-.8)*.07+n.flow*.16}),qt(e,d=>{e.arm(d,h,y),e.sleeve(d,h,{w:8.6,e:g,in:b})}),e.stance([.55,-1],[-.35,-.72]);let S=e.grip(l,{up:1,calm:1,carry:[.05,.05,0]});i(S,[[1.8,1.8,34,13163754,0,0,2],[2.2,2.2,4,10139856,.5,0,-6],[2.2,2.2,4,15003898,-.4,.3,6],[2.6,2.6,3,10139856,0,0,17.6],[1.6,1.6,7,13163754,0,2.6,21,0,-.5],[1.6,1.6,7,13163754,0,-2.6,21,0,.5],[1.4,1.4,6,13163754,0,4,26,0,.1],[1.4,1.4,6,13163754,0,-4,26,0,-.1]]),Ta(e,S,4.6,13,8045808,12119295,0,0,28,1),Ta(e,S,2.6,7,8045808,12119295,0,4.6,31,1),Ta(e,S,2.6,7,8045808,12119295,0,-4.6,31,1),e.motes(S,9,(d,v,A)=>{let E=e.fr(v*.5+d/9),T=d*2.4+v;A.x=Math.cos(T)*(3+E*5),A.y=Math.sin(T)*(3+E*5),A.z=34-E*16,A.s=1.3*(1-E)+.3,A.c=d%2?16777215:x});let m=[[2,23,44,1],[6,20,31,.8],[-4,28,30,1.05],[1,-24,42,.7],[5,25,16,.6],[-8,12,56,.7]].map(([d,v,A,E],T)=>{let L=s(c,d,v,A);return Ta(e,L,4*E,12*E,7915764,12644607,0,0,0,1),{q:L,x:d,y:v,z:A,i:T}});u.push((d,v)=>m.forEach(A=>{let E=n.burst,T=Math.max(n.gather,E);A.q.position.set(A.x+T*6+E*(22+A.i*5),A.y*(1-.35*T),A.z+Math.sin(v*1.5+A.i*1.3)*1.8+(36-A.z)*T*.35),A.q.rotation.set(Math.sin(A.i)*.35*(1-T),T*1.5,(v*.7+A.i)*(1-T))})),e.motes(a,10,(d,v,A)=>{let E=e.fr(v*.45+d/10*.4),T=e.fr(v*.45)<.75;A.x=12+E*13,A.y=Math.sin(d*2.4)*(1+E*4),A.z=3.4-E*2+Math.cos(d*3)*(1+E*2),A.s=T?1.6*(1-E)+.2:0,A.c=d%2?15399167:12117247})},"Deep Siren"(n,e){n.tone=[.8,.78];let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=4437146,f=8839360,p=2913416,_=3951744,b=6584496,g=13920432,x=10110088;e.eyes(7331968,10551216),n.clear(o,l,n.legL,n.legR),i(r,[[8,11,10,h,0,0,23],[7.2,9.4,4,h,0,0,17],[1.8,4.6,4,g,4.2,2.8,24.2],[1.8,4.6,4,g,4.2,-2.8,24.2],[1.6,11.2,1.2,x,4,0,25.6],[1.4,5,7,f,3.8,0,18.6]]);for(let A=0;A<3;A++)for(let E of[1,-1])t(r,1,2.4,.8,p,3.2,E*4.6,21-A*1.8);i(r,[[1.4,1.4,1.4,16773280,4.6,0,28.4,1],[1,8,.8,15255664,4.3,0,28.8]]);let y=[];[[0,0,13,10.6,13],[.8,.2,10,11,13.4],[1.4,1.2,7,11,13],[1.2,3.2,4.6,10.6,12],[.2,6.4,3.4,9.8,11],[-1.4,10,3,9,10],[-3.4,13.6,3,8,9],[-5.8,16.8,3.4,7,8],[-8,19.4,4.8,6,6.8],[-9.6,21.2,7.2,5,5.6],[-10.2,22.2,10.4,4,4.4],[-10.2,22.6,13.6,3.2,3.4]].forEach(([A,E,T,L,F],P)=>{let U=s(r,A,E,T),V=P<3?h:P<6?3710100:P<9?p:_;if(t(U,L,F,P<4?4.2:Math.max(4,L*.72),V,0,0,0),t(U,L*.8,F*.8,P<4?4.6:Math.max(4.4,L*.9),V,0,0,0),P<9)for(let z=0;z<4;z++)t(U,1,1.9,1.2,P%2?f:P<5?6605996:5810356,L/2+.15,-F*.38+z*F*.25+P%2*.8,P<4?.6:.4);if(P===0||P===1)for(let z of[1,-1])i(U,[[6,1.2,4,g,-1,z*(F/2+.6),-.4,0,z*-.5],[3.4,1,3,x,-4,z*(F/2+1.4),-1.6,0,z*-.6]]);(P===5||P===8)&&i(U,[[4,1.2,5,g,0,0,L*.5+1.6]]),y.push({q:U,x:A,y:E,z:T})});let M=s(y[11].q,0,0,1.6);for(let A of[1,-1])[[2,6,_],[4.8,8,b],[7.8,9,_],[10.6,7.4,b],[13,4.6,g]].forEach(([E,T,L],F)=>t(M,1.3,2.9,T,L,-F*.2,A*E,T*.36+F*1));i(M,[[1.6,2,5,b,0,0,1]]),u.push((A,E)=>{let T=1+n.flow*2.2,L=1.6+n.flow*5;y.forEach((F,P)=>{let U=Math.max(0,P-2)/9;F.q.position.set(F.x-n.flow*U*9+Math.sin(E*L-P*.5)*U*1.2*T,F.y*(1-n.flow*.45)+Math.sin(E*L*.9-P*.55)*U*2.2*T,F.z+Math.max(0,Math.sin(E*L-P*.6))*U*1.2)}),M.rotation.set(Math.sin(E*L-5)*.3,Math.sin(E*L*.8)*.2-.2,.3)}),qt(e,(A,E)=>{i(A,[[4,4,12.4,h,0,0,-6],[3.8,3.8,3.4,f,0,0,-13.6],[1.4,1.4,2.2,f,2,0,-13],[6,1.1,7,g,-3.6,E*1,-8.6,0,0,.3],[3.4,1,5,x,-6,E*1,-7],[4.3,4.3,1.2,15255664,0,0,-3.4]])});for(let[A,E,T]of[[7,6,g],[3.6,10,x],[0,13,g],[-3.6,11,x],[-7,8,g],[-9.6,5,x]])t(a,3.4,1.8,E,T,A-E*.14,0,16+E/2,0,0,-.12);i(a,[[18,20.4,2.4,3843212,-.4,0,17]]);let S=[1,-1].map(A=>{let E=s(a,-1,A*10,8);[[0,9,g],[2.2,8,b],[4.4,7.4,g],[6.6,5,x]].forEach(([T,L,F],P)=>t(E,1.3,2.5,L,F,-P*.9,A*(1+T),P*1.1));for(let T=0;T<3;T++)t(E,1.6,8,.8,_,-.8,A*4.4,-3+T*3.4,0,A*(.1+T*.16));return{q:E,s:A}});u.push((A,E)=>S.forEach(T=>{T.q.rotation.z=T.s*(-.3+Math.sin(E*2.4)*.12)})),i(a,[[1.6,8,1.4,1854024,9.6,0,2.2],[1.8,1.1,1.8,16777215,9.9,2.4,1.6],[1.8,1.1,1.8,16777215,9.9,-2.4,1.6],[1.8,1.1,1.4,16777215,9.9,0,2.8]]),e.stance([.32,-.35],[-.36,-.78]);let m=e.grip(l,{up:1,late:.2,carry:[.07,.04,0],reach:38}),d=10137800,v=13952244;i(m,[[1.7,1.7,44,8163498,0,0,1],[2.1,2.1,2,d,0,0,-6],[2.1,2.1,2,d,0,0,8],[2.4,2.4,3,d,0,0,21],[2,13.4,1.9,d,0,0,23.4],[1.8,1.8,12,d,0,0,29],[1.8,1.8,9,d,0,5.8,28],[1.8,1.8,9,d,0,-5.8,28],[1.3,3.4,1.8,v,0,0,35],[1.2,1.6,2.6,v,0,0,37],[1.3,3,1.8,v,0,5.8,32.6],[1.2,1.4,2.4,v,0,5.8,34.6],[1.3,3,1.8,v,0,-5.8,32.6],[1.2,1.4,2.4,v,0,-5.8,34.6],[2.4,2.4,2,7332032,0,0,26,1]]),e.motes(c,12,(A,E,T)=>{let L=e.fr(E*.35+A/12),F=A*2.4+E*.9;T.x=Math.cos(F)*(14+A%3*4),T.y=Math.sin(F)*(16+A%4*3),T.z=4+L*40,T.s=1.7*(1-L*.6),T.c=A%3?10154216:14745594})},"Ash Shaman"(n,e){let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=11035966,f=9063982,p=3947072,_=5657436,b=14998724,g=11545632,x=6048314;e.eyes(16724e3,14688288),i(r,[[9.6,13.4,15,h,0,0,21],[1.2,5.4,3.8,12088392,4.6,3.2,25],[1.2,5.4,3.8,12088392,4.6,-3.2,25],[1.2,11.6,.8,f,4.7,0,22.8],[1.3,.8,10,f,4.7,0,20],[1.2,10,.8,f,4.7,0,19.6],[1.5,1,5,g,4.8,4.6,21,0,.5],[1.5,1,5,g,4.8,-4.6,21,0,-.5]]);for(let d=-2;d<=2;d++)i(r,[[1.2,1.1,2.8-Math.abs(d)*.3,b,5.9,d*2,27.4+Math.abs(d)*.5]]);i(r,[[1.3,10.6,.9,4862494,5.6,0,28.9]]);for(let d=0;d<2;d++)for(let v=0;v<18;v++){let A=v*Math.PI/9+d*.17,E=4+e.rnd(v*3+d)*2.6;t(r,3.4,3.4,E,(v+d)%3?p:_,Math.cos(A)*(6.4+d*1.6),Math.sin(A)*(9.4+d*1.4),28.4-d*2.2,0,-Math.sin(A)*.3,Math.cos(A)*.3)}i(r,[[11,17,3,p,0,0,29]]),Tn(e,4862494,14.6,{w:14.8,d:11}),e.skull(r,6.8,0,14.2,1.2);for(let d of[1,-1])for(let v=0;v<3;v++)t(r,1.2,1.2,3.4-v*.5,b,5.8-v*.4,d*(4+v*1.5),12.2);let y=s(r,6,0,13);i(y,[[1.1,5.4,5,g,0,0,-2.6],[1.1,1.6,4.6,g,0,1.8,-6.6],[1.1,1.4,6,9052184,0,0,-7],[1.1,1.6,3.4,g,0,-1.8,-6.4]]);let w=s(r,-6,0,13);i(w,[[1.2,9,6,x,0,0,-3],[1.2,2.6,4,g,0,2,-7],[1.2,3,5,x,0,-2,-7.4]]),u.push((d,v)=>{let A=Math.abs(n.legL.rotation.y);y.rotation.y=-A*.7+Math.sin(v*2)*.03,w.rotation.y=A*.6+n.flow*.2});for(let d of[1,-1]){let v=s(r,0,d*5.6,13);for(let A=0;A<4;A++)t(v,2.5,2.4,6+e.rnd(A+d)*3.4,A%2?x:7232070,-4+A*2.6,d*1,-3.6);u.push(()=>{v.rotation.y=(d>0?n.legL:n.legR).rotation.y*.4})}cn(e,d=>i(d,[[6,5.4,5,x,0,0,-2.6],[5.4,5,4.4,h,0,0,-7.4],[5.8,5.4,1.2,4862494,0,0,-9.6],[8,6,2.8,f,1,0,-11.8],[2,1.2,1.4,h,5,1.8,-12.2],[2,1.2,1.4,h,5,-1.8,-12.2],[2,1.2,1.4,h,5.2,0,-12.2]])),qt(e,(d,v)=>{e.arm(d,h,f),i(d,[[5.2,5.2,3.4,p,0,0,-9.4],[5,5,1,4862494,0,0,-4.4],[5,1.2,1,g,0,0,-6.4]])});for(let d=0;d<4;d++){for(let v of[1,-1])for(let A=0;A<4;A++)t(a,3.8,2.4,5+e.rnd(A*7+d*3+v)*3,(A+d)%3?p:_,-8.6+A*3.7,v*(10.5+e.rnd(A+d)*.8),15.4-d*4.4,0,v*.16);for(let v=0;v<6;v++)t(a,2.4,3.9,5+e.rnd(v*5+d)*3,(v+d)%3?p:_,-10.2-e.rnd(v*2+d)*.8,-9.4+v*3.8,15.4-d*4.4,0,0,.16)}for(let d=0;d<5;d++)t(a,17,3.8,2,d%2?p:_,-1.6,-8+d*4,18.2+e.rnd(d)*.8);for(let d of[1,-1]){let v=s(a,-1,d*9.4,13.4,d*-1.15,0,0);for(let A=0;A<7;A++){let E=4.6-A*.54;t(v,E,E,3.6,A<3?3812906:A<5?6048834:9074794,0,0,1.5),A<5&&t(v,E+.4,E+.4,.6,2366490,0,0,2.8),v=s(v,0,0,3,d*(A<2?.16:.36),-.03,0)}}i(a,[[2,15,2.4,b,9.6,0,13.4],[2.4,4,4,b,10,0,3.4],[2.6,1.6,1.6,2761760,10.2,0,4.4]]);for(let d of[1,-1])i(a,[[1.2,4.4,4.2,1840146,10,d*4.6,7],[1.2,2,2,16724e3,10.4,d*4.4,7,1],[1.4,1.2,5,g,10.2,d*1.6,13]]);for(let d=-2;d<=2;d++)t(a,1.6,1.3,2.4,b,10.2,d*1.9,.2);e.stance([.25,-.12],[-.38,-.72]);let M=e.grip(l,{up:1,calm:1,carry:[.06,.04,0]}),S=6966324,m=4994596;i(M,[[1.9,1.9,30,S,0,0,0],[2.3,2.3,5,m,.5,0,-6],[2.3,2.3,4,8544318,-.4,.3,6],[2.8,2.8,3,m,0,0,15],[1.8,1.8,8,S,0,3,18.6,0,-.5],[1.8,1.8,8,S,0,-3,18.6,0,.5],[1.6,1.6,7,m,0,4.4,24.6,0,.35],[1.6,1.6,7,m,0,-4.4,24.6,0,-.35],[1.6,1.6,6,S,2.6,0,19,0,0,.5],[1.4,2.6,1,g,1.6,0,12.6],[1,1,4,b,1.6,1.4,10.6],[1,1,3.4,b,1.6,-1.4,10.8]]),vi(e,M,2.6,16756800,0,0,23,1),e.flame(M,0,0,22,{n:20,r:4.2,h:16,s:4}),e.motes(c,18,(d,v,A)=>{let E=e.fr(v*.45+d/18+e.rnd(d)*.3),T=d*2.4+v*.3;A.x=Math.cos(T)*(8+d%4*4)+Math.sin(v+d)*2*E,A.y=Math.sin(T)*(10+d%5*3.6),A.z=2+E*56,A.s=d%4===3?3*(1-E)+.6:1.5*(1-E)+.3,A.c=d%4===3?4867144:E<.4?16760912:16738848})},"Soul Forger"(n,e){let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,live:c}=e,u=4211276,h=5658980,f=2632242,p=16751146,_=16766072,b=11037236;e.eyes(16769162,16760928);for(let[y,w]of[[o,11],[l,-11]])y.position.y=w;i(r,[[11,15.6,15,u,0,0,21],[2,14,8,h,5.4,0,24.4]]),e.pix(r,["AAAAAAAAAA ","AAAAAAAAAAA"," AAAAAAA   ","   AAAA    ","   AAAA    ","  AAAAAA   "," AAAAAAAA  "],{A:[p,1]},{x:6.5,y:0,z:23.8,k:1,d:.9}),e.pix(r,[" YYYYYY "],{Y:[_,1]},{x:7,y:.4,z:26.8,k:1,d:.6}),i(r,[[1.8,10,2.2,h,5,0,18.6],[1.9,6,.8,p,5.3,0,18.6,1],[1.8,9,2.2,f,5,0,16.2],[1.8,14,10,h,-5.6,0,23.6]]),e.pix(r,["O   O","OO OO"," OOO ","  O  ","  O  "," OOO "],{O:[p,1]},{x:-6.8,z:24,k:1.3,d:.7}),Tn(e,f,14,{w:16.4,d:11.6,buckle:b}),i(r,[[1.2,2,1.6,_,6.7,0,14,1]]);let g=s(r,6.6,0,13);i(g,[[1.4,9,6,4862494,0,0,-3],[1.4,8,3,4862494,0,0,-7],[1.5,9.2,1,b,0,0,-.6]]),e.pix(g,["O O O","OOOOO"],{O:[p,1]},{x:.9,z:-4.6,k:1,d:.5}),c.push(()=>{g.rotation.y=-Math.abs(n.legL.rotation.y)*.65}),cn(e,y=>i(y,[[7.2,6.6,5,u,.2,0,-3],[8.4,5.6,3.8,h,.8,0,-6.2],[.8,2.4,2.4,p,5.2,0,-6.2,1],[7.2,6.6,4,u,.2,0,-9.2],[7.6,6.9,.7,p,.2,0,-8,1],[9.6,7.4,3,h,1.2,0,-11.6],[9.8,7.6,.8,f,1.2,0,-12.8]])),qt(e,(y,w)=>{e.arm(y,f,h,{w:5.4}),i(y,[[12,11,5,h,0,w*1.8,.4],[10.4,9.6,2.6,u,0,w*2,3.8],[7,6.4,1.4,h,0,w*2.2,5.6],[12.4,11.4,1,p,0,w*1.8,-2.4,1],[7,7,6,u,0,0,-9.4],[7.4,7.4,.9,p,0,0,-6.8,1],[7.4,7.4,.9,b,0,0,-12],[5.6,5.6,3.6,h,0,0,-14]]),e.pix(y,["O O","OOO"," O ","O O"],{O:[_,1]},{x:6.2,y:w*1.8,z:1.4,k:1,d:.6}),e.pix(y,["OO","O ","OO"],{O:[p,1]},{x:3.7,y:0,z:-9.4,k:1,d:.5})}),i(a,[[2,1.6,8,14193210,10.2,0,15.4],[19,2.2,2.6,14193210,-.4,0,19.6]]),e.stance([.2,-.55],[-.28,-.8]);let x=e.grip(l,{up:1,carry:[.16,-.12,0],reach:34});i(x,[[2.3,2.3,36,5001050,0,0,2],[3,3,2.4,b,0,0,-16],[2.8,2.8,1.4,b,0,0,-4],[2.8,2.8,1.4,b,0,0,4],[3.4,3.4,3,f,0,0,18],[11.4,17,10.4,u,0,0,25],[11.8,2.4,10.8,h,0,6.4,25],[11.8,2.4,10.8,h,0,-6.4,25],[12,5,5,p,0,0,25,1],[12.3,2.4,2.4,_,0,0,25,1],[9.4,1,8.4,p,0,8.7,25,1],[9.4,1,8.4,p,0,-8.7,25,1],[7,1.2,6,_,0,8.8,25,1],[7,1.2,6,_,0,-8.8,25,1],[7,7,1.4,b,0,0,30.6]]),e.motes(x,14,(y,w,M)=>{let S=e.fr(w*1.1+y/14+e.rnd(y)*.2),m=y%2?1:-1;M.x=Math.sin(y*2.4)*4,M.y=m*(8.6+S*3),M.z=26+S*13,M.s=(y%3?1.3:2.2)*(1-S)+.2,M.c=S<.35?16773296:S<.7?p:14176284})},"Mirror Jester"(n,e){let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=3421247,f=2368558,p=12595328,_=9314400,b=15777840,g=15789284;e.eyes(14688304,16732256);for(let m of[1,-1]){let d=m>0?h:p,v=m>0?f:_;i(r,[[10,6.75,16,d,0,m*3.4,21],[1.2,1.8,1.8,m>0?p:h,5.1,m*3.6,24.6,0,.78],[1.2,1.8,1.8,m>0?p:h,5.1,m*3.6,19.4,0,.78],[10.2,1,16,v,0,m*6.5,21]])}for(let m=0;m<3;m++)t(r,1.2,1.5,1.5,b,5.6,0,25-m*3.6);Tn(e,f,14.4,{buckle:b});for(let m=0;m<14;m++){let d=m*Math.PI/7,v=Math.cos(d)*7.4,A=Math.sin(d)*10.4,E=m%2?p:h;t(r,3.6,4,3.6,E,v,A,27.6),t(r,2,2,2.2,E,v*1.12,A*1.1,25),m%2===0&&t(r,1.4,1.4,1.4,b,v*1.18,A*1.14,23.4)}i(r,[[10,14,2.6,_,0,0,29.6]]);let x=[];for(let m=0;m<10;m++){let d=m*Math.PI/5+.31,v=s(r,Math.cos(d)*4.6,Math.sin(d)*6.4,13.6),A=m%2?h:p;i(v,[[3.2,3.6,3,A,0,0,-1.4],[2,2.2,2.4,A,0,0,-4],[1.2,1.2,1.2,b,0,0,-5.6]]),x.push({q:v,a:d})}u.push((m,d)=>x.forEach((v,A)=>{let E=n.flow*.3+.16+Math.sin(d*3+A)*.04;v.q.rotation.set(Math.sin(v.a)*E,-Math.cos(v.a)*E,0)})),n.clear(n.legL,n.legR),cn(e,(m,d)=>{let v=d>0?h:p;i(m,[[5.6,5.2,11,v,0,0,-5.5],[1,2,2,d>0?p:h,2.6,0,-4,0,.78],[8,5.8,2.8,d>0?p:h,1.2,0,-11.8],[3,3.6,2.6,d>0?p:h,5.6,0,-10.6],[2,2.4,2.4,d>0?p:h,7,0,-8.8],[1.8,1.8,1.8,b,7.4,0,-7]])}),qt(e,(m,d)=>{let v=d>0?h:p;e.arm(m,v,g),i(m,[[6,6,2.6,d>0?p:h,0,0,-1],[5.4,5.4,1.6,d>0?p:h,0,0,-9.8],[4.8,4.8,1,b,0,0,-11.2]])}),i(a,[[21,10.8,4.6,h,-.2,5.3,16.6],[21,10.8,4.6,p,-.2,-5.3,16.6],[16,8.6,3,h,-.4,4.2,20],[16,8.6,3,p,-.4,-4.2,20],[1.6,20,1.6,b,10,0,14.2],[5,21.4,12,f,-8.6,0,8]]);for(let m of[1,-1])i(a,[[10,1.4,10,m>0?h:p,-3.6,m*10.2,9]]);let y=[1,-1].map(m=>{let d=m>0?h:p,v=m>0?4868696:14702752,A=[],E=s(a,-.6,m*5.4,20.4,m*-.5,0,0);for(let T=0;T<7;T++){let L=9.4-T*1.05;t(E,L,L,4,T%2?v:d,0,0,1.4),A.push({q:E,r:m*(T?-.28-T*.035:-.5)}),E=s(E,0,0,3.2)}return vi(e,E,2.3,b,0,0,1.4),i(E,[[4.8,1,.8,9071128,0,0,.8]]),{s:m,ch:A}});i(a,[[3,3,3,b,10.6,0,17.4]]),u.push((m,d)=>y.forEach(v=>v.ch.forEach((A,E)=>{A.q.rotation.x=A.r+Math.sin(d*(2.2+n.flow*7)-E*.55+v.s)*(.03+n.flow*.09),A.q.rotation.y=-n.flow*.07*E+Math.sin(d*1.7-E*.4)*.02})));let w=(m,d)=>{let v=[" W     ","WWW    ","WLWW   ","WLLWW  ","WWLLWW "," WWLLWW"," WWWLLW","  WWWWW","   WWW ","    W  "];e.pix(m,v,{W:11061468,L:[16055551,1]},{k:d,d:.9})},M=[[4,26,40,1.25],[2,-26,41,1.3],[7,23,12,.9],[7,-23,12,.8],[-6,14,55,.7],[-2,-30,24,.6]].map(([m,d,v,A],E)=>{let T=s(c,m,d,v);return w(T,A),{q:T,x:m,y:d,z:v,i:E}});u.push((m,d)=>M.forEach(v=>{let A=n.burst,E=A*2.4,T=Math.cos(E),L=Math.sin(E),F=1-n.gather*.3*(1-A)+A*.25;v.q.position.set((v.x*T-v.y*L)*F,(v.x*L+v.y*T)*F,v.z+Math.sin(d*1.4+v.i*1.7)*2+(28-v.z)*A*.6),v.q.rotation.set(Math.sin(d*.8+v.i)*.4+v.i*.7,0,Math.sin(d*.9+v.i*1.3)*.8+E)})),e.stance([.62,-.98],[-.5,-.95]);let S=e.grip(l,{up:1,x:2.4,strike:"along",carry:[.2,.25,0],reach:18});i(S,[[1.9,1.9,5,_,0,0,-.4],[2.2,2.2,1.4,b,0,0,-3],[1.8,5,1.2,b,0,0,2.4],[1.1,2.8,9,13950184,0,0,7.4],[1.2,1.2,9,16777215,0,-.9,7.4],[1,1.8,2.6,13950184,0,-.5,13],[.9,.9,1.6,16777215,0,-.9,14.8]])},"Cyber Priest"(n,e){n.tone=[.85,.85];let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=e,h=2895418,f=1842727,p=4079954,_=14176496,b=5959904,g=14221306;e.eyes(7332056,14745596,10506456,9105638),Yn(e,h),i(r,[[1.2,5.4,14,f,5,0,20.6],[1.5,1,14,_,5.4,3.2,20.6,1],[1.5,1,14,_,5.4,-3.2,20.6,1],[1,1,6,b,5.3,0,18,1],[10.3,.8,9,_,0,6.9,21,0],[10.3,.8,9,_,0,-6.9,21,0]]),e.pix(r,[" CCC ","C   C","C W C","C   C"," CCC "],{C:[b,1],W:[g,1]},{x:6,z:25,k:1.1,d:.9}),i(r,[[11,17,3,h,0,0,29],[11.4,17.6,.9,_,0,0,27.4,1]]),Tn(e,f,14.2),i(r,[[1,4,1.4,b,5.8,0,14.2,1]]);let x=[1,-1].map(v=>{let A=s(r,0,v*4.4,13.6);return i(A,[[12,6.6,5,h,0,v*1.2,-2.2],[13,7.2,5,h,0,v*1.7,-6.6],[13.4,7.6,1,_,0,v*1.7,-9.2,1],[1.2,1,9.6,_,6.4,v*-2,-4.6,1],[.8,1,5,b,6.8,v*2.6,-5,1],[5,.8,1,b,-1,v*5.5,-5.4,1],[1,.8,3.4,b,1.6,v*5.5,-4,1]]),A});u.push((v,A)=>x.forEach((E,T)=>{let L=T?n.legR:n.legL;E.rotation.y=L.rotation.y*.45+n.flow*.12,E.rotation.x=(T?-1:1)*(.07+n.flow*.1+Math.sin(A*1.8+T)*.015)-(n.swS||0)*.25})),i(r,[[1.2,13,3,h,-5.8,0,22]]),e.pix(r,["N  N  N","N  N  N","NN N NN"," N N N "," NNNNN ","   N   ","   N   "],{N:[b,1]},{x:-6.4,z:20.6,k:1.5,d:.7,back:1}),cn(e,v=>i(v,[[5.8,5.2,9,f,0,0,-5],[8.6,6.2,3,p,1.2,0,-11.4],[8.8,6.4,.9,b,1.2,0,-12.6,1],[1,6.4,.9,_,5.4,0,-10.8,1],[.8,1,5,b,3,0,-5.6,1]])),qt(e,v=>{e.arm(v,h,2767428),e.sleeve(v,h,{w:8,e:_,g:1}),i(v,[[.8,1,6,b,2.4,0,-4,1],[4.2,4.2,.8,b,0,0,-14,1]])}),e.hood(h,_,{d:f,g:1}),i(a,[[1.2,1.2,5,b,9.7,2.4,9,1],[1.2,1.2,5,b,9.7,-2.4,9,1],[1.2,5.4,1.2,b,9.7,0,11.6,1],[1.2,1.2,3,b,9.7,0,3.4,1],[1.2,1.2,3,b,9.6,5,4.6,1],[1.2,1.2,3,b,9.6,-5,4.6,1]]),e.stance([.4,-.85],[-.5,-1.15]);let y=(v,A,E)=>{let T=A[0].length+4,L=A.length+4;e.veil(v,.4,T*E,L*E,1862248,-.3,0,0),i(v,[[.8,T*E,E,b,0,0,L*E/2,1],[.8,T*E,E,b,0,0,-L*E/2,1],[.8,E,L*E,b,0,T*E/2,0,1],[.8,E,L*E,b,0,-T*E/2,0,1]]),e.pix(v,A,{C:[b,1],W:[g,1]},{k:E,d:.8})};n.veilO=.5;let w=[[4,25,34,.95,["CC CCCC","       ","CCCC CC","       ","CC CC  ","       ","CCCCCC "]],[4,-25,40,1,["CWC  CC","CCC C  ","     CC","CC CCC ","C C    ","CCC CCC","  C  C "]]].map(([v,A,E,T,L],F)=>{let P=s(c,v,A,E,0,0,F?.35:-.35);return y(P,L,T),{q:P,z:E,i:F}}),M=[[6,23,52,["CCC","C C","C C","C C","CCC"]],[6,18,54,[" C ","CC "," C "," C ","CCC"]],[6,-20,56,[" C ","CC "," C "," C ","CCC"]],[6,24,14,["CCC","C C","C C","C C","CCC"]],[6,-24,18,[" C ","CC "," C "," C ","CCC"]]].map(([v,A,E,T],L)=>{let F=s(c,v,A,E);return e.pix(F,T,{C:[3850424,1]},{k:.9,d:.7}),{q:F,z:E,i:L}}),S=e.grip(l,{up:1,strike:"keep",x:2,z:-15}),m=s(S,0,0,10);i(m,[[2,3.4,10,g,0,0,0,1],[2,10,3.4,g,0,0,0,1],[1.4,4.6,11.2,b,0,0,0,1],[1.4,11.2,4.6,b,0,0,0,1]]);let d=s(m,0,0,0);for(let v=0;v<12;v++){let A=v*Math.PI/6;t(d,1,2.2,.9,v%3?b:_,0,Math.cos(A)*8.6,Math.sin(A)*8.6,1,A+Math.PI/2)}u.push((v,A)=>{let E=n.burst,T=v.act==="cast"||v.anim==="cast"?1:0;n.heal=(n.heal||0)+(T-(n.heal||0))*.12,m.position.set(E*26,0,10+Math.sin(A*2)*1-E*9),m.scale.setScalar(1+n.gather*.25+E*.5+n.heal*.5),m.rotation.z=Math.sin(A*.9)*.5*(1-E),d.rotation.x=A*(1.2+n.gather*4),w.forEach(L=>{L.q.position.z=L.z+Math.sin(A*1.3+L.i*2)*1.6,L.q.scale.setScalar(1+n.heal*.35)}),M.forEach(L=>{L.q.position.z=L.z+e.fr(A*.25+L.i*.3)*9,L.q.visible=e.fr(A*1.7+L.i*.37)>.16})})}},Zd={torso:Yn,mantle:hs,belt:Tn,boots:zl,legs:cn,arms:qt,disc:Bl,ball:vi,shardAt:Ta,GOLD:14263872,STEEL:10134190,LEATH:6965806,LEATD:4862494};var{torso:Un,mantle:Tr,belt:kl,boots:Zn,legs:Kn,arms:Yt,disc:zh,ball:Gl,GOLD:$e,STEEL:oi,LEATD:wn}=Zd,Ra=2763828,Yx=3948360,Hs=9067058,Vl=6044192,Zx=15657696,us=(n,e,t,i={})=>{let{p:s,A:r,g:a,I:o,live:l,M:c}=n,u=i.len||11,h=i.ow||4.4,f=i.btn===void 0?t:i.btn,p=i.tail||0;s(o,10.4,14,16.4,e,0,0,21),i.under!==void 0&&s(o,1,h,14.4,i.under,5.25,0,21.4);for(let g of[1,-1])r(o,[[1.3,2,10,t,5.7,g*(h/2+.8),24.2],[1.2,1.2,1.2,f,5.8,g*(h/2+2.6),20.6],[1.2,1.2,1.2,f,5.8,g*(h/2+2.6),17.4]]);i.collar!==!1&&r(o,[[4,15,3.4,e,-3.6,0,29.8],[1,15.2,3.4,t,-5.5,0,29.8]]);let _=[1,-1].map(g=>{let x=a(o,0,g*3.9,13.4);return r(x,[[11,6.4,u,e,0,g*1.25,-u/2],[11.1,6.6,1.1,t,0,g*1.25,-u+.5],[1,1.2,u,t,5.55,g*-1.1,-u/2]]),x}),b=a(o,-5.2,0,13.4);r(b,[[1.4,13.4,u+p,e,0,0,-(u+p)/2],[1.5,13.6,1.1,t,-.05,0,-u-p+.5],[1.5,.8,(u+p)*.8,t,-.1,0,-(u+p)*.4]]),l.push((g,x)=>{_.forEach((y,w)=>{let M=w?c.legR:c.legL;y.rotation.y=M.rotation.y*.5+c.flow*.12,y.rotation.x=(w?-1:1)*(.04+c.flow*.07)-(c.swS||0)*.2}),b.rotation.y=c.flow*.42+Math.sin(x*1.8)*.02,b.rotation.x=-(c.swS||0)*.3})},Mi=(n,e,t,i={})=>Kn(n,s=>{n.A(s,[[5.9,5.4,9.4,e,0,0,-5],[6,5.5,1,i.d===void 0?e:i.d,0,0,-9.6]]),t!==void 0&&n.A(s,[[8.2,6,2.8,t,1.2,0,-11.6],[8.4,6.2,.8,i.sole===void 0?1381391:i.sole,1.2,0,-12.7]])}),Kd=(n,e,t,i)=>{let{g:s,A:r,H:a,live:o,M:l}=n,c=s(a,-9.3,0,t);r(c,[[2,3,3,e,0,0,0]]);let u=[1,-1].map(h=>{let f=s(c,-.6,h*1.2,-.6);return r(f,[[1,2.2,6,e,0,0,-3]]),i!==void 0&&r(f,[[1.1,.6,.6,i,0,0,-2]]),f});o.push((h,f)=>{u.forEach((p,_)=>{p.rotation.y=.5+l.flow*.6+Math.sin(f*3+_)*.1,p.rotation.x=(_?-1:1)*.25-(l.swS||0)*.35})})},Bh={Detective(n,e){let{A:t,g:i,I:s,H:r,L:a,R:o}=e,l=10123848,c=7230768,u=7034176,h=3023898,f=1578e4;us(e,l,c,{under:3420206,ow:5,len:8.6,btn:4864548}),t(s,[[1.1,2.4,6,15262420,5.5,0,25.6],[1.3,1.3,7,2764346,5.8,0,23.4],[1.4,1.8,1.4,2764346,5.9,0,26.8],[10.8,14.4,1.8,c,0,0,15]]);for(let g of[1,-1])t(s,[[2,5,1.6,c,1,g*7.4,27.6]]);Mi(e,3814962,1841688),Yt(e,g=>{e.arm(g,l,f),t(g,[[5.2,5.2,1.8,c,0,0,-10.2]])});let p=i(r,-.8,0,15.2,0,-.08,0);t(p,[[25,25,1.4,u,0,0,0],[24,1.4,1.4,5916210,0,12.2,.2],[24,1.4,1.4,5916210,0,-12.2,.2],[15.6,15.6,7.6,u,-.6,0,4.2],[16,16,2.2,h,-.6,0,1.6],[4,16,1.4,5916210,1.6,0,8.6],[3,7,1,5916210,-4.6,0,8.4]]);let _=i(a,2.4,0,-15.2);t(_,[[1.2,4.4,6,3811866,0,0,-.6],[1,3.6,4,$e,.5,0,.2],[1.2,1.8,1.8,16770688,.7,0,.6,1]]),e.stance([.2,-.8],[-.15,-1.02]);let b=e.grip(o,{strike:"blade",x:2,z:-14.6,carry:[0,.15,0]});t(b,[[2.4,2,9,Ra,.9,0,-4.4],[4.2,2.2,2.8,Yx,-1.4,0,.2],[1.6,2.2,2.4,Ra,-.2,0,-1.6],[2,2.2,1.6,6965806,-1.5,0,1.8],[1,1,1,9080728,1.9,0,-8.4]])},Vigilante(n,e){let{p:t,A:i,I:s,R:r}=e,a=2763830,o=1842468,l=3422020,c=3814182;e.eyes(15657696),Un(e,a),i(s,[[1,8.4,4.4,l,5.3,0,17],[1.1,.8,13,o,5.5,0,22],[1.2,1.8,17,c,5.7,0,22,0,.62],[1.2,1.8,17,c,5.8,0,22,0,-.62],[1.6,2.6,2.6,9080728,6.2,0,22.8]]),kl(e,2762272,14.6,{buckle:6974064});for(let h of[1,-1])i(s,[[3.4,3.4,3.6,3815988,4.6,h*5,12.6],[3.6,3.6,1,2763302,4.6,h*5,14.2]]);Mi(e,2303279),Kn(e,h=>i(h,[[1.8,5.2,3.6,3816518,3.2,0,-6],[2,4,1,4869206,3.4,0,-4.6]])),Zn(e,1710624,1052692,{h:5.4}),Yt(e,h=>{e.arm(h,a,1381918),i(h,[[5.2,5.2,3,1381918,0,0,-11],[1.2,3,1.2,14857354,2.5,0,-14.8]])}),e.hood(2105900,2895416,{d:1579295}),e.stance([.3,-.9],[-.3,-.9]);let u=e.grip(r,{strike:"blade",x:1.6,z:-14.2,carry:[0,.2,0]});i(u,[[2,2,5,3816516,0,0,-1.6],[1.4,1.4,7,oi,0,0,-7.4],[1.4,1.4,4,oi,0,1.6,-12.2],[1.4,3.8,1.4,oi,0,2.6,-13.8],[1.4,1.4,3.4,oi,0,3.8,-12.2],[1.2,1.2,1.6,13685980,0,3.8,-10],[1.4,1.4,4,oi,0,-1.6,-12.2],[1.4,3.8,1.4,oi,0,-2.6,-13.8],[1.4,1.4,3.4,oi,0,-3.8,-12.2]]);for(let h=0;h<5;h++)t(s,4.6,1.2,1.2,9075290,-2+h*.2,7.8,12+h*1.1,0,0,.3*h)},Guardian(n,e){n.ownHead=1,n.ownOff=1;let{p:t,A:i,I:s,H:r,L:a,R:o}=e,l=3816520,c=4737624,u=3027e3,h=5263966;Un(e,l),i(s,[[1.6,12.4,10,c,5.4,0,23.8],[1.8,1.6,8,$e,6.2,0,23.6],[1.8,6,1.6,$e,6.2,0,25.2],[1.7,12.8,.8,$e,5.5,0,28.6],[1.6,13,9,c,-5.3,0,24]]);for(let _=0;_<3;_++)t(s,11,14.8,1.8,_%2?3421759:4474452,0,0,17.6-_*1.9);kl(e,2761760,14,{buckle:$e});for(let _ of[1,-1])i(s,[[10.8,6.6,4.4,l,0,_*3.6,11.4],[11,6.8,.8,$e,0,_*3.6,9.4]]);Kn(e,_=>i(_,[[6.6,6,6,l,.2,0,-3],[2,5.6,3,h,3,0,-6],[1.4,3,2,$e,3.8,0,-6],[6.8,6.2,4,c,.2,0,-9.2]])),Zn(e,l,$e),Yt(e,_=>{e.arm(_,u,l,{w:5}),i(_,[[9,9,5,c,0,0,.4],[9.6,9.6,1.2,$e,0,0,-2.2],[7,7,2,h,0,0,3],[5.8,5.8,5,c,0,0,-9],[6,6,.8,$e,0,0,-6.6],[4.8,4.8,3.4,l,0,0,-13.4]])}),i(r,[[16,17,15,l,0,0,7.8],[14,15,3,c,-.4,0,16.6],[1.2,15.4,13,c,8.2,0,7.4],[1.4,11,1.8,657934,8.7,0,9.6],[1.4,2.4,6.4,657934,8.7,0,5.8],[1.5,12.6,.8,$e,8.8,0,11],[1.5,.8,6.6,$e,8.8,1.6,5.8],[1.5,.8,6.6,$e,8.8,-1.6,5.8],[16,1.6,2.6,$e,-.6,0,18.2],[16.4,17.4,1,$e,0,0,.6],[1,1.6,1,16767088,8.95,2.6,9.6,1],[1,1.6,1,16767088,8.95,-2.6,9.6,1]]);for(let _ of[1,-1])i(r,[[6,1.4,9,h,4,_*8.6,5.4],[1,1,1,$e,7.2,_*9.4,8]]);e.stance([.3,-.75],[-.15,-1.05]);let f=e.grip(a,{up:1,x:4.6,y:2.4,z:-9,strike:"keep"});i(f,[[2,15.6,10,l,0,0,3],[2,13.2,5,l,0,0,-4.4],[2,9.4,4,l,0,0,-8.8],[2,5,3,l,0,0,-12],[2,1.8,2,l,0,0,-14.2],[2.1,16.4,1.2,$e,0,0,8.4],[2.1,1.2,11.6,$e,0,7.9,1.6],[2.1,1.2,11.6,$e,0,-7.9,1.6],[2.1,1.2,5,$e,0,5.6,-6.4],[2.1,1.2,5,$e,0,-5.6,-6.4],[2.1,1.2,4,$e,0,3.2,-10.6],[2.1,1.2,4,$e,0,-3.2,-10.6],[2.2,1.6,19,$e,.1,0,-2],[2.2,10.4,1.6,$e,.1,0,3.4],[1,2.4,2.4,16773280,1.2,0,3.4,1]]);let p=e.grip(o,{strike:"blade",x:1.4,z:-14.2,carry:[0,.25,0]});i(p,[[1.8,1.8,4,4861984,0,0,.4],[2.4,2.4,1.6,$e,0,0,2.8],[2.4,7,1.6,$e,0,0,-2.2],[2.6,1.2,17,16310416,0,0,-11.6,1],[1,1.4,17,16774336,0,0,-11.6,1],[1.6,.8,2,16775384,0,0,-20.8,1]])},Ranger(n,e){let{A:t,I:i,R:s}=e,r=4869700,a=3103280,o=2378278,l=3828282,c=6965802;Un(e,5917236),t(i,[[1,4,12,r,5.2,0,21.2],[1.2,1.8,17,wn,5.7,0,22,0,.65],[1.4,2.4,2.4,9080728,6.2,-1.8,24.4]]),kl(e,wn,14.6,{buckle:10127978}),t(i,[[3,3.4,3.4,c,4.6,5,12.6],[3,3,3,c,4.6,-5.2,12.6]]),Mi(e,4474943),Zn(e,c,wn,{h:6}),Yt(e,h=>{e.arm(h,r,4863008),t(h,[[5.4,5.4,5,c,0,0,-10],[5.6,5.6,.8,wn,0,0,-7.6]])}),Tr(e,a,o,{w:19,q:12.6,rag:1.2}),e.hood(a,l,{d:o}),e.cape(i,{x:-6.4,z:27,len:22,w:17,w2:22,c:a,c2:2773545,lin:1980960,n:5,wrap:3.4,rag:1.4}),t(i,[[3.6,4.4,13,c,-10.2,3,25,0,-.35],[3.8,4.6,1,wn,-10.2,5.2,30.8,0,-.35]]);for(let h=0;h<4;h++)t(i,[[1,1,5,14209208,-10.2,4.4+h*1.2,34+h*.2,0,-.35],[1.2,1.4,2,h%2?13122090:Zx,-10.2,5.2+h*1.2,36.2+h*.2,0,-.35]]);e.stance([.25,-.9],[-.12,-.95]);let u=e.grip(s,{up:1,x:2,z:-14,strike:"keep"});t(u,[[1.8,1.8,4.4,wn,0,0,0],[1.4,1.6,6,Hs,.8,0,4.8],[1.4,1.6,6,Hs,-.2,0,10.4],[1.2,1.4,4,Vl,-1.6,0,14.4],[1.4,1.6,6,Hs,.8,0,-4.8],[1.4,1.6,6,Hs,-.2,0,-10.4],[1.2,1.4,4,Vl,-1.6,0,-14.4],[.4,.4,31,15261904,-2.6,0,0]])},Inventor(n,e){let{A:t,I:i,L:s,R:r}=e,a=6965802,o=5125152,l=9081500,c=5923436,u=13136938,h=3852378;us(e,a,o,{under:8030832,ow:4.6,len:10}),t(i,[[1.1,4,1.2,5925456,5.6,0,26],[10.8,14.4,1.8,3811866,0,0,14.8],[1.2,2.4,2,12106948,5.9,0,14.8]]),Mi(e,2898522,3811866),e.arm(r,a,1578e4),t(r,[[5.2,5.2,1.6,o,0,0,-10]]),e.arm(s,l,c,{w:4.8}),t(s,[[6,6,4,c,0,0,-.4],[5,5,2,3817028,0,0,-6.4],[1,1.2,9,u,2.8,0,-6],[1.2,1.2,1.2,h,2.8,0,-6.4,1],[4.6,4.6,3.6,10134188,0,0,-12.8],[1.4,1.2,3.4,10134188,2,1.6,-15.6],[1.4,1.2,3.4,10134188,2,-1.6,-15.6],[1.4,1.2,2.8,10134188,-1.2,0,-15.2]]),t(i,[[5,12,12,5917242,-8,0,23],[4,4,13,10134188,-11.2,3.4,24],[4,4,13,10134188,-11.2,-3.4,24],[4.4,4.4,1,u,-11.2,3.4,30.4],[4.4,4.4,1,u,-11.2,-3.4,30.4],[4.4,4.4,1,u,-11.2,3.4,18],[4.4,4.4,1,u,-11.2,-3.4,18],[1.4,1.4,3,c,-11.2,3.4,32],[1.4,1.4,3,c,-11.2,-3.4,32],[1.6,1.6,7,u,-7,7.2,30.4,0,0,.6],[1.6,6,1.6,u,-3,8.4,33],[1.2,1.2,1.2,h,-11.2,0,27,1]]),e.motes(i,4,(p,_,b)=>{let g=e.fr(_*.5+p/4);b.x=-11.2,b.y=(p%2?3.4:-3.4)+Math.sin(_+p)*.8,b.z=34+g*7,b.s=1.6*(1-g)+.2,b.c=13159632}),e.stance([.18,-.95],[-.15,-1]);let f=e.grip(r,{strike:"blade",x:2,z:-14.4,carry:[0,.15,0]});t(f,[[4,2.4,3,8014378,-1.8,0,-.2],[3.4,3,6.4,10134188,.8,0,-3.6],[4.6,4.6,1.4,u,.8,0,-5],[4.6,4.6,1.4,u,.8,0,-7.2],[2,2,4,c,.8,0,-9.4],[2.8,2.8,1.4,h,.8,0,-11.6,1],[1.2,1.2,3,h,2.6,0,-4,1]])},Firefighter(n,e){let{A:t,g:i,I:s,H:r,R:a}=e,o=3025444,l=15259722,c=12633288,u=1842208;Un(e,o),t(s,[[10.6,14.2,5,o,0,0,11.6],[10.8,14.3,2.2,l,0,0,24.6],[10.9,14.4,.8,c,0,0,24.6],[10.8,14.3,2.2,l,0,0,16.6],[10.9,14.4,.8,c,0,0,16.6],[10.8,14.3,2,l,0,0,10.4],[1,1.6,14,l,5.4,4,21],[1,1.6,14,l,5.4,-4,21],[1,.9,14,9077880,5.5,0,20],[4,14.4,3.4,o,-.6,0,29.8]]);for(let p of[1,-1])t(s,[[12,1.6,1.2,2762274,0,p*4.4,29.8],[1.4,2,4,2762274,5.6,p*4.4,26.6]]);t(s,[[5,6.4,14,12103840,-8.8,0,24],[5.2,6.6,1.2,9077880,-8.8,0,30.2],[2.4,2.4,2,6972504,-8.8,0,32],[1,9,1.4,2762274,-6.4,0,27.6],[1,9,1.4,2762274,-6.4,0,19.6]]),Kn(e,p=>t(p,[[6,5.4,9.4,o,0,0,-5],[6.1,5.5,1.8,l,0,0,-7.4],[6.2,5.6,.6,c,0,0,-7.4]])),Zn(e,u,15251498,{h:5}),Yt(e,p=>{e.arm(p,o,u),t(p,[[5.2,5.2,2,l,0,0,-8],[5.3,5.3,.7,c,0,0,-8],[5,5,3.6,u,0,0,-12.8]])});let h=i(r,0,0,13.2);t(h,[[18,17,6,u,-.6,0,2.6],[13.4,12.6,3,u,-.8,0,6.6],[20,18,1.4,u,-1,0,-.2],[9,18.6,1.4,u,-10.4,0,-1.4,0,0,-.15],[15,1.8,1.8,3421242,-.6,0,8.6],[18.2,17.2,1,13146666,-.6,0,.9],[1.6,6.4,7.4,13117480,9,0,3.4],[1.8,4.2,4.8,$e,9.2,0,3.6],[1.9,2.2,2.6,13117480,9.3,0,3.8]]),e.stance([.25,-.92],[-.2,-.95]);let f=e.grip(a,{strike:"blade",x:1.4,z:-14,carry:[0,.1,0]});t(f,[[1.9,1.9,19,11542560,0,0,-7.4],[2.2,2.2,2,2763312,0,0,1.2],[6.6,1.6,7.6,oi,3.3,0,-16.6],[1.2,1.8,7.8,14739182,6.8,0,-16.6],[2.8,2,3,3816e3,-1.6,0,-16.6],[1.4,1.6,2,oi,-3.6,0,-16.6]])},Gunslinger(n,e){n.ownOff=1;let{p:t,A:i,I:s,L:r,R:a}=e,o=3814448,l=2761760,c=5917246,u=13145642;us(e,o,l,{under:c,ow:6,len:11.4,btn:u});for(let p of[-1,1])for(let _=0;_<5;_++)t(s,1.2,2.2,2.2,3810840,5.7,p*(3.6-_*1.8),25.6-_*2.4),t(s,1.3,1,1.2,u,6.2,p*(3.6-_*1.8),25.6-_*2.4);i(s,[[11,14.6,2.2,4862496,0,0,14.4],[1.2,3.4,2.6,u,5.8,0,14.4],[3,3,7,3810840,1,-7.6,11.6]]),Mi(e,3814448),Zn(e,2760730,1380364,{h:6}),Yt(e,p=>{e.arm(p,o,14857354),i(p,[[5.4,5.4,2,l,0,0,-10.4],[4.6,4.6,2.6,2760730,0,0,-12.4]])}),Kd(e,8010416,10),e.stance([.2,-.95],[-.25,-1]);let h=p=>i(p,[[2.6,2.2,6,Hs,-.8,0,3],[3,2.4,4,Ra,0,0,-1],[1.5,1.3,14,Ra,.7,.72,-10],[1.5,1.3,14,Ra,.7,-.72,-10],[2,2.8,4,Hs,-.6,0,-6],[2,2.9,1,9080728,.6,0,-16.4],[1.4,1.4,1.6,u,-.6,0,-2.8]]);h(e.grip(a,{strike:"blade",x:2,z:-13.4,carry:[-.3,-1.25,0],reach:18}));let f=e.grip(r,{strike:"blade",x:2,z:-13.4,carry:[.3,-1.25,0]});h(f),n.offOwn=f},Prodigy(n,e){let{A:t,I:i,R:s}=e,r=3810376,a=3021882;Un(e,5910672);for(let c of[1,-1])t(i,[[10.4,4.6,16.4,r,0,c*4.9,21],[1.1,.6,6,15262940,5.6,c*2.2,24.6]]);t(i,[[1.4,14,16.4,r,-5.2,0,21],[10.6,14.2,1.6,a,0,0,13.4],[5,13,4.6,r,-5.6,0,29.6],[3,10,3,a,-7.8,0,27.2],[1.1,5,4,6963368,5.4,0,23]]),Mi(e,2765384,void 0,{d:2239036}),Kn(e,c=>t(c,[[8.4,6.2,2.8,15262940,1.2,0,-11.6],[8.6,6.4,1,13117496,1.2,0,-12.6],[4,6.4,1.6,13117496,2.6,0,-10.6],[1.2,6.4,1,2763312,5.4,0,-11.4]])),Yt(e,c=>{e.arm(c,r,1578e4),t(c,[[5,5,1.6,a,0,0,-10.4]])}),Kd(e,4860538,11.4,15657696),e.stance([.18,-.9],[-.45,-1.75]);let l=e.grip(s,{up:1,x:1.4,z:-14,carry:[.75,-.55,0]});t(l,[[1.6,1.6,6,Vl,0,0,1],[2.2,2.2,1,Vl,0,0,-2.2],[1.8,1.8,3,2763312,0,0,-.4],[2.6,2.6,9,13146720,0,0,8.4],[3.2,3.2,7,14199408,0,0,14.6],[3,3,1,12094032,0,0,18.4]])},Sage(n,e){let{A:t,I:i,H:s,R:r}=e,a=2763308,o=1842206,l=8014368,c=10506456;us(e,a,o,{under:l,ow:5.2,len:14}),t(i,[[1.2,3.2,2.6,15262936,5.7,0,27.4],[1.3,1.8,2.6,3811914,6,0,26],[1.2,1,1,$e,5.9,0,22.6],[1.2,1,1,$e,5.9,0,20.4],[1.2,1,1,$e,5.9,0,18.2],[1,.5,4,$e,5.85,1.6,20,0,.5]]),Mi(e,2763300,1841688),Yt(e,h=>{e.arm(h,a,1578e4),t(h,[[5.2,5.2,1.8,o,0,0,-10.2],[4.6,4.6,.8,15262936,0,0,-11.6]])}),t(s,[[1.4,6.4,1.6,12632252,10.3,0,3.6],[1.4,1.6,2,12632252,10.1,3.6,2.8],[1.4,1.6,2,12632252,10.1,-3.6,2.8]]),e.stance([.15,-.95],[-.05,-1.5]);let u=e.grip(r,{up:1,x:3,z:-14.6,strike:"keep",carry:[0,-.25,0]});t(u,[[5.6,4.6,.9,5911576,0,2.4,0,0,-.28],[5.6,4.6,.9,5911576,0,-2.4,0,0,.28],[5.2,4.2,.8,15260864,0,2.2,.7,0,-.28],[5.2,4.2,.8,15260864,0,-2.2,.7,0,.28],[5.8,1.2,1.4,3809296,0,0,-.2],[1,1,.4,c,0,1.8,1.3,1],[1,1,.4,c,0,-2,1.3,1]]),e.motes(u,9,(h,f,p)=>{let _=e.fr(f*.7+h/9),b=h*2.4+f;p.x=Math.cos(b)*1.6*(1+_),p.y=Math.sin(b)*2.4*(1+_),p.z=1.6+_*12,p.s=1.6*(1-_)+.3,p.c=_<.3?15255807:h%2?c:8007872})},Patriot(n,e){n.ownHead=1;let{p:t,A:i,g:s,I:r,H:a,L:o,R:l,live:c}=e,u=3102152,h=4880616,f=2376606,p=14166570,_=12066346,b=15790320,g=13159638,x=7334143,y=923170;Un(e,u),i(r,[[1.8,13,9.6,g,5.4,0,24.2],[1.6,12.6,9.6,g,-5.4,0,24.2],[1.2,5,4.6,15001840,5.3,0,17.6],[1.2,1.6,4.6,f,5.35,3.4,17.6],[1.2,1.6,4.6,f,5.35,-3.4,17.6],[10.8,14.4,2,15264496,0,0,14.6],[1.2,3.4,2.6,g,5.9,0,14.6],[1.3,1.6,1.4,x,6.1,0,14.6,1]]),e.pix(r,["R         R","RR       RR"," RRR   RRR ","  RRRRRRR  ","    RRR    ","     R     "],{R:p},{x:6.4,z:24.6,k:.85,d:1}),i(r,[[11.6,15.6,2.6,p,0,0,28.8],[1.4,6,3.2,p,6,0,27],[1.5,2.4,2.4,_,6.3,0,26.6]]);let w=s(r,-5.8,4,28.4);i(w,[[1.2,3.2,9,p,0,0,-4.5],[1.3,3.4,1.2,_,0,0,-8.6]]),c.push((S,m)=>{w.rotation.y=.7+n.flow*.8+Math.sin(m*4)*.14,w.rotation.x=-.35+Math.sin(m*2.6)*.08-(n.swS||0)*.45}),e.cape(r,{x:-6.6,z:27.4,len:21,w:16,w2:21,c:p,c2:12854308,lin:9049120,n:5,wrap:2.6}),Kn(e,S=>i(S,[[5.9,5.4,6,u,0,0,-3.2],[2.2,5.8,3.4,b,3,0,-6.2],[1.4,3,1.6,p,4.2,0,-6.2],[6.2,5.8,4.4,p,.2,0,-9.4],[1.4,5.9,4,b,3.2,0,-9.8]])),Zn(e,b,p,{h:3.6}),Yt(e,S=>{e.arm(S,g,b,{w:4.6}),i(S,[[8.6,8.6,4.6,u,0,0,.8],[8.8,8.8,1.2,b,0,0,-1.8],[8,8.4,1.4,h,-.2,0,-3],[7.2,8,1.2,b,-.4,0,-4.2],[6.4,7.4,1.2,u,-.6,0,-5.2],[5.6,5.6,4.6,u,0,0,-9.6],[5.8,5.8,.8,p,0,0,-7.4]])}),i(l,[[5.6,5.6,4.2,p,0,0,-13.4],[5.8,5.8,1,_,0,0,-11.2],[1.2,4.4,1.4,x,2.95,0,-14.4,1]]),i(o,[[5.2,5.2,3.6,b,0,0,-13.4]]),zh(e,o,3.2,1,g,2.6,0,-10.4),Gl(e,o,2.2,x,3.2,0,-10.4,1),i(a,[[16,17,14,u,-.2,0,8.2],[13,15,3,u,-.6,0,16.4],[10,12,1.6,h,-1,0,18.2],[1.2,15.4,7.4,y,8.2,0,9.2],[1.4,15,4.6,g,8.2,0,3.2],[1.5,1,3.2,6975616,8.95,2.2,3],[1.5,1,3.2,6975616,8.95,0,3],[1.5,1,3.2,6975616,8.95,-2.2,3],[1.4,15.6,1.2,p,8.4,0,13.4],[1.4,1.2,7,p,8.4,7.6,9.6],[1.4,1.2,7,p,8.4,-7.6,9.6],[1.6,2.4,4.4,p,8.2,0,15.6],[13,2.4,1,p,-1.2,0,19.4],[16.4,17.4,1,f,-.2,0,1.4]]),e.pix(a,["CC         CC"," CCC     CCC ","  CCCC CCCC  ","    CCCCC    ","      C      "],{C:[x,1]},{x:8.95,z:9.6,k:.9,d:.8});for(let S of[1,-1]){i(a,[[3,1.2,3,g,1.6,S*8.9,7.4],[2,1.4,2,x,1.6,S*9.3,7.4,1]]);let m=s(a,-2,S*8.4,10.4,0,-.28,0);[[13,b],[14.6,h],[12.4,u],[10,b],[7.6,h]].forEach(([d,v],A)=>{let E=s(m,-A*1.4,0,0,-S*(.08+A*.17),0,0);i(E,[[1.8,3.2,d,v,0,0,d/2],[1.9,2,2.4,A%2?b:h,0,S*.5,d-.6]])}),i(m,[[3.4,3.4,3.4,p,-1.8,S*.6,1]])}e.stance([.35,-.55],[-.25,-1.3]);let M=e.grip(l,{x:1,z:-14,strike:"keep"});e.motes(M,8,(S,m,d)=>{let v=m*9+S*.8,A=e.fr(m*1.4+S/8);d.x=Math.cos(v)*(3.4+A*1.6),d.y=Math.sin(v)*(3.4+A*1.6),d.z=-1+A*4,d.s=1.2*(1-A)+.3,d.c=S%3?x:15268863})},Phantom(n,e){let{A:t,I:i,R:s,aura:r}=e,a=2775624,o=2050618,l=3500630,c=7332e3;e.eyes(7332e3,10485744),n.clear(n.legL,n.legR),Un(e,a),Tr(e,a,o,{w:21,rag:2.6}),e.robe({c:a,d:o,e:l,z:15.4,len:15,a:[11,15],b:[15,21],n:3,rag:3.6,f:o,fw:3.4}),t(i,[[1,1.2,13,c,5.4,0,21,1]]),e.hood(2775624,3832418,{d:o}),Yt(e,h=>{e.arm(h,a,c),e.sleeve(h,a,{w:7.6,e:l,in:663576}),t(h,[[4,4,3.4,c,0,0,-13.6,1]])}),e.motes(r,16,(h,f,p)=>{let _=e.fr(f*.35+h/16),b=h*2.4+f*.9+_*3;p.x=Math.cos(b)*(8+_*6),p.y=Math.sin(b)*(9+_*6),p.z=4+_*34,p.s=(2.6-_*2)*(h%3?1:1.4),p.c=_<.25?12582888:h%2?c:3844216}),e.stance([.3,-.7],[-.3,-.7]);let u=e.grip(s,{x:2,z:-16.4,strike:"keep"});Gl(e,u,2.2,10485744,0,0,0,1),e.motes(u,6,(h,f,p)=>{let _=f*4+h;p.x=Math.cos(_)*3.4,p.y=Math.sin(_)*3.4,p.z=Math.sin(f*3+h)*2,p.s=1,p.c=c})},Pyromancer(n,e){let{p:t,A:i,g:s,I:r,L:a,R:o}=e,l=3811876,c=2760218,u=4863534,h=14250026,f=6957596;e.eyes(16747050,16760928),Un(e,l),i(r,[[1,1.2,13,h,5.3,2,21],[1,1.2,13,h,5.3,-2,21]]),Tr(e,f,4857364,{w:20}),e.robe({c:l,d:c,e:u,z:15,len:11.5,a:[11.4,15],b:[15,20],n:2,rag:2,f:c,fw:3.6,fe:h}),i(r,[[11,14.6,2.4,9054746,0,0,15.6]]);let p=s(r,4,4.6,14.4);i(p,[[1,2,6,9054746,0,0,-3],[1,1.6,1.4,h,0,0,-6.4]]),Kn(e,g=>i(g,[[5.8,5.2,5,c,0,0,-6]])),Zn(e,wn,2759184),e.hood(f,9058852,{d:4857364}),Yt(e,g=>{e.arm(g,l,2759188),e.sleeve(g,l,{w:7,e:h})});let _={n:22,r:3.4,h:16,s:3.6,cols:[16773280,16762968,16747056,16734748,12593680]};e.flame(a,2,0,-15.6,_),e.stance([.4,-.55],[-.4,-.55]);let b=e.grip(o,{x:2,z:-15.6,strike:"keep"});e.flame(b,0,0,0,_),t(b,2.4,2.4,2.4,16769152,0,0,.6,1)},Chronomancer(n,e){let{A:t,g:i,I:s,R:r,live:a,aura:o}=e,l=2105900,c=1381918,u=6965802,h=7329535;us(e,l,c,{under:u,ow:5.4,len:13}),t(s,[[1.2,3,2.4,15262936,5.7,0,27.4],[1.3,1.6,4,3832504,6,0,25.6],[1,.6,5,$e,5.85,1.2,19.6,0,.6],[1.2,1,1,$e,5.9,0,22.4],[1.2,1,1,$e,5.9,0,19.6]]),Mi(e,l,1841688),Yt(e,_=>{e.arm(_,l,1578e4),t(_,[[5.2,5.2,1.8,c,0,0,-10.2]])});let f=i(o,-10,0,25);for(let _=0;_<36;_++){let b=_/36*Math.PI*2;e.veil(f,.8,_%3?1.6:2.6,_%3?1.6:2.6,_%3?3844320:h,0,Math.cos(b)*19,Math.sin(b)*19)}for(let _=0;_<12;_++){let b=_/12*Math.PI*2;e.veil(f,.8,1.4,3.4,12579071,0,Math.cos(b)*15.6,Math.sin(b)*15.6,b,0,0)}e.veil(f,.8,1.2,11,h,.2,0,4.6),e.veil(f,.8,1.2,8,h,.2,3,-1,1.2,0,0),a.push((_,b)=>{f.rotation.x=b*.25}),e.stance([.2,-.9],[-.12,-1.25]);let p=e.grip(r,{up:1,x:2.6,z:-15.6,strike:"keep"});zh(e,p,3.8,1.4,$e,0,0,0),zh(e,p,3.1,1.6,15268095,.2,0,0,1),t(p,[[1.7,.5,2.6,c,.6,0,1.1],[1.7,1.8,.5,c,.6,.8,0],[1.6,1.6,1.6,$e,0,0,4.4],[2.2,.8,.8,$e,0,0,5.6]]),e.motes(p,6,(_,b,g)=>{let x=e.fr(b*.6+_/6),y=_*1.05+b*1.3;g.x=.4,g.y=Math.cos(y)*(4.6+x*3),g.z=Math.sin(y)*(4.6+x*3),g.s=1.2*(1-x)+.2,g.c=h})},Beastmaster(n,e){let{p:t,A:i,I:s,H:r,R:a}=e,o=12882024,l=6965806,c=9077880,u=6972504,h=5913120;Un(e,l),i(s,[[1.2,1.8,17,wn,5.6,0,22,0,.6],[1.2,1.8,17,wn,5.7,0,22,0,-.6],[1.6,2.4,2.4,10129536,6.2,0,22.4],[1,6,6,o,5.1,0,26.6]]),kl(e,wn,14.6,{buckle:10127978}),i(s,[[3,3.4,3.4,l,4.6,5,12.6],[10.8,14.4,4,5913120,0,0,11.6]]),Tr(e,c,u,{w:21,q:13,rag:2.4});for(let p=0;p<6;p++)t(s,3,3,2.4,p%2?c:10130568,-3+p*5%7-3,-8+p*3.2,30);Kn(e,p=>i(p,[[5.9,5.4,9,4868676,0,0,-5],[6.2,5.8,1,wn,0,0,-3.4],[6.2,5.8,1,wn,0,0,-6.6]])),Zn(e,6965802,c,{h:6}),Yt(e,p=>{e.arm(p,o,o,{w:4.8}),i(p,[[5.6,5.6,4.6,l,0,0,-10.2],[5.8,5.8,.8,wn,0,0,-8]])}),i(r,[[3,11,6,h,8.4,0,1.4],[2.4,8,3.4,h,8.8,0,-1.6],[1.6,4,2,h,9.4,0,-3.4],[1.4,5,1.4,h,9.6,0,4.6]]),e.stance([.3,-.95],[-.2,-1.1]);let f=e.grip(a,{up:1,x:1.2,z:-14,carry:[.35,-.2,0],reach:26});i(f,[[1.6,1.6,36,Hs,0,0,4],[2,2,2.4,wn,0,0,20.6],[1.4,3.6,6,oi,0,0,24.6],[1.2,2.4,3,oi,0,0,28.6],[1,1,2,13685980,0,0,31]])},Voidwalker(n,e){let{p:t,A:i,g:s,I:r,R:a,live:o,aura:l}=e,c=1315882,u=921120,h=1842232,f=9067248,p=[14207231,16777215,11043071];e.eyes(10506456,12615935),n.clear(n.legL,n.legR),Un(e,c),Tr(e,c,u,{w:21,rag:2});let _=e.robe({c,d:u,e:h,z:15.4,len:15,a:[11,15],b:[16,22],n:3,rag:3.2}),b=e.cape(r,{x:-6.2,z:27.6,len:24,w:18,w2:24,c,c2:1579066,lin:657944,n:5,rag:2});_.forEach((y,w)=>{for(let M=0;M<4;M++)t(y,.6,.9,.9,p[M%3],e.rnd(w*9+M)>.5?6:-6,(e.rnd(w*5+M)-.5)*14,-1-e.rnd(w*3+M)*4,1)}),b.forEach((y,w)=>{for(let M=0;M<4;M++)t(y,.6,.9,.9,p[M%3],-1,(e.rnd(w*5+M+40)-.5)*16,-1-e.rnd(w*3+M+40)*4,1)});for(let y=0;y<8;y++)t(r,.6,.9,.9,p[y%3],5.3,(e.rnd(y)-.5)*11,15+e.rnd(y+7)*12,1);e.hood(1842228,2763336,{d:u}),Yt(e,y=>{e.arm(y,c,2759232),e.sleeve(y,c,{w:7.4,e:h})}),i(a,[[1,1,9,f,2.5,.6,-8.6,1],[1,1,4,f,2.5,-.8,-5.6,1]]),e.motes(l,10,(y,w,M)=>{let S=e.fr(w*.3+y/10);M.x=-4+Math.cos(y*2.4)*6,M.y=Math.sin(y*2.4)*8,M.z=2+S*6,M.s=2.6-S*2,M.c=y%2?2759248:1708080}),e.stance([.3,-.75],[-.15,-1.3]);let g=e.grip(a,{up:1,x:2,z:-19,strike:"keep"});Gl(e,g,2.3,328458,0,0,0);let x=s(g,0,0,0);for(let y=0;y<16;y++){let w=y/16*Math.PI*2;t(x,1,1.6,1.6,y%2?f:13150463,0,Math.cos(w)*4.2,Math.sin(w)*4.2,1)}o.push((y,w)=>{x.rotation.x=w*2.2}),e.motes(g,8,(y,w,M)=>{let S=e.fr(w*1.2+y/8),m=y*.8-w*3;M.x=0,M.y=Math.cos(m)*7*(1-S),M.z=Math.sin(m)*7*(1-S),M.s=1.2*(1-S)+.2,M.c=y%2?f:14733567})},Exorcist(n,e){let{p:t,A:i,g:s,I:r,H:a,L:o,R:l}=e,c=2105900,u=1447711,h=2763832,f=15261896;Un(e,c),e.robe({c,d:u,e:h,z:15,len:13.6,a:[11.2,14.6],b:[14.6,18.4],n:3,f:u,fw:2.6}),i(r,[[1.2,3,1.6,16185074,5.6,0,28.2],[1,1,12,u,5.3,0,21]]);for(let b=0;b<5;b++)t(r,1.1,.8,.8,3816520,5.6,0,26-b*2.2);for(let b of[1,-1])i(r,[[1.2,2.6,17,f,5.6,b*3.6,21.4],[1.3,1.6,.6,$e,5.8,b*3.6,15.4],[1.3,.6,1.6,$e,5.8,b*3.6,15.4],[1.2,2.6,4,f,-5.6,b*3.6,27]]);i(r,[[1.2,1,5,$e,6.1,0,21.8],[1.2,3.4,1,$e,6.1,0,23],[1,.5,4,12099680,5.9,1,25.4,0,.5],[1,.5,4,12099680,5.9,-1,25.4,0,-.5]]),Kn(e,b=>i(b,[[5.8,5.2,5,u,0,0,-6]])),Zn(e,1710622,1052690),Yt(e,b=>{e.arm(b,c,1578e4),e.sleeve(b,c,{w:6.6,e:u})}),i(a,[[1.2,9.4,3.6,10132118,9.1,0,1.6],[1.2,3,1.2,10132118,9.2,0,3.8]]);let p=s(o,2.4,0,-15.6);i(p,[[4.6,2.6,6.2,1710624,0,0,0],[4.2,2.8,5.6,f,.3,0,0],[.4,2.7,3,$e,2.4,0,.4],[.4,2.7,1,$e,2.4,0,1.2],[4.8,.6,.8,13117480,-.4,0,-3.6]]),e.stance([.25,-1.15],[-.2,-.95]);let _=e.grip(l,{hang:1,x:1,z:-14});i(_,[[.6,.6,9,12099680,0,0,-4.5],[4.6,4.6,4.4,$e,0,0,-11.2],[3.2,3.2,1.4,$e,0,0,-8.4],[1.6,1.6,1.4,$e,0,0,-7.2],[5,5,1,12092970,0,0,-13.6],[1.2,1.4,2.6,16767072,2.35,0,-11.2,1],[1.4,1.2,2.6,16767072,0,2.35,-11.2,1],[1.4,1.2,2.6,16767072,0,-2.35,-11.2,1]]),e.motes(_,8,(b,g,x)=>{let y=e.fr(g*.8+b/8);x.x=Math.sin(b*2.4)*2*(1+y*2),x.y=Math.cos(b*2.4)*2*(1+y*2),x.z=-10+y*12,x.s=1.2*(1-y)+.2,x.c=y<.4?16773280:16760896})},"Gravity Mage"(n,e){let{p:t,A:i,g:s,I:r,R:a,live:o,aura:l}=e,c=2761784,u=1972778,h=8014552,f=10514687,p=3810400;us(e,c,u,{under:3813456,ow:3.6,len:10,collar:!1}),i(r,[[1,1.2,15,h,5.6,2.6,21],[1,1.2,15,h,5.6,-2.6,21],[1.4,3,3,f,5.9,0,25.4,1],[1.5,1.4,1.4,14733567,6.1,0,25.6,1],[10.8,14.4,1.8,4860538,0,0,14.8]]);for(let y of[1,-1])i(r,[[6,2,7,c,-1.6,y*7.6,31.6],[6,.6,7,h,-1.6,y*6.7,31.6]]);i(r,[[2,13,7,c,-5.2,0,31.6]]),e.cape(r,{x:-6.4,z:28,len:22,w:18,w2:23,c:p,c2:3416154,lin:5913248,n:5,wrap:3}).forEach((y,w)=>{for(let M=0;M<3;M++)t(y,.6,.9,.9,M%2?16777215:13152511,-1,(e.rnd(w*7+M)-.5)*15,-1-e.rnd(w*3+M)*3,1)}),Mi(e,c),Zn(e,4860538,2759242,{h:5}),Yt(e,y=>{e.arm(y,c,1578e4),i(y,[[5.4,5.4,2,h,0,0,-10.4]])});let b=[[0,1],[1.6,.8],[3.2,1.1],[4.7,.7]].map(([y,w],M)=>{let S=s(l,0,0,0);return i(S,[[4*w,3.6*w,3.4*w,8022618,0,0,0],[2.6*w,3*w,1.6*w,10127992,.6,0,1.6*w],[2*w,2*w,1.4*w,5917760,-.8,.8,-1.6*w]]),{q:S,a0:y,i:M}});o.push((y,w)=>{b.forEach(M=>{let S=M.a0+w*.55;M.q.position.set(Math.cos(S)*17,Math.sin(S)*17,22+Math.sin(w*1.3+M.i*2)*5+M.i*3),M.q.rotation.set(w*.4+M.i,w*.3,w*.5)})}),e.stance([.35,-.75],[-.25,-1.1]);let g=e.grip(a,{up:1,x:2,z:-17,strike:"keep"});Gl(e,g,2,328458,0,0,0);let x=s(g,0,0,0);for(let y=0;y<14;y++){let w=y/14*Math.PI*2;t(x,1,1.4,1.4,y%2?h:f,Math.cos(w)*3.8,Math.sin(w)*3.8,0,1)}o.push((y,w)=>{x.rotation.z=w*2.6})},Druid(n,e){let{p:t,A:i,I:s,H:r,L:a,R:o}=e,l=3828266,c=2775584,u=4880948,h=6965802,f=9071178,p=9170571;e.eyes(10157936),Un(e,h),i(s,[[1.2,1.8,17,c,5.6,0,22,0,.6],[1,3,3,u,5.6,-2.8,25.6],[1,2.4,2.4,u,5.6,2.4,19.4]]),e.robe({c:5914664,d:4863008,e:h,z:15,len:7.6,a:[11,14.6],b:[13.4,17.4],n:2,rag:2.2}),i(s,[[11,14.6,1.6,9075274,0,0,15.2]]),Tr(e,l,c,{w:21,rag:2.8}),e.cape(s,{x:-6.4,z:27,len:20,w:17,w2:22,c:l,c2:c,lin:2771486,n:5,wrap:3,rag:2.2}),Kn(e,g=>i(g,[[5.8,5.2,9,5914664,0,0,-5],[6,5.4,1,3811864,0,0,-3],[6,5.4,1,3811864,0,0,-7]])),Zn(e,h,wn,{h:4}),Yt(e,g=>{e.arm(g,l,8018490),e.sleeve(g,l,{w:7,e:u})}),e.hood(3824168,u,{d:2771486});for(let g of[1,-1])i(r,[[2,2,8,f,-2,g*6,22.4,0,g*.25],[2,2,6,f,-2,g*8.4,28.4,0,g*.5],[2,2,5,f,-2,g*11,31.4,0,g*.9],[1.8,1.8,5,f,.4,g*7,28.6,0,-g*.2,.4],[1.8,1.8,4,f,-2,g*10.4,25.4,0,g*1.2],[1.6,1.6,3.4,11044970,-1.6,g*12.6,33.8,0,g*.4]]);let _={n:20,r:3.2,h:15,s:3.4,cols:[15269848,12124058,p,3852378,1735226]};e.flame(a,2,0,-15.6,_),e.stance([.4,-.6],[-.4,-.6]);let b=e.grip(o,{x:2,z:-15.6,strike:"keep"});e.flame(b,0,0,0,_),t(b,2.2,2.2,2.2,14221256,0,0,.6,1)},Cyborg(n,e){let{A:t,I:i,H:s,L:r,R:a,live:o}=e,l=5922920,c=8028812,u=3817544,h=7329535;Un(e,l),t(i,[[1.6,12,9,c,5.4,0,24.4],[1.2,3.6,3.6,h,6.4,0,24.6,1],[1.4,5,5,u,6,0,24.6]]);for(let x=0;x<3;x++)t(i,[[1.4,4.6,2,c,5.4,2.6,18.6-x*2.3],[1.4,4.6,2,c,5.4,-2.6,18.6-x*2.3]]);t(i,[[11,14.6,2,u,0,0,14.2],[11,15,1.6,c,0,0,28.8],[1.6,12,10,c,-5.4,0,23.6]]),e.arm(a,l,10134702,{w:5}),t(a,[[5.6,5.6,5,c,0,0,-9],[5.8,5.8,4.6,10134702,0,0,-13.4],[1.2,5.8,1,u,2.4,0,-12]]),e.arm(r,6975608,9081500,{w:5}),t(r,[[5.4,5.4,2,u,0,0,-6.4],[1,1,9,h,2.7,0,-8,1],[5.6,5.6,4.4,9081500,0,0,-13.2],[1,1,1,h,2.9,1.6,-13,1],[1,1,1,h,2.9,-1.6,-13,1]]),Yt(e,x=>t(x,[[7.6,7.6,4.6,c,0,0,.6],[8,8,1,u,0,0,-1.6]])),Kn(e,x=>t(x,[[6.6,6,6,6975608,.2,0,-3],[2,5.6,3,c,3,0,-6.4],[1,1,1,h,4,0,-6.4,1],[6.8,6.2,4.4,l,.2,0,-9.4]])),Zn(e,u,6975608);for(let x of[1,-1])t(s,[[4,2,5,u,0,x*9.6,7.4],[2,1.4,2,h,1.4,x*10.4,7.4,1]]);t(s,[[1.2,1.2,6,u,4.6,-9.8,3.6,0,0,.6],[1.6,1.6,1.6,u,7.4,-9.6,1.4]]);let f=e.ropes(10,9100543,1),p=e.v3(0,0,0),_=e.v3(0,0,0),b=e.v3(0,0,0),g=e.v3(0,0,0);o.push((x,y)=>{let w=Math.floor(y*16);for(let M=0;M<2;M++){e.at(r,2,0,-14,p);let S=e.rnd(w+M*13)>.3;g.copy(p);for(let m=0;m<5;m++){if(!S){f.set(M*5+m,p,p,.01);continue}b.set(p.x+(e.rnd(w+m*3+M*7)-.5)*12,p.y+(e.rnd(w+m*5+M)-.5)*12,p.z+(e.rnd(w+m*7+M*3)-.3)*14),_.copy(g).lerp(b,.6),f.set(M*5+m,g,_,.7),g.copy(_)}}}),e.stance([.25,-.8],[-.25,-.8])},Illusionist(n,e){let{A:t,g:i,I:s,H:r,L:a,R:o,aura:l}=e,c=2105900,u=1381918,h=10491928,f=15790320;us(e,c,u,{under:h,ow:5.4,len:9,tail:6,collar:!1,btn:$e}),t(s,[[1.1,2.6,5,f,5.6,0,26.4],[1.3,1.6,1.6,13113368,6,0,28.2],[1.2,1.6,2.2,13113368,6,1.5,28.2],[1.2,1.6,2.2,13113368,6,-1.5,28.2],[1.2,1,1,$e,5.9,0,22],[1.2,1,1,$e,5.9,0,19.6]]),e.cape(s,{x:-6.6,z:28,len:24,w:19,w2:25,c:u,lin:h,n:5,wrap:3.6});for(let g of[1,-1])t(s,[[2,1.4,9,u,-3.6,g*8.6,32.4,0,g*.2],[2,.6,8,h,-3.4,g*7.8,32.4,0,g*.2]]);t(s,[[1.4,15,8,u,-6,0,32]]),Mi(e,c,1381391),Yt(e,g=>{e.arm(g,c,f),t(g,[[5,5,1.6,f,0,0,-11.2]])});let p=i(r,-.5,0,15.8,0,-.06,0);t(p,[[22,22,1.4,u,0,0,0],[14,14,12,c,-.4,0,6.6],[14.4,14.4,2.4,13113368,-.4,0,2.2],[14.6,14.6,.8,2763830,-.4,0,12.4]]),t(r,[[1.4,7,1.6,u,10.3,0,3.4],[1.4,1.6,2.2,u,10.3,4,4.3],[1.4,1.6,2.2,u,10.3,-4,4.3],[1.4,1.2,1.2,u,10.3,5,5.6],[1.4,1.2,1.2,u,10.3,-5,5.6]]);let _=i(a,2,0,-15.6);t(_,[[.5,3.2,4.6,f,0,0,0],[.55,1.2,1.2,13113368,.05,0,.4]]),e.motes(l,8,(g,x,y)=>{let w=e.fr(x*.5+g/8),M=g*2.4+x;y.x=Math.cos(M)*(10+w*4),y.y=Math.sin(M)*(10+w*4),y.z=10+w*30,y.s=1.4*(1-w)+.2,y.c=g%2?13664511:16777215}),e.stance([.3,-.9],[-.2,-1.3]);let b=e.grip(o,{up:1,x:2.4,z:-15,strike:"keep"});for(let g=0;g<4;g++){let x=(g-1.5)*1.3,y=(g-1.5)*.32;t(b,[[.5,3.4,4.8,g%2?f:16183524,-g*.1,x,0,0,y],[.55,1.2,1.2,g%2?13113368:u,.05-g*.1,x+Math.sin(y)*-.6,Math.cos(y)*.6,0,y]])}}},$d={"Wolf Form"(n,e){n.ownHead=1,n.clear(n.head,n.legL,n.legR);let{A:t,g:i,I:s,H:r,live:a}=e,o=2502730,l=1581114,c=3424350,u=4861984,h=9071178,f=2759184,p=3810324,_=15788760,b=16764992,g=14200896;us(e,o,l,{under:10132104,ow:6,len:10.6,collar:!1,btn:c}),t(s,[[1.1,2.4,5,15920344,5.7,0,26],[1.3,1.4,8,11542560,6,0,23.2],[1.4,2.2,1.6,8392720,6.1,0,19.4],[1.4,2.6,3,g,5.9,4.8,24.6],[1.5,1.2,1.2,16773280,6.1,4.8,25,1],[10.8,14.4,1.8,l,0,0,15],[12,16,3,13148256,-.4,0,29.4],[6,14,4.4,u,-4,0,31.2],[2,12,2,f,-6.8,0,29.6]]);let x=i(s,-5.6,0,14.4,0,.85,0);t(x,[[5.2,5.2,3,f,0,0,-1],[5,5,12,u,0,0,-6.4],[4,4,4.4,h,0,0,-14]]),a.push((w,M)=>{x.rotation.x=Math.sin(M*(3+7*n.flow))*.35-(n.swS||0)*.5,x.rotation.y=.85+n.flow*.35}),Kn(e,w=>t(w,[[6.4,6,9.4,2766160,0,0,-5],[6.6,6.2,1.2,l,0,0,-1.2],[9,6.6,3,p,1.6,0,-11.8],[9.2,6.8,.9,1707526,1.6,0,-13],[1.4,1,1.6,_,6.4,1.8,-12],[1.4,1,1.6,_,6.4,-1.8,-12]])),Yt(e,w=>{e.arm(w,o,u,{w:5.4,l:12.6}),t(w,[[6.2,6.2,2.2,l,0,0,-10.4],[6.4,6.4,1.6,h,0,0,-12],[5.8,5.8,4.4,u,0,0,-14.2]]);for(let M=-1;M<=1;M++)t(w,[[1.2,1.2,4,_,2.2,M*1.9,-17.8,0,0,-.35]])}),t(r,[[13,14,12,u,-.5,0,6.6],[11,12,3,f,-1,0,13.4],[8,8,6.4,h,9,0,3.6],[6,7,2.4,u,9.4,0,7.2],[2.2,3.2,2.2,1052688,13.3,0,5.8],[7,7.4,1.6,8394776,9.5,0,.4],[1,1,1.6,_,12.6,2.4,1.2],[1,1,1.6,_,12.6,-2.4,1.2],[1,1,1.4,_,12.6,.9,1.4],[1,1,1.4,_,12.6,-.9,1.4],[6,15,3,f,-1,0,-.6],[1,2.4,2,b,6.2,3.2,8.6,1],[1,2.4,2,b,6.2,-3.2,8.6,1],[1.2,3,1,f,6.3,3.2,10.2],[1.2,3,1,f,6.3,-3.2,10.2]]);for(let w of[1,-1])t(r,[[6,2.4,6,u,0,w*7.6,4,0,w*-.2],[3,3,7,u,-2,w*4.8,16,0,w*-.15],[1,1.6,4,h,-.4,w*4.8,15.8,0,w*-.15]]);let y=i(r,0,0,13.6,0,-.1,0);t(y,[[14.6,14.6,4.4,o,-1,0,1.8],[15,15,1.2,l,-1,0,-.2],[6,13,1.2,1052696,6.4,0,-.4],[1,3,3,g,6.2,0,2.4],[1.1,1.6,1.6,16773280,6.3,0,2.4,1]]),e.stance([.35,-.55],[-.35,-.55])}};var Hh=40*Math.PI/180,hi=Math.sin(Hh),fs=Math.cos(Hh),La=Math.SQRT1_2,gn=[La,-La],Dt=[-La,-La],Kx=-Math.PI/4,$x=n=>n/Math.sqrt(hi);function c0(n,e,t,i,s,r=4e3){let a=2*s/t,o=2*s/i,l=gn[0]*n+gn[1]*e,c=Dt[0]*n+Dt[1]*e;return[a*gn[0],a*gn[1],0,-a*l,o*Dt[0]*hi,o*Dt[1]*hi,o*fs,-o*hi*c,Dt[0]*fs/r,Dt[1]*fs/r,-hi/r,-fs*c/r,0,0,0,1]}function jx(n,e,t,i,s,r,a,o){let l=n-i,c=e-s;return{x:r/2+o*(l*gn[0]+c*gn[1]),y:a/2-o*((l*Dt[0]+c*Dt[1])*hi+t*fs)}}function Qx(n,e,t,i,s,r,a,o=0){let l=(n-s/2)/a,c=(r/2-e)/a,u=(c-o*fs)/hi;return{x:t+l*gn[0]+u*Dt[0],y:i+l*gn[1]+u*Dt[1]}}function Wh(n,e,t,i){return((n-t)*Dt[0]+(e-i)*Dt[1])*fs}function Jx(n,e,t){return(n/(2*t)+e/(2*t)/hi)*La}function Xh(n,e,t,i,s,r,a,o=60){let l=n-t,c=e-i,u=l*gn[0]+c*gn[1],h=(l*Dt[0]+c*Dt[1])*hi;return Math.abs(u)<s/(2*a)+o&&h>-r/(2*a)-o-120&&h<r/(2*a)+o}var h0=[Dt[0]*hi,Dt[1]*hi,fs],u0=30*Math.PI/180,Wi=10,e_=new Wt({color:16765530,transparent:!1,opacity:.34,depthWrite:!1,depthFunc:lr,blending:Wn,blendEquation:ln,blendSrc:Pn,blendDst:ni,blendSrcAlpha:Xn,blendDstAlpha:An});function t_(n){let e=Math.sin(n.th),t=Math.cos(n.th),i=n.roll||0,s=Math.cos(i),r=Math.sin(i),a=[gn[0],gn[1],0],o=[Dt[0]*e,Dt[1]*e,t];return n.R=[a[0]*s+o[0]*r,a[1]*s+o[1]*r,o[2]*r],n.U=[o[0]*s-a[0]*r,o[1]*s-a[1]*r,o[2]*s],n.F=[Dt[0]*t,Dt[1]*t,-e],n.V=o,n.R0=a,n.D=n.persp?n.H/(2*n.s*Math.tan((n.fov||u0)/2)):0,n.far=n.D+6e3,n.persp&&(n.Fh=[Dt[0],Dt[1],0],n.E=[n.cx-n.D*n.F[0],n.cy-n.D*n.F[1],-n.D*n.F[2]],n.Dw=n.D*t,n.fx=n.s*n.Dw,n.fy=n.fx*t,n.tn=e/t,n.cr=s,n.sr=r),n}var Vh=(n,e,t,i)=>n[0]*e+n[1]*t+n[2]*i;function qh(n,e=4e3){let{R:t,U:i,F:s,cx:r,cy:a}=n,o=t[0]*r+t[1]*a,l=i[0]*r+i[1]*a,c=s[0]*r+s[1]*a;if(!n.persp){let L=2*n.s/n.W,F=2*n.s/n.H;return[L*t[0],L*t[1],L*t[2],-L*o,F*i[0],F*i[1],F*i[2],-F*l,s[0]/e,s[1]/e,s[2]/e,-c/e,0,0,0,1]}let{R0:u,Fh:h,E:f,fx:p,fy:_,tn:b,cr:g,sr:x}=n,y=Wi,w=n.far,M=(w+y)/(w-y),S=-2*w*y/(w-y),m=h[0]*f[0]+h[1]*f[1],d=[p*u[0],p*u[1],0,-p*(u[0]*f[0]+u[1]*f[1])],v=[_*b*h[0],_*b*h[1],_,-_*(f[2]+b*m)],A=[h[0],h[1],0,-m],E=2/n.W,T=2/n.H;return[...[0,1,2,3].map(L=>E*(g*d[L]+x*v[L])),...[0,1,2,3].map(L=>T*(g*v[L]-x*d[L])),M*A[0],M*A[1],0,M*A[3]+S,...A]}function Yh(n,e,t,i=0){return n.persp?n.Fh[0]*(e-n.cx)+n.Fh[1]*(t-n.cy):Vh(n.F,e-n.cx,t-n.cy,i)}function Lr(n,e,t,i=0){if(n.persp){let{R0:l,Fh:c,E:u}=n,h=e-u[0],f=t-u[1],p=c[0]*h+c[1]*f,_=Math.max(p,Wi),b=n.fx*(l[0]*h+l[1]*f)/_,g=n.fy*((i-u[2])/_+n.tn);return{x:n.W/2+n.cr*b+n.sr*g,y:n.H/2-(n.cr*g-n.sr*b),k:n.fx/_,w:p}}let s=e-n.cx,r=t-n.cy,a=Vh(n.R,s,r,i),o=Vh(n.U,s,r,i);return{x:n.W/2+n.s*a,y:n.H/2-n.s*o,k:n.s,w:1}}function Ql(n,e,t,i=0){let s=(e-n.W/2)/n.s,r=(n.H/2-t)/n.s,{R:a,U:o,F:l}=n;if(!n.persp){let w=[n.cx+s*a[0]+r*o[0],n.cy+s*a[1]+r*o[1],s*a[2]+r*o[2]],M=(i-w[2])/l[2];return{x:w[0]+M*l[0],y:w[1]+M*l[1]}}let{R0:c,Fh:u,E:h,cr:f,sr:p}=n,_=e-n.W/2,b=n.H/2-t,g=(f*_-p*b)/n.fx,x=(p*_+f*b)/n.fy-n.tn,y=x<-1e-4?(i-h[2])/x:n.far;return{x:h[0]+y*(u[0]+g*c[0]),y:h[1]+y*(u[1]+g*c[1])}}function Zh(n,e,t,i=60){let s=Lr(n,e,t,0);if(n.persp&&s.w<Wi)return!1;let r=s.k*i;return s.x>-r&&s.x<n.W+r&&s.y>-r&&s.y<n.H+r+120*s.k}function Kh(n,e=0){return[[0,0],[n.W,0],[n.W,n.H],[0,n.H]].map(([t,i])=>Ql(n,t,i,e))}function n_(n){let e=Kh(n),t=0;for(let i=0;i<4;i++){let s=e[i],r=e[(i+1)%4];t+=s.x*r.y-r.x*s.y}return Math.abs(t)/2}function i_(n,e=2600){let t=0;for(let i of Kh(n))t=Math.max(t,Math.abs(i.x-n.cx),Math.abs(i.y-n.cy));return Math.min(e,t)}var Qt={skin:1578e4,hair:3811872,hat:7034176,band:3812384,coat:13808774,coatD:12098156,shirt:3752014,tie:9054762,legs:4866616,shoe:2106156,eye:1844272,gun:2763828},s_=.28;function r_(n,e=1){let{w:t,h:i,front:s,side:r,back:a,cx:o,sx:l,top:c,k:u}=n,h=(S,m,d)=>m>=0&&d>=0&&m<t&&d<i&&S[(d*t+m)*4+3]>100,f=(S,m,d)=>{let v=(d*t+m)*4;return S[v]<<16|S[v+1]<<8|S[v+2]},p=Math.ceil(t/e),_=Math.ceil(i/e),b=new Uint8Array(p*p*_),g=(S,m,d)=>b[(d*p+m)*p+S],x=S=>S*e+(e>>1);for(let S=0;S<_;S++)for(let m=0;m<p;m++)if(h(s,x(m),x(S)))for(let d=0;d<p;d++)h(r,x(d),x(S))&&(b[(S*p+d)*p+m]=1);let y=[],w=[],M=e*u;for(let S=0;S<_;S++)for(let m=0;m<p;m++)for(let d=0;d<p;d++){if(!g(d,m,S))continue;let v=m+1>=p||!g(d,m+1,S),A=m===0||!g(d,m-1,S),E=d===0||d+1>=p||!g(d-1,m,S)||!g(d+1,m,S),T=S===0||!g(d,m,S-1),L=S+1>=_||!g(d,m,S+1);if(!v&&!A&&!E&&!T&&!L)continue;let F=x(d),P=x(S),U=x(m),V=Math.round(2*o-F-1),z;v?z=f(s,F,P):A?z=h(a,V,P)?f(a,V,P):f(s,F,P):E&&!T&&U>=l-(n.face||0)?z=f(s,F,P):z=f(r,U,P),y.push((U-l)*u,(F-o)*u,(c-P)*u,z),w.push((v?1:0)|(A?2:0)|(d+1>=p||!g(d+1,m,S)?4:0)|(d===0||!g(d-1,m,S)?8:0)|(T?16:0)|(L?32:0))}return{list:y,size:M,seen:w}}function $h(n){let{w:e,h:t,front:i,ax:s,ay:r,k:a,z0:o}=n,l=[];for(let c=0;c<t;c++)for(let u=0;u<e;u++){let h=(c*e+u)*4;if(i[h+3]<=100)continue;let f=i[h]<<16|i[h+1]<<8|i[h+2];for(let p=-1;p<=1;p++)l.push((u-s)*a,p*a,o-(c-r)*a,f)}return{list:l,size:a}}var a_=.55,f0=-.3,jh=n=>{let e=new Wt({color:n});return e.onBeforeCompile=t=>Er(e,t),e};function o_(){let n=new It({color:16777215}),e={value:0};return n.userData.flash=e,n.onBeforeCompile=t=>{Er(n,t),t.uniforms.uFlash=e,t.fragmentShader=`uniform float uFlash;
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance+=diffuseColor.rgb*`+a_.toFixed(2)+"+vec3(uFlash);")},n}var Qh=cs(1,1,1);function Pr(n,e){let t=e.list.length/4,i=o_(),s=new kn(Qh,i,Math.max(1,t)),r=new Ct,a=new Oe;for(let o=0;o<t;o++){let l=o*4;r.position.set(e.list[l],e.list[l+1],e.list[l+2]),r.scale.setScalar(e.size),r.updateMatrix(),s.setMatrixAt(o,r.matrix),a.setHex(e.list[l+3]),s.setColorAt(o,a)}return s.count=t,s.castShadow=!0,s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),n&&((n.vmats||(n.vmats=[])).push(i),(n.vmeshes||(n.vmeshes=[])).push(s)),s}var ds=new WeakMap,Kl=(n,e)=>{let t=ds.get(n);return t||(t=r_(n,e),ds.set(n,t)),t};function d0(n){let e=new It({color:n});return e.emissive.setHex(n).multiplyScalar(s_),e.userData.base=e.emissive.clone(),e.onBeforeCompile=t=>Er(e,t),e}function Dr(){let n=new Map,e=[],t=new Map,i=h=>(n.has(h)||n.set(h,d0(h)),n.get(h)),s=h=>(t.has(h)||t.set(h,jh(h)),t.get(h)),r=(h,f,p,_,b,g,x,y,w)=>{let M=cs(f,p,_);e.push(M);let S=new lt(M,w?s(b):i(b));return S.position.set(g,x,y),S.castShadow=!w,h.add(S),S},a=new Ke,o=new Ke,l=new Ke;a.add(o),o.position.z=24,o.add(l),l.position.z=-24;let u={root:a,body:o,inner:l,part:r,limb:(h,f,p)=>{let _=new Ke;return _.position.set(h,f,p),l.add(_),_},mats:n,lean:0,wpn:null,wpnG:null,dispose(){e.forEach(h=>h.dispose()),n.forEach(h=>h.dispose()),t.forEach(h=>h.dispose()),(u.vmeshes||[]).forEach(h=>{h.material.dispose(),h.dispose()})}};return u}var Hi=6965802,Ca=4861984,li=11055288,Rr=2763828,jd=14262826,l_={knife:[[1.4,1,8,li,1,0,-19.5],[2,2,3,Ca,1,0,-15.5]],cane:[[1.6,1.6,16,2105900,1,0,-22],[3,3,2,jd,1,0,-14.5]],baton:[[2,2,12,2105900,1,0,-20]],pin:[[3,3,11,13148272,1,0,-20.5],[1.4,1.4,3,Hi,1,0,-14],[1.4,1.4,3,Hi,1,0,-27.5]],wrench:[[2,1.4,12,li,1,0,-20],[2,5,3,li,1,0,-27]],hook:[[1.6,1.6,14,5593696,1,0,-21],[1.6,4,1.6,5593696,1,1.6,-28]],torch:[[3,3,8,Rr,1,0,-18],[3.4,3.4,1.2,16774848,1,0,-22.6,1]],money:[[6,6,6,9075264,1,0,-19],[2,2,2,5917224,1,0,-15.4]],gavel:[[1.6,1.6,10,Hi,1,0,-19],[3,7,3,Ca,1,0,-25]],bat:[[2.4,2.4,12,13146720,1,0,-20],[3.4,3.4,7,13146720,1,0,-28.5]],shovel:[[1.6,1.6,16,Hi,1,0,-22],[1,6,7,li,1,0,-32.5]],cleaver:[[1.8,1.8,5,Ca,1,0,-16],[1.2,8,10,li,1,2.5,-23]],axe:[[2,2,16,11542560,1,0,-22],[1.2,8,6,li,1,3,-28]],pistol:[[3,2.4,9,Rr,1.2,0,-19],[4,2.4,2.6,Rr,3.4,0,-15.2]],wind:[[5.4,5.4,4.4,"wc",0,0,-14.4,1]],camera:[[5,4,4,Rr,1.5,0,-17],[1.5,2.5,2.5,7329535,4.2,0,-17,1]],tommy:[[3,2.4,13,Rr,1.2,0,-21],[4,4,4,Rr,1.2,0,-19],[2,2,3,Hi,1.2,0,-14.5]],blaster:[[3.4,3,10,6975608,1.2,0,-19.5],[3,3,2,"wc",1.2,0,-25.5,1]],candle:[[2.4,2.4,6,15261904,1,0,-17],[1.6,1.6,2.4,"wc",1,0,-21.4,1]],book:[[6,2,8,"wc",2,0,-16],[6.2,1,7.4,15261904,2,1.2,-16]],flask:[[4,4,5,"wc",1.5,0,-17.5,1],[1.6,1.6,2.4,14210248,1.5,0,-14.6]],orb:[[5,5,5,"wc",1.5,0,-17.5,1]],sword:[[2.4,1.2,18,"wc",1,0,-23],[2,6,1.4,Ca,1,0,-14.6]],scythe:[[1.6,1.6,20,Ca,1,0,-24],[1,10,2,li,1,4,-34]],hammer:[[1.8,1.8,14,Hi,1,0,-20],[6,9,6,8026752,1,0,-27]],trident:[[1.6,1.6,20,4885152,1,0,-24],[1,1,5,li,1,0,-36],[1,1,4,li,1,2.5,-35],[1,1,4,li,1,-2.5,-35]],staff:[[2,2,22,Hi,1,0,-25],[3.4,3.4,3.4,"wc",1,0,-37.5,1]],bow:[[1.2,1.6,22,Hi,2.5,0,-15],[1,1,22,15261904,1,0,-15]],spear:[[1.6,1.6,24,Hi,1,0,-26],[2,2,4,li,1,0,-40]],censer:[[1,1,6,9079434,1,0,-17],[4,4,4,jd,1,0,-22]],herb:[[2,2,8,4160058,1,0,-18],[4,4,3,7323466,1,0,-23]],cards:[[3,1,4,15657696,2,0,-16],[3,1,4,10491928,2.4,1,-16.4]],medkit:[[6,3,5,15657696,1,0,-17],[1,1.2,3,13117480,2.6,0,-17]],shield:[[2,12,14,"wc",2.6,0,-10]]},c_={wind:7334143,blaster:3852378,candle:10506456,book:5913210,flask:3852378,orb:10506456,sword:5913226,staff:7332e3,shield:6976648};function h_(n,e){if(n.offA===e||(n.offA=e,n.alpha=void 0,n.offG&&(n.offG.parent.remove(n.offG),n.offG.traverse(s=>{s.isInstancedMesh&&(s.material.dispose(),s.dispose())}),n.offG=null),!e||!n.armL))return;let t=new Ke;(n.wpn==="shield"?n.armR:n.armL).add(t),n.offG=t;let i=ds.get(e);i||(i=$h(e),ds.set(e,i)),t.add(Pr(null,i))}function $l(n,e,t,i){if(n.wpn===e&&n.wpnC===t&&n.wpnA===i)return;if(n.wpn=e,n.wpnC=t,n.wpnA=i,n.alpha=void 0,n.wpnG&&(n.wpnG.parent.remove(n.wpnG),n.wpnG.traverse(o=>{o.isMesh&&o.geometry!==Qh&&o.geometry.dispose(),o.isInstancedMesh&&(o.material.dispose(),o.dispose())})),n.wpnG=null,i){let o=new Ke;(e==="shield"?n.armL:n.armR).add(o),n.wpnG=o,e==="shield"&&(o.rotation.z=Math.PI/2,o.position.set(3,2,4));let l=ds.get(i);l||(l=$h(i),ds.set(i,l));let c=Pr(null,l);o.add(c),n.wpnMat=c.material;return}let s=l_[e];if(!s)return;let r=new Ke;(e==="shield"?n.armL:n.armR).add(r),n.wpnG=r;let a=t||c_[e]||11055288;for(let o of s){let l=cs(o[0],o[1],o[2]),c=o[3]==="wc"?a:o[3],u=new lt(l,o[7]?jh(c):d0(c));u.position.set(o[4],o[5],o[6]),u.castShadow=!o[7],o[7]||n.mats.set("w"+n.mats.size,u.material),r.add(u)}}function u_(n){let e=Dr(),{part:t,limb:i,inner:s}=e;e.legL=i(0,3.6,14),e.legR=i(0,-3.6,14);for(let o of[e.legL,e.legR])t(o,5.5,5,12,Qt.legs,0,0,-6),t(o,8,6,3,Qt.shoe,1.2,0,-12.5);t(s,10,14,7,Qt.coatD,0,0,11.5),t(s,10,14,15,Qt.coat,0,0,22.5),t(s,1,5,11,Qt.shirt,5.2,0,23),t(s,1.2,1.8,8,Qt.tie,5.6,0,22.5),t(s,10.6,14.6,1.6,Qt.band,0,0,16),e.armL=i(0,9,29),e.armR=i(0,-9,29);for(let o of[e.armL,e.armR])t(o,4.6,4.6,13,Qt.coat,0,0,-6.5),t(o,4,4,3,Qt.skin,0,0,-14.3);let r=e.head=i(0,0,30.5);if(n&&n.head)return r.position.z=29.5,e.headTilt=f0,r.add(Pr(e,Kl(n.head))),$l(e,"pistol"),e;t(r,14,14,13,Qt.skin,0,0,6.5),t(r,6,14.4,6,Qt.hair,-4.4,0,8),t(r,14.4,14.4,2,Qt.hair,-.2,0,12.4),t(r,1,2.4,2.8,Qt.eye,7.1,3.2,6.8),t(r,1,2.4,2.8,Qt.eye,7.1,-3.2,6.8),t(r,1,3.2,.8,Qt.hair,7.1,3.2,8.9),t(r,1,3.2,.8,Qt.hair,7.1,-3.2,8.9),t(r,1,7,2.2,13146232,7.1,0,2.2),t(r,1,3,1,9062970,7.2,0,3.4);let a=new Ke;return a.position.set(-1.5,0,14),a.rotation.y=-.18,r.add(a),t(a,17,17,1.6,Qt.hat,0,0,0),t(a,11.6,11.6,6,Qt.hat,0,0,3.6),t(a,12,12,1.6,Qt.band,0,0,1.4),t(a,11.6,4,1.4,5916210,0,0,6.6),$l(e,"pistol"),e}function f_(){let n=new Ke,e={root:n,form:1,frames:new Map,vmats:[],vmeshes:[],dispose(){e.vmeshes.forEach(t=>{t.material.dispose(),t.dispose()})}};return e}function d_(n,e){let t=n.frames.get(e);return t||(t=Pr(n,Kl(e,e.step||2)),n.root.add(t),n.frames.set(e,t)),t}function p_(){return p0({w:"claws"},"Wolf Form",{})}var ci=n=>n?parseInt(String(n).replace("#","").slice(0,6),16):0;function p0(n,e,t){let i=Dr(),s=Yd[e]||Bh[e]||$d[e],r=s&&qd(i,e+(t&&t.head?"":"-")),{part:a,limb:o,inner:l}=i,c=ci(n.s)||1578e4,u=ci(n.h)||3811872,h=ci(n.t)||5592422,f=ci(n.t2)||14540253,p=ci(n.b)||3752014,_=ci(n.f)||2106156,b=ci(n.hc)||3355443,g=ci(n.mc),x=ci(n.wc),y=n.o||"shirt",w=y==="robe"||y==="dress",M=y==="coat";i.legL=o(0,3.6,13),i.legR=o(0,-3.6,13);for(let d of[i.legL,i.legR])a(d,5.5,5,11,w?h:p,0,0,-5.5),a(d,7.5,6,2.6,_,1,0,-11.7);if(!s){if(w?a(l,10,14,9,h,0,0,8.5):M&&a(l,10,14,6,h,0,0,11),a(l,10,13.5,16,h,0,0,21),y==="ribs")for(let d=0;d<4;d++)a(l,1,10,1.4,f,5.3,0,16+d*3.2);else y==="hivis"?(a(l,10.4,13.9,2,f,0,0,19),a(l,10.4,13.9,2,f,0,0,24),a(l,10.4,2,10,f,0,4,22),a(l,10.4,2,10,f,0,-4,22)):y==="falcon"?(a(l,1,9,7,f,5.3,0,23),a(l,1,3,3,15788248,5.6,0,25)):y==="suit"?(a(l,1,4,12,15657696,5.3,0,22),a(l,1.2,1.6,8,f,5.7,0,22.5)):y==="hoodie"?(a(l,1,8,4,f,5.3,0,17),a(l,6,15,4,h,-3,0,29.5)):y==="stripe2"?(a(l,10.4,13.9,2,f,0,0,20),a(l,10.4,13.9,2,f,0,0,24)):y==="vest"||y==="open"||M||w||y==="belt"||y==="sash"?a(l,1,4.5,13,f,5.3,0,21.5):a(l,1,8,4,f,5.3,0,25);a(l,10.6,14.1,1.6,y==="belt"||y==="sash"?f:2761760,0,0,14.5),n.cp&&a(l,1.6,13,17,ci(n.cp),-5.8,0,20)}i.armL=o(0,8.8,28),i.armR=o(0,-8.8,28);let S=n.w==="fist"&&x;for(let d of[i.armL,i.armR])a(d,4.4,4.4,12,h,0,0,-6),a(d,4,4,3,S?x:c,0,0,-13.4);let m=i.head=o(0,0,29.5);if(t&&t.head)i.chibi=1,i.headTilt=f0,s||m.add(Pr(i,Kl(t.head)));else{let d=n.hs==="bald",v=n.m==="void";a(m,13.5,13.5,12.5,v?c||1381918:c,0,0,6.2);let A=n.hat==="hood"||n.hat==="helm"||n.hat==="riot"||n.hat==="falcon"||n.hat==="fire";!d&&!A&&(a(m,13.9,13.9,2.2,u,-.2,0,12),a(m,5,13.9,7,u,-4.4,0,7.5),(n.hs==="long"||n.hs==="pony"||n.hs==="bun"||n.hs==="bob")&&a(m,4,n.hs==="bob"?14:9,n.hs==="long"?11:8,u,-7.6,0,n.hs==="long"?2:3.5));let E=L=>{a(m,1,2.2,2.6,L,6.85,3,7),a(m,1,2.2,2.6,L,6.85,-3,7)};if(n.m==="skull"){a(m,1,3.2,3.2,1381918,6.85,3,6.8),a(m,1,3.2,3.2,1381918,6.85,-3,6.8),a(m,1,1.6,1.6,1381918,6.85,0,3.6);for(let L=-1;L<=1;L++)a(m,1,1.4,1.6,2763314,6.85,L*2.6,1.2)}else if(n.m==="void"){let L=g||f||10506456;a(m,1,2.6,1.8,L,6.85,3,7,1),a(m,1,2.6,1.8,L,6.85,-3,7,1)}else n.m==="goggles"?(a(m,1.6,13.8,3.2,2763314,6.4,0,7.4),a(m,1.2,3.4,2.4,g||7329535,7.2,3,7.4,1),a(m,1.2,3.4,2.4,g||7329535,7.2,-3,7.4,1)):n.m==="glasses"?(E(1844272),a(m,1.2,11,1,2763314,7.1,0,8.4),a(m,1.2,3.2,3,10146024,7.2,3,7,1),a(m,1.2,3.2,3,10146024,7.2,-3,7,1)):n.m==="shade"?a(m,1.4,12,2.6,1052692,7,0,7.2):n.m==="falcon"?(a(m,1.4,12,3,1381918,7,0,7.4),a(m,1.2,2.2,2.6,g||7334143,7.6,2.6,7.4,1),a(m,1.2,2.2,2.6,g||7334143,7.6,-2.6,7.4,1),a(m,1.2,2,2,g||7334143,7.6,0,6,1)):n.m==="domino"?(a(m,1.2,11,2.6,g||2105900,7,0,7.2),E(15657696)):E(1844272);n.m==="bandana"&&a(m,1.2,13.8,4,g||2105900,6.6,0,2.6);let T=n.hat;if(T==="hood")a(m,15,15.5,4,b,-1,0,13.6),a(m,6,15.5,13,b,-5.4,0,6.4),a(m,9,2,11,b,1.8,7.3,6.2),a(m,9,2,11,b,1.8,-7.3,6.2);else if(T==="helm"||T==="riot")a(m,14.8,14.8,8,b,-.4,0,10.4),a(m,2,14.8,2,b,7,0,7),T==="riot"&&a(m,1,12,5,6976648,7.6,0,5.4);else if(T==="fire")a(m,15,15,5,b,-.4,0,14.6),a(m,4,16.4,1.6,b,-8,0,12.4),a(m,17,17,1.4,b,-.4,0,12.2),a(m,1,5,4,15251498,7.6,0,15);else if(T==="falcon")a(m,14.8,14.8,9,b,-.4,0,10.6),a(m,6,2,9,15657696,-3,7.8,15),a(m,6,2,9,15657696,-3,-7.8,15),a(m,4,2,5,15657696,-6.5,8.4,20),a(m,4,2,5,15657696,-6.5,-8.4,20);else if(T==="horn")a(m,3,3,6,b,0,5.6,15),a(m,3,3,6,b,0,-5.6,15),a(m,2.2,2.2,4,b,1.5,6.5,19.5),a(m,2.2,2.2,4,b,1.5,-6.5,19.5);else if(T==="antler")for(let L of[1,-1])a(m,2,2,7,b,-1,L*5,16),a(m,2,4,2,b,-1,L*7,19),a(m,2,2,5,b,-1,L*8.5,21.5),a(m,2,2,4,b,1.6,L*4.8,20);else T==="band"?a(m,14.2,14.2,2,b,0,0,10.6):T==="fedora"||T==="bowler"||T==="top"?(a(m,17,17,1.6,b,-1,0,13.2),a(m,11.6,11.6,T==="top"?10:6,b,-1,0,T==="top"?18.8:16.8),n.hb&&a(m,12,12,1.6,ci(n.hb),-1,0,14.8)):T&&(a(m,14.6,14.6,4,b,-.5,0,14),(T==="cap"||T==="police"||T==="flat")&&a(m,6,12,1.2,b,6,0,12.4))}return s?(r.own(n.w,n.wv||n.w,n.w==="fist"?"fists":n.w),s(i,r),t&&t.head&&!i.ownHead&&r.hull(m,Kl(t.head),i.eyeCols),i.join(),i):(Qd[e]&&Qd[e](i,(d,...v)=>d===i.head&&i.chibi?null:a(d,...v),{S:c,T1:h,T2:f,HC:b,MC:g,WC:x}),$l(i,n.w,x),i)}var Qd={Patriot:(n,e,t)=>{e(n.inner,4,15,3,12066346,1,0,29.6),e(n.inner,1.4,6,3,14166570,5.4,0,27)},Cyborg:(n,e)=>{e(n.armR,5,5,6,10134702,0,0,-3),e(n.armL,5,5,6,10134702,0,0,-3),e(n.inner,1,4,4,7329535,5.4,0,24,1),e(n.head,1,2.6,2.6,16728128,7.1,-3,7.4,1)},Guardian:(n,e,t)=>{e(n.head,2,2,5,t.T2,-1,0,18.5),e(n.inner,4,16,3,t.T2,0,0,29.6)},Ranger:(n,e)=>{e(n.inner,3,4,13,6965802,-6.4,-3,24);for(let t=0;t<3;t++)e(n.inner,1,1,3,15261904,-6.4,-4.4+t*1.4,32)},Inventor:(n,e)=>{e(n.inner,4,10,10,6965802,-7,0,23),e(n.inner,2,2,6,10134702,-8,3,31)},Firefighter:(n,e)=>{e(n.inner,3,8,11,12103840,-6.6,0,23)},Exorcist:(n,e)=>{e(n.inner,1,1.6,8,15255900,5.5,0,23),e(n.inner,1,5,1.6,15255900,5.5,0,25)},Beastmaster:(n,e)=>{e(n.inner,6,15.5,3,9071178,0,0,29.5)},Sage:(n,e)=>{e(n.head,1.6,9,5,12105904,7,0,2)},Chronomancer:(n,e)=>{e(n.inner,1,4.4,4.4,15255900,5.5,0,25),e(n.inner,1.2,.6,1.8,2105900,5.8,0,25.6)},"Gravity Mage":(n,e)=>{e(n.inner,3,3,3,10506456,0,10,36,1),e(n.inner,3,3,3,10506456,0,-10,34,1)},Pyromancer:(n,e)=>{e(n.armL,3,3,3,16747050,0,0,-16.4,1),e(n.armR,3,3,3,16747050,0,0,-16.4,1)},Phantom:(n,e)=>{e(n.inner,1,6,6,7332e3,5.4,0,23,1)},Voidwalker:(n,e)=>{e(n.inner,1,6,6,6965976,5.4,0,23,1)},Illusionist:(n,e)=>{e(n.inner,1,1.6,3,10491928,5.7,0,27)},Gunslinger:(n,e)=>{for(let t of[-1,1])for(let i=0;i<5;i++)e(n.inner,1.2,2.2,2.2,3810840,5.2,t*(3.6-i*1.8),25.5-i*2.4),e(n.inner,1.3,1,1,13145642,5.8,t*(3.6-i*1.8),25.5-i*2.4);e(n.head,1.4,3,6,8010416,-6.4,1.5,8)}},Hl=2760986,Jd=62,e0=n=>[[18,9,4,3811868,0,-23,0],[18,9,4,3811868,0,23,0],[6,6,60,5914664,0,-23,2],[6,6,60,5914664,0,23,2],[6.4,2,60,8018490,0,-25.2,2],[6.4,2,60,8018490,0,20.8,2],[7,7,4,4876874,0,-23,7],[7,7,4,4876874,0,23,10],[3,3,14,5914664,6,-23,4],[3,3,14,5914664,6,23,4],[3,3,14,5914664,-6,-23,4],[3,3,14,5914664,-6,23,4],[8,60,6,6965806,0,0,61],[20,62,3,9069632,0,0,67],[12,62,3,4863008,0,0,70],[3,3,9,2760986,0,0,54,"swing"],[9,9,4,"bellDk",0,0,51,"swing",n],[13,13,5,"bell",0,0,46,"swing",n],[16,12,12,"bell",0,0,34,"swing",n],[12,16,12,"bell",0,0,34,"swing",n],[20,14,7,"bell",0,0,27,"swing",n],[14,20,7,"bell",0,0,27,"swing",n],[26,18,4,"bellDk",0,0,23,"swing",n],[18,26,4,"bellDk",0,0,23,"swing",n],[16.6,3,18,"bellLt",0,-3,29,"swing",n],[3,16.6,18,"bellLt",3,0,29,"swing",n],[5,5,7,2760986,0,0,17,"swing"]],Wl=[-8,12],m0=(n,e,t,i,s,r)=>[[17,27,2,e,0,0,0],[16,26,10,n,0,0,2],[.6,26,.8,e,8.1,0,6],[.6,26,.8,e,8.1,0,9],[17,3,12.4,t,0,-11.6,0],[17,3,12.4,t,0,11.6,0],[16.6,26.6,1.2,t,0,0,11],[14,24,.6,16771232,0,0,11.8,0,1],[16,26,4,n,0,0,12,"lid"],[12,26,2.4,n,0,0,16,"lid"],[7,26,1.6,n,0,0,18.4,"lid"],[16.4,3,4.2,t,0,-11.6,12,"lid"],[12.4,3,2.6,t,0,-11.6,16,"lid"],[7.4,3,1.8,t,0,-11.6,18.4,"lid"],[16.4,3,4.2,t,0,11.6,12,"lid"],[12.4,3,2.6,t,0,11.6,16,"lid"],[7.4,3,1.8,t,0,11.6,18.4,"lid"],[1,26.4,1.2,i,8.2,0,12,"lid"]],m_=[...m0("cb","cd","ct","ch"),[1.2,6,6,"ct",8.4,0,5],[1,3.4,3.4,"cg",9,0,6.3,0,1]],g_=[...m0(3807818,1969192,15777856,16774320),[1.6,7,7,15261904,8.4,0,4],[1,1.6,1.6,16719920,9.3,-1.6,7.4,0,1],[1,1.6,1.6,16719920,9.3,1.6,7.4,0,1],[1,3,1,3813424,9.3,0,5],...[-8,-4,4,8].map(n=>[1,1.4,1.4,15777856,8.3,n,8]),...[-8,-4,4,8].map(n=>[1,1.4,1.4,15777856,8.3,n,3.6]),[3,3,6,15260864,-2,-15,14,"lid"],[3,3,6,15260864,-2,15,14,"lid"],[2.2,2.2,4,14208176,-3,-16.4,19,"lid"],[2.2,2.2,4,14208176,-3,16.4,19,"lid"],[3,6,2,15777856,0,0,20,"lid",1]],x_={chest:m_,chestS:g_,sheep:[[4,3,6,Hl,-7,4,0,"walk"],[4,3,6,Hl,-7,-4,0,"walk2"],[4,3,6,Hl,7,4,0,"walk2"],[4,3,6,Hl,7,-4,0,"walk"],[22,13,11,15789280,0,0,6],[16,11,3,14867660,-2,0,17],[9,9,8,15789280,12,0,11],[1,2,2,1709606,16.6,2.4,15],[1,2,2,1709606,16.6,-2.4,15],[3,2,4,14209216,10,5.5,15],[3,2,4,14209216,10,-5.5,15]],hound:[[3,3,7,5913120,-7,3,0,"walk"],[3,3,7,5913120,-7,-3,0,"walk2"],[3,3,7,5913120,7,3,0,"walk2"],[3,3,7,5913120,7,-3,0,"walk"],[22,9,9,9070656,0,0,6],[9,8,8,9070656,12,0,11],[5,5,4,6965800,17.5,0,11],[1.6,2,2,1709606,20.2,0,13],[1,1.6,1.6,1709606,15.6,2.4,16],[1,1.6,1.6,1709606,15.6,-2.4,16],[3,2,5,5913120,10,4,17],[3,2,5,5913120,10,-4,17],[9,2.5,2.5,9070656,-15,0,13]],parcel:[[18,14,14,9070656,0,0,0],[18.4,2,14.4,13142576,0,0,-.2],[2,14.4,14.4,13142576,0,0,-.2],[18.6,14.6,1,4863268,0,0,14]],flag:[[3,3,40,4863268,0,0,0],[16,1.6,10,11022378,9.5,0,30,"glow"]],item:[[10,10,10,15778364,0,0,6,"bob"],[3.4,10.4,3.4,16774848,0,0,9,"bob",1]],totem:[[18,18,5,3814980,0,0,0],[14,14,34,5130842,0,0,0],[5,14.4,34,6972788,-4.6,0,0],[1,6,6,"rune",7.3,0,24,"bob",1],[1,6,6,"rune",-7.3,0,24,"bob",1]],shrine:[[32,22,14,6972788,0,0,0],[24,16,16,9078392,0,0,14],[12,12,3,3813424,0,0,30],[7,7,10,16747056,0,0,33,"flame",1],[3,3,7,16769152,0,0,35,"flame",1]],brazier:[[6,6,24,3814960,0,0,0],[16,16,5,5591114,0,0,24],[12,12,2,2761760,0,0,29],[9,9,8,16747056,0,0,30,"flame",1],[4,4,8,16769152,0,0,31,"flame",1]],lantern:[[12,12,2,4864038,0,0,0],[1.8,1.8,20,4864038,-6,0,2],[1.8,1.8,20,4864038,6,0,2],[1.8,12,1.8,4864038,0,0,22],[8,8,14,16770976,0,0,3,"glow",1],[3,3,9,13664304,0,0,5,"flame",1],[14,14,2,5914664,0,0,20]],terminal:[[24,20,6,"term",0,0,0],[20,16,18,"term",0,0,6],[2,12,12,"termLight",10.5,0,12,"glow",1],[8,2,3,2762290,0,-9,12],[1,1,20,6050660,0,-11,-4]],terminalOn:[[24,20,6,9430783,0,0,0],[20,16,18,9430783,0,0,6],[2,12,12,13170943,10.5,0,12,"glow",1],[8,2,3,2772052,0,-9,12],[1,1,20,7911628,0,-11,-4]],canister:[[12,12,16,9426687,0,0,0],[12.4,12.4,3,2837091,0,0,5],[4,4,3,14217983,0,0,16]],purifier:[[14,14,19,12119154,0,0,0],[14.4,14.4,3,3164972,0,0,6],[4,4,3,15335384,0,0,19,0,1]],generator:[[44,30,30,"gen",0,0,0],[1,14,8,"genlight",22.2,0,12,"glow",1],[46,32,2,3423288,0,0,30]],egg:[[2,2,22,10924195,-19,0,0],[2,2,22,10924195,19,0,0],[40,1.4,1.4,10924195,0,0,20],[40,1.4,1.4,10924195,0,1,6],[9,9,14,15132360,-9,0,0,"glow"],[10,10,18,15658708,0,-1,2,"glow"],[9,9,14,15132360,9,0,0,"glow"],[4,4,4,13685944,0,0,20]],pillar:[[18,18,4,3108748,0,0,0],[15,15,22,5941448,0,0,4],[12,12,20,9426687,0,0,26],[7,7,14,13167871,0,0,46],[3,3,6,15268095,0,0,60,0,1]],pillarCracked:[[18,18,4,3108748,0,0,0],[15,15,22,5941448,0,0,4],[12,12,20,9426687,0,0,26],[7,7,14,13167871,0,0,46],[3,3,6,15268095,0,0,60,0,1],[1,2,20,16769658,7.6,0,18,0,1]],pillarDone:[[18,18,4,3099226,0,0,0],[10,12,5,5929612,-2,1,4],[4,5,3,9426687,5,-4,0]],bell:e0(0),bellRung:e0(1),sporeVent:[[24,16,10,6001265,0,0,0],[3,12,2,1522727,-8,0,10],[3,12,2,1522727,0,0,10],[3,12,2,1522727,8,0,10]],vent:[[28,18,13,"vent",0,0,0],[3,14,2,2505512,-9,0,13],[3,14,2,2505512,-3,0,13],[3,14,2,2505512,3,0,13],[3,14,2,2505512,9,0,13]],coil:[[28,20,14,"coil",0,0,0],[8,8,14,"coil",0,0,14],[12,12,2,5917240,0,0,28]],coilReady:[[28,20,14,13957375,0,0,0],[8,8,14,13957375,0,0,14],[12,12,4,10808063,0,0,28,"glow",1]],scrap:[[20,14,14,10191460,0,0,0],[21,1,1.6,16764800,0,-7.2,4],[21,1,1.6,16764800,0,-7.2,10],[3,3,3,6969928,-6,0,14],[4,2,2,16764800,4,2,14]],spring:[[36,20,3,3828346,0,0,0],[30,15,1,9431295,0,0,3,"glow",1],[6,6,4,5929600,-17,-8,0],[5,5,3,5929600,16,7,0]],lootGold:[[8,8,2,13146666,0,0,0,"bob"],[8,8,2,15255900,1,1,2,"bob"],[8,8,2,16178296,-1,0,4,"bob",1],[3,3,1,16774848,0,0,6,"bob",1]],lootPotion:[[7,7,8,14170682,0,0,2,"bob",1],[8,8,2,11020842,0,0,1,"bob"],[3,3,4,15261904,0,0,10,"bob"],[3.6,3.6,1.6,9071168,0,0,14,"bob"]],lootFast:[[9,4,4,4885216,0,0,4,"bob",1],[4.6,4.4,4.4,15266047,2.4,0,3.8,"bob"]],lootMagic:[[9,4,4,10115800,0,0,4,"bob",1],[4.6,4.4,4.4,15788287,2.4,0,3.8,"bob"]],lootStamina:[[7,7,8,8110666,0,0,2,"bob",1],[3,3,4,15261904,0,0,10,"bob"],[3.6,3.6,1.6,9071168,0,0,14,"bob"]],lootGem:[[6,6,6,"gem",0,0,6,"bob",1],[8,8,3,"gem",0,0,7.5,"bob",1],[4,4,3,"gem",0,0,12,"bob",1],[3,3,3,"gem",0,0,3,"bob",1]],plate:[[48,24,2,"plate",0,0,0],[50,1.4,2.4,14602922,0,-12,0],[50,1.4,2.4,14602922,0,12,0],[1.4,24,2.4,14602922,-24.5,0,0],[1.4,24,2.4,14602922,24.5,0,0]]};function __(){let n=Dr(),{part:e,inner:t}=n;n.prop=1,n.sheep=1,n.inner.position.z=0,n.body.position.z=0,n.face=null,n.ph=0,n.last=null,n.lastT=null;let i=15789280,s=16315626,r=14735558,a=3812904,o=1314832;n.legs=[];for(let[c,u,h]of[[6,4,0],[6,-4,Math.PI],[-6,4,Math.PI],[-6,-4,0]]){let f=new Ke;f.position.set(c,u,8),t.add(f),e(f,3,3,7,a,0,0,-3.5),e(f,3.4,3.4,1.6,o,0,0,-7.2),n.legs.push({g:f,ph:h})}let l=new Ke;t.add(l),n.wool=l,e(l,22,14,10,i,0,0,13),e(l,18,15,3,s,0,0,19),e(l,20,12,2,r,0,0,8.4);for(let[c,u,h,f]of[[-7,-5,18,5],[0,5,19,5],[7,-4,18.5,5],[-3,0,20.5,6],[5,3,20,4],[-9,4,15,5],[9,5,15,4],[-9,-6,13,4],[8,-7,13,4],[0,-7.5,14,5],[0,7.5,13,5]])e(l,f,f,f*.8,(c+u)%2?s:i,c,u,h);n.tail=new Ke,n.tail.position.set(-11.5,0,15),l.add(n.tail),e(n.tail,4,4,4,s,-1.5,0,0),n.head=new Ke,n.head.position.set(11,0,15),t.add(n.head),e(n.head,8,8,8,a,4,0,1),e(n.head,8,9,3.4,i,2.6,0,5.6),e(n.head,4,6,2,s,1,0,7.6),n.ears=[];for(let c of[1,-1]){let u=new Ke;u.position.set(2,c*4.6,3.5),n.head.add(u),e(u,2,4,1.6,a,0,c*1.8,0),e(u,1.2,2.4,.6,12094074,.4,c*1.8,.6),n.ears.push({e:u,sy:c})}for(let c of[1,-1])e(n.head,1,1.8,1.8,1052688,8.2,c*2.2,2.6),e(n.head,.6,.8,.8,16777215,8.6,c*2.6,3.2,1);return e(n.head,1,3.4,1.6,6965824,8.3,0,-1.4),n}function y_(n,e,t){let i=n.lastT===null?0:Math.min(.1,Math.max(0,t-n.lastT));n.lastT=t;let s=n.last?Math.hypot(e.x-n.last.x,e.y-n.last.y)/Math.max(i,.001):0;n.last={x:e.x,y:e.y};let r=e.moving&&s>2,a=e.face||0;n.face===null&&(n.face=a);let o=a-n.face;o=Math.atan2(Math.sin(o),Math.cos(o)),n.face+=o*Math.min(1,i*8),n.root.position.set(e.x,e.y,(e.z||0)+Xs(e,n,t)),n.root.rotation.z=n.face,n.root.scale.setScalar(e.size||1),n.ph+=i*(r?Math.min(16,4+s*.12):0);let l=n.ph,c=r?Math.sin(l):0;for(let p of n.legs)p.g.rotation.y=r?Math.sin(l+p.ph)*.75:0;n.wool.position.z=r?Math.abs(Math.sin(l))*1.4:Math.sin(t*2.2)*.25,n.wool.rotation.x=r?Math.sin(l)*.04:0;let u=!r&&Math.sin(t*.55+e.x*.01)>.35,h=u?Math.sin(t*9)*.06:0,f=r?Math.sin(l*2)*.08:u?.75+h:Math.sin(t*1.3)*.05;n.head.rotation.y+=(f-n.head.rotation.y)*Math.min(1,i*6),n.head.position.z=15+(u?-2:0),n.head.rotation.z=r?0:Math.sin(t*.8+e.y*.01)*.25,n.tail.rotation.z=Math.sin(t*(r?14:5))*(r?.6:.3);for(let{e:p,sy:_}of n.ears)p.rotation.x=_*(.25+Math.max(0,Math.sin(t*3.1+_))*.25)}var zt={b:4163310,b2:2909392,lt:7332607,wh:13170943,dp:1984692,nose:926832,alpha:.8};function v_(){let n=Dr(),{part:e,inner:t}=n;n.gwolf=1,n.inner.position.z=0,n.body.position.z=0,n.ph=0,n.legs=[];for(let[r,a,o,l]of[[7,3.2,1,0],[7,-3.2,1,.35],[-8,3.2,0,Math.PI],[-8,-3.2,0,Math.PI+.35]]){let c=new Ke;c.position.set(r,a,10),t.add(c),e(c,2.8,2.6,6,zt.b,0,0,-3),e(c,2.2,2.2,4.4,zt.b2,o?.3:-.3,0,-7.6),e(c,3.2,2.6,1.4,zt.lt,.5,0,-9.3),n.legs.push({g:c,front:o,ph:l})}let i=new Ke;t.add(i),n.torso=i,e(i,18,8.4,7.4,zt.b,0,0,14),e(i,7,9.2,9,zt.lt,7,0,14.6,1),e(i,13,6.4,2,zt.dp,-1,0,10.2),e(i,15,5,1.6,zt.lt,-1,0,18.2,1),e(i,6.4,8.8,8,zt.b,-7,0,14.4),e(i,4,9,4.4,zt.wh,9.4,0,18.6,1),e(i,2.4,9.4,2.4,zt.wh,4.4,0,18.4,1),n.head=new Ke,n.head.position.set(11.5,0,19.5),i.add(n.head);let s=n.head;e(s,7,7,6.4,zt.b,1.5,0,0),e(s,3.2,7.4,1.6,zt.lt,3,0,3.2),e(s,6,4.2,3,zt.lt,7,0,-1),e(s,1.4,2.2,1.4,zt.nose,10.2,0,-.2);for(let r of[1,-1])e(s,1,1.6,1.2,16777215,5.1,r*2.2,1.3,1);n.ears=[];for(let r of[1,-1]){let a=new Ke;a.position.set(.4,r*2.4,3.2),s.add(a),e(a,2.2,2.4,2.6,zt.b,0,0,1.3),e(a,1.4,1.6,2.4,zt.lt,0,0,3.6,1),n.ears.push(a)}n.jaw=new Ke,n.jaw.position.set(4.6,0,-2.6),s.add(n.jaw),e(n.jaw,5.6,3.6,1.4,zt.lt,2.8,0,-.4);for(let r of[1,-1])e(n.jaw,1,.8,1.4,16777215,4.8,r*1.2,.8,1);n.tail=new Ke,n.tail.position.set(-10.5,0,16.5),i.add(n.tail),e(n.tail,4.4,3.6,3.4,zt.b,-2,0,.4),e(n.tail,4.6,4.4,4,zt.lt,-5.6,0,1.4,1),e(n.tail,3.4,3.4,3.2,zt.wh,-8.8,0,2.2,1),n.wisps=[];for(let r=0;r<6;r++)n.wisps.push(e(i,1.6,1.6,1.6,r%2?zt.wh:zt.lt,0,0,0,1));return n}function M_(n,e,t){let i=n.lastT===void 0?0:Math.min(.1,Math.max(0,t-n.lastT));n.lastT=t;let s=e.rise===void 0?1:e.rise,r=!!e.moving,a=!!e.run,o=e.hit>0?Math.min(1,e.hit*5):0;n.root.visible=!0,n.root.position.set(e.x,e.y,(e.z||0)+Xs(e,n,t)+jl(e)-(1-s)*12),n.root.rotation.z=e.face||0,n.root.scale.setScalar((e.size||1.7)*(.55+.45*s));let l=(e.walk||0)*(a?1.6:1.15);for(let u of n.legs){let h=a?u.ph:(u.front?0:Math.PI)+(u.g.position.y>0?0:Math.PI);u.g.rotation.y=r?Math.sin(l+h)*(a?.95:.6):0}n.torso.position.z=r?Math.abs(Math.cos(l))*(a?2.2:1):Math.sin(t*2.4)*.3,n.torso.rotation.y=(a?Math.sin(l)*.06:0)+(e.charge?.12:0)-.2*o;let c=e.bite>=0?Math.sin(Math.min(1,e.bite)*Math.PI):0;n.head.rotation.y=.28*c+(e.charge?.18:0),n.head.position.x=11.5+2*c,n.jaw.rotation.y=.75*c,n.head.rotation.z=r||c?0:Math.sin(t*.7+e.x*.01)*.25;for(let u of n.ears)u.rotation.y=a||e.charge?-.55:Math.max(0,Math.sin(t*2.7))*-.15;n.tail.rotation.z=Math.sin(t*(r?12:5))*(r?.3:.5),n.tail.rotation.y=a?-.15:.12+Math.sin(t*1.6)*.05,n.wisps.forEach((u,h)=>{let f=((e.still?0:t)*.8+h/n.wisps.length)%1;u.position.set(-4-f*12+h%3*3,(h%2?1:-1)*(1.5+f*2),18+f*10+Math.sin(t*3+h)*1.2),u.scale.setScalar(Math.max(.05,1-f))}),Jh(n,(e.ghost||zt.alpha*(.25+.75*s))*(e.blink?.55:1))}function b_(n){let e=new Ke,t={root:e,lootWpn:1,vmeshes:[],vmats:[],dispose(){t.vmeshes.forEach(i=>{i.material.dispose(),i.dispose()})}};if(n){let i=ds.get(n);i||(i=$h(n),ds.set(n,i));let s=new Ke;s.rotation.x=Math.PI/2,s.position.z=12;let r=Pr(t,i);s.add(r),e.add(s),t.spin=s}return t}function w_(n,e){if(n==="sheep")return __();let t=Dr(),i=[];t.prop=1,t.inner.position.z=0,t.body.position.z=0;for(let s of x_[n]||[]){let r=typeof s[3]=="string"?e&&e[s[3]]||8947848:s[3];if(s[7]==="lid"){t.lid||(t.lid=new Ke,t.lid.position.set(Wl[0],0,Wl[1]),t.inner.add(t.lid)),t.part(t.lid,s[0],s[1],s[2],r,s[4]-Wl[0],s[5],s[6]+s[2]/2-Wl[1],s[8]);continue}if(s[7]==="swing"){t.swing||(t.swing=new Ke,t.swing.position.z=Jd,t.inner.add(t.swing)),t.part(t.swing,s[0],s[1],s[2],r,s[4],s[5],s[6]+s[2]/2-Jd,s[8]);continue}let a=t.part(t.inner,s[0],s[1],s[2],r,s[4],s[5],s[6]+s[2]/2,s[8]);s[7]&&i.push([a,s[7],a.position.z,a.rotation.z])}return t.anims=i,t}function S_(n,e,t){if(n.sheep){y_(n,e,t);return}n.root.position.set(e.x,e.y,(e.z||0)+Xs(e,n,t)),n.root.rotation.z=e.face||0,n.root.scale.setScalar(e.size||1),n.swing&&(n.swing.rotation.y=e.swing||0),n.lid&&(n.lid.rotation.y=e.lid||0);for(let[i,s,r]of n.anims)if(s==="bob")i.position.z=r+Math.sin(t*3+e.x)*2.5,i.rotation.z=t*1.6;else if(s==="flame")i.scale.set(1,1,.8+.35*Math.abs(Math.sin(t*14+e.x)));else if(s==="glow"){let a=.85+.15*Math.sin(t*4);i.scale.set(a,a,a)}else(s==="walk"||s==="walk2")&&(i.rotation.y=e.moving?Math.sin(t*12)*(s==="walk"?.6:-.6):0)}var Ws={w:210,d:170,wall:54,course:6,doorW:56,doorH:42,stations:[{k:"shop",x:62,y:-22,label:"Shop",col:14700602},{k:"weapons",x:-62,y:26,label:"Weapons",col:13160664},{k:"gym",x:70,y:56,label:"Training",col:7327855},{k:"save",x:22,y:-56,label:"Save progress",col:4885216}],spawn:{x:60,y:30},bed:{x:-78,y:-50},hearth:-34},A_={shop:[[7,7,8,14170682,0,0,0,1],[8,8,2,11020842,0,0,-4],[3,3,4,15261904,0,0,6],[3.6,3.6,1.6,9071168,0,0,8.6],[2,7.4,2,16751242,0,0,1,1]],weapons:[[2.4,1.4,16,13160664,0,0,3,1],[1,1.6,13,16777215,0,0,4,1],[9,2.4,1.8,14262826,0,0,-5.6],[2,2,5,6965802,0,0,-9],[2.8,2.8,2,14262826,0,0,-12.4]],gym:[[14,1.8,1.8,11055288,0,0,0],[3,6,6,3816004,-6,0,0],[3,6,6,3816004,6,0,0],[1.6,7,7,5592414,-8.4,0,0],[1.6,7,7,5592414,8.4,0,0]],save:[[12,2,12,2775712,0,0,0],[6,2.2,4,13160664,0,0,3.6],[2,2.4,3,2775712,1.4,0,3.6],[8,2.2,4.4,15789280,0,0,-3.2],[6,2.4,.8,6982320,0,0,-2.6],[1.6,2.2,1.6,1718896,-5,0,5]]};function E_(){let n=Dr(),{part:e,inner:t}=n;n.house=1,n.inner.position.z=0,n.body.position.z=0,n.doorA=0,n.roofK=0,n.lastT=null;let{w:i,d:s,wall:r,course:a,doorW:o,doorH:l}=Ws,c=i/2,u=s/2,h=[8016944,6965802,8543286],f=4861984,p=new Ke,_=new Ke,b=new Ke,g=new Ke;t.add(p,_,b),n.front=_,n.roof=b,n.door=g;for(let m=0;m<8;m++)e(t,i-4,(s-4)/8,1,m%2?10122312:9071168,0,-u+2+(m+.5)*(s-4)/8,.5);e(t,64,44,.6,9056304,0,8,1.3),e(t,54,34,.7,13148240,0,8,1.6),e(t,44,24,.8,9056304,0,8,1.9);for(let m=0;m<r/a;m++){let d=m*a+a/2,v=h[m%3];if(e(p,i,4,a-.4,v,0,-u+2,d),e(p,4,s,a-.4,v,-c+2,0,d),e(_,4,s,a-.4,v,c-2,0,d),d>l)e(_,i,4,a-.4,v,0,u-2,d);else{let A=(i-o)/2;e(_,A,4,a-.4,v,-c+A/2,u-2,d),e(_,A,4,a-.4,v,c-A/2,u-2,d)}}for(let[m,d,v]of[[-c,-u,p],[c,-u,p],[-c,u,p],[c,u,_]])e(v,7,7,r+2,f,m+(m<0?3.5:-3.5),d+(d<0?3.5:-3.5),(r+2)/2);e(_,4,6,l+2,f,-o/2-2,u-2,(l+2)/2),e(_,4,6,l+2,f,o/2+2,u-2,(l+2)/2),e(_,o+8,6,3,f,0,u-2,l+1.5);for(let[m,d,v,A,E]of[[-56,-u,18,1.2,p],[64,-u,18,1.2,p],[-c,-6,1.2,16,p],[c,-50,1.2,16,_],[c,14,1.2,16,_]])E&&(e(E,v,A,12,16769184,m+(A>v?m<0?.2:-.2:0),d+(v>A?.2:0),26,1),e(E,v?v+4:2,A?A+4:2,2,4861984,m,d,19));g.position.set(-o/2,u-2,0),_.add(g),e(g,o,2.4,l,5913118,o/2,0,l/2);for(let m=0;m<Math.floor(o/7)-1;m++)e(g,1,2.8,l-2,4861462,6+m*7,0,l/2);e(g,o-2,2.8,1.6,3810322,o/2,0,l*.3),e(g,o-2,2.8,1.6,3810322,o/2,0,l*.75),e(g,2,3.6,2.4,14262826,o-4,0,l/2),e(_,o+16,1.6,9,6045218,0,u+.4,l+8),e(_,o+18,1.8,1.4,8016948,0,u+.5,l+13),e(_,4,4,5,16765056,o/2+8,u+2,l-2,1),e(_,4,4,5,16765056,-o/2-8,u+2,l-2,1);let x=Ws.hearth;e(t,26,10,20,6974064,x,-u+9,10),e(t,14,4,6,16747056,x,-u+12,3.5,1),e(t,30,12,3,5592412,x,-u+9,21.5),e(p,12,9,r+18,6974064,x,-u+4.5,20+(r+18)/2-20),e(p,14,11,3,5592412,x,-u+4.5,r+19.5);let y=Ws.bed;e(t,22,36,7,6965802,y.x,y.y,3.5),e(t,22,26,3.5,11024954,y.x,y.y+4,8.5),e(t,18,8,4.5,15657696,y.x,y.y-12,9),e(t,24,2,12,5914148,y.x,y.y-18,6),e(t,7,7,8,8016944,y.x+16,y.y-14,4),e(t,3,3,4,16765056,y.x+16,y.y-14,10,1);let w={};for(let m of Ws.stations)w[m.k]=m;{let m=w.shop;e(t,12,34,14,8016944,m.x+12,m.y,7),e(t,13,35,2,10122312,m.x+12,m.y,15),e(t,4,4,5,14170682,m.x+12,m.y-9,18.5,1),e(t,4,4,5,3852378,m.x+12,m.y,18.5,1),e(t,4,4,5,4885216,m.x+12,m.y+9,18.5,1),e(t,9,9,12,6965802,m.x+14,m.y+24,6)}{let m=w.weapons;e(t,4,30,22,5914148,m.x-16,m.y,11);for(let d=0;d<3;d++)e(t,1.6,1.6,20,[13160664,11542560,11055288][d],m.x-13,m.y-9+d*9,13);e(t,10,6,4,3816004,m.x-2,m.y-14,10),e(t,6,4,8,3816004,m.x-2,m.y-14,4)}{let m=w.gym;e(t,3,3,22,6965802,m.x+14,m.y+4,11),e(t,9,9,12,13148272,m.x+14,m.y+4,17),e(t,6,6,6,13148272,m.x+14,m.y+4,26),e(t,14,2,2,6965802,m.x+14,m.y+4,19);for(let[d,v]of[[0,-14],[-6,-14]])e(t,5,5,4,3816004,m.x+d,m.y+v,2)}{let m=w.save;e(t,12,12,4,9078392,m.x,m.y,2),e(t,8,8,14,10131082,m.x,m.y,11),e(t,12,12,3,9078392,m.x,m.y,19.5)}for(let m of Ws.stations)e(t,18,18,.5,m.col,m.x,m.y,2.3,1);n.icons=[];for(let m of Ws.stations){let d=new Ke;d.position.set(m.x,m.y,40),t.add(d);for(let v of A_[m.k])e(d,v[0],v[1],v[2],v[3],v[4],v[5],v[6],v[7]);n.icons.push({g:d,s:m})}e(p,40,6,2,8016948,66,-u+5,32);for(let m=0;m<4;m++)e(p,5,4,6,[14170682,15255900,3852378,10123992][m],52+m*9,-u+5,36);e(t,10,10,14,6965802,c-12,u-12,7),e(t,10.4,10.4,1.4,3811866,c-12,u-12,11),e(t,10,10,14,6965802,-c+12,u-12,7);let M=[9058858,8007716],S=Math.ceil((s+16)/16);for(let m=0;m<S;m++)e(b,i+16,s+16-m*16,5,M[m%2],0,0,r+2.5+m*5);return e(b,i+16.4,4,3,5909022,0,0,r+2.5+S*5),b.traverse(m=>{m.isMesh&&(m.material=m.material.clone(),m.material.transparent=!0,n.mats.set("roof"+n.mats.size,m.material))}),n}function T_(n,e,t){n.root.position.set(e.x,e.y,0),n.root.rotation.z=0,n.root.scale.setScalar(1),n.root.visible=!0;let i=n.lastT===null?1:Math.min(.1,Math.max(0,t-n.lastT));n.lastT=t;let s=a=>Math.min(1,i*a);n.doorA+=((e.door||0)-n.doorA)*s(5),n.door.rotation.z=-n.doorA*1.7,n.roofK+=((e.inside?1:0)-n.roofK)*s(7);let r=n.roofK;n.roof.position.z=r*20,n.roof.visible=r<.98,n.roof.traverse(a=>{a.isMesh&&(a.material.opacity=1-r,a.material.depthWrite=r<.05,a.castShadow=r<.5)}),n.front.scale.z=1-.75*r;for(let{g:a,s:o}of n.icons){let l=e.station===o.k,c=l?1.9:1.4;a.visible=r>.3,a.position.z=40+Math.sin(t*2.2+o.x)*2.5,a.rotation.z=t*(l?2.4:1.1),a.scale.setScalar(a.scale.x+(c-a.scale.x)*s(8))}}var Yl=Math.PI/2,rn=n=>n-Yl,t0={punch:{f:[2.8,2.6,-.05,.25,.9],b:[1.2,1.4,2.4,2.2,1.9],lean:1},shoot:{f:[.7,.5,-.05,.08,.4],b:[2.07,2.07,2.07,2.07,2.07],lean:.4},swing:{f:[-2.6,-2.3,-.5,.75,1.1],b:[2.07,2.07,2.3,2.2,2.07],lean:1},heavy:{f:[-3,-2.95,-.6,.95,1.25],b:[-2.8,-2.75,-.4,.9,1.6],lean:1.5},thrust:{f:[2.3,2.5,-.02,.02,.8],b:[1.9,2,2.4,2.3,2.07],lean:1.3,reach:5},throw:{f:[-2.2,-2.6,-.4,.6,1],b:[.4,.3,2.2,2.1,2.07],lean:1.1},cast:{f:[.6,-.4,-1.1,-1,.2],b:[.9,-.2,-1,-.9,.6],lean:.3},bow:{f:[-.05,-.05,-.05,0,.3],b:[-.05,.5,1,.6,.9],lean:.2},bash:{f:[2.07,2.07,2.07,2.07,2.07],b:[1.2,1.4,-.1,0,.8],lean:1.2},guardsword:{f:[-2.75,-2.5,-.55,.8,1.15],b:[.2,.1,.35,.3,.7],lean:1.25}},R_=[-3,-2,4,4,1],C_=[3,5,6,5,3],Xl=(n,e)=>{let t=Math.max(0,Math.min(4,e*5-.5)),i=Math.min(3,Math.floor(t)),s=t-i,r=s*s*(3-2*s);return n[i]+(n[i+1]-n[i])*r},n0=new Oe(1838380),I_=11.6;function L_(n){if(!(n.smoked&&n.smokeW===n.wpnG)){if(!n.smoked&&n.head)for(let e of[1,-1]){let t=new lt(cs(1.4,3.4,2.4),jh(13671167));t.position.set(I_,e*4.3,6.6),t.material.userData.smoked=1,t.dispose=()=>t.geometry.dispose(),n.head.add(t),(n.vmeshes||(n.vmeshes=[])).push(t)}n.smoked=1,n.smokeW=n.wpnG,n.flash=void 0,n.root.traverse(e=>{let t=e.isMesh&&e.material;!t||t.userData.smoked||!t.color||(t.userData.smoked=1,t.color.lerp(n0,.82),t.userData.base&&t.userData.base.lerp(n0,.82))})}}function Jh(n,e){if(n.alpha===e)return;n.alpha=e;let t=e<.99;n.root.traverse(i=>{if(!i.isMesh)return;let s=i.material;s.userData.solid===void 0&&(s.userData.solid=!s.transparent),s.userData.solid&&(s.transparent=t,s.opacity=e,s.depthWrite=!t,s.needsUpdate=!0)})}var g0=n=>{let e=Math.max(0,Math.min(1,n)),t=1-Math.pow(1-e,2.1);return{tilt:Math.PI*2*t,lift:Math.sin(Math.min(1,e*1.15)*Math.PI)*9,tuck:Math.min(1,Math.sin(e*Math.PI)*1.5)}},P_=24,jl=n=>n.jump>=0?Math.sin(Math.min(1,n.jump)*Math.PI)*P_:0;function Xs(n,e,t,i=6){if(e.fzT===t&&e.fz!==void 0)return e.fz;let s=jt.wet(n.x,n.y),r=n.jump>=0,a=s?jt.water-(n.sink?i:0):jt.stand(n.x,n.y),o=e.fzT===void 0?0:Math.min(.1,Math.max(0,t-e.fzT));return e.fzT=t,r||s||e.fzE>0?(e.fz=e.fz===void 0?a:e.fz+(a-e.fz)*(1-Math.exp(-o*14)),e.fzE=r||s?.3:e.fzE-o):e.fz=a,e.wading=s&&!r&&!!n.sink,e.fz}function D_(n,e,t){let i=e.anim,s=e.size||x0,r=e.ph!==void 0?e.ph:(e.walk||0)/4*Math.PI*2,a=i==="run",o=0,l=-24,c=0,u=0,h=0,f=0,p=n.headTilt||0,_=24,b=0,g=0,x=0,y=0,w=0,M=0,S=0,m=1;if(i==="walk"||a){let d=Math.cos(r),v=Math.sin(r),A=Math.abs(v),E=a?1+.07*((e.tier||1)-1):1,T=(a?1.08:.72)*E,L=(a?1.15:.6)*E;h=d*T,f=-d*T,w=Math.max(0,v)*(a?4.4:2.2),M=Math.max(0,-v)*(a?4.4:2.2),u=-d*L,c=d*L,S=a?.16:.06,x=d*(a?.2:.1),y=v*(a?.045:.035),l+=A*(a?3:1.3)-(a?1:0),o=a?.2+.05*((e.tier||1)-1)+.03*A:.045,p-=a?.1:0,m=1-(1-A)*(a?.05:.025)}else if(i==="idle"){let d=Math.sin(t*2.4+(n.phase||0));l+=d*.5,u=d*.04,c=-d*.04}else if(i==="attack"){let d=t0[e.mk]||t0.swing,v=Math.max(0,Math.min(1,e.q||0));c=rn(Xl(d.f,v)),u=rn(Xl(d.b,v)),o=Xl(R_,v)*.035*d.lean;let A=Xl(C_,v)*.05;h=-A,f=A,d.reach&&(b=d.reach*Math.sin(Math.min(1,v*1.6)*Math.PI))}else if(i==="jump"){let d=Math.max(0,Math.min(1,e.jump||0)),v=Math.sin(d*Math.PI),A=d<.5?1:1-(d-.5)*1.6;h=-1.25*v*A,f=.55*v-.9*Math.max(0,d-.5),w=3.4*v,M=2.2*v,u=-1.7*v,c=-1.35*v,S=.55*v,o=.22*(1-d*1.5),m=1-.07*Math.cos(d*Math.PI*2)*-1,p-=.08*v}else if(i==="charge")c=rn(2.3),u=rn(2.45),o=-.07,l-=1,h=-.15,f=.15,g=(e.chg||0)*.04;else if(i==="beam")c=rn(-.05),u=rn(.08),o=.07,h=-.2,f=.2,g=.02;else if(i==="cast")c=rn(-1.25),u=rn(-1.9),l+=e.f?1:0,o=-.05;else if(i==="fly"){let d=e.moving?1:0;o=.1+.3*d,h=.22+.3*d+Math.sin(t*2.3)*.07,f=.36+.3*d-Math.sin(t*2.1)*.07,u=-.5-.2*d,c=-.25,S=.3,p-=.2*d}else if(i==="guard")c=rn(-.15),u=rn(-.25),l-=1,h=-.2,f=.2;else if(i==="hit"){let d=Math.min(1,(e.hit||.2)*5);o=-.45*d,c=rn(-.6)*d,u=rn(-2.5)*d,p-=.3*d,h=-.1,f=.1}else i==="pickup"&&((e.f||0)<2?(l-=6,o=.35,c=rn(1.2),u=rn(1.9),h=-.5,f=.4):(c=rn(-1.45),u=rn(Yl)));if(e.moving&&(i==="attack"||i==="charge"||i==="guard"||i==="cast")){let d=Math.cos(r),v=Math.sin(r);h=d*.6,f=-d*.6,w=Math.max(0,v)*2,M=Math.max(0,-v)*2,l+=Math.abs(v)}if(g){let d=Math.sin(t*47)*g;o+=d,c+=d,u-=d}if(e.dash>=0){let d=g0(e.dash);o=d.tilt,_+=d.lift,h=f=-1.5*d.tuck,w=M=3*d.tuck,u=c=-1.9*d.tuck,p+=.5*d.tuck,m=1-.1*d.tuck}if(e.dead&&(o=-Yl,_=7,c=rn(.4),u=rn(2.7),h=-.2,f=.2),e.getup>0&&e.getup<1){let d=e.getup;o=-Yl*(1-d)*(1-d),_=7+17*d}if(e.offArt&&e.weapon!=="shield"&&!e.dead&&e.atk&&(u=c),Xs(e,n,t,12)!==void 0&&n.wading&&!e.dead&&!(e.dash>=0)){let d=Math.sin(t*2.1+(n.phase||0)*3),v=i==="attack"||i==="charge"||i==="beam"||i==="cast"||i==="guard";h*=.55,f*=.55,w*=.4,M*=.4,l+=d*.9-(e.moving?.6:0),y+=d*.02,e.moving&&(o+=.09),v||(S=Math.max(S,.42),u=u*.5-.5,c=c*.5-.42)}n.inner.position.z=l,n.inner.rotation.set(y,0,x),n.body.position.z=_,n.body.rotation.y=o,n.body.scale.set(1+(1-m)*.6,1+(1-m)*.6,m),n.legZ===void 0&&(n.legZ=n.legL.position.z),n.legL.position.z=n.legZ+w,n.legR.position.z=n.legZ+M,n.legL.rotation.y=h,n.legR.rotation.y=f,n.armL.rotation.set(S,u,0),n.armR.rotation.set(-S,c,0),n.armR.position.x=b,n.head.rotation.set(0,p,-x),e.seated&&(n.legL.rotation.y=-1.4,n.legR.rotation.y=-1.4),n.root.position.z=(e.z||0)+Xs(e,n,t,12)+jl(e)-(e.rise!==void 0&&e.rise<1?(1-e.rise)*60:0),n.root.visible=!0,Jh(n,e.ghost||(e.blink?.5:1)*(e.stealth?.3:1))}var Jt={w:9,z:.55,ka:1/2600,lean:.24,tilt:.12,land:2.4,qw:16,qz:.35,breath:.012,look:.42,lookAfter:1.6,lookW:5},i0=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},ql=(n,e,t,i,s,r,a)=>{n[t]+=(s*s*(i-n[e])-2*r*s*n[t])*a,n[e]+=n[t]*a};function s0(n,e,t){let i=n.life;i||(i=n.life={x:e.x,y:e.y,t,vx:0,vy:0,ax:0,ay:0,f:0,fv:0,s:0,sv:0,q:0,qv:0,idle:0,look:0,lv:0,lg:0,lt:0,n:0,air:!1,puff:0});let s=Math.min(.1,Math.max(0,t-i.t));i.t=t;let r=e.x-i.x,a=e.y-i.y;if(i.x=e.x,i.y=e.y,r*r+a*a>4e4||e.still||Jt.off){if(i.vx=i.vy=i.ax=i.ay=i.f=i.fv=i.s=i.sv=i.q=i.qv=i.look=i.lv=0,n.swF=n.swS=0,e.still||Jt.off){n.body.rotation.x=0;return}r=a=0}if(s>0){let u=1-Math.exp(-s*12),h=i.vx+(r/s-i.vx)*u,f=i.vy+(a/s-i.vy)*u,p=1-Math.exp(-s*10);i.ax+=((h-i.vx)/s-i.ax)*p,i.ay+=((f-i.vy)/s-i.ay)*p,i.vx=h,i.vy=f;let _=Math.cos(e.face||0),b=Math.sin(e.face||0),g=i.ax*_+i.ay*b,x=-i.ax*b+i.ay*_,y=(S,m,d)=>S<m?m:S>d?d:S;ql(i,"f","fv",y(g*Jt.ka,-.7,1),Jt.w,Jt.z,s),ql(i,"s","sv",y(x*Jt.ka,-1,1),Jt.w,Jt.z,s);let w=e.jump>=0||e.dash>=0;i.air&&!w&&!e.dead&&(i.qv-=Jt.land),i.air=w,ql(i,"q","qv",0,Jt.qw,Jt.qz,s),i.puff=Math.max(0,Math.min(1,i.puff+(e.moving&&(e.sprint||e.anim==="run")?s/3:-s/5)));let M=(e.anim==="idle"||!e.anim&&!e.moving)&&!e.act&&!e.atk&&!e.hit;if(i.idle=M?i.idle+s:0,i.idle>Jt.lookAfter){if(i.lt-=s,i.lt<=0){i.n++;let S=i0(i.n+(n.phase||0)*7);i.lg=S<.3?0:(i0(i.n*3.1+1)-.5)*2*Jt.look,i.lt=2+S*2}}else i.lg=0,i.lt=0;ql(i,"look","lv",i.lg,Jt.lookW,.85,s)}n.swF=i.f,n.swS=i.s;let o=n.body;if(o.rotation.x=0,e.dead||e.dash>=0||e.seated||e.getup>0&&e.getup<1)return;o.rotation.y+=Jt.tilt*i.f,o.rotation.x=-Jt.lean*i.s;let l=Math.max(-.2,Math.min(.12,i.q)),c=Jt.breath*(1+1.5*i.puff)*Math.sin(t*(1.9+1.6*i.puff)+(n.phase||0));o.scale.set(o.scale.x*(1-l*.5+c),o.scale.y*(1-l*.5+c),o.scale.z*(1+l+c*.5)),n.head&&(n.head.rotation.z+=i.look)}var x0=1.55,N_=new Oe(1,1,1),r0=new Ss(1,1);function U_(n,e,t){if(n.house){T_(n,e,t);return}if(n.gwolf){M_(n,e,t);return}if(n.lootWpn){n.root.visible=!0,n.root.position.set(e.x,e.y,(e.z||0)+Math.sin(t*3+e.x)*2),n.root.rotation.z=t*1.6,n.root.scale.setScalar(e.size||1.6);return}if(n.prop){S_(n,e,t);return}if(n.form){n.root.visible=!e.blink,n.root.position.set(e.x,e.y,(e.z||0)+Xs(e,n,t)+jl(e)),n.root.rotation.z=e.face,n.root.scale.setScalar(e.size||1);let a=e.art&&d_(n,e.art);n.frames.forEach(l=>{l.visible=l===a});let o=e.hit>0?Math.min(.9,e.hit*4):0;n.vmats.forEach(l=>{l.userData.flash.value=o});return}if(n.root.visible=!0,n.root.position.set(e.x,e.y,(e.z||0)+Xs(e,n,t,e.anim&&n.armR?12:6)+jl(e)-(e.rise!==void 0&&e.rise<1?(1-e.rise)*60:0)),e.weapon!==void 0&&n.armR){let a=n.own&&(!e.weapon||n.own.includes(e.weapon));n.mine=a,n.own&&n.grips.forEach(o=>{o.G.visible=a&&!(o.G===n.offOwn&&!e.offArt)}),$l(n,a?null:e.weapon,a?void 0:e.wc,a?void 0:e.wart)}if(n.armL&&h_(n,n.mine&&n.ownOff?null:e.offArt||null),e.shade&&L_(n),!n.grips&&(e.foe||n.foe)&&(n.foe!==!!e.foe||n.foeW!==n.wpnG)&&(n.foe=!!e.foe,n.foeW=n.wpnG,Oh(n,n.foe)),n.root.rotation.z=e.face,n.root.scale.setScalar(e.size||x0),Jh(n,e.ghost||(e.blink?.5:1)*(e.stealth?.3:1)),e.anim&&n.armR){D_(n,e,t),s0(n,e,t),n.tick&&n.tick(e,t),a0(n,e,t);return}let i=t*(e.sprint||n.lean?16:11)+(n.phase||0),s=e.moving?Math.sin(i):0;n.inner.position.z=-24+(e.moving?Math.abs(Math.sin(i))*1.6:Math.sin(t*2.4*Math.PI+(n.phase||0))*.5),n.legL.rotation.y=s*.7,n.legR.rotation.y=-s*.7,n.armL.rotation.set(0,-s*.6,0),n.armR.rotation.set(0,s*.6,0),n.head.rotation.set(0,n.headTilt||0,0);let r=(e.sprint&&e.moving?.16:0)+(n.lean||0);if(n.armR.position.x=0,n.armL.position.x=0,e.atk)if(n.lean){let a=Math.sin(t*18);n.armR.rotation.set(0,-1.2-a*.6,0),n.armL.rotation.set(0,-1.2+a*.6,0),r+=.1}else{let a=Math.max(0,Math.min(1,e.q===void 0?.5:e.q)),o=1-(1-a)*(1-a),l=Math.sin(a*Math.PI),c=e.mk||"swing";if(c==="shoot"||c==="bow")n.armR.rotation.set(0,-Math.PI/2-.55*Math.max(0,1-a*3),0),n.armL.rotation.set(0,c==="bow"?-1.45:-.6,0),r-=.06*Math.max(0,1-a*3);else if(c==="thrust"||c==="punch")n.armR.rotation.set(0,-Math.PI/2,0),n.armR.position.x=l*7,n.armL.rotation.set(0,c==="punch"?.5-l*.6:-.4,0),r+=.14*l;else if(c==="cast")n.armR.rotation.set(0,-Math.PI/2-.45*l,0),n.armL.rotation.set(0,-Math.PI/2-.45*l,0),n.armR.position.x=n.armL.position.x=l*3;else if(c==="bash")n.armL.rotation.set(0,-Math.PI/2,0),n.armL.position.x=l*7,n.armR.rotation.set(0,.4,0),r+=.12*l;else{let u=-2.8+3.7*o;n.armR.rotation.set(0,u,0),n.armL.rotation.set(0,c==="heavy"?u:-.5,0),r+=(c==="heavy"?.24:.16)*l}}if(e.guard&&(n.armL.rotation.set(0,-1.3,0),n.armR.rotation.set(0,-1.3,0)),e.hit>0){let a=Math.min(1,e.hit*5);r=-.45*a,n.armL.rotation.set(.9*a,-.6*a,0),n.armR.rotation.set(-.9*a,-.6*a,0),n.head.rotation.y=(n.headTilt||0)-.3*a}if(n.body.position.z=24,e.dash>=0){let a=g0(e.dash);r=a.tilt,n.body.position.z+=a.lift}e.dead&&(r=-Math.PI/2,n.body.position.z=7),n.body.rotation.y=r,e.seated&&(n.legL.rotation.y=-1.4,n.legR.rotation.y=-1.4),n.armR&&(n.body.scale.set(1,1,1),s0(n,e,t)),n.tick&&n.tick(e,t),a0(n,e,t)}function a0(n,e,t){if(e.dome){n.dome||(n.dome=new lt(r0,new Wt({color:e.dome.col,transparent:!0,opacity:.2,depthWrite:!1,side:2})),n.dome.add(new lt(r0,new Wt({color:e.dome.col,wireframe:!0,transparent:!0,opacity:.55,depthWrite:!1}))),n.root.add(n.dome)),n.dome.visible=!0,n.dome.material.color.setHex(e.dome.col),n.dome.children[0].material.color.setHex(e.dome.col);let s=e.dome.r/(e.size||1);n.dome.scale.set(s,s,s*.75),n.dome.material.opacity=.1+.05*Math.sin(t*4),n.dome.children[0].material.opacity=.45+.2*Math.sin(t*4)}else n.dome&&(n.dome.visible=!1);let i=e.hit>0?Math.min(.9,e.hit*4):0;i!==n.flash&&(n.flash=i,n.mats.forEach(s=>{let r=s.userData.base;r?s.emissive.copy(r).lerp(N_,i):s.emissive.setRGB(i,i,i)}),(n.vmats||[]).forEach(s=>{s.userData.flash.value=i}),n.wpnMat&&(n.wpnMat.userData.flash.value=i))}var kh=3e3;function eu(n){let e=a=>{let o=a?new Wt({color:16777215}):new It({color:16777215}),l=new kn(Qh,o,kh),c=new Oe(1,1,1);for(let u=0;u<kh;u++)l.setColorAt(u,c);return l.count=0,l.frustumCulled=!1,l.castShadow=!1,n.add(l),l},t=e(!1),i=e(!0),s=new Ct,r=new Oe;return{update(a){let o=0,l=0;for(let c=0;c+5<a.length;c+=6){let u=a[c+5],h=u?i:t,f=u?l:o;if(f>=kh)continue;let p=a[c+3];s.position.set(a[c],a[c+1],a[c+2]+p/2),s.scale.setScalar(p),s.updateMatrix(),h.setMatrixAt(f,s.matrix),r.setHex(a[c+4]),h.setColorAt(f,r),u?l++:o++}t.count=o,i.count=l;for(let c of[t,i])c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0)},dispose(){for(let a of[t,i])n.remove(a),a.material.dispose(),a.dispose()}}}var _0=17*Math.PI/180,o0=Math.sin(_0),Gh=Math.cos(_0),Cr=15,Zl=-78,Ir=92,Ia=96;function F_(n,e,t,i,s=2e3){let r=2*i/e,a=2*i/t;return[r,0,0,0,0,-a*o0,a*Gh,-a*Gh*n,0,-Gh/s,-o0/s,0,0,0,0,1]}var O_=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)};function l0(n,e){let t=cs(1,1,1),i=e?new Wt({color:16777215}):new It({color:16777215}),s=n.length/7,r=new kn(t,i,Math.max(1,s)),a=new Ct,o=new Oe;for(let l=0;l<s;l++){let c=l*7;a.position.set(n[c],n[c+1],n[c+2]),a.scale.set(n[c+3],n[c+4],n[c+5]),a.updateMatrix(),r.setMatrixAt(l,a.matrix),o.setHex(n[c+6]),r.setColorAt(l,o)}return r.count=s,r.castShadow=!e,r.receiveShadow=!e,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.userData.dispose=()=>{t.dispose(),i.dispose(),r.dispose()},r}function z_(){let n=[],e=[],t=(l,c,u,h,f,p,_,b)=>(b?e:n).push(l,c,u,h,f,p,_),i=(l,c)=>l[Math.floor(O_(c)*l.length)],s=Zl;t(0,10,-5,420,300,2,1840400);let r=[7232070,6640193,7823948,6179900,6968900];for(let l=s;l<150;l+=22)for(let c=-210;c<210;c+=22){let u=((l-s)/22&1)*11;t(c+u+11,l+11,-2,20.6,20.6,4,i(r,c*7+l*13))}for(let l=34;l<160;l+=8)t(0,l,.6,30,8,1.2,8003106),t(-16,l,.7,3,8,1.4,13146682),t(16,l,.7,3,8,1.4,13146682);let a=[8024164,7366491,8747628,6840404,7760732,8286818];for(let l=0;l<20;l++){let c=l*10+5,u=(l&1)*13;for(let h=-208;h<=208;h+=26)t(h+u,s-7,c,25,14,9.4,i(a,l*31+h))}for(let l=-208;l<=208;l+=26)t(l,s+3,4,26,6,8,4077618);for(let l of[-Ir,Ir]){t(l,s+8,4,28,22,8,4866875);for(let c=0;c<17;c++)t(l,s+8,13+c*10,20,16,9.4,i([9668728,9010798,10260608],l+c*17));t(l,s+8,184,28,22,8,4866875)}for(let l of[-Ir,Ir])t(l,s+19,Ia-12,4,6,4,2760728),t(l,s+22,Ia-6,5,5,14,6965802),t(l,s+22,Ia+2,7,7,3,3811866);t(-150,s+30,12,22,22,24,8016948),t(-150,s+30,6,23,23,2,3816e3),t(-150,s+30,19,23,23,2,3816e3),t(150,s+30,11,24,22,22,9071168),t(150,s+30,22.5,25,23,2,5914660);let o=(l,c,u,h,f)=>{for(let p=-l;p<=l;p+=f)for(let _=-l;_<=l;_+=f)Math.hypot(_,p)<=l&&t(_,p,c+u/2,f,f,u,i(h,_*3+p*5))};o(48,0,7,[5129790,5655876,4603704],6),o(40,7,6,[9076850,9734780,8287334],6);for(let l=0;l<40;l++){let c=l*Math.PI*2/40;t(Math.cos(c)*38,Math.sin(c)*38,Cr-.6,5,5,1.4,l%2?15253600:13146682)}return o(26,Cr-1.4,1.6,[7103062,7629148],6),{lit:l0(n,!1),glow:e.length?l0(e,!0):null}}function B_(){ot.enabled=!1;let n=document.createElement("canvas");n.width=n.height=8;let e=new vr({canvas:n,antialias:!1,alpha:!1,preserveDrawingBuffer:!0,stencil:!1,powerPreference:"low-power"});e.outputColorSpace=Li,e.setPixelRatio(1),e.shadowMap.enabled=!0,e.shadowMap.type=aa;let t=new Pi,i=new Fi;i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1;let s=new As(16771276,4864040,Math.PI*.6);s.position.set(0,0,1),t.add(s);let r=new Rs(16773336,Math.PI*.62),a=new Ct;t.add(a),r.target=a,r.position.set(-90,220,300),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.bias=-.002,r.shadow.normalBias=.6,Object.assign(r.shadow.camera,{left:-170,right:170,top:170,bottom:-170,near:1,far:900}),t.add(r);let o=[-Ir,Ir].map(m=>{let d=new Es(16751176,0,260,1.2);return d.position.set(m,Zl+40,Ia+10),t.add(d),d}),l=z_();t.add(l.lit),l.glow&&t.add(l.glow);let c=new It({color:8006186}),u=new It({color:3806228}),h=new It({color:14727248}),f=new It({color:5913122}),p=[],_=(m,d,v,A,E,T,L)=>{let F=cs(m,d,v);p.push(F);let P=new lt(F,A);return P.position.set(E,T,L),P.castShadow=!0,P.receiveShadow=!0,t.add(P),P},b=Zl+2,g=72;for(let m of[-50,50])_(42,3,3,f,m,b,g+48),_(4,4,4,h,m-22,b,g+48),_(4,4,4,h,m+22,b,g+48),_(32,2,76,u,m,b-1,g+8),_(27,2.4,70,c,m,b-1.4,g+10),_(11,2.4,10,c,m-8,b-1.4,g-30),_(11,2.4,10,c,m+8,b-1.4,g-30),_(9,2,9,h,m,b-3,g+20),_(3.6,2,18,h,m,b-3.2,g+20),_(18,2,3.6,h,m,b-3.2,g+20);let x=new Ke;t.add(x);let y=tu(x),w=eu(t),M=new Oe,S=-1;return{canvas:n,render(m,d){let v=Math.max(16,d.W|0),A=Math.max(16,d.H|0),E=d.t||0;(n.width!==v||n.height!==A)&&e.setSize(v,A,!1);let T=Math.min(A/(v>A*1.1?150:132),v/(v>420?170:150));i.projectionMatrix.fromArray(F_(62,v,A,T)).transpose(),i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),d.banner!==void 0&&d.banner!==S&&(S=d.banner,c.color.setHex(S),u.color.copy(M.setHex(S).multiplyScalar(.45)));let L=Array.isArray(m)?m:m?[m]:[];y.update(L.map(U=>Object.assign({},U,{x:U.x||0,y:U.y||0,z:Cr+(U.z||0)})),E);let F=[];o.forEach((U,V)=>{let z=.8+.2*Math.sin(E*11+V*2.1)*Math.sin(E*7.3+V);U.intensity=Math.PI*2.2*z;let X=U.position.x;for(let N=0;N<7;N++){let H=(E*1.6+N/7+V*.37)%1;F.push(X+Math.sin(N*2.3+E*5)*2.5*(1-H),Zl+22,Ia+4+H*16,4.5*(1-H)+1,H<.35?16773280:H<.7?16752704:13647904,1)}});for(let U=0;U<14;U++){let V=(E*.12+U/14)%1,z=Math.sin(U*12.9898)*110,X=-30+Math.cos(U*4.1)*40;F.push(z+Math.sin(E+U)*6,X,10+V*170,1.6*(1-V)+.4,U%3?16756832:16769184,1)}let P=d.fx;if(P&&P.k>0){let U=P.col||16765040,V=Math.min(1,P.k);for(let z=0;z<32;z++){let X=z*Math.PI*2/32+E*(1.5+2*V),N=44+(P.burst||0)*40;F.push(Math.cos(X)*N,Math.sin(X)*N,Cr+2+Math.max(0,Math.sin(X*3+E*7))*10*V,(2+2*V)*(1-.6*(P.burst||0)),z%3?U:16777215,1)}for(let z=0;z<16;z++){let X=(E*1.4+z/16)%1,N=z*2.4+E*2;F.push(Math.cos(N)*(20+X*14),Math.sin(N)*(20+X*14),Cr+X*110*V,3*(1-X)+.6,z%2?U:16777215,1)}if(P.core&&L[0]){let z=L[0].face||0,X=Math.cos(z)*22,N=Math.sin(z)*22,H=Cr+38,J=3+9*P.core.k+Math.sin(E*18)*1.2,de=P.core.col;F.push(X,N,H-J*.3,J*.6,16777215,1),F.push(X,N,H-J*.5,J,de,1);for(let fe=0;fe<8;fe++){let q=(E*3+fe/8)%1,ae=fe*2.1+E,ve=34*(1-q)+5;F.push(X+Math.cos(ae)*ve,N+Math.sin(ae)*ve,H+(1-q)*8*Math.sin(fe),1.4+q,de,1)}}}return w.update(F),e.setRenderTarget(null),e.setClearColor(1182728,1),e.clear(),e.render(t,i),n},dispose(){y.dispose(),w.dispose(),l.lit.userData.dispose(),l.glow&&l.glow.userData.dispose(),p.forEach(m=>m.dispose()),[c,u,h,f].forEach(m=>m.dispose()),e.dispose()}}}function tu(n){let e=new Map,t=new Map,i=new Map,s=0,r=0,a=o=>{let l=o.kind==="wpn"?b_(o.wart):o.kind==="house"?E_():o.kind==="prop"?w_(o.prop,o.cols):o.kind==="form"?f_():o.kind==="wolf"?p_():o.kind==="gwolf"?v_():o.kind==="rig"||o.kind==="det"&&Bh.Detective&&o.spec?p0(o.spec||{},o.name||"Detective",o.art):u_(o.art);if(l.phase=s++*1.7,n.add(l.root),o.kind!=="wpn"&&o.kind!=="house"&&o.kind!=="prop"){l.chr=!0,l.xrs=[];let c=[];l.root.traverse(u=>{u.isMesh&&!u.isInstancedMesh&&!u.userData.nomark&&!u.userData.xr&&c.push(u)});for(let u of c){u.renderOrder=10;let h=new lt(u.geometry,e_);h.renderOrder=5,h.userData.xr=1,h.visible=!1,h.frustumCulled=u.frustumCulled,u.add(h),l.xrs.push(h)}}return l};return{update(o,l){r++;let c=new Map;for(let u of o)if(u.uid){let h=t.get(u.uid);h&&h.key===(u.key||u.kind||"det")&&h.used!==r&&(h.used=r,c.set(u,h))}for(let u of o){let h=u.key||u.kind||"det",f=e.get(h)||(e.set(h,[]),e.get(h)),p=c.get(u);p||(p=f.find(_=>_.used!==r),p||(p=a(u),p.key=h,f.push(p),p.head&&u.kind==="rig"&&!i.has(h)&&(p.root.updateMatrixWorld(!0),i.set(h,new Bn().setFromObject(p.head).max.z))),p.used=r,p.uid!==u.uid&&(t.delete(p.uid),p.uid=u.uid,p.lt=void 0,u.uid&&t.set(u.uid,p))),p.root.visible=!0,U_(p,u,l)}e.forEach(u=>{for(let h of u)h.used!==r&&(h.root.visible=!1)})},xray(o){let l=0;return e.forEach(c=>{for(let u of c){if(!u.chr)continue;let h=o&&u.used===r&&!!u.uid&&String(u.uid)[0]==="p";if(h&&l++,u.xron!==h){u.xron=h;for(let f of u.xrs)f.visible=h}}}),l},top:o=>i.get(o),dispose(){e.forEach(o=>o.forEach(l=>{n.remove(l.root),l.dispose()}))}}}var bi=Math.PI/180,Xi={calm:{th:40*bi,dm:1,w:4},open:{th:46*bi,dm:1.1,w:4},forest:{th:34*bi,dm:.85,w:4},haven:{th:40*bi,dm:.95,w:4},fight:{th:44*bi,dm:1,w:4.5},boss:{th:52*bi,dm:1.1,w:3.2},talk:{th:28*bi,dm:.65,w:8},fly:{th:70*bi,dm:2,w:4}},ru=2.5,y0={th:4*bi,dm:1.08},Jl=(n,e,t)=>n+(e-n)*t,nu=(n,e,t)=>n<e?e:n>t?t:n;function k_(n){if(n.calm)return Object.assign({zone:"calm"},Xi.calm);let e;if(n.talk)e=Object.assign({zone:"talk"},Xi.talk);else if(n.boss)e=Object.assign({zone:"boss"},Xi.boss),e.dm=nu(n.boss.d/320,1.1,1.45);else if(n.foes&&n.foes.n>=3)e=Object.assign({zone:"fight"},Xi.fight),e.dm=nu(n.foes.d/280,1,1.25);else if(n.haven)e=Object.assign({zone:"haven"},Xi.haven);else{let t=nu(((n.dense||0)-.15)/.3,0,1),i=Xi.open,s=Xi.forest;e={zone:t>.5?"forest":"open",th:Jl(i.th,s.th,t),dm:Jl(i.dm,s.dm,t),w:4}}if(n.jump&&(e.th+=y0.th,e.dm*=y0.dm),n.fly>=0&&n.fly<ru){let t=1-Math.pow(1-n.fly/ru,3),i=Xi.fly;e={zone:"fly",th:Jl(i.th,e.th,t),dm:Jl(i.dm,e.dm,t),w:30}}return e}function G_(n,e,t,i,s,r,a=0){let o=n[e]-(i-a*r),l=n[t]-a,c=Math.exp(-s*r),u=l+s*o;n[e]=i+(o+u*r)*c,n[t]=a+(l-s*u*r)*c}var iu=(n,e)=>(Math.sin(n*e)+Math.sin(n*e*1.71+1.3)*.6+Math.sin(n*e*2.93+4.1)*.3)/1.9,su={move:9,roll:1.5*bi};function V_(n,e,t){if(t||!(n>0))return{x:0,y:0,roll:0};let i=Math.min(1,n)**2;return{x:su.move*i*iu(e,31),y:su.move*i*iu(e+7,29),roll:su.roll*i*iu(e+3,23)}}var Nr=(n,e,t)=>{let i=Math.imul(n*73856093^e*19349663^t*83492791,1540483477);return i^=i>>>13,i=Math.imul(i,668265261),((i^i>>>15)>>>0)/4294967296},ps={max:6,cell:170,band:[10,300],top:[.04,.12],odds:.62};function au(n,e=1,t=ps.max){if(!n||!n.persp)return[];let i=Ql(n,n.W/2,n.H+120,0),s=Lr(n,i.x,i.y,0),r=s.k||n.s,a=n.W/r*.75+300,o=ps.cell,l=[],c=Math.floor((i.x-a)/o),u=Math.ceil((i.x+a)/o),h=Math.floor((i.y-a)/o),f=Math.ceil((i.y+a)/o);for(let p=c;p<=u;p++)for(let _=h;_<=f;_++){if(Nr(p,_,e)>ps.odds)continue;let g=(p+.2+.6*Nr(_,p,e+1))*o,x=(_+.2+.6*Nr(p+7,_,e+2))*o,y=Lr(n,g,x,0);if(y.y<n.H+ps.band[0]||y.y>n.H+ps.band[1]||y.x<-60||y.x>n.W+60||y.w<60)continue;let w=n.H*(1-(ps.top[0]+(ps.top[1]-ps.top[0])*Nr(p,_+3,e))),M=Lr(n,g,x,100),S=(y.y-M.y)/100;S<=0||l.push({x:g,y:x,h:Math.min(900,(y.y-w)/S),r:Nr(p+3,_+5,e),sx:y.x})}for(l.sort((p,_)=>p.sx-_.sx);l.length>t;)l.splice(Math.floor(Nr(l.length,3,e)*l.length),1);return l}function H_(n){let e=new Array(va.length).fill(1),t=i=>{e[Cl(Rl(i))]=1.15};return[...n.canopy,...n.shrub,...n.grass,...n.flower,n.trunk,n.gnd,n.glow,n.water.deep,n.water.shallow].forEach(t),e}var Ur=4e3,v0=1;function W_(n,e,t,i,s=v0,r=Ur){return[2/t,0,0,-2*n/t,0,-2/i,2*s/i,2*e/i,0,-1/r,-.01/r,e/r,0,0,0,1]}function CM(n,e,t,i,s,r,a,o){return{x:r/2+(n-i)*o,y:a/2+(e-t*v0-s)*o}}function IM(n){ot.enabled=!1;let e=new vr({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});e.outputColorSpace=Li,e.setPixelRatio(1),e.shadowMap.enabled=!0,e.shadowMap.type=aa;let t=new Pi,i=new Fi;i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1;let s=ud(e),r=dd(t),a=pd(t),o=Cd(t),l=Ld(t,o),c=null,u=document.createElement("canvas");u.width=u.height=4;let h=new Gn(u);h.minFilter=h.magFilter=wt,h.colorSpace=sn,h.flipY=!1,h.generateMipmaps=!1;let f=new Hn(1,1);{let C=f.index.array;for(let k=0;k<C.length;k+=3){let Q=C[k+1];C[k+1]=C[k+2],C[k+2]=Q}}let p=new Wt({map:h,transparent:!0,depthWrite:!1,blending:Wn,blendEquation:ln,blendSrc:Pn,blendDst:ni,blendSrcAlpha:Xn,blendDstAlpha:An}),_=[0,0],b=new lt(f,p);b.frustumCulled=!1,b.renderOrder=1,t.add(b);let g=null,x=null,y=wr[0],w=null,M=null,S=!1,m=!1,d=new Ke;t.add(d);let v=tu(d),A=eu(d),E=new Map,T=new Map,L=new Ke;t.add(L);let F=new Vn(1,1,1),P=new It({color:1714712,side:2}),U=new It({color:2241566,side:2}),V=new It({color:2768932,side:2}),z=new It({color:3824170,side:2}),X=new It({color:4876850,side:2}),N=new It({color:1840656,side:2}),H=[];for(let C=0;C<6;C++){let k=new Ke,Q=new Ke,Y=new Ke,K=(ne,ge,pe,ue,ie,Se,O,ze)=>{let ye=new lt(F,ne);ye.position.set(ge,pe,ue),ye.scale.set(ie,Se,O),ye.frustumCulled=!1,ze.add(ye)},oe=new lt(F,N),me=new Ke;oe.frustumCulled=!1,oe.scale.set(.1,.1,1),Q.add(oe,me);for(let ne=0;ne<26;ne++){let ge=ne*2.39+C,pe=.44*Math.sqrt((ne+.5)/26),ue=(ne*7+C*3)%5/5;K([P,U,V][(ne+C)%3],Math.cos(ge)*pe,Math.sin(ge)*pe,.12*(1-pe/.44)-.06+.08*ue,.1+.07*ue,.1+.07*((ne*3+C)%4)/4,.07+.04*((ne+C)%3)/2,me)}for(let ne=0;ne<14;ne++){let ge=ne*2.4+C,pe=.1+.4*((ne*37+C*11)%10)/10,ue=.45+.55*((ne*13+C)%7)/7,ie=new lt(F,ne%3?z:X);ie.position.set(Math.cos(ge)*pe,Math.sin(ge)*pe,ue/2),ie.scale.set(.035,.035,ue),ie.rotation.set(Math.sin(ge)*.3,Math.cos(ge)*.3,0),ie.frustumCulled=!1,Y.add(ie)}k.add(Q,Y),k.visible=!1,L.add(k),H.push({g:k,br:Q,gr:Y,trunk:oe,crown:me})}for(let C of[P,U,V,z,X])Us(C);let J=C=>{let k=(Y,K)=>ae.set(Y).multiplyScalar(K).getHex(),Q=C.canopy||["#2a4a2a"];P.color.setHex(k(Q[0],.62)),U.color.setHex(k(Q[1]||Q[0],.72)),V.color.setHex(k(Q[2]||Q[0],.8)),N.color.setHex(k(C.trunk||"#3a2a1a",.7)),z.color.setHex(k(C.grass&&C.grass[0]||"#4a7a3a",.7)),X.color.setHex(k(C.grass&&C.grass[1]||"#5a8a42",.8))},de=()=>{M&&(!!M.userData.light!==m||M.userData.pixel===S)&&(t.remove(M),M.userData.dispose(),M=null),!M&&w&&(M=Ad(w,y,m,!S),g=null,t.add(M)),d.visible=S},fe=new gt,q=new Oe,ae=new Oe,ve=new Oe,Pe=(C,k,Q)=>"#"+ae.set(C).lerp(ve.set(k),Q).getHexString(),Me=Math.PI/180,Be=new Set(["oak","pine","maple","willow","cypress","dead"]);function ut(C,k,Q){let Y=!!C,K=k.cut||{},oe=k.wx||{},me=k.night||0,ne=k.hour===void 0?12:k.hour,ge=oe.rain||0,pe=oe.snow||0,ue=oe.gloom||0,ie=!!m;C&&Q.cam.value.set(C.persp?1:0,Wi,C.far||4e3,C.Dw||0),Q.depthR.value=Ur;let Se=Y&&!K.fog?Math.min(.72,.16+.28*ge+.2*pe+.14*ue+.03*me+(k.stage===8?.24:0)):0;Se&&(ae.set(y.sky).lerp(ve.set("#8e99a8"),Math.min(1,ge+ue*.6)).lerp(ve.set("#e8eef6"),pe*.5).lerp(ve.set("#33405a"),me*.6),Q.fogCol.value.set(ae.r,ae.g,ae.b)),Q.fog.value.set(Se,260,1400,0),Q.dof.value.set(Y&&!ie&&!K.dof?1:0,180,320,3*(k.rw||k.W)/k.W);let O=ne>=7&&ne<17.5&&me<.2,ze=Y&&!ie&&!K.shafts&&O&&Be.has(y.tree)?.075*(1-Math.min(1,ue+ge*.8)):0;if(ze>0&&k.sun&&C){let De=k.sun.dir,Ge=Math.hypot(De[0],De[1])||1,D=-De[0]/Ge,R=-De[1]/Ge,Z=D*C.R[0]+R*C.R[1],_e=D*C.U[0]+R*C.U[1],he=Math.hypot(Z,_e)||1;Q.shaft.value.set(ze,Z/he,_e/he,k.time||0)}else Q.shaft.value.x=0;ae.set(y.sun),Q.shaftCol.value.set(ae.r,ae.g*.96,ae.b*.84);let ye=Math.max(0,1-Math.abs(ne-18.2)/1.3),Xe=Math.max(0,1-Math.abs(ne-6)/1.1),xe=[1,1,1],ht=(De,Ge,D,R)=>{xe[0]*=1+(De-1)*R,xe[1]*=1+(Ge-1)*R,xe[2]*=1+(D-1)*R};if(Y&&(ht(.95,.99,1.06,Math.min(1,ge+ue*.5)),ht(.99,1.01,1.05,pe*.6),ht(1.07,.98,.89,ye),ht(1.04,.98,.95,Xe),ht(.96,.99,1.05,me)),Q.grade2.value.set(xe[0],xe[1],xe[2]),Q.lift2.value.set(0,0,Y?.006*me:0),Q.bloom.value=Y&&!ie&&!K.dof?.6:0,Q.ray.value=!!k.ray&&!ie,k.ray&&!ie&&k.sun){let De=C?C.R:gn,Ge=C?C.U:Dt,D=k.sun.dir,R=D[0]*De[0]+D[1]*De[1]+D[2]*(De[2]||0),Z=D[0]*Ge[0]+D[1]*Ge[1]+D[2]*(Ge[2]||0),_e=Math.hypot(R,Z)||1;Q.raySun.value.set(R/_e,Z/_e,Math.max(0,1-me))}}return{underCanvas:u,underCtx:u.getContext("2d"),overCanvas:s.overCanvas,overCtx:s.overCtx,post:s,vegKinds:Th,setStage(C){for(let Q of[x,M])Q&&(t.remove(Q),Q.userData.dispose());M=null,w=C,y=C.story?wr[[0,2,5][C.ci||0]||0]:Lh(C.stage),q.set(C.edge),x=Ed(C,y,1.2),x?t.add(x):x=null,o.setWeather(y.weather);let k=s.uniforms;return k.grade.value.set(...y.grade),k.lift.value.set(...y.lift),k.sat.value=y.sat,k.ink.value.set(...ae.set(y.ink).toArray()),s.setLut(H_(y)),J(y),de(),y},theme:()=>y,setVoxel(C,k){return S=!!C,k!==void 0&&(m=!!k),de(),S},voxInfo:()=>({on:S,light:m,blocks:M?M.userData.blocks:0,...M?M.userData.info():{}}),voxTop:C=>v.top(C),debug:()=>({scene:t,vox:M,light:r,heroRoot:d,renderer:e}),frame(C){let k=Math.round(C.W*C.dpr),Q=Math.round(C.H*C.dpr);(n.width!==k||n.height!==Q)&&e.setSize(k,Q,!1);let Y=!!(C.iso&&S&&M);s.size(Y?C.rw:C.iw,Y?C.rh:C.ih),(u.width!==C.iw||u.height!==C.ih)&&(u.width=C.iw,u.height=C.ih),(u.width!==_[0]||u.height!==_[1])&&(_[0]=u.width,_[1]=u.height,h.dispose());let K=Y?C.cam:null;fe.set(...K?qh(K,Ur):Y?c0(C.cx,C.cy,C.W,C.H,C.s,Ur):W_(C.cx,C.cy,C.vw,C.vh)),i.projectionMatrix.copy(fe),i.projectionMatrixInverse.copy(fe).invert();let oe=c===null?0:Math.min(.1,Math.max(0,(C.time||0)-c));c=C.time||0;let me=l.update(oe,C);o.update(oe,C);let ne=(M&&M.userData.glows||[]).filter(ue=>Math.abs(ue.x-C.cx)<C.vw*.7&&Math.abs(ue.y-C.cy)<C.vh*.7).map(ue=>({x:ue.x,y:ue.y,z:ue.z,col:ue.col,r:120,i:.25+.5*(C.night||0)}));r.update({cx:C.cx,cy:C.cy,vw:C.vw,vh:C.vh,sun:{dir:C.sun.dir,col:Pe(C.sun.col,y.sun,.35),i:C.sun.i},amb:{sky:Pe(C.amb.sky,y.sky,.25),ground:Pe(C.amb.ground,y.gnd,.5),i:C.amb.i},lights:C.lights.concat(ne,me)});{let ue=Y&&C.push||[],ie=Nt.push.value;for(let Se=0;Se<8;Se++){let O=ue[Se];O?ie[Se].set(O[0],O[1],O[2],O[3]):ie[Se].w=0}}let ge=C.wx||{};Nt.time.value=C.time||0,Nt.snow.value=ge.snow||0,Nt.wet.value=ge.wet||0,Nt.rain.value=ge.rain||0,Nt.wind.value=C.reduced?.1:ge.wind===void 0?.3:ge.wind;{let ue=ge.dir===void 0?1:ge.dir,ie=Math.SQRT1_2;Y?Nt.wdir.value.set(-ie*ue,ie*ue):Nt.wdir.value.set(-ue,0)}x&&x.userData.update(C.time||0,(C.dayLight===void 0?1:C.dayLight)*(1-.22*(ge.gloom||0)),Y);{let ue=M,ie=(Y?"v":"p")+Math.round(C.vw/40)+(K&&K.persp?"f"+Math.round(K.th*20):"");ue&&ue.userData.update&&(!g||g.S!==ue||g.key!==ie||Math.hypot(g.x-C.cx,g.y-C.cy)>90)&&(g={S:ue,key:ie,x:C.cx,y:C.cy},ue.userData.update(K?(Se,O)=>Zh(K,Se,O,160*C.s):Y?(Se,O)=>Xh(Se,O,C.cx,C.cy,C.W,C.H,C.s,160*C.s):(Se,O)=>Math.abs(Se-C.cx)<C.vw/2+170&&O>C.cy-C.vh/2-130&&O<C.cy+C.vh/2+210))}b.position.set(C.cx,C.cy,2),b.scale.set(C.vw,C.vh,1),b.updateMatrix(),h.needsUpdate=!0,M&&M.userData.tide(C.tide||0),Y||(ri.on.value=0);{let ue=Nt.wade.value,ie=C.heroes||[],Se=C.time||0,O=0;for(let ze of ie){let ye=jt.wet(ze.x,ze.y),Xe=ze.key||ze,xe=E.get(Xe);if(E.set(Xe,ye),xe!==void 0&&xe!==ye&&o&&!C.reduced&&o.burst(ze.x,ze.y,jt.water+1,["#e8f4f8",y.water.hi,y.water.foam],{n:16,power:1,up:70,life:.5,size:2,glow:!1}),ye&&O<8){xe===!1&&T.set(Xe,Se);let ht=T.get(Xe),De=ht===void 0?0:Math.max(0,1-(Se-ht)/.8);ue[O++].set(ze.x,ze.y,ze.moving?1:.55,De)}}for(;O<8;O++)ue[O].z=0}Y&&(Jt.off=!!C.still,v.update(C.heroes||[],C.time||0),v.xray(C.xray!==!1),A.update(C.blocks||[]),ri.on.value=C.fade===!1?0:1,K&&(ri.se.value=Math.sin(K.th),ri.ce.value=Math.cos(K.th)),C.hero?ri.hero.value.set(C.hero.x,C.hero.y):ri.hero.value.set(-1e6,-1e6)),a.begin(C.cy,Ur,C.cardLight,K?{cx:K.cx,cy:K.cy,R:K.R0,V:K.V,depth:(ue,ie)=>Yh(K,ue,ie,0),pz:K.persp?[1,(K.far+Wi)/(K.far-Wi),-2*K.far*Wi/(K.far-Wi),K.Dw]:null}:Y?{cx:C.cx,cy:C.cy,R:gn,V:h0,depth:Wh}:null);for(let ue of C.cards)a.add(ue.canvas,ue.q,ue.footY,ue.dynamic,ue.sink);a.end();let pe=s.uniforms;pe.tint.value.set(C.tint[0],C.tint[1],C.tint[2],C.tint[3]),pe.edge.value=14*.5/Ur,C.opts&&(pe.usePal.value=C.opts.pal?1:0,pe.useInk.value=C.opts.ink?1:0,pe.useDither.value=C.opts.dither?1:0),pe.charInk.value=Y&&C.outline!==!1?Math.max(1,Math.round(C.rw/C.W*1.2)):0,pe.dark.value=Y&&C.dark||0;{let ue=Y&&C.lamp;pe.lampOn.value=ue?ue.on:0,ue&&(pe.lamp.value.set(ue.u,ue.v,ue.ax,ue.ay),pe.lampS.value.set(ue.sx,ue.sy))}ut(K,C,pe);{let ue=K&&K.persp&&C.fg?au(K,C.fgSeed||1):[];for(let ie=0;ie<H.length;ie++){let Se=H[ie],O=ue[ie];if(Se.g.visible=!!O,!O)continue;let ze=C.fg==="branch",ye=ze?85+45*O.r:90+50*O.r,Xe=Nt.wdir.value,xe=Nt.wind.value,ht=C.time||0,De=xe*(.02+.018*Math.sin(ht*(1.2+xe)+ie*1.7))+.006*Math.sin(ht*1.9+ie);Se.br.visible=ze,Se.gr.visible=!ze,Se.g.position.set(O.x,O.y,0),Se.g.rotation.set(-Xe.y*De,Xe.x*De,O.r*6.283),ze?(Se.g.scale.set(ye,ye,ye),Se.trunk.scale.z=O.h/ye,Se.trunk.position.z=O.h/ye/2,Se.crown.position.z=O.h/ye):Se.g.scale.set(ye,ye,O.h)}}e.setRenderTarget(s.rt),e.setClearColor(q,1),e.clear(),e.render(t,i),s.render()},stats:()=>o.counts(),dispose(){F.dispose(),P.dispose(),U.dispose(),V.dispose(),z.dispose(),X.dispose(),N.dispose();for(let C of[x,M])C&&C.userData.dispose();v.dispose(),A.dispose(),o.dispose(),l.dispose(),s.dispose(),r.dispose(),a.dispose(),f.dispose(),p.dispose(),h.dispose(),e.dispose()}}}export{ru as CAM_FLY,u0 as CAM_FOV,Xi as CAM_ZONES,va as DAYRIM64,Ur as DEPTH_R,lx as EXTRA_KINDS,jt as GROUND,Ws as HOUSE,Hh as ISO_ELEV,gn as ISO_R,Kx as ISO_TURN,Dt as ISO_U,v0 as SHEAR,wr as STAGE_THEMES,Ux as THEME_KEYS,cx as TREE_KINDS,Th as VEG_KINDS,Rd as WEATHER,Il as buildLut,n_ as camArea,Kh as camCorners,Yh as camDepth,t_ as camFit,au as camForeground,Zh as camInView,qh as camMatrix,Lr as camProject,V_ as camShake,i_ as camSpan,G_ as camSpring,Ql as camUnproject,k_ as camZone,B_ as createPreview,IM as createWorld,Wh as isoDepth,Xh as isoInView,jx as isoProject,$x as isoScale,Jx as isoSpan,Qx as isoUnproject,jg as lutLookup,Cl as nearest,W_ as obliqueMatrix,CM as project,Ch as scatterExtras,Lh as themeFor,H_ as themeWeights};
