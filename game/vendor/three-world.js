var Ud=0,xh=1,Fd=2;var Oa=0,ka=1,Od=2,Hr=3,Ls=0,zn=1,Ui=2,nr=0,Vr=1,yh=2,_h=3,bh=4,li=5;var Sn=100,kd=101,zd=102,Bd=103,Gd=104,hi=200,Vn=201,Hd=202,Vd=203,Kn=204,wi=205,Wd=206,Xd=207,jd=208,qd=209,Yd=210,Zd=211,Kd=212,$d=213,Qd=214,Bo=0,Go=1,Ho=2,Nr=3,Vo=4,Wo=5,Ur=6,Xo=7,gc=0,Jd=1,eu=2,Fi=0,vh=1,wh=2,Mh=3,Sh=4,Ah=5,Eh=6,Th=7;var Rh=300,ir=301,Wr=302,xc=303,yc=304,jo=1e3,ii=1001,qo=1002,Pt=1003,tu=1004;var za=1005;var rn=1006,_c=1007;var Mi=1008;var ln=1009,Ch=1010,Ih=1011,Xr=1012,bc=1013,$n=1014,fi=1015,Si=1016,vc=1017,wc=1018,sr=1020,Lh=35902,Ph=35899,Dh=1021,Nh=1022,Qn=1023,es=1026,os=1027,rr=1028,Mc=1029,Ps=1030,Sc=1031;var Ac=1033,Ba=33776,Ga=33777,Ha=33778,Va=33779,Ec=35840,Tc=35841,Rc=35842,Cc=35843,Ic=36196,Lc=37492,Pc=37496,Dc=37488,Nc=37489,Wa=37490,Uc=37491,Fc=37808,Oc=37809,kc=37810,zc=37811,Bc=37812,Gc=37813,Hc=37814,Vc=37815,Wc=37816,Xc=37817,jc=37818,qc=37819,Yc=37820,Zc=37821,Kc=36492,$c=36494,Qc=36495,Jc=36283,el=36284,Xa=36285,tl=36286;var va=2300,Yo=2301,ko=2302,ch=2303,lh=2400,hh=2401,fh=2402;var nu=3200;var nl=0,iu=1,_n="",Yn="srgb",ts="srgb-linear",wa="linear",Lt="srgb";var zo=7680;var su=519,ru=512,au=513,ou=514,Uh=515,cu=516,lu=517,Fh=518,Oh=519,hu=35044;var kh="300 es",si=2e3,Fr=2001;function Tp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Rp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ma(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fu(){let n=Ma("canvas");return n.style.display="block",n}var cd={},Or=null;function zh(...n){let e="THREE."+n.shift();Or?Or("log",e,...n):console.log(e,...n)}function du(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function nt(...n){n=du(n);let e="THREE."+n.shift();if(Or)Or("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function st(...n){n=du(n);let e="THREE."+n.shift();if(Or)Or("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ba(...n){let e=n.join(" ");e in cd||(cd[e]=!0,nt(...n))}function uu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var pu={[Bo]:Bo,[Ho]:Ur,[Vo]:Vo,[Nr]:Wo,[Go]:Go,[Ur]:Ho,[Xo]:Xo,[Wo]:Nr},Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bl=Math.PI/180,Zo=180/Math.PI;function ja(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function Mt(n,e,t){return Math.max(e,Math.min(t,n))}function Cp(n,e){return(n%e+e)%e}function Gl(n,e,t){return(1-t)*n+t*e}function mu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Bh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ip(n,e){if(e.constructor===Float32Array)return n;let t=Bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Lp(n,e){if(e.constructor===Float32Array)return n;let t=Bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Xh=class Xh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xh.prototype.isVector2=!0;var rt=Xh,Dt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],h=i[s+1],l=i[s+2],d=i[s+3],m=r[a+0],x=r[a+1],b=r[a+2],S=r[a+3];if(d!==S||c!==m||h!==x||l!==b){let p=c*m+h*x+l*b+d*S;p<0&&(m=-m,x=-x,b=-b,S=-S,p=-p);let y=1-o;if(p<.9995){let v=Math.acos(p),M=Math.sin(v);y=Math.sin(y*v)/M,o=Math.sin(o*v)/M,c=c*y+m*o,h=h*y+x*o,l=l*y+b*o,d=d*y+S*o}else{c=c*y+m*o,h=h*y+x*o,l=l*y+b*o,d=d*y+S*o;let v=1/Math.sqrt(c*c+h*h+l*l+d*d);c*=v,h*=v,l*=v,d*=v}}e[t]=c,e[t+1]=h,e[t+2]=l,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],h=i[s+2],l=i[s+3],d=r[a],m=r[a+1],x=r[a+2],b=r[a+3];return e[t]=o*b+l*d+c*x-h*m,e[t+1]=c*b+l*m+h*d-o*x,e[t+2]=h*b+l*x+o*m-c*d,e[t+3]=l*b-o*d-c*m-h*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,h=o(i/2),l=o(s/2),d=o(r/2),m=c(i/2),x=c(s/2),b=c(r/2);switch(a){case"XYZ":this._x=m*l*d+h*x*b,this._y=h*x*d-m*l*b,this._z=h*l*b+m*x*d,this._w=h*l*d-m*x*b;break;case"YXZ":this._x=m*l*d+h*x*b,this._y=h*x*d-m*l*b,this._z=h*l*b-m*x*d,this._w=h*l*d+m*x*b;break;case"ZXY":this._x=m*l*d-h*x*b,this._y=h*x*d+m*l*b,this._z=h*l*b+m*x*d,this._w=h*l*d-m*x*b;break;case"ZYX":this._x=m*l*d-h*x*b,this._y=h*x*d+m*l*b,this._z=h*l*b-m*x*d,this._w=h*l*d+m*x*b;break;case"YZX":this._x=m*l*d+h*x*b,this._y=h*x*d+m*l*b,this._z=h*l*b-m*x*d,this._w=h*l*d-m*x*b;break;case"XZY":this._x=m*l*d-h*x*b,this._y=h*x*d-m*l*b,this._z=h*l*b+m*x*d,this._w=h*l*d+m*x*b;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],h=t[2],l=t[6],d=t[10],m=i+o+d;if(m>0){let x=.5/Math.sqrt(m+1);this._w=.25/x,this._x=(l-c)*x,this._y=(r-h)*x,this._z=(a-s)*x}else if(i>o&&i>d){let x=2*Math.sqrt(1+i-o-d);this._w=(l-c)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+h)/x}else if(o>d){let x=2*Math.sqrt(1+o-i-d);this._w=(r-h)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(c+l)/x}else{let x=2*Math.sqrt(1+d-i-o);this._w=(a-s)/x,this._x=(r+h)/x,this._y=(c+l)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,h=t._z,l=t._w;return this._x=i*l+a*o+s*h-r*c,this._y=s*l+a*c+r*o-i*h,this._z=r*l+a*h+i*c-s*o,this._w=a*l-i*o-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let h=Math.acos(o),l=Math.sin(h);c=Math.sin(c*h)/l,t=Math.sin(t*h)/l,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jh=class jh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ld.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ld.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,h=2*(a*s-o*i),l=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*h+a*d-o*l,this.y=i+c*l+o*h-r*d,this.z=s+c*d+r*l-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Hl.copy(this).projectOnVector(e),this.sub(Hl)}reflect(e){return this.sub(Hl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jh.prototype.isVector3=!0;var Y=jh,Hl=new Y,ld=new Dt,qh=class qh{constructor(e,t,i,s,r,a,o,c,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,h)}set(e,t,i,s,r,a,o,c,h){let l=this.elements;return l[0]=e,l[1]=s,l[2]=o,l[3]=t,l[4]=r,l[5]=c,l[6]=i,l[7]=a,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],h=i[1],l=i[4],d=i[7],m=i[2],x=i[5],b=i[8],S=s[0],p=s[3],y=s[6],v=s[1],M=s[4],g=s[7],w=s[2],f=s[5],u=s[8];return r[0]=a*S+o*v+c*w,r[3]=a*p+o*M+c*f,r[6]=a*y+o*g+c*u,r[1]=h*S+l*v+d*w,r[4]=h*p+l*M+d*f,r[7]=h*y+l*g+d*u,r[2]=m*S+x*v+b*w,r[5]=m*p+x*M+b*f,r[8]=m*y+x*g+b*u,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],l=e[8];return t*a*l-t*o*h-i*r*l+i*o*c+s*r*h-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],l=e[8],d=l*a-o*h,m=o*c-l*r,x=h*r-a*c,b=t*d+i*m+s*x;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/b;return e[0]=d*S,e[1]=(s*h-l*i)*S,e[2]=(o*i-s*a)*S,e[3]=m*S,e[4]=(l*t-s*c)*S,e[5]=(s*r-o*t)*S,e[6]=x*S,e[7]=(i*c-h*t)*S,e[8]=(a*t-i*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*a+h*o)+a+e,-s*h,s*c,-s*(-h*a+c*o)+o+t,0,0,1),this}scale(e,t){return ba("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vl.makeScale(e,t)),this}rotate(e){return ba("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vl.makeRotation(-e)),this}translate(e,t){return ba("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};qh.prototype.isMatrix3=!0;var ot=qh,Vl=new ot,hd=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fd=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pp(){let n={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Lt&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Lt&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_n?wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ts]:{primaries:e,whitePoint:i,transfer:wa,toXYZ:hd,fromXYZ:fd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:e,whitePoint:i,transfer:Lt,toXYZ:hd,fromXYZ:fd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),n}var gt=Pp();function Ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _r,Ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_r===void 0&&(_r=Ma("canvas")),_r.width=e.width,_r.height=e.height;let s=_r.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=_r}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ma("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ji(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ji(t[i]/255)*255):t[i]=Ji(t[i]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dp=0,kr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=ja(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wl(s[a].image)):r.push(Wl(s[a]))}else r=Wl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Wl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ko.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var Np=0,Xl=new Y,Fn=class n extends Di{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ii,s=ii,r=rn,a=Mi,o=Qn,c=ln,h=n.DEFAULT_ANISOTROPY,l=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=ja(),this.name="",this.source=new kr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xl).x}get height(){return this.source.getSize(Xl).y}get depth(){return this.source.getSize(Xl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jo:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jo:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Rh;Fn.DEFAULT_ANISOTROPY=1;var Yh=class Yh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,h=c[0],l=c[4],d=c[8],m=c[1],x=c[5],b=c[9],S=c[2],p=c[6],y=c[10];if(Math.abs(l-m)<.01&&Math.abs(d-S)<.01&&Math.abs(b-p)<.01){if(Math.abs(l+m)<.1&&Math.abs(d+S)<.1&&Math.abs(b+p)<.1&&Math.abs(h+x+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(h+1)/2,g=(x+1)/2,w=(y+1)/2,f=(l+m)/4,u=(d+S)/4,_=(b+p)/4;return M>g&&M>w?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=f/i,r=u/i):g>w?g<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),i=f/s,r=_/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=u/r,s=_/r),this.set(i,s,r,t),this}let v=Math.sqrt((p-b)*(p-b)+(d-S)*(d-S)+(m-l)*(m-l));return Math.abs(v)<.001&&(v=1),this.x=(p-b)/v,this.y=(d-S)/v,this.z=(m-l)/v,this.w=Math.acos((h+x+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yh.prototype.isVector4=!0;var wt=Yh,$o=class extends Di{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Fn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new kr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends $o{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Sa=class extends Fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends Fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var mc=class mc{constructor(e,t,i,s,r,a,o,c,h,l,d,m,x,b,S,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,h,l,d,m,x,b,S,p)}set(e,t,i,s,r,a,o,c,h,l,d,m,x,b,S,p){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=s,y[1]=r,y[5]=a,y[9]=o,y[13]=c,y[2]=h,y[6]=l,y[10]=d,y[14]=m,y[3]=x,y[7]=b,y[11]=S,y[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/br.setFromMatrixColumn(e,0).length(),r=1/br.setFromMatrixColumn(e,1).length(),a=1/br.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),h=Math.sin(s),l=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let m=a*l,x=a*d,b=o*l,S=o*d;t[0]=c*l,t[4]=-c*d,t[8]=h,t[1]=x+b*h,t[5]=m-S*h,t[9]=-o*c,t[2]=S-m*h,t[6]=b+x*h,t[10]=a*c}else if(e.order==="YXZ"){let m=c*l,x=c*d,b=h*l,S=h*d;t[0]=m+S*o,t[4]=b*o-x,t[8]=a*h,t[1]=a*d,t[5]=a*l,t[9]=-o,t[2]=x*o-b,t[6]=S+m*o,t[10]=a*c}else if(e.order==="ZXY"){let m=c*l,x=c*d,b=h*l,S=h*d;t[0]=m-S*o,t[4]=-a*d,t[8]=b+x*o,t[1]=x+b*o,t[5]=a*l,t[9]=S-m*o,t[2]=-a*h,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let m=a*l,x=a*d,b=o*l,S=o*d;t[0]=c*l,t[4]=b*h-x,t[8]=m*h+S,t[1]=c*d,t[5]=S*h+m,t[9]=x*h-b,t[2]=-h,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let m=a*c,x=a*h,b=o*c,S=o*h;t[0]=c*l,t[4]=S-m*d,t[8]=b*d+x,t[1]=d,t[5]=a*l,t[9]=-o*l,t[2]=-h*l,t[6]=x*d+b,t[10]=m-S*d}else if(e.order==="XZY"){let m=a*c,x=a*h,b=o*c,S=o*h;t[0]=c*l,t[4]=-d,t[8]=h*l,t[1]=m*d+S,t[5]=a*l,t[9]=x*d-b,t[2]=b*d-x,t[6]=o*l,t[10]=S*d+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Up,e,Fp)}lookAt(e,t,i){let s=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),_s.crossVectors(i,jn),_s.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),_s.crossVectors(i,jn)),_s.normalize(),mo.crossVectors(jn,_s),s[0]=_s.x,s[4]=mo.x,s[8]=jn.x,s[1]=_s.y,s[5]=mo.y,s[9]=jn.y,s[2]=_s.z,s[6]=mo.z,s[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],h=i[12],l=i[1],d=i[5],m=i[9],x=i[13],b=i[2],S=i[6],p=i[10],y=i[14],v=i[3],M=i[7],g=i[11],w=i[15],f=s[0],u=s[4],_=s[8],A=s[12],E=s[1],T=s[5],R=s[9],L=s[13],C=s[2],D=s[6],F=s[10],O=s[14],z=s[3],N=s[7],B=s[11],V=s[15];return r[0]=a*f+o*E+c*C+h*z,r[4]=a*u+o*T+c*D+h*N,r[8]=a*_+o*R+c*F+h*B,r[12]=a*A+o*L+c*O+h*V,r[1]=l*f+d*E+m*C+x*z,r[5]=l*u+d*T+m*D+x*N,r[9]=l*_+d*R+m*F+x*B,r[13]=l*A+d*L+m*O+x*V,r[2]=b*f+S*E+p*C+y*z,r[6]=b*u+S*T+p*D+y*N,r[10]=b*_+S*R+p*F+y*B,r[14]=b*A+S*L+p*O+y*V,r[3]=v*f+M*E+g*C+w*z,r[7]=v*u+M*T+g*D+w*N,r[11]=v*_+M*R+g*F+w*B,r[15]=v*A+M*L+g*O+w*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],h=e[13],l=e[2],d=e[6],m=e[10],x=e[14],b=e[3],S=e[7],p=e[11],y=e[15],v=c*x-h*m,M=o*x-h*d,g=o*m-c*d,w=a*x-h*l,f=a*m-c*l,u=a*d-o*l;return t*(S*v-p*M+y*g)-i*(b*v-p*w+y*f)+s*(b*M-S*w+y*u)-r*(b*g-S*f+p*u)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],h=e[6],l=e[10];return t*(a*l-o*h)-i*(r*l-o*c)+s*(r*h-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],h=e[7],l=e[8],d=e[9],m=e[10],x=e[11],b=e[12],S=e[13],p=e[14],y=e[15],v=t*o-i*a,M=t*c-s*a,g=t*h-r*a,w=i*c-s*o,f=i*h-r*o,u=s*h-r*c,_=l*S-d*b,A=l*p-m*b,E=l*y-x*b,T=d*p-m*S,R=d*y-x*S,L=m*y-x*p,C=v*L-M*R+g*T+w*E-f*A+u*_;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return e[0]=(o*L-c*R+h*T)*D,e[1]=(s*R-i*L-r*T)*D,e[2]=(S*u-p*f+y*w)*D,e[3]=(m*f-d*u-x*w)*D,e[4]=(c*E-a*L-h*A)*D,e[5]=(t*L-s*E+r*A)*D,e[6]=(p*g-b*u-y*M)*D,e[7]=(l*u-m*g+x*M)*D,e[8]=(a*R-o*E+h*_)*D,e[9]=(i*E-t*R-r*_)*D,e[10]=(b*f-S*g+y*v)*D,e[11]=(d*g-l*f-x*v)*D,e[12]=(o*A-a*T-c*_)*D,e[13]=(t*T-i*A+s*_)*D,e[14]=(S*M-b*w-p*v)*D,e[15]=(l*w-d*M+m*v)*D,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,h=r*a,l=r*o;return this.set(h*a+i,h*o-s*c,h*c+s*o,0,h*o+s*c,l*o+i,l*c-s*a,0,h*c-s*o,l*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,h=r+r,l=a+a,d=o+o,m=r*h,x=r*l,b=r*d,S=a*l,p=a*d,y=o*d,v=c*h,M=c*l,g=c*d,w=i.x,f=i.y,u=i.z;return s[0]=(1-(S+y))*w,s[1]=(x+g)*w,s[2]=(b-M)*w,s[3]=0,s[4]=(x-g)*f,s[5]=(1-(m+y))*f,s[6]=(p+v)*f,s[7]=0,s[8]=(b+M)*u,s[9]=(p-v)*u,s[10]=(1-(m+S))*u,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=br.set(s[0],s[1],s[2]).length(),o=br.set(s[4],s[5],s[6]).length(),c=br.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xi.copy(this);let h=1/a,l=1/o,d=1/c;return xi.elements[0]*=h,xi.elements[1]*=h,xi.elements[2]*=h,xi.elements[4]*=l,xi.elements[5]*=l,xi.elements[6]*=l,xi.elements[8]*=d,xi.elements[9]*=d,xi.elements[10]*=d,t.setFromRotationMatrix(xi),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=si,c=!1){let h=this.elements,l=2*r/(t-e),d=2*r/(i-s),m=(t+e)/(t-e),x=(i+s)/(i-s),b,S;if(c)b=r/(a-r),S=a*r/(a-r);else if(o===si)b=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Fr)b=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=l,h[4]=0,h[8]=m,h[12]=0,h[1]=0,h[5]=d,h[9]=x,h[13]=0,h[2]=0,h[6]=0,h[10]=b,h[14]=S,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=si,c=!1){let h=this.elements,l=2/(t-e),d=2/(i-s),m=-(t+e)/(t-e),x=-(i+s)/(i-s),b,S;if(c)b=1/(a-r),S=a/(a-r);else if(o===si)b=-2/(a-r),S=-(a+r)/(a-r);else if(o===Fr)b=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=l,h[4]=0,h[8]=0,h[12]=m,h[1]=0,h[5]=d,h[9]=0,h[13]=x,h[2]=0,h[6]=0,h[10]=b,h[14]=S,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};mc.prototype.isMatrix4=!0;var yt=mc,br=new Y,xi=new yt,Up=new Y(0,0,0),Fp=new Y(1,1,1),_s=new Y,mo=new Y,jn=new Y,dd=new yt,ud=new Dt,yn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],l=s[9],d=s[2],m=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,x),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,x),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,x),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return dd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ud.setFromEuler(this),this.setFromQuaternion(ud,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Aa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Op=0,pd=new Y,vr=new Dt,Yi=new yt,go=new Y,pa=new Y,kp=new Y,zp=new Dt,md=new Y(1,0,0),gd=new Y(0,1,0),xd=new Y(0,0,1),yd={type:"added"},Bp={type:"removed"},wr={type:"childadded",child:null},jl={type:"childremoved",child:null},Ft=class n extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=ja(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Y,t=new yn,i=new Dt,s=new Y(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new ot}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(md,e)}rotateY(e){return this.rotateOnAxis(gd,e)}rotateZ(e){return this.rotateOnAxis(xd,e)}translateOnAxis(e,t){return pd.copy(e).applyQuaternion(this.quaternion),this.position.add(pd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(md,e)}translateY(e){return this.translateOnAxis(gd,e)}translateZ(e){return this.translateOnAxis(xd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?go.copy(e):go.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(pa,go,this.up):Yi.lookAt(go,pa,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(Yi),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yd),wr.child=e,this.dispatchEvent(wr),wr.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bp),jl.child=e,this.dispatchEvent(jl),jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yd),wr.child=e,this.dispatchEvent(wr),wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,e,kp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,zp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let d=c[h];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),h=a(e.textures),l=a(e.images),d=a(e.shapes),m=a(e.skeletons),x=a(e.animations),b=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),l.length>0&&(i.images=l),d.length>0&&(i.shapes=d),m.length>0&&(i.skeletons=m),x.length>0&&(i.animations=x),b.length>0&&(i.nodes=b)}return i.object=s,i;function a(o){let c=[];for(let h in o){let l=o[h];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ft.DEFAULT_UP=new Y(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qe=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gp={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let S of e.hand.values()){let p=t.getJointPose(S,i),y=this._getHandJoint(h,S);p!==null&&(y.matrix.fromArray(p.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=p.radius),y.visible=p!==null}let l=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],m=l.position.distanceTo(d.position),x=.02,b=.005;h.inputState.pinching&&m>x+b?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&m<=x-b&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Qe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},xo={h:0,s:0,l:0};function ql(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=gt.workingColorSpace){if(e=Cp(e,1),t=Mt(t,0,1),i=Mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ql(a,r,e+1/3),this.g=ql(a,r,e),this.b=ql(a,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=Yn){function i(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yn){let i=gu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yn){return gt.workingToColorSpace(In.copy(this),e),Math.round(Mt(In.r*255,0,255))*65536+Math.round(Mt(In.g*255,0,255))*256+Math.round(Mt(In.b*255,0,255))}getHexString(e=Yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(In.copy(this),t);let i=In.r,s=In.g,r=In.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,h,l=(o+a)/2;if(o===a)c=0,h=0;else{let d=a-o;switch(h=l<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=h,e.l=l,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Yn){gt.workingToColorSpace(In.copy(this),e);let t=In.r,i=In.g,s=In.b;return e!==Yn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(xo);let i=Gl(bs.h,xo.h,t),s=Gl(bs.s,xo.s,t),r=Gl(bs.l,xo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new ke;ke.NAMES=gu;var ns=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new Y,Zi=new Y,Yl=new Y,Ki=new Y,Mr=new Y,Sr=new Y,_d=new Y,Zl=new Y,Kl=new Y,$l=new Y,Ql=new wt,Jl=new wt,eh=new wt,Ss=class n{constructor(e=new Y,t=new Y,i=new Y){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),yi.subVectors(e,t),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){yi.subVectors(s,t),Zi.subVectors(i,t),Yl.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(Zi),c=yi.dot(Yl),h=Zi.dot(Zi),l=Zi.dot(Yl),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;let m=1/d,x=(h*c-o*l)*m,b=(a*l-o*c)*m;return r.set(1-x-b,b,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ki.x),c.addScaledVector(a,Ki.y),c.addScaledVector(o,Ki.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ql.setScalar(0),Jl.setScalar(0),eh.setScalar(0),Ql.fromBufferAttribute(e,t),Jl.fromBufferAttribute(e,i),eh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ql,r.x),a.addScaledVector(Jl,r.y),a.addScaledVector(eh,r.z),a}static isFrontFacing(e,t,i,s){return yi.subVectors(i,t),Zi.subVectors(e,t),yi.cross(Zi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),yi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Mr.subVectors(s,i),Sr.subVectors(r,i),Zl.subVectors(e,i);let c=Mr.dot(Zl),h=Sr.dot(Zl);if(c<=0&&h<=0)return t.copy(i);Kl.subVectors(e,s);let l=Mr.dot(Kl),d=Sr.dot(Kl);if(l>=0&&d<=l)return t.copy(s);let m=c*d-l*h;if(m<=0&&c>=0&&l<=0&&c-l>0)return a=c/(c-l),t.copy(i).addScaledVector(Mr,a);$l.subVectors(e,r);let x=Mr.dot($l),b=Sr.dot($l);if(b>=0&&x<=b)return t.copy(r);let S=x*h-c*b;if(S<=0&&h>=0&&b<=0)return o=h/(h-b),t.copy(i).addScaledVector(Sr,o);let p=l*b-x*d;if(p<=0&&d-l>=0&&x-b>=0)return _d.subVectors(r,s),o=(d-l)/(d-l+(x-b)),t.copy(s).addScaledVector(_d,o);let y=1/(p+S+m);return a=S*y,o=m*y,t.copy(i).addScaledVector(Mr,a).addScaledVector(Sr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ri=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_i):_i.fromBufferAttribute(r,a),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yo.copy(i.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ma),_o.subVectors(this.max,ma),Ar.subVectors(e.a,ma),Er.subVectors(e.b,ma),Tr.subVectors(e.c,ma),vs.subVectors(Er,Ar),ws.subVectors(Tr,Er),Xs.subVectors(Ar,Tr);let t=[0,-vs.z,vs.y,0,-ws.z,ws.y,0,-Xs.z,Xs.y,vs.z,0,-vs.x,ws.z,0,-ws.x,Xs.z,0,-Xs.x,-vs.y,vs.x,0,-ws.y,ws.x,0,-Xs.y,Xs.x,0];return!th(t,Ar,Er,Tr,_o)||(t=[1,0,0,0,1,0,0,0,1],!th(t,Ar,Er,Tr,_o))?!1:(bo.crossVectors(vs,ws),t=[bo.x,bo.y,bo.z],th(t,Ar,Er,Tr,_o))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],_i=new Y,yo=new ri,Ar=new Y,Er=new Y,Tr=new Y,vs=new Y,ws=new Y,Xs=new Y,ma=new Y,_o=new Y,bo=new Y,js=new Y;function th(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){js.fromArray(n,r);let o=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),c=e.dot(js),h=t.dot(js),l=i.dot(js);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>o)return!1}return!0}var sn=new Y,vo=new rt,Hp=0,Mn=class extends Di{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=hu,this.updateRanges=[],this.gpuType=fi,this.version=0,this._normalizationScale=e!==void 0?Bh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)vo.fromBufferAttribute(this,t),vo.applyMatrix3(e),this.setXY(t,vo.x,vo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ip(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lp(e,this.array)}};var Ea=class extends Mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var As=class extends Mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Je=class extends Mn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Vp=new ri,ga=new Y,nh=new Y,is=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Vp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ga.subVectors(e,this.center);let t=ga.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ga,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ga.copy(e.center).add(nh)),this.expandByPoint(ga.copy(e.center).sub(nh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wp=0,ni=new yt,ih=new Ft,Rr=new Y,qn=new ri,xa=new ri,xn=new Y,Rt=class n extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=ja(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tp(e)?As:Ea)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ot().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,i){return ni.makeTranslation(e,t,i),this.applyMatrix4(ni),this}scale(e,t,i){return ni.makeScale(e,t,i),this.applyMatrix4(ni),this}lookAt(e){return ih.lookAt(e),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(xn.addVectors(qn.min,xa.min),qn.expandByPoint(xn),xn.addVectors(qn.max,xa.max),qn.expandByPoint(xn)):(qn.expandByPoint(xa.min),qn.expandByPoint(xa.max))}qn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)xn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(xn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let h=0,l=o.count;h<l;h++)xn.fromBufferAttribute(o,h),c&&(Rr.fromBufferAttribute(e,h),xn.add(Rr)),s=Math.max(s,i.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],h=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new Y,c[A]=new Y;let l=new Y,d=new Y,m=new Y,x=new rt,b=new rt,S=new rt,p=new Y,y=new Y;function v(A,E,T){h[A]=h[E]=h[T]=1,l.fromBufferAttribute(i,A),d.fromBufferAttribute(i,E),m.fromBufferAttribute(i,T),x.fromBufferAttribute(r,A),b.fromBufferAttribute(r,E),S.fromBufferAttribute(r,T),d.sub(l),m.sub(l),b.sub(x),S.sub(x);let R=1/(b.x*S.y-S.x*b.y);isFinite(R)&&(p.copy(d).multiplyScalar(S.y).addScaledVector(m,-b.y).multiplyScalar(R),y.copy(m).multiplyScalar(b.x).addScaledVector(d,-S.x).multiplyScalar(R),o[A].add(p),o[E].add(p),o[T].add(p),c[A].add(y),c[E].add(y),c[T].add(y))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,E=M.length;A<E;++A){let T=M[A],R=T.start,L=T.count;for(let C=R,D=R+L;C<D;C+=3)v(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let g=new Y,w=new Y,f=new Y,u=new Y;function _(A){f.fromBufferAttribute(s,A),u.copy(f);let E=o[A];g.copy(E),g.sub(f.multiplyScalar(f.dot(E))).normalize(),w.crossVectors(u,E);let R=w.dot(c[A])<0?-1:1;a.setXYZW(A,g.x,g.y,g.z,R)}for(let A=0,E=i.count;A<E;++A)h[A]&&_(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,x=i.count;m<x;m++)i.setXYZ(m,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,c=new Y,h=new Y,l=new Y,d=new Y;if(e)for(let m=0,x=e.count;m<x;m+=3){let b=e.getX(m+0),S=e.getX(m+1),p=e.getX(m+2);s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,p),l.subVectors(a,r),d.subVectors(s,r),l.cross(d),o.fromBufferAttribute(i,b),c.fromBufferAttribute(i,S),h.fromBufferAttribute(i,p),o.add(l),c.add(l),h.add(l),i.setXYZ(b,o.x,o.y,o.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(p,h.x,h.y,h.z)}else for(let m=0,x=t.count;m<x;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),l.subVectors(a,r),d.subVectors(s,r),l.cross(d),i.setXYZ(m+0,l.x,l.y,l.z),i.setXYZ(m+1,l.x,l.y,l.z),i.setXYZ(m+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(o,c){let h=o.array,l=o.itemSize,d=o.normalized,m=new h.constructor(c.length*l),x=0,b=0;for(let S=0,p=c.length;S<p;S++){o.isInterleavedBufferAttribute?x=c[S]*o.data.stride+o.offset:x=c[S]*l;for(let y=0;y<l;y++)m[b++]=h[x++]}return new Mn(m,l,d)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=e(c,i);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let l=0,d=h.length;l<d;l++){let m=h[l],x=e(m,i);c.push(x)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let d=0,m=h.length;d<m;d++){let x=h[d];l.push(x.toJSON(e.data))}l.length>0&&(s[c]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let h in s){let l=s[h];this.setAttribute(h,l.clone(t))}let r=e.morphAttributes;for(let h in r){let l=[],d=r[h];for(let m=0,x=d.length;m<x;m++)l.push(d[m].clone(t));this.morphAttributes[h]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,l=a.length;h<l;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sh=new Y,Xp=new Y,jp=new ot,bi=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=sh.subVectors(i,t).cross(Xp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(sh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||jp.getNormalMatrix(e),s=this.coplanarPoint(sh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qp=0,ss=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=ja(),this.name="",this.type="Material",this.blending=Vr,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kn,this.blendDst=wi,this.blendEquation=Sn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zo,this.stencilZFail=zo,this.stencilZPass=zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new bi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new rt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Qi=new Y,rh=new Y,wo=new Y,Mo=new Y,Ta=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){rh.copy(e).add(t).multiplyScalar(.5),wo.copy(t).sub(e).normalize(),Mo.copy(this.origin).sub(rh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(wo),o=Mo.dot(this.direction),c=-Mo.dot(wo),h=Mo.lengthSq(),l=Math.abs(1-a*a),d,m,x,b;if(l>0)if(d=a*c-o,m=a*o-c,b=r*l,d>=0)if(m>=-b)if(m<=b){let S=1/l;d*=S,m*=S,x=d*(d+a*m+2*o)+m*(a*d+m+2*c)+h}else m=r,d=Math.max(0,-(a*m+o)),x=-d*d+m*(m+2*c)+h;else m=-r,d=Math.max(0,-(a*m+o)),x=-d*d+m*(m+2*c)+h;else m<=-b?(d=Math.max(0,-(-a*r+o)),m=d>0?-r:Math.min(Math.max(-r,-c),r),x=-d*d+m*(m+2*c)+h):m<=b?(d=0,m=Math.min(Math.max(-r,-c),r),x=m*(m+2*c)+h):(d=Math.max(0,-(a*r+o)),m=d>0?r:Math.min(Math.max(-r,-c),r),x=-d*d+m*(m+2*c)+h);else m=a>0?-r:r,d=Math.max(0,-(a*m+o)),x=-d*d+m*(m+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(rh).addScaledVector(wo,m),x}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);let i=Qi.dot(this.direction),s=Qi.dot(Qi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,h=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,m=this.origin;return h>=0?(i=(e.min.x-m.x)*h,s=(e.max.x-m.x)*h):(i=(e.max.x-m.x)*h,s=(e.min.x-m.x)*h),l>=0?(r=(e.min.y-m.y)*l,a=(e.max.y-m.y)*l):(r=(e.max.y-m.y)*l,a=(e.min.y-m.y)*l),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-m.z)*d,c=(e.max.z-m.z)*d):(o=(e.max.z-m.z)*d,c=(e.min.z-m.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,h=o.y,l=o.z,d=e.x-a.x,m=e.y-a.y,x=e.z-a.z,b=t.x-a.x,S=t.y-a.y,p=t.z-a.z,y=i.x-a.x,v=i.y-a.y,M=i.z-a.z,g=Math.abs(c),w=Math.abs(h),f=Math.abs(l),u,_,A,E,T,R,L,C,D,F,O,z;if(g>=w&&g>=f?(A=c,R=d,D=b,z=y,c>=0?(u=h,_=l,E=m,T=x,L=S,C=p,F=v,O=M):(u=l,_=h,E=x,T=m,L=p,C=S,F=M,O=v)):w>=f?(A=h,R=m,D=S,z=v,h>=0?(u=l,_=c,E=x,T=d,L=p,C=b,F=M,O=y):(u=c,_=l,E=d,T=x,L=b,C=p,F=y,O=M)):(A=l,R=x,D=p,z=M,l>=0?(u=c,_=h,E=d,T=m,L=b,C=S,F=y,O=v):(u=h,_=c,E=m,T=d,L=S,C=b,F=v,O=y)),A===0)return null;let N=u/A,B=_/A,V=1/A,K=E-N*R,Z=T-B*R,G=L-N*D,ee=C-B*D,re=F-N*z,ge=O-B*z,ie=re*ee-ge*G,pe=K*ge-Z*re,Se=G*Z-ee*K;if(s){if(ie<0||pe<0||Se<0)return null}else if((ie<0||pe<0||Se<0)&&(ie>0||pe>0||Se>0))return null;let I=ie+pe+Se;if(I===0)return null;let W=V*(ie*R+pe*D+Se*z);return(I>0?W<0:W>0)?null:this.at(W/I,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bd=new yt,qs=new Ta,So=new is,vd=new Y,Ao=new Y,Eo=new Y,To=new Y,ah=new Y,Ro=new Y,wd=new Y,Co=new Y,ft=class extends Ft{constructor(e=new Rt,t=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ro.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let l=o[c],d=r[c];l!==0&&(ah.fromBufferAttribute(d,e),a?Ro.addScaledVector(ah,l):Ro.addScaledVector(ah.sub(t),l))}t.add(Ro)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(r),qs.copy(e.ray).recast(e.near),!(So.containsPoint(qs.origin)===!1&&(qs.intersectSphere(So,vd)===null||qs.origin.distanceToSquared(vd)>(e.far-e.near)**2))&&(bd.copy(r).invert(),qs.copy(e.ray).applyMatrix4(bd),!(i.boundingBox!==null&&qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,d=r.attributes.normal,m=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let b=0,S=m.length;b<S;b++){let p=m[b],y=a[p.materialIndex],v=Math.max(p.start,x.start),M=Math.min(o.count,Math.min(p.start+p.count,x.start+x.count));for(let g=v,w=M;g<w;g+=3){let f=o.getX(g),u=o.getX(g+1),_=o.getX(g+2);s=Io(this,y,e,i,h,l,d,f,u,_),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let b=Math.max(0,x.start),S=Math.min(o.count,x.start+x.count);for(let p=b,y=S;p<y;p+=3){let v=o.getX(p),M=o.getX(p+1),g=o.getX(p+2);s=Io(this,a,e,i,h,l,d,v,M,g),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let b=0,S=m.length;b<S;b++){let p=m[b],y=a[p.materialIndex],v=Math.max(p.start,x.start),M=Math.min(c.count,Math.min(p.start+p.count,x.start+x.count));for(let g=v,w=M;g<w;g+=3){let f=g,u=g+1,_=g+2;s=Io(this,y,e,i,h,l,d,f,u,_),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let b=Math.max(0,x.start),S=Math.min(c.count,x.start+x.count);for(let p=b,y=S;p<y;p+=3){let v=p,M=p+1,g=p+2;s=Io(this,a,e,i,h,l,d,v,M,g),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Yp(n,e,t,i,s,r,a,o){let c;if(e.side===zn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Ls,o),c===null)return null;Co.copy(o),Co.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Co);return h<t.near||h>t.far?null:{distance:h,point:Co.clone(),object:n}}function Io(n,e,t,i,s,r,a,o,c,h){n.getVertexPosition(o,Ao),n.getVertexPosition(c,Eo),n.getVertexPosition(h,To);let l=Yp(n,e,t,i,Ao,Eo,To,wd);if(l){let d=new Y;Ss.getBarycoord(wd,Ao,Eo,To,d),s&&(l.uv=Ss.getInterpolatedAttribute(s,o,c,h,d,new rt)),r&&(l.uv1=Ss.getInterpolatedAttribute(r,o,c,h,d,new rt)),a&&(l.normal=Ss.getInterpolatedAttribute(a,o,c,h,d,new Y),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let m={a:o,b:c,c:h,normal:new Y,materialIndex:0};Ss.getNormal(Ao,Eo,To,m.normal),l.face=m,l.barycoord=d}return l}var Ni=class extends Fn{constructor(e=null,t=1,i=1,s,r,a,o,c,h=Pt,l=Pt,d,m){super(null,a,o,c,h,l,s,r,d,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ra=class extends Mn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cr=new yt,Md=new yt,Lo=[],Sd=new ri,Zp=new yt,ya=new ft,_a=new is,kn=class extends ft{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ra(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Zp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cr),Sd.copy(e.boundingBox).applyMatrix4(Cr),this.boundingBox.union(Sd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cr),_a.copy(e.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(_a)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(i),e.ray.intersectsSphere(_a)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cr),Md.multiplyMatrices(i,Cr),ya.matrixWorld=Md,ya.raycast(e,Lo);for(let a=0,o=Lo.length;a<o;a++){let c=Lo[a];c.instanceId=r,c.object=this,t.push(c)}Lo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ni(new Float32Array(s*this.count),s,this.count,rr,fi));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ys=new is,Kp=new rt(.5,.5),Po=new Y,Es=class{constructor(e=new bi,t=new bi,i=new bi,s=new bi,r=new bi,a=new bi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=si,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],h=r[3],l=r[4],d=r[5],m=r[6],x=r[7],b=r[8],S=r[9],p=r[10],y=r[11],v=r[12],M=r[13],g=r[14],w=r[15];if(s[0].setComponents(h-a,x-l,y-b,w-v).normalize(),s[1].setComponents(h+a,x+l,y+b,w+v).normalize(),s[2].setComponents(h+o,x+d,y+S,w+M).normalize(),s[3].setComponents(h-o,x-d,y-S,w-M).normalize(),i)s[4].setComponents(c,m,p,g).normalize(),s[5].setComponents(h-c,x-m,y-p,w-g).normalize();else if(s[4].setComponents(h-c,x-m,y-p,w-g).normalize(),t===si)s[5].setComponents(h+c,x+m,y+p,w+g).normalize();else if(t===Fr)s[5].setComponents(c,m,p,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){Ys.center.set(0,0,0);let t=Kp.distanceTo(e.center);return Ys.radius=.7071067811865476+t,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Po.x=s.normal.x>0?e.max.x:e.min.x,Po.y=s.normal.y>0?e.max.y:e.min.y,Po.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ad=new yt,Jo=class n{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ad.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Es),i[s].setFromProjectionMatrix(Ad,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Es),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ec=class extends ss{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ed=new yt,dh=new Ta,Do=new is,No=new Y,Zs=class extends Ft{constructor(e=new Rt,t=new ec){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Do.copy(i.boundingSphere),Do.applyMatrix4(s),Do.radius+=r,e.ray.intersectsSphere(Do)===!1)return;Ed.copy(s).invert(),dh.copy(e.ray).applyMatrix4(Ed);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=i.index,d=i.attributes.position;if(h!==null){let m=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let b=m,S=x;b<S;b++){let p=h.getX(b);No.fromBufferAttribute(d,p),Td(No,p,c,s,e,t,this)}}else{let m=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let b=m,S=x;b<S;b++)No.fromBufferAttribute(d,b),Td(No,b,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Td(n,e,t,i,s,r,a){let o=dh.distanceSqToPoint(n);if(o<t){let c=new Y;dh.closestPointToPoint(n,c),c.applyMatrix4(i);let h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ca=class extends Fn{constructor(e=[],t=ir,i,s,r,a,o,c,h,l){super(e,t,i,s,r,a,o,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ai=class extends Fn{constructor(e,t,i,s,r,a,o,c,h){super(e,t,i,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends Fn{constructor(e,t,i=$n,s,r,a,o=Pt,c=Pt,h,l=es,d=1){if(l!==es&&l!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:d};super(m,s,r,a,o,c,l,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new kr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ia=class extends vi{constructor(e,t=$n,i=ir,s,r,a=Pt,o=Pt,c,h=es){let l={width:e,height:e,depth:1},d=[l,l,l,l,l,l];super(e,e,t,i,s,r,a,o,c,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},La=class extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},oi=class n extends Rt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],l=[],d=[],m=0,x=0;b("z","y","x",-1,-1,i,t,e,a,r,0),b("z","y","x",1,-1,i,t,-e,a,r,1),b("x","z","y",1,1,e,i,t,s,a,2),b("x","z","y",1,-1,e,i,-t,s,a,3),b("x","y","z",1,-1,e,t,i,s,r,4),b("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(d,2));function b(S,p,y,v,M,g,w,f,u,_,A){let E=g/u,T=w/_,R=g/2,L=w/2,C=f/2,D=u+1,F=_+1,O=0,z=0,N=new Y;for(let B=0;B<F;B++){let V=B*T-L;for(let K=0;K<D;K++){let Z=K*E-R;N[S]=Z*v,N[p]=V*M,N[y]=C,h.push(N.x,N.y,N.z),N[S]=0,N[p]=0,N[y]=f>0?1:-1,l.push(N.x,N.y,N.z),d.push(K/u),d.push(1-B/_),O+=1}}for(let B=0;B<_;B++)for(let V=0;V<u;V++){let K=m+V+D*B,Z=m+V+D*(B+1),G=m+(V+1)+D*(B+1),ee=m+(V+1)+D*B;c.push(K,Z,ee),c.push(Z,G,ee),z+=6}o.addGroup(x,z,A),x+=z,m+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var rs=class n extends Rt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let l=[],d=[],m=[],x=[],b=0,S=[],p=i/2,y=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(l),this.setAttribute("position",new Je(d,3)),this.setAttribute("normal",new Je(m,3)),this.setAttribute("uv",new Je(x,2));function v(){let g=new Y,w=new Y,f=0,u=(t-e)/i;for(let _=0;_<=r;_++){let A=[],E=_/r,T=E*(t-e)+e;for(let R=0;R<=s;R++){let L=R/s,C=L*c+o,D=Math.sin(C),F=Math.cos(C);w.x=T*D,w.y=-E*i+p,w.z=T*F,d.push(w.x,w.y,w.z),g.set(D,u,F).normalize(),m.push(g.x,g.y,g.z),x.push(L,1-E),A.push(b++)}S.push(A)}for(let _=0;_<s;_++)for(let A=0;A<r;A++){let E=S[A][_],T=S[A+1][_],R=S[A+1][_+1],L=S[A][_+1];(e>0||A!==0)&&(l.push(E,T,L),f+=3),(t>0||A!==r-1)&&(l.push(T,R,L),f+=3)}h.addGroup(y,f,0),y+=f}function M(g){let w=b,f=new rt,u=new Y,_=0,A=g===!0?e:t,E=g===!0?1:-1;for(let R=1;R<=s;R++)d.push(0,p*E,0),m.push(0,E,0),x.push(.5,.5),b++;let T=b;for(let R=0;R<=s;R++){let C=R/s*c+o,D=Math.cos(C),F=Math.sin(C);u.x=A*F,u.y=p*E,u.z=A*D,d.push(u.x,u.y,u.z),m.push(0,E,0),f.x=D*.5+.5,f.y=F*.5*E+.5,x.push(f.x,f.y),b++}for(let R=0;R<s;R++){let L=w+R,C=T+R;g===!0?l.push(C,C+1,L):l.push(C+1,C,L),_+=3}h.addGroup(y,_,g===!0?1:2),y+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ks=class n extends rs{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pa=class n extends Rt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),h(i),l(),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(r.slice(),3)),this.setAttribute("uv",new Je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new Y,g=new Y,w=new Y;for(let f=0;f<t.length;f+=3)x(t[f+0],M),x(t[f+1],g),x(t[f+2],w),c(M,g,w,v)}function c(v,M,g,w){let f=w+1,u=[];for(let _=0;_<=f;_++){u[_]=[];let A=v.clone().lerp(g,_/f),E=M.clone().lerp(g,_/f),T=f-_;for(let R=0;R<=T;R++)R===0&&_===f?u[_][R]=A:u[_][R]=A.clone().lerp(E,R/T)}for(let _=0;_<f;_++)for(let A=0;A<2*(f-_)-1;A++){let E=Math.floor(A/2);A%2===0?(m(u[_][E+1]),m(u[_+1][E]),m(u[_][E])):(m(u[_][E+1]),m(u[_+1][E+1]),m(u[_+1][E]))}}function h(v){let M=new Y;for(let g=0;g<r.length;g+=3)M.x=r[g+0],M.y=r[g+1],M.z=r[g+2],M.normalize().multiplyScalar(v),r[g+0]=M.x,r[g+1]=M.y,r[g+2]=M.z}function l(){let v=new Y;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let g=p(v)/2/Math.PI+.5,w=y(v)/Math.PI+.5;a.push(g,1-w)}b(),d()}function d(){for(let v=0;v<a.length;v+=6){let M=a[v+0],g=a[v+2],w=a[v+4],f=Math.max(M,g,w),u=Math.min(M,g,w);f>.9&&u<.1&&(M<.2&&(a[v+0]+=1),g<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function m(v){r.push(v.x,v.y,v.z)}function x(v,M){let g=v*3;M.x=e[g+0],M.y=e[g+1],M.z=e[g+2]}function b(){let v=new Y,M=new Y,g=new Y,w=new Y,f=new rt,u=new rt,_=new rt;for(let A=0,E=0;A<r.length;A+=9,E+=6){v.set(r[A+0],r[A+1],r[A+2]),M.set(r[A+3],r[A+4],r[A+5]),g.set(r[A+6],r[A+7],r[A+8]),f.set(a[E+0],a[E+1]),u.set(a[E+2],a[E+3]),_.set(a[E+4],a[E+5]),w.copy(v).add(M).add(g).divideScalar(3);let T=p(w);S(f,E+0,v,T),S(u,E+2,M,T),S(_,E+4,g,T)}}function S(v,M,g,w){w<0&&v.x===1&&(a[M]=v.x-1),g.x===0&&g.z===0&&(a[M]=w/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function y(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var $s=class n extends Pa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Da=class n extends Pa{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ci=class n extends Rt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),h=o+1,l=c+1,d=e/o,m=t/c,x=[],b=[],S=[],p=[];for(let y=0;y<l;y++){let v=y*m-a;for(let M=0;M<h;M++){let g=M*d-r;b.push(g,-v,0),S.push(0,0,1),p.push(M/o),p.push(1-y/c)}}for(let y=0;y<c;y++)for(let v=0;v<o;v++){let M=v+h*y,g=v+h*(y+1),w=v+1+h*(y+1),f=v+1+h*y;x.push(M,g,f),x.push(g,w,f)}this.setIndex(x),this.setAttribute("position",new Je(b,3)),this.setAttribute("normal",new Je(S,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Na=class n extends Rt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),h=0,l=[],d=new Y,m=new Y,x=[],b=[],S=[],p=[];for(let y=0;y<=i;y++){let v=[],M=y/i,g=a+M*o,w=e*Math.cos(g),f=Math.sqrt(e*e-w*w),u=0;y===0&&a===0?u=.5/t:y===i&&c===Math.PI&&(u=-.5/t);for(let _=0;_<=t;_++){let A=_/t,E=s+A*r;d.x=-f*Math.cos(E),d.y=w,d.z=f*Math.sin(E),b.push(d.x,d.y,d.z),m.copy(d).normalize(),S.push(m.x,m.y,m.z),p.push(A+u,1-M),v.push(h++)}l.push(v)}for(let y=0;y<i;y++)for(let v=0;v<t;v++){let M=l[y][v+1],g=l[y][v],w=l[y+1][v],f=l[y+1][v+1];(y!==0||a>0)&&x.push(M,g,f),(y!==i-1||c<Math.PI)&&x.push(g,w,f)}this.setIndex(x),this.setAttribute("position",new Je(b,3)),this.setAttribute("normal",new Je(S,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ts=class n extends Rt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],h=[],l=[],d=[],m=new Y,x=new Y,b=new Y;for(let S=0;S<=i;S++){let p=a+S/i*o;for(let y=0;y<=s;y++){let v=y/s*r;x.x=(e+t*Math.cos(p))*Math.cos(v),x.y=(e+t*Math.cos(p))*Math.sin(v),x.z=t*Math.sin(p),h.push(x.x,x.y,x.z),m.x=e*Math.cos(v),m.y=e*Math.sin(v),b.subVectors(x,m).normalize(),l.push(b.x,b.y,b.z),d.push(y/s),d.push(S/i)}}for(let S=1;S<=i;S++)for(let p=1;p<=s;p++){let y=(s+1)*S+p-1,v=(s+1)*(S-1)+p-1,M=(s+1)*(S-1)+p,g=(s+1)*S+p;c.push(y,v,g),c.push(v,M,g)}this.setIndex(c),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ar(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Rd(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Rd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Ln(n){let e={};for(let t=0;t<n.length;t++){let i=ar(n[t]);for(let s in i)e[s]=i[s]}return e}function Rd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function $p(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var xu={clone:ar,merge:Ln},Qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qp,this.fragmentShader=Jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=$p(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ke().setHex(s.value);break;case"v2":this.uniforms[i].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[i].value=new wt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[i].value=new yt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tc=class extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ot=class extends ss{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=gc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nc=class extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ic=class extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ir(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Uo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Rs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sc=class extends Rs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case hh:r=e,o=2*t-i;break;case fh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case hh:a=e,c=2*i-t;break;case fh:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let h=(i-t)*.5,l=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(c-i),this._offsetPrev=r*l,this._offsetNext=a*l}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,l=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,x=this._weightNext,b=(i-t)/(s-t),S=b*b,p=S*b,y=-m*p+2*m*S-m*b,v=(1+m)*p+(-1.5-2*m)*S+(-.5+m)*b+1,M=(-1-x)*p+(1.5+x)*S+.5*b,g=x*p-x*S;for(let w=0;w!==o;++w)r[w]=y*a[l+w]+v*a[h+w]+M*a[c+w]+g*a[d+w];return r}},rc=class extends Rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,l=(i-t)/(s-t),d=1-l;for(let m=0;m!==o;++m)r[m]=a[h+m]*d+a[c+m]*l;return r}},ac=class extends Rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oc=class extends Rs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,l=this.inTangents,d=this.outTangents;if(!l||!d){let b=(i-t)/(s-t),S=1-b;for(let p=0;p!==o;++p)r[p]=a[h+p]*S+a[c+p]*b;return r}let m=o*2,x=e-1;for(let b=0;b!==o;++b){let S=a[h+b],p=a[c+b],y=x*m+b*2,v=d[y],M=d[y+1],g=e*m+b*2,w=l[g],f=l[g+1],u=t1(i,t,v,w,s);r[b]=yu(u,S,M,f,p)}return r}};function yu(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function e1(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function t1(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=yu(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=e1(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Zn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ir(t,this.TimeBufferType),this.values=Ir(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ir(e.times,Array),values:Ir(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Uo(e.settings)&&(i.settings={inTangents:Ir(e.settings.inTangents,Array),outTangents:Ir(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new oc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case va:t=this.InterpolantFactoryMethodDiscrete;break;case Yo:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break;case ch:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return nt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return Yo;case this.InterpolantFactoryMethodSmooth:return ko;case this.InterpolantFactoryMethodBezier:return ch}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Uo(this.settings)&&(Cd(this.settings.inTangents,e),Cd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Uo(this.settings)&&(Id(this.settings.inTangents,e),Id(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){st("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){st("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Rp(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){st("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ko,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=e[o],l=e[o+1];if(h!==l&&(o!==1||h!==e[0]))if(s)c=!0;else{let d=o*i,m=d-i,x=d+i;for(let b=0;b!==i;++b){let S=t[d+b];if(S!==t[m+b]||S!==t[x+b]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,m=a*i;for(let x=0;x!==i;++x)t[m+x]=t[d+x]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,h=0;h!==i;++h)t[c+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Uo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Id(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Yo;var Cs=class extends Zn{constructor(e,t,i){super(e,t,i)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=va;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};cc.prototype.ValueTypeName="color";var lc=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};lc.prototype.ValueTypeName="number";var hc=class extends Rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),h=e*o;for(let l=h+o;h!==l;h+=4)Dt.slerpFlat(r,0,a,h-o,a,h,c);return r}},Ua=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new hc(this.times,this.values,this.getValueSize(),e)}};Ua.prototype.ValueTypeName="quaternion";Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends Zn{constructor(e,t,i){super(e,t,i)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=va;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};fc.prototype.ValueTypeName="vector";var dc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,d){return h.push(l,d),this},this.removeHandler=function(l){let d=h.indexOf(l);return d!==-1&&h.splice(d,2),this},this.getHandler=function(l){for(let d=0,m=h.length;d<m;d+=2){let x=h[d],b=h[d+1];if(x.global&&(x.lastIndex=0),x.test(l))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_u=new dc,uc=class{constructor(e){this.manager=e!==void 0?e:_u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};uc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=class extends Ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qs=class extends Br{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},oh=new yt,Ld=new Y,Pd=new Y,Fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ld.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ld),Pd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){oh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(oh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===Fr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),t.multiply(oh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fo=new Y,Oo=new Dt,Pi=new Y,as=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fo,Oo,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Fo,Oo,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ms=new Y,Dd=new rt,Nd=new rt,Hn=class extends as{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(Bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z)}getViewSize(e,t){return this.getViewBounds(e,Dd,Nd),t.subVectors(Nd,Dd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Bl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/h,s*=a.width/c,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var uh=class extends Fa{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0}},Js=class extends Br{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new uh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},er=class extends as{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ph=class extends Fa{constructor(){super(new er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tr=class extends Br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new ph}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Lr=-90,Pr=1,Gr=class extends Ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hn(Lr,Pr,e,t);s.layers=this.layers,this.add(s);let r=new Hn(Lr,Pr,e,t);r.layers=this.layers,this.add(r);let a=new Hn(Lr,Pr,e,t);a.layers=this.layers,this.add(a);let o=new Hn(Lr,Pr,e,t);o.layers=this.layers,this.add(o);let c=new Hn(Lr,Pr,e,t);c.layers=this.layers,this.add(c);let h=new Hn(Lr,Pr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let h of t)this.remove(h);if(e===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Fr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,l]=this.children,d=e.getRenderTarget(),m=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(d,m,x),e.xr.enabled=b,i.texture.needsPMREMUpdate=!0}},pc=class extends Hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Hh="\\[\\]\\.:\\/",n1=new RegExp("["+Hh+"]","g"),Vh="[^"+Hh+"]",i1="[^"+Hh.replace("\\.","")+"]",s1=/((?:WC+[\/:])*)/.source.replace("WC",Vh),r1=/(WCOD+)?/.source.replace("WCOD",i1),a1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vh),o1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vh),c1=new RegExp("^"+s1+r1+a1+o1+"$"),l1=["material","materials","bones","map"],mh=class{constructor(e,t,i){let s=i||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(n1,"")}static parseTrackName(e){let t=c1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);l1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===h){h=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;st("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=mh;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f3=new Float32Array(1);var kt=class n{constructor(e){this.value=e}clone(){return new n(this.value.clone===void 0?this.value:this.value.clone())}};var Zh=class Zh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Zh.prototype.isMatrix2=!0;var gh=Zh;function Wh(n,e,t,i){let s=h1(i);switch(t){case Dh:return n*e;case rr:return n*e/s.components*s.byteLength;case Mc:return n*e/s.components*s.byteLength;case Ps:return n*e*2/s.components*s.byteLength;case Sc:return n*e*2/s.components*s.byteLength;case Nh:return n*e*3/s.components*s.byteLength;case Qn:return n*e*4/s.components*s.byteLength;case Ac:return n*e*4/s.components*s.byteLength;case Ba:case Ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ha:case Va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tc:case Cc:return Math.max(n,16)*Math.max(e,8)/4;case Ec:case Rc:return Math.max(n,8)*Math.max(e,8)/2;case Ic:case Lc:case Dc:case Nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pc:case Wa:case Uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case kc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case zc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case jc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case qc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Zc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Kc:case $c:case Qc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Jc:case el:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Xa:case tl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function h1(n){switch(n){case ln:case Ch:return{byteLength:1,components:1};case Xr:case Ih:case Si:return{byteLength:2,components:1};case vc:case wc:return{byteLength:2,components:4};case $n:case bc:case fi:return{byteLength:4,components:1};case Lh:case Ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Gu(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function u1(n){let e=new WeakMap;function t(o,c){let h=o.array,l=o.usage,d=h.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,h,l),o.onUploadCallback();let x;if(h instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=n.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?x=n.HALF_FLOAT:x=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=n.SHORT;else if(h instanceof Uint32Array)x=n.UNSIGNED_INT;else if(h instanceof Int32Array)x=n.INT;else if(h instanceof Int8Array)x=n.BYTE;else if(h instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,h){let l=c.array,d=c.updateRanges;if(n.bindBuffer(h,o),d.length===0)n.bufferSubData(h,0,l);else{d.sort((x,b)=>x.start-b.start);let m=0;for(let x=1;x<d.length;x++){let b=d[m],S=d[x];S.start<=b.start+b.count+1?b.count=Math.max(b.count,S.start+S.count-b.start):(++m,d[m]=S)}d.length=m+1;for(let x=0,b=d.length;x<b;x++){let S=d[x];n.bufferSubData(h,S.start*l.BYTES_PER_ELEMENT,l,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,c),h.version=o.version}}return{get:s,remove:r,update:a}}var p1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m1=`#ifdef USE_ALPHAHASH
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
#endif`,g1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b1=`#ifdef USE_AOMAP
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
#endif`,v1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w1=`#ifdef USE_BATCHING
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
#endif`,M1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T1=`#ifdef USE_IRIDESCENCE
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
#endif`,R1=`#ifdef USE_BUMPMAP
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
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,F1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,O1=`#define PI 3.141592653589793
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
} // validated`,k1=`vec3 transformedNormal = objectNormal;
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
#endif`,z1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V1="gl_FragColor = linearToOutputTexel( gl_FragColor );",W1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X1=`#ifdef USE_ENVMAP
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
#endif`,j1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,q1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z1=`#ifdef USE_ENVMAP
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
#endif`,K1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,em=`#ifdef USE_GRADIENTMAP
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
}`,tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hm=`PhysicalMaterial material;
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
#endif`,fm=`uniform sampler2D dfgLUT;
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
}`,dm=`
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
#endif`,um=`#if defined( RE_IndirectDiffuse )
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mm=`#if defined( USE_POINTS_UV )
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
#endif`,Sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`#ifdef USE_MORPHTARGETS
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
#endif`,Im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fm=`#ifdef USE_NORMALMAP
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
#endif`,Om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qm=`float getShadowMask() {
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
}`,Jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e2=`#ifdef USE_SKINNING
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
#endif`,t2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n2=`#ifdef USE_SKINNING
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
#endif`,i2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o2=`#ifdef USE_TRANSMISSION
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
#endif`,c2=`#ifdef USE_TRANSMISSION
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
#endif`,l2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,u2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p2=`uniform sampler2D t2D;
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
}`,m2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g2=`uniform float backgroundBlurriness;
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
}`,x2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_2=`#include <common>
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
}`,b2=`#if DEPTH_PACKING == 3200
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
}`,v2=`#define DISTANCE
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
}`,w2=`#define DISTANCE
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
}`,M2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A2=`uniform float scale;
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
}`,E2=`uniform vec3 diffuse;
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
}`,T2=`#include <common>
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
}`,R2=`uniform vec3 diffuse;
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
}`,C2=`#define LAMBERT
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
}`,I2=`#define LAMBERT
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
}`,L2=`#define MATCAP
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
}`,P2=`#define MATCAP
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
}`,D2=`#define NORMAL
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
}`,N2=`#define NORMAL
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
}`,U2=`#define PHONG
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
}`,F2=`#define PHONG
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
}`,O2=`#define STANDARD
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
}`,k2=`#define STANDARD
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
}`,z2=`#define TOON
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
}`,B2=`#define TOON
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
}`,G2=`uniform float size;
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
}`,H2=`uniform vec3 diffuse;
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
}`,V2=`#include <common>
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
}`,W2=`uniform vec3 color;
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
}`,X2=`uniform float rotation;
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
}`,j2=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:p1,alphahash_pars_fragment:m1,alphamap_fragment:g1,alphamap_pars_fragment:x1,alphatest_fragment:y1,alphatest_pars_fragment:_1,aomap_fragment:b1,aomap_pars_fragment:v1,batching_pars_vertex:w1,batching_vertex:M1,begin_vertex:S1,beginnormal_vertex:A1,bsdfs:E1,iridescence_fragment:T1,bumpmap_pars_fragment:R1,clipping_planes_fragment:C1,clipping_planes_pars_fragment:I1,clipping_planes_pars_vertex:L1,clipping_planes_vertex:P1,color_fragment:D1,color_pars_fragment:N1,color_pars_vertex:U1,color_vertex:F1,common:O1,defaultnormal_vertex:k1,displacementmap_pars_vertex:z1,displacementmap_vertex:B1,emissivemap_fragment:G1,emissivemap_pars_fragment:H1,colorspace_fragment:V1,colorspace_pars_fragment:W1,envmap_fragment:X1,envmap_common_pars_fragment:j1,envmap_pars_fragment:q1,envmap_pars_vertex:Y1,envmap_physical_pars_fragment:rm,envmap_vertex:Z1,fog_vertex:K1,fog_pars_vertex:$1,fog_fragment:Q1,fog_pars_fragment:J1,gradientmap_pars_fragment:em,lightmap_pars_fragment:tm,lights_lambert_fragment:nm,lights_lambert_pars_fragment:im,lights_pars_begin:sm,lights_toon_fragment:am,lights_toon_pars_fragment:om,lights_phong_fragment:cm,lights_phong_pars_fragment:lm,lights_physical_fragment:hm,lights_physical_pars_fragment:fm,lights_fragment_begin:dm,lights_fragment_maps:um,lights_fragment_end:pm,lightprobes_pars_fragment:mm,logdepthbuf_fragment:gm,logdepthbuf_pars_fragment:xm,logdepthbuf_pars_vertex:ym,logdepthbuf_vertex:_m,map_fragment:bm,map_pars_fragment:vm,map_particle_fragment:wm,map_particle_pars_fragment:Mm,metalnessmap_fragment:Sm,metalnessmap_pars_fragment:Am,morphinstance_vertex:Em,morphcolor_vertex:Tm,morphnormal_vertex:Rm,morphtarget_pars_vertex:Cm,morphtarget_vertex:Im,normal_fragment_begin:Lm,normal_fragment_maps:Pm,normal_pars_fragment:Dm,normal_pars_vertex:Nm,normal_vertex:Um,normalmap_pars_fragment:Fm,clearcoat_normal_fragment_begin:Om,clearcoat_normal_fragment_maps:km,clearcoat_pars_fragment:zm,iridescence_pars_fragment:Bm,opaque_fragment:Gm,packing:Hm,premultiplied_alpha_fragment:Vm,project_vertex:Wm,dithering_fragment:Xm,dithering_pars_fragment:jm,roughnessmap_fragment:qm,roughnessmap_pars_fragment:Ym,shadowmap_pars_fragment:Zm,shadowmap_pars_vertex:Km,shadowmap_vertex:$m,shadowmask_pars_fragment:Qm,skinbase_vertex:Jm,skinning_pars_vertex:e2,skinning_vertex:t2,skinnormal_vertex:n2,specularmap_fragment:i2,specularmap_pars_fragment:s2,tonemapping_fragment:r2,tonemapping_pars_fragment:a2,transmission_fragment:o2,transmission_pars_fragment:c2,uv_pars_fragment:l2,uv_pars_vertex:h2,uv_vertex:f2,worldpos_vertex:d2,background_vert:u2,background_frag:p2,backgroundCube_vert:m2,backgroundCube_frag:g2,cube_vert:x2,cube_frag:y2,depth_vert:_2,depth_frag:b2,distance_vert:v2,distance_frag:w2,equirect_vert:M2,equirect_frag:S2,linedashed_vert:A2,linedashed_frag:E2,meshbasic_vert:T2,meshbasic_frag:R2,meshlambert_vert:C2,meshlambert_frag:I2,meshmatcap_vert:L2,meshmatcap_frag:P2,meshnormal_vert:D2,meshnormal_frag:N2,meshphong_vert:U2,meshphong_frag:F2,meshphysical_vert:O2,meshphysical_frag:k2,meshtoon_vert:z2,meshtoon_frag:B2,points_vert:G2,points_frag:H2,shadow_vert:V2,shadow_frag:W2,sprite_vert:X2,sprite_frag:j2},Oe={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},ki={basic:{uniforms:Ln([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Ln([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Ln([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Ln([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Ln([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new ke(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Ln([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Ln([Oe.points,Oe.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Ln([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Ln([Oe.common,Oe.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Ln([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Ln([Oe.sprite,Oe.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:Ln([Oe.common,Oe.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:Ln([Oe.lights,Oe.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};ki.physical={uniforms:Ln([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var il={r:0,b:0,g:0},q2=new yt,Hu=new ot;Hu.set(-1,0,0,0,1,0,0,0,1);function Y2(n,e,t,i,s,r){let a=new ke(0),o=s===!0?0:1,c,h,l=null,d=0,m=null;function x(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let g=v.backgroundBlurriness>0;M=e.get(M,g)}return M}function b(v){let M=!1,g=x(v);g===null?p(a,o):g&&g.isColor&&(p(g,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(v,M){let g=x(M);g&&g.isCubeTexture?(h===void 0&&(h=new ft(new oi(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:ar(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,f,u){this.matrixWorld.copyPosition(u.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=g,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(q2.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Hu),h.material.toneMapped=gt.getTransfer(g.colorSpace)!==Lt,(l!==g||d!==g.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,l=g,d=g.version,m=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new ft(new ci(2,2),new en({name:"BackgroundMaterial",uniforms:ar(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=gt.getTransfer(g.colorSpace)!==Lt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(l!==g||d!==g.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,l=g,d=g.version,m=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,M){v.getRGB(il,Gh(n)),t.buffers.color.setClear(il.r,il.g,il.b,M,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:b,addToRenderList:S,dispose:y}}function Z2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,a=!1;function o(T,R,L,C,D){let F=!1,O=d(T,C,L,R);r!==O&&(r=O,h(r.object)),F=x(T,C,L,D),F&&b(T,C,L,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,g(T,R,L,C),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return n.createVertexArray()}function h(T){return n.bindVertexArray(T)}function l(T){return n.deleteVertexArray(T)}function d(T,R,L,C){let D=C.wireframe===!0,F=i[R.id];F===void 0&&(F={},i[R.id]=F);let O=T.isInstancedMesh===!0?T.id:0,z=F[O];z===void 0&&(z={},F[O]=z);let N=z[L.id];N===void 0&&(N={},z[L.id]=N);let B=N[D];return B===void 0&&(B=m(c()),N[D]=B),B}function m(T){let R=[],L=[],C=[];for(let D=0;D<t;D++)R[D]=0,L[D]=0,C[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:C,object:T,attributes:{},index:null}}function x(T,R,L,C){let D=r.attributes,F=R.attributes,O=0,z=L.getAttributes();for(let N in z)if(z[N].location>=0){let V=D[N],K=F[N];if(K===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(K=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(K=T.instanceColor)),V===void 0||V.attribute!==K||K&&V.data!==K.data)return!0;O++}return r.attributesNum!==O||r.index!==C}function b(T,R,L,C){let D={},F=R.attributes,O=0,z=L.getAttributes();for(let N in z)if(z[N].location>=0){let V=F[N];V===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(V=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(V=T.instanceColor));let K={};K.attribute=V,V&&V.data&&(K.data=V.data),D[N]=K,O++}r.attributes=D,r.attributesNum=O,r.index=C}function S(){let T=r.newAttributes;for(let R=0,L=T.length;R<L;R++)T[R]=0}function p(T){y(T,0)}function y(T,R){let L=r.newAttributes,C=r.enabledAttributes,D=r.attributeDivisors;L[T]=1,C[T]===0&&(n.enableVertexAttribArray(T),C[T]=1),D[T]!==R&&(n.vertexAttribDivisor(T,R),D[T]=R)}function v(){let T=r.newAttributes,R=r.enabledAttributes;for(let L=0,C=R.length;L<C;L++)R[L]!==T[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function M(T,R,L,C,D,F,O){O===!0?n.vertexAttribIPointer(T,R,L,D,F):n.vertexAttribPointer(T,R,L,C,D,F)}function g(T,R,L,C){S();let D=C.attributes,F=L.getAttributes(),O=R.defaultAttributeValues;for(let z in F){let N=F[z];if(N.location>=0){let B=D[z];if(B===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(B=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(B=T.instanceColor)),B!==void 0){let V=B.normalized,K=B.itemSize,Z=e.get(B);if(Z===void 0)continue;let G=Z.buffer,ee=Z.type,re=Z.bytesPerElement,ge=ee===n.INT||ee===n.UNSIGNED_INT||B.gpuType===bc;if(B.isInterleavedBufferAttribute){let ie=B.data,pe=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,Se=B.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let I=0;I<N.locationSize;I++)y(N.location+I,ie.meshPerAttribute);T.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let I=0;I<N.locationSize;I++)p(N.location+I);n.bindBuffer(n.ARRAY_BUFFER,G);for(let I=0;I<N.locationSize;I++)M(N.location+I,K/N.locationSize,ee,V,pe*re,(Se+K/N.locationSize*I)*re,ge)}else{if(B.isInstancedBufferAttribute){for(let ie=0;ie<N.locationSize;ie++)y(N.location+ie,B.meshPerAttribute);T.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ie=0;ie<N.locationSize;ie++)p(N.location+ie);n.bindBuffer(n.ARRAY_BUFFER,G);for(let ie=0;ie<N.locationSize;ie++)M(N.location+ie,K/N.locationSize,ee,V,K*re,K/N.locationSize*ie*re,ge)}}else if(O!==void 0){let V=O[z];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(N.location,V);break;case 3:n.vertexAttrib3fv(N.location,V);break;case 4:n.vertexAttrib4fv(N.location,V);break;default:n.vertexAttrib1fv(N.location,V)}}}}v()}function w(){A();for(let T in i){let R=i[T];for(let L in R){let C=R[L];for(let D in C){let F=C[D];for(let O in F)l(F[O].object),delete F[O];delete C[D]}}delete i[T]}}function f(T){if(i[T.id]===void 0)return;let R=i[T.id];for(let L in R){let C=R[L];for(let D in C){let F=C[D];for(let O in F)l(F[O].object),delete F[O];delete C[D]}}delete i[T.id]}function u(T){for(let R in i){let L=i[R];for(let C in L){let D=L[C];if(D[T.id]===void 0)continue;let F=D[T.id];for(let O in F)l(F[O].object),delete F[O];delete D[T.id]}}}function _(T){for(let R in i){let L=i[R],C=T.isInstancedMesh===!0?T.id:0,D=L[C];if(D!==void 0){for(let F in D){let O=D[F];for(let z in O)l(O[z].object),delete O[z];delete D[F]}delete L[C],Object.keys(L).length===0&&delete i[R]}}}function A(){E(),a=!0,r!==s&&(r=s,h(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:f,releaseStatesOfObject:_,releaseStatesOfProgram:u,initAttributes:S,enableAttribute:p,disableUnusedAttributes:v}}function K2(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,l){l!==0&&(n.drawArraysInstanced(i,c,h,l),t.update(h,i,l))}function o(c,h,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,l);let m=0;for(let x=0;x<l;x++)m+=h[x];t.update(m,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $2(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(u){return!(u!==Qn&&i.convert(u)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(u){let _=u===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==ln&&u!==fi&&!_&&i.convert(u)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(u){if(u==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",l=c(h);l!==h&&(nt("WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),g=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),f=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:m,reversedDepthBuffer:d,maxTextures:x,maxVertexTextures:b,maxTextureSize:S,maxCubemapSize:p,maxAttributes:y,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:g,maxSamples:w,samples:f}}function Q2(n){let e=this,t=null,i=0,s=!1,r=!1,a=new bi,o=new ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){let x=d.length!==0||m||i!==0||s;return s=m,i=d.length,x},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,m){t=l(d,m,0)},this.setState=function(d,m,x){let b=d.clippingPlanes,S=d.clipIntersection,p=d.clipShadows,y=n.get(d);if(!s||b===null||b.length===0||r&&!p)r?l(null):h();else{let v=r?0:i,M=v*4,g=y.clippingState||null;c.value=g,g=l(b,m,M,x);for(let w=0;w!==M;++w)g[w]=t[w];y.clippingState=g,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function l(d,m,x,b){let S=d!==null?d.length:0,p=null;if(S!==0){if(p=c.value,b!==!0||p===null){let y=x+S*4,v=m.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<y)&&(p=new Float32Array(y));for(let M=0,g=x;M!==S;++M,g+=4)a.copy(d[M]).applyMatrix4(v,o),a.normal.toArray(p,g),p[g+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,p}}var Za=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ca(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oi(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zn,blending:nr});r.uniforms.tEquirect.value=t;let a=new ft(s,r),o=t.minFilter;return t.minFilter===Mi&&(t.minFilter=rn),new Gr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},bu=256,J2=3,eg=20,Vu=256,Wu=16,tg=3,ng=new Y,ig=new ke,rl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gr(1,10,null),this._boxMesh=new ft(new oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=ng}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,m=c.autoClearColor,x=c.autoClearDepth,b=c.autoClearStencil,S=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(e.background=c.getClearColor(ig));let p=new Gr(i,s,l);return p.position.copy(o),p.update(c,e),c.autoClear=d,c.autoClearColor=m,c.autoClearDepth=x,c.autoClearStencil=b,e.background=S,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bu,mu(e))}_fromTexture(e,t){e.mapping===ir||e.mapping===Wr?this._setSize(e.image.length===0?bu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=vu(e,!1,!1),i=Math.log2(e)-J2;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=vu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ir||e.mapping===Wr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=sg(),this._integrationMaterial=rg());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Wu);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-tg)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Vu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ag());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function vu(n,e,t){return new Za(n,{minFilter:Mi,generateMipmaps:e,type:Si,colorSpace:ts,depthBuffer:t})}function Ka(n,e,t){return new en({name:n,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:zn,blending:nr,depthTest:!1,depthWrite:!1})}function sg(){return Ka("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vu}u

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
	`)}function rg(){return Ka("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wu}},`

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
	`)}function ag(){return Ka("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eg}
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
	`)}function wu(){return Ka("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mu(){return Ka("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function og(n){let e=new WeakMap,t=new WeakMap,i=null;function s(m,x=!1){return m==null?null:x?a(m):r(m)}function r(m){if(m&&m.isTexture){let x=m.mapping;if(x===xc||x===yc)if(e.has(m)){let b=e.get(m).texture;return o(b,m.mapping)}else{let b=m.image;if(b&&b.height>0){let S=new Za(b.height);return S.fromEquirectangularTexture(n,m),e.set(m,S),m.addEventListener("dispose",h),o(S.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let x=m.mapping,b=x===xc||x===yc,S=x===ir||x===Wr;if(b||S){let p=t.get(m),y=p!==void 0?p.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==y)return i===null&&(i=new rl(n)),p=b?i.fromEquirectangular(m,p):i.fromCubemap(m,p),p.texture.pmremVersion=m.pmremVersion,t.set(m,p),p.texture;if(p!==void 0)return p.texture;{let v=m.image;return b&&v&&v.height>0||S&&v&&c(v)?(i===null&&(i=new rl(n)),p=b?i.fromEquirectangular(m):i.fromCubemap(m),p.texture.pmremVersion=m.pmremVersion,t.set(m,p),m.addEventListener("dispose",l),p.texture):null}}}return m}function o(m,x){return x===xc?m.mapping=ir:x===yc&&(m.mapping=Wr),m}function c(m){let x=0,b=6;for(let S=0;S<b;S++)m[S]!==void 0&&x++;return x===b}function h(m){let x=m.target;x.removeEventListener("dispose",h);let b=e.get(x);b!==void 0&&(e.delete(x),b.dispose())}function l(m){let x=m.target;x.removeEventListener("dispose",l);let b=t.get(x);b!==void 0&&(t.delete(x),b.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function cg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ba("WebGLRenderer: "+i+" extension not supported."),s}}}function lg(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(b=>delete s[b]);function o(b){c(b.target)}function c(b){b.index!==null&&e.remove(b.index);for(let p in b.attributes)e.remove(b.attributes[p]);b.removeEventListener("dispose",o),delete s[b.id],a.unregister(b);let S=r.get(b);S&&(e.remove(S),r.delete(b)),i.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,t.memory.geometries--}function h(b,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function l(b){let S=b.attributes;for(let p in S)e.update(S[p],n.ARRAY_BUFFER)}function d(b){let S=b.index,p=b.attributes.position,y=0;if(p===void 0)return;let v=S!==null?S.array.length:p.array.length/3-1,M=p.count>=65535?As:Ea,g=new M(Math.ceil(v/3)*6,1),w=g.array;if(S!==null){let u=S.array;y=S.version;for(let _=0,A=0;_<v;_+=3){let E=u[_+0],T=u[_+1],R=u[_+2];w[A++]=E,w[A++]=T,w[A++]=T,w[A++]=R,w[A++]=R,w[A++]=E}}else{y=p.version;for(let u=0,_=0;u<v;u+=3){let A=u+0,E=u+1,T=u+2;w[_++]=A,w[_++]=E,w[_++]=E,w[_++]=T,w[_++]=T,w[_++]=A}}g.version=y;let f=r.get(b);f&&e.remove(f),r.set(b,g)}function m(b){let S=r.get(b);if(S){let p=b.index;p!==null&&S.version<p.version&&d(b)}else d(b);return r.get(b)}function x(){for(let b in s){let S=s[b].deref();S!==void 0&&c(S)}}return{get:h,update:l,getWireframeAttribute:m,dispose:x}}function hg(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,m){n.drawElements(i,m,r,d*a),t.update(m,i,1)}function h(d,m,x){x!==0&&(n.drawElementsInstanced(i,m,r,d*a,x),t.update(m,i,x))}function l(d,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,d,0,x);let S=0;for(let p=0;p<x;p++)S+=m[p];t.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=l}function fg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function dg(n,e,t){let i=new WeakMap,s=new wt;function r(a,o,c){let h=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=l!==void 0?l.length:0,m=i.get(o);if(m===void 0||m.count!==d){let A=function(){u.dispose(),i.delete(o),o.removeEventListener("dispose",A)};m!==void 0&&m.texture.dispose();let x=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;x===!0&&(M=1),b===!0&&(M=2),S===!0&&(M=3);let g=o.attributes.position.count*M,w=1;g>e.maxTextureSize&&(w=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let f=new Float32Array(g*w*4*d),u=new Sa(f,g,w,d);u.type=fi,u.needsUpdate=!0;let _=M*4;for(let E=0;E<d;E++){let T=p[E],R=y[E],L=v[E],C=g*w*4*E;for(let D=0;D<T.count;D++){let F=D*_;x===!0&&(s.fromBufferAttribute(T,D),f[C+F+0]=s.x,f[C+F+1]=s.y,f[C+F+2]=s.z,f[C+F+3]=0),b===!0&&(s.fromBufferAttribute(R,D),f[C+F+4]=s.x,f[C+F+5]=s.y,f[C+F+6]=s.z,f[C+F+7]=0),S===!0&&(s.fromBufferAttribute(L,D),f[C+F+8]=s.x,f[C+F+9]=s.y,f[C+F+10]=s.z,f[C+F+11]=L.itemSize===4?s.w:1)}}m={count:d,texture:u,size:new rt(g,w)},i.set(o,m),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let x=0;for(let S=0;S<h.length;S++)x+=h[S];let b=o.morphTargetsRelative?1:1-x;c.getUniforms().setValue(n,"morphTargetBaseInfluence",b),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function ug(n,e,t,i,s){let r=new WeakMap;function a(h){let l=s.render.frame,d=h.geometry,m=e.get(h,d);if(r.get(m)!==l&&(e.update(m),r.set(m,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==l&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,l))),h.isSkinnedMesh){let x=h.skeleton;r.get(x)!==l&&(x.update(),r.set(x,l))}return m}function o(){r=new WeakMap}function c(h){let l=h.target;l.removeEventListener("dispose",c),i.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:o}}var pg={[vh]:"LINEAR_TONE_MAPPING",[wh]:"REINHARD_TONE_MAPPING",[Mh]:"CINEON_TONE_MAPPING",[Sh]:"ACES_FILMIC_TONE_MAPPING",[Eh]:"AGX_TONE_MAPPING",[Th]:"NEUTRAL_TONE_MAPPING",[Ah]:"CUSTOM_TONE_MAPPING"};function mg(n,e,t,i,s,r){let a=new On(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,h=null,l=new Rt;l.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Je([0,2,0,0,2,0],2));let d=new tc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ft(l,d),x=new er(-1,1,1,-1,0,1),b=null,S=null,p=!1,y,v=null,M=[],g=!1;this.setSize=function(w,f){a.setSize(w,f),o!==null&&o.setSize(w,f),c!==null&&c.setSize(w,f);for(let u=0;u<M.length;u++){let _=M[u];_.setSize&&_.setSize(w,f)}},this.setEffects=function(w){M=w,g=M.length>0&&M[0].isRenderPass===!0;let f=a.width,u=a.height;M.length>0&&o===null&&(o=new On(f,u,{type:Si,depthBuffer:!1,stencilBuffer:!1}),c=new On(f,u,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&M.some(A=>A.needsDepthTexture===!0);_!==(a.depthTexture!==null)&&(_===!0&&h===null&&(h=new vi(f,u),r===!0&&(h.format=os,h.type=sr)),a.dispose(),a.depthTexture=_?h:null,a.resolveDepthBuffer=_,a.storeMultisampledDepthBuffer=_);for(let A=0;A<M.length;A++){let E=M[A];E.setSize&&E.setSize(f,u),_&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(h)}},this.begin=function(w,f){if(p||w.toneMapping===Fi&&M.length===0)return!1;if(v=f,f!==null){let u=f.width,_=f.height;(a.width!==u||a.height!==_)&&this.setSize(u,_)}return g===!1&&w.setRenderTarget(a),y=w.toneMapping,w.toneMapping=Fi,!0},this.hasRenderPass=function(){return g},this.end=function(w,f){w.toneMapping=y,p=!0;let u=a,_=o;for(let A=0;A<M.length;A++){let E=M[A];E.enabled!==!1&&(E.render(w,_,u,f),E.needsSwap!==!1&&(u=_,_=_===o?c:o))}if(b!==w.outputColorSpace||S!==w.toneMapping){b=w.outputColorSpace,S=w.toneMapping,d.defines={},gt.getTransfer(b)===Lt&&(d.defines.SRGB_TRANSFER="");let A=pg[S];A&&(d.defines[A]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=u.texture,w.setRenderTarget(v),w.render(m,x),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),d.dispose()}}var Xu=new Fn,ju=new vi(1,1),qu=new Ia(1),Yu=new Sa,Zu=new Qo,Ku=new Ca,Su=[],Au=[],Eu=new Float32Array(16),Tu=new Float32Array(9),Ru=new Float32Array(4);function Yr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Su[s];if(r===void 0&&(r=new Float32Array(s),Su[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function hn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function al(n,e){let t=Au[e];t===void 0&&(t=new Int32Array(e),Au[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function gg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function xg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2fv(this.addr,e),fn(t,e)}}function yg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;n.uniform3fv(this.addr,e),fn(t,e)}}function _g(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4fv(this.addr,e),fn(t,e)}}function bg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,i))return;Ru.set(i),n.uniformMatrix2fv(this.addr,!1,Ru),fn(t,i)}}function vg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,i))return;Tu.set(i),n.uniformMatrix3fv(this.addr,!1,Tu),fn(t,i)}}function wg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,i))return;Eu.set(i),n.uniformMatrix4fv(this.addr,!1,Eu),fn(t,i)}}function Mg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Sg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2iv(this.addr,e),fn(t,e)}}function Ag(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;n.uniform3iv(this.addr,e),fn(t,e)}}function Eg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4iv(this.addr,e),fn(t,e)}}function Tg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Rg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2uiv(this.addr,e),fn(t,e)}}function Cg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;n.uniform3uiv(this.addr,e),fn(t,e)}}function Ig(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4uiv(this.addr,e),fn(t,e)}}function ol(n){return n.version===0&&(n.compareFunction=Oh,n.needsUpdate=!0),n}function Lg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ol(ju):r=Xu,t.setTexture2D(e||r,s)}function Pg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Zu,s)}function Dg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ol(qu):r=Ku,t.setTextureCube(e||r,s)}function Ng(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Yu,s)}function Ug(n){switch(n){case 5126:return gg;case 35664:return xg;case 35665:return yg;case 35666:return _g;case 35674:return bg;case 35675:return vg;case 35676:return wg;case 5124:case 35670:return Mg;case 35667:case 35671:return Sg;case 35668:case 35672:return Ag;case 35669:case 35673:return Eg;case 5125:return Tg;case 36294:return Rg;case 36295:return Cg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ng}}function Fg(n,e){n.uniform1fv(this.addr,e)}function Og(n,e){let t=Yr(e,this.size,2);n.uniform2fv(this.addr,t)}function kg(n,e){let t=Yr(e,this.size,3);n.uniform3fv(this.addr,t)}function zg(n,e){let t=Yr(e,this.size,4);n.uniform4fv(this.addr,t)}function Bg(n,e){let t=Yr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Gg(n,e){let t=Yr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Hg(n,e){let t=Yr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Vg(n,e){n.uniform1iv(this.addr,e)}function Wg(n,e){n.uniform2iv(this.addr,e)}function Xg(n,e){n.uniform3iv(this.addr,e)}function jg(n,e){n.uniform4iv(this.addr,e)}function qg(n,e){n.uniform1uiv(this.addr,e)}function Yg(n,e){n.uniform2uiv(this.addr,e)}function Zg(n,e){n.uniform3uiv(this.addr,e)}function Kg(n,e){n.uniform4uiv(this.addr,e)}function $g(n,e,t){let i=this.cache,s=e.length,r=al(t,s);hn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ol(ju):a=Xu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Qg(n,e,t){let i=this.cache,s=e.length,r=al(t,s);hn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Zu,r[a])}function Jg(n,e,t){let i=this.cache,s=e.length,r=al(t,s);hn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ol(qu):a=Ku;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function ex(n,e,t){let i=this.cache,s=e.length,r=al(t,s);hn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Yu,r[a])}function tx(n){switch(n){case 5126:return Fg;case 35664:return Og;case 35665:return kg;case 35666:return zg;case 35674:return Bg;case 35675:return Gg;case 35676:return Hg;case 5124:case 35670:return Vg;case 35667:case 35671:return Wg;case 35668:case 35672:return Xg;case 35669:case 35673:return jg;case 5125:return qg;case 36294:return Yg;case 36295:return Zg;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return ex}}var Qh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ug(t.type)}},Jh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tx(t.type)}},ef=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Kh=/(\w+)(\])?(\[|\.)?/g;function Cu(n,e){n.seq.push(e),n.map[e.id]=e}function nx(n,e,t){let i=n.name,s=i.length;for(Kh.lastIndex=0;;){let r=Kh.exec(i),a=Kh.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){Cu(t,h===void 0?new Qh(o,n,e):new Jh(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new ef(o),Cu(t,d)),t=d}}}var jr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);nx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Iu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ix=37297,sx=0;function rx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Lu=new ot;function ax(n){gt._getMatrix(Lu,gt.workingColorSpace,n);let e=`mat3( ${Lu.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case wa:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Pu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+rx(n.getShaderSource(e),o)}else return r}function ox(n,e){let t=ax(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cx={[vh]:"Linear",[wh]:"Reinhard",[Mh]:"Cineon",[Sh]:"ACESFilmic",[Eh]:"AgX",[Th]:"Neutral",[Ah]:"Custom"};function lx(n,e){let t=cx[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sl=new Y;function hx(){gt.getLuminanceCoefficients(sl);let n=sl.x.toFixed(4),e=sl.y.toFixed(4),t=sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function dx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ux(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ya(n){return n!==""}function Du(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Nu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var px=/^[ \t]*#include +<([\w\d./]+)>/gm;function tf(n){return n.replace(px,mx)}function mx(n,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return tf(t)}var gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uu(n){return n.replace(gx,xx)}function xx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var yx={[ka]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};function _x(n){return yx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bx={[Wr]:"ENVMAP_MODE_REFRACTION"};function vx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":bx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wx={[gc]:"ENVMAP_BLENDING_MULTIPLY",[Jd]:"ENVMAP_BLENDING_MIX",[eu]:"ENVMAP_BLENDING_ADD"};function Mx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":wx[n.combine]||"ENVMAP_BLENDING_NONE"}function Sx(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=_x(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=vx(t),d=Mx(t),m=fx(t),x=dx(r),b=s.createProgram(),S,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ya).join(`
`),S.length>0&&(S+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ya).join(`
`),p.length>0&&(p+=`
`)):(S=[Fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),p=[Fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?xt.tonemapping_pars_fragment:"",t.toneMapping!==Fi?lx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,ox("linearToOutputTexel",t.outputColorSpace),hx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ya).join(`
`)),a=tf(a),a=Du(a,t),a=Nu(a,t),o=tf(o),o=Du(o,t),o=Nu(o,t),a=Uu(a),o=Uu(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,S=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",t.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+S+a,M=y+p+o,g=Iu(s,s.VERTEX_SHADER,v),w=Iu(s,s.FRAGMENT_SHADER,M);s.attachShader(b,g),s.attachShader(b,w),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function f(E){if(n.debug.checkShaderErrors){let T=s.getProgramInfoLog(b)||"",R=s.getShaderInfoLog(g)||"",L=s.getShaderInfoLog(w)||"",C=T.trim(),D=R.trim(),F=L.trim(),O=!0,z=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,g,w);else{let N=Pu(s,g,"vertex"),B=Pu(s,w,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+C+`
`+N+`
`+B)}else C!==""?nt("WebGLProgram: Program Info Log:",C):(D===""||F==="")&&(z=!1);z&&(E.diagnostics={runnable:O,programLog:C,vertexShader:{log:D,prefix:S},fragmentShader:{log:F,prefix:p}})}s.deleteShader(g),s.deleteShader(w),u=new jr(s,b),_=ux(s,b)}let u;this.getUniforms=function(){return u===void 0&&f(this),u};let _;this.getAttributes=function(){return _===void 0&&f(this),_};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(b,ix)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sx++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=g,this.fragmentShader=w,this}var Ax=0,nf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new sf(e),t.set(e,i)),i}},sf=class{constructor(e){this.id=Ax++,this.code=e,this.usedTimes=0}};function Ex(n){return n===Ps||n===Wa||n===Xa}function Tx(n,e,t,i,s,r){let a=new Aa,o=new nf,c=new Set,h=[],l=new Map,d=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(u){return c.add(u),u===0?"uv":`uv${u}`}function b(u,_,A,E,T,R){let L=E.fog,C=T.geometry,D=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?E.environment:null,F=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,O=e.get(u.envMap||D,F),z=m[u.type],N=i.precision;u.precision!==null&&(N=i.getMaxPrecision(u.precision),N!==u.precision&&nt("WebGLProgram.getParameters:",u.precision,"not supported, using",N,"instead."));let B=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,V=B!==void 0?B.length:0,K=0;C.morphAttributes.position!==void 0&&(K=1),C.morphAttributes.normal!==void 0&&(K=2),C.morphAttributes.color!==void 0&&(K=3);let Z,G,ee,re;if(z){let Fe=ki[z];Z=Fe.vertexShader,G=Fe.fragmentShader}else{Z=u.vertexShader,G=u.fragmentShader;let Fe=o.getVertexShaderStage(u),Ut=o.getFragmentShaderStage(u);o.update(u,Fe,Ut),ee=Fe.id,re=Ut.id}let ge=n.getRenderTarget(),ie=n.state.buffers.depth.getReversed(),pe=T.isInstancedMesh===!0,Se=T.isBatchedMesh===!0,I=!!u.map,W=!!u.matcap,$=!!O,j=$&&O.isPMREMTexture===!0,Q=!!u.aoMap,ce=!!u.lightMap,ye=!!u.bumpMap&&u.wireframe===!1,se=!!u.normalMap,_e=!!u.displacementMap,be=!!u.emissiveMap,de=!!u.metalnessMap,ae=!!u.roughnessMap,Te=u.anisotropy>0,H=u.clearcoat>0,Be=u.diffuseRoughness>0,Me=u.dispersion>0,je=u.retroreflectivity>0,we=u.iridescence>0,it=u.sheen>0,Ie=u.transmission>0,Ge=Te&&!!u.anisotropyMap,k=H&&!!u.clearcoatMap,P=H&&!!u.clearcoatNormalMap,J=H&&!!u.clearcoatRoughnessMap,ve=Be&&!!u.diffuseRoughnessMap,ue=we&&!!u.iridescenceMap,Re=we&&!!u.iridescenceThicknessMap,Ee=it&&!!u.sheenColorMap,he=it&&!!u.sheenRoughnessMap,me=!!u.specularMap,Pe=!!u.specularColorMap,X=!!u.specularIntensityMap,xe=Ie&&!!u.transmissionMap,fe=Ie&&!!u.thicknessMap,De=!!u.gradientMap,Ce=!!u.alphaMap,Le=u.alphaTest>0,$e=!!u.alphaHash,mt=!!u.extensions,Ae=Fi;u.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Ae=n.toneMapping);let et=j?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,dt={shaderID:z,shaderType:u.type,shaderName:u.name,vertexShader:Z,fragmentShader:G,defines:u.defines,customVertexShaderID:ee,customFragmentShaderID:re,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:N,batching:Se,batchingColor:Se&&T._colorsTexture!==null,instancing:pe,instancingColor:pe&&T.instanceColor!==null,instancingMorph:pe&&T.morphTexture!==null,outputColorSpace:ge===null?n.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:I,matcap:W,envMap:$,envMapMode:$&&O.mapping,envMapPMREM:j,envMapMaxLod:j?et.length-1:null,envMapSize:j?et[0].width:null,aoMap:Q,lightMap:ce,bumpMap:ye,normalMap:se,displacementMap:_e,emissiveMap:be,normalMapObjectSpace:se&&u.normalMapType===iu,normalMapTangentSpace:se&&u.normalMapType===nl,packedNormalMap:se&&u.normalMapType===nl&&Ex(u.normalMap.format),metalnessMap:de,roughnessMap:ae,anisotropy:Te,anisotropyMap:Ge,clearcoat:H,clearcoatMap:k,clearcoatNormalMap:P,clearcoatRoughnessMap:J,diffuseRoughness:Be,diffuseRoughnessMap:ve,dispersion:Me,retroreflection:je,iridescence:we,iridescenceMap:ue,iridescenceThicknessMap:Re,sheen:it,sheenColorMap:Ee,sheenRoughnessMap:he,specularMap:me,specularColorMap:Pe,specularIntensityMap:X,transmission:Ie,transmissionMap:xe,thicknessMap:fe,gradientMap:De,opaque:u.transparent===!1&&u.blending===Vr&&u.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Le,alphaHash:$e,combine:u.combine,mapUv:I&&x(u.map.channel),aoMapUv:Q&&x(u.aoMap.channel),lightMapUv:ce&&x(u.lightMap.channel),bumpMapUv:ye&&x(u.bumpMap.channel),normalMapUv:se&&x(u.normalMap.channel),displacementMapUv:_e&&x(u.displacementMap.channel),emissiveMapUv:be&&x(u.emissiveMap.channel),metalnessMapUv:de&&x(u.metalnessMap.channel),roughnessMapUv:ae&&x(u.roughnessMap.channel),anisotropyMapUv:Ge&&x(u.anisotropyMap.channel),clearcoatMapUv:k&&x(u.clearcoatMap.channel),clearcoatNormalMapUv:P&&x(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&x(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&x(u.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&x(u.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&x(u.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&x(u.sheenColorMap.channel),sheenRoughnessMapUv:he&&x(u.sheenRoughnessMap.channel),specularMapUv:me&&x(u.specularMap.channel),specularColorMapUv:Pe&&x(u.specularColorMap.channel),specularIntensityMapUv:X&&x(u.specularIntensityMap.channel),transmissionMapUv:xe&&x(u.transmissionMap.channel),thicknessMapUv:fe&&x(u.thicknessMap.channel),alphaMapUv:Ce&&x(u.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(se||Te),vertexNormals:!!C.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!C.attributes.uv&&(I||Ce),fog:!!L,useFog:u.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||C.attributes.normal===void 0&&se===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ie,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:K,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:R.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ae,decodeVideoTexture:I&&u.map.isVideoTexture===!0&&gt.getTransfer(u.map.colorSpace)===Lt,decodeVideoTextureEmissive:be&&u.emissiveMap.isVideoTexture===!0&&gt.getTransfer(u.emissiveMap.colorSpace)===Lt,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===Ui,flipSided:u.side===zn,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:mt&&u.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&u.extensions.multiDraw===!0||Se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt}function S(u){let _=[];if(u.shaderID?_.push(u.shaderID):(_.push(u.customVertexShaderID),_.push(u.customFragmentShaderID)),u.defines!==void 0)for(let A in u.defines)_.push(A),_.push(u.defines[A]);return u.isRawShaderMaterial===!1&&(p(_,u),y(_,u),_.push(n.outputColorSpace)),_.push(u.customProgramCacheKey),_.join()}function p(u,_){u.push(_.precision),u.push(_.outputColorSpace),u.push(_.envMapMode),u.push(_.envMapPMREM),u.push(_.envMapMaxLod),u.push(_.envMapSize),u.push(_.mapUv),u.push(_.alphaMapUv),u.push(_.lightMapUv),u.push(_.aoMapUv),u.push(_.bumpMapUv),u.push(_.normalMapUv),u.push(_.displacementMapUv),u.push(_.emissiveMapUv),u.push(_.metalnessMapUv),u.push(_.roughnessMapUv),u.push(_.anisotropyMapUv),u.push(_.clearcoatMapUv),u.push(_.clearcoatNormalMapUv),u.push(_.clearcoatRoughnessMapUv),u.push(_.diffuseRoughnessMapUv),u.push(_.iridescenceMapUv),u.push(_.iridescenceThicknessMapUv),u.push(_.sheenColorMapUv),u.push(_.sheenRoughnessMapUv),u.push(_.specularMapUv),u.push(_.specularColorMapUv),u.push(_.specularIntensityMapUv),u.push(_.transmissionMapUv),u.push(_.thicknessMapUv),u.push(_.combine),u.push(_.fogExp2),u.push(_.sizeAttenuation),u.push(_.morphTargetsCount),u.push(_.numSunLights),u.push(_.numDirLights),u.push(_.numPointLights),u.push(_.numSpotLights),u.push(_.numSpotLightMaps),u.push(_.numHemiLights),u.push(_.numRectAreaLights),u.push(_.numSunLightShadows),u.push(_.numDirLightShadows),u.push(_.numPointLightShadows),u.push(_.numSpotLightShadows),u.push(_.numSpotLightShadowsWithMaps),u.push(_.numLightProbes),u.push(_.numLightProbeGrids),u.push(_.shadowMapType),u.push(_.toneMapping),u.push(_.numClippingPlanes),u.push(_.numClipIntersection),u.push(_.depthPacking)}function y(u,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),u.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),u.push(a.mask)}function v(u){let _=m[u.type],A;if(_){let E=ki[_];A=xu.clone(E.uniforms)}else A=u.uniforms;return A}function M(u,_){let A=l.get(_);return A!==void 0?++A.usedTimes:(A=new Sx(n,_,u,s),h.push(A),l.set(_,A)),A}function g(u){if(--u.usedTimes===0){let _=h.indexOf(u);h[_]=h[h.length-1],h.pop(),l.delete(u.cacheKey),u.destroy()}}function w(u){o.remove(u)}function f(){o.dispose()}return{getParameters:b,getProgramCacheKey:S,getUniforms:v,acquireProgram:M,releaseProgram:g,releaseShaderCache:w,programs:h,dispose:f}}function Rx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Cx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ou(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ku(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(m){let x=0;return m.isInstancedMesh&&(x+=2),m.isSkinnedMesh&&(x+=1),x}function o(m,x,b,S,p,y){let v=n[e];return v===void 0?(v={id:m.id,object:m,geometry:x,material:b,materialVariant:a(m),groupOrder:S,renderOrder:m.renderOrder,z:p,group:y},n[e]=v):(v.id=m.id,v.object=m,v.geometry=x,v.material=b,v.materialVariant=a(m),v.groupOrder=S,v.renderOrder=m.renderOrder,v.z=p,v.group=y),e++,v}function c(m,x,b,S,p,y,v){v.reversedDepth===!0&&(p=-p);let M=o(m,x,b,S,p,y);b.transmission>0?i.push(M):b.transparent===!0?s.push(M):t.push(M)}function h(m,x,b,S,p,y){let v=o(m,x,b,S,p,y);b.transmission>0?i.unshift(v):b.transparent===!0?s.unshift(v):t.unshift(v)}function l(m,x){t.length>1&&t.sort(m||Cx),i.length>1&&i.sort(x||Ou),s.length>1&&s.sort(x||Ou)}function d(){for(let m=e,x=n.length;m<x;m++){let b=n[m];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:h,finish:d,sort:l}}function Ix(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new ku,n.set(i,[a])):s>=r.length?(a=new ku,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Lx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new ke};break;case"SpotLight":t={position:new Y,direction:new Y,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[e.id]=t,t}}}function Px(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Dx=0;function Nx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ux(n){let e=new Lx,t=Px(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new Y);let s=new Y,r=new yt,a=new yt;function o(h){let l=0,d=0,m=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let x=0,b=0,S=0,p=0,y=0,v=0,M=0,g=0,w=0,f=0,u=0,_=0,A=0,E=0;h.sort(Nx);for(let R=0,L=h.length;R<L;R++){let C=h[R],D=C.color,F=C.intensity,O=C.distance,z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ps?z=C.shadow.map.texture:z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)l+=D.r*F,d+=D.g*F,m+=D.b*F;else if(C.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(C.sh.coefficients[N],F);E++}else if(C.isSunLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,V=t.get(C);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[b]=V,i.sunShadowMap[b]=z;let K=B.getViewportCount();for(let Z=0;Z<K;Z++)i.sunShadowMatrix[S+Z]=B.getMatrix(Z),i.sunShadowCascade[S+Z]=B._cascadeData[Z];S+=K,b++}i.sun[x]=N,x++}else if(C.isDirectionalLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,V=t.get(C);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=C.shadow.matrix,w++}i.directional[p]=N,p++}else if(C.isSpotLight){let N=e.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(D).multiplyScalar(F),N.distance=O,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,i.spot[v]=N;let B=C.shadow;if(C.map&&(i.spotLightMap[_]=C.map,_++,B.updateMatrices(C),C.castShadow&&A++),i.spotLightMatrix[v]=B.matrix,C.castShadow){let V=t.get(C);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,i.spotShadow[v]=V,i.spotShadowMap[v]=z,u++}v++}else if(C.isRectAreaLight){let N=e.get(C);N.color.copy(D).multiplyScalar(F),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),i.rectArea[M]=N,M++}else if(C.isPointLight){let N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let B=C.shadow,V=t.get(C);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,V.shadowCameraNear=B.camera.near,V.shadowCameraFar=B.camera.far,i.pointShadow[y]=V,i.pointShadowMap[y]=z,i.pointShadowMatrix[y]=C.shadow.matrix,f++}i.point[y]=N,y++}else if(C.isHemisphereLight){let N=e.get(C);N.skyColor.copy(C.color).multiplyScalar(F),N.groundColor.copy(C.groundColor).multiplyScalar(F),i.hemi[g]=N,g++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=d,i.ambient[2]=m;let T=i.hash;(T.sunLength!==x||T.directionalLength!==p||T.pointLength!==y||T.spotLength!==v||T.rectAreaLength!==M||T.hemiLength!==g||T.numSunShadows!==b||T.numDirectionalShadows!==w||T.numPointShadows!==f||T.numSpotShadows!==u||T.numSpotMaps!==_||T.numLightProbes!==E)&&(i.sun.length=x,i.directional.length=p,i.spot.length=v,i.rectArea.length=M,i.point.length=y,i.hemi.length=g,i.sunShadow.length=b,i.sunShadowMap.length=b,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=f,i.pointShadowMap.length=f,i.pointShadowMatrix.length=f,i.spotShadow.length=u,i.spotShadowMap.length=u,i.spotLightMatrix.length=u+_-A,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=E,T.sunLength=x,T.directionalLength=p,T.pointLength=y,T.spotLength=v,T.rectAreaLength=M,T.hemiLength=g,T.numSunShadows=b,T.numDirectionalShadows=w,T.numPointShadows=f,T.numSpotShadows=u,T.numSpotMaps=_,T.numLightProbes=E,i.version=Dx++)}function c(h,l){let d=0,m=0,x=0,b=0,S=0,p=0,y=l.matrixWorldInverse;for(let v=0,M=h.length;v<M;v++){let g=h[v];if(g.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(g.matrixWorld),w.direction.transformDirection(y),d++}else if(g.isDirectionalLight){let w=i.directional[m];w.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(y),m++}else if(g.isSpotLight){let w=i.spot[b];w.position.setFromMatrixPosition(g.matrixWorld),w.position.applyMatrix4(y),w.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(y),b++}else if(g.isRectAreaLight){let w=i.rectArea[S];w.position.setFromMatrixPosition(g.matrixWorld),w.position.applyMatrix4(y),a.identity(),r.copy(g.matrixWorld),r.premultiply(y),a.extractRotation(r),w.halfWidth.set(g.width*.5,0,0),w.halfHeight.set(0,g.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),S++}else if(g.isPointLight){let w=i.point[x];w.position.setFromMatrixPosition(g.matrixWorld),w.position.applyMatrix4(y),x++}else if(g.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(g.matrixWorld),w.direction.transformDirection(y),p++}}}return{setup:o,setupView:c,state:i}}function zu(n){let e=new Ux(n),t=[],i=[],s=[];function r(d){l.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function c(){e.setup(t),s.sort((d,m)=>d.priority-m.priority||d.id-m.id)}function h(d){e.setupView(t,d)}let l={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function Fx(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new zu(n),e.set(s,[o])):r>=a.length?(o=new zu(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kx=`uniform sampler2D shadow_pass;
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
}`,zx=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Bx=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Bu=new yt,qa=new Y,$h=new Y;function Gx(n,e,t){let i=new Es,s=new rt,r=new rt,a=new wt,o=new nc,c=new ic,h={},l=t.maxTextureSize,d={[Ls]:zn,[zn]:Ls,[Ui]:Ui},m=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Ox,fragmentShader:kx}),x=m.clone();x.defines.HORIZONTAL_PASS=1;let b=new Rt;b.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ft(b,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ka;let y=this.type;this.render=function(f,u,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||f.length===0)return;this.type===Od&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ka);let A=n.getRenderTarget(),E=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),R=n.state;R.setBlending(nr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let L=y!==this.type;L&&u.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(D=>D.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,D=f.length;C<D;C++){let F=f[C],O=F.shadow;if(O===void 0){nt("WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let z=O.getFrameExtents();s.multiply(z),r.copy(O.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/z.x),s.x=r.x*z.x,O.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/z.y),s.y=r.y*z.y,O.mapSize.y=r.y));let N=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=N,O.map===null||L===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Hr){if(F.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new On(s.x,s.y,{format:Ps,type:Si,minFilter:rn,magFilter:rn,generateMipmaps:!1}),O.map.texture.name=F.name+".shadowMap",O.map.depthTexture=new vi(s.x,s.y,fi),O.map.depthTexture.name=F.name+".shadowMapDepth",O.map.depthTexture.format=es,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Pt,O.map.depthTexture.magFilter=Pt}else F.isPointLight?(O.map=new Za(s.x),O.map.depthTexture=new Ia(s.x,$n)):(O.map=new On(s.x,s.y),O.map.depthTexture=new vi(s.x,s.y,$n)),O.map.depthTexture.name=F.name+".shadowMap",O.map.depthTexture.format=es,this.type===ka?(O.map.depthTexture.compareFunction=N?Fh:Uh,O.map.depthTexture.minFilter=rn,O.map.depthTexture.magFilter=rn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Pt,O.map.depthTexture.magFilter=Pt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let B=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();F.isPointLight!==!0&&O.updateMatrices(F,_);let V=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:_.layers;for(let K=0;K<B;K++){let Z=O.getCamera(K);if(F.isPointLight){let G=O.camera,ee=O.matrix,re=F.distance||G.far;re!==G.far&&(G.far=re,G.updateProjectionMatrix()),qa.setFromMatrixPosition(F.matrixWorld),G.position.copy(qa),$h.copy(G.position),$h.add(zx[K]),G.up.copy(Bx[K]),G.lookAt($h),G.updateMatrixWorld(),ee.makeTranslation(-qa.x,-qa.y,-qa.z),Bu.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Bu,G.coordinateSystem,G.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,K),n.clear();else{K===0&&(n.setRenderTarget(O.map),n.clear());let G=O.getViewport(K);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),R.viewport(a)}i=O.getFrustum(K),g(u,_,Z,F,V,this.type)}O.isPointLightShadow!==!0&&this.type===Hr&&v(O,_),O.needsUpdate=!1}y=this.type,p.needsUpdate=!1,n.setRenderTarget(A,E,T)};function v(f,u){let _=e.update(S);m.defines.VSM_SAMPLES!==f.blurSamples&&(m.defines.VSM_SAMPLES=f.blurSamples,x.defines.VSM_SAMPLES=f.blurSamples,m.needsUpdate=!0,x.needsUpdate=!0),f.mapPass===null?f.mapPass=new On(s.x,s.y,{format:Ps,type:Si}):(f.mapPass.width!==f.map.width||f.mapPass.height!==f.map.height)&&f.mapPass.setSize(f.map.width,f.map.height),m.uniforms.shadow_pass.value=f.map.depthTexture,m.uniforms.resolution.value.set(f.map.width,f.map.height),m.uniforms.radius.value=f.radius,n.setRenderTarget(f.mapPass),n.clear(),n.renderBufferDirect(u,null,_,m,S,null),x.uniforms.shadow_pass.value=f.mapPass.texture,x.uniforms.resolution.value.set(f.map.width,f.map.height),x.uniforms.radius.value=f.radius,n.setRenderTarget(f.map),n.clear(),n.renderBufferDirect(u,null,_,x,S,null)}function M(f,u,_,A){let E=null,T=_.isPointLight===!0?f.customDistanceMaterial:f.customDepthMaterial;if(T!==void 0)E=T;else if(E=_.isPointLight===!0?c:o,n.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let R=E.uuid,L=u.uuid,C=h[R];C===void 0&&(C={},h[R]=C);let D=C[L];D===void 0&&(D=E.clone(),C[L]=D,u.addEventListener("dispose",w)),E=D}if(E.visible=u.visible,E.wireframe=u.wireframe,A===Hr?E.side=u.shadowSide!==null?u.shadowSide:u.side:E.side=u.shadowSide!==null?u.shadowSide:d[u.side],E.alphaMap=u.alphaMap,E.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,E.map=u.map,E.clipShadows=u.clipShadows,E.clippingPlanes=u.clippingPlanes,E.clipIntersection=u.clipIntersection,E.displacementMap=u.displacementMap,E.displacementScale=u.displacementScale,E.displacementBias=u.displacementBias,E.wireframeLinewidth=u.wireframeLinewidth,E.linewidth=u.linewidth,_.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let R=n.properties.get(E);R.light=_}return E}function g(f,u,_,A,E,T){if(f.visible===!1)return;if(f.layers.test(E)&&(f.isMesh||f.isLine||f.isPoints)&&(f.castShadow||f.receiveShadow&&T===Hr)&&(!f.frustumCulled||f.intersectsFrustum(i))){f.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,f.matrixWorld);let C=e.update(f),D=f.material;if(Array.isArray(D)){let F=C.groups;for(let O=0,z=F.length;O<z;O++){let N=F[O],B=D[N.materialIndex];if(B&&B.visible){let V=M(f,B,A,T);f.onBeforeShadow(n,f,u,_,C,V,N),n.renderBufferDirect(_,null,C,V,f,N),f.onAfterShadow(n,f,u,_,C,V,N)}}}else if(D.visible){let F=M(f,D,A,T);f.onBeforeShadow(n,f,u,_,C,F,null),n.renderBufferDirect(_,null,C,F,f,null),f.onAfterShadow(n,f,u,_,C,F,null)}}let L=f.children;for(let C=0,D=L.length;C<D;C++)g(L[C],u,_,A,E,T)}function w(f){f.target.removeEventListener("dispose",w);for(let _ in h){let A=h[_],E=f.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function Hx(n,e){function t(){let X=!1,xe=new wt,fe=null,De=new wt(0,0,0,0);return{setMask:function(Ce){fe!==Ce&&!X&&(n.colorMask(Ce,Ce,Ce,Ce),fe=Ce)},setLocked:function(Ce){X=Ce},setClear:function(Ce,Le,$e,mt,Ae){Ae===!0&&(Ce*=mt,Le*=mt,$e*=mt),xe.set(Ce,Le,$e,mt),De.equals(xe)===!1&&(n.clearColor(Ce,Le,$e,mt),De.copy(xe))},reset:function(){X=!1,fe=null,De.set(-1,0,0,0)}}}function i(){let X=!1,xe=!1,fe=null,De=null,Ce=null;return{setReversed:function(Le){if(xe!==Le){let $e=e.get("EXT_clip_control");Le?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),xe=Le;let mt=Ce;Ce=null,this.setClear(mt)}},getReversed:function(){return xe},setTest:function(Le){Le?ie(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(Le){fe!==Le&&!X&&(n.depthMask(Le),fe=Le)},setFunc:function(Le){if(xe&&(Le=pu[Le]),De!==Le){switch(Le){case Bo:n.depthFunc(n.NEVER);break;case Go:n.depthFunc(n.ALWAYS);break;case Ho:n.depthFunc(n.LESS);break;case Nr:n.depthFunc(n.LEQUAL);break;case Vo:n.depthFunc(n.EQUAL);break;case Wo:n.depthFunc(n.GEQUAL);break;case Ur:n.depthFunc(n.GREATER);break;case Xo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}De=Le}},setLocked:function(Le){X=Le},setClear:function(Le){Ce!==Le&&(Ce=Le,xe&&(Le=1-Le),n.clearDepth(Le))},reset:function(){X=!1,fe=null,De=null,Ce=null,xe=!1}}}function s(){let X=!1,xe=null,fe=null,De=null,Ce=null,Le=null,$e=null,mt=null,Ae=null;return{setTest:function(et){X||(et?ie(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(et){xe!==et&&!X&&(n.stencilMask(et),xe=et)},setFunc:function(et,dt,Fe){(fe!==et||De!==dt||Ce!==Fe)&&(n.stencilFunc(et,dt,Fe),fe=et,De=dt,Ce=Fe)},setOp:function(et,dt,Fe){(Le!==et||$e!==dt||mt!==Fe)&&(n.stencilOp(et,dt,Fe),Le=et,$e=dt,mt=Fe)},setLocked:function(et){X=et},setClear:function(et){Ae!==et&&(n.clearStencil(et),Ae=et)},reset:function(){X=!1,xe=null,fe=null,De=null,Ce=null,Le=null,$e=null,mt=null,Ae=null}}}let r=new t,a=new i,o=new s,c={},h=new WeakMap,l={},d={},m={},x=new WeakMap,b=[],S=null,p=!1,y=null,v=null,M=null,g=null,w=null,f=null,u=null,_=new ke(0,0,0),A=0,E=!1,T=null,R=null,L=null,C=null,D=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,z=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(N)[1]),O=z>=1):N.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),O=z>=2);let B=null,V={},K=n.getParameter(n.SCISSOR_BOX),Z=n.getParameter(n.VIEWPORT),G=new wt().fromArray(K),ee=new wt().fromArray(Z);function re(X,xe,fe,De){let Ce=new Uint8Array(4),Le=n.createTexture();n.bindTexture(X,Le),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<fe;$e++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(xe,0,n.RGBA,1,1,De,0,n.RGBA,n.UNSIGNED_BYTE,Ce):n.texImage2D(xe+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ce);return Le}let ge={};ge[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),ge[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ge[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(n.DEPTH_TEST),a.setFunc(Nr),ye(!1),se(xh),ie(n.CULL_FACE),Q(nr);function ie(X){l[X]!==!0&&(n.enable(X),l[X]=!0)}function pe(X){l[X]!==!1&&(n.disable(X),l[X]=!1)}function Se(X,xe){return m[X]!==xe?(n.bindFramebuffer(X,xe),m[X]=xe,X===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=xe),X===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=xe),!0):!1}function I(X,xe){let fe=b,De=!1;if(X){fe=x.get(xe),fe===void 0&&(fe=[],x.set(xe,fe));let Ce=X.textures;if(fe.length!==Ce.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let Le=0,$e=Ce.length;Le<$e;Le++)fe[Le]=n.COLOR_ATTACHMENT0+Le;fe.length=Ce.length,De=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,De=!0);De&&n.drawBuffers(fe)}function W(X){return S!==X?(n.useProgram(X),S=X,!0):!1}let $={[Sn]:n.FUNC_ADD,[kd]:n.FUNC_SUBTRACT,[zd]:n.FUNC_REVERSE_SUBTRACT};$[Bd]=n.MIN,$[Gd]=n.MAX;let j={[hi]:n.ZERO,[Vn]:n.ONE,[Hd]:n.SRC_COLOR,[Kn]:n.SRC_ALPHA,[Yd]:n.SRC_ALPHA_SATURATE,[jd]:n.DST_COLOR,[Wd]:n.DST_ALPHA,[Vd]:n.ONE_MINUS_SRC_COLOR,[wi]:n.ONE_MINUS_SRC_ALPHA,[qd]:n.ONE_MINUS_DST_COLOR,[Xd]:n.ONE_MINUS_DST_ALPHA,[Zd]:n.CONSTANT_COLOR,[Kd]:n.ONE_MINUS_CONSTANT_COLOR,[$d]:n.CONSTANT_ALPHA,[Qd]:n.ONE_MINUS_CONSTANT_ALPHA};function Q(X,xe,fe,De,Ce,Le,$e,mt,Ae,et){if(X===nr){p===!0&&(pe(n.BLEND),p=!1);return}if(p===!1&&(ie(n.BLEND),p=!0),X!==li){if(X!==y||et!==E){if((v!==Sn||w!==Sn)&&(n.blendEquation(n.FUNC_ADD),v=Sn,w=Sn),et)switch(X){case Vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yh:n.blendFunc(n.ONE,n.ONE);break;case _h:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:st("WebGLState: Invalid blending: ",X);break}else switch(X){case Vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _h:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bh:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",X);break}M=null,g=null,f=null,u=null,_.set(0,0,0),A=0,y=X,E=et}return}Ce=Ce||xe,Le=Le||fe,$e=$e||De,(xe!==v||Ce!==w)&&(n.blendEquationSeparate($[xe],$[Ce]),v=xe,w=Ce),(fe!==M||De!==g||Le!==f||$e!==u)&&(n.blendFuncSeparate(j[fe],j[De],j[Le],j[$e]),M=fe,g=De,f=Le,u=$e),(mt.equals(_)===!1||Ae!==A)&&(n.blendColor(mt.r,mt.g,mt.b,Ae),_.copy(mt),A=Ae),y=X,E=!1}function ce(X,xe){X.side===Ui?pe(n.CULL_FACE):ie(n.CULL_FACE);let fe=X.side===zn;xe&&(fe=!fe),ye(fe),X.blending===Vr&&X.transparent===!1?Q(nr):Q(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);let De=X.stencilWrite;o.setTest(De),De&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),be(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ye(X){T!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),T=X)}function se(X){X!==Ud?(ie(n.CULL_FACE),X!==R&&(X===xh?n.cullFace(n.BACK):X===Fd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),R=X}function _e(X){X!==L&&(O&&n.lineWidth(X),L=X)}function be(X,xe,fe){X?(ie(n.POLYGON_OFFSET_FILL),(C!==xe||D!==fe)&&(C=xe,D=fe,a.getReversed()&&(xe=-xe,fe=-fe),n.polygonOffset(xe,fe))):pe(n.POLYGON_OFFSET_FILL)}function de(X){X?ie(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)}function ae(X){X===void 0&&(X=n.TEXTURE0+F-1),B!==X&&(n.activeTexture(X),B=X)}function Te(X,xe,fe){fe===void 0&&(B===null?fe=n.TEXTURE0+F-1:fe=B);let De=V[fe];De===void 0&&(De={type:void 0,texture:void 0},V[fe]=De),(De.type!==X||De.texture!==xe)&&(B!==fe&&(n.activeTexture(fe),B=fe),n.bindTexture(X,xe||ge[X]),De.type=X,De.texture=xe)}function H(){let X=V[B];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Be(){try{n.compressedTexImage2D(...arguments)}catch(X){st("WebGLState:",X)}}function Me(){try{n.compressedTexImage3D(...arguments)}catch(X){st("WebGLState:",X)}}function je(){try{n.texSubImage2D(...arguments)}catch(X){st("WebGLState:",X)}}function we(){try{n.texSubImage3D(...arguments)}catch(X){st("WebGLState:",X)}}function it(){try{n.compressedTexSubImage2D(...arguments)}catch(X){st("WebGLState:",X)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(X){st("WebGLState:",X)}}function Ge(){try{n.texStorage2D(...arguments)}catch(X){st("WebGLState:",X)}}function k(){try{n.texStorage3D(...arguments)}catch(X){st("WebGLState:",X)}}function P(){try{n.texImage2D(...arguments)}catch(X){st("WebGLState:",X)}}function J(){try{n.texImage3D(...arguments)}catch(X){st("WebGLState:",X)}}function ve(X){return d[X]!==void 0?d[X]:n.getParameter(X)}function ue(X,xe){d[X]!==xe&&(n.pixelStorei(X,xe),d[X]=xe)}function Re(X){G.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),G.copy(X))}function Ee(X){ee.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),ee.copy(X))}function he(X,xe){let fe=h.get(xe);fe===void 0&&(fe=new WeakMap,h.set(xe,fe));let De=fe.get(X);De===void 0&&(De=n.getUniformBlockIndex(xe,X.name),n.uniformBlockBinding(xe,De,De),fe.set(X,De))}function me(X,xe,fe){let Ce=h.get(xe).get(X);c[Ce]!==fe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ce,fe),c[Ce]=fe)}function Pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),l={},d={},B=null,V={},m={},c={},x=new WeakMap,b=[],S=null,p=!1,y=null,v=null,M=null,g=null,w=null,f=null,u=null,_=new ke(0,0,0),A=0,E=!1,T=null,R=null,L=null,C=null,D=null,G.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:pe,bindFramebuffer:Se,drawBuffers:I,useProgram:W,setBlending:Q,setMaterial:ce,setFlipSided:ye,setCullFace:se,setLineWidth:_e,setPolygonOffset:be,setScissorTest:de,activeTexture:ae,bindTexture:Te,unbindTexture:H,compressedTexImage2D:Be,compressedTexImage3D:Me,texImage2D:P,texImage3D:J,pixelStorei:ue,getParameter:ve,updateUBOMapping:he,uniformBlockBinding:me,texStorage2D:Ge,texStorage3D:k,texSubImage2D:je,texSubImage3D:we,compressedTexSubImage2D:it,compressedTexSubImage3D:Ie,scissor:Re,viewport:Ee,reset:Pe}}function Vx(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new rt,l=new WeakMap,d=new Set,m,x=new WeakMap,b=new Set,S=new FinalizationRegistry(k=>b.delete(k)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(k,P){return p?new OffscreenCanvas(k,P):Ma("canvas")}function v(k,P,J){let ve=1,ue=Ge(k);if((ue.width>J||ue.height>J)&&(ve=J/Math.max(ue.width,ue.height)),ve<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let Re=Math.floor(ve*ue.width),Ee=Math.floor(ve*ue.height);m===void 0&&(m=y(Re,Ee));let he=P?y(Re,Ee):m;return he.width=Re,he.height=Ee,he.getContext("2d").drawImage(k,0,0,Re,Ee),nt("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Re+"x"+Ee+")."),he}else return"data"in k&&nt("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),k;return k}function M(k){return k.generateMipmaps}function g(k){n.generateMipmap(k)}function w(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function f(k,P,J,ve,ue,Re=!1){if(k!==null){if(n[k]!==void 0)return n[k];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Ee;ve&&(Ee=e.get("EXT_texture_norm16"),Ee||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=P;if(P===n.RED&&(J===n.FLOAT&&(he=n.R32F),J===n.HALF_FLOAT&&(he=n.R16F),J===n.UNSIGNED_BYTE&&(he=n.R8),J===n.UNSIGNED_SHORT&&Ee&&(he=Ee.R16_EXT),J===n.SHORT&&Ee&&(he=Ee.R16_SNORM_EXT)),P===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(he=n.R8UI),J===n.UNSIGNED_SHORT&&(he=n.R16UI),J===n.UNSIGNED_INT&&(he=n.R32UI),J===n.BYTE&&(he=n.R8I),J===n.SHORT&&(he=n.R16I),J===n.INT&&(he=n.R32I)),P===n.RG&&(J===n.FLOAT&&(he=n.RG32F),J===n.HALF_FLOAT&&(he=n.RG16F),J===n.UNSIGNED_BYTE&&(he=n.RG8),J===n.UNSIGNED_SHORT&&Ee&&(he=Ee.RG16_EXT),J===n.SHORT&&Ee&&(he=Ee.RG16_SNORM_EXT)),P===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(he=n.RG8UI),J===n.UNSIGNED_SHORT&&(he=n.RG16UI),J===n.UNSIGNED_INT&&(he=n.RG32UI),J===n.BYTE&&(he=n.RG8I),J===n.SHORT&&(he=n.RG16I),J===n.INT&&(he=n.RG32I)),P===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(he=n.RGB8UI),J===n.UNSIGNED_SHORT&&(he=n.RGB16UI),J===n.UNSIGNED_INT&&(he=n.RGB32UI),J===n.BYTE&&(he=n.RGB8I),J===n.SHORT&&(he=n.RGB16I),J===n.INT&&(he=n.RGB32I)),P===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(he=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(he=n.RGBA16UI),J===n.UNSIGNED_INT&&(he=n.RGBA32UI),J===n.BYTE&&(he=n.RGBA8I),J===n.SHORT&&(he=n.RGBA16I),J===n.INT&&(he=n.RGBA32I)),P===n.RGB&&(J===n.UNSIGNED_SHORT&&Ee&&(he=Ee.RGB16_EXT),J===n.SHORT&&Ee&&(he=Ee.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(he=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(he=n.R11F_G11F_B10F)),P===n.RGBA){let me=Re?wa:gt.getTransfer(ue);J===n.FLOAT&&(he=n.RGBA32F),J===n.HALF_FLOAT&&(he=n.RGBA16F),J===n.UNSIGNED_BYTE&&(he=me===Lt?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&Ee&&(he=Ee.RGBA16_EXT),J===n.SHORT&&Ee&&(he=Ee.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(he=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(he=n.RGB5_A1)}return(he===n.R16F||he===n.R32F||he===n.RG16F||he===n.RG32F||he===n.RGBA16F||he===n.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function u(k,P){let J;return k?P===null||P===$n||P===sr?J=n.DEPTH24_STENCIL8:P===fi?J=n.DEPTH32F_STENCIL8:P===Xr&&(J=n.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===$n||P===sr?J=n.DEPTH_COMPONENT24:P===fi?J=n.DEPTH_COMPONENT32F:P===Xr&&(J=n.DEPTH_COMPONENT16),J}function _(k,P){return M(k)===!0||k.isFramebufferTexture&&k.minFilter!==Pt&&k.minFilter!==rn?Math.log2(Math.max(P.width,P.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?P.mipmaps.length:1}function A(k){let P=new WeakRef(k);i.get(k).__ref=P,b.add(P),S.register(k,P,P)}function E(k){let P=i.get(k).__ref;P!==void 0&&(b.delete(P),S.unregister(P))}function T(k){L(k.target)}function R(k){C(k.target)}function L(k){k.removeEventListener("dispose",T),E(k),F(k),k.isVideoTexture&&l.delete(k),k.isHTMLTexture&&d.delete(k)}function C(k){k.removeEventListener("dispose",R),E(k),z(k)}function D(){for(let k of b){let P=k.deref();P!==void 0&&(P.isRenderTarget===!0?C(P):L(P))}b.clear(),d.clear()}function F(k){let P=i.get(k);if(P.__webglInit===void 0)return;let J=k.source,ve=x.get(J);if(ve){let ue=ve[P.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&O(k),Object.keys(ve).length===0&&x.delete(J)}i.remove(k)}function O(k){let P=i.get(k);n.deleteTexture(P.__webglTexture);let J=k.source,ve=x.get(J);delete ve[P.__cacheKey],a.memory.textures--}function z(k){let P=i.get(k);P.__depthDisposeCallback&&P.__depthDisposeCallback();let J=k.depthTexture;if(J&&J.renderTarget===k&&L(J),k.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(P.__webglFramebuffer[ue]))for(let Re=0;Re<P.__webglFramebuffer[ue].length;Re++)n.deleteFramebuffer(P.__webglFramebuffer[ue][Re]);else n.deleteFramebuffer(P.__webglFramebuffer[ue]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[ue])}else{if(Array.isArray(P.__webglFramebuffer))for(let ue=0;ue<P.__webglFramebuffer.length;ue++)n.deleteFramebuffer(P.__webglFramebuffer[ue]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ue=0;ue<P.__webglColorRenderbuffer.length;ue++)P.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[ue]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let ve=k.textures;for(let ue=0,Re=ve.length;ue<Re;ue++){let Ee=i.get(ve[ue]);Ee.__webglTexture&&(n.deleteTexture(Ee.__webglTexture),a.memory.textures--),i.remove(ve[ue])}i.remove(k)}let N=0;function B(){N=0}function V(){return N}function K(k){N=k}function Z(){let k=N;return k>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,k}function G(k){let P=[];return P.push(k.wrapS),P.push(k.wrapT),P.push(k.wrapR||0),P.push(k.magFilter),P.push(k.minFilter),P.push(k.anisotropy),P.push(k.internalFormat),P.push(k.format),P.push(k.type),P.push(k.generateMipmaps),P.push(k.mipmapsAutoUpdate),P.push(k.premultiplyAlpha),P.push(k.flipY),P.push(k.unpackAlignment),P.push(k.colorSpace),P.join()}function ee(k,P){let J=i.get(k);if(k.isVideoTexture&&it(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&J.__version!==k.version){let ve=k.image;if(ve===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(J,k,P);return}}else k.isExternalTexture&&(J.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+P)}function re(k,P){let J=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&J.__version!==k.version){ce(J,k,P);return}else k.isExternalTexture&&(J.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+P)}function ge(k,P){let J=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&J.__version!==k.version){ce(J,k,P);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+P)}function ie(k,P){let J=i.get(k);if(k.version>0&&J.__version!==k.version){ye(J,k,P);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+P)}let pe={[jo]:n.REPEAT,[ii]:n.CLAMP_TO_EDGE,[qo]:n.MIRRORED_REPEAT},Se={[Pt]:n.NEAREST,[tu]:n.NEAREST_MIPMAP_NEAREST,[za]:n.NEAREST_MIPMAP_LINEAR,[rn]:n.LINEAR,[_c]:n.LINEAR_MIPMAP_NEAREST,[Mi]:n.LINEAR_MIPMAP_LINEAR},I={[ru]:n.NEVER,[Oh]:n.ALWAYS,[au]:n.LESS,[Uh]:n.LEQUAL,[ou]:n.EQUAL,[Fh]:n.GEQUAL,[cu]:n.GREATER,[lu]:n.NOTEQUAL};function W(k,P){if(P.type===fi&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===rn||P.magFilter===_c||P.magFilter===za||P.magFilter===Mi||P.minFilter===rn||P.minFilter===_c||P.minFilter===za||P.minFilter===Mi)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,pe[P.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,pe[P.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,pe[P.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,Se[P.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,Se[P.minFilter]),P.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,I[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Pt||P.minFilter!==za&&P.minFilter!==Mi||P.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(k,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function $(k,P){let J=!1;k.__webglInit===void 0&&(k.__webglInit=!0,P.addEventListener("dispose",T),A(P));let ve=P.source,ue=x.get(ve);ue===void 0&&(ue={},x.set(ve,ue));let Re=G(P);if(Re!==k.__cacheKey){ue[Re]===void 0&&(ue[Re]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ue[Re].usedTimes++;let Ee=ue[k.__cacheKey];Ee!==void 0&&(ue[k.__cacheKey].usedTimes--,Ee.usedTimes===0&&O(P)),k.__cacheKey=Re,k.__webglTexture=ue[Re].texture}return J}function j(k,P,J){return Math.floor(Math.floor(k/J)/P)}function Q(k,P,J,ve){let Re=k.updateRanges;if(Re.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,J,ve,P.data);else{Re.sort((X,xe)=>X.start-xe.start);let Ee=0;for(let X=1;X<Re.length;X++){let xe=Re[Ee],fe=Re[X],De=xe.start+xe.count,Ce=j(fe.start,P.width,4),Le=j(xe.start,P.width,4);fe.start<=De+1&&Ce===Le&&j(fe.start+fe.count-1,P.width,4)===Ce?xe.count=Math.max(xe.count,fe.start+fe.count-xe.start):(++Ee,Re[Ee]=fe)}Re.length=Ee+1;let he=t.getParameter(n.UNPACK_ROW_LENGTH),me=t.getParameter(n.UNPACK_SKIP_PIXELS),Pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let X=0,xe=Re.length;X<xe;X++){let fe=Re[X],De=Math.floor(fe.start/4),Ce=Math.ceil(fe.count/4),Le=De%P.width,$e=Math.floor(De/P.width),mt=Ce,Ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(n.UNPACK_SKIP_ROWS,$e),t.texSubImage2D(n.TEXTURE_2D,0,Le,$e,mt,Ae,J,ve,P.data)}k.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,he),t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function ce(k,P,J){let ve=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(ve=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(ve=n.TEXTURE_3D);let ue=$(k,P),Re=P.source;t.bindTexture(ve,k.__webglTexture,n.TEXTURE0+J);let Ee=i.get(Re);if(Re.version!==Ee.__version||ue===!0){if(t.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let Ae=gt.getPrimaries(gt.workingColorSpace),et=P.colorSpace===_n?null:gt.getPrimaries(P.colorSpace),dt=P.colorSpace===_n||Ae===et?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt)}t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment);let me=v(P.image,!1,s.maxTextureSize);me=Ie(P,me);let Pe=r.convert(P.format,P.colorSpace),X=r.convert(P.type),xe=f(P.internalFormat,Pe,X,P.normalized,P.colorSpace,P.isVideoTexture);W(ve,P);let fe,De=P.mipmaps,Ce=P.isVideoTexture!==!0,Le=Ee.__version===void 0||ue===!0,$e=Re.dataReady,mt=_(P,me);if(P.isDepthTexture)xe=u(P.format===os,P.type),Le&&(Ce?t.texStorage2D(n.TEXTURE_2D,1,xe,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,xe,me.width,me.height,0,Pe,X,null));else if(P.isDataTexture)if(De.length>0){Ce&&Le&&t.texStorage2D(n.TEXTURE_2D,mt,xe,De[0].width,De[0].height);for(let Ae=0,et=De.length;Ae<et;Ae++)fe=De[Ae],Ce?$e&&t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,fe.width,fe.height,Pe,X,fe.data):t.texImage2D(n.TEXTURE_2D,Ae,xe,fe.width,fe.height,0,Pe,X,fe.data);P.generateMipmaps=!1}else Ce?(Le&&t.texStorage2D(n.TEXTURE_2D,mt,xe,me.width,me.height),$e&&Q(P,me,Pe,X)):t.texImage2D(n.TEXTURE_2D,0,xe,me.width,me.height,0,Pe,X,me.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Ce&&Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,mt,xe,De[0].width,De[0].height,me.depth);for(let Ae=0,et=De.length;Ae<et;Ae++)if(fe=De[Ae],P.format!==Qn)if(Pe!==null)if(Ce){if($e)if(P.layerUpdates.size>0){let dt=Wh(fe.width,fe.height,P.format,P.type);for(let Fe of P.layerUpdates){let Ut=fe.data.subarray(Fe*dt/fe.data.BYTES_PER_ELEMENT,(Fe+1)*dt/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ae,0,0,Fe,fe.width,fe.height,1,Pe,Ut)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ae,0,0,0,fe.width,fe.height,me.depth,Pe,fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ae,xe,fe.width,fe.height,me.depth,0,fe.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?$e&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ae,0,0,0,fe.width,fe.height,me.depth,Pe,X,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ae,xe,fe.width,fe.height,me.depth,0,Pe,X,fe.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{Ce&&Le&&t.texStorage2D(n.TEXTURE_2D,mt,xe,De[0].width,De[0].height);for(let Ae=0,et=De.length;Ae<et;Ae++)fe=De[Ae],P.format!==Qn?Pe!==null?Ce?$e&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ae,0,0,fe.width,fe.height,Pe,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,Ae,xe,fe.width,fe.height,0,fe.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?$e&&t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,fe.width,fe.height,Pe,X,fe.data):t.texImage2D(n.TEXTURE_2D,Ae,xe,fe.width,fe.height,0,Pe,X,fe.data)}else if(P.isDataArrayTexture)if(Ce){if(Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,mt,xe,me.width,me.height,me.depth),$e)if(P.layerUpdates.size>0){let Ae=Wh(me.width,me.height,P.format,P.type);for(let et of P.layerUpdates){let dt=me.data.subarray(et*Ae/me.data.BYTES_PER_ELEMENT,(et+1)*Ae/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,me.width,me.height,1,Pe,X,dt)}P.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Pe,X,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,xe,me.width,me.height,me.depth,0,Pe,X,me.data);else if(P.isData3DTexture)Ce?(Le&&t.texStorage3D(n.TEXTURE_3D,mt,xe,me.width,me.height,me.depth),$e&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Pe,X,me.data)):t.texImage3D(n.TEXTURE_3D,0,xe,me.width,me.height,me.depth,0,Pe,X,me.data);else if(P.isFramebufferTexture){if(Le)if(Ce)t.texStorage2D(n.TEXTURE_2D,mt,xe,me.width,me.height);else{let Ae=me.width,et=me.height;for(let dt=0;dt<mt;dt++)t.texImage2D(n.TEXTURE_2D,dt,xe,Ae,et,0,Pe,X,null),Ae>>=1,et>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in n){let Ae=n.canvas;if(Ae.hasAttribute("layoutsubtree")||Ae.setAttribute("layoutsubtree","true"),me.parentNode!==Ae){Ae.appendChild(me),d.add(P),Ae.onpaint=et=>{let dt=et.changedElements;for(let Fe of d)dt.includes(Fe.image)&&(Fe.needsUpdate=!0)},Ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,me);else{let dt=n.RGBA,Fe=n.RGBA,Ut=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,dt,Fe,Ut,me)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(De.length>0){if(Ce&&Le){let Ae=Ge(De[0]);t.texStorage2D(n.TEXTURE_2D,mt,xe,Ae.width,Ae.height)}for(let Ae=0,et=De.length;Ae<et;Ae++)fe=De[Ae],Ce?$e&&t.texSubImage2D(n.TEXTURE_2D,Ae,0,0,Pe,X,fe):t.texImage2D(n.TEXTURE_2D,Ae,xe,Pe,X,fe);P.generateMipmaps=!1}else if(Ce){if(Le){let Ae=Ge(me);t.texStorage2D(n.TEXTURE_2D,mt,xe,Ae.width,Ae.height)}$e&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Pe,X,me)}else t.texImage2D(n.TEXTURE_2D,0,xe,Pe,X,me);M(P)&&P.mipmapsAutoUpdate===!0&&g(ve),Ee.__version=Re.version,P.onUpdate&&P.onUpdate(P)}k.__version=P.version}function ye(k,P,J){if(P.image.length!==6)return;let ve=$(k,P),ue=P.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+J);let Re=i.get(ue);if(ue.version!==Re.__version||ve===!0){t.activeTexture(n.TEXTURE0+J);let Ee=gt.getPrimaries(gt.workingColorSpace),he=P.colorSpace===_n?null:gt.getPrimaries(P.colorSpace),me=P.colorSpace===_n||Ee===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let Pe=P.isCompressedTexture||P.image[0].isCompressedTexture,X=P.image[0]&&P.image[0].isDataTexture,xe=[];for(let Fe=0;Fe<6;Fe++)!Pe&&!X?xe[Fe]=v(P.image[Fe],!0,s.maxCubemapSize):xe[Fe]=X?P.image[Fe].image:P.image[Fe],xe[Fe]=Ie(P,xe[Fe]);let fe=xe[0],De=r.convert(P.format,P.colorSpace),Ce=r.convert(P.type),Le=f(P.internalFormat,De,Ce,P.normalized,P.colorSpace),$e=P.isVideoTexture!==!0,mt=Re.__version===void 0||ve===!0,Ae=ue.dataReady,et=_(P,fe);W(n.TEXTURE_CUBE_MAP,P);let dt;if(P.isDepthTexture){if(Le=u(P.format===os,P.type),mt)if($e)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Le,fe.width,fe.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Le,fe.width,fe.height,0,De,Ce,null)}else if(Pe){$e&&mt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,et,Le,fe.width,fe.height);for(let Fe=0;Fe<6;Fe++){dt=xe[Fe].mipmaps;for(let Ut=0;Ut<dt.length;Ut++){let mn=dt[Ut];P.format!==Qn?De!==null?$e?Ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ut,0,0,mn.width,mn.height,De,mn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ut,Le,mn.width,mn.height,0,mn.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ut,0,0,mn.width,mn.height,De,Ce,mn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ut,Le,mn.width,mn.height,0,De,Ce,mn.data)}}}else{if(dt=P.mipmaps,$e&&mt){dt.length>0&&et++;let Fe=Ge(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,et,Le,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(X){$e?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,xe[Fe].width,xe[Fe].height,De,Ce,xe[Fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Le,xe[Fe].width,xe[Fe].height,0,De,Ce,xe[Fe].data);for(let Ut=0;Ut<dt.length;Ut++){let xs=dt[Ut].image[Fe].image;$e?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ut+1,0,0,xs.width,xs.height,De,Ce,xs.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ut+1,Le,xs.width,xs.height,0,De,Ce,xs.data)}}else{$e?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,De,Ce,xe[Fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Le,De,Ce,xe[Fe]);for(let Ut=0;Ut<dt.length;Ut++){let mn=dt[Ut];$e?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ut+1,0,0,De,Ce,mn.image[Fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Ut+1,Le,De,Ce,mn.image[Fe])}}}M(P)&&P.mipmapsAutoUpdate===!0&&g(n.TEXTURE_CUBE_MAP),Re.__version=ue.version,P.onUpdate&&P.onUpdate(P)}k.__version=P.version}function se(k,P,J,ve,ue,Re){let Ee=r.convert(J.format,J.colorSpace),he=r.convert(J.type),me=f(J.internalFormat,Ee,he,J.normalized,J.colorSpace),Pe=i.get(P),X=i.get(J);if(X.__renderTarget=P,!Pe.__hasExternalTextures){let xe=Math.max(1,P.width>>Re),fe=Math.max(1,P.height>>Re);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,Re,me,xe,fe,P.depth,0,Ee,he,null):t.texImage2D(ue,Re,me,xe,fe,0,Ee,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,k),we(P)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,ue,X.__webglTexture,0,je(P)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ve,ue,X.__webglTexture,Re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(k,P,J){if(n.bindRenderbuffer(n.RENDERBUFFER,k),P.depthBuffer){let ve=P.depthTexture,ue=ve&&ve.isDepthTexture?ve.type:null,Re=u(P.stencilBuffer,ue),Ee=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;we(P)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je(P),Re,P.width,P.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,je(P),Re,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Re,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,k)}else{let ve=P.textures;for(let ue=0;ue<ve.length;ue++){let Re=ve[ue],Ee=r.convert(Re.format,Re.colorSpace),he=r.convert(Re.type),me=f(Re.internalFormat,Ee,he,Re.normalized,Re.colorSpace);we(P)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je(P),me,P.width,P.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,je(P),me,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,me,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(k,P,J){let ve=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,k),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=i.get(P.depthTexture);ue.__renderTarget=P;let Re=ve?P.depthTexture.image[0]:P.depthTexture.image;(!ue.__webglTexture||Re.width!==P.width||Re.height!==P.height)&&(Re.width=P.width,Re.height=P.height,P.depthTexture.needsUpdate=!0),ve?ie(P.depthTexture,0):ee(P.depthTexture,0);let Ee=ue.__webglTexture,he=je(P),me=ve?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,Pe=P.depthTexture.format===os?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(P.depthTexture.format===es)we(P)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pe,me,Ee,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,Pe,me,Ee,0);else if(P.depthTexture.format===os)we(P)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pe,me,Ee,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,Pe,me,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(k){let P=i.get(k),J=k.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==k.depthTexture){let ve=k.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),ve){let ue=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,ve.removeEventListener("dispose",ue)};ve.addEventListener("dispose",ue),P.__depthDisposeCallback=ue}P.__boundDepthTexture=ve}if(k.depthTexture&&!P.__autoAllocateDepthBuffer)if(J)for(let ve=0;ve<6;ve++)be(P.__webglFramebuffer[ve],k,ve);else k.texture.mipmaps.length>0?be(P.__webglFramebuffer[0],k,0):be(P.__webglFramebuffer,k,0);else if(J){P.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[ve]),P.__webglDepthbuffer[ve]===void 0)P.__webglDepthbuffer[ve]=n.createRenderbuffer(),_e(P.__webglDepthbuffer[ve],k,!1);else{let ue=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=P.__webglDepthbuffer[ve];n.bindRenderbuffer(n.RENDERBUFFER,Re),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Re)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),_e(P.__webglDepthbuffer,k,!1);else{let ue=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Re),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(k,P,J){let ve=i.get(k);P!==void 0&&se(ve.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&de(k)}function Te(k){let P=k.texture,J=i.get(k),ve=i.get(P);k.addEventListener("dispose",R),A(k);let ue=k.textures,Re=k.isWebGLCubeRenderTarget===!0,Ee=ue.length>1;if(Ee||(ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture()),ve.__version=P.version,a.memory.textures++),Re){J.__webglFramebuffer=[];for(let he=0;he<6;he++)if(P.mipmaps.length>0){J.__webglFramebuffer[he]=[];for(let me=0;me<P.mipmaps.length;me++)J.__webglFramebuffer[he][me]=n.createFramebuffer()}else J.__webglFramebuffer[he]=n.createFramebuffer()}else{if(P.mipmaps.length>0){J.__webglFramebuffer=[];for(let he=0;he<P.mipmaps.length;he++)J.__webglFramebuffer[he]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let he=0,me=ue.length;he<me;he++){let Pe=i.get(ue[he]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(k.samples>0&&we(k)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let he=0;he<ue.length;he++){let me=ue[he];J.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[he]);let Pe=r.convert(me.format,me.colorSpace),X=r.convert(me.type),xe=f(me.internalFormat,Pe,X,me.normalized,me.colorSpace,k.isXRRenderTarget===!0),fe=je(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,xe,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,J.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),_e(J.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Re){t.bindTexture(n.TEXTURE_CUBE_MAP,ve.__webglTexture),W(n.TEXTURE_CUBE_MAP,P);for(let he=0;he<6;he++)if(P.mipmaps.length>0)for(let me=0;me<P.mipmaps.length;me++)se(J.__webglFramebuffer[he][me],k,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,me);else se(J.__webglFramebuffer[he],k,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);M(P)?g(n.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let he=0,me=ue.length;he<me;he++){let Pe=ue[he],X=i.get(Pe),xe=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(xe=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,X.__webglTexture),W(xe,Pe),se(J.__webglFramebuffer,k,Pe,n.COLOR_ATTACHMENT0+he,xe,0),M(Pe)&&g(xe)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(he=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,ve.__webglTexture),W(he,P),P.mipmaps.length>0)for(let me=0;me<P.mipmaps.length;me++)se(J.__webglFramebuffer[me],k,P,n.COLOR_ATTACHMENT0,he,me);else se(J.__webglFramebuffer,k,P,n.COLOR_ATTACHMENT0,he,0);M(P)?g(he):P.mipmaps.length>0&&n.texParameteri(he,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&de(k)}function H(k){let P=k.textures;for(let J=0,ve=P.length;J<ve;J++){let ue=P[J];if(M(ue)&&ue.mipmapsAutoUpdate===!0){let Re=w(k),Ee=i.get(ue).__webglTexture;t.bindTexture(Re,Ee),g(Re),t.unbindTexture()}}}let Be=[];function Me(k){if(k.samples>0){if(we(k)===!1){let P=k.textures,J=k.width,ve=k.height,ue=n.COLOR_BUFFER_BIT,Re=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(k),he=P.length>1;if(he)for(let Pe=0;Pe<P.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Pe=0;Pe<P.length;Pe++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Pe]);let X=i.get(P[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,X,0)}n.blitFramebuffer(0,0,J,ve,0,0,J,ve,ue,n.NEAREST),c===!0&&(Be.length=0,Be.push(n.COLOR_ATTACHMENT0+Pe),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Be.push(Re),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let Pe=0;Pe<P.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Pe]);let X=i.get(P[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,X,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&c){let P=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function je(k){return Math.min(s.maxSamples,k.samples)}function we(k){let P=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function it(k){let P=a.render.frame;l.get(k)!==P&&(l.set(k,P),k.update())}function Ie(k,P){let J=k.colorSpace,ve=k.format,ue=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||J!==ts&&J!==_n&&(gt.getTransfer(J)===Lt?(ve!==Qn||ue!==ln)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",J)),P}function Ge(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(h.width=k.naturalWidth||k.width,h.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(h.width=k.displayWidth,h.height=k.displayHeight):(h.width=k.width,h.height=k.height),h}this.allocateTextureUnit=Z,this.resetTextureUnits=B,this.getTextureUnits=V,this.setTextureUnits=K,this.setTexture2D=ee,this.setTexture2DArray=re,this.setTexture3D=ge,this.setTextureCube=ie,this.rebindTextures=ae,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=se,this.useMultisampledRTT=we,this.dispose=D}function Wx(n,e){function t(i,s=_n){let r,a=gt.getTransfer(s);if(i===ln)return n.UNSIGNED_BYTE;if(i===vc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Lh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ph)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ch)return n.BYTE;if(i===Ih)return n.SHORT;if(i===Xr)return n.UNSIGNED_SHORT;if(i===bc)return n.INT;if(i===$n)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===Si)return n.HALF_FLOAT;if(i===Dh)return n.ALPHA;if(i===Nh)return n.RGB;if(i===Qn)return n.RGBA;if(i===es)return n.DEPTH_COMPONENT;if(i===os)return n.DEPTH_STENCIL;if(i===rr)return n.RED;if(i===Mc)return n.RED_INTEGER;if(i===Ps)return n.RG;if(i===Sc)return n.RG_INTEGER;if(i===Ac)return n.RGBA_INTEGER;if(i===Ba||i===Ga||i===Ha||i===Va)if(a===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ec||i===Tc||i===Rc||i===Cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ic||i===Lc||i===Pc||i===Dc||i===Nc||i===Wa||i===Uc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ic||i===Lc)return a===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Pc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dc)return r.COMPRESSED_R11_EAC;if(i===Nc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Wa)return r.COMPRESSED_RG11_EAC;if(i===Uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fc||i===Oc||i===kc||i===zc||i===Bc||i===Gc||i===Hc||i===Vc||i===Wc||i===Xc||i===jc||i===qc||i===Yc||i===Zc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Kc||i===$c||i===Qc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Kc)return a===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jc||i===el||i===Xa||i===tl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Jc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===sr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jx=`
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

}`,rf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new La(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new en({vertexShader:Xx,fragmentShader:jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},af=class extends Di{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,l=null,d=null,m=null,x=null,b=null,S=typeof XRWebGLBinding<"u",p=new rf,y={},v=t.getContextAttributes(),M=null,g=null,w=[],f=[],u=new rt,_=null,A=null,E=new Hn;E.viewport=new wt;let T=new Hn;T.viewport=new wt;let R=[E,T],L=new pc,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ee=w[G];return ee===void 0&&(ee=new zr,w[G]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(G){let ee=w[G];return ee===void 0&&(ee=new zr,w[G]=ee),ee.getGripSpace()},this.getHand=function(G){let ee=w[G];return ee===void 0&&(ee=new zr,w[G]=ee),ee.getHandSpace()};function F(G){let ee=f.indexOf(G.inputSource);if(ee===-1)return;let re=w[ee];re!==void 0&&(re.update(G.inputSource,G.frame,h||a),re.dispatchEvent({type:G.type,data:G.inputSource}))}function O(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",z);for(let G=0;G<w.length;G++){let ee=f[G];ee!==null&&(f[G]=null,w[G].disconnect(ee))}C=null,D=null,p.reset();for(let G in y)delete y[G];if(e.setRenderTarget(M),x=null,m=null,d=null,s=null,g=null,Z.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(u.width,u.height,!1),A!==null){let G=A.camera;G.fov=A.fov,G.zoom=A.zoom,G.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(G){h=G},this.getBaseLayer=function(){return m!==null?m:x},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",O),s.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(u),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,ge=null,ie=null;v.depth&&(ie=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=v.stencil?os:es,ge=v.stencil?sr:$n);let pe={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};d=this.getBinding(),m=d.createProjectionLayer(pe),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),g=new On(m.textureWidth,m.textureHeight,{format:Qn,type:ln,depthTexture:new vi(m.textureWidth,m.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),g=new On(x.framebufferWidth,x.framebufferHeight,{format:Qn,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),Z.setContext(s),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(G){for(let ee=0;ee<G.removed.length;ee++){let re=G.removed[ee],ge=f.indexOf(re);ge>=0&&(f[ge]=null,w[ge].disconnect(re))}for(let ee=0;ee<G.added.length;ee++){let re=G.added[ee],ge=f.indexOf(re);if(ge===-1){for(let pe=0;pe<w.length;pe++)if(pe>=f.length){f.push(re),ge=pe;break}else if(f[pe]===null){f[pe]=re,ge=pe;break}if(ge===-1)break}let ie=w[ge];ie&&ie.connect(re)}}function N(G,ee){ee===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ee.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let ee=G.near,re=G.far;p.texture!==null&&(p.depthNear>0&&(ee=p.depthNear),p.depthFar>0&&(re=p.depthFar)),L.near=T.near=E.near=ee,L.far=T.far=E.far=re,(C!==L.near||D!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),C=L.near,D=L.far),L.layers.mask=G.layers.mask|6,E.layers.mask=L.layers.mask&-5,T.layers.mask=L.layers.mask&-3;let ge=G.parent,ie=L.cameras;N(L,ge);for(let pe=0;pe<ie.length;pe++)N(ie[pe],ge);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&G.isPerspectiveCamera&&(A={camera:G,fov:G.fov,zoom:G.zoom}),B(G,L,ge)};function B(G,ee,re){re===null?G.matrix.copy(ee.matrixWorld):(G.matrix.copy(re.matrixWorld),G.matrix.invert(),G.matrix.multiply(ee.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ee.projectionMatrix),G.projectionMatrixInverse.copy(ee.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Zo*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(m===null&&x===null))return c},this.setFoveation=function(G){c=G,m!==null&&(m.fixedFoveation=G),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=G)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(G){return y[G]};let V=null;function K(G,ee){if(l=ee.getViewerPose(h||a),b=ee,l!==null){let re=l.views;x!==null&&(e.setRenderTargetFramebuffer(g,x.framebuffer),e.setRenderTarget(g));let ge=!1;re.length!==L.cameras.length&&(L.cameras.length=0,ge=!0);for(let I=0;I<re.length;I++){let W=re[I],$=null;if(x!==null)$=x.getViewport(W);else{let Q=d.getViewSubImage(m,W);$=Q.viewport,I===0&&(e.setRenderTargetTextures(g,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(g))}let j=R[I];j===void 0&&(j=new Hn,j.layers.enable(I),j.viewport=new wt,R[I]=j),j.matrix.fromArray(W.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(W.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set($.x,$.y,$.width,$.height),I===0&&(L.matrix.copy(j.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ge===!0&&L.cameras.push(j)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=i.getBinding();let I=d.getDepthInformation(re[0]);I&&I.isValid&&I.texture&&p.init(I,s.renderState)}if(ie&&ie.includes("camera-access")&&S){e.state.unbindTexture(),d=i.getBinding();for(let I=0;I<re.length;I++){let W=re[I].camera;if(W){let $=y[W];$||($=new La,y[W]=$);let j=d.getCameraImage(W);$.sourceTexture=j}}}}for(let re=0;re<w.length;re++){let ge=f[re],ie=w[re];ge!==null&&ie!==void 0&&ie.update(ge,ee,h||a)}V&&V(G,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),b=null}let Z=new Gu;Z.setAnimationLoop(K),this.setAnimationLoop=function(G){V=G},this.dispose=function(){}}},qx=new yt,$u=new ot;$u.set(-1,0,0,0,1,0,0,0,1);function Yx(n,e){function t(p,y){p.matrixAutoUpdate===!0&&p.updateMatrix(),y.value.copy(p.matrix)}function i(p,y){y.color.getRGB(p.fogColor.value,Gh(n)),y.isFog?(p.fogNear.value=y.near,p.fogFar.value=y.far):y.isFogExp2&&(p.fogDensity.value=y.density)}function s(p,y,v,M,g){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?r(p,y):y.isMeshLambertMaterial?(r(p,y),y.envMap&&(p.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(r(p,y),d(p,y)):y.isMeshPhongMaterial?(r(p,y),l(p,y),y.envMap&&(p.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(r(p,y),m(p,y),y.isMeshPhysicalMaterial&&x(p,y,g)):y.isMeshMatcapMaterial?(r(p,y),b(p,y)):y.isMeshDepthMaterial?r(p,y):y.isMeshDistanceMaterial?(r(p,y),S(p,y)):y.isMeshNormalMaterial?r(p,y):y.isLineBasicMaterial?(a(p,y),y.isLineDashedMaterial&&o(p,y)):y.isPointsMaterial?c(p,y,v,M):y.isSpriteMaterial?h(p,y):y.isShadowMaterial?(p.color.value.copy(y.color),p.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(p,y){p.opacity.value=y.opacity,y.color&&p.diffuse.value.copy(y.color),y.emissive&&p.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(p.map.value=y.map,t(y.map,p.mapTransform)),y.alphaMap&&(p.alphaMap.value=y.alphaMap,t(y.alphaMap,p.alphaMapTransform)),y.bumpMap&&(p.bumpMap.value=y.bumpMap,t(y.bumpMap,p.bumpMapTransform),p.bumpScale.value=y.bumpScale,y.side===zn&&(p.bumpScale.value*=-1)),y.normalMap&&(p.normalMap.value=y.normalMap,t(y.normalMap,p.normalMapTransform),p.normalScale.value.copy(y.normalScale),y.side===zn&&p.normalScale.value.negate()),y.displacementMap&&(p.displacementMap.value=y.displacementMap,t(y.displacementMap,p.displacementMapTransform),p.displacementScale.value=y.displacementScale,p.displacementBias.value=y.displacementBias),y.emissiveMap&&(p.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,p.emissiveMapTransform)),y.specularMap&&(p.specularMap.value=y.specularMap,t(y.specularMap,p.specularMapTransform)),y.alphaTest>0&&(p.alphaTest.value=y.alphaTest);let v=e.get(y),M=v.envMap,g=v.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(qx.makeRotationFromEuler(g)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply($u),p.reflectivity.value=y.reflectivity,p.ior.value=y.ior,p.refractionRatio.value=y.refractionRatio),y.lightMap&&(p.lightMap.value=y.lightMap,p.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,p.lightMapTransform)),y.aoMap&&(p.aoMap.value=y.aoMap,p.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,p.aoMapTransform))}function a(p,y){p.diffuse.value.copy(y.color),p.opacity.value=y.opacity,y.map&&(p.map.value=y.map,t(y.map,p.mapTransform))}function o(p,y){p.dashSize.value=y.dashSize,p.totalSize.value=y.dashSize+y.gapSize,p.scale.value=y.scale}function c(p,y,v,M){p.diffuse.value.copy(y.color),p.opacity.value=y.opacity,p.size.value=y.size*v,p.scale.value=M*.5,y.map&&(p.map.value=y.map,t(y.map,p.uvTransform)),y.alphaMap&&(p.alphaMap.value=y.alphaMap,t(y.alphaMap,p.alphaMapTransform)),y.alphaTest>0&&(p.alphaTest.value=y.alphaTest)}function h(p,y){p.diffuse.value.copy(y.color),p.opacity.value=y.opacity,p.rotation.value=y.rotation,y.map&&(p.map.value=y.map,t(y.map,p.mapTransform)),y.alphaMap&&(p.alphaMap.value=y.alphaMap,t(y.alphaMap,p.alphaMapTransform)),y.alphaTest>0&&(p.alphaTest.value=y.alphaTest)}function l(p,y){p.specular.value.copy(y.specular),p.shininess.value=Math.max(y.shininess,1e-4)}function d(p,y){y.gradientMap&&(p.gradientMap.value=y.gradientMap)}function m(p,y){p.metalness.value=y.metalness,y.metalnessMap&&(p.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,p.metalnessMapTransform)),p.roughness.value=y.roughness,y.roughnessMap&&(p.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,p.roughnessMapTransform)),y.envMap&&(p.envMapIntensity.value=y.envMapIntensity)}function x(p,y,v){p.ior.value=y.ior,y.diffuseRoughness>0&&(p.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),y.sheen>0&&(p.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),p.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(p.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,p.sheenColorMapTransform)),y.sheenRoughnessMap&&(p.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,p.sheenRoughnessMapTransform))),y.clearcoat>0&&(p.clearcoat.value=y.clearcoat,p.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(p.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,p.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(p.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===zn&&p.clearcoatNormalScale.value.negate())),y.dispersion>0&&(p.dispersion.value=y.dispersion),y.retroreflectivity>0&&(p.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(p.iridescence.value=y.iridescence,p.iridescenceIOR.value=y.iridescenceIOR,p.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(p.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,p.iridescenceMapTransform)),y.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),y.transmission>0&&(p.transmission.value=y.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),y.transmissionMap&&(p.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,p.transmissionMapTransform)),p.thickness.value=y.thickness,y.thicknessMap&&(p.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=y.attenuationDistance,p.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(p.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(p.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=y.specularIntensity,p.specularColor.value.copy(y.specularColor),y.specularColorMap&&(p.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,p.specularColorMapTransform)),y.specularIntensityMap&&(p.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,p.specularIntensityMapTransform))}function b(p,y){y.matcap&&(p.matcap.value=y.matcap)}function S(p,y){let v=e.get(y).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Zx(n,e,t,i){let s={},r={};function a(v,M){let g=M.program;i.uniformBlockBinding(v,g,s[v.id])}function o(v,M){let g=s[v.id];g===void 0&&(b(v),g=c(v),s[v.id]=g,v.addEventListener("dispose",p));let w=M.program;i.updateUBOMapping(v,w);let f=e.render.frame;r[v.id]!==f&&(h(v),r[v.id]=f)}function c(v){let M=n.createBuffer(),g=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,g,w),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function h(v){let M=s[v.id],g=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let f=0,u=g.length;f<u;f++){let _=g[f];if(Array.isArray(_))for(let A=0,E=_.length;A<E;A++)l(_[A],f,A,w);else l(_,f,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function l(v,M,g,w){if(m(v,M,g,w)===!0){let f=v.__offset,u=v.value;if(Array.isArray(u)){let _=0;for(let A=0;A<u.length;A++){let E=u[A],T=S(E,!0);d(E,v.__data,_),_+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else d(u,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,f,v.__data)}}function d(v,M,g){typeof v=="number"||typeof v=="boolean"?M[g]=v:v.isMatrix3?(M[g]=v.elements[0],M[g+1]=v.elements[1],M[g+2]=v.elements[2],M[g+3]=0,M[g+4]=v.elements[3],M[g+5]=v.elements[4],M[g+6]=v.elements[5],M[g+7]=0,M[g+8]=v.elements[6],M[g+9]=v.elements[7],M[g+10]=v.elements[8],M[g+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-g),g):v.toArray(M,g)}function m(v,M,g,w){let f=v.value,u=M+"_"+g;if(Array.isArray(f)){w[u]===void 0&&(w[u]=[]);let _=w[u],A=!1;for(let E=0;E<f.length;E++)x(f[E],_,E)===!0&&(A=!0);return A}return x(f,w,u)}function x(v,M,g){if(M[g]===void 0)return typeof v=="number"||typeof v=="boolean"?M[g]=v:ArrayBuffer.isView(v)?M[g]=v.slice():M[g]=v.clone(),!0;{let w=M[g];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return M[g]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function b(v){let M=v.uniforms,g=0,w=16;for(let u=0,_=M.length;u<_;u++){let A=Array.isArray(M[u])?M[u]:[M[u]];for(let E=0,T=A.length;E<T;E++){let R=A[E],L=Array.isArray(R.value)?R.value:[R.value],C=Array.isArray(M[u])||Array.isArray(R.value),D=g;for(let O=0,z=L.length;O<z;O++){let N=L[O],B=S(N,C),V=g%w,K=V%B.boundary,Z=V+K;g+=K,Z!==0&&w-Z<B.storage&&(g+=w-Z),O===0&&(D=g),g+=B.storage}let F=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new F((g-D)/Float32Array.BYTES_PER_ELEMENT),R.__offset=D}}let f=g%w;return f>0&&(g+=w-f),v.__size=g,v.__cache={},this}function S(v,M){let g={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(g.boundary=4,g.storage=4):v.isVector2?(g.boundary=8,g.storage=8):v.isVector3||v.isColor?(g.boundary=16,g.storage=12):v.isVector4?(g.boundary=16,g.storage=16):v.isMatrix3?(g.boundary=16,g.storage=48):v.isMatrix4?(g.boundary=16,g.storage=64):v.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(g.boundary=16,g.storage=v.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(g.boundary=16,g.storage=Math.ceil(g.storage/16)*16),g}function p(v){let M=v.target;M.removeEventListener("dispose",p),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function y(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:y}}var Kx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function $x(){return Oi===null&&(Oi=new Ni(Kx,16,16,Ps,Si),Oi.name="DFG_LUT",Oi.minFilter=rn,Oi.magFilter=rn,Oi.wrapS=ii,Oi.wrapT=ii,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var qr=class{constructor(e={}){let{canvas:t=fu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:m=!1,outputBufferType:x=ln}=e;this.isWebGLRenderer=!0;let b;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=i.getContextAttributes().alpha}else b=a;let S=x,p=new Set([Ac,Sc,Mc]),y=new Set([ln,$n,Xr,sr,vc,wc]),v=new Uint32Array(4),M=new Int32Array(4),g={textures:[],min:[],max:[],resolution:[]},w=null,f=null,u=[],_=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,T=!1,R=null,L=null,C=null,D=null;this._outputColorSpace=Yn;let F=0,O=0,z=null,N=-1,B=null,V=new wt,K=new wt,Z=null,G=new ke(0),ee=0,re=t.width,ge=t.height,ie=1,pe=null,Se=null,I=new wt(0,0,re,ge),W=new wt(0,0,re,ge),$=!1,j=new Es,Q=new Jo,ce=!1,ye=!1,se=new yt,_e=new Y,be=new wt,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function Te(){return z===null?ie:1}let H=i;function Be(U,q){return t.getContext(U,q)}let Me,je,we,it,Ie,Ge,k,P,J,ve,ue,Re,Ee,he,me,Pe,X,xe,fe,De,Ce,Le,$e;try{let U={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",dt,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),H===null){let q="webgl2";if(H=Be(q,U),H===null)throw Be(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}mt()}catch(U){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),st("WebGLRenderer: "+U.message),U}function mt(){Me=new cg(H),Me.init(),Ce=new Wx(H,Me),je=new $2(H,Me,e,Ce),we=new Hx(H,Me),je.reversedDepthBuffer&&m&&we.buffers.depth.setReversed(!0),L=H.createFramebuffer(),C=H.createFramebuffer(),D=H.createFramebuffer(),it=new fg(H),Ie=new Rx,Ge=new Vx(H,Me,we,Ie,je,Ce,it),k=new og(E),P=new u1(H),Le=new Z2(H,P),J=new lg(H,P,it,Le),ve=new ug(H,J,P,Le,it),xe=new dg(H,je,Ge),me=new Q2(Ie),ue=new Tx(E,k,Me,je,Le,me),Re=new Yx(E,Ie),Ee=new Ix,he=new Fx(Me),X=new Y2(E,k,we,ve,b,c),Pe=new Gx(E,ve,je),$e=new Zx(H,it,je,we),fe=new K2(H,Me,it),De=new hg(H,Me,it),it.programs=ue.programs,E.capabilities=je,E.extensions=Me,E.properties=Ie,E.renderLists=Ee,E.shadowMap=Pe,E.state=we,E.info=it}S!==ln&&(A=new mg(S,t.width,t.height,o,s,r));let Ae=new af(E,H);this.xr=Ae,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let U=Me.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Me.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(U){U!==void 0&&(ie=U,this.setSize(re,ge,!1))},this.getSize=function(U){return U.set(re,ge)},this.setSize=function(U,q,le=!0){if(Ae.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}re=U,ge=q,t.width=Math.floor(U*ie),t.height=Math.floor(q*ie),le===!0&&(t.style.width=U+"px",t.style.height=q+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,U,q)},this.getDrawingBufferSize=function(U){return U.set(re*ie,ge*ie).floor()},this.setDrawingBufferSize=function(U,q,le){re=U,ge=q,ie=le,t.width=Math.floor(U*le),t.height=Math.floor(q*le),this.setViewport(0,0,U,q)},this.setEffects=function(U){if(S===ln){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let q=0;q<U.length;q++)if(U[q].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(V)},this.getViewport=function(U){return U.copy(I)},this.setViewport=function(U,q,le,te){U.isVector4?I.set(U.x,U.y,U.z,U.w):I.set(U,q,le,te),we.viewport(V.copy(I).multiplyScalar(Te()).round())},this.getScissor=function(U){return U.copy(W)},this.setScissor=function(U,q,le,te){U.isVector4?W.set(U.x,U.y,U.z,U.w):W.set(U,q,le,te),we.scissor(K.copy(W).multiplyScalar(Te()).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(U){we.setScissorTest($=U)},this.setOpaqueSort=function(U){pe=U},this.setTransparentSort=function(U){Se=U},this.getClearColor=function(U){return U.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(U=!0,q=!0,le=!0){let te=0;if(U){let ne=!1;if(z!==null){let Ue=z.texture.format;ne=p.has(Ue)}if(ne){let Ue=z.texture.type,qe=y.has(Ue),Ne=X.getClearColor(),ze=X.getClearAlpha(),Ke=Ne.r,lt=Ne.g,bt=Ne.b;qe?(v[0]=Ke,v[1]=lt,v[2]=bt,v[3]=ze,H.clearBufferuiv(H.COLOR,0,v)):(M[0]=Ke,M[1]=lt,M[2]=bt,M[3]=ze,H.clearBufferiv(H.COLOR,0,M))}else te|=H.COLOR_BUFFER_BIT}q&&(te|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(te|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&H.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),R=U},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),X.dispose(),Ee.dispose(),he.dispose(),Ge.dispose(),Ie.dispose(),k.dispose(),ve.dispose(),J.dispose(),Le.dispose(),$e.dispose(),ue.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Qf),Ae.removeEventListener("sessionend",Jf),Hs.stop()};function et(U){U.preventDefault(),zh("WebGLRenderer: Context Lost."),T=!0}function dt(){zh("WebGLRenderer: Context Restored."),T=!1;let U=it.autoReset,q=Pe.enabled,le=Pe.autoUpdate,te=Pe.needsUpdate,ne=Pe.type;mt(),it.autoReset=U,Pe.enabled=q,Pe.autoUpdate=le,Pe.needsUpdate=te,Pe.type=ne}function Fe(U){st("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Ut(U){let q=U.target;q.removeEventListener("dispose",Ut),mn(q)}function mn(U){xs(U),Ie.remove(U)}function xs(U){let q=Ie.get(U).programs;q!==void 0&&(q.forEach(function(le){ue.releaseProgram(le)}),U.isShaderMaterial&&ue.releaseShaderCache(U))}this.renderBufferDirect=function(U,q,le,te,ne,Ue){q===null&&(q=de);let qe=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Ne=Sp(U,q,le,te,ne);we.setMaterial(te,qe);let ze=le.index,Ke=1;if(te.wireframe===!0){if(ze=J.getWireframeAttribute(le),ze===void 0)return;Ke=2}let lt=le.drawRange,bt=le.attributes.position,Ye=lt.start*Ke,vt=(lt.start+lt.count)*Ke;Ue!==null&&(Ye=Math.max(Ye,Ue.start*Ke),vt=Math.min(vt,(Ue.start+Ue.count)*Ke)),ze!==null?(Ye=Math.max(Ye,0),vt=Math.min(vt,ze.count)):bt!=null&&(Ye=Math.max(Ye,0),vt=Math.min(vt,bt.count));let nn=vt-Ye;if(nn<0||nn===1/0)return;Le.setup(ne,te,Ne,le,ze);let Ht,Gt=fe;if(ze!==null&&(Ht=P.get(ze),Gt=De,Gt.setIndex(Ht)),ne.isMesh)te.wireframe===!0?(we.setLineWidth(te.wireframeLinewidth*Te()),Gt.setMode(H.LINES)):Gt.setMode(H.TRIANGLES);else if(ne.isLine){let Tn=te.linewidth;Tn===void 0&&(Tn=1),we.setLineWidth(Tn*Te()),ne.isLineSegments?Gt.setMode(H.LINES):ne.isLineLoop?Gt.setMode(H.LINE_LOOP):Gt.setMode(H.LINE_STRIP)}else ne.isPoints?Gt.setMode(H.POINTS):ne.isSprite&&Gt.setMode(H.TRIANGLES);if(ne.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))Gt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let Tn=ne._multiDrawStarts,Ze=ne._multiDrawCounts,Un=ne._multiDrawCount,Tt=ze?P.get(ze).bytesPerElement:1,Vs=Ie.get(te).currentProgram.getUniforms();for(let Rn=0;Rn<Un;Rn++)Vs.setValue(H,"_gl_DrawID",Rn),Gt.render(Tn[Rn]/Tt,Ze[Rn])}else if(ne.isInstancedMesh)Gt.renderInstances(Ye,nn,ne.count);else if(le.isInstancedBufferGeometry){let Tn=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Ze=Math.min(le.instanceCount,Tn);Gt.renderInstances(Ye,nn,Ze)}else Gt.render(Ye,nn)};function $f(U,q,le,te){R!==null&&U.isNodeMaterial&&R.setObject(te,U),ce===!0&&me.setState(U,le,!1),U.transparent===!0&&U.side===Ui&&U.forceSinglePass===!1?(U.side=zn,U.needsUpdate=!0,ua(U,q,te),U.side=Ls,U.needsUpdate=!0,ua(U,q,te),U.side=Ui):ua(U,q,te)}this.compile=function(U,q,le=null){le===null&&(le=U),R!==null&&R.renderStart(U,q,le),f=he.get(le),f.init(q),_.push(f),le.traverseVisible(function(ne){ne.isLight&&ne.layers.test(q.layers)&&(f.pushLight(ne),ne.castShadow&&f.pushShadow(ne))}),U!==le&&U.traverseVisible(function(ne){ne.isLight&&ne.layers.test(q.layers)&&(f.pushLight(ne),ne.castShadow&&f.pushShadow(ne))}),f.setupLights(),R!==null&&R.updateLights(f.state.lightsArray),ye=this.localClippingEnabled,ce=me.init(this.clippingPlanes,ye),ce===!0&&me.setGlobalState(this.clippingPlanes,q),R!==null&&Pe.render(f.state.shadowsArray,le,q);let te=new Set;return U.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Ue=ne.material;if(Ue)if(Array.isArray(Ue))for(let qe=0;qe<Ue.length;qe++){let Ne=Ue[qe];$f(Ne,le,q,ne),te.add(Ne)}else $f(Ue,le,q,ne),te.add(Ue)}),f=_.pop(),R!==null&&R.renderEnd(),te},this.compileAsync=function(U,q,le=null){let te=this.compile(U,q,le);return new Promise(ne=>{function Ue(){if(te.forEach(function(qe){let ze=Ie.get(qe).currentProgram;(ze===void 0||ze.isReady())&&te.delete(qe)}),te.size===0){ne(U);return}setTimeout(Ue,10)}Me.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let kl=null;function wp(U){kl&&kl(U)}function Qf(){Hs.stop()}function Jf(){Hs.start()}let Hs=new Gu;Hs.setAnimationLoop(wp),typeof self<"u"&&Hs.setContext(self),this.setAnimationLoop=function(U){kl=U,Ae.setAnimationLoop(U),U===null?Hs.stop():Hs.start()},Ae.addEventListener("sessionstart",Qf),Ae.addEventListener("sessionend",Jf),this.render=function(U,q){if(q!==void 0&&q.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;R!==null&&R.renderStart(U,q);let le=Ae.enabled===!0&&Ae.isPresenting===!0,te=A!==null&&(z===null||le)&&A.begin(E,z);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(q),q=Ae.getCamera()),U.isScene===!0&&U.onBeforeRender(E,U,q,z),f=he.get(U,_.length),f.init(q),f.state.textureUnits=Ge.getTextureUnits(),_.push(f),se.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Q.setFromArrayCamera(q):j.setFromProjectionMatrix(se,si,q.reversedDepth),ye=this.localClippingEnabled,ce=me.init(this.clippingPlanes,ye),w=Ee.get(U,u.length),w.init(),u.push(w),this.info.render.frame++,Ae.enabled===!0&&Ae.isPresenting===!0){let qe=E.xr.getDepthSensingMesh();qe!==null&&zl(qe,q,-1/0,E.sortObjects)}zl(U,q,0,E.sortObjects),w.finish(),R!==null&&R.updateLights(f.state.lightsArray),E.sortObjects===!0&&w.sort(pe,Se),ae=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,ae&&X.addToRenderList(w,U),this.info.autoReset===!0&&this.info.reset(),ce===!0&&me.beginShadows();let ne=f.state.shadowsArray;if(Pe.render(ne,U,q),ce===!0&&me.endShadows(),(te&&A.hasRenderPass())===!1){let qe=w.opaque,Ne=w.transmissive;if(f.setupLights(),q.isArrayCamera){let ze=q.cameras;if(Ne.length>0)for(let Ke=0,lt=ze.length;Ke<lt;Ke++){let bt=ze[Ke];td(qe,Ne,U,bt)}ae&&X.render(U);for(let Ke=0,lt=ze.length;Ke<lt;Ke++){let bt=ze[Ke];ed(w,U,bt,bt.viewport)}}else Ne.length>0&&td(qe,Ne,U,q),ae&&X.render(U),ed(w,U,q)}z!==null&&O===0&&(Ge.updateMultisampleRenderTarget(z),Ge.updateRenderTargetMipmap(z)),te&&A.end(E),U.isScene===!0&&U.onAfterRender(E,U,q),Le.resetDefaultState(),N=-1,B=null,_.pop(),_.length>0?(f=_[_.length-1],Ge.setTextureUnits(f.state.textureUnits),ce===!0&&me.setGlobalState(E.clippingPlanes,f.state.camera)):f=null,u.pop(),u.length>0?w=u[u.length-1]:w=null,R!==null&&R.renderEnd()};function zl(U,q,le,te){if(U.visible===!1)return;if(U.layers.test(q.layers)){if(U.isGroup)le=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(q);else if(U.isLight)f.pushLight(U),U.castShadow&&f.pushShadow(U);else if(U.isSprite){let qe=q.isArrayCamera?Q:j;if(!U.frustumCulled||U.intersectsFrustum(qe)){te&&be.setFromMatrixPosition(U.matrixWorld).applyMatrix4(se);let Ne=ve.update(U),ze=U.material;ze.visible&&w.push(U,Ne,ze,le,be.z,null,q)}}else if(U.isMesh||U.isLine||U.isPoints){let qe=q.isArrayCamera?Q:j;if(!U.frustumCulled||U.intersectsFrustum(qe)){let Ne=ve.update(U),ze=U.material;if(te&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),be.copy(U.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),be.copy(Ne.boundingSphere.center)),be.applyMatrix4(U.matrixWorld).applyMatrix4(se)),Array.isArray(ze)){let Ke=Ne.groups;for(let lt=0,bt=Ke.length;lt<bt;lt++){let Ye=Ke[lt],vt=ze[Ye.materialIndex];vt&&vt.visible&&w.push(U,Ne,vt,le,be.z,Ye,q)}}else ze.visible&&w.push(U,Ne,ze,le,be.z,null,q)}}}let Ue=U.children;for(let qe=0,Ne=Ue.length;qe<Ne;qe++)zl(Ue[qe],q,le,te)}function ed(U,q,le,te){let{opaque:ne,transmissive:Ue,transparent:qe}=U;f.setupLightsView(le),ce===!0&&me.setGlobalState(E.clippingPlanes,le),te&&we.viewport(V.copy(te)),ne.length>0&&uo(ne,q,le),Ue.length>0&&uo(Ue,q,le),qe.length>0&&uo(qe,q,le),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function td(U,q,le,te){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(f.state.transmissionRenderTarget[te.id]===void 0){let Ye=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");f.state.transmissionRenderTarget[te.id]=new On(1,1,{generateMipmaps:!0,type:Ye?Si:ln,minFilter:Mi,samples:Math.max(4,je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let Ue=f.state.transmissionRenderTarget[te.id],qe=te.viewport||V;Ue.setSize(qe.z*E.transmissionResolutionScale,qe.w*E.transmissionResolutionScale);let Ne=E.getRenderTarget(),ze=E.getActiveCubeFace(),Ke=E.getActiveMipmapLevel();E.setRenderTarget(Ue),E.getClearColor(G),ee=E.getClearAlpha(),ee<1&&E.setClearColor(16777215,.5),E.clear(),ae&&X.render(le);let lt=E.toneMapping;E.toneMapping=Fi;let bt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),f.setupLightsView(te),ce===!0&&me.setGlobalState(E.clippingPlanes,te),uo(U,le,te),Ge.updateMultisampleRenderTarget(Ue),Ge.updateRenderTargetMipmap(Ue),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let vt=0,nn=q.length;vt<nn;vt++){let Ht=q[vt],{object:Gt,geometry:Tn,material:Ze,group:Un}=Ht;if(Ze.side===Ui&&Gt.layers.test(te.layers)){let Tt=Ze.side;Ze.side=zn,Ze.needsUpdate=!0,nd(Gt,le,te,Tn,Ze,Un),Ze.side=Tt,Ze.needsUpdate=!0,Ye=!0}}Ye===!0&&(Ge.updateMultisampleRenderTarget(Ue),Ge.updateRenderTargetMipmap(Ue))}E.setRenderTarget(Ne,ze,Ke),E.setClearColor(G,ee),bt!==void 0&&(te.viewport=bt),E.toneMapping=lt}function uo(U,q,le){let te=q.isScene===!0?q.overrideMaterial:null;for(let ne=0,Ue=U.length;ne<Ue;ne++){let qe=U[ne],{object:Ne,geometry:ze,group:Ke}=qe,lt=qe.material;lt.allowOverride===!0&&te!==null&&(lt=te),Ne.layers.test(le.layers)&&nd(Ne,q,le,ze,lt,Ke)}}function nd(U,q,le,te,ne,Ue){R!==null&&ne.isNodeMaterial&&R.setObject(U,ne),U.onBeforeRender(E,q,le,te,ne,Ue),U.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ne.onBeforeRender(E,q,le,te,U,Ue),ne.transparent===!0&&ne.side===Ui&&ne.forceSinglePass===!1?(ne.side=zn,ne.needsUpdate=!0,E.renderBufferDirect(le,q,te,ne,U,Ue),ne.side=Ls,ne.needsUpdate=!0,E.renderBufferDirect(le,q,te,ne,U,Ue),ne.side=Ui):E.renderBufferDirect(le,q,te,ne,U,Ue),U.onAfterRender(E,q,le,te,ne,Ue)}function id(U){let q=0;for(let le of U)le.texture!==null&&q++;return q}function ua(U,q,le){q.isScene!==!0&&(q=de);let te=Ie.get(U),ne=f.state.lights,Ue=f.state.shadowsArray,qe=ne.state.version,Ne=ue.getParameters(U,ne.state,Ue,q,le,f.state.lightProbeGridArray),ze=ue.getProgramCacheKey(Ne),Ke=te.programs;te.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?q.environment:null,te.fog=q.fog;let lt=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;te.envMap=k.get(U.envMap||te.environment,lt),te.envMapRotation=te.environment!==null&&U.envMap===null?q.environmentRotation:U.envMapRotation,Ke===void 0&&(U.addEventListener("dispose",Ut),Ke=new Map,te.programs=Ke,te.programVariants=new Map);let bt=Ke.get(ze);if(bt!==void 0){if(te.currentProgram===bt&&te.lightsStateVersion===qe)return rd(U,Ne),bt}else Ne.uniforms=ue.getUniforms(U),R!==null&&U.isNodeMaterial&&R.build(U,le,Ne),U.onBeforeCompile(Ne,E),bt=ue.acquireProgram(Ne,ze),Ke.set(ze,bt),te.uniforms=Ne.uniforms;let Ye=te.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Ye.clippingPlanes=me.uniform),rd(U,Ne),te.needsLights=Ep(U),te.lightsStateVersion=qe,te.needsLights&&(Ye.ambientLightColor.value=ne.state.ambient,Ye.lightProbe.value=ne.state.probe,Ye.sunLights.value=ne.state.sun,Ye.sunLightShadows.value=ne.state.sunShadow,Ye.directionalLights.value=ne.state.directional,Ye.directionalLightShadows.value=ne.state.directionalShadow,Ye.spotLights.value=ne.state.spot,Ye.spotLightShadows.value=ne.state.spotShadow,Ye.rectAreaLights.value=ne.state.rectArea,Ye.ltc_1.value=ne.state.rectAreaLTC1,Ye.ltc_2.value=ne.state.rectAreaLTC2,Ye.pointLights.value=ne.state.point,Ye.pointLightShadows.value=ne.state.pointShadow,Ye.hemisphereLights.value=ne.state.hemi,Ye.sunShadowMatrix.value=ne.state.sunShadowMatrix,Ye.sunShadowCascade.value=ne.state.sunShadowCascade,Ye.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ye.spotLightMatrix.value=ne.state.spotLightMatrix,Ye.spotLightMap.value=ne.state.spotLightMap,Ye.pointShadowMatrix.value=ne.state.pointShadowMatrix),te.numLightProbeGrids=id(f.state.lightProbeGridArray),te.currentProgram=bt,te.uniformsList=null,bt}function Mp(U,q,le,te,ne){let Ue=Ie.get(U),qe=Ue.currentProgram.id+","+te+","+ne,Ne=Ue.programVariants.get(qe);return Ne===void 0?(Ne=ua(U,q,le),Ue.programVariants.set(qe,Ne)):(Ue.currentProgram=Ne,Ue.uniformsList=null,Ue.outputColorSpace=te,Ue.toneMapping=ne),Ne}function sd(U){if(U.uniformsList===null){let q=U.currentProgram.getUniforms();U.uniformsList=jr.seqWithValue(q.seq,U.uniforms)}return U.uniformsList}function rd(U,q){let le=Ie.get(U);le.outputColorSpace=q.outputColorSpace,le.batching=q.batching,le.batchingColor=q.batchingColor,le.instancing=q.instancing,le.instancingColor=q.instancingColor,le.instancingMorph=q.instancingMorph,le.skinning=q.skinning,le.morphTargets=q.morphTargets,le.morphNormals=q.morphNormals,le.morphColors=q.morphColors,le.morphTargetsCount=q.morphTargetsCount,le.numClippingPlanes=q.numClippingPlanes,le.numIntersection=q.numClipIntersection,le.vertexAlphas=q.vertexAlphas,le.vertexTangents=q.vertexTangents,le.toneMapping=q.toneMapping}function Sp(U,q,le,te,ne){q.isScene!==!0&&(q=de),Ge.resetTextureUnits();let Ue=q.fog,qe=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?q.environment:null,Ne=z===null?E.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:gt.workingColorSpace,ze=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Ke=k.get(te.envMap||qe,ze),lt=te.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,bt=!!le.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ye=!!le.morphAttributes.position,vt=!!le.morphAttributes.normal,nn=!!le.morphAttributes.color,Ht=Fi;te.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ht=E.toneMapping);let Gt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Tn=Gt!==void 0?Gt.length:0,Ze=Ie.get(te),Un=f.state.lights;if(ce===!0&&(ye===!0||U!==B)){let Zt=U===B&&te.id===N;me.setState(te,U,Zt)}let Tt=!1,Vs=!1;te.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Un.state.version||ne.isBatchedMesh&&Ze.batching===!1||!ne.isBatchedMesh&&Ze.batching===!0||ne.isBatchedMesh&&Ze.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&Ze.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&Ze.instancing===!1||!ne.isInstancedMesh&&Ze.instancing===!0||ne.isSkinnedMesh&&Ze.skinning===!1||!ne.isSkinnedMesh&&Ze.skinning===!0||ne.isInstancedMesh&&Ze.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Ze.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Ze.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Ze.instancingMorph===!1&&ne.morphTexture!==null||Ze.envMap!==Ke||te.fog===!0&&Ze.fog!==Ue||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==me.numPlanes||Ze.numIntersection!==me.numIntersection)||Ze.vertexAlphas!==lt||Ze.vertexTangents!==bt||Ze.morphTargets!==Ye||Ze.morphNormals!==vt||Ze.morphColors!==nn||Ze.morphTargetsCount!==Tn||Ze.numLightProbeGrids!==id(f.state.lightProbeGridArray)?Tt=!0:(Ze.outputColorSpace!==Ne||Ze.toneMapping!==Ht)&&(Vs=!0):(Tt=!0,Ze.__version=te.version);let Rn=Ze.currentProgram;(Tt===!0||Vs===!0)&&(Rn=Vs===!0?Mp(te,q,ne,Ne,Ht):ua(te,q,ne),R&&te.isNodeMaterial&&R.onUpdateProgram(te,Rn,Ze));let po=!1,ys=!1,Ws=!1,At=Rn.getUniforms(),wn=Ze.uniforms;if(we.useProgram(Rn.program)&&(po=!0,ys=!0,Ws=!0),te.id!==N&&(N=te.id,ys=!0),po||B!==U){we.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),At.setValue(H,"projectionMatrix",U.projectionMatrix),At.setValue(H,"viewMatrix",U.matrixWorldInverse);let gn=At.map.cameraPosition;gn!==void 0&&gn.setValue(H,_e.setFromMatrixPosition(U.matrixWorld)),je.logarithmicDepthBuffer&&At.setValue(H,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&At.setValue(H,"isOrthographic",U.isOrthographicCamera===!0),B!==U&&(B=U,ys=!0,Ws=!0)}if(Ze.needsLights&&(Un.state.sunShadowMap.length>0&&At.setValue(H,"sunShadowMap",Un.state.sunShadowMap,Ge),Un.state.directionalShadowMap.length>0&&At.setValue(H,"directionalShadowMap",Un.state.directionalShadowMap,Ge),Un.state.spotShadowMap.length>0&&At.setValue(H,"spotShadowMap",Un.state.spotShadowMap,Ge),Un.state.pointShadowMap.length>0&&At.setValue(H,"pointShadowMap",Un.state.pointShadowMap,Ge)),ne.isSkinnedMesh){At.setOptional(H,ne,"bindMatrix"),At.setOptional(H,ne,"bindMatrixInverse");let Zt=ne.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),At.setValue(H,"boneTexture",Zt.boneTexture,Ge))}ne.isBatchedMesh&&(At.setOptional(H,ne,"batchingTexture"),At.setValue(H,"batchingTexture",ne._matricesTexture,Ge),At.setOptional(H,ne,"batchingIdTexture"),At.setValue(H,"batchingIdTexture",ne._indirectTexture,Ge),At.setOptional(H,ne,"batchingColorTexture"),ne._colorsTexture!==null&&At.setValue(H,"batchingColorTexture",ne._colorsTexture,Ge));let gi=le.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&xe.update(ne,le,Rn),(ys||Ze.receiveShadow!==ne.receiveShadow)&&(Ze.receiveShadow=ne.receiveShadow,At.setValue(H,"receiveShadow",ne.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&q.environment!==null&&(wn.envMapIntensity.value=q.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=$x()),ys){if(At.setValue(H,"toneMappingExposure",E.toneMappingExposure),Ze.needsLights&&Ap(wn,Ws),Ue&&te.fog===!0&&Re.refreshFogUniforms(wn,Ue),Re.refreshMaterialUniforms(wn,te,ie,ge,f.state.transmissionRenderTarget[U.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let Zt=g,gn=0;for(let qi of f.state.lightProbeGridArray)qi.texture!==null&&(Zt.textures[gn]=qi.texture,Zt.min[gn]=qi.boundingBox.min,Zt.max[gn]=qi.boundingBox.max,Zt.resolution[gn]=qi.resolution,gn++);for(let qi in Zt)Zt[qi].length=gn;wn.probesSH.value=Zt.textures,wn.probesMin.value=Zt.min,wn.probesMax.value=Zt.max,wn.probesResolution.value=Zt.resolution}jr.upload(H,sd(Ze),wn,Ge)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(jr.upload(H,sd(Ze),wn,Ge),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&At.setValue(H,"center",ne.center),At.setValue(H,"modelViewMatrix",ne.modelViewMatrix),At.setValue(H,"normalMatrix",ne.normalMatrix),At.setValue(H,"modelMatrix",ne.matrixWorld),te.uniformsGroups!==void 0){let Zt=te.uniformsGroups;for(let gn=0,qi=Zt.length;gn<qi;gn++){let od=Zt[gn];$e.update(od,Rn),$e.bind(od,Rn)}}return Rn}function Ap(U,q){U.ambientLightColor.needsUpdate=q,U.lightProbe.needsUpdate=q,U.sunLights.needsUpdate=q,U.sunLightShadows.needsUpdate=q,U.directionalLights.needsUpdate=q,U.directionalLightShadows.needsUpdate=q,U.pointLights.needsUpdate=q,U.pointLightShadows.needsUpdate=q,U.spotLights.needsUpdate=q,U.spotLightShadows.needsUpdate=q,U.rectAreaLights.needsUpdate=q,U.hemisphereLights.needsUpdate=q}function Ep(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(U,q,le){let te=Ie.get(U);te.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Ie.get(U.texture).__webglTexture=q,Ie.get(U.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:le,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,q){let le=Ie.get(U);le.__webglFramebuffer=q,le.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(U,q=0,le=0){z=U,F=q,O=le;let te=null,ne=!1,Ue=!1;if(U){let Ne=Ie.get(U);if(Ne.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(H.FRAMEBUFFER,Ne.__webglFramebuffer),V.copy(U.viewport),K.copy(U.scissor),Z=U.scissorTest,we.viewport(V),we.scissor(K),we.setScissorTest(Z),N=-1;return}else if(Ne.__webglFramebuffer===void 0)Ge.setupRenderTarget(U);else if(Ne.__hasExternalTextures)Ge.rebindTextures(U,Ie.get(U.texture).__webglTexture,Ie.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let lt=U.depthTexture;if(Ne.__boundDepthTexture!==lt){if(lt!==null&&Ie.has(lt)&&(U.width!==lt.image.width||U.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(U)}}let ze=U.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ue=!0);let Ke=Ie.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Ke[q])?te=Ke[q][le]:te=Ke[q],ne=!0):U.samples>0&&Ge.useMultisampledRTT(U)===!1?te=Ie.get(U).__webglMultisampledFramebuffer:Array.isArray(Ke)?te=Ke[le]:te=Ke,V.copy(U.viewport),K.copy(U.scissor),Z=U.scissorTest}else V.copy(I).multiplyScalar(ie).floor(),K.copy(W).multiplyScalar(ie).floor(),Z=$;if(le!==0&&(te=L),we.bindFramebuffer(H.FRAMEBUFFER,te)&&we.drawBuffers(U,te),we.viewport(V),we.scissor(K),we.setScissorTest(Z),ne){let Ne=Ie.get(U.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ne.__webglTexture,le)}else if(Ue){let Ne=q;for(let ze=0;ze<U.textures.length;ze++){let Ke=Ie.get(U.textures[ze]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ze,Ke.__webglTexture,le,Ne)}}else if(U!==null&&le!==0){let Ne=Ie.get(U.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ne.__webglTexture,le)}N=-1};function ad(U){let q=Ie.get(U);return(q.__readFormat!==U.format||q.__readType!==U.type)&&(q.__readFormat=U.format,q.__readType=U.type,q.__formatReadable=je.textureFormatReadable(U.format),q.__typeReadable=je.textureTypeReadable(U.type)),q}this.readRenderTargetPixels=function(U,q,le,te,ne,Ue,qe,Ne=0){if(!(U&&U.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Ie.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&qe!==void 0&&(ze=ze[qe],Array.isArray(ze)&&(ze=ze[0])),ze){we.bindFramebuffer(H.FRAMEBUFFER,ze);try{let Ke=U.textures[Ne],lt=Ke.format,bt=Ke.type;U.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ne);let Ye=ad(Ke);if(Ye.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=U.width-te&&le>=0&&le<=U.height-ne&&H.readPixels(q,le,te,ne,Ce.convert(lt),Ce.convert(bt),Ue)}finally{let Ke=z!==null?Ie.get(z).__webglFramebuffer:null;we.bindFramebuffer(H.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(U,q,le,te,ne,Ue,qe,Ne=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Ie.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&qe!==void 0&&(ze=ze[qe],Array.isArray(ze)&&(ze=ze[0])),ze)if(q>=0&&q<=U.width-te&&le>=0&&le<=U.height-ne){we.bindFramebuffer(H.FRAMEBUFFER,ze);let Ke=U.textures[Ne],lt=Ke.format,bt=Ke.type;U.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ne);let Ye=ad(Ke);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,vt),H.bufferData(H.PIXEL_PACK_BUFFER,Ue.byteLength,H.STREAM_READ),H.readPixels(q,le,te,ne,Ce.convert(lt),Ce.convert(bt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let nn=z!==null?Ie.get(z).__webglFramebuffer:null;we.bindFramebuffer(H.FRAMEBUFFER,nn);let Ht=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await uu(H,Ht,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,vt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ue),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(vt),H.deleteSync(Ht),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,q=null,le=0){let te=Math.pow(2,-le),ne=Math.floor(U.image.width*te),Ue=Math.floor(U.image.height*te),qe=q!==null?q.x:0,Ne=q!==null?q.y:0;Ge.setTexture2D(U,0),H.copyTexSubImage2D(H.TEXTURE_2D,le,0,0,qe,Ne,ne,Ue),we.unbindTexture()},this.copyTextureToTexture=function(U,q,le=null,te=null,ne=0,Ue=0){let qe,Ne,ze,Ke,lt,bt,Ye,vt,nn,Ht=U.isCompressedTexture?U.mipmaps[Ue]:U.image;if(le!==null)qe=le.max.x-le.min.x,Ne=le.max.y-le.min.y,ze=le.isBox3?le.max.z-le.min.z:1,Ke=le.min.x,lt=le.min.y,bt=le.isBox3?le.min.z:0;else{let At=Math.pow(2,-ne);qe=Math.floor(Ht.width*At),Ne=Math.floor(Ht.height*At),U.isDataArrayTexture?ze=Ht.depth:U.isData3DTexture?ze=Math.floor(Ht.depth*At):ze=1,Ke=0,lt=0,bt=0}te!==null?(Ye=te.x,vt=te.y,nn=te.z):(Ye=0,vt=0,nn=0);let Gt=Ce.convert(q.format),Tn=Ce.convert(q.type),Ze;q.isData3DTexture?(Ge.setTexture3D(q,0),Ze=H.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Ge.setTexture2DArray(q,0),Ze=H.TEXTURE_2D_ARRAY):(Ge.setTexture2D(q,0),Ze=H.TEXTURE_2D),we.activeTexture(H.TEXTURE0),we.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,q.flipY),we.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),we.pixelStorei(H.UNPACK_ALIGNMENT,q.unpackAlignment);let Un=we.getParameter(H.UNPACK_ROW_LENGTH),Tt=we.getParameter(H.UNPACK_IMAGE_HEIGHT),Vs=we.getParameter(H.UNPACK_SKIP_PIXELS),Rn=we.getParameter(H.UNPACK_SKIP_ROWS),po=we.getParameter(H.UNPACK_SKIP_IMAGES);we.pixelStorei(H.UNPACK_ROW_LENGTH,Ht.width),we.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ht.height),we.pixelStorei(H.UNPACK_SKIP_PIXELS,Ke),we.pixelStorei(H.UNPACK_SKIP_ROWS,lt),we.pixelStorei(H.UNPACK_SKIP_IMAGES,bt);let ys=U.isDataArrayTexture||U.isData3DTexture,Ws=q.isDataArrayTexture||q.isData3DTexture;if(U.isDepthTexture){let At=Ie.get(U),wn=Ie.get(q),gi=Ie.get(At.__renderTarget),Zt=Ie.get(wn.__renderTarget);we.bindFramebuffer(H.READ_FRAMEBUFFER,gi.__webglFramebuffer),we.bindFramebuffer(H.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let gn=0;gn<ze;gn++)ys&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ie.get(U).__webglTexture,ne,bt+gn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ie.get(q).__webglTexture,Ue,nn+gn)),H.blitFramebuffer(Ke,lt,Ke+qe,lt+Ne,Ye,vt,Ye+qe,vt+Ne,H.DEPTH_BUFFER_BIT,H.NEAREST);we.bindFramebuffer(H.READ_FRAMEBUFFER,null),we.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(ne!==0||U.isRenderTargetTexture||Ie.has(U)){let At=Ie.get(U),wn=Ie.get(q);we.bindFramebuffer(H.READ_FRAMEBUFFER,C),we.bindFramebuffer(H.DRAW_FRAMEBUFFER,D);for(let gi=0;gi<ze;gi++)ys?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,At.__webglTexture,ne,bt+gi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,At.__webglTexture,ne),Ws?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,wn.__webglTexture,Ue,nn+gi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,wn.__webglTexture,Ue),ne!==0?H.blitFramebuffer(Ke,lt,Ke+qe,lt+Ne,Ye,vt,Ye+qe,vt+Ne,H.COLOR_BUFFER_BIT,H.NEAREST):Ws?H.copyTexSubImage3D(Ze,Ue,Ye,vt,nn+gi,Ke,lt,qe,Ne):H.copyTexSubImage2D(Ze,Ue,Ye,vt,Ke,lt,qe,Ne);we.bindFramebuffer(H.READ_FRAMEBUFFER,null),we.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ws?U.isDataTexture||U.isData3DTexture?H.texSubImage3D(Ze,Ue,Ye,vt,nn,qe,Ne,ze,Gt,Tn,Ht.data):q.isCompressedArrayTexture?H.compressedTexSubImage3D(Ze,Ue,Ye,vt,nn,qe,Ne,ze,Gt,Ht.data):H.texSubImage3D(Ze,Ue,Ye,vt,nn,qe,Ne,ze,Gt,Tn,Ht):U.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ue,Ye,vt,qe,Ne,Gt,Tn,Ht.data):U.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ue,Ye,vt,Ht.width,Ht.height,Gt,Ht.data):H.texSubImage2D(H.TEXTURE_2D,Ue,Ye,vt,qe,Ne,Gt,Tn,Ht);we.pixelStorei(H.UNPACK_ROW_LENGTH,Un),we.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Tt),we.pixelStorei(H.UNPACK_SKIP_PIXELS,Vs),we.pixelStorei(H.UNPACK_SKIP_ROWS,Rn),we.pixelStorei(H.UNPACK_SKIP_IMAGES,po),Ue===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&H.generateMipmap(Ze),we.unbindTexture()},this.initRenderTarget=function(U){Ie.get(U).__webglFramebuffer===void 0&&Ge.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?Ge.setTextureCube(U,0):U.isData3DTexture?Ge.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?Ge.setTexture2DArray(U,0):Ge.setTexture2D(U,0),we.unbindTexture()},this.resetState=function(){F=0,O=0,z=null,we.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var $a=["#0d0b14","#1a1626","#2a2438","#3b3350","#4e4a5a","#6a6574","#8a8678","#a89a7c","#c8c4b0","#e8e4d0","#f8f4e4","#1f3e2a","#2a5f38","#2f7a3f","#3f9048","#5a9a48","#4f8a3f","#a8d060","#3e6a48","#20504c","#2f6a60","#3a8a7a","#70c0a8","#1c2a4a","#2c4470","#3d7486","#4a879a","#6aa8c8","#a8dce4","#2c2448","#3a2f5a","#4c3a70","#6a4c9a","#9a7ad8","#c080ff","#443f54","#3a1418","#6e1219","#a8302a","#e8463f","#ff6a5f","#2a211a","#4a3524","#5c4c3c","#7a5a38","#8a6840","#a8682a","#c88a30","#f0a040","#8a7650","#9c8e70","#7a7038","#e8c95c","#f0e070","#fff6c0","#f2c9a0","#d9a07a","#b07a58","#7a4a34","#f08ab0","#ff70a0","#c25a66","#90e040","#70e0c0"],cl=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],of=n=>(n/=255,n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4));function Ju(n,e,t){let i=of(n),s=of(e),r=of(t),a=Math.cbrt(.4122214708*i+.5363325363*s+.0514459929*r),o=Math.cbrt(.2119034982*i+.6806995451*s+.1073969566*r),c=Math.cbrt(.0883024619*i+.2817188376*s+.6299787005*r);return[.2104542553*a+.793617785*o-.0040720468*c,1.9779984951*a-2.428592205*o+.4505937099*c,.0259040371*a+.7827717662*o-.808675766*c]}var Qu=$a.map(n=>Ju(...cl(n)));function ll(n,e){let t=Ju(n[0],n[1],n[2]),i=0,s=1e9;for(let r=0;r<Qu.length;r++){let a=Qu[r],o=((t[0]-a[0])**2+(t[1]-a[1])**2+(t[2]-a[2])**2)/(e&&e[r]||1);o<s&&(s=o,i=r)}return i}var or=32;function hl(n){let e=or,t=new Uint8Array(e*e*e*4),i=$a.map(cl);for(let s=0;s<e;s++)for(let r=0;r<e;r++)for(let a=0;a<e;a++){let o=i[ll([a*255/(e-1),s*255/(e-1),r*255/(e-1)],n)],c=(s*e*e+r*e+a)*4;t[c]=o[0],t[c+1]=o[1],t[c+2]=o[2],t[c+3]=255}return t}function Qx(n,e){let t=or,i=r=>Math.round(r/255*(t-1)),s=(i(e[1])*t*t+i(e[2])*t+i(e[0]))*4;return[n[s],n[s+1],n[s+2]]}var Jx="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",e4=`precision highp float;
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
vec3 lut(vec3 c){c=clamp(c,0.,1.);float n=${or}.;vec3 i=floor(c*(n-1.)+.5);
  vec2 uv=vec2((i.b*n+i.r+.5)/(n*n),(i.g+.5)/n);return texture2D(tLut,uv).rgb;}
float depthAt(vec2 uv){return texture2D(tDepth,uv).x;}
// depth beyond the point the view centres on, in world units (negative is nearer the camera)
float relDepth(vec2 uv){float z=texture2D(tDepth,uv).x*2.-1.;if(cam.x>.5){float n=cam.y,f=cam.z;return 2.*f*n/((f+n)-z*(f-n))-cam.w;}return z*depthR;}
float h1(float x){return fract(sin(x*127.1)*43758.5453);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
float rayAo(vec2 uv,float z){
  vec2 px=1./res;float hit=0.;
  for(int i=0;i<8;i++){float a=float(i)*.7854,step=i<4?2.5:5.;vec2 d=vec2(cos(a),sin(a))*px*step;float dd=z-relDepth(uv+d);
    hit+=smoothstep(3.,14.,dd)*(1.-smoothstep(70.,170.,dd));}
  return hit/8.;
}
float rayShadow(vec2 uv,float z){
  vec2 dir=normalize(raySun.xy),px=1./res;float hit=0.;
  for(int i=0;i<8;i++){float k=float(i+1),step=k*k*.55;float dd=z-relDepth(uv+dir*px*step);
    hit+=smoothstep(5.,18.,dd)*(1.-smoothstep(120.,360.,dd))*(1.-hit);}
  return hit;
}
vec3 rayReflect(vec2 uv,float z,vec3 base){
  vec2 px=1./res;vec3 outc=base;float hit=0.;
  for(int i=0;i<18;i++){float k=float(i+1),side=sin(uv.y*70.+k*.7)*.45*k;vec2 q=uv+vec2(side*px.x,k*2.5*px.y);float rz=relDepth(q);vec4 s=texture2D(tScene,q);
    if(hit<.5&&rz<z-8.&&abs(s.a-.34)>.03){outc=s.rgb;hit=1.;}}
  return mix(base,outc,hit*.2);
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
  if(ray>0.&&!card){if(water)col=rayReflect(vUv,rd,col);else{float ao=rayAo(vUv,rd),sh=rayShadow(vUv,rd)*raySun.z;col*=1.-ao*.18-sh*.22;}}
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
}`;function e0(n){let e=new On(4,4,{minFilter:Pt,magFilter:Pt,depthBuffer:!0});e.depthTexture=new vi(4,4),e.depthTexture.type=$n,e.depthTexture.minFilter=Pt,e.depthTexture.magFilter=Pt;let t=new Ni(hl(),or*or,or,Qn,ln);t.minFilter=t.magFilter=Pt,t.needsUpdate=!0;let i=document.createElement("canvas");i.width=i.height=4;let s=new ai(i);s.minFilter=s.magFilter=Pt,s.colorSpace=_n,s.flipY=!0;let r=new en({vertexShader:Jx,fragmentShader:e4,depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:e.texture},tDepth:{value:e.depthTexture},tOver:{value:s},tLut:{value:t},res:{value:new rt(4,4)},ink:{value:new Y(.1,.08,.14)},tint:{value:new wt(0,0,0,0)},spread:{value:.045},edge:{value:.002},usePal:{value:1},useInk:{value:1},useDither:{value:1},grade:{value:new Y(1,1,1)},lift:{value:new Y(0,0,0)},sat:{value:1},charInk:{value:0},dark:{value:0},lampOn:{value:0},lamp:{value:new wt(0,0,1,0)},lampS:{value:new rt(1,1)},cam:{value:new wt(0,10,4e3,0)},fog:{value:new wt(0,300,1200,0)},dof:{value:new wt(0,160,260,3)},shaft:{value:new wt(0,.6,.8,0)},fogCol:{value:new Y(.7,.75,.8)},grade2:{value:new Y(1,1,1)},lift2:{value:new Y(0,0,0)},shaftCol:{value:new Y(1,.92,.7)},depthR:{value:4e3},bloom:{value:0},ray:{value:0},raySun:{value:new Y(0,1,0)}}}),a=new ft(new ci(2,2),r);a.frustumCulled=!1;let o=new ns;o.add(a);let c=new er(-1,1,1,-1,0,1),h=0,l=0;return{rt:e,overCanvas:i,overCtx:i.getContext("2d"),uniforms:r.uniforms,size(d,m){d===h&&m===l||(h=d,l=m,e.setSize(d,m),i.width=d,i.height=m,r.uniforms.res.value.set(d,m),s.dispose())},setLut(d){t.image.data.set(hl(d)),t.needsUpdate=!0},render(){s.needsUpdate=!0,n.setRenderTarget(null),n.render(o,c)},dispose(){e.dispose(),e.depthTexture.dispose(),t.dispose(),s.dispose(),r.dispose(),a.geometry.dispose()}}}var t0=8;function n0(n,{shadowSize:e=1024}={}){let t=new Qs(14674175,4866096,1.15);t.position.set(0,0,1),n.add(t);let i=new tr(16773328,1.6),s=new Ft;n.add(s),i.target=s,i.castShadow=!0,i.shadow.mapSize.set(e,e),i.shadow.bias=-.0015,i.shadow.normalBias=1,Object.assign(i.shadow.camera,{near:1,far:4e3}),n.add(i);let r=[];for(let o=0;o<t0;o++){let c=new Js(16765072,0,160,2);n.add(c),r.push(c)}let a=new ke;return{sun:i,hemi:t,points:r,update(o){let c=o.sun.dir,h=Math.hypot(c[0],c[1],c[2])||1;s.position.set(o.cx,o.cy,0),i.position.set(o.cx+c[0]/h*1500,o.cy+c[1]/h*1500,c[2]/h*1500);let l=Math.max(o.vw,o.vh)*.75,d=i.shadow.camera;d.right!==l&&(d.left=-l,d.right=l,d.top=l,d.bottom=-l,d.updateProjectionMatrix()),i.color.set(o.sun.col),i.intensity=o.sun.i,t.color.set(o.amb.sky),t.groundColor.set(o.amb.ground),t.intensity=o.amb.i;let m=(o.lights||[]).slice().sort((x,b)=>b.i/(1+Math.hypot(b.x-o.cx,b.y-o.cy)*.004)-x.i/(1+Math.hypot(x.x-o.cx,x.y-o.cy)*.004));for(let x=0;x<t0;x++){let b=r[x],S=m[x];if(!S){b.intensity=0;continue}b.position.set(S.x,S.y,S.z||30),b.color.copy(a.set(S.col)),b.distance=S.r||160,b.intensity=S.i*90}},dispose(){i.dispose(),t.dispose(),r.forEach(o=>o.dispose())}}}var t4=`uniform float footY,bias,camY,depthR;uniform vec4 pz;varying vec2 vUv;varying float vZ;
void main(){vUv=uv;vZ=position.z;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);
  // depth comes from the feet, not from each pixel's height
  // the follow camera (pz.x on): the same depth through its perspective; pz.y, pz.z turn distance into depth, pz.w is its distance
  if(pz.x>.5){float zv=max(pz.w-footY-bias,1.);p.z=(pz.y+pz.z/zv)*p.w;}else p.z=(-(footY+bias-camY))/depthR;gl_Position=p;}`,n4=`uniform sampler2D map;uniform vec3 light;uniform float alpha,sink;varying vec2 vUv;varying float vZ;
// sink: wading actors hide everything under the waterline
void main(){vec4 c=texture2D(map,vUv);if(c.a<.5||vZ<sink)discard;gl_FragColor=vec4(c.rgb*light,.5);}`;function i0(n){let e=[],t=new WeakMap,i=new Y(1,1,1),s=0,r=0,a=4e3,o=null,c=(l,d)=>{let m=t.get(l);return m?d&&(m.needsUpdate=!0):(m=new ai(l),m.minFilter=m.magFilter=Pt,m.colorSpace=_n,m.generateMipmaps=!1,t.set(l,m)),m};function h(){let l=new Rt;l.setAttribute("position",new Je(new Float32Array(12),3)),l.setAttribute("uv",new Je([0,1,1,1,1,0,0,0],2)),l.setIndex([0,2,1,0,3,2]);let d=new en({vertexShader:t4,fragmentShader:n4,side:2,uniforms:{map:new kt(null),footY:new kt(0),bias:new kt(8),camY:new kt(0),depthR:new kt(a),pz:new kt(new wt(0,0,0,0)),light:new kt(i),alpha:new kt(1),sink:new kt(0)}}),m=new ft(l,d);return m.frustumCulled=!1,m.matrixAutoUpdate=!1,n.add(m),m}return{begin(l,d,m,x){s=0,r=l,a=d,o=x||null,m&&i.set(m[0],m[1],m[2])},add(l,d,m,x,b){let S=e[s]||(e[s]=h());s++,S.visible=!0;let p=S.geometry.attributes.position.array,y=0;if(o){y=(d[0]+d[2]+d[4]+d[6])/4;let g=o.R,w=o.V;for(let f=0;f<4;f++){let u=d[f*2]-y,_=m-d[f*2+1];p[f*3]=y+u*g[0]+_*w[0],p[f*3+1]=m+u*g[1]+_*w[1],p[f*3+2]=_*w[2]}}else for(let g=0;g<4;g++)p[g*3]=d[g*2],p[g*3+1]=m,p[g*3+2]=m-d[g*2+1];S.geometry.attributes.position.needsUpdate=!0;let v=S.material.uniforms;v.map.value=c(l,x),v.footY.value=o?-o.depth(y,m,o.cx,o.cy):m,v.sink.value=b||0,v.camY.value=o?0:r,v.depthR.value=a;let M=o&&o.pz;M?v.pz.value.set(M[0],M[1],M[2],M[3]):v.pz.value.x=0},end(){for(let l=s;l<e.length;l++)e[l].visible=!1},dispose(){e.forEach(l=>{l.geometry.dispose(),l.material.dispose()})}}}var qt={snow:{value:0},wet:{value:0},rain:{value:0},wind:{value:.3},time:{value:0},wdir:{value:new rt(-Math.SQRT1_2,Math.SQRT1_2)},push:{value:Array.from({length:8},()=>new wt(0,0,0,0))},wade:{value:Array.from({length:8},()=>new wt(0,0,0,0))}},dn={z:()=>0,stand:()=>0,water:0,wet:()=>!1},Ai={hero:{value:new rt(-1e6,-1e6)},on:{value:1},se:{value:Math.sin(40*Math.PI/180)},ce:{value:Math.cos(40*Math.PI/180)}},cf=`float wxh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}
float wxn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wxh(i),wxh(i+vec2(1.,0.)),f.x),mix(wxh(i+vec2(0.,1.)),wxh(i+vec2(1.,1.)),f.x),f.y);}`,fl=Math.SQRT1_2,i4=`vec2(${fl},${-fl})`,s4=`vec2(${-fl},${-fl})`,r4=`{vec2 d=vWx.xy-uHero;float u=dot(d,${s4}),a=abs(dot(d,${i4})),up=u*uFSe+vWx.z*uFCe;
float f=uFadeOn*step(u,-6.)*smoothstep(7.,12.,vWx.z)*smoothstep(-6.,2.,up)*(1.-smoothstep(52.,70.,up))*(1.-smoothstep(24.,42.,a));
if(f>.01){vec2 q=floor(gl_FragCoord.xy),r=floor(q/2.);float b=(mod(mod(q.x,2.)*2.+mod(q.y,2.)*3.,4.)*4.+mod(mod(r.x,2.)*2.+mod(r.y,2.)*3.,4.)+.5)/16.;if(b<f*.78)discard;}}`;function cr(n,{sway:e=!1,fade:t=!1,ground:i=!1,grain:s=i,lit:r=!0}={}){return n.onBeforeCompile=a=>{Object.assign(a.uniforms,{uSnow:qt.snow,uWet:qt.wet,uRain:qt.rain,uWind:qt.wind,uWDir:qt.wdir,uT:qt.time,uPush:qt.push,uHero:Ai.hero,uFadeOn:Ai.on,uFSe:Ai.se,uFCe:Ai.ce}),a.vertexShader=`varying vec3 vWx;uniform float uT,uWind;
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
`+cf+`
`+a.fragmentShader.replace("void main() {",`void main() {
`+(t?r4:"")),r&&(a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{float up=normal.z,n=wxn(vWx.xy*.06)*.6+wxn(vWx.xy*.21)*.4;
${s?`vec2 gp=vWx.xy+vWx.z*vec2(.63,-.41);float gr=wxn(gp*.55)*.5+wxn(gp*1.3)*.5;diffuseColor.rgb*=${i?".87+.26*gr":".48+.62*gr+.42*smoothstep(.25,.75,wxn(gp*.19+wxn(gp*.42)*1.6))"};`:""}
${i?"{float hz=clamp(vWx.z/5.,-1.,1.);diffuseColor.rgb*=hz>0.?mix(vec3(1.),vec3(1.12,1.09,.94),hz):mix(vec3(1.),vec3(.84,.9,.94),-hz);}":""}
diffuseColor.rgb*=1.-uWet*(${i?".24":".14"});
${i?`float pud=smoothstep(.62,.76,wxn(vWx.xy*.021+7.)*.75+n*.25+smoothstep(-1.,-3.5,vWx.z)*.32)*smoothstep(.15,.8,uWet);
if(pud>0.){vec2 c=vWx.xy/15.,i=floor(c),f=fract(c)-.5-.28*(vec2(wxh(i),wxh(i+9.))-.5);float ph=fract(uT*1.15+wxh(i+3.)),rr=length(f);
float ring=smoothstep(.045,0.,abs(rr-ph*.42))*(1.-ph)*uRain;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.56,.66),pud*.55)+ring*pud*.5;}`:""}
float sn=uSnow*smoothstep(.28,.62,up${i?"":"*.9"}+(n-.5)*.5-(1.-uSnow)*.55);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,1.)*(.93+.1*n),sn*${i?s?"mix(.4,.84,smoothstep(.8,.96,diffuseColor.a))*(.86+.2*n)":"(.5+.2*n)":".94"});}`))},n.customProgramCacheKey=()=>"land"+(e?1:0)+(t?1:0)+(i?1:0)+(s?1:0)+(r?1:0),n}var a4=new yt().set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),Ja=new ke,o4=new ke,c4=new ke,Qa=(n,e,t)=>"#"+o4.set(n).lerp(c4.set(e),t).getHexString(),oe=(n,e,t=0,i=0,s=0,r={})=>((r.sx||r.sy||r.sz)&&n.scale(r.sx||1,r.sy||1,r.sz||1),(r.rx||r.ry||r.rz)&&n.applyMatrix4(new yt().makeRotationFromEuler(new yn(r.rx||0,r.ry||0,r.rz||0))),n.translate(t,i,s),{geo:n,col:e,glow:!!r.glow,sway:(r.sway!==void 0?r.sway:1)+(r.short?4:0),soft:!!n.userData.soft,lit:r.lit||0,round:r.round?1:0}),Ct=(n,e,t,i=5)=>new rs(n,e,t,i,1),lf=(n,e,t=6)=>new Ks(n,e,t,1);var s0=(n,e,t)=>new oi(n,e,t);function r0(n){if(!n.length)return null;let e=[],t=[],i=[],s=[];for(let a of n){let o=a.geo.index?a.geo.toNonIndexed():a.geo;a.soft||o.computeVertexNormals(),o.applyMatrix4(a4);let c=o.attributes.position.array,h=o.attributes.normal.array;Ja.set(a.col);for(let l=0;l<c.length;l+=3){e.push(c[l],c[l+1],c[l+2]),t.push(h[l],h[l+1],h[l+2]);let d=1+a.lit+(a.round?.17*h[l+2]-.04+.09*(ct(Math.round(c[l]),Math.round(c[l+1]*3+c[l+2]))-.5):0);i.push(Math.min(1,Ja.r*d),Math.min(1,Ja.g*d),Math.min(1,Ja.b*d)),s.push(a.sway)}a.geo.dispose()}let r=new Rt;return r.setAttribute("position",new Je(e,3)),r.setAttribute("normal",new Je(t,3)),r.setAttribute("color",new Je(i,3)),r.setAttribute("sway",new Je(s,1)),r}var Ei=0,ct=(n,e=0)=>{let t=Math.sin(n*127.1+e*311.7+7.3)*43758.5453;return t-Math.floor(t)};function ut(n,e=0,t=.14,i=2){let s=new $s(1,Math.max(0,i-Ei)),r=s.attributes.position,a=s.attributes.normal,o=ct(e)*6.28,c=ct(e,2)*6.28;for(let h=0;h<r.count;h++){let l=r.getX(h),d=r.getY(h),m=r.getZ(h),x=1+t*(Math.sin(l*3.1+o)+Math.sin(d*3.7+c)+Math.sin(m*3.3+o+c))*.55+t*.45*Math.sin(l*7+m*6+c)*Math.cos(d*6+o);a.setXYZ(h,l,d,m),r.setXYZ(h,l*x*n,d*x*n,m*x*n)}return s.userData.soft=!0,s}function Bn(n,e=0,t=.3,i=1){let s=ut(n,e,t,i+Ei),r=s.attributes.position;for(let a=0;a<r.count;a++)r.getY(a)<-n*.35&&r.setY(a,-n*.35);return s.userData.soft=!1,s}function zt(n,e,t,{bend:i=0,seed:s=0,flare:r=.7,seg:a=8}={}){let o=new rs(e,n,t,Math.max(5,a-Ei*2),4),c=o.attributes.position,h=ct(s,5)*6.28;for(let l=0;l<c.count;l++){let d=c.getX(l),m=c.getZ(l),x=c.getY(l)+t/2,b=x/t,S=Math.atan2(m,d),p=1+r*Math.exp(-b*9)*(1+.35*Math.cos(S*3+h))+.05*Math.sin(S*5+b*7+h);d=d*p+Math.cos(h)*i*b*b,m=m*p+Math.sin(h)*i*b*b,c.setXYZ(l,d,x,m)}return o.computeVertexNormals(),o.userData.soft=!0,o}function lr(n,e,t,i,s=.75){let r=[],a=[],o=Ei?2:3,c=Math.cos(i),h=Math.sin(i),l=(x,b)=>{let S=n*(1-x*x)*.5*b,p=t*x*x,y=e*x*(1-.18*x*Math.min(1,Math.abs(t)/e));return[p*c-S*h,y,p*h+S*c]},d=(x,b,S)=>{for(let p of[x,b,S,x,S,b])r.push(...p),a.push(c*(1-s),s,h*(1-s))};for(let x=0;x<o;x++){let b=x/o,S=(x+1)/o,p=l(b,-1),y=l(b,1),v=l(S,1),M=l(S,-1);d(p,y,v),x<o-1&&d(p,v,M)}let m=new Rt;return m.setAttribute("position",new Je(r,3)),m.setAttribute("normal",new Je(a,3)),m.userData.soft=!0,m}function a0(n,e,t){let i=Math.max(7,13-Ei*4),s=[],r=[];for(let o=0;o<i*2;o++){let c=o/(i*2)*6.283+ct(t)*6,h=(o%2?.74:1)*(1+.12*(ct(t,o)-.5));r.push([Math.cos(c)*n*h,(o%2?.16:0)*e+ct(o,t)*e*.06,Math.sin(c)*n*h])}for(let o=0;o<i*2;o++){let c=r[o],h=r[(o+1)%(i*2)];s.push(0,e,0,...h,...c,0,e*.22,0,...c,...h)}let a=new Rt;return a.setAttribute("position",new Je(s,3)),a.computeVertexNormals(),a}function ls(n,e,t=0,i=.05){let s=new Na(1,Math.max(8,16-Ei*6),Math.max(4,7-Ei*2),0,Math.PI*2,0,Math.PI*.56),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a),c=r.getY(a),h=r.getZ(a),l=1+i*Math.sin(Math.atan2(h,o)*5+t);r.setXYZ(a,o*n*l,Math.max(-.12,c)*e,h*n*l)}return s.computeVertexNormals(),s.userData.soft=!0,s}var fr=(n,e,t,i,s,r,a,{flat:o=1,size:c=3.6,sway:h=1}={})=>Ei?[]:Array.from({length:n},(l,d)=>{let m=ct(a,d),x=d*2.39996,b=1-1.65*m,S=Math.sqrt(Math.max(0,1-b*b)),p=c*(.7+.7*ct(d,a));return oe(new Da(p,0),r[d%r.length],t+Math.cos(x)*S*e,i+b*e*o,s+Math.sin(x)*S*e,{sy:.55,rz:Math.cos(x)*.7*S,rx:-Math.sin(x)*.7*S,sway:h,lit:.12*b})}),cs=(n,e,t,i={})=>t.flatMap(([s,r,a,o],c)=>[oe(ut(s,e*7+c,i.wob||.13),n.canopy[(e+c)%3],r,a,o,{sy:i.sy||.88,sway:i.sway,round:1}),...fr(i.n||Math.round(s*1.1),s*1.02,r,a,o,n.canopy,e*3+c,{flat:i.sy||.88,size:s*.21,sway:i.sway})]),Kt=(n,e,t,i,s,r,a,o,c=0,h={})=>oe(zt(n,e,t,{flare:0,bend:h.bend||2,seed:h.seed||t,seg:6}),i,s,r,a,{rz:o,rx:c,sway:h.sway===void 0?.3:h.sway}),ul={oak:(n,e)=>[oe(zt(5,3.2,32,{bend:3,seed:e}),n.trunk,0,0,0,{sway:0}),Kt(2,1,17,n.trunk,0,20,0,.8),Kt(1.8,.9,15,n.trunk,0,22,0,-.85,.3),...cs(n,e,[[18,0,44,0],[13,-14,38,5],[12.5,13,39,-4],[11,3,36,12],[10.5,-3,37,-12],[11,1,57,1]])],pine:(n,e)=>{let t=[oe(zt(3.8,1.4,56,{bend:1.5,seed:e}),n.trunk,0,0,0,{sway:0})];for(let i=0;i<6;i++){let s=i/5;t.push(oe(a0(20-s*14.5,17-s*4,e*9+i),n.canopy[(e+i)%3],Math.sin(i*2+e)*.8,10+i*9.6,Math.cos(i*2+e)*.8,{sway:.35+s*.65,ry:i*.7,lit:-.05+s*.14}))}return t},willow:(n,e)=>{let t=[oe(zt(6.4,4,30,{bend:6,seed:e+2}),n.trunk,0,0,0,{sway:0}),Kt(2.4,1.2,18,n.trunk,0,22,0,.9),Kt(2.2,1.1,18,n.trunk,0,22,0,-.9,.4),...cs(n,e,[[19,0,44,0],[13,-12,40,7],[13,12,41,-6]],{sy:.62})];for(let i=0;i<26;i++){let s=i*2.39996,r=13+9*ct(i,e),a=20+14*ct(e,i);t.push(oe(lr(4.2,a,4,s,.4),n.canopy[(e+i)%3],Math.cos(s)*r,43-r*.18,Math.sin(s)*r,{rx:Math.PI,sway:1.2,lit:-.04}))}return t},dead:(n,e)=>{let t=[oe(zt(5,2,42,{bend:7,seed:e+1}),n.trunk,0,0,0,{sway:0})],i=ct(e,3)*6;for(let s=0;s<6;s++){let r=i+s*1.9,a=18+s*4.4,o=20-s*1.6,c=Math.cos(r),h=Math.sin(r);t.push(Kt(1.9-s*.2,.6,o,n.canopy[(e+s)%3],0,a,0,-c*.95,h*.95,{bend:4,seed:s+e})),t.push(Kt(.9,.3,o*.55,n.trunk,c*o*.5,a+o*.42,h*o*.5,-c*.2+.5,h*.3,{bend:2,seed:s}))}return t},shroom:(n,e)=>{let t=[oe(zt(7.5,5,36,{bend:4,seed:e,flare:.5,seg:10}),n.trunk,0,0,0,{sway:0}),oe(ls(26,19,e),n.canopy[e],2,32,1,{sway:.2,round:1}),oe(Ct(22,15,2.5,14),"#e8dcc4",2,31,1,{sway:.2}),oe(ls(9,7,e+3),n.canopy[(e+1)%3],-13,13,8,{sway:.1}),oe(zt(2.4,1.8,14,{bend:2,flare:.3}),n.trunk,-13,0,8,{sway:0})];for(let i=0;i<9;i++){let s=i*2.4+e,r=6+i*1.9,a=33+19*Math.sqrt(Math.max(0,1-(r/26)**2));t.push(oe(ut(2.1+ct(i,e)*1.6,i,0,1),n.glow,2+Math.cos(s)*r,a,1+Math.sin(s)*r,{sy:.4,glow:!0,sway:.2}))}return t},cypress:(n,e)=>[oe(zt(3.4,2.4,14,{bend:0,seed:e}),n.trunk,0,0,0,{sway:0}),...[[10.5,0,20,0,1.25],[10,1,36,1,1.4],[8,-.5,52,0,1.5],[5,0,67,0,1.8]].flatMap(([t,i,s,r,a],o)=>[oe(ut(t,e*5+o,.12),n.canopy[(e+o)%3],i,s,r,{sy:a,sway:.3+o*.15,round:1}),...fr(9,t,i,s,r,n.canopy,o+e,{flat:a,size:2.2,sway:.3+o*.15})])],maple:(n,e)=>[oe(zt(4.4,2.6,32,{bend:4,seed:e+4}),n.trunk,0,0,0,{sway:0}),...[0,1,2,3].map(t=>oe(ut(1.5,t,.2,1),"#2a211a",Math.cos(t*2.2)*3.5,6+t*6,Math.sin(t*2.2)*3.5,{sy:.55,sway:0})),Kt(1.8,.8,16,n.trunk,0,20,0,.8),Kt(1.6,.8,15,n.trunk,0,21,0,-.8,-.4),...cs(n,e,[[17,0,45,0],[13,-14,37,3],[12.5,13,39,-5],[11,4,37,11],[10,-2,58,2]],{wob:.17})],root:(n,e)=>{let t=[oe(zt(9,5.5,24,{bend:4,seed:e,flare:.9,seg:10}),n.trunk,0,0,0,{sway:0}),...cs(n,e,[[18,0,33,0],[12,-13,29,6],[12,12,30,-6]],{sy:.6,sway:.3})];for(let i=0;i<6;i++){let s=i/6*6.283+ct(e)*2;t.push(oe(new Ts(9+i%2*3,1.9,5,Math.max(5,9-Ei*3),Math.PI),n.trunk,Math.cos(s)*12,-1,Math.sin(s)*12,{ry:-s,sway:0}))}for(let i=0;i<4;i++)t.push(oe(ut(2,i,0,1),n.glow,Math.cos(i*1.7+e)*11,41-i*1.2,Math.sin(i*1.7+e)*11,{glow:!0,sway:.3}));return t},thorn:(n,e)=>{let t=[oe(zt(4.6,2.6,28,{bend:9,seed:e}),n.trunk,0,0,0,{sway:0})],i=ct(e,5)*6.28,s=Math.cos(i)*9,r=Math.sin(i)*9;t.push(oe(zt(2.6,1,30,{bend:-12,seed:e,flare:0}),n.trunk,s,27,r,{sway:.3}),Kt(1.9,.6,22,n.trunk,s*.6,20,r*.6,.9),Kt(1.7,.5,20,n.trunk,s*.5,18,r*.5,-.8,.6));for(let a=0;a<16;a++){let o=a*2.4,c=8+a*3,h=Math.min(1,c/28)**2;t.push(oe(lf(1.3,8+4*ct(a,e),5),n.canopy[(e+a)%3],s*h*(c>28?1-(c-28)/40:1)+Math.cos(o)*4,c,r*h*(c>28?1-(c-28)/40:1)+Math.sin(o)*4,{rz:-Math.cos(o)*1.25,rx:Math.sin(o)*1.25,sway:.2}))}return t},birch:(n,e)=>{let t="#e8e4d0",i=[Qa(n.canopy[2],n.grass[0],.45),Qa(n.canopy[1],n.grass[0],.3),n.canopy[2]],s=[oe(zt(2.6,1.3,50,{bend:2.5,seed:e+7,flare:.4}),t,0,0,0,{sway:0})];for(let r=0;r<8;r++){let a=4+r*5.6,o=2.6-1.3*a/50+.15,c=r*2.1+e;s.push(oe(s0(1.9,.6,.5),"#2a2438",Math.cos(c)*o,a,Math.sin(c)*o,{ry:-c+Math.PI/2,sway:0}))}return s.push(Kt(1,.5,14,t,0,30,0,.7,.2,{seed:e}),Kt(.9,.4,12,t,0,34,0,-.8,-.3,{seed:e+1})),s.concat(cs(Object.assign({},n,{canopy:i}),e,[[9,1,52,0],[7,-8,44,4],[7,8,46,-3],[6,2,40,-8],[6.5,-3,59,2]],{sy:.95,n:10,wob:.2,sway:1.1}))},bloom:(n,e)=>{let t=[n.flower[1],"#f8f4e4",n.flower[0]],i=[t[e%3],Qa(t[e%3],"#f8f4e4",.45),t[(e+1)%3]],s="#4a3524";return[oe(zt(4,2.4,26,{bend:5,seed:e+3}),s,0,0,0,{sway:0}),Kt(1.8,.8,15,s,0,17,0,.9),Kt(1.6,.7,14,s,0,19,0,-.9,.5),...cs(Object.assign({},n,{canopy:i}),e,[[14,0,36,0],[10,-11,31,4],[10,10,32,-4],[9,2,29,10],[8.5,0,46,0]],{wob:.18,n:18}),...Array.from({length:6},(r,a)=>oe(ut(1.3,a,0,1),i[a%3],Math.cos(a*2.3+e)*(11+a),.6,Math.sin(a*2.3+e)*(9+a),{sy:.22,sway:0}))]},poplar:(n,e)=>{let t=[oe(zt(3,1.6,22,{bend:1,seed:e+5}),n.trunk,0,0,0,{sway:0})];for(let i=0;i<5;i++){let s=20+i*10.5,r=7.6-Math.abs(i-1.6)*1.25,a=.25+i*.18;t.push(oe(ut(r,e*4+i,.16),n.canopy[(e+i)%3],Math.sin(i+e)*.8,s,Math.cos(i*1.3+e)*.8,{sy:1.5,sway:a,round:1}),...fr(8,r,0,s,0,n.canopy,e+i*3,{flat:1.5,size:2,sway:a}))}return t},sapling:(n,e)=>{let t=[Qa(n.canopy[1],n.grass[0],.5),n.canopy[2],Qa(n.canopy[0],n.grass[1],.4)];return[oe(zt(1.6,.8,22,{bend:3,seed:e+9,flare:.3}),n.trunk,0,0,0,{sway:.15}),Kt(.6,.3,8,n.trunk,0,14,0,.8,0,{sway:.4}),...cs(Object.assign({},n,{canopy:t}),e,[[7,0,26,0],[5,-5,22,3],[5,5,23,-2]],{sway:1.2,n:8})]},fir:(n,e)=>{let t=[oe(zt(3,1,66,{bend:.8,seed:e+2}),n.trunk,0,0,0,{sway:0})];for(let i=0;i<8;i++){let s=i/7;t.push(oe(a0(13-s*10,12-s*3,e*7+i),n.canopy[(e+i)%3],0,8+i*7.6,0,{sway:.3+s*.6,ry:i*1.1,lit:-.1+s*.16}))}return t.push(oe(lf(1.6,9,5),n.canopy[e],0,71,0,{sway:1})),t},twist:(n,e)=>{let t=ct(e+11,5)*6.28,i=Math.cos(t),s=Math.sin(t);return[oe(zt(4.4,2,30,{bend:14,seed:e+11}),n.trunk,0,0,0,{sway:0}),Kt(2,.9,20,n.trunk,i*8,22,s*8,-i*1.1,s*1.1,{bend:5,seed:e}),Kt(1.6,.7,14,n.trunk,i*4,18,s*4,i*1.2,-s*1.2,{bend:3,seed:e+2}),...cs(n,e,[[12,i*20,33,s*20],[9,i*6,40,s*6],[8,-i*10,29,-s*10],[7,i*30,29,s*30]],{sy:.42,wob:.2,n:12})]},mangrove:(n,e)=>{let t=[oe(zt(3.4,2.2,26,{bend:2,seed:e,flare:0}),n.trunk,0,8,0,{sway:0})];for(let i=0;i<7;i++){let s=i/7*6.283+ct(e)*2,r=8+3*ct(i,e);t.push(oe(new Ts(r,1.1,4,Math.max(4,7-Ei*3),Math.PI/2),n.trunk,0,0,0,{rz:Math.PI/2,ry:s,sway:0}))}return t.concat(cs(n,e,[[15,0,40,0],[10,-11,35,5],[10,11,36,-5],[9,2,46,-6]],{sy:.7,wob:.16}))},stalk:(n,e)=>{let t=ct(e+4,5)*6.28,i=[oe(zt(2.6,1.8,48,{bend:6,seed:e+4,flare:.6}),n.trunk,0,0,0,{sway:.1})];for(let s=0;s<3;s++){let r=22+s*12,a=6*(r/48)**2,o=12-s*3.2,c=.2+s*.15;i.push(oe(ls(o,o*.55,e+s),n.canopy[(e+s)%3],Math.cos(t)*a,r,Math.sin(t)*a,{sway:c,round:1}),oe(Ct(o*.85,o*.6,1.2,10),n.glow,Math.cos(t)*a,r-.4,Math.sin(t)*a,{glow:!0,sway:c}))}return i},crystal:(n,e)=>{let t=[oe(zt(4,1.8,34,{bend:5,seed:e+6}),n.trunk,0,0,0,{sway:0}),Kt(1.6,.6,16,n.trunk,0,22,0,.9,.3,{seed:e}),Kt(1.5,.6,15,n.trunk,0,25,0,-.85,-.4,{seed:e+1})];for(let i=0;i<9;i++){let s=i*2.4+e,r=4+7*ct(i,e),a=26+12*ct(e,i),o=2+2.5*ct(i+3,e);t.push(oe(Ct(0,o*.6,o*2.6,5),i%3?n.glow:"#a8dce4",Math.cos(s)*r,a,Math.sin(s)*r,{rz:-Math.cos(s)*.5,rx:Math.sin(s)*.5,glow:!0,sway:.15}))}return t},ashen:(n,e)=>{let t=[oe(zt(5,2.2,36,{bend:4,seed:e+8}),"#1a1626",0,0,0,{sway:0}),Kt(1.8,.5,18,"#2a2438",0,20,0,.9,0,{seed:e}),Kt(1.6,.5,15,"#2a2438",0,26,0,-1,.5,{seed:e+3}),Kt(1.2,.4,10,"#1a1626",0,31,0,.3,-.9,{seed:e+5})];for(let i=0;i<6;i++){let s=i*2.1+e,r=4+i*5,a=4.6-i*.4;t.push(oe(s0(.9,2.6,.6),i%2?"#ff6a5f":"#f0a040",Math.cos(s)*a,r,Math.sin(s)*a,{ry:-s,glow:!0,sway:0}))}for(let i=0;i<3;i++)t.push(oe(ut(1.2,i,.3,1),"#ff6a5f",Math.cos(i*2+e)*12,1,Math.sin(i*2+e)*10,{sy:.4,glow:!0,sway:0}));return t},spire:(n,e)=>{let t=(i,s,r,a,o,c,h)=>{let l=new Ks(i,s,7,4),d=l.attributes.position;for(let m=0;m<d.count;m++){let x=d.getY(m),b=x/s+.5,S=1+.22*(ct(Math.round(x),Math.round(Math.atan2(d.getZ(m),d.getX(m))*3)+h)-.5)*(1-b);d.setX(m,d.getX(m)*S+Math.sin(b*3+h)*i*.2),d.setZ(m,d.getZ(m)*S)}return oe(l,c,r,s/2,a,{rz:o,sway:0})};return[t(11,76,0,0,.03,n.canopy[e],e),t(7.5,44,11,4,-.16,n.canopy[(e+1)%3],e+3),t(6,30,-10,6,.2,n.canopy[(e+2)%3],e+5),oe(ut(2,1,.3,1),n.glow,-3,24,8.4,{sy:5.5,sx:.5,sz:.5,glow:!0,sway:0,rz:.08}),oe(ut(1.6,2,.3,1),n.glow,5,15,9,{sy:4,sx:.5,sz:.5,glow:!0,sway:0,rz:-.2})]}},dl=(n,e,t,i,s,r,a=2.6,o=0)=>Array.from({length:n},(c,h)=>{let l=h/n*6.283;return oe(ut(a*.62,h,0,1),t,i+Math.cos(l)*e,s,r+Math.sin(l)*e,{sy:.4,sx:1.25,ry:-l,short:o})}),hr=(n,e,t,i,s,r,a=0,o=0)=>Array.from({length:t},(c,h)=>{let l=h*2.39996+e,d=i*Math.sqrt((h+.4)/t),m=.65+.6*ct(h,e+t);return oe(lr(r,s*m,s*.45*ct(e+3,h),l),n.grass[(e+h)%3],a+Math.cos(l)*d,0,o+Math.sin(l)*d,{lit:.05*(h%3),short:1})}),o0={shrub:(n,e)=>[...[[8.5,0,7,0],[7,-7,5.5,3],[6.6,7,6,-2],[5.6,1,5,7]].flatMap(([t,i,s,r],a)=>[oe(ut(t,e*5+a,.15),n.shrub[(e+a)%3],i,s,r,{sy:.86,sway:.4,round:1}),...fr(8,t,i,s,r,n.shrub,e+a,{flat:.86,size:1.9,sway:.4})]),...e===1?[0,1,2,3,4].map(t=>oe(ut(1.1,t,0,1),n.flower[t%3],Math.cos(t*2.4)*7,9+t%3*2,Math.sin(t*2.4)*6,{sway:.4})):[]],thicket:(n,e)=>{let t=[];for(let i=0;i<13;i++){let s=i*2.4+e,r=14*Math.sqrt((i+.5)/13),a=28+ct(i,e)*16;t.push(oe(lr(4.4,a,5+7*ct(e,i),s,.55),n.canopy[(i+e)%3],Math.cos(s)*r,0,Math.sin(s)*r*.7,{sway:1.1}))}return t.concat(hr(n,e,7,13,14,2.4))},grass:(n,e)=>hr(n,e,9,5,11,1.9),fern:(n,e)=>Array.from({length:8},(t,i)=>{let s=i/8*6.283+e*.4,r=9+3*ct(i,e);return oe(lr(4.2,r,10+2*ct(e,i),s),n.grass[(e+i)%2],0,0,0,{lit:.04*(i%3),short:1})}),flower:(n,e)=>[0,1,2].flatMap(t=>{let i=t*2.1+e,s=Math.cos(i)*3.6,r=Math.sin(i)*3.6,a=7+t*1.6;return[oe(Ct(.4,.5,a,4),n.grass[0],s,a/2,r,{short:1}),oe(lr(1.8,5,3.4,i),n.grass[1],s,0,r,{short:1}),...dl(5,1.9,n.flower[(e+t)%3],s,a,r,2.3,1),oe(ut(1.05,t,0,1),n.flower[(e+t+1)%3],s,a+.4,r,{sy:.7,short:1})]}),mush:(n,e)=>{let t=["#a8302a","#c88a30","#6a4c9a"][e];return[oe(zt(1.7,1.1,5.5,{bend:.6,flare:.3}),"#e8e4d0",0,0,0,{sway:0}),oe(ls(5.2,4.2,e),t,0,5,0,{sway:0}),oe(zt(1.1,.8,3.4,{bend:.4,flare:.3}),"#e8e4d0",5,0,2.5,{sway:0}),oe(ls(3.1,2.6,e+1),t,5,3,2.5,{sway:0}),...[0,1,2,3].map(i=>oe(ut(.75,i,0,1),"#f8f4e4",Math.cos(i*1.7)*2.6,8.1-i*.3,Math.sin(i*1.7)*2.6,{sy:.5,sway:0}))]},rock:(n,e)=>{let t=["#7c7886","#928e80","#625e6e"][e];return[oe(Bn(9,e+1,.2),t,0,2.6,0,{sy:.68,sz:.86,sway:0}),oe(Bn(4.6,e+4,.2),t,8.5,1.2,4,{sy:.7,sway:0,lit:.06}),oe(Bn(3,e+7,.2),t,-8,.8,5,{sy:.7,sway:0,lit:-.05}),oe(ut(5,e,.2,1),n.grass[0],-2,7.6,-1,{sy:.22,sway:0})]},reed:(n,e)=>[...Array.from({length:6},(t,i)=>{let s=i*2.4+e;return oe(lr(2,20+8*ct(i,e),5*ct(e,i)+1,s,.5),n.grass[(e+i)%3],Math.cos(s)*3.4,0,Math.sin(s)*3.4,{short:1})}),...[0,1].flatMap(t=>[oe(Ct(.45,.55,23+t*4,4),n.grass[(e+1)%3],t*4-2,11.5+t*2,t*2-1),oe(ut(1.5,t,0,1),"#6a4c34",t*4-2,24+t*4,t*2-1,{sy:2})])],lily:(n,e)=>[...[[6,0,0],[4.2,7.5,3],[3.4,-5,6]].map(([t,i,s],r)=>oe(new rs(t,t*.9,.7,12,1,!1,.35+r,5.8),n.grass[(e+r)%3],i,.6,s,{sway:0,lit:.05})),...dl(6,1.9,n.flower[e],1,1.9,.5,2.4),...dl(4,.9,n.flower[e],1,2.8,.5,1.9),oe(ut(.9,1,0,1),"#f0e070",1,3.2,.5)],house:null},hf="#a67c4e",ff="#c69c66",c0="#7c5836",Ds={stone:(n,e)=>[oe(Bn(7.5,e+2,.16,2),["#7c7886","#8f8b7e","#625e6e"][e],0,11,0,{sy:2.1+e*.3,sz:.62,rz:(e-1)*.09,sway:0}),oe(ut(4.6,e,.2,1),n.grass[0],2,1,4,{sy:.4,sway:0}),oe(Bn(3.2,e+5,.2),"#6e6a78",8,1,2,{sy:.7,sway:0})],flowerbed:(n,e)=>[0,1,2,3,4,5,6].flatMap(t=>{let i=t*2.4,s=2.6*Math.sqrt(t)+1,r=Math.cos(i)*s*1.5,a=Math.sin(i)*s*1.3,o=5+3*ct(t,e);return[oe(Ct(.35,.45,o,3),n.grass[0],r,o/2,a,{short:1}),...dl(5,1.6,n.flower[(e+t)%3],r,o,a,2,1),oe(ut(.9,t,0,1),"#f0e070",r,o+.3,a,{sy:.7,short:1})]}).concat(hr(n,e,8,10,7,1.6)),stump:(n,e)=>[oe(zt(7.6,6.2,9,{seed:e,flare:.45,seg:12}),n.trunk,0,0,0,{sway:0}),oe(Ct(6.1,6.1,.5,14),"#d09a50",0,9.1,0,{sway:0}),oe(Ct(3.9,3.9,.5,12),"#b8803c",0,9.3,0,{sway:0}),oe(Ct(1.6,1.6,.5,9),"#d8a860",0,9.5,0,{sway:0}),...e?[oe(ls(3,1.6,e),"#e0a050",7,4,2,{sway:0})]:[]],log:(n,e)=>[oe(Ct(4.6,5,34,12),n.trunk,0,4.2,0,{rz:Math.PI/2,sway:0}),oe(Ct(4,4,.6,12),"#d09a50",17.2,4.2,0,{rz:Math.PI/2,sway:0}),oe(Ct(4.3,4.3,.6,12),"#d09a50",-17.2,4.2,0,{rz:Math.PI/2,sway:0}),Kt(1.6,.9,7,n.trunk,4,7,0,-.5,.4,{sway:0}),oe(ut(5,e,.2,1),n.grass[0],-6,8,0,{sy:.25,sx:1.4,sway:0})],fernbed:(n,e)=>[-8,0,8].flatMap((t,i)=>Array.from({length:6},(s,r)=>{let a=r/6*6.283+i;return oe(lr(3.6,8,9,a),n.grass[(e+r)%3],t,0,i*5-5,{short:1})})),mound:(n,e)=>[oe(ls(27,10,e,.08),n.gnd,0,0,0,{sway:0,round:1}),oe(Bn(4.4,e,.2),"#7c7886",4,13,0,{sy:1.7,sway:0}),...hr(n,e,8,20,9,1.8)],web:(n,e)=>[oe(zt(1.5,.9,25,{bend:3,seed:e}),"#4a3524",-13,0,0,{sway:0}),oe(zt(1.5,.9,25,{bend:3,seed:e+2}),"#4a3524",13,0,0,{sway:0}),...[0,1,2,3].map(t=>oe(Ct(.3,.3,27,4),"#e8e4d0",0,15,0,{rz:Math.PI/2+t*Math.PI/4,sway:.2})),...[4,7.5,11].map(t=>oe(new Ts(t,.28,4,10),"#e8e4d0",0,15,0,{sway:.2}))],bones:(n,e)=>[oe(ut(3.6,e,.08,2),"#ece6d4",0,3,0,{sway:0}),oe(ut(.9,1,0,1),"#2a2430",1.3,3.2,3,{sway:0}),oe(ut(.9,1,0,1),"#2a2430",-1.3,3.2,3,{sway:0}),...[[6,2,.5+e,9],[-5,-2,-.4,7]].flatMap(([t,i,s,r])=>[oe(Ct(.7,.7,r,6),"#d4cebc",t,1,i,{rz:Math.PI/2,ry:s,sway:0}),oe(ut(1.2,1,0,1),"#d4cebc",t+Math.cos(s)*r/2,1,i-Math.sin(s)*r/2,{sway:0}),oe(ut(1.2,1,0,1),"#d4cebc",t-Math.cos(s)*r/2,1,i+Math.sin(s)*r/2,{sway:0})])],glowshroom:(n,e)=>[[0,0,7.5,6],[6,3,4,3.6],[-5,4,5.5,4]].flatMap(([t,i,s,r],a)=>[oe(zt(1.7*r/6+.4,1.1*r/6+.3,s,{bend:.8,seed:a+e,flare:.3}),"#e8e4d0",t,0,i,{sway:0}),oe(ls(r,r*.75,a+e),a===1?n.flower[e]:n.glow,t,s,i,{glow:!0,sway:0})]),column:(n,e)=>{let t=e===2?40:e===1?28:18,i=[oe(Ct(8,8.6,4,14),"#b8b09c",0,2,0,{sway:0})];for(let s=0;s<Math.round(t/9);s++)i.push(oe(Ct(5.9,6.1,8.4,12),s%2?"#b0a48a":"#a69a80",Math.sin(s*5+e)*.5,8+s*8.8,Math.cos(s*3+e)*.5,{ry:s*.4,sway:0}));return i.push(e===2?oe(Ct(8.4,6.4,4,14),"#c8c0ac",0,t+6,0,{sway:0}):oe(Bn(5.8,e,.22),"#b0a48a",0,t+3,0,{sy:.5,sway:0}),oe(Ct(5,5.4,8,12),"#a69a80",13,4,7,{rz:Math.PI/2,ry:.7,sway:0}),oe(ut(4.6,e,.2,1),n.shrub[e],-5,2,5,{sy:.6,sway:.1})),i},rubble:(n,e)=>[0,1,2,3,4].map(t=>oe(Bn(5-t*.7,t+e*5,.24),["#928e80","#b0a48a","#7a7684"][(e+t)%3],Math.cos(t*2.4)*t*3.2,1,Math.sin(t*2.4)*t*2.6,{sy:.75,ry:t+e,sway:0})),ivy:(n,e)=>[[8,0,0],[6,7,3],[5,-6,4]].flatMap(([t,i,s],r)=>[oe(ut(t,e+r,.18),n.shrub[(e+r)%3],i,2,s,{sy:.42,sway:.2,round:1}),...fr(7,t,i,2,s,n.shrub,r+e,{flat:.45,size:1.8,sway:.2})]),leafpile:(n,e)=>[oe(ut(10,e,.14),n.canopy[e],0,.6,0,{sy:.32,sway:0,round:1}),oe(ut(6,e+2,.14),n.canopy[(e+1)%3],8,.5,3,{sy:.34,sway:0}),...fr(16,10,0,.6,0,n.canopy,e,{flat:.34,size:1.8,sway:0})],gear:(n,e)=>[oe(new Ts(7,1.9,6,16),"#b0743a",0,8.6,0,{sway:0}),...Array.from({length:8},(t,i)=>{let s=i/8*6.283;return oe(Ct(1.3,1.6,3.4,5),"#a8682a",Math.cos(s)*9.4,8.6+Math.sin(s)*9.4,0,{rz:s-Math.PI/2,sway:0})}),oe(Ct(2.6,2.6,3.6,10),"#7a5a38",0,8.6,0,{rx:Math.PI/2,sway:0}),...[0,1].map(t=>oe(Ct(.8,.8,13,6),"#9a6632",0,8.6,0,{rz:t*Math.PI/2,sway:0})),oe(Bn(5,e,.2),"#6a5848",4,1,5,{sy:.5,sway:0})],crystal:(n,e)=>[0,1,2,3,4].map(t=>{let i=t*2.5+e,s=[5,3.8,3.2,2.6,2][t];return oe(Ct(0,s*.62,s*1.5,6),[n.glow,"#a8dce4",n.flower[e]][t%3],Math.cos(i)*t*2,s*3.1,Math.sin(i)*t*2,{rz:-Math.cos(i)*.09*t,rx:Math.sin(i)*.09*t,glow:!0,sway:0})}).concat([0,1,2,3,4].map(t=>{let i=t*2.5+e,s=[5,3.8,3.2,2.6,2][t];return oe(Ct(s*.62,s*.5,s*2.4,6),[n.glow,"#a8dce4",n.flower[e]][t%3],Math.cos(i)*t*2,s*1.2,Math.sin(i)*t*2,{rz:-Math.cos(i)*.09*t,rx:Math.sin(i)*.09*t,glow:!0,sway:0,lit:-.14})}),[oe(Bn(6.4,e,.22),"#3b3350",0,.6,0,{sy:.4,sway:0})]),burrow:(n,e)=>[oe(ls(21,11,e,.1),n.gnd,0,0,0,{sway:0,round:1}),oe(ut(8,e,.06),"#0d0b14",0,3,15.5,{sz:.5,sy:.85,sway:0}),...[0,1,2,3,4].map(t=>oe(Bn(3,t+e,.2),"#55505e",Math.cos(t*.8-.1)*11,1+Math.sin(t*.8-.1)*7,17,{sway:0})),...hr(n,e,6,14,8,1.8)],voidpool:(n,e)=>[oe(Ct(16,17,.8,20),"#2a2438",0,.5,0,{sway:0}),oe(Ct(13.5,13.5,.9,20),n.glow,0,.8,0,{glow:!0,sway:0}),oe(Ct(8,8,.9,16),"#e0b8ff",1,1,1,{glow:!0,sway:0}),...Array.from({length:9},(t,i)=>{let s=i/9*6.283;return oe(Bn(2.6+1.5*ct(i,e),i,.25),"#3a2f5a",Math.cos(s)*16.4,1,Math.sin(s)*16.4,{sway:0})})],thornbush:(n,e)=>[oe(ut(8,e,.18),n.shrub[e],0,6,0,{sway:.3,round:1}),oe(ut(5.6,e+2,.18),n.shrub[(e+1)%3],7,4,3,{sway:.3}),...Array.from({length:12},(t,i)=>{let s=i*2.4;return oe(lf(.95,8+3*ct(i,e),5),n.canopy[(e+i)%3],Math.cos(s)*7,5+i%4*2.2,Math.sin(s)*7,{rz:-Math.cos(s)*1.15,rx:Math.sin(s)*1.15,sway:.3})})],lava:(n,e)=>[oe(ut(11,e,.16),"#2a1c20",0,0,0,{sy:.1,sz:.8,sway:0}),...[0,1,2,3,4].map(t=>oe(ut(5.2-t*.7,t+e,.22,1),t%2?"#f0a040":n.glow,Math.cos(t*2.1+e)*t*3,1,Math.sin(t*2.1+e)*t*2.2,{sy:.12,sx:1.7,ry:t*.9+e,glow:!0,sway:0}))],spike:(n,e)=>[[4,21,0,0],[2.7,13,6,2],[2.2,10,-5,3]].map(([t,i,s,r],a)=>{let o=new Ks(t,i,7,3);return oe(o,n.canopy[(e+a)%3],s,i/2,r,{sway:0,rz:(e-1)*.12-s*.02})}).concat([oe(Bn(5.5,e,.25),n.canopy[(e+1)%3],0,.4,1,{sy:.4,sway:0})]),rail:(n,e)=>[...[-20,20].flatMap(t=>[oe(Ct(2.3,2.7,16,9),hf,t,8,0,{sway:0}),oe(ut(2.9,1,0,1),ff,t,16.4,0,{sy:.75,sway:0})]),oe(Ct(1.5,1.5,40,7),ff,0,13,0,{rz:Math.PI/2,sway:0}),oe(Ct(1.2,1.2,40,7),hf,0,7.4,0,{rz:Math.PI/2,sway:0}),oe(Ct(.9,.9,12,6),c0,e*8-8,10,0,{rz:.5,sway:0})],shore:(n,e)=>{let t=n.tree==="spire",i=t?["#3b3350","#4a3a48","#2a2438"]:["#8d8a84","#a29d90","#77747c"];return Array.from({length:6},(r,a)=>{let o=3.9+1.7*ct(a,e+2);return oe(Bn(o,a+e*6,.15,1),i[(a+e)%3],-17+a*6.9+ct(e,a),2.2,ct(a+3,e)*2.4-1.2,{sy:.95,sx:1.05,ry:a,sway:0,lit:.08*(ct(a,e)-.5)})}).concat(t?[oe(ut(2,e,.2,1),n.glow,4,1.2,4.4,{sy:.5,sx:3,glow:!0,sway:0})]:[oe(ut(3.4,e,.2,1),n.grass[e],-6+e*7,1.6,-4,{sy:.6,sway:.2}),...hr(n,e,4,4,8,1.7,10-e*9,-5)])}};Ds.bush=(n,e)=>[[13,0,4,0],[9,-11,2,5],[9.5,10,2,-6],[7.5,6,2,11]].flatMap(([t,i,s,r],a)=>[oe(ut(t,e*7+a,.17),n.canopy[(e+a)%3],i,s,r,{sy:.6,sway:.14,round:1}),...fr(a?7:12,t,i,s,r,n.canopy,e*3+a,{flat:.62,size:2.6,sway:.2})]);Ds.crag=(n,e)=>{let t=n.crag||["#8a8678","#5c584e"];return[[12,0,5,0,1.15],[8.5,-11,3,6,.9],[9,10,2,-7,1],[5.5,6,2,12,.8],[4.5,-6,2,-12,.9]].slice(e===1?1:0).map(([i,s,r,a,o],c)=>oe(Bn(i*(.86+.24*ct(c,e)),e*9+c,.26),new ke(t[0]).lerp(new ke(t[1]),(c*.37+e*.2)%1),s,r,a,{sy:o,ry:ct(e,c)*3,rz:(ct(c+4,e)-.5)*.5,sway:0}))};Ds.cobble=(n,e)=>{let t=[],i=new ke(n.gnd).lerp(new ke("#9a958a"),.62);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=ct(r+e*5,s),o=ct(s+3,r+e),c=-15+r*10+(s%2?1.6:-1.6)+(a-.5)*1.4,h=-15+s*10+(o-.5)*1.4;t.push(oe(ut(5.1+a*.7,r*4+s+e*16,.07,1),i,c,.1,h,{sy:.24,sx:.96+.1*o,sway:0,lit:(a-.5)*.2}))}return t.concat(e===1?[]:hr(n,e,4,1.5,3.4,1.2,e?5:-5,e?-5:5))};Ds.deck=(n,e)=>[-13,13].map(t=>oe(Ct(2,2,40,7),c0,0,.4,t,{rz:Math.PI/2,sway:0})).concat([0,1,2,3,4].map(t=>{let i=new rs(3.7,3.7,40.6+ct(t,e)*1.6,8,1);return i.scale(1,1,.36),oe(i,[hf,ff,"#b48a58","#9a7044"][(t+e*2)%4],-16+t*8,2.5+ct(e,t)*.5,0,{rx:Math.PI/2,ry:0,sway:0})}));var df=["tree","shrub","thicket","grass","fern","flower","mush","rock","reed","lily"],l4=[...Object.keys(Ds),"reed","lily"],h4=Object.keys(ul),f4=new Set(["shroom","root","spire","stalk","crystal","ashen"]),d4=new Set(["tree","bush","thicket","crag","shrub","column","mound","stone","thornbush","web"]),hs=(n,e,t)=>{let i=n*374761393+e*668265263+t*2246822519|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},uf=n=>{Ei=n?1:0},u4=(n,e,t,i)=>e==="tree"?()=>ul[ul[i]?i:n.tree](n,t):e==="ruin"?()=>Ds.column(n,t):o0[e]?()=>o0[e](n,t):Ds[e]?()=>Ds[e](n,t):null;function l0(n,e,t,{small:i=new Set(["grass","flower","lily"]),tint:s=.1}={}){let r=new Qe,a=new Map,o=[],c=new yt,h=new Dt,l=new Y,d=new Y,m=new Y(0,0,1),x=0,b=0;for(let p of e){let y=((p.v|0)%3+3)%3,v=p.t==="tree"?ul[p.k]?p.k:n.tree:"",M=p.t+"|"+y+"|"+v,g=a.get(M);if(!g){let w=u4(n,p.t,y,v);if(!w)continue;g={kind:p.t,tk:v,v:y,build:w,list:[]},a.set(M,g)}g.list.push(p)}for(let p of a.values()){let y=p.list.length,v=p.build(),M=[[r0(v.filter(g=>!g.glow)),t.solid],[r0(v.filter(g=>g.glow)),t.glow]].filter(g=>g[0]);p.mat=new Float32Array(y*16),p.xy=new Float32Array(y*2),p.col=new Float32Array(y*3),b+=y,p.list.forEach((g,w)=>{let f=hs(g.x|0,g.y|0,7),u=g.sc||.85+hs(g.x|0,g.y|0,3)*.3,_=g.rot===void 0?1+(hs(g.x|0,g.y|0,5)-.5)*2*s:1+(hs(g.x|0,g.y|0,5)-.5)*s;h.setFromAxisAngle(m,g.rot===void 0?f*Math.PI*2:g.rot),l.set(u,u,u),d.set(g.x,g.y,g.z||0),c.compose(d,h,l),p.mat.set(c.elements,w*16),p.xy[w*2]=g.x,p.xy[w*2+1]=g.y,p.col[w*3]=_*(1+(f-.5)*s*.6),p.col[w*3+1]=_,p.col[w*3+2]=_*(1-(f-.5)*s*.6),p.kind==="tree"&&f4.has(p.tk)?o.push({x:g.x,y:g.y,z:30+(g.z||0),col:p.tk==="ashen"?"#ff6a5f":n.glow}):(p.kind==="glowshroom"||p.kind==="crystal"||p.kind==="voidpool"||p.kind==="lava")&&w%2===0&&o.push({x:g.x,y:g.y,z:12,col:n.glow})}),p.list=null,p.ims=M.map(([g,w])=>{let f=new kn(g,w,y);return f.castShadow=w===t.solid&&!i.has(p.kind),f.receiveShadow=w===t.solid,d4.has(p.kind)||(f.renderOrder=6),f.frustumCulled=!1,f.count=0,f.setColorAt(0,Ja.set("#fff")),x+=y*g.attributes.position.count/3,r.add(f),f})}let S=0;return r.userData.update=p=>{S=0;for(let y of a.values()){let v=y.xy.length/2,[M]=y.ims,g=0,w=M.instanceMatrix.array,f=M.instanceColor.array;for(let u=0;u<v;u++)p(y.xy[u*2],y.xy[u*2+1])&&(w.set(y.mat.subarray(u*16,u*16+16),g*16),f.set(y.col.subarray(u*3,u*3+3),g*3),g++);for(let u of y.ims)u!==M&&(u.instanceMatrix.array.set(w.subarray(0,g*16)),u.instanceColor.array.set(f.subarray(0,g*3))),u.count=g,u.visible=g>0,u.instanceMatrix.needsUpdate=!0,u.instanceColor.needsUpdate=!0;S+=g}},r.userData.glows=o,r.userData.count=b,r.userData.tris=x,r.userData.info=()=>({items:b,drawn:S}),r.userData.dispose=()=>{for(let p of a.values())for(let y of p.ims)y.geometry.dispose(),y.dispose()},r}function h0(n,{deck:e=!0}={}){let{map:t,ground:i,MW:s,MH:r,T:a}=n,o=[];if(!i)return o;let c=(d,m)=>d>=0&&m>=0&&d<s&&m<r&&!t[m*s+d],h=(d,m)=>c(d,m)&&i[m*s+d]===3,l=n.deckEW;for(let d=0;d<r;d++)for(let m=0;m<s;m++){if(!c(m,d)||i[d*s+m]===3)continue;let x=i[d*s+m]===4,b=(m+.5)*a,S=(d+.5)*a,p=Math.floor(hs(m,d,31)*3);x&&e&&o.push({t:"deck",x:b,y:S,v:p,sc:a/40,rot:!l||l[d*s+m]?0:Math.PI/2});for(let[y,v,M]of[[0,1,0],[-1,0,Math.PI/2],[0,-1,Math.PI],[1,0,-Math.PI/2]])if(h(m+y,d+v)){let g=x?a/2-1.5:a/2-2.5;o.push({t:x?"rail":"shore",x:b+y*g,y:S+v*g,v:(p+y+2*v+3)%3,sc:a/40,rot:M,dx:y,dy:v})}}return o}function pf(n,e,t=[]){let i=[],{map:s,ground:r,MW:a,MH:o,T:c}=e,h=a*o,l=m=>r&&r[m]===3,d=(m,x)=>t.every(b=>Math.hypot(b.x-m,b.y-x)>b.r);return n.extras.forEach(([m,x],b)=>{let S=m==="reed"||m==="lily",p=0;for(let y=0;y<x*30&&p<x;y++){let v=Math.floor(hs(y,b,a)*h),M=v%a,g=v/a|0;if(s[v])continue;if(S){if(m==="lily"?!l(v):!(l(v)||[v-1,v+1,v-a,v+a].some(u=>u>=0&&u<h&&l(u))))continue}else if(l(v)||r&&(r[v]===2||r[v]===4||r[v]>=5))continue;let w=(M+.2+hs(M,g,b+11)*.6)*c,f=(g+.2+hs(M,g,b+13)*.6)*c;d(w,f)&&(i.push({t:m,x:w,y:f,v:Math.floor(hs(M,g,b)*3)}),p++)}}),i}var an=(n,e)=>{let t=Math.imul(n|0,374761393)+Math.imul(e|0,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},to=new Float32Array(65536);for(let n=0;n<65536;n++)to[n]=an(n&255,(n>>8)+911);function Wn(n,e){let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i;s=s*s*(3-2*s),r=r*r*(3-2*r);let a=t&255,o=t+1&255,c=(i&255)<<8,h=(i+1&255)<<8,l=to[c+a],d=to[h+a];return(l+(to[c+o]-l)*s)*(1-r)+(d+(to[h+o]-d)*s)*r}function u0(n,e,t){let i=n/t,s=e/t,r=Math.floor(i),a=Math.floor(s),o=9;for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++){let l=r+h,d=a+c,m=l+.15+.7*an(l,d)-i,x=d+.15+.7*an(l+77,d-31)-s,b=m*m+x*x;b<o&&(o=b)}return Math.sqrt(Math.max(0,1-o*.95))}var Yt=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},Pn=n=>{let e=new ke(n);return[e.r,e.g,e.b]},tn=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t],pl={oak:{h:25,lump:24,up:11,rough:2,side:["#6b5238","#8a6a46"],leaf:1,dot:[["shrub",.22],["flower",.12]]},pine:{h:26,lump:20,up:12,rough:3,side:["#4c4a3e","#6a6854"],leaf:1,dot:[["shrub",.2],["fern",.2]]},willow:{h:23,lump:26,up:8,rough:2,side:["#3e3022","#5a4630"],leaf:1,dot:[["reed",.2],["shrub",.14]]},dead:{h:23,lump:30,up:7,rough:7,side:["#4a4654","#6e6a78"],top:["#7a7686","#5c5868"],moss:.25,dot:[["bones",.04],["rock",.14]]},shroom:{h:20,lump:28,up:8,rough:3,side:["#4a3a2a","#6a563c"],top:["#7a7038","#5f6a34"],moss:.5,dot:[["glowshroom",.2],["mush",.16]]},cypress:{h:21,lump:34,up:5,rough:8,side:["#7a7466","#a49c88"],top:["#aaa290","#8a8474"],moss:.45,dot:[["rubble",.16],["ivy",.2]]},maple:{h:25,lump:23,up:11,rough:3,side:["#5c3c26","#8a5a34"],leaf:1,dot:[["leafpile",.16],["shrub",.16]]},root:{h:24,lump:26,up:8,rough:6,side:["#221d30","#3b3350"],top:["#37304a","#274648"],moss:.3,dot:[["crystal",.1],["fern",.12]]},thorn:{h:22,lump:24,up:8,rough:8,side:["#241e34","#3a2f5a"],top:["#45386a","#2e264a"],moss:.2,dot:[["thornbush",.2]]},spire:{h:24,lump:22,up:9,rough:10,side:["#15111e","#2a2438"],top:["#2e273e","#1a1626"],moss:0,dot:[["spike",.16],["lava",.07]]}};function p4(n,e,t=1){let{map:i,MW:s,MH:r,T:a}=n,o=pl[e.tree]||pl.oak,c=(d,m)=>d<0||m<0||d>=s||m>=r||i[m*s+d]?1:0,h=(d,m)=>{let x=d/a-.5,b=m/a-.5,S=Math.floor(x),p=Math.floor(b),y=x-S,v=b-p;return(c(S,p)*(1-y)+c(S+1,p)*y)*(1-v)+(c(S,p+1)*(1-y)+c(S+1,p+1)*y)*v};return{mass:h,height:(d,m,x=h(d,m))=>{if(x<.3)return-3;let b=Wn(d*.06,m*.06),S=x+(b-.5)*.1,p=Yt(.36,.56,S),y=Yt(.44,.72,S);return-3+t*((o.h+3)*p+y*o.up*u0(d,m,o.lump)+(Wn(d*.11+40,m*.11)-.5)*o.rough*p+(x>.9?Wn(d*.02,m*.02)*5:0))},L:o,k3:t}}var m4=16;function g4(n,e,t,i){let{map:s,ground:r,MW:a,MH:o,T:c}=n,h=t?10:m4,l=a*h,d=o*h,m=document.createElement("canvas");m.width=l,m.height=d;let x=m.getContext("2d"),b=x.createImageData(l,d),S=b.data,p=new Uint8Array(a*o);for(let N=0;N<p.length;N++)p[N]=n.bld&&n.bld[N]?7:s[N]?0:r?r[N]===4?3:r[N]:0;let y=n.chunks.map(N=>({c:N,w:N.canvas.width,h:N.canvas.height,d:N.canvas.getContext("2d").getImageData(0,0,N.canvas.width,N.canvas.height).data,s:N.canvas.width/((N.tx1-N.tx0)*c)})),v=(N,B)=>{let V=N/c,K=B/c;for(let Z of y)if(V>=Z.c.tx0&&V<Z.c.tx1&&K>=Z.c.ty0&&K<Z.c.ty1){let G=(Math.min(Z.h-1,Math.floor((B-Z.c.ty0*c)*Z.s))*Z.w+Math.min(Z.w-1,Math.floor((N-Z.c.tx0*c)*Z.s)))*4;return[Z.d[G]/255,Z.d[G+1]/255,Z.d[G+2]/255]}return[.4,.45,.35]},M={};for(let N=0,B=0;N<p.length;N+=7){if(s[N])continue;let V=p[N],K=M[V]||(M[V]=[0,0,0,0]);if(!(K[3]>900))for(let Z=0;Z<3;Z++){let G=v((N%a+.2+.6*an(N,Z))*c,((N/a|0)+.2+.6*an(Z,N))*c);K[0]+=G[0],K[1]+=G[1],K[2]+=G[2],K[3]++}}let g=(N,B)=>{let V=M[N];return V&&V[3]?[V[0]/V[3],V[1]/V[3],V[2]/V[3]]:B},w=g(0,Pn(e.gnd)),f=g(1,tn(Pn(e.gnd),Pn("#8a6a46"),.5)),u=g(2,Pn("#a89a7c")),_=w.map(N=>Math.min(1,N*1.08)),A=tn(w,f,.28),E=w.map(N=>N*.84),T=e.tree==="spire",R=T?Pn("#241a22"):tn(Pn(e.gnd),Pn("#4e3c28"),.6),L=T?Pn("#3a2a30"):tn(f,Pn("#c8b48a"),.45),C=f.map(N=>N*.8),D=tn(f,Pn("#d8c8a0"),.28),F=Pn(e.water.deep).map(N=>N*.7),O=u.map(N=>N*.66),z=new Float32Array(8);for(let N=0;N<d;N++){let B=(N+.5)/h-.5,V=Math.floor(B),K=B-V,Z=Math.max(0,V),G=Math.min(o-1,V+1),ee=(N+.5)/h*c;for(let re=0;re<l;re++){let ge=(re+.5)/h-.5,ie=Math.floor(ge),pe=ge-ie,Se=Math.max(0,ie),I=Math.min(a-1,ie+1),W=(re+.5)/h*c,$=Z*a+Se,j=Z*a+I,Q=G*a+Se,ce=G*a+I,ye=p[$],se=p[j],_e=p[Q],be=p[ce],de=ye,ae=1,Te=ye===3?1:0,H=Wn(W*.045,ee*.045),Be=Wn(W*.13+31,ee*.13+9);if(ye!==se||ye!==_e||ye!==be){z.fill(0),z[ye]+=(1-pe)*(1-K),z[se]+=pe*(1-K),z[_e]+=(1-pe)*K,z[be]+=pe*K,Te=z[3];let Ie=-9,Ge=-9;for(let k=0;k<8;k++){if(!z[k])continue;let P=z[k]+(k===3?0:(Wn(W*.07+k*37,ee*.07)-.5)*.3);P>Ie?(Ge=Ie,Ie=P,de=k):P>Ge&&(Ge=P)}ae=Ie-Ge}let Me;if(de===0){let Ie=Wn(W*.011+5,ee*.011);Me=tn(w,_,Yt(.35,.8,H)),Me=tn(Me,E,Yt(.52,.85,Ie)*.6),Me=tn(Me,A,Yt(.62,.9,Be)*.7);let Ge=.95+.1*Be;Me=[Me[0]*Ge,Me[1]*Ge,Me[2]*Ge]}else de===1?(Me=tn(f,C,Yt(.4,.85,H)*.7),Me=tn(Me,D,Yt(.55,.9,Be)*.7),ae<.3&&(Me=tn(Me,C,(1-ae/.3)*.45))):de===3?Me=Te<.62?tn(R,F,Yt(.5,.62,Te)):F:de===2?Me=tn(O,w,Yt(.6,.85,H)*.35):Me=v(W,ee);if(de!==3&&Te>.1){let Ie=Yt(.14,.46,Te+(Be-.5)*.12);Me=tn(Me,Te>.34?R:L,Ie*.85)}let je=s[$]*(1-pe)*(1-K)+s[j]*pe*(1-K)+s[Q]*(1-pe)*K+s[ce]*pe*K,we=1-.36*Yt(.04,.45,je),it=(N*l+re)*4;S[it]=Me[0]*we*255,S[it+1]=Me[1]*we*255,S[it+2]=Me[2]*we*255,S[it+3]=de===0?255:196}}return x.putImageData(b,0,0),m}var x4=640,Zr={hill:.2,hollow:.2,water:.2,share:.2,scale:420};function y4(n,e,t,i){let{map:s,ground:r,MW:a,MH:o,T:c}=n,h=n.bld,l=t.k3,d=t.L.h,m=Math.ceil(a*(i?1.5:3)),x=Math.ceil(o*(i?1.5:3)),b=a*c/m,S=o*c/x,p=-Zr.water*d*l,y=Zr.hill*d*l,v=Zr.hollow*d*l,M=p-4*l,g=a*o,w=new Uint8Array(g),f=new Uint8Array(g),u=new Uint8Array(g);for(let N=0;N<g;N++){if(s[N])continue;let B=r?r[N]:0;w[N]=B===3||B===4?1:0,f[N]=B===4?1:0,u[N]=B===2||h&&h[N]?1:0}let _=(N,B,V)=>{let K=B/c-.5,Z=V/c-.5,G=Math.floor(K),ee=Math.floor(Z),re=K-G,ge=Z-ee,ie=(pe,Se)=>pe<0||Se<0||pe>=a||Se>=o?0:N[Se*a+pe];return(ie(G,ee)*(1-re)+ie(G+1,ee)*re)*(1-ge)+(ie(G,ee+1)*(1-re)+ie(G+1,ee+1)*re)*ge},A=(N,B,V)=>{let K=B/c|0,Z=V/c|0;return K>=0&&Z>=0&&K<a&&Z<o&&N[Z*a+K]===1},E=Zr.scale,T=(N,B)=>Wn(N/E+13.7,B/E+5.1)*.62+Wn(N/(E*.45)+3.3,B/(E*.45)+71.9)*.38,R=[];for(let N=0;N<4e3;N++){let B=Math.floor(an(N,77)*g);!s[B]&&!w[B]&&R.push(T((B%a+.5)*c,((B/a|0)+.5)*c))}R.sort((N,B)=>N-B);let L=R.length?R[Math.floor(R.length*Zr.share)]:.4,C=R.length?R[Math.floor(R.length*(1-Zr.share))]:.6,D=(N,B)=>{let V=t.mass(N,B),K=_(w,N,B),Z=_(u,N,B),G=T(N,B),ee=y*Yt(C-.012,C+.045,G)-v*Yt(L+.012,L-.045,G)+(Wn(N/95+8,B/95+2)-.5)*1.8*l;ee*=(1-Yt(.04,.3,V))*(1-Yt(0,.3,K))*(1-Yt(.1,.45,Z));let re=0;if(K>.12&&(re=K<.42?(p+.4)*Yt(.12,.42,K):K<.58?p+.4-.8*(K-.42)/.16:p-.4+(M-p+.4)*Yt(.58,.85,K),!A(w,N,B))){let ge=_(f,N,B);ge>.04&&(re*=1-Yt(.04,.3,ge))}return ee+re},F=new Float32Array((m+1)*(x+1));for(let N=0;N<=x;N++)for(let B=0;B<=m;B++)F[N*(m+1)+B]=D(B*b,N*S);let O=(N,B)=>{let V=Math.max(0,Math.min(m-1e-6,N/b)),K=Math.max(0,Math.min(x-1e-6,B/S)),Z=Math.floor(V),G=Math.floor(K),ee=V-Z,re=K-G,ge=G*(m+1)+Z;return(F[ge]*(1-ee)+F[ge+1]*ee)*(1-re)+(F[ge+m+1]*(1-ee)+F[ge+m+2]*ee)*re},z=(N,B)=>A(w,N,B)&&!A(f,N,B);return{z:O,wet:z,stand:(N,B)=>A(f,N,B)?0:z(N,B)?p:O(N,B),water:p,H:F,nx:m,ny:x,sx:b,sy:S,lo:L,hi:C}}function _4(n,e,t,i){let{MW:s,MH:r,T:a}=n,{H:o,nx:c,ny:h,sx:l,sy:d}=e,m=new Float32Array((c+1)*(h+1)*3),x=new Float32Array(m.length),b=new Float32Array((c+1)*(h+1)*2),S=[];for(let M=0;M<=h;M++)for(let g=0;g<=c;g++){let w=M*(c+1)+g,f=o[w],u=(o[M*(c+1)+Math.min(c,g+1)]-o[M*(c+1)+Math.max(0,g-1)])/(2*l),_=(o[Math.min(h,M+1)*(c+1)+g]-o[Math.max(0,M-1)*(c+1)+g])/(2*d),A=3.2,E=Math.hypot(u*A,_*A,1);m.set([g*l,M*d,f],w*3),x.set([-u*A/E,-_*A/E,1/E],w*3),b.set([g/c,1-M/h],w*2)}let p=(M,g)=>t.mass(M*l,g*d)>.92;for(let M=0;M<h;M++)for(let g=0;g<c;g++){if(p(g,M)&&p(g+1,M)&&p(g,M+1)&&p(g+1,M+1))continue;let w=M*(c+1)+g,f=w+c+1,u=f+1,_=w+1;S.push(w,f,_,f,u,_)}let y=new Rt;y.setAttribute("position",new Je(m,3)),y.setAttribute("normal",new Je(x,3)),y.setAttribute("uv",new Je(b,2)),y.setIndex(new As(S,1)),y.computeBoundingSphere();let v=new ft(y,i);return v.receiveShadow=!0,v.renderOrder=6,v}function b4(n,e,t,i,s){let{MW:r,MH:a,T:o}=n,{mass:c,height:h,L:l}=i,d=t?o/3:o/5,m=Math.round(r*o/d),x=Math.round(a*o/d),b=new Float32Array((m+1)*(x+1)),S=new Float32Array((m+1)*(x+1)),p=new Qe,y=0;for(let u=0;u<=x;u++)for(let _=0;_<=m;_++){let A=_*d,E=u*d,T=c(A,E),R=u*(m+1)+_;S[R]=T,b[R]=h(A,E,T)}let v=l.side.map(Pn),M=e.canopy.map(Pn),g=(l.top||l.side).map(Pn),w=tn(Pn(e.grass[0]),Pn(e.shrub[0]),.5),f=x4/d|0;for(let u=0;u<x;u+=f)for(let _=0;_<m;_+=f){let A=[],E=[],T=[],R=[],L=new Map,C=(O,z)=>{let N=z*(m+1)+O,B=L.get(N);if(B!==void 0)return B;B=A.length/3,L.set(N,B);let V=O*d,K=z*d,Z=b[N],G=(b[Math.min(m,O+1)+z*(m+1)]-b[Math.max(0,O-1)+z*(m+1)])/(2*d),ee=(b[O+Math.min(x,z+1)*(m+1)]-b[O+Math.max(0,z-1)*(m+1)])/(2*d),re=Math.hypot(G,ee,1);A.push(V,K,Z),E.push(-G/re,-ee/re,1/re);let ge=Math.max(0,Math.min(1,Z/i.k3/(l.h+l.up*.5))),ie=1-1/re,pe=Wn(V*.05+9,K*.05),Se=Wn(V*.17,K*.17+60),I=u0(V,K,l.lump),W,$=.5+.5*Math.sin(Z/i.k3*.75+pe*5),j=tn(v[0],v[1],Math.min(1,ge*.75+$*.3));if(l.leaf){let _e=tn(M[an(Math.floor(V/l.lump),Math.floor(K/l.lump))*3|0],M[0],.45);W=tn(j,_e.map(be=>be*(.66+.42*I+.16*(Se-.5))),Yt(.34,.62,ge+(Se-.5)*.3))}else{let _e=tn(g[0],g[1],Yt(.3,.7,pe)).map(be=>be*(.76+.3*I+.2*(Se-.5)));W=tn(j,_e,Yt(.5,.85,ge-ie*.25+.12)),l.moss&&(W=tn(W,w,l.moss*Yt(.45,.8,Se*.5+pe*.5+.1-ie*.3)*(ge>.3?1:.4)))}let Q=(_e,be)=>b[Math.max(0,Math.min(x,z+be))*(m+1)+Math.max(0,Math.min(m,O+_e))],ce=(Q(-2,0)+Q(2,0)+Q(0,-2)+Q(0,2)+Q(-2,-2)+Q(2,2)+Q(-2,2)+Q(2,-2))/8,ye=Math.max(-1,Math.min(1,(ce-Z)/(5*i.k3))),se=(.7+.3*Yt(0,.35,ge))*(ye>0?1-.32*ye:1-.08*ye);return T.push(W[0]*se,W[1]*se,W[2]*se),B};for(let O=u;O<Math.min(x,u+f);O++)for(let z=_;z<Math.min(m,_+f);z++){let N=O*(m+1)+z;if(S[N]<.3&&S[N+1]<.3&&S[N+m+1]<.3&&S[N+m+2]<.3)continue;let B=C(z,O),V=C(z+1,O),K=C(z+1,O+1),Z=C(z,O+1);R.push(B,K,V,B,Z,K),y++}if(!R.length)continue;let D=new Rt;D.setAttribute("position",new Je(A,3)),D.setAttribute("normal",new Je(E,3)),D.setAttribute("color",new Je(T,3)),D.setIndex(new As(R,1)),D.computeBoundingSphere(),D.boundingSphere.radius+=60;let F=new ft(D,s);F.castShadow=!0,F.receiveShadow=!0,p.add(F)}return p.userData.quads=y,p.userData.dispose=()=>p.children.forEach(u=>u.geometry.dispose()),p}function v4(n){let{map:e,ground:t,isle:i,MW:s,MH:r,T:a}=n;if(!i)return null;let o=document.createElement("canvas");o.width=s,o.height=r;let c=o.getContext("2d"),h=c.createImageData(s,r);for(let b=0;b<s*r;b++){let S=!i[b]&&t[b]!==2&&t[b]!==4&&t[b]!==3;h.data[b*4]=78,h.data[b*4+1]=142,h.data[b*4+2]=172,h.data[b*4+3]=S||e[b]?255:0}c.putImageData(h,0,0);let l=new ai(o);l.magFilter=l.minFilter=rn,l.generateMipmaps=!1,l.colorSpace=_n;let d=new Ot({map:l,transparent:!0,opacity:0,depthWrite:!1}),m=new ci(s*a,r*a).scale(1,-1,1),x=new ft(m,d);return x.position.set(s*a/2,r*a/2,1.4),x.visible=!1,x.receiveShadow=!0,x.userData.set=b=>{x.visible=b>.02,d.opacity=.62*b,x.position.z=.8+1.2*b},x.userData.dispose=()=>{l.dispose(),d.dispose(),m.dispose()},x}function w4(n,e,t,i){let{map:s,MW:r,MH:a,T:o}=n,c=n.ground||[],h=[],l=(f,u)=>f>=0&&u>=0&&f<r&&u<a&&!s[u*r+f],d=(f,u)=>l(f,u)?c[u*r+f]||0:-1,m=n.avoid||[],x=(f,u)=>m.every(_=>Math.hypot(_.x-f,_.y-u)>_.r*.8),b=i.field,S=b?b.water:0,p=b?b.z:()=>0,y=(f,u)=>{let _=i.height(f,u);return _>1?_-1.5:p(f,u)},v=(f,u,_,A,E)=>h.push(Object.assign({t:f,x:u,y:_,v:A,z:f==="lily"?S+.3:f==="reed"?Math.max(p(u,_),S-2.5):y(u,_)},E)),M=e.trees||[[e.tree,1]],g=M.reduce((f,u)=>f+u[1],0),w=(f,u)=>{let _=(Wn(f/260+31,u/260+7)*.7+an(f|0,u|0)*.3)*g*.999;for(let[A,E]of M)if((_-=E)<0)return A;return M[0][0]};for(let f of n.props)f.t!=="lamp"&&v(f.t,f.x,f.y,f.v,f.t==="tree"?{k:w(f.x,f.y)}:void 0);for(let f of pf(e,n,m))v(f.t,f.x,f.y,f.v);for(let f of h0(n))f.t==="shore"&&(f.z=Math.max(S-.4,p(f.x,f.y))),h.push(f);for(let f=0;f<a;f++)for(let u=0;u<r;u++){let _=an(u*7,f*13),A=an(f*5+3,u*11),E=u*o,T=f*o,R=A*3|0;if(s[f*r+u]){if(i.L.leaf&&_<(t?.12:.86)&&v("bush",E+o*(.3+.4*A),T+o*(.3+.4*an(u,f+9)),R,{sc:.8+.45*A}),!i.L.leaf&&_<(t?.1:.5)&&v("crag",E+o*(.3+.4*A),T+o*(.3+.4*an(u,f+9)),R,{sc:.7+.6*an(u+5,f)}),t&&_>.5||!(l(u+1,f)||l(u-1,f)||l(u,f+1)||l(u,f-1)))continue;let C=_;for(let[D,F]of i.L.dot){if(C<F){v(D,E+o*(.3+.4*A),T+o*(.3+.4*an(u,f)),R,{sc:.7+.4*A});break}C-=F}continue}let L=c[f*r+u]||0;if(L===0){if(t)continue;let C=1+(_*3|0);for(let D=0;D<C;D++){let F=an(u*31+D,f*17-D),O=an(f*29+D,u*19+D);Wn((E+F*o)*.011+5,(T+O*o)*.011)<.34&&D||v("grass",E+F*o,T+O*o,(F*97|0)%3,{sc:.5+.45*O})}A>.965&&v("flower",E+o*.5,T+o*.4,R,{sc:.8}),_<.008&&x(E,T)&&v("log",E+o/2,T+o/2,R)}else if(L===1){if(t)continue;_<.3&&v("rock",E+o*(.15+.7*A),T+o*(.15+.7*an(u+3,f)),R,{sc:.14+.16*A});for(let[C,D]of[[1,0],[-1,0],[0,1],[0,-1]])d(u+C,f+D)===0&&an(u*3+C,f*3+D)<.7&&v("grass",E+o*(.5+C*.47+(D?an(u,f+C)-.5:0)),T+o*(.5+D*.47+(C?an(f,u+D)-.5:0)),R,{sc:.55+.3*A})}else L===2&&v("cobble",E+o/2,T+o/2,R,{sc:o/40,rot:(_*4|0)*Math.PI/2})}return A4(h,e)}var f0={oak:22,pine:18,willow:24,dead:17,shroom:24,cypress:12,maple:22,root:22,thorn:16,spire:15,birch:14,bloom:20,poplar:11,sapling:10,fir:14,twist:20,mangrove:21,stalk:13,crystal:15,ashen:15},M4={shrub:11,bush:12,thicket:15,crag:12,rock:7,thornbush:10,stone:8,stump:8,mound:12,flowerbed:9,fernbed:12,leafpile:10,column:9,rubble:9,ivy:8,glowshroom:6,crystal:7,burrow:10,voidpool:13,lava:13,spike:7,bones:7,web:9,gear:7,mush:5,fern:6,flower:5,grass:4,ruin:12},d0=new Set(["deck","rail","shore","cobble","log","reed","lily"]),S4=new Set(["grass","fern","flower","mush"]),eo={tree:.8,bush:.85,small:.9,under:.6};function A4(n,e){let i=new Map,s=[],r=h=>h.t==="tree"?(f0[h.k]||f0[e.tree]||20)*(h.sc||1):(M4[h.t]||7)*(h.sc&&h.t!=="grass"?Math.max(.6,h.sc):1),a=h=>h.t==="tree"?0:S4.has(h.t)?2:1,o=n.filter(h=>!d0.has(h.t)).map(h=>({p:h,r:r(h),k:a(h)})).sort((h,l)=>h.k-l.k||l.r-h.r),c=(h,l,d)=>{let m=Math.floor((h-90)/48),x=Math.floor((h+90)/48),b=Math.floor((l-90)/48),S=Math.floor((l+90)/48);for(let p=m;p<=x;p++)for(let y=b;y<=S;y++){let v=i.get(p+","+y);if(v){for(let M of v)if(d(M))return!0}}return!1};for(let h of o){let{p:l,r:d,k:m}=h,x=l.x,b=l.y;if(c(x,b,v=>{let M=Math.hypot(v.p.x-x,v.p.y-b);return m===0?v.k===0&&M<(d+v.r)*eo.tree:m===1?M<(v.k===0?v.r*eo.under+d*.5:(d+v.r)*eo.bush):M<(v.k===0?v.r*eo.under:v.k===1?(d+v.r)*eo.small:(d+v.r)*.5)}))continue;h.x=x;let p=Math.floor(x/48)+","+Math.floor(b/48),y=i.get(p);y||i.set(p,y=[]),y.push(h),s.push(l)}for(let h of n)d0.has(h.t)&&s.push(h);return s}function p0(n,e,t=!1,i=!1){n.bld&&n.bld.some(f=>f)&&(n=Object.assign({},n,{map:n.map.map((f,u)=>f&&!n.bld[u]?1:0)}));let{MW:s,MH:r,T:a}=n,o=new Qe,c=p4(n,e,i?.66:1);uf(t),c.field=y4(n,e,c,t),Object.assign(dn,{z:c.field.z,stand:c.field.stand,water:c.field.water,wet:c.field.wet});let h=new ai(g4(n,e,t,c));h.magFilter=rn,h.minFilter=Mi,h.anisotropy=4,h.colorSpace=_n;let l=cr(new Ot({map:h}),{ground:!0}),d=_4(n,c.field,c,l),m=d.geometry;o.add(d);let x=new Jt({color:new ke((pl[e.tree]||pl.oak).side[0]).multiplyScalar(.34)}),b=new ci(s*a*3,r*a*3).scale(1,-1,1);new ft(b,x).position.set(s*a/2,r*a/2,c.field.water*2-8);let p=cr(new Ot({vertexColors:!0}),{fade:!0,grain:!0}),y=b4(n,e,t,c,p);o.add(y);let v=cr(new Ot({vertexColors:!0}),{sway:!0,fade:!0}),M=cr(new Jt({vertexColors:!0}),{sway:!0,fade:!0,lit:!1}),g=l0(Object.assign({},e,{crag:c.L.top||c.L.side}),w4(n,e,t,c),{solid:v,glow:M},{small:new Set(["grass","flower","lily","cobble","deck"])});o.add(g),uf(!1);let w=v4(n);return w&&o.add(w),o.userData.tide=f=>{w&&w.userData.set(f)},o.userData.pixel=!!i,o.userData.light=!!t,o.userData.blocks=g.userData.count+y.userData.quads,o.userData.glows=g.userData.glows,o.userData.info=g.userData.info,o.userData.update=g.userData.update,o.userData.ground=c.field,o.userData.dispose=()=>{dn.z===c.field.z&&Object.assign(dn,{z:()=>0,stand:()=>0,water:0,wet:()=>!1}),y.userData.dispose(),g.userData.dispose(),w&&w.userData.dispose();for(let f of[m,l,h,b,x,p,v,M])f.dispose()},o}var E4="varying vec2 vW;void main(){vW=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",T4=`uniform vec3 deep,shallow,foam,hi;uniform float t,light,glow,px,wind,rain,snow;uniform vec2 size;uniform sampler2D field;uniform vec4 wade[8];varying vec2 vW;
${cf}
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
}`;function R4(n){let{map:e,ground:t,MW:i,MH:s}=n,r=new Uint8Array(i*s);for(let a=0;a<r.length;a++)r[a]=!e[a]&&t&&(t[a]===3||t[a]===4)?255:0;return r}function m0(n,e,t){let{map:i,ground:s,MW:r,MH:a,T:o}=n;if(!s)return null;let c=R4(n),h=[],l=.8,d=(v,M)=>v>=0&&M>=0&&v<r&&M<a&&c[M*r+v]>0;for(let v=0;v<a;v++)for(let M=0;M<r;M++){let g=!1;for(let A=-1;A<=1&&!g;A++)for(let E=-1;E<=1;E++)if(d(M+E,v+A)){g=!0;break}if(!g)continue;let w=M*o,f=w+o,u=v*o,_=u+o;h.push(w,u,l,f,_,l,f,u,l,w,u,l,w,_,l,f,_,l)}if(!h.length)return null;let m=new Rt;m.setAttribute("position",new Je(h,3));let x=new Ni(c,r,a,rr,ln);x.minFilter=x.magFilter=rn,x.wrapS=x.wrapT=ii,x.unpackAlignment=1,x.needsUpdate=!0;let b=v=>new Y(...new ke(v).toArray()),S=e.tree==="spire",p=new en({vertexShader:E4,fragmentShader:T4,uniforms:{deep:new kt(b(e.water.deep)),shallow:new kt(b(e.water.shallow)),foam:new kt(b(e.water.foam)),hi:new kt(b(e.water.hi)),t:new kt(0),light:new kt(1),glow:new kt(S?1:0),wade:qt.wade,px:new kt(t||0),size:new kt(new rt(r*o,a*o)),field:new kt(x),wind:qt.wind,rain:qt.rain,snow:qt.snow}}),y=new ft(m,p);return y.frustumCulled=!1,y.receiveShadow=!1,y.renderOrder=6,y.userData.update=(v,M,g)=>{y.position.z=dn.water<0?dn.water-.8:0,p.uniforms.t.value=v,p.uniforms.light.value=M,p.uniforms.px.value=g?0:t||0},y.userData.dispose=()=>{m.dispose(),p.dispose(),x.dispose()},y}var C4=`attribute vec3 color;attribute float size,alpha;varying vec3 vC;varying float vA,vS;
void main(){vC=color;vA=alpha;vS=size;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=size;}`,I4=`varying vec3 vC;varying float vA,vS;
void main(){vec2 d=gl_PointCoord-.5;if(vA<.01||(vS>5.&&dot(d,d)>.25))discard;gl_FragColor=vec4(vC,vA);}`,x0={butterflies:{n:26,cols:["#f0e070","#f08ab0","#e8e4d0","#6aa8c8"],size:[2,3],glow:!1,z:[8,40],move:"flutter"},pollen:{n:120,cols:["#fff6c0","#f0e070"],size:[1,2],glow:!0,z:[4,70],move:"drift",alpha:.55},fireflies:{n:70,cols:["#f0e070","#a8d060"],size:[2,3],glow:!0,z:[4,32],move:"blink",night:!0},dust:{n:90,cols:["#a89a7c","#c8c4b0"],size:[1,2],glow:!1,z:[2,50],move:"drift",alpha:.5},spores:{n:130,cols:["#90e040","#a8d060","#c080ff"],size:[1,3],glow:!0,z:[0,80],move:"rise",alpha:.7},leaves:{n:46,cols:["#2f7a3f","#4f8a3f","#5a9a48"],size:[2,3],glow:!1,z:[0,90],move:"fall"},autumn:{n:80,cols:["#c88a30","#a8682a","#e8463f","#f0a040"],size:[2,3],glow:!1,z:[0,90],move:"fall"},mist:{n:34,cols:["#a8dce4","#e8e4d0"],size:[14,22],glow:!1,z:[0,10],move:"drift",alpha:.13},ash:{n:150,cols:["#6a6574","#8a8678","#c080ff"],size:[1,2],glow:!1,z:[0,90],move:"fall",alpha:.75},embers:{n:150,cols:["#e8463f","#ff6a5f","#f0a040"],size:[1,3],glow:!0,z:[0,90],move:"rise"}},mf=900,fs=(n,e)=>n+Math.random()*(e-n);function g0(n,e){let t=new Rt;t.setAttribute("position",new Je(new Float32Array(n*3),3)),t.setAttribute("color",new Je(new Float32Array(n*3),3)),t.setAttribute("size",new Je(new Float32Array(n),1)),t.setAttribute("alpha",new Je(new Float32Array(n),1));let i=new en({vertexShader:C4,fragmentShader:I4,transparent:!0,depthWrite:!1,blending:li,blendEquation:Sn,blendSrc:Kn,blendDst:e?Vn:wi,blendSrcAlpha:hi,blendDstAlpha:Vn}),s=new Zs(t,i);return s.frustumCulled=!1,s.renderOrder=3,s}function y0(n){let e=g0(mf+260,!1),t=g0(mf+260,!0);n.add(e,t);let i=new ke,s=null,r=[],a=[],o=(c,h,l,d,m,x,b,S)=>{let p=c.geometry.attributes;p.position.array.set([l,d,m],h*3),i.set(x),p.color.array.set([i.r,i.g,i.b],h*3),p.size.array[h]=b,p.alpha.array[h]=S};return{setWeather(c){s=x0[c]||null,r=[]},burst(c,h,l,d,{n:m=14,power:x=1,dir:b,up:S=60,life:p=.45,size:y=2,glow:v=!0,grav:M=220}={}){for(let g=0;g<m*x&&a.length<mf;g++){let w=b===void 0?fs(0,Math.PI*2):b+fs(-.9,.9),f=fs(40,150)*x;a.push({x:c,y:h,z:l,fl:Math.min(l,dn.wet(c,h)?dn.water:dn.stand(c,h)),vx:Math.cos(w)*f,vy:Math.sin(w)*f*.7,vz:fs(S*.4,S)*x,t:p*fs(.6,1.2),m:p,c:Array.isArray(d)?d[g%d.length]:d,s:Math.round(fs(y*.6,y+.5)),g:v,grav:M})}},update(c,h){let l=h.vw,d=h.vh,m=h.cx,x=h.cy,b=h.time,S=h.night||0,p=h.reduced,y=0,v=0;if(s){let M=s,g=Math.min(260,Math.round(M.n*(p?.35:1)*Math.min(1.6,l*d/(820*470))));for(;r.length<g;)r.push({ox:Math.random(),oy:Math.random(),z:fs(M.z[0],M.z[1]),ph:Math.random()*6.28,s:Math.round(fs(M.size[0],M.size[1])),c:M.cols[Math.random()*M.cols.length|0],sp:fs(.6,1.4)});for(let w=0;w<g;w++){let f=r[w],u=p?.25:1,_=0,A=0,E=0,T=M.alpha||1;M.move==="flutter"?(_=Math.sin(b*.7*f.sp+f.ph)*60,A=Math.cos(b*.5*f.sp+f.ph)*40,E=Math.sin(b*6+f.ph)*4):M.move==="drift"?(f.ox+=c*.006*f.sp*u,A=Math.sin(b*.3+f.ph)*12,E=Math.sin(b*.8+f.ph)*3):M.move==="blink"?(_=Math.sin(b*.4+f.ph)*30,A=Math.cos(b*.33+f.ph)*24,T=Math.max(0,Math.sin(b*2*f.sp+f.ph))*(M.night?.25+S:1)):M.move==="rise"?(f.z+=c*14*f.sp*u,f.z>M.z[1]&&(f.z=M.z[0],f.ox=Math.random(),f.oy=Math.random()),_=Math.sin(b+f.ph)*6,T*=Math.min(1,(M.z[1]-f.z)/20)):M.move==="fall"&&(f.z-=c*22*f.sp*u,f.ox+=c*.01*u,f.z<M.z[0]&&(f.z=M.z[1],f.ox=Math.random(),f.oy=Math.random()),_=Math.sin(b*1.5+f.ph)*10);let R=m-l/2+((f.ox*l+_)%l+l)%l,L=x-d/2+((f.oy*(d+120)+A)%(d+120)+d+120)%(d+120);M.glow?o(t,v++,R,L,f.z+E,f.c,f.s,T):o(e,y++,R,L,f.z+E,f.c,f.s,T)}}a=a.filter(M=>(M.t-=c)>0);for(let M of a){M.x+=M.vx*c,M.y+=M.vy*c,M.z+=M.vz*c,M.vz-=M.grav*c,M.z<(M.fl||0)&&(M.z=M.fl||0,M.vz*=-.3,M.vx*=.6,M.vy*=.6);let g=Math.min(1,M.t/M.m*1.5);M.g?o(t,v++,M.x,M.y,M.z,M.c,M.s,g):o(e,y++,M.x,M.y,M.z,M.c,M.s,g)}for(let[M,g]of[[e,y],[t,v]]){let w=M.geometry;w.setDrawRange(0,g);for(let f of["position","color","size","alpha"])w.attributes[f].needsUpdate=!0}},counts:()=>({weather:r.length,bursts:a.length}),dispose(){for(let c of[e,t])c.geometry.dispose(),c.material.dispose()}}}var _0={transparent:!0,depthWrite:!1,blending:li,blendEquation:Sn,blendSrc:Kn,blendDst:Vn,blendSrcAlpha:hi,blendDstAlpha:Vn},L4="attribute vec3 color;attribute float size;varying vec3 vC;void main(){vC=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=size;}",P4="varying vec3 vC;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float a=r<.3?.9:r<.6?.45:.18;gl_FragColor=vec4(mix(vec3(1.),vC,smoothstep(.0,.35,r)),a);}",D4="attribute vec2 st;varying vec2 vSt;void main(){vSt=st;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",N4=`uniform vec3 col;uniform float t,power;varying vec2 vSt;
void main(){float w=abs(vSt.y),flick=.85+.15*sin(vSt.x*40.-t*50.);
  float core=step(w,.18),mid=step(w,.5),edge=step(w,1.);
  vec3 c=mix(col,vec3(1.),core);float a=(core*.9+mid*.35+edge*.15)*flick*power*smoothstep(0.,.04,vSt.x)*(1.-smoothstep(.92,1.,vSt.x));
  if(a<.02)discard;gl_FragColor=vec4(c,a);}`,ml=160,U4=6;function b0(n,e){let t=new Rt;t.setAttribute("position",new Je(new Float32Array(ml*3),3)),t.setAttribute("color",new Je(new Float32Array(ml*3),3)),t.setAttribute("size",new Je(new Float32Array(ml),1));let i=new Zs(t,new en(Object.assign({vertexShader:L4,fragmentShader:P4},_0)));i.frustumCulled=!1,i.renderOrder=4,n.add(i);let s=[];for(let c=0;c<U4;c++){let h=new Rt;h.setAttribute("position",new Je(new Float32Array(18),3)),h.setAttribute("st",new Je([0,-1,1,1,1,-1,0,-1,0,1,1,1],2));let l=new ft(h,new en(Object.assign({vertexShader:D4,fragmentShader:N4,side:2,uniforms:{col:new kt(new Y(1,1,1)),t:new kt(0),power:new kt(1)}},_0)));l.frustumCulled=!1,l.renderOrder=5,l.visible=!1,n.add(l),s.push(l)}let r=new ke,a=[],o=c=>typeof c=="string"&&c[0]!=="#"&&c.indexOf(",")>0&&!c.startsWith("rgb")?"rgb("+c+")":c;return{update(c,h){let l=h.time||0,d=t.attributes,m=0;for(let S of h.shots||[]){if(m>=ml)break;r.set(o(S.col||"255,200,120")),d.position.array.set([S.x,S.y,S.z||18],m*3),d.color.array.set([r.r,r.g,r.b],m*3),d.size.array[m]=S.big?26:13,m++}t.setDrawRange(0,m),d.position.needsUpdate=d.color.needsUpdate=d.size.needsUpdate=!0;let x=h.beams||[];s.forEach((S,p)=>{let y=x[p];if(S.visible=!!y,!y)return;let v=y.z||24,M=Math.cos(y.a),g=Math.sin(y.a),w=y.full?16:11,f=-g*w,u=M*w,_=y.x+M*y.len,A=y.y+g*y.len;S.geometry.attributes.position.array.set([y.x+f,y.y+u,v,_-f,A-u,v,_+f,A+u,v,y.x+f,y.y+u,v,y.x-f,y.y-u,v,_-f,A-u,v]),S.geometry.attributes.st.array.set([0,1,1,-1,1,1,0,1,0,-1,1,-1]),S.geometry.attributes.st.needsUpdate=!0,S.geometry.attributes.position.needsUpdate=!0;let T=S.material.uniforms;r.set(o(y.col||"170,255,210")),T.col.value.set(r.r,r.g,r.b),T.t.value=l,T.power.value=y.full?1:.8,Math.random()<.5&&e&&e.burst(_,A,v,[o(y.col||"170,255,210"),"#fff6c0"],{n:2,power:.6,up:40,life:.3,size:2})});for(let S of h.hits||[]){let p=o(S.col||"255,220,150"),y=S.power||1;e&&e.burst(S.x,S.y,S.z||22,[p,"#fff6c0"],{n:S.k==="bossdie"?60:S.k==="gib"?20:10,power:Math.min(2,y),up:S.k==="bossdie"?160:70,life:S.k==="bossdie"?1:.4,size:S.k==="bossdie"?3:2}),a.push({x:S.x,y:S.y,z:30,col:p,r:S.k==="bossdie"?320:120,i:S.k==="bossdie"?2:.7,t:S.k==="bossdie"?.6:.14,m:S.k==="bossdie"?.6:.14})}a=a.filter(S=>(S.t-=c)>0);let b=a.map(S=>({x:S.x,y:S.y,z:S.z,col:S.col,r:S.r,i:S.i*S.t/S.m}));for(let S of x)b.push({x:S.x+Math.cos(S.a)*S.len*.5,y:S.y+Math.sin(S.a)*S.len*.5,z:30,col:o(S.col||"170,255,210"),r:Math.max(140,S.len*.6),i:S.full?1.4:.9});return b},dispose(){t.dispose(),i.material.dispose(),s.forEach(c=>{c.geometry.dispose(),c.material.dispose()})}}}var F4=["n","grade","sat","lift","ink","sun","sky","gnd","tree","trees","canopy","trunk","shrub","grass","flower","extras","water","weather","glow"],Kr=[{n:"Sunrise Hollow",grade:[1.025,1,.96],sat:1.05,lift:[0,0,0],ink:"#1a1626",sun:"#fff6c0",sky:"#f8f4e4",gnd:"#c8c4b0",tree:"oak",trees:[["oak",4],["birch",2],["bloom",2],["poplar",2],["maple",2],["sapling",1]],canopy:["#1f3e2a","#2a5f38","#2f7a3f"],trunk:"#4a3524",shrub:["#3e6a48","#2f6a60","#20504c"],grass:["#a8d060","#90e040","#e8c95c"],flower:["#f0e070","#f08ab0","#e8e4d0"],extras:[["stone",14],["flowerbed",30]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#e8e4d0",hi:"#a8dce4"},weather:"butterflies",glow:"#fff6c0"},{n:"Noonshade Thicket",grade:[1,1.015,.97],sat:1.03,lift:[0,0,0],ink:"#1a1626",sun:"#f8f4e4",sky:"#f8f4e4",gnd:"#9c8e70",tree:"pine",trees:[["pine",4],["fir",3],["oak",2],["birch",2],["twist",1],["sapling",1]],canopy:["#1f3e2a","#20504c","#2a5f38"],trunk:"#5c4c3c",shrub:["#3e6a48","#2f6a60","#7a7038"],grass:["#a8d060","#e8c95c","#90e040"],flower:["#f0e070","#f0a040","#f8f4e4"],extras:[["stump",20],["fernbed",30]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#f8f4e4",hi:"#a8dce4"},weather:"pollen",glow:"#fff6c0"},{n:"Duskwater Fen",grade:[1.04,.965,.93],sat:.95,lift:[.02,0,0],ink:"#2a2438",sun:"#e8c95c",sky:"#70c0a8",gnd:"#3e6a48",tree:"willow",trees:[["willow",4],["mangrove",3],["cypress",2],["dead",1],["poplar",2]],canopy:["#5a9a48","#4f8a3f","#7a7038"],trunk:"#4a3524",shrub:["#20504c","#1f3e2a","#2c4470"],grass:["#a8d060","#70c0a8","#e8c95c"],flower:["#9a7ad8","#70c0a8","#f0e070"],extras:[["reed",90],["lily",60],["stump",10]],water:{deep:"#20504c",shallow:"#2f6a60",foam:"#70c0a8",hi:"#a8dce4"},weather:"fireflies",glow:"#f0e070"},{n:"Webbed Barrow",grade:[.95,.975,1.04],sat:.72,lift:[0,0,.02],ink:"#0d0b14",sun:"#a8dce4",sky:"#8a8678",gnd:"#4e4a5a",tree:"dead",trees:[["dead",4],["twist",3],["thorn",2],["root",1],["birch",1]],canopy:["#5c4c3c","#4a3524","#6a6574"],trunk:"#4a3524",shrub:["#6a6574","#5c4c3c","#4e4a5a"],grass:["#9c8e70","#a89a7c","#8a8678"],flower:["#9a7ad8","#e8e4d0","#a8dce4"],extras:[["stone",40],["mound",18],["web",22],["bones",16]],water:{deep:"#1c2a4a",shallow:"#2c4470",foam:"#c8c4b0",hi:"#6aa8c8"},weather:"dust",glow:"#a8dce4"},{n:"Sporefall Marsh",grade:[1,1.03,.93],sat:1,lift:[0,.01,0],ink:"#1a1626",sun:"#a8d060",sky:"#c8c4b0",gnd:"#7a7038",tree:"shroom",trees:[["shroom",4],["stalk",3],["willow",2],["mangrove",2],["dead",1]],canopy:["#9a7ad8","#c25a66","#f0a040"],trunk:"#e8e4d0",shrub:["#7a7038","#6a4c9a","#8a7650"],grass:["#90e040","#a8d060","#70e0c0"],flower:["#90e040","#c080ff","#f0a040"],extras:[["glowshroom",70],["reed",40]],water:{deep:"#5c4c3c",shallow:"#7a7038",foam:"#90e040",hi:"#a8d060"},weather:"spores",glow:"#90e040"},{n:"Ruined Vale",grade:[1.01,.995,.97],sat:.88,lift:[0,0,0],ink:"#1a1626",sun:"#fff6c0",sky:"#e8e4d0",gnd:"#8a8678",tree:"cypress",trees:[["cypress",4],["poplar",2],["oak",2],["pine",2],["twist",2],["bloom",1]],canopy:["#1f3e2a","#2a5f38","#20504c"],trunk:"#4a3524",shrub:["#3e6a48","#2f6a60","#7a7038"],grass:["#a8d060","#e8c95c","#c8c4b0"],flower:["#e8e4d0","#f08ab0","#f0e070"],extras:[["column",34],["rubble",40],["ivy",20]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#e8e4d0",hi:"#a8dce4"},weather:"leaves",glow:"#fff6c0"},{n:"Rustleaf Woods",grade:[1.05,.99,.92],sat:1.02,lift:[.01,0,0],ink:"#2a211a",sun:"#f2c9a0",sky:"#f0e070",gnd:"#a8682a",tree:"maple",trees:[["maple",4],["oak",2],["birch",2],["poplar",2],["bloom",1],["sapling",1]],canopy:["#a8302a","#c88a30","#f0a040"],trunk:"#e8e4d0",shrub:["#7a4a34","#a8682a","#5c4c3c"],grass:["#e8c95c","#a8d060","#9c8e70"],flower:["#e8463f","#f0a040","#f0e070"],extras:[["leafpile",50],["gear",16],["stump",14]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#f0e070",hi:"#a8dce4"},weather:"autumn",glow:"#f0a040"},{n:"Midnight Warrens",grade:[.92,.96,1.08],sat:.85,lift:[0,0,.03],ink:"#0d0b14",sun:"#6aa8c8",sky:"#2c4470",gnd:"#2a2438",tree:"root",trees:[["root",4],["crystal",3],["stalk",2],["dead",1],["twist",1]],canopy:["#2c4470","#3d7486","#20504c"],trunk:"#2a211a",shrub:["#1c2a4a","#20504c","#2c2448"],grass:["#3a8a7a","#70c0a8","#4a879a"],flower:["#70c0a8","#6aa8c8","#9a7ad8"],extras:[["crystal",46],["burrow",16],["stone",18]],water:{deep:"#1c2a4a",shallow:"#2c4470",foam:"#a8dce4",hi:"#6aa8c8"},weather:"mist",glow:"#70c0a8"},{n:"Blightmoor",grade:[1,.94,1.05],sat:.9,lift:[.01,0,.02],ink:"#0d0b14",sun:"#9a7ad8",sky:"#6a4c9a",gnd:"#3a2f5a",tree:"thorn",trees:[["thorn",4],["dead",2],["twist",2],["ashen",2],["root",1]],canopy:["#6a4c9a","#9a7ad8","#4c3a70"],trunk:"#2a2438",shrub:["#2c2448","#3a1418","#2a2438"],grass:["#8a8678","#9a7ad8","#6a6574"],flower:["#c080ff","#ff70a0","#70e0c0"],extras:[["voidpool",22],["thornbush",40],["bones",14]],water:{deep:"#2c2448",shallow:"#3a2f5a",foam:"#c080ff",hi:"#9a7ad8"},weather:"ash",glow:"#c080ff"},{n:"The Last Night",grade:[1.03,.92,.92],sat:.78,lift:[.03,0,0],ink:"#0d0b14",sun:"#ff6a5f",sky:"#3a1418",gnd:"#1a1626",tree:"spire",trees:[["spire",4],["ashen",3],["thorn",2],["dead",1],["crystal",1]],canopy:["#1a1626","#2a2438","#3b3350"],trunk:"#0d0b14",shrub:["#3a1418","#6e1219","#2a2438"],grass:["#6a6574","#8a8678","#a8302a"],flower:["#e8463f","#ff6a5f","#f0a040"],extras:[["lava",34],["spike",30],["bones",16]],water:{deep:"#3a1418",shallow:"#a8302a",foam:"#f0a040",hi:"#ff6a5f"},weather:"embers",glow:"#e8463f"}];function gf(n,e,t){return e?Kr[[0,1,2,3,6,8][t]??0]:Kr[Math.max(0,Math.min(9,(n||1)-1))]}var It=Math.PI/2,O4=new Y(0,1,0),v0=new Y(0,0,1),w0=new Dt,$r=(n,e,t,i)=>n.setFromAxisAngle(v0,e).multiply(w0.setFromAxisAngle(O4,-(It+t))).multiply(w0.setFromAxisAngle(v0,i)),k4=["tw","ln","dz","fx","rx","lx","hy","sp"],ur=n=>[...n.R||[-.2,-1.2,0],...n.L||[.2,-1.2,0],...n.W||n.R||[0,0,0],...k4.map(e=>n[e]||0)].map(e=>e||0),pt=(n,e,t,i,s={})=>({gait:n,wind:ur(e),hit:ur(t),end:ur(i),cast:ur(s.cast||{R:[-.45,1.05,0],L:[.45,1.05,0],ln:-.1,dz:1}),hold:s.hold?ur(s.hold):null,two:[e.two,t.two,i.two],twoCast:(s.cast||{}).two,twoHold:s.hold?s.hold.two:e.two,aim:!!(e.W||t.W),spin:s.spin||0,swap:!!s.swap,throws:!!s.throws}),xf={R:[-.2,1.15,0],W:[0,It,0],L:[.55,1.05,0],ln:-.1,dz:1},E0={Necromancer:pt("glide",{R:[-.55,.6,0],W:[-.1,1.95,0],L:[.75,.2,0],ln:-.1},{R:[.1,.15,0],W:[.05,.6,0],L:[.15,.3,0],lx:3,ln:.18,fx:2},{R:[.05,-.05,0],W:[0,.95,0],L:[.35,.1,0],ln:.08},{cast:xf}),"Blood Reaper":pt("prowl",{R:[-1.05,-.1,0],W:[-1.3,.1,-It],two:-9,tw:-.4,ln:.04,dz:-1.4,sp:.3},{R:[-.05,-.2,0],W:[.25,-.04,-It],two:-9,tw:.35,ln:.14,fx:4,dz:-1.4,sp:.35},{R:[.75,-.2,0],W:[1.6,.04,-It],two:-9,tw:.75,ln:.1,fx:3,dz:-1,sp:.3}),"Toxin Alchemist":pt("walk",{R:[-1.15,1.05,0],L:[.35,.25,0],tw:-.25,ln:-.12},{R:[.1,.35,0],L:[.8,-.7,0],tw:.3,ln:.2,fx:2},{R:[.35,-.75,0],L:[.9,-.9,0],tw:.35,ln:.2},{throws:1}),"Soul Stealer":pt("prowl",{R:[-.5,-.75,0],L:[.5,.15,0],tw:-.3,ln:-.08},{R:[0,.5,0],L:[.4,.35,0],rx:3,tw:.2,ln:.14,fx:2},{R:[0,.3,0],L:[.55,.1,0],rx:1,ln:.06}),"Shadow Monarch":pt("stride",{R:[-1.1,.75,0],W:[-1.35,1.1,.8],L:[.7,-.35,0],tw:-.3,ln:-.1,sp:.2},{R:[.1,.05,0],W:[.45,-.12,.8],L:[1,-.6,0],tw:.4,ln:.18,fx:5,sp:.35},{R:[.85,-.55,0],W:[1.45,-.35,.8],L:[1.1,-.8,0],tw:.6,ln:.14,fx:4,sp:.3}),Puppeteer:pt("walk",{R:[-.55,.95,0],L:[.55,.95,0],ln:-.14},{R:[-.1,-.15,0],L:[.1,-.15,0],rx:2,lx:2,ln:.22,fx:2},{R:[-.45,-.1,0],L:[.45,-.1,0],ln:.1}),"Void Empress":pt("glide",{R:[-1.25,.5,0],L:[1.25,.5,0],ln:-.14,dz:1},{R:[-.06,.2,0],L:[.06,.2,0],ln:.14,fx:1},{R:[-.45,.1,0],L:[.45,.1,0],ln:.04}),"Plague Doctor":pt("walk",{R:[-.35,-.5,0],L:[1.1,-.05,0],lx:-3,tw:.55,ln:-.04,sp:-.2},{R:[-.6,-.6,0],L:[-.12,-.02,0],lx:6,tw:-.35,ln:.22,fx:5,sp:-.35},{R:[-.5,-.7,0],L:[-.05,-.25,0],lx:3,tw:-.2,ln:.12,fx:3,sp:-.2},{cast:{R:[-.1,1.15,0],L:[.6,.5,0],ln:-.1}}),"Mad Scientist":pt("walk",{R:[-.3,-.3,0],W:[.14,.02,0],two:11,rx:3,tw:-.14,ln:.2,dz:-2,sp:.4},{R:[-.35,.12,0],W:[.1,.62,0],two:11,rx:-4,ln:-.28,fx:-4,sp:.5},{R:[-.2,-.35,0],W:[.06,.2,0],two:11,rx:-1,ln:-.06,fx:-2,sp:.35}),"Demon Knight":pt("stomp",{R:[-.75,.95,It],W:[-1.1,1.3,It],two:-4,tw:-.15,ln:-.14,dz:1,sp:.2},{R:[0,-.05,It],W:[0,-.18,It],two:-4,ln:.32,fx:5,dz:-2,sp:.4},{R:[0,-.4,It],W:[.05,-.36,It],two:-4,ln:.3,fx:5,dz:-2,sp:.4}),"Gravity Weaver":pt("hover",{R:[-.6,1.1,0],L:[.6,1.1,0],ln:-.12,dz:3},{R:[-.08,.1,0],L:[.08,.1,0],rx:2,lx:2,ln:.2,fx:2},{R:[-.4,-.05,0],L:[.4,-.05,0],ln:.08}),"Mecha Tyrant":pt("stomp",{R:[-.6,-.1,0],L:[.35,.1,0],rx:-7,tw:-.5,ln:-.02,sp:.25},{R:[.2,.02,0],L:[1,-.5,0],rx:9,tw:.45,ln:.22,fx:7,sp:.45},{R:[.15,-.15,0],L:[.8,-.5,0],rx:5,tw:.3,ln:.16,fx:5,sp:.35},{swap:1}),"Chrono Thief":pt("prowl",{R:[-.1,.35,0],L:[.9,-.5,0],ln:-.06,tw:-.15},{R:[.02,.15,0],L:[.1,.3,0],rx:3,lx:2,ln:.14,fx:3,tw:.1},{R:[0,0,0],L:[.5,-.1,0],rx:1,ln:.06}),"Swarm Queen":pt("fly",{R:[-.9,1,0],L:[.9,1,0],ln:-.16,dz:2},{R:[-.1,.02,0],L:[.1,.02,0],ln:.28,fx:3},{R:[-.5,-.2,0],L:[.5,-.2,0],ln:.12}),"Ice Archmage":pt("glide",{R:[-.6,.65,0],W:[-.15,1.95,0],L:[.7,.35,0],ln:-.12},{R:[.08,.2,0],W:[.05,.45,0],L:[.2,.3,0],lx:2,ln:.18,fx:2},{R:[.05,0,0],W:[0,.85,0],L:[.4,.1,0],ln:.08},{cast:xf}),"Deep Siren":pt("swim",{R:[-1.1,-.85,0],W:[.45,.03,0],two:15,rx:-6,tw:-.45,ln:-.06},{R:[-.12,-.35,0],W:[-.25,-.02,0],two:9,rx:8,tw:.25,ln:.18,fx:7},{R:[-.2,-.5,0],W:[-.1,-.04,0],two:10,rx:4,tw:.1,ln:.12,fx:5}),"Ash Shaman":pt("walk",{R:[-.35,1.2,0],W:[-.15,2,0],two:-9,ln:-.14},{R:[0,.02,0],W:[0,.04,0],two:-9,ln:.26,fx:4,sp:.3},{R:[0,-.25,0],W:[0,-.12,0],two:-9,ln:.22,fx:4,sp:.3},{cast:xf}),"Soul Forger":pt("stomp",{R:[-.8,.75,It],W:[-1.25,1.2,It],two:-11,tw:-.25,ln:-.1,dz:1,sp:.25},{R:[0,-.3,It],W:[0,-.48,It],two:-11,ln:.36,fx:5,dz:-3,sp:.45},{R:[0,-.3,It],W:[0,-.4,It],two:-11,ln:.32,fx:5,dz:-3,sp:.45}),"Mirror Jester":pt("skip",{R:[-1.5,.05,0],L:[1.1,.5,0],tw:-.6,ln:.1,dz:-3,sp:.35},{R:[-.35,.02,0],L:[1.3,.3,0],rx:3,ln:.12,fx:5},{R:[.5,-.1,0],L:[1.3,.4,0],tw:.3,ln:.06,fx:4},{spin:1}),"Cyber Priest":pt("glide",{R:[-.35,.75,0],L:[.6,.3,0],ln:-.1},{R:[.02,.1,0],L:[.35,.25,0],rx:4,ln:.18,fx:3},{R:[-.05,-.05,0],L:[.5,0,0],rx:1,ln:.08},{cast:{R:[-.95,.5,0],L:[.95,.5,0],ln:-.12,dz:1}})},T0={"Wolf Form":pt("prowl",{R:[-.9,1.1,0],L:[.5,-.2,0],tw:-.45,ln:-.08,sp:.3},{R:[.35,-.5,0],L:[.6,-.6,0],tw:.5,ln:.28,fx:7,sp:.4},{R:[.5,-.8,0],L:[.7,-.8,0],tw:.35,ln:.2,fx:5,sp:.35},{hold:{R:[-.35,-.2,0],L:[.35,-.2,0],ln:.38,dz:-4,sp:.5},cast:{R:[-.7,.9,0],L:[.7,.9,0],ln:-.32,hy:-.6,dz:1}})},R0={Detective:pt("stride",{R:[0,.06,0],L:[.55,-.5,0],tw:-.22,ln:-.02},{R:[0,.62,0],L:[.55,-.62,0],tw:-.3,ln:-.14,fx:-2},{R:[0,.14,0],L:[.5,-.6,0],tw:-.16},{hold:{R:[-.02,.05,0],L:[-.3,.02,0],lx:4,tw:-.1,ln:.08,sp:.25},cast:{R:[-.3,-.6,0],L:[.25,.85,0],ln:-.1,hy:-.1}}),Vigilante:pt("prowl",{R:[-1.2,.45,0],L:[.6,-.2,0],tw:-.45,ln:.06,dz:-1.4,sp:.3},{R:[.55,-.02,0],L:[.9,-.4,0],tw:.45,ln:.18,fx:4,dz:-1.4,sp:.35},{R:[1,-.3,0],L:[.9,-.6,0],tw:.5,ln:.12,fx:3,dz:-1},{hold:{R:[-.4,1.25,0],L:[.5,.1,0],tw:-.2,ln:-.04,dz:-1},cast:{R:[-.2,1.35,0],L:[.6,.2,0],ln:-.08}}),Guardian:pt("stomp",{R:[-.75,1.15,0],W:[-1,1.75,0],L:[.3,.12,0],tw:-.3,ln:-.1,dz:1,sp:.2},{R:[.12,-.05,0],W:[.4,-.2,0],L:[.3,.1,0],tw:.3,ln:.22,fx:5,dz:-1,sp:.4},{R:[.6,-.4,0],W:[.95,-.45,0],L:[.3,.08,0],tw:.35,ln:.16,fx:4,sp:.35},{hold:{R:[-1.25,.25,0],W:[-1.6,.35,0],L:[.15,.2,0],tw:-.35,ln:.06,dz:-1.5,sp:.4},cast:{R:[-.35,1.25,0],W:[-.2,1.9,0],L:[.15,.95,0],ln:-.12,dz:1}}),Ranger:pt("prowl",{R:[.05,.08,0],L:[-.25,.1,0],lx:-2,tw:.55,ln:-.02,sp:.25},{R:[.05,.32,0],L:[-.8,-.12,0],lx:-6,tw:.62,ln:-.08,sp:.25},{R:[.1,0,0],L:[-.3,-.35,0],tw:.35,sp:.2},{hold:{R:[.04,.1,0],L:[-.35,.12,0],lx:-7,tw:.6,ln:-.04,dz:-1,sp:.3},cast:{R:[-.45,-.75,0],L:[.45,-.75,0],ln:.2,dz:-3,hy:.3,sp:.3}}),Inventor:pt("walk",{R:[0,.1,0],L:[.45,-.25,0],tw:-.25,ln:-.02},{R:[0,.66,0],L:[.5,-.4,0],tw:-.3,ln:-.14,fx:-2},{R:[0,.18,0],L:[.45,-.45,0],tw:-.18},{hold:{R:[-.02,.08,0],L:[-.25,.05,0],lx:4,tw:-.12,ln:.06,sp:.25},cast:{R:[-.25,.3,0],L:[.4,.55,0],ln:.08,fx:2}}),Firefighter:pt("stomp",{R:[-.6,1.15,It],W:[-.95,1.6,It],two:-6,tw:-.2,ln:-.12,dz:1,sp:.2},{R:[0,-.08,It],W:[0,-.25,It],two:-6,ln:.3,fx:5,dz:-2,sp:.4},{R:[0,-.4,It],W:[.05,-.4,It],two:-6,ln:.28,fx:5,dz:-2,sp:.4},{hold:{R:[-1,.9,It],W:[-1.5,1.05,It],two:-6,tw:-.4,ln:-.05,sp:.35},cast:{R:[-.3,.4,It],W:[-.1,1.4,It],two:-6,ln:-.08}}),Gunslinger:pt("stride",{R:[-.3,-.12,0],W:[.02,.02,0],two:9,rx:2,tw:-.3,ln:.06,sp:.3},{R:[-.32,.12,0],W:[.02,.5,0],two:9,rx:-3,tw:-.3,ln:-.16,fx:-3,sp:.35},{R:[-.3,-.08,0],W:[.02,.15,0],two:9,tw:-.25,sp:.3},{hold:{R:[-.2,.02,0],W:[0,.06,0],two:9,rx:4,tw:-.2,ln:.1,dz:-1,sp:.35},cast:{R:[-.35,.2,0],L:[.35,.2,0],ln:.06}}),Prodigy:pt("stride",{R:[-1.3,.55,0],W:[-1.75,.95,-It],two:-4,tw:-.6,dz:-1,sp:.35},{R:[-.1,.05,0],W:[.4,0,-It],two:-4,tw:.5,ln:.12,fx:3,sp:.4},{R:[.95,.3,0],W:[1.45,.55,-It],two:-4,tw:.85,ln:.06,sp:.35},{hold:{R:[-1.4,.7,0],W:[-1.9,1.1,-It],two:-4,tw:-.75,dz:-2,sp:.45},cast:{R:[-.4,1.3,0],W:[-.2,1.95,0],two:-4,ln:-.12}}),Sage:pt("walk",{R:[-.15,.25,0],L:[.5,.3,0],ln:-.06},{R:[-.02,.12,0],L:[.2,.2,0],rx:4,lx:2,ln:.14,fx:2},{R:[-.08,.05,0],L:[.4,-.1,0],rx:1,ln:.06},{hold:{R:[-.08,.3,0],L:[.2,.35,0],rx:2,lx:2,ln:-.04},cast:{R:[-.3,1.05,0],L:[.6,1.2,0],ln:-.14,dz:1}}),Patriot:pt("stride",{R:[-.5,-.05,0],L:[.35,.15,0],rx:-6,tw:-.5,sp:.3},{R:[.15,.05,0],L:[.9,-.3,0],rx:9,tw:.45,ln:.22,fx:6,sp:.45},{R:[.1,-.1,0],L:[.8,-.4,0],rx:5,tw:.3,ln:.16,fx:4,sp:.35},{swap:1,hold:{R:[-.6,-.1,0],L:[.3,.2,0],rx:-7,tw:-.6,dz:-1.5,sp:.4},cast:{R:[-.2,1.4,0],L:[.2,1.4,0],ln:-.18,dz:3}}),Phantom:pt("drift",{R:[-.45,.8,0],L:[.45,.6,0],ln:-.1,dz:1},{R:[-.05,.2,0],L:[.1,.15,0],rx:3,lx:3,ln:.22,fx:4},{R:[-.3,0,0],L:[.35,0,0],ln:.08},{hold:{R:[-.1,.3,0],L:[.1,.3,0],rx:2,lx:2,ln:.06},cast:{R:[-.6,-.6,0],L:[.6,-.6,0],ln:.35,fx:3}}),Pyromancer:pt("walk",{R:[-1.05,.95,0],L:[.6,.3,0],tw:-.3,ln:-.1},{R:[.1,.2,0],L:[.7,-.3,0],tw:.3,ln:.2,fx:3},{R:[.25,-.2,0],L:[.7,-.4,0],tw:.3,ln:.14},{hold:{R:[-.12,.25,0],L:[.12,.25,0],rx:2,lx:2,ln:.05},cast:{R:[-.5,1.35,0],L:[.5,1.35,0],ln:-.16,dz:1}}),Chronomancer:pt("walk",{R:[-.2,.6,0],L:[.5,.3,0],ln:-.06},{R:[0,.2,0],L:[.45,.15,0],rx:4,ln:.15,fx:2},{R:[0,.05,0],L:[.5,-.1,0],rx:1,ln:.06},{hold:{R:[-.05,.45,0],L:[.35,.45,0],ln:-.04},cast:{R:[-.1,1.3,0],L:[.75,.6,0],ln:-.12,dz:1}}),Beastmaster:pt("prowl",{R:[-1.1,-.8,0],W:[.45,.04,0],two:14,rx:-6,tw:-.45,ln:-.04},{R:[-.12,-.35,0],W:[-.2,-.02,0],two:9,rx:8,tw:.25,ln:.2,fx:7},{R:[-.2,-.5,0],W:[-.1,-.04,0],two:10,rx:4,tw:.1,ln:.12,fx:5},{hold:{R:[-1.2,-.7,0],W:[.4,.08,0],two:14,rx:-8,tw:-.55,dz:-2.4,sp:.4},cast:{R:[-.3,-.5,0],W:[0,.3,0],two:12,ln:.32,dz:-4,sp:.4}}),Voidwalker:pt("drift",{R:[-.35,.75,0],L:[.5,.2,0],ln:-.1,dz:1},{R:[-.02,.2,0],L:[.55,0,0],rx:4,ln:.2,fx:3},{R:[-.2,0,0],L:[.5,-.2,0],rx:1,ln:.08},{hold:{R:[-.1,.55,0],L:[.25,.4,0],ln:-.06,dz:1},cast:{R:[-.6,1.2,0],L:[.6,1.2,0],ln:-.16,dz:2}}),Exorcist:pt("walk",{R:[-.65,-.35,0],L:[.35,.25,0],tw:-.3},{R:[.1,.4,0],L:[.35,.25,0],tw:.25,ln:.12,fx:2},{R:[.2,.15,0],L:[.35,.15,0],tw:.2,ln:.06},{hold:{R:[-.15,.7,0],L:[.35,.3,0],ln:-.04},cast:{R:[-.4,.4,0],L:[.15,1.2,0],ln:-.12,dz:1}}),"Gravity Mage":pt("drift",{R:[-.6,1.05,0],L:[.6,1.05,0],ln:-.12,dz:2},{R:[-.08,.12,0],L:[.08,.12,0],rx:3,lx:3,ln:.2,fx:2},{R:[-.4,-.05,0],L:[.4,-.05,0],ln:.08},{hold:{R:[-.5,.6,0],L:[.5,.6,0],ln:-.06,dz:2},cast:{R:[-.3,1.4,0],L:[.3,1.4,0],ln:-.2,dz:3}}),Druid:pt("walk",{R:[-.7,.5,0],L:[.7,.5,0],ln:-.08},{R:[-.1,.12,0],L:[.1,.12,0],rx:3,lx:3,ln:.18,fx:2},{R:[-.35,-.05,0],L:[.35,-.05,0],ln:.08},{hold:{R:[-.25,.35,0],L:[.25,.35,0],ln:-.02},cast:{R:[-.55,-.35,0],L:[.55,-.35,0],ln:.25,dz:-2,hy:.2}}),Cyborg:pt("stomp",{R:[-.6,-.1,0],L:[.35,.1,0],rx:-7,tw:-.5,ln:-.02,sp:.25},{R:[.2,.02,0],L:[1,-.5,0],rx:9,tw:.45,ln:.22,fx:7,sp:.45},{R:[.15,-.15,0],L:[.8,-.5,0],rx:5,tw:.3,ln:.16,fx:5,sp:.35},{swap:1,hold:{R:[-.7,-.05,0],L:[.4,.5,0],rx:-8,tw:-.6,dz:-2,sp:.4},cast:{R:[-.9,.6,0],L:[.9,.6,0],ln:-.1,dz:1,sp:.3}}),Illusionist:pt("stride",{R:[-1.1,.5,0],L:[.5,.4,0],tw:-.35},{R:[.2,.15,0],L:[.5,.3,0],tw:.3,ln:.12,fx:2},{R:[.3,0,0],L:[.5,.1,0],tw:.25,ln:.06},{hold:{R:[-.2,.5,0],L:[.4,.5,0],ln:-.04},cast:{R:[-1.1,.6,0],L:[1.1,.6,0],ln:-.1,dz:1}})},M0=ur({R:[-.25,-1.35,0],L:[.25,-1.35,0],ln:.1,hy:.4,dz:-1}),S0=ur({R:[-.45,1.25,0],L:[.45,1.25,0],ln:-.16,hy:.2,dz:-4,sp:.2}),dr=(n,e,t,i)=>{for(let s=0;s<n.length;s++)n[s]=e[s]+(t[s]-e[s])*i},gl=n=>n<0?0:n>1?1:n,A0=n=>n*n*(3-2*n),zi={land:.14,end:.42,rest:.62};function yf(n,e,t,i,s){if(e==="wind"){let r=gl((t-.5)*2);return dr(s,n.wind,n.wind,0),s[10]-=.05*r,s[9]+=Math.sin(i*41)*.025*r,1}if(e==="hit")return t<zi.land?dr(s,n.wind,n.hit,A0(gl(t/zi.land))):dr(s,n.hit,n.end,A0(gl((t-zi.land)/(zi.end-zi.land)))),t<zi.rest?1:0;if(e==="cast")return dr(s,n.cast,n.cast,0),s[11]+=Math.sin(i*5)*.6,1;if(e==="hold"){if(!n.hold)return yf(n,"wind",t,i,s);dr(s,n.hold,n.hold,0);let r=gl(t);return s[9]+=Math.sin(i*43)*.03*r,s[11]-=r*.6,1}return e==="stun"?(dr(s,M0,M0,0),s[9]=Math.sin(i*2.6)*.22,s[10]+=Math.cos(i*2.1)*.07,1):e==="scared"?(dr(s,S0,S0,0),s[9]=Math.sin(i*34)*.05,1):0}var C0={walk(){},stride(n,e){n.body.rotation.y-=.03*e,n.inner.rotation.x*=1.5},prowl(n,e){n.inner.position.z-=1.6*e,n.body.rotation.y+=.13*e,n.head.rotation.y-=.1*e},glide(n,e,t,i){let s=.72*e;n.legL.rotation.y*=1-s,n.legR.rotation.y*=1-s,n.inner.position.z+=(-Math.abs(Math.sin(t))*1.3+Math.sin(i*2.2)*.7)*e,n.inner.rotation.x*=1-.8*e,n.inner.rotation.z*=1-.7*e,n.body.rotation.y+=.1*e},stomp(n,e,t){let i=Math.sin(t),s=Math.abs(i),r=Math.pow(1-s,5);n.legL.position.z+=Math.max(0,i)*2.6*e,n.legR.position.z+=Math.max(0,-i)*2.6*e,n.inner.position.z+=(s*1.5-r*1.8)*e,n.inner.rotation.x+=i*.075*e,n.body.rotation.y+=(.05+r*.06)*e},skip(n,e,t){let i=Math.sin(t),s=Math.abs(i);n.inner.position.z+=s*5*e,n.legL.rotation.y-=Math.max(0,i)*.75*e,n.legR.rotation.y-=Math.max(0,-i)*.75*e,n.inner.rotation.x+=Math.cos(t)*.1*e,n.armL.rotation.x+=.45*e*s,n.armR.rotation.x-=.45*e*s},swim(n,e,t,i){let s=Math.sin(t*.8);n.inner.rotation.z+=s*.2*e,n.inner.rotation.x+=Math.cos(t*.8)*.09*e,n.inner.position.z+=(2.2+Math.sin(i*3)*1.2)*(.4+.6*e),n.body.rotation.y+=.2*e,n.head.rotation.z-=s*.16*e,n.head.rotation.y-=.14*e},fly(n,e,t,i){n.inner.position.z+=4.5+Math.sin(i*5.2)*1.3,n.legL.rotation.y=.28+.4*e+Math.sin(i*2.3)*.06,n.legR.rotation.y=.4+.4*e-Math.sin(i*2.1)*.06,n.body.rotation.y+=.2*e,n.head.rotation.y-=.14*e,n.inner.rotation.x*=1-e,n.inner.rotation.z*=1-.6*e},drift(n,e,t,i){let s=1-.9*e;n.legL.rotation.y*=s*.3,n.legR.rotation.y*=s*.3,n.legL.position.z=n.legR.position.z=n.legZ||n.legL.position.z,n.body.position.z+=4+Math.sin(i*2.6)*1.2,n.inner.rotation.x*=1-e,n.inner.rotation.z*=1-.7*e,n.body.rotation.y+=.14*e,n.head.rotation.y-=.08*e},hover(n,e,t,i){n.legL.rotation.y*=1-.8*e,n.legR.rotation.y*=1-.8*e,n.inner.position.z-=Math.abs(Math.sin(t))*1.3*e,n.inner.rotation.x*=1-e,n.inner.rotation.z*=1-.8*e,n.body.rotation.y+=.16*e,n.head.rotation.y-=.1*e}},no=17;var Gi=(n,e,t)=>new oi(n,e,t).scale(1,-1,1),P0=.75,z4=.88,B4=.965,yl=n=>(n.userData.nomark=1,n.userData.mark={value:B4},n.onBeforeCompile=e=>Ns(n,e),n);function Ns(n,e){e.uniforms.uMark=n.userData.mark||(n.userData.mark={value:P0}),e.fragmentShader=`uniform float uMark;
`+e.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
#ifdef OPAQUE
	gl_FragColor.a=uMark;
#endif`)}function so(n,e){let t=e?z4:P0;n.root.traverse(i=>{if(!i.isMesh)return;let s=i.material.userData;s.nomark||(s.mark?s.mark.value=t:s.mark={value:t})})}var G4=.28,H4=.55,io=Gi(1,1,1),_f=io.attributes.position.array,Qr=io.attributes.normal.array,V4=io.index.array,I0=[0,1,2,3,4,5].map(n=>{let e=[Qr[n*12],Qr[n*12+1],Qr[n*12+2]],t=e.findIndex(i=>Math.abs(i)>.5);return t*2+(e[t]<0?1:0)}),L0=new Map,D0=new yn,bf=new Dt,Bi=new Y,mr=new ke;function wf(n,e){let t=0;for(let d of n)for(let m=0;m<6;m++)(d.f===void 0||d.f>>I0[m]&1)&&t++;let i=new Float32Array(t*12),s=new Int8Array(t*12),r=new Uint8Array(t*12),a=new Uint8Array(t*8),o=new Uint32Array(t*6),c=0,h=0;for(let d of n){let m=d.rx||d.ry||d.rz;m&&bf.setFromEuler(D0.set(d.rx,d.ry,d.rz)),mr.setHex(d.c);let x=e&&!d.g?e[d.lit===void 0?0:1]:1,b=mr.r*255*x,S=mr.g*255*x,p=mr.b*255*x,y=(d.lit===void 0?G4:d.lit)*255,v=d.g?255:0;for(let M=0;M<6;M++)if(!(d.f!==void 0&&!(d.f>>I0[M]&1))){for(let g=0;g<4;g++){let w=(M*4+g)*3,f=(c+g)*3;Bi.set(_f[w]*d.w,_f[w+1]*d.d,_f[w+2]*d.h),m&&Bi.applyQuaternion(bf),i[f]=Bi.x+d.x,i[f+1]=Bi.y+d.y,i[f+2]=Bi.z+d.z,Bi.set(Qr[w],Qr[w+1],Qr[w+2]),m&&Bi.applyQuaternion(bf),s[f]=Bi.x*127,s[f+1]=Bi.y*127,s[f+2]=Bi.z*127,r[f]=b,r[f+1]=S,r[f+2]=p,a[(c+g)*2]=y,a[(c+g)*2+1]=v}for(let g=0;g<6;g++)o[h++]=V4[M*6+g]-M*4+c;c+=4}}let l=new Rt;return l.setAttribute("position",new Mn(i,3)),l.setAttribute("normal",new Mn(s,3,!0)),l.setAttribute("color",new Mn(r,3,!0)),l.setAttribute("lit",new Mn(a,2,!0)),l.setIndex(new Mn(o,1)),l}function Mf(){let n=new Ot({color:16777215,vertexColors:!0}),e={value:0};return n.userData.flash=e,n.onBeforeCompile=t=>{Ns(n,t),t.uniforms.uFlash=e,t.vertexShader=`attribute vec2 lit;varying vec2 vLit;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
	vLit=lit;`),t.fragmentShader=`uniform float uFlash;varying vec2 vLit;
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance+=diffuseColor.rgb*vLit.x+vec3(uFlash*.5);`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,diffuseColor.rgb,vLit.y);
#include <opaque_fragment>`)},n}function W4(n){let e=new Jt({color:16777215,vertexColors:!0,transparent:!0,opacity:n,depthWrite:!1,blending:li,blendEquation:Sn,blendSrc:Kn,blendDst:wi,blendSrcAlpha:hi,blendDstAlpha:Vn});return e.userData.solid=!1,e.userData.nomark=1,e}var ds=(n,e,t)=>n+(e-n)*t,xl=(n,e,t)=>Math.max(e,Math.min(t,n)),vf=n=>n-Math.floor(n),pr=n=>vf(Math.sin(n*127.1+311.7)*43758.5453),X4={idle:1,walk:.8,run:.5,jump:.25};function N0(n,e){let t=new Map,i=new Map,s=[],r=[],a=[],o=[],c=n.inner,h=Mf();s.push(h);let l=(I,W,$)=>{let j=I.get(W);return j||(j=[],I.set(W,j)),j.push($),$},d=(I,W,$,j,Q,ce,ye,se,_e,be,de,ae)=>l(t,I,{w:W,d:$,h:j,c:Q,x:ce,y:ye,z:se,g:_e?1:0,rx:be||0,ry:de||0,rz:ae||0}),m=(I,W,$,j,Q,ce,ye,se,_e,be,de)=>l(i,I,{w:W,d:$,h:j,c:Q,x:ce,y:ye,z:se,g:1,rx:_e||0,ry:be||0,rz:de||0}),x=(I,W)=>{for(let $ of W)d(I,...$)},b=(I,W,$,j,Q,ce,ye)=>{let se=new Qe;return se.position.set(W||0,$||0,j||0),se.rotation.set(Q||0,ce||0,ye||0),I.add(se),se};n.part=d,n.clear=(...I)=>I.forEach(W=>t.delete(W)),n.live=r,n.grips=a,n.own=o,n.flow=0,n.foe=void 0;let S=b(n.root,0,0,0);n.aura=S;let p=(I,W,$,j)=>{let Q=j.k||1,ce=j.d||1,ye=W.length,se=Math.max(...W.map(be=>be.length)),_e=j.back?-1:1;W.forEach((be,de)=>{for(let ae=0;ae<be.length;){let Te=be[ae],H=1;for(;be[ae+H]===Te;)H++;let Be=$[Te];if(Be!==void 0&&Te!==" "){let Me=Array.isArray(Be)?Be:[Be,0];(j.veil?m:d)(I,ce,H*Q,Q,Me[0],j.x||0,(j.y||0)+_e*((se/2-ae-H/2)*Q),(j.z||0)+(ye/2-de-.5)*Q,j.veil?0:Me[1])}ae+=H}})},y=(I,W,$)=>{let j=(ce,ye)=>Math.abs((ce>>16)-(ye>>16))+Math.abs((ce>>8&255)-(ye>>8&255))+Math.abs((ce&255)-(ye&255))<70,Q=W.seen.length;for(let ce=0;ce<Q;ce++){let ye=ce*4,se=n.headCol?n.headCol(W.list[ye+3]):W.list[ye+3],_e=($||[]).some(be=>j(se,be))&&W.list[ye]>2;l(t,I,{w:W.size,d:W.size,h:W.size,c:se,x:W.list[ye],y:W.list[ye+1],z:W.list[ye+2],g:_e?1:0,lit:H4,f:W.seen[ce],rx:0,ry:0,rz:0})}},v=(I,W)=>{let $=W.n||5,j=W.len/$,Q=[],ce=b(I,W.x,W.y||0,W.z,W.rx||0,0,0);for(let ye=0;ye<$;ye++){let se=ds(W.w,W.w2||W.w,$>1?ye/($-1):0),_e=W.th||1.4;if(d(ce,_e,se,j+.5,ye%2&&W.c2?W.c2:W.c,0,0,-j/2),W.lin!==void 0&&d(ce,.7,se-1,j+.5,W.lin,_e/2+.3,0,-j/2),W.wrap)for(let be of[1,-1])d(ce,W.wrap,1.2,j+.5,W.c,W.wrap/2,be*se/2,-j/2),W.lin!==void 0&&d(ce,W.wrap-.4,.6,j+.5,W.lin,W.wrap/2,be*(se/2-.8),-j/2);if(W.folds)for(let be=-1;be<=1;be++)d(ce,.5,1.1,j+.5,W.folds,-_e/2-.15,be*se*.3,-j/2);if(ye===$-1&&W.rag)for(let be=0,de=Math.max(3,Math.round(se/3));be<de;be++){let ae=1.4+pr(be*3+se)*3.2;d(ce,_e,se/de-.5,ae,W.c,0,-se/2+(be+.5)*se/de,-j-ae/2+.2)}Q.push(ce),ye<$-1&&(ce=b(ce,0,0,-j))}return r.push((ye,se)=>{let _e=n.flow,be=W.sway===void 0?1:W.sway;Q.forEach((de,ae)=>{de.rotation.y=ae?_e*.1*be+Math.sin(se*(2+5*_e)-ae*.95)*(.035+.07*_e)*be+(W.curl||0):(W.rest||.06)+_e*.5*be+Math.sin(se*1.7)*.02,de.rotation.x=Math.sin(se*1.3-ae*.7)*.02*be+(ae?0:W.rx||0)-(n.swS||0)*(ae?.1:.38)*be})}),Q},M=I=>{let W=I.n||3,$=I.len/W,j=[],Q=b(c,0,0,I.z);for(let ce=0;ce<W;ce++){let ye=(ce+.5)/W,se=ds(I.a[0],I.b[0],ye),_e=ds(I.a[1],I.b[1],ye);d(Q,se,_e,$+.4,I.c,0,0,-$/2);let be=Math.max(2,Math.round(_e/4.6)),de=Math.max(2,Math.round(se/5));for(let ae of[1,-1]){for(let Te=0;Te<be;Te++)I.f!==void 0&&ae>0&&Math.abs(-_e/2+(Te+.5)*_e/be)<I.fw/2||d(Q,.6,_e/be*.42,$+.4,Te%2?I.e:I.d,ae*(se/2+.1),-_e/2+(Te+.5)*_e/be,-$/2);for(let Te=0;Te<de;Te++)d(Q,se/de*.42,.6,$+.4,Te%2?I.d:I.e,-se/2+(Te+.5)*se/de,ae*(_e/2+.1),-$/2)}if(I.f!==void 0&&(d(Q,.8,I.fw,$+.4,I.f,se/2+.2,0,-$/2),I.fe!==void 0))for(let ae of[1,-1])d(Q,1,.9,$+.4,I.fe,se/2+.25,ae*(I.fw/2+.3),-$/2,I.feg);if(ce===W-1&&(I.hem!==void 0&&d(Q,se+.8,_e+.8,1.3,I.hem,0,0,-$+.5,I.hemg),I.rag))for(let ae of[1,-1]){let Te=Math.round(_e/2.6),H=Math.round(se/2.8);for(let Be=0;Be<Te;Be++){let Me=.8+pr(Be*5+ae*3+_e)*I.rag;d(Q,1.4,_e/Te-.5,Me,Be%2?I.c:I.d,ae*(se/2-.6),-_e/2+(Be+.5)*_e/Te,-$-Me/2+.2)}for(let Be=0;Be<H;Be++){let Me=.8+pr(Be*7+ae*5+se)*I.rag;d(Q,se/H-.5,1.4,Me,Be%2?I.d:I.c,-se/2+(Be+.5)*se/H,ae*(_e/2-.6),-$-Me/2+.2)}}j.push(Q),ce<W-1&&(Q=b(Q,0,0,-$))}return r.push((ce,ye)=>{let se=n.flow,_e=Math.abs(n.legL.rotation.y);j.forEach((be,de)=>{be.rotation.y=se*.07+Math.sin(ye*(1.6+4*se)-de*.8)*(.012+.03*se),be.rotation.x=Math.sin(ye*1.2-de*.6)*.012+n.legL.rotation.y*.04-(n.swS||0)*.06*(de+1),be.scale.x=1+(de+1)*_e*.05})}),j},g=(I,W,$={})=>{let j=$.w||7.4;d(I,j*.82,j*.82,5,W,0,0,-7.6),d(I,j,j,3.6,W,0,0,-10.8),d(I,j+.3,j+.3,.9,$.e===void 0?W:$.e,0,0,-12.4,$.g),d(I,j-1.6,j-1.6,.6,$.in===void 0?789008:$.in,0,0,-12.7)},w=(I,W,$,j={})=>{n.clear(I),d(I,j.w||4.4,j.w||4.4,j.l||12,W,0,0,-(j.l||12)/2),d(I,4,4,3.2,$,0,0,-13.5),d(I,1.5,1.5,2.2,$,2.2,0,-12.8)},f=(I,W,$={})=>{let j=n.head;for(let Q of[1,-1])d(j,13.5,1.3,16,I,1.6,Q*10.9,7.4),d(j,2.2,2,15,W,8.8,Q*10,6.2,$.g);d(j,2.2,18,2.2,W,9.8,0,14.4,$.g),d(j,17,19,3,I,-1.6,0,20.2),d(j,10,12,2.6,I,-4,0,22.6),$.flat||(d(j,6,7,3,I,-7.6,0,24),d(j,5,5,3.4,$.d===void 0?I:$.d,-11.4,0,22.6),d(j,3.6,3.6,3.4,$.d===void 0?I:$.d,-14,0,19.6))},u=(I,W,$,j,Q=1,ce=1381918,ye=0)=>{d(I,4.4*Q,4.6*Q,3.6*Q,14999496,W,$,j),d(I,3.6*Q,3.4*Q,1.5*Q,13420202,W+.3*Q,$,j-2.4*Q);for(let se of[-1,1])d(I,.6*Q,1.3*Q,1.4*Q,ce,W+2.1*Q,$+se*1.1*Q,j-.1*Q,ye);d(I,.5*Q,.7*Q,.7*Q,2762788,W+2.1*Q,$,j-1.3*Q);for(let se of[-1,0,1])d(I,.4*Q,.35*Q,1.1*Q,4867642,W+2.05*Q,$+se*.9*Q,j-2.6*Q)},_=(I,W,$,j={})=>{let Q=yl(new Jt({color:16777215}));s.push(Q);let ce=new kn(io,Q,W),ye=new Ft,se={x:0,y:0,z:0,s:1,c:16777215};mr.setHex(16777215);for(let _e=0;_e<W;_e++)ce.setColorAt(_e,mr);return ce.frustumCulled=!1,I.add(ce),(n.vmeshes||(n.vmeshes=[])).push(ce),ce.userData.motes=1,r.push((_e,be)=>{for(let de=0;de<W;de++)se.sx=se.sy=se.sz=0,$(de,be,se,_e),ye.position.set(se.x,se.y,se.z),ye.scale.set(se.sx||se.s||1e-4,se.sy||se.s||1e-4,se.sz||se.s||1e-4),ye.updateMatrix(),ce.setMatrixAt(de,ye.matrix),ce.setColorAt(de,mr.setHex(se.c));ce.instanceMatrix.needsUpdate=!0,ce.instanceColor.needsUpdate=!0}),ce},A=(I,W,$,j,Q={})=>{let ce=Q.n||12,ye=Q.r||2,se=Q.h||9,_e=Q.s||2.6,be=Q.cols||[16762968,16751152,16737308,12595224],de=Q.sp||1.7;return _(I,ce,(ae,Te,H)=>{let Be=vf(Te*de+ae/ce+pr(ae)*.2),Me=ae*2.4+Te*2,je=ye*(1-Be)*(.5+pr(ae+9)*.7);H.x=W+Math.cos(Me)*je+(Q.dx||0)*Be*se,H.y=$+Math.sin(Me)*je+(Q.dy||0)*Be*se,H.z=j+Be*se,H.s=_e*(1-Be*.85)*(.6+pr(ae+4)*.6),H.c=be[Math.min(be.length-1,Math.floor(Be*be.length))]})},E=(I,W,$)=>{let j=yl($?new Jt({color:W}):new Ot({color:W}));s.push(j);let Q=new kn(io,j,I),ce=new Ft,ye=new Y,se=new Y(0,0,1);Q.frustumCulled=!1,n.root.add(Q),(n.vmeshes||(n.vmeshes=[])).push(Q);for(let _e=0;_e<I;_e++)ce.scale.setScalar(1e-4),ce.updateMatrix(),Q.setMatrixAt(_e,ce.matrix);return{m:Q,set(_e,be,de,ae){ye.subVectors(de,be);let Te=ye.length()||1e-4;ce.position.addVectors(be,de).multiplyScalar(.5),ce.quaternion.setFromUnitVectors(se,ye.divideScalar(Te)),ce.scale.set(ae,ae,Te),ce.updateMatrix(),Q.setMatrixAt(_e,ce.matrix),Q.instanceMatrix.needsUpdate=!0}}},T=(I,W,$,j,Q=new Y)=>{for(Q.set(W,$,j);I&&I!==n.root;)I.updateMatrix(),Q.applyMatrix4(I.matrix),I=I.parent;return Q},R={along:new Dt().setFromEuler(new yn(0,Math.PI,0)),blade:new Dt,scythe:new Dt(Math.SQRT1_2,Math.SQRT1_2,0,0),keep:null},L=(I,W={})=>{let $=b(I,W.x===void 0?1:W.x,W.y||0,W.z===void 0?-13.6:W.z),j=new Dt().setFromEuler(new yn(...W.carry||[0,0,0]));return a.push({G:$,a:I,c:j,o:W,k:0,s:R[W.strike||"along"]}),$},C=(I,W)=>{n.stance={L:I,R:W}},D=new Dt,F=new Dt,O=new Dt,z=new Dt,N=new Y,B=new Y,V=new Y,K=I=>{N.set(I.o.x===void 0?1:I.o.x,I.o.y||0,I.o.z===void 0?-13.6:I.o.z),T(I.a,N.x,N.y,N.z,B),O.copy(I.a.quaternion);for(let Q=I.a.parent;Q&&Q!==n.root;Q=Q.parent)O.premultiply(Q.quaternion);N.set(0,0,I.o.strike==="blade"?-1:1).applyQuaternion(D).applyQuaternion(O);let W=(2.4-B.z)/I.o.reach;if(N.z>=W||W>=.98)return;let $=Math.hypot(N.x,N.y),j=Math.sqrt(1-W*W);$<.05?V.set(j,0,W):V.set(N.x/$*j,N.y/$*j,W),z.setFromUnitVectors(N,V),D.premultiply(O),D.premultiply(z),D.premultiply(O.invert())},Z=E0[e.replace(/-$/,"")]||R0[e.replace(/-$/,"")]||T0[e.replace(/-$/,"")],G=new Array(no).fill(0),ee=new Array(no).fill(0),re=new Dt,ge=new Dt,ie=new Dt;n.mv=0,n.wk=0,n.gather=0,n.burst=0;let pe=(I,W)=>{I.quaternion.slerp(W,n.mv)},Se=(I,W,$,j,Q)=>{let ce=I.act,ye=I.u||0;ce===void 0&&(I.anim==="attack"?(ce=(I.q||0)<.2?"wind":"hit",ye=ce==="wind"?1:((I.q||0)-.2)/.8):I.anim==="cast"?ce="cast":I.anim==="charge"&&(ce="hold",ye=I.chg||0)),(Q||!Z)&&(ce=null);let se=ce==="hit",_e=ce?yf(Z,ce,ye,W,ee):0;if(Z&&Z.swap&&(I.n||0)%2===1&&(ce==="wind"||ce==="hit")){for(let je=0;je<3;je++){let we=ee[je],it=ee[3+je];ee[je]=je===1?it:-it,ee[3+je]=je===1?we:-we}ee[9]*=-1;let Me=ee[13];ee[13]=ee[14],ee[14]=Me,ee[16]*=-1}if(_e)if(j||n.mv<.03)for(let Me=0;Me<no;Me++)G[Me]=ee[Me];else{let Me=$(se?48:15);for(let je=0;je<no;je++)G[je]+=(ee[je]-G[je])*Me}n.mv=j?_e:n.mv+(_e-n.mv)*$(_e?se?40:15:8),n.mv<.004&&(n.mv=0);let de=ce==="wind"||ce==="hold";n.gather=j?de?ye:0:n.gather+((de?Math.min(1,ye*1.4):0)-n.gather)*$(de?12:30),n.burst=ce==="hit"&&!Q?Math.sin(Math.min(1,ye/zi.rest)*Math.PI):0;let ae=n.mv;if(n.inner.position.x=G[12]*ae,n.armL.position.x=G[14]*ae,n.legL.rotation.z=n.legR.rotation.z=0,!ae)return null;n.inner.rotation.z=ds(n.inner.rotation.z,G[9],ae),n.body.rotation.y+=G[10]*ae,n.inner.position.z+=G[11]*ae,n.armR.position.x+=G[13]*ae,n.head.rotation.y+=G[15]*ae,n.head.rotation.z=ds(n.head.rotation.z,-G[9]*.8,ae);let Te=-G[9]*.7*ae,H=G[16]*ae*(I.moving?.3:1);if(n.legL.rotation.z=n.legR.rotation.z=Te,n.legL.rotation.y-=H,n.legR.rotation.y+=H,Z.spin&&ce==="hit"&&!I.still){let Me=xl(ye/.5,0,1),je=(1-(1-Me)*(1-Me))*Math.PI*2;n.inner.rotation.z+=je,n.head.rotation.z*=1-Math.sin(Me*Math.PI)}$r(ie,G[0],G[1],G[2]),pe(n.armR,ie),$r(re,G[6],G[7],G[8]);let Be=ce==="hold"?Z.twoHold:ce==="wind"?Z.two[0]:ce==="hit"?Z.two[ye<zi.land?0:1]:ce==="cast"?Z.twoCast:n.lastTwo;if(n.lastTwo=Be,Be!==void 0&&ce!=="stun"&&ce!=="scared"){let Me=a.find(we=>we.a===n.armR);N.set(Me&&Me.o.x!==void 0?Me.o.x:1,0,Me&&Me.o.z!==void 0?Me.o.z:-13.6).applyQuaternion(n.armR.quaternion).add(n.armR.position),B.set(0,0,-Be).applyQuaternion(re).add(N).sub(n.armL.position);let je=Math.hypot(B.x,B.y);n.armL.position.x+=xl(B.length()-13.6,-3,5)*ae*B.x/(B.length()||1),$r(ie,Math.atan2(B.y,B.x),Math.atan2(B.z,je),0)}else $r(ie,G[3],G[4],G[5]);return pe(n.armL,ie),$r(ge,G[3],G[4],G[5]),ce};return n.tick=(I,W)=>{let $=n.lt===void 0,j=$?1:xl(W-n.lt,0,.1);n.lt=W;let Q=I.still?0:W,ce=ae=>1-Math.exp(-j*ae),ye=!!(I.dead||I.dash>=0);(!!I.foe!==n.foe||n.foeW!==n.wpnG)&&(n.foe=!!I.foe,n.foeW=n.wpnG,so(n,n.foe));{let ae=(I.moving&&!I.dead?I.anim==="run"||I.sprint?1:.55:I.dash>=0?.8:0)+(n.swF||0)*.35;$?(n.flow=ae,n.flowV=0):(n.flowV=(n.flowV||0)+(49*(ae-n.flow)-7*(n.flowV||0))*j,n.flow=xl(n.flow+n.flowV*j,-.35,1.4))}let se=I.moving&&!ye&&!(I.jump>=0)&&I.anim!=="hit"?1:0;n.wk=$?se:n.wk+(se-n.wk)*ce(9);let _e=ye?0:X4[I.anim]||0;if(n.sw=$?_e:(n.sw||0)+(_e-(n.sw||0))*ce(11),n.stance)for(let[ae,Te]of[[n.armL,n.stance.L],[n.armR,n.stance.R]]){let H=ae.rotation;H.set(ds(H.x,Te[0],n.sw),ds(H.y,Te[1]+H.y*.3,n.sw),ds(0,Te[2]||0,n.sw))}Z&&!ye&&C0[Z.gait](n,n.wk,I.ph!==void 0?I.ph:(I.walk||0)/4*Math.PI*2,Q),I.foe&&I.hit>0&&!ye&&(n.body.rotation.y-=Math.min(.2,I.hit)*1.1),Se(I,Q,ce,$,ye);let be=!Z&&!ye&&(I.anim==="attack"||I.anim==="charge"||I.anim==="beam"||I.atk&&!I.anim),de=(I.anim==="charge"||I.anim==="beam")&&!I.act;for(let ae of a){let Te=Z&&!ye&&!de,H=!!(ye||(Z?de:be)&&!(ae.o.calm&&(I.mk==="cast"||!I.mk))&&!(ae.o.late&&(I.q||0)<ae.o.late));if(ae.k=$?+H:ae.k+((H?1:0)-ae.k)*ce(16),D.copy(ae.c),ae.o.hang){let Be=Math.sin(Q*2.1)*.1+n.flow*Math.sin(Q*9)*.14-n.burst*.5;D.multiply(F.setFromEuler(D0.set(Math.sin(Q*1.6)*.12,Be,0)))}(ae.o.up||ae.o.hang)&&(F.copy(ae.a.quaternion).invert(),D.premultiply(F)),ae.s&&D.slerp(ae.s,ae.k),Te&&n.mv&&ae.s&&!ae.o.hang&&!(I.act==="stun"||I.act==="scared")&&(F.copy(ae.a.quaternion).invert().multiply(ae.a===n.armR?re:ge),F.multiply(ae.s),D.slerp(F,n.mv)),ae.o.reach&&(ae.k>.01||n.mv>.01)&&!ye&&K(ae),ae.G.quaternion.copy(D),Te&&Z.throws&&ae.a===n.armR&&I.act==="hit"&&ae.G.visible&&(ae.G.visible=(I.u||0)<zi.land||(I.u||0)>.85)}S.visible=!I.dead;for(let ae of r)ae(I,Q)},n.join=()=>{let I=0,W=(j,Q,ce)=>j.forEach((ye,se)=>{let _e=e+"|"+Q+I++,be=L0.get(_e);be||(be=wf(ye,n.tone),L0.set(_e,be));let de=new ft(be,ce);de.castShadow=Q==="s",se.add(de)});if(W(t,"s",h),i.size){let j=W4(n.veilO||.62);s.push(j),W(i,"v",j)}(n.vmats||(n.vmats=[])).push(h),n.boxes=0,t.forEach(j=>{n.boxes+=j.length}),t.clear(),i.clear();let $=n.dispose;n.dispose=()=>{$(),s.forEach(j=>j.dispose())}},{M:n,p:d,A:x,g:b,I:c,get H(){return n.head},get L(){return n.armL},get R(){return n.armR},aura:S,live:r,veil:m,pix:p,hull:y,cape:v,robe:M,sleeve:g,arm:w,hood:f,skull:u,motes:_,flame:A,ropes:E,at:T,grip:L,stance:C,own:(...I)=>o.push(...I),eyes:(...I)=>{n.eyeCols=I},lerp:ds,fr:vf,rnd:pr,v3:(I,W,$)=>new Y(I,W,$)}}var di=(n,e,t={})=>{let i=t.d||10,s=t.w||13.5;n.p(n.I,i,s,t.h||16,e,0,0,t.z||21)},Us=(n,e,t,i={})=>{let{p:s,I:r,rnd:a}=n,o=i.w||20,c=i.q||12.6;if(s(r,c,o,4.6,e,0,0,27.2),s(r,c+1.2,o+1.6,1.3,t,0,0,24.8),i.rag)for(let h of[1,-1]){for(let l=0,d=Math.round(o/2.5);l<d;l++){let m=1+a(l*3+h)*i.rag;s(r,1.4,o/d-.4,m,l%2?e:t,h*(c/2+.1),-o/2+(l+.5)*o/d,24.4-m/2)}for(let l=0;l<4;l++){let d=1+a(l*9+h)*i.rag;s(r,2.4,1.4,d,l%2?t:e,-c/2+2+l*2.9,h*(o/2+.3),24.4-d/2)}}},Xn=(n,e,t=14.4,i={})=>{let{p:s,I:r}=n,a=i.w||14.4,o=i.d||10.9;s(r,o,a,2.2,e,0,0,t),i.buckle!==void 0&&(s(r,1,3.6,3,i.buckle,o/2+.3,0,t),s(r,1.1,1.8,1.4,e,o/2+.45,0,t))},_l=(n,e,t,i={})=>{for(let s of[n.M.legL,n.M.legR])n.p(s,6.6,6,i.h||4.6,e,.2,0,-8.6),n.p(s,8.4,6.6,3,e,1.1,0,-11.6),n.p(s,8.8,7,.9,t,1.1,0,-12.8),n.p(s,7,6.4,1.1,t,.2,0,-6.6)},An=(n,e)=>{e(n.M.legL,1),e(n.M.legR,-1)},on=(n,e)=>{e(n.L,1),e(n.R,-1)},bl=(n,e,t,i,s,r,a,o,c)=>{for(let[h,l]of[[1,.42],[.92,.7],[.72,.92],[.42,1]])n.p(e,i,t*2*h,t*2*l,s,r,a,o,c)},Hi=(n,e,t,i,s,r,a,o)=>{for(let[c,h,l]of[[1,.62,.62],[.62,1,.62],[.62,.62,1],[.85,.85,.5],[.85,.5,.85],[.5,.85,.85]])n.p(e,t*2*c,t*2*h,t*2*l,i,s,r,a,o)},ro=(n,e,t,i,s,r,a,o,c,h)=>{n.p(e,t,t,i*.55,s,a,o,c),n.p(e,t*.55,t*1.04,i*.5,r,a+t*.26,o,c,h),n.p(e,t*.62,t*.62,i*.28,r,a,o,c+i*.4,h),n.p(e,t*.3,t*.3,i*.2,16777215,a,o,c+i*.58,1),n.p(e,t*.62,t*.62,i*.22,s,a,o,c-i*.36),n.p(e,t*.3,t*.3,i*.16,r,a,o,c-i*.52,h)},U0={Necromancer(n,e){n.tone=[.82,.8];let{p:t,A:i,g:s,I:r,L:a,R:o,aura:c,live:h}=e,l=2899253,d=1779746,m=4546642,x=3860624,b=12124120,S=5937784;e.eyes(x,b),di(e,l),i(r,[[1,3.4,14,d,5.2,0,20.5],[1,1.2,14,m,5.4,2.4,20.5],[1,1.2,14,m,5.4,-2.4,20.5]]),Us(e,3492159,m,{w:21,rag:2}),e.robe({c:l,d,e:m,z:15,len:13.4,a:[11.6,15],b:[16.6,22],n:3,rag:2.4,f:d,fw:4}),Xn(e,d,15),e.skull(r,7.2,0,25.4,.95),e.skull(r,6.6,0,19.2,.95),e.hood(3029558,4874838,{d}),on(e,g=>{e.arm(g,l,S),e.sleeve(g,l,{w:8,e:m})}),e.stance([.75,-1],[-.35,-.75]);let p=e.grip(o,{up:1,calm:1,carry:[.06,.05,0]});i(p,[[1.7,1.7,30,8018486,0,0,3],[1.9,1.9,5,6046246,.5,.3,-9],[2.2,2.2,3,9070656,-.4,0,4],[2,2,6,9070656,.4,-.3,17],[3,3,2,6046246,0,0,20]]),e.skull(p,.4,0,25.4,1.7,x,1),i(p,[[3,5.6,1.2,6046246,-1,0,21.4]]),e.flame(p,-.6,0,28.6,{n:16,r:3.6,h:12,s:3.2,cols:[b,8060858,x,1743454]});let y=s(c,0,0,0);e.pix(y,["  GGG  "," GGGGG ","GGGGGGG","G  G  G","GG GGGG","GGG GGG","GGG GG "," GGGGG ","  GGG  ","   GG  ","    G  "],{G:[5959848,1]},{k:1,d:2.4,veil:1});let v=[[3,18,44,1],[-4,24,20,1.1],[5,-22,21,.8]].map(([g,w,f,u])=>{let _=s(c,g,w,f);return e.skull(_,0,0,0,u,x,1),{q:_,x:g,y:w,z:f}}),M=e.v3(0,0,0);h.push((g,w)=>{e.at(a,2,0,-20,M),y.position.set(M.x+1+n.burst*16,M.y+1,M.z+13+Math.sin(w*2.3)*1.2-n.burst*6),y.rotation.z=Math.sin(w*1.3)*.25,y.scale.setScalar(1+n.gather*.25+n.burst*.4),v.forEach((f,u)=>{f.q.position.set(f.x+Math.sin(w*.9+u*2)*2+n.burst*(18+u*6),(f.y+Math.cos(w*.7+u*2)*2)*(1-n.burst*.45),f.z+Math.sin(w*1.7+u*2.1)*2+(34-f.z)*n.burst*.5),f.q.rotation.z=Math.sin(w*.8+u)*.5})})},"Blood Reaper"(n,e){n.tone=[.64,.6];let{p:t,A:i,g:s,I:r,L:a,R:o}=e,c=9080730,h=6054252,l=3356223,d=9314091,m=6231840;e.eyes(16724016);for(let[v,M]of[[a,10.4],[o,-10.4]])v.position.y=M;i(r,[[10,14.5,15,l,0,0,21],[2,12.6,7.4,c,5.4,0,24.6],[2.4,1,7.4,h,5.5,0,24.6],[2.2,5,1,11844292,5.6,3.2,27],[2.2,5,1,11844292,5.6,-3.2,27]]);for(let v=0;v<3;v++)i(r,[[1.8,10-v*1.2,1.9,v%2?h:c,5.2,0,19.8-v*2.1]]);i(r,[[1.6,13,9,h,-5.4,0,24],[1.8,1.2,9,c,-5.6,0,24]]),Xn(e,4862494,14,{w:15.4,buckle:c}),Us(e,d,m,{w:18,q:13}),i(r,[[6,11,3,d,4.5,0,29.2]]);let x=s(r,6.4,0,13);i(x,[[1,7,5,d,0,0,-2.6],[1,6,5,d,0,0,-7],[1,2,3,m,0,2,-10],[1,2.4,2,d,0,-1.6,-9.8],[1.2,1.2,9,m,.1,0,-4.6]]);let b=s(r,-6.2,0,13);i(b,[[1,8,6,d,0,0,-3],[1,7,4,m,0,0,-7.6]]),e.live.push((v,M)=>{let g=n.legL.rotation.y;x.rotation.y=-Math.abs(g)*.7-.04,b.rotation.y=Math.abs(g)*.7+n.flow*.2+Math.sin(M*2)*.03}),An(e,v=>i(v,[[7,6.4,5,c,.2,0,-2.6],[7.4,6.8,1,h,.2,0,-5],[8,5,3.6,c,.6,0,-6.6],[6.8,6.2,4,h,.2,0,-9.2],[9,6.8,3,c,1.2,0,-11.6],[9.2,3,1.2,h,1.4,0,-10.4]])),on(e,(v,M)=>{e.arm(v,l,h,{w:5}),i(v,[[6.2,6.2,4.6,c,0,0,-8.6],[6.6,6.6,1,h,0,0,-6.6],[6.6,6.6,1,h,0,0,-10.8],[4.8,4.8,3.4,c,0,0,-13.4]])}),i(a,[[10,10,5,c,0,1.4,0],[10.6,10.6,1.4,h,0,1.4,-2.6],[7,7,2,11844292,0,1.6,3],[3,3,3,c,0,2.4,5],[1.8,1.8,3,13685980,0,2.8,7.6],[2,5,2,c,0,7,.6],[1.2,3,1.2,13685980,0,9.6,.8],[5,2,2,c,5.6,1.4,.6]]),i(o,[[8.6,8.6,4.6,c,0,-1,0],[9,9,1.2,h,0,-1,-2.4],[6,6,1.6,11844292,0,-1.2,2.6]]),e.hood(d,11020854,{d:m}),e.pix(n.head,["  MMM  "," MMMMM "," MBMBM ","  MMM  "],{M:6975612,B:l},{x:9.6,z:2.4,k:1.7,d:1.4}),e.stance([.1,-.72,0],[-.1,-1.05,0]);let S=e.grip(o,{up:1,strike:"scythe",late:.2,carry:[1.02,0,-.16],x:2});i(S,[[1.9,1.9,44,8018488,0,0,-5],[2.4,2.4,3,4862494,0,0,-26],[2.6,2.6,4,l,0,0,15.6],[3.4,3.4,2,c,0,0,18.4]]);let p=18,y=3;for(let v=0;v<=22;v++){let M=-1.62+v*.1190909090909091,g=1-Math.pow(Math.abs(M+.1)/1.75,1.7),w=1.2+4.8*Math.max(0,g),f=Math.sin(M)*p,u=y+Math.cos(M)*p,_=(w-1)/2;t(S,1.7,2.7,w,v%5?4869463:3948360,0,f*(1-_/p),y+(u-y)*(1-_/p),0,-M),t(S,1.9,2.7,1,13159894,0,f*(1+.5/p),y+(u-y)*(1+.5/p),0,-M),t(S,1.8,2.7,.8,16726600,0,f*(1-(w-.2)/p),y+(u-y)*(1-(w-.2)/p),1,-M)}},"Toxin Alchemist"(n,e){n.tone=[.85,.8];let{p:t,A:i,g:s,I:r,H:a,L:o,R:c,aura:h}=e,l=6054724,d=4475442,m=7370842,x=4911216,b=11599808;e.eyes(3852378,7331978),di(e,5919808),i(r,[[1,13.6,1.2,4670002,4.6,0,24],[1,1,12,4670002,5.1,0,21]]),Xn(e,6965806,14.6,{buckle:12106948});for(let y=0;y<6;y++)t(r,1.2,2.8,3,6965806,5.5,-5+y*2,27-y*2.1,0,.8);i(r,[[1.4,2,3,x,6.2,-2.6,25,1],[1.4,2,1,14210240,6.2,-2.6,27],[1.4,2,3,11591744,6.2,.8,21.4,1],[1.4,2,1,14210240,6.2,.8,23.4],[3,4,4,6965806,4.6,5.4,12.6],[3.2,4.2,1.4,9069632,4.6,5.4,14.4],[3,3,4.4,x,5.2,-5,12.4,1],[3.2,3.2,1,4862494,5.2,-5,13],[2,2,1.4,14210240,5.2,-5,15.2]]),Us(e,l,d,{w:20,q:12.4,rag:1.6}),i(r,[[4,6,4,14209208,3.6,7,26.4],[5,16,3.6,m,2.6,0,29.4]]),e.cape(r,{x:-7.4,z:26,len:20,w:19,w2:23,c:l,c2:5659968,lin:d,folds:d,n:5,wrap:4,rag:1});for(let y of[1,-1])i(r,[[5,5,13,10135200,-11,y*3.6,24],[5.3,5.3,1.2,6976622,-11,y*3.6,27],[5.3,5.3,1.2,6976622,-11,y*3.6,20],[3.4,3.4,2,6976622,-11,y*3.6,31.4],[1.4,1.4,2,14263872,-11,y*3.6,33.2],[.8,2,6,x,-13.6,y*3.6,23.6,1]]);i(r,[[2,14,2,3817018,-9,0,30]]),An(e,y=>i(y,[[6,5.6,5,6182980,0,0,-3],[6.4,5.8,1.4,4867382,0,0,-6]])),_l(e,6965806,4862494),on(e,y=>{e.arm(y,5919808,6965806),i(y,[[5.2,5.2,1.6,4862494,0,0,-9],[4.8,4.8,3,6965806,0,0,-11.2]])}),i(a,[[3,6,5,4146239,10.4,0,3.4],[2,4.4,4,6975594,12.2,0,3.2],[.8,2.8,.8,2764330,13.3,0,4.2],[.8,2.8,.8,2764330,13.3,0,2.6]]);for(let y of[1,-1])i(a,[[4.4,4.4,4,5659734,10.6,y*5.4,1.8],[1,3.4,3.2,9081482,13,y*5.4,1.8],[2,5.4,5.4,3422260,9.8,y*4.4,7.4],[1.4,3.8,3.8,x,10.9,y*4.4,7.4,1],[1,1,1.4,15794164,11.4,y*4.4+.9,8.6,1],[14,1.2,2,4862494,2,y*10.2,7.4]]);e.stance([.35,-.95],[-.4,-.75]);let S=e.grip(c,{up:1,x:2,z:-15.4,strike:"blade"});i(S,[[2.2,2.2,3.6,14217432,0,0,0],[3,3,1,13166792,0,0,1.6],[2,2,1.2,10123850,0,0,2.6],[6.6,6.6,6.2,3124812,0,0,-5,1],[7.8,5,4.2,x,0,0,-5.2,1],[5,7.8,4.2,x,0,0,-5.2,1],[5.2,5.2,1.2,b,0,0,-2,1],[1,1.8,2.2,15794164,3.8,1.2,-3.8,1]]),e.motes(S,7,(y,v,M)=>{let g=e.fr(v*.8+y/7);M.x=Math.sin(y*2.4+v)*1.2,M.y=Math.cos(y*2.4+v)*1.2,M.z=3+g*11,M.s=1.5*(1-g)+.3,M.c=y%2?x:b});let p=s(o,2,0,-17);Hi(e,p,3.2,3820080,0,0,0),i(p,[[1.6,1.6,1.4,9083504,0,0,3.4],[.8,.8,2,14207120,.4,0,4.8],[1,1,1,10137722,2.6,1,1.4]]),e.motes(p,5,(y,v,M)=>{let g=e.fr(v*3+y/5);M.x=.4+Math.sin(y*2.4)*3*g,M.y=Math.cos(y*2.4)*3*g,M.z=6+g*2.5,M.s=1.1*(1-g),M.c=y%2?16769152:10157936})},"Soul Stealer"(n,e){n.tone=[.75,.72];let{p:t,A:i,g:s,I:r,L:a,R:o,aura:c,live:h}=e,l=5784422,d=3812167,m=7691400,x=12615935,b=15784191,S=11045512;e.eyes(13664511,13138687),di(e,l),i(r,[[1,2.2,10,d,5.2,1.6,21],[1,2,8,m,5.2,-3,22]]),Us(e,6574202,d,{w:21,rag:4.6}),e.robe({c:l,d,e:m,z:14.4,len:9.6,a:[11.4,15],b:[14.6,19],n:2,rag:5}),Xn(e,11047786,15),i(r,[[1.4,1.8,6.6,11047786,6.4,-2.4,11.4],[1.6,2.4,1.6,9074256,6.4,-2.4,8],[4.4,4.6,5,11045978,4.6,6.4,11.6],[4.8,5,1.4,13151352,4.6,6.4,13.6],[1,1.4,1.4,6968372,7,6.4,12]]),An(e,f=>i(f,[[6,5.4,6,d,0,0,-4],[5.2,4.8,3,S,0,0,-8.6],[8,6.2,3,6966336,1,0,-11.6]])),e.hood(l,m,{d}),on(e,(f,u)=>{e.arm(f,l,S,{l:9}),i(f,[[7,7,4,l,0,0,-6.6],[4,4,3,S,0,0,-10.6]]);for(let _=0;_<4;_++)i(f,[[1.8,1.2,2+e.rnd(_+u)*2.6,_%2?l:d,-2.6+_*1.8,u*3.2,-9.6],[1.2,1.8,2+e.rnd(_*3+u)*2.4,_%2?d:l,_%2?3.2:-3.2,-2.6+_*1.8,-9.6]])}),e.stance([.22,-.18],[-.5,-1.42]);let p=e.grip(o,{hang:1,strike:"blade",x:1,z:-14.6}),y=3947082,v=6052464;for(let f=0;f<4;f++)i(p,[[f%2?.8:2,f%2?2:.8,2,9078936,0,0,-1.4-f*1.8]]);i(p,[[3.4,3.4,1.4,v,0,0,-9],[6.4,6.4,1.6,y,0,0,-10.4],[8.2,8.2,1.4,v,0,0,-11.8],[8.2,8.2,1.4,v,0,0,-20.6],[6,6,1.4,y,0,0,-21.8],[2,2,1.4,v,0,0,-23],[4.6,4.6,7,x,0,0,-16.2,1],[3,3,5,b,0,0,-16.2,1]]);for(let[f,u]of[[1,1],[1,-1],[-1,1],[-1,-1]])t(p,1.1,1.1,8,y,f*3.4,u*3.4,-16.2);e.motes(p,8,(f,u,_)=>{let A=u*2.2+f*.8,E=e.fr(u*.5+f/8);_.x=Math.cos(A)*(4+E*3),_.y=Math.sin(A)*(4+E*3),_.z=-19+E*14,_.s=1.5*(1-E)+.3,_.c=f%2?x:b});let M=["  GGGG  "," GGGGGG ","GGDGGDGG","GGDGGDGG","GGGGGGGG","GGGDDGGG","GGGDDGGG"," GGGGGG "," GGGGGGG","  GGGGGG","   GGGGG","    GGG ","     GG ","      G "],g=[[2,24,36,1],[-9,-15,52,1],[4,-25,10,.72]].map(([f,u,_,A],E)=>{let T=s(c,f,u,_);return e.pix(T,M,{G:[E%2?11571440:10514656,1],D:[3807836,1]},{k:A,d:2.6*A,veil:1}),{q:T,x:f,y:u,z:_}});n.veilO=.78;let w=e.v3(0,0,0);h.push((f,u)=>g.forEach((_,A)=>{let E=u*.8+A*2.1,T=n.gather*.55,R=n.burst;A||e.at(o,1,0,-26,w),_.q.position.set(e.lerp(_.x+Math.sin(E)*3,w.x,T)+R*(26+A*7),e.lerp(_.y+Math.cos(E*.8)*3,w.y,T)*(1-R*.5),e.lerp(_.z+Math.sin(E*1.6)*2.6,w.z,T)+(30-_.z)*R*.5),_.q.rotation.set(Math.sin(E)*.14,0,Math.sin(E*.7)*.45)}))},"Shadow Monarch"(n,e){n.headCol=v=>{let M=v>>16,g=v>>8&255,w=v&255,f=(M+g+w)/3;return Math.max(M,g,w)-Math.min(M,g,w)<26&&f>46&&f<182?f>150?7106170:f>120?3421503:2368814:v};let{p:t,A:i,g:s,I:r,H:a,L:o,R:c,live:h}=e,l=2105644,d=3027006,m=11542058,x=8262688,b=15251514;e.eyes(13639728,16732256),di(e,l),i(r,[[1.2,5.6,12.6,m,5.1,0,20.6],[1.3,.8,12.6,x,5.3,0,20.6],[1.5,4,3.6,15789284,5.4,0,28],[1.7,2.4,2.2,14209224,5.6,0,25.8],[1.4,2,13,d,5.3,3.8,21],[1.4,2,13,d,5.3,-3.8,21]]);for(let v=0;v<4;v++)t(r,.8,1,1,b,6.1,1.4,24-v*2.6);i(r,[[1.4,11,1.2,b,6,0,30],[1.8,2.6,2.6,b,6.6,0,29.6],[.6,1.4,1.4,13639728,7.6,0,29.6,1]]),An(e,v=>i(v,[[6,5.4,9,2500660,0,0,-5],[8.4,6.2,3,1052696,1.2,0,-11.6],[2,5,1,3816522,4.6,0,-10.4]]));for(let v of[1,-1]){let M=s(r,-1,v*10,29,v*-.42,0,v*-.22);i(M,[[12,1.5,9,l,0,0,3.4],[10.6,.8,8,m,.4,v*-1.1,3.6],[6,1.5,4,l,-2.6,0,9],[5,.8,3.4,m,-2.4,v*-1.1,8.8],[2,1.8,3,l,5.4,0,6.6]])}i(r,[[1.5,20,9,l,-10.2,0,33],[.8,18.6,8,m,-9.2,0,33]]),e.cape(r,{x:-8.4,z:30,len:27,w:22,w2:31,c:l,c2:1842471,lin:m,folds:1316125,n:6,wrap:6,rag:.8,rest:.05}),on(e,v=>{e.arm(v,l,15789284),i(v,[[5,5,1.4,15789284,0,0,-11.4],[4.8,4.8,1,d,0,0,-10],[.8,1,1,b,2.6,0,-10]])}),e.stance([.45,-1],[-.2,-.35]);let S=e.grip(c,{x:2,carry:[-1.12,-.36,0],strike:"blade",reach:33}),p=2892352,y=4864112;i(S,[[1.9,1.9,6,3811920,0,0,2],[2.6,2.6,1.8,y,0,0,5.6],[2.2,9,1.6,y,0,0,-1.6],[2,2,3,y,0,4.4,-3],[2,2,3,y,0,-4.4,-3],[1.5,4,25,p,0,0,-15],[1.7,1,24,11029232,0,.2,-14.6,1],[1.5,3,3.4,p,0,0,-29],[1.5,1.6,3,y,0,0,-32],[1.5,2,2,p,0,2.6,-9],[1.5,2,2,p,0,-2.6,-14],[1.5,2,2,p,0,2.6,-20],[1.3,.7,25,8022184,.1,-2,-15]]);{let v=[[0,0],[16,24],[44,37],[64,13],[54,-8],[46,-2],[38,-16],[28,-8],[18,-20],[10,-10]],M=.72,g=1.9,w=22,f=(A,E)=>{let T=!1;for(let R=0,L=9;R<10;L=R++){let[C,D]=v[R],[F,O]=v[L];D>E!=O>E&&A<(F-C)*(E-D)/(O-D)+C&&(T=!T)}return T},u=(A,E)=>[[44,37],[64,13],[38,-16],[18,-20]].some(([T,R])=>{let L=Math.max(0,Math.min(1,(A*T+E*R)/(T*T+R*R)));return Math.hypot(A-T*L,E-R*L)<2.4}),_=[1,-1].map(A=>{let E=s(r,-9.4,A*3,28),T=s(E,0,A*w,0);for(let R=-15;R<28;R+=g){let L=null,C=()=>{if(!L)return;let D=L.n*g,F=L.y>=w;t(F?T:E,L.c===1?1.7:1,D+.1,g+.1,L.c===1?10099248:R<-2?4657182:3082259,0,A*(L.y+D/2-(F?w:0)),R),L=null};for(let D=1;D<48;D+=g){let F=(D+g/2)/M,O=R/M,z=f(F,O),N=z&&u(F,O)?1:0;L&&(!z||N!==L.c||L.y<w&&D>=w)&&C(),z&&(L?L.n++:L={y:D,n:1,c:N})}C()}return E.visible=!1,{a:E,b:T,s:A}});h.push((A,E)=>_.forEach(T=>{if(T.a.visible=!!A.bat,!A.bat)return;let R=A.still?.2:Math.sin(E*9),L=A.still?0:Math.sin(E*9-.9);T.a.rotation.set(T.s*(.12+R*.42),0,T.s*(.34-R*.12)),T.b.rotation.set(T.s*(-.1+L*.5),0,T.s*.22)}))}e.motes(o,18,(v,M,g)=>{let w=e.fr(M*.7+v/18),f=v*2.4+M*1.6;g.x=3+Math.cos(f)*(1+w*3.4),g.y=Math.sin(f)*(1+w*3.4),g.z=-17.5-w*15,g.s=3.2*(1-w)+.5,g.c=w<.25?10115808:v%3?2759228:4861040})},Puppeteer(n,e){let{p:t,A:i,g:s,I:r,H:a,L:o,R:c,aura:h,live:l}=e,d=3419188,m=2367272,x=4997192,b=10506456,S=13668607,p=3815492;e.eyes(10506456,12615920),di(e,d),i(r,[[1.2,5.4,13,5913644,5.2,0,20],[1.4,3.6,3.4,9058976,5.8,0,27],[1.6,2,2.4,S,6,0,25.2]]);for(let _=0;_<4;_++)t(r,.8,1,1,15245376,6,0,23-_*2.2);for(let _ of[1,-1])i(r,[[1.8,2.6,13,x,5.4,_*4,21],[2,4,3.4,x,5.2,_*4.6,27.6]]);let y=[1,-1].map(_=>{let A=s(r,-1,_*4.4,14,0,0,0);return i(A,[[11,6.4,7,d,-.2,_*.9,-3.2],[9,6.2,5,m,-1.6,_*1,-8.6],[2.2,5,3,d,-5,_*1,-12],[.8,1.4,9,x,5.6,_*-2,-4.4]]),A});l.push((_,A)=>y.forEach((E,T)=>{let R=T?n.legR:n.legL;E.rotation.y=Math.max(-.12,R.rotation.y*.5)+n.flow*.14+Math.sin(A*2+T)*.02,E.rotation.x=-(n.swS||0)*.3})),An(e,_=>i(_,[[5.9,5.3,9,3159624,0,0,-5],[8.2,6,2.8,1315868,1.2,0,-11.6]])),on(e,_=>{e.arm(_,d,15789284),i(_,[[5.4,5.4,2.4,x,0,0,-9.6],[4.6,4.6,1,15789284,0,0,-11.4]])});let v=s(a,-1.4,0,17,.05,-.06,0);i(v,[[26,27,1.8,p,0,0,0],[27,24,1.2,2894388,0,0,-.6],[17,17.6,13,p,0,0,7],[17.6,18.2,3.2,9058976,0,0,2.4],[18.2,18.8,1.2,p,0,0,13.4],[1,3,10,5657702,8.7,4,8]]),e.stance([1.28,-.42],[-1.28,-.42]);let M=8017464,g=[1,-1].map(_=>{let A=e.grip(_>0?o:c,{up:1,x:0,z:-15.4,strike:"keep",carry:[0,0,_*.3]});i(A,[[9,1.2,1.2,M,0,0,-1],[1.2,8,1.2,M,0,0,-1.2],[1.6,1.6,1.6,14263872,0,0,-1]]);let E=s(h,0,0,0),T=s(E,0,0,0),R=2499630;e.pix(T,[" KKKKK ","KKKKKKK","KWKKKWK","KWKKKWK","KKKKKKK","KWKWKWK"," KWWWK "],{K:R,W:[16047359,1]},{k:1.15,d:6.4,x:0,z:13.4}),i(T,[[4,5,6,3420220,0,0,6],[.6,1.4,4,b,2.2,0,6.6,1]]);let L=[[0,3.4,8.4],[0,-3.4,8.4],[0,1.5,3],[0,-1.5,3]].map(([C,D,F],O)=>{let z=s(T,C,D,F);return i(z,[[1.7,1.7,O<2?5.4:4.6,R,0,0,-2.2],[2.2,2.2,1.6,O<2?R:1315868,.3,0,O<2?-5.4:-4.8]]),z});return{s:_,bar:A,q:E,bo:T,li:L}}),w=e.ropes(8,12611839,1),f=e.v3(0,0,0),u=e.v3(0,0,0);l.push((_,A)=>g.forEach((E,T)=>{e.at(E.bar,0,0,-1.6,f);let R=Math.max(1,f.z-31),L=A*2.6+T*1.9;E.q.position.set(f.x+3+n.burst*17,f.y+E.s*1.5*(1-n.burst),R+Math.abs(Math.sin(L))*2.4+n.burst*9),E.q.rotation.z=Math.sin(L*.5)*.4,E.bo.rotation.x=Math.sin(L)*.12,E.li[0].rotation.x=1.5+Math.sin(L)*.7,E.li[1].rotation.x=-1.5+Math.sin(L+1)*.7,E.li[2].rotation.y=Math.sin(L)*.8,E.li[3].rotation.y=-Math.sin(L)*.8,E.q.visible=E.bar.visible,[[0,0,17,0,0],[0,0,9,4,0],[0,0,9,-4,1],[0,0,3,0,2]].forEach((C,D)=>{e.at(E.bar,D===0?4:D===3?-4:0,D===1?3.6:D===2?-3.6:0,-1.6,f),D===0?e.at(E.bo,0,0,17.4,u):D===3?e.at(E.li[2],0,0,-2,u):e.at(E.li[D-1],0,0,-5,u),E.bar.visible?w.set(T*4+D,f,u,.5):w.set(T*4+D,f,f,.01)})}))},"Void Empress"(n,e){let{p:t,A:i,g:s,I:r,H:a,L:o,R:c,aura:h,live:l}=e,d=3420234,m=2367802,x=5393522,b=10123984,S=1578e4;e.eyes(10506456,12615920),i(r,[[8.6,11.4,9,d,0,0,23.4],[7.6,9.4,5,m,0,0,17],[1.2,6,4,S,4,0,27.4],[1.4,9.4,1.2,b,4.2,0,25],[1.2,1,8,b,4.4,0,20.6],[1.2,1.2,6,x,4.2,3,20.6],[1.2,1.2,6,x,4.2,-3,20.6],[8.6,10.4,1.4,b,0,0,14.6]]),e.robe({c:d,d:m,e:x,z:14.4,len:13.8,a:[9.6,12],b:[20,25],n:4,f:4472418,fw:5,fe:b,hem:6970520});for(let g of[1,-1]){let w=s(r,0,g*7.6,27.6);for(let f=0;f<5;f++)t(w,2.2,1.6,7.4-f*.7,f%2?6977704:5002884,3.4-f*2.2,g*(1.4+f*.2),2.6,0,g*-(.62+f*.08),(f-2)*.16);for(let f=0;f<4;f++)t(w,2,1.4,5,f%2?5002884:8293564,2.6-f*2,g*3.6,1,0,g*-1.05)}on(e,g=>{e.arm(g,d,S),i(g,[[4.8,4.8,1,b,0,0,-11.4],[4.7,1.2,9,x,0,0,-6]])});let p=s(a,-.4,0,16.4),y=8027796,v=11054276;i(p,[[20.6,21,2.6,y,0,0,0],[21,21.4,.9,v,0,0,1.2],[1.4,3.4,3.6,13648064,10.6,0,.8,1],[1.6,1.4,1.6,16761076,10.9,0,1.4,1]]);for(let[g,w,f,u]of[[9.6,0,13,2.6],[9,4.8,9.6,2.2],[9,-4.8,9.6,2.2],[7,9,11,2.2],[7,-9,11,2.2],[0,10,8,2.2],[0,-10,8,2.2],[-8,8,9,2.2],[-8,-8,9,2.2],[-10,0,9,2.4]])i(p,[[u,u,f*.55,y,g,w,1.2+f*.27],[u*.66,u*.66,f*.36,v,g*1.02,w*1.02,1.2+f*.7],[u*.36,u*.36,f*.2,15001848,g*1.04,w*1.04,1.2+f*.95]]);e.stance([.62,-1.02],[-.62,-1.02]);let M=[[3,23,38,1],[3,-23,38,1],[6,19,13,.68],[6,-19,13,.68]].map(([g,w,f,u],_)=>{let A=s(h,g,w,f),E=s(A,0,0,0);return Hi(e,E,2.4*u,8005856,0,0,0,1),Hi(e,E,1.2*u,14723327,0,0,.2*u,1),e.flame(A,0,0,-2.2*u,{n:22,r:3.8*u,h:22*u,s:2.6*u,sp:1.5+_*.13,cols:[14192895,11821311,9451760,7085776,4853920,2754664]}),e.flame(A,0,0,-1.2*u,{n:9,r:1.6*u,h:11*u,s:1.9*u,sp:2.3,cols:[16047359,13668607,11030776]}),e.motes(A,8,(T,R,L)=>{let C=e.fr(R*(.45+T*.04)+T/8+_*.3),D=T*2.4+_;L.x=Math.cos(D)*(2+C*6)*u,L.y=Math.sin(D)*(2+C*6)*u+Math.sin(R*5+T)*1.6*u,L.z=(8+C*26)*u,L.s=(1.3-C*1)*u+.2,L.c=C<.3?15251711:T%2?10504440:7348440}),{q:A,r:E,x:g,y:w,z:f}});l.push((g,w)=>{let f=g.atk||g.anim==="cast"?1.25:1;M.forEach((u,_)=>{let A=Math.max(n.gather*.8,n.burst*.9);u.q.position.set(e.lerp(u.x,20,A)+n.burst*16,e.lerp(u.y*(.96+.04*f),u.y*.62,A),e.lerp(u.z+Math.sin(w*1.4+_*1.6)*1.8,_<2?30:17,A)),u.q.scale.setScalar(f+Math.sin(w*3+_)*.04+n.burst*.25),u.r.scale.setScalar(1+Math.sin(w*9+_*1.7)*.12)})})},"Plague Doctor"(n,e){n.tone=[.9,.9];let{p:t,A:i,g:s,I:r,H:a,L:o,R:c,live:h}=e,l=4604728,d=3157542,m=6183498,x=14997684,b=3486510,S=4911216;e.eyes(3852378,7399568),di(e,l),i(r,[[1,1.2,13,d,5.2,0,21]]);for(let M=0;M<3;M++)t(r,.8,1.2,1.2,11046992,5.8,1.8,22-M*3);Us(e,l,d,{w:21,q:13.4}),i(r,[[11,17,3,m,0,0,29.6],[14,22,1.2,m,0,0,23.8]]),Xn(e,6965806,14.8,{buckle:12633292}),i(r,[[5,4,6,6965806,2,8.6,11.8],[5.4,4.4,1.6,9069632,2,8.6,14.2],[1,1.6,1.6,14263872,4.8,8.6,12.6],[3,3,3.4,9069632,4.8,5,12]]),e.robe({c:l,d,e:m,z:14,len:9,a:[11.4,14.8],b:[14.4,18.4],n:2,rag:3,f:d,fw:3.4}),An(e,M=>i(M,[[5.8,5.2,6,3420714,0,0,-3.4]])),_l(e,6965806,4862494),on(e,M=>{e.arm(M,l,4862494),i(M,[[5.6,5.6,1.6,d,0,0,-8.4],[5,5,4.4,6965806,0,0,-11],[5.4,5.4,1,9069632,0,0,-9.4]])});for(let M=0;M<9;M++){let g=6.6-M*.62,w=6.2-M*.52,f=10.4+M*1.75,u=6-M*M*.085;if(i(a,[[2.1,g,w,M>6?11048298:M%3===2?13944476:x,f,0,u],[2.1,.7,w+.3,11838586,f,0,u]]),M&&M<8&&M%2)for(let _ of[1,-1])t(a,.8,.5,1,8023114,f,_*(g/2+.1),u-.6)}for(let M of[1,-1])i(a,[[2,6,6,2762786,9.2,M*5,9],[1.6,4,4,3124812,10,M*5,9,1],[1,1.8,1.8,13172692,10.6,M*5+.7,9.6,1],[15,1.2,1.8,4862494,1.6,M*10,8]]);let p=s(a,-.6,0,15.8,.03,-.04,0);i(p,[[27,28,1.8,b,0,0,0],[17.4,18,9.4,b,0,0,5],[18,18.6,2.6,6969922,0,0,2.2],[18,18.6,1,2499615,0,0,9.6],[1.2,3.6,3,14263872,9.2,0,2.4],[1.4,1.8,1.4,6969922,9.4,0,2.4]]),e.stance([.3,-.98],[-.35,-.95]);let y=e.grip(c,{up:1,x:2,z:-15,strike:"blade"});i(y,[[2,2,7,13692120,0,0,1],[2.8,2.8,1,15269872,0,0,4.6],[6.4,6.4,6,3124812,0,0,-5.2,1],[7.4,5,4,S,0,0,-5.4,1],[5,7.4,4,S,0,0,-5.4,1],[5,5,1,11599808,0,0,-2.2,1],[1,1.8,2,15794164,3.6,1.2,-4,1]]),e.motes(y,8,(M,g,w)=>{let f=e.fr(g*.6+M/8);w.x=Math.sin(f*7+M)*1.8,w.y=Math.cos(f*6+M)*2.4,w.z=6+f*12,w.s=2*(1-f)+.4,w.c=M%2?7401616:3124812});let v=e.grip(o,{x:2.4,z:-15.4,carry:[0,1.2,0],strike:"blade"});i(v,[[2.6,2.6,8,12643536,0,0,-2],[2.8,2.8,4.4,3852378,0,0,-3.6,1],[3.4,3.4,1,10134190,0,0,2.2],[1,1,4,10134190,0,0,4.4],[3.2,3.2,1,10134190,0,0,6.4],[1.6,1.6,1.4,10134190,0,0,-6.8],[.7,.7,6,14739184,0,0,-10]])},"Mad Scientist"(n,e){let{p:t,A:i,g:s,I:r,H:a,L:o,R:c,aura:h,live:l}=e,d=14999768,m=12367530,x=3420730,b=5941472,S=11593983,p=15777840,y=12088378,v=9344414;e.eyes(7329535,10151167),di(e,4867408),i(r,[[1.2,4,12,15261904,4.9,0,21.4],[1.4,1.8,9,3824266,5.4,0,21.6],[1.4,2.8,2,3824266,5.4,0,26.6]]);for(let C of[1,-1])i(r,[[11.4,4.4,16.4,d,0,C*5.6,21],[1.6,2.8,9,16052972,5.9,C*3.9,24.6],[1,3,3,m,6,C*5.4,17]]);i(r,[[1.4,14.4,16.4,d,-5.6,0,21]]);let M=[1,-1].map(C=>{let D=s(r,0,C*4.6,13.6);return i(D,[[11.8,5.6,9.4,d,0,C*1,-4.2],[11.9,5.8,1.2,m,0,C*1,-8.4],[1,1,9,m,5.9,C*-1.4,-4.2],[1,3,2.6,m,6,C*1.4,-2]]),D}),g=s(r,-5.4,0,13.6);i(g,[[1.6,9,9.4,d,0,0,-4.2],[1.8,1,9.4,m,-.1,0,-4.2]]),l.push((C,D)=>{M.forEach((F,O)=>{let z=O?n.legR:n.legL;F.rotation.y=z.rotation.y*.45+n.flow*.1,F.rotation.x=(O?-1:1)*(.06+n.flow*.08+Math.sin(D*2+O)*.015)-(n.swS||0)*.25}),g.rotation.y=n.flow*.35+Math.sin(D*1.8)*.03,g.rotation.x=-(n.swS||0)*.3}),An(e,C=>i(C,[[5.9,5.3,9,x,0,0,-5],[8.2,6,2.8,2761760,1.2,0,-11.6]])),on(e,C=>{e.arm(C,d,6965806),i(C,[[5.2,5.2,1.4,m,0,0,-9.6],[4.8,4.8,3.4,6965806,0,0,-11.8]])});for(let[C,D,F,O,z,N,B,V]of[[-2,0,17.4,20,20,4,0,0],[-8.6,0,9,5,21,15,0,0],[2,0,20,8,10,7,0,-.3],[-3,5,21,7,6,9,-.35,-.5],[-3,-5,21,7,6,9,.35,-.5],[-8,0,21,7,8,9,0,-.8],[-9,7,17,6,6,10,-.7,-.7],[-9,-7,17,6,6,10,.7,-.7],[-5,10.6,14,8,5,9,-.8,-.2],[-5,-10.6,14,8,5,9,.8,-.2],[-8,11,8,6,4,8,-1,-.3],[-8,-11,8,6,4,8,1,-.3],[6,5.6,18.6,5,5,5,-.4,.1],[6,-5.6,18.6,5,5,5,.4,.1],[-12,0,13,5,10,9,0,-1]])t(a,O,z,N,(Math.abs(D)+F|0)%3?v:11844290,C,D,F,0,B,V);for(let C of[1,-1])i(a,[[2,5.8,5.8,4864552,9.4,C*4.4,7],[1.4,4,4,b,10.4,C*4.4,7,1],[1,1.4,1.6,15794175,10.9,C*4.4+.8,8,1]]);i(a,[[1.4,3,1.2,4864552,10,0,7]]),i(r,[[5,13,12,5591116,-9,0,22],[1,11,3,3814964,-11.6,0,19],[.8,2,1.6,16732224,-11.9,3,19.2,1],[.8,2,1.6,5308272,-11.9,-3,19.2,1]]);for(let C of[1,-1]){for(let D=0;D<4;D++)t(r,4.4,4.4,1.2,D%2?y:14193740,-9.4,C*4.6,29+D*1.7);i(r,[[2,2,9,3814964,-9.4,C*4.6,31]]),Hi(e,r,2.6,S,-9.4,C*4.6,38,1)}e.stance([-.52,-1.1,0],[-.16,-1.02,0]);let w=e.grip(c,{up:1,strike:"blade",x:2,z:-13,carry:[-.5,-1.42,0],reach:24});i(w,[[4.4,4,11,b,0,0,-4],[4.8,2.4,12,3828376,.2,0,-3],[2.6,2.8,5,6965806,-3.2,0,1],[3.4,3.4,4,3817032,0,0,4],[2.8,2.8,12,6975608,0,0,-14],[1.4,1.4,8,S,2.4,0,-5,1]]);for(let C=0;C<4;C++)t(w,5.4,5.4,1.5,p,0,0,-10.6-C*2.5);i(w,[[4,4,2,16773280,0,0,-20.6,1],[2.4,2.4,2,16777215,0,0,-22,1]]),e.motes(w,8,(C,D,F)=>{let O=1+n.gather*.8+n.burst*3.4,z=e.fr(D*(3.2+n.gather*3)+C/8),N=C*2.4;F.x=Math.cos(N)*z*4.4*O,F.y=Math.sin(N)*z*4.4*O,F.z=-22.6-z*3*O,F.s=1.5*(1-z)*O,F.c=C%2?16769120:16775376});let f=e.ropes(22,9100543,1),u=e.ropes(7,2763828,0),_=e.v3(0,0,0),A=e.v3(0,0,0),E=e.v3(0,0,0),T=[e.v3(0,0,0),e.v3(0,0,0)],R=[[-9.4,4.6,38],[-9.4,-4.6,38]],L=(C,D,F,O,z,N,B)=>{T[0].copy(F);for(let V=0;V<D;V++){let K=(V+1)/D,Z=Math.floor(z*14)+V*7+N*31,G=V===D-1?0:B;T[1].copy(F).lerp(O,K),T[1].x+=(e.rnd(Z)-.5)*G,T[1].y+=(e.rnd(Z+5)-.5)*G,T[1].z+=(e.rnd(Z+9)-.5)*G,f.set(C+V,T[0],T[1],.8),T[0].copy(T[1])}};l.push((C,D)=>{let F=Math.floor(D*14),O=z=>e.rnd(F+z*17)>.25;e.at(r,...R[0],_),e.at(r,...R[1],A),L(0,6,_,A,D,0,5);for(let z=0;z<2;z++){e.at(r,...R[z],_);let N=Math.floor(D*5)+z*9;if(E.set(_.x+(e.rnd(N)-.3)*12,_.y+(z?-1:1)*(8+e.rnd(N+3)*9),_.z-6+e.rnd(N+6)*16),O(z))L(6+z*8,8,_,E,D,z+1,5);else for(let B=0;B<8;B++)f.set(6+z*8+B,_,_,.01)}if(e.at(r,-7,-6.6,18,_),e.at(w,0,0,5.4,A),w.visible){T[0].copy(_);for(let z=0;z<7;z++){let N=(z+1)/7;T[1].copy(_).lerp(A,N),T[1].z-=Math.sin(N*Math.PI)*6,T[1].y-=Math.sin(N*Math.PI)*7,u.set(z,T[0],T[1],1.3),T[0].copy(T[1])}}else for(let z=0;z<7;z++)u.set(z,_,_,.01)})},"Demon Knight"(n,e){let{p:t,A:i,g:s,I:r,H:a,L:o,R:c,live:h}=e,l=3947076,d=5591646,m=2499628,x=16742944,b=16760912,S=11035182;e.eyes(16747050,16760928);for(let[v,M]of[[o,10.6],[c,-10.6]])v.position.y=M;i(r,[[10.6,15,15,l,0,0,21],[2,13,7.6,d,5.2,0,24.4],[2.4,1,7.6,S,5.4,0,24.4],[1.6,10,1,S,5.8,0,20.6],[1.8,.8,4,x,6.4,3.6,25,1,.4],[1.8,.8,3,x,6.4,4.8,23,1,-.6],[1.8,.8,5,x,6.4,-4,24.4,1,-.35],[1.8,.8,3,b,6.5,-3,22.6,1,.7],[1.8,9,2.2,d,4.8,0,18.4],[1.8,8,2.2,m,4.8,0,16]]),i(r,[[1.8,13,10,d,-5.4,0,23.6],[2,1,7,x,-5.6,0,24,1,.2],[2,.8,4,x,-5.6,3,22,1,-.5]]),Xn(e,m,13.8,{w:16,buckle:S}),i(r,[[1.2,2,1.6,x,6.6,0,13.8,1]]);for(let v of[1,-1]){let M=s(r,0,v*5,12.6);i(M,[[11.6,6,4.6,d,0,v*1,-2],[11.8,6.2,1,S,0,v*1,-4.4],[10.6,5.4,3,l,0,v*1,-5.8]]),h.push(()=>{M.rotation.y=(v>0?n.legL:n.legR).rotation.y*.55,M.rotation.x=v*.06})}let p=s(r,6.4,0,12.6);i(p,[[1.2,4.6,8,6036504,0,0,-4],[1.3,2,2.4,6036504,0,0,-8.6]]),h.push(()=>{p.rotation.y=-Math.abs(n.legL.rotation.y)*.6}),An(e,v=>i(v,[[7,6.4,5,l,.2,0,-3],[8,5.4,3.8,d,.8,0,-6.2],[8.4,2,2,S,1,0,-6.2],[7,6.4,4,l,.2,0,-9.2],[7.4,.8,3,x,.4,1.4,-9.2,1],[9.2,7,3,d,1.2,0,-11.6],[9.4,7.2,.8,S,1.2,0,-12.7]])),on(e,(v,M)=>{e.arm(v,m,d,{w:5}),i(v,[[6.4,6.4,5,l,0,0,-8.8],[6.8,6.8,1,S,0,0,-6.6],[6.8,6.8,1,S,0,0,-11],[.8,1,4,x,3.4,.8,-8.8,1],[11,10.4,4.6,d,0,M*1.6,0],[9.6,9,2.4,l,0,M*1.8,3],[6.4,6,1.6,d,0,M*2,4.8],[11.4,10.8,1.2,S,0,M*1.6,-2.4],[1,.9,4.4,x,5.4,M*1.6,1,1,M*.5],[1,.9,3,b,5.5,M*3.4,.4,1,M*-.5]]),e.flame(v,-.6,M*2.4,5,{n:16,r:4.2,h:13,s:3.6,dy:M*.12})});for(let v of[1,-1]){let M=s(a,-.6,v*10.2,12,v*-.95,0,0);for(let g=0;g<7;g++){let w=5.4-g*.66;t(M,w,w,3.8,g<2?6964784:g<5?10120262:14203020,0,0,1.6),g<6&&t(M,w+.4,w+.4,.6,5913126,0,0,3),M=s(M,0,0,3.2,v*(g<1?-.1:g<4?.42:.06),-.03,0)}}i(a,[[2,20.8,1.4,S,9.4,0,13.4],[2,1.4,9,S,10,0,15.6]]),e.stance([.2,-.25],[-.25,-.4]);let y=e.grip(c,{x:2,carry:[-1.1,-.4,0],strike:"blade",reach:31});i(y,[[2.2,2.2,7,4862494,0,0,2.4],[3.2,3.2,2,S,0,0,6.6],[2.6,11,2,d,0,0,-1.8],[2.8,2,3.4,S,0,5.4,-2.4],[2.8,2,3.4,S,0,-5.4,-2.4],[1.8,5,24,15751704,0,0,-14.6,1],[2,2.6,24,16756800,0,0,-14.2,1],[2.1,1,20,16773296,0,0,-13,1],[1.8,3.4,3,16747050,0,0,-27.6,1],[1.8,1.6,2.6,16765040,0,0,-30,1]]),e.motes(y,22,(v,M,g)=>{let w=e.fr(M*1.6+v/22+e.rnd(v)*.3),f=-4-e.rnd(v+3)*24;g.x=Math.sin(v*3+M*4)*1.2,g.y=2+w*7,g.z=f-w*2,g.s=3.2*(1-w)*(.5+e.rnd(v+8)*.6)+.3,g.c=w<.3?16769152:w<.65?16748592:14170648})},"Gravity Weaver"(n,e){n.tone=[.82,.8];let{p:t,A:i,g:s,I:r,L:a,R:o,aura:c,live:h}=e,l=4600418,d=3022918,m=6703758,x=10510576,b=14729471,S=14198920;e.eyes(11563263,13672703),n.clear(n.legL,n.legR),di(e,l),i(r,[[1,4.6,14,d,5.1,0,21],[1.2,.8,14,x,5.4,2.6,21,1],[1.2,.8,14,x,5.4,-2.6,21,1],[1.8,3,3,15259903,6.2,0,24.6,1],[1.6,4.4,1.2,14263872,6,0,27],[1.6,1.4,3,14263872,6.1,0,27.6]]),Us(e,5586296,m,{w:22,q:13.4}),Xn(e,9075352,15.2),e.robe({c:l,d,e:m,z:15,len:17,a:[11.4,14.8],b:[17,23],n:4,f:d,fw:5,fe:x,feg:1,hem:m,rag:2.4}),e.hood(l,m,{d}),on(e,v=>{e.arm(v,l,S),e.sleeve(v,l,{w:9.4,e:x,g:1}),i(v,[[7,7,3,d,0,0,-9]])}),e.stance([.72,-1.02],[-.72,-1.02]);let p=[];for(let v=0;v<8;v++){let M=s(c,0,0,0),g=1.6+e.rnd(v+2)*2.8;i(M,[[g*1.3,g,g,8022648,0,0,0],[g,g*1.3,g*.7,6049374,0,0,-.2],[g*.8,g*.8,g*1.3,9338506,0,0,0]]),p.push({q:M,a:v*.785,r:21+e.rnd(v)*6,z:8+e.rnd(v+7)*42})}let y=[[4,25,38,14718010,16760928,10510576,-.5],[4,-25,38,5929688,10537215,14708896,.45]].map(([v,M,g,w,f,u,_])=>{let A=s(c,v,M,g,_,0,0),E=s(A,0,0,0,0,.42,0);Hi(e,A,3,w,0,0,0,1),i(A,[[1,2,2,f,2.8,.6,1,1]]);for(let T=0;T<22;T++){let R=T*Math.PI/11;t(E,1.2,2.7,1.2,T%5?u:16777215,Math.sin(R)*4.6,Math.cos(R)*8.6,0,1,0,0,Math.atan2(-Math.sin(R)*8.6,-Math.cos(R)*4.6)+Math.PI/2)}return{q:A,o:E,y:M,z:g,k:_}});h.push((v,M)=>{!v.dead&&!(v.dash>=0)&&(n.root.position.z+=(5+Math.sin(M*1.8)*1.4)*(v.size||1.55)),p.forEach((g,w)=>{let f=g.a+M*.35+n.gather*1.2,u=n.burst,_=n.gather*(1-u);g.q.position.set(Math.cos(f)*g.r*(.7-.3*_)*(1-u*.5)+u*34+_*10,Math.sin(f)*g.r*(1-.5*Math.max(_,u)),e.lerp(e.lerp(g.z+Math.sin(M*1.1+w)*2.4,60+w%3*4,_),30+w%4*3,u)),g.q.rotation.set(M*.6+w,M*.4+w,0)}),y.forEach((g,w)=>{g.q.position.z=g.z+Math.sin(M*1.3+w*2)*1.8,g.q.rotation.x=g.k+Math.sin(M*.7+w)*.1,g.o.rotation.x=Math.sin(M*.9+w)*.18})}),e.motes(c,12,(v,M,g)=>{let w=e.fr(M*.4+v/12),f=v*2.4+M*.6;g.x=Math.cos(f)*(6+v%3*3),g.y=Math.sin(f)*(8+v%4*3),g.z=-4+w*16,g.s=1.6*(1-w)+.3,g.c=v%3?x:b})},"Mecha Tyrant"(n,e){n.tone=[.64,.62];let{p:t,A:i,g:s,I:r,H:a,L:o,R:c,live:h}=e,l=10131084,d=7105124,m=10115636,x=3948100,b=16725028,S=16752768;e.eyes(16719904,16732224),n.clear(o,c,n.legL,n.legR),o.position.set(0,14,28),c.position.set(0,-14,28),n.legL.position.y=5.2,n.legR.position.y=-5.2,i(r,[[13,20,10,l,0,0,25],[13.6,1,10.4,d,0,0,25],[2,8,7.6,l,6.6,5.2,25.6],[2,8,7.6,l,6.6,-5.2,25.6],[2.3,2.6,2.2,m,6.7,6,23.4],[2.3,1.6,3,m,6.7,-7,27],[2.3,1,1,x,6.8,2.4,28.4],[2.3,1,1,x,6.8,-2.4,28.4],[10,12,7,x,0,0,17.6],[12,15.6,4,l,0,0,13.2],[12.4,4,2.4,m,0,4.6,12.6],[14,11,3,d,0,0,30.6]]);for(let y=0;y<4;y++)t(r,1.2,8.6-y*1,1.1,y%2?S:b,5.2,0,20.8-y*1.8,1);Hi(e,r,2.6,b,6.4,0,24.4,1),i(r,[[1.8,6.6,1,x,7.4,0,27.4],[1.8,6.6,1,x,7.4,0,21.4],[1.8,1,6.6,x,7.4,3.2,24.4],[1.8,1,6.6,x,7.4,-3.2,24.4]]);for(let y of[1,-1])i(r,[[2,2,8,12104874,1,y*6.6,18],[2.8,2.8,3,x,1,y*6.6,20.4]]);i(r,[[4.6,4.6,12,d,-5.6,8,35],[5.4,5.4,2,x,-5.6,8,41],[5,5,1.2,m,-5.6,8,36],[9,14,9,d,-8.6,0,25],[1,10,1,b,-13.2,0,27,1],[1,10,1,b,-13.2,0,24.6,1]]),e.motes(r,10,(y,v,M)=>{let g=e.fr(v*.6+y/10);M.x=-5.6-g*8+Math.sin(y*2+v)*1.4,M.y=8+Math.cos(y*3)*2*g,M.z=42+g*15,M.s=2+g*3.4*(1-g*.6),g>.8&&(M.s*=(1-g)*5),M.c=y%2?6052440:7828590}),i(a,[[2,16,3,d,9.4,0,11.6],[3,14,4,8289398,8.8,0,1.6],[1.4,10,1,x,10.6,0,2.2],[3.4,5,5,x,8.2,-4.4,7.2],[1.6,3.4,3.4,b,10.2,-4.4,7.2,1],[4,2,6,d,0,10.8,7],[4,2,6,d,0,-10.8,7],[1.2,1.2,7,x,-4,9.6,20],[1.8,1.8,1.8,b,-4,9.6,24,1]]),i(o,[[14,12,10,l,0,2.4,1.4],[11,9,2.4,l,0,2.6,7.4],[14.6,12.6,1.6,d,0,2.4,-3],[14.4,5,3.4,m,0,4,4],[2,2,5,d,3,5,9.6],[2,2,4,d,-3,5,9],[14.4,1.2,10,d,0,-1,1.4],[6,6,5,x,0,1.4,-6],[2,2,6,12104874,3.4,1.4,-6],[11,11,9,l,.6,1.8,-13.4],[11.6,11.6,1.6,m,.6,1.8,-9.8],[10.6,10.8,7,d,1.2,1.8,-20.6],[1,9.6,1,x,6.7,1.8,-19]]);for(let y=0;y<4;y++)t(o,3,2.2,4.4,l,6,-2.2+y*2.7,-22);i(o,[[4,3,4,l,3,-4.4,-19.4]]),i(c,[[12,10.6,9,l,0,-1.8,1],[9,8,2,l,0,-2,6.4],[12.6,11.2,1.4,d,0,-1.8,-3],[12.4,4,2.6,m,0,-3,-1],[1.8,1.8,5,13157562,2,-3,9],[1.8,1.8,4,13157562,-2,-4,8.4],[5.4,5.4,6,x,0,-1.2,-6],[1.8,1.8,6,12104874,-3,-1.2,-6],[8.6,8.6,6.4,l,0,-1.2,-11.6],[9,9,1.2,m,0,-1.2,-9.4],[6.4,6.4,3,x,.4,-1.2,-15.6]]),Hi(e,c,2.8,b,2.2,-1.2,-17,1);let p=[1,-1].map(y=>{let v=s(c,1,-1.2+y*3.6,-16);return i(v,[[3.6,2.8,5,d,0,y*1.4,-2],[3.2,2.6,5,l,.4,y*2.6,-6.4],[2.8,2.4,4,l,.8,y*1.4,-10],[2.2,2,3,14210250,1,y*-.6,-12.4]]),v});p.push((y=>(i(y,[[3,3,5,d,1.6,0,-2],[2.6,2.8,4,l,2.6,0,-6],[2.2,2,3,14210250,1.6,0,-9]]),y))(s(c,3.6,-1.2,-16))),h.push((y,v)=>{let M=y.anim==="attack"?.5-Math.sin(Math.min(1,y.q||0)*Math.PI)*.75:Math.sin(v*1.6)*.12+.1;p[0].rotation.x=M,p[1].rotation.x=-M,p[2].rotation.y=-M}),An(e,(y,v)=>i(y,[[9,8,5.4,l,0,0,-2],[6,5.4,2.4,x,0,0,-5.6],[2,2,5,12104874,-3.6,0,-6],[10,8.4,5.6,l,0,0,-8.8],[10.4,3.4,2.4,m,0,v*2,-8],[10.2,1,5.6,d,0,0,-8.8],[12.4,9.6,3,d,1.4,0,-11.8],[3,9.8,1.6,l,6.6,0,-11.6]])),e.stance([.2,-.18],[-.22,-.4])},"Chrono Thief"(n,e){n.tone=[.85,.82];let{p:t,A:i,g:s,I:r,H:a,L:o,R:c,aura:h,live:l}=e,d=3290174,m=2237484,x=4737880,b=16765024,S=16051416;e.eyes(3852378,7401632),di(e,d),i(r,[[1,1.2,13,m,5.1,0,21],[2,15,3.4,m,3.4,0,29]]);for(let g=0;g<7;g++)t(r,1.4,2.6,2.8,6965806,5.4,-5.4+g*1.8,27.4-g*1.9,0,.78),g<4&&t(r,1.4,2.6,2.8,6965806,5.4,5.4-g*1.8,27.4-g*1.9,0,-.78);i(r,[[1.8,3.6,3.6,14263872,6.1,.2,21.4],[1.9,1.8,1.8,m,6.3,.2,21.4],[1.8,2.6,2.6,14263872,6,5,26.6]]),Xn(e,6965806,14.4,{buckle:14263872}),i(r,[[3,3.6,4,6965806,5,-5,13],[3.2,3.8,1.2,9069632,5,-5,14.8],[3,3.6,4,6965806,-1,7.6,12.6],[2,2.6,2.6,14263872,6,5,12.4],[1.4,1.4,1.4,S,7.2,5,12.4]]),An(e,g=>i(g,[[6,5.4,6,2763830,0,0,-3.4],[6.2,5.6,1,4862494,0,0,-4]])),_l(e,6965806,4862494,{h:5.6}),on(e,(g,w)=>{e.arm(g,d,6965806),i(g,[[5.6,5.6,2.6,x,0,0,-1.4]])}),i(o,[[6.6,6.6,6.4,14263872,0,0,-9.4],[7,7,1.2,11041320,0,0,-6.6],[7,7,1.2,11041320,0,0,-12],[1.2,3.4,3.4,7329535,3.6,0,-9.4,1],[1.4,1.2,1.2,15794175,3.8,.7,-8.6,1],[5.2,5.2,3.4,14263872,.2,0,-13.8],[3.4,1.6,3.4,15779944,0,3.8,-9.4],[2,2,2,11041320,-3.6,0,-9.4]]),i(c,[[5.4,5.4,4,4862494,0,0,-10],[5.7,5.7,1,14263872,0,0,-8.2]]);for(let g of[1,-1])i(a,[[2,5.8,5.8,9071156,9.6,g*4.4,7],[1.4,4,4,3124842,10.6,g*4.4,7,1],[1,1.6,1.6,13696992,11.1,g*4.4+.8,8,1],[14,1.2,2,4862494,2,g*10.2,7]]);i(a,[[1.4,20.4,6,2369070,9.7,0,1.6]]);let p=s(r,-9.4,11.4,33,0,0,0);bl(e,p,8.6,3,11041320,0,0,0),bl(e,p,7.6,3.6,14263872,0,0,0),bl(e,p,6,4.2,S,0,0,0);for(let g=0;g<12;g++){let w=g*Math.PI/6;t(p,4.6,g%3?.7:1.1,g%3?.7:1.4,3812380,0,Math.sin(w)*4.9,Math.cos(w)*4.9)}i(p,[[2,3,2.4,14263872,0,0,9.8],[1.4,4.4,1.2,14263872,0,0,11.4],[6,3,3,4862494,3,-4,-6]]);let y=[[1.2,3.2],[.8,4.6]].map(([g,w],f)=>{let u=s(p,0,0,0);return i(u,[[4.9+f*.3,g,w,2102284,0,0,w/2]]),u});i(p,[[5.6,1.4,1.4,11041320,0,0,0]]),e.stance([.15,-.3],[-.35,-1.15]);let v=e.grip(c,{strike:"keep",up:1,x:2,z:-15}),M=s(v,0,0,0);i(M,[[8.6,8.6,1.6,14263872,0,0,-7.4],[7,7,1,11041320,0,0,-6.2],[8.6,8.6,1.6,14263872,0,0,7.4],[7,7,1,11041320,0,0,6.2],[5.6,5.6,2.2,14218495,0,0,4.6],[4,4,1.8,14218495,0,0,2.6],[2,2,1.6,b,0,0,0,1],[4,4,1.8,b,0,0,-2.6,1],[5.6,5.6,2.2,b,0,0,-4.6,1],[3,3,1.4,16774336,0,0,2,1]]);for(let[g,w]of[[1,1],[1,-1],[-1,1],[-1,-1]])t(M,1,1,13,13146680,g*3.5,w*3.5,0);e.motes(v,12,(g,w,f)=>{let u=w*1.5+g*.524,_=e.fr(w*.4+g/12);f.x=Math.cos(u)*7.4,f.y=Math.sin(u)*7.4,f.z=2+_*22,f.s=1.5*(1-_)+.3,f.c=g%3?b:16774336}),l.push((g,w)=>{y[0].rotation.x=-w*.35,y[1].rotation.x=-w*2.1;let f=e.fr(w/6),u=f>.86?(f-.86)/.14:0;M.position.set(1+n.burst*9,0,12.6+Math.sin(w*2)*1+n.gather*3),M.scale.setScalar(1+n.gather*.2+n.burst*.3);let _=g.act==="hit"?Math.min(1,(g.u||0)/.6):u;M.rotation.set(0,_*_*(3-2*_)*Math.PI,w*.5+n.gather*2)})},"Swarm Queen"(n,e){n.tone=[.62,.6];let{p:t,A:i,g:s,I:r,H:a,L:o,R:c,aura:h,live:l}=e,d=9067572,m=5912604,x=15253546,b=13145660,S=4876836,p=11591744;e.eyes(7331936,9105520),n.clear(o,c,n.legL,n.legR),n.veilO=.72,i(r,[[9,11.4,9,d,0,0,23.6],[10.4,14,4.6,b,0,0,27.6],[11,12,2,14725216,0,0,29.8],[1.4,7,5,b,4.8,0,24],[1.2,4.4,1.2,x,5,0,20.6],[1.2,4,1.2,m,5,0,19.2],[5.6,6.4,5,m,0,0,17.4],[8.6,10,4,d,0,0,14]]);for(let _=0;_<6;_++)t(r,2,2,2.4,_%2?b:14725216,5.4,-6+_*2.4,25.6);let y=s(r,-3,2,14,0,.62,-.2);[[8,8.6,3.2,x],[10.4,11,3.2,S],[12,12.6,3.4,x],[12,12.4,3.4,S],[10.4,10.6,3.2,x],[7.6,7.6,3,S],[4.4,4.4,3,x],[1.6,1.6,4,2759696]].forEach(([_,A,E,T],R)=>{t(y,_,A,E+.3,T,-R*.5,0,-1.6-R*3.1),R>0&&R<6&&t(y,_+.4,A*.4,1,R%2?p:16773280,-R*.5,0,-1-R*3.1)}),l.push((_,A)=>{y.rotation.y=.62+Math.sin(A*2.2)*.07+n.flow*.2,y.rotation.z=-.2+Math.sin(A*1.3)*.08});let v=[];for(let _ of[1,-1]){let A=s(r,-5.4,_*3.4,28),E=s(r,-5.4,_*3.4,22);[[1,4],[4,5.6],[8,7.4],[12,8.6],[16,9],[20,8.4],[24,6.6],[27,4]].forEach(([R,L])=>e.veil(A,.8,4.2,L,14208188,0,_*R,L*.18)),i(A,[[1.2,28,1.1,9073760,0,_*14,4.8],[1.2,20,.8,11049088,0,_*11,1]]);for(let R=0;R<5;R++)t(A,1.2,.7,5,11049088,0,_*(5+R*4.6),1.6,0,_*.4);[[1,3],[4,4.6],[8,6],[12,6.4],[15.4,4.6]].forEach(([R,L])=>e.veil(E,.8,4.2,L,14734532,0,_*R,0)),i(E,[[1.2,17,1,9073760,0,_*8.6,2.6],[1.2,12,.7,11049088,0,_*7,-.4]]),v.push({w:A,u:E,s:_})}l.push((_,A)=>v.forEach(E=>{let T=Math.sin(A*34),R=.55+n.flow*.3;E.w.rotation.set(E.s*(.34+T*.24*R),0,E.s*(-.34+T*.3*R)),E.u.rotation.set(E.s*(-.24-T*.2*R),0,E.s*(-.3-T*.26*R))}));let M=(_,A,E)=>i(_,[[3.2,3.2,6,A,0,0,-2.6],[4,4,2,m,0,0,-6],[2.6,2.6,6.4,A,.5,0,-9.4],[3.4,2.8,2,m,.8,0,-12.8],[1,1,2.6,2759696,1.8,.9,-14.6],[1,1,2.6,2759696,1.8,-.9,-14.6]]);on(e,_=>M(_,d));let g=[1,-1].map(_=>{let A=s(r,1.4,_*6,21.4);return M(A,8015402),A.scale.setScalar(.86),{q:A,s:_}});l.push((_,A)=>g.forEach(E=>{let T=E.s>0?n.armL:n.armR;E.q.rotation.set(E.s*(.75+Math.sin(A*1.9)*.05),T.rotation.y*.55-.35,0)})),An(e,_=>i(_,[[4.4,4.2,5.4,d,0,0,-2],[5,4.6,1.6,x,0,0,-4.8],[3,3,5,m,-1,0,-7.6],[3.4,3.2,1.4,d,-1.2,0,-10],[6.4,3.4,2,m,.8,0,-12],[2,1,1,2759696,4.6,1,-12.4],[2,1,1,2759696,4.6,-1,-12.4]]));let w=s(a,-.6,0,17.4);i(w,[[12,12.6,2.4,x,0,0,0],[12.4,13,.8,16773280,0,0,-.8],[1.2,2,2,13641784,6.4,0,.4,1]]);for(let[_,A]of[[6,0],[5.4,5],[5.4,-5],[0,6],[0,-6],[-5.4,5],[-5.4,-5],[-6,0]])i(w,[[1.9,1.9,_===6?5:3.6,x,_,A,_===6?3.4:2.8],[1.2,1.2,1.2,16774320,_,A,_===6?6.4:5]]);let f=[1,-1].map(_=>{let A=s(a,6.4,_*4,16);for(let E=0;E<6;E++)t(A,1.6-E*.1,1.6-E*.1,3.4,m,0,0,1.5),A=s(A,0,0,2.9,_*(E<2?-.22:.34),E<3?.1:.3,0);return i(A,[[2.2,2.2,2.2,3810320,0,0,.6]]),A});for(let _ of[1,-1])i(a,[[2.4,6,8,2775588,9.4,_*5,8.2],[1.8,4.6,6.4,7331936,10.6,_*5,8.6,1],[1,1.8,2,15794160,11.6,_*5+1,10.6,1],[3.4,2.2,4,m,10.6,_*2.2,.4],[2,1.4,2.4,3810320,11.6,_*1.4,-2]]);let u=[];for(let _=0;_<7;_++){let A=s(h,0,0,0),E=s(A,0,0,1.6);i(A,[[4.4,2.8,2.8,x,0,0,0],[1.1,3,3,2761752,.4,0,0],[1.1,3,3,2761752,-1.4,0,0],[1.4,2.2,2.2,2761752,2.6,0,0],[1,.7,.7,2761752,-2.8,0,0]]),i(E,[[1.8,6.4,.5,15267071,0,0,.4]]),u.push({q:A,w:E,i:_})}l.push((_,A)=>u.forEach(E=>{let T=E.i*.9+A*(.7+E.i%3*.14),R=20+E.i%3*5,L=n.burst,C=1-n.gather*.35*(1-L)-L*.6;E.q.position.set(Math.cos(T)*R*.75*C+L*(26+E.i*5),Math.sin(T)*R*C,12+E.i*6.4+Math.sin(A*3+E.i*2)*2.4+(24-E.i*5)*.6*L),E.q.rotation.z=(T+Math.PI/2)*(1-L),E.w.rotation.x=Math.sin(A*50+E.i)*.5})),e.stance([.5,-.55],[-.5,-.55])},"Ice Archmage"(n,e){n.tone=[.96,.92];let{p:t,A:i,g:s,I:r,H:a,L:o,R:c,aura:h,live:l}=e,d=10931690,m=7315402,x=13953786,b=4881588,S=3826842,p=16055039,y=9099519,v=14214384;e.eyes(5818623,11069695),di(e,d),i(r,[[1.2,6,14,b,5,0,20.6],[1.4,1,14,S,5.2,0,20.6],[1.6,1.8,14,p,5.4,3.6,21],[1.6,1.8,14,p,5.4,-3.6,21]]),Us(e,x,p,{w:21,q:13.2}),Xn(e,8034488,15,{buckle:p}),e.robe({c:d,d:m,e:x,z:14.6,len:13.4,a:[11.6,15],b:[16.4,21.6],n:3,f:b,fw:6,fe:p,hem:p}),i(r,[[1.6,1,10,y,7.6,1.6,8.4],[1.6,1,10,y,7.6,-1.6,8.4]]),An(e,u=>i(u,[[8.4,6.2,3,S,1,0,-11.6]])),e.hood(d,p,{d:m});for(let u of[1,-1])i(a,[[2,5.4,1.6,p,9.8,u*4.6,10,0,u*.12]]);let M=s(a,9.6,0,3.4,0,.34,0);i(M,[[2.6,13,4,p,0,0,0],[2.8,11.4,4.4,15003898,.2,0,-3.6],[2.8,9.4,4.4,p,.2,0,-7.2]]);let g=s(M,.2,0,-9);i(g,[[2.6,7,4,15003898,0,0,-1.6],[2.4,4.6,4,p,0,0,-5],[2,2.4,3,15003898,0,0,-7.8]]),i(M,[[1,1.2,9,12901614,1.6,2.6,-4],[1,1.2,9,12901614,1.6,-2.6,-4],[1.6,6.4,1.8,p,1.6,3.4,2.4,0,-.3],[1.6,6.4,1.8,p,1.6,-3.4,2.4,0,.3]]),l.push((u,_)=>{M.rotation.y=.34+Math.sin(_*1.8)*.03+n.flow*.12,g.rotation.y=Math.sin(_*1.8-.8)*.07+n.flow*.16}),on(e,u=>{e.arm(u,d,v),e.sleeve(u,d,{w:8.6,e:p,in:S})}),e.stance([.55,-1],[-.35,-.72]);let w=e.grip(c,{up:1,calm:1,carry:[.05,.05,0]});i(w,[[1.8,1.8,34,13163754,0,0,2],[2.2,2.2,4,10139856,.5,0,-6],[2.2,2.2,4,15003898,-.4,.3,6],[2.6,2.6,3,10139856,0,0,17.6],[1.6,1.6,7,13163754,0,2.6,21,0,-.5],[1.6,1.6,7,13163754,0,-2.6,21,0,.5],[1.4,1.4,6,13163754,0,4,26,0,.1],[1.4,1.4,6,13163754,0,-4,26,0,-.1]]),ro(e,w,4.6,13,8045808,12119295,0,0,28,1),ro(e,w,2.6,7,8045808,12119295,0,4.6,31,1),ro(e,w,2.6,7,8045808,12119295,0,-4.6,31,1),e.motes(w,9,(u,_,A)=>{let E=e.fr(_*.5+u/9),T=u*2.4+_;A.x=Math.cos(T)*(3+E*5),A.y=Math.sin(T)*(3+E*5),A.z=34-E*16,A.s=1.3*(1-E)+.3,A.c=u%2?16777215:y});let f=[[2,23,44,1],[6,20,31,.8],[-4,28,30,1.05],[1,-24,42,.7],[5,25,16,.6],[-8,12,56,.7]].map(([u,_,A,E],T)=>{let R=s(h,u,_,A);return ro(e,R,4*E,12*E,7915764,12644607,0,0,0,1),{q:R,x:u,y:_,z:A,i:T}});l.push((u,_)=>f.forEach(A=>{let E=n.burst,T=Math.max(n.gather,E);A.q.position.set(A.x+T*6+E*(22+A.i*5),A.y*(1-.35*T),A.z+Math.sin(_*1.5+A.i*1.3)*1.8+(36-A.z)*T*.35),A.q.rotation.set(Math.sin(A.i)*.35*(1-T),T*1.5,(_*.7+A.i)*(1-T))})),e.motes(a,10,(u,_,A)=>{let E=e.fr(_*.45+u/10*.4),T=e.fr(_*.45)<.75;A.x=12+E*13,A.y=Math.sin(u*2.4)*(1+E*4),A.z=3.4-E*2+Math.cos(u*3)*(1+E*2),A.s=T?1.6*(1-E)+.2:0,A.c=u%2?15399167:12117247})},"Deep Siren"(n,e){n.tone=[.8,.78];let{p:t,A:i,g:s,I:r,H:a,L:o,R:c,aura:h,live:l}=e,d=4437146,m=8839360,x=2913416,b=3951744,S=6584496,p=13920432,y=10110088;e.eyes(7331968,10551216),n.clear(o,c,n.legL,n.legR),i(r,[[8,11,10,d,0,0,23],[7.2,9.4,4,d,0,0,17],[1.8,4.6,4,p,4.2,2.8,24.2],[1.8,4.6,4,p,4.2,-2.8,24.2],[1.6,11.2,1.2,y,4,0,25.6],[1.4,5,7,m,3.8,0,18.6]]);for(let A=0;A<3;A++)for(let E of[1,-1])t(r,1,2.4,.8,x,3.2,E*4.6,21-A*1.8);i(r,[[1.4,1.4,1.4,16773280,4.6,0,28.4,1],[1,8,.8,15255664,4.3,0,28.8]]);let v=[];[[0,0,13,10.6,13],[.8,.2,10,11,13.4],[1.4,1.2,7,11,13],[1.2,3.2,4.6,10.6,12],[.2,6.4,3.4,9.8,11],[-1.4,10,3,9,10],[-3.4,13.6,3,8,9],[-5.8,16.8,3.4,7,8],[-8,19.4,4.8,6,6.8],[-9.6,21.2,7.2,5,5.6],[-10.2,22.2,10.4,4,4.4],[-10.2,22.6,13.6,3.2,3.4]].forEach(([A,E,T,R,L],C)=>{let D=s(r,A,E,T),F=C<3?d:C<6?3710100:C<9?x:b;if(t(D,R,L,C<4?4.2:Math.max(4,R*.72),F,0,0,0),t(D,R*.8,L*.8,C<4?4.6:Math.max(4.4,R*.9),F,0,0,0),C<9)for(let O=0;O<4;O++)t(D,1,1.9,1.2,C%2?m:C<5?6605996:5810356,R/2+.15,-L*.38+O*L*.25+C%2*.8,C<4?.6:.4);if(C===0||C===1)for(let O of[1,-1])i(D,[[6,1.2,4,p,-1,O*(L/2+.6),-.4,0,O*-.5],[3.4,1,3,y,-4,O*(L/2+1.4),-1.6,0,O*-.6]]);(C===5||C===8)&&i(D,[[4,1.2,5,p,0,0,R*.5+1.6]]),v.push({q:D,x:A,y:E,z:T})});let g=s(v[11].q,0,0,1.6);for(let A of[1,-1])[[2,6,b],[4.8,8,S],[7.8,9,b],[10.6,7.4,S],[13,4.6,p]].forEach(([E,T,R],L)=>t(g,1.3,2.9,T,R,-L*.2,A*E,T*.36+L*1));i(g,[[1.6,2,5,S,0,0,1]]),l.push((A,E)=>{let T=1+n.flow*2.2,R=1.6+n.flow*5;v.forEach((L,C)=>{let D=Math.max(0,C-2)/9;L.q.position.set(L.x-n.flow*D*9+Math.sin(E*R-C*.5)*D*1.2*T,L.y*(1-n.flow*.45)+Math.sin(E*R*.9-C*.55)*D*2.2*T,L.z+Math.max(0,Math.sin(E*R-C*.6))*D*1.2)}),g.rotation.set(Math.sin(E*R-5)*.3,Math.sin(E*R*.8)*.2-.2,.3)}),on(e,(A,E)=>{i(A,[[4,4,12.4,d,0,0,-6],[3.8,3.8,3.4,m,0,0,-13.6],[1.4,1.4,2.2,m,2,0,-13],[6,1.1,7,p,-3.6,E*1,-8.6,0,0,.3],[3.4,1,5,y,-6,E*1,-7],[4.3,4.3,1.2,15255664,0,0,-3.4]])});for(let[A,E,T]of[[7,6,p],[3.6,10,y],[0,13,p],[-3.6,11,y],[-7,8,p],[-9.6,5,y]])t(a,3.4,1.8,E,T,A-E*.14,0,16+E/2,0,0,-.12);i(a,[[18,20.4,2.4,3843212,-.4,0,17]]);let w=[1,-1].map(A=>{let E=s(a,-1,A*10,8);[[0,9,p],[2.2,8,S],[4.4,7.4,p],[6.6,5,y]].forEach(([T,R,L],C)=>t(E,1.3,2.5,R,L,-C*.9,A*(1+T),C*1.1));for(let T=0;T<3;T++)t(E,1.6,8,.8,b,-.8,A*4.4,-3+T*3.4,0,A*(.1+T*.16));return{q:E,s:A}});l.push((A,E)=>w.forEach(T=>{T.q.rotation.z=T.s*(-.3+Math.sin(E*2.4)*.12)})),i(a,[[1.6,8,1.4,1854024,9.6,0,2.2],[1.8,1.1,1.8,16777215,9.9,2.4,1.6],[1.8,1.1,1.8,16777215,9.9,-2.4,1.6],[1.8,1.1,1.4,16777215,9.9,0,2.8]]),e.stance([.32,-.35],[-.36,-.78]);let f=e.grip(c,{up:1,late:.2,carry:[.07,.04,0],reach:38}),u=10137800,_=13952244;i(f,[[1.7,1.7,44,8163498,0,0,1],[2.1,2.1,2,u,0,0,-6],[2.1,2.1,2,u,0,0,8],[2.4,2.4,3,u,0,0,21],[2,13.4,1.9,u,0,0,23.4],[1.8,1.8,12,u,0,0,29],[1.8,1.8,9,u,0,5.8,28],[1.8,1.8,9,u,0,-5.8,28],[1.3,3.4,1.8,_,0,0,35],[1.2,1.6,2.6,_,0,0,37],[1.3,3,1.8,_,0,5.8,32.6],[1.2,1.4,2.4,_,0,5.8,34.6],[1.3,3,1.8,_,0,-5.8,32.6],[1.2,1.4,2.4,_,0,-5.8,34.6],[2.4,2.4,2,7332032,0,0,26,1]]),e.motes(h,12,(A,E,T)=>{let R=e.fr(E*.35+A/12),L=A*2.4+E*.9;T.x=Math.cos(L)*(14+A%3*4),T.y=Math.sin(L)*(16+A%4*3),T.z=4+R*40,T.s=1.7*(1-R*.6),T.c=A%3?10154216:14745594})},"Ash Shaman"(n,e){let{p:t,A:i,g:s,I:r,H:a,L:o,R:c,aura:h,live:l}=e,d=11035966,m=9063982,x=3947072,b=5657436,S=14998724,p=11545632,y=6048314;e.eyes(16724e3,14688288),i(r,[[9.6,13.4,15,d,0,0,21],[1.2,5.4,3.8,12088392,4.6,3.2,25],[1.2,5.4,3.8,12088392,4.6,-3.2,25],[1.2,11.6,.8,m,4.7,0,22.8],[1.3,.8,10,m,4.7,0,20],[1.2,10,.8,m,4.7,0,19.6],[1.5,1,5,p,4.8,4.6,21,0,.5],[1.5,1,5,p,4.8,-4.6,21,0,-.5]]);for(let u=-2;u<=2;u++)i(r,[[1.2,1.1,2.8-Math.abs(u)*.3,S,5.9,u*2,27.4+Math.abs(u)*.5]]);i(r,[[1.3,10.6,.9,4862494,5.6,0,28.9]]);for(let u=0;u<2;u++)for(let _=0;_<18;_++){let A=_*Math.PI/9+u*.17,E=4+e.rnd(_*3+u)*2.6;t(r,3.4,3.4,E,(_+u)%3?x:b,Math.cos(A)*(6.4+u*1.6),Math.sin(A)*(9.4+u*1.4),28.4-u*2.2,0,-Math.sin(A)*.3,Math.cos(A)*.3)}i(r,[[11,17,3,x,0,0,29]]),Xn(e,4862494,14.6,{w:14.8,d:11}),e.skull(r,6.8,0,14.2,1.2);for(let u of[1,-1])for(let _=0;_<3;_++)t(r,1.2,1.2,3.4-_*.5,S,5.8-_*.4,u*(4+_*1.5),12.2);let v=s(r,6,0,13);i(v,[[1.1,5.4,5,p,0,0,-2.6],[1.1,1.6,4.6,p,0,1.8,-6.6],[1.1,1.4,6,9052184,0,0,-7],[1.1,1.6,3.4,p,0,-1.8,-6.4]]);let M=s(r,-6,0,13);i(M,[[1.2,9,6,y,0,0,-3],[1.2,2.6,4,p,0,2,-7],[1.2,3,5,y,0,-2,-7.4]]),l.push((u,_)=>{let A=Math.abs(n.legL.rotation.y);v.rotation.y=-A*.7+Math.sin(_*2)*.03,M.rotation.y=A*.6+n.flow*.2});for(let u of[1,-1]){let _=s(r,0,u*5.6,13);for(let A=0;A<4;A++)t(_,2.5,2.4,6+e.rnd(A+u)*3.4,A%2?y:7232070,-4+A*2.6,u*1,-3.6);l.push(()=>{_.rotation.y=(u>0?n.legL:n.legR).rotation.y*.4})}An(e,u=>i(u,[[6,5.4,5,y,0,0,-2.6],[5.4,5,4.4,d,0,0,-7.4],[5.8,5.4,1.2,4862494,0,0,-9.6],[8,6,2.8,m,1,0,-11.8],[2,1.2,1.4,d,5,1.8,-12.2],[2,1.2,1.4,d,5,-1.8,-12.2],[2,1.2,1.4,d,5.2,0,-12.2]])),on(e,(u,_)=>{e.arm(u,d,m),i(u,[[5.2,5.2,3.4,x,0,0,-9.4],[5,5,1,4862494,0,0,-4.4],[5,1.2,1,p,0,0,-6.4]])});for(let u=0;u<4;u++){for(let _ of[1,-1])for(let A=0;A<4;A++)t(a,3.8,2.4,5+e.rnd(A*7+u*3+_)*3,(A+u)%3?x:b,-8.6+A*3.7,_*(10.5+e.rnd(A+u)*.8),15.4-u*4.4,0,_*.16);for(let _=0;_<6;_++)t(a,2.4,3.9,5+e.rnd(_*5+u)*3,(_+u)%3?x:b,-10.2-e.rnd(_*2+u)*.8,-9.4+_*3.8,15.4-u*4.4,0,0,.16)}for(let u=0;u<5;u++)t(a,17,3.8,2,u%2?x:b,-1.6,-8+u*4,18.2+e.rnd(u)*.8);for(let u of[1,-1]){let _=s(a,-1,u*9.4,13.4,u*-1.15,0,0);for(let A=0;A<7;A++){let E=4.6-A*.54;t(_,E,E,3.6,A<3?3812906:A<5?6048834:9074794,0,0,1.5),A<5&&t(_,E+.4,E+.4,.6,2366490,0,0,2.8),_=s(_,0,0,3,u*(A<2?.16:.36),-.03,0)}}i(a,[[2,15,2.4,S,9.6,0,13.4],[2.4,4,4,S,10,0,3.4],[2.6,1.6,1.6,2761760,10.2,0,4.4]]);for(let u of[1,-1])i(a,[[1.2,4.4,4.2,1840146,10,u*4.6,7],[1.2,2,2,16724e3,10.4,u*4.4,7,1],[1.4,1.2,5,p,10.2,u*1.6,13]]);for(let u=-2;u<=2;u++)t(a,1.6,1.3,2.4,S,10.2,u*1.9,.2);e.stance([.25,-.12],[-.38,-.72]);let g=e.grip(c,{up:1,calm:1,carry:[.06,.04,0]}),w=6966324,f=4994596;i(g,[[1.9,1.9,30,w,0,0,0],[2.3,2.3,5,f,.5,0,-6],[2.3,2.3,4,8544318,-.4,.3,6],[2.8,2.8,3,f,0,0,15],[1.8,1.8,8,w,0,3,18.6,0,-.5],[1.8,1.8,8,w,0,-3,18.6,0,.5],[1.6,1.6,7,f,0,4.4,24.6,0,.35],[1.6,1.6,7,f,0,-4.4,24.6,0,-.35],[1.6,1.6,6,w,2.6,0,19,0,0,.5],[1.4,2.6,1,p,1.6,0,12.6],[1,1,4,S,1.6,1.4,10.6],[1,1,3.4,S,1.6,-1.4,10.8]]),Hi(e,g,2.6,16756800,0,0,23,1),e.flame(g,0,0,22,{n:20,r:4.2,h:16,s:4}),e.motes(h,18,(u,_,A)=>{let E=e.fr(_*.45+u/18+e.rnd(u)*.3),T=u*2.4+_*.3;A.x=Math.cos(T)*(8+u%4*4)+Math.sin(_+u)*2*E,A.y=Math.sin(T)*(10+u%5*3.6),A.z=2+E*56,A.s=u%4===3?3*(1-E)+.6:1.5*(1-E)+.3,A.c=u%4===3?4867144:E<.4?16760912:16738848})},"Soul Forger"(n,e){let{p:t,A:i,g:s,I:r,H:a,L:o,R:c,live:h}=e,l=4211276,d=5658980,m=2632242,x=16751146,b=16766072,S=11037236;e.eyes(16769162,16760928);for(let[v,M]of[[o,11],[c,-11]])v.position.y=M;i(r,[[11,15.6,15,l,0,0,21],[2,14,8,d,5.4,0,24.4]]),e.pix(r,["AAAAAAAAAA ","AAAAAAAAAAA"," AAAAAAA   ","   AAAA    ","   AAAA    ","  AAAAAA   "," AAAAAAAA  "],{A:[x,1]},{x:6.5,y:0,z:23.8,k:1,d:.9}),e.pix(r,[" YYYYYY "],{Y:[b,1]},{x:7,y:.4,z:26.8,k:1,d:.6}),i(r,[[1.8,10,2.2,d,5,0,18.6],[1.9,6,.8,x,5.3,0,18.6,1],[1.8,9,2.2,m,5,0,16.2],[1.8,14,10,d,-5.6,0,23.6]]),e.pix(r,["O   O","OO OO"," OOO ","  O  ","  O  "," OOO "],{O:[x,1]},{x:-6.8,z:24,k:1.3,d:.7}),Xn(e,m,14,{w:16.4,d:11.6,buckle:S}),i(r,[[1.2,2,1.6,b,6.7,0,14,1]]);let p=s(r,6.6,0,13);i(p,[[1.4,9,6,4862494,0,0,-3],[1.4,8,3,4862494,0,0,-7],[1.5,9.2,1,S,0,0,-.6]]),e.pix(p,["O O O","OOOOO"],{O:[x,1]},{x:.9,z:-4.6,k:1,d:.5}),h.push(()=>{p.rotation.y=-Math.abs(n.legL.rotation.y)*.65}),An(e,v=>i(v,[[7.2,6.6,5,l,.2,0,-3],[8.4,5.6,3.8,d,.8,0,-6.2],[.8,2.4,2.4,x,5.2,0,-6.2,1],[7.2,6.6,4,l,.2,0,-9.2],[7.6,6.9,.7,x,.2,0,-8,1],[9.6,7.4,3,d,1.2,0,-11.6],[9.8,7.6,.8,m,1.2,0,-12.8]])),on(e,(v,M)=>{e.arm(v,m,d,{w:5.4}),i(v,[[12,11,5,d,0,M*1.8,.4],[10.4,9.6,2.6,l,0,M*2,3.8],[7,6.4,1.4,d,0,M*2.2,5.6],[12.4,11.4,1,x,0,M*1.8,-2.4,1],[7,7,6,l,0,0,-9.4],[7.4,7.4,.9,x,0,0,-6.8,1],[7.4,7.4,.9,S,0,0,-12],[5.6,5.6,3.6,d,0,0,-14]]),e.pix(v,["O O","OOO"," O ","O O"],{O:[b,1]},{x:6.2,y:M*1.8,z:1.4,k:1,d:.6}),e.pix(v,["OO","O ","OO"],{O:[x,1]},{x:3.7,y:0,z:-9.4,k:1,d:.5})}),i(a,[[2,1.6,8,14193210,10.2,0,15.4],[19,2.2,2.6,14193210,-.4,0,19.6]]),e.stance([.2,-.55],[-.28,-.8]);let y=e.grip(c,{up:1,carry:[.16,-.12,0],reach:34});i(y,[[2.3,2.3,36,5001050,0,0,2],[3,3,2.4,S,0,0,-16],[2.8,2.8,1.4,S,0,0,-4],[2.8,2.8,1.4,S,0,0,4],[3.4,3.4,3,m,0,0,18],[11.4,17,10.4,l,0,0,25],[11.8,2.4,10.8,d,0,6.4,25],[11.8,2.4,10.8,d,0,-6.4,25],[12,5,5,x,0,0,25,1],[12.3,2.4,2.4,b,0,0,25,1],[9.4,1,8.4,x,0,8.7,25,1],[9.4,1,8.4,x,0,-8.7,25,1],[7,1.2,6,b,0,8.8,25,1],[7,1.2,6,b,0,-8.8,25,1],[7,7,1.4,S,0,0,30.6]]),e.motes(y,14,(v,M,g)=>{let w=e.fr(M*1.1+v/14+e.rnd(v)*.2),f=v%2?1:-1;g.x=Math.sin(v*2.4)*4,g.y=f*(8.6+w*3),g.z=26+w*13,g.s=(v%3?1.3:2.2)*(1-w)+.2,g.c=w<.35?16773296:w<.7?x:14176284})},"Mirror Jester"(n,e){let{p:t,A:i,g:s,I:r,H:a,L:o,R:c,aura:h,live:l}=e,d=3421247,m=2368558,x=12595328,b=9314400,S=15777840,p=15789284;e.eyes(14688304,16732256);for(let f of[1,-1]){let u=f>0?d:x,_=f>0?m:b;i(r,[[10,6.75,16,u,0,f*3.4,21],[1.2,1.8,1.8,f>0?x:d,5.1,f*3.6,24.6,0,.78],[1.2,1.8,1.8,f>0?x:d,5.1,f*3.6,19.4,0,.78],[10.2,1,16,_,0,f*6.5,21]])}for(let f=0;f<3;f++)t(r,1.2,1.5,1.5,S,5.6,0,25-f*3.6);Xn(e,m,14.4,{buckle:S});for(let f=0;f<14;f++){let u=f*Math.PI/7,_=Math.cos(u)*7.4,A=Math.sin(u)*10.4,E=f%2?x:d;t(r,3.6,4,3.6,E,_,A,27.6),t(r,2,2,2.2,E,_*1.12,A*1.1,25),f%2===0&&t(r,1.4,1.4,1.4,S,_*1.18,A*1.14,23.4)}i(r,[[10,14,2.6,b,0,0,29.6]]);let y=[];for(let f=0;f<10;f++){let u=f*Math.PI/5+.31,_=s(r,Math.cos(u)*4.6,Math.sin(u)*6.4,13.6),A=f%2?d:x;i(_,[[3.2,3.6,3,A,0,0,-1.4],[2,2.2,2.4,A,0,0,-4],[1.2,1.2,1.2,S,0,0,-5.6]]),y.push({q:_,a:u})}l.push((f,u)=>y.forEach((_,A)=>{let E=n.flow*.3+.16+Math.sin(u*3+A)*.04;_.q.rotation.set(Math.sin(_.a)*E,-Math.cos(_.a)*E,0)})),n.clear(n.legL,n.legR),An(e,(f,u)=>{let _=u>0?d:x;i(f,[[5.6,5.2,11,_,0,0,-5.5],[1,2,2,u>0?x:d,2.6,0,-4,0,.78],[8,5.8,2.8,u>0?x:d,1.2,0,-11.8],[3,3.6,2.6,u>0?x:d,5.6,0,-10.6],[2,2.4,2.4,u>0?x:d,7,0,-8.8],[1.8,1.8,1.8,S,7.4,0,-7]])}),on(e,(f,u)=>{let _=u>0?d:x;e.arm(f,_,p),i(f,[[6,6,2.6,u>0?x:d,0,0,-1],[5.4,5.4,1.6,u>0?x:d,0,0,-9.8],[4.8,4.8,1,S,0,0,-11.2]])}),i(a,[[21,10.8,4.6,d,-.2,5.3,16.6],[21,10.8,4.6,x,-.2,-5.3,16.6],[16,8.6,3,d,-.4,4.2,20],[16,8.6,3,x,-.4,-4.2,20],[1.6,20,1.6,S,10,0,14.2],[5,21.4,12,m,-8.6,0,8]]);for(let f of[1,-1])i(a,[[10,1.4,10,f>0?d:x,-3.6,f*10.2,9]]);let v=[1,-1].map(f=>{let u=f>0?d:x,_=f>0?4868696:14702752,A=[],E=s(a,-.6,f*5.4,20.4,f*-.5,0,0);for(let T=0;T<7;T++){let R=9.4-T*1.05;t(E,R,R,4,T%2?_:u,0,0,1.4),A.push({q:E,r:f*(T?-.28-T*.035:-.5)}),E=s(E,0,0,3.2)}return Hi(e,E,2.3,S,0,0,1.4),i(E,[[4.8,1,.8,9071128,0,0,.8]]),{s:f,ch:A}});i(a,[[3,3,3,S,10.6,0,17.4]]),l.push((f,u)=>v.forEach(_=>_.ch.forEach((A,E)=>{A.q.rotation.x=A.r+Math.sin(u*(2.2+n.flow*7)-E*.55+_.s)*(.03+n.flow*.09),A.q.rotation.y=-n.flow*.07*E+Math.sin(u*1.7-E*.4)*.02})));let M=(f,u)=>{let _=[" W     ","WWW    ","WLWW   ","WLLWW  ","WWLLWW "," WWLLWW"," WWWLLW","  WWWWW","   WWW ","    W  "];e.pix(f,_,{W:11061468,L:[16055551,1]},{k:u,d:.9})},g=[[4,26,40,1.25],[2,-26,41,1.3],[7,23,12,.9],[7,-23,12,.8],[-6,14,55,.7],[-2,-30,24,.6]].map(([f,u,_,A],E)=>{let T=s(h,f,u,_);return M(T,A),{q:T,x:f,y:u,z:_,i:E}});l.push((f,u)=>g.forEach(_=>{let A=n.burst,E=A*2.4,T=Math.cos(E),R=Math.sin(E),L=1-n.gather*.3*(1-A)+A*.25;_.q.position.set((_.x*T-_.y*R)*L,(_.x*R+_.y*T)*L,_.z+Math.sin(u*1.4+_.i*1.7)*2+(28-_.z)*A*.6),_.q.rotation.set(Math.sin(u*.8+_.i)*.4+_.i*.7,0,Math.sin(u*.9+_.i*1.3)*.8+E)})),e.stance([.62,-.98],[-.5,-.95]);let w=e.grip(c,{up:1,x:2.4,strike:"along",carry:[.2,.25,0],reach:18});i(w,[[1.9,1.9,5,b,0,0,-.4],[2.2,2.2,1.4,S,0,0,-3],[1.8,5,1.2,S,0,0,2.4],[1.1,2.8,9,13950184,0,0,7.4],[1.2,1.2,9,16777215,0,-.9,7.4],[1,1.8,2.6,13950184,0,-.5,13],[.9,.9,1.6,16777215,0,-.9,14.8]])},"Cyber Priest"(n,e){n.tone=[.85,.85];let{p:t,A:i,g:s,I:r,H:a,L:o,R:c,aura:h,live:l}=e,d=2895418,m=1842727,x=4079954,b=14176496,S=5959904,p=14221306;e.eyes(7332056,14745596,10506456,9105638),di(e,d),i(r,[[1.2,5.4,14,m,5,0,20.6],[1.5,1,14,b,5.4,3.2,20.6,1],[1.5,1,14,b,5.4,-3.2,20.6,1],[1,1,6,S,5.3,0,18,1],[10.3,.8,9,b,0,6.9,21,0],[10.3,.8,9,b,0,-6.9,21,0]]),e.pix(r,[" CCC ","C   C","C W C","C   C"," CCC "],{C:[S,1],W:[p,1]},{x:6,z:25,k:1.1,d:.9}),i(r,[[11,17,3,d,0,0,29],[11.4,17.6,.9,b,0,0,27.4,1]]),Xn(e,m,14.2),i(r,[[1,4,1.4,S,5.8,0,14.2,1]]);let y=[1,-1].map(_=>{let A=s(r,0,_*4.4,13.6);return i(A,[[12,6.6,5,d,0,_*1.2,-2.2],[13,7.2,5,d,0,_*1.7,-6.6],[13.4,7.6,1,b,0,_*1.7,-9.2,1],[1.2,1,9.6,b,6.4,_*-2,-4.6,1],[.8,1,5,S,6.8,_*2.6,-5,1],[5,.8,1,S,-1,_*5.5,-5.4,1],[1,.8,3.4,S,1.6,_*5.5,-4,1]]),A});l.push((_,A)=>y.forEach((E,T)=>{let R=T?n.legR:n.legL;E.rotation.y=R.rotation.y*.45+n.flow*.12,E.rotation.x=(T?-1:1)*(.07+n.flow*.1+Math.sin(A*1.8+T)*.015)-(n.swS||0)*.25})),i(r,[[1.2,13,3,d,-5.8,0,22]]),e.pix(r,["N  N  N","N  N  N","NN N NN"," N N N "," NNNNN ","   N   ","   N   "],{N:[S,1]},{x:-6.4,z:20.6,k:1.5,d:.7,back:1}),An(e,_=>i(_,[[5.8,5.2,9,m,0,0,-5],[8.6,6.2,3,x,1.2,0,-11.4],[8.8,6.4,.9,S,1.2,0,-12.6,1],[1,6.4,.9,b,5.4,0,-10.8,1],[.8,1,5,S,3,0,-5.6,1]])),on(e,_=>{e.arm(_,d,2767428),e.sleeve(_,d,{w:8,e:b,g:1}),i(_,[[.8,1,6,S,2.4,0,-4,1],[4.2,4.2,.8,S,0,0,-14,1]])}),e.hood(d,b,{d:m,g:1}),i(a,[[1.2,1.2,5,S,9.7,2.4,9,1],[1.2,1.2,5,S,9.7,-2.4,9,1],[1.2,5.4,1.2,S,9.7,0,11.6,1],[1.2,1.2,3,S,9.7,0,3.4,1],[1.2,1.2,3,S,9.6,5,4.6,1],[1.2,1.2,3,S,9.6,-5,4.6,1]]),e.stance([.4,-.85],[-.5,-1.15]);let v=(_,A,E)=>{let T=A[0].length+4,R=A.length+4;e.veil(_,.4,T*E,R*E,1862248,-.3,0,0),i(_,[[.8,T*E,E,S,0,0,R*E/2,1],[.8,T*E,E,S,0,0,-R*E/2,1],[.8,E,R*E,S,0,T*E/2,0,1],[.8,E,R*E,S,0,-T*E/2,0,1]]),e.pix(_,A,{C:[S,1],W:[p,1]},{k:E,d:.8})};n.veilO=.5;let M=[[4,25,34,.95,["CC CCCC","       ","CCCC CC","       ","CC CC  ","       ","CCCCCC "]],[4,-25,40,1,["CWC  CC","CCC C  ","     CC","CC CCC ","C C    ","CCC CCC","  C  C "]]].map(([_,A,E,T,R],L)=>{let C=s(h,_,A,E,0,0,L?.35:-.35);return v(C,R,T),{q:C,z:E,i:L}}),g=[[6,23,52,["CCC","C C","C C","C C","CCC"]],[6,18,54,[" C ","CC "," C "," C ","CCC"]],[6,-20,56,[" C ","CC "," C "," C ","CCC"]],[6,24,14,["CCC","C C","C C","C C","CCC"]],[6,-24,18,[" C ","CC "," C "," C ","CCC"]]].map(([_,A,E,T],R)=>{let L=s(h,_,A,E);return e.pix(L,T,{C:[3850424,1]},{k:.9,d:.7}),{q:L,z:E,i:R}}),w=e.grip(c,{up:1,strike:"keep",x:2,z:-15}),f=s(w,0,0,10);i(f,[[2,3.4,10,p,0,0,0,1],[2,10,3.4,p,0,0,0,1],[1.4,4.6,11.2,S,0,0,0,1],[1.4,11.2,4.6,S,0,0,0,1]]);let u=s(f,0,0,0);for(let _=0;_<12;_++){let A=_*Math.PI/6;t(u,1,2.2,.9,_%3?S:b,0,Math.cos(A)*8.6,Math.sin(A)*8.6,1,A+Math.PI/2)}l.push((_,A)=>{let E=n.burst,T=_.act==="cast"||_.anim==="cast"?1:0;n.heal=(n.heal||0)+(T-(n.heal||0))*.12,f.position.set(E*26,0,10+Math.sin(A*2)*1-E*9),f.scale.setScalar(1+n.gather*.25+E*.5+n.heal*.5),f.rotation.z=Math.sin(A*.9)*.5*(1-E),u.rotation.x=A*(1.2+n.gather*4),M.forEach(R=>{R.q.position.z=R.z+Math.sin(A*1.3+R.i*2)*1.6,R.q.scale.setScalar(1+n.heal*.35)}),g.forEach(R=>{R.q.position.z=R.z+e.fr(A*.25+R.i*.3)*9,R.q.visible=e.fr(A*1.7+R.i*.37)>.16})})}},F0={torso:di,mantle:Us,belt:Xn,boots:_l,legs:An,arms:on,disc:bl,ball:Hi,shardAt:ro,GOLD:14263872,STEEL:10134190,LEATH:6965806,LEATD:4862494};var{torso:Jn,mantle:Jr,belt:vl,boots:ui,legs:pi,arms:cn,disc:Sf,ball:wl,GOLD:tt,STEEL:Ti,LEATD:Gn}=F0,ao=2763828,j4=3948360,gr=9067058,Ml=6044192,q4=15657696,Fs=(n,e,t,i={})=>{let{p:s,A:r,g:a,I:o,live:c,M:h}=n,l=i.len||11,d=i.ow||4.4,m=i.btn===void 0?t:i.btn,x=i.tail||0;s(o,10.4,14,16.4,e,0,0,21),i.under!==void 0&&s(o,1,d,14.4,i.under,5.25,0,21.4);for(let p of[1,-1])r(o,[[1.3,2,10,t,5.7,p*(d/2+.8),24.2],[1.2,1.2,1.2,m,5.8,p*(d/2+2.6),20.6],[1.2,1.2,1.2,m,5.8,p*(d/2+2.6),17.4]]);i.collar!==!1&&r(o,[[4,15,3.4,e,-3.6,0,29.8],[1,15.2,3.4,t,-5.5,0,29.8]]);let b=[1,-1].map(p=>{let y=a(o,0,p*3.9,13.4);return r(y,[[11,6.4,l,e,0,p*1.25,-l/2],[11.1,6.6,1.1,t,0,p*1.25,-l+.5],[1,1.2,l,t,5.55,p*-1.1,-l/2]]),y}),S=a(o,-5.2,0,13.4);r(S,[[1.4,13.4,l+x,e,0,0,-(l+x)/2],[1.5,13.6,1.1,t,-.05,0,-l-x+.5],[1.5,.8,(l+x)*.8,t,-.1,0,-(l+x)*.4]]),c.push((p,y)=>{b.forEach((v,M)=>{let g=M?h.legR:h.legL;v.rotation.y=g.rotation.y*.5+h.flow*.12,v.rotation.x=(M?-1:1)*(.04+h.flow*.07)-(h.swS||0)*.2}),S.rotation.y=h.flow*.42+Math.sin(y*1.8)*.02,S.rotation.x=-(h.swS||0)*.3})},Vi=(n,e,t,i={})=>pi(n,s=>{n.A(s,[[5.9,5.4,9.4,e,0,0,-5],[6,5.5,1,i.d===void 0?e:i.d,0,0,-9.6]]),t!==void 0&&n.A(s,[[8.2,6,2.8,t,1.2,0,-11.6],[8.4,6.2,.8,i.sole===void 0?1381391:i.sole,1.2,0,-12.7]])}),O0=(n,e,t,i)=>{let{g:s,A:r,H:a,live:o,M:c}=n,h=s(a,-9.3,0,t);r(h,[[2,3,3,e,0,0,0]]);let l=[1,-1].map(d=>{let m=s(h,-.6,d*1.2,-.6);return r(m,[[1,2.2,6,e,0,0,-3]]),i!==void 0&&r(m,[[1.1,.6,.6,i,0,0,-2]]),m});o.push((d,m)=>{l.forEach((x,b)=>{x.rotation.y=.5+c.flow*.6+Math.sin(m*3+b)*.1,x.rotation.x=(b?-1:1)*.25-(c.swS||0)*.35})})},Af={Detective(n,e){let{A:t,g:i,I:s,H:r,L:a,R:o}=e,c=10123848,h=7230768,l=7034176,d=3023898,m=1578e4;Fs(e,c,h,{under:3420206,ow:5,len:8.6,btn:4864548}),t(s,[[1.1,2.4,6,15262420,5.5,0,25.6],[1.3,1.3,7,2764346,5.8,0,23.4],[1.4,1.8,1.4,2764346,5.9,0,26.8],[10.8,14.4,1.8,h,0,0,15]]);for(let p of[1,-1])t(s,[[2,5,1.6,h,1,p*7.4,27.6]]);Vi(e,3814962,1841688),cn(e,p=>{e.arm(p,c,m),t(p,[[5.2,5.2,1.8,h,0,0,-10.2]])});let x=i(r,-.8,0,15.2,0,-.08,0);t(x,[[25,25,1.4,l,0,0,0],[24,1.4,1.4,5916210,0,12.2,.2],[24,1.4,1.4,5916210,0,-12.2,.2],[15.6,15.6,7.6,l,-.6,0,4.2],[16,16,2.2,d,-.6,0,1.6],[4,16,1.4,5916210,1.6,0,8.6],[3,7,1,5916210,-4.6,0,8.4]]);let b=i(a,2.4,0,-15.2);t(b,[[1.2,4.4,6,3811866,0,0,-.6],[1,3.6,4,tt,.5,0,.2],[1.2,1.8,1.8,16770688,.7,0,.6,1]]),e.stance([.2,-.8],[-.15,-1.02]);let S=e.grip(o,{strike:"blade",x:2,z:-14.6,carry:[0,.15,0]});t(S,[[2.4,2,9,ao,.9,0,-4.4],[4.2,2.2,2.8,j4,-1.4,0,.2],[1.6,2.2,2.4,ao,-.2,0,-1.6],[2,2.2,1.6,6965806,-1.5,0,1.8],[1,1,1,9080728,1.9,0,-8.4]])},Vigilante(n,e){let{p:t,A:i,I:s,R:r}=e,a=2763830,o=1842468,c=3422020,h=3814182;e.eyes(15657696),Jn(e,a),i(s,[[1,8.4,4.4,c,5.3,0,17],[1.1,.8,13,o,5.5,0,22],[1.2,1.8,17,h,5.7,0,22,0,.62],[1.2,1.8,17,h,5.8,0,22,0,-.62],[1.6,2.6,2.6,9080728,6.2,0,22.8]]),vl(e,2762272,14.6,{buckle:6974064});for(let d of[1,-1])i(s,[[3.4,3.4,3.6,3815988,4.6,d*5,12.6],[3.6,3.6,1,2763302,4.6,d*5,14.2]]);Vi(e,2303279),pi(e,d=>i(d,[[1.8,5.2,3.6,3816518,3.2,0,-6],[2,4,1,4869206,3.4,0,-4.6]])),ui(e,1710624,1052692,{h:5.4}),cn(e,d=>{e.arm(d,a,1381918),i(d,[[5.2,5.2,3,1381918,0,0,-11],[1.2,3,1.2,14857354,2.5,0,-14.8]])}),e.hood(2105900,2895416,{d:1579295}),e.stance([.3,-.9],[-.3,-.9]);let l=e.grip(r,{strike:"blade",x:1.6,z:-14.2,carry:[0,.2,0]});i(l,[[2,2,5,3816516,0,0,-1.6],[1.4,1.4,7,Ti,0,0,-7.4],[1.4,1.4,4,Ti,0,1.6,-12.2],[1.4,3.8,1.4,Ti,0,2.6,-13.8],[1.4,1.4,3.4,Ti,0,3.8,-12.2],[1.2,1.2,1.6,13685980,0,3.8,-10],[1.4,1.4,4,Ti,0,-1.6,-12.2],[1.4,3.8,1.4,Ti,0,-2.6,-13.8],[1.4,1.4,3.4,Ti,0,-3.8,-12.2]]);for(let d=0;d<5;d++)t(s,4.6,1.2,1.2,9075290,-2+d*.2,7.8,12+d*1.1,0,0,.3*d)},Guardian(n,e){n.ownHead=1,n.ownOff=1;let{p:t,A:i,I:s,H:r,L:a,R:o}=e,c=3816520,h=4737624,l=3027e3,d=5263966;Jn(e,c),i(s,[[1.6,12.4,10,h,5.4,0,23.8],[1.8,1.6,8,tt,6.2,0,23.6],[1.8,6,1.6,tt,6.2,0,25.2],[1.7,12.8,.8,tt,5.5,0,28.6],[1.6,13,9,h,-5.3,0,24]]);for(let b=0;b<3;b++)t(s,11,14.8,1.8,b%2?3421759:4474452,0,0,17.6-b*1.9);vl(e,2761760,14,{buckle:tt});for(let b of[1,-1])i(s,[[10.8,6.6,4.4,c,0,b*3.6,11.4],[11,6.8,.8,tt,0,b*3.6,9.4]]);pi(e,b=>i(b,[[6.6,6,6,c,.2,0,-3],[2,5.6,3,d,3,0,-6],[1.4,3,2,tt,3.8,0,-6],[6.8,6.2,4,h,.2,0,-9.2]])),ui(e,c,tt),cn(e,b=>{e.arm(b,l,c,{w:5}),i(b,[[9,9,5,h,0,0,.4],[9.6,9.6,1.2,tt,0,0,-2.2],[7,7,2,d,0,0,3],[5.8,5.8,5,h,0,0,-9],[6,6,.8,tt,0,0,-6.6],[4.8,4.8,3.4,c,0,0,-13.4]])}),i(r,[[16,17,15,c,0,0,7.8],[14,15,3,h,-.4,0,16.6],[1.2,15.4,13,h,8.2,0,7.4],[1.4,11,1.8,657934,8.7,0,9.6],[1.4,2.4,6.4,657934,8.7,0,5.8],[1.5,12.6,.8,tt,8.8,0,11],[1.5,.8,6.6,tt,8.8,1.6,5.8],[1.5,.8,6.6,tt,8.8,-1.6,5.8],[16,1.6,2.6,tt,-.6,0,18.2],[16.4,17.4,1,tt,0,0,.6],[1,1.6,1,16767088,8.95,2.6,9.6,1],[1,1.6,1,16767088,8.95,-2.6,9.6,1]]);for(let b of[1,-1])i(r,[[6,1.4,9,d,4,b*8.6,5.4],[1,1,1,tt,7.2,b*9.4,8]]);e.stance([.3,-.75],[-.15,-1.05]);let m=e.grip(a,{up:1,x:4.6,y:2.4,z:-9,strike:"keep"});i(m,[[2,15.6,10,c,0,0,3],[2,13.2,5,c,0,0,-4.4],[2,9.4,4,c,0,0,-8.8],[2,5,3,c,0,0,-12],[2,1.8,2,c,0,0,-14.2],[2.1,16.4,1.2,tt,0,0,8.4],[2.1,1.2,11.6,tt,0,7.9,1.6],[2.1,1.2,11.6,tt,0,-7.9,1.6],[2.1,1.2,5,tt,0,5.6,-6.4],[2.1,1.2,5,tt,0,-5.6,-6.4],[2.1,1.2,4,tt,0,3.2,-10.6],[2.1,1.2,4,tt,0,-3.2,-10.6],[2.2,1.6,19,tt,.1,0,-2],[2.2,10.4,1.6,tt,.1,0,3.4],[1,2.4,2.4,16773280,1.2,0,3.4,1]]);let x=e.grip(o,{strike:"blade",x:1.4,z:-14.2,carry:[0,.25,0]});i(x,[[1.8,1.8,4,4861984,0,0,.4],[2.4,2.4,1.6,tt,0,0,2.8],[2.4,7,1.6,tt,0,0,-2.2],[2.6,1.2,17,16310416,0,0,-11.6,1],[1,1.4,17,16774336,0,0,-11.6,1],[1.6,.8,2,16775384,0,0,-20.8,1]])},Ranger(n,e){let{A:t,I:i,R:s}=e,r=4869700,a=3103280,o=2378278,c=3828282,h=6965802;Jn(e,5917236),t(i,[[1,4,12,r,5.2,0,21.2],[1.2,1.8,17,Gn,5.7,0,22,0,.65],[1.4,2.4,2.4,9080728,6.2,-1.8,24.4]]),vl(e,Gn,14.6,{buckle:10127978}),t(i,[[3,3.4,3.4,h,4.6,5,12.6],[3,3,3,h,4.6,-5.2,12.6]]),Vi(e,4474943),ui(e,h,Gn,{h:6}),cn(e,d=>{e.arm(d,r,4863008),t(d,[[5.4,5.4,5,h,0,0,-10],[5.6,5.6,.8,Gn,0,0,-7.6]])}),Jr(e,a,o,{w:19,q:12.6,rag:1.2}),e.hood(a,c,{d:o}),e.cape(i,{x:-6.4,z:27,len:22,w:17,w2:22,c:a,c2:2773545,lin:1980960,n:5,wrap:3.4,rag:1.4}),t(i,[[3.6,4.4,13,h,-10.2,3,25,0,-.35],[3.8,4.6,1,Gn,-10.2,5.2,30.8,0,-.35]]);for(let d=0;d<4;d++)t(i,[[1,1,5,14209208,-10.2,4.4+d*1.2,34+d*.2,0,-.35],[1.2,1.4,2,d%2?13122090:q4,-10.2,5.2+d*1.2,36.2+d*.2,0,-.35]]);e.stance([.25,-.9],[-.12,-.95]);let l=e.grip(s,{up:1,x:2,z:-14,strike:"keep"});t(l,[[1.8,1.8,4.4,Gn,0,0,0],[1.4,1.6,6,gr,.8,0,4.8],[1.4,1.6,6,gr,-.2,0,10.4],[1.2,1.4,4,Ml,-1.6,0,14.4],[1.4,1.6,6,gr,.8,0,-4.8],[1.4,1.6,6,gr,-.2,0,-10.4],[1.2,1.4,4,Ml,-1.6,0,-14.4],[.4,.4,31,15261904,-2.6,0,0]])},Inventor(n,e){let{A:t,I:i,L:s,R:r}=e,a=6965802,o=5125152,c=9081500,h=5923436,l=13136938,d=3852378;Fs(e,a,o,{under:8030832,ow:4.6,len:10}),t(i,[[1.1,4,1.2,5925456,5.6,0,26],[10.8,14.4,1.8,3811866,0,0,14.8],[1.2,2.4,2,12106948,5.9,0,14.8]]),Vi(e,2898522,3811866),e.arm(r,a,1578e4),t(r,[[5.2,5.2,1.6,o,0,0,-10]]),e.arm(s,c,h,{w:4.8}),t(s,[[6,6,4,h,0,0,-.4],[5,5,2,3817028,0,0,-6.4],[1,1.2,9,l,2.8,0,-6],[1.2,1.2,1.2,d,2.8,0,-6.4,1],[4.6,4.6,3.6,10134188,0,0,-12.8],[1.4,1.2,3.4,10134188,2,1.6,-15.6],[1.4,1.2,3.4,10134188,2,-1.6,-15.6],[1.4,1.2,2.8,10134188,-1.2,0,-15.2]]),t(i,[[5,12,12,5917242,-8,0,23],[4,4,13,10134188,-11.2,3.4,24],[4,4,13,10134188,-11.2,-3.4,24],[4.4,4.4,1,l,-11.2,3.4,30.4],[4.4,4.4,1,l,-11.2,-3.4,30.4],[4.4,4.4,1,l,-11.2,3.4,18],[4.4,4.4,1,l,-11.2,-3.4,18],[1.4,1.4,3,h,-11.2,3.4,32],[1.4,1.4,3,h,-11.2,-3.4,32],[1.6,1.6,7,l,-7,7.2,30.4,0,0,.6],[1.6,6,1.6,l,-3,8.4,33],[1.2,1.2,1.2,d,-11.2,0,27,1]]),e.motes(i,4,(x,b,S)=>{let p=e.fr(b*.5+x/4);S.x=-11.2,S.y=(x%2?3.4:-3.4)+Math.sin(b+x)*.8,S.z=34+p*7,S.s=1.6*(1-p)+.2,S.c=13159632}),e.stance([.18,-.95],[-.15,-1]);let m=e.grip(r,{strike:"blade",x:2,z:-14.4,carry:[0,.15,0]});t(m,[[4,2.4,3,8014378,-1.8,0,-.2],[3.4,3,6.4,10134188,.8,0,-3.6],[4.6,4.6,1.4,l,.8,0,-5],[4.6,4.6,1.4,l,.8,0,-7.2],[2,2,4,h,.8,0,-9.4],[2.8,2.8,1.4,d,.8,0,-11.6,1],[1.2,1.2,3,d,2.6,0,-4,1]])},Firefighter(n,e){let{A:t,g:i,I:s,H:r,R:a}=e,o=3025444,c=15259722,h=12633288,l=1842208;Jn(e,o),t(s,[[10.6,14.2,5,o,0,0,11.6],[10.8,14.3,2.2,c,0,0,24.6],[10.9,14.4,.8,h,0,0,24.6],[10.8,14.3,2.2,c,0,0,16.6],[10.9,14.4,.8,h,0,0,16.6],[10.8,14.3,2,c,0,0,10.4],[1,1.6,14,c,5.4,4,21],[1,1.6,14,c,5.4,-4,21],[1,.9,14,9077880,5.5,0,20],[4,14.4,3.4,o,-.6,0,29.8]]);for(let x of[1,-1])t(s,[[12,1.6,1.2,2762274,0,x*4.4,29.8],[1.4,2,4,2762274,5.6,x*4.4,26.6]]);t(s,[[5,6.4,14,12103840,-8.8,0,24],[5.2,6.6,1.2,9077880,-8.8,0,30.2],[2.4,2.4,2,6972504,-8.8,0,32],[1,9,1.4,2762274,-6.4,0,27.6],[1,9,1.4,2762274,-6.4,0,19.6]]),pi(e,x=>t(x,[[6,5.4,9.4,o,0,0,-5],[6.1,5.5,1.8,c,0,0,-7.4],[6.2,5.6,.6,h,0,0,-7.4]])),ui(e,l,15251498,{h:5}),cn(e,x=>{e.arm(x,o,l),t(x,[[5.2,5.2,2,c,0,0,-8],[5.3,5.3,.7,h,0,0,-8],[5,5,3.6,l,0,0,-12.8]])});let d=i(r,0,0,13.2);t(d,[[18,17,6,l,-.6,0,2.6],[13.4,12.6,3,l,-.8,0,6.6],[20,18,1.4,l,-1,0,-.2],[9,18.6,1.4,l,-10.4,0,-1.4,0,0,-.15],[15,1.8,1.8,3421242,-.6,0,8.6],[18.2,17.2,1,13146666,-.6,0,.9],[1.6,6.4,7.4,13117480,9,0,3.4],[1.8,4.2,4.8,tt,9.2,0,3.6],[1.9,2.2,2.6,13117480,9.3,0,3.8]]),e.stance([.25,-.92],[-.2,-.95]);let m=e.grip(a,{strike:"blade",x:1.4,z:-14,carry:[0,.1,0]});t(m,[[1.9,1.9,19,11542560,0,0,-7.4],[2.2,2.2,2,2763312,0,0,1.2],[6.6,1.6,7.6,Ti,3.3,0,-16.6],[1.2,1.8,7.8,14739182,6.8,0,-16.6],[2.8,2,3,3816e3,-1.6,0,-16.6],[1.4,1.6,2,Ti,-3.6,0,-16.6]])},Gunslinger(n,e){n.ownOff=1;let{p:t,A:i,I:s,L:r,R:a}=e,o=3814448,c=2761760,h=5917246,l=13145642;Fs(e,o,c,{under:h,ow:6,len:11.4,btn:l});for(let x of[-1,1])for(let b=0;b<5;b++)t(s,1.2,2.2,2.2,3810840,5.7,x*(3.6-b*1.8),25.6-b*2.4),t(s,1.3,1,1.2,l,6.2,x*(3.6-b*1.8),25.6-b*2.4);i(s,[[11,14.6,2.2,4862496,0,0,14.4],[1.2,3.4,2.6,l,5.8,0,14.4],[3,3,7,3810840,1,-7.6,11.6]]),Vi(e,3814448),ui(e,2760730,1380364,{h:6}),cn(e,x=>{e.arm(x,o,14857354),i(x,[[5.4,5.4,2,c,0,0,-10.4],[4.6,4.6,2.6,2760730,0,0,-12.4]])}),O0(e,8010416,10),e.stance([.2,-.95],[-.25,-1]);let d=x=>i(x,[[2.6,2.2,6,gr,-.8,0,3],[3,2.4,4,ao,0,0,-1],[1.5,1.3,14,ao,.7,.72,-10],[1.5,1.3,14,ao,.7,-.72,-10],[2,2.8,4,gr,-.6,0,-6],[2,2.9,1,9080728,.6,0,-16.4],[1.4,1.4,1.6,l,-.6,0,-2.8]]);d(e.grip(a,{strike:"blade",x:2,z:-13.4,carry:[-.3,-1.25,0],reach:18}));let m=e.grip(r,{strike:"blade",x:2,z:-13.4,carry:[.3,-1.25,0]});d(m),n.offOwn=m},Prodigy(n,e){let{A:t,I:i,R:s}=e,r=3810376,a=3021882;Jn(e,5910672);for(let h of[1,-1])t(i,[[10.4,4.6,16.4,r,0,h*4.9,21],[1.1,.6,6,15262940,5.6,h*2.2,24.6]]);t(i,[[1.4,14,16.4,r,-5.2,0,21],[10.6,14.2,1.6,a,0,0,13.4],[5,13,4.6,r,-5.6,0,29.6],[3,10,3,a,-7.8,0,27.2],[1.1,5,4,6963368,5.4,0,23]]),Vi(e,2765384,void 0,{d:2239036}),pi(e,h=>t(h,[[8.4,6.2,2.8,15262940,1.2,0,-11.6],[8.6,6.4,1,13117496,1.2,0,-12.6],[4,6.4,1.6,13117496,2.6,0,-10.6],[1.2,6.4,1,2763312,5.4,0,-11.4]])),cn(e,h=>{e.arm(h,r,1578e4),t(h,[[5,5,1.6,a,0,0,-10.4]])}),O0(e,4860538,11.4,15657696),e.stance([.18,-.9],[-.45,-1.75]);let c=e.grip(s,{up:1,x:1.4,z:-14,carry:[.75,-.55,0]});t(c,[[1.6,1.6,6,Ml,0,0,1],[2.2,2.2,1,Ml,0,0,-2.2],[1.8,1.8,3,2763312,0,0,-.4],[2.6,2.6,9,13146720,0,0,8.4],[3.2,3.2,7,14199408,0,0,14.6],[3,3,1,12094032,0,0,18.4]])},Sage(n,e){let{A:t,I:i,H:s,R:r}=e,a=2763308,o=1842206,c=8014368,h=10506456;Fs(e,a,o,{under:c,ow:5.2,len:14}),t(i,[[1.2,3.2,2.6,15262936,5.7,0,27.4],[1.3,1.8,2.6,3811914,6,0,26],[1.2,1,1,tt,5.9,0,22.6],[1.2,1,1,tt,5.9,0,20.4],[1.2,1,1,tt,5.9,0,18.2],[1,.5,4,tt,5.85,1.6,20,0,.5]]),Vi(e,2763300,1841688),cn(e,d=>{e.arm(d,a,1578e4),t(d,[[5.2,5.2,1.8,o,0,0,-10.2],[4.6,4.6,.8,15262936,0,0,-11.6]])}),t(s,[[1.4,6.4,1.6,12632252,10.3,0,3.6],[1.4,1.6,2,12632252,10.1,3.6,2.8],[1.4,1.6,2,12632252,10.1,-3.6,2.8]]),e.stance([.15,-.95],[-.05,-1.5]);let l=e.grip(r,{up:1,x:3,z:-14.6,strike:"keep",carry:[0,-.25,0]});t(l,[[5.6,4.6,.9,5911576,0,2.4,0,0,-.28],[5.6,4.6,.9,5911576,0,-2.4,0,0,.28],[5.2,4.2,.8,15260864,0,2.2,.7,0,-.28],[5.2,4.2,.8,15260864,0,-2.2,.7,0,.28],[5.8,1.2,1.4,3809296,0,0,-.2],[1,1,.4,h,0,1.8,1.3,1],[1,1,.4,h,0,-2,1.3,1]]),e.motes(l,9,(d,m,x)=>{let b=e.fr(m*.7+d/9),S=d*2.4+m;x.x=Math.cos(S)*1.6*(1+b),x.y=Math.sin(S)*2.4*(1+b),x.z=1.6+b*12,x.s=1.6*(1-b)+.3,x.c=b<.3?15255807:d%2?h:8007872})},Patriot(n,e){n.ownHead=1;let{p:t,A:i,g:s,I:r,H:a,L:o,R:c,live:h}=e,l=3102152,d=4880616,m=2376606,x=14166570,b=12066346,S=15790320,p=13159638,y=7334143,v=923170;Jn(e,l),i(r,[[1.8,13,9.6,p,5.4,0,24.2],[1.6,12.6,9.6,p,-5.4,0,24.2],[1.2,5,4.6,15001840,5.3,0,17.6],[1.2,1.6,4.6,m,5.35,3.4,17.6],[1.2,1.6,4.6,m,5.35,-3.4,17.6],[10.8,14.4,2,15264496,0,0,14.6],[1.2,3.4,2.6,p,5.9,0,14.6],[1.3,1.6,1.4,y,6.1,0,14.6,1]]),e.pix(r,["R         R","RR       RR"," RRR   RRR ","  RRRRRRR  ","    RRR    ","     R     "],{R:x},{x:6.4,z:24.6,k:.85,d:1}),i(r,[[11.6,15.6,2.6,x,0,0,28.8],[1.4,6,3.2,x,6,0,27],[1.5,2.4,2.4,b,6.3,0,26.6]]);let M=s(r,-5.8,4,28.4);i(M,[[1.2,3.2,9,x,0,0,-4.5],[1.3,3.4,1.2,b,0,0,-8.6]]),h.push((w,f)=>{M.rotation.y=.7+n.flow*.8+Math.sin(f*4)*.14,M.rotation.x=-.35+Math.sin(f*2.6)*.08-(n.swS||0)*.45}),e.cape(r,{x:-6.6,z:27.4,len:21,w:16,w2:21,c:x,c2:12854308,lin:9049120,n:5,wrap:2.6}),pi(e,w=>i(w,[[5.9,5.4,6,l,0,0,-3.2],[2.2,5.8,3.4,S,3,0,-6.2],[1.4,3,1.6,x,4.2,0,-6.2],[6.2,5.8,4.4,x,.2,0,-9.4],[1.4,5.9,4,S,3.2,0,-9.8]])),ui(e,S,x,{h:3.6}),cn(e,w=>{e.arm(w,p,S,{w:4.6}),i(w,[[8.6,8.6,4.6,l,0,0,.8],[8.8,8.8,1.2,S,0,0,-1.8],[8,8.4,1.4,d,-.2,0,-3],[7.2,8,1.2,S,-.4,0,-4.2],[6.4,7.4,1.2,l,-.6,0,-5.2],[5.6,5.6,4.6,l,0,0,-9.6],[5.8,5.8,.8,x,0,0,-7.4]])}),i(c,[[5.6,5.6,4.2,x,0,0,-13.4],[5.8,5.8,1,b,0,0,-11.2],[1.2,4.4,1.4,y,2.95,0,-14.4,1]]),i(o,[[5.2,5.2,3.6,S,0,0,-13.4]]),Sf(e,o,3.2,1,p,2.6,0,-10.4),wl(e,o,2.2,y,3.2,0,-10.4,1),i(a,[[16,17,14,l,-.2,0,8.2],[13,15,3,l,-.6,0,16.4],[10,12,1.6,d,-1,0,18.2],[1.2,15.4,7.4,v,8.2,0,9.2],[1.4,15,4.6,p,8.2,0,3.2],[1.5,1,3.2,6975616,8.95,2.2,3],[1.5,1,3.2,6975616,8.95,0,3],[1.5,1,3.2,6975616,8.95,-2.2,3],[1.4,15.6,1.2,x,8.4,0,13.4],[1.4,1.2,7,x,8.4,7.6,9.6],[1.4,1.2,7,x,8.4,-7.6,9.6],[1.6,2.4,4.4,x,8.2,0,15.6],[13,2.4,1,x,-1.2,0,19.4],[16.4,17.4,1,m,-.2,0,1.4]]),e.pix(a,["CC         CC"," CCC     CCC ","  CCCC CCCC  ","    CCCCC    ","      C      "],{C:[y,1]},{x:8.95,z:9.6,k:.9,d:.8});for(let w of[1,-1]){i(a,[[3,1.2,3,p,1.6,w*8.9,7.4],[2,1.4,2,y,1.6,w*9.3,7.4,1]]);let f=s(a,-2,w*8.4,10.4,0,-.28,0);[[13,S],[14.6,d],[12.4,l],[10,S],[7.6,d]].forEach(([u,_],A)=>{let E=s(f,-A*1.4,0,0,-w*(.08+A*.17),0,0);i(E,[[1.8,3.2,u,_,0,0,u/2],[1.9,2,2.4,A%2?S:d,0,w*.5,u-.6]])}),i(f,[[3.4,3.4,3.4,x,-1.8,w*.6,1]])}e.stance([.35,-.55],[-.25,-1.3]);let g=e.grip(c,{x:1,z:-14,strike:"keep"});e.motes(g,8,(w,f,u)=>{let _=f*9+w*.8,A=e.fr(f*1.4+w/8);u.x=Math.cos(_)*(3.4+A*1.6),u.y=Math.sin(_)*(3.4+A*1.6),u.z=-1+A*4,u.s=1.2*(1-A)+.3,u.c=w%3?y:15268863})},Phantom(n,e){let{A:t,I:i,R:s,aura:r}=e,a=2775624,o=2050618,c=3500630,h=7332e3;e.eyes(7332e3,10485744),n.clear(n.legL,n.legR),Jn(e,a),Jr(e,a,o,{w:21,rag:2.6}),e.robe({c:a,d:o,e:c,z:15.4,len:15,a:[11,15],b:[15,21],n:3,rag:3.6,f:o,fw:3.4}),t(i,[[1,1.2,13,h,5.4,0,21,1]]),e.hood(2775624,3832418,{d:o}),cn(e,d=>{e.arm(d,a,h),e.sleeve(d,a,{w:7.6,e:c,in:663576}),t(d,[[4,4,3.4,h,0,0,-13.6,1]])}),e.motes(r,16,(d,m,x)=>{let b=e.fr(m*.35+d/16),S=d*2.4+m*.9+b*3;x.x=Math.cos(S)*(8+b*6),x.y=Math.sin(S)*(9+b*6),x.z=4+b*34,x.s=(2.6-b*2)*(d%3?1:1.4),x.c=b<.25?12582888:d%2?h:3844216}),e.stance([.3,-.7],[-.3,-.7]);let l=e.grip(s,{x:2,z:-16.4,strike:"keep"});wl(e,l,2.2,10485744,0,0,0,1),e.motes(l,6,(d,m,x)=>{let b=m*4+d;x.x=Math.cos(b)*3.4,x.y=Math.sin(b)*3.4,x.z=Math.sin(m*3+d)*2,x.s=1,x.c=h})},Pyromancer(n,e){let{p:t,A:i,g:s,I:r,L:a,R:o}=e,c=3811876,h=2760218,l=4863534,d=14250026,m=6957596;e.eyes(16747050,16760928),Jn(e,c),i(r,[[1,1.2,13,d,5.3,2,21],[1,1.2,13,d,5.3,-2,21]]),Jr(e,m,4857364,{w:20}),e.robe({c,d:h,e:l,z:15,len:11.5,a:[11.4,15],b:[15,20],n:2,rag:2,f:h,fw:3.6,fe:d}),i(r,[[11,14.6,2.4,9054746,0,0,15.6]]);let x=s(r,4,4.6,14.4);i(x,[[1,2,6,9054746,0,0,-3],[1,1.6,1.4,d,0,0,-6.4]]),pi(e,p=>i(p,[[5.8,5.2,5,h,0,0,-6]])),ui(e,Gn,2759184),e.hood(m,9058852,{d:4857364}),cn(e,p=>{e.arm(p,c,2759188),e.sleeve(p,c,{w:7,e:d})});let b={n:22,r:3.4,h:16,s:3.6,cols:[16773280,16762968,16747056,16734748,12593680]};e.flame(a,2,0,-15.6,b),e.stance([.4,-.55],[-.4,-.55]);let S=e.grip(o,{x:2,z:-15.6,strike:"keep"});e.flame(S,0,0,0,b),t(S,2.4,2.4,2.4,16769152,0,0,.6,1)},Chronomancer(n,e){let{A:t,g:i,I:s,R:r,live:a,aura:o}=e,c=2105900,h=1381918,l=6965802,d=7329535;Fs(e,c,h,{under:l,ow:5.4,len:13}),t(s,[[1.2,3,2.4,15262936,5.7,0,27.4],[1.3,1.6,4,3832504,6,0,25.6],[1,.6,5,tt,5.85,1.2,19.6,0,.6],[1.2,1,1,tt,5.9,0,22.4],[1.2,1,1,tt,5.9,0,19.6]]),Vi(e,c,1841688),cn(e,b=>{e.arm(b,c,1578e4),t(b,[[5.2,5.2,1.8,h,0,0,-10.2]])});let m=i(o,-10,0,25);for(let b=0;b<36;b++){let S=b/36*Math.PI*2;e.veil(m,.8,b%3?1.6:2.6,b%3?1.6:2.6,b%3?3844320:d,0,Math.cos(S)*19,Math.sin(S)*19)}for(let b=0;b<12;b++){let S=b/12*Math.PI*2;e.veil(m,.8,1.4,3.4,12579071,0,Math.cos(S)*15.6,Math.sin(S)*15.6,S,0,0)}e.veil(m,.8,1.2,11,d,.2,0,4.6),e.veil(m,.8,1.2,8,d,.2,3,-1,1.2,0,0),a.push((b,S)=>{m.rotation.x=S*.25}),e.stance([.2,-.9],[-.12,-1.25]);let x=e.grip(r,{up:1,x:2.6,z:-15.6,strike:"keep"});Sf(e,x,3.8,1.4,tt,0,0,0),Sf(e,x,3.1,1.6,15268095,.2,0,0,1),t(x,[[1.7,.5,2.6,h,.6,0,1.1],[1.7,1.8,.5,h,.6,.8,0],[1.6,1.6,1.6,tt,0,0,4.4],[2.2,.8,.8,tt,0,0,5.6]]),e.motes(x,6,(b,S,p)=>{let y=e.fr(S*.6+b/6),v=b*1.05+S*1.3;p.x=.4,p.y=Math.cos(v)*(4.6+y*3),p.z=Math.sin(v)*(4.6+y*3),p.s=1.2*(1-y)+.2,p.c=d})},Beastmaster(n,e){let{p:t,A:i,I:s,H:r,R:a}=e,o=12882024,c=6965806,h=9077880,l=6972504,d=5913120;Jn(e,c),i(s,[[1.2,1.8,17,Gn,5.6,0,22,0,.6],[1.2,1.8,17,Gn,5.7,0,22,0,-.6],[1.6,2.4,2.4,10129536,6.2,0,22.4],[1,6,6,o,5.1,0,26.6]]),vl(e,Gn,14.6,{buckle:10127978}),i(s,[[3,3.4,3.4,c,4.6,5,12.6],[10.8,14.4,4,5913120,0,0,11.6]]),Jr(e,h,l,{w:21,q:13,rag:2.4});for(let x=0;x<6;x++)t(s,3,3,2.4,x%2?h:10130568,-3+x*5%7-3,-8+x*3.2,30);pi(e,x=>i(x,[[5.9,5.4,9,4868676,0,0,-5],[6.2,5.8,1,Gn,0,0,-3.4],[6.2,5.8,1,Gn,0,0,-6.6]])),ui(e,6965802,h,{h:6}),cn(e,x=>{e.arm(x,o,o,{w:4.8}),i(x,[[5.6,5.6,4.6,c,0,0,-10.2],[5.8,5.8,.8,Gn,0,0,-8]])}),i(r,[[3,11,6,d,8.4,0,1.4],[2.4,8,3.4,d,8.8,0,-1.6],[1.6,4,2,d,9.4,0,-3.4],[1.4,5,1.4,d,9.6,0,4.6]]),e.stance([.3,-.95],[-.2,-1.1]);let m=e.grip(a,{up:1,x:1.2,z:-14,carry:[.35,-.2,0],reach:26});i(m,[[1.6,1.6,36,gr,0,0,4],[2,2,2.4,Gn,0,0,20.6],[1.4,3.6,6,Ti,0,0,24.6],[1.2,2.4,3,Ti,0,0,28.6],[1,1,2,13685980,0,0,31]])},Voidwalker(n,e){let{p:t,A:i,g:s,I:r,R:a,live:o,aura:c}=e,h=1315882,l=921120,d=1842232,m=9067248,x=[14207231,16777215,11043071];e.eyes(10506456,12615935),n.clear(n.legL,n.legR),Jn(e,h),Jr(e,h,l,{w:21,rag:2});let b=e.robe({c:h,d:l,e:d,z:15.4,len:15,a:[11,15],b:[16,22],n:3,rag:3.2}),S=e.cape(r,{x:-6.2,z:27.6,len:24,w:18,w2:24,c:h,c2:1579066,lin:657944,n:5,rag:2});b.forEach((v,M)=>{for(let g=0;g<4;g++)t(v,.6,.9,.9,x[g%3],e.rnd(M*9+g)>.5?6:-6,(e.rnd(M*5+g)-.5)*14,-1-e.rnd(M*3+g)*4,1)}),S.forEach((v,M)=>{for(let g=0;g<4;g++)t(v,.6,.9,.9,x[g%3],-1,(e.rnd(M*5+g+40)-.5)*16,-1-e.rnd(M*3+g+40)*4,1)});for(let v=0;v<8;v++)t(r,.6,.9,.9,x[v%3],5.3,(e.rnd(v)-.5)*11,15+e.rnd(v+7)*12,1);e.hood(1842228,2763336,{d:l}),cn(e,v=>{e.arm(v,h,2759232),e.sleeve(v,h,{w:7.4,e:d})}),i(a,[[1,1,9,m,2.5,.6,-8.6,1],[1,1,4,m,2.5,-.8,-5.6,1]]),e.motes(c,10,(v,M,g)=>{let w=e.fr(M*.3+v/10);g.x=-4+Math.cos(v*2.4)*6,g.y=Math.sin(v*2.4)*8,g.z=2+w*6,g.s=2.6-w*2,g.c=v%2?2759248:1708080}),e.stance([.3,-.75],[-.15,-1.3]);let p=e.grip(a,{up:1,x:2,z:-19,strike:"keep"});wl(e,p,2.3,328458,0,0,0);let y=s(p,0,0,0);for(let v=0;v<16;v++){let M=v/16*Math.PI*2;t(y,1,1.6,1.6,v%2?m:13150463,0,Math.cos(M)*4.2,Math.sin(M)*4.2,1)}o.push((v,M)=>{y.rotation.x=M*2.2}),e.motes(p,8,(v,M,g)=>{let w=e.fr(M*1.2+v/8),f=v*.8-M*3;g.x=0,g.y=Math.cos(f)*7*(1-w),g.z=Math.sin(f)*7*(1-w),g.s=1.2*(1-w)+.2,g.c=v%2?m:14733567})},Exorcist(n,e){let{p:t,A:i,g:s,I:r,H:a,L:o,R:c}=e,h=2105900,l=1447711,d=2763832,m=15261896;Jn(e,h),e.robe({c:h,d:l,e:d,z:15,len:13.6,a:[11.2,14.6],b:[14.6,18.4],n:3,f:l,fw:2.6}),i(r,[[1.2,3,1.6,16185074,5.6,0,28.2],[1,1,12,l,5.3,0,21]]);for(let S=0;S<5;S++)t(r,1.1,.8,.8,3816520,5.6,0,26-S*2.2);for(let S of[1,-1])i(r,[[1.2,2.6,17,m,5.6,S*3.6,21.4],[1.3,1.6,.6,tt,5.8,S*3.6,15.4],[1.3,.6,1.6,tt,5.8,S*3.6,15.4],[1.2,2.6,4,m,-5.6,S*3.6,27]]);i(r,[[1.2,1,5,tt,6.1,0,21.8],[1.2,3.4,1,tt,6.1,0,23],[1,.5,4,12099680,5.9,1,25.4,0,.5],[1,.5,4,12099680,5.9,-1,25.4,0,-.5]]),pi(e,S=>i(S,[[5.8,5.2,5,l,0,0,-6]])),ui(e,1710622,1052690),cn(e,S=>{e.arm(S,h,1578e4),e.sleeve(S,h,{w:6.6,e:l})}),i(a,[[1.2,9.4,3.6,10132118,9.1,0,1.6],[1.2,3,1.2,10132118,9.2,0,3.8]]);let x=s(o,2.4,0,-15.6);i(x,[[4.6,2.6,6.2,1710624,0,0,0],[4.2,2.8,5.6,m,.3,0,0],[.4,2.7,3,tt,2.4,0,.4],[.4,2.7,1,tt,2.4,0,1.2],[4.8,.6,.8,13117480,-.4,0,-3.6]]),e.stance([.25,-1.15],[-.2,-.95]);let b=e.grip(c,{hang:1,x:1,z:-14});i(b,[[.6,.6,9,12099680,0,0,-4.5],[4.6,4.6,4.4,tt,0,0,-11.2],[3.2,3.2,1.4,tt,0,0,-8.4],[1.6,1.6,1.4,tt,0,0,-7.2],[5,5,1,12092970,0,0,-13.6],[1.2,1.4,2.6,16767072,2.35,0,-11.2,1],[1.4,1.2,2.6,16767072,0,2.35,-11.2,1],[1.4,1.2,2.6,16767072,0,-2.35,-11.2,1]]),e.motes(b,8,(S,p,y)=>{let v=e.fr(p*.8+S/8);y.x=Math.sin(S*2.4)*2*(1+v*2),y.y=Math.cos(S*2.4)*2*(1+v*2),y.z=-10+v*12,y.s=1.2*(1-v)+.2,y.c=v<.4?16773280:16760896})},"Gravity Mage"(n,e){let{p:t,A:i,g:s,I:r,R:a,live:o,aura:c}=e,h=2761784,l=1972778,d=8014552,m=10514687,x=3810400;Fs(e,h,l,{under:3813456,ow:3.6,len:10,collar:!1}),i(r,[[1,1.2,15,d,5.6,2.6,21],[1,1.2,15,d,5.6,-2.6,21],[1.4,3,3,m,5.9,0,25.4,1],[1.5,1.4,1.4,14733567,6.1,0,25.6,1],[10.8,14.4,1.8,4860538,0,0,14.8]]);for(let v of[1,-1])i(r,[[6,2,7,h,-1.6,v*7.6,31.6],[6,.6,7,d,-1.6,v*6.7,31.6]]);i(r,[[2,13,7,h,-5.2,0,31.6]]),e.cape(r,{x:-6.4,z:28,len:22,w:18,w2:23,c:x,c2:3416154,lin:5913248,n:5,wrap:3}).forEach((v,M)=>{for(let g=0;g<3;g++)t(v,.6,.9,.9,g%2?16777215:13152511,-1,(e.rnd(M*7+g)-.5)*15,-1-e.rnd(M*3+g)*3,1)}),Vi(e,h),ui(e,4860538,2759242,{h:5}),cn(e,v=>{e.arm(v,h,1578e4),i(v,[[5.4,5.4,2,d,0,0,-10.4]])});let S=[[0,1],[1.6,.8],[3.2,1.1],[4.7,.7]].map(([v,M],g)=>{let w=s(c,0,0,0);return i(w,[[4*M,3.6*M,3.4*M,8022618,0,0,0],[2.6*M,3*M,1.6*M,10127992,.6,0,1.6*M],[2*M,2*M,1.4*M,5917760,-.8,.8,-1.6*M]]),{q:w,a0:v,i:g}});o.push((v,M)=>{S.forEach(g=>{let w=g.a0+M*.55;g.q.position.set(Math.cos(w)*17,Math.sin(w)*17,22+Math.sin(M*1.3+g.i*2)*5+g.i*3),g.q.rotation.set(M*.4+g.i,M*.3,M*.5)})}),e.stance([.35,-.75],[-.25,-1.1]);let p=e.grip(a,{up:1,x:2,z:-17,strike:"keep"});wl(e,p,2,328458,0,0,0);let y=s(p,0,0,0);for(let v=0;v<14;v++){let M=v/14*Math.PI*2;t(y,1,1.4,1.4,v%2?d:m,Math.cos(M)*3.8,Math.sin(M)*3.8,0,1)}o.push((v,M)=>{y.rotation.z=M*2.6})},Druid(n,e){let{p:t,A:i,I:s,H:r,L:a,R:o}=e,c=3828266,h=2775584,l=4880948,d=6965802,m=9071178,x=9170571;e.eyes(10157936),Jn(e,d),i(s,[[1.2,1.8,17,h,5.6,0,22,0,.6],[1,3,3,l,5.6,-2.8,25.6],[1,2.4,2.4,l,5.6,2.4,19.4]]),e.robe({c:5914664,d:4863008,e:d,z:15,len:7.6,a:[11,14.6],b:[13.4,17.4],n:2,rag:2.2}),i(s,[[11,14.6,1.6,9075274,0,0,15.2]]),Jr(e,c,h,{w:21,rag:2.8}),e.cape(s,{x:-6.4,z:27,len:20,w:17,w2:22,c,c2:h,lin:2771486,n:5,wrap:3,rag:2.2}),pi(e,p=>i(p,[[5.8,5.2,9,5914664,0,0,-5],[6,5.4,1,3811864,0,0,-3],[6,5.4,1,3811864,0,0,-7]])),ui(e,d,Gn,{h:4}),cn(e,p=>{e.arm(p,c,8018490),e.sleeve(p,c,{w:7,e:l})}),e.hood(3824168,l,{d:2771486});for(let p of[1,-1])i(r,[[2,2,8,m,-2,p*6,22.4,0,p*.25],[2,2,6,m,-2,p*8.4,28.4,0,p*.5],[2,2,5,m,-2,p*11,31.4,0,p*.9],[1.8,1.8,5,m,.4,p*7,28.6,0,-p*.2,.4],[1.8,1.8,4,m,-2,p*10.4,25.4,0,p*1.2],[1.6,1.6,3.4,11044970,-1.6,p*12.6,33.8,0,p*.4]]);let b={n:20,r:3.2,h:15,s:3.4,cols:[15269848,12124058,x,3852378,1735226]};e.flame(a,2,0,-15.6,b),e.stance([.4,-.6],[-.4,-.6]);let S=e.grip(o,{x:2,z:-15.6,strike:"keep"});e.flame(S,0,0,0,b),t(S,2.2,2.2,2.2,14221256,0,0,.6,1)},Cyborg(n,e){let{A:t,I:i,H:s,L:r,R:a,live:o}=e,c=5922920,h=8028812,l=3817544,d=7329535;Jn(e,c),t(i,[[1.6,12,9,h,5.4,0,24.4],[1.2,3.6,3.6,d,6.4,0,24.6,1],[1.4,5,5,l,6,0,24.6]]);for(let y=0;y<3;y++)t(i,[[1.4,4.6,2,h,5.4,2.6,18.6-y*2.3],[1.4,4.6,2,h,5.4,-2.6,18.6-y*2.3]]);t(i,[[11,14.6,2,l,0,0,14.2],[11,15,1.6,h,0,0,28.8],[1.6,12,10,h,-5.4,0,23.6]]),e.arm(a,c,10134702,{w:5}),t(a,[[5.6,5.6,5,h,0,0,-9],[5.8,5.8,4.6,10134702,0,0,-13.4],[1.2,5.8,1,l,2.4,0,-12]]),e.arm(r,6975608,9081500,{w:5}),t(r,[[5.4,5.4,2,l,0,0,-6.4],[1,1,9,d,2.7,0,-8,1],[5.6,5.6,4.4,9081500,0,0,-13.2],[1,1,1,d,2.9,1.6,-13,1],[1,1,1,d,2.9,-1.6,-13,1]]),cn(e,y=>t(y,[[7.6,7.6,4.6,h,0,0,.6],[8,8,1,l,0,0,-1.6]])),pi(e,y=>t(y,[[6.6,6,6,6975608,.2,0,-3],[2,5.6,3,h,3,0,-6.4],[1,1,1,d,4,0,-6.4,1],[6.8,6.2,4.4,c,.2,0,-9.4]])),ui(e,l,6975608);for(let y of[1,-1])t(s,[[4,2,5,l,0,y*9.6,7.4],[2,1.4,2,d,1.4,y*10.4,7.4,1]]);t(s,[[1.2,1.2,6,l,4.6,-9.8,3.6,0,0,.6],[1.6,1.6,1.6,l,7.4,-9.6,1.4]]);let m=e.ropes(10,9100543,1),x=e.v3(0,0,0),b=e.v3(0,0,0),S=e.v3(0,0,0),p=e.v3(0,0,0);o.push((y,v)=>{let M=Math.floor(v*16);for(let g=0;g<2;g++){e.at(r,2,0,-14,x);let w=e.rnd(M+g*13)>.3;p.copy(x);for(let f=0;f<5;f++){if(!w){m.set(g*5+f,x,x,.01);continue}S.set(x.x+(e.rnd(M+f*3+g*7)-.5)*12,x.y+(e.rnd(M+f*5+g)-.5)*12,x.z+(e.rnd(M+f*7+g*3)-.3)*14),b.copy(p).lerp(S,.6),m.set(g*5+f,p,b,.7),p.copy(b)}}}),e.stance([.25,-.8],[-.25,-.8])},Illusionist(n,e){let{A:t,g:i,I:s,H:r,L:a,R:o,aura:c}=e,h=2105900,l=1381918,d=10491928,m=15790320;Fs(e,h,l,{under:d,ow:5.4,len:9,tail:6,collar:!1,btn:tt}),t(s,[[1.1,2.6,5,m,5.6,0,26.4],[1.3,1.6,1.6,13113368,6,0,28.2],[1.2,1.6,2.2,13113368,6,1.5,28.2],[1.2,1.6,2.2,13113368,6,-1.5,28.2],[1.2,1,1,tt,5.9,0,22],[1.2,1,1,tt,5.9,0,19.6]]),e.cape(s,{x:-6.6,z:28,len:24,w:19,w2:25,c:l,lin:d,n:5,wrap:3.6});for(let p of[1,-1])t(s,[[2,1.4,9,l,-3.6,p*8.6,32.4,0,p*.2],[2,.6,8,d,-3.4,p*7.8,32.4,0,p*.2]]);t(s,[[1.4,15,8,l,-6,0,32]]),Vi(e,h,1381391),cn(e,p=>{e.arm(p,h,m),t(p,[[5,5,1.6,m,0,0,-11.2]])});let x=i(r,-.5,0,15.8,0,-.06,0);t(x,[[22,22,1.4,l,0,0,0],[14,14,12,h,-.4,0,6.6],[14.4,14.4,2.4,13113368,-.4,0,2.2],[14.6,14.6,.8,2763830,-.4,0,12.4]]),t(r,[[1.4,7,1.6,l,10.3,0,3.4],[1.4,1.6,2.2,l,10.3,4,4.3],[1.4,1.6,2.2,l,10.3,-4,4.3],[1.4,1.2,1.2,l,10.3,5,5.6],[1.4,1.2,1.2,l,10.3,-5,5.6]]);let b=i(a,2,0,-15.6);t(b,[[.5,3.2,4.6,m,0,0,0],[.55,1.2,1.2,13113368,.05,0,.4]]),e.motes(c,8,(p,y,v)=>{let M=e.fr(y*.5+p/8),g=p*2.4+y;v.x=Math.cos(g)*(10+M*4),v.y=Math.sin(g)*(10+M*4),v.z=10+M*30,v.s=1.4*(1-M)+.2,v.c=p%2?13664511:16777215}),e.stance([.3,-.9],[-.2,-1.3]);let S=e.grip(o,{up:1,x:2.4,z:-15,strike:"keep"});for(let p=0;p<4;p++){let y=(p-1.5)*1.3,v=(p-1.5)*.32;t(S,[[.5,3.4,4.8,p%2?m:16183524,-p*.1,y,0,0,v],[.55,1.2,1.2,p%2?13113368:l,.05-p*.1,y+Math.sin(v)*-.6,Math.cos(v)*.6,0,v]])}}},k0={"Wolf Form"(n,e){n.ownHead=1,n.clear(n.head,n.legL,n.legR);let{A:t,g:i,I:s,H:r,live:a}=e,o=2502730,c=1581114,h=3424350,l=4861984,d=9071178,m=2759184,x=3810324,b=15788760,S=16764992,p=14200896;Fs(e,o,c,{under:10132104,ow:6,len:10.6,collar:!1,btn:h}),t(s,[[1.1,2.4,5,15920344,5.7,0,26],[1.3,1.4,8,11542560,6,0,23.2],[1.4,2.2,1.6,8392720,6.1,0,19.4],[1.4,2.6,3,p,5.9,4.8,24.6],[1.5,1.2,1.2,16773280,6.1,4.8,25,1],[10.8,14.4,1.8,c,0,0,15],[12,16,3,13148256,-.4,0,29.4],[6,14,4.4,l,-4,0,31.2],[2,12,2,m,-6.8,0,29.6]]);let y=i(s,-5.6,0,14.4,0,.85,0);t(y,[[5.2,5.2,3,m,0,0,-1],[5,5,12,l,0,0,-6.4],[4,4,4.4,d,0,0,-14]]),a.push((M,g)=>{y.rotation.x=Math.sin(g*(3+7*n.flow))*.35-(n.swS||0)*.5,y.rotation.y=.85+n.flow*.35}),pi(e,M=>t(M,[[6.4,6,9.4,2766160,0,0,-5],[6.6,6.2,1.2,c,0,0,-1.2],[9,6.6,3,x,1.6,0,-11.8],[9.2,6.8,.9,1707526,1.6,0,-13],[1.4,1,1.6,b,6.4,1.8,-12],[1.4,1,1.6,b,6.4,-1.8,-12]])),cn(e,M=>{e.arm(M,o,l,{w:5.4,l:12.6}),t(M,[[6.2,6.2,2.2,c,0,0,-10.4],[6.4,6.4,1.6,d,0,0,-12],[5.8,5.8,4.4,l,0,0,-14.2]]);for(let g=-1;g<=1;g++)t(M,[[1.2,1.2,4,b,2.2,g*1.9,-17.8,0,0,-.35]])}),t(r,[[13,14,12,l,-.5,0,6.6],[11,12,3,m,-1,0,13.4],[8,8,6.4,d,9,0,3.6],[6,7,2.4,l,9.4,0,7.2],[2.2,3.2,2.2,1052688,13.3,0,5.8],[7,7.4,1.6,8394776,9.5,0,.4],[1,1,1.6,b,12.6,2.4,1.2],[1,1,1.6,b,12.6,-2.4,1.2],[1,1,1.4,b,12.6,.9,1.4],[1,1,1.4,b,12.6,-.9,1.4],[6,15,3,m,-1,0,-.6],[1,2.4,2,S,6.2,3.2,8.6,1],[1,2.4,2,S,6.2,-3.2,8.6,1],[1.2,3,1,m,6.3,3.2,10.2],[1.2,3,1,m,6.3,-3.2,10.2]]);for(let M of[1,-1])t(r,[[6,2.4,6,l,0,M*7.6,4,0,M*-.2],[3,3,7,l,-2,M*4.8,16,0,M*-.15],[1,1.6,4,d,-.4,M*4.8,15.8,0,M*-.15]]);let v=i(r,0,0,13.6,0,-.1,0);t(v,[[14.6,14.6,4.4,o,-1,0,1.8],[15,15,1.2,c,-1,0,-.2],[6,13,1.2,1052696,6.4,0,-.4],[1,3,3,p,6.2,0,2.4],[1.1,1.6,1.6,16773280,6.3,0,2.4,1]]),e.stance([.35,-.55],[-.35,-.55])}};var Wi={"Gloom Eye":{k:1.154,jaw:31,glow:"",pal:[722194,16312799,2363688,3613770,6377086,4929892,7564182,13872040,8481485,10774909,9318197,8868713,5382193,12420498,15913151,16038063],rows:["           feegefffaa           ","         fggggffffgeeca         ","        ggefegggggffffdh        ","      gefffggefeegfeefdcja      ","     efffgggffacaaacfeedcaa     ","     nffggffccljjllaadffddc     ","    ffdggdcflnnppoojmdcdfdcd    ","   efdgedajjoobbbboopjcafddad   ","   fdeefaljbbbbbbbbboonaaddcc   ","  effedaljobbbbbbbbboopnmddcaa  ","  edffdmnpobbbbbbedejpppjaddaa  "," dddffajnooobbbobgeefjophadddaa "," cedfmlnpooobbbobbfeefjppladdac "," cdffcljhooobbdghbaaeedoppcdddd ","hdeffljppoobbbdiaaaacecoopadddcc","dffdflljpoooobdiaaaacidpphaddaca","fffdfdljhppooofgfaaciiappladcjla","eefdfgllhpppoonegdcdiimppjddcmna","eeffcgfljlhppoonfeiifdppnadccdha","egfffceecjnppooomccccppjacdcddca","degfffcdedlnpnppoooppnjjafacddda","ddeeffccdggfajjnohpjjaccffadfdda","fdfffedfeffeefgcalaaeaaffcacfdaa","fdeeddggeeeeeeefceceeeeaacecdddc","feedeeecaaaaececeeffddacmmcladdn","fedfgecmmcmkkmcccmaccmkmmmafafdn","eddfeacccdcmmkkkkkkkkmmcmacdcfda","fceeaahaoaaommmalmclmchcnaddacda","dcdaaaaaoaaomohahlaohoaaaadcaaa ","ddeaaaaaaaaaahhahoabmoaaaddaacaa"," efaaaaaaaaaaaaaaaaaaaaaaaaaana "," eaaaaaaaaaaaaaaaaaaaaaaaaaacnc "," aaaaaaccacaaaaaaaaaaaaaaafddad ","  aaaahaccmmaaaaacaacaaaccdaaa  ","  acahhaaammmacaaccaccaacdfaaa  ","   cclhaahamcmmmmcccccbaddfaa   ","   fccacjhaaolmcccacaaoaafdaa   ","    dakmnnahhaaccmoahcnacada    ","     ecmmkcmhacoclonhcccddc     ","     ceeckkmjcmhfchcnckdfcd     ","      cffcakmkkkkmckccdfaa      ","        fegccccmmcccdddc        ","         eeegeeeeeggfdc         ","           dfdfaaaacc           "]},"Banshee Phantasm":{k:.954,jaw:21,glow:"a",pal:[14743025,461340,1777977,12837857,4345445,5794177,10075332,2831436,9086643,11324624,7308693],rows:["     djbefkechgj    ","    dhcefjjjhbbig   ","   deefjkfdjfebhge  ","  dkfeddjkdggdecgjb ","  dffddiiakjjagcggb "," jekgihhcddddffhcgcb"," jbhebccbdddbbhhcijb","jcbbbbbbbdddbbbcbgjb","jibbcaebbkddbbebbhd ","jbbbddabcgddbkakbhh ","cbbbkddbedddckadchh ","gbfcbcccddhacbcbchj ","kbfdbbcddeckdccbbhh ","fckgcedddcdcdfhdbhg ","bceghjddgjhiddedbig ","cchjhjddbbccjdedbig ","cchefdjebbbbcdhbbgk ","cchefdjbbbbbcdcbbgb ","ccefkdbbbbbbejbbghb ","ccefkgbbbbbbibccfgb ","cchfebbbbbbbibccfgb ","ccffjbbbbbbeibhcfgb ","ccfijbbbbbbfcbehkeb ","cccfhbbbbbbkbbeckec ","cchfjbbbbbbkbbeekec ","cchfjbbbbbbkbbbkkkc "," ccejfbbbbeebbbikec "," ccfjihbgbjbcbbgkefh","  heihiidbcbcbbgkck ","  cefcbccjbchcbgbck ","   chgckdechhhbgbb  ","    cfgjbchhehbgb   ","     cccchhhehcg    ","      ccchheech     "]},"Chitin Horror":{k:1.292,jaw:-1,glow:"abc",pal:[15159632,11801897,13576269,722708,3552082,5596290,6980768,4673133,8498371,1840428,5639963,16241621],rows:["       fghfhhedhideh       ","     hhhffhhedgfiejeed     ","    eeehhhhedfffihfdeje    ","   eeeeeeddhgghhfefgddjd   ","  eeeeejdgggggghfieggedj   "," eeeeedggggggggghfhffghd   "," eeeedgfggiggggghhihfggf   ","hheejhffhgdgigggheihggdhd  ","heedhfhghjaajgggfhihfgdjhd ","heejggffhhbajgggffiffdljhd ","eddhhdfggfdkdigggffigfbjddd","ddhhdbbdhffffffgggfigfeeejd","dhfjkalcdifffhiggghhhggfaed","dhfhkcccdhghfhgggfhghgffkcj","ddhhdcbbjhhghffgggegeffgkjj","dddhfkkdhhgihihggggifggidjj","ddjddhffehhdjiifggfghhiidj "," dheddjeddcbljfifhfeefiedd ","  deeddjedcallkiiffeeghka  ","  djjjeefjaaacdjifhehgdb   ","   hddddfjccccdjgfeehdd    ","     heddfddccddeffeff     ","      eedjgjddhddehhe      ","        jdddhffdjd         "]},"Spore Brute":{k:1,jaw:19,glow:"a",pal:[16110669,788243,4670554,1973549,4151630,3224643,7365501,13422990,9470366,6183778,2956057,11746600,6236453,6988917],rows:["      eeeejeeffffffd      ","     feeeeeccffgjccdd     ","    gffefffffciiggcfdf    ","   gigcffffciiiiiijdddf   ","  ibgiijfjiiiiffdjcfddfd  ","  bbbcgcdcigcbkbbdffddfd  "," dbbabdbbbfbbkalbdfcfdfff "," bbbmbbcbbbbbbbmdggcfdfff ","bbgddcdfiibcfcdciggcfdfeff","bdidjiiiibgjddjiiicfdfnhnb","ddcdcbdibbdgfdffjdfddenhhf","dbccjgffdgccfffddbbddnnnne","dbcjjciiiiccggjdbbdfdnnefn","dbfjcdbbbbbbjgccbbfedneeff","dbdkkjjhhjmebbccfddnnneedd"," bdhhhbhhfhhkjbfffdffeejdb"," bkhjkbbbbnhkbbdcfdbdfnefd","ddbhfbkkbbnkbbbbdcfbdfddfd","ddbjbbmkkbmkmkkkbccbdffbdd"," ddbbbmkkbkbmmkmbfcbdffbbb"," ddbbbmmkmmmlmmmkffbdffdbb"," ddbbkmmmmllllmkbffbddfbbb"," ddbbbmmmllllmkkbdcfddbbbb"," ddbkkkkmlllmefkbdcfddbbb "," dddkhbbklmlkejhbccbbbbdd ","  ddbhibkfdkbhhjbdcbbbdd  ","  ddbnihhkhmbhibbcfbbddd  ","   bbddfigbidbbggfdbbdd   ","    bfcfddddfeejcdbbbd    ","     bbjfnnnjjjddbbbd     ","      bddfffdddbbbbd      ","        bbbbbdbbbb        "]},"Flesh Amalgam/left":{k:1.046,jaw:19,glow:"",pal:[196611,7290449,5516349,10975103,9329772,14266280,1050381,12750993,3940905,11116185,15922675,2885647],rows:["       gggggg        ","     gaddddddeg      ","    aidffffddebc     ","   gbhhfffhdeddee    ","  gbehfhfebggiehed   "," gifeehhhbggjclheee  "," gcdfeddbgglfagdhee  ","gibcehhdbeggcggdheee ","glcgbdffdebgggeddhbb ","gaggadffheeebffdhfcbb","ggdkgddllcffddddhdcbb","gaehgdbbbglfhhbbeecbc","ggggleblcclidhdceebca","gccbdcbalaaaideccebci","gihdegcaaaaalbdbcebcc","ggeegggaaaaalgddceecb"," aiebglgaaaaaageebecc"," gabbgllaaaaaaabdbeci","  ggecglaaaaaaalheec ","   gcbigaaaaaaageeeb ","   ggbbaaaaaaaaaahe  ","    ggbcaaagaglaade  ","    gacbaaaglgcaah   ","    gaabiallcghab    ","    gaabigflecfg     ","     aacecjcidg      ","       geeggi        "]},"Flesh Amalgam/right":{k:1.046,jaw:24,glow:"abc",pal:[5884975,11133814,8767019,656647,5716292,4792362,9990007,11897229,2430487,8147809,13871523,15850184],rows:["         dddddd         ","       dfhhhhhhgj       ","      ighhhkklhhhg      ","     fghhkkllllhhhh     ","    egjhklhhkklklkkh    ","   jggjhhkkghhhkkhkkh   ","   gggjgklkkkkhhkhkhh   ","  egjjjhhgffghkgggkhgg  ","  fggjjjjiaaifkgjgkggg  "," dfegjjeiilbaifhjkhjggd "," deegggjiiaaeiejjgeidid "," jeejjkkeiiiiegkkjddbbd "," jffijkkkgeeehhkhjddaad ","fefiieeghhggghiddggiidd ","eefffffjjgghhddddijgiii ","deeeeiijejgheidfidffakhi","dfeeedijfjhhdldfkdedakhd","ddejjifeeggddldfkdlicjdi","iiejjeffegdddjdiddldaide","ieeejeefgedddfdiddcdedie","ejeejjejgdddddddddaiadfe","geeejhjjjiddddddddcfddee"," eeijhjgfdddddddddcfdie "," eeijhjgdddddfddddcfdfe "," efeejjgdddddfddidcidfe "," fddejjhddhdiidiideidee ","  ddeehhddlddfddjiedde  ","  dfeefhddgddfjdgiedde  ","   dedfgiceiiifdieedd   ","   deeijfccgggcbccedd   ","    edieefaeeiiiceed    ","     iifffaffificed     ","      dfffcffffdci      ","       iffcfiiidc       ","         daeffi         "]},"Flesh Amalgam/middle":{k:1.046,jaw:16,glow:"",pal:[787211,13212570,4137780,2362652,8081763,9791862,6569808,11764360,4065298,14730175],rows:["       dddd       ","     deffffgc     ","    fhhhhhbbhe    ","   ghbbbbbfhhff   ","  chbbbjbcddccee  ","  bbbbhbfggiiidd  "," fjfbbbbhgcdjjdae "," ebfebbbbfcageaag "," gffebbbfffdaaaag ","aacfhbbbhhhgdddefe","aachbfgcccefhefeee","ccgbbidaaadceffege","cefhcfjajafdchffeg","deebagbacafadffffc","ceejgaaaaacaagfefe","ccgfaaaaaaaaacfgfg","caafaaaaaaaaacfcfe"," cafcaaaaaaaccedf "," caegdiiadgeieeaf "," aaeeaiihdgfdfagg ","  adffcdcddefadd  ","  aaghhcdbfgaddc  ","   acaejfgcddcc   ","    aaajaaaccc    ","     dajedccc     ","       bgdd       "]},"Flesh Amalgam/chest":{k:1.046,jaw:16,glow:"a",pal:[8045619,655879,6962253,2950669,4923701,14599111,5833744,9985385,7937070,9640236],rows:["       ccee       ","     cceeedcc     ","    hheegieecc    ","   ehheijiheecc   ","  chhcijiedbdccc  ","  hhccjjibbbdeec  "," hhechhgddjbjbbcc "," hecchddgdfbfbdde "," ecciebdhbfbfdjgd ","ecciebbbfbbbbdicbb","cciibbbbbbbbbbihbe","ccdbbbbbbbbbbbdebb","cbbbbbbbbbbbbbbbbb","bbbbbbbbbbbdbbbhbb","bbgdbbbbbbdgbbbfhd","bdgbddbbdddggbbbhc","bgggdggddggggdddce","bdgdddgggggggggibe"," bdgddggggggggieb "," ddfbdddgggggjibb "," egfbdcdbggggjgbe ","  ccbefibdhggjgd  ","  hcbegifbhdgibd  ","   hhcdifdbbbgb   ","    ccdefhaaag    ","     cebcecaa     ","       eeed       "]},"Rusted Ghoul":{k:1.077,jaw:-1,glow:"abcde",pal:[16601661,13178390,13516323,16744531,14049604,393731,5508365,9115671,5650239,8149082,2954011,13740692],rows:["    gbgghhhgggkgkff    ","  kggbhgggkfkkkkgkffk  ","  fgbhhabdbbhkffghkfk  "," kflghcbchbabbhbgghfkk "," ffllifgbdddhbbghhhggf "," ffjjllighbccgeikkklkf ","ffijijjlllllllllllljfff","ffiiijjjjjjjjjljiiiifff","ffiiijjjjjjjjjljiiiifff","ffiiiijjjjjjjjliiiiifff","ffiiiiijjjjjjjjjiiiifff","fkjiiiiljjjjjjljiiiifff","fkiiijifijlejjljjiifkki","fkiiijiffffjllllffifkki","fiiiijifffffffkfffiffff","fiiiijigkffffffffiiffff","fiiiijihbckffffhcifffff","fiiiiiiihclfffgcciiffff","fiiikiiiicefffhciifffff","ffiiiiiiiccfffaciikffff","ffiiiiiiiccfffhhiifkfff","fffgiiiihehffkhiiifkfff","ifffiiiicdfffkeiiifkfff","ifgkfkjiclfffkccjikikff","ijfhkffccifffkdcjfkikff","kiifgffkclfffkdgffiifff","fijffggfffffffffffikkff","fijlffffffffffffffikfff"," kijjffffffffffffjikff "," kiijjifffffffffkjikkf "," kkiiijlkffffffkjjkkkf ","  ikggjjejjjliijikkik  ","  iikkijjjeeeejikkiik  ","    iikkjeddcikkkki    "]},"Cyber Dread":{k:1.046,jaw:-1,glow:"ab",pal:[13847380,16151910,854037,4736858,6775669,3486020,8487313,2104622,10527149,13225684,4330017,8459046],rows:["         ccccc          ","       eecgghc          ","      iigedgidh cc      ","     gjjijfejiicckk     ","    gdjjjjidiiigckc     ","   dggcjjjjikiiigcc     ","  cheeegijjiljjifcc     ","  dcceiggjjelijgfec     "," diifcgiigjikgiiegfc    "," cdeichgijgjkiiiigfc    "," ccchheggggikeigegfc    ","calccchgggggkkkgggfcc   ","clbkchdegggkgjegeeccec  ","ccaacfdeefcijhheeeccedc ","ccckffeehhggcccedecfeic ","fccchdddcdikklkdidccegcc","fhcedddcdfclaaakhghcfiec","hccchdccficlabblhehcfggc","hccchhhcfeclabblcfhcfegc","ccchccdfhcellbakchhcfeic","cclkccdghcfjkkkfehhhfdec"," llcccdifchfjfhjhhhffdf "," lccccfefchfffcehchhddh "," cccckccfidcfechdchhfdc ","  cckakcfjdcfdfdicffeg  ","  ckalcccidchdcficfddc  ","   lakcccidchechgcfff   ","    cccccgfchechhchh    ","     ccchgfchfchhch     ","      kkhefccdcddc      ","       kchfcccccc       ","         cchffh         "]},"Void Weaver":{k:1.154,jaw:-1,glow:"ab",pal:[15761147,14832096,459797,1905209,9533140,8019635,5914504,11772906,10784226,13418484,14320875,4073572],rows:["        iiiff         ","      eihihiifg       ","    eeiihhihhhhfd     ","   fiiiiijhhijhiic    ","   gfeieeihhhjihhi    ","  ffeeeeeijhhkjjhhf   "," gggeeeeeihihabbhhec  "," gglgfeejjhhabkkkhil  ","lgllggffeihibbkkkiefc ","llldggggeihhbbakeeffc ","llllffffffeikbbkaiffc ","llllgeeihjjeibbbkfied ","dlllgeeiihjjeekkeehii ","cdllggggffehjeefieefl ","cdldlgcdddlfheffeegldc","dclllgcddhfdiiefegggc ","ccdllfdcdlldliiiedllc ","cdcdlgeccdfdcgiidgglc ","llccllffgddcclihdcccc ","llldlllgeggldihhdddgg ","ddddclllgiihfeiifeecd "," ddddclllgfiieeeffcc  "," ddddccllggiieeeffcc  ","  dddccdlggggeefgcc   ","   ddccddggefgggfc    ","   ddcclddlgfieeec    ","    ccdllddggfecc     ","      clglddlcl       ","        glllc         "]}};var z0=Gi(1,1,1),B0=new Map,xr=.55,Vt=Math.PI*2,Ve=(n,e,t)=>Math.max(e,Math.min(t,n)),He=(n,e,t)=>n+(e-n)*t,En=n=>n-Math.floor(n),We=n=>En(Math.sin(n*127.1+311.7)*43758.5453),mi=new Ft,Ri=new yt,ti=new yt,sa=new ke,Y4=new ke,W0=new Y,Xi=new Dt,ia=new Dt,Xt=new Y,Dn=new Y,ei=new Y,Ef=new Y,ea=new Y,na=new Y,G0=new Y(1,0,0),oo=new yn;mi.rotation.order="ZYX";function Z4(){let n=new Ot({color:16777215}),e={value:0};return n.userData.flash=e,n.onBeforeCompile=t=>{Ns(n,t),t.uniforms.uFlash=e,t.fragmentShader=`uniform float uFlash;
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance+=diffuseColor.rgb*.28+vec3(uFlash*.5);`)},n}var K4=(n,e,t,i)=>{let s=Ve(Math.hypot(t,i),Math.abs(n-e)+.5,n+e-.2),r=Math.atan2(i,t),a=Math.acos(Ve((n*n+s*s-e*e)/(2*n*s),-1,1)),o=Math.acos(Ve((n*n+e*e-s*s)/(2*n*e),-1,1));return[a-r,Math.PI-o]};function $4(n){let e=new Map,t=new Map,i=[],s=new Qe,r=new Qe;s.add(r);let a={root:s,inner:r,key:n,boss:1,vmats:[],vmeshes:[],live:[],pieces:[],legs:[],alpha:1,ev:{}},o=()=>{let M=Mf();return i.push(M),a.vmats.push(M),M},c=o(),h=(M,g,w,f,u,_,A,E,T,R,L,C,D,F)=>{let O=e.get(M);O||e.set(M,O=[]),O.push({w:g,d:w,h:f,c:u,x:_,y:A,z:E,g:T?1:0,rx:R||0,ry:L||0,rz:C||0,lit:D,f:F})},l=(M,g,w,f,u,_,A)=>{let E=new Qe;return E.position.set(g||0,w||0,f||0),E.rotation.set(u||0,_||0,A||0),M.add(E),E},d=(M,g,w,f,u,_,A,E,T)=>{T=T||Math.max(4,Math.round(A/2.6));let R=2*A/T;for(let L=0;L<T;L++){let C=-1+(L+.5)*2/T,D=Math.sqrt(Math.max(.05,1-C*C)),F=u*D,O=_*D,z=typeof E=="function"?E(C,L):E,N=f+C*A;h(M,2*F,2*O*.62,R+.12,z,g,w,N),h(M,2*F*.86,2*O*.86,R+.12,z,g,w,N),h(M,2*F*.62,2*O,R+.12,z,g,w,N)}},m=(M,g,w,f,u,_,A,E,T,R,L=4)=>{Xt.set(0,0,1).applyEuler(oo.set(E||0,T||0,0));for(let C=0;C<L;C++){let D=_*(1-C/L*.72),F=(C+.5)*u/L;h(M,D,D,u/L+.5,A[Math.min(A.length-1,C)],g+Xt.x*F,w+Xt.y*F,f+Xt.z*F,R&&C===L-1,E,T,0)}},x=(M,g,w)=>{let f=g.k*(w.s||1),u=g.rows,_=u.length,A=Math.max(...u.map(V=>V.length)),E=A*f/2*1.06,T=_*f/2*1.06,R=w.A,L=w.x||0,C=w.z||0,D=(V,K)=>{let Z=u[K];return Z&&V>=0&&V<Z.length&&Z[V]!==" "?Z[V]:null},F=w.egg,O=w.sq?4:2,z=(V,K)=>{let Z=(A/2-V-.5)*f,G=(_/2-K-.5)*f;return Math.max(.8,R*Math.sqrt(Math.max(0,1-Math.abs(Z/E)**O-Math.abs(G/T)**O)),F?F[0]*Math.sqrt(Math.max(0,1-(Z/F[1])**2-((C+G-F[3])/F[2])**2))+.8-L:0)},N=g.jaw>=0&&w.jaw!==!1?l(M,L,0,C+(_/2-g.jaw)*f):null,B=N?N.position.z:0;for(let V=0;V<_;V++)for(let K=0;K<A;K++){let Z=D(K,V);if(!Z)continue;let G=z(K,V),ee=(I,W)=>!D(I,W)||z(I,W)<G-.05,re=1;ee(K-1,V)&&(re|=4),ee(K+1,V)&&(re|=8),(ee(K,V-1)||N&&V===g.jaw)&&(re|=16),(ee(K,V+1)||N&&V===g.jaw-1)&&(re|=32);let ge=N&&V>=g.jaw,ie=(A/2-K-.5)*f,pe=C+(_/2-V-.5)*f,Se=w.col?w.col(Z,K,V):g.pal[Z.charCodeAt(0)-97];h(ge?N:M,G,f,f,Se,ge?G/2:L+G/2,ie,ge?pe-B:pe,g.glow.includes(Z),0,0,0,xr,re)}if(N){let V=z(A/2,g.jaw)*.72;h(M,V,A*f*.42,f*3.4,w.mouth||1443596,L+V/2,0,B-f*1.7)}return{jaw:N,k:f,at:(V,K)=>({x:L+z(V,K),y:(A/2-V-.5)*f,z:C+(_/2-K-.5)*f})}},b=(M,g)=>(g.hip=l(M,g.x,g.y,g.z,0,0,g.yaw),g.th=l(g.hip),g.kn=l(g.th,g.l1,0,0),g.build&&g.build(g.th,g.kn,g),a.legs.push(g),g),S=(M,g,w,f)=>{let u={pa:M,n:g,col:w,f};return a.pieces.push(u),u},p=(M,g)=>{let w=0,f=0,u=0,_={p:0,yw:0,l:4,w:2,th:2};return S(M,g.n,g.col,(A,E,T,R)=>{A||(w=g.x,f=g.y,u=g.z),g.link(A,E,_,R);let L=Math.cos(_.p),C=L*Math.cos(_.yw),D=L*Math.sin(_.yw),F=-Math.sin(_.p);T.position.set(w+C*_.l/2,f+D*_.l/2,u+F*_.l/2),T.rotation.set(0,_.p,_.yw),T.scale.set(_.l*1.12,_.w,_.th),w+=C*_.l,f+=D*_.l,u+=F*_.l})},y=(M,g,w)=>{let f=yl(new Jt({color:16777215})),u=new kn(z0,f,g),_={x:0,y:0,z:0,s:0,c:0};i.push(f),u.frustumCulled=!1,u.userData.motes=1,M.add(u),a.vmeshes.push(u);for(let A=0;A<g;A++)u.setColorAt(A,sa.setHex(16777215));return a.live.push((A,E)=>{for(let T=0;T<g;T++)_.s=0,_.c=16777215,w(T,E,_,A),mi.position.set(_.x,_.y,_.z),mi.rotation.set(0,0,0),mi.scale.setScalar(_.s>0?_.s:1e-4),mi.updateMatrix(),u.setMatrixAt(T,mi.matrix),u.setColorAt(T,sa.setHex(_.c));u.instanceMatrix.needsUpdate=!0,u.instanceColor.needsUpdate=!0}),u},v=(...M)=>{let g=o();for(let w of M)t.set(w,g);return g};return a.join=()=>{let M=0;e.forEach((w,f)=>{let u=n+"|"+M++,_=B0.get(u);_||(_=wf(w),B0.set(u,_));let A=new ft(_,t.get(f)||c);A.castShadow=!0,f.add(A)}),a.boxes=0,e.forEach(w=>{a.boxes+=w.length}),e.clear();let g=a.pieces.reduce((w,f)=>w+f.n,0);if(g){let w=Z4();i.push(w),a.vmats.push(w);let f=new kn(z0,w,g);f.frustumCulled=!1,f.castShadow=!0,r.add(f),a.pm=f,a.vmeshes.push(f),a.boxes+=g;let u=0;for(let _ of a.pieces)for(let A=0;A<_.n;A++)f.setColorAt(u++,sa.setHex(typeof _.col=="function"?_.col(A):_.col))}so(a,!0),a.dispose=()=>{i.forEach(w=>w.dispose()),a.vmeshes.forEach(w=>w.dispose())}},a.J={p:h,g:l,blob:d,prism:m,relief:x,leg:b,piece:S,chain:p,motes:y,glow:v},a}function co(n,e,t){let i=n.inner,s=i.rotation.y;for(let r of n.legs){let a=e.ph+r.ph,o=Math.sin(a)*e.wk,c=Math.max(0,Math.cos(a))*r.lift*e.wk,h=t&&t(r)||{},l=r.z+i.position.z-r.x*Math.sin(s),d=(h.out||0)+(r.fwd?o*r.swing:0),[m,x]=K4(r.l1,r.l2,r.D+d,l-c-(h.up||0));r.hip.rotation.z=r.yaw+(r.fwd?0:o*r.swing)+(h.yaw||0),r.th.rotation.y=-m,r.kn.rotation.y=x}}function Os(n,e,t,i,s,r,a,o,c,h,l){let d=n.inner;ti.identity();for(let b=e.parent;b&&b!==d;b=b.parent)b.updateMatrix(),ti.premultiply(b.matrix);Xt.copy(e.position).applyMatrix4(ti),Dn.set(r-Xt.x,a-Xt.y,o-Xt.z);let m=Dn.length()||.001;Dn.divideScalar(m),m=Ve(m,Math.abs(i-s)+.5,i+s-.2);let x=Math.acos(Ve((i*i+m*m-s*s)/(2*i*m),-1,1));ei.set(c,h,l),ei.addScaledVector(Dn,-ei.dot(Dn)),ei.lengthSq()<1e-6&&ei.set(0,0,1),ei.normalize(),Ef.copy(Dn).multiplyScalar(Math.cos(x)).addScaledVector(ei,Math.sin(x)),Xi.setFromUnitVectors(G0,Ef),ia.setFromRotationMatrix(ti).invert(),e.quaternion.copy(ia).multiply(Xi),ei.copy(Dn).multiplyScalar(m).addScaledVector(Ef,-i).normalize(),ia.setFromUnitVectors(G0,ei),t.quaternion.copy(Xi.invert()).multiply(ia)}function If(n,e){let t=n.inner;ti.identity();for(let i=e.parent;i&&i!==t;i=i.parent)i.updateMatrix(),ti.premultiply(i.matrix);return ti}function X0(n,e,t,i,s,r,a,o){If(n,e),Xt.set(t,i,s).normalize(),Dn.set(r,a,o).addScaledVector(Xt,-Dn.dot(Xt)),Dn.lengthSq()<1e-6&&Dn.set(0,1,0).addScaledVector(Xt,-Xt.y),Dn.normalize(),ei.crossVectors(Xt,Dn),Ri.makeBasis(Xt,Dn,ei),Xi.setFromRotationMatrix(Ri),ia.setFromRotationMatrix(ti).invert(),e.quaternion.copy(ia).multiply(Xi)}function Q4(n,e,t,i,s){If(n,e),Ri.copy(ti).invert(),e.position.set(t,i,s).applyMatrix4(Ri)}function Al(n,e,t,i,s){return If(n,e),e.updateMatrix(),Ri.multiplyMatrices(ti,e.matrix),W0.set(t,i,s).applyMatrix4(Ri)}function Tf(n,e,t,i){let s=n.inner;return s.updateMatrix(),Ri.copy(s.matrix).invert(),W0.set(e,t,i).applyMatrix4(Ri)}function J4(n,e,t,i,s,r){let a=n.inner;a.updateMatrix();let o=Al(n,e,0,0,0).applyMatrix4(a.matrix);if(Xi.setFromRotationMatrix(Ri.extractRotation(a.matrix)),s.normalize().applyQuaternion(Xi),o.z+s.z*t<i){let c=Ve((i-o.z)/t,-1,1),h=Math.hypot(s.x,s.y),l=Math.sqrt(1-c*c);h>1e-6?s.set(s.x/h*l,s.y/h*l,c):s.set(l,0,c)}return r&&r.copy(o).addScaledVector(s,t),s.applyQuaternion(Xi.invert()),na.set(0,0,1).applyQuaternion(Xi),s}var ey=new yn(0,0,0,"ZYX"),j0=(n,e,t)=>(oo.setFromQuaternion(Xi.setFromEuler(ey.set(n,e,t,"ZYX")),"XYZ"),[oo.x,oo.y,oo.z]),us=(n,e,t,i,s,r=0)=>({x:(n+r)*Math.cos(s)*Math.cos(i),y:(e+r)*Math.cos(s)*Math.sin(i),z:(t+r)*Math.sin(s)});function q0(n,e,t,i,s,r){let a=e.length,o=h=>h<a?t(h):(l=>({d:l.d*1.1,w:l.w*1.1,x:l.x-1}))(t(a-1)),c=(h,l,d,m=0)=>{let x=o(h),b=o(h+1),S=He(x.d,b.d,d)/2,p=He(x.w,b.w,d)/2,y=He(x.x,b.x,d),v=Math.cos(l),M=Math.sin(l),g=Math.atan2(M/p,v/S),w=(b.x-x.x+(b.d-x.d)/2*v)*Math.cos(g)+(b.w-x.w)/2*M*Math.sin(g),f=Math.atan2(w,i),u=Math.cos(f);return{x:y+S*v+u*Math.cos(g)*m,y:p*M+u*Math.sin(g)*m,z:-d*i+Math.sin(f)*m,r:j0(0,-f,g),ph:f,na:g,d2:S,w2:p,sx:Math.abs(b.x-x.x)}};for(let h=0;h<a;h++)for(let l=0;l<s;l++){let d=-Math.PI+(l+.5)*Vt/s,m=c(h,d,.5,1.2),x=Math.hypot(m.d2*Math.sin(d),m.w2*Math.cos(d))*Vt/s;n(e[h],2.4,x*1.2+m.sx*Math.abs(Math.sin(d)),i/Math.cos(m.ph)*1.06,r(h,l),m.x,m.y,m.z,0,...m.r)}return c}var ty=(n,e)=>{let t=n>>16&255,i=n>>8&255,s=n&255,r=t*.3+i*.59+s*.11;return Math.round(He(t,r,e))<<16|Math.round(He(i,r,e))<<8|Math.round(He(s,r,e))},$t={dk:2363964,body:4727930,mid:6829228,light:9457884,pale:12092148,tip:14466303,pink:16735936,pink2:16751320},ta=[$t.mid,$t.light,$t.pale,$t.tip],H0=[[-10,0,40,46,10,0,-.1],[-1,6,40,34,7.5,-.38,.16],[-1,-6,40,34,7.5,.38,.16],[-17,8,40,38,8,-.48,-.26],[-17,-8,40,38,8,.48,-.26],[-5,14,36,26,6.5,-.86,.06],[-5,-14,36,26,6.5,.86,.06],[-27,0,38,30,7.5,0,-.66],[-22,15,34,22,6,-.95,-.4],[-22,-15,34,22,6,.95,-.4],[6,0,38,22,6,0,.4]];function Y0(n){let{p:e,g:t,blob:i,prism:s,leg:r,motes:a,glow:o}=n.J,c=n.inner;n.H=88,n.stride=34;let h=t(c);n.body=h,i(h,-10,0,34,22,21,14,m=>m>.45?$t.light:m>-.15?$t.mid:$t.body),i(h,9,0,30,13,15,11,m=>m>.35?$t.mid:$t.body);for(let m=0;m<10;m++){let x=m%2?1:-1,b=-24+(m>>1)*7;s(h,b,x*19,32,8+We(m)*5,3.4,ta,-x*1.2,-.2)}let l=t(h,21,0,28);n.head=l,i(l,0,0,0,8,12,9,m=>m>.25?$t.mid:$t.dk),e(l,2.4,17,11,$t.dk,7,0,-.5);for(let m of[1,-1])e(l,1.6,2.8,2.8,$t.pink,8.6,m*3.3,1.6,1,0,0,0,xr),e(l,1.4,1.9,1.9,$t.pink2,8.2,m*7,3.2,1,0,0,0,xr),s(l,7,m*4.5,5,7,2.6,ta,-m*.5,.5),s(l,4,m*7.5,7,9,2.8,ta,-m*.7,-.3),s(l,-1,m*3,8,11,3.2,ta,-m*.25,-.55),e(l,1.2,5,1.4,$t.light,8.4,m*5,-2.6);n.fang=[1,-1].map(m=>{let x=t(l,7,m*3.6,-5.5);return e(x,3,2.6,6,$t.mid,1,0,-2),e(x,2.6,2.2,4.5,$t.pale,2,-m*.9,-5.6,0,0,0,m*.35),e(x,2,1.6,2.4,$t.tip,2.6,-m*1.9,-8,1),x}),n.cry=H0.map(([m,x,b,S,p,y,v])=>{let M=t(h,m,x,b,y,v,0);return s(M,0,0,-4,S+4,p,ta,0,0,!0,5),M}),n.cmat=o(...n.cry);let d=(m,x,b)=>{e(m,b.l1,4.6,4.6,$t.body,b.l1/2,0,0),e(m,b.l1*.55,3.2,1.6,$t.light,b.l1*.5,0,2.6),s(m,b.l1-2,0,2,10,3.2,ta,0,-.45,!0),e(x,b.l2,3.6,3.6,$t.body,b.l2/2,0,0),e(x,b.l2*.6,2.4,1.4,$t.light,b.l2*.42,0,2.2),e(x,5,2.4,2.4,$t.pale,b.l2-2,0,0,1)};for(let m of[1,-1])for(let x=0;x<4;x++)r(h,{x:15-x*9.5,y:m*14,z:28,yaw:m*(.62+x*.58),l1:26,l2:34,D:34,ph:(x+(m>0?0:1))%2*Math.PI+x*.4,lift:7,swing:.22,j:x,s:m,build:d});a(n.root,14,(m,x,b,S)=>{if(S.still||S.act==="die"||S.buried)return;let p=m>>1,y=x*1.6+p/7*Vt;b.x=Math.cos(y)*46,b.y=Math.sin(y)*46,b.z=36+Math.sin(y*2+p)*4+(m&1?2.6:0),b.s=m&1?1.8:2.8,b.c=p%2?12615935:16740512}),n.pose=(m,x)=>{let{t:b,tel:S,act:p,die:y}=x,v=n.ev,M=x.fin===0?x.fq:0,g=x.fin===1?x.fq:0,w=p==="spray"?S:0,f=Ve(1-(b-v.spray)/.3,0,1),u=p==="slam"?S:0,_=Ve(1-(b-v.slam)/.4,0,1),A=p==="aim"?S:0,E=p==="charge"?1:0;c.position.z+=Math.abs(Math.sin(x.ph*2))*1.1*x.wk-5*A-4*E+5*u-3*_,c.rotation.y+=-.16*w+.08*f-.44*u+.16*_+.1*A+.14*E-.12*M;let T=Math.max(w,f,u,M,g,x.sg*.5,y>0?.7:0);n.fang.forEach((C,D)=>{C.rotation.z=(D?-1:1)*T*.55,C.rotation.y=-T*.3}),n.cmat.userData.flash.value=Math.max(x.hf,w*.55,M>0?M*.7+Math.sin(b*30)*.15:0,g*.4);let R=x.fin===1?b-v.finTel:-1,L=Ve((b-v.finEnd)/1.6,0,1);n.cry.forEach((C,D)=>{let[F,O,z,,,N,B]=H0[D];C.position.set(F,O,z),C.rotation.set(N+(M>0?Math.sin(b*40+D)*.05*M:0),B+f*.1*Math.sin(D),0);let V=L<1?1-Math.pow(1-L,3):1;if(R>=0){let K=Math.max(0,R-D*.03);C.position.z+=K*K*520,C.position.x+=K*40*Math.cos(D*2.4),C.position.y+=K*40*Math.sin(D*2.4),C.rotation.z=K*9,V=K>.55?0:1}if(y>0){let K=Ve((y-.25)/.75,0,1);C.position.x+=Math.cos(D*2.4)*K*60,C.position.y+=Math.sin(D*2.4)*K*60,C.position.z+=K*40-K*K*90,C.rotation.x+=K*6*(D%2?1:-1)}C.scale.setScalar(Math.max(.001,V)),C.visible=V>.002}),co(n,x,C=>{let D=C.j<2;if(y>0){let F=Ve(y/.4,0,1);return{out:-C.D*.62*F,up:(C.z+12)*F}}return{up:D?u*(18+6*C.j)-_*2:0,out:A*5+x.sg*7+(D?u*-6:0),yaw:E*(C.j<2?-.08:.08)*C.s}})}}var bn={body:2760768,mid:3812436,top:4930154,fleck:6968720,cream:15913151,iris:8152780,iris2:5654684,pupil:722194,red:13782622,lid:3944022,tent:3812434,tent2:3023684,tip:6048380},Rf=[[1.25,.62],[1.8,.22],[2.35,.72],[2.75,.12],[-1.3,.5],[-1.95,.18],[-2.45,.66],[3.14,-.3]];function ny(n){let{p:e,g:t,blob:i,relief:s,piece:r,chain:a,motes:o,glow:c}=n.J,h=n.inner;n.H=96,n.stride=60;let l=t(h,0,0,54);n.body=l;let d=27,m=30,x=30;i(l,0,0,0,d,m,x,_=>_>.55?bn.top:_>-.3?bn.mid:bn.body,14);for(let _=0;_<30;_++){let A=1+We(_)*4.28,E=(We(_+40)-.5)*2.2,T=us(d,m,x,A,E,.4);e(l,1.6,1.6+We(_+9)*1.6,1.6,_%3?bn.fleck:bn.top,T.x,T.y,T.z)}let b=Wi["Gloom Eye"],S=18,p=15.5,y=4.7,v=s(l,b,{x:3,z:3,A:25,egg:[d,m,x,0],col:(_,A,E)=>(A-S)**2+(E-p)**2<y*y&&!"bophnjl".includes(_)?bn.cream:b.pal[_.charCodeAt(0)-97]});n.jaw=v.jaw;let M=v.at(S,p),g=t(l,M.x+.4,M.y,M.z),w=b.k;n.eye=g,n.eye0=M;for(let _=-3;_<=3;_++)for(let A=-3;A<=3;A++){let E=A*A+_*_;E>11||e(g,1,w,w,E<=2?bn.pupil:E<=5?bn.iris2:bn.iris,E<=2?.5:0,A*w,_*w,0,0,0,0,xr)}e(g,1,w,w,16777215,.9,-w,w,1),n.emat=c(g);for(let[_,A]of Rf){let E=us(d,m,x,_,A,.6),T=us(1,1,1,_,A),[R,L,C]=j0(0,-A,_);e(l,2.6,4.6,4.6,bn.cream,E.x,E.y,E.z,0,R,L,C,xr),e(l,1.2,2,2,bn.red,E.x+T.x*1.3,E.y+T.y*1.3,E.z+T.z*1.3,1,R,L,C)}r(l,Rf.length,bn.lid,(_,A,E)=>{let[T,R]=Rf[_],L=us(d,m,x,T,R,1.3),C=n.dead?1:n.wide>.5?0:En(A*.21+_*.37)<.035||En(A*.13+_*.61)<.02?1:.12,D=.3+4.6*C;E.rotation.set(0,-R,T),Xt.set(0,0,2.4-D/2).applyEuler(E.rotation),E.position.set(L.x+Xt.x,L.y+Xt.y,L.z+Xt.z),E.scale.set(2.2,5,D)});let f=t(l,0,0,4);n.back=f;{let _=-d+1;e(f,4,9,9,bn.cream,_,0,0,0,0,0,0,xr),e(f,1.4,5,5,15769632,_-2.2,0,0,1),e(f,1,2,3.4,bn.pupil,_-2.9,0,0,0,0,0,0,xr)}n.bmat=c(f),r(f,2,bn.lid,(_,A,E)=>{let T=_?1:-1,R=4.8*(1-(n.open||0))+.4;E.position.set(-d-1.4,0,T*(4.8-R/2)),E.scale.set(2.6,10,R)});let u=[];for(let _=0;_<12;_++){let A=.7+_/11*(Vt-1.4),E=[.42,-.18,-.62][_%3]+(We(_+3)-.5)*.2,T=us(d,m,x,A,E,-2);u.push({az:A,el:E,q:T,cs:We(_+7)<.5?-1:1,ph:We(_+11)*Vt})}for(let _ of[1,-1]){let A=_*.42,E=-.82,T=us(d,m,x,A,E,-2);u.push({az:A,el:E,q:T,cs:_,ph:We(_+30)*Vt})}n.tw={up:0,whip:0,spread:0,limp:0};for(let _ of u)a(l,{n:7,x:_.q.x,y:_.q.y,z:_.q.z,col:A=>A===6?bn.tip:A%2?bn.tent2:bn.tent,link:(A,E,T)=>{let R=n.tw,L=Math.sin(E*2.1-A*.7+_.ph)*(.22+.1*R.spread)*(1-R.limp);T.p=He(.18-_.el*.55-A*.13,Math.PI/2*.92,R.limp)-R.up*(.9+A*.1)+R.whip*(.5+A*.05)-R.spread*.3+L,T.yw=_.az+(A*.09*_.cs+Math.sin(E*1.3-A*.5+_.ph)*.18)*(1-R.limp),T.l=5.6,T.w=T.th=6.2-A*.62}});o(n.root,44,(_,A,E,T)=>{if(T.still||T.act==="die")return;if(_<8){let O=_>>1,z=A*.7+O*1.6,N=Math.sin(A*3+O)>.85;if(E.x=Math.cos(z)*58,E.y=Math.sin(z)*58,E.z=54+Math.sin(z*1.3)*16,_&1){if(N)return;E.x+=Math.cos(z)*1.6,E.y+=Math.sin(z)*1.6,E.s=1.4,E.c=12737126}else E.s=N?.6:3,E.c=16315620;return}let R=_-8,L=R/12|0,C=En(A*.4+L/3),D=R%12/12*Vt,F=36+C*44;E.x=Math.cos(D)*F,E.y=Math.sin(D)*F,E.z=50,E.s=3.2*(1-C)+.4,E.c=3813210}),n.pose=(_,A)=>{let{t:E,tel:T,act:R,die:L}=A,C=n.ev,D=A.fin===0?A.fq:0,F=A.fin===1?A.fq:0,O=R==="beamAim"?T:0,z=R==="beam"?1:0,N=R==="slam3"?T:0,B=Ve(1-(E-C.slam3)/.35,0,1),V=R==="pulse"?T:0,K=R==="gaze"?T:0,Z=R==="call"?1:0,G=R==="slam"?T:0,ee=Ve(1-(E-C.slam)/.35,0,1);if(h.position.z+=(L<0?Math.sin(E*1.25)*3:0)+D*8+F*8-G*6-ee*4,h.rotation.y+=-.12*O+.08*z-.1*V+.12*G-.18*ee,L>0){let W=Ve(L/.45,0,1),$=Math.abs(Math.sin(Ve((L-.45)/.3,0,1)*Math.PI))*6;h.position.z-=W*W*24-$,h.rotation.x+=W*.5}let re=n.tw,ge=A.ez;re.up+=(N+V*.6+D*.5-re.up)*ge(10),re.whip+=(B+ee-re.whip)*ge(25),re.spread+=(V+D+F+z*.5-re.spread)*ge(8),re.limp+=((L>0?1:A.sg*.5)-re.limp)*ge(6),n.wide=Math.max(V,D,F,K,z),n.dead=L>0,n.jaw&&(n.jaw.rotation.y=Math.max(Z*.5,V*.45,N*.3,B*.35,D*.55,F*.6,G*.35,A.ht*.2,A.sg*.25,L>0?.5:0));let ie=L>0?0:A.sg>.1?Math.cos(E*9)*2.2:K||z||O||A.fin>=0?0:Math.sin(E*.9)*1.6,pe=L>0?3.2:A.sg>.1?Math.sin(E*9)*2.2:K||z||O||A.fin>=0?0:Math.sin(E*.6);n.eye.position.set(n.eye0.x+.4,n.eye0.y+ie,n.eye0.z+pe);let Se=1-.35*Math.max(O,K,z,F);n.eye.scale.set(1,Se,Se),n.emat.userData.flash.value=Math.max(A.hf,O*.6,z*.9,K*.5,D*.8,F);let I=_.eyeT>0?1:0;n.open=(n.open||0)+(I-(n.open||0))*ge(I?10:6),n.back.rotation.z=I||n.open>.05?(_.eyeA||0)-(_.face||0):0,n.bmat.userData.flash.value=Math.max(A.hf,n.open*.6)}}var Bt={robe:5663114,robe2:7110816,fold:9676740,dk:3819618,skin:11715284,claw:14871282,hair:9084088,hair2:6847128,hair3:11846874,bone:13161698};function iy(n){let{p:e,g:t,blob:i,relief:s,chain:r,motes:a}=n.J,o=n.inner;n.H=122,n.stride=70;let c=t(o,4,0,78,0,.3,0);n.body=c,i(c,0,0,0,8,12,12,p=>p>.3?Bt.robe2:Bt.robe),e(c,9,26,5,Bt.robe2,0,0,9);let h=t(c,5,0,19);n.head=h,i(h,-4,0,0,8,9,12,p=>p>.25?Bt.hair2:Bt.skin);let l=Wi["Banshee Phantasm"],d=s(h,l,{x:0,z:0,A:8.5});n.jaw=d.jaw,e(h,15,21,4,Bt.hair2,-3,0,15),e(h,10,16,3,Bt.hair,-3,0,17.4);for(let p of[1,-1])e(h,13,3,26,Bt.hair,-2.5,p*10.6,0),e(h,6,2,20,Bt.hair2,1.5,p*10.8,-5);e(h,4,18,28,Bt.hair2,-10.5,0,0),n.flow=0;for(let p=0;p<11;p++){let y=(p-5)*1.8,v=8-Math.abs(p-5)*1.4+We(p)*3,M=We(p+5)*Vt,g=6.4+We(p+9)*1.8;r(h,{n:8,x:-11,y,z:v,col:w=>w%3===2?Bt.hair3:p%2?Bt.hair2:Bt.hair,link:(w,f,u)=>{let _=n.flow;u.p=He(.62+w*.1,.12+w*.03,Ve(_,0,1.5)/1.5)+Math.sin(f*1.6-w*.8+M)*(.08+.06*_),u.yw=Math.PI+y*.05*(1+w*.2)+Math.sin(f*1.1-w*.6+M)*.12*(1+_),u.l=g,u.w=3.6-w*.24,u.th=1.5}})}for(let p of[1,-1])for(let y=0;y<2;y++){let v=We(y+p*3+40)*Vt;r(h,{n:5,x:-1-y*3,y:p*(9+y*1.5),z:2,col:M=>(M+y)%2?Bt.hair2:Bt.hair,link:(M,g,w)=>{w.p=1.25+M*.05+Math.sin(g*1.5-M*.7+v)*.08,w.yw=p*(Math.PI/2+.5+y*.5),w.l=6,w.w=3.4-M*.3,w.th=1.6}})}let m=[],x=9,b=6.7,S=t(c,-1,0,-7);for(let p=0;p<x;p++){let y=p/(x-1),v=He(16,40,y),M=He(22,50,y*y*.4+y*.6),g=-y*10,w=(v+M)*.36;e(S,v,M,b+.6,Bt.robe,g,0,-b/2),e(S,w,w,b+.4,Bt.robe2,g,0,-b/2,0,0,0,Math.PI/4);for(let f=0;f<3;f++)e(S,.8,M/3*.3,b+.6,Bt.fold,g+v/2+.2,-M/2+(f+.5)*M/3,-b/2);m.push(S),p<x-1&&(S=t(S,0,0,-b))}n.rings=m;for(let p=0;p<18;p++){let y=p/18*Vt,v=We(p)*Vt,M=Math.max(0,-Math.cos(y)),g=5+M*3;r(m[x-1],{n:5,x:Math.cos(y)*18-10,y:Math.sin(y)*23,z:-b+.5,col:w=>(p+w)%2?Bt.robe:Bt.dk,link:(w,f,u)=>{let _=n.flow;u.p=Math.PI/2-.12-M*.35-w*.05-_*.22+Math.sin(f*3-w+v)*.16,u.yw=y,u.l=g,u.w=5.4-w*.8,u.th=1.4}})}n.arm=[1,-1].map(p=>{let y=t(c,2,p*13,5),v=t(y,17,0,0),M=t(v,16,0,0);e(y,17,4.4,4.4,Bt.skin,8.5,0,0),e(y,12,6.6,5.4,Bt.robe2,5,0,0),e(v,16,3.8,3.8,Bt.skin,8,0,0),e(v,8,5.4,4.8,Bt.robe,3.5,0,0),e(M,5,5.6,2.2,Bt.skin,2.4,0,0);for(let g of[-2,0,2])e(M,7.5,1.1,1.1,Bt.claw,8,g,-.8,0,0,.3,0);for(let g=0;g<4;g++){let w=We(g+p*7)*Vt;r(g<2?y:v,{n:4,x:3+g%2*6,y:0,z:-2.6,col:f=>f%2?Bt.robe:Bt.robe2,link:(f,u,_)=>{_.p=Math.PI/2-.35+Math.sin(u*2.6-f+w)*.2-n.flow*.4,_.yw=Math.PI,_.l=5.4,_.w=5-f*.8,_.th=1.2}})}return{sh:y,el:v,hd:M,s:p}}),a(n.root,8,(p,y,v,M)=>{if(M.still||M.act==="die")return;let g=En(y*.5+p/8);v.x=Math.sin(p*2.1+y)*40,v.y=Math.cos(p*1.7+y*.8)*40,v.z=20+g*110,v.s=2.8*(1-g)+.3,v.c=13168895}),n.pose=(p,y)=>{let{t:v,tel:M,act:g,die:w}=y,f=n.ev,u=y.fin===0?y.fq:0,_=y.fin===1?y.fq:0,A=g==="wail"?M:0,E=g==="wailGo"?1:0,T=g==="tether"?M:0,R=g==="aim"?M:0,L=g==="charge"?1:0,C=g==="slam"?M:0,D=Ve(1-(v-f.slam)/.4,0,1),F=g==="drift"?1:0;o.position.z+=4+Math.sin(v*1.4)*3+u*16+_*18-y.sg*6,o.rotation.y+=.14*y.wk+.3*L-.12*R+.15*D-.1*u+.08*T,w>0&&(o.position.z+=w*34,o.rotation.z+=w*w*2.4),n.flow+=(y.wk*.7+F+L*1.2+E*1.4+_*1.4+u*.6+(w>0?1:0)-n.flow)*y.ez(5),n.head.rotation.set(y.sg>.1?Math.sin(v*5)*.3*y.sg:0,-.22-.4*A+.15*E-.35*u+.1*_+.25*y.sg-(w>0?.2:0),0),n.jaw&&(n.jaw.rotation.y=Math.max(A*.5,E*.6,u*.6,_*.7,C*.3,D*.35,T*.25,y.ht*.2,w>0?.7:0)),n.rings.forEach((O,z)=>{O.rotation.y=n.flow*.04+Math.sin(v*(1.6+3*n.flow)-z*.55)*(.01+.02*n.flow),O.rotation.x=Math.sin(v*1.2-z*.4)*.014});for(let O of n.arm){let z=O.s,N=z>0,B=N?27:22,V=z*33,K=N?-5:-11,Z=(G,ee,re,ge)=>{B=He(B,G,ge),V=He(V,ee,ge),K=He(K,re,ge)};Z(-4,z*30,8,Math.max(A,u)),Z(-12,z*24,6,E+_),N&&Z(30,6,4,T),Z(4,z*16,28,C),Z(24,z*12,-12,D),Z(22,z*10,-2,L),Z(-6,z*18,-6,R),Z(8,z*16,-26,y.sg),Z(0,z*22,24,w>0?1:0),B+=Math.sin(v*1.3+z)*2,K+=Math.sin(v*1.7+z*2)*2,Os(n,O.sh,O.el,17,16,B,V,K+83,0,z*.4,-1),O.hd.rotation.y=.55+.3*Math.sin(v*2+z)}}}var _t={dk:1578014,body:2499122,plate:4081760,plate2:5134964,hi:7109784,edge:2896966,spike:2762292,red:12594230,red2:16734810,flesh:6169652,flesh2:8401988},sy=[[19,0,58,16,26,.3],[5,0,64,16,34,.12],[-8,0,70,17,40,0],[-22,0,74,18,44,-.08],[-36,0,70,17,40,-.28],[-48,0,61,14,32,-.55]];function ry(n){let{p:e,g:t,blob:i,prism:s,relief:r,leg:a,motes:o,glow:c}=n.J,h=n.inner;n.H=100,n.stride=44;let l=t(h);n.body=l,i(l,-24,0,56,26,23,19,b=>b>.2?_t.body:_t.dk),i(l,0,0,50,15,18,14,_t.body);let d=t(l);n.flesh=d,i(d,-24,0,57,27,24,20,b=>b>.3?_t.flesh2:_t.flesh),i(d,0,0,51,16,19,15,_t.flesh);for(let b=0;b<14;b++)e(d,1.4,6+We(b)*5,1.4,_t.red2,-40+b*4,(We(b+3)-.5)*30,74-Math.abs(b-6)*1.6,1);let m=t(l,19,0,48);n.head=m,i(m,0,0,0,10,14,12,_t.dk),r(m,Wi["Chitin Horror"],{x:1.5,z:0,A:9.5,s:.8}),n.fang=[1,-1].map(b=>{let S=t(m,9,b*4.5,-9);return e(S,3.4,3,7,_t.dk,1,0,-3),e(S,3,2.6,5,_t.red,2.4,-b*1,-7,0,0,0,b*.4),e(S,2,1.8,2.6,_t.red2,3,-b*2.2,-9.4,1),S}),n.plates=sy.map(([b,S,p,y,v,M],g)=>{let w=t(l,b,S,p,0,M,0);e(w,y,v*.7,3.2,_t.plate2,0,0,3),e(w,y*.92,v,3.2,_t.plate,0,0,0);for(let f of[1,-1])e(w,y*.85,3,6,_t.edge,0,f*v/2,-3),e(w,y*.5,2,2,_t.hi,y*.1,f*v*.3,4.8);for(let f of g===0?[0]:[1,-1])s(w,-y*.3,f*v*.22,4,15+g*1.4,4,[_t.spike,_t.spike,_t.red,_t.red2],-f*.4,-.8,!0);return w.userData.home=[b,S,p,M],w}),n.pmat=c(...n.plates);let x=(b,S,p)=>{e(b,p.l1,7,7,_t.body,p.l1/2,0,0),e(b,p.l1*.8,6,2.6,_t.plate,p.l1*.5,0,4.4),e(b,p.l1*.7,2,1.6,_t.red,p.l1*.5,0,-3.8,1),s(b,p.l1-2,0,4.4,10,3.2,[_t.spike,_t.spike,_t.red,_t.red2],0,-.3,!0,4),e(S,p.l2,5.4,5.4,_t.body,p.l2/2,0,0),e(S,p.l2*.7,4.4,2.2,_t.plate2,p.l2*.4,0,3.4),e(S,p.l2*.6,1.8,1.4,_t.red,p.l2*.45,0,-3.2,1),e(S,10,3.4,3.4,_t.red,p.l2-4,0,0),e(S,3,2.2,2.2,_t.red2,p.l2-.5,0,0,1)};for(let b of[1,-1])for(let S=0;S<3;S++)a(l,{x:6-S*12,y:b*15,z:48,yaw:b*(1+S*.62),l1:40,l2:58,D:46,ph:(S+(b>0?0:1))%2*Math.PI+S*.3,lift:9,swing:.2,j:S,s:b,build:x});n.scy=[1,-1].map(b=>{let S=t(l,13,b*13,52),p=t(S,24,0,0);return S.rotation.order="ZYX",e(S,24,5,5,_t.body,12,0,0),e(S,20,4,2.4,_t.plate,12,0,3.4),e(p,32,3.6,7,_t.plate,16,0,0),e(p,28,1.8,2,_t.red,15,0,-4.4,1),e(p,6,3,3,_t.plate2,33,0,1.6,0,0,.6,0),e(p,4,2,2,_t.red2,35,0,-1,1),{sh:S,el:p,s:b}}),o(n.root,6,(b,S,p,y)=>{if(y.still||y.act==="die")return;let v=En(S*.7+b/6);p.x=Math.sin(b*2.3+S*2)*50,p.y=Math.cos(b*1.9+S)*44,p.z=20+v*90,p.s=1.8*(1-v)+.3,p.c=16738911}),n.pose=(b,S)=>{let{t:p,tel:y,act:v,die:M}=S,g=n.ev,w=S.fin===0?S.fq:0,f=S.fin===1?S.fq:0,u=v==="chitinAim"?y:0,_=v==="chitinCharge"?1:0,A=v==="webSpit"?y:0,E=Ve(1-(p-g.webSpit)/.3,0,1),T=v==="slam"?y:0,R=Ve(1-(p-g.slam)/.4,0,1),L=Math.max(T,w*.9);h.position.z+=Math.abs(Math.sin(S.ph*2))*1.2*S.wk-6*u-5*_+4*L-4*R+f*2,h.rotation.y+=.1*u+.16*_-.38*L+.16*R-.08*A+.06*E,f>0&&(h.position.x+=Math.sin(p*34)*.8,h.position.y+=Math.cos(p*29)*.8);let C=g.molt===null?-1:Ve((p-g.molt)/1.3,0,1);n.flesh.visible=C>=0,n.plates.forEach((F,O)=>{let[z,N,B,V]=F.userData.home,K=O*2.1+.6;if(F.position.set(z,N,B),F.rotation.set(0,V,0),F.scale.setScalar(1),F.visible=!0,C>=0)F.position.x+=Math.cos(K)*C*70,F.position.y+=Math.sin(K)*C*70,F.position.z+=C*60-C*C*110,F.rotation.x=C*7*(O%2?1:-1),F.rotation.z=C*4,F.visible=C<1,F.scale.setScalar(1-C*.3);else if(M>0){let Z=Ve((M-.2)/.8,0,1);F.position.x+=Math.cos(K)*Z*50,F.position.y+=Math.sin(K)*Z*50,F.position.z+=Z*40-Z*Z*80,F.rotation.x=Z*5*(O%2?1:-1)}else F.rotation.x=w*Math.sin(p*36+O)*.06,F.position.z+=w*2*Math.sin(p*30+O*1.7)}),n.pmat.userData.flash.value=Math.max(S.hf,w*.25),C>=0&&!(M>0)&&(n.vmats[0].userData.flash.value=Math.max(S.hf,(w+f)*.25));let D=Math.max(A,E,T*.6,_*.7,u*.5,w,f,M>0?.8:0);n.fang.forEach((F,O)=>{F.rotation.z=(O?-1:1)*D*.5,F.rotation.y=-D*.25});for(let F of n.scy){let O=F.s*.35,z=-.75,N=2.25,B=(V,K,Z,G)=>{O=He(O,V,G),z=He(z,K,G),N=He(N,Z,G)};B(F.s*.6,-1.25,2.7,u),B(F.s*.15,-.25,1.2,_),B(F.s*.5,-1.6,1.4,L),B(F.s*.3,.35,1.9,R),B(F.s*.3,-.5,2.6,A),B(F.s*.8,-.2,2.9,S.sg),B(F.s*1.2,.1,3,M>0?Ve(M/.4,0,1):0),F.sh.rotation.set(0,z+Math.sin(p*1.8+F.s)*.04,O),F.el.rotation.y=N}co(n,S,F=>{if(M>0){let O=Ve(M/.4,0,1);return{out:-F.D*.55*O,up:(F.z+16)*O}}return{up:F.j===0?L*16:0,out:u*6+S.sg*8-(F.j===2?L*6:0),yaw:_*.06*F.s}})}}var Nt={dk:2367024,fur:3945554,fur2:4866148,chest:6445184,skin:5655660,moss:3836474,moss2:5024840,moss3:2779696,glow:11071584,cap:14711336,cap2:15899194,spot:16765040,stalk:14215856,gill:16043152},ay=[[-5,-14,54,12,15,.3,-.45],[-9,10,54,9,12,-.25,-.4],[4,25,50,8,11,-.65,-.25],[2,-27,50,10,13,.65,-.25],[-16,-2,50,7,9,0,-.7],[-17,18,46,6,8,-.45,-.6],[10,15,52,6,7,-.3,-.15]];function oy(n){let{p:e,g:t,blob:i,relief:s,leg:r,motes:a,glow:o}=n.J,c=n.inner;n.H=126,n.stride=48;let h=t(c,-12,0,42);i(h,0,0,0,13,19,12,b=>b>0?Nt.fur2:Nt.fur);let l=t(c,-6,0,46,0,.25,0);n.body=l,i(l,6,0,26,16,24,24,b=>b>.4?Nt.fur2:Nt.fur),i(l,-3,0,44,15,27,12,Nt.fur2);for(let b of[1,-1])e(l,6,15,16,Nt.chest,21,b*8,32);e(l,5,13,12,Nt.chest,20,0,16);for(let b=0;b<46;b++){let S=Math.PI*(.35+We(b)*1.3)*(We(b+1)<.5?1:-1),p=.15+We(b+2)*1.2,y=us(15,27,12,S,p,.5),v=We(b+5)<.18;e(l,3+We(b+3)*3,3+We(b+4)*4,2.6,v?Nt.glow:b%3?Nt.moss:b%2?Nt.moss2:Nt.moss3,y.x-3,y.y,y.z+44,v)}let d=t(l,20,0,46,0,-.25,0);n.head=d,i(d,-4,0,0,11,13,13,Nt.fur),e(d,5,24,4,Nt.dk,5,0,9);let m=s(d,Wi["Spore Brute"],{x:1.5,z:-2,A:9});n.jaw=m.jaw,n.arm=[1,-1].map(b=>{let S=t(l,8,b*26,40),p=t(S,35,0,0);e(S,35,14,14,Nt.fur,17.5,0,0);for(let y=0;y<5;y++)e(S,5,4,3,y%2?Nt.moss:Nt.moss2,7+y*6,b*(We(y)*4-2),7.4);e(p,38,12,12,Nt.fur2,19,0,0),e(p,13,14,13,Nt.skin,40,0,-1),e(p,3,14,4,Nt.dk,45,0,-4);for(let y=0;y<4;y++)e(p,5,4,3,y%2?Nt.moss2:Nt.moss3,6+y*7,b*(We(y+9)*4-2),6.4,y===2);return{sh:S,el:p,s:b}});let x=(b,S,p)=>{e(b,p.l1,13,13,Nt.fur,p.l1/2,0,0),e(S,p.l2,11,11,Nt.fur2,p.l2/2,0,0),e(S,8,12,14,Nt.skin,p.l2,0,-4)};for(let b of[1,-1])r(c,{x:-12,y:b*13,z:42,yaw:0,l1:24,l2:24,D:4,ph:b>0?0:Math.PI,lift:6,swing:9,fwd:!0,s:b,build:x});n.shr=ay.map(([b,S,p,y,v,M,g],w)=>{let f=t(l,b,S,p,M,g,0);e(f,3.2,3.2,y,Nt.stalk,0,0,y/2,w%2),e(f,v*.86,v*.86,.8,Nt.gill,0,0,y-.1,1),e(f,v,v,2.6,Nt.cap,0,0,y+1.3),e(f,v*.74,v*.74,2.2,Nt.cap2,0,0,y+3.6),e(f,v*.4,v*.4,1.6,Nt.cap2,0,0,y+5.2);for(let u=0;u<4;u++){let _=u*1.7+w;e(f,1.6,1.6,.8,Nt.spot,Math.cos(_)*v*.3,Math.sin(_)*v*.3,y+4.9,1)}return f.userData.home=[b,S,p,M,g],f}),n.mmat=o(...n.shr),a(n.root,34,(b,S,p,y)=>{if(b<10){if(y.still||y.act==="die")return;let f=En(S*.35+b/10);p.x=Math.sin(b*1.7+S*.6)*(40+f*20),p.y=Math.cos(b*1.3+S*.5)*(40+f*20),p.z=30+f*100,p.s=2+f*3.4,p.c=9494592;return}let v=(S-n.ev.burst)/1.1;if(v<0||v>=1)return;let M=b-10,g=M*2.4,w=12+v*40;p.x=Math.cos(g)*w-10,p.y=Math.sin(g)*w,p.z=90+v*30*Math.sin(M)+v*20,p.s=(5+M%3*2)*(1-v),p.c=M%3?10149968:14219408}),n.pose=(b,S)=>{let{t:p,tel:y,act:v,die:M}=S,g=n.ev,w=S.fin===0?S.fq:0,f=S.fin===1?S.fq:0,u=v==="sporeSlam"||v==="slam"?y:0,_=Ve(1-(p-Math.max(g.sporeSlam,g.slam))/.45,0,1),A=v==="sporeCast"?y:0,E=v==="toxicStorm"?y:0,T=v==="call"?1:0;c.position.z+=Math.abs(Math.sin(S.ph))*1.8*S.wk-_*5-S.sg*4,c.rotation.y+=-.2*u+.22*_-.18*E-.14*w+.18*f+.1*S.sg;let R=M>0?Ve(M/.55,0,1)**2*1.05:0;M>0&&(c.rotation.y+=R,c.position.z-=R*8,c.position.x+=R*12),n.jaw&&(n.jaw.rotation.y=Math.max(E*.55,w*.6,f*.5,T*.5,u*.3,_*.4,A*.2,S.ht*.2,M>0?.5:0)),n.head.rotation.y=-.25-.25*E-.3*w+.2*S.sg;let L=Math.max(A*.6,E*.6,w,f),C=Ve((p-g.burst)/1.4,0,1),D=C<.06?0:(C-.06)/.94;n.shr.forEach((F,O)=>{let[z,N,B,V,K]=F.userData.home;F.position.set(z,N,B),F.rotation.set(V+Math.sin(p*1.3+O)*.04,K,0);let Z=(1+L*(.6+.2*Math.sin(p*20+O)))*(1-Math.pow(1-D,3));if(M>0){let G=Ve((M-.15)/.85,0,1);F.position.x+=Math.cos(O*2.2)*G*50,F.position.y+=Math.sin(O*2.2)*G*50,F.position.z+=G*50-G*G*90,F.rotation.x+=G*6,Z*=1-G*.4}F.scale.setScalar(Math.max(.001,Z)),F.visible=Z>.003}),n.mmat.userData.flash.value=Math.max(S.hf,L*.6);for(let F of n.arm){let O=F.s,z=S.ph+(O>0?Math.PI:0),N=30+Math.sin(z)*12*S.wk,B=O*30,V=13+Math.max(0,Math.cos(z))*8*S.wk,K=(Z,G,ee,re)=>{N=He(N,Z,re),B=He(B,G,re),V=He(V,ee,re)};if(K(4,O*20,124,Math.max(u,f)),K(38,O*16,12,_),K(26,O*9,64+O*Math.sin(p*16)*6,A),K(10,O*58,72,Math.max(E,w)),K(28,O*40,12,S.sg),M>0){let G=8-c.position.z;K(60*Math.cos(R)-G*Math.sin(R),O*44,60*Math.sin(R)+G*Math.cos(R),Ve(M/.5,0,1))}Os(n,F.sh,F.el,35,38,N,B,V,-.8,O*.45,.1)}co(n,S,F=>M>0?{out:6*Ve(M/.5,0,1)}:{out:-_*2})}}var St={dk:2889766,skin:4728890,mid:6307916,light:8018522,pale:9989744,red:6097177,red2:9051178,blood:11545140,slime:9883712,slime2:6196780,vein:6961742,claw:13152424,hi:13080725},Sl=n=>n>.55?St.light:n>-.15?St.mid:St.skin,V0=[[26,28,104],[30,-16,92],[36,12,76],[32,-3,58],[20,40,70],[18,-44,66]];function cy(n){let{p:e,g:t,blob:i,relief:s,leg:r,chain:a,motes:o}=n.J,c=n.inner;n.H=128,n.stride=58;let h=t(c,-2,0,46);i(h,0,0,0,15,24,11,p=>p>0?St.mid:St.skin);let l=t(c,-2,0,50,0,.22,0);n.body=l,i(l,4,0,14,19,28,17,Sl),i(l,0,0,36,24,38,20,Sl),i(l,-9,4,54,18,32,14,p=>p>.2?St.mid:St.skin);for(let p of[1,-1])i(l,-2,p*35,44,12,12,11,Sl);for(let p=0;p<5;p++)e(l,1.6,30-p*3,1.6,St.dk,21.6-p*.4,0,26+p*4.4);for(let p=0;p<12;p++){let y=us(24,38,20,(We(p+20)-.5)*3.4,(We(p+30)-.4)*1.3,.2);e(l,1.4,1.4,5+We(p)*7,p%3?St.vein:St.red2,y.x,y.y,y.z+36,0,We(p+40)-.5,0,0)}let d=t(l,0,-3,22),m=s(d,Wi["Flesh Amalgam/chest"],{x:11,z:0,A:10,egg:[24,38,20,14]});n.cjaw=m.jaw;for(let p=0;p<8;p++){let y=4+We(p+90)*9;e(l,1.8,2.2,y,p%3?St.blood:St.red,22.4-p%2,-3+(p-3.5)*2.6,7-y/2)}let x=(p,y,v,M,g,w,f,u,_,A,E)=>{i(l,y-9,v,M-9,g*.7,w*.75,f*.6,St.skin);let T=t(l,y,v,M,u,_,A);i(T,-g*.45,0,0,g,w,f,Sl);let R=s(T,Wi[p],E);return{hd:T,jaw:R.jaw,rx:u,ry:_,rz:A}};n.heads=[x("Flesh Amalgam/left",8,27,68,10,11,14,.2,-.35,.35,{x:-1,z:0,A:10}),x("Flesh Amalgam/right",10,-17,60,11,13,17,-.1,.05,-.25,{x:-1,z:-1,A:11}),x("Flesh Amalgam/middle",19,12,40,9,10,13,0,.18,.1,{x:-1,z:0,A:9})];for(let[p,y]of[[1,-4],[1,4.5],[0,2.5]]){let v=n.heads[p].jaw;v&&a(v,{n:3,x:6,y,z:-7,col:M=>M?St.slime2:St.slime,link:(M,g,w)=>{w.p=Math.PI/2-.1+Math.sin(g*2.2+M+y)*.16,w.yw=0,w.l=3.4+M*1.2,w.w=w.th=1.8-M*.35}})}for(let p=0;p<5;p++){let y=(p-2)*12,v=We(p+50)*Vt;a(l,{n:5,x:-18,y,z:60+We(p)*4,col:M=>M%2?St.red2:St.vein,link:(M,g,w)=>{w.p=-1.05+M*.34+Math.sin(g*2.3-M*.9+v)*.3,w.yw=Math.PI+y*.04+Math.sin(g*1.7-M+v)*.4,w.l=4.6,w.w=w.th=3.2-M*.45}})}n.tear=[1,-1].map(p=>{let y=t(l,0,p*33,30);for(let v=0;v<12;v++)e(y,4+We(v)*5,3.4,4+We(v+1)*6,v%3?St.red2:St.blood,(We(v+2)-.5)*26,p*We(v+3)*3,(We(v+4)-.5)*38,v%4===0);return y.visible=!1,y});let b=t(l);n.seam=b;for(let p=0;p<11;p++){let y=6+p*4.6,v=16-p*2.2,M=us(24,38,20,v/38,(y-36)/20).x;e(b,1.6,3.4,3.6,St.red,M+.4,v,y),e(b,1.8,6.4,1,St.hi,M+.8,v,y+.6)}b.visible=!1,n.arm=[1,-1].map(p=>{let y=t(l,-2,p*38,44),v=t(y,34,0,0),M=t(v,38,0,0);e(y,34,13,13,St.mid,17,0,0),e(y,14,15,12,St.light,9,0,2),e(y,20,4,4,St.vein,19,p*4,6.4),e(v,38,11,11,St.skin,19,0,0),e(v,18,12,9,St.mid,27,0,1.2);for(let g=0;g<3;g++)e(v,1.8,1.8,5+We(g+p)*5,St.slime,8+g*9,p*(We(g+p)*5-2.5),-7-We(g)*2,1);e(M,10,14,6,St.mid,3,0,0);for(let g of[-5.4,-1.8,1.8,5.4])e(M,14,2.4,2.4,St.claw,13,g,-2,0,0,.4,0);return e(M,9,2.4,2.4,St.claw,7,p*7.4,-2.4,0,0,.55,p*.6),{sh:y,el:v,hd:M,s:p}}),n.ga=0;let S=(p,y,v)=>{e(p,v.l1,15,15,St.mid,v.l1/2,0,0),e(p,v.l1*.6,16,12,St.light,v.l1*.4,0,3),e(y,v.l2,12,12,St.skin,v.l2/2,0,0),e(y,7,15,20,St.dk,v.l2,0,5);for(let M of[-4.5,0,4.5])e(y,3,2.4,4,St.claw,v.l2+1.6,M,15.4)};for(let p of[1,-1])r(c,{x:-2,y:p*20,z:46,yaw:p*.75,l1:26,l2:27,D:16,ph:p>0?0:Math.PI,lift:p>0?9:4,swing:p>0?11:7,fwd:!0,s:p,build:S});o(n.root,30,(p,y,v,M)=>{if(M.still||M.act==="die"||M.down)return;if(p<18){let u=V0[p%V0.length],_=En(y*.5+p*.37);if(M.side===1&&u[1]<-10&&u[2]>80||M.side===2&&u[1]>10)return;v.x=u[0]+_*4,v.y=u[1]+(We(p)-.5)*6,v.z=Math.max(.6,u[2]*(1-_*_)),v.s=_>.96?3.4:1.4+We(p+3),v.c=p%4===3?12857402:p%2?9883712:7122480;return}let g=(y-n.ev.fleshBile)/.6;if(g<0||g>=1)return;let w=p-18,f=(w-5.5)*.09;v.x=30+g*120,v.y=(w%3-1)*10+Math.sin(f)*g*90,v.z=96-g*60-g*g*30+w%4*3,v.s=(3.4+w%3)*(1-g*.6),v.c=w%3?9883712:13168752}),n.pose=(p,y)=>{let{t:v,tel:M,act:g,die:w}=y,f=n.ev,u=y.fin===0?y.fq:0,_=y.fin===1?y.fq:0,A=p.side||0;n.dn=(n.dn||0)+((p.down?1:0)-(n.dn||0))*y.ez(5),g==="fleshGrasp"&&n.la!=="fleshGrasp"&&(n.ga^=1),n.la=g,g==="fleshGrasp"&&p.reach>0&&(n.rd=p.reach);let E=g==="fleshGrasp"?M:0,T=v-f.fleshGrasp,R=T>=0&&T<.75?T<.12?T/.12:T<.3?1:1-(T-.3)/.45:0,L=g==="fleshBile"?M:0,C=Ve(1-(v-f.fleshBile)/.35,0,1),D=g==="slam"?M:0,F=Ve(1-(v-f.slam)/.4,0,1),O=Ve(1-(v-f.finEnd)/.35,0,1);n.heads[0].hd.visible=n.heads[2].hd.visible=A!==2,n.heads[1].hd.visible=A!==1,n.tear[0].visible=A===2,n.tear[1].visible=A===1,n.seam.visible=(p.phase||0)>=2&&!A;let z=Math.sin(y.ph);c.rotation.x+=z*.07*y.wk,c.position.z-=Math.abs(Math.cos(y.ph))*2.4*y.wk,c.position.y+=z*2*y.wk,c.rotation.z+=(n.ga?-1:1)*.18*E;let N=Math.max(w>0?Ve(w/.6,0,1):0,n.dn*.85);N>0&&(c.position.z-=N*N*26,c.rotation.y+=N*.7,c.position.x+=N*10),n.body.rotation.y=.22-.16*L+.22*C-.24*D+.26*F-.1*u+.3*O+.12*y.sg+Math.sin(v*1.6)*.02,n.heads.forEach((B,V)=>{let K=Math.sin(v*(1.7+V*.4)+V*2);B.hd.rotation.set(B.rx+K*.06,B.ry-.35*L+.3*C+.1*K*y.wk+.25*y.sg+.45*N,B.rz+Math.sin(v*1.1+V)*.08),B.jaw&&(B.jaw.rotation.y=Math.max(.14+.1*Math.sin(v*3+V*2),L*.6,C*.7,u*.7,_*.55,D*.4,F*.3,y.ht*.3,y.sg*.3,N*.6))}),n.cjaw&&(n.cjaw.rotation.y=Math.max(.08+.05*Math.sin(v*2),u*.75,_*.9*(1-O),E*.2,R*.3,N*.5));for(let B of n.arm){let V=B.s,K=(V>0?0:1)===n.ga,Z=y.ph+(V>0?Math.PI:0),G=14+Math.sin(Z)*6*y.wk,ee=V*58,re=22+Math.sin(v*1.3+V)*2,ge=1,ie=(pe,Se,I,W)=>{G=He(G,pe,W),ee=He(ee,Se,W),re=He(re,I,W)};if(K&&(ie(-20,V*46,72,E),R>0)){let pe=Ve(n.rd||200,60,300);ie(pe,V*8,44,R),ge=He(1,Math.max(1,(pe-30)/38),R)}if(ie(10,V*30,140,D),ie(40,V*24,10,F),u>0){let pe=40+u*150;ie(pe*.7,V*pe*.75,48,Math.min(1,u*2)),ge=Math.max(ge,He(1,Math.max(1,(pe-26)/38),u))}_>0&&(ie(46,V*18,40,_),ge=Math.max(ge,He(160/38,1,_))),ie(26,V*40,6,y.sg*.7),ie(50,V*56,-18-c.position.z*.5,N),B.el.scale.x=ge,B.hd.scale.x=1/ge,Os(n,B.sh,B.el,34,38*ge,G,ee,re,-.6,V*.5,-.2)}co(n,y,()=>N>0?{out:N*10}:{out:-F*2})}}var Xe={blk:1313298,dk:2759206,steel:4864582,steel2:6179414,light:8416372,hi:12101283,rust:9065028,rust2:11037264,cloth:7216170,cloth2:4854304,gold:10779212,core:16734752,core2:16756800,fire:16726554};function ly(n){let{p:e,g:t,blob:i,prism:s,relief:r,leg:a,chain:o,piece:c,motes:h,glow:l}=n.J,d=n.inner;n.H=136,n.stride=40;let m=t(d,0,0,54);e(m,18,32,10,Xe.dk,0,0,2),e(m,20,36,4,Xe.steel,0,0,6),e(m,4,8,6,Xe.gold,10.5,0,6);let x=(T,R,L)=>{e(T,L.l1,13,14,Xe.steel,L.l1/2,0,0),e(T,L.l1*.6,14,10,Xe.steel2,L.l1*.45,0,3),e(R,7,15,15,Xe.light,0,0,1),e(R,L.l2,11,12,Xe.steel,L.l2/2,0,0),e(R,L.l2*.7,12,8,Xe.steel2,L.l2*.45,0,3),e(R,8,14,20,Xe.dk,L.l2,0,5),e(R,4,13,6,Xe.steel2,L.l2-1.5,0,13)};for(let T of[1,-1])a(d,{x:0,y:T*12,z:54,yaw:0,l1:27,l2:27,D:5,ph:T>0?0:Math.PI,lift:5,swing:10,fwd:!0,s:T,build:x});n.cl=0;for(let[T,R,L,C]of[[11,4.6,8.6,0],[11,-4.6,8.6,0],[-10,0,18,Math.PI]]){let D=We(T+R+3)*Vt;o(m,{n:6,x:T,y:R,z:-1,col:F=>F%2?Xe.cloth2:Xe.cloth,link:(F,O,z)=>{z.p=Math.PI/2-.08-F*.02-Math.sin(O*3-F*.6+D)*(.04+.2*n.cl),z.yw=C,z.l=5.4,z.w=L-F*.3,z.th=1.4}})}let b=t(d,0,0,60,0,.06,0);n.body=b,e(b,16,30,12,Xe.dk,0,0,4),e(b,16,36,26,Xe.steel,-2,0,24),e(b,10,30,22,Xe.dk,-10,0,26),e(b,12,18,6,Xe.dk,-1,0,34);let S=t(b,8.6,0,4);n.core=S,n.kmat=l(S);for(let T=0;T<9;T++)e(S,2.6,3.2,3+We(T+70)*5,T%3?Xe.core:Xe.core2,0,(T-4)*3,(We(T+71)-.5)*3,1);e(S,2,8,2.6,Xe.fire,.5,-4,3.6,1),e(S,2,6,2.4,Xe.core2,.6,5,-2.4,1);for(let T=0;T<5;T++)e(b,2.4,4,2,Xe.blk,9.8,(T-2)*6+2,4+(We(T+75)-.5)*6);let p=[],y=(T,R,L,C,D,F)=>{let O=t(T,R,L,C);return F(O),O.userData.home=[R,L,C],O.userData.ph=D,p.push(O),O};for(let T of[1,-1])y(b,7,T*12,18,2,R=>{e(R,6,10,22,Xe.steel2,0,0,0),e(R,2,8,18,Xe.light,3,0,1),e(R,2.2,4,4,Xe.rust,3.2,T*2,-6),e(R,6,3,20,Xe.steel,0,T*5,0)});y(b,-1,25,32,1,T=>{i(T,0,0,0,12,11,9,R=>R>.4?Xe.light:R>-.2?Xe.steel2:Xe.steel),e(T,20,6,3,Xe.hi,1,3,7),e(T,6,4,4,Xe.rust,6,6,2),e(T,24,14,2.4,Xe.dk,0,0,-8),e(T,8,3,3,Xe.rust2,-4,8,4)}),y(b,-1,-24,34,2,T=>{i(T,0,0,0,10,9,8,R=>R>.4?Xe.light:Xe.steel2),e(T,18,4,2,Xe.hi,0,-2,6),e(T,22,12,2.4,Xe.dk,0,0,-7),e(T,5,3,3,Xe.rust,5,-5,3)});for(let T of[1,-1])y(m,5,T*11,-6,T>0?1:2,R=>{e(R,6,14,14,Xe.steel2,0,0,0),e(R,2,12,3,Xe.light,3,0,5),e(R,3,5,4,Xe.rust,3,T*3,-3)});n.plates=p;let v=t(b,3,0,28);n.head=v,e(v,16,20,30,Xe.steel,-7,0,16);let M=Wi["Rusted Ghoul"];r(v,M,{x:-3,z:17,A:9,sq:!0,col:T=>{let R=M.pal[T.charCodeAt(0)-97];return M.glow.includes(T)?R:ty(R,.45)}});for(let T=0;T<6;T++)s(v,-4-T*1.6,(T-2.5)*3.6,34,10+We(T)*9,4.2,[Xe.blk,Xe.blk,Xe.cloth2,Xe.fire],(T-2.5)*.1,-.35-T*.06,!0);n.arm=[1,-1].map(T=>{let R=t(b,-1,T*23,30),L=t(R,24,0,0),C=t(L,22,0,0);return e(R,24,10,10,Xe.steel2,12,0,0),e(R,10,12,11,Xe.steel,6,0,0),e(R,6,11,11,Xe.light,23,0,0),e(L,22,9,9,Xe.steel,11,0,0),e(L,12,10,10,Xe.steel2,15,0,0),e(C,9,10,9,Xe.dk,3,0,0),e(C,4,11,4,Xe.steel2,4,0,4),{sh:R,el:L,hd:C,s:T}});let g=t(n.arm[0].hd,4,0,0),w=84;n.sword=g,n.blade=w+10,e(g,12,3.4,3.4,Xe.dk,-4,0,0),e(g,4.4,5,5,Xe.gold,-11,0,0),e(g,3.4,24,4,Xe.gold,3,0,0),e(g,3,6,6,Xe.rust2,3,0,0),e(g,w,7,2.6,Xe.light,7+w/2,0,0),e(g,w-12,1.8,.8,Xe.dk,7+(w-12)/2,0,1.5),e(g,6,5,2.2,Xe.light,7+w+2,0,0);for(let T=0;T<14;T++)for(let R of[1,-1]){if(We(T*2+(R>0?0:1)+80)<.24)continue;let L=2.8-T*.08;e(g,6.2,L,2.2,T%4===0?Xe.rust:Xe.hi,10+T*6,R*(3.5+L/2),0)}let f=t(n.arm[1].hd,6,0,-12);n.hook=f,e(f,2.4,2.4,10,Xe.rust,0,0,-3),e(f,7,2.4,2.4,Xe.rust2,3,0,-8),e(f,2.4,2.4,5,Xe.light,6,0,-5.5),e(f,2,2,3,Xe.hi,6,0,-2.5);let u=16,_=new Y,A=new Y;n.hk={H0:_,H1:A},c(d,u,T=>T%2?Xe.dk:Xe.steel,(T,R,L)=>{let C=A.distanceTo(_),D=Math.max(2,Math.min(u,Math.ceil(C/5)));if(T>=D){L.scale.setScalar(1e-4);return}L.position.lerpVectors(_,A,(T+.5)/D),Xt.subVectors(A,_),L.rotation.set(0,Math.atan2(-Xt.z,Math.hypot(Xt.x,Xt.y)),Math.atan2(Xt.y,Xt.x)),L.scale.set(Math.max(1,C/D)*1.1,1.6,1.6)});let E={wk:0};h(n.root,22,(T,R,L,C)=>{if(C.still||C.act==="die")return;let D=En(R*.6+T*.29),F=T*2.4,O=14+We(T)*12;L.x=Math.cos(F)*O*.6-4,L.y=Math.sin(F)*O,L.z=72+We(T+3)*52+D*34,L.s=(T%4?4.4:2.2)*(1-D)+.4,L.c=T%4?1838102:16734752}),h(n.root,8,(T,R,L,C)=>{if(C.still||!n.tip||E.wk<.3||C.act==="die")return;let D=En(R*3+T*.13);L.x=n.tip.x-D*6,L.y=n.tip.y+(We(T)-.5)*6*D,L.z=1+D*6-D*D*6,L.s=1.6*(1-D)+.3,L.c=T%2?16765040:16744496}),n.pose=(T,R)=>{let{t:L,tel:C,act:D,die:F}=R,O=n.ev,z=R.fin===0?R.fq:0,N=R.fin===1?R.fq:0,B=T.phase||0;E.wk=R.wk,n.ce===void 0&&(n.ce=O.ghoulCleave),O.ghoulCleave!==n.ce&&(n.ce=O.ghoulCleave,n.cn=(n.cn||0)+1),D==="ghoulHook"&&T.reach>0&&(n.rd=T.reach);let V=((n.cn||0)+1)%2?1:-1,K=(n.cn||0)%2?1:-1,Z=D==="ghoulCleave"?C:0,G=L-O.ghoulCleave,ee=G>=0&&G<.55?Ve(G/.2,0,1):-1,re=D==="ghoulHook"?C:0,ge=L-O.ghoulHook,ie=ge>=0&&ge<.75?ge<.15?ge/.15:ge<.3?1:1-(ge-.3)/.45:0,pe=O.finEnd>0?Ve(1-(L-O.finEnd)/1.1,0,1):0,Se=F>0?Ve(F/.7,0,1):0;n.cl+=((R.wk>.3||ee>=0?1:0)-n.cl)*R.ez(4),d.position.z+=Math.abs(Math.sin(R.ph))*1.2*R.wk-3*R.sg,d.rotation.x+=Math.sin(R.ph)*.03*R.wk,d.rotation.z+=(ee>=0?He(.35,-.45,ee)*(1-Ve((G-.2)/.35,0,1))*K:.35*Z*V)*.8,d.rotation.y+=.08*Z+.12*z-.1*N+.3*Math.min(1,pe*3),Se>0&&(d.position.z-=Se*Se*30,d.rotation.y+=Se*Se*.9,d.position.x+=Se*14);let I=O.p1===null?-1:Ve((L-O.p1)/1.2,0,1),W=O.molt===null?-1:Ve((L-O.molt)/1.2,0,1);n.plates.forEach((k,P)=>{let[J,ve,ue]=k.userData.home,Re=k.userData.ph===1?I:W,Ee=P*2.3+.5;k.position.set(J,ve,ue),k.rotation.set(0,0,0),k.scale.setScalar(1),k.visible=!0;let he=Re>=0?Re:F>0?Ve((F-.15)/.85,0,1)*.9:-1;he>=0&&(k.position.x+=Math.cos(Ee)*he*40+12*he,k.position.y+=Math.sign(ve||1)*he*40,k.position.z+=he*40-he*he*130,k.rotation.x=he*6,k.rotation.y=he*4,k.visible=Re<1)}),n.kmat.userData.flash.value=Math.max(R.hf,.08+B*.18+.08*Math.sin(L*7)+z*.5+N*.6-Se*.3),n.core.scale.setScalar(1+.08*Math.sin(L*5)+B*.12+z*.2);let $=n.arm[0],j=n.arm[1],Q=14,ce=22,ye=44,se=28,_e=-56,be=6,de=(k,P,J,ve,ue,Re,Ee)=>{Ee<=0||(Q=He(Q,k,Ee),ce=He(ce,P,Ee),ye=He(ye,J,Ee),se=He(se,ve,Ee),_e=He(_e,ue,Ee),be=He(be,Re,Ee))};de(2,26,44,-62,52,2,R.wk);let ae=V*1.9;if(de(30*Math.cos(ae)-6,30*Math.sin(ae),100,Math.cos(ae)*42,Math.sin(ae)*70,165,Z),ee>=0){let k=He(K*1.9,-K*1.55,ee),P=Ve((G-.25)/.3,0,1);de(30*Math.cos(k),30*Math.sin(k),66,118*Math.cos(k),118*Math.sin(k),56,1-P)}if(de(4,6,118,-10,10,210,z),de(0,6,112,-64,8,184,N),pe>0){let k=Ve((1-pe)/.15,0,1);de(He(0,36,k),6,He(112,42,k),He(-64,128,k),6,He(184,3,k),Math.min(1,pe*4))}if(de(14,26,30,60,44,0,R.sg),Se>0){let k=Tf(n,56,30,6),P=k.x,J=k.y,ve=k.z,ue=Tf(n,150,64,0);de(P,J,ve,ue.x,ue.y,ue.z,Se)}Os(n,$.sh,$.el,24,22,Q,ce,ye,-.4,.6,-.5),n.tip||(n.tip=new Y),ea.set(se-Q,_e-ce,be-ye),J4(n,n.sword,n.blade+2,pe>0?-8:-1,ea,n.tip),Se>0&&(ei.crossVectors(ea,na).normalize(),na.lerp(ei,Se).normalize()),X0(n,n.sword,ea.x,ea.y,ea.z,na.x,na.y,na.z);let Te=Math.max(z,N,Math.min(1,pe*4)),H=10,Be=-28,Me=48,je=(k,P,J,ve)=>{ve<=0||(H=He(H,k,ve),Be=He(Be,P,ve),Me=He(Me,J,ve))};if(je(6,-34,88,re),je(40,-12,72,ie),je(Q,ce-7,ye-8,Te),je(20,-36,24,R.sg),Se>0){let k=Tf(n,50,-34,6);je(k.x,k.y,k.z,Se)}Os(n,j.sh,j.el,24,22,H,Be,Me,-.4,-.6,-.5);let we=Al(n,j.hd,6,0,0);_.copy(we);let it=we.x,Ie=we.y,Ge=we.z-14;if(re>0){let k=L*(8+10*re);it=we.x+Math.cos(k)*16*re,Ie=we.y-4*re,Ge=we.z+Math.sin(k)*16*re-14*(1-re)}if(ie>0){let k=Ve(n.rd||300,60,600);it=He(it,k,ie),Ie=He(Ie,0,ie),Ge=He(Ge,34,ie)}Te>0&&(it=He(it,we.x,Te),Ie=He(Ie,we.y,Te),Ge=He(Ge,we.z-6,Te)),A.set(it,Ie,Ge),Q4(n,n.hook,it,Ie,Ge+3),n.hook.rotation.set(0,0,ie>0?-Math.PI/2:0),co(n,R,()=>Se>0?{out:Se*14,up:Se*12}:{out:R.sg*3})}}var ht={blk:1313816,dk:2234410,metal:3813446,metal2:5656162,light:8025222,hi:11708078,cable:8006200,cable2:11685456,red:16726586,red2:16747114,claw:10767436,claw2:13135976,clawdk:6958132};function hy(n){let{p:e,g:t,blob:i,relief:s,chain:r,piece:a,motes:o,glow:c}=n.J,h=n.inner;n.H=118,n.stride=46;let l=t(h,0,0,74);n.body=l,n.lit=0;for(let g=0;g<12;g++){let w=g<6,f={x:w?-8+We(g)*10:-4+We(g)*8,y:(We(g+5)-.5)*(w?40:26),z:w?12:-24,ph:We(g+9)*Vt,red:g%2===0};r(l,{n:w?8:6,x:f.x,y:f.y,z:f.z,col:u=>f.red?u%3?ht.cable:ht.cable2:u%2?ht.blk:ht.dk,link:(u,_,A)=>{let E=Math.sin(Math.floor(_*6)/6*3+f.ph)*.05;w?(A.p=-1.35+u*.38+E,A.yw=Math.PI+f.y*.02,A.l=6.4):(A.p=Math.PI/2-.15+Math.sin(_*2+f.ph-u)*.12,A.yw=f.y>0?Math.PI/2+.7:-Math.PI/2-.7,A.l=5.6),A.w=A.th=2.3-u*.12}})}n.cables=n.pieces.reduce((g,w)=>g+w.n,0),i(l,-4,4,6,14,24,12,g=>g>.4?ht.metal2:g>-.3?ht.metal:ht.dk),e(l,26,6,4,ht.light,-6,2,17.5),i(l,0,0,-17,10,14,15,g=>g>.5?ht.metal:ht.dk);for(let g=0;g<5;g++){let w=-7-g*5.6,f=13-g*1.6,u=8.6-g*.9;e(l,2.2,f,2,ht.cable2,u,0,w);for(let _ of[1,-1])e(l,2,6,2,ht.cable,u-2.6,_*(f/2+2),w+.6,0,0,0,_*.7)}let d=t(l,8,-11,18);n.head=d,i(d,-5,0,0,10,12,14,g=>g>.3?ht.metal2:ht.metal);let x=s(d,Wi["Cyber Dread"],{x:-2,z:0,A:11}).at(13,17),b=t(d,x.x+.4,x.y,x.z);e(b,1.4,4.6,4.6,ht.red,0,0,0,1),e(b,1,2,2,16767176,.5,.6,.6,1),n.lens=b;let S=t(l,2,22,20);i(S,0,0,0,11,11,11,g=>g>.3?ht.light:ht.metal2),e(S,2,9,9,ht.blk,10.2,0,0),e(S,8,3,3,ht.light,3,4,10),e(S,3,12,2,ht.metal,9,0,-6.4);let p=t(S,11.4,0,0);e(p,1.6,6,6,ht.red,0,0,0,1),e(p,1,2.4,2.4,16767176,.4,.8,.8,1),n.lmat=c(b,p),n.arm=[1,-1].map(g=>{let w=t(l,0,g*22,4),f=t(w,26,0,0),u=t(f,30,0,0);e(w,13,13,13,ht.metal2,0,0,0),e(w,26,10,10,ht.metal,13,0,0),e(w,18,3,3,ht.light,13,0,5.6),e(w,8,11,11,ht.metal2,25,0,0),e(f,30,8.6,8.6,ht.metal,15,0,0),e(f,18,3,3,ht.hi,12,0,5),e(f,24,2.4,2.4,ht.cable2,16,g*5,1),e(f,9,10,10,ht.metal2,2,0,0),e(u,12,16,13,ht.claw,5,0,0),e(u,7,17,4,ht.clawdk,6,0,7);let _=[1,-1].map(A=>{let E=t(u,10,0,A*4.6);return e(E,16,8,7,ht.claw,8,0,0),e(E,13,7,6,ht.claw2,19,0,-A*3.6,0,0,A*.55,0),e(E,9,5,4.4,ht.clawdk,27,0,-A*9,0,0,A*1.15,0),E.userData.u=A,E});return{sh:w,el:f,cw:u,f:_,s:g}}),n.pods=[1,-1].map(g=>{let w=t(l,-13,g*10,15);e(w,14,9,7,ht.metal2,0,0,0);for(let u=0;u<3;u++)e(w,2,2.4,2.4,ht.red,-5+u*5,0,3.8,1);let f=t(w,7,0,3.6);return e(f,14,9.4,1.6,ht.light,-7,0,.8),{q:w,lid:f,s:g}});let y=t(l,-17,0,0);for(let g=0;g<3;g++)e(y,2,16,2,ht.red2,-1,0,-4+g*4,1);n.vent=y,n.tmat=c(y);let v=12,M=[];for(let g=0;g<v;g++)M.push({x:0,y:0,z:0,p:0,yw:0,l:6.6,w:4});n.ts=M,a(l,v,g=>g===v-1?ht.red:g%2?ht.metal2:ht.metal,(g,w,f)=>{let u=M[g];f.position.set(u.x,u.y,u.z),f.rotation.set(0,u.p,u.yw),f.scale.set(Math.max(.001,u.l*1.1),Math.max(.001,u.w),Math.max(.001,u.w))}),o(n.root,24,(g,w,f,u)=>{if(u.still)return;if(g<8){if(!(u.over||n.lit>.1)||u.act==="die")return;let E=En(w*1.4+g/8);f.x=-24-E*10,f.y=(g-3.5)*3,f.z=74+E*30,f.s=(g%2?2.6:1.6)*(1-E)+.3,f.c=n.lit>.1?16726586:g%2?16747072:9077908;return}if(g<14){let E=(w-n.ev.missileLock)/.7;if(E<0||E>=1)return;let T=g-8,R=T%2?1:-1;f.x=-12+E*60,f.y=R*(10+E*20*(T>>1)),f.z=94+E*80-E*E*40,f.s=3*(1-E*.5),f.c=T%3?16738880:16769184;return}if(n.cutT===void 0||u.act==="die")return;let _=En(w*2+g*.3),A=n.ts[2];f.x=A.x-_*4,f.y=A.y+(We(g)-.5)*8,f.z=74+A.z+_*8-_*_*16,f.s=1.8*(1-_)+.3,f.c=g%2?16765040:10479871}),n.pose=(g,w)=>{let{t:f,tel:u,act:_,die:A}=w,E=n.ev,T=w.fin===0?w.fq:0,R=w.fin===1?w.fq:0,L=g.over?1:0,C=A>0?Ve(A/.6,0,1):0,D=_==="cyberGrid"?u:0,F=Ve(1-(f-E.cyberGrid)/.35,0,1),O=_==="missileLock"?u:0,z=Ve(1-(f-E.missileLock)/.4,0,1),N=_==="slam"?u:0,B=Ve(1-(f-E.slam)/.4,0,1);n.lit+=((w.fin>=0?Math.min(1,w.fin===1?1:w.fq*1.6):0)-n.lit)*w.ez(4);let V=Vt/6,K=En(w.ph/V);w.ph=(Math.floor(w.ph/V)+Math.min(1,K*(L?3.4:2.5)))*V,h.position.z+=Math.sin(Math.floor(f*6)/6*2.3)*2.6+6*D-4*O-12*n.lit+6*N-8*B-8*w.sg-C*C*58,h.rotation.y+=-.08*D+.1*O-.25*N+.22*B+.12*n.lit+.15*w.sg+C*.5;let Z=Math.floor(f*(L?2.6:1.5)),G=C>0?0:1-Math.max(D,O,n.lit);if(n.head.rotation.set((We(Z+3)-.5)*.25*G+Math.sin(f*40)*.03*w.sg,(We(Z+7)-.5)*.3*G+.3*w.sg+.3*C,(We(Z)-.5)*.6*G+Math.sin(f*6)*.5*D),n.lmat.userData.flash.value=Math.max(w.hf,.2+.6*D+.5*F+.4*O+n.lit*.6+R*.4+.2*Math.sin(f*9)-C),n.lens.scale.setScalar(1+.3*D+.4*n.lit+.3*R),n.tmat.userData.flash.value=Math.max(w.hf,L*(.35+.3*Math.sin(f*12))),n.pods.forEach(Se=>{Se.lid.rotation.y=Math.max(O*1.25,z*1.25)*(1-C)}),n.pm&&Math.abs(n.lit-(n.lc||0))>.04){n.lc=n.lit;let Se=0;for(let I of n.pieces){if(Se>=n.cables)break;for(let W=0;W<I.n;W++,Se++){let $=I.col(W);sa.setHex($),($===ht.cable||$===ht.cable2)&&sa.lerp(Y4.setHex(ht.red),n.lit*.85),n.pm.setColorAt(Se,sa)}}n.pm.instanceColor.needsUpdate=!0}for(let Se of n.arm){let I=Se.s,W=w.ph+(I>0?Math.PI:0),$=I>0?20:26,j=I>0?46:-48,Q=I>0?46:60,ce=(_e,be,de,ae)=>{ae<=0||($=He($,_e,ae),j=He(j,be,ae),Q=He(Q,de,ae))};ce(30+Math.sin(W)*12,I*44,42+Math.max(0,Math.cos(W))*14,w.wk),ce(46,I*42,0,D),ce(24,I*34,72,O),ce(24,I*26,104,N),ce(58,I*16,0,B),ce(40,I*52,-4,n.lit),ce(26,I*40,22,w.sg),ce(40,I*50,-10,C),Os(n,Se.sh,Se.el,26,30,$,j,Q,.2,I*.9,.6);let ye=Math.max(D,B,n.lit,C)*.9;X0(n,Se.cw,1-ye*.6,I*.18,-.3-ye,0,0,1);let se=Math.max(.2+.15*Math.sin(f*3+I),N*.9,n.lit*.6,w.sg*.7,C*.8,O*.5)*(1-B*.8);Se.f.forEach(_e=>{_e.rotation.y=-_e.userData.u*se*.6})}g.tailCut?n.cutT===void 0&&(n.cutT=f,n.cutAt=n.ts.map(Se=>({x:Se.x,y:Se.y,z:Se.z,yw:Se.yw}))):n.cutT=void 0;let ee=-(74+h.position.z),re=n.cutT===void 0?-1:f-n.cutT,ge=-2,ie=0,pe=-32;for(let Se=0;Se<n.ts.length;Se++){let I=n.ts[Se],W=Math.sin(Math.floor(f*5)/5*1.6-Se*.5)*.18*(1-n.lit),$=6.6-Se*.12,j=He(1.25-Se*.1+Math.sin(f*1.7-Se*.4)*.05,-.45+Se*.22,n.lit),Q=Math.PI+W;C>0&&(Q+=C*.4*Math.sin(Se));let ce=Se<n.ts.length-2||n.lit<.5?ee+1.6:-1e9;pe-Math.sin(j)*$<ce&&(j=Math.asin(Ve((pe-ce)/$,-1,1)));let ye=Math.cos(j);if(I.p=j,I.yw=Q,I.l=$,I.w=4.6-Se*.2,I.x=ge+ye*Math.cos(Q)*$/2,I.y=ie+ye*Math.sin(Q)*$/2,I.z=pe-Math.sin(j)*$/2,ge+=ye*Math.cos(Q)*$,ie+=ye*Math.sin(Q)*$,pe-=Math.sin(j)*$,re>=0&&Se>=3){let se=n.cutAt[Se],_e=Ve(re/.5,0,1),be=1-Ve((re-3)/.6,0,1);I.x=se.x-_e*8,I.y=se.y+_e*(Se-3)*1.2,I.z=He(se.z,ee+2,_e*_e),I.p=He(I.p,0,_e),I.yw=se.yw,I.w*=be,I.l*=be}}}}var Et={dk:1970744,skin:6966432,skin2:9070274,skin3:11176156,robe:3021398,robe2:4204142,robe3:5648522,blue:5265038,blue2:7765690,pink:13656280,pink2:15902450,star:16575743,gem:16740064};function fy(n){let{p:e,g:t,blob:i,relief:s,chain:r,piece:a,motes:o,glow:c}=n.J,h=n.inner;n.H=146,n.stride=80;let l=t(h,0,0,92);n.body=l,i(l,0,0,8,9,15,14,w=>w>.2?Et.robe2:Et.robe);let d=[],m=10,x=8.6,b=t(l,0,0,-4);for(let w=0;w<m;w++)d.push(b),w<m-1&&(b=t(b,0,0,-x));n.rings=d;let S=w=>{let f=w/(m-1);return{d:He(18,34,f),w:He(28,58,f*.8+f*f*.2),x:-f*6}},p=q0(e,d,S,x,18,(w,f)=>w/(m-1)>.62?f%2?Et.blue:Et.blue2:f%4===1?Et.robe3:f%2?Et.robe2:Et.robe);e(d[0],16,26,6,Et.robe,0,0,-3);for(let w=0;w<m;w++){for(let f=0;f<4;f++){let u=We(w*5+f+3)<.6,_=p(w,(We(w*7+f)-.5)*2.6,We(w*3+f+9),3.4);e(d[w],1.2,u?1.6:2.4,u?1.6:2.4,u?Et.star:Et.pink2,_.x,_.y,_.z,1,..._.r)}if(w%3===1){let f=p(w,(We(w)-.5)*.8,.6,3.4);e(d[w],.8,S(w).w*.3,1.4,Et.pink,f.x,f.y,f.z,1,...f.r)}}for(let w=0;w<14;w++){let f=w/14*Vt,u=We(w+60)*Vt,_=p(m-1,f,1,1.2);r(d[m-1],{n:3,x:_.x,y:_.y,z:_.z,col:A=>(w+A)%2?Et.blue:Et.blue2,link:(A,E,T)=>{T.p=Math.PI/2-.2-(n.flow||0)*.25+Math.sin(E*2.2-A+u)*.14,T.yw=f,T.l=4.4,T.w=5-A*.9,T.th=1.3}})}let y=t(l,9.6,0,12);e(y,1.6,6,6,Et.gem,0,0,0,1,Math.PI/4,0,0),e(y,1,3,3,16777215,.5,0,0,1,Math.PI/4,0,0),n.gem=y,n.gmat=c(y),e(l,5,34,40,Et.robe2,-9,0,40),e(l,2.4,38,4,Et.blue2,-6.6,0,60);for(let w of[1,-1])e(l,18,5,34,Et.robe3,-2,w*17,38,0,0,0,w*.25),e(l,18,2.4,3,Et.blue2,-2,w*19.4,56,0,0,0,w*.25),e(l,3,6,30,Et.blue2,7,w*15,34,0,0,0,w*.25);e(l,6,6,10,Et.skin,0,0,30);let v=t(l,1,0,42);n.head=v,i(v,-4,0,0,10,11,14,w=>w>.3?Et.skin2:Et.skin),i(v,-6,0,9,9,10,8,Et.skin2),s(v,Wi["Void Weaver"],{x:-2,z:1,A:10});let M=(w,f)=>{let u=f?22:20,_=f?22:20,A=t(l,0,w*(f?15:12),f?26:10),E=t(A,u,0,0),T=t(E,_,0,0);e(A,u,5,5,Et.skin,u/2,0,0),e(A,u*.8,8,8,Et.robe2,u*.4,0,0),e(A,4,10,10,Et.blue,u*.85,0,0),e(E,_,4.2,4.2,Et.skin2,_/2,0,0),e(T,5,6,2.4,Et.skin2,2,0,0);let R={sh:A,el:E,hd:T,s:w,up:f,l1:u,l2:_,spread:.4,curl:.2,pluck:0};return a(T,8,Et.skin3,(L,C,D)=>{let F=L>>1,O=L&1,z=(F-1.5)*.3*(1+R.spread)+Math.sin(C*3+F+w)*.05,N=R.curl*.6+Math.sin(C*4+F*1.3)*R.pluck,B=R.curl*1.1,V=5.4,K=4.6,Z=(F-1.5)*1.5,G=Math.cos(N)*Math.cos(z),ee=Math.cos(N)*Math.sin(z),re=-Math.sin(N);if(!O)D.position.set(4+G*V/2,Z+ee*V/2,re*V/2),D.rotation.set(0,N,z),D.scale.set(V,1.2,1.2);else{let ge=N+B,ie=Math.cos(ge)*Math.cos(z),pe=Math.cos(ge)*Math.sin(z),Se=-Math.sin(ge);D.position.set(4+G*V+ie*K/2,Z+ee*V+pe*K/2,re*V+Se*K/2),D.rotation.set(0,ge,z),D.scale.set(K,1.1,1.1)}}),R};n.arm=[M(1,1),M(-1,1),M(1,0),M(-1,0)];let g=t(h,10,44,138);n.star=g,e(g,4.4,4.4,4.4,Et.star,0,0,0,1);for(let[w,f,u]of[[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],[1,0,0],[-1,0,0]])e(g,w?12:1.8,f?12:1.8,u?12:1.8,Et.pink2,w*6,f*6,u*6,1);for(let[w,f]of[[1,1],[1,-1],[-1,1],[-1,-1]])e(g,1.3,1.4,1.4,Et.star,0,w*3.6,f*3.6,1);n.smat=c(g),n.orbAt=new Y,o(n.root,26,(w,f,u,_)=>{if(_.still||_.act==="die")return;if(w<10){let L=f*2.2+w/10*Vt,C=n.star.position,D=n.star.scale.x,F=(9+3*Math.sin(f*3+w))*D;u.x=C.x+Math.cos(L)*F*.5,u.y=C.y+Math.sin(L)*F,u.z=C.z+Math.sin(L*2)*4*D,u.s=(w%3?1.2:2)*Math.min(2,D),u.c=w%2?16574719:15765744;return}if(w<18){let L=En(f*.4+w*.21);u.x=(We(w)-.3)*30,u.y=(We(w+5)-.5)*60,u.z=10+L*120,u.s=1.6*(1-L)+.3,u.c=w%2?15902450:12099839;return}let A=n.orbK||0;if(A<=0)return;let E=w-18,T=f*5+E/8*Vt,R=n.orbAt;u.x=R.x+Math.cos(T)*4*A,u.y=R.y+Math.sin(T)*4*A,u.z=R.z+Math.sin(T*1.5)*3*A,u.s=(E%2?5:3)*A,u.c=E%2?2755144:13656319}),n.pose=(w,f)=>{let{t:u,tel:_,act:A,die:E}=f,T=n.ev,R=f.fin===0?f.fq:0,L=f.fin===1?f.fq:0,C=w.phase||0,D=E>0?Ve(E/.8,0,1):0;n.op=(n.op||0)+(((w.open||0)>0?1:0)-(n.op||0))*f.ez(6);let F=n.op,O=A==="threadCut"?_:0,z=Ve(1-(u-T.threadCut)/.3,0,1),N=A==="voidOrb"?_:0,B=Ve(1-(u-T.voidOrb)/.3,0,1),V=A==="slam"?_:0,K=Ve(1-(u-T.slam)/.4,0,1),Z=f.fin===1?L:0,G=T.finEnd>0?Ve(1-(u-T.finEnd)/.5,0,1):0;h.position.z+=4+Math.sin(u*1.1)*2.5+R*6-D*D*40,n.flow=(n.flow||0)+(f.wk*.8+R*.5+L+F*.4-(n.flow||0))*f.ez(4),n.rings.forEach((ie,pe)=>{ie.rotation.y=n.flow*.025+Math.sin(u*1.3-pe*.5)*(.008+.012*n.flow)+D*.06,ie.rotation.x=Math.sin(u*.9-pe*.4)*.012,ie.scale.z=pe?1:1-D*.55}),n.head.rotation.set(Math.sin(u*.7)*.06,-.06-.4*F+.12*f.sg+.35*D-.15*R,Math.sin(u*.5)*.1),n.gmat.userData.flash.value=Math.max(f.hf,.2+.2*Math.sin(u*3)+C*.15+R*.5);let ee={1:[[12,44,108],[16,34,58]],"-1":[[12,-50,104],[18,-44,72]]};for(let ie of n.arm){let pe=ie.s,Se=ee[pe][ie.up?0:1],I=Se[0],W=Se[1],$=Se[2]+Math.sin(u*1.2+pe+(ie.up?0:2))*3,j=(Q,ce,ye,se)=>{se<=0||(I=He(I,Q,se),W=He(W,ce,se),$=He($,ye,se))};ie.spread=.4,ie.curl=.2,ie.pluck=0,ie.up?(j(6,pe*64,122,O),j(30,pe*8,96,z),j(6,pe*44,124,N),j(0,pe*20,172,V),j(40,pe*16,40,K),j(-2,pe*40,176,R),j(8,pe*14,172,Z),j(0,pe*46,80,F),j(10,pe*40,64,f.sg),j(10,pe*34,30,D)):(j(10,pe*62,72,O),j(30,pe*9,84,z),j(26,pe*7,84,N),j(42,pe*6,86,B),j(6,pe*30,150,V),j(30,pe*22,30,K),j(4,pe*52,142,R),j(10,pe*18,150,Z),j(6,pe*30,40,F),j(14,pe*30,36,f.sg),j(12,pe*30,18,D)),O>0&&(ie.spread=1.2,ie.pluck=.25*O),N>0&&(ie.curl=He(ie.curl,.9,N)),(R>0||Z>0)&&(ie.spread=1.4,ie.curl=.1),(F>0||D>0)&&(ie.curl=He(ie.curl,1.1,Math.max(F,D))),Os(n,ie.sh,ie.el,ie.l1,ie.l2,I,W,$,-.5,pe*.4,ie.up?.6:-.6),ie.hd.rotation.y=ie.up?-1.1+.6*Math.max(O,z,K,F,D):-.2+.2*Math.sin(u*1.4+pe)}n.orbK=N>0?N:B*.6,n.orbK>0&&(Dn.copy(Al(n,n.arm[2].hd,4,0,0)),n.orbAt.copy(Al(n,n.arm[3].hd,4,0,0)).add(Dn).multiplyScalar(.5),h.updateMatrix(),n.orbAt.applyMatrix4(h.matrix),n.orbAt.x+=B*40);let re=Math.max(R,Z),ge=(1+C*.35)*(1+R*1.6)*(Z>0?He(2.6,.35,Z):1)*(1+G*2.2)*(1-D*.7)*(1-F*.3);n.star.position.set(He(10,0,re),He(44,0,re),He(138+Math.sin(u*1.6)*4,208,re)-D*D*130-F*16),n.star.rotation.set(u*.7,0,u*(.9+C*.6)),n.star.scale.setScalar(Math.max(.05,ge)),n.smat.userData.flash.value=Math.max(f.hf,.3+.3*Math.sin(u*4)+C*.2+R*.4+G*.6-F*.3)}}var at={blk:920092,dk:1183270,navy:1577522,navy2:2234952,blue:3027052,blue2:4871848,purple:4990576,violet:7097508,crown:12231354,crown2:14600918,crown3:9072784,gem:10502368,gem2:14708991,eye:15219282,eye2:16748608,eyeP:12079344,pupil:1180680,lid:2761298,star:15393535,claw:2761296},dy=[[19,120],[-9.5,118],[5,107],[14,102],[-9.5,104],[-18,98],[12,91],[-5,93],[-11.5,85],[9,82],[-22,125],[29,74],[-32,68],[39,95],[0,70],[-40,78]];function uy(n){let{p:e,g:t,blob:i,prism:s,piece:r,motes:a,glow:o}=n.J,c=n.inner;n.H=170,n.stride=96;let h=t(c,0,0,124);n.body=h,i(h,-2,0,0,12,22,12,at.dk);let l=[],d=11,m=11.6,x=t(h,0,0,4);for(let g=0;g<d;g++)l.push(x),g<d-1&&(x=t(x,0,0,-m));n.rings=l;let b=g=>{let w=g/(d-1);return{d:He(30,76,Math.pow(w,1.3)),w:He(52,150,Math.pow(w,1.15)),x:-w*18}},S=q0(e,l,b,m,22,(g,w)=>w%5===2?at.purple:w%2?at.navy2:at.navy);e(l[0],26,46,6,at.navy,0,0,-3);for(let g=0;g<d;g++)for(let w=0;w<6;w++){let f=S(g,(We(g*9+w)-.5)*Vt,We(g*4+w+2),3.8);e(l[g],1,1.3,1.3,w%3?at.star:at.blue2,f.x,f.y,f.z,1,...f.r)}for(let g=0;g<14;g++){let w=S(d-1,g/14*Vt,1,1);e(l[d-1],7,9,4,g%2?at.blue:at.navy2,w.x,w.y,w.z-1.4,0,...w.r)}let p=dy.map(([g,w],f)=>{let u=0;for(;u<d-1&&128-u*m-m>w;)u++;let _=Ve((128-u*m-w)/m,0,1),A=b(u),E=b(Math.min(d-1,u+1)),T=Math.asin(Ve(g/(He(A.w,E.w,_)/2),-.95,.95)),R=f%5===3?at.eyeP:f%3===1?at.eye2:at.eye,L=S(u,T,_,2.8),C=S(u,T,_,3.3),D=S(u,T,_,3.7),F=S(u,T,_,4.4);return e(l[u],.8,12,7.6,at.purple,L.x,L.y,L.z,0,...L.r),e(l[u],1.2,10,5.4,R,C.x,C.y,C.z,1,...C.r),e(l[u],.6,5,3.6,R===at.eyeP?15245567:at.eye2,C.x+.3,C.y,C.z,1,...C.r),e(l[u],1.4,1,4.6,at.pupil,D.x,D.y,D.z,0,...D.r),{pa:l[u],x:F.x,y:F.y,z:F.z,r:F.r,ux:-Math.sin(F.ph)*Math.cos(F.na),uy:-Math.sin(F.ph)*Math.sin(F.na),uz:Math.cos(F.ph),o:0,i:f}});n.eyes=p;let y=new Map;for(let g of p)y.has(g.pa)||y.set(g.pa,[]),y.get(g.pa).push(g);y.forEach((g,w)=>r(w,g.length,at.lid,(f,u,_)=>{let A=g[f],E=1-A.o,T=3.6-3.6*E;_.position.set(A.x+A.ux*T,A.y+A.uy*T,A.z+A.uz*T),_.rotation.set(A.r[0],A.r[1],A.r[2]),_.scale.set(1.6,11.6,.6+7.4*E)}));let v=t(h,2,0,16);n.head=v,i(v,-3,0,0,11,12,14,g=>g>.5?at.navy2:at.navy),s(v,-6,0,10,12,9,[at.navy,at.navy2,at.navy2],0,-.5),e(v,4,14,18,at.blk,6,0,-1),e(v,1.2,2,2,at.star,8.3,0,4,1),e(v,.8,4.4,.8,at.star,8.3,0,4,1),e(v,.8,.8,4.4,at.star,8.3,0,4,1);let M=t(v,-1,0,12);n.crown=M,e(M,17,19,3.4,at.crown3,0,0,0),e(M,16,18,1.4,at.crown,0,0,2.2);for(let g=0;g<9;g++){let w=g/9*Vt,f=w<.2||w>Vt-.2?22:Math.abs(Math.sin(w/2))>.8?10:15;s(M,Math.cos(w)*7.4,Math.sin(w)*8.4,1.5,f,3,[at.crown3,at.crown,at.crown2,at.crown2],-Math.sin(w)*.22,Math.cos(w)*.18,!1)}for(let[g,w,f]of[[0,5,at.gem2],[4.6,3.4,at.gem],[-4.6,3.4,at.gem]])e(M,2,2.8,2.8,f,8.4,g,w,1,Math.PI/4,0,0);n.cmat=o(M);for(let g of[1,-1]){let w=t(h,-2,g*20,8);i(w,0,0,0,10,10,8,at.navy2);for(let f=0;f<4;f++)s(w,-2+f*1.5,g*(4+f*3),4,14+f*4-(f===3?6:0),4.4,[at.navy2,at.blue,at.blue2,at.violet],-g*(.5+f*.25),-.25,!1)}n.arm=[1,-1].map(g=>{let w=t(h,-2,g*24,6),f=t(w,38,0,0),u=t(f,40,0,0);e(w,38,11,11,at.dk,19,0,0),e(w,30,6,4,at.navy2,17,0,5.4),e(f,40,9,9,at.blk,20,0,0),e(f,24,5,3,at.navy,22,0,4.6),e(u,10,16,6,at.dk,4,0,0);let _={sh:w,el:f,hd:u,s:g,curl:.3};return r(u,10,A=>A%2?at.claw:at.blk,(A,E,T)=>{let R=A>>1,L=A&1,C=(R-2)*.3+Math.sin(E*.8+R)*.04,D=_.curl*.7+(R===0||R===4?.2:0),F=_.curl*1.2,O=16,z=14,N=(R-2)*3,B=Math.cos(D)*Math.cos(C),V=Math.cos(D)*Math.sin(C),K=-Math.sin(D);if(!L)T.position.set(6+B*O/2,N+V*O/2,K*O/2),T.rotation.set(0,D,C),T.scale.set(O,3,3);else{let Z=D+F,G=Math.cos(Z)*Math.cos(C),ee=Math.cos(Z)*Math.sin(C),re=-Math.sin(Z);T.position.set(6+B*O+G*z/2,N+V*O+ee*z/2,K*O+re*z/2),T.rotation.set(0,Z,C),T.scale.set(z,2.2,2.2)}}),_}),a(n.root,22,(g,w,f,u)=>{if(u.still||u.act==="die")return;if(g<14){let E=En(w*.3+g*.31),T=g*2.4;f.x=Math.cos(T)*50*(1+E*.4)-14,f.y=Math.sin(T)*70*(1+E*.4),f.z=4+E*60,f.s=(5+g%3*2)*(1-E)+.4,f.c=g%3?2759242:4860538;return}let _=g-14,A=_*.8+w*.2;f.x=Math.cos(A)*30-10,f.y=Math.sin(A)*50,f.z=30+_*10+Math.sin(w*2+_)*3,f.s=Math.sin(w*3+_*2)>.6?1.6:.4,f.c=15393535}),n.pose=(g,w)=>{let{t:f,tel:u,act:_,die:A}=w,E=n.ev,T=w.fin===0?w.fq:0,R=w.fin===1?w.fq:0,L=A>0?Ve(A/.85,0,1):0,C=_==="aim"?u:0,D=_==="charge"?1:0,F=_==="nova"?u:0,O=Ve(1-(f-E.nova)/.4,0,1),z=_==="call"?1:0,N=_==="slam"?u:0,B=Ve(1-(f-E.slam)/.45,0,1);c.position.z+=Math.sin(f*.8)*2,c.rotation.y+=.12*C+.2*D-.06*F+.1*B,n.body.position.z=124-L*L*70,n.spr=(n.spr||0)+(Math.max(T,R*.9,F*.4,O*.5,B*.3)-(n.spr||0))*w.ez(3),n.flow=(n.flow||0)+(w.wk*.6+D-(n.flow||0))*w.ez(4);let V=Z=>1+n.spr*(Z/(n.rings.length-1))**2*1.6;n.rings.forEach((Z,G)=>{let ee=V(G)/(G?V(G-1):1);Z.rotation.y=Math.sin(f*.9-G*.5)*.008+n.flow*.03,Z.rotation.x=Math.sin(f*.7-G*.4)*.008,Z.scale.set(ee,ee,G?1:1-L*.5)}),n.awake=(n.awake||0)+(Math.max(F,O,z*.8,C*.6,D*.5,B*.5,w.fin===1?1:T*1.1,w.sg*.15)-(n.awake||0))*w.ez(4);for(let Z of n.eyes){let G=Z.i%2===0||En(f*.07+Z.i*.37)<.2?1:0,ee=En(f*.23+Z.i*.61)<.04,re=A>0?L<Z.i/16?G:0:Math.max(G,n.awake*16>Z.i+.5?1:0)*(ee&&n.awake<.5?0:1);Z.o+=(re-Z.o)*w.ez(re>Z.o?8:12)}n.cmat.userData.flash.value=Math.max(w.hf,.1+T*.6+R*.8+.05*Math.sin(f*2)),n.head.rotation.set(Math.sin(f*.6)*.04,.1*C-.1*F-.08*T+.25*w.sg+.3*L,Math.sin(f*.4)*.06);let K=A>0?Ve((A-.2)/.6,0,1):0;n.crown.position.set(-1+K*22,0,12-K*K*(140-L*L*70)),n.crown.rotation.set(K*1.4+.3*w.sg,K*.6,0);for(let Z of n.arm){let G=Z.s,ee=12,re=G*66,ge=176+Math.sin(f*.9+G)*4,ie=(pe,Se,I,W)=>{W<=0||(ee=He(ee,pe,W),re=He(re,Se,W),ge=He(ge,I,W))};Z.curl=.3+.1*Math.sin(f*.7+G),ie(-20,G*50,150,C),ie(60,G*30,110,D),ie(0,G*80,192,F),ie(10,G*92,162,O),ie(20,G*84,140,z),ie(6,G*16,200,N),ie(72,G*22,8,B),ie(0,G*70,200,T),ie(10,G*12,206,R),ie(20,G*50,90,w.sg),ie(30,G*60,20,L),(D>0||F>0||O>0||z>0)&&(Z.curl=.05),(C>0||N>0||R>0)&&(Z.curl=He(Z.curl,.9,Math.max(C,N,R))),Os(n,Z.sh,Z.el,38,40,ee,re,ge,-.5,G*.5,-.3)}}}var Z0={"Crystal Scurrier":Y0,"Gloom Eye":ny,"Banshee Phantasm":iy,"Chitin Horror":ry,"Spore Brute":oy,"Flesh Amalgam":cy,"Rusted Ghoul":ly,"Cyber Dread":hy,"Void Weaver":fy,"Nameless King":uy},py=new Set(Object.keys(Z0));function K0(n){let e=$4("boss:"+n);return e.name=n,(Z0[n]||Y0)(e),e.join(),e.top=e.H,e.seed=We(n.length)*Vt,e}var Cf=["spray","slam","sporeSlam","webSpit","slam3","fleshGrasp","fleshBile","ghoulHook","ghoulCleave","missileLock","cyberGrid","threadCut","voidOrb","nova"];function $0(n,e,t,i=0){let s=n.lt===void 0,r=s?0:Ve(t-n.lt,0,.1);n.lt=t;let a=f=>s?1:1-Math.exp(-r*f),o=n.ev,c=n.s||(n.s={});if(s){for(let f in c)delete c[f];n.dist=0,n.px=e.x,n.py=e.y,n.open=0,n.wide=0,n.flow=0;for(let f of[...Cf,"burst","finEnd","finTel","pop"])o[f]=-9;o.molt=(e.phase||0)>=2?-99:null,o.p1=(e.phase||0)>=1?-99:null,n.prev={act:e.act,fin:e.fin,phase:e.phase||0,buried:!!e.buried,actT:e.actT||0}}let h=Math.hypot(e.x-n.px,e.y-n.py);h<60&&(n.dist+=h),n.px=e.x,n.py=e.y;let l=n.prev;e.act===l.act&&Cf.includes(e.act)&&(e.actT||0)>l.actT+.05&&(o[e.act]=t),e.act!==l.act&&(Cf.includes(l.act)&&(o[l.act]=t),(l.act==="sporeCast"||l.act==="toxicStorm")&&(o.burst=t),l.act==="final"&&(o.finEnd=t,o.slam=t,n.name==="Spore Brute"&&(o.burst=t))),e.fin===1&&l.fin!==1&&(o.finTel=t),(e.phase||0)<2?e.act!=="die"&&(o.molt=null):l.phase<2&&o.molt===null&&(o.molt=t),(e.phase||0)<1?e.act!=="die"&&(o.p1=null):l.phase<1&&o.p1===null&&(o.p1=t),l.buried&&!e.buried&&(o.pop=t),l.act=e.act,l.fin=e.fin,l.phase=e.phase||0,l.buried=!!e.buried,l.actT=e.actT||0;let d=n.root,m=n.inner,x=e.act==="die"?Ve(e.die||0,0,1):-1,b=e.still?0:t;d.position.set(e.x,e.y,(e.z||0)+i),d.rotation.z=e.face||0,d.scale.setScalar(e.size||1);let S=(f,u,_)=>(c[f]=c[f]===void 0||s?u:c[f]+(u-c[f])*a(_),c[f]),p=e.tel&&e.actT>0&&x<0?Ve(1-e.actT/e.tel.dur,0,1):0,y=x<0&&e.act==="final"?e.fin||0:-1,v={t,dt:r,first:s,ez:a,tel:p,act:x<0?e.act:"die",die:x,fin:y,fq:y===0?Ve(1-e.actT/2.2,0,1):y===1?Ve(1-e.actT/.9,0,1):0,wk:S("wk",x<0&&(e.moving||r>0&&h/r>25)?1:0,8),ph:n.dist/n.stride*Vt,ht:S("ht",x<0&&(e.flash>0||e.recoil>0)?1:0,30),sg:S("sg",x<0&&e.stag>0?1:0,8),hf:x>=0?x<.28?.5+.3*Math.sin(t*40):0:e.flash>0?Math.min(.9,e.flash*4):0};for(let f of n.vmats)f.userData.flash.value=v.hf;let M=Math.sin(b*2.1+(n.seed||0));if(m.position.set(0,0,0),m.rotation.set(0,0,0),m.scale.set(1-.01*M,1-.01*M,1+.02*M),m.rotation.y-=.1*v.ht,m.position.x-=2.5*v.ht,m.rotation.x+=Math.sin(t*16)*.08*v.sg,m.position.z-=3*v.sg,e.act==="rise"&&x<0){let f=Ve(1-e.actT/.95,0,1);m.position.z-=(1-f)*n.H*1.05,m.position.x+=Math.sin(t*40)*1.4*(1-f)}if(e.buried&&e.act==="burrow"){let f=Ve(1-e.actT/1.1,0,1);m.position.z-=f*f*n.H*1.1,m.position.y+=Math.sin(t*35)*1.2}let g=(t-o.pop)/.4;if(g>=0&&g<1&&(m.position.z-=Math.pow(1-g,2)*n.H*.75-Math.sin(g*Math.PI)*6),y>=0){let f=v.fq*(y?1:.6);m.position.x+=Math.sin(t*31)*.7*f,m.position.y+=Math.cos(t*27)*.7*f,m.scale.multiplyScalar(1+.05*v.fq*(y?1:.7))}x>=0&&x<.28&&(m.position.x+=Math.sin(t*47)*1.5,m.position.y+=Math.cos(t*41)*1.5),n.pose(e,v);let w=!(e.buried&&e.act!=="burrow");if(d.visible=w,w&&n.pm){let f=0,u=n.pm;for(let _ of n.pieces){ti.identity();for(let A=_.pa;A&&A!==m;A=A.parent)A.updateMatrix(),ti.premultiply(A.matrix);for(let A=0;A<_.n;A++)mi.position.set(0,0,0),mi.rotation.set(0,0,0),mi.scale.set(1,1,1),_.f(A,b,mi,e),mi.updateMatrix(),Ri.multiplyMatrices(ti,mi.matrix),u.setMatrixAt(f++,Ri)}u.instanceMatrix.needsUpdate=!0}if(w)for(let f of n.live)f(e,b);return e.ghost?.35:e.down?.4:x>.7?Math.max(.05,1-(x-.7)/.3):1}var Nf=40*Math.PI/180,Li=Math.sin(Nf),ks=Math.cos(Nf),fo=Math.SQRT1_2,Nn=[fo,-fo],jt=[-fo,-fo],my=-Math.PI/4,gy=n=>n/Math.sqrt(Li);function hp(n,e,t,i,s,r=4e3){let a=2*s/t,o=2*s/i,c=Nn[0]*n+Nn[1]*e,h=jt[0]*n+jt[1]*e;return[a*Nn[0],a*Nn[1],0,-a*c,o*jt[0]*Li,o*jt[1]*Li,o*ks,-o*Li*h,jt[0]*ks/r,jt[1]*ks/r,-Li/r,-ks*h/r,0,0,0,1]}function xy(n,e,t,i,s,r,a,o){let c=n-i,h=e-s;return{x:r/2+o*(c*Nn[0]+h*Nn[1]),y:a/2-o*((c*jt[0]+h*jt[1])*Li+t*ks)}}function yy(n,e,t,i,s,r,a,o=0){let c=(n-s/2)/a,h=(r/2-e)/a,l=(h-o*ks)/Li;return{x:t+c*Nn[0]+l*jt[0],y:i+c*Nn[1]+l*jt[1]}}function Uf(n,e,t,i){return((n-t)*jt[0]+(e-i)*jt[1])*ks}function _y(n,e,t){return(n/(2*t)+e/(2*t)/Li)*fo}function Ff(n,e,t,i,s,r,a,o=60){let c=n-t,h=e-i,l=c*Nn[0]+h*Nn[1],d=(c*jt[0]+h*jt[1])*Li;return Math.abs(l)<s/(2*a)+o&&d>-r/(2*a)-o-120&&d<r/(2*a)+o}var fp=[jt[0]*Li,jt[1]*Li,ks],dp=30*Math.PI/180,ms=10,by=new Jt({color:16765530,transparent:!1,opacity:.34,depthWrite:!1,depthFunc:Ur,blending:li,blendEquation:Sn,blendSrc:Kn,blendDst:wi,blendSrcAlpha:hi,blendDstAlpha:Vn});function vy(n){let e=Math.sin(n.th),t=Math.cos(n.th),i=n.roll||0,s=Math.cos(i),r=Math.sin(i),a=[Nn[0],Nn[1],0],o=[jt[0]*e,jt[1]*e,t];return n.R=[a[0]*s+o[0]*r,a[1]*s+o[1]*r,o[2]*r],n.U=[o[0]*s-a[0]*r,o[1]*s-a[1]*r,o[2]*s],n.F=[jt[0]*t,jt[1]*t,-e],n.V=o,n.R0=a,n.D=n.persp?n.H/(2*n.s*Math.tan((n.fov||dp)/2)):0,n.far=n.D+6e3,n.persp&&(n.Fh=[jt[0],jt[1],0],n.E=[n.cx-n.D*n.F[0],n.cy-n.D*n.F[1],-n.D*n.F[2]],n.Dw=n.D*t,n.fx=n.s*n.Dw,n.fy=n.fx*t,n.tn=e/t,n.cr=s,n.sr=r),n}var Df=(n,e,t,i)=>n[0]*e+n[1]*t+n[2]*i;function Of(n,e=4e3){let{R:t,U:i,F:s,cx:r,cy:a}=n,o=t[0]*r+t[1]*a,c=i[0]*r+i[1]*a,h=s[0]*r+s[1]*a;if(!n.persp){let R=2*n.s/n.W,L=2*n.s/n.H;return[R*t[0],R*t[1],R*t[2],-R*o,L*i[0],L*i[1],L*i[2],-L*c,s[0]/e,s[1]/e,s[2]/e,-h/e,0,0,0,1]}let{R0:l,Fh:d,E:m,fx:x,fy:b,tn:S,cr:p,sr:y}=n,v=ms,M=n.far,g=(M+v)/(M-v),w=-2*M*v/(M-v),f=d[0]*m[0]+d[1]*m[1],u=[x*l[0],x*l[1],0,-x*(l[0]*m[0]+l[1]*m[1])],_=[b*S*d[0],b*S*d[1],b,-b*(m[2]+S*f)],A=[d[0],d[1],0,-f],E=2/n.W,T=2/n.H;return[...[0,1,2,3].map(R=>E*(p*u[R]+y*_[R])),...[0,1,2,3].map(R=>T*(p*_[R]-y*u[R])),g*A[0],g*A[1],0,g*A[3]+w,...A]}function kf(n,e,t,i=0){return n.persp?n.Fh[0]*(e-n.cx)+n.Fh[1]*(t-n.cy):Df(n.F,e-n.cx,t-n.cy,i)}function ca(n,e,t,i=0){if(n.persp){let{R0:c,Fh:h,E:l}=n,d=e-l[0],m=t-l[1],x=h[0]*d+h[1]*m,b=Math.max(x,ms),S=n.fx*(c[0]*d+c[1]*m)/b,p=n.fy*((i-l[2])/b+n.tn);return{x:n.W/2+n.cr*S+n.sr*p,y:n.H/2-(n.cr*p-n.sr*S),k:n.fx/b,w:x}}let s=e-n.cx,r=t-n.cy,a=Df(n.R,s,r,i),o=Df(n.U,s,r,i);return{x:n.W/2+n.s*a,y:n.H/2-n.s*o,k:n.s,w:1}}function Fl(n,e,t,i=0){let s=(e-n.W/2)/n.s,r=(n.H/2-t)/n.s,{R:a,U:o,F:c}=n;if(!n.persp){let M=[n.cx+s*a[0]+r*o[0],n.cy+s*a[1]+r*o[1],s*a[2]+r*o[2]],g=(i-M[2])/c[2];return{x:M[0]+g*c[0],y:M[1]+g*c[1]}}let{R0:h,Fh:l,E:d,cr:m,sr:x}=n,b=e-n.W/2,S=n.H/2-t,p=(m*b-x*S)/n.fx,y=(x*b+m*S)/n.fy-n.tn,v=y<-1e-4?(i-d[2])/y:n.far;return{x:d[0]+v*(l[0]+p*h[0]),y:d[1]+v*(l[1]+p*h[1])}}function zf(n,e,t,i=60){let s=ca(n,e,t,0);if(n.persp&&s.w<ms)return!1;let r=s.k*i;return s.x>-r&&s.x<n.W+r&&s.y>-r&&s.y<n.H+r+120*s.k}function Bf(n,e=0){return[[0,0],[n.W,0],[n.W,n.H],[0,n.H]].map(([t,i])=>Fl(n,t,i,e))}function wy(n){let e=Bf(n),t=0;for(let i=0;i<4;i++){let s=e[i],r=e[(i+1)%4];t+=s.x*r.y-r.x*s.y}return Math.abs(t)/2}function My(n,e=2600){let t=0;for(let i of Bf(n))t=Math.max(t,Math.abs(i.x-n.cx),Math.abs(i.y-n.cy));return Math.min(e,t)}var un={skin:1578e4,hair:3811872,hat:7034176,band:3812384,coat:13808774,coatD:12098156,shirt:3752014,tie:9054762,legs:4866616,shoe:2106156,eye:1844272,gun:2763828},Sy=.28;function Ay(n,e=1){let{w:t,h:i,front:s,side:r,back:a,cx:o,sx:c,top:h,k:l}=n,d=(w,f,u)=>f>=0&&u>=0&&f<t&&u<i&&w[(u*t+f)*4+3]>100,m=(w,f,u)=>{let _=(u*t+f)*4;return w[_]<<16|w[_+1]<<8|w[_+2]},x=Math.ceil(t/e),b=Math.ceil(i/e),S=new Uint8Array(x*x*b),p=(w,f,u)=>S[(u*x+f)*x+w],y=w=>w*e+(e>>1);for(let w=0;w<b;w++)for(let f=0;f<x;f++)if(d(s,y(f),y(w)))for(let u=0;u<x;u++)d(r,y(u),y(w))&&(S[(w*x+u)*x+f]=1);let v=[],M=[],g=e*l;for(let w=0;w<b;w++)for(let f=0;f<x;f++)for(let u=0;u<x;u++){if(!p(u,f,w))continue;let _=f+1>=x||!p(u,f+1,w),A=f===0||!p(u,f-1,w),E=u===0||u+1>=x||!p(u-1,f,w)||!p(u+1,f,w),T=w===0||!p(u,f,w-1),R=w+1>=b||!p(u,f,w+1);if(!_&&!A&&!E&&!T&&!R)continue;let L=y(u),C=y(w),D=y(f),F=Math.round(2*o-L-1),O;_?O=m(s,L,C):A?O=d(a,F,C)?m(a,F,C):m(s,L,C):E&&!T&&D>=c-(n.face||0)?O=m(s,L,C):O=m(r,D,C),v.push((D-c)*l,(L-o)*l,(h-C)*l,O),M.push((_?1:0)|(A?2:0)|(u+1>=x||!p(u+1,f,w)?4:0)|(u===0||!p(u-1,f,w)?8:0)|(T?16:0)|(R?32:0))}return{list:v,size:g,seen:M}}function Gf(n){let{w:e,h:t,front:i,ax:s,ay:r,k:a,z0:o}=n,c=[];for(let h=0;h<t;h++)for(let l=0;l<e;l++){let d=(h*e+l)*4;if(i[d+3]<=100)continue;let m=i[d]<<16|i[d+1]<<8|i[d+2];for(let x=-1;x<=1;x++)c.push((l-s)*a,x*a,o-(h-r)*a,m)}return{list:c,size:a}}var Ey=.55,up=-.3,Hf=n=>{let e=new Jt({color:n});return e.onBeforeCompile=t=>Ns(e,t),e};function Ty(){let n=new Ot({color:16777215}),e={value:0};return n.userData.flash=e,n.onBeforeCompile=t=>{Ns(n,t),t.uniforms.uFlash=e,t.fragmentShader=`uniform float uFlash;
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance+=diffuseColor.rgb*`+Ey.toFixed(2)+"+vec3(uFlash);")},n}var Vf=Gi(1,1,1);function la(n,e){let t=e.list.length/4,i=Ty(),s=new kn(Vf,i,Math.max(1,t)),r=new Ft,a=new ke;for(let o=0;o<t;o++){let c=o*4;r.position.set(e.list[c],e.list[c+1],e.list[c+2]),r.scale.setScalar(e.size),r.updateMatrix(),s.setMatrixAt(o,r.matrix),a.setHex(e.list[c+3]),s.setColorAt(o,a)}return s.count=t,s.castShadow=!0,s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),n&&((n.vmats||(n.vmats=[])).push(i),(n.vmeshes||(n.vmeshes=[])).push(s)),s}var Bs=new WeakMap,Pl=(n,e)=>{let t=Bs.get(n);return t||(t=Ay(n,e),Bs.set(n,t)),t};function pp(n){let e=new Ot({color:n});return e.emissive.setHex(n).multiplyScalar(Sy),e.userData.base=e.emissive.clone(),e.onBeforeCompile=t=>Ns(e,t),e}function ha(){let n=new Map,e=[],t=new Map,i=d=>(n.has(d)||n.set(d,pp(d)),n.get(d)),s=d=>(t.has(d)||t.set(d,Hf(d)),t.get(d)),r=(d,m,x,b,S,p,y,v,M)=>{let g=Gi(m,x,b);e.push(g);let w=new ft(g,M?s(S):i(S));return w.position.set(p,y,v),w.castShadow=!M,d.add(w),w},a=new Qe,o=new Qe,c=new Qe;a.add(o),o.position.z=24,o.add(c),c.position.z=-24;let l={root:a,body:o,inner:c,part:r,limb:(d,m,x)=>{let b=new Qe;return b.position.set(d,m,x),c.add(b),b},mats:n,lean:0,wpn:null,wpnG:null,dispose(){e.forEach(d=>d.dispose()),n.forEach(d=>d.dispose()),t.forEach(d=>d.dispose()),(l.vmeshes||[]).forEach(d=>{d.material.dispose(),d.dispose()})}};return l}var ps=6965802,lo=4861984,Ci=11055288,ra=2763828,Q0=14262826,Ry={knife:[[1.4,1,8,Ci,1,0,-19.5],[2,2,3,lo,1,0,-15.5]],cane:[[1.6,1.6,16,2105900,1,0,-22],[3,3,2,Q0,1,0,-14.5]],baton:[[2,2,12,2105900,1,0,-20]],pin:[[3,3,11,13148272,1,0,-20.5],[1.4,1.4,3,ps,1,0,-14],[1.4,1.4,3,ps,1,0,-27.5]],wrench:[[2,1.4,12,Ci,1,0,-20],[2,5,3,Ci,1,0,-27]],hook:[[1.6,1.6,14,5593696,1,0,-21],[1.6,4,1.6,5593696,1,1.6,-28]],torch:[[3,3,8,ra,1,0,-18],[3.4,3.4,1.2,16774848,1,0,-22.6,1]],money:[[6,6,6,9075264,1,0,-19],[2,2,2,5917224,1,0,-15.4]],gavel:[[1.6,1.6,10,ps,1,0,-19],[3,7,3,lo,1,0,-25]],bat:[[2.4,2.4,12,13146720,1,0,-20],[3.4,3.4,7,13146720,1,0,-28.5]],shovel:[[1.6,1.6,16,ps,1,0,-22],[1,6,7,Ci,1,0,-32.5]],cleaver:[[1.8,1.8,5,lo,1,0,-16],[1.2,8,10,Ci,1,2.5,-23]],axe:[[2,2,16,11542560,1,0,-22],[1.2,8,6,Ci,1,3,-28]],pistol:[[3,2.4,9,ra,1.2,0,-19],[4,2.4,2.6,ra,3.4,0,-15.2]],wind:[[5.4,5.4,4.4,"wc",0,0,-14.4,1]],camera:[[5,4,4,ra,1.5,0,-17],[1.5,2.5,2.5,7329535,4.2,0,-17,1]],tommy:[[3,2.4,13,ra,1.2,0,-21],[4,4,4,ra,1.2,0,-19],[2,2,3,ps,1.2,0,-14.5]],blaster:[[3.4,3,10,6975608,1.2,0,-19.5],[3,3,2,"wc",1.2,0,-25.5,1]],candle:[[2.4,2.4,6,15261904,1,0,-17],[1.6,1.6,2.4,"wc",1,0,-21.4,1]],book:[[6,2,8,"wc",2,0,-16],[6.2,1,7.4,15261904,2,1.2,-16]],flask:[[4,4,5,"wc",1.5,0,-17.5,1],[1.6,1.6,2.4,14210248,1.5,0,-14.6]],orb:[[5,5,5,"wc",1.5,0,-17.5,1]],sword:[[2.4,1.2,18,"wc",1,0,-23],[2,6,1.4,lo,1,0,-14.6]],scythe:[[1.6,1.6,20,lo,1,0,-24],[1,10,2,Ci,1,4,-34]],hammer:[[1.8,1.8,14,ps,1,0,-20],[6,9,6,8026752,1,0,-27]],trident:[[1.6,1.6,20,4885152,1,0,-24],[1,1,5,Ci,1,0,-36],[1,1,4,Ci,1,2.5,-35],[1,1,4,Ci,1,-2.5,-35]],staff:[[2,2,22,ps,1,0,-25],[3.4,3.4,3.4,"wc",1,0,-37.5,1]],bow:[[1.2,1.6,22,ps,2.5,0,-15],[1,1,22,15261904,1,0,-15]],spear:[[1.6,1.6,24,ps,1,0,-26],[2,2,4,Ci,1,0,-40]],censer:[[1,1,6,9079434,1,0,-17],[4,4,4,Q0,1,0,-22]],herb:[[2,2,8,4160058,1,0,-18],[4,4,3,7323466,1,0,-23]],cards:[[3,1,4,15657696,2,0,-16],[3,1,4,10491928,2.4,1,-16.4]],medkit:[[6,3,5,15657696,1,0,-17],[1,1.2,3,13117480,2.6,0,-17]],shield:[[2,12,14,"wc",2.6,0,-10]]},Cy={wind:7334143,blaster:3852378,candle:10506456,book:5913210,flask:3852378,orb:10506456,sword:5913226,staff:7332e3,shield:6976648};function Iy(n,e){if(n.offA===e||(n.offA=e,n.alpha=void 0,n.offG&&(n.offG.parent.remove(n.offG),n.offG.traverse(s=>{s.isInstancedMesh&&(s.material.dispose(),s.dispose())}),n.offG=null),!e||!n.armL))return;let t=new Qe;(n.wpn==="shield"?n.armR:n.armL).add(t),n.offG=t;let i=Bs.get(e);i||(i=Gf(e),Bs.set(e,i)),t.add(la(null,i))}function Dl(n,e,t,i){if(n.wpn===e&&n.wpnC===t&&n.wpnA===i)return;if(n.wpn=e,n.wpnC=t,n.wpnA=i,n.alpha=void 0,n.wpnG&&(n.wpnG.parent.remove(n.wpnG),n.wpnG.traverse(o=>{o.isMesh&&o.geometry!==Vf&&o.geometry.dispose(),o.isInstancedMesh&&(o.material.dispose(),o.dispose())})),n.wpnG=null,i){let o=new Qe;(e==="shield"?n.armL:n.armR).add(o),n.wpnG=o,e==="shield"&&(o.rotation.z=Math.PI/2,o.position.set(3,2,4));let c=Bs.get(i);c||(c=Gf(i),Bs.set(i,c));let h=la(null,c);o.add(h),n.wpnMat=h.material;return}let s=Ry[e];if(!s)return;let r=new Qe;(e==="shield"?n.armL:n.armR).add(r),n.wpnG=r;let a=t||Cy[e]||11055288;for(let o of s){let c=Gi(o[0],o[1],o[2]),h=o[3]==="wc"?a:o[3],l=new ft(c,o[7]?Hf(h):pp(h));l.position.set(o[4],o[5],o[6]),l.castShadow=!o[7],o[7]||n.mats.set("w"+n.mats.size,l.material),r.add(l)}}function Ly(n){let e=ha(),{part:t,limb:i,inner:s}=e;e.legL=i(0,3.6,14),e.legR=i(0,-3.6,14);for(let o of[e.legL,e.legR])t(o,5.5,5,12,un.legs,0,0,-6),t(o,8,6,3,un.shoe,1.2,0,-12.5);t(s,10,14,7,un.coatD,0,0,11.5),t(s,10,14,15,un.coat,0,0,22.5),t(s,1,5,11,un.shirt,5.2,0,23),t(s,1.2,1.8,8,un.tie,5.6,0,22.5),t(s,10.6,14.6,1.6,un.band,0,0,16),e.armL=i(0,9,29),e.armR=i(0,-9,29);for(let o of[e.armL,e.armR])t(o,4.6,4.6,13,un.coat,0,0,-6.5),t(o,4,4,3,un.skin,0,0,-14.3);let r=e.head=i(0,0,30.5);if(n&&n.head)return r.position.z=29.5,e.headTilt=up,r.add(la(e,Pl(n.head))),Dl(e,"pistol"),e;t(r,14,14,13,un.skin,0,0,6.5),t(r,6,14.4,6,un.hair,-4.4,0,8),t(r,14.4,14.4,2,un.hair,-.2,0,12.4),t(r,1,2.4,2.8,un.eye,7.1,3.2,6.8),t(r,1,2.4,2.8,un.eye,7.1,-3.2,6.8),t(r,1,3.2,.8,un.hair,7.1,3.2,8.9),t(r,1,3.2,.8,un.hair,7.1,-3.2,8.9),t(r,1,7,2.2,13146232,7.1,0,2.2),t(r,1,3,1,9062970,7.2,0,3.4);let a=new Qe;return a.position.set(-1.5,0,14),a.rotation.y=-.18,r.add(a),t(a,17,17,1.6,un.hat,0,0,0),t(a,11.6,11.6,6,un.hat,0,0,3.6),t(a,12,12,1.6,un.band,0,0,1.4),t(a,11.6,4,1.4,5916210,0,0,6.6),Dl(e,"pistol"),e}function Py(){let n=new Qe,e={root:n,form:1,frames:new Map,vmats:[],vmeshes:[],dispose(){e.vmeshes.forEach(t=>{t.material.dispose(),t.dispose()})}};return e}function Dy(n,e){let t=n.frames.get(e);return t||(t=la(n,Pl(e,e.step||2)),n.root.add(t),n.frames.set(e,t)),t}function Ny(){return mp({w:"claws"},"Wolf Form",{})}var Ii=n=>n?parseInt(String(n).replace("#","").slice(0,6),16):0;function mp(n,e,t){let i=ha(),s=U0[e]||Af[e]||k0[e],r=s&&N0(i,e+(t&&t.head?"":"-")),{part:a,limb:o,inner:c}=i,h=Ii(n.s)||1578e4,l=Ii(n.h)||3811872,d=Ii(n.t)||5592422,m=Ii(n.t2)||14540253,x=Ii(n.b)||3752014,b=Ii(n.f)||2106156,S=Ii(n.hc)||3355443,p=Ii(n.mc),y=Ii(n.wc),v=n.o||"shirt",M=v==="robe"||v==="dress",g=v==="coat";i.legL=o(0,3.6,13),i.legR=o(0,-3.6,13);for(let u of[i.legL,i.legR])a(u,5.5,5,11,M?d:x,0,0,-5.5),a(u,7.5,6,2.6,b,1,0,-11.7);if(!s){if(M?a(c,10,14,9,d,0,0,8.5):g&&a(c,10,14,6,d,0,0,11),a(c,10,13.5,16,d,0,0,21),v==="ribs")for(let u=0;u<4;u++)a(c,1,10,1.4,m,5.3,0,16+u*3.2);else v==="hivis"?(a(c,10.4,13.9,2,m,0,0,19),a(c,10.4,13.9,2,m,0,0,24),a(c,10.4,2,10,m,0,4,22),a(c,10.4,2,10,m,0,-4,22)):v==="falcon"?(a(c,1,9,7,m,5.3,0,23),a(c,1,3,3,15788248,5.6,0,25)):v==="suit"?(a(c,1,4,12,15657696,5.3,0,22),a(c,1.2,1.6,8,m,5.7,0,22.5)):v==="hoodie"?(a(c,1,8,4,m,5.3,0,17),a(c,6,15,4,d,-3,0,29.5)):v==="stripe2"?(a(c,10.4,13.9,2,m,0,0,20),a(c,10.4,13.9,2,m,0,0,24)):v==="vest"||v==="open"||g||M||v==="belt"||v==="sash"?a(c,1,4.5,13,m,5.3,0,21.5):a(c,1,8,4,m,5.3,0,25);a(c,10.6,14.1,1.6,v==="belt"||v==="sash"?m:2761760,0,0,14.5),n.cp&&a(c,1.6,13,17,Ii(n.cp),-5.8,0,20)}i.armL=o(0,8.8,28),i.armR=o(0,-8.8,28);let w=n.w==="fist"&&y;for(let u of[i.armL,i.armR])a(u,4.4,4.4,12,d,0,0,-6),a(u,4,4,3,w?y:h,0,0,-13.4);let f=i.head=o(0,0,29.5);if(t&&t.head)i.chibi=1,i.headTilt=up,s||f.add(la(i,Pl(t.head)));else{let u=n.hs==="bald",_=n.m==="void";a(f,13.5,13.5,12.5,_?h||1381918:h,0,0,6.2);let A=n.hat==="hood"||n.hat==="helm"||n.hat==="riot"||n.hat==="falcon"||n.hat==="fire";!u&&!A&&(a(f,13.9,13.9,2.2,l,-.2,0,12),a(f,5,13.9,7,l,-4.4,0,7.5),(n.hs==="long"||n.hs==="pony"||n.hs==="bun"||n.hs==="bob")&&a(f,4,n.hs==="bob"?14:9,n.hs==="long"?11:8,l,-7.6,0,n.hs==="long"?2:3.5));let E=R=>{a(f,1,2.2,2.6,R,6.85,3,7),a(f,1,2.2,2.6,R,6.85,-3,7)};if(n.m==="skull"){a(f,1,3.2,3.2,1381918,6.85,3,6.8),a(f,1,3.2,3.2,1381918,6.85,-3,6.8),a(f,1,1.6,1.6,1381918,6.85,0,3.6);for(let R=-1;R<=1;R++)a(f,1,1.4,1.6,2763314,6.85,R*2.6,1.2)}else if(n.m==="void"){let R=p||m||10506456;a(f,1,2.6,1.8,R,6.85,3,7,1),a(f,1,2.6,1.8,R,6.85,-3,7,1)}else n.m==="goggles"?(a(f,1.6,13.8,3.2,2763314,6.4,0,7.4),a(f,1.2,3.4,2.4,p||7329535,7.2,3,7.4,1),a(f,1.2,3.4,2.4,p||7329535,7.2,-3,7.4,1)):n.m==="glasses"?(E(1844272),a(f,1.2,11,1,2763314,7.1,0,8.4),a(f,1.2,3.2,3,10146024,7.2,3,7,1),a(f,1.2,3.2,3,10146024,7.2,-3,7,1)):n.m==="shade"?a(f,1.4,12,2.6,1052692,7,0,7.2):n.m==="falcon"?(a(f,1.4,12,3,1381918,7,0,7.4),a(f,1.2,2.2,2.6,p||7334143,7.6,2.6,7.4,1),a(f,1.2,2.2,2.6,p||7334143,7.6,-2.6,7.4,1),a(f,1.2,2,2,p||7334143,7.6,0,6,1)):n.m==="domino"?(a(f,1.2,11,2.6,p||2105900,7,0,7.2),E(15657696)):E(1844272);n.m==="bandana"&&a(f,1.2,13.8,4,p||2105900,6.6,0,2.6);let T=n.hat;if(T==="hood")a(f,15,15.5,4,S,-1,0,13.6),a(f,6,15.5,13,S,-5.4,0,6.4),a(f,9,2,11,S,1.8,7.3,6.2),a(f,9,2,11,S,1.8,-7.3,6.2);else if(T==="helm"||T==="riot")a(f,14.8,14.8,8,S,-.4,0,10.4),a(f,2,14.8,2,S,7,0,7),T==="riot"&&a(f,1,12,5,6976648,7.6,0,5.4);else if(T==="fire")a(f,15,15,5,S,-.4,0,14.6),a(f,4,16.4,1.6,S,-8,0,12.4),a(f,17,17,1.4,S,-.4,0,12.2),a(f,1,5,4,15251498,7.6,0,15);else if(T==="falcon")a(f,14.8,14.8,9,S,-.4,0,10.6),a(f,6,2,9,15657696,-3,7.8,15),a(f,6,2,9,15657696,-3,-7.8,15),a(f,4,2,5,15657696,-6.5,8.4,20),a(f,4,2,5,15657696,-6.5,-8.4,20);else if(T==="horn")a(f,3,3,6,S,0,5.6,15),a(f,3,3,6,S,0,-5.6,15),a(f,2.2,2.2,4,S,1.5,6.5,19.5),a(f,2.2,2.2,4,S,1.5,-6.5,19.5);else if(T==="antler")for(let R of[1,-1])a(f,2,2,7,S,-1,R*5,16),a(f,2,4,2,S,-1,R*7,19),a(f,2,2,5,S,-1,R*8.5,21.5),a(f,2,2,4,S,1.6,R*4.8,20);else T==="band"?a(f,14.2,14.2,2,S,0,0,10.6):T==="fedora"||T==="bowler"||T==="top"?(a(f,17,17,1.6,S,-1,0,13.2),a(f,11.6,11.6,T==="top"?10:6,S,-1,0,T==="top"?18.8:16.8),n.hb&&a(f,12,12,1.6,Ii(n.hb),-1,0,14.8)):T&&(a(f,14.6,14.6,4,S,-.5,0,14),(T==="cap"||T==="police"||T==="flat")&&a(f,6,12,1.2,S,6,0,12.4))}return s?(r.own(n.w,n.wv||n.w,n.w==="fist"?"fists":n.w),s(i,r),t&&t.head&&!i.ownHead&&r.hull(f,Pl(t.head),i.eyeCols),i.join(),i):(J0[e]&&J0[e](i,(u,..._)=>u===i.head&&i.chibi?null:a(u,..._),{S:h,T1:d,T2:m,HC:S,MC:p,WC:y}),Dl(i,n.w,y),i)}var J0={Patriot:(n,e,t)=>{e(n.inner,4,15,3,12066346,1,0,29.6),e(n.inner,1.4,6,3,14166570,5.4,0,27)},Cyborg:(n,e)=>{e(n.armR,5,5,6,10134702,0,0,-3),e(n.armL,5,5,6,10134702,0,0,-3),e(n.inner,1,4,4,7329535,5.4,0,24,1),e(n.head,1,2.6,2.6,16728128,7.1,-3,7.4,1)},Guardian:(n,e,t)=>{e(n.head,2,2,5,t.T2,-1,0,18.5),e(n.inner,4,16,3,t.T2,0,0,29.6)},Ranger:(n,e)=>{e(n.inner,3,4,13,6965802,-6.4,-3,24);for(let t=0;t<3;t++)e(n.inner,1,1,3,15261904,-6.4,-4.4+t*1.4,32)},Inventor:(n,e)=>{e(n.inner,4,10,10,6965802,-7,0,23),e(n.inner,2,2,6,10134702,-8,3,31)},Firefighter:(n,e)=>{e(n.inner,3,8,11,12103840,-6.6,0,23)},Exorcist:(n,e)=>{e(n.inner,1,1.6,8,15255900,5.5,0,23),e(n.inner,1,5,1.6,15255900,5.5,0,25)},Beastmaster:(n,e)=>{e(n.inner,6,15.5,3,9071178,0,0,29.5)},Sage:(n,e)=>{e(n.head,1.6,9,5,12105904,7,0,2)},Chronomancer:(n,e)=>{e(n.inner,1,4.4,4.4,15255900,5.5,0,25),e(n.inner,1.2,.6,1.8,2105900,5.8,0,25.6)},"Gravity Mage":(n,e)=>{e(n.inner,3,3,3,10506456,0,10,36,1),e(n.inner,3,3,3,10506456,0,-10,34,1)},Pyromancer:(n,e)=>{e(n.armL,3,3,3,16747050,0,0,-16.4,1),e(n.armR,3,3,3,16747050,0,0,-16.4,1)},Phantom:(n,e)=>{e(n.inner,1,6,6,7332e3,5.4,0,23,1)},Voidwalker:(n,e)=>{e(n.inner,1,6,6,6965976,5.4,0,23,1)},Illusionist:(n,e)=>{e(n.inner,1,1.6,3,10491928,5.7,0,27)},Gunslinger:(n,e)=>{for(let t of[-1,1])for(let i=0;i<5;i++)e(n.inner,1.2,2.2,2.2,3810840,5.2,t*(3.6-i*1.8),25.5-i*2.4),e(n.inner,1.3,1,1,13145642,5.8,t*(3.6-i*1.8),25.5-i*2.4);e(n.head,1.4,3,6,8010416,-6.4,1.5,8)}},El=2760986,ep=62,tp=n=>[[18,9,4,3811868,0,-23,0],[18,9,4,3811868,0,23,0],[6,6,60,5914664,0,-23,2],[6,6,60,5914664,0,23,2],[6.4,2,60,8018490,0,-25.2,2],[6.4,2,60,8018490,0,20.8,2],[7,7,4,4876874,0,-23,7],[7,7,4,4876874,0,23,10],[3,3,14,5914664,6,-23,4],[3,3,14,5914664,6,23,4],[3,3,14,5914664,-6,-23,4],[3,3,14,5914664,-6,23,4],[8,60,6,6965806,0,0,61],[20,62,3,9069632,0,0,67],[12,62,3,4863008,0,0,70],[3,3,9,2760986,0,0,54,"swing"],[9,9,4,"bellDk",0,0,51,"swing",n],[13,13,5,"bell",0,0,46,"swing",n],[16,12,12,"bell",0,0,34,"swing",n],[12,16,12,"bell",0,0,34,"swing",n],[20,14,7,"bell",0,0,27,"swing",n],[14,20,7,"bell",0,0,27,"swing",n],[26,18,4,"bellDk",0,0,23,"swing",n],[18,26,4,"bellDk",0,0,23,"swing",n],[16.6,3,18,"bellLt",0,-3,29,"swing",n],[3,16.6,18,"bellLt",3,0,29,"swing",n],[5,5,7,2760986,0,0,17,"swing"]],Tl=[-8,12],gp=(n,e,t,i,s,r)=>[[17,27,2,e,0,0,0],[16,26,10,n,0,0,2],[.6,26,.8,e,8.1,0,6],[.6,26,.8,e,8.1,0,9],[17,3,12.4,t,0,-11.6,0],[17,3,12.4,t,0,11.6,0],[16.6,26.6,1.2,t,0,0,11],[14,24,.6,16771232,0,0,11.8,0,1],[16,26,4,n,0,0,12,"lid"],[12,26,2.4,n,0,0,16,"lid"],[7,26,1.6,n,0,0,18.4,"lid"],[16.4,3,4.2,t,0,-11.6,12,"lid"],[12.4,3,2.6,t,0,-11.6,16,"lid"],[7.4,3,1.8,t,0,-11.6,18.4,"lid"],[16.4,3,4.2,t,0,11.6,12,"lid"],[12.4,3,2.6,t,0,11.6,16,"lid"],[7.4,3,1.8,t,0,11.6,18.4,"lid"],[1,26.4,1.2,i,8.2,0,12,"lid"]],Uy=[...gp("cb","cd","ct","ch"),[1.2,6,6,"ct",8.4,0,5],[1,3.4,3.4,"cg",9,0,6.3,0,1]],Fy=[...gp(3807818,1969192,15777856,16774320),[1.6,7,7,15261904,8.4,0,4],[1,1.6,1.6,16719920,9.3,-1.6,7.4,0,1],[1,1.6,1.6,16719920,9.3,1.6,7.4,0,1],[1,3,1,3813424,9.3,0,5],...[-8,-4,4,8].map(n=>[1,1.4,1.4,15777856,8.3,n,8]),...[-8,-4,4,8].map(n=>[1,1.4,1.4,15777856,8.3,n,3.6]),[3,3,6,15260864,-2,-15,14,"lid"],[3,3,6,15260864,-2,15,14,"lid"],[2.2,2.2,4,14208176,-3,-16.4,19,"lid"],[2.2,2.2,4,14208176,-3,16.4,19,"lid"],[3,6,2,15777856,0,0,20,"lid",1]],Oy={chest:Uy,chestS:Fy,sheep:[[4,3,6,El,-7,4,0,"walk"],[4,3,6,El,-7,-4,0,"walk2"],[4,3,6,El,7,4,0,"walk2"],[4,3,6,El,7,-4,0,"walk"],[22,13,11,15789280,0,0,6],[16,11,3,14867660,-2,0,17],[9,9,8,15789280,12,0,11],[1,2,2,1709606,16.6,2.4,15],[1,2,2,1709606,16.6,-2.4,15],[3,2,4,14209216,10,5.5,15],[3,2,4,14209216,10,-5.5,15]],hound:[[3,3,7,5913120,-7,3,0,"walk"],[3,3,7,5913120,-7,-3,0,"walk2"],[3,3,7,5913120,7,3,0,"walk2"],[3,3,7,5913120,7,-3,0,"walk"],[22,9,9,9070656,0,0,6],[9,8,8,9070656,12,0,11],[5,5,4,6965800,17.5,0,11],[1.6,2,2,1709606,20.2,0,13],[1,1.6,1.6,1709606,15.6,2.4,16],[1,1.6,1.6,1709606,15.6,-2.4,16],[3,2,5,5913120,10,4,17],[3,2,5,5913120,10,-4,17],[9,2.5,2.5,9070656,-15,0,13]],parcel:[[18,14,14,9070656,0,0,0],[18.4,2,14.4,13142576,0,0,-.2],[2,14.4,14.4,13142576,0,0,-.2],[18.6,14.6,1,4863268,0,0,14]],flag:[[3,3,40,4863268,0,0,0],[16,1.6,10,11022378,9.5,0,30,"glow"]],item:[[10,10,10,15778364,0,0,6,"bob"],[3.4,10.4,3.4,16774848,0,0,9,"bob",1]],totem:[[18,18,5,3814980,0,0,0],[14,14,34,5130842,0,0,0],[5,14.4,34,6972788,-4.6,0,0],[1,6,6,"rune",7.3,0,24,"bob",1],[1,6,6,"rune",-7.3,0,24,"bob",1]],shrine:[[32,22,14,6972788,0,0,0],[24,16,16,9078392,0,0,14],[12,12,3,3813424,0,0,30],[7,7,10,16747056,0,0,33,"flame",1],[3,3,7,16769152,0,0,35,"flame",1]],brazier:[[6,6,24,3814960,0,0,0],[16,16,5,5591114,0,0,24],[12,12,2,2761760,0,0,29],[9,9,8,16747056,0,0,30,"flame",1],[4,4,8,16769152,0,0,31,"flame",1]],lantern:[[12,12,2,4864038,0,0,0],[1.8,1.8,20,4864038,-6,0,2],[1.8,1.8,20,4864038,6,0,2],[1.8,12,1.8,4864038,0,0,22],[8,8,14,16770976,0,0,3,"glow",1],[3,3,9,13664304,0,0,5,"flame",1],[14,14,2,5914664,0,0,20]],terminal:[[24,20,6,"term",0,0,0],[20,16,18,"term",0,0,6],[2,12,12,"termLight",10.5,0,12,"glow",1],[8,2,3,2762290,0,-9,12],[1,1,20,6050660,0,-11,-4]],terminalOn:[[24,20,6,9430783,0,0,0],[20,16,18,9430783,0,0,6],[2,12,12,13170943,10.5,0,12,"glow",1],[8,2,3,2772052,0,-9,12],[1,1,20,7911628,0,-11,-4]],canister:[[12,12,16,9426687,0,0,0],[12.4,12.4,3,2837091,0,0,5],[4,4,3,14217983,0,0,16]],purifier:[[14,14,19,12119154,0,0,0],[14.4,14.4,3,3164972,0,0,6],[4,4,3,15335384,0,0,19,0,1]],generator:[[44,30,30,"gen",0,0,0],[1,14,8,"genlight",22.2,0,12,"glow",1],[46,32,2,3423288,0,0,30]],egg:[[2,2,22,10924195,-19,0,0],[2,2,22,10924195,19,0,0],[40,1.4,1.4,10924195,0,0,20],[40,1.4,1.4,10924195,0,1,6],[9,9,14,15132360,-9,0,0,"glow"],[10,10,18,15658708,0,-1,2,"glow"],[9,9,14,15132360,9,0,0,"glow"],[4,4,4,13685944,0,0,20]],pillar:[[18,18,4,3108748,0,0,0],[15,15,22,5941448,0,0,4],[12,12,20,9426687,0,0,26],[7,7,14,13167871,0,0,46],[3,3,6,15268095,0,0,60,0,1]],pillarCracked:[[18,18,4,3108748,0,0,0],[15,15,22,5941448,0,0,4],[12,12,20,9426687,0,0,26],[7,7,14,13167871,0,0,46],[3,3,6,15268095,0,0,60,0,1],[1,2,20,16769658,7.6,0,18,0,1]],pillarDone:[[18,18,4,3099226,0,0,0],[10,12,5,5929612,-2,1,4],[4,5,3,9426687,5,-4,0]],bell:tp(0),bellRung:tp(1),sporeVent:[[24,16,10,6001265,0,0,0],[3,12,2,1522727,-8,0,10],[3,12,2,1522727,0,0,10],[3,12,2,1522727,8,0,10]],vent:[[28,18,13,"vent",0,0,0],[3,14,2,2505512,-9,0,13],[3,14,2,2505512,-3,0,13],[3,14,2,2505512,3,0,13],[3,14,2,2505512,9,0,13]],coil:[[28,20,14,"coil",0,0,0],[8,8,14,"coil",0,0,14],[12,12,2,5917240,0,0,28]],coilReady:[[28,20,14,13957375,0,0,0],[8,8,14,13957375,0,0,14],[12,12,4,10808063,0,0,28,"glow",1]],scrap:[[20,14,14,10191460,0,0,0],[21,1,1.6,16764800,0,-7.2,4],[21,1,1.6,16764800,0,-7.2,10],[3,3,3,6969928,-6,0,14],[4,2,2,16764800,4,2,14]],spring:[[36,20,3,3828346,0,0,0],[30,15,1,9431295,0,0,3,"glow",1],[6,6,4,5929600,-17,-8,0],[5,5,3,5929600,16,7,0]],lootGold:[[8,8,2,13146666,0,0,0,"bob"],[8,8,2,15255900,1,1,2,"bob"],[8,8,2,16178296,-1,0,4,"bob",1],[3,3,1,16774848,0,0,6,"bob",1]],lootPotion:[[7,7,8,14170682,0,0,2,"bob",1],[8,8,2,11020842,0,0,1,"bob"],[3,3,4,15261904,0,0,10,"bob"],[3.6,3.6,1.6,9071168,0,0,14,"bob"]],lootFast:[[9,4,4,4885216,0,0,4,"bob",1],[4.6,4.4,4.4,15266047,2.4,0,3.8,"bob"]],lootMagic:[[9,4,4,10115800,0,0,4,"bob",1],[4.6,4.4,4.4,15788287,2.4,0,3.8,"bob"]],lootStamina:[[7,7,8,8110666,0,0,2,"bob",1],[3,3,4,15261904,0,0,10,"bob"],[3.6,3.6,1.6,9071168,0,0,14,"bob"]],lootGem:[[6,6,6,"gem",0,0,6,"bob",1],[8,8,3,"gem",0,0,7.5,"bob",1],[4,4,3,"gem",0,0,12,"bob",1],[3,3,3,"gem",0,0,3,"bob",1]],plate:[[48,24,2,"plate",0,0,0],[50,1.4,2.4,14602922,0,-12,0],[50,1.4,2.4,14602922,0,12,0],[1.4,24,2.4,14602922,-24.5,0,0],[1.4,24,2.4,14602922,24.5,0,0]]};function ky(){let n=ha(),{part:e,inner:t}=n;n.prop=1,n.sheep=1,n.inner.position.z=0,n.body.position.z=0,n.face=null,n.ph=0,n.last=null,n.lastT=null;let i=15789280,s=16315626,r=14735558,a=3812904,o=1314832;n.legs=[];for(let[h,l,d]of[[6,4,0],[6,-4,Math.PI],[-6,4,Math.PI],[-6,-4,0]]){let m=new Qe;m.position.set(h,l,8),t.add(m),e(m,3,3,7,a,0,0,-3.5),e(m,3.4,3.4,1.6,o,0,0,-7.2),n.legs.push({g:m,ph:d})}let c=new Qe;t.add(c),n.wool=c,e(c,22,14,10,i,0,0,13),e(c,18,15,3,s,0,0,19),e(c,20,12,2,r,0,0,8.4);for(let[h,l,d,m]of[[-7,-5,18,5],[0,5,19,5],[7,-4,18.5,5],[-3,0,20.5,6],[5,3,20,4],[-9,4,15,5],[9,5,15,4],[-9,-6,13,4],[8,-7,13,4],[0,-7.5,14,5],[0,7.5,13,5]])e(c,m,m,m*.8,(h+l)%2?s:i,h,l,d);n.tail=new Qe,n.tail.position.set(-11.5,0,15),c.add(n.tail),e(n.tail,4,4,4,s,-1.5,0,0),n.head=new Qe,n.head.position.set(11,0,15),t.add(n.head),e(n.head,8,8,8,a,4,0,1),e(n.head,8,9,3.4,i,2.6,0,5.6),e(n.head,4,6,2,s,1,0,7.6),n.ears=[];for(let h of[1,-1]){let l=new Qe;l.position.set(2,h*4.6,3.5),n.head.add(l),e(l,2,4,1.6,a,0,h*1.8,0),e(l,1.2,2.4,.6,12094074,.4,h*1.8,.6),n.ears.push({e:l,sy:h})}for(let h of[1,-1])e(n.head,1,1.8,1.8,1052688,8.2,h*2.2,2.6),e(n.head,.6,.8,.8,16777215,8.6,h*2.6,3.2,1);return e(n.head,1,3.4,1.6,6965824,8.3,0,-1.4),n}function zy(n,e,t){let i=n.lastT===null?0:Math.min(.1,Math.max(0,t-n.lastT));n.lastT=t;let s=n.last?Math.hypot(e.x-n.last.x,e.y-n.last.y)/Math.max(i,.001):0;n.last={x:e.x,y:e.y};let r=e.moving&&s>2,a=e.face||0;n.face===null&&(n.face=a);let o=a-n.face;o=Math.atan2(Math.sin(o),Math.cos(o)),n.face+=o*Math.min(1,i*8),n.root.position.set(e.x,e.y,(e.z||0)+zs(e,n,t)),n.root.rotation.z=n.face,n.root.scale.setScalar(e.size||1),n.ph+=i*(r?Math.min(16,4+s*.12):0);let c=n.ph,h=r?Math.sin(c):0;for(let x of n.legs)x.g.rotation.y=r?Math.sin(c+x.ph)*.75:0;n.wool.position.z=r?Math.abs(Math.sin(c))*1.4:Math.sin(t*2.2)*.25,n.wool.rotation.x=r?Math.sin(c)*.04:0;let l=!r&&Math.sin(t*.55+e.x*.01)>.35,d=l?Math.sin(t*9)*.06:0,m=r?Math.sin(c*2)*.08:l?.75+d:Math.sin(t*1.3)*.05;n.head.rotation.y+=(m-n.head.rotation.y)*Math.min(1,i*6),n.head.position.z=15+(l?-2:0),n.head.rotation.z=r?0:Math.sin(t*.8+e.y*.01)*.25,n.tail.rotation.z=Math.sin(t*(r?14:5))*(r?.6:.3);for(let{e:x,sy:b}of n.ears)x.rotation.x=b*(.25+Math.max(0,Math.sin(t*3.1+b))*.25)}var Qt={b:4163310,b2:2909392,lt:7332607,wh:13170943,dp:1984692,nose:926832,alpha:.8};function By(){let n=ha(),{part:e,inner:t}=n;n.gwolf=1,n.inner.position.z=0,n.body.position.z=0,n.ph=0,n.legs=[];for(let[r,a,o,c]of[[7,3.2,1,0],[7,-3.2,1,.35],[-8,3.2,0,Math.PI],[-8,-3.2,0,Math.PI+.35]]){let h=new Qe;h.position.set(r,a,10),t.add(h),e(h,2.8,2.6,6,Qt.b,0,0,-3),e(h,2.2,2.2,4.4,Qt.b2,o?.3:-.3,0,-7.6),e(h,3.2,2.6,1.4,Qt.lt,.5,0,-9.3),n.legs.push({g:h,front:o,ph:c})}let i=new Qe;t.add(i),n.torso=i,e(i,18,8.4,7.4,Qt.b,0,0,14),e(i,7,9.2,9,Qt.lt,7,0,14.6,1),e(i,13,6.4,2,Qt.dp,-1,0,10.2),e(i,15,5,1.6,Qt.lt,-1,0,18.2,1),e(i,6.4,8.8,8,Qt.b,-7,0,14.4),e(i,4,9,4.4,Qt.wh,9.4,0,18.6,1),e(i,2.4,9.4,2.4,Qt.wh,4.4,0,18.4,1),n.head=new Qe,n.head.position.set(11.5,0,19.5),i.add(n.head);let s=n.head;e(s,7,7,6.4,Qt.b,1.5,0,0),e(s,3.2,7.4,1.6,Qt.lt,3,0,3.2),e(s,6,4.2,3,Qt.lt,7,0,-1),e(s,1.4,2.2,1.4,Qt.nose,10.2,0,-.2);for(let r of[1,-1])e(s,1,1.6,1.2,16777215,5.1,r*2.2,1.3,1);n.ears=[];for(let r of[1,-1]){let a=new Qe;a.position.set(.4,r*2.4,3.2),s.add(a),e(a,2.2,2.4,2.6,Qt.b,0,0,1.3),e(a,1.4,1.6,2.4,Qt.lt,0,0,3.6,1),n.ears.push(a)}n.jaw=new Qe,n.jaw.position.set(4.6,0,-2.6),s.add(n.jaw),e(n.jaw,5.6,3.6,1.4,Qt.lt,2.8,0,-.4);for(let r of[1,-1])e(n.jaw,1,.8,1.4,16777215,4.8,r*1.2,.8,1);n.tail=new Qe,n.tail.position.set(-10.5,0,16.5),i.add(n.tail),e(n.tail,4.4,3.6,3.4,Qt.b,-2,0,.4),e(n.tail,4.6,4.4,4,Qt.lt,-5.6,0,1.4,1),e(n.tail,3.4,3.4,3.2,Qt.wh,-8.8,0,2.2,1),n.wisps=[];for(let r=0;r<6;r++)n.wisps.push(e(i,1.6,1.6,1.6,r%2?Qt.wh:Qt.lt,0,0,0,1));return n}function Gy(n,e,t){let i=n.lastT===void 0?0:Math.min(.1,Math.max(0,t-n.lastT));n.lastT=t;let s=e.rise===void 0?1:e.rise,r=!!e.moving,a=!!e.run,o=e.hit>0?Math.min(1,e.hit*5):0;n.root.visible=!0,n.root.position.set(e.x,e.y,(e.z||0)+zs(e,n,t)+Ul(e)-(1-s)*12),n.root.rotation.z=e.face||0,n.root.scale.setScalar((e.size||1.7)*(.55+.45*s));let c=(e.walk||0)*(a?1.6:1.15);for(let l of n.legs){let d=a?l.ph:(l.front?0:Math.PI)+(l.g.position.y>0?0:Math.PI);l.g.rotation.y=r?Math.sin(c+d)*(a?.95:.6):0}n.torso.position.z=r?Math.abs(Math.cos(c))*(a?2.2:1):Math.sin(t*2.4)*.3,n.torso.rotation.y=(a?Math.sin(c)*.06:0)+(e.charge?.12:0)-.2*o;let h=e.bite>=0?Math.sin(Math.min(1,e.bite)*Math.PI):0;n.head.rotation.y=.28*h+(e.charge?.18:0),n.head.position.x=11.5+2*h,n.jaw.rotation.y=.75*h,n.head.rotation.z=r||h?0:Math.sin(t*.7+e.x*.01)*.25;for(let l of n.ears)l.rotation.y=a||e.charge?-.55:Math.max(0,Math.sin(t*2.7))*-.15;n.tail.rotation.z=Math.sin(t*(r?12:5))*(r?.3:.5),n.tail.rotation.y=a?-.15:.12+Math.sin(t*1.6)*.05,n.wisps.forEach((l,d)=>{let m=((e.still?0:t)*.8+d/n.wisps.length)%1;l.position.set(-4-m*12+d%3*3,(d%2?1:-1)*(1.5+m*2),18+m*10+Math.sin(t*3+d)*1.2),l.scale.setScalar(Math.max(.05,1-m))}),Nl(n,(e.ghost||Qt.alpha*(.25+.75*s))*(e.blink?.55:1))}function Hy(n){let e=new Qe,t={root:e,lootWpn:1,vmeshes:[],vmats:[],dispose(){t.vmeshes.forEach(i=>{i.material.dispose(),i.dispose()})}};if(n){let i=Bs.get(n);i||(i=Gf(n),Bs.set(n,i));let s=new Qe;s.rotation.x=Math.PI/2,s.position.z=12;let r=la(t,i);s.add(r),e.add(s),t.spin=s}return t}function Vy(n,e){if(n==="sheep")return ky();let t=ha(),i=[];t.prop=1,t.inner.position.z=0,t.body.position.z=0;for(let s of Oy[n]||[]){let r=typeof s[3]=="string"?e&&e[s[3]]||8947848:s[3];if(s[7]==="lid"){t.lid||(t.lid=new Qe,t.lid.position.set(Tl[0],0,Tl[1]),t.inner.add(t.lid)),t.part(t.lid,s[0],s[1],s[2],r,s[4]-Tl[0],s[5],s[6]+s[2]/2-Tl[1],s[8]);continue}if(s[7]==="swing"){t.swing||(t.swing=new Qe,t.swing.position.z=ep,t.inner.add(t.swing)),t.part(t.swing,s[0],s[1],s[2],r,s[4],s[5],s[6]+s[2]/2-ep,s[8]);continue}let a=t.part(t.inner,s[0],s[1],s[2],r,s[4],s[5],s[6]+s[2]/2,s[8]);s[7]&&i.push([a,s[7],a.position.z,a.rotation.z])}return t.anims=i,t}function Wy(n,e,t){if(n.sheep){zy(n,e,t);return}n.root.position.set(e.x,e.y,(e.z||0)+zs(e,n,t)),n.root.rotation.z=e.face||0,n.root.scale.setScalar(e.size||1),n.swing&&(n.swing.rotation.y=e.swing||0),n.lid&&(n.lid.rotation.y=e.lid||0);for(let[i,s,r]of n.anims)if(s==="bob")i.position.z=r+Math.sin(t*3+e.x)*2.5,i.rotation.z=t*1.6;else if(s==="flame")i.scale.set(1,1,.8+.35*Math.abs(Math.sin(t*14+e.x)));else if(s==="glow"){let a=.85+.15*Math.sin(t*4);i.scale.set(a,a,a)}else(s==="walk"||s==="walk2")&&(i.rotation.y=e.moving?Math.sin(t*12)*(s==="walk"?.6:-.6):0)}var yr={w:210,d:170,wall:54,course:6,doorW:56,doorH:42,stations:[{k:"shop",x:62,y:-22,label:"Shop",col:14700602},{k:"weapons",x:-62,y:26,label:"Weapons",col:13160664},{k:"gym",x:70,y:56,label:"Training",col:7327855},{k:"save",x:22,y:-56,label:"Save progress",col:4885216}],spawn:{x:60,y:30},bed:{x:-78,y:-50},hearth:-34},Xy={shop:[[7,7,8,14170682,0,0,0,1],[8,8,2,11020842,0,0,-4],[3,3,4,15261904,0,0,6],[3.6,3.6,1.6,9071168,0,0,8.6],[2,7.4,2,16751242,0,0,1,1]],weapons:[[2.4,1.4,16,13160664,0,0,3,1],[1,1.6,13,16777215,0,0,4,1],[9,2.4,1.8,14262826,0,0,-5.6],[2,2,5,6965802,0,0,-9],[2.8,2.8,2,14262826,0,0,-12.4]],gym:[[14,1.8,1.8,11055288,0,0,0],[3,6,6,3816004,-6,0,0],[3,6,6,3816004,6,0,0],[1.6,7,7,5592414,-8.4,0,0],[1.6,7,7,5592414,8.4,0,0]],save:[[12,2,12,2775712,0,0,0],[6,2.2,4,13160664,0,0,3.6],[2,2.4,3,2775712,1.4,0,3.6],[8,2.2,4.4,15789280,0,0,-3.2],[6,2.4,.8,6982320,0,0,-2.6],[1.6,2.2,1.6,1718896,-5,0,5]]};function jy(){let n=ha(),{part:e,inner:t}=n;n.house=1,n.inner.position.z=0,n.body.position.z=0,n.doorA=0,n.roofK=0,n.lastT=null;let{w:i,d:s,wall:r,course:a,doorW:o,doorH:c}=yr,h=i/2,l=s/2,d=[8016944,6965802,8543286],m=4861984,x=new Qe,b=new Qe,S=new Qe,p=new Qe;t.add(x,b,S),n.front=b,n.roof=S,n.door=p;for(let f=0;f<8;f++)e(t,i-4,(s-4)/8,1,f%2?10122312:9071168,0,-l+2+(f+.5)*(s-4)/8,.5);e(t,64,44,.6,9056304,0,8,1.3),e(t,54,34,.7,13148240,0,8,1.6),e(t,44,24,.8,9056304,0,8,1.9);for(let f=0;f<r/a;f++){let u=f*a+a/2,_=d[f%3];if(e(x,i,4,a-.4,_,0,-l+2,u),e(x,4,s,a-.4,_,-h+2,0,u),e(b,4,s,a-.4,_,h-2,0,u),u>c)e(b,i,4,a-.4,_,0,l-2,u);else{let A=(i-o)/2;e(b,A,4,a-.4,_,-h+A/2,l-2,u),e(b,A,4,a-.4,_,h-A/2,l-2,u)}}for(let[f,u,_]of[[-h,-l,x],[h,-l,x],[-h,l,x],[h,l,b]])e(_,7,7,r+2,m,f+(f<0?3.5:-3.5),u+(u<0?3.5:-3.5),(r+2)/2);e(b,4,6,c+2,m,-o/2-2,l-2,(c+2)/2),e(b,4,6,c+2,m,o/2+2,l-2,(c+2)/2),e(b,o+8,6,3,m,0,l-2,c+1.5);for(let[f,u,_,A,E]of[[-56,-l,18,1.2,x],[64,-l,18,1.2,x],[-h,-6,1.2,16,x],[h,-50,1.2,16,b],[h,14,1.2,16,b]])E&&(e(E,_,A,12,16769184,f+(A>_?f<0?.2:-.2:0),u+(_>A?.2:0),26,1),e(E,_?_+4:2,A?A+4:2,2,4861984,f,u,19));p.position.set(-o/2,l-2,0),b.add(p),e(p,o,2.4,c,5913118,o/2,0,c/2);for(let f=0;f<Math.floor(o/7)-1;f++)e(p,1,2.8,c-2,4861462,6+f*7,0,c/2);e(p,o-2,2.8,1.6,3810322,o/2,0,c*.3),e(p,o-2,2.8,1.6,3810322,o/2,0,c*.75),e(p,2,3.6,2.4,14262826,o-4,0,c/2),e(b,o+16,1.6,9,6045218,0,l+.4,c+8),e(b,o+18,1.8,1.4,8016948,0,l+.5,c+13),e(b,4,4,5,16765056,o/2+8,l+2,c-2,1),e(b,4,4,5,16765056,-o/2-8,l+2,c-2,1);let y=yr.hearth;e(t,26,10,20,6974064,y,-l+9,10),e(t,14,4,6,16747056,y,-l+12,3.5,1),e(t,30,12,3,5592412,y,-l+9,21.5),e(x,12,9,r+18,6974064,y,-l+4.5,20+(r+18)/2-20),e(x,14,11,3,5592412,y,-l+4.5,r+19.5);let v=yr.bed;e(t,22,36,7,6965802,v.x,v.y,3.5),e(t,22,26,3.5,11024954,v.x,v.y+4,8.5),e(t,18,8,4.5,15657696,v.x,v.y-12,9),e(t,24,2,12,5914148,v.x,v.y-18,6),e(t,7,7,8,8016944,v.x+16,v.y-14,4),e(t,3,3,4,16765056,v.x+16,v.y-14,10,1);let M={};for(let f of yr.stations)M[f.k]=f;{let f=M.shop;e(t,12,34,14,8016944,f.x+12,f.y,7),e(t,13,35,2,10122312,f.x+12,f.y,15),e(t,4,4,5,14170682,f.x+12,f.y-9,18.5,1),e(t,4,4,5,3852378,f.x+12,f.y,18.5,1),e(t,4,4,5,4885216,f.x+12,f.y+9,18.5,1),e(t,9,9,12,6965802,f.x+14,f.y+24,6)}{let f=M.weapons;e(t,4,30,22,5914148,f.x-16,f.y,11);for(let u=0;u<3;u++)e(t,1.6,1.6,20,[13160664,11542560,11055288][u],f.x-13,f.y-9+u*9,13);e(t,10,6,4,3816004,f.x-2,f.y-14,10),e(t,6,4,8,3816004,f.x-2,f.y-14,4)}{let f=M.gym;e(t,3,3,22,6965802,f.x+14,f.y+4,11),e(t,9,9,12,13148272,f.x+14,f.y+4,17),e(t,6,6,6,13148272,f.x+14,f.y+4,26),e(t,14,2,2,6965802,f.x+14,f.y+4,19);for(let[u,_]of[[0,-14],[-6,-14]])e(t,5,5,4,3816004,f.x+u,f.y+_,2)}{let f=M.save;e(t,12,12,4,9078392,f.x,f.y,2),e(t,8,8,14,10131082,f.x,f.y,11),e(t,12,12,3,9078392,f.x,f.y,19.5)}for(let f of yr.stations)e(t,18,18,.5,f.col,f.x,f.y,2.3,1);n.icons=[];for(let f of yr.stations){let u=new Qe;u.position.set(f.x,f.y,40),t.add(u);for(let _ of Xy[f.k])e(u,_[0],_[1],_[2],_[3],_[4],_[5],_[6],_[7]);n.icons.push({g:u,s:f})}e(x,40,6,2,8016948,66,-l+5,32);for(let f=0;f<4;f++)e(x,5,4,6,[14170682,15255900,3852378,10123992][f],52+f*9,-l+5,36);e(t,10,10,14,6965802,h-12,l-12,7),e(t,10.4,10.4,1.4,3811866,h-12,l-12,11),e(t,10,10,14,6965802,-h+12,l-12,7);let g=[9058858,8007716],w=Math.ceil((s+16)/16);for(let f=0;f<w;f++)e(S,i+16,s+16-f*16,5,g[f%2],0,0,r+2.5+f*5);return e(S,i+16.4,4,3,5909022,0,0,r+2.5+w*5),S.traverse(f=>{f.isMesh&&(f.material=f.material.clone(),f.material.transparent=!0,n.mats.set("roof"+n.mats.size,f.material))}),n}function qy(n,e,t){n.root.position.set(e.x,e.y,0),n.root.rotation.z=0,n.root.scale.setScalar(1),n.root.visible=!0;let i=n.lastT===null?1:Math.min(.1,Math.max(0,t-n.lastT));n.lastT=t;let s=a=>Math.min(1,i*a);n.doorA+=((e.door||0)-n.doorA)*s(5),n.door.rotation.z=-n.doorA*1.7,n.roofK+=((e.inside?1:0)-n.roofK)*s(7);let r=n.roofK;n.roof.position.z=r*20,n.roof.visible=r<.98,n.roof.traverse(a=>{a.isMesh&&(a.material.opacity=1-r,a.material.depthWrite=r<.05,a.castShadow=r<.5)}),n.front.scale.z=1-.75*r;for(let{g:a,s:o}of n.icons){let c=e.station===o.k,h=c?1.9:1.4;a.visible=r>.3,a.position.z=40+Math.sin(t*2.2+o.x)*2.5,a.rotation.z=t*(c?2.4:1.1),a.scale.setScalar(a.scale.x+(h-a.scale.x)*s(8))}}var Il=Math.PI/2,vn=n=>n-Il,np={punch:{f:[2.8,2.6,-.05,.25,.9],b:[1.2,1.4,2.4,2.2,1.9],lean:1},shoot:{f:[.7,.5,-.05,.08,.4],b:[2.07,2.07,2.07,2.07,2.07],lean:.4},swing:{f:[-2.6,-2.3,-.5,.75,1.1],b:[2.07,2.07,2.3,2.2,2.07],lean:1},heavy:{f:[-3,-2.95,-.6,.95,1.25],b:[-2.8,-2.75,-.4,.9,1.6],lean:1.5},thrust:{f:[2.3,2.5,-.02,.02,.8],b:[1.9,2,2.4,2.3,2.07],lean:1.3,reach:5},throw:{f:[-2.2,-2.6,-.4,.6,1],b:[.4,.3,2.2,2.1,2.07],lean:1.1},cast:{f:[.6,-.4,-1.1,-1,.2],b:[.9,-.2,-1,-.9,.6],lean:.3},bow:{f:[-.05,-.05,-.05,0,.3],b:[-.05,.5,1,.6,.9],lean:.2},bash:{f:[2.07,2.07,2.07,2.07,2.07],b:[1.2,1.4,-.1,0,.8],lean:1.2},guardsword:{f:[-2.75,-2.5,-.55,.8,1.15],b:[.2,.1,.35,.3,.7],lean:1.25}},Yy=[-3,-2,4,4,1],Zy=[3,5,6,5,3],Rl=(n,e)=>{let t=Math.max(0,Math.min(4,e*5-.5)),i=Math.min(3,Math.floor(t)),s=t-i,r=s*s*(3-2*s);return n[i]+(n[i+1]-n[i])*r},ip=new ke(1838380),Ky=11.6;function $y(n){if(!(n.smoked&&n.smokeW===n.wpnG)){if(!n.smoked&&n.head)for(let e of[1,-1]){let t=new ft(Gi(1.4,3.4,2.4),Hf(13671167));t.position.set(Ky,e*4.3,6.6),t.material.userData.smoked=1,t.dispose=()=>t.geometry.dispose(),n.head.add(t),(n.vmeshes||(n.vmeshes=[])).push(t)}n.smoked=1,n.smokeW=n.wpnG,n.flash=void 0,n.root.traverse(e=>{let t=e.isMesh&&e.material;!t||t.userData.smoked||!t.color||(t.userData.smoked=1,t.color.lerp(ip,.82),t.userData.base&&t.userData.base.lerp(ip,.82))})}}function Nl(n,e){if(n.alpha===e)return;n.alpha=e;let t=e<.99;n.root.traverse(i=>{if(!i.isMesh)return;let s=i.material;s.userData.solid===void 0&&(s.userData.solid=!s.transparent),s.userData.solid&&(s.transparent=t,s.opacity=e,s.depthWrite=!t,s.needsUpdate=!0)})}var xp=n=>{let e=Math.max(0,Math.min(1,n)),t=1-Math.pow(1-e,2.1);return{tilt:Math.PI*2*t,lift:Math.sin(Math.min(1,e*1.15)*Math.PI)*9,tuck:Math.min(1,Math.sin(e*Math.PI)*1.5)}},Qy=24,Ul=n=>n.jump>=0?Math.sin(Math.min(1,n.jump)*Math.PI)*Qy:0;function zs(n,e,t,i=6){if(e.fzT===t&&e.fz!==void 0)return e.fz;let s=dn.wet(n.x,n.y),r=n.jump>=0,a=s?dn.water-(n.sink?i:0):dn.stand(n.x,n.y),o=e.fzT===void 0?0:Math.min(.1,Math.max(0,t-e.fzT));return e.fzT=t,r||s||e.fzE>0?(e.fz=e.fz===void 0?a:e.fz+(a-e.fz)*(1-Math.exp(-o*14)),e.fzE=r||s?.3:e.fzE-o):e.fz=a,e.wading=s&&!r&&!!n.sink,e.fz}function Jy(n,e,t){let i=e.anim,s=e.size||yp,r=e.ph!==void 0?e.ph:(e.walk||0)/4*Math.PI*2,a=i==="run",o=0,c=-24,h=0,l=0,d=0,m=0,x=n.headTilt||0,b=24,S=0,p=0,y=0,v=0,M=0,g=0,w=0,f=1;if(i==="walk"||a){let u=Math.cos(r),_=Math.sin(r),A=Math.abs(_),E=a?1+.07*((e.tier||1)-1):1,T=(a?1.08:.72)*E,R=(a?1.15:.6)*E;d=u*T,m=-u*T,M=Math.max(0,_)*(a?4.4:2.2),g=Math.max(0,-_)*(a?4.4:2.2),l=-u*R,h=u*R,w=a?.16:.06,y=u*(a?.2:.1),v=_*(a?.045:.035),c+=A*(a?3:1.3)-(a?1:0),o=a?.2+.05*((e.tier||1)-1)+.03*A:.045,x-=a?.1:0,f=1-(1-A)*(a?.05:.025)}else if(i==="idle"){let u=Math.sin(t*2.4+(n.phase||0));c+=u*.5,l=u*.04,h=-u*.04}else if(i==="attack"){let u=np[e.mk]||np.swing,_=Math.max(0,Math.min(1,e.q||0));h=vn(Rl(u.f,_)),l=vn(Rl(u.b,_)),o=Rl(Yy,_)*.035*u.lean;let A=Rl(Zy,_)*.05;d=-A,m=A,u.reach&&(S=u.reach*Math.sin(Math.min(1,_*1.6)*Math.PI))}else if(i==="jump"){let u=Math.max(0,Math.min(1,e.jump||0)),_=Math.sin(u*Math.PI),A=u<.5?1:1-(u-.5)*1.6;d=-1.25*_*A,m=.55*_-.9*Math.max(0,u-.5),M=3.4*_,g=2.2*_,l=-1.7*_,h=-1.35*_,w=.55*_,o=.22*(1-u*1.5),f=1-.07*Math.cos(u*Math.PI*2)*-1,x-=.08*_}else if(i==="charge")h=vn(2.3),l=vn(2.45),o=-.07,c-=1,d=-.15,m=.15,p=(e.chg||0)*.04;else if(i==="beam")h=vn(-.05),l=vn(.08),o=.07,d=-.2,m=.2,p=.02;else if(i==="cast")h=vn(-1.25),l=vn(-1.9),c+=e.f?1:0,o=-.05;else if(i==="fly"){let u=e.moving?1:0;o=.1+.3*u,d=.22+.3*u+Math.sin(t*2.3)*.07,m=.36+.3*u-Math.sin(t*2.1)*.07,l=-.5-.2*u,h=-.25,w=.3,x-=.2*u}else if(i==="guard")h=vn(-.15),l=vn(-.25),c-=1,d=-.2,m=.2;else if(i==="hit"){let u=Math.min(1,(e.hit||.2)*5);o=-.45*u,h=vn(-.6)*u,l=vn(-2.5)*u,x-=.3*u,d=-.1,m=.1}else i==="pickup"&&((e.f||0)<2?(c-=6,o=.35,h=vn(1.2),l=vn(1.9),d=-.5,m=.4):(h=vn(-1.45),l=vn(Il)));if(e.moving&&(i==="attack"||i==="charge"||i==="guard"||i==="cast")){let u=Math.cos(r),_=Math.sin(r);d=u*.6,m=-u*.6,M=Math.max(0,_)*2,g=Math.max(0,-_)*2,c+=Math.abs(_)}if(p){let u=Math.sin(t*47)*p;o+=u,h+=u,l-=u}if(e.dash>=0){let u=xp(e.dash);o=u.tilt,b+=u.lift,d=m=-1.5*u.tuck,M=g=3*u.tuck,l=h=-1.9*u.tuck,x+=.5*u.tuck,f=1-.1*u.tuck}if(e.dead&&(o=-Il,b=7,h=vn(.4),l=vn(2.7),d=-.2,m=.2),e.getup>0&&e.getup<1){let u=e.getup;o=-Il*(1-u)*(1-u),b=7+17*u}if(e.offArt&&e.weapon!=="shield"&&!e.dead&&e.atk&&(l=h),zs(e,n,t,12)!==void 0&&n.wading&&!e.dead&&!(e.dash>=0)){let u=Math.sin(t*2.1+(n.phase||0)*3),_=i==="attack"||i==="charge"||i==="beam"||i==="cast"||i==="guard";d*=.55,m*=.55,M*=.4,g*=.4,c+=u*.9-(e.moving?.6:0),v+=u*.02,e.moving&&(o+=.09),_||(w=Math.max(w,.42),l=l*.5-.5,h=h*.5-.42)}n.inner.position.z=c,n.inner.rotation.set(v,0,y),n.body.position.z=b,n.body.rotation.y=o,n.body.scale.set(1+(1-f)*.6,1+(1-f)*.6,f),n.legZ===void 0&&(n.legZ=n.legL.position.z),n.legL.position.z=n.legZ+M,n.legR.position.z=n.legZ+g,n.legL.rotation.y=d,n.legR.rotation.y=m,n.armL.rotation.set(w,l,0),n.armR.rotation.set(-w,h,0),n.armR.position.x=S,n.head.rotation.set(0,x,-y),e.seated&&(n.legL.rotation.y=-1.4,n.legR.rotation.y=-1.4),n.root.position.z=(e.z||0)+zs(e,n,t,12)+Ul(e)-(e.rise!==void 0&&e.rise<1?(1-e.rise)*60:0),n.root.visible=!0,Nl(n,e.ghost||(e.blink?.5:1)*(e.stealth?.3:1))}var pn={w:9,z:.55,ka:1/2600,lean:.24,tilt:.12,land:2.4,qw:16,qz:.35,breath:.012,look:.42,lookAfter:1.6,lookW:5},sp=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)},Cl=(n,e,t,i,s,r,a)=>{n[t]+=(s*s*(i-n[e])-2*r*s*n[t])*a,n[e]+=n[t]*a};function rp(n,e,t){let i=n.life;i||(i=n.life={x:e.x,y:e.y,t,vx:0,vy:0,ax:0,ay:0,f:0,fv:0,s:0,sv:0,q:0,qv:0,idle:0,look:0,lv:0,lg:0,lt:0,n:0,air:!1,puff:0});let s=Math.min(.1,Math.max(0,t-i.t));i.t=t;let r=e.x-i.x,a=e.y-i.y;if(i.x=e.x,i.y=e.y,r*r+a*a>4e4||e.still||pn.off){if(i.vx=i.vy=i.ax=i.ay=i.f=i.fv=i.s=i.sv=i.q=i.qv=i.look=i.lv=0,n.swF=n.swS=0,e.still||pn.off){n.body.rotation.x=0;return}r=a=0}if(s>0){let l=1-Math.exp(-s*12),d=i.vx+(r/s-i.vx)*l,m=i.vy+(a/s-i.vy)*l,x=1-Math.exp(-s*10);i.ax+=((d-i.vx)/s-i.ax)*x,i.ay+=((m-i.vy)/s-i.ay)*x,i.vx=d,i.vy=m;let b=Math.cos(e.face||0),S=Math.sin(e.face||0),p=i.ax*b+i.ay*S,y=-i.ax*S+i.ay*b,v=(w,f,u)=>w<f?f:w>u?u:w;Cl(i,"f","fv",v(p*pn.ka,-.7,1),pn.w,pn.z,s),Cl(i,"s","sv",v(y*pn.ka,-1,1),pn.w,pn.z,s);let M=e.jump>=0||e.dash>=0;i.air&&!M&&!e.dead&&(i.qv-=pn.land),i.air=M,Cl(i,"q","qv",0,pn.qw,pn.qz,s),i.puff=Math.max(0,Math.min(1,i.puff+(e.moving&&(e.sprint||e.anim==="run")?s/3:-s/5)));let g=(e.anim==="idle"||!e.anim&&!e.moving)&&!e.act&&!e.atk&&!e.hit;if(i.idle=g?i.idle+s:0,i.idle>pn.lookAfter){if(i.lt-=s,i.lt<=0){i.n++;let w=sp(i.n+(n.phase||0)*7);i.lg=w<.3?0:(sp(i.n*3.1+1)-.5)*2*pn.look,i.lt=2+w*2}}else i.lg=0,i.lt=0;Cl(i,"look","lv",i.lg,pn.lookW,.85,s)}n.swF=i.f,n.swS=i.s;let o=n.body;if(o.rotation.x=0,e.dead||e.dash>=0||e.seated||e.getup>0&&e.getup<1)return;o.rotation.y+=pn.tilt*i.f,o.rotation.x=-pn.lean*i.s;let c=Math.max(-.2,Math.min(.12,i.q)),h=pn.breath*(1+1.5*i.puff)*Math.sin(t*(1.9+1.6*i.puff)+(n.phase||0));o.scale.set(o.scale.x*(1-c*.5+h),o.scale.y*(1-c*.5+h),o.scale.z*(1+c+h*.5)),n.head&&(n.head.rotation.z+=i.look)}var yp=1.55,e3=new ke(1,1,1),ap=new $s(1,1);function t3(n,e,t){if(n.house){qy(n,e,t);return}if(n.gwolf){Gy(n,e,t);return}if(n.boss){Nl(n,$0(n,e,t,zs(e,n,t)));return}if(n.lootWpn){n.root.visible=!0,n.root.position.set(e.x,e.y,(e.z||0)+Math.sin(t*3+e.x)*2),n.root.rotation.z=t*1.6,n.root.scale.setScalar(e.size||1.6);return}if(n.prop){Wy(n,e,t);return}if(n.form){n.root.visible=!e.blink,n.root.position.set(e.x,e.y,(e.z||0)+zs(e,n,t)+Ul(e)),n.root.rotation.z=e.face,n.root.scale.setScalar(e.size||1);let a=e.art&&Dy(n,e.art);n.frames.forEach(c=>{c.visible=c===a});let o=e.hit>0?Math.min(.9,e.hit*4):0;n.vmats.forEach(c=>{c.userData.flash.value=o});return}if(n.root.visible=!0,n.root.position.set(e.x,e.y,(e.z||0)+zs(e,n,t,e.anim&&n.armR?12:6)+Ul(e)-(e.rise!==void 0&&e.rise<1?(1-e.rise)*60:0)),e.weapon!==void 0&&n.armR){let a=n.own&&(!e.weapon||n.own.includes(e.weapon));n.mine=a,n.own&&n.grips.forEach(o=>{o.G.visible=a&&!(o.G===n.offOwn&&!e.offArt)}),Dl(n,a?null:e.weapon,a?void 0:e.wc,a?void 0:e.wart)}if(n.armL&&Iy(n,n.mine&&n.ownOff?null:e.offArt||null),e.shade&&$y(n),!n.grips&&(e.foe||n.foe)&&(n.foe!==!!e.foe||n.foeW!==n.wpnG)&&(n.foe=!!e.foe,n.foeW=n.wpnG,so(n,n.foe)),n.root.rotation.z=e.face,n.root.scale.setScalar(e.size||yp),Nl(n,e.ghost||(e.blink?.5:1)*(e.stealth?.3:1)),e.anim&&n.armR){Jy(n,e,t),rp(n,e,t),n.tick&&n.tick(e,t),op(n,e,t);return}let i=t*(e.sprint||n.lean?16:11)+(n.phase||0),s=e.moving?Math.sin(i):0;n.inner.position.z=-24+(e.moving?Math.abs(Math.sin(i))*1.6:Math.sin(t*2.4*Math.PI+(n.phase||0))*.5),n.legL.rotation.y=s*.7,n.legR.rotation.y=-s*.7,n.armL.rotation.set(0,-s*.6,0),n.armR.rotation.set(0,s*.6,0),n.head.rotation.set(0,n.headTilt||0,0);let r=(e.sprint&&e.moving?.16:0)+(n.lean||0);if(n.armR.position.x=0,n.armL.position.x=0,e.atk)if(n.lean){let a=Math.sin(t*18);n.armR.rotation.set(0,-1.2-a*.6,0),n.armL.rotation.set(0,-1.2+a*.6,0),r+=.1}else{let a=Math.max(0,Math.min(1,e.q===void 0?.5:e.q)),o=1-(1-a)*(1-a),c=Math.sin(a*Math.PI),h=e.mk||"swing";if(h==="shoot"||h==="bow")n.armR.rotation.set(0,-Math.PI/2-.55*Math.max(0,1-a*3),0),n.armL.rotation.set(0,h==="bow"?-1.45:-.6,0),r-=.06*Math.max(0,1-a*3);else if(h==="thrust"||h==="punch")n.armR.rotation.set(0,-Math.PI/2,0),n.armR.position.x=c*7,n.armL.rotation.set(0,h==="punch"?.5-c*.6:-.4,0),r+=.14*c;else if(h==="cast")n.armR.rotation.set(0,-Math.PI/2-.45*c,0),n.armL.rotation.set(0,-Math.PI/2-.45*c,0),n.armR.position.x=n.armL.position.x=c*3;else if(h==="bash")n.armL.rotation.set(0,-Math.PI/2,0),n.armL.position.x=c*7,n.armR.rotation.set(0,.4,0),r+=.12*c;else{let l=-2.8+3.7*o;n.armR.rotation.set(0,l,0),n.armL.rotation.set(0,h==="heavy"?l:-.5,0),r+=(h==="heavy"?.24:.16)*c}}if(e.guard&&(n.armL.rotation.set(0,-1.3,0),n.armR.rotation.set(0,-1.3,0)),e.hit>0){let a=Math.min(1,e.hit*5);r=-.45*a,n.armL.rotation.set(.9*a,-.6*a,0),n.armR.rotation.set(-.9*a,-.6*a,0),n.head.rotation.y=(n.headTilt||0)-.3*a}if(n.body.position.z=24,e.dash>=0){let a=xp(e.dash);r=a.tilt,n.body.position.z+=a.lift}e.dead&&(r=-Math.PI/2,n.body.position.z=7),n.body.rotation.y=r,e.seated&&(n.legL.rotation.y=-1.4,n.legR.rotation.y=-1.4),n.armR&&(n.body.scale.set(1,1,1),rp(n,e,t)),n.tick&&n.tick(e,t),op(n,e,t)}function op(n,e,t){if(e.dome){n.dome||(n.dome=new ft(ap,new Jt({color:e.dome.col,transparent:!0,opacity:.2,depthWrite:!1,side:2})),n.dome.add(new ft(ap,new Jt({color:e.dome.col,wireframe:!0,transparent:!0,opacity:.55,depthWrite:!1}))),n.root.add(n.dome)),n.dome.visible=!0,n.dome.material.color.setHex(e.dome.col),n.dome.children[0].material.color.setHex(e.dome.col);let s=e.dome.r/(e.size||1);n.dome.scale.set(s,s,s*.75),n.dome.material.opacity=.1+.05*Math.sin(t*4),n.dome.children[0].material.opacity=.45+.2*Math.sin(t*4)}else n.dome&&(n.dome.visible=!1);let i=e.hit>0?Math.min(.9,e.hit*4):0;i!==n.flash&&(n.flash=i,n.mats.forEach(s=>{let r=s.userData.base;r?s.emissive.copy(r).lerp(e3,i):s.emissive.setRGB(i,i,i)}),(n.vmats||[]).forEach(s=>{s.userData.flash.value=i}),n.wpnMat&&(n.wpnMat.userData.flash.value=i))}var Lf=3e3;function Wf(n){let e=a=>{let o=a?new Jt({color:16777215}):new Ot({color:16777215}),c=new kn(Vf,o,Lf),h=new ke(1,1,1);for(let l=0;l<Lf;l++)c.setColorAt(l,h);return c.count=0,c.frustumCulled=!1,c.castShadow=!1,n.add(c),c},t=e(!1),i=e(!0),s=new Ft,r=new ke;return{update(a){let o=0,c=0;for(let h=0;h+5<a.length;h+=6){let l=a[h+5],d=l?i:t,m=l?c:o;if(m>=Lf)continue;let x=a[h+3];s.position.set(a[h],a[h+1],a[h+2]+x/2),s.scale.setScalar(x),s.updateMatrix(),d.setMatrixAt(m,s.matrix),r.setHex(a[h+4]),d.setColorAt(m,r),l?c++:o++}t.count=o,i.count=c;for(let h of[t,i])h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0)},dispose(){for(let a of[t,i])n.remove(a),a.material.dispose(),a.dispose()}}}var _p=17*Math.PI/180,cp=Math.sin(_p),Pf=Math.cos(_p),aa=15,Ll=-78,oa=92,ho=96;function n3(n,e,t,i,s=2e3){let r=2*i/e,a=2*i/t;return[r,0,0,0,0,-a*cp,a*Pf,-a*Pf*n,0,-Pf/s,-cp/s,0,0,0,0,1]}var i3=n=>{let e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)};function lp(n,e){let t=Gi(1,1,1),i=e?new Jt({color:16777215}):new Ot({color:16777215}),s=n.length/7,r=new kn(t,i,Math.max(1,s)),a=new Ft,o=new ke;for(let c=0;c<s;c++){let h=c*7;a.position.set(n[h],n[h+1],n[h+2]),a.scale.set(n[h+3],n[h+4],n[h+5]),a.updateMatrix(),r.setMatrixAt(c,a.matrix),o.setHex(n[h+6]),r.setColorAt(c,o)}return r.count=s,r.castShadow=!e,r.receiveShadow=!e,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.userData.dispose=()=>{t.dispose(),i.dispose(),r.dispose()},r}function s3(){let n=[],e=[],t=(c,h,l,d,m,x,b,S)=>(S?e:n).push(c,h,l,d,m,x,b),i=(c,h)=>c[Math.floor(i3(h)*c.length)],s=Ll;t(0,10,-5,420,300,2,1840400);let r=[7232070,6640193,7823948,6179900,6968900];for(let c=s;c<150;c+=22)for(let h=-210;h<210;h+=22){let l=((c-s)/22&1)*11;t(h+l+11,c+11,-2,20.6,20.6,4,i(r,h*7+c*13))}for(let c=34;c<160;c+=8)t(0,c,.6,30,8,1.2,8003106),t(-16,c,.7,3,8,1.4,13146682),t(16,c,.7,3,8,1.4,13146682);let a=[8024164,7366491,8747628,6840404,7760732,8286818];for(let c=0;c<20;c++){let h=c*10+5,l=(c&1)*13;for(let d=-208;d<=208;d+=26)t(d+l,s-7,h,25,14,9.4,i(a,c*31+d))}for(let c=-208;c<=208;c+=26)t(c,s+3,4,26,6,8,4077618);for(let c of[-oa,oa]){t(c,s+8,4,28,22,8,4866875);for(let h=0;h<17;h++)t(c,s+8,13+h*10,20,16,9.4,i([9668728,9010798,10260608],c+h*17));t(c,s+8,184,28,22,8,4866875)}for(let c of[-oa,oa])t(c,s+19,ho-12,4,6,4,2760728),t(c,s+22,ho-6,5,5,14,6965802),t(c,s+22,ho+2,7,7,3,3811866);t(-150,s+30,12,22,22,24,8016948),t(-150,s+30,6,23,23,2,3816e3),t(-150,s+30,19,23,23,2,3816e3),t(150,s+30,11,24,22,22,9071168),t(150,s+30,22.5,25,23,2,5914660);let o=(c,h,l,d,m)=>{for(let x=-c;x<=c;x+=m)for(let b=-c;b<=c;b+=m)Math.hypot(b,x)<=c&&t(b,x,h+l/2,m,m,l,i(d,b*3+x*5))};o(48,0,7,[5129790,5655876,4603704],6),o(40,7,6,[9076850,9734780,8287334],6);for(let c=0;c<40;c++){let h=c*Math.PI*2/40;t(Math.cos(h)*38,Math.sin(h)*38,aa-.6,5,5,1.4,c%2?15253600:13146682)}return o(26,aa-1.4,1.6,[7103062,7629148],6),{lit:lp(n,!1),glow:e.length?lp(e,!0):null}}function r3(){gt.enabled=!1;let n=document.createElement("canvas");n.width=n.height=8;let e=new qr({canvas:n,antialias:!1,alpha:!1,preserveDrawingBuffer:!0,stencil:!1,powerPreference:"low-power"});e.outputColorSpace=ts,e.setPixelRatio(1),e.shadowMap.enabled=!0,e.shadowMap.type=Oa;let t=new ns,i=new as;i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1;let s=new Qs(16771276,4864040,Math.PI*.6);s.position.set(0,0,1),t.add(s);let r=new tr(16773336,Math.PI*.62),a=new Ft;t.add(a),r.target=a,r.position.set(-90,220,300),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.bias=-.002,r.shadow.normalBias=.6,Object.assign(r.shadow.camera,{left:-170,right:170,top:170,bottom:-170,near:1,far:900}),t.add(r);let o=[-oa,oa].map(f=>{let u=new Js(16751176,0,260,1.2);return u.position.set(f,Ll+40,ho+10),t.add(u),u}),c=s3();t.add(c.lit),c.glow&&t.add(c.glow);let h=new Ot({color:8006186}),l=new Ot({color:3806228}),d=new Ot({color:14727248}),m=new Ot({color:5913122}),x=[],b=(f,u,_,A,E,T,R)=>{let L=Gi(f,u,_);x.push(L);let C=new ft(L,A);return C.position.set(E,T,R),C.castShadow=!0,C.receiveShadow=!0,t.add(C),C},S=Ll+2,p=72;for(let f of[-50,50])b(42,3,3,m,f,S,p+48),b(4,4,4,d,f-22,S,p+48),b(4,4,4,d,f+22,S,p+48),b(32,2,76,l,f,S-1,p+8),b(27,2.4,70,h,f,S-1.4,p+10),b(11,2.4,10,h,f-8,S-1.4,p-30),b(11,2.4,10,h,f+8,S-1.4,p-30),b(9,2,9,d,f,S-3,p+20),b(3.6,2,18,d,f,S-3.2,p+20),b(18,2,3.6,d,f,S-3.2,p+20);let y=new Qe;t.add(y);let v=Xf(y),M=Wf(t),g=new ke,w=-1;return{canvas:n,render(f,u){let _=Math.max(16,u.W|0),A=Math.max(16,u.H|0),E=u.t||0;(n.width!==_||n.height!==A)&&e.setSize(_,A,!1);let T=Math.min(A/(_>A*1.1?150:132),_/(_>420?170:150));i.projectionMatrix.fromArray(n3(62,_,A,T)).transpose(),i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),u.banner!==void 0&&u.banner!==w&&(w=u.banner,h.color.setHex(w),l.color.copy(g.setHex(w).multiplyScalar(.45)));let R=Array.isArray(f)?f:f?[f]:[];v.update(R.map(D=>Object.assign({},D,{x:D.x||0,y:D.y||0,z:aa+(D.z||0)})),E);let L=[];o.forEach((D,F)=>{let O=.8+.2*Math.sin(E*11+F*2.1)*Math.sin(E*7.3+F);D.intensity=Math.PI*2.2*O;let z=D.position.x;for(let N=0;N<7;N++){let B=(E*1.6+N/7+F*.37)%1;L.push(z+Math.sin(N*2.3+E*5)*2.5*(1-B),Ll+22,ho+4+B*16,4.5*(1-B)+1,B<.35?16773280:B<.7?16752704:13647904,1)}});for(let D=0;D<14;D++){let F=(E*.12+D/14)%1,O=Math.sin(D*12.9898)*110,z=-30+Math.cos(D*4.1)*40;L.push(O+Math.sin(E+D)*6,z,10+F*170,1.6*(1-F)+.4,D%3?16756832:16769184,1)}let C=u.fx;if(C&&C.k>0){let D=C.col||16765040,F=Math.min(1,C.k);for(let O=0;O<32;O++){let z=O*Math.PI*2/32+E*(1.5+2*F),N=44+(C.burst||0)*40;L.push(Math.cos(z)*N,Math.sin(z)*N,aa+2+Math.max(0,Math.sin(z*3+E*7))*10*F,(2+2*F)*(1-.6*(C.burst||0)),O%3?D:16777215,1)}for(let O=0;O<16;O++){let z=(E*1.4+O/16)%1,N=O*2.4+E*2;L.push(Math.cos(N)*(20+z*14),Math.sin(N)*(20+z*14),aa+z*110*F,3*(1-z)+.6,O%2?D:16777215,1)}if(C.core&&R[0]){let O=R[0].face||0,z=Math.cos(O)*22,N=Math.sin(O)*22,B=aa+38,V=3+9*C.core.k+Math.sin(E*18)*1.2,K=C.core.col;L.push(z,N,B-V*.3,V*.6,16777215,1),L.push(z,N,B-V*.5,V,K,1);for(let Z=0;Z<8;Z++){let G=(E*3+Z/8)%1,ee=Z*2.1+E,re=34*(1-G)+5;L.push(z+Math.cos(ee)*re,N+Math.sin(ee)*re,B+(1-G)*8*Math.sin(Z),1.4+G,K,1)}}}return M.update(L),e.setRenderTarget(null),e.setClearColor(1182728,1),e.clear(),e.render(t,i),n},dispose(){v.dispose(),M.dispose(),c.lit.userData.dispose(),c.glow&&c.glow.userData.dispose(),x.forEach(f=>f.dispose()),[h,l,d,m].forEach(f=>f.dispose()),e.dispose()}}}function Xf(n){let e=new Map,t=new Map,i=new Map,s=0,r=0,a=o=>{let c=o.kind==="wpn"?Hy(o.wart):o.kind==="house"?jy():o.kind==="prop"?Vy(o.prop,o.cols):o.kind==="form"?Py():o.kind==="wolf"?Ny():o.kind==="gwolf"?By():o.kind==="boss"?K0(o.art):o.kind==="rig"||o.kind==="det"&&Af.Detective&&o.spec?mp(o.spec||{},o.name||"Detective",o.art):Ly(o.art);if(c.phase=s++*1.7,n.add(c.root),o.kind!=="wpn"&&o.kind!=="house"&&o.kind!=="prop"){c.chr=!0,c.xrs=[];let h=[];c.root.traverse(l=>{l.isMesh&&!l.isInstancedMesh&&!l.userData.nomark&&!l.userData.xr&&h.push(l)});for(let l of h){l.renderOrder=10;let d=new ft(l.geometry,by);d.renderOrder=5,d.userData.xr=1,d.visible=!1,d.frustumCulled=l.frustumCulled,l.add(d),c.xrs.push(d)}}return c};return{update(o,c){r++;let h=new Map;for(let l of o)if(l.uid){let d=t.get(l.uid);d&&d.key===(l.key||l.kind||"det")&&d.used!==r&&(d.used=r,h.set(l,d))}for(let l of o){let d=l.key||l.kind||"det",m=e.get(d)||(e.set(d,[]),e.get(d)),x=h.get(l);x||(x=m.find(b=>b.used!==r),x||(x=a(l),x.key=d,m.push(x),x.head&&l.kind==="rig"&&!i.has(d)&&(x.root.updateMatrixWorld(!0),i.set(d,new ri().setFromObject(x.head).max.z)),x.boss&&!i.has(d)&&i.set(d,x.top)),x.used=r,x.uid!==l.uid&&(t.delete(x.uid),x.uid=l.uid,x.lt=void 0,l.uid&&t.set(l.uid,x))),x.root.visible=!0,t3(x,l,c)}e.forEach(l=>{for(let d of l)d.used!==r&&(d.root.visible=!1)})},xray(o){let c=0;return e.forEach(h=>{for(let l of h){if(!l.chr)continue;let d=o&&l.used===r&&!!l.uid&&String(l.uid)[0]==="p";if(d&&c++,l.xron!==d){l.xron=d;for(let m of l.xrs)m.visible=d}}}),c},top:o=>i.get(o),dispose(){e.forEach(o=>o.forEach(c=>{n.remove(c.root),c.dispose()}))}}}var ji=Math.PI/180,gs={calm:{th:40*ji,dm:1,w:4},open:{th:46*ji,dm:1.1,w:4},forest:{th:34*ji,dm:.85,w:4},haven:{th:40*ji,dm:.95,w:4},fight:{th:44*ji,dm:1,w:4.5},boss:{th:52*ji,dm:1.1,w:3.2},talk:{th:28*ji,dm:.65,w:8},fly:{th:70*ji,dm:2,w:4}},Zf=2.5,bp={th:4*ji,dm:1.08},Ol=(n,e,t)=>n+(e-n)*t,jf=(n,e,t)=>n<e?e:n>t?t:n;function a3(n){if(n.calm)return Object.assign({zone:"calm"},gs.calm);let e;if(n.talk)e=Object.assign({zone:"talk"},gs.talk);else if(n.boss)e=Object.assign({zone:"boss"},gs.boss),e.dm=jf(n.boss.d/320,1.1,1.45);else if(n.foes&&n.foes.n>=3)e=Object.assign({zone:"fight"},gs.fight),e.dm=jf(n.foes.d/280,1,1.25);else if(n.haven)e=Object.assign({zone:"haven"},gs.haven);else{let t=jf(((n.dense||0)-.15)/.3,0,1),i=gs.open,s=gs.forest;e={zone:t>.5?"forest":"open",th:Ol(i.th,s.th,t),dm:Ol(i.dm,s.dm,t),w:4}}if(n.jump&&(e.th+=bp.th,e.dm*=bp.dm),n.fly>=0&&n.fly<Zf){let t=1-Math.pow(1-n.fly/Zf,3),i=gs.fly;e={zone:"fly",th:Ol(i.th,e.th,t),dm:Ol(i.dm,e.dm,t),w:30}}return e}function o3(n,e,t,i,s,r,a=0){let o=n[e]-(i-a*r),c=n[t]-a,h=Math.exp(-s*r),l=c+s*o;n[e]=i+(o+l*r)*h,n[t]=a+(c-s*l*r)*h}var qf=(n,e)=>(Math.sin(n*e)+Math.sin(n*e*1.71+1.3)*.6+Math.sin(n*e*2.93+4.1)*.3)/1.9,Yf={move:9,roll:1.5*ji};function c3(n,e,t){if(t||!(n>0))return{x:0,y:0,roll:0};let i=Math.min(1,n)**2;return{x:Yf.move*i*qf(e,31),y:Yf.move*i*qf(e+7,29),roll:Yf.roll*i*qf(e+3,23)}}var fa=(n,e,t)=>{let i=Math.imul(n*73856093^e*19349663^t*83492791,1540483477);return i^=i>>>13,i=Math.imul(i,668265261),((i^i>>>15)>>>0)/4294967296},Gs={max:6,cell:170,band:[10,300],top:[.04,.12],odds:.62};function Kf(n,e=1,t=Gs.max){if(!n||!n.persp)return[];let i=Fl(n,n.W/2,n.H+120,0),s=ca(n,i.x,i.y,0),r=s.k||n.s,a=n.W/r*.75+300,o=Gs.cell,c=[],h=Math.floor((i.x-a)/o),l=Math.ceil((i.x+a)/o),d=Math.floor((i.y-a)/o),m=Math.ceil((i.y+a)/o);for(let x=h;x<=l;x++)for(let b=d;b<=m;b++){if(fa(x,b,e)>Gs.odds)continue;let p=(x+.2+.6*fa(b,x,e+1))*o,y=(b+.2+.6*fa(x+7,b,e+2))*o,v=ca(n,p,y,0);if(v.y<n.H+Gs.band[0]||v.y>n.H+Gs.band[1]||v.x<-60||v.x>n.W+60||v.w<60)continue;let M=n.H*(1-(Gs.top[0]+(Gs.top[1]-Gs.top[0])*fa(x,b+3,e))),g=ca(n,p,y,100),w=(v.y-g.y)/100;w<=0||c.push({x:p,y,h:Math.min(900,(v.y-M)/w),r:fa(x+3,b+5,e),sx:v.x})}for(c.sort((x,b)=>x.sx-b.sx);c.length>t;)c.splice(Math.floor(fa(c.length,3,e)*c.length),1);return c}function l3(n){let e=new Array($a.length).fill(1),t=i=>{e[ll(cl(i))]=1.15};return[...n.canopy,...n.shrub,...n.grass,...n.flower,n.trunk,n.gnd,n.glow,n.water.deep,n.water.shallow].forEach(t),e}var da=4e3,vp=1;function h3(n,e,t,i,s=vp,r=da){return[2/t,0,0,-2*n/t,0,-2/i,2*s/i,2*e/i,0,-1/r,-.01/r,e/r,0,0,0,1]}function tM(n,e,t,i,s,r,a,o){return{x:r/2+(n-i)*o,y:a/2+(e-t*vp-s)*o}}function nM(n){gt.enabled=!1;let e=new qr({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});e.outputColorSpace=ts,e.setPixelRatio(1),e.shadowMap.enabled=!0,e.shadowMap.type=Oa;let t=new ns,i=new as;i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1;let s=e0(e),r=n0(t),a=i0(t),o=y0(t),c=b0(t,o),h=null,l=document.createElement("canvas");l.width=l.height=4;let d=new ai(l);d.minFilter=d.magFilter=Pt,d.colorSpace=_n,d.flipY=!1,d.generateMipmaps=!1;let m=new ci(1,1);{let I=m.index.array;for(let W=0;W<I.length;W+=3){let $=I[W+1];I[W+1]=I[W+2],I[W+2]=$}}let x=new Jt({map:d,transparent:!0,depthWrite:!1,blending:li,blendEquation:Sn,blendSrc:Kn,blendDst:wi,blendSrcAlpha:hi,blendDstAlpha:Vn}),b=[0,0],S=new ft(m,x);S.frustumCulled=!1,S.renderOrder=1,t.add(S);let p=null,y=null,v=Kr[0],M=null,g=null,w=!1,f=!1,u=new Qe;t.add(u);let _=Xf(u),A=Wf(u),E=new Map,T=new Map,R=new Qe;t.add(R);let L=new oi(1,1,1),C=new Ot({color:1714712,side:2}),D=new Ot({color:2241566,side:2}),F=new Ot({color:2768932,side:2}),O=new Ot({color:3824170,side:2}),z=new Ot({color:4876850,side:2}),N=new Ot({color:1840656,side:2}),B=[];for(let I=0;I<6;I++){let W=new Qe,$=new Qe,j=new Qe,Q=(se,_e,be,de,ae,Te,H,Be)=>{let Me=new ft(L,se);Me.position.set(_e,be,de),Me.scale.set(ae,Te,H),Me.frustumCulled=!1,Be.add(Me)},ce=new ft(L,N),ye=new Qe;ce.frustumCulled=!1,ce.scale.set(.1,.1,1),$.add(ce,ye);for(let se=0;se<26;se++){let _e=se*2.39+I,be=.44*Math.sqrt((se+.5)/26),de=(se*7+I*3)%5/5;Q([C,D,F][(se+I)%3],Math.cos(_e)*be,Math.sin(_e)*be,.12*(1-be/.44)-.06+.08*de,.1+.07*de,.1+.07*((se*3+I)%4)/4,.07+.04*((se+I)%3)/2,ye)}for(let se=0;se<14;se++){let _e=se*2.4+I,be=.1+.4*((se*37+I*11)%10)/10,de=.45+.55*((se*13+I)%7)/7,ae=new ft(L,se%3?O:z);ae.position.set(Math.cos(_e)*be,Math.sin(_e)*be,de/2),ae.scale.set(.035,.035,de),ae.rotation.set(Math.sin(_e)*.3,Math.cos(_e)*.3,0),ae.frustumCulled=!1,j.add(ae)}W.add($,j),W.visible=!1,R.add(W),B.push({g:W,br:$,gr:j,trunk:ce,crown:ye})}for(let I of[C,D,F,O,z])cr(I);let V=I=>{let W=(j,Q)=>ee.set(j).multiplyScalar(Q).getHex(),$=I.canopy||["#2a4a2a"];C.color.setHex(W($[0],.62)),D.color.setHex(W($[1]||$[0],.72)),F.color.setHex(W($[2]||$[0],.8)),N.color.setHex(W(I.trunk||"#3a2a1a",.7)),O.color.setHex(W(I.grass&&I.grass[0]||"#4a7a3a",.7)),z.color.setHex(W(I.grass&&I.grass[1]||"#5a8a42",.8))},K=()=>{g&&(!!g.userData.light!==f||g.userData.pixel===w)&&(t.remove(g),g.userData.dispose(),g=null),!g&&M&&(g=p0(M,v,f,!w),p=null,t.add(g)),u.visible=w},Z=new yt,G=new ke,ee=new ke,re=new ke,ge=(I,W,$)=>"#"+ee.set(I).lerp(re.set(W),$).getHexString(),ie=Math.PI/180,pe=new Set(["oak","pine","maple","willow","cypress","dead"]);function Se(I,W,$){let j=!!I,Q=W.cut||{},ce=W.wx||{},ye=W.night||0,se=W.hour===void 0?12:W.hour,_e=ce.rain||0,be=ce.snow||0,de=ce.gloom||0,ae=!!f;I&&$.cam.value.set(I.persp?1:0,ms,I.far||4e3,I.Dw||0),$.depthR.value=da;let Te=j&&!Q.fog?Math.min(.72,.16+.28*_e+.2*be+.14*de+.03*ye+(W.stage===8?.24:0)):0;Te&&(ee.set(v.sky).lerp(re.set("#8e99a8"),Math.min(1,_e+de*.6)).lerp(re.set("#e8eef6"),be*.5).lerp(re.set("#33405a"),ye*.6),$.fogCol.value.set(ee.r,ee.g,ee.b)),$.fog.value.set(Te,260,1400,0),$.dof.value.set(j&&!ae&&!Q.dof?1:0,180,320,3*(W.rw||W.W)/W.W);let H=se>=7&&se<17.5&&ye<.2,Be=j&&!ae&&!Q.shafts&&H&&pe.has(v.tree)?.075*(1-Math.min(1,de+_e*.8)):0;if(Be>0&&W.sun&&I){let Ie=W.sun.dir,Ge=Math.hypot(Ie[0],Ie[1])||1,k=-Ie[0]/Ge,P=-Ie[1]/Ge,J=k*I.R[0]+P*I.R[1],ve=k*I.U[0]+P*I.U[1],ue=Math.hypot(J,ve)||1;$.shaft.value.set(Be,J/ue,ve/ue,W.time||0)}else $.shaft.value.x=0;ee.set(v.sun),$.shaftCol.value.set(ee.r,ee.g*.96,ee.b*.84);let Me=Math.max(0,1-Math.abs(se-18.2)/1.3),je=Math.max(0,1-Math.abs(se-6)/1.1),we=[1,1,1],it=(Ie,Ge,k,P)=>{we[0]*=1+(Ie-1)*P,we[1]*=1+(Ge-1)*P,we[2]*=1+(k-1)*P};if(j&&(it(.95,.99,1.06,Math.min(1,_e+de*.5)),it(.99,1.01,1.05,be*.6),it(1.07,.98,.89,Me),it(1.04,.98,.95,je),it(.96,.99,1.05,ye)),$.grade2.value.set(we[0],we[1],we[2]),$.lift2.value.set(0,0,j?.006*ye:0),$.bloom.value=j&&!ae&&!Q.dof?.6:0,$.ray.value=!!W.ray&&!ae,W.ray&&!ae&&W.sun){let Ie=I?I.R:Nn,Ge=I?I.U:jt,k=W.sun.dir,P=k[0]*Ie[0]+k[1]*Ie[1]+k[2]*(Ie[2]||0),J=k[0]*Ge[0]+k[1]*Ge[1]+k[2]*(Ge[2]||0),ve=Math.hypot(P,J)||1;$.raySun.value.set(P/ve,J/ve,Math.max(0,1-ye))}}return{underCanvas:l,underCtx:l.getContext("2d"),overCanvas:s.overCanvas,overCtx:s.overCtx,post:s,vegKinds:df,setStage(I){for(let $ of[y,g])$&&(t.remove($),$.userData.dispose());g=null,M=I,v=I.story?Kr[[0,2,5][I.ci||0]||0]:gf(I.stage),G.set(I.edge),y=m0(I,v,1.2),y?t.add(y):y=null,o.setWeather(v.weather);let W=s.uniforms;return W.grade.value.set(...v.grade),W.lift.value.set(...v.lift),W.sat.value=v.sat,W.ink.value.set(...ee.set(v.ink).toArray()),s.setLut(l3(v)),V(v),K(),v},theme:()=>v,setVoxel(I,W){return w=!!I,W!==void 0&&(f=!!W),K(),w},voxInfo:()=>({on:w,light:f,blocks:g?g.userData.blocks:0,...g?g.userData.info():{}}),voxTop:I=>_.top(I),debug:()=>({scene:t,vox:g,light:r,heroRoot:u,renderer:e}),frame(I){let W=Math.round(I.W*I.dpr),$=Math.round(I.H*I.dpr);(n.width!==W||n.height!==$)&&e.setSize(W,$,!1);let j=!!(I.iso&&w&&g);s.size(j?I.rw:I.iw,j?I.rh:I.ih),(l.width!==I.iw||l.height!==I.ih)&&(l.width=I.iw,l.height=I.ih),(l.width!==b[0]||l.height!==b[1])&&(b[0]=l.width,b[1]=l.height,d.dispose());let Q=j?I.cam:null;Z.set(...Q?Of(Q,da):j?hp(I.cx,I.cy,I.W,I.H,I.s,da):h3(I.cx,I.cy,I.vw,I.vh)),i.projectionMatrix.copy(Z),i.projectionMatrixInverse.copy(Z).invert();let ce=h===null?0:Math.min(.1,Math.max(0,(I.time||0)-h));h=I.time||0;let ye=c.update(ce,I);o.update(ce,I);let se=(g&&g.userData.glows||[]).filter(de=>Math.abs(de.x-I.cx)<I.vw*.7&&Math.abs(de.y-I.cy)<I.vh*.7).map(de=>({x:de.x,y:de.y,z:de.z,col:de.col,r:120,i:.25+.5*(I.night||0)}));r.update({cx:I.cx,cy:I.cy,vw:I.vw,vh:I.vh,sun:{dir:I.sun.dir,col:ge(I.sun.col,v.sun,.35),i:I.sun.i},amb:{sky:ge(I.amb.sky,v.sky,.25),ground:ge(I.amb.ground,v.gnd,.5),i:I.amb.i},lights:I.lights.concat(se,ye)});{let de=j&&I.push||[],ae=qt.push.value;for(let Te=0;Te<8;Te++){let H=de[Te];H?ae[Te].set(H[0],H[1],H[2],H[3]):ae[Te].w=0}}let _e=I.wx||{};qt.time.value=I.time||0,qt.snow.value=_e.snow||0,qt.wet.value=_e.wet||0,qt.rain.value=_e.rain||0,qt.wind.value=I.reduced?.1:_e.wind===void 0?.3:_e.wind;{let de=_e.dir===void 0?1:_e.dir,ae=Math.SQRT1_2;j?qt.wdir.value.set(-ae*de,ae*de):qt.wdir.value.set(-de,0)}y&&y.userData.update(I.time||0,(I.dayLight===void 0?1:I.dayLight)*(1-.22*(_e.gloom||0)),j);{let de=g,ae=(j?"v":"p")+Math.round(I.vw/40)+(Q&&Q.persp?"f"+Math.round(Q.th*20):"");de&&de.userData.update&&(!p||p.S!==de||p.key!==ae||Math.hypot(p.x-I.cx,p.y-I.cy)>90)&&(p={S:de,key:ae,x:I.cx,y:I.cy},de.userData.update(Q?(Te,H)=>zf(Q,Te,H,160*I.s):j?(Te,H)=>Ff(Te,H,I.cx,I.cy,I.W,I.H,I.s,160*I.s):(Te,H)=>Math.abs(Te-I.cx)<I.vw/2+170&&H>I.cy-I.vh/2-130&&H<I.cy+I.vh/2+210))}S.position.set(I.cx,I.cy,2),S.scale.set(I.vw,I.vh,1),S.updateMatrix(),d.needsUpdate=!0,g&&g.userData.tide(I.tide||0),j||(Ai.on.value=0);{let de=qt.wade.value,ae=I.heroes||[],Te=I.time||0,H=0;for(let Be of ae){let Me=dn.wet(Be.x,Be.y),je=Be.key||Be,we=E.get(je);if(E.set(je,Me),we!==void 0&&we!==Me&&o&&!I.reduced&&o.burst(Be.x,Be.y,dn.water+1,["#e8f4f8",v.water.hi,v.water.foam],{n:16,power:1,up:70,life:.5,size:2,glow:!1}),Me&&H<8){we===!1&&T.set(je,Te);let it=T.get(je),Ie=it===void 0?0:Math.max(0,1-(Te-it)/.8);de[H++].set(Be.x,Be.y,Be.moving?1:.55,Ie)}}for(;H<8;H++)de[H].z=0}j&&(pn.off=!!I.still,_.update(I.heroes||[],I.time||0),_.xray(I.xray!==!1),A.update(I.blocks||[]),Ai.on.value=I.fade===!1?0:1,Q&&(Ai.se.value=Math.sin(Q.th),Ai.ce.value=Math.cos(Q.th)),I.hero?Ai.hero.value.set(I.hero.x,I.hero.y):Ai.hero.value.set(-1e6,-1e6)),a.begin(I.cy,da,I.cardLight,Q?{cx:Q.cx,cy:Q.cy,R:Q.R0,V:Q.V,depth:(de,ae)=>kf(Q,de,ae,0),pz:Q.persp?[1,(Q.far+ms)/(Q.far-ms),-2*Q.far*ms/(Q.far-ms),Q.Dw]:null}:j?{cx:I.cx,cy:I.cy,R:Nn,V:fp,depth:Uf}:null);for(let de of I.cards)a.add(de.canvas,de.q,de.footY,de.dynamic,de.sink);a.end();let be=s.uniforms;be.tint.value.set(I.tint[0],I.tint[1],I.tint[2],I.tint[3]),be.edge.value=14*.5/da,I.opts&&(be.usePal.value=I.opts.pal?1:0,be.useInk.value=I.opts.ink?1:0,be.useDither.value=I.opts.dither?1:0),be.charInk.value=j&&I.outline!==!1?Math.max(1,Math.round(I.rw/I.W*1.2)):0,be.dark.value=j&&I.dark||0;{let de=j&&I.lamp;be.lampOn.value=de?de.on:0,de&&(be.lamp.value.set(de.u,de.v,de.ax,de.ay),be.lampS.value.set(de.sx,de.sy))}Se(Q,I,be);{let de=Q&&Q.persp&&I.fg?Kf(Q,I.fgSeed||1):[];for(let ae=0;ae<B.length;ae++){let Te=B[ae],H=de[ae];if(Te.g.visible=!!H,!H)continue;let Be=I.fg==="branch",Me=Be?85+45*H.r:90+50*H.r,je=qt.wdir.value,we=qt.wind.value,it=I.time||0,Ie=we*(.02+.018*Math.sin(it*(1.2+we)+ae*1.7))+.006*Math.sin(it*1.9+ae);Te.br.visible=Be,Te.gr.visible=!Be,Te.g.position.set(H.x,H.y,0),Te.g.rotation.set(-je.y*Ie,je.x*Ie,H.r*6.283),Be?(Te.g.scale.set(Me,Me,Me),Te.trunk.scale.z=H.h/Me,Te.trunk.position.z=H.h/Me/2,Te.crown.position.z=H.h/Me):Te.g.scale.set(Me,Me,H.h)}}e.setRenderTarget(s.rt),e.setClearColor(G,1),e.clear(),e.render(t,i),s.render()},stats:()=>o.counts(),dispose(){L.dispose(),C.dispose(),D.dispose(),F.dispose(),O.dispose(),z.dispose(),N.dispose();for(let I of[y,g])I&&I.userData.dispose();_.dispose(),A.dispose(),o.dispose(),c.dispose(),s.dispose(),r.dispose(),a.dispose(),m.dispose(),x.dispose(),d.dispose(),e.dispose()}}}export{py as BOSS_BLOCKS,Zf as CAM_FLY,dp as CAM_FOV,gs as CAM_ZONES,$a as DAYRIM64,da as DEPTH_R,l4 as EXTRA_KINDS,dn as GROUND,yr as HOUSE,Nf as ISO_ELEV,Nn as ISO_R,my as ISO_TURN,jt as ISO_U,vp as SHEAR,Kr as STAGE_THEMES,F4 as THEME_KEYS,h4 as TREE_KINDS,df as VEG_KINDS,x0 as WEATHER,hl as buildLut,wy as camArea,Bf as camCorners,kf as camDepth,vy as camFit,Kf as camForeground,zf as camInView,Of as camMatrix,ca as camProject,c3 as camShake,My as camSpan,o3 as camSpring,Fl as camUnproject,a3 as camZone,r3 as createPreview,nM as createWorld,Uf as isoDepth,Ff as isoInView,xy as isoProject,gy as isoScale,_y as isoSpan,yy as isoUnproject,Qx as lutLookup,ll as nearest,h3 as obliqueMatrix,tM as project,pf as scatterExtras,gf as themeFor,l3 as themeWeights};
