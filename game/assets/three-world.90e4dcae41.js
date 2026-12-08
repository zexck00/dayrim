var Bu=0,Rc=1,zu=2;var ea=0,na=1,ku=2,hr=3,es=0,_n=1,ui=2,Ts=0,ur=1,Cc=2,Ic=3,Lc=4,kn=5;var rn=100,Gu=101,Vu=102,Hu=103,Wu=104,Gn=200,Sn=201,Xu=202,qu=203,In=204,Jn=205,Yu=206,Zu=207,Ku=208,$u=209,ju=210,Qu=211,Ju=212,tf=213,ef=214,Ja=0,to=1,eo=2,nr=3,no=4,io=5,ir=6,so=7,Io=0,nf=1,sf=2,fi=0,Pc=1,Dc=2,Nc=3,Uc=4,Fc=5,Oc=6,Bc=7;var zc=300,Rs=301,fr=302,Lo=303,Po=304,ro=1e3,Un=1001,ao=1002,Me=1003,rf=1004;var ia=1005;var ze=1006,Do=1007;var ti=1008;var He=1009,kc=1010,Gc=1011,dr=1012,No=1013,Ln=1014,Vn=1015,ei=1016,Uo=1017,Fo=1018,Cs=1020,Vc=35902,Hc=35899,Wc=1021,Xc=1022,Pn=1023,Ci=1026,Fi=1027,Is=1028,Oo=1029,ns=1030,Bo=1031;var zo=1033,sa=33776,ra=33777,aa=33778,oa=33779,ko=35840,Go=35841,Vo=35842,Ho=35843,Wo=36196,Xo=37492,qo=37496,Yo=37488,Zo=37489,la=37490,Ko=37491,$o=37808,jo=37809,Qo=37810,Jo=37811,tl=37812,el=37813,nl=37814,il=37815,sl=37816,rl=37817,al=37818,ol=37819,ll=37820,cl=37821,hl=36492,ul=36494,fl=36495,dl=36283,pl=36284,ca=36285,ml=36286;var zr=2300,oo=2301,ja=2302,yc=2303,vc=2400,Mc=2401,bc=2402;var af=3200;var gl=0,of=1,Qe="",Tn="srgb",Ii="srgb-linear",kr="linear",ve="srgb";var Qa=7680;var lf=519,cf=512,hf=513,uf=514,qc=515,ff=516,df=517,Yc=518,Zc=519,pf=35044;var Kc="300 es",Fn=2e3,sr=2001;function x0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function _0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Gr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mf(){let n=Gr("canvas");return n.style.display="block",n}var uu={},rr=null;function $c(...n){let t="THREE."+n.shift();rr?rr("log",t,...n):console.log(t,...n)}function gf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qt(...n){n=gf(n);let t="THREE."+n.shift();if(rr)rr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Jt(...n){n=gf(n);let t="THREE."+n.shift();if(rr)rr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Br(...n){let t=n.join(" ");t in uu||(uu[t]=!0,Qt(...n))}function xf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var _f={[Ja]:Ja,[eo]:ir,[no]:no,[nr]:io,[to]:to,[ir]:eo,[so]:so,[io]:nr},ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jl=Math.PI/180,lo=180/Math.PI;function ha(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function y0(n,t){return(n%t+t)%t}function Ql(n,t,e){return(1-e)*n+e*t}function yf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function jc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function v0(n,t){if(t.constructor===Float32Array)return n;let e=jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function M0(n,t){if(t.constructor===Float32Array)return n;let e=jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var nh=class nh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};nh.prototype.isVector2=!0;var te=nh,Te=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],d=r[a+1],_=r[a+2],b=r[a+3];if(h!==b||l!==f||c!==d||u!==_){let m=l*f+c*d+u*_+h*b;m<0&&(f=-f,d=-d,_=-_,b=-b,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);g=Math.sin(g*y)/S,o=Math.sin(o*y)/S,l=l*g+f*o,c=c*g+d*o,u=u*g+_*o,h=h*g+b*o}else{l=l*g+f*o,c=c*g+d*o,u=u*g+_*o,h=h*g+b*o;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],f=r[a+1],d=r[a+2],_=r[a+3];return t[e]=o*_+u*h+l*d-c*f,t[e+1]=l*_+u*f+c*h-o*d,t[e+2]=c*_+u*d+o*f-l*h,t[e+3]=u*_-o*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),f=l(i/2),d=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h-f*d*_;break;case"YXZ":this._x=f*u*h+c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h+f*d*_;break;case"ZXY":this._x=f*u*h-c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h-f*d*_;break;case"ZYX":this._x=f*u*h-c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h+f*d*_;break;case"YZX":this._x=f*u*h+c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h-f*d*_;break;case"XZY":this._x=f*u*h-c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h+f*d*_;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ih=class ih{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Jl.copy(this).projectOnVector(t),this.sub(Jl)}reflect(t){return this.sub(Jl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ih.prototype.isVector3=!0;var H=ih,Jl=new H,fu=new Te,sh=class sh{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],_=i[8],b=s[0],m=s[3],g=s[6],y=s[1],S=s[4],M=s[7],w=s[2],x=s[5],p=s[8];return r[0]=a*b+o*y+l*w,r[3]=a*m+o*S+l*x,r[6]=a*g+o*M+l*p,r[1]=c*b+u*y+h*w,r[4]=c*m+u*S+h*x,r[7]=c*g+u*M+h*p,r[2]=f*b+d*y+_*w,r[5]=f*m+d*S+_*x,r[8]=f*g+d*M+_*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,_=e*h+i*f+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return t[0]=h*b,t[1]=(s*c-u*i)*b,t[2]=(o*i-s*a)*b,t[3]=f*b,t[4]=(u*e-s*l)*b,t[5]=(s*r-o*e)*b,t[6]=d*b,t[7]=(i*l-c*e)*b,t[8]=(a*e-i*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Br("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tc.makeScale(t,e)),this}rotate(t){return Br("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tc.makeRotation(-t)),this}translate(t,e){return Br("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};sh.prototype.isMatrix3=!0;var ee=sh,tc=new ee,du=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function b0(){let n={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qe?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ii]:{primaries:t,whitePoint:i,transfer:kr,toXYZ:du,fromXYZ:pu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:du,fromXYZ:pu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),n}var ae=b0();function Ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gs,co=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Gs===void 0&&(Gs=Gr("canvas")),Gs.width=t.width,Gs.height=t.height;let s=Gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Gs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ri(e[i]/255)*255):e[i]=Ri(e[i]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},S0=0,ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=ha(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ec(s[a].image)):r.push(ec(s[a]))}else r=ec(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ec(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?co.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var w0=0,nc=new H,mn=class n extends ci{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Un,s=Un,r=ze,a=ti,o=Pn,l=He,c=n.DEFAULT_ANISOTROPY,u=Qe){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=ha(),this.name="",this.source=new ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nc).x}get height(){return this.source.getSize(nc).y}get depth(){return this.source.getSize(nc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ro:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ro:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=zc;mn.DEFAULT_ANISOTROPY=1;var rh=class rh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],_=l[9],b=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-b)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+b)<.1&&Math.abs(_+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(d+1)/2,w=(g+1)/2,x=(u+f)/4,p=(h+b)/4,v=(_+m)/4;return S>M&&S>w?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=x/i,r=p/i):M>w?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=x/s,r=v/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=p/r,s=v/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-_)*(m-_)+(h-b)*(h-b)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(h-b)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};rh.prototype.isVector4=!0;var pe=rh,ho=class extends ci{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ar(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends ho{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Vr=class extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var uo=class extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Co=class Co{constructor(t,e,i,s,r,a,o,l,c,u,h,f,d,_,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,h,f,d,_,b,m)}set(t,e,i,s,r,a,o,l,c,u,h,f,d,_,b,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=_,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Co().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),a=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=a*u,d=a*h,_=o*u,b=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+_*c,e[5]=f-b*c,e[9]=-o*l,e[2]=b-f*c,e[6]=_+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,_=c*u,b=c*h;e[0]=f+b*o,e[4]=_*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-_,e[6]=b+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,_=c*u,b=c*h;e[0]=f-b*o,e[4]=-a*h,e[8]=_+d*o,e[1]=d+_*o,e[5]=a*u,e[9]=b-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,d=a*h,_=o*u,b=o*h;e[0]=l*u,e[4]=_*c-d,e[8]=f*c+b,e[1]=l*h,e[5]=b*c+f,e[9]=d*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,_=o*l,b=o*c;e[0]=l*u,e[4]=b-f*h,e[8]=_*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+_,e[10]=f-b*h}else if(t.order==="XZY"){let f=a*l,d=a*c,_=o*l,b=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+b,e[5]=a*u,e[9]=d*h-_,e[2]=_*h-d,e[6]=o*u,e[10]=b*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(A0,t,E0)}lookAt(t,e,i){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Xi.crossVectors(i,An),Xi.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Xi.crossVectors(i,An)),Xi.normalize(),Ra.crossVectors(An,Xi),s[0]=Xi.x,s[4]=Ra.x,s[8]=An.x,s[1]=Xi.y,s[5]=Ra.y,s[9]=An.y,s[2]=Xi.z,s[6]=Ra.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],_=i[2],b=i[6],m=i[10],g=i[14],y=i[3],S=i[7],M=i[11],w=i[15],x=s[0],p=s[4],v=s[8],A=s[12],E=s[1],T=s[5],I=s[9],U=s[13],L=s[2],D=s[6],W=s[10],z=s[14],X=s[3],O=s[7],Z=s[11],tt=s[15];return r[0]=a*x+o*E+l*L+c*X,r[4]=a*p+o*T+l*D+c*O,r[8]=a*v+o*I+l*W+c*Z,r[12]=a*A+o*U+l*z+c*tt,r[1]=u*x+h*E+f*L+d*X,r[5]=u*p+h*T+f*D+d*O,r[9]=u*v+h*I+f*W+d*Z,r[13]=u*A+h*U+f*z+d*tt,r[2]=_*x+b*E+m*L+g*X,r[6]=_*p+b*T+m*D+g*O,r[10]=_*v+b*I+m*W+g*Z,r[14]=_*A+b*U+m*z+g*tt,r[3]=y*x+S*E+M*L+w*X,r[7]=y*p+S*T+M*D+w*O,r[11]=y*v+S*I+M*W+w*Z,r[15]=y*A+S*U+M*z+w*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],_=t[3],b=t[7],m=t[11],g=t[15],y=l*d-c*f,S=o*d-c*h,M=o*f-l*h,w=a*d-c*u,x=a*f-l*u,p=a*h-o*u;return e*(b*y-m*S+g*M)-i*(_*y-m*w+g*x)+s*(_*S-b*w+g*p)-r*(_*M-b*x+m*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],_=t[12],b=t[13],m=t[14],g=t[15],y=e*o-i*a,S=e*l-s*a,M=e*c-r*a,w=i*l-s*o,x=i*c-r*o,p=s*c-r*l,v=u*b-h*_,A=u*m-f*_,E=u*g-d*_,T=h*m-f*b,I=h*g-d*b,U=f*g-d*m,L=y*U-S*I+M*T+w*E-x*A+p*v;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/L;return t[0]=(o*U-l*I+c*T)*D,t[1]=(s*I-i*U-r*T)*D,t[2]=(b*p-m*x+g*w)*D,t[3]=(f*x-h*p-d*w)*D,t[4]=(l*E-a*U-c*A)*D,t[5]=(e*U-s*E+r*A)*D,t[6]=(m*M-_*p-g*S)*D,t[7]=(u*p-f*M+d*S)*D,t[8]=(a*I-o*E+c*v)*D,t[9]=(i*E-e*I-r*v)*D,t[10]=(_*x-b*M+g*y)*D,t[11]=(h*M-u*x-d*y)*D,t[12]=(o*A-a*T-l*v)*D,t[13]=(e*T-i*A+s*v)*D,t[14]=(b*S-_*w-m*y)*D,t[15]=(u*w-h*S+f*y)*D,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,_=r*h,b=a*u,m=a*h,g=o*h,y=l*c,S=l*u,M=l*h,w=i.x,x=i.y,p=i.z;return s[0]=(1-(b+g))*w,s[1]=(d+M)*w,s[2]=(_-S)*w,s[3]=0,s[4]=(d-M)*x,s[5]=(1-(f+g))*x,s[6]=(m+y)*x,s[7]=0,s[8]=(_+S)*p,s[9]=(m-y)*p,s[10]=(1-(f+b))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Vs.set(s[0],s[1],s[2]).length(),o=Vs.set(s[4],s[5],s[6]).length(),l=Vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yn.copy(this);let c=1/a,u=1/o,h=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=h,Yn.elements[9]*=h,Yn.elements[10]*=h,e.setFromRotationMatrix(Yn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Fn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),_,b;if(l)_=r/(a-r),b=a*r/(a-r);else if(o===Fn)_=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===sr)_=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Fn,l=!1){let c=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),_,b;if(l)_=1/(a-r),b=a/(a-r);else if(o===Fn)_=-2/(a-r),b=-(a+r)/(a-r);else if(o===sr)_=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Co.prototype.isMatrix4=!0;var me=Co,Vs=new H,Yn=new me,A0=new H(0,0,0),E0=new H(1,1,1),Xi=new H,Ra=new H,An=new H,mu=new me,gu=new Te,xn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return mu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gu.setFromEuler(this),this.setFromQuaternion(gu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},T0=0,xu=new H,Hs=new Te,Si=new me,Ca=new H,Pr=new H,R0=new H,C0=new Te,_u=new H(1,0,0),yu=new H(0,1,0),vu=new H(0,0,1),Mu={type:"added"},I0={type:"removed"},Ws={type:"childadded",child:null},ic={type:"childremoved",child:null},Re=class n extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=ha(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new xn,i=new Te,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new ee}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(_u,t)}rotateY(t){return this.rotateOnAxis(yu,t)}rotateZ(t){return this.rotateOnAxis(vu,t)}translateOnAxis(t,e){return xu.copy(t).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_u,t)}translateY(t){return this.translateOnAxis(yu,t)}translateZ(t){return this.translateOnAxis(vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ca.copy(t):Ca.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Pr,Ca,this.up):Si.lookAt(Ca,Pr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Si),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(I0),ic.child=t,this.dispatchEvent(ic),ic.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,R0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,C0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),_=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Re.DEFAULT_UP=new H(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kt=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},L0={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,i),g=this._getHandJoint(c,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,_=.005;c.inputState.pinching&&f>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(L0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Kt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function sc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=y0(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=sc(a,r,t+1/3),this.g=sc(a,r,t),this.b=sc(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Tn){function i(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){let i=vf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return ae.workingToColorSpace(un.copy(this),t),Math.round(de(un.r*255,0,255))*65536+Math.round(de(un.g*255,0,255))*256+Math.round(de(un.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(un.copy(this),e);let i=un.r,s=un.g,r=un.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=Tn){ae.workingToColorSpace(un.copy(this),t);let e=un.r,i=un.g,s=un.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(Ia);let i=Ql(qi.h,Ia.h,e),s=Ql(qi.s,Ia.s,e),r=Ql(qi.l,Ia.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Ft;Ft.NAMES=vf;var Li=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zn=new H,wi=new H,rc=new H,Ai=new H,Xs=new H,qs=new H,bu=new H,ac=new H,oc=new H,lc=new H,cc=new pe,hc=new pe,uc=new pe,$i=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Zn.subVectors(t,e),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Zn.subVectors(s,e),wi.subVectors(i,e),rc.subVectors(t,e);let a=Zn.dot(Zn),o=Zn.dot(wi),l=Zn.dot(rc),c=wi.dot(wi),u=wi.dot(rc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,_=(a*u-o*l)*f;return r.set(1-d-_,_,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return cc.setScalar(0),hc.setScalar(0),uc.setScalar(0),cc.fromBufferAttribute(t,e),hc.fromBufferAttribute(t,i),uc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(cc,r.x),a.addScaledVector(hc,r.y),a.addScaledVector(uc,r.z),a}static isFrontFacing(t,e,i,s){return Zn.subVectors(i,e),wi.subVectors(t,e),Zn.cross(wi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Zn.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Xs.subVectors(s,i),qs.subVectors(r,i),ac.subVectors(t,i);let l=Xs.dot(ac),c=qs.dot(ac);if(l<=0&&c<=0)return e.copy(i);oc.subVectors(t,s);let u=Xs.dot(oc),h=qs.dot(oc);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(Xs,a);lc.subVectors(t,r);let d=Xs.dot(lc),_=qs.dot(lc);if(_>=0&&d<=_)return e.copy(r);let b=d*c-l*_;if(b<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(i).addScaledVector(qs,o);let m=u*_-d*h;if(m<=0&&h-u>=0&&d-_>=0)return bu.subVectors(r,s),o=(h-u)/(h-u+(d-_)),e.copy(s).addScaledVector(bu,o);let g=1/(m+b+f);return a=b*g,o=f*g,e.copy(i).addScaledVector(Xs,a).addScaledVector(qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},On=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),La.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),La.copy(i.boundingBox)),La.applyMatrix4(t.matrixWorld),this.union(La)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Dr),Pa.subVectors(this.max,Dr),Ys.subVectors(t.a,Dr),Zs.subVectors(t.b,Dr),Ks.subVectors(t.c,Dr),Yi.subVectors(Zs,Ys),Zi.subVectors(Ks,Zs),ps.subVectors(Ys,Ks);let e=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-ps.z,ps.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,ps.z,0,-ps.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-ps.y,ps.x,0];return!fc(e,Ys,Zs,Ks,Pa)||(e=[1,0,0,0,1,0,0,0,1],!fc(e,Ys,Zs,Ks,Pa))?!1:(Da.crossVectors(Yi,Zi),e=[Da.x,Da.y,Da.z],fc(e,Ys,Zs,Ks,Pa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ei=[new H,new H,new H,new H,new H,new H,new H,new H],Kn=new H,La=new On,Ys=new H,Zs=new H,Ks=new H,Yi=new H,Zi=new H,ps=new H,Dr=new H,Pa=new H,Da=new H,ms=new H;function fc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ms.fromArray(n,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),u=i.dot(ms);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Be=new H,Na=new te,P0=0,sn=class extends ci{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:P0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=pf,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=t!==void 0?jc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Na.fromBufferAttribute(this,e),Na.applyMatrix3(t),this.setXY(e,Na.x,Na.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):v0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):M0(t,this.array)}};var Wr=class extends sn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var _s=class extends sn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var $t=class extends sn{constructor(t,e,i){super(new Float32Array(t),e,i)}},D0=new On,Nr=new H,dc=new H,Pi=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):D0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Nr.subVectors(t,this.center);let e=Nr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Nr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Nr.copy(t.center).add(dc)),this.expandByPoint(Nr.copy(t.center).sub(dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},N0=0,Nn=new me,pc=new Re,$s=new H,En=new On,Ur=new On,je=new H,be=class n extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=ha(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(x0(t)?_s:Wr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,i){return Nn.makeTranslation(t,e,i),this.applyMatrix4(Nn),this}scale(t,e,i){return Nn.makeScale(t,e,i),this.applyMatrix4(Nn),this}lookAt(t){return pc.lookAt(t),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ur.setFromBufferAttribute(o),this.morphTargetsRelative?(je.addVectors(En.min,Ur.min),En.expandByPoint(je),je.addVectors(En.max,Ur.max),En.expandByPoint(je)):(En.expandByPoint(Ur.min),En.expandByPoint(Ur.max))}En.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(je));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)je.fromBufferAttribute(o,c),l&&($s.fromBufferAttribute(t,c),je.add($s)),s=Math.max(s,i.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new sn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new H,l[A]=new H;let u=new H,h=new H,f=new H,d=new te,_=new te,b=new te,m=new H,g=new H;function y(A,E,T){c[A]=c[E]=c[T]=1,u.fromBufferAttribute(i,A),h.fromBufferAttribute(i,E),f.fromBufferAttribute(i,T),d.fromBufferAttribute(r,A),_.fromBufferAttribute(r,E),b.fromBufferAttribute(r,T),h.sub(u),f.sub(u),_.sub(d),b.sub(d);let I=1/(_.x*b.y-b.x*_.y);isFinite(I)&&(m.copy(h).multiplyScalar(b.y).addScaledVector(f,-_.y).multiplyScalar(I),g.copy(f).multiplyScalar(_.x).addScaledVector(h,-b.x).multiplyScalar(I),o[A].add(m),o[E].add(m),o[T].add(m),l[A].add(g),l[E].add(g),l[T].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,E=S.length;A<E;++A){let T=S[A],I=T.start,U=T.count;for(let L=I,D=I+U;L<D;L+=3)y(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new H,w=new H,x=new H,p=new H;function v(A){x.fromBufferAttribute(s,A),p.copy(x);let E=o[A];M.copy(E),M.sub(x.multiplyScalar(x.dot(E))).normalize(),w.crossVectors(p,E);let I=w.dot(l[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,I)}for(let A=0,E=i.count;A<E;++A)c[A]&&v(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,u=new H,h=new H;if(t)for(let f=0,d=t.count;f<d;f+=3){let _=t.getX(f+0),b=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,_=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*u;for(let g=0;g<u;g++)f[_++]=c[d++]}return new sn(f,u,h)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mc=new H,U0=new H,F0=new ee,$n=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=mc.subVectors(i,e).cross(U0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(mc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||F0.getNormalMatrix(t),s=this.coplanarPoint(mc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},O0=0,Di=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=ha(),this.name="",this.type="Material",this.blending=ur,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=In,this.blendDst=Jn,this.blendEquation=rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qa,this.stencilZFail=Qa,this.stencilZPass=Qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new $n().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new te().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ti=new H,gc=new H,Ua=new H,Fa=new H,Xr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){gc.copy(t).add(e).multiplyScalar(.5),Ua.copy(e).sub(t).normalize(),Fa.copy(this.origin).sub(gc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ua),o=Fa.dot(this.direction),l=-Fa.dot(Ua),c=Fa.lengthSq(),u=Math.abs(1-a*a),h,f,d,_;if(u>0)if(h=a*l-o,f=a*o-l,_=r*u,h>=0)if(f>=-_)if(f<=_){let b=1/u;h*=b,f*=b,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-_?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=_?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(gc).addScaledVector(Ua,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ti.subVectors(t.center,this.origin);let i=Ti.dot(this.direction),s=Ti.dot(Ti)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,f=t.y-a.y,d=t.z-a.z,_=e.x-a.x,b=e.y-a.y,m=e.z-a.z,g=i.x-a.x,y=i.y-a.y,S=i.z-a.z,M=Math.abs(l),w=Math.abs(c),x=Math.abs(u),p,v,A,E,T,I,U,L,D,W,z,X;if(M>=w&&M>=x?(A=l,I=h,D=_,X=g,l>=0?(p=c,v=u,E=f,T=d,U=b,L=m,W=y,z=S):(p=u,v=c,E=d,T=f,U=m,L=b,W=S,z=y)):w>=x?(A=c,I=f,D=b,X=y,c>=0?(p=u,v=l,E=d,T=h,U=m,L=_,W=S,z=g):(p=l,v=u,E=h,T=d,U=_,L=m,W=g,z=S)):(A=u,I=d,D=m,X=S,u>=0?(p=l,v=c,E=h,T=f,U=_,L=b,W=g,z=y):(p=c,v=l,E=f,T=h,U=b,L=_,W=y,z=g)),A===0)return null;let O=p/A,Z=v/A,tt=1/A,dt=E-O*I,pt=T-Z*I,q=U-O*D,xt=L-Z*D,Et=W-O*X,Bt=z-Z*X,F=Et*xt-Bt*q,gt=dt*Bt-pt*Et,Ht=q*pt-xt*dt;if(s){if(F<0||gt<0||Ht<0)return null}else if((F<0||gt<0||Ht<0)&&(F>0||gt>0||Ht>0))return null;let N=F+gt+Ht;if(N===0)return null;let V=tt*(F*I+gt*D+Ht*X);return(N>0?V<0:V>0)?null:this.at(V/N,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Su=new me,gs=new Xr,Oa=new Pi,wu=new H,Ba=new H,za=new H,ka=new H,xc=new H,Ga=new H,Au=new H,Va=new H,oe=class extends Re{constructor(t=new be,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ga.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(xc.fromBufferAttribute(h,t),a?Ga.addScaledVector(xc,u):Ga.addScaledVector(xc.sub(e),u))}e.add(Ga)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oa.copy(i.boundingSphere),Oa.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(Oa.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Oa,wu)===null||gs.origin.distanceToSquared(wu)>(t.far-t.near)**2))&&(Su.copy(r).invert(),gs.copy(t.ray).applyMatrix4(Su),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,b=f.length;_<b;_++){let m=f[_],g=a[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,w=S;M<w;M+=3){let x=o.getX(M),p=o.getX(M+1),v=o.getX(M+2);s=Ha(this,g,t,i,c,u,h,x,p,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let m=_,g=b;m<g;m+=3){let y=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);s=Ha(this,a,t,i,c,u,h,y,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,b=f.length;_<b;_++){let m=f[_],g=a[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,w=S;M<w;M+=3){let x=M,p=M+1,v=M+2;s=Ha(this,g,t,i,c,u,h,x,p,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let m=_,g=b;m<g;m+=3){let y=m,S=m+1,M=m+2;s=Ha(this,a,t,i,c,u,h,y,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function B0(n,t,e,i,s,r,a,o){let l;if(t.side===_n?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===es,o),l===null)return null;Va.copy(o),Va.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Va);return c<e.near||c>e.far?null:{distance:c,point:Va.clone(),object:n}}function Ha(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Ba),n.getVertexPosition(l,za),n.getVertexPosition(c,ka);let u=B0(n,t,e,i,Ba,za,ka,Au);if(u){let h=new H;$i.getBarycoord(Au,Ba,za,ka,h),s&&(u.uv=$i.getInterpolatedAttribute(s,o,l,c,h,new te)),r&&(u.uv1=$i.getInterpolatedAttribute(r,o,l,c,h,new te)),a&&(u.normal=$i.getInterpolatedAttribute(a,o,l,c,h,new H),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new H,materialIndex:0};$i.getNormal(Ba,za,ka,f.normal),u.face=f,u.barycoord=h}return u}var hi=class extends mn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Me,u=Me,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qr=class extends sn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new me,Eu=new me,Wa=[],Tu=new On,z0=new me,Fr=new oe,Or=new Pi,Bn=class extends oe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,z0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new On),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),Tu.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(Tu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),Or.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(i),t.ray.intersectsSphere(Or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),Eu.multiplyMatrices(i,js),Fr.matrixWorld=Eu,Fr.raycast(t,Wa);for(let a=0,o=Wa.length;a<o;a++){let l=Wa[a];l.instanceId=r,l.object=this,e.push(l)}Wa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new hi(new Float32Array(s*this.count),s,this.count,Is,Vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xs=new Pi,k0=new te(.5,.5),Xa=new H,ji=class{constructor(t=new $n,e=new $n,i=new $n,s=new $n,r=new $n,a=new $n){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Fn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],_=r[8],b=r[9],m=r[10],g=r[11],y=r[12],S=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,d-u,g-_,w-y).normalize(),s[1].setComponents(c+a,d+u,g+_,w+y).normalize(),s[2].setComponents(c+o,d+h,g+b,w+S).normalize(),s[3].setComponents(c-o,d-h,g-b,w-S).normalize(),i)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,g-m,w-M).normalize();else if(s[4].setComponents(c-l,d-f,g-m,w-M).normalize(),e===Fn)s[5].setComponents(c+l,d+f,g+m,w+M).normalize();else if(e===sr)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=k0.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Xa.x=s.normal.x>0?t.max.x:t.min.x,Xa.y=s.normal.y>0?t.max.y:t.min.y,Xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ru=new me,fo=class n{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ru.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ji),i[s].setFromProjectionMatrix(Ru,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ji),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var po=class extends Di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cu=new me,Sc=new Xr,qa=new Pi,Ya=new H,ys=class extends Re{constructor(t=new be,e=new po){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(s),qa.radius+=r,t.ray.intersectsSphere(qa)===!1)return;Cu.copy(s).invert(),Sc.copy(t.ray).applyMatrix4(Cu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let _=f,b=d;_<b;_++){let m=c.getX(_);Ya.fromBufferAttribute(h,m),Iu(Ya,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let _=f,b=d;_<b;_++)Ya.fromBufferAttribute(h,_),Iu(Ya,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Iu(n,t,e,i,s,r,a){let o=Sc.distanceSqToPoint(n);if(o<e){let l=new H;Sc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Yr=class extends mn{constructor(t=[],e=Rs,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zn=class extends mn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jn=class extends mn{constructor(t,e,i=Ln,s,r,a,o=Me,l=Me,c,u=Ci,h=1){if(u!==Ci&&u!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Zr=class extends jn{constructor(t,e=Ln,i=Rs,s,r,a=Me,o=Me,l,c=Ci){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Kr=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Qn=class n extends be{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;_("z","y","x",-1,-1,i,e,t,a,r,0),_("z","y","x",1,-1,i,e,-t,a,r,1),_("x","z","y",1,1,t,i,e,s,a,2),_("x","z","y",1,-1,t,i,-e,s,a,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(h,2));function _(b,m,g,y,S,M,w,x,p,v,A){let E=M/p,T=w/v,I=M/2,U=w/2,L=x/2,D=p+1,W=v+1,z=0,X=0,O=new H;for(let Z=0;Z<W;Z++){let tt=Z*T-U;for(let dt=0;dt<D;dt++){let pt=dt*E-I;O[b]=pt*y,O[m]=tt*S,O[g]=L,c.push(O.x,O.y,O.z),O[b]=0,O[m]=0,O[g]=x>0?1:-1,u.push(O.x,O.y,O.z),h.push(dt/p),h.push(1-Z/v),z+=1}}for(let Z=0;Z<v;Z++)for(let tt=0;tt<p;tt++){let dt=f+tt+D*Z,pt=f+tt+D*(Z+1),q=f+(tt+1)+D*(Z+1),xt=f+(tt+1)+D*Z;l.push(dt,pt,xt),l.push(pt,q,xt),X+=6}o.addGroup(d,X,A),d+=X,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ni=class n extends be{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],_=0,b=[],m=i/2,g=0;y(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new $t(h,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function y(){let M=new H,w=new H,x=0,p=(e-t)/i;for(let v=0;v<=r;v++){let A=[],E=v/r,T=E*(e-t)+t;for(let I=0;I<=s;I++){let U=I/s,L=U*l+o,D=Math.sin(L),W=Math.cos(L);w.x=T*D,w.y=-E*i+m,w.z=T*W,h.push(w.x,w.y,w.z),M.set(D,p,W).normalize(),f.push(M.x,M.y,M.z),d.push(U,1-E),A.push(_++)}b.push(A)}for(let v=0;v<s;v++)for(let A=0;A<r;A++){let E=b[A][v],T=b[A+1][v],I=b[A+1][v+1],U=b[A][v+1];(t>0||A!==0)&&(u.push(E,T,U),x+=3),(e>0||A!==r-1)&&(u.push(T,I,U),x+=3)}c.addGroup(g,x,0),g+=x}function S(M){let w=_,x=new te,p=new H,v=0,A=M===!0?t:e,E=M===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,m*E,0),f.push(0,E,0),d.push(.5,.5),_++;let T=_;for(let I=0;I<=s;I++){let L=I/s*l+o,D=Math.cos(L),W=Math.sin(L);p.x=A*W,p.y=m*E,p.z=A*D,h.push(p.x,p.y,p.z),f.push(0,E,0),x.x=D*.5+.5,x.y=W*.5*E+.5,d.push(x.x,x.y),_++}for(let I=0;I<s;I++){let U=w+I,L=T+I;M===!0?u.push(L,L+1,U):u.push(L+1,L,U),v+=3}c.addGroup(g,v,M===!0?1:2),g+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vs=class n extends Ni{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$r=class n extends be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let S=new H,M=new H,w=new H;for(let x=0;x<e.length;x+=3)d(e[x+0],S),d(e[x+1],M),d(e[x+2],w),l(S,M,w,y)}function l(y,S,M,w){let x=w+1,p=[];for(let v=0;v<=x;v++){p[v]=[];let A=y.clone().lerp(M,v/x),E=S.clone().lerp(M,v/x),T=x-v;for(let I=0;I<=T;I++)I===0&&v===x?p[v][I]=A:p[v][I]=A.clone().lerp(E,I/T)}for(let v=0;v<x;v++)for(let A=0;A<2*(x-v)-1;A++){let E=Math.floor(A/2);A%2===0?(f(p[v][E+1]),f(p[v+1][E]),f(p[v][E])):(f(p[v][E+1]),f(p[v+1][E+1]),f(p[v+1][E]))}}function c(y){let S=new H;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(y),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function u(){let y=new H;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let M=m(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;a.push(M,1-w)}_(),h()}function h(){for(let y=0;y<a.length;y+=6){let S=a[y+0],M=a[y+2],w=a[y+4],x=Math.max(S,M,w),p=Math.min(S,M,w);x>.9&&p<.1&&(S<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,S){let M=y*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function _(){let y=new H,S=new H,M=new H,w=new H,x=new te,p=new te,v=new te;for(let A=0,E=0;A<r.length;A+=9,E+=6){y.set(r[A+0],r[A+1],r[A+2]),S.set(r[A+3],r[A+4],r[A+5]),M.set(r[A+6],r[A+7],r[A+8]),x.set(a[E+0],a[E+1]),p.set(a[E+2],a[E+3]),v.set(a[E+4],a[E+5]),w.copy(y).add(S).add(M).divideScalar(3);let T=m(w);b(x,E+0,y,T),b(p,E+2,S,T),b(v,E+4,M,T)}}function b(y,S,M,w){w<0&&y.x===1&&(a[S]=y.x-1),M.x===0&&M.z===0&&(a[S]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Ms=class n extends $r{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var jr=class n extends $r{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Rn=class n extends be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=t/o,f=e/l,d=[],_=[],b=[],m=[];for(let g=0;g<u;g++){let y=g*f-a;for(let S=0;S<c;S++){let M=S*h-r;_.push(M,-y,0),b.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let S=y+c*g,M=y+c*(g+1),w=y+1+c*(g+1),x=y+1+c*g;d.push(S,M,x),d.push(M,w,x)}this.setIndex(d),this.setAttribute("position",new $t(_,3)),this.setAttribute("normal",new $t(b,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Qr=class n extends be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new H,f=new H,d=[],_=[],b=[],m=[];for(let g=0;g<=i;g++){let y=[],S=g/i,M=a+S*o,w=t*Math.cos(M),x=Math.sqrt(t*t-w*w),p=0;g===0&&a===0?p=.5/e:g===i&&l===Math.PI&&(p=-.5/e);for(let v=0;v<=e;v++){let A=v/e,E=s+A*r;h.x=-x*Math.cos(E),h.y=w,h.z=x*Math.sin(E),_.push(h.x,h.y,h.z),f.copy(h).normalize(),b.push(f.x,f.y,f.z),m.push(A+p,1-S),y.push(c++)}u.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let S=u[g][y+1],M=u[g][y],w=u[g+1][y],x=u[g+1][y+1];(g!==0||a>0)&&d.push(S,M,x),(g!==i-1||l<Math.PI)&&d.push(M,w,x)}this.setIndex(d),this.setAttribute("position",new $t(_,3)),this.setAttribute("normal",new $t(b,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var bs=class n extends be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new H,d=new H,_=new H;for(let b=0;b<=i;b++){let m=a+b/i*o;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),_.subVectors(d,f).normalize(),u.push(_.x,_.y,_.z),h.push(g/s),h.push(b/i)}}for(let b=1;b<=i;b++)for(let m=1;m<=s;m++){let g=(s+1)*b+m-1,y=(s+1)*(b-1)+m-1,S=(s+1)*(b-1)+m,M=(s+1)*b+m;l.push(g,y,M),l.push(y,S,M)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ls(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Lu(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Lu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function fn(n){let t={};for(let e=0;e<n.length;e++){let i=Ls(n[e]);for(let s in i)t[s]=i[s]}return t}function Lu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function G0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Qc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Mf={clone:Ls,merge:fn},V0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ue=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V0,this.fragmentShader=H0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=G0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[i].value=new te().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new pe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[i].value=new me().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},mo=class extends Ue{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ke=class extends Di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Io,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},go=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xo=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Za(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Qi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_o=class extends Qi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vc,endingEnd:vc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mc:r=t,o=2*e-i;break;case bc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Mc:a=t,l=2*i-e;break;case bc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(i-e)/(s-e),b=_*_,m=b*_,g=-f*m+2*f*b-f*_,y=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*_+1,S=(-1-d)*m+(1.5+d)*b+.5*_,M=d*m-d*b;for(let w=0;w!==o;++w)r[w]=g*a[u+w]+y*a[c+w]+S*a[l+w]+M*a[h+w];return r}},yo=class extends Qi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},vo=class extends Qi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Mo=class extends Qi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let _=(i-e)/(s-e),b=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*b+a[l+m]*_;return r}let f=o*2,d=t-1;for(let _=0;_!==o;++_){let b=a[c+_],m=a[l+_],g=d*f+_*2,y=h[g],S=h[g+1],M=t*f+_*2,w=u[M],x=u[M+1],p=X0(i,e,y,w,s);r[_]=bf(p,b,S,x,m)}return r}};function bf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function W0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function X0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=bf(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=W0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qs(e,this.TimeBufferType),this.values=Qs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qs(t.times,Array),values:Qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Za(t.settings)&&(i.settings={inTangents:Qs(t.settings.inTangents,Array),outTangents:Qs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Mo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case zr:e=this.InterpolantFactoryMethodDiscrete;break;case oo:e=this.InterpolantFactoryMethodLinear;break;case ja:e=this.InterpolantFactoryMethodSmooth;break;case yc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return ja;case this.InterpolantFactoryMethodBezier:return yc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Za(this.settings)&&(Pu(this.settings.inTangents,t),Pu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Za(this.settings)&&(Du(this.settings.inTangents,t),Du(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&_0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ja,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*i,f=h-i,d=h+i;for(let _=0;_!==i;++_){let b=e[h+_];if(b!==e[f+_]||b!==e[d+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Za(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Du(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=oo;var Ji=class extends Cn{constructor(t,e,i){super(t,e,i)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=zr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}};bo.prototype.ValueTypeName="color";var So=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}};So.prototype.ValueTypeName="number";var wo=class extends Qi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Te.slerpFlat(r,0,a,c-o,a,c,l);return r}},Jr=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new wo(this.times,this.values,this.getValueSize(),t)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Cn{constructor(t,e,i){super(t,e,i)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=zr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}};Ao.prototype.ValueTypeName="vector";var Eo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],_=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sf=new Eo,To=class{constructor(t){this.manager=t!==void 0?t:Sf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};To.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=class extends Re{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ss=class extends lr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},_c=new me,Nu=new H,Uu=new H,ta=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=He,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Nu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nu),Uu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){_c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(_c,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===sr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(_c)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ka=new H,$a=new Te,li=new H,Ui=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ka,$a,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,$a,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ka,$a,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,$a,li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ki=new H,Fu=new te,Ou=new te,bn=class extends Ui{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(jl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,Fu,Ou),e.subVectors(Ou,Fu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var wc=class extends ta{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0}},ws=class extends lr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new wc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},As=class extends Ui{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ac=class extends ta{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Es=class extends lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new Ac}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Js=-90,tr=1,cr=class extends Re{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(Js,tr,t,e);s.layers=this.layers,this.add(s);let r=new bn(Js,tr,t,e);r.layers=this.layers,this.add(r);let a=new bn(Js,tr,t,e);a.layers=this.layers,this.add(a);let o=new bn(Js,tr,t,e);o.layers=this.layers,this.add(o);let l=new bn(Js,tr,t,e);l.layers=this.layers,this.add(l);let c=new bn(Js,tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Fn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=b,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Ro=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Jc="\\[\\]\\.:\\/",q0=new RegExp("["+Jc+"]","g"),th="[^"+Jc+"]",Y0="[^"+Jc.replace("\\.","")+"]",Z0=/((?:WC+[\/:])*)/.source.replace("WC",th),K0=/(WCOD+)?/.source.replace("WCOD",Y0),$0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),j0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),Q0=new RegExp("^"+Z0+K0+$0+j0+"$"),J0=["material","materials","bones","map"],Ec=class{constructor(t,e,i){let s=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(q0,"")}static parseTrackName(t){let e=Q0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);J0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Ec;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var R_=new Float32Array(1);var Ae=class n{constructor(t){this.value=t}clone(){return new n(this.value.clone===void 0?this.value:this.value.clone())}};var ah=class ah{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};ah.prototype.isMatrix2=!0;var Tc=ah;function eh(n,t,e,i){let s=tp(i);switch(e){case Wc:return n*t;case Is:return n*t/s.components*s.byteLength;case Oo:return n*t/s.components*s.byteLength;case ns:return n*t*2/s.components*s.byteLength;case Bo:return n*t*2/s.components*s.byteLength;case Xc:return n*t*3/s.components*s.byteLength;case Pn:return n*t*4/s.components*s.byteLength;case zo:return n*t*4/s.components*s.byteLength;case sa:case ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case aa:case oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Go:case Ho:return Math.max(n,16)*Math.max(t,8)/4;case ko:case Vo:return Math.max(n,8)*Math.max(t,8)/2;case Wo:case Xo:case Yo:case Zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qo:case la:case Ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case tl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case el:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case nl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case sl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case rl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ol:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ll:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case hl:case ul:case fl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case dl:case pl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ca:case ml:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tp(n){switch(n){case He:case kc:return{byteLength:1,components:1};case dr:case Gc:case ei:return{byteLength:2,components:1};case Uo:case Fo:return{byteLength:2,components:4};case Ln:case No:case Vn:return{byteLength:4,components:1};case Vc:case Hc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Xf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ip(n){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<h.length;d++){let _=h[f],b=h[d];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++f,h[f]=b)}h.length=f+1;for(let d=0,_=h.length;d<_;d++){let b=h[d];n.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rp=`#ifdef USE_ALPHAHASH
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
#endif`,ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hp=`#ifdef USE_AOMAP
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
#endif`,up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fp=`#ifdef USE_BATCHING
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
#endif`,dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xp=`#ifdef USE_IRIDESCENCE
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
#endif`,_p=`#ifdef USE_BUMPMAP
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tp=`#define PI 3.141592653589793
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
} // validated`,Rp=`vec3 transformedNormal = objectNormal;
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
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Up=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wp=`#ifdef USE_GRADIENTMAP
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
}`,Xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kp=`#ifdef USE_ENVMAP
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
#endif`,$p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tm=`PhysicalMaterial material;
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
#endif`,em=`uniform sampler2D dfgLUT;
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
}`,nm=`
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dm=`#if defined( USE_POINTS_UV )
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
#endif`,pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xm=`#if defined( USE_MORPHCOLORS )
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
#endif`,_m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`#ifdef USE_MORPHTARGETS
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
#endif`,vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Em=`#ifdef USE_NORMALMAP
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
#endif`,Tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Om=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vm=`float getShadowMask() {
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
}`,Hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$m=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s1=`uniform sampler2D t2D;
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a1=`uniform float backgroundBlurriness;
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`#include <common>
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
}`,h1=`#if DEPTH_PACKING == 3200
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
}`,u1=`#define DISTANCE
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
}`,f1=`#define DISTANCE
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`uniform float scale;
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
}`,g1=`uniform vec3 diffuse;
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
}`,x1=`#include <common>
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
}`,_1=`uniform vec3 diffuse;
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
}`,y1=`#define LAMBERT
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
}`,v1=`#define LAMBERT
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
}`,M1=`#define MATCAP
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
}`,b1=`#define MATCAP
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
}`,S1=`#define NORMAL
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
}`,w1=`#define NORMAL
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
}`,A1=`#define PHONG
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
}`,E1=`#define PHONG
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
}`,T1=`#define STANDARD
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
}`,R1=`#define STANDARD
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
}`,C1=`#define TOON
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
}`,I1=`#define TOON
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
}`,L1=`uniform float size;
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
}`,P1=`uniform vec3 diffuse;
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
}`,D1=`#include <common>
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
}`,N1=`uniform vec3 color;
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
}`,U1=`uniform float rotation;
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
}`,F1=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:sp,alphahash_pars_fragment:rp,alphamap_fragment:ap,alphamap_pars_fragment:op,alphatest_fragment:lp,alphatest_pars_fragment:cp,aomap_fragment:hp,aomap_pars_fragment:up,batching_pars_vertex:fp,batching_vertex:dp,begin_vertex:pp,beginnormal_vertex:mp,bsdfs:gp,iridescence_fragment:xp,bumpmap_pars_fragment:_p,clipping_planes_fragment:yp,clipping_planes_pars_fragment:vp,clipping_planes_pars_vertex:Mp,clipping_planes_vertex:bp,color_fragment:Sp,color_pars_fragment:wp,color_pars_vertex:Ap,color_vertex:Ep,common:Tp,defaultnormal_vertex:Rp,displacementmap_pars_vertex:Cp,displacementmap_vertex:Ip,emissivemap_fragment:Lp,emissivemap_pars_fragment:Pp,colorspace_fragment:Dp,colorspace_pars_fragment:Np,envmap_fragment:Up,envmap_common_pars_fragment:Fp,envmap_pars_fragment:Op,envmap_pars_vertex:Bp,envmap_physical_pars_fragment:Kp,envmap_vertex:zp,fog_vertex:kp,fog_pars_vertex:Gp,fog_fragment:Vp,fog_pars_fragment:Hp,gradientmap_pars_fragment:Wp,lightmap_pars_fragment:Xp,lights_lambert_fragment:qp,lights_lambert_pars_fragment:Yp,lights_pars_begin:Zp,lights_toon_fragment:$p,lights_toon_pars_fragment:jp,lights_phong_fragment:Qp,lights_phong_pars_fragment:Jp,lights_physical_fragment:tm,lights_physical_pars_fragment:em,lights_fragment_begin:nm,lights_fragment_maps:im,lights_fragment_end:sm,lightprobes_pars_fragment:rm,logdepthbuf_fragment:am,logdepthbuf_pars_fragment:om,logdepthbuf_pars_vertex:lm,logdepthbuf_vertex:cm,map_fragment:hm,map_pars_fragment:um,map_particle_fragment:fm,map_particle_pars_fragment:dm,metalnessmap_fragment:pm,metalnessmap_pars_fragment:mm,morphinstance_vertex:gm,morphcolor_vertex:xm,morphnormal_vertex:_m,morphtarget_pars_vertex:ym,morphtarget_vertex:vm,normal_fragment_begin:Mm,normal_fragment_maps:bm,normal_pars_fragment:Sm,normal_pars_vertex:wm,normal_vertex:Am,normalmap_pars_fragment:Em,clearcoat_normal_fragment_begin:Tm,clearcoat_normal_fragment_maps:Rm,clearcoat_pars_fragment:Cm,iridescence_pars_fragment:Im,opaque_fragment:Lm,packing:Pm,premultiplied_alpha_fragment:Dm,project_vertex:Nm,dithering_fragment:Um,dithering_pars_fragment:Fm,roughnessmap_fragment:Om,roughnessmap_pars_fragment:Bm,shadowmap_pars_fragment:zm,shadowmap_pars_vertex:km,shadowmap_vertex:Gm,shadowmask_pars_fragment:Vm,skinbase_vertex:Hm,skinning_pars_vertex:Wm,skinning_vertex:Xm,skinnormal_vertex:qm,specularmap_fragment:Ym,specularmap_pars_fragment:Zm,tonemapping_fragment:Km,tonemapping_pars_fragment:$m,transmission_fragment:jm,transmission_pars_fragment:Qm,uv_pars_fragment:Jm,uv_pars_vertex:t1,uv_vertex:e1,worldpos_vertex:n1,background_vert:i1,background_frag:s1,backgroundCube_vert:r1,backgroundCube_frag:a1,cube_vert:o1,cube_frag:l1,depth_vert:c1,depth_frag:h1,distance_vert:u1,distance_frag:f1,equirect_vert:d1,equirect_frag:p1,linedashed_vert:m1,linedashed_frag:g1,meshbasic_vert:x1,meshbasic_frag:_1,meshlambert_vert:y1,meshlambert_frag:v1,meshmatcap_vert:M1,meshmatcap_frag:b1,meshnormal_vert:S1,meshnormal_frag:w1,meshphong_vert:A1,meshphong_frag:E1,meshphysical_vert:T1,meshphysical_frag:R1,meshtoon_vert:C1,meshtoon_frag:I1,points_vert:L1,points_frag:P1,shadow_vert:D1,shadow_frag:N1,sprite_vert:U1,sprite_frag:F1},Dt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},pi={basic:{uniforms:fn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:fn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:fn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:fn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:fn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:fn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:fn([Dt.points,Dt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:fn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:fn([Dt.common,Dt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:fn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:fn([Dt.sprite,Dt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:fn([Dt.common,Dt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:fn([Dt.lights,Dt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};pi.physical={uniforms:fn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var xl={r:0,b:0,g:0},O1=new me,qf=new ee;qf.set(-1,0,0,0,1,0,0,0,1);function B1(n,t,e,i,s,r){let a=new Ft(0),o=s===!0?0:1,l,c,u=null,h=0,f=null;function d(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let M=y.backgroundBlurriness>0;S=t.get(S,M)}return S}function _(y){let S=!1,M=d(y);M===null?m(a,o):M&&M.isColor&&(m(M,1),S=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(y,S){let M=d(S);M&&M.isCubeTexture?(c===void 0&&(c=new oe(new Qn(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:Ls(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,x,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(O1.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qf),c.material.toneMapped=ae.getTransfer(M.colorSpace)!==ve,(u!==M||h!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new oe(new Rn(2,2),new Ue({name:"BackgroundMaterial",uniforms:Ls(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ae.getTransfer(M.colorSpace)!==ve,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,S){y.getRGB(xl,Qc(n)),e.buffers.color.setClear(xl.r,xl.g,xl.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:_,addToRenderList:b,dispose:g}}function z1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(T,I,U,L,D){let W=!1,z=h(T,L,U,I);r!==z&&(r=z,c(r.object)),W=d(T,L,U,D),W&&_(T,L,U,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,M(T,I,U,L),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function u(T){return n.deleteVertexArray(T)}function h(T,I,U,L){let D=L.wireframe===!0,W=i[I.id];W===void 0&&(W={},i[I.id]=W);let z=T.isInstancedMesh===!0?T.id:0,X=W[z];X===void 0&&(X={},W[z]=X);let O=X[U.id];O===void 0&&(O={},X[U.id]=O);let Z=O[D];return Z===void 0&&(Z=f(l()),O[D]=Z),Z}function f(T){let I=[],U=[],L=[];for(let D=0;D<e;D++)I[D]=0,U[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:L,object:T,attributes:{},index:null}}function d(T,I,U,L){let D=r.attributes,W=I.attributes,z=0,X=U.getAttributes();for(let O in X)if(X[O].location>=0){let tt=D[O],dt=W[O];if(dt===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(dt=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(dt=T.instanceColor)),tt===void 0||tt.attribute!==dt||dt&&tt.data!==dt.data)return!0;z++}return r.attributesNum!==z||r.index!==L}function _(T,I,U,L){let D={},W=I.attributes,z=0,X=U.getAttributes();for(let O in X)if(X[O].location>=0){let tt=W[O];tt===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(tt=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(tt=T.instanceColor));let dt={};dt.attribute=tt,tt&&tt.data&&(dt.data=tt.data),D[O]=dt,z++}r.attributes=D,r.attributesNum=z,r.index=L}function b(){let T=r.newAttributes;for(let I=0,U=T.length;I<U;I++)T[I]=0}function m(T){g(T,0)}function g(T,I){let U=r.newAttributes,L=r.enabledAttributes,D=r.attributeDivisors;U[T]=1,L[T]===0&&(n.enableVertexAttribArray(T),L[T]=1),D[T]!==I&&(n.vertexAttribDivisor(T,I),D[T]=I)}function y(){let T=r.newAttributes,I=r.enabledAttributes;for(let U=0,L=I.length;U<L;U++)I[U]!==T[U]&&(n.disableVertexAttribArray(U),I[U]=0)}function S(T,I,U,L,D,W,z){z===!0?n.vertexAttribIPointer(T,I,U,D,W):n.vertexAttribPointer(T,I,U,L,D,W)}function M(T,I,U,L){b();let D=L.attributes,W=U.getAttributes(),z=I.defaultAttributeValues;for(let X in W){let O=W[X];if(O.location>=0){let Z=D[X];if(Z===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(Z=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(Z=T.instanceColor)),Z!==void 0){let tt=Z.normalized,dt=Z.itemSize,pt=t.get(Z);if(pt===void 0)continue;let q=pt.buffer,xt=pt.type,Et=pt.bytesPerElement,Bt=xt===n.INT||xt===n.UNSIGNED_INT||Z.gpuType===No;if(Z.isInterleavedBufferAttribute){let F=Z.data,gt=F.isInterleavedBuffer===!0?F.stride:F.itemSize,Ht=Z.offset;if(F.isInstancedInterleavedBuffer||F.isInstancedBufferAttribute){for(let N=0;N<O.locationSize;N++)g(O.location+N,F.meshPerAttribute);T.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let N=0;N<O.locationSize;N++)m(O.location+N);n.bindBuffer(n.ARRAY_BUFFER,q);for(let N=0;N<O.locationSize;N++)S(O.location+N,dt/O.locationSize,xt,tt,gt*Et,(Ht+dt/O.locationSize*N)*Et,Bt)}else{if(Z.isInstancedBufferAttribute){for(let F=0;F<O.locationSize;F++)g(O.location+F,Z.meshPerAttribute);T.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let F=0;F<O.locationSize;F++)m(O.location+F);n.bindBuffer(n.ARRAY_BUFFER,q);for(let F=0;F<O.locationSize;F++)S(O.location+F,dt/O.locationSize,xt,tt,dt*Et,dt/O.locationSize*F*Et,Bt)}}else if(z!==void 0){let tt=z[X];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(O.location,tt);break;case 3:n.vertexAttrib3fv(O.location,tt);break;case 4:n.vertexAttrib4fv(O.location,tt);break;default:n.vertexAttrib1fv(O.location,tt)}}}}y()}function w(){A();for(let T in i){let I=i[T];for(let U in I){let L=I[U];for(let D in L){let W=L[D];for(let z in W)u(W[z].object),delete W[z];delete L[D]}}delete i[T]}}function x(T){if(i[T.id]===void 0)return;let I=i[T.id];for(let U in I){let L=I[U];for(let D in L){let W=L[D];for(let z in W)u(W[z].object),delete W[z];delete L[D]}}delete i[T.id]}function p(T){for(let I in i){let U=i[I];for(let L in U){let D=U[L];if(D[T.id]===void 0)continue;let W=D[T.id];for(let z in W)u(W[z].object),delete W[z];delete D[T.id]}}}function v(T){for(let I in i){let U=i[I],L=T.isInstancedMesh===!0?T.id:0,D=U[L];if(D!==void 0){for(let W in D){let z=D[W];for(let X in z)u(z[X].object),delete z[X];delete D[W]}delete U[L],Object.keys(U).length===0&&delete i[I]}}}function A(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:x,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:b,enableAttribute:m,disableUnusedAttributes:y}}function k1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function G1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Pn&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let v=p===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==He&&p!==Vn&&!v&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Qt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),x=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:x}}function V1(n){let t=this,e=null,i=0,s=!1,r=!1,a=new $n,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let _=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!s||_===null||_.length===0||r&&!m)r?u(null):c();else{let y=r?0:i,S=y*4,M=g.clippingState||null;l.value=M,M=u(_,f,S,d);for(let w=0;w!==S;++w)M[w]=e[w];g.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,_){let b=h!==null?h.length:0,m=null;if(b!==0){if(m=l.value,_!==!0||m===null){let g=d+b*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,M=d;S!==b;++S,M+=4)a.copy(h[S]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}var da=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Yr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qn(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:Ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:Ts});r.uniforms.tEquirect.value=e;let a=new oe(s,r),o=e.minFilter;return e.minFilter===ti&&(e.minFilter=ze),new cr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},wf=256,H1=3,W1=20,Yf=256,Zf=16,X1=3,q1=new H,Y1=new Ft,yl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cr(1,10,null),this._boxMesh=new oe(new Qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=q1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(Y1));let m=new cr(i,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=_,t.background=b,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ef(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wf,yf(t))}_fromTexture(t,e){t.mapping===Rs||t.mapping===fr?this._setSize(t.image.length===0?wf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Af(t,!1,!1),i=Math.log2(t)-H1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Af(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Rs||t.mapping===fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ef()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Z1(),this._integrationMaterial=K1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Zf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-X1)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Yf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Af(n,t,e){return new da(n,{minFilter:ti,generateMipmaps:t,type:ei,colorSpace:Ii,depthBuffer:e})}function pa(n,t,e){return new Ue({name:n,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:_n,blending:Ts,depthTest:!1,depthWrite:!1})}function Z1(){return pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yf}u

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
	`)}function K1(){return pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zf}},`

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
	`)}function $1(){return pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${W1}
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
	`)}function Ef(){return pa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Tf(){return pa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function j1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Lo||d===Po)if(t.has(f)){let _=t.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let b=new da(_.height);return b.fromEquirectangularTexture(n,f),t.set(f,b),f.addEventListener("dispose",c),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,_=d===Lo||d===Po,b=d===Rs||d===fr;if(_||b){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new yl(n)),m=_?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return _&&y&&y.height>0||b&&y&&l(y)?(i===null&&(i=new yl(n)),m=_?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,d){return d===Lo?f.mapping=Rs:d===Po&&(f.mapping=fr),f}function l(f){let d=0,_=6;for(let b=0;b<_;b++)f[b]!==void 0&&d++;return d===_}function c(f){let d=f.target;d.removeEventListener("dispose",c);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Q1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Br("WebGLRenderer: "+i+" extension not supported."),s}}}function J1(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let b=r.get(_);b&&(t.remove(b),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function u(_){let b=_.attributes;for(let m in b)t.update(b[m],n.ARRAY_BUFFER)}function h(_){let b=_.index,m=_.attributes.position,g=0;if(m===void 0)return;let y=b!==null?b.array.length:m.array.length/3-1,S=m.count>=65535?_s:Wr,M=new S(Math.ceil(y/3)*6,1),w=M.array;if(b!==null){let p=b.array;g=b.version;for(let v=0,A=0;v<y;v+=3){let E=p[v+0],T=p[v+1],I=p[v+2];w[A++]=E,w[A++]=T,w[A++]=T,w[A++]=I,w[A++]=I,w[A++]=E}}else{g=m.version;for(let p=0,v=0;p<y;p+=3){let A=p+0,E=p+1,T=p+2;w[v++]=A,w[v++]=E,w[v++]=E,w[v++]=T,w[v++]=T,w[v++]=A}}M.version=g;let x=r.get(_);x&&t.remove(x),r.set(_,M)}function f(_){let b=r.get(_);if(b){let m=_.index;m!==null&&b.version<m.version&&h(_)}else h(_);return r.get(_)}function d(){for(let _ in s){let b=s[_].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function tg(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*a),e.update(f,i,1)}function c(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,h*a,d),e.update(f,i,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let b=0;for(let m=0;m<d;m++)b+=f[m];e.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function eg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ng(n,t,e){let i=new WeakMap,s=new pe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let A=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;d===!0&&(S=1),_===!0&&(S=2),b===!0&&(S=3);let M=o.attributes.position.count*S,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let x=new Float32Array(M*w*4*h),p=new Vr(x,M,w,h);p.type=Vn,p.needsUpdate=!0;let v=S*4;for(let E=0;E<h;E++){let T=m[E],I=g[E],U=y[E],L=M*w*4*E;for(let D=0;D<T.count;D++){let W=D*v;d===!0&&(s.fromBufferAttribute(T,D),x[L+W+0]=s.x,x[L+W+1]=s.y,x[L+W+2]=s.z,x[L+W+3]=0),_===!0&&(s.fromBufferAttribute(I,D),x[L+W+4]=s.x,x[L+W+5]=s.y,x[L+W+6]=s.z,x[L+W+7]=0),b===!0&&(s.fromBufferAttribute(U,D),x[L+W+8]=s.x,x[L+W+9]=s.y,x[L+W+10]=s.z,x[L+W+11]=U.itemSize===4?s.w:1)}}f={count:h,texture:p,size:new te(M,w)},i.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let _=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function ig(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var sg={[Pc]:"LINEAR_TONE_MAPPING",[Dc]:"REINHARD_TONE_MAPPING",[Nc]:"CINEON_TONE_MAPPING",[Uc]:"ACES_FILMIC_TONE_MAPPING",[Oc]:"AGX_TONE_MAPPING",[Bc]:"NEUTRAL_TONE_MAPPING",[Fc]:"CUSTOM_TONE_MAPPING"};function rg(n,t,e,i,s,r){let a=new gn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new be;u.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new $t([0,2,0,0,2,0],2));let h=new mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new oe(u,h),d=new As(-1,1,1,-1,0,1),_=null,b=null,m=!1,g,y=null,S=[],M=!1;this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let p=0;p<S.length;p++){let v=S[p];v.setSize&&v.setSize(w,x)}},this.setEffects=function(w){S=w,M=S.length>0&&S[0].isRenderPass===!0;let x=a.width,p=a.height;S.length>0&&o===null&&(o=new gn(x,p,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new gn(x,p,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&S.some(A=>A.needsDepthTexture===!0);v!==(a.depthTexture!==null)&&(v===!0&&c===null&&(c=new jn(x,p),r===!0&&(c.format=Fi,c.type=Cs)),a.dispose(),a.depthTexture=v?c:null,a.resolveDepthBuffer=v,a.storeMultisampledDepthBuffer=v);for(let A=0;A<S.length;A++){let E=S[A];E.setSize&&E.setSize(x,p),v&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===fi&&S.length===0)return!1;if(y=x,x!==null){let p=x.width,v=x.height;(a.width!==p||a.height!==v)&&this.setSize(p,v)}return M===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=fi,!0},this.hasRenderPass=function(){return M},this.end=function(w,x){w.toneMapping=g,m=!0;let p=a,v=o;for(let A=0;A<S.length;A++){let E=S[A];E.enabled!==!1&&(E.render(w,v,p,x),E.needsSwap!==!1&&(p=v,v=v===o?l:o))}if(_!==w.outputColorSpace||b!==w.toneMapping){_=w.outputColorSpace,b=w.toneMapping,h.defines={},ae.getTransfer(_)===ve&&(h.defines.SRGB_TRANSFER="");let A=sg[b];A&&(h.defines[A]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=p.texture,w.setRenderTarget(y),w.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Kf=new mn,$f=new jn(1,1),jf=new Zr(1),Qf=new Vr,Jf=new uo,td=new Yr,Rf=[],Cf=[],If=new Float32Array(16),Lf=new Float32Array(9),Pf=new Float32Array(4);function gr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Rf[s];if(r===void 0&&(r=new Float32Array(s),Rf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function We(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Xe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function vl(n,t){let e=Cf[t];e===void 0&&(e=new Int32Array(t),Cf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ag(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2fv(this.addr,t),Xe(e,t)}}function lg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;n.uniform3fv(this.addr,t),Xe(e,t)}}function cg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4fv(this.addr,t),Xe(e,t)}}function hg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;Pf.set(i),n.uniformMatrix2fv(this.addr,!1,Pf),Xe(e,i)}}function ug(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;Lf.set(i),n.uniformMatrix3fv(this.addr,!1,Lf),Xe(e,i)}}function fg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;If.set(i),n.uniformMatrix4fv(this.addr,!1,If),Xe(e,i)}}function dg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function pg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2iv(this.addr,t),Xe(e,t)}}function mg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3iv(this.addr,t),Xe(e,t)}}function gg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4iv(this.addr,t),Xe(e,t)}}function xg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function _g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2uiv(this.addr,t),Xe(e,t)}}function yg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3uiv(this.addr,t),Xe(e,t)}}function vg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4uiv(this.addr,t),Xe(e,t)}}function Ml(n){return n.version===0&&(n.compareFunction=Zc,n.needsUpdate=!0),n}function Mg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ml($f):r=Kf,e.setTexture2D(t||r,s)}function bg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Jf,s)}function Sg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ml(jf):r=td,e.setTextureCube(t||r,s)}function wg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Qf,s)}function Ag(n){switch(n){case 5126:return ag;case 35664:return og;case 35665:return lg;case 35666:return cg;case 35674:return hg;case 35675:return ug;case 35676:return fg;case 5124:case 35670:return dg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return xg;case 36294:return _g;case 36295:return yg;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return wg}}function Eg(n,t){n.uniform1fv(this.addr,t)}function Tg(n,t){let e=gr(t,this.size,2);n.uniform2fv(this.addr,e)}function Rg(n,t){let e=gr(t,this.size,3);n.uniform3fv(this.addr,e)}function Cg(n,t){let e=gr(t,this.size,4);n.uniform4fv(this.addr,e)}function Ig(n,t){let e=gr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Lg(n,t){let e=gr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Pg(n,t){let e=gr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Dg(n,t){n.uniform1iv(this.addr,t)}function Ng(n,t){n.uniform2iv(this.addr,t)}function Ug(n,t){n.uniform3iv(this.addr,t)}function Fg(n,t){n.uniform4iv(this.addr,t)}function Og(n,t){n.uniform1uiv(this.addr,t)}function Bg(n,t){n.uniform2uiv(this.addr,t)}function zg(n,t){n.uniform3uiv(this.addr,t)}function kg(n,t){n.uniform4uiv(this.addr,t)}function Gg(n,t,e){let i=this.cache,s=t.length,r=vl(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ml($f):a=Kf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Vg(n,t,e){let i=this.cache,s=t.length,r=vl(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Jf,r[a])}function Hg(n,t,e){let i=this.cache,s=t.length,r=vl(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ml(jf):a=td;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Wg(n,t,e){let i=this.cache,s=t.length,r=vl(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Qf,r[a])}function Xg(n){switch(n){case 5126:return Eg;case 35664:return Tg;case 35665:return Rg;case 35666:return Cg;case 35674:return Ig;case 35675:return Lg;case 35676:return Pg;case 5124:case 35670:return Dg;case 35667:case 35671:return Ng;case 35668:case 35672:return Ug;case 35669:case 35673:return Fg;case 5125:return Og;case 36294:return Bg;case 36295:return zg;case 36296:return kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Wg}}var ch=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ag(e.type)}},hh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xg(e.type)}},uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},oh=/(\w+)(\])?(\[|\.)?/g;function Df(n,t){n.seq.push(t),n.map[t.id]=t}function qg(n,t,e){let i=n.name,s=i.length;for(oh.lastIndex=0;;){let r=oh.exec(i),a=oh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Df(e,c===void 0?new ch(o,n,t):new hh(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new uh(o),Df(e,h)),e=h}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);qg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Nf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Yg=37297,Zg=0;function Kg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Uf=new ee;function $g(n){ae._getMatrix(Uf,ae.workingColorSpace,n);let t=`mat3( ${Uf.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case kr:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ff(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Kg(n.getShaderSource(t),o)}else return r}function jg(n,t){let e=$g(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qg={[Pc]:"Linear",[Dc]:"Reinhard",[Nc]:"Cineon",[Uc]:"ACESFilmic",[Oc]:"AgX",[Bc]:"Neutral",[Fc]:"Custom"};function Jg(n,t){let e=Qg[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _l=new H;function t2(){ae.getLuminanceCoefficients(_l);let n=_l.x.toFixed(4),t=_l.y.toFixed(4),e=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function n2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function i2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function fa(n){return n!==""}function Of(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s2=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(n){return n.replace(s2,r2)}function r2(n,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fh(e)}var a2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zf(n){return n.replace(a2,o2)}function o2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kf(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var l2={[na]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function c2(n){return l2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var h2={[fr]:"ENVMAP_MODE_REFRACTION"};function u2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":h2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var f2={[Io]:"ENVMAP_BLENDING_MULTIPLY",[nf]:"ENVMAP_BLENDING_MIX",[sf]:"ENVMAP_BLENDING_ADD"};function d2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":f2[n.combine]||"ENVMAP_BLENDING_NONE"}function p2(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=c2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=u2(e),h=d2(e),f=e2(e),d=n2(r),_=s.createProgram(),b,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(fa).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(fa).join(`
`),m.length>0&&(m+=`
`)):(b=[kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),m=[kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?le.tonemapping_pars_fragment:"",e.toneMapping!==fi?Jg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,jg("linearToOutputTexel",e.outputColorSpace),t2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fa).join(`
`)),a=fh(a),a=Of(a,e),a=Bf(a,e),o=fh(o),o=Of(o,e),o=Bf(o,e),a=zf(a),o=zf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",e.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+b+a,S=g+m+o,M=Nf(s,s.VERTEX_SHADER,y),w=Nf(s,s.FRAGMENT_SHADER,S);s.attachShader(_,M),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function x(E){if(n.debug.checkShaderErrors){let T=s.getProgramInfoLog(_)||"",I=s.getShaderInfoLog(M)||"",U=s.getShaderInfoLog(w)||"",L=T.trim(),D=I.trim(),W=U.trim(),z=!0,X=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,M,w);else{let O=Ff(s,M,"vertex"),Z=Ff(s,w,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+O+`
`+Z)}else L!==""?Qt("WebGLProgram: Program Info Log:",L):(D===""||W==="")&&(X=!1);X&&(E.diagnostics={runnable:z,programLog:L,vertexShader:{log:D,prefix:b},fragmentShader:{log:W,prefix:m}})}s.deleteShader(M),s.deleteShader(w),p=new pr(s,_),v=i2(s,_)}let p;this.getUniforms=function(){return p===void 0&&x(this),p};let v;this.getAttributes=function(){return v===void 0&&x(this),v};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(_,Yg)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=w,this}var m2=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ph(t),e.set(t,i)),i}},ph=class{constructor(t){this.id=m2++,this.code=t,this.usedTimes=0}};function g2(n){return n===ns||n===la||n===ca}function x2(n,t,e,i,s,r){let a=new Hr,o=new dh,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function _(p,v,A,E,T,I){let U=E.fog,L=T.geometry,D=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?E.environment:null,W=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=t.get(p.envMap||D,W),X=f[p.type],O=i.precision;p.precision!==null&&(O=i.getMaxPrecision(p.precision),O!==p.precision&&Qt("WebGLProgram.getParameters:",p.precision,"not supported, using",O,"instead."));let Z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,tt=Z!==void 0?Z.length:0,dt=0;L.morphAttributes.position!==void 0&&(dt=1),L.morphAttributes.normal!==void 0&&(dt=2),L.morphAttributes.color!==void 0&&(dt=3);let pt,q,xt,Et;if(X){let Pt=pi[X];pt=Pt.vertexShader,q=Pt.fragmentShader}else{pt=p.vertexShader,q=p.fragmentShader;let Pt=o.getVertexShaderStage(p),Se=o.getFragmentShaderStage(p);o.update(p,Pt,Se),xt=Pt.id,Et=Se.id}let Bt=n.getRenderTarget(),F=n.state.buffers.depth.getReversed(),gt=T.isInstancedMesh===!0,Ht=T.isBatchedMesh===!0,N=!!p.map,V=!!p.matcap,nt=!!z,J=nt&&z.isPMREMTexture===!0,Q=!!p.aoMap,it=!!p.lightMap,ht=!!p.bumpMap&&p.wireframe===!1,j=!!p.normalMap,mt=!!p.displacementMap,ft=!!p.emissiveMap,yt=!!p.metalnessMap,ut=!!p.roughnessMap,Ut=p.anisotropy>0,k=p.clearcoat>0,Yt=p.diffuseRoughness>0,St=p.dispersion>0,qt=p.retroreflectivity>0,vt=p.iridescence>0,xe=p.sheen>0,Ot=p.transmission>0,Wt=Ut&&!!p.anisotropyMap,P=k&&!!p.clearcoatMap,R=k&&!!p.clearcoatNormalMap,K=k&&!!p.clearcoatRoughnessMap,_t=Yt&&!!p.diffuseRoughnessMap,ct=vt&&!!p.iridescenceMap,wt=vt&&!!p.iridescenceThicknessMap,It=xe&&!!p.sheenColorMap,rt=xe&&!!p.sheenRoughnessMap,ot=!!p.specularMap,Tt=!!p.specularColorMap,B=!!p.specularIntensityMap,lt=Ot&&!!p.transmissionMap,st=Ot&&!!p.thicknessMap,Rt=!!p.gradientMap,bt=!!p.alphaMap,At=p.alphaTest>0,Xt=!!p.alphaHash,re=!!p.extensions,Mt=fi;p.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(Mt=n.toneMapping);let Zt=J?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ie={shaderID:X,shaderType:p.type,shaderName:p.name,vertexShader:pt,fragmentShader:q,defines:p.defines,customVertexShaderID:xt,customFragmentShaderID:Et,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:O,batching:Ht,batchingColor:Ht&&T._colorsTexture!==null,instancing:gt,instancingColor:gt&&T.instanceColor!==null,instancingMorph:gt&&T.morphTexture!==null,outputColorSpace:Bt===null?n.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:N,matcap:V,envMap:nt,envMapMode:nt&&z.mapping,envMapPMREM:J,envMapMaxLod:J?Zt.length-1:null,envMapSize:J?Zt[0].width:null,aoMap:Q,lightMap:it,bumpMap:ht,normalMap:j,displacementMap:mt,emissiveMap:ft,normalMapObjectSpace:j&&p.normalMapType===of,normalMapTangentSpace:j&&p.normalMapType===gl,packedNormalMap:j&&p.normalMapType===gl&&g2(p.normalMap.format),metalnessMap:yt,roughnessMap:ut,anisotropy:Ut,anisotropyMap:Wt,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:R,clearcoatRoughnessMap:K,diffuseRoughness:Yt,diffuseRoughnessMap:_t,dispersion:St,retroreflection:qt,iridescence:vt,iridescenceMap:ct,iridescenceThicknessMap:wt,sheen:xe,sheenColorMap:It,sheenRoughnessMap:rt,specularMap:ot,specularColorMap:Tt,specularIntensityMap:B,transmission:Ot,transmissionMap:lt,thicknessMap:st,gradientMap:Rt,opaque:p.transparent===!1&&p.blending===ur&&p.alphaToCoverage===!1,alphaMap:bt,alphaTest:At,alphaHash:Xt,combine:p.combine,mapUv:N&&d(p.map.channel),aoMapUv:Q&&d(p.aoMap.channel),lightMapUv:it&&d(p.lightMap.channel),bumpMapUv:ht&&d(p.bumpMap.channel),normalMapUv:j&&d(p.normalMap.channel),displacementMapUv:mt&&d(p.displacementMap.channel),emissiveMapUv:ft&&d(p.emissiveMap.channel),metalnessMapUv:yt&&d(p.metalnessMap.channel),roughnessMapUv:ut&&d(p.roughnessMap.channel),anisotropyMapUv:Wt&&d(p.anisotropyMap.channel),clearcoatMapUv:P&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:R&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:It&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:rt&&d(p.sheenRoughnessMap.channel),specularMapUv:ot&&d(p.specularMap.channel),specularColorMapUv:Tt&&d(p.specularColorMap.channel),specularIntensityMapUv:B&&d(p.specularIntensityMap.channel),transmissionMapUv:lt&&d(p.transmissionMap.channel),thicknessMapUv:st&&d(p.thicknessMap.channel),alphaMapUv:bt&&d(p.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(j||Ut),vertexNormals:!!L.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!L.attributes.uv&&(N||bt),fog:!!U,useFog:p.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||L.attributes.normal===void 0&&j===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:F,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:dt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:I.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Mt,decodeVideoTexture:N&&p.map.isVideoTexture===!0&&ae.getTransfer(p.map.colorSpace)===ve,decodeVideoTextureEmissive:ft&&p.emissiveMap.isVideoTexture===!0&&ae.getTransfer(p.emissiveMap.colorSpace)===ve,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===ui,flipSided:p.side===_n,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:re&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&p.extensions.multiDraw===!0||Ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function b(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let A in p.defines)v.push(A),v.push(p.defines[A]);return p.isRawShaderMaterial===!1&&(m(v,p),g(v,p),v.push(n.outputColorSpace)),v.push(p.customProgramCacheKey),v.join()}function m(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbes),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function g(p,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function y(p){let v=f[p.type],A;if(v){let E=pi[v];A=Mf.clone(E.uniforms)}else A=p.uniforms;return A}function S(p,v){let A=u.get(v);return A!==void 0?++A.usedTimes:(A=new p2(n,v,p,s),c.push(A),u.set(v,A)),A}function M(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function w(p){o.remove(p)}function x(){o.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:x}}function _2(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function y2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Gf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Vf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,_,b,m,g){let y=n[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:_,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:m,group:g},n[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=_,y.materialVariant=a(f),y.groupOrder=b,y.renderOrder=f.renderOrder,y.z=m,y.group=g),t++,y}function l(f,d,_,b,m,g,y){y.reversedDepth===!0&&(m=-m);let S=o(f,d,_,b,m,g);_.transmission>0?i.push(S):_.transparent===!0?s.push(S):e.push(S)}function c(f,d,_,b,m,g){let y=o(f,d,_,b,m,g);_.transmission>0?i.unshift(y):_.transparent===!0?s.unshift(y):e.unshift(y)}function u(f,d){e.length>1&&e.sort(f||y2),i.length>1&&i.sort(d||Gf),s.length>1&&s.sort(d||Gf)}function h(){for(let f=t,d=n.length;f<d;f++){let _=n[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function v2(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Vf,n.set(i,[a])):s>=r.length?(a=new Vf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function M2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Ft};break;case"SpotLight":e={position:new H,direction:new H,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function b2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var S2=0;function w2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function A2(n){let t=new M2,e=b2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let s=new H,r=new me,a=new me;function o(c){let u=0,h=0,f=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let d=0,_=0,b=0,m=0,g=0,y=0,S=0,M=0,w=0,x=0,p=0,v=0,A=0,E=0;c.sort(w2);for(let I=0,U=c.length;I<U;I++){let L=c[I],D=L.color,W=L.intensity,z=L.distance,X=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ns?X=L.shadow.map.texture:X=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=D.r*W,h+=D.g*W,f+=D.b*W;else if(L.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(L.sh.coefficients[O],W);E++}else if(L.isSunLight){let O=t.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,tt=e.get(L);tt.shadowIntensity=Z.intensity,tt.shadowBias=Z.bias,tt.shadowNormalBias=Z.normalBias,tt.shadowRadius=Z.radius,tt.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[_]=tt,i.sunShadowMap[_]=X;let dt=Z.getViewportCount();for(let pt=0;pt<dt;pt++)i.sunShadowMatrix[b+pt]=Z.getMatrix(pt),i.sunShadowCascade[b+pt]=Z._cascadeData[pt];b+=dt,_++}i.sun[d]=O,d++}else if(L.isDirectionalLight){let O=t.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,tt=e.get(L);tt.shadowIntensity=Z.intensity,tt.shadowBias=Z.bias,tt.shadowNormalBias=Z.normalBias,tt.shadowRadius=Z.radius,tt.shadowMapSize=Z.mapSize,i.directionalShadow[m]=tt,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=L.shadow.matrix,w++}i.directional[m]=O,m++}else if(L.isSpotLight){let O=t.get(L);O.position.setFromMatrixPosition(L.matrixWorld),O.color.copy(D).multiplyScalar(W),O.distance=z,O.coneCos=Math.cos(L.angle),O.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),O.decay=L.decay,i.spot[y]=O;let Z=L.shadow;if(L.map&&(i.spotLightMap[v]=L.map,v++,Z.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[y]=Z.matrix,L.castShadow){let tt=e.get(L);tt.shadowIntensity=Z.intensity,tt.shadowBias=Z.bias,tt.shadowNormalBias=Z.normalBias,tt.shadowRadius=Z.radius,tt.shadowMapSize=Z.mapSize,i.spotShadow[y]=tt,i.spotShadowMap[y]=X,p++}y++}else if(L.isRectAreaLight){let O=t.get(L);O.color.copy(D).multiplyScalar(W),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),i.rectArea[S]=O,S++}else if(L.isPointLight){let O=t.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),O.distance=L.distance,O.decay=L.decay,L.castShadow){let Z=L.shadow,tt=e.get(L);tt.shadowIntensity=Z.intensity,tt.shadowBias=Z.bias,tt.shadowNormalBias=Z.normalBias,tt.shadowRadius=Z.radius,tt.shadowMapSize=Z.mapSize,tt.shadowCameraNear=Z.camera.near,tt.shadowCameraFar=Z.camera.far,i.pointShadow[g]=tt,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=L.shadow.matrix,x++}i.point[g]=O,g++}else if(L.isHemisphereLight){let O=t.get(L);O.skyColor.copy(L.color).multiplyScalar(W),O.groundColor.copy(L.groundColor).multiplyScalar(W),i.hemi[M]=O,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let T=i.hash;(T.sunLength!==d||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==y||T.rectAreaLength!==S||T.hemiLength!==M||T.numSunShadows!==_||T.numDirectionalShadows!==w||T.numPointShadows!==x||T.numSpotShadows!==p||T.numSpotMaps!==v||T.numLightProbes!==E)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=S,i.point.length=g,i.hemi.length=M,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=x,i.pointShadowMap.length=x,i.pointShadowMatrix.length=x,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+v-A,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=E,T.sunLength=d,T.directionalLength=m,T.pointLength=g,T.spotLength=y,T.rectAreaLength=S,T.hemiLength=M,T.numSunShadows=_,T.numDirectionalShadows=w,T.numPointShadows=x,T.numSpotShadows=p,T.numSpotMaps=v,T.numLightProbes=E,i.version=S2++)}function l(c,u){let h=0,f=0,d=0,_=0,b=0,m=0,g=u.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let M=c[y];if(M.isSunLight){let w=i.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),h++}else if(M.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(M.isSpotLight){let w=i.spot[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),_++}else if(M.isRectAreaLight){let w=i.rectArea[b];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),b++}else if(M.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Hf(n){let t=new A2(n),e=[],i=[],s=[];function r(h){u.camera=h,e.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){i.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function E2(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Hf(n),t.set(s,[o])):r>=a.length?(o=new Hf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var T2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R2=`uniform sampler2D shadow_pass;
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
}`,C2=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],I2=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Wf=new me,ua=new H,lh=new H;function L2(n,t,e){let i=new ji,s=new te,r=new te,a=new pe,o=new go,l=new xo,c={},u=e.maxTextureSize,h={[es]:_n,[_n]:es,[ui]:ui},f=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:T2,fragmentShader:R2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let _=new be;_.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new oe(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=na;let g=this.type;this.render=function(x,p,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;this.type===ku&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=na);let A=n.getRenderTarget(),E=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Ts),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=g!==this.type;U&&p.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(D=>D.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,D=x.length;L<D;L++){let W=x[L],z=W.shadow;if(z===void 0){Qt("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let X=z.getFrameExtents();s.multiply(X),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,z.mapSize.y=r.y));let O=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=O,z.map===null||U===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===hr){if(W.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new gn(s.x,s.y,{format:ns,type:ei,minFilter:ze,magFilter:ze,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new jn(s.x,s.y,Vn),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=Ci,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Me,z.map.depthTexture.magFilter=Me}else W.isPointLight?(z.map=new da(s.x),z.map.depthTexture=new Zr(s.x,Ln)):(z.map=new gn(s.x,s.y),z.map.depthTexture=new jn(s.x,s.y,Ln)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=Ci,this.type===na?(z.map.depthTexture.compareFunction=O?Yc:qc,z.map.depthTexture.minFilter=ze,z.map.depthTexture.magFilter=ze):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Me,z.map.depthTexture.magFilter=Me);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Z=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,v);let tt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:v.layers;for(let dt=0;dt<Z;dt++){let pt=z.getCamera(dt);if(W.isPointLight){let q=z.camera,xt=z.matrix,Et=W.distance||q.far;Et!==q.far&&(q.far=Et,q.updateProjectionMatrix()),ua.setFromMatrixPosition(W.matrixWorld),q.position.copy(ua),lh.copy(q.position),lh.add(C2[dt]),q.up.copy(I2[dt]),q.lookAt(lh),q.updateMatrixWorld(),xt.makeTranslation(-ua.x,-ua.y,-ua.z),Wf.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Wf,q.coordinateSystem,q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,dt),n.clear();else{dt===0&&(n.setRenderTarget(z.map),n.clear());let q=z.getViewport(dt);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),I.viewport(a)}i=z.getFrustum(dt),M(p,v,pt,W,tt,this.type)}z.isPointLightShadow!==!0&&this.type===hr&&y(z,v),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(A,E,T)};function y(x,p){let v=t.update(b);f.defines.VSM_SAMPLES!==x.blurSamples&&(f.defines.VSM_SAMPLES=x.blurSamples,d.defines.VSM_SAMPLES=x.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),x.mapPass===null?x.mapPass=new gn(s.x,s.y,{format:ns,type:ei}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),f.uniforms.shadow_pass.value=x.map.depthTexture,f.uniforms.resolution.value.set(x.map.width,x.map.height),f.uniforms.radius.value=x.radius,n.setRenderTarget(x.mapPass),n.clear(),n.renderBufferDirect(p,null,v,f,b,null),d.uniforms.shadow_pass.value=x.mapPass.texture,d.uniforms.resolution.value.set(x.map.width,x.map.height),d.uniforms.radius.value=x.radius,n.setRenderTarget(x.map),n.clear(),n.renderBufferDirect(p,null,v,d,b,null)}function S(x,p,v,A){let E=null,T=v.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(T!==void 0)E=T;else if(E=v.isPointLight===!0?l:o,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let I=E.uuid,U=p.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let D=L[U];D===void 0&&(D=E.clone(),L[U]=D,p.addEventListener("dispose",w)),E=D}if(E.visible=p.visible,E.wireframe=p.wireframe,A===hr?E.side=p.shadowSide!==null?p.shadowSide:p.side:E.side=p.shadowSide!==null?p.shadowSide:h[p.side],E.alphaMap=p.alphaMap,E.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,E.map=p.map,E.clipShadows=p.clipShadows,E.clippingPlanes=p.clippingPlanes,E.clipIntersection=p.clipIntersection,E.displacementMap=p.displacementMap,E.displacementScale=p.displacementScale,E.displacementBias=p.displacementBias,E.wireframeLinewidth=p.wireframeLinewidth,E.linewidth=p.linewidth,v.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let I=n.properties.get(E);I.light=v}return E}function M(x,p,v,A,E,T){if(x.visible===!1)return;if(x.layers.test(E)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&T===hr)&&(!x.frustumCulled||x.intersectsFrustum(i))){x.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,x.matrixWorld);let L=t.update(x),D=x.material;if(Array.isArray(D)){let W=L.groups;for(let z=0,X=W.length;z<X;z++){let O=W[z],Z=D[O.materialIndex];if(Z&&Z.visible){let tt=S(x,Z,A,T);x.onBeforeShadow(n,x,p,v,L,tt,O),n.renderBufferDirect(v,null,L,tt,x,O),x.onAfterShadow(n,x,p,v,L,tt,O)}}}else if(D.visible){let W=S(x,D,A,T);x.onBeforeShadow(n,x,p,v,L,W,null),n.renderBufferDirect(v,null,L,W,x,null),x.onAfterShadow(n,x,p,v,L,W,null)}}let U=x.children;for(let L=0,D=U.length;L<D;L++)M(U[L],p,v,A,E,T)}function w(x){x.target.removeEventListener("dispose",w);for(let v in c){let A=c[v],E=x.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function P2(n,t){function e(){let B=!1,lt=new pe,st=null,Rt=new pe(0,0,0,0);return{setMask:function(bt){st!==bt&&!B&&(n.colorMask(bt,bt,bt,bt),st=bt)},setLocked:function(bt){B=bt},setClear:function(bt,At,Xt,re,Mt){Mt===!0&&(bt*=re,At*=re,Xt*=re),lt.set(bt,At,Xt,re),Rt.equals(lt)===!1&&(n.clearColor(bt,At,Xt,re),Rt.copy(lt))},reset:function(){B=!1,st=null,Rt.set(-1,0,0,0)}}}function i(){let B=!1,lt=!1,st=null,Rt=null,bt=null;return{setReversed:function(At){if(lt!==At){let Xt=t.get("EXT_clip_control");At?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),lt=At;let re=bt;bt=null,this.setClear(re)}},getReversed:function(){return lt},setTest:function(At){At?F(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(At){st!==At&&!B&&(n.depthMask(At),st=At)},setFunc:function(At){if(lt&&(At=_f[At]),Rt!==At){switch(At){case Ja:n.depthFunc(n.NEVER);break;case to:n.depthFunc(n.ALWAYS);break;case eo:n.depthFunc(n.LESS);break;case nr:n.depthFunc(n.LEQUAL);break;case no:n.depthFunc(n.EQUAL);break;case io:n.depthFunc(n.GEQUAL);break;case ir:n.depthFunc(n.GREATER);break;case so:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Rt=At}},setLocked:function(At){B=At},setClear:function(At){bt!==At&&(bt=At,lt&&(At=1-At),n.clearDepth(At))},reset:function(){B=!1,st=null,Rt=null,bt=null,lt=!1}}}function s(){let B=!1,lt=null,st=null,Rt=null,bt=null,At=null,Xt=null,re=null,Mt=null;return{setTest:function(Zt){B||(Zt?F(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(Zt){lt!==Zt&&!B&&(n.stencilMask(Zt),lt=Zt)},setFunc:function(Zt,ie,Pt){(st!==Zt||Rt!==ie||bt!==Pt)&&(n.stencilFunc(Zt,ie,Pt),st=Zt,Rt=ie,bt=Pt)},setOp:function(Zt,ie,Pt){(At!==Zt||Xt!==ie||re!==Pt)&&(n.stencilOp(Zt,ie,Pt),At=Zt,Xt=ie,re=Pt)},setLocked:function(Zt){B=Zt},setClear:function(Zt){Mt!==Zt&&(n.clearStencil(Zt),Mt=Zt)},reset:function(){B=!1,lt=null,st=null,Rt=null,bt=null,At=null,Xt=null,re=null,Mt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,_=[],b=null,m=!1,g=null,y=null,S=null,M=null,w=null,x=null,p=null,v=new Ft(0,0,0),A=0,E=!1,T=null,I=null,U=null,L=null,D=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,X=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=X>=1):O.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=X>=2);let Z=null,tt={},dt=n.getParameter(n.SCISSOR_BOX),pt=n.getParameter(n.VIEWPORT),q=new pe().fromArray(dt),xt=new pe().fromArray(pt);function Et(B,lt,st,Rt){let bt=new Uint8Array(4),At=n.createTexture();n.bindTexture(B,At),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xt=0;Xt<st;Xt++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,Rt,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D(lt+Xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return At}let Bt={};Bt[n.TEXTURE_2D]=Et(n.TEXTURE_2D,n.TEXTURE_2D,1),Bt[n.TEXTURE_CUBE_MAP]=Et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[n.TEXTURE_2D_ARRAY]=Et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Bt[n.TEXTURE_3D]=Et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),F(n.DEPTH_TEST),a.setFunc(nr),ht(!1),j(Rc),F(n.CULL_FACE),Q(Ts);function F(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function gt(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function Ht(B,lt){return f[B]!==lt?(n.bindFramebuffer(B,lt),f[B]=lt,B===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=lt),B===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function N(B,lt){let st=_,Rt=!1;if(B){st=d.get(lt),st===void 0&&(st=[],d.set(lt,st));let bt=B.textures;if(st.length!==bt.length||st[0]!==n.COLOR_ATTACHMENT0){for(let At=0,Xt=bt.length;At<Xt;At++)st[At]=n.COLOR_ATTACHMENT0+At;st.length=bt.length,Rt=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,Rt=!0);Rt&&n.drawBuffers(st)}function V(B){return b!==B?(n.useProgram(B),b=B,!0):!1}let nt={[rn]:n.FUNC_ADD,[Gu]:n.FUNC_SUBTRACT,[Vu]:n.FUNC_REVERSE_SUBTRACT};nt[Hu]=n.MIN,nt[Wu]=n.MAX;let J={[Gn]:n.ZERO,[Sn]:n.ONE,[Xu]:n.SRC_COLOR,[In]:n.SRC_ALPHA,[ju]:n.SRC_ALPHA_SATURATE,[Ku]:n.DST_COLOR,[Yu]:n.DST_ALPHA,[qu]:n.ONE_MINUS_SRC_COLOR,[Jn]:n.ONE_MINUS_SRC_ALPHA,[$u]:n.ONE_MINUS_DST_COLOR,[Zu]:n.ONE_MINUS_DST_ALPHA,[Qu]:n.CONSTANT_COLOR,[Ju]:n.ONE_MINUS_CONSTANT_COLOR,[tf]:n.CONSTANT_ALPHA,[ef]:n.ONE_MINUS_CONSTANT_ALPHA};function Q(B,lt,st,Rt,bt,At,Xt,re,Mt,Zt){if(B===Ts){m===!0&&(gt(n.BLEND),m=!1);return}if(m===!1&&(F(n.BLEND),m=!0),B!==kn){if(B!==g||Zt!==E){if((y!==rn||w!==rn)&&(n.blendEquation(n.FUNC_ADD),y=rn,w=rn),Zt)switch(B){case ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cc:n.blendFunc(n.ONE,n.ONE);break;case Ic:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Jt("WebGLState: Invalid blending: ",B);break}else switch(B){case ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ic:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lc:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",B);break}S=null,M=null,x=null,p=null,v.set(0,0,0),A=0,g=B,E=Zt}return}bt=bt||lt,At=At||st,Xt=Xt||Rt,(lt!==y||bt!==w)&&(n.blendEquationSeparate(nt[lt],nt[bt]),y=lt,w=bt),(st!==S||Rt!==M||At!==x||Xt!==p)&&(n.blendFuncSeparate(J[st],J[Rt],J[At],J[Xt]),S=st,M=Rt,x=At,p=Xt),(re.equals(v)===!1||Mt!==A)&&(n.blendColor(re.r,re.g,re.b,Mt),v.copy(re),A=Mt),g=B,E=!1}function it(B,lt){B.side===ui?gt(n.CULL_FACE):F(n.CULL_FACE);let st=B.side===_n;lt&&(st=!st),ht(st),B.blending===ur&&B.transparent===!1?Q(Ts):Q(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Rt=B.stencilWrite;o.setTest(Rt),Rt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ft(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?F(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ht(B){T!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),T=B)}function j(B){B!==Bu?(F(n.CULL_FACE),B!==I&&(B===Rc?n.cullFace(n.BACK):B===zu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),I=B}function mt(B){B!==U&&(z&&n.lineWidth(B),U=B)}function ft(B,lt,st){B?(F(n.POLYGON_OFFSET_FILL),(L!==lt||D!==st)&&(L=lt,D=st,a.getReversed()&&(lt=-lt,st=-st),n.polygonOffset(lt,st))):gt(n.POLYGON_OFFSET_FILL)}function yt(B){B?F(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function ut(B){B===void 0&&(B=n.TEXTURE0+W-1),Z!==B&&(n.activeTexture(B),Z=B)}function Ut(B,lt,st){st===void 0&&(Z===null?st=n.TEXTURE0+W-1:st=Z);let Rt=tt[st];Rt===void 0&&(Rt={type:void 0,texture:void 0},tt[st]=Rt),(Rt.type!==B||Rt.texture!==lt)&&(Z!==st&&(n.activeTexture(st),Z=st),n.bindTexture(B,lt||Bt[B]),Rt.type=B,Rt.texture=lt)}function k(){let B=tt[Z];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Yt(){try{n.compressedTexImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function St(){try{n.compressedTexImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function qt(){try{n.texSubImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function vt(){try{n.texSubImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function xe(){try{n.compressedTexSubImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function Ot(){try{n.compressedTexSubImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function Wt(){try{n.texStorage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function P(){try{n.texStorage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function R(){try{n.texImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function K(){try{n.texImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function _t(B){return h[B]!==void 0?h[B]:n.getParameter(B)}function ct(B,lt){h[B]!==lt&&(n.pixelStorei(B,lt),h[B]=lt)}function wt(B){q.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),q.copy(B))}function It(B){xt.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),xt.copy(B))}function rt(B,lt){let st=c.get(lt);st===void 0&&(st=new WeakMap,c.set(lt,st));let Rt=st.get(B);Rt===void 0&&(Rt=n.getUniformBlockIndex(lt,B.name),n.uniformBlockBinding(lt,Rt,Rt),st.set(B,Rt))}function ot(B,lt,st){let bt=c.get(lt).get(B);l[bt]!==st&&(n.bindBufferBase(n.UNIFORM_BUFFER,bt,st),l[bt]=st)}function Tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},Z=null,tt={},f={},l={},d=new WeakMap,_=[],b=null,m=!1,g=null,y=null,S=null,M=null,w=null,x=null,p=null,v=new Ft(0,0,0),A=0,E=!1,T=null,I=null,U=null,L=null,D=null,q.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:F,disable:gt,bindFramebuffer:Ht,drawBuffers:N,useProgram:V,setBlending:Q,setMaterial:it,setFlipSided:ht,setCullFace:j,setLineWidth:mt,setPolygonOffset:ft,setScissorTest:yt,activeTexture:ut,bindTexture:Ut,unbindTexture:k,compressedTexImage2D:Yt,compressedTexImage3D:St,texImage2D:R,texImage3D:K,pixelStorei:ct,getParameter:_t,updateUBOMapping:rt,uniformBlockBinding:ot,texStorage2D:Wt,texStorage3D:P,texSubImage2D:qt,texSubImage3D:vt,compressedTexSubImage2D:xe,compressedTexSubImage3D:Ot,scissor:wt,viewport:It,reset:Tt}}function D2(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,u=new WeakMap,h=new Set,f,d=new WeakMap,_=new Set,b=new FinalizationRegistry(P=>_.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,R){return m?new OffscreenCanvas(P,R):Gr("canvas")}function y(P,R,K){let _t=1,ct=Wt(P);if((ct.width>K||ct.height>K)&&(_t=K/Math.max(ct.width,ct.height)),_t<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let wt=Math.floor(_t*ct.width),It=Math.floor(_t*ct.height);f===void 0&&(f=g(wt,It));let rt=R?g(wt,It):f;return rt.width=wt,rt.height=It,rt.getContext("2d").drawImage(P,0,0,wt,It),Qt("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+wt+"x"+It+")."),rt}else return"data"in P&&Qt("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),P;return P}function S(P){return P.generateMipmaps}function M(P){n.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(P,R,K,_t,ct,wt=!1){if(P!==null){if(n[P]!==void 0)return n[P];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let It;_t&&(It=t.get("EXT_texture_norm16"),It||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=R;if(R===n.RED&&(K===n.FLOAT&&(rt=n.R32F),K===n.HALF_FLOAT&&(rt=n.R16F),K===n.UNSIGNED_BYTE&&(rt=n.R8),K===n.UNSIGNED_SHORT&&It&&(rt=It.R16_EXT),K===n.SHORT&&It&&(rt=It.R16_SNORM_EXT)),R===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(rt=n.R8UI),K===n.UNSIGNED_SHORT&&(rt=n.R16UI),K===n.UNSIGNED_INT&&(rt=n.R32UI),K===n.BYTE&&(rt=n.R8I),K===n.SHORT&&(rt=n.R16I),K===n.INT&&(rt=n.R32I)),R===n.RG&&(K===n.FLOAT&&(rt=n.RG32F),K===n.HALF_FLOAT&&(rt=n.RG16F),K===n.UNSIGNED_BYTE&&(rt=n.RG8),K===n.UNSIGNED_SHORT&&It&&(rt=It.RG16_EXT),K===n.SHORT&&It&&(rt=It.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(rt=n.RG8UI),K===n.UNSIGNED_SHORT&&(rt=n.RG16UI),K===n.UNSIGNED_INT&&(rt=n.RG32UI),K===n.BYTE&&(rt=n.RG8I),K===n.SHORT&&(rt=n.RG16I),K===n.INT&&(rt=n.RG32I)),R===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(rt=n.RGB8UI),K===n.UNSIGNED_SHORT&&(rt=n.RGB16UI),K===n.UNSIGNED_INT&&(rt=n.RGB32UI),K===n.BYTE&&(rt=n.RGB8I),K===n.SHORT&&(rt=n.RGB16I),K===n.INT&&(rt=n.RGB32I)),R===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(rt=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(rt=n.RGBA16UI),K===n.UNSIGNED_INT&&(rt=n.RGBA32UI),K===n.BYTE&&(rt=n.RGBA8I),K===n.SHORT&&(rt=n.RGBA16I),K===n.INT&&(rt=n.RGBA32I)),R===n.RGB&&(K===n.UNSIGNED_SHORT&&It&&(rt=It.RGB16_EXT),K===n.SHORT&&It&&(rt=It.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(rt=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(rt=n.R11F_G11F_B10F)),R===n.RGBA){let ot=wt?kr:ae.getTransfer(ct);K===n.FLOAT&&(rt=n.RGBA32F),K===n.HALF_FLOAT&&(rt=n.RGBA16F),K===n.UNSIGNED_BYTE&&(rt=ot===ve?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&It&&(rt=It.RGBA16_EXT),K===n.SHORT&&It&&(rt=It.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function p(P,R){let K;return P?R===null||R===Ln||R===Cs?K=n.DEPTH24_STENCIL8:R===Vn?K=n.DEPTH32F_STENCIL8:R===dr&&(K=n.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ln||R===Cs?K=n.DEPTH_COMPONENT24:R===Vn?K=n.DEPTH_COMPONENT32F:R===dr&&(K=n.DEPTH_COMPONENT16),K}function v(P,R){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==Me&&P.minFilter!==ze?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function A(P){let R=new WeakRef(P);i.get(P).__ref=R,_.add(R),b.register(P,R,R)}function E(P){let R=i.get(P).__ref;R!==void 0&&(_.delete(R),b.unregister(R))}function T(P){U(P.target)}function I(P){L(P.target)}function U(P){P.removeEventListener("dispose",T),E(P),W(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function L(P){P.removeEventListener("dispose",I),E(P),X(P)}function D(){for(let P of _){let R=P.deref();R!==void 0&&(R.isRenderTarget===!0?L(R):U(R))}_.clear(),h.clear()}function W(P){let R=i.get(P);if(R.__webglInit===void 0)return;let K=P.source,_t=d.get(K);if(_t){let ct=_t[R.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&z(P),Object.keys(_t).length===0&&d.delete(K)}i.remove(P)}function z(P){let R=i.get(P);n.deleteTexture(R.__webglTexture);let K=P.source,_t=d.get(K);delete _t[R.__cacheKey],a.memory.textures--}function X(P){let R=i.get(P);R.__depthDisposeCallback&&R.__depthDisposeCallback();let K=P.depthTexture;if(K&&K.renderTarget===P&&U(K),P.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(R.__webglFramebuffer[ct]))for(let wt=0;wt<R.__webglFramebuffer[ct].length;wt++)n.deleteFramebuffer(R.__webglFramebuffer[ct][wt]);else n.deleteFramebuffer(R.__webglFramebuffer[ct]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[ct])}else{if(Array.isArray(R.__webglFramebuffer))for(let ct=0;ct<R.__webglFramebuffer.length;ct++)n.deleteFramebuffer(R.__webglFramebuffer[ct]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ct=0;ct<R.__webglColorRenderbuffer.length;ct++)R.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[ct]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let _t=P.textures;for(let ct=0,wt=_t.length;ct<wt;ct++){let It=i.get(_t[ct]);It.__webglTexture&&(n.deleteTexture(It.__webglTexture),a.memory.textures--),i.remove(_t[ct])}i.remove(P)}let O=0;function Z(){O=0}function tt(){return O}function dt(P){O=P}function pt(){let P=O;return P>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,P}function q(P){let R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.mipmapsAutoUpdate),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function xt(P,R){let K=i.get(P);if(P.isVideoTexture&&xe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){let _t=P.image;if(_t===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{it(K,P,R);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+R)}function Et(P,R){let K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){it(K,P,R);return}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+R)}function Bt(P,R){let K=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){it(K,P,R);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+R)}function F(P,R){let K=i.get(P);if(P.version>0&&K.__version!==P.version){ht(K,P,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+R)}let gt={[ro]:n.REPEAT,[Un]:n.CLAMP_TO_EDGE,[ao]:n.MIRRORED_REPEAT},Ht={[Me]:n.NEAREST,[rf]:n.NEAREST_MIPMAP_NEAREST,[ia]:n.NEAREST_MIPMAP_LINEAR,[ze]:n.LINEAR,[Do]:n.LINEAR_MIPMAP_NEAREST,[ti]:n.LINEAR_MIPMAP_LINEAR},N={[cf]:n.NEVER,[Zc]:n.ALWAYS,[hf]:n.LESS,[qc]:n.LEQUAL,[uf]:n.EQUAL,[Yc]:n.GEQUAL,[ff]:n.GREATER,[df]:n.NOTEQUAL};function V(P,R){if(R.type===Vn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===ze||R.magFilter===Do||R.magFilter===ia||R.magFilter===ti||R.minFilter===ze||R.minFilter===Do||R.minFilter===ia||R.minFilter===ti)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,gt[R.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,gt[R.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,gt[R.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Ht[R.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Ht[R.minFilter]),R.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,N[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Me||R.minFilter!==ia&&R.minFilter!==ti||R.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function nt(P,R){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",T),A(R));let _t=R.source,ct=d.get(_t);ct===void 0&&(ct={},d.set(_t,ct));let wt=q(R);if(wt!==P.__cacheKey){ct[wt]===void 0&&(ct[wt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ct[wt].usedTimes++;let It=ct[P.__cacheKey];It!==void 0&&(ct[P.__cacheKey].usedTimes--,It.usedTimes===0&&z(R)),P.__cacheKey=wt,P.__webglTexture=ct[wt].texture}return K}function J(P,R,K){return Math.floor(Math.floor(P/K)/R)}function Q(P,R,K,_t){let wt=P.updateRanges;if(wt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,K,_t,R.data);else{wt.sort((B,lt)=>B.start-lt.start);let It=0;for(let B=1;B<wt.length;B++){let lt=wt[It],st=wt[B],Rt=lt.start+lt.count,bt=J(st.start,R.width,4),At=J(lt.start,R.width,4);st.start<=Rt+1&&bt===At&&J(st.start+st.count-1,R.width,4)===bt?lt.count=Math.max(lt.count,st.start+st.count-lt.start):(++It,wt[It]=st)}wt.length=It+1;let rt=e.getParameter(n.UNPACK_ROW_LENGTH),ot=e.getParameter(n.UNPACK_SKIP_PIXELS),Tt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let B=0,lt=wt.length;B<lt;B++){let st=wt[B],Rt=Math.floor(st.start/4),bt=Math.ceil(st.count/4),At=Rt%R.width,Xt=Math.floor(Rt/R.width),re=bt,Mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,At),e.pixelStorei(n.UNPACK_SKIP_ROWS,Xt),e.texSubImage2D(n.TEXTURE_2D,0,At,Xt,re,Mt,K,_t,R.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,rt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(n.UNPACK_SKIP_ROWS,Tt)}}function it(P,R,K){let _t=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(_t=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(_t=n.TEXTURE_3D);let ct=nt(P,R),wt=R.source;e.bindTexture(_t,P.__webglTexture,n.TEXTURE0+K);let It=i.get(wt);if(wt.version!==It.__version||ct===!0){if(e.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Mt=ae.getPrimaries(ae.workingColorSpace),Zt=R.colorSpace===Qe?null:ae.getPrimaries(R.colorSpace),ie=R.colorSpace===Qe||Mt===Zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let ot=y(R.image,!1,s.maxTextureSize);ot=Ot(R,ot);let Tt=r.convert(R.format,R.colorSpace),B=r.convert(R.type),lt=x(R.internalFormat,Tt,B,R.normalized,R.colorSpace,R.isVideoTexture);V(_t,R);let st,Rt=R.mipmaps,bt=R.isVideoTexture!==!0,At=It.__version===void 0||ct===!0,Xt=wt.dataReady,re=v(R,ot);if(R.isDepthTexture)lt=p(R.format===Fi,R.type),At&&(bt?e.texStorage2D(n.TEXTURE_2D,1,lt,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,lt,ot.width,ot.height,0,Tt,B,null));else if(R.isDataTexture)if(Rt.length>0){bt&&At&&e.texStorage2D(n.TEXTURE_2D,re,lt,Rt[0].width,Rt[0].height);for(let Mt=0,Zt=Rt.length;Mt<Zt;Mt++)st=Rt[Mt],bt?Xt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,st.width,st.height,Tt,B,st.data):e.texImage2D(n.TEXTURE_2D,Mt,lt,st.width,st.height,0,Tt,B,st.data);R.generateMipmaps=!1}else bt?(At&&e.texStorage2D(n.TEXTURE_2D,re,lt,ot.width,ot.height),Xt&&Q(R,ot,Tt,B)):e.texImage2D(n.TEXTURE_2D,0,lt,ot.width,ot.height,0,Tt,B,ot.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){bt&&At&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,lt,Rt[0].width,Rt[0].height,ot.depth);for(let Mt=0,Zt=Rt.length;Mt<Zt;Mt++)if(st=Rt[Mt],R.format!==Pn)if(Tt!==null)if(bt){if(Xt)if(R.layerUpdates.size>0){let ie=eh(st.width,st.height,R.format,R.type);for(let Pt of R.layerUpdates){let Se=st.data.subarray(Pt*ie/st.data.BYTES_PER_ELEMENT,(Pt+1)*ie/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,Pt,st.width,st.height,1,Tt,Se)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,st.width,st.height,ot.depth,Tt,st.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Mt,lt,st.width,st.height,ot.depth,0,st.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Xt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,st.width,st.height,ot.depth,Tt,B,st.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Mt,lt,st.width,st.height,ot.depth,0,Tt,B,st.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{bt&&At&&e.texStorage2D(n.TEXTURE_2D,re,lt,Rt[0].width,Rt[0].height);for(let Mt=0,Zt=Rt.length;Mt<Zt;Mt++)st=Rt[Mt],R.format!==Pn?Tt!==null?bt?Xt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Mt,0,0,st.width,st.height,Tt,st.data):e.compressedTexImage2D(n.TEXTURE_2D,Mt,lt,st.width,st.height,0,st.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Xt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,st.width,st.height,Tt,B,st.data):e.texImage2D(n.TEXTURE_2D,Mt,lt,st.width,st.height,0,Tt,B,st.data)}else if(R.isDataArrayTexture)if(bt){if(At&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,lt,ot.width,ot.height,ot.depth),Xt)if(R.layerUpdates.size>0){let Mt=eh(ot.width,ot.height,R.format,R.type);for(let Zt of R.layerUpdates){let ie=ot.data.subarray(Zt*Mt/ot.data.BYTES_PER_ELEMENT,(Zt+1)*Mt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Zt,ot.width,ot.height,1,Tt,B,ie)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Tt,B,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,lt,ot.width,ot.height,ot.depth,0,Tt,B,ot.data);else if(R.isData3DTexture)bt?(At&&e.texStorage3D(n.TEXTURE_3D,re,lt,ot.width,ot.height,ot.depth),Xt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Tt,B,ot.data)):e.texImage3D(n.TEXTURE_3D,0,lt,ot.width,ot.height,ot.depth,0,Tt,B,ot.data);else if(R.isFramebufferTexture){if(At)if(bt)e.texStorage2D(n.TEXTURE_2D,re,lt,ot.width,ot.height);else{let Mt=ot.width,Zt=ot.height;for(let ie=0;ie<re;ie++)e.texImage2D(n.TEXTURE_2D,ie,lt,Mt,Zt,0,Tt,B,null),Mt>>=1,Zt>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let Mt=n.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),ot.parentNode!==Mt){Mt.appendChild(ot),h.add(R),Mt.onpaint=Zt=>{let ie=Zt.changedElements;for(let Pt of h)ie.includes(Pt.image)&&(Pt.needsUpdate=!0)},Mt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ot);else{let ie=n.RGBA,Pt=n.RGBA,Se=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ie,Pt,Se,ot)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(bt&&At){let Mt=Wt(Rt[0]);e.texStorage2D(n.TEXTURE_2D,re,lt,Mt.width,Mt.height)}for(let Mt=0,Zt=Rt.length;Mt<Zt;Mt++)st=Rt[Mt],bt?Xt&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Tt,B,st):e.texImage2D(n.TEXTURE_2D,Mt,lt,Tt,B,st);R.generateMipmaps=!1}else if(bt){if(At){let Mt=Wt(ot);e.texStorage2D(n.TEXTURE_2D,re,lt,Mt.width,Mt.height)}Xt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Tt,B,ot)}else e.texImage2D(n.TEXTURE_2D,0,lt,Tt,B,ot);S(R)&&R.mipmapsAutoUpdate===!0&&M(_t),It.__version=wt.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function ht(P,R,K){if(R.image.length!==6)return;let _t=nt(P,R),ct=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+K);let wt=i.get(ct);if(ct.version!==wt.__version||_t===!0){e.activeTexture(n.TEXTURE0+K);let It=ae.getPrimaries(ae.workingColorSpace),rt=R.colorSpace===Qe?null:ae.getPrimaries(R.colorSpace),ot=R.colorSpace===Qe||It===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Tt=R.isCompressedTexture||R.image[0].isCompressedTexture,B=R.image[0]&&R.image[0].isDataTexture,lt=[];for(let Pt=0;Pt<6;Pt++)!Tt&&!B?lt[Pt]=y(R.image[Pt],!0,s.maxCubemapSize):lt[Pt]=B?R.image[Pt].image:R.image[Pt],lt[Pt]=Ot(R,lt[Pt]);let st=lt[0],Rt=r.convert(R.format,R.colorSpace),bt=r.convert(R.type),At=x(R.internalFormat,Rt,bt,R.normalized,R.colorSpace),Xt=R.isVideoTexture!==!0,re=wt.__version===void 0||_t===!0,Mt=ct.dataReady,Zt=v(R,st);V(n.TEXTURE_CUBE_MAP,R);let ie;if(R.isDepthTexture){if(At=p(R.format===Fi,R.type),re)if(Xt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,At,st.width,st.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,st.width,st.height,0,Rt,bt,null)}else if(Tt){Xt&&re&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,At,st.width,st.height);for(let Pt=0;Pt<6;Pt++){ie=lt[Pt].mipmaps;for(let Se=0;Se<ie.length;Se++){let Ke=ie[Se];R.format!==Pn?Rt!==null?Xt?Mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Se,0,0,Ke.width,Ke.height,Rt,Ke.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Se,At,Ke.width,Ke.height,0,Ke.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Se,0,0,Ke.width,Ke.height,Rt,bt,Ke.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Se,At,Ke.width,Ke.height,0,Rt,bt,Ke.data)}}}else{if(ie=R.mipmaps,Xt&&re){ie.length>0&&Zt++;let Pt=Wt(lt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,At,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(B){Xt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,lt[Pt].width,lt[Pt].height,Rt,bt,lt[Pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,lt[Pt].width,lt[Pt].height,0,Rt,bt,lt[Pt].data);for(let Se=0;Se<ie.length;Se++){let Hi=ie[Se].image[Pt].image;Xt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Se+1,0,0,Hi.width,Hi.height,Rt,bt,Hi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Se+1,At,Hi.width,Hi.height,0,Rt,bt,Hi.data)}}else{Xt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,Rt,bt,lt[Pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,Rt,bt,lt[Pt]);for(let Se=0;Se<ie.length;Se++){let Ke=ie[Se];Xt?Mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Se+1,0,0,Rt,bt,Ke.image[Pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Se+1,At,Rt,bt,Ke.image[Pt])}}}S(R)&&R.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),wt.__version=ct.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function j(P,R,K,_t,ct,wt){let It=r.convert(K.format,K.colorSpace),rt=r.convert(K.type),ot=x(K.internalFormat,It,rt,K.normalized,K.colorSpace),Tt=i.get(R),B=i.get(K);if(B.__renderTarget=R,!Tt.__hasExternalTextures){let lt=Math.max(1,R.width>>wt),st=Math.max(1,R.height>>wt);ct===n.TEXTURE_3D||ct===n.TEXTURE_2D_ARRAY?e.texImage3D(ct,wt,ot,lt,st,R.depth,0,It,rt,null):e.texImage2D(ct,wt,ot,lt,st,0,It,rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),vt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,ct,B.__webglTexture,0,qt(R)):(ct===n.TEXTURE_2D||ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_t,ct,B.__webglTexture,wt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(P,R,K){if(n.bindRenderbuffer(n.RENDERBUFFER,P),R.depthBuffer){let _t=R.depthTexture,ct=_t&&_t.isDepthTexture?_t.type:null,wt=p(R.stencilBuffer,ct),It=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;vt(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt(R),wt,R.width,R.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt(R),wt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,wt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,P)}else{let _t=R.textures;for(let ct=0;ct<_t.length;ct++){let wt=_t[ct],It=r.convert(wt.format,wt.colorSpace),rt=r.convert(wt.type),ot=x(wt.internalFormat,It,rt,wt.normalized,wt.colorSpace);vt(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt(R),ot,R.width,R.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt(R),ot,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ot,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ft(P,R,K){let _t=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=i.get(R.depthTexture);ct.__renderTarget=R;let wt=_t?R.depthTexture.image[0]:R.depthTexture.image;(!ct.__webglTexture||wt.width!==R.width||wt.height!==R.height)&&(wt.width=R.width,wt.height=R.height,R.depthTexture.needsUpdate=!0),_t?F(R.depthTexture,0):xt(R.depthTexture,0);let It=ct.__webglTexture,rt=qt(R),ot=_t?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,Tt=R.depthTexture.format===Fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===Ci)vt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Tt,ot,It,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,Tt,ot,It,0);else if(R.depthTexture.format===Fi)vt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Tt,ot,It,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,Tt,ot,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(P){let R=i.get(P),K=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){let _t=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),_t){let ct=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,_t.removeEventListener("dispose",ct)};_t.addEventListener("dispose",ct),R.__depthDisposeCallback=ct}R.__boundDepthTexture=_t}if(P.depthTexture&&!R.__autoAllocateDepthBuffer)if(K)for(let _t=0;_t<6;_t++)ft(R.__webglFramebuffer[_t],P,_t);else P.texture.mipmaps.length>0?ft(R.__webglFramebuffer[0],P,0):ft(R.__webglFramebuffer,P,0);else if(K){R.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[_t]),R.__webglDepthbuffer[_t]===void 0)R.__webglDepthbuffer[_t]=n.createRenderbuffer(),mt(R.__webglDepthbuffer[_t],P,!1);else{let ct=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=R.__webglDepthbuffer[_t];n.bindRenderbuffer(n.RENDERBUFFER,wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,wt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),mt(R.__webglDepthbuffer,P,!1);else{let ct=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,wt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(P,R,K){let _t=i.get(P);R!==void 0&&j(_t.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&yt(P)}function Ut(P){let R=P.texture,K=i.get(P),_t=i.get(R);P.addEventListener("dispose",I),A(P);let ct=P.textures,wt=P.isWebGLCubeRenderTarget===!0,It=ct.length>1;if(It||(_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture()),_t.__version=R.version,a.memory.textures++),wt){K.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(R.mipmaps.length>0){K.__webglFramebuffer[rt]=[];for(let ot=0;ot<R.mipmaps.length;ot++)K.__webglFramebuffer[rt][ot]=n.createFramebuffer()}else K.__webglFramebuffer[rt]=n.createFramebuffer()}else{if(R.mipmaps.length>0){K.__webglFramebuffer=[];for(let rt=0;rt<R.mipmaps.length;rt++)K.__webglFramebuffer[rt]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(It)for(let rt=0,ot=ct.length;rt<ot;rt++){let Tt=i.get(ct[rt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&vt(P)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let rt=0;rt<ct.length;rt++){let ot=ct[rt];K.__webglColorRenderbuffer[rt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[rt]);let Tt=r.convert(ot.format,ot.colorSpace),B=r.convert(ot.type),lt=x(ot.internalFormat,Tt,B,ot.normalized,ot.colorSpace,P.isXRRenderTarget===!0),st=qt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,st,lt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,K.__webglColorRenderbuffer[rt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),mt(K.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(wt){e.bindTexture(n.TEXTURE_CUBE_MAP,_t.__webglTexture),V(n.TEXTURE_CUBE_MAP,R);for(let rt=0;rt<6;rt++)if(R.mipmaps.length>0)for(let ot=0;ot<R.mipmaps.length;ot++)j(K.__webglFramebuffer[rt][ot],P,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ot);else j(K.__webglFramebuffer[rt],P,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);S(R)?M(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(It){for(let rt=0,ot=ct.length;rt<ot;rt++){let Tt=ct[rt],B=i.get(Tt),lt=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,B.__webglTexture),V(lt,Tt),j(K.__webglFramebuffer,P,Tt,n.COLOR_ATTACHMENT0+rt,lt,0),S(Tt)&&M(lt)}e.unbindTexture()}else{let rt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(rt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(rt,_t.__webglTexture),V(rt,R),R.mipmaps.length>0)for(let ot=0;ot<R.mipmaps.length;ot++)j(K.__webglFramebuffer[ot],P,R,n.COLOR_ATTACHMENT0,rt,ot);else j(K.__webglFramebuffer,P,R,n.COLOR_ATTACHMENT0,rt,0);S(R)?M(rt):R.mipmaps.length>0&&n.texParameteri(rt,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&yt(P)}function k(P){let R=P.textures;for(let K=0,_t=R.length;K<_t;K++){let ct=R[K];if(S(ct)&&ct.mipmapsAutoUpdate===!0){let wt=w(P),It=i.get(ct).__webglTexture;e.bindTexture(wt,It),M(wt),e.unbindTexture()}}}let Yt=[];function St(P){if(P.samples>0){if(vt(P)===!1){let R=P.textures,K=P.width,_t=P.height,ct=n.COLOR_BUFFER_BIT,wt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(P),rt=R.length>1;if(rt)for(let Tt=0;Tt<R.length;Tt++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Tt=0;Tt<R.length;Tt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ct|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ct|=n.STENCIL_BUFFER_BIT)),rt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Tt]);let B=i.get(R[Tt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,B,0)}n.blitFramebuffer(0,0,K,_t,0,0,K,_t,ct,n.NEAREST),l===!0&&(Yt.length=0,Yt.push(n.COLOR_ATTACHMENT0+Tt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Yt.push(wt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Yt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),rt)for(let Tt=0;Tt<R.length;Tt++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,It.__webglColorRenderbuffer[Tt]);let B=i.get(R[Tt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,B,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let R=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function qt(P){return Math.min(s.maxSamples,P.samples)}function vt(P){let R=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function xe(P){let R=a.render.frame;u.get(P)!==R&&(u.set(P,R),P.update())}function Ot(P,R){let K=P.colorSpace,_t=P.format,ct=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==Ii&&K!==Qe&&(ae.getTransfer(K)===ve?(_t!==Pn||ct!==He)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",K)),R}function Wt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=pt,this.resetTextureUnits=Z,this.getTextureUnits=tt,this.setTextureUnits=dt,this.setTexture2D=xt,this.setTexture2DArray=Et,this.setTexture3D=Bt,this.setTextureCube=F,this.rebindTextures=ut,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=j,this.useMultisampledRTT=vt,this.dispose=D}function N2(n,t){function e(i,s=Qe){let r,a=ae.getTransfer(s);if(i===He)return n.UNSIGNED_BYTE;if(i===Uo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===kc)return n.BYTE;if(i===Gc)return n.SHORT;if(i===dr)return n.UNSIGNED_SHORT;if(i===No)return n.INT;if(i===Ln)return n.UNSIGNED_INT;if(i===Vn)return n.FLOAT;if(i===ei)return n.HALF_FLOAT;if(i===Wc)return n.ALPHA;if(i===Xc)return n.RGB;if(i===Pn)return n.RGBA;if(i===Ci)return n.DEPTH_COMPONENT;if(i===Fi)return n.DEPTH_STENCIL;if(i===Is)return n.RED;if(i===Oo)return n.RED_INTEGER;if(i===ns)return n.RG;if(i===Bo)return n.RG_INTEGER;if(i===zo)return n.RGBA_INTEGER;if(i===sa||i===ra||i===aa||i===oa)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ko||i===Go||i===Vo||i===Ho)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wo||i===Xo||i===qo||i===Yo||i===Zo||i===la||i===Ko)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wo||i===Xo)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yo)return r.COMPRESSED_R11_EAC;if(i===Zo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===la)return r.COMPRESSED_RG11_EAC;if(i===Ko)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$o||i===jo||i===Qo||i===Jo||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$o)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===el)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===il)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===al)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ol)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ll)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hl||i===ul||i===fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===hl)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dl||i===pl||i===ca||i===ml)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===dl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var U2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F2=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ue({vertexShader:U2,fragmentShader:F2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Rn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends ci{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,_=null,b=typeof XRWebGLBinding<"u",m=new mh,g={},y=e.getContextAttributes(),S=null,M=null,w=[],x=[],p=new te,v=null,A=null,E=new bn;E.viewport=new pe;let T=new bn;T.viewport=new pe;let I=[E,T],U=new Ro,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let xt=w[q];return xt===void 0&&(xt=new or,w[q]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(q){let xt=w[q];return xt===void 0&&(xt=new or,w[q]=xt),xt.getGripSpace()},this.getHand=function(q){let xt=w[q];return xt===void 0&&(xt=new or,w[q]=xt),xt.getHandSpace()};function W(q){let xt=x.indexOf(q.inputSource);if(xt===-1)return;let Et=w[xt];Et!==void 0&&(Et.update(q.inputSource,q.frame,c||a),Et.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",X);for(let q=0;q<w.length;q++){let xt=x[q];xt!==null&&(x[q]=null,w[q].disconnect(xt))}L=null,D=null,m.reset();for(let q in g)delete g[q];if(t.setRenderTarget(S),d=null,f=null,h=null,s=null,M=null,pt.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(p.width,p.height,!1),A!==null){let q=A.camera;q.fov=A.fov,q.zoom=A.zoom,q.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",z),s.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(p),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Bt=null,F=null;y.depth&&(F=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=y.stencil?Fi:Ci,Bt=y.stencil?Cs:Ln);let gt={colorFormat:e.RGBA8,depthFormat:F,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new gn(f.textureWidth,f.textureHeight,{format:Pn,type:He,depthTexture:new jn(f.textureWidth,f.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Et={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new gn(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:He,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),pt.setContext(s),pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(q){for(let xt=0;xt<q.removed.length;xt++){let Et=q.removed[xt],Bt=x.indexOf(Et);Bt>=0&&(x[Bt]=null,w[Bt].disconnect(Et))}for(let xt=0;xt<q.added.length;xt++){let Et=q.added[xt],Bt=x.indexOf(Et);if(Bt===-1){for(let gt=0;gt<w.length;gt++)if(gt>=x.length){x.push(Et),Bt=gt;break}else if(x[gt]===null){x[gt]=Et,Bt=gt;break}if(Bt===-1)break}let F=w[Bt];F&&F.connect(Et)}}function O(q,xt){xt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(xt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let xt=q.near,Et=q.far;m.texture!==null&&(m.depthNear>0&&(xt=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),U.near=T.near=E.near=xt,U.far=T.far=E.far=Et,(L!==U.near||D!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),L=U.near,D=U.far),U.layers.mask=q.layers.mask|6,E.layers.mask=U.layers.mask&-5,T.layers.mask=U.layers.mask&-3;let Bt=q.parent,F=U.cameras;O(U,Bt);for(let gt=0;gt<F.length;gt++)O(F[gt],Bt);U.projectionMatrix.copy(E.projectionMatrix),U.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&q.isPerspectiveCamera&&(A={camera:q,fov:q.fov,zoom:q.zoom}),Z(q,U,Bt)};function Z(q,xt,Et){Et===null?q.matrix.copy(xt.matrixWorld):(q.matrix.copy(Et.matrixWorld),q.matrix.invert(),q.matrix.multiply(xt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(xt.projectionMatrix),q.projectionMatrixInverse.copy(xt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=lo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(q){return g[q]};let tt=null;function dt(q,xt){if(u=xt.getViewerPose(c||a),_=xt,u!==null){let Et=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Bt=!1;Et.length!==U.cameras.length&&(U.cameras.length=0,Bt=!0);for(let N=0;N<Et.length;N++){let V=Et[N],nt=null;if(d!==null)nt=d.getViewport(V);else{let Q=h.getViewSubImage(f,V);nt=Q.viewport,N===0&&(t.setRenderTargetTextures(M,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(M))}let J=I[N];J===void 0&&(J=new bn,J.layers.enable(N),J.viewport=new pe,I[N]=J),J.matrix.fromArray(V.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(V.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(nt.x,nt.y,nt.width,nt.height),N===0&&(U.matrix.copy(J.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Bt===!0&&U.cameras.push(J)}let F=s.enabledFeatures;if(F&&F.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){h=i.getBinding();let N=h.getDepthInformation(Et[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if(F&&F.includes("camera-access")&&b){t.state.unbindTexture(),h=i.getBinding();for(let N=0;N<Et.length;N++){let V=Et[N].camera;if(V){let nt=g[V];nt||(nt=new Kr,g[V]=nt);let J=h.getCameraImage(V);nt.sourceTexture=J}}}}for(let Et=0;Et<w.length;Et++){let Bt=x[Et],F=w[Et];Bt!==null&&F!==void 0&&F.update(Bt,xt,c||a)}tt&&tt(q,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),_=null}let pt=new Xf;pt.setAnimationLoop(dt),this.setAnimationLoop=function(q){tt=q},this.dispose=function(){}}},O2=new me,ed=new ee;ed.set(-1,0,0,0,1,0,0,0,1);function B2(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Qc(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),_(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),b(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===_n&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===_n&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),S=y.envMap,M=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(O2.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ed),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===_n&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function z2(n,t,e,i){let s={},r={};function a(y,S){let M=S.program;i.uniformBlockBinding(y,M,s[y.id])}function o(y,S){let M=s[y.id];M===void 0&&(_(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",m));let w=S.program;i.updateUBOMapping(y,w);let x=t.render.frame;r[y.id]!==x&&(c(y),r[y.id]=x)}function l(y){let S=n.createBuffer(),M=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],M=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let x=0,p=M.length;x<p;x++){let v=M[x];if(Array.isArray(v))for(let A=0,E=v.length;A<E;A++)u(v[A],x,A,w);else u(v,x,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,S,M,w){if(f(y,S,M,w)===!0){let x=y.__offset,p=y.value;if(Array.isArray(p)){let v=0;for(let A=0;A<p.length;A++){let E=p[A],T=b(E,!0);h(E,y.__data,v),v+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else h(p,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,x,y.__data)}}function h(y,S,M){typeof y=="number"||typeof y=="boolean"?S[M]=y:y.isMatrix3?(S[M]=y.elements[0],S[M+1]=y.elements[1],S[M+2]=y.elements[2],S[M+3]=0,S[M+4]=y.elements[3],S[M+5]=y.elements[4],S[M+6]=y.elements[5],S[M+7]=0,S[M+8]=y.elements[6],S[M+9]=y.elements[7],S[M+10]=y.elements[8],S[M+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-M),M):y.toArray(S,M)}function f(y,S,M,w){let x=y.value,p=S+"_"+M;if(Array.isArray(x)){w[p]===void 0&&(w[p]=[]);let v=w[p],A=!1;for(let E=0;E<x.length;E++)d(x[E],v,E)===!0&&(A=!0);return A}return d(x,w,p)}function d(y,S,M){if(S[M]===void 0)return typeof y=="number"||typeof y=="boolean"?S[M]=y:ArrayBuffer.isView(y)?S[M]=y.slice():S[M]=y.clone(),!0;{let w=S[M];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return S[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function _(y){let S=y.uniforms,M=0,w=16;for(let p=0,v=S.length;p<v;p++){let A=Array.isArray(S[p])?S[p]:[S[p]];for(let E=0,T=A.length;E<T;E++){let I=A[E],U=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(S[p])||Array.isArray(I.value),D=M;for(let z=0,X=U.length;z<X;z++){let O=U[z],Z=b(O,L),tt=M%w,dt=tt%Z.boundary,pt=tt+dt;M+=dt,pt!==0&&w-pt<Z.storage&&(M+=w-pt),z===0&&(D=M),M+=Z.storage}let W=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new W((M-D)/Float32Array.BYTES_PER_ELEMENT),I.__offset=D}}let x=M%w;return x>0&&(M+=w-x),y.__size=M,y.__cache={},this}function b(y,S){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let S=y.target;S.removeEventListener("dispose",m),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var k2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function G2(){return di===null&&(di=new hi(k2,16,16,ns,ei),di.name="DFG_LUT",di.minFilter=ze,di.magFilter=ze,di.wrapS=Un,di.wrapT=Un,di.generateMipmaps=!1,di.needsUpdate=!0),di}var mr=class{constructor(t={}){let{canvas:e=mf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=He}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let b=d,m=new Set([zo,Bo,Oo]),g=new Set([He,Ln,dr,Cs,Uo,Fo]),y=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},w=null,x=null,p=[],v=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,T=!1,I=null,U=null,L=null,D=null;this._outputColorSpace=Tn;let W=0,z=0,X=null,O=-1,Z=null,tt=new pe,dt=new pe,pt=null,q=new Ft(0),xt=0,Et=e.width,Bt=e.height,F=1,gt=null,Ht=null,N=new pe(0,0,Et,Bt),V=new pe(0,0,Et,Bt),nt=!1,J=new ji,Q=new fo,it=!1,ht=!1,j=new me,mt=new H,ft=new pe,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function Ut(){return X===null?F:1}let k=i;function Yt(C,G){return e.getContext(C,G)}let St,qt,vt,xe,Ot,Wt,P,R,K,_t,ct,wt,It,rt,ot,Tt,B,lt,st,Rt,bt,At,Xt;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),k===null){let G="webgl2";if(k=Yt(G,C),k===null)throw Yt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(C){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Jt("WebGLRenderer: "+C.message),C}function re(){St=new Q1(k),St.init(),bt=new N2(k,St),qt=new G1(k,St,t,bt),vt=new P2(k,St),qt.reversedDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),U=k.createFramebuffer(),L=k.createFramebuffer(),D=k.createFramebuffer(),xe=new eg(k),Ot=new _2,Wt=new D2(k,St,vt,Ot,qt,bt,xe),P=new j1(E),R=new ip(k),At=new z1(k,R),K=new J1(k,R,xe,At),_t=new ig(k,K,R,At,xe),lt=new ng(k,qt,Wt),ot=new V1(Ot),ct=new x2(E,P,St,qt,At,ot),wt=new B2(E,Ot),It=new v2,rt=new E2(St),B=new B1(E,P,vt,_t,_,l),Tt=new L2(E,_t,qt),Xt=new z2(k,xe,qt,vt),st=new k1(k,St,xe),Rt=new tg(k,St,xe),xe.programs=ct.programs,E.capabilities=qt,E.extensions=St,E.properties=Ot,E.renderLists=It,E.shadowMap=Tt,E.state=vt,E.info=xe}b!==He&&(A=new rg(b,e.width,e.height,o,s,r));let Mt=new gh(E,k);this.xr=Mt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let C=St.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=St.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(C){C!==void 0&&(F=C,this.setSize(Et,Bt,!1))},this.getSize=function(C){return C.set(Et,Bt)},this.setSize=function(C,G,et=!0){if(Mt.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=C,Bt=G,e.width=Math.floor(C*F),e.height=Math.floor(G*F),et===!0&&(e.style.width=C+"px",e.style.height=G+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(Et*F,Bt*F).floor()},this.setDrawingBufferSize=function(C,G,et){Et=C,Bt=G,F=et,e.width=Math.floor(C*et),e.height=Math.floor(G*et),this.setViewport(0,0,C,G)},this.setEffects=function(C){if(b===He){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let G=0;G<C.length;G++)if(C[G].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(tt)},this.getViewport=function(C){return C.copy(N)},this.setViewport=function(C,G,et,Y){C.isVector4?N.set(C.x,C.y,C.z,C.w):N.set(C,G,et,Y),vt.viewport(tt.copy(N).multiplyScalar(Ut()).round())},this.getScissor=function(C){return C.copy(V)},this.setScissor=function(C,G,et,Y){C.isVector4?V.set(C.x,C.y,C.z,C.w):V.set(C,G,et,Y),vt.scissor(dt.copy(V).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(C){vt.setScissorTest(nt=C)},this.setOpaqueSort=function(C){gt=C},this.setTransparentSort=function(C){Ht=C},this.getClearColor=function(C){return C.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,et=!0){let Y=0;if(C){let $=!1;if(X!==null){let Lt=X.texture.format;$=m.has(Lt)}if($){let Lt=X.texture.type,zt=g.has(Lt),Ct=B.getClearColor(),Nt=B.getClearAlpha(),Vt=Ct.r,ne=Ct.g,ue=Ct.b;zt?(y[0]=Vt,y[1]=ne,y[2]=ue,y[3]=Nt,k.clearBufferuiv(k.COLOR,0,y)):(S[0]=Vt,S[1]=ne,S[2]=ue,S[3]=Nt,k.clearBufferiv(k.COLOR,0,S))}else Y|=k.COLOR_BUFFER_BIT}G&&(Y|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),I=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),B.dispose(),It.dispose(),rt.dispose(),Wt.dispose(),Ot.dispose(),P.dispose(),_t.dispose(),K.dispose(),At.dispose(),Xt.dispose(),ct.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",eu),Mt.removeEventListener("sessionend",nu),us.stop()};function Zt(C){C.preventDefault(),$c("WebGLRenderer: Context Lost."),T=!0}function ie(){$c("WebGLRenderer: Context Restored."),T=!1;let C=xe.autoReset,G=Tt.enabled,et=Tt.autoUpdate,Y=Tt.needsUpdate,$=Tt.type;re(),xe.autoReset=C,Tt.enabled=G,Tt.autoUpdate=et,Tt.needsUpdate=Y,Tt.type=$}function Pt(C){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Se(C){let G=C.target;G.removeEventListener("dispose",Se),Ke(G)}function Ke(C){Hi(C),Ot.remove(C)}function Hi(C){let G=Ot.get(C).programs;G!==void 0&&(G.forEach(function(et){ct.releaseProgram(et)}),C.isShaderMaterial&&ct.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,et,Y,$,Lt){G===null&&(G=yt);let zt=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ct=p0(C,G,et,Y,$);vt.setMaterial(Y,zt);let Nt=et.index,Vt=1;if(Y.wireframe===!0){if(Nt=K.getWireframeAttribute(et),Nt===void 0)return;Vt=2}let ne=et.drawRange,ue=et.attributes.position,kt=ne.start*Vt,fe=(ne.start+ne.count)*Vt;Lt!==null&&(kt=Math.max(kt,Lt.start*Vt),fe=Math.min(fe,(Lt.start+Lt.count)*Vt)),Nt!==null?(kt=Math.max(kt,0),fe=Math.min(fe,Nt.count)):ue!=null&&(kt=Math.max(kt,0),fe=Math.min(fe,ue.count));let Oe=fe-kt;if(Oe<0||Oe===1/0)return;At.setup($,Y,Ct,et,Nt);let Ce,Ee=st;if(Nt!==null&&(Ce=R.get(Nt),Ee=Rt,Ee.setIndex(Ce)),$.isMesh)Y.wireframe===!0?(vt.setLineWidth(Y.wireframeLinewidth*Ut()),Ee.setMode(k.LINES)):Ee.setMode(k.TRIANGLES);else if($.isLine){let ln=Y.linewidth;ln===void 0&&(ln=1),vt.setLineWidth(ln*Ut()),$.isLineSegments?Ee.setMode(k.LINES):$.isLineLoop?Ee.setMode(k.LINE_LOOP):Ee.setMode(k.LINE_STRIP)}else $.isPoints?Ee.setMode(k.POINTS):$.isSprite&&Ee.setMode(k.TRIANGLES);if($.isBatchedMesh)if(St.get("WEBGL_multi_draw"))Ee.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let ln=$._multiDrawStarts,Gt=$._multiDrawCounts,pn=$._multiDrawCount,_e=Nt?R.get(Nt).bytesPerElement:1,fs=Ot.get(Y).currentProgram.getUniforms();for(let cn=0;cn<pn;cn++)fs.setValue(k,"_gl_DrawID",cn),Ee.render(ln[cn]/_e,Gt[cn])}else if($.isInstancedMesh)Ee.renderInstances(kt,Oe,$.count);else if(et.isInstancedBufferGeometry){let ln=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Gt=Math.min(et.instanceCount,ln);Ee.renderInstances(kt,Oe,Gt)}else Ee.render(kt,Oe)};function tu(C,G,et,Y){I!==null&&C.isNodeMaterial&&I.setObject(Y,C),it===!0&&ot.setState(C,et,!1),C.transparent===!0&&C.side===ui&&C.forceSinglePass===!1?(C.side=_n,C.needsUpdate=!0,Lr(C,G,Y),C.side=es,C.needsUpdate=!0,Lr(C,G,Y),C.side=ui):Lr(C,G,Y)}this.compile=function(C,G,et=null){et===null&&(et=C),I!==null&&I.renderStart(C,G,et),x=rt.get(et),x.init(G),v.push(x),et.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(x.pushLight($),$.castShadow&&x.pushShadow($))}),C!==et&&C.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(x.pushLight($),$.castShadow&&x.pushShadow($))}),x.setupLights(),I!==null&&I.updateLights(x.state.lightsArray),ht=this.localClippingEnabled,it=ot.init(this.clippingPlanes,ht),it===!0&&ot.setGlobalState(this.clippingPlanes,G),I!==null&&Tt.render(x.state.shadowsArray,et,G);let Y=new Set;return C.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Lt=$.material;if(Lt)if(Array.isArray(Lt))for(let zt=0;zt<Lt.length;zt++){let Ct=Lt[zt];tu(Ct,et,G,$),Y.add(Ct)}else tu(Lt,et,G,$),Y.add(Lt)}),x=v.pop(),I!==null&&I.renderEnd(),Y},this.compileAsync=function(C,G,et=null){let Y=this.compile(C,G,et);return new Promise($=>{function Lt(){if(Y.forEach(function(zt){let Nt=Ot.get(zt).currentProgram;(Nt===void 0||Nt.isReady())&&Y.delete(zt)}),Y.size===0){$(C);return}setTimeout(Lt,10)}St.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let Kl=null;function f0(C){Kl&&Kl(C)}function eu(){us.stop()}function nu(){us.start()}let us=new Xf;us.setAnimationLoop(f0),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(C){Kl=C,Mt.setAnimationLoop(C),C===null?us.stop():us.start()},Mt.addEventListener("sessionstart",eu),Mt.addEventListener("sessionend",nu),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;I!==null&&I.renderStart(C,G);let et=Mt.enabled===!0&&Mt.isPresenting===!0,Y=A!==null&&(X===null||et)&&A.begin(E,X);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(G),G=Mt.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,G,X),x=rt.get(C,v.length),x.init(G),x.state.textureUnits=Wt.getTextureUnits(),v.push(x),j.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Q.setFromArrayCamera(G):J.setFromProjectionMatrix(j,Fn,G.reversedDepth),ht=this.localClippingEnabled,it=ot.init(this.clippingPlanes,ht),w=It.get(C,p.length),w.init(),p.push(w),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let zt=E.xr.getDepthSensingMesh();zt!==null&&$l(zt,G,-1/0,E.sortObjects)}$l(C,G,0,E.sortObjects),w.finish(),I!==null&&I.updateLights(x.state.lightsArray),E.sortObjects===!0&&w.sort(gt,Ht),ut=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,ut&&B.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),it===!0&&ot.beginShadows();let $=x.state.shadowsArray;if(Tt.render($,C,G),it===!0&&ot.endShadows(),(Y&&A.hasRenderPass())===!1){let zt=w.opaque,Ct=w.transmissive;if(x.setupLights(),G.isArrayCamera){let Nt=G.cameras;if(Ct.length>0)for(let Vt=0,ne=Nt.length;Vt<ne;Vt++){let ue=Nt[Vt];su(zt,Ct,C,ue)}ut&&B.render(C);for(let Vt=0,ne=Nt.length;Vt<ne;Vt++){let ue=Nt[Vt];iu(w,C,ue,ue.viewport)}}else Ct.length>0&&su(zt,Ct,C,G),ut&&B.render(C),iu(w,C,G)}X!==null&&z===0&&(Wt.updateMultisampleRenderTarget(X),Wt.updateRenderTargetMipmap(X)),Y&&A.end(E),C.isScene===!0&&C.onAfterRender(E,C,G),At.resetDefaultState(),O=-1,Z=null,v.pop(),v.length>0?(x=v[v.length-1],Wt.setTextureUnits(x.state.textureUnits),it===!0&&ot.setGlobalState(E.clippingPlanes,x.state.camera)):x=null,p.pop(),p.length>0?w=p[p.length-1]:w=null,I!==null&&I.renderEnd()};function $l(C,G,et,Y){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)et=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)x.pushLight(C),C.castShadow&&x.pushShadow(C);else if(C.isSprite){let zt=G.isArrayCamera?Q:J;if(!C.frustumCulled||C.intersectsFrustum(zt)){Y&&ft.setFromMatrixPosition(C.matrixWorld).applyMatrix4(j);let Ct=_t.update(C),Nt=C.material;Nt.visible&&w.push(C,Ct,Nt,et,ft.z,null,G)}}else if(C.isMesh||C.isLine||C.isPoints){let zt=G.isArrayCamera?Q:J;if(!C.frustumCulled||C.intersectsFrustum(zt)){let Ct=_t.update(C),Nt=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ft.copy(C.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),ft.copy(Ct.boundingSphere.center)),ft.applyMatrix4(C.matrixWorld).applyMatrix4(j)),Array.isArray(Nt)){let Vt=Ct.groups;for(let ne=0,ue=Vt.length;ne<ue;ne++){let kt=Vt[ne],fe=Nt[kt.materialIndex];fe&&fe.visible&&w.push(C,Ct,fe,et,ft.z,kt,G)}}else Nt.visible&&w.push(C,Ct,Nt,et,ft.z,null,G)}}}let Lt=C.children;for(let zt=0,Ct=Lt.length;zt<Ct;zt++)$l(Lt[zt],G,et,Y)}function iu(C,G,et,Y){let{opaque:$,transmissive:Lt,transparent:zt}=C;x.setupLightsView(et),it===!0&&ot.setGlobalState(E.clippingPlanes,et),Y&&vt.viewport(tt.copy(Y)),$.length>0&&Ea($,G,et),Lt.length>0&&Ea(Lt,G,et),zt.length>0&&Ea(zt,G,et),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function su(C,G,et,Y){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[Y.id]===void 0){let kt=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[Y.id]=new gn(1,1,{generateMipmaps:!0,type:kt?ei:He,minFilter:ti,samples:Math.max(4,qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let Lt=x.state.transmissionRenderTarget[Y.id],zt=Y.viewport||tt;Lt.setSize(zt.z*E.transmissionResolutionScale,zt.w*E.transmissionResolutionScale);let Ct=E.getRenderTarget(),Nt=E.getActiveCubeFace(),Vt=E.getActiveMipmapLevel();E.setRenderTarget(Lt),E.getClearColor(q),xt=E.getClearAlpha(),xt<1&&E.setClearColor(16777215,.5),E.clear(),ut&&B.render(et);let ne=E.toneMapping;E.toneMapping=fi;let ue=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),x.setupLightsView(Y),it===!0&&ot.setGlobalState(E.clippingPlanes,Y),Ea(C,et,Y),Wt.updateMultisampleRenderTarget(Lt),Wt.updateRenderTargetMipmap(Lt),St.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let fe=0,Oe=G.length;fe<Oe;fe++){let Ce=G[fe],{object:Ee,geometry:ln,material:Gt,group:pn}=Ce;if(Gt.side===ui&&Ee.layers.test(Y.layers)){let _e=Gt.side;Gt.side=_n,Gt.needsUpdate=!0,ru(Ee,et,Y,ln,Gt,pn),Gt.side=_e,Gt.needsUpdate=!0,kt=!0}}kt===!0&&(Wt.updateMultisampleRenderTarget(Lt),Wt.updateRenderTargetMipmap(Lt))}E.setRenderTarget(Ct,Nt,Vt),E.setClearColor(q,xt),ue!==void 0&&(Y.viewport=ue),E.toneMapping=ne}function Ea(C,G,et){let Y=G.isScene===!0?G.overrideMaterial:null;for(let $=0,Lt=C.length;$<Lt;$++){let zt=C[$],{object:Ct,geometry:Nt,group:Vt}=zt,ne=zt.material;ne.allowOverride===!0&&Y!==null&&(ne=Y),Ct.layers.test(et.layers)&&ru(Ct,G,et,Nt,ne,Vt)}}function ru(C,G,et,Y,$,Lt){I!==null&&$.isNodeMaterial&&I.setObject(C,$),C.onBeforeRender(E,G,et,Y,$,Lt),C.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),$.onBeforeRender(E,G,et,Y,C,Lt),$.transparent===!0&&$.side===ui&&$.forceSinglePass===!1?($.side=_n,$.needsUpdate=!0,E.renderBufferDirect(et,G,Y,$,C,Lt),$.side=es,$.needsUpdate=!0,E.renderBufferDirect(et,G,Y,$,C,Lt),$.side=ui):E.renderBufferDirect(et,G,Y,$,C,Lt),C.onAfterRender(E,G,et,Y,$,Lt)}function au(C){let G=0;for(let et of C)et.texture!==null&&G++;return G}function Lr(C,G,et){G.isScene!==!0&&(G=yt);let Y=Ot.get(C),$=x.state.lights,Lt=x.state.shadowsArray,zt=$.state.version,Ct=ct.getParameters(C,$.state,Lt,G,et,x.state.lightProbeGridArray),Nt=ct.getProgramCacheKey(Ct),Vt=Y.programs;Y.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?G.environment:null,Y.fog=G.fog;let ne=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Y.envMap=P.get(C.envMap||Y.environment,ne),Y.envMapRotation=Y.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Vt===void 0&&(C.addEventListener("dispose",Se),Vt=new Map,Y.programs=Vt,Y.programVariants=new Map);let ue=Vt.get(Nt);if(ue!==void 0){if(Y.currentProgram===ue&&Y.lightsStateVersion===zt)return lu(C,Ct),ue}else Ct.uniforms=ct.getUniforms(C),I!==null&&C.isNodeMaterial&&I.build(C,et,Ct),C.onBeforeCompile(Ct,E),ue=ct.acquireProgram(Ct,Nt),Vt.set(Nt,ue),Y.uniforms=Ct.uniforms;let kt=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(kt.clippingPlanes=ot.uniform),lu(C,Ct),Y.needsLights=g0(C),Y.lightsStateVersion=zt,Y.needsLights&&(kt.ambientLightColor.value=$.state.ambient,kt.lightProbe.value=$.state.probe,kt.sunLights.value=$.state.sun,kt.sunLightShadows.value=$.state.sunShadow,kt.directionalLights.value=$.state.directional,kt.directionalLightShadows.value=$.state.directionalShadow,kt.spotLights.value=$.state.spot,kt.spotLightShadows.value=$.state.spotShadow,kt.rectAreaLights.value=$.state.rectArea,kt.ltc_1.value=$.state.rectAreaLTC1,kt.ltc_2.value=$.state.rectAreaLTC2,kt.pointLights.value=$.state.point,kt.pointLightShadows.value=$.state.pointShadow,kt.hemisphereLights.value=$.state.hemi,kt.sunShadowMatrix.value=$.state.sunShadowMatrix,kt.sunShadowCascade.value=$.state.sunShadowCascade,kt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,kt.spotLightMatrix.value=$.state.spotLightMatrix,kt.spotLightMap.value=$.state.spotLightMap,kt.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.numLightProbeGrids=au(x.state.lightProbeGridArray),Y.currentProgram=ue,Y.uniformsList=null,ue}function d0(C,G,et,Y,$){let Lt=Ot.get(C),zt=Lt.currentProgram.id+","+Y+","+$,Ct=Lt.programVariants.get(zt);return Ct===void 0?(Ct=Lr(C,G,et),Lt.programVariants.set(zt,Ct)):(Lt.currentProgram=Ct,Lt.uniformsList=null,Lt.outputColorSpace=Y,Lt.toneMapping=$),Ct}function ou(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=pr.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function lu(C,G){let et=Ot.get(C);et.outputColorSpace=G.outputColorSpace,et.batching=G.batching,et.batchingColor=G.batchingColor,et.instancing=G.instancing,et.instancingColor=G.instancingColor,et.instancingMorph=G.instancingMorph,et.skinning=G.skinning,et.morphTargets=G.morphTargets,et.morphNormals=G.morphNormals,et.morphColors=G.morphColors,et.morphTargetsCount=G.morphTargetsCount,et.numClippingPlanes=G.numClippingPlanes,et.numIntersection=G.numClipIntersection,et.vertexAlphas=G.vertexAlphas,et.vertexTangents=G.vertexTangents,et.toneMapping=G.toneMapping}function p0(C,G,et,Y,$){G.isScene!==!0&&(G=yt),Wt.resetTextureUnits();let Lt=G.fog,zt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?G.environment:null,Ct=X===null?E.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ae.workingColorSpace,Nt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Vt=P.get(Y.envMap||zt,Nt),ne=Y.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,ue=!!et.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),kt=!!et.morphAttributes.position,fe=!!et.morphAttributes.normal,Oe=!!et.morphAttributes.color,Ce=fi;Y.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ce=E.toneMapping);let Ee=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,ln=Ee!==void 0?Ee.length:0,Gt=Ot.get(Y),pn=x.state.lights;if(it===!0&&(ht===!0||C!==Z)){let Pe=C===Z&&Y.id===O;ot.setState(Y,C,Pe)}let _e=!1,fs=!1;Y.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==pn.state.version||$.isBatchedMesh&&Gt.batching===!1||!$.isBatchedMesh&&Gt.batching===!0||$.isBatchedMesh&&Gt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Gt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Gt.instancing===!1||!$.isInstancedMesh&&Gt.instancing===!0||$.isSkinnedMesh&&Gt.skinning===!1||!$.isSkinnedMesh&&Gt.skinning===!0||$.isInstancedMesh&&Gt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Gt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Gt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Gt.instancingMorph===!1&&$.morphTexture!==null||Gt.envMap!==Vt||Y.fog===!0&&Gt.fog!==Lt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==ot.numPlanes||Gt.numIntersection!==ot.numIntersection)||Gt.vertexAlphas!==ne||Gt.vertexTangents!==ue||Gt.morphTargets!==kt||Gt.morphNormals!==fe||Gt.morphColors!==Oe||Gt.morphTargetsCount!==ln||Gt.numLightProbeGrids!==au(x.state.lightProbeGridArray)?_e=!0:(Gt.outputColorSpace!==Ct||Gt.toneMapping!==Ce)&&(fs=!0):(_e=!0,Gt.__version=Y.version);let cn=Gt.currentProgram;(_e===!0||fs===!0)&&(cn=fs===!0?d0(Y,G,$,Ct,Ce):Lr(Y,G,$),I&&Y.isNodeMaterial&&I.onUpdateProgram(Y,cn,Gt));let Ta=!1,Wi=!1,ds=!1,ge=cn.getUniforms(),nn=Gt.uniforms;if(vt.useProgram(cn.program)&&(Ta=!0,Wi=!0,ds=!0),Y.id!==O&&(O=Y.id,Wi=!0),Ta||Z!==C){vt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ge.setValue(k,"projectionMatrix",C.projectionMatrix),ge.setValue(k,"viewMatrix",C.matrixWorldInverse);let $e=ge.map.cameraPosition;$e!==void 0&&$e.setValue(k,mt.setFromMatrixPosition(C.matrixWorld)),qt.logarithmicDepthBuffer&&ge.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ge.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),Z!==C&&(Z=C,Wi=!0,ds=!0)}if(Gt.needsLights&&(pn.state.sunShadowMap.length>0&&ge.setValue(k,"sunShadowMap",pn.state.sunShadowMap,Wt),pn.state.directionalShadowMap.length>0&&ge.setValue(k,"directionalShadowMap",pn.state.directionalShadowMap,Wt),pn.state.spotShadowMap.length>0&&ge.setValue(k,"spotShadowMap",pn.state.spotShadowMap,Wt),pn.state.pointShadowMap.length>0&&ge.setValue(k,"pointShadowMap",pn.state.pointShadowMap,Wt)),$.isSkinnedMesh){ge.setOptional(k,$,"bindMatrix"),ge.setOptional(k,$,"bindMatrixInverse");let Pe=$.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),ge.setValue(k,"boneTexture",Pe.boneTexture,Wt))}$.isBatchedMesh&&(ge.setOptional(k,$,"batchingTexture"),ge.setValue(k,"batchingTexture",$._matricesTexture,Wt),ge.setOptional(k,$,"batchingIdTexture"),ge.setValue(k,"batchingIdTexture",$._indirectTexture,Wt),ge.setOptional(k,$,"batchingColorTexture"),$._colorsTexture!==null&&ge.setValue(k,"batchingColorTexture",$._colorsTexture,Wt));let qn=et.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&lt.update($,et,cn),(Wi||Gt.receiveShadow!==$.receiveShadow)&&(Gt.receiveShadow=$.receiveShadow,ge.setValue(k,"receiveShadow",$.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&G.environment!==null&&(nn.envMapIntensity.value=G.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=G2()),Wi){if(ge.setValue(k,"toneMappingExposure",E.toneMappingExposure),Gt.needsLights&&m0(nn,ds),Lt&&Y.fog===!0&&wt.refreshFogUniforms(nn,Lt),wt.refreshMaterialUniforms(nn,Y,F,Bt,x.state.transmissionRenderTarget[C.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Pe=M,$e=0;for(let bi of x.state.lightProbeGridArray)bi.texture!==null&&(Pe.textures[$e]=bi.texture,Pe.min[$e]=bi.boundingBox.min,Pe.max[$e]=bi.boundingBox.max,Pe.resolution[$e]=bi.resolution,$e++);for(let bi in Pe)Pe[bi].length=$e;nn.probesSH.value=Pe.textures,nn.probesMin.value=Pe.min,nn.probesMax.value=Pe.max,nn.probesResolution.value=Pe.resolution}pr.upload(k,ou(Gt),nn,Wt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(pr.upload(k,ou(Gt),nn,Wt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ge.setValue(k,"center",$.center),ge.setValue(k,"modelViewMatrix",$.modelViewMatrix),ge.setValue(k,"normalMatrix",$.normalMatrix),ge.setValue(k,"modelMatrix",$.matrixWorld),Y.uniformsGroups!==void 0){let Pe=Y.uniformsGroups;for(let $e=0,bi=Pe.length;$e<bi;$e++){let hu=Pe[$e];Xt.update(hu,cn),Xt.bind(hu,cn)}}return cn}function m0(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.sunLights.needsUpdate=G,C.sunLightShadows.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function g0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(C,G,et){let Y=Ot.get(C);Y.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ot.get(C.texture).__webglTexture=G,Ot.get(C.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:et,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){let et=Ot.get(C);et.__webglFramebuffer=G,et.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,et=0){X=C,W=G,z=et;let Y=null,$=!1,Lt=!1;if(C){let Ct=Ot.get(C);if(Ct.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(k.FRAMEBUFFER,Ct.__webglFramebuffer),tt.copy(C.viewport),dt.copy(C.scissor),pt=C.scissorTest,vt.viewport(tt),vt.scissor(dt),vt.setScissorTest(pt),O=-1;return}else if(Ct.__webglFramebuffer===void 0)Wt.setupRenderTarget(C);else if(Ct.__hasExternalTextures)Wt.rebindTextures(C,Ot.get(C.texture).__webglTexture,Ot.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ne=C.depthTexture;if(Ct.__boundDepthTexture!==ne){if(ne!==null&&Ot.has(ne)&&(C.width!==ne.image.width||C.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(C)}}let Nt=C.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Lt=!0);let Vt=Ot.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Vt[G])?Y=Vt[G][et]:Y=Vt[G],$=!0):C.samples>0&&Wt.useMultisampledRTT(C)===!1?Y=Ot.get(C).__webglMultisampledFramebuffer:Array.isArray(Vt)?Y=Vt[et]:Y=Vt,tt.copy(C.viewport),dt.copy(C.scissor),pt=C.scissorTest}else tt.copy(N).multiplyScalar(F).floor(),dt.copy(V).multiplyScalar(F).floor(),pt=nt;if(et!==0&&(Y=U),vt.bindFramebuffer(k.FRAMEBUFFER,Y)&&vt.drawBuffers(C,Y),vt.viewport(tt),vt.scissor(dt),vt.setScissorTest(pt),$){let Ct=Ot.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ct.__webglTexture,et)}else if(Lt){let Ct=G;for(let Nt=0;Nt<C.textures.length;Nt++){let Vt=Ot.get(C.textures[Nt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Nt,Vt.__webglTexture,et,Ct)}}else if(C!==null&&et!==0){let Ct=Ot.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ct.__webglTexture,et)}O=-1};function cu(C){let G=Ot.get(C);return(G.__readFormat!==C.format||G.__readType!==C.type)&&(G.__readFormat=C.format,G.__readType=C.type,G.__formatReadable=qt.textureFormatReadable(C.format),G.__typeReadable=qt.textureTypeReadable(C.type)),G}this.readRenderTargetPixels=function(C,G,et,Y,$,Lt,zt,Ct=0){if(!(C&&C.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Ot.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&zt!==void 0&&(Nt=Nt[zt],Array.isArray(Nt)&&(Nt=Nt[0])),Nt){vt.bindFramebuffer(k.FRAMEBUFFER,Nt);try{let Vt=C.textures[Ct],ne=Vt.format,ue=Vt.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ct);let kt=cu(Vt);if(kt.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-Y&&et>=0&&et<=C.height-$&&k.readPixels(G,et,Y,$,bt.convert(ne),bt.convert(ue),Lt)}finally{let Vt=X!==null?Ot.get(X).__webglFramebuffer:null;vt.bindFramebuffer(k.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(C,G,et,Y,$,Lt,zt,Ct=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Ot.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&zt!==void 0&&(Nt=Nt[zt],Array.isArray(Nt)&&(Nt=Nt[0])),Nt)if(G>=0&&G<=C.width-Y&&et>=0&&et<=C.height-$){vt.bindFramebuffer(k.FRAMEBUFFER,Nt);let Vt=C.textures[Ct],ne=Vt.format,ue=Vt.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ct);let kt=cu(Vt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,fe),k.bufferData(k.PIXEL_PACK_BUFFER,Lt.byteLength,k.STREAM_READ),k.readPixels(G,et,Y,$,bt.convert(ne),bt.convert(ue),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Oe=X!==null?Ot.get(X).__webglFramebuffer:null;vt.bindFramebuffer(k.FRAMEBUFFER,Oe);let Ce=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await xf(k,Ce,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,fe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Lt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(fe),k.deleteSync(Ce),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,et=0){let Y=Math.pow(2,-et),$=Math.floor(C.image.width*Y),Lt=Math.floor(C.image.height*Y),zt=G!==null?G.x:0,Ct=G!==null?G.y:0;Wt.setTexture2D(C,0),k.copyTexSubImage2D(k.TEXTURE_2D,et,0,0,zt,Ct,$,Lt),vt.unbindTexture()},this.copyTextureToTexture=function(C,G,et=null,Y=null,$=0,Lt=0){let zt,Ct,Nt,Vt,ne,ue,kt,fe,Oe,Ce=C.isCompressedTexture?C.mipmaps[Lt]:C.image;if(et!==null)zt=et.max.x-et.min.x,Ct=et.max.y-et.min.y,Nt=et.isBox3?et.max.z-et.min.z:1,Vt=et.min.x,ne=et.min.y,ue=et.isBox3?et.min.z:0;else{let ge=Math.pow(2,-$);zt=Math.floor(Ce.width*ge),Ct=Math.floor(Ce.height*ge),C.isDataArrayTexture?Nt=Ce.depth:C.isData3DTexture?Nt=Math.floor(Ce.depth*ge):Nt=1,Vt=0,ne=0,ue=0}Y!==null?(kt=Y.x,fe=Y.y,Oe=Y.z):(kt=0,fe=0,Oe=0);let Ee=bt.convert(G.format),ln=bt.convert(G.type),Gt;G.isData3DTexture?(Wt.setTexture3D(G,0),Gt=k.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Wt.setTexture2DArray(G,0),Gt=k.TEXTURE_2D_ARRAY):(Wt.setTexture2D(G,0),Gt=k.TEXTURE_2D),vt.activeTexture(k.TEXTURE0),vt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,G.flipY),vt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),vt.pixelStorei(k.UNPACK_ALIGNMENT,G.unpackAlignment);let pn=vt.getParameter(k.UNPACK_ROW_LENGTH),_e=vt.getParameter(k.UNPACK_IMAGE_HEIGHT),fs=vt.getParameter(k.UNPACK_SKIP_PIXELS),cn=vt.getParameter(k.UNPACK_SKIP_ROWS),Ta=vt.getParameter(k.UNPACK_SKIP_IMAGES);vt.pixelStorei(k.UNPACK_ROW_LENGTH,Ce.width),vt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ce.height),vt.pixelStorei(k.UNPACK_SKIP_PIXELS,Vt),vt.pixelStorei(k.UNPACK_SKIP_ROWS,ne),vt.pixelStorei(k.UNPACK_SKIP_IMAGES,ue);let Wi=C.isDataArrayTexture||C.isData3DTexture,ds=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let ge=Ot.get(C),nn=Ot.get(G),qn=Ot.get(ge.__renderTarget),Pe=Ot.get(nn.__renderTarget);vt.bindFramebuffer(k.READ_FRAMEBUFFER,qn.__webglFramebuffer),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let $e=0;$e<Nt;$e++)Wi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ot.get(C).__webglTexture,$,ue+$e),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ot.get(G).__webglTexture,Lt,Oe+$e)),k.blitFramebuffer(Vt,ne,Vt+zt,ne+Ct,kt,fe,kt+zt,fe+Ct,k.DEPTH_BUFFER_BIT,k.NEAREST);vt.bindFramebuffer(k.READ_FRAMEBUFFER,null),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if($!==0||C.isRenderTargetTexture||Ot.has(C)){let ge=Ot.get(C),nn=Ot.get(G);vt.bindFramebuffer(k.READ_FRAMEBUFFER,L),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,D);for(let qn=0;qn<Nt;qn++)Wi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ge.__webglTexture,$,ue+qn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ge.__webglTexture,$),ds?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,nn.__webglTexture,Lt,Oe+qn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,nn.__webglTexture,Lt),$!==0?k.blitFramebuffer(Vt,ne,Vt+zt,ne+Ct,kt,fe,kt+zt,fe+Ct,k.COLOR_BUFFER_BIT,k.NEAREST):ds?k.copyTexSubImage3D(Gt,Lt,kt,fe,Oe+qn,Vt,ne,zt,Ct):k.copyTexSubImage2D(Gt,Lt,kt,fe,Vt,ne,zt,Ct);vt.bindFramebuffer(k.READ_FRAMEBUFFER,null),vt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ds?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(Gt,Lt,kt,fe,Oe,zt,Ct,Nt,Ee,ln,Ce.data):G.isCompressedArrayTexture?k.compressedTexSubImage3D(Gt,Lt,kt,fe,Oe,zt,Ct,Nt,Ee,Ce.data):k.texSubImage3D(Gt,Lt,kt,fe,Oe,zt,Ct,Nt,Ee,ln,Ce):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Lt,kt,fe,zt,Ct,Ee,ln,Ce.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Lt,kt,fe,Ce.width,Ce.height,Ee,Ce.data):k.texSubImage2D(k.TEXTURE_2D,Lt,kt,fe,zt,Ct,Ee,ln,Ce);vt.pixelStorei(k.UNPACK_ROW_LENGTH,pn),vt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,_e),vt.pixelStorei(k.UNPACK_SKIP_PIXELS,fs),vt.pixelStorei(k.UNPACK_SKIP_ROWS,cn),vt.pixelStorei(k.UNPACK_SKIP_IMAGES,Ta),Lt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&k.generateMipmap(Gt),vt.unbindTexture()},this.initRenderTarget=function(C){Ot.get(C).__webglFramebuffer===void 0&&Wt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Wt.setTextureCube(C,0):C.isData3DTexture?Wt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Wt.setTexture2DArray(C,0):Wt.setTexture2D(C,0),vt.unbindTexture()},this.resetState=function(){W=0,z=0,X=null,vt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var ma=["#0d0b14","#1a1626","#2a2438","#3b3350","#4e4a5a","#6a6574","#8a8678","#a89a7c","#c8c4b0","#e8e4d0","#f8f4e4","#1f3e2a","#2a5f38","#2f7a3f","#3f9048","#5a9a48","#4f8a3f","#a8d060","#3e6a48","#20504c","#2f6a60","#3a8a7a","#70c0a8","#1c2a4a","#2c4470","#3d7486","#4a879a","#6aa8c8","#a8dce4","#2c2448","#3a2f5a","#4c3a70","#6a4c9a","#9a7ad8","#c080ff","#443f54","#3a1418","#6e1219","#a8302a","#e8463f","#ff6a5f","#2a211a","#4a3524","#5c4c3c","#7a5a38","#8a6840","#a8682a","#c88a30","#f0a040","#8a7650","#9c8e70","#7a7038","#e8c95c","#f0e070","#fff6c0","#f2c9a0","#d9a07a","#b07a58","#7a4a34","#f08ab0","#ff70a0","#c25a66","#90e040","#70e0c0"],bl=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],xh=n=>(n/=255,n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4));function id(n,t,e){let i=xh(n),s=xh(t),r=xh(e),a=Math.cbrt(.4122214708*i+.5363325363*s+.0514459929*r),o=Math.cbrt(.2119034982*i+.6806995451*s+.1073969566*r),l=Math.cbrt(.0883024619*i+.2817188376*s+.6299787005*r);return[.2104542553*a+.793617785*o-.0040720468*l,1.9779984951*a-2.428592205*o+.4505937099*l,.0259040371*a+.7827717662*o-.808675766*l]}var nd=ma.map(n=>id(...bl(n)));function Sl(n,t){let e=id(n[0],n[1],n[2]),i=0,s=1e9;for(let r=0;r<nd.length;r++){let a=nd[r],o=((e[0]-a[0])**2+(e[1]-a[1])**2+(e[2]-a[2])**2)/(t&&t[r]||1);o<s&&(s=o,i=r)}return i}var Ps=32;function wl(n){let t=Ps,e=new Uint8Array(t*t*t*4),i=ma.map(bl);for(let s=0;s<t;s++)for(let r=0;r<t;r++)for(let a=0;a<t;a++){let o=i[Sl([a*255/(t-1),s*255/(t-1),r*255/(t-1)],n)],l=(s*t*t+r*t+a)*4;e[l]=o[0],e[l+1]=o[1],e[l+2]=o[2],e[l+3]=255}return e}function V2(n,t){let e=Ps,i=r=>Math.round(r/255*(e-1)),s=(i(t[1])*e*e+i(t[2])*e+i(t[0]))*4;return[n[s],n[s+1],n[s+2]]}var H2="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",W2=`precision highp float;
uniform sampler2D tScene,tDepth,tOver,tLut;uniform vec2 res;uniform vec3 ink,grade,lift;uniform vec4 tint;uniform float spread,edge,usePal,useInk,useDither,sat;
// voxel view: the hero outline, the darker night and the flashlight (lamp: hero on screen and aim, lampS: ground units across the screen)
uniform float charInk,dark,lampOn;uniform vec4 lamp;uniform vec2 lampS;
// voxel light and air (VOXEL_CAMERA_PLAN.md A4): the camera's depth (cam: perspective on, near, far, distance; depthR the
// isometric range), fog (fogCol, fog: amount, start, end beyond the hero), depth of field (dof: amount, sharp half-width, ramp,
// radius in pixels), light shafts (shaft: amount, screen direction, time), a grade for weather and hour, and a small glow
uniform vec4 cam,fog,dof,shaft;uniform vec3 fogCol,grade2,lift2,shaftCol;uniform float depthR,bloom;
varying vec2 vUv;
// 4x4 Bayer threshold built from the 2x2 one: b2(0,0)=0, (1,0)=2, (0,1)=3, (1,1)=1
float b2(vec2 p){return mod(2.*p.x+3.*p.y,4.);}
float bayer(vec2 p){p=floor(p);return (4.*b2(mod(p,2.))+b2(mod(floor(p/2.),2.))+.5)/16.;}
vec3 lut(vec3 c){c=clamp(c,0.,1.);float n=${Ps}.;vec3 i=floor(c*(n-1.)+.5);
  vec2 uv=vec2((i.b*n+i.r+.5)/(n*n),(i.g+.5)/n);return texture2D(tLut,uv).rgb;}
float depthAt(vec2 uv){return texture2D(tDepth,uv).x;}
// depth beyond the point the view centres on, in world units (negative is nearer the camera)
float relDepth(vec2 uv){float z=texture2D(tDepth,uv).x*2.-1.;if(cam.x>.5){float n=cam.y,f=cam.z;return 2.*f*n/((f+n)-z*(f-n))-cam.w;}return z*depthR;}
float h1(float x){return fract(sin(x*127.1)*43758.5453);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
void main(){
  vec4 s=texture2D(tScene,vUv);vec4 o=texture2D(tOver,vUv);
  bool card=abs(s.a-.5)<.2;
  vec3 col=s.rgb;
  float rd=(fog.x>0.||dof.x>0.)?relDepth(vUv):0.;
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
}`;function sd(n){let t=new gn(4,4,{minFilter:Me,magFilter:Me,depthBuffer:!0});t.depthTexture=new jn(4,4),t.depthTexture.type=Ln,t.depthTexture.minFilter=Me,t.depthTexture.magFilter=Me;let e=new hi(wl(),Ps*Ps,Ps,Pn,He);e.minFilter=e.magFilter=Me,e.needsUpdate=!0;let i=document.createElement("canvas");i.width=i.height=4;let s=new zn(i);s.minFilter=s.magFilter=Me,s.colorSpace=Qe,s.flipY=!0;let r=new Ue({vertexShader:H2,fragmentShader:W2,depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:t.texture},tDepth:{value:t.depthTexture},tOver:{value:s},tLut:{value:e},res:{value:new te(4,4)},ink:{value:new H(.1,.08,.14)},tint:{value:new pe(0,0,0,0)},spread:{value:.045},edge:{value:.002},usePal:{value:1},useInk:{value:1},useDither:{value:1},grade:{value:new H(1,1,1)},lift:{value:new H(0,0,0)},sat:{value:1},charInk:{value:0},dark:{value:0},lampOn:{value:0},lamp:{value:new pe(0,0,1,0)},lampS:{value:new te(1,1)},cam:{value:new pe(0,10,4e3,0)},fog:{value:new pe(0,300,1200,0)},dof:{value:new pe(0,160,260,3)},shaft:{value:new pe(0,.6,.8,0)},fogCol:{value:new H(.7,.75,.8)},grade2:{value:new H(1,1,1)},lift2:{value:new H(0,0,0)},shaftCol:{value:new H(1,.92,.7)},depthR:{value:4e3},bloom:{value:0}}}),a=new oe(new Rn(2,2),r);a.frustumCulled=!1;let o=new Li;o.add(a);let l=new As(-1,1,1,-1,0,1),c=0,u=0;return{rt:t,overCanvas:i,overCtx:i.getContext("2d"),uniforms:r.uniforms,size(h,f){h===c&&f===u||(c=h,u=f,t.setSize(h,f),i.width=h,i.height=f,r.uniforms.res.value.set(h,f),s.dispose())},setLut(h){e.image.data.set(wl(h)),e.needsUpdate=!0},render(){s.needsUpdate=!0,n.setRenderTarget(null),n.render(o,l)},dispose(){t.dispose(),t.depthTexture.dispose(),e.dispose(),s.dispose(),r.dispose(),a.geometry.dispose()}}}var rd=8;function ad(n,{shadowSize:t=1024}={}){let e=new Ss(14674175,4866096,1.15);e.position.set(0,0,1),n.add(e);let i=new Es(16773328,1.6),s=new Re;n.add(s),i.target=s,i.castShadow=!0,i.shadow.mapSize.set(t,t),i.shadow.bias=-.0015,i.shadow.normalBias=1,Object.assign(i.shadow.camera,{near:1,far:4e3}),n.add(i);let r=[];for(let o=0;o<rd;o++){let l=new ws(16765072,0,160,2);n.add(l),r.push(l)}let a=new Ft;return{sun:i,hemi:e,points:r,update(o){let l=o.sun.dir,c=Math.hypot(l[0],l[1],l[2])||1;s.position.set(o.cx,o.cy,0),i.position.set(o.cx+l[0]/c*1500,o.cy+l[1]/c*1500,l[2]/c*1500);let u=Math.max(o.vw,o.vh)*.75,h=i.shadow.camera;h.right!==u&&(h.left=-u,h.right=u,h.top=u,h.bottom=-u,h.updateProjectionMatrix()),i.color.set(o.sun.col),i.intensity=o.sun.i,e.color.set(o.amb.sky),e.groundColor.set(o.amb.ground),e.intensity=o.amb.i;let f=(o.lights||[]).slice().sort((d,_)=>_.i/(1+Math.hypot(_.x-o.cx,_.y-o.cy)*.004)-d.i/(1+Math.hypot(d.x-o.cx,d.y-o.cy)*.004));for(let d=0;d<rd;d++){let _=r[d],b=f[d];if(!b){_.intensity=0;continue}_.position.set(b.x,b.y,b.z||30),_.color.copy(a.set(b.col)),_.distance=b.r||160,_.intensity=b.i*90}},dispose(){i.dispose(),e.dispose(),r.forEach(o=>o.dispose())}}}var X2=`uniform float footY,bias,camY,depthR;uniform vec4 pz;varying vec2 vUv;varying float vZ;
void main(){vUv=uv;vZ=position.z;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);
  // depth comes from the feet, not from each pixel's height
  // the follow camera (pz.x on): the same depth through its perspective; pz.y, pz.z turn distance into depth, pz.w is its distance
  if(pz.x>.5){float zv=max(pz.w-footY-bias,1.);p.z=(pz.y+pz.z/zv)*p.w;}else p.z=(-(footY+bias-camY))/depthR;gl_Position=p;}`,q2=`uniform sampler2D map;uniform vec3 light;uniform float alpha,sink;varying vec2 vUv;varying float vZ;
// sink: wading actors hide everything under the waterline
void main(){vec4 c=texture2D(map,vUv);if(c.a<.5||vZ<sink)discard;gl_FragColor=vec4(c.rgb*light,.5);}`;function od(n){let t=[],e=new WeakMap,i=new H(1,1,1),s=0,r=0,a=4e3,o=null,l=(u,h)=>{let f=e.get(u);return f?h&&(f.needsUpdate=!0):(f=new zn(u),f.minFilter=f.magFilter=Me,f.colorSpace=Qe,f.generateMipmaps=!1,e.set(u,f)),f};function c(){let u=new be;u.setAttribute("position",new $t(new Float32Array(12),3)),u.setAttribute("uv",new $t([0,1,1,1,1,0,0,0],2)),u.setIndex([0,2,1,0,3,2]);let h=new Ue({vertexShader:X2,fragmentShader:q2,side:2,uniforms:{map:new Ae(null),footY:new Ae(0),bias:new Ae(8),camY:new Ae(0),depthR:new Ae(a),pz:new Ae(new pe(0,0,0,0)),light:new Ae(i),alpha:new Ae(1),sink:new Ae(0)}}),f=new oe(u,h);return f.frustumCulled=!1,f.matrixAutoUpdate=!1,n.add(f),f}return{begin(u,h,f,d){s=0,r=u,a=h,o=d||null,f&&i.set(f[0],f[1],f[2])},add(u,h,f,d,_){let b=t[s]||(t[s]=c());s++,b.visible=!0;let m=b.geometry.attributes.position.array,g=0;if(o){g=(h[0]+h[2]+h[4]+h[6])/4;let M=o.R,w=o.V;for(let x=0;x<4;x++){let p=h[x*2]-g,v=f-h[x*2+1];m[x*3]=g+p*M[0]+v*w[0],m[x*3+1]=f+p*M[1]+v*w[1],m[x*3+2]=v*w[2]}}else for(let M=0;M<4;M++)m[M*3]=h[M*2],m[M*3+1]=f,m[M*3+2]=f-h[M*2+1];b.geometry.attributes.position.needsUpdate=!0;let y=b.material.uniforms;y.map.value=l(u,d),y.footY.value=o?-o.depth(g,f,o.cx,o.cy):f,y.sink.value=_||0,y.camY.value=o?0:r,y.depthR.value=a;let S=o&&o.pz;S?y.pz.value.set(S[0],S[1],S[2],S[3]):y.pz.value.x=0},end(){for(let u=s;u<t.length;u++)t[u].visible=!1},dispose(){t.forEach(u=>{u.geometry.dispose(),u.material.dispose()})}}}var an={snow:{value:0},wet:{value:0},rain:{value:0},wind:{value:.3},time:{value:0},push:{value:Array.from({length:8},()=>new pe(0,0,0,0))}},ni={hero:{value:new te(-1e6,-1e6)},on:{value:1},se:{value:Math.sin(40*Math.PI/180)},ce:{value:Math.cos(40*Math.PI/180)}},_h=`float wxh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}
float wxn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wxh(i),wxh(i+vec2(1.,0.)),f.x),mix(wxh(i+vec2(0.,1.)),wxh(i+vec2(1.,1.)),f.x),f.y);}`,Al=Math.SQRT1_2,Y2=`vec2(${Al},${-Al})`,Z2=`vec2(${-Al},${-Al})`,K2=`{vec2 d=vWx.xy-uHero;float u=dot(d,${Z2}),a=abs(dot(d,${Y2})),up=u*uFSe+vWx.z*uFCe;
float f=uFadeOn*step(u,-6.)*smoothstep(7.,12.,vWx.z)*smoothstep(-6.,2.,up)*(1.-smoothstep(52.,70.,up))*(1.-smoothstep(24.,42.,a));
if(f>.01){vec2 q=floor(gl_FragCoord.xy),r=floor(q/2.);float b=(mod(mod(q.x,2.)*2.+mod(q.y,2.)*3.,4.)*4.+mod(mod(r.x,2.)*2.+mod(r.y,2.)*3.,4.)+.5)/16.;if(b<f*.78)discard;}}`;function ga(n,{sway:t=!1,fade:e=!1,ground:i=!1,grain:s=i,lit:r=!0}={}){return n.onBeforeCompile=a=>{Object.assign(a.uniforms,{uSnow:an.snow,uWet:an.wet,uRain:an.rain,uWind:an.wind,uT:an.time,uPush:an.push,uHero:ni.hero,uFadeOn:ni.on,uFSe:ni.se,uFCe:ni.ce}),a.vertexShader=`varying vec3 vWx;uniform float uT,uWind;
`+(t?`attribute float sway;uniform vec4 uPush[8];
`:"")+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+(t?`#ifdef USE_INSTANCING
vec2 wp=instanceMatrix[3].xy;
#else
vec2 wp=vec2(0.);
#endif
{float wh=max(transformed.z,0.)/60.,g=sin(uT*(1.3+uWind*1.6)+wp.x*.031+wp.y*.023)*(1.4+uWind*2.6)+uWind*2.6*(.6+.4*sin(uT*.7+wp.x*.008-wp.y*.006));
float b=(wh*wh+wh*.12)*g*sway;transformed.x+=b;transformed.y+=b*.45;
vec2 pw=vec2(0.);for(int i=0;i<8;i++){vec4 q=uPush[i];if(q.w<=0.)continue;vec2 d=wp-q.xy;float l=length(d);if(l<q.z&&l>.001)pw+=d/l*(1.-l/q.z)*q.w;}
if(dot(pw,pw)>0.){
#ifdef USE_INSTANCING
mat3 im=mat3(instanceMatrix);vec3 lp=transpose(im)*vec3(pw,0.)/max(dot(im[0],im[0]),1e-4);
#else
vec3 lp=vec3(pw,0.);
#endif
float k=(wh*wh*1.6+wh*.3)*sway*18.;transformed.xy+=lp.xy*k;transformed.z-=length(lp.xy)*k*.25;}}`:"")).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 w=vec4(transformed,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
vWx=(modelMatrix*w).xyz;}`),a.fragmentShader=`varying vec3 vWx;uniform float uSnow,uWet,uRain,uT,uFadeOn,uFSe,uFCe;uniform vec2 uHero;
`+_h+`
`+a.fragmentShader.replace("void main() {",`void main() {
`+(e?K2:"")),r&&(a.fragmentShader=a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{float up=normal.z,n=wxn(vWx.xy*.06)*.6+wxn(vWx.xy*.21)*.4;
${s?`vec2 gp=vWx.xy+vWx.z*vec2(.63,-.41);float gr=wxn(gp*.55)*.5+wxn(gp*1.3)*.5;diffuseColor.rgb*=${i?".87+.26*gr":".48+.62*gr+.42*smoothstep(.25,.75,wxn(gp*.19+wxn(gp*.42)*1.6))"};`:""}
diffuseColor.rgb*=1.-uWet*(${i?".24":".14"});
${i?`float pud=smoothstep(.62,.76,wxn(vWx.xy*.021+7.)*.75+n*.25)*smoothstep(.15,.8,uWet);
if(pud>0.){vec2 c=vWx.xy/15.,i=floor(c),f=fract(c)-.5-.28*(vec2(wxh(i),wxh(i+9.))-.5);float ph=fract(uT*1.15+wxh(i+3.)),rr=length(f);
float ring=smoothstep(.045,0.,abs(rr-ph*.42))*(1.-ph)*uRain;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.46,.56,.66),pud*.55)+ring*pud*.5;}`:""}
float sn=uSnow*smoothstep(.28,.62,up${i?"":"*.9"}+(n-.5)*.5-(1.-uSnow)*.55);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,1.)*(.93+.1*n),sn*${i?s?"mix(.4,.84,smoothstep(.8,.96,diffuseColor.a))*(.86+.2*n)":"(.5+.2*n)":".94"});}`))},n.customProgramCacheKey=()=>"land"+(t?1:0)+(e?1:0)+(i?1:0)+(s?1:0)+(r?1:0),n}var $2=new me().set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),xa=new Ft,at=(n,t,e=0,i=0,s=0,r={})=>((r.sx||r.sy||r.sz)&&n.scale(r.sx||1,r.sy||1,r.sz||1),(r.rx||r.ry||r.rz)&&n.applyMatrix4(new me().makeRotationFromEuler(new xn(r.rx||0,r.ry||0,r.rz||0))),n.translate(e,i,s),{geo:n,col:t,glow:!!r.glow,sway:r.sway!==void 0?r.sway:1,soft:!!n.userData.soft,lit:r.lit||0,round:r.round?1:0}),we=(n,t,e,i=5)=>new Ni(n,t,e,i,1),hd=(n,t,e=6)=>new vs(n,t,e,1);function ld(n){if(!n.length)return null;let t=[],e=[],i=[],s=[];for(let a of n){let o=a.geo.index?a.geo.toNonIndexed():a.geo;a.soft||o.computeVertexNormals(),o.applyMatrix4($2);let l=o.attributes.position.array,c=o.attributes.normal.array;xa.set(a.col);for(let u=0;u<l.length;u+=3){t.push(l[u],l[u+1],l[u+2]),e.push(c[u],c[u+1],c[u+2]);let h=1+a.lit+(a.round?.17*c[u+2]-.04+.09*(ce(Math.round(l[u]),Math.round(l[u+1]*3+l[u+2]))-.5):0);i.push(Math.min(1,xa.r*h),Math.min(1,xa.g*h),Math.min(1,xa.b*h)),s.push(a.sway)}a.geo.dispose()}let r=new be;return r.setAttribute("position",new $t(t,3)),r.setAttribute("normal",new $t(e,3)),r.setAttribute("color",new $t(i,3)),r.setAttribute("sway",new $t(s,1)),r}var mi=0,ce=(n,t=0)=>{let e=Math.sin(n*127.1+t*311.7+7.3)*43758.5453;return e-Math.floor(e)};function he(n,t=0,e=.14,i=2){let s=new Ms(1,Math.max(0,i-mi)),r=s.attributes.position,a=s.attributes.normal,o=ce(t)*6.28,l=ce(t,2)*6.28;for(let c=0;c<r.count;c++){let u=r.getX(c),h=r.getY(c),f=r.getZ(c),d=1+e*(Math.sin(u*3.1+o)+Math.sin(h*3.7+l)+Math.sin(f*3.3+o+l))*.55+e*.45*Math.sin(u*7+f*6+l)*Math.cos(h*6+o);a.setXYZ(c,u,h,f),r.setXYZ(c,u*d*n,h*d*n,f*d*n)}return s.userData.soft=!0,s}function yn(n,t=0,e=.3,i=1){let s=he(n,t,e,i+mi),r=s.attributes.position;for(let a=0;a<r.count;a++)r.getY(a)<-n*.35&&r.setY(a,-n*.35);return s.userData.soft=!1,s}function Je(n,t,e,{bend:i=0,seed:s=0,flare:r=.7,seg:a=8}={}){let o=new Ni(t,n,e,Math.max(5,a-mi*2),4),l=o.attributes.position,c=ce(s,5)*6.28;for(let u=0;u<l.count;u++){let h=l.getX(u),f=l.getZ(u),d=l.getY(u)+e/2,_=d/e,b=Math.atan2(f,h),m=1+r*Math.exp(-_*9)*(1+.35*Math.cos(b*3+c))+.05*Math.sin(b*5+_*7+c);h=h*m+Math.cos(c)*i*_*_,f=f*m+Math.sin(c)*i*_*_,l.setXYZ(u,h,d,f)}return o.computeVertexNormals(),o.userData.soft=!0,o}function Ds(n,t,e,i,s=.75){let r=[],a=[],o=mi?2:3,l=Math.cos(i),c=Math.sin(i),u=(d,_)=>{let b=n*(1-d*d)*.5*_,m=e*d*d,g=t*d*(1-.18*d*Math.min(1,Math.abs(e)/t));return[m*l-b*c,g,m*c+b*l]},h=(d,_,b)=>{for(let m of[d,_,b,d,b,_])r.push(...m),a.push(l*(1-s),s,c*(1-s))};for(let d=0;d<o;d++){let _=d/o,b=(d+1)/o,m=u(_,-1),g=u(_,1),y=u(b,1),S=u(b,-1);h(m,g,y),d<o-1&&h(m,y,S)}let f=new be;return f.setAttribute("position",new $t(r,3)),f.setAttribute("normal",new $t(a,3)),f.userData.soft=!0,f}function j2(n,t,e){let i=Math.max(7,13-mi*4),s=[],r=[];for(let o=0;o<i*2;o++){let l=o/(i*2)*6.283+ce(e)*6,c=(o%2?.74:1)*(1+.12*(ce(e,o)-.5));r.push([Math.cos(l)*n*c,(o%2?.16:0)*t+ce(o,e)*t*.06,Math.sin(l)*n*c])}for(let o=0;o<i*2;o++){let l=r[o],c=r[(o+1)%(i*2)];s.push(0,t,0,...c,...l,0,t*.22,0,...l,...c)}let a=new be;return a.setAttribute("position",new $t(s,3)),a.computeVertexNormals(),a}function is(n,t,e=0,i=.05){let s=new Qr(1,Math.max(8,16-mi*6),Math.max(4,7-mi*2),0,Math.PI*2,0,Math.PI*.56),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a),l=r.getY(a),c=r.getZ(a),u=1+i*Math.sin(Math.atan2(c,o)*5+e);r.setXYZ(a,o*n*u,Math.max(-.12,l)*t,c*n*u)}return s.computeVertexNormals(),s.userData.soft=!0,s}var xr=(n,t,e,i,s,r,a,{flat:o=1,size:l=3.6,sway:c=1}={})=>mi?[]:Array.from({length:n},(u,h)=>{let f=ce(a,h),d=h*2.39996,_=1-1.65*f,b=Math.sqrt(Math.max(0,1-_*_)),m=l*(.7+.7*ce(h,a));return at(new jr(m,0),r[h%r.length],e+Math.cos(d)*b*t,i+_*t*o,s+Math.sin(d)*b*t,{sy:.55,rz:Math.cos(d)*.7*b,rx:-Math.sin(d)*.7*b,sway:c,lit:.12*_})}),El=(n,t,e,i={})=>e.flatMap(([s,r,a,o],l)=>[at(he(s,t*7+l,i.wob||.13),n.canopy[(t+l)%3],r,a,o,{sy:i.sy||.88,sway:i.sway,round:1}),...xr(i.n||Math.round(s*1.1),s*1.02,r,a,o,n.canopy,t*3+l,{flat:i.sy||.88,size:s*.21,sway:i.sway})]),ii=(n,t,e,i,s,r,a,o,l=0,c={})=>at(Je(n,t,e,{flare:0,bend:c.bend||2,seed:c.seed||e,seg:6}),i,s,r,a,{rz:o,rx:l,sway:c.sway===void 0?.3:c.sway}),ud={oak:(n,t)=>[at(Je(5,3.2,32,{bend:3,seed:t}),n.trunk,0,0,0,{sway:0}),ii(2,1,17,n.trunk,0,20,0,.8),ii(1.8,.9,15,n.trunk,0,22,0,-.85,.3),...El(n,t,[[18,0,44,0],[13,-14,38,5],[12.5,13,39,-4],[11,3,36,12],[10.5,-3,37,-12],[11,1,57,1]])],pine:(n,t)=>{let e=[at(Je(3.8,1.4,56,{bend:1.5,seed:t}),n.trunk,0,0,0,{sway:0})];for(let i=0;i<6;i++){let s=i/5;e.push(at(j2(20-s*14.5,17-s*4,t*9+i),n.canopy[(t+i)%3],Math.sin(i*2+t)*.8,10+i*9.6,Math.cos(i*2+t)*.8,{sway:.35+s*.65,ry:i*.7,lit:-.05+s*.14}))}return e},willow:(n,t)=>{let e=[at(Je(6.4,4,30,{bend:6,seed:t+2}),n.trunk,0,0,0,{sway:0}),ii(2.4,1.2,18,n.trunk,0,22,0,.9),ii(2.2,1.1,18,n.trunk,0,22,0,-.9,.4),...El(n,t,[[19,0,44,0],[13,-12,40,7],[13,12,41,-6]],{sy:.62})];for(let i=0;i<26;i++){let s=i*2.39996,r=13+9*ce(i,t),a=20+14*ce(t,i);e.push(at(Ds(4.2,a,4,s,.4),n.canopy[(t+i)%3],Math.cos(s)*r,43-r*.18,Math.sin(s)*r,{rx:Math.PI,sway:1.2,lit:-.04}))}return e},dead:(n,t)=>{let e=[at(Je(5,2,42,{bend:7,seed:t+1}),n.trunk,0,0,0,{sway:0})],i=ce(t,3)*6;for(let s=0;s<6;s++){let r=i+s*1.9,a=18+s*4.4,o=20-s*1.6,l=Math.cos(r),c=Math.sin(r);e.push(ii(1.9-s*.2,.6,o,n.canopy[(t+s)%3],0,a,0,-l*.95,c*.95,{bend:4,seed:s+t})),e.push(ii(.9,.3,o*.55,n.trunk,l*o*.5,a+o*.42,c*o*.5,-l*.2+.5,c*.3,{bend:2,seed:s}))}return e},shroom:(n,t)=>{let e=[at(Je(7.5,5,36,{bend:4,seed:t,flare:.5,seg:10}),n.trunk,0,0,0,{sway:0}),at(is(26,19,t),n.canopy[t],2,32,1,{sway:.2,round:1}),at(we(22,15,2.5,14),"#e8dcc4",2,31,1,{sway:.2}),at(is(9,7,t+3),n.canopy[(t+1)%3],-13,13,8,{sway:.1}),at(Je(2.4,1.8,14,{bend:2,flare:.3}),n.trunk,-13,0,8,{sway:0})];for(let i=0;i<9;i++){let s=i*2.4+t,r=6+i*1.9,a=33+19*Math.sqrt(Math.max(0,1-(r/26)**2));e.push(at(he(2.1+ce(i,t)*1.6,i,0,1),n.glow,2+Math.cos(s)*r,a,1+Math.sin(s)*r,{sy:.4,glow:!0,sway:.2}))}return e},cypress:(n,t)=>[at(Je(3.4,2.4,14,{bend:0,seed:t}),n.trunk,0,0,0,{sway:0}),...[[10.5,0,20,0,1.25],[10,1,36,1,1.4],[8,-.5,52,0,1.5],[5,0,67,0,1.8]].flatMap(([e,i,s,r,a],o)=>[at(he(e,t*5+o,.12),n.canopy[(t+o)%3],i,s,r,{sy:a,sway:.3+o*.15,round:1}),...xr(9,e,i,s,r,n.canopy,o+t,{flat:a,size:2.2,sway:.3+o*.15})])],maple:(n,t)=>[at(Je(4.4,2.6,32,{bend:4,seed:t+4}),n.trunk,0,0,0,{sway:0}),...[0,1,2,3].map(e=>at(he(1.5,e,.2,1),"#2a211a",Math.cos(e*2.2)*3.5,6+e*6,Math.sin(e*2.2)*3.5,{sy:.55,sway:0})),ii(1.8,.8,16,n.trunk,0,20,0,.8),ii(1.6,.8,15,n.trunk,0,21,0,-.8,-.4),...El(n,t,[[17,0,45,0],[13,-14,37,3],[12.5,13,39,-5],[11,4,37,11],[10,-2,58,2]],{wob:.17})],root:(n,t)=>{let e=[at(Je(9,5.5,24,{bend:4,seed:t,flare:.9,seg:10}),n.trunk,0,0,0,{sway:0}),...El(n,t,[[18,0,33,0],[12,-13,29,6],[12,12,30,-6]],{sy:.6,sway:.3})];for(let i=0;i<6;i++){let s=i/6*6.283+ce(t)*2;e.push(at(new bs(9+i%2*3,1.9,5,Math.max(5,9-mi*3),Math.PI),n.trunk,Math.cos(s)*12,-1,Math.sin(s)*12,{ry:-s,sway:0}))}for(let i=0;i<4;i++)e.push(at(he(2,i,0,1),n.glow,Math.cos(i*1.7+t)*11,41-i*1.2,Math.sin(i*1.7+t)*11,{glow:!0,sway:.3}));return e},thorn:(n,t)=>{let e=[at(Je(4.6,2.6,28,{bend:9,seed:t}),n.trunk,0,0,0,{sway:0})],i=ce(t,5)*6.28,s=Math.cos(i)*9,r=Math.sin(i)*9;e.push(at(Je(2.6,1,30,{bend:-12,seed:t,flare:0}),n.trunk,s,27,r,{sway:.3}),ii(1.9,.6,22,n.trunk,s*.6,20,r*.6,.9),ii(1.7,.5,20,n.trunk,s*.5,18,r*.5,-.8,.6));for(let a=0;a<16;a++){let o=a*2.4,l=8+a*3,c=Math.min(1,l/28)**2;e.push(at(hd(1.3,8+4*ce(a,t),5),n.canopy[(t+a)%3],s*c*(l>28?1-(l-28)/40:1)+Math.cos(o)*4,l,r*c*(l>28?1-(l-28)/40:1)+Math.sin(o)*4,{rz:-Math.cos(o)*1.25,rx:Math.sin(o)*1.25,sway:.2}))}return e},spire:(n,t)=>{let e=(i,s,r,a,o,l,c)=>{let u=new vs(i,s,7,4),h=u.attributes.position;for(let f=0;f<h.count;f++){let d=h.getY(f),_=d/s+.5,b=1+.22*(ce(Math.round(d),Math.round(Math.atan2(h.getZ(f),h.getX(f))*3)+c)-.5)*(1-_);h.setX(f,h.getX(f)*b+Math.sin(_*3+c)*i*.2),h.setZ(f,h.getZ(f)*b)}return at(u,l,r,s/2,a,{rz:o,sway:0})};return[e(11,76,0,0,.03,n.canopy[t],t),e(7.5,44,11,4,-.16,n.canopy[(t+1)%3],t+3),e(6,30,-10,6,.2,n.canopy[(t+2)%3],t+5),at(he(2,1,.3,1),n.glow,-3,24,8.4,{sy:5.5,sx:.5,sz:.5,glow:!0,sway:0,rz:.08}),at(he(1.6,2,.3,1),n.glow,5,15,9,{sy:4,sx:.5,sz:.5,glow:!0,sway:0,rz:-.2})]}},Tl=(n,t,e,i,s,r,a=2.6)=>Array.from({length:n},(o,l)=>{let c=l/n*6.283;return at(he(a*.62,l,0,1),e,i+Math.cos(c)*t,s,r+Math.sin(c)*t,{sy:.4,sx:1.25,ry:-c})}),Ns=(n,t,e,i,s,r,a=0,o=0)=>Array.from({length:e},(l,c)=>{let u=c*2.39996+t,h=i*Math.sqrt((c+.4)/e),f=.65+.6*ce(c,t+e);return at(Ds(r,s*f,s*.45*ce(t+3,c),u),n.grass[(t+c)%3],a+Math.cos(u)*h,0,o+Math.sin(u)*h,{lit:.05*(c%3)})}),cd={shrub:(n,t)=>[...[[8.5,0,7,0],[7,-7,5.5,3],[6.6,7,6,-2],[5.6,1,5,7]].flatMap(([e,i,s,r],a)=>[at(he(e,t*5+a,.15),n.shrub[(t+a)%3],i,s,r,{sy:.86,sway:.4,round:1}),...xr(8,e,i,s,r,n.shrub,t+a,{flat:.86,size:1.9,sway:.4})]),...t===1?[0,1,2,3,4].map(e=>at(he(1.1,e,0,1),n.flower[e%3],Math.cos(e*2.4)*7,9+e%3*2,Math.sin(e*2.4)*6,{sway:.4})):[]],thicket:(n,t)=>{let e=[];for(let i=0;i<13;i++){let s=i*2.4+t,r=14*Math.sqrt((i+.5)/13),a=28+ce(i,t)*16;e.push(at(Ds(4.4,a,5+7*ce(t,i),s,.55),n.canopy[(i+t)%3],Math.cos(s)*r,0,Math.sin(s)*r*.7,{sway:1.1}))}return e.concat(Ns(n,t,7,13,14,2.4))},grass:(n,t)=>Ns(n,t,9,5,11,1.9),fern:(n,t)=>Array.from({length:8},(e,i)=>{let s=i/8*6.283+t*.4,r=9+3*ce(i,t);return at(Ds(4.2,r,10+2*ce(t,i),s),n.grass[(t+i)%2],0,0,0,{lit:.04*(i%3)})}),flower:(n,t)=>[0,1,2].flatMap(e=>{let i=e*2.1+t,s=Math.cos(i)*3.6,r=Math.sin(i)*3.6,a=7+e*1.6;return[at(we(.4,.5,a,4),n.grass[0],s,a/2,r),at(Ds(1.8,5,3.4,i),n.grass[1],s,0,r),...Tl(5,1.9,n.flower[(t+e)%3],s,a,r,2.3),at(he(1.05,e,0,1),n.flower[(t+e+1)%3],s,a+.4,r,{sy:.7})]}),mush:(n,t)=>{let e=["#a8302a","#c88a30","#6a4c9a"][t];return[at(Je(1.7,1.1,5.5,{bend:.6,flare:.3}),"#e8e4d0",0,0,0,{sway:0}),at(is(5.2,4.2,t),e,0,5,0,{sway:0}),at(Je(1.1,.8,3.4,{bend:.4,flare:.3}),"#e8e4d0",5,0,2.5,{sway:0}),at(is(3.1,2.6,t+1),e,5,3,2.5,{sway:0}),...[0,1,2,3].map(i=>at(he(.75,i,0,1),"#f8f4e4",Math.cos(i*1.7)*2.6,8.1-i*.3,Math.sin(i*1.7)*2.6,{sy:.5,sway:0}))]},rock:(n,t)=>{let e=["#7c7886","#928e80","#625e6e"][t];return[at(yn(9,t+1,.2),e,0,2.6,0,{sy:.68,sz:.86,sway:0}),at(yn(4.6,t+4,.2),e,8.5,1.2,4,{sy:.7,sway:0,lit:.06}),at(yn(3,t+7,.2),e,-8,.8,5,{sy:.7,sway:0,lit:-.05}),at(he(5,t,.2,1),n.grass[0],-2,7.6,-1,{sy:.22,sway:0})]},reed:(n,t)=>[...Array.from({length:6},(e,i)=>{let s=i*2.4+t;return at(Ds(2,20+8*ce(i,t),5*ce(t,i)+1,s,.5),n.grass[(t+i)%3],Math.cos(s)*3.4,0,Math.sin(s)*3.4)}),...[0,1].flatMap(e=>[at(we(.45,.55,23+e*4,4),n.grass[(t+1)%3],e*4-2,11.5+e*2,e*2-1),at(he(1.5,e,0,1),"#6a4c34",e*4-2,24+e*4,e*2-1,{sy:2})])],lily:(n,t)=>[...[[6,0,0],[4.2,7.5,3],[3.4,-5,6]].map(([e,i,s],r)=>at(new Ni(e,e*.9,.7,12,1,!1,.35+r,5.8),n.grass[(t+r)%3],i,.6,s,{sway:0,lit:.05})),...Tl(6,1.9,n.flower[t],1,1.9,.5,2.4),...Tl(4,.9,n.flower[t],1,2.8,.5,1.9),at(he(.9,1,0,1),"#f0e070",1,3.2,.5)],house:null},yh="#a67c4e",vh="#c69c66",fd="#7c5836",ss={stone:(n,t)=>[at(yn(7.5,t+2,.16,2),["#7c7886","#8f8b7e","#625e6e"][t],0,11,0,{sy:2.1+t*.3,sz:.62,rz:(t-1)*.09,sway:0}),at(he(4.6,t,.2,1),n.grass[0],2,1,4,{sy:.4,sway:0}),at(yn(3.2,t+5,.2),"#6e6a78",8,1,2,{sy:.7,sway:0})],flowerbed:(n,t)=>[0,1,2,3,4,5,6].flatMap(e=>{let i=e*2.4,s=2.6*Math.sqrt(e)+1,r=Math.cos(i)*s*1.5,a=Math.sin(i)*s*1.3,o=5+3*ce(e,t);return[at(we(.35,.45,o,3),n.grass[0],r,o/2,a),...Tl(5,1.6,n.flower[(t+e)%3],r,o,a,2),at(he(.9,e,0,1),"#f0e070",r,o+.3,a,{sy:.7})]}).concat(Ns(n,t,8,10,7,1.6)),stump:(n,t)=>[at(Je(7.6,6.2,9,{seed:t,flare:.45,seg:12}),n.trunk,0,0,0,{sway:0}),at(we(6.1,6.1,.5,14),"#d09a50",0,9.1,0,{sway:0}),at(we(3.9,3.9,.5,12),"#b8803c",0,9.3,0,{sway:0}),at(we(1.6,1.6,.5,9),"#d8a860",0,9.5,0,{sway:0}),...t?[at(is(3,1.6,t),"#e0a050",7,4,2,{sway:0})]:[]],log:(n,t)=>[at(we(4.6,5,34,12),n.trunk,0,4.2,0,{rz:Math.PI/2,sway:0}),at(we(4,4,.6,12),"#d09a50",17.2,4.2,0,{rz:Math.PI/2,sway:0}),at(we(4.3,4.3,.6,12),"#d09a50",-17.2,4.2,0,{rz:Math.PI/2,sway:0}),ii(1.6,.9,7,n.trunk,4,7,0,-.5,.4,{sway:0}),at(he(5,t,.2,1),n.grass[0],-6,8,0,{sy:.25,sx:1.4,sway:0})],fernbed:(n,t)=>[-8,0,8].flatMap((e,i)=>Array.from({length:6},(s,r)=>{let a=r/6*6.283+i;return at(Ds(3.6,8,9,a),n.grass[(t+r)%3],e,0,i*5-5)})),mound:(n,t)=>[at(is(27,10,t,.08),n.gnd,0,0,0,{sway:0,round:1}),at(yn(4.4,t,.2),"#7c7886",4,13,0,{sy:1.7,sway:0}),...Ns(n,t,8,20,9,1.8)],web:(n,t)=>[at(Je(1.5,.9,25,{bend:3,seed:t}),"#4a3524",-13,0,0,{sway:0}),at(Je(1.5,.9,25,{bend:3,seed:t+2}),"#4a3524",13,0,0,{sway:0}),...[0,1,2,3].map(e=>at(we(.3,.3,27,4),"#e8e4d0",0,15,0,{rz:Math.PI/2+e*Math.PI/4,sway:.2})),...[4,7.5,11].map(e=>at(new bs(e,.28,4,10),"#e8e4d0",0,15,0,{sway:.2}))],bones:(n,t)=>[at(he(3.6,t,.08,2),"#ece6d4",0,3,0,{sway:0}),at(he(.9,1,0,1),"#2a2430",1.3,3.2,3,{sway:0}),at(he(.9,1,0,1),"#2a2430",-1.3,3.2,3,{sway:0}),...[[6,2,.5+t,9],[-5,-2,-.4,7]].flatMap(([e,i,s,r])=>[at(we(.7,.7,r,6),"#d4cebc",e,1,i,{rz:Math.PI/2,ry:s,sway:0}),at(he(1.2,1,0,1),"#d4cebc",e+Math.cos(s)*r/2,1,i-Math.sin(s)*r/2,{sway:0}),at(he(1.2,1,0,1),"#d4cebc",e-Math.cos(s)*r/2,1,i+Math.sin(s)*r/2,{sway:0})])],glowshroom:(n,t)=>[[0,0,7.5,6],[6,3,4,3.6],[-5,4,5.5,4]].flatMap(([e,i,s,r],a)=>[at(Je(1.7*r/6+.4,1.1*r/6+.3,s,{bend:.8,seed:a+t,flare:.3}),"#e8e4d0",e,0,i,{sway:0}),at(is(r,r*.75,a+t),a===1?n.flower[t]:n.glow,e,s,i,{glow:!0,sway:0})]),column:(n,t)=>{let e=t===2?40:t===1?28:18,i=[at(we(8,8.6,4,14),"#b8b09c",0,2,0,{sway:0})];for(let s=0;s<Math.round(e/9);s++)i.push(at(we(5.9,6.1,8.4,12),s%2?"#b0a48a":"#a69a80",Math.sin(s*5+t)*.5,8+s*8.8,Math.cos(s*3+t)*.5,{ry:s*.4,sway:0}));return i.push(t===2?at(we(8.4,6.4,4,14),"#c8c0ac",0,e+6,0,{sway:0}):at(yn(5.8,t,.22),"#b0a48a",0,e+3,0,{sy:.5,sway:0}),at(we(5,5.4,8,12),"#a69a80",13,4,7,{rz:Math.PI/2,ry:.7,sway:0}),at(he(4.6,t,.2,1),n.shrub[t],-5,2,5,{sy:.6,sway:.1})),i},rubble:(n,t)=>[0,1,2,3,4].map(e=>at(yn(5-e*.7,e+t*5,.24),["#928e80","#b0a48a","#7a7684"][(t+e)%3],Math.cos(e*2.4)*e*3.2,1,Math.sin(e*2.4)*e*2.6,{sy:.75,ry:e+t,sway:0})),ivy:(n,t)=>[[8,0,0],[6,7,3],[5,-6,4]].flatMap(([e,i,s],r)=>[at(he(e,t+r,.18),n.shrub[(t+r)%3],i,2,s,{sy:.42,sway:.2,round:1}),...xr(7,e,i,2,s,n.shrub,r+t,{flat:.45,size:1.8,sway:.2})]),leafpile:(n,t)=>[at(he(10,t,.14),n.canopy[t],0,.6,0,{sy:.32,sway:0,round:1}),at(he(6,t+2,.14),n.canopy[(t+1)%3],8,.5,3,{sy:.34,sway:0}),...xr(16,10,0,.6,0,n.canopy,t,{flat:.34,size:1.8,sway:0})],gear:(n,t)=>[at(new bs(7,1.9,6,16),"#b0743a",0,8.6,0,{sway:0}),...Array.from({length:8},(e,i)=>{let s=i/8*6.283;return at(we(1.3,1.6,3.4,5),"#a8682a",Math.cos(s)*9.4,8.6+Math.sin(s)*9.4,0,{rz:s-Math.PI/2,sway:0})}),at(we(2.6,2.6,3.6,10),"#7a5a38",0,8.6,0,{rx:Math.PI/2,sway:0}),...[0,1].map(e=>at(we(.8,.8,13,6),"#9a6632",0,8.6,0,{rz:e*Math.PI/2,sway:0})),at(yn(5,t,.2),"#6a5848",4,1,5,{sy:.5,sway:0})],crystal:(n,t)=>[0,1,2,3,4].map(e=>{let i=e*2.5+t,s=[5,3.8,3.2,2.6,2][e];return at(we(0,s*.62,s*1.5,6),[n.glow,"#a8dce4",n.flower[t]][e%3],Math.cos(i)*e*2,s*3.1,Math.sin(i)*e*2,{rz:-Math.cos(i)*.09*e,rx:Math.sin(i)*.09*e,glow:!0,sway:0})}).concat([0,1,2,3,4].map(e=>{let i=e*2.5+t,s=[5,3.8,3.2,2.6,2][e];return at(we(s*.62,s*.5,s*2.4,6),[n.glow,"#a8dce4",n.flower[t]][e%3],Math.cos(i)*e*2,s*1.2,Math.sin(i)*e*2,{rz:-Math.cos(i)*.09*e,rx:Math.sin(i)*.09*e,glow:!0,sway:0,lit:-.14})}),[at(yn(6.4,t,.22),"#3b3350",0,.6,0,{sy:.4,sway:0})]),burrow:(n,t)=>[at(is(21,11,t,.1),n.gnd,0,0,0,{sway:0,round:1}),at(he(8,t,.06),"#0d0b14",0,3,15.5,{sz:.5,sy:.85,sway:0}),...[0,1,2,3,4].map(e=>at(yn(3,e+t,.2),"#55505e",Math.cos(e*.8-.1)*11,1+Math.sin(e*.8-.1)*7,17,{sway:0})),...Ns(n,t,6,14,8,1.8)],voidpool:(n,t)=>[at(we(16,17,.8,20),"#2a2438",0,.5,0,{sway:0}),at(we(13.5,13.5,.9,20),n.glow,0,.8,0,{glow:!0,sway:0}),at(we(8,8,.9,16),"#e0b8ff",1,1,1,{glow:!0,sway:0}),...Array.from({length:9},(e,i)=>{let s=i/9*6.283;return at(yn(2.6+1.5*ce(i,t),i,.25),"#3a2f5a",Math.cos(s)*16.4,1,Math.sin(s)*16.4,{sway:0})})],thornbush:(n,t)=>[at(he(8,t,.18),n.shrub[t],0,6,0,{sway:.3,round:1}),at(he(5.6,t+2,.18),n.shrub[(t+1)%3],7,4,3,{sway:.3}),...Array.from({length:12},(e,i)=>{let s=i*2.4;return at(hd(.95,8+3*ce(i,t),5),n.canopy[(t+i)%3],Math.cos(s)*7,5+i%4*2.2,Math.sin(s)*7,{rz:-Math.cos(s)*1.15,rx:Math.sin(s)*1.15,sway:.3})})],lava:(n,t)=>[at(he(11,t,.16),"#2a1c20",0,0,0,{sy:.1,sz:.8,sway:0}),...[0,1,2,3,4].map(e=>at(he(5.2-e*.7,e+t,.22,1),e%2?"#f0a040":n.glow,Math.cos(e*2.1+t)*e*3,1,Math.sin(e*2.1+t)*e*2.2,{sy:.12,sx:1.7,ry:e*.9+t,glow:!0,sway:0}))],spike:(n,t)=>[[4,21,0,0],[2.7,13,6,2],[2.2,10,-5,3]].map(([e,i,s,r],a)=>{let o=new vs(e,i,7,3);return at(o,n.canopy[(t+a)%3],s,i/2,r,{sway:0,rz:(t-1)*.12-s*.02})}).concat([at(yn(5.5,t,.25),n.canopy[(t+1)%3],0,.4,1,{sy:.4,sway:0})]),rail:(n,t)=>[...[-20,20].flatMap(e=>[at(we(2.3,2.7,16,9),yh,e,8,0,{sway:0}),at(he(2.9,1,0,1),vh,e,16.4,0,{sy:.75,sway:0})]),at(we(1.5,1.5,40,7),vh,0,13,0,{rz:Math.PI/2,sway:0}),at(we(1.2,1.2,40,7),yh,0,7.4,0,{rz:Math.PI/2,sway:0}),at(we(.9,.9,12,6),fd,t*8-8,10,0,{rz:.5,sway:0})],shore:(n,t)=>{let e=n.tree==="spire",i=e?["#3b3350","#4a3a48","#2a2438"]:["#8d8a84","#a29d90","#77747c"];return Array.from({length:6},(r,a)=>{let o=3.9+1.7*ce(a,t+2);return at(yn(o,a+t*6,.15,1),i[(a+t)%3],-17+a*6.9+ce(t,a),2.2,ce(a+3,t)*2.4-1.2,{sy:.95,sx:1.05,ry:a,sway:0,lit:.08*(ce(a,t)-.5)})}).concat(e?[at(he(2,t,.2,1),n.glow,4,1.2,4.4,{sy:.5,sx:3,glow:!0,sway:0})]:[at(he(3.4,t,.2,1),n.grass[t],-6+t*7,1.6,-4,{sy:.6,sway:.2}),...Ns(n,t,4,4,8,1.7,10-t*9,-5)])}};ss.bush=(n,t)=>[[13,0,4,0],[9,-11,2,5],[9.5,10,2,-6],[7.5,6,2,11]].flatMap(([e,i,s,r],a)=>[at(he(e,t*7+a,.17),n.canopy[(t+a)%3],i,s,r,{sy:.6,sway:.14,round:1}),...xr(a?7:12,e,i,s,r,n.canopy,t*3+a,{flat:.62,size:2.6,sway:.2})]);ss.crag=(n,t)=>{let e=n.crag||["#8a8678","#5c584e"];return[[12,0,5,0,1.15],[8.5,-11,3,6,.9],[9,10,2,-7,1],[5.5,6,2,12,.8],[4.5,-6,2,-12,.9]].slice(t===1?1:0).map(([i,s,r,a,o],l)=>at(yn(i*(.86+.24*ce(l,t)),t*9+l,.26),new Ft(e[0]).lerp(new Ft(e[1]),(l*.37+t*.2)%1),s,r,a,{sy:o,ry:ce(t,l)*3,rz:(ce(l+4,t)-.5)*.5,sway:0}))};ss.cobble=(n,t)=>{let e=[],i=new Ft(n.gnd).lerp(new Ft("#9a958a"),.62);for(let s=0;s<4;s++)for(let r=0;r<4;r++){let a=ce(r+t*5,s),o=ce(s+3,r+t),l=-15+r*10+(s%2?1.6:-1.6)+(a-.5)*1.4,c=-15+s*10+(o-.5)*1.4;e.push(at(he(5.1+a*.7,r*4+s+t*16,.07,1),i,l,.1,c,{sy:.24,sx:.96+.1*o,sway:0,lit:(a-.5)*.2}))}return e.concat(t===1?[]:Ns(n,t,4,1.5,3.4,1.2,t?5:-5,t?-5:5))};ss.deck=(n,t)=>[-13,13].map(e=>at(we(2,2,40,7),fd,0,.4,e,{rz:Math.PI/2,sway:0})).concat([0,1,2,3,4].map(e=>{let i=new Ni(3.7,3.7,40.6+ce(e,t)*1.6,8,1);return i.scale(1,1,.36),at(i,[yh,vh,"#b48a58","#9a7044"][(e+t*2)%4],-16+e*8,2.5+ce(t,e)*.5,0,{rx:Math.PI/2,ry:0,sway:0})}));var Mh=["tree","shrub","thicket","grass","fern","flower","mush","rock","reed","lily"],Q2=[...Object.keys(ss),"reed","lily"],J2=Object.keys(ud),Oi=(n,t,e)=>{let i=n*374761393+t*668265263+e*2246822519|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},bh=n=>{mi=n?1:0},tx=(n,t,e)=>t==="tree"?()=>ud[n.tree](n,e):t==="ruin"?()=>ss.column(n,e):cd[t]?()=>cd[t](n,e):ss[t]?()=>ss[t](n,e):null;function dd(n,t,e,{small:i=new Set(["grass","flower","lily"]),tint:s=.1}={}){let r=new Kt,a=new Map,o=[],l=new me,c=new Te,u=new H,h=new H,f=new H(0,0,1),d=0,_=0;for(let m of t){let g=((m.v|0)%3+3)%3,y=m.t+"|"+g,S=a.get(y);if(!S){let M=tx(n,m.t,g);if(!M)continue;S={kind:m.t,v:g,build:M,list:[]},a.set(y,S)}S.list.push(m)}for(let m of a.values()){let g=m.list.length,y=m.build(),S=[[ld(y.filter(M=>!M.glow)),e.solid],[ld(y.filter(M=>M.glow)),e.glow]].filter(M=>M[0]);m.mat=new Float32Array(g*16),m.xy=new Float32Array(g*2),m.col=new Float32Array(g*3),_+=g,m.list.forEach((M,w)=>{let x=Oi(M.x|0,M.y|0,7),p=M.sc||.85+Oi(M.x|0,M.y|0,3)*.3,v=M.rot===void 0?1+(Oi(M.x|0,M.y|0,5)-.5)*2*s:1+(Oi(M.x|0,M.y|0,5)-.5)*s;c.setFromAxisAngle(f,M.rot===void 0?x*Math.PI*2:M.rot),u.set(p,p,p),h.set(M.x,M.y,M.z||0),l.compose(h,c,u),m.mat.set(l.elements,w*16),m.xy[w*2]=M.x,m.xy[w*2+1]=M.y,m.col[w*3]=v*(1+(x-.5)*s*.6),m.col[w*3+1]=v,m.col[w*3+2]=v*(1-(x-.5)*s*.6),m.kind==="tree"&&(n.tree==="shroom"||n.tree==="root"||n.tree==="spire")?o.push({x:M.x,y:M.y,z:30+(M.z||0),col:n.glow}):(m.kind==="glowshroom"||m.kind==="crystal"||m.kind==="voidpool"||m.kind==="lava")&&w%2===0&&o.push({x:M.x,y:M.y,z:12,col:n.glow})}),m.list=null,m.ims=S.map(([M,w])=>{let x=new Bn(M,w,g);return x.castShadow=w===e.solid&&!i.has(m.kind),x.receiveShadow=w===e.solid,x.frustumCulled=!1,x.count=0,x.setColorAt(0,xa.set("#fff")),d+=g*M.attributes.position.count/3,r.add(x),x})}let b=0;return r.userData.update=m=>{b=0;for(let g of a.values()){let y=g.xy.length/2,[S]=g.ims,M=0,w=S.instanceMatrix.array,x=S.instanceColor.array;for(let p=0;p<y;p++)m(g.xy[p*2],g.xy[p*2+1])&&(w.set(g.mat.subarray(p*16,p*16+16),M*16),x.set(g.col.subarray(p*3,p*3+3),M*3),M++);for(let p of g.ims)p!==S&&(p.instanceMatrix.array.set(w.subarray(0,M*16)),p.instanceColor.array.set(x.subarray(0,M*3))),p.count=M,p.visible=M>0,p.instanceMatrix.needsUpdate=!0,p.instanceColor.needsUpdate=!0;b+=M}},r.userData.glows=o,r.userData.count=_,r.userData.tris=d,r.userData.info=()=>({items:_,drawn:b}),r.userData.dispose=()=>{for(let m of a.values())for(let g of m.ims)g.geometry.dispose(),g.dispose()},r}function pd(n,{deck:t=!0}={}){let{map:e,ground:i,MW:s,MH:r,T:a}=n,o=[];if(!i)return o;let l=(h,f)=>h>=0&&f>=0&&h<s&&f<r&&!e[f*s+h],c=(h,f)=>l(h,f)&&i[f*s+h]===3,u=n.deckEW;for(let h=0;h<r;h++)for(let f=0;f<s;f++){if(!l(f,h)||i[h*s+f]===3)continue;let d=i[h*s+f]===4,_=(f+.5)*a,b=(h+.5)*a,m=Math.floor(Oi(f,h,31)*3);d&&t&&o.push({t:"deck",x:_,y:b,v:m,sc:a/40,rot:!u||u[h*s+f]?0:Math.PI/2});for(let[g,y,S]of[[0,1,0],[-1,0,Math.PI/2],[0,-1,Math.PI],[1,0,-Math.PI/2]])if(c(f+g,h+y)){let M=d?a/2-1.5:a/2-2.5;o.push({t:d?"rail":"shore",x:_+g*M,y:b+y*M,v:(m+g+2*y+3)%3,sc:a/40,rot:S,dx:g,dy:y})}}return o}function Sh(n,t,e=[]){let i=[],{map:s,ground:r,MW:a,MH:o,T:l}=t,c=a*o,u=f=>r&&r[f]===3,h=(f,d)=>e.every(_=>Math.hypot(_.x-f,_.y-d)>_.r);return n.extras.forEach(([f,d],_)=>{let b=f==="reed"||f==="lily",m=0;for(let g=0;g<d*30&&m<d;g++){let y=Math.floor(Oi(g,_,a)*c),S=y%a,M=y/a|0;if(s[y])continue;if(b){if(f==="lily"?!u(y):!(u(y)||[y-1,y+1,y-a,y+a].some(p=>p>=0&&p<c&&u(p))))continue}else if(u(y)||r&&(r[y]===2||r[y]===4||r[y]>=5))continue;let w=(S+.2+Oi(S,M,_+11)*.6)*l,x=(M+.2+Oi(S,M,_+13)*.6)*l;h(w,x)&&(i.push({t:f,x:w,y:x,v:Math.floor(Oi(S,M,_)*3)}),m++)}}),i}var tn=(n,t)=>{let e=Math.imul(n|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},_a=new Float32Array(65536);for(let n=0;n<65536;n++)_a[n]=tn(n&255,(n>>8)+911);function gi(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i;s=s*s*(3-2*s),r=r*r*(3-2*r);let a=e&255,o=e+1&255,l=(i&255)<<8,c=(i+1&255)<<8,u=_a[l+a],h=_a[c+a];return(u+(_a[l+o]-u)*s)*(1-r)+(h+(_a[c+o]-h)*s)*r}function md(n,t,e){let i=n/e,s=t/e,r=Math.floor(i),a=Math.floor(s),o=9;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){let u=r+c,h=a+l,f=u+.15+.7*tn(u,h)-i,d=h+.15+.7*tn(u+77,h-31)-s,_=f*f+d*d;_<o&&(o=_)}return Math.sqrt(Math.max(0,1-o*.95))}var dn=(n,t,e)=>{let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)},qe=n=>{let t=new Ft(n);return[t.r,t.g,t.b]},De=(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e],Rl={oak:{h:25,lump:24,up:11,rough:2,side:["#6b5238","#8a6a46"],leaf:1,dot:[["shrub",.22],["flower",.12]]},pine:{h:26,lump:20,up:12,rough:3,side:["#4c4a3e","#6a6854"],leaf:1,dot:[["shrub",.2],["fern",.2]]},willow:{h:23,lump:26,up:8,rough:2,side:["#3e3022","#5a4630"],leaf:1,dot:[["reed",.2],["shrub",.14]]},dead:{h:23,lump:30,up:7,rough:7,side:["#4a4654","#6e6a78"],top:["#7a7686","#5c5868"],moss:.25,dot:[["bones",.04],["rock",.14]]},shroom:{h:20,lump:28,up:8,rough:3,side:["#4a3a2a","#6a563c"],top:["#7a7038","#5f6a34"],moss:.5,dot:[["glowshroom",.2],["mush",.16]]},cypress:{h:21,lump:34,up:5,rough:8,side:["#7a7466","#a49c88"],top:["#aaa290","#8a8474"],moss:.45,dot:[["rubble",.16],["ivy",.2]]},maple:{h:25,lump:23,up:11,rough:3,side:["#5c3c26","#8a5a34"],leaf:1,dot:[["leafpile",.16],["shrub",.16]]},root:{h:24,lump:26,up:8,rough:6,side:["#221d30","#3b3350"],top:["#37304a","#274648"],moss:.3,dot:[["crystal",.1],["fern",.12]]},thorn:{h:22,lump:24,up:8,rough:8,side:["#241e34","#3a2f5a"],top:["#45386a","#2e264a"],moss:.2,dot:[["thornbush",.2]]},spire:{h:24,lump:22,up:9,rough:10,side:["#15111e","#2a2438"],top:["#2e273e","#1a1626"],moss:0,dot:[["spike",.16],["lava",.07]]}};function ex(n,t,e=1){let{map:i,MW:s,MH:r,T:a}=n,o=Rl[t.tree]||Rl.oak,l=(h,f)=>h<0||f<0||h>=s||f>=r||i[f*s+h]?1:0,c=(h,f)=>{let d=h/a-.5,_=f/a-.5,b=Math.floor(d),m=Math.floor(_),g=d-b,y=_-m;return(l(b,m)*(1-g)+l(b+1,m)*g)*(1-y)+(l(b,m+1)*(1-g)+l(b+1,m+1)*g)*y};return{mass:c,height:(h,f,d=c(h,f))=>{if(d<.3)return-3;let _=gi(h*.06,f*.06),b=d+(_-.5)*.1,m=dn(.36,.56,b),g=dn(.44,.72,b);return-3+e*((o.h+3)*m+g*o.up*md(h,f,o.lump)+(gi(h*.11+40,f*.11)-.5)*o.rough*m+(d>.9?gi(h*.02,f*.02)*5:0))},L:o,k3:e}}var nx=16;function ix(n,t,e,i){let{map:s,ground:r,MW:a,MH:o,T:l}=n,c=e?10:nx,u=a*c,h=o*c,f=document.createElement("canvas");f.width=u,f.height=h;let d=f.getContext("2d"),_=d.createImageData(u,h),b=_.data,m=new Uint8Array(a*o);for(let O=0;O<m.length;O++)m[O]=n.bld&&n.bld[O]?7:s[O]?0:r?r[O]===4?3:r[O]:0;let g=n.chunks.map(O=>({c:O,w:O.canvas.width,h:O.canvas.height,d:O.canvas.getContext("2d").getImageData(0,0,O.canvas.width,O.canvas.height).data,s:O.canvas.width/((O.tx1-O.tx0)*l)})),y=(O,Z)=>{let tt=O/l,dt=Z/l;for(let pt of g)if(tt>=pt.c.tx0&&tt<pt.c.tx1&&dt>=pt.c.ty0&&dt<pt.c.ty1){let q=(Math.min(pt.h-1,Math.floor((Z-pt.c.ty0*l)*pt.s))*pt.w+Math.min(pt.w-1,Math.floor((O-pt.c.tx0*l)*pt.s)))*4;return[pt.d[q]/255,pt.d[q+1]/255,pt.d[q+2]/255]}return[.4,.45,.35]},S={};for(let O=0,Z=0;O<m.length;O+=7){if(s[O])continue;let tt=m[O],dt=S[tt]||(S[tt]=[0,0,0,0]);if(!(dt[3]>900))for(let pt=0;pt<3;pt++){let q=y((O%a+.2+.6*tn(O,pt))*l,((O/a|0)+.2+.6*tn(pt,O))*l);dt[0]+=q[0],dt[1]+=q[1],dt[2]+=q[2],dt[3]++}}let M=(O,Z)=>{let tt=S[O];return tt&&tt[3]?[tt[0]/tt[3],tt[1]/tt[3],tt[2]/tt[3]]:Z},w=M(0,qe(t.gnd)),x=M(1,De(qe(t.gnd),qe("#8a6a46"),.5)),p=M(2,qe("#a89a7c")),v=De(w,qe(t.grass[1]),.34),A=De(w,qe(t.grass[2]),.24),E=De(w,qe(t.grass[0]),.4).map(O=>O*.84),T=t.tree==="spire",I=T?qe("#241a22"):De(qe(t.gnd),qe("#4e3c28"),.6),U=T?qe("#3a2a30"):De(x,qe("#c8b48a"),.45),L=x.map(O=>O*.8),D=De(x,qe("#d8c8a0"),.28),W=qe(t.water.deep).map(O=>O*.7),z=p.map(O=>O*.66),X=new Float32Array(8);for(let O=0;O<h;O++){let Z=(O+.5)/c-.5,tt=Math.floor(Z),dt=Z-tt,pt=Math.max(0,tt),q=Math.min(o-1,tt+1),xt=(O+.5)/c*l;for(let Et=0;Et<u;Et++){let Bt=(Et+.5)/c-.5,F=Math.floor(Bt),gt=Bt-F,Ht=Math.max(0,F),N=Math.min(a-1,F+1),V=(Et+.5)/c*l,nt=pt*a+Ht,J=pt*a+N,Q=q*a+Ht,it=q*a+N,ht=m[nt],j=m[J],mt=m[Q],ft=m[it],yt=ht,ut=1,Ut=ht===3?1:0,k=gi(V*.045,xt*.045),Yt=gi(V*.13+31,xt*.13+9);if(ht!==j||ht!==mt||ht!==ft){X.fill(0),X[ht]+=(1-gt)*(1-dt),X[j]+=gt*(1-dt),X[mt]+=(1-gt)*dt,X[ft]+=gt*dt,Ut=X[3];let Ot=-9,Wt=-9;for(let P=0;P<8;P++){if(!X[P])continue;let R=X[P]+(P===3?0:(gi(V*.07+P*37,xt*.07)-.5)*.3);R>Ot?(Wt=Ot,Ot=R,yt=P):R>Wt&&(Wt=R)}ut=Ot-Wt}let St;if(yt===0){let Ot=gi(V*.011+5,xt*.011);St=De(w,v,dn(.35,.8,k)),St=De(St,E,dn(.52,.85,Ot)*.6),St=De(St,A,dn(.62,.9,Yt)*.7);let Wt=.95+.1*Yt;St=[St[0]*Wt,St[1]*Wt,St[2]*Wt]}else yt===1?(St=De(x,L,dn(.4,.85,k)*.7),St=De(St,D,dn(.55,.9,Yt)*.7),ut<.3&&(St=De(St,L,(1-ut/.3)*.45))):yt===3?St=Ut<.62?De(I,W,dn(.5,.62,Ut)):W:yt===2?St=De(z,w,dn(.6,.85,k)*.35):St=y(V,xt);if(yt!==3&&Ut>.1){let Ot=dn(.14,.46,Ut+(Yt-.5)*.12);St=De(St,Ut>.34?I:U,Ot*.85)}let qt=s[nt]*(1-gt)*(1-dt)+s[J]*gt*(1-dt)+s[Q]*(1-gt)*dt+s[it]*gt*dt,vt=1-.36*dn(.04,.45,qt),xe=(O*u+Et)*4;b[xe]=St[0]*vt*255,b[xe+1]=St[1]*vt*255,b[xe+2]=St[2]*vt*255,b[xe+3]=yt===0?255:196}}return d.putImageData(_,0,0),f}var sx=640;function rx(n,t,e,i,s){let{MW:r,MH:a,T:o}=n,{mass:l,height:c,L:u}=i,h=e?o/3:o/5,f=Math.round(r*o/h),d=Math.round(a*o/h),_=new Float32Array((f+1)*(d+1)),b=new Float32Array((f+1)*(d+1)),m=new Kt,g=0;for(let p=0;p<=d;p++)for(let v=0;v<=f;v++){let A=v*h,E=p*h,T=l(A,E),I=p*(f+1)+v;b[I]=T,_[I]=c(A,E,T)}let y=u.side.map(qe),S=t.canopy.map(qe),M=(u.top||u.side).map(qe),w=De(qe(t.grass[0]),qe(t.shrub[0]),.5),x=sx/h|0;for(let p=0;p<d;p+=x)for(let v=0;v<f;v+=x){let A=[],E=[],T=[],I=[],U=new Map,L=(z,X)=>{let O=X*(f+1)+z,Z=U.get(O);if(Z!==void 0)return Z;Z=A.length/3,U.set(O,Z);let tt=z*h,dt=X*h,pt=_[O],q=(_[Math.min(f,z+1)+X*(f+1)]-_[Math.max(0,z-1)+X*(f+1)])/(2*h),xt=(_[z+Math.min(d,X+1)*(f+1)]-_[z+Math.max(0,X-1)*(f+1)])/(2*h),Et=Math.hypot(q,xt,1);A.push(tt,dt,pt),E.push(-q/Et,-xt/Et,1/Et);let Bt=Math.max(0,Math.min(1,pt/i.k3/(u.h+u.up*.5))),F=1-1/Et,gt=gi(tt*.05+9,dt*.05),Ht=gi(tt*.17,dt*.17+60),N=md(tt,dt,u.lump),V,nt=.5+.5*Math.sin(pt/i.k3*.75+gt*5),J=De(y[0],y[1],Math.min(1,Bt*.75+nt*.3));if(u.leaf){let mt=De(S[tn(Math.floor(tt/u.lump),Math.floor(dt/u.lump))*3|0],S[0],.45);V=De(J,mt.map(ft=>ft*(.66+.42*N+.16*(Ht-.5))),dn(.34,.62,Bt+(Ht-.5)*.3))}else{let mt=De(M[0],M[1],dn(.3,.7,gt)).map(ft=>ft*(.76+.3*N+.2*(Ht-.5)));V=De(J,mt,dn(.5,.85,Bt-F*.25+.12)),u.moss&&(V=De(V,w,u.moss*dn(.45,.8,Ht*.5+gt*.5+.1-F*.3)*(Bt>.3?1:.4)))}let Q=(mt,ft)=>_[Math.max(0,Math.min(d,X+ft))*(f+1)+Math.max(0,Math.min(f,z+mt))],it=(Q(-2,0)+Q(2,0)+Q(0,-2)+Q(0,2)+Q(-2,-2)+Q(2,2)+Q(-2,2)+Q(2,-2))/8,ht=Math.max(-1,Math.min(1,(it-pt)/(5*i.k3))),j=(.7+.3*dn(0,.35,Bt))*(ht>0?1-.32*ht:1-.08*ht);return T.push(V[0]*j,V[1]*j,V[2]*j),Z};for(let z=p;z<Math.min(d,p+x);z++)for(let X=v;X<Math.min(f,v+x);X++){let O=z*(f+1)+X;if(b[O]<.3&&b[O+1]<.3&&b[O+f+1]<.3&&b[O+f+2]<.3)continue;let Z=L(X,z),tt=L(X+1,z),dt=L(X+1,z+1),pt=L(X,z+1);I.push(Z,dt,tt,Z,pt,dt),g++}if(!I.length)continue;let D=new be;D.setAttribute("position",new $t(A,3)),D.setAttribute("normal",new $t(E,3)),D.setAttribute("color",new $t(T,3)),D.setIndex(new _s(I,1)),D.computeBoundingSphere(),D.boundingSphere.radius+=60;let W=new oe(D,s);W.castShadow=!0,W.receiveShadow=!0,m.add(W)}return m.userData.quads=g,m.userData.dispose=()=>m.children.forEach(p=>p.geometry.dispose()),m}function ax(n){let{map:t,ground:e,isle:i,MW:s,MH:r,T:a}=n;if(!i)return null;let o=document.createElement("canvas");o.width=s,o.height=r;let l=o.getContext("2d"),c=l.createImageData(s,r);for(let _=0;_<s*r;_++){let b=!i[_]&&e[_]!==2&&e[_]!==4&&e[_]!==3;c.data[_*4]=78,c.data[_*4+1]=142,c.data[_*4+2]=172,c.data[_*4+3]=b||t[_]?255:0}l.putImageData(c,0,0);let u=new zn(o);u.magFilter=u.minFilter=ze,u.generateMipmaps=!1,u.colorSpace=Qe;let h=new ke({map:u,transparent:!0,opacity:0,depthWrite:!1}),f=new Rn(s*a,r*a).scale(1,-1,1),d=new oe(f,h);return d.position.set(s*a/2,r*a/2,1.4),d.visible=!1,d.receiveShadow=!0,d.userData.set=_=>{d.visible=_>.02,h.opacity=.62*_,d.position.z=.8+1.2*_},d.userData.dispose=()=>{u.dispose(),h.dispose(),f.dispose()},d}function ox(n,t,e,i){let{map:s,MW:r,MH:a,T:o}=n,l=n.ground||[],c=[],u=(m,g)=>m>=0&&g>=0&&m<r&&g<a&&!s[g*r+m],h=(m,g)=>u(m,g)?l[g*r+m]||0:-1,f=n.avoid||[],d=(m,g)=>f.every(y=>Math.hypot(y.x-m,y.y-g)>y.r*.8),_=(m,g)=>{let y=i.height(m,g);return y>1?y-1.5:0},b=(m,g,y,S,M)=>c.push(Object.assign({t:m,x:g,y,v:S,z:_(g,y)},M));for(let m of n.props)m.t!=="lamp"&&b(m.t,m.x,m.y,m.v);for(let m of Sh(t,n,f))b(m.t,m.x,m.y,m.v);for(let m of pd(n))c.push(m);for(let m=0;m<a;m++)for(let g=0;g<r;g++){let y=tn(g*7,m*13),S=tn(m*5+3,g*11),M=g*o,w=m*o,x=S*3|0;if(s[m*r+g]){if(i.L.leaf&&y<(e?.12:.86)&&b("bush",M+o*(.3+.4*S),w+o*(.3+.4*tn(g,m+9)),x,{sc:.8+.45*S}),!i.L.leaf&&y<(e?.1:.5)&&b("crag",M+o*(.3+.4*S),w+o*(.3+.4*tn(g,m+9)),x,{sc:.7+.6*tn(g+5,m)}),e&&y>.5||!(u(g+1,m)||u(g-1,m)||u(g,m+1)||u(g,m-1)))continue;let v=y;for(let[A,E]of i.L.dot){if(v<E){b(A,M+o*(.3+.4*S),w+o*(.3+.4*tn(g,m)),x,{sc:.7+.4*S});break}v-=E}continue}let p=l[m*r+g]||0;if(p===0){if(e)continue;let v=1+(y*3|0);for(let A=0;A<v;A++){let E=tn(g*31+A,m*17-A),T=tn(m*29+A,g*19+A);gi((M+E*o)*.011+5,(w+T*o)*.011)<.34&&A||b("grass",M+E*o,w+T*o,(E*97|0)%3,{sc:.5+.45*T,z:0})}S>.965&&b("flower",M+o*.5,w+o*.4,x,{sc:.8,z:0}),y<.008&&d(M,w)&&b("log",M+o/2,w+o/2,x,{z:0})}else if(p===1){if(e)continue;y<.3&&b("rock",M+o*(.15+.7*S),w+o*(.15+.7*tn(g+3,m)),x,{sc:.14+.16*S,z:0});for(let[v,A]of[[1,0],[-1,0],[0,1],[0,-1]])h(g+v,m+A)===0&&tn(g*3+v,m*3+A)<.7&&b("grass",M+o*(.5+v*.47+(A?tn(g,m+v)-.5:0)),w+o*(.5+A*.47+(v?tn(m,g+A)-.5:0)),x,{sc:.55+.3*S,z:0})}else p===2&&b("cobble",M+o/2,w+o/2,x,{z:0,sc:o/40,rot:(y*4|0)*Math.PI/2})}return c}function gd(n,t,e=!1,i=!1){n.bld&&n.bld.some(x=>x)&&(n=Object.assign({},n,{map:n.map.map((x,p)=>x&&!n.bld[p]?1:0)}));let{MW:s,MH:r,T:a}=n,o=new Kt,l=ex(n,t,i?.66:1);bh(e);let c=new zn(ix(n,t,e,l));c.magFilter=ze,c.minFilter=ti,c.anisotropy=4,c.colorSpace=Qe;let u=ga(new ke({map:c}),{ground:!0}),h=new Rn(s*a,r*a).scale(1,-1,1),f=new oe(h,u);f.position.set(s*a/2,r*a/2,0),f.receiveShadow=!0,o.add(f);let d=new Le({color:new Ft((Rl[t.tree]||Rl.oak).side[0]).multiplyScalar(.34)}),_=new Rn(s*a*3,r*a*3).scale(1,-1,1),b=new oe(_,d);b.position.set(s*a/2,r*a/2,-4),o.add(b);let m=ga(new ke({vertexColors:!0}),{fade:!0,grain:!0}),g=rx(n,t,e,l,m);o.add(g);let y=ga(new ke({vertexColors:!0}),{sway:!0,fade:!0}),S=ga(new Le({vertexColors:!0}),{sway:!0,fade:!0,lit:!1}),M=dd(Object.assign({},t,{crag:l.L.top||l.L.side}),ox(n,t,e,l),{solid:y,glow:S},{small:new Set(["grass","flower","lily","cobble","deck"])});o.add(M),bh(!1);let w=ax(n);return w&&o.add(w),o.userData.tide=x=>{w&&w.userData.set(x)},o.userData.pixel=!!i,o.userData.light=!!e,o.userData.blocks=M.userData.count+g.userData.quads,o.userData.glows=M.userData.glows,o.userData.info=M.userData.info,o.userData.update=M.userData.update,o.userData.dispose=()=>{g.userData.dispose(),M.userData.dispose(),w&&w.userData.dispose();for(let x of[h,u,c,_,d,m,y,S])x.dispose()},o}var lx="varying vec2 vW;void main(){vW=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",cx=`uniform vec3 deep,shallow,foam,hi;uniform float t,light,glow,px,wind,rain,snow;uniform vec2 size;uniform sampler2D field;varying vec2 vW;
${_h}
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
}`;function hx(n){let{map:t,ground:e,MW:i,MH:s}=n,r=new Uint8Array(i*s);for(let a=0;a<r.length;a++)r[a]=!t[a]&&e&&(e[a]===3||e[a]===4)?255:0;return r}function xd(n,t,e){let{map:i,ground:s,MW:r,MH:a,T:o}=n;if(!s)return null;let l=hx(n),c=[],u=.8,h=(y,S)=>y>=0&&S>=0&&y<r&&S<a&&l[S*r+y]>0;for(let y=0;y<a;y++)for(let S=0;S<r;S++){let M=!1;for(let A=-1;A<=1&&!M;A++)for(let E=-1;E<=1;E++)if(h(S+E,y+A)){M=!0;break}if(!M)continue;let w=S*o,x=w+o,p=y*o,v=p+o;c.push(w,p,u,x,v,u,x,p,u,w,p,u,w,v,u,x,v,u)}if(!c.length)return null;let f=new be;f.setAttribute("position",new $t(c,3));let d=new hi(l,r,a,Is,He);d.minFilter=d.magFilter=ze,d.wrapS=d.wrapT=Un,d.unpackAlignment=1,d.needsUpdate=!0;let _=y=>new H(...new Ft(y).toArray()),b=t.tree==="spire",m=new Ue({vertexShader:lx,fragmentShader:cx,uniforms:{deep:new Ae(_(t.water.deep)),shallow:new Ae(_(t.water.shallow)),foam:new Ae(_(t.water.foam)),hi:new Ae(_(t.water.hi)),t:new Ae(0),light:new Ae(1),glow:new Ae(b?1:0),px:new Ae(e||0),size:new Ae(new te(r*o,a*o)),field:new Ae(d),wind:an.wind,rain:an.rain,snow:an.snow}}),g=new oe(f,m);return g.frustumCulled=!1,g.receiveShadow=!1,g.renderOrder=0,g.userData.update=(y,S,M)=>{m.uniforms.t.value=y,m.uniforms.light.value=S,m.uniforms.px.value=M?0:e||0},g.userData.dispose=()=>{f.dispose(),m.dispose(),d.dispose()},g}var ux=`attribute vec3 color;attribute float size,alpha;varying vec3 vC;varying float vA,vS;
void main(){vC=color;vA=alpha;vS=size;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=size;}`,fx=`varying vec3 vC;varying float vA,vS;
void main(){vec2 d=gl_PointCoord-.5;if(vA<.01||(vS>5.&&dot(d,d)>.25))discard;gl_FragColor=vec4(vC,vA);}`,yd={butterflies:{n:26,cols:["#f0e070","#f08ab0","#e8e4d0","#6aa8c8"],size:[2,3],glow:!1,z:[8,40],move:"flutter"},pollen:{n:120,cols:["#fff6c0","#f0e070"],size:[1,2],glow:!0,z:[4,70],move:"drift",alpha:.55},fireflies:{n:70,cols:["#f0e070","#a8d060"],size:[2,3],glow:!0,z:[4,32],move:"blink",night:!0},dust:{n:90,cols:["#a89a7c","#c8c4b0"],size:[1,2],glow:!1,z:[2,50],move:"drift",alpha:.5},spores:{n:130,cols:["#90e040","#a8d060","#c080ff"],size:[1,3],glow:!0,z:[0,80],move:"rise",alpha:.7},leaves:{n:46,cols:["#2f7a3f","#4f8a3f","#5a9a48"],size:[2,3],glow:!1,z:[0,90],move:"fall"},autumn:{n:80,cols:["#c88a30","#a8682a","#e8463f","#f0a040"],size:[2,3],glow:!1,z:[0,90],move:"fall"},mist:{n:34,cols:["#a8dce4","#e8e4d0"],size:[14,22],glow:!1,z:[0,10],move:"drift",alpha:.13},ash:{n:150,cols:["#6a6574","#8a8678","#c080ff"],size:[1,2],glow:!1,z:[0,90],move:"fall",alpha:.75},embers:{n:150,cols:["#e8463f","#ff6a5f","#f0a040"],size:[1,3],glow:!0,z:[0,90],move:"rise"}},wh=900,Bi=(n,t)=>n+Math.random()*(t-n);function _d(n,t){let e=new be;e.setAttribute("position",new $t(new Float32Array(n*3),3)),e.setAttribute("color",new $t(new Float32Array(n*3),3)),e.setAttribute("size",new $t(new Float32Array(n),1)),e.setAttribute("alpha",new $t(new Float32Array(n),1));let i=new Ue({vertexShader:ux,fragmentShader:fx,transparent:!0,depthWrite:!1,blending:kn,blendEquation:rn,blendSrc:In,blendDst:t?Sn:Jn,blendSrcAlpha:Gn,blendDstAlpha:Sn}),s=new ys(e,i);return s.frustumCulled=!1,s.renderOrder=3,s}function vd(n){let t=_d(wh+260,!1),e=_d(wh+260,!0);n.add(t,e);let i=new Ft,s=null,r=[],a=[],o=(l,c,u,h,f,d,_,b)=>{let m=l.geometry.attributes;m.position.array.set([u,h,f],c*3),i.set(d),m.color.array.set([i.r,i.g,i.b],c*3),m.size.array[c]=_,m.alpha.array[c]=b};return{setWeather(l){s=yd[l]||null,r=[]},burst(l,c,u,h,{n:f=14,power:d=1,dir:_,up:b=60,life:m=.45,size:g=2,glow:y=!0,grav:S=220}={}){for(let M=0;M<f*d&&a.length<wh;M++){let w=_===void 0?Bi(0,Math.PI*2):_+Bi(-.9,.9),x=Bi(40,150)*d;a.push({x:l,y:c,z:u,vx:Math.cos(w)*x,vy:Math.sin(w)*x*.7,vz:Bi(b*.4,b)*d,t:m*Bi(.6,1.2),m,c:Array.isArray(h)?h[M%h.length]:h,s:Math.round(Bi(g*.6,g+.5)),g:y,grav:S})}},update(l,c){let u=c.vw,h=c.vh,f=c.cx,d=c.cy,_=c.time,b=c.night||0,m=c.reduced,g=0,y=0;if(s){let S=s,M=Math.min(260,Math.round(S.n*(m?.35:1)*Math.min(1.6,u*h/(820*470))));for(;r.length<M;)r.push({ox:Math.random(),oy:Math.random(),z:Bi(S.z[0],S.z[1]),ph:Math.random()*6.28,s:Math.round(Bi(S.size[0],S.size[1])),c:S.cols[Math.random()*S.cols.length|0],sp:Bi(.6,1.4)});for(let w=0;w<M;w++){let x=r[w],p=m?.25:1,v=0,A=0,E=0,T=S.alpha||1;S.move==="flutter"?(v=Math.sin(_*.7*x.sp+x.ph)*60,A=Math.cos(_*.5*x.sp+x.ph)*40,E=Math.sin(_*6+x.ph)*4):S.move==="drift"?(x.ox+=l*.006*x.sp*p,A=Math.sin(_*.3+x.ph)*12,E=Math.sin(_*.8+x.ph)*3):S.move==="blink"?(v=Math.sin(_*.4+x.ph)*30,A=Math.cos(_*.33+x.ph)*24,T=Math.max(0,Math.sin(_*2*x.sp+x.ph))*(S.night?.25+b:1)):S.move==="rise"?(x.z+=l*14*x.sp*p,x.z>S.z[1]&&(x.z=S.z[0],x.ox=Math.random(),x.oy=Math.random()),v=Math.sin(_+x.ph)*6,T*=Math.min(1,(S.z[1]-x.z)/20)):S.move==="fall"&&(x.z-=l*22*x.sp*p,x.ox+=l*.01*p,x.z<S.z[0]&&(x.z=S.z[1],x.ox=Math.random(),x.oy=Math.random()),v=Math.sin(_*1.5+x.ph)*10);let I=f-u/2+((x.ox*u+v)%u+u)%u,U=d-h/2+((x.oy*(h+120)+A)%(h+120)+h+120)%(h+120);S.glow?o(e,y++,I,U,x.z+E,x.c,x.s,T):o(t,g++,I,U,x.z+E,x.c,x.s,T)}}a=a.filter(S=>(S.t-=l)>0);for(let S of a){S.x+=S.vx*l,S.y+=S.vy*l,S.z+=S.vz*l,S.vz-=S.grav*l,S.z<0&&(S.z=0,S.vz*=-.3,S.vx*=.6,S.vy*=.6);let M=Math.min(1,S.t/S.m*1.5);S.g?o(e,y++,S.x,S.y,S.z,S.c,S.s,M):o(t,g++,S.x,S.y,S.z,S.c,S.s,M)}for(let[S,M]of[[t,g],[e,y]]){let w=S.geometry;w.setDrawRange(0,M);for(let x of["position","color","size","alpha"])w.attributes[x].needsUpdate=!0}},counts:()=>({weather:r.length,bursts:a.length}),dispose(){for(let l of[t,e])l.geometry.dispose(),l.material.dispose()}}}var Md={transparent:!0,depthWrite:!1,blending:kn,blendEquation:rn,blendSrc:In,blendDst:Sn,blendSrcAlpha:Gn,blendDstAlpha:Sn},dx="attribute vec3 color;attribute float size;varying vec3 vC;void main(){vC=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=size;}",px="varying vec3 vC;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float a=r<.3?.9:r<.6?.45:.18;gl_FragColor=vec4(mix(vec3(1.),vC,smoothstep(.0,.35,r)),a);}",mx="attribute vec2 st;varying vec2 vSt;void main(){vSt=st;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",gx=`uniform vec3 col;uniform float t,power;varying vec2 vSt;
void main(){float w=abs(vSt.y),flick=.85+.15*sin(vSt.x*40.-t*50.);
  float core=step(w,.18),mid=step(w,.5),edge=step(w,1.);
  vec3 c=mix(col,vec3(1.),core);float a=(core*.9+mid*.35+edge*.15)*flick*power*smoothstep(0.,.04,vSt.x)*(1.-smoothstep(.92,1.,vSt.x));
  if(a<.02)discard;gl_FragColor=vec4(c,a);}`,Cl=160,xx=6;function bd(n,t){let e=new be;e.setAttribute("position",new $t(new Float32Array(Cl*3),3)),e.setAttribute("color",new $t(new Float32Array(Cl*3),3)),e.setAttribute("size",new $t(new Float32Array(Cl),1));let i=new ys(e,new Ue(Object.assign({vertexShader:dx,fragmentShader:px},Md)));i.frustumCulled=!1,i.renderOrder=4,n.add(i);let s=[];for(let l=0;l<xx;l++){let c=new be;c.setAttribute("position",new $t(new Float32Array(18),3)),c.setAttribute("st",new $t([0,-1,1,1,1,-1,0,-1,0,1,1,1],2));let u=new oe(c,new Ue(Object.assign({vertexShader:mx,fragmentShader:gx,side:2,uniforms:{col:new Ae(new H(1,1,1)),t:new Ae(0),power:new Ae(1)}},Md)));u.frustumCulled=!1,u.renderOrder=5,u.visible=!1,n.add(u),s.push(u)}let r=new Ft,a=[],o=l=>typeof l=="string"&&l[0]!=="#"&&l.indexOf(",")>0&&!l.startsWith("rgb")?"rgb("+l+")":l;return{update(l,c){let u=c.time||0,h=e.attributes,f=0;for(let b of c.shots||[]){if(f>=Cl)break;r.set(o(b.col||"255,200,120")),h.position.array.set([b.x,b.y,b.z||18],f*3),h.color.array.set([r.r,r.g,r.b],f*3),h.size.array[f]=b.big?26:13,f++}e.setDrawRange(0,f),h.position.needsUpdate=h.color.needsUpdate=h.size.needsUpdate=!0;let d=c.beams||[];s.forEach((b,m)=>{let g=d[m];if(b.visible=!!g,!g)return;let y=g.z||24,S=Math.cos(g.a),M=Math.sin(g.a),w=g.full?16:11,x=-M*w,p=S*w,v=g.x+S*g.len,A=g.y+M*g.len;b.geometry.attributes.position.array.set([g.x+x,g.y+p,y,v-x,A-p,y,v+x,A+p,y,g.x+x,g.y+p,y,g.x-x,g.y-p,y,v-x,A-p,y]),b.geometry.attributes.st.array.set([0,1,1,-1,1,1,0,1,0,-1,1,-1]),b.geometry.attributes.st.needsUpdate=!0,b.geometry.attributes.position.needsUpdate=!0;let T=b.material.uniforms;r.set(o(g.col||"170,255,210")),T.col.value.set(r.r,r.g,r.b),T.t.value=u,T.power.value=g.full?1:.8,Math.random()<.5&&t&&t.burst(v,A,y,[o(g.col||"170,255,210"),"#fff6c0"],{n:2,power:.6,up:40,life:.3,size:2})});for(let b of c.hits||[]){let m=o(b.col||"255,220,150"),g=b.power||1;t&&t.burst(b.x,b.y,b.z||22,[m,"#fff6c0"],{n:b.k==="bossdie"?60:b.k==="gib"?20:10,power:Math.min(2,g),up:b.k==="bossdie"?160:70,life:b.k==="bossdie"?1:.4,size:b.k==="bossdie"?3:2}),a.push({x:b.x,y:b.y,z:30,col:m,r:b.k==="bossdie"?320:120,i:b.k==="bossdie"?2:.7,t:b.k==="bossdie"?.6:.14,m:b.k==="bossdie"?.6:.14})}a=a.filter(b=>(b.t-=l)>0);let _=a.map(b=>({x:b.x,y:b.y,z:b.z,col:b.col,r:b.r,i:b.i*b.t/b.m}));for(let b of d)_.push({x:b.x+Math.cos(b.a)*b.len*.5,y:b.y+Math.sin(b.a)*b.len*.5,z:30,col:o(b.col||"170,255,210"),r:Math.max(140,b.len*.6),i:b.full?1.4:.9});return _},dispose(){e.dispose(),i.material.dispose(),s.forEach(l=>{l.geometry.dispose(),l.material.dispose()})}}}var _x=["n","grade","sat","lift","ink","sun","sky","gnd","tree","canopy","trunk","shrub","grass","flower","extras","water","weather","glow"],_r=[{n:"Sunrise Hollow",grade:[1.025,1,.96],sat:1.05,lift:[0,0,0],ink:"#1a1626",sun:"#fff6c0",sky:"#f8f4e4",gnd:"#c8c4b0",tree:"oak",canopy:["#3f9048","#5a9a48","#2f7a3f"],trunk:"#4a3524",shrub:["#2f7a3f","#4f8a3f","#3f9048"],grass:["#4f8a3f","#5a9a48","#a8d060"],flower:["#f0e070","#f08ab0","#e8e4d0"],extras:[["stone",14],["flowerbed",30]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#e8e4d0",hi:"#a8dce4"},weather:"butterflies",glow:"#fff6c0"},{n:"Noonshade Thicket",grade:[1,1.015,.97],sat:1.03,lift:[0,0,0],ink:"#1a1626",sun:"#f8f4e4",sky:"#f8f4e4",gnd:"#9c8e70",tree:"pine",canopy:["#2a5f38","#2f7a3f","#1f3e2a"],trunk:"#5c4c3c",shrub:["#2f7a3f","#2a5f38","#4f8a3f"],grass:["#3f9048","#4f8a3f","#a8d060"],flower:["#f0e070","#f0a040","#f8f4e4"],extras:[["stump",20],["fernbed",30]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#f8f4e4",hi:"#a8dce4"},weather:"pollen",glow:"#fff6c0"},{n:"Duskwater Fen",grade:[1.04,.965,.93],sat:.95,lift:[.02,0,0],ink:"#2a2438",sun:"#e8c95c",sky:"#70c0a8",gnd:"#3e6a48",tree:"willow",canopy:["#3e6a48","#2f6a60","#20504c"],trunk:"#4a3524",shrub:["#2f6a60","#3e6a48","#20504c"],grass:["#3e6a48","#2f6a60","#70c0a8"],flower:["#9a7ad8","#70c0a8","#f0e070"],extras:[["reed",90],["lily",60],["stump",10]],water:{deep:"#20504c",shallow:"#2f6a60",foam:"#70c0a8",hi:"#a8dce4"},weather:"fireflies",glow:"#f0e070"},{n:"Webbed Barrow",grade:[.95,.975,1.04],sat:.72,lift:[0,0,.02],ink:"#0d0b14",sun:"#a8dce4",sky:"#8a8678",gnd:"#4e4a5a",tree:"dead",canopy:["#5c4c3c","#4a3524","#6a6574"],trunk:"#4a3524",shrub:["#3e6a48","#443f54","#2a5f38"],grass:["#3e6a48","#6a6574","#8a8678"],flower:["#9a7ad8","#e8e4d0","#a8dce4"],extras:[["stone",40],["mound",18],["web",22],["bones",16]],water:{deep:"#1c2a4a",shallow:"#2c4470",foam:"#c8c4b0",hi:"#6aa8c8"},weather:"dust",glow:"#a8dce4"},{n:"Sporefall Marsh",grade:[1,1.03,.93],sat:1,lift:[0,.01,0],ink:"#1a1626",sun:"#a8d060",sky:"#c8c4b0",gnd:"#7a7038",tree:"shroom",canopy:["#9a7ad8","#c25a66","#f0a040"],trunk:"#e8e4d0",shrub:["#7a7038","#4f8a3f","#3e6a48"],grass:["#7a7038","#90e040","#4f8a3f"],flower:["#90e040","#c080ff","#f0a040"],extras:[["glowshroom",70],["reed",40]],water:{deep:"#5c4c3c",shallow:"#7a7038",foam:"#90e040",hi:"#a8d060"},weather:"spores",glow:"#90e040"},{n:"Ruined Vale",grade:[1.01,.995,.97],sat:.88,lift:[0,0,0],ink:"#1a1626",sun:"#fff6c0",sky:"#e8e4d0",gnd:"#8a8678",tree:"cypress",canopy:["#2a5f38","#3e6a48","#1f3e2a"],trunk:"#4a3524",shrub:["#3e6a48","#2f7a3f","#4f8a3f"],grass:["#4f8a3f","#3e6a48","#8a8678"],flower:["#e8e4d0","#f08ab0","#f0e070"],extras:[["column",34],["rubble",40],["ivy",20]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#e8e4d0",hi:"#a8dce4"},weather:"leaves",glow:"#fff6c0"},{n:"Rustleaf Woods",grade:[1.05,.99,.92],sat:1.02,lift:[.01,0,0],ink:"#2a211a",sun:"#f2c9a0",sky:"#f0e070",gnd:"#a8682a",tree:"maple",canopy:["#c88a30","#a8682a","#f0a040"],trunk:"#e8e4d0",shrub:["#a8682a","#c88a30","#7a5a38"],grass:["#8a6840","#c88a30","#7a7038"],flower:["#e8463f","#f0a040","#f0e070"],extras:[["leafpile",50],["gear",16],["stump",14]],water:{deep:"#3d7486",shallow:"#4a879a",foam:"#f0e070",hi:"#a8dce4"},weather:"autumn",glow:"#f0a040"},{n:"Midnight Warrens",grade:[.92,.96,1.08],sat:.85,lift:[0,0,.03],ink:"#0d0b14",sun:"#6aa8c8",sky:"#2c4470",gnd:"#2a2438",tree:"root",canopy:["#20504c","#1f3e2a","#2c4470"],trunk:"#2a211a",shrub:["#20504c","#2c4470","#1f3e2a"],grass:["#20504c","#3a8a7a","#2c4470"],flower:["#70c0a8","#6aa8c8","#9a7ad8"],extras:[["crystal",46],["burrow",16],["stone",18]],water:{deep:"#1c2a4a",shallow:"#2c4470",foam:"#a8dce4",hi:"#6aa8c8"},weather:"mist",glow:"#70c0a8"},{n:"Blightmoor",grade:[1,.94,1.05],sat:.9,lift:[.01,0,.02],ink:"#0d0b14",sun:"#9a7ad8",sky:"#6a4c9a",gnd:"#3a2f5a",tree:"thorn",canopy:["#4c3a70","#3a2f5a","#6a4c9a"],trunk:"#2a2438",shrub:["#3a2f5a","#4c3a70","#443f54"],grass:["#443f54","#4c3a70","#6a4c9a"],flower:["#c080ff","#ff70a0","#70e0c0"],extras:[["voidpool",22],["thornbush",40],["bones",14]],water:{deep:"#2c2448",shallow:"#3a2f5a",foam:"#c080ff",hi:"#9a7ad8"},weather:"ash",glow:"#c080ff"},{n:"The Last Night",grade:[1.03,.92,.92],sat:.78,lift:[.03,0,0],ink:"#0d0b14",sun:"#ff6a5f",sky:"#3a1418",gnd:"#1a1626",tree:"spire",canopy:["#1a1626","#2a2438","#3b3350"],trunk:"#0d0b14",shrub:["#2a2438","#3a1418","#1a1626"],grass:["#2a2438","#3a1418","#4e4a5a"],flower:["#e8463f","#ff6a5f","#f0a040"],extras:[["lava",34],["spike",30],["bones",16]],water:{deep:"#3a1418",shallow:"#a8302a",foam:"#f0a040",hi:"#ff6a5f"},weather:"embers",glow:"#e8463f"}];function Ah(n,t,e){return t?_r[[0,1,2,3,6,8][e]??0]:_r[Math.max(0,Math.min(9,(n||1)-1))]}var ye=Math.PI/2,yx=new H(0,1,0),Sd=new H(0,0,1),wd=new Te,yr=(n,t,e,i)=>n.setFromAxisAngle(Sd,t).multiply(wd.setFromAxisAngle(yx,-(ye+e))).multiply(wd.setFromAxisAngle(Sd,i)),vx=["tw","ln","dz","fx","rx","lx","hy","sp"],Fs=n=>[...n.R||[-.2,-1.2,0],...n.L||[.2,-1.2,0],...n.W||n.R||[0,0,0],...vx.map(t=>n[t]||0)].map(t=>t||0),se=(n,t,e,i,s={})=>({gait:n,wind:Fs(t),hit:Fs(e),end:Fs(i),cast:Fs(s.cast||{R:[-.45,1.05,0],L:[.45,1.05,0],ln:-.1,dz:1}),hold:s.hold?Fs(s.hold):null,two:[t.two,e.two,i.two],twoCast:(s.cast||{}).two,twoHold:s.hold?s.hold.two:t.two,aim:!!(t.W||e.W),spin:s.spin||0,swap:!!s.swap,throws:!!s.throws}),Eh={R:[-.2,1.15,0],W:[0,ye,0],L:[.55,1.05,0],ln:-.1,dz:1},Rd={Necromancer:se("glide",{R:[-.55,.6,0],W:[-.1,1.95,0],L:[.75,.2,0],ln:-.1},{R:[.1,.15,0],W:[.05,.6,0],L:[.15,.3,0],lx:3,ln:.18,fx:2},{R:[.05,-.05,0],W:[0,.95,0],L:[.35,.1,0],ln:.08},{cast:Eh}),"Blood Reaper":se("prowl",{R:[-1.05,-.1,0],W:[-1.3,.1,-ye],two:-9,tw:-.4,ln:.04,dz:-1.4,sp:.3},{R:[-.05,-.2,0],W:[.25,-.04,-ye],two:-9,tw:.35,ln:.14,fx:4,dz:-1.4,sp:.35},{R:[.75,-.2,0],W:[1.6,.04,-ye],two:-9,tw:.75,ln:.1,fx:3,dz:-1,sp:.3}),"Toxin Alchemist":se("walk",{R:[-1.15,1.05,0],L:[.35,.25,0],tw:-.25,ln:-.12},{R:[.1,.35,0],L:[.8,-.7,0],tw:.3,ln:.2,fx:2},{R:[.35,-.75,0],L:[.9,-.9,0],tw:.35,ln:.2},{throws:1}),"Soul Stealer":se("prowl",{R:[-.5,-.75,0],L:[.5,.15,0],tw:-.3,ln:-.08},{R:[0,.5,0],L:[.4,.35,0],rx:3,tw:.2,ln:.14,fx:2},{R:[0,.3,0],L:[.55,.1,0],rx:1,ln:.06}),"Shadow Monarch":se("stride",{R:[-1.1,.75,0],W:[-1.35,1.1,.8],L:[.7,-.35,0],tw:-.3,ln:-.1,sp:.2},{R:[.1,.05,0],W:[.45,-.12,.8],L:[1,-.6,0],tw:.4,ln:.18,fx:5,sp:.35},{R:[.85,-.55,0],W:[1.45,-.35,.8],L:[1.1,-.8,0],tw:.6,ln:.14,fx:4,sp:.3}),Puppeteer:se("walk",{R:[-.55,.95,0],L:[.55,.95,0],ln:-.14},{R:[-.1,-.15,0],L:[.1,-.15,0],rx:2,lx:2,ln:.22,fx:2},{R:[-.45,-.1,0],L:[.45,-.1,0],ln:.1}),"Void Empress":se("glide",{R:[-1.25,.5,0],L:[1.25,.5,0],ln:-.14,dz:1},{R:[-.06,.2,0],L:[.06,.2,0],ln:.14,fx:1},{R:[-.45,.1,0],L:[.45,.1,0],ln:.04}),"Plague Doctor":se("walk",{R:[-.35,-.5,0],L:[1.1,-.05,0],lx:-3,tw:.55,ln:-.04,sp:-.2},{R:[-.6,-.6,0],L:[-.12,-.02,0],lx:6,tw:-.35,ln:.22,fx:5,sp:-.35},{R:[-.5,-.7,0],L:[-.05,-.25,0],lx:3,tw:-.2,ln:.12,fx:3,sp:-.2},{cast:{R:[-.1,1.15,0],L:[.6,.5,0],ln:-.1}}),"Mad Scientist":se("walk",{R:[-.3,-.3,0],W:[.14,.02,0],two:11,rx:3,tw:-.14,ln:.2,dz:-2,sp:.4},{R:[-.35,.12,0],W:[.1,.62,0],two:11,rx:-4,ln:-.28,fx:-4,sp:.5},{R:[-.2,-.35,0],W:[.06,.2,0],two:11,rx:-1,ln:-.06,fx:-2,sp:.35}),"Demon Knight":se("stomp",{R:[-.75,.95,ye],W:[-1.1,1.3,ye],two:-4,tw:-.15,ln:-.14,dz:1,sp:.2},{R:[0,-.05,ye],W:[0,-.18,ye],two:-4,ln:.32,fx:5,dz:-2,sp:.4},{R:[0,-.4,ye],W:[.05,-.36,ye],two:-4,ln:.3,fx:5,dz:-2,sp:.4}),"Gravity Weaver":se("hover",{R:[-.6,1.1,0],L:[.6,1.1,0],ln:-.12,dz:3},{R:[-.08,.1,0],L:[.08,.1,0],rx:2,lx:2,ln:.2,fx:2},{R:[-.4,-.05,0],L:[.4,-.05,0],ln:.08}),"Mecha Tyrant":se("stomp",{R:[-.6,-.1,0],L:[.35,.1,0],rx:-7,tw:-.5,ln:-.02,sp:.25},{R:[.2,.02,0],L:[1,-.5,0],rx:9,tw:.45,ln:.22,fx:7,sp:.45},{R:[.15,-.15,0],L:[.8,-.5,0],rx:5,tw:.3,ln:.16,fx:5,sp:.35},{swap:1}),"Chrono Thief":se("prowl",{R:[-.1,.35,0],L:[.9,-.5,0],ln:-.06,tw:-.15},{R:[.02,.15,0],L:[.1,.3,0],rx:3,lx:2,ln:.14,fx:3,tw:.1},{R:[0,0,0],L:[.5,-.1,0],rx:1,ln:.06}),"Swarm Queen":se("fly",{R:[-.9,1,0],L:[.9,1,0],ln:-.16,dz:2},{R:[-.1,.02,0],L:[.1,.02,0],ln:.28,fx:3},{R:[-.5,-.2,0],L:[.5,-.2,0],ln:.12}),"Ice Archmage":se("glide",{R:[-.6,.65,0],W:[-.15,1.95,0],L:[.7,.35,0],ln:-.12},{R:[.08,.2,0],W:[.05,.45,0],L:[.2,.3,0],lx:2,ln:.18,fx:2},{R:[.05,0,0],W:[0,.85,0],L:[.4,.1,0],ln:.08},{cast:Eh}),"Deep Siren":se("swim",{R:[-1.1,-.85,0],W:[.45,.03,0],two:15,rx:-6,tw:-.45,ln:-.06},{R:[-.12,-.35,0],W:[-.25,-.02,0],two:9,rx:8,tw:.25,ln:.18,fx:7},{R:[-.2,-.5,0],W:[-.1,-.04,0],two:10,rx:4,tw:.1,ln:.12,fx:5}),"Ash Shaman":se("walk",{R:[-.35,1.2,0],W:[-.15,2,0],two:-9,ln:-.14},{R:[0,.02,0],W:[0,.04,0],two:-9,ln:.26,fx:4,sp:.3},{R:[0,-.25,0],W:[0,-.12,0],two:-9,ln:.22,fx:4,sp:.3},{cast:Eh}),"Soul Forger":se("stomp",{R:[-.8,.75,ye],W:[-1.25,1.2,ye],two:-11,tw:-.25,ln:-.1,dz:1,sp:.25},{R:[0,-.3,ye],W:[0,-.48,ye],two:-11,ln:.36,fx:5,dz:-3,sp:.45},{R:[0,-.3,ye],W:[0,-.4,ye],two:-11,ln:.32,fx:5,dz:-3,sp:.45}),"Mirror Jester":se("skip",{R:[-1.5,.05,0],L:[1.1,.5,0],tw:-.6,ln:.1,dz:-3,sp:.35},{R:[-.35,.02,0],L:[1.3,.3,0],rx:3,ln:.12,fx:5},{R:[.5,-.1,0],L:[1.3,.4,0],tw:.3,ln:.06,fx:4},{spin:1}),"Cyber Priest":se("glide",{R:[-.35,.75,0],L:[.6,.3,0],ln:-.1},{R:[.02,.1,0],L:[.35,.25,0],rx:4,ln:.18,fx:3},{R:[-.05,-.05,0],L:[.5,0,0],rx:1,ln:.08},{cast:{R:[-.95,.5,0],L:[.95,.5,0],ln:-.12,dz:1}})},Cd={"Wolf Form":se("prowl",{R:[-.9,1.1,0],L:[.5,-.2,0],tw:-.45,ln:-.08,sp:.3},{R:[.35,-.5,0],L:[.6,-.6,0],tw:.5,ln:.28,fx:7,sp:.4},{R:[.5,-.8,0],L:[.7,-.8,0],tw:.35,ln:.2,fx:5,sp:.35},{hold:{R:[-.35,-.2,0],L:[.35,-.2,0],ln:.38,dz:-4,sp:.5},cast:{R:[-.7,.9,0],L:[.7,.9,0],ln:-.32,hy:-.6,dz:1}})},Id={Detective:se("stride",{R:[0,.06,0],L:[.55,-.5,0],tw:-.22,ln:-.02},{R:[0,.62,0],L:[.55,-.62,0],tw:-.3,ln:-.14,fx:-2},{R:[0,.14,0],L:[.5,-.6,0],tw:-.16},{hold:{R:[-.02,.05,0],L:[-.3,.02,0],lx:4,tw:-.1,ln:.08,sp:.25},cast:{R:[-.3,-.6,0],L:[.25,.85,0],ln:-.1,hy:-.1}}),Vigilante:se("prowl",{R:[-1.2,.45,0],L:[.6,-.2,0],tw:-.45,ln:.06,dz:-1.4,sp:.3},{R:[.55,-.02,0],L:[.9,-.4,0],tw:.45,ln:.18,fx:4,dz:-1.4,sp:.35},{R:[1,-.3,0],L:[.9,-.6,0],tw:.5,ln:.12,fx:3,dz:-1},{hold:{R:[-.4,1.25,0],L:[.5,.1,0],tw:-.2,ln:-.04,dz:-1},cast:{R:[-.2,1.35,0],L:[.6,.2,0],ln:-.08}}),Guardian:se("stomp",{R:[-.75,1.15,0],W:[-1,1.75,0],L:[.3,.12,0],tw:-.3,ln:-.1,dz:1,sp:.2},{R:[.12,-.05,0],W:[.4,-.2,0],L:[.3,.1,0],tw:.3,ln:.22,fx:5,dz:-1,sp:.4},{R:[.6,-.4,0],W:[.95,-.45,0],L:[.3,.08,0],tw:.35,ln:.16,fx:4,sp:.35},{hold:{R:[-1.25,.25,0],W:[-1.6,.35,0],L:[.15,.2,0],tw:-.35,ln:.06,dz:-1.5,sp:.4},cast:{R:[-.35,1.25,0],W:[-.2,1.9,0],L:[.15,.95,0],ln:-.12,dz:1}}),Ranger:se("prowl",{R:[.05,.08,0],L:[-.25,.1,0],lx:-2,tw:.55,ln:-.02,sp:.25},{R:[.05,.32,0],L:[-.8,-.12,0],lx:-6,tw:.62,ln:-.08,sp:.25},{R:[.1,0,0],L:[-.3,-.35,0],tw:.35,sp:.2},{hold:{R:[.04,.1,0],L:[-.35,.12,0],lx:-7,tw:.6,ln:-.04,dz:-1,sp:.3},cast:{R:[-.45,-.75,0],L:[.45,-.75,0],ln:.2,dz:-3,hy:.3,sp:.3}}),Inventor:se("walk",{R:[0,.1,0],L:[.45,-.25,0],tw:-.25,ln:-.02},{R:[0,.66,0],L:[.5,-.4,0],tw:-.3,ln:-.14,fx:-2},{R:[0,.18,0],L:[.45,-.45,0],tw:-.18},{hold:{R:[-.02,.08,0],L:[-.25,.05,0],lx:4,tw:-.12,ln:.06,sp:.25},cast:{R:[-.25,.3,0],L:[.4,.55,0],ln:.08,fx:2}}),Firefighter:se("stomp",{R:[-.6,1.15,ye],W:[-.95,1.6,ye],two:-6,tw:-.2,ln:-.12,dz:1,sp:.2},{R:[0,-.08,ye],W:[0,-.25,ye],two:-6,ln:.3,fx:5,dz:-2,sp:.4},{R:[0,-.4,ye],W:[.05,-.4,ye],two:-6,ln:.28,fx:5,dz:-2,sp:.4},{hold:{R:[-1,.9,ye],W:[-1.5,1.05,ye],two:-6,tw:-.4,ln:-.05,sp:.35},cast:{R:[-.3,.4,ye],W:[-.1,1.4,ye],two:-6,ln:-.08}}),Gunslinger:se("stride",{R:[-.3,-.12,0],W:[.02,.02,0],two:9,rx:2,tw:-.3,ln:.06,sp:.3},{R:[-.32,.12,0],W:[.02,.5,0],two:9,rx:-3,tw:-.3,ln:-.16,fx:-3,sp:.35},{R:[-.3,-.08,0],W:[.02,.15,0],two:9,tw:-.25,sp:.3},{hold:{R:[-.2,.02,0],W:[0,.06,0],two:9,rx:4,tw:-.2,ln:.1,dz:-1,sp:.35},cast:{R:[-.35,.2,0],L:[.35,.2,0],ln:.06}}),Prodigy:se("stride",{R:[-1.3,.55,0],W:[-1.75,.95,-ye],two:-4,tw:-.6,dz:-1,sp:.35},{R:[-.1,.05,0],W:[.4,0,-ye],two:-4,tw:.5,ln:.12,fx:3,sp:.4},{R:[.95,.3,0],W:[1.45,.55,-ye],two:-4,tw:.85,ln:.06,sp:.35},{hold:{R:[-1.4,.7,0],W:[-1.9,1.1,-ye],two:-4,tw:-.75,dz:-2,sp:.45},cast:{R:[-.4,1.3,0],W:[-.2,1.95,0],two:-4,ln:-.12}}),Sage:se("walk",{R:[-.15,.25,0],L:[.5,.3,0],ln:-.06},{R:[-.02,.12,0],L:[.2,.2,0],rx:4,lx:2,ln:.14,fx:2},{R:[-.08,.05,0],L:[.4,-.1,0],rx:1,ln:.06},{hold:{R:[-.08,.3,0],L:[.2,.35,0],rx:2,lx:2,ln:-.04},cast:{R:[-.3,1.05,0],L:[.6,1.2,0],ln:-.14,dz:1}}),Patriot:se("stride",{R:[-.5,-.05,0],L:[.35,.15,0],rx:-6,tw:-.5,sp:.3},{R:[.15,.05,0],L:[.9,-.3,0],rx:9,tw:.45,ln:.22,fx:6,sp:.45},{R:[.1,-.1,0],L:[.8,-.4,0],rx:5,tw:.3,ln:.16,fx:4,sp:.35},{swap:1,hold:{R:[-.6,-.1,0],L:[.3,.2,0],rx:-7,tw:-.6,dz:-1.5,sp:.4},cast:{R:[-.2,1.4,0],L:[.2,1.4,0],ln:-.18,dz:3}}),Phantom:se("drift",{R:[-.45,.8,0],L:[.45,.6,0],ln:-.1,dz:1},{R:[-.05,.2,0],L:[.1,.15,0],rx:3,lx:3,ln:.22,fx:4},{R:[-.3,0,0],L:[.35,0,0],ln:.08},{hold:{R:[-.1,.3,0],L:[.1,.3,0],rx:2,lx:2,ln:.06},cast:{R:[-.6,-.6,0],L:[.6,-.6,0],ln:.35,fx:3}}),Pyromancer:se("walk",{R:[-1.05,.95,0],L:[.6,.3,0],tw:-.3,ln:-.1},{R:[.1,.2,0],L:[.7,-.3,0],tw:.3,ln:.2,fx:3},{R:[.25,-.2,0],L:[.7,-.4,0],tw:.3,ln:.14},{hold:{R:[-.12,.25,0],L:[.12,.25,0],rx:2,lx:2,ln:.05},cast:{R:[-.5,1.35,0],L:[.5,1.35,0],ln:-.16,dz:1}}),Chronomancer:se("walk",{R:[-.2,.6,0],L:[.5,.3,0],ln:-.06},{R:[0,.2,0],L:[.45,.15,0],rx:4,ln:.15,fx:2},{R:[0,.05,0],L:[.5,-.1,0],rx:1,ln:.06},{hold:{R:[-.05,.45,0],L:[.35,.45,0],ln:-.04},cast:{R:[-.1,1.3,0],L:[.75,.6,0],ln:-.12,dz:1}}),Beastmaster:se("prowl",{R:[-1.1,-.8,0],W:[.45,.04,0],two:14,rx:-6,tw:-.45,ln:-.04},{R:[-.12,-.35,0],W:[-.2,-.02,0],two:9,rx:8,tw:.25,ln:.2,fx:7},{R:[-.2,-.5,0],W:[-.1,-.04,0],two:10,rx:4,tw:.1,ln:.12,fx:5},{hold:{R:[-1.2,-.7,0],W:[.4,.08,0],two:14,rx:-8,tw:-.55,dz:-2.4,sp:.4},cast:{R:[-.3,-.5,0],W:[0,.3,0],two:12,ln:.32,dz:-4,sp:.4}}),Voidwalker:se("drift",{R:[-.35,.75,0],L:[.5,.2,0],ln:-.1,dz:1},{R:[-.02,.2,0],L:[.55,0,0],rx:4,ln:.2,fx:3},{R:[-.2,0,0],L:[.5,-.2,0],rx:1,ln:.08},{hold:{R:[-.1,.55,0],L:[.25,.4,0],ln:-.06,dz:1},cast:{R:[-.6,1.2,0],L:[.6,1.2,0],ln:-.16,dz:2}}),Exorcist:se("walk",{R:[-.65,-.35,0],L:[.35,.25,0],tw:-.3},{R:[.1,.4,0],L:[.35,.25,0],tw:.25,ln:.12,fx:2},{R:[.2,.15,0],L:[.35,.15,0],tw:.2,ln:.06},{hold:{R:[-.15,.7,0],L:[.35,.3,0],ln:-.04},cast:{R:[-.4,.4,0],L:[.15,1.2,0],ln:-.12,dz:1}}),"Gravity Mage":se("drift",{R:[-.6,1.05,0],L:[.6,1.05,0],ln:-.12,dz:2},{R:[-.08,.12,0],L:[.08,.12,0],rx:3,lx:3,ln:.2,fx:2},{R:[-.4,-.05,0],L:[.4,-.05,0],ln:.08},{hold:{R:[-.5,.6,0],L:[.5,.6,0],ln:-.06,dz:2},cast:{R:[-.3,1.4,0],L:[.3,1.4,0],ln:-.2,dz:3}}),Druid:se("walk",{R:[-.7,.5,0],L:[.7,.5,0],ln:-.08},{R:[-.1,.12,0],L:[.1,.12,0],rx:3,lx:3,ln:.18,fx:2},{R:[-.35,-.05,0],L:[.35,-.05,0],ln:.08},{hold:{R:[-.25,.35,0],L:[.25,.35,0],ln:-.02},cast:{R:[-.55,-.35,0],L:[.55,-.35,0],ln:.25,dz:-2,hy:.2}}),Cyborg:se("stomp",{R:[-.6,-.1,0],L:[.35,.1,0],rx:-7,tw:-.5,ln:-.02,sp:.25},{R:[.2,.02,0],L:[1,-.5,0],rx:9,tw:.45,ln:.22,fx:7,sp:.45},{R:[.15,-.15,0],L:[.8,-.5,0],rx:5,tw:.3,ln:.16,fx:5,sp:.35},{swap:1,hold:{R:[-.7,-.05,0],L:[.4,.5,0],rx:-8,tw:-.6,dz:-2,sp:.4},cast:{R:[-.9,.6,0],L:[.9,.6,0],ln:-.1,dz:1,sp:.3}}),Illusionist:se("stride",{R:[-1.1,.5,0],L:[.5,.4,0],tw:-.35},{R:[.2,.15,0],L:[.5,.3,0],tw:.3,ln:.12,fx:2},{R:[.3,0,0],L:[.5,.1,0],tw:.25,ln:.06},{hold:{R:[-.2,.5,0],L:[.4,.5,0],ln:-.04},cast:{R:[-1.1,.6,0],L:[1.1,.6,0],ln:-.1,dz:1}})},Ad=Fs({R:[-.25,-1.35,0],L:[.25,-1.35,0],ln:.1,hy:.4,dz:-1}),Ed=Fs({R:[-.45,1.25,0],L:[.45,1.25,0],ln:-.16,hy:.2,dz:-4,sp:.2}),Us=(n,t,e,i)=>{for(let s=0;s<n.length;s++)n[s]=t[s]+(e[s]-t[s])*i},Il=n=>n<0?0:n>1?1:n,Td=n=>n*n*(3-2*n),xi={land:.14,end:.42,rest:.62};function Th(n,t,e,i,s){if(t==="wind"){let r=Il((e-.5)*2);return Us(s,n.wind,n.wind,0),s[10]-=.05*r,s[9]+=Math.sin(i*41)*.025*r,1}if(t==="hit")return e<xi.land?Us(s,n.wind,n.hit,Td(Il(e/xi.land))):Us(s,n.hit,n.end,Td(Il((e-xi.land)/(xi.end-xi.land)))),e<xi.rest?1:0;if(t==="cast")return Us(s,n.cast,n.cast,0),s[11]+=Math.sin(i*5)*.6,1;if(t==="hold"){if(!n.hold)return Th(n,"wind",e,i,s);Us(s,n.hold,n.hold,0);let r=Il(e);return s[9]+=Math.sin(i*43)*.03*r,s[11]-=r*.6,1}return t==="stun"?(Us(s,Ad,Ad,0),s[9]=Math.sin(i*2.6)*.22,s[10]+=Math.cos(i*2.1)*.07,1):t==="scared"?(Us(s,Ed,Ed,0),s[9]=Math.sin(i*34)*.05,1):0}var Ld={walk(){},stride(n,t){n.body.rotation.y-=.03*t,n.inner.rotation.x*=1.5},prowl(n,t){n.inner.position.z-=1.6*t,n.body.rotation.y+=.13*t,n.head.rotation.y-=.1*t},glide(n,t,e,i){let s=.72*t;n.legL.rotation.y*=1-s,n.legR.rotation.y*=1-s,n.inner.position.z+=(-Math.abs(Math.sin(e))*1.3+Math.sin(i*2.2)*.7)*t,n.inner.rotation.x*=1-.8*t,n.inner.rotation.z*=1-.7*t,n.body.rotation.y+=.1*t},stomp(n,t,e){let i=Math.sin(e),s=Math.abs(i),r=Math.pow(1-s,5);n.legL.position.z+=Math.max(0,i)*2.6*t,n.legR.position.z+=Math.max(0,-i)*2.6*t,n.inner.position.z+=(s*1.5-r*1.8)*t,n.inner.rotation.x+=i*.075*t,n.body.rotation.y+=(.05+r*.06)*t},skip(n,t,e){let i=Math.sin(e),s=Math.abs(i);n.inner.position.z+=s*5*t,n.legL.rotation.y-=Math.max(0,i)*.75*t,n.legR.rotation.y-=Math.max(0,-i)*.75*t,n.inner.rotation.x+=Math.cos(e)*.1*t,n.armL.rotation.x+=.45*t*s,n.armR.rotation.x-=.45*t*s},swim(n,t,e,i){let s=Math.sin(e*.8);n.inner.rotation.z+=s*.2*t,n.inner.rotation.x+=Math.cos(e*.8)*.09*t,n.inner.position.z+=(2.2+Math.sin(i*3)*1.2)*(.4+.6*t),n.body.rotation.y+=.2*t,n.head.rotation.z-=s*.16*t,n.head.rotation.y-=.14*t},fly(n,t,e,i){n.inner.position.z+=4.5+Math.sin(i*5.2)*1.3,n.legL.rotation.y=.28+.4*t+Math.sin(i*2.3)*.06,n.legR.rotation.y=.4+.4*t-Math.sin(i*2.1)*.06,n.body.rotation.y+=.2*t,n.head.rotation.y-=.14*t,n.inner.rotation.x*=1-t,n.inner.rotation.z*=1-.6*t},drift(n,t,e,i){let s=1-.9*t;n.legL.rotation.y*=s*.3,n.legR.rotation.y*=s*.3,n.legL.position.z=n.legR.position.z=n.legZ||n.legL.position.z,n.body.position.z+=4+Math.sin(i*2.6)*1.2,n.inner.rotation.x*=1-t,n.inner.rotation.z*=1-.7*t,n.body.rotation.y+=.14*t,n.head.rotation.y-=.08*t},hover(n,t,e,i){n.legL.rotation.y*=1-.8*t,n.legR.rotation.y*=1-.8*t,n.inner.position.z-=Math.abs(Math.sin(e))*1.3*t,n.inner.rotation.x*=1-t,n.inner.rotation.z*=1-.8*t,n.body.rotation.y+=.16*t,n.head.rotation.y-=.1*t}},ya=17;var rs=(n,t,e)=>new Qn(n,t,e).scale(1,-1,1),Ud=.75,Mx=.88,bx=.965,Pd=n=>(n.userData.nomark=1,n.userData.mark={value:bx},n.onBeforeCompile=t=>Mr(n,t),n);function Mr(n,t){t.uniforms.uMark=n.userData.mark||(n.userData.mark={value:Ud}),t.fragmentShader=`uniform float uMark;
`+t.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
#ifdef OPAQUE
	gl_FragColor.a=uMark;
#endif`)}function Lh(n,t){let e=t?Mx:Ud;n.root.traverse(i=>{if(!i.isMesh)return;let s=i.material.userData;s.nomark||(s.mark?s.mark.value=e:s.mark={value:e})})}var Sx=.28,wx=.55,va=rs(1,1,1),Rh=va.attributes.position.array,vr=va.attributes.normal.array,Ax=va.index.array,Dd=[0,1,2,3,4,5].map(n=>{let t=[vr[n*12],vr[n*12+1],vr[n*12+2]],e=t.findIndex(i=>Math.abs(i)>.5);return e*2+(t[e]<0?1:0)}),Nd=new Map,Fd=new xn,Ch=new Te,_i=new H,Bs=new Ft;function Ex(n,t){let e=0;for(let h of n)for(let f=0;f<6;f++)(h.f===void 0||h.f>>Dd[f]&1)&&e++;let i=new Float32Array(e*12),s=new Int8Array(e*12),r=new Uint8Array(e*12),a=new Uint8Array(e*8),o=new Uint32Array(e*6),l=0,c=0;for(let h of n){let f=h.rx||h.ry||h.rz;f&&Ch.setFromEuler(Fd.set(h.rx,h.ry,h.rz)),Bs.setHex(h.c);let d=t&&!h.g?t[h.lit===void 0?0:1]:1,_=Bs.r*255*d,b=Bs.g*255*d,m=Bs.b*255*d,g=(h.lit===void 0?Sx:h.lit)*255,y=h.g?255:0;for(let S=0;S<6;S++)if(!(h.f!==void 0&&!(h.f>>Dd[S]&1))){for(let M=0;M<4;M++){let w=(S*4+M)*3,x=(l+M)*3;_i.set(Rh[w]*h.w,Rh[w+1]*h.d,Rh[w+2]*h.h),f&&_i.applyQuaternion(Ch),i[x]=_i.x+h.x,i[x+1]=_i.y+h.y,i[x+2]=_i.z+h.z,_i.set(vr[w],vr[w+1],vr[w+2]),f&&_i.applyQuaternion(Ch),s[x]=_i.x*127,s[x+1]=_i.y*127,s[x+2]=_i.z*127,r[x]=_,r[x+1]=b,r[x+2]=m,a[(l+M)*2]=g,a[(l+M)*2+1]=y}for(let M=0;M<6;M++)o[c++]=Ax[S*6+M]-S*4+l;l+=4}}let u=new be;return u.setAttribute("position",new sn(i,3)),u.setAttribute("normal",new sn(s,3,!0)),u.setAttribute("color",new sn(r,3,!0)),u.setAttribute("lit",new sn(a,2,!0)),u.setIndex(new sn(o,1)),u}function Tx(){let n=new ke({color:16777215,vertexColors:!0}),t={value:0};return n.userData.flash=t,n.onBeforeCompile=e=>{Mr(n,e),e.uniforms.uFlash=t,e.vertexShader=`attribute vec2 lit;varying vec2 vLit;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
	vLit=lit;`),e.fragmentShader=`uniform float uFlash;varying vec2 vLit;
`+e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance+=diffuseColor.rgb*vLit.x+vec3(uFlash*.5);`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,diffuseColor.rgb,vLit.y);
#include <opaque_fragment>`)},n}function Rx(n){let t=new Le({color:16777215,vertexColors:!0,transparent:!0,opacity:n,depthWrite:!1,blending:kn,blendEquation:rn,blendSrc:In,blendDst:Jn,blendSrcAlpha:Gn,blendDstAlpha:Sn});return t.userData.solid=!1,t.userData.nomark=1,t}var zi=(n,t,e)=>n+(t-n)*e,Ll=(n,t,e)=>Math.max(t,Math.min(e,n)),Ih=n=>n-Math.floor(n),Os=n=>Ih(Math.sin(n*127.1+311.7)*43758.5453),Cx={idle:1,walk:.8,run:.5,jump:.25};function Od(n,t){let e=new Map,i=new Map,s=[],r=[],a=[],o=[],l=n.inner,c=Tx();s.push(c);let u=(N,V,nt)=>{let J=N.get(V);return J||(J=[],N.set(V,J)),J.push(nt),nt},h=(N,V,nt,J,Q,it,ht,j,mt,ft,yt,ut)=>u(e,N,{w:V,d:nt,h:J,c:Q,x:it,y:ht,z:j,g:mt?1:0,rx:ft||0,ry:yt||0,rz:ut||0}),f=(N,V,nt,J,Q,it,ht,j,mt,ft,yt)=>u(i,N,{w:V,d:nt,h:J,c:Q,x:it,y:ht,z:j,g:1,rx:mt||0,ry:ft||0,rz:yt||0}),d=(N,V)=>{for(let nt of V)h(N,...nt)},_=(N,V,nt,J,Q,it,ht)=>{let j=new Kt;return j.position.set(V||0,nt||0,J||0),j.rotation.set(Q||0,it||0,ht||0),N.add(j),j};n.part=h,n.clear=(...N)=>N.forEach(V=>e.delete(V)),n.live=r,n.grips=a,n.own=o,n.flow=0,n.foe=void 0;let b=_(n.root,0,0,0);n.aura=b;let m=(N,V,nt,J)=>{let Q=J.k||1,it=J.d||1,ht=V.length,j=Math.max(...V.map(ft=>ft.length)),mt=J.back?-1:1;V.forEach((ft,yt)=>{for(let ut=0;ut<ft.length;){let Ut=ft[ut],k=1;for(;ft[ut+k]===Ut;)k++;let Yt=nt[Ut];if(Yt!==void 0&&Ut!==" "){let St=Array.isArray(Yt)?Yt:[Yt,0];(J.veil?f:h)(N,it,k*Q,Q,St[0],J.x||0,(J.y||0)+mt*((j/2-ut-k/2)*Q),(J.z||0)+(ht/2-yt-.5)*Q,J.veil?0:St[1])}ut+=k}})},g=(N,V,nt)=>{let J=(it,ht)=>Math.abs((it>>16)-(ht>>16))+Math.abs((it>>8&255)-(ht>>8&255))+Math.abs((it&255)-(ht&255))<70,Q=V.seen.length;for(let it=0;it<Q;it++){let ht=it*4,j=n.headCol?n.headCol(V.list[ht+3]):V.list[ht+3],mt=(nt||[]).some(ft=>J(j,ft))&&V.list[ht]>2;u(e,N,{w:V.size,d:V.size,h:V.size,c:j,x:V.list[ht],y:V.list[ht+1],z:V.list[ht+2],g:mt?1:0,lit:wx,f:V.seen[it],rx:0,ry:0,rz:0})}},y=(N,V)=>{let nt=V.n||5,J=V.len/nt,Q=[],it=_(N,V.x,V.y||0,V.z,V.rx||0,0,0);for(let ht=0;ht<nt;ht++){let j=zi(V.w,V.w2||V.w,nt>1?ht/(nt-1):0),mt=V.th||1.4;if(h(it,mt,j,J+.5,ht%2&&V.c2?V.c2:V.c,0,0,-J/2),V.lin!==void 0&&h(it,.7,j-1,J+.5,V.lin,mt/2+.3,0,-J/2),V.wrap)for(let ft of[1,-1])h(it,V.wrap,1.2,J+.5,V.c,V.wrap/2,ft*j/2,-J/2),V.lin!==void 0&&h(it,V.wrap-.4,.6,J+.5,V.lin,V.wrap/2,ft*(j/2-.8),-J/2);if(V.folds)for(let ft=-1;ft<=1;ft++)h(it,.5,1.1,J+.5,V.folds,-mt/2-.15,ft*j*.3,-J/2);if(ht===nt-1&&V.rag)for(let ft=0,yt=Math.max(3,Math.round(j/3));ft<yt;ft++){let ut=1.4+Os(ft*3+j)*3.2;h(it,mt,j/yt-.5,ut,V.c,0,-j/2+(ft+.5)*j/yt,-J-ut/2+.2)}Q.push(it),ht<nt-1&&(it=_(it,0,0,-J))}return r.push((ht,j)=>{let mt=n.flow,ft=V.sway===void 0?1:V.sway;Q.forEach((yt,ut)=>{yt.rotation.y=ut?mt*.1*ft+Math.sin(j*(2+5*mt)-ut*.95)*(.035+.07*mt)*ft+(V.curl||0):(V.rest||.06)+mt*.5*ft+Math.sin(j*1.7)*.02,yt.rotation.x=Math.sin(j*1.3-ut*.7)*.02*ft+(ut?0:V.rx||0)-(n.swS||0)*(ut?.1:.38)*ft})}),Q},S=N=>{let V=N.n||3,nt=N.len/V,J=[],Q=_(l,0,0,N.z);for(let it=0;it<V;it++){let ht=(it+.5)/V,j=zi(N.a[0],N.b[0],ht),mt=zi(N.a[1],N.b[1],ht);h(Q,j,mt,nt+.4,N.c,0,0,-nt/2);let ft=Math.max(2,Math.round(mt/4.6)),yt=Math.max(2,Math.round(j/5));for(let ut of[1,-1]){for(let Ut=0;Ut<ft;Ut++)N.f!==void 0&&ut>0&&Math.abs(-mt/2+(Ut+.5)*mt/ft)<N.fw/2||h(Q,.6,mt/ft*.42,nt+.4,Ut%2?N.e:N.d,ut*(j/2+.1),-mt/2+(Ut+.5)*mt/ft,-nt/2);for(let Ut=0;Ut<yt;Ut++)h(Q,j/yt*.42,.6,nt+.4,Ut%2?N.d:N.e,-j/2+(Ut+.5)*j/yt,ut*(mt/2+.1),-nt/2)}if(N.f!==void 0&&(h(Q,.8,N.fw,nt+.4,N.f,j/2+.2,0,-nt/2),N.fe!==void 0))for(let ut of[1,-1])h(Q,1,.9,nt+.4,N.fe,j/2+.25,ut*(N.fw/2+.3),-nt/2,N.feg);if(it===V-1&&(N.hem!==void 0&&h(Q,j+.8,mt+.8,1.3,N.hem,0,0,-nt+.5,N.hemg),N.rag))for(let ut of[1,-1]){let Ut=Math.round(mt/2.6),k=Math.round(j/2.8);for(let Yt=0;Yt<Ut;Yt++){let St=.8+Os(Yt*5+ut*3+mt)*N.rag;h(Q,1.4,mt/Ut-.5,St,Yt%2?N.c:N.d,ut*(j/2-.6),-mt/2+(Yt+.5)*mt/Ut,-nt-St/2+.2)}for(let Yt=0;Yt<k;Yt++){let St=.8+Os(Yt*7+ut*5+j)*N.rag;h(Q,j/k-.5,1.4,St,Yt%2?N.d:N.c,-j/2+(Yt+.5)*j/k,ut*(mt/2-.6),-nt-St/2+.2)}}J.push(Q),it<V-1&&(Q=_(Q,0,0,-nt))}return r.push((it,ht)=>{let j=n.flow,mt=Math.abs(n.legL.rotation.y);J.forEach((ft,yt)=>{ft.rotation.y=j*.07+Math.sin(ht*(1.6+4*j)-yt*.8)*(.012+.03*j),ft.rotation.x=Math.sin(ht*1.2-yt*.6)*.012+n.legL.rotation.y*.04-(n.swS||0)*.06*(yt+1),ft.scale.x=1+(yt+1)*mt*.05})}),J},M=(N,V,nt={})=>{let J=nt.w||7.4;h(N,J*.82,J*.82,5,V,0,0,-7.6),h(N,J,J,3.6,V,0,0,-10.8),h(N,J+.3,J+.3,.9,nt.e===void 0?V:nt.e,0,0,-12.4,nt.g),h(N,J-1.6,J-1.6,.6,nt.in===void 0?789008:nt.in,0,0,-12.7)},w=(N,V,nt,J={})=>{n.clear(N),h(N,J.w||4.4,J.w||4.4,J.l||12,V,0,0,-(J.l||12)/2),h(N,4,4,3.2,nt,0,0,-13.5),h(N,1.5,1.5,2.2,nt,2.2,0,-12.8)},x=(N,V,nt={})=>{let J=n.head;for(let Q of[1,-1])h(J,13.5,1.3,16,N,1.6,Q*10.9,7.4),h(J,2.2,2,15,V,8.8,Q*10,6.2,nt.g);h(J,2.2,18,2.2,V,9.8,0,14.4,nt.g),h(J,17,19,3,N,-1.6,0,20.2),h(J,10,12,2.6,N,-4,0,22.6),nt.flat||(h(J,6,7,3,N,-7.6,0,24),h(J,5,5,3.4,nt.d===void 0?N:nt.d,-11.4,0,22.6),h(J,3.6,3.6,3.4,nt.d===void 0?N:nt.d,-14,0,19.6))},p=(N,V,nt,J,Q=1,it=1381918,ht=0)=>{h(N,4.4*Q,4.6*Q,3.6*Q,14999496,V,nt,J),h(N,3.6*Q,3.4*Q,1.5*Q,13420202,V+.3*Q,nt,J-2.4*Q);for(let j of[-1,1])h(N,.6*Q,1.3*Q,1.4*Q,it,V+2.1*Q,nt+j*1.1*Q,J-.1*Q,ht);h(N,.5*Q,.7*Q,.7*Q,2762788,V+2.1*Q,nt,J-1.3*Q);for(let j of[-1,0,1])h(N,.4*Q,.35*Q,1.1*Q,4867642,V+2.05*Q,nt+j*.9*Q,J-2.6*Q)},v=(N,V,nt,J={})=>{let Q=Pd(new Le({color:16777215}));s.push(Q);let it=new Bn(va,Q,V),ht=new Re,j={x:0,y:0,z:0,s:1,c:16777215};Bs.setHex(16777215);for(let mt=0;mt<V;mt++)it.setColorAt(mt,Bs);return it.frustumCulled=!1,N.add(it),(n.vmeshes||(n.vmeshes=[])).push(it),it.userData.motes=1,r.push((mt,ft)=>{for(let yt=0;yt<V;yt++)j.sx=j.sy=j.sz=0,nt(yt,ft,j,mt),ht.position.set(j.x,j.y,j.z),ht.scale.set(j.sx||j.s||1e-4,j.sy||j.s||1e-4,j.sz||j.s||1e-4),ht.updateMatrix(),it.setMatrixAt(yt,ht.matrix),it.setColorAt(yt,Bs.setHex(j.c));it.instanceMatrix.needsUpdate=!0,it.instanceColor.needsUpdate=!0}),it},A=(N,V,nt,J,Q={})=>{let it=Q.n||12,ht=Q.r||2,j=Q.h||9,mt=Q.s||2.6,ft=Q.cols||[16762968,16751152,16737308,12595224],yt=Q.sp||1.7;return v(N,it,(ut,Ut,k)=>{let Yt=Ih(Ut*yt+ut/it+Os(ut)*.2),St=ut*2.4+Ut*2,qt=ht*(1-Yt)*(.5+Os(ut+9)*.7);k.x=V+Math.cos(St)*qt+(Q.dx||0)*Yt*j,k.y=nt+Math.sin(St)*qt+(Q.dy||0)*Yt*j,k.z=J+Yt*j,k.s=mt*(1-Yt*.85)*(.6+Os(ut+4)*.6),k.c=ft[Math.min(ft.length-1,Math.floor(Yt*ft.length))]})},E=(N,V,nt)=>{let J=Pd(nt?new Le({color:V}):new ke({color:V}));s.push(J);let Q=new Bn(va,J,N),it=new Re,ht=new H,j=new H(0,0,1);Q.frustumCulled=!1,n.root.add(Q),(n.vmeshes||(n.vmeshes=[])).push(Q);for(let mt=0;mt<N;mt++)it.scale.setScalar(1e-4),it.updateMatrix(),Q.setMatrixAt(mt,it.matrix);return{m:Q,set(mt,ft,yt,ut){ht.subVectors(yt,ft);let Ut=ht.length()||1e-4;it.position.addVectors(ft,yt).multiplyScalar(.5),it.quaternion.setFromUnitVectors(j,ht.divideScalar(Ut)),it.scale.set(ut,ut,Ut),it.updateMatrix(),Q.setMatrixAt(mt,it.matrix),Q.instanceMatrix.needsUpdate=!0}}},T=(N,V,nt,J,Q=new H)=>{for(Q.set(V,nt,J);N&&N!==n.root;)N.updateMatrix(),Q.applyMatrix4(N.matrix),N=N.parent;return Q},I={along:new Te().setFromEuler(new xn(0,Math.PI,0)),blade:new Te,scythe:new Te(Math.SQRT1_2,Math.SQRT1_2,0,0),keep:null},U=(N,V={})=>{let nt=_(N,V.x===void 0?1:V.x,V.y||0,V.z===void 0?-13.6:V.z),J=new Te().setFromEuler(new xn(...V.carry||[0,0,0]));return a.push({G:nt,a:N,c:J,o:V,k:0,s:I[V.strike||"along"]}),nt},L=(N,V)=>{n.stance={L:N,R:V}},D=new Te,W=new Te,z=new Te,X=new Te,O=new H,Z=new H,tt=new H,dt=N=>{O.set(N.o.x===void 0?1:N.o.x,N.o.y||0,N.o.z===void 0?-13.6:N.o.z),T(N.a,O.x,O.y,O.z,Z),z.copy(N.a.quaternion);for(let Q=N.a.parent;Q&&Q!==n.root;Q=Q.parent)z.premultiply(Q.quaternion);O.set(0,0,N.o.strike==="blade"?-1:1).applyQuaternion(D).applyQuaternion(z);let V=(2.4-Z.z)/N.o.reach;if(O.z>=V||V>=.98)return;let nt=Math.hypot(O.x,O.y),J=Math.sqrt(1-V*V);nt<.05?tt.set(J,0,V):tt.set(O.x/nt*J,O.y/nt*J,V),X.setFromUnitVectors(O,tt),D.premultiply(z),D.premultiply(X),D.premultiply(z.invert())},pt=Rd[t.replace(/-$/,"")]||Id[t.replace(/-$/,"")]||Cd[t.replace(/-$/,"")],q=new Array(ya).fill(0),xt=new Array(ya).fill(0),Et=new Te,Bt=new Te,F=new Te;n.mv=0,n.wk=0,n.gather=0,n.burst=0;let gt=(N,V)=>{N.quaternion.slerp(V,n.mv)},Ht=(N,V,nt,J,Q)=>{let it=N.act,ht=N.u||0;it===void 0&&(N.anim==="attack"?(it=(N.q||0)<.2?"wind":"hit",ht=it==="wind"?1:((N.q||0)-.2)/.8):N.anim==="cast"?it="cast":N.anim==="charge"&&(it="hold",ht=N.chg||0)),(Q||!pt)&&(it=null);let j=it==="hit",mt=it?Th(pt,it,ht,V,xt):0;if(pt&&pt.swap&&(N.n||0)%2===1&&(it==="wind"||it==="hit")){for(let qt=0;qt<3;qt++){let vt=xt[qt],xe=xt[3+qt];xt[qt]=qt===1?xe:-xe,xt[3+qt]=qt===1?vt:-vt}xt[9]*=-1;let St=xt[13];xt[13]=xt[14],xt[14]=St,xt[16]*=-1}if(mt)if(J||n.mv<.03)for(let St=0;St<ya;St++)q[St]=xt[St];else{let St=nt(j?48:15);for(let qt=0;qt<ya;qt++)q[qt]+=(xt[qt]-q[qt])*St}n.mv=J?mt:n.mv+(mt-n.mv)*nt(mt?j?40:15:8),n.mv<.004&&(n.mv=0);let yt=it==="wind"||it==="hold";n.gather=J?yt?ht:0:n.gather+((yt?Math.min(1,ht*1.4):0)-n.gather)*nt(yt?12:30),n.burst=it==="hit"&&!Q?Math.sin(Math.min(1,ht/xi.rest)*Math.PI):0;let ut=n.mv;if(n.inner.position.x=q[12]*ut,n.armL.position.x=q[14]*ut,n.legL.rotation.z=n.legR.rotation.z=0,!ut)return null;n.inner.rotation.z=zi(n.inner.rotation.z,q[9],ut),n.body.rotation.y+=q[10]*ut,n.inner.position.z+=q[11]*ut,n.armR.position.x+=q[13]*ut,n.head.rotation.y+=q[15]*ut,n.head.rotation.z=zi(n.head.rotation.z,-q[9]*.8,ut);let Ut=-q[9]*.7*ut,k=q[16]*ut*(N.moving?.3:1);if(n.legL.rotation.z=n.legR.rotation.z=Ut,n.legL.rotation.y-=k,n.legR.rotation.y+=k,pt.spin&&it==="hit"&&!N.still){let St=Ll(ht/.5,0,1),qt=(1-(1-St)*(1-St))*Math.PI*2;n.inner.rotation.z+=qt,n.head.rotation.z*=1-Math.sin(St*Math.PI)}yr(F,q[0],q[1],q[2]),gt(n.armR,F),yr(Et,q[6],q[7],q[8]);let Yt=it==="hold"?pt.twoHold:it==="wind"?pt.two[0]:it==="hit"?pt.two[ht<xi.land?0:1]:it==="cast"?pt.twoCast:n.lastTwo;if(n.lastTwo=Yt,Yt!==void 0&&it!=="stun"&&it!=="scared"){let St=a.find(vt=>vt.a===n.armR);O.set(St&&St.o.x!==void 0?St.o.x:1,0,St&&St.o.z!==void 0?St.o.z:-13.6).applyQuaternion(n.armR.quaternion).add(n.armR.position),Z.set(0,0,-Yt).applyQuaternion(Et).add(O).sub(n.armL.position);let qt=Math.hypot(Z.x,Z.y);n.armL.position.x+=Ll(Z.length()-13.6,-3,5)*ut*Z.x/(Z.length()||1),yr(F,Math.atan2(Z.y,Z.x),Math.atan2(Z.z,qt),0)}else yr(F,q[3],q[4],q[5]);return gt(n.armL,F),yr(Bt,q[3],q[4],q[5]),it};return n.tick=(N,V)=>{let nt=n.lt===void 0,J=nt?1:Ll(V-n.lt,0,.1);n.lt=V;let Q=N.still?0:V,it=ut=>1-Math.exp(-J*ut),ht=!!(N.dead||N.dash>=0);(!!N.foe!==n.foe||n.foeW!==n.wpnG)&&(n.foe=!!N.foe,n.foeW=n.wpnG,Lh(n,n.foe));{let ut=(N.moving&&!N.dead?N.anim==="run"||N.sprint?1:.55:N.dash>=0?.8:0)+(n.swF||0)*.35;nt?(n.flow=ut,n.flowV=0):(n.flowV=(n.flowV||0)+(49*(ut-n.flow)-7*(n.flowV||0))*J,n.flow=Ll(n.flow+n.flowV*J,-.35,1.4))}let j=N.moving&&!ht&&!(N.jump>=0)&&N.anim!=="hit"?1:0;n.wk=nt?j:n.wk+(j-n.wk)*it(9);let mt=ht?0:Cx[N.anim]||0;if(n.sw=nt?mt:(n.sw||0)+(mt-(n.sw||0))*it(11),n.stance)for(let[ut,Ut]of[[n.armL,n.stance.L],[n.armR,n.stance.R]]){let k=ut.rotation;k.set(zi(k.x,Ut[0],n.sw),zi(k.y,Ut[1]+k.y*.3,n.sw),zi(0,Ut[2]||0,n.sw))}pt&&!ht&&Ld[pt.gait](n,n.wk,N.ph!==void 0?N.ph:(N.walk||0)/4*Math.PI*2,Q),N.foe&&N.hit>0&&!ht&&(n.body.rotation.y-=Math.min(.2,N.hit)*1.1),Ht(N,Q,it,nt,ht);let ft=!pt&&!ht&&(N.anim==="attack"||N.anim==="charge"||N.anim==="beam"||N.atk&&!N.anim),yt=(N.anim==="charge"||N.anim==="beam")&&!N.act;for(let ut of a){let Ut=pt&&!ht&&!yt,k=!!(ht||(pt?yt:ft)&&!(ut.o.calm&&(N.mk==="cast"||!N.mk))&&!(ut.o.late&&(N.q||0)<ut.o.late));if(ut.k=nt?+k:ut.k+((k?1:0)-ut.k)*it(16),D.copy(ut.c),ut.o.hang){let Yt=Math.sin(Q*2.1)*.1+n.flow*Math.sin(Q*9)*.14-n.burst*.5;D.multiply(W.setFromEuler(Fd.set(Math.sin(Q*1.6)*.12,Yt,0)))}(ut.o.up||ut.o.hang)&&(W.copy(ut.a.quaternion).invert(),D.premultiply(W)),ut.s&&D.slerp(ut.s,ut.k),Ut&&n.mv&&ut.s&&!ut.o.hang&&!(N.act==="stun"||N.act==="scared")&&(W.copy(ut.a.quaternion).invert().multiply(ut.a===n.armR?Et:Bt),W.multiply(ut.s),D.slerp(W,n.mv)),ut.o.reach&&(ut.k>.01||n.mv>.01)&&!ht&&dt(ut),ut.G.quaternion.copy(D),Ut&&pt.throws&&ut.a===n.armR&&N.act==="hit"&&ut.G.visible&&(ut.G.visible=(N.u||0)<xi.land||(N.u||0)>.85)}b.visible=!N.dead;for(let ut of r)ut(N,Q)},n.join=()=>{let N=0,V=(J,Q,it)=>J.forEach((ht,j)=>{let mt=t+"|"+Q+N++,ft=Nd.get(mt);ft||(ft=Ex(ht,n.tone),Nd.set(mt,ft));let yt=new oe(ft,it);yt.castShadow=Q==="s",j.add(yt)});if(V(e,"s",c),i.size){let J=Rx(n.veilO||.62);s.push(J),V(i,"v",J)}(n.vmats||(n.vmats=[])).push(c),n.boxes=0,e.forEach(J=>{n.boxes+=J.length}),e.clear(),i.clear();let nt=n.dispose;n.dispose=()=>{nt(),s.forEach(J=>J.dispose())}},{M:n,p:h,A:d,g:_,I:l,get H(){return n.head},get L(){return n.armL},get R(){return n.armR},aura:b,live:r,veil:f,pix:m,hull:g,cape:y,robe:S,sleeve:M,arm:w,hood:x,skull:p,motes:v,flame:A,ropes:E,at:T,grip:U,stance:L,own:(...N)=>o.push(...N),eyes:(...N)=>{n.eyeCols=N},lerp:zi,fr:Ih,rnd:Os,v3:(N,V,nt)=>new H(N,V,nt)}}var Hn=(n,t,e={})=>{let i=e.d||10,s=e.w||13.5;n.p(n.I,i,s,e.h||16,t,0,0,e.z||21)},as=(n,t,e,i={})=>{let{p:s,I:r,rnd:a}=n,o=i.w||20,l=i.q||12.6;if(s(r,l,o,4.6,t,0,0,27.2),s(r,l+1.2,o+1.6,1.3,e,0,0,24.8),i.rag)for(let c of[1,-1]){for(let u=0,h=Math.round(o/2.5);u<h;u++){let f=1+a(u*3+c)*i.rag;s(r,1.4,o/h-.4,f,u%2?t:e,c*(l/2+.1),-o/2+(u+.5)*o/h,24.4-f/2)}for(let u=0;u<4;u++){let h=1+a(u*9+c)*i.rag;s(r,2.4,1.4,h,u%2?e:t,-l/2+2+u*2.9,c*(o/2+.3),24.4-h/2)}}},wn=(n,t,e=14.4,i={})=>{let{p:s,I:r}=n,a=i.w||14.4,o=i.d||10.9;s(r,o,a,2.2,t,0,0,e),i.buckle!==void 0&&(s(r,1,3.6,3,i.buckle,o/2+.3,0,e),s(r,1.1,1.8,1.4,t,o/2+.45,0,e))},Pl=(n,t,e,i={})=>{for(let s of[n.M.legL,n.M.legR])n.p(s,6.6,6,i.h||4.6,t,.2,0,-8.6),n.p(s,8.4,6.6,3,t,1.1,0,-11.6),n.p(s,8.8,7,.9,e,1.1,0,-12.8),n.p(s,7,6.4,1.1,e,.2,0,-6.6)},on=(n,t)=>{t(n.M.legL,1),t(n.M.legR,-1)},Ge=(n,t)=>{t(n.L,1),t(n.R,-1)},Dl=(n,t,e,i,s,r,a,o,l)=>{for(let[c,u]of[[1,.42],[.92,.7],[.72,.92],[.42,1]])n.p(t,i,e*2*c,e*2*u,s,r,a,o,l)},yi=(n,t,e,i,s,r,a,o)=>{for(let[l,c,u]of[[1,.62,.62],[.62,1,.62],[.62,.62,1],[.85,.85,.5],[.85,.5,.85],[.5,.85,.85]])n.p(t,e*2*l,e*2*c,e*2*u,i,s,r,a,o)},Ma=(n,t,e,i,s,r,a,o,l,c)=>{n.p(t,e,e,i*.55,s,a,o,l),n.p(t,e*.55,e*1.04,i*.5,r,a+e*.26,o,l,c),n.p(t,e*.62,e*.62,i*.28,r,a,o,l+i*.4,c),n.p(t,e*.3,e*.3,i*.2,16777215,a,o,l+i*.58,1),n.p(t,e*.62,e*.62,i*.22,s,a,o,l-i*.36),n.p(t,e*.3,e*.3,i*.16,r,a,o,l-i*.52,c)},Bd={Necromancer(n,t){n.tone=[.82,.8];let{p:e,A:i,g:s,I:r,L:a,R:o,aura:l,live:c}=t,u=2899253,h=1779746,f=4546642,d=3860624,_=12124120,b=5937784;t.eyes(d,_),Hn(t,u),i(r,[[1,3.4,14,h,5.2,0,20.5],[1,1.2,14,f,5.4,2.4,20.5],[1,1.2,14,f,5.4,-2.4,20.5]]),as(t,3492159,f,{w:21,rag:2}),t.robe({c:u,d:h,e:f,z:15,len:13.4,a:[11.6,15],b:[16.6,22],n:3,rag:2.4,f:h,fw:4}),wn(t,h,15),t.skull(r,7.2,0,25.4,.95),t.skull(r,6.6,0,19.2,.95),t.hood(3029558,4874838,{d:h}),Ge(t,M=>{t.arm(M,u,b),t.sleeve(M,u,{w:8,e:f})}),t.stance([.75,-1],[-.35,-.75]);let m=t.grip(o,{up:1,calm:1,carry:[.06,.05,0]});i(m,[[1.7,1.7,30,8018486,0,0,3],[1.9,1.9,5,6046246,.5,.3,-9],[2.2,2.2,3,9070656,-.4,0,4],[2,2,6,9070656,.4,-.3,17],[3,3,2,6046246,0,0,20]]),t.skull(m,.4,0,25.4,1.7,d,1),i(m,[[3,5.6,1.2,6046246,-1,0,21.4]]),t.flame(m,-.6,0,28.6,{n:16,r:3.6,h:12,s:3.2,cols:[_,8060858,d,1743454]});let g=s(l,0,0,0);t.pix(g,["  GGG  "," GGGGG ","GGGGGGG","G  G  G","GG GGGG","GGG GGG","GGG GG "," GGGGG ","  GGG  ","   GG  ","    G  "],{G:[5959848,1]},{k:1,d:2.4,veil:1});let y=[[3,18,44,1],[-4,24,20,1.1],[5,-22,21,.8]].map(([M,w,x,p])=>{let v=s(l,M,w,x);return t.skull(v,0,0,0,p,d,1),{q:v,x:M,y:w,z:x}}),S=t.v3(0,0,0);c.push((M,w)=>{t.at(a,2,0,-20,S),g.position.set(S.x+1+n.burst*16,S.y+1,S.z+13+Math.sin(w*2.3)*1.2-n.burst*6),g.rotation.z=Math.sin(w*1.3)*.25,g.scale.setScalar(1+n.gather*.25+n.burst*.4),y.forEach((x,p)=>{x.q.position.set(x.x+Math.sin(w*.9+p*2)*2+n.burst*(18+p*6),(x.y+Math.cos(w*.7+p*2)*2)*(1-n.burst*.45),x.z+Math.sin(w*1.7+p*2.1)*2+(34-x.z)*n.burst*.5),x.q.rotation.z=Math.sin(w*.8+p)*.5})})},"Blood Reaper"(n,t){n.tone=[.64,.6];let{p:e,A:i,g:s,I:r,L:a,R:o}=t,l=9080730,c=6054252,u=3356223,h=9314091,f=6231840;t.eyes(16724016);for(let[y,S]of[[a,10.4],[o,-10.4]])y.position.y=S;i(r,[[10,14.5,15,u,0,0,21],[2,12.6,7.4,l,5.4,0,24.6],[2.4,1,7.4,c,5.5,0,24.6],[2.2,5,1,11844292,5.6,3.2,27],[2.2,5,1,11844292,5.6,-3.2,27]]);for(let y=0;y<3;y++)i(r,[[1.8,10-y*1.2,1.9,y%2?c:l,5.2,0,19.8-y*2.1]]);i(r,[[1.6,13,9,c,-5.4,0,24],[1.8,1.2,9,l,-5.6,0,24]]),wn(t,4862494,14,{w:15.4,buckle:l}),as(t,h,f,{w:18,q:13}),i(r,[[6,11,3,h,4.5,0,29.2]]);let d=s(r,6.4,0,13);i(d,[[1,7,5,h,0,0,-2.6],[1,6,5,h,0,0,-7],[1,2,3,f,0,2,-10],[1,2.4,2,h,0,-1.6,-9.8],[1.2,1.2,9,f,.1,0,-4.6]]);let _=s(r,-6.2,0,13);i(_,[[1,8,6,h,0,0,-3],[1,7,4,f,0,0,-7.6]]),t.live.push((y,S)=>{let M=n.legL.rotation.y;d.rotation.y=-Math.abs(M)*.7-.04,_.rotation.y=Math.abs(M)*.7+n.flow*.2+Math.sin(S*2)*.03}),on(t,y=>i(y,[[7,6.4,5,l,.2,0,-2.6],[7.4,6.8,1,c,.2,0,-5],[8,5,3.6,l,.6,0,-6.6],[6.8,6.2,4,c,.2,0,-9.2],[9,6.8,3,l,1.2,0,-11.6],[9.2,3,1.2,c,1.4,0,-10.4]])),Ge(t,(y,S)=>{t.arm(y,u,c,{w:5}),i(y,[[6.2,6.2,4.6,l,0,0,-8.6],[6.6,6.6,1,c,0,0,-6.6],[6.6,6.6,1,c,0,0,-10.8],[4.8,4.8,3.4,l,0,0,-13.4]])}),i(a,[[10,10,5,l,0,1.4,0],[10.6,10.6,1.4,c,0,1.4,-2.6],[7,7,2,11844292,0,1.6,3],[3,3,3,l,0,2.4,5],[1.8,1.8,3,13685980,0,2.8,7.6],[2,5,2,l,0,7,.6],[1.2,3,1.2,13685980,0,9.6,.8],[5,2,2,l,5.6,1.4,.6]]),i(o,[[8.6,8.6,4.6,l,0,-1,0],[9,9,1.2,c,0,-1,-2.4],[6,6,1.6,11844292,0,-1.2,2.6]]),t.hood(h,11020854,{d:f}),t.pix(n.head,["  MMM  "," MMMMM "," MBMBM ","  MMM  "],{M:6975612,B:u},{x:9.6,z:2.4,k:1.7,d:1.4}),t.stance([.1,-.72,0],[-.1,-1.05,0]);let b=t.grip(o,{up:1,strike:"scythe",late:.2,carry:[1.02,0,-.16],x:2});i(b,[[1.9,1.9,44,8018488,0,0,-5],[2.4,2.4,3,4862494,0,0,-26],[2.6,2.6,4,u,0,0,15.6],[3.4,3.4,2,l,0,0,18.4]]);let m=18,g=3;for(let y=0;y<=22;y++){let S=-1.62+y*.1190909090909091,M=1-Math.pow(Math.abs(S+.1)/1.75,1.7),w=1.2+4.8*Math.max(0,M),x=Math.sin(S)*m,p=g+Math.cos(S)*m,v=(w-1)/2;e(b,1.7,2.7,w,y%5?4869463:3948360,0,x*(1-v/m),g+(p-g)*(1-v/m),0,-S),e(b,1.9,2.7,1,13159894,0,x*(1+.5/m),g+(p-g)*(1+.5/m),0,-S),e(b,1.8,2.7,.8,16726600,0,x*(1-(w-.2)/m),g+(p-g)*(1-(w-.2)/m),1,-S)}},"Toxin Alchemist"(n,t){n.tone=[.85,.8];let{p:e,A:i,g:s,I:r,H:a,L:o,R:l,aura:c}=t,u=6054724,h=4475442,f=7370842,d=4911216,_=11599808;t.eyes(3852378,7331978),Hn(t,5919808),i(r,[[1,13.6,1.2,4670002,4.6,0,24],[1,1,12,4670002,5.1,0,21]]),wn(t,6965806,14.6,{buckle:12106948});for(let g=0;g<6;g++)e(r,1.2,2.8,3,6965806,5.5,-5+g*2,27-g*2.1,0,.8);i(r,[[1.4,2,3,d,6.2,-2.6,25,1],[1.4,2,1,14210240,6.2,-2.6,27],[1.4,2,3,11591744,6.2,.8,21.4,1],[1.4,2,1,14210240,6.2,.8,23.4],[3,4,4,6965806,4.6,5.4,12.6],[3.2,4.2,1.4,9069632,4.6,5.4,14.4],[3,3,4.4,d,5.2,-5,12.4,1],[3.2,3.2,1,4862494,5.2,-5,13],[2,2,1.4,14210240,5.2,-5,15.2]]),as(t,u,h,{w:20,q:12.4,rag:1.6}),i(r,[[4,6,4,14209208,3.6,7,26.4],[5,16,3.6,f,2.6,0,29.4]]),t.cape(r,{x:-7.4,z:26,len:20,w:19,w2:23,c:u,c2:5659968,lin:h,folds:h,n:5,wrap:4,rag:1});for(let g of[1,-1])i(r,[[5,5,13,10135200,-11,g*3.6,24],[5.3,5.3,1.2,6976622,-11,g*3.6,27],[5.3,5.3,1.2,6976622,-11,g*3.6,20],[3.4,3.4,2,6976622,-11,g*3.6,31.4],[1.4,1.4,2,14263872,-11,g*3.6,33.2],[.8,2,6,d,-13.6,g*3.6,23.6,1]]);i(r,[[2,14,2,3817018,-9,0,30]]),on(t,g=>i(g,[[6,5.6,5,6182980,0,0,-3],[6.4,5.8,1.4,4867382,0,0,-6]])),Pl(t,6965806,4862494),Ge(t,g=>{t.arm(g,5919808,6965806),i(g,[[5.2,5.2,1.6,4862494,0,0,-9],[4.8,4.8,3,6965806,0,0,-11.2]])}),i(a,[[3,6,5,4146239,10.4,0,3.4],[2,4.4,4,6975594,12.2,0,3.2],[.8,2.8,.8,2764330,13.3,0,4.2],[.8,2.8,.8,2764330,13.3,0,2.6]]);for(let g of[1,-1])i(a,[[4.4,4.4,4,5659734,10.6,g*5.4,1.8],[1,3.4,3.2,9081482,13,g*5.4,1.8],[2,5.4,5.4,3422260,9.8,g*4.4,7.4],[1.4,3.8,3.8,d,10.9,g*4.4,7.4,1],[1,1,1.4,15794164,11.4,g*4.4+.9,8.6,1],[14,1.2,2,4862494,2,g*10.2,7.4]]);t.stance([.35,-.95],[-.4,-.75]);let b=t.grip(l,{up:1,x:2,z:-15.4,strike:"blade"});i(b,[[2.2,2.2,3.6,14217432,0,0,0],[3,3,1,13166792,0,0,1.6],[2,2,1.2,10123850,0,0,2.6],[6.6,6.6,6.2,3124812,0,0,-5,1],[7.8,5,4.2,d,0,0,-5.2,1],[5,7.8,4.2,d,0,0,-5.2,1],[5.2,5.2,1.2,_,0,0,-2,1],[1,1.8,2.2,15794164,3.8,1.2,-3.8,1]]),t.motes(b,7,(g,y,S)=>{let M=t.fr(y*.8+g/7);S.x=Math.sin(g*2.4+y)*1.2,S.y=Math.cos(g*2.4+y)*1.2,S.z=3+M*11,S.s=1.5*(1-M)+.3,S.c=g%2?d:_});let m=s(o,2,0,-17);yi(t,m,3.2,3820080,0,0,0),i(m,[[1.6,1.6,1.4,9083504,0,0,3.4],[.8,.8,2,14207120,.4,0,4.8],[1,1,1,10137722,2.6,1,1.4]]),t.motes(m,5,(g,y,S)=>{let M=t.fr(y*3+g/5);S.x=.4+Math.sin(g*2.4)*3*M,S.y=Math.cos(g*2.4)*3*M,S.z=6+M*2.5,S.s=1.1*(1-M),S.c=g%2?16769152:10157936})},"Soul Stealer"(n,t){n.tone=[.75,.72];let{p:e,A:i,g:s,I:r,L:a,R:o,aura:l,live:c}=t,u=5784422,h=3812167,f=7691400,d=12615935,_=15784191,b=11045512;t.eyes(13664511,13138687),Hn(t,u),i(r,[[1,2.2,10,h,5.2,1.6,21],[1,2,8,f,5.2,-3,22]]),as(t,6574202,h,{w:21,rag:4.6}),t.robe({c:u,d:h,e:f,z:14.4,len:9.6,a:[11.4,15],b:[14.6,19],n:2,rag:5}),wn(t,11047786,15),i(r,[[1.4,1.8,6.6,11047786,6.4,-2.4,11.4],[1.6,2.4,1.6,9074256,6.4,-2.4,8],[4.4,4.6,5,11045978,4.6,6.4,11.6],[4.8,5,1.4,13151352,4.6,6.4,13.6],[1,1.4,1.4,6968372,7,6.4,12]]),on(t,x=>i(x,[[6,5.4,6,h,0,0,-4],[5.2,4.8,3,b,0,0,-8.6],[8,6.2,3,6966336,1,0,-11.6]])),t.hood(u,f,{d:h}),Ge(t,(x,p)=>{t.arm(x,u,b,{l:9}),i(x,[[7,7,4,u,0,0,-6.6],[4,4,3,b,0,0,-10.6]]);for(let v=0;v<4;v++)i(x,[[1.8,1.2,2+t.rnd(v+p)*2.6,v%2?u:h,-2.6+v*1.8,p*3.2,-9.6],[1.2,1.8,2+t.rnd(v*3+p)*2.4,v%2?h:u,v%2?3.2:-3.2,-2.6+v*1.8,-9.6]])}),t.stance([.22,-.18],[-.5,-1.42]);let m=t.grip(o,{hang:1,strike:"blade",x:1,z:-14.6}),g=3947082,y=6052464;for(let x=0;x<4;x++)i(m,[[x%2?.8:2,x%2?2:.8,2,9078936,0,0,-1.4-x*1.8]]);i(m,[[3.4,3.4,1.4,y,0,0,-9],[6.4,6.4,1.6,g,0,0,-10.4],[8.2,8.2,1.4,y,0,0,-11.8],[8.2,8.2,1.4,y,0,0,-20.6],[6,6,1.4,g,0,0,-21.8],[2,2,1.4,y,0,0,-23],[4.6,4.6,7,d,0,0,-16.2,1],[3,3,5,_,0,0,-16.2,1]]);for(let[x,p]of[[1,1],[1,-1],[-1,1],[-1,-1]])e(m,1.1,1.1,8,g,x*3.4,p*3.4,-16.2);t.motes(m,8,(x,p,v)=>{let A=p*2.2+x*.8,E=t.fr(p*.5+x/8);v.x=Math.cos(A)*(4+E*3),v.y=Math.sin(A)*(4+E*3),v.z=-19+E*14,v.s=1.5*(1-E)+.3,v.c=x%2?d:_});let S=["  GGGG  "," GGGGGG ","GGDGGDGG","GGDGGDGG","GGGGGGGG","GGGDDGGG","GGGDDGGG"," GGGGGG "," GGGGGGG","  GGGGGG","   GGGGG","    GGG ","     GG ","      G "],M=[[2,24,36,1],[-9,-15,52,1],[4,-25,10,.72]].map(([x,p,v,A],E)=>{let T=s(l,x,p,v);return t.pix(T,S,{G:[E%2?11571440:10514656,1],D:[3807836,1]},{k:A,d:2.6*A,veil:1}),{q:T,x,y:p,z:v}});n.veilO=.78;let w=t.v3(0,0,0);c.push((x,p)=>M.forEach((v,A)=>{let E=p*.8+A*2.1,T=n.gather*.55,I=n.burst;A||t.at(o,1,0,-26,w),v.q.position.set(t.lerp(v.x+Math.sin(E)*3,w.x,T)+I*(26+A*7),t.lerp(v.y+Math.cos(E*.8)*3,w.y,T)*(1-I*.5),t.lerp(v.z+Math.sin(E*1.6)*2.6,w.z,T)+(30-v.z)*I*.5),v.q.rotation.set(Math.sin(E)*.14,0,Math.sin(E*.7)*.45)}))},"Shadow Monarch"(n,t){n.headCol=y=>{let S=y>>16,M=y>>8&255,w=y&255,x=(S+M+w)/3;return Math.max(S,M,w)-Math.min(S,M,w)<26&&x>46&&x<182?x>150?7106170:x>120?3421503:2368814:y};let{p:e,A:i,g:s,I:r,H:a,L:o,R:l,live:c}=t,u=2105644,h=3027006,f=11542058,d=8262688,_=15251514;t.eyes(13639728,16732256),Hn(t,u),i(r,[[1.2,5.6,12.6,f,5.1,0,20.6],[1.3,.8,12.6,d,5.3,0,20.6],[1.5,4,3.6,15789284,5.4,0,28],[1.7,2.4,2.2,14209224,5.6,0,25.8],[1.4,2,13,h,5.3,3.8,21],[1.4,2,13,h,5.3,-3.8,21]]);for(let y=0;y<4;y++)e(r,.8,1,1,_,6.1,1.4,24-y*2.6);i(r,[[1.4,11,1.2,_,6,0,30],[1.8,2.6,2.6,_,6.6,0,29.6],[.6,1.4,1.4,13639728,7.6,0,29.6,1]]),on(t,y=>i(y,[[6,5.4,9,2500660,0,0,-5],[8.4,6.2,3,1052696,1.2,0,-11.6],[2,5,1,3816522,4.6,0,-10.4]]));for(let y of[1,-1]){let S=s(r,-1,y*10,29,y*-.42,0,y*-.22);i(S,[[12,1.5,9,u,0,0,3.4],[10.6,.8,8,f,.4,y*-1.1,3.6],[6,1.5,4,u,-2.6,0,9],[5,.8,3.4,f,-2.4,y*-1.1,8.8],[2,1.8,3,u,5.4,0,6.6]])}i(r,[[1.5,20,9,u,-10.2,0,33],[.8,18.6,8,f,-9.2,0,33]]),t.cape(r,{x:-8.4,z:30,len:27,w:22,w2:31,c:u,c2:1842471,lin:f,folds:1316125,n:6,wrap:6,rag:.8,rest:.05}),Ge(t,y=>{t.arm(y,u,15789284),i(y,[[5,5,1.4,15789284,0,0,-11.4],[4.8,4.8,1,h,0,0,-10],[.8,1,1,_,2.6,0,-10]])}),t.stance([.45,-1],[-.2,-.35]);let b=t.grip(l,{x:2,carry:[-1.12,-.36,0],strike:"blade",reach:33}),m=2892352,g=4864112;i(b,[[1.9,1.9,6,3811920,0,0,2],[2.6,2.6,1.8,g,0,0,5.6],[2.2,9,1.6,g,0,0,-1.6],[2,2,3,g,0,4.4,-3],[2,2,3,g,0,-4.4,-3],[1.5,4,25,m,0,0,-15],[1.7,1,24,11029232,0,.2,-14.6,1],[1.5,3,3.4,m,0,0,-29],[1.5,1.6,3,g,0,0,-32],[1.5,2,2,m,0,2.6,-9],[1.5,2,2,m,0,-2.6,-14],[1.5,2,2,m,0,2.6,-20],[1.3,.7,25,8022184,.1,-2,-15]]);{let y=[[0,0],[16,24],[44,37],[64,13],[54,-8],[46,-2],[38,-16],[28,-8],[18,-20],[10,-10]],S=.72,M=1.9,w=22,x=(A,E)=>{let T=!1;for(let I=0,U=9;I<10;U=I++){let[L,D]=y[I],[W,z]=y[U];D>E!=z>E&&A<(W-L)*(E-D)/(z-D)+L&&(T=!T)}return T},p=(A,E)=>[[44,37],[64,13],[38,-16],[18,-20]].some(([T,I])=>{let U=Math.max(0,Math.min(1,(A*T+E*I)/(T*T+I*I)));return Math.hypot(A-T*U,E-I*U)<2.4}),v=[1,-1].map(A=>{let E=s(r,-9.4,A*3,28),T=s(E,0,A*w,0);for(let I=-15;I<28;I+=M){let U=null,L=()=>{if(!U)return;let D=U.n*M,W=U.y>=w;e(W?T:E,U.c===1?1.7:1,D+.1,M+.1,U.c===1?10099248:I<-2?4657182:3082259,0,A*(U.y+D/2-(W?w:0)),I),U=null};for(let D=1;D<48;D+=M){let W=(D+M/2)/S,z=I/S,X=x(W,z),O=X&&p(W,z)?1:0;U&&(!X||O!==U.c||U.y<w&&D>=w)&&L(),X&&(U?U.n++:U={y:D,n:1,c:O})}L()}return E.visible=!1,{a:E,b:T,s:A}});c.push((A,E)=>v.forEach(T=>{if(T.a.visible=!!A.bat,!A.bat)return;let I=A.still?.2:Math.sin(E*9),U=A.still?0:Math.sin(E*9-.9);T.a.rotation.set(T.s*(.12+I*.42),0,T.s*(.34-I*.12)),T.b.rotation.set(T.s*(-.1+U*.5),0,T.s*.22)}))}t.motes(o,18,(y,S,M)=>{let w=t.fr(S*.7+y/18),x=y*2.4+S*1.6;M.x=3+Math.cos(x)*(1+w*3.4),M.y=Math.sin(x)*(1+w*3.4),M.z=-17.5-w*15,M.s=3.2*(1-w)+.5,M.c=w<.25?10115808:y%3?2759228:4861040})},Puppeteer(n,t){let{p:e,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=t,h=3419188,f=2367272,d=4997192,_=10506456,b=13668607,m=3815492;t.eyes(10506456,12615920),Hn(t,h),i(r,[[1.2,5.4,13,5913644,5.2,0,20],[1.4,3.6,3.4,9058976,5.8,0,27],[1.6,2,2.4,b,6,0,25.2]]);for(let v=0;v<4;v++)e(r,.8,1,1,15245376,6,0,23-v*2.2);for(let v of[1,-1])i(r,[[1.8,2.6,13,d,5.4,v*4,21],[2,4,3.4,d,5.2,v*4.6,27.6]]);let g=[1,-1].map(v=>{let A=s(r,-1,v*4.4,14,0,0,0);return i(A,[[11,6.4,7,h,-.2,v*.9,-3.2],[9,6.2,5,f,-1.6,v*1,-8.6],[2.2,5,3,h,-5,v*1,-12],[.8,1.4,9,d,5.6,v*-2,-4.4]]),A});u.push((v,A)=>g.forEach((E,T)=>{let I=T?n.legR:n.legL;E.rotation.y=Math.max(-.12,I.rotation.y*.5)+n.flow*.14+Math.sin(A*2+T)*.02,E.rotation.x=-(n.swS||0)*.3})),on(t,v=>i(v,[[5.9,5.3,9,3159624,0,0,-5],[8.2,6,2.8,1315868,1.2,0,-11.6]])),Ge(t,v=>{t.arm(v,h,15789284),i(v,[[5.4,5.4,2.4,d,0,0,-9.6],[4.6,4.6,1,15789284,0,0,-11.4]])});let y=s(a,-1.4,0,17,.05,-.06,0);i(y,[[26,27,1.8,m,0,0,0],[27,24,1.2,2894388,0,0,-.6],[17,17.6,13,m,0,0,7],[17.6,18.2,3.2,9058976,0,0,2.4],[18.2,18.8,1.2,m,0,0,13.4],[1,3,10,5657702,8.7,4,8]]),t.stance([1.28,-.42],[-1.28,-.42]);let S=8017464,M=[1,-1].map(v=>{let A=t.grip(v>0?o:l,{up:1,x:0,z:-15.4,strike:"keep",carry:[0,0,v*.3]});i(A,[[9,1.2,1.2,S,0,0,-1],[1.2,8,1.2,S,0,0,-1.2],[1.6,1.6,1.6,14263872,0,0,-1]]);let E=s(c,0,0,0),T=s(E,0,0,0),I=2499630;t.pix(T,[" KKKKK ","KKKKKKK","KWKKKWK","KWKKKWK","KKKKKKK","KWKWKWK"," KWWWK "],{K:I,W:[16047359,1]},{k:1.15,d:6.4,x:0,z:13.4}),i(T,[[4,5,6,3420220,0,0,6],[.6,1.4,4,_,2.2,0,6.6,1]]);let U=[[0,3.4,8.4],[0,-3.4,8.4],[0,1.5,3],[0,-1.5,3]].map(([L,D,W],z)=>{let X=s(T,L,D,W);return i(X,[[1.7,1.7,z<2?5.4:4.6,I,0,0,-2.2],[2.2,2.2,1.6,z<2?I:1315868,.3,0,z<2?-5.4:-4.8]]),X});return{s:v,bar:A,q:E,bo:T,li:U}}),w=t.ropes(8,12611839,1),x=t.v3(0,0,0),p=t.v3(0,0,0);u.push((v,A)=>M.forEach((E,T)=>{t.at(E.bar,0,0,-1.6,x);let I=Math.max(1,x.z-31),U=A*2.6+T*1.9;E.q.position.set(x.x+3+n.burst*17,x.y+E.s*1.5*(1-n.burst),I+Math.abs(Math.sin(U))*2.4+n.burst*9),E.q.rotation.z=Math.sin(U*.5)*.4,E.bo.rotation.x=Math.sin(U)*.12,E.li[0].rotation.x=1.5+Math.sin(U)*.7,E.li[1].rotation.x=-1.5+Math.sin(U+1)*.7,E.li[2].rotation.y=Math.sin(U)*.8,E.li[3].rotation.y=-Math.sin(U)*.8,E.q.visible=E.bar.visible,[[0,0,17,0,0],[0,0,9,4,0],[0,0,9,-4,1],[0,0,3,0,2]].forEach((L,D)=>{t.at(E.bar,D===0?4:D===3?-4:0,D===1?3.6:D===2?-3.6:0,-1.6,x),D===0?t.at(E.bo,0,0,17.4,p):D===3?t.at(E.li[2],0,0,-2,p):t.at(E.li[D-1],0,0,-5,p),E.bar.visible?w.set(T*4+D,x,p,.5):w.set(T*4+D,x,x,.01)})}))},"Void Empress"(n,t){let{p:e,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=t,h=3420234,f=2367802,d=5393522,_=10123984,b=1578e4;t.eyes(10506456,12615920),i(r,[[8.6,11.4,9,h,0,0,23.4],[7.6,9.4,5,f,0,0,17],[1.2,6,4,b,4,0,27.4],[1.4,9.4,1.2,_,4.2,0,25],[1.2,1,8,_,4.4,0,20.6],[1.2,1.2,6,d,4.2,3,20.6],[1.2,1.2,6,d,4.2,-3,20.6],[8.6,10.4,1.4,_,0,0,14.6]]),t.robe({c:h,d:f,e:d,z:14.4,len:13.8,a:[9.6,12],b:[20,25],n:4,f:4472418,fw:5,fe:_,hem:6970520});for(let M of[1,-1]){let w=s(r,0,M*7.6,27.6);for(let x=0;x<5;x++)e(w,2.2,1.6,7.4-x*.7,x%2?6977704:5002884,3.4-x*2.2,M*(1.4+x*.2),2.6,0,M*-(.62+x*.08),(x-2)*.16);for(let x=0;x<4;x++)e(w,2,1.4,5,x%2?5002884:8293564,2.6-x*2,M*3.6,1,0,M*-1.05)}Ge(t,M=>{t.arm(M,h,b),i(M,[[4.8,4.8,1,_,0,0,-11.4],[4.7,1.2,9,d,0,0,-6]])});let m=s(a,-.4,0,16.4),g=8027796,y=11054276;i(m,[[20.6,21,2.6,g,0,0,0],[21,21.4,.9,y,0,0,1.2],[1.4,3.4,3.6,13648064,10.6,0,.8,1],[1.6,1.4,1.6,16761076,10.9,0,1.4,1]]);for(let[M,w,x,p]of[[9.6,0,13,2.6],[9,4.8,9.6,2.2],[9,-4.8,9.6,2.2],[7,9,11,2.2],[7,-9,11,2.2],[0,10,8,2.2],[0,-10,8,2.2],[-8,8,9,2.2],[-8,-8,9,2.2],[-10,0,9,2.4]])i(m,[[p,p,x*.55,g,M,w,1.2+x*.27],[p*.66,p*.66,x*.36,y,M*1.02,w*1.02,1.2+x*.7],[p*.36,p*.36,x*.2,15001848,M*1.04,w*1.04,1.2+x*.95]]);t.stance([.62,-1.02],[-.62,-1.02]);let S=[[3,23,38,1],[3,-23,38,1],[6,19,13,.68],[6,-19,13,.68]].map(([M,w,x,p],v)=>{let A=s(c,M,w,x),E=s(A,0,0,0);return yi(t,E,2.4*p,8005856,0,0,0,1),yi(t,E,1.2*p,14723327,0,0,.2*p,1),t.flame(A,0,0,-2.2*p,{n:22,r:3.8*p,h:22*p,s:2.6*p,sp:1.5+v*.13,cols:[14192895,11821311,9451760,7085776,4853920,2754664]}),t.flame(A,0,0,-1.2*p,{n:9,r:1.6*p,h:11*p,s:1.9*p,sp:2.3,cols:[16047359,13668607,11030776]}),t.motes(A,8,(T,I,U)=>{let L=t.fr(I*(.45+T*.04)+T/8+v*.3),D=T*2.4+v;U.x=Math.cos(D)*(2+L*6)*p,U.y=Math.sin(D)*(2+L*6)*p+Math.sin(I*5+T)*1.6*p,U.z=(8+L*26)*p,U.s=(1.3-L*1)*p+.2,U.c=L<.3?15251711:T%2?10504440:7348440}),{q:A,r:E,x:M,y:w,z:x}});u.push((M,w)=>{let x=M.atk||M.anim==="cast"?1.25:1;S.forEach((p,v)=>{let A=Math.max(n.gather*.8,n.burst*.9);p.q.position.set(t.lerp(p.x,20,A)+n.burst*16,t.lerp(p.y*(.96+.04*x),p.y*.62,A),t.lerp(p.z+Math.sin(w*1.4+v*1.6)*1.8,v<2?30:17,A)),p.q.scale.setScalar(x+Math.sin(w*3+v)*.04+n.burst*.25),p.r.scale.setScalar(1+Math.sin(w*9+v*1.7)*.12)})})},"Plague Doctor"(n,t){n.tone=[.9,.9];let{p:e,A:i,g:s,I:r,H:a,L:o,R:l,live:c}=t,u=4604728,h=3157542,f=6183498,d=14997684,_=3486510,b=4911216;t.eyes(3852378,7399568),Hn(t,u),i(r,[[1,1.2,13,h,5.2,0,21]]);for(let S=0;S<3;S++)e(r,.8,1.2,1.2,11046992,5.8,1.8,22-S*3);as(t,u,h,{w:21,q:13.4}),i(r,[[11,17,3,f,0,0,29.6],[14,22,1.2,f,0,0,23.8]]),wn(t,6965806,14.8,{buckle:12633292}),i(r,[[5,4,6,6965806,2,8.6,11.8],[5.4,4.4,1.6,9069632,2,8.6,14.2],[1,1.6,1.6,14263872,4.8,8.6,12.6],[3,3,3.4,9069632,4.8,5,12]]),t.robe({c:u,d:h,e:f,z:14,len:9,a:[11.4,14.8],b:[14.4,18.4],n:2,rag:3,f:h,fw:3.4}),on(t,S=>i(S,[[5.8,5.2,6,3420714,0,0,-3.4]])),Pl(t,6965806,4862494),Ge(t,S=>{t.arm(S,u,4862494),i(S,[[5.6,5.6,1.6,h,0,0,-8.4],[5,5,4.4,6965806,0,0,-11],[5.4,5.4,1,9069632,0,0,-9.4]])});for(let S=0;S<9;S++){let M=6.6-S*.62,w=6.2-S*.52,x=10.4+S*1.75,p=6-S*S*.085;if(i(a,[[2.1,M,w,S>6?11048298:S%3===2?13944476:d,x,0,p],[2.1,.7,w+.3,11838586,x,0,p]]),S&&S<8&&S%2)for(let v of[1,-1])e(a,.8,.5,1,8023114,x,v*(M/2+.1),p-.6)}for(let S of[1,-1])i(a,[[2,6,6,2762786,9.2,S*5,9],[1.6,4,4,3124812,10,S*5,9,1],[1,1.8,1.8,13172692,10.6,S*5+.7,9.6,1],[15,1.2,1.8,4862494,1.6,S*10,8]]);let m=s(a,-.6,0,15.8,.03,-.04,0);i(m,[[27,28,1.8,_,0,0,0],[17.4,18,9.4,_,0,0,5],[18,18.6,2.6,6969922,0,0,2.2],[18,18.6,1,2499615,0,0,9.6],[1.2,3.6,3,14263872,9.2,0,2.4],[1.4,1.8,1.4,6969922,9.4,0,2.4]]),t.stance([.3,-.98],[-.35,-.95]);let g=t.grip(l,{up:1,x:2,z:-15,strike:"blade"});i(g,[[2,2,7,13692120,0,0,1],[2.8,2.8,1,15269872,0,0,4.6],[6.4,6.4,6,3124812,0,0,-5.2,1],[7.4,5,4,b,0,0,-5.4,1],[5,7.4,4,b,0,0,-5.4,1],[5,5,1,11599808,0,0,-2.2,1],[1,1.8,2,15794164,3.6,1.2,-4,1]]),t.motes(g,8,(S,M,w)=>{let x=t.fr(M*.6+S/8);w.x=Math.sin(x*7+S)*1.8,w.y=Math.cos(x*6+S)*2.4,w.z=6+x*12,w.s=2*(1-x)+.4,w.c=S%2?7401616:3124812});let y=t.grip(o,{x:2.4,z:-15.4,carry:[0,1.2,0],strike:"blade"});i(y,[[2.6,2.6,8,12643536,0,0,-2],[2.8,2.8,4.4,3852378,0,0,-3.6,1],[3.4,3.4,1,10134190,0,0,2.2],[1,1,4,10134190,0,0,4.4],[3.2,3.2,1,10134190,0,0,6.4],[1.6,1.6,1.4,10134190,0,0,-6.8],[.7,.7,6,14739184,0,0,-10]])},"Mad Scientist"(n,t){let{p:e,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=t,h=14999768,f=12367530,d=3420730,_=5941472,b=11593983,m=15777840,g=12088378,y=9344414;t.eyes(7329535,10151167),Hn(t,4867408),i(r,[[1.2,4,12,15261904,4.9,0,21.4],[1.4,1.8,9,3824266,5.4,0,21.6],[1.4,2.8,2,3824266,5.4,0,26.6]]);for(let L of[1,-1])i(r,[[11.4,4.4,16.4,h,0,L*5.6,21],[1.6,2.8,9,16052972,5.9,L*3.9,24.6],[1,3,3,f,6,L*5.4,17]]);i(r,[[1.4,14.4,16.4,h,-5.6,0,21]]);let S=[1,-1].map(L=>{let D=s(r,0,L*4.6,13.6);return i(D,[[11.8,5.6,9.4,h,0,L*1,-4.2],[11.9,5.8,1.2,f,0,L*1,-8.4],[1,1,9,f,5.9,L*-1.4,-4.2],[1,3,2.6,f,6,L*1.4,-2]]),D}),M=s(r,-5.4,0,13.6);i(M,[[1.6,9,9.4,h,0,0,-4.2],[1.8,1,9.4,f,-.1,0,-4.2]]),u.push((L,D)=>{S.forEach((W,z)=>{let X=z?n.legR:n.legL;W.rotation.y=X.rotation.y*.45+n.flow*.1,W.rotation.x=(z?-1:1)*(.06+n.flow*.08+Math.sin(D*2+z)*.015)-(n.swS||0)*.25}),M.rotation.y=n.flow*.35+Math.sin(D*1.8)*.03,M.rotation.x=-(n.swS||0)*.3}),on(t,L=>i(L,[[5.9,5.3,9,d,0,0,-5],[8.2,6,2.8,2761760,1.2,0,-11.6]])),Ge(t,L=>{t.arm(L,h,6965806),i(L,[[5.2,5.2,1.4,f,0,0,-9.6],[4.8,4.8,3.4,6965806,0,0,-11.8]])});for(let[L,D,W,z,X,O,Z,tt]of[[-2,0,17.4,20,20,4,0,0],[-8.6,0,9,5,21,15,0,0],[2,0,20,8,10,7,0,-.3],[-3,5,21,7,6,9,-.35,-.5],[-3,-5,21,7,6,9,.35,-.5],[-8,0,21,7,8,9,0,-.8],[-9,7,17,6,6,10,-.7,-.7],[-9,-7,17,6,6,10,.7,-.7],[-5,10.6,14,8,5,9,-.8,-.2],[-5,-10.6,14,8,5,9,.8,-.2],[-8,11,8,6,4,8,-1,-.3],[-8,-11,8,6,4,8,1,-.3],[6,5.6,18.6,5,5,5,-.4,.1],[6,-5.6,18.6,5,5,5,.4,.1],[-12,0,13,5,10,9,0,-1]])e(a,z,X,O,(Math.abs(D)+W|0)%3?y:11844290,L,D,W,0,Z,tt);for(let L of[1,-1])i(a,[[2,5.8,5.8,4864552,9.4,L*4.4,7],[1.4,4,4,_,10.4,L*4.4,7,1],[1,1.4,1.6,15794175,10.9,L*4.4+.8,8,1]]);i(a,[[1.4,3,1.2,4864552,10,0,7]]),i(r,[[5,13,12,5591116,-9,0,22],[1,11,3,3814964,-11.6,0,19],[.8,2,1.6,16732224,-11.9,3,19.2,1],[.8,2,1.6,5308272,-11.9,-3,19.2,1]]);for(let L of[1,-1]){for(let D=0;D<4;D++)e(r,4.4,4.4,1.2,D%2?g:14193740,-9.4,L*4.6,29+D*1.7);i(r,[[2,2,9,3814964,-9.4,L*4.6,31]]),yi(t,r,2.6,b,-9.4,L*4.6,38,1)}t.stance([-.52,-1.1,0],[-.16,-1.02,0]);let w=t.grip(l,{up:1,strike:"blade",x:2,z:-13,carry:[-.5,-1.42,0],reach:24});i(w,[[4.4,4,11,_,0,0,-4],[4.8,2.4,12,3828376,.2,0,-3],[2.6,2.8,5,6965806,-3.2,0,1],[3.4,3.4,4,3817032,0,0,4],[2.8,2.8,12,6975608,0,0,-14],[1.4,1.4,8,b,2.4,0,-5,1]]);for(let L=0;L<4;L++)e(w,5.4,5.4,1.5,m,0,0,-10.6-L*2.5);i(w,[[4,4,2,16773280,0,0,-20.6,1],[2.4,2.4,2,16777215,0,0,-22,1]]),t.motes(w,8,(L,D,W)=>{let z=1+n.gather*.8+n.burst*3.4,X=t.fr(D*(3.2+n.gather*3)+L/8),O=L*2.4;W.x=Math.cos(O)*X*4.4*z,W.y=Math.sin(O)*X*4.4*z,W.z=-22.6-X*3*z,W.s=1.5*(1-X)*z,W.c=L%2?16769120:16775376});let x=t.ropes(22,9100543,1),p=t.ropes(7,2763828,0),v=t.v3(0,0,0),A=t.v3(0,0,0),E=t.v3(0,0,0),T=[t.v3(0,0,0),t.v3(0,0,0)],I=[[-9.4,4.6,38],[-9.4,-4.6,38]],U=(L,D,W,z,X,O,Z)=>{T[0].copy(W);for(let tt=0;tt<D;tt++){let dt=(tt+1)/D,pt=Math.floor(X*14)+tt*7+O*31,q=tt===D-1?0:Z;T[1].copy(W).lerp(z,dt),T[1].x+=(t.rnd(pt)-.5)*q,T[1].y+=(t.rnd(pt+5)-.5)*q,T[1].z+=(t.rnd(pt+9)-.5)*q,x.set(L+tt,T[0],T[1],.8),T[0].copy(T[1])}};u.push((L,D)=>{let W=Math.floor(D*14),z=X=>t.rnd(W+X*17)>.25;t.at(r,...I[0],v),t.at(r,...I[1],A),U(0,6,v,A,D,0,5);for(let X=0;X<2;X++){t.at(r,...I[X],v);let O=Math.floor(D*5)+X*9;if(E.set(v.x+(t.rnd(O)-.3)*12,v.y+(X?-1:1)*(8+t.rnd(O+3)*9),v.z-6+t.rnd(O+6)*16),z(X))U(6+X*8,8,v,E,D,X+1,5);else for(let Z=0;Z<8;Z++)x.set(6+X*8+Z,v,v,.01)}if(t.at(r,-7,-6.6,18,v),t.at(w,0,0,5.4,A),w.visible){T[0].copy(v);for(let X=0;X<7;X++){let O=(X+1)/7;T[1].copy(v).lerp(A,O),T[1].z-=Math.sin(O*Math.PI)*6,T[1].y-=Math.sin(O*Math.PI)*7,p.set(X,T[0],T[1],1.3),T[0].copy(T[1])}}else for(let X=0;X<7;X++)p.set(X,v,v,.01)})},"Demon Knight"(n,t){let{p:e,A:i,g:s,I:r,H:a,L:o,R:l,live:c}=t,u=3947076,h=5591646,f=2499628,d=16742944,_=16760912,b=11035182;t.eyes(16747050,16760928);for(let[y,S]of[[o,10.6],[l,-10.6]])y.position.y=S;i(r,[[10.6,15,15,u,0,0,21],[2,13,7.6,h,5.2,0,24.4],[2.4,1,7.6,b,5.4,0,24.4],[1.6,10,1,b,5.8,0,20.6],[1.8,.8,4,d,6.4,3.6,25,1,.4],[1.8,.8,3,d,6.4,4.8,23,1,-.6],[1.8,.8,5,d,6.4,-4,24.4,1,-.35],[1.8,.8,3,_,6.5,-3,22.6,1,.7],[1.8,9,2.2,h,4.8,0,18.4],[1.8,8,2.2,f,4.8,0,16]]),i(r,[[1.8,13,10,h,-5.4,0,23.6],[2,1,7,d,-5.6,0,24,1,.2],[2,.8,4,d,-5.6,3,22,1,-.5]]),wn(t,f,13.8,{w:16,buckle:b}),i(r,[[1.2,2,1.6,d,6.6,0,13.8,1]]);for(let y of[1,-1]){let S=s(r,0,y*5,12.6);i(S,[[11.6,6,4.6,h,0,y*1,-2],[11.8,6.2,1,b,0,y*1,-4.4],[10.6,5.4,3,u,0,y*1,-5.8]]),c.push(()=>{S.rotation.y=(y>0?n.legL:n.legR).rotation.y*.55,S.rotation.x=y*.06})}let m=s(r,6.4,0,12.6);i(m,[[1.2,4.6,8,6036504,0,0,-4],[1.3,2,2.4,6036504,0,0,-8.6]]),c.push(()=>{m.rotation.y=-Math.abs(n.legL.rotation.y)*.6}),on(t,y=>i(y,[[7,6.4,5,u,.2,0,-3],[8,5.4,3.8,h,.8,0,-6.2],[8.4,2,2,b,1,0,-6.2],[7,6.4,4,u,.2,0,-9.2],[7.4,.8,3,d,.4,1.4,-9.2,1],[9.2,7,3,h,1.2,0,-11.6],[9.4,7.2,.8,b,1.2,0,-12.7]])),Ge(t,(y,S)=>{t.arm(y,f,h,{w:5}),i(y,[[6.4,6.4,5,u,0,0,-8.8],[6.8,6.8,1,b,0,0,-6.6],[6.8,6.8,1,b,0,0,-11],[.8,1,4,d,3.4,.8,-8.8,1],[11,10.4,4.6,h,0,S*1.6,0],[9.6,9,2.4,u,0,S*1.8,3],[6.4,6,1.6,h,0,S*2,4.8],[11.4,10.8,1.2,b,0,S*1.6,-2.4],[1,.9,4.4,d,5.4,S*1.6,1,1,S*.5],[1,.9,3,_,5.5,S*3.4,.4,1,S*-.5]]),t.flame(y,-.6,S*2.4,5,{n:16,r:4.2,h:13,s:3.6,dy:S*.12})});for(let y of[1,-1]){let S=s(a,-.6,y*10.2,12,y*-.95,0,0);for(let M=0;M<7;M++){let w=5.4-M*.66;e(S,w,w,3.8,M<2?6964784:M<5?10120262:14203020,0,0,1.6),M<6&&e(S,w+.4,w+.4,.6,5913126,0,0,3),S=s(S,0,0,3.2,y*(M<1?-.1:M<4?.42:.06),-.03,0)}}i(a,[[2,20.8,1.4,b,9.4,0,13.4],[2,1.4,9,b,10,0,15.6]]),t.stance([.2,-.25],[-.25,-.4]);let g=t.grip(l,{x:2,carry:[-1.1,-.4,0],strike:"blade",reach:31});i(g,[[2.2,2.2,7,4862494,0,0,2.4],[3.2,3.2,2,b,0,0,6.6],[2.6,11,2,h,0,0,-1.8],[2.8,2,3.4,b,0,5.4,-2.4],[2.8,2,3.4,b,0,-5.4,-2.4],[1.8,5,24,15751704,0,0,-14.6,1],[2,2.6,24,16756800,0,0,-14.2,1],[2.1,1,20,16773296,0,0,-13,1],[1.8,3.4,3,16747050,0,0,-27.6,1],[1.8,1.6,2.6,16765040,0,0,-30,1]]),t.motes(g,22,(y,S,M)=>{let w=t.fr(S*1.6+y/22+t.rnd(y)*.3),x=-4-t.rnd(y+3)*24;M.x=Math.sin(y*3+S*4)*1.2,M.y=2+w*7,M.z=x-w*2,M.s=3.2*(1-w)*(.5+t.rnd(y+8)*.6)+.3,M.c=w<.3?16769152:w<.65?16748592:14170648})},"Gravity Weaver"(n,t){n.tone=[.82,.8];let{p:e,A:i,g:s,I:r,L:a,R:o,aura:l,live:c}=t,u=4600418,h=3022918,f=6703758,d=10510576,_=14729471,b=14198920;t.eyes(11563263,13672703),n.clear(n.legL,n.legR),Hn(t,u),i(r,[[1,4.6,14,h,5.1,0,21],[1.2,.8,14,d,5.4,2.6,21,1],[1.2,.8,14,d,5.4,-2.6,21,1],[1.8,3,3,15259903,6.2,0,24.6,1],[1.6,4.4,1.2,14263872,6,0,27],[1.6,1.4,3,14263872,6.1,0,27.6]]),as(t,5586296,f,{w:22,q:13.4}),wn(t,9075352,15.2),t.robe({c:u,d:h,e:f,z:15,len:17,a:[11.4,14.8],b:[17,23],n:4,f:h,fw:5,fe:d,feg:1,hem:f,rag:2.4}),t.hood(u,f,{d:h}),Ge(t,y=>{t.arm(y,u,b),t.sleeve(y,u,{w:9.4,e:d,g:1}),i(y,[[7,7,3,h,0,0,-9]])}),t.stance([.72,-1.02],[-.72,-1.02]);let m=[];for(let y=0;y<8;y++){let S=s(l,0,0,0),M=1.6+t.rnd(y+2)*2.8;i(S,[[M*1.3,M,M,8022648,0,0,0],[M,M*1.3,M*.7,6049374,0,0,-.2],[M*.8,M*.8,M*1.3,9338506,0,0,0]]),m.push({q:S,a:y*.785,r:21+t.rnd(y)*6,z:8+t.rnd(y+7)*42})}let g=[[4,25,38,14718010,16760928,10510576,-.5],[4,-25,38,5929688,10537215,14708896,.45]].map(([y,S,M,w,x,p,v])=>{let A=s(l,y,S,M,v,0,0),E=s(A,0,0,0,0,.42,0);yi(t,A,3,w,0,0,0,1),i(A,[[1,2,2,x,2.8,.6,1,1]]);for(let T=0;T<22;T++){let I=T*Math.PI/11;e(E,1.2,2.7,1.2,T%5?p:16777215,Math.sin(I)*4.6,Math.cos(I)*8.6,0,1,0,0,Math.atan2(-Math.sin(I)*8.6,-Math.cos(I)*4.6)+Math.PI/2)}return{q:A,o:E,y:S,z:M,k:v}});c.push((y,S)=>{!y.dead&&!(y.dash>=0)&&(n.root.position.z+=(5+Math.sin(S*1.8)*1.4)*(y.size||1.55)),m.forEach((M,w)=>{let x=M.a+S*.35+n.gather*1.2,p=n.burst,v=n.gather*(1-p);M.q.position.set(Math.cos(x)*M.r*(.7-.3*v)*(1-p*.5)+p*34+v*10,Math.sin(x)*M.r*(1-.5*Math.max(v,p)),t.lerp(t.lerp(M.z+Math.sin(S*1.1+w)*2.4,60+w%3*4,v),30+w%4*3,p)),M.q.rotation.set(S*.6+w,S*.4+w,0)}),g.forEach((M,w)=>{M.q.position.z=M.z+Math.sin(S*1.3+w*2)*1.8,M.q.rotation.x=M.k+Math.sin(S*.7+w)*.1,M.o.rotation.x=Math.sin(S*.9+w)*.18})}),t.motes(l,12,(y,S,M)=>{let w=t.fr(S*.4+y/12),x=y*2.4+S*.6;M.x=Math.cos(x)*(6+y%3*3),M.y=Math.sin(x)*(8+y%4*3),M.z=-4+w*16,M.s=1.6*(1-w)+.3,M.c=y%3?d:_})},"Mecha Tyrant"(n,t){n.tone=[.64,.62];let{p:e,A:i,g:s,I:r,H:a,L:o,R:l,live:c}=t,u=10131084,h=7105124,f=10115636,d=3948100,_=16725028,b=16752768;t.eyes(16719904,16732224),n.clear(o,l,n.legL,n.legR),o.position.set(0,14,28),l.position.set(0,-14,28),n.legL.position.y=5.2,n.legR.position.y=-5.2,i(r,[[13,20,10,u,0,0,25],[13.6,1,10.4,h,0,0,25],[2,8,7.6,u,6.6,5.2,25.6],[2,8,7.6,u,6.6,-5.2,25.6],[2.3,2.6,2.2,f,6.7,6,23.4],[2.3,1.6,3,f,6.7,-7,27],[2.3,1,1,d,6.8,2.4,28.4],[2.3,1,1,d,6.8,-2.4,28.4],[10,12,7,d,0,0,17.6],[12,15.6,4,u,0,0,13.2],[12.4,4,2.4,f,0,4.6,12.6],[14,11,3,h,0,0,30.6]]);for(let g=0;g<4;g++)e(r,1.2,8.6-g*1,1.1,g%2?b:_,5.2,0,20.8-g*1.8,1);yi(t,r,2.6,_,6.4,0,24.4,1),i(r,[[1.8,6.6,1,d,7.4,0,27.4],[1.8,6.6,1,d,7.4,0,21.4],[1.8,1,6.6,d,7.4,3.2,24.4],[1.8,1,6.6,d,7.4,-3.2,24.4]]);for(let g of[1,-1])i(r,[[2,2,8,12104874,1,g*6.6,18],[2.8,2.8,3,d,1,g*6.6,20.4]]);i(r,[[4.6,4.6,12,h,-5.6,8,35],[5.4,5.4,2,d,-5.6,8,41],[5,5,1.2,f,-5.6,8,36],[9,14,9,h,-8.6,0,25],[1,10,1,_,-13.2,0,27,1],[1,10,1,_,-13.2,0,24.6,1]]),t.motes(r,10,(g,y,S)=>{let M=t.fr(y*.6+g/10);S.x=-5.6-M*8+Math.sin(g*2+y)*1.4,S.y=8+Math.cos(g*3)*2*M,S.z=42+M*15,S.s=2+M*3.4*(1-M*.6),M>.8&&(S.s*=(1-M)*5),S.c=g%2?6052440:7828590}),i(a,[[2,16,3,h,9.4,0,11.6],[3,14,4,8289398,8.8,0,1.6],[1.4,10,1,d,10.6,0,2.2],[3.4,5,5,d,8.2,-4.4,7.2],[1.6,3.4,3.4,_,10.2,-4.4,7.2,1],[4,2,6,h,0,10.8,7],[4,2,6,h,0,-10.8,7],[1.2,1.2,7,d,-4,9.6,20],[1.8,1.8,1.8,_,-4,9.6,24,1]]),i(o,[[14,12,10,u,0,2.4,1.4],[11,9,2.4,u,0,2.6,7.4],[14.6,12.6,1.6,h,0,2.4,-3],[14.4,5,3.4,f,0,4,4],[2,2,5,h,3,5,9.6],[2,2,4,h,-3,5,9],[14.4,1.2,10,h,0,-1,1.4],[6,6,5,d,0,1.4,-6],[2,2,6,12104874,3.4,1.4,-6],[11,11,9,u,.6,1.8,-13.4],[11.6,11.6,1.6,f,.6,1.8,-9.8],[10.6,10.8,7,h,1.2,1.8,-20.6],[1,9.6,1,d,6.7,1.8,-19]]);for(let g=0;g<4;g++)e(o,3,2.2,4.4,u,6,-2.2+g*2.7,-22);i(o,[[4,3,4,u,3,-4.4,-19.4]]),i(l,[[12,10.6,9,u,0,-1.8,1],[9,8,2,u,0,-2,6.4],[12.6,11.2,1.4,h,0,-1.8,-3],[12.4,4,2.6,f,0,-3,-1],[1.8,1.8,5,13157562,2,-3,9],[1.8,1.8,4,13157562,-2,-4,8.4],[5.4,5.4,6,d,0,-1.2,-6],[1.8,1.8,6,12104874,-3,-1.2,-6],[8.6,8.6,6.4,u,0,-1.2,-11.6],[9,9,1.2,f,0,-1.2,-9.4],[6.4,6.4,3,d,.4,-1.2,-15.6]]),yi(t,l,2.8,_,2.2,-1.2,-17,1);let m=[1,-1].map(g=>{let y=s(l,1,-1.2+g*3.6,-16);return i(y,[[3.6,2.8,5,h,0,g*1.4,-2],[3.2,2.6,5,u,.4,g*2.6,-6.4],[2.8,2.4,4,u,.8,g*1.4,-10],[2.2,2,3,14210250,1,g*-.6,-12.4]]),y});m.push((g=>(i(g,[[3,3,5,h,1.6,0,-2],[2.6,2.8,4,u,2.6,0,-6],[2.2,2,3,14210250,1.6,0,-9]]),g))(s(l,3.6,-1.2,-16))),c.push((g,y)=>{let S=g.anim==="attack"?.5-Math.sin(Math.min(1,g.q||0)*Math.PI)*.75:Math.sin(y*1.6)*.12+.1;m[0].rotation.x=S,m[1].rotation.x=-S,m[2].rotation.y=-S}),on(t,(g,y)=>i(g,[[9,8,5.4,u,0,0,-2],[6,5.4,2.4,d,0,0,-5.6],[2,2,5,12104874,-3.6,0,-6],[10,8.4,5.6,u,0,0,-8.8],[10.4,3.4,2.4,f,0,y*2,-8],[10.2,1,5.6,h,0,0,-8.8],[12.4,9.6,3,h,1.4,0,-11.8],[3,9.8,1.6,u,6.6,0,-11.6]])),t.stance([.2,-.18],[-.22,-.4])},"Chrono Thief"(n,t){n.tone=[.85,.82];let{p:e,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=t,h=3290174,f=2237484,d=4737880,_=16765024,b=16051416;t.eyes(3852378,7401632),Hn(t,h),i(r,[[1,1.2,13,f,5.1,0,21],[2,15,3.4,f,3.4,0,29]]);for(let M=0;M<7;M++)e(r,1.4,2.6,2.8,6965806,5.4,-5.4+M*1.8,27.4-M*1.9,0,.78),M<4&&e(r,1.4,2.6,2.8,6965806,5.4,5.4-M*1.8,27.4-M*1.9,0,-.78);i(r,[[1.8,3.6,3.6,14263872,6.1,.2,21.4],[1.9,1.8,1.8,f,6.3,.2,21.4],[1.8,2.6,2.6,14263872,6,5,26.6]]),wn(t,6965806,14.4,{buckle:14263872}),i(r,[[3,3.6,4,6965806,5,-5,13],[3.2,3.8,1.2,9069632,5,-5,14.8],[3,3.6,4,6965806,-1,7.6,12.6],[2,2.6,2.6,14263872,6,5,12.4],[1.4,1.4,1.4,b,7.2,5,12.4]]),on(t,M=>i(M,[[6,5.4,6,2763830,0,0,-3.4],[6.2,5.6,1,4862494,0,0,-4]])),Pl(t,6965806,4862494,{h:5.6}),Ge(t,(M,w)=>{t.arm(M,h,6965806),i(M,[[5.6,5.6,2.6,d,0,0,-1.4]])}),i(o,[[6.6,6.6,6.4,14263872,0,0,-9.4],[7,7,1.2,11041320,0,0,-6.6],[7,7,1.2,11041320,0,0,-12],[1.2,3.4,3.4,7329535,3.6,0,-9.4,1],[1.4,1.2,1.2,15794175,3.8,.7,-8.6,1],[5.2,5.2,3.4,14263872,.2,0,-13.8],[3.4,1.6,3.4,15779944,0,3.8,-9.4],[2,2,2,11041320,-3.6,0,-9.4]]),i(l,[[5.4,5.4,4,4862494,0,0,-10],[5.7,5.7,1,14263872,0,0,-8.2]]);for(let M of[1,-1])i(a,[[2,5.8,5.8,9071156,9.6,M*4.4,7],[1.4,4,4,3124842,10.6,M*4.4,7,1],[1,1.6,1.6,13696992,11.1,M*4.4+.8,8,1],[14,1.2,2,4862494,2,M*10.2,7]]);i(a,[[1.4,20.4,6,2369070,9.7,0,1.6]]);let m=s(r,-9.4,11.4,33,0,0,0);Dl(t,m,8.6,3,11041320,0,0,0),Dl(t,m,7.6,3.6,14263872,0,0,0),Dl(t,m,6,4.2,b,0,0,0);for(let M=0;M<12;M++){let w=M*Math.PI/6;e(m,4.6,M%3?.7:1.1,M%3?.7:1.4,3812380,0,Math.sin(w)*4.9,Math.cos(w)*4.9)}i(m,[[2,3,2.4,14263872,0,0,9.8],[1.4,4.4,1.2,14263872,0,0,11.4],[6,3,3,4862494,3,-4,-6]]);let g=[[1.2,3.2],[.8,4.6]].map(([M,w],x)=>{let p=s(m,0,0,0);return i(p,[[4.9+x*.3,M,w,2102284,0,0,w/2]]),p});i(m,[[5.6,1.4,1.4,11041320,0,0,0]]),t.stance([.15,-.3],[-.35,-1.15]);let y=t.grip(l,{strike:"keep",up:1,x:2,z:-15}),S=s(y,0,0,0);i(S,[[8.6,8.6,1.6,14263872,0,0,-7.4],[7,7,1,11041320,0,0,-6.2],[8.6,8.6,1.6,14263872,0,0,7.4],[7,7,1,11041320,0,0,6.2],[5.6,5.6,2.2,14218495,0,0,4.6],[4,4,1.8,14218495,0,0,2.6],[2,2,1.6,_,0,0,0,1],[4,4,1.8,_,0,0,-2.6,1],[5.6,5.6,2.2,_,0,0,-4.6,1],[3,3,1.4,16774336,0,0,2,1]]);for(let[M,w]of[[1,1],[1,-1],[-1,1],[-1,-1]])e(S,1,1,13,13146680,M*3.5,w*3.5,0);t.motes(y,12,(M,w,x)=>{let p=w*1.5+M*.524,v=t.fr(w*.4+M/12);x.x=Math.cos(p)*7.4,x.y=Math.sin(p)*7.4,x.z=2+v*22,x.s=1.5*(1-v)+.3,x.c=M%3?_:16774336}),u.push((M,w)=>{g[0].rotation.x=-w*.35,g[1].rotation.x=-w*2.1;let x=t.fr(w/6),p=x>.86?(x-.86)/.14:0;S.position.set(1+n.burst*9,0,12.6+Math.sin(w*2)*1+n.gather*3),S.scale.setScalar(1+n.gather*.2+n.burst*.3);let v=M.act==="hit"?Math.min(1,(M.u||0)/.6):p;S.rotation.set(0,v*v*(3-2*v)*Math.PI,w*.5+n.gather*2)})},"Swarm Queen"(n,t){n.tone=[.62,.6];let{p:e,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=t,h=9067572,f=5912604,d=15253546,_=13145660,b=4876836,m=11591744;t.eyes(7331936,9105520),n.clear(o,l,n.legL,n.legR),n.veilO=.72,i(r,[[9,11.4,9,h,0,0,23.6],[10.4,14,4.6,_,0,0,27.6],[11,12,2,14725216,0,0,29.8],[1.4,7,5,_,4.8,0,24],[1.2,4.4,1.2,d,5,0,20.6],[1.2,4,1.2,f,5,0,19.2],[5.6,6.4,5,f,0,0,17.4],[8.6,10,4,h,0,0,14]]);for(let v=0;v<6;v++)e(r,2,2,2.4,v%2?_:14725216,5.4,-6+v*2.4,25.6);let g=s(r,-3,2,14,0,.62,-.2);[[8,8.6,3.2,d],[10.4,11,3.2,b],[12,12.6,3.4,d],[12,12.4,3.4,b],[10.4,10.6,3.2,d],[7.6,7.6,3,b],[4.4,4.4,3,d],[1.6,1.6,4,2759696]].forEach(([v,A,E,T],I)=>{e(g,v,A,E+.3,T,-I*.5,0,-1.6-I*3.1),I>0&&I<6&&e(g,v+.4,A*.4,1,I%2?m:16773280,-I*.5,0,-1-I*3.1)}),u.push((v,A)=>{g.rotation.y=.62+Math.sin(A*2.2)*.07+n.flow*.2,g.rotation.z=-.2+Math.sin(A*1.3)*.08});let y=[];for(let v of[1,-1]){let A=s(r,-5.4,v*3.4,28),E=s(r,-5.4,v*3.4,22);[[1,4],[4,5.6],[8,7.4],[12,8.6],[16,9],[20,8.4],[24,6.6],[27,4]].forEach(([I,U])=>t.veil(A,.8,4.2,U,14208188,0,v*I,U*.18)),i(A,[[1.2,28,1.1,9073760,0,v*14,4.8],[1.2,20,.8,11049088,0,v*11,1]]);for(let I=0;I<5;I++)e(A,1.2,.7,5,11049088,0,v*(5+I*4.6),1.6,0,v*.4);[[1,3],[4,4.6],[8,6],[12,6.4],[15.4,4.6]].forEach(([I,U])=>t.veil(E,.8,4.2,U,14734532,0,v*I,0)),i(E,[[1.2,17,1,9073760,0,v*8.6,2.6],[1.2,12,.7,11049088,0,v*7,-.4]]),y.push({w:A,u:E,s:v})}u.push((v,A)=>y.forEach(E=>{let T=Math.sin(A*34),I=.55+n.flow*.3;E.w.rotation.set(E.s*(.34+T*.24*I),0,E.s*(-.34+T*.3*I)),E.u.rotation.set(E.s*(-.24-T*.2*I),0,E.s*(-.3-T*.26*I))}));let S=(v,A,E)=>i(v,[[3.2,3.2,6,A,0,0,-2.6],[4,4,2,f,0,0,-6],[2.6,2.6,6.4,A,.5,0,-9.4],[3.4,2.8,2,f,.8,0,-12.8],[1,1,2.6,2759696,1.8,.9,-14.6],[1,1,2.6,2759696,1.8,-.9,-14.6]]);Ge(t,v=>S(v,h));let M=[1,-1].map(v=>{let A=s(r,1.4,v*6,21.4);return S(A,8015402),A.scale.setScalar(.86),{q:A,s:v}});u.push((v,A)=>M.forEach(E=>{let T=E.s>0?n.armL:n.armR;E.q.rotation.set(E.s*(.75+Math.sin(A*1.9)*.05),T.rotation.y*.55-.35,0)})),on(t,v=>i(v,[[4.4,4.2,5.4,h,0,0,-2],[5,4.6,1.6,d,0,0,-4.8],[3,3,5,f,-1,0,-7.6],[3.4,3.2,1.4,h,-1.2,0,-10],[6.4,3.4,2,f,.8,0,-12],[2,1,1,2759696,4.6,1,-12.4],[2,1,1,2759696,4.6,-1,-12.4]]));let w=s(a,-.6,0,17.4);i(w,[[12,12.6,2.4,d,0,0,0],[12.4,13,.8,16773280,0,0,-.8],[1.2,2,2,13641784,6.4,0,.4,1]]);for(let[v,A]of[[6,0],[5.4,5],[5.4,-5],[0,6],[0,-6],[-5.4,5],[-5.4,-5],[-6,0]])i(w,[[1.9,1.9,v===6?5:3.6,d,v,A,v===6?3.4:2.8],[1.2,1.2,1.2,16774320,v,A,v===6?6.4:5]]);let x=[1,-1].map(v=>{let A=s(a,6.4,v*4,16);for(let E=0;E<6;E++)e(A,1.6-E*.1,1.6-E*.1,3.4,f,0,0,1.5),A=s(A,0,0,2.9,v*(E<2?-.22:.34),E<3?.1:.3,0);return i(A,[[2.2,2.2,2.2,3810320,0,0,.6]]),A});for(let v of[1,-1])i(a,[[2.4,6,8,2775588,9.4,v*5,8.2],[1.8,4.6,6.4,7331936,10.6,v*5,8.6,1],[1,1.8,2,15794160,11.6,v*5+1,10.6,1],[3.4,2.2,4,f,10.6,v*2.2,.4],[2,1.4,2.4,3810320,11.6,v*1.4,-2]]);let p=[];for(let v=0;v<7;v++){let A=s(c,0,0,0),E=s(A,0,0,1.6);i(A,[[4.4,2.8,2.8,d,0,0,0],[1.1,3,3,2761752,.4,0,0],[1.1,3,3,2761752,-1.4,0,0],[1.4,2.2,2.2,2761752,2.6,0,0],[1,.7,.7,2761752,-2.8,0,0]]),i(E,[[1.8,6.4,.5,15267071,0,0,.4]]),p.push({q:A,w:E,i:v})}u.push((v,A)=>p.forEach(E=>{let T=E.i*.9+A*(.7+E.i%3*.14),I=20+E.i%3*5,U=n.burst,L=1-n.gather*.35*(1-U)-U*.6;E.q.position.set(Math.cos(T)*I*.75*L+U*(26+E.i*5),Math.sin(T)*I*L,12+E.i*6.4+Math.sin(A*3+E.i*2)*2.4+(24-E.i*5)*.6*U),E.q.rotation.z=(T+Math.PI/2)*(1-U),E.w.rotation.x=Math.sin(A*50+E.i)*.5})),t.stance([.5,-.55],[-.5,-.55])},"Ice Archmage"(n,t){n.tone=[.96,.92];let{p:e,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=t,h=10931690,f=7315402,d=13953786,_=4881588,b=3826842,m=16055039,g=9099519,y=14214384;t.eyes(5818623,11069695),Hn(t,h),i(r,[[1.2,6,14,_,5,0,20.6],[1.4,1,14,b,5.2,0,20.6],[1.6,1.8,14,m,5.4,3.6,21],[1.6,1.8,14,m,5.4,-3.6,21]]),as(t,d,m,{w:21,q:13.2}),wn(t,8034488,15,{buckle:m}),t.robe({c:h,d:f,e:d,z:14.6,len:13.4,a:[11.6,15],b:[16.4,21.6],n:3,f:_,fw:6,fe:m,hem:m}),i(r,[[1.6,1,10,g,7.6,1.6,8.4],[1.6,1,10,g,7.6,-1.6,8.4]]),on(t,p=>i(p,[[8.4,6.2,3,b,1,0,-11.6]])),t.hood(h,m,{d:f});for(let p of[1,-1])i(a,[[2,5.4,1.6,m,9.8,p*4.6,10,0,p*.12]]);let S=s(a,9.6,0,3.4,0,.34,0);i(S,[[2.6,13,4,m,0,0,0],[2.8,11.4,4.4,15003898,.2,0,-3.6],[2.8,9.4,4.4,m,.2,0,-7.2]]);let M=s(S,.2,0,-9);i(M,[[2.6,7,4,15003898,0,0,-1.6],[2.4,4.6,4,m,0,0,-5],[2,2.4,3,15003898,0,0,-7.8]]),i(S,[[1,1.2,9,12901614,1.6,2.6,-4],[1,1.2,9,12901614,1.6,-2.6,-4],[1.6,6.4,1.8,m,1.6,3.4,2.4,0,-.3],[1.6,6.4,1.8,m,1.6,-3.4,2.4,0,.3]]),u.push((p,v)=>{S.rotation.y=.34+Math.sin(v*1.8)*.03+n.flow*.12,M.rotation.y=Math.sin(v*1.8-.8)*.07+n.flow*.16}),Ge(t,p=>{t.arm(p,h,y),t.sleeve(p,h,{w:8.6,e:m,in:b})}),t.stance([.55,-1],[-.35,-.72]);let w=t.grip(l,{up:1,calm:1,carry:[.05,.05,0]});i(w,[[1.8,1.8,34,13163754,0,0,2],[2.2,2.2,4,10139856,.5,0,-6],[2.2,2.2,4,15003898,-.4,.3,6],[2.6,2.6,3,10139856,0,0,17.6],[1.6,1.6,7,13163754,0,2.6,21,0,-.5],[1.6,1.6,7,13163754,0,-2.6,21,0,.5],[1.4,1.4,6,13163754,0,4,26,0,.1],[1.4,1.4,6,13163754,0,-4,26,0,-.1]]),Ma(t,w,4.6,13,8045808,12119295,0,0,28,1),Ma(t,w,2.6,7,8045808,12119295,0,4.6,31,1),Ma(t,w,2.6,7,8045808,12119295,0,-4.6,31,1),t.motes(w,9,(p,v,A)=>{let E=t.fr(v*.5+p/9),T=p*2.4+v;A.x=Math.cos(T)*(3+E*5),A.y=Math.sin(T)*(3+E*5),A.z=34-E*16,A.s=1.3*(1-E)+.3,A.c=p%2?16777215:g});let x=[[2,23,44,1],[6,20,31,.8],[-4,28,30,1.05],[1,-24,42,.7],[5,25,16,.6],[-8,12,56,.7]].map(([p,v,A,E],T)=>{let I=s(c,p,v,A);return Ma(t,I,4*E,12*E,7915764,12644607,0,0,0,1),{q:I,x:p,y:v,z:A,i:T}});u.push((p,v)=>x.forEach(A=>{let E=n.burst,T=Math.max(n.gather,E);A.q.position.set(A.x+T*6+E*(22+A.i*5),A.y*(1-.35*T),A.z+Math.sin(v*1.5+A.i*1.3)*1.8+(36-A.z)*T*.35),A.q.rotation.set(Math.sin(A.i)*.35*(1-T),T*1.5,(v*.7+A.i)*(1-T))})),t.motes(a,10,(p,v,A)=>{let E=t.fr(v*.45+p/10*.4),T=t.fr(v*.45)<.75;A.x=12+E*13,A.y=Math.sin(p*2.4)*(1+E*4),A.z=3.4-E*2+Math.cos(p*3)*(1+E*2),A.s=T?1.6*(1-E)+.2:0,A.c=p%2?15399167:12117247})},"Deep Siren"(n,t){n.tone=[.8,.78];let{p:e,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=t,h=4437146,f=8839360,d=2913416,_=3951744,b=6584496,m=13920432,g=10110088;t.eyes(7331968,10551216),n.clear(o,l,n.legL,n.legR),i(r,[[8,11,10,h,0,0,23],[7.2,9.4,4,h,0,0,17],[1.8,4.6,4,m,4.2,2.8,24.2],[1.8,4.6,4,m,4.2,-2.8,24.2],[1.6,11.2,1.2,g,4,0,25.6],[1.4,5,7,f,3.8,0,18.6]]);for(let A=0;A<3;A++)for(let E of[1,-1])e(r,1,2.4,.8,d,3.2,E*4.6,21-A*1.8);i(r,[[1.4,1.4,1.4,16773280,4.6,0,28.4,1],[1,8,.8,15255664,4.3,0,28.8]]);let y=[];[[0,0,13,10.6,13],[.8,.2,10,11,13.4],[1.4,1.2,7,11,13],[1.2,3.2,4.6,10.6,12],[.2,6.4,3.4,9.8,11],[-1.4,10,3,9,10],[-3.4,13.6,3,8,9],[-5.8,16.8,3.4,7,8],[-8,19.4,4.8,6,6.8],[-9.6,21.2,7.2,5,5.6],[-10.2,22.2,10.4,4,4.4],[-10.2,22.6,13.6,3.2,3.4]].forEach(([A,E,T,I,U],L)=>{let D=s(r,A,E,T),W=L<3?h:L<6?3710100:L<9?d:_;if(e(D,I,U,L<4?4.2:Math.max(4,I*.72),W,0,0,0),e(D,I*.8,U*.8,L<4?4.6:Math.max(4.4,I*.9),W,0,0,0),L<9)for(let z=0;z<4;z++)e(D,1,1.9,1.2,L%2?f:L<5?6605996:5810356,I/2+.15,-U*.38+z*U*.25+L%2*.8,L<4?.6:.4);if(L===0||L===1)for(let z of[1,-1])i(D,[[6,1.2,4,m,-1,z*(U/2+.6),-.4,0,z*-.5],[3.4,1,3,g,-4,z*(U/2+1.4),-1.6,0,z*-.6]]);(L===5||L===8)&&i(D,[[4,1.2,5,m,0,0,I*.5+1.6]]),y.push({q:D,x:A,y:E,z:T})});let M=s(y[11].q,0,0,1.6);for(let A of[1,-1])[[2,6,_],[4.8,8,b],[7.8,9,_],[10.6,7.4,b],[13,4.6,m]].forEach(([E,T,I],U)=>e(M,1.3,2.9,T,I,-U*.2,A*E,T*.36+U*1));i(M,[[1.6,2,5,b,0,0,1]]),u.push((A,E)=>{let T=1+n.flow*2.2,I=1.6+n.flow*5;y.forEach((U,L)=>{let D=Math.max(0,L-2)/9;U.q.position.set(U.x-n.flow*D*9+Math.sin(E*I-L*.5)*D*1.2*T,U.y*(1-n.flow*.45)+Math.sin(E*I*.9-L*.55)*D*2.2*T,U.z+Math.max(0,Math.sin(E*I-L*.6))*D*1.2)}),M.rotation.set(Math.sin(E*I-5)*.3,Math.sin(E*I*.8)*.2-.2,.3)}),Ge(t,(A,E)=>{i(A,[[4,4,12.4,h,0,0,-6],[3.8,3.8,3.4,f,0,0,-13.6],[1.4,1.4,2.2,f,2,0,-13],[6,1.1,7,m,-3.6,E*1,-8.6,0,0,.3],[3.4,1,5,g,-6,E*1,-7],[4.3,4.3,1.2,15255664,0,0,-3.4]])});for(let[A,E,T]of[[7,6,m],[3.6,10,g],[0,13,m],[-3.6,11,g],[-7,8,m],[-9.6,5,g]])e(a,3.4,1.8,E,T,A-E*.14,0,16+E/2,0,0,-.12);i(a,[[18,20.4,2.4,3843212,-.4,0,17]]);let w=[1,-1].map(A=>{let E=s(a,-1,A*10,8);[[0,9,m],[2.2,8,b],[4.4,7.4,m],[6.6,5,g]].forEach(([T,I,U],L)=>e(E,1.3,2.5,I,U,-L*.9,A*(1+T),L*1.1));for(let T=0;T<3;T++)e(E,1.6,8,.8,_,-.8,A*4.4,-3+T*3.4,0,A*(.1+T*.16));return{q:E,s:A}});u.push((A,E)=>w.forEach(T=>{T.q.rotation.z=T.s*(-.3+Math.sin(E*2.4)*.12)})),i(a,[[1.6,8,1.4,1854024,9.6,0,2.2],[1.8,1.1,1.8,16777215,9.9,2.4,1.6],[1.8,1.1,1.8,16777215,9.9,-2.4,1.6],[1.8,1.1,1.4,16777215,9.9,0,2.8]]),t.stance([.32,-.35],[-.36,-.78]);let x=t.grip(l,{up:1,late:.2,carry:[.07,.04,0],reach:38}),p=10137800,v=13952244;i(x,[[1.7,1.7,44,8163498,0,0,1],[2.1,2.1,2,p,0,0,-6],[2.1,2.1,2,p,0,0,8],[2.4,2.4,3,p,0,0,21],[2,13.4,1.9,p,0,0,23.4],[1.8,1.8,12,p,0,0,29],[1.8,1.8,9,p,0,5.8,28],[1.8,1.8,9,p,0,-5.8,28],[1.3,3.4,1.8,v,0,0,35],[1.2,1.6,2.6,v,0,0,37],[1.3,3,1.8,v,0,5.8,32.6],[1.2,1.4,2.4,v,0,5.8,34.6],[1.3,3,1.8,v,0,-5.8,32.6],[1.2,1.4,2.4,v,0,-5.8,34.6],[2.4,2.4,2,7332032,0,0,26,1]]),t.motes(c,12,(A,E,T)=>{let I=t.fr(E*.35+A/12),U=A*2.4+E*.9;T.x=Math.cos(U)*(14+A%3*4),T.y=Math.sin(U)*(16+A%4*3),T.z=4+I*40,T.s=1.7*(1-I*.6),T.c=A%3?10154216:14745594})},"Ash Shaman"(n,t){let{p:e,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=t,h=11035966,f=9063982,d=3947072,_=5657436,b=14998724,m=11545632,g=6048314;t.eyes(16724e3,14688288),i(r,[[9.6,13.4,15,h,0,0,21],[1.2,5.4,3.8,12088392,4.6,3.2,25],[1.2,5.4,3.8,12088392,4.6,-3.2,25],[1.2,11.6,.8,f,4.7,0,22.8],[1.3,.8,10,f,4.7,0,20],[1.2,10,.8,f,4.7,0,19.6],[1.5,1,5,m,4.8,4.6,21,0,.5],[1.5,1,5,m,4.8,-4.6,21,0,-.5]]);for(let p=-2;p<=2;p++)i(r,[[1.2,1.1,2.8-Math.abs(p)*.3,b,5.9,p*2,27.4+Math.abs(p)*.5]]);i(r,[[1.3,10.6,.9,4862494,5.6,0,28.9]]);for(let p=0;p<2;p++)for(let v=0;v<18;v++){let A=v*Math.PI/9+p*.17,E=4+t.rnd(v*3+p)*2.6;e(r,3.4,3.4,E,(v+p)%3?d:_,Math.cos(A)*(6.4+p*1.6),Math.sin(A)*(9.4+p*1.4),28.4-p*2.2,0,-Math.sin(A)*.3,Math.cos(A)*.3)}i(r,[[11,17,3,d,0,0,29]]),wn(t,4862494,14.6,{w:14.8,d:11}),t.skull(r,6.8,0,14.2,1.2);for(let p of[1,-1])for(let v=0;v<3;v++)e(r,1.2,1.2,3.4-v*.5,b,5.8-v*.4,p*(4+v*1.5),12.2);let y=s(r,6,0,13);i(y,[[1.1,5.4,5,m,0,0,-2.6],[1.1,1.6,4.6,m,0,1.8,-6.6],[1.1,1.4,6,9052184,0,0,-7],[1.1,1.6,3.4,m,0,-1.8,-6.4]]);let S=s(r,-6,0,13);i(S,[[1.2,9,6,g,0,0,-3],[1.2,2.6,4,m,0,2,-7],[1.2,3,5,g,0,-2,-7.4]]),u.push((p,v)=>{let A=Math.abs(n.legL.rotation.y);y.rotation.y=-A*.7+Math.sin(v*2)*.03,S.rotation.y=A*.6+n.flow*.2});for(let p of[1,-1]){let v=s(r,0,p*5.6,13);for(let A=0;A<4;A++)e(v,2.5,2.4,6+t.rnd(A+p)*3.4,A%2?g:7232070,-4+A*2.6,p*1,-3.6);u.push(()=>{v.rotation.y=(p>0?n.legL:n.legR).rotation.y*.4})}on(t,p=>i(p,[[6,5.4,5,g,0,0,-2.6],[5.4,5,4.4,h,0,0,-7.4],[5.8,5.4,1.2,4862494,0,0,-9.6],[8,6,2.8,f,1,0,-11.8],[2,1.2,1.4,h,5,1.8,-12.2],[2,1.2,1.4,h,5,-1.8,-12.2],[2,1.2,1.4,h,5.2,0,-12.2]])),Ge(t,(p,v)=>{t.arm(p,h,f),i(p,[[5.2,5.2,3.4,d,0,0,-9.4],[5,5,1,4862494,0,0,-4.4],[5,1.2,1,m,0,0,-6.4]])});for(let p=0;p<4;p++){for(let v of[1,-1])for(let A=0;A<4;A++)e(a,3.8,2.4,5+t.rnd(A*7+p*3+v)*3,(A+p)%3?d:_,-8.6+A*3.7,v*(10.5+t.rnd(A+p)*.8),15.4-p*4.4,0,v*.16);for(let v=0;v<6;v++)e(a,2.4,3.9,5+t.rnd(v*5+p)*3,(v+p)%3?d:_,-10.2-t.rnd(v*2+p)*.8,-9.4+v*3.8,15.4-p*4.4,0,0,.16)}for(let p=0;p<5;p++)e(a,17,3.8,2,p%2?d:_,-1.6,-8+p*4,18.2+t.rnd(p)*.8);for(let p of[1,-1]){let v=s(a,-1,p*9.4,13.4,p*-1.15,0,0);for(let A=0;A<7;A++){let E=4.6-A*.54;e(v,E,E,3.6,A<3?3812906:A<5?6048834:9074794,0,0,1.5),A<5&&e(v,E+.4,E+.4,.6,2366490,0,0,2.8),v=s(v,0,0,3,p*(A<2?.16:.36),-.03,0)}}i(a,[[2,15,2.4,b,9.6,0,13.4],[2.4,4,4,b,10,0,3.4],[2.6,1.6,1.6,2761760,10.2,0,4.4]]);for(let p of[1,-1])i(a,[[1.2,4.4,4.2,1840146,10,p*4.6,7],[1.2,2,2,16724e3,10.4,p*4.4,7,1],[1.4,1.2,5,m,10.2,p*1.6,13]]);for(let p=-2;p<=2;p++)e(a,1.6,1.3,2.4,b,10.2,p*1.9,.2);t.stance([.25,-.12],[-.38,-.72]);let M=t.grip(l,{up:1,calm:1,carry:[.06,.04,0]}),w=6966324,x=4994596;i(M,[[1.9,1.9,30,w,0,0,0],[2.3,2.3,5,x,.5,0,-6],[2.3,2.3,4,8544318,-.4,.3,6],[2.8,2.8,3,x,0,0,15],[1.8,1.8,8,w,0,3,18.6,0,-.5],[1.8,1.8,8,w,0,-3,18.6,0,.5],[1.6,1.6,7,x,0,4.4,24.6,0,.35],[1.6,1.6,7,x,0,-4.4,24.6,0,-.35],[1.6,1.6,6,w,2.6,0,19,0,0,.5],[1.4,2.6,1,m,1.6,0,12.6],[1,1,4,b,1.6,1.4,10.6],[1,1,3.4,b,1.6,-1.4,10.8]]),yi(t,M,2.6,16756800,0,0,23,1),t.flame(M,0,0,22,{n:20,r:4.2,h:16,s:4}),t.motes(c,18,(p,v,A)=>{let E=t.fr(v*.45+p/18+t.rnd(p)*.3),T=p*2.4+v*.3;A.x=Math.cos(T)*(8+p%4*4)+Math.sin(v+p)*2*E,A.y=Math.sin(T)*(10+p%5*3.6),A.z=2+E*56,A.s=p%4===3?3*(1-E)+.6:1.5*(1-E)+.3,A.c=p%4===3?4867144:E<.4?16760912:16738848})},"Soul Forger"(n,t){let{p:e,A:i,g:s,I:r,H:a,L:o,R:l,live:c}=t,u=4211276,h=5658980,f=2632242,d=16751146,_=16766072,b=11037236;t.eyes(16769162,16760928);for(let[y,S]of[[o,11],[l,-11]])y.position.y=S;i(r,[[11,15.6,15,u,0,0,21],[2,14,8,h,5.4,0,24.4]]),t.pix(r,["AAAAAAAAAA ","AAAAAAAAAAA"," AAAAAAA   ","   AAAA    ","   AAAA    ","  AAAAAA   "," AAAAAAAA  "],{A:[d,1]},{x:6.5,y:0,z:23.8,k:1,d:.9}),t.pix(r,[" YYYYYY "],{Y:[_,1]},{x:7,y:.4,z:26.8,k:1,d:.6}),i(r,[[1.8,10,2.2,h,5,0,18.6],[1.9,6,.8,d,5.3,0,18.6,1],[1.8,9,2.2,f,5,0,16.2],[1.8,14,10,h,-5.6,0,23.6]]),t.pix(r,["O   O","OO OO"," OOO ","  O  ","  O  "," OOO "],{O:[d,1]},{x:-6.8,z:24,k:1.3,d:.7}),wn(t,f,14,{w:16.4,d:11.6,buckle:b}),i(r,[[1.2,2,1.6,_,6.7,0,14,1]]);let m=s(r,6.6,0,13);i(m,[[1.4,9,6,4862494,0,0,-3],[1.4,8,3,4862494,0,0,-7],[1.5,9.2,1,b,0,0,-.6]]),t.pix(m,["O O O","OOOOO"],{O:[d,1]},{x:.9,z:-4.6,k:1,d:.5}),c.push(()=>{m.rotation.y=-Math.abs(n.legL.rotation.y)*.65}),on(t,y=>i(y,[[7.2,6.6,5,u,.2,0,-3],[8.4,5.6,3.8,h,.8,0,-6.2],[.8,2.4,2.4,d,5.2,0,-6.2,1],[7.2,6.6,4,u,.2,0,-9.2],[7.6,6.9,.7,d,.2,0,-8,1],[9.6,7.4,3,h,1.2,0,-11.6],[9.8,7.6,.8,f,1.2,0,-12.8]])),Ge(t,(y,S)=>{t.arm(y,f,h,{w:5.4}),i(y,[[12,11,5,h,0,S*1.8,.4],[10.4,9.6,2.6,u,0,S*2,3.8],[7,6.4,1.4,h,0,S*2.2,5.6],[12.4,11.4,1,d,0,S*1.8,-2.4,1],[7,7,6,u,0,0,-9.4],[7.4,7.4,.9,d,0,0,-6.8,1],[7.4,7.4,.9,b,0,0,-12],[5.6,5.6,3.6,h,0,0,-14]]),t.pix(y,["O O","OOO"," O ","O O"],{O:[_,1]},{x:6.2,y:S*1.8,z:1.4,k:1,d:.6}),t.pix(y,["OO","O ","OO"],{O:[d,1]},{x:3.7,y:0,z:-9.4,k:1,d:.5})}),i(a,[[2,1.6,8,14193210,10.2,0,15.4],[19,2.2,2.6,14193210,-.4,0,19.6]]),t.stance([.2,-.55],[-.28,-.8]);let g=t.grip(l,{up:1,carry:[.16,-.12,0],reach:34});i(g,[[2.3,2.3,36,5001050,0,0,2],[3,3,2.4,b,0,0,-16],[2.8,2.8,1.4,b,0,0,-4],[2.8,2.8,1.4,b,0,0,4],[3.4,3.4,3,f,0,0,18],[11.4,17,10.4,u,0,0,25],[11.8,2.4,10.8,h,0,6.4,25],[11.8,2.4,10.8,h,0,-6.4,25],[12,5,5,d,0,0,25,1],[12.3,2.4,2.4,_,0,0,25,1],[9.4,1,8.4,d,0,8.7,25,1],[9.4,1,8.4,d,0,-8.7,25,1],[7,1.2,6,_,0,8.8,25,1],[7,1.2,6,_,0,-8.8,25,1],[7,7,1.4,b,0,0,30.6]]),t.motes(g,14,(y,S,M)=>{let w=t.fr(S*1.1+y/14+t.rnd(y)*.2),x=y%2?1:-1;M.x=Math.sin(y*2.4)*4,M.y=x*(8.6+w*3),M.z=26+w*13,M.s=(y%3?1.3:2.2)*(1-w)+.2,M.c=w<.35?16773296:w<.7?d:14176284})},"Mirror Jester"(n,t){let{p:e,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=t,h=3421247,f=2368558,d=12595328,_=9314400,b=15777840,m=15789284;t.eyes(14688304,16732256);for(let x of[1,-1]){let p=x>0?h:d,v=x>0?f:_;i(r,[[10,6.75,16,p,0,x*3.4,21],[1.2,1.8,1.8,x>0?d:h,5.1,x*3.6,24.6,0,.78],[1.2,1.8,1.8,x>0?d:h,5.1,x*3.6,19.4,0,.78],[10.2,1,16,v,0,x*6.5,21]])}for(let x=0;x<3;x++)e(r,1.2,1.5,1.5,b,5.6,0,25-x*3.6);wn(t,f,14.4,{buckle:b});for(let x=0;x<14;x++){let p=x*Math.PI/7,v=Math.cos(p)*7.4,A=Math.sin(p)*10.4,E=x%2?d:h;e(r,3.6,4,3.6,E,v,A,27.6),e(r,2,2,2.2,E,v*1.12,A*1.1,25),x%2===0&&e(r,1.4,1.4,1.4,b,v*1.18,A*1.14,23.4)}i(r,[[10,14,2.6,_,0,0,29.6]]);let g=[];for(let x=0;x<10;x++){let p=x*Math.PI/5+.31,v=s(r,Math.cos(p)*4.6,Math.sin(p)*6.4,13.6),A=x%2?h:d;i(v,[[3.2,3.6,3,A,0,0,-1.4],[2,2.2,2.4,A,0,0,-4],[1.2,1.2,1.2,b,0,0,-5.6]]),g.push({q:v,a:p})}u.push((x,p)=>g.forEach((v,A)=>{let E=n.flow*.3+.16+Math.sin(p*3+A)*.04;v.q.rotation.set(Math.sin(v.a)*E,-Math.cos(v.a)*E,0)})),n.clear(n.legL,n.legR),on(t,(x,p)=>{let v=p>0?h:d;i(x,[[5.6,5.2,11,v,0,0,-5.5],[1,2,2,p>0?d:h,2.6,0,-4,0,.78],[8,5.8,2.8,p>0?d:h,1.2,0,-11.8],[3,3.6,2.6,p>0?d:h,5.6,0,-10.6],[2,2.4,2.4,p>0?d:h,7,0,-8.8],[1.8,1.8,1.8,b,7.4,0,-7]])}),Ge(t,(x,p)=>{let v=p>0?h:d;t.arm(x,v,m),i(x,[[6,6,2.6,p>0?d:h,0,0,-1],[5.4,5.4,1.6,p>0?d:h,0,0,-9.8],[4.8,4.8,1,b,0,0,-11.2]])}),i(a,[[21,10.8,4.6,h,-.2,5.3,16.6],[21,10.8,4.6,d,-.2,-5.3,16.6],[16,8.6,3,h,-.4,4.2,20],[16,8.6,3,d,-.4,-4.2,20],[1.6,20,1.6,b,10,0,14.2],[5,21.4,12,f,-8.6,0,8]]);for(let x of[1,-1])i(a,[[10,1.4,10,x>0?h:d,-3.6,x*10.2,9]]);let y=[1,-1].map(x=>{let p=x>0?h:d,v=x>0?4868696:14702752,A=[],E=s(a,-.6,x*5.4,20.4,x*-.5,0,0);for(let T=0;T<7;T++){let I=9.4-T*1.05;e(E,I,I,4,T%2?v:p,0,0,1.4),A.push({q:E,r:x*(T?-.28-T*.035:-.5)}),E=s(E,0,0,3.2)}return yi(t,E,2.3,b,0,0,1.4),i(E,[[4.8,1,.8,9071128,0,0,.8]]),{s:x,ch:A}});i(a,[[3,3,3,b,10.6,0,17.4]]),u.push((x,p)=>y.forEach(v=>v.ch.forEach((A,E)=>{A.q.rotation.x=A.r+Math.sin(p*(2.2+n.flow*7)-E*.55+v.s)*(.03+n.flow*.09),A.q.rotation.y=-n.flow*.07*E+Math.sin(p*1.7-E*.4)*.02})));let S=(x,p)=>{let v=[" W     ","WWW    ","WLWW   ","WLLWW  ","WWLLWW "," WWLLWW"," WWWLLW","  WWWWW","   WWW ","    W  "];t.pix(x,v,{W:11061468,L:[16055551,1]},{k:p,d:.9})},M=[[4,26,40,1.25],[2,-26,41,1.3],[7,23,12,.9],[7,-23,12,.8],[-6,14,55,.7],[-2,-30,24,.6]].map(([x,p,v,A],E)=>{let T=s(c,x,p,v);return S(T,A),{q:T,x,y:p,z:v,i:E}});u.push((x,p)=>M.forEach(v=>{let A=n.burst,E=A*2.4,T=Math.cos(E),I=Math.sin(E),U=1-n.gather*.3*(1-A)+A*.25;v.q.position.set((v.x*T-v.y*I)*U,(v.x*I+v.y*T)*U,v.z+Math.sin(p*1.4+v.i*1.7)*2+(28-v.z)*A*.6),v.q.rotation.set(Math.sin(p*.8+v.i)*.4+v.i*.7,0,Math.sin(p*.9+v.i*1.3)*.8+E)})),t.stance([.62,-.98],[-.5,-.95]);let w=t.grip(l,{up:1,x:2.4,strike:"along",carry:[.2,.25,0],reach:18});i(w,[[1.9,1.9,5,_,0,0,-.4],[2.2,2.2,1.4,b,0,0,-3],[1.8,5,1.2,b,0,0,2.4],[1.1,2.8,9,13950184,0,0,7.4],[1.2,1.2,9,16777215,0,-.9,7.4],[1,1.8,2.6,13950184,0,-.5,13],[.9,.9,1.6,16777215,0,-.9,14.8]])},"Cyber Priest"(n,t){n.tone=[.85,.85];let{p:e,A:i,g:s,I:r,H:a,L:o,R:l,aura:c,live:u}=t,h=2895418,f=1842727,d=4079954,_=14176496,b=5959904,m=14221306;t.eyes(7332056,14745596,10506456,9105638),Hn(t,h),i(r,[[1.2,5.4,14,f,5,0,20.6],[1.5,1,14,_,5.4,3.2,20.6,1],[1.5,1,14,_,5.4,-3.2,20.6,1],[1,1,6,b,5.3,0,18,1],[10.3,.8,9,_,0,6.9,21,0],[10.3,.8,9,_,0,-6.9,21,0]]),t.pix(r,[" CCC ","C   C","C W C","C   C"," CCC "],{C:[b,1],W:[m,1]},{x:6,z:25,k:1.1,d:.9}),i(r,[[11,17,3,h,0,0,29],[11.4,17.6,.9,_,0,0,27.4,1]]),wn(t,f,14.2),i(r,[[1,4,1.4,b,5.8,0,14.2,1]]);let g=[1,-1].map(v=>{let A=s(r,0,v*4.4,13.6);return i(A,[[12,6.6,5,h,0,v*1.2,-2.2],[13,7.2,5,h,0,v*1.7,-6.6],[13.4,7.6,1,_,0,v*1.7,-9.2,1],[1.2,1,9.6,_,6.4,v*-2,-4.6,1],[.8,1,5,b,6.8,v*2.6,-5,1],[5,.8,1,b,-1,v*5.5,-5.4,1],[1,.8,3.4,b,1.6,v*5.5,-4,1]]),A});u.push((v,A)=>g.forEach((E,T)=>{let I=T?n.legR:n.legL;E.rotation.y=I.rotation.y*.45+n.flow*.12,E.rotation.x=(T?-1:1)*(.07+n.flow*.1+Math.sin(A*1.8+T)*.015)-(n.swS||0)*.25})),i(r,[[1.2,13,3,h,-5.8,0,22]]),t.pix(r,["N  N  N","N  N  N","NN N NN"," N N N "," NNNNN ","   N   ","   N   "],{N:[b,1]},{x:-6.4,z:20.6,k:1.5,d:.7,back:1}),on(t,v=>i(v,[[5.8,5.2,9,f,0,0,-5],[8.6,6.2,3,d,1.2,0,-11.4],[8.8,6.4,.9,b,1.2,0,-12.6,1],[1,6.4,.9,_,5.4,0,-10.8,1],[.8,1,5,b,3,0,-5.6,1]])),Ge(t,v=>{t.arm(v,h,2767428),t.sleeve(v,h,{w:8,e:_,g:1}),i(v,[[.8,1,6,b,2.4,0,-4,1],[4.2,4.2,.8,b,0,0,-14,1]])}),t.hood(h,_,{d:f,g:1}),i(a,[[1.2,1.2,5,b,9.7,2.4,9,1],[1.2,1.2,5,b,9.7,-2.4,9,1],[1.2,5.4,1.2,b,9.7,0,11.6,1],[1.2,1.2,3,b,9.7,0,3.4,1],[1.2,1.2,3,b,9.6,5,4.6,1],[1.2,1.2,3,b,9.6,-5,4.6,1]]),t.stance([.4,-.85],[-.5,-1.15]);let y=(v,A,E)=>{let T=A[0].length+4,I=A.length+4;t.veil(v,.4,T*E,I*E,1862248,-.3,0,0),i(v,[[.8,T*E,E,b,0,0,I*E/2,1],[.8,T*E,E,b,0,0,-I*E/2,1],[.8,E,I*E,b,0,T*E/2,0,1],[.8,E,I*E,b,0,-T*E/2,0,1]]),t.pix(v,A,{C:[b,1],W:[m,1]},{k:E,d:.8})};n.veilO=.5;let S=[[4,25,34,.95,["CC CCCC","       ","CCCC CC","       ","CC CC  ","       ","CCCCCC "]],[4,-25,40,1,["CWC  CC","CCC C  ","     CC","CC CCC ","C C    ","CCC CCC","  C  C "]]].map(([v,A,E,T,I],U)=>{let L=s(c,v,A,E,0,0,U?.35:-.35);return y(L,I,T),{q:L,z:E,i:U}}),M=[[6,23,52,["CCC","C C","C C","C C","CCC"]],[6,18,54,[" C ","CC "," C "," C ","CCC"]],[6,-20,56,[" C ","CC "," C "," C ","CCC"]],[6,24,14,["CCC","C C","C C","C C","CCC"]],[6,-24,18,[" C ","CC "," C "," C ","CCC"]]].map(([v,A,E,T],I)=>{let U=s(c,v,A,E);return t.pix(U,T,{C:[3850424,1]},{k:.9,d:.7}),{q:U,z:E,i:I}}),w=t.grip(l,{up:1,strike:"keep",x:2,z:-15}),x=s(w,0,0,10);i(x,[[2,3.4,10,m,0,0,0,1],[2,10,3.4,m,0,0,0,1],[1.4,4.6,11.2,b,0,0,0,1],[1.4,11.2,4.6,b,0,0,0,1]]);let p=s(x,0,0,0);for(let v=0;v<12;v++){let A=v*Math.PI/6;e(p,1,2.2,.9,v%3?b:_,0,Math.cos(A)*8.6,Math.sin(A)*8.6,1,A+Math.PI/2)}u.push((v,A)=>{let E=n.burst,T=v.act==="cast"||v.anim==="cast"?1:0;n.heal=(n.heal||0)+(T-(n.heal||0))*.12,x.position.set(E*26,0,10+Math.sin(A*2)*1-E*9),x.scale.setScalar(1+n.gather*.25+E*.5+n.heal*.5),x.rotation.z=Math.sin(A*.9)*.5*(1-E),p.rotation.x=A*(1.2+n.gather*4),S.forEach(I=>{I.q.position.z=I.z+Math.sin(A*1.3+I.i*2)*1.6,I.q.scale.setScalar(1+n.heal*.35)}),M.forEach(I=>{I.q.position.z=I.z+t.fr(A*.25+I.i*.3)*9,I.q.visible=t.fr(A*1.7+I.i*.37)>.16})})}},zd={torso:Hn,mantle:as,belt:wn,boots:Pl,legs:on,arms:Ge,disc:Dl,ball:yi,shardAt:Ma,GOLD:14263872,STEEL:10134190,LEATH:6965806,LEATD:4862494};var{torso:Dn,mantle:br,belt:Nl,boots:Wn,legs:Xn,arms:Ve,disc:Ph,ball:Ul,GOLD:jt,STEEL:si,LEATD:vn}=zd,ba=2763828,Ix=3948360,zs=9067058,Fl=6044192,Lx=15657696,os=(n,t,e,i={})=>{let{p:s,A:r,g:a,I:o,live:l,M:c}=n,u=i.len||11,h=i.ow||4.4,f=i.btn===void 0?e:i.btn,d=i.tail||0;s(o,10.4,14,16.4,t,0,0,21),i.under!==void 0&&s(o,1,h,14.4,i.under,5.25,0,21.4);for(let m of[1,-1])r(o,[[1.3,2,10,e,5.7,m*(h/2+.8),24.2],[1.2,1.2,1.2,f,5.8,m*(h/2+2.6),20.6],[1.2,1.2,1.2,f,5.8,m*(h/2+2.6),17.4]]);i.collar!==!1&&r(o,[[4,15,3.4,t,-3.6,0,29.8],[1,15.2,3.4,e,-5.5,0,29.8]]);let _=[1,-1].map(m=>{let g=a(o,0,m*3.9,13.4);return r(g,[[11,6.4,u,t,0,m*1.25,-u/2],[11.1,6.6,1.1,e,0,m*1.25,-u+.5],[1,1.2,u,e,5.55,m*-1.1,-u/2]]),g}),b=a(o,-5.2,0,13.4);r(b,[[1.4,13.4,u+d,t,0,0,-(u+d)/2],[1.5,13.6,1.1,e,-.05,0,-u-d+.5],[1.5,.8,(u+d)*.8,e,-.1,0,-(u+d)*.4]]),l.push((m,g)=>{_.forEach((y,S)=>{let M=S?c.legR:c.legL;y.rotation.y=M.rotation.y*.5+c.flow*.12,y.rotation.x=(S?-1:1)*(.04+c.flow*.07)-(c.swS||0)*.2}),b.rotation.y=c.flow*.42+Math.sin(g*1.8)*.02,b.rotation.x=-(c.swS||0)*.3})},vi=(n,t,e,i={})=>Xn(n,s=>{n.A(s,[[5.9,5.4,9.4,t,0,0,-5],[6,5.5,1,i.d===void 0?t:i.d,0,0,-9.6]]),e!==void 0&&n.A(s,[[8.2,6,2.8,e,1.2,0,-11.6],[8.4,6.2,.8,i.sole===void 0?1381391:i.sole,1.2,0,-12.7]])}),kd=(n,t,e,i)=>{let{g:s,A:r,H:a,live:o,M:l}=n,c=s(a,-9.3,0,e);r(c,[[2,3,3,t,0,0,0]]);let u=[1,-1].map(h=>{let f=s(c,-.6,h*1.2,-.6);return r(f,[[1,2.2,6,t,0,0,-3]]),i!==void 0&&r(f,[[1.1,.6,.6,i,0,0,-2]]),f});o.push((h,f)=>{u.forEach((d,_)=>{d.rotation.y=.5+l.flow*.6+Math.sin(f*3+_)*.1,d.rotation.x=(_?-1:1)*.25-(l.swS||0)*.35})})},Dh={Detective(n,t){let{A:e,g:i,I:s,H:r,L:a,R:o}=t,l=10123848,c=7230768,u=7034176,h=3023898,f=1578e4;os(t,l,c,{under:3420206,ow:5,len:8.6,btn:4864548}),e(s,[[1.1,2.4,6,15262420,5.5,0,25.6],[1.3,1.3,7,2764346,5.8,0,23.4],[1.4,1.8,1.4,2764346,5.9,0,26.8],[10.8,14.4,1.8,c,0,0,15]]);for(let m of[1,-1])e(s,[[2,5,1.6,c,1,m*7.4,27.6]]);vi(t,3814962,1841688),Ve(t,m=>{t.arm(m,l,f),e(m,[[5.2,5.2,1.8,c,0,0,-10.2]])});let d=i(r,-.8,0,15.2,0,-.08,0);e(d,[[25,25,1.4,u,0,0,0],[24,1.4,1.4,5916210,0,12.2,.2],[24,1.4,1.4,5916210,0,-12.2,.2],[15.6,15.6,7.6,u,-.6,0,4.2],[16,16,2.2,h,-.6,0,1.6],[4,16,1.4,5916210,1.6,0,8.6],[3,7,1,5916210,-4.6,0,8.4]]);let _=i(a,2.4,0,-15.2);e(_,[[1.2,4.4,6,3811866,0,0,-.6],[1,3.6,4,jt,.5,0,.2],[1.2,1.8,1.8,16770688,.7,0,.6,1]]),t.stance([.2,-.8],[-.15,-1.02]);let b=t.grip(o,{strike:"blade",x:2,z:-14.6,carry:[0,.15,0]});e(b,[[2.4,2,9,ba,.9,0,-4.4],[4.2,2.2,2.8,Ix,-1.4,0,.2],[1.6,2.2,2.4,ba,-.2,0,-1.6],[2,2.2,1.6,6965806,-1.5,0,1.8],[1,1,1,9080728,1.9,0,-8.4]])},Vigilante(n,t){let{p:e,A:i,I:s,R:r}=t,a=2763830,o=1842468,l=3422020,c=3814182;t.eyes(15657696),Dn(t,a),i(s,[[1,8.4,4.4,l,5.3,0,17],[1.1,.8,13,o,5.5,0,22],[1.2,1.8,17,c,5.7,0,22,0,.62],[1.2,1.8,17,c,5.8,0,22,0,-.62],[1.6,2.6,2.6,9080728,6.2,0,22.8]]),Nl(t,2762272,14.6,{buckle:6974064});for(let h of[1,-1])i(s,[[3.4,3.4,3.6,3815988,4.6,h*5,12.6],[3.6,3.6,1,2763302,4.6,h*5,14.2]]);vi(t,2303279),Xn(t,h=>i(h,[[1.8,5.2,3.6,3816518,3.2,0,-6],[2,4,1,4869206,3.4,0,-4.6]])),Wn(t,1710624,1052692,{h:5.4}),Ve(t,h=>{t.arm(h,a,1381918),i(h,[[5.2,5.2,3,1381918,0,0,-11],[1.2,3,1.2,14857354,2.5,0,-14.8]])}),t.hood(2105900,2895416,{d:1579295}),t.stance([.3,-.9],[-.3,-.9]);let u=t.grip(r,{strike:"blade",x:1.6,z:-14.2,carry:[0,.2,0]});i(u,[[2,2,5,3816516,0,0,-1.6],[1.4,1.4,7,si,0,0,-7.4],[1.4,1.4,4,si,0,1.6,-12.2],[1.4,3.8,1.4,si,0,2.6,-13.8],[1.4,1.4,3.4,si,0,3.8,-12.2],[1.2,1.2,1.6,13685980,0,3.8,-10],[1.4,1.4,4,si,0,-1.6,-12.2],[1.4,3.8,1.4,si,0,-2.6,-13.8],[1.4,1.4,3.4,si,0,-3.8,-12.2]]);for(let h=0;h<5;h++)e(s,4.6,1.2,1.2,9075290,-2+h*.2,7.8,12+h*1.1,0,0,.3*h)},Guardian(n,t){n.ownHead=1,n.ownOff=1;let{p:e,A:i,I:s,H:r,L:a,R:o}=t,l=3816520,c=4737624,u=3027e3,h=5263966;Dn(t,l),i(s,[[1.6,12.4,10,c,5.4,0,23.8],[1.8,1.6,8,jt,6.2,0,23.6],[1.8,6,1.6,jt,6.2,0,25.2],[1.7,12.8,.8,jt,5.5,0,28.6],[1.6,13,9,c,-5.3,0,24]]);for(let _=0;_<3;_++)e(s,11,14.8,1.8,_%2?3421759:4474452,0,0,17.6-_*1.9);Nl(t,2761760,14,{buckle:jt});for(let _ of[1,-1])i(s,[[10.8,6.6,4.4,l,0,_*3.6,11.4],[11,6.8,.8,jt,0,_*3.6,9.4]]);Xn(t,_=>i(_,[[6.6,6,6,l,.2,0,-3],[2,5.6,3,h,3,0,-6],[1.4,3,2,jt,3.8,0,-6],[6.8,6.2,4,c,.2,0,-9.2]])),Wn(t,l,jt),Ve(t,_=>{t.arm(_,u,l,{w:5}),i(_,[[9,9,5,c,0,0,.4],[9.6,9.6,1.2,jt,0,0,-2.2],[7,7,2,h,0,0,3],[5.8,5.8,5,c,0,0,-9],[6,6,.8,jt,0,0,-6.6],[4.8,4.8,3.4,l,0,0,-13.4]])}),i(r,[[16,17,15,l,0,0,7.8],[14,15,3,c,-.4,0,16.6],[1.2,15.4,13,c,8.2,0,7.4],[1.4,11,1.8,657934,8.7,0,9.6],[1.4,2.4,6.4,657934,8.7,0,5.8],[1.5,12.6,.8,jt,8.8,0,11],[1.5,.8,6.6,jt,8.8,1.6,5.8],[1.5,.8,6.6,jt,8.8,-1.6,5.8],[16,1.6,2.6,jt,-.6,0,18.2],[16.4,17.4,1,jt,0,0,.6],[1,1.6,1,16767088,8.95,2.6,9.6,1],[1,1.6,1,16767088,8.95,-2.6,9.6,1]]);for(let _ of[1,-1])i(r,[[6,1.4,9,h,4,_*8.6,5.4],[1,1,1,jt,7.2,_*9.4,8]]);t.stance([.3,-.75],[-.15,-1.05]);let f=t.grip(a,{up:1,x:4.6,y:2.4,z:-9,strike:"keep"});i(f,[[2,15.6,10,l,0,0,3],[2,13.2,5,l,0,0,-4.4],[2,9.4,4,l,0,0,-8.8],[2,5,3,l,0,0,-12],[2,1.8,2,l,0,0,-14.2],[2.1,16.4,1.2,jt,0,0,8.4],[2.1,1.2,11.6,jt,0,7.9,1.6],[2.1,1.2,11.6,jt,0,-7.9,1.6],[2.1,1.2,5,jt,0,5.6,-6.4],[2.1,1.2,5,jt,0,-5.6,-6.4],[2.1,1.2,4,jt,0,3.2,-10.6],[2.1,1.2,4,jt,0,-3.2,-10.6],[2.2,1.6,19,jt,.1,0,-2],[2.2,10.4,1.6,jt,.1,0,3.4],[1,2.4,2.4,16773280,1.2,0,3.4,1]]);let d=t.grip(o,{strike:"blade",x:1.4,z:-14.2,carry:[0,.25,0]});i(d,[[1.8,1.8,4,4861984,0,0,.4],[2.4,2.4,1.6,jt,0,0,2.8],[2.4,7,1.6,jt,0,0,-2.2],[2.6,1.2,17,16310416,0,0,-11.6,1],[1,1.4,17,16774336,0,0,-11.6,1],[1.6,.8,2,16775384,0,0,-20.8,1]])},Ranger(n,t){let{A:e,I:i,R:s}=t,r=4869700,a=3103280,o=2378278,l=3828282,c=6965802;Dn(t,5917236),e(i,[[1,4,12,r,5.2,0,21.2],[1.2,1.8,17,vn,5.7,0,22,0,.65],[1.4,2.4,2.4,9080728,6.2,-1.8,24.4]]),Nl(t,vn,14.6,{buckle:10127978}),e(i,[[3,3.4,3.4,c,4.6,5,12.6],[3,3,3,c,4.6,-5.2,12.6]]),vi(t,4474943),Wn(t,c,vn,{h:6}),Ve(t,h=>{t.arm(h,r,4863008),e(h,[[5.4,5.4,5,c,0,0,-10],[5.6,5.6,.8,vn,0,0,-7.6]])}),br(t,a,o,{w:19,q:12.6,rag:1.2}),t.hood(a,l,{d:o}),t.cape(i,{x:-6.4,z:27,len:22,w:17,w2:22,c:a,c2:2773545,lin:1980960,n:5,wrap:3.4,rag:1.4}),e(i,[[3.6,4.4,13,c,-10.2,3,25,0,-.35],[3.8,4.6,1,vn,-10.2,5.2,30.8,0,-.35]]);for(let h=0;h<4;h++)e(i,[[1,1,5,14209208,-10.2,4.4+h*1.2,34+h*.2,0,-.35],[1.2,1.4,2,h%2?13122090:Lx,-10.2,5.2+h*1.2,36.2+h*.2,0,-.35]]);t.stance([.25,-.9],[-.12,-.95]);let u=t.grip(s,{up:1,x:2,z:-14,strike:"keep"});e(u,[[1.8,1.8,4.4,vn,0,0,0],[1.4,1.6,6,zs,.8,0,4.8],[1.4,1.6,6,zs,-.2,0,10.4],[1.2,1.4,4,Fl,-1.6,0,14.4],[1.4,1.6,6,zs,.8,0,-4.8],[1.4,1.6,6,zs,-.2,0,-10.4],[1.2,1.4,4,Fl,-1.6,0,-14.4],[.4,.4,31,15261904,-2.6,0,0]])},Inventor(n,t){let{A:e,I:i,L:s,R:r}=t,a=6965802,o=5125152,l=9081500,c=5923436,u=13136938,h=3852378;os(t,a,o,{under:8030832,ow:4.6,len:10}),e(i,[[1.1,4,1.2,5925456,5.6,0,26],[10.8,14.4,1.8,3811866,0,0,14.8],[1.2,2.4,2,12106948,5.9,0,14.8]]),vi(t,2898522,3811866),t.arm(r,a,1578e4),e(r,[[5.2,5.2,1.6,o,0,0,-10]]),t.arm(s,l,c,{w:4.8}),e(s,[[6,6,4,c,0,0,-.4],[5,5,2,3817028,0,0,-6.4],[1,1.2,9,u,2.8,0,-6],[1.2,1.2,1.2,h,2.8,0,-6.4,1],[4.6,4.6,3.6,10134188,0,0,-12.8],[1.4,1.2,3.4,10134188,2,1.6,-15.6],[1.4,1.2,3.4,10134188,2,-1.6,-15.6],[1.4,1.2,2.8,10134188,-1.2,0,-15.2]]),e(i,[[5,12,12,5917242,-8,0,23],[4,4,13,10134188,-11.2,3.4,24],[4,4,13,10134188,-11.2,-3.4,24],[4.4,4.4,1,u,-11.2,3.4,30.4],[4.4,4.4,1,u,-11.2,-3.4,30.4],[4.4,4.4,1,u,-11.2,3.4,18],[4.4,4.4,1,u,-11.2,-3.4,18],[1.4,1.4,3,c,-11.2,3.4,32],[1.4,1.4,3,c,-11.2,-3.4,32],[1.6,1.6,7,u,-7,7.2,30.4,0,0,.6],[1.6,6,1.6,u,-3,8.4,33],[1.2,1.2,1.2,h,-11.2,0,27,1]]),t.motes(i,4,(d,_,b)=>{let m=t.fr(_*.5+d/4);b.x=-11.2,b.y=(d%2?3.4:-3.4)+Math.sin(_+d)*.8,b.z=34+m*7,b.s=1.6*(1-m)+.2,b.c=13159632}),t.stance([.18,-.95],[-.15,-1]);let f=t.grip(r,{strike:"blade",x:2,z:-14.4,carry:[0,.15,0]});e(f,[[4,2.4,3,8014378,-1.8,0,-.2],[3.4,3,6.4,10134188,.8,0,-3.6],[4.6,4.6,1.4,u,.8,0,-5],[4.6,4.6,1.4,u,.8,0,-7.2],[2,2,4,c,.8,0,-9.4],[2.8,2.8,1.4,h,.8,0,-11.6,1],[1.2,1.2,3,h,2.6,0,-4,1]])},Firefighter(n,t){let{A:e,g:i,I:s,H:r,R:a}=t,o=3025444,l=15259722,c=12633288,u=1842208;Dn(t,o),e(s,[[10.6,14.2,5,o,0,0,11.6],[10.8,14.3,2.2,l,0,0,24.6],[10.9,14.4,.8,c,0,0,24.6],[10.8,14.3,2.2,l,0,0,16.6],[10.9,14.4,.8,c,0,0,16.6],[10.8,14.3,2,l,0,0,10.4],[1,1.6,14,l,5.4,4,21],[1,1.6,14,l,5.4,-4,21],[1,.9,14,9077880,5.5,0,20],[4,14.4,3.4,o,-.6,0,29.8]]);for(let d of[1,-1])e(s,[[12,1.6,1.2,2762274,0,d*4.4,29.8],[1.4,2,4,2762274,5.6,d*4.4,26.6]]);e(s,[[5,6.4,14,12103840,-8.8,0,24],[5.2,6.6,1.2,9077880,-8.8,0,30.2],[2.4,2.4,2,6972504,-8.8,0,32],[1,9,1.4,2762274,-6.4,0,27.6],[1,9,1.4,2762274,-6.4,0,19.6]]),Xn(t,d=>e(d,[[6,5.4,9.4,o,0,0,-5],[6.1,5.5,1.8,l,0,0,-7.4],[6.2,5.6,.6,c,0,0,-7.4]])),Wn(t,u,15251498,{h:5}),Ve(t,d=>{t.arm(d,o,u),e(d,[[5.2,5.2,2,l,0,0,-8],[5.3,5.3,.7,c,0,0,-8],[5,5,3.6,u,0,0,-12.8]])});let h=i(r,0,0,13.2);e(h,[[18,17,6,u,-.6,0,2.6],[13.4,12.6,3,u,-.8,0,6.6],[20,18,1.4,u,-1,0,-.2],[9,18.6,1.4,u,-10.4,0,-1.4,0,0,-.15],[15,1.8,1.8,3421242,-.6,0,8.6],[18.2,17.2,1,13146666,-.6,0,.9],[1.6,6.4,7.4,13117480,9,0,3.4],[1.8,4.2,4.8,jt,9.2,0,3.6],[1.9,2.2,2.6,13117480,9.3,0,3.8]]),t.stance([.25,-.92],[-.2,-.95]);let f=t.grip(a,{strike:"blade",x:1.4,z:-14,carry:[0,.1,0]});e(f,[[1.9,1.9,19,11542560,0,0,-7.4],[2.2,2.2,2,2763312,0,0,1.2],[6.6,1.6,7.6,si,3.3,0,-16.6],[1.2,1.8,7.8,14739182,6.8,0,-16.6],[2.8,2,3,3816e3,-1.6,0,-16.6],[1.4,1.6,2,si,-3.6,0,-16.6]])},Gunslinger(n,t){n.ownOff=1;let{p:e,A:i,I:s,L:r,R:a}=t,o=3814448,l=2761760,c=5917246,u=13145642;os(t,o,l,{under:c,ow:6,len:11.4,btn:u});for(let d of[-1,1])for(let _=0;_<5;_++)e(s,1.2,2.2,2.2,3810840,5.7,d*(3.6-_*1.8),25.6-_*2.4),e(s,1.3,1,1.2,u,6.2,d*(3.6-_*1.8),25.6-_*2.4);i(s,[[11,14.6,2.2,4862496,0,0,14.4],[1.2,3.4,2.6,u,5.8,0,14.4],[3,3,7,3810840,1,-7.6,11.6]]),vi(t,3814448),Wn(t,2760730,1380364,{h:6}),Ve(t,d=>{t.arm(d,o,14857354),i(d,[[5.4,5.4,2,l,0,0,-10.4],[4.6,4.6,2.6,2760730,0,0,-12.4]])}),kd(t,8010416,10),t.stance([.2,-.95],[-.25,-1]);let h=d=>i(d,[[2.6,2.2,6,zs,-.8,0,3],[3,2.4,4,ba,0,0,-1],[1.5,1.3,14,ba,.7,.72,-10],[1.5,1.3,14,ba,.7,-.72,-10],[2,2.8,4,zs,-.6,0,-6],[2,2.9,1,9080728,.6,0,-16.4],[1.4,1.4,1.6,u,-.6,0,-2.8]]);h(t.grip(a,{strike:"blade",x:2,z:-13.4,carry:[-.3,-1.25,0],reach:18}));let f=t.grip(r,{strike:"blade",x:2,z:-13.4,carry:[.3,-1.25,0]});h(f),n.offOwn=f},Prodigy(n,t){let{A:e,I:i,R:s}=t,r=3810376,a=3021882;Dn(t,5910672);for(let c of[1,-1])e(i,[[10.4,4.6,16.4,r,0,c*4.9,21],[1.1,.6,6,15262940,5.6,c*2.2,24.6]]);e(i,[[1.4,14,16.4,r,-5.2,0,21],[10.6,14.2,1.6,a,0,0,13.4],[5,13,4.6,r,-5.6,0,29.6],[3,10,3,a,-7.8,0,27.2],[1.1,5,4,6963368,5.4,0,23]]),vi(t,2765384,void 0,{d:2239036}),Xn(t,c=>e(c,[[8.4,6.2,2.8,15262940,1.2,0,-11.6],[8.6,6.4,1,13117496,1.2,0,-12.6],[4,6.4,1.6,13117496,2.6,0,-10.6],[1.2,6.4,1,2763312,5.4,0,-11.4]])),Ve(t,c=>{t.arm(c,r,1578e4),e(c,[[5,5,1.6,a,0,0,-10.4]])}),kd(t,4860538,11.4,15657696),t.stance([.18,-.9],[-.45,-1.75]);let l=t.grip(s,{up:1,x:1.4,z:-14,carry:[.75,-.55,0]});e(l,[[1.6,1.6,6,Fl,0,0,1],[2.2,2.2,1,Fl,0,0,-2.2],[1.8,1.8,3,2763312,0,0,-.4],[2.6,2.6,9,13146720,0,0,8.4],[3.2,3.2,7,14199408,0,0,14.6],[3,3,1,12094032,0,0,18.4]])},Sage(n,t){let{A:e,I:i,H:s,R:r}=t,a=2763308,o=1842206,l=8014368,c=10506456;os(t,a,o,{under:l,ow:5.2,len:14}),e(i,[[1.2,3.2,2.6,15262936,5.7,0,27.4],[1.3,1.8,2.6,3811914,6,0,26],[1.2,1,1,jt,5.9,0,22.6],[1.2,1,1,jt,5.9,0,20.4],[1.2,1,1,jt,5.9,0,18.2],[1,.5,4,jt,5.85,1.6,20,0,.5]]),vi(t,2763300,1841688),Ve(t,h=>{t.arm(h,a,1578e4),e(h,[[5.2,5.2,1.8,o,0,0,-10.2],[4.6,4.6,.8,15262936,0,0,-11.6]])}),e(s,[[1.4,6.4,1.6,12632252,10.3,0,3.6],[1.4,1.6,2,12632252,10.1,3.6,2.8],[1.4,1.6,2,12632252,10.1,-3.6,2.8]]),t.stance([.15,-.95],[-.05,-1.5]);let u=t.grip(r,{up:1,x:3,z:-14.6,strike:"keep",carry:[0,-.25,0]});e(u,[[5.6,4.6,.9,5911576,0,2.4,0,0,-.28],[5.6,4.6,.9,5911576,0,-2.4,0,0,.28],[5.2,4.2,.8,15260864,0,2.2,.7,0,-.28],[5.2,4.2,.8,15260864,0,-2.2,.7,0,.28],[5.8,1.2,1.4,3809296,0,0,-.2],[1,1,.4,c,0,1.8,1.3,1],[1,1,.4,c,0,-2,1.3,1]]),t.motes(u,9,(h,f,d)=>{let _=t.fr(f*.7+h/9),b=h*2.4+f;d.x=Math.cos(b)*1.6*(1+_),d.y=Math.sin(b)*2.4*(1+_),d.z=1.6+_*12,d.s=1.6*(1-_)+.3,d.c=_<.3?15255807:h%2?c:8007872})},Patriot(n,t){n.ownHead=1;let{p:e,A:i,g:s,I:r,H:a,L:o,R:l,live:c}=t,u=3102152,h=4880616,f=2376606,d=14166570,_=12066346,b=15790320,m=13159638,g=7334143,y=923170;Dn(t,u),i(r,[[1.8,13,9.6,m,5.4,0,24.2],[1.6,12.6,9.6,m,-5.4,0,24.2],[1.2,5,4.6,15001840,5.3,0,17.6],[1.2,1.6,4.6,f,5.35,3.4,17.6],[1.2,1.6,4.6,f,5.35,-3.4,17.6],[10.8,14.4,2,15264496,0,0,14.6],[1.2,3.4,2.6,m,5.9,0,14.6],[1.3,1.6,1.4,g,6.1,0,14.6,1]]),t.pix(r,["R         R","RR       RR"," RRR   RRR ","  RRRRRRR  ","    RRR    ","     R     "],{R:d},{x:6.4,z:24.6,k:.85,d:1}),i(r,[[11.6,15.6,2.6,d,0,0,28.8],[1.4,6,3.2,d,6,0,27],[1.5,2.4,2.4,_,6.3,0,26.6]]);let S=s(r,-5.8,4,28.4);i(S,[[1.2,3.2,9,d,0,0,-4.5],[1.3,3.4,1.2,_,0,0,-8.6]]),c.push((w,x)=>{S.rotation.y=.7+n.flow*.8+Math.sin(x*4)*.14,S.rotation.x=-.35+Math.sin(x*2.6)*.08-(n.swS||0)*.45}),t.cape(r,{x:-6.6,z:27.4,len:21,w:16,w2:21,c:d,c2:12854308,lin:9049120,n:5,wrap:2.6}),Xn(t,w=>i(w,[[5.9,5.4,6,u,0,0,-3.2],[2.2,5.8,3.4,b,3,0,-6.2],[1.4,3,1.6,d,4.2,0,-6.2],[6.2,5.8,4.4,d,.2,0,-9.4],[1.4,5.9,4,b,3.2,0,-9.8]])),Wn(t,b,d,{h:3.6}),Ve(t,w=>{t.arm(w,m,b,{w:4.6}),i(w,[[8.6,8.6,4.6,u,0,0,.8],[8.8,8.8,1.2,b,0,0,-1.8],[8,8.4,1.4,h,-.2,0,-3],[7.2,8,1.2,b,-.4,0,-4.2],[6.4,7.4,1.2,u,-.6,0,-5.2],[5.6,5.6,4.6,u,0,0,-9.6],[5.8,5.8,.8,d,0,0,-7.4]])}),i(l,[[5.6,5.6,4.2,d,0,0,-13.4],[5.8,5.8,1,_,0,0,-11.2],[1.2,4.4,1.4,g,2.95,0,-14.4,1]]),i(o,[[5.2,5.2,3.6,b,0,0,-13.4]]),Ph(t,o,3.2,1,m,2.6,0,-10.4),Ul(t,o,2.2,g,3.2,0,-10.4,1),i(a,[[16,17,14,u,-.2,0,8.2],[13,15,3,u,-.6,0,16.4],[10,12,1.6,h,-1,0,18.2],[1.2,15.4,7.4,y,8.2,0,9.2],[1.4,15,4.6,m,8.2,0,3.2],[1.5,1,3.2,6975616,8.95,2.2,3],[1.5,1,3.2,6975616,8.95,0,3],[1.5,1,3.2,6975616,8.95,-2.2,3],[1.4,15.6,1.2,d,8.4,0,13.4],[1.4,1.2,7,d,8.4,7.6,9.6],[1.4,1.2,7,d,8.4,-7.6,9.6],[1.6,2.4,4.4,d,8.2,0,15.6],[13,2.4,1,d,-1.2,0,19.4],[16.4,17.4,1,f,-.2,0,1.4]]),t.pix(a,["CC         CC"," CCC     CCC ","  CCCC CCCC  ","    CCCCC    ","      C      "],{C:[g,1]},{x:8.95,z:9.6,k:.9,d:.8});for(let w of[1,-1]){i(a,[[3,1.2,3,m,1.6,w*8.9,7.4],[2,1.4,2,g,1.6,w*9.3,7.4,1]]);let x=s(a,-2,w*8.4,10.4,0,-.28,0);[[13,b],[14.6,h],[12.4,u],[10,b],[7.6,h]].forEach(([p,v],A)=>{let E=s(x,-A*1.4,0,0,-w*(.08+A*.17),0,0);i(E,[[1.8,3.2,p,v,0,0,p/2],[1.9,2,2.4,A%2?b:h,0,w*.5,p-.6]])}),i(x,[[3.4,3.4,3.4,d,-1.8,w*.6,1]])}t.stance([.35,-.55],[-.25,-1.3]);let M=t.grip(l,{x:1,z:-14,strike:"keep"});t.motes(M,8,(w,x,p)=>{let v=x*9+w*.8,A=t.fr(x*1.4+w/8);p.x=Math.cos(v)*(3.4+A*1.6),p.y=Math.sin(v)*(3.4+A*1.6),p.z=-1+A*4,p.s=1.2*(1-A)+.3,p.c=w%3?g:15268863})},Phantom(n,t){let{A:e,I:i,R:s,aura:r}=t,a=2775624,o=2050618,l=3500630,c=7332e3;t.eyes(7332e3,10485744),n.clear(n.legL,n.legR),Dn(t,a),br(t,a,o,{w:21,rag:2.6}),t.robe({c:a,d:o,e:l,z:15.4,len:15,a:[11,15],b:[15,21],n:3,rag:3.6,f:o,fw:3.4}),e(i,[[1,1.2,13,c,5.4,0,21,1]]),t.hood(2775624,3832418,{d:o}),Ve(t,h=>{t.arm(h,a,c),t.sleeve(h,a,{w:7.6,e:l,in:663576}),e(h,[[4,4,3.4,c,0,0,-13.6,1]])}),t.motes(r,16,(h,f,d)=>{let _=t.fr(f*.35+h/16),b=h*2.4+f*.9+_*3;d.x=Math.cos(b)*(8+_*6),d.y=Math.sin(b)*(9+_*6),d.z=4+_*34,d.s=(2.6-_*2)*(h%3?1:1.4),d.c=_<.25?12582888:h%2?c:3844216}),t.stance([.3,-.7],[-.3,-.7]);let u=t.grip(s,{x:2,z:-16.4,strike:"keep"});Ul(t,u,2.2,10485744,0,0,0,1),t.motes(u,6,(h,f,d)=>{let _=f*4+h;d.x=Math.cos(_)*3.4,d.y=Math.sin(_)*3.4,d.z=Math.sin(f*3+h)*2,d.s=1,d.c=c})},Pyromancer(n,t){let{p:e,A:i,g:s,I:r,L:a,R:o}=t,l=3811876,c=2760218,u=4863534,h=14250026,f=6957596;t.eyes(16747050,16760928),Dn(t,l),i(r,[[1,1.2,13,h,5.3,2,21],[1,1.2,13,h,5.3,-2,21]]),br(t,f,4857364,{w:20}),t.robe({c:l,d:c,e:u,z:15,len:11.5,a:[11.4,15],b:[15,20],n:2,rag:2,f:c,fw:3.6,fe:h}),i(r,[[11,14.6,2.4,9054746,0,0,15.6]]);let d=s(r,4,4.6,14.4);i(d,[[1,2,6,9054746,0,0,-3],[1,1.6,1.4,h,0,0,-6.4]]),Xn(t,m=>i(m,[[5.8,5.2,5,c,0,0,-6]])),Wn(t,vn,2759184),t.hood(f,9058852,{d:4857364}),Ve(t,m=>{t.arm(m,l,2759188),t.sleeve(m,l,{w:7,e:h})});let _={n:22,r:3.4,h:16,s:3.6,cols:[16773280,16762968,16747056,16734748,12593680]};t.flame(a,2,0,-15.6,_),t.stance([.4,-.55],[-.4,-.55]);let b=t.grip(o,{x:2,z:-15.6,strike:"keep"});t.flame(b,0,0,0,_),e(b,2.4,2.4,2.4,16769152,0,0,.6,1)},Chronomancer(n,t){let{A:e,g:i,I:s,R:r,live:a,aura:o}=t,l=2105900,c=1381918,u=6965802,h=7329535;os(t,l,c,{under:u,ow:5.4,len:13}),e(s,[[1.2,3,2.4,15262936,5.7,0,27.4],[1.3,1.6,4,3832504,6,0,25.6],[1,.6,5,jt,5.85,1.2,19.6,0,.6],[1.2,1,1,jt,5.9,0,22.4],[1.2,1,1,jt,5.9,0,19.6]]),vi(t,l,1841688),Ve(t,_=>{t.arm(_,l,1578e4),e(_,[[5.2,5.2,1.8,c,0,0,-10.2]])});let f=i(o,-10,0,25);for(let _=0;_<36;_++){let b=_/36*Math.PI*2;t.veil(f,.8,_%3?1.6:2.6,_%3?1.6:2.6,_%3?3844320:h,0,Math.cos(b)*19,Math.sin(b)*19)}for(let _=0;_<12;_++){let b=_/12*Math.PI*2;t.veil(f,.8,1.4,3.4,12579071,0,Math.cos(b)*15.6,Math.sin(b)*15.6,b,0,0)}t.veil(f,.8,1.2,11,h,.2,0,4.6),t.veil(f,.8,1.2,8,h,.2,3,-1,1.2,0,0),a.push((_,b)=>{f.rotation.x=b*.25}),t.stance([.2,-.9],[-.12,-1.25]);let d=t.grip(r,{up:1,x:2.6,z:-15.6,strike:"keep"});Ph(t,d,3.8,1.4,jt,0,0,0),Ph(t,d,3.1,1.6,15268095,.2,0,0,1),e(d,[[1.7,.5,2.6,c,.6,0,1.1],[1.7,1.8,.5,c,.6,.8,0],[1.6,1.6,1.6,jt,0,0,4.4],[2.2,.8,.8,jt,0,0,5.6]]),t.motes(d,6,(_,b,m)=>{let g=t.fr(b*.6+_/6),y=_*1.05+b*1.3;m.x=.4,m.y=Math.cos(y)*(4.6+g*3),m.z=Math.sin(y)*(4.6+g*3),m.s=1.2*(1-g)+.2,m.c=h})},Beastmaster(n,t){let{p:e,A:i,I:s,H:r,R:a}=t,o=12882024,l=6965806,c=9077880,u=6972504,h=5913120;Dn(t,l),i(s,[[1.2,1.8,17,vn,5.6,0,22,0,.6],[1.2,1.8,17,vn,5.7,0,22,0,-.6],[1.6,2.4,2.4,10129536,6.2,0,22.4],[1,6,6,o,5.1,0,26.6]]),Nl(t,vn,14.6,{buckle:10127978}),i(s,[[3,3.4,3.4,l,4.6,5,12.6],[10.8,14.4,4,5913120,0,0,11.6]]),br(t,c,u,{w:21,q:13,rag:2.4});for(let d=0;d<6;d++)e(s,3,3,2.4,d%2?c:10130568,-3+d*5%7-3,-8+d*3.2,30);Xn(t,d=>i(d,[[5.9,5.4,9,4868676,0,0,-5],[6.2,5.8,1,vn,0,0,-3.4],[6.2,5.8,1,vn,0,0,-6.6]])),Wn(t,6965802,c,{h:6}),Ve(t,d=>{t.arm(d,o,o,{w:4.8}),i(d,[[5.6,5.6,4.6,l,0,0,-10.2],[5.8,5.8,.8,vn,0,0,-8]])}),i(r,[[3,11,6,h,8.4,0,1.4],[2.4,8,3.4,h,8.8,0,-1.6],[1.6,4,2,h,9.4,0,-3.4],[1.4,5,1.4,h,9.6,0,4.6]]),t.stance([.3,-.95],[-.2,-1.1]);let f=t.grip(a,{up:1,x:1.2,z:-14,carry:[.35,-.2,0],reach:26});i(f,[[1.6,1.6,36,zs,0,0,4],[2,2,2.4,vn,0,0,20.6],[1.4,3.6,6,si,0,0,24.6],[1.2,2.4,3,si,0,0,28.6],[1,1,2,13685980,0,0,31]])},Voidwalker(n,t){let{p:e,A:i,g:s,I:r,R:a,live:o,aura:l}=t,c=1315882,u=921120,h=1842232,f=9067248,d=[14207231,16777215,11043071];t.eyes(10506456,12615935),n.clear(n.legL,n.legR),Dn(t,c),br(t,c,u,{w:21,rag:2});let _=t.robe({c,d:u,e:h,z:15.4,len:15,a:[11,15],b:[16,22],n:3,rag:3.2}),b=t.cape(r,{x:-6.2,z:27.6,len:24,w:18,w2:24,c,c2:1579066,lin:657944,n:5,rag:2});_.forEach((y,S)=>{for(let M=0;M<4;M++)e(y,.6,.9,.9,d[M%3],t.rnd(S*9+M)>.5?6:-6,(t.rnd(S*5+M)-.5)*14,-1-t.rnd(S*3+M)*4,1)}),b.forEach((y,S)=>{for(let M=0;M<4;M++)e(y,.6,.9,.9,d[M%3],-1,(t.rnd(S*5+M+40)-.5)*16,-1-t.rnd(S*3+M+40)*4,1)});for(let y=0;y<8;y++)e(r,.6,.9,.9,d[y%3],5.3,(t.rnd(y)-.5)*11,15+t.rnd(y+7)*12,1);t.hood(1842228,2763336,{d:u}),Ve(t,y=>{t.arm(y,c,2759232),t.sleeve(y,c,{w:7.4,e:h})}),i(a,[[1,1,9,f,2.5,.6,-8.6,1],[1,1,4,f,2.5,-.8,-5.6,1]]),t.motes(l,10,(y,S,M)=>{let w=t.fr(S*.3+y/10);M.x=-4+Math.cos(y*2.4)*6,M.y=Math.sin(y*2.4)*8,M.z=2+w*6,M.s=2.6-w*2,M.c=y%2?2759248:1708080}),t.stance([.3,-.75],[-.15,-1.3]);let m=t.grip(a,{up:1,x:2,z:-19,strike:"keep"});Ul(t,m,2.3,328458,0,0,0);let g=s(m,0,0,0);for(let y=0;y<16;y++){let S=y/16*Math.PI*2;e(g,1,1.6,1.6,y%2?f:13150463,0,Math.cos(S)*4.2,Math.sin(S)*4.2,1)}o.push((y,S)=>{g.rotation.x=S*2.2}),t.motes(m,8,(y,S,M)=>{let w=t.fr(S*1.2+y/8),x=y*.8-S*3;M.x=0,M.y=Math.cos(x)*7*(1-w),M.z=Math.sin(x)*7*(1-w),M.s=1.2*(1-w)+.2,M.c=y%2?f:14733567})},Exorcist(n,t){let{p:e,A:i,g:s,I:r,H:a,L:o,R:l}=t,c=2105900,u=1447711,h=2763832,f=15261896;Dn(t,c),t.robe({c,d:u,e:h,z:15,len:13.6,a:[11.2,14.6],b:[14.6,18.4],n:3,f:u,fw:2.6}),i(r,[[1.2,3,1.6,16185074,5.6,0,28.2],[1,1,12,u,5.3,0,21]]);for(let b=0;b<5;b++)e(r,1.1,.8,.8,3816520,5.6,0,26-b*2.2);for(let b of[1,-1])i(r,[[1.2,2.6,17,f,5.6,b*3.6,21.4],[1.3,1.6,.6,jt,5.8,b*3.6,15.4],[1.3,.6,1.6,jt,5.8,b*3.6,15.4],[1.2,2.6,4,f,-5.6,b*3.6,27]]);i(r,[[1.2,1,5,jt,6.1,0,21.8],[1.2,3.4,1,jt,6.1,0,23],[1,.5,4,12099680,5.9,1,25.4,0,.5],[1,.5,4,12099680,5.9,-1,25.4,0,-.5]]),Xn(t,b=>i(b,[[5.8,5.2,5,u,0,0,-6]])),Wn(t,1710622,1052690),Ve(t,b=>{t.arm(b,c,1578e4),t.sleeve(b,c,{w:6.6,e:u})}),i(a,[[1.2,9.4,3.6,10132118,9.1,0,1.6],[1.2,3,1.2,10132118,9.2,0,3.8]]);let d=s(o,2.4,0,-15.6);i(d,[[4.6,2.6,6.2,1710624,0,0,0],[4.2,2.8,5.6,f,.3,0,0],[.4,2.7,3,jt,2.4,0,.4],[.4,2.7,1,jt,2.4,0,1.2],[4.8,.6,.8,13117480,-.4,0,-3.6]]),t.stance([.25,-1.15],[-.2,-.95]);let _=t.grip(l,{hang:1,x:1,z:-14});i(_,[[.6,.6,9,12099680,0,0,-4.5],[4.6,4.6,4.4,jt,0,0,-11.2],[3.2,3.2,1.4,jt,0,0,-8.4],[1.6,1.6,1.4,jt,0,0,-7.2],[5,5,1,12092970,0,0,-13.6],[1.2,1.4,2.6,16767072,2.35,0,-11.2,1],[1.4,1.2,2.6,16767072,0,2.35,-11.2,1],[1.4,1.2,2.6,16767072,0,-2.35,-11.2,1]]),t.motes(_,8,(b,m,g)=>{let y=t.fr(m*.8+b/8);g.x=Math.sin(b*2.4)*2*(1+y*2),g.y=Math.cos(b*2.4)*2*(1+y*2),g.z=-10+y*12,g.s=1.2*(1-y)+.2,g.c=y<.4?16773280:16760896})},"Gravity Mage"(n,t){let{p:e,A:i,g:s,I:r,R:a,live:o,aura:l}=t,c=2761784,u=1972778,h=8014552,f=10514687,d=3810400;os(t,c,u,{under:3813456,ow:3.6,len:10,collar:!1}),i(r,[[1,1.2,15,h,5.6,2.6,21],[1,1.2,15,h,5.6,-2.6,21],[1.4,3,3,f,5.9,0,25.4,1],[1.5,1.4,1.4,14733567,6.1,0,25.6,1],[10.8,14.4,1.8,4860538,0,0,14.8]]);for(let y of[1,-1])i(r,[[6,2,7,c,-1.6,y*7.6,31.6],[6,.6,7,h,-1.6,y*6.7,31.6]]);i(r,[[2,13,7,c,-5.2,0,31.6]]),t.cape(r,{x:-6.4,z:28,len:22,w:18,w2:23,c:d,c2:3416154,lin:5913248,n:5,wrap:3}).forEach((y,S)=>{for(let M=0;M<3;M++)e(y,.6,.9,.9,M%2?16777215:13152511,-1,(t.rnd(S*7+M)-.5)*15,-1-t.rnd(S*3+M)*3,1)}),vi(t,c),Wn(t,4860538,2759242,{h:5}),Ve(t,y=>{t.arm(y,c,1578e4),i(y,[[5.4,5.4,2,h,0,0,-10.4]])});let b=[[0,1],[1.6,.8],[3.2,1.1],[4.7,.7]].map(([y,S],M)=>{let w=s(l,0,0,0);return i(w,[[4*S,3.6*S,3.4*S,8022618,0,0,0],[2.6*S,3*S,1.6*S,10127992,.6,0,1.6*S],[2*S,2*S,1.4*S,5917760,-.8,.8,-1.6*S]]),{q:w,a0:y,i:M}});o.push((y,S)=>{b.forEach(M=>{let w=M.a0+S*.55;M.q.position.set(Math.cos(w)*17,Math.sin(w)*17,22+Math.sin(S*1.3+M.i*2)*5+M.i*3),M.q.rotation.set(S*.4+M.i,S*.3,S*.5)})}),t.stance([.35,-.75],[-.25,-1.1]);let m=t.grip(a,{up:1,x:2,z:-17,strike:"keep"});Ul(t,m,2,328458,0,0,0);let g=s(m,0,0,0);for(let y=0;y<14;y++){let S=y/14*Math.PI*2;e(g,1,1.4,1.4,y%2?h:f,Math.cos(S)*3.8,Math.sin(S)*3.8,0,1)}o.push((y,S)=>{g.rotation.z=S*2.6})},Druid(n,t){let{p:e,A:i,I:s,H:r,L:a,R:o}=t,l=3828266,c=2775584,u=4880948,h=6965802,f=9071178,d=9170571;t.eyes(10157936),Dn(t,h),i(s,[[1.2,1.8,17,c,5.6,0,22,0,.6],[1,3,3,u,5.6,-2.8,25.6],[1,2.4,2.4,u,5.6,2.4,19.4]]),t.robe({c:5914664,d:4863008,e:h,z:15,len:7.6,a:[11,14.6],b:[13.4,17.4],n:2,rag:2.2}),i(s,[[11,14.6,1.6,9075274,0,0,15.2]]),br(t,l,c,{w:21,rag:2.8}),t.cape(s,{x:-6.4,z:27,len:20,w:17,w2:22,c:l,c2:c,lin:2771486,n:5,wrap:3,rag:2.2}),Xn(t,m=>i(m,[[5.8,5.2,9,5914664,0,0,-5],[6,5.4,1,3811864,0,0,-3],[6,5.4,1,3811864,0,0,-7]])),Wn(t,h,vn,{h:4}),Ve(t,m=>{t.arm(m,l,8018490),t.sleeve(m,l,{w:7,e:u})}),t.hood(3824168,u,{d:2771486});for(let m of[1,-1])i(r,[[2,2,8,f,-2,m*6,22.4,0,m*.25],[2,2,6,f,-2,m*8.4,28.4,0,m*.5],[2,2,5,f,-2,m*11,31.4,0,m*.9],[1.8,1.8,5,f,.4,m*7,28.6,0,-m*.2,.4],[1.8,1.8,4,f,-2,m*10.4,25.4,0,m*1.2],[1.6,1.6,3.4,11044970,-1.6,m*12.6,33.8,0,m*.4]]);let _={n:20,r:3.2,h:15,s:3.4,cols:[15269848,12124058,d,3852378,1735226]};t.flame(a,2,0,-15.6,_),t.stance([.4,-.6],[-.4,-.6]);let b=t.grip(o,{x:2,z:-15.6,strike:"keep"});t.flame(b,0,0,0,_),e(b,2.2,2.2,2.2,14221256,0,0,.6,1)},Cyborg(n,t){let{A:e,I:i,H:s,L:r,R:a,live:o}=t,l=5922920,c=8028812,u=3817544,h=7329535;Dn(t,l),e(i,[[1.6,12,9,c,5.4,0,24.4],[1.2,3.6,3.6,h,6.4,0,24.6,1],[1.4,5,5,u,6,0,24.6]]);for(let g=0;g<3;g++)e(i,[[1.4,4.6,2,c,5.4,2.6,18.6-g*2.3],[1.4,4.6,2,c,5.4,-2.6,18.6-g*2.3]]);e(i,[[11,14.6,2,u,0,0,14.2],[11,15,1.6,c,0,0,28.8],[1.6,12,10,c,-5.4,0,23.6]]),t.arm(a,l,10134702,{w:5}),e(a,[[5.6,5.6,5,c,0,0,-9],[5.8,5.8,4.6,10134702,0,0,-13.4],[1.2,5.8,1,u,2.4,0,-12]]),t.arm(r,6975608,9081500,{w:5}),e(r,[[5.4,5.4,2,u,0,0,-6.4],[1,1,9,h,2.7,0,-8,1],[5.6,5.6,4.4,9081500,0,0,-13.2],[1,1,1,h,2.9,1.6,-13,1],[1,1,1,h,2.9,-1.6,-13,1]]),Ve(t,g=>e(g,[[7.6,7.6,4.6,c,0,0,.6],[8,8,1,u,0,0,-1.6]])),Xn(t,g=>e(g,[[6.6,6,6,6975608,.2,0,-3],[2,5.6,3,c,3,0,-6.4],[1,1,1,h,4,0,-6.4,1],[6.8,6.2,4.4,l,.2,0,-9.4]])),Wn(t,u,6975608);for(let g of[1,-1])e(s,[[4,2,5,u,0,g*9.6,7.4],[2,1.4,2,h,1.4,g*10.4,7.4,1]]);e(s,[[1.2,1.2,6,u,4.6,-9.8,3.6,0,0,.6],[1.6,1.6,1.6,u,7.4,-9.6,1.4]]);let f=t.ropes(10,9100543,1),d=t.v3(0,0,0),_=t.v3(0,0,0),b=t.v3(0,0,0),m=t.v3(0,0,0);o.push((g,y)=>{let S=Math.floor(y*16);for(let M=0;M<2;M++){t.at(r,2,0,-14,d);let w=t.rnd(S+M*13)>.3;m.copy(d);for(let x=0;x<5;x++){if(!w){f.set(M*5+x,d,d,.01);continue}b.set(d.x+(t.rnd(S+x*3+M*7)-.5)*12,d.y+(t.rnd(S+x*5+M)-.5)*12,d.z+(t.rnd(S+x*7+M*3)-.3)*14),_.copy(m).lerp(b,.6),f.set(M*5+x,m,_,.7),m.copy(_)}}}),t.stance([.25,-.8],[-.25,-.8])},Illusionist(n,t){let{A:e,g:i,I:s,H:r,L:a,R:o,aura:l}=t,c=2105900,u=1381918,h=10491928,f=15790320;os(t,c,u,{under:h,ow:5.4,len:9,tail:6,collar:!1,btn:jt}),e(s,[[1.1,2.6,5,f,5.6,0,26.4],[1.3,1.6,1.6,13113368,6,0,28.2],[1.2,1.6,2.2,13113368,6,1.5,28.2],[1.2,1.6,2.2,13113368,6,-1.5,28.2],[1.2,1,1,jt,5.9,0,22],[1.2,1,1,jt,5.9,0,19.6]]),t.cape(s,{x:-6.6,z:28,len:24,w:19,w2:25,c:u,lin:h,n:5,wrap:3.6});for(let m of[1,-1])e(s,[[2,1.4,9,u,-3.6,m*8.6,32.4,0,m*.2],[2,.6,8,h,-3.4,m*7.8,32.4,0,m*.2]]);e(s,[[1.4,15,8,u,-6,0,32]]),vi(t,c,1381391),Ve(t,m=>{t.arm(m,c,f),e(m,[[5,5,1.6,f,0,0,-11.2]])});let d=i(r,-.5,0,15.8,0,-.06,0);e(d,[[22,22,1.4,u,0,0,0],[14,14,12,c,-.4,0,6.6],[14.4,14.4,2.4,13113368,-.4,0,2.2],[14.6,14.6,.8,2763830,-.4,0,12.4]]),e(r,[[1.4,7,1.6,u,10.3,0,3.4],[1.4,1.6,2.2,u,10.3,4,4.3],[1.4,1.6,2.2,u,10.3,-4,4.3],[1.4,1.2,1.2,u,10.3,5,5.6],[1.4,1.2,1.2,u,10.3,-5,5.6]]);let _=i(a,2,0,-15.6);e(_,[[.5,3.2,4.6,f,0,0,0],[.55,1.2,1.2,13113368,.05,0,.4]]),t.motes(l,8,(m,g,y)=>{let S=t.fr(g*.5+m/8),M=m*2.4+g;y.x=Math.cos(M)*(10+S*4),y.y=Math.sin(M)*(10+S*4),y.z=10+S*30,y.s=1.4*(1-S)+.2,y.c=m%2?13664511:16777215}),t.stance([.3,-.9],[-.2,-1.3]);let b=t.grip(o,{up:1,x:2.4,z:-15,strike:"keep"});for(let m=0;m<4;m++){let g=(m-1.5)*1.3,y=(m-1.5)*.32;e(b,[[.5,3.4,4.8,m%2?f:16183524,-m*.1,g,0,0,y],[.55,1.2,1.2,m%2?13113368:u,.05-m*.1,g+Math.sin(y)*-.6,Math.cos(y)*.6,0,y]])}}},Gd={"Wolf Form"(n,t){n.ownHead=1,n.clear(n.head,n.legL,n.legR);let{A:e,g:i,I:s,H:r,live:a}=t,o=2502730,l=1581114,c=3424350,u=4861984,h=9071178,f=2759184,d=3810324,_=15788760,b=16764992,m=14200896;os(t,o,l,{under:10132104,ow:6,len:10.6,collar:!1,btn:c}),e(s,[[1.1,2.4,5,15920344,5.7,0,26],[1.3,1.4,8,11542560,6,0,23.2],[1.4,2.2,1.6,8392720,6.1,0,19.4],[1.4,2.6,3,m,5.9,4.8,24.6],[1.5,1.2,1.2,16773280,6.1,4.8,25,1],[10.8,14.4,1.8,l,0,0,15],[12,16,3,13148256,-.4,0,29.4],[6,14,4.4,u,-4,0,31.2],[2,12,2,f,-6.8,0,29.6]]);let g=i(s,-5.6,0,14.4,0,.85,0);e(g,[[5.2,5.2,3,f,0,0,-1],[5,5,12,u,0,0,-6.4],[4,4,4.4,h,0,0,-14]]),a.push((S,M)=>{g.rotation.x=Math.sin(M*(3+7*n.flow))*.35-(n.swS||0)*.5,g.rotation.y=.85+n.flow*.35}),Xn(t,S=>e(S,[[6.4,6,9.4,2766160,0,0,-5],[6.6,6.2,1.2,l,0,0,-1.2],[9,6.6,3,d,1.6,0,-11.8],[9.2,6.8,.9,1707526,1.6,0,-13],[1.4,1,1.6,_,6.4,1.8,-12],[1.4,1,1.6,_,6.4,-1.8,-12]])),Ve(t,S=>{t.arm(S,o,u,{w:5.4,l:12.6}),e(S,[[6.2,6.2,2.2,l,0,0,-10.4],[6.4,6.4,1.6,h,0,0,-12],[5.8,5.8,4.4,u,0,0,-14.2]]);for(let M=-1;M<=1;M++)e(S,[[1.2,1.2,4,_,2.2,M*1.9,-17.8,0,0,-.35]])}),e(r,[[13,14,12,u,-.5,0,6.6],[11,12,3,f,-1,0,13.4],[8,8,6.4,h,9,0,3.6],[6,7,2.4,u,9.4,0,7.2],[2.2,3.2,2.2,1052688,13.3,0,5.8],[7,7.4,1.6,8394776,9.5,0,.4],[1,1,1.6,_,12.6,2.4,1.2],[1,1,1.6,_,12.6,-2.4,1.2],[1,1,1.4,_,12.6,.9,1.4],[1,1,1.4,_,12.6,-.9,1.4],[6,15,3,f,-1,0,-.6],[1,2.4,2,b,6.2,3.2,8.6,1],[1,2.4,2,b,6.2,-3.2,8.6,1],[1.2,3,1,f,6.3,3.2,10.2],[1.2,3,1,f,6.3,-3.2,10.2]]);for(let S of[1,-1])e(r,[[6,2.4,6,u,0,S*7.6,4,0,S*-.2],[3,3,7,u,-2,S*4.8,16,0,S*-.15],[1,1.6,4,h,-.4,S*4.8,15.8,0,S*-.15]]);let y=i(r,0,0,13.6,0,-.1,0);e(y,[[14.6,14.6,4.4,o,-1,0,1.8],[15,15,1.2,l,-1,0,-.2],[6,13,1.2,1052696,6.4,0,-.4],[1,3,3,m,6.2,0,2.4],[1.1,1.6,1.6,16773280,6.3,0,2.4,1]]),t.stance([.35,-.55],[-.35,-.55])}};var Fh=40*Math.PI/180,oi=Math.sin(Fh),ls=Math.cos(Fh),Aa=Math.SQRT1_2,Mn=[Aa,-Aa],Fe=[-Aa,-Aa],Px=-Math.PI/4,Dx=n=>n/Math.sqrt(oi);function t0(n,t,e,i,s,r=4e3){let a=2*s/e,o=2*s/i,l=Mn[0]*n+Mn[1]*t,c=Fe[0]*n+Fe[1]*t;return[a*Mn[0],a*Mn[1],0,-a*l,o*Fe[0]*oi,o*Fe[1]*oi,o*ls,-o*oi*c,Fe[0]*ls/r,Fe[1]*ls/r,-oi/r,-ls*c/r,0,0,0,1]}function Nx(n,t,e,i,s,r,a,o){let l=n-i,c=t-s;return{x:r/2+o*(l*Mn[0]+c*Mn[1]),y:a/2-o*((l*Fe[0]+c*Fe[1])*oi+e*ls)}}function Ux(n,t,e,i,s,r,a,o=0){let l=(n-s/2)/a,c=(r/2-t)/a,u=(c-o*ls)/oi;return{x:e+l*Mn[0]+u*Fe[0],y:i+l*Mn[1]+u*Fe[1]}}function Oh(n,t,e,i){return((n-e)*Fe[0]+(t-i)*Fe[1])*ls}function Fx(n,t,e){return(n/(2*e)+t/(2*e)/oi)*Aa}function Bh(n,t,e,i,s,r,a,o=60){let l=n-e,c=t-i,u=l*Mn[0]+c*Mn[1],h=(l*Fe[0]+c*Fe[1])*oi;return Math.abs(u)<s/(2*a)+o&&h>-r/(2*a)-o-120&&h<r/(2*a)+o}var e0=[Fe[0]*oi,Fe[1]*oi,ls],n0=30*Math.PI/180,Gi=10,Ox=new Le({color:16765530,transparent:!1,opacity:.34,depthWrite:!1,depthFunc:ir,blending:kn,blendEquation:rn,blendSrc:In,blendDst:Jn,blendSrcAlpha:Gn,blendDstAlpha:Sn});function Bx(n){let t=Math.sin(n.th),e=Math.cos(n.th),i=n.roll||0,s=Math.cos(i),r=Math.sin(i),a=[Mn[0],Mn[1],0],o=[Fe[0]*t,Fe[1]*t,e];return n.R=[a[0]*s+o[0]*r,a[1]*s+o[1]*r,o[2]*r],n.U=[o[0]*s-a[0]*r,o[1]*s-a[1]*r,o[2]*s],n.F=[Fe[0]*e,Fe[1]*e,-t],n.V=o,n.R0=a,n.D=n.persp?n.H/(2*n.s*Math.tan((n.fov||n0)/2)):0,n.far=n.D+6e3,n}var Gl=(n,t,e,i)=>n[0]*t+n[1]*e+n[2]*i;function zh(n,t=4e3){let{R:e,U:i,F:s,cx:r,cy:a}=n,o=e[0]*r+e[1]*a,l=i[0]*r+i[1]*a,c=s[0]*r+s[1]*a;if(!n.persp){let g=2*n.s/n.W,y=2*n.s/n.H;return[g*e[0],g*e[1],g*e[2],-g*o,y*i[0],y*i[1],y*i[2],-y*l,s[0]/t,s[1]/t,s[2]/t,-c/t,0,0,0,1]}let u=2*n.s*n.D/n.W,h=2*n.s*n.D/n.H,f=Gi,d=n.far,_=(d+f)/(d-f),b=-2*d*f/(d-f),m=n.D-c;return[u*e[0],u*e[1],u*e[2],-u*o,h*i[0],h*i[1],h*i[2],-h*l,_*s[0],_*s[1],_*s[2],_*m+b,s[0],s[1],s[2],m]}function kh(n,t,e,i=0){return Gl(n.F,t-n.cx,e-n.cy,i)}function Er(n,t,e,i=0){let s=t-n.cx,r=e-n.cy,a=Gl(n.R,s,r,i),o=Gl(n.U,s,r,i),l=n.s,c=1;return n.persp&&(c=Gl(n.F,s,r,i)+n.D,l=n.s*n.D/Math.max(c,Gi)),{x:n.W/2+l*a,y:n.H/2-l*o,k:l,w:c}}function Yl(n,t,e,i=0){let s=(t-n.W/2)/n.s,r=(n.H/2-e)/n.s,{R:a,U:o,F:l}=n;if(!n.persp){let d=[n.cx+s*a[0]+r*o[0],n.cy+s*a[1]+r*o[1],s*a[2]+r*o[2]],_=(i-d[2])/l[2];return{x:d[0]+_*l[0],y:d[1]+_*l[1]}}let c=n.D,u=[n.cx-c*l[0],n.cy-c*l[1],-c*l[2]],h=[l[0]+s/c*a[0]+r/c*o[0],l[1]+s/c*a[1]+r/c*o[1],l[2]+s/c*a[2]+r/c*o[2]],f=h[2]<-1e-4?(i-u[2])/h[2]:n.far;return{x:u[0]+f*h[0],y:u[1]+f*h[1]}}function Gh(n,t,e,i=60){let s=Er(n,t,e,0);if(n.persp&&s.w<Gi)return!1;let r=s.k*i;return s.x>-r&&s.x<n.W+r&&s.y>-r&&s.y<n.H+r+120*s.k}function Vh(n,t=0){return[[0,0],[n.W,0],[n.W,n.H],[0,n.H]].map(([e,i])=>Yl(n,e,i,t))}function zx(n){let t=Vh(n),e=0;for(let i=0;i<4;i++){let s=t[i],r=t[(i+1)%4];e+=s.x*r.y-r.x*s.y}return Math.abs(e)/2}function kx(n,t=2600){let e=0;for(let i of Vh(n))e=Math.max(e,Math.abs(i.x-n.cx),Math.abs(i.y-n.cy));return Math.min(t,e)}var Ye={skin:1578e4,hair:3811872,hat:7034176,band:3812384,coat:13808774,coatD:12098156,shirt:3752014,tie:9054762,legs:4866616,shoe:2106156,eye:1844272,gun:2763828},Gx=.28;function Vx(n,t=1){let{w:e,h:i,front:s,side:r,back:a,cx:o,sx:l,top:c,k:u}=n,h=(w,x,p)=>x>=0&&p>=0&&x<e&&p<i&&w[(p*e+x)*4+3]>100,f=(w,x,p)=>{let v=(p*e+x)*4;return w[v]<<16|w[v+1]<<8|w[v+2]},d=Math.ceil(e/t),_=Math.ceil(i/t),b=new Uint8Array(d*d*_),m=(w,x,p)=>b[(p*d+x)*d+w],g=w=>w*t+(t>>1);for(let w=0;w<_;w++)for(let x=0;x<d;x++)if(h(s,g(x),g(w)))for(let p=0;p<d;p++)h(r,g(p),g(w))&&(b[(w*d+p)*d+x]=1);let y=[],S=[],M=t*u;for(let w=0;w<_;w++)for(let x=0;x<d;x++)for(let p=0;p<d;p++){if(!m(p,x,w))continue;let v=x+1>=d||!m(p,x+1,w),A=x===0||!m(p,x-1,w),E=p===0||p+1>=d||!m(p-1,x,w)||!m(p+1,x,w),T=w===0||!m(p,x,w-1),I=w+1>=_||!m(p,x,w+1);if(!v&&!A&&!E&&!T&&!I)continue;let U=g(p),L=g(w),D=g(x),W=Math.round(2*o-U-1),z;v?z=f(s,U,L):A?z=h(a,W,L)?f(a,W,L):f(s,U,L):E&&!T&&D>=l-(n.face||0)?z=f(s,U,L):z=f(r,D,L),y.push((D-l)*u,(U-o)*u,(c-L)*u,z),S.push((v?1:0)|(A?2:0)|(p+1>=d||!m(p+1,x,w)?4:0)|(p===0||!m(p-1,x,w)?8:0)|(T?16:0)|(I?32:0))}return{list:y,size:M,seen:S}}function Hh(n){let{w:t,h:e,front:i,ax:s,ay:r,k:a,z0:o}=n,l=[];for(let c=0;c<e;c++)for(let u=0;u<t;u++){let h=(c*t+u)*4;if(i[h+3]<=100)continue;let f=i[h]<<16|i[h+1]<<8|i[h+2];for(let d=-1;d<=1;d++)l.push((u-s)*a,d*a,o-(c-r)*a,f)}return{list:l,size:a}}var Hx=.55,i0=-.3,Wh=n=>{let t=new Le({color:n});return t.onBeforeCompile=e=>Mr(t,e),t};function Wx(){let n=new ke({color:16777215}),t={value:0};return n.userData.flash=t,n.onBeforeCompile=e=>{Mr(n,e),e.uniforms.uFlash=t,e.fragmentShader=`uniform float uFlash;
`+e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance+=diffuseColor.rgb*`+Hx.toFixed(2)+"+vec3(uFlash);")},n}var Xh=rs(1,1,1);function Tr(n,t){let e=t.list.length/4,i=Wx(),s=new Bn(Xh,i,Math.max(1,e)),r=new Re,a=new Ft;for(let o=0;o<e;o++){let l=o*4;r.position.set(t.list[l],t.list[l+1],t.list[l+2]),r.scale.setScalar(t.size),r.updateMatrix(),s.setMatrixAt(o,r.matrix),a.setHex(t.list[l+3]),s.setColorAt(o,a)}return s.count=e,s.castShadow=!0,s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),n&&((n.vmats||(n.vmats=[])).push(i),(n.vmeshes||(n.vmeshes=[])).push(s)),s}var cs=new WeakMap,Wl=(n,t)=>{let e=cs.get(n);return e||(e=Vx(n,t),cs.set(n,e)),e};function s0(n){let t=new ke({color:n});return t.emissive.setHex(n).multiplyScalar(Gx),t.userData.base=t.emissive.clone(),t.onBeforeCompile=e=>Mr(t,e),t}function Rr(){let n=new Map,t=[],e=new Map,i=h=>(n.has(h)||n.set(h,s0(h)),n.get(h)),s=h=>(e.has(h)||e.set(h,Wh(h)),e.get(h)),r=(h,f,d,_,b,m,g,y,S)=>{let M=rs(f,d,_);t.push(M);let w=new oe(M,S?s(b):i(b));return w.position.set(m,g,y),w.castShadow=!S,h.add(w),w},a=new Kt,o=new Kt,l=new Kt;a.add(o),o.position.z=24,o.add(l),l.position.z=-24;let u={root:a,body:o,inner:l,part:r,limb:(h,f,d)=>{let _=new Kt;return _.position.set(h,f,d),l.add(_),_},mats:n,lean:0,wpn:null,wpnG:null,dispose(){t.forEach(h=>h.dispose()),n.forEach(h=>h.dispose()),e.forEach(h=>h.dispose()),(u.vmeshes||[]).forEach(h=>{h.material.dispose(),h.dispose()})}};return u}var ki=6965802,Sa=4861984,ri=11055288,Sr=2763828,Vd=14262826,Xx={knife:[[1.4,1,8,ri,1,0,-19.5],[2,2,3,Sa,1,0,-15.5]],cane:[[1.6,1.6,16,2105900,1,0,-22],[3,3,2,Vd,1,0,-14.5]],baton:[[2,2,12,2105900,1,0,-20]],pin:[[3,3,11,13148272,1,0,-20.5],[1.4,1.4,3,ki,1,0,-14],[1.4,1.4,3,ki,1,0,-27.5]],wrench:[[2,1.4,12,ri,1,0,-20],[2,5,3,ri,1,0,-27]],hook:[[1.6,1.6,14,5593696,1,0,-21],[1.6,4,1.6,5593696,1,1.6,-28]],torch:[[3,3,8,Sr,1,0,-18],[3.4,3.4,1.2,16774848,1,0,-22.6,1]],money:[[6,6,6,9075264,1,0,-19],[2,2,2,5917224,1,0,-15.4]],gavel:[[1.6,1.6,10,ki,1,0,-19],[3,7,3,Sa,1,0,-25]],bat:[[2.4,2.4,12,13146720,1,0,-20],[3.4,3.4,7,13146720,1,0,-28.5]],shovel:[[1.6,1.6,16,ki,1,0,-22],[1,6,7,ri,1,0,-32.5]],cleaver:[[1.8,1.8,5,Sa,1,0,-16],[1.2,8,10,ri,1,2.5,-23]],axe:[[2,2,16,11542560,1,0,-22],[1.2,8,6,ri,1,3,-28]],pistol:[[3,2.4,9,Sr,1.2,0,-19],[4,2.4,2.6,Sr,3.4,0,-15.2]],wind:[[5.4,5.4,4.4,"wc",0,0,-14.4,1]],camera:[[5,4,4,Sr,1.5,0,-17],[1.5,2.5,2.5,7329535,4.2,0,-17,1]],tommy:[[3,2.4,13,Sr,1.2,0,-21],[4,4,4,Sr,1.2,0,-19],[2,2,3,ki,1.2,0,-14.5]],blaster:[[3.4,3,10,6975608,1.2,0,-19.5],[3,3,2,"wc",1.2,0,-25.5,1]],candle:[[2.4,2.4,6,15261904,1,0,-17],[1.6,1.6,2.4,"wc",1,0,-21.4,1]],book:[[6,2,8,"wc",2,0,-16],[6.2,1,7.4,15261904,2,1.2,-16]],flask:[[4,4,5,"wc",1.5,0,-17.5,1],[1.6,1.6,2.4,14210248,1.5,0,-14.6]],orb:[[5,5,5,"wc",1.5,0,-17.5,1]],sword:[[2.4,1.2,18,"wc",1,0,-23],[2,6,1.4,Sa,1,0,-14.6]],scythe:[[1.6,1.6,20,Sa,1,0,-24],[1,10,2,ri,1,4,-34]],hammer:[[1.8,1.8,14,ki,1,0,-20],[6,9,6,8026752,1,0,-27]],trident:[[1.6,1.6,20,4885152,1,0,-24],[1,1,5,ri,1,0,-36],[1,1,4,ri,1,2.5,-35],[1,1,4,ri,1,-2.5,-35]],staff:[[2,2,22,ki,1,0,-25],[3.4,3.4,3.4,"wc",1,0,-37.5,1]],bow:[[1.2,1.6,22,ki,2.5,0,-15],[1,1,22,15261904,1,0,-15]],spear:[[1.6,1.6,24,ki,1,0,-26],[2,2,4,ri,1,0,-40]],censer:[[1,1,6,9079434,1,0,-17],[4,4,4,Vd,1,0,-22]],herb:[[2,2,8,4160058,1,0,-18],[4,4,3,7323466,1,0,-23]],cards:[[3,1,4,15657696,2,0,-16],[3,1,4,10491928,2.4,1,-16.4]],medkit:[[6,3,5,15657696,1,0,-17],[1,1.2,3,13117480,2.6,0,-17]],shield:[[2,12,14,"wc",2.6,0,-10]]},qx={wind:7334143,blaster:3852378,candle:10506456,book:5913210,flask:3852378,orb:10506456,sword:5913226,staff:7332e3,shield:6976648};function Yx(n,t){if(n.offA===t||(n.offA=t,n.alpha=void 0,n.offG&&(n.offG.parent.remove(n.offG),n.offG.traverse(s=>{s.isInstancedMesh&&(s.material.dispose(),s.dispose())}),n.offG=null),!t||!n.armL))return;let e=new Kt;(n.wpn==="shield"?n.armR:n.armL).add(e),n.offG=e;let i=cs.get(t);i||(i=Hh(t),cs.set(t,i)),e.add(Tr(null,i))}function Xl(n,t,e,i){if(n.wpn===t&&n.wpnC===e&&n.wpnA===i)return;if(n.wpn=t,n.wpnC=e,n.wpnA=i,n.alpha=void 0,n.wpnG&&(n.wpnG.parent.remove(n.wpnG),n.wpnG.traverse(o=>{o.isMesh&&o.geometry!==Xh&&o.geometry.dispose(),o.isInstancedMesh&&(o.material.dispose(),o.dispose())})),n.wpnG=null,i){let o=new Kt;(t==="shield"?n.armL:n.armR).add(o),n.wpnG=o,t==="shield"&&(o.rotation.z=Math.PI/2,o.position.set(3,2,4));let l=cs.get(i);l||(l=Hh(i),cs.set(i,l));let c=Tr(null,l);o.add(c),n.wpnMat=c.material;return}let s=Xx[t];if(!s)return;let r=new Kt;(t==="shield"?n.armL:n.armR).add(r),n.wpnG=r;let a=e||qx[t]||11055288;for(let o of s){let l=rs(o[0],o[1],o[2]),c=o[3]==="wc"?a:o[3],u=new oe(l,o[7]?Wh(c):s0(c));u.position.set(o[4],o[5],o[6]),u.castShadow=!o[7],o[7]||n.mats.set("w"+n.mats.size,u.material),r.add(u)}}function Zx(n){let t=Rr(),{part:e,limb:i,inner:s}=t;t.legL=i(0,3.6,14),t.legR=i(0,-3.6,14);for(let o of[t.legL,t.legR])e(o,5.5,5,12,Ye.legs,0,0,-6),e(o,8,6,3,Ye.shoe,1.2,0,-12.5);e(s,10,14,7,Ye.coatD,0,0,11.5),e(s,10,14,15,Ye.coat,0,0,22.5),e(s,1,5,11,Ye.shirt,5.2,0,23),e(s,1.2,1.8,8,Ye.tie,5.6,0,22.5),e(s,10.6,14.6,1.6,Ye.band,0,0,16),t.armL=i(0,9,29),t.armR=i(0,-9,29);for(let o of[t.armL,t.armR])e(o,4.6,4.6,13,Ye.coat,0,0,-6.5),e(o,4,4,3,Ye.skin,0,0,-14.3);let r=t.head=i(0,0,30.5);if(n&&n.head)return r.position.z=29.5,t.headTilt=i0,r.add(Tr(t,Wl(n.head))),Xl(t,"pistol"),t;e(r,14,14,13,Ye.skin,0,0,6.5),e(r,6,14.4,6,Ye.hair,-4.4,0,8),e(r,14.4,14.4,2,Ye.hair,-.2,0,12.4),e(r,1,2.4,2.8,Ye.eye,7.1,3.2,6.8),e(r,1,2.4,2.8,Ye.eye,7.1,-3.2,6.8),e(r,1,3.2,.8,Ye.hair,7.1,3.2,8.9),e(r,1,3.2,.8,Ye.hair,7.1,-3.2,8.9),e(r,1,7,2.2,13146232,7.1,0,2.2),e(r,1,3,1,9062970,7.2,0,3.4);let a=new Kt;return a.position.set(-1.5,0,14),a.rotation.y=-.18,r.add(a),e(a,17,17,1.6,Ye.hat,0,0,0),e(a,11.6,11.6,6,Ye.hat,0,0,3.6),e(a,12,12,1.6,Ye.band,0,0,1.4),e(a,11.6,4,1.4,5916210,0,0,6.6),Xl(t,"pistol"),t}function Kx(){let n=new Kt,t={root:n,form:1,frames:new Map,vmats:[],vmeshes:[],dispose(){t.vmeshes.forEach(e=>{e.material.dispose(),e.dispose()})}};return t}function $x(n,t){let e=n.frames.get(t);return e||(e=Tr(n,Wl(t,t.step||2)),n.root.add(e),n.frames.set(t,e)),e}function jx(){return r0({w:"claws"},"Wolf Form",{})}var ai=n=>n?parseInt(String(n).replace("#","").slice(0,6),16):0;function r0(n,t,e){let i=Rr(),s=Bd[t]||Dh[t]||Gd[t],r=s&&Od(i,t+(e&&e.head?"":"-")),{part:a,limb:o,inner:l}=i,c=ai(n.s)||1578e4,u=ai(n.h)||3811872,h=ai(n.t)||5592422,f=ai(n.t2)||14540253,d=ai(n.b)||3752014,_=ai(n.f)||2106156,b=ai(n.hc)||3355443,m=ai(n.mc),g=ai(n.wc),y=n.o||"shirt",S=y==="robe"||y==="dress",M=y==="coat";i.legL=o(0,3.6,13),i.legR=o(0,-3.6,13);for(let p of[i.legL,i.legR])a(p,5.5,5,11,S?h:d,0,0,-5.5),a(p,7.5,6,2.6,_,1,0,-11.7);if(!s){if(S?a(l,10,14,9,h,0,0,8.5):M&&a(l,10,14,6,h,0,0,11),a(l,10,13.5,16,h,0,0,21),y==="ribs")for(let p=0;p<4;p++)a(l,1,10,1.4,f,5.3,0,16+p*3.2);else y==="hivis"?(a(l,10.4,13.9,2,f,0,0,19),a(l,10.4,13.9,2,f,0,0,24),a(l,10.4,2,10,f,0,4,22),a(l,10.4,2,10,f,0,-4,22)):y==="falcon"?(a(l,1,9,7,f,5.3,0,23),a(l,1,3,3,15788248,5.6,0,25)):y==="suit"?(a(l,1,4,12,15657696,5.3,0,22),a(l,1.2,1.6,8,f,5.7,0,22.5)):y==="hoodie"?(a(l,1,8,4,f,5.3,0,17),a(l,6,15,4,h,-3,0,29.5)):y==="stripe2"?(a(l,10.4,13.9,2,f,0,0,20),a(l,10.4,13.9,2,f,0,0,24)):y==="vest"||y==="open"||M||S||y==="belt"||y==="sash"?a(l,1,4.5,13,f,5.3,0,21.5):a(l,1,8,4,f,5.3,0,25);a(l,10.6,14.1,1.6,y==="belt"||y==="sash"?f:2761760,0,0,14.5),n.cp&&a(l,1.6,13,17,ai(n.cp),-5.8,0,20)}i.armL=o(0,8.8,28),i.armR=o(0,-8.8,28);let w=n.w==="fist"&&g;for(let p of[i.armL,i.armR])a(p,4.4,4.4,12,h,0,0,-6),a(p,4,4,3,w?g:c,0,0,-13.4);let x=i.head=o(0,0,29.5);if(e&&e.head)i.chibi=1,i.headTilt=i0,s||x.add(Tr(i,Wl(e.head)));else{let p=n.hs==="bald",v=n.m==="void";a(x,13.5,13.5,12.5,v?c||1381918:c,0,0,6.2);let A=n.hat==="hood"||n.hat==="helm"||n.hat==="riot"||n.hat==="falcon"||n.hat==="fire";!p&&!A&&(a(x,13.9,13.9,2.2,u,-.2,0,12),a(x,5,13.9,7,u,-4.4,0,7.5),(n.hs==="long"||n.hs==="pony"||n.hs==="bun"||n.hs==="bob")&&a(x,4,n.hs==="bob"?14:9,n.hs==="long"?11:8,u,-7.6,0,n.hs==="long"?2:3.5));let E=I=>{a(x,1,2.2,2.6,I,6.85,3,7),a(x,1,2.2,2.6,I,6.85,-3,7)};if(n.m==="skull"){a(x,1,3.2,3.2,1381918,6.85,3,6.8),a(x,1,3.2,3.2,1381918,6.85,-3,6.8),a(x,1,1.6,1.6,1381918,6.85,0,3.6);for(let I=-1;I<=1;I++)a(x,1,1.4,1.6,2763314,6.85,I*2.6,1.2)}else if(n.m==="void"){let I=m||f||10506456;a(x,1,2.6,1.8,I,6.85,3,7,1),a(x,1,2.6,1.8,I,6.85,-3,7,1)}else n.m==="goggles"?(a(x,1.6,13.8,3.2,2763314,6.4,0,7.4),a(x,1.2,3.4,2.4,m||7329535,7.2,3,7.4,1),a(x,1.2,3.4,2.4,m||7329535,7.2,-3,7.4,1)):n.m==="glasses"?(E(1844272),a(x,1.2,11,1,2763314,7.1,0,8.4),a(x,1.2,3.2,3,10146024,7.2,3,7,1),a(x,1.2,3.2,3,10146024,7.2,-3,7,1)):n.m==="shade"?a(x,1.4,12,2.6,1052692,7,0,7.2):n.m==="falcon"?(a(x,1.4,12,3,1381918,7,0,7.4),a(x,1.2,2.2,2.6,m||7334143,7.6,2.6,7.4,1),a(x,1.2,2.2,2.6,m||7334143,7.6,-2.6,7.4,1),a(x,1.2,2,2,m||7334143,7.6,0,6,1)):n.m==="domino"?(a(x,1.2,11,2.6,m||2105900,7,0,7.2),E(15657696)):E(1844272);n.m==="bandana"&&a(x,1.2,13.8,4,m||2105900,6.6,0,2.6);let T=n.hat;if(T==="hood")a(x,15,15.5,4,b,-1,0,13.6),a(x,6,15.5,13,b,-5.4,0,6.4),a(x,9,2,11,b,1.8,7.3,6.2),a(x,9,2,11,b,1.8,-7.3,6.2);else if(T==="helm"||T==="riot")a(x,14.8,14.8,8,b,-.4,0,10.4),a(x,2,14.8,2,b,7,0,7),T==="riot"&&a(x,1,12,5,6976648,7.6,0,5.4);else if(T==="fire")a(x,15,15,5,b,-.4,0,14.6),a(x,4,16.4,1.6,b,-8,0,12.4),a(x,17,17,1.4,b,-.4,0,12.2),a(x,1,5,4,15251498,7.6,0,15);else if(T==="falcon")a(x,14.8,14.8,9,b,-.4,0,10.6),a(x,6,2,9,15657696,-3,7.8,15),a(x,6,2,9,15657696,-3,-7.8,15),a(x,4,2,5,15657696,-6.5,8.4,20),a(x,4,2,5,15657696,-6.5,-8.4,20);else if(T==="horn")a(x,3,3,6,b,0,5.6,15),a(x,3,3,6,b,0,-5.6,15),a(x,2.2,2.2,4,b,1.5,6.5,19.5),a(x,2.2,2.2,4,b,1.5,-6.5,19.5);else if(T==="antler")for(let I of[1,-1])a(x,2,2,7,b,-1,I*5,16),a(x,2,4,2,b,-1,I*7,19),a(x,2,2,5,b,-1,I*8.5,21.5),a(x,2,2,4,b,1.6,I*4.8,20);else T==="band"?a(x,14.2,14.2,2,b,0,0,10.6):T==="fedora"||T==="bowler"||T==="top"?(a(x,17,17,1.6,b,-1,0,13.2),a(x,11.6,11.6,T==="top"?10:6,b,-1,0,T==="top"?18.8:16.8),n.hb&&a(x,12,12,1.6,ai(n.hb),-1,0,14.8)):T&&(a(x,14.6,14.6,4,b,-.5,0,14),(T==="cap"||T==="police"||T==="flat")&&a(x,6,12,1.2,b,6,0,12.4))}return s?(r.own(n.w,n.wv||n.w,n.w==="fist"?"fists":n.w),s(i,r),e&&e.head&&!i.ownHead&&r.hull(x,Wl(e.head),i.eyeCols),i.join(),i):(Hd[t]&&Hd[t](i,(p,...v)=>p===i.head&&i.chibi?null:a(p,...v),{S:c,T1:h,T2:f,HC:b,MC:m,WC:g}),Xl(i,n.w,g),i)}var Hd={Patriot:(n,t,e)=>{t(n.inner,4,15,3,12066346,1,0,29.6),t(n.inner,1.4,6,3,14166570,5.4,0,27)},Cyborg:(n,t)=>{t(n.armR,5,5,6,10134702,0,0,-3),t(n.armL,5,5,6,10134702,0,0,-3),t(n.inner,1,4,4,7329535,5.4,0,24,1),t(n.head,1,2.6,2.6,16728128,7.1,-3,7.4,1)},Guardian:(n,t,e)=>{t(n.head,2,2,5,e.T2,-1,0,18.5),t(n.inner,4,16,3,e.T2,0,0,29.6)},Ranger:(n,t)=>{t(n.inner,3,4,13,6965802,-6.4,-3,24);for(let e=0;e<3;e++)t(n.inner,1,1,3,15261904,-6.4,-4.4+e*1.4,32)},Inventor:(n,t)=>{t(n.inner,4,10,10,6965802,-7,0,23),t(n.inner,2,2,6,10134702,-8,3,31)},Firefighter:(n,t)=>{t(n.inner,3,8,11,12103840,-6.6,0,23)},Exorcist:(n,t)=>{t(n.inner,1,1.6,8,15255900,5.5,0,23),t(n.inner,1,5,1.6,15255900,5.5,0,25)},Beastmaster:(n,t)=>{t(n.inner,6,15.5,3,9071178,0,0,29.5)},Sage:(n,t)=>{t(n.head,1.6,9,5,12105904,7,0,2)},Chronomancer:(n,t)=>{t(n.inner,1,4.4,4.4,15255900,5.5,0,25),t(n.inner,1.2,.6,1.8,2105900,5.8,0,25.6)},"Gravity Mage":(n,t)=>{t(n.inner,3,3,3,10506456,0,10,36,1),t(n.inner,3,3,3,10506456,0,-10,34,1)},Pyromancer:(n,t)=>{t(n.armL,3,3,3,16747050,0,0,-16.4,1),t(n.armR,3,3,3,16747050,0,0,-16.4,1)},Phantom:(n,t)=>{t(n.inner,1,6,6,7332e3,5.4,0,23,1)},Voidwalker:(n,t)=>{t(n.inner,1,6,6,6965976,5.4,0,23,1)},Illusionist:(n,t)=>{t(n.inner,1,1.6,3,10491928,5.7,0,27)},Gunslinger:(n,t)=>{for(let e of[-1,1])for(let i=0;i<5;i++)t(n.inner,1.2,2.2,2.2,3810840,5.2,e*(3.6-i*1.8),25.5-i*2.4),t(n.inner,1.3,1,1,13145642,5.8,e*(3.6-i*1.8),25.5-i*2.4);t(n.head,1.4,3,6,8010416,-6.4,1.5,8)}},Ol=2760986,Wd=62,Xd=n=>[[18,9,4,3811868,0,-23,0],[18,9,4,3811868,0,23,0],[6,6,60,5914664,0,-23,2],[6,6,60,5914664,0,23,2],[6.4,2,60,8018490,0,-25.2,2],[6.4,2,60,8018490,0,20.8,2],[7,7,4,4876874,0,-23,7],[7,7,4,4876874,0,23,10],[3,3,14,5914664,6,-23,4],[3,3,14,5914664,6,23,4],[3,3,14,5914664,-6,-23,4],[3,3,14,5914664,-6,23,4],[8,60,6,6965806,0,0,61],[20,62,3,9069632,0,0,67],[12,62,3,4863008,0,0,70],[3,3,9,2760986,0,0,54,"swing"],[9,9,4,"bellDk",0,0,51,"swing",n],[13,13,5,"bell",0,0,46,"swing",n],[16,12,12,"bell",0,0,34,"swing",n],[12,16,12,"bell",0,0,34,"swing",n],[20,14,7,"bell",0,0,27,"swing",n],[14,20,7,"bell",0,0,27,"swing",n],[26,18,4,"bellDk",0,0,23,"swing",n],[18,26,4,"bellDk",0,0,23,"swing",n],[16.6,3,18,"bellLt",0,-3,29,"swing",n],[3,16.6,18,"bellLt",3,0,29,"swing",n],[5,5,7,2760986,0,0,17,"swing"]],Bl=[-8,12],a0=(n,t,e,i,s,r)=>[[17,27,2,t,0,0,0],[16,26,10,n,0,0,2],[.6,26,.8,t,8.1,0,6],[.6,26,.8,t,8.1,0,9],[17,3,12.4,e,0,-11.6,0],[17,3,12.4,e,0,11.6,0],[16.6,26.6,1.2,e,0,0,11],[14,24,.6,16771232,0,0,11.8,0,1],[16,26,4,n,0,0,12,"lid"],[12,26,2.4,n,0,0,16,"lid"],[7,26,1.6,n,0,0,18.4,"lid"],[16.4,3,4.2,e,0,-11.6,12,"lid"],[12.4,3,2.6,e,0,-11.6,16,"lid"],[7.4,3,1.8,e,0,-11.6,18.4,"lid"],[16.4,3,4.2,e,0,11.6,12,"lid"],[12.4,3,2.6,e,0,11.6,16,"lid"],[7.4,3,1.8,e,0,11.6,18.4,"lid"],[1,26.4,1.2,i,8.2,0,12,"lid"]],Qx=[...a0("cb","cd","ct","ch"),[1.2,6,6,"ct",8.4,0,5],[1,3.4,3.4,"cg",9,0,6.3,0,1]],Jx=[...a0(3807818,1969192,15777856,16774320),[1.6,7,7,15261904,8.4,0,4],[1,1.6,1.6,16719920,9.3,-1.6,7.4,0,1],[1,1.6,1.6,16719920,9.3,1.6,7.4,0,1],[1,3,1,3813424,9.3,0,5],...[-8,-4,4,8].map(n=>[1,1.4,1.4,15777856,8.3,n,8]),...[-8,-4,4,8].map(n=>[1,1.4,1.4,15777856,8.3,n,3.6]),[3,3,6,15260864,-2,-15,14,"lid"],[3,3,6,15260864,-2,15,14,"lid"],[2.2,2.2,4,14208176,-3,-16.4,19,"lid"],[2.2,2.2,4,14208176,-3,16.4,19,"lid"],[3,6,2,15777856,0,0,20,"lid",1]],t_={chest:Qx,chestS:Jx,sheep:[[4,3,6,Ol,-7,4,0,"walk"],[4,3,6,Ol,-7,-4,0,"walk2"],[4,3,6,Ol,7,4,0,"walk2"],[4,3,6,Ol,7,-4,0,"walk"],[22,13,11,15789280,0,0,6],[16,11,3,14867660,-2,0,17],[9,9,8,15789280,12,0,11],[1,2,2,1709606,16.6,2.4,15],[1,2,2,1709606,16.6,-2.4,15],[3,2,4,14209216,10,5.5,15],[3,2,4,14209216,10,-5.5,15]],hound:[[3,3,7,5913120,-7,3,0,"walk"],[3,3,7,5913120,-7,-3,0,"walk2"],[3,3,7,5913120,7,3,0,"walk2"],[3,3,7,5913120,7,-3,0,"walk"],[22,9,9,9070656,0,0,6],[9,8,8,9070656,12,0,11],[5,5,4,6965800,17.5,0,11],[1.6,2,2,1709606,20.2,0,13],[1,1.6,1.6,1709606,15.6,2.4,16],[1,1.6,1.6,1709606,15.6,-2.4,16],[3,2,5,5913120,10,4,17],[3,2,5,5913120,10,-4,17],[9,2.5,2.5,9070656,-15,0,13]],parcel:[[18,14,14,9070656,0,0,0],[18.4,2,14.4,13142576,0,0,-.2],[2,14.4,14.4,13142576,0,0,-.2],[18.6,14.6,1,4863268,0,0,14]],flag:[[3,3,40,4863268,0,0,0],[16,1.6,10,11022378,9.5,0,30,"glow"]],item:[[10,10,10,15778364,0,0,6,"bob"],[3.4,10.4,3.4,16774848,0,0,9,"bob",1]],totem:[[18,18,5,3814980,0,0,0],[14,14,34,5130842,0,0,0],[5,14.4,34,6972788,-4.6,0,0],[1,6,6,"rune",7.3,0,24,"bob",1],[1,6,6,"rune",-7.3,0,24,"bob",1]],shrine:[[32,22,14,6972788,0,0,0],[24,16,16,9078392,0,0,14],[12,12,3,3813424,0,0,30],[7,7,10,16747056,0,0,33,"flame",1],[3,3,7,16769152,0,0,35,"flame",1]],brazier:[[6,6,24,3814960,0,0,0],[16,16,5,5591114,0,0,24],[12,12,2,2761760,0,0,29],[9,9,8,16747056,0,0,30,"flame",1],[4,4,8,16769152,0,0,31,"flame",1]],canister:[[12,12,16,9426687,0,0,0],[12.4,12.4,3,2837091,0,0,5],[4,4,3,14217983,0,0,16]],purifier:[[14,14,19,12119154,0,0,0],[14.4,14.4,3,3164972,0,0,6],[4,4,3,15335384,0,0,19,0,1]],generator:[[44,30,30,"gen",0,0,0],[1,14,8,"genlight",22.2,0,12,"glow",1],[46,32,2,3423288,0,0,30]],egg:[[2,2,22,10924195,-19,0,0],[2,2,22,10924195,19,0,0],[40,1.4,1.4,10924195,0,0,20],[40,1.4,1.4,10924195,0,1,6],[9,9,14,15132360,-9,0,0,"glow"],[10,10,18,15658708,0,-1,2,"glow"],[9,9,14,15132360,9,0,0,"glow"],[4,4,4,13685944,0,0,20]],pillar:[[18,18,4,3108748,0,0,0],[15,15,22,5941448,0,0,4],[12,12,20,9426687,0,0,26],[7,7,14,13167871,0,0,46],[3,3,6,15268095,0,0,60,0,1]],pillarCracked:[[18,18,4,3108748,0,0,0],[15,15,22,5941448,0,0,4],[12,12,20,9426687,0,0,26],[7,7,14,13167871,0,0,46],[3,3,6,15268095,0,0,60,0,1],[1,2,20,16769658,7.6,0,18,0,1]],pillarDone:[[18,18,4,3099226,0,0,0],[10,12,5,5929612,-2,1,4],[4,5,3,9426687,5,-4,0]],bell:Xd(0),bellRung:Xd(1),sporeVent:[[24,16,10,6001265,0,0,0],[3,12,2,1522727,-8,0,10],[3,12,2,1522727,0,0,10],[3,12,2,1522727,8,0,10]],vent:[[28,18,13,"vent",0,0,0],[3,14,2,2505512,-9,0,13],[3,14,2,2505512,-3,0,13],[3,14,2,2505512,3,0,13],[3,14,2,2505512,9,0,13]],coil:[[28,20,14,"coil",0,0,0],[8,8,14,"coil",0,0,14],[12,12,2,5917240,0,0,28]],coilReady:[[28,20,14,13957375,0,0,0],[8,8,14,13957375,0,0,14],[12,12,4,10808063,0,0,28,"glow",1]],scrap:[[20,14,14,10191460,0,0,0],[21,1,1.6,16764800,0,-7.2,4],[21,1,1.6,16764800,0,-7.2,10],[3,3,3,6969928,-6,0,14],[4,2,2,16764800,4,2,14]],spring:[[36,20,3,3828346,0,0,0],[30,15,1,9431295,0,0,3,"glow",1],[6,6,4,5929600,-17,-8,0],[5,5,3,5929600,16,7,0]],lootGold:[[8,8,2,13146666,0,0,0,"bob"],[8,8,2,15255900,1,1,2,"bob"],[8,8,2,16178296,-1,0,4,"bob",1],[3,3,1,16774848,0,0,6,"bob",1]],lootPotion:[[7,7,8,14170682,0,0,2,"bob",1],[8,8,2,11020842,0,0,1,"bob"],[3,3,4,15261904,0,0,10,"bob"],[3.6,3.6,1.6,9071168,0,0,14,"bob"]],lootFast:[[9,4,4,4885216,0,0,4,"bob",1],[4.6,4.4,4.4,15266047,2.4,0,3.8,"bob"]],lootMagic:[[9,4,4,10115800,0,0,4,"bob",1],[4.6,4.4,4.4,15788287,2.4,0,3.8,"bob"]],lootStamina:[[7,7,8,8110666,0,0,2,"bob",1],[3,3,4,15261904,0,0,10,"bob"],[3.6,3.6,1.6,9071168,0,0,14,"bob"]],lootGem:[[6,6,6,"gem",0,0,6,"bob",1],[8,8,3,"gem",0,0,7.5,"bob",1],[4,4,3,"gem",0,0,12,"bob",1],[3,3,3,"gem",0,0,3,"bob",1]],plate:[[48,24,2,"plate",0,0,0],[50,1.4,2.4,14602922,0,-12,0],[50,1.4,2.4,14602922,0,12,0],[1.4,24,2.4,14602922,-24.5,0,0],[1.4,24,2.4,14602922,24.5,0,0]]};function e_(){let n=Rr(),{part:t,inner:e}=n;n.prop=1,n.sheep=1,n.inner.position.z=0,n.body.position.z=0,n.face=null,n.ph=0,n.last=null,n.lastT=null;let i=15789280,s=16315626,r=14735558,a=3812904,o=1314832;n.legs=[];for(let[c,u,h]of[[6,4,0],[6,-4,Math.PI],[-6,4,Math.PI],[-6,-4,0]]){let f=new Kt;f.position.set(c,u,8),e.add(f),t(f,3,3,7,a,0,0,-3.5),t(f,3.4,3.4,1.6,o,0,0,-7.2),n.legs.push({g:f,ph:h})}let l=new Kt;e.add(l),n.wool=l,t(l,22,14,10,i,0,0,13),t(l,18,15,3,s,0,0,19),t(l,20,12,2,r,0,0,8.4);for(let[c,u,h,f]of[[-7,-5,18,5],[0,5,19,5],[7,-4,18.5,5],[-3,0,20.5,6],[5,3,20,4],[-9,4,15,5],[9,5,15,4],[-9,-6,13,4],[8,-7,13,4],[0,-7.5,14,5],[0,7.5,13,5]])t(l,f,f,f*.8,(c+u)%2?s:i,c,u,h);n.tail=new Kt,n.tail.position.set(-11.5,0,15),l.add(n.tail),t(n.tail,4,4,4,s,-1.5,0,0),n.head=new Kt,n.head.position.set(11,0,15),e.add(n.head),t(n.head,8,8,8,a,4,0,1),t(n.head,8,9,3.4,i,2.6,0,5.6),t(n.head,4,6,2,s,1,0,7.6),n.ears=[];for(let c of[1,-1]){let u=new Kt;u.position.set(2,c*4.6,3.5),n.head.add(u),t(u,2,4,1.6,a,0,c*1.8,0),t(u,1.2,2.4,.6,12094074,.4,c*1.8,.6),n.ears.push({e:u,sy:c})}for(let c of[1,-1])t(n.head,1,1.8,1.8,1052688,8.2,c*2.2,2.6),t(n.head,.6,.8,.8,16777215,8.6,c*2.6,3.2,1);return t(n.head,1,3.4,1.6,6965824,8.3,0,-1.4),n}function n_(n,t,e){let i=n.lastT===null?0:Math.min(.1,Math.max(0,e-n.lastT));n.lastT=e;let s=n.last?Math.hypot(t.x-n.last.x,t.y-n.last.y)/Math.max(i,.001):0;n.last={x:t.x,y:t.y};let r=t.moving&&s>2,a=t.face||0;n.face===null&&(n.face=a);let o=a-n.face;o=Math.atan2(Math.sin(o),Math.cos(o)),n.face+=o*Math.min(1,i*8),n.root.position.set(t.x,t.y,t.z||0),n.root.rotation.z=n.face,n.root.scale.setScalar(t.size||1),n.ph+=i*(r?Math.min(16,4+s*.12):0);let l=n.ph,c=r?Math.sin(l):0;for(let d of n.legs)d.g.rotation.y=r?Math.sin(l+d.ph)*.75:0;n.wool.position.z=r?Math.abs(Math.sin(l))*1.4:Math.sin(e*2.2)*.25,n.wool.rotation.x=r?Math.sin(l)*.04:0;let u=!r&&Math.sin(e*.55+t.x*.01)>.35,h=u?Math.sin(e*9)*.06:0,f=r?Math.sin(l*2)*.08:u?.75+h:Math.sin(e*1.3)*.05;n.head.rotation.y+=(f-n.head.rotation.y)*Math.min(1,i*6),n.head.position.z=15+(u?-2:0),n.head.rotation.z=r?0:Math.sin(e*.8+t.y*.01)*.25,n.tail.rotation.z=Math.sin(e*(r?14:5))*(r?.6:.3);for(let{e:d,sy:_}of n.ears)d.rotation.x=_*(.25+Math.max(0,Math.sin(e*3.1+_))*.25)}var Ne={b:4163310,b2:2909392,lt:7332607,wh:13170943,dp:1984692,nose:926832,alpha:.8};function i_(){let n=Rr(),{part:t,inner:e}=n;n.gwolf=1,n.inner.position.z=0,n.body.position.z=0,n.ph=0,n.legs=[];for(let[r,a,o,l]of[[7,3.2,1,0],[7,-3.2,1,.35],[-8,3.2,0,Math.PI],[-8,-3.2,0,Math.PI+.35]]){let c=new Kt;c.position.set(r,a,10),e.add(c),t(c,2.8,2.6,6,Ne.b,0,0,-3),t(c,2.2,2.2,4.4,Ne.b2,o?.3:-.3,0,-7.6),t(c,3.2,2.6,1.4,Ne.lt,.5,0,-9.3),n.legs.push({g:c,front:o,ph:l})}let i=new Kt;e.add(i),n.torso=i,t(i,18,8.4,7.4,Ne.b,0,0,14),t(i,7,9.2,9,Ne.lt,7,0,14.6,1),t(i,13,6.4,2,Ne.dp,-1,0,10.2),t(i,15,5,1.6,Ne.lt,-1,0,18.2,1),t(i,6.4,8.8,8,Ne.b,-7,0,14.4),t(i,4,9,4.4,Ne.wh,9.4,0,18.6,1),t(i,2.4,9.4,2.4,Ne.wh,4.4,0,18.4,1),n.head=new Kt,n.head.position.set(11.5,0,19.5),i.add(n.head);let s=n.head;t(s,7,7,6.4,Ne.b,1.5,0,0),t(s,3.2,7.4,1.6,Ne.lt,3,0,3.2),t(s,6,4.2,3,Ne.lt,7,0,-1),t(s,1.4,2.2,1.4,Ne.nose,10.2,0,-.2);for(let r of[1,-1])t(s,1,1.6,1.2,16777215,5.1,r*2.2,1.3,1);n.ears=[];for(let r of[1,-1]){let a=new Kt;a.position.set(.4,r*2.4,3.2),s.add(a),t(a,2.2,2.4,2.6,Ne.b,0,0,1.3),t(a,1.4,1.6,2.4,Ne.lt,0,0,3.6,1),n.ears.push(a)}n.jaw=new Kt,n.jaw.position.set(4.6,0,-2.6),s.add(n.jaw),t(n.jaw,5.6,3.6,1.4,Ne.lt,2.8,0,-.4);for(let r of[1,-1])t(n.jaw,1,.8,1.4,16777215,4.8,r*1.2,.8,1);n.tail=new Kt,n.tail.position.set(-10.5,0,16.5),i.add(n.tail),t(n.tail,4.4,3.6,3.4,Ne.b,-2,0,.4),t(n.tail,4.6,4.4,4,Ne.lt,-5.6,0,1.4,1),t(n.tail,3.4,3.4,3.2,Ne.wh,-8.8,0,2.2,1),n.wisps=[];for(let r=0;r<6;r++)n.wisps.push(t(i,1.6,1.6,1.6,r%2?Ne.wh:Ne.lt,0,0,0,1));return n}function s_(n,t,e){let i=n.lastT===void 0?0:Math.min(.1,Math.max(0,e-n.lastT));n.lastT=e;let s=t.rise===void 0?1:t.rise,r=!!t.moving,a=!!t.run,o=t.hit>0?Math.min(1,t.hit*5):0;n.root.visible=!0,n.root.position.set(t.x,t.y,(t.z||0)+ql(t)-(1-s)*12),n.root.rotation.z=t.face||0,n.root.scale.setScalar((t.size||1.7)*(.55+.45*s));let l=(t.walk||0)*(a?1.6:1.15);for(let u of n.legs){let h=a?u.ph:(u.front?0:Math.PI)+(u.g.position.y>0?0:Math.PI);u.g.rotation.y=r?Math.sin(l+h)*(a?.95:.6):0}n.torso.position.z=r?Math.abs(Math.cos(l))*(a?2.2:1):Math.sin(e*2.4)*.3,n.torso.rotation.y=(a?Math.sin(l)*.06:0)+(t.charge?.12:0)-.2*o;let c=t.bite>=0?Math.sin(Math.min(1,t.bite)*Math.PI):0;n.head.rotation.y=.28*c+(t.charge?.18:0),n.head.position.x=11.5+2*c,n.jaw.rotation.y=.75*c,n.head.rotation.z=r||c?0:Math.sin(e*.7+t.x*.01)*.25;for(let u of n.ears)u.rotation.y=a||t.charge?-.55:Math.max(0,Math.sin(e*2.7))*-.15;n.tail.rotation.z=Math.sin(e*(r?12:5))*(r?.3:.5),n.tail.rotation.y=a?-.15:.12+Math.sin(e*1.6)*.05,n.wisps.forEach((u,h)=>{let f=((t.still?0:e)*.8+h/n.wisps.length)%1;u.position.set(-4-f*12+h%3*3,(h%2?1:-1)*(1.5+f*2),18+f*10+Math.sin(e*3+h)*1.2),u.scale.setScalar(Math.max(.05,1-f))}),qh(n,(t.ghost||Ne.alpha*(.25+.75*s))*(t.blink?.55:1))}function r_(n){let t=new Kt,e={root:t,lootWpn:1,vmeshes:[],vmats:[],dispose(){e.vmeshes.forEach(i=>{i.material.dispose(),i.dispose()})}};if(n){let i=cs.get(n);i||(i=Hh(n),cs.set(n,i));let s=new Kt;s.rotation.x=Math.PI/2,s.position.z=12;let r=Tr(e,i);s.add(r),t.add(s),e.spin=s}return e}function a_(n,t){if(n==="sheep")return e_();let e=Rr(),i=[];e.prop=1,e.inner.position.z=0,e.body.position.z=0;for(let s of t_[n]||[]){let r=typeof s[3]=="string"?t&&t[s[3]]||8947848:s[3];if(s[7]==="lid"){e.lid||(e.lid=new Kt,e.lid.position.set(Bl[0],0,Bl[1]),e.inner.add(e.lid)),e.part(e.lid,s[0],s[1],s[2],r,s[4]-Bl[0],s[5],s[6]+s[2]/2-Bl[1],s[8]);continue}if(s[7]==="swing"){e.swing||(e.swing=new Kt,e.swing.position.z=Wd,e.inner.add(e.swing)),e.part(e.swing,s[0],s[1],s[2],r,s[4],s[5],s[6]+s[2]/2-Wd,s[8]);continue}let a=e.part(e.inner,s[0],s[1],s[2],r,s[4],s[5],s[6]+s[2]/2,s[8]);s[7]&&i.push([a,s[7],a.position.z,a.rotation.z])}return e.anims=i,e}function o_(n,t,e){if(n.sheep){n_(n,t,e);return}n.root.position.set(t.x,t.y,t.z||0),n.root.rotation.z=t.face||0,n.root.scale.setScalar(t.size||1),n.swing&&(n.swing.rotation.y=t.swing||0),n.lid&&(n.lid.rotation.y=t.lid||0);for(let[i,s,r]of n.anims)if(s==="bob")i.position.z=r+Math.sin(e*3+t.x)*2.5,i.rotation.z=e*1.6;else if(s==="flame")i.scale.set(1,1,.8+.35*Math.abs(Math.sin(e*14+t.x)));else if(s==="glow"){let a=.85+.15*Math.sin(e*4);i.scale.set(a,a,a)}else(s==="walk"||s==="walk2")&&(i.rotation.y=t.moving?Math.sin(e*12)*(s==="walk"?.6:-.6):0)}var ks={w:210,d:170,wall:54,course:6,doorW:56,doorH:42,stations:[{k:"shop",x:62,y:-22,label:"Shop",col:14700602},{k:"weapons",x:-62,y:26,label:"Weapons",col:13160664},{k:"gym",x:70,y:56,label:"Training",col:7327855},{k:"save",x:22,y:-56,label:"Save progress",col:4885216}],spawn:{x:60,y:30},bed:{x:-78,y:-50},hearth:-34},l_={shop:[[7,7,8,14170682,0,0,0,1],[8,8,2,11020842,0,0,-4],[3,3,4,15261904,0,0,6],[3.6,3.6,1.6,9071168,0,0,8.6],[2,7.4,2,16751242,0,0,1,1]],weapons:[[2.4,1.4,16,13160664,0,0,3,1],[1,1.6,13,16777215,0,0,4,1],[9,2.4,1.8,14262826,0,0,-5.6],[2,2,5,6965802,0,0,-9],[2.8,2.8,2,14262826,0,0,-12.4]],gym:[[14,1.8,1.8,11055288,0,0,0],[3,6,6,3816004,-6,0,0],[3,6,6,3816004,6,0,0],[1.6,7,7,5592414,-8.4,0,0],[1.6,7,7,5592414,8.4,0,0]],save:[[12,2,12,2775712,0,0,0],[6,2.2,4,13160664,0,0,3.6],[2,2.4,3,2775712,1.4,0,3.6],[8,2.2,4.4,15789280,0,0,-3.2],[6,2.4,.8,6982320,0,0,-2.6],[1.6,2.2,1.6,1718896,-5,0,5]]};function c_(){let n=Rr(),{part:t,inner:e}=n;n.house=1,n.inner.position.z=0,n.body.position.z=0,n.doorA=0,n.roofK=0,n.lastT=null;let{w:i,d:s,wall:r,course:a,doorW:o,doorH:l}=ks,c=i/2,u=s/2,h=[8016944,6965802,8543286],f=4861984,d=new Kt,_=new Kt,b=new Kt,m=new Kt;e.add(d,_,b),n.front=_,n.roof=b,n.door=m;for(let x=0;x<8;x++)t(e,i-4,(s-4)/8,1,x%2?10122312:9071168,0,-u+2+(x+.5)*(s-4)/8,.5);t(e,64,44,.6,9056304,0,8,1.3),t(e,54,34,.7,13148240,0,8,1.6),t(e,44,24,.8,9056304,0,8,1.9);for(let x=0;x<r/a;x++){let p=x*a+a/2,v=h[x%3];if(t(d,i,4,a-.4,v,0,-u+2,p),t(d,4,s,a-.4,v,-c+2,0,p),t(_,4,s,a-.4,v,c-2,0,p),p>l)t(_,i,4,a-.4,v,0,u-2,p);else{let A=(i-o)/2;t(_,A,4,a-.4,v,-c+A/2,u-2,p),t(_,A,4,a-.4,v,c-A/2,u-2,p)}}for(let[x,p,v]of[[-c,-u,d],[c,-u,d],[-c,u,d],[c,u,_]])t(v,7,7,r+2,f,x+(x<0?3.5:-3.5),p+(p<0?3.5:-3.5),(r+2)/2);t(_,4,6,l+2,f,-o/2-2,u-2,(l+2)/2),t(_,4,6,l+2,f,o/2+2,u-2,(l+2)/2),t(_,o+8,6,3,f,0,u-2,l+1.5);for(let[x,p,v,A,E]of[[-56,-u,18,1.2,d],[64,-u,18,1.2,d],[-c,-6,1.2,16,d],[c,-50,1.2,16,_],[c,14,1.2,16,_]])E&&(t(E,v,A,12,16769184,x+(A>v?x<0?.2:-.2:0),p+(v>A?.2:0),26,1),t(E,v?v+4:2,A?A+4:2,2,4861984,x,p,19));m.position.set(-o/2,u-2,0),_.add(m),t(m,o,2.4,l,5913118,o/2,0,l/2);for(let x=0;x<Math.floor(o/7)-1;x++)t(m,1,2.8,l-2,4861462,6+x*7,0,l/2);t(m,o-2,2.8,1.6,3810322,o/2,0,l*.3),t(m,o-2,2.8,1.6,3810322,o/2,0,l*.75),t(m,2,3.6,2.4,14262826,o-4,0,l/2),t(_,o+16,1.6,9,6045218,0,u+.4,l+8),t(_,o+18,1.8,1.4,8016948,0,u+.5,l+13),t(_,4,4,5,16765056,o/2+8,u+2,l-2,1),t(_,4,4,5,16765056,-o/2-8,u+2,l-2,1);let g=ks.hearth;t(e,26,10,20,6974064,g,-u+9,10),t(e,14,4,6,16747056,g,-u+12,3.5,1),t(e,30,12,3,5592412,g,-u+9,21.5),t(d,12,9,r+18,6974064,g,-u+4.5,20+(r+18)/2-20),t(d,14,11,3,5592412,g,-u+4.5,r+19.5);let y=ks.bed;t(e,22,36,7,6965802,y.x,y.y,3.5),t(e,22,26,3.5,11024954,y.x,y.y+4,8.5),t(e,18,8,4.5,15657696,y.x,y.y-12,9),t(e,24,2,12,5914148,y.x,y.y-18,6),t(e,7,7,8,8016944,y.x+16,y.y-14,4),t(e,3,3,4,16765056,y.x+16,y.y-14,10,1);let S={};for(let x of ks.stations)S[x.k]=x;{let x=S.shop;t(e,12,34,14,8016944,x.x+12,x.y,7),t(e,13,35,2,10122312,x.x+12,x.y,15),t(e,4,4,5,14170682,x.x+12,x.y-9,18.5,1),t(e,4,4,5,3852378,x.x+12,x.y,18.5,1),t(e,4,4,5,4885216,x.x+12,x.y+9,18.5,1),t(e,9,9,12,6965802,x.x+14,x.y+24,6)}{let x=S.weapons;t(e,4,30,22,5914148,x.x-16,x.y,11);for(let p=0;p<3;p++)t(e,1.6,1.6,20,[13160664,11542560,11055288][p],x.x-13,x.y-9+p*9,13);t(e,10,6,4,3816004,x.x-2,x.y-14,10),t(e,6,4,8,3816004,x.x-2,x.y-14,4)}{let x=S.gym;t(e,3,3,22,6965802,x.x+14,x.y+4,11),t(e,9,9,12,13148272,x.x+14,x.y+4,17),t(e,6,6,6,13148272,x.x+14,x.y+4,26),t(e,14,2,2,6965802,x.x+14,x.y+4,19);for(let[p,v]of[[0,-14],[-6,-14]])t(e,5,5,4,3816004,x.x+p,x.y+v,2)}{let x=S.save;t(e,12,12,4,9078392,x.x,x.y,2),t(e,8,8,14,10131082,x.x,x.y,11),t(e,12,12,3,9078392,x.x,x.y,19.5)}for(let x of ks.stations)t(e,18,18,.5,x.col,x.x,x.y,2.3,1);n.icons=[];for(let x of ks.stations){let p=new Kt;p.position.set(x.x,x.y,40),e.add(p);for(let v of l_[x.k])t(p,v[0],v[1],v[2],v[3],v[4],v[5],v[6],v[7]);n.icons.push({g:p,s:x})}t(d,40,6,2,8016948,66,-u+5,32);for(let x=0;x<4;x++)t(d,5,4,6,[14170682,15255900,3852378,10123992][x],52+x*9,-u+5,36);t(e,10,10,14,6965802,c-12,u-12,7),t(e,10.4,10.4,1.4,3811866,c-12,u-12,11),t(e,10,10,14,6965802,-c+12,u-12,7);let M=[9058858,8007716],w=Math.ceil((s+16)/16);for(let x=0;x<w;x++)t(b,i+16,s+16-x*16,5,M[x%2],0,0,r+2.5+x*5);return t(b,i+16.4,4,3,5909022,0,0,r+2.5+w*5),b.traverse(x=>{x.isMesh&&(x.material=x.material.clone(),x.material.transparent=!0,n.mats.set("roof"+n.mats.size,x.material))}),n}function h_(n,t,e){n.root.position.set(t.x,t.y,0),n.root.rotation.z=0,n.root.scale.setScalar(1),n.root.visible=!0;let i=n.lastT===null?1:Math.min(.1,Math.max(0,e-n.lastT));n.lastT=e;let s=a=>Math.min(1,i*a);n.doorA+=((t.door||0)-n.doorA)*s(5),n.door.rotation.z=-n.doorA*1.7,n.roofK+=((t.inside?1:0)-n.roofK)*s(7);let r=n.roofK;n.roof.position.z=r*20,n.roof.visible=r<.98,n.roof.traverse(a=>{a.isMesh&&(a.material.opacity=1-r,a.material.depthWrite=r<.05,a.castShadow=r<.5)}),n.front.scale.z=1-.75*r;for(let{g:a,s:o}of n.icons){let l=t.station===o.k,c=l?1.9:1.4;a.visible=r>.3,a.position.z=40+Math.sin(e*2.2+o.x)*2.5,a.rotation.z=e*(l?2.4:1.1),a.scale.setScalar(a.scale.x+(c-a.scale.x)*s(8))}}var Vl=Math.PI/2,en=n=>n-Vl,qd={punch:{f:[2.8,2.6,-.05,.25,.9],b:[1.2,1.4,2.4,2.2,1.9],lean:1},shoot:{f:[.7,.5,-.05,.08,.4],b:[2.07,2.07,2.07,2.07,2.07],lean:.4},swing:{f:[-2.6,-2.3,-.5,.75,1.1],b:[2.07,2.07,2.3,2.2,2.07],lean:1},heavy:{f:[-3,-2.95,-.6,.95,1.25],b:[-2.8,-2.75,-.4,.9,1.6],lean:1.5},thrust:{f:[2.3,2.5,-.02,.02,.8],b:[1.9,2,2.4,2.3,2.07],lean:1.3,reach:5},throw:{f:[-2.2,-2.6,-.4,.6,1],b:[.4,.3,2.2,2.1,2.07],lean:1.1},cast:{f:[.6,-.4,-1.1,-1,.2],b:[.9,-.2,-1,-.9,.6],lean:.3},bow:{f:[-.05,-.05,-.05,0,.3],b:[-.05,.5,1,.6,.9],lean:.2},bash:{f:[2.07,2.07,2.07,2.07,2.07],b:[1.2,1.4,-.1,0,.8],lean:1.2},guardsword:{f:[-2.75,-2.5,-.55,.8,1.15],b:[.2,.1,.35,.3,.7],lean:1.25}},u_=[-3,-2,4,4,1],f_=[3,5,6,5,3],zl=(n,t)=>{let e=Math.max(0,Math.min(4,t*5-.5)),i=Math.min(3,Math.floor(e)),s=e-i,r=s*s*(3-2*s);return n[i]+(n[i+1]-n[i])*r},Yd=new Ft(1838380),d_=11.6;function p_(n){if(!(n.smoked&&n.smokeW===n.wpnG)){if(!n.smoked&&n.head)for(let t of[1,-1]){let e=new oe(rs(1.4,3.4,2.4),Wh(13671167));e.position.set(d_,t*4.3,6.6),e.material.userData.smoked=1,e.dispose=()=>e.geometry.dispose(),n.head.add(e),(n.vmeshes||(n.vmeshes=[])).push(e)}n.smoked=1,n.smokeW=n.wpnG,n.flash=void 0,n.root.traverse(t=>{let e=t.isMesh&&t.material;!e||e.userData.smoked||!e.color||(e.userData.smoked=1,e.color.lerp(Yd,.82),e.userData.base&&e.userData.base.lerp(Yd,.82))})}}function qh(n,t){if(n.alpha===t)return;n.alpha=t;let e=t<.99;n.root.traverse(i=>{if(!i.isMesh)return;let s=i.material;s.userData.solid===void 0&&(s.userData.solid=!s.transparent),s.userData.solid&&(s.transparent=e,s.opacity=t,s.depthWrite=!e,s.needsUpdate=!0)})}var o0=n=>{let t=Math.max(0,Math.min(1,n)),e=1-Math.pow(1-t,2.1);return{tilt:Math.PI*2*e,lift:Math.sin(Math.min(1,t*1.15)*Math.PI)*9,tuck:Math.min(1,Math.sin(t*Math.PI)*1.5)}},m_=24,ql=n=>n.jump>=0?Math.sin(Math.min(1,n.jump)*Math.PI)*m_:0;function g_(n,t,e){let i=t.anim,s=t.size||l0,r=t.ph!==void 0?t.ph:(t.walk||0)/4*Math.PI*2,a=i==="run",o=0,l=-24,c=0,u=0,h=0,f=0,d=n.headTilt||0,_=24,b=0,m=0,g=0,y=0,S=0,M=0,w=0,x=1;if(i==="walk"||a){let p=Math.cos(r),v=Math.sin(r),A=Math.abs(v),E=a?1+.07*((t.tier||1)-1):1,T=(a?1.08:.72)*E,I=(a?1.15:.6)*E;h=p*T,f=-p*T,S=Math.max(0,v)*(a?4.4:2.2),M=Math.max(0,-v)*(a?4.4:2.2),u=-p*I,c=p*I,w=a?.16:.06,g=p*(a?.2:.1),y=v*(a?.045:.035),l+=A*(a?3:1.3)-(a?1:0),o=a?.2+.05*((t.tier||1)-1)+.03*A:.045,d-=a?.1:0,x=1-(1-A)*(a?.05:.025)}else if(i==="idle"){let p=Math.sin(e*2.4+(n.phase||0));l+=p*.5,u=p*.04,c=-p*.04}else if(i==="attack"){let p=qd[t.mk]||qd.swing,v=Math.max(0,Math.min(1,t.q||0));c=en(zl(p.f,v)),u=en(zl(p.b,v)),o=zl(u_,v)*.035*p.lean;let A=zl(f_,v)*.05;h=-A,f=A,p.reach&&(b=p.reach*Math.sin(Math.min(1,v*1.6)*Math.PI))}else if(i==="jump"){let p=Math.max(0,Math.min(1,t.jump||0)),v=Math.sin(p*Math.PI),A=p<.5?1:1-(p-.5)*1.6;h=-1.25*v*A,f=.55*v-.9*Math.max(0,p-.5),S=3.4*v,M=2.2*v,u=-1.7*v,c=-1.35*v,w=.55*v,o=.22*(1-p*1.5),x=1-.07*Math.cos(p*Math.PI*2)*-1,d-=.08*v}else if(i==="charge")c=en(2.3),u=en(2.45),o=-.07,l-=1,h=-.15,f=.15,m=(t.chg||0)*.04;else if(i==="beam")c=en(-.05),u=en(.08),o=.07,h=-.2,f=.2,m=.02;else if(i==="cast")c=en(-1.25),u=en(-1.9),l+=t.f?1:0,o=-.05;else if(i==="fly"){let p=t.moving?1:0;o=.1+.3*p,h=.22+.3*p+Math.sin(e*2.3)*.07,f=.36+.3*p-Math.sin(e*2.1)*.07,u=-.5-.2*p,c=-.25,w=.3,d-=.2*p}else if(i==="guard")c=en(-.15),u=en(-.25),l-=1,h=-.2,f=.2;else if(i==="hit"){let p=Math.min(1,(t.hit||.2)*5);o=-.45*p,c=en(-.6)*p,u=en(-2.5)*p,d-=.3*p,h=-.1,f=.1}else i==="pickup"&&((t.f||0)<2?(l-=6,o=.35,c=en(1.2),u=en(1.9),h=-.5,f=.4):(c=en(-1.45),u=en(Vl)));if(t.moving&&(i==="attack"||i==="charge"||i==="guard"||i==="cast")){let p=Math.cos(r),v=Math.sin(r);h=p*.6,f=-p*.6,S=Math.max(0,v)*2,M=Math.max(0,-v)*2,l+=Math.abs(v)}if(m){let p=Math.sin(e*47)*m;o+=p,c+=p,u-=p}if(t.dash>=0){let p=o0(t.dash);o=p.tilt,_+=p.lift,h=f=-1.5*p.tuck,S=M=3*p.tuck,u=c=-1.9*p.tuck,d+=.5*p.tuck,x=1-.1*p.tuck}if(t.dead&&(o=-Vl,_=7,c=en(.4),u=en(2.7),h=-.2,f=.2),t.getup>0&&t.getup<1){let p=t.getup;o=-Vl*(1-p)*(1-p),_=7+17*p}t.offArt&&t.weapon!=="shield"&&!t.dead&&t.atk&&(u=c),n.inner.position.z=l,n.inner.rotation.set(y,0,g),n.body.position.z=_,n.body.rotation.y=o,n.body.scale.set(1+(1-x)*.6,1+(1-x)*.6,x),n.legZ===void 0&&(n.legZ=n.legL.position.z),n.legL.position.z=n.legZ+S,n.legR.position.z=n.legZ+M,n.legL.rotation.y=h,n.legR.rotation.y=f,n.armL.rotation.set(w,u,0),n.armR.rotation.set(-w,c,0),n.armR.position.x=b,n.head.rotation.set(0,d,-g),t.seated&&(n.legL.rotation.y=-1.4,n.legR.rotation.y=-1.4),n.root.position.z=(t.z||0)+ql(t)+(t.sink?-12:0)-(t.rise!==void 0&&t.rise<1?(1-t.rise)*60:0),n.root.visible=!0,qh(n,t.ghost||(t.blink?.5:1)*(t.stealth?.3:1))}var Ze={w:9,z:.55,ka:1/2600,lean:.24,tilt:.12,land:2.4,qw:16,qz:.35,breath:.012,look:.42,lookAfter:1.6,lookW:5},Zd=n=>{let t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)},kl=(n,t,e,i,s,r,a)=>{n[e]+=(s*s*(i-n[t])-2*r*s*n[e])*a,n[t]+=n[e]*a};function Kd(n,t,e){let i=n.life;i||(i=n.life={x:t.x,y:t.y,t:e,vx:0,vy:0,ax:0,ay:0,f:0,fv:0,s:0,sv:0,q:0,qv:0,idle:0,look:0,lv:0,lg:0,lt:0,n:0,air:!1,puff:0});let s=Math.min(.1,Math.max(0,e-i.t));i.t=e;let r=t.x-i.x,a=t.y-i.y;if(i.x=t.x,i.y=t.y,r*r+a*a>4e4||t.still||Ze.off){if(i.vx=i.vy=i.ax=i.ay=i.f=i.fv=i.s=i.sv=i.q=i.qv=i.look=i.lv=0,n.swF=n.swS=0,t.still||Ze.off){n.body.rotation.x=0;return}r=a=0}if(s>0){let u=1-Math.exp(-s*12),h=i.vx+(r/s-i.vx)*u,f=i.vy+(a/s-i.vy)*u,d=1-Math.exp(-s*10);i.ax+=((h-i.vx)/s-i.ax)*d,i.ay+=((f-i.vy)/s-i.ay)*d,i.vx=h,i.vy=f;let _=Math.cos(t.face||0),b=Math.sin(t.face||0),m=i.ax*_+i.ay*b,g=-i.ax*b+i.ay*_,y=(w,x,p)=>w<x?x:w>p?p:w;kl(i,"f","fv",y(m*Ze.ka,-.7,1),Ze.w,Ze.z,s),kl(i,"s","sv",y(g*Ze.ka,-1,1),Ze.w,Ze.z,s);let S=t.jump>=0||t.dash>=0;i.air&&!S&&!t.dead&&(i.qv-=Ze.land),i.air=S,kl(i,"q","qv",0,Ze.qw,Ze.qz,s),i.puff=Math.max(0,Math.min(1,i.puff+(t.moving&&(t.sprint||t.anim==="run")?s/3:-s/5)));let M=(t.anim==="idle"||!t.anim&&!t.moving)&&!t.act&&!t.atk&&!t.hit;if(i.idle=M?i.idle+s:0,i.idle>Ze.lookAfter){if(i.lt-=s,i.lt<=0){i.n++;let w=Zd(i.n+(n.phase||0)*7);i.lg=w<.3?0:(Zd(i.n*3.1+1)-.5)*2*Ze.look,i.lt=2+w*2}}else i.lg=0,i.lt=0;kl(i,"look","lv",i.lg,Ze.lookW,.85,s)}n.swF=i.f,n.swS=i.s;let o=n.body;if(o.rotation.x=0,t.dead||t.dash>=0||t.seated||t.getup>0&&t.getup<1)return;o.rotation.y+=Ze.tilt*i.f,o.rotation.x=-Ze.lean*i.s;let l=Math.max(-.2,Math.min(.12,i.q)),c=Ze.breath*(1+1.5*i.puff)*Math.sin(e*(1.9+1.6*i.puff)+(n.phase||0));o.scale.set(o.scale.x*(1-l*.5+c),o.scale.y*(1-l*.5+c),o.scale.z*(1+l+c*.5)),n.head&&(n.head.rotation.z+=i.look)}var l0=1.55,x_=new Ft(1,1,1),$d=new Ms(1,1);function __(n,t,e){if(n.house){h_(n,t,e);return}if(n.gwolf){s_(n,t,e);return}if(n.lootWpn){n.root.visible=!0,n.root.position.set(t.x,t.y,(t.z||0)+Math.sin(e*3+t.x)*2),n.root.rotation.z=e*1.6,n.root.scale.setScalar(t.size||1.6);return}if(n.prop){o_(n,t,e);return}if(n.form){n.root.visible=!t.blink,n.root.position.set(t.x,t.y,(t.z||0)+ql(t)+(t.sink?-6:0)),n.root.rotation.z=t.face,n.root.scale.setScalar(t.size||1);let a=t.art&&$x(n,t.art);n.frames.forEach(l=>{l.visible=l===a});let o=t.hit>0?Math.min(.9,t.hit*4):0;n.vmats.forEach(l=>{l.userData.flash.value=o});return}if(n.root.visible=!0,n.root.position.set(t.x,t.y,(t.z||0)+ql(t)+(t.sink?-6:0)-(t.rise!==void 0&&t.rise<1?(1-t.rise)*60:0)),t.weapon!==void 0&&n.armR){let a=n.own&&(!t.weapon||n.own.includes(t.weapon));n.mine=a,n.own&&n.grips.forEach(o=>{o.G.visible=a&&!(o.G===n.offOwn&&!t.offArt)}),Xl(n,a?null:t.weapon,a?void 0:t.wc,a?void 0:t.wart)}if(n.armL&&Yx(n,n.mine&&n.ownOff?null:t.offArt||null),t.shade&&p_(n),!n.grips&&(t.foe||n.foe)&&(n.foe!==!!t.foe||n.foeW!==n.wpnG)&&(n.foe=!!t.foe,n.foeW=n.wpnG,Lh(n,n.foe)),n.root.rotation.z=t.face,n.root.scale.setScalar(t.size||l0),qh(n,t.ghost||(t.blink?.5:1)*(t.stealth?.3:1)),t.anim&&n.armR){g_(n,t,e),Kd(n,t,e),n.tick&&n.tick(t,e),jd(n,t,e);return}let i=e*(t.sprint||n.lean?16:11)+(n.phase||0),s=t.moving?Math.sin(i):0;n.inner.position.z=-24+(t.moving?Math.abs(Math.sin(i))*1.6:Math.sin(e*2.4*Math.PI+(n.phase||0))*.5),n.legL.rotation.y=s*.7,n.legR.rotation.y=-s*.7,n.armL.rotation.set(0,-s*.6,0),n.armR.rotation.set(0,s*.6,0),n.head.rotation.set(0,n.headTilt||0,0);let r=(t.sprint&&t.moving?.16:0)+(n.lean||0);if(n.armR.position.x=0,n.armL.position.x=0,t.atk)if(n.lean){let a=Math.sin(e*18);n.armR.rotation.set(0,-1.2-a*.6,0),n.armL.rotation.set(0,-1.2+a*.6,0),r+=.1}else{let a=Math.max(0,Math.min(1,t.q===void 0?.5:t.q)),o=1-(1-a)*(1-a),l=Math.sin(a*Math.PI),c=t.mk||"swing";if(c==="shoot"||c==="bow")n.armR.rotation.set(0,-Math.PI/2-.55*Math.max(0,1-a*3),0),n.armL.rotation.set(0,c==="bow"?-1.45:-.6,0),r-=.06*Math.max(0,1-a*3);else if(c==="thrust"||c==="punch")n.armR.rotation.set(0,-Math.PI/2,0),n.armR.position.x=l*7,n.armL.rotation.set(0,c==="punch"?.5-l*.6:-.4,0),r+=.14*l;else if(c==="cast")n.armR.rotation.set(0,-Math.PI/2-.45*l,0),n.armL.rotation.set(0,-Math.PI/2-.45*l,0),n.armR.position.x=n.armL.position.x=l*3;else if(c==="bash")n.armL.rotation.set(0,-Math.PI/2,0),n.armL.position.x=l*7,n.armR.rotation.set(0,.4,0),r+=.12*l;else{let u=-2.8+3.7*o;n.armR.rotation.set(0,u,0),n.armL.rotation.set(0,c==="heavy"?u:-.5,0),r+=(c==="heavy"?.24:.16)*l}}if(t.guard&&(n.armL.rotation.set(0,-1.3,0),n.armR.rotation.set(0,-1.3,0)),t.hit>0){let a=Math.min(1,t.hit*5);r=-.45*a,n.armL.rotation.set(.9*a,-.6*a,0),n.armR.rotation.set(-.9*a,-.6*a,0),n.head.rotation.y=(n.headTilt||0)-.3*a}if(n.body.position.z=24,t.dash>=0){let a=o0(t.dash);r=a.tilt,n.body.position.z+=a.lift}t.dead&&(r=-Math.PI/2,n.body.position.z=7),n.body.rotation.y=r,t.seated&&(n.legL.rotation.y=-1.4,n.legR.rotation.y=-1.4),n.armR&&(n.body.scale.set(1,1,1),Kd(n,t,e)),n.tick&&n.tick(t,e),jd(n,t,e)}function jd(n,t,e){if(t.dome){n.dome||(n.dome=new oe($d,new Le({color:t.dome.col,transparent:!0,opacity:.2,depthWrite:!1,side:2})),n.dome.add(new oe($d,new Le({color:t.dome.col,wireframe:!0,transparent:!0,opacity:.55,depthWrite:!1}))),n.root.add(n.dome)),n.dome.visible=!0,n.dome.material.color.setHex(t.dome.col),n.dome.children[0].material.color.setHex(t.dome.col);let s=t.dome.r/(t.size||1);n.dome.scale.set(s,s,s*.75),n.dome.material.opacity=.1+.05*Math.sin(e*4),n.dome.children[0].material.opacity=.45+.2*Math.sin(e*4)}else n.dome&&(n.dome.visible=!1);let i=t.hit>0?Math.min(.9,t.hit*4):0;i!==n.flash&&(n.flash=i,n.mats.forEach(s=>{let r=s.userData.base;r?s.emissive.copy(r).lerp(x_,i):s.emissive.setRGB(i,i,i)}),(n.vmats||[]).forEach(s=>{s.userData.flash.value=i}),n.wpnMat&&(n.wpnMat.userData.flash.value=i))}var Nh=3e3;function Yh(n){let t=a=>{let o=a?new Le({color:16777215}):new ke({color:16777215}),l=new Bn(Xh,o,Nh),c=new Ft(1,1,1);for(let u=0;u<Nh;u++)l.setColorAt(u,c);return l.count=0,l.frustumCulled=!1,l.castShadow=!1,n.add(l),l},e=t(!1),i=t(!0),s=new Re,r=new Ft;return{update(a){let o=0,l=0;for(let c=0;c+5<a.length;c+=6){let u=a[c+5],h=u?i:e,f=u?l:o;if(f>=Nh)continue;let d=a[c+3];s.position.set(a[c],a[c+1],a[c+2]+d/2),s.scale.setScalar(d),s.updateMatrix(),h.setMatrixAt(f,s.matrix),r.setHex(a[c+4]),h.setColorAt(f,r),u?l++:o++}e.count=o,i.count=l;for(let c of[e,i])c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0)},dispose(){for(let a of[e,i])n.remove(a),a.material.dispose(),a.dispose()}}}var c0=17*Math.PI/180,Qd=Math.sin(c0),Uh=Math.cos(c0),wr=15,Hl=-78,Ar=92,wa=96;function y_(n,t,e,i,s=2e3){let r=2*i/t,a=2*i/e;return[r,0,0,0,0,-a*Qd,a*Uh,-a*Uh*n,0,-Uh/s,-Qd/s,0,0,0,0,1]}var v_=n=>{let t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)};function Jd(n,t){let e=rs(1,1,1),i=t?new Le({color:16777215}):new ke({color:16777215}),s=n.length/7,r=new Bn(e,i,Math.max(1,s)),a=new Re,o=new Ft;for(let l=0;l<s;l++){let c=l*7;a.position.set(n[c],n[c+1],n[c+2]),a.scale.set(n[c+3],n[c+4],n[c+5]),a.updateMatrix(),r.setMatrixAt(l,a.matrix),o.setHex(n[c+6]),r.setColorAt(l,o)}return r.count=s,r.castShadow=!t,r.receiveShadow=!t,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.userData.dispose=()=>{e.dispose(),i.dispose(),r.dispose()},r}function M_(){let n=[],t=[],e=(l,c,u,h,f,d,_,b)=>(b?t:n).push(l,c,u,h,f,d,_),i=(l,c)=>l[Math.floor(v_(c)*l.length)],s=Hl;e(0,10,-5,420,300,2,1840400);let r=[7232070,6640193,7823948,6179900,6968900];for(let l=s;l<150;l+=22)for(let c=-210;c<210;c+=22){let u=((l-s)/22&1)*11;e(c+u+11,l+11,-2,20.6,20.6,4,i(r,c*7+l*13))}for(let l=34;l<160;l+=8)e(0,l,.6,30,8,1.2,8003106),e(-16,l,.7,3,8,1.4,13146682),e(16,l,.7,3,8,1.4,13146682);let a=[8024164,7366491,8747628,6840404,7760732,8286818];for(let l=0;l<20;l++){let c=l*10+5,u=(l&1)*13;for(let h=-208;h<=208;h+=26)e(h+u,s-7,c,25,14,9.4,i(a,l*31+h))}for(let l=-208;l<=208;l+=26)e(l,s+3,4,26,6,8,4077618);for(let l of[-Ar,Ar]){e(l,s+8,4,28,22,8,4866875);for(let c=0;c<17;c++)e(l,s+8,13+c*10,20,16,9.4,i([9668728,9010798,10260608],l+c*17));e(l,s+8,184,28,22,8,4866875)}for(let l of[-Ar,Ar])e(l,s+19,wa-12,4,6,4,2760728),e(l,s+22,wa-6,5,5,14,6965802),e(l,s+22,wa+2,7,7,3,3811866);e(-150,s+30,12,22,22,24,8016948),e(-150,s+30,6,23,23,2,3816e3),e(-150,s+30,19,23,23,2,3816e3),e(150,s+30,11,24,22,22,9071168),e(150,s+30,22.5,25,23,2,5914660);let o=(l,c,u,h,f)=>{for(let d=-l;d<=l;d+=f)for(let _=-l;_<=l;_+=f)Math.hypot(_,d)<=l&&e(_,d,c+u/2,f,f,u,i(h,_*3+d*5))};o(48,0,7,[5129790,5655876,4603704],6),o(40,7,6,[9076850,9734780,8287334],6);for(let l=0;l<40;l++){let c=l*Math.PI*2/40;e(Math.cos(c)*38,Math.sin(c)*38,wr-.6,5,5,1.4,l%2?15253600:13146682)}return o(26,wr-1.4,1.6,[7103062,7629148],6),{lit:Jd(n,!1),glow:t.length?Jd(t,!0):null}}function b_(){ae.enabled=!1;let n=document.createElement("canvas");n.width=n.height=8;let t=new mr({canvas:n,antialias:!1,alpha:!1,preserveDrawingBuffer:!0,stencil:!1,powerPreference:"low-power"});t.outputColorSpace=Ii,t.setPixelRatio(1),t.shadowMap.enabled=!0,t.shadowMap.type=ea;let e=new Li,i=new Ui;i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1;let s=new Ss(16771276,4864040,Math.PI*.6);s.position.set(0,0,1),e.add(s);let r=new Es(16773336,Math.PI*.62),a=new Re;e.add(a),r.target=a,r.position.set(-90,220,300),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.bias=-.002,r.shadow.normalBias=.6,Object.assign(r.shadow.camera,{left:-170,right:170,top:170,bottom:-170,near:1,far:900}),e.add(r);let o=[-Ar,Ar].map(x=>{let p=new ws(16751176,0,260,1.2);return p.position.set(x,Hl+40,wa+10),e.add(p),p}),l=M_();e.add(l.lit),l.glow&&e.add(l.glow);let c=new ke({color:8006186}),u=new ke({color:3806228}),h=new ke({color:14727248}),f=new ke({color:5913122}),d=[],_=(x,p,v,A,E,T,I)=>{let U=rs(x,p,v);d.push(U);let L=new oe(U,A);return L.position.set(E,T,I),L.castShadow=!0,L.receiveShadow=!0,e.add(L),L},b=Hl+2,m=72;for(let x of[-50,50])_(42,3,3,f,x,b,m+48),_(4,4,4,h,x-22,b,m+48),_(4,4,4,h,x+22,b,m+48),_(32,2,76,u,x,b-1,m+8),_(27,2.4,70,c,x,b-1.4,m+10),_(11,2.4,10,c,x-8,b-1.4,m-30),_(11,2.4,10,c,x+8,b-1.4,m-30),_(9,2,9,h,x,b-3,m+20),_(3.6,2,18,h,x,b-3.2,m+20),_(18,2,3.6,h,x,b-3.2,m+20);let g=new Kt;e.add(g);let y=Zh(g),S=Yh(e),M=new Ft,w=-1;return{canvas:n,render(x,p){let v=Math.max(16,p.W|0),A=Math.max(16,p.H|0),E=p.t||0;(n.width!==v||n.height!==A)&&t.setSize(v,A,!1);let T=Math.min(A/(v>A*1.1?150:132),v/(v>420?170:150));i.projectionMatrix.fromArray(y_(62,v,A,T)).transpose(),i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),p.banner!==void 0&&p.banner!==w&&(w=p.banner,c.color.setHex(w),u.color.copy(M.setHex(w).multiplyScalar(.45)));let I=Array.isArray(x)?x:x?[x]:[];y.update(I.map(D=>Object.assign({},D,{x:D.x||0,y:D.y||0,z:wr+(D.z||0)})),E);let U=[];o.forEach((D,W)=>{let z=.8+.2*Math.sin(E*11+W*2.1)*Math.sin(E*7.3+W);D.intensity=Math.PI*2.2*z;let X=D.position.x;for(let O=0;O<7;O++){let Z=(E*1.6+O/7+W*.37)%1;U.push(X+Math.sin(O*2.3+E*5)*2.5*(1-Z),Hl+22,wa+4+Z*16,4.5*(1-Z)+1,Z<.35?16773280:Z<.7?16752704:13647904,1)}});for(let D=0;D<14;D++){let W=(E*.12+D/14)%1,z=Math.sin(D*12.9898)*110,X=-30+Math.cos(D*4.1)*40;U.push(z+Math.sin(E+D)*6,X,10+W*170,1.6*(1-W)+.4,D%3?16756832:16769184,1)}let L=p.fx;if(L&&L.k>0){let D=L.col||16765040,W=Math.min(1,L.k);for(let z=0;z<32;z++){let X=z*Math.PI*2/32+E*(1.5+2*W),O=44+(L.burst||0)*40;U.push(Math.cos(X)*O,Math.sin(X)*O,wr+2+Math.max(0,Math.sin(X*3+E*7))*10*W,(2+2*W)*(1-.6*(L.burst||0)),z%3?D:16777215,1)}for(let z=0;z<16;z++){let X=(E*1.4+z/16)%1,O=z*2.4+E*2;U.push(Math.cos(O)*(20+X*14),Math.sin(O)*(20+X*14),wr+X*110*W,3*(1-X)+.6,z%2?D:16777215,1)}if(L.core&&I[0]){let z=I[0].face||0,X=Math.cos(z)*22,O=Math.sin(z)*22,Z=wr+38,tt=3+9*L.core.k+Math.sin(E*18)*1.2,dt=L.core.col;U.push(X,O,Z-tt*.3,tt*.6,16777215,1),U.push(X,O,Z-tt*.5,tt,dt,1);for(let pt=0;pt<8;pt++){let q=(E*3+pt/8)%1,xt=pt*2.1+E,Et=34*(1-q)+5;U.push(X+Math.cos(xt)*Et,O+Math.sin(xt)*Et,Z+(1-q)*8*Math.sin(pt),1.4+q,dt,1)}}}return S.update(U),t.setRenderTarget(null),t.setClearColor(1182728,1),t.clear(),t.render(e,i),n},dispose(){y.dispose(),S.dispose(),l.lit.userData.dispose(),l.glow&&l.glow.userData.dispose(),d.forEach(x=>x.dispose()),[c,u,h,f].forEach(x=>x.dispose()),t.dispose()}}}function Zh(n){let t=new Map,e=new Map,i=new Map,s=0,r=0,a=o=>{let l=o.kind==="wpn"?r_(o.wart):o.kind==="house"?c_():o.kind==="prop"?a_(o.prop,o.cols):o.kind==="form"?Kx():o.kind==="wolf"?jx():o.kind==="gwolf"?i_():o.kind==="rig"||o.kind==="det"&&Dh.Detective&&o.spec?r0(o.spec||{},o.name||"Detective",o.art):Zx(o.art);if(l.phase=s++*1.7,n.add(l.root),o.kind!=="wpn"&&o.kind!=="house"&&o.kind!=="prop"){l.chr=!0,l.xrs=[];let c=[];l.root.traverse(u=>{u.isMesh&&!u.isInstancedMesh&&!u.userData.nomark&&!u.userData.xr&&c.push(u)});for(let u of c){u.renderOrder=10;let h=new oe(u.geometry,Ox);h.renderOrder=5,h.userData.xr=1,h.visible=!1,h.frustumCulled=u.frustumCulled,u.add(h),l.xrs.push(h)}}return l};return{update(o,l){r++;let c=new Map;for(let u of o)if(u.uid){let h=e.get(u.uid);h&&h.key===(u.key||u.kind||"det")&&h.used!==r&&(h.used=r,c.set(u,h))}for(let u of o){let h=u.key||u.kind||"det",f=t.get(h)||(t.set(h,[]),t.get(h)),d=c.get(u);d||(d=f.find(_=>_.used!==r),d||(d=a(u),d.key=h,f.push(d),d.head&&u.kind==="rig"&&!i.has(h)&&(d.root.updateMatrixWorld(!0),i.set(h,new On().setFromObject(d.head).max.z))),d.used=r,d.uid!==u.uid&&(e.delete(d.uid),d.uid=u.uid,d.lt=void 0,u.uid&&e.set(u.uid,d))),d.root.visible=!0,__(d,u,l)}t.forEach(u=>{for(let h of u)h.used!==r&&(h.root.visible=!1)})},xray(o){let l=0;return t.forEach(c=>{for(let u of c){if(!u.chr)continue;let h=o&&u.used===r&&!!u.uid&&String(u.uid)[0]==="p";if(h&&l++,u.xron!==h){u.xron=h;for(let f of u.xrs)f.visible=h}}}),l},top:o=>i.get(o),dispose(){t.forEach(o=>o.forEach(l=>{n.remove(l.root),l.dispose()}))}}}var Mi=Math.PI/180,Vi={calm:{th:40*Mi,dm:1,w:4},open:{th:46*Mi,dm:1.1,w:4},forest:{th:34*Mi,dm:.85,w:4},haven:{th:40*Mi,dm:.95,w:4},fight:{th:44*Mi,dm:1,w:4.5},boss:{th:52*Mi,dm:1.1,w:3.2},talk:{th:28*Mi,dm:.65,w:8},fly:{th:70*Mi,dm:2,w:4}},Qh=2.5,h0={th:4*Mi,dm:1.08},Zl=(n,t,e)=>n+(t-n)*e,Kh=(n,t,e)=>n<t?t:n>e?e:n;function S_(n){if(n.calm)return Object.assign({zone:"calm"},Vi.calm);let t;if(n.talk)t=Object.assign({zone:"talk"},Vi.talk);else if(n.boss)t=Object.assign({zone:"boss"},Vi.boss),t.dm=Kh(n.boss.d/320,1.1,1.45);else if(n.foes&&n.foes.n>=3)t=Object.assign({zone:"fight"},Vi.fight),t.dm=Kh(n.foes.d/280,1,1.25);else if(n.haven)t=Object.assign({zone:"haven"},Vi.haven);else{let e=Kh(((n.dense||0)-.15)/.3,0,1),i=Vi.open,s=Vi.forest;t={zone:e>.5?"forest":"open",th:Zl(i.th,s.th,e),dm:Zl(i.dm,s.dm,e),w:4}}if(n.jump&&(t.th+=h0.th,t.dm*=h0.dm),n.fly>=0&&n.fly<Qh){let e=1-Math.pow(1-n.fly/Qh,3),i=Vi.fly;t={zone:"fly",th:Zl(i.th,t.th,e),dm:Zl(i.dm,t.dm,e),w:30}}return t}function w_(n,t,e,i,s,r,a=0){let o=n[t]-(i-a*r),l=n[e]-a,c=Math.exp(-s*r),u=l+s*o;n[t]=i+(o+u*r)*c,n[e]=a+(l-s*u*r)*c}var $h=(n,t)=>(Math.sin(n*t)+Math.sin(n*t*1.71+1.3)*.6+Math.sin(n*t*2.93+4.1)*.3)/1.9,jh={move:9,roll:1.5*Mi};function A_(n,t,e){if(e||!(n>0))return{x:0,y:0,roll:0};let i=Math.min(1,n)**2;return{x:jh.move*i*$h(t,31),y:jh.move*i*$h(t+7,29),roll:jh.roll*i*$h(t+3,23)}}var Cr=(n,t,e)=>{let i=Math.imul(n*73856093^t*19349663^e*83492791,1540483477);return i^=i>>>13,i=Math.imul(i,668265261),((i^i>>>15)>>>0)/4294967296},hs={max:6,cell:170,band:[10,300],top:[.04,.12],odds:.62};function Jh(n,t=1,e=hs.max){if(!n||!n.persp)return[];let i=Yl(n,n.W/2,n.H+120,0),s=Er(n,i.x,i.y,0),r=s.k||n.s,a=n.W/r*.75+300,o=hs.cell,l=[],c=Math.floor((i.x-a)/o),u=Math.ceil((i.x+a)/o),h=Math.floor((i.y-a)/o),f=Math.ceil((i.y+a)/o);for(let d=c;d<=u;d++)for(let _=h;_<=f;_++){if(Cr(d,_,t)>hs.odds)continue;let m=(d+.2+.6*Cr(_,d,t+1))*o,g=(_+.2+.6*Cr(d+7,_,t+2))*o,y=Er(n,m,g,0);if(y.y<n.H+hs.band[0]||y.y>n.H+hs.band[1]||y.x<-60||y.x>n.W+60||y.w<60)continue;let S=n.H*(1-(hs.top[0]+(hs.top[1]-hs.top[0])*Cr(d,_+3,t))),M=Er(n,m,g,100),w=(y.y-M.y)/100;w<=0||l.push({x:m,y:g,h:Math.min(900,(y.y-S)/w),r:Cr(d+3,_+5,t),sx:y.x})}for(l.sort((d,_)=>d.sx-_.sx);l.length>e;)l.splice(Math.floor(Cr(l.length,3,t)*l.length),1);return l}function E_(n){let t=new Array(ma.length).fill(1),e=i=>{t[Sl(bl(i))]=1.15};return[...n.canopy,...n.shrub,...n.grass,...n.flower,n.trunk,n.gnd,n.glow,n.water.deep,n.water.shallow].forEach(e),t}var Ir=4e3,u0=1;function T_(n,t,e,i,s=u0,r=Ir){return[2/e,0,0,-2*n/e,0,-2/i,2*s/i,2*t/i,0,-1/r,-.01/r,t/r,0,0,0,1]}function hM(n,t,e,i,s,r,a,o){return{x:r/2+(n-i)*o,y:a/2+(t-e*u0-s)*o}}function uM(n){ae.enabled=!1;let t=new mr({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});t.outputColorSpace=Ii,t.setPixelRatio(1),t.shadowMap.enabled=!0,t.shadowMap.type=ea;let e=new Li,i=new Ui;i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1;let s=sd(t),r=ad(e),a=od(e),o=vd(e),l=bd(e,o),c=null,u=document.createElement("canvas");u.width=u.height=4;let h=new zn(u);h.minFilter=h.magFilter=Me,h.colorSpace=Qe,h.flipY=!1,h.generateMipmaps=!1;let f=new Rn(1,1);{let F=f.index.array;for(let gt=0;gt<F.length;gt+=3){let Ht=F[gt+1];F[gt+1]=F[gt+2],F[gt+2]=Ht}}let d=new Le({map:h,transparent:!0,depthWrite:!1,blending:kn,blendEquation:rn,blendSrc:In,blendDst:Jn,blendSrcAlpha:Gn,blendDstAlpha:Sn}),_=[0,0],b=new oe(f,d);b.frustumCulled=!1,b.renderOrder=1,e.add(b);let m=null,g=null,y=_r[0],S=null,M=null,w=!1,x=!1,p=new Kt;e.add(p);let v=Zh(p),A=Yh(p),E=new Kt;e.add(E);let T=new Qn(1,1,1),I=new Le({color:1714712,side:2}),U=new Le({color:2241566,side:2}),L=new Le({color:3824170,side:2}),D=new Le({color:4876850,side:2}),W=new Le({color:1840656,side:2}),z=[];for(let F=0;F<6;F++){let gt=new Kt,Ht=new Kt,N=new Kt,V=(Q,it,ht,j,mt,ft,yt,ut)=>{let Ut=new oe(T,Q);Ut.position.set(it,ht,j),Ut.scale.set(mt,ft,yt),Ut.frustumCulled=!1,ut.add(Ut)},nt=new oe(T,W),J=new Kt;nt.frustumCulled=!1,nt.scale.set(.1,.1,1),Ht.add(nt,J);for(let Q=0;Q<11;Q++){let it=Q*2.39+F,ht=.12+.3*((Q*7+F*3)%5)/5;V(Q%3?I:U,Math.cos(it)*ht,Math.sin(it)*ht,-.12+.24*((Q*5+F)%4)/4,.22+.1*(Q%2),.22+.1*((Q+1)%2),.14,J)}for(let Q=0;Q<14;Q++){let it=Q*2.4+F,ht=.1+.4*((Q*37+F*11)%10)/10,j=.45+.55*((Q*13+F)%7)/7,mt=new oe(T,Q%3?L:D);mt.position.set(Math.cos(it)*ht,Math.sin(it)*ht,j/2),mt.scale.set(.035,.035,j),mt.rotation.set(Math.sin(it)*.3,Math.cos(it)*.3,0),mt.frustumCulled=!1,N.add(mt)}gt.add(Ht,N),gt.visible=!1,E.add(gt),z.push({g:gt,br:Ht,gr:N,trunk:nt,crown:J})}let X=F=>{let gt=(Ht,N)=>dt.set(Ht).multiplyScalar(N).getHex();I.color.setHex(gt(F.canopy&&F.canopy[0]||"#2a4a2a",.3)),U.color.setHex(gt(F.canopy&&F.canopy[1]||F.canopy&&F.canopy[0]||"#2a4a2a",.42)),W.color.setHex(gt(F.trunk||"#3a2a1a",.4)),L.color.setHex(gt(F.grass&&F.grass[0]||"#4a7a3a",.55)),D.color.setHex(gt(F.grass&&F.grass[1]||"#5a8a42",.66))},O=()=>{M&&(!!M.userData.light!==x||M.userData.pixel===w)&&(e.remove(M),M.userData.dispose(),M=null),!M&&S&&(M=gd(S,y,x,!w),m=null,e.add(M)),p.visible=w},Z=new me,tt=new Ft,dt=new Ft,pt=new Ft,q=(F,gt,Ht)=>"#"+dt.set(F).lerp(pt.set(gt),Ht).getHexString(),xt=Math.PI/180,Et=new Set(["oak","pine","maple","willow","cypress","dead"]);function Bt(F,gt,Ht){let N=!!F,V=gt.cut||{},nt=gt.wx||{},J=gt.night||0,Q=gt.hour===void 0?12:gt.hour,it=nt.rain||0,ht=nt.snow||0,j=nt.gloom||0,mt=!!x;F&&Ht.cam.value.set(F.persp?1:0,Gi,F.far||4e3,F.D||0),Ht.depthR.value=Ir;let ft=N&&!V.fog?Math.min(.72,.16+.28*it+.2*ht+.14*j+.03*J+(gt.stage===8?.24:0)):0;ft&&(dt.set(y.sky).lerp(pt.set("#8e99a8"),Math.min(1,it+j*.6)).lerp(pt.set("#e8eef6"),ht*.5).lerp(pt.set("#33405a"),J*.6),Ht.fogCol.value.set(dt.r,dt.g,dt.b)),Ht.fog.value.set(ft,260,1400,0),Ht.dof.value.set(N&&!mt&&!V.dof?1:0,180,320,3*(gt.rw||gt.W)/gt.W);let yt=Q>=7&&Q<17.5&&J<.2,ut=N&&!mt&&!V.shafts&&yt&&Et.has(y.tree)?.075*(1-Math.min(1,j+it*.8)):0;if(ut>0&&gt.sun&&F){let qt=gt.sun.dir,vt=Math.hypot(qt[0],qt[1])||1,xe=-qt[0]/vt,Ot=-qt[1]/vt,Wt=xe*F.R[0]+Ot*F.R[1],P=xe*F.U[0]+Ot*F.U[1],R=Math.hypot(Wt,P)||1;Ht.shaft.value.set(ut,Wt/R,P/R,gt.time||0)}else Ht.shaft.value.x=0;dt.set(y.sun),Ht.shaftCol.value.set(dt.r,dt.g*.96,dt.b*.84);let Ut=Math.max(0,1-Math.abs(Q-18.2)/1.3),k=Math.max(0,1-Math.abs(Q-6)/1.1),Yt=[1,1,1],St=(qt,vt,xe,Ot)=>{Yt[0]*=1+(qt-1)*Ot,Yt[1]*=1+(vt-1)*Ot,Yt[2]*=1+(xe-1)*Ot};N&&(St(.95,.99,1.06,Math.min(1,it+j*.5)),St(.99,1.01,1.05,ht*.6),St(1.07,.98,.89,Ut),St(1.04,.98,.95,k),St(.96,.99,1.05,J)),Ht.grade2.value.set(Yt[0],Yt[1],Yt[2]),Ht.lift2.value.set(0,0,N?.006*J:0),Ht.bloom.value=N&&!mt&&!V.dof?.6:0}return{underCanvas:u,underCtx:u.getContext("2d"),overCanvas:s.overCanvas,overCtx:s.overCtx,post:s,vegKinds:Mh,setStage(F){for(let Ht of[g,M])Ht&&(e.remove(Ht),Ht.userData.dispose());M=null,S=F,y=F.story?_r[[0,2,5][F.ci||0]||0]:Ah(F.stage),tt.set(F.edge),g=xd(F,y,1.2),g?e.add(g):g=null,o.setWeather(y.weather);let gt=s.uniforms;return gt.grade.value.set(...y.grade),gt.lift.value.set(...y.lift),gt.sat.value=y.sat,gt.ink.value.set(...dt.set(y.ink).toArray()),s.setLut(E_(y)),X(y),O(),y},theme:()=>y,setVoxel(F,gt){return w=!!F,gt!==void 0&&(x=!!gt),O(),w},voxInfo:()=>({on:w,light:x,blocks:M?M.userData.blocks:0,...M?M.userData.info():{}}),voxTop:F=>v.top(F),debug:()=>({scene:e,vox:M,light:r,heroRoot:p,renderer:t}),frame(F){let gt=Math.round(F.W*F.dpr),Ht=Math.round(F.H*F.dpr);(n.width!==gt||n.height!==Ht)&&t.setSize(gt,Ht,!1);let N=!!(F.iso&&w&&M);s.size(N?F.rw:F.iw,N?F.rh:F.ih),(u.width!==F.iw||u.height!==F.ih)&&(u.width=F.iw,u.height=F.ih),(u.width!==_[0]||u.height!==_[1])&&(_[0]=u.width,_[1]=u.height,h.dispose());let V=N?F.cam:null;Z.set(...V?zh(V,Ir):N?t0(F.cx,F.cy,F.W,F.H,F.s,Ir):T_(F.cx,F.cy,F.vw,F.vh)),i.projectionMatrix.copy(Z),i.projectionMatrixInverse.copy(Z).invert();let nt=c===null?0:Math.min(.1,Math.max(0,(F.time||0)-c));c=F.time||0;let J=l.update(nt,F);o.update(nt,F);let Q=(M&&M.userData.glows||[]).filter(j=>Math.abs(j.x-F.cx)<F.vw*.7&&Math.abs(j.y-F.cy)<F.vh*.7).map(j=>({x:j.x,y:j.y,z:j.z,col:j.col,r:120,i:.25+.5*(F.night||0)}));r.update({cx:F.cx,cy:F.cy,vw:F.vw,vh:F.vh,sun:{dir:F.sun.dir,col:q(F.sun.col,y.sun,.35),i:F.sun.i},amb:{sky:q(F.amb.sky,y.sky,.25),ground:q(F.amb.ground,y.gnd,.5),i:F.amb.i},lights:F.lights.concat(Q,J)});{let j=N&&F.push||[],mt=an.push.value;for(let ft=0;ft<8;ft++){let yt=j[ft];yt?mt[ft].set(yt[0],yt[1],yt[2],yt[3]):mt[ft].w=0}}let it=F.wx||{};an.time.value=F.time||0,an.snow.value=it.snow||0,an.wet.value=it.wet||0,an.rain.value=it.rain||0,an.wind.value=F.reduced?.1:it.wind===void 0?.3:it.wind,g&&g.userData.update(F.time||0,(F.dayLight===void 0?1:F.dayLight)*(1-.22*(it.gloom||0)),N);{let j=M,mt=(N?"v":"p")+Math.round(F.vw/40)+(V&&V.persp?"f"+Math.round(V.th*20):"");j&&j.userData.update&&(!m||m.S!==j||m.key!==mt||Math.hypot(m.x-F.cx,m.y-F.cy)>90)&&(m={S:j,key:mt,x:F.cx,y:F.cy},j.userData.update(V?(ft,yt)=>Gh(V,ft,yt,160*F.s):N?(ft,yt)=>Bh(ft,yt,F.cx,F.cy,F.W,F.H,F.s,160*F.s):(ft,yt)=>Math.abs(ft-F.cx)<F.vw/2+170&&yt>F.cy-F.vh/2-130&&yt<F.cy+F.vh/2+210))}b.position.set(F.cx,F.cy,2),b.scale.set(F.vw,F.vh,1),b.updateMatrix(),h.needsUpdate=!0,M&&M.userData.tide(F.tide||0),N||(ni.on.value=0),N&&(Ze.off=!!F.still,v.update(F.heroes||[],F.time||0),v.xray(F.xray!==!1),A.update(F.blocks||[]),ni.on.value=F.fade===!1?0:1,V&&(ni.se.value=Math.sin(V.th),ni.ce.value=Math.cos(V.th)),F.hero?ni.hero.value.set(F.hero.x,F.hero.y):ni.hero.value.set(-1e6,-1e6)),a.begin(F.cy,Ir,F.cardLight,V?{cx:V.cx,cy:V.cy,R:V.R0,V:V.V,depth:(j,mt)=>kh(V,j,mt,0),pz:V.persp?[1,(V.far+Gi)/(V.far-Gi),-2*V.far*Gi/(V.far-Gi),V.D]:null}:N?{cx:F.cx,cy:F.cy,R:Mn,V:e0,depth:Oh}:null);for(let j of F.cards)a.add(j.canvas,j.q,j.footY,j.dynamic,j.sink);a.end();let ht=s.uniforms;ht.tint.value.set(F.tint[0],F.tint[1],F.tint[2],F.tint[3]),ht.edge.value=14*.5/Ir,F.opts&&(ht.usePal.value=F.opts.pal?1:0,ht.useInk.value=F.opts.ink?1:0,ht.useDither.value=F.opts.dither?1:0),ht.charInk.value=N&&F.outline!==!1?Math.max(1,Math.round(F.rw/F.W*1.2)):0,ht.dark.value=N&&F.dark||0;{let j=N&&F.lamp;ht.lampOn.value=j?j.on:0,j&&(ht.lamp.value.set(j.u,j.v,j.ax,j.ay),ht.lampS.value.set(j.sx,j.sy))}Bt(V,F,ht);{let j=V&&V.persp&&F.fg?Jh(V,F.fgSeed||1):[];for(let mt=0;mt<z.length;mt++){let ft=z[mt],yt=j[mt];if(ft.g.visible=!!yt,!yt)continue;let ut=F.fg==="branch",Ut=ut?150+90*yt.r:90+50*yt.r;ft.br.visible=ut,ft.gr.visible=!ut,ft.g.position.set(yt.x,yt.y,0),ft.g.rotation.z=yt.r*6.283,ut?(ft.g.scale.set(Ut,Ut,Ut),ft.trunk.scale.z=yt.h/Ut,ft.trunk.position.z=yt.h/Ut/2,ft.crown.position.z=yt.h/Ut):ft.g.scale.set(Ut,Ut,yt.h)}}t.setRenderTarget(s.rt),t.setClearColor(tt,1),t.clear(),t.render(e,i),s.render()},stats:()=>o.counts(),dispose(){T.dispose(),I.dispose(),U.dispose(),L.dispose(),D.dispose(),W.dispose();for(let F of[g,M])F&&F.userData.dispose();v.dispose(),A.dispose(),o.dispose(),l.dispose(),s.dispose(),r.dispose(),a.dispose(),f.dispose(),d.dispose(),h.dispose(),t.dispose()}}}export{Qh as CAM_FLY,n0 as CAM_FOV,Vi as CAM_ZONES,ma as DAYRIM64,Ir as DEPTH_R,Q2 as EXTRA_KINDS,ks as HOUSE,Fh as ISO_ELEV,Mn as ISO_R,Px as ISO_TURN,Fe as ISO_U,u0 as SHEAR,_r as STAGE_THEMES,_x as THEME_KEYS,J2 as TREE_KINDS,Mh as VEG_KINDS,yd as WEATHER,wl as buildLut,zx as camArea,Vh as camCorners,kh as camDepth,Bx as camFit,Jh as camForeground,Gh as camInView,zh as camMatrix,Er as camProject,A_ as camShake,kx as camSpan,w_ as camSpring,Yl as camUnproject,S_ as camZone,b_ as createPreview,uM as createWorld,Oh as isoDepth,Bh as isoInView,Nx as isoProject,Dx as isoScale,Fx as isoSpan,Ux as isoUnproject,V2 as lutLookup,Sl as nearest,T_ as obliqueMatrix,hM as project,Sh as scatterExtras,Ah as themeFor,E_ as themeWeights};
